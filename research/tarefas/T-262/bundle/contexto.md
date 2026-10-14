---
id: bundle:9832d173-8eae-45b9-88d3-30e5e55828df:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9832d173-8eae-45b9-88d3-30e5e55828df
---

# Contexto — T-262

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

## research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp

// research-meta
// id: research.tarefas.t-239.compute-ap-sucessor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
//
// Sucessor de `compute_ap_fast` em
// `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (l.96-127,
// sha256 do arquivo 4a367ad3ab25...), entregue por T-239 para resolver `OP-899`. A fonte legada
// NAO e editada; este arquivo e a versao corrigida e depende dos simbolos do mesmo arquivo
// (`i64`, `mulmod`, `powmod`, `Pt`, `INF_P`, `padd`, `smul`, `D`, `eisenstein_bf`) e de
// `cornacchia_v2` (research/evidencias/cornacchia-v2.cpp).
//
// O QUE MUDA em relacao a compute_ap_fast (tres mudancas, cada uma medida em T-239):
//   1. guarda: `c[i]==c[0]||c[i]==-c[0]` -> so o candidato duplicado e pulado. A original nunca
//      testava -c[0] (c[1] == -c[0] sempre). Os numeros estao em resultado.md.
//   2. Cornacchia: `cornacchia_v2` no lugar de `cornacchia` (T-235, OP-893).
//   3. desambiguacao: [p+1-c]P = O para UM ponto P aceita mais de um candidato quando a ordem de P
//      divide p+1-c e p+1-c' (por ex. c' = -c). A funcao testa TODOS os candidatos distintos contra
//      pontos sucessivos da curva e so devolve quando restar exatamente um; senao devolve 0
//      (nunca um palpite). O ponto verdadeiro sobrevive sempre: [p+1-a_p]P = O para todo P.
//
// Dominio: p primo, 5 <= p < 2^31. Devolve 0 para p = 2 mod 3 (supersingular, a_p = 0), p = 7, e
// quando nao distingue (0 nunca e a_p de p = 1 mod 3: 4p = a^2 + 3b^2 com a = 0 daria 4p = 3b^2).
static bool ponto_em_x_v2(i64 x, i64 p, Pt &P) {
    i64 rhs = ((mulmod(mulmod(x, x, p), x, p) + D) % p + p) % p;   // mesma conta de m2_ec_fast.cpp l.103
    if (!rhs) return false;
    if (powmod(rhs, (p - 1) / 2, p) != 1) return false;
    i64 y;
    if (p % 4 == 3) y = powmod(rhs, (p + 1) / 4, p);
    else {  // Tonelli-Shanks, copiado de m2_ec_fast.cpp l.107-114
        i64 q = p - 1; int ss2 = 0; while (!(q & 1)) { q >>= 1; ss2++; }
        i64 z = 2; while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
        i64 M = ss2, cc = powmod(z, q, p), tt = powmod(rhs, q, p), R = powmod(rhs, (q + 1) / 2, p);
        while (tt != 1) {
            i64 i = 1; i64 tmp = mulmod(tt, tt, p); while (tmp != 1) { tmp = mulmod(tmp, tmp, p); i++; }
            i64 b = cc; for (i64 j = 0; j < M - i - 1; j++) b = mulmod(b, b, p);
            M = i; cc = mulmod(b, b, p); tt = mulmod(tt, cc, p); R = mulmod(R, b, p);
        }
        y = R;
    }
    if (mulmod(y, y, p) != rhs) return false;
    P = {x, y, false};
    return true;
}

static int g_v2_pontos_usados = 0;   // diagnostico: quantos pontos foram necessarios na ultima chamada
static int g_v2_nsurv = 0, g_v2_surv[6];   // diagnostico: candidatos que sobraram na ultima chamada

int compute_ap_fast_v2(i64 p) {
    g_v2_pontos_usados = 0; g_v2_nsurv = 0;
    if (p < 5 || p % 3 == 2 || (27 * D * D) % p == 0) return 0;
    int s, t;
    if (!cornacchia_v2(p, s, t) && !eisenstein_bf(p, s, t)) return 0;
    int c[6] = {2 * s + t, -(2 * s + t), s + 2 * t, -(s + 2 * t), t - s, -(t - s)};
    int cand[6]; int nc = 0;
    for (int i = 0; i < 6; i++) {        // candidatos distintos (guarda corrigida: so duplicata e pulada)
        bool dup = false;
        for (int j = 0; j < nc; j++) if (cand[j] == c[i]) dup = true;
        if (!dup) cand[nc++] = c[i];
    }
    const int MAX_PONTOS = 24;
    for (i64 x = 1; x < p && nc > 1 && g_v2_pontos_usados < MAX_PONTOS; x++) {
        Pt P = INF_P;
        if (!ponto_em_x_v2(x, p, P)) continue;
        g_v2_pontos_usados++;
        int k = 0;
        for (int j = 0; j < nc; j++) {
            i64 N = p + 1 - cand[j];
            if (smul(N, P, p).inf) cand[k++] = cand[j];
        }
        nc = k;
    }
    g_v2_nsurv = nc; for (int j = 0; j < nc; j++) g_v2_surv[j] = cand[j];
    return nc == 1 ? cand[0] : 0;
}

## research/tarefas/T-255/outbox/codigo/nulo-t255.inc

// ===== T-252: cabeca de nulo-main.inc de T-250 (verbatim de T-245) ate antes de main; main e replicas novos abaixo =====
// Driver do modelo nulo. Calcula a_p de compute_ap_fast_v2 UMA vez para todo primo p <= MAXP_VAL,
// e reaplica as duas analises do codigo original (m2_ec_fast: mu + theta_det; m2_ec_logdetrend:
// mu + theta_lin) sobre (a) os sinais reais (seed 0 = controle positivo) e (b) sinais sorteados por
// seed com |a_p| preservado. Uso: nulo.exe <nseeds>
#include <cstring>
#include <string>
static const i64 MAX_P=MAXP_VAL; // T-245 s2: o original declara MAX_P local a main; o driver precisa dele em escopo de arquivo
static uint64_t sm_state;
static uint64_t sm_next(){ uint64_t z=(sm_state+=0x9E3779B97F4A7C15ULL); z=(z^(z>>30))*0xBF58476D1CE4E5B9ULL; z=(z^(z>>27))*0x94D049BB133111EBULL; return z^(z>>31); }
struct Smp{double X; double s2r; i64 pi_x;};
struct Win{double lo,hi;};
static const Win WINS[7]={{5e2,5e3},{5e3,5e4},{5e4,5e5},{5e5,5e6},{5e6,5e7},{5e7,5e8},{5e8,1e9}};
// mesma funcao de custo de find_best (m2_ec_fast) / find_theta modo 1 (m2_ec_logdetrend); devolve alpha+0.5
static double theta_de(const vector<Smp>& sm, double mu, double a0, double span, int na){
    double ba=0,bc=1e30;
    for(int t=0;t<na;t++){
        double a=a0+span*t/(na-1.0);
        double mv[7]={};int cc[7]={};
        for(auto&s:sm){
            double d=s.s2r-mu*(double)s.pi_x;
            double v=d*d; v/=pow(s.X,2*a);
            for(int w=0;w<7;w++)if(s.X>=WINS[w].lo&&s.X<=WINS[w].hi){mv[w]+=v;cc[w]++;}
        }
        double m=0;int vv=0;
        for(int w=0;w<7;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
        if(vv<4)continue;m/=vv;
        double dd=0;for(int w=0;w<7;w++)if(cc[w]>0)dd+=(mv[w]-m)*(mv[w]-m);
        dd=sqrt(dd/vv)/(m+1e-30);
        if(dd<bc){bc=dd;ba=a;}
    }
    return ba+0.5;
}
static vector<Smp> amostras(const vector<int>& P, const vector<double>& V, uint64_t seed, int nt, i64& total, double& S2out, double& mu){
    // seed==0: sinais reais; seed>0: sinal sorteado com |V| preservado
    vector<double> targets;
    for(int i=0;i<nt;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/(nt-1.0);
        targets.push_back(pow(10.0,e));
    }
    sort(targets.begin(),targets.end());
    int nx=0; double S2=0; total=0;
    vector<Smp> out;
    sm_state=seed*0x9E3779B97F4A7C15ULL+12345ULL;
    for(size_t i=0;i<P.size();i++){
        double v=V[i];
        if(seed>0){ uint64_t r=sm_next(); double av=fabs(v); v=(r&1)?av:-av; }
        S2+=v; total++;
        while(nx<(int)targets.size()&&(double)P[i]>=targets[nx]){ out.push_back({(double)P[i],S2,total}); nx++; }
    }
    vector<Smp> u;
    for(size_t i=0;i<out.size();i++){ if(i>0&&out[i].X==out[i-1].X)continue; u.push_back(out[i]); }
    S2out=S2; mu=S2/total;
    return u;
}
// ===== T-255: replicas FIX com theta_lin por replica; main novo =====
// Cabeca acima = nulo-t252.inc de T-252 verbatim ate antes de "T-252: replicas e main novos" (amostras e theta_de inclusos).
// FIX = estado inicial finalizador splitmix64 de seed*C1+C2 (modo 1 de T-252), fluxo sm_next, um bit por primo.
// Para cada replica FIX: (a) mu pelo caminho de T-252 (replica_fix, soma sequencial) e (b) amostras_fix + theta_de (mesma
// funcao e parametros de SEED0: nt=1200, a0=-0.3, span=1.0, na=4000), devolvendo mu_a (S2/total pelo caminho de amostras) e theta_lin.
// LEG com theta (amostras verbatim, seed>0) reproduz o nulo de T-245 como controle de pipeline.
static uint64_t sm_mix(uint64_t z){ z=(z^(z>>30))*0xBF58476D1CE4E5B9ULL; z=(z^(z>>27))*0x94D049BB133111EBULL; return z^(z>>31); }
static double replica_fix(const vector<double>& V, uint64_t seed, double& S2out){
    double S2=0; size_t n=V.size();
    sm_state=sm_mix(seed*0xD1B54A32D192ED03ULL+0x2545F4914F6CDD1DULL);
    for(size_t i=0;i<n;i++){ uint64_t r=sm_next(); double av=fabs(V[i]); S2+=(r&1)?av:-av; }
    S2out=S2; return S2/(double)n;
}
// mesma logica de amostras() para seed>0; so a inicializacao do estado difere (FIX)
static vector<Smp> amostras_fix(const vector<int>& P, const vector<double>& V, uint64_t seed, int nt, i64& total, double& S2out, double& mu){
    vector<double> targets;
    for(int i=0;i<nt;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/(nt-1.0);
        targets.push_back(pow(10.0,e));
    }
    sort(targets.begin(),targets.end());
    int nx=0; double S2=0; total=0;
    vector<Smp> out;
    sm_state=sm_mix(seed*0xD1B54A32D192ED03ULL+0x2545F4914F6CDD1DULL);
    for(size_t i=0;i<P.size();i++){
        double v=V[i];
        { uint64_t r=sm_next(); double av=fabs(v); v=(r&1)?av:-av; }
        S2+=v; total++;
        while(nx<(int)targets.size()&&(double)P[i]>=targets[nx]){ out.push_back({(double)P[i],S2,total}); nx++; }
    }
    vector<Smp> u;
    for(size_t i=0;i<out.size();i++){ if(i>0&&out[i].X==out[i-1].X)continue; u.push_back(out[i]); }
    S2out=S2; mu=S2/total;
    return u;
}
int main(int argc,char**argv){
    const char* cache=argc>1?argv[1]:nullptr;
    int nleg=argc>2?atoi(argv[2]):40, nfix=argc>3?atoi(argv[3]):2000;
    auto T0=chrono::high_resolution_clock::now();
    auto el=[&](){ return chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count(); };
    vector<bool> comp(MAX_P+1,false);
    vector<int> P;
    for(i64 i=2;i<=MAX_P;i++){ if(!comp[i]){ P.push_back((int)i); for(i64 j=i*i;j<=MAX_P;j+=i)comp[j]=true; } }
    printf("GT pi(%lld)=%d\n",(long long)MAX_P,(int)P.size());
    vector<double> V(P.size());
    bool lido=false;
    if(cache){ FILE*f=fopen(cache,"rb"); if(f){ size_t k=fread(V.data(),sizeof(double),V.size(),f); fclose(f); if(k==V.size()){ lido=true; printf("V lido do cache %s (%zu valores)\n",cache,k);} } }
    if(!lido){
        long long nzero_split=0, nhasse=0, nnonzero=0; vector<int> zeros_split;
        for(size_t i=0;i<P.size();i++){
            i64 p=P[i];
            int ap=compute_ap_fast_v2(p);
            V[i]=ap/sqrt((double)p);
            if(ap!=0)nnonzero++;
            if((double)ap*ap>4.0*(double)p)nhasse++;
            if(p%3==1&&ap==0){nzero_split++; if(zeros_split.size()<20)zeros_split.push_back((int)p);}
            if(p%3==2&&ap!=0)nhasse+=1000000;
        }
        printf("APV2 tempo_s=%.1f nonzero=%lld hasse_violacoes(+1e6 se p=2mod3 nao nulo)=%lld zeros_em_p=1mod3=%lld\n",el(),nnonzero,nhasse,nzero_split);
        printf("ZEROS_P1MOD3 primeiros:"); for(int z:zeros_split)printf(" %d",z); printf("\n");
        fflush(stdout);
        if(cache){ FILE*f=fopen(cache,"wb"); if(f){ fwrite(V.data(),sizeof(double),V.size(),f); fclose(f); printf("V gravado em cache %s\n",cache);} }
    }
    double sumsq=0; for(double v:V)sumsq+=v*v;
    double msq=sumsq/P.size();
    printf("E[a_p^2/p] sobre todos os primos = %.6f ; sigma_pred(mu) = sqrt(E/pi) = %.6e\n",msq,sqrt(msq/P.size()));
    fflush(stdout);
    {
        i64 tot; double S2,mu;
        vector<Smp> sl=amostras(P,V,0,1200,tot,S2,mu);
        double tl=theta_de(sl,mu,-0.3,1.0,4000);
        printf("SEED0 %.8f %.2f %.4f\n",mu,S2,tl); fflush(stdout);
    }
    printf("COLUNAS LEG: seed mu S2 theta_lin\n");
    for(int sd=1;sd<=nleg;sd++){
        i64 tot; double S2,mu;
        vector<Smp> sl=amostras(P,V,(uint64_t)sd,1200,tot,S2,mu);
        double tl=theta_de(sl,mu,-0.3,1.0,4000);
        printf("LEG %d %.8f %.2f %.4f\n",sd,mu,S2,tl);
    }
    fflush(stdout);
    printf("FIM_FAMILIA LEG n=%d t=%.1fs\n",nleg,el()); fflush(stdout);
    printf("COLUNAS FIX: seed mu_replica S2_replica mu_amostras theta_lin\n");
    long long ndif=0;
    for(int sd=1;sd<=nfix;sd++){
        double S2r; double mur=replica_fix(V,(uint64_t)sd,S2r);
        i64 tot; double S2,mua;
        vector<Smp> sl=amostras_fix(P,V,(uint64_t)sd,1200,tot,S2,mua);
        double tl=theta_de(sl,mua,-0.3,1.0,4000);
        if(mur!=mua||S2r!=S2)ndif++;
        printf("FIX %d %.10e %.4f %.10e %.6f\n",sd,mur,S2r,mua,tl);
        if(sd%100==0){ fflush(stdout); }
    }
    fflush(stdout);
    printf("FIM_FAMILIA FIX n=%d mu_diferente_entre_caminhos=%lld t=%.1fs\n",nfix,ndif,el());
    printf("Tempo total: %.1fs\n",el());
    return 0;
}

## research/tarefas/T-255/outbox/codigo/gera-copias-t255.js

// research-meta
// id: research.tarefas.t-255.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Gera em <saida-dir> nulo.cpp = cabeca da fonte m2_ec_logdetrend (T-211) + cornacchia_v2 (T-235) +
// compute_ap_fast_v2 (T-239) + codigo/nulo-t255.inc. Adaptacao de gera-copias-t252.js (so troca o .inc).
// Uso: node gera-copias-t255.js <bundle/arquivos> <outbox/codigo> <saida-dir>
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias-t255.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const t0 = ler(path.join(bund, "research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp"));
  const corn = ler(path.join(bund, "research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp"));
  const v2 = ler(path.join(bund, "research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp"));
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  if (t0.split("int main(){").length - 1 !== 1) throw new Error("main nao unico");
  const head = t0.slice(0, t0.indexOf("int main(){"));
  const inc = ler(path.join(cod, "nulo-t255.inc"));
  const nulo = head + "\n// ===== T-255: cornacchia_v2 + compute_ap_fast_v2 =====\n" + corn + "\n" + v2 + "\n// ===== driver nulo-t255.inc =====\n" + inc;
  fs.writeFileSync(path.join(out, "nulo.cpp"), nulo);
  // verificacao: a cabeca do .inc e igual byte a byte ao prefixo de nulo-t252.inc de T-252
  const i252 = ler(path.join(bund, "research/tarefas/T-252/outbox/codigo/nulo-t252.inc"));
  const marca = "// ===== T-252: replicas e main novos";
  const cab252 = i252.slice(0, i252.indexOf(marca));
  const cab255 = inc.slice(0, inc.indexOf("// ===== T-255: replicas FIX"));
  const log = [`fonte logdetrend sha256(LF)=${h(t0)}`, `nulo-t255.inc sha256(LF)=${h(inc)}`, `cabeca(T-252, ate marca)==cabeca(T-255): ${cab252 === cab255} (${Buffer.byteLength(cab252)} bytes)`, `nulo.cpp sha256(LF)=${h(nulo)} bytes=${Buffer.byteLength(nulo)}`];
  fs.writeFileSync(path.join(out, "gera-copias.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();

## research/tarefas/T-255/outbox/codigo/stats-t255.js

// research-meta
// id: research.tarefas.t-255.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
// Estatisticas de theta_lin do nulo FIX (T-255).
// Uso: node stats-t255.js <out_nulo_k.txt> <out_logd_orig_k.txt> <out_logd_v2_k.txt> <out_nulo_T245_k.txt> <stats_prim_T253_k.txt> <stats_T245.txt> <k> [Mprim=1000]
// p95 tipo 7 (indice 0,95*(n-1)); sd amostral (n-1); bootstrap percentil B=10000, xorshift64 semente 20261014 (pre-registro).
const fs = require("fs");
const q7 = (a, p) => { const s = [...a].sort((x, y) => x - y); const i = p * (s.length - 1), lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); };
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
function rng(seed) { let x = BigInt(seed) | 1n; const M = (1n << 64n) - 1n; return () => { x ^= (x << 13n) & M; x ^= x >> 7n; x ^= (x << 17n) & M; return Number(x >> 11n) / 2 ** 53; }; }
function boot(a, f, B, seed) { const r = rng(seed), n = a.length, v = []; for (let b = 0; b < B; b++) { const s = new Array(n); for (let i = 0; i < n; i++) s[i] = a[Math.floor(r() * n)]; v.push(f(s)); } v.sort((x, y) => x - y); return [q7(v, 0.025), q7(v, 0.975)]; }
const lines = (f) => fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n");
function linear(f) { const l = lines(f).find((x) => x.includes("LINEAR (mu*pi)")); return Number(l.trim().split(/\s+/)[2]); }
function describe(rot, th, delta, out) {
  const m = q7(th, 0.5), D = th.map((x) => Math.abs(x - m));
  const p95D = q7(D, 0.95), ci = boot(D, (x) => q7(x, 0.95), 10000, 20261014);
  const acima = D.filter((x) => x >= delta).length;
  const pares = []; for (let j = 0; j + 1 < th.length; j += 2) pares.push(Math.abs(th[j] - th[j + 1]));
  const p95P = q7(pares, 0.95), ciP = boot(pares, (x) => q7(x, 0.95), 10000, 20261014);
  const acimaP = pares.filter((x) => x >= delta).length;
  out.push(`${rot} n ${th.length} mean ${mean(th).toFixed(5)} sd ${sd(th).toFixed(5)} median ${m.toFixed(5)} min ${Math.min(...th).toFixed(4)} max ${Math.max(...th).toFixed(4)} q25 ${q7(th, 0.25).toFixed(4)} q75 ${q7(th, 0.75).toFixed(4)} q05 ${q7(th, 0.05).toFixed(4)} q95 ${q7(th, 0.95).toFixed(4)}`);
  out.push(`${rot} D=|theta-mediana|: p95_t7 ${p95D.toFixed(5)} IC95_boot [${ci[0].toFixed(5)} ; ${ci[1].toFixed(5)}] ; delta ${delta.toFixed(4)} ; delta/p95D ${(delta / p95D).toFixed(4)} ; replicas com D >= delta: ${acima} de ${D.length} (${(100 * acima / D.length).toFixed(2)} por cento) ; delta > p95D: ${delta > p95D} ; delta > limite sup do IC: ${delta > ci[1]}`);
  out.push(`${rot} pares disjuntos (seed 2j-1, 2j) |theta_a-theta_b|: n ${pares.length} p95_t7 ${p95P.toFixed(5)} IC95_boot [${ciP[0].toFixed(5)} ; ${ciP[1].toFixed(5)}] ; pares com diferenca >= delta: ${acimaP} de ${pares.length} (${(100 * acimaP / pares.length).toFixed(2)} por cento) ; delta > p95_pares: ${delta > p95P}`);
  return { p95D, sd: sd(th) };
}
function main() {
  const [fo, forig, fv2, f245, f253, fst245, ks, mp] = process.argv.slice(2);
  const Mprim = Number(mp || 1000);
  const L = lines(fo), out = [];
  const th0o = linear(forig), th0v = linear(fv2), delta = Math.abs(th0v - th0o);
  out.push(`escala 10^${ks}: theta_lin original ${th0o} (${forig}) ; theta_lin v2 ${th0v} (${fv2}) ; delta = |v2-orig| = ${delta.toFixed(4)} (4 casas impressas nas fontes)`);
  const s0 = L.find((l) => l.startsWith("SEED0 ")).split(" ");
  out.push(`SEED0 mu ${s0[1]} S2 ${s0[2]} theta_lin ${s0[3]} ; theta_lin v2 de T-245: ${th0v} ; igual em 4 casas: ${Number(s0[3]).toFixed(4) === th0v.toFixed(4)}`);
  const fix = [], leg = [];
  for (const l of L) { let m; if ((m = l.match(/^FIX (\d+) (\S+) (\S+) (\S+) (\S+)$/))) fix.push({ s: +m[1], mur: +m[2], mua: +m[4], th: +m[5], raw: m }); else if ((m = l.match(/^LEG (\d+) (\S+) (\S+) (\S+)$/))) leg.push({ s: +m[1], mu: +m[2], th: +m[4] }); }
  out.push(L.filter((l) => l.startsWith("FIM_FAMILIA")).join(" | "));
  // controle LEG x T-245
  const t = lines(f245).filter((l) => /^SEED [1-9]/.test(l)).map((l) => l.split(" "));
  let okmu = 0, okth = 0, tot = 0;
  for (const r of t) { const m = leg.find((x) => x.s === +r[1]); if (!m) continue; tot++; if (m.mu.toFixed(8) === Number(r[2]).toFixed(8)) okmu++; if (m.th.toFixed(4) === Number(r[5]).toFixed(4)) okth++; }
  out.push(`CONTROLE LEG seeds 1..40 contra T-245 (${f245}): mu igual em 8 casas ${okmu} de ${tot} ; theta_lin igual em 4 casas ${okth} de ${tot}`);
  const thLeg = leg.map((x) => x.th), sdLeg = sd(thLeg);
  const st245 = lines(fst245).find((l) => l.startsWith(`${ks} theta_lin`));
  out.push(`LEG (esta corrida) theta_lin n ${thLeg.length} mean ${mean(thLeg).toFixed(5)} sd ${sdLeg.toFixed(5)} ; linha de T-245 stats.txt: ${st245}`);
  // controle FIX mu
  const prim = fix.filter((x) => x.s <= Mprim);
  const mu = prim.map((x) => x.mur);
  const ndifmu = fix.filter((x) => x.mur !== x.mua).length;
  out.push(`CONTROLE FIX: replicas com mu_replica != mu_amostras (bit a bit) ${ndifmu} de ${fix.length}`);
  const fl = lines(f253), a = fl.find((l) => l.startsWith("FIX n 1000")), b = fl.find((l) => l.startsWith("FIX p95_t7"));
  out.push(`CONTROLE FIX mu M=${prim.length} esta corrida: mean ${mean(mu).toExponential(5)} sd ${sd(mu).toExponential(5)} p95_t7 ${q7(mu, 0.95).toExponential(5)}`);
  out.push(`  T-253 ${f253}: ${(a || "").split(" ").slice(0, 7).join(" ")} | ${(b || "").split(" ").slice(0, 3).join(" ")}`);
  const r1 = describe(`FIX_PRIM M=${prim.length}`, prim.map((x) => x.th), delta, out);
  if (fix.length > prim.length) describe(`FIX_SEC M=${fix.length}`, fix.map((x) => x.th), delta, out);
  out.push(`sd theta FIX_PRIM / sd theta LEG (esta corrida, 40 replicas) = ${(r1.sd / sdLeg).toFixed(4)} ; dentro de 10 por cento (0,9-1,1): ${r1.sd / sdLeg >= 0.9 && r1.sd / sdLeg <= 1.1}`);
  out.push(`delta / sd theta FIX_PRIM = ${(delta / r1.sd).toFixed(4)}`);
  out.push(`CRITERIO DE MORTE T-255 (escala 10^${ks}): delta ${delta.toFixed(4)} > p95D ${r1.p95D.toFixed(5)}: ${delta > r1.p95D}`);
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();

## research/tarefas/T-255/outbox/codigo/roda-t255.js

// research-meta
// id: research.tarefas.t-255.roda
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
// Lanca nulo_<k>.exe <cache> 40 <nfix> em <dir-scratch>, registra carga antes/durante/depois (Win32_Processor.LoadPercentage,
// memoria livre) e le TotalProcessorTime ENQUANTO o processo roda (OP-440). Equivalente em node do roda-t253.ps1.
// Uso: node roda-t255.js <dir-scratch> <k> <nfix> [tag]   (tag opcional sufixa os arquivos de saida: out_nulo_<k>_<tag>.txt etc.)
// ERRATA (mesmo dia): a 1a versao lia o CPU com o separador decimal da cultura pt-BR ("12,34"), Number() deu NaN nas duas
// escalas da 1a corrida. Esta versao forca a cultura invariante e troca virgula por ponto.
const { spawn, execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
function ps(cmd) { return execFileSync("powershell", ["-NoProfile", "-Command", cmd], { encoding: "utf8" }).trim(); }
function carga(d, k, T, rot) {
  const l = ps("$os=Get-CimInstance Win32_OperatingSystem; $c=Get-CimInstance Win32_Processor; \"LoadPercentage=$($c.LoadPercentage) FreePhysicalMemoryKB=$($os.FreePhysicalMemory)\"");
  fs.appendFileSync(path.join(d, `carga_${k}${T}.txt`), `${rot} ${l} hora=${new Date().toISOString()}\n`);
}
async function main() {
  const [d, ks, nfix, tag] = process.argv.slice(2);
  const k = Number(ks), T = tag ? "_" + tag : "";
  carga(d, k, T, "antes");
  const out = fs.openSync(path.join(d, `out_nulo_${k}${T}.txt`), "w"), err = fs.openSync(path.join(d, `err_nulo_${k}${T}.txt`), "w");
  const t0 = Date.now();
  const p = spawn(path.join(d, `nulo_${k}.exe`), [path.join(d, `cache${k}.bin`), "40", String(nfix)], { stdio: ["ignore", out, err] });
  let ultimo = 0, n = 0, fim = false, code = null;
  p.on("exit", (c) => { fim = true; code = c; });
  while (!fim) {
    await new Promise((r) => setTimeout(r, 15000));
    if (fim) break;
    try { ultimo = Number(ps(`(Get-Process -Id ${p.pid}).TotalProcessorTime.TotalSeconds.ToString([Globalization.CultureInfo]::InvariantCulture)`).replace(",", ".")); } catch (e) {}
    n++; if (n % 8 === 0) carga(d, k, T, `durante cpu_s=${ultimo.toFixed(1)}`);
  }
  carga(d, k, T, "depois");
  const par = (Date.now() - t0) / 1000;
  fs.appendFileSync(path.join(d, `tempos_${k}${T}.txt`), `nulo_${k} exit=${code} parede_s=${par.toFixed(1)} cpu_s_ultima_leitura_em_execucao=${ultimo.toFixed(1)} cpu_s/parede_s(ultima leitura / parede total; subestima)=${(ultimo / par).toFixed(3)}\n`);
}
if (require.main === module) main();
module.exports = { main };

## research/tarefas/T-255/outbox/resultado.md

---
id: RES-T-255
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-255
gerado_por: agente-cientifico
---

# RES-T-255 — com theta_lin por replica FIX (M=1000), |theta_lin(v2)-theta_lin(orig)| fica abaixo do p95 do nulo nas duas escalas; o criterio de morte NAO dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`** (todos os controles do pre-registro conferem; M=1000 primaria e M=2000 secundaria nas duas escalas). Rigor R2. `passou` significa que a execucao satisfez o criterio pre-registrado; **nao prova** "theta nao discrimina": delta <= p95D e ausencia de evidencia de discriminacao com uma estatistica de dispersao, e nao e potencia nem equivalencia (ver §6 e a proposta 1).
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `5dc212cd8bf62e4e01731a3f5d74ea8f4086d65f6920f88279f0069af96c7e27` (comando: `tr -d '\r' < preregistro.txt | sha256sum`, calculado antes da primeira compilacao; arquivo nao alterado depois; valor gravado em `tabelas/preregistro.sha256.txt`).
- Criterio de morte (tarefa.md): "theta nao discrimina" e abandonada se, a 10^7 ou a 10^8, delta = |theta_lin(original) - theta_lin(v2)| > p95D, onde p95D = p95 tipo 7 de |theta_lin - mediana| do nulo FIX com M>=1000. Medido: 10^7 delta 0,0498 contra p95D 0,28207; 10^8 delta 0,0310 contra p95D 0,18456 (`tabelas/stats_7.txt`, `tabelas/stats_8.txt`, linha `CRITERIO DE MORTE`). **Nao dispara em nenhuma escala.**
- Criterio de OP-932 (sd de theta FIX dentro de 10 por cento do de T-245 => conclusao de T-245 intacta): sd FIX/sd T-245 = 0,13676/0,13174 = 1,0381 a 10^7 (dentro: a conclusao de T-245 fica intacta *nesse sentido* a 10^7) e 0,09276/0,070464 = 1,3164 a 10^8 (fora: o sd correto e 32 por cento MAIOR que o de T-245, sentido que reforca "theta e ruidoso"; nao o contradiz). Quocientes recomputados dos `sd` de `stats_*.txt` (FIX_PRIM) e do `sd` de T-245 `stats.txt`, linhas `7 theta_lin` e `8 theta_lin`.

## 1. Montagem (etapa 0, ator cientifico-T255-s1)

Bundle congelado por `montar-contexto.js build` (totalBytes 626640 < 1000000, `bundle/prova-contexto.md`). Os tres `.cpp` (m2_ec_logdetrend de T-211, cornacchia-sucessor de T-235, compute-ap-sucessor de T-239 — este com `origem_estado=falhou`) foram declarados em `manifesto-montagem.md` com `origem_estado` antes do primeiro build (OP-921). `T-253/outbox/tabelas/out_nulo_{7,8}.txt` (406911 e 413047 bytes) ficaram em Exclusoes (estourariam o teto); o controle cruzado com T-253 usa so `stats_prim_{7,8}.txt`. As hashes de tabelas de T-245 em `manifesto-montagem.md` foram atualizadas por `montar-contexto.js refresh` (o `build` as acusou como divergentes porque minha primeira conferencia usou bytes CRLF crus; a ferramenta hasheia normalizado) — o refresh veio antes do congelamento.

## 2. Metodo

Motor: g++ 15.2.0 (MinGW-W64 ucrt, Windows; `g++ --version`), `-O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=<10^k>LL`. `nulo.cpp` gerado por `codigo/gera-copias-t255.js` (sha256 LF no `tabelas/gera-copias.log`: nulo.cpp 173f995c61b7f8a3ced860b8d49a879b2cbaf7a63ec24b128289c56a3ebda2c8; a cabeca de `nulo-t255.inc` e igual byte a byte ao prefixo de `nulo-t252.inc` de T-252: linha `cabeca(T-252, ate marca)==cabeca(T-255): true`).

Extensao (`codigo/nulo-t255.inc`): por replica FIX, `replica_fix` (mu pelo caminho de T-252, modo 1) **e** `amostras_fix` + `theta_de(sl,mu,-0.3,1.0,4000)` pelo mesmo fluxo de sinais — a mesma `theta_de` e os mesmos parametros do `SEED0`. Nulo: sinais sorteados com |a_p| de v2 preservado; a_p de v2 calculado uma vez por escala. Comando por escala: `nulo_k.exe <cache> 40 2000` (LEG 1..40 com theta, FIX 1..2000). Lancador `codigo/roda-t255.js`; estatistica `codigo/stats-t255.js` (p95 tipo 7; bootstrap percentil B=10000, xorshift64 semente 20261014 — escolha do pre-registro).

## 3. Controles (todos conferem)

Fonte de todos: `tabelas/out_nulo_7.txt`, `tabelas/out_nulo_8.txt` e `tabelas/stats_7|8.txt`.

- GT: `GT pi(10000000)=664579`, `GT pi(100000000)=5761455`; Hasse violado 0; zeros de v2 em p=1 mod 3: 3 (7, 13, 181).
- SEED0 (sinais reais de v2): 10^7 mu -0,00074189, theta_lin 1,0165; 10^8 mu 0,00013127, theta_lin 0,8054 — iguais aos de T-245 (`stats_*.txt` linha `SEED0 ... igual em 4 casas: true`). **Ressalva:** a referencia de theta so tem 4 casas (T-245 imprime `%.4f`), logo OP-932 pedia "8 decimais" e so 4 sao verificaveis; mu confere em 8.
- LEG seeds 1..40 contra as 40 linhas `SEED 1..40` de T-245 `out_nulo_{7,8}.txt`: mu igual em 8 casas **40 de 40**, theta_lin igual em 4 casas **40 de 40**, nas duas escalas (`CONTROLE LEG`). Isto valida `amostras`+`theta_de` na corrida; sd LEG da corrida 0,13174 e 0,07046 reproduzem o de T-245 `stats.txt`.
- Caminhos de mu: `mu_replica != mu_amostras` bit a bit: **0 de 2000** nas duas escalas (`FIM_FAMILIA FIX ... mu_diferente_entre_caminhos=0`).
- FIX mu M=1000 contra T-253 `stats_prim_{7,8}.txt`: 10^7 mean 5,31872e-5, sd 1,21422e-3, p95 2,06718e-3 (iguais); 10^8 mean 1,16983e-6, sd 4,10521e-4, p95 6,66908e-4 (iguais) (`CONTROLE FIX mu`).
- Determinismo: repeticao completa (`out_nulo_{7,8}_rep.txt`, V lido do cache) e identica a primeira, linha a linha, excluindo as linhas de tempo/cache/APV2/ZEROS: `cmp` sem diferencas, 2045 linhas por escala.

## 4. Resultados (fonte: `tabelas/stats_7.txt`, `tabelas/stats_8.txt`)

delta = |theta_lin(v2) - theta_lin(orig)| com theta de `out_logd_{orig,v2}_{7,8}.txt` de T-245 (linha `LINEAR (mu*pi)`, 4 casas): 10^7: |1,0165 - 0,9667| = 0,0498; 10^8: |0,8054 - 0,8364| = 0,0310.

| X | M | mean | sd | mediana | min | max | p95D (tipo 7) | IC95 boot de p95D | delta | delta/p95D | replicas D >= delta | delta > p95D |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 10^7 | 1000 (primaria) | 0,90511 | 0,13676 | 0,91793 | 0,3313 | 1,2000 | 0,28207 | [0,26117 ; 0,30920] | 0,0498 | 0,1766 | 657 de 1000 (65,70 por cento) | nao |
| 10^7 | 2000 (secundaria) | 0,90244 | 0,13757 | 0,91218 | 0,2613 | 1,2000 | 0,28782 | [0,26982 ; 0,28782] | 0,0498 | 0,1730 | 1331 de 2000 (66,55 por cento) | nao |
| 10^8 | 1000 (primaria) | 0,92720 | 0,09276 | 0,92768 | 0,4668 | 1,1990 | 0,18456 | [0,17781 ; 0,19386] | 0,0310 | 0,1680 | 718 de 1000 (71,80 por cento) | nao |
| 10^8 | 2000 (secundaria) | 0,92697 | 0,09393 | 0,92668 | 0,4668 | 1,2000 | 0,18907 | [0,18005 ; 0,19630] | 0,0310 | 0,1640 | 1453 de 2000 (72,65 por cento) | nao |

Complementares (`FIX_PRIM`): delta/sd = 0,3641 (10^7) e 0,3342 (10^8). Nulo de uma *diferenca* entre duas realizacoes independentes (pares disjuntos de sementes 2j-1, 2j): p95 de |theta_a - theta_b| = 0,38533 (10^7) e 0,23837 (10^8); pares com diferenca >= delta: 369 de 500 (73,80 por cento) e 407 de 500 (81,40 por cento). Nota: original e v2 compartilham quase todos os sinais, logo este nulo de pares e conservador *contra* "discrimina" (como dito no pre-registro); e informativo, nao e o criterio.

Predicoes do pre-registro (juizo) contra a medida: P1 (delta < p95D nas duas escalas, fracao D >= delta acima de 50 por cento): **confirmada** (65,70 e 71,80 por cento). P2 (razao sd FIX/LEG fora de 0,9-1,1 em ao menos uma escala): **confirmada** em 10^8 (1,3164), nao em 10^7 (1,0381, `sd theta FIX_PRIM / sd theta LEG` com LEG=40 replicas da corrida). P3 (distribuicao nao gaussiana, p95D maior que 1,645 sd e cauda esquerda mais pesada): **confirmada** — p95D/(1,645 sd) = 0,28207/(1,645*0,13676) = 1,25 e 0,18456/(1,645*0,09276) = 1,21 (aritmetica a mao sobre `stats_*.txt`); media abaixo da mediana (0,90511 < 0,91793; 0,92720 < 0,92768) e q05 mais distante da mediana que q95 a 10^7 (0,6668 contra 1,1155).

## 5. Anomalia (reportada antes de interpretar)

**theta_lin satura na borda superior da grade de alpha.** A funcao `theta_de` varre `a = -0.3 + t/3999`, `t=0..3999`, e devolve `a+0.5`; o teto e 1,2000. Contagem (`awk` sobre as linhas `FIX` de `out_nulo_{7,8}.txt`, coluna theta >= 1,1999): **23 de 2000 replicas a 10^7 (1,15 por cento) e 2 de 2000 a 10^8**; nenhuma na borda inferior (theta <= 0,2001: 0 e 0). O esperado era minimo interior; o observado e minimo na fronteira, onde o ranking e artefato da grade. Efeito no criterio: trunca a cauda direita de D e deixa a cauda esquerda sem teto; com 1,15 por cento das replicas no teto nao ha razao para o p95D de 10^7 mudar o sinal da conclusao (delta/p95D = 0,18), mas **nao testei** a sensibilidade do p95D a alargar a grade (nao e o objeto desta tarefa, `nulo-t255.inc` usa a grade do original). Distingue bug de fenomeno: o teto aparece tambem no programa original? Nao verificado aqui. Registrado como oportunidade em `propostas.md`.

## 6. Leitura (o que o numero sustenta e o que nao)

- Com sementes independentes e M=1000, o delta de theta_lin entre original e v2 (0,0498 e 0,0310) esta no **34,3 e 28,2 por cento inferiores** da distribuicao de |theta - mediana| do nulo (1 - 0,657 e 1 - 0,718, das contagens da tabela §4) e e 17,7 e 16,8 por cento do p95D. Isto e **compativel com** "theta nao discrimina" de T-245 (o sd do nulo, 0,137 e 0,093, e maior que delta), agora medido com sementes independentes em vez de correlacionadas; a afirmacao de T-245 nao e provada por isto.
- O que **nao** se segue: (i) delta vem de **uma** realizacao de original e **uma** de v2, com 4 casas; (ii) o nulo preserva |a_p| de **v2**, nao o do original; (iii) "dentro do nulo" nao e equivalencia nem potencia: o teste nao diz se theta *detectaria* a deriva de 0,126 por primo do original se a detectabilidade fosse medida injetando-a. Leitura (nao medida aqui): `theta_lin` subtrai `mu*pi` antes de ajustar, entao deriva linear deve ser quase invisivel a ele. A proposta 1 testa isso.
- O sinal da correcao T-245->FIX para o sd de theta e **dependente da escala**: 10^7 +3,8 por cento, 10^8 +31,6 por cento (§0); nao ha direcao fixa, como T-253 ja viu para mu (OP-931).

## 7. Tempo e carga (OP-440; informativo, nao e criterio)

Maquina: 12 nucleos logicos (inferencia da carga e do `%CPU` de `Win32_Processor`; nao medi o numero de nucleos nesta tarefa). Outras tarefas (T-256, T-257) rodaram em paralelo, carga nao controlada. Programas monothread, 2 processos simultaneos.
- **1a corrida** (a_p de v2 + LEG + FIX 2000; `tabelas/*_7.txt`, `*_8.txt`): parede 226,0 s (10^7) e 572,8 s (10^8), dos quais a_p de v2 26,7 s e 342,4 s (`APV2 tempo_s=`). Carga (`Win32_Processor.LoadPercentage`, %): antes 34 e 34; durante 100, 100, 71, 80, 39; depois 51 e 16. Memoria livre antes 13845504 e 13845480 KB. **CPU somado NAO foi medido nesta corrida**: o lancador leu `TotalProcessorTime` com virgula decimal (cultura pt-BR) e devolveu `NaN` (`tempos_7.txt`, `tempos_8.txt`); corrigido e documentado como errata no cabecalho de `roda-t255.js`.
- **2a corrida** (identica, V lido do cache, sem a_p; `tabelas/*_rep.txt`): parede 152,6 s (10^7) e 233,2 s (10^8); CPU da ultima leitura em execucao 124,1 s e 202,5 s, razao cpu/parede 0,813 e 0,868 (a ultima leitura precede o fim em ate 15 s, logo e piso). Carga antes 62 e 64 por cento; durante 23 e 22; depois 4 e 24. Memoria livre antes 13558236 e 13583032 KB.
- Custo por replica FIX com theta: (207,7 - 29,0)/2000 s = 0,089 s a 10^7 e (564,2 - 347,4)/2000 = 0,108 s a 10^8 (tempos `FIM_FAMILIA` da 1a corrida; contenção diferente entre as duas escalas).

## 8. Limites

Um unico modelo nulo (sinais independentes, |a_p| de v2 preservado); delta de uma realizacao com 4 casas; grade de alpha com teto (§5); nao ha ablacao da guarda (OP-925); nao reavalia mu (feito em T-253); nao promove claim nem retrata C-012/C-013. Binarios, cache de V e saidas brutas em tmpdir (`C:/Users/guilh/AppData/Local/Temp/t255`); regeneraveis por `gera-copias-t255.js` + g++ + `roda-t255.js`.

## 9. Digests (sha256 de bytes LF, 16 primeiros caracteres; `tr -d '\r' < arquivo | sha256sum`)

nulo-t255.inc e1193ad0113f4ddd ; gera-copias-t255.js 0dfd19b2812fcc0e ; stats-t255.js ab10d7638bafa477 ; roda-t255.js (versao corrigida) 4f0ba78ae02e8a61 ; out_nulo_7.txt a5170a3976b85f68 ; out_nulo_8.txt 5bcbe77fc567930a ; out_nulo_7_rep.txt e15478d17d27d776 ; out_nulo_8_rep.txt d5e490ddf05628bb ; stats_7.txt 943fef56b7a15a13 ; stats_8.txt e9e63983bcc50aef. Comando que gera as estatisticas: `node codigo/stats-t255.js out_nulo_k.txt out_logd_orig_k.txt out_logd_v2_k.txt out_nulo_T245_k.txt stats_prim_T253_k.txt stats_T245.txt k 1000`.

## 10. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: "estatistica secundaria (theta) medida em uma realizacao e comparada a um sd de nulo calculado com replicas correlacionadas" — o defeito de semente de OP-931 corrige o sd, mas o sentido e o tamanho da correcao dependem da escala (+3,8 e +31,6 por cento aqui). Frentes candidatas: qualquer estatistica de T-249/T-254 que reutilize o nulo correlacionado. Custo real de testar: ordem de minutos por escala (0,09-0,11 s por replica, §7) mais a_p uma vez. Risco de falsa analogia: o sinal do viés varia com a escala e com a estatistica; nao se transfere o sentido, so a necessidade de refazer o nulo.

## research/tarefas/T-255/outbox/tabelas/stats_7.txt

escala 10^7: theta_lin original 0.9667 (bundle/arquivos/research/tarefas/T-245/outbox/tabelas/out_logd_orig_7.txt) ; theta_lin v2 1.0165 (bundle/arquivos/research/tarefas/T-245/outbox/tabelas/out_logd_v2_7.txt) ; delta = |v2-orig| = 0.0498 (4 casas impressas nas fontes)
SEED0 mu -0.00074189 S2 -493.04 theta_lin 1.0165 ; theta_lin v2 de T-245: 1.0165 ; igual em 4 casas: true
FIM_FAMILIA LEG n=40 t=29.0s | FIM_FAMILIA FIX n=2000 mu_diferente_entre_caminhos=0 t=207.7s
CONTROLE LEG seeds 1..40 contra T-245 (bundle/arquivos/research/tarefas/T-245/outbox/tabelas/out_nulo_7.txt): mu igual em 8 casas 40 de 40 ; theta_lin igual em 4 casas 40 de 40
LEG (esta corrida) theta_lin n 40 mean 0.88553 sd 0.13174 ; linha de T-245 stats.txt: 7 theta_lin n 40 mean 0.885528 sd 0.13174 min 0.446600 max 1.10920 p95t7 1.04717 seed0 1.0165
CONTROLE FIX: replicas com mu_replica != mu_amostras (bit a bit) 0 de 2000
CONTROLE FIX mu M=1000 esta corrida: mean 5.31872e-5 sd 1.21422e-3 p95_t7 2.06718e-3
  T-253 bundle/arquivos/research/tarefas/T-253/outbox/tabelas/stats_prim_7.txt: FIX n 1000 mean 5.31872e-5 sd 1.21422e-3 | FIX p95_t7 2.06718e-3
FIX_PRIM M=1000 n 1000 mean 0.90511 sd 0.13676 median 0.91793 min 0.3313 max 1.2000 q25 0.8367 q75 0.9897 q05 0.6668 q95 1.1155
FIX_PRIM M=1000 D=|theta-mediana|: p95_t7 0.28207 IC95_boot [0.26117 ; 0.30920] ; delta 0.0498 ; delta/p95D 0.1766 ; replicas com D >= delta: 657 de 1000 (65.70 por cento) ; delta > p95D: false ; delta > limite sup do IC: false
FIX_PRIM M=1000 pares disjuntos (seed 2j-1, 2j) |theta_a-theta_b|: n 500 p95_t7 0.38533 IC95_boot [0.35109 ; 0.42751] ; pares com diferenca >= delta: 369 de 500 (73.80 por cento) ; delta > p95_pares: false
FIX_SEC M=2000 n 2000 mean 0.90244 sd 0.13757 median 0.91218 min 0.2613 max 1.2000 q25 0.8279 q75 0.9908 q05 0.6569 q95 1.1097
FIX_SEC M=2000 D=|theta-mediana|: p95_t7 0.28782 IC95_boot [0.26982 ; 0.28782] ; delta 0.0498 ; delta/p95D 0.1730 ; replicas com D >= delta: 1331 de 2000 (66.55 por cento) ; delta > p95D: false ; delta > limite sup do IC: false
FIX_SEC M=2000 pares disjuntos (seed 2j-1, 2j) |theta_a-theta_b|: n 1000 p95_t7 0.40248 IC95_boot [0.36834 ; 0.43463] ; pares com diferenca >= delta: 764 de 1000 (76.40 por cento) ; delta > p95_pares: false
sd theta FIX_PRIM / sd theta LEG (esta corrida, 40 replicas) = 1.0381 ; dentro de 10 por cento (0,9-1,1): true
delta / sd theta FIX_PRIM = 0.3641
CRITERIO DE MORTE T-255 (escala 10^7): delta 0.0498 > p95D 0.28207: false

## research/tarefas/T-255/outbox/tabelas/stats_8.txt

escala 10^8: theta_lin original 0.8364 (bundle/arquivos/research/tarefas/T-245/outbox/tabelas/out_logd_orig_8.txt) ; theta_lin v2 0.8054 (bundle/arquivos/research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt) ; delta = |v2-orig| = 0.0310 (4 casas impressas nas fontes)
SEED0 mu 0.00013127 S2 756.28 theta_lin 0.8054 ; theta_lin v2 de T-245: 0.8054 ; igual em 4 casas: true
FIM_FAMILIA LEG n=40 t=347.4s | FIM_FAMILIA FIX n=2000 mu_diferente_entre_caminhos=0 t=564.2s
CONTROLE LEG seeds 1..40 contra T-245 (bundle/arquivos/research/tarefas/T-245/outbox/tabelas/out_nulo_8.txt): mu igual em 8 casas 40 de 40 ; theta_lin igual em 4 casas 40 de 40
LEG (esta corrida) theta_lin n 40 mean 0.91860 sd 0.07046 ; linha de T-245 stats.txt: 8 theta_lin n 40 mean 0.918602 sd 0.070464 min 0.736600 max 1.05470 p95t7 1.02075 seed0 0.8054
CONTROLE FIX: replicas com mu_replica != mu_amostras (bit a bit) 0 de 2000
CONTROLE FIX mu M=1000 esta corrida: mean 1.16983e-6 sd 4.10521e-4 p95_t7 6.66908e-4
  T-253 bundle/arquivos/research/tarefas/T-253/outbox/tabelas/stats_prim_8.txt: FIX n 1000 mean 1.16983e-6 sd 4.10521e-4 | FIX p95_t7 6.66908e-4
FIX_PRIM M=1000 n 1000 mean 0.92720 sd 0.09276 median 0.92768 min 0.4668 max 1.1990 q25 0.8738 q75 0.9884 q05 0.7679 q95 1.0762
FIX_PRIM M=1000 D=|theta-mediana|: p95_t7 0.18456 IC95_boot [0.17781 ; 0.19386] ; delta 0.0310 ; delta/p95D 0.1680 ; replicas com D >= delta: 718 de 1000 (71.80 por cento) ; delta > p95D: false ; delta > limite sup do IC: false
FIX_PRIM M=1000 pares disjuntos (seed 2j-1, 2j) |theta_a-theta_b|: n 500 p95_t7 0.23837 IC95_boot [0.22494 ; 0.25982] ; pares com diferenca >= delta: 407 de 500 (81.40 por cento) ; delta > p95_pares: false
FIX_SEC M=2000 n 2000 mean 0.92697 sd 0.09393 median 0.92668 min 0.4668 max 1.2000 q25 0.8709 q75 0.9877 q05 0.7726 q95 1.0782
FIX_SEC M=2000 D=|theta-mediana|: p95_t7 0.18907 IC95_boot [0.18005 ; 0.19630] ; delta 0.0310 ; delta/p95D 0.1640 ; replicas com D >= delta: 1453 de 2000 (72.65 por cento) ; delta > p95D: false ; delta > limite sup do IC: false
FIX_SEC M=2000 pares disjuntos (seed 2j-1, 2j) |theta_a-theta_b|: n 1000 p95_t7 0.24536 IC95_boot [0.23756 ; 0.26457] ; pares com diferenca >= delta: 807 de 1000 (80.70 por cento) ; delta > p95_pares: false
sd theta FIX_PRIM / sd theta LEG (esta corrida, 40 replicas) = 1.3164 ; dentro de 10 por cento (0,9-1,1): false
delta / sd theta FIX_PRIM = 0.3342
CRITERIO DE MORTE T-255 (escala 10^8): delta 0.0310 > p95D 0.18456: false

## research/tarefas/T-255/outbox/tabelas/out_nulo_7.txt

GT pi(10000000)=664579
APV2 tempo_s=26.7 nonzero=332191 hasse_violacoes(+1e6 se p=2mod3 nao nulo)=0 zeros_em_p=1mod3=3
ZEROS_P1MOD3 primeiros: 7 13 181
V gravado em cache C:\Users\guilh\AppData\Local\Temp\t255\cache7.bin
E[a_p^2/p] sobre todos os primos = 0.998718 ; sigma_pred(mu) = sqrt(E/pi) = 1.225880e-03
SEED0 -0.00074189 -493.04 1.0165
COLUNAS LEG: seed mu S2 theta_lin
LEG 1 0.00003192 21.21 0.9699
LEG 2 0.00217957 1448.50 0.9937
LEG 3 0.00101039 671.49 0.4466
LEG 4 0.00215959 1435.22 0.9904
LEG 5 0.00110189 732.29 0.9672
LEG 6 0.00078250 520.03 1.0225
LEG 7 0.00183978 1222.68 0.8339
LEG 8 0.00028176 187.25 0.9547
LEG 9 0.00122898 816.75 0.9702
LEG 10 0.00080920 537.78 0.8277
LEG 11 0.00146336 972.52 0.6026
LEG 12 -0.00000554 -3.68 0.8672
LEG 13 0.00191684 1273.89 0.8057
LEG 14 0.00195946 1302.21 1.0385
LEG 15 0.00167292 1111.79 1.0470
LEG 16 0.00032457 215.70 1.0505
LEG 17 0.00054903 364.88 0.7236
LEG 18 -0.00006270 -41.67 0.7324
LEG 19 0.00031043 206.30 0.9249
LEG 20 0.00199209 1323.90 0.9007
LEG 21 0.00141785 942.28 0.8292
LEG 22 -0.00027383 -181.98 0.9154
LEG 23 0.00214733 1427.07 1.1092
LEG 24 0.00179211 1191.00 0.9529
LEG 25 -0.00048291 -320.93 0.8194
LEG 26 -0.00007830 -52.03 0.8559
LEG 27 0.00285258 1895.76 0.8207
LEG 28 0.00134199 891.86 0.9032
LEG 29 0.00222728 1480.21 0.9752
LEG 30 -0.00035848 -238.24 0.9132
LEG 31 0.00151188 1004.77 0.7046
LEG 32 0.00189021 1256.19 0.9702
LEG 33 -0.00005735 -38.11 0.8002
LEG 34 -0.00048258 -320.71 0.9027
LEG 35 0.00167015 1109.95 0.9097
LEG 36 0.00012973 86.21 0.8214
LEG 37 0.00224528 1492.17 0.9714
LEG 38 0.00034704 230.64 0.6706
LEG 39 0.00213126 1416.39 0.9977
LEG 40 0.00329418 2189.24 0.9084
FIM_FAMILIA LEG n=40 t=29.0s
COLUNAS FIX: seed mu_replica S2_replica mu_amostras theta_lin
FIX 1 9.9897640281e-04 663.8987 9.9897640281e-04 0.924181
FIX 2 3.2603754866e-04 216.6777 3.2603754866e-04 0.927932
FIX 3 7.9468476205e-04 528.1308 7.9468476205e-04 1.003701
FIX 4 -8.0182940277e-04 -532.8790 -8.0182940277e-04 0.931933
FIX 5 1.2663074604e-03 841.5613 1.2663074604e-03 1.117979
FIX 6 -1.1374829540e-03 -755.9473 -1.1374829540e-03 0.984946
FIX 7 1.9204326118e-03 1276.2792 1.9204326118e-03 0.916179
FIX 8 -4.6096036309e-04 -306.3446 -4.6096036309e-04 0.989697
FIX 9 -2.0550821954e-03 -1365.7645 -2.0550821954e-03 1.200000
FIX 10 3.7485860121e-04 249.1232 3.7485860121e-04 0.976194
FIX 11 -6.7918299418e-04 -451.3708 -6.7918299418e-04 1.107227
FIX 12 4.1877344743e-04 278.3080 4.1877344743e-04 0.941685
FIX 13 7.8197660976e-04 519.6852 7.8197660976e-04 0.806402
FIX 14 -1.3021022250e-03 -865.3498 -1.3021022250e-03 0.868667
FIX 15 4.7857442492e-04 318.0505 4.7857442492e-04 0.928932
FIX 16 -7.4466784556e-04 -494.8906 -7.4466784556e-04 0.892173
FIX 17 -8.5644157350e-04 -569.1731 -8.5644157350e-04 0.847912
FIX 18 1.8978416113e-03 1261.2657 1.8978416113e-03 0.825156
FIX 19 -5.8815808643e-04 -390.8775 -5.8815808643e-04 0.879420
FIX 20 -8.3068517591e-04 -552.0559 -8.3068517591e-04 0.939185
FIX 21 1.2460998777e-03 828.1318 1.2460998777e-03 0.686372
FIX 22 1.0902897906e-03 724.5837 1.0902897906e-03 0.916179
FIX 23 1.3129095890e-04 87.2532 1.3129095890e-04 0.699625
FIX 24 3.5310826498e-04 234.6683 3.5310826498e-04 0.868167
FIX 25 5.7981284466e-04 385.3314 5.7981284466e-04 0.855414
FIX 26 1.0131348200e-03 673.3081 1.0131348200e-03 1.102726
FIX 27 2.2484105884e-04 149.4246 2.2484105884e-04 0.975944
FIX 28 -5.3592074420e-04 -356.1617 -5.3592074420e-04 0.879670
FIX 29 7.8502702908e-04 521.7125 7.8502702908e-04 0.974194
FIX 30 9.8170376638e-06 6.5242 9.8170376638e-06 0.783396
FIX 31 -2.8670556449e-04 -190.5385 -2.8670556449e-04 0.982946
FIX 32 -2.7747476840e-03 -1844.0390 -2.7747476840e-03 0.895674
FIX 33 -9.7663860775e-04 -649.0535 -9.7663860775e-04 0.802901
FIX 34 7.0380680622e-04 467.7352 7.0380680622e-04 0.796399
FIX 35 -1.7965921896e-03 -1193.9774 -1.7965921896e-03 0.963941
FIX 36 -3.4324573475e-04 -228.1139 -3.4324573475e-04 0.887922
FIX 37 -7.7333572289e-04 -513.9427 -7.7333572289e-04 0.944186
FIX 38 7.5839121549e-04 504.0109 7.5839121549e-04 0.854164
FIX 39 1.7701012239e-03 1176.3721 1.7701012239e-03 0.656864
FIX 40 7.0737307045e-05 47.0105 7.0737307045e-05 0.973443
FIX 41 8.3625984845e-04 555.7607 8.3625984845e-04 0.850163
FIX 42 2.2461634219e-03 1492.7530 2.2461634219e-03 0.958690
FIX 43 8.9524516121e-06 5.9496 8.9524516121e-06 0.898175
FIX 44 2.4894145889e-04 165.4413 2.4894145889e-04 0.924181
FIX 45 2.2280030401e-03 1480.6840 2.2280030401e-03 0.813653
FIX 46 8.0738837338e-04 536.5734 8.0738837338e-04 0.990448
FIX 47 -9.2541967500e-04 -615.0145 -9.2541967500e-04 0.901675
FIX 48 8.9641245901e-04 595.7369 8.9641245901e-04 0.945686
FIX 49 -2.0228247296e-04 -134.4327 -2.0228247296e-04 0.943936
FIX 50 4.7837250365e-04 317.9163 4.7837250365e-04 0.972943
FIX 51 -3.6583597711e-04 -243.1269 -3.6583597711e-04 0.862416
FIX 52 -1.6139803819e-03 -1072.6175 -1.6139803819e-03 1.180495
FIX 53 1.5353839171e-03 1020.3839 1.5353839171e-03 0.822406
FIX 54 -1.0047052721e-04 -66.7706 -1.0047052721e-04 0.943186
FIX 55 8.4717360780e-04 563.0138 8.4717360780e-04 0.919180
FIX 56 -1.3446837151e-03 -893.6486 -1.3446837151e-03 0.764391
FIX 57 2.4666260030e-03 1639.2678 2.4666260030e-03 0.776394
FIX 58 7.7872092096e-04 517.5216 7.7872092096e-04 0.975444
FIX 59 -3.7509441594e-04 -249.2799 -3.7509441594e-04 0.935684
FIX 60 1.1876314274e-03 789.2749 1.1876314274e-03 0.793148
FIX 61 6.4716953046e-04 430.0953 6.4716953046e-04 1.005701
FIX 62 3.7267826725e-03 2476.7415 3.7267826725e-03 1.135734
FIX 63 4.9411588799e-04 328.3790 4.9411588799e-04 0.794149
FIX 64 1.3899048971e-03 923.7016 1.3899048971e-03 0.688372
FIX 65 -7.7509811141e-04 -515.1139 -7.7509811141e-04 0.788647
FIX 66 -3.6164834972e-04 -240.3439 -3.6164834972e-04 0.853163
FIX 67 3.6803018432e-04 244.5851 3.6803018432e-04 0.868917
FIX 68 -9.7212906893e-05 -64.6057 -9.7212906893e-05 1.121480
FIX 69 -7.2440135061e-04 -481.4219 -7.2440135061e-04 0.885171
FIX 70 2.3022794515e-03 1530.0466 2.3022794515e-03 0.840160
FIX 71 8.9883027044e-04 597.3437 8.9883027044e-04 1.200000
FIX 72 -2.2123248722e-04 -147.0265 -2.2123248722e-04 1.000450
FIX 73 3.7668477692e-04 250.3368 3.7668477692e-04 0.993198
FIX 74 -5.1997639167e-04 -345.5654 -5.1997639167e-04 0.949187
FIX 75 4.4343688318e-04 294.6988 4.4343688318e-04 1.057964
FIX 76 1.9498791587e-03 1295.8487 1.9498791587e-03 1.024706
FIX 77 1.4947941270e-03 993.4088 1.4947941270e-03 0.965691
FIX 78 -1.2587856354e-03 -836.5625 -1.2587856354e-03 1.017704
FIX 79 4.8277646183e-04 320.8431 4.8277646183e-04 0.780145
FIX 80 -1.4610607701e-03 -970.9903 -1.4610607701e-03 0.926182
FIX 81 -7.6967410211e-04 -511.5092 -7.6967410211e-04 0.955939
FIX 82 -1.1639958045e-03 -773.5672 -1.1639958045e-03 0.975944
FIX 83 6.7021508016e-04 445.4109 6.7021508016e-04 0.788397
FIX 84 2.9814431089e-04 198.1404 2.9814431089e-04 0.778395
FIX 85 -1.0482221161e-03 -696.6264 -1.0482221161e-03 0.950938
FIX 86 -1.8465535434e-03 -1227.1807 -1.8465535434e-03 1.136484
FIX 87 7.0363707254e-04 467.6224 7.0363707254e-04 0.876169
FIX 88 1.5703766660e-03 1043.6394 1.5703766660e-03 0.849162
FIX 89 4.8798749872e-06 3.2431 4.8798749872e-06 0.699875
FIX 90 6.4432049536e-04 428.2019 6.4432049536e-04 0.891173
FIX 91 1.0329328752e-03 686.4655 1.0329328752e-03 0.971693
FIX 92 -1.0485877192e-04 -69.6869 -1.0485877192e-04 0.904176
FIX 93 4.9087161074e-04 326.2230 4.9087161074e-04 0.802651
FIX 94 8.1012539693e-04 538.3923 8.1012539693e-04 1.069967
FIX 95 4.2654971716e-04 283.4760 4.2654971716e-04 0.935934
FIX 96 -1.0432100894e-03 -693.2955 -1.0432100894e-03 0.976194
FIX 97 -1.6908992836e-03 -1123.7362 -1.6908992836e-03 0.993448
FIX 98 9.0646981605e-04 602.4208 9.0646981605e-04 0.852163
FIX 99 -4.6510730513e-04 -309.1005 -4.6510730513e-04 1.005951
FIX 100 9.0094520573e-04 598.7493 9.0094520573e-04 0.885421
FIX 101 -1.1240892758e-03 -747.0461 -1.1240892758e-03 1.017454
FIX 102 5.0455468494e-04 335.3164 5.0455468494e-04 0.786897
FIX 103 2.8501280002e-04 189.4135 2.8501280002e-04 1.085471
FIX 104 -3.7937514896e-04 -252.1248 -3.7937514896e-04 0.959690
FIX 105 7.5145836248e-04 499.4034 7.5145836248e-04 0.703626
FIX 106 -2.9387409768e-04 -195.3026 -2.9387409768e-04 0.953438
FIX 107 5.8882447654e-04 391.3204 5.8882447654e-04 0.928182
FIX 108 5.3461061582e-04 355.2910 5.3461061582e-04 0.990448
FIX 109 -2.3019830724e-03 -1529.8496 -2.3019830724e-03 0.644611
FIX 110 1.1967632076e-04 79.5344 1.1967632076e-04 1.056464
FIX 111 -4.9357653244e-04 -328.0206 -4.9357653244e-04 1.113228
FIX 112 -2.1952365042e-03 -1458.9081 -2.1952365042e-03 1.034209
FIX 113 5.2668420916e-06 3.5002 5.2668420916e-06 0.803901
FIX 114 -3.5411640856e-04 -235.3383 -3.5411640856e-04 0.872168
FIX 115 -1.2658029739e-03 -841.2261 -1.2658029739e-03 0.957939
FIX 116 2.6576266046e-03 1766.2028 2.6576266046e-03 0.890423
FIX 117 2.5714388646e-04 170.8924 2.5714388646e-04 0.540335
FIX 118 2.7361225169e-05 18.1837 2.7361225169e-05 1.103726
FIX 119 -8.2732222824e-04 -549.8210 -8.2732222824e-04 0.877169
FIX 120 -1.0627500023e-03 -706.2813 -1.0627500023e-03 0.970693
FIX 121 1.3641740136e-03 906.6014 1.3641740136e-03 0.798650
FIX 122 -5.8154321486e-04 -386.4814 -5.8154321486e-04 0.956939
FIX 123 -5.7198589612e-04 -380.1298 -5.7198589612e-04 0.918430
FIX 124 7.2085960759e-04 479.0682 7.2085960759e-04 0.912428
FIX 125 3.8336287124e-04 254.7749 3.8336287124e-04 0.916429
FIX 126 8.7939944359e-04 584.4304 8.7939944359e-04 1.019455
FIX 127 4.5796034170e-04 304.3508 4.5796034170e-04 1.102976
FIX 128 -1.5660533518e-03 -1040.7662 -1.5660533518e-03 0.934184
FIX 129 -1.4910438176e-04 -99.0916 -1.4910438176e-04 0.858165
FIX 130 -7.3644058350e-04 -489.4229 -7.3644058350e-04 0.877669
FIX 131 -7.0775817657e-04 -470.3612 -7.0775817657e-04 0.904426
FIX 132 -1.6322116767e-04 -108.4734 -1.6322116767e-04 0.752638
FIX 133 -1.4398454764e-03 -956.8911 -1.4398454764e-03 0.901925
FIX 134 -2.3373881810e-04 -155.3379 -2.3373881810e-04 0.965191
FIX 135 -1.2444049845e-03 -827.0054 -1.2444049845e-03 0.619855
FIX 136 -1.6426372009e-03 -1091.6622 -1.6426372009e-03 0.971693
FIX 137 -2.1465061480e-03 -1426.5229 -2.1465061480e-03 0.898425
FIX 138 -1.0995010359e-04 -73.0705 -1.0995010359e-04 1.041210
FIX 139 -4.0921987582e-04 -271.9589 -4.0921987582e-04 0.859665
FIX 140 -2.1078638633e-03 -1400.8421 -2.1078638633e-03 0.874169
FIX 141 -2.3259099150e-04 -154.5751 -2.3259099150e-04 0.963941
FIX 142 -1.6558239399e-03 -1100.4258 -1.6558239399e-03 0.740635
FIX 143 4.2131858132e-04 279.9995 4.2131858132e-04 0.755639
FIX 144 -4.7408996926e-04 -315.0702 -4.7408996926e-04 0.598350
FIX 145 -1.0055967171e-03 -668.2985 -1.0055967171e-03 1.060215
FIX 146 -3.2682500423e-04 -217.2010 -3.2682500423e-04 1.065966
FIX 147 3.2099007253e-03 2133.2326 3.2099007253e-03 1.040710
FIX 148 2.4008249816e-03 1595.5379 2.4008249816e-03 1.070218
FIX 149 5.2931377796e-04 351.7708 5.2931377796e-04 0.955689
FIX 150 -1.3707952368e-03 -911.0017 -1.3707952368e-03 0.960440
FIX 151 9.4127262356e-04 625.5500 9.4127262356e-04 0.616354
FIX 152 -8.4067422630e-04 -558.6944 -8.4067422630e-04 0.761140
FIX 153 -1.3948322983e-03 -926.9763 -1.3948322983e-03 0.645111
FIX 154 -1.6326047477e-03 -1084.9948 -1.6326047477e-03 0.897174
FIX 155 -1.3460264154e-03 -894.5409 -1.3460264154e-03 1.034709
FIX 156 2.5955507135e-04 172.4948 2.5955507135e-04 1.038710
FIX 157 -2.6764864656e-05 -17.7874 -2.6764864656e-05 0.863416
FIX 158 -7.4688816422e-04 -496.3662 -7.4688816422e-04 0.978445
FIX 159 -1.7731443794e-03 -1178.3945 -1.7731443794e-03 1.056464
FIX 160 1.7967344967e-03 1194.0720 1.7967344967e-03 0.918680
FIX 161 6.8886382531e-04 457.8044 6.8886382531e-04 0.800900
FIX 162 -7.9733823954e-04 -529.8942 -7.9733823954e-04 0.928432
FIX 163 -2.2216067305e-04 -147.6433 -2.2216067305e-04 0.942186
FIX 164 1.3753677968e-03 914.0406 1.3753677968e-03 1.030458
FIX 165 1.0259419218e-03 681.8195 1.0259419218e-03 1.008952
FIX 166 7.2618897301e-05 48.2610 7.2618897301e-05 1.082221
FIX 167 -6.4176384744e-04 -426.5028 -6.4176384744e-04 0.900925
FIX 168 1.1280733014e-03 749.6938 1.1280733014e-03 1.139735
FIX 169 7.9892808905e-04 530.9508 7.9892808905e-04 0.715379
FIX 170 -1.2513185173e-03 -831.6000 -1.2513185173e-03 0.979695
FIX 171 8.6848148906e-04 577.1746 8.6848148906e-04 0.981195
FIX 172 -1.2877651473e-04 -85.5822 -1.2877651473e-04 0.878170
FIX 173 -3.1471695273e-04 -209.1543 -3.1471695273e-04 1.013453
FIX 174 6.0032194822e-04 398.9614 6.0032194822e-04 1.063966
FIX 175 8.3229958001e-05 55.3129 8.3229958001e-05 0.967442
FIX 176 6.2505083506e-04 415.3957 6.2505083506e-04 0.850663
FIX 177 -8.1602776987e-04 -542.3149 -8.1602776987e-04 0.935434
FIX 178 -1.0355504395e-03 -688.2051 -1.0355504395e-03 0.866917
FIX 179 3.4282424804e-04 227.8338 3.4282424804e-04 0.915679
FIX 180 -1.7742456762e-03 -1179.1264 -1.7742456762e-03 0.755139
FIX 181 3.1917664033e-04 212.1181 3.1917664033e-04 0.990698
FIX 182 9.9972482474e-05 66.4396 9.9972482474e-05 0.876419
FIX 183 4.8336414497e-04 321.2337 4.8336414497e-04 0.917179
FIX 184 -4.6962509300e-05 -31.2103 -4.6962509300e-05 0.832158
FIX 185 -1.1094677202e-03 -737.3289 -1.1094677202e-03 0.586347
FIX 186 -3.6833530445e-04 -244.7879 -3.6833530445e-04 0.732133
FIX 187 4.2723535168e-04 283.9316 4.2723535168e-04 0.883421
FIX 188 -2.0046324832e-03 -1332.2367 -2.0046324832e-03 0.951938
FIX 189 9.0086379426e-04 598.6952 9.0086379426e-04 0.978695
FIX 190 1.0190690596e-03 677.2519 1.0190690596e-03 0.854414
FIX 191 -1.2200795112e-03 -810.8392 -1.2200795112e-03 0.932933
FIX 192 1.4381855997e-03 955.7879 1.4381855997e-03 1.117229
FIX 193 9.7352428587e-04 646.9838 9.7352428587e-04 0.844411
FIX 194 -1.5770066654e-04 -104.8046 -1.5770066654e-04 0.975694
FIX 195 2.2574404225e-03 1500.2475 2.2574404225e-03 0.893173
FIX 196 1.2888959681e-03 856.5732 1.2888959681e-03 0.967942
FIX 197 -7.7154725576e-04 -512.7541 -7.7154725576e-04 0.936434
FIX 198 -1.3307921424e-03 -884.4165 -1.3307921424e-03 0.890173
FIX 199 -1.4805771488e-03 -983.9605 -1.4805771488e-03 0.854164
FIX 200 -3.2216091581e-03 -2141.0138 -3.2216091581e-03 0.871168
FIX 201 8.4498709587e-04 561.5607 8.4498709587e-04 0.884671
FIX 202 -1.3529425918e-03 -899.1372 -1.3529425918e-03 0.807902
FIX 203 -3.5214928776e-04 -234.0310 -3.5214928776e-04 0.506077
FIX 204 -8.9221889321e-04 -592.9499 -8.9221889321e-04 0.843161
FIX 205 2.8725641726e-04 190.9046 2.8725641726e-04 0.760640
FIX 206 -2.3790249571e-03 -1581.0500 -2.3790249571e-03 0.922181
FIX 207 -4.7074648097e-04 -312.8482 -4.7074648097e-04 1.046212
FIX 208 3.8997996635e-04 259.1725 3.8997996635e-04 0.847162
FIX 209 9.3713047258e-04 622.7972 9.3713047258e-04 0.726882
FIX 210 1.4406109872e-03 957.3998 1.4406109872e-03 0.885171
FIX 211 8.8151982040e-04 585.8396 8.8151982040e-04 0.997449
FIX 212 3.8210935166e-04 253.9419 3.8210935166e-04 0.944186
FIX 213 3.6932990255e-04 245.4489 3.6932990255e-04 1.133983
FIX 214 3.3778014729e-04 224.4816 3.3778014729e-04 1.116479
FIX 215 -1.2017866106e-03 -798.6821 -1.2017866106e-03 0.924931
FIX 216 -1.4781866786e-03 -982.3718 -1.4781866786e-03 0.760140
FIX 217 1.1604437867e-03 771.2066 1.1604437867e-03 1.076219
FIX 218 5.2298594465e-04 347.5655 5.2298594465e-04 0.885421
FIX 219 1.9448763396e-04 129.2524 1.9448763396e-04 1.046212
FIX 220 -1.4286167123e-04 -94.9429 -1.4286167123e-04 0.973443
FIX 221 1.7999668362e-04 119.6220 1.7999668362e-04 0.786397
FIX 222 -1.2995904567e-03 -863.6805 -1.2995904567e-03 1.025456
FIX 223 1.3950047119e-03 927.0908 1.3950047119e-03 0.982446
FIX 224 -1.6345619809e-03 -1086.2956 -1.6345619809e-03 0.922681
FIX 225 -2.7311342042e-05 -18.1505 -2.7311342042e-05 0.763391
FIX 226 8.4508654045e-04 561.6268 8.4508654045e-04 0.783896
FIX 227 -2.4937867010e-03 -1657.3183 -2.4937867010e-03 0.865916
FIX 228 -2.4846409653e-03 -1651.2402 -2.4846409653e-03 1.022956
FIX 229 7.7228416779e-04 513.2438 7.7228416779e-04 0.730883
FIX 230 1.2227157691e-03 812.5912 1.2227157691e-03 0.907927
FIX 231 -4.6065629340e-04 -306.1425 -4.6065629340e-04 0.943936
FIX 232 8.3086076589e-04 552.1726 8.3086076589e-04 0.838160
FIX 233 6.7792222243e-04 450.5329 6.7792222243e-04 1.009202
FIX 234 -1.8446738155e-04 -122.5931 -1.8446738155e-04 1.052213
FIX 235 5.9143462121e-04 393.0550 5.9143462121e-04 0.811653
FIX 236 -2.5618042889e-04 -170.2521 -2.5618042889e-04 0.784146
FIX 237 -1.7824412405e-04 -118.4573 -1.7824412405e-04 0.848412
FIX 238 2.8447467102e-04 189.0559 2.8447467102e-04 1.093473
FIX 239 1.4180199857e-03 942.3863 1.4180199857e-03 0.423306
FIX 240 -8.5557214497e-04 -568.5953 -8.5557214497e-04 0.939435
FIX 241 1.1862318534e-03 788.3448 1.1862318534e-03 0.876669
FIX 242 1.2930060397e-03 859.3047 1.2930060397e-03 0.999450
FIX 243 2.4821936983e-04 164.9614 2.4821936983e-04 0.976444
FIX 244 -1.6494633018e-03 -1096.1987 -1.6494633018e-03 0.996199
FIX 245 -4.6804278437e-04 -311.0514 -4.6804278437e-04 0.800900
FIX 246 3.4929249914e-03 2321.3246 3.4929249914e-03 0.861415
FIX 247 1.4371200573e-04 95.5080 1.4371200573e-04 0.870918
FIX 248 -9.8431204257e-04 -654.1531 -9.8431204257e-04 1.033458
FIX 249 -1.9783608527e-03 -1314.7771 -1.9783608527e-03 1.047212
FIX 250 2.1063129688e-04 139.9811 2.1063129688e-04 1.054464
FIX 251 -2.3284801107e-04 -154.7459 -2.3284801107e-04 0.882921
FIX 252 1.1377462672e-03 756.1223 1.1377462672e-03 0.497824
FIX 253 -1.6061881755e-03 -1067.4389 -1.6061881755e-03 0.884671
FIX 254 -7.2546432236e-04 -482.1284 -7.2546432236e-04 0.850663
FIX 255 1.1395129340e-03 757.2964 1.1395129340e-03 0.791148
FIX 256 6.1562612692e-04 409.1322 6.1562612692e-04 0.440060
FIX 257 -2.9190023722e-04 -193.9908 -2.9190023722e-04 0.739885
FIX 258 -1.3769599672e-03 -915.0987 -1.3769599672e-03 0.778895
FIX 259 1.3249420282e-03 880.5286 1.3249420282e-03 0.885171
FIX 260 -9.3592444573e-04 -621.9957 -9.3592444573e-04 0.716629
FIX 261 2.8170352514e-04 187.2142 2.8170352514e-04 0.933683
FIX 262 4.0244284198e-04 267.4551 4.0244284198e-04 0.981195
FIX 263 2.1175579681e-04 140.7285 2.1175579681e-04 0.861915
FIX 264 8.8152270755e-04 585.8415 8.8152270755e-04 0.978195
FIX 265 8.2019934008e-04 545.0873 8.2019934008e-04 1.132733
FIX 266 4.6421836504e-04 308.5098 4.6421836504e-04 1.014704
FIX 267 6.4726788514e-04 430.1606 6.4726788514e-04 0.937684
FIX 268 5.9246939163e-04 393.7427 5.9246939163e-04 0.827407
FIX 269 1.9180094290e-04 127.4669 1.9180094290e-04 0.771893
FIX 270 5.8420456373e-04 388.2501 5.8420456373e-04 0.847912
FIX 271 3.2040003043e-04 212.9311 3.2040003043e-04 0.506827
FIX 272 -8.9333392681e-04 -593.6910 -8.9333392681e-04 0.984946
FIX 273 1.3122006854e-03 872.0610 1.3122006854e-03 0.979195
FIX 274 -1.7577880533e-03 -1168.1890 -1.7577880533e-03 1.028457
FIX 275 3.0776908559e-03 2045.3687 3.0776908559e-03 0.903926
FIX 276 2.2001779592e-03 1462.1921 2.2001779592e-03 0.833658
FIX 277 1.2688256314e-03 843.2349 1.2688256314e-03 0.865916
FIX 278 -1.3896681824e-03 -923.5443 -1.3896681824e-03 0.838410
FIX 279 -4.4902122038e-04 -298.4101 -4.4902122038e-04 0.979195
FIX 280 -3.5219614758e-04 -234.0622 -3.5219614758e-04 1.001700
FIX 281 9.9093519715e-04 658.5547 9.9093519715e-04 0.938435
FIX 282 -4.7868886144e-04 -318.1266 -4.7868886144e-04 0.991198
FIX 283 -1.9001034543e-04 -126.2769 -1.9001034543e-04 0.836659
FIX 284 -3.6959095365e-04 -245.6224 -3.6959095365e-04 1.001950
FIX 285 1.5161040295e-03 1007.5709 1.5161040295e-03 0.866417
FIX 286 -9.2917845355e-05 -61.7512 -9.2917845355e-05 0.817904
FIX 287 6.4745002642e-04 430.2817 6.4745002642e-04 1.029207
FIX 288 -1.1371913691e-04 -75.5754 -1.1371913691e-04 1.022206
FIX 289 5.1827296872e-04 344.4333 5.1827296872e-04 0.784146
FIX 290 -1.4189319116e-04 -94.2992 -1.4189319116e-04 0.868917
FIX 291 5.1432553390e-05 34.1810 5.1432553390e-05 0.888672
FIX 292 8.1881252985e-04 544.1656 8.1881252985e-04 0.796399
FIX 293 1.5615879172e-03 1037.7985 1.5615879172e-03 0.676619
FIX 294 -9.0545857489e-04 -601.7488 -9.0545857489e-04 0.969192
FIX 295 2.7247634086e-04 181.0821 2.7247634086e-04 0.811153
FIX 296 -9.2927403919e-04 -617.5760 -9.2927403919e-04 0.608852
FIX 297 9.2339569884e-05 61.3669 9.2339569884e-05 0.846912
FIX 298 -9.3449680736e-04 -621.0470 -9.3449680736e-04 0.801650
FIX 299 -3.0908628403e-04 -205.4123 -3.0908628403e-04 0.947437
FIX 300 -1.9705109137e-03 -1309.5602 -1.9705109137e-03 0.757889
FIX 301 3.9818211225e-04 264.6235 3.9818211225e-04 0.405551
FIX 302 2.2802879509e-04 151.5431 2.2802879509e-04 0.988447
FIX 303 8.5553720000e-05 56.8572 8.5553720000e-05 0.799400
FIX 304 -1.1330457709e-03 -752.9984 -1.1330457709e-03 0.878920
FIX 305 -7.2012964744e-04 -478.5830 -7.2012964744e-04 0.800150
FIX 306 7.1942450801e-05 47.8114 7.1942450801e-05 0.903176
FIX 307 1.8537064247e-03 1231.9344 1.8537064247e-03 0.940935
FIX 308 -4.0844227887e-04 -271.4422 -4.0844227887e-04 1.016954
FIX 309 -6.7073056544e-04 -445.7534 -6.7073056544e-04 1.200000
FIX 310 -5.5118456326e-06 -3.6631 -5.5118456326e-06 0.824406
FIX 311 -1.3435984549e-03 -892.9273 -1.3435984549e-03 0.909427
FIX 312 6.5194716253e-04 433.2704 6.5194716253e-04 0.953438
FIX 313 -2.9755703615e-04 -197.7502 -2.9755703615e-04 0.725381
FIX 314 1.7724929484e-03 1177.9616 1.7724929484e-03 0.726632
FIX 315 2.5215682268e-04 167.5781 2.5215682268e-04 0.858665
FIX 316 1.0171479406e-03 675.9752 1.0171479406e-03 0.882421
FIX 317 -1.3419496388e-03 -891.8315 -1.3419496388e-03 0.916429
FIX 318 1.1302849025e-03 751.1636 1.1302849025e-03 1.148237
FIX 319 8.7568575914e-04 581.9624 8.7568575914e-04 0.769392
FIX 320 1.4514433578e-04 96.4599 1.4514433578e-04 0.464066
FIX 321 1.3174702073e-03 875.5630 1.3174702073e-03 0.859915
FIX 322 -3.3896230238e-04 -225.2672 -3.3896230238e-04 1.162241
FIX 323 -9.8401156657e-04 -653.9534 -9.8401156657e-04 1.200000
FIX 324 3.9833163111e-04 264.7228 3.9833163111e-04 0.836159
FIX 325 2.9935958913e-04 198.9481 2.9935958913e-04 0.872668
FIX 326 -1.1039814458e-03 -733.6829 -1.1039814458e-03 0.883921
FIX 327 -2.2965081071e-03 -1526.2111 -2.2965081071e-03 0.997699
FIX 328 -9.7395053752e-04 -647.2671 -9.7395053752e-04 0.965441
FIX 329 -8.6591674328e-04 -575.4701 -8.6591674328e-04 0.908427
FIX 330 1.1193219480e-03 743.8779 1.1193219480e-03 0.953938
FIX 331 2.0281584964e-03 1347.8715 2.0281584964e-03 0.817154
FIX 332 -3.0597064509e-03 -2033.4167 -3.0597064509e-03 0.914179
FIX 333 1.7182944139e-04 114.1942 1.7182944139e-04 0.865166
FIX 334 -1.6739856769e-03 -1112.4957 -1.6739856769e-03 0.841160
FIX 335 -9.7953101446e-04 -650.9757 -9.7953101446e-04 1.109727
FIX 336 8.5674648499e-04 569.3757 8.5674648499e-04 1.012953
FIX 337 -1.6995042809e-03 -1129.4549 -1.6995042809e-03 0.891173
FIX 338 1.1520165990e-03 765.6060 1.1520165990e-03 1.013703
FIX 339 2.9519298755e-03 1961.7906 2.9519298755e-03 1.085971
FIX 340 1.2301851384e-04 81.7555 1.2301851384e-04 0.798900
FIX 341 1.5609215029e-03 1037.3557 1.5609215029e-03 0.837409
FIX 342 -4.2932157805e-05 -28.5318 -4.2932157805e-05 0.936684
FIX 343 7.4578458998e-04 495.6328 7.4578458998e-04 0.891173
FIX 344 1.1491820822e-03 763.7223 1.1491820822e-03 0.947937
FIX 345 1.0930462019e-03 726.4156 1.0930462019e-03 1.101475
FIX 346 -1.0097382051e-03 -671.0508 -1.0097382051e-03 0.908177
FIX 347 2.6148713025e-03 1737.7886 2.6148713025e-03 1.048212
FIX 348 -2.4739254619e-03 -1644.1189 -2.4739254619e-03 0.908427
FIX 349 -2.6493447588e-03 -1760.6989 -2.6493447588e-03 0.821655
FIX 350 1.4670725208e-03 974.9856 1.4670725208e-03 0.878170
FIX 351 -7.9164146894e-04 -526.1083 -7.9164146894e-04 1.087972
FIX 352 -1.6695979828e-04 -110.9580 -1.6695979828e-04 0.937184
FIX 353 -1.4379507232e-03 -955.6319 -1.4379507232e-03 0.412803
FIX 354 2.1299472879e-03 1415.5182 2.1299472879e-03 0.768142
FIX 355 -3.4876023721e-05 -23.1779 -3.4876023721e-05 0.727882
FIX 356 1.4989521026e-03 996.1721 1.4989521026e-03 0.957439
FIX 357 -6.9698322275e-04 -463.2004 -6.9698322275e-04 0.958440
FIX 358 9.8462410863e-04 654.3605 9.8462410863e-04 0.950688
FIX 359 1.0231076180e-03 679.9358 1.0231076180e-03 1.045461
FIX 360 -9.3754966613e-05 -62.3076 -9.3754966613e-05 0.884921
FIX 361 8.2724094822e-04 549.7670 8.2724094822e-04 0.928432
FIX 362 6.3359793469e-04 421.0759 6.3359793469e-04 0.779895
FIX 363 -1.1122906462e-04 -73.9205 -1.1122906462e-04 0.768642
FIX 364 -2.8692524736e-04 -190.6845 -2.8692524736e-04 0.805651
FIX 365 -3.1817014288e-03 -2114.4920 -3.1817014288e-03 0.959940
FIX 366 1.5804465761e-04 105.0332 1.5804465761e-04 0.968442
FIX 367 -9.1923837853e-04 -610.9065 -9.1923837853e-04 1.041460
FIX 368 1.1427226557e-03 759.4295 1.1427226557e-03 0.905926
FIX 369 2.4115848730e-04 160.2689 2.4115848730e-04 0.714629
FIX 370 6.6365499554e-04 441.0512 6.6365499554e-04 0.991948
FIX 371 -4.1608643733e-04 -276.5223 -4.1608643733e-04 0.797899
FIX 372 2.4958736619e-04 165.8705 2.4958736619e-04 0.827907
FIX 373 -3.7272405405e-04 -247.7046 -3.7272405405e-04 1.007952
FIX 374 -2.9399166140e-04 -195.3807 -2.9399166140e-04 0.960440
FIX 375 -1.1440589039e-03 -760.3175 -1.1440589039e-03 0.770643
FIX 376 3.5763578102e-04 237.6772 3.5763578102e-04 0.957189
FIX 377 -1.0373953941e-03 -689.4312 -1.0373953941e-03 0.624606
FIX 378 -1.5660123527e-03 -1040.7389 -1.5660123527e-03 0.480570
FIX 379 1.0948359066e-03 727.6050 1.0948359066e-03 0.967942
FIX 380 -1.2210672092e-04 -81.1496 -1.2210672092e-04 1.058965
FIX 381 3.1009679980e-03 2060.8382 3.1009679980e-03 0.510078
FIX 382 2.4521095024e-04 162.9620 2.4521095024e-04 1.017704
FIX 383 -4.4649560510e-04 -296.7316 -4.4649560510e-04 0.824406
FIX 384 -2.3566949414e-04 -156.6210 -2.3566949414e-04 1.040460
FIX 385 1.7439141780e-03 1158.9687 1.7439141780e-03 1.190498
FIX 386 1.5324167155e-03 1018.4120 1.5324167155e-03 1.007952
FIX 387 1.9481012528e-04 129.4667 1.9481012528e-04 0.823156
FIX 388 1.0555958542e-03 701.5268 1.0555958542e-03 0.846912
FIX 389 -7.8784365318e-04 -523.5843 -7.8784365318e-04 0.961190
FIX 390 -4.4826304634e-04 -297.9062 -4.4826304634e-04 0.925931
FIX 391 5.1684623975e-04 343.4852 5.1684623975e-04 0.966942
FIX 392 -2.2784921073e-03 -1514.2380 -2.2784921073e-03 0.940435
FIX 393 -1.3432156592e-03 -892.6729 -1.3432156592e-03 0.977444
FIX 394 8.2473376753e-04 548.1007 8.2473376753e-04 1.082721
FIX 395 1.0691896088e-03 710.5610 1.0691896088e-03 0.789397
FIX 396 6.7658956647e-04 449.6472 6.7658956647e-04 0.989947
FIX 397 1.1795821832e-03 783.9255 1.1795821832e-03 0.747637
FIX 398 1.1845411858e-03 787.2212 1.1845411858e-03 0.596099
FIX 399 5.9910530630e-04 398.1528 5.9910530630e-04 0.869417
FIX 400 3.2048788860e-03 2129.8952 3.2048788860e-03 0.841410
FIX 401 -8.7414729578e-04 -580.9399 -8.7414729578e-04 0.837159
FIX 402 1.4194104944e-03 943.3104 1.4194104944e-03 0.886172
FIX 403 -2.5144869272e-03 -1671.0752 -2.5144869272e-03 1.040460
FIX 404 -5.7491118684e-04 -382.0739 -5.7491118684e-04 0.999700
FIX 405 -2.5484733543e-04 -169.3662 -2.5484733543e-04 0.906177
FIX 406 3.3049695566e-04 219.6413 3.3049695566e-04 0.924681
FIX 407 1.7369102635e-03 1154.3141 1.7369102635e-03 0.974694
FIX 408 5.4653951612e-04 363.2187 5.4653951612e-04 0.968942
FIX 409 -1.8746052868e-03 -1245.8233 -1.8746052868e-03 1.130483
FIX 410 5.4178804000e-04 360.0610 5.4178804000e-04 0.728132
FIX 411 1.5500880649e-03 1030.1560 1.5500880649e-03 0.997449
FIX 412 1.9935058891e-04 132.4842 1.9935058891e-04 0.743886
FIX 413 -5.9442995372e-04 -395.0457 -5.9442995372e-04 0.843661
FIX 414 -3.0420783081e-04 -202.1701 -3.0420783081e-04 0.929182
FIX 415 -8.8468923271e-04 -587.9459 -8.8468923271e-04 0.941185
FIX 416 5.0384505167e-04 334.8448 5.0384505167e-04 0.993198
FIX 417 -1.8327715793e-03 -1218.0215 -1.8327715793e-03 0.941935
FIX 418 1.6561870162e-03 1100.6671 1.6561870162e-03 0.936434
FIX 419 -1.4567614709e-03 -968.1331 -1.4567614709e-03 0.788647
FIX 420 2.9563932683e-03 1964.7569 2.9563932683e-03 0.899425
FIX 421 5.3700081766e-04 356.8795 5.3700081766e-04 0.585096
FIX 422 -3.0111482836e-04 -200.1146 -3.0111482836e-04 0.958940
FIX 423 8.8669282480e-04 589.2774 8.8669282480e-04 0.877419
FIX 424 1.2011012081e-03 798.2266 1.2011012081e-03 0.826657
FIX 425 1.1000864476e-03 731.0944 1.1000864476e-03 1.020205
FIX 426 5.7785969408e-05 38.4033 5.7785969408e-05 0.939935
FIX 427 -9.6135674194e-05 -63.8898 -9.6135674194e-05 0.864416
FIX 428 1.7553935782e-04 116.6598 1.7553935782e-04 0.826657
FIX 429 3.8639279179e-04 256.7885 3.8639279179e-04 0.789897
FIX 430 -4.6225137693e-04 -307.2026 -4.6225137693e-04 0.863166
FIX 431 -6.1681951741e-04 -409.9253 -6.1681951741e-04 0.956189
FIX 432 -1.0841273994e-03 -720.4883 -1.0841273994e-03 0.808152
FIX 433 1.1790192659e-03 783.5514 1.1790192659e-03 0.952688
FIX 434 1.3138072569e-03 873.1287 1.3138072569e-03 1.106227
FIX 435 -1.8690315833e-04 -124.2119 -1.8690315833e-04 1.086722
FIX 436 2.6754523886e-03 1778.0495 2.6754523886e-03 0.750388
FIX 437 -1.7415779565e-04 -115.7416 -1.7415779565e-04 1.167992
FIX 438 -1.1375564161e-03 -755.9961 -1.1375564161e-03 0.744886
FIX 439 6.5015929214e-05 43.2082 6.5015929214e-05 0.963941
FIX 440 9.2569131234e-04 615.1950 9.2569131234e-04 0.901175
FIX 441 3.2592466215e-04 216.6027 3.2592466215e-04 0.786147
FIX 442 1.2801915092e-03 850.7884 1.2801915092e-03 0.742136
FIX 443 -1.5292208321e-03 -1016.2881 -1.5292208321e-03 1.054464
FIX 444 1.0616150428e-03 705.5271 1.0616150428e-03 0.731883
FIX 445 1.1793885941e-03 783.7969 1.1793885941e-03 1.061965
FIX 446 1.3664264863e-03 908.0983 1.3664264863e-03 0.985946
FIX 447 2.2287678987e-04 148.1192 2.2287678987e-04 0.543586
FIX 448 -1.4101724565e-03 -937.1710 -1.4101724565e-03 0.573343
FIX 449 -5.2906191152e-04 -351.6034 -5.2906191152e-04 0.667367
FIX 450 -1.8519779038e-04 -123.0786 -1.8519779038e-04 0.830658
FIX 451 1.3288379621e-03 883.1178 1.3288379621e-03 1.048962
FIX 452 -1.6552935200e-03 -1100.0733 -1.6552935200e-03 0.768392
FIX 453 -3.4607370524e-04 -229.9933 -3.4607370524e-04 0.992698
FIX 454 1.3851901490e-03 920.5683 1.3851901490e-03 0.766642
FIX 455 -8.0721615765e-04 -536.4589 -8.0721615765e-04 0.914179
FIX 456 -8.0281635296e-04 -533.5349 -8.0281635296e-04 0.897424
FIX 457 -1.2148724106e-03 -807.3787 -1.2148724106e-03 0.759640
FIX 458 1.1457920329e-03 761.4693 1.1457920329e-03 0.526832
FIX 459 -9.3364888924e-04 -620.4834 -9.3364888924e-04 0.887172
FIX 460 3.1868671460e-04 211.7925 3.1868671460e-04 0.898925
FIX 461 1.5589881396e-03 1036.0708 1.5589881396e-03 0.907927
FIX 462 8.2160206877e-04 546.0195 8.2160206877e-04 1.137734
FIX 463 6.2775174844e-04 417.1906 6.2775174844e-04 1.001450
FIX 464 1.8111145232e-03 1203.6287 1.8111145232e-03 1.011453
FIX 465 6.7120371004e-05 44.6068 6.7120371004e-05 0.985196
FIX 466 2.4666695158e-03 1639.2968 2.4666695158e-03 0.888172
FIX 467 1.1137121298e-03 740.1497 1.1137121298e-03 1.009202
FIX 468 -3.9820449429e-04 -264.6383 -3.9820449429e-04 0.869917
FIX 469 -1.4998411497e-03 -996.7629 -1.4998411497e-03 1.200000
FIX 470 -1.0353482516e-03 -688.0707 -1.0353482516e-03 0.776644
FIX 471 -1.2592845882e-03 -836.8941 -1.2592845882e-03 1.039210
FIX 472 -2.6589815774e-04 -176.7103 -2.6589815774e-04 0.974944
FIX 473 8.6823679655e-04 577.0119 8.6823679655e-04 0.948437
FIX 474 -1.5279148039e-03 -1015.4201 -1.5279148039e-03 0.916179
FIX 475 8.8571847050e-04 588.6299 8.8571847050e-04 1.036709
FIX 476 -1.2064087300e-03 -801.7539 -1.2064087300e-03 1.033708
FIX 477 4.3023910038e-04 285.9279 4.3023910038e-04 1.030208
FIX 478 -8.0508148330e-04 -535.0402 -8.0508148330e-04 1.101475
FIX 479 -1.4977558547e-03 -995.3771 -1.4977558547e-03 0.840910
FIX 480 1.6375662050e-03 1088.2921 1.6375662050e-03 0.485821
FIX 481 -1.3555489596e-03 -900.8694 -1.3555489596e-03 0.889172
FIX 482 -6.6620633977e-04 -442.7467 -6.6620633977e-04 0.755889
FIX 483 -1.1101017615e-03 -737.7503 -1.1101017615e-03 0.965441
FIX 484 2.6304886322e-03 1748.1675 2.6304886322e-03 0.833408
FIX 485 4.5412012983e-04 301.7987 4.5412012983e-04 0.959940
FIX 486 -1.4900343374e-03 -990.2455 -1.4900343374e-03 0.863666
FIX 487 -1.3384862412e-03 -889.5298 -1.3384862412e-03 1.041460
FIX 488 -3.0890485980e-04 -205.2917 -3.0890485980e-04 0.896174
FIX 489 -2.7413311910e-04 -182.1831 -2.7413311910e-04 0.759640
FIX 490 1.1787991990e-04 78.3405 1.1787991990e-04 0.868917
FIX 491 -8.1622794387e-04 -542.4480 -8.1622794387e-04 0.867167
FIX 492 6.3727920672e-04 423.5224 6.3727920672e-04 0.726382
FIX 493 1.2667806448e-03 841.8758 1.2667806448e-03 0.860165
FIX 494 8.4893134693e-04 564.1819 8.4893134693e-04 0.839910
FIX 495 -9.2167940274e-04 -612.5288 -9.2167940274e-04 1.001450
FIX 496 1.1764971639e-03 781.8753 1.1764971639e-03 0.786897
FIX 497 -4.9182313116e-06 -3.2686 -4.9182313116e-06 1.058215
FIX 498 4.7564257909e-04 316.1021 4.7564257909e-04 0.989447
FIX 499 -4.5485536200e-04 -302.2873 -4.5485536200e-04 1.109727
FIX 500 -2.3068986633e-03 -1533.1164 -2.3068986633e-03 0.940935
FIX 501 1.1026082263e-03 732.7703 1.1026082263e-03 0.966942
FIX 502 3.3361049506e-04 221.7105 3.3361049506e-04 0.990198
FIX 503 -2.8863720308e-03 -1918.2222 -2.8863720308e-03 0.973443
FIX 504 2.9717869119e-03 1974.9872 2.9717869119e-03 0.805401
FIX 505 -2.1762695206e-04 -144.6303 -2.1762695206e-04 1.000200
FIX 506 1.1299481031e-03 750.9398 1.1299481031e-03 1.034959
FIX 507 7.0885536770e-05 47.1090 7.0885536770e-05 1.063466
FIX 508 6.7274183775e-04 447.0901 6.7274183775e-04 0.927182
FIX 509 1.8984335902e-03 1261.6591 1.8984335902e-03 0.399550
FIX 510 6.9774431886e-04 463.7062 6.9774431886e-04 0.834159
FIX 511 2.6530896567e-04 176.3188 2.6530896567e-04 0.744136
FIX 512 -1.9146447696e-03 -1272.4327 -1.9146447696e-03 0.780895
FIX 513 1.1182923737e-03 743.1936 1.1182923737e-03 0.944186
FIX 514 -1.2778988831e-03 -849.2648 -1.2778988831e-03 0.994699
FIX 515 -5.6833119599e-04 -377.7010 -5.6833119599e-04 0.944686
FIX 516 3.0956585474e-04 205.7310 3.0956585474e-04 0.941185
FIX 517 1.4189637955e-03 943.0135 1.4189637955e-03 0.875419
FIX 518 -8.3433876570e-04 -554.4840 -8.3433876570e-04 0.985196
FIX 519 -2.5202781518e-03 -1674.9239 -2.5202781518e-03 1.176744
FIX 520 -5.2694997224e-04 -350.1999 -5.2694997224e-04 0.955189
FIX 521 9.8525271762e-04 654.7783 9.8525271762e-04 0.870918
FIX 522 -1.6678678135e-03 -1108.4299 -1.6678678135e-03 0.921930
FIX 523 -7.3734752082e-04 -490.0257 -7.3734752082e-04 0.687872
FIX 524 1.7669138568e-03 1174.2538 1.7669138568e-03 1.012453
FIX 525 -2.0235584536e-04 -134.4814 -2.0235584536e-04 1.029957
FIX 526 -5.3868990565e-04 -358.0020 -5.3868990565e-04 1.020955
FIX 527 -1.7768417562e-03 -1180.8517 -1.7768417562e-03 0.921180
FIX 528 -1.3853383073e-03 -920.6667 -1.3853383073e-03 1.066967
FIX 529 2.6809548066e-04 178.1706 2.6809548066e-04 0.937434
FIX 530 -1.1224464756e-03 -745.9544 -1.1224464756e-03 0.911678
FIX 531 -1.3591794060e-04 -90.3282 -1.3591794060e-04 0.876419
FIX 532 2.1353064928e-03 1419.0799 2.1353064928e-03 0.822906
FIX 533 4.6965570404e-04 312.1233 4.6965570404e-04 1.122981
FIX 534 4.3143761516e-04 286.7244 4.3143761516e-04 1.021455
FIX 535 -7.1134433025e-04 -472.7445 -7.1134433025e-04 0.907427
FIX 536 -2.9718973512e-05 -19.7506 -2.9718973512e-05 0.903426
FIX 537 -2.4169538160e-04 -160.6257 -2.4169538160e-04 1.018205
FIX 538 4.1357924448e-05 27.4856 4.1357924448e-05 0.811153
FIX 539 -8.8862392407e-04 -590.5608 -8.8862392407e-04 0.927932
FIX 540 7.9358063189e-05 52.7397 7.9358063189e-05 0.939935
FIX 541 1.4750420852e-03 980.2820 1.4750420852e-03 0.993698
FIX 542 1.7827883656e-05 11.8480 1.7827883656e-05 1.030458
FIX 543 -1.7069361206e-03 -1134.3939 -1.7069361206e-03 0.952688
FIX 544 -2.8641100699e-04 -190.3427 -2.8641100699e-04 0.929432
FIX 545 -1.0632484187e-04 -70.6613 -1.0632484187e-04 1.055714
FIX 546 -2.6424477682e-03 -1756.1153 -2.6424477682e-03 0.985946
FIX 547 -4.5624592450e-04 -303.2115 -4.5624592450e-04 0.977194
FIX 548 1.4876230494e-03 988.6430 1.4876230494e-03 0.924431
FIX 549 1.9344384692e-03 1285.5872 1.9344384692e-03 0.925431
FIX 550 -1.1366735812e-03 -755.4094 -1.1366735812e-03 0.893923
FIX 551 9.8234314563e-04 652.8446 9.8234314563e-04 1.040710
FIX 552 -6.4754754883e-04 -430.3465 -6.4754754883e-04 1.119480
FIX 553 1.1705145630e-03 777.8994 1.1705145630e-03 0.794399
FIX 554 6.8996944159e-05 45.8539 6.8996944159e-05 0.966192
FIX 555 -9.9204516665e-05 -65.9292 -9.9204516665e-05 1.064966
FIX 556 -7.9603385684e-04 -529.0274 -7.9603385684e-04 0.936684
FIX 557 1.4430056698e-03 958.9913 1.4430056698e-03 0.881170
FIX 558 -5.8698872504e-06 -3.9010 -5.8698872504e-06 0.895674
FIX 559 -1.1381606890e-03 -756.3977 -1.1381606890e-03 1.122981
FIX 560 -1.2371831383e-03 -822.2059 -1.2371831383e-03 0.838410
FIX 561 9.1501846831e-04 608.1021 9.1501846831e-04 0.963191
FIX 562 1.2870966013e-04 85.5377 1.2870966013e-04 0.898925
FIX 563 1.5843735027e-03 1052.9414 1.5843735027e-03 0.873168
FIX 564 -7.0615243054e-05 -46.9294 -7.0615243054e-05 0.970693
FIX 565 7.9755327751e-04 530.0372 7.9755327751e-04 0.617854
FIX 566 -9.7196542617e-04 -645.9478 -9.7196542617e-04 1.031708
FIX 567 1.4951842131e-03 993.6680 1.4951842131e-03 0.960440
FIX 568 -5.1813419592e-04 -344.3411 -5.1813419592e-04 0.997199
FIX 569 -1.6758507590e-03 -1113.7352 -1.6758507590e-03 1.085971
FIX 570 -1.8787643357e-03 -1248.5873 -1.8787643357e-03 0.802151
FIX 571 3.6895731958e-04 245.2013 3.6895731958e-04 0.875419
FIX 572 7.0598309222e-04 469.1815 7.0598309222e-04 1.078220
FIX 573 5.3631154297e-04 356.4214 5.3631154297e-04 0.922431
FIX 574 -4.9943029656e-05 -33.1911 -4.9943029656e-05 0.924931
FIX 575 1.9271565629e-03 1280.7478 1.9271565629e-03 1.200000
FIX 576 -3.6373387426e-05 -24.1730 -3.6373387426e-05 0.993698
FIX 577 -2.2066957875e-03 -1466.5237 -2.2066957875e-03 0.900925
FIX 578 3.3459263970e-04 222.3632 3.3459263970e-04 0.593598
FIX 579 9.1098897637e-04 605.4241 9.1098897637e-04 0.906677
FIX 580 8.8159205736e-04 585.8876 8.8159205736e-04 0.919180
FIX 581 -1.8262642801e-03 -1213.6969 -1.8262642801e-03 0.905926
FIX 582 -1.3829537137e-04 -91.9082 -1.3829537137e-04 1.032458
FIX 583 4.5010264187e-04 299.1288 4.5010264187e-04 0.922431
FIX 584 6.4172989515e-04 426.4802 6.4172989515e-04 1.044211
FIX 585 -1.7967557060e-04 -119.4086 -1.7967557060e-04 0.881670
FIX 586 1.5201348875e-03 1010.2497 1.5201348875e-03 0.848662
FIX 587 -4.7591762303e-04 -316.2849 -4.7591762303e-04 0.533833
FIX 588 -1.0430886380e-03 -693.2148 -1.0430886380e-03 0.975944
FIX 589 -1.6173809103e-03 -1074.8774 -1.6173809103e-03 0.895924
FIX 590 -4.8654706022e-04 -323.3490 -4.8654706022e-04 0.576844
FIX 591 2.9131671064e-03 1936.0297 2.9131671064e-03 0.425306
FIX 592 -1.9711540822e-04 -130.9988 -1.9711540822e-04 1.037209
FIX 593 4.7835126934e-04 317.9022 4.7835126934e-04 0.898175
FIX 594 -5.0002495293e-04 -332.3061 -5.0002495293e-04 0.797649
FIX 595 -1.7372086990e-03 -1154.5124 -1.7372086990e-03 0.983196
FIX 596 9.5441866187e-05 63.4287 9.5441866187e-05 1.169742
FIX 597 -1.4601373701e-03 -970.3766 -1.4601373701e-03 0.851163
FIX 598 -1.9890595815e-04 -132.1887 -1.9890595815e-04 0.378295
FIX 599 5.1055938136e-04 339.3070 5.1055938136e-04 0.794399
FIX 600 9.2862942204e-04 617.1476 9.2862942204e-04 0.926432
FIX 601 -1.1059241711e-03 -734.9740 -1.1059241711e-03 0.668867
FIX 602 -8.9274647979e-04 -593.3006 -8.9274647979e-04 1.012453
FIX 603 -4.9186773715e-04 -326.8850 -4.9186773715e-04 0.916679
FIX 604 -1.5088395800e-03 -1002.7431 -1.5088395800e-03 1.200000
FIX 605 -2.5560187809e-03 -1698.6764 -2.5560187809e-03 1.089722
FIX 606 -1.3552439490e-03 -900.6667 -1.3552439490e-03 0.971693
FIX 607 -2.6232536860e-04 -174.3359 -2.6232536860e-04 0.923681
FIX 608 8.3713581821e-05 55.6343 8.3713581821e-05 1.038710
FIX 609 -1.3725465087e-03 -912.1656 -1.3725465087e-03 0.776394
FIX 610 9.2241309013e-04 613.0164 9.2241309013e-04 0.805151
FIX 611 -1.8495998804e-03 -1229.2052 -1.8495998804e-03 0.821655
FIX 612 1.1427150079e-03 759.4244 1.1427150079e-03 0.869167
FIX 613 -9.5473296193e-06 -6.3450 -9.5473296193e-06 0.819405
FIX 614 2.7798951808e-04 184.7460 2.7798951808e-04 1.006452
FIX 615 -3.5609483838e-04 -236.6532 -3.5609483838e-04 0.929682
FIX 616 2.2410821757e-03 1489.3762 2.2410821757e-03 0.846662
FIX 617 2.3891725124e-04 158.7794 2.3891725124e-04 1.058715
FIX 618 -7.6075872707e-04 -505.5843 -7.6075872707e-04 0.772893
FIX 619 -5.6735012418e-04 -377.0490 -5.6735012418e-04 0.894924
FIX 620 3.0027330434e-03 1995.5533 3.0027330434e-03 0.820405
FIX 621 -1.9553986449e-03 -1299.5169 -1.9553986449e-03 0.980445
FIX 622 -9.1029072206e-05 -60.4960 -9.1029072206e-05 0.847412
FIX 623 -1.3008227956e-03 -864.4995 -1.3008227956e-03 0.826407
FIX 624 -9.2348244992e-04 -613.7270 -9.2348244992e-04 0.883671
FIX 625 1.1593586161e-03 770.4854 1.1593586161e-03 0.858165
FIX 626 -4.0088297261e-04 -266.4184 -4.0088297261e-04 0.725131
FIX 627 1.7756517592e-03 1180.0609 1.7756517592e-03 0.927432
FIX 628 -1.9344265406e-03 -1285.5793 -1.9344265406e-03 0.854664
FIX 629 4.8814285324e-04 324.4095 4.8814285324e-04 0.884921
FIX 630 2.0588869981e-03 1368.2931 2.0588869981e-03 0.903926
FIX 631 -9.2999630836e-04 -618.0560 -9.2999630836e-04 0.721130
FIX 632 2.8500002431e-04 189.4050 2.8500002431e-04 0.831658
FIX 633 5.1595654310e-04 342.8939 5.1595654310e-04 1.200000
FIX 634 -5.6651799861e-05 -37.6496 -5.6651799861e-05 0.892173
FIX 635 5.2426914198e-04 348.4183 5.2426914198e-04 0.847412
FIX 636 -7.8577762489e-04 -522.2113 -7.8577762489e-04 0.940185
FIX 637 -1.7230221707e-03 -1145.0844 -1.7230221707e-03 1.016454
FIX 638 1.0948895482e-03 727.6406 1.0948895482e-03 0.802901
FIX 639 -8.0724243401e-04 -536.4764 -8.0724243401e-04 1.154489
FIX 640 1.4368520799e-04 95.4902 1.4368520799e-04 0.933433
FIX 641 -8.2714458031e-04 -549.7029 -8.2714458031e-04 1.060965
FIX 642 -8.7862208798e-04 -583.9138 -8.7862208798e-04 0.957689
FIX 643 -7.1545025786e-04 -475.4732 -7.1545025786e-04 0.807402
FIX 644 -3.2365272548e-05 -21.5093 -3.2365272548e-05 0.773143
FIX 645 -3.8849786167e-04 -258.1875 -3.8849786167e-04 0.715129
FIX 646 2.8144630784e-04 187.0433 2.8144630784e-04 0.917429
FIX 647 1.7856007395e-03 1186.6728 1.7856007395e-03 0.873168
FIX 648 -2.2175563852e-03 -1473.7414 -2.2175563852e-03 0.873418
FIX 649 -2.0048564526e-03 -1332.3855 -2.0048564526e-03 0.997699
FIX 650 4.3730757210e-04 290.6254 4.3730757210e-04 1.017204
FIX 651 9.2228007601e-04 612.9280 9.2228007601e-04 0.822406
FIX 652 -2.1197828583e-03 -1408.7632 -2.1197828583e-03 0.983696
FIX 653 -3.9114609241e-05 -25.9947 -3.9114609241e-05 0.891423
FIX 654 6.2269246929e-04 413.8283 6.2269246929e-04 0.936934
FIX 655 4.9362443630e-04 328.0524 4.9362443630e-04 1.147487
FIX 656 -2.6726027025e-04 -177.6156 -2.6726027025e-04 0.862416
FIX 657 2.2052243636e-03 1465.5458 2.2052243636e-03 1.023456
FIX 658 -3.3462357844e-03 -2223.8380 -3.3462357844e-03 0.987697
FIX 659 -1.0247994327e-03 -681.0602 -1.0247994327e-03 0.957189
FIX 660 3.8731874323e-04 257.4039 3.8731874323e-04 0.998450
FIX 661 3.9434726689e-04 262.0749 3.9434726689e-04 0.893923
FIX 662 6.4772860514e-04 430.4668 6.4772860514e-04 0.954439
FIX 663 -2.1135855121e-03 -1404.6445 -2.1135855121e-03 1.030708
FIX 664 -3.0620751134e-03 -2034.9908 -3.0620751134e-03 0.822156
FIX 665 8.9628458759e-04 595.6519 8.9628458759e-04 0.816904
FIX 666 2.4642808336e-03 1637.7093 2.4642808336e-03 0.797899
FIX 667 -4.5574794630e-04 -302.8805 -4.5574794630e-04 0.893173
FIX 668 1.1750122252e-03 780.8884 1.1750122252e-03 1.040960
FIX 669 2.6570097916e-04 176.5793 2.6570097916e-04 0.857164
FIX 670 -2.1956571383e-03 -1459.1876 -2.1956571383e-03 0.804401
FIX 671 1.1409724354e-03 758.2663 1.1409724354e-03 0.855664
FIX 672 1.1687792724e-03 776.7462 1.1687792724e-03 0.920930
FIX 673 2.9741984011e-03 1976.5898 2.9741984011e-03 1.062716
FIX 674 1.7358477465e-03 1153.6080 1.7358477465e-03 0.749887
FIX 675 1.2839921915e-03 853.3142 1.2839921915e-03 0.935434
FIX 676 1.0196249682e-03 677.6213 1.0196249682e-03 0.932683
FIX 677 -4.7017082156e-04 -312.4657 -4.7017082156e-04 0.966942
FIX 678 -4.7623631239e-04 -316.4967 -4.7623631239e-04 0.921680
FIX 679 -1.2040627425e-03 -800.1948 -1.2040627425e-03 0.750138
FIX 680 -2.2101531525e-05 -14.6882 -2.2101531525e-05 0.856914
FIX 681 1.2517885220e-03 831.9124 1.2517885220e-03 1.009202
FIX 682 2.7766534757e-04 184.5306 2.7766534757e-04 1.125981
FIX 683 -1.2996147789e-03 -863.6967 -1.2996147789e-03 1.031958
FIX 684 7.3648587130e-04 489.4530 7.3648587130e-04 1.000200
FIX 685 2.9204922034e-03 1940.8978 2.9204922034e-03 1.094474
FIX 686 3.1451657636e-03 2090.2111 3.1451657636e-03 0.874669
FIX 687 -1.2736480232e-05 -8.4644 -1.2736480232e-05 1.098225
FIX 688 -1.1688338586e-03 -776.7824 -1.1688338586e-03 0.917179
FIX 689 5.9059421697e-05 39.2497 5.9059421697e-05 0.706127
FIX 690 1.3591132392e-03 903.2381 1.3591132392e-03 0.919680
FIX 691 -1.3249959480e-03 -880.5645 -1.3249959480e-03 0.887172
FIX 692 3.7644703387e-04 250.1788 3.7644703387e-04 0.945936
FIX 693 -4.6412916165e-04 -308.4505 -4.6412916165e-04 0.843411
FIX 694 1.8974359004e-03 1260.9961 1.8974359004e-03 1.005201
FIX 695 6.9075580185e-04 459.0618 6.9075580185e-04 0.870918
FIX 696 4.5368233984e-05 30.1508 4.5368233984e-05 1.061965
FIX 697 -2.4394242613e-05 -16.2119 -2.4394242613e-05 1.013703
FIX 698 1.2815103273e-03 851.6649 1.2815103273e-03 0.709877
FIX 699 8.5887686403e-04 570.7915 8.5887686403e-04 0.840410
FIX 700 -8.2031168786e-04 -545.1619 -8.2031168786e-04 0.782396
FIX 701 1.2716461683e-03 845.1093 1.2716461683e-03 1.200000
FIX 702 9.6786846091e-04 643.2251 9.6786846091e-04 0.876919
FIX 703 2.4210254761e-03 1608.9627 2.4210254761e-03 1.003201
FIX 704 -1.2001570344e-04 -79.7599 -1.2001570344e-04 0.576094
FIX 705 -1.4998344553e-03 -996.7585 -1.4998344553e-03 0.922431
FIX 706 1.3796623921e-03 916.8947 1.3796623921e-03 0.898675
FIX 707 -2.4275743802e-03 -1613.3150 -2.4275743802e-03 0.910178
FIX 708 4.7612221150e-04 316.4208 4.7612221150e-04 0.895924
FIX 709 -1.1771342027e-03 -782.2987 -1.1771342027e-03 0.830158
FIX 710 -2.1860367438e-04 -145.2794 -2.1860367438e-04 1.028457
FIX 711 2.6259395556e-04 174.5144 2.6259395556e-04 0.864416
FIX 712 5.2787219170e-05 35.0813 5.2787219170e-05 0.928182
FIX 713 2.1848986130e-05 14.5204 2.1848986130e-05 1.110728
FIX 714 -3.6247306292e-04 -240.8920 -3.6247306292e-04 0.787897
FIX 715 1.2271264756e-03 815.5225 1.2271264756e-03 0.807902
FIX 716 -1.0848809471e-03 -720.9891 -1.0848809471e-03 1.107227
FIX 717 1.4303164008e-03 950.5582 1.4303164008e-03 0.825656
FIX 718 1.0405099381e-03 691.5011 1.0405099381e-03 0.997699
FIX 719 1.1076181408e-04 73.6100 1.1076181408e-04 0.863666
FIX 720 2.3955892199e-04 159.2058 2.3955892199e-04 0.958940
FIX 721 1.2663753002e-03 841.6064 1.2663753002e-03 0.981445
FIX 722 -1.4573991972e-03 -968.5569 -1.4573991972e-03 0.630108
FIX 723 1.0986633313e-03 730.1486 1.0986633313e-03 0.750888
FIX 724 -6.6690951617e-04 -443.2141 -6.6690951617e-04 0.977444
FIX 725 -1.1322731017e-03 -752.4849 -1.1322731017e-03 0.886422
FIX 726 -3.8761574611e-04 -257.6013 -3.8761574611e-04 0.398050
FIX 727 1.8220582964e-03 1210.9017 1.8220582964e-03 0.802151
FIX 728 -1.9852093040e-03 -1319.3284 -1.9852093040e-03 1.106727
FIX 729 -7.0733738895e-04 -470.0816 -7.0733738895e-04 1.085971
FIX 730 -5.7877996101e-04 -384.6450 -5.7877996101e-04 1.125231
FIX 731 -4.1944429492e-05 -27.8754 -4.1944429492e-05 1.008452
FIX 732 5.5445315131e-04 368.4779 5.5445315131e-04 0.987197
FIX 733 -5.7288323525e-04 -380.7262 -5.7288323525e-04 0.737384
FIX 734 -2.2366103510e-04 -148.6404 -2.2366103510e-04 0.819905
FIX 735 6.0855736941e-05 40.4434 6.0855736941e-05 0.845661
FIX 736 3.7784772689e-04 251.1097 3.7784772689e-04 0.873918
FIX 737 9.6942378926e-04 644.2587 9.6942378926e-04 0.865416
FIX 738 3.9481668010e-04 262.3869 3.9481668010e-04 1.078220
FIX 739 2.0262055547e-03 1346.5737 2.0262055547e-03 0.848912
FIX 740 -8.9216078075e-04 -592.9113 -8.9216078075e-04 1.057464
FIX 741 9.3336173217e-04 620.2926 9.3336173217e-04 0.497324
FIX 742 1.3583810754e-03 902.7515 1.3583810754e-03 0.722381
FIX 743 1.3074603282e-05 8.6891 1.3074603282e-05 0.903676
FIX 744 8.8399115196e-04 587.4820 8.8399115196e-04 0.972943
FIX 745 -6.9355190686e-04 -460.9200 -6.9355190686e-04 0.922181
FIX 746 -2.5724768350e-03 -1709.6141 -2.5724768350e-03 0.907427
FIX 747 1.0317130311e-03 685.6548 1.0317130311e-03 0.733883
FIX 748 1.0699503014e-03 711.0665 1.0699503014e-03 0.938435
FIX 749 2.1461859622e-03 1426.3101 2.1461859622e-03 0.766392
FIX 750 2.1745970512e-03 1445.1915 2.1745970512e-03 0.931183
FIX 751 1.5827569021e-03 1051.8670 1.5827569021e-03 0.826407
FIX 752 -6.3757660257e-04 -423.7200 -6.3757660257e-04 0.904426
FIX 753 -8.5596167252e-04 -568.8542 -8.5596167252e-04 0.807152
FIX 754 -7.7333573503e-04 -513.9427 -7.7333573503e-04 1.026707
FIX 755 -1.5749737211e-03 -1046.6945 -1.5749737211e-03 0.896174
FIX 756 3.5425417105e-04 235.4299 3.5425417105e-04 0.842661
FIX 757 -1.2461891473e-03 -828.1911 -1.2461891473e-03 0.980445
FIX 758 6.4870011727e-04 431.1125 6.4870011727e-04 0.805901
FIX 759 7.1225502385e-04 473.3497 7.1225502385e-04 0.842161
FIX 760 -4.9822981066e-04 -331.1131 -4.9822981066e-04 1.032958
FIX 761 -3.2569286629e-04 -216.4486 -3.2569286629e-04 1.188997
FIX 762 3.4712307117e-03 2306.9070 3.4712307117e-03 0.674869
FIX 763 -1.5440756653e-03 -1026.1603 -1.5440756653e-03 0.759890
FIX 764 2.1470084992e-03 1426.8568 2.1470084992e-03 0.932933
FIX 765 1.0523893855e-03 699.3959 1.0523893855e-03 0.903176
FIX 766 1.1893318095e-03 790.4049 1.1893318095e-03 0.900425
FIX 767 -4.3281427177e-04 -287.6393 -4.3281427177e-04 1.032458
FIX 768 -1.1251094167e-04 -74.7724 -1.1251094167e-04 1.042211
FIX 769 1.9314071261e-03 1283.5726 1.9314071261e-03 1.037959
FIX 770 -1.3681726143e-03 -909.2588 -1.3681726143e-03 0.982196
FIX 771 -1.3204074003e-03 -877.5150 -1.3204074003e-03 1.063716
FIX 772 6.3119388752e-04 419.4782 6.3119388752e-04 1.010953
FIX 773 -4.2211505366e-04 -280.5288 -4.2211505366e-04 0.942686
FIX 774 -4.1433161161e-04 -275.3561 -4.1433161161e-04 0.929432
FIX 775 1.1048830415e-03 734.2821 1.1048830415e-03 0.972943
FIX 776 2.3329545910e-03 1550.4326 2.3329545910e-03 0.855914
FIX 777 -1.4021980631e-03 -931.8714 -1.4021980631e-03 0.540335
FIX 778 2.4265357437e-04 161.2625 2.4265357437e-04 1.115479
FIX 779 1.5185262183e-03 1009.1806 1.5185262183e-03 0.999950
FIX 780 2.7313373179e-03 1815.1894 2.7313373179e-03 0.695374
FIX 781 1.7297459576e-03 1149.5528 1.7297459576e-03 1.067467
FIX 782 -1.9035319452e-04 -126.5047 -1.9035319452e-04 0.900175
FIX 783 -1.6544146822e-03 -1099.4893 -1.6544146822e-03 0.945936
FIX 784 7.5323455026e-04 500.5839 7.5323455026e-04 0.974444
FIX 785 9.4108981914e-04 625.4285 9.4108981914e-04 0.802651
FIX 786 2.9407077635e-04 195.4333 2.9407077635e-04 1.002701
FIX 787 4.2457896461e-04 282.1663 4.2457896461e-04 0.803651
FIX 788 -1.1828254665e-03 -786.0810 -1.1828254665e-03 0.584096
FIX 789 -1.4493510851e-03 -963.2083 -1.4493510851e-03 0.855164
FIX 790 -1.4375229466e-03 -955.3476 -1.4375229466e-03 1.060965
FIX 791 3.4333936015e-04 228.1761 3.4333936015e-04 0.928182
FIX 792 3.0528960429e-03 2028.8906 3.0528960429e-03 0.809402
FIX 793 1.9137839678e-03 1271.8606 1.9137839678e-03 0.450563
FIX 794 8.8642883297e-04 589.1020 8.8642883297e-04 0.932683
FIX 795 1.5812436267e-03 1050.8613 1.5812436267e-03 0.950438
FIX 796 -3.2842298764e-04 -218.2630 -3.2842298764e-04 1.126482
FIX 797 -2.5535539312e-03 -1697.0383 -2.5535539312e-03 0.827657
FIX 798 -1.0766288805e-04 -71.5505 -1.0766288805e-04 0.944686
FIX 799 -6.1099587789e-04 -406.0550 -6.1099587789e-04 0.890423
FIX 800 7.7921978030e-05 51.7853 7.7921978030e-05 0.985446
FIX 801 -2.4033982480e-03 -1597.2480 -2.4033982480e-03 0.983196
FIX 802 3.8476787715e-04 255.7087 3.8476787715e-04 0.728382
FIX 803 2.9330419412e-04 194.9238 2.9330419412e-04 0.947187
FIX 804 1.2053260941e-03 801.0344 1.2053260941e-03 0.920430
FIX 805 -6.3941101685e-04 -424.9391 -6.3941101685e-04 1.171743
FIX 806 -5.2531380964e-05 -34.9113 -5.2531380964e-05 1.010703
FIX 807 -6.9391361704e-04 -461.1604 -6.9391361704e-04 0.960440
FIX 808 -1.6108425354e-03 -1070.5321 -1.6108425354e-03 0.981445
FIX 809 1.6352965791e-03 1086.7838 1.6352965791e-03 0.858165
FIX 810 -3.8810993516e-04 -257.9297 -3.8810993516e-04 0.975194
FIX 811 7.5295824552e-04 500.4002 7.5295824552e-04 0.711878
FIX 812 -1.1859983389e-03 -788.1896 -1.1859983389e-03 1.010203
FIX 813 8.3201842969e-04 552.9420 8.3201842969e-04 0.926432
FIX 814 5.6898362659e-05 37.8135 5.6898362659e-05 0.990698
FIX 815 4.5081780536e-04 299.6040 4.5081780536e-04 0.783646
FIX 816 -8.3051196923e-04 -551.9408 -8.3051196923e-04 0.940935
FIX 817 -1.7958550907e-03 -1193.4876 -1.7958550907e-03 0.868917
FIX 818 -2.0296809524e-03 -1348.8833 -2.0296809524e-03 0.994699
FIX 819 -5.9867107715e-04 -397.8642 -5.9867107715e-04 0.331283
FIX 820 -1.1873117511e-03 -789.0625 -1.1873117511e-03 0.966942
FIX 821 1.3110795488e-04 87.1316 1.3110795488e-04 1.004951
FIX 822 2.0644547385e-03 1371.9933 2.0644547385e-03 0.997199
FIX 823 -4.2321266422e-04 -281.2582 -4.2321266422e-04 1.026457
FIX 824 -1.0260301827e-03 -681.8781 -1.0260301827e-03 0.957189
FIX 825 -1.4548195495e-03 -966.8425 -1.4548195495e-03 0.914179
FIX 826 2.9126990735e-04 193.5719 2.9126990735e-04 0.896174
FIX 827 -1.5637908354e-03 -1039.2625 -1.5637908354e-03 0.762891
FIX 828 -1.8968870693e-03 -1260.6313 -1.8968870693e-03 0.913178
FIX 829 -8.2314762191e-04 -547.0466 -8.2314762191e-04 0.834159
FIX 830 -1.1479867379e-04 -76.2928 -1.1479867379e-04 0.750138
FIX 831 -1.7285530022e-04 -114.8760 -1.7285530022e-04 0.905426
FIX 832 1.4292542415e-03 949.8524 1.4292542415e-03 0.836159
FIX 833 -6.9758307810e-04 -463.5991 -6.9758307810e-04 0.865666
FIX 834 -1.1259368170e-04 -74.8274 -1.1259368170e-04 0.746387
FIX 835 3.3624272149e-04 223.4599 3.3624272149e-04 0.966942
FIX 836 -8.1229227378e-04 -539.8324 -8.1229227378e-04 0.866917
FIX 837 -2.9886678659e-04 -198.6206 -2.9886678659e-04 1.014704
FIX 838 1.6571757939e-03 1101.3242 1.6571757939e-03 0.990698
FIX 839 6.5515450578e-04 435.4019 6.5515450578e-04 1.013203
FIX 840 8.1754618373e-04 543.3240 8.1754618373e-04 0.747887
FIX 841 2.0176647460e-04 134.0898 2.0176647460e-04 1.152238
FIX 842 7.5432010043e-04 501.3053 7.5432010043e-04 0.873168
FIX 843 1.4399980399e-03 956.9925 1.4399980399e-03 1.048212
FIX 844 6.2042464794e-05 41.2321 6.2042464794e-05 0.904676
FIX 845 4.3745891476e-04 290.7260 4.3745891476e-04 1.109227
FIX 846 -6.4148018451e-04 -426.3143 -6.4148018451e-04 0.645611
FIX 847 -9.9882142536e-04 -663.7957 -9.9882142536e-04 0.888922
FIX 848 2.0594940692e-03 1368.6965 2.0594940692e-03 0.884171
FIX 849 -1.0132357894e-03 -673.3752 -1.0132357894e-03 0.877419
FIX 850 -8.8173747987e-04 -585.9842 -8.8173747987e-04 0.908677
FIX 851 1.2849151536e-03 853.9276 1.2849151536e-03 0.805401
FIX 852 6.4657316773e-04 429.6989 6.4657316773e-04 1.115229
FIX 853 2.5612075961e-03 1702.1248 2.5612075961e-03 0.833408
FIX 854 -5.5739934955e-04 -370.4359 -5.5739934955e-04 0.945686
FIX 855 -3.6263624051e-04 -241.0004 -3.6263624051e-04 0.950938
FIX 856 1.8656918058e-03 1239.8996 1.8656918058e-03 0.930183
FIX 857 1.0014203719e-03 665.5229 1.0014203719e-03 0.972193
FIX 858 -5.6056918575e-04 -372.5425 -5.6056918575e-04 0.765391
FIX 859 1.8411367168e-03 1223.5808 1.8411367168e-03 1.139485
FIX 860 2.5513238136e-03 1695.5562 2.5513238136e-03 0.938935
FIX 861 -6.2305560262e-04 -414.0697 -6.2305560262e-04 1.038710
FIX 862 8.2496292931e-04 548.2530 8.2496292931e-04 1.200000
FIX 863 1.2345451224e-03 820.4528 1.2345451224e-03 0.857164
FIX 864 -7.8718279078e-04 -523.1452 -7.8718279078e-04 0.974444
FIX 865 4.6189071840e-04 306.9629 4.6189071840e-04 0.871918
FIX 866 9.9517122658e-04 661.3699 9.9517122658e-04 0.940685
FIX 867 -8.9643525198e-04 -595.7520 -8.9643525198e-04 0.974194
FIX 868 -1.8510385745e-03 -1230.1614 -1.8510385745e-03 0.907927
FIX 869 2.9163152606e-03 1938.1219 2.9163152606e-03 0.903926
FIX 870 7.7962986263e-04 518.1256 7.7962986263e-04 0.942686
FIX 871 -1.7325973839e-03 -1151.4478 -1.7325973839e-03 0.821905
FIX 872 -8.1387034120e-05 -54.0881 -8.1387034120e-05 1.006452
FIX 873 -5.4814735505e-04 -364.2872 -5.4814735505e-04 0.822156
FIX 874 1.4253871259e-03 947.2824 1.4253871259e-03 0.901425
FIX 875 8.1659091312e-04 542.6892 8.1659091312e-04 0.936684
FIX 876 -2.1516622744e-04 -142.9950 -2.1516622744e-04 0.959440
FIX 877 -1.2892695938e-03 -856.8215 -1.2892695938e-03 0.877169
FIX 878 -2.0088606230e-03 -1335.0466 -2.0088606230e-03 1.121480
FIX 879 1.0571136442e-03 702.5355 1.0571136442e-03 1.169742
FIX 880 -2.3582060948e-04 -156.7214 -2.3582060948e-04 0.957189
FIX 881 -2.2707718101e-04 -150.9107 -2.2707718101e-04 0.897924
FIX 882 1.2051551574e-03 800.9208 1.2051551574e-03 0.886672
FIX 883 7.0784216377e-04 470.4170 7.0784216377e-04 0.757389
FIX 884 -1.5814764925e-03 -1051.0161 -1.5814764925e-03 1.034209
FIX 885 3.2325474394e-04 214.8283 3.2325474394e-04 0.642611
FIX 886 -4.3249592924e-04 -287.4277 -4.3249592924e-04 0.945686
FIX 887 -7.0371135100e-04 -467.6718 -7.0371135100e-04 1.130483
FIX 888 3.7780982219e-03 2510.8447 3.7780982219e-03 0.824406
FIX 889 3.4289381668e-04 227.8800 3.4289381668e-04 0.838660
FIX 890 -1.0580922162e-03 -703.1859 -1.0580922162e-03 0.945186
FIX 891 -1.3306769818e-03 -884.3400 -1.3306769818e-03 0.859165
FIX 892 -1.5321756355e-03 -1018.2518 -1.5321756355e-03 0.783146
FIX 893 1.4742890904e-03 979.7816 1.4742890904e-03 0.965691
FIX 894 4.8528610908e-04 322.5110 4.8528610908e-04 0.960690
FIX 895 -8.7589503431e-04 -582.1014 -8.7589503431e-04 0.530083
FIX 896 -2.2208857059e-03 -1475.9540 -2.2208857059e-03 0.965191
FIX 897 -1.5738825074e-03 -1045.9693 -1.5738825074e-03 0.934434
FIX 898 -1.0654900534e-03 -708.1023 -1.0654900534e-03 0.880670
FIX 899 -1.5099307670e-03 -1003.4683 -1.5099307670e-03 0.687122
FIX 900 -5.9357833464e-04 -394.4797 -5.9357833464e-04 1.009452
FIX 901 2.0164450905e-03 1340.0871 2.0164450905e-03 0.895674
FIX 902 -2.3234063016e-03 -1544.0870 -2.3234063016e-03 0.818405
FIX 903 9.9323064655e-04 660.0802 9.9323064655e-04 0.925681
FIX 904 -1.2715957196e-03 -845.0758 -1.2715957196e-03 0.912928
FIX 905 -1.3950499418e-04 -92.7121 -1.3950499418e-04 0.929932
FIX 906 2.7335468314e-03 1816.6578 2.7335468314e-03 1.168742
FIX 907 -3.5104772540e-04 -233.2989 -3.5104772540e-04 0.740135
FIX 908 -1.0195456005e-03 -677.5686 -1.0195456005e-03 0.693873
FIX 909 -9.9021569102e-04 -658.0766 -9.9021569102e-04 0.932683
FIX 910 -1.5535422937e-03 -1032.4516 -1.5535422937e-03 0.837659
FIX 911 -2.9704341114e-04 -197.4088 -2.9704341114e-04 0.957189
FIX 912 -3.7950727573e-04 -252.2126 -3.7950727573e-04 0.982696
FIX 913 -7.6766199530e-04 -510.1720 -7.6766199530e-04 0.878420
FIX 914 2.0626974067e-03 1370.8254 2.0626974067e-03 1.036959
FIX 915 1.0399608155e-03 691.1361 1.0399608155e-03 0.860415
FIX 916 6.1901237437e-04 411.3826 6.1901237437e-04 0.805151
FIX 917 2.5520777086e-04 169.6057 2.5520777086e-04 0.989447
FIX 918 -1.1913250827e-03 -791.7296 -1.1913250827e-03 0.688122
FIX 919 1.3298187592e-03 883.7696 1.3298187592e-03 0.951188
FIX 920 6.3949530395e-04 424.9951 6.3949530395e-04 0.683121
FIX 921 -2.5721141867e-03 -1709.3731 -2.5721141867e-03 0.797899
FIX 922 -3.0312706990e-04 -201.4519 -3.0312706990e-04 1.034459
FIX 923 4.8252837434e-04 320.6782 4.8252837434e-04 0.928932
FIX 924 -4.4179379474e-04 -293.6069 -4.4179379474e-04 0.571843
FIX 925 -7.6843015694e-04 -510.6825 -7.6843015694e-04 0.772143
FIX 926 8.7673750861e-04 582.6613 8.7673750861e-04 0.925931
FIX 927 1.3090850370e-03 869.9904 1.3090850370e-03 1.013203
FIX 928 -2.0249941177e-04 -134.5769 -2.0249941177e-04 0.949937
FIX 929 -1.1528404532e-03 -766.1536 -1.1528404532e-03 0.921680
FIX 930 2.6276975872e-03 1746.3126 2.6276975872e-03 0.923431
FIX 931 -2.5959933925e-03 -1725.2427 -2.5959933925e-03 1.003201
FIX 932 -4.1693909867e-04 -277.0890 -4.1693909867e-04 1.033458
FIX 933 -1.7178509575e-03 -1141.6477 -1.7178509575e-03 0.920430
FIX 934 -1.2321333170e-03 -818.8499 -1.2321333170e-03 0.989697
FIX 935 -1.3118815386e-03 -871.8489 -1.3118815386e-03 1.181995
FIX 936 1.5832033947e-03 1052.1637 1.5832033947e-03 0.838160
FIX 937 -5.4204574239e-04 -360.2322 -5.4204574239e-04 1.125981
FIX 938 -6.3076837308e-04 -419.1954 -6.3076837308e-04 0.736134
FIX 939 -1.2049234917e-03 -800.7668 -1.2049234917e-03 0.906427
FIX 940 -1.4275936092e-03 -948.7487 -1.4275936092e-03 0.977944
FIX 941 1.3194981771e-03 876.9108 1.3194981771e-03 0.846412
FIX 942 -1.7035628700e-03 -1132.1521 -1.7035628700e-03 0.606352
FIX 943 -2.2543447932e-04 -149.8190 -2.2543447932e-04 0.890423
FIX 944 -2.4563507067e-03 -1632.4391 -2.4563507067e-03 0.822156
FIX 945 2.7376670267e-04 181.9396 2.7376670267e-04 0.999950
FIX 946 2.3123231595e-05 15.3672 2.3123231595e-05 0.889422
FIX 947 -2.8251485131e-04 -187.7534 -2.8251485131e-04 0.875419
FIX 948 -2.0693195649e-03 -1375.2263 -2.0693195649e-03 0.518830
FIX 949 3.5338214560e-04 234.8504 3.5338214560e-04 0.932933
FIX 950 6.8735377160e-04 456.8009 6.8735377160e-04 0.930683
FIX 951 -4.4108496900e-04 -293.1358 -4.4108496900e-04 0.957189
FIX 952 -2.6618106038e-04 -176.8983 -2.6618106038e-04 0.996449
FIX 953 6.7778574138e-04 450.4422 6.7778574138e-04 0.836659
FIX 954 6.4579316948e-04 429.1806 6.4579316948e-04 0.817654
FIX 955 1.9181205273e-03 1274.7426 1.9181205273e-03 0.976944
FIX 956 2.1189638971e-03 1408.2189 2.1189638971e-03 0.656864
FIX 957 -1.0155077733e-03 -674.8851 -1.0155077733e-03 1.138735
FIX 958 -7.0340051559e-04 -467.4652 -7.0340051559e-04 0.952938
FIX 959 -2.9444539180e-04 -195.6822 -2.9444539180e-04 0.974444
FIX 960 1.1714764538e-03 778.5387 1.1714764538e-03 0.873918
FIX 961 -1.7144679545e-04 -113.9399 -1.7144679545e-04 1.058965
FIX 962 1.5154455555e-03 1007.1333 1.5154455555e-03 1.061715
FIX 963 2.1567619239e-03 1433.3387 2.1567619239e-03 0.874419
FIX 964 5.0667041031e-04 336.7225 5.0667041031e-04 1.017204
FIX 965 9.3286045033e-04 619.9595 9.3286045033e-04 0.791398
FIX 966 1.5392982490e-03 1022.9853 1.5392982490e-03 1.189497
FIX 967 2.1580773623e-03 1434.2129 2.1580773623e-03 0.869417
FIX 968 -3.3891116097e-04 -225.2332 -3.3891116097e-04 1.200000
FIX 969 -3.2977689583e-04 -219.1628 -3.2977689583e-04 0.801150
FIX 970 4.1915683035e-05 27.8563 4.1915683035e-05 0.896674
FIX 971 1.2159346222e-03 808.0846 1.2159346222e-03 0.856664
FIX 972 1.7153768815e-03 1140.0035 1.7153768815e-03 1.180995
FIX 973 -8.1438347276e-04 -541.2222 -8.1438347276e-04 1.057714
FIX 974 5.8679757688e-04 389.9733 5.8679757688e-04 0.788897
FIX 975 -1.2337635541e-03 -819.9333 -1.2337635541e-03 0.915679
FIX 976 -1.5045464328e-05 -9.9989 -1.5045464328e-05 0.824406
FIX 977 1.1280763056e-03 749.6958 1.1280763056e-03 0.998450
FIX 978 -3.5542927879e-05 -23.6211 -3.5542927879e-05 0.847162
FIX 979 1.0306452383e-03 684.9452 1.0306452383e-03 0.806402
FIX 980 5.0438937405e-04 335.2066 5.0438937405e-04 1.015954
FIX 981 1.2391210952e-03 823.4939 1.2391210952e-03 0.974694
FIX 982 9.2736660621e-04 616.3084 9.2736660621e-04 0.968442
FIX 983 -2.3259289755e-03 -1545.7636 -2.3259289755e-03 0.862416
FIX 984 1.2715103645e-03 845.0191 1.2715103645e-03 0.917679
FIX 985 6.8780819903e-05 45.7103 6.8780819903e-05 0.841910
FIX 986 9.6818450688e-04 643.4351 9.6818450688e-04 0.388047
FIX 987 2.2652713256e-04 150.5452 2.2652713256e-04 0.835409
FIX 988 -1.2868988866e-03 -855.2460 -1.2868988866e-03 0.892423
FIX 989 3.3925552874e-04 225.4621 3.3925552874e-04 0.918180
FIX 990 1.0376452892e-03 689.5973 1.0376452892e-03 1.027207
FIX 991 -5.3614394648e-04 -356.3100 -5.3614394648e-04 0.970193
FIX 992 2.4725850165e-03 1643.2281 2.4725850165e-03 1.104476
FIX 993 1.0399204092e-03 691.1093 1.0399204092e-03 0.876919
FIX 994 -4.2974605180e-04 -285.6002 -4.2974605180e-04 0.876919
FIX 995 3.0179041117e-03 2005.6357 3.0179041117e-03 0.747887
FIX 996 1.4370853799e-03 955.0568 1.4370853799e-03 0.921930
FIX 997 -5.7465876470e-04 -381.9061 -5.7465876470e-04 0.789897
FIX 998 2.9194751310e-05 19.4022 2.9194751310e-05 0.827407
FIX 999 -3.0918628687e-04 -205.4787 -3.0918628687e-04 0.935934
FIX 1000 1.5091976508e-03 1002.9811 1.5091976508e-03 0.563591
FIX 1001 4.5573630404e-04 302.8728 4.5573630404e-04 1.036209
FIX 1002 1.4012027456e-03 931.2099 1.4012027456e-03 1.044711
FIX 1003 1.3325072661e-03 885.5563 1.3325072661e-03 0.618355
FIX 1004 -5.0832946666e-04 -337.8251 -5.0832946666e-04 0.680370
FIX 1005 -1.7276696341e-04 -114.8173 -1.7276696341e-04 0.891173
FIX 1006 -9.9972916708e-04 -664.3990 -9.9972916708e-04 0.969942
FIX 1007 -7.3278385873e-04 -486.9928 -7.3278385873e-04 0.779395
FIX 1008 9.2493365452e-04 614.6915 9.2493365452e-04 1.005451
FIX 1009 5.1043870576e-04 339.2268 5.1043870576e-04 0.772143
FIX 1010 1.1916475450e-03 791.9439 1.1916475450e-03 0.944936
FIX 1011 -1.7605092218e-03 -1169.9975 -1.7605092218e-03 0.912178
FIX 1012 -8.6576450926e-05 -57.5369 -8.6576450926e-05 1.040960
FIX 1013 1.1830887407e-03 786.2559 1.1830887407e-03 0.962191
FIX 1014 -1.6737180999e-03 -1112.3179 -1.6737180999e-03 1.007202
FIX 1015 1.9849156693e-04 131.9133 1.9849156693e-04 0.910928
FIX 1016 7.5904851457e-04 504.4477 7.5904851457e-04 0.853663
FIX 1017 2.5845521944e-03 1717.6391 2.5845521944e-03 0.261265
FIX 1018 2.7529546470e-03 1829.5558 2.7529546470e-03 1.019705
FIX 1019 -9.8813741809e-04 -656.6954 -9.8813741809e-04 0.970693
FIX 1020 1.7497579810e-04 116.2852 1.7497579810e-04 0.769642
FIX 1021 6.2521735000e-04 415.5063 6.2521735000e-04 1.020455
FIX 1022 -9.9240382660e-05 -65.9531 -9.9240382660e-05 0.921180
FIX 1023 -3.0537289865e-04 -202.9444 -3.0537289865e-04 0.923181
FIX 1024 2.0236945546e-04 134.4905 2.0236945546e-04 0.854414
FIX 1025 -1.5361725667e-03 -1020.9080 -1.5361725667e-03 0.763891
FIX 1026 5.9348027231e-04 394.4145 5.9348027231e-04 0.822156
FIX 1027 -2.7375600673e-04 -181.9325 -2.7375600673e-04 0.894424
FIX 1028 -2.1468404232e-03 -1426.7451 -2.1468404232e-03 0.983946
FIX 1029 2.9728456451e-04 197.5691 2.9728456451e-04 0.763891
FIX 1030 2.5590478909e-03 1700.6895 2.5590478909e-03 1.021205
FIX 1031 -8.6979822899e-04 -578.0496 -8.6979822899e-04 1.049712
FIX 1032 -8.0385792841e-04 -534.2271 -8.0385792841e-04 0.973693
FIX 1033 -1.2716101034e-03 -845.0854 -1.2716101034e-03 0.924431
FIX 1034 1.3622882496e-03 905.3482 1.3622882496e-03 1.064216
FIX 1035 1.5612633749e-03 1037.5829 1.5612633749e-03 0.912178
FIX 1036 -7.6975802083e-05 -51.1565 -7.6975802083e-05 1.014204
FIX 1037 -1.9304721817e-03 -1282.9513 -1.9304721817e-03 0.884171
FIX 1038 4.8323327785e-04 321.1467 4.8323327785e-04 0.798400
FIX 1039 2.8079802406e-04 186.6125 2.8079802406e-04 1.033708
FIX 1040 -6.4214877406e-04 -426.7586 -6.4214877406e-04 0.815904
FIX 1041 9.2983595837e-04 617.9495 9.2983595837e-04 0.889422
FIX 1042 2.5228582540e-03 1676.6386 2.5228582540e-03 0.934184
FIX 1043 3.0428191070e-04 202.2194 3.0428191070e-04 0.777144
FIX 1044 2.9101248780e-03 1934.0079 2.9101248780e-03 0.963941
FIX 1045 2.8406434215e-04 188.7832 2.8406434215e-04 0.730883
FIX 1046 6.1650141538e-04 409.7139 6.1650141538e-04 0.876419
FIX 1047 -1.6021128433e-03 -1064.7306 -1.6021128433e-03 1.067217
FIX 1048 2.0737559510e-04 137.8175 2.0737559510e-04 1.032208
FIX 1049 2.0729063115e-03 1377.6100 2.0729063115e-03 0.879170
FIX 1050 6.4405943766e-04 428.0284 6.4405943766e-04 0.903676
FIX 1051 1.2128398544e-03 806.0279 1.2128398544e-03 1.091473
FIX 1052 -2.0587951767e-04 -136.8232 -2.0587951767e-04 0.633358
FIX 1053 -6.6376489541e-04 -441.1242 -6.6376489541e-04 0.820405
FIX 1054 4.0039777686e-04 266.0960 4.0039777686e-04 0.959940
FIX 1055 1.1150534619e-03 741.0411 1.1150534619e-03 0.731133
FIX 1056 1.2909641496e-03 857.9477 1.2909641496e-03 0.927682
FIX 1057 -2.1663100768e-03 -1439.6842 -2.1663100768e-03 0.493323
FIX 1058 -7.6706978732e-04 -509.7785 -7.6706978732e-04 1.031958
FIX 1059 9.3957555913e-04 624.4222 9.3957555913e-04 0.931683
FIX 1060 7.8311526511e-04 520.4420 7.8311526511e-04 1.038210
FIX 1061 1.6237636341e-03 1079.1192 1.6237636341e-03 0.825156
FIX 1062 9.0567489551e-04 601.8925 9.0567489551e-04 0.997949
FIX 1063 6.7541035204e-05 44.8864 6.7541035204e-05 0.954689
FIX 1064 1.0715913210e-03 712.1571 1.0715913210e-03 0.873918
FIX 1065 2.3355696639e-03 1552.1706 2.3355696639e-03 0.799650
FIX 1066 -6.5175321545e-04 -433.1415 -6.5175321545e-04 0.979445
FIX 1067 7.0866255277e-04 470.9623 7.0866255277e-04 0.818905
FIX 1068 -5.2042490824e-04 -345.8635 -5.2042490824e-04 0.983946
FIX 1069 -3.1933328702e-03 -2122.2220 -3.1933328702e-03 1.067717
FIX 1070 -6.8814865544e-04 -457.3291 -6.8814865544e-04 0.747887
FIX 1071 5.5714037789e-05 37.0264 5.5714037789e-05 0.799900
FIX 1072 -5.9155721882e-04 -393.1365 -5.9155721882e-04 0.912928
FIX 1073 1.5548612870e-03 1033.3282 1.5548612870e-03 0.914429
FIX 1074 -1.0905636387e-03 -724.7657 -1.0905636387e-03 1.200000
FIX 1075 -3.0092062100e-04 -199.9855 -3.0092062100e-04 0.958690
FIX 1076 -1.1237015671e-03 -746.7885 -1.1237015671e-03 1.094224
FIX 1077 1.2678663564e-04 84.2597 1.2678663564e-04 0.883171
FIX 1078 5.2892617064e-04 351.5132 5.2892617064e-04 0.965191
FIX 1079 1.7851990635e-03 1186.4058 1.7851990635e-03 0.753388
FIX 1080 -9.3072274867e-05 -61.8539 -9.3072274867e-05 0.605851
FIX 1081 -2.0055551085e-03 -1332.8498 -2.0055551085e-03 0.828907
FIX 1082 -3.5907636524e-04 -238.6346 -3.5907636524e-04 0.902426
FIX 1083 -1.2952464869e-04 -86.0794 -1.2952464869e-04 0.996199
FIX 1084 1.0848780570e-03 720.9872 1.0848780570e-03 1.021455
FIX 1085 -7.8165581974e-05 -51.9472 -7.8165581974e-05 0.870418
FIX 1086 -1.0558214296e-03 -701.6767 -1.0558214296e-03 1.011453
FIX 1087 -4.6750427588e-04 -310.6935 -4.6750427588e-04 0.854914
FIX 1088 -1.6488143435e-03 -1095.7674 -1.6488143435e-03 0.794399
FIX 1089 4.1162657504e-04 273.5584 4.1162657504e-04 0.885921
FIX 1090 -1.7188210221e-03 -1142.2924 -1.7188210221e-03 0.981445
FIX 1091 -1.1498282176e-03 -764.1517 -1.1498282176e-03 0.855664
FIX 1092 2.7072351294e-03 1799.1716 2.7072351294e-03 0.878170
FIX 1093 1.6366825272e-03 1087.7048 1.6366825272e-03 0.899425
FIX 1094 -7.0133741283e-05 -46.6094 -7.0133741283e-05 0.817904
FIX 1095 2.7721720314e-04 184.2327 2.7721720314e-04 1.032458
FIX 1096 -1.7893347649e-03 -1189.1543 -1.7893347649e-03 0.900675
FIX 1097 5.3432952696e-04 355.1042 5.3432952696e-04 0.790898
FIX 1098 1.0613986744e-04 70.5383 1.0613986744e-04 0.755889
FIX 1099 1.1119134274e-03 738.9543 1.1119134274e-03 0.816654
FIX 1100 -2.0103171022e-04 -133.6015 -2.0103171022e-04 1.001700
FIX 1101 3.4516351382e-04 229.3884 3.4516351382e-04 0.968692
FIX 1102 5.7271097580e-04 380.6117 5.7271097580e-04 0.668867
FIX 1103 4.8735448895e-04 323.8856 4.8735448895e-04 1.010703
FIX 1104 1.2997570658e-03 863.7913 1.2997570658e-03 1.049962
FIX 1105 -5.1367690885e-04 -341.3789 -5.1367690885e-04 1.005201
FIX 1106 2.1856503335e-04 145.2537 2.1856503335e-04 0.533583
FIX 1107 -1.2523839360e-04 -83.2308 -1.2523839360e-04 0.841410
FIX 1108 6.9734017139e-04 463.4376 6.9734017139e-04 0.586847
FIX 1109 6.8133393205e-04 452.8002 6.8133393205e-04 0.823156
FIX 1110 3.2499401065e-04 215.9842 3.2499401065e-04 0.913928
FIX 1111 7.0675118246e-04 469.6920 7.0675118246e-04 0.773893
FIX 1112 -2.8303018137e-03 -1880.9591 -2.8303018137e-03 0.885421
FIX 1113 -4.5449480423e-05 -30.2048 -4.5449480423e-05 1.077469
FIX 1114 1.1229950449e-03 746.3189 1.1229950449e-03 0.991448
FIX 1115 -9.9840705767e-05 -66.3520 -9.9840705767e-05 0.875419
FIX 1116 -1.0706478607e-03 -711.5301 -1.0706478607e-03 0.967692
FIX 1117 -1.2411265203e-03 -824.8266 -1.2411265203e-03 0.729382
FIX 1118 1.9830651406e-04 131.7903 1.9830651406e-04 0.948687
FIX 1119 -1.1334885187e-03 -753.2927 -1.1334885187e-03 0.760140
FIX 1120 -1.6936041958e-03 -1125.5338 -1.6936041958e-03 0.814904
FIX 1121 6.6109153520e-04 439.3476 6.6109153520e-04 0.849662
FIX 1122 8.1112448276e-04 539.0563 8.1112448276e-04 0.858415
FIX 1123 3.6521741560e-04 242.7158 3.6521741560e-04 0.910928
FIX 1124 4.5077294052e-05 29.9574 4.5077294052e-05 0.926932
FIX 1125 6.8332273475e-04 454.1219 6.8332273475e-04 0.808902
FIX 1126 -1.3946843762e-04 -92.6878 -1.3946843762e-04 0.912928
FIX 1127 3.9465034811e-04 262.2763 3.9465034811e-04 0.858165
FIX 1128 -9.4093586618e-04 -625.3262 -9.4093586618e-04 1.200000
FIX 1129 -1.1698761989e-03 -777.4752 -1.1698761989e-03 0.867917
FIX 1130 -1.5315220346e-03 -1017.8174 -1.5315220346e-03 0.938685
FIX 1131 2.9486631837e-04 195.9620 2.9486631837e-04 0.724631
FIX 1132 2.3747226623e-03 1578.1908 2.3747226623e-03 0.961440
FIX 1133 -2.5168926774e-03 -1672.6740 -2.5168926774e-03 1.082471
FIX 1134 -3.6656690517e-04 -243.6127 -3.6656690517e-04 0.866417
FIX 1135 -1.1521668111e-03 -765.7059 -1.1521668111e-03 0.752638
FIX 1136 -1.9385095174e-03 -1288.2927 -1.9385095174e-03 0.975694
FIX 1137 2.6230644775e-04 174.3234 2.6230644775e-04 1.023206
FIX 1138 -8.9884501185e-05 -59.7354 -8.9884501185e-05 1.018705
FIX 1139 2.9909819348e-04 198.7744 2.9909819348e-04 1.200000
FIX 1140 -1.3934187488e-05 -9.2604 -1.3934187488e-05 0.713128
FIX 1141 9.8197726181e-04 652.6015 9.8197726181e-04 0.884671
FIX 1142 -2.5312858877e-03 -1682.2394 -2.5312858877e-03 0.827907
FIX 1143 1.5979200978e-03 1061.9441 1.5979200978e-03 0.755389
FIX 1144 -1.8021526950e-03 -1197.6728 -1.8021526950e-03 0.922931
FIX 1145 8.2135027785e-04 545.8521 8.2135027785e-04 0.562091
FIX 1146 3.1951171370e-04 212.3408 3.1951171370e-04 1.033958
FIX 1147 1.3536587490e-04 89.9613 1.3536587490e-04 0.819405
FIX 1148 2.2488753952e-03 1494.5554 2.2488753952e-03 0.847912
FIX 1149 -4.8603542773e-04 -323.0089 -4.8603542773e-04 1.028707
FIX 1150 -1.0895450966e-03 -724.0888 -1.0895450966e-03 0.559590
FIX 1151 -1.3248048197e-03 -880.4375 -1.3248048197e-03 1.095974
FIX 1152 -2.6128634603e-03 -1736.4542 -2.6128634603e-03 1.093973
FIX 1153 -3.4491683190e-04 -229.2245 -3.4491683190e-04 0.894674
FIX 1154 -1.9250745368e-03 -1279.3641 -1.9250745368e-03 1.200000
FIX 1155 1.4971527420e-04 99.4976 1.4971527420e-04 0.906927
FIX 1156 -8.9416609978e-04 -594.2440 -8.9416609978e-04 0.938185
FIX 1157 -1.1119795823e-03 -738.9983 -1.1119795823e-03 0.907427
FIX 1158 7.3089520450e-04 485.7376 7.3089520450e-04 0.930183
FIX 1159 -2.8964414768e-03 -1924.9142 -2.8964414768e-03 0.868667
FIX 1160 4.2455836849e-04 282.1526 4.2455836849e-04 0.881920
FIX 1161 -6.4593373182e-04 -429.2740 -6.4593373182e-04 0.666367
FIX 1162 8.9519658235e-04 594.9288 8.9519658235e-04 0.974444
FIX 1163 2.1917867337e-03 1456.6154 2.1917867337e-03 0.831408
FIX 1164 -7.0428414790e-04 -468.0525 -7.0428414790e-04 0.960190
FIX 1165 -3.5378644601e-04 -235.1190 -3.5378644601e-04 1.034459
FIX 1166 1.1687037560e-03 776.6960 1.1687037560e-03 0.973193
FIX 1167 1.0601419193e-03 704.5481 1.0601419193e-03 0.950188
FIX 1168 1.6208471213e-03 1077.1810 1.6208471213e-03 0.843911
FIX 1169 1.5869619184e-03 1054.6616 1.5869619184e-03 0.954439
FIX 1170 -1.6994619329e-03 -1129.4267 -1.6994619329e-03 0.888672
FIX 1171 -5.9613937749e-04 -396.1817 -5.9613937749e-04 0.957189
FIX 1172 -6.4737602533e-04 -430.2325 -6.4737602533e-04 0.807902
FIX 1173 -7.9357828784e-04 -527.3955 -7.9357828784e-04 0.983446
FIX 1174 -5.5310418476e-04 -367.5814 -5.5310418476e-04 1.040710
FIX 1175 8.2049254783e-04 545.2821 8.2049254783e-04 0.873668
FIX 1176 -8.0375898449e-04 -534.1613 -8.0375898449e-04 0.641110
FIX 1177 -7.8540091494e-04 -521.9610 -7.8540091494e-04 0.750638
FIX 1178 1.3680428672e-03 909.1726 1.3680428672e-03 0.764891
FIX 1179 -4.5997888303e-04 -305.6923 -4.5997888303e-04 1.094474
FIX 1180 -8.2987999289e-04 -551.5208 -8.2987999289e-04 0.896174
FIX 1181 5.0062681736e-04 332.7061 5.0062681736e-04 1.030208
FIX 1182 6.5292437446e-05 43.3920 6.5292437446e-05 0.954439
FIX 1183 5.1300668930e-04 340.9335 5.1300668930e-04 0.798900
FIX 1184 -4.7147828883e-04 -313.3346 -4.7147828883e-04 1.029207
FIX 1185 1.0106862033e-03 671.6808 1.0106862033e-03 0.991948
FIX 1186 -1.1827446422e-03 -786.0273 -1.1827446422e-03 1.151488
FIX 1187 1.2829720837e-03 852.6363 1.2829720837e-03 0.899925
FIX 1188 1.1788985654e-03 783.4712 1.1788985654e-03 1.003951
FIX 1189 5.5248730852e-04 367.1715 5.5248730852e-04 0.873418
FIX 1190 2.3541787736e-04 156.4538 2.3541787736e-04 1.026457
FIX 1191 1.3653852277e-03 907.4063 1.3653852277e-03 0.939685
FIX 1192 2.8118861856e-04 186.8721 2.8118861856e-04 0.829407
FIX 1193 9.2629528885e-07 0.6156 9.2629528885e-07 0.903926
FIX 1194 -2.5529914973e-03 -1696.6645 -2.5529914973e-03 0.998700
FIX 1195 6.1851305691e-04 411.0508 6.1851305691e-04 0.953688
FIX 1196 1.5469961682e-03 1028.1012 1.5469961682e-03 0.868417
FIX 1197 1.5837311035e-03 1052.5144 1.5837311035e-03 0.453063
FIX 1198 1.4194392374e-03 943.3295 1.4194392374e-03 1.057964
FIX 1199 -9.8148648789e-04 -652.2753 -9.8148648789e-04 1.093473
FIX 1200 4.0200307187e-04 267.1628 4.0200307187e-04 0.911178
FIX 1201 -1.7841743880e-03 -1185.7248 -1.7841743880e-03 0.684621
FIX 1202 -2.7754572432e-03 -1844.5106 -2.7754572432e-03 0.898675
FIX 1203 -4.9639722960e-04 -329.8952 -4.9639722960e-04 0.937434
FIX 1204 7.1265253805e-04 473.6139 7.1265253805e-04 0.771643
FIX 1205 -1.1713882838e-03 -778.4801 -1.1713882838e-03 1.095474
FIX 1206 3.8080189099e-04 253.0729 3.8080189099e-04 0.891173
FIX 1207 1.2089629497e-03 803.4514 1.2089629497e-03 0.642361
FIX 1208 -8.5874135942e-04 -570.7015 -8.5874135942e-04 1.090473
FIX 1209 1.1177073782e-03 742.8049 1.1177073782e-03 1.066217
FIX 1210 9.5089536105e-04 631.9451 9.5089536105e-04 0.926182
FIX 1211 -2.2160102774e-03 -1472.7139 -2.2160102774e-03 0.899675
FIX 1212 1.2509580528e-04 83.1360 1.2509580528e-04 0.802901
FIX 1213 -2.3907551868e-03 -1588.8457 -2.3907551868e-03 0.853413
FIX 1214 1.7350703111e-03 1153.0913 1.7350703111e-03 0.776644
FIX 1215 9.1860782599e-05 61.0487 9.1860782599e-05 1.029207
FIX 1216 2.6331508693e-05 17.4994 2.6331508693e-05 1.168742
FIX 1217 3.5055974431e-04 232.9746 3.5055974431e-04 0.749637
FIX 1218 3.9687740297e-03 2637.5639 3.9687740297e-03 0.841910
FIX 1219 -2.7828509915e-03 -1849.4243 -2.7828509915e-03 0.983446
FIX 1220 -6.2353255169e-04 -414.3866 -6.2353255169e-04 0.906177
FIX 1221 -1.9528427025e-03 -1297.8183 -1.9528427025e-03 1.076719
FIX 1222 -8.9645477319e-04 -595.7650 -8.9645477319e-04 0.928932
FIX 1223 1.0415866139e-03 692.2166 1.0415866139e-03 1.097724
FIX 1224 -5.1629579919e-04 -343.1193 -5.1629579919e-04 0.792398
FIX 1225 1.7267615935e-03 1147.5695 1.7267615935e-03 1.029707
FIX 1226 -1.3763067715e-03 -914.6646 -1.3763067715e-03 0.945686
FIX 1227 -1.4570732488e-04 -96.8340 -1.4570732488e-04 0.882421
FIX 1228 -1.2537365493e-03 -833.2070 -1.2537365493e-03 1.022956
FIX 1229 -6.9547111283e-04 -462.1955 -6.9547111283e-04 0.828657
FIX 1230 -1.4802826336e-03 -983.7648 -1.4802826336e-03 0.820655
FIX 1231 1.9054803903e-03 1266.3423 1.9054803903e-03 0.625356
FIX 1232 -1.4308143892e-03 -950.8892 -1.4308143892e-03 1.026707
FIX 1233 -5.7948876973e-04 -385.1161 -5.7948876973e-04 0.984696
FIX 1234 -4.2311211830e-04 -281.1914 -4.2311211830e-04 0.909427
FIX 1235 2.1750130478e-03 1445.4680 2.1750130478e-03 0.924181
FIX 1236 1.9780627159e-03 1314.5789 1.9780627159e-03 0.856414
FIX 1237 -2.0264713901e-03 -1346.7503 -2.0264713901e-03 0.963441
FIX 1238 5.4183791194e-04 360.0941 5.4183791194e-04 1.054714
FIX 1239 -2.2955746512e-03 -1525.5907 -2.2955746512e-03 0.618855
FIX 1240 1.1607385197e-03 771.4024 1.1607385197e-03 0.589097
FIX 1241 1.0995942198e-05 7.3077 1.0995942198e-05 0.945436
FIX 1242 -8.6105781477e-04 -572.2409 -8.6105781477e-04 1.096474
FIX 1243 5.9391912477e-04 394.7062 5.9391912477e-04 0.820155
FIX 1244 -5.7608278448e-04 -382.8525 -5.7608278448e-04 0.942936
FIX 1245 -4.7648606964e-04 -316.6626 -4.7648606964e-04 0.881420
FIX 1246 -3.5742808877e-04 -237.5392 -3.5742808877e-04 0.844161
FIX 1247 1.4757861735e-05 9.8078 1.4757861735e-05 0.847412
FIX 1248 -1.0810296396e-03 -718.4296 -1.0810296396e-03 1.157989
FIX 1249 2.4167640789e-03 1606.1307 2.4167640789e-03 0.894924
FIX 1250 -6.2334992460e-04 -414.2653 -6.2334992460e-04 0.884171
FIX 1251 -2.6477362380e-03 -1759.6299 -2.6477362380e-03 1.170993
FIX 1252 -5.9368134119e-04 -394.5482 -5.9368134119e-04 0.897174
FIX 1253 1.4858153495e-03 987.4417 1.4858153495e-03 0.995199
FIX 1254 -1.4756856351e-03 -980.7097 -1.4756856351e-03 0.980695
FIX 1255 -1.1702503824e-03 -777.7238 -1.1702503824e-03 0.984446
FIX 1256 -1.1141839624e-03 -740.4633 -1.1141839624e-03 0.930933
FIX 1257 -1.1054601682e-03 -734.6656 -1.1054601682e-03 0.908177
FIX 1258 3.5790509098e-04 237.8562 3.5790509098e-04 0.937684
FIX 1259 -6.0360772969e-04 -401.1450 -6.0360772969e-04 0.889172
FIX 1260 1.5552011249e-04 103.3554 1.5552011249e-04 0.955939
FIX 1261 2.8020226628e-04 186.2165 2.8020226628e-04 0.835159
FIX 1262 -2.1509780984e-03 -1429.4949 -2.1509780984e-03 0.973943
FIX 1263 -1.0893035728e-04 -72.3928 -1.0893035728e-04 1.067217
FIX 1264 -1.1768520309e-03 -782.1111 -1.1768520309e-03 0.728132
FIX 1265 1.7693622836e-03 1175.8810 1.7693622836e-03 0.877919
FIX 1266 9.8092106386e-05 65.1900 9.8092106386e-05 0.702376
FIX 1267 2.8794279044e-04 191.3607 2.8794279044e-04 0.673368
FIX 1268 2.6986876988e-03 1793.4912 2.6986876988e-03 1.001950
FIX 1269 1.5147226068e-04 100.6653 1.5147226068e-04 0.923181
FIX 1270 -3.6348957309e-04 -241.5675 -3.6348957309e-04 1.121230
FIX 1271 -1.4671990059e-03 -975.0696 -1.4671990059e-03 0.799400
FIX 1272 1.0705833699e-03 711.4872 1.0705833699e-03 0.882921
FIX 1273 -1.0141888223e-03 -674.0086 -1.0141888223e-03 0.916679
FIX 1274 -2.8799732482e-03 -1913.9697 -2.8799732482e-03 1.101475
FIX 1275 -6.8855557743e-04 -457.5996 -6.8855557743e-04 0.858665
FIX 1276 -1.4941143397e-03 -992.9570 -1.4941143397e-03 1.007702
FIX 1277 -2.2835333678e-04 -151.7588 -2.2835333678e-04 0.882421
FIX 1278 7.7862733650e-04 517.4594 7.7862733650e-04 0.864666
FIX 1279 6.2339971876e-04 414.2984 6.2339971876e-04 0.931933
FIX 1280 -1.5682187631e-03 -1042.2053 -1.5682187631e-03 1.103476
FIX 1281 -2.7755080611e-03 -1844.5444 -2.7755080611e-03 0.894424
FIX 1282 1.9831477790e-03 1317.9584 1.9831477790e-03 0.934184
FIX 1283 1.5794947551e-03 1049.6990 1.5794947551e-03 1.182246
FIX 1284 1.4658087600e-03 974.1457 1.4658087600e-03 0.814154
FIX 1285 -6.8626440795e-04 -456.0769 -6.8626440795e-04 0.828657
FIX 1286 -1.4831649706e-04 -98.5680 -1.4831649706e-04 0.923931
FIX 1287 1.1680369848e-03 776.2529 1.1680369848e-03 0.861165
FIX 1288 1.6070169395e-03 1067.9897 1.6070169395e-03 0.891923
FIX 1289 1.3169746522e-03 875.2337 1.3169746522e-03 0.905426
FIX 1290 -1.6850718313e-03 -1119.8634 -1.6850718313e-03 0.943936
FIX 1291 1.0939742645e-03 727.0323 1.0939742645e-03 0.788897
FIX 1292 -7.6628557322e-04 -509.2573 -7.6628557322e-04 0.862666
FIX 1293 5.5958282490e-05 37.1887 5.5958282490e-05 0.794399
FIX 1294 8.4716889727e-05 56.3011 8.4716889727e-05 0.827157
FIX 1295 9.6159795573e-04 639.0578 9.6159795573e-04 0.864416
FIX 1296 1.0625118371e-03 706.1231 1.0625118371e-03 1.102726
FIX 1297 4.1556025823e-04 276.1726 4.1556025823e-04 0.812653
FIX 1298 -9.1994940338e-04 -611.3791 -9.1994940338e-04 0.581095
FIX 1299 4.4634631240e-04 296.6324 4.4634631240e-04 0.976694
FIX 1300 -8.3456225870e-04 -554.6326 -8.3456225870e-04 0.937434
FIX 1301 4.3751478805e-04 290.7631 4.3751478805e-04 0.770893
FIX 1302 1.8762522025e-03 1246.9178 1.8762522025e-03 1.200000
FIX 1303 -1.4373506561e-03 -955.2331 -1.4373506561e-03 0.916679
FIX 1304 2.6203720713e-03 1741.4443 2.6203720713e-03 0.936434
FIX 1305 -7.2808746116e-04 -483.8716 -7.2808746116e-04 1.001450
FIX 1306 -1.1041398947e-03 -733.7882 -1.1041398947e-03 0.930933
FIX 1307 3.5433440073e-04 235.4832 3.5433440073e-04 1.046962
FIX 1308 -3.1882283883e-03 -2118.8296 -3.1882283883e-03 0.943436
FIX 1309 9.5615127549e-04 635.4381 9.5615127549e-04 0.617354
FIX 1310 -1.1555209594e-03 -767.9350 -1.1555209594e-03 0.998450
FIX 1311 7.0127975784e-04 466.0558 7.0127975784e-04 0.820655
FIX 1312 -4.3403505345e-04 -288.4506 -4.3403505345e-04 0.996449
FIX 1313 2.0931258116e-04 139.1047 2.0931258116e-04 0.968692
FIX 1314 -1.3706867172e-03 -910.9296 -1.3706867172e-03 0.900675
FIX 1315 -4.6874314310e-04 -311.5168 -4.6874314310e-04 0.764891
FIX 1316 -7.6690458125e-04 -509.6687 -7.6690458125e-04 1.001200
FIX 1317 1.8950151421e-03 1259.3873 1.8950151421e-03 0.924431
FIX 1318 -1.1265993342e-03 -748.7143 -1.1265993342e-03 0.718380
FIX 1319 -4.1630995688e-04 -276.6709 -4.1630995688e-04 0.811153
FIX 1320 2.0718206757e-03 1376.8885 2.0718206757e-03 0.978195
FIX 1321 -1.3867487894e-03 -921.6041 -1.3867487894e-03 1.031708
FIX 1322 -1.4371865901e-03 -955.1240 -1.4371865901e-03 0.938185
FIX 1323 2.2184962621e-03 1474.3660 2.2184962621e-03 1.045711
FIX 1324 -8.2880747577e-04 -550.8080 -8.2880747577e-04 1.003701
FIX 1325 -1.4893264760e-03 -989.7751 -1.4893264760e-03 1.038710
FIX 1326 1.3216024506e-03 878.3092 1.3216024506e-03 0.986697
FIX 1327 -1.0073607386e-03 -669.4708 -1.0073607386e-03 0.934184
FIX 1328 -4.6746654906e-04 -310.6685 -4.6746654906e-04 0.729132
FIX 1329 1.1286434152e-03 750.0727 1.1286434152e-03 0.920430
FIX 1330 3.0462067835e-04 202.4445 3.0462067835e-04 1.122981
FIX 1331 -1.1592992345e-03 -770.4459 -1.1592992345e-03 0.688122
FIX 1332 1.8012178749e-03 1197.0516 1.8012178749e-03 0.782896
FIX 1333 6.4516560697e-04 428.7635 6.4516560697e-04 1.035959
FIX 1334 -3.0529132378e-04 -202.8902 -3.0529132378e-04 0.842661
FIX 1335 -5.7978765862e-04 -385.3147 -5.7978765862e-04 0.552088
FIX 1336 -2.1535183293e-04 -143.1183 -2.1535183293e-04 1.032458
FIX 1337 -6.5357130092e-04 -434.3498 -6.5357130092e-04 1.014954
FIX 1338 1.5228674821e-04 101.2066 1.5228674821e-04 1.079970
FIX 1339 -8.0418886686e-04 -534.4470 -8.0418886686e-04 0.908427
FIX 1340 2.6342123106e-03 1750.6422 2.6342123106e-03 1.067717
FIX 1341 -1.2626664965e-03 -839.1416 -1.2626664965e-03 0.871168
FIX 1342 9.3173082344e-04 619.2087 9.3173082344e-04 0.907177
FIX 1343 -6.6139193783e-04 -439.5472 -6.6139193783e-04 0.944436
FIX 1344 2.4839467341e-03 1650.7788 2.4839467341e-03 0.917929
FIX 1345 2.7904357561e-04 185.4465 2.7904357561e-04 1.161990
FIX 1346 2.1502457527e-03 1429.0082 2.1502457527e-03 0.913928
FIX 1347 -1.3708720259e-03 -911.0528 -1.3708720259e-03 0.911178
FIX 1348 5.3169309194e-04 353.3521 5.3169309194e-04 0.764141
FIX 1349 -4.9581927144e-04 -329.5111 -4.9581927144e-04 0.929432
FIX 1350 -7.3495239884e-04 -488.4339 -7.3495239884e-04 0.833408
FIX 1351 -1.0121205257e-04 -67.2634 -1.0121205257e-04 0.774644
FIX 1352 -1.2791797238e-03 -850.1160 -1.2791797238e-03 1.036709
FIX 1353 -3.7468872891e-04 -249.0103 -3.7468872891e-04 1.060715
FIX 1354 1.3751121481e-03 913.8707 1.3751121481e-03 0.912928
FIX 1355 -1.3810755040e-03 -917.8338 -1.3810755040e-03 0.749887
FIX 1356 -1.3936850317e-04 -92.6214 -1.3936850317e-04 0.885671
FIX 1357 1.6513576912e-04 109.7458 1.6513576912e-04 0.999700
FIX 1358 1.3423157478e-03 892.0749 1.3423157478e-03 0.738385
FIX 1359 1.0031047396e-03 666.6423 1.0031047396e-03 0.990948
FIX 1360 1.2448556715e-03 827.3049 1.2448556715e-03 1.158490
FIX 1361 -2.9553724307e-04 -196.4078 -2.9553724307e-04 0.914679
FIX 1362 -9.6018331723e-05 -63.8118 -9.6018331723e-05 0.950188
FIX 1363 4.1125260966e-04 273.3098 4.1125260966e-04 0.867167
FIX 1364 -5.8951031551e-05 -39.1776 -5.8951031551e-05 0.836659
FIX 1365 -2.1239099242e-03 -1411.5059 -2.1239099242e-03 0.798400
FIX 1366 7.8511009078e-04 521.7677 7.8511009078e-04 0.868167
FIX 1367 9.1615420032e-04 608.8568 9.1615420032e-04 0.809402
FIX 1368 7.6122859904e-05 50.5897 7.6122859904e-05 0.873168
FIX 1369 8.1501230059e-04 541.6401 8.1501230059e-04 0.826657
FIX 1370 -1.9623406611e-04 -130.4130 -1.9623406611e-04 0.870668
FIX 1371 5.9576360349e-04 395.9320 5.9576360349e-04 0.968942
FIX 1372 -2.3236351269e-03 -1544.2391 -2.3236351269e-03 0.925181
FIX 1373 1.3951722232e-03 927.2022 1.3951722232e-03 0.896924
FIX 1374 1.7228612801e-04 114.4977 1.7228612801e-04 0.748387
FIX 1375 -4.2616178373e-04 -283.2182 -4.2616178373e-04 0.963691
FIX 1376 -5.5840724418e-04 -371.1057 -5.5840724418e-04 0.850413
FIX 1377 -5.1134037158e-04 -339.8261 -5.1134037158e-04 1.012203
FIX 1378 -1.6288570328e-03 -1082.5042 -1.6288570328e-03 0.949937
FIX 1379 -2.0271069706e-03 -1347.1727 -2.0271069706e-03 1.058465
FIX 1380 2.0712748461e-04 137.6526 2.0712748461e-04 1.029207
FIX 1381 5.6560391635e-04 375.8885 5.6560391635e-04 0.410803
FIX 1382 3.3933170481e-04 225.5127 3.3933170481e-04 0.876919
FIX 1383 9.6055220102e-05 63.8363 9.6055220102e-05 0.915429
FIX 1384 -1.9473705284e-04 -129.4182 -1.9473705284e-04 0.925931
FIX 1385 -1.4335749481e-03 -952.7238 -1.4335749481e-03 0.895924
FIX 1386 -7.3712854308e-04 -489.8802 -7.3712854308e-04 1.020205
FIX 1387 1.7900183468e-03 1189.6086 1.7900183468e-03 0.908927
FIX 1388 -1.0243257044e-03 -680.7454 -1.0243257044e-03 1.079970
FIX 1389 6.0608406427e-04 402.7907 6.0608406427e-04 0.938935
FIX 1390 -1.3202507019e-03 -877.4109 -1.3202507019e-03 0.984696
FIX 1391 2.2781234177e-04 151.3993 2.2781234177e-04 0.667367
FIX 1392 1.4218462059e-04 94.4929 1.4218462059e-04 0.860165
FIX 1393 -1.0678772366e-03 -709.6888 -1.0678772366e-03 0.930433
FIX 1394 -4.0792946848e-04 -271.1014 -4.0792946848e-04 0.905926
FIX 1395 9.6238534639e-04 639.5811 9.6238534639e-04 0.891923
FIX 1396 2.7380720791e-03 1819.6652 2.7380720791e-03 0.824156
FIX 1397 -8.2225368328e-04 -546.4525 -8.2225368328e-04 0.765391
FIX 1398 8.7726588212e-04 583.0125 8.7726588212e-04 1.036709
FIX 1399 -2.1148002963e-05 -14.0545 -2.1148002963e-05 0.805151
FIX 1400 9.7216721395e-04 646.0819 9.7216721395e-04 0.910928
FIX 1401 1.0974931122e-03 729.3709 1.0974931122e-03 0.482071
FIX 1402 2.0517002450e-03 1363.5169 2.0517002450e-03 0.950438
FIX 1403 -1.3062878891e-04 -86.8131 -1.3062878891e-04 0.892923
FIX 1404 -1.0969125046e-03 -728.9850 -1.0969125046e-03 0.856164
FIX 1405 -3.3051714029e-04 -219.6548 -3.3051714029e-04 0.825406
FIX 1406 1.1591226747e-03 770.3286 1.1591226747e-03 0.788397
FIX 1407 -1.2275230016e-03 -815.7860 -1.2275230016e-03 0.983196
FIX 1408 5.6824805070e-04 377.6457 5.6824805070e-04 0.510828
FIX 1409 -2.5024485167e-04 -166.3075 -2.5024485167e-04 0.939935
FIX 1410 1.2120730278e-03 805.5183 1.2120730278e-03 0.911428
FIX 1411 -7.5916138944e-04 -504.5227 -7.5916138944e-04 0.828407
FIX 1412 1.1248404598e-03 747.5453 1.1248404598e-03 0.617854
FIX 1413 3.1966583007e-03 2124.4320 3.1966583007e-03 0.927432
FIX 1414 -3.9953302953e-06 -2.6552 -3.9953302953e-06 1.007202
FIX 1415 5.4131047852e-04 359.7436 5.4131047852e-04 0.751888
FIX 1416 -3.1708604219e-04 -210.7287 -3.1708604219e-04 0.918930
FIX 1417 4.0657456970e-04 270.2009 4.0657456970e-04 0.909677
FIX 1418 6.3635473817e-04 422.9080 6.3635473817e-04 1.049462
FIX 1419 -1.8820405200e-04 -125.0765 -1.8820405200e-04 1.070718
FIX 1420 1.2753409638e-03 847.5648 1.2753409638e-03 1.170993
FIX 1421 1.1933821634e-03 793.0967 1.1933821634e-03 0.935684
FIX 1422 -5.5643480997e-04 -369.7949 -5.5643480997e-04 0.901675
FIX 1423 2.5935976686e-05 17.2365 2.5935976686e-05 0.624606
FIX 1424 -8.6528669632e-05 -57.5051 -8.6528669632e-05 0.868667
FIX 1425 -1.0586950516e-03 -703.5865 -1.0586950516e-03 0.916679
FIX 1426 -1.5167155623e-03 -1007.9773 -1.5167155623e-03 0.935684
FIX 1427 5.1403284784e-04 341.6154 5.1403284784e-04 1.045211
FIX 1428 6.2774697198e-04 417.1875 6.2774697198e-04 0.832658
FIX 1429 1.2567896041e-03 835.2360 1.2567896041e-03 0.731633
FIX 1430 -5.8690461903e-04 -390.0445 -5.8690461903e-04 0.869917
FIX 1431 1.0303973280e-03 684.7804 1.0303973280e-03 0.829157
FIX 1432 3.4821549358e-03 2314.1670 3.4821549358e-03 1.010703
FIX 1433 -6.0789914731e-04 -403.9970 -6.0789914731e-04 0.881670
FIX 1434 -8.7564178047e-04 -581.9331 -8.7564178047e-04 0.906177
FIX 1435 -1.3006163355e-03 -864.3623 -1.3006163355e-03 0.872918
FIX 1436 9.2874961197e-04 617.2275 9.2874961197e-04 0.615854
FIX 1437 -1.0750468695e-03 -714.4536 -1.0750468695e-03 0.879170
FIX 1438 1.5305233888e-03 1017.1537 1.5305233888e-03 0.808902
FIX 1439 8.7334720688e-04 580.4082 8.7334720688e-04 0.911928
FIX 1440 9.5600681952e-04 635.3421 9.5600681952e-04 0.849912
FIX 1441 1.9647711021e-05 13.0575 1.9647711021e-05 1.041210
FIX 1442 1.3509375970e-03 897.8048 1.3509375970e-03 0.848662
FIX 1443 -1.0329997900e-03 -686.5100 -1.0329997900e-03 0.869417
FIX 1444 1.8888105891e-03 1255.2639 1.8888105891e-03 1.200000
FIX 1445 -5.7216320085e-04 -380.2476 -5.7216320085e-04 1.140485
FIX 1446 -9.7069877251e-04 -645.1060 -9.7069877251e-04 0.746137
FIX 1447 1.6445790268e-03 1092.9527 1.6445790268e-03 0.884671
FIX 1448 -1.1170765912e-03 -742.3856 -1.1170765912e-03 0.876169
FIX 1449 2.1987645672e-04 146.1253 2.1987645672e-04 1.027707
FIX 1450 -1.5056723472e-03 -1000.6382 -1.5056723472e-03 0.866417
FIX 1451 2.8308191595e-04 188.1303 2.8308191595e-04 1.100225
FIX 1452 -3.6718106299e-04 -244.0208 -3.6718106299e-04 0.998950
FIX 1453 8.1777507288e-04 543.4761 8.1777507288e-04 0.769892
FIX 1454 2.2777787876e-03 1513.7639 2.2777787876e-03 0.902426
FIX 1455 5.9380990283e-04 394.6336 5.9380990283e-04 0.924181
FIX 1456 -1.6481495250e-03 -1095.3256 -1.6481495250e-03 1.007952
FIX 1457 -1.3157313494e-03 -874.4074 -1.3157313494e-03 1.045711
FIX 1458 -3.7577634093e-04 -249.7331 -3.7577634093e-04 0.914179
FIX 1459 -4.8077731835e-04 -319.5145 -4.8077731835e-04 0.946187
FIX 1460 -5.3594077055e-04 -356.1750 -5.3594077055e-04 0.896174
FIX 1461 1.2325545939e-04 81.9130 1.2325545939e-04 0.990448
FIX 1462 1.7610715487e-03 1170.3712 1.7610715487e-03 1.015204
FIX 1463 -1.5324714137e-03 -1018.4483 -1.5324714137e-03 0.890673
FIX 1464 -9.8583592048e-05 -65.5166 -9.8583592048e-05 0.965691
FIX 1465 -4.6717942918e-04 -310.4776 -4.6717942918e-04 0.906927
FIX 1466 -1.7980699486e-04 -119.4960 -1.7980699486e-04 0.733633
FIX 1467 3.7242365185e-04 247.5049 3.7242365185e-04 0.757139
FIX 1468 -1.6701427109e-03 -1109.9418 -1.6701427109e-03 1.010953
FIX 1469 -1.7898033896e-03 -1189.4657 -1.7898033896e-03 0.839160
FIX 1470 -1.6671580029e-03 -1107.9582 -1.6671580029e-03 0.997699
FIX 1471 -1.5638986752e-03 -1039.3342 -1.5638986752e-03 0.897674
FIX 1472 -1.7691014223e-03 -1175.7077 -1.7691014223e-03 0.870668
FIX 1473 -1.3446979404e-03 -893.6580 -1.3446979404e-03 0.863916
FIX 1474 1.9868295895e-04 132.0405 1.9868295895e-04 0.821655
FIX 1475 4.1124011967e-03 2733.0155 4.1124011967e-03 0.687122
FIX 1476 -1.1275517752e-03 -749.3472 -1.1275517752e-03 0.853663
FIX 1477 -6.5974360416e-04 -438.4517 -6.5974360416e-04 0.928932
FIX 1478 -1.7711912634e-03 -1177.0965 -1.7711912634e-03 1.030958
FIX 1479 6.4788463756e-06 4.3057 6.4788463756e-06 0.746637
FIX 1480 2.4105352425e-03 1601.9911 2.4105352425e-03 1.096974
FIX 1481 -1.1129890326e-03 -739.6691 -1.1129890326e-03 0.937684
FIX 1482 -4.0398128228e-04 -268.4775 -4.0398128228e-04 0.811903
FIX 1483 -2.9563050467e-03 -1964.6983 -2.9563050467e-03 1.005451
FIX 1484 -4.1892651227e-04 -278.4098 -4.1892651227e-04 0.683871
FIX 1485 -7.0640263171e-04 -469.4604 -7.0640263171e-04 0.722381
FIX 1486 8.4661531557e-05 56.2643 8.4661531557e-05 0.874669
FIX 1487 -1.1015474349e-04 -73.2065 -1.1015474349e-04 0.977694
FIX 1488 7.9213380198e-04 526.4355 7.9213380198e-04 0.993698
FIX 1489 -1.3433380274e-03 -892.7542 -1.3433380274e-03 1.191998
FIX 1490 -3.1505437234e-03 -2093.7852 -3.1505437234e-03 0.927932
FIX 1491 -1.5489076744e-03 -1029.3715 -1.5489076744e-03 0.586347
FIX 1492 -2.3007131169e-03 -1529.0056 -2.3007131169e-03 0.880170
FIX 1493 2.9670856814e-03 1971.8628 2.9670856814e-03 1.031458
FIX 1494 2.1352704514e-03 1419.0559 2.1352704514e-03 0.959440
FIX 1495 -1.0421764623e-03 -692.6086 -1.0421764623e-03 0.787897
FIX 1496 -1.3180751161e-04 -87.5965 -1.3180751161e-04 0.813653
FIX 1497 -1.3280439929e-03 -882.5901 -1.3280439929e-03 0.854914
FIX 1498 -1.4663846999e-03 -974.5285 -1.4663846999e-03 0.743886
FIX 1499 -4.7309723399e-04 -314.4105 -4.7309723399e-04 0.774894
FIX 1500 7.3525750725e-04 488.6367 7.3525750725e-04 0.864416
FIX 1501 3.9533294070e-04 262.7300 3.9533294070e-04 1.041960
FIX 1502 -2.2769128634e-04 -151.3188 -2.2769128634e-04 0.764891
FIX 1503 6.2007122232e-04 412.0863 6.2007122232e-04 0.583596
FIX 1504 2.3178461811e-03 1540.3919 2.3178461811e-03 0.809652
FIX 1505 1.5958416848e-03 1060.5629 1.5958416848e-03 1.067217
FIX 1506 2.1077620419e-03 1400.7744 2.1077620419e-03 0.889922
FIX 1507 -2.1225485957e-03 -1410.6012 -2.1225485957e-03 0.796899
FIX 1508 -1.6947066665e-03 -1126.2665 -1.6947066665e-03 0.918930
FIX 1509 -1.6224149339e-03 -1078.2229 -1.6224149339e-03 0.581595
FIX 1510 -5.0548935373e-04 -335.9376 -5.0548935373e-04 0.949187
FIX 1511 9.9168574082e-04 659.0535 9.9168574082e-04 0.860415
FIX 1512 7.3695246609e-04 489.7631 7.3695246609e-04 0.940685
FIX 1513 5.7559318867e-04 382.5271 5.7559318867e-04 0.846412
FIX 1514 3.0356709480e-04 201.7443 3.0356709480e-04 0.734134
FIX 1515 -1.9081455536e-03 -1268.1135 -1.9081455536e-03 0.663866
FIX 1516 -9.7087597369e-04 -645.2238 -9.7087597369e-04 0.831908
FIX 1517 7.4237621086e-04 493.3676 7.4237621086e-04 0.893673
FIX 1518 -3.9721358543e-04 -263.9798 -3.9721358543e-04 0.963191
FIX 1519 9.1154945042e-04 605.7966 9.1154945042e-04 1.010203
FIX 1520 -8.6682176287e-04 -576.0715 -8.6682176287e-04 1.001200
FIX 1521 8.2221481102e-04 546.4267 8.2221481102e-04 0.862666
FIX 1522 -6.8403957558e-04 -454.5983 -6.8403957558e-04 1.022956
FIX 1523 1.8919778720e-03 1257.3688 1.8919778720e-03 1.116229
FIX 1524 1.8088896795e-03 1202.1501 1.8088896795e-03 0.720380
FIX 1525 2.6263645376e-04 174.5427 2.6263645376e-04 1.004951
FIX 1526 -5.3811493876e-05 -35.7620 -5.3811493876e-05 1.051463
FIX 1527 -4.4484845560e-05 -29.5637 -4.4484845560e-05 0.791398
FIX 1528 1.7331177130e-03 1151.7936 1.7331177130e-03 0.935684
FIX 1529 8.2159596113e-04 546.0154 8.2159596113e-04 0.766642
FIX 1530 -1.2398879100e-03 -824.0035 -1.2398879100e-03 0.830908
FIX 1531 7.2096942840e-04 479.1411 7.2096942840e-04 0.897924
FIX 1532 9.7516128960e-04 648.0717 9.7516128960e-04 0.939685
FIX 1533 6.3026576762e-04 418.8614 6.3026576762e-04 0.810653
FIX 1534 -3.9231834776e-04 -260.7265 -3.9231834776e-04 0.851163
FIX 1535 -4.9552130248e-04 -329.3131 -4.9552130248e-04 0.917679
FIX 1536 -6.1030136212e-04 -405.5935 -6.1030136212e-04 0.770893
FIX 1537 1.4086981178e-03 936.1912 1.4086981178e-03 1.045211
FIX 1538 -1.3864715955e-03 -921.4199 -1.3864715955e-03 0.909677
FIX 1539 -3.4960906693e-04 -232.3428 -3.4960906693e-04 0.727382
FIX 1540 -2.3155803090e-04 -153.8886 -2.3155803090e-04 1.001450
FIX 1541 1.4610805867e-04 97.1003 1.4610805867e-04 1.046962
FIX 1542 -1.9858256772e-03 -1319.7380 -1.9858256772e-03 1.011953
FIX 1543 -1.2339781899e-03 -820.0760 -1.2339781899e-03 0.952938
FIX 1544 -9.1821708717e-04 -610.2278 -9.1821708717e-04 0.972693
FIX 1545 2.4580424421e-03 1633.5634 2.4580424421e-03 0.983946
FIX 1546 1.5404731366e-03 1023.7661 1.5404731366e-03 0.741885
FIX 1547 1.0371391549e-03 689.2609 1.0371391549e-03 1.025456
FIX 1548 -2.5168969369e-04 -167.2677 -2.5168969369e-04 0.921930
FIX 1549 4.9330921390e-04 327.8429 4.9330921390e-04 0.637859
FIX 1550 -1.5875919524e-04 -105.5080 -1.5875919524e-04 0.939685
FIX 1551 5.6460138496e-04 375.2222 5.6460138496e-04 0.972193
FIX 1552 1.7255485158e-04 114.6763 1.7255485158e-04 0.952938
FIX 1553 -9.2493727828e-04 -614.6939 -9.2493727828e-04 1.011203
FIX 1554 -3.6588155877e-04 -243.1572 -3.6588155877e-04 0.864666
FIX 1555 -1.4114086506e-03 -937.9925 -1.4114086506e-03 1.123981
FIX 1556 -1.1489597914e-03 -763.5745 -1.1489597914e-03 0.945936
FIX 1557 1.0349823397e-03 687.8275 1.0349823397e-03 1.022456
FIX 1558 1.7685307697e-03 1175.3284 1.7685307697e-03 0.953688
FIX 1559 1.2170609823e-03 808.8332 1.2170609823e-03 0.875419
FIX 1560 -2.4508607782e-03 -1628.7906 -2.4508607782e-03 0.984446
FIX 1561 -8.6109900445e-04 -572.2683 -8.6109900445e-04 0.877419
FIX 1562 2.7640133653e-04 183.6905 2.7640133653e-04 0.935934
FIX 1563 -1.5258144148e-03 -1014.0242 -1.5258144148e-03 0.883671
FIX 1564 2.5148881278e-03 1671.3418 2.5148881278e-03 0.794399
FIX 1565 -1.7255485132e-03 -1146.7633 -1.7255485132e-03 1.025456
FIX 1566 9.9019391832e-04 658.0621 9.9019391832e-04 0.796899
FIX 1567 -8.6633062630e-04 -575.7451 -8.6633062630e-04 0.888672
FIX 1568 -6.4175734317e-04 -426.4985 -6.4175734317e-04 0.967442
FIX 1569 1.3037232381e-03 866.4271 1.3037232381e-03 0.905176
FIX 1570 -1.7351950477e-03 -1153.1742 -1.7351950477e-03 1.016954
FIX 1571 -9.7245525679e-04 -646.2733 -9.7245525679e-04 0.964191
FIX 1572 3.4175806821e-03 2271.2524 3.4175806821e-03 0.975944
FIX 1573 1.9045060400e-03 1265.6947 1.9045060400e-03 0.926682
FIX 1574 -1.9633785844e-03 -1304.8202 -1.9633785844e-03 0.930933
FIX 1575 4.9680438513e-04 330.1658 4.9680438513e-04 0.871418
FIX 1576 1.3637636558e-03 906.3287 1.3637636558e-03 0.907177
FIX 1577 5.5903416137e-05 37.1522 5.5903416137e-05 0.737384
FIX 1578 -9.3793951436e-04 -623.3349 -9.3793951436e-04 1.062216
FIX 1579 -2.0120836878e-03 -1337.1886 -2.0120836878e-03 0.642611
FIX 1580 3.5608345595e-04 236.6456 3.5608345595e-04 0.675369
FIX 1581 9.9152323889e-04 658.9455 9.9152323889e-04 0.754389
FIX 1582 2.0050886610e-03 1332.5398 2.0050886610e-03 0.980695
FIX 1583 1.1699910422e-03 777.5515 1.1699910422e-03 0.731633
FIX 1584 -1.0982435859e-03 -729.8696 -1.0982435859e-03 0.849162
FIX 1585 1.0297306034e-03 684.3373 1.0297306034e-03 0.980945
FIX 1586 2.7919672316e-04 185.5483 2.7919672316e-04 0.929182
FIX 1587 -5.1420682884e-04 -341.7311 -5.1420682884e-04 0.881170
FIX 1588 3.4126756935e-03 2267.9926 3.4126756935e-03 0.828907
FIX 1589 -2.2389724140e-03 -1487.9740 -2.2389724140e-03 0.907927
FIX 1590 1.7432899893e-05 11.5855 1.7432899893e-05 0.923931
FIX 1591 1.2150067635e-03 807.4680 1.2150067635e-03 1.049962
FIX 1592 5.6996404917e-04 378.7861 5.6996404917e-04 0.877419
FIX 1593 6.0157254627e-04 399.7925 6.0157254627e-04 0.665116
FIX 1594 4.4678396726e-04 296.9232 4.4678396726e-04 0.895174
FIX 1595 -8.1632430928e-04 -542.5120 -8.1632430928e-04 1.026207
FIX 1596 -1.5996901771e-03 -1063.1205 -1.5996901771e-03 0.887422
FIX 1597 2.0370800460e-05 13.5380 2.0370800460e-05 1.002951
FIX 1598 -1.3113680290e-03 -871.5077 -1.3113680290e-03 0.981445
FIX 1599 -1.0683723445e-03 -710.0178 -1.0683723445e-03 1.169992
FIX 1600 -5.1299696434e-04 -340.9270 -5.1299696434e-04 0.926682
FIX 1601 -2.7149586020e-03 -1804.3045 -2.7149586020e-03 0.954939
FIX 1602 -8.3912016552e-04 -557.6616 -8.3912016552e-04 1.012453
FIX 1603 2.0982749217e-03 1394.4694 2.0982749217e-03 0.972693
FIX 1604 5.2518649064e-04 349.0279 5.2518649064e-04 0.967942
FIX 1605 -2.2183759164e-03 -1474.2860 -2.2183759164e-03 1.069717
FIX 1606 9.6129843502e-04 638.8588 9.6129843502e-04 0.996449
FIX 1607 -2.7625647634e-03 -1835.9425 -2.7625647634e-03 0.981945
FIX 1608 -3.1042962023e-04 -206.3050 -3.1042962023e-04 1.200000
FIX 1609 1.7452854699e-04 115.9880 1.7452854699e-04 1.040460
FIX 1610 6.2626435416e-04 416.2021 6.2626435416e-04 0.872668
FIX 1611 6.4633753266e-04 429.5424 6.4633753266e-04 1.179245
FIX 1612 -1.5051362742e-03 -1000.2820 -1.5051362742e-03 0.913428
FIX 1613 5.5082066738e-07 0.3661 5.5082066738e-07 1.147737
FIX 1614 -1.0696894289e-03 -710.8931 -1.0696894289e-03 0.937184
FIX 1615 -1.7688459423e-04 -117.5538 -1.7688459423e-04 0.761390
FIX 1616 -1.6271091811e-03 -1081.3426 -1.6271091811e-03 1.036959
FIX 1617 -1.5223931200e-03 -1011.7505 -1.5223931200e-03 0.891673
FIX 1618 7.4933930977e-04 497.9952 7.4933930977e-04 0.719630
FIX 1619 -2.1110383292e-03 -1402.9517 -2.1110383292e-03 1.039960
FIX 1620 -1.2383032041e-04 -82.2950 -1.2383032041e-04 0.802401
FIX 1621 1.8764035045e-03 1247.0184 1.8764035045e-03 0.953188
FIX 1622 2.2815301770e-03 1516.2570 2.2815301770e-03 1.011703
FIX 1623 5.8148852710e-04 386.4451 5.8148852710e-04 0.986447
FIX 1624 -4.4165138656e-04 -293.5122 -4.4165138656e-04 0.865166
FIX 1625 2.3064551782e-03 1532.8217 2.3064551782e-03 0.782396
FIX 1626 -1.1834420624e-03 -786.4907 -1.1834420624e-03 0.812653
FIX 1627 -6.4575475858e-04 -429.1551 -6.4575475858e-04 0.922431
FIX 1628 1.1128936294e-03 739.6057 1.1128936294e-03 0.764391
FIX 1629 2.4949698642e-04 165.8105 2.4949698642e-04 0.897174
FIX 1630 2.5762266030e-05 17.1211 2.5762266030e-05 0.916179
FIX 1631 2.5128709459e-03 1670.0013 2.5128709459e-03 0.848662
FIX 1632 1.3356320432e-04 88.7633 1.3356320432e-04 0.941685
FIX 1633 -9.0137409945e-04 -599.0343 -9.0137409945e-04 1.197499
FIX 1634 2.0326940875e-03 1350.8858 2.0326940875e-03 1.046212
FIX 1635 -5.8835841043e-04 -391.0106 -5.8835841043e-04 0.993198
FIX 1636 1.2777933089e-03 849.1946 1.2777933089e-03 0.922181
FIX 1637 1.2427539638e-03 825.9082 1.2427539638e-03 0.775144
FIX 1638 -1.2700121701e-03 -844.0234 -1.2700121701e-03 0.839410
FIX 1639 -3.7043347489e-04 -246.1823 -3.7043347489e-04 0.981695
FIX 1640 -6.2237512932e-04 -413.6174 -6.2237512932e-04 0.899425
FIX 1641 -9.4191738072e-05 -62.5979 -9.4191738072e-05 0.679620
FIX 1642 -3.6842958239e-04 -244.8506 -3.6842958239e-04 0.679870
FIX 1643 -5.3026567657e-04 -352.4034 -5.3026567657e-04 0.963191
FIX 1644 -2.8558989290e-03 -1897.9705 -2.8558989290e-03 0.942936
FIX 1645 -1.8278160313e-03 -1214.7282 -1.8278160313e-03 0.682371
FIX 1646 1.3308343902e-03 884.4446 1.3308343902e-03 0.768892
FIX 1647 -2.3663626244e-04 -157.2635 -2.3663626244e-04 1.091473
FIX 1648 9.0000677705e-04 598.1256 9.0000677705e-04 0.947187
FIX 1649 2.1276748528e-04 141.4008 2.1276748528e-04 0.807402
FIX 1650 7.4603187503e-04 495.7971 7.4603187503e-04 0.851913
FIX 1651 -2.1294257132e-03 -1415.1716 -2.1294257132e-03 0.816904
FIX 1652 3.5490064673e-04 235.8595 3.5490064673e-04 0.609352
FIX 1653 4.8926543834e-04 325.1555 4.8926543834e-04 0.834159
FIX 1654 2.3159314632e-03 1539.1194 2.3159314632e-03 0.943686
FIX 1655 2.8873802721e-04 191.8892 2.8873802721e-04 0.991698
FIX 1656 -1.8218785487e-03 -1210.7822 -1.8218785487e-03 0.795399
FIX 1657 1.9423402226e-04 129.0839 1.9423402226e-04 0.723881
FIX 1658 1.7239190147e-03 1145.6804 1.7239190147e-03 1.114979
FIX 1659 -2.1552443407e-03 -1432.3301 -2.1552443407e-03 0.996449
FIX 1660 -2.4682946032e-03 -1640.3768 -2.4682946032e-03 0.553088
FIX 1661 -1.7984420400e-03 -1195.2068 -1.7984420400e-03 0.852413
FIX 1662 9.4559507136e-04 628.4226 9.4559507136e-04 1.037709
FIX 1663 -1.2498198981e-03 -830.6041 -1.2498198981e-03 0.809402
FIX 1664 -1.1032575679e-03 -733.2018 -1.1032575679e-03 0.900425
FIX 1665 -1.0092956225e-03 -670.7567 -1.0092956225e-03 0.932933
FIX 1666 1.8120303744e-03 1204.2373 1.8120303744e-03 0.902676
FIX 1667 8.1961410376e-05 54.4698 8.1961410376e-05 1.074969
FIX 1668 1.1463786235e-03 761.8592 1.1463786235e-03 0.808902
FIX 1669 2.1884655168e-03 1454.4082 2.1884655168e-03 0.859665
FIX 1670 5.8338023555e-04 387.7023 5.8338023555e-04 1.038960
FIX 1671 -7.8324822743e-04 -520.5303 -7.8324822743e-04 0.753388
FIX 1672 -1.1920038671e-04 -79.2181 -1.1920038671e-04 0.843161
FIX 1673 -2.6669722456e-04 -177.2414 -2.6669722456e-04 0.733633
FIX 1674 -3.2718317422e-04 -217.4391 -3.2718317422e-04 1.044211
FIX 1675 -5.2665630024e-04 -350.0047 -5.2665630024e-04 0.541835
FIX 1676 -2.9739534517e-04 -197.6427 -2.9739534517e-04 0.823656
FIX 1677 1.9794681804e-03 1315.5130 1.9794681804e-03 0.932683
FIX 1678 -8.5930228639e-04 -571.0743 -8.5930228639e-04 1.041710
FIX 1679 5.0858139927e-04 337.9925 5.0858139927e-04 0.584096
FIX 1680 2.5680383761e-03 1706.6644 2.5680383761e-03 0.758640
FIX 1681 -6.2109054075e-04 -412.7637 -6.2109054075e-04 0.706877
FIX 1682 2.0723999676e-04 137.7273 2.0723999676e-04 0.872418
FIX 1683 -5.6294200724e-04 -374.1194 -5.6294200724e-04 0.838410
FIX 1684 -1.7200455201e-04 -114.3106 -1.7200455201e-04 1.066467
FIX 1685 -8.7215000381e-04 -579.6126 -8.7215000381e-04 0.839160
FIX 1686 -9.7006487088e-04 -644.6847 -9.7006487088e-04 1.056964
FIX 1687 3.7218549590e-04 247.3467 3.7218549590e-04 0.984696
FIX 1688 2.2733322217e-03 1510.8089 2.2733322217e-03 0.911178
FIX 1689 2.0563266547e-03 1366.5915 2.0563266547e-03 1.016454
FIX 1690 8.7168068137e-04 579.3007 8.7168068137e-04 0.948687
FIX 1691 2.4201157440e-03 1608.3581 2.4201157440e-03 0.963441
FIX 1692 -7.3535265996e-04 -488.6999 -7.3535265996e-04 0.880670
FIX 1693 2.9169759434e-04 193.8561 2.9169759434e-04 0.342786
FIX 1694 -8.1199035799e-04 -539.6317 -8.1199035799e-04 0.955689
FIX 1695 -4.9220957261e-04 -327.1121 -4.9220957261e-04 0.974694
FIX 1696 1.4506272886e-03 964.0564 1.4506272886e-03 0.871918
FIX 1697 -4.4564659698e-04 -296.1674 -4.4564659698e-04 0.707127
FIX 1698 -1.3072246645e-03 -868.7541 -1.3072246645e-03 0.348537
FIX 1699 -3.9613742375e-04 -263.2646 -3.9613742375e-04 0.551588
FIX 1700 -2.0080678619e-03 -1334.5197 -2.0080678619e-03 0.748137
FIX 1701 2.4780060279e-05 16.4683 2.4780060279e-05 0.991448
FIX 1702 -7.3483791842e-05 -48.8358 -7.3483791842e-05 1.020205
FIX 1703 3.5033000842e-04 232.8220 3.5033000842e-04 0.803651
FIX 1704 1.2968398001e-03 861.8525 1.2968398001e-03 1.183246
FIX 1705 -4.2123480841e-04 -279.9438 -4.2123480841e-04 0.869167
FIX 1706 -4.4482782776e-04 -295.6232 -4.4482782776e-04 0.978945
FIX 1707 6.4723008948e-04 430.1355 6.4723008948e-04 0.870418
FIX 1708 4.8455972901e-04 322.0282 4.8455972901e-04 0.787147
FIX 1709 3.0424990130e-03 2021.9810 3.0424990130e-03 0.954189
FIX 1710 -1.2949296119e-03 -860.5830 -1.2949296119e-03 1.069717
FIX 1711 -7.5400166545e-04 -501.0937 -7.5400166545e-04 0.656614
FIX 1712 2.5956498605e-04 172.5014 2.5956498605e-04 0.612603
FIX 1713 -1.1226191883e-03 -746.0691 -1.1226191883e-03 0.722631
FIX 1714 4.0459671269e-04 268.8865 4.0459671269e-04 1.009202
FIX 1715 1.6962239459e-03 1127.2748 1.6962239459e-03 1.166992
FIX 1716 6.8551350432e-04 455.5779 6.8551350432e-04 0.873668
FIX 1717 -2.5847748941e-05 -17.1779 -2.5847748941e-05 0.870418
FIX 1718 -5.0587244867e-04 -336.1922 -5.0587244867e-04 0.803151
FIX 1719 2.7167166815e-04 180.5473 2.7167166815e-04 0.561590
FIX 1720 -2.8484426398e-04 -189.3015 -2.8484426398e-04 0.963691
FIX 1721 1.0270487387e-03 682.5550 1.0270487387e-03 0.826907
FIX 1722 1.5089126633e-03 1002.7917 1.5089126633e-03 1.200000
FIX 1723 4.2155905412e-04 280.1593 4.2155905412e-04 1.073468
FIX 1724 -2.8238848203e-03 -1876.6945 -2.8238848203e-03 0.660865
FIX 1725 -1.0197022446e-03 -677.6727 -1.0197022446e-03 0.737634
FIX 1726 -6.5419458740e-04 -434.7640 -6.5419458740e-04 0.737134
FIX 1727 1.2082492839e-03 802.9771 1.2082492839e-03 0.896174
FIX 1728 -1.1133419197e-03 -739.9037 -1.1133419197e-03 0.920180
FIX 1729 1.1506931027e-03 764.7265 1.1506931027e-03 1.041960
FIX 1730 1.3547365620e-03 900.3295 1.3547365620e-03 0.938685
FIX 1731 -2.3029895134e-04 -153.0518 -2.3029895134e-04 1.032958
FIX 1732 4.5716980619e-04 303.8255 4.5716980619e-04 0.855414
FIX 1733 3.6689826787e-04 243.8329 3.6689826787e-04 0.914179
FIX 1734 -3.6958117940e-04 -245.6159 -3.6958117940e-04 0.618355
FIX 1735 -1.3307839538e-03 -884.4111 -1.3307839538e-03 0.946687
FIX 1736 -3.5681920260e-04 -237.1345 -3.5681920260e-04 0.864916
FIX 1737 3.0991220810e-04 205.9611 3.0991220810e-04 0.866917
FIX 1738 7.1449362382e-04 474.8375 7.1449362382e-04 0.901675
FIX 1739 2.4410220852e-03 1622.2520 2.4410220852e-03 0.932183
FIX 1740 1.9355757030e-04 128.6343 1.9355757030e-04 0.915179
FIX 1741 -1.0119227861e-03 -672.5026 -1.0119227861e-03 0.780645
FIX 1742 -1.9820926689e-03 -1317.2572 -1.9820926689e-03 1.192498
FIX 1743 1.1677725249e-04 77.6077 1.1677725249e-04 0.805651
FIX 1744 -3.9605643043e-04 -263.2108 -3.9605643043e-04 0.926682
FIX 1745 -1.1224590750e-03 -745.9627 -1.1224590750e-03 1.056714
FIX 1746 1.6632036231e-04 110.5330 1.6632036231e-04 0.808152
FIX 1747 4.6702242166e-04 310.3733 4.6702242166e-04 0.858915
FIX 1748 -1.1943745639e-03 -793.7563 -1.1943745639e-03 0.806402
FIX 1749 -5.9890009426e-04 -398.0164 -5.9890009426e-04 0.836909
FIX 1750 5.4512406978e-04 362.2780 5.4512406978e-04 0.904176
FIX 1751 -1.6774989778e-03 -1114.8306 -1.6774989778e-03 0.938435
FIX 1752 1.0502641126e-03 697.9835 1.0502641126e-03 0.692623
FIX 1753 1.2414011857e-03 825.0092 1.2414011857e-03 1.200000
FIX 1754 1.7298388224e-03 1149.6146 1.7298388224e-03 0.900675
FIX 1755 -2.7311422906e-04 -181.5060 -2.7311422906e-04 0.931183
FIX 1756 2.2593385924e-04 150.1509 2.2593385924e-04 0.784646
FIX 1757 4.1998263440e-04 279.1116 4.1998263440e-04 0.920430
FIX 1758 -1.9456691564e-05 -12.9305 -1.9456691564e-05 0.905176
FIX 1759 1.6507349393e-04 109.7044 1.6507349393e-04 1.019955
FIX 1760 1.5466252642e-03 1027.8547 1.5466252642e-03 0.932433
FIX 1761 -6.4979620819e-04 -431.8409 -6.4979620819e-04 0.925431
FIX 1762 -4.8731638546e-04 -323.8602 -4.8731638546e-04 1.200000
FIX 1763 4.6917039227e-04 311.8008 4.6917039227e-04 0.951438
FIX 1764 -1.2804685302e-04 -85.0972 -1.2804685302e-04 0.970443
FIX 1765 1.0280424235e-03 683.2154 1.0280424235e-03 0.765891
FIX 1766 1.5945524132e-03 1059.7060 1.5945524132e-03 0.742886
FIX 1767 3.0009148586e-04 199.4345 3.0009148586e-04 0.741385
FIX 1768 1.0188238257e-03 677.0889 1.0188238257e-03 0.995199
FIX 1769 -1.9712981711e-03 -1310.0834 -1.9712981711e-03 1.046212
FIX 1770 -9.1107587615e-04 -605.4819 -9.1107587615e-04 0.678370
FIX 1771 -6.9193743310e-04 -459.8471 -6.9193743310e-04 0.867417
FIX 1772 9.4698697413e-04 629.3477 9.4698697413e-04 0.813403
FIX 1773 3.5861094090e-04 238.3253 3.5861094090e-04 1.135734
FIX 1774 5.1582227070e-04 342.8046 5.1582227070e-04 0.884421
FIX 1775 -5.7421519748e-04 -381.6114 -5.7421519748e-04 0.743386
FIX 1776 1.7446183690e-04 115.9437 1.7446183690e-04 1.092473
FIX 1777 -1.9050113992e-04 -126.6031 -1.9050113992e-04 0.420805
FIX 1778 7.3852908567e-05 49.0811 7.3852908567e-05 0.874419
FIX 1779 -1.2276584343e-03 -815.8760 -1.2276584343e-03 0.971693
FIX 1780 -2.2178467964e-04 -147.3934 -2.2178467964e-04 0.406302
FIX 1781 -1.8541353210e-03 -1232.2194 -1.8541353210e-03 0.898925
FIX 1782 2.3547094318e-04 156.4890 2.3547094318e-04 1.007952
FIX 1783 1.2352759269e-03 820.9384 1.2352759269e-03 0.875169
FIX 1784 -2.5626775460e-03 -1703.1017 -2.5626775460e-03 0.929932
FIX 1785 -1.1150922647e-04 -74.1067 -1.1150922647e-04 0.974944
FIX 1786 1.5047924482e-03 1000.0535 1.5047924482e-03 1.033708
FIX 1787 -3.4138451604e-05 -22.6877 -3.4138451604e-05 0.905426
FIX 1788 -1.0344576040e-03 -687.4788 -1.0344576040e-03 1.037209
FIX 1789 8.8410051773e-05 58.7555 8.8410051773e-05 1.028707
FIX 1790 5.5126228122e-04 366.3573 5.5126228122e-04 0.973943
FIX 1791 -4.5778739371e-04 -304.2359 -4.5778739371e-04 1.149487
FIX 1792 6.8169865515e-04 453.0426 6.8169865515e-04 0.993948
FIX 1793 1.2014582887e-03 798.4639 1.2014582887e-03 0.864166
FIX 1794 6.5511792611e-04 435.3776 6.5511792611e-04 0.975444
FIX 1795 4.2576943812e-04 282.9574 4.2576943812e-04 1.063966
FIX 1796 1.5847248749e-03 1053.1749 1.5847248749e-03 0.919680
FIX 1797 -1.1319322152e-03 -752.2584 -1.1319322152e-03 1.006202
FIX 1798 4.0087499495e-03 2664.1310 4.0087499495e-03 0.781395
FIX 1799 -1.0140270105e-03 -673.9011 -1.0140270105e-03 0.914179
FIX 1800 -5.6376079266e-04 -374.6636 -5.6376079266e-04 0.761890
FIX 1801 -1.9130136190e-03 -1271.3487 -1.9130136190e-03 0.653363
FIX 1802 -3.5046096333e-04 -232.9090 -3.5046096333e-04 1.067217
FIX 1803 2.2111911454e-04 146.9511 2.2111911454e-04 0.955939
FIX 1804 -1.6976822310e-03 -1128.2440 -1.6976822310e-03 0.963941
FIX 1805 -2.1031414411e-03 -1397.7036 -2.1031414411e-03 0.958940
FIX 1806 5.5336257885e-04 367.7531 5.5336257885e-04 0.992698
FIX 1807 -9.0518017411e-04 -601.5637 -9.0518017411e-04 1.042711
FIX 1808 8.9092772023e-05 59.2092 8.9092772023e-05 1.089472
FIX 1809 -2.7115687228e-04 -180.2052 -2.7115687228e-04 0.907177
FIX 1810 2.4279229012e-04 161.3547 2.4279229012e-04 1.035459
FIX 1811 -1.0724194921e-03 -712.7075 -1.0724194921e-03 0.629857
FIX 1812 2.2622090921e-03 1503.4167 2.2622090921e-03 1.074469
FIX 1813 2.1297535056e-04 141.5389 2.1297535056e-04 0.904926
FIX 1814 -5.9573375938e-04 -395.9121 -5.9573375938e-04 0.692873
FIX 1815 2.4257163017e-04 161.2080 2.4257163017e-04 0.816404
FIX 1816 1.1670516284e-03 775.5980 1.1670516284e-03 0.854914
FIX 1817 -1.0104664332e-03 -671.5348 -1.0104664332e-03 0.735884
FIX 1818 1.1956424450e-03 794.5989 1.1956424450e-03 0.868417
FIX 1819 -1.3124149725e-03 -872.2034 -1.3124149725e-03 1.073218
FIX 1820 2.4184548395e-04 160.7254 2.4184548395e-04 0.988197
FIX 1821 -7.8114970843e-04 -519.1357 -7.8114970843e-04 0.758640
FIX 1822 -5.5960452326e-04 -371.9014 -5.5960452326e-04 0.775144
FIX 1823 1.3950742247e-03 927.1370 1.3950742247e-03 0.985696
FIX 1824 -1.2343801651e-03 -820.3431 -1.2343801651e-03 0.726382
FIX 1825 5.1722103979e-04 343.7342 5.1722103979e-04 1.118730
FIX 1826 1.0965727266e-03 728.7592 1.0965727266e-03 1.200000
FIX 1827 -2.2415427356e-03 -1489.6822 -2.2415427356e-03 1.130483
FIX 1828 -1.0623852713e-03 -706.0389 -1.0623852713e-03 0.725631
FIX 1829 -6.8679075183e-04 -456.4267 -6.8679075183e-04 1.033208
FIX 1830 1.9811350038e-04 131.6621 1.9811350038e-04 0.616854
FIX 1831 -4.0708936971e-04 -270.5430 -4.0708936971e-04 0.979945
FIX 1832 -6.9657628173e-04 -462.9300 -6.9657628173e-04 0.498575
FIX 1833 2.1627770981e-04 143.7336 2.1627770981e-04 0.818405
FIX 1834 -4.8707211109e-04 -323.6979 -4.8707211109e-04 1.041210
FIX 1835 1.4059070377e-03 934.3363 1.4059070377e-03 0.947437
FIX 1836 -8.4396102945e-04 -560.8788 -8.4396102945e-04 0.855664
FIX 1837 5.4926126379e-05 36.5028 5.4926126379e-05 0.833658
FIX 1838 -4.9358486710e-04 -328.0261 -4.9358486710e-04 0.778645
FIX 1839 4.0189542962e-04 267.0913 4.0189542962e-04 0.912178
FIX 1840 7.4670637697e-04 496.2454 7.4670637697e-04 0.806652
FIX 1841 -8.0356179485e-04 -534.0303 -8.0356179485e-04 0.874919
FIX 1842 8.7669457520e-04 582.6328 8.7669457520e-04 1.013453
FIX 1843 -1.1886330500e-03 -789.9406 -1.1886330500e-03 1.076969
FIX 1844 1.7405334001e-03 1156.7219 1.7405334001e-03 0.845161
FIX 1845 -7.4230322580e-05 -49.3319 -7.4230322580e-05 1.021955
FIX 1846 2.9126849470e-04 193.5709 2.9126849470e-04 0.825906
FIX 1847 -2.2031724831e-03 -1464.1822 -2.2031724831e-03 0.840660
FIX 1848 1.4220842141e-03 945.0873 1.4220842141e-03 0.951188
FIX 1849 1.6412158056e-03 1090.7176 1.6412158056e-03 0.844411
FIX 1850 1.0334234676e-03 686.7915 1.0334234676e-03 1.069467
FIX 1851 -1.6539895657e-04 -109.9207 -1.6539895657e-04 0.943686
FIX 1852 4.7284556967e-04 314.2432 4.7284556967e-04 0.766892
FIX 1853 3.7258042002e-03 2476.0912 3.7258042002e-03 0.649362
FIX 1854 -1.2928891211e-03 -859.2270 -1.2928891211e-03 1.094724
FIX 1855 -1.1476636317e-03 -762.7131 -1.1476636317e-03 0.673368
FIX 1856 -1.8238151232e-03 -1212.0692 -1.8238151232e-03 0.980695
FIX 1857 1.2896941475e-03 857.1036 1.2896941475e-03 1.016454
FIX 1858 1.6076250361e-03 1068.3938 1.6076250361e-03 0.888422
FIX 1859 1.1379468439e-03 756.2556 1.1379468439e-03 0.869417
FIX 1860 1.5922994445e-03 1058.2088 1.5922994445e-03 1.008702
FIX 1861 1.3132756387e-03 872.7754 1.3132756387e-03 0.862166
FIX 1862 1.1752121811e-03 781.0213 1.1752121811e-03 0.845911
FIX 1863 -3.0430564010e-04 -202.2351 -3.0430564010e-04 1.035459
FIX 1864 3.1304812192e-03 2080.4521 3.1304812192e-03 0.792648
FIX 1865 -1.1598391686e-03 -770.8048 -1.1598391686e-03 0.824906
FIX 1866 -2.8872350444e-04 -191.8796 -2.8872350444e-04 0.802651
FIX 1867 -1.3236228129e-03 -879.6519 -1.3236228129e-03 0.941435
FIX 1868 5.0155528965e-05 33.3323 5.0155528965e-05 0.872918
FIX 1869 1.1899736718e-03 790.8315 1.1899736718e-03 0.900675
FIX 1870 -7.4757300412e-04 -496.8213 -7.4757300412e-04 0.957439
FIX 1871 2.3320983034e-03 1549.8636 2.3320983034e-03 0.803151
FIX 1872 -5.1753873377e-04 -343.9454 -5.1753873377e-04 0.908677
FIX 1873 -6.0266716133e-04 -400.5199 -6.0266716133e-04 1.070968
FIX 1874 9.4505231429e-04 628.0619 9.4505231429e-04 1.053963
FIX 1875 -2.0387206081e-03 -1354.8909 -2.0387206081e-03 0.914429
FIX 1876 1.5194767808e-03 1009.8124 1.5194767808e-03 0.826157
FIX 1877 3.2393612670e-04 215.2811 3.2393612670e-04 1.050213
FIX 1878 -6.4763856066e-04 -430.4070 -6.4763856066e-04 0.867917
FIX 1879 1.5960121566e-04 106.0676 1.5960121566e-04 0.814904
FIX 1880 5.3617780467e-05 35.6333 5.3617780467e-05 0.800900
FIX 1881 -5.9292372923e-04 -394.0447 -5.9292372923e-04 0.905426
FIX 1882 -6.5585037222e-04 -435.8644 -6.5585037222e-04 0.871918
FIX 1883 6.1221035790e-04 406.8621 6.1221035790e-04 0.848412
FIX 1884 7.2981738481e-04 485.0213 7.2981738481e-04 0.878920
FIX 1885 1.2667867589e-04 84.1880 1.2667867589e-04 1.023456
FIX 1886 -9.5472969636e-04 -634.4933 -9.5472969636e-04 0.966442
FIX 1887 -3.2991056182e-04 -219.2516 -3.2991056182e-04 1.049212
FIX 1888 3.7316134915e-04 247.9952 3.7316134915e-04 1.061965
FIX 1889 -2.0339363816e-04 -135.1711 -2.0339363816e-04 0.927932
FIX 1890 5.7669188665e-04 383.2573 5.7669188665e-04 0.838160
FIX 1891 -1.1364679206e-03 -755.2727 -1.1364679206e-03 0.673618
FIX 1892 -2.4570161615e-04 -163.2881 -2.4570161615e-04 0.802151
FIX 1893 4.1957193194e-04 278.8387 4.1957193194e-04 0.790148
FIX 1894 1.6699629693e-03 1109.8223 1.6699629693e-03 0.863916
FIX 1895 -1.5880890015e-03 -1055.4106 -1.5880890015e-03 1.105726
FIX 1896 9.5348001359e-04 633.6628 9.5348001359e-04 0.926932
FIX 1897 -1.0814796916e-03 -718.7287 -1.0814796916e-03 1.065216
FIX 1898 5.9875033939e-04 397.9169 5.9875033939e-04 0.833658
FIX 1899 9.0347925861e-04 600.4333 9.0347925861e-04 1.176494
FIX 1900 -1.9257455000e-03 -1279.8100 -1.9257455000e-03 1.001200
FIX 1901 -5.1840772049e-04 -344.5229 -5.1840772049e-04 1.075719
FIX 1902 -2.7473080584e-04 -182.5803 -2.7473080584e-04 0.886422
FIX 1903 1.2690662472e-03 843.3948 1.2690662472e-03 1.173243
FIX 1904 -8.3786634493e-05 -55.6828 -8.3786634493e-05 0.974194
FIX 1905 -8.0001110219e-04 -531.6706 -8.0001110219e-04 0.902176
FIX 1906 -8.1112244482e-04 -539.0549 -8.1112244482e-04 1.036709
FIX 1907 1.5868520976e-03 1054.5886 1.5868520976e-03 0.849662
FIX 1908 -1.8948743300e-03 -1259.2937 -1.8948743300e-03 1.031458
FIX 1909 -1.8267018548e-03 -1213.9877 -1.8267018548e-03 0.945686
FIX 1910 3.6930494544e-05 24.5432 3.6930494544e-05 0.909177
FIX 1911 3.7425527594e-04 248.7222 3.7425527594e-04 0.834659
FIX 1912 -8.4782175693e-04 -563.4445 -8.4782175693e-04 0.942186
FIX 1913 1.2789275832e-03 849.9484 1.2789275832e-03 0.842161
FIX 1914 -1.8355156866e-04 -121.9845 -1.8355156866e-04 0.559590
FIX 1915 6.2341189544e-04 414.3065 6.2341189544e-04 0.910178
FIX 1916 6.4215077648e-04 426.7599 6.4215077648e-04 0.815154
FIX 1917 1.4852554224e-03 987.0696 1.4852554224e-03 0.816654
FIX 1918 1.3916539841e-03 924.8640 1.3916539841e-03 0.728632
FIX 1919 8.0566151205e-04 535.4257 8.0566151205e-04 0.874169
FIX 1920 -1.5665243149e-03 -1041.0792 -1.5665243149e-03 0.793148
FIX 1921 3.9891669384e-05 26.5112 3.9891669384e-05 0.813653
FIX 1922 -1.2404231591e-03 -824.3592 -1.2404231591e-03 0.843161
FIX 1923 1.4085578480e-03 936.0980 1.4085578480e-03 0.844911
FIX 1924 -1.1889714182e-03 -790.1654 -1.1889714182e-03 0.983696
FIX 1925 -1.7872026943e-04 -118.7737 -1.7872026943e-04 0.788647
FIX 1926 2.9843711257e-04 198.3350 2.9843711257e-04 1.056464
FIX 1927 2.3933536010e-04 159.0573 2.3933536010e-04 1.013703
FIX 1928 -5.0706780899e-04 -336.9866 -5.0706780899e-04 1.175744
FIX 1929 -3.2179509061e-04 -213.8583 -3.2179509061e-04 0.806402
FIX 1930 3.1225196714e-04 207.5161 3.1225196714e-04 0.987447
FIX 1931 1.2101279129e-03 804.2256 1.2101279129e-03 1.137234
FIX 1932 -7.4268556589e-04 -493.5732 -7.4268556589e-04 0.838660
FIX 1933 -4.2966473172e-04 -285.5462 -4.2966473172e-04 0.862166
FIX 1934 9.3615976994e-06 6.2215 9.3615976994e-06 1.098225
FIX 1935 5.5025039750e-04 365.6849 5.5025039750e-04 0.861915
FIX 1936 -1.2864121286e-03 -854.9225 -1.2864121286e-03 0.961190
FIX 1937 -1.7819989195e-04 -118.4279 -1.7819989195e-04 0.838910
FIX 1938 3.3433440468e-04 222.1916 3.3433440468e-04 1.156239
FIX 1939 9.2945131859e-04 617.6938 9.2945131859e-04 0.952188
FIX 1940 -9.7079075411e-04 -645.1671 -9.7079075411e-04 0.754139
FIX 1941 1.4100221347e-03 937.0711 1.4100221347e-03 1.013453
FIX 1942 1.4668167885e-03 974.8156 1.4668167885e-03 0.924931
FIX 1943 9.9726540395e-04 662.7616 9.9726540395e-04 0.988697
FIX 1944 -6.4535117550e-04 -428.8868 -6.4535117550e-04 0.644361
FIX 1945 8.1045127195e-04 538.6089 8.1045127195e-04 0.980945
FIX 1946 1.3680172154e-03 909.1555 1.3680172154e-03 0.935184
FIX 1947 -7.1393005663e-04 -474.4629 -7.1393005663e-04 0.819405
FIX 1948 6.2548034955e-04 415.6811 6.2548034955e-04 0.705126
FIX 1949 -2.5159873215e-04 -167.2072 -2.5159873215e-04 1.112978
FIX 1950 1.1513908694e-03 765.1902 1.1513908694e-03 1.057964
FIX 1951 -2.7135327191e-05 -18.0336 -2.7135327191e-05 0.804651
FIX 1952 -1.8072044377e-03 -1201.0301 -1.8072044377e-03 1.010203
FIX 1953 4.6223469775e-04 307.1915 4.6223469775e-04 0.972693
FIX 1954 5.1159484732e-04 339.9952 5.1159484732e-04 1.032708
FIX 1955 -1.6865170083e-03 -1120.8238 -1.6865170083e-03 0.842911
FIX 1956 -8.7494684585e-04 -581.4713 -8.7494684585e-04 0.747387
FIX 1957 1.2677314338e-04 84.2508 1.2677314338e-04 0.994449
FIX 1958 -1.1341740446e-03 -753.7483 -1.1341740446e-03 1.037459
FIX 1959 5.4550599907e-04 362.5318 5.4550599907e-04 0.758640
FIX 1960 2.2422466343e-03 1490.1500 2.2422466343e-03 0.786147
FIX 1961 -1.2014797364e-04 -79.8478 -1.2014797364e-04 0.827657
FIX 1962 -6.5611203861e-04 -436.0383 -6.5611203861e-04 0.534084
FIX 1963 5.5263765861e-04 367.2714 5.5263765861e-04 0.918430
FIX 1964 5.3047156987e-04 352.5403 5.3047156987e-04 0.872668
FIX 1965 -4.3627364223e-05 -28.9938 -4.3627364223e-05 0.790898
FIX 1966 1.5932230563e-04 105.8823 1.5932230563e-04 0.865666
FIX 1967 -5.6243465349e-04 -373.7823 -5.6243465349e-04 0.850413
FIX 1968 1.7080612689e-03 1135.1417 1.7080612689e-03 0.737634
FIX 1969 8.3671437534e-04 556.0628 8.3671437534e-04 0.890423
FIX 1970 1.2766474254e-03 848.4331 1.2766474254e-03 0.868167
FIX 1971 -2.2959009509e-03 -1525.8076 -2.2959009509e-03 0.919680
FIX 1972 2.2929359646e-03 1523.8371 2.2929359646e-03 1.064716
FIX 1973 9.7584102071e-04 648.5234 9.7584102071e-04 0.978695
FIX 1974 -2.9288416200e-04 -194.6447 -2.9288416200e-04 0.890673
FIX 1975 9.9236568251e-05 65.9505 9.9236568251e-05 0.778145
FIX 1976 1.6498615814e-03 1096.4634 1.6498615814e-03 0.774144
FIX 1977 -6.9703122199e-05 -46.3232 -6.9703122199e-05 0.866167
FIX 1978 -1.4940273145e-04 -99.2899 -1.4940273145e-04 1.054214
FIX 1979 9.8726720547e-04 656.1171 9.8726720547e-04 1.080470
FIX 1980 1.7715539178e-03 1177.3375 1.7715539178e-03 1.052213
FIX 1981 -1.1941507620e-04 -79.3608 -1.1941507620e-04 0.865416
FIX 1982 -2.3492856209e-03 -1561.2859 -2.3492856209e-03 0.969442
FIX 1983 -6.1539879209e-04 -408.9811 -6.1539879209e-04 0.674119
FIX 1984 -1.3921489061e-03 -925.1929 -1.3921489061e-03 0.703126
FIX 1985 -7.1289110407e-08 -0.0474 -7.1289110407e-08 0.838910
FIX 1986 -6.3486937964e-04 -421.9209 -6.3486937964e-04 0.775394
FIX 1987 -4.4632657465e-04 -296.6193 -4.4632657465e-04 0.927182
FIX 1988 -1.3366147052e-03 -888.2861 -1.3366147052e-03 0.819155
FIX 1989 -2.8585337389e-04 -189.9721 -2.8585337389e-04 1.200000
FIX 1990 2.5522918019e-04 169.6200 2.5522918019e-04 0.667617
FIX 1991 4.5326759716e-04 301.2321 4.5326759716e-04 0.269767
FIX 1992 -2.6539301599e-04 -176.3746 -2.6539301599e-04 1.000950
FIX 1993 1.6688371279e-05 11.0907 1.6688371279e-05 0.806152
FIX 1994 6.5316399434e-04 434.0791 6.5316399434e-04 1.116979
FIX 1995 -6.3896307342e-04 -424.6414 -6.3896307342e-04 0.743136
FIX 1996 -6.2710642544e-04 -416.7618 -6.2710642544e-04 1.008202
FIX 1997 4.7018722756e-04 312.4766 4.7018722756e-04 0.911178
FIX 1998 -1.0629327242e-03 -706.4028 -1.0629327242e-03 1.042461
FIX 1999 -8.3787540745e-04 -556.8344 -8.3787540745e-04 0.745636
FIX 2000 -1.6475752439e-04 -109.4944 -1.6475752439e-04 0.892173
FIM_FAMILIA FIX n=2000 mu_diferente_entre_caminhos=0 t=207.7s
Tempo total: 207.7s

## research/tarefas/T-255/outbox/tabelas/out_nulo_8.txt

GT pi(100000000)=5761455
APV2 tempo_s=342.4 nonzero=2880514 hasse_violacoes(+1e6 se p=2mod3 nao nulo)=0 zeros_em_p=1mod3=3
ZEROS_P1MOD3 primeiros: 7 13 181
V gravado em cache C:\Users\guilh\AppData\Local\Temp\t255\cache8.bin
E[a_p^2/p] sobre todos os primos = 0.999666 ; sigma_pred(mu) = sqrt(E/pi) = 4.165445e-04
SEED0 0.00013127 756.28 0.8054
COLUNAS LEG: seed mu S2 theta_lin
LEG 1 -0.00013454 -775.16 0.8634
LEG 2 0.00084574 4872.68 0.9034
LEG 3 0.00037610 2166.89 0.7366
LEG 4 0.00008935 514.77 1.0207
LEG 5 -0.00027884 -1606.52 0.9474
LEG 6 -0.00019264 -1109.91 0.9349
LEG 7 0.00063894 3681.21 0.8119
LEG 8 0.00016151 930.54 0.9457
LEG 9 0.00048184 2776.07 0.9089
LEG 10 -0.00002955 -170.27 0.8897
LEG 11 0.00011633 670.21 0.8714
LEG 12 -0.00025480 -1468.01 1.0145
LEG 13 0.00058751 3384.91 0.9599
LEG 14 0.00049299 2840.32 0.9847
LEG 15 0.00065350 3765.10 0.9782
LEG 16 0.00003897 224.53 1.0165
LEG 17 0.00000400 23.05 0.8449
LEG 18 0.00024140 1390.84 0.8984
LEG 19 0.00036462 2100.75 0.9054
LEG 20 0.00021354 1230.29 0.9789
LEG 21 -0.00068993 -3974.99 0.8447
LEG 22 0.00032564 1876.16 0.9374
LEG 23 0.00065289 3761.60 0.9344
LEG 24 0.00001060 61.05 1.0040
LEG 25 0.00032503 1872.62 0.7846
LEG 26 0.00048679 2804.64 0.9769
LEG 27 0.00083387 4804.32 0.9407
LEG 28 -0.00004980 -286.91 0.8844
LEG 29 0.00047515 2737.53 1.0217
LEG 30 0.00000029 1.68 0.8917
LEG 31 0.00026397 1520.84 0.8184
LEG 32 0.00068601 3952.44 0.8832
LEG 33 -0.00021070 -1213.94 0.8627
LEG 34 0.00049411 2846.80 0.9254
LEG 35 -0.00008221 -473.67 0.9584
LEG 36 0.00012305 708.94 0.9202
LEG 37 0.00027916 1608.38 0.9674
LEG 38 -0.00002676 -154.15 0.8759
LEG 39 0.00050194 2891.91 1.0547
LEG 40 0.00110128 6344.99 0.8419
FIM_FAMILIA LEG n=40 t=347.4s
COLUNAS FIX: seed mu_replica S2_replica mu_amostras theta_lin
FIX 1 5.4177499993e-04 3121.4123 5.4177499993e-04 0.924681
FIX 2 1.7221235149e-04 992.1937 1.7221235149e-04 1.017704
FIX 3 5.9030919246e-04 3401.0398 5.9030919246e-04 1.026457
FIX 4 -1.9306945461e-04 -1112.3610 -1.9306945461e-04 0.660115
FIX 5 1.3112226601e-04 755.4550 1.3112226601e-04 0.907427
FIX 6 -1.1242298541e-03 -6477.1997 -1.1242298541e-03 0.940185
FIX 7 2.8803451520e-04 1659.4979 2.8803451520e-04 0.874419
FIX 8 4.1716722106e-04 2403.4902 4.1716722106e-04 0.783146
FIX 9 -7.5852839897e-06 -43.7023 -7.5852839897e-06 0.875169
FIX 10 -4.9887186784e-04 -2874.2278 -4.9887186784e-04 0.993448
FIX 11 -3.9923437866e-04 -2300.1709 -3.9923437866e-04 0.760140
FIX 12 -8.6887104845e-07 -5.0060 -8.6887104845e-07 0.936934
FIX 13 2.0441254383e-04 1177.7137 2.0441254383e-04 0.847162
FIX 14 -2.1547847516e-04 -1241.4695 -2.1547847516e-04 0.995199
FIX 15 2.5062691088e-04 1443.9757 2.5062691088e-04 0.917679
FIX 16 3.2850638091e-04 1892.6747 3.2850638091e-04 0.878420
FIX 17 -2.6830502405e-04 -1545.8273 -2.6830502405e-04 0.928932
FIX 18 1.6097073688e-04 927.4257 1.6097073688e-04 0.980445
FIX 19 3.0072454882e-04 1732.6110 3.0072454882e-04 0.944436
FIX 20 -1.1846375664e-03 -6825.2360 -1.1846375664e-03 0.915179
FIX 21 3.9365110485e-04 2268.0031 3.9365110485e-04 0.854664
FIX 22 1.9067647893e-05 109.8574 1.9067647893e-05 0.958690
FIX 23 2.7916860563e-04 1608.4174 2.7916860563e-04 0.676619
FIX 24 -1.3374243940e-04 -770.5510 -1.3374243940e-04 0.885671
FIX 25 3.3367674443e-05 192.2464 3.3367674443e-05 0.899175
FIX 26 -3.6965490115e-04 -2129.7501 -3.6965490115e-04 0.770893
FIX 27 5.3855996052e-04 3102.8890 5.3855996052e-04 0.982196
FIX 28 -5.0706369086e-04 -2921.4246 -5.0706369086e-04 0.875919
FIX 29 -2.5915992746e-05 -149.3138 -2.5915992746e-05 0.891673
FIX 30 4.6623611818e-04 2686.1984 4.6623611818e-04 0.894424
FIX 31 -1.2973163524e-04 -747.4430 -1.2973163524e-04 0.922931
FIX 32 -3.8728211316e-05 -223.1308 -3.8728211316e-05 0.999450
FIX 33 -6.2814175279e-04 -3619.0104 -6.2814175279e-04 0.890173
FIX 34 5.0136046151e-04 2888.5657 5.0136046151e-04 0.781895
FIX 35 -2.2908564537e-04 -1319.8666 -2.2908564537e-04 0.792148
FIX 36 6.2898321908e-04 3623.8585 6.2898321908e-04 0.921680
FIX 37 3.3665086892e-04 1939.5988 3.3665086892e-04 0.924681
FIX 38 -1.9924658043e-04 -1147.9502 -1.9924658043e-04 0.983446
FIX 39 -3.5801311025e-04 -2062.6764 -3.5801311025e-04 0.886922
FIX 40 2.7188579824e-04 1566.4578 2.7188579824e-04 0.989947
FIX 41 -5.0789659987e-04 -2926.2234 -5.0789659987e-04 1.004951
FIX 42 2.8199843417e-04 1624.7213 2.8199843417e-04 1.067467
FIX 43 -4.8306702111e-04 -2783.1689 -4.8306702111e-04 0.903426
FIX 44 -1.0175426834e-04 -586.2526 -1.0175426834e-04 0.883671
FIX 45 2.2214823489e-04 1279.8971 2.2214823489e-04 0.924431
FIX 46 1.1786639503e-04 679.0819 1.1786639503e-04 1.011953
FIX 47 -1.1966085739e-04 -689.4206 -1.1966085739e-04 0.928432
FIX 48 -1.8776779536e-04 -1081.8157 -1.8776779536e-04 1.009202
FIX 49 1.7485737875e-04 1007.4329 1.7485737875e-04 0.862666
FIX 50 -2.4398784475e-04 -1405.7250 -2.4398784475e-04 0.979445
FIX 51 -9.1570291641e-05 -527.5781 -9.1570291641e-05 0.880920
FIX 52 -4.1169999933e-04 -2371.9910 -4.1169999933e-04 1.195499
FIX 53 1.9204671605e-04 1106.4685 1.9204671605e-04 0.795399
FIX 54 1.3043834890e-06 7.5151 1.3043834890e-06 0.897174
FIX 55 -1.9425298985e-04 -1119.1799 -1.9425298985e-04 0.895924
FIX 56 1.3235346843e-04 762.5486 1.3235346843e-04 0.920930
FIX 57 1.2029022443e-03 6930.4671 1.2029022443e-03 0.868917
FIX 58 1.1373299002e-04 655.2675 1.1373299002e-04 0.991948
FIX 59 -6.1039097502e-04 -3516.7401 -6.1039097502e-04 0.989697
FIX 60 7.8268235861e-06 45.0939 7.8268235861e-06 0.798400
FIX 61 -1.9174646819e-04 -1104.7386 -1.9174646819e-04 0.987447
FIX 62 -1.0176801233e-04 -586.3318 -1.0176801233e-04 1.114729
FIX 63 2.3714051210e-04 1366.2744 2.3714051210e-04 0.924181
FIX 64 -7.3600958019e-05 -424.0486 -7.3600958019e-05 0.896924
FIX 65 2.4721648442e-04 1424.3267 2.4721648442e-04 0.928932
FIX 66 -1.5790544483e-04 -909.7651 -1.5790544483e-04 0.811653
FIX 67 4.4226590933e-05 254.8095 4.4226590933e-05 0.836659
FIX 68 -3.7815107536e-04 -2178.7004 -3.7815107536e-04 0.806652
FIX 69 1.5932801982e-04 917.9612 1.5932801982e-04 0.945436
FIX 70 -3.3924146041e-04 -1954.5244 -3.3924146041e-04 1.037209
FIX 71 -1.1452562311e-04 -659.8342 -1.1452562311e-04 0.934934
FIX 72 9.4621728812e-05 545.1588 9.4621728812e-05 0.985696
FIX 73 -1.1221066407e-04 -646.4967 -1.1221066407e-04 0.992698
FIX 74 1.1203015599e-04 645.4567 1.1203015599e-04 0.985946
FIX 75 -2.2476585134e-04 -1294.9783 -2.2476585134e-04 1.062466
FIX 76 -3.9491343116e-04 -2275.2760 -3.9491343116e-04 1.106727
FIX 77 3.7352019322e-04 2152.0198 3.7352019322e-04 0.894924
FIX 78 -1.7163927034e-04 -988.8919 -1.7163927034e-04 0.962191
FIX 79 7.5151997677e-04 4329.8485 7.5151997677e-04 0.857664
FIX 80 3.8509103731e-04 2218.6847 3.8509103731e-04 1.012203
FIX 81 -3.1912361954e-04 -1838.6164 -3.1912361954e-04 0.937684
FIX 82 -6.7551912527e-05 -389.1973 -6.7551912527e-05 0.999700
FIX 83 2.5336034978e-04 1459.7243 2.5336034978e-04 0.785146
FIX 84 -1.5531426578e-04 -894.8362 -1.5531426578e-04 0.936684
FIX 85 1.7357024331e-04 1000.0171 1.7357024331e-04 0.993948
FIX 86 -3.9838830448e-04 -2295.2963 -3.9838830448e-04 0.723131
FIX 87 -4.7009751053e-04 -2708.4457 -4.7009751053e-04 0.912678
FIX 88 2.1442963886e-04 1235.4267 2.1442963886e-04 0.816904
FIX 89 4.0580299743e-04 2338.0157 4.0580299743e-04 0.735634
FIX 90 1.3216560556e-04 761.4662 1.3216560556e-04 0.914179
FIX 91 8.3361944704e-04 4802.8609 8.3361944704e-04 0.963691
FIX 92 -1.8491614103e-04 -1065.3860 -1.8491614103e-04 0.889672
FIX 93 2.7876480631e-04 1606.0909 2.7876480631e-04 0.781145
FIX 94 -4.5351107142e-04 -2612.8836 -4.5351107142e-04 1.017704
FIX 95 2.1732898652e-04 1252.1312 2.1732898652e-04 0.913678
FIX 96 -1.6363791065e-05 -94.2792 -1.6363791065e-05 1.001700
FIX 97 3.6052107424e-04 2077.1259 3.6052107424e-04 1.057964
FIX 98 -2.1037010464e-04 -1212.0379 -2.1037010464e-04 0.927932
FIX 99 9.1501974449e-05 527.1845 9.1501974449e-05 0.884671
FIX 100 -2.1270983893e-05 -122.5518 -2.1270983893e-05 0.830408
FIX 101 1.2293066488e-05 70.8259 1.2293066488e-05 0.939185
FIX 102 -3.1251317294e-04 -1800.5306 -3.1251317294e-04 0.881920
FIX 103 3.3395936630e-04 1924.0919 3.3395936630e-04 1.080470
FIX 104 -2.3717269427e-04 -1366.4598 -2.3717269427e-04 0.937684
FIX 105 -4.9879601937e-04 -2873.7908 -4.9879601937e-04 0.928682
FIX 106 -3.2271591095e-04 -1859.3132 -3.2271591095e-04 0.927932
FIX 107 7.3961611062e-04 4261.2649 7.3961611062e-04 0.905176
FIX 108 7.7295070159e-04 4453.3207 7.7295070159e-04 0.982446
FIX 109 -2.9455745191e-04 -1697.0795 -2.9455745191e-04 0.921430
FIX 110 1.1593122343e-05 66.7933 1.1593122343e-05 1.055464
FIX 111 2.4281419310e-04 1398.9630 2.4281419310e-04 1.088722
FIX 112 -4.5658738104e-04 -2630.6076 -4.5658738104e-04 1.075969
FIX 113 6.7994817925e-04 3917.4908 6.7994817925e-04 0.879920
FIX 114 -3.3515881418e-04 -1931.0024 -3.3515881418e-04 0.882671
FIX 115 9.7277991712e-05 560.4628 9.7277991712e-05 0.948687
FIX 116 7.4638904209e-04 4300.2869 7.4638904209e-04 1.001700
FIX 117 -3.1419591660e-05 -181.0226 -3.1419591660e-05 0.852913
FIX 118 4.0969698084e-04 2360.4507 4.0969698084e-04 0.715629
FIX 119 -1.3437068223e-04 -774.1706 -1.3437068223e-04 0.925931
FIX 120 -4.9460423464e-04 -2849.6400 -4.9460423464e-04 0.715129
FIX 121 3.4223284870e-04 1971.7592 3.4223284870e-04 0.890173
FIX 122 -9.4471454877e-05 -544.2930 -9.4471454877e-05 0.930683
FIX 123 5.3300202549e-05 307.0867 5.3300202549e-05 0.934934
FIX 124 -1.6120439799e-04 -928.7719 -1.6120439799e-04 0.932683
FIX 125 -1.5890911838e-04 -915.5477 -1.5890911838e-04 0.866417
FIX 126 7.8892952695e-05 454.5382 7.8892952695e-05 0.987447
FIX 127 -1.8633588363e-04 -1073.5658 -1.8633588363e-04 1.121480
FIX 128 -8.0253099258e-05 -462.3746 -8.0253099258e-05 1.023456
FIX 129 -1.1570914238e-04 -666.6530 -1.1570914238e-04 0.837159
FIX 130 -2.5217693837e-04 -1452.9061 -2.5217693837e-04 0.996949
FIX 131 -4.4156617542e-04 -2544.0636 -4.4156617542e-04 0.916429
FIX 132 3.9899219885e-04 2298.7756 3.9899219885e-04 0.723631
FIX 133 -4.2244809343e-04 -2433.9157 -4.2244809343e-04 0.861665
FIX 134 -2.3774025460e-04 -1369.7298 -2.3774025460e-04 1.060215
FIX 135 -5.2232890347e-04 -3009.3745 -5.2232890347e-04 0.820655
FIX 136 4.5118345126e-05 259.9473 4.5118345126e-05 1.005201
FIX 137 -1.1145439031e-03 -6421.3945 -1.1145439031e-03 0.918430
FIX 138 -4.0974909708e-04 -2360.7510 -4.0974909708e-04 1.055214
FIX 139 -4.2602292786e-04 -2454.5119 -4.2602292786e-04 0.866667
FIX 140 4.6277876544e-05 266.6279 4.6277876544e-05 0.925681
FIX 141 6.0956484180e-04 3511.9804 6.0956484180e-04 0.865666
FIX 142 -6.2692724966e-04 -3612.0131 -6.2692724966e-04 0.868417
FIX 143 -3.2215274472e-04 -1856.0685 -3.2215274472e-04 0.788397
FIX 144 -8.7892279907e-04 -5063.8742 -8.7892279907e-04 0.860915
FIX 145 -4.9295727111e-04 -2840.1511 -4.9295727111e-04 0.595349
FIX 146 -1.5055834281e-04 -867.4351 -1.5055834281e-04 1.071218
FIX 147 -7.2029929265e-05 -414.9972 -7.2029929265e-05 1.091973
FIX 148 5.6848406784e-04 3275.2954 5.6848406784e-04 1.026207
FIX 149 4.3193385509e-05 248.8567 4.3193385509e-05 0.918680
FIX 150 -1.2743079861e-03 -7341.8681 -1.2743079861e-03 0.887922
FIX 151 5.2368597147e-04 3017.1932 5.2368597147e-04 0.819905
FIX 152 -8.2090748051e-05 -472.9622 -8.2090748051e-05 0.853913
FIX 153 -5.1602952031e-04 -2973.0809 -5.1602952031e-04 0.980195
FIX 154 3.1359984685e-04 1806.7914 3.1359984685e-04 0.996949
FIX 155 -7.3407210647e-04 -4229.3234 -7.3407210647e-04 1.025456
FIX 156 6.5837504107e-05 379.3198 6.5837504107e-05 0.718380
FIX 157 -1.9142461904e-05 -110.2884 -1.9142461904e-05 0.810403
FIX 158 7.5743070050e-04 4363.9029 7.5743070050e-04 1.007702
FIX 159 2.6961143243e-04 1553.3541 2.6961143243e-04 1.028207
FIX 160 -2.2823756660e-04 -1314.9805 -2.2823756660e-04 1.004201
FIX 161 -4.2453222116e-04 -2445.9233 -4.2453222116e-04 0.912678
FIX 162 -2.0276364609e-04 -1168.2136 -2.0276364609e-04 0.861915
FIX 163 1.1526662963e-04 664.1035 1.1526662963e-04 0.944436
FIX 164 2.3100379985e-05 133.0918 2.3100379985e-05 0.975694
FIX 165 -1.4739686581e-04 -849.2204 -1.4739686581e-04 0.971943
FIX 166 7.2378672937e-07 4.1701 7.2378672937e-07 0.735384
FIX 167 -5.4674502442e-04 -3150.0469 -5.4674502442e-04 0.896674
FIX 168 -5.2414890913e-04 -3019.8604 -5.2414890913e-04 0.854664
FIX 169 -9.1896657981e-05 -529.4585 -9.1896657981e-05 0.888172
FIX 170 4.8443883433e-04 2791.0725 4.8443883433e-04 1.026457
FIX 171 6.8555316948e-05 394.9784 6.8555316948e-05 0.981195
FIX 172 2.2208122304e-04 1279.5110 2.2208122304e-04 0.841660
FIX 173 -4.0980705624e-04 -2361.0849 -4.0980705624e-04 1.005451
FIX 174 -6.0473525465e-04 -3484.1550 -6.0473525465e-04 1.105476
FIX 175 -2.6926362530e-04 -1551.3503 -2.6926362530e-04 0.924681
FIX 176 4.1748666404e-04 2405.3306 4.1748666404e-04 0.856914
FIX 177 3.7302900351e-05 214.9190 3.7302900351e-05 0.917929
FIX 178 -1.5293885396e-04 -881.1503 -1.5293885396e-04 0.903176
FIX 179 -3.4271487638e-04 -1974.5363 -3.4271487638e-04 0.933433
FIX 180 -7.8192251924e-04 -4505.0114 -7.8192251924e-04 0.867417
FIX 181 2.6341758721e-04 1517.6686 2.6341758721e-04 0.976694
FIX 182 -2.1516372786e-04 -1239.6561 -2.1516372786e-04 0.816404
FIX 183 1.2316098261e-04 709.5865 1.2316098261e-04 0.926932
FIX 184 -6.5458844454e-04 -3771.3819 -6.5458844454e-04 0.885921
FIX 185 -3.9275057195e-04 -2262.8147 -3.9275057195e-04 0.718630
FIX 186 -2.4989796576e-04 -1439.7759 -2.4989796576e-04 0.881420
FIX 187 4.6498775860e-04 2679.0060 4.6498775860e-04 0.899175
FIX 188 -2.9559543293e-04 -1703.0598 -2.9559543293e-04 1.017704
FIX 189 1.5795517499e-04 910.0516 1.5795517499e-04 0.932933
FIX 190 6.1255828479e-04 3529.2270 6.1255828479e-04 0.958690
FIX 191 4.3326712191e-04 2496.2490 4.3326712191e-04 0.908427
FIX 192 9.4919970806e-04 5468.7714 9.4919970806e-04 1.096974
FIX 193 4.6419371256e-05 267.4431 4.6419371256e-05 0.801650
FIX 194 -6.2832758905e-04 -3620.0811 -6.2832758905e-04 0.975944
FIX 195 5.8153145407e-04 3350.4673 5.8153145407e-04 1.053463
FIX 196 3.7365426869e-04 2152.7923 3.7365426869e-04 0.815154
FIX 197 -3.6287801587e-04 -2090.7054 -3.6287801587e-04 0.920430
FIX 198 -3.8726016944e-04 -2231.1820 -3.8726016944e-04 0.951688
FIX 199 -5.3899142039e-04 -3105.3748 -5.3899142039e-04 0.906677
FIX 200 -4.7121851611e-04 -2714.9043 -4.7121851611e-04 0.975194
FIX 201 -2.1323667196e-04 -1228.5535 -2.1323667196e-04 0.920930
FIX 202 -5.0693407804e-04 -2920.6779 -5.0693407804e-04 0.832158
FIX 203 -5.6268225690e-05 -324.1869 -5.6268225690e-05 0.950688
FIX 204 -1.9876107349e-04 -1145.1530 -1.9876107349e-04 0.762891
FIX 205 3.2676639534e-05 188.2650 3.2676639534e-05 0.762641
FIX 206 -1.3996797033e-05 -80.6419 -1.3996797033e-05 1.007702
FIX 207 -2.9807352256e-05 -171.7337 -2.9807352256e-05 1.024956
FIX 208 7.4080253868e-04 4268.1005 7.4080253868e-04 0.870918
FIX 209 2.1447938525e-04 1235.7133 2.1447938525e-04 0.905426
FIX 210 1.6731501980e-04 963.9780 1.6731501980e-04 1.016954
FIX 211 -2.9716121932e-04 -1712.0810 -2.9716121932e-04 0.959440
FIX 212 6.3141396667e-04 3637.8632 6.3141396667e-04 0.931183
FIX 213 -4.1165395970e-04 -2371.7258 -4.1165395970e-04 1.004701
FIX 214 -6.5035106700e-04 -3746.9684 -6.5035106700e-04 0.992948
FIX 215 -2.1271944674e-04 -1225.5735 -2.1271944674e-04 0.948437
FIX 216 1.3686071123e-04 788.5168 1.3686071123e-04 0.956189
FIX 217 3.8047538242e-04 2192.0918 3.8047538242e-04 0.846412
FIX 218 4.6825239453e-04 2697.8151 4.6825239453e-04 0.815404
FIX 219 -1.3358851395e-04 -769.6642 -1.3358851395e-04 0.996699
FIX 220 -6.7716595647e-05 -390.1461 -6.7716595647e-05 0.891923
FIX 221 1.3920650272e-04 802.0320 1.3920650272e-04 0.842161
FIX 222 -1.0206118632e-03 -5880.2093 -1.0206118632e-03 1.003701
FIX 223 4.8678382932e-04 2804.5831 4.8678382932e-04 0.988197
FIX 224 -5.8436167708e-04 -3366.7735 -5.8436167708e-04 0.880920
FIX 225 4.2027817335e-04 2421.4138 4.2027817335e-04 0.827407
FIX 226 3.4020103347e-04 1960.0529 3.4020103347e-04 0.883671
FIX 227 -2.9406369526e-04 -1694.2347 -2.9406369526e-04 0.929932
FIX 228 -6.8227838426e-05 -393.0916 -6.8227838426e-05 1.105976
FIX 229 6.0188116596e-04 3467.7113 6.0188116596e-04 0.737134
FIX 230 3.7560424921e-04 2164.0270 3.7560424921e-04 0.966692
FIX 231 -1.9181843390e-04 -1105.1533 -1.9181843390e-04 0.925931
FIX 232 3.2645613908e-07 1.8809 3.2645613908e-07 0.832408
FIX 233 8.2136821818e-05 473.2276 8.2136821818e-05 1.036459
FIX 234 4.5226685812e-04 2605.7152 4.5226685812e-04 1.069717
FIX 235 1.0175976446e-04 586.2843 1.0175976446e-04 0.853413
FIX 236 5.7158758992e-04 3293.1762 5.7158758992e-04 0.940435
FIX 237 -5.5229939270e-04 -3182.0481 -5.5229939270e-04 0.873418
FIX 238 -2.1278387688e-04 -1225.9447 -2.1278387688e-04 1.110978
FIX 239 2.3736970010e-04 1367.5948 2.3736970010e-04 0.807902
FIX 240 -5.3746797267e-04 -3096.5975 -5.3746797267e-04 0.871668
FIX 241 7.0332286443e-04 4052.1630 7.0332286443e-04 0.887422
FIX 242 3.3656893348e-04 1939.1268 3.3656893348e-04 1.060715
FIX 243 2.9890336306e-04 1722.1183 2.9890336306e-04 0.907677
FIX 244 -9.4334403767e-04 -5435.0342 -9.4334403767e-04 1.051713
FIX 245 3.0381710400e-04 1750.4286 3.0381710400e-04 0.888672
FIX 246 3.6040574671e-04 2076.4615 3.6040574671e-04 0.956939
FIX 247 -6.3470585241e-04 -3656.8292 -6.3470585241e-04 0.908677
FIX 248 -5.7882992294e-04 -3334.9026 -5.7882992294e-04 1.027207
FIX 249 -5.7608494909e-05 -331.9088 -5.7608494909e-05 1.046462
FIX 250 -2.1811986534e-04 -1256.6878 -2.1811986534e-04 1.055464
FIX 251 -6.7889307115e-06 -39.1141 -6.7889307115e-06 0.966692
FIX 252 -9.7125017004e-05 -559.5814 -9.7125017004e-05 0.967692
FIX 253 2.7568455491e-05 158.8344 2.7568455491e-05 0.825406
FIX 254 -7.0685900051e-05 -407.2536 -7.0685900051e-05 0.817404
FIX 255 2.0392191043e-04 1174.8869 2.0392191043e-04 0.869667
FIX 256 -4.3111845153e-04 -2483.8696 -4.3111845153e-04 1.185996
FIX 257 -2.5813502141e-04 -1487.2333 -2.5813502141e-04 0.887422
FIX 258 -7.5201090539e-05 -433.2677 -7.5201090539e-05 0.894674
FIX 259 4.3267043704e-04 2492.8113 4.3267043704e-04 0.905926
FIX 260 1.5150459816e-04 872.8869 1.5150459816e-04 0.902426
FIX 261 2.7293519939e-04 1572.5039 2.7293519939e-04 0.923931
FIX 262 5.7391799442e-04 3306.6027 5.7391799442e-04 0.961690
FIX 263 -5.3150964318e-04 -3062.2689 -5.3150964318e-04 0.786147
FIX 264 -1.0951304772e-04 -630.9545 -1.0951304772e-04 0.978945
FIX 265 2.1711552617e-05 125.0901 2.1711552617e-05 1.159740
FIX 266 -3.7288396479e-05 -214.8354 -3.7288396479e-05 0.935934
FIX 267 1.3850945207e-04 798.0160 1.3850945207e-04 0.958190
FIX 268 -8.2485287165e-04 -4752.3527 -8.2485287165e-04 0.920930
FIX 269 8.9903904985e-05 517.9773 8.9903904985e-05 0.877669
FIX 270 -2.0311095023e-04 -1170.2146 -2.0311095023e-04 0.976444
FIX 271 -1.4205712256e-04 -818.4557 -1.4205712256e-04 0.812153
FIX 272 -1.5903214763e-04 -916.2566 -1.5903214763e-04 0.967442
FIX 273 4.5158076067e-05 260.1762 4.5158076067e-05 1.026457
FIX 274 -7.9994237985e-06 -46.0883 -7.9994237985e-06 1.042211
FIX 275 6.3449621516e-04 3655.6214 6.3449621516e-04 0.965691
FIX 276 7.9934214494e-04 4605.3738 7.9934214494e-04 0.870668
FIX 277 -3.8311480926e-04 -2207.2987 -3.8311480926e-04 0.990198
FIX 278 -3.0098746783e-04 -1734.1258 -3.0098746783e-04 0.848162
FIX 279 6.6620802921e-04 3838.3276 6.6620802921e-04 0.798150
FIX 280 -8.2358567982e-05 -474.5052 -8.2358567982e-05 0.888422
FIX 281 3.7101935298e-04 2137.6113 3.7101935298e-04 0.923681
FIX 282 -3.5692374253e-04 -2056.4001 -3.5692374253e-04 0.732633
FIX 283 8.4753485140e-05 488.3034 8.4753485140e-05 0.857914
FIX 284 -3.2294772327e-04 -1860.6488 -3.2294772327e-04 0.745136
FIX 285 2.6078046701e-04 1502.4749 2.6078046701e-04 0.859415
FIX 286 -6.7506928346e-04 -3889.3813 -6.7506928346e-04 0.869167
FIX 287 -7.7804128842e-04 -4482.6499 -7.7804128842e-04 1.054214
FIX 288 1.5216485742e-04 876.6910 1.5216485742e-04 1.001950
FIX 289 1.5021116517e-04 865.4349 1.5021116517e-04 0.786147
FIX 290 1.4923308690e-04 859.7997 1.4923308690e-04 0.996199
FIX 291 3.6363888009e-04 2095.0890 3.6363888009e-04 0.881170
FIX 292 -4.6449273221e-05 -267.6154 -4.6449273221e-05 0.805901
FIX 293 -1.8195030789e-04 -1048.2985 -1.8195030789e-04 0.947937
FIX 294 -6.9420889534e-04 -3999.6533 -6.9420889534e-04 0.964691
FIX 295 3.0755303020e-04 1771.9529 3.0755303020e-04 0.791398
FIX 296 -4.0569944509e-05 -233.7419 -4.0569944509e-05 0.744386
FIX 297 6.0414044129e-04 3480.7280 6.0414044129e-04 0.868667
FIX 298 7.4420505870e-04 4287.7040 7.4420505870e-04 0.905926
FIX 299 -3.0141521007e-04 -1736.5902 -3.0141521007e-04 0.921430
FIX 300 -4.9058798724e-05 -282.6501 -4.9058798724e-05 0.886922
FIX 301 5.2883700166e-05 304.6871 5.2883700166e-05 0.743136
FIX 302 -6.3379039818e-04 -3651.5549 -6.3379039818e-04 0.985946
FIX 303 4.8372777421e-04 2786.9758 4.8372777421e-04 0.687872
FIX 304 -2.6728306455e-04 -1539.9393 -2.6728306455e-04 0.941435
FIX 305 3.3787247268e-04 1946.6370 3.3787247268e-04 0.830158
FIX 306 -1.2848417559e-04 -740.2558 -1.2848417559e-04 0.947187
FIX 307 2.9205415376e-05 168.2657 2.9205415376e-05 1.002701
FIX 308 -5.9734608300e-04 -3441.5826 -5.9734608300e-04 1.031458
FIX 309 7.2973719643e-06 42.0435 7.2973719643e-06 0.832908
FIX 310 2.4044781618e-04 1385.3293 2.4044781618e-04 0.898925
FIX 311 -1.5445128562e-04 -889.8641 -1.5445128562e-04 0.919180
FIX 312 2.6525631559e-04 1528.2623 2.6525631559e-04 0.970943
FIX 313 -7.3332848502e-05 -422.5039 -7.3332848502e-05 0.899675
FIX 314 5.3519526470e-04 3083.5034 5.3519526470e-04 0.905926
FIX 315 -5.2446386411e-04 -3021.6750 -5.2446386411e-04 0.876669
FIX 316 3.7439083101e-04 2157.0359 3.7439083101e-04 0.940685
FIX 317 -1.8571882043e-04 -1070.0106 -1.8571882043e-04 0.908427
FIX 318 -4.6914691184e-05 -270.2969 -4.6914691184e-05 0.729382
FIX 319 -1.0011240694e-04 -576.7931 -1.0011240694e-04 0.830658
FIX 320 -8.1848165267e-04 -4715.6452 -8.1848165267e-04 0.726382
FIX 321 1.7847242787e-04 1028.2609 1.7847242787e-04 0.899675
FIX 322 3.2551591636e-04 1875.4453 3.2551591636e-04 1.094474
FIX 323 1.1187129378e-05 64.4541 1.1187129378e-05 1.152488
FIX 324 4.2392164791e-04 2442.4055 4.2392164791e-04 0.808402
FIX 325 -1.5388724500e-04 -886.6144 -1.5388724500e-04 0.866667
FIX 326 4.0293540844e-04 2321.4942 4.0293540844e-04 0.936684
FIX 327 -5.9646446804e-04 -3436.5032 -5.9646446804e-04 0.970693
FIX 328 -4.2675370275e-04 -2458.7223 -4.2675370275e-04 1.021955
FIX 329 -3.5666564362e-04 -2054.9131 -3.5666564362e-04 0.898675
FIX 330 2.4603956589e-04 1417.5459 2.4603956589e-04 0.887922
FIX 331 -1.6122639164e-04 -928.8986 -1.6122639164e-04 0.926682
FIX 332 -2.6954642195e-04 -1552.9796 -2.6954642195e-04 1.063966
FIX 333 -8.4404250994e-04 -4862.9129 -8.4404250994e-04 0.933433
FIX 334 -2.2234622045e-04 -1281.0377 -2.2234622045e-04 0.976694
FIX 335 2.8218112340e-04 1625.7738 2.8218112340e-04 1.122731
FIX 336 3.5728519870e-04 2058.4826 3.5728519870e-04 1.043461
FIX 337 1.6293284122e-04 938.7302 1.6293284122e-04 0.952438
FIX 338 -1.8108163093e-05 -104.3294 -1.8108163093e-05 1.088472
FIX 339 -2.7466170347e-04 -1582.4510 -2.7466170347e-04 1.032958
FIX 340 8.2443288448e-04 4749.9330 8.2443288448e-04 0.896674
FIX 341 2.9499512830e-04 1699.6012 2.9499512830e-04 0.910178
FIX 342 -1.6199774723e-04 -933.3427 -1.6199774723e-04 0.948687
FIX 343 3.8369721968e-04 2210.6543 3.8369721968e-04 0.837159
FIX 344 6.8646407908e-04 3955.0319 6.8646407908e-04 1.025206
FIX 345 4.3591378533e-04 2511.4977 4.3591378533e-04 1.067467
FIX 346 -1.6815211400e-04 -968.8008 -1.6815211400e-04 0.976444
FIX 347 7.7598249367e-04 4470.7882 7.7598249367e-04 0.910678
FIX 348 -3.2155074045e-04 -1852.6001 -3.2155074045e-04 0.907427
FIX 349 -4.4782772171e-04 -2580.1393 -4.4782772171e-04 0.996449
FIX 350 6.5240648315e-04 3758.8106 6.5240648315e-04 0.915679
FIX 351 3.6652017135e-04 2111.6895 3.6652017135e-04 0.989447
FIX 352 2.6305996731e-04 1515.6082 2.6305996731e-04 0.884171
FIX 353 1.8518500026e-04 1066.9350 1.8518500026e-04 0.931933
FIX 354 6.0653716639e-04 3494.5366 6.0653716639e-04 1.012453
FIX 355 -2.9669938735e-04 -1709.4202 -2.9669938735e-04 0.829157
FIX 356 1.5289715792e-04 880.9101 1.5289715792e-04 0.872418
FIX 357 -9.9404376558e-05 -572.7138 -9.9404376558e-05 0.973193
FIX 358 2.3212549251e-04 1337.3806 2.3212549251e-04 0.979945
FIX 359 1.7666519046e-04 1017.8485 1.7666519046e-04 0.992198
FIX 360 2.9288966684e-04 1687.4706 2.9288966684e-04 0.908927
FIX 361 -6.3834017585e-04 -3677.7682 -6.3834017585e-04 1.001200
FIX 362 8.4959977754e-04 4894.9309 8.4959977754e-04 0.888672
FIX 363 -2.0465339595e-04 -1179.1013 -2.0465339595e-04 0.929682
FIX 364 -2.4246342296e-04 -1396.9421 -2.4246342296e-04 0.785896
FIX 365 -4.3203821518e-04 -2489.1687 -4.3203821518e-04 1.056464
FIX 366 2.5452252974e-04 1466.4201 2.5452252974e-04 0.951438
FIX 367 2.8347300171e-04 1633.2169 2.8347300171e-04 0.918930
FIX 368 6.3316614900e-05 364.7958 6.3316614900e-05 0.927432
FIX 369 -2.0956423127e-04 -1207.3949 -2.0956423127e-04 0.875169
FIX 370 3.3092685329e-04 1906.6202 3.3092685329e-04 0.963941
FIX 371 1.9308226576e-04 1112.4348 1.9308226576e-04 0.820405
FIX 372 9.8878251941e-05 569.6826 9.8878251941e-05 0.767892
FIX 373 -1.7005968546e-04 -979.7912 -1.7005968546e-04 0.770643
FIX 374 -5.6973349149e-05 -328.2494 -5.6973349149e-05 0.917679
FIX 375 3.2083674618e-04 1848.4865 3.2083674618e-04 0.860665
FIX 376 -2.1541850029e-04 -1241.1240 -2.1541850029e-04 0.933683
FIX 377 -4.3871585002e-04 -2527.6416 -4.3871585002e-04 0.669367
FIX 378 1.0097291947e-04 581.7509 1.0097291947e-04 0.835659
FIX 379 6.6126292097e-05 380.9837 6.6126292097e-05 0.991448
FIX 380 -2.3229035288e-04 -1338.3304 -2.3229035288e-04 1.038460
FIX 381 -2.4475680703e-04 -1410.1553 -2.4475680703e-04 0.938185
FIX 382 -7.2706441944e-04 -4188.9489 -7.2706441944e-04 0.958940
FIX 383 -5.9462736760e-04 -3425.9188 -5.9462736760e-04 0.817904
FIX 384 3.1358416481e-04 1806.7011 3.1358416481e-04 0.908177
FIX 385 -4.9351805367e-04 -2843.3821 -4.9351805367e-04 1.144986
FIX 386 -1.4909132595e-04 -858.9830 -1.4909132595e-04 0.987447
FIX 387 -3.3087733020e-04 -1906.3348 -3.3087733020e-04 0.858415
FIX 388 1.2593113923e-06 7.2555 1.2593113923e-06 0.896924
FIX 389 -5.0993321998e-04 -2937.9573 -5.0993321998e-04 0.938935
FIX 390 1.1624809409e-04 669.7582 1.1624809409e-04 0.947687
FIX 391 -3.7032651409e-04 -2133.6195 -3.7032651409e-04 1.007202
FIX 392 1.1807048422e-04 680.2578 1.1807048422e-04 0.983946
FIX 393 -5.6331446544e-04 -3245.5109 -5.6331446544e-04 0.983946
FIX 394 3.6777048487e-04 2118.8931 3.6777048487e-04 1.086222
FIX 395 -3.7185635876e-04 -2142.4337 -3.7185635876e-04 0.887672
FIX 396 3.5423273169e-04 2040.8959 3.5423273169e-04 0.960440
FIX 397 3.9991734614e-04 2304.1058 3.9991734614e-04 0.830408
FIX 398 -1.8805186143e-05 -108.3452 -1.8805186143e-05 0.772643
FIX 399 1.1504826770e-04 662.8454 1.1504826770e-04 0.918930
FIX 400 6.8003295610e-04 3917.9793 6.8003295610e-04 0.957689
FIX 401 1.4377858962e-04 828.3739 1.4377858962e-04 0.935434
FIX 402 -1.7346584707e-04 -999.4157 -1.7346584707e-04 0.998200
FIX 403 -3.9153342293e-05 -225.5802 -3.9153342293e-05 1.096224
FIX 404 -2.9648756442e-04 -1708.1998 -2.9648756442e-04 0.878170
FIX 405 -1.6544439897e-05 -95.3200 -1.6544439897e-05 0.885921
FIX 406 7.7905406239e-04 4488.4849 7.7905406239e-04 0.926932
FIX 407 2.5169035921e-04 1450.1027 2.5169035921e-04 0.984696
FIX 408 7.8233517306e-05 450.7389 7.8233517306e-05 0.977444
FIX 409 -5.2879252941e-04 -3046.6144 -5.2879252941e-04 1.084471
FIX 410 2.5463616112e-04 1467.0748 2.5463616112e-04 0.797399
FIX 411 4.4294592940e-04 2552.0130 4.4294592940e-04 0.984946
FIX 412 6.9607318287e-04 4010.3943 6.9607318287e-04 0.720380
FIX 413 2.2830946589e-04 1315.3947 2.2830946589e-04 0.830408
FIX 414 1.5706521556e-05 90.4924 1.5706521556e-05 0.907927
FIX 415 1.6978530806e-04 978.2104 1.6978530806e-04 0.879420
FIX 416 4.7200017998e-04 2719.4078 4.7200017998e-04 0.963441
FIX 417 -4.5386700859e-04 -2614.9343 -4.5386700859e-04 0.991948
FIX 418 -3.5793021083e-04 -2062.1988 -3.5793021083e-04 1.043461
FIX 419 -3.1673544316e-05 -182.4857 -3.1673544316e-05 0.806402
FIX 420 -1.3186634652e-04 -759.7420 -1.3186634652e-04 0.999950
FIX 421 -2.4115203987e-04 -1389.3866 -2.4115203987e-04 0.831408
FIX 422 6.1526823388e-04 3544.8402 6.1526823388e-04 0.843661
FIX 423 5.3339161636e-04 3073.1118 5.3339161636e-04 0.838160
FIX 424 -4.6891489998e-04 -2701.6321 -4.6891489998e-04 0.958690
FIX 425 -8.5201727870e-05 -490.8859 -8.5201727870e-05 0.953188
FIX 426 -2.1290673206e-04 -1226.6526 -2.1290673206e-04 0.899425
FIX 427 6.5528775143e-04 3775.4109 6.5528775143e-04 0.885671
FIX 428 -6.2618429606e-05 -360.7733 -6.2618429606e-05 0.864666
FIX 429 -8.9780971247e-05 -517.2690 -8.9780971247e-05 0.764891
FIX 430 -3.7631771852e-04 -2168.1376 -3.7631771852e-04 0.910678
FIX 431 3.1806840083e-05 183.2537 3.1806840083e-05 0.991698
FIX 432 -5.1422076533e-04 -2962.6598 -5.1422076533e-04 0.843161
FIX 433 6.2647809834e-04 3609.4254 6.2647809834e-04 0.946187
FIX 434 2.6806443105e-05 154.4441 2.6806443105e-05 0.990448
FIX 435 2.5141134171e-04 1448.4951 2.5141134171e-04 1.076219
FIX 436 3.1754396893e-04 1829.5153 3.1754396893e-04 0.953188
FIX 437 -2.7088581923e-04 -1560.6965 -2.7088581923e-04 0.672118
FIX 438 -1.1616966962e-03 -6693.0632 -1.1616966962e-03 0.772893
FIX 439 -3.4406055428e-05 -198.2289 -3.4406055428e-05 0.942936
FIX 440 -5.5860851816e-04 -3218.3978 -5.5860851816e-04 1.001200
FIX 441 2.0873758982e-04 1202.6322 2.0873758982e-04 0.787897
FIX 442 -2.9882502011e-04 -1721.6669 -2.9882502011e-04 1.002451
FIX 443 9.9869571736e-05 575.3940 9.9869571736e-05 1.084471
FIX 444 5.9095689679e-04 3404.7716 5.9095689679e-04 0.861665
FIX 445 -8.6501672425e-05 -498.3755 -8.6501672425e-05 1.106977
FIX 446 -7.4076114589e-04 -4267.8620 -7.4076114589e-04 1.020205
FIX 447 -5.1679931974e-04 -2977.5160 -5.1679931974e-04 0.889922
FIX 448 -2.1568921740e-04 -1242.6837 -2.1568921740e-04 0.824156
FIX 449 -6.5312186792e-04 -3762.9323 -6.5312186792e-04 0.785146
FIX 450 4.5747153211e-04 2635.7016 4.5747153211e-04 0.923931
FIX 451 1.2359758611e-03 7121.0193 1.2359758611e-03 0.758890
FIX 452 -7.0235945008e-05 -404.6612 -7.0235945008e-05 0.937684
FIX 453 -1.5687049547e-04 -903.8023 -1.5687049547e-04 0.862916
FIX 454 -4.0238177529e-05 -231.8304 -4.0238177529e-05 0.896674
FIX 455 5.6445900748e-04 3252.1052 5.6445900748e-04 0.915429
FIX 456 -2.5798962896e-04 -1486.3956 -2.5798962896e-04 0.844661
FIX 457 1.6449451436e-04 947.7277 1.6449451436e-04 0.844661
FIX 458 5.3909405741e-04 3105.9662 5.3909405741e-04 0.716379
FIX 459 -4.0064569425e-04 -2308.3021 -4.0064569425e-04 0.850913
FIX 460 2.0797596130e-04 1198.2441 2.0797596130e-04 0.913178
FIX 461 5.5456168207e-05 319.5082 5.5456168207e-05 1.035709
FIX 462 -6.8580310621e-05 -395.1224 -6.8580310621e-05 1.106727
FIX 463 -3.4326800876e-05 -197.7723 -3.4326800876e-05 0.948437
FIX 464 5.6012103007e-04 3227.1121 5.6012103007e-04 0.936684
FIX 465 -5.8775230499e-05 -338.6308 -5.8775230499e-05 0.743886
FIX 466 -1.5274666679e-04 -880.0430 -1.5274666679e-04 1.020455
FIX 467 2.3783404128e-04 1370.2701 2.3783404128e-04 1.022706
FIX 468 -2.6479671012e-04 -1525.6143 -2.6479671012e-04 0.844661
FIX 469 6.4942691716e-05 374.1644 6.4942691716e-05 0.958940
FIX 470 2.3743209518e-04 1367.9543 2.3743209518e-04 0.932933
FIX 471 9.2341711893e-05 532.0226 9.2341711893e-05 0.962441
FIX 472 -6.3246939774e-04 -3643.9440 -6.3246939774e-04 0.965941
FIX 473 -2.2302835830e-04 -1284.9679 -2.2302835830e-04 1.009202
FIX 474 3.4610343975e-04 1994.0594 3.4610343975e-04 0.949687
FIX 475 -2.9357544278e-04 -1691.4217 -2.9357544278e-04 0.747387
FIX 476 5.2960748554e-04 3051.3097 5.2960748554e-04 1.074969
FIX 477 9.5187324322e-05 548.4175 9.5187324322e-05 1.036959
FIX 478 -1.2764359040e-04 -735.4128 -1.2764359040e-04 0.915679
FIX 479 -7.7622758521e-05 -447.2200 -7.7622758521e-05 0.890173
FIX 480 -6.2698539369e-04 -3612.3481 -6.2698539369e-04 0.939435
FIX 481 5.1397500509e-04 2961.2439 5.1397500509e-04 0.908677
FIX 482 3.2528766558e-04 1874.1302 3.2528766558e-04 0.802151
FIX 483 2.8695009041e-05 165.3250 2.8695009041e-05 1.037959
FIX 484 8.8297181954e-04 5087.2024 8.8297181954e-04 0.928432
FIX 485 2.5186710468e-04 1451.1210 2.5186710468e-04 0.945436
FIX 486 -6.3270372121e-05 -364.5294 -6.3270372121e-05 0.942936
FIX 487 -3.2118182673e-04 -1850.4746 -3.2118182673e-04 1.032208
FIX 488 -1.9748371436e-04 -1137.7935 -1.9748371436e-04 0.900175
FIX 489 -5.9706652812e-04 -3439.9719 -5.9706652812e-04 0.820655
FIX 490 -5.0477257800e-05 -290.8224 -5.0477257800e-05 0.895174
FIX 491 5.4352703738e-04 3131.5066 5.4352703738e-04 0.965191
FIX 492 3.1735220044e-04 1828.4104 3.1735220044e-04 0.756889
FIX 493 4.0075665162e-04 2308.9414 4.0075665162e-04 0.914679
FIX 494 1.5978060438e-04 920.5688 1.5978060438e-04 0.920430
FIX 495 -3.0044431607e-04 -1730.9964 -3.0044431607e-04 1.019205
FIX 496 -2.0732550176e-04 -1194.4965 -2.0732550176e-04 0.873418
FIX 497 4.7202947676e-04 2719.5766 4.7202947676e-04 0.989197
FIX 498 -5.8270170113e-05 -335.7210 -5.8270170113e-05 0.972693
FIX 499 6.2749572398e-04 3615.2884 6.2749572398e-04 0.767392
FIX 500 -7.4290329991e-04 -4280.2039 -7.4290329991e-04 0.881920
FIX 501 -1.1580056250e-04 -667.1797 -1.1580056250e-04 1.040710
FIX 502 1.6653578395e-04 959.4884 1.6653578395e-04 0.978945
FIX 503 -1.4971836031e-04 -862.5956 -1.4971836031e-04 1.011203
FIX 504 8.3141039812e-04 4790.1336 8.3141039812e-04 0.929682
FIX 505 1.8811792004e-04 1083.8329 1.8811792004e-04 0.958690
FIX 506 -3.7979593069e-05 -218.8177 -3.7979593069e-05 1.061965
FIX 507 1.6968784929e-04 977.6489 1.6968784929e-04 1.051463
FIX 508 1.6743538274e-04 964.6714 1.6743538274e-04 0.904926
FIX 509 -1.8681413671e-04 -1076.3212 -1.8681413671e-04 0.956189
FIX 510 3.2747504309e-04 1886.7327 3.2747504309e-04 0.812903
FIX 511 1.6791495255e-04 967.4344 1.6791495255e-04 0.791148
FIX 512 -1.9535147319e-04 -1125.5087 -1.9535147319e-04 0.908177
FIX 513 3.6847052381e-05 212.2926 3.6847052381e-05 0.961690
FIX 514 -3.4931545104e-04 -2012.5653 -3.4931545104e-04 1.034959
FIX 515 -3.8186131172e-04 -2200.0768 -3.8186131172e-04 0.940935
FIX 516 5.3919411755e-04 3106.5426 5.3919411755e-04 0.934184
FIX 517 -3.9492625482e-04 -2275.3498 -3.9492625482e-04 0.966942
FIX 518 4.5308228258e-04 2610.4132 4.5308228258e-04 0.870168
FIX 519 -7.0600505032e-04 -4067.6163 -7.0600505032e-04 1.111228
FIX 520 -5.7680418781e-04 -3323.2314 -5.7680418781e-04 0.932433
FIX 521 4.7634807663e-04 2744.4580 4.7634807663e-04 0.883171
FIX 522 -5.3075095295e-04 -3057.8977 -5.3075095295e-04 0.889422
FIX 523 -4.6118206499e-04 -2657.0797 -4.6118206499e-04 0.742886
FIX 524 3.5359551289e-04 2037.2246 3.5359551289e-04 1.013703
FIX 525 3.6062353055e-04 2077.7162 3.6062353055e-04 1.040210
FIX 526 -3.9658333174e-04 -2284.8970 -3.9658333174e-04 1.019205
FIX 527 1.0680077684e-04 615.3279 1.0680077684e-04 0.936684
FIX 528 1.2133280910e-04 699.0535 1.2133280910e-04 1.085221
FIX 529 -3.7636007264e-04 -2168.3816 -3.7636007264e-04 0.985196
FIX 530 -1.8626806080e-04 -1073.1751 -1.8626806080e-04 0.947687
FIX 531 -7.9470904311e-04 -4578.6804 -7.9470904311e-04 0.873918
FIX 532 -1.9074994522e-06 -10.9900 -1.9074994522e-06 0.950438
FIX 533 -3.0157401472e-04 -1737.5051 -3.0157401472e-04 0.854914
FIX 534 -4.1345455109e-04 -2382.0998 -4.1345455109e-04 1.027457
FIX 535 -3.4213135034e-04 -1971.1744 -3.4213135034e-04 0.917929
FIX 536 4.6382710548e-04 2672.3190 4.6382710548e-04 0.882671
FIX 537 -8.8245193706e-04 -5084.2071 -8.8245193706e-04 1.035209
FIX 538 7.2190403091e-04 4159.2176 7.2190403091e-04 0.907927
FIX 539 -3.7995585785e-04 -2189.0986 -3.7995585785e-04 0.963191
FIX 540 1.4114637977e-04 813.2085 1.4114637977e-04 0.939435
FIX 541 -1.9192087492e-04 -1105.7435 -1.9192087492e-04 1.078470
FIX 542 3.4890043079e-04 2010.1741 3.4890043079e-04 1.032958
FIX 543 -1.9224584498e-04 -1107.6158 -1.9224584498e-04 0.982196
FIX 544 9.4435739416e-06 54.4087 9.4435739416e-06 0.934434
FIX 545 3.7351909492e-05 215.2013 3.7351909492e-05 0.959690
FIX 546 -1.0028242085e-03 -5777.7266 -1.0028242085e-03 1.064716
FIX 547 -7.8867376272e-07 -4.5439 -7.8867376272e-07 0.993448
FIX 548 1.7131256491e-04 987.0096 1.7131256491e-04 0.975944
FIX 549 2.6017765011e-04 1499.0018 2.6017765011e-04 0.984696
FIX 550 -5.8224823003e-04 -3354.5970 -5.8224823003e-04 0.899675
FIX 551 1.2889099780e-04 742.5997 1.2889099780e-04 1.078470
FIX 552 -9.0680048213e-04 -5224.4902 -9.0680048213e-04 1.098975
FIX 553 5.8775548646e-04 3386.3268 5.8775548646e-04 0.875669
FIX 554 -1.3822789092e-04 -796.3938 -1.3822789092e-04 0.979445
FIX 555 1.6554361586e-04 953.7721 1.6554361586e-04 1.057214
FIX 556 -6.0784397230e-04 -3502.0657 -6.0784397230e-04 0.919680
FIX 557 7.8787569459e-04 4539.3104 7.8787569459e-04 0.977444
FIX 558 -1.3701364730e-04 -789.3980 -1.3701364730e-04 0.849412
FIX 559 -1.6037264044e-04 -923.9798 -1.6037264044e-04 0.939185
FIX 560 1.9142641992e-04 1102.8947 1.9142641992e-04 0.948937
FIX 561 -3.1135698589e-04 -1793.8693 -3.1135698589e-04 0.873168
FIX 562 -5.1735241033e-04 -2980.7026 -5.1735241033e-04 0.802901
FIX 563 2.6010926913e-04 1498.6078 2.6010926913e-04 0.979445
FIX 564 8.3040096055e-04 4784.3178 8.3040096055e-04 0.948187
FIX 565 9.2470194206e-04 5327.6286 9.2470194206e-04 0.855664
FIX 566 -2.7093632488e-04 -1560.9874 -2.7093632488e-04 1.009702
FIX 567 5.0016132049e-04 2881.6569 5.0016132049e-04 0.971693
FIX 568 3.0338362195e-04 1747.9311 3.0338362195e-04 0.951438
FIX 569 -3.6463456675e-04 -2100.8256 -3.6463456675e-04 1.117229
FIX 570 6.3456918296e-04 3656.0418 6.3456918296e-04 0.904426
FIX 571 4.2984220659e-04 2476.5165 4.2984220659e-04 0.915429
FIX 572 -1.6005275884e-04 -922.1368 -1.6005275884e-04 1.020705
FIX 573 -1.0760523798e-04 -619.9627 -1.0760523798e-04 0.903926
FIX 574 -6.8122625036e-04 -3924.8544 -6.8122625036e-04 0.946937
FIX 575 1.4454780897e-04 832.8057 1.4454780897e-04 0.926682
FIX 576 -4.6448006265e-05 -267.6081 -4.6448006265e-05 0.974444
FIX 577 -4.5565590796e-04 -2625.2410 -4.5565590796e-04 0.932183
FIX 578 1.7010000094e-04 980.0235 1.7010000094e-04 0.881920
FIX 579 3.9019878068e-04 2248.1127 3.9019878068e-04 0.928682
FIX 580 1.8347069890e-04 1057.0582 1.8347069890e-04 0.896674
FIX 581 -1.2833537158e-03 -7393.9847 -1.2833537158e-03 0.960940
FIX 582 5.0188964527e-04 2891.6146 5.0188964527e-04 1.053213
FIX 583 1.7659946374e-04 1017.4699 1.7659946374e-04 0.908177
FIX 584 3.6540998363e-04 2105.2932 3.6540998363e-04 1.030458
FIX 585 4.5620872885e-04 2628.4261 4.5620872885e-04 0.893423
FIX 586 1.0546059287e-04 607.6065 1.0546059287e-04 0.886422
FIX 587 6.5461935754e-05 377.1560 6.5461935754e-05 0.820905
FIX 588 -1.2685122095e-04 -730.8476 -1.2685122095e-04 0.909927
FIX 589 2.7513403441e-05 158.5172 2.7513403441e-05 0.877919
FIX 590 -6.0335957380e-04 -3476.2290 -6.0335957380e-04 0.870918
FIX 591 8.0169330282e-04 4618.9199 8.0169330282e-04 0.831658
FIX 592 1.3822186392e-04 796.3590 1.3822186392e-04 1.016204
FIX 593 2.5303778831e-04 1457.8658 2.5303778831e-04 0.920680
FIX 594 6.6401592158e-05 382.5698 6.6401592158e-05 0.778145
FIX 595 -3.3786540967e-04 -1946.5964 -3.3786540967e-04 0.949687
FIX 596 -4.6898313373e-04 -2702.0252 -4.6898313373e-04 1.186497
FIX 597 -2.1755911057e-04 -1253.4570 -2.1755911057e-04 0.869417
FIX 598 -4.1322184379e-04 -2380.7591 -4.1322184379e-04 0.784146
FIX 599 -1.7140741386e-04 -987.5561 -1.7140741386e-04 0.866417
FIX 600 -2.3588169541e-04 -1359.0218 -2.3588169541e-04 0.987197
FIX 601 -5.5827495202e-04 -3216.4760 -5.5827495202e-04 0.909927
FIX 602 -5.8249205244e-04 -3356.0017 -5.8249205244e-04 1.014704
FIX 603 2.0233551545e-04 1165.7470 2.0233551545e-04 0.924181
FIX 604 -3.8133698541e-04 -2197.0559 -3.8133698541e-04 0.764391
FIX 605 -5.9259714265e-04 -3414.2218 -5.9259714265e-04 1.164991
FIX 606 1.7659035807e-05 101.7417 1.7659035807e-05 1.037709
FIX 607 1.1398460653e-04 656.7172 1.1398460653e-04 0.854164
FIX 608 1.6568834797e-04 954.6060 1.6568834797e-04 0.794149
FIX 609 1.8661697068e-04 1075.1853 1.8661697068e-04 0.853663
FIX 610 3.6565546804e-04 2106.7075 3.6565546804e-04 0.812403
FIX 611 2.0725555538e-04 1194.0936 2.0725555538e-04 0.899175
FIX 612 7.7131197004e-05 444.3879 7.7131197004e-05 0.961690
FIX 613 5.1005655745e-04 2938.6679 5.1005655745e-04 0.886672
FIX 614 1.6260646977e-04 936.8499 1.6260646977e-04 1.001700
FIX 615 -3.8818539772e-04 -2236.5127 -3.8818539772e-04 0.914679
FIX 616 2.6382334527e-04 1520.0063 2.6382334527e-04 0.936184
FIX 617 -2.6700189327e-04 -1538.3194 -2.6700189327e-04 1.070468
FIX 618 7.2092994489e-05 415.3605 7.2092994489e-05 0.868917
FIX 619 -1.3583325987e-04 -782.5972 -1.3583325987e-04 0.860665
FIX 620 1.3232860862e-03 7624.0532 1.3232860862e-03 0.934184
FIX 621 2.7897146574e-04 1607.2815 2.7897146574e-04 1.051713
FIX 622 1.7464480596e-04 1006.2082 1.7464480596e-04 0.845161
FIX 623 2.4418391271e-05 140.6855 2.4418391271e-05 0.857664
FIX 624 -1.0294239125e-04 -593.0980 -1.0294239125e-04 0.892423
FIX 625 4.2525775337e-06 24.5010 4.2525775337e-06 0.934184
FIX 626 -3.6135601071e-04 -2081.9364 -3.6135601071e-04 0.858915
FIX 627 4.2902557538e-04 2471.8115 4.2902557538e-04 0.894424
FIX 628 -1.9235119226e-04 -1108.2227 -1.9235119226e-04 0.943936
FIX 629 4.1539962537e-04 2393.3062 4.1539962537e-04 0.839910
FIX 630 2.4932105702e-04 1436.4521 2.4932105702e-04 1.017204
FIX 631 1.1978208204e-04 690.1191 1.1978208204e-04 0.887172
FIX 632 -1.2145727481e-04 -699.7706 -1.2145727481e-04 0.856414
FIX 633 -4.9225973913e-04 -2836.1323 -4.9225973913e-04 0.797899
FIX 634 -8.5362203956e-04 -4918.1050 -8.5362203956e-04 0.918430
FIX 635 7.7305369204e-04 4453.9141 7.7305369204e-04 0.863166
FIX 636 -3.3594317436e-04 -1935.5215 -3.3594317436e-04 0.990698
FIX 637 -6.7494045785e-04 -3888.6391 -6.7494045785e-04 0.766642
FIX 638 4.0521112662e-04 2334.6057 4.0521112662e-04 0.833408
FIX 639 3.7240638062e-04 2145.6026 3.7240638062e-04 0.702126
FIX 640 -4.2576614406e-04 -2453.0325 -4.2576614406e-04 0.933433
FIX 641 1.5942813597e-04 918.5380 1.5942813597e-04 1.092473
FIX 642 3.6760902679e-04 2117.9629 3.6760902679e-04 0.987197
FIX 643 -5.9360637245e-04 -3420.0364 -5.9360637245e-04 0.783396
FIX 644 -1.1135739383e-03 -6415.8061 -1.1135739383e-03 0.954189
FIX 645 -3.0917706126e-04 -1781.3097 -3.0917706126e-04 0.907927
FIX 646 2.9279245732e-04 1686.9106 2.9279245732e-04 0.968192
FIX 647 -1.6929058132e-04 -975.3601 -1.6929058132e-04 0.984946
FIX 648 -1.3944677657e-04 -803.4163 -1.3944677657e-04 0.978945
FIX 649 -9.7195800531e-05 -559.9892 -9.7195800531e-05 0.991448
FIX 650 -1.7066584186e-05 -98.3284 -1.7066584186e-05 0.867917
FIX 651 -3.5650137244e-04 -2053.9666 -3.5650137244e-04 0.918180
FIX 652 -2.4660142576e-04 -1420.7830 -2.4660142576e-04 0.924681
FIX 653 -1.2647403751e-04 -728.6745 -1.2647403751e-04 0.852413
FIX 654 1.1448153565e-04 659.5802 1.1448153565e-04 0.854414
FIX 655 3.5623819143e-04 2052.4503 3.5623819143e-04 0.847412
FIX 656 -5.7820220543e-04 -3331.2860 -5.7820220543e-04 0.948937
FIX 657 2.3421503779e-04 1349.4194 2.3421503779e-04 1.015954
FIX 658 -8.8045077594e-04 -5072.6775 -8.8045077594e-04 0.961190
FIX 659 -3.0962698697e-04 -1783.9020 -3.0962698697e-04 0.997949
FIX 660 9.5333101472e-04 5492.5737 9.5333101472e-04 1.013203
FIX 661 -3.3279308902e-04 -1917.3724 -3.3279308902e-04 0.952438
FIX 662 5.6741401404e-04 3269.1303 5.6741401404e-04 0.926682
FIX 663 -1.8196729378e-04 -1048.3964 -1.8196729378e-04 1.046462
FIX 664 -7.5189067399e-04 -4331.9843 -7.5189067399e-04 0.974694
FIX 665 3.6002948139e-04 2074.2937 3.6002948139e-04 0.745886
FIX 666 1.3294757140e-04 765.9714 1.3294757140e-04 1.001200
FIX 667 -4.1130741225e-05 -236.9729 -4.1130741225e-05 0.948937
FIX 668 -1.2390743334e-04 -713.8871 -1.2390743334e-04 0.974444
FIX 669 -1.4600082346e-05 -84.1177 -1.4600082346e-05 0.894924
FIX 670 -4.6518259692e-05 -268.0129 -4.6518259692e-05 0.950688
FIX 671 4.9952460306e-04 2877.9885 4.9952460306e-04 0.901675
FIX 672 1.2300206803e-04 708.6709 1.2300206803e-04 1.046712
FIX 673 4.0621825232e-05 234.0408 4.0621825232e-05 1.025456
FIX 674 5.4309075586e-04 3128.9930 5.4309075586e-04 0.827407
FIX 675 -4.7442140697e-04 -2733.3576 -4.7442140697e-04 0.883921
FIX 676 5.3343374452e-04 3073.3545 5.3343374452e-04 0.932683
FIX 677 6.9080369382e-04 3980.0344 6.9080369382e-04 1.072218
FIX 678 -3.9088839562e-04 -2252.0859 -3.9088839562e-04 0.916929
FIX 679 -3.8832976995e-04 -2237.3445 -3.8832976995e-04 0.860915
FIX 680 8.1035396904e-06 46.6882 8.1035396904e-06 0.925931
FIX 681 6.2706675901e-04 3612.8169 6.2706675901e-04 1.019705
FIX 682 1.0787725337e-03 6215.2994 1.0787725337e-03 1.110728
FIX 683 -6.7468212467e-04 -3887.1507 -6.7468212467e-04 1.025706
FIX 684 2.7941105764e-04 1609.8142 2.7941105764e-04 0.849912
FIX 685 1.0078147825e-03 5806.4795 1.0078147825e-03 1.127482
FIX 686 3.8640729462e-04 2226.2682 3.8640729462e-04 1.023956
FIX 687 1.8181040372e-04 1047.4925 1.8181040372e-04 1.085221
FIX 688 -3.8524361958e-04 -2219.5638 -3.8524361958e-04 0.877419
FIX 689 1.9834440739e-04 1142.7524 1.9834440739e-04 0.869917
FIX 690 2.5601884885e-04 1475.0411 2.5601884885e-04 0.958440
FIX 691 -6.7771192860e-05 -390.4607 -6.7771192860e-05 0.949187
FIX 692 4.1750614313e-04 2405.4429 4.1750614313e-04 0.871668
FIX 693 -8.4910427232e-04 -4892.0761 -8.4910427232e-04 0.839910
FIX 694 5.8204173265e-04 3353.4073 5.8204173265e-04 0.950938
FIX 695 -6.7310910383e-04 -3878.0878 -6.7310910383e-04 0.981945
FIX 696 9.8373415185e-06 56.6774 9.8373415185e-06 1.045711
FIX 697 8.9778753789e-04 5172.5625 8.9778753789e-04 1.046712
FIX 698 -1.0281739445e-04 -592.3778 -1.0281739445e-04 0.933933
FIX 699 3.2543258750e-05 187.4965 3.2543258750e-05 0.800900
FIX 700 3.2317335810e-04 1861.9488 3.2317335810e-04 0.920680
FIX 701 1.5190729857e-04 875.2071 1.5190729857e-04 0.757389
FIX 702 1.5228792914e-05 87.7400 1.5228792914e-05 0.892673
FIX 703 3.6527918856e-04 2104.5396 3.6527918856e-04 1.062216
FIX 704 -5.8981353598e-05 -339.8184 -5.8981353598e-05 0.890673
FIX 705 -5.5285909124e-04 -3185.2728 -5.5285909124e-04 0.968942
FIX 706 3.6124419503e-04 2081.2922 3.6124419503e-04 0.874669
FIX 707 5.3692277347e-04 3093.4564 5.3692277347e-04 0.991698
FIX 708 7.2561802322e-04 4180.6156 7.2561802322e-04 0.922931
FIX 709 1.0484286734e-04 604.0475 1.0484286734e-04 0.807152
FIX 710 -1.4771562868e-04 -851.0569 -1.4771562868e-04 0.895424
FIX 711 5.0691792360e-04 2920.5848 5.0691792360e-04 0.905426
FIX 712 1.2002945262e-04 691.5443 1.2002945262e-04 0.805901
FIX 713 -5.7943813224e-04 -3338.4067 -5.7943813224e-04 0.989697
FIX 714 -2.8768198511e-04 -1657.4668 -2.8768198511e-04 0.837659
FIX 715 2.8332956861e-04 1632.3906 2.8332956861e-04 0.882171
FIX 716 -1.3971633339e-04 -804.9694 -1.3971633339e-04 1.120230
FIX 717 -1.7909305625e-04 -1031.8366 -1.7909305625e-04 0.902926
FIX 718 -6.5666785836e-05 -378.3362 -6.5666785836e-05 1.000950
FIX 719 5.0192984961e-04 2891.8462 5.0192984961e-04 0.880170
FIX 720 -5.5042727760e-04 -3171.2620 -5.5042727760e-04 0.937184
FIX 721 6.8964980378e-04 3973.3863 6.8964980378e-04 0.921680
FIX 722 -8.1002480162e-05 -466.6921 -8.1002480162e-05 0.886922
FIX 723 2.8640723347e-04 1650.1224 2.8640723347e-04 0.917179
FIX 724 3.5004164135e-04 2016.7492 3.5004164135e-04 0.924931
FIX 725 -2.6656949017e-04 -1535.8281 -2.6656949017e-04 0.949687
FIX 726 -4.0743620680e-05 -234.7425 -4.0743620680e-05 0.717629
FIX 727 9.0010674123e-04 5185.9245 9.0010674123e-04 0.866167
FIX 728 -5.5524109235e-04 -3198.9966 -5.5524109235e-04 0.766142
FIX 729 2.5847059259e-04 1489.1667 2.5847059259e-04 1.094474
FIX 730 -5.2137284007e-04 -3003.8662 -5.2137284007e-04 0.929932
FIX 731 -2.0353502296e-04 -1172.6579 -2.0353502296e-04 0.992698
FIX 732 4.9769218473e-04 2867.4311 4.9769218473e-04 0.990698
FIX 733 -6.3135999208e-05 -363.7552 -6.3135999208e-05 0.788397
FIX 734 3.3563142107e-05 193.3725 3.3563142107e-05 0.853663
FIX 735 6.4793650137e-04 3733.0570 6.4793650137e-04 0.972943
FIX 736 3.5152384372e-04 2025.2888 3.5152384372e-04 0.826907
FIX 737 3.8001163628e-04 2189.4199 3.8001163628e-04 0.897424
FIX 738 -4.1896684740e-04 -2413.8586 -4.1896684740e-04 0.811153
FIX 739 7.2419136164e-04 4172.3959 7.2419136164e-04 0.863916
FIX 740 9.7858708577e-05 563.8085 9.7858708577e-05 1.012453
FIX 741 -6.2755869029e-05 -361.5651 -6.2755869029e-05 0.739635
FIX 742 -3.5396741044e-04 -2039.3673 -3.5396741044e-04 0.977194
FIX 743 2.4909995928e-04 1435.1782 2.4909995928e-04 0.919930
FIX 744 2.7457183732e-04 1581.9333 2.7457183732e-04 1.006702
FIX 745 -3.8456620449e-05 -221.5661 -3.8456620449e-05 0.895674
FIX 746 -1.2822937381e-03 -7387.8777 -1.2822937381e-03 1.026957
FIX 747 4.7809335423e-04 2754.5133 4.7809335423e-04 0.918680
FIX 748 6.4725558027e-04 3729.1339 6.4725558027e-04 0.889422
FIX 749 -1.2115812908e-04 -698.0471 -1.2115812908e-04 0.957439
FIX 750 -4.7598680414e-04 -2742.3766 -4.7598680414e-04 1.007702
FIX 751 -5.0341700303e-05 -290.0414 -5.0341700303e-05 0.997199
FIX 752 -1.8669408040e-04 -1075.6295 -1.8669408040e-04 0.843411
FIX 753 -9.9836241791e-04 -5752.0201 -9.9836241791e-04 0.984946
FIX 754 -2.4447613452e-04 -1408.5382 -2.4447613452e-04 1.012953
FIX 755 -1.1583544737e-04 -667.3807 -1.1583544737e-04 0.982196
FIX 756 4.7256792786e-04 2722.6789 4.7256792786e-04 0.862916
FIX 757 3.3506411403e-04 1930.4568 3.3506411403e-04 1.021455
FIX 758 -3.8193009237e-05 -220.0473 -3.8193009237e-05 0.897674
FIX 759 -3.1293668798e-04 -1802.9706 -3.1293668798e-04 0.862416
FIX 760 2.2972609699e-04 1323.5566 2.2972609699e-04 0.793148
FIX 761 -3.3812837281e-04 -1948.1114 -3.3812837281e-04 1.189247
FIX 762 -5.2574139673e-04 -3029.0354 -5.2574139673e-04 1.018455
FIX 763 -6.7076793315e-04 -3864.5993 -6.7076793315e-04 0.820905
FIX 764 7.4576378190e-04 4296.6845 7.4576378190e-04 0.980945
FIX 765 1.6415418188e-04 945.7669 1.6415418188e-04 0.889422
FIX 766 1.6259978146e-04 936.8113 1.6259978146e-04 0.963691
FIX 767 2.5640930218e-04 1477.2907 2.5640930218e-04 1.002451
FIX 768 1.9722026386e-04 1136.2757 1.9722026386e-04 1.030208
FIX 769 4.8431621909e-04 2790.3661 4.8431621909e-04 0.903176
FIX 770 -6.6628542565e-04 -3838.7735 -6.6628542565e-04 1.002951
FIX 771 -7.9684271614e-04 -4590.9735 -7.9684271614e-04 0.821905
FIX 772 -5.9809430397e-05 -344.5893 -5.9809430397e-05 0.825656
FIX 773 -1.2036040878e-04 -693.4511 -1.2036040878e-04 0.940685
FIX 774 -3.9007446004e-04 -2247.3964 -3.9007446004e-04 0.931183
FIX 775 -5.8166869938e-05 -335.1258 -5.8166869938e-05 0.893423
FIX 776 -5.3732504947e-04 -3095.7741 -5.3732504947e-04 1.020955
FIX 777 2.1607107805e-04 1244.8838 2.1607107805e-04 0.928432
FIX 778 3.8298664184e-04 2206.5603 3.8298664184e-04 1.117729
FIX 779 5.3977979622e-04 3109.9170 5.3977979622e-04 0.998700
FIX 780 6.4719181380e-05 372.8767 6.4719181380e-05 0.903676
FIX 781 2.8754232372e-04 1656.6622 2.8754232372e-04 0.983196
FIX 782 -1.6853936486e-04 -971.0320 -1.6853936486e-04 0.900425
FIX 783 -3.1764503240e-04 -1830.0976 -3.1764503240e-04 0.966192
FIX 784 6.3702249375e-04 3670.1764 6.3702249375e-04 0.969192
FIX 785 -2.2713094166e-04 -1308.6047 -2.2713094166e-04 0.878670
FIX 786 2.3361213644e-04 1345.9458 2.3361213644e-04 0.984446
FIX 787 4.8826907834e-04 2813.1403 4.8826907834e-04 0.973443
FIX 788 2.5996304883e-04 1497.7654 2.5996304883e-04 0.864666
FIX 789 -3.8877800371e-04 -2239.9270 -3.8877800371e-04 0.944686
FIX 790 6.6459180759e-04 3829.0158 6.6459180759e-04 1.078720
FIX 791 -4.8761940104e-04 -2809.3972 -4.8761940104e-04 0.883671
FIX 792 -3.9240416493e-04 -2260.8189 -3.9240416493e-04 1.055464
FIX 793 7.8692651769e-04 4533.8417 7.8692651769e-04 0.840660
FIX 794 2.9726330366e-04 1712.6691 2.9726330366e-04 0.889922
FIX 795 1.9682323201e-04 1133.9882 1.9682323201e-04 0.971443
FIX 796 2.9366973399e-04 1691.9650 2.9366973399e-04 0.905676
FIX 797 -5.1369797071e-04 -2959.6477 -5.1369797071e-04 1.014204
FIX 798 1.3769247827e-04 793.3090 1.3769247827e-04 0.906677
FIX 799 -2.0022387071e-04 -1153.5808 -2.0022387071e-04 0.898425
FIX 800 -5.5488446138e-05 -319.6942 -5.5488446138e-05 0.979445
FIX 801 3.1282660829e-04 1802.3364 3.1282660829e-04 0.980195
FIX 802 -1.0087193417e-04 -581.1691 -1.0087193417e-04 0.784646
FIX 803 -9.9560867861e-05 -573.6155 -9.9560867861e-05 0.902176
FIX 804 3.5082020514e-04 2021.2348 3.5082020514e-04 0.934684
FIX 805 2.1751916984e-04 1253.2269 2.1751916984e-04 0.874169
FIX 806 1.8286843927e-04 1053.5883 1.8286843927e-04 0.993198
FIX 807 2.1814965044e-04 1256.8594 2.1814965044e-04 0.985196
FIX 808 -5.9526911768e-04 -3429.6162 -5.9526911768e-04 0.924431
FIX 809 -9.8414531601e-05 -567.0109 -9.8414531601e-05 0.874169
FIX 810 7.2270803669e-05 416.3850 7.2270803669e-05 0.798150
FIX 811 8.0247610806e-04 4623.4300 8.0247610806e-04 0.850413
FIX 812 9.2811651691e-05 534.7302 9.2811651691e-05 1.000950
FIX 813 -4.9587923118e-05 -285.6986 -4.9587923118e-05 0.956189
FIX 814 -8.8317256517e-04 -5088.3590 -8.8317256517e-04 1.026207
FIX 815 2.8397414974e-05 163.6104 2.8397414974e-05 0.851913
FIX 816 -8.3464377693e-05 -480.8763 -8.3464377693e-05 0.925431
FIX 817 -1.5198253011e-06 -8.7564 -1.5198253011e-06 0.911678
FIX 818 1.4950295690e-04 861.3546 1.4950295690e-04 1.031458
FIX 819 2.2651503210e-04 1305.0562 2.2651503210e-04 0.746887
FIX 820 3.8342582092e-04 2209.0906 3.8342582092e-04 1.027457
FIX 821 2.6537506180e-04 1528.9465 2.6537506180e-04 0.994449
FIX 822 -3.2731933076e-04 -1885.8356 -3.2731933076e-04 1.079970
FIX 823 3.4146981367e-04 1967.3630 3.4146981367e-04 0.975944
FIX 824 -4.5198122725e-04 -2604.0695 -4.5198122725e-04 0.967192
FIX 825 4.0954346435e-04 2359.5662 4.0954346435e-04 0.972443
FIX 826 -1.4300926894e-04 -823.9415 -1.4300926894e-04 0.935684
FIX 827 -6.5138795897e-04 -3752.9424 -6.5138795897e-04 0.834409
FIX 828 1.1487913173e-04 661.8709 1.1487913173e-04 1.009702
FIX 829 -8.8971803989e-04 -5126.0704 -8.8971803989e-04 0.833158
FIX 830 -5.1425203554e-04 -2962.8400 -5.1425203554e-04 0.811653
FIX 831 -5.2912818086e-04 -3048.5482 -5.2912818086e-04 0.875919
FIX 832 4.1109686517e-04 2368.5161 4.1109686517e-04 0.885921
FIX 833 1.7185626658e-04 990.1421 1.7185626658e-04 0.925431
FIX 834 -4.0557099147e-04 -2336.6790 -4.0557099147e-04 0.912178
FIX 835 2.3037200291e-04 1327.2779 2.3037200291e-04 0.949437
FIX 836 1.2608185794e-05 72.6415 1.2608185794e-05 0.769392
FIX 837 -2.6315376445e-05 -151.6149 -2.6315376445e-05 1.056214
FIX 838 9.2004998021e-04 5300.8266 9.2004998021e-04 0.949437
FIX 839 4.2445667996e-05 244.5488 4.2445667996e-05 0.937434
FIX 840 2.5676500624e-04 1479.3400 2.5676500624e-04 0.791898
FIX 841 -3.0625821870e-04 -1764.4929 -3.0625821870e-04 1.154989
FIX 842 5.1314679200e-05 295.6472 5.1314679200e-05 0.881170
FIX 843 4.6414877084e-04 2674.1723 4.6414877084e-04 1.069717
FIX 844 -6.1964464299e-04 -3570.0547 -6.1964464299e-04 0.922931
FIX 845 5.7085202198e-04 3288.9382 5.7085202198e-04 1.105726
FIX 846 -1.8789507942e-04 -1082.5490 -1.8789507942e-04 0.843411
FIX 847 2.3411067315e-04 1348.8181 2.3411067315e-04 0.847912
FIX 848 -4.0978632944e-04 -2360.9655 -4.0978632944e-04 1.005951
FIX 849 -1.8266191317e-04 -1052.3984 -1.8266191317e-04 0.990198
FIX 850 3.4160073868e-05 196.8117 3.4160073868e-05 0.970693
FIX 851 7.3589069350e-05 423.9801 7.3589069350e-05 0.897174
FIX 852 9.1721863591e-04 5284.5139 9.1721863591e-04 1.124731
FIX 853 1.6271358761e-05 93.7467 1.6271358761e-05 0.988447
FIX 854 -9.8519196854e-07 -5.6761 -9.8519196854e-07 0.969192
FIX 855 -2.0409186064e-04 -1175.8661 -2.0409186064e-04 0.916179
FIX 856 8.3147392238e-04 4790.4996 8.3147392238e-04 0.882421
FIX 857 2.9616522941e-04 1706.3426 2.9616522941e-04 0.855414
FIX 858 -1.4216361824e-04 -819.0693 -1.4216361824e-04 0.737634
FIX 859 -8.1627188399e-05 -470.2914 -8.1627188399e-05 0.918680
FIX 860 4.1704925698e-04 2402.8105 4.1704925698e-04 1.018455
FIX 861 4.7823779100e-04 2755.3455 4.7823779100e-04 0.987447
FIX 862 2.1836178521e-04 1258.0816 2.1836178521e-04 1.199000
FIX 863 6.9716501922e-05 401.6685 6.9716501922e-05 0.953688
FIX 864 -7.6449859537e-05 -440.4624 -7.6449859537e-05 0.915179
FIX 865 -5.1336324658e-04 -2957.7192 -5.1336324658e-04 0.911678
FIX 866 4.6204215498e-04 2662.0351 4.6204215498e-04 0.894674
FIX 867 4.1686611301e-04 2401.7554 4.1686611301e-04 1.009202
FIX 868 -5.5822226808e-04 -3216.1725 -5.5822226808e-04 1.009202
FIX 869 2.0128942798e-04 1159.7200 2.0128942798e-04 1.036459
FIX 870 1.7674597541e-04 1018.3140 1.7674597541e-04 0.958940
FIX 871 1.7042374599e-04 981.8887 1.7042374599e-04 0.865666
FIX 872 6.6140855834e-04 3810.6756 6.6140855834e-04 1.017704
FIX 873 -1.2742998147e-04 -734.1821 -1.2742998147e-04 0.834159
FIX 874 1.6574486690e-04 954.9316 1.6574486690e-04 0.925431
FIX 875 5.2402522961e-04 3019.1478 5.2402522961e-04 0.955439
FIX 876 -1.1469065496e-03 -6607.8505 -1.1469065496e-03 1.000450
FIX 877 3.6307926036e-04 2091.8648 3.6307926036e-04 0.943186
FIX 878 -1.8845512653e-04 -1085.7757 -1.8845512653e-04 1.130483
FIX 879 1.4772829470e-04 851.1299 1.4772829470e-04 0.851663
FIX 880 -1.7505275642e-04 -1008.5586 -1.7505275642e-04 0.820655
FIX 881 6.1618354627e-05 355.0114 6.1618354627e-05 0.920680
FIX 882 7.5405042893e-05 434.4428 7.5405042893e-05 0.890923
FIX 883 1.2049794507e-04 694.2435 1.2049794507e-04 0.829657
FIX 884 -1.4433610693e-04 -831.5860 -1.4433610693e-04 1.035959
FIX 885 1.4164236244e-04 816.0661 1.4164236244e-04 0.844661
FIX 886 -7.4752413814e-04 -4306.8267 -7.4752413814e-04 0.941185
FIX 887 -4.2718984086e-04 -2461.2350 -4.2718984086e-04 0.785396
FIX 888 1.4251531126e-04 821.0956 1.4251531126e-04 1.024956
FIX 889 -2.7123989667e-05 -156.2736 -2.7123989667e-05 0.872168
FIX 890 -5.3530273014e-04 -3084.1226 -5.3530273014e-04 1.018955
FIX 891 -7.4751855580e-04 -4306.7945 -7.4751855580e-04 0.854914
FIX 892 -3.2953638854e-04 -1898.6091 -3.2953638854e-04 0.936934
FIX 893 -2.2642188237e-04 -1304.5195 -2.2642188237e-04 0.931933
FIX 894 -5.1525542362e-04 -2968.6209 -5.1525542362e-04 0.963441
FIX 895 -3.8268845663e-04 -2204.8423 -3.8268845663e-04 0.825156
FIX 896 1.1585960459e-04 667.5199 1.1585960459e-04 1.076719
FIX 897 -2.5342273880e-04 -1460.0837 -2.5342273880e-04 0.987697
FIX 898 -1.0174838314e-06 -5.8622 -1.0174838314e-06 0.906927
FIX 899 -2.1586941575e-04 -1243.7219 -2.1586941575e-04 0.806152
FIX 900 2.0670534886e-04 1190.9236 2.0670534886e-04 1.008452
FIX 901 4.1108276598e-04 2368.4349 4.1108276598e-04 1.016704
FIX 902 4.5363790347e-05 261.3614 4.5363790347e-05 0.966692
FIX 903 -2.2944687011e-04 -1321.9478 -2.2944687011e-04 0.893423
FIX 904 4.1501630579e-04 2391.0978 4.1501630579e-04 0.994949
FIX 905 3.1148121752e-04 1794.5850 3.1148121752e-04 0.899925
FIX 906 6.6622190638e-04 3838.4075 6.6622190638e-04 1.099225
FIX 907 3.6489389126e-04 2102.3197 3.6489389126e-04 0.866167
FIX 908 6.9836832854e-04 4023.6177 6.9836832854e-04 0.948687
FIX 909 -6.5737137311e-04 -3787.4156 -6.5737137311e-04 0.905676
FIX 910 -6.6073044235e-04 -3806.7687 -6.6073044235e-04 0.899675
FIX 911 1.3907349685e-04 801.2657 1.3907349685e-04 0.929432
FIX 912 1.7172371549e-04 989.3785 1.7172371549e-04 0.932933
FIX 913 -5.2363181075e-04 -3016.8811 -5.2363181075e-04 0.930183
FIX 914 1.9390602367e-04 1117.1808 1.9390602367e-04 1.035209
FIX 915 3.6826443295e-04 2121.7390 3.6826443295e-04 0.873418
FIX 916 -2.7854440048e-04 -1604.8210 -2.7854440048e-04 0.907427
FIX 917 -2.2267128128e-04 -1282.9106 -2.2267128128e-04 0.823906
FIX 918 1.4438629846e-04 831.8752 1.4438629846e-04 0.876169
FIX 919 -5.7159389304e-04 -3293.2125 -5.7159389304e-04 0.919180
FIX 920 3.1234170204e-04 1799.5427 3.1234170204e-04 0.936684
FIX 921 -2.4271000403e-04 -1398.3628 -2.4271000403e-04 0.912428
FIX 922 -1.7382444865e-04 -1001.4817 -1.7382444865e-04 0.976194
FIX 923 -1.4015668448e-04 -807.5064 -1.4015668448e-04 0.884671
FIX 924 6.1213902150e-06 35.2681 6.1213902150e-06 0.663866
FIX 925 -1.6602463782e-04 -956.5435 -1.6602463782e-04 0.845911
FIX 926 -6.9512810402e-04 -4004.9493 -6.9512810402e-04 0.979195
FIX 927 7.4805310511e-04 4309.8743 7.4805310511e-04 0.994699
FIX 928 -3.3224094773e-04 -1914.1913 -3.3224094773e-04 0.884421
FIX 929 -3.6915022899e-04 -2126.8424 -3.6915022899e-04 0.755889
FIX 930 3.5533118853e-04 2047.2247 3.5533118853e-04 0.962691
FIX 931 5.9655550581e-04 3437.0277 5.9655550581e-04 1.050463
FIX 932 3.5853874443e-04 2065.7048 3.5853874443e-04 1.053213
FIX 933 -3.8732929098e-04 -2231.5803 -3.8732929098e-04 0.883421
FIX 934 9.1573096701e-05 527.5943 9.1573096701e-05 0.997449
FIX 935 -1.3056702529e-05 -75.2256 -1.3056702529e-05 0.952688
FIX 936 2.0886517467e-04 1203.3673 2.0886517467e-04 0.903926
FIX 937 -4.1958808005e-04 -2417.4378 -4.1958808005e-04 0.636609
FIX 938 8.0064147629e-05 461.2860 8.0064147629e-05 0.861415
FIX 939 -2.7426864754e-04 -1580.1865 -2.7426864754e-04 0.834909
FIX 940 -5.2672735073e-04 -3034.7159 -5.2672735073e-04 0.965691
FIX 941 -5.5821937355e-04 -3216.1558 -5.5821937355e-04 1.013453
FIX 942 1.0038121764e-04 578.3419 1.0038121764e-04 1.021205
FIX 943 3.8161218922e-04 2198.6415 3.8161218922e-04 0.894924
FIX 944 -3.4582796692e-04 -1992.4723 -3.4582796692e-04 0.928682
FIX 945 1.4383542292e-04 828.7013 1.4383542292e-04 0.466817
FIX 946 -1.5207754435e-04 -876.1879 -1.5207754435e-04 0.942436
FIX 947 3.8850045566e-04 2238.3279 3.8850045566e-04 0.898675
FIX 948 -4.3429359320e-04 -2502.1630 -4.3429359320e-04 0.998450
FIX 949 4.4574687164e-04 2568.1505 4.4574687164e-04 0.923181
FIX 950 2.1051404798e-04 1212.8672 2.1051404798e-04 1.050963
FIX 951 2.1926231553e-04 1263.2700 2.1926231553e-04 0.979445
FIX 952 1.7634307549e-04 1015.9927 1.7634307549e-04 0.945186
FIX 953 -3.4923553261e-04 -2012.1048 -3.4923553261e-04 0.963691
FIX 954 -3.6632117452e-05 -211.0543 -3.6632117452e-05 0.898925
FIX 955 -4.6340288488e-04 -2669.8749 -4.6340288488e-04 1.096724
FIX 956 5.9528745050e-04 3429.7219 5.9528745050e-04 0.837159
FIX 957 5.0645656575e-04 2917.9267 5.0645656575e-04 0.935684
FIX 958 -3.8192631331e-04 -2200.4513 -3.8192631331e-04 0.976694
FIX 959 -3.9657868148e-04 -2284.8702 -3.9657868148e-04 0.950438
FIX 960 -2.7288493671e-04 -1572.2143 -2.7288493671e-04 0.842161
FIX 961 2.0202085069e-04 1163.9340 2.0202085069e-04 1.054464
FIX 962 2.8149831038e-04 1621.8398 2.8149831038e-04 1.070718
FIX 963 1.0769214437e-04 620.4634 1.0769214437e-04 0.934934
FIX 964 -5.2401803333e-04 -3019.1063 -5.2401803333e-04 0.874419
FIX 965 1.6474691375e-05 94.9182 1.6474691375e-05 0.735384
FIX 966 1.8436255083e-04 1062.1965 1.8436255083e-04 0.976944
FIX 967 7.3226230521e-04 4218.8963 7.3226230521e-04 0.943186
FIX 968 8.7185455615e-05 502.3151 8.7185455615e-05 0.490823
FIX 969 -5.4874054226e-04 -3161.5439 -5.4874054226e-04 0.861165
FIX 970 1.5331945826e-04 883.3432 1.5331945826e-04 0.887922
FIX 971 3.2091503198e-04 1848.9375 3.2091503198e-04 0.912678
FIX 972 2.6202365160e-07 1.5096 2.6202365160e-07 0.960940
FIX 973 1.1671847288e-04 672.4682 1.1671847288e-04 1.010703
FIX 974 -1.4997421166e-04 -864.0697 -1.4997421166e-04 0.871168
FIX 975 -4.2275818681e-04 -2435.7023 -4.2275818681e-04 0.905676
FIX 976 -8.3997545499e-04 -4839.4808 -8.3997545499e-04 0.842911
FIX 977 2.7353870521e-04 1575.9809 2.7353870521e-04 1.055714
FIX 978 -3.7243161016e-04 -2145.7480 -3.7243161016e-04 0.886422
FIX 979 2.4322114536e-04 1401.3077 2.4322114536e-04 0.899925
FIX 980 2.7198662886e-04 1567.0387 2.7198662886e-04 0.986447
FIX 981 -7.4339651841e-05 -428.3046 -7.4339651841e-05 0.988447
FIX 982 2.1800605774e-04 1256.0321 2.1800605774e-04 1.015204
FIX 983 -4.7688784878e-04 -2747.5679 -4.7688784878e-04 0.915929
FIX 984 -1.3886887824e-04 -800.0868 -1.3886887824e-04 0.891923
FIX 985 -2.6566076841e-04 -1530.5926 -2.6566076841e-04 0.866917
FIX 986 -5.1928113398e-04 -2991.8149 -5.1928113398e-04 0.649862
FIX 987 5.4213644056e-04 3123.4947 5.4213644056e-04 0.939185
FIX 988 8.5866163049e-04 4947.1403 8.5866163049e-04 0.943186
FIX 989 5.7316441355e-04 3302.2610 5.7316441355e-04 0.917179
FIX 990 6.5540090851e-05 377.6063 6.5540090851e-05 0.999700
FIX 991 5.5997799229e-05 322.6288 5.5997799229e-05 0.947187
FIX 992 9.0978763375e-04 5241.7005 9.0978763375e-04 0.914929
FIX 993 -1.1810256815e-04 -680.4426 -1.1810256815e-04 0.949437
FIX 994 3.8048061527e-04 2192.1219 3.8048061527e-04 0.949937
FIX 995 3.4839281793e-04 2007.2495 3.4839281793e-04 1.011703
FIX 996 6.8598237493e-05 395.2257 6.8598237493e-05 1.030708
FIX 997 6.2326228624e-04 3590.8976 6.2326228624e-04 0.891423
FIX 998 3.4557217136e-04 1990.9985 3.4557217136e-04 0.791148
FIX 999 -1.6115641213e-04 -928.4954 -1.6115641213e-04 0.991448
FIX 1000 1.2145395729e-04 699.7515 1.2145395729e-04 0.826157
FIX 1001 4.7837942073e-04 2756.1615 4.7837942073e-04 1.019205
FIX 1002 1.6372522783e-04 943.2955 1.6372522783e-04 1.023206
FIX 1003 -3.8435459799e-04 -2214.4417 -3.8435459799e-04 1.007952
FIX 1004 6.8911159853e-05 397.0285 6.8911159853e-05 0.790898
FIX 1005 4.6234273578e-06 26.6377 4.6234273578e-06 0.873418
FIX 1006 -1.4861709088e-04 -856.2507 -1.4861709088e-04 0.977944
FIX 1007 -3.0510608706e-04 -1757.8550 -3.0510608706e-04 0.813153
FIX 1008 -3.3112103126e-04 -1907.7389 -3.3112103126e-04 0.983446
FIX 1009 3.9251737813e-04 2261.4712 3.9251737813e-04 0.858165
FIX 1010 7.3505372007e-04 4234.9789 7.3505372007e-04 0.958940
FIX 1011 -2.5859426629e-04 -1489.8792 -2.5859426629e-04 0.866417
FIX 1012 -4.7293018041e-04 -2724.7660 -4.7293018041e-04 1.043211
FIX 1013 6.0336959476e-04 3476.2868 6.0336959476e-04 0.919430
FIX 1014 -8.0245954872e-04 -4623.3346 -8.0245954872e-04 0.962441
FIX 1015 -3.3242709948e-04 -1915.2638 -3.3242709948e-04 0.873418
FIX 1016 -7.7913640036e-05 -448.8959 -7.7913640036e-05 0.920180
FIX 1017 -1.6800667222e-04 -967.9629 -1.6800667222e-04 0.890173
FIX 1018 5.5282416527e-04 3185.0716 5.5282416527e-04 1.077469
FIX 1019 4.2108764305e-05 242.6078 4.2108764305e-05 1.000950
FIX 1020 -3.1696768037e-04 -1826.1950 -3.1696768037e-04 0.783396
FIX 1021 1.1898964309e-04 685.5535 1.1898964309e-04 1.017704
FIX 1022 -2.7275004258e-04 -1571.4371 -2.7275004258e-04 0.999450
FIX 1023 -3.3448838416e-04 -1927.1398 -3.3448838416e-04 0.896674
FIX 1024 -7.4802931296e-05 -430.9737 -7.4802931296e-05 0.872668
FIX 1025 -3.2004215515e-04 -1843.9085 -3.2004215515e-04 0.897674
FIX 1026 3.1690244908e-04 1825.8192 3.1690244908e-04 0.844911
FIX 1027 -1.4565097672e-04 -839.1615 -1.4565097672e-04 0.808902
FIX 1028 -1.3751851491e-04 -792.3067 -1.3751851491e-04 0.996949
FIX 1029 4.1687536467e-04 2401.8087 4.1687536467e-04 0.776394
FIX 1030 5.3971222623e-04 3109.5277 5.3971222623e-04 1.053213
FIX 1031 -5.9240284154e-04 -3413.1023 -5.9240284154e-04 0.974694
FIX 1032 -7.0631226850e-05 -406.9386 -7.0631226850e-05 0.871418
FIX 1033 -2.7252656620e-05 -157.0150 -2.7252656620e-05 0.903676
FIX 1034 -1.9021278245e-04 -1095.9024 -1.9021278245e-04 1.040710
FIX 1035 1.6956249031e-04 976.9267 1.6956249031e-04 0.911928
FIX 1036 1.4511197201e-04 836.0561 1.4511197201e-04 0.881170
FIX 1037 -8.1326075411e-04 -4685.5652 -8.1326075411e-04 0.869167
FIX 1038 -4.9711031236e-04 -2864.0787 -4.9711031236e-04 0.868667
FIX 1039 -1.7449987384e-04 -1005.3732 -1.7449987384e-04 0.989697
FIX 1040 -6.5428721881e-05 -376.9646 -6.5428721881e-05 0.798400
FIX 1041 5.3382298964e-04 3075.5971 5.3382298964e-04 0.859415
FIX 1042 1.2218221245e-05 70.3947 1.2218221245e-05 1.005201
FIX 1043 1.0188550540e-04 587.0088 1.0188550540e-04 0.870918
FIX 1044 1.6911190958e-05 97.4331 1.6911190958e-05 1.041210
FIX 1045 -1.7564250677e-04 -1011.9564 -1.7564250677e-04 0.780145
FIX 1046 1.4762361620e-04 850.5268 1.4762361620e-04 0.916179
FIX 1047 5.5395337349e-04 3191.5774 5.5395337349e-04 1.035959
FIX 1048 -6.0106905995e-05 -346.3032 -6.0106905995e-05 1.012203
FIX 1049 5.2154921798e-04 3004.8823 5.2154921798e-04 0.897424
FIX 1050 3.4199003869e-05 197.0360 3.4199003869e-05 0.989447
FIX 1051 3.2740691930e-04 1886.3402 3.2740691930e-04 0.781145
FIX 1052 2.7743370827e-04 1598.4218 2.7743370827e-04 0.860415
FIX 1053 -8.6546839021e-05 -498.6357 -8.6546839021e-05 0.913428
FIX 1054 5.8191689459e-04 3352.6880 5.8191689459e-04 0.987447
FIX 1055 1.9958922122e-04 1149.9243 1.9958922122e-04 0.861165
FIX 1056 -4.3643842150e-04 -2514.5203 -4.3643842150e-04 0.948187
FIX 1057 -4.1263995131e-04 -2377.4065 -4.1263995131e-04 0.956189
FIX 1058 1.0219388780e-05 58.8785 1.0219388780e-05 1.054714
FIX 1059 2.4512618015e-04 1412.2835 2.4512618015e-04 0.948687
FIX 1060 2.2345969009e-04 1287.4529 2.2345969009e-04 0.998450
FIX 1061 4.6107669125e-04 2656.4726 4.6107669125e-04 0.857414
FIX 1062 2.5282053300e-04 1456.6141 2.5282053300e-04 1.006452
FIX 1063 -2.0554578497e-04 -1184.2428 -2.0554578497e-04 0.950188
FIX 1064 -1.5169942338e-04 -874.0094 -1.5169942338e-04 0.911928
FIX 1065 9.3770771410e-05 540.2561 9.3770771410e-05 0.943936
FIX 1066 6.7341528945e-04 3879.8519 6.7341528945e-04 0.973943
FIX 1067 5.2631984539e-05 303.2368 5.2631984539e-05 0.840660
FIX 1068 -9.8734133398e-05 -568.8523 -9.8734133398e-05 0.944936
FIX 1069 -1.3875548344e-04 -799.4335 -1.3875548344e-04 1.044211
FIX 1070 -4.5602549092e-05 -262.7370 -4.5602549092e-05 0.852413
FIX 1071 -1.6400571747e-04 -944.9116 -1.6400571747e-04 0.893923
FIX 1072 -1.4031426466e-04 -808.4143 -1.4031426466e-04 0.895674
FIX 1073 1.6791893419e-05 96.7457 1.6791893419e-05 1.016704
FIX 1074 -7.0242191606e-04 -4046.9723 -7.0242191606e-04 1.200000
FIX 1075 -3.3177678268e-04 -1911.5170 -3.3177678268e-04 0.937184
FIX 1076 2.6937423851e-04 1551.9876 2.6937423851e-04 1.122481
FIX 1077 4.0207529570e-04 2316.5387 4.0207529570e-04 0.877919
FIX 1078 1.1795029269e-04 679.5653 1.1795029269e-04 1.013703
FIX 1079 2.9294484164e-04 1687.7885 2.9294484164e-04 0.816404
FIX 1080 -8.7797914061e-04 -5058.4373 -8.7797914061e-04 0.854664
FIX 1081 5.9761283832e-04 3443.1195 5.9761283832e-04 1.010703
FIX 1082 -3.8650315320e-04 -2226.8205 -3.8650315320e-04 0.899425
FIX 1083 -2.5661452920e-04 -1478.4731 -2.5661452920e-04 0.995699
FIX 1084 3.7541365341e-04 2162.9289 3.7541365341e-04 0.997699
FIX 1085 -1.7313354300e-04 -997.5011 -1.7313354300e-04 0.854914
FIX 1086 -3.3406681742e-04 -1924.7109 -3.3406681742e-04 0.970193
FIX 1087 3.4936266443e-04 2012.8373 3.4936266443e-04 0.965691
FIX 1088 3.5857468339e-04 2065.9119 3.5857468339e-04 0.955189
FIX 1089 -2.6687385706e-04 -1537.5817 -2.6687385706e-04 0.814154
FIX 1090 -8.5537492594e-04 -4928.2041 -8.5537492594e-04 0.999700
FIX 1091 2.4789385109e-04 1428.2293 2.4789385109e-04 0.854164
FIX 1092 1.9580629176e-04 1128.1291 1.9580629176e-04 0.945186
FIX 1093 3.6686587931e-04 2113.6813 3.6686587931e-04 1.008202
FIX 1094 -5.2421600347e-04 -3020.2469 -5.2421600347e-04 0.840410
FIX 1095 9.2805539824e-05 534.6949 9.2805539824e-05 0.886922
FIX 1096 -1.6098766293e-05 -92.7523 -1.6098766293e-05 0.947937
FIX 1097 -2.8386549864e-04 -1635.4783 -2.8386549864e-04 0.905176
FIX 1098 2.4909240755e-04 1435.1347 2.4909240755e-04 0.836159
FIX 1099 -2.1983413106e-04 -1266.5645 -2.1983413106e-04 0.900675
FIX 1100 1.8011687164e-04 1037.7353 1.8011687164e-04 0.993948
FIX 1101 4.5528604791e-04 2623.1101 4.5528604791e-04 0.963941
FIX 1102 -4.5323768709e-04 -2611.3085 -4.5323768709e-04 0.929682
FIX 1103 1.1427652062e-04 658.3990 1.1427652062e-04 0.813403
FIX 1104 2.8123960735e-04 1620.3493 2.8123960735e-04 1.051213
FIX 1105 -2.8479711411e-05 -164.0846 -2.8479711411e-05 1.015454
FIX 1106 4.2686065830e-04 2459.3385 4.2686065830e-04 0.708877
FIX 1107 -3.2321188381e-04 -1862.1707 -3.2321188381e-04 0.973443
FIX 1108 -1.8976309123e-04 -1093.3115 -1.8976309123e-04 0.791148
FIX 1109 5.6117624558e-04 3233.1917 5.6117624558e-04 0.852913
FIX 1110 -5.6320533527e-04 -3244.8822 -5.6320533527e-04 0.949937
FIX 1111 4.4942895740e-04 2589.3647 4.4942895740e-04 0.723131
FIX 1112 1.0841628270e-04 624.6355 1.0841628270e-04 1.065216
FIX 1113 4.6488465196e-05 267.8412 4.6488465196e-05 1.032208
FIX 1114 2.7547547138e-04 1587.1395 2.7547547138e-04 0.928682
FIX 1115 6.9794903612e-04 4021.2020 6.9794903612e-04 0.895924
FIX 1116 -5.4249015365e-04 -3125.5326 -5.4249015365e-04 0.968442
FIX 1117 -6.3346693839e-04 -3649.6913 -6.3346693839e-04 0.931183
FIX 1118 1.4306426951e-04 824.2584 1.4306426951e-04 0.883671
FIX 1119 -5.1970250903e-04 -2994.2426 -5.1970250903e-04 0.967192
FIX 1120 1.0858822262e-04 625.6262 1.0858822262e-04 0.920430
FIX 1121 3.6977755591e-05 213.0457 3.6977755591e-05 0.965441
FIX 1122 6.3528075412e-04 3660.1415 6.3528075412e-04 0.880420
FIX 1123 9.0808759261e-05 523.1906 9.0808759261e-05 0.917929
FIX 1124 1.6688417723e-05 96.1496 1.6688417723e-05 0.685621
FIX 1125 3.1985596050e-04 1842.8357 3.1985596050e-04 0.800650
FIX 1126 -1.3842685698e-04 -797.5401 -1.3842685698e-04 0.862166
FIX 1127 2.3201094202e-04 1336.7206 2.3201094202e-04 0.765391
FIX 1128 -1.8214753573e-04 -1049.4348 -1.8214753573e-04 0.896424
FIX 1129 -5.0328390178e-04 -2899.6476 -5.0328390178e-04 0.925431
FIX 1130 -3.2632631289e-05 -188.0114 -3.2632631289e-05 1.028457
FIX 1131 1.9194283854e-05 110.5870 1.9194283854e-05 0.794149
FIX 1132 7.0450441532e-04 4058.9705 7.0450441532e-04 0.981695
FIX 1133 -8.1940960338e-04 -4720.9916 -8.1940960338e-04 1.026207
FIX 1134 -8.0176600242e-04 -4619.3387 -8.0176600242e-04 0.874419
FIX 1135 -4.2024107081e-04 -2421.2000 -4.2024107081e-04 0.841410
FIX 1136 -2.2635988093e-04 -1304.1623 -2.2635988093e-04 0.977444
FIX 1137 2.5514754662e-04 1470.0211 2.5514754662e-04 1.000700
FIX 1138 3.7221033736e-04 2144.4731 3.7221033736e-04 0.813153
FIX 1139 -1.2697413754e-04 -731.5558 -1.2697413754e-04 0.686122
FIX 1140 7.4727288842e-04 4305.3791 7.4727288842e-04 0.859415
FIX 1141 -5.1908442293e-04 -2990.6815 -5.1908442293e-04 0.969692
FIX 1142 -7.9037645466e-04 -4553.7184 -7.9037645466e-04 0.935184
FIX 1143 3.5082362155e-04 2021.2545 3.5082362155e-04 0.853913
FIX 1144 -1.0596973725e-03 -6105.3987 -1.0596973725e-03 0.998450
FIX 1145 -7.7478513618e-04 -4463.8897 -7.7478513618e-04 0.831908
FIX 1146 -1.2701824758e-04 -731.8099 -1.2701824758e-04 1.027207
FIX 1147 -2.7477231842e-04 -1583.0883 -2.7477231842e-04 0.898175
FIX 1148 8.3214525043e-04 4794.3674 8.3214525043e-04 0.902426
FIX 1149 2.0627866565e-04 1188.4652 2.0627866565e-04 0.907677
FIX 1150 6.1518065635e-04 3544.3357 6.1518065635e-04 0.953688
FIX 1151 -1.5060546931e-04 -867.7066 -1.5060546931e-04 0.923181
FIX 1152 1.4754875692e-04 850.0955 1.4754875692e-04 1.047712
FIX 1153 -1.1529514843e-04 -664.2678 -1.1529514843e-04 0.946937
FIX 1154 -3.0258617789e-05 -174.3337 -3.0258617789e-05 0.723381
FIX 1155 2.3755311116e-04 1368.6516 2.3755311116e-04 0.919180
FIX 1156 2.6772039341e-04 1542.4590 2.6772039341e-04 0.984196
FIX 1157 -6.0105042067e-05 -346.2925 -6.0105042067e-05 0.963691
FIX 1158 2.8815646688e-04 1660.2005 2.8815646688e-04 0.925181
FIX 1159 -2.1518046744e-04 -1239.7526 -2.1518046744e-04 0.963691
FIX 1160 -5.1460576707e-05 -296.4878 -5.1460576707e-05 0.909927
FIX 1161 7.7511516916e-04 4465.7912 7.7511516916e-04 0.710128
FIX 1162 -7.9843904449e-05 -460.0171 -7.9843904449e-05 0.994199
FIX 1163 1.9569912336e-04 1127.5117 1.9569912336e-04 0.927182
FIX 1164 2.7510257588e-04 1584.9911 2.7510257588e-04 0.962941
FIX 1165 -7.2413587381e-04 -4172.0763 -7.2413587381e-04 1.043211
FIX 1166 5.0316045443e-04 2898.9363 5.0316045443e-04 0.978195
FIX 1167 9.4515401673e-04 5445.4623 9.4515401673e-04 0.775144
FIX 1168 1.7749957966e-04 1022.6558 1.7749957966e-04 0.969692
FIX 1169 2.8459445403e-04 1639.6781 2.8459445403e-04 1.025456
FIX 1170 -2.1387818758e-04 -1232.2496 -2.1387818758e-04 0.927432
FIX 1171 3.6075199983e-04 2078.4564 3.6075199983e-04 0.958690
FIX 1172 -2.9228325561e-04 -1683.9768 -2.9228325561e-04 0.903676
FIX 1173 -2.6171169673e-05 -150.7840 -2.6171169673e-05 1.001700
FIX 1174 -2.5706887810e-04 -1481.0908 -2.5706887810e-04 0.862916
FIX 1175 2.3395434694e-04 1347.9174 2.3395434694e-04 0.896924
FIX 1176 -3.4958623277e-04 -2014.1253 -3.4958623277e-04 0.885921
FIX 1177 5.3249659123e-05 306.7955 5.3249659123e-05 0.831408
FIX 1178 -7.4121897287e-04 -4270.4998 -7.4121897287e-04 0.967192
FIX 1179 2.1485660057e-04 1237.8866 2.1485660057e-04 1.093473
FIX 1180 -4.7243762125e-04 -2721.9281 -4.7243762125e-04 0.863416
FIX 1181 -1.9323536225e-05 -111.3317 -1.9323536225e-05 0.762641
FIX 1182 4.3627869095e-04 2513.6000 4.3627869095e-04 0.944686
FIX 1183 8.7614626368e-04 5047.8773 8.7614626368e-04 0.829407
FIX 1184 1.5991865560e-04 921.3641 1.5991865560e-04 0.962191
FIX 1185 -8.9645841634e-06 -51.6490 -8.9645841634e-06 1.017704
FIX 1186 1.4492504553e-04 834.9791 1.4492504553e-04 0.878420
FIX 1187 5.2797899027e-05 304.1927 5.2797899027e-05 0.935184
FIX 1188 5.0028049796e-05 288.2344 5.0028049796e-05 0.976444
FIX 1189 1.8594228773e-04 1071.2981 1.8594228773e-04 0.821155
FIX 1190 -1.4825374807e-04 -854.1573 -1.4825374807e-04 0.984946
FIX 1191 9.1130865570e-04 5250.4638 9.1130865570e-04 0.872918
FIX 1192 -2.4321070230e-04 -1401.2475 -2.4321070230e-04 0.923181
FIX 1193 -6.0911251344e-05 -350.9374 -6.0911251344e-05 0.942686
FIX 1194 -9.0116803582e-04 -5192.0391 -9.0116803582e-04 0.992198
FIX 1195 4.9168004764e-04 2832.7925 4.9168004764e-04 0.976194
FIX 1196 -2.7889071180e-04 -1606.8163 -2.7889071180e-04 0.885171
FIX 1197 1.2412497622e-04 715.1405 1.2412497622e-04 0.947187
FIX 1198 7.1442356079e-04 4116.1192 7.1442356079e-04 1.024206
FIX 1199 -3.2989335289e-04 -1900.6657 -3.2989335289e-04 1.114479
FIX 1200 -1.5558617974e-04 -896.4028 -1.5558617974e-04 0.847162
FIX 1201 2.4789886304e-04 1428.2581 2.4789886304e-04 0.945436
FIX 1202 -9.8804294856e-04 -5692.5650 -9.8804294856e-04 0.976944
FIX 1203 -5.8662552120e-04 -3379.8165 -5.8662552120e-04 0.899175
FIX 1204 -3.4164676136e-04 -1968.3824 -3.4164676136e-04 0.884671
FIX 1205 4.6087140160e-04 2655.2898 4.6087140160e-04 1.152238
FIX 1206 7.0286769960e-05 404.9541 7.0286769960e-05 0.899175
FIX 1207 -1.3828252352e-04 -796.7085 -1.3828252352e-04 0.855164
FIX 1208 1.0931010661e-04 629.7853 1.0931010661e-04 1.118980
FIX 1209 1.5541436338e-05 89.5413 1.5541436338e-05 0.789897
FIX 1210 -1.6140337071e-04 -929.9183 -1.6140337071e-04 0.958190
FIX 1211 5.2499022039e-04 3024.7075 5.2499022039e-04 1.010703
FIX 1212 -2.1800400457e-04 -1256.0203 -2.1800400457e-04 0.870918
FIX 1213 -5.5961791682e-04 -3224.2134 -5.5961791682e-04 0.969442
FIX 1214 4.4492165234e-04 2563.3961 4.4492165234e-04 0.725631
FIX 1215 -5.0374634236e-05 -290.2312 -5.0374634236e-05 0.992448
FIX 1216 -6.5611455659e-05 -378.0174 -6.5611455659e-05 0.747137
FIX 1217 4.3006121846e-05 247.7778 4.3006121846e-05 0.821405
FIX 1218 8.6017233457e-04 4955.8442 8.6017233457e-04 0.908177
FIX 1219 2.2918744643e-04 1320.4532 2.2918744643e-04 1.060465
FIX 1220 9.7033093568e-06 55.9052 9.7033093568e-06 0.908677
FIX 1221 -5.0281167866e-04 -2896.9269 -5.0281167866e-04 0.995199
FIX 1222 -1.5707384400e-04 -904.9739 -1.5707384400e-04 0.951438
FIX 1223 -1.3484642480e-05 -77.6912 -1.3484642480e-05 1.122981
FIX 1224 2.5752084736e-04 1483.6948 2.5752084736e-04 0.870918
FIX 1225 4.3093073022e-04 2482.7880 4.3093073022e-04 1.015954
FIX 1226 -4.7679486525e-04 -2747.0322 -4.7679486525e-04 0.894424
FIX 1227 8.6820455263e-05 500.2121 8.6820455263e-05 0.888672
FIX 1228 3.2079045048e-04 1848.2197 3.2079045048e-04 0.982946
FIX 1229 1.0161840584e-04 585.4699 1.0161840584e-04 0.973443
FIX 1230 -3.4916773833e-04 -2011.7142 -3.4916773833e-04 0.896674
FIX 1231 1.4988264866e-04 863.5421 1.4988264866e-04 0.896424
FIX 1232 -5.8874849347e-04 -3392.0480 -5.8874849347e-04 1.038960
FIX 1233 6.0856397503e-06 35.0621 6.0856397503e-06 0.974944
FIX 1234 8.6167554798e-05 496.4505 8.6167554798e-05 0.940435
FIX 1235 7.2835132613e-04 4196.3634 7.2835132613e-04 0.974444
FIX 1236 1.8026212878e-04 1038.5721 1.8026212878e-04 0.991948
FIX 1237 -3.0415439232e-04 -1752.3718 -3.0415439232e-04 1.038210
FIX 1238 -7.7769970008e-04 -4480.6818 -7.7769970008e-04 1.006452
FIX 1239 -7.1816677347e-04 -4137.6855 -7.1816677347e-04 0.840660
FIX 1240 1.0000915055e-04 576.1982 1.0000915055e-04 0.823656
FIX 1241 1.5641813626e-04 901.1961 1.5641813626e-04 0.933933
FIX 1242 -1.0183802430e-04 -586.7352 -1.0183802430e-04 1.008202
FIX 1243 -5.8927321786e-04 -3395.0711 -5.8927321786e-04 0.911678
FIX 1244 3.8291406719e-04 2206.1422 3.8291406719e-04 0.962691
FIX 1245 -5.4608915064e-05 -314.6268 -5.4608915064e-05 0.844411
FIX 1246 -6.3260401167e-04 -3644.7195 -6.3260401167e-04 0.833658
FIX 1247 -1.0710955932e-04 -617.1069 -1.0710955932e-04 0.919180
FIX 1248 -4.0378530701e-04 -2326.3909 -4.0378530701e-04 1.153238
FIX 1249 6.2596251595e-04 3606.4549 6.2596251595e-04 0.910928
FIX 1250 -1.0833691624e-04 -624.1783 -1.0833691624e-04 0.983196
FIX 1251 1.5793634485e-04 909.9431 1.5793634485e-04 0.884171
FIX 1252 -4.9944993075e-04 -2877.5583 -4.9944993075e-04 0.902676
FIX 1253 3.2130497917e-04 1851.1842 3.2130497917e-04 0.813903
FIX 1254 -4.3652259120e-04 -2515.0053 -4.3652259120e-04 1.005201
FIX 1255 -4.0609303467e-04 -2339.6867 -4.0609303467e-04 0.890173
FIX 1256 3.9762474837e-04 2290.8971 3.9762474837e-04 0.983446
FIX 1257 1.0355820947e-04 596.6460 1.0355820947e-04 0.878170
FIX 1258 4.9135858048e-05 283.0940 4.9135858048e-05 0.940435
FIX 1259 -5.5686863697e-06 -32.0837 -5.5686863697e-06 0.917929
FIX 1260 5.8030508236e-04 3343.4016 5.8030508236e-04 0.981445
FIX 1261 -6.6322646049e-05 -382.1149 -6.6322646049e-05 0.840660
FIX 1262 -3.4494110389e-04 -1987.3626 -3.4494110389e-04 1.056714
FIX 1263 1.2623272304e-05 72.7284 1.2623272304e-05 1.075219
FIX 1264 4.4124518494e-05 254.2214 4.4124518494e-05 0.922681
FIX 1265 6.4450710410e-04 3713.2987 6.4450710410e-04 0.829157
FIX 1266 -7.8497572216e-04 -4522.6023 -7.8497572216e-04 0.888172
FIX 1267 3.1434919515e-04 1811.1087 3.1434919515e-04 0.867667
FIX 1268 3.5254451897e-04 2031.1694 3.5254451897e-04 1.079970
FIX 1269 4.5331651135e-04 2611.7627 4.5331651135e-04 0.903676
FIX 1270 2.7053813714e-04 1558.6933 2.7053813714e-04 1.137984
FIX 1271 -3.9942693790e-04 -2301.2803 -3.9942693790e-04 0.875919
FIX 1272 -2.0916764848e-04 -1205.1100 -2.0916764848e-04 0.961440
FIX 1273 -8.4118627393e-05 -484.6457 -8.4118627393e-05 0.953938
FIX 1274 -3.1276010223e-04 -1801.9533 -3.1276010223e-04 1.126982
FIX 1275 1.0358472050e-04 596.7987 1.0358472050e-04 0.935684
FIX 1276 -3.3432793726e-04 -1926.2154 -3.3432793726e-04 1.018705
FIX 1277 4.9962308477e-04 2878.5559 4.9962308477e-04 0.897924
FIX 1278 5.4764806971e-04 3155.2497 5.4764806971e-04 0.940185
FIX 1279 5.9400254683e-04 3422.3189 5.9400254683e-04 0.928682
FIX 1280 -1.0097091684e-03 -5817.3939 -1.0097091684e-03 1.035459
FIX 1281 3.8554647125e-04 2221.3086 3.8554647125e-04 1.071468
FIX 1282 1.8694095903e-04 1077.0519 1.8694095903e-04 0.945436
FIX 1283 2.9741829803e-04 1713.5621 2.9741829803e-04 1.200000
FIX 1284 3.8954434153e-06 22.4434 3.8954434153e-06 0.905926
FIX 1285 -7.6574297349e-05 -441.1794 -7.6574297349e-05 0.966942
FIX 1286 -3.1266579236e-04 -1801.4099 -3.1266579236e-04 0.923431
FIX 1287 -1.6418790915e-04 -945.9613 -1.6418790915e-04 0.961940
FIX 1288 5.5749416406e-04 3211.9775 5.5749416406e-04 0.858665
FIX 1289 -1.7163441686e-04 -988.8640 -1.7163441686e-04 0.979445
FIX 1290 -1.4849909697e-04 -855.5709 -1.4849909697e-04 1.001450
FIX 1291 2.0174761910e-04 1162.3598 2.0174761910e-04 0.826157
FIX 1292 1.1216131076e-04 646.2123 1.1216131076e-04 0.859415
FIX 1293 3.9118888782e-05 225.3817 3.9118888782e-05 0.864916
FIX 1294 5.1357137013e-04 2958.9183 5.1357137013e-04 0.860665
FIX 1295 8.3044412652e-05 478.4566 8.3044412652e-05 0.844161
FIX 1296 4.3742518307e-04 2520.2055 4.3742518307e-04 1.056464
FIX 1297 -7.0877657695e-05 -408.3584 -7.0877657695e-05 0.831408
FIX 1298 -3.4046620843e-04 -1961.5807 -3.4046620843e-04 0.840410
FIX 1299 -9.2900698329e-05 -535.2432 -9.2900698329e-05 1.020205
FIX 1300 -3.1859300853e-04 -1835.5593 -3.1859300853e-04 1.004701
FIX 1301 2.4154018118e-04 1391.6229 2.4154018118e-04 0.831658
FIX 1302 7.7283958095e-05 445.2680 7.7283958095e-05 0.885671
FIX 1303 -2.9706882282e-04 -1711.5487 -2.9706882282e-04 1.030958
FIX 1304 2.0425133091e-04 1176.7849 2.0425133091e-04 1.044461
FIX 1305 -1.3602490977e-05 -78.3701 -1.3602490977e-05 0.972943
FIX 1306 1.4945780001e-04 861.0944 1.4945780001e-04 0.958690
FIX 1307 5.1505733485e-04 2967.4797 5.1505733485e-04 0.631608
FIX 1308 7.1564896142e-04 4123.1793 7.1564896142e-04 1.112978
FIX 1309 -2.1584471333e-04 -1243.5796 -2.1584471333e-04 0.976194
FIX 1310 2.4665901140e-05 142.1115 2.4665901140e-05 1.006202
FIX 1311 -6.5642667646e-05 -378.1973 -6.5642667646e-05 0.847912
FIX 1312 -3.6131777887e-04 -2081.7161 -3.6131777887e-04 0.990698
FIX 1313 -3.0753391713e-04 -1771.8428 -3.0753391713e-04 0.916679
FIX 1314 -1.8126657936e-04 -1044.3592 -1.8126657936e-04 0.872418
FIX 1315 4.3633609452e-04 2513.9308 4.3633609452e-04 0.867417
FIX 1316 1.3111422598e-04 755.4087 1.3111422598e-04 1.061215
FIX 1317 6.2055909052e-05 357.5323 6.2055909052e-05 1.027207
FIX 1318 -5.9148867606e-04 -3407.8354 -5.9148867606e-04 0.760140
FIX 1319 -3.7833611973e-04 -2179.7665 -3.7833611973e-04 0.765391
FIX 1320 4.7481763258e-04 2735.6404 4.7481763258e-04 1.032958
FIX 1321 -7.2118981696e-04 -4155.1027 -7.2118981696e-04 1.035959
FIX 1322 -3.2106331651e-04 -1849.7919 -3.2106331651e-04 0.927932
FIX 1323 -1.3660115173e-04 -787.0214 -1.3660115173e-04 1.040210
FIX 1324 1.2371582435e-04 712.7832 1.2371582435e-04 0.924931
FIX 1325 -3.5475493526e-04 -2043.9046 -3.5475493526e-04 1.060215
FIX 1326 1.7637096372e-04 1016.1534 1.7637096372e-04 0.905176
FIX 1327 -2.4907191874e-04 -1435.0167 -2.4907191874e-04 0.960940
FIX 1328 3.3998746234e-04 1958.8225 3.3998746234e-04 0.782146
FIX 1329 5.0262171439e-04 2895.8324 5.0262171439e-04 0.914929
FIX 1330 1.7369621947e-04 1000.7430 1.7369621947e-04 1.106227
FIX 1331 2.0668734404e-04 1190.8198 2.0668734404e-04 0.859165
FIX 1332 -8.7512177260e-05 -504.1975 -8.7512177260e-05 0.969442
FIX 1333 -7.2743157972e-04 -4191.0643 -7.2743157972e-04 1.069967
FIX 1334 -6.4046500658e-04 -3690.0103 -6.4046500658e-04 0.878670
FIX 1335 -7.2112522139e-06 -41.5473 -7.2112522139e-06 0.860165
FIX 1336 6.6708505461e-05 384.3381 6.6708505461e-05 1.025706
FIX 1337 -3.8353481863e-04 -2209.7186 -3.8353481863e-04 1.024206
FIX 1338 3.7262561098e-04 2146.8657 3.7262561098e-04 0.818155
FIX 1339 1.1682286703e-04 673.0697 1.1682286703e-04 0.916179
FIX 1340 8.7963214825e-04 5067.9610 8.7963214825e-04 1.097974
FIX 1341 2.4825066943e-05 143.0285 2.4825066943e-05 0.927432
FIX 1342 -2.6986407134e-04 -1554.8097 -2.6986407134e-04 0.928932
FIX 1343 -5.7221643802e-04 -3296.7993 -5.7221643802e-04 0.868667
FIX 1344 -2.5254473413e-04 -1455.0251 -2.5254473413e-04 1.047712
FIX 1345 -1.0102376823e-04 -582.0439 -1.0102376823e-04 1.150988
FIX 1346 6.5499587770e-04 3773.7293 6.5499587770e-04 0.955689
FIX 1347 1.4194690445e-04 817.8207 1.4194690445e-04 1.036459
FIX 1348 5.3299531645e-04 3070.8285 5.3299531645e-04 0.817404
FIX 1349 -4.8578745203e-04 -2798.8425 -4.8578745203e-04 0.835159
FIX 1350 -4.2547301887e-04 -2451.3437 -4.2547301887e-04 0.837159
FIX 1351 3.0973059288e-04 1784.4989 3.0973059288e-04 0.828157
FIX 1352 2.2750161216e-04 1310.7403 2.2750161216e-04 1.074719
FIX 1353 4.5322389792e-05 261.1229 4.5322389792e-05 1.017204
FIX 1354 7.2645189900e-04 4185.4199 7.2645189900e-04 0.933683
FIX 1355 -2.3064710707e-07 -1.3289 -2.3064710707e-07 0.904676
FIX 1356 1.2510645482e-05 72.0795 1.2510645482e-05 0.857164
FIX 1357 5.8488906899e-05 336.9812 5.8488906899e-05 0.985696
FIX 1358 2.2486564255e-05 129.5553 2.2486564255e-05 0.836159
FIX 1359 1.6575727797e-04 955.0031 1.6575727797e-04 0.957939
FIX 1360 -1.8850373803e-04 -1086.0558 -1.8850373803e-04 1.077969
FIX 1361 -2.1244900529e-04 -1224.0154 -2.1244900529e-04 0.936184
FIX 1362 -1.1921269371e-03 -6868.3857 -1.1921269371e-03 0.849662
FIX 1363 4.0703989636e-04 2345.1420 4.0703989636e-04 0.864666
FIX 1364 3.5985145911e-04 2073.2680 3.5985145911e-04 0.882921
FIX 1365 1.1958340724e-04 688.9744 1.1958340724e-04 0.950188
FIX 1366 -1.3774959761e-04 -793.6381 -1.3774959761e-04 0.883171
FIX 1367 3.3611520904e-04 1936.5127 3.3611520904e-04 0.864666
FIX 1368 -3.5912768183e-04 -2069.0980 -3.5912768183e-04 0.922431
FIX 1369 -3.0514212978e-04 -1758.0626 -3.0514212978e-04 0.857164
FIX 1370 -4.5476131350e-04 -2620.0868 -4.5476131350e-04 0.886172
FIX 1371 -2.6409479631e-05 -152.1570 -2.6409479631e-05 0.970693
FIX 1372 -5.1922795550e-04 -2991.5085 -5.1922795550e-04 0.974194
FIX 1373 -3.3033206729e-04 -1903.1933 -3.3033206729e-04 1.035959
FIX 1374 2.6553088476e-04 1529.8442 2.6553088476e-04 0.843911
FIX 1375 1.3788883082e-04 794.4403 1.3788883082e-04 0.894424
FIX 1376 -4.2684724955e-04 -2459.2612 -4.2684724955e-04 0.861165
FIX 1377 8.8591554506e-04 5104.1625 8.8591554506e-04 0.961190
FIX 1378 -2.8204638373e-05 -162.4998 -2.8204638373e-05 1.057714
FIX 1379 -9.7185757530e-05 -559.9314 -9.7185757530e-05 0.927932
FIX 1380 -3.4837948510e-04 -2007.1727 -3.4837948510e-04 1.020205
FIX 1381 -3.2634981356e-04 -1880.2498 -3.2634981356e-04 0.768142
FIX 1382 -5.8320276515e-05 -336.0096 -5.8320276515e-05 0.904676
FIX 1383 -5.5210206526e-04 -3180.9112 -5.5210206526e-04 0.801400
FIX 1384 7.1307248773e-04 4108.3350 7.1307248773e-04 0.871168
FIX 1385 -5.7694039105e-04 -3324.0161 -5.7694039105e-04 0.963691
FIX 1386 2.9775236464e-04 1715.4868 2.9775236464e-04 1.049462
FIX 1387 5.9261117153e-05 341.4303 5.9261117153e-05 0.932183
FIX 1388 1.7825289525e-04 1026.9960 1.7825289525e-04 1.088472
FIX 1389 -3.4052149328e-04 -1961.8993 -3.4052149328e-04 0.976694
FIX 1390 -2.9529424250e-04 -1701.3245 -2.9529424250e-04 0.856914
FIX 1391 6.8453820222e-05 394.3936 6.8453820222e-05 0.788647
FIX 1392 8.6530312556e-04 4985.4050 8.6530312556e-04 0.919180
FIX 1393 -3.6733872797e-04 -2116.4056 -3.6733872797e-04 0.939935
FIX 1394 -1.9871365143e-04 -1144.8798 -1.9871365143e-04 0.909677
FIX 1395 -1.8371671433e-04 -1058.4756 -1.8371671433e-04 0.990698
FIX 1396 1.9004805168e-05 109.4953 1.9004805168e-05 0.929682
FIX 1397 -2.7431104918e-04 -1580.4308 -2.7431104918e-04 0.793898
FIX 1398 4.3833329974e-05 252.5438 4.3833329974e-05 1.008202
FIX 1399 -3.7518646705e-05 -216.1620 -3.7518646705e-05 0.871668
FIX 1400 -5.1917055227e-05 -299.1178 -5.1917055227e-05 0.910678
FIX 1401 3.6892238840e-05 212.5530 3.6892238840e-05 0.622606
FIX 1402 -4.1088676007e-04 -2367.3056 -4.1088676007e-04 1.027957
FIX 1403 4.7989339945e-04 2764.8842 4.7989339945e-04 0.902926
FIX 1404 -3.9901056596e-04 -2298.8814 -3.9901056596e-04 0.902426
FIX 1405 -3.5485268252e-04 -2044.4678 -3.5485268252e-04 0.812653
FIX 1406 -5.0952616120e-05 -293.5612 -5.0952616120e-05 0.900675
FIX 1407 -1.4557301170e-04 -838.7124 -1.4557301170e-04 0.937434
FIX 1408 -3.5571524785e-04 -2049.4374 -3.5571524785e-04 0.693873
FIX 1409 -9.0776329409e-04 -5230.0374 -9.0776329409e-04 0.936434
FIX 1410 7.4813627247e-04 4310.3535 7.4813627247e-04 0.937684
FIX 1411 -3.4969350799e-04 -2014.7434 -3.4969350799e-04 0.827407
FIX 1412 7.2069311768e-04 4152.2410 7.2069311768e-04 0.823656
FIX 1413 -1.8345406351e-04 -1056.9623 -1.8345406351e-04 1.152488
FIX 1414 -2.2095037219e-04 -1272.9956 -2.2095037219e-04 0.971193
FIX 1415 -3.1011698760e-04 -1786.7251 -3.1011698760e-04 0.876169
FIX 1416 -2.6792789068e-04 -1543.6545 -2.6792789068e-04 0.907177
FIX 1417 -7.6483272942e-05 -440.6549 -7.6483272942e-05 0.928682
FIX 1418 4.2303894727e-04 2437.3199 4.2303894727e-04 1.000700
FIX 1419 -7.4081761711e-05 -426.8187 -7.4081761711e-05 1.062716
FIX 1420 3.7078272627e-04 2136.2480 3.7078272627e-04 1.124981
FIX 1421 4.4577620851e-04 2568.3196 4.4577620851e-04 0.920430
FIX 1422 -6.0568926149e-04 -3489.6514 -6.0568926149e-04 0.861415
FIX 1423 3.0416210014e-04 1752.4163 3.0416210014e-04 0.750388
FIX 1424 -9.2271725043e-05 -531.6194 -9.2271725043e-05 0.887672
FIX 1425 3.9843844469e-05 229.5585 3.9843844469e-05 1.009702
FIX 1426 -6.9966116599e-04 -4031.0663 -6.9966116599e-04 0.996199
FIX 1427 6.7448362615e-04 3886.0071 6.7448362615e-04 1.023706
FIX 1428 9.5129975876e-04 5480.8708 9.5129975876e-04 0.839160
FIX 1429 4.1097455500e-05 236.7811 4.1097455500e-05 0.944186
FIX 1430 7.7442535404e-05 446.1817 7.7442535404e-05 0.870918
FIX 1431 -1.1190044846e-04 -644.7094 -1.1190044846e-04 0.924681
FIX 1432 4.9219109212e-04 2835.7368 4.9219109212e-04 1.058965
FIX 1433 1.2679349227e-04 730.5150 1.2679349227e-04 0.982446
FIX 1434 -2.3744828270e-05 -136.8048 -2.3744828270e-05 0.887172
FIX 1435 -4.1413756158e-04 -2386.0349 -4.1413756158e-04 0.903426
FIX 1436 -1.2954808953e-04 -746.3855 -1.2954808953e-04 0.859915
FIX 1437 -4.1602249475e-04 -2396.8949 -4.1602249475e-04 0.877169
FIX 1438 3.0063210034e-04 1732.0783 3.0063210034e-04 0.841910
FIX 1439 -5.7827037367e-04 -3331.6787 -5.7827037367e-04 0.815154
FIX 1440 -3.9237089993e-04 -2260.6273 -3.9237089993e-04 0.901925
FIX 1441 8.0963344505e-04 4664.6667 8.0963344505e-04 0.760390
FIX 1442 -1.3311055003e-04 -766.9104 -1.3311055003e-04 0.833908
FIX 1443 4.0297314484e-04 2321.7116 4.0297314484e-04 0.888172
FIX 1444 3.0044405327e-05 173.0995 3.0044405327e-05 0.798400
FIX 1445 -1.4750358591e-05 -84.9835 -1.4750358591e-05 0.657364
FIX 1446 -2.3684856212e-04 -1364.5923 -2.3684856212e-04 0.856664
FIX 1447 -7.8750361657e-05 -453.7167 -7.8750361657e-05 1.016204
FIX 1448 -1.5516390277e-05 -89.3970 -1.5516390277e-05 0.898425
FIX 1449 1.6209961872e-04 933.9297 1.6209961872e-04 1.018705
FIX 1450 5.9969502528e-05 345.5116 5.9969502528e-05 0.922931
FIX 1451 -5.5928865896e-04 -3222.3164 -5.5928865896e-04 1.125481
FIX 1452 -1.1941243432e-04 -687.9894 -1.1941243432e-04 0.981195
FIX 1453 1.9651796349e-04 1132.2294 1.9651796349e-04 0.945686
FIX 1454 -1.9934196666e-04 -1148.4998 -1.9934196666e-04 0.994699
FIX 1455 2.2979073606e-04 1323.9290 2.2979073606e-04 0.888672
FIX 1456 -6.4985231740e-05 -374.4095 -6.4985231740e-05 1.085471
FIX 1457 -1.4379521052e-04 -828.4696 -1.4379521052e-04 1.004201
FIX 1458 -2.2780759902e-04 -1312.5032 -2.2780759902e-04 0.883421
FIX 1459 -2.5599260628e-04 -1474.8899 -2.5599260628e-04 0.975694
FIX 1460 1.3594577969e-05 78.3245 1.3594577969e-05 0.877419
FIX 1461 1.2457265850e-04 717.7198 1.2457265850e-04 0.994949
FIX 1462 5.3854344436e-04 3102.7938 5.3854344436e-04 1.020205
FIX 1463 -9.9345860843e-04 -5723.7671 -9.9345860843e-04 0.875669
FIX 1464 1.6088050038e-04 926.9058 1.6088050038e-04 0.918430
FIX 1465 -7.1927021161e-04 -4144.0430 -7.1927021161e-04 0.899925
FIX 1466 -3.6561420567e-06 -21.0647 -3.6561420567e-06 0.931183
FIX 1467 2.6714344460e-05 153.9135 2.6714344460e-05 0.821155
FIX 1468 -1.6203320124e-04 -933.5470 -1.6203320124e-04 0.955689
FIX 1469 -2.7921128853e-04 -1608.6633 -2.7921128853e-04 0.948937
FIX 1470 -9.8999267755e-05 -570.3798 -9.8999267755e-05 0.996449
FIX 1471 -3.1791305537e-04 -1831.6418 -3.1791305537e-04 0.973693
FIX 1472 1.9678006716e-04 1133.7395 1.9678006716e-04 0.939185
FIX 1473 -2.4650016816e-04 -1420.1996 -2.4650016816e-04 0.920430
FIX 1474 -3.6206894510e-04 -2086.0439 -3.6206894510e-04 0.819655
FIX 1475 8.5540589481e-04 4928.3826 8.5540589481e-04 1.044211
FIX 1476 8.5396254977e-04 4920.0668 8.5396254977e-04 1.008452
FIX 1477 4.7345505799e-04 2727.7900 4.7345505799e-04 0.921180
FIX 1478 -2.2810765990e-05 -131.4232 -2.2810765990e-05 0.958190
FIX 1479 3.7355917198e-04 2152.2444 3.7355917198e-04 0.898675
FIX 1480 6.8168878934e-04 3927.5193 6.8168878934e-04 1.129232
FIX 1481 -1.2138368387e-04 -699.3466 -1.2138368387e-04 0.934934
FIX 1482 8.4147691276e-04 4848.1314 8.4147691276e-04 0.904176
FIX 1483 -7.6802506837e-04 -4424.9419 -7.6802506837e-04 1.022706
FIX 1484 -1.5064526745e-04 -867.9359 -1.5064526745e-04 0.739885
FIX 1485 1.7020199970e-04 980.6112 1.7020199970e-04 0.865916
FIX 1486 4.4087569330e-05 254.0085 4.4087569330e-05 0.883921
FIX 1487 4.6542556496e-05 268.1528 4.6542556496e-05 0.959440
FIX 1488 -3.6560735344e-05 -210.6430 -3.6560735344e-05 1.007202
FIX 1489 8.8041655256e-04 5072.4803 8.8041655256e-04 0.808652
FIX 1490 -5.8651113903e-05 -337.9158 -5.8651113903e-05 0.987947
FIX 1491 -1.9935759793e-04 -1148.5898 -1.9935759793e-04 0.901925
FIX 1492 -2.5549071018e-04 -1471.9982 -2.5549071018e-04 1.026707
FIX 1493 -3.5069240086e-05 -202.0498 -3.5069240086e-05 1.081470
FIX 1494 -1.1689821500e-04 -673.5038 -1.1689821500e-04 1.041710
FIX 1495 -8.4092655458e-06 -48.4496 -8.4092655458e-06 0.908677
FIX 1496 -4.4234863867e-04 -2548.5718 -4.4234863867e-04 0.915429
FIX 1497 -3.9158985552e-04 -2256.1273 -3.9158985552e-04 0.881670
FIX 1498 -2.0990492511e-05 -120.9358 -2.0990492511e-05 0.851163
FIX 1499 1.9095654137e-04 1100.1875 1.9095654137e-04 0.861915
FIX 1500 1.9404512897e-04 1117.9823 1.9404512897e-04 0.851913
FIX 1501 -3.5561600622e-04 -2048.8656 -3.5561600622e-04 0.972443
FIX 1502 -3.1236143305e-04 -1799.6563 -3.1236143305e-04 0.811153
FIX 1503 4.8169839232e-04 2775.2836 4.8169839232e-04 0.741885
FIX 1504 1.0503326084e-03 6051.4441 1.0503326084e-03 0.900675
FIX 1505 7.4251402160e-05 427.7961 7.4251402160e-05 1.054964
FIX 1506 -3.2282247650e-04 -1859.9272 -3.2282247650e-04 1.069967
FIX 1507 -5.6571846676e-04 -3259.3615 -5.6571846676e-04 0.899925
FIX 1508 -3.5115166739e-04 -2023.1445 -3.5115166739e-04 0.982696
FIX 1509 -9.2481122369e-06 -53.2826 -9.2481122369e-06 0.940935
FIX 1510 -6.0279670953e-04 -3472.9861 -6.0279670953e-04 0.798150
FIX 1511 3.7722759729e-04 2173.3798 3.7722759729e-04 0.929432
FIX 1512 1.5371772030e-05 88.5638 1.5371772030e-05 0.971693
FIX 1513 -9.4576137052e-04 -5448.9616 -9.4576137052e-04 0.880170
FIX 1514 3.4940259631e-04 2013.0673 3.4940259631e-04 0.816154
FIX 1515 2.1836060817e-04 1258.0748 2.1836060817e-04 0.916679
FIX 1516 -7.0349060949e-04 -4053.1295 -7.0349060949e-04 0.915179
FIX 1517 1.4923502964e-04 859.8109 1.4923502964e-04 0.882921
FIX 1518 -3.8082634747e-06 -21.9411 -3.8082634747e-06 0.936434
FIX 1519 4.0211260068e-06 23.1675 4.0211260068e-06 0.995949
FIX 1520 -2.3441632372e-04 -1350.5791 -2.3441632372e-04 0.987197
FIX 1521 -1.3740001227e-04 -791.6240 -1.3740001227e-04 0.908427
FIX 1522 -8.4854080167e-04 -4888.8296 -8.4854080167e-04 0.981445
FIX 1523 4.9045662268e-05 282.5744 4.9045662268e-05 1.054464
FIX 1524 -3.3318752129e-04 -1919.6449 -3.3318752129e-04 0.918430
FIX 1525 4.7885622265e-04 2758.9086 4.7885622265e-04 0.964691
FIX 1526 -3.0389633160e-04 -1750.8850 -3.0389633160e-04 1.052963
FIX 1527 4.5929097234e-04 2646.1843 4.5929097234e-04 0.839160
FIX 1528 -2.0647653671e-04 -1189.6053 -2.0647653671e-04 0.916929
FIX 1529 6.0329200248e-04 3475.8397 6.0329200248e-04 0.804401
FIX 1530 -5.0155903871e-04 -2889.7098 -5.0155903871e-04 0.859415
FIX 1531 -1.9579810760e-05 -112.8082 -1.9579810760e-05 0.968692
FIX 1532 4.1945049098e-04 2416.6451 4.1945049098e-04 0.769642
FIX 1533 -5.2362604543e-04 -3016.8479 -5.2362604543e-04 0.901675
FIX 1534 2.8585105647e-04 1646.9180 2.8585105647e-04 0.893173
FIX 1535 1.8394505677e-04 1059.7912 1.8394505677e-04 0.947937
FIX 1536 -4.3338704006e-04 -2496.9399 -4.3338704006e-04 0.925681
FIX 1537 -2.3679878117e-04 -1364.3055 -2.3679878117e-04 0.952188
FIX 1538 5.3591918687e-04 3087.6743 5.3591918687e-04 0.966192
FIX 1539 -9.8014043578e-05 -564.7035 -9.8014043578e-05 0.797399
FIX 1540 1.5955707060e-04 919.2809 1.5955707060e-04 0.969192
FIX 1541 -3.0610980384e-04 -1763.6379 -3.0610980384e-04 1.040960
FIX 1542 -7.9889930713e-04 -4602.8224 -7.9889930713e-04 0.928932
FIX 1543 -5.3576690772e-04 -3086.7969 -5.3576690772e-04 0.891673
FIX 1544 -2.7238127285e-04 -1569.3124 -2.7238127285e-04 0.888672
FIX 1545 -1.0788241657e-04 -621.5597 -1.0788241657e-04 1.003951
FIX 1546 3.2828482377e-04 1891.3982 3.2828482377e-04 0.931683
FIX 1547 -5.7129731495e-05 -329.1504 -5.7129731495e-05 1.078220
FIX 1548 -1.8663650094e-06 -10.7530 -1.8663650094e-06 0.945186
FIX 1549 5.4003642932e-04 3111.3956 5.4003642932e-04 0.848162
FIX 1550 2.2066881846e-04 1271.3735 2.2066881846e-04 0.872918
FIX 1551 1.7929129299e-04 1032.9787 1.7929129299e-04 0.816904
FIX 1552 -2.0415992599e-04 -1176.2582 -2.0415992599e-04 0.978945
FIX 1553 1.0963407783e-04 631.6518 1.0963407783e-04 1.021955
FIX 1554 1.1495272198e-04 662.2949 1.1495272198e-04 0.971943
FIX 1555 -1.6349072268e-04 -941.9444 -1.6349072268e-04 1.150738
FIX 1556 -4.0388860332e-04 -2326.9860 -4.0388860332e-04 0.967442
FIX 1557 -3.5111573934e-04 -2022.9375 -3.5111573934e-04 1.059715
FIX 1558 6.0689888882e-04 3496.6206 6.0689888882e-04 1.030458
FIX 1559 7.8082805955e-04 4498.7057 7.8082805955e-04 0.832408
FIX 1560 -1.8421983513e-04 -1061.3743 -1.8421983513e-04 1.024706
FIX 1561 -1.0553477736e-04 -608.0339 -1.0553477736e-04 0.904926
FIX 1562 3.0934294858e-05 178.2265 3.0934294858e-05 0.909927
FIX 1563 -3.1591760737e-04 -1820.1451 -3.1591760737e-04 0.983696
FIX 1564 -3.2164186548e-04 -1853.1251 -3.2164186548e-04 0.968442
FIX 1565 -5.5287433911e-04 -3185.3606 -5.5287433911e-04 0.997199
FIX 1566 4.9700475303e-04 2863.4705 4.9700475303e-04 0.946187
FIX 1567 3.0750640735e-04 1771.6843 3.0750640735e-04 0.934684
FIX 1568 2.9853192437e-04 1719.9782 2.9853192437e-04 0.918930
FIX 1569 2.2970396761e-04 1323.4291 2.2970396761e-04 0.835159
FIX 1570 -4.6650516925e-04 -2687.7485 -4.6650516925e-04 1.084721
FIX 1571 -2.8910728939e-04 -1665.6786 -2.8910728939e-04 1.029457
FIX 1572 4.4580120402e-04 2568.4636 4.4580120402e-04 1.004201
FIX 1573 3.1131420009e-04 1793.6228 3.1131420009e-04 0.965441
FIX 1574 -5.6329664413e-04 -3245.4083 -5.6329664413e-04 0.979195
FIX 1575 1.6535150094e-04 952.6652 1.6535150094e-04 0.869667
FIX 1576 1.4192628715e-04 817.7019 1.4192628715e-04 0.884671
FIX 1577 -6.1243833091e-04 -3528.5359 -6.1243833091e-04 0.787897
FIX 1578 -5.2776393600e-04 -3040.6882 -5.2776393600e-04 1.062716
FIX 1579 4.9125954430e-04 2830.3698 4.9125954430e-04 0.931683
FIX 1580 1.1543516761e-04 665.0745 1.1543516761e-04 0.817154
FIX 1581 4.3856306267e-05 252.6761 4.3856306267e-05 0.826907
FIX 1582 8.3069642773e-04 4786.0201 8.3069642773e-04 1.035459
FIX 1583 5.8580515753e-04 3375.0901 5.8580515753e-04 0.886672
FIX 1584 -1.0601665754e-03 -6108.1020 -1.0601665754e-03 0.888922
FIX 1585 -1.6959243406e-05 -97.7099 -1.6959243406e-05 0.965191
FIX 1586 1.2417375157e-04 715.4215 1.2417375157e-04 0.966442
FIX 1587 2.3174991088e-04 1335.2167 2.3174991088e-04 0.856914
FIX 1588 1.3244807944e-04 763.0936 1.3244807944e-04 0.998450
FIX 1589 -3.6666501447e-04 -2112.5240 -3.6666501447e-04 0.927932
FIX 1590 4.2506765486e-04 2449.0082 4.2506765486e-04 0.956689
FIX 1591 -2.1122657159e-04 -1216.9724 -2.1122657159e-04 1.067467
FIX 1592 -4.0241503340e-04 -2318.4961 -4.0241503340e-04 0.925681
FIX 1593 4.1782178944e-04 2407.2614 4.1782178944e-04 0.770143
FIX 1594 -2.1865486376e-04 -1259.7702 -2.1865486376e-04 0.786647
FIX 1595 -3.7497434186e-05 -216.0398 -3.7497434186e-05 0.926182
FIX 1596 -1.0376461376e-04 -597.8352 -1.0376461376e-04 0.829157
FIX 1597 2.3764043022e-04 1369.1546 2.3764043022e-04 0.976444
FIX 1598 2.1521707782e-04 1239.9635 2.1521707782e-04 1.002701
FIX 1599 -3.1582345987e-04 -1819.6027 -3.1582345987e-04 0.856664
FIX 1600 -1.5004679233e-04 -864.4878 -1.5004679233e-04 0.887672
FIX 1601 2.7566981868e-04 1588.2593 2.7566981868e-04 1.047712
FIX 1602 -2.6537933979e-04 -1528.9711 -2.6537933979e-04 1.044461
FIX 1603 -2.0530984662e-04 -1182.8834 -2.0530984662e-04 1.030208
FIX 1604 2.2388335375e-04 1289.8939 2.2388335375e-04 0.915429
FIX 1605 -2.0603084378e-04 -1187.0374 -2.0603084378e-04 1.136234
FIX 1606 8.1793762472e-05 471.2511 8.1793762472e-05 1.013453
FIX 1607 -3.9742532552e-04 -2289.7481 -3.9742532552e-04 1.042461
FIX 1608 -5.6950842512e-04 -3281.1972 -5.6950842512e-04 0.677619
FIX 1609 -1.4509230781e-04 -835.9428 -1.4509230781e-04 0.783396
FIX 1610 3.1616985545e-04 1821.5984 3.1616985545e-04 0.835159
FIX 1611 -2.7633569796e-05 -159.2096 -2.7633569796e-05 1.185246
FIX 1612 -2.6179806049e-04 -1508.3377 -2.6179806049e-04 0.940685
FIX 1613 -5.2773708575e-05 -304.0533 -5.2773708575e-05 1.137734
FIX 1614 1.8474267514e-05 106.4387 1.8474267514e-05 0.927182
FIX 1615 -5.6060962117e-04 -3229.9271 -5.6060962117e-04 0.853163
FIX 1616 -9.7502407478e-04 -5617.5573 -9.7502407478e-04 1.035209
FIX 1617 2.4739514578e-05 142.5356 2.4739514578e-05 0.918430
FIX 1618 -1.1695057649e-04 -673.8055 -1.1695057649e-04 0.879420
FIX 1619 5.1014152387e-06 29.3916 5.1014152387e-06 1.075469
FIX 1620 -8.7253282728e-04 -5027.0586 -8.7253282728e-04 0.815904
FIX 1621 2.6915064544e-04 1550.6993 2.6915064544e-04 0.862916
FIX 1622 4.3966684558e-05 253.3121 4.3966684558e-05 1.088472
FIX 1623 1.3822063683e-04 796.3520 1.3822063683e-04 0.698375
FIX 1624 -3.5160243033e-04 -2025.7416 -3.5160243033e-04 0.872168
FIX 1625 9.6790355719e-04 5576.5328 9.6790355719e-04 0.885171
FIX 1626 -2.3956870069e-04 -1380.2643 -2.3956870069e-04 0.957939
FIX 1627 2.3253200360e-04 1339.7227 2.3253200360e-04 0.868917
FIX 1628 9.5528124033e-05 550.3810 9.5528124033e-05 0.870168
FIX 1629 -4.4927731465e-04 -2588.4910 -4.4927731465e-04 0.915679
FIX 1630 4.2051664801e-04 2422.7877 4.2051664801e-04 0.841660
FIX 1631 1.9657690019e-04 1132.5690 1.9657690019e-04 0.929432
FIX 1632 -9.6443163667e-04 -5556.5295 -9.6443163667e-04 0.985446
FIX 1633 -3.2761778938e-04 -1887.5552 -3.2761778938e-04 0.719130
FIX 1634 -5.6844842725e-04 -3275.0900 -5.6844842725e-04 0.988697
FIX 1635 -6.5575548028e-04 -3778.1057 -6.5575548028e-04 0.984446
FIX 1636 2.3431711051e-04 1350.0075 2.3431711051e-04 0.957189
FIX 1637 -2.7409163493e-04 -1579.1666 -2.7409163493e-04 0.915179
FIX 1638 -8.2754864587e-05 -476.7884 -8.2754864587e-05 0.895674
FIX 1639 -7.4352502453e-04 -4283.7860 -7.4352502453e-04 0.968692
FIX 1640 3.6446951401e-04 2099.8747 3.6446951401e-04 0.967692
FIX 1641 -4.7023534156e-04 -2709.2398 -4.7023534156e-04 0.755139
FIX 1642 -1.6601589012e-04 -956.4931 -1.6601589012e-04 0.771393
FIX 1643 -8.4417266026e-04 -4863.6628 -8.4417266026e-04 0.896674
FIX 1644 -2.7684699633e-04 -1595.0415 -2.7684699633e-04 1.045211
FIX 1645 -2.3077608695e-04 -1329.6060 -2.3077608695e-04 0.914429
FIX 1646 3.4741280872e-04 2001.6033 3.4741280872e-04 0.873918
FIX 1647 2.4143173625e-04 1390.9981 2.4143173625e-04 1.102226
FIX 1648 -8.0841794032e-05 -465.7664 -8.0841794032e-05 0.934184
FIX 1649 -2.6417794761e-04 -1522.0494 -2.6417794761e-04 0.905676
FIX 1650 1.0925841603e-03 6294.8745 1.0925841603e-03 0.816404
FIX 1651 8.1501014109e-05 469.5644 8.1501014109e-05 1.012953
FIX 1652 -2.5463587754e-04 -1467.0731 -2.5463587754e-04 0.906927
FIX 1653 4.8693331057e-04 2805.4444 4.8693331057e-04 0.852163
FIX 1654 1.6254310055e-04 936.4848 1.6254310055e-04 1.062466
FIX 1655 5.9944317815e-05 345.3665 5.9944317815e-05 0.953688
FIX 1656 1.8556976846e-04 1069.1519 1.8556976846e-04 0.939185
FIX 1657 8.8798159088e-04 5116.0660 8.8798159088e-04 0.778395
FIX 1658 7.0523999413e-04 4063.2085 7.0523999413e-04 0.761640
FIX 1659 -4.5501555366e-04 -2621.5516 -4.5501555366e-04 1.043711
FIX 1660 2.6325445014e-04 1516.7287 2.6325445014e-04 0.968942
FIX 1661 1.6836462575e-04 970.0252 1.6836462575e-04 0.925181
FIX 1662 1.2608059197e-05 72.6408 1.2608059197e-05 0.997449
FIX 1663 -5.7938313563e-04 -3338.0899 -5.7938313563e-04 0.824906
FIX 1664 -1.2013940966e-04 -692.1778 -1.2013940966e-04 0.941685
FIX 1665 -8.7220124059e-05 -502.5148 -8.7220124059e-05 0.972693
FIX 1666 5.1243576671e-04 2952.3756 5.1243576671e-04 0.871918
FIX 1667 2.2643253997e-04 1304.5809 2.2643253997e-04 1.062966
FIX 1668 3.5830511965e-05 206.4359 3.5830511965e-05 0.904426
FIX 1669 2.5634003880e-04 1476.8916 2.5634003880e-04 0.939935
FIX 1670 7.0982607594e-04 4089.6310 7.0982607594e-04 0.923431
FIX 1671 6.7801329410e-04 3906.3431 6.7801329410e-04 0.902176
FIX 1672 -6.5976242616e-04 -3801.1915 -6.5976242616e-04 0.848912
FIX 1673 -3.4977670014e-04 -2015.2227 -3.4977670014e-04 0.833408
FIX 1674 1.2601712820e-04 726.0420 1.2601712820e-04 1.011203
FIX 1675 -3.9120791496e-04 -2253.9268 -3.9120791496e-04 0.798650
FIX 1676 6.7878305595e-04 3910.7780 6.7878305595e-04 0.887922
FIX 1677 3.9556268911e-04 2279.0166 3.9556268911e-04 0.968942
FIX 1678 2.2085326547e-04 1272.4362 2.2085326547e-04 0.962441
FIX 1679 2.9169701084e-04 1680.5992 2.9169701084e-04 0.756639
FIX 1680 4.1820382039e-04 2409.4625 4.1820382039e-04 0.936434
FIX 1681 -7.0249556814e-04 -4047.3966 -7.0249556814e-04 0.638610
FIX 1682 3.3825120283e-04 1948.8191 3.3825120283e-04 0.880170
FIX 1683 5.8934355709e-04 3395.4764 5.8934355709e-04 0.851913
FIX 1684 -1.8452746582e-04 -1063.1467 -1.8452746582e-04 1.056214
FIX 1685 -9.4494056054e-05 -544.4233 -9.4494056054e-05 0.876169
FIX 1686 -7.0829799694e-04 -4080.8270 -7.0829799694e-04 1.011453
FIX 1687 3.4556960884e-04 1990.9838 3.4556960884e-04 0.971693
FIX 1688 3.6209342683e-04 2086.1850 3.6209342683e-04 0.973443
FIX 1689 1.7608609764e-04 1014.5121 1.7608609764e-04 1.018455
FIX 1690 -4.3782479890e-05 -252.2508 -4.3782479890e-05 0.990198
FIX 1691 9.1121765161e-04 5249.9395 9.1121765161e-04 0.896174
FIX 1692 -4.6210714930e-04 -2662.4095 -4.6210714930e-04 0.981695
FIX 1693 -6.6748096330e-04 -3845.6615 -6.6748096330e-04 0.677869
FIX 1694 -2.0723985875e-05 -119.4003 -2.0723985875e-05 0.917929
FIX 1695 2.3128139440e-04 1332.5173 2.3128139440e-04 0.563841
FIX 1696 6.6716711038e-04 3843.8533 6.6716711038e-04 0.931183
FIX 1697 1.8853798914e-04 1086.2531 1.8853798914e-04 0.813653
FIX 1698 1.6719368944e-04 963.2789 1.6719368944e-04 0.801400
FIX 1699 9.2421278412e-05 532.4810 9.2421278412e-05 0.919930
FIX 1700 -5.6826005885e-04 -3274.0048 -5.6826005885e-04 0.871918
FIX 1701 4.1605129418e-04 2397.0608 4.1605129418e-04 0.953938
FIX 1702 5.6112090518e-04 3232.8728 5.6112090518e-04 0.976944
FIX 1703 -2.4683000009e-04 -1422.0999 -2.4683000009e-04 0.855414
FIX 1704 -3.6132829028e-04 -2081.7767 -3.6132829028e-04 0.776144
FIX 1705 -1.4133453376e-04 -814.2926 -1.4133453376e-04 0.922181
FIX 1706 7.4818953102e-04 4310.6603 7.4818953102e-04 1.038710
FIX 1707 1.2649606304e-05 72.8801 1.2649606304e-05 0.875919
FIX 1708 2.9297157222e-04 1687.9425 2.9297157222e-04 0.831658
FIX 1709 4.7090637553e-04 2713.1059 4.7090637553e-04 1.052213
FIX 1710 2.2996090923e-04 1324.9094 2.2996090923e-04 1.084721
FIX 1711 -2.8332279397e-04 -1632.3515 -2.8332279397e-04 0.737134
FIX 1712 -2.9966488996e-04 -1726.5058 -2.9966488996e-04 0.737634
FIX 1713 7.7264381754e-05 445.1553 7.7264381754e-05 0.872418
FIX 1714 3.0859556095e-04 1777.9594 3.0859556095e-04 0.860415
FIX 1715 3.3485647575e-04 1929.2605 3.3485647575e-04 0.988697
FIX 1716 -9.3397281674e-06 -53.8104 -9.3397281674e-06 0.919180
FIX 1717 -8.1654423399e-04 -4704.4829 -8.1654423399e-04 0.917929
FIX 1718 -4.5355422554e-04 -2613.1323 -4.5355422554e-04 0.877169
FIX 1719 8.7079933584e-05 501.7071 8.7079933584e-05 0.798900
FIX 1720 -2.8496108936e-04 -1641.7905 -2.8496108936e-04 0.951688
FIX 1721 2.8472467065e-05 164.0428 2.8472467065e-05 0.844911
FIX 1722 1.0218497583e-03 5887.3414 1.0218497583e-03 0.533583
FIX 1723 3.2350815675e-04 1863.8777 3.2350815675e-04 1.063966
FIX 1724 -8.6856324410e-04 -5004.1880 -8.6856324410e-04 0.837409
FIX 1725 -2.5981222513e-04 -1496.8964 -2.5981222513e-04 0.913428
FIX 1726 -2.6045925429e-05 -150.0624 -2.6045925429e-05 0.923181
FIX 1727 -1.2721611619e-04 -732.9499 -1.2721611619e-04 0.964941
FIX 1728 -1.9108680086e-04 -1100.9380 -1.9108680086e-04 0.935434
FIX 1729 1.9401872684e-04 1117.8302 1.9401872684e-04 0.998950
FIX 1730 1.2110709100e-04 697.7531 1.2110709100e-04 0.953438
FIX 1731 4.5684553217e-04 2632.0950 4.5684553217e-04 0.958440
FIX 1732 -1.0434130095e-04 -601.1577 -1.0434130095e-04 0.894174
FIX 1733 2.1871802478e-04 1260.1341 2.1871802478e-04 0.918930
FIX 1734 -5.8770323853e-04 -3386.0258 -5.8770323853e-04 0.712378
FIX 1735 -3.0641047379e-04 -1765.3702 -3.0641047379e-04 0.961440
FIX 1736 -2.2786289289e-04 -1312.8218 -2.2786289289e-04 0.870918
FIX 1737 -5.1778369189e-04 -2983.1874 -5.1778369189e-04 0.908927
FIX 1738 4.2988360882e-04 2476.7551 4.2988360882e-04 0.881420
FIX 1739 8.4980448648e-04 4896.1103 8.4980448648e-04 1.030708
FIX 1740 2.0824641152e-04 1199.8023 2.0824641152e-04 0.903176
FIX 1741 1.5950375909e-04 918.9737 1.5950375909e-04 1.005701
FIX 1742 -3.2950630928e-04 -1898.4358 -3.2950630928e-04 1.001950
FIX 1743 -5.7093800918e-04 -3289.4336 -5.7093800918e-04 0.885171
FIX 1744 4.4143985958e-04 2543.3359 4.4143985958e-04 0.919430
FIX 1745 -4.5268145839e-04 -2608.1039 -4.5268145839e-04 1.046712
FIX 1746 -5.0764071380e-04 -2924.7491 -5.0764071380e-04 0.851413
FIX 1747 -1.8222840857e-04 -1049.9008 -1.8222840857e-04 0.799150
FIX 1748 -8.4633287566e-04 -4876.1088 -8.4633287566e-04 0.842411
FIX 1749 -5.4683344170e-05 -315.0556 -5.4683344170e-05 0.878670
FIX 1750 -6.3885331907e-04 -3680.7246 -6.3885331907e-04 0.996949
FIX 1751 -7.1606045521e-04 -4125.5501 -7.1606045521e-04 1.019955
FIX 1752 -3.8901432351e-04 -2241.2885 -3.8901432351e-04 0.845161
FIX 1753 7.7711682689e-04 4477.3236 7.7711682689e-04 0.847412
FIX 1754 5.2316206773e-04 3014.1747 5.2316206773e-04 0.931933
FIX 1755 3.1302975220e-05 180.3507 3.1302975220e-05 0.908927
FIX 1756 1.9827060115e-06 11.4233 1.9827060115e-06 0.841910
FIX 1757 2.9368179418e-04 1692.0344 2.9368179418e-04 0.482071
FIX 1758 -2.0568152707e-04 -1185.0249 -2.0568152707e-04 0.925181
FIX 1759 5.7123526244e-04 3291.1463 5.7123526244e-04 0.921680
FIX 1760 2.4759022782e-04 1426.4800 2.4759022782e-04 0.931933
FIX 1761 1.2807816297e-04 737.9166 1.2807816297e-04 0.942186
FIX 1762 1.2951353598e-04 746.1864 1.2951353598e-04 0.625606
FIX 1763 -1.6007106344e-04 -922.2422 -1.6007106344e-04 0.967942
FIX 1764 -1.4948883125e-04 -861.2732 -1.4948883125e-04 0.923931
FIX 1765 -6.0015227273e-06 -34.5775 -6.0015227273e-06 0.941935
FIX 1766 1.4330845520e-04 825.6652 1.4330845520e-04 0.936684
FIX 1767 -2.3547356137e-05 -135.6670 -2.3547356137e-05 0.872668
FIX 1768 9.5505097753e-05 550.2483 9.5505097753e-05 1.000700
FIX 1769 3.7862687994e-04 2181.4417 3.7862687994e-04 1.118980
FIX 1770 -5.1291689386e-04 -2955.1476 -5.1291689386e-04 0.837659
FIX 1771 -9.0491327012e-05 -521.3617 -9.0491327012e-05 0.947937
FIX 1772 2.2909047209e-04 1319.8944 2.2909047209e-04 0.898675
FIX 1773 1.7898808272e-04 1031.2318 1.7898808272e-04 0.786397
FIX 1774 1.6130647939e-05 92.9360 1.6130647939e-05 0.891923
FIX 1775 -2.2486604825e-04 -1295.5556 -2.2486604825e-04 0.864416
FIX 1776 -2.6972618394e-04 -1554.0153 -2.6972618394e-04 0.795899
FIX 1777 3.8989551149e-04 2246.3654 3.8989551149e-04 0.784396
FIX 1778 -1.7305337646e-04 -997.0392 -1.7305337646e-04 0.871918
FIX 1779 2.5696017400e-04 1480.4645 2.5696017400e-04 0.972693
FIX 1780 -4.1661931194e-04 -2400.3334 -4.1661931194e-04 0.783646
FIX 1781 -2.3706621505e-04 -1365.8463 -2.3706621505e-04 0.886922
FIX 1782 -2.6934623341e-04 -1551.8262 -2.6934623341e-04 0.985446
FIX 1783 -1.0971617806e-04 -632.1248 -1.0971617806e-04 0.946687
FIX 1784 -4.8458712513e-04 -2791.9269 -4.8458712513e-04 0.951688
FIX 1785 4.7222420266e-04 2720.6985 4.7222420266e-04 0.857664
FIX 1786 -1.6846792329e-04 -970.6204 -1.6846792329e-04 0.973693
FIX 1787 1.9550898467e-04 1126.4162 1.9550898467e-04 0.916429
FIX 1788 1.6497298441e-04 950.4844 1.6497298441e-04 0.998700
FIX 1789 4.1624957397e-05 239.8203 4.1624957397e-05 1.023956
FIX 1790 2.3715278724e-05 136.6345 2.3715278724e-05 0.940435
FIX 1791 -4.8894404143e-05 -281.7029 -4.8894404143e-05 1.137984
FIX 1792 -1.1215415259e-04 -646.1711 -1.1215415259e-04 0.957689
FIX 1793 3.2926308586e-04 1897.0345 3.2926308586e-04 0.946687
FIX 1794 -8.0010156329e-05 -460.9749 -8.0010156329e-05 0.978445
FIX 1795 -1.5441810361e-05 -88.9673 -1.5441810361e-05 1.067467
FIX 1796 2.2474463445e-04 1294.8561 2.2474463445e-04 0.953438
FIX 1797 7.8947914042e-04 4548.5485 7.8947914042e-04 0.980695
FIX 1798 6.2233584265e-04 3585.5600 6.2233584265e-04 1.067467
FIX 1799 3.9926938364e-05 230.0373 3.9926938364e-05 0.940185
FIX 1800 -2.8662811704e-04 -1651.3950 -2.8662811704e-04 0.861915
FIX 1801 -2.6201489964e-04 -1509.5871 -2.6201489964e-04 0.983946
FIX 1802 9.5978010890e-04 5529.7299 9.5978010890e-04 1.103976
FIX 1803 2.1335885986e-04 1229.2575 2.1335885986e-04 0.944186
FIX 1804 5.9258121564e-04 3414.1300 5.9258121564e-04 1.068467
FIX 1805 -1.8173517599e-04 -1047.0590 -1.8173517599e-04 1.000200
FIX 1806 8.8771477329e-05 511.4529 8.8771477329e-05 0.932933
FIX 1807 6.1875552973e-05 356.4932 6.1875552973e-05 0.987947
FIX 1808 -5.2948459851e-04 -3050.6017 -5.2948459851e-04 1.107727
FIX 1809 -5.6347393451e-04 -3246.4297 -5.6347393451e-04 0.912178
FIX 1810 -2.5921796032e-04 -1493.4726 -2.5921796032e-04 0.812153
FIX 1811 -1.9697919590e-04 -1134.8868 -1.9697919590e-04 0.887672
FIX 1812 1.8578526512e-04 1070.3934 1.8578526512e-04 1.118980
FIX 1813 -1.3978338676e-04 -805.3557 -1.3978338676e-04 0.906177
FIX 1814 -2.9690853840e-04 -1710.6252 -2.9690853840e-04 0.775644
FIX 1815 6.9826830570e-04 4023.0414 6.9826830570e-04 0.849412
FIX 1816 2.0121146457e-04 1159.2708 2.0121146457e-04 0.848162
FIX 1817 2.9823926129e-04 1718.2921 2.9823926129e-04 0.822406
FIX 1818 4.1004383720e-04 2362.4491 4.1004383720e-04 0.847912
FIX 1819 -1.6781945589e-04 -966.8842 -1.6781945589e-04 0.898425
FIX 1820 -4.1887834233e-04 -2413.3487 -4.1887834233e-04 1.001950
FIX 1821 7.3227904291e-05 421.8993 7.3227904291e-05 0.839660
FIX 1822 1.7653515531e-04 1017.0994 1.7653515531e-04 0.870668
FIX 1823 -2.3989876144e-04 -1382.1659 -2.3989876144e-04 0.908677
FIX 1824 -3.8186568466e-04 -2200.1020 -3.8186568466e-04 0.915679
FIX 1825 -8.6324814060e-04 -4973.5653 -8.6324814060e-04 0.878420
FIX 1826 -4.2165642755e-04 -2429.3545 -4.2165642755e-04 0.854914
FIX 1827 -5.7634552643e-04 -3320.5888 -5.7634552643e-04 0.896424
FIX 1828 2.0367149920e-04 1173.4442 2.0367149920e-04 0.785646
FIX 1829 8.1559543714e-04 4699.0164 8.1559543714e-04 1.011703
FIX 1830 2.3988670315e-04 1382.0964 2.3988670315e-04 0.807402
FIX 1831 5.2375462833e-04 3017.5887 5.2375462833e-04 1.014454
FIX 1832 -3.8909975021e-04 -2241.7807 -3.8909975021e-04 0.777144
FIX 1833 -6.5676182760e-05 -378.3904 -6.5676182760e-05 0.883921
FIX 1834 1.5217139859e-05 87.6729 1.5217139859e-05 1.060215
FIX 1835 5.3037662259e-05 305.5741 5.3037662259e-05 0.975194
FIX 1836 -4.4557877000e-04 -2567.1820 -4.4557877000e-04 0.913178
FIX 1837 -9.6076468139e-05 -553.5402 -9.6076468139e-05 0.850913
FIX 1838 -2.4625740803e-05 -141.8801 -2.4625740803e-05 0.891673
FIX 1839 -4.1859139269e-04 -2411.6955 -4.1859139269e-04 0.952688
FIX 1840 -5.1062842985e-04 -2941.9627 -5.1062842985e-04 1.002451
FIX 1841 1.4314060274e-04 824.6981 1.4314060274e-04 0.908927
FIX 1842 4.5507969411e-04 2621.9212 4.5507969411e-04 0.984196
FIX 1843 7.3665383008e-05 424.4198 7.3665383008e-05 0.995199
FIX 1844 1.6730491632e-04 963.9197 1.6730491632e-04 0.897174
FIX 1845 -2.6092934050e-04 -1503.3327 -2.6092934050e-04 1.010703
FIX 1846 1.0491524470e-04 604.4645 1.0491524470e-04 0.832908
FIX 1847 -4.3600202792e-04 -2512.0061 -4.3600202792e-04 0.936434
FIX 1848 9.5521891812e-04 5503.4508 9.5521891812e-04 0.891923
FIX 1849 2.1406305312e-04 1233.3146 2.1406305312e-04 0.903926
FIX 1850 3.8106399327e-04 2195.4830 3.8106399327e-04 0.855414
FIX 1851 4.6677303856e-04 2689.2919 4.6677303856e-04 0.881420
FIX 1852 -2.9265018429e-04 -1686.0909 -2.9265018429e-04 0.901675
FIX 1853 5.6578340967e-04 3259.7357 5.6578340967e-04 1.063466
FIX 1854 1.5812482322e-05 91.1029 1.5812482322e-05 1.127482
FIX 1855 -3.1968946866e-04 -1841.8765 -3.1968946866e-04 0.835409
FIX 1856 -6.9699303777e-04 -4015.6940 -6.9699303777e-04 0.996199
FIX 1857 3.9051847533e-04 2249.9546 3.9051847533e-04 0.939935
FIX 1858 2.6936610750e-04 1551.9407 2.6936610750e-04 0.963441
FIX 1859 1.8796023902e-04 1082.9245 1.8796023902e-04 0.888672
FIX 1860 1.2006187627e-03 6917.3110 1.2006187627e-03 1.013703
FIX 1861 -2.3754548303e-05 -136.8608 -2.3754548303e-05 0.900175
FIX 1862 3.4107089290e-04 1965.0646 3.4107089290e-04 0.870668
FIX 1863 -7.7691919398e-04 -4476.1850 -7.7691919398e-04 0.957189
FIX 1864 3.2504221860e-04 1872.7161 3.2504221860e-04 0.897424
FIX 1865 3.9793600430e-04 2292.6904 3.9793600430e-04 0.858165
FIX 1866 -1.6135771316e-04 -929.6552 -1.6135771316e-04 0.878420
FIX 1867 -3.4006443432e-04 -1959.2659 -3.4006443432e-04 0.880420
FIX 1868 -8.0790760840e-05 -465.4723 -8.0790760840e-05 0.853163
FIX 1869 -1.0391444015e-04 -598.6984 -1.0391444015e-04 0.932433
FIX 1870 -6.2618759135e-04 -3607.7516 -6.2618759135e-04 0.906427
FIX 1871 -6.1164110789e-05 -352.3943 -6.1164110789e-05 1.003201
FIX 1872 -3.2342208635e-04 -1863.3818 -3.2342208635e-04 0.823156
FIX 1873 1.5777439902e-04 909.0101 1.5777439902e-04 0.984446
FIX 1874 7.5910054964e-04 4373.5237 7.5910054964e-04 1.038710
FIX 1875 -3.3146302392e-04 -1909.7093 -3.3146302392e-04 0.982696
FIX 1876 2.2850023821e-04 1316.4938 2.2850023821e-04 0.842411
FIX 1877 3.4212033829e-04 1971.1109 3.4212033829e-04 1.024206
FIX 1878 2.4441694023e-04 1408.1972 2.4441694023e-04 0.901425
FIX 1879 7.7245609086e-04 4450.4710 7.7245609086e-04 0.947437
FIX 1880 1.7141906973e-04 987.6233 1.7141906973e-04 0.725131
FIX 1881 3.9466874762e-05 227.3866 3.9466874762e-05 0.917929
FIX 1882 4.0563859809e-05 233.7069 4.0563859809e-05 0.883921
FIX 1883 -1.7910753309e-04 -1031.9200 -1.7910753309e-04 0.865166
FIX 1884 1.8853627187e-04 1086.2432 1.8853627187e-04 0.788647
FIX 1885 2.8733091816e-04 1655.4442 2.8733091816e-04 1.013953
FIX 1886 -8.0973034529e-04 -4665.2249 -8.0973034529e-04 0.958190
FIX 1887 -2.4966663889e-04 -1438.4431 -2.4966663889e-04 1.020205
FIX 1888 -5.0841110666e-04 -2929.1877 -5.0841110666e-04 1.075219
FIX 1889 8.2860135264e-04 4773.9494 8.2860135264e-04 1.048962
FIX 1890 -2.5868281843e-04 -1490.3894 -2.5868281843e-04 0.894674
FIX 1891 -4.3316900786e-04 -2495.6837 -4.3316900786e-04 0.927182
FIX 1892 -3.3524130252e-04 -1931.4777 -3.3524130252e-04 0.817654
FIX 1893 2.3465747557e-04 1351.9685 2.3465747557e-04 0.825406
FIX 1894 -5.2968867874e-04 -3051.7775 -5.2968867874e-04 0.974194
FIX 1895 5.2082022051e-05 300.0682 5.2082022051e-05 1.014954
FIX 1896 5.6689473790e-05 326.6139 5.6689473790e-05 0.965691
FIX 1897 2.9592679080e-05 170.4969 2.9592679080e-05 1.106227
FIX 1898 -2.1655959980e-04 -1247.6984 -2.1655959980e-04 1.027207
FIX 1899 -2.7840229168e-05 -160.4002 -2.7840229168e-05 1.195749
FIX 1900 -3.1787092830e-04 -1831.3990 -3.1787092830e-04 0.963941
FIX 1901 1.0327953354e-03 5950.4038 1.0327953354e-03 0.788647
FIX 1902 -1.1221527186e-03 -6465.2324 -1.1221527186e-03 0.870168
FIX 1903 5.2265536889e-05 301.1255 5.2265536889e-05 1.105976
FIX 1904 -6.3519222965e-04 -3659.6314 -6.3519222965e-04 0.944686
FIX 1905 -3.3150930466e-04 -1909.9759 -3.3150930466e-04 0.888922
FIX 1906 -3.9399924274e-04 -2270.0089 -3.9399924274e-04 0.946437
FIX 1907 1.0722669474e-04 617.7818 1.0722669474e-04 0.908677
FIX 1908 1.9568982991e-04 1127.4581 1.9568982991e-04 1.092223
FIX 1909 -6.9128713218e-04 -3982.8197 -6.9128713218e-04 0.976444
FIX 1910 -4.8402365636e-04 -2788.6805 -4.8402365636e-04 0.879170
FIX 1911 -3.6894121712e-04 -2125.6382 -3.6894121712e-04 0.899925
FIX 1912 -6.5509366516e-04 -3774.2927 -6.5509366516e-04 0.943686
FIX 1913 -5.8915703740e-05 -339.4402 -5.8915703740e-05 0.894674
FIX 1914 -4.0076496556e-04 -2308.9893 -4.0076496556e-04 0.791148
FIX 1915 3.5956534418e-04 2071.6196 3.5956534418e-04 0.925431
FIX 1916 -4.7039780158e-04 -2710.1758 -4.7039780158e-04 0.841660
FIX 1917 6.3390442656e-04 3652.2118 6.3390442656e-04 0.925431
FIX 1918 6.1165854466e-04 3524.0432 6.1165854466e-04 0.867667
FIX 1919 -3.3946011851e-04 -1955.7842 -3.3946011851e-04 1.092223
FIX 1920 8.1594357223e-06 47.0102 8.1594357223e-06 0.868667
FIX 1921 5.0747967178e-04 2923.8213 5.0747967178e-04 0.858665
FIX 1922 -1.3699278533e-04 -789.2778 -1.3699278533e-04 0.975444
FIX 1923 4.2265273587e-04 2435.0947 4.2265273587e-04 0.936434
FIX 1924 -2.7003160067e-04 -1555.7749 -2.7003160067e-04 0.971443
FIX 1925 6.1800466493e-04 3560.6061 6.1800466493e-04 0.936684
FIX 1926 2.7082017652e-04 1560.3183 2.7082017652e-04 0.698375
FIX 1927 -4.6884288845e-04 -2701.2172 -4.6884288845e-04 0.870168
FIX 1928 3.0930847777e-04 1782.0669 3.0930847777e-04 0.675869
FIX 1929 -2.4771925559e-05 -142.7223 -2.4771925559e-05 0.865916
FIX 1930 -4.1980254041e-04 -2418.6734 -4.1980254041e-04 0.948187
FIX 1931 -9.9455082648e-05 -573.0060 -9.9455082648e-05 1.157239
FIX 1932 -5.6639234782e-04 -3263.2440 -5.6639234782e-04 0.801900
FIX 1933 -1.8607388672e-04 -1072.0563 -1.8607388672e-04 0.970193
FIX 1934 -2.0101685943e-04 -1158.1496 -2.0101685943e-04 0.733133
FIX 1935 -9.7414778230e-05 -561.2509 -9.7414778230e-05 0.890173
FIX 1936 2.3234554473e-04 1338.6484 2.3234554473e-04 1.034209
FIX 1937 7.3409444912e-05 422.9452 7.3409444912e-05 0.810653
FIX 1938 4.2526973127e-04 2450.1724 4.2526973127e-04 0.867167
FIX 1939 -9.2224772994e-04 -5313.4888 -9.2224772994e-04 0.930433
FIX 1940 -3.0762171813e-04 -1772.3487 -3.0762171813e-04 0.777144
FIX 1941 4.3945183510e-05 253.1882 4.3945183510e-05 0.890673
FIX 1942 2.3377369993e-04 1346.8767 2.3377369993e-04 1.028707
FIX 1943 3.8801269029e-04 2235.5177 3.8801269029e-04 0.980945
FIX 1944 4.2177566022e-05 243.0041 4.2177566022e-05 0.802401
FIX 1945 -8.5589144188e-04 -4931.1800 -8.5589144188e-04 1.066717
FIX 1946 1.9006144502e-04 1095.0305 1.9006144502e-04 0.976694
FIX 1947 1.7514667239e-04 1009.0997 1.7514667239e-04 0.906677
FIX 1948 -3.5241802125e-04 -2030.4406 -3.5241802125e-04 0.799400
FIX 1949 -1.9372266256e-04 -1116.1244 -1.9372266256e-04 1.108227
FIX 1950 5.1313795252e-04 2956.4212 5.1313795252e-04 1.093973
FIX 1951 -1.4205124531e-04 -818.4219 -1.4205124531e-04 0.908177
FIX 1952 -1.0812419221e-03 -6229.5267 -1.0812419221e-03 0.996699
FIX 1953 -9.6740365949e-04 -5573.6527 -9.6740365949e-04 1.027207
FIX 1954 3.5997330283e-04 2073.9700 3.5997330283e-04 0.942936
FIX 1955 3.9578376420e-04 2280.2903 3.9578376420e-04 0.978195
FIX 1956 -1.8379500015e-05 -105.8927 -1.8379500015e-05 0.960440
FIX 1957 3.5548968847e-05 204.8138 3.5548968847e-05 0.975194
FIX 1958 -4.9176466616e-04 -2833.2800 -4.9176466616e-04 0.842411
FIX 1959 8.6835799782e-04 5003.0055 8.6835799782e-04 0.851163
FIX 1960 9.2133705726e-05 530.8242 9.2133705726e-05 0.950438
FIX 1961 8.2170484611e-05 473.4215 8.2170484611e-05 0.970943
FIX 1962 -3.5441259757e-04 -2041.9322 -3.5441259757e-04 0.795149
FIX 1963 1.7895998074e-04 1031.0699 1.7895998074e-04 0.926682
FIX 1964 6.2364779351e-05 359.3119 6.2364779351e-05 0.919180
FIX 1965 -2.2082134227e-04 -1272.2522 -2.2082134227e-04 0.941435
FIX 1966 -2.5442811681e-04 -1465.8761 -2.5442811681e-04 0.848912
FIX 1967 9.0445114694e-05 521.0955 9.0445114694e-05 0.961190
FIX 1968 -3.8589161573e-04 -2223.2972 -3.8589161573e-04 0.914679
FIX 1969 2.3058452101e-04 1328.5023 2.3058452101e-04 0.905926
FIX 1970 1.9887136336e-05 114.5788 1.9887136336e-05 0.953188
FIX 1971 7.2956771158e-05 420.3372 7.2956771158e-05 1.090223
FIX 1972 -9.9590192096e-05 -573.7844 -9.9590192096e-05 1.026207
FIX 1973 2.3567918506e-04 1357.8550 2.3567918506e-04 0.972943
FIX 1974 7.4206760173e-04 4275.3891 7.4206760173e-04 0.942686
FIX 1975 3.4608378173e-04 1993.9461 3.4608378173e-04 0.861415
FIX 1976 5.1296207261e-04 2955.4079 5.1296207261e-04 0.874669
FIX 1977 -4.2252753533e-04 -2434.3734 -4.2252753533e-04 0.941685
FIX 1978 -3.0705505737e-04 -1769.0839 -3.0705505737e-04 1.054464
FIX 1979 -4.3920015982e-04 -2530.4320 -4.3920015982e-04 1.096474
FIX 1980 -1.7295089986e-04 -996.4488 -1.7295089986e-04 1.102976
FIX 1981 -5.3959706353e-04 -3108.8642 -5.3959706353e-04 0.867917
FIX 1982 -3.3908518065e-04 -1953.6240 -3.3908518065e-04 1.089972
FIX 1983 -6.6477584163e-04 -3830.0761 -6.6477584163e-04 0.824406
FIX 1984 -3.0507567986e-04 -1757.6798 -3.0507567986e-04 0.747637
FIX 1985 -5.9456308173e-04 -3425.5484 -5.9456308173e-04 0.892423
FIX 1986 -5.8237009027e-04 -3355.2991 -5.8237009027e-04 0.856414
FIX 1987 1.0681887685e-03 6154.3215 1.0681887685e-03 0.987697
FIX 1988 6.9226943727e-05 398.8479 6.9226943727e-05 0.899675
FIX 1989 6.6282947233e-04 3818.8622 6.6282947233e-04 1.190248
FIX 1990 1.6992192843e-04 978.9975 1.6992192843e-04 0.721880
FIX 1991 9.2620313826e-04 5336.2777 9.2620313826e-04 0.724381
FIX 1992 2.8178167597e-06 16.2347 2.8178167597e-06 0.970693
FIX 1993 9.5050572014e-05 547.6296 9.5050572014e-05 0.799150
FIX 1994 2.1910940308e-04 1262.3890 2.1910940308e-04 1.116229
FIX 1995 -2.1783734447e-05 -125.5060 -2.1783734447e-05 0.777644
FIX 1996 6.2815056359e-04 3619.0612 6.2815056359e-04 0.942686
FIX 1997 3.9133619821e-05 225.4666 3.9133619821e-05 0.978945
FIX 1998 6.6769395637e-04 3846.8887 6.6769395637e-04 1.057214
FIX 1999 -7.3077849731e-04 -4210.3474 -7.3077849731e-04 0.886672
FIX 2000 -7.7843301643e-05 -448.4907 -7.7843301643e-05 0.867417
FIM_FAMILIA FIX n=2000 mu_diferente_entre_caminhos=0 t=564.2s
Tempo total: 564.2s

## research/tarefas/T-255/outbox/tabelas/preregistro.txt

PRE-REGISTRO T-255 (cientifico-T255-s1, 2026-10-14), escrito ANTES de qualquer compilacao ou corrida de T-255; congelado por sha256 (LF) no resultado.md. Nenhum numero de replica de theta existe no momento da escrita.

OBJETO. OP-932: medir theta_lin por replica no nulo FIX (sementes independentes) a X=10^7 e 10^8, M>=1000, e dizer se "theta nao discrimina" (T-245) se sustenta, comparando delta = |theta_lin(v2) - theta_lin(original)| (tabelas de T-245, 4 casas) com a distribuicao de theta_lin do nulo.

VALORES DE REFERENCIA (leitura das tabelas de T-245 no bundle; nao medidos aqui). theta_lin = linha "LINEAR (mu*pi)" 3a coluna de out_logd_{orig,v2}_{7,8}.txt: 10^7 orig 0,9667 v2 1,0165 (delta 0,0498); 10^8 orig 0,8364 v2 0,8054 (delta 0,0310). sd de theta_lin do nulo LEG (M=40, replicas correlacionadas) de T-245 stats.txt: 0,13174 (10^7) e 0,070464 (10^8). SEED0: theta_lin v2 = 1,0165 e 0,8054; mu(v2) = -0,00074189 e 0,00013127.

DESENHO. Codigo: nulo-t255.inc = cabeca de nulo-t252.inc (T-252) verbatim ate antes de "T-252: replicas e main novos" + driver novo (replica FIX = modo 1 de T-252: estado inicial splitmix64(seed*0xD1B54A32D192ED03+0x2545F4914F6CDD1D), um bit por primo, sm_next). Por replica FIX: mu pelo caminho de T-252 (replica_fix) e, pelo MESMO fluxo, amostras_fix (copia de amostras() com a inicializacao FIX) + theta_de(sl,mu,-0.3,1.0,4000) (mesma funcao e parametros de SEED0; nt=1200). Comando por escala: nulo_k.exe <cache> 40 2000 = LEG seeds 1..40 (com theta; controle de pipeline contra T-245) e FIX seeds 1..2000. PRIMARIA: FIX seeds 1..1000 (M=1000). SECUNDARIA: FIX seeds 1..2000 (M=2000). Compilacao: g++ -O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=<X>LL. Gerador gera-copias-t255.js; estatistica stats-t255.js; lancador roda-t255.js (carga e CPU, OP-440). Escalas 10^7 e 10^8 em paralelo (2 processos monothread). Todos os .cpp (m2_ec_logdetrend, cornacchia-sucessor, compute-ap-sucessor) ja estao declarados no manifesto com origem_estado antes do primeiro build (OP-921).

ESTATISTICAS (definidas aqui, antes de ver dados). Por escala: m = mediana (tipo 7) de theta_lin das replicas FIX primarias; D_i = |theta_i - m|; p95D = percentil 95 tipo 7 (indice 0,95*(n-1)) de D_i; bootstrap percentil B=10000, xorshift64 semente 20261014, IC95 de p95D. Complementares (nao sao o criterio): (i) fracao de replicas com D_i >= delta; (ii) pares disjuntos (seed 2j-1, 2j) |theta_a - theta_b|, p95 tipo 7 e fracao >= delta (nulo de uma DIFERENCA entre duas realizacoes independentes; observacao: original e v2 compartilham quase todos os sinais, logo este nulo de pares e conservador contra "discrimina"); (iii) sd de theta FIX / sd de theta LEG da propria corrida (40 replicas) e / sd de T-245; (iv) delta/sd.

CONTROLES (instrumento; falha em (a), (b) ou (c) => estado erro/inconclusivo). (a) GT: pi(10^7)=664579, pi(10^8)=5761455 na linha GT; Hasse violado 0; zeros de v2 em p=1 mod 3 = 3 (7, 13, 181). (b) SEED0: mu(v2) igual em 8 decimais e theta_lin(v2) igual em 4 decimais (precisao da referencia) aos valores de referencia. (c) LEG seeds 1..40: mu igual em 8 decimais e theta_lin igual em 4 decimais as 40 linhas SEED 1..40 de T-245 out_nulo_{7,8}.txt (criterio 40 de 40 em cada). (d) mu_replica == mu_amostras bit a bit nas replicas FIX (0 diferencas); (e) mean, sd, p95 tipo 7 de mu FIX (M=1000) iguais aos de T-253 stats_prim_{7,8}.txt em 5 algarismos significativos (mesmo fluxo de sementes).

HIPOTESE / PREDICOES (juizo, nada medido). H: "theta nao discrimina" se sustenta: em ambas as escalas delta <= p95D. Predicoes: (P1) delta < p95D em 10^7 e em 10^8, com fracao de replicas D_i >= delta acima de 50 por cento; (P2) sd theta FIX / sd theta LEG da corrida fora de 0,9-1,1 em pelo menos uma escala (T-253 mediu razao FIX/LEG de sd de mu de 1,21 e 1,12); (P3) distribuicao de theta nao gaussiana (T-245 viu min 0,4435 contra mediana ~0,95 em 10^7): p95D maior que 1,645*sd e/ou cauda esquerda pesada [juizo, visto em 40 replicas de T-245].

CRITERIO DE MORTE (tarefa.md, aplicado como escrito na familia PRIMARIA, M=1000): a afirmacao "theta nao discrimina" e abandonada se, a 10^7 OU a 10^8, delta > p95D. O criterio de OP-932 (sd FIX dentro de 10 por cento do sd de T-245 => conclusao de T-245 intacta; falha de SEED0 em reproduzir) e reportado a parte. Se disparar, a execucao e entregue como resultado_entregue com a declaracao de que disparou (o revisor-critico pratica a transicao terminal). Se nao disparar, estado `passou` = execucao satisfez o criterio; "theta nao discrimina" nao fica provada: delta <= p95D e ausencia de evidencia de discriminacao com UMA estatistica de dispersao, e nao poder (potencia) nem equivalencia.

CUSTO E CARGA (OP-440). Esperado [relato: T-253 resultado.md via OP-932]: a_p de v2 ~28 s a 10^7 e ~308 s a 10^8; replicas FIX com theta: custo desconhecido (4000 alphas x 1200 amostras x pow por replica); limite: se uma escala nao terminar em 4 h, resultado inconclusivo. Binarios, cache de V e saidas brutas em tmpdir (scratch); copias em tabelas/.

ESTADOS: passou | falhou | inconclusivo | erro. Rigor pretendido: R2. LIMITES: um unico modelo nulo (sinais independentes, |a_p| de v2 preservado); o nulo preserva |a_p| de v2, nao o de original; theta_lin(original) e (v2) vem de uma unica realizacao cada e 4 casas; nao ha ablacao da guarda (OP-925); nao promove claim nem retrata C-012/C-013.

## research/tarefas/T-245/outbox/tabelas/out_logd_orig_7.txt

============================================================
  OP-011: M2 EC DETRENDING LOGARITMICO
  y^2 = x^3 + 7 (secp256k1) | Escala: 1e+07
  Drift correto: C*log(X), NAO mu*pi(X)
============================================================

  Small primes: 447 (up to 3164)
  Small primes done: 447, S2=62.82 (0.0s)

  Total: 664579 primos, S2=83536.66
  Tempo: 17.1s

  1162 amostras em [503, 9917759]

  mu_linear = 0.12569862
  Log fit: S2 ~ 4501.4136 * ln(X) + (-41457.3163)  R2=0.523655
  => C_log = 4501.4136

============================================================
  RESULTADO: theta_EC por metodo de detrending
============================================================
  Metodo              theta     CV
  RAW (nenhum)        1.2000    0.9345
  LINEAR (mu*pi)      0.9667    0.7970
  LOG (C*lnX)         0.5478    0.5018
  LOGFIT (A*lnX+B)    0.6524    0.8348
  theta_Riemann       0.5030    (referencia)

  M2 tabela — LOGFIT detrend:
  Janela       a=+0.00 a=+0.10 a=+0.20 a=+0.30 a=+0.40 a=+0.50  n
  [500,5K]     70816292.55 17452067.90 4353584.25 1098346.65 279975.21 72042.10 242
  [5K,50K]     11273093.77 1460512.30 192414.34 25860.08 3556.85  502.06 279
  [50K,500K]   105535086.54 9306069.37 833712.22 75907.26 7023.95  660.39 279
  [500K,5M]    83093199.83 5046530.40 312708.11 19716.35 1261.59   81.73 279
  [5M,50M]     1127779209.36 47030555.93 1963676.79 82093.09 3436.39  144.04  83
  [50M,500M]      0.00    0.00    0.00    0.00    0.00    0.00   0
  [500M,1G]       0.00    0.00    0.00    0.00    0.00    0.00   0

  Diagnostico: S2_logfit / X^0.152
  X             S2_raw      S2_logfit   S2lf/X^a    ratio
           503       13.79    13469.65   5220.8020
           509       13.79    13416.28   5190.7266
           521       13.79    13311.39   5131.8916
           523       15.32    13295.67   5122.8411
           541       13.34    13141.37   5037.3529
           547       13.38    13091.77   5009.9119
           557       13.38    13010.22   4964.9811
           563       13.38    12961.99   4938.5070
           569       13.38    12914.27   4912.3855
           571       14.05    12899.14   4904.0098
           577       14.05    12852.09   4878.3452
           587       14.05    12774.75   4836.3086
           593       14.05    12728.97   4811.5169
           599       14.05    12683.65   4787.0390
           601       13.11    12667.71   4778.5943
           607       13.93    12623.80   4754.8302
           613       15.82    12581.43   4731.7715
           617       15.82    12552.15   4716.0846
           631       17.54    12452.86   4662.8137
           641       17.54    12382.08   4625.2178
           647       19.39    12342.00   4603.7044
           653       19.39    12300.45   4581.7566
           659       19.39    12259.28   4560.0615
           673       19.84    12165.10   4510.5598
           677       19.84    12138.42   4496.6075
           683       19.84    12098.70   4475.8726
           691       21.40    12047.84   4449.1565
           701       21.40    11983.17   4415.5949
           709       23.39    11934.08   4389.9096
           719       23.39    11871.03   4357.4098
           727       23.58    11821.41   4331.8856
           733       25.16    11786.00   4313.5046
           739       26.52    11750.66   4295.2340
           751       28.42    11680.05   4258.9585
           757       29.48    11645.29   4241.1362
           769       29.40    11574.42   4205.2369
           787       29.40    11470.27   4152.7315
           797       29.40    11413.43   4124.2123
           809       29.40    11346.16   4090.5798
           821       31.37    11281.85   4058.2785
           829       32.79    11239.62   4037.1196
           839       32.79    11185.64   4010.3993
           853       34.78    11113.14   3974.3695
           857       34.78    11092.08   3964.0115
           863       34.34    11060.23   3948.4301
           877       36.33    10989.78   3913.6738
           887       36.06    10938.48   3888.6792
           907       36.06    10838.11   3839.9296
           919       34.31    10777.19   3810.7090
           929       34.31    10728.48   3787.2329
           937       34.31    10689.88   3768.6809
           947       34.31    10642.09   3745.7706
           953       34.31    10613.66   3732.1706
           967       36.27    10549.98   3701.5425
           971       36.27    10531.40   3692.6997
           977       36.27    10503.67   3679.5216
           991       35.73    10439.08   3648.9778
           997       33.86    10410.04   3635.4818
          1009       33.27    10355.59   3609.8783
          1019       33.27    10311.19   3589.0064
          1031       32.83    10258.06   3564.1473
          1039       30.81    10221.24   3547.1758
          1049       30.81    10178.12   3527.0612
          1061       30.81    10126.92   3503.2416
          1087       33.32    10020.46   3453.6487
          1097       33.32     9979.23   3434.6455
          1109       33.32     9930.26   3412.1291
          1117       35.26     9899.85   3397.9565
          1129       37.08     9853.57   3376.5687
          1151       37.08     9766.69   3336.9732
          1153       35.26     9757.05   3332.7975
          1163       35.26     9718.18   3315.1547
          1171       34.93     9687.00   3301.0687
          1181       34.93     9648.72   3283.7675
          1193       34.93     9603.22   3263.2495
          1201       34.99     9573.19   3249.7352
          1213       35.48     9528.92   3229.8125
          1223       35.48     9491.97   3213.2637
          1231       35.48     9462.62   3200.1477
          1249       35.48     9397.27   3171.0277
          1259       35.48     9361.38   3155.0789
          1277       35.48     9297.48   3126.7718
          1283       35.48     9276.37   3117.4484
          1297       35.59     9227.63   3095.9430
          1307       37.11     9194.58   3081.2467
          1319       37.11     9153.44   3063.1914
          1327       38.57     9127.68   3051.7574
          1361       38.57     9013.80   3002.0880
          1373       38.57     8974.28   2984.9322
          1381       38.57     8948.13   2973.6004
          1399       38.57     8889.84   2948.4058
          1409       38.57     8857.77   2934.5859
          1423       38.04     8812.74   2915.2705
          1429       39.92     8795.68   2907.7617
          1447       37.92     8737.33   2882.9698
          1453       37.97     8718.76   2875.0279
          1471       38.68     8664.05   2851.6323
          1481       38.68     8633.55   2838.6627
          1489       41.56     8612.18   2829.3132
          1511       41.56     8546.16   2801.3562
          1523       41.56     8510.55   2786.3240
          1531       41.56     8486.97   2776.3859
          1543       41.56     8451.82   2761.6018
          1553       41.84     8423.02   2749.4841
          1567       42.72     8383.51   2732.8466
          1579       41.92     8348.36   2718.2285
          1597       42.65     8298.07   2697.1891
          1607       42.65     8269.97   2685.5006
          1619       42.65     8236.48   2671.5958
          1637       43.19     8187.26   2651.1599
          1657       44.91     8134.31   2629.1472
          1693       44.23     8036.88   2589.1633
          1699       43.92     8020.64   2582.5390
          1721       43.92     7962.73   2558.8706
          1733       44.88     7932.41   2546.4315
          1741       45.70     7912.50   2538.2560
          1759       46.78     7867.28   2519.7978
          1777       46.44     7821.12   2501.1300
          1787       48.41     7797.82   2491.5493
          1801       48.95     7763.24   2477.5513
          1823       48.95     7708.58   2455.5625
          1831       50.80     7690.72   2448.2378
          1847       50.80     7651.55   2432.5436
          1861       51.94     7618.70   2419.3133
          1877       52.33     7580.56   2404.0632
          1901       54.11     7525.14   2381.8737
          1907       54.11     7510.95   2376.2426
          1931       54.11     7454.66   2353.9418
          1949       52.17     7410.96   2336.8371
          1973       53.92     7357.61   2315.6929
          1987       53.92     7325.78   2303.1928
          4969       90.18     3236.08    884.7978
         12433      201.75     -780.75   -185.6307
         31091      435.15    -4673.19   -966.2763
         77761     1016.19    -8218.70  -1477.8533
        194507     2335.88   -11026.03  -1724.1719
        486511     5299.48   -12189.28  -1657.5818
       1216951    12009.85    -9606.01  -1135.9835
       3044017    27924.30     2181.41    224.3366
       7614179    64788.21    34918.27   3122.8231

============================================================
  PROGRESSO: logfit reduziu theta de 1.200 -> 0.652
  Delta vs 0.5: 0.152 (escalar para 10^10 pode fechar)
============================================================

Tempo total: 17.3s

## research/tarefas/T-245/outbox/tabelas/out_logd_orig_8.txt

============================================================
  OP-011: M2 EC DETRENDING LOGARITMICO
  y^2 = x^3 + 7 (secp256k1) | Escala: 1e+08
  Drift correto: C*log(X), NAO mu*pi(X)
============================================================

  Small primes: 1229 (up to 10002)
  Small primes done: 1229, S2=170.27 (0.0s)

  Total: 5761455 primos, S2=729155.20
  Tempo: 219.3s

  1180 amostras em [503, 98987153]

  mu_linear = 0.12655748
  Log fit: S2 ~ 26301.5938 * ln(X) + (-261878.4494)  R2=0.436796
  => C_log = 26301.5938

============================================================
  RESULTADO: theta_EC por metodo de detrending
============================================================
  Metodo              theta     CV
  RAW (nenhum)        1.2000    1.1755
  LINEAR (mu*pi)      0.8364    0.6745
  LOG (C*lnX)         0.5536    0.4780
  LOGFIT (A*lnX+B)    0.6399    0.9907
  theta_Riemann       0.5030    (referencia)

  M2 tabela — LOGFIT detrend:
  Janela       a=+0.00 a=+0.10 a=+0.20 a=+0.30 a=+0.40 a=+0.50  n
  [500,5K]     4708700840.64 1143411916.12 281505536.52 70196745.72 17710456.06 4516038.77 208
  [5K,50K]     360186989.81 58042628.40 9503635.83 1576192.61 264103.91 44614.43 226
  [50K,500K]   2830812812.28 240856489.43 20778515.46 1818990.37 161687.87 14599.16 226
  [500K,5M]    9126506288.29 519862503.14 30108895.37 1772887.28 106089.73 6447.34 226
  [5M,50M]     6213360913.41 226415630.27 8488401.10 326684.66 12867.57  516.96 226
  [50M,500M]   111069355627.45 2929388590.73 77362319.47 2045807.31 54174.53 1436.59  68
  [500M,1G]       0.00    0.00    0.00    0.00    0.00    0.00   0

  Diagnostico: S2_logfit / X^0.140
  X             S2_raw      S2_logfit   S2lf/X^a    ratio
           503       13.79    98280.80  41174.4196
           509       13.79    97968.92  40975.7462
           521       13.79    97356.04  40586.9181
           541       13.34    96364.83  39962.5964
           547       13.38    96074.78  39780.8989
           557       13.38    95598.29  39483.4336
           563       13.38    95316.48  39308.0961
           569       13.38    95037.67  39135.0470
           571       14.05    94946.05  39078.1388
           577       14.05    94671.12  38908.0577
           587       14.05    94219.19  38629.3797
           593       14.05    93951.71  38464.9676
           599       14.05    93686.93  38302.5941
           601       13.11    93598.32  38248.5314
           607       13.93    93337.85  38089.1379
           613       15.82    93081.05  37932.1217
           631       17.54    92321.57  37470.6438
           641       17.54    91908.01  37220.8511
           647       19.39    91664.82  37074.0216
           653       19.39    91422.03  36928.1206
           659       19.39    91181.47  36783.8645
           673       19.84    90629.01  36453.6601
           683       19.84    90241.07  36222.8207
           691       21.40    89936.35  36041.7576
           701       21.40    89558.45  35818.2642
           709       23.39    89261.98  35643.0796
           719       23.39    88893.60  35426.5205
           727       23.58    88602.76  35256.0077
           733       25.16    88388.17  35130.2130
           739       26.52    88175.11  35005.5983
           751       28.42    87753.35  34759.7626
           757       29.48    87545.11  34638.7031
           761       29.48    87406.49  34558.3773
           769       29.40    87131.37  34399.2509
           787       29.40    86522.82  34048.6387
           797       29.40    86190.73  33858.1080
           809       29.40    85797.67  33633.3336
           821       31.37    85412.37  33413.4119
           827       31.20    85220.68  33304.4872
           839       32.79    84843.37  33090.2976
           853       34.78    84410.10  32845.2044
           859       34.34    84225.30  32741.1826
           877       36.33    83681.84  32435.7107
           887       36.06    83383.37  32268.8088
           907       36.06    82796.91  31942.0854
           919       34.31    82449.46  31749.6259
           929       34.31    82164.81  31592.1564
           937       34.31    81939.28  31467.6832
           941       34.31    81827.24  31405.9386
           953       34.31    81493.96  31222.6361
           967       36.27    81112.35  31013.1098
           971       36.27    81003.77  30953.7215
           983       36.27    80680.72  30777.3578
           991       35.73    80466.99  30661.0500
          1009       33.27    79991.09  30403.0729
          1013       33.27    79887.02  30346.7238
          1021       32.83    79679.69  30234.6815
          1031       32.83    79423.34  30096.3534
          1049       30.81    78966.08  29850.7362
          1061       30.81    78666.92  29690.3744
          1063       32.80    78619.38  29664.6180
          1087       33.32    78032.67  29351.4477
          1097       33.32    77791.81  29223.3977
          1109       33.32    77505.67  29071.6331
          1123       36.22    77178.61  28898.2112
          1129       37.08    77039.32  28824.5675
          1151       37.08    76531.73  28557.4659
          1153       35.26    76484.25  28532.8169
          1171       34.93    76076.49  28319.2802
          1181       34.93    75852.84  28202.4645
          1193       34.93    75586.94  28063.8936
          1201       34.99    75411.21  27972.4907
          1213       35.48    75150.21  27836.9414
          1229       35.48    74805.55  27658.5351
          1249       35.48    74380.97  27439.5351
          1259       35.48    74171.23  27331.6594
          1277       35.48    73797.86  27140.1355
          1289       35.48    73551.86  27014.3034
          1303       37.11    73269.36  26869.9211
          1319       37.11    72948.36  26706.5763
          1361       38.57    72125.37  26289.7702
          1373       38.57    71894.49  26173.4579
          1399       38.57    71401.08  25925.7205
          1423       38.04    70953.17  25701.8677
          1427       38.04    70879.34  25665.0462
          1447       37.92    70513.15  25482.7986
          1459       39.44    70297.45  25375.5184
          1481       38.68    69903.06  25180.3907
          1487       40.68    69798.72  25128.5915
          1511       41.56    69378.48  24921.4317
          1523       41.56    69170.43  24819.2222
          1543       41.56    68827.28  24651.0764
          1549       41.84    68725.49  24601.2600
          1567       42.72    68422.50  24453.2560
          1583       41.92    68154.50  24322.8942
          1597       42.65    67923.64  24210.6711
          1613       42.65    67661.44  24083.6110
          1637       43.19    67273.53  23896.1236
          1657       44.91    66955.85  23742.9250
          1663       44.91    66860.79  23697.2316
          1693       44.23    66389.86  23471.5589
          1697       44.23    66327.80  23441.8768
          1721       43.92    65958.11  23265.4805
          1733       44.88    65776.32  23178.8200
          1753       48.76    65478.40  23036.8344
          1777       46.44    65118.44  22866.6632
          1787       48.41    64972.81  22797.6245
          1811       48.95    64622.46  22632.4274
          1823       48.95    64448.76  22550.7525
          1847       50.80    64106.60  22390.0362
          1861       51.94    63909.12  22297.5044
          1879       54.11    63658.12  22180.0508
          1901       54.11    63351.96  22037.4706
          1931       54.11    62940.13  21846.3187
          1949       52.17    62694.16  21732.7227
          1973       53.92    62374.01  21584.7627
          1979       53.92    62294.14  21547.9729
          1997       54.21    62056.29  21438.5319
          4993       92.27    37991.81  11546.1526
         12611      201.86    13732.12   3666.1220
         31847      445.22   -10389.63  -2436.6938
         80387     1045.07   -34142.66  -7034.9052
        200971     2392.36   -56895.74  -10312.9691
        507461     5438.58   -78211.61  -12454.1422
       1281521    12608.51   -95407.03  -13346.0911
       3236329    29441.66  -102939.47  -12649.8742
       8173019    69189.81   -87557.08  -9452.0434
      20640149   165544.88   -15567.81  -1476.3589
      52124591   395209.51   189731.06  15806.4056

============================================================
  PROGRESSO: logfit reduziu theta de 1.200 -> 0.640
  Delta vs 0.5: 0.140 (escalar para 10^10 pode fechar)
============================================================

Tempo total: 219.8s

## research/tarefas/T-245/outbox/tabelas/out_logd_v2_7.txt

============================================================
  OP-011: M2 EC DETRENDING LOGARITMICO
  y^2 = x^3 + 7 (secp256k1) | Escala: 1e+07
  Drift correto: C*log(X), NAO mu*pi(X)
============================================================

  Small primes: 447 (up to 3164)
  Small primes done: 447, S2=3.28 (0.0s)

  Total: 664579 primos, S2=-493.04
  Tempo: 28.8s

  1162 amostras em [503, 9917759]

  mu_linear = -0.00074189
  Log fit: S2 ~ -2.7637 * ln(X) + (58.8460)  R2=0.002346
  => C_log = -2.7637

============================================================
  RESULTADO: theta_EC por metodo de detrending
============================================================
  Metodo              theta     CV
  RAW (nenhum)        0.9772    0.6081
  LINEAR (mu*pi)      1.0165    0.7474
  LOG (C*lnX)         0.8154    0.5848
  LOGFIT (A*lnX+B)    0.8062    0.3506
  theta_Riemann       0.5030    (referencia)

  M2 tabela — LOGFIT detrend:
  Janela       a=+0.00 a=+0.10 a=+0.20 a=+0.30 a=+0.40 a=+0.50  n
  [500,5K]     1036.82  232.93   53.53   12.58    3.02    0.74 242
  [5K,50K]     2542.61  355.24   50.61    7.36    1.09    0.17 279
  [50K,500K]   21557.81 1714.13  137.03   11.02    0.89    0.07 279
  [500K,5M]    20426.21 1220.62   74.34    4.61    0.29    0.02 279
  [5M,50M]     200834.22 8318.99  345.03   14.33    0.60    0.02  83
  [50M,500M]      0.00    0.00    0.00    0.00    0.00    0.00   0
  [500M,1G]       0.00    0.00    0.00    0.00    0.00    0.00   0

  Diagnostico: S2_logfit / X^0.306
  X             S2_raw      S2_logfit   S2lf/X^a    ratio
           503        1.00      -40.65     -6.0535
           509        1.00      -40.62     -6.0267
           521        1.00      -40.56     -5.9744
           523        2.53      -39.02     -5.7406
           541        0.55      -40.90     -5.9559
           547        0.60      -40.83     -5.9252
           557        0.60      -40.78     -5.8852
           563        0.60      -40.75     -5.8616
           569        0.60      -40.72     -5.8384
           571        1.27      -40.04     -5.7349
           577       -0.19      -41.47     -5.9205
           587       -0.19      -41.42     -5.8826
           593       -0.19      -41.39     -5.8604
           599       -0.19      -41.36     -5.8384
           601       -1.13      -42.29     -5.9635
           607       -0.32      -41.45     -5.8274
           613        1.58      -39.53     -5.5400
           617        1.58      -39.51     -5.5264
           631        1.32      -39.70     -5.5158
           641        1.32      -39.66     -5.4833
           647        3.18      -37.78     -5.2086
           653        3.18      -37.76     -5.1904
           659        3.18      -37.73     -5.1724
           673        3.63      -37.22     -5.0701
           677        3.63      -37.21     -5.0587
           683        3.63      -37.18     -5.0418
           691        5.19      -35.59     -4.8087
           701        5.19      -35.55     -4.7823
           709        7.18      -33.53     -4.4947
           719        7.18      -33.49     -4.4703
           727        7.36      -33.27     -4.4264
           733        8.95      -31.66     -4.2015
           739       10.31      -30.28     -4.0079
           751       12.21      -28.34     -3.7324
           757       13.26      -27.26     -3.5820
           769       13.19      -27.29     -3.5685
           787       12.08      -28.33     -3.6785
           797       12.08      -28.30     -3.6598
           809       12.08      -28.26     -3.6378
           821       14.05      -26.25     -3.3642
           829       15.47      -24.80     -3.1689
           839       15.47      -24.77     -3.1530
           853       17.46      -22.73     -2.8798
           857       17.46      -22.72     -2.8740
           863       17.02      -23.15     -2.9214
           877       19.01      -21.11     -2.6512
           887       18.74      -21.35     -2.6718
           907       16.78      -23.24     -2.8895
           919       15.03      -24.96     -3.0899
           929       15.03      -24.93     -3.0760
           937       13.89      -26.05     -3.2057
           947       13.89      -26.02     -3.1917
           953       13.89      -26.00     -3.1834
           967       15.85      -24.00     -2.9252
           971       15.85      -23.99     -2.9201
           977       15.85      -23.97     -2.9126
           991       15.31      -24.47     -2.9605
           997       13.44      -26.32     -3.1787
          1009       12.84      -26.89     -3.2350
          1019       12.84      -26.86     -3.2220
          1031       12.41      -27.26     -3.2590
          1039       10.38      -29.26     -3.4898
          1049       10.38      -29.24     -3.4765
          1061        9.12      -30.47     -3.6105
          1087       11.63      -27.89     -3.2805
          1097       10.33      -29.17     -3.4208
          1109       10.33      -29.14     -3.4060
          1117       12.28      -27.17     -3.1693
          1129       14.09      -25.33     -2.9442
          1151       14.09      -25.27     -2.9207
          1153       12.27      -27.09     -3.1295
          1163       12.27      -27.07     -3.1185
          1171       11.95      -27.37     -3.1467
          1181       11.95      -27.35     -3.1358
          1193       11.95      -27.32     -3.1229
          1201       12.00      -27.24     -3.1079
          1213       12.49      -26.73     -3.0398
          1223       12.49      -26.71     -3.0296
          1231       11.10      -28.08     -3.1796
          1249        8.43      -30.71     -3.4614
          1259        8.43      -30.69     -3.4505
          1277        8.43      -30.65     -3.4311
          1283        7.23      -31.84     -3.5592
          1297        7.34      -31.70     -3.5322
          1307        8.86      -30.16     -3.3521
          1319        8.86      -30.13     -3.3400
          1327       10.32      -28.66     -3.1706
          1361       10.32      -28.59     -3.1385
          1373       10.32      -28.56     -3.1274
          1381        9.16      -29.70     -3.2466
          1399        7.53      -31.30     -3.4074
          1409        7.53      -31.28     -3.3978
          1423        7.00      -31.78     -3.4420
          1429        8.88      -29.89     -3.2332
          1447        6.88      -31.85     -3.4323
          1453        6.93      -31.79     -3.4211
          1471        7.64      -31.05     -3.3285
          1481        7.64      -31.03     -3.3196
          1489       10.52      -28.13     -3.0048
          1511       10.52      -28.09     -2.9871
          1523       10.52      -28.07     -2.9775
          1531        8.89      -29.69     -3.1444
          1543        7.56      -30.99     -3.2745
          1553        7.84      -30.70     -3.2367
          1567        8.73      -29.79     -3.1322
          1579        7.92      -30.57     -3.2072
          1597        8.65      -29.81     -3.1169
          1607        8.65      -29.80     -3.1092
          1619        6.73      -31.70     -3.2998
          1637        7.27      -31.12     -3.2287
          1657        8.99      -29.36     -3.0355
          1693        6.65      -31.65     -3.2504
          1699        6.33      -31.96     -3.2783
          1721        6.33      -31.92     -3.2618
          1733        7.30      -30.94     -3.1546
          1741        8.11      -30.11     -3.0659
          1759        9.19      -29.00     -2.9437
          1777        8.86      -29.31     -2.9653
          1787       10.83      -27.33     -2.7601
          1801        9.65      -28.48     -2.8699
          1823        9.65      -28.45     -2.8558
          1831       11.49      -26.59     -2.6657
          1847       11.49      -26.56     -2.6562
          1861       12.63      -25.41     -2.5347
          1877       11.06      -26.96     -2.6823
          1901       12.83      -25.15     -2.4924
          1907       12.83      -25.14     -2.4891
          1931       12.83      -25.10     -2.4762
          1949       10.90      -27.01     -2.6568
          1973       12.64      -25.23     -2.4727
          1987       11.54      -26.31     -2.5730
          4969       -7.17      -42.49     -3.1383
         12433       15.93      -16.86     -0.9402
         31091      -24.78      -55.03     -2.3184
         77761       34.64        6.92      0.2201
        194507      137.26      112.07      2.6932
        486511      249.91      227.25      4.1247
       1216951      139.26      119.14      1.6332
       3044017       62.39       44.81      0.4639
       7614179     -419.46     -434.51     -3.3977

============================================================
  PROGRESSO: logfit reduziu theta de 0.977 -> 0.806
  Delta vs 0.5: 0.306 (escalar para 10^10 pode fechar)
============================================================

Tempo total: 29.2s

## research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt

============================================================
  OP-011: M2 EC DETRENDING LOGARITMICO
  y^2 = x^3 + 7 (secp256k1) | Escala: 1e+08
  Drift correto: C*log(X), NAO mu*pi(X)
============================================================

  Small primes: 1229 (up to 10002)
  Small primes done: 1229, S2=7.58 (0.0s)

  Total: 5761455 primos, S2=756.28
  Tempo: 332.8s

  1180 amostras em [503, 98987153]

  mu_linear = 0.00013127
  Log fit: S2 ~ 19.4116 * ln(X) + (-168.9291)  R2=0.054977
  => C_log = 19.4116

============================================================
  RESULTADO: theta_EC por metodo de detrending
============================================================
  Metodo              theta     CV
  RAW (nenhum)        0.8387    0.6586
  LINEAR (mu*pi)      0.8054    0.6719
  LOG (C*lnX)         0.6489    0.4766
  LOGFIT (A*lnX+B)    0.7749    0.5568
  theta_Riemann       0.5030    (referencia)

  M2 tabela — LOGFIT detrend:
  Janela       a=+0.00 a=+0.10 a=+0.20 a=+0.30 a=+0.40 a=+0.50  n
  [500,5K]     1292.83  319.52   79.72   20.07    5.10    1.30 208
  [5K,50K]     1945.55  249.73   32.30    4.21    0.55    0.07 226
  [50K,500K]   12550.99  999.49   80.19    6.49    0.53    0.04 226
  [500K,5M]    13301.26  736.92   41.84    2.44    0.15    0.01 226
  [5M,50M]     234272.54 8584.25  320.87   12.21    0.47    0.02 226
  [50M,500M]   483401.79 13264.71  364.47   10.03    0.28    0.01  68
  [500M,1G]       0.00    0.00    0.00    0.00    0.00    0.00   0

  Diagnostico: S2_logfit / X^0.275
  X             S2_raw      S2_logfit   S2lf/X^a    ratio
           503        1.00       49.18      8.8947
           509        1.00       48.95      8.8242
           521        1.00       48.50      8.6868
           541        0.55       47.32      8.3884
           547        0.60       47.15      8.3328
           557        0.60       46.79      8.2295
           563        0.60       46.59      8.1688
           569        0.60       46.38      8.1091
           571        1.27       46.98      8.2063
           577       -0.19       45.32      7.8937
           587       -0.19       44.99      7.7987
           593       -0.19       44.79      7.7428
           599       -0.19       44.60      7.6877
           601       -1.13       43.59      7.5079
           607       -0.32       44.21      7.5937
           613        1.58       45.92      7.8657
           631        1.32       45.10      7.6641
           641        1.32       44.79      7.5794
           647        3.18       46.47      7.8423
           653        3.18       46.29      7.7923
           659        3.18       46.11      7.7429
           673        3.63       46.15      7.7052
           683        3.63       45.87      7.6264
           691        5.19       47.20      7.8231
           701        5.19       46.92      7.7462
           709        7.18       48.69      8.0134
           719        7.18       48.42      7.9380
           727        7.36       48.39      7.9091
           733        8.95       49.82      8.1243
           739       10.31       51.02      8.3018
           751       12.21       52.61      8.5219
           757       13.26       53.50      8.6486
           761       13.26       53.40      8.6196
           769       13.19       53.13      8.5506
           787       12.08       51.57      8.2478
           797       12.08       51.33      8.1802
           809       12.08       51.04      8.1006
           821       14.05       52.72      8.3335
           827       13.88       52.40      8.2671
           839       15.47       53.72      8.4415
           853       17.46       55.39      8.6636
           859       17.02       54.81      8.5564
           877       19.01       56.40      8.7546
           887       18.74       55.91      8.6516
           907       16.78       53.51      8.2308
           919       15.03       51.51      7.8941
           929       15.03       51.30      7.8386
           937       13.89       49.99      7.6205
           941       13.89       49.91      7.5989
           953       13.89       49.66      7.5352
           967       15.85       51.34      7.7587
           971       15.85       51.26      7.7378
           983       15.85       51.02      7.6759
           991       15.31       50.33      7.5541
          1009       12.84       47.51      7.0962
          1013       12.84       47.43      7.0770
          1021       12.41       46.84      6.9738
          1031       12.41       46.65      6.9270
          1049       10.38       44.29      6.5457
          1061        9.12       42.81      6.3064
          1063       11.11       44.77      6.5913
          1087       11.63       44.85      6.5635
          1097       10.33       43.37      6.3312
          1109       10.33       43.16      6.2816
          1123       13.23       45.82      6.6452
          1129       14.09       46.58      6.7455
          1151       14.09       46.20      6.6558
          1153       12.27       44.34      6.3849
          1171       11.95       43.72      6.2686
          1181       11.95       43.56      6.2303
          1193       11.95       43.36      6.1850
          1201       12.00       43.29      6.1634
          1213       12.49       43.58      6.1885
          1229       12.49       43.33      6.1303
          1249        8.43       38.95      5.4868
          1259        8.43       38.80      5.4531
          1277        8.43       38.52      5.3932
          1289        7.23       37.14      5.1862
          1303        8.86       38.56      5.3686
          1319        8.86       38.32      5.3177
          1361       10.32       39.17      5.3890
          1373       10.32       39.00      5.3526
          1399        7.53       35.85      4.8947
          1423        7.00       34.99      4.7549
          1427        7.00       34.94      4.7439
          1447        6.88       34.55      4.6730
          1459        8.40       35.90      4.8457
          1481        7.64       34.86      4.6852
          1487        9.64       36.78      4.9379
          1511       10.52       37.35      4.9924
          1523       10.52       37.19      4.9611
          1543        7.56       33.98      4.5163
          1549        7.84       34.19      4.5386
          1567        8.73       34.85      4.6116
          1583        7.92       33.84      4.4664
          1597        8.65       34.40      4.5287
          1613        6.73       32.29      4.2388
          1637        7.27       32.55      4.2558
          1657        8.99       34.03      4.4350
          1663        7.33       32.29      4.2044
          1693        6.65       31.27      4.0508
          1697        6.65       31.22      4.0422
          1721        6.33       30.63      3.9508
          1733        7.30       31.46      4.0500
          1753       11.17       35.11      4.5058
          1777        8.86       32.54      4.1598
          1787       10.83       34.39      4.3904
          1811        9.65       32.96      4.1918
          1823        9.65       32.83      4.1679
          1847       11.49       34.42      4.3543
          1861       12.63       35.41      4.4702
          1879       12.83       35.43      4.4603
          1901       12.83       35.20      4.4177
          1931       12.83       34.90      4.3607
          1949       10.90       32.78      4.0862
          1973       12.64       34.29      4.2595
          1979       12.64       34.23      4.2486
          1997       11.83       33.25      4.1163
          4993       -5.07       -1.45     -0.1395
         12611       15.01        0.65      0.0485
         31847      -25.60      -57.94     -3.3508
         80387       31.20      -19.11     -0.8569
        200971      128.82       60.72      2.1159
        507461      174.67       88.58      2.3932
       1281521      160.31       56.24      1.1778
       3236329      -27.44     -149.49     -2.4268
       8173019     -430.61     -570.64     -7.1811
      20640149      207.86       49.84      0.4862
      52124591      976.70      800.70      6.0549

============================================================
  DRIFT RESIDUAL: theta_logfit=0.775 ainda alto
  Investigar drift de ordem superior
============================================================

Tempo total: 333.1s
