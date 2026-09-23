---
id: bundle:bf8c98b1-8b05-445b-83e5-aa2b81e7c76c:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:bf8c98b1-8b05-445b-83e5-aa2b81e7c76c
---

# Contexto — T-185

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

## research/tarefas/T-123/outbox/codigo/medir-empates-desempate.js

#!/usr/bin/env node
"use strict";
// T-123 — quantos vereditos de POS_A e POS_Q, a 1 casa, foram decididos pelo DESEMPATE (C3,
// "W menor") e nao pela estatistica? Conta empates exatos no topo da ordenacao sobre as MESMAS
// 25 grades, a MESMA cadeia congelada, o MESMO C1 com piso 10 e as MESMAS duas estatisticas.
//
// NADA DO INSTRUMENTO MUDA DE COMPORTAMENTO. O que e novo e a pergunta feita a saida.
//
// Entrada UNICA: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, nao escreve arquivo nenhum (so stdout).
//
// PROVENIENCIA — LEIA ANTES DE JULGAR QUALQUER NUMERO DAQUI.
// As linhas abaixo, do `const fs = require(...)` ate o fim de `episodios`, sao COPIA VERBATIM,
// byte a byte, de medir-resolucao-horas.js de T-120 (sha256
// 9af0e70f215419feb1a26db501fefe394cf9c83558daace334488dc0ed637108, congelado neste bundle),
// em dois trechos: as linhas 34 a 403 (o bloco herdado inteiro, do require ate o fim de
// verificarGroundTruth) e as linhas 413 a 444 (passagem, nomesPOS, nomesPOSguarda, inter,
// menos, lista, episodios). A UNICA excecao e este cabecalho.
//
// ZERO EDICOES DE COMPORTAMENTO. T-123 nao precisa de nenhuma: T-120 ja parametrizou a
// resolucao em FATOR_ORDEM e FATOR_S, e esta tarefa so usa os dois valores que T-120 ja rodou:
//   1 CASA  = (FATOR_S 10,   FATOR_ORDEM 10)   — a resolucao PUBLICADA da linhagem inteira,
//                                                 e a unica que o criterio de morte julga.
//                                                 RES-T-120 sec. 2.2 mede 82/82 celulas aqui.
//   3 CASAS = (FATOR_S 1000, FATOR_ORDEM 1000) — usada SO para a pergunta Q4 (o empate some?).
//
// Aquele arquivo, por sua vez, declara que seu bloco herdado e copia verbatim de
// medir-c1-q-selecao.js de T-118 (sha256 4218c32d...), que declara copia de medir-c1-selecao.js
// de T-116 (sha256 4999e06e...), que declara copia de medir-c2-selecao.js de T-114 (sha256
// 1a4f5859...), e vazaoAsOf de replay.js de T-106 (sha256 dd7b0433...).
//
// RES-T-118 sec. 2.1 registra que a primeira versao daquele programa falhou o ground truth
// (21 de 82) porque o executor REESCREVEU vazaoAsOf em vez de copia-lo. A licao foi copiar.
//
// O main() e as funcoes de varredura de empate sao NOVOS e estao abaixo do marcador de fim.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const CADEIA = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv");
const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const PISO_C1 = 10;      // RES-T-106 secao 1.4
const SEEDS = 200;       // pre-registro 1.8

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM — replay.js de T-106, via medir-c2-selecao.js de T-114
 * ------------------------------------------------------------------ */
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
// [T-120 EDICAO 1 de 2] a UNICA mudanca de comportamento desta copia. O congelado tinha:
//     const horas = (ms) => Math.round((ms / HORA) * 10) / 10;
// Dois fatores, e nao um, porque `horas` alimenta DUAS coisas distintas: a chave de ordenacao
// de `espera` (linha 101 do congelado), que escolhe o `gargalo`, e `media_recente_horas`
// (linha 114), que E a serie `s`. Trocar so a constante confundiria M1 (o piso sobre s) com
// M2 (a troca de gargalo). Com FATOR_S = FATOR_ORDEM = 10 esta copia e funcionalmente
// IDENTICA ao congelado, e a passagem P1 confere isso contra o ground truth de 82 celulas.
let FATOR_ORDEM = 10;
let FATOR_S = 10;
const horas = (ms) => Math.round((ms / HORA) * FATOR_ORDEM) / FATOR_ORDEM;
const horasS = (ms) => Math.round((ms / HORA) * FATOR_S) / FATOR_S;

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
        media_recente_horas: v.length ? horasS(v.reduce((s, d) => s + d, 0) / v.length) : null,   // [T-120 EDICAO 2 de 2] era horas(...)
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
function carregarCadeiaCongelada() {
  const buf = fs.readFileSync(CADEIA);
  const sha = crypto.createHash("sha256").update(buf).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);
  const corpo = buf.toString("utf8");
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.trim().split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: buf.length, linhas: corpo.trim().split("\n").length };
}

/* ----------------------------- estatistica ------------------------------ */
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

// NOVO — A(W) = max_t s / min_t s sobre as celulas com s estritamente positivo, que e a
// convencao do instrumento congelado (`validos`) e a que reproduz o ground truth publicado.
// Devolve a forma CHEIA (governante, pre-registro 1.5) e a ARREDONDADA (a publicada).
function calcularA(serie) {
  const validos = serie.filter((x) => x !== null && x !== undefined && x > 0);
  const comN = serie.filter((x) => x !== null && x !== undefined);
  if (!validos.length) return { A: null, Around: null, nValidos: 0, descartadas: comN.length };
  const A = Math.max(...validos) / Math.min(...validos);
  return { A, Around: Math.round(A * 10) / 10, nValidos: validos.length, descartadas: comN.length - validos.length };
}

// Ordenacao decrescente em A; empate resolve pelo W MENOR (C3, RES-T-106 sec. 1.4).
function ordenarPor(porW, campo) {
  return GRADE_W
    .filter((w) => porW[w][campo] !== null && Number.isFinite(porW[w][campo]))
    .sort((a, b) => (porW[b][campo] - porW[a][campo]) || (a - b));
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
  for (let t = Date.parse("2026-08-20T03:00:00Z"); t <= Date.parse("2026-08-26T09:00:00Z"); t += 6 * HORA) out.push(iso(t));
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
/* --------- constantes de conferencia, novas em T-118 (dados de entrada) --------- */
// POS_A: as 14 grades positivas sob A, de RES-T-116 secao 3.1. Entram como DADO DE ENTRADA;
// o programa recomputa POS_A do zero e confere contra esta lista (pre-registro 1.3).
const POS_A_PUBLICADO = ["G3", "S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
// as 11 de POS_A com min_t s = 0,1 no argmax de A — RES-T-116 secao 7.1, reconferidas em
// RC-T-116 achado 2. Usadas so para testar a predicao P2 (pre-registro 1.2).
const COM_PISO_RESOLUCAO = ["G3", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17"];
// as 5 saturadas sob C1 — RES-T-116 secao 3. Conferencia obrigatoria: C1 nao mudou.
const SATURADAS_PUBLICADO = ["G1", "S18", "S19", "S20", "S21"];

function medirGrade(cadeias, instantes) {
  const saidas = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  const gargalos = saidas.map((x) => x.gargalo);
  const porW = {};
  for (const w of GRADE_W) {
    const cel = gargalos.map((g) => (g ? g.janela[w] : { n: 0, cobertura: null, media_recente_horas: null }));
    const n = cel.map((c) => c.n);
    const cobertura = cel.map((c) => c.cobertura);
    const s = cel.map((c) => c.media_recente_horas);
    const q = calcularQ(s);
    const a = calcularA(s);
    const medN = mediana(n);                        // mediana sobre TODOS os instantes
    const validos = s.filter((x) => x !== null && x !== undefined);
    porW[w] = {
      w, n, cobertura, s,
      covMediana: mediana(cobertura.filter((x) => x !== null)),
      medianaN: medN,
      c1: medN !== null && medN >= PISO_C1,         // o filtro sob teste, INALTERADO
      guarda: q.m >= 3,                             // RES-T-106 sec. 1.4
      vacuo: n.some((x) => x === 0),                // OP-450
      // NOVO — min e max de s, para localizar o piso de resolucao de horas() (RES-T-116 7.1)
      minS: validos.length ? Math.min(...validos) : null,
      maxS: validos.length ? Math.max(...validos) : null,
      ...a, ...q,
    };
    // NOVO — a forma de DUAS CASAS de Q, que e a publicada em RES-T-107 sec. 3.2 e em
    // medicao.txt de T-114. Reportada ao lado; a CHEIA governa (pre-registro 1.4).
    porW[w].Qround = (porW[w].Q === null || !Number.isFinite(porW[w].Q))
      ? porW[w].Q
      : Math.round(porW[w].Q * 100) / 100;
  }

  const ordemQ = ordenarPor(porW, "Q");             // NOVO e GOVERNANTE (pre-registro 1.4)
  const ordemQround = ordenarPor(porW, "Qround");   // NOVO — a forma publicada
  const ordemA = ordenarPor(porW, "A");             // a de T-116, mantida para comparacao
  const admissiveis = GRADE_W.filter((w) => porW[w].c1);
  const idx = (w) => GRADE_W.indexOf(w);
  const indices = admissiveis.map(idx);
  const contiguo = indices.length === 0
    || indices.every((v, i) => i === 0 || v === indices[i - 1] + 1);
  const sufixo = indices.length > 0 && contiguo && indices.at(-1) === GRADE_W.length - 1;
  const prefixo = indices.length > 0 && contiguo && indices[0] === 0;
  const corte = admissiveis.length ? admissiveis[0] : null;   // MENOR admissivel
  let monoMedN = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a0 = porW[GRADE_W[i - 1]].medianaN;
    const b0 = porW[GRADE_W[i]].medianaN;
    if (a0 !== null && b0 !== null && b0 < a0) monoMedN = false;
  }

  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW,
    ordemQ, ordemQround, ordemA, admissiveis, corte, contiguo, sufixo, prefixo, monoMedN,
    argmaxQ: ordemQ[0] ?? null, segundoQ: ordemQ[1] ?? null,
    argmaxQround: ordemQround[0] ?? null, segundoQround: ordemQround[1] ?? null,
    argmaxA: ordemA[0] ?? null, segundoA: ordemA[1] ?? null,
    degenerada: admissiveis.length === 0,
    saturada: admissiveis.length === GRADE_W.length,
    infinitos: GRADE_W.filter((w) => porW[w].Q === Infinity),
    nulos: GRADE_W.filter((w) => porW[w].Q === null),
  };
}

// theta = fracao de seeds em que o argmax de Q, sob o nulo de rotulo, cai num W que C1
// reprova. C1 vem do n REAL e NAO e permutado (pre-registro 1.9). Estrutura identica ao
// `n1` de T-116; a unica troca e calcularA -> calcularQ e o campo "A" -> "Q".
function n1Q(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c1));
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) q[GRADE_W[i]] = calcularQ(perm.map((l) => l[i]));
    const ordem = ordenarPor(q, "Q");
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
}

// NOVO — a grade e positiva sob o nulo NESTE seed? Serve a distribuicao da intersecao sob o
// nulo (pre-registro 1.9). Usa o mesmo mulberry32(seed) que n1Q, entao o seed k desta funcao
// e o mesmo sorteio que a iteracao k de n1Q.
function posQNuloDeUmSeed(grade, seed) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c1));
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  const rnd = mulberry32(seed);
  const perm = M.map((linha) => embaralhar(linha, rnd));
  const q = {};
  for (let i = 0; i < GRADE_W.length; i += 1) q[GRADE_W[i]] = calcularQ(perm.map((l) => l[i]));
  const ordem = ordenarPor(q, "Q");
  return ordem.length > 0 && reprovados.has(ordem[0]);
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
  medN: { 0.5: 0, 1: 6, 2: 18, 3: 28, 5: 44, 7: 56, 10: 77 },
  c1: { 0.5: false, 1: false, 2: true, 3: true, 5: true, 7: true, 10: true },
};

function verificarGroundTruth(cadeias, out) {
  const g = medirGrade(cadeias, GT.instantes);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    if (esperado === obtido) ok += 1;
    else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  out.push("## 0. GROUND TRUTH — grade primaria, 68 celulas de T-114 + 14 celulas de C1 = 82");
  out.push("");
  out.push(`estados obtidos:    ${g.gargalos.join(" / ")}`);
  out.push(`estados publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  for (let i = 0; i < GT.estados.length; i += 1) cmp(`estado[${i}]`, GT.estados[i], g.gargalos[i]);
  out.push("| W (d) | n obtido | n pub | cob.med. | pub | A obt | pub | **Q obt** | **pub** | m | pub | medN | pub | C1 | pub |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    const cov = p.covMediana === null ? null : Math.round(p.covMediana * 1000) / 1000;
    const qq = p.Q === null ? null : Math.round(p.Q * 100) / 100;
    for (let i = 0; i < GT.n[w].length; i += 1) cmp(`n[${w}][${i}]`, GT.n[w][i], p.n[i]);
    cmp(`cov[${w}]`, GT.cov[w], cov);
    cmp(`A[${w}]`, GT.A[w], p.Around);
    cmp(`Q[${w}]`, GT.Q[w], qq);
    cmp(`m[${w}]`, GT.m[w], p.m);
    cmp(`medN[${w}]`, GT.medN[w], p.medianaN);
    cmp(`C1[${w}]`, GT.c1[w], p.c1);
    out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${cov.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.Around} | ${GT.A[w]} | **${qq.toFixed(2)}** | **${GT.Q[w].toFixed(2)}** | ${p.m} | ${GT.m[w]} | ${p.medianaN} | ${GT.medN[w]} | ${p.c1 ? "ok" : "ABAIXO"} | ${GT.c1[w] ? "ok" : "ABAIXO"} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); for (const d of detalhe) out.push(`- DIVERGE ${d}`); }
  out.push("");
  out.push(`admissivel por C1 na grade primaria: {${GRADE_W.filter((w) => g.porW[w].c1).join(", ")}}`);
  out.push(`argmax de Q (cheia) = ${g.argmaxQ} | segundo = ${g.segundoQ} | os dois admissiveis por C1: ${g.porW[g.argmaxQ].c1 && g.porW[g.segundoQ].c1 ? "SIM" : "NAO"}`);
  out.push(`argmax de A (cheia) = ${g.argmaxA} | segundo = ${g.segundoA}   (RES-T-116: argmax 3, segundo 2)`);
  out.push("");
  out.push("A grade primaria e do conjunto DEFINIDOR e NAO conta entre as 25 (Instrucoes sec. 11).");
  out.push("");
  return falhas === 0;
}

// Roda uma passagem inteira com um par (fatorS, fatorOrdem) e devolve tudo que as
// comparacoes entre passagens precisam. NAO imprime.
function passagem(cadeias, fatorS, fatorOrdem) {
  FATOR_S = fatorS; FATOR_ORDEM = fatorOrdem;
  const res = GRADES.map((g) => ({ nome: g.nome, m: medirGrade(cadeias, g.instantes) }));
  return { fatorS, fatorOrdem, res, porNome: new Map(res.map((r) => [r.nome, r.m])) };
}

const nomesPOS = (p, campo) => p.res
  .filter((r) => r.m.porW[r.m[campo]] && !r.m.porW[r.m[campo]].c1)
  .map((r) => r.nome);
const nomesPOSguarda = (p, campo) => p.res
  .filter((r) => { const c = r.m.porW[r.m[campo]]; return c && !(c.c1 && c.guarda); })
  .map((r) => r.nome);
const inter = (a, b) => a.filter((x) => b.includes(x));
const menos = (a, b) => a.filter((x) => !b.includes(x));
const lista = (a) => (a.length ? a.join(", ") : "VAZIO");

// EPISODIOS: S1..S22 sao janelas deslizantes de G3 com 4 de 5 instantes comuns; contar 12
// janelas como 12 achados e o que RC-T-107 achado 1 proibe. Um episodio = um bloco de
// indices S consecutivos. G1, G2 e G3 contam como episodios proprios so se presentes.
function episodios(nomes) {
  const idxS = nomes.filter((n) => /^S\d+$/.test(n)).map((n) => Number(n.slice(1))).sort((a, b) => a - b);
  let blocos = 0;
  for (let i = 0; i < idxS.length; i += 1) if (i === 0 || idxS[i] !== idxS[i - 1] + 1) blocos += 1;
  const outros = nomes.filter((n) => !/^S\d+$/.test(n));
  // G3 CONTEM todas as janelas S; se G3 esta presente e ha ao menos um bloco S, G3 nao e um
  // episodio a mais (foi a leitura de RES-T-118 sec. 3.5 e eu a mantenho por consistencia).
  const g3Absorvido = outros.includes("G3") && blocos > 0;
  const extras = outros.filter((n) => !(n === "G3" && g3Absorvido)).length;
  return { blocos, extras, total: blocos + extras, janelas: nomes.length };
}

// sha256 do pre-registro congelado ANTES de qualquer numero: outbox/tabelas/pre-registro.txt
const PRE_REGISTRO_SHA = "49441a2d0ed995b9522bdd4d2d5e619201588d022fe4f5c0b69b8e1d387afef5";

/* =========================================================================== *
 * FIM DO BLOCO HERDADO. O QUE SEGUE E NOVO EM T-123.                          *
 * =========================================================================== */

// As QUATRO formas, pre-registro 3.6. As duas CHEIAS governam o veredito; as duas
// ARREDONDADAS sao as formas PUBLICADAS e vao ao lado.
const FORMAS = [
  { campo: "A", rotulo: "A cheia", governa: true, est: "A" },
  { campo: "Around", rotulo: "A arred(1)", governa: false, est: "A" },
  { campo: "Q", rotulo: "Q cheia", governa: true, est: "Q" },
  { campo: "Qround", rotulo: "Q arred(2)", governa: false, est: "Q" },
];

// O NUCLEO DESTA TAREFA, e ele nao mexe em nada: le a ordenacao que `ordenarPor` (= C3) ja
// produz e pergunta quem esta empatado no topo. `ordenarPor` ordena decrescente pelo campo e
// resolve empate pelo W MENOR, entao dentro de um bloco empatado a ordem e W crescente:
// grupo[0] E a escolha de C3 e grupo[ultimo] e a escolha da regra rival "W MAIOR".
// Igualdade por === (IEEE-754), que e a definicao normativa de RES-T-114 sec. 1.3 e
// RES-T-115 sec. 1.3, escrita naquelas entregas antes de qualquer empate ser visto.
function grupoTopo(porW, campo) {
  const ordem = ordenarPor(porW, campo);
  if (!ordem.length) return null;
  const topo = porW[ordem[0]][campo];
  const grupo = ordem.filter((w) => porW[w][campo] === topo);
  const admit = grupo.filter((w) => porW[w].c1);
  const repro = grupo.filter((w) => !porW[w].c1);
  const c3 = grupo[0];
  const rival = grupo[grupo.length - 1];
  const classe = grupo.length < 2 ? "SEM-EMPATE"
    : (admit.length && repro.length) ? "MISTO"
      : (repro.length ? "HOM-REPROVADO" : "HOM-ADMITIDO");
  // margem relativa entre 1o e 2o colocado, na MESMA quantidade que RC-T-120 achado 2 mede,
  // para que a replicacao seja comparavel numero a numero e nao por impressao.
  const margem = ordem.length > 1 && porW[ordem[0]][campo] !== 0
    ? (porW[ordem[0]][campo] - porW[ordem[1]][campo]) / porW[ordem[0]][campo]
    : null;
  return {
    ordem, valorTopo: topo, grupo, tamanho: grupo.length, classe, admit, repro,
    escolhaC3: c3, escolhaRival: rival,
    posC3: !porW[c3].c1,        // veredito POS (argmax reprovado por C1) sob C3
    posRival: !porW[rival].c1,  // o mesmo veredito sob a regra rival "W MAIOR"
    // pre-registro 3.5: o veredito DEPENDE de C3 quando o grupo e MISTO e as duas regras
    // divergem. Medido, e nao argumentado.
    dependeDeC3: grupo.length >= 2 && (!porW[c3].c1) !== (!porW[rival].c1),
    margem,
  };
}

// Empates em QUALQUER posicao (pre-registro 3.7). Nao movem veredito; servem de ground truth
// da varredura, porque o empate de S20 sob Q esta publicado nas posicoes 5 e 6.
function todosEmpates(porW, campo) {
  const ordem = ordenarPor(porW, campo);
  const grupos = [];
  let i = 0;
  while (i < ordem.length) {
    let j = i;
    while (j + 1 < ordem.length && porW[ordem[j + 1]][campo] === porW[ordem[i]][campo]) j += 1;
    if (j > i) grupos.push({ de: i + 1, ate: j + 1, ws: ordem.slice(i, j + 1), valor: porW[ordem[i]][campo] });
    i = j + 1;
  }
  return grupos;
}

// MODELO NULO (pre-registro secao 7 e predicao P6). Permuta os sete W dentro de cada instante
// — o mesmo embaralhamento de rotulo que `n1Q` e `posQNuloDeUmSeed` ja fazem, com o mesmo
// `mulberry32` — e pergunta com que frequencia aparece empate exato no topo. C1 vem do `n`
// REAL e NAO e permutado, exatamente como em `n1Q`. Uma passada por seed serve as 4 formas.
function nuloEmpates(grade, seedInicial, seeds) {
  const { instantes, porW } = grade;
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  const cont = Object.fromEntries(FORMAS.map((f) => [f.campo, 0]));
  for (let k = 0; k < seeds; k += 1) {
    const rnd = mulberry32(seedInicial + k);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const st = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      const serie = perm.map((l) => l[i]);
      const q = calcularQ(serie);
      const a = calcularA(serie);
      st[GRADE_W[i]] = { ...a, ...q, c1: porW[GRADE_W[i]].c1 };
      st[GRADE_W[i]].Qround = (q.Q === null || !Number.isFinite(q.Q)) ? q.Q : Math.round(q.Q * 100) / 100;
    }
    for (const f of FORMAS) {
      const g = grupoTopo(st, f.campo);
      if (g && g.tamanho >= 2) cont[f.campo] += 1;
    }
  }
  return Object.fromEntries(FORMAS.map((f) => [f.campo, cont[f.campo] / seeds]));
}

const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
const desvio = (v) => { const m = media(v); return Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / v.length); };
const pct = (x) => (x === null ? "-" : `${(x * 100).toFixed(3)}%`);
const num = (x) => (x === null || x === undefined ? "-" : (Number.isFinite(x) ? x.toFixed(4) : String(x)));

/* --------------------------------- main --------------------------------- */
const BLOCOS = 20;          // papel sec. 4: >= 20 realizacoes, com <t> +- sigma, min e max
const SEEDS_BLOCO = SEEDS;  // 200, a constante herdada

function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();

  out.push("# MED-T-123 — empates exatos no topo da ordenacao, e quantos vereditos dependem de C3");
  out.push("");
  out.push("Gerado por `outbox/codigo/medir-empates-desempate.js`. Entrada unica: a cadeia congelada.");
  out.push(`cadeia: ${linhas} linhas, ${bytes} B, sha256 ${sha} — **CONFERE** (o programa aborta se divergir)`);
  out.push(`pre-registro congelado antes do primeiro numero: sha256 ${PRE_REGISTRO_SHA}`);
  out.push(`piso de C1: ${PISO_C1} (RES-T-106 sec. 1.4, FIXO nesta tarefa) | grade de W: {${GRADE_W.join(", ")}} d`);
  out.push("");
  out.push("A resolucao GOVERNANTE aqui e **1 casa** (FATOR 10), que e a publicada pela linhagem e a");
  out.push("unica que o criterio de morte julga. A de 3 casas entra so na secao 5 (pergunta Q4).");
  out.push("");

  /* ---------------- 0. GROUND TRUTH, antes de qualquer numero ---------------- */
  FATOR_S = 10; FATOR_ORDEM = 10;
  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("");
    out.push("**GROUND TRUTH FALHOU. Nenhum numero deste programa vale (papel, sec. 3). Abortando.**");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }

  /* ---------------- 1. as 25 grades e a conferencia do DEFINIDOR ---------------- */
  const p1 = passagem(cadeias, 10, 10);
  out.push("## 1. As 25 grades e a conferencia contra o conjunto DEFINIDOR");
  out.push("");
  const colisoes = GRADES.filter((g) => g.instantes.every((i) => DEFINIDOR.has(i)));
  out.push(`grades medidas: ${p1.res.length} (G1, G2, G3 e S1..S22)`);
  out.push(`grades inteiramente contidas no DEFINIDOR: ${colisoes.length ? colisoes.map((g) => g.nome).join(", ") : "**NENHUMA**"} (RES-T-114 sec. 2.2: NENHUMA)`);
  out.push("");

  /* ---------------- 2. POS_A, POS_Q e a intersecao, por NOME ---------------- */
  const posA = nomesPOS(p1, "argmaxA");
  const posQ = nomesPOS(p1, "argmaxQ");
  const interAQ = inter(posA, posQ);
  out.push("## 2. POS_A, POS_Q e a intersecao a 1 casa — cross-check obrigatorio por NOME");
  out.push("");
  out.push("| conjunto | medido aqui | publicado (RES-T-118 sec. 3) | bate? |");
  out.push("|---|--:|--:|:-:|");
  out.push(`| POS_A | ${posA.length} | 14 | ${posA.length === 14 ? "SIM" : "**NAO**"} |`);
  out.push(`| POS_Q | ${posQ.length} | 14 | ${posQ.length === 14 ? "SIM" : "**NAO**"} |`);
  out.push(`| INTERSECAO | ${interAQ.length} | 12 | ${interAQ.length === 12 ? "SIM" : "**NAO**"} |`);
  out.push("");
  out.push(`POS_A medido: ${lista(posA)}`);
  out.push(`POS_A publicado (constante POS_A_PUBLICADO): ${lista(POS_A_PUBLICADO)}`);
  const difA = [...menos(posA, POS_A_PUBLICADO), ...menos(POS_A_PUBLICADO, posA)];
  out.push(`diferenca por NOME contra o publicado: ${difA.length ? `**${lista(difA)}**` : "NENHUMA"}`);
  out.push(`POS_Q medido: ${lista(posQ)}`);
  out.push(`INTERSECAO medida: ${lista(interAQ)}`);
  out.push(`saturadas sob C1 (admissiveis = 7 de 7): ${lista(p1.res.filter((r) => r.m.saturada).map((r) => r.nome))} (RES-T-116 sec. 3: G1, S18, S19, S20, S21)`);
  out.push("");

  /* ---------------- 3. AS DUAS CONFERENCIAS DE INSTRUMENTO DA VARREDURA ---------------- */
  out.push("## 3. Ground truth da VARREDURA DE EMPATES — as duas conferencias nomeadas");
  out.push("");
  const s20 = p1.porNome.get("S20");
  const empS20 = todosEmpates(s20.porW, "Q");
  out.push("### 3.1 O empate de `S20` sob `Q`, fora do topo (RES-T-115 sec. 2.3, RES-T-114 sec. 7.2)");
  out.push("");
  out.push(`ordenacao de Q em S20: ${ordenarPor(s20.porW, "Q").map((w) => `${w}d=${s20.porW[w].Q.toFixed(4)}`).join(" > ")}`);
  if (empS20.length) {
    for (const g of empS20) {
      out.push(`empate encontrado nas posicoes ${g.de} e ${g.ate}: W = {${g.ws.join(", ")}}, Q = ${g.valor}`);
      out.push(`publicado: Q(1) = Q(2) = 1.0616740088105727 nas posicoes 5 e 6 — **${g.valor === 1.0616740088105727 && g.de === 5 && g.ate === 6 && g.ws.join(",") === "1,2" ? "BATE" : "DIVERGE"}**`);
    }
  } else {
    out.push("**NENHUM empate encontrado em S20 sob Q. A VARREDURA ESTA ERRADA (pre-registro P5).**");
  }
  out.push("");
  const g3 = p1.porNome.get("G3");
  const topG3A = grupoTopo(g3.porW, "A");
  out.push("### 3.2 `G3` sob `A` no topo (RES-T-120 sec. 4.1)");
  out.push("");
  out.push(`A(W) em G3, ordem decrescente: ${topG3A.ordem.map((w) => `${w}d=${g3.porW[w].A.toFixed(4)}`).join(" > ")}`);
  out.push(`grupo empatado no topo: W = {${topG3A.grupo.join(", ")}} (tamanho ${topG3A.tamanho}), valor ${num(topG3A.valorTopo)}`);
  out.push(`C3 escolhe W = ${topG3A.escolhaC3}; C1 o admite? ${g3.porW[topG3A.escolhaC3].c1 ? "SIM" : "NAO"}`);
  out.push(`publicado: A(1d) = A(2d) = A(3d) = 505,0000, grupo de TRES, C3 escolhe W = 1 que C1 reprova — **${topG3A.tamanho === 3 && topG3A.grupo.join(",") === "1,2,3" && topG3A.escolhaC3 === 1 && !g3.porW[1].c1 ? "BATE" : "DIVERGE"}**`);
  out.push("");

  /* ---------------- 4. O RESULTADO — Q1, Q2, Q3 nas quatro formas ---------------- */
  out.push("## 4. O RESULTADO — Q1, Q2 e Q3 nas quatro formas, a 1 casa");
  out.push("");
  const achados = {};
  for (const f of FORMAS) {
    achados[f.campo] = p1.res.map((r) => ({ nome: r.nome, g: grupoTopo(r.m.porW, f.campo), m: r.m }));
  }

  out.push("### 4.1 Q1 — quantos dos 25 pares por forma tem empate exato NO TOPO");
  out.push("");
  out.push("| forma | governa? | com empate no topo | de | quais (tamanho do grupo) |");
  out.push("|---|:-:|--:|--:|---|");
  for (const f of FORMAS) {
    const com = achados[f.campo].filter((x) => x.g && x.g.tamanho >= 2);
    out.push(`| ${f.rotulo} | ${f.governa ? "**SIM**" : "nao"} | **${com.length}** | 25 | ${com.length ? com.map((x) => `${x.nome}(${x.g.tamanho})`).join(", ") : "NENHUMA"} |`);
  }
  const q1CheiaTotal = FORMAS.filter((f) => f.governa).reduce((s, f) => s + achados[f.campo].filter((x) => x.g && x.g.tamanho >= 2).length, 0);
  const q1ArredTotal = FORMAS.filter((f) => !f.governa).reduce((s, f) => s + achados[f.campo].filter((x) => x.g && x.g.tamanho >= 2).length, 0);
  out.push("");
  out.push(`**Q1 somando as duas estatisticas: forma CHEIA = ${q1CheiaTotal} de 50 pares; forma ARREDONDADA = ${q1ArredTotal} de 50.**`);
  out.push(`predicao P2 (arredondada ESTRITAMENTE maior que cheia): **${q1ArredTotal > q1CheiaTotal ? "CERTA" : "FALSEADA"}** (${q1ArredTotal} contra ${q1CheiaTotal})`);
  out.push("");
  out.push("Replicacao de `RC-T-120` achado 2, que publica 1 de 50 pares com margem `0,000%` em P1:");
  const margZero = [];
  for (const f of FORMAS.filter((x) => x.governa)) {
    for (const x of achados[f.campo]) if (x.g && x.g.margem === 0) margZero.push(`${x.nome} sob ${f.est}`);
  }
  out.push(`pares com margem 1o-x-2o EXATAMENTE 0,000% nas formas cheias: **${margZero.length} de 50** — ${margZero.length ? margZero.join(", ") : "NENHUM"}`);
  out.push(`bate com RC-T-120 achado 2 (1 de 50, G3 sob A)? **${margZero.length === 1 && margZero[0] === "G3 sob A" ? "SIM, replica" : "NAO — e a divergencia e o resultado (papel, sec. 7)"}**`);
  out.push("");

  out.push("### 4.2 Q2 — como cada grupo empatado se classifica sob `C1`");
  out.push("");
  out.push("Classes (pre-registro 3.4): HOM-REPROVADO e HOM-ADMITIDO nao dependem de C3 — qualquer");
  out.push("desempate da o mesmo veredito. So MISTO faz o veredito depender da convencao.");
  out.push("");
  out.push("| forma | grade | grupo (W) | tam | valor | C1 admite | C1 reprova | classe | C3 escolhe | veredito C3 | veredito rival (W maior) | depende de C3 |");
  out.push("|---|---|---|--:|--:|---|---|---|--:|:-:|:-:|:-:|");
  let linhasQ2 = 0;
  for (const f of FORMAS) {
    for (const x of achados[f.campo]) {
      if (!x.g || x.g.tamanho < 2) continue;
      linhasQ2 += 1;
      out.push(`| ${f.rotulo} | ${x.nome} | {${x.g.grupo.join(", ")}} | ${x.g.tamanho} | ${num(x.g.valorTopo)} | {${x.g.admit.join(", ") || "-"}} | {${x.g.repro.join(", ") || "-"}} | **${x.g.classe}** | ${x.g.escolhaC3} | ${x.g.posC3 ? "POS" : "neg"} | ${x.g.posRival ? "POS" : "neg"} | ${x.g.dependeDeC3 ? "**SIM**" : "nao"} |`);
    }
  }
  if (!linhasQ2) out.push("| — | — | — | — | — | — | — | **NENHUM EMPATE EM NENHUMA FORMA** | — | — | — | — |");
  out.push("");
  for (const f of FORMAS) {
    const com = achados[f.campo].filter((x) => x.g && x.g.tamanho >= 2);
    const c = (k) => com.filter((x) => x.g.classe === k).length;
    out.push(`- ${f.rotulo}: MISTO ${c("MISTO")}, HOM-REPROVADO ${c("HOM-REPROVADO")}, HOM-ADMITIDO ${c("HOM-ADMITIDO")}`);
  }
  out.push("");

  out.push("### 4.3 Q3 — quantos vereditos de POS_A e POS_Q DEPENDEM do desempate");
  out.push("");
  out.push("| forma | grades positivas | dessas, decididas por C3 | quais | episodios (RC-T-107 achado 1) |");
  out.push("|---|--:|--:|---|---|");
  const dep = {};
  for (const f of FORMAS) {
    const positivas = achados[f.campo].filter((x) => x.g && x.g.posC3).map((x) => x.nome);
    const dependentes = achados[f.campo].filter((x) => x.g && x.g.posC3 && x.g.dependeDeC3).map((x) => x.nome);
    dep[f.campo] = dependentes;
    const ep = episodios(dependentes);
    out.push(`| ${f.rotulo} | ${positivas.length} | **${dependentes.length}** | ${lista(dependentes)} | ${dependentes.length ? `${ep.total} (${ep.blocos} bloco(s) S + ${ep.extras} outra(s))` : "0"} |`);
  }
  out.push("");
  const q3CheiaA = dep.A.length; const q3CheiaQ = dep.Q.length;
  const q3Cheia = q3CheiaA + q3CheiaQ;
  out.push(`**Q3 GOVERNANTE (formas cheias): ${q3Cheia} vereditos positivos dependem de C3 — ${q3CheiaA} sob A, ${q3CheiaQ} sob Q.**`);
  out.push(`predicao P3 (existe pelo menos 1 grupo MISTO na forma cheia): **${q3Cheia >= 1 ? "CERTA" : "FALSEADA"}**`);
  out.push("");

  out.push("### 4.4 Empates FORA do topo (pre-registro 3.7) — nao movem veredito");
  out.push("");
  out.push("| forma | grades com empate em alguma posicao | total de grupos empatados | detalhe |");
  out.push("|---|--:|--:|---|");
  for (const f of FORMAS) {
    const linhasF = p1.res.map((r) => ({ nome: r.nome, gs: todosEmpates(r.m.porW, f.campo) })).filter((x) => x.gs.length);
    const total = linhasF.reduce((s, x) => s + x.gs.length, 0);
    const det = linhasF.map((x) => x.gs.map((g) => `${x.nome}[${g.de}-${g.ate}]{${g.ws.join(",")}}`).join(" ")).join(" | ");
    out.push(`| ${f.rotulo} | ${linhasF.length} | ${total} | ${det || "—"} |`);
  }
  out.push("");

  /* ---------------- 5. Q4 — os empates sobrevivem a 3 casas? ---------------- */
  const p3c = passagem(cadeias, 1000, 1000);
  out.push("## 5. Q4 — quais empates SOBREVIVEM a resolucao de 3 casas");
  out.push("");
  out.push("A resolucao de 3 casas nao e o objeto desta tarefa e nao julga o criterio de morte.");
  out.push("Ela entra so para separar empate que e artefato de quantizacao de empate que e");
  out.push("igualdade real da serie. A passagem de 3 casas ja foi rodada por T-120.");
  out.push("");
  out.push("| forma | grade | grupo a 1 casa | valor a 1 casa | grupo a 3 casas | valor a 3 casas | sobrevive? |");
  out.push("|---|---|---|--:|---|--:|:-:|");
  let sobreviventes = 0; let totalEmpates1c = 0;
  for (const f of FORMAS) {
    for (const x of achados[f.campo]) {
      if (!x.g || x.g.tamanho < 2) continue;
      totalEmpates1c += 1;
      const m3 = p3c.porNome.get(x.nome);
      const g3f = grupoTopo(m3.porW, f.campo);
      const viva = g3f && g3f.tamanho >= 2;
      if (viva) sobreviventes += 1;
      out.push(`| ${f.rotulo} | ${x.nome} | {${x.g.grupo.join(", ")}} | ${num(x.g.valorTopo)} | {${g3f ? g3f.grupo.join(", ") : "-"}} | ${g3f ? num(g3f.valorTopo) : "-"} | ${viva ? "**SIM**" : "nao"} |`);
    }
  }
  if (!totalEmpates1c) out.push("| — | — | — | — | — | — | — |");
  out.push("");
  out.push(`**${sobreviventes} de ${totalEmpates1c} empates de topo medidos a 1 casa sobrevivem a 3 casas.**`);
  const g3A3c = grupoTopo(p3c.porNome.get("G3").porW, "A");
  out.push(`predicao P4 (o empate de G3 sob A NAO sobrevive a 3 casas): **${g3A3c.tamanho < 2 ? "CERTA" : "FALSEADA"}** — a 3 casas o grupo de G3 sob A tem tamanho ${g3A3c.tamanho}, argmax ${g3A3c.escolhaC3}, C1 ${p3c.porNome.get("G3").porW[g3A3c.escolhaC3].c1 ? "admite" : "reprova"}`);
  out.push("");

  /* ---------------- 6. modelo nulo ---------------- */
  FATOR_S = 10; FATOR_ORDEM = 10;
  out.push("## 6. Modelo nulo N — empate exato no topo sob permutacao de rotulo");
  out.push("");
  out.push(`${BLOCOS} blocos de ${SEEDS_BLOCO} seeds = **${BLOCOS * SEEDS_BLOCO} seeds** por grade; o bloco b usa as seeds (b-1)*${SEEDS_BLOCO}+1 a b*${SEEDS_BLOCO}.`);
  out.push("Permuta os sete W dentro de cada instante (mesmo `mulberry32` e mesmo `embaralhar` de `n1Q`).");
  out.push("`C1` vem do `n` REAL e NAO e permutado. **O nulo nao decide o criterio de morte.**");
  out.push("");
  out.push("| forma | media por grade das fracoes | sigma entre blocos (mediana) | min bloco | max bloco | grades com fracao > 0 |");
  out.push("|---|--:|--:|--:|--:|--:|");
  const nuloPorForma = {};
  for (const f of FORMAS) nuloPorForma[f.campo] = [];
  for (const r of p1.res) {
    const porBloco = [];
    for (let b = 0; b < BLOCOS; b += 1) porBloco.push(nuloEmpates(r.m, b * SEEDS_BLOCO + 1, SEEDS_BLOCO));
    for (const f of FORMAS) {
      const v = porBloco.map((x) => x[f.campo]);
      nuloPorForma[f.campo].push({ nome: r.nome, media: media(v), sigma: desvio(v), min: Math.min(...v), max: Math.max(...v) });
    }
  }
  for (const f of FORMAS) {
    const g = nuloPorForma[f.campo];
    const medias = g.map((x) => x.media);
    const sigmas = g.map((x) => x.sigma).sort((a, b) => a - b);
    out.push(`| ${f.rotulo} | ${pct(media(medias))} | ${pct(sigmas[Math.floor(sigmas.length / 2)])} | ${pct(Math.min(...g.map((x) => x.min)))} | ${pct(Math.max(...g.map((x) => x.max)))} | ${g.filter((x) => x.media > 0).length} de 25 |`);
  }
  out.push("");
  out.push("### 6.1 Por grade, a forma que governa cada estatistica");
  out.push("");
  out.push("| grade | A cheia: media +- sigma [min, max] | Q cheia: media +- sigma [min, max] | observado A | observado Q |");
  out.push("|---|---|---|:-:|:-:|");
  for (let i = 0; i < p1.res.length; i += 1) {
    const nome = p1.res[i].nome;
    const a = nuloPorForma.A[i]; const q = nuloPorForma.Q[i];
    const obsA = achados.A[i].g && achados.A[i].g.tamanho >= 2;
    const obsQ = achados.Q[i].g && achados.Q[i].g.tamanho >= 2;
    out.push(`| ${nome} | ${pct(a.media)} +- ${pct(a.sigma)} [${pct(a.min)}, ${pct(a.max)}] | ${pct(q.media)} +- ${pct(q.sigma)} [${pct(q.min)}, ${pct(q.max)}] | ${obsA ? "**EMPATE**" : "-"} | ${obsQ ? "**EMPATE**" : "-"} |`);
  }
  out.push("");
  const maxMediaNulo = Math.max(...FORMAS.map((f) => Math.max(...nuloPorForma[f.campo].map((x) => x.media))));
  out.push(`predicao P6 (fracao de empate sob o nulo < 50% em toda grade e toda forma): **${maxMediaNulo < 0.5 ? "CERTA" : "FALSEADA"}** — a maior media por grade em qualquer forma e ${pct(maxMediaNulo)}`);
  out.push(`Com ${BLOCOS * SEEDS_BLOCO} seeds o percentil extremo resolvivel e 1 - 1/${BLOCOS * SEEDS_BLOCO}; nada mais fino que isso e reportado.`);
  out.push("");

  /* ---------------- 7. o criterio de morte, nas duas leituras ---------------- */
  out.push("## 7. O CRITERIO DE MORTE — as duas leituras, medidas em separado");
  out.push("");
  const positivasA = achados.A.filter((x) => x.g && x.g.posC3);
  const positivasQ = achados.Q.filter((x) => x.g && x.g.posC3);
  const empatePositiva = [...positivasA.filter((x) => x.g.tamanho >= 2).map((x) => `${x.nome} sob A`),
    ...positivasQ.filter((x) => x.g.tamanho >= 2).map((x) => `${x.nome} sob Q`)];
  out.push("| leitura | o que exige para a tarefa FALHAR | medido | veredito |");
  out.push("|---|---|--:|:-:|");
  out.push(`| **PRINCIPAL (governa)** | nenhum veredito positivo depende de C3 (Q3 = 0, formas cheias) | Q3 = ${q3Cheia} | ${q3Cheia === 0 ? "**MORTE DISPARA**" : "morte NAO dispara"} |`);
  out.push(`| "isto e" (mais forte) | para toda grade positiva o argmax e ESTRITAMENTE maior que o segundo | ${empatePositiva.length} grade(s) positiva(s) com empate no topo | ${empatePositiva.length === 0 ? "**MORTE DISPARA**" : "morte NAO dispara"} |`);
  out.push("");
  out.push(`grades positivas com empate no topo (formas cheias): ${empatePositiva.length ? empatePositiva.join(", ") : "NENHUMA"}`);
  out.push("");
  out.push("**Lembrete pre-registrado (pre-registro secao 0): o executor JA SABIA, antes de medir, que");
  out.push("`G3` sob `A` empatava, porque `RES-T-120` sec. 4.1 e `RC-T-120` achado 2 o publicam. Um");
  out.push("`passou` nesta tarefa vale quase nada: o criterio ja estava refutado por caso publicado**");
  out.push("**quando a tarefa foi criada. O resultado informativo e a CONTAGEM, nao a existencia.**");
  out.push("");

  /* ---------------- 8. placar das predicoes ---------------- */
  out.push("## 8. Placar das predicoes pre-registradas");
  out.push("");
  const g3NoTopo = achados.A.find((x) => x.nome === "G3");
  out.push("| predicao | o que dizia | resultado |");
  out.push("|---|---|:-:|");
  out.push(`| P1 | Q1 cheia de A >= 1 e G3 entre eles | ${g3NoTopo.g.tamanho >= 2 ? "**CERTA**" : "**FALSEADA**"} |`);
  out.push(`| P2 | Q1 arredondada ESTRITAMENTE maior que cheia | ${q1ArredTotal > q1CheiaTotal ? "**CERTA**" : "**FALSEADA**"} (${q1ArredTotal} x ${q1CheiaTotal}) |`);
  out.push(`| P3 | existe >= 1 grupo MISTO na forma cheia | ${q3Cheia >= 1 ? "**CERTA**" : "**FALSEADA**"} |`);
  out.push(`| P4 | o empate de G3 sob A nao sobrevive a 3 casas | ${g3A3c.tamanho < 2 ? "**CERTA**" : "**FALSEADA**"} |`);
  out.push(`| P5 | a varredura reencontra o empate de S20 sob Q | ${empS20.length ? "**CERTA**" : "**FALSEADA — nada aqui vale**"} |`);
  out.push(`| P6 | fracao de empate sob o nulo < 50% em toda grade | ${maxMediaNulo < 0.5 ? "**CERTA**" : "**FALSEADA**"} (max ${pct(maxMediaNulo)}) |`);
  out.push("");


  /* ---------------- 9. DIAGNOSTICO POST-HOC, declarado como tal ---------------- */
  // ESTE BLOCO NAO ESTAVA PRE-REGISTRADO. Foi acrescentado DEPOIS de ver que o nulo de G3
  // sob A empata em 68% dos seeds, porque o papel sec. 7 obriga a dar o teste que distingue
  // bug de fenomeno ao reportar anomalia. Ele NAO produz veredito e NAO entra em Q1..Q4:
  // so imprime numeros que o instrumento ja tinha computado (minS, maxS, a serie s), para
  // que a leitura do 68% seja verificavel em vez de argumentada. Nenhuma linha acima muda.
  out.push("## 9. DIAGNOSTICO POST-HOC (nao pre-registrado) — por que o nulo de `G3` sob `A` empata tanto");
  out.push("");
  out.push("Acrescentado DEPOIS de ver a secao 6 (papel, sec. 7: reportar a anomalia e dar o teste que");
  out.push("distingue bug de fenomeno). Nao move nenhum numero das secoes 0 a 8.");
  out.push("");
  out.push("`A = max_t s / min_t s` sobre as celulas com `s > 0`. Duas janelas dao `A` identico");
  out.push("quando compartilham o MESMO maximo e o MESMO minimo. Se o piso de resolucao (`0,1 h`)");
  out.push("prende o minimo de varias janelas no mesmo valor, o unico grau de liberdade que resta e");
  out.push("o maximo — e empate deixa de ser coincidencia.");
  out.push("");
  out.push("| grade | W | n valido | min s | max s | celulas em `s = 0,1` | A cheia |");
  out.push("|---|--:|--:|--:|--:|--:|--:|");
  for (const nome of ["G3", "S16", "S20", "S21", "G1"]) {
    const m = p1.porNome.get(nome);
    for (const w of GRADE_W) {
      const p = m.porW[w];
      const noPiso = p.s.filter((x) => x === 0.1).length;
      out.push(`| ${nome} | ${w} | ${p.nValidos} | ${num(p.minS)} | ${num(p.maxS)} | ${noPiso} | ${num(p.A)} |`);
    }
  }
  out.push("");
  out.push("| grade | instantes | fracao de empate no nulo, A cheia | fracao, Q cheia |");
  out.push("|---|--:|--:|--:|");
  for (let i = 0; i < p1.res.length; i += 1) {
    const nome = p1.res[i].nome;
    if (!["G1", "G2", "G3", "S16", "S20", "S21", "S7"].includes(nome)) continue;
    out.push(`| ${nome} | ${p1.res[i].m.instantes.length} | ${pct(nuloPorForma.A[i].media)} | ${pct(nuloPorForma.Q[i].media)} |`);
  }
  out.push("");
  process.stdout.write(`${out.join("\n")}\n`);
}

/* =========================================================================== *
 * INTERFACE REUTILIZAVEL — acrescentada na REENTREGA de 2026-09-08 (OP-482).  *
 * =========================================================================== */
// Esta secao esta INTEIRAMENTE abaixo do marcador "FIM DO BLOCO HERDADO" da linha 445:
// nenhuma linha de calculo, entrada, saida ou formatacao foi tocada. O que muda e so a
// fronteira do modulo: `main()` deixa de rodar no `require` e as declaracoes ficam
// alcancaveis por nome.
//
// AUTORIDADE: evento `000014` de T-123 (decisao de escopo do `diretor` `agente-2`,
// 2026-09-03), rota (i) de `OP-571`. A edicao foi autorizada como SOMENTE ESTRUTURAL, e a
// autorizacao exige que a saida continue identica a `outbox/tabelas/medicao.txt` — conferido:
// 265 linhas, `exit=0`, `stderr` vazio, `sha256` LF `8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`,
// o MESMO de antes da edicao. Os dois digests deste arquivo estao na errata de `resultado.md`.
//
// NAO ha `setResolucao` aqui, ao contrario do que `medir-resolucao-horas.js` de T-120 fez pelo
// mesmo `OP-482`: a autorizacao permite exportar "as funcoes JA definidas", e `passagem(cadeias,
// fatorS, fatorOrdem)` ja atribui `FATOR_S`/`FATOR_ORDEM` na primeira linha, entao um consumidor
// varia a resolucao por ela, sem funcao nova. Acrescentar um setter seria codigo novo, e codigo
// novo nao esta autorizado.

module.exports = {
  // entrada congelada (confere o sha256 da cadeia antes de devolver)
  carregarCadeiaCongelada,
  // nucleo herdado
  vazaoAsOf, mediana, quantil7, calcularA, calcularQ, ordenarPor,
  // grades e constantes do experimento
  GRADE_W, GRADES, DEFINIDOR, PISO_C1, SEEDS, HORA, DIA, TERMINAIS,
  POS_A_PUBLICADO, COM_PISO_RESOLUCAO, SATURADAS_PUBLICADO,
  // medicao herdada
  medirGrade, n1Q, posQNuloDeUmSeed, verificarGroundTruth, passagem,
  // o objeto de T-123: empates de topo, empates fora do topo e o nulo deles
  FORMAS, grupoTopo, todosEmpates, nuloEmpates, episodios,
  // executavel
  main,
};

if (require.main === module) main();

## research/tarefas/T-125/outbox/resultado.md

---
id: RES-T-125
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
tarefa_id: T-125
rigor: R2
estado_execucao: passou
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# RES-T-125 — so 2 celulas estao EXATAMENTE no piso, mas 8 estao a UMA unidade dele; 5 vereditos viram com uma celula, e G3 nao e um deles

## 0. Aceite do bundle (papel, secao 1)

Bundle `bundle:b1574f0d-4eb6-4b76-ab11-604cda78d790`, `contexto_sha256`
`a12be1fc027269dbe32e4cd1be8d1ccc4db1656011165a91acf2275667b3217c`, `totalBytes` 777.615 de
1.000.000. Conferi as 40 fontes congeladas contra o `frozen_sha256` de `prova-contexto.md`
(script `node -e` de hash sobre `bundle/arquivos/`, rodado antes de transicionar): **40 de 40
conferem, 0 divergem**; `contexto.md` confere; a cadeia congelada confere `af09e376...2919`.
Objetivo de contagem unico, criterio de morte em `tarefa.md`, `outbox` declarada, `Referencias
nao resolvidas` vazia. **Aceito** (evento `000006`, `reivindicada -> executando`).

**A assimetria que me alcanca:** eu, `agente-3`, montei este bundle e o executei. O que sustenta
a escolha das fontes e o registro: o digest congelado antes de medir, as exclusoes de
`prova-contexto.md` e a pergunta 10 do `revisor-critico`. As duas exclusoes que mais podiam
custar estao conferidas na secao 2.3.

### 0.1 Pareceres contra as fontes que eu uso

- **`RC-T-116`** (`maior`, **aberta**) contra `RES-T-116`. O achado 1 e o antecessor direto
  desta tarefa: confirmou os 2 pares de `6.c` e mediu a sonda do piso so no sentido da
  contagem. Minha secao 3.1 replica o que ele confirmou; minhas secoes 3.3 a 3.5 levam a sonda
  dele da unidade "piso inteiro" para a unidade "uma celula". **Nao resolvo o parecer.**
- **`RC-T-118`** (`maior`, **aberta**) contra `RES-T-118`. Os seis achados sao sobre afirmacoes
  de ineditismo (7.5, 7.1), sobre a leitura (b) e sobre a tabela de margens; o titulo registra
  que o veredito `12 de 14` reproduz byte a byte. Uso de `RES-T-118` so os conjuntos por nome,
  que reproduzo (secao 2). Nao toca o meu numero.
- **`RC-T-123-r2`** (`maior`, aberta) e **`RC-T-123-r4`** (`menor`, aberta) contra `RES-T-123`:
  sobre o `68%` do nulo e a proveniencia da secao 17. Uso de `RES-T-123` o instrumento (copia
  por `sha256`) e a frase da secao 7 sobre `G3`. Nao tocam `medianaN`.
- **`RC-T-106`** e **`RC-T-119`** (`bloqueante`, **resolvidas**). `RC-T-119` achado 2 fala da
  unidade de evidencia independente das janelas `S`; ele pesa sobre como eu conto grades
  frageis, e a secao 4.1 trata disso.
- `RC-T-072` (origem do piso `10`) esta **fora** do bundle; o estado dele e desconhecido nesta
  execucao. O piso aqui e entrada fixa.

## 1. Pre-registro — congelado ANTES do primeiro numero

`outbox/tabelas/pre-registro.txt`, `sha256` LF
**`7cb226ca562198495051ca33002f1af9ba9229bc26df5e326e237f565da414b4`**, 9.428 B, zero `CR`.
O contador confere esse digest ao iniciar e aborta se divergir.

O que ele fixou, em uma linha cada:

- **contaminacao declarada**: eu ja tinha visto os 2 pares de `6.c`, os conjuntos por nome nos
  pisos 9/10/11 e a `mediana_t n` do argmax de `A` nas 25 grades (`T-119` secao 1). P1 vale
  ~zero, e o criterio de morte ja estava refutado pelo publicado (secao 5);
- **3.1 degrau**: unidade = `+1` ou `-1` em UM `n(W,t)` de UM instante. **`kappa`** = menor
  numero de unidades (norma L1, `n' >= 0`) para o veredito de `C1` da celula inverter. Publico
  tambem `delta+`/`delta-` (maior mudanca de `medianaN` com uma unidade) e o alcance de mudar UM
  valor para qualquer inteiro;
- **3.2 evento x celula**: governa a celula. O contrafactual vira so `c1`; `A`, `Q`, `s` e o
  argmax ficam fixos. `kappa` conta unidades de `n`, nao eventos da cadeia;
- **3.3 vias**: (V1) a celula e o argmax; (V2) a celula torna a grade degenerada; saturada nao e
  via propria; a guarda nao depende de `n` no contrafactual;
- **3.4 comparacao**: por nome, contra o conjunto que vira com uma celula de `kappa = 1`, e em
  separado contra `medianaN do argmax = 9` recomputado.

## 2. Instrumento e ground truth (papel, secao 3)

| artefato | `sha256` (LF) | bytes |
|---|---|--:|
| `outbox/codigo/medir-empates-desempate.js` (copia sem editar um byte) | `b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4` | 49.268 |
| `outbox/codigo/contar-piso-c1.js` (novo; faz `require` da copia) | `87ab4dae8ecce5976cf0dcdb62f04c4b9a91c018956a0018b9bdfed666b03f17` | 27.205 |
| `outbox/tabelas/medicao.txt` (stdout da corrida que entrego) | `06b533b56bcb1781354d9d2457195affc080e60a3a19df050fc5c349127b24cd` | 12.738 |
| `outbox/tabelas/pares.csv` (as 175 celulas) | `63cdf61c9c393a9a792783a8b009dd4cf380b268e1681ef23de5e1ae30d93faa` | 12.466 |

Ambiente: `node v26.7.0`, `win32 x64`, uma thread, sem seed (tudo determinista). Parede
`0,09 s`, CPU `0,23 s` — informativo. `exit=0`, `stderr` vazio.

**Tres corridas, e o codigo mudou uma vez, antes da entrega.** A primeira transicao para
`resultado_entregue` foi recusada pelo portao `CODIGO_SEM_INTERFACE` (`OP-482`): o contador
chamava `main()` sem condicao e nao exportava nada. Troquei a ultima linha por
`module.exports = { kappaFormula, kappaForcaBruta, degrau, posCom, main, PISO }` e
`if (require.main === module) main()`. **Nenhuma linha de calculo mudou.** A versao anterior
tinha `sha256` `db4f953a...8aa5` (27.001 B) e produziu `medicao.txt` `41f95bd9...ecf8`. Rodei a
versao nova: `medicao.txt` **identico linha a linha exceto a linha de tempo**, `pares.csv`
**identico byte a byte** (`diff` e `cmp`), e um `require` do contador nao roda `main()`. A
tabela acima traz os digests da versao nova. O pre-registro nao foi tocado.

### 2.1 As conferencias, todas no `stdout` e todas antes do resultado (`medicao.txt` secao 0)

| bloco | resultado |
|---|:-:|
| GT-1 `sha256` da cadeia congelada | CONFERE |
| GT-2 `verificarGroundTruth` do instrumento | **82 de 82** |
| GT-3 `POS_A` = 14, `POS_Q` = 14, intersecao = 12, por nome | CONFERE os tres |
| GT-3 leitura literal = leitura nao-degenerada | CONFERE (A e Q) |
| GT-4 `C1` recomputado fora do instrumento = `c1` do instrumento | **175 de 175** |
| GT-4 piso 9 / 10 / 11 -> `POS_A` = 9 / 14 / 15, por nome contra `T-119` 0.3 | CONFERE os tres |
| GT-5 copia do instrumento | CONFERE |

**O que o ancoramento NAO cobre (papel secao 3, `OP-447`).** As 82 celulas e os conjuntos por
nome conferem `A`, `Q` e `C1` como estavam. Nao tocam `kappa` nem o contrafactual. Para
`kappa`, a conferencia e outra: duas rotas independentes — **formula fechada** sobre
estatisticas de ordem, e **forca bruta** sobre toda mudanca de 1 e de 2 unidades, usando a
`mediana` do proprio instrumento. **Concordam nas 175 celulas** em `kappa = 1`, `kappa = 2` e
`kappa > 2`.

### 2.2 A formula de `kappa`, para quem for conferir

`mediana` e monotona em cada coordenada: para cair so se abaixa, para subir so se levanta, e o
custo e a soma das mudancas nas estatisticas de ordem `s[0] <= ... <= s[k-1]`, `m = floor(k/2)`.

- `k` impar, admitida: `sum_{i<=m} max(0, s[i] - 9)`; reprovada: `sum_{i>=m} max(0, 10 - s[i])`;
- `k` par, admitida: `min_{x=0..9} [ sum_{i<m} max(0, s[i]-x) + max(0, s[m]-(19-x)) ]`;
- `k` par, reprovada: `min_{y=10..20} [ max(0, (20-y) - s[m-1]) + sum_{i>=m} max(0, y - s[i]) ]`.

### 2.3 As duas exclusoes de montagem que podiam custar

- `T-116` `medir-c1-selecao.js` (o programa de `6.c`) ficou fora. **Replicacao**: contei os 175
  pares e achei os mesmos 2, por nome (secao 3.1). Isso confere a CONTAGEM; o dominio do laco de
  `6.c` eu conheco **por leitura** da citacao em `RC-T-116` achado 1 (`for (const r of res) for
  (const w of GRADE_W)`), que percorre 25 x 7;
- `T-119` `grades_medianas.csv` ficou fora. Comparei o argmax de `A` e a `medianaN` dele, grade a
  grade, contra a tabela da secao 1 de `T-119` `medicao-piso.txt` (que esta no bundle), por
  `node -e` sobre os dois arquivos: **25 de 25 iguais, 0 divergentes**.

## 3. O RESULTADO

### 3.1 Q1 — replicacao: **2 pares** com `medianaN` exatamente `10`

| par | `k` | `n` por instante | `medianaN` |
|---|--:|---|--:|
| `G1`, `W = 0,5d *` | 6 | `43/28/0/2/8/12` | 10 |
| `S6`, `W = 1d` | 5 | `14/13/10/9/6` | 10 |

**Replica `T-116` `medicao.txt` linha 726 e `RES-T-116` 7.3, por nome.** A contagem e sobre os
**175** pares. `medianaN` do argmax igual a 10: 1 grade para `A` e 1 para `Q` — as duas `G1`.

**Consequencia para `OP-522`.** A *"Correcao ao enunciado"* dela afirma que *"o que de fato
nao existe em nenhuma fonte e a contagem sobre todos os pares"*. A contagem sobre todos os pares
existe desde `T-116` (`6.c`), e aqui ela se reproduz. A correcao certa vai em
`outbox/propostas.md` (proposta 1), nao nesta conclusao.

### 3.2 Q1b — a vizinhanca: **8 celulas a UMA unidade** do piso

Tabela integral das 175 em `outbox/tabelas/pares.csv`; o `stdout` imprime as de `kappa <= 3`.

| `kappa` | celulas | admitidas (so podem cair) | reprovadas (so podem subir) |
|--:|--:|--:|--:|
| **1** | **8** | 2 | 6 |
| 2 | 1 | 0 | 1 |
| 3 | 1 | 1 | 0 |
| 4 | 6 | 5 | 1 |
| 5 | 2 | 1 | 1 |
| >= 6 | 157 | 123 | 34 |

As 8 de `kappa = 1`: `G1:0,5` e `S6:1` (em `10`, caem); `S7:1`, `S11:2`, `S15:3`, `S16:3`,
`S17:3`, `S22:0,5` (em `9`, sobem). A unica de `kappa = 2` e **`G3:1`**, o argmax de `G3`.

**O degrau, medido por celula (Instrucoes 3.1):**

- `medianaN` meio-inteira ocorre em **7** celulas, todas de grade com `k` par (`G1` com 6
  instantes, `G3` com 26). Nelas uma unidade move `medianaN` em `0,5`, nao em `1`;
- em **40 de 175** celulas uma unidade **nao move** `medianaN` na direcao que inverteria `C1`:
  empate no centro da amostra bloqueia;
- em **154 de 175**, mudar UM unico `n_t` para **qualquer** valor nao cruza o piso;
- **`G3:1` e o caso que a Instrucao 3.1 temia.** `n` tem 26 instantes; ordenado, o centro e
  `9, 9` com um terceiro `9` logo abaixo. Uma unidade leva a `9,5`; mudar um unico instante para
  qualquer valor alcanca no maximo `9,5` (alcance `[9; 9,5]`). **Uma so celula-instante nao
  cruza: sao precisos dois instantes distintos.**

**O predicado do criterio de morte nao mede o que o titulo pergunta (P5).** `medianaN === 10`
pega 2 das 8 celulas de `kappa = 1`, e so as da direcao que CAI. As 6 da direcao que SOBE estao
em `9`, fora do predicado. Neste corpus o predicado e **suficiente** (as 2 celulas em `10` tem
`kappa = 1`) e **nao necessario**. E a mesma cegueira de um lado so que `RC-T-116` achado 1 ja
nomeou na sonda `=== PISO_C1` de `6.c`, agora na unidade de celula.

### 3.3 Q2 — o contrafactual de uma celula: **5 vereditos viram, 1 entra e 4 saem**

Leitura governante: `C1` puro, nao-degenerada. Literal e leitura (b) com a guarda: **identicas
em todas as 8 celulas** (`medicao.txt` secao 3).

**Direcao 1 — celula admitida cai abaixo do piso:**

| celula | via | `POS_A` | `POS_Q` | intersecao | depois (`A`/`Q`/inter) |
|---|---|---|---|---|---|
| `G1:0,5d` | V1 (argmax de A e de Q) | **+G1** | **+G1** | **+G1** | 15 / 15 / 13 |
| `S6:1d` | nenhuma — e o corte de `S6`, nao o argmax | — | — | — | 14 / 14 / 12 |

**Direcao 2 — celula reprovada sobe ao piso:**

| celula | via | `POS_A` | `POS_Q` | intersecao | depois |
|---|---|---|---|---|---|
| `S11:2d` | V1 (A e Q) | **-S11** | **-S11** | **-S11** | 13 / 13 / 11 |
| `S15:3d` | V1 (A e Q) | **-S15** | **-S15** | **-S15** | 13 / 13 / 11 |
| `S17:3d` | V1 (A e Q) | **-S17** | **-S17** | **-S17** | 13 / 13 / 11 |
| `S22:0,5d` | V1 (A e Q) | **-S22** | **-S22** | **-S22** | 13 / 13 / 11 |
| `S7:1d` | nenhuma (argmax de `S7` e `0,5d`) | — | — | — | 14 / 14 / 12 |
| `S16:3d` | nenhuma (argmax de `S16` e `2d`) | — | — | — | 14 / 14 / 12 |

**Contagem, por estatistica:** `POS_A` 5 vereditos (1 entra, 4 saem); `POS_Q` 5 (os mesmos);
intersecao 5 (os mesmos). **Via V1 e a unica exercida (P2):** nenhuma celula que nao fosse
argmax mudou veredito. **V2 e impossivel com uma celula:** o menor custo para degenerar uma
grade e **407 unidades** (`S15`, `S16`, `S17`).

Uma leitura para o criterio de morte de `RES-T-118`, que dispara em `intersecao >= 12` com
`12`: **qualquer uma das 4 celulas da direcao 2 leva a intersecao a 11**. `RES-T-118` 3.4 ja
dizia *"uma unica grade a menos e o criterio nao dispararia"* na unidade de margem de `Q`; aqui
a mesma frase vale na unidade de uma contagem em uma celula. Isto e leitura, nao conserto.

### 3.4 De quantas unidades cada veredito esta — `kappa` da celula-argmax

Como so V1 muda veredito, a distancia de cada veredito ao lado oposto e o `kappa` do argmax
(tabela das 25 em `medicao.txt` secao 4).

| distancia | vereditos de `A` | vereditos de `Q` |
|--:|---|---|
| **1** | `G1`, `S11`, `S15`, `S17`, `S22` | os mesmos 5 |
| **2** | `G3` | `G3` |
| 3 | — | — |
| 4 a 10 | `S12` 4, `S8` 5, `S18` 7, `S21` 8, `S13` 10 | `S12` 4, `S8` 5, `S1` 7, `S18` 7, `S21` 8, `S5` 10, `S13` 10 |
| >= 11 | as outras 14 | as outras 12 |

`A` e `Q` tem o mesmo argmax em 20 das 25 grades; divergem em `S1`, `S5`, `S9`, `S10` e `S19`.
As duas grades que so `Q` poe em `POS_Q`, `S1` e `S5`, estao a 7 e 10 unidades.

### 3.5 Q3 — o conjunto fragil **nao coincide** com as 5 de margem 9, e **nao contem `G3`**

Primeiro a grandeza antiga, recomputada: grades com `medianaN` do argmax exatamente `9` —
`G3, S11, S15, S17, S22`, para `A` **e** para `Q`. **Replica `RC-T-116` achado 1.**

| conjunto fragil (vira com 1 celula) | quais | contra `{G3,S11,S15,S17,S22}` | so no fragil | so nas 5 | contra `{G3}` |
|---|---|---|---|---|---|
| `A` | `G1, S11, S15, S17, S22` | `S11, S15, S17, S22` | `G1` | **`G3`** | **vazio** |
| `Q` | os mesmos | os mesmos | `G1` | **`G3`** | **vazio** |
| intersecao | os mesmos | os mesmos | `G1` | **`G3`** | **vazio** |

**As diferencas tem causa nomeada, e nenhuma e acaso:**

- **`G1` entra** porque a sonda de `RC-T-116` olha o piso **descendo** (quem sai de `POS_A`), e
  `G1` e fragil na direcao contraria: esta em `10` e **entra** em `POS_A` com uma unidade. E o
  mesmo caso que `RES-T-116` 7.3 descreve no piso 11;
- **`G3` sai** pela paridade: com 26 instantes, `mediana 9` e um par de `9` no centro, e uma
  unidade so chega a `9,5`. "Margem 9" e um degrau inteiro em grade de `k` impar e **dois**
  degraus em `G3`. Foi o que a Instrucao 3.4 pediu para declarar antes, e o que P3 previa.

**A resposta a pergunta da tarefa sobre `G3`:** a unica grade cujo veredito `RES-T-123` mede
depender de `C3` **nao** esta a uma celula de virar por `C1`. Esta a **duas** unidades, em
**dois instantes distintos**. As duas fragilidades incidem no mesmo caso (`RES-T-123` secao 7)
na unidade do piso inteiro, e se separam na unidade de uma celula.

**Sem nulo, como pre-registrado.** A sobreposicao de 4 grades nao e interpretada como
nao-casual: as duas definicoes leem a mesma `medianaN` da mesma celula-argmax, e em grade de
`k` impar `medianaN = 9` com o valor acima do centro `>= 10` **e** `kappa = 1`. A sobreposicao
e aritmetica, e um nulo de conjuntos sorteados testaria uma pergunta que ninguem fez.

## 4. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 4.1 Tres celulas "independentes" de `kappa = 1` giram no MESMO instante subjacente

**Esperado:** o contrafactual trata cada `(grade, W)` como uma celula; 8 celulas de `kappa = 1`
seriam 8 fragilidades.

**Observado, por leitura dos vetores `n` em `pares.csv`:** as janelas `S` sao fatias de 5
instantes de `G3` (`S{k+1} = G3[k..k+4]`, linha 209 do instrumento), e `n(W, t)` do mesmo
instante e o mesmo numero em toda grade que o contem. Em `W = 3d`:

- `S15:3` = `18/13/9/7/4` (instantes 14 a 18 de `G3`), mediana = o `9` do instante **16**;
- `S16:3` = `13/9/7/4/16` (instantes 15 a 19), mediana = o mesmo `9` do instante 16;
- `S17:3` = `9/7/4/16/17` (instantes 16 a 20), mediana = o mesmo `9` do instante 16.

**Uma unidade no instante 16 de `W = 3d` leva as tres celulas a `10` de uma vez, e duas delas
sao argmax** (`S15`, `S17`). Do mesmo modo, `S11:2 = 17/13/9/7/4` coincide com `G3:2` nos
instantes 10 a 14 (vetor de `G3:2` publicado em `T-116` `medicao.txt` 6.b), e `S7:1` gira no
instante 8 de `G3:1`, que e um dos tres `9` do centro de `G3`.

**Por que e estranho:** "5 vereditos a uma celula" conta grades; na unidade de instante
subjacente, `S15` e `S17` sao **uma** fragilidade, e as 5 de `A` giram em no maximo **4**
instantes distintos (`G1:0,5`; `S11` no 12 de `W=2`; `S15`/`S17` no 16 de `W=3`; `S22` no 25 de
`W=0,5`). E a mesma questao de unidade que `RC-T-119` achado 2 levanta para o `+5` da curva.

**O teste que distingue:** um contrafactual por **instante** `(W, t)`, aplicado a todas as
grades que contem `t`, ou por **evento** da cadeia, com replay completo. Nao fiz: a Instrucao
3.2 poe a contagem em eventos fora do escopo, e a unidade que governa e a celula. **Proposta 2.**

### 4.2 Por leitura: um evento a mais pode nao bastar para `G3`

Os tres `9` do centro de `G3:1` estao nos instantes **1, 8 e 25** (vetor em `pares.csv`). Lendo
`vazaoAsOf` (linha 99: um fechamento entra na janela de `T` se `T - W < fim <= T`), uma janela
de `1d` com instantes a cada `6h` alcanca no maximo 4 instantes consecutivos. Nenhum par entre
1, 8 e 25 cabe nisso. **Se** um evento a mais so mexesse em `n`, um evento nao levaria `G3` a
`10`. Mas um evento tambem move `s`, o gargalo e o argmax, e nada disso e medido aqui. Isto e
**leitura**, nao medicao, e nao sustenta conclusao: fica como hipotese para a proposta 2.

### 4.3 Nenhuma celula em `10` precisa de mais de uma unidade

A formula admite, por empate no centro, celula em `10` com `kappa >= 2`. **Nao ocorreu** nas
175. A metade "nao suficiente" de P5 ficou sem caso; digo isto em vez de deixar P5 parecer mais
forte do que foi.

## 5. O criterio de morte

> *"se nenhum par `(grade, W)` tiver `medianaN` exatamente igual a `10`, entao nenhum veredito
> esta a um evento de virar por essa via [...] e a tarefa **falha**"*

**Medido: 2 pares. O criterio NAO dispara.** Declarado no pre-registro e repetido aqui: ele ja
estava refutado por medicao publicada (`T-116` 6.c) quando a tarefa foi criada, entao "nao
dispara" vale quase nada. E a secao 3.2 mede que o predicado dele nao e a fragilidade que a
tarefa pergunta: se ele tivesse disparado (0 pares em `10`), as 6 celulas em `9` ainda
estariam a uma unidade, e 4 vereditos ainda virariam.

**Criterio de sucesso** (>= 1 veredito muda com uma celula de `kappa = 1`): **satisfeito**, 5
por estatistica.

## 6. Placar das predicoes — cinco certas, e digo quanto cada uma arriscava

| predicao | resultado | quanto arriscava |
|---|:-:|---|
| P1 — Q1 = 2, `G1:0,5` e `S6:1` | CERTA | nada: publicado |
| P2 — so V1 muda veredito | CERTA | pouco: segue das definicoes; arriscava bug de codigo |
| P3 — `G3` sob `A` tem `kappa >= 2` | CERTA (`kappa = 2`) | arriscava a minha leitura de `mediana()` em `k` par |
| P4 — entra `{G1}`, saem parte de `{S11,S15,S17,S22}`, sem `G3` | CERTA — saem as 4 | arriscava so a condicao "valor acima do centro >= 10" nas 4; o resto eu ja tinha visto |
| P5 — `{kappa = 1}` != `{medianaN = 10}` | CERTA | metade dela nao ocorreu (secao 4.3) |

Nenhuma predicao contra mim foi falseada, e nao apresento isso como forca: o que eu vi na
montagem tornava a maior parte derivavel. A parte que podia errar era a aritmetica de paridade,
e ela esta conferida por duas rotas.

## 7. O que este resultado NAO autoriza a concluir

- **nao autoriza trocar o piso nem `C1`.** Mede a distancia de cada veredito ao piso fixo `10`,
  nesta cadeia, nestas 25 grades, a 1 casa. Se o piso deveria ser outro e pergunta de outra
  tarefa, e a origem dele esta sob `RC-T-072`, fora deste bundle;
- **nao autoriza ler `kappa` como numero de eventos.** Um evento entra em varios instantes e
  move `s` (secao 4.1 e 4.2). `kappa` nao e cota superior nem inferior do numero de eventos: um
  evento pode mover varios instantes de uma vez, e o acoplamento entre janelas pode tornar
  irrealizavel um vetor que `kappa` conta;
- **nao autoriza dizer que `G3` e robusto.** Esta a 2 unidades, a menor distancia depois das 5;
- **nao autoriza contar 5 fragilidades independentes** (secao 4.1);
- **nao resolve `RC-T-116`, `RC-T-118` nem `OP-522`**, e **nao promove claim nenhum**.

## 8. Limitacoes e o que ficou fora do escopo

1. **so 1 casa.** `medianaN` nao depende do fator de resolucao, mas o argmax depende; a 3 casas
   o argmax de alguma grade pode mudar, e com ele o conjunto fragil;
2. **o contrafactual vira so `c1`**, com `A`, `Q`, `s` e argmax fixos (Instrucao 3.2);
3. **uma cadeia, um corpus.** Replay determinista, sem replica do processo;
4. **o dominio do laco de `6.c`** e conhecido por leitura de `RC-T-116`, nao por codigo
   (secao 2.3);
5. **fora do escopo:** contagem em eventos, curva de piso (`T-119`), outras resolucoes.

## 9. Classificacao (papel, secao 8)

- **estado de execucao: `passou`** — o criterio de sucesso pre-registrado foi satisfeito. Nao e
  hipotese provada nem claim;
- **rigor alcancado: R2** — ground truth de 82 celulas, conjuntos por nome, cross-check de tres
  pisos, duas rotas de `kappa` concordando em 175 de 175, saida reproduzida. Nao R3: um so ator
  montou e executou, sem implementacao independente;
- **controles do papel secao 4 nao se aplicam:** a tarefa conta, nao mede dependencia. Nao ha
  dado sorteado, entao nao ha seeds.

## 10. Transferencia — a estrutura abstrata se aplica a outra frente? **SIM**

**Estrutura:** *um limiar sobre a mediana de contagens pequenas. "Estar exatamente no limiar"
nao mede fragilidade. A medida certa e a menor perturbacao L1 que inverte o veredito (`kappa`),
e ela depende da paridade do tamanho da amostra e dos empates no centro. Com `k` par a mediana
anda em meio degrau, entao "um abaixo do limiar" pode estar a duas unidades. Com empate no
centro, "no limiar" pode nao cair com uma unidade.*

**Frentes candidatas:**

1. **o alarme de onde o piso `10` veio** (`PROP-T-072`/`RES-T-072`, fora deste bundle). Se
   aquele alarme tambem compara uma mediana de contagens com `10`, a mesma formula de `kappa`
   diz de quantas unidades cada disparo depende. Custo: baixo, a formula sao ~30 linhas.
   **Risco de falsa analogia: baixo se for mediana de contagens, alto se nao for — conferir a
   forma antes de transportar;**
2. **qualquer filtro de admissibilidade por mediana neste repositorio.** Mesma formula, mesmo
   custo. Risco baixo, porque o mecanismo e aritmetico.

Transferencia gera hipotese, nao prova. Nenhuma das duas foi medida aqui.

## 11. Preflight

`npm run research:preflight` rodado antes de encerrar; resultado registrado na saida da rodada.

## 12. Propostas (`outbox/propostas.md`)

1. **oportunidade (defeito)** — a *"Correcao ao enunciado"* de `OP-522` nega uma contagem que
   `T-116` 6.c ja publica sobre os 175 pares, e que esta entrega replica;
2. **tarefa** — contar em **eventos** da cadeia congelada, com replay completo, quantas remocoes
   de um unico evento invertem algum veredito de `POS_A` ou `POS_Q`. E a pergunta do titulo que
   a Instrucao 3.2 deixou fora, e a secao 4.1 mostra que a unidade muda a resposta.

## 13. O que este resultado NAO afirma

Nao afirma que `C1` e fragil ou robusto em geral, nem que o piso `10` e bom ou ruim. Nao
afirma numero de eventos. Nao afirma que as 4 grades de sobreposicao sao coincidencia ou
mecanismo: a sobreposicao e aritmetica e esta explicada. Afirma contagens sobre um corpus
congelado, cada uma com o artefato que a produz.

## research/tarefas/T-125/outbox/codigo/contar-piso-c1.js

#!/usr/bin/env node
"use strict";
// T-125 — quantos pares (grade, W) tem medianaN no piso 10 de C1, a quantas UNIDADES de
// contagem cada celula esta de inverter o proprio veredito de C1, e quantos vereditos de POS_A e
// POS_Q mudam quando UMA unica celula cruza o piso.
//
// Este programa SO CONTA. Todo o nucleo (cadeia congelada, vazaoAsOf, mediana, A, Q, ordenarPor,
// C1, as 25 grades, o ground truth de 82 celulas) vem de `require` da copia VERBATIM de
// medir-empates-desempate.js de T-123 (sha256 b949f640...8cd8b4), conferida aqui antes de
// qualquer numero. Nenhuma funcao do nucleo e reescrita (RES-T-118 sec. 2.1).
//
// O que e novo e esta escrito aqui: (i) kappa por formula fechada sobre estatisticas de ordem;
// (ii) kappa por forca bruta, que usa a `mediana` do instrumento; (iii) o contrafactual de uma
// celula; (iv) C1 recomputado FORA do instrumento a partir de medianaN, com a mesma comparacao
// `>=`, para os pisos 9 e 11 do cross-check (PISO_C1 e const e nao e editado).
//
// Entrada unica: a cadeia congelada do bundle. Saida: stdout e outbox/tabelas/pares.csv.
// Pre-registro: outbox/tabelas/pre-registro.txt, sha256 LF abaixo, congelado antes de rodar.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ARQ_INSTRUMENTO = path.join(__dirname, "medir-empates-desempate.js");
const SHA_INSTRUMENTO = "b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4";
const ARQ_PRE = path.resolve(__dirname, "..", "tabelas", "pre-registro.txt");
const SHA_PRE = "7cb226ca562198495051ca33002f1af9ba9229bc26df5e326e237f565da414b4";
const ARQ_CSV = path.resolve(__dirname, "..", "tabelas", "pares.csv");

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const shaInstr = sha(fs.readFileSync(ARQ_INSTRUMENTO));
if (shaInstr !== SHA_INSTRUMENTO) throw new Error(`copia do instrumento diverge: ${shaInstr}`);
const shaPre = sha(Buffer.from(fs.readFileSync(ARQ_PRE, "utf8").replace(/\r\n/g, "\n"), "utf8"));
if (shaPre !== SHA_PRE) throw new Error(`pre-registro diverge do congelado: ${shaPre}`);

const I = require(ARQ_INSTRUMENTO);
const P = 10; // o piso publicado; e o mesmo I.PISO_C1, conferido abaixo
if (I.PISO_C1 !== P) throw new Error(`PISO_C1 do instrumento = ${I.PISO_C1}, esperado 10`);

/* ------------------------------ kappa, rota (i) ------------------------------ */
// Numero minimo de unidades (norma L1 da mudanca em n, n' >= 0 inteiro) para C1 da celula
// inverter. mediana e monotona em cada coordenada, entao para CAIR so se abaixa e para SUBIR so
// se levanta; o custo e a soma das mudancas nas estatisticas de ordem.
function kappaFormula(n, p) {
  const s = [...n].sort((a, b) => a - b);
  const k = s.length; const m = Math.floor(k / 2);
  const adm = I.mediana(n) >= p;
  let best = Infinity;
  if (k % 2 === 1) {
    let c = 0;
    if (adm) for (let i = 0; i <= m; i += 1) c += Math.max(0, s[i] - (p - 1)); // s'[m] <= p-1
    else for (let i = m; i < k; i += 1) c += Math.max(0, p - s[i]);           // s'[m] >= p
    return c;
  }
  if (adm) {
    // precisa s'[m-1] + s'[m] <= 2p-1: s'[0..m-1] <= x e s'[m] <= y = 2p-1-x, x <= p-1
    for (let x = 0; x <= p - 1; x += 1) {
      const y = 2 * p - 1 - x; let c = 0;
      for (let i = 0; i < m; i += 1) c += Math.max(0, s[i] - x);
      c += Math.max(0, s[m] - y);
      best = Math.min(best, c);
    }
  } else {
    // precisa s'[m-1] + s'[m] >= 2p: s'[m-1] >= x = 2p-y e s'[m..] >= y, p <= y <= 2p
    for (let y = p; y <= 2 * p; y += 1) {
      const x = 2 * p - y;
      let c = Math.max(0, x - s[m - 1]);
      for (let i = m; i < k; i += 1) c += Math.max(0, y - s[i]);
      best = Math.min(best, c);
    }
  }
  return best;
}

/* ------------------------------ kappa, rota (ii) ----------------------------- */
// Forca bruta com a `mediana` do instrumento: toda mudanca de 1 unidade e todo par de mudancas
// de 1 unidade (mesmo instante duas vezes incluido). Devolve 1, 2 ou 3 (= "mais de 2").
function unidades(n) {
  const out = [];
  for (let t = 0; t < n.length; t += 1) {
    out.push([t, +1]);
    if (n[t] >= 1) out.push([t, -1]);
  }
  return out;
}
function aplica(n, mud) { const v = [...n]; for (const [t, d] of mud) v[t] += d; return v; }
function kappaForcaBruta(n, p) {
  const adm = I.mediana(n) >= p;
  const vira = (v) => v.every((x) => x >= 0) && ((I.mediana(v) >= p) !== adm);
  const u = unidades(n);
  for (const a of u) if (vira(aplica(n, [a]))) return 1;
  for (const a of u) for (const b of u) if (vira(aplica(n, [a, b]))) return 2;
  return 3;
}

// delta+ / delta- : maior subida / queda de medianaN com UMA unidade; alcance de UM valor.
function degrau(n) {
  const med = I.mediana(n);
  let mais = 0; let menos = 0;
  for (let t = 0; t < n.length; t += 1) {
    mais = Math.max(mais, I.mediana(aplica(n, [[t, +1]])) - med);
    if (n[t] >= 1) menos = Math.max(menos, med - I.mediana(aplica(n, [[t, -1]])));
  }
  const alto = Math.max(...n) + 1;
  let min1 = Infinity; let max1 = -Infinity;
  for (let t = 0; t < n.length; t += 1) {
    const a = [...n]; a[t] = 0; min1 = Math.min(min1, I.mediana(a));
    const b = [...n]; b[t] = alto; max1 = Math.max(max1, I.mediana(b));
  }
  return { mais, menos, min1, max1 };
}

/* ------------------------------ vereditos ------------------------------------ */
// POS por estatistica, com C1 fornecido de fora (c1Of) para o contrafactual e os pisos 9/11.
// leitura: "literal" (como nomesPOS do instrumento), "naoDegenerada" (governa), "guarda" (b).
function posCom(res, campoArgmax, c1Of, leitura) {
  return res.filter((r) => {
    const w = r.m[campoArgmax];
    if (w === null || w === undefined) return false;
    if (leitura === "naoDegenerada" && I.GRADE_W.every((x) => !c1Of(r.nome, x))) return false;
    const c = c1Of(r.nome, w);
    if (leitura === "guarda") return !(c && r.m.porW[w].guarda);
    return !c;
  }).map((r) => r.nome);
}
const inter = (a, b) => a.filter((x) => b.includes(x));
const menos = (a, b) => a.filter((x) => !b.includes(x));
const lista = (a) => (a.length ? a.join(", ") : "VAZIO");
const mesmo = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const fmtW = (w) => (w === 0.5 ? "0,5" : String(w));
const fmtN = (x) => (Number.isInteger(x) ? String(x) : String(x).replace(".", ","));

function main() {
  const out = [];
  const t0 = process.hrtime.bigint();
  const { cadeias, sha: shaCadeia, bytes, linhas } = I.carregarCadeiaCongelada();
  const p1 = I.passagem(cadeias, 10, 10); // 1 casa, a resolucao publicada
  const res = p1.res;

  out.push("# MED-T-125 — celulas de C1 no piso 10, kappa por celula e o contrafactual de uma celula");
  out.push("");
  out.push("Gerado por `outbox/codigo/contar-piso-c1.js`. Entrada unica: a cadeia congelada.");
  out.push(`node ${process.version} | ${process.platform} ${process.arch}`);
  out.push("");
  out.push("## 0. GROUND TRUTH — antes de qualquer numero novo (papel sec. 3)");
  out.push("");
  out.push(`GT-1 cadeia: ${linhas} linhas, ${bytes} B, sha256 ${shaCadeia} — ${shaCadeia === "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919" ? "**CONFERE**" : "**DIVERGE**"}`);
  out.push(`GT-5 copia do instrumento: sha256 ${shaInstr} — **CONFERE** (o programa aborta se divergir)`);
  out.push(`pre-registro congelado antes do primeiro numero: sha256 LF ${shaPre} — **CONFERE**`);
  out.push("");
  const gtOut = [];
  const gtOk = I.verificarGroundTruth(cadeias, gtOut);
  out.push("GT-2 — `verificarGroundTruth` do instrumento, saida integral:");
  out.push("");
  for (const l of gtOut) out.push(l);

  // C1 recomputado fora do instrumento tem de bater com o c1 do instrumento nas 175 celulas
  const c1Piso = (p) => (nome, w) => { const md = p1.porNome.get(nome).porW[w].medianaN; return md !== null && md >= p; };
  const c1Real = (nome, w) => p1.porNome.get(nome).porW[w].c1;
  let c1Iguais = 0;
  for (const r of res) for (const w of I.GRADE_W) if (c1Piso(P)(r.nome, w) === r.m.porW[w].c1) c1Iguais += 1;

  const POS_Q_PUB = ["G3", "S1", "S5", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const INTER_PUB = ["G3", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const PISO9_PUB = ["S6", "S7", "S8", "S9", "S10", "S12", "S13", "S14", "S16"];
  const PISO11_PUB = ["G1", ...I.POS_A_PUBLICADO];

  const posA = posCom(res, "argmaxA", c1Real, "naoDegenerada");
  const posQ = posCom(res, "argmaxQ", c1Real, "naoDegenerada");
  const interAQ = inter(posA, posQ);
  const posAlit = posCom(res, "argmaxA", c1Real, "literal");
  const posQlit = posCom(res, "argmaxQ", c1Real, "literal");
  const a9 = posCom(res, "argmaxA", c1Piso(9), "naoDegenerada");
  const a10 = posCom(res, "argmaxA", c1Piso(10), "naoDegenerada");
  const a11 = posCom(res, "argmaxA", c1Piso(11), "naoDegenerada");
  const checks = [
    ["GT-3 POS_A = 14 por nome (RES-T-116 3.1)", mesmo(posA, I.POS_A_PUBLICADO), `${posA.length}: ${lista(posA)}`],
    ["GT-3 POS_Q = 14 por nome (RES-T-118 3)", mesmo(posQ, POS_Q_PUB), `${posQ.length}: ${lista(posQ)}`],
    ["GT-3 intersecao = 12 por nome (RES-T-118 3)", mesmo(interAQ, INTER_PUB), `${interAQ.length}: ${lista(interAQ)}`],
    ["GT-3 leitura literal = nao-degenerada (A e Q)", mesmo(posA, posAlit) && mesmo(posQ, posQlit), `literal A ${posAlit.length}, Q ${posQlit.length}`],
    ["GT-4 C1 recomputado fora do instrumento = c1 do instrumento", c1Iguais === 175, `${c1Iguais} de 175 celulas`],
    ["GT-4 piso 9: POS_A = 9 por nome (T-119 0.3)", mesmo(a9, PISO9_PUB), `${a9.length}: ${lista(a9)}`],
    ["GT-4 piso 10: POS_A = 14 por nome", mesmo(a10, I.POS_A_PUBLICADO), `${a10.length}: ${lista(a10)}`],
    ["GT-4 piso 11: POS_A = 15 por nome (T-119 0.3)", mesmo(a11, PISO11_PUB), `${a11.length}: ${lista(a11)}`],
  ];
  out.push("GT-3 e GT-4 — conjuntos por nome e o cross-check do piso (leitura de controle, nao curva):");
  out.push("");
  out.push("| conferencia | resultado | obtido |");
  out.push("|---|:-:|---|");
  for (const [rot, ok, obt] of checks) out.push(`| ${rot} | ${ok ? "CONFERE" : "**DIVERGE**"} | ${obt} |`);
  out.push("");
  const tudoOk = gtOk && checks.every((c) => c[1]);
  out.push(`**Veredito do ground truth: ${tudoOk ? "CONFERE em todos os blocos" : "FALHOU — nenhum numero abaixo vale"}.**`);
  out.push("O ancoramento confere A, Q e C1 como estavam. NAO confere a definicao de degrau (kappa)");
  out.push("nem o contrafactual (OP-447): para kappa a conferencia e a concordancia entre as duas rotas.");
  out.push("");
  if (!tudoOk) { process.stdout.write(`${out.join("\n")}\n`); process.exitCode = 1; return; }

  /* ------------------------------ Q1 e Q1b ------------------------------ */
  const celulas = [];
  for (const r of res) {
    for (const w of I.GRADE_W) {
      const c = r.m.porW[w];
      const kf = kappaFormula(c.n, P);
      const kb = kappaForcaBruta(c.n, P);
      const d = degrau(c.n);
      celulas.push({
        nome: r.nome, w, k: c.n.length, n: c.n, medianaN: c.medianaN, c1: c.c1,
        kappa: kf, kappaBF: kb, dir: c.c1 ? "cai" : "sobe", ...d,
        umValor: c.c1 ? d.min1 < P : d.max1 >= P,
        argA: r.m.argmaxA === w, argQ: r.m.argmaxQ === w,
      });
    }
  }
  const rotasOk = celulas.every((c) => Math.min(c.kappa, 3) === c.kappaBF);
  const divergRotas = celulas.filter((c) => Math.min(c.kappa, 3) !== c.kappaBF);

  out.push("## 1. Q1 — replicacao: pares com medianaN EXATAMENTE 10");
  out.push("");
  const no10 = celulas.filter((c) => c.medianaN === P);
  out.push(`pares varridos: ${celulas.length} (25 grades x 7 W)`);
  out.push(`pares com medianaN === 10: **${no10.length}** — ${no10.map((c) => `${c.nome}:W=${fmtW(c.w)}d (n = ${c.n.join("/")}, k = ${c.k})`).join(" | ") || "NENHUM"}`);
  out.push(`publicado (T-116 medicao.txt linha 726, RES-T-116 7.3): 2 — G1:W=0.5, S6:W=1 — ${mesmo(no10.map((c) => `${c.nome}:${c.w}`), ["G1:0.5", "S6:1"]) ? "**REPLICA, por nome**" : "**DIVERGE**"}`);
  const argA10 = res.filter((r) => r.m.porW[r.m.argmaxA].medianaN === P).map((r) => r.nome);
  const argQ10 = res.filter((r) => r.m.argmaxQ !== null && r.m.porW[r.m.argmaxQ].medianaN === P).map((r) => r.nome);
  out.push(`grades com medianaN do argmax de A === 10: ${argA10.length} (${lista(argA10)}) | do argmax de Q === 10: ${argQ10.length} (${lista(argQ10)})`);
  out.push("");
  out.push("**Criterio de morte, literal:** dispara se nenhum par tiver medianaN exatamente 10.");
  out.push(`medido: ${no10.length} pares — **${no10.length === 0 ? "MORTE DISPARA" : "morte NAO dispara"}**.`);
  out.push("");

  out.push("## 2. Q1b — as 175 celulas: medianaN, k, degrau, kappa, veredito de C1");
  out.push("");
  out.push(`Rotas de kappa (formula fechada x forca bruta ate 2 unidades): ${rotasOk ? "**CONCORDAM nas 175 celulas**" : `**DIVERGEM em ${divergRotas.length}** — kappa invalido`}`);
  if (!rotasOk) for (const c of divergRotas) out.push(`- DIVERGE ${c.nome}:W=${c.w} formula ${c.kappa} forca bruta ${c.kappaBF}`);
  out.push("");
  const hist = new Map();
  for (const c of celulas) { const key = c.kappa >= 6 ? ">=6" : String(c.kappa); hist.set(key, (hist.get(key) || 0) + 1); }
  out.push("distribuicao de kappa (unidades de contagem para C1 inverter):");
  out.push("");
  out.push("| kappa | celulas | das quais admitidas (cai) | reprovadas (sobe) |");
  out.push("|--:|--:|--:|--:|");
  for (const key of ["1", "2", "3", "4", "5", ">=6"]) {
    const cs = celulas.filter((c) => (c.kappa >= 6 ? ">=6" : String(c.kappa)) === key);
    out.push(`| ${key} | ${cs.length} | ${cs.filter((c) => c.c1).length} | ${cs.filter((c) => !c.c1).length} |`);
  }
  out.push("");
  const pares = { k: new Map() };
  for (const c of celulas) pares.k.set(c.k, (pares.k.get(c.k) || 0) + 1);
  out.push(`celulas por numero de instantes k: ${[...pares.k.entries()].map(([k, v]) => `k=${k}: ${v}`).join(" | ")}`);
  const semMeio = celulas.filter((c) => c.k % 2 === 0 && !Number.isInteger(c.medianaN));
  out.push(`celulas com medianaN meio-inteira (k par): ${semMeio.length} — ${semMeio.map((c) => `${c.nome}:W=${fmtW(c.w)}d=${fmtN(c.medianaN)}`).join(", ") || "NENHUMA"}`);
  const bloqueio = celulas.filter((c) => (c.c1 ? c.menos === 0 : c.mais === 0));
  out.push(`celulas em que UMA unidade nao move medianaN na direcao que inverteria C1 (empate no centro): ${bloqueio.length} de 175`);
  const semUmValor = celulas.filter((c) => !c.umValor);
  out.push(`celulas que NAO cruzam o piso mudando UM unico n_t para qualquer valor: ${semUmValor.length} de 175`);
  out.push("");
  out.push("Vizinhanca do piso — as celulas com kappa <= 3 (a tabela inteira das 175 esta em `outbox/tabelas/pares.csv`):");
  out.push("");
  out.push("| grade | W (d) | k | n por instante | medianaN | C1 | direcao | kappa | delta+ | delta- | alcance de 1 valor | argmax de |");
  out.push("|---|--:|--:|---|--:|:-:|:-:|--:|--:|--:|---|---|");
  for (const c of celulas.filter((x) => x.kappa <= 3)) {
    const arg = [c.argA ? "A" : "", c.argQ ? "Q" : ""].filter(Boolean).join("+") || "-";
    out.push(`| ${c.nome} | ${fmtW(c.w)}${c.w === 0.5 ? " *" : ""} | ${c.k} | ${c.n.join("/")} | ${fmtN(c.medianaN)} | ${c.c1 ? "ok" : "ABAIXO"} | ${c.dir} | **${c.kappa}** | ${fmtN(c.mais)} | ${fmtN(c.menos)} | [${fmtN(c.min1)}, ${fmtN(c.max1)}] | ${arg} |`);
  }
  out.push("");
  const k1 = celulas.filter((c) => c.kappa === 1);
  const m10 = celulas.filter((c) => c.medianaN === P);
  out.push("P5 — o predicado do criterio de morte (medianaN === 10) contra {kappa = 1}:");
  out.push(`- kappa = 1: ${k1.length} celulas — ${k1.map((c) => `${c.nome}:W=${fmtW(c.w)}d(medN ${fmtN(c.medianaN)}, ${c.dir})`).join(", ") || "NENHUMA"}`);
  out.push(`- medianaN = 10 e kappa > 1 (predicado sem fragilidade): ${m10.filter((c) => c.kappa > 1).map((c) => `${c.nome}:W=${fmtW(c.w)}d(kappa ${c.kappa})`).join(", ") || "NENHUMA"}`);
  out.push(`- kappa = 1 e medianaN != 10 (fragilidade fora do predicado): ${k1.filter((c) => c.medianaN !== P).map((c) => `${c.nome}:W=${fmtW(c.w)}d(medN ${fmtN(c.medianaN)})`).join(", ") || "NENHUMA"}`);
  const p5 = !mesmo(k1.map((c) => `${c.nome}:${c.w}`), m10.map((c) => `${c.nome}:${c.w}`));
  out.push(`- **P5 ${p5 ? "CERTA" : "FALSEADA"}**: os dois conjuntos ${p5 ? "diferem" : "coincidem"}.`);
  out.push("");

  /* ------------------------------ Q2 ------------------------------ */
  out.push("## 3. Q2 — o contrafactual de UMA celula: vire so o c1 dela, recompute POS_A, POS_Q, intersecao");
  out.push("");
  out.push("A, Q, s e o argmax ficam fixos (Instrucoes 3.2). Leitura governante: C1 puro, nao-degenerada.");
  out.push("Leitura literal e leitura (b) com a guarda reportadas por celula.");
  out.push("");
  const efeitos = [];
  for (const c of k1) {
    const c1Of = (nome, w) => ((nome === c.nome && w === c.w) ? !c.c1 : c1Real(nome, w));
    const leit = {};
    for (const l of ["naoDegenerada", "literal", "guarda"]) {
      const A = posCom(res, "argmaxA", c1Of, l);
      const Q = posCom(res, "argmaxQ", c1Of, l);
      const baseA = posCom(res, "argmaxA", c1Real, l);
      const baseQ = posCom(res, "argmaxQ", c1Real, l);
      leit[l] = {
        A, Q, X: inter(A, Q),
        dA: [...menos(A, baseA).map((x) => `+${x}`), ...menos(baseA, A).map((x) => `-${x}`)],
        dQ: [...menos(Q, baseQ).map((x) => `+${x}`), ...menos(baseQ, Q).map((x) => `-${x}`)],
        dX: [...menos(inter(A, Q), inter(baseA, baseQ)).map((x) => `+${x}`), ...menos(inter(baseA, baseQ), inter(A, Q)).map((x) => `-${x}`)],
      };
    }
    const g = p1.porNome.get(c.nome);
    const degenAntes = I.GRADE_W.every((x) => !c1Real(c.nome, x));
    const degenDepois = I.GRADE_W.every((x) => !c1Of(c.nome, x));
    const via = [];
    if (g.argmaxA === c.w) via.push("V1-A");
    if (g.argmaxQ === c.w) via.push("V1-Q");
    if (degenAntes !== degenDepois) via.push("V2");
    efeitos.push({ c, leit, via });
  }
  for (const dir of ["cai", "sobe"]) {
    const rot = dir === "cai" ? "DIRECAO 1 — celula ADMITIDA cai abaixo do piso (medianaN >= 10 -> < 10)" : "DIRECAO 2 — celula REPROVADA sobe ao piso (medianaN < 10 -> >= 10)";
    out.push(`### ${rot}`);
    out.push("");
    out.push("| celula | medN | via | muda POS_A | muda POS_Q | muda intersecao | POS_A/POS_Q/inter depois | literal igual? | (b) guarda: POS_A / POS_Q |");
    out.push("|---|--:|---|---|---|---|---|:-:|---|");
    const doLado = efeitos.filter((e) => e.c.dir === dir);
    for (const e of doLado) {
      const L = e.leit.naoDegenerada; const Lit = e.leit.literal; const B = e.leit.guarda;
      const igual = mesmo(L.A, Lit.A) && mesmo(L.Q, Lit.Q);
      out.push(`| ${e.c.nome}:W=${fmtW(e.c.w)}d | ${fmtN(e.c.medianaN)} | ${e.via.join(", ") || "nenhuma"} | ${lista(L.dA).replace("VAZIO", "-")} | ${lista(L.dQ).replace("VAZIO", "-")} | ${lista(L.dX).replace("VAZIO", "-")} | ${L.A.length}/${L.Q.length}/${L.X.length} | ${igual ? "sim" : "**NAO**"} | ${lista(B.dA).replace("VAZIO", "-")} / ${lista(B.dQ).replace("VAZIO", "-")} |`);
    }
    if (!doLado.length) out.push("| — | — | — | — | — | — | — | — | — |");
    const nA = doLado.filter((e) => e.leit.naoDegenerada.dA.length).length;
    const nQ = doLado.filter((e) => e.leit.naoDegenerada.dQ.length).length;
    const nX = doLado.filter((e) => e.leit.naoDegenerada.dX.length).length;
    out.push("");
    out.push(`${rot.split(" — ")[0]}: ${doLado.length} celulas com kappa = 1; mudam POS_A ${nA}, POS_Q ${nQ}, intersecao ${nX}.`);
    out.push("");
  }
  const semVia = efeitos.filter((e) => !e.via.length && (e.leit.naoDegenerada.dA.length || e.leit.naoDegenerada.dQ.length));
  out.push(`P2 — veredito mudado por celula que NAO e argmax nem torna a grade degenerada: ${semVia.length} — **P2 ${semVia.length === 0 ? "CERTA" : "FALSEADA"}**`);
  const viaV2 = efeitos.filter((e) => e.via.includes("V2"));
  out.push(`via V2 (degenerar a grade) exercida por alguma celula de kappa = 1: ${viaV2.length}`);
  out.push("");

  /* ------------------------------ por veredito: kappa do argmax ------------------------------ */
  out.push("## 4. De quantas unidades cada veredito esta — kappa da celula-argmax, grade a grade");
  out.push("");
  out.push("Via V1 e a unica que muda um veredito com uma celula (secao 3). Entao a distancia de cada");
  out.push("veredito ao lado oposto, em unidades de contagem de UMA celula, e o kappa do seu argmax.");
  out.push("Via V2 (degenerar) custa a soma dos kappa de todas as celulas admitidas da grade.");
  out.push("");
  out.push("| grade | k | argmax A | medN | kappa A | POS_A | argmax Q | medN | kappa Q | POS_Q | custo V2 (degenerar) |");
  out.push("|---|--:|--:|--:|--:|:-:|--:|--:|--:|:-:|--:|");
  const porGrade = [];
  for (const r of res) {
    const cel = (w) => celulas.find((c) => c.nome === r.nome && c.w === w);
    const ca = cel(r.m.argmaxA); const cq = r.m.argmaxQ === null ? null : cel(r.m.argmaxQ);
    const v2 = celulas.filter((c) => c.nome === r.nome && c.c1).reduce((s, c) => s + c.kappa, 0);
    porGrade.push({ nome: r.nome, ca, cq, v2 });
    out.push(`| ${r.nome} | ${ca.k} | ${fmtW(ca.w)} | ${fmtN(ca.medianaN)} | **${ca.kappa}** | ${ca.c1 ? "neg" : "POS"} | ${cq ? fmtW(cq.w) : "-"} | ${cq ? fmtN(cq.medianaN) : "-"} | **${cq ? cq.kappa : "-"}** | ${cq ? (cq.c1 ? "neg" : "POS") : "-"} | ${v2} |`);
  }
  out.push("");
  const kA = (v) => porGrade.filter((g) => g.ca.kappa === v).map((g) => g.nome);
  const kQ = (v) => porGrade.filter((g) => g.cq && g.cq.kappa === v).map((g) => g.nome);
  out.push(`vereditos de A a 1 unidade: ${kA(1).length} (${lista(kA(1))}) | a 2: ${kA(2).length} (${lista(kA(2))}) | a 3: ${kA(3).length} (${lista(kA(3))})`);
  out.push(`vereditos de Q a 1 unidade: ${kQ(1).length} (${lista(kQ(1))}) | a 2: ${kQ(2).length} (${lista(kQ(2))}) | a 3: ${kQ(3).length} (${lista(kQ(3))})`);
  out.push(`menor custo V2 entre as 25 grades: ${Math.min(...porGrade.map((g) => g.v2))} unidades`);
  const g3 = porGrade.find((g) => g.nome === "G3");
  out.push(`P3 — kappa do argmax de A em G3 = ${g3.ca.kappa} (medN ${fmtN(g3.ca.medianaN)}, k = ${g3.ca.k}, n = ${g3.ca.n.join("/")}) — **P3 ${g3.ca.kappa >= 2 ? "CERTA" : "FALSEADA"}**`);
  out.push("");

  /* ------------------------------ Q3 ------------------------------ */
  out.push("## 5. Q3 — o conjunto fragil contra as 5 de margem 9 e contra {G3}");
  out.push("");
  const fragilA = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dA.length).map((e) => e.c.nome))];
  const fragilQ = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dQ.length).map((e) => e.c.nome))];
  const fragilX = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dX.length).map((e) => e.c.nome))];
  const M9 = ["G3", "S11", "S15", "S17", "S22"];
  const G3s = ["G3"];
  const med9A = res.filter((r) => r.m.porW[r.m.argmaxA].medianaN === 9).map((r) => r.nome);
  const med9Q = res.filter((r) => r.m.argmaxQ !== null && r.m.porW[r.m.argmaxQ].medianaN === 9).map((r) => r.nome);
  out.push(`(b) recomputado: grades com medianaN do argmax de A = 9: ${lista(med9A)} — ${mesmo(med9A, M9) ? "REPLICA RC-T-116 achado 1" : "**DIVERGE de RC-T-116**"}; do argmax de Q = 9: ${lista(med9Q)}`);
  out.push("");
  out.push("| conjunto fragil (veredito vira com 1 celula de kappa = 1) | quais | contra {G3,S11,S15,S17,S22}: intersecao | so no fragil | so nas 5 | contra {G3}: intersecao | so no fragil | so em {G3} |");
  out.push("|---|---|---|---|---|---|---|---|");
  for (const [rot, F] of [["A (POS_A)", fragilA], ["Q (POS_Q)", fragilQ], ["intersecao", fragilX]]) {
    out.push(`| ${rot} | ${lista(F)} | ${lista(inter(F, M9))} | ${lista(menos(F, M9))} | ${lista(menos(M9, F))} | ${lista(inter(F, G3s))} | ${lista(menos(F, G3s))} | ${lista(menos(G3s, F))} |`);
  }
  out.push("");
  const fragilAsai = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dA.some((x) => x.startsWith("-"))).map((e) => e.c.nome))];
  const fragilAentra = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dA.some((x) => x.startsWith("+"))).map((e) => e.c.nome))];
  out.push(`P4 — A: entram em POS_A com 1 celula: ${lista(fragilAentra)}; saem: ${lista(fragilAsai)}. Predito: entra {G1}, saem subconjunto de {S11,S15,S17,S22}, sem G3 — **P4 ${mesmo(fragilAentra, ["G1"]) && fragilAsai.every((x) => ["S11", "S15", "S17", "S22"].includes(x)) && !fragilAsai.includes("G3") ? "CERTA" : "FALSEADA"}**`);
  out.push("");
  out.push("Sem nulo: a sobreposicao nao e interpretada como nao-casual (pre-registro sec. 3). As duas");
  out.push("definicoes leem a mesma medianaN da mesma celula-argmax; a sobreposicao e estrutural.");
  out.push("");

  /* ------------------------------ placar ------------------------------ */
  out.push("## 6. Placar das predicoes pre-registradas");
  out.push("");
  out.push("| predicao | resultado |");
  out.push("|---|:-:|");
  out.push(`| P1 (contaminada) Q1 = 2, G1:0,5 e S6:1 | ${mesmo(no10.map((c) => `${c.nome}:${c.w}`), ["G1:0.5", "S6:1"]) ? "CERTA (vale ~0)" : "FALSEADA"} |`);
  out.push(`| P2 so V1 muda veredito | ${semVia.length === 0 ? "CERTA" : "FALSEADA"} |`);
  out.push(`| P3 G3 sob A tem kappa >= 2 | ${g3.ca.kappa >= 2 ? "CERTA" : "FALSEADA"} (kappa ${g3.ca.kappa}) |`);
  out.push(`| P4 A: entra {G1}, saem subconjunto de {S11,S15,S17,S22} sem G3 | ${mesmo(fragilAentra, ["G1"]) && fragilAsai.every((x) => ["S11", "S15", "S17", "S22"].includes(x)) && !fragilAsai.includes("G3") ? "CERTA" : "FALSEADA"} |`);
  out.push(`| P5 {kappa=1} != {medianaN=10} | ${p5 ? "CERTA" : "FALSEADA"} |`);
  const suc = efeitos.some((e) => e.leit.naoDegenerada.dA.length || e.leit.naoDegenerada.dQ.length);
  out.push(`| criterio de sucesso: >= 1 veredito muda com 1 celula de kappa = 1 | ${suc ? "SATISFEITO" : "NAO satisfeito"} |`);
  out.push(`| criterio de morte literal: 0 pares com medianaN = 10 | ${no10.length === 0 ? "DISPARA" : "NAO dispara"} (${no10.length} pares) |`);
  out.push("");
  const t1 = process.hrtime.bigint();
  const cpu = process.cpuUsage();
  const parede = Number(t1 - t0) / 1e9;
  out.push(`tempo de parede ${parede.toFixed(2)} s | cpu (user+sys) ${((cpu.user + cpu.system) / 1e6).toFixed(2)} s | razao cpu/parede ${(((cpu.user + cpu.system) / 1e6) / parede).toFixed(2)} (informativo)`);

  /* ------------------------------ CSV ------------------------------ */
  const cab = "grade,W,k,n_por_instante,medianaN,c1,direcao,kappa,kappa_forca_bruta,delta_mais,delta_menos,alcance1_min,alcance1_max,cruza_com_um_valor,argmax_A,argmax_Q";
  const linhasCsv = celulas.map((c) => [c.nome, c.w, c.k, c.n.join("/"), c.medianaN, c.c1, c.dir, c.kappa, c.kappaBF === 3 ? ">2" : c.kappaBF, c.mais, c.menos, c.min1, c.max1, c.umValor, c.argA, c.argQ].join(","));
  fs.writeFileSync(ARQ_CSV, `${[cab, ...linhasCsv].join("\n")}\n`);
  out.push(`tabela integral: outbox/tabelas/pares.csv, ${linhasCsv.length} linhas + cabecalho, sha256 LF ${sha(Buffer.from(`${[cab, ...linhasCsv].join("\n")}\n`, "utf8"))}`);
  process.stdout.write(`${out.join("\n")}\n`);
}

// Interface reutilizavel (OP-482): o `require` nao roda `main()` nem escreve `pares.csv`.
module.exports = { kappaFormula, kappaForcaBruta, degrau, posCom, main, PISO: P };

if (require.main === module) main();

## research/tarefas/T-125/outbox/tabelas/medicao.txt

# MED-T-125 — celulas de C1 no piso 10, kappa por celula e o contrafactual de uma celula

Gerado por `outbox/codigo/contar-piso-c1.js`. Entrada unica: a cadeia congelada.
node v26.7.0 | win32 x64

## 0. GROUND TRUTH — antes de qualquer numero novo (papel sec. 3)

GT-1 cadeia: 1296 linhas, 57505 B, sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 — **CONFERE**
GT-5 copia do instrumento: sha256 b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4 — **CONFERE** (o programa aborta se divergir)
pre-registro congelado antes do primeiro numero: sha256 LF 7cb226ca562198495051ca33002f1af9ba9229bc26df5e326e237f565da414b4 — **CONFERE**

GT-2 — `verificarGroundTruth` do instrumento, saida integral:

## 0. GROUND TRUTH — grade primaria, 68 celulas de T-114 + 14 celulas de C1 = 82

estados obtidos:    criada / criada / criada / contexto_pendente / contexto_pendente
estados publicados: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n obtido | n pub | cob.med. | pub | A obt | pub | **Q obt** | **pub** | m | pub | medN | pub | C1 | pub |
|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|
| 0.5 * | 6/6/0/0/0 | 6/6/0/0/0 | 0.000 | 0.000 | 3.2 | 3.2 | **1.71** | **1.71** | 2 | 2 | 0 | 0 | ABAIXO | ABAIXO |
| 1 | 9/14/6/0/0 | 9/14/6/0/0 | 0.059 | 0.059 | 2.7 | 2.7 | **1.74** | **1.74** | 3 | 3 | 6 | 6 | ABAIXO | ABAIXO |
| 2 | 18/23/20/6/0 | 18/23/20/6/0 | 0.198 | 0.198 | 8.2 | 8.2 | **3.75** | **3.75** | 4 | 4 | 18 | 18 | ok | ok |
| 3 | 28/32/29/21/6 | 28/32/29/21/6 | 0.287 | 0.287 | 9.1 | 9.1 | **3.13** | **3.13** | 5 | 5 | 28 | 28 | ok | ok |
| 5 | 36/47/48/44/36 | 36/47/48/44/36 | 0.450 | 0.450 | 1.8 | 1.8 | **1.07** | **1.07** | 5 | 5 | 44 | 44 | ok | ok |
| 7 | 56/69/56/54/50 | 56/69/56/54/50 | 0.554 | 0.554 | 2 | 2 | **1.60** | **1.60** | 5 | 5 | 56 | 56 | ok | ok |
| 10 | 77/91/88/77/76 | 77/91/88/77/76 | 0.871 | 0.871 | 2.5 | 2.5 | **2.15** | **2.15** | 5 | 5 | 77 | 77 | ok | ok |

**celulas conferidas: 82 | iguais: 82 | divergentes: 0**

admissivel por C1 na grade primaria: {2, 3, 5, 7, 10}
argmax de Q (cheia) = 2 | segundo = 3 | os dois admissiveis por C1: SIM
argmax de A (cheia) = 3 | segundo = 2   (RES-T-116: argmax 3, segundo 2)

A grade primaria e do conjunto DEFINIDOR e NAO conta entre as 25 (Instrucoes sec. 11).

GT-3 e GT-4 — conjuntos por nome e o cross-check do piso (leitura de controle, nao curva):

| conferencia | resultado | obtido |
|---|:-:|---|
| GT-3 POS_A = 14 por nome (RES-T-116 3.1) | CONFERE | 14: G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22 |
| GT-3 POS_Q = 14 por nome (RES-T-118 3) | CONFERE | 14: G3, S1, S5, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22 |
| GT-3 intersecao = 12 por nome (RES-T-118 3) | CONFERE | 12: G3, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22 |
| GT-3 leitura literal = nao-degenerada (A e Q) | CONFERE | literal A 14, Q 14 |
| GT-4 C1 recomputado fora do instrumento = c1 do instrumento | CONFERE | 175 de 175 celulas |
| GT-4 piso 9: POS_A = 9 por nome (T-119 0.3) | CONFERE | 9: S6, S7, S8, S9, S10, S12, S13, S14, S16 |
| GT-4 piso 10: POS_A = 14 por nome | CONFERE | 14: G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22 |
| GT-4 piso 11: POS_A = 15 por nome (T-119 0.3) | CONFERE | 15: G1, G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22 |

**Veredito do ground truth: CONFERE em todos os blocos.**
O ancoramento confere A, Q e C1 como estavam. NAO confere a definicao de degrau (kappa)
nem o contrafactual (OP-447): para kappa a conferencia e a concordancia entre as duas rotas.

## 1. Q1 — replicacao: pares com medianaN EXATAMENTE 10

pares varridos: 175 (25 grades x 7 W)
pares com medianaN === 10: **2** — G1:W=0,5d (n = 43/28/0/2/8/12, k = 6) | S6:W=1d (n = 14/13/10/9/6, k = 5)
publicado (T-116 medicao.txt linha 726, RES-T-116 7.3): 2 — G1:W=0.5, S6:W=1 — **REPLICA, por nome**
grades com medianaN do argmax de A === 10: 1 (G1) | do argmax de Q === 10: 1 (G1)

**Criterio de morte, literal:** dispara se nenhum par tiver medianaN exatamente 10.
medido: 2 pares — **morte NAO dispara**.

## 2. Q1b — as 175 celulas: medianaN, k, degrau, kappa, veredito de C1

Rotas de kappa (formula fechada x forca bruta ate 2 unidades): **CONCORDAM nas 175 celulas**

distribuicao de kappa (unidades de contagem para C1 inverter):

| kappa | celulas | das quais admitidas (cai) | reprovadas (sobe) |
|--:|--:|--:|--:|
| 1 | 8 | 2 | 6 |
| 2 | 1 | 0 | 1 |
| 3 | 1 | 1 | 0 |
| 4 | 6 | 5 | 1 |
| 5 | 2 | 1 | 1 |
| >=6 | 157 | 123 | 34 |

celulas por numero de instantes k: k=6: 7 | k=5: 161 | k=26: 7
celulas com medianaN meio-inteira (k par): 7 — G1:W=1d=36,5, G1:W=5d=60,5, G1:W=7d=87,5, G1:W=10d=100,5, G3:W=2d=19,5, G3:W=3d=29,5, G3:W=5d=46,5
celulas em que UMA unidade nao move medianaN na direcao que inverteria C1 (empate no centro): 40 de 175
celulas que NAO cruzam o piso mudando UM unico n_t para qualquer valor: 154 de 175

Vizinhanca do piso — as celulas com kappa <= 3 (a tabela inteira das 175 esta em `outbox/tabelas/pares.csv`):

| grade | W (d) | k | n por instante | medianaN | C1 | direcao | kappa | delta+ | delta- | alcance de 1 valor | argmax de |
|---|--:|--:|---|--:|:-:|:-:|--:|--:|--:|---|---|
| G1 | 0,5 * | 6 | 43/28/0/2/8/12 | 10 | ok | cai | **1** | 0,5 | 0,5 | [5, 20] | A+Q |
| G3 | 1 | 26 | 6/9/12/15/15/14/13/10/9/6/4/3/0/0/0/0/0/0/0/13/17/43/43/30/30/9 | 9 | ABAIXO | sobe | **2** | 0,5 | 0 | [9, 9,5] | A+Q |
| S1 | 1 | 5 | 6/9/12/15/15 | 12 | ok | cai | **3** | 1 | 1 | [9, 15] | - |
| S6 | 1 | 5 | 14/13/10/9/6 | 10 | ok | cai | **1** | 1 | 1 | [9, 13] | - |
| S7 | 1 | 5 | 13/10/9/6/4 | 9 | ABAIXO | sobe | **1** | 1 | 1 | [6, 10] | - |
| S11 | 2 | 5 | 17/13/9/7/4 | 9 | ABAIXO | sobe | **1** | 1 | 1 | [7, 13] | A+Q |
| S15 | 3 | 5 | 18/13/9/7/4 | 9 | ABAIXO | sobe | **1** | 1 | 1 | [7, 13] | A+Q |
| S16 | 3 | 5 | 13/9/7/4/16 | 9 | ABAIXO | sobe | **1** | 1 | 1 | [7, 13] | - |
| S17 | 3 | 5 | 9/7/4/16/17 | 9 | ABAIXO | sobe | **1** | 1 | 1 | [7, 16] | A+Q |
| S22 | 0,5 * | 5 | 30/26/0/4/9 | 9 | ABAIXO | sobe | **1** | 1 | 1 | [4, 26] | A+Q |

P5 — o predicado do criterio de morte (medianaN === 10) contra {kappa = 1}:
- kappa = 1: 8 celulas — G1:W=0,5d(medN 10, cai), S6:W=1d(medN 10, cai), S7:W=1d(medN 9, sobe), S11:W=2d(medN 9, sobe), S15:W=3d(medN 9, sobe), S16:W=3d(medN 9, sobe), S17:W=3d(medN 9, sobe), S22:W=0,5d(medN 9, sobe)
- medianaN = 10 e kappa > 1 (predicado sem fragilidade): NENHUMA
- kappa = 1 e medianaN != 10 (fragilidade fora do predicado): S7:W=1d(medN 9), S11:W=2d(medN 9), S15:W=3d(medN 9), S16:W=3d(medN 9), S17:W=3d(medN 9), S22:W=0,5d(medN 9)
- **P5 CERTA**: os dois conjuntos diferem.

## 3. Q2 — o contrafactual de UMA celula: vire so o c1 dela, recompute POS_A, POS_Q, intersecao

A, Q, s e o argmax ficam fixos (Instrucoes 3.2). Leitura governante: C1 puro, nao-degenerada.
Leitura literal e leitura (b) com a guarda reportadas por celula.

### DIRECAO 1 — celula ADMITIDA cai abaixo do piso (medianaN >= 10 -> < 10)

| celula | medN | via | muda POS_A | muda POS_Q | muda intersecao | POS_A/POS_Q/inter depois | literal igual? | (b) guarda: POS_A / POS_Q |
|---|--:|---|---|---|---|---|:-:|---|
| G1:W=0,5d | 10 | V1-A, V1-Q | +G1 | +G1 | +G1 | 15/15/13 | sim | +G1 / +G1 |
| S6:W=1d | 10 | nenhuma | - | - | - | 14/14/12 | sim | - / - |

DIRECAO 1: 2 celulas com kappa = 1; mudam POS_A 1, POS_Q 1, intersecao 1.

### DIRECAO 2 — celula REPROVADA sobe ao piso (medianaN < 10 -> >= 10)

| celula | medN | via | muda POS_A | muda POS_Q | muda intersecao | POS_A/POS_Q/inter depois | literal igual? | (b) guarda: POS_A / POS_Q |
|---|--:|---|---|---|---|---|:-:|---|
| S7:W=1d | 9 | nenhuma | - | - | - | 14/14/12 | sim | - / - |
| S11:W=2d | 9 | V1-A, V1-Q | -S11 | -S11 | -S11 | 13/13/11 | sim | -S11 / -S11 |
| S15:W=3d | 9 | V1-A, V1-Q | -S15 | -S15 | -S15 | 13/13/11 | sim | -S15 / -S15 |
| S16:W=3d | 9 | nenhuma | - | - | - | 14/14/12 | sim | - / - |
| S17:W=3d | 9 | V1-A, V1-Q | -S17 | -S17 | -S17 | 13/13/11 | sim | -S17 / -S17 |
| S22:W=0,5d | 9 | V1-A, V1-Q | -S22 | -S22 | -S22 | 13/13/11 | sim | -S22 / -S22 |

DIRECAO 2: 6 celulas com kappa = 1; mudam POS_A 4, POS_Q 4, intersecao 4.

P2 — veredito mudado por celula que NAO e argmax nem torna a grade degenerada: 0 — **P2 CERTA**
via V2 (degenerar a grade) exercida por alguma celula de kappa = 1: 0

## 4. De quantas unidades cada veredito esta — kappa da celula-argmax, grade a grade

Via V1 e a unica que muda um veredito com uma celula (secao 3). Entao a distancia de cada
veredito ao lado oposto, em unidades de contagem de UMA celula, e o kappa do seu argmax.
Via V2 (degenerar) custa a soma dos kappa de todas as celulas admitidas da grade.

| grade | k | argmax A | medN | kappa A | POS_A | argmax Q | medN | kappa Q | POS_Q | custo V2 (degenerar) |
|---|--:|--:|--:|--:|:-:|--:|--:|--:|:-:|--:|
| G1 | 6 | 0,5 | 10 | **1** | neg | 0,5 | 10 | **1** | neg | 1203 |
| G2 | 5 | 3 | 29 | **29** | neg | 3 | 29 | **29** | neg | 464 |
| G3 | 26 | 1 | 9 | **2** | POS | 1 | 9 | **2** | POS | 2267 |
| S1 | 5 | 2 | 20 | **30** | neg | 0,5 | 7 | **7** | POS | 518 |
| S2 | 5 | 2 | 20 | **32** | neg | 2 | 20 | **32** | neg | 561 |
| S3 | 5 | 3 | 33 | **69** | neg | 3 | 33 | **69** | neg | 600 |
| S4 | 5 | 3 | 33 | **68** | neg | 3 | 33 | **68** | neg | 630 |
| S5 | 5 | 3 | 32 | **65** | neg | 0,5 | 5 | **10** | POS | 638 |
| S6 | 5 | 0,5 | 4 | **14** | POS | 0,5 | 4 | **14** | POS | 623 |
| S7 | 5 | 0,5 | 3 | **18** | POS | 0,5 | 3 | **18** | POS | 600 |
| S8 | 5 | 1 | 6 | **5** | POS | 1 | 6 | **5** | POS | 580 |
| S9 | 5 | 1 | 4 | **11** | POS | 3 | 29 | **59** | neg | 553 |
| S10 | 5 | 1 | 3 | **17** | POS | 3 | 29 | **51** | neg | 521 |
| S11 | 5 | 2 | 9 | **1** | POS | 2 | 9 | **1** | POS | 487 |
| S12 | 5 | 2 | 7 | **4** | POS | 2 | 7 | **4** | POS | 463 |
| S13 | 5 | 2 | 4 | **10** | POS | 2 | 4 | **10** | POS | 440 |
| S14 | 5 | 2 | 3 | **16** | POS | 2 | 3 | **16** | POS | 421 |
| S15 | 5 | 3 | 9 | **1** | POS | 3 | 9 | **1** | POS | 407 |
| S16 | 5 | 2 | 0 | **17** | POS | 2 | 0 | **17** | POS | 407 |
| S17 | 5 | 3 | 9 | **1** | POS | 3 | 9 | **1** | POS | 407 |
| S18 | 5 | 3 | 16 | **7** | neg | 3 | 16 | **7** | neg | 448 |
| S19 | 5 | 3 | 17 | **15** | neg | 10 | 86 | **213** | neg | 513 |
| S20 | 5 | 10 | 100 | **238** | neg | 10 | 100 | **238** | neg | 682 |
| S21 | 5 | 0,5 | 17 | **8** | neg | 0,5 | 17 | **8** | neg | 798 |
| S22 | 5 | 0,5 | 9 | **1** | POS | 0,5 | 9 | **1** | POS | 891 |

vereditos de A a 1 unidade: 5 (G1, S11, S15, S17, S22) | a 2: 1 (G3) | a 3: 0 (VAZIO)
vereditos de Q a 1 unidade: 5 (G1, S11, S15, S17, S22) | a 2: 1 (G3) | a 3: 0 (VAZIO)
menor custo V2 entre as 25 grades: 407 unidades
P3 — kappa do argmax de A em G3 = 2 (medN 9, k = 26, n = 6/9/12/15/15/14/13/10/9/6/4/3/0/0/0/0/0/0/0/13/17/43/43/30/30/9) — **P3 CERTA**

## 5. Q3 — o conjunto fragil contra as 5 de margem 9 e contra {G3}

(b) recomputado: grades com medianaN do argmax de A = 9: G3, S11, S15, S17, S22 — REPLICA RC-T-116 achado 1; do argmax de Q = 9: G3, S11, S15, S17, S22

| conjunto fragil (veredito vira com 1 celula de kappa = 1) | quais | contra {G3,S11,S15,S17,S22}: intersecao | so no fragil | so nas 5 | contra {G3}: intersecao | so no fragil | so em {G3} |
|---|---|---|---|---|---|---|---|
| A (POS_A) | G1, S11, S15, S17, S22 | S11, S15, S17, S22 | G1 | G3 | VAZIO | G1, S11, S15, S17, S22 | G3 |
| Q (POS_Q) | G1, S11, S15, S17, S22 | S11, S15, S17, S22 | G1 | G3 | VAZIO | G1, S11, S15, S17, S22 | G3 |
| intersecao | G1, S11, S15, S17, S22 | S11, S15, S17, S22 | G1 | G3 | VAZIO | G1, S11, S15, S17, S22 | G3 |

P4 — A: entram em POS_A com 1 celula: G1; saem: S11, S15, S17, S22. Predito: entra {G1}, saem subconjunto de {S11,S15,S17,S22}, sem G3 — **P4 CERTA**

Sem nulo: a sobreposicao nao e interpretada como nao-casual (pre-registro sec. 3). As duas
definicoes leem a mesma medianaN da mesma celula-argmax; a sobreposicao e estrutural.

## 6. Placar das predicoes pre-registradas

| predicao | resultado |
|---|:-:|
| P1 (contaminada) Q1 = 2, G1:0,5 e S6:1 | CERTA (vale ~0) |
| P2 so V1 muda veredito | CERTA |
| P3 G3 sob A tem kappa >= 2 | CERTA (kappa 2) |
| P4 A: entra {G1}, saem subconjunto de {S11,S15,S17,S22} sem G3 | CERTA |
| P5 {kappa=1} != {medianaN=10} | CERTA |
| criterio de sucesso: >= 1 veredito muda com 1 celula de kappa = 1 | SATISFEITO |
| criterio de morte literal: 0 pares com medianaN = 10 | NAO dispara (2 pares) |

tempo de parede 0.09 s | cpu (user+sys) 0.23 s | razao cpu/parede 2.61 (informativo)
tabela integral: outbox/tabelas/pares.csv, 175 linhas + cabecalho, sha256 LF 63cdf61c9c393a9a792783a8b009dd4cf380b268e1681ef23de5e1ae30d93faa

## research/tarefas/T-125/outbox/tabelas/pares.csv

grade,W,k,n_por_instante,medianaN,c1,direcao,kappa,kappa_forca_bruta,delta_mais,delta_menos,alcance1_min,alcance1_max,cruza_com_um_valor,argmax_A,argmax_Q
G1,0.5,6,43/28/0/2/8/12,10,true,cai,1,1,0.5,0.5,5,20,true,true,true
G1,1,6,43/43/43/30/8/14,36.5,true,cai,59,>2,0.5,0.5,22,43,false,false,false
G1,2,6,43/43/43/45/51/57,44,true,cai,137,>2,0.5,0.5,43,48,false,false,false
G1,3,6,43/43/43/45/51/57,44,true,cai,137,>2,0.5,0.5,43,48,false,false,false
G1,5,6,67/64/58/56/58/63,60.5,true,cai,198,>2,0.5,0.5,58,63.5,false,false,false
G1,7,6,90/87/85/84/88/93,87.5,true,cai,307,>2,0.5,0.5,86,89,false,false,false
G1,10,6,100/100/100/101/105/111,100.5,true,cai,364,>2,0.5,0.5,100,103,false,false,false
G2,0.5,5,7/5/0/0/0,0,false,sobe,18,>2,1,0,0,5,false,false,false
G2,1,5,12/13/4/0/0,4,false,sobe,6,>2,1,1,0,12,true,false,false
G2,2,5,19/25/17/4/0,17,true,cai,8,>2,1,1,4,19,true,false,false
G2,3,5,31/32/29/18/4,29,true,cai,29,>2,1,1,18,31,false,true,true
G2,5,5,39/48/48/43/35,43,true,cai,90,>2,1,1,39,48,false,false,false
G2,7,5,59/70/56/53/50,56,true,cai,132,>2,1,1,53,59,false,false,false
G2,10,5,80/93/88/77/75,80,true,cai,205,>2,1,1,77,88,false,false,false
G3,0.5,26,5/8/7/7/8/7/5/3/4/3/0/0/0/0/0/0/0/0/0/13/17/30/26/0/4/9,4,false,sobe,36,>2,0.5,0.5,3.5,4.5,false,false,false
G3,1,26,6/9/12/15/15/14/13/10/9/6/4/3/0/0/0/0/0/0/0/13/17/43/43/30/30/9,9,false,sobe,2,2,0.5,0,9,9.5,false,true,true
G3,2,26,18/20/19/20/21/23/25/25/24/20/17/13/9/7/4/3/0/0/0/13/17/43/43/43/47/52,19.5,true,cai,53,>2,0.5,0.5,18.5,20,false,false,false
G3,3,26,25/28/31/35/33/34/32/30/30/29/29/33/28/21/18/13/9/7/4/16/17/43/43/43/47/52,29.5,true,cai,154,>2,0.5,0.5,29,30,false,false,false
G3,5,26,37/36/39/43/45/47/48/48/49/48/48/50/47/45/43/41/38/37/35/46/45/64/61/56/56/59,46.5,true,cai,450,>2,0.5,0.5,45.5,47,false,false,false
G3,7,26,52/56/59/63/66/69/70/69/61/56/56/57/55/54/53/52/51/50/50/63/64/88/86/84/85/89,60,true,cai,635,>2,0.5,0.5,58,62,false,false,false
G3,10,26,73/77/80/84/88/91/93/94/97/88/88/88/77/77/77/77/76/76/75/86/79/100/100/100/102/106,87,true,cai,975,>2,0.5,0.5,85,88,false,false,false
S1,0.5,5,5/8/7/7/8,7,false,sobe,7,>2,1,0,7,8,false,false,true
S1,1,5,6/9/12/15/15,12,true,cai,3,>2,1,1,9,15,true,false,false
S1,2,5,18/20/19/20/21,20,true,cai,30,>2,0,1,19,20,false,true,false
S1,3,5,25/28/31/35/33,31,true,cai,57,>2,1,1,28,33,false,false,false
S1,5,5,37/36/39/43/45,39,true,cai,85,>2,1,1,37,43,false,false,false
S1,7,5,52/56/59/63/66,59,true,cai,140,>2,1,1,56,63,false,false,false
S1,10,5,73/77/80/84/88,80,true,cai,203,>2,1,1,77,84,false,false,false
S2,0.5,5,8/7/7/8/7,7,false,sobe,7,>2,1,0,7,8,false,false,false
S2,1,5,9/12/15/15/14,14,true,cai,8,>2,1,1,12,15,false,false,false
S2,2,5,20/19/20/21/23,20,true,cai,32,>2,1,0,20,21,false,true,true
S2,3,5,28/31/35/33/34,33,true,cai,65,>2,1,1,31,34,false,false,false
S2,5,5,36/39/43/45/47,43,true,cai,91,>2,1,1,39,45,false,false,false
S2,7,5,56/59/63/66/69,63,true,cai,151,>2,1,1,59,66,false,false,false
S2,10,5,77/80/84/88/91,84,true,cai,214,>2,1,1,80,88,false,false,false
S3,0.5,5,7/7/8/7/5,7,false,sobe,8,>2,0,0,7,7,false,false,false
S3,1,5,12/15/15/14/13,14,true,cai,12,>2,1,1,13,15,false,false,false
S3,2,5,19/20/21/23/25,21,true,cai,33,>2,1,1,20,23,false,false,false
S3,3,5,31/35/33/34/32,33,true,cai,69,>2,1,1,32,34,false,true,true
S3,5,5,39/43/45/47/48,45,true,cai,100,>2,1,1,43,47,false,false,false
S3,7,5,59/63/66/69/70,66,true,cai,161,>2,1,1,63,69,false,false,false
S3,10,5,80/84/88/91/93,88,true,cai,225,>2,1,1,84,91,false,false,false
S4,0.5,5,7/8/7/5/3,7,false,sobe,8,>2,0,1,5,7,false,false,false
S4,1,5,15/15/14/13/10,14,true,cai,10,>2,1,1,13,15,false,false,false
S4,2,5,20/21/23/25/25,23,true,cai,37,>2,1,1,21,25,false,false,false
S4,3,5,35/33/34/32/30,33,true,cai,68,>2,1,1,32,34,false,true,true
S4,5,5,43/45/47/48/48,47,true,cai,108,>2,1,1,45,48,false,false,false
S4,7,5,63/66/69/70/69,69,true,cai,171,>2,0,1,66,69,false,false,false
S4,10,5,84/88/91/93/94,91,true,cai,236,>2,1,1,88,93,false,false,false
S5,0.5,5,8/7/5/3/4,5,false,sobe,10,>2,1,1,4,7,false,false,true
S5,1,5,15/14/13/10/9,13,true,cai,5,>2,1,1,10,14,false,false,false
S5,2,5,21/23/25/25/24,24,true,cai,41,>2,1,1,23,25,false,false,false
S5,3,5,33/34/32/30/30,32,true,cai,65,>2,1,1,30,33,false,true,false
S5,5,5,45/47/48/48/49,48,true,cai,113,>2,0,1,47,48,false,false,false
S5,7,5,66/69/70/69/61,69,true,cai,169,>2,0,1,66,69,false,false,false
S5,10,5,88/91/93/94/97,93,true,cai,245,>2,1,1,91,94,false,false,false
S6,0.5,5,7/5/3/4/3,4,false,sobe,14,>2,1,1,3,5,false,true,true
S6,1,5,14/13/10/9/6,10,true,cai,1,1,1,1,9,13,true,false,false
S6,2,5,23/25/25/24/20,24,true,cai,40,>2,1,1,23,25,false,false,false
S6,3,5,34/32/30/30/29,30,true,cai,62,>2,1,0,30,32,false,false,false
S6,5,5,47/48/48/49/48,48,true,cai,116,>2,0,0,48,48,false,false,false
S6,7,5,69/70/69/61/56,69,true,cai,159,>2,0,1,61,69,false,false,false
S6,10,5,91/93/94/97/88,93,true,cai,245,>2,1,1,91,94,false,false,false
S7,0.5,5,5/3/4/3/0,3,false,sobe,18,>2,1,0,3,4,false,true,true
S7,1,5,13/10/9/6/4,9,false,sobe,1,1,1,1,6,10,true,false,false
S7,2,5,25/25/24/20/17,24,true,cai,34,>2,1,1,20,25,false,false,false
S7,3,5,32/30/30/29/29,30,true,cai,61,>2,0,1,29,30,false,false,false
S7,5,5,48/48/49/48/48,48,true,cai,117,>2,0,0,48,48,false,false,false
S7,7,5,70/69/61/56/56,61,true,cai,146,>2,1,1,56,69,false,false,false
S7,10,5,93/94/97/88/88,93,true,cai,242,>2,1,1,88,94,false,false,false
S8,0.5,5,3/4/3/0/0,3,false,sobe,20,>2,0,1,0,3,false,false,false
S8,1,5,10/9/6/4/3,6,false,sobe,5,>2,1,1,4,9,false,true,true
S8,2,5,25/24/20/17/13,20,true,cai,23,>2,1,1,17,24,false,false,false
S8,3,5,30/30/29/29/33,30,true,cai,61,>2,0,1,29,30,false,false,false
S8,5,5,48/49/48/48/50,48,true,cai,117,>2,1,0,48,49,false,false,false
S8,7,5,69/61/56/56/57,57,true,cai,142,>2,1,1,56,61,false,false,false
S8,10,5,94/97/88/88/88,88,true,cai,237,>2,1,0,88,94,false,false,false
S9,0.5,5,4/3/0/0/0,0,false,sobe,23,>2,1,0,0,3,false,false,false
S9,1,5,9/6/4/3/0,4,false,sobe,11,>2,1,1,3,6,false,true,false
S9,2,5,24/20/17/13/9,17,true,cai,12,>2,1,1,13,20,false,false,false
S9,3,5,30/29/29/33/28,29,true,cai,59,>2,1,0,29,30,false,false,true
S9,5,5,49/48/48/50/47,48,true,cai,116,>2,1,0,48,49,false,false,false
S9,7,5,61/56/56/57/55,56,true,cai,140,>2,1,0,56,57,false,false,false
S9,10,5,97/88/88/88/77,88,true,cai,226,>2,0,0,88,88,false,false,false
S10,0.5,5,3/0/0/0/0,0,false,sobe,27,>2,0,0,0,0,false,false,false
S10,1,5,6/4/3/0/0,3,false,sobe,17,>2,1,1,0,4,false,true,false
S10,2,5,20/17/13/9/7,13,true,cai,4,>2,1,1,9,17,true,false,false
S10,3,5,29/29/33/28/21,29,true,cai,51,>2,0,1,28,29,false,false,true
S10,5,5,48/48/50/47/45,48,true,cai,113,>2,0,1,47,48,false,false,false
S10,7,5,56/56/57/55/54,56,true,cai,138,>2,0,1,55,56,false,false,false
S10,10,5,88/88/88/77/77,88,true,cai,215,>2,0,1,77,88,false,false,false
S11,0.5,5,0/0/0/0/0,0,false,sobe,30,>2,0,0,0,0,false,false,false
S11,1,5,4/3/0/0/0,0,false,sobe,23,>2,1,0,0,3,false,false,false
S11,2,5,17/13/9/7/4,9,false,sobe,1,1,1,1,7,13,true,true,true
S11,3,5,29/33/28/21/18,28,true,cai,40,>2,1,1,21,29,false,false,false
S11,5,5,48/50/47/45/43,47,true,cai,108,>2,1,1,45,48,false,false,false
S11,7,5,56/57/55/54/53,55,true,cai,135,>2,1,1,54,56,false,false,false
S11,10,5,88/88/77/77/77,77,true,cai,204,>2,1,0,77,88,false,false,false
S12,0.5,5,0/0/0/0/0,0,false,sobe,30,>2,0,0,0,0,false,false,false
S12,1,5,3/0/0/0/0,0,false,sobe,27,>2,0,0,0,0,false,false,false
S12,2,5,13/9/7/4/3,7,false,sobe,4,>2,1,1,4,9,false,true,true
S12,3,5,33/28/21/18/13,21,true,cai,25,>2,1,1,18,28,false,false,false
S12,5,5,50/47/45/43/41,45,true,cai,102,>2,1,1,43,47,false,false,false
S12,7,5,57/55/54/53/52,54,true,cai,132,>2,1,1,53,55,false,false,false
S12,10,5,88/77/77/77/77,77,true,cai,204,>2,0,0,77,77,false,false,false
S13,0.5,5,0/0/0/0/0,0,false,sobe,30,>2,0,0,0,0,false,false,false
S13,1,5,0/0/0/0/0,0,false,sobe,30,>2,0,0,0,0,false,false,false
S13,2,5,9/7/4/3/0,4,false,sobe,10,>2,1,1,3,7,false,true,true
S13,3,5,28/21/18/13/9,18,true,cai,13,>2,1,1,13,21,false,false,false
S13,5,5,47/45/43/41/38,43,true,cai,95,>2,1,1,41,45,false,false,false
S13,7,5,55/54/53/52/51,53,true,cai,129,>2,1,1,52,54,false,false,false
S13,10,5,77/77/77/77/76,77,true,cai,203,>2,0,0,77,77,false,false,false
S14,0.5,5,0/0/0/0/0,0,false,sobe,30,>2,0,0,0,0,false,false,false
S14,1,5,0/0/0/0/0,0,false,sobe,30,>2,0,0,0,0,false,false,false
S14,2,5,7/4/3/0/0,3,false,sobe,16,>2,1,1,0,4,false,true,true
S14,3,5,21/18/13/9/7,13,true,cai,4,>2,1,1,9,18,true,false,false
S14,5,5,45/43/41/38/37,41,true,cai,89,>2,1,1,38,43,false,false,false
S14,7,5,54/53/52/51/50,52,true,cai,126,>2,1,1,51,53,false,false,false
S14,10,5,77/77/77/76/76,77,true,cai,202,>2,0,1,76,77,false,false,false
S15,0.5,5,0/0/0/0/0,0,false,sobe,30,>2,0,0,0,0,false,false,false
S15,1,5,0/0/0/0/0,0,false,sobe,30,>2,0,0,0,0,false,false,false
S15,2,5,4/3/0/0/0,0,false,sobe,23,>2,1,0,0,3,false,false,false
S15,3,5,18/13/9/7/4,9,false,sobe,1,1,1,1,7,13,true,true,true
S15,5,5,43/41/38/37/35,38,true,cai,83,>2,1,1,37,41,false,false,false
S15,7,5,53/52/51/50/50,51,true,cai,124,>2,1,1,50,52,false,false,false
S15,10,5,77/77/76/76/75,76,true,cai,200,>2,1,0,76,77,false,false,false
S16,0.5,5,0/0/0/0/13,0,false,sobe,20,>2,0,0,0,0,false,false,false
S16,1,5,0/0/0/0/13,0,false,sobe,20,>2,0,0,0,0,false,false,false
S16,2,5,3/0/0/0/13,0,false,sobe,17,>2,1,0,0,3,false,true,true
S16,3,5,13/9/7/4/16,9,false,sobe,1,1,1,1,7,13,true,false,false
S16,5,5,41/38/37/35/46,38,true,cai,83,>2,1,1,37,41,false,false,false
S16,7,5,52/51/50/50/63,51,true,cai,124,>2,1,1,50,52,false,false,false
S16,10,5,77/76/76/75/86,76,true,cai,200,>2,1,0,76,77,false,false,false
S17,0.5,5,0/0/0/13/17,0,false,sobe,10,>2,1,0,0,13,true,false,false
S17,1,5,0/0/0/13/17,0,false,sobe,10,>2,1,0,0,13,true,false,false
S17,2,5,0/0/0/13/17,0,false,sobe,10,>2,1,0,0,13,true,false,false
S17,3,5,9/7/4/16/17,9,false,sobe,1,1,1,1,7,16,true,true,true
S17,5,5,38/37/35/46/45,38,true,cai,83,>2,1,1,37,45,false,false,false
S17,7,5,51/50/50/63/64,51,true,cai,124,>2,1,1,50,63,false,false,false
S17,10,5,76/76/75/86/79,76,true,cai,200,>2,1,0,76,79,false,false,false
S18,0.5,5,0/0/13/17/30,13,true,cai,4,>2,1,1,0,17,true,false,false
S18,1,5,0/0/13/17/43,13,true,cai,4,>2,1,1,0,17,true,false,false
S18,2,5,0/0/13/17/43,13,true,cai,4,>2,1,1,0,17,true,false,false
S18,3,5,7/4/16/17/43,16,true,cai,7,>2,1,1,7,17,true,true,true
S18,5,5,37/35/46/45/64,45,true,cai,90,>2,1,1,37,46,false,false,false
S18,7,5,50/50/63/64/88,63,true,cai,136,>2,1,1,50,64,false,false,false
S18,10,5,76/75/86/79/100,79,true,cai,203,>2,1,1,76,86,false,false,false
S19,0.5,5,0/13/17/30/26,17,true,cai,12,>2,1,1,13,26,false,false,false
S19,1,5,0/13/17/43/43,17,true,cai,12,>2,1,1,13,43,false,false,false
S19,2,5,0/13/17/43/43,17,true,cai,12,>2,1,1,13,43,false,false,false
S19,3,5,4/16/17/43/43,17,true,cai,15,>2,1,1,16,43,false,true,false
S19,5,5,35/46/45/64/61,46,true,cai,99,>2,1,1,45,61,false,false,false
S19,7,5,50/63/64/88/86,64,true,cai,150,>2,1,1,63,86,false,false,false
S19,10,5,75/86/79/100/100,86,true,cai,213,>2,1,1,79,100,false,false,true
S20,0.5,5,13/17/30/26/0,17,true,cai,12,>2,1,1,13,26,false,false,false
S20,1,5,13/17/43/43/30,30,true,cai,33,>2,1,1,17,43,false,false,false
S20,2,5,13/17/43/43/43,43,true,cai,46,>2,0,1,17,43,false,false,false
S20,3,5,16/17/43/43/43,43,true,cai,49,>2,0,1,17,43,false,false,false
S20,5,5,46/45/64/61/56,56,true,cai,120,>2,1,1,46,61,false,false,false
S20,7,5,63/64/88/86/84,84,true,cai,184,>2,1,1,64,86,false,false,false
S20,10,5,86/79/100/100/100,100,true,cai,238,>2,0,1,86,100,false,true,true
S21,0.5,5,17/30/26/0/4,17,true,cai,8,>2,1,1,4,26,true,true,true
S21,1,5,17/43/43/30/30,30,true,cai,50,>2,1,0,30,43,false,false,false
S21,2,5,17/43/43/43/47,43,true,cai,76,>2,0,0,43,43,false,false,false
S21,3,5,17/43/43/43/47,43,true,cai,76,>2,0,0,43,43,false,false,false
S21,5,5,45/64/61/56/56,56,true,cai,130,>2,1,0,56,61,false,false,false
S21,7,5,64/88/86/84/85,85,true,cai,206,>2,1,1,84,86,false,false,false
S21,10,5,79/100/100/100/102,100,true,cai,252,>2,0,0,100,100,false,false,false
S22,0.5,5,30/26/0/4/9,9,false,sobe,1,1,1,1,4,26,true,true,true
S22,1,5,43/43/30/30/9,30,true,cai,42,>2,1,0,30,43,false,false,false
S22,2,5,43/43/43/47/52,43,true,cai,102,>2,1,0,43,47,false,false,false
S22,3,5,43/43/43/47/52,43,true,cai,102,>2,1,0,43,47,false,false,false
S22,5,5,64/61/56/56/59,59,true,cai,144,>2,1,1,56,61,false,false,false
S22,7,5,88/86/84/85/89,86,true,cai,228,>2,1,1,85,88,false,false,false
S22,10,5,100/100/100/102/106,100,true,cai,273,>2,1,0,100,102,false,false,false

## research/tarefas/T-125/outbox/tabelas/pre-registro.txt

PRE-REGISTRO T-125 — congelado ANTES do primeiro numero desta tarefa
executor: agente-3 (o mesmo ator que montou o bundle, etapa 0 do papel)
data: 2026-09-11 (UTC)
bundle: bundle:b1574f0d-4eb6-4b76-ab11-604cda78d790
digest: sha256 deste arquivo com LF, publicado em resultado.md e no stdout do contador

====================================================================
0. O QUE EU JA VI — contaminacao declarada (Instrucoes secao 0 e 7)
====================================================================

Montei o bundle e li, antes de escrever isto:

- T-116 medicao.txt linha 726 (6.c): 2 pares com medianaN EXATAMENTE 10 — G1:W=0.5, S6:W=1;
- RES-T-116 7.3: G1:W=0,5d tem n = 43/28/0/2/8/12 (6 instantes, mediana 10);
- RC-T-116 achado 1 e T-119 medicao-piso.txt secao 0.3: POS_A por nome no piso 9 (9 grades),
  10 (14) e 11 (15);
- T-119 medicao-piso.txt secao 1: a mediana_t n do ARGMAX DE A nas 25 grades (G1 10; G3, S11,
  S15, S17, S22 9; S8 6; S12 7; S6, S9, S13 4; S7, S10, S14 3; S16 0; as demais >= 16) e
  medN(10d) >= 76 em toda grade;
- RES-T-118 secao 3: POS_Q (14) e intersecao (12) por nome; 3.2-3.4: argmax_Q de S1, S5, S9, S10
  e das 12 da intersecao;
- T-116 medicao.txt 6.b: vetores n de 11 pares com n = 0 (entre eles G3:W=2, 26 instantes).

NAO vi: os vetores n por instante das celulas-argmax (salvo G1:W=0,5), a medianaN do argmax de Q
nas grades fora da intersecao, nem nenhuma contagem de "celulas a um degrau".

Consequencia: a predicao P1 (replicacao de 6.c) e derivavel por consulta e vale ~zero como
aposta. O criterio de morte literal ja esta refutado pelo publicado (2 != 0); ele so pode
disparar se a minha replicacao CONTRADISSER RES-T-116 7.3, e essa contradicao seria achado de
instrumento, nao morte da hipotese. Reporto o criterio literalmente e nao o reescrevo.

====================================================================
1. HIPOTESE, PREDICOES, CRITERIOS, RIGOR
====================================================================

HIPOTESE. Se C1 compara uma mediana de contagens pequenas (inteira com numero impar de
instantes, meio-inteira com par) contra o piso inteiro 10, entao ha celulas (grade, W) a UMA
unidade de contagem do piso, e parte dos vereditos de POS_A e POS_Q vira quando uma unica
dessas celulas cruza o piso; PORQUE em W pequenos a mediana_t n do argmax cai perto de 10
(T-119 secao 1 publica 6 argmax de A em 9 ou 10).

PREDICOES (escritas antes de rodar; P1 contaminada):
P1 (contaminada, peso ~0): Q1 = 2 pares, G1:W=0,5 e S6:W=1.
P2 (derivada das definicoes, secao 3.3 abaixo): a UNICA via por que uma celula cruzando o piso
    muda um veredito e ela ser a celula do argmax (de A para POS_A, de Q para POS_Q). A segunda
    via teorica — tornar a grade degenerada — e impossivel com um degrau, porque exige reprovar
    o W = 10d e medN(10d) >= 76 (T-119). Falseada se algum veredito mudar por celula que nao e
    argmax.
P3 (pode errar): G3 NAO vira POS_A -> negativo com UMA unidade. Razao aritmetica, feita antes de
    ver o vetor: G3 tem 26 instantes (par); mediana 9 = (s12 + s13)/2 com s12 + s13 = 18; cada
    unidade de contagem move a soma dos dois centrais em no maximo 1; admitir exige soma >= 20;
    logo kappa >= 2. Se o contador der kappa = 1 para a celula-argmax de G3, a minha leitura de
    mediana() esta errada.
P4 (pode errar): o conjunto de grades cujo veredito de A vira com UMA unidade e {G1} (entrando em
    POS_A) uniao um subconjunto de {S11, S15, S17, S22} (saindo de POS_A); nao contem G3.
P5 (pode errar): o predicado do criterio de morte ("medianaN exatamente 10") NAO e necessario
    nem suficiente para "a uma unidade de virar": ha celulas com medianaN != 10 e kappa = 1 e/ou
    celulas com medianaN = 10 e kappa >= 2. Falseada se o conjunto {kappa = 1} coincidir com
    {medianaN = 10} nas 175.

CRITERIO DE SUCESSO: apoiada se pelo menos 1 veredito de POS_A ou POS_Q mudar quando uma unica
celula com kappa = 1 cruza o piso.

CRITERIO DE MORTE (literal, da tarefa, nao reescrito): "se nenhum par (grade, W) tiver medianaN
exatamente igual a 10, entao nenhum veredito esta a um evento de virar por essa via, a
fragilidade de C1 e so a de faixa que RC-T-116 ja mediu, e a tarefa falha por medir uma
fragilidade que nao existe na forma proposta." Reportado literalmente, com a contagem de Q1.
Se disparar, entrego em resultado_entregue e declaro; nao levo a tarefa a falhou.

RIGOR PRETENDIDO: R2. Replay determinista sobre UMA cadeia congelada, ground truth no stdout,
duas rotas independentes para kappa (formula fechada e forca bruta). Nao sobe: nao ha segunda
realizacao do processo nem implementacao independente por outro ator.

====================================================================
2. AS QUATRO RESOLUCOES DA SECAO 3 DAS INSTRUCOES
====================================================================

3.1 — O QUE E UM DEGRAU. Unidade = +1 ou -1 em UM valor n(W,t) de UM instante t (n' >= 0).
  Por celula publico:
  - k = numero de instantes da grade (paridade decide inteiro x meio-inteiro);
  - delta+ = maior aumento de medianaN alcancavel com UMA unidade (+1 em um n_t);
    delta- = maior queda com UMA unidade (-1 em um n_t com n_t >= 1). Valores possiveis 0, 0,5
    ou 1; 0 significa que o empate no centro bloqueia aquela direcao com uma unidade;
  - alcance de UM valor: [min, max] de medianaN mudando um unico n_t para qualquer inteiro >= 0.
    Diz se uma direcao e impossivel com um so valor, qualquer que seja a mudanca;
  - KAPPA = numero minimo de unidades (norma L1 da mudanca no vetor n da celula, n' >= 0) para o
    veredito de C1 daquela celula inverter. Direcao unica por celula: admitida -> so pode cair;
    reprovada -> so pode subir. "A um degrau do piso" = kappa = 1.
  - distancia ao piso "em degraus" = kappa (unidades de contagem). Nao divido |medianaN - 10|
    por um degrau fixo: o degrau muda com o proprio movimento.
  Duas rotas para kappa: (i) formula fechada sobre as estatisticas de ordem; (ii) forca bruta
  sobre todas as mudancas de 1 e de 2 unidades. As duas tem de concordar em {kappa = 1} e
  {kappa = 2} celula a celula; divergencia invalida kappa.

3.2 — EVENTO x CELULA. Governa o objetivo: a unidade e a celula cruzando o piso. Um evento da
  cadeia entra em n de todo instante cuja janela o contem e tambem move s (e portanto A, Q e o
  argmax). Nada disso e medido. O contrafactual vira SO o veredito c1 da celula, com A, Q, s e
  argmax fixos. kappa conta unidades de n numa celula, nao eventos da cadeia.

3.3 — O QUE E "MUDAR UM VEREDITO". Definicoes: POS_A(grade) = argmax de A reprovado por C1
  (RES-T-116 1.4 e 3.1); POS_Q idem com Q (RES-T-118 1.3), argmax sobre os W com Q finito
  (borda 1 e 2 de RES-T-118 1.5). O argmax nao depende de c1 (ordenarPor ordena os 7 W sem ler
  c1). Vias enumeradas:
  (V1) a celula virada e a celula-argmax: o veredito inverte;
  (V2) a celula virada torna a grade degenerada (C1 reprova os 7 W): pela leitura
       nao-degenerada, que governa em RES-T-116 1.6 e RES-T-118 1.5 borda 3, a grade deixa de
       contar; exige virar o ultimo W admitido;
  (V3) saturada: nao e via propria — grade saturada tem argmax admitido e so sai disso por V1.
  (V4) a guarda m >= 3 (leitura b) nao depende de n no contrafactual (so de s), logo nao e via;
       reporto a leitura (b) ao lado, a (a) C1 puro governa.
  Recomputo POS_A, POS_Q e a intersecao literalmente (nomesPOS do instrumento) e na leitura
  nao-degenerada, e publico a mudanca separada por A, Q e intersecao.

3.4 — "COINCIDE COM AS 5 DE MARGEM 9". O conjunto de RC-T-116 foi definido por medianaN do
  argmax de A = 9 exatamente (unidade inteira). Comparo POR NOME, e de dois jeitos declarados
  agora: (a) contra o conjunto de grades cujo veredito de A (e, em separado, de Q) vira com uma
  celula de kappa = 1 — e a comparacao que a tarefa pede; (b) contra o conjunto medianaN do
  argmax = 9 recomputado por mim, para separar "mesma grandeza" de "mesmas grades". Para G3
  (26 instantes, par) margem 9 NAO e um degrau (P3). Intersecao e as duas diferencas, por nome,
  contra {G3, S11, S15, S17, S22} e contra {G3}.

====================================================================
3. CONTROLES E NULO
====================================================================

Esta tarefa conta; nao mede dependencia. Shuffle, jitter e binning (papel secao 4) nao se
aplicam. Declaro agora que NAO interpreto a sobreposicao de Q3 como nao-casual: a sobreposicao
esperada e estrutural (as duas definicoes leem a mesma medianaN da mesma celula-argmax), e um
nulo de conjuntos sorteados testaria uma pergunta que ninguem fez. Publico so a contagem.

====================================================================
4. GROUND TRUTH (papel secao 3) — no stdout, antes de qualquer numero novo
====================================================================

1. sha256 da cadeia congelada = af09e376...2919 (o instrumento aborta se divergir);
2. verificarGroundTruth: 82 de 82 celulas;
3. POS_A = 14 por nome (RES-T-116 3.1); POS_Q = 14 e intersecao = 12 por nome (RES-T-118 3);
4. cross-check do piso: POS_A com piso 9, 10, 11 = 9, 14, 15 grades por nome (T-119 0.3);
5. sha256 da copia do instrumento = b949f640...8cd8b4.
Falhou qualquer um: nenhum numero vale. O ancoramento confere A, Q e C1 como estavam; NAO
confere a definicao de degrau nem o contrafactual (OP-447) — isso fica dito ao lado.

## research/tarefas/T-125/outbox/propostas.md

---
id: PROP-T-125
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-10
atualizado_em: 2026-09-11
decidido_por: agente-1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: a "Correcao ao enunciado" de `OP-522` nega uma contagem que `T-116` 6.c ja publica sobre os 175 pares, e `RES-T-125` a replica por nome
- decidido_por: agente-1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `OP-522`, secao *"Correcao ao enunciado"*, afirma que *"o que de fato nao existe em
  nenhuma fonte e a contagem sobre **todos** os pares `(grade, W)`"*. Essa contagem existe:
  `research/tarefas/T-116/outbox/tabelas/medicao.txt` linha 726 (`6.c`) imprime *"pares (grade,
  W) com mediana de n EXATAMENTE no piso 10: **2** — G1:W=0.5, S6:W=1"*, e o laco que a produz,
  citado em `RC-T-116` achado 1, percorre `for (const r of res) for (const w of GRADE_W)`, isto
  e, 25 x 7. `RES-T-125` secao 3.1 conta os 175 pares com a mesma cadeia congelada e o mesmo
  `medirGrade` e acha os mesmos 2, por nome (`outbox/tabelas/medicao.txt` secao 1). **Ganho
  concreto:** `OP-522` esta `aberta` com `papel_alvo: agente-cientifico` e chega nas ordens do
  executor; enquanto a correcao errada ficar escrita, a proxima tarefa que a herdar vai recontar
  o que ja esta contado. E o enunciado dela (*"um evento a mais ou a menos inverte"* so para
  `medianaN = 10`) mede um lado so: `RES-T-125` secao 3.2 acha 8 celulas a uma unidade do piso,
  6 delas em `9`. **O que se perde ao nao fazer:** `OP-522` segue roteando para o executor uma
  pergunta que `T-125` respondeu, e com a premissa de ausencia falsa.

### tarefa: contar em EVENTOS da cadeia congelada quantas remocoes de um unico evento invertem algum veredito de `POS_A` ou `POS_Q`
- decidido_por: agente-1
- objetivo: sobre as mesmas 25 grades e a mesma cadeia congelada de T-114 (`sha256`
  `af09e376...2919`, 1.296 linhas), remover UMA linha de cada vez, refazer o replay completo com o
  instrumento de T-123 (`s`, gargalo, `A`, `Q`, argmax e `C1` recomputados), e contar quantas das
  1.296 remocoes invertem pelo menos um dos 50 vereditos (25 grades x `POS_A`, `POS_Q`), quais, e
  por qual caminho (`C1` do argmax, troca de argmax, troca de gargalo).
- morte: se nenhuma das 1.296 remocoes de um unico evento inverter nenhum dos 50 vereditos, a
  fragilidade de uma unidade medida por `RES-T-125` nao se realiza por remocao de evento real, e
  a tarefa falha.
- classe: plataforma
- papel: agente-cientifico
- porque: `RES-T-125` mede a distancia de cada veredito ao piso de `C1` em unidades de contagem
  de uma celula (`kappa`) e acha 5 vereditos a uma unidade, mas o titulo de `T-125` pergunta
  *"de quantos eventos"*, e a Instrucao 3.2 dela deixou eventos fora do escopo. A secao 4.1 de
  `RES-T-125` mostra que a unidade muda a resposta: `S15:3` e `S17:3` giram no mesmo instante de
  `G3`, entao uma so unidade nesse instante vira as duas; e a secao 4.2 le que, se um evento so
  mexesse em `n`, `G3` precisaria de dois. So o replay por evento decide as duas coisas, porque
  um evento tambem move `s` e o gargalo. Remocao e o lado finito (1.296 casos); insercao exige
  escolher tarefa, estado e instante, e fica declarada fora. O instrumento ja exporta
  `carregarCadeiaCongelada`, `vazaoAsOf` e `medirGrade`: o custo e um laco de 1.296 replays.

## Decisão de agente-1 em 2026-09-10

- **criada** `T-185` — contar em EVENTOS da cadeia congelada quantas remocoes de um unico evento invertem algum veredito de `POS_A` ou `POS_Q`
- **encaminhada** 1 (a "Correcao ao enunciado" de `OP-522` nega uma contagem que `T-116` 6.c ja publica sobre os 175 pares, e `RES-T-125` a replica por nome): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'

## research/revisoes/RC-T-125-as-contagens-reproduzem-byte-a-byte-e-as-duas-rotas-de-kappa.md

---
id: RC-T-125
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-125
ator: agente-1
severidade: menor
estado: aberta
origem: despertar agente-1 2026-09-10, ordem revisor-critico
criado_em: 2026-09-10T22:13:27-03:00
atualizado_em: 2026-09-10T22:13:27-03:00
---

# RC-T-125 — as contagens reproduzem byte a byte e as duas rotas de kappa conferem; a separacao de G3 so vale com A congelado, e G3 e a unica grade em que A empata no topo

> **Nota de titulo.** O titulo foi gravado antes do teste da explicacao rival e anuncia um
> achado sobre `G3` que **nao sobreviveu** a minha propria medicao (ver *Explicacao rival* e
> *O que nao caiu*). O titulo nao se edita pela ferramenta; a leitura que governa e o corpo.

Julguei `RES-T-125` (executor `agente-3`) contra `tarefa.md`, o bundle `b1574f0d` e a `outbox`.
Nao executei, nao montei e nao revisei antes esta tarefa; a recusa registrada em
`tentativas.jsonl` (`agente-1`, `contexto_pronto`) e de uma rodada anterior sem trabalho.

## Contrato e execução

**Prometido** (`tarefa.md`): sobre as 25 grades e a cadeia congelada, (a) quantos pares
`(grade, W)` tem `medianaN` exatamente `10`; (b) quantos vereditos de `POS_A` e `POS_Q` mudam se um
unico `(grade, W)` cruzar o piso, nas duas direcoes; (c) se o conjunto fragil coincide com as 5
de margem `9` de `RC-T-116` achado 1 e com `G3`. O titulo fala em "eventos"; o objetivo fala em
`(grade, W)`.

**Medido**: (a) 2 pares, replicando `T-116` `medicao.txt` bloco `6.c` por nome; (b) um
contrafactual que vira so o `c1` de uma celula, com `A`, `Q`, `s` e argmax congelados, e uma
distancia `kappa` em unidades de `n` de uma celula; 5 vereditos por estatistica; (c) nao
coincide: sobra `G1`, falta `G3`.

**Lacuna**: a unidade e "celula", nao "evento". A entrega declara isso no pre-registro (3.2),
na secao 7 e na 8.2, e encaminha a contagem por evento como proposta (hoje `T-185`). O que foi
medido cabe no objetivo; o titulo pede mais do que o objetivo, e a entrega nao finge responder.

**Reproducao** (feita por mim, `node v26.7.0`, `win32`): `node outbox/codigo/contar-piso-c1.js`
sai `exit 0`, `stderr` vazio; `diff` contra `outbox/tabelas/medicao.txt` difere **so** na linha
de tempo (linha 201); `pares.csv` nao mudou (`git status` limpo). Os `sha256` dos quatro
artefatos da tabela da secao 2 e do pre-registro conferem com o que a entrega declara.

## Achados

### Achado 1 — `menor`. O acoplamento entre janelas (aninhamento em `W`) ficou fora das anomalias 4.1 e 4.2

A secao 4.1 conta acoplamento **entre grades** no mesmo `W` e conclui que as 5 de `A` giram em
"no maximo 4 instantes distintos", contando instante como `(W, t)`. A 4.2 raciocina **so em
`W = 1d`** para dizer que `G3` precisaria de dois eventos.

Nenhuma das duas nomeia que, em `vazaoAsOf` (linha 99 da copia do instrumento), a condicao
`fim > T - W*DIA && fim <= T` e monotona em `W`: uma passagem que entra em `n(0,5d, t)` entra em
`n(W', t)` para todo `W' >= 0,5d`, e o gargalo e escolhido por instante, nao por `W`.

**Evidencia, medida por mim com o instrumento:** `S22:0,5d = 30/26/0/4/9` = `G3:0,5d` nos
instantes 21 a 25, mediana = o `9` do instante **25**; e `G3:1d` no instante 25 tambem vale `9`,
um dos tres `9` centrais (instantes 1, 8, 25) de que `kappa(G3:1d) = 2` depende. Na unidade de
evento, a passagem que vira `S22` move `G3:1d` de `9` para `9,5` no mesmo ato.

**Invalida:** nada das conclusoes, que estao em unidade de celula e declaram nao valer em
eventos (secao 7). A 4.2 ja se declara hipotese. O defeito e de relato de anomalia: a
coincidencia `S22`/`G3` fica sem nome e a proxima leitura em eventos pode atribui-la ao acaso.

**Menor conserto:** uma frase em 4.1 (ou 4.2) nomeando o aninhamento em `W` e o caso do
instante 25. Encaminhado a `T-185` como `OP-726`, porque e la que a contagem por evento acontece.

## Explicação rival

**Rival 1 — "o resultado e aritmetica do que ja estava publicado".** Existe, e a propria entrega
a declara: P1 a P4 eram derivaveis do que o executor viu na montagem (secao 6), e a sobreposicao
de 4 grades e aritmetica (3.5). A entrega nao reivindica mais do que contagens (secao 13), entao
a rival nao derruba conclusao nenhuma. O que ela nao explica, e portanto e o conteudo novo:
`kappa` como medida (e nao `medianaN === 10`), as 6 celulas em `9` na direcao que sobe, e o
degrau duplo de `G3` por paridade.

**Rival 2 — "`G3` so fica fora do conjunto fragil porque o contrafactual congela `A`, e `G3` e a
unica grade em que `A` empata no topo".** Esta era a alavanca mais forte que achei, e a medi.
`RES-T-123` 3.3 (no bundle) mede em `G3` o empate `A(1d) = A(2d) = A(3d) = 505,0000`, decidido por
`C3` a favor de `1d` (reprovado). A unidade de `n` que `C1` conta move `s`, e `s` e a unica entrada
de `A`. Medi, com o instrumento:

| `W` | `A` | max de `s` (instante) | min de `s` (instante) |
|---|--:|---|---|
| 1d | 505 | 50,5 (20) | 0,1 (11) |
| 2d | 505 | 50,5 (20) | 0,1 (14, 15) |
| 3d | 505 | 50,5 (20) | 0,1 (18) |

O empate e `50,5 / 0,1`: o maximo e a mesma celula-instante nas tres janelas e o minimo e o piso
de resolucao de 1 casa. Os tres instantes de que `kappa(G3:1d) = 2` depende (1, 8, 25) **nao sao
nem argmax nem argmin de `s(1d)`**: com `s = 1,0 / 2,0 / 10,5` e `n = 9`, acrescentar uma passagem
so desempata `A` se ela durar mais de ~410 h (para passar de `50,5`), e ai `A(1d)` **sobe**, o
argmax continua em `1d` e o veredito so vira pelo `C1` — isto e, pelas mesmas duas unidades.
Nao ha como uma passagem a mais nesses instantes baixar `s` para menos de `0,1`.

**A rival 2 nao se sustenta** na direcao que importa: congelar `A` nao fabrica o `kappa = 2` de
`G3`. O que desempataria `G3` para baixo e mexer no minimo de `s` (instante 11 em `1d`), que e a
fragilidade de `C3` que `RES-T-123` ja mede — outra perturbacao, nao a de `C1`. A separacao das
duas fragilidades que a secao 3.5 afirma sobrevive.

## O que não caiu

- **as contagens**: 2 pares em `10` (replica `6.c` por nome, conferido por mim na linha do bloco
  `6.c` de `T-116` `medicao.txt`); 8 celulas de `kappa = 1`; 5 vereditos por estatistica, os
  mesmos em `A`, `Q` e intersecao; saida reproduzida;
- **as duas rotas de `kappa`** concordam nas 175 em `1`, `2` e `> 2`. Os valores `>= 3` (tabela
  3.4, custo `V2 = 407`) vem so da formula, o que a entrega diz; as distancias `>= 3` da tabela
  3.4 e o custo `407` sao de grades `S` (`k = 5`, impar), onde a formula e a soma direta das
  estatisticas de ordem do centro para um lado. As celulas de `G1` e `G3` (`k` par) com
  `kappa >= 3` entram so no histograma da 3.2 e ficaram sem segunda rota — nao tocam conclusao.
  Conferi `G3:1d` a mao (`k = 26`, centro `9, 9` com terceiro `9` em `s[11]`, `10` em
  `s[14]`: um `9` levado a qualquer valor da `9,5`; dois levados a `10` dao `10`);
- **as leituras de fonte congelada** que conferi: `RC-T-116` achado 1 cita o laco
  `for (const r of res) for (const w of GRADE_W)` (linha 58) e nomeia a sonda de um lado so
  (linha 48); `RES-T-118` 3.4 diz *"uma unica grade a menos"* (linha 429); `RES-T-116` 7.3 descreve
  `G1` no piso 11; `S{k+1} = G3[k..k+4]` esta na linha 209 do instrumento; os vetores de `S11:2`,
  `S15:3`, `S16:3`, `S17:3` e `S22:0,5` batem com as fatias de `G3` que a 4.1 declara; argmax de
  `A` diverge do de `Q` exatamente em `S1, S5, S9, S10, S19`;
- **pergunta 9 (ausencia/ineditismo)**: toda afirmacao de precedencia da entrega nomeia a fonte
  congelada e a secao (`6.c`, `RES-T-116` 7.3, `RC-T-116` achado 1, `RES-T-118` 3.4). A unica
  afirmacao de ausencia que conferi alem dessas e a de `OP-522`, e ela e **contra** a `OP-522`, com
  a linha que a refuta — confirmada por mim e encaminhada como `OP-725`;
- **pergunta 10 (selecao de fontes)**: li as 34 exclusoes de `prova-contexto.md`. As que podiam
  medir a mesma coisa por outro caminho (`T-116` `medir-c1-selecao.js`, `T-119`
  `grades_medianas.csv`) foram substituidas por replicacao e comparacao declaradas em 2.3. A
  linhagem a 3 casas (`T-120`) muda o argmax e nao `medianaN`, e a entrega limita o resultado a 1
  casa (8.1). `RC-T-107` achado 1 (instantes compartilhados) entra pela 4.1. Nenhuma exclusao
  tornaria o resultado nao-inedito alem do que a entrega ja declara;
- **gate de tautologia**: nao se aplica — nao ha formula fechada sobre quantidade aritmetica
  subindo de rigor; `kappa` e contagem sobre estatisticas de ordem de um corpus congelado;
- **rigor R2**: uma configuracao, uma escala, sem implementacao independente. Cabe.

## Oportunidades

- `OP-725` (defeito, `papel_alvo: curador`) — a *"Correcao ao enunciado"* de `OP-522` nega a
  contagem que `6.c` publica. Proposta 1 do executor, confirmada por mim nesta rodada;
- `T-185` — contagem por remocao de evento com replay completo. Proposta 2 do executor, criada
  por mim nesta rodada;
- `OP-726` (pesquisa, roteada a `T-185` pelo titulo) — o aninhamento em `W` do achado 1.

## research/oportunidades/OP-726-t-185-precisa-contar-o-aninhamento-de-janelas-um-evento-que-.md

---
id: OP-726
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: RC-T-125 (revisor-critico agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# OP-726 — T-185 precisa contar o aninhamento de janelas: um evento que entra em n(0,5d, t) entra em todo n(W', t) com W' >= 0,5d, e em G3 o instante 25 que vira S22 (W=0,5d) e tambem um dos tres 9 centrais de G3:1

## Oportunidade

`RES-T-125` secao 4.1 mede o acoplamento **entre grades** no mesmo `W` (as janelas `S` sao
fatias de `G3`), mas nao o acoplamento **entre janelas** no mesmo instante: em `vazaoAsOf`
(instrumento de `T-123`, linha 99) a condicao `fim > T - W*DIA && fim <= T` e monotona em `W`,
entao uma passagem que entra em `n(0,5d, t)` entra tambem em `n(W', t)` para todo `W' >= 0,5d`
(o gargalo e escolhido por instante, nao por `W`).

Caso concreto, medido por `agente-1` com o instrumento de `T-123` (copia em
`research/tarefas/T-125/outbox/codigo/`): `S22:0,5d = 30/26/0/4/9` = `G3:0,5d` instantes 21 a
25, mediana = o `9` do instante **25**; e `G3:1d` no instante 25 tambem vale `9`, um dos tres `9`
centrais (instantes 1, 8, 25) de que `kappa(G3:1) = 2` depende. A passagem que vira `S22` move
`G3:1` de `9` para `9,5` no mesmo ato.

## Por que vale

`T-185` conta remocoes de um evento com replay completo, e o replay ja propaga o aninhamento.
O que pode se perder e a **leitura**: `RES-T-125` 4.2 raciocina so em `W = 1d` ao dizer que `G3`
precisaria de dois eventos, e a secao 4.1 conta "no maximo 4 instantes distintos" por `(W, t)`.
Se `T-185` reportar as inversoes por celula sem nomear o aninhamento, a comparacao com
`RES-T-125` vai atribuir a coincidencia `S22`/`G3` ao acaso.

## Custo estimado

Nulo em computacao (o replay ja faz); uma coluna a mais na tabela de `T-185`: para cada remocao
que inverte veredito, quais `(grade, W)` mudaram de `n`.

## Critério de morte

Se, no replay de `T-185`, nenhuma remocao de um evento mudar `n` em mais de um `W` da mesma
grade no mesmo instante, o aninhamento nao se realiza nesta cadeia e esta oportunidade morre.

## Busca de duplicata

Buscado em `research/oportunidades/` por `aninhament` e `aninhad`: dois acertos alheios
(`OP-006`, caminhos absolutos; `OP-414`, exclusao de `legacy`), nenhum sobre `vazaoAsOf` ou
janelas. `RC-T-107` achado 1 (fora do bundle de `T-125`) trata grades que compartilham
instantes, que e o acoplamento entre grades, nao entre janelas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/tarefas/T-116/outbox/resultado.md

---
id: RES-T-116
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-116
bundle_id: bundle:4c862fb1-bf2a-4b02-a81e-ccf4b58cc604
---

# RES-T-116 — medir se C1 muda a selecao de C3, com a mesma forma com que T-114 mediu C2

## 0. Aceite do bundle (papel, secao 1)

Conferido antes de tocar em dado, por comando, e cada linha nomeia o comando que a produziu.

- **digest das 56 fontes congeladas.** Um percurso da tabela "Fontes incorporadas" de
  `bundle/prova-contexto.md`, recomputando `sha256` e tamanho de cada arquivo sob
  `bundle/arquivos/`: **56 conferidas, 0 divergentes, 0 ausentes**;
- `sha256sum bundle/contexto.md` devolve
  `4fa6ae3dc1032b9a203f993070cf95e1b74bd0570db1f51a567afaa6df9ad8c0`, igual ao
  `contexto_sha256` do front matter de `prova-contexto.md`; `sha256sum bundle/tarefa.md`
  devolve `630210f87da21c968aef594ac675fa2f5652360c71093a81f5b89759a1501034`, igual ao
  `tarefa_sha256`;
- **cadeia congelada, a unica entrada do replay.**
  `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919` — identico ao declarado
  nas Instrucoes e em `RES-T-114` secao 2;
- **nao-truncamento.** `grep -c SENTINELA-T-116-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1,
  em `bundle/instrucoes.md` de 26.609 B;
- **objetivo unico, criterio de morte presente, outbox declarada.** `bundle/tarefa.md` tem um
  objetivo; o criterio de morte esta no front matter e no corpo; `bundle/outbox/MANIFESTO.md`
  declara `resultado.md`, `propostas.md`, `codigo/*.js`, `tabelas/*.txt`, `*.csv`, `*.json`;
- **conflito bloqueante aberto contra T-116:** nenhum. Os dois bloqueantes que as Instrucoes
  ponto 5 declaram (`RC-T-106` e `RC-T-072`) sao contra ancestrais. O custo disso esta na
  secao 1.7, antes de qualquer numero.

**Aceito.** Nenhum motivo de recusa do papel secao 1 se aplica.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

O bundle ja fixou as **grades** (25), os **controles** (N0, N1) e o **ground truth** (68 + 14
celulas). O que esta abaixo e o que sobrou para mim, e nada abaixo desta linha foi escrito
depois de eu ver qualquer valor que nao esteja declarado na secao 1.7.

### 1.1 Hipotese (papel, secao 2)

**Se** existir alguma das 25 grades em que o argmax de `A` sobre os sete `W` caia num `W` cuja
`mediana_t n(W,t)` fique abaixo de 10, **entao** `C1` exerce selecao sobre `C3`, **porque**
`C1` corta sempre um **prefixo** dos `W` — `n(W,t)` e nao-decrescente em `W` por construcao, ja
que a janela `(t - W, t]` so cresce — e `A = max_t s / min_t s` tende a ser maximizada
justamente nos `W` pequenos, onde poucos fechamentos entram na janela e a razao de extremos
fica volatil.

**A direcao e o objeto desta tarefa, e ela e OPOSTA a de T-114.** La, `C2` cortava um sufixo de
`W` grande e o argmax de `Q` vivia em `W` pequeno: as duas monotonias apontavam para lados
contrarios e por isso quase nunca se encontravam (`RC-T-113` achado 2, medido em `RES-T-114`
secao 4: corte a direita do argmax em 23 de 25). Aqui o corte e o argmax vivem na **mesma
ponta** do eixo. Se a hipotese estiver certa, `C1` deve morder muito mais do que `C2` mordeu, e
`RES-T-114` secao 11 estava certa ao classificar o risco de falsa analogia como **alto**.

### 1.2 Predicao

- **P1.** Em pelo menos uma das 25 grades o argmax de `A` cai num `W` reprovado por `C1`.
  Predigo que o criterio de morte **NAO** dispara. Predicao informada, nao cega — ver 1.7;
- **P2.** A contagem de grades com argmax inadmissivel sera **substancialmente maior** que a de
  T-114 (`2/25` para `C2`), por causa da direcao da secao 1.1. Fixo o limiar agora, para que a
  predicao possa errar: predigo **10 ou mais** das 25;
- **P3.** O conjunto admissivel por `C1` e **contiguo e sufixo em 25 de 25**, e
  `mediana_t n(W,t)` e nao-decrescente em `W` em **25 de 25**. Isto e a clausula que o
  `objetivo` da tarefa enuncia ao contrario (Instrucoes, "DEFEITO DECLARADO"); predigo a
  direcao que a definicao produz, e reporto a contagem nas duas direcoes de qualquer forma;
- **P4, contra mim.** Sob N1 o `theta` sera **alto** — predigo `theta` medio **acima de 0,25**,
  isto e, acima do `0,247` que T-114 mediu para `C2` —, e por isso predigo que a **contagem
  observada sozinha nao decide nada**. Se `C1` reprova `k` dos sete `W`, um argmax colocado ao
  acaso cai num reprovado com probabilidade da ordem de `k/7`, e uma contagem observada igual a
  essa taxa mede o TAMANHO do conjunto reprovado, nao interacao alguma. Reporto isso mesmo se
  P1 e P2 se confirmarem, e a secao 9 tem de dizer.

### 1.3 A grandeza que decide, declarada agora e nao depois

A pergunta que discrimina **nao** e "o argmax cai num `W` reprovado?" — essa e barata, e
`RC-T-114` achado 2 mede o preco de carimbar `passou` com um criterio que o acaso satisfaz. A
pergunta que discrimina e:

> **`C1` reprova o argmax de `A` MAIS do que um filtro qualquer do mesmo tamanho reprovaria?**

Operacionalmente: `delta = f_obs - <theta>`, onde `f_obs` e a fracao das 25 grades
nao-degeneradas com argmax inadmissivel e `<theta>` e a media dos `theta` de N1 sobre as mesmas
grades. `delta > 0` diz que a associacao real entre `W` e `s` empurra o argmax PARA a regiao que
`C1` corta; `delta ~ 0` diz que `C1` corta o argmax na taxa do proprio tamanho do corte e nada
mais; `delta < 0` diz o contrario da hipotese. **`delta` e indicativo e nao um teste**: as 25
grades nao sao independentes (22 sao janelas deslizantes com 4 de 5 instantes em comum, e G2
esta contido em G3), entao `f_obs` nao e uma proporcao amostral e eu **nao** computo `p`-valor.
Declaro isso agora para nao o computar depois.

### 1.4 Definicao operacional de "o argmax de `A` e admissivel por `C1`", e do segundo colocado

1. **Ordenacao de `A`.** Sobre os **sete** `W` da grade `0,5 < 1 < 2 < 3 < 5 < 7 < 10`,
   decrescente em `A`. **Empate resolve pelo `W` MENOR** (`C3`, `RES-T-106` secao 1.4:
   *"Empate: `W` menor"*);
2. **argmax** = o primeiro dessa ordenacao; **segundo colocado** = o segundo. Os dois sao
   tomados sobre os **sete**, e nao sobre os sobreviventes: e a ordem completa que `C1`
   filtraria;
3. **`A(W)`** = `max_t s(W,t) / min_t s(W,t)` (`RES-T-106` secao 1.4, criterio `C3`), com
   `s = media_recente_horas` do estado que e `vazao.gargalo` naquele instante (leitura top-1
   movel, `RES-T-106` secao 1.6), tomado sobre as celulas com `s` **nao nulo e estritamente
   positivo** — que e a convencao do instrumento congelado (`medirGrade`:
   `validos = s.filter(x => x !== null && x > 0)`) e a que reproduz o ground truth publicado.
   **Reporto quantas celulas essa convencao descarta em cada grade**, em vez de deixar o
   descarte implicito;
4. **`C1` admite `W`** sse `mediana_t n(W,t) >= 10` (`RES-T-106` secao 1.4), com a mediana
   tomada sobre **todos** os instantes da grade, inclusive os de `n = 0` — e assim que sai `0`
   para `W = 0,5d` na grade primaria publicada (`RES-T-106` secao 3), e adotar outro
   denominador quebraria o ground truth obrigatorio;
5. **corte de `C1`** = o **menor** `W` admissivel. Pela monotonia de `n` em `W` o conjunto
   admissivel deve ser um sufixo, mas **isso e verificado em cada grade e nao suposto** — e o
   que N0 mede, e e a segunda metade do objetivo da tarefa.

### 1.5 O ARREDONDAMENTO de `A`, e escolho a regra que NAO me protege

O instrumento congelado grava `A` com `Math.round(A * 10) / 10` — uma casa decimal —, e e nessa
forma que `A` aparece no ground truth (`3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`) e na coluna
`A` de `medicao.txt`. Arredondar cria empates entre `W` vizinhos, e empate resolve pelo `W`
**menor**, que e justamente onde `C1` reprova: **o arredondamento empurra o veredito PARA o meu
sucesso**.

- **GOVERNANTE: `A` em precisao cheia, sem arredondamento.** E a definicao de `RES-T-106` secao
  1.4, e e a leitura que nao me salva;
- **reportada ao lado: `A` arredondada a uma casa**, que e a forma publicada e a unica contra a
  qual o cross-check com `medicao.txt` e possivel;
- **se as duas divergirem em alguma grade, a divergencia vai dita e nomeada**, com a grade, os
  dois argmax e os dois `A`. Nao escolho depois de ver.

O cross-check contra `medicao.txt` e feito na forma arredondada, casa a casa, e um `A` meu que
nao reproduza aquela coluna e **anomalia** do papel secao 7 — nao liberdade.

### 1.6 Os casos de borda, declarados antes de olhar

- **`m = 0`** (nenhum instante com `n >= 1`, ou nenhum `s` positivo): `A(W)` nao existe. O `W`
  fica **fora** da ordenacao e nao pode ser argmax nem segundo. Reportado como `—`;
- **`C1` reprova TODOS os sete `W` de alguma grade.** Literalmente o argmax seria inadmissivel,
  mas e o caso degenerado em que `C1` nao deixa nada para `C3` selecionar. Declaro agora que
  **nao conta** como evidencia de que `C1` exerce selecao. Reporto o veredito **literal** e o
  **nao-degenerado** (grades sem admissivel algum excluidas da contagem), e o **nao-degenerado
  GOVERNA** — a leitura que nao salva a tarefa, pela regra conservadora do papel secao 0.2;
- **`C1` admite TODOS os sete `W`.** O filtro nao filtra nada naquela grade; o argmax e
  trivialmente admissivel e a grade conta normalmente contra o criterio de morte. Reporto
  quantas grades sao assim, porque uma contagem alta aqui e o resultado mais interessante do
  lado negativo;
- **guarda de `RES-T-106` secao 1.4 (`m < 3` implica `W` inadmissivel).** E parte do criterio
  `C` publicado, mas o criterio de morte de T-116 nomeia **`C1`** e so ele. Reporto as **duas**
  leituras em cada grade: **(a)** `C1` puro — **GOVERNANTE**, porque e o que o criterio de morte
  enuncia; **(b)** `C1` mais a guarda. Divergencia entre as duas vai dita, nao escolhida;
- **`W = 0,5d`** fica marcado com `*` em toda tabela em que aparecer (`RC-T-106` achado 3).

### 1.7 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** existe **pelo menos uma** das 25 grades, nao-degenerada, em que o argmax de `A`
  sobre os sete `W` e um `W` que `C1` reprova, nomeada com a grade, o `W`, o `A` e a
  `mediana_t n` que o reprovou. **`RC-T-114` achado 2 e vinculante contra este criterio**, e por
  isso pre-registro a obrigacao: ao lado do carimbo eu publico
  `P(pelo menos uma inadmissivel | N1)`, calculada dos `theta` por grade sob a hipotese de
  independencia que as grades **nao** tem, declarada como indicativa. Se essa probabilidade for
  alta, **satisfazer o criterio nao e evidencia**, e a secao 9 diz isso ao lado do carimbo;
- **Criterio de morte, integral de `tarefa.md`:** *"se em todas as 25 grades o argmax de `A` for
  admissivel por `C1`, e o segundo tambem, entao `C1` nunca se exerce sobre a selecao no regime
  observado e a tarefa **falha** — pela mesma forma do criterio de T-114, e com o mesmo efeito:
  o registro da falha e o que autoriza discutir se `C1` sobrevive como etapa separada."* "Todas
  as 25 grades" = as pre-registradas no bundle e nenhuma outra. Se disparar, registro `falhou`,
  **nao** acrescento grade, **nao** troco de leitura para escapar, e **nao** tiro a conclusao de
  arquitetura que o enunciado oferece — ele diz que o registro AUTORIZA DISCUTIR, e discutir e
  de outro papel;
- **Rigor pretendido: R2.** Nao pode passar de R2: e replay determinista sobre uma unica
  realizacao da fila, sem replica independente do processo gerador. Identico a T-114 pela mesma
  razao.

### 1.8 N1 — o poder, declarado antes de rodar

- **Permutacao:** dentro de cada instante `t`, os **sete** valores `s(W,t)` sao embaralhados
  ENTRE os `W`, inclusive os ausentes, o que preserva exatamente a marginal por instante e
  destroi so a associacao entre `W` e a grandeza. **`n(W,t)` e portanto `C1` NAO sao
  permutados**: e a estrutura de `C1` que esta sob teste (Instrucoes, N1);
- **`theta`** = fracao de seeds em que o argmax de `A` cai num `W` que `C1` reprova, com `A`
  recomputada em precisao cheia sobre os `s` permutados e o mesmo desempate;
- **Seeds: 200 por grade**, acima do piso de 20 do papel secao 4. O limiar de leitura e central
  e nao exige p99, entao o piso ja bastaria; uso 200 para que o erro binomial de `theta` por
  grade fique perto de `0,03` e nao domine `delta`. Gerador determinista `mulberry32`, seeds
  `1..200`, embaralhamento Fisher-Yates — os mesmos de T-114, para que os dois `theta` sejam
  comparaveis;
- **Poder, e ele e diferente do de T-114.** Em T-114 o interesse era "sob o nulo o argmax cai
  acima do corte com frequencia suficiente para que nao cair seja informativo", e o limiar era
  `theta >= 0,10`. Aqui eu **espero** `theta` alto (P4), e o que precisa de poder e o SINAL de
  `delta`. Declaro o limiar agora: considero `delta` **legivel** se
  `|delta| >= 0,10`; abaixo disso registro `delta` **indistinguivel de zero na resolucao desta
  medicao** e digo que a contagem observada mede o tamanho do corte e nao interacao;
- **Reporte:** `theta` medio `+/- sigma`, min e max sobre as 25 grades, o `theta` de cada grade,
  `f_obs`, `delta`, e `P(pelo menos uma | N1)`.

### 1.9 Contaminacao do pre-registro, declarada e nao escondida

Sou o mesmo ator que montou o bundle (papel, secao 0, etapa 0), e **por isso esta secao e mais
longa do que seria**: quem escolheu as fontes foi eu, e o que sustenta a honestidade da escolha
e o registro, nao um segundo ator.

- **as grades, os controles e o ground truth nao sao meus:** vieram de `RES-T-114` e de
  `RES-T-106`, montados por outros atores em outras tarefas. Eu os copiei; nao os escolhi;
- **o que eu JA VI antes de escrever este pre-registro, durante a etapa 0**, e que torna P1 e P2
  **informadas e nao cegas**:
  - o ground truth da grade primaria integral (`n`, cobertura, `A`, `Q`, `m` e as medianas de
    `n`), porque ele e insumo obrigatorio;
  - a tabela das 25 grades de `RES-T-114` secao 3 — argmax de `Q`, segundo, corte de `C2` e
    `theta` de `C2` — integral;
  - **as primeiras 60 linhas de `medicao.txt`**, lidas para conferir que o arquivo servia: elas
    contem a tabela completa de **G1** (incluindo a coluna `A`: `7,7 / 4,5 / 1,2 / 1,2 / 1,1 /
    1,1 / 1,0` e a linha `n` de `W = 0,5d`) e as **tres primeiras linhas de G2**. Isto e, eu vi
    o argmax de `A` de G1 e parte do de G2 antes de escrever P1 e P2. Declaro os valores em vez
    de dizer vagamente que "vi alguma coisa";
  - `RC-T-114` achado 1, integral, que me deu o mecanismo do episodio `S17`-`S20` antes de eu
    medir qualquer coisa;
  - **nao vi** nenhuma mediana de `n` de nenhuma das 25 grades, nem qualquer `A` de `G3` ou de
    `S1..S22` alem do que esta acima. As 25 medianas de `n` por `W` nao estao publicadas em
    lugar nenhum do bundle — e por isso a medicao existe;
- **P2 e uma predicao com numero (`>= 10 de 25`) exatamente porque P1 estava contaminada.** Uma
  predicao que so diz "pelo menos uma" e satisfeita por G1 sozinha, que eu ja vi. `>= 10` pode
  errar;
- **`RC-T-106` achado 5 me deu, antes de medir, a razao estrutural de `C1` nunca ter sido visto
  filtrar** (o piso de 10 servia de admissibilidade por `W` e de criterio de morte universal ao
  mesmo tempo em T-106). Se eu achar `C1` filtrando, isso **nao** e surpresa e nao pode ser
  apresentado como tal;
- **duas fontes deste bundle estao sob parecer `bloqueante` aberto** (`RC-T-106` contra
  `RES-T-106`, `RC-T-072` contra `RES-T-072`) e quatro sob `maior` aberto (`RC-T-114`,
  `RC-T-115`, `RC-T-113`, `RC-T-107`). **`C1` e o piso de 10 vem de `RES-T-106` secao 1.4**,
  isto e, de uma entrega cujo veredito esta sob bloqueante. O custo: se `RC-T-106` derrubar
  `RES-T-106`, o objeto que T-116 mede muda de definicao e este resultado inteiro cai junto.
  Declaro a dependencia; nao a resolvo, porque resolver parecer alheio nao e desta tarefa;
- **defeito no proprio enunciado, herdado da proposta.** O `objetivo` diz, na primeira clausula,
  que `C1` *"corta um prefixo de `W` pequeno"* (correto) e, na ultima, que se meca *"em quantas
  o conjunto admissivel por `C1` e de fato um prefixo"* (incompativel com a primeira: o
  admissivel e o complemento do cortado, logo um sufixo). A contradicao ja estava em
  `PROP-T-114` linha 45, congelada neste bundle, e nao foi introduzida pelo fluxo. Meco a FORMA
  do conjunto e reporto nas duas direcoes (1.4 item 5, P3); registro o defeito em
  `outbox/propostas.md` para o `planejador`.

### 1.10 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, conferida por mim depois de escreve-la:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-116 -->$/p' research/tarefas/T-116/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.11, **abaixo** da sentinela e portanto fora da regiao
hasheada — um hash impresso dentro da propria regiao que ele autentica nao pode ser reproduzido
por receita nenhuma, que e a forma exata do defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-116 -->

### 1.11 Valor do congelamento

**`dbd2c1f9cbc92a327f03f9312708793a926d7fdd56672f763e3ee829d7fb4f60`**, sobre as 258 linhas da
regiao delimitada, obtido pela receita da secao 1.10 **antes** de o arquivo
`outbox/codigo/medir-c1-selecao.js` existir. A ordem esta no ledger: a transicao para
`executando` e de `2026-08-27T04:07Z`, o congelamento e anterior a criacao do programa, e o
`sha256` do programa esta publicado na secao 2.

## 2. Instrumento e ground truth (papel, secao 3)

Programa: `outbox/codigo/medir-c1-selecao.js`, `sha256`
`4999e06ef514183e241bd6c71834b4b9e9147d5b14a32443ffa77b3441a3d592`, 27.173 B. Saida bruta
integral: `outbox/tabelas/medicao.txt`, `sha256`
`94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524`, 50.921 B. Entrada:
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, conferido dentro do
programa antes de qualquer conta — nao abortou. Comando unico, rodado da pasta da tarefa:

```
node outbox/codigo/medir-c1-selecao.js > outbox/tabelas/medicao.txt
```

`horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `mulberry32`,
`embaralhar`, `G1`, `G2`, `G3`, `S`, `GRADES` e `DEFINIDOR` sao **copia verbatim** de
`medir-c2-selecao.js` de T-114, congelado neste bundle. `carregarCadeiaCongelada` foi
**reescrita**: a de T-114 extraia a cadeia de um bloco cercado dentro das Instrucoes, e as
Instrucoes de T-116 nao tem bloco nenhum — a minha le o `.csv` congelado e confere o mesmo
`sha256`. O que e **novo** e so isto: `calcularA` (a razao de extremos, em forma cheia e
arredondada), `medianaN` e `c1`, a analise de forma do conjunto admissivel, o `n1` sobre `A`, e
a secao post-hoc 6. `retrospectiva.js` **nao** foi executado; entrou so como leitura. O programa
nao grava arquivo nenhum: escreve em `stdout`, e o redirecionamento e meu.

### 2.1 Ground truth — 82 de 82 celulas identicas

Reproduzido a partir da cadeia congelada e de mais nada, contra a grade primaria publicada:

| W (d) | `n` por instante | cob. mediana | `A(W)` | `Q(W)` | `m` | **`mediana_t n`** | **`C1`** |
|--:|---|--:|--:|--:|--:|--:|:-:|
| 0,5 * | 6/6/0/0/0 | 0,000 | 3,2 | 1,71 | 2 | **0** | **ABAIXO** |
| 1 | 9/14/6/0/0 | 0,059 | 2,7 | 1,74 | 3 | **6** | **ABAIXO** |
| 2 | 18/23/20/6/0 | 0,198 | 8,2 | 3,75 | 4 | **18** | ok |
| 3 | 28/32/29/21/6 | 0,287 | 9,1 | 3,13 | 5 | **28** | ok |
| 5 | 36/47/48/44/36 | 0,450 | 1,8 | 1,07 | 5 | **44** | ok |
| 7 | 56/69/56/54/50 | 0,554 | 2,0 | 1,60 | 5 | **56** | ok |
| 10 | 77/91/88/77/76 | 0,871 | 2,5 | 2,15 | 5 | **77** | ok |

Sequencia de estados obtida `criada / criada / criada / contexto_pendente / contexto_pendente`,
igual a publicada. **Celulas conferidas: 82. Iguais: 82. Divergentes: 0.** As 82 sao as 68 de
`RES-T-114` secao 2.1 (5 estados, 35 valores de `n`, 7 coberturas medianas, 7 `A`, 7 `Q`, 7 `m`)
mais **14 novas**: as 7 medianas de `n` e os 7 vereditos de `C1` publicados em `RES-T-106`
secao 3. A contagem sai do programa, secao 0 da saida bruta.

**As 68 nao sao corroboracao independente** — ja foram reproduzidas por T-114 e, por
implementacao independente, por `RC-T-114`, e as Instrucoes mandam dizer isso. **As 14 sao a
primeira reproducao das medianas de `C1` a partir da cadeia congelada**: `RES-T-106` as publicou
a partir do repositorio vivo, e ate agora ninguem as tinha regenerado. Elas batem casa a casa,
inclusive nos dois `ABAIXO`.

Na grade primaria o admissivel por `C1` e `{2, 3, 5, 7, 10}` — **contiguo, sufixo, nao
prefixo** —, o argmax de `A` e `3d` e o segundo e `2d`, e os dois sao admissiveis. Isto e o
ponto de partida declarado nas Instrucoes, nao um resultado.

### 2.2 Cross-check do instrumento contra a coluna `A` ja publicada

As Instrucoes obrigam: *"o seu resultado sobre `A` tem de bater com essa coluna, e divergencia
e anomalia"*. Comparei a minha coluna `A` arredondada, celula a celula, contra a coluna `A` de
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/medicao.txt`, por um percurso que abre as
25 tabelas dos dois arquivos e casa por `(grade, W)`:

**175 celulas comparadas (25 grades x 7 `W`). Iguais: 175. Divergentes: 0. Ausentes: 0.**

Isto confere que o meu `A` e o `A` de T-114 sao a mesma grandeza calculada do mesmo jeito sobre
a mesma cadeia. **Nao e corroboracao independente de `A`** — e a mesma implementacao, copiada.
O que ele exclui e a hipotese de eu ter medido outra coisa e chamado de `A`.

### 2.3 As grades, conferidas em codigo contra o conjunto definidor

25 grades: `G1` (6 instantes), `G2` (5), `G3` (26), `S1..S22` (5 cada). O programa testa cada
instante das 25 contra o conjunto definidor reconstruido em codigo — 21 instantes distintos:
**colisoes: NENHUMA**. `G2` esta contido em `G3`, conferido em codigo e declarado, e nao
apresentado como duas grades independentes.

## 3. O resultado — as 25 grades

Colunas: argmax de `A` em precisao cheia (GOVERNANTE, pre-registro 1.5); segundo colocado;
corte de `C1` (o **menor** `W` admissivel); o conjunto admissivel e a sua forma;
admissibilidade do argmax pela leitura **(a)** `C1` puro (GOVERNANTE) e **(b)** `C1` mais a
guarda; `theta` do modelo nulo N1.

| grade | argmax `A` | 2o | corte `C1` | admissiveis | forma | argmax adm. (a) | 2o adm. (a) | argmax adm. (b) | `theta` N1 |
|---|--:|--:|--:|---|---|:-:|:-:|:-:|--:|
| G1 | 0,5 * | 1 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| G2 | 3 | 2 | 2 | {2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,270 |
| **G3** | **1** | 2 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,500 |
| S1 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,155 |
| S2 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,100 |
| S3 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,170 |
| S4 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,145 |
| S5 | 3 | 0,5 * | 1 | {1,2,3,5,7,10} | sufixo | SIM | **NAO** | SIM | 0,180 |
| **S6** | **0,5 \*** | 3 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,145 |
| **S7** | **0,5 \*** | 1 | 2 | {2,3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0,315 |
| **S8** | **1** | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,310 |
| **S9** | **1** | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,280 |
| **S10** | **1** | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,260 |
| **S11** | **2** | 1 | 3 | {3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0,470 |
| **S12** | **2** | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,465 |
| **S13** | **2** | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,450 |
| **S14** | **2** | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,440 |
| **S15** | **3** | 5 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,620 |
| **S16** | **2** | 3 | 5 | {5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0,620 |
| **S17** | **3** | 10 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,585 |
| S18 | 3 | 10 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| S19 | 3 | 10 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| S20 | 10 | 5 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| S21 | 0,5 * | 10 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| **S22** | **0,5 \*** | 1 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,140 |

`*` marca `W = 0,5d` em toda tabela em que ele aparece (`RC-T-106` achado 3).

**Grades degeneradas (`C1` nao admite nenhum `W`): 0.** O caso de borda do pre-registro 1.6 nao
ocorreu, e por isso o veredito literal e o nao-degenerado coincidem. **Grades saturadas (`C1`
admite os sete `W`): 5** — `G1`, `S18`, `S19`, `S20`, `S21`. A outra borda **ocorreu**, e ela
governa a leitura de `theta` (secao 5).

### 3.1 O criterio de morte NAO dispara

Ele exige que **em todas** as 25 grades o argmax **e** o segundo sejam admissiveis por `C1`.

- argmax inadmissivel por `C1` (a): **14 das 25** — `G3`, `S6`, `S7`, `S8`, `S9`, `S10`, `S11`,
  `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, `S22`;
- segundo inadmissivel por `C1` (a): **4 das 25** — `S5`, `S7`, `S11`, `S16`;
- argmax inadmissivel sob a leitura (b), `C1` mais a guarda: **as mesmas 14**. As duas leituras
  **coincidem grade a grade**, e digo isso em vez de deixar a coincidencia implicita: a guarda
  nao acrescentou nem tirou nenhuma grade.

**Veredito literal (25 grades): NAO DISPARA. Veredito nao-degenerado (GOVERNANTE): NAO
DISPARA.**

Minha predicao **P1 se confirmou**, mas ela estava contaminada (secao 1.9) e nao vale como
acerto. **P2 arriscava um numero — `>= 10` das 25 — e acertou: 14.** Essa e a unica das minhas
predicoes que podia errar contra mim e nao errou.

### 3.2 A grade que sustenta o criterio de sucesso, nomeada com numero

**`S15`** — instantes `2026-08-23T15:00Z`, `2026-08-23T21:00Z`, `2026-08-24T03:00Z`,
`2026-08-24T09:00Z`, `2026-08-24T15:00Z`; gargalo `contexto_pendente` nos cinco:

| W (d) | `n` por instante | `mediana_t n` | `C1` | `s = media_recente_horas` | `m` | `A` |
|--:|---|--:|:-:|---|--:|--:|
| 0,5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | — |
| 1 | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | — |
| 2 | 4/3/0/0/0 | 0 | **reprova** [vacuo] | 0,1/0,1/—/—/— | 2 | 1,0000 |
| **3** | 18/13/9/7/4 | **9** | **reprova** | 8,8/8,8/7,4/9,5/0,1 | 5 | **95,0000** |
| 5 | 43/41/38/37/35 | 38 | ok | 12,8/13,4/13,2/12,7/12,4 | 5 | 1,0806 |
| 7 | 53/52/51/50/50 | 51 | ok | 10,4/10,6/10,8/11/11 | 5 | 1,0577 |
| 10 | 77/77/76/76/75 | 76 | ok | 7,2/7,2/7,3/7,3/7,4 | 5 | 1,0278 |

Ordem de `A`: `3 > 5 > 7 > 10 > 2` (os dois `W` com `m = 0` ficam fora da ordenacao, pelo
pre-registro 1.6). **argmax = `3d`, `A(3d) = 95,0000`, `mediana_t n = 9`, UM abaixo do piso 10:
`C1` reprova.** Corte de `C1` = `5d`, **a direita** do argmax (indice 5 contra indice 4). Sem
`C1`, `C3` selecionaria `3d` com `A = 95,0000`; com `C1`, o selecionado passa a ser `5d` com
`A = 1,0806`. **`C1` mudou a selecao**, e mudou por um fator de `87,91` na propria grandeza que
`C3` diz maximizar.

### 3.3 O que essas 14 grades NAO sao

- **Nao sao 14 achados.** `S6..S17` sao janelas deslizantes de `G3` com 4 dos 5 instantes em
  comum com as vizinhas, e `G3` as contem todas. Reporto como as Instrucoes exigem: janelas
  DISTINTAS com argmax inadmissivel = **14**; **episodios distintos = 2** — o bloco contiguo
  `S6..S17` (indices 6 a 21 de `G3`, isto e, de `2026-08-21T09:00Z` a `2026-08-25T03:00Z`) mais
  `S22` (`2026-08-25T09:00Z` a `2026-08-26T09:00Z`), separados pelas quatro grades saturadas
  `S18..S21`. `G3` nao e um terceiro episodio: e a grade que contem o primeiro;
- **Sobrevivem a mudanca de escala, e isso e o inverso de T-114.** La o efeito existia em
  `S19`/`S20` (5 instantes) e desaparecia em `G3` (26), e a entrega registrou isso como
  limitacao real. Aqui `G3` **tambem** tem argmax inadmissivel — argmax `1d` com
  `mediana_t n = 9`, corte em `2d`. O efeito de `C1` nao e da cardinalidade 5;
- **Nao sao todas de margem larga, e uma e de margem literalmente nula.** Comparando
  `A(argmax)` com `A(corte)`, isto e, o que `C3` escolheria sem `C1` contra o que escolhe com
  `C1`:

  | grade | argmax | `A(argmax)` | corte | `A(corte)` | razao |
  |---|--:|--:|--:|--:|--:|
  | **G3** | 1 | **505,0000** | 2 | **505,0000** | **1,00** |
  | S22 | 0,5 * | 5,5250 | 1 | 4,3238 | 1,28 |
  | S6 | 0,5 * | 4,0000 | 1 | 2,0769 | 1,93 |
  | S7 | 0,5 * | 4,0000 | 2 | 1,5000 | 2,67 |
  | S8 | 1 | 32,0000 | 2 | 7,3333 | 4,36 |
  | S9 | 1 | 32,0000 | 2 | 5,8667 | 5,45 |
  | S10 | 1 | 32,0000 | 2 | 5,5882 | 5,73 |
  | S11 | 2 | 95,0000 | 3 | 8,2667 | 11,49 |
  | S13 | 2 | 95,0000 | 3 | 1,5946 | 59,58 |
  | S12 | 2 | 95,0000 | 3 | 1,4091 | 67,42 |
  | S14 | 2 | 95,0000 | 3 | 1,3514 | 70,30 |
  | S15 | 3 | 95,0000 | 5 | 1,0806 | 87,91 |
  | S17 | 3 | 505,0000 | 5 | 2,1290 | 237,20 |
  | S16 | 2 | 482,0000 | 5 | 1,8145 | 265,64 |

  **`G3` e o caso em que `C1` troca a selecao sem trocar o valor:** `A(1d)` e `A(2d)` valem
  `505,0000` os dois, identicos ate a quarta casa, e o argmax e `1d` **so pelo desempate por
  `W` menor**. Nessa grade `C1` muda **qual** `W` e escolhido e nao muda **nada** do que `C3`
  diz maximizar. Registro contra o meu proprio resultado: das 14, uma e vacua nesse sentido
  preciso, e as duas seguintes (`S22`, `S6`) tem razao abaixo de 2.

## 4. N0 — o controle de estrutura, e ele responde a segunda metade do objetivo

| medida | resultado |
|---|---|
| conjunto admissivel por `C1` e **contiguo** | **25 de 25** |
| conjunto admissivel por `C1` e **sufixo** | **25 de 25** |
| conjunto admissivel por `C1` e **prefixo** | **5 de 25** |
| `mediana_t n(W,t)` nao-decrescente em `W` | **25 de 25** |
| `n(W,t)` nao-decrescente em `W`, instante a instante | **25 de 25**, em todas as celulas |
| corte de `C1` a **esquerda** do argmax (por indice) | **11 de 25** |
| grades degeneradas (`C1` nao admite nenhum `W`) | **0** |
| grades saturadas (`C1` admite os sete `W`) | **5** |
| divergencia entre argmax de `A` cheia e arredondada | **0 de 25** |

**A monotonia foi verificada e nao suposta**, como as Instrucoes exigem: vale em todas as
celulas de todas as grades, na contagem `n` e na mediana. Minha predicao **P3 se confirmou nas
tres contagens**.

### 4.1 A clausula "prefixo" do objetivo e satisfeita apenas por vacuidade

O `objetivo` da tarefa pede *"em quantas o conjunto admissivel por `C1` e de fato um prefixo"*,
o que contradiz a sua propria primeira clausula (Instrucoes, "DEFEITO DECLARADO"; a contradicao
ja estava em `PROP-T-114` linha 45, congelada neste bundle). Medido:

- **sufixo em 25 de 25**, que e a direcao que a definicao produz;
- **prefixo em 5 de 25** — e as cinco sao **exatamente as cinco grades saturadas** (`G1`, `S18`,
  `S19`, `S20`, `S21`), onde o admissivel e o conjunto inteiro dos sete `W` e portanto e
  trivialmente prefixo E sufixo ao mesmo tempo. **Em nenhuma grade o admissivel foi um prefixo
  proprio.** A leitura literal da ultima clausula do objetivo responde "5"; a leitura que a
  primeira clausula e a definicao sustentam responde "0". Reporto as duas, como o pre-registro
  1.4 item 5 e P3 mandam, e nao escolho por conta propria qual delas o `planejador` quis.

### 4.2 O corte a direita do argmax e o espelho exato de T-114

`RES-T-114` secao 4 mede, para `C2`: *"corte de `C2` a direita do argmax: **23 de 25** — falha
exatamente em `S19` e `S20`"*. Aqui, para `C1`: **corte a esquerda do argmax em 11 de 25**, isto
e, **a direita em 14 de 25** — e as 14 sao exatamente as 14 grades da secao 3.1. O que em T-114
era a coincidencia quase-dedutiva de duas monotonias opostas aqui **nao existe**: `C1` corta a
mesma ponta em que `A` tende a ser maximizada, e por isso os dois se encontram em mais da metade
das grades.

## 5. N1 — o modelo nulo, o poder, e o que ele TIRA do resultado

Permutacao dos sete `s(W,t)` entre os `W` dentro de cada instante, com `n` e portanto `C1`
mantidos reais; 200 seeds por grade, `mulberry32`, seeds `1..200`, Fisher-Yates — os mesmos
parametros de T-114, para que os dois `theta` sejam comparaveis.

- **`theta` medio = `0,2648`; `sigma` = `0,2012`; min = `0,000`; max = `0,620` (`S15` e
  `S16`)**, sobre as 25 grades;
- minha predicao **P4 se confirmou**: predisse `theta` medio acima de `0,25`, medi `0,2648`,
  contra `0,2470` de T-114;
- **`f_obs` = `14/25` = `0,5600`**;
- **`delta` = `f_obs - <theta>` = `+0,2952`**. O limiar de legibilidade pre-registrado era
  `|delta| >= 0,10`: **LEGIVEL**, e positivo.

**O que `delta > 0` diz, e so isso:** a associacao real entre `W` e `s` poe o argmax de `A`
dentro da regiao que `C1` corta **cerca de duas vezes mais** do que a permutacao de rotulo o
poria. Isto e, `C1` nao esta apenas cortando 2 ou 3 dos 7 `W` e apanhando o argmax por acaso —
o argmax **prefere** a ponta que `C1` corta.

**O que `delta` NAO e, e ja estava declarado em 1.3:** nao e um teste. As 25 grades nao sao
independentes — 22 sao janelas deslizantes com 4 de 5 instantes comuns, `G2` esta contido em
`G3` —, entao `f_obs` nao e proporcao amostral e **nao computo `p`-valor**, porque nao existe
denominador honesto aqui. E a mesma advertencia que `RES-T-114` secao 5 fez sobre `2/25`.

### 5.1 O `theta = 0,000` de cinco grades e por construcao, e nao por medicao

Nas cinco grades saturadas `C1` nao reprova `W` nenhum. Entao **nao existe `W` reprovado onde o
argmax permutado pudesse cair**, e `theta = 0` sai da definicao, nao do dado. Digo isso porque
essas cinco puxam `<theta>` para baixo e portanto **inflam `delta`**.

### 5.2 O mesmo `delta` sem as cinco saturadas — POST-HOC, e nao me enfraquece

Esta re-agregacao **nao estava pre-registrada**; escrevi-a depois de ver a secao 5, e a marco
como post-hoc na saida bruta (secao 6.a) e aqui. Ela nao remede nada: reusa as mesmas celulas.

- grades = **20** | `<theta>` = **`0,3310`** | `f_obs` = **`14/20` = `0,7000`** |
  **`delta` = `+0,3690`**.

O `delta` **sobe** em vez de cair, porque as cinco saturadas nao podiam contribuir para `f_obs`
tampouco. Registro o resultado como ele saiu; se tivesse caido abaixo do limiar, a secao 9 teria
de dizer isso, e digo agora que teria.

## 6. Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir, como as Instrucoes exigem. O unico controle estocastico e N1, e ele
e de permutacao de rotulo, nao de dependencia.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 Em 11 das 14 grades positivas, o `A` do argmax e uma divisao por `0,1 h`

Este e o achado mais importante contra o meu proprio resultado, e por isso vem primeiro.

| grade | argmax | `A` | `min_t s` | `max_t s` | `m` |
|---|--:|--:|--:|--:|--:|
| G3 | 1 | 505,0000 | **0,1** | 50,5 | 19 |
| S8 | 1 | 32,0000 | **0,1** | 3,2 | 5 |
| S9 | 1 | 32,0000 | **0,1** | 3,2 | 4 |
| S10 | 1 | 32,0000 | **0,1** | 3,2 | 3 |
| S11 | 2 | 95,0000 | **0,1** | 9,5 | 5 |
| S12 | 2 | 95,0000 | **0,1** | 9,5 | 5 |
| S13 | 2 | 95,0000 | **0,1** | 9,5 | 4 |
| S14 | 2 | 95,0000 | **0,1** | 9,5 | 3 |
| S15 | 3 | 95,0000 | **0,1** | 9,5 | 5 |
| S16 | 2 | 482,0000 | **0,1** | 48,2 | **2** |
| S17 | 3 | 505,0000 | **0,1** | 50,5 | 5 |
| S6 | 0,5 * | 4,0000 | 1,0 | 4,0 | 5 |
| S7 | 0,5 * | 4,0000 | 1,0 | 4,0 | 4 |
| S22 | 0,5 * | 5,5250 | 8,0 | 44,2 | 4 |

**`0,1 h` e o menor valor nao nulo que `horas()` pode devolver**: ela arredonda a uma casa
(`Math.round(ms/HORA * 10) / 10`). Entao, sempre que uma janela apanha um unico fechamento
quase instantaneo, `A` daquele `W` vira `10 x max_t s`, e o `W` vira argmax por construcao do
instrumento, nao por propriedade da janela.

**O que era esperado:** que o argmax de `A` marcasse a janela de maior faixa dinamica. **O que
foi observado:** que em 11 de 14 casos ele marca a janela que apanhou um minimo no piso de
resolucao. **Por que e estranho:** porque `A` deixa de ordenar janelas e passa a ordenar
acidentes de amostragem. **O teste que distingue bug de fenomeno:** recomputar as 25 grades com
uma estatistica insensivel ao minimo — que e exatamente `Q = P75/P25`, ja definida em
`RES-T-107` secao 1.3 e ja disponivel no instrumento — e ver se as 14 sobrevivem. **NAO fiz esse
teste**: ele nao esta pre-registrado, `C3` maximiza `A` e nao `Q` no criterio publicado, e
acrescenta-lo agora seria escolher instrumento depois de ver resultado. Registro como o teste
que falta e proponho como tarefa (`outbox/propostas.md`, proposta 1).

**Isto NAO e descoberta minha.** `RES-T-106` secao 7.2 ja registrou, contra o proprio autor, que
`A(W)` e instavel; `RC-T-106` achado 3 mediu que `A(0,5d)` foi impresso sem a marca da guarda; e
a decisao de `RC-T-106` sobre a proposta 2 registrou `A(1d) = A(2d) = A(3d) = 495x` na grade
secundaria, com a frase *"tres janelas diferentes com amplitude identica ao decimo nao e medida
de janela"* — que foi a razao de `T-107` existir. As Instrucoes deste bundle declararam a
fragilidade de `A` **antes** da medicao. O que e novo e a **quantificacao no regime das 25
grades**: 11 de 14.

**E isto corta nos dois sentidos, e o segundo sentido e a favor de `C1`.** Um `W` cujo `A` e
inflado por um unico minimo no piso e, por definicao, um `W` sub-amostrado; e rejeitar `W`
sub-amostrado e literalmente o que `C1` existe para fazer (`RES-T-106` secao 1.4, *"piso de
amostra"*). As 11 grades sao, ao mesmo tempo, a evidencia mais forte de que `C1` muda a selecao
e a evidencia mais forte de que a selecao que ele muda estava errada. **Nao decido entre as
duas leituras** — decidir e emitir decisao de arquitetura, e isso e de outro papel.

### 7.2 `C1` admite janela literalmente vazia — `OP-450` reproduzida FORA do seu objeto

`OP-450` mede que `C2` da nota maxima a janela vazia, porque `C2` so tem teto. Medido aqui, o
mesmo defeito aparece em `C1`, que so tem **piso** — e por isso nao deveria admitir vazio:

**Em 11 pares `(grade, W)`, distribuidos por 7 das 25 grades, `C1` ADMITE um `W` que tem
`n = 0` em pelo menos um instante.** Os casos extremos:

- `S20`, `W = 0,5d`: `n = 13/17/30/26/0`, `mediana_t n = 17`, `C1` **admite** uma janela de 12 h
  que esta literalmente vazia em um dos cinco instantes;
- `S18`, `W = 0,5d`, `W = 1d` e `W = 2d`: os tres comecam com **dois zeros** —
  `0/0/13/17/30` em `0,5d` (mediana 13) e `0/0/13/17/43` em `1d` e em `2d` (mediana 13) —, e
  `C1` admite os tres;
- `G2`, `W = 2d`: `n = 19/25/17/4/0`, mediana 17, admitido.

A causa e a **mediana**: ela ignora ate dois zeros em cinco instantes sem se mover. Um piso
sobre a mediana nao e um piso sobre a amostra — e um piso sobre o instante tipico. **Nao proponho
o conserto** (um `C1` sobre o minimo, ou sobre a fracao de instantes com `n >= 1`), porque a
decisao e de outra tarefa; registro a medicao e proponho a tarefa.

### 7.3 Dois vereditos inteiros dependem de UMA unidade na contagem

Ha exatamente **2** pares `(grade, W)` em que `mediana_t n` cai **exatamente no piso 10**:

- **`G1`, `W = 0,5d`**: `n = 43/28/0/2/8/12`, `mediana_t n = 10` — admitido por igualdade
  exata. `G1` e uma das cinco grades saturadas, e o seu argmax e justamente `W = 0,5d`. **Se o
  piso fosse 11, `G1` deixaria de ser saturada, o seu argmax seria inadmissivel, e a contagem
  da secao 3.1 iria de 14 para 15**;
- **`S6`, `W = 1d`**: `mediana_t n = 10` — admitido por igualdade exata, e e o **corte** de
  `S6`. Se o piso fosse 11, o corte de `S6` iria para `2d`.

E `S15` (secao 3.2), a grade que sustenta o criterio de sucesso, tem `mediana_t n(3d) = 9` — **um
abaixo** do piso. **O que distingue bug de fenomeno:** varrer o piso de `C1` em vez de fixa-lo em
10 e ver como a contagem de 14 se move. **NAO fiz** — o piso `10` e parte do criterio publicado
(`RES-T-106` secao 1.4, herdado do criterio de morte de `PROP-T-072`) e varre-lo nao esta
pre-registrado. Proponho como tarefa (proposta 2).

### 7.4 O argmax cheio e o arredondado NUNCA divergiram

A secao 1.5 do pre-registro dedicou paragrafo a decidir qual das duas formas de `A` governa,
porque o arredondamento a uma casa cria empates e empate resolve pelo `W` menor, que e onde `C1`
reprova. Medido: **divergencia em 0 de 25 grades**, no argmax e no segundo. O caso de borda que
me preocupava ficou sem uso, e digo isso para que ninguem leia a escolha da secao 1.5 como se
tivesse sido exercida.

`G3` e a excecao aparente e nao e excecao: la `A(1d)` e `A(2d)` sao iguais **em precisao
cheia** (`505,0000` os dois), nao por arredondamento. Ver secao 3.3.

### 7.5 Nenhum `A` foi infinito e nenhuma celula foi descartada

`min_t s = 0` nao ocorreu em nenhuma das 25 grades: a convencao `s > 0` do instrumento
(pre-registro 1.4 item 3) **descartou 0 celulas em 25 de 25 grades**. O caso de borda de `A`
infinito ficou sem uso, e digo isso em vez de deixar a convencao parecer que trabalhou.

### 7.6 Onde `C2` mordeu, `C1` nao morde — e a intersecao e VAZIA

`RES-T-114` secao 3.1 mede que o argmax de `Q` e inadmissivel por `C2` em **`S19` e `S20`**.
Aqui, o argmax de `A` e inadmissivel por `C1` em **`G3`, `S6`..`S17`, `S22`**.

> **Intersecao: VAZIA.** E, mais que isso: **`S19` e `S20` sao duas das cinco grades onde `C1`
> admite os SETE `W`** — nao apenas nao filtram o argmax, nao filtram nada.

O mecanismo esta em `RC-T-114` achado 1, que caracteriza `S17`-`S20` como o transiente de
retomada de uma parada de `64,04 h` (`3,03x` a segunda maior lacuna da cadeia; `2026-08-23` com
zero eventos; 374 eventos de backlog **drenando**). Medido nesta tarefa, essa mesma drenagem e o
que **satura `C1`**: com o backlog fechando em massa, ate a janela de 12 h passa a ter
`mediana_t n` de 13 a 17 (secoes 7.2 e o detalhe de `S18`..`S21` na saida bruta), e o piso de
amostra deixa de morder. **A parada que fez `C2` exercer selecao e a mesma que fez `C1` parar de
exerce-la.**

Uso a caracterizacao do parecer e nao a da entrega, como as Instrucoes obrigam: o regime e
**transiente de retomada**, nao *"inundacao da fila"*.

## 8. O que a medicao NAO autoriza a concluir

- **nao autoriza dizer que `C1` deva permanecer no criterio `C`.** Mede que ele muda a selecao
  em 14 de 25 grades; nao mede se a selecao que ele produz e melhor. A comparacao "qual `W` e o
  certo" nao esta nesta tarefa e nao tem criterio publicado que a decida;
- **nao autoriza dizer que `C1` deva sair.** A secao 7.1 mostra que 11 das 14 mudancas retiram
  um `W` cujo `A` e uma divisao por `0,1 h`, o que e o comportamento que um piso de amostra
  existe para produzir;
- **nao autoriza transferir nada de T-114.** A conclusao de `RES-T-114` — filtro monotono mais
  maximizador raramente interagem — **nao vale para `C1`**, e este resultado e a medicao que
  mostra que nao vale. O risco de falsa analogia que `RES-T-114` secao 11 classificou como
  **alto** estava certo, e a direcao era mesmo o que decidia;
- **nao autoriza ler `14/25` como taxa.** As 25 grades nao sao independentes (secao 5), e os 14
  sao **2 episodios**, nao 14 medicoes (secao 3.3);
- **nao autoriza conclusao sobre instantes posteriores a `2026-08-26T14:05:36,457Z`**, que nao
  existem no dado congelado;
- **nao autoriza nada sobre `Q`.** `RES-T-115` e `RC-T-114` achado 3 medem a robustez do argmax
  de `Q` ao arredondamento de `s`; `A` e uma razao de **extremos** e a secao 7.1 mede que ela e
  dominada pelo minimo. A robustez de uma nao e a da outra, e as Instrucoes proibiam a
  transferencia explicitamente.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `passou`.** A execucao satisfez o criterio pre-registrado da secao 1.7:
  existe grade nao-degenerada com argmax de `A` reprovado por `C1`, nomeada com grade, `W`, `A`
  e `mediana_t n` (`S15`, secao 3.2);
- **e o carimbo `passou` NAO e a evidencia, exatamente como `RC-T-114` achado 2 obriga a
  dizer.** Sob N1, `P(pelo menos uma das 25 inadmissivel)` = **`0,999843`**, calculada dos 25
  `theta` sob independencia que as grades **nao** tem. O criterio de sucesso e satisfeito por
  acaso em 99,98% das realizacoes: **satisfaze-lo nao prova nada.** O que vale desta entrega e
  (i) a afirmacao determinista da secao 3.2, (ii) a contagem `14/25` da secao 3.1 contra a
  contagem `2/25` de `C2`, e (iii) o `delta = +0,2952` da secao 5, que e a unica quantidade aqui
  construida para poder sair contra a hipotese;
- **Rigor alcancado: R2**, o pretendido. Nao sobe: replay determinista sobre uma unica
  realizacao da fila, sem replica independente do processo gerador. Nao desce: ground truth de
  82 celulas reproduzido, 175 celulas de `A` cruzadas contra a coluna publicada, pre-registro
  congelado por `sha256` antes do programa existir, e modelo nulo com poder medido;
- `passou` significa **apenas** que a execucao satisfez o criterio pre-registrado. **Nao e
  hipotese provada nem claim confirmado**, e nao promovo nenhum.

## 10. Limitacoes e o que ficou fora do escopo

1. **`A` e uma regua declaradamente quebrada, e eu a usei porque `C3` a usa.** Secao 7.1: 11 de
   14 resultados positivos tem `A` dominada por um minimo no piso de resolucao de `horas()`. Se
   `C3` fosse redefinida sobre `Q` — que e o que `T-107` existiu para propor —, esta medicao
   inteira teria de ser refeita, e o seu resultado nao transfere;
2. **dependencia de fonte sob parecer bloqueante.** `C1`, o piso `10` e a guarda vem de
   `RES-T-106` secao 1.4, e `RC-T-106` e **bloqueante e aberto** contra `RES-T-106`. Se o
   parecer derrubar a entrega, o objeto muda de definicao e este resultado cai junto;
3. **2 episodios, nao 14 medicoes**, e o primeiro deles (`S6`..`S17`) cobre uma janela contigua
   de `2026-08-21T09:00Z` a `2026-08-25T03:00Z` que **contem** a parada de `64,04 h` de
   `RC-T-114` achado 1. Nao ha na cadeia congelada uma segunda parada comparavel — a segunda
   maior lacuna e `21,15 h` —, entao nao existe replica do regime;
4. **o piso `10` nao foi variado** (secao 7.3), e dois vereditos dependem de uma unidade;
5. **nao ha comparacao entre a selecao com e sem `C1` quanto a qualidade**, so quanto a
   identidade do `W` escolhido e ao valor de `A`;
6. **a contaminacao da secao 1.9 e real**: eu montei o proprio bundle e vi `G1` e parte de `G2`
   antes de pre-registrar. P1 nao vale como acerto; so P2, P3 e P4 podiam errar;
7. **o bundle ficou a 999.249 B de um teto de 1.000.000**, isto e, com 751 B de folga. Nada foi
   truncado e a montagem nao falhou, mas a margem e de 0,08% e um `refresh` de qualquer fonte
   quebraria a reconstrucao. Registro como limite da montagem e proponho oportunidade.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

- **Estrutura abstrata:** quando um criterio composto e "filtro monotono `F` seguido de
  maximizador `S` sobre o sobrevivente", o que decide se `F` chega a mudar a escolha de `S` **nao
  e a monotonia de `F`, e a COINCIDENCIA DE PONTA**: se `F` corta a mesma extremidade do eixo em
  que `S` tende a ser maximizado, os dois interagem em grande parte dos regimes; se cortam
  pontas opostas, a nao-interacao e quase dedutiva e nenhum dado a fasea. `RES-T-114` mediu o
  caso oposto (`2/25`); T-116 mede o caso alinhado (`14/25`) com o mesmo instrumento, as mesmas
  grades e o mesmo nulo. **O par das duas medicoes e o que estabelece que a variavel de controle
  e a direcao — nenhuma das duas sozinha estabelece isso;**
- **Frentes candidatas neste projeto:** a terceira etapa nunca testada e `C2` seguido de `C3`
  sobre `A` — T-114 mediu `C2` contra `Q`, e `Q` nao e o que `C3` maximiza. Custo: o replay e
  nada mais, exatamente como este. Fora do criterio `C`, o portao `artefatoOutboxConcluida`
  seguido da escolha de fonte na montagem tem a mesma forma, mas custo alto: exigiria a serie
  temporal do estado das tarefas produtoras, dado que nao existe;
- **Custo real de testar `C2` mais `C3` sobre `A`:** baixo. Os `A` das 25 grades ja estao
  publicados em `medicao.txt` de T-114 e reproduzidos aqui; a admissibilidade por `C2` ja esta
  publicada em `RES-T-114` secao 3. A medicao e um cruzamento de duas colunas ja existentes;
- **Risco de falsa analogia: MEDIO, e menor do que era o desta tarefa.** `C2` corta o sufixo de
  `W` grande e `A`, pela secao 7.1, tende a ser maximizada em `W` **pequeno**: as pontas sao
  opostas, entao a estrutura preve **pouca** interacao, e a predicao e barata. O risco esta em
  que `A` nao e monotona em `W` de forma nenhuma — a secao 7.1 mostra que o seu argmax e
  decidido por um acidente de amostragem —, e "tende a `W` pequeno" e regularidade empirica, que
  e justamente o que este par de tarefas mostrou que quebra. **Transferencia gera hipotese, nao
  prova.**

## 12. Preflight

`npm run research:preflight` rodado antes de encerrar a rodada. Saida:
`[RESEARCH] PASSOU: 4267 documentos, 4267 IDs`. **Passou**, e nada nesta entrega precisou de
conserto por causa dele.

**Desvio de montagem declarado, contra mim.** A primeira montagem deste bundle produziu um
`instrucoes.md` de 8.159 B em que **faltava tudo a partir da secao "DEFEITO DECLARADO"** — o
extrator de `montar-contexto.js` para a secao `## Instrucoes` no proximo cabecalho de nivel
`##`, e eu havia escrito as secoes seguintes nesse nivel. O bundle foi apagado e reconstruido
com os cabecalhos rebaixados a `###`, e a sentinela `SENTINELA-T-116-INSTRUCOES-COMPLETAS` —
que so existe para detectar exatamente isso — passou a aparecer. O bundle congelado e o segundo
(`bundle:4c862fb1-...`, `instrucoes.md` de 26.609 B, 14 secoes `###`); o primeiro
(`bundle:2d979b94-...`) nunca foi assinado como `contexto_pronto` e nao existe mais. Registro
porque um bundle truncado que passasse despercebido teria produzido execucao que parece
completa e nao e — o defeito que a sentinela e o papel secao 0.5 existem para impedir, e que
so foi apanhado porque a sentinela estava la.

## 13. O que este resultado NAO afirma

- nao afirma que `C1` deva permanecer no criterio `C`, nem que deva sair;
- nao afirma que `W = 3d` seja a janela certa em `S15`, nem que `5d` seja: mede que `C1` troca
  um pelo outro e que `A` cai de `95,0000` para `1,0806` na troca;
- nao afirma que `A` esteja errada — mede que em 11 de 14 casos positivos o seu argmax e
  decidido por um minimo de `0,1 h`, que e o piso de resolucao de `horas()`;
- nao afirma que `RC-T-113` achado 2 esteja errado: aquele achado e sobre `C2` e `Q`, e este
  resultado mede que a sua **forma** — duas monotonias opostas — nao se reproduz quando as
  pontas coincidem;
- nao afirma nada sobre instantes posteriores a `2026-08-26T14:05:36,457Z`;
- nao promove claim, nao integra a propria entrega e nao emite decisao de arquitetura.

## 14. Errata pos-revisao — segundo colocado cheio contra arredondado

Acrescentada em 2026-08-29 depois da medicao registrada em `OP-507`. A secao 7.4 esta correta
para o **argmax** (`0 de 25` divergencias), mas estendeu essa contagem ao segundo colocado sem
agrega-lo. No segundo colocado houve **1 divergencia em 25**, na grade `S21`: precisao cheia
seleciona `W = 10d` e a forma arredondada seleciona `W = 5d`, conforme
`outbox/tabelas/medicao.txt:624-626`.

Leia-se, portanto: "divergencia em `0 de 25` grades no argmax; no segundo, `1 de 25`
(`S21`)". Nenhum numero do artefato bruto, veredito ou conclusao sobre o argmax foi alterado.

## research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md

---
id: RC-T-116
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-116
ator: agente-2
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-116 — a fragilidade do piso 10 foi instrumentada so no sentido que aumenta a contagem: 5 das 14 grades positivas, inclusive a S15 que a secao 3.2 nomeia como testemunha do passou, tem mediana_t n do argmax exatamente 9, e no piso 9 a contagem cai de 14 para 9

## Contrato e execução

**O que a tarefa prometia.** Medir, sobre as 25 grades pre-registradas de T-114 e com o mesmo
instrumento, em quantas o argmax de `A` e reprovado por `C1`, e em quantas o conjunto
admissivel por `C1` e um prefixo. Criterio de morte: dispara se em **todas** as 25 o argmax
**e** o segundo forem admissiveis.

**O que a entrega mede.** Argmax inadmissivel por `C1` em **14 de 25**; segundo inadmissivel em
**4 de 25**; conjunto admissivel sufixo em 25 de 25 e prefixo proprio em 0 de 25. Criterio de
morte **nao dispara**. Classificacao `passou`, rigor R2.

**Reproduzi tudo antes de criticar, e reproduziu.** Nao aceitei nenhum numero da prosa:

- `node outbox/codigo/medir-c1-selecao.js` re-rodado por mim devolve `sha256`
  `94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524` — **identico byte a byte**
  a `outbox/tabelas/medicao.txt`, `diff` vazio;
- os tres `sha256` publicados na secao 2 (programa `4999e06e...` 27.173 B, saida `94ecab1f...`
  50.921 B, cadeia congelada `af09e376...`) conferem os tres;
- a receita de congelamento da secao 1.10, rodada por mim, devolve
  `dbd2c1f9cbc92a327f03f9312708793a926d7fdd56672f763e3ee829d7fb4f60` sobre **258 linhas** —
  exatamente o valor e a contagem publicados na secao 1.11, e o hash esta fora da regiao que
  autentica, como a propria secao 1.10 exige contra o defeito de `RC-T-107` achado 3;
- o cross-check de `A` contra a coluna publicada em `medicao.txt` de T-114 foi **refeito por
  mim com percurso proprio**: **175 pares `(grade, W)` casados, 0 divergentes, 0 ausentes**.

**A lacuna.** Nao esta na medicao, que e determinista e reproduz. Esta no que a entrega
**instrumentou** sobre a propria fragilidade, e no que a secao 9 lista como evidencia
sobrevivente. Os quatro achados abaixo.

## Achados

### Achado 1 — `maior`. A sonda de fragilidade do piso e de um lado so, e o lado que ela nao olha e o que derruba a testemunha

A secao 7.3 se chama *"Dois vereditos inteiros dependem de UMA unidade na contagem"* e reporta
**2** pares `(grade, W)` com `mediana_t n` exatamente no piso 10 — `G1:W=0,5d` e `S6:W=1d` —,
concluindo que **piso 11 levaria a contagem de 14 para 15**. Confirmei os dois pares e confirmei
o 15.

Mas isso e o que o instrumento sabe procurar. A secao 6.c do programa e, literalmente:

```js
for (const r of res) for (const w of GRADE_W) if (r.m.porW[w].medianaN === PISO_C1) noPiso.push(...)
```

O teste e `=== 10`. Uma celula **exatamente no piso** so pode virar inadmissivel se o piso
subir, isto e, **a sonda so consegue encontrar fragilidade na direcao que aumenta a contagem**.
A direcao que a diminui — celulas logo **abaixo** do piso, que virariam admissiveis se ele
descesse um degrau — nao foi contada em lugar nenhum.

Contei-a, sobre a mesma cadeia congelada e o mesmo `medirGrade`:

| piso | grades positivas | quais |
|--:|--:|---|
| 9 | **9** | S6, S7, S8, S9, S10, S12, S13, S14, S16 |
| **10** | **14** | G3, S6..S17, S22 |
| 11 | 15 | G1, G3, S6..S17, S22 |

**5 das 14 grades positivas tem `mediana_t n` do argmax exatamente `9`** — `G3`, `S11`, `S15`,
`S17`, `S22` —, contra as 2 celulas exatamente em `10` que a secao 7.3 conta. Um degrau para
baixo apaga cinco grades; um degrau para cima acrescenta uma. A contagem cai de **14 para 9**.

Isto alcanca as tres coisas que a **secao 9** declara valer desta entrega:

1. *"a afirmacao determinista da secao 3.2"* — a testemunha e **`S15`**, e `S15` esta entre as
   cinco. No piso 9 ela deixa de ser positiva. A secao 7.3 **escreve** que `S15` tem
   `mediana_t n(3d) = 9`, em prosa, e nao leva o numero adiante: nem conta as outras quatro, nem
   diz que a testemunha nomeada da secao 3.2 e uma delas;
2. *"a contagem `14/25` contra a contagem `2/25` de `C2`"* — vira `9/25` contra `2/25`. O
   contraste sobrevive, mas a frase da secao 4.2, *"se encontram em mais da metade das grades"*,
   nao: `9/25` e menos da metade;
3. *"o `delta = +0,2952`"* — `f_obs` cai de `0,5600` para `0,3600`.

E o piso `10` nao e uma constante medida. `RES-T-106` secao 1.4, congelada no bundle, diz por
que ele vale 10: *"Adoto de proposito o mesmo piso do criterio de morte, para que
admissibilidade e morte sejam a MESMA medicao e eu nao introduza um segundo piso conveniente"*
— herdado de `PROP-T-072`, e por conveniencia declarada de outra tarefa. `RC-T-106` achado 5 ja
media que esse duplo uso e defeito. Uma contagem que perde 5 de 14 quando essa constante se move
um degrau precisa dizer isso onde a conclusao e lida.

**Menor conserto.** Nao e remedir nada: os numeros ja estao no artefato. Acrescentar a secao 7.3
a contagem simetrica — *"5 dos 14 argmax positivos tem `mediana_t n = 9`, um abaixo do piso; no
piso 9 a contagem cai de 14 para 9, e `S15`, a testemunha da secao 3.2, e uma delas"* — e
propagar a consequencia para a secao 9 item (i), para a secao 10 item 4 e para a frase *"mais da
metade das grades"* da secao 4.2. `T-119`, criada nesta revisao a partir da proposta 2 do
executor, mede a curva inteira; este conserto e o que a entrega deve dizer **antes** de `T-119`
existir.

### Achado 2 — `maior`. `delta` nao e a quantidade que sai contra a hipotese: o nulo N1 foi construido de modo que o artefato da secao 7.1 o produza

A secao 9 lista, entre as tres coisas que valem, *"o `delta = +0,2952` da secao 5, que e a
**unica quantidade aqui construida para poder sair contra a hipotese**"*.

O nulo N1 permuta os sete `s(W,t)` **entre os `W` dentro de cada instante**, e mantem `n` — e
portanto `C1` — reais (pre-registro 1.8, e conferi no codigo: `n1()` embaralha so a matriz `M`
de `s`). Logo `delta > 0` afirma exatamente uma coisa: **na realidade os `s` extremos sentam nos
`W` pequenos, e a permutacao os espalha**.

Ora, a secao 7.1 da entrega ja mede *por que* eles sentam ali, e a causa nao e `C1`:

> em **11 das 14** grades positivas o `A` do argmax e `max_t s / 0,1`, e `0,1 h` e o menor valor
> nao nulo que `horas()` pode devolver, porque ela arredonda a uma casa.

Confirmei os 11 (`G3`, `S8`, `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, todos
com `min_t s = 0,1`). E a propria secao 1.1 declara o mecanismo como razao da hipotese: *"`A`
tende a ser maximizada justamente nos `W` pequenos, onde poucos fechamentos entram na janela e a
razao de extremos fica volatil"*.

Entao `W` pequeno → poucos fechamentos → **(a)** `mediana_t n` baixa, `C1` reprova, e **(b)**
chance alta de a janela apanhar um unico fechamento quase instantaneo cujo `s` cai no piso de
resolucao, `A` explode, `W` vira argmax. **Uma variavel — ocupacao da janela — produz os dois
lados da coincidencia.** `delta` mede a forca dessa coincidencia; ele nao a decompoe. Um
`delta > 0` e o que essa explicacao **prediz**, nao o que ela nao sobreviveria.

A entrega nao esconde nada disto — 7.1 vem primeiro, e diz *"NAO fiz esse teste"*. O defeito e
de **escopo da afirmacao**, e esta na secao 9: `delta` foi construido para separar *"`C1`
interage"* de *"um filtro qualquer do mesmo tamanho apanharia o argmax por acaso"*, e faz isso
bem. Ele **nao** foi construido para separar *"`C1` interage"* de *"a regua de `A` quebra
justamente onde `C1` corta"*, que e a explicacao rival que a propria entrega levantou e deixou
aberta. Listar `delta` como quantidade que podia sair contra a hipotese, sem esse recuo,
atravessa a hierarquia de evidencia do papel secao 4.

**Menor conserto.** Uma clausula na secao 9 item (iii): *"`delta` discrimina contra o nulo de
rotulo permutado, e nao contra a explicacao da secao 7.1 — o nulo N1 destroi exatamente a
associacao W↔s que a secao 7.1 identifica como artefato de `horas()`, entao `delta > 0` e
predito por essa explicacao e nao a exclui"*. `T-118`, criada nesta revisao a partir da proposta
1 do executor, e o que decide entre as duas leituras.

### Achado 3 — `menor`. A linha *"corte a esquerda do argmax"* conta 11, e estritamente a esquerda sao 9

A tabela da secao 4 publica `corte de C1 a **esquerda** do argmax (por indice) | **11 de 25**`.
O codigo que produz a linha e:

```js
GRADE_W.indexOf(r.m.corte) <= GRADE_W.indexOf(r.m.argmax)
```

`<=`, nao `<`. Medi a particao completa: **estritamente a esquerda 9** (`G2`, `S1`..`S5`, `S18`,
`S19`, `S20`), **no mesmo indice 2** (`G1` e `S21`, ambas saturadas, corte `0,5d` = argmax
`0,5d`), **estritamente a direita 14**.

Nao muda conclusao nenhuma: o numero que a secao 4.2 usa e o complemento, **14 a direita**, e
esse esta certo — sao as mesmas 14 da secao 3.1. So o rotulo da linha e que afirma mais do que a
conta faz.

**Menor conserto.** Trocar o rotulo por `corte a esquerda ou no mesmo indice do argmax`, ou
partir a linha em duas.

### Achado 4 — `menor`. O gargalo troca dentro de 5 das 14 grades positivas, e a entrega nunca reporta isso por grade

`medirGrade` le o gargalo instante a instante (`top-1 movel`, `RES-T-106` secao 1.6), entao
`A = max_t s / min_t s` pode ser razao entre `s` de **estados diferentes**. Medi por grade:

**6 das 25 grades tem gargalo misto**, e **5 delas estao entre as 14 positivas** — `G3`, `S8`,
`S9`, `S10`, `S11` (todas `criada` → `contexto_pendente`).

Nessas cinco, `A` do argmax nao e faixa dinamica de uma janela: e a distancia entre dois
estados. `S11` e o caso limpo — gargalo `criada` no primeiro instante e `contexto_pendente` nos
quatro seguintes, `A = 95,0000` com `min = 0,1`.

A entrega publica a sequencia de gargalos **duas vezes** (grade primaria na secao 2.1, `S15` na
secao 3.2) e em nenhuma das duas para as demais 24. `S15`, a testemunha, tem gargalo
**constante** nos cinco instantes — conferi, e por isso este achado nao a alcanca. Mas a secao
7.1 atribui o `A` inflado **so** ao piso de `0,1 h`, e em 5 das 14 ha um segundo confundidor que
ela nao nomeia.

Herdado de `RES-T-106`, nao introduzido aqui — por isso `menor`, e por isso nao o transformo em
exigencia de medicao nova.

**Menor conserto.** Uma coluna `gargalos` na tabela da secao 3, ou uma linha na secao 7.1
dizendo em quais das 14 o gargalo troca.

## Explicação rival

**A mais barata que produz `14/25`, `delta = +0,2952` e a secao 7.1 de uma vez:**

> `C1` nao interage com a selecao de `C3`. `C1` e o argmax de `A` sao **duas leituras da mesma
> variavel** — quantos fechamentos caem na janela. Janela pequena tem poucos fechamentos, logo
> `mediana_t n` baixa (`C1` reprova) **e** chance alta de o unico fechamento apanhado ter `s` no
> piso de resolucao de `horas()` (`A` explode, vira argmax). A coincidencia em 14 de 25 e
> aritmetica de ocupacao de janela, nao propriedade de `C1` como filtro de selecao.

**Foi excluida? Nao, e a entrega diz que nao.** A secao 7.1 nomeia o mecanismo, quantifica
`11/14`, declara que o teste que o distinguiria e recomputar sob `Q` — insensivel ao minimo — e
escreve *"NAO fiz esse teste"*, com a razao correta (nao estava pre-registrado, e escolher
instrumento depois de ver resultado seria pior).

**Por que isso nao me leva a `bloqueante`.** A rival ataca a **interpretacao**, e a entrega quase
nao interpreta. O resultado governante e determinista: dada a cadeia congelada, `C1` reprova ou
nao reprova o argmax, e reproduzi o veredito byte a byte. As secoes 8 e 13 recusam explicitamente
tudo que a rival derrubaria — *"nao autoriza dizer que `C1` deva permanecer"*, *"nem que deva
sair"*, *"nao autoriza ler `14/25` como taxa"*. E a secao 7.1 vai alem e argumenta **contra o
proprio autor** nos dois sentidos: um `W` cujo `A` e inflado por um minimo no piso e um `W`
sub-amostrado, e rejeitar `W` sub-amostrado e literalmente o que `C1` existe para fazer.

A rival sobrevive **contra a secao 9 item (iii)**, e so contra ela. Por isso o achado 2 e
`maior`, nao `bloqueante`: o que cai e uma das tres pernas da evidencia declarada, nao a
conclusao.

## O que não caiu

Tentei derrubar e nao consegui. O que sobreviveu, com o que fiz para tentar:

- **a reproducao.** Re-rodei o programa: saida **identica byte a byte**. Os tres `sha256` da
  secao 2 conferem. Isto e mais forte do que o normal — nao e "consegui numeros parecidos", e o
  mesmo arquivo;
- **o congelamento do pre-registro.** A receita da secao 1.10 devolve o hash da secao 1.11 sobre
  as 258 linhas anunciadas. O pre-registro **e** anterior ao programa, e o hash esta fora da
  regiao que autentica. Nao encontrei modo de forjar isto;
- **o cross-check de `A`.** Refiz com percurso proprio: **175 de 175** celulas casam contra a
  coluna publicada de T-114. O instrumento mede o mesmo `A`;
- **o ground truth.** As 14 celulas novas de `C1` (7 medianas + 7 vereditos) saem da cadeia
  congelada e batem com `RES-T-106` secao 3, inclusive nos dois `ABAIXO`. Confirmei a aritmetica
  das medianas a mao: `0,5d` → `[6,6,0,0,0]` → 0; `1d` → `[9,14,6,0,0]` → 6; `2d` → 18;
- **`P3` e o N0.** Monotonia de `n` em `W` verificada celula a celula, sufixo em 25 de 25,
  prefixo proprio em 0 de 25. A secao 4.1 resolve a contradicao do `objetivo` do jeito certo:
  reporta as duas leituras (`5` literal, `0` proprio), mostra que as 5 sao exatamente as
  saturadas — trivialmente prefixo **e** sufixo — e **nao escolhe** qual o `planejador` quis.
  Conferi contra `medicao.txt` de T-114, onde `C2` fecha `admissivel e prefixo: SIM`: as duas
  direcoes opostas sao reais, e a contaminacao veio por copia de `PROP-T-114`;
- **a honestidade sobre o carimbo.** A secao 9 publica `P(pelo menos uma | N1) = 0,999843` **ao
  lado** do `passou` e escreve *"satisfaze-lo nao prova nada"*. Uma entrega que entrega a arma
  contra o proprio criterio de sucesso e o oposto do defeito que `RC-T-114` achado 2 nomeia;
- **a declaracao de contaminacao (secao 1.9).** O executor montou o proprio bundle e **lista os
  valores que viu antes de pre-registrar** — a coluna `A` de `G1`, tres linhas de `G2` —, em vez
  de dizer vagamente que viu algo, e rebaixa `P1` a nao-acerto por isso. `P2` arriscou um numero
  (`>= 10`) e podia errar;
- **a pergunta 10 do papel — a selecao de fontes.** Li `bundle/prova-contexto.md` inteira: 9
  exclusoes, cada uma com motivo, e `Referencias nao resolvidas` **vazia**. Perguntei de cada
  exclusao se a conclusao sobreviveria a ela estar dentro: sao instrumentos de `Q`
  (`estatistica.js`, `perturbar-argmax.js`, `reconciliacao.js`), a cadeia viva — cuja exclusao
  e o que **preserva** a comparabilidade com T-114 —, e o bundle de T-114, duplicata. **Nenhuma
  mediria `C1` contra `A` por outro caminho, e nenhuma e precedente que tornasse o resultado
  nao-inedito.** Nao achei exclusao conveniente;
- **a pergunta 9 — afirmacao de ausencia sobre fonte externa.** A secao 7.2 caracteriza `OP-450`,
  que esta **fora** do bundle (excluida por ID). Abri `OP-450` viva e conferi: ela diz, verbatim,
  *"falta o piso, e `C2` so tem teto"* — a caracterizacao da entrega esta **correta**. A outra
  afirmacao de ausencia, *"as 25 medianas de `n` por `W` nao estao publicadas em lugar nenhum do
  bundle"*, tambem confere: `medicao.txt` de T-114 publica `n por instante` por `(grade, W)`, mas
  nenhuma coluna de mediana. Nenhuma violacao;
- **o gate de tautologia (papel secao 3).** **Nao se aplica**, e digo em vez de pular: `A` nao e
  forma fechada que pretenda descrever quantidade aritmetica — e razao empirica de extremos sobre
  um log de eventos congelado. Nao ha variavel de escala em que um polinomio possa reproduzir o
  alvo, e nao ha erro zero a proteger. O criterio de morte automatico do papel nao tem objeto
  aqui;
- **o desvio de montagem auto-denunciado (secao 12).** A primeira montagem truncou `instrucoes.md`
  em 8.159 B; a sentinela pegou; o bundle foi refeito com 26.609 B. O executor registra isso
  contra si, e o bundle congelado e o segundo. Conferi a sentinela no `instrucoes.md` do bundle;
- **`R2` esta certo.** Nao sobe — replay determinista sobre uma unica realizacao da fila, sem
  replica do processo gerador; a secao 10 item 3 diz por que nao existe replica (a segunda maior
  lacuna e `21,15 h` contra a parada de `64,04 h`). Nao desce — ground truth, cross-check,
  pre-registro hasheado e nulo com poder medido.

**Nenhum dos quatro achados toca o veredito do criterio de morte.** Ele exige argmax **e**
segundo admissiveis em **todas** as 25; ha 14 argmax inadmissiveis no piso 10 e **9 ainda no
piso 9** — varri de 5 a 20 e a contagem nunca chega a zero. O criterio de morte nao dispara sob
nenhum piso que eu tenha testado, e isso e mais robusto do que a entrega afirma.

## Oportunidades

As cinco propostas da outbox foram decididas neste ato (papel secao 12): **duas aceitas como
tarefa** — `T-118` (refazer sob `Q`) e `T-119` (varrer o piso) —, **tres encaminhadas** —
`OP-488` (`C1` admite janela vazia em 11 pares), `OP-489` (contradicao prefixo/sufixo do
`objetivo`, `papel_alvo: planejador`) e `Z-016` (o `plan` nao reporta quanto do teto o perfil
normativo consumiu; roteada a zeladoria pela ferramenta, por nomear `montar-contexto.js`).

Duas notas para quem executar, medidas nesta revisao e nao pedidas por ela:

1. **`T-119` nao vai falhar.** O criterio de morte da proposta 2 e *"se a contagem ficar entre 13
   e 15 em toda a faixa de piso de 5 a 30"*. Varri de **5 a 20** ao produzir o achado 1: a
   contagem vai de **7** (piso 5) a **18** (piso 20), e sai da faixa nos dois extremos. A tarefa
   produzira curva, nao falha. Registro para que ninguem gaste a rodada re-derivando isto;
2. **`T-118` ficou mais necessaria do que a proposta 1 argumenta.** Ela justifica o teste pela
   anomalia 7.1. O achado 2 acrescenta que `delta` — a terceira perna da secao 9 — tambem depende
   da mesma ambiguidade, entao `T-118` decide **duas** afirmacoes da entrega, nao uma.

**Nao registro oportunidade nova sobre a ciencia.** Os quatro achados sao consertos de texto na
propria entrega, sem medicao nova, e os dois que exigiriam medicao ja sao `T-118` e `T-119`.

## research/tarefas/T-118/outbox/resultado.md

---
id: RES-T-118
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-118
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RES-T-118 — as 14 grades em que C1 muda a selecao sobrevivem quando C3 maximiza Q em vez de A?

## 0. Aceite do bundle (papel, secao 1)

Aceito. Conferido, item a item da secao 1 do papel:

- **digest do bundle**: `prova-contexto.md` publica `contexto_sha256`
  `93c12b45111b42d9448b0106210aab8e5939a85e64f3b196bdc72588a8e97fb9` sobre 52 arquivos
  congelados, `954.765 B` de um limite de `1.000.000`, **zero referencias nao resolvidas**;
- **um objetivo**: recomputar as 25 grades maximizando `Q` e reportar a intersecao com as 14
  positivas sob `A`. Um objetivo, duas saidas do mesmo replay;
- **criterio de morte**: presente em `tarefa.md`, e as Instrucoes secao 6 pre-registram qual das
  suas duas leituras governa (ver secao 1.7);
- **inputs acessiveis**: a cadeia congelada esta em
  `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv` e o instrumento
  em `bundle/arquivos/research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js`;
- **outbox declarada**: `bundle/outbox/MANIFESTO.md` lista `resultado.md` como obrigatoria e
  `codigo/*.js`, `tabelas/*.txt`, `tabelas/*.csv`, `propostas.md` como opcionais;
- **conflito bloqueante aberto**: **nao ha nenhum contra T-118**. Ha dois contra ancestrais, e
  o custo deles esta na secao 1 e nao nas limitacoes — ver logo abaixo.

### 0.1 O que este resultado deve a pareceres bloqueantes abertos, dito antes de qualquer numero

`C1` — o filtro que esta tarefa aplica sem alterar — e definido em `RES-T-106` secao 1.4, uma
entrega sob `RC-T-106`, **bloqueante e aberta**. O piso `10` de `C1` vem de `RES-T-072`, uma
entrega sob `RC-T-072`, **bloqueante e aberta**. **Se qualquer um dos dois pareceres derrubar a
sua origem, o filtro que este resultado aplica muda de definicao e este resultado cai junto.**
Nao e ressalva de rodape: e a condicao de validade de tudo o que vem abaixo.

E ha um terceiro custo, este contra o **conjunto de referencia** e nao contra o filtro:
`RC-T-116` achado 1 (`maior`, **aberto**) mede que a contagem de `14` grades positivas sob `A`
e um numero do piso `10` e nao e robusta a um degrau — `9` grades no piso 9, `14` no 10, `15`
no 11 —, e que **5 das 14** (`G3`, `S11`, `S15`, `S17`, `S22`) tem `mediana_t n` do argmax
exatamente `9`. Eu **nao varro o piso** (isso e `T-119`) e fixo `10`. O `14` do meu objetivo e
do meu criterio de morte herda essa fragilidade inteira.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

### 1.1 O que eu ja vi, e por que a minha predicao vale pouco

Declaro isto primeiro porque ele desconta tudo o que vem depois, e as Instrucoes secao 5 o
obrigam.

**As duas metades da resposta estao publicadas em duas tabelas deste bundle**, e eu li as duas
durante a montagem, que fui eu quem fez (etapa 0 do papel):

- `RES-T-114` secao 3 publica o **argmax de `Q`** e o segundo colocado nas 25 grades;
- `RES-T-116` secao 3 publica o **conjunto admissivel por `C1`** nas 25 grades.

Cruzar as duas colunas da o resultado desta tarefa sem replay nenhum. **Eu nao as cruzei** — e
nao poderia excluir nenhuma das duas do bundle, porque uma e o ground truth de `Q` e a outra
define o objeto. Registro, entao, o que sobra de honesto e o que nao sobra:

- **nao sobra**: a predicao 1.2 como aposta arriscada. Ela e derivavel por consulta, e um leitor
  faz bem em nao lhe dar peso nenhum. Eu a escrevo porque predicao nao registrada vale zero, e
  nao porque ela me credite;
- **sobra**: o replay a partir da cadeia congelada, o ground truth no output, o modelo nulo, e a
  cacada de anomalia. **O cruzamento das duas tabelas publicadas e CROSS-CHECK, e cada
  divergencia contra ele e anomalia** (papel, secao 7) — nunca a medicao, e nunca a licenca
  para escolher a tabela que fecha.

Esta e a mesma forma de contaminacao que `RES-T-116` secao 1.9 declarou, e declaro pelo mesmo
motivo.

### 1.2 Hipotese (papel, secao 2)

**Hipotese.** Se a interacao entre `C1` e a selecao medida em `RES-T-116` for artefato da regua
— isto e, do minimo de `A` cair no piso de resolucao de `horas()` —, entao ao trocar a
estatistica maximizada de `A` para `Q = P75/P25`, mantendo `C1`, o piso, as grades e a cadeia
fixos, as 14 grades positivas **nao se reproduzem**; **porque** `A` e uma razao de **extremos** e
`0,1 h` e o menor valor nao nulo que `horas()` devolve, de modo que uma janela que apanha um
unico fechamento quase instantaneo tem `A = 10 x max_t s` por construcao do instrumento,
enquanto `Q` e uma razao de **quantis** e o quartil inferior de uma serie de 5 pontos nao e
movido por um unico minimo.

**Predicao (P1).** Ao rodar o replay das 25 grades com a ordenacao por `Q`, a intersecao entre
`POS_A` e `POS_Q` fica em **11 ou menos**.

**Predicao (P2), e esta e mais fina e pode errar contra mim mesmo dado o que eu ja vi.** A
sobrevivencia se separa pelo mecanismo: das 14, as **11 com `min_t s = 0,1`** (`G3`, `S8`, `S9`,
`S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17` — `RES-T-116` secao 7.1, reconferidas em
`RC-T-116` achado 2) caem em maioria, e as **3 sem o piso** (`S6` e `S7` com `min_t s = 1,0`,
`S22` com `8,0`) sobrevivem em maioria. Registro P2 sabendo que ela e a que tem chance real de
me contradizer: se a separacao nao for por `min_t s`, o mecanismo que eu declarei nao e o
mecanismo.

**Rigor pretendido: R2.** Uma cadeia congelada, uma configuracao, replay determinista mais um
nulo por permutacao. Nao sobe: nao ha segunda fonte de dados nem implementacao independente
nesta tarefa.

### 1.3 A grandeza que decide, declarada agora e nao depois

Sobre o eixo `W` ordenado `0,5 < 1 < 2 < 3 < 5 < 7 < 10`, para cada uma das 25 grades:

- `s(W,t) = media_recente_horas` da janela `W` no estado que e `vazao.gargalo` no instante `t`
  (leitura top-1 movel, `RES-T-106` secao 1.6);
- `Q(W) = P75/P25` sobre os `s(W,t)` nao nulos, quantil tipo 7 (`RES-T-107` secao 1.3);
- `C1` admite `W` sse `mediana_t n(W,t) >= 10`, mediana sobre **todos** os instantes da grade,
  inclusive os de `n = 0`;
- **`argmax_Q`** = o `W` de maior `Q`, empate pelo `W` **menor** (`C3`, `RES-T-106` secao 1.4:
  *"Empate: `W` menor"*);
- **`POS_Q`** = as grades em que `argmax_Q` e **inadmissivel** por `C1`;
- **`POS_A`** = as 14 grades em que `argmax_A` e inadmissivel por `C1`, de `RES-T-116` secao
  3.1, **tomadas como dado de entrada e nao remedidas como resultado**: `G3`, `S6`, `S7`, `S8`,
  `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, `S22`. O programa **recomputa**
  `POS_A` do zero e **confere** contra essa lista; divergencia e anomalia, nao correcao.

### 1.4 O ARREDONDAMENTO de `Q`, decidido antes de olhar

`calcularQ` (linha 137 do instrumento) devolve `Q` em precisao **cheia**; o ground truth e
`medicao.txt` de T-114 publicam `Q` a **duas** casas. A assimetria com `A` e real: `medirGrade`
ja arredondava `A` a uma casa **dentro** do instrumento (`Around`), enquanto para `Q` o
arredondamento e so de impressao.

**GOVERNA a precisao CHEIA.** A razao, escrita antes de ver divergencia: `ordenarPor` — a funcao
publicada, a que `RES-T-114` usou para produzir a coluna `argmax` que e o meu cross-check —
opera sobre o campo cheio. Adotar a forma de duas casas como governante seria trocar o objeto
publicado por um objeto novo no meio de um replay. **Reporto a ordenacao por `Q` a duas casas
ao lado, e a contagem de grades em que os dois argmax divergem.** Se divergirem, a divergencia
vai dita e nao escolhida.

`RES-T-116` secao 7.4 mede que para `A` as duas formas nunca divergiram em 25 grades. Isso e
sobre `A` e **nao transfere**: `A` arredondado a uma casa cria empates que `Q` cheio nao tem, e
`Q` a duas casas cria empates que `A` a uma nao tem. Sao objetos diferentes.

### 1.5 As bordas, declaradas antes de olhar

1. **`Q` infinito** (`p25 = 0`): `calcularQ` devolve `Infinity` e `ordenarPor` filtra por
   `Number.isFinite`, isto e, **o `W` e removido da ordenacao e nao pode ser argmax**.
   **Decisao pre-registrada:** GOVERNA a leitura literal do instrumento (removido), porque e a
   que produziu a coluna publicada que eu confiro. Se ocorrer, reporto como anomalia e publico
   tambem a leitura (β) em que `Infinity` e o maximo, com a lista de grades afetadas.
   `RES-T-114` secao 7.4 registra que `Q` nunca foi infinito nas 25 grades e `RES-T-116` secao
   7.5 que `min_t s = 0` nao ocorreu — **se a borda nao ocorrer, eu digo que ficou sem uso**, em
   vez de deixar a convencao parecer que trabalhou;
2. **`Q` nulo** (`m = 0`, nenhum `s` nao nulo): o `W` fica fora da ordenacao, pela mesma linha de
   `ordenarPor`. Mesma decisao, mesmo relato;
3. **`C1` reprova os sete `W`** (grade degenerada): nao existe argmax admissivel e a grade **nao
   conta em `POS_Q`** — contar seria fazer o criterio de morte deixar de disparar por vacuidade.
   Reporto separadamente. `RES-T-116` secao 3 mede que isso **nao ocorreu** com `C1` fixo;
4. **`C1` admite os sete `W`** (grade saturada): o argmax e sempre admissivel, logo a grade
   **nunca** entra em `POS_Q`. `RES-T-116` secao 3 mede **5** saturadas — `G1`, `S18`, `S19`,
   `S20`, `S21`. Como `C1` nao mudou, **essas mesmas 5 tem de reaparecer**: se nao reaparecerem,
   e anomalia e vem antes do resultado;
5. **a guarda `m < 3`** de `RES-T-106` secao 1.4. Os dois denominadores de `m` divergem no
   instrumento — `calcularQ` conta os `s` **nao nulos**, `calcularA` filtra `s > 0` — e a guarda
   e definida sobre o `m` de `calcularQ`, que e o que `medirGrade` ja usa em `guarda`. Uso esse.
   **Reporto as duas leituras em cada grade: (a) `C1` puro, que e o que o criterio de morte
   enuncia e portanto GOVERNA; (b) `C1` mais a guarda.** Se divergirem, a divergencia vai dita.

### 1.6 O que ja e sabido e que eu nao apresento como achado

- que `A` e fragil como regua: `RES-T-106` secao 7.2 contra o proprio autor, `RC-T-106` achado 3,
  e a decisao de `RC-T-106` sobre a proposta 2. **Foi por isso que `Q` foi criada em T-107.**
  A fragilidade de `A` e a **premissa** desta tarefa, nao o seu resultado;
- que o argmax de `Q` nas 25 grades esta publicado (`RES-T-114` secao 3), e que sob `C2` so
  `S19` e `S20` eram positivas (secao 3.1);
- que `S19` e `S20` sao **saturadas** sob `C1` (`RES-T-116` secao 7.6). Segue por **deducao a
  partir do bundle**, e nao por previsao minha, que nenhuma das duas pode estar em `POS_Q`. Se o
  replay puser qualquer uma delas la, **ha bug** e a medicao nao vale;
- que `Q` tem limite proprio medido: `RES-T-115` mede a robustez do argmax de `Q` a perturbacao
  de `0,05 h` e `RC-T-115` (`maior`, aberta) julga esse resultado governante **deterministico por
  aritmetica**. Eu **nao** refaco nem estendo esse teste, e **nao** invoco a robustez de `Q` alem
  do que aquele parecer deixa de pe;
- que o regime da cadeia e um **transiente de retomada de uma parada** de `64,04 h`, `3,03x` a
  segunda maior lacuna, com backlog **drenando** e nao fila chegando (`RC-T-114` achado 1,
  `maior`, aberto). Uso a caracterizacao do parecer e nao a de `RES-T-114` secao 7.5.

### 1.7 Criterio de sucesso, criterio de morte, e o fato de eles particionarem

O criterio de morte de `tarefa.md` admite duas leituras, e as Instrucoes secao 6 pre-registram
a **conservadora**, que e a que dispara mais facilmente e portanto **nao me protege**:

> **GOVERNA:** a tarefa **falha** se `|POS_A ∩ POS_Q| >= 12`.

- **Criterio de sucesso:** apoiada se `|POS_A ∩ POS_Q| <= 11` — ao menos 3 das 14 deixam de ser
  positivas quando a estatistica muda —, **e** o ground truth reproduzir integralmente.

**Os dois particionam o espaco de resultados**, e digo isso em vez de deixar parecer que ha
folga: `<= 11` e `>= 12` sao complementares, uma medicao decide, e nao ha terceira saida exceto
`erro` (execucao invalida, que nao conta como evidencia — papel, secao 8) ou uma borda de 1.5
que torne `POS_Q` mal definido.

**Nao ha "existe pelo menos uma grade" no meu criterio de sucesso** — ele e um limiar de
contagem —, e por isso a forma exata que `RC-T-114` achado 2 pune nao esta aqui. Mas o espirito
do achado alcanca qualquer limiar, entao **publico assim mesmo, ao lado do carimbo, a
probabilidade de satisfazer o meu criterio de sucesso sob o nulo N1** (secao 1.9), com a
ressalva de que as 25 grades nao sao independentes e o numero e indicativo, nao um teste.

**Publico os quatro numeros, dispare ou nao** (Instrucoes secao 6): `|POS_Q|`;
`|POS_A ∩ POS_Q|`; `POS_A \ POS_Q` (as que **nao** sobrevivem, que e a pergunta literal do
objetivo); e `POS_Q \ POS_A` (as que `Q` acha e `A` nao achava — o objetivo nao as pede, elas
existem independentemente disso, e omiti-las seria silenciar).

### 1.8 As grades e a nao-independencia

As 25 sao as de `RES-T-114`, definidas em codigo no instrumento congelado (`G1`, `G2`, `G3`,
`S`, `GRADES`). **Nao acrescento grade e nao removo nenhuma.** `G2` esta contido em `G3`; `S_k`
sao janelas deslizantes de 5 instantes de `G3` com 4 dos 5 comuns as vizinhas.

**Reporto `POS_Q` e a intersecao como FAMILIA** (`RC-T-107` achado 1): janelas DISTINTAS e
EPISODIOS distintos, nunca como medicoes independentes. **Uma intersecao de 12 janelas pode ser
um episodio so**, e se for, isso vai dito no mesmo paragrafo que o numero.

O programa repete a conferencia contra o conjunto `DEFINIDOR` e imprime o resultado; `RES-T-114`
secao 2.2 registra colisoes: NENHUMA.

### 1.9 N1 — o nulo, o poder, e o que ele NAO decide

**Construcao.** Em cada grade, embaralho os sete `s(W,t)` **entre os `W`, dentro de cada
instante `t` separadamente** — preserva a marginal por instante e destroi so a associacao entre
`W` e a grandeza. **`n`, e portanto `C1`, ficam REAIS.** Recomputo `Q` e o argmax de `Q`.

- **`theta` por grade** = fracao de seeds em que `argmax_Q` cai num `W` que `C1` reprova. **Essa
  fracao E O PODER**: se sob o nulo o argmax quase nunca cai num `W` reprovado, entao cair no
  dado real diz pouco;
- **`delta` por grade** = indicador real (0 ou 1) menos `theta`;
- **`SEEDS = 200`**, o valor ja no instrumento congelado (linha 24). Declarado antes de rodar:
  200 seeds resolvem no maximo o percentil `1 - 1/200 = p99,5`, o que cobre um limiar p99;
- **limiar de poder, declarado antes de rodar:** considero o teste informativo numa grade se
  `theta` estiver em `[0,05; 0,95]`. Fora disso a grade e quase determinada pelo nulo e o
  resultado real nela nao discrimina — e as **5 grades saturadas terao `theta = 0,000` por
  construcao**, nao por medicao, porque `C1` nao reprova nenhum `W` la;
- **nulo do meu criterio de sucesso:** para cada seed, computo `POS_Q^nulo` e a sua intersecao
  com `POS_A`, e publico a distribuicao de `|POS_A ∩ POS_Q^nulo|` sobre os 200 seeds — media,
  desvio, min, max, e a **fracao de seeds em que ela e `<= 11`**, que e a probabilidade de eu
  satisfazer o meu criterio de sucesso por acaso.

**O RECUO OBRIGATORIO, e ele e vinculante.** `RC-T-116` achado 2 (`maior`, aberto) mede que um
`delta` construido assim **nao** discrimina entre *"`C1` interage com a selecao"* e *"a regua
quebra justamente onde `C1` corta"*, porque o nulo destroi exatamente a associacao `W`-`s` que
a explicacao rival identifica como o mecanismo — logo `delta > 0` e **predito** por ela e nao a
exclui. **O mesmo vale integral para o meu `delta` sobre `Q`.** O que separa as duas leituras
nesta tarefa e **a mudanca de estatistica**, nao o nulo, e nenhum numero de N1 pode ser
apresentado como se separasse.

### 1.10 Os controles do papel secao 4 que NAO se aplicam

Nao ha medicao de dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`,
nem qui-quadrado. Portanto shuffle-como-controle-de-marginal, jitter `sigma = 0,1` e
sensibilidade a binning **nao se aplicam**, e digo isso em vez de omitir. O piso de 20 seeds
para dado sorteado se aplica e esta excedido (200).

### 1.11 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-118 -->$/p' research/tarefas/T-118/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.12, **abaixo** da sentinela e portanto fora da regiao
hasheada — um hash impresso dentro da propria regiao que ele autentica nao pode ser reproduzido
por receita nenhuma, que e a forma exata do defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-118 -->

### 1.12 Valor do congelamento

**`c6c9e25ca21772913b8eb0b4462dfd4f2c2b334a10d2300583a85b57ff06dd63`**, sobre as **269 linhas**
da regiao delimitada, obtido pela receita da secao 1.11 **antes** de o arquivo
`outbox/codigo/medir-c1-q-selecao.js` existir — no instante do congelamento a `outbox/` continha
`resultado.md` e mais nada, e o `ls` esta no ledger desta rodada. A transicao para `executando`
e de `2026-08-27T05:46Z`; o `sha256` do programa esta publicado na secao 2.

## 2. Instrumento e ground truth (papel, secao 3)

**Programa:** `outbox/codigo/medir-c1-q-selecao.js`, `sha256`
`4218c32dba2b18e199553404f55d1313e7a3620fab283ecf5b4be77adc885397`, 33.040 B.
**Saida bruta:** `outbox/tabelas/medicao.txt`, `sha256`
`8d816bf19ffc748705e8315454e05f8c7026347a64bd6d9738605d7a851935aa`, 810 linhas, 60.116 B.
**Ambiente:** Node.js v26.7.0, Windows 11, execucao unica, determinista (o unico sorteio e
`mulberry32` com seeds `1..200` fixos). Reproduzir e rodar
`node research/tarefas/T-118/outbox/codigo/medir-c1-q-selecao.js`.

As linhas 1 a 214 do programa sao copia verbatim de `medir-c1-selecao.js` de T-116
(`4999e06e...`), com a unica excecao do cabecalho de comentario. O que muda esta listado no
proprio cabecalho e em nenhum outro lugar.

### 2.1 ANOMALIA DE PROCESSO — a primeira versao do programa falhou o ground truth, e digo isso antes de qualquer numero

A minha primeira tentativa de programa **reescreveu** `vazaoAsOf` e `carregarCadeiaCongelada`
em vez de copia-los do instrumento congelado. Ela rodou, produziu uma tabela de aparencia
perfeitamente normal, e **falhou o ground truth: 21 celulas iguais de 82**. Os estados de
gargalo sairam `bloqueada` nos cinco instantes onde os publicados sao
`criada / criada / criada / contexto_pendente / contexto_pendente`.

Registro por tres razoes:

1. **a regra do papel secao 3 funcionou exatamente como projetada.** Nenhum numero daquela
   execucao entrou aqui. Se o ground truth nao fosse obrigatorio no output, eu teria publicado
   25 tabelas erradas com uma intersecao inventada;
2. **a causa foi minha e e nomeavel:** a cadeia congelada guarda, por linha,
   `id, timestamp, destino` — o estado em que a tarefa **entrou** naquele instante —, e a
   duracao de um estado e do evento que entra nele ate o proximo. Eu li `destino` como se
   fosse "o estado durante o intervalo" e ordenei o `gargalo` por
   `janela[10].media_recente_horas` em vez de pelo tempo total acumulado. Duas trocas, ambas
   silenciosas, ambas dentro de uma funcao que as Instrucoes mandavam copiar e nao reescrever;
3. **e evidencia a favor do desenho do bundle**, nao contra: a fonte normativa estava no
   bundle, congelada e correta, e o conserto foi voltar a ela.

A correcao foi extrair `head -214` do instrumento congelado e escrever so o que muda por cima.
**Nao ha numero desta entrega que venha da versao defeituosa.**

### 2.2 Ground truth — 82 de 82 celulas identicas

| W (d) | `n` obtido | pub | cob. med. | pub | `A` | pub | **`Q`** | **pub** | `m` | pub | `mediana_t n` | pub | `C1` | pub |
|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|
| 0,5 * | 6/6/0/0/0 | idem | 0,000 | 0,000 | 3,2 | 3,2 | **1,71** | **1,71** | 2 | 2 | 0 | 0 | ABAIXO | ABAIXO |
| 1 | 9/14/6/0/0 | idem | 0,059 | 0,059 | 2,7 | 2,7 | **1,74** | **1,74** | 3 | 3 | 6 | 6 | ABAIXO | ABAIXO |
| 2 | 18/23/20/6/0 | idem | 0,198 | 0,198 | 8,2 | 8,2 | **3,75** | **3,75** | 4 | 4 | 18 | 18 | ok | ok |
| 3 | 28/32/29/21/6 | idem | 0,287 | 0,287 | 9,1 | 9,1 | **3,13** | **3,13** | 5 | 5 | 28 | 28 | ok | ok |
| 5 | 36/47/48/44/36 | idem | 0,450 | 0,450 | 1,8 | 1,8 | **1,07** | **1,07** | 5 | 5 | 44 | 44 | ok | ok |
| 7 | 56/69/56/54/50 | idem | 0,554 | 0,554 | 2,0 | 2,0 | **1,60** | **1,60** | 5 | 5 | 56 | 56 | ok | ok |
| 10 | 77/91/88/77/76 | idem | 0,871 | 0,871 | 2,5 | 2,5 | **2,15** | **2,15** | 5 | 5 | 77 | 77 | ok | ok |

**82 celulas conferidas, 82 iguais, 0 divergentes.** Os cinco estados de gargalo tambem
conferem. **Isto nao e corroboracao independente**: as 68 celulas de T-114 ja foram
reproduzidas tres vezes antes desta e as 14 de `C1` uma vez, e o meu programa herda o
instrumento delas por copia. Reproduzir era obrigacao; falhar seria que era resultado — e
falhou uma vez, secao 2.1.

Nota de leitura, e ela ja aponta para a secao 7: na grade primaria o **argmax de `Q` e
`W = 2d`** enquanto o **argmax de `A` e `W = 3d`**. Os dois sao admissiveis por `C1`, entao a
grade primaria continua sendo o ponto de partida e nao um resultado (`RES-T-106` secao 4) — mas
os dois argmax **ja discordam** no unico ponto onde os dois estao publicados.

### 2.3 As grades, conferidas em codigo contra o conjunto definidor

25 grades, 21 instantes definidores testados, **colisoes: NENHUMA** — reproduz `RES-T-114`
secao 2.2.

### 2.4 Cross-check contra as duas colunas publicadas

O pre-registro 1.1 obriga: cruzar as tabelas publicadas e conferencia, e divergencia e anomalia.

- **`POS_A` recomputado do zero pelo meu programa**, a partir da cadeia congelada:
  `G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` — **14 grades, identicas as
  publicadas em `RES-T-116` secao 3.1**, sem sobra nem falta;
- **grades saturadas** medidas: `G1, S18, S19, S20, S21` — **as mesmas 5** de `RES-T-116`
  secao 3;
- **N0**: contiguo 25 de 25, sufixo 25 de 25, prefixo 5 de 25, `mediana_t n` nao-decrescente
  25 de 25 — **identico a `RES-T-116` secao 4**;
- **`OP-450`**: `C1` admite um `W` com `n = 0` em algum instante em **11 pares (grade, W), em 7
  grades** — reproduz `RES-T-116` secao 7.2 exatamente;
- **conferencia dedutiva** das Instrucoes secao 11: `S19` e `S20` sao saturadas, logo nao podem
  estar em `POS_Q`. **Nao estao.** Se estivessem, haveria bug.

**Zero divergencias em todas as conferencias acima.** O filtro `C1` esta reproduzido; o que
muda daqui para a frente e so a estatistica.

## 3. O resultado — o criterio de morte DISPARA

| quantidade | valor | quais |
|---|--:|---|
| `POS_A` (entrada, `RES-T-116` secao 3.1, recomputado e conferido) | 14 | `G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` |
| **`POS_Q`, leitura (a) `C1` puro — GOVERNANTE** | **14** | `G3, S1, S5, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| `POS_Q`, leitura (b) `C1` mais a guarda | 14 | as mesmas 14 |
| **INTERSECAO** | **12** | `G3, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| `POS_A` menos `POS_Q` — **as que NAO sobrevivem** | **2** | `S9`, `S10` |
| `POS_Q` menos `POS_A` — as que `Q` acha e `A` nao achava | 2 | `S1`, `S5` |

> **VEREDITO: a intersecao e 12. O criterio de morte exige `>= 12`. ELE DISPARA, e a tarefa
> FALHA.**

As leituras (a) e (b) **coincidem grade a grade** — a guarda `m < 3` nao acrescentou nem tirou
nenhuma grade, e digo isso em vez de deixar a coincidencia implicita.

### 3.1 As minhas duas predicoes foram FALSEADAS, e as duas contra mim

- **P1 predizia intersecao `<= 11`. Medido: 12.** Falseada por uma unidade;
- **P2 predizia que as 11 grades com `min_t s = 0,1` cairiam em maioria (`<= 5` sobrevivendo).
  Medido: sobrevivem 9 de 11** — `G3, S8, S11, S12, S13, S14, S15, S16, S17`. Falseada, e por
  larga margem. A segunda metade de P2 acertou (`S6`, `S7`, `S22`, as tres sem o piso,
  sobrevivem 3 de 3), mas ela era a metade facil;
- **o meu criterio de sucesso (`intersecao <= 11`) NAO foi satisfeito.**

Nao ha releitura que me salve e nao vou procurar uma: a leitura governante foi pre-registrada
nas Instrucoes secao 6 **antes** de eu medir, e foi escolhida justamente por ser a que dispara
mais facilmente. Ela disparou.

### 3.2 O que sai por que — o mecanismo das duas que caem

Somente `S9` e `S10` deixam de ser positivas, e as duas caem **pela razao exata que
`RES-T-116` secao 7.1 previa**:

| grade | `argmax_A` | `A` | `min_t s` de `A` | `argmax_Q` | `Q` | `C1` admite `argmax_Q`? |
|---|--:|--:|--:|--:|--:|:-:|
| `S9` | 1 | 32,0000 | **0,1** | 3 | 7,8667 | **SIM** — sai de `POS_Q` |
| `S10` | 1 | 32,0000 | **0,1** | 3 | 7,8667 | **SIM** — sai de `POS_Q` |

Em `S9` a serie de `s` em `W = 1d` e `2 / 2,7 / 3,2 / 0,1 / —`: um unico valor no piso de
resolucao leva `A` a `32,0000` e faz de `W = 1d` o argmax, e `C1` reprova `1d`
(`mediana_t n = 4`). Sob `Q`, aquele unico `0,1` nao move o quartil inferior (`p25 = 1,4`), o
argmax migra para `W = 3d`, que `C1` **admite**, e a grade sai. Identico em `S10`.

**Este e o efeito que a tarefa foi criada para procurar, e ele existe — em 2 grades das 14.**

### 3.3 As duas que entram, e a margem delas e fina

`S1` e `S5` nao eram positivas sob `A` e sao sob `Q`, as duas com `argmax_Q = 0,5d`, que `C1`
reprova:

| grade | `argmax_Q` | `Q(argmax)` | melhor `W` admissivel | `Q` dele | razao |
|---|--:|--:|--:|--:|--:|
| `S1` | 0,5 * | 1,5556 | 2 | 1,4412 | **1,0794** |
| `S5` | 0,5 * | 1,2308 | 3 | 1,2143 | **1,0136** |

**`S5` decide-se por 1,4% na quarta casa de `Q`**, e `S1` por 7,9%. Registro contra o meu
proprio resultado: se o objetivo tivesse pedido o tamanho de `POS_Q` em vez da intersecao,
duas das 14 seriam praticamente empates. **Elas nao afetam a intersecao** — nenhuma das duas
esta em `POS_A` —, mas afetam o `14` de `POS_Q`, e por isso vao ditas.

### 3.4 A intersecao de 12 e ela mesma de margem fina, e a grade critica tem nome

O veredito e `12 >= 12`: **uma unica grade a menos e o criterio nao dispararia.** Entao mecho
a distancia de cada uma das 12 ate deixar de ser positiva — a razao entre `Q` do argmax e o
melhor `Q` entre os `W` que `C1` admite. Razao proxima de 1 quer dizer que a grade quase troca
de lado. **Isto e POST-HOC** (nao estava pre-registrado) e nao muda o veredito:

| grade | `argmax_Q` | `Q(argmax)` | melhor admissivel | `Q` dele | razao |
|---|--:|--:|--:|--:|--:|
| **`S8`** | 1 | 1,9286 | 3 | 1,8667 | **1,0332** |
| `G3` | 1 | 34,0417 | 2 | 30,2222 | 1,1264 |
| `S15` | 3 | 1,1892 | 5 | 1,0394 | 1,1441 |
| `S6` | 0,5 * | 2,4615 | 3 | 1,9333 | 1,2732 |
| `S7` | 0,5 * | 2,7755 | 3 | 1,8667 | 1,4868 |
| `S16` | 2 | 2,9835 | 5 | 1,0551 | 2,8277 |
| `S17` | 3 | 5,2973 | 10 | 1,8767 | 2,8227 |
| `S22` | 0,5 * | 4,3089 | 1 | 1,2107 | 3,5590 |
| `S11` | 2 | 4,8889 | 3 | 1,3409 | 3,6460 |
| `S14` | 2 | 48,0000 | 3 | 1,0795 | 44,4650 |
| `S12` | 2 | 88,0000 | 3 | 1,3409 | 65,6276 |
| `S13` | 2 | 79,2500 | 3 | 1,1364 | 69,7378 |

**`S8` e a grade critica: 3,3% de margem em `Q`.** Se `S8` tivesse trocado de lado, a
intersecao seria 11 e o criterio de morte **nao** dispararia. Digo isto porque `RC-T-116`
achado 1 mediu exatamente esse tipo de fragilidade contra a entrega-mae, e seria incoerente
aplicar a licao so aos outros.

### 3.5 O que essas 12 NAO sao

- **Nao sao 12 achados.** `S6..S17` sao janelas deslizantes de `G3` com 4 dos 5 instantes
  comuns as vizinhas, e `G3` contem todas. Janelas DISTINTAS na intersecao: **12**;
  **EPISODIOS distintos: 2** — o bloco contiguo `S6..S17` menos os dois buracos `S9` e `S10`
  (que sao vizinhos e formam um so corte), mais `S22`. `G3` nao e um terceiro episodio: e a
  grade que contem o primeiro. Reportado como familia, como `RC-T-107` achado 1 obriga;
- **nao sao uma taxa.** `12/14` nao e uma frequencia sobre unidades independentes;
- **o transiente esta dentro.** `S15`, `S16` e `S17` caem nos indices 15 a 21 de `G3`, dentro
  da janela que `RC-T-114` achado 1 caracteriza como **transiente de retomada** de uma parada
  de `64,04 h` — backlog drenando, nao fila chegando. Uso a caracterizacao do parecer e nao a
  de `RES-T-114` secao 7.5.

## 4. N0 — controle de estrutura, dedutivo

| medida | resultado | comparacao |
|---|---|---|
| admissivel por `C1` contiguo | 25 de 25 | identico a `RES-T-116` secao 4 |
| admissivel por `C1` sufixo | 25 de 25 | identico |
| admissivel por `C1` prefixo | 5 de 25 | identico (as 5 saturadas) |
| `mediana_t n` nao-decrescente em `W` | 25 de 25 | identico |
| grades degeneradas | 0 | identico |
| grades saturadas | 5 (`G1, S18, S19, S20, S21`) | identico |
| **`argmax_Q` igual a `argmax_A`** | **20 de 25** | novo |
| divergencia `Q` cheia contra `Q` a duas casas no argmax | **0 de 25** | novo |
| corte ESTRITAMENTE a esquerda do `argmax_Q` | 9 de 25 | novo |
| corte a esquerda OU IGUAL ao `argmax_Q` | 11 de 25 | novo |

Como `C1` nao mudou, as seis primeiras linhas sao **conferencia** e nao resultado, e e ai que a
reproducao se mostra: batem todas.

**`RC-T-116` achado 3, atendido.** Aquele parecer mede que a linha *"corte a esquerda do
argmax"* do instrumento de T-116 contava `11` onde estritamente a esquerda eram `9`, porque o
teste era `<=` e nao `<`. Publico **as duas contagens separadas** — 9 estritamente, 11
inclusive — em vez de herdar o defeito ou de corrigi-lo em silencio.

**A decisao de arredondamento de `Q` (pre-registro 1.4) ficou SEM USO.** A precisao cheia e a
de duas casas dao o mesmo argmax em 25 de 25 grades e o mesmo segundo colocado em 25 de 25.
Dediquei um paragrafo do pre-registro a escolher qual governa, e a escolha nao chegou a ser
exercida. Digo isso para que ninguem leia a secao 1.4 como se tivesse trabalhado.

**`argmax_Q` difere de `argmax_A` em 5 das 25 grades.** Quatro delas trocam o LADO do veredito
— `S1` e `S5` entram em positivo, `S9` e `S10` saem. Trocar a estatistica muda o argmax em
poucas grades, e muda o veredito em ainda menos.

## 5. N1 — o modelo nulo, o poder, e o que ele NAO decide

`theta` por grade = fracao de 200 seeds em que o `argmax_Q` sob permutacao de rotulo cai num
`W` que `C1` reprova, com `n` e `C1` reais.

- **`theta` sobre as 25 grades: media `0,2544` mais ou menos `0,1830`; min `0,000`; max
  `0,585`;**
- **`delta` medio (real menos `theta`): `+0,3056`;**
- **grades NAO informativas** (`theta` fora de `[0,05; 0,95]`, o limiar do pre-registro 1.9):
  **5** — `G1`, `S18`, `S19`, `S20`, `S21`, com `theta = 0,000`.

### 5.1 O `theta = 0,000` das cinco e por construcao, nao por medicao

Sao exatamente as 5 grades saturadas. Onde `C1` admite os sete `W`, o conjunto dos reprovados
e vazio e o argmax permutado **nao pode** cair num `W` reprovado: `theta = 0` sai da
aritmetica, nao do dado. Elas entram na media e a puxam para baixo. **A media de `theta` sobre
as 20 grades informativas e `0,3180`**, e reporto as duas em vez de escolher a que me convem.

### 5.2 O RECUO — `delta` nao decide o que esta em jogo, e o parecer que diz isso nomeia esta tarefa

`RC-T-116` achado 2 (`maior`, **aberto**) mede que um `delta` construido assim nao discrimina
entre *"`C1` interage com a selecao"* e *"a regua quebra justamente onde `C1` corta"*, porque
o nulo destroi exatamente a associacao entre `W` e `s` que a explicacao rival identifica como
o mecanismo — um `delta` positivo e **predito** pela rival, nao excluido por ela.

**Isso vale integral para o meu `delta = +0,3056`, e eu o repito porque a tentacao aqui e
maior:** o meu `delta` e sobre `Q`, e seria comodo apresentar *"o efeito sobrevive sob uma
estatistica insensivel ao minimo, e ainda por cima bate o nulo"*. A secao 7.1 abaixo mostra que
a premissa dessa frase e falsa em parte das grades. **O que separa as duas leituras nesta
tarefa e a troca de estatistica, nao o nulo**, e nenhum numero de N1 deve ser lido como se
separasse.

### 5.3 A distribuicao da intersecao sob o nulo

Pre-registrada em 1.9, e e o que `RC-T-114` achado 2 obriga para qualquer limiar:

- intersecao sob o nulo, 200 seeds: **media `5,290` mais ou menos `1,930`; min `1`; max `11`**;
- **fracao de seeds em que o meu criterio de sucesso (`<= 11`) seria satisfeito POR ACASO:
  `1,0000`** — isto e, **em 200 de 200 seeds**. O meu criterio de sucesso era satisfeito pelo
  nulo em toda realizacao, e portanto **nao valia quase nada como criterio**. Publico o numero
  ao lado do carimbo, como o achado obriga, e ele e contra mim: o criterio que eu nao satisfiz
  era um criterio que o acaso satisfaria sempre;
- fracao de seeds em que o criterio de MORTE (`>= 12`) dispararia sob o nulo: **`0,0000`** —
  0 de 200. O valor observado, 12, esta **fora** da faixa inteira do nulo (max 11).

**Ressalva obrigatoria:** as 25 grades nao sao independentes (`G2` contido em `G3`; `S_k`
deslizantes com 4 de 5 instantes comuns), entao os dois numeros sao indicativos e **nao sao um
teste** (`RC-T-107` achado 1).

## 6. Os controles do papel secao 4 que NAO se aplicam

Nao ha medicao de dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`,
nem qui-quadrado. Shuffle-como-controle-de-marginal, jitter `sigma = 0,1` e sensibilidade a
binning **nao se aplicam**, e digo isso em vez de omitir. O piso de 20 seeds para dado sorteado
se aplica e esta excedido: 200.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 `Q` TAMBEM e uma divisao pelo piso de resolucao — em 3 das 12 grades da intersecao

**Este e o achado mais importante desta rodada, e ele corre contra a premissa da propria
tarefa.**

`T-118` existe porque `RES-T-116` secao 7.1 propos `Q` como a estatistica *"insensivel ao
minimo"*. Medido aqui: **`Q` e insensivel a UM valor no piso de resolucao, e nao e insensivel
a DOIS.**

Para cada grade, a serie de `s` do `argmax_Q`, onde cai o quartil inferior, e quantos dos
valores validos estao em `0,1 h`:

| grade | `argmax_Q` | serie `s` do argmax | `p25` | `p75` | `Q` | valores em `0,1` | na intersecao |
|---|--:|---|--:|--:|--:|--:|:-:|
| **`S12`** | 2 | `8,8 / 7,4 / 9,5 / 0,1 / 0,1` | **`0,1000`** | 8,8000 | **88,0000** | **2 de 5** | **sim** |
| **`S13`** | 2 | `7,4 / 9,5 / 0,1 / 0,1` | **`0,1000`** | 7,9250 | **79,2500** | **2 de 4** | **sim** |
| **`S14`** | 2 | `9,5 / 0,1 / 0,1` | **`0,1000`** | 4,8000 | **48,0000** | **2 de 3** | **sim** |
| `S8` | 1 | `1,4 / 2 / 2,7 / 3,2 / 0,1` | 1,4000 | 2,7000 | 1,9286 | 1 de 5 | sim |
| `S11` | 2 | `1,8 / 8,8 / 7,4 / 9,5 / 0,1` | 1,8000 | 8,8000 | 4,8889 | 1 de 5 | sim |
| `S15` | 3 | `8,8 / 8,8 / 7,4 / 9,5 / 0,1` | 7,4000 | 8,8000 | 1,1892 | 1 de 5 | sim |
| `S17` | 3 | `7,4 / 9,5 / 0,1 / 39,2 / 50,5` | 7,4000 | 39,2000 | 5,2973 | 1 de 5 | sim |
| `S16` | 2 | `0,1 / 48,2` (m = 2) | 12,1250 | 36,1750 | 2,9835 | 1 de 2 | sim |
| `G3` | 1 | 19 valores validos | 1,2000 | 40,8500 | 34,0417 | 1 de 19 | sim |
| `S6` | 0,5 * | `1,5 / 1 / 1,3 / 3,2 / 4` | 1,3000 | 3,2000 | 2,4615 | **0 de 5** | sim |
| `S7` | 0,5 * | `1 / 1,3 / 3,2 / 4` | 1,2250 | 3,4000 | 2,7755 | **0 de 4** | sim |
| `S22` | 0,5 * | `44,2 / 42 / 8 / 10,5` | 9,8750 | 42,5500 | 4,3089 | **0 de 4** | sim |

**O que era esperado:** que `Q`, sendo razao de quantis, nao fosse movida por um valor no piso.
**O que foi observado:** que em `S12`, `S13` e `S14` o proprio `p25` **vale `0,1000`**, e `Q` e
literalmente `P75` dividido por `0,1` — a mesma divisao pelo piso que `A` fazia, deslocada do
minimo para o quartil. **Por que e estranho:** porque a tarefa inteira supoe que `Q` nao faz
isso, e a suposicao esta escrita no `objetivo` (*"`Q = P75/P25` ... insensivel ao minimo"*).

**O teste que distingue bug de fenomeno, e ele e aritmetico e eu o fiz:** com quantil tipo 7
sobre `m` pontos, `p25` cai na posicao `h = (m-1)/4` do vetor ordenado. Para `m <= 5` isso da
`h <= 1`, entao **`p25` pousa no piso sempre que ao menos DOIS dos `m` valores validos estao em
`0,1`**, e nunca quando so um esta. Confere com a tabela em 12 de 12 casos: as tres com dois
valores no piso tem `p25 = 0,1000`; as cinco com um valor no piso tem `p25` entre `1,4` e
`7,4`; as tres com zero tem `p25` entre `1,225` e `9,875`. **Nao e bug: e a aritmetica do
estimador com amostra de tamanho 3 a 5.**

`S16` e a excecao aparente e nao e excecao: tem **1 de 2** valores no piso, mas com `m = 2` o
quantil interpola (`p25 = 0,1 + 0,25 x (48,2 - 0,1) = 12,125`), e por isso escapa. Uma amostra
de dois pontos nao tem quartil no sentido usual, e `RES-T-116` secao 7.1 ja registrava `S16`
com `m = 2`.

**Isto corta nos dois sentidos, e os dois vao ditos:**

- **contra o resultado:** das 12 grades da intersecao, **3 sobrevivem sob um `Q` que e ele
  proprio uma divisao pelo piso de resolucao**. Se a pergunta for *"o efeito sobrevive a uma
  regua que nao quebra no piso?"*, a resposta honesta e **9 de 14**, e `9 < 12`;
- **a favor do resultado, e este e o lado que sustenta o veredito:** **9 das 14 sobrevivem com
  `p25` limpo**, entre elas `S6`, `S7` e `S22`, que nao tem valor nenhum no piso, e `G3`, que
  tem 1 em 19. O efeito **nao** e inteiramente artefato da regua;
- **e nao me autoriza a escapar do criterio de morte.** A quantidade pre-registrada e a
  intersecao, ela vale 12, o limiar e 12. O `9 de 14` e **post-hoc**: eu o construi depois de
  ver o numero. Vai como anomalia e como proposta de tarefa, **nunca** como veredito
  alternativo. Trocar de metrica depois de ver o resultado e exatamente o vicio que o
  pre-registro existe para impedir, e o fato de a troca me favorecer e a razao de eu nao a
  fazer.

### 7.2 A borda 2 do pre-registro OCORREU — `Q` indefinido em 5 grades

`Q` indefinido (`m = 0`, nenhum instante com `s` nao nulo) ocorreu em **5 grades e 8 pares
(grade, `W`)**: `S11`:{0,5}, `S12`:{0,5}, `S13`:{0,5 e 1}, `S14`:{0,5 e 1}, `S15`:{0,5 e 1}.
Pela convencao pre-registrada em 1.5, esses `W` ficam fora da ordenacao e nao podem ser argmax.
**A convencao trabalhou**, ao contrario da de 1.4.

**A borda 1 (`Q` infinito, `p25 = 0`) NAO ocorreu** em nenhuma das 25 grades, e digo isso em
vez de deixar a convencao parecer que trabalhou. Note a proximidade desconfortavel com a secao
7.1: `p25 = 0` daria `Infinity` e o `W` seria **silenciosamente descartado** da ordenacao;
`p25 = 0,1` da `88` e o `W` vira **argmax**. **A distancia entre ser descartado e ser escolhido
e um decimo de hora**, e qual dos dois acontece depende de `horas()` arredondar para `0,0` ou
para `0,1`.

### 7.3 A borda 3 nao ocorreu e a borda 4 ocorreu

Nenhuma grade degenerada (`C1` reprova os sete `W`): 0 de 25, como em T-116. Saturadas: 5, as
mesmas 5. Nenhuma das duas e resultado — `C1` esta fixo — e ambas sao conferencia.

### 7.4 As duas grades que saem sao grades em que o gargalo troca

`RC-T-116` achado 4 mede que o gargalo troca de estado dentro de 5 das 14 grades positivas e
que `RES-T-116` nunca reportou isso por grade. Nesta entrega a linha `gargalo por instante`
esta impressa em **todas as 25 grades** da saida bruta. E as duas grades que saem de `POS_Q`
sao das que trocam: `S9` vai `criada / criada / criada / contexto_pendente / contexto_pendente`
e `S10` vai `criada / criada / contexto_pendente / contexto_pendente / contexto_pendente`.

**Nao afirmo que uma coisa causa a outra.** Afirmo que estao juntas nas duas unicas grades que
mudam de lado nessa direcao, que ninguem mediu se a coincidencia e sistematica, e que com duas
grades nao ha como medir.

### 7.5 A grade primaria ja discordava, e ninguem tinha olhado

No unico ponto em que `A` e `Q` estao os dois publicados — a grade primaria, do conjunto
definidor — o argmax de `Q` e `W = 2d` e o de `A` e `W = 3d`. Os dois sao admissiveis por `C1`,
entao a discordancia nao tinha consequencia e passou em branco. Os dois valores estao em
`RES-T-106` secao 4 e em `RES-T-107` secao 3.2 desde que as duas entregas existem; a **soma**
deles — que os argmax discordam — nao aparece em nenhuma das duas.

### 7.6 O resultado positivo de `RES-T-114` fica LIMPO do artefato da secao 7.1, e isso nao era pergunta minha

`RES-T-114` secao 3.1 mede que o argmax de `Q` e inadmissivel por `C2` em `S19` e `S20`, e esse
e o unico resultado positivo daquela entrega. A secao 7.1 acima poe sob suspeita qualquer
argmax de `Q` cujo `p25` esteja no piso de resolucao, entao o mesmo teste alcanca `S19` e `S20`.
Medido aqui, na mesma passagem:

| grade | `argmax_Q` | serie `s` do argmax | `p25` | `p75` | `Q` | valores em `0,1` |
|---|--:|---|--:|--:|--:|--:|
| `S19` | 10 | `7,4 / 13,7 / 17,8 / 25 / 25` | 13,7000 | 25,0000 | 1,8248 | **0 de 5** |
| `S20` | 10 | `13,7 / 17,8 / 25 / 25 / 25` | 17,8000 | 25,0000 | 1,4045 | **0 de 5** |

**Zero valores no piso nas duas.** O positivo de `RES-T-114` nao e do tipo que a secao 7.1
derruba. Registro porque o achado 7.1 alcanca aquela entrega por construcao e seria omissao
levantar a suspeita e nao dizer que, medida, ela nao pega — e porque `S19` e `S20` sao janelas
de `10d`, com `m = 5` cheio, que e o regime oposto ao das tres grades contaminadas
(`m` de 3 a 5 e `W = 2d`).

## 8. O que a medicao NAO autoriza a concluir

- **nao autoriza dizer que `C1` deva permanecer no criterio `C`.** Mede que a interacao entre
  `C1` e a selecao sobrevive a troca de `A` por `Q` em 12 das 14 grades; nao mede se a selecao
  que `C1` produz e melhor. *"Qual `W` e o certo"* nao esta nesta tarefa e nao tem criterio
  publicado que o decida;
- **nao autoriza dizer que `C1` deva sair.** Nenhum numero aqui e sobre a qualidade da selecao;
- **nao autoriza dizer que a anomalia 7.1 de `RES-T-116` estava errada.** Ela estava certa
  sobre `A` — `S9` e `S10` caem exatamente pelo mecanismo que ela nomeou — e errada so sobre a
  **suficiencia** do remedio que propos. Sao coisas diferentes e a diferenca vai dita;
- **nao autoriza ler `12/14` como taxa.** As 25 grades nao sao independentes e as 12 sao **2
  episodios** (secao 3.5);
- **nao autoriza tratar `9 de 14` como o resultado.** E quantidade post-hoc (secao 7.1);
- **nao autoriza conclusao sobre instantes posteriores a `2026-08-26T14:05:36,457Z`**, que nao
  existem no dado congelado;
- **nao autoriza nada sobre o piso `10`.** Ele ficou fixo aqui. `RC-T-116` achado 1 mede que a
  contagem de referencia varia de 9 a 15 entre os pisos 9 e 11, e `T-119` e quem varre;
- **nao autoriza nada sobre `C2`.** T-118 nao mediu `C2` e `RES-T-113` e `RC-T-113` foram
  deliberadamente excluidos do bundle (manifesto, Exclusoes).

## 9. Classificacao (papel, secao 8)

**Estado de execucao: `falhou`.** E `falhou` **por criterio de morte pre-registrado**, nao por
erro: a execucao foi valida, o ground truth reproduziu 82 de 82, todas as conferencias
cruzadas bateram, e a quantidade que o criterio nomeia foi medida e vale **12**, contra um
limiar de **12**.

**Rigor alcancado: R2.** Uma cadeia congelada, uma configuracao, replay determinista mais um
nulo de 200 seeds. Nao sobe a R3 porque nao ha segunda fonte de dados nem implementacao
independente: o meu programa herda o instrumento de T-116 por copia verbatim, e uma reproducao
que compartilha o codigo nao e reproducao independente.

**O que vale desta entrega, e e pouco e especifico:**

1. **a medicao da intersecao: `12` de `14`**, com `POS_Q` de tamanho 14 e composicao diferente,
   e as quatro grades que trocam de lado nomeadas (`S9`, `S10` saem; `S1`, `S5` entram). Isto
   e o que a tarefa pediu e e o que fecha a duvida de `RES-T-116` secao 7.1;
2. **a secao 7.1: `Q` nao e imune ao piso de resolucao quando dois de `m <= 5` valores caem
   nele**, com a regra aritmetica que diz exatamente quando (`h = (m-1)/4`). Isto **nao** foi
   pedido, corre contra a premissa da tarefa, e e o que eu levaria adiante;
3. **a anomalia de processo da secao 2.1**: o ground truth obrigatorio no output pegou uma
   implementacao errada que produzia tabelas de aparencia normal.

**O que NAO vale, e digo antes que alguem me credite:**

- **o meu criterio de sucesso nao valia nada**: o nulo o satisfazia em 200 de 200 seeds (secao
  5.3). Que eu nao o tenha satisfeito diz alguma coisa; que eu o tivesse satisfeito nao diria;
- **as minhas duas predicoes foram falseadas** (secao 3.1), e nem sequer eram apostas
  arriscadas: a secao 1.1 registra que as duas metades da resposta ja estavam publicadas neste
  bundle;
- **`delta = +0,3056` nao decide** entre as duas leituras (secao 5.2), por `RC-T-116` achado 2.

## 10. Limitacoes e o que ficou fora do escopo

- **o filtro esta sob dois pareceres bloqueantes abertos** (secao 0.1). Se `RC-T-106` ou
  `RC-T-072` derrubarem as suas origens, `C1` muda de definicao e este resultado cai junto;
- **o conjunto de referencia `POS_A` e instavel a um degrau do piso** (`RC-T-116` achado 1,
  aberto): 9 grades no piso 9, 14 no 10, 15 no 11. Todo numero desta entrega e do piso 10;
- **a intersecao de 12 esta a uma grade do limiar**, e a grade critica e `S8`, com 3,3% de
  margem em `Q` (secao 3.4). Uma grade a menos e o criterio nao dispararia;
- **3 das 12 tem `p25` no piso de resolucao** (secao 7.1). A leitura limpa e 9 de 14, e e
  post-hoc;
- **`S1` e `S5`, as duas novas positivas, decidem-se por 7,9% e 1,4%** (secao 3.3);
- **o regime e um transiente de retomada de uma parada de `64,04 h`** (`RC-T-114` achado 1), e
  `S15`, `S16`, `S17` vivem dentro dele;
- **nao ha reproducao independente.** O instrumento e copia verbatim; ver secao 9;
- **fora do escopo, por decisao de montagem e nao por esquecimento:** varrer o piso de `C1`
  (`T-119`); medir `C2`; refazer ou estender a perturbacao de `0,05 h` de `RES-T-115`; decidir
  se `C1` fica ou sai; comparar `A` e `Q` fora das 25 grades pre-registradas;
- **exclusoes do bundle que um critico deve olhar** (manifesto, secao Exclusoes): `medicao.txt`
  de T-116, `retrospectiva.js`, `RES-T-113` mais `RC-T-113`, `medir-c2-selecao.js`, `replay.js`,
  `varredura_w.txt`, `RES-T-047`. Nenhuma delas fornece numero usado aqui, e a montagem
  declarou o porque de cada uma. A que eu proprio olharia com mais cuidado e `medicao.txt` de
  T-116: ela traria a mediana de `n` por `W` por grade, e o meu cross-check do lado `C1` foi
  contra a tabela ja agregada de `RES-T-116` secao 3, nao contra os valores brutos.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**Estrutura abstrata:** *quando um instrumento discretiza a sua saida com um piso `p`, toda
estatistica que divide por um estimador de posicao baixa herda o piso — e o que muda de
estatistica para estatistica nao e SE ela herda, e QUANTAS observacoes no piso sao precisas
para que herde.* Para `A = max/min` basta **uma**; para `Q = P75/P25` com quantil tipo 7 e
`m <= 5` bastam **duas**; para um `P90/P10` bastariam mais. Trocar de estatistica move o
limiar, nao remove a doenca; o que a removeria e mudar a resolucao do instrumento ou exigir
`m` grande.

**Frentes candidatas:**

1. **qualquer outra razao de posicao sobre `media_recente_horas`** — a mesma `horas()`, o
   mesmo piso de `0,1 h`, e as mesmas amostras de 3 a 5 pontos. Custo real: baixo, e o mesmo
   replay. Risco de falsa analogia: **baixo**, porque e literalmente o mesmo instrumento e o
   mesmo dado;
2. **`C2` e a cobertura**, que e uma razao `n/total` e nao tem piso de arredondamento — a
   estrutura **nao** transfere para la, e dizer isso e parte do achado;
3. **o legado de teoria dos numeros**, onde constantes sao medidas como razoes sobre
   contagens discretizadas. Custo real: alto (corpus fora deste bundle, `C-043` esta sob
   `RC-C-043` com achado aberto). Risco de falsa analogia: **ALTO** — la o piso vem de
   truncamento de ponto flutuante e nao de arredondamento deliberado a uma casa, e as amostras
   sao de dezenas de pontos, nao de tres. **Nao proponho essa transferencia**; registro-a para
   que quem a quiser saiba que ela foi considerada e por que foi recusada.

**Transferencia gera hipotese, nao prova.** Nada aqui mede nenhuma das tres frentes.

## 12. Preflight

`npm run research:preflight` rodado ao final desta rodada; resultado registrado na transicao.

## 13. O que este resultado NAO afirma

Nao afirma que `C1` deva ficar ou sair. Nao afirma que `Q` seja melhor ou pior que `A`. Nao
afirma que a anomalia 7.1 de `RES-T-116` estivesse errada — afirma que o remedio que ela propos
e parcial. Nao afirma nada sobre o piso `10`, sobre `C2`, ou sobre instantes fora da cadeia
congelada. Nao promove claim, e nao pede promocao de nenhum.

**O registro desta falha e o que fecha a duvida que `RES-T-116` secao 7.1 deixou aberta**, que
e literalmente o que o `criterio_de_morte` diz que ela fecharia: a interacao entre `C1` e a
selecao **nao** e artefato do minimo de `A`. Sobrevive a troca de estatistica em 12 das 14
grades, e em 9 das 14 sob uma `Q` cujo quartil inferior nao toca o piso de resolucao.

## research/revisoes/RC-T-118-o-veredito-12-de-14-reproduz-byte-a-byte-e-sobrevive-a-guard.md

---
id: RC-T-118
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-118
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-118 — o veredito 12 de 14 reproduz byte a byte e sobrevive a guarda aplicada a ordenacao, mas a secao 7.5 afirma ineditismo falso contra a secao de RES-T-107 que ela mesma cita

## Contrato e execução

**O que a entrega promete.** Recomputar, sobre as MESMAS 25 grades pre-registradas e a mesma
cadeia congelada de T-114, quantas das 14 grades positivas de T-116 (medidas sob `A`) sobrevivem
quando a estatistica maximizada e `Q = P75/P25`, e reportar a intersecao. O `criterio_de_morte`
manda a tarefa **falhar** se a intersecao for `>= 12`.

**O que o artefato de fato mede.** Exatamente isso, e o mede bem. Conferido por mim, item a item:

- **reproducao**: reexecutei `outbox/codigo/medir-c1-q-selecao.js` (`sha256` `4218c32d...`,
  conferido) em Node v26.7.0. A saida reproduz `outbox/tabelas/medicao.txt` (`sha256`
  `8d816bf1...`, conferido) **byte a byte**, 810 linhas, em 0,26 s;
- **congelamento**: a receita da secao 1.11 reproduz o hash publicado na 1.12 —
  `c6c9e25ca21772913b8eb0b4462dfd4f2c2b334a10d2300583a85b57ff06dd63` sobre 269 linhas. O defeito
  que `RC-T-107` achado 3 nomeia (hash impresso dentro da regiao que ele autentica) **nao** se
  repete aqui: a sentinela esta acima do valor;
- **proveniencia**: a copia verbatim declarada confere. As linhas 16 a 198 de
  `medir-c1-selecao.js` de T-116 sao identicas as linhas 32 a 214 de `medir-c1-q-selecao.js`
  (o deslocamento de 16 linhas e o cabecalho novo, e a entrega declara a excecao);
- **o resultado**: reimplementei a ordenacao por `Q` por conta propria, a partir da tabela
  publicada por grade e nao do codigo da entrega, com a regra de desempate declarada (`W` menor)
  e o filtro `Number.isFinite`. Obtive `POS_Q = 14` e **intersecao = 12**, com as mesmas grades.
  O veredito e o que a entrega diz que e.

**A lacuna, e ela nao e sobre o numero.** A entrega e escrupulosa com a propria medicao e
descuidada com o **registro alheio**. Tres afirmacoes sobre o que outras entregas do seu proprio
bundle dizem estao erradas, e uma delas — a secao 7.5 — reivindica ineditismo para uma observacao
que e um desfecho nomeado da secao que ela cita. Nenhuma toca o `12`; todas tocam a quem pertence
o que foi achado.

## Achados

### Achado 1 — `maior`. A secao 7.5 afirma ausencia falsa contra `RES-T-107` secao 3.2, que e a secao que ela cita

*Medido.* A secao 7.5 se intitula *"A grade primaria ja discordava, e ninguem tinha olhado"* e
afirma:

> *"Os dois valores estao em `RES-T-106` secao 4 e em `RES-T-107` secao 3.2 desde que as duas
> entregas existem; a **soma** deles — que os argmax discordam — nao aparece em nenhuma das
> duas."*

`RES-T-107` esta congelada no bundle de T-118 (`sha256` `18d20c67...`, listada em
`prova-contexto.md`). Ela registra a discordancia em cinco lugares, um deles a propria secao 3.2:

| onde, em `RES-T-107` | o que diz |
|---|---|
| secao 3.2 | *"**O2 — argmax:** `A` = `3d`; `Q` = `2d`. **DIFERENTE**"* |
| secao 3.3 | linha `O2 — argmax` da tabela do criterio de morte: `diferente` na grade primaria |
| secao 7.2 | subsecao inteira: *"Na grade primaria, o argmax de `Q` e `W = 2d`"* |
| secao 8 | *"sob a forma media, os argmax de `A` e de `Q` na grade primaria diferem (`3d` contra `2d`)"* |
| secao 9 | atribui a diferenca, por medicao, a entrada dos `W` de `m <= 4` |

E *"ninguem tinha olhado"* e falso contra `RC-T-107` **achado 1** (`maior`, tambem no bundle),
que nao so olhou como mediu o que a discordancia vale: restrita a `m >= 5`, a grade primaria da
`A = [1,4,3,2]` e `Q = [1,4,3,2]` — **vetores identicos e o mesmo argmax `3d`** —, e a
discordancia vem **inteira** da entrada dos tres `W` de `m <= 4`.

*Por que e achado e nao implicancia.* Nao muda nenhum numero. Muda de quem e o achado, e a
entrega o lista sob *"anomalias"* como se fosse observacao nova sobre um ponto cego do registro.
O ponto nao era cego: era o desfecho `O2` de uma entrega e o achado 1 de um parecer `maior`.

*Menor conserto.* Reescrever a secao 7.5 para: *"a discordancia esta medida em `RES-T-107` secao
3.2 (desfecho `O2`) e `RC-T-107` achado 1 mede que ela desaparece restrita a `m >= 5`; o que esta
entrega acrescenta e que, sob `C1`, os dois argmax da grade primaria sao admissiveis e portanto a
discordancia continua sem consequencia de veredito"* — e trocar o titulo, que hoje afirma o
oposto do que o bundle contem.

### Achado 2 — `maior`. A secao 7.1 declara ineditismo maior do que tem: `RES-T-107` secao 4 ja mediu a nao-invariancia de `Q` e ja publicou a mesma aritmetica de indice

*Medido.* A secao 7.1 e apresentada como *"o achado mais importante desta rodada"*, que *"corre
contra a premissa da propria tarefa"*, e a secao 9 a lista como item 2 do que vale desta entrega.
Ela mede que `Q` nao e insensivel ao piso, e deriva a regra: quantil tipo 7 poe `p25` na posicao
`h = (m-1)/4`, logo `h <= 1` para `m <= 5`.

`RES-T-107` **secao 4** — congelada no mesmo bundle, e a entrega cita `RES-T-107` **duas vezes**
no documento inteiro, nenhuma delas a secao 4 — ja mediu isso, por perturbacao do minimo em tres
fatores, e ja publicou **a mesma aritmetica**, escrita `h = (m-1) * 0,25`:

1. *"`m >= 5`: `Q` e EXATAMENTE invariante ... entao `P25` nao toca a menor observacao"*;
2. *"`m = 4`: `Q` se move, e o movimento e LIMITADO. `h = 0,75`, entao `P25` ainda interpola com
   o minimo"* — `Q` anda 23% enquanto `A` cresce mil vezes;
3. *"`m = 2`: **nao ha robustez a ter**, e a guarda herdada e o que protege. **A guarda de
   `RES-T-106` secao 1.4 continua necessaria com `Q`**, e nao e substituida por ela."*

*O incremento real existe e e estreito, e e isto que o conserto tem de dizer:* `RES-T-107` mediu
a invariancia perturbando **um** valor, e concluiu `m >= 5` seguro. A secao 7.1 mede o caso que
aquilo nao cobre — em `m = 5` o indice e `h = 1` **exatamente**, logo `p25` **E** o segundo menor
valor, e **dois** valores no piso contaminam mesmo no regime declarado exatamente invariante.
`S12` (2 de 5 no piso) e a testemunha. Isso e novo; *"`Q` nao e insensivel ao minimo"* nao e.

*E ha uma consequencia concreta que a entrega perde ao nao ler a secao 4.* A secao 7.1 trata
`S16` como *"a excecao aparente e nao e excecao"*, porque com `m = 2` o quantil interpola
(`p25 = 12,125`) e a grade *"escapa"*. Mas `S16` **esta na intersecao de 12**, o seu `argmax_Q`
tem `m = 2` (serie `0,1 / 48,2`, e a janela e `[vacuo]` em 3 dos 5 instantes, `mediana_t n = 0`),
e `RES-T-107` secao 4 regime 3 diz exatamente que ali *"nao ha robustez a ter"*. Sob o criterio da
propria fonte normativa, `S16` nao escapa: e o regime menos protegido do conjunto. A *"leitura
limpa"* que a entrega publica como `9 de 14` e, sob esse criterio, `8 de 14`.

*Menor conserto.* Nao e remedir nada — o numero esta na tabela da propria secao 7.1. Acrescentar
a 7.1 a citacao de `RES-T-107` secao 4 com os tres regimes, reescrever a frase de ineditismo para
o caso `m = 5` com dois valores no piso, e acrescentar a `S16` a nota de que o seu `m = 2` e o
regime que a fonte normativa declara sem robustez — com a consequencia de que a leitura limpa
fica entre `8` e `9` de `14`, nao em `9` exato.

### Achado 3 — `menor`. A leitura (b) nao podia tirar grade nenhuma: `POS_Q(a)` esta contido em `POS_Q(b)` por construcao

*Medido, no codigo.* A linha 489 de `medir-c1-q-selecao.js` computa a leitura (b) filtrando as
grades por `!(p.c1 && p.guarda)` sobre o `argmaxQ` ja escolhido — isto e, a guarda entra no
**teste de admissibilidade do mesmo argmax**, nao na **ordenacao**. Como `!c1` implica
`!(c1 && guarda)`, toda grade de `POS_Q(a)` esta em `POS_Q(b)`: a leitura (b) so pode
**acrescentar** grades, nunca remover. A secao 3 conclui *"a guarda `m < 3` nao acrescentou nem
tirou nenhuma grade"* — a metade *"nem tirou"* era impossivel de falhar.

E a forma que o pre-registro 1.5 borda 5 pede e ambigua entre as duas leituras, entao isto **nao**
e desvio de pre-registro; e um controle relatado como simetrico quando e de um lado so — a mesma
forma que `RC-T-116` achado 1 mediu contra a entrega-mae.

*Rodei a leitura simetrica.* Aplicando a guarda a **ordenacao** (os `W` com `m < 3` saem da
disputa do argmax), sobre a mesma tabela publicada: `POS_Q = 14`, **intersecao = 12**, as mesmas
grades. O unico argmax que se move e o de `S16`, de `W = 2` (`m = 2`, `Q = 2,9835`) para `W = 3`
(`m = 5`, `Q = 1,2838`) — e `C1` reprova os dois, entao `S16` continua positiva. **O veredito
sobrevive a leitura que a entrega nao rodou**, e digo isso no mesmo achado que aponta a
assimetria.

*Menor conserto.* Trocar a frase da secao 3 por *"a leitura (b) so pode acrescentar grades por
construcao, e nao acrescentou nenhuma"*, e acrescentar a nota de que a guarda aplicada a
ordenacao — a leitura que poderia remover — tambem da 14 e 12, movendo so o argmax de `S16`.

### Achado 4 — `menor`. A contagem descritiva da secao 7.1 diz "as cinco" onde a sua propria tabela traz seis, e a faixa esta errada nos dois extremos

*Medido, contra a tabela da propria secao 7.1.* O paragrafo de fechamento afirma:

> *"as tres com dois valores no piso tem `p25 = 0,1000`; **as cinco com um valor no piso tem
> `p25` entre `1,4` e `7,4`**; as tres com zero tem `p25` entre `1,225` e `9,875`."*

A tabela tem 12 linhas e `3 + 5 + 3 = 11`. As grades com **um** valor no piso sao **seis** — `S8`
(`p25 = 1,4000`), `S11` (`1,8000`), `S15` (`7,4000`), `S17` (`7,4000`), `S16` (`12,1250`) e `G3`
(`1,2000`) —, e a faixa real e de `1,2000` a `12,1250`. Mesmo excluindo `S16`, que o paragrafo
seguinte trata a parte, sobra `G3` com `1,2000`, abaixo do `1,4` declarado.

*A regra aritmetica em si esta certa* — `p25 = 0,1` se e so se ao menos dois dos `m <= 5` valores
estao no piso — e confere nas 12 linhas. O defeito e a frase que resume a tabela, dentro da secao
que a entrega chama de seu achado mais importante.

*Menor conserto.* *"as seis com um valor no piso tem `p25` entre `1,2000` e `12,1250`"*, e mover
a mencao de `S16` para dentro dessa contagem em vez de deixa-la fora dela.

### Achado 5 — `menor`. As tres maiores margens da tabela de fragilidade da secao 3.4 sao exatamente as tres grades contaminadas da secao 7.1, e a entrega nunca cruza as duas tabelas

*Medido, cruzando as duas tabelas da propria entrega.* A secao 3.4 mede a distancia de cada uma
das 12 ate deixar de ser positiva, como razao entre `Q` do argmax e o melhor `Q` admissivel, e
apresenta a razao como medida de robustez (*"razao proxima de 1 quer dizer que a grade quase
troca de lado"*). O topo da tabela e:

| grade | razao (secao 3.4) | valores no piso (secao 7.1) |
|---|--:|---|
| `S13` | **69,7378** | **2 de 4 — `p25 = 0,1000`** |
| `S12` | **65,6276** | **2 de 5 — `p25 = 0,1000`** |
| `S14` | **44,4650** | **2 de 3 — `p25 = 0,1000`** |
| `S11` | 3,6460 | 1 de 5 |

As tres maiores margens do conjunto sao, **na ordem**, as tres unicas grades cujo `Q` e uma
divisao pelo piso de resolucao. A razao delas e grande **porque** `p25 = 0,1`, nao apesar disso.
Nesse subconjunto a margem nao mede robustez: mede o quanto o defeito da secao 7.1 inflou o
numerador.

*Por que e achado.* A entrega tem as duas tabelas e nunca as encosta uma na outra. Quem ler a
secao 3.4 sozinha conclui que `S12`, `S13` e `S14` sao as grades mais seguras da intersecao,
quando sao as tres que a secao 7.1 identifica como as unicas contaminadas. E a mesma licao que a
entrega aplica corretamente a `S8` — *"a grade critica: 3,3% de margem"* — deixada de aplicar no
outro extremo da mesma tabela.

*Menor conserto.* Uma linha sob a tabela da secao 3.4: *"as tres maiores razoes — `S13`, `S12`,
`S14` — sao exatamente as tres grades com `p25` no piso (secao 7.1), e a margem delas e produto
do denominador `0,1` e nao de robustez."*

### Achado 6 — `menor`. `RC-T-107` achado 1 e citado tres vezes como autoridade para a ressalva de nao-independencia, e nao e sobre isso

*Medido.* A entrega cita *"`RC-T-107` achado 1"* em tres lugares — secao 1.8 (*"Reporto `POS_Q` e
a intersecao como FAMILIA (`RC-T-107` achado 1)"*), secao 3.5 (*"Reportado como familia, como
`RC-T-107` achado 1 obriga"*) e secao 5.3 (*"os dois numeros sao indicativos e nao sao um teste
(`RC-T-107` achado 1)"*).

`RC-T-107` achado 1 e: *"restrita ao regime que a propria entrega chama de robusto, a grade
primaria da ordenacao IDENTICA sob `A` e sob `Q`"*. Nao trata de janelas deslizantes, de familias
de grades, nem de contagem sobre unidades nao independentes — `RC-T-107` nao contem nenhuma
dessas palavras. O que existe ali e uma consequencia de escopo do achado 1 (*"a grade primaria
nao e corroboracao independente da propriedade de robustez"*), que e sobre duas grades nao
corroborarem uma a outra, e nao sobre 25 janelas deslizantes nao serem unidades independentes.

*A ressalva em si esta certa e e aplicada contra a propria entrega* — `G2` esta contido em `G3`,
`S_k` compartilham 4 de 5 instantes, e a entrega recusa ler `12/14` como taxa. So a atribuicao
esta errada.

*Menor conserto.* Trocar as tres citacoes pela fonte correta da nao-independencia — a estrutura
das grades esta definida em codigo no instrumento congelado e descrita em `RES-T-114` — ou
declarar a ressalva como propria, que ela pode ser.

## Explicação rival

**A mais barata que produz intersecao 12 sem que `C1` interaja com a selecao.** A entrega mede
(secao 4, N0) que o admissivel por `C1` e **contiguo e sufixo em 25 de 25** e que `mediana_t n` e
**nao-decrescente em `W` em 25 de 25**. Logo *"argmax inadmissivel por `C1`"* e identicamente
*"argmax estritamente a esquerda do corte"* — e a entrega confirma a identidade: 11 grades com
corte a esquerda ou igual ao `argmax_Q`, 14 com corte a direita, e `POS_Q = 14`.

Entao a rival barata e: **`C1` corta longe a direita na maioria das grades** — porque `n` cresce
com `W` e o piso 10 e alto para janelas curtas — e o argmax de qualquer estatistica de dispersao
tende a cair em `W` pequeno, onde a serie e curta e ruidosa. Nesse mundo nao ha interacao alguma:
ha um corte quase fixo e um argmax quase sempre a esquerda dele, e a intersecao de 12 mede que a
posicao do corte nao mudou (ela nao mudou — `C1` e o mesmo) e que o argmax continuou pequeno.

**Foi excluida? Parcialmente, e a entrega e quem diz o quanto.**

- **o nulo N1 nao a exclui, e a entrega recua explicitamente disso** (secao 5.2, citando
  `RC-T-116` achado 2): a permutacao destroi a associacao `W`-`s` que a rival identifica como o
  mecanismo, entao `delta = +0,3056` e **predito** pela rival, nao contrario a ela. O recuo esta
  escrito e e vinculante; nenhum numero de N1 pode ser oposto a esta rival;
- **o que a exclui em parte, e e o unico argumento que sobrevive**: se a rival fosse toda a
  historia, trocar `A` por `Q` nao mudaria nada, porque o corte e o mesmo e o argmax continuaria
  pequeno. Mas o argmax mudou em **5 de 25** grades e **4 delas trocaram de lado do veredito**
  (`S9`, `S10` saem; `S1`, `S5` entram). A estatistica importa, ainda que pouco;
- **o que nao a exclui**: a magnitude. Uma rival que preveja *"o corte fica a direita do argmax
  em cerca de 14 de 25 grades sob qualquer estatistica de dispersao"* reproduz `POS_A = 14`
  **e** `POS_Q = 14` — os dois tamanhos sao identicos, e so a composicao difere. A entrega
  reporta os dois `14` sem observar que a coincidencia de tamanho e o que a rival prediria.

**Conclusao sobre a rival.** Ela nao derruba a medicao — que e do que a entrega se limita a
afirmar (a secao 8 recusa, uma a uma, todas as leituras causais). Ela derruba a leitura ampla, e
a entrega ja a recusou por escrito. Por isso os achados sao `maior` e nao `bloqueante`: a rival
esta viva, e a entrega **nao afirma nada que dependa de exclui-la**.

## O que não caiu

Tentei derrubar o veredito por seis caminhos e ele sobreviveu a todos. Registro como resultado, e
nao como endosso.

1. **reproducao**: reexecutei o programa publicado e a saida bate com `medicao.txt` **byte a
   byte**. Os dois `sha256` publicados na secao 2 conferem;
2. **congelamento**: a receita da secao 1.11 devolve o hash publicado na 1.12, sobre as 269
   linhas declaradas. O pre-registro e verificavel como escrito;
3. **proveniencia**: a copia verbatim confere (linhas 16-198 de T-116 identicas as 32-214 de
   T-118). A entrega declarou *"linhas 1 a 214 ... com a unica excecao do cabecalho"* — sob o
   deslocamento de 16 linhas do cabecalho novo, a regiao copiada e exatamente a declarada;
4. **o resultado, por implementacao propria**: reimplementei a ordenacao por `Q` a partir da
   tabela publicada, sem tocar no codigo da entrega, com a regra de desempate declarada.
   `POS_Q = 14`, **intersecao = 12**, mesmas grades. O `12` nao e artefato do codigo dele;
5. **a leitura que a entrega nao rodou**: aplicando a guarda `m < 3` a **ordenacao** — a unica
   forma que poderia remover grades — o resultado e o mesmo `14` e `12`, movendo apenas o argmax
   de `S16`, que continua inadmissivel. O veredito e robusto a borda 5 nas duas leituras;
6. **honestidade contra si mesma, e ela e real**: a entrega publica que o proprio criterio de
   sucesso era satisfeito pelo nulo em **200 de 200 seeds** (secao 5.3); que as duas predicoes
   foram falseadas e que nem eram arriscadas (secao 1.1); que a versao anterior do programa
   falhou o ground truth em 61 de 82 celulas (secao 2.1); e — o mais dificil — recusa usar o
   `9 de 14` da secao 7.1 como veredito alternativo por ser post-hoc, **sabendo que ele a
   favoreceria**. `RC-T-114` achado 2 pedia a publicacao da probabilidade sob o nulo ao lado do
   carimbo; foi feita, e contra o autor.

E o mais importante do que nao caiu: **o `falhou` esta correto**. A quantidade pre-registrada e a
intersecao, ela vale 12, o limiar pre-registrado e 12, e a leitura governante foi escolhida antes
de medir por ser a que dispara mais facilmente. Nenhum dos meus seis achados a move.

## Oportunidades

Encaminhadas pelo protocolo de oportunidades. As quatro primeiras vem das propostas do executor,
confirmadas por mim nesta rodada (papel, secao 12); a quinta e desta critica.

- **`OP-491`** (`defeito`, `divergencia-nao-comparada`, alvo `agente-cientifico`) — `Q` herda o
  piso quando dois de `m <= 5` valores caem nele; carrega o precedente de `RES-T-107` secao 4
  que o achado 2 mede como ausente, e o criterio de morte que separa o incremento real do
  rediscoberto;
- **`OP-492`** (`defeito`, `passivo-cientifico`, alvo `planejador`) — o criterio de sucesso era
  satisfeito pelo nulo em 200 de 200; o conserto de `RC-T-114` funcionou como transparencia e
  nao como portao;
- **`OP-493`** (`defeito`, `divergencia-nao-comparada`, alvo `agente-cientifico`) — `p25 = 0`
  descarta o `W` em silencio e `p25 = 0,1` faz dele o argmax; a fronteira e uma descontinuidade
  e `T-120` vai mexer nela;
- **`OP-494`** (`registro`, alvo `agente-cientifico`) — a anatomia da versao que falhou o ground
  truth por reescrever o que o bundle mandava copiar;
- **`OP-495`** (`defeito`, `divergencia-nao-comparada`, alvo `revisor-critico`) — **desta
  critica**: a pergunta 9 do papel e bloqueante mas so alcanca afirmacao de ausencia sobre fonte
  **externa**; o achado 1 desta revisao e uma afirmacao de ausencia falsa sobre fonte
  **congelada no proprio bundle**, e nenhuma das dez perguntas a pega hoje.

**Tarefa criada nesta revisao:** `T-120` — refazer o replay das 25 grades com a resolucao de
`horas()` em 3 casas em vez de 1, e medir `POS_A`, `POS_Q` e a intersecao sob a resolucao fina.
E a proposta 1 do executor, aceita porque ataca a **causa** — o piso de `0,1 h` e escolha do
instrumento, nao dado — em vez de trocar de sintoma, custa o mesmo replay determinista, e traz
criterio de morte e a exigencia de reproduzir 82 de 82 na resolucao de 1 casa **antes** de trocar
a constante, sem a qual nao se distingue efeito de bug.

**Nao exijo experimento novo como condicao deste parecer** (papel, secao 10): os seis achados se
consertam no texto, com os numeros que ja estao nos artefatos.

## research/tarefas/T-123/outbox/resultado.md

---
id: RES-T-123
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
tarefa_id: T-123
rigor: R2
estado_execucao: passou
criado_em: 2026-08-29
atualizado_em: 2026-09-10
---

# RES-T-123 — o desempate decidiu 1 veredito em 28, e a grade onde ele decidiu empata em 68% dos sorteios do nulo

## 0. Aceite do bundle (papel, secao 1)

Bundle `bundle:52831421-7d20-4345-9441-0ec62e536b88`, `contexto_sha256`
`dcc680e223eba8dbe581852227a1f28cac190c77e7b7558681db2b962eacecb4`, 42 arquivos, 21 fontes
cientificas mais o perfil normativo. Objetivo unico, criterio de morte pre-registrado em
`tarefa.md`, `outbox` declarada, todos os inputs acessiveis. **Aceito.**

**Declaro a assimetria que o papel secao 0 criou e que me alcanca:** eu, `agente-3`, montei
este bundle e o executei. A etapa 0 me deixou escolher as proprias fontes; o que sustenta a
honestidade dessa escolha nao e um segundo ator, e o registro — o digest congelado antes de
qualquer medicao, o `prova-contexto.md` com as exclusoes, e a pergunta 10 do `revisor-critico`.
As exclusoes mais caras que eu fiz estao no manifesto de montagem e a mais cara delas esta
repetida na secao 8.2 abaixo, com o que se perde.

### 0.1 Os dois pareceres BLOQUEANTES abertos contra as minhas fontes, ditos antes de qualquer numero

- **`RC-T-106`** (bloqueante, ABERTA) contra `RES-T-106`, que e a fonte normativa de `C1`, `C2`
  e **`C3` — a regra que esta tarefa mede**. O achado central dele e literalmente o objeto
  desta entrega: *"tres janelas diferentes com amplitude identica ao decimo nao e medida de
  janela"*;
- **`RC-T-072`** (bloqueante, ABERTA) contra `RES-T-072`, de onde vem o piso `10` que `C1`
  aplica e que aqui fica FIXO.

Declarar nao e resolver, e eu nao resolvo nenhum dos dois.

## 1. Pre-registro — congelado ANTES do primeiro numero

`outbox/tabelas/pre-registro.txt`, `sha256`
`49441a2d0ed995b9522bdd4d2d5e619201588d022fe4f5c0b69b8e1d387afef5`.

### 1.1 O meu pre-registro NAO e cego, e digo o que eu ja tinha visto

Eu montei o bundle, entao li antes de escrever o pre-registro: `RES-T-120` secao 4.1 (o caso
`G3`), `RC-T-120` achado 2 (a contagem de margens), `RES-T-115` secao 2.3 (o empate de `S20`) e
`RES-T-116` secao 1.5 (a predicao de que arredondar cria empates). A secao 0 do pre-registro
declara cada um.

**A consequencia, dita antes de medir: o criterio de morte desta tarefa nao tinha como
disparar.** Ele exige que *nenhum* veredito dependa de um empate, e `RES-T-120` secao 4.1 ja
publicava um caso quando a tarefa foi criada. O `passou` desta entrega vale quase nada e eu o
declaro assim; o valor esta na contagem, no nulo e nas tres predicoes falseadas.

### 1.2 Placar das seis predicoes — tres certas, tres falseadas

| predicao | o que dizia | resultado |
|---|---|:-:|
| P1 | `Q1` cheia de `A` >= 1 e `G3` entre eles | **certa** (era replicacao, nao descoberta) |
| P2 | `Q1` arredondada ESTRITAMENTE maior que a cheia | **FALSEADA** — `1` contra `1` |
| P3 | existe >= 1 grupo empatado MISTO na forma cheia | **certa** |
| P4 | o empate de `G3` sob `A` nao sobrevive a 3 casas | **FALSEADA** — sobrevive, com grupo `{2, 3}` |
| P5 | a varredura reencontra o empate de `S20` sob `Q` | **certa** (conferencia de instrumento) |
| P6 | fracao de empate sob o nulo < 50% em toda grade | **FALSEADA** — `G3` sob `A` da `68,000%` |

As tres certas sao as baratas: duas eram conferencia de instrumento e uma era replicacao. **As
tres falseadas sao o resultado desta tarefa**, e duas delas contradizem prosa publicada.

## 2. Instrumento e ground truth (papel, secao 3)

`outbox/codigo/medir-empates-desempate.js`, `sha256`
`abf68d68392a7e7dfaab87ea48ad3f41245a235334ea5b0af54ee2aa6553384f`, 858 linhas — **este e o
digest da versao QUE MEDIU, e e o que esta secao afirma.** O arquivo no disco hoje e a versao
de 2026-09-08, `sha256` `b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4`,
894 linhas, que difere so pela interface de modulo e **regenera esta mesma saida byte a byte**;
ver a errata da secao 15. Saida integral
em `outbox/tabelas/medicao.txt`, `sha256`
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`, 265 linhas. Ambiente:
`node v26.7.0`, Windows, execucao unica, ~2 s, sem flags. O programa nao escreve arquivo; toda
a saida vai para `stdout`.

**Zero edicoes de comportamento no bloco herdado.** As linhas do `require` ate o fim de
`episodios` sao copia verbatim, em dois trechos, de `medir-resolucao-horas.js` de T-120
(`sha256` `9af0e70f...`, congelado no bundle): linhas 34 a 403 e 413 a 444 daquele arquivo. Nao
precisei de nenhuma edicao porque T-120 ja parametrizou a resolucao em `FATOR_ORDEM` e
`FATOR_S`, e esta tarefa so usa os dois valores que T-120 ja rodou. O que acrescentei — as
funcoes `grupoTopo`, `todosEmpates`, `nuloEmpates` e o `main()` — **so le** a saida que o
instrumento herdado ja produzia.

### 2.1 As quatro conferencias obrigatorias, todas no `stdout` e todas antes do resultado

| conferencia | esperado | obtido | veredito |
|---|---|---|:-:|
| `sha256` da cadeia congelada | `af09e376...` | `af09e376...`, 1.296 linhas, 57.505 B | **CONFERE** |
| ground truth da grade primaria a 1 casa | 82 celulas iguais | **82 conferidas, 82 iguais, 0 divergentes** | **CONFERE** |
| 25 grades contra o `DEFINIDOR` | colisoes: NENHUMA | NENHUMA | **CONFERE** |
| `POS_A` / `POS_Q` / intersecao por NOME | `14` / `14` / `12` | `14` / `14` / `12`, diferenca por nome NENHUMA | **CONFERE** |

`POS_A` medido: `G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` — identico
por nome a `POS_A_PUBLICADO` de `RES-T-116` secao 3.1. Saturadas sob `C1`: `G1, S18, S19, S20,
S21`, identico a `RES-T-116` secao 3.

### 2.2 As duas conferencias da propria varredura de empates

Estas nao sao resultado. Sao o ground truth do instrumento NOVO, e sem elas nenhuma contagem
de empate deste programa valeria:

- **`S20` sob `Q`, fora do topo.** Ordenacao medida:
  `10d=1,4045 > 7d=1,3227 > 5d=1,3106 > 0,5d=1,1174 > 1d=1,0617 > 2d=1,0617 > 3d=1,0000`. O
  empate sai nas posicoes **5 e 6**, `W = {1, 2}`, `Q = 1.0616740088105727` — **igual ao digito
  publicado** em `RES-T-115` secao 2.3 e `RES-T-114` secao 7.2, e reproduzido por `RC-T-114`
  numa terceira implementacao. **BATE**;
- **`G3` sob `A`, no topo.** `1d = 2d = 3d = 505,0000`, grupo de **tres**, `C3` escolhendo
  `W = 1`, que `C1` reprova — identico a `RES-T-120` secao 4.1. **BATE**.

## 3. O RESULTADO

### 3.1 Q1 — empates exatos no topo: **1 par em 50**, e o arredondamento nao acrescentou nenhum

| forma | governa? | pares com empate no topo | de | quais (tamanho do grupo) |
|---|:-:|--:|--:|---|
| `A` cheia | **sim** | **1** | 25 | `G3` (3) |
| `A` arredondada a 1 casa | nao | **1** | 25 | `G3` (3) |
| `Q` cheia | **sim** | **0** | 25 | nenhuma |
| `Q` arredondada a 2 casas | nao | **0** | 25 | nenhuma |

**Forma CHEIA: 1 de 50 pares. Forma ARREDONDADA: 1 de 50.**

**Isto REPLICA `RC-T-120` achado 2 e o replica no numero exato.** Aquele parecer publica *"margem
abaixo de `0,21%`: 1 de 50 — `G3` sob `A` (`0,000%`, empate exato)"*, e a minha varredura,
computando a mesma quantidade (margem relativa entre 1o e 2o colocado) num programa cujo
`main()` e outro, devolve **1 de 50, `G3` sob `A`, margem exatamente `0,000%`**. Digo com
todas as letras que **a contagem de empates de topo na forma cheia nao e achado meu**: e de
`agente-1`, em `RC-T-120`, e eu a reproduzi.

### 3.2 P2 FALSEADA — arredondar criou 23 grupos empatados novos, e NENHUM deles no topo

`RES-T-116` secao 1.5 registra, contra o proprio autor, que *"arredondar cria empates entre `W`
vizinhos, e empate resolve pelo `W` menor, que e justamente onde `C1` reprova: o arredondamento
empurra o veredito PARA o meu sucesso"*. **A primeira metade da frase esta certa. A segunda nao
se realizou nesta linhagem, e a diferenca e mensuravel.**

| forma | grades com empate em ALGUMA posicao | grupos empatados no total | empates NO TOPO |
|---|--:|--:|--:|
| `A` cheia | 8 de 25 | 8 | **1** |
| `A` arredondada a 1 casa | 18 de 25 | **27** | **1** |
| `Q` cheia | 9 de 25 | 9 | **0** |
| `Q` arredondada a 2 casas | 12 de 25 | **13** | **0** |

Arredondar `A` triplicou os grupos empatados (8 para 27) e arredondar `Q` os aumentou em 44%
(9 para 13) — **19 grupos empatados a mais em `A` e 4 a mais em `Q`, 23 no total, e nenhum deles
na primeira posicao.** Os
empates que o arredondamento fabrica caem nas posicoes 2 a 7, onde nao ha veredito para mover:
`C1` julga o argmax, e so o argmax.

**A leitura correta e mais estreita que a predicao de `RES-T-116` 1.5, e mais tranquilizadora:**
o arredondamento e uma fonte real de empate, mas nesta linhagem ele nao alcancou nenhuma
decisao. Isso **nao** e licenca para arredondar — e uma medicao sobre estas 25 grades e este
piso, e a secao 7 diz o que ela nao autoriza.

**Errata datada (2026-09-02) sobre o titulo da secao 4.4 de `outbox/tabelas/medicao.txt`
(`8ac0738a...`), linha 114.** Aquela secao se chama *"Empates FORA do topo (pre-registro 3.7) —
nao movem veredito"*, e a linha `A cheia` da tabela sob ela lista `G3[1-3]{1,2,3}` entre os 8
grupos — que e exatamente o empate de topo da secao 3.1, o unico que move veredito. O titulo
descreve a intencao da secao, nao o conteudo da coluna: a coluna `detalhe` enumera **todos** os
grupos empatados em qualquer posicao (por isso os totais 8/27/9/13 batem com a tabela acima), e
nao os empates fora do topo. As contagens estao certas; o rotulo e que promete uma exclusao que
a coluna nao faz. **Nao corrijo `medicao.txt`**: o `sha256` dele esta publicado em tres lugares
desta entrega e reescreve-lo apagaria o controle que autentica a saida bruta (papel, secao 9.1).
Quem ler a secao 4.4 deve ler a coluna `detalhe` como "grupos empatados em qualquer posicao", e
subtrair `G3[1-3]{1,2,3}` para obter os empates estritamente fora do topo: 7 em `A` cheia, 26 em
`A` arred(1), 9 em `Q` cheia, 13 em `Q` arred(2).

### 3.3 Q2 — a classificacao do unico grupo empatado no topo

| forma | grade | grupo | tam | valor | `C1` admite | `C1` reprova | classe | `C3` escolhe | veredito sob `C3` | veredito sob a regra rival (`W` maior) | depende de `C3`? |
|---|---|---|--:|--:|---|---|---|--:|:-:|:-:|:-:|
| `A` cheia | `G3` | `{1, 2, 3}` | 3 | `505,0000` | `{2, 3}` | `{1}` | **MISTO** | `1` | **POS** | neg | **SIM** |
| `A` arred(1) | `G3` | `{1, 2, 3}` | 3 | `505,0000` | `{2, 3}` | `{1}` | **MISTO** | `1` | **POS** | neg | **SIM** |

Nas quatro formas: **MISTO 1, HOMOGENEO-REPROVADO 0, HOMOGENEO-ADMITIDO 0** (`A`), e zero de
tudo em `Q`.

A dependencia foi **medida, nao argumentada**: o programa computa o veredito sob `C3` (`W`
menor, POS) e sob a regra rival (`W` maior, negativo) e reporta os dois. Trocar a convencao de
desempate inverte o veredito de `G3` sob `A`.

### 3.4 Q3 — **1 veredito em 28 depende do desempate**, e ele e `G3` sob `A`

| forma | grades positivas | dessas, decididas por `C3` | quais | episodios |
|---|--:|--:|---|--:|
| `A` cheia | 14 | **1** | `G3` | 1 |
| `A` arredondada | 14 | **1** | `G3` | 1 |
| `Q` cheia | 14 | **0** | — | 0 |
| `Q` arredondada | 14 | **0** | — | 0 |

**Q3 governante: 1 de 28 vereditos positivos (14 de `POS_A` + 14 de `POS_Q`) depende de `C3`.**
Um episodio, nao varios: `G3` e a grade-mae das janelas `S`, e `RC-T-107` achado 1 obriga a nao
contar janelas vizinhas como evidencias independentes — aqui a questao nem se coloca, porque o
unico caso e `G3`.

**A resposta a pergunta do titulo da tarefa e: o desempate decidiu UM veredito, e so um.**
`27 de 28` vereditos positivos desta linhagem tem argmax estritamente maior que o segundo e nao
devem nada a `C3`.

## 4. As duas anomalias, reportadas ANTES de interpretar (papel, secao 7)

### 4.1 **O empate de `G3` sob `A` SOBREVIVE a 3 casas, e `RES-T-120` secao 4.1 diz que ele se desfaz**

Pre-registrei P4 — *"o empate de `G3` sob `A` nao sobrevive a resolucao de 3 casas"* — porque
`RES-T-120` secao 4.1 afirma em prosa: *"A 3 casas o empate se desfaz e o argmax vai para
`W = 2`"*. **Medido:**

| resolucao | grupo empatado no topo de `G3` sob `A` | tamanho | valor | `C3` escolhe | `C1` |
|---|---|--:|--:|--:|:-:|
| 1 casa | `{1, 2, 3}` | 3 | `505,0000` | `1` | reprova → **POS** |
| 3 casas | `{2, 3}` | **2** | `608,8795` | `2` | admite → negativo |

**O empate nao se desfez. Ele encolheu de tres janelas para duas, e continua exato.** O que
mudou foi a COMPOSICAO do grupo: `W = 1` saiu, e com ele saiu o unico membro que `C1` reprovava,
convertendo o grupo de MISTO em HOMOGENEO-ADMITIDO. O veredito de `G3` mudou **nao porque a
estatistica passou a distinguir as janelas**, mas porque a janela discordante saiu do empate.

**Isto e verificavel dentro da propria `RES-T-120`, sem nada meu:** a tabela da secao 4.1
publica `A(2d) = 608,8795` e `A(3d) = 608,8795` na linha `P2`. Os dois numeros estao la, iguais,
impressos. A prosa ao lado deles diz que o empate se desfez. **A tabela nega a frase.**

Por que isso importa e nao e implicancia: a leitura publicada e *"resolucao fina resolve o
empate"*, e a medida e *"resolucao fina troca um empate MISTO por um empate ADMITIDO"*. A
primeira sugere que o problema que `RC-T-106` nomeou desaparece com mais casas decimais. A
segunda diz que ele nao desaparece — `C3` continua escolhendo entre `W = 2` e `W = 3` a 3
casas, so que agora a escolha nao muda nenhum veredito. **Registro isto como proposta de
oportunidade em `outbox/propostas.md`, e nao como correcao: eu nao edito entrega alheia.**

Teste que distingue bug de fenomeno, e ele ja esta feito: os dois valores a 3 casas saem do
MESMO programa que reproduz 82 de 82 celulas do ground truth e replica `POS_A`/`POS_Q`/
intersecao por nome, e o valor `608,8795` bate digito a digito com o publicado em
`RES-T-120` 4.1. Se fosse bug meu, o ground truth teria caido.

### 4.2 **`G3` sob `A` empata em 68,0% dos sorteios do modelo nulo. P6 falseada, e esta e a anomalia mais cara da entrega**

`20` blocos de `200` seeds = **`4.000` seeds** por grade; o bloco `b` usa as seeds
`(b-1)*200+1` a `b*200`. Permuta os sete `W` dentro de cada instante — mesmo `mulberry32` e
mesmo `embaralhar` de `n1Q` —, com `C1` vindo do `n` REAL e nao permutado.

| forma | media por grade | sigma entre blocos (mediana) | min bloco | max bloco | grades com fracao > 0 |
|---|--:|--:|--:|--:|--:|
| `A` cheia | `3,466%` | `0,000%` | `0,000%` | `75,000%` | 12 de 25 |
| `A` arred(1) | `3,825%` | `0,432%` | `0,000%` | `75,000%` | 17 de 25 |
| `Q` cheia | `0,663%` | `0,179%` | `0,000%` | `12,500%` | 22 de 25 |
| `Q` arred(2) | `1,006%` | `0,391%` | `0,000%` | `13,000%` | 25 de 25 |

E, por grade, as tres que dominam:

| grade | instantes | `A` cheia: media +- sigma [min, max] | `Q` cheia: media +- sigma [min, max] |
|---|--:|---|---|
| **`G3`** | 26 | **`68,000%` +- `3,643%` [`61,500%`, `75,000%`]** | `0,000%` +- `0,000%` |
| `S16` | 5 | `12,575%` +- `2,111%` [`8,500%`, `15,500%`] | `0,200%` +- `0,332%` |
| `S20` | 5 | `0,000%` +- `0,000%` | `7,925%` +- `1,859%` [`5,000%`, `12,500%`] |
| `S21` | 5 | `0,000%` +- `0,000%` | `4,200%` +- `1,391%` [`1,000%`, `6,500%`] |
| `G1` | 6 | `0,000%` +- `0,000%` | `0,000%` +- `0,000%` |

**O UNICO empate de topo do corpus esta na UNICA grade onde o empate e o resultado tipico do
acaso.** Sob permutacao de rotulo, `G3` sob `A` empata no topo em cerca de dois de cada tres
sorteios. As outras 24 grades ficam abaixo de `13%` e a maioria em `0%`.

**A leitura que isso obriga:** encontrar um empate de topo em `G3` sob `A` **nao e evidencia de
nada sobre a cadeia**. E o comportamento esperado daquela grade sob aquela estatistica. O
achado nao e *"existe um empate"* — e *"a estatistica `A` e degenerada em `G3`, e um veredito
de `POS_A` saiu dessa degeneracao"*.

Com `4.000` seeds o percentil extremo resolvivel e `1 - 1/4000`; nao reporto nada mais fino.

### 4.3 O teste que distingue bug de fenomeno para o `68%` — feito, e POST-HOC declarado

**Este bloco nao estava pre-registrado.** Eu o acrescentei depois de ver o `68%`, porque o papel
secao 7 obriga a dar o teste que separa bug de fenomeno ao reportar anomalia. Ele esta na secao
9 de `medicao.txt`, marcado como post-hoc no proprio codigo e na propria saida, e **nao move
nenhum numero das secoes 0 a 8** — conferi por `diff` byte a byte da saida antes e depois de
acrescenta-lo: as 207 linhas anteriores sao identicas.

`A = max_t s / min_t s` sobre as celulas com `s > 0`. Em `G3`:

| `W` | `n` valido | `min s` | `max s` | celulas em `s = 0,1` | `A` cheia |
|--:|--:|--:|--:|--:|--:|
| `0,5` | 16 | `0,7000` | `50,5000` | 0 | `72,1429` |
| **`1`** | 19 | **`0,1000`** | **`50,5000`** | 1 | **`505,0000`** |
| **`2`** | 23 | **`0,1000`** | **`50,5000`** | 2 | **`505,0000`** |
| **`3`** | 26 | **`0,1000`** | **`50,5000`** | 1 | **`505,0000`** |
| `5` | 26 | `8,7000` | `36,9000` | 0 | `4,2414` |
| `7` | 26 | `9,7000` | `29,8000` | 0 | `3,0722` |
| `10` | 26 | `6,3000` | `25,0000` | 0 | `3,9683` |

**Nao e coincidencia e nao e bug: e aritmetica.** As tres janelas `1d`, `2d` e `3d` tem o
**mesmo minimo** (`0,1000`, que e o piso de resolucao de `horas()`) e o **mesmo maximo**
(`50,5000`). `A` e a razao entre os dois, e razao entre os mesmos dois numeros da o mesmo
numero: `50,5 / 0,1 = 505` exato, tres vezes. O piso nao aproximou os valores — **ele os
igualou**, porque prendeu o minimo de tres janelas na mesma celula.

Isto e literalmente o mecanismo que `RES-T-107` secao 7.3 ja tinha medido nos oito pontos
(*"tem o mesmo minimo (`9,6h`) e o mesmo maximo (`27,4h`) — o empate de `A` era exato por"*
construcao) e que `RC-T-106` nomeou. Aqui ele aparece com os numeros da grade das 25.

E explica o `68%` do nulo: `G3` tem 26 instantes, entre 19 e 26 celulas validas por `W`, e
valores extremos concentrados. Sob permutacao, e mais provavel que duas janelas quaisquer
compartilhem extremos do que que nao compartilhem.

### 4.4 O que eu esperava e NAO aconteceu: `Q` nao empatou no topo nenhuma vez

`Q = P75/P25` nao produziu **nenhum** empate de topo em 25 grades, nas duas formas. `Q` foi
criada em T-107 exatamente para quebrar o empate triplo de `A` (`RES-T-107` secao 5), e nesta
medicao **ela cumpriu o que prometia**: 9 grupos empatados na forma cheia, todos fora do topo.
Registro isso porque e uma confirmacao, e confirmacao vale menos que surpresa — mas omiti-la
faria a entrega parecer so acusatoria contra `A`.

## 5. O criterio de morte — as duas leituras, medidas em separado

`tarefa.md` da duas formulacoes, e as Instrucoes secao 6 do bundle resolveram a ambiguidade
**antes** de eu medir, declarando que a principal governa:

| leitura | exige, para a tarefa FALHAR | medido | veredito |
|---|---|--:|:-:|
| **PRINCIPAL (governa)** | `Q3 = 0` — nenhum veredito positivo depende de `C3` | `Q3 = 1` | **morte NAO dispara** |
| "isto e" (mais forte) | nenhuma grade positiva com empate no topo | 1 grade (`G3` sob `A`) | **morte NAO dispara** |

**As duas leituras concordam nesta rodada**, o que torna a resolucao da ambiguidade barata
neste caso concreto — e eu digo isso em vez de colher credito por te-la resolvido. Ela teria
importado se houvesse um grupo empatado HOMOGENEO-REPROVADO em grade positiva; nao havia
nenhum.

**E, pela secao 1.1: o criterio nao tinha como disparar.** Registro o `passou` como o que ele e
— execucao que satisfez um criterio ja refutado por caso publicado quando a tarefa foi escrita.

## 6. Todo numero cita sua fonte (papel, secao 6)

Todos os valores desta entrega vem de `outbox/codigo/medir-empates-desempate.js`
(`abf68d68...`, o digest da versao que MEDIU; o arquivo em disco e `b949f640...` desde
2026-09-08 e regenera a mesma saida — secao 15), sobre `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`
(`af09e376...`), e estao impressos em `outbox/tabelas/medicao.txt` (`8ac0738a...`). As
quantidades, nomeadas:

- `1 de 50` e **contagem de pares `(grade, estatistica)`**, nao densidade nem fracao;
- `1 de 28` e **contagem de vereditos positivos** (14 de `POS_A` + 14 de `POS_Q`), nao de grades;
- `8 / 27 / 9 / 13` sao **contagens de grupos empatados** em qualquer posicao, nao de grades: uma
  grade pode ter dois grupos (por exemplo `S1` sob `A` arredondada tem `[4-5]` e `[6-7]`);
- `68,000%` e a **fracao de seeds** com empate de topo sob o nulo, media de 20 blocos de 200,
  nao contagem;
- `505,0000` e `608,8795` sao **`A` em precisao cheia**, impressos com 4 casas; a razao
  `50,5 / 0,1 = 505` e recomputavel dos dois valores da tabela 4.3 com os mesmos algarismos;
- `3,466%` e a **media entre grades das medias por grade**, e nao a fracao agregada de sorteios
  — ela pondera cada grade igualmente.

## 7. O que este resultado NAO autoriza a concluir

- **nao autoriza dizer que `C3` e inofensivo.** Mede que `C3` decidiu 1 veredito em 28 NESTAS 25
  grades, com ESTE piso (`10`), ESTA cadeia e ESTA grade de `W`. `RC-T-116` achado 1 mede que o
  `14` de `POS_A` vira `9` com piso `9` e `15` com piso `11`, e `G3` e uma das 5 grades de
  margem `9` — isto e, **a propria grade cujo veredito depende de `C3` e uma das que sairiam de
  `POS_A` com um piso um degrau menor**. As duas fragilidades incidem no mesmo caso;
- **nao autoriza dizer que arredondar e seguro.** Mede que os 23 grupos empatados que o
  arredondamento fabricou cairam fora do topo NESTE corpus. Um corpus com argmax mais apertados
  poderia por qualquer um deles na primeira posicao;
- **nao autoriza tratar o `68%` como propriedade de `A`.** E propriedade de `A` **em `G3`**, que
  e a grade de 26 instantes com o piso ativo em tres janelas. `S16`, com 5 instantes e o piso
  ativo em duas janelas, da `12,6%`; as demais ficam perto de zero;
- **nao resolve `RC-T-106` nem `RC-T-120`.** Quantifica o achado central de `RC-T-106` e
  contradiz uma frase de `RES-T-120` 4.1, mas quem resolve parecer e o `revisor-integrador`, e
  quem julga mérito e o `revisor-critico`;
- **nao promove claim nenhum**, e nao ha claim nesta linhagem para promover.

## 8. Limitacoes e o que ficou fora do escopo

### 8.1 As que sao da medicao

1. **`Q = Infinity` sai da ordenacao.** `ordenarPor` filtra valores nao finitos, entao uma grade
   com `p25 = 0` no argmax nao entra em grupo de empate nenhum. Isso e herdado do instrumento e
   nao e escolha desta tarefa, mas significa que a minha contagem de `Q` e sobre os `W` finitos;
2. **o nulo permuta rotulo, nao gera dado.** Ele responde *"empate e raro dada esta serie?"*, nao
   *"empate e raro dado outro corpus?"*. Um nulo de reamostragem diria outra coisa e nao foi
   feito;
3. **`4.000` seeds por grade, 25 grades, 4 formas.** O sigma entre blocos e de blocos de 200; um
   sigma por seed individual seria outra quantidade e nao esta reportado;
4. **uma so execucao.** O programa e deterministico dado o seed e a cadeia, entao nao ha variacao
   a reportar, mas tambem nao ha replicacao independente — e por isso o rigor e R2 e nao R3.

### 8.2 A exclusao de montagem que mais me custa, repetida aqui

Eu, na etapa 0, **exclui `medicao.txt` de T-120 e as `medicao.txt` das quatro ancestrais** — a
saida bruta com `s` por instante por `W`. A justificativa esta no manifesto: o programa
recomputa esse conteudo e o confere contra 82 celulas e contra os conjuntos por nome.

**O que se perde, dito por inteiro:** eu nao tenho, dentro do bundle, uma tabela congelada e
independente contra a qual conferir valor a valor as 25 grades. A minha P1 e conferida por 82
celulas mais quatro conjuntos por nome mais dois valores nomeados (`S20` e `G3`). Se o
`revisor-critico` julgar que uma contagem de empates exige referencia congelada externa,
**a montagem economizou no lugar errado, e a resposta certa e essa** — nao "deu no mesmo".

Contra-argumento honesto, e ele e forte: a conferencia mais dura desta entrega nao e valor a
valor, e sim que **um `main()` diferente, escrito por outro ator, reencontrou o mesmo `1 de 50`
com a mesma margem `0,000%` na mesma grade** de `RC-T-120` achado 2, e reencontrou
`1.0616740088105727` digito a digito.

### 8.3 O que ficou fora do escopo

- **nao varri o piso de `C1`.** Fica fixo em `10`. `T-119` faz isso;
- **nao medi empate sob `C2`.** `C2` nao entra nesta linhagem desde T-116;
- **nao medi o efeito de trocar `C3` no corpus inteiro** — so nos grupos empatados, que e onde
  `C3` pode agir. Trocar `C3` nao muda nada onde nao ha empate, por definicao;
- **nao toquei em `horas()`, `retrospectiva.js` nem em nenhuma ferramenta viva.**

## 9. Classificacao (papel, secao 8)

- **estado de execucao: `passou`** — a execucao satisfez o criterio pre-registrado. Isto **nao**
  e hipotese provada nem claim confirmado, e nesta tarefa e ainda menos que o normal: a secao
  1.1 declara que o criterio nao tinha como disparar;
- **rigor alcancado: R2** — "sinal substancial, ainda sem validacao completa". Nao R3 porque
  nao houve reproducao por implementacao independente nesta rodada, e porque quem montou o
  bundle e quem executou sao o mesmo ator;
- **os controles do papel secao 4 (shuffle / jitter / binning) nao se aplicam** e digo a razao:
  esta tarefa nao mede dependencia — nao ha informacao mutua, correlacao, R2 estatistico nem
  qui-quadrado. E contagem deterministica sobre corpus congelado. O controle que se aplica e o
  modelo nulo da secao 4.2, e ele foi feito com `4.000` seeds e reportado com media, sigma, min
  e max, como o papel exige de dado sorteado.

## 10. Transferencia — a estrutura abstrata se aplica a outra frente? **SIM**

**A estrutura abstrata:** *quando uma estatistica de razao tem numerador e denominador presos a
uma grade quantizada, o quantum pode igualar exatamente a estatistica em pontos diferentes da
grade, e a partir dai quem decide nao e a estatistica — e a regra de desempate. O sintoma
observavel e barato: a fracao de empates exatos no topo sob permutacao de rotulo.*

**Frentes candidatas, com o custo real:**

1. **qualquer razao `max/min`, `p75/p25` ou `A/B` sobre serie arredondada** neste repositorio.
   Custo: baixo — a varredura e a funcao `grupoTopo` deste programa, ~40 linhas, sobre qualquer
   `porW`. **Risco de falsa analogia: baixo**, porque o mecanismo e aritmetico, nao estatistico;
2. **os `n` inteiros de `C1`.** `medianaN >= 10` compara inteiros, e inteiro empata muito mais
   que ponto flutuante. `RC-T-116` achado 1 ja mede a curva do piso, mas ninguem contou **quantas
   grades tem `medianaN` EXATAMENTE no piso**, onde um voto de diferenca decide. Custo: baixo,
   o dado ja e computado. **Risco: baixo**;
3. **contagens de duracao em `retrospectiva.js`**, fora desta linhagem, onde `horas()` nasce.
   Custo: medio, exige montar bundle novo. **Risco de falsa analogia: MEDIO** — la a razao pode
   nao existir, e sem razao nao ha o mecanismo `max = max` e `min = min`. Nao transportar sem
   verificar que ha uma razao no meio.

Transferencia gera hipotese, nao prova. Nenhuma das tres esta medida aqui, e proponho a segunda
em `outbox/propostas.md`.

## 11. Preflight

`npm run research:preflight` rodado antes de encerrar; resultado registrado na saida da rodada.

## 12. Propostas

Tres, em `outbox/propostas.md`: uma oportunidade sobre a frase de `RES-T-120` secao 4.1 que a
propria tabela dela nega (secao 4.1 acima); uma oportunidade sobre nenhuma tarefa desta linhagem
ter contado empates no `medianaN` INTEIRO que decide `C1`; e uma tarefa sobre contar as celulas
de `medianaN` exatamente no piso de `C1` (secao 10, candidata 2). **Nao julgo o que propus**, e
quem cria de fato e o revisor.

## 13. O que este resultado NAO afirma

- nao afirma que `G3` deveria sair de `POS_A`. Afirma que o veredito dela veio de `C3`;
- nao afirma que `C3` esta errado. `C3` e uma convencao, e convencao tem de existir; afirma que
  ela decidiu uma vez e que a vez em que decidiu foi na grade mais degenerada do corpus;
- nao afirma que os outros 27 vereditos positivos sao solidos. Afirma que **nao dependem do
  desempate**. `RC-T-120` achado 2 mede que 3 deles estao a menos de `2,98%` do segundo colocado,
  e `RC-T-116` achado 1 mede que o proprio `14` vira `9` ou `15` mudando o piso em 1;
- nao afirma nada sobre a cadeia viva. Tudo aqui e sobre a cadeia congelada de T-114.

## 14. Nota de retomada — a entrega tem DOIS atores, e isto nao pode ficar implicito

**Anexada em 2026-08-31 por `agente-1`. Nao altera nenhum numero, nenhuma tabela e nenhuma
conclusao das secoes 0 a 13, que sao de `agente-3` por inteiro.** O `ator: agente-3` do
cabecalho continua correto para tudo acima desta linha.

### 14.1 O que aconteceu

`agente-3` montou o bundle, executou a medicao e escreveu as secoes 0 a 13 em 2026-08-29,
deixando a tarefa em `executando`. A claim lease expirou em `2026-08-30T02:38:13Z` sem
renovacao e sem transicao: a entrega ficou escrita na `outbox/` e nunca foi entregue. Em
2026-08-31 o despertar ofereceu a tarefa como execucao abandonada, `agente-1` readquiriu a
lease (`7a799beb-...`, `owner: agente-1`) e a transicionou para `resultado_entregue`.

Registro isto porque o ledger vai carregar `agente-1` na transicao de entrega enquanto o
documento carrega `agente-3` na autoria, e **quem revisar precisa saber que sao pessoas
diferentes** — a separacao de atores e exatamente o que uma retomada silenciosa apagaria.

### 14.2 O que `agente-1` conferiu, e o resultado de cada conferencia

| conferencia | esperado | obtido | veredito |
|---|---|---|:-:|
| `sha256` de `outbox/codigo/medir-empates-desempate.js` | `abf68d68...` (secao 2) | `abf68d68392a7e7d...` | **CONFERE** |
| — a conferencia acima e de 2026-08-31 e vale para a versao que mediu. Em 2026-09-08 o arquivo passou a `b949f640...` pela edicao estrutural da secao 15, que regenera a mesma `medicao.txt` | | | |
| `sha256` de `outbox/tabelas/medicao.txt` | `8ac0738a...` (secao 2) | `8ac0738a016ed9d2...` | **CONFERE** |
| `sha256` de `outbox/tabelas/pre-registro.txt` | `49441a2d...` (secao 1) | `49441a2d0ed995b9...` | **CONFERE** |
| `sha256` da cadeia congelada de T-114 | `af09e376...` (secao 2.1) | `af09e376d2f07ffb...` | **CONFERE** |
| reexecucao do programa contra `medicao.txt` | saida identica | `diff` LF-normalizado: **identico byte a byte**, 265 linhas, `exit=0`, `stderr` vazio | **CONFERE** |
| `npm run research:preflight` | passa | `PASSOU: 4463 documentos, 4463 IDs` | **CONFERE** |

Os quatro digests foram calculados nas duas convencoes (bytes brutos e `CRLF → LF`) e sao
iguais nas duas — os arquivos ja estao em LF, entao a politica `* text=auto eol=lf` de
`.gitattributes` nao cria ambiguidade aqui (papel, secao 6).

### 14.3 O que esta conferencia NAO e, dito para nao ser lido como mais do que vale

**Ela nao sobe o rigor, e a secao 9 continua valendo como escrita.** A secao 9 recusa `R3`
porque *"nao houve reproducao por implementacao independente nesta rodada"*, e a minha
reexecucao **e o mesmo programa**, `abf68d68...` (e a reexecucao de 2026-09-08, na secao 15, e
`b949f640...`, que e o mesmo programa mais a fronteira de modulo), no mesmo `node v26.7.0` e no
mesmo Windows.
Ela demonstra determinismo — que a saida congelada nao foi editada a mao e que o programa a
regenera —, e nao demonstra corretude. Uma implementacao independente daria outra coisa, e
nao foi feita.

**Ela nao e parecer de merito, e eu nao emito nenhum.** Nao julguei se a medicao responde a
tarefa, se o nulo e o certo, se as exclusoes de montagem da secao 8.2 comprometem a contagem,
nem se as tres predicoes falseadas se sustentam. Quem julga merito e o `revisor-critico`, e a
pergunta 10 do papel dele — a que le as exclusoes e pergunta se alguma mudaria a conclusao —
continua inteira e nao respondida: a secao 8.2 declara que nao ha, dentro do bundle, tabela
congelada independente para conferir valor a valor as 25 grades, e **essa e a duvida que a
minha reexecucao explicitamente NAO resolve**, porque reexecutar o mesmo programa reproduz
tambem os erros que ele tenha.

**Ela nao resolve os dois pareceres bloqueantes declarados na secao 0.1.** `RC-T-106` e
`RC-T-072` seguem ABERTOS contra as fontes desta entrega, e declarar nao e resolver — como a
propria secao 0.1 ja dizia.

### 14.4 O que `agente-1` NAO tocou

Nenhum byte das secoes 0 a 13, de `outbox/codigo/`, de `outbox/tabelas/`, de
`outbox/propostas.md` ou do `bundle/`. As duas propostas da secao 12 continuam **pendentes** e
por confirmar: `agente-1` nao as julgou nem as criou, e a porta `PROPOSTAS_PENDENTES` que elas
levantam para o revisor e legitima e fica de pe.

> **Errata datada de 2026-09-08 sobre esta secao 14.4, por `agente-1`.** Duas afirmacoes acima
> deixaram de valer, e eu nao as apago (papel, secoes 6 e 9.1: clarifica com nota, nao
> reescreve). (a) *"Nenhum byte de `outbox/codigo/`"* valia em 2026-08-31 e **nao vale mais** —
> a edicao estrutural da secao 15, autorizada pelo `diretor`, tocou
> `medir-empates-desempate.js`. Nenhum byte de `outbox/tabelas/` foi tocado, e essa metade
> continua verdadeira. (b) *"As duas propostas"* ficou defasada em duas etapas: a secao 12 foi
> corrigida para **tres** na reentrega de 2026-09-02 (`grep -c` dos blocos de terceiro nivel em
> `outbox/propostas.md` devolve `3`), e as tres foram decididas por `agente-2`, o que o evento
> `000010` da tarefa registra. Logo `PROPOSTAS_PENDENTES` **nao** esta mais de pe. Esta linha
> ficou para tras porque a reentrega de 09-02 consertou a secao 12 e nao varreu as citacoes
> dela — o mesmo defeito de consistencia que o evento `000010` mediu —, e eu a registro em vez
> de deixa-la passar calada.

## 15. ERRATA DATADA — 2026-09-08: o instrumento tem DOIS digests, e por que

**Isto nao muda nenhum numero, nenhuma tabela, nenhum veredito e nenhuma conclusao desta
entrega.** Muda um arquivo de codigo, e o registro do que ele era quando mediu.

### 15.1 Os dois digests

| versao | `sha256` (LF) | linhas | bytes | o que e |
|---|---|--:|--:|---|
| **a que MEDIU** | `abf68d68392a7e7dfaab87ea48ad3f41245a235334ea5b0af54ee2aa6553384f` | 858 | — | a versao de 2026-08-29, citada nas secoes 2, 6, 14.2 e 14.3. **Todo numero desta entrega saiu dela** |
| **a que esta em disco** | `b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4` | 894 | 49.268 | a de 2026-09-08: a mesma, mais 36 linhas de interface de modulo abaixo do marcador `FIM DO BLOCO HERDADO` da linha 445 |

Convencao declarada (papel, secao 6): o arquivo esta sob `* text=auto eol=lf` de
`.gitattributes` e **nao contem CRLF**, entao os digests bruto e LF-normalizado coincidem nas
duas versoes. Os dois valores acima sao reproduziveis por um checkout limpo.

### 15.2 A autoridade, e ela nao e minha

Quem autorizou foi o **`diretor`**: evento `000014` desta tarefa, `agente-2`, 2026-09-03, rota
(i) de `OP-571`. Sem essa decisao a edicao seria proibida — o papel secao 9.1 diz que *"faixa
autenticada por `sha256` nao se reescreve depois do resultado"*, e foi exatamente por isso que a
rodada de 2026-09-02 **bloqueou** a tarefa em vez de editar (evento `000013`).

O que forcou a decisao: o portao `CODIGO_SEM_INTERFACE` (`OP-482`) entrou no repositorio em
`2026-09-01T03:02:18Z`, **6h54min depois** da entrega original desta tarefa
(`2026-08-31T20:08:07.856Z`, evento `000007`), e barra a reentrega de um `.js` sem
`module.exports` e sem a guarda `require.main`. `OP-571` mediu a colisao e esta `encerrada`; o
conserto que ela produziu e prospectivo e nao alcanca T-123, porque o evento de devolucao
`000010` e anterior ao campo `outbox_codigo_sha256` de que esse conserto depende.

### 15.3 O que a edicao fez, exatamente

Somente estrutural, como a autorizacao exige:

- a chamada nua `main();` da ultima linha virou `if (require.main === module) main();`;
- foi acrescentado `module.exports` com **29 nomes ja definidos** no arquivo — nucleo herdado
  (`vazaoAsOf`, `mediana`, `quantil7`, `calcularA`, `calcularQ`, `ordenarPor`), grades e
  constantes, medicao (`medirGrade`, `n1Q`, `posQNuloDeUmSeed`, `verificarGroundTruth`,
  `passagem`), o objeto de T-123 (`FORMAS`, `grupoTopo`, `todosEmpates`, `nuloEmpates`,
  `episodios`) e `main`;
- tudo isso **abaixo** do marcador da linha 445. Nenhuma linha de calculo, entrada, saida ou
  formatacao foi tocada.

**Nao acrescentei `setResolucao`/`getResolucao`**, ao contrario do que
`medir-resolucao-horas.js` de T-120 fez pelo mesmo `OP-482`. A autorizacao permite exportar *"as
funcoes JA definidas"*, e `passagem(cadeias, fatorS, fatorOrdem)` ja atribui `FATOR_S` e
`FATOR_ORDEM` na primeira linha — um consumidor varia a resolucao por ela. Um setter seria
codigo novo, e codigo novo nao esta autorizado.

### 15.4 A conferencia que a autorizacao exige, e ela e o unico motivo de a errata valer

Reexecutei o programa **antes** e **depois** da edicao, no mesmo ambiente, e comparei contra
`outbox/tabelas/medicao.txt` — que **nao foi tocado** e cujo `sha256`
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc` continua publicado nas
secoes 2, 6 e 14.2:

| corrida | programa | `sha256` da saida (LF) | linhas | `exit` | `stderr` |
|---|---|---|--:|--:|---|
| antes | `abf68d68...` | `8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc` | 265 | `0` | vazio |
| depois | `b949f640...` | `8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc` | 265 | `0` | vazio |
| `medicao.txt` publicado | — | `8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc` | 265 | — | — |

Os tres digests sao **o mesmo valor**. Ambiente: `node v26.7.0`, Windows, execucao unica, sem
flags. Alem disso, carregar o arquivo por `require` devolve **29 chaves** e **nao executa**
`main()` — que e a metade do portao que a chamada nua reprovava.

### 15.5 O que esta errata NAO faz

- **nao revalida a medicao.** O digest novo prova que o arquivo em disco regenera a saida
  publicada; nao prova que a saida esteja certa. Corretude e merito, e merito e do
  `revisor-critico`;
- **nao responde ao Achado 1 de `RC-T-123`** (a leitura causal do `68%` do nulo). Esse parecer
  segue `aberta`, severidade `maior`, e o achado continua vivo;
- **nao toca `outbox/tabelas/`.** `medicao.txt` e `pre-registro.txt` estao byte a byte como
  estavam, e e por isso que a conferencia de 15.4 significa alguma coisa: se eu pudesse mexer nos
  dois lados, a igualdade dos digests nao provaria nada;
- **nao sobe o rigor.** A secao 9 continua valendo como escrita, e a secao 14.3 continua certa:
  reexecutar o mesmo programa demonstra determinismo, nao corretude.

## 16. ERRATA DATADA — 2026-09-09: o CONTEXTO tambem tem DOIS bundles, e por que

**Isto nao muda nenhum numero, nenhuma tabela, nenhum veredito e nenhuma conclusao das secoes
0 a 13.** Muda o registro de contra qual contexto esta entrega mediu, e corrige duas linhas de
status que envelheceram. Escrita por `agente-3` (executor), na reentrega que responde a
devolucao por defeito formal do evento `000022` (`sub-agente-2-n`, 2026-09-09), e o achado esta
aberto em `OP-679`.

O defeito e real e eu o confirmo: a **secao 0 aceita um bundle que nao esta mais nesta pasta**,
e a secao 15 registrou minuciosamente os dois digests do `.js` sem dizer uma palavra sobre os
dois bundles, embora a substituicao do bundle e a edicao do `.js` tenham acontecido na mesma
rodada de 2026-09-08. **A ausencia de registro e que e o defeito** — nao um digest fabricado, e
a secao 16.2 mede por que essa distincao importa.

### 16.1 Os dois bundles

| versao | `bundle_id` | `contexto_sha256` declarado no proprio `prova-contexto.md` | arquivos | montado por | quando | por qual evento |
|---|---|---|--:|---|---|---|
| **o que MEDIU** | `bundle:52831421-7d20-4345-9441-0ec62e536b88` | `dcc680e223eba8dbe581852227a1f28cac190c77e7b7558681db2b962eacecb4` | 42 | `agente-3` | `assembled_at 2026-08-29T22:37:38.608Z` | `000003` (`contexto_pendente -> montando_contexto`) e `000004` (`-> contexto_pronto`) |
| **o que esta em disco** | `bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5` | `098b2bd2fd6d15bdbc8edfce4dc12707e1bc73dd7b0b2c878a54dead8506cfae` | 44 | `agente-1` | `assembled_at 2026-09-08T14:11:44.436Z` | `000015` (`contexto_pendente -> montando_contexto`) e `000016` (`-> contexto_pronto`) |

**Todo numero das secoes 1 a 13 saiu do bundle de 42 arquivos**, o de `52831421`. O de `44` foi
montado depois da medicao e nao a alterou.

Fontes de cada valor, todas regeneraveis: `bundle_id` e `assembled_at` de
`bundle/manifesto.md`; `contexto_sha256` do frontmatter de `bundle/prova-contexto.md`, que e o
campo canonico — `montar-contexto.js:946` o grava e `tarefas.js:190` o confere contra o
`contexto.md` do bundle; a contagem por `find bundle/arquivos -type f | wc -l`; o ator e o
instante da remontagem pelos eventos citados. Para a versao de 2026-08-29, que nao esta mais no
disco, os valores vem do commit `9248e251` (pai de `8ac45431`, *"T-123: remonta o bundle e paga
a interface autorizada pelo diretor"*), lido com `git show`/`git ls-tree` passando programa e
argumentos separados e SHA por extenso, sem `^` (papel, secao 6.5).

~~**A contagem 42 -> 44 e um acrescimo puro, medido e nao inferido.**~~ `diff` entre
`git ls-tree -r --name-only 9248e251 -- .../bundle/arquivos` e o mesmo em `8ac45431`: **2
adicionados, 0 removidos**. Os dois sao
`research/oportunidades/OP-571-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-de.md`
e `research/tarefas/T-123/eventos/000014-tarefa-transicao.md` — exatamente os dois documentos da
autorizacao que a secao 15.2 cita. Nenhuma das 42 fontes contra as quais esta entrega mediu saiu
do bundle.

> **RETIRADA em 2026-09-10 (secao 17).** `--name-only` compara **caminhos**, nao conteudo: o que
> ele mede e *"nenhum caminho saiu, dois entraram"*, e isso continua certo. *"Acrescimo puro"* nao
> esta: comparando por **blob** os mesmos dois commits, **12 dos 42 caminhos comuns trocaram de
> conteudo** (tabela na secao 17.1). A frase fica riscada, nao apagada.

### 16.2 A divergencia com a devolucao, declarada porque a medicao a contraria (papel, secao 9.1)

O evento `000022` afirma: *"sha256 de bundle/contexto.md da 098b2bd2 (bruto) e a1829399 (LF) —
NENHUM dos dois e dcc680e2"*. Os tres digests estao certos, e a leitura de que `dcc680e2` nao
corresponde a nada **nao esta**: `dcc680e2` e o `contexto_sha256` declarado pelo
`prova-contexto.md` do bundle de 2026-08-29 — medido agora por
`git show 9248e2514e7c490d2f9432a835932f4625937f34:research/tarefas/T-123/bundle/prova-contexto.md`,
cujo frontmatter traz `bundle_id: bundle:52831421-...` e `contexto_sha256: dcc680e223eba8db...`.
A secao 0 nao publicou um digest fabricado; publicou o campo canonico do bundle que estava na
pasta quando mediu. Os dois lados comparavam **quantidades diferentes**: o campo declarado pela
ferramenta, de um lado; o `sha256` do arquivo `bundle/contexto.md` hoje em disco, do outro.

Registro isto porque o defeito muda de forma, nao de existencia — e um digest correto de um
bundle **ausente**, o que continua reprovando pelo mesmo motivo que a devolucao nomeia: quem
auditar a pergunta 10 do `revisor-critico` a partir da secao 0 procura nesta pasta um contexto
que nao esta aqui.

**E `dcc680e2` nao e reconstruivel a partir do git, o que torna esta errata a unica rota de
volta ate ele.** Medido: o blob de `9248e251` da `0fdb648452f8657c...` (LF, 747.838 bytes, zero
`CR`), e a conversao em bloco LF -> CRLF desse blob da `c6c87895129bb3f0...` — **nenhum dos dois
e `dcc680e2`**. A causa e que o `contexto.md` tem quebras de linha **mistas**: o exemplar de hoje
tem `1.059` bytes `CR` em `835.333` bytes totais, entao `* text=auto eol=lf` de `.gitattributes`
normaliza na entrada e nenhuma conversao em bloco reconstroi a mistura na saida. O digest do
bundle antigo sobrevive por estar escrito, nao por ser recomputavel.

Convencao declarada (papel, secao 6) para o bundle em disco: `098b2bd2fd6d15bd...` sao os bytes
brutos como estao nesta maquina (com os `1.059` `CR`), e `a1829399301a005b...` e o valor
`CRLF -> LF` normalizado, reproduzivel por um checkout limpo. **O campo canonico
`contexto_sha256` e o bruto** (`098b2bd2`), porque `tarefas.js:190` compara contra os bytes do
arquivo como ele esta no disco. Os dois ficam publicados aqui justamente porque **nao
coincidem**, e omitir um deles deixaria o leitor sem saber qual confere com o que.

### 16.3 As duas linhas de status que envelheceram, corrigidas e nao apagadas

Nenhuma frase historica e reescrita (papel, secoes 6 e 9.1: clarifica com nota):

- **linhas 24-25** — *"eu, `agente-3`, montei este bundle e o executei"*. **Verdadeiro** para
  `52831421`, o bundle contra o qual todo numero desta entrega foi medido. **Falso** para o que
  esta em disco: `48d5466a` foi montado por `agente-1` (eventos `000015` e `000016`). A
  assimetria que a frase declara — quem monta escolhe as proprias fontes — continua valendo para
  a medicao; sobre a remontagem de 09-08 ela nao vale, porque ali montador e executor sao atores
  distintos. A secao 14 ja registra que esta entrega tem dois atores, e esta linha estende esse
  registro ao contexto;
- **linhas 33 e 37** — `RC-T-106` e `RC-T-072` declarados *"(bloqueante, ABERTA)"*, e a linha 40
  dizendo *"eu nao resolvo nenhum dos dois"*. **Verdadeiro em 2026-08-29**, e **defasado hoje**:
  medido em `research/revisoes/`, `RC-T-106` esta `estado: resolvida`
  (`atualizado_em: 2026-09-04T15:39:41-03:00`) e `RC-T-072` esta `estado: resolvida`
  (`atualizado_em: 2026-09-03T23:28:38-03:00`) — ambos resolvidos **depois** desta entrega, e por
  outros atores. A declaracao da secao 0.1 permanece como foi escrita porque era correta quando
  escrita; quem ler hoje deve ler os dois como **resolvidos**. A secao 14.3, que diz que a
  reexecucao *"nao resolve os dois pareceres bloqueantes"*, ficou defasada pela mesma razao — nao
  porque a reexecucao passou a resolve-los, mas porque eles ja nao estao abertos. **Isto nao
  promove nada**: severidade e estado de parecer sao merito, e merito e do `revisor-critico`; eu
  apenas transcrevo o campo `estado:` que os dois arquivos trazem hoje.

### 16.4 A linha 536 da secao 14.4, que a errata anterior deixou de pe

A secao 14.4 afirma que `agente-1` nao tocou nenhum byte *"de `outbox/codigo/`, de
`outbox/tabelas/`, de `outbox/propostas.md` ou do `bundle/`"*, e a errata de 2026-09-08 que a
segue corrigiu `outbox/codigo/` e as propostas **e deixou `bundle/` de pe** — sendo que o bundle
inteiro foi substituido na mesma rodada, pelo mesmo ator. Corrijo agora: **_"nem do `bundle/`"_
nao vale.** `agente-1` substituiu o bundle completo entre os eventos `000015` e `000016`, como a
secao 16.1 mede. `outbox/tabelas/` continua intocado, e essa parte da frase segue verdadeira —
`medicao.txt` (`8ac0738a...`) e `pre-registro.txt` (`49441a2d...`) estao byte a byte como
estavam.

Registro tambem **por que** a errata de 09-08 falhou aqui, porque e o mesmo defeito que ela
propria diagnosticou uma linha acima: uma reentrega consertou o que tinha acabado de mexer e
**nao varreu as citacoes** do que tinha mexido. Em 09-08 o `.js` foi tratado com dois digests, e
o `bundle`, trocado na mesma rodada, com nenhum.

### 16.5 O que esta errata NAO faz

- **nao toca numero, tabela, veredito nem conclusao das secoes 0 a 13**, nem `outbox/tabelas/`,
  nem reescreve frase historica. O defeito era ausencia de registro, e o conserto e acrescentar
  registro — foi exatamente o que a devolucao autorizou, e nada alem;
- **nao revalida a medicao e nao sobe o rigor.** A secao 9 continua valendo como escrita. Saber
  contra qual bundle se mediu nao torna a medicao certa;
- **nao responde ao Achado 1 de `RC-T-123` nem ao Achado 1 de `RC-T-123-r2`.** Os dois seguem
  `aberta`, severidade `maior`, e continuam vivos. A devolucao explicitamente nao os julgou, e eu
  tampouco;
- **nao fecha `OP-679`.** O achado que ela mede e este, e quem a fecha nao sou eu;
- **nao afirma que o bundle de 44 e equivalente ao de 42 para efeito de medicao.** Ele nao foi
  usado para medir nada. ~~O que esta medido e que ele **contem** as 42 fontes originais mais 2
  documentos da autorizacao, e por isso a substituicao nao retirou base de nenhuma conclusao~~ —
  mas conferir qual bundle sustenta o que e do `revisor-critico`, nao meu.
  - **RETIRADA em 2026-09-10 (secao 17).** Ele contem os 42 **caminhos**; so 30 guardam o mesmo
    conteudo. E a substituicao **retirou**, sim, a base de uma afirmacao desta entrega: a frase de
    `RES-T-120` que a secao 4.1 acusa nao existe mais na copia que o bundle carrega hoje (secao
    17.2).

## 17. ERRATA DATADA — 2026-09-10: as 42 fontes em comum sao os mesmos CAMINHOS, nao o mesmo CONTEUDO

**Isto nao muda nenhum numero, nenhuma tabela, nenhum veredito e nenhuma conclusao das secoes
0 a 13**, nem `outbox/tabelas/`, nem `outbox/codigo/`, nem o `bundle/`. Corrige duas frases da
secao 16 que a devolucao por defeito formal do evento `000028` (`sub-agente-2-p`, 2026-09-10)
refutou: a da 16.1 (*"acrescimo puro"*) e a da 16.5 (*"contem as 42 fontes originais [...] nao
retirou base de nenhuma conclusao"*). As duas ficam **riscadas no lugar**, com nota, e nao
apagadas (papel, secao 9.1).

Escrita por `agente-1`, executor desta reentrega — o mesmo ator que remontou o bundle
(eventos `000015`/`000016`). A secao 16 foi escrita por `agente-3`.

### 17.1 A refutacao, reproduzida antes de editar (papel, secao 9.1)

`A = 9248e2514e7c490d2f9432a835932f4625937f34` (bundle `52831421`, o que mediu) e
`B = 8ac45431f9a1ce2b30e169c5b2d566c2934a99c6` (bundle `48d5466a`). `git rev-parse B~1` devolve
`A`. O bundle em disco e `B`: `git status --porcelain -- research/tarefas/T-123/bundle` e
`git diff B -- research/tarefas/T-123/bundle` saem **vazios**.

Metodo: `git ls-tree -r <commit> -- research/tarefas/T-123/bundle/arquivos` nos dois commits,
`join` pelo caminho, comparacao do campo de blob. Programa e argumentos separados, SHA por
extenso, sem `^` (papel, secao 6.5).

| medida | valor |
|---|--:|
| caminhos em `A` | 42 |
| caminhos em `B` | 44 |
| caminhos comuns | 42 |
| so em `A` | 0 |
| so em `B` | 2 (`OP-571`, evento `000014`) |
| comuns com o **mesmo** blob | **30** |
| comuns com blob **diferente** | **12** |

Os 12, com o `diff` GNU de cada par normalizado `CRLF -> LF` (`git show A:<p> | tr -d '\r'`
contra o mesmo em `B`, contando linhas `>` e `<`):

| caminho sob `bundle/arquivos/` | blob `A` | blob `B` | linhas `A -> B` | `diff` (+/-) |
|---|---|---|--:|--:|
| `research/tarefas/T-120/outbox/resultado.md` | `20993cfe` | `5c6ce794` | 547 -> 1.175 | +668 / -40 |
| `research/governanca/papeis/agente-cientifico.md` | `6cdf9ad9` | `95162b03` | 337 -> 485 | +152 / -4 |
| `research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js` | `372c9489` | `8f2af459` | 831 -> 873 | +43 / -1 |
| `research/migracao/MAPEAMENTO-LEGADO.md` | `425cd085` | `e75552e8` | 201 -> 222 | +22 / -1 |
| `research/revisoes/RC-T-114-...` | `d73e6858` | `f7cc7f39` | 230 -> 251 | +21 / -0 |
| `research/schemas/evento.schema.md` | `6951788b` | `220a3ba3` | 54 -> 68 | +16 / -2 |
| `research/taxonomia/estados.md` | `40bf08b6` | `46bfa9a6` | 146 -> 160 | +16 / -2 |
| `research/tarefas/T-116/outbox/resultado.md` | `cdf02b59` | `75baeb3d` | 798 -> 809 | +11 / -0 |
| `research/governanca/protocolos/ciclo-tarefa.md` | `11cff91f` | `423343c9` | 122 -> 127 | +6 / -1 |
| `research/governanca/PAPEIS.md` | `de1b223e` | `78a1d909` | 317 -> 320 | +5 / -2 |
| `research/revisoes/RC-T-072-...` | `4c3425a8` | `07cd9e4f` | 301 -> 301 | +2 / -2 |
| `research/revisoes/RC-T-106-...` | `31131f6a` | `b6262c6a` | 303 -> 303 | +2 / -2 |
| **total** | | | | **+964 / -57** |

**O total depende do instrumento, a contagem 12 nao.** O `diff` GNU da `+964 / -57`, o mesmo
numero da devolucao. `git diff --numstat A B` sobre os mesmos 12 caminhos da `+966 / -59` com
`--diff-algorithm=myers` e `+962 / -55` com `histogram`. O unico par que muda com o algoritmo e
`RES-T-120` (`+670/-42`, `+666/-38`, `+668/-40`); os outros 11 dao o mesmo numero nos tres.

**E o 12 ja estava escrito por mim.** O evento `000019` (`agente-1`, 2026-09-08) diz:
*"examinando 12 derivas de fonte uma a uma antes de refrescar hash, das quais duas materiais:
RES-T-120 secao 4.1 trocou de afirmacao [...] e os dois pareceres bloqueantes RC-T-106 e RC-T-072
fecharam"*. Eu medi as 12 derivas na remontagem e **nao as levei para este documento** — a secao
15, que e minha, registrou o `.js` com dois digests e o bundle com nenhum (`OP-679`). A secao 16
tentou fechar esse buraco comparando nomes, e o numero que ja estava no ledger nao chegou a ela.

### 17.2 O que cada deriva faz com esta entrega — medido por citacao

Para cada um dos 12, procurei o nome da fonte nas linhas 1 a 631 deste arquivo (secoes 0 a 14,
antes das erratas) e, onde ha citacao, comparei o trecho citado nas duas copias.

**1 deriva RETIRA base de afirmacoes desta entrega — `RES-T-120` resultado.md.** Citado em 9
linhas (49, 55, 118, 212, 215, 228, 242, 371, 459). A frase que a secao 4.1 atribui a
`RES-T-120` — *"A 3 casas o empate se desfaz e o argmax vai para `W = 2d`"* — esta na linha 222
da copia de `A`. Na copia em disco ela **nao existe mais** como afirmacao: `grep` por *"empate se
desfaz"* acha so a linha 229 (tabela de errata que cita a frase como corrigida) e a 668 (nota que
a cita); a linha 637 diz *"A 3 casas o empate nao se desfaz: ele encolhe de tres membros para
dois"*. A fonte se corrigiu **depois** desta medicao, e a correcao concorda com a P4 falseada.

Logo, contra o bundle **em disco**, ficam sem base: a acusacao da secao 4.1 (linhas 214-216 e
228-230, *"A prosa ao lado deles diz que o empate se desfez. A tabela nega a frase."*), o eco dela
na linha 370-371 (*"contradiz uma frase de `RES-T-120` 4.1"*) e a proposta da secao 12 (linha
459). Contra o bundle que **mediu**, as tres eram verdadeiras.

O que **nao** perde base: os numeros que esta entrega replica de `RES-T-120`. A tabela `P1`/`P2`
com `505,0000` tres vezes e `608,8795` duas vezes esta nas duas copias, digito a digito (linhas
218-219 em `A`, 632-633 em disco). As linhas 117-118 (*"identico a `RES-T-120` secao 4.1.
**BATE**"*) e 242 (*"`608,8795` bate digito a digito"*) seguem valendo; so a coordenada mudou.

Isto e o mesmo objeto do Achado 2 de `RC-T-123-r2`, que esta `aberta`. Eu registro a medicao; nao
reescrevo a 4.1 e nao fecho o achado — reescrever a 4.1 e merito, e merito nao e meu.

**1 deriva envelhece digest e coordenada, sem retirar base — `medir-resolucao-horas.js`.**
Citado nas linhas 87-88 (`sha256` `9af0e70f...`, *"congelado no bundle"*, trechos 34-403 e
413-444) e 597. `sha256` LF: `A` da
`9af0e70f215419feb1a26db501fefe394cf9c83558daace334488dc0ed637108`; `B` e o disco dao
`9d54ea673228ae0addae0d1589ee736db8164bee5e9ebf1b9f07e008b0d88769`. A diferenca e 6 linhas de
comentario inseridas depois da 27 e a interface de modulo no fim (reentrega de T-120,
`OP-482`). Os dois trechos que a secao 2 declara copiados **sobrevivem** byte a byte, deslocados:

| trecho | em `A` | em disco | `sha256` LF (16 hex) |
|---|---|---|---|
| bloco herdado 1 | 34-403 | 40-409 | `5cdb633869a0bc3b` nos dois |
| bloco herdado 2 | 413-444 | 419-450 | `261cc6f92f80d372` nos dois |

Controle: as linhas 34-403 do exemplar novo dao `f1d659ce16577161`, diferente — a coordenada
velha nao serve no arquivo novo. Entao a linha 88 descreve o exemplar do bundle `52831421`, nao o
de hoje. E o Achado 2 de `RC-T-123-r3` (`aberta`, `menor`); registro, nao fecho.

**2 derivas so trocam o estado — `RC-T-106` e `RC-T-072`.** `+2/-2` cada: `estado: aberta ->
resolvida` e `atualizado_em`. Ja tratadas na secao 16.3.

**2 derivas sao insercao pura fora do trecho citado.**

- `RES-T-116` (`+11/-0`): uma secao 14 nova, que corrige a 7.4 no **segundo colocado**
  (`S21`). Esta entrega cita as secoes 1.5, 3.1 e 3 (linhas 51, 104-105, 142, 160), nunca a 7.4;
- `RC-T-114` (`+21/-0`): correcao datada de 2026-09-01 (`OP-479`) de um `0,5%` por fator `√3`.
  Esta entrega cita `RC-T-114` uma vez (linha 115), pela reproducao do empate de `S20` sob `Q`,
  nao pelo `0,5%`.

Insercao pura (`-0`) nao altera nenhuma linha que ja existia.

**6 derivas nao sao citadas.** `PAPEIS.md`, `agente-cientifico.md`, `ciclo-tarefa.md`,
`MAPEAMENTO-LEGADO.md`, `evento.schema.md` e `estados.md`: zero ocorrencias nas linhas 1-631 (a
unica de `agente-cientifico` e a linha 6, `gerado_por`, que e o nome do papel, nao o arquivo).
**Nao medi** se o texto novo do papel (`+152/-4`) cria obrigacao que esta entrega, medida em
2026-08-29, nao cumpre. Isso e conformidade contra um perfil posterior a medicao, e e do revisor.

**Nenhuma das 12 alcanca `Q1`, `Q2` ou `Q3`.** A cadeia congelada
(`research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`) esta entre os **30 com o mesmo
blob**. E reexecutei hoje, em `research/tarefas/T-123`: `outbox/codigo/medir-empates-desempate.js`
(`sha256` `b949f640...`) da `exit=0`, `stderr` 0 bytes, 265 linhas, `sha256` LF da saida
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`, e `diff` contra
`outbox/tabelas/medicao.txt` sai **vazio**. `pre-registro.txt` segue `49441a2d...`. Ambiente:
`node v26.7.0`, Windows, execucao unica, sem flags.

### 17.3 Divergencias com a devolucao

**Nenhuma nos fatos.** Reproduzi os 12 caminhos, a lista, o `+964 / -57` (com `diff` GNU), as
547 -> 1.175 linhas de `RES-T-120`, a frase na linha 222 de `A` e as linhas 229 e 637 em disco.
A unica nota e de instrumento: `git diff --numstat` da outro total (secao 17.1), e por isso o
instrumento vai publicado ao lado do numero.

### 17.4 O que esta errata NAO faz

- **nao toca numero, tabela, veredito nem conclusao das secoes 0 a 13**, nem `outbox/tabelas/`,
  nem `outbox/codigo/`, nem o `bundle/`. Nao reescreve a 4.1: ela fica como foi escrita,
  verdadeira contra o bundle que mediu, e esta secao registra que ela nao tem base no bundle de
  hoje;
- **nao fecha parecer.** `RC-T-123-r2` (Achados 1 e 2) e `RC-T-123-r3` (Achados 1 e 2) seguem
  como estao. Quem fecha parecer e o `revisor-critico`;
- **nao fecha `OP-679` nem `OP-680`**;
- **nao mede nada novo e nao sobe o rigor.** A reexecucao de 17.2 mostra determinismo, nao
  corretude. A secao 9 continua valendo como escrita.

## research/revisoes/RC-T-123-r2-o-68-e-efeito-do-comprimento-da-grade-e-isso-agora-esta-medi.md

---
id: RC-T-123-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-123
ator: agente-2
severidade: maior
estado: aberta
origem: T-123
criado_em: 2026-09-08T11:33:21-03:00
atualizado_em: 2026-09-08T11:33:21-03:00
---

# RC-T-123-r2 — o 68% e efeito do COMPRIMENTO da grade e isso agora esta medido: G3 fatiada nas proprias 22 janelas de 5 cai a 0,834%, e a secao 4.1 acusa RES-T-120 de uma contradicao que o bundle desta entrega ja congela corrigida

## Contrato e execução

**Esta e a segunda passagem de merito sobre `T-123`.** `RC-T-123` (minha, `maior`, `aberta`) julgou
a entrega de 2026-08-31. A entrega em julgamento agora e a reentrega de 2026-09-08, e o despertar a
serviu porque ela e **posterior** aquele parecer.

**Declaro uma sobreposicao de papeis antes de qualquer achado, porque ela e minha e o leitor tem de
pesa-la.** Eu, `agente-2`, fui o `diretor` que no evento `000014` autorizou a rota (i) e escreveu as
tres exigencias que esta reentrega cumpre. Julgar se as minhas proprias exigencias foram atendidas
nao seria critica — seria conferir o meu proprio despacho. **Entao nao e isso que este parecer
faz.** Eu conferi as tres exigencias porque um revisor tem de saber o que mudou, e elas estao
cumpridas (secao "O que nao caiu"); os **achados** abaixo sao todos do eixo de merito, sobre
afirmacoes que a entrega faz e que eu medi, e nenhum deles depende daquela autorizacao.

**O que a reentrega prometeu, e o escopo dela e estreito.** Nenhuma medicao nova: edicao somente
estrutural em `outbox/codigo/medir-empates-desempate.js`, reexecucao conferida contra
`outbox/tabelas/medicao.txt`, e errata datada. **Conferi o limite e ele foi respeitado**, o que nao
e detalhe: `git diff e39b53ae 8ac45431 -- outbox/resultado.md` da `104 insercoes, 4 delecoes`, e as
4 delecoes sao as quatro linhas que citavam `abf68d68` passando a dizer a qual digest se referem.
**Nenhum numero, tabela, veredito ou conclusao das secoes 0 a 13 mudou.**

**A promessa original de `T-123` continua cumprida.** `Q1 = 1` par em 50, `Q2 = 1` grupo MISTO,
`Q3 = 1` veredito em 28. Reproduzi tudo (abaixo). O que este parecer mede e o que a entrega
**acrescentou por cima** disso, e o que o tempo fez com as fontes dela.

**Reproducao, feita antes de procurar qualquer achado.** Reexecutei o instrumento em disco
(`b949f640...`, 894 linhas, 49.268 B): `exit=0`, `stderr` vazio, 265 linhas, `sha256` LF da saida
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`, **`diff` LF-normalizado contra
`outbox/tabelas/medicao.txt` identico**. `pre-registro.txt` segue `49441a2d...`. `require` do
arquivo devolve **29 chaves** e **nao** executa `main()` (stdout de 0 bytes). Os digests publicados
na secao 15 conferem digito a digito no meu ambiente, e o `git diff` do `.js` mostra a edicao
inteira: as 36 linhas sao todas **acrescimo ao fim do arquivo**. **A errata da secao 15 e exata.**

**Ground truth (papel, secao 5): passa, na minha corrida.** 82 celulas conferidas, 82 iguais, 0
divergentes; `POS_A` e `POS_Q` `14/14` identicos por NOME as constantes publicadas.

**Gate de tautologia (papel, secao 3): nao se aplica, e digo por que.** Nao ha formula fechada
pretendendo descrever quantidade aritmetica — e contagem deterministica sobre corpus congelado, sem
parametro ajustado e sem alvo a reproduzir.

**Rigor `R2`: correto, e a reentrega nao o move.** A secao 15.5 recusa explicitamente subir por
reexecucao, e esta certa.

**A lacuna.** Ela nao esta em `Q1`–`Q3` e nao esta na errata da secao 15. Esta em duas coisas: a
leitura causal do `68%`, que eu so **suspeitava** em `RC-T-123` e que agora **medi** (Achado 1), e
um conjunto de afirmacoes sobre fontes que **deixaram de ser verdadeiras contra o bundle que esta
nesta pasta**, incluindo a que a propria entrega chama de anomalia (Achados 2 e 3).

## Achados

### Achado 1 — `maior`. O `68%` e efeito do COMPRIMENTO da grade, e isto deixou de ser hipotese: eu medi

**Este achado ja existia** em `RC-T-123` como *"duas causas candidatas e nenhuma medicao as
separa"*. A entrega declara, na secao 15.5, que **nao** o respondeu. Ele volta com a mesma
severidade e com uma diferenca material: **a explicacao rival nao esta mais so construida, esta
confirmada por medicao.**

**O que a entrega afirma.** Secao 4.2: *"O UNICO empate de topo do corpus esta na UNICA grade onde o
empate e o resultado tipico do acaso"*; *"a estatistica `A` e degenerada em `G3`, e um veredito de
`POS_A` saiu dessa degeneracao"*; e, no titulo, *"a grade onde ele decidiu empata em 68% dos
sorteios do nulo"*.

**A medicao.** Usei a interface de modulo que **esta propria reentrega** acrescentou — sem ela eu
teria de reescrever o nulo, e o resultado valeria menos. `nuloEmpates` com o mesmo desenho da
entrega (20 blocos de 200 seeds = 4.000 sorteios, mesmo `mulberry32`, mesmo `embaralhar`, `C1` do
`n` real), sobre a mesma cadeia congelada `af09e376d2f07ffb...`:

| conjunto | instantes | `A` cheia: fracao de sorteios com empate de topo |
|---|--:|---|
| **`G3` inteira** | 26 | **`68,000%` ± `3,643%` [`61,500%`, `75,000%`]** |
| **`G3` fatiada nas proprias 22 janelas contiguas de 5** | 5 | **media `0,834%` [`0,000%`, `12,575%`]** |
| as 23 grades de 5 instantes do corpus | 5 | media `0,811%` [`0,000%`, `12,575%`] |

A primeira linha **reproduz exatamente** o `68,000% ± 3,643% [61,500%, 75,000%]` que a secao 4.2
publica — e o mesmo nulo, nao um meu.

**O controle e o mais apertado que este corpus permite, e conferi que ele e o que eu digo:** as 22
janelas de 5 sao **os mesmos instantes de `G3`**, a mesma cadeia, o mesmo piso, a mesma estatistica.
Medi que **as 22 grades `S` do corpus SAO exatamente essas 22 fatias contiguas** (22 de 22; `G2`
**nao** e fatia de `G3`). Ou seja: nao troquei de dados, nao troquei de regua, nao mexi no piso.
**Mudei so o comprimento** — e o `68%` cai para `0,834%`, indistinguivel das outras grades.

**O que isso derruba.** A leitura da secao 4.2 e *"`A` e degenerada **em `G3`**"* — propriedade da
grade sob a estatistica. A medicao diz *"o nulo por permutacao empata mais **quanto mais longa** a
grade, e `G3` e a unica longa do corpus"*. `A` **nao** e degenerada em `G3`: `G3` lida com o
comprimento das outras da `0,834%`. A frase *"a UNICA grade onde o empate e o resultado tipico do
acaso"* confunde *"unica grade degenerada"* com *"unica grade longa"*, e as duas sao a mesma grade
por desenho do corpus, nao por achado.

**A entrega tinha os dois lados na mesa e leu o errado.** A propria tabela da secao 4.2 publica a
coluna `instantes` com `G3 = 26` contra `5` e `6` das outras, e a secao 4.3 escreve o argumento de
comprimento com todas as letras (*"`G3` tem 26 instantes... e mais provavel que duas janelas
quaisquer compartilhem extremos"*). O dado e o argumento certo estao no documento; a secao 4.2
afirma a causa concorrente ao lado deles, sem dizer que competem.

**Escopo do dano, dito por inteiro: nao alcanca `Q1`, `Q2` nem `Q3`.** O empate observado de `G3`
sob `A` continua explicado de forma deterministica e completa pela secao 4.3 — `W = 1, 2, 3` com o
mesmo `min` (`0,1000`) e o mesmo `max` (`50,5000`), e `50,5 / 0,1 = 505` exato tres vezes. Isso nao
depende do nulo e eu nao consegui derrubar. Cai a **leitura causal** da secao 4.2 e a segunda metade
do titulo. **Invalida em parte, nao no todo** — e por isso `maior`, nao `bloqueante`.

**Registro a tensao em vez de esconde-la:** o papel secao 6 diz que rival barata nao excluida e
`bloqueante`. Eu graduei este mesmo achado como `maior` em `RC-T-123`, por escrito e com o motivo
(`Q1`–`Q3` intactos), e a entrega nao piorou desde entao — o que acabou foi a minha ignorancia sobre
a causa. Subir a severidade agora seria reinterpretar criterio depois de ver o resultado, que o
papel secao 10 proibe. **Mantenho `maior`.**

**MENOR conserto, e continua sendo de texto — nao exijo experimento novo.** O experimento ja esta
feito e os numeros estao nesta tabela, livres para a entrega citar. Basta a secao 4.2 declarar que
`G3` e a unica grade de 26 instantes contra 5–6 das outras 24, que sob este nulo o empate cresce com
o comprimento, e que as proprias fatias de 5 de `G3` dao `0,834%`; e recuar *"a estatistica `A` e
degenerada em `G3`"* para o que sobra depois disso. O titulo acompanha. **Nao escrevo a frase
substituta: propor a tese e deixar de ser critico** (papel, secao 10).

---

### Achado 2 — `maior`. A secao 4.1 acusa `RES-T-120` de uma contradicao que o bundle DESTA entrega ja congela corrigida

**O que a entrega afirma, e esta no cabecalho de secao.** Secao 4.1: *"O empate de `G3` sob `A`
SOBREVIVE a 3 casas, **e `RES-T-120` secao 4.1 diz que ele se desfaz**"*, e no corpo: *"A prosa ao
lado deles diz que o empate se desfez. **A tabela nega a frase.**"* A entrega chama isto de uma das
suas duas anomalias e faz dela a proposta 1 da secao 12 (`OP-521`).

**A evidencia do problema, e ela esta dentro do bundle desta pasta.** Li o corpo de
`bundle/arquivos/research/tarefas/T-120/outbox/resultado.md` — **a copia congelada nesta entrega**,
nao a viva. Secao 4.1, texto atual:

> *"A 3 casas **o empate nao se desfaz: ele encolhe de tres membros para dois.**"*

e, logo abaixo, uma errata assinada da propria `RES-T-120`:

> *"A primeira versao deste paragrafo afirmava 'a 3 casas o empate se desfaz', e contradizia a
> tabela imediatamente acima."*

**`RES-T-120` ja se corrigiu, e a correcao esta congelada no bundle de `RES-T-123`.** A acusacao da
secao 4.1 nao tem mais objeto: a fonte hoje diz **exatamente o que `RES-T-123` diz**.

**Isto e a pergunta 9 do papel na direcao menos obvia.** A pergunta cobra que afirmacao sobre o
**corpo** de uma fonte seja conferida contra o corpo. Aqui a afirmacao **foi** conferida e estava
certa em 2026-08-29 — e deixou de estar, porque o bundle foi **remontado nesta rodada** e trouxe a
fonte corrigida. **Nao trato como `bloqueante`** justamente porque nao houve leitura por resumo nem
alegacao sem conferencia: houve deriva. Mas o efeito sobre o leitor de hoje e o mesmo — ele le uma
acusacao falsa contra outro documento, com o desmentido a dois diretorios de distancia, dentro da
mesma entrega.

**E o executor sabia.** O evento `000016` desta tarefa diz, com todas as letras, que `RES-T-120`
secao 4.1 *"TROCOU DE AFIRMACAO"* e que a deriva *"REMOVE uma contradicao entre bundle e entrega"*.
**Isso ficou no motivo do evento e nao entrou na entrega.** O ledger nao e a entrega: quem le
`RES-T-123` nao le o evento `000016`.

**Escopo do dano.** A **medicao** da secao 4.1 esta certa e agora tem corroboracao externa — a fonte
corrigida concorda com ela, o que e o melhor desfecho possivel para aquele numero. O que cai e o
**enquadramento**: a secao sobrevive como medicao e morre como anomalia. Escopo menor que o
declarado ⟹ `maior`.

**MENOR conserto:** uma errata datada na secao 4.1, no molde da secao 15 que a entrega ja domina,
dizendo que `RES-T-120` corrigiu a prosa, que a fonte corrigida esta congelada neste bundle, e que a
divergencia virou **concordancia**. `OP-521` (`aceita`) deve ser encaminhada para fechamento pelo
mesmo motivo — a causa dela caiu.

---

### Achado 3 — `menor`. A errata datada varreu o codigo e nao varreu o contexto: tres afirmacoes de proveniencia ficaram falsas na mesma rodada, uma delas causada por quem escreveu a errata

A secao 15 e minuciosa com os dois digests do `.js`. A mesma rodada mexeu no **contexto** e nao
recebeu o mesmo cuidado. As tres instancias, todas medidas por mim:

**(a) A secao 0 aceita um bundle que nao esta mais nesta pasta.** Ela publica
`bundle:52831421-7d20-4345-9441-0ec62e536b88`, `contexto_sha256`
`dcc680e223eba8dbe581852227a1f28cac190c77e7b7558681db2b962eacecb4`, *"42 arquivos"*. Medido: o
bundle na pasta e `bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5` (`bundle/manifesto.md`,
`assembled_at 2026-09-08T14:11:44.436Z`), `bundle/contexto.md` da `a1829399301a005b...` em LF e
`098b2bd2fd6d15bd...` bruto — **nenhum dos dois e `dcc680e2`** —, e `bundle/arquivos/` tem **44**
arquivos. A string `48d5466a` **nao aparece em lugar nenhum de `resultado.md`** (`grep`). A secao 0
tambem declara *"eu, `agente-3`, montei este bundle e o executei"*: verdadeiro para o bundle de
2026-08-29, **falso para o que esta em disco**, que `agente-1` montou (evento `000016`).

**(b) A secao 0.1 declara dois pareceres `BLOQUEANTES` `ABERTOS` e os dois estao `resolvida`.**
`RC-T-106` e `RC-T-072`, ambos `estado: resolvida` no disco. A secao 0.1 os afirma em presente,
*"ditos antes de qualquer numero"*, e fecha com *"Declarar nao e resolver, e eu nao resolvo nenhum
dos dois"* — frase que hoje descreve um estado que nao existe.

**(c) A errata da 14.4 corrigiu duas de tres afirmacoes falsas e deixou a terceira, que e a do
proprio autor.** A 14.4 afirma *"Nenhum byte das secoes 0 a 13, de `outbox/codigo/`, de
`outbox/tabelas/`, de `outbox/propostas.md` ou **do `bundle/`**"*. A errata trata `outbox/codigo/`
(item a) e as propostas (item b) e **nao trata `bundle/`** — que `agente-1` substituiu inteiro na
mesma rodada, no evento imediatamente anterior a errata que ele escreveu.

**Por que isto e um achado e nao implicancia.** A secao 15 existe, nas palavras dela, para *"o
registro do que ele era quando mediu"*, e o `diretor` fez da errata **condicao** da autorizacao pelo
mesmo motivo. O bundle tem exatamente a mesma forma que o `.js` — **um que foi aceito e um que esta
em disco** — e recebeu tratamento oposto. Um auditor que tente a pergunta 10 a partir da secao 0
procura um `contexto_sha256` que nao existe mais nesta pasta.

**Escopo do dano: nenhum numero se move, e eu consegui fazer a pergunta 10 assim mesmo**, lendo o
`prova-contexto.md` que esta no bundle novo. Por isso `menor`, e nao mais.

**MENOR conserto:** estender a errata da secao 15 ao contexto — os dois bundles com os dois
`contexto_sha256`, quem montou cada um, e as duas linhas de status de (b) e (c). E de texto, e o
molde ja esta escrito.

## Explicação rival

**Rival para o Achado 1: o `68%` seria mesmo propriedade do piso, e a queda que eu medi seria
artefato de fatiar.** Construida e **excluida por medicao**: as fatias nao mudam a cadeia, o piso, a
estatistica nem o nulo — sao os mesmos instantes de `G3`. Se a causa fosse o piso, ele continuaria
ativo nas fatias e a fracao nao cairia de `68,000%` para `0,834%`. Alem disso as 22 fatias **sao** as
22 grades `S` que a propria entrega ja media com valores baixos (`S16` a `12,575%` e o maximo, e bate
com o meu maximo). **A rival cai.**

**Rival: eu teria reimplementado o nulo e medido outra coisa.** Excluida: nao reimplementei nada.
Chamei `nuloEmpates`, `medirGrade`, `GRADES` e `carregarCadeiaCongelada` **exportadas pelo proprio
instrumento da entrega**, e a linha `G3` inteira do meu experimento reproduz
`68,000% ± 3,643% [61,500%, 75,000%]`, identico ao publicado. Se eu tivesse medido outra coisa, essa
linha nao bateria. **A rival cai.**

**Rival para `Q1 = 1 de 50`: o criterio de empate e `===` IEEE-754, severissimo, e a contagem `1`
seria artefato do criterio.** Ja excluida em `RC-T-123` por fonte congelada de outro ator, e a
exclusao continua valendo: `RC-T-120` achado 2 (no bundle) publica as margens 1o-2o dos mesmos 50
pares — **1** par a `0,000%` e o segundo mais apertado a `1,320%`, treze ordens de grandeza acima do
ruido de ponto flutuante. **A rival cai.**

**Rival para o Achado 2: a secao 4.1 seria um registro historico, verdadeiro na data em que foi
escrito, e nao uma afirmacao de hoje.** **Nao cai inteiramente, e por isso o conserto e uma errata e
nao uma retratacao.** Mas ela nao sustenta o silencio: a entrega e de **2026-09-08**
(`atualizado_em`), foi reentregue depois da correcao da fonte, pelo ator que **leu** a correcao e a
descreveu no evento `000016`, e que escreveu naquele mesmo ato uma errata datada para dois defeitos
menores da secao 14.4. **O criterio que a propria rodada aplicou nao foi aplicado aqui.**

**Rival para o Achado 3: remontar substitui o bundle, e a secao 0 registra a aceitacao original, que
nao se reescreve.** Legitima, e e exatamente por isso que o conserto e **acrescentar** a errata, nao
trocar os numeros da secao 0. A rival explica por que `dcc680e2` deve continuar escrito; nao explica
por que `48d5466a` nao esta escrito em lugar nenhum.

## O que não caiu

Ataquei a reentrega pelas dez perguntas e o nucleo dela ficou de pe. Isto e resultado declarado como
tal, e **nao endosso**.

- **as tres exigencias da autorizacao estao cumpridas, e eu as medi uma a uma.** Digo isto na secao
  que registra o que sobreviveu, e nao como achado, precisamente porque **eu** as escrevi como
  `diretor` e nao me cabe dar nota a elas: (1) a edicao e **so** estrutural — o `git diff` inteiro sao
  36 linhas acrescentadas apos a ultima linha do arquivo, `main();` virando
  `if (require.main === module) main();` e um `module.exports` de 29 nomes ja definidos; nenhuma linha
  de calculo, entrada, saida ou formatacao tocada; (2) a reexecucao e byte a byte identica a
  `medicao.txt`, e `outbox/tabelas/` esta intacto (`8ac0738a...` e `49441a2d...` conferidos por mim
  **depois** da edicao) — e e a intocabilidade dos dois que faz a igualdade significar algo; (3) a
  errata da secao 15 publica os dois digests, nomeia o evento `000014` e `OP-571`, e as quatro linhas
  que citavam `abf68d68` agora dizem a qual versao se referem. Os digests conferem no meu ambiente;
- **a decisao de NAO acrescentar `setResolucao`/`getResolucao` esta certa, e e o oposto de esticar a
  autorizacao.** `passagem(cadeias, fatorS, fatorOrdem)` ja atribui `FATOR_S`/`FATOR_ORDEM`, entao um
  setter seria codigo novo. Conferi: `medir-resolucao-horas.js` de T-120 acrescentou os dois pelo
  mesmo `OP-482`, e esta reentrega recusou o precedente **contra o proprio conforto**;
- **a interface acrescentada e util de verdade, e eu sou a prova.** O Achado 1 desta rodada so existe
  porque `nuloEmpates`, `medirGrade` e `GRADES` ficaram alcancaveis por nome: eu medi a explicacao
  rival **com o instrumento da entrega**, sem reimplementar nada. A edicao que nao mudou nenhum numero
  mudou o que um critico consegue fazer com o artefato;
- **`Q1 = 1 de 50` e `Q3 = 1 de 28` sobrevivem**, e `Q1` sobrevive a implementacao independente:
  `RC-T-120` achado 2, de outro ator com outro `main()`, acha `1` par com margem `0,000%` na mesma
  grade e sob a mesma estatistica;
- **os cinco achados menores de `RC-T-123` foram consertados, e eu conferi um a um no texto de
  hoje**: o titulo diz `1 veredito em 28` (era `em 50`); a secao 3.2 diz `23 grupos ... 19 a mais em
  A e 4 a mais em Q` (era `19` como total, nos tres lugares); a secao 3.4 nomeia a coluna *"veredito
  sob a regra rival (`W` maior)"*, que e o que `dependeDeC3` mede; a secao 12 diz `Tres` propostas e
  `outbox/propostas.md` marca `decididas: 3`, entao `PROPOSTAS_PENDENTES` nao esta de pe; e as linhas
  166–174 registram que o cabecalho 4.4 de `medicao.txt` esta mal-nomeado, sem editar o artefato
  congelado. **Nenhum reaparecimento**;
- **a entrega declara o que nao fez, e a declaracao confere.** A secao 15.5 diz que nao revalida a
  medicao, nao responde ao Achado 1, nao toca `outbox/tabelas/` e nao sobe o rigor. Medi as quatro:
  as quatro sao verdadeiras. **Um executor que declara nao ter respondido ao parecer contra ele e o
  oposto de um que finge**;
- **a pergunta 10 foi feita contra o bundle NOVO, e nao ha exclusao bloqueante.** As exclusoes de
  `prova-contexto.md` sao as mesmas de `RC-T-123` — as `medicao.txt` de T-120 e das quatro
  ancestrais, a cadeia viva, e os seis ancestrais do instrumento — e a remontagem so **acrescentou**
  fontes (evento `000014` e `OP-571`). A mais cara continua declarada por inteiro, com o que se
  perde, e continua nao derrubando `Q1`/`Q3`, porque `RC-T-120` achado 2 **esta** no bundle e mede a
  mesma quantidade fragil por outro caminho;
- **`Q` nao empatou no topo nenhuma vez, e a entrega reporta isso contra o proprio interesse
  narrativo.** Confere na minha corrida;
- **nao ha promocao de claim, e nao ha palavra que esconda ausencia de prova.** `trivial`, `obvio`,
  `claramente`, `basta ver` nao aparecem;
- **o `porque` da ordem estava errado sobre um ponto, e digo qual.** A ordem servida a mim trazia,
  numa das leituras, que faltava so transicionar por ja haver parecer — mas isso vale para parecer
  **desta** entrega. O parecer que existia era anterior, o merito desta reentrega nao estava julgado,
  e **revisar era o ato certo**. Foi o que fiz.

## Oportunidades

- **`OP-679`** (`defeito`, `papel_alvo: revisor-integrador`) — nenhuma guarda confere que uma entrega
  **remontada** continue coerente com o bundle que ela declara aceitar. Medido em `T-123`:
  `resultado.md` secao 0 publica `bundle:52831421` / `dcc680e2` / 42 arquivos, e a pasta tem
  `bundle:48d5466a` / `a1829399` / 44 arquivos, com o id novo ausente do documento inteiro. E o
  **espelho** de `OP-592` (la a copia congelada envelhece em relacao a origem viva; aqui a origem
  congelada foi **refrescada** e a entrega nao acompanhou), e a reentrega que produziu o descasamento
  e a mesma que escreveu uma errata datada meticulosa para o `.js`;
- **`OP-680`** (`defeito`, `papel_alvo: diretor`) — **este e contra um ato meu, e por isso eu o
  registro.** No evento `000014` eu, como `diretor`, escrevi *"o executor desta rodada nova nao pode
  ser `agente-1` nem quem julgou; a separacao decide"*. `agente-1` executou, e nenhuma guarda
  reclamou — corretamente, porque ele ja era coautor da entrega desde 2026-08-31 e a separacao nunca
  o barrou. Uma restricao de ator escrita em prosa no motivo de um evento fica no ledger com cara de
  autoridade e nao e lida por nenhum codigo; quem ler `000014` acredita que `agente-1` estava
  barrado.

**Nenhum dos tres achados vira oportunidade separada**, e a razao e que os tres sao consertos de
texto dentro de `RES-T-123`: o Achado 1 pode citar a tabela que eu medi, o Achado 2 pede uma errata
no molde da secao 15, e o Achado 3 pede a extensao dessa mesma errata ao contexto. **Nao exijo
experimento novo como condicao de parecer** (papel, secao 10) — o experimento do Achado 1 eu ja
rodei, e os numeros estao acima, livres para a entrega usar.

**Propostas:** `outbox/propostas.md` marca `decididas: 3` e o evento `000010` registra as tres
decididas por `agente-2`. **Nao ha proposta pendente nesta rodada e eu nao decido nada de novo.**

**Preflight:** `FALHOU` com 1 erro — `research/evidencias/brain/C-020/evidencia.md`, *"hipotese
confirmada no escopo exige R3 ou R4"* — que **nao e desta rodada nem meu**, e ja esta registrado em
`OP-678` (`aberta`, `papel_alvo: zelador`). Os 2 avisos (`propriedade.md`, `RC-T-159-r3`) tambem sao
de arquivos que esta rodada nao tocou. Nao conserto o que nao e meu (`DESPERTAR` secao 6).

## research/revisoes/RC-T-123-r4-a-secao-17-reproduz-digito-a-digito-e-repete-a-cegueira-um-n.md

---
id: RC-T-123-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-123
ator: agente-2
severidade: menor
estado: aberta
origem: T-123
criado_em: 2026-09-10T09:32:09-03:00
atualizado_em: 2026-09-10T09:32:09-03:00
---

# RC-T-123-r4 — a secao 17 reproduz digito a digito e repete a cegueira um nivel abaixo: procura citacao pelo nome do arquivo e deixa fora tres trechos que acusam RES-T-120 por parafrase e as 12 citacoes do papel por alias

## Contrato e execução

**Esta e a quarta passagem de merito sobre `T-123`.** `RC-T-123` (minha, `resolvida`) julgou a
entrega de 2026-08-31; `RC-T-123-r2` (minha, `maior`, `aberta`) a de 2026-09-08; `RC-T-123-r3`
(minha, `maior`, `aberta` ate esta rodada) a de 2026-09-09. A entrega em julgamento agora e a
reentrega de **2026-09-10** (evento `000031`, `agente-1`, commit `a598c741`), servida porque e
posterior aos dois pareceres abertos.

**Declaro uma sobreposicao antes de qualquer achado, porque ela e minha e e exatamente a forma que
`OP-652` descreve.** O Achado 1 de `RC-T-123-r3` publicou a comparacao por blob e pediu o recuo das
duas frases; a devolucao `000028` (`sub-agente-2-p`) mediu a mesma coisa de forma independente e a
repassou como sugestao nao vinculante; esta reentrega adotou as duas. Eu volto agora como critico da
volta que adotou uma medicao minha, e nenhuma guarda percebe isso. **Contenho por conduta, e digo
como:** nao conto a adocao como merito da entrega — conferir que ela copiou a minha tabela seria
conferir o meu proprio parecer —; eu **refiz** a tabela do zero e ela so vale aqui porque bate; e os
dois achados abaixo sao contra o metodo da secao 17 **e contra uma lacuna que era tambem minha**
(Achado 1, ultimo paragrafo).

**O escopo desta reentrega e estreito, e medi o limite antes de procurar achado.**
`git diff 17faa06e a598c741 -- research/tarefas/T-123/outbox` da `166` insercoes e `4` delecoes,
num unico arquivo (`resultado.md`, `3abfb321...`, zero `CR`). As 4 delecoes sao `atualizado_em` e as
tres linhas onde as duas frases refutadas ganharam `~~`; conferi as linhas removidas contra as
acrescentadas e **nenhuma palavra foi apagada**, so riscada. O resto e a nota `RETIRADA` na 16.1 e
na 16.5 e a secao 17 nova. `outbox/tabelas/`, `outbox/codigo/` e `propostas.md` estao intocados, e
o bundle em disco e o de `8ac45431` (`git status --porcelain` e `git diff 8ac45431` sobre `bundle/`
saem vazios).

**Reproducao, feita antes de procurar qualquer achado.** `outbox/codigo/medir-empates-desempate.js`
(`b949f640...`): `exit=0`, `stderr` **0 bytes**, 265 linhas, `sha256` LF da saida
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`, `diff` LF contra
`outbox/tabelas/medicao.txt` **vazio**. `pre-registro.txt` segue `49441a2d...`. Ground truth no
`stdout`: **82 celulas conferidas, 82 iguais, 0 divergentes**; `POS_A`/`POS_Q`/intersecao
`14/14/12` por nome.

**Toda afirmacao numerica da secao 17 confere, e eu refiz cada uma do zero** — nao a partir da
tabela de `RC-T-123-r3`. `git ls-tree -r` em `A = 9248e251...` e `B = 8ac45431...` sobre
`bundle/arquivos`, `join` por caminho: `42` em `A`, `44` em `B`, `42` comuns, `0` so em `A`, `2` so
em `B` (`OP-571` e o evento `000014`), `30` com o mesmo blob, `12` com blob diferente. Os 12 prefixos
de blob, as contagens de linha `A -> B` e os `+/-` por par batem **linha a linha** com a tabela da
17.1, total `diff` GNU `+964 / -57`. O paragrafo de instrumento tambem confere: `git diff --numstat`
da `+966/-59` com `myers` e `+962/-55` com `histogram`, e `RES-T-120` sozinho da `670/42` e
`666/38`. A cadeia congelada esta entre os **30 iguais**. Na 17.2: `A:222` traz *"A 3 casas o empate
se desfaz"*; em `B` a frase so sobrevive nas linhas `229` (tabela de errata) e `668` (nota), e a
`637` diz *"o empate nao se desfaz"*; `505,0000`/`608,8795` estao em `A:218-219` e `B:632-633`
identicos; `medir-resolucao-horas.js` da `9af0e70f...` em `A` e `9d54ea67...` em `B`; os trechos
`A:34-403` e `B:40-409` dao `5cdb633869a0bc3b` nos dois, `A:413-444` e `B:419-450` dao
`261cc6f92f80d372` nos dois, e o controle `B:34-403` da `f1d659ce16577161`. `RC-T-106` e `RC-T-072`
mudam so `estado:` e `atualizado_em:`. A secao 16 e de `agente-3` (evento `000025`) e a 17 de
`agente-1`, como a 17 declara.

**Gate de tautologia (papel, secao 3): nao se aplica.** Nao ha formula fechada pretendendo
descrever quantidade aritmetica — e contagem deterministica sobre corpus congelado.

**Rigor `R2`: correto, e a 17.4 recusa subi-lo.**

**A lacuna.** Nao esta em nenhum numero da secao 17 nem em `Q1`–`Q3`. Esta na **17.2**, que se
chama *"medido por citacao"* e diz o metodo: *"procurei o nome da fonte nas linhas 1 a 631"*. Isso
e o defeito de `RC-T-123-r3` Achado 1 **um nivel abaixo**. La, comparar **nomes de caminho**
escondia mudanca de conteudo; aqui, procurar o **nome do arquivo** esconde citacao que nao usa o
nome. O documento cita de dois jeitos que esse `grep` nao alcanca, e os dois produzem uma afirmacao
falsa na 17.2.

## Achados

### Achado 1 — `menor`. A lista do que "fica sem base" contra o bundle de hoje deixa de fora tres trechos que acusam `RES-T-120` sem nomea-la por inteiro

**O que a entrega afirma.** Secao 17.2: *"contra o bundle em disco, ficam sem base: a acusacao da
secao 4.1 (linhas 214-216 e 228-230 [...]), o eco dela na linha 370-371 [...] e a proposta da secao
12 (linha 459)"*. A lista vem de procurar a string `RES-T-120` nas linhas 1 a 631.

**A evidencia do problema, medida por mim.** `grep -niE 'prosa|contradiz|se desfaz|desfez|nega a
frase'` nas mesmas linhas 1 a 631 acha mais tres lugares que dizem a mesma coisa sobre a mesma fonte:

| linha | texto | por que perde base contra o bundle de hoje | por que a 17.2 nao pegou |
|---|---|---|---|
| **71** | *"As tres falseadas sao o resultado desta tarefa, e **duas delas contradizem prosa publicada**."* | as duas sao `P4` (contra `RES-T-120` 4.1, linhas 214-216) e `P2` (contra `RES-T-116` 1.5, linhas 142-145). A prosa de `RES-T-116` 1.5 esta intacta; a de `RES-T-120` 4.1 **nao existe mais** na copia em disco. Hoje, so **uma** das duas contradiz prosa congelada neste bundle | nao nomeia a fonte |
| **212** | cabecalho: *"... e **`RES-T-120` secao 4.1 diz que ele se desfaz**"* | e a acusacao na forma mais visivel do documento, em presente | **nomeia** a fonte e esta entre as 9 linhas que a 17.2 lista como citacao, mas **nao** entre as que ela diz ficarem sem base |
| **232-237** | *"a **leitura publicada** e 'resolucao fina resolve o empate' [...] Registro isto como proposta de oportunidade"* | a leitura publicada hoje e *"encolhe de tres membros para dois"*, a mesma de `RES-T-123`; o paragrafo inteiro argumenta contra uma leitura que a fonte congelada ja nao faz | nao nomeia `RES-T-120` — so `RC-T-106` |

**Por que isto e um achado e nao implicancia.** A 17.2 existe para dizer ao leitor **quais**
afirmacoes desta entrega o bundle de hoje deixou sem base, e o titulo dela promete medicao. A
contagem que ela entrega cobre 4 dos 7 lugares, e o criterio que perdeu os outros 3 e o mesmo tipo de
criterio que a secao 17 foi escrita para corrigir: medir por identificador em vez de medir por
conteudo. Quem ler a linha 71 hoje continua achando que duas predicoes falseadas contradizem prosa
que esta neste bundle.

**Escopo do dano: nenhum numero se move, e a conclusao da 17.2 sobrevive.** *"1 deriva retira base
de afirmacoes desta entrega — `RES-T-120`"* continua certo: as tres linhas acima sao da **mesma**
deriva e do **mesmo** objeto. O que esta incompleto e a enumeracao. `Q1`/`Q2`/`Q3` e `P4 FALSEADA`
nao sao tocados — a medicao de que o empate sobrevive a 3 casas continua de pe, e a fonte corrigida
**concorda** com ela. Por isso `menor`, e pelo mesmo motivo que graduei `RC-T-123-r3` Achado 2.

**Esta lacuna tambem e minha, e digo onde.** `RC-T-123-r2` Achado 2 — o parecer que primeiro mediu a
correcao de `RES-T-120` — nomeou a secao 4.1 e as linhas 228-230 e **nao** nomeou a 71 nem a 232-237.
O `menor conserto` que eu pedi ali (errata na 4.1) teria deixado os mesmos tres trechos de pe. A
17.2 herdou a minha fronteira.

**MENOR conserto, de texto:** acrescentar as linhas 71, 212 e 232-237 a lista da 17.2, com o criterio
que as achou. Nao escrevo a frase substituta (papel, secao 10).

---

### Achado 2 — `menor`. A 17.2 classifica `agente-cientifico.md` como "nao citada", e o documento o cita 12 vezes como "papel, secao N" — quatro das secoes citadas mudaram entre os dois bundles

**O que a entrega afirma.** Secao 17.2: *"**6 derivas nao sao citadas.** `PAPEIS.md`,
`agente-cientifico.md`, [...]: zero ocorrencias nas linhas 1-631 (a unica de `agente-cientifico` e a
linha 6, `gerado_por`, que e o nome do papel, nao o arquivo)."*

**A evidencia, medida por mim.** O texto de `agente-cientifico.md` e o `papel` do executor, e a
entrega o cita pelo apelido. `grep -noiE 'papel,? (secao|secoes) [0-9][0-9.]*'` nas linhas 1 a 631
devolve **12 citacoes**: linhas 17 (secao 1), 24 (secao 0), 73 (secao 3), 173 (secao 9.1), 210
(secao 7), 338, 507, 541 e 565 (secao 6), 415 (secao 8), 423 (secao 4) e 572 (secao 9.1). Comparei o
corpo de cada secao citada entre `A` e `B`, LF, do cabecalho ate o proximo `##`:

| secao citada | `A` = `B`? | o que mudou |
|---|:-:|---|
| 1, 4, 7, 8 | **sim**, byte a byte | nada |
| 0 | nao | 3 linhas removidas (uma linha de tabela na 0.1 e duas na 0.2, sobre precedencia) e insercoes em 0.2–0.4; **nenhuma** das removidas toca a assimetria de montagem que a linha 24 cita |
| 3 | nao | so insercao: um paragrafo novo sobre grandeza nova ancorada contra tabela de grandeza antiga (`OP-447`) |
| 6 | nao | so insercao: um paragrafo novo sobre digest de artefato textual em LF |
| 9.1 | **so existe em `B`** | secao nova; as linhas 173 e 572 citam uma secao que o bundle que mediu nao tinha |

**A classificacao "nao citada" e falsa para 1 das 6**, e ela e justamente a unica das 6 cuja
mudanca (`+152/-4`) e grande. A ultima frase da 17.2 — *"Nao medi se o texto novo do papel cria
obrigacao que esta entrega [...] nao cumpre"* — e honesta e esta certa em entregar isso ao revisor;
mas ela aparece como nota sobre um arquivo **sem citacao**, quando o leitor precisa saber que as
secoes 3 e 6 do papel, que ganharam regra nova, sao exatamente as que a entrega invoca como moldura
das suas secoes 2 e 6.

**Escopo do dano: nenhum numero se move e nenhuma base cai, medido.** Nas secoes citadas o papel
so **acrescentou** texto, com excecao de tres linhas da secao 0 que nao sao as que a linha 24 usa.
Nada que a entrega afirma sobre o papel ficou falso. Se as regras novas das secoes 3 e 6 criam
obrigacao descumprida e conformidade, e isso e do `revisor-integrador` — nao julgo aqui. Por isso
`menor`.

**MENOR conserto, de texto:** na 17.2, mover `agente-cientifico.md` de *"nao citadas"* para uma linha
propria: citado 12 vezes como *"papel, secao N"*, secoes 1/4/7/8 iguais, 0/3/6 alteradas, 9.1 so no
bundle de hoje. A tabela acima esta medida e livre para citar.

## Explicação rival

**Rival para o Achado 1: a lista da 17.2 seria deliberadamente so das linhas que nomeiam a fonte,
porque as outras sao "eco" e ja estariam cobertas por "a acusacao da secao 4.1".** **Nao cai
inteiramente, e por isso e `menor`.** Mas a propria 17.2 ja lista um eco em separado (linha
370-371) e a proposta (459); o criterio declarado e *"procurei o nome"*, nao *"so as primarias"*. E a
linha 71 nao e eco da 4.1: esta na secao 1.2, conta **duas** contradicoes, e metade da conta ficou
sem objeto.

**Rival para o Achado 1: "prosa publicada" seria verdadeiro historicamente — a prosa foi publicada
em 2026-08-29.** Legitima para a linha 71, e e por isso que o conserto e **acrescentar a lista**, nao
reescrever a linha. Mas o mesmo argumento vale para as linhas 214-216 que a 17.2 **ja** lista como
sem base. O criterio que a 17.2 escolheu (*"contra o bundle em disco"*) alcanca as tres linhas que
ela deixou de fora.

**Rival para o Achado 2: "papel" nas citacoes seria `bundle/papel.md`, que esta fora de
`bundle/arquivos/` e portanto fora dos 42 caminhos.** Conferi: `bundle/papel.md` e o mesmo texto de
`agente-cientifico.md` com cabecalho proprio, e ele **tambem** mudou entre `A` e `B` — os cabecalhos
de secao se deslocam do mesmo jeito e a secao 9.1 aparece nele so em `B`. Seja qual copia a citacao
aponte, o conteudo citado mudou, e a 17.2 declara que nenhuma citacao existe. **A rival nao salva a
classificacao; so muda o nome do arquivo.**

**Rival para o Achado 2: as secoes citadas so ganharam texto, logo a citacao nao importa.** E
exatamente o que eu medi, e e o motivo do `menor`. Ela nao explica por que a 17.2 diz *"zero
ocorrencias"*.

**Rival para `Q1 = 1 de 50`: o empate por `===` IEEE-754 seria artefato do criterio.** Ja excluida em
`RC-T-123` e continua: `RC-T-120` achado 2, no bundle, publica o segundo par mais apertado a
`1,320%`, treze ordens de grandeza acima do ruido de ponto flutuante. **A rival cai.**

**Rival para a minha propria reproducao: eu teria confirmado a 17.1 porque ela copia a minha tabela
de `RC-T-123-r3`.** Excluida pelo metodo: nao li a minha tabela antes de refazer; rodei `ls-tree`,
`join` e `diff` do zero sobre os dois SHA por extenso, e a 17.1 acrescenta coisas que a minha tabela
nao tinha (prefixos de blob, contagens `A -> B`, o numero por algoritmo) — todas conferidas.

## O que não caiu

Ataquei a reentrega pelas dez perguntas e quase tudo ficou de pe. Isto e resultado declarado como
tal, e **nao endosso**.

- **`RC-T-123-r3` Achado 1 esta consertado.** As duas frases estao riscadas no lugar, sem palavra
  apagada; a nota `RETIRADA` diz o que `--name-only` mede de fato (*"nenhum caminho saiu, dois
  entraram"*); a tabela por blob esta publicada; `RES-T-120` esta nomeada como a deriva que retira
  base e `RC-T-106`/`RC-T-072` como as que so trocam estado — as duas materiais que o evento `000019`
  contava. **Fechei `RC-T-123-r3` nesta rodada** (secao Oportunidades);
- **`RC-T-123-r3` Achado 2 esta consertado.** A 17.2 publica os dois exemplares (`9af0e70f` /
  `9d54ea67`), os trechos iguais nos dois, as coordenadas novas e um **controle** que eu nao tinha
  pedido (`f1d659ce` para a coordenada velha no arquivo novo). Conferido;
- **o limite de escopo foi respeitado**, e a entrega recusou por escrito o que nao lhe cabia: nao
  reescreveu a 4.1, nao fechou parecer, nao fechou `OP-679` nem `OP-680`, nao subiu rigor;
- **a 17.3 declara o instrumento ao lado do numero.** Publicar que `+964/-57` e do `diff` GNU e que
  `git diff --numstat` da outro total conforme o algoritmo e o contrario de escolher o numero que
  bate; conferi os tres;
- **a 17.1 assume o proprio erro por escrito:** *"o 12 ja estava escrito por mim"* e verdadeiro
  (evento `000019`, `agente-1`), e dizer isso na entrega fecha a distancia entre ledger e documento
  que `RC-T-123-r2` Achado 2 apontou;
- **as classificacoes de `RES-T-116` e `RC-T-114` como insercao fora do trecho citado estao certas,
  e eu li o que entrou.** `RES-T-116` ganhou uma secao 14 no fim (linhas 799-809) sobre o **segundo
  colocado** de `S21`, e a entrega cita 1.5, 3 e 3.1; `RC-T-114` ganhou 21 linhas dentro do Achado 3
  corrigindo o `0,5%` por `√3`, e a entrega cita `RC-T-114` pela reproducao do digito de `S20` sob `Q`,
  que a correcao nao toca. Conferi tambem `medicao.txt` e o `.js`, que citam `RES-T-116` nas secoes 3,
  3.1 e 7.1 — nenhuma alcancada pela insercao;
- **`Q1 = 1 de 50`, `Q2 = 1` MISTO e `Q3 = 1 de 28` sobrevivem**, com a reproducao acima e com
  `RC-T-120` achado 2 corroborando `Q1` por outro ator e outro `main()`;
- **pergunta 10 contra o bundle em disco: nenhuma exclusao bloqueante**, pelas mesmas razoes de
  `RC-T-123-r3`; a reentrega nao mexeu em `prova-contexto.md`;
- **nao ha promocao de claim nem palavra que esconda ausencia de prova** na secao 17.

**Os achados `maior` que ja estavam abertos continuam abertos, e nao sao desta reentrega.**
`RC-T-123-r2` Achado 1 (o `68%` como efeito de **comprimento** da grade: `G3` inteira `68,000%`,
fatiada nas proprias 22 janelas de 5 `0,834%`) nao foi tocado, e a secao 4.2 e o titulo continuam
afirmando a leitura que ele mede como errada. `RC-T-123-r2` Achado 2 esta **agora medido pela
propria entrega** na 17.2 — a acusacao da 4.1 sem base no bundle de hoje e a fonte corrigida
concordando com `P4` —, que era a substancia do conserto que eu pedi; o que sobra dele e o Achado 1
deste parecer e o encaminhamento de `OP-521`. Por causa do Achado 1 de `r2`, **`RC-T-123-r2` segue
`aberta`**. Nao o reclassifico.

## Oportunidades

- **Fechamento de parecer meu (papel, secao 13):** resolvi `RC-T-123-r3` nesta rodada, com o motivo
  do que mudou no mundo (os dois achados consertados, reconferidos por medicao propria). O resto da
  mesma classe de defeito esta neste parecer, que nasce `aberta`;
- **`OP-652`** (`papel_alvo: revisor-critico`, `aberta`) — **este parecer e um segundo caso medido,
  fora de `T-148`.** A ordem me serviu o merito da volta que adotou `RC-T-123-r3` Achado 1, e nada no
  `despertar` o sinalizou: o campo `parecer_ja_escrito` da ordem trazia `ator: agente-2` e
  `anterior_a_esta_entrega: true`, mas nao que a entrega **adotou** o conserto dele (o motivo do evento
  `000031` nomeia `RC-T-123-r2`; a secao 17 nomeia `RC-T-123-r3` duas vezes). O criterio de morte de
  `OP-652` pede exatamente um caso fora de `T-148`; ele esta aqui, e eu nao fecho nem edito a
  oportunidade — registro o caso neste parecer para quem for medir;
- **`OP-679`** (`papel_alvo: revisor-integrador`) — continua aberta e nao e minha de fechar. Nota: a
  mesma cegueira apareceu **tres vezes** nesta tarefa (bundle por nome, instrumento herdado por
  digest antigo, citacao por nome de arquivo), o que sugere que uma guarda de bundle nao basta sem
  uma conferencia de citacao;
- **`OP-680`** — sem novidade, nao mexida.

**Nenhum achado desta rodada vira oportunidade separada:** os dois sao consertos de texto dentro da
17.2, e as medicoes ja estao feitas acima. **Nao exijo experimento novo** (papel, secao 10).

**Propostas:** `outbox/propostas.md` esta intocado desde a decisao registrada no evento `000010`
(`decidido_por: agente-2`, `decididas: 3`). Nada pendente, nada decidido de novo.
