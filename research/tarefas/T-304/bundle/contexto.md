---
id: bundle:693a6519-bd3b-4a69-91bc-b2c5ffeebdf2:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:693a6519-bd3b-4a69-91bc-b2c5ffeebdf2
---

# Contexto — T-304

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

## AGENTS.md

# AGENTS.md — como se trabalha neste projeto

Pesquisa em teoria dos números, com validação computacional. **Autor intelectual:
Guilherme Farias Lima.**

Este arquivo é curto de propósito. Ele diz o que vale para **todo mundo** e manda você para
o seu papel. As instruções de como fazer o trabalho vivem no arquivo do papel — cada um
tem o mínimo necessário para cumprir sua função, e nada além.

> **Histórico:** até 2026-08-05 este arquivo tinha 1467 linhas e 47 seções, e todo agente
> lia tudo para usar uma fração. O conteúdo foi redistribuído por papel; o original está
> preservado no histórico do Git.

---

## 1. Descubra seu papel e leia o arquivo dele

Você **sempre** chega com um papel atribuído. Leia o arquivo correspondente — ele é
autossuficiente:

| papel | arquivo | julga / faz |
|---|---|---|
| `agente-cientifico` | `research/governanca/papeis/agente-cientifico.md` | **monta e congela** o contexto (etapa 0), depois **executa** dentro dele |
| `revisor-critico` | `research/governanca/papeis/revisor-critico.md` | julga **mérito**: a evidência sustenta? |
| `revisor-integrador` | `research/governanca/papeis/revisor-integrador.md` | julga **conformidade** e integra |
| `arquiteto` | este arquivo + `research/MANIFESTO.md` | desenha o fluxo; não faz pesquisa |

Mérito e conformidade são eixos independentes — por isso são dois revisores. A sequência é
`cientifico → critico → integrador → canônico`, e ninguém pula etapa por conveniência. O
papel `montador-contexto` existiu até 2026-08-25 e virou a etapa 0 do `agente-cientifico`:
a montagem continua obrigatória e no mesmo lugar, mudou de dono
(`research/governanca/PAPEIS.md` §8). Um mesmo agente nunca ocupa dois papéis **na mesma tarefa**; em tarefas
diferentes, pode.

**Fluxo completo:** `research/governanca/FLUXO.md`. **Contrato dos papéis:**
`research/governanca/PAPEIS.md`.

---

## 2. O que vale para todos os papéis

### 2.1 Autoria

Toda ideia, hipótese, prova, experimento, código e derivação pertence a **Guilherme Farias
Lima**. O agente organiza, testa, implementa, critica e documenta — não assume autoria.

Proibido: *"eu descobri"*, *"percebi"*, *"minha descoberta"*, *"nossa teoria"*.
Use: *"a hipótese do Guilherme sugere"*, *"o teste computacional indica"*, *"a evidência
atual apoia parcialmente"*.

### 2.2 Hipótese não é descoberta

Hipótese não validada registra-se como **hipótese**. Nada vira avanço sem teste, prova,
benchmark, contraexemplo ou justificativa formal. `PASSOU` é estado de **execução**: não
significa hipótese provada, claim confirmado nem artigo publicável.

Separe sempre, e não troque os nomes: definição, hipótese, evidência, proposição, teorema,
conjectura, resultado experimental. Conjectura não é teorema; correlação não é causa;
benchmark não é prova; simulação não é demonstração.

### 2.3 Vocabulário que esconde ausência de prova

Evite *trivial, óbvio, consequência direta, claramente, sem dúvida, todo mundo sabe, já é
conhecido, basta ver*. Se é simples, demonstre em poucas linhas.

### 2.4 Todo número cita sua fonte

Qualquer valor registrado nomeia (a) o script que o gera e (b) a **quantidade exata** que
representa — absoluto × relativo, contagem × densidade, razão × diferença. Número sem fonte
regenerável é **não-verificado** e não sustenta nada.

Ao encontrar número sem fonte: tente regenerá-lo; se reproduzir, anote a fonte; se não,
sinalize como suspeito. **Nunca silencie.** Registro histórico datado se clarifica com
nota, não se reescreve.

### 2.5 A barra de evidência é o gate

Substitui a aprovação do dono em `DEC-004`. Nada entra na superfície canônica — adição,
promoção ou retratação — sem **as quatro condições, simultaneamente**:

1. **artefato regenerável** — script + comando + saída, prova formal completa, ou fonte
   publicada;
2. **nenhum parecer crítico bloqueante aberto** contra a entidade;
3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,
   instruído a refutar e tendo falhado;
4. **conformidade verificada** pelo `revisor-integrador`, ator distinto do crítico **e** do
   executor — três atores por entrega, e o fluxo confere na transição e na seleção.

Nenhum ator dispensa qualquer uma delas, e isso **inclui o dono**: ele veta, e não promove
por assinatura. A barra não tem os estados que uma pessoa tem — confiança, cansaço, pressa.

**A condição 3 é um refutador, não dois — e isso é declarado, não omitido.** Até 2026-08-12
o texto dizia *"quorum adversarial de dois atores distintos, cada um instruído a refutar"*. O
sistema nunca fez isso: o segundo ator é o `revisor-integrador`, cujo eixo é **rito**, e o
papel dele proíbe julgar mérito. `DEC-005` alinhou a norma ao que o fluxo executa, em vez de
manter escrita uma redundância que não existia.

O que a barra **não** protege, então: erro de mérito que um único crítico não enxerga
atravessa. O que ela protege continua de pé — ninguém julga o que produziu, ninguém assina
duas vezes, e nenhuma promoção acontece sem artefato regenerável e sem parecer.

**Mudar esta regra continua sendo exclusivo do dono.** Um sistema que reescreve o próprio
gate de promoção contorna a barra por dentro. `README.md` não se modifica sem autorização.

**Estado desta regra em 2026-09-08:** `DEC-009` §4 derrubou o item 1 da lista fechada de `research/governanca/protocolos/escalada-ao-dono.md` §1, que era a única guarda deste parágrafo, e o substituto está aberto e **sem decisão** em `OP-681`; até ele existir, enfraquecer qualquer das quatro condições acima é a falha que `DEC-009` §10 manda reverter como primeira providência — acrescentar condição segue o rito normal.

### 2.6 Classificação

Documento novo segue `research/taxonomia/` (vocabulários) e `research/schemas/`
(contratos). Nome de pasta, extensão ou título **não** substituem `tipo_documento`.
`fato_cientifico` e `descoberta` são rótulos derivados e não podem ser declarados.

Todo arquivo carrega cabeçalho — front matter no Markdown, bloco `research-meta` no código,
sidecar `.meta.md` em dado e binário. Contrato em `research/schemas/cabecalho.schema.md`.

### 2.7 Persistência

Markdown + YAML + Wikilinks são a persistência canônica. `brain.db`, WAL, SHM, backups
SQLite e scripts de sincronização permanecem **proibidos** — o validador falha se
reaparecerem. Consumidores leem os arquivos ou uma projeção efêmera; nunca uma segunda
fonte persistente.

`research/projecoes/` é saída gerada: pode ser apagada e reconstruída sem perda
científica. Git local é o mecanismo de recuperação nesta etapa; proteção fora da máquina
continua pendente.

### 2.8 Todo arquivo tem histórico, e ele guarda o porquê

Para cada `X.md` existe `X.log.md` append-only, com o **motivo** de cada mudança. O diff
mostra o quê; o histórico existe para o porquê, que nenhuma ferramenta recupera depois.
`"atualiza documento"` não é motivo. Protocolo em
`research/governanca/protocolos/historico-de-arquivo.md`.

### 2.9 Oportunidade se registra, não se decide

Achou algo que vale e ninguém pediu — efeito lateral, pergunta melhor revelada por um
resultado negativo, defeito de ferramenta, vão de literatura? Registre pelo protocolo
`research/governanca/protocolos/oportunidades.md`, tipado em `pesquisa | defeito |
registro`. **Quem detecta não decide se vale.** Registrar é barato e a perda é assimétrica.

### 2.10 Afirmação sobre o repositório nomeia o comando que a produziu

A §2.4 cobre **número**. Esta cobre **afirmação de fato**: o que um arquivo contém, o que
uma ferramenta faz, se algo existe, se um argumento foi resolvido, se um defeito reproduz.

**A regra.** Ao afirmar algo sobre o estado do repositório, nomeie o comando que produziu a
afirmação — `grep`, o script que rodou, o teste que passou. Se a afirmação veio de **ler** e
não de **rodar**, ela é leitura e se escreve como leitura: *"lendo X, parece que…"*.

**Por que existe.** Em 2026-08-15 três afirmações minhas entraram em documento de decisão
vindas de leitura, e a medição posterior desmentiu as três:

| afirmado | medido depois |
|---|---|
| *"`R-13` sozinho já decide a questão da coluna `Data`"* | vive em **outra tabela**, com outro cabeçalho — é analogia, não prova no lugar |
| *"`RC-T-040` tem `ator: undefined` gravado"* | **zero** arquivos têm essa string; era chave **ausente**, outra família de defeito |
| *"a acusação de `OP-033` cai"* | caiu **metade**; a outra não dependia de datas e sobreviveu inteira |

As três eram plausíveis, e é isso que as torna caras: afirmação errada com a assinatura de
quem tem autoridade circula sem ser reconferida. Nenhuma foi pega por revisão de estilo —
duas foram pegas por revisor adversarial, e uma por mim, tarde.

**Como se confere.** É verificação de artefato, não de intenção: leia o parecer, a decisão
ou o resultado e pergunte, por afirmação, *"onde está o comando?"*. Afirmação sem comando é
**não-verificada** e não sustenta conclusão — mesma consequência que a §2.4 dá a número sem
fonte.

**O que a regra não pede.** Não pede comando para juízo (*"este desenho é mais barato"*),
para citação de documento que você reproduz literalmente, nem para o que você declara como
hipótese. Pede para o que você apresenta como **fato do repositório**.

**Rodar é mais barato que corrigir.** Em todos os três casos o comando que teria desfeito o
erro levava menos de um minuto, e os três custaram uma correção pública dentro do mesmo
turno — mais cara em confiança do que qualquer minuto economizado.

**Afirmação de AUSÊNCIA pede mais que o comando.** Dizer "isto não aparece nas fontes" é o
caso em que nomear o comando não basta, porque um comando pode falhar em silêncio e devolver
zero. Medido em 2026-09-04 (`OP-598`, `OP-599`) e reproduzido em 2026-10-06 (`T-153`): neste
ambiente o `grep` aborta quando `-i` e `-F` são pedidos juntos — em qualquer grafia, `-iF`,
`-Fi`, `-icF` — e o abort tem mais de uma cara: `134` pelo shell; `1536`, com stderr vazio, por
`spawnSync` do Node; e, sob pipe, status `0` com ZERO LINHAS, porque o status do pipeline é o do
último comando. `T-120` publicou 22 termos como "zero ocorrências" com um comando que nunca
contou nada, e o comando estava nomeado, textualmente, como esta regra manda.

Então, para afirmar ausência, publique três coisas além do comando:

1. **o motor** que respondeu — não "grep", mas qual, com versão: um binário pode não existir,
   ou ser outro, onde o próximo leitor rodar;
2. **o denominador** — quantos arquivos foram varridos, sob quais raízes, e quantos foram
   ignorados por não decodificarem. Zero sobre corpus parcialmente ilegível não é ausência;
3. **um controle positivo** — um termo que comprovadamente está no corpus e que a mesma
   varredura, pelo mesmo caminho, reencontrou. Ele prova que o instrumento estava lendo, não
   que o termo está ausente; sem ele, o zero não distingue "não está lá" de "o instrumento não
   estava lendo".

`-i` com `-F` é proibido neste ambiente. Use `-i -E` com o padrão escapado como
`busca-literal.js auditar` o devolve, ou `research/ferramentas/busca-literal.js`, que recusa a
combinação, classifica o abort e não devolve zero sem controle positivo.

### 2.11 Afirmação sobre fonte externa nomeia a profundidade da leitura

A §2.10 cobre fato do **repositório**. Esta cobre fato de **fonte externa**: o que um artigo
prova, o que ele cita, o que ele deixa de cobrir.

**A regra.** Toda referência a fonte externa declara, junto da afirmação, o que foi lido:
`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]`. O marcador
acompanha a afirmação, não a bibliografia: quem lê a conclusão tem de ver a profundidade
sem abrir outro arquivo.

**Afirmação de ausência exige o corpo do artigo.** *"O artigo não cita X"*, *"não trata Y"*,
*"não cobre o caso Z"* são afirmações sobre o texto inteiro. Abstract não sustenta nenhuma
delas — resumo omite por projeto, e a omissão é justamente o que a afirmação mede. Sem o
corpo lido, a única forma válida é *"o abstract não menciona X; o corpo não foi lido"*, que
é afirmação sobre o abstract e vale o que ela é.

**Por que existe.** Um experimento mediu a **ausência de uma citação que estava no artigo**:
a rodada anterior leu o abstract, e a conclusão foi escrita como se fosse sobre o texto. A
`OP-121` já tinha visto esta anatomia — o harness externo mediu uma **paráfrase** de `C-093`
e publicou atribuições que não sobreviveram ao texto original — e deixou o caso de fora de
propósito, porque ali o texto canônico é lido direto do repositório. Em fonte externa o
texto **não** está no repositório, e a limitação transfere inteira. Esta seção fecha o vão
que a `OP-121` declarou aberto.

**PDF não extraível não vira licença.** Fonte que você não conseguiu abrir é **vão de
literatura**: registre pelo §2.9 e deixe pendente a conclusão que dependia dela. O modelo
correto está na `MER-P-003`, que carregou por três documentos a ressalva *"Diamond & Pintz
lido por abstract, PDF não extraível"* em vez de trocar o corpo pelo resumo.

**Ler fundo é mais barato que retratar.** A afirmação de ausência é a mais cara que este
projeto produz: ela **fecha** uma rota, e rota fechada por engano não volta sozinha —
ninguém reconfere o que já foi declarado morto.

---

## 3. Comandos

```bash
npm run research:preflight
```

Portão da camada: valida cabeçalhos, schemas, histórico companheiro, links e propriedade.
Falhou, não integre nada — corrija ou registre o impedimento.

| comando | para quê |
|---|---|
| `npm run research:validate` | valida a camada inteira |
| `npm run research:task` | ciclo de vida de tarefa |
| `npm run research:context` | monta e congela bundle |
| `npm run research:historico` | cria e acrescenta entrada de histórico |
| `npm run research:oportunidade` | registra oportunidade e regenera a fila |
| `npm run research:zeladoria` | fila de ferramenta do fluxo, norma, processo e texto |
| `npm run research:project` | regenera projeções |
| `npm run research:migrate` | prepara entidade legada para migração |
| `npm run legado:*` | **mortos** — viviam dentro de `legacy/`, saíram com ela; explicam-se e saem com `2` |

Os `legado:*` passam por `lib/legado-cmd.js` e hoje **todos saem com `2`**, explicando a
própria ausência em vez de estourar um stack trace de módulo não encontrado. Isso é esperado:
o que eles operavam saiu do repositório com a pasta, em 2026-08-26. Continuam listados de
propósito — apagá-los faria `npm run legado:registry` virar "script não encontrado", que não
diz nada a quem tentar.

---

## 4. Onde está a norma

| pergunta | arquivo |
|---|---|
| princípios da arquitetura | `research/MANIFESTO.md` |
| fluxo ponta a ponta | `research/governanca/FLUXO.md` |
| quem escreve o quê | `research/governanca/FONTES-E-ESCRITA.md` |
| vocabulários canônicos | `research/taxonomia/` |
| contratos de documento | `research/schemas/` |
| protocolos | `research/governanca/protocolos/` |
| convivência com o legado | `research/governanca/PROTOCOLO-DE-CONVIVENCIA.md` |
| quem é autoritativo por entidade | `research/migracao/propriedade.md` |

**`legacy/` foi excluída em 2026-08-26** (`OP-414`), depois de dupla revisão adversarial. O
conteúdo legado que o manifesto declara continua autoritativo enquanto a entidade estiver em
fase `legado`, `preparada` ou `validada` — as 630 estão nessas três fases, nenhuma chegou a
`migrada` —, e é em `fontes-legadas/` que ele vive agora. Consulte o manifesto antes de ler ou
escrever.

O que saiu junto, e não volta por `git checkout`: 349 arquivos, 955 MB, **nenhum deles de
conhecimento** — binários compilados, instâncias SAT regeneráveis, pools de busca, artefatos
de LaTeX e o clone `CUDACyclone`. Este último está preservado como bundle git verificado em
`../primos-backups/`, junto com um bundle `--all` do repositório inteiro. Os outros 3.694
arquivos rastreados voltam por git, e foi medido que o blob de `HEAD` bate byte a byte com o
disco nos 3.694.

**Onde esse conteúdo está.** As 547 origens que o manifesto declara vivem em
`fontes-legadas/`, na raiz, em cópia **byte a byte** — mesmo `sha256`, conferido pelo mesmo
portão. As 630 linhas da coluna `Origem legada` apontam para lá; **nenhuma** aponta para
`legacy/`.

O limite continua valendo e agora não tem mais rede de segurança: `fontes-legadas/` guarda só
as origens **declaradas**, não o acervo inteiro. Varredura recursiva que precisava da árvore
completa não tem mais onde correr — `auditar-escala.js` recusa e sai com `2` em vez de
reportar um resultado parcial como se fosse completo, e `brain.js` avisa que as rotas
`/api/brain/*` respondem com lista incompleta. Documento ausente de `fontes-legadas/` não
significa documento inexistente: significa **não declarado**.

A raiz chamava-se `obsidian/` até o commit 425706c (2026-08-18), que a renomeou sem mover
conteúdo. Documento datado e bundle congelado continuam citando o nome antigo, e isso é
correto por §2.4 — registro histórico não se reescreve.

**Em código, nunca escreva a raiz à mão** (`OP-317`): resolva por `lib/legado.js`, que tenta
`legacy/`, depois `obsidian/`, e por último `fontes-legadas/`. Com as duas primeiras
excluídas, hoje resolve sempre para a terceira — a ordem fica registrada porque bundle
congelado e documento datado ainda citam os nomes antigos.

Para **gravar** caminho que fica no disco — `origem_legada` no manifesto, dossiê, ledger — use
`relativoLegado`, que devolve a raiz **durável**: `fontes-legadas/` quando aquele arquivo tem
cópia declarada. Para **ler** agora, use `caminhoLegado`. A distinção existe porque
`relativoLegado` devolvia `legacy/...` enquanto a pasta existia, e uma linha gravada na véspera
da exclusão reprovaria no portão no dia seguinte.

**Para caminho novo em documento**, use `fontes-legadas/` quando a fonte for uma origem
declarada no manifesto. Não há mais "qualquer outra coisa do acervo". **Wikilink para a
nova raiz resolve** — por exemplo [[fontes-legadas/brain/REGISTRY.md]]. A ressalva medida em
2026-08-26, de que `validar.js` e `montar-contexto.js` conheciam só `research/`, `obsidian/`
e `legacy/`, foi consertada no mesmo dia: as duas ferramentas passaram a reconhecer a quarta
raiz.

O que **não** mudou, e é o limite que continua valendo: `fontes-legadas/` guarda só as 547
origens declaradas no manifesto, não a árvore inteira. Manifesto de bundle que peça caminho
legado **não declarado** não o encontra lá, e a irresolução está certa — a cópia não é
substituta do acervo, é o objeto que a regra de `propriedade.js` precisa conferir depois que
o acervo sair.

---

> Uma ideia só vira avanço quando sobrevive à validação.
> Antes de defender uma hipótese, tente refutá-la.

## package.json

{
  "name": "primos",
  "version": "1.0.0",
  "private": true,
  "description": "Tabela e grafico da acumulacao da coluna total_inf para numeros primos.",
  "scripts": {
    "test": "node test/run.js",
    "research:validate": "node research/ferramentas/validar.js",
    "research:superficies": "node research/ferramentas/guardas-superficie.js",
    "research:preflight": "npm run research:validate && npm run research:superficies",
    "research:task": "node research/ferramentas/tarefas.js",
    "research:despertar": "node research/ferramentas/despertar.js",
    "research:planejar": "node research/ferramentas/planejar.js",
    "research:labs": "node research/ferramentas/labs.js",
    "research:propor": "node research/ferramentas/propor.js",
    "research:retrospectiva": "node research/ferramentas/retrospectiva.js",
    "research:fila": "node research/ferramentas/tarefas.js list --root research/tarefas",
    "research:revisao": "node research/ferramentas/revisao-critica.js",
    "research:buscar": "node research/ferramentas/busca-literal.js",
    "research:corpus:index": "node research/ferramentas/indexar-corpus.js",
    "research:corpus:buscar": "node research/ferramentas/buscar-corpus.js",
    "research:corpus:hibrido": "node research/ferramentas/hibrido.js",
    "research:context": "node research/ferramentas/montar-contexto.js",
    "research:context:e2e": "node research/ferramentas/benchmark-contexto-ponta-a-ponta.js",
    "research:historico": "node research/ferramentas/historico.js",
    "research:oportunidade": "node research/ferramentas/oportunidades.js",
    "research:zeladoria": "node research/ferramentas/zeladoria.js",
    "research:painel": "node research/ferramentas/painel/servidor.js",
    "research:project": "node research/ferramentas/projetar.js",
    "research:rag": "node research/ferramentas/rag-piloto.js",
    "research:rag:auto": "node research/ferramentas/rag-orquestrador-local.js",
    "research:rag:benchmark": "node research/ferramentas/benchmark-rag-piloto.js",
    "research:rag:index": "node research/ferramentas/rag-piloto.js indexar",
    "research:rag:stress": "node research/ferramentas/benchmark-rag-complexo.js",
    "research:search:benchmark": "node research/ferramentas/benchmark-busca-contexto.js",
    "research:migrate": "node research/ferramentas/migrar.js",
    "legado:registry": "node lib/legado-cmd.js legacy/scripts/validate_registry.js",
    "legado:audit": "node lib/legado-cmd.js legacy/scripts/audit.js",
    "legado:operacao": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-ledgers.js",
    "legado:verificar": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-loop.js",
    "legado:contradicoes": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/detectar-contradicoes.js",
    "legado:preflight": "npm run legado:registry && npm run legado:operacao && npm run legado:audit && npm run legado:verificar && npm run legado:contradicoes",
    "legado:mertens-export": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-exportar-sequencia.js",
    "legado:mertens-analyze": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-analisar-sequencia.js",
    "legado:mertens-cycle": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ciclo.js",
    "legado:mertens-second-order": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ajustar-segunda-ordem.js",
    "legado:mertens-veredito": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-veredito.js",
    "legado:mertens-oraculo": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-oraculo-exato.js",
    "legado:mertens-nulos": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-gerar-nulos.js",
    "legado:mertens-confirmar": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-confirmar-preditor.js",
    "start": "node server.js",
    "table": "node gerar-tabela.js"
  }
}

## test/run.js

#!/usr/bin/env node
// Runner da suite. Existe por um motivo so: a lista de arquivos de teste incluia tres que
// moram DENTRO de `legacy/labs/_governanca/tests/`, e `node --test` nao carrega arquivo que
// nao existe — entao apagar a pasta legada quebrava `npm test` por ausencia de arquivo, nao
// por regressao. Registrado em `OP-414`.
//
// A regra aqui e estreita de proposito: so pula arquivo que NAO EXISTE, e diz em voz alta
// quais pulou. Teste que existe e falha continua reprovando. Silenciar falha seria trocar um
// portao por um enfeite.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..");

const ARQUIVOS = [
  "research/testes/nucleo.test.js",
  "research/testes/operacao.test.js",
  "research/testes/zeladoria.test.js",
  "research/testes/planejar.test.js",
  "research/testes/painel.test.js",
  "research/testes/rag-piloto.test.js",
  "research/testes/busca-literal.test.js",
  "research/testes/sobrepor-nota.test.js",
  "research/testes/montar-contexto.test.js",
  "research/testes/portao-precedencia-comparadores.test.js",
  "research/testes/corpus-semantico.test.js",
  "research/testes/catraca-normativa.test.js",
  "research/testes/aresta-contexto-pronto-executando.test.js",
  "research/testes/fontes-externas-raiz.test.js",
  "research/testes/guardas-superficie.test.js",
  "research/testes/claims-nativos.test.js",
  "research/testes/frente-cientifica.test.js",
  "research/testes/revisao-critica-indice.test.js",
  // Codigo VIVO, e por isso rodam sempre. Estiveram em DEPENDEM_DO_LEGADO ate 2026-08-26 so
  // porque liam entradas de `legacy/`; as entradas que importam foram preservadas em
  // `fontes-legadas/`, e o unico teste sem substituto se pula sozinho dizendo por que.
  "test/brain-file-backend.test.js",
  "test/registry-parser.test.js",
];

// Arquivos cujo OBJETO de teste vive dentro de `legacy/`. Enquanto a pasta existir eles rodam
// normalmente e reprovam como qualquer outro; quando ela sair, saem junto, porque nao sobra o
// que exercitar. A lista e explicita para que a dependencia fique declarada em vez de virar
// falha misteriosa no dia da exclusao.
//
// - os tres de `_governanca/tests` moram dentro da pasta e testam `lease-lock.js` e
//   `ledger-operacional.js`, que so existem la, entao nao sobra o que exercitar.
//
// `brain-file-backend` e `registry-parser` SAIRAM desta lista em 2026-08-26. Os 15 testes
// exercitam codigo VIVO (`brain.js`, `lib/registry-parser.js`) e nao o legado; estavam aqui
// so porque liam entradas de `legacy/`. Medido: `brain/REGISTRY.md` foi preservado em
// `fontes-legadas/` e `caminhoLegado` o encontra; `legacy/data/` nunca existe num clone limpo
// e o teste ja tratava a ausencia como a forma FORTE da garantia. Sobra um unico teste preso
// a uma CLI legada, e ele se pula sozinho dizendo por que.
//
// Deixa-los aqui custava 15 testes de codigo vivo no dia da exclusao — que e exatamente o
// tipo de perda silenciosa que o programa de exclusao existe para nao cometer.
const DEPENDEM_DO_LEGADO = [
  "legacy/labs/_governanca/tests/lease-lock.test.js",
  "legacy/labs/_governanca/tests/ledger-operacional.test.js",
  "legacy/labs/_governanca/tests/template_contract.test.js",
];

const legadoPresente = fs.existsSync(path.join(RAIZ, "legacy"));
const candidatos = legadoPresente ? [...ARQUIVOS, ...DEPENDEM_DO_LEGADO] : ARQUIVOS;

const presentes = candidatos.filter((rel) => fs.existsSync(path.join(RAIZ, rel)));
const ausentes = candidatos.filter((rel) => !presentes.includes(rel));

if (!legadoPresente) {
  console.log(`[suite] \`legacy/\` ausente: ${DEPENDEM_DO_LEGADO.length} arquivo(s) cujo objeto de teste vive la nao foram executados:`);
  for (const rel of DEPENDEM_DO_LEGADO) console.log(`  - ${rel}`);
}

if (ausentes.length) {
  console.log(`[suite] ${ausentes.length} arquivo(s) de teste ausente(s), pulados:`);
  for (const rel of ausentes) console.log(`  - ${rel}`);
}

if (!presentes.length) {
  console.error("[suite] nenhum arquivo de teste encontrado");
  process.exit(1);
}

// A SUITE NAO PUBLICA ESTADO. Medido em 2026-08-26, por reproducao dupla: `zeladoria.js`
// resolvia o destino da projecao por constante de modulo e escrevia em
// `research/projecoes/fila-zeladoria.md` seja qual for a raiz — entao a fixture de teste `Z-001`
// era publicada por cima da fila real a cada `npm test`, e o autocommit deste repositorio ja
// absorveu mudanca acidental como rotina duas vezes (`OP-113`, `OP-170`). Projecao divergente e
// DEFEITO pelo `MANIFESTO.md` §4.
//
// O conserto ficou em `zeladoria.js` (F11). Este portao e outra coisa: ele nao sabe nada sobre
// zeladoria, e por isso o PROXIMO vazamento — de qualquer ferramenta que escreva aqui — nasce
// vermelho em vez de silencioso. Selo de conteudo, nao de mtime: reescrever o mesmo byte nao e
// vazamento, e mtime muda sem que nada mude.
const PROJECOES = path.join(RAIZ, "research", "projecoes");

function selarProjecoes() {
  const selo = new Map();
  if (!fs.existsSync(PROJECOES)) return selo;
  for (const nome of fs.readdirSync(PROJECOES).sort()) {
    const arquivo = path.join(PROJECOES, nome);
    if (!fs.statSync(arquivo).isFile()) continue;
    selo.set(nome, crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex"));
  }
  return selo;
}

const seloAntes = selarProjecoes();
const r = spawnSync(process.execPath, ["--test", ...presentes], { cwd: RAIZ, stdio: "inherit" });
const seloDepois = selarProjecoes();

const mexidas = [...new Set([...seloAntes.keys(), ...seloDepois.keys()])]
  .filter((nome) => seloAntes.get(nome) !== seloDepois.get(nome)).sort();

if (mexidas.length) {
  console.error(`[suite] ${mexidas.length} projecao(oes) mudaram DURANTE a suite. Teste nao publica estado do repositorio:`);
  for (const nome of mexidas) {
    const como = !seloAntes.has(nome) ? "criada" : (!seloDepois.has(nome) ? "apagada" : "reescrita");
    console.error(`  - research/projecoes/${nome}  (${como})`);
  }
  console.error("[suite] leia o diff antes de mexer em codigo. Duas causas possiveis, e so uma e defeito:");
  console.error("[suite]   1. a ferramenta resolve o destino por constante e ignora a raiz que recebeu — e o defeito F11");
  console.error("[suite]      de `research/ferramentas/zeladoria.js`; conserte igual, e nos testes passe `--saida` para a raiz descartavel.");
  console.error("[suite]   2. outro agente regenerou a projecao de verdade enquanto a suite rodava — falso positivo, nao mude nada.");
  console.error("[suite] restaure com: git checkout -- research/projecoes/");
  process.exit(1);
}

process.exit(r.status === null ? 1 : r.status);

## research/ferramentas/guardas-superficie.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.guardas-superficie
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Guardas de codigo para a norma de superficies de `FONTES-E-ESCRITA.md` (T-242; OP-907, OP-909).
// Ate aqui as secoes 7.6, 8.4 e 9.5 da norma diziam, cada uma, "nao ha guarda de codigo": o
// bloco do dono em OBJETIVOS.md, a raiz `fontes-tNNN/` e as notas datadas em `artigos/` so
// existiam no rito. Este modulo e a guarda. Destino instalado: research/ferramentas/.
//
// NAO e parte de `validar.js` (nivel 3, `ARQUIVOS_N3` de `catraca-normativa.js`): quem o liga ao
// preflight e o script `research:preflight` de `package.json`. Ver resultado.md de T-242.
//
// O que cada guarda consegue e NAO consegue (declarado, nao omitido):
//  (a) bloco do dono: compara o sha256 do bloco com o PINO gravado no historico. Pino so vale se
//      a ultima entrada que traz pino for da criacao ou de papel `dono` com origem `dono`. NAO
//      impede um agente de forjar a linha "dono": a guarda fecha a edicao silenciosa, nao a
//      falsificacao do historico (esta continua sendo rito e revisao).
//  (b) fontes-tNNN: NNN tem de ter tarefa; o ator do sidecar tem de ser quem entrou em
//      `montando_contexto` em T-NNN; o sidecar tem de ser conforme; so ha copia verbatim.
//      NAO prova que a copia e verbatim da FONTE (isso exigiria refazer o download/`git show`):
//      prova que ela e verbatim do SIDECAR (bytes, sha256) e que o sidecar nao mudou depois do
//      historico. `ator` e declarado no proprio sidecar; um agente que copie o nome de outro ator passa.
//  (c) artigos/: nota datada exige `<arquivo>.log.md` com criacao + extensao e o digest da
//      ultima entrada igual ao do arquivo. NAO le o texto da nota nem confere que o resto do
//      artigo ficou intacto.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata");
const { readEntries } = require("./historico");

// Excecao historica nomeada, FONTES-E-ESCRITA.md secao 8 item 1: conteudo misto e sidecars
// gravados por T-231 (nao por T-225). Nao e modelo, nao se move, e nao se estende por analogia.
const EXCECOES_FONTES_T = new Set(["fontes-t225"]);
const RAIZ_FONTE = /^fontes-t(\d+)$/;
const OBJETIVOS = "research/objetivos/OBJETIVOS.md";
const OBJETIVOS_LOG = "research/objetivos/OBJETIVOS.log.md";
const MARC_INICIO = "<!-- inicio-texto-do-dono -->";
const MARC_FIM = "<!-- fim-texto-do-dono -->";
const PINO = /sha256 do bloco ([0-9a-f]{16,64})\b/;
const NOTA_ARTIGO = /^[ \t]*(?:%|<!--)[ \t]*-*[ \t]*nota datada[ \t]+T-\d+/m;
const EXT_ARTIGO = new Set([".tex", ".md", ".txt", ".bib", ".rst"]);
const TETO_ARTIGO = 8 * 1024 * 1024;

const sha256 = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");
const rotulo = (root, file) => path.relative(root, file).replace(/\\/g, "/");

function linhas(root, historyPath) {
  try {
    return readEntries(historyPath).map((c) => ({
      numero: Number(c[0]), data: c[1], papel: c[2], origem: c[3], tipo: c[4], motivo: c[5], digest: c[6],
    }));
  } catch { return null; }
}

function listarArquivos(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const alvo = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listarArquivos(alvo));
    else if (e.isFile()) out.push(alvo);
  }
  return out;
}

// ---- (a) bloco do dono ------------------------------------------------------------------

// Bloco = linhas estritamente entre as duas linhas-marcador, juntas por LF. E a definicao com a
// qual o sha256 `ae711cce8a0674f0…` da entrada 1 de OBJETIVOS.log.md foi gravado (conferido).
function blocoDoDono(texto) {
  const ls = texto.replace(/\r\n/g, "\n").split("\n");
  const ini = ls.reduce((a, l, i) => (l.trim() === MARC_INICIO ? [...a, i] : a), []);
  const fim = ls.reduce((a, l, i) => (l.trim() === MARC_FIM ? [...a, i] : a), []);
  if (ini.length !== 1 || fim.length !== 1) return { erro: `marcadores do bloco do dono: ${ini.length} de inicio e ${fim.length} de fim (esperado 1 e 1)` };
  if (ini[0] >= fim[0]) return { erro: "marcador de fim do bloco do dono antes do de inicio" };
  return { bloco: ls.slice(ini[0] + 1, fim[0]).join("\n") };
}

function conferirBlocoDoDono(root, issues) {
  const arq = path.join(root, ...OBJETIVOS.split("/"));
  const log = path.join(root, ...OBJETIVOS_LOG.split("/"));
  if (!fs.existsSync(arq)) { issues.push(`${OBJETIVOS}: ausente (bloco do dono sem guarda possivel)`); return 0; }
  const r = blocoDoDono(fs.readFileSync(arq, "utf8"));
  if (r.erro) { issues.push(`${OBJETIVOS}: ${r.erro}`); return 0; }
  const digest = sha256(Buffer.from(r.bloco, "utf8"));
  const rows = fs.existsSync(log) ? linhas(root, log) : null;
  if (!rows) { issues.push(`${OBJETIVOS_LOG}: ausente ou ilegivel`); return 1; }
  const comPino = rows.filter((x) => PINO.test(x.motivo));
  if (!comPino.length) { issues.push(`${OBJETIVOS_LOG}: nenhuma entrada traz 'sha256 do bloco <hex>' — bloco do dono sem pino`); return 1; }
  const ultima = comPino[comPino.length - 1];
  const pino = ultima.motivo.match(PINO)[1];
  const papel = ultima.papel.trim().toLowerCase();
  const origemDono = /\bdono\b/i.test(ultima.origem);
  const baseline = ultima.numero === 1 && ultima.tipo === "criacao";
  if (!baseline && !(papel === "dono" && origemDono)) {
    issues.push(`${OBJETIVOS_LOG}: o pino mais recente do bloco do dono (entrada ${ultima.numero}) foi gravado por papel '${ultima.papel}' / origem '${ultima.origem}' — so a criacao (entrada 1) ou papel 'dono' com origem 'dono' fixa o bloco (FONTES-E-ESCRITA secao 9 item 2)`);
  }
  if (!digest.startsWith(pino)) {
    issues.push(`${OBJETIVOS}: o bloco do dono mudou — sha256 ${digest.slice(0, 16)}… difere do pino ${pino} da entrada ${ultima.numero} de ${OBJETIVOS_LOG}; so o dono altera o bloco, e a alteracao entra no historico com papel 'dono'`);
  }
  return 1;
}

// ---- (b) fontes-tNNN --------------------------------------------------------------------

function atoresDeMontagem(root, tarefa) {
  const dir = path.join(root, "research", "tarefas", tarefa, "eventos");
  const atores = new Set();
  if (!fs.existsSync(dir)) return atores;
  for (const nome of fs.readdirSync(dir).filter((n) => n.endsWith(".md"))) {
    try {
      const m = parseMarkdownFile(path.join(dir, nome)).metadata || {};
      if (m.estado_destino === "montando_contexto" && m.ator) atores.add(String(m.ator));
    } catch { /* evento ilegivel: o portao de tarefas ja o acusa */ }
  }
  return atores;
}

const REFERENCIA_VALIDA = [
  /https?:\/\/\S+/i,
  /git show [0-9a-f]{40}[\^~0-9]*:\S+/i,
  /git cat-file [^\n]*[0-9a-f]{40}/i,
];

function conferirRaizFonte(root, nome, issues) {
  const base = path.join(root, nome);
  const tarefa = `T-${nome.match(RAIZ_FONTE)[1]}`;
  const montadores = atoresDeMontagem(root, tarefa);
  if (!fs.existsSync(path.join(root, "research", "tarefas", tarefa))) {
    issues.push(`${nome}/: sem tarefa ${tarefa} em research/tarefas — NNN e a tarefa que cria a raiz (FONTES-E-ESCRITA secao 8 item 3)`);
  } else if (!montadores.size) {
    issues.push(`${nome}/: ${tarefa} nao tem evento de entrada em montando_contexto — nao ha ator de etapa 0 para a raiz`);
  }
  const todos = listarArquivos(base);
  const conjunto = new Set(todos.map((f) => path.resolve(f)));
  const ehSidecar = (f) => f.endsWith(".meta.md");
  const ehHistorico = (f) => {
    if (!f.endsWith(".log.md")) return false;
    const alvo = f.slice(0, -".log.md".length);
    // historico de .md copiado (`x.log.md` -> `x.md`) ou de sidecar (`x.md.meta.log.md` -> `x.md.meta.md`)
    return conjunto.has(path.resolve(`${alvo}.md`)) && !conjunto.has(path.resolve(`${f}.meta.md`));
  };
  for (const f of todos) {
    if (ehHistorico(f)) continue;
    const r = rotulo(root, f);
    if (ehSidecar(f)) { conferirSidecar(root, f, tarefa, montadores, issues); continue; }
    if (!conjunto.has(path.resolve(`${f}.meta.md`))) {
      issues.push(`${r}: arquivo sem sidecar em ${nome}/ — so copia verbatim com sidecar entra na raiz; script, saida e extrato do projeto nao entram (FONTES-E-ESCRITA secao 8 itens 3 e 4)`);
    }
  }
}

function conferirSidecar(root, sidecar, tarefa, montadores, issues) {
  const r = rotulo(root, sidecar);
  const alvo = sidecar.slice(0, -".meta.md".length);
  if (!fs.existsSync(alvo)) return; // sidecar orfao: validar.js ja acusa
  let m;
  try { m = parseMarkdownFile(sidecar).metadata || {}; } catch (e) { issues.push(`${r}: sidecar ilegivel (${e.message})`); return; }
  const bytes = fs.readFileSync(alvo);
  if (!/^[0-9a-f]{64}$/.test(String(m.alvo_sha256 || ""))) issues.push(`${r}: sem 'alvo_sha256' valido`);
  else if (sha256(bytes) !== String(m.alvo_sha256)) issues.push(`${rotulo(root, alvo)}: a copia nao e verbatim do sidecar — sha256 ${sha256(bytes).slice(0, 16)}… difere do alvo_sha256`);
  if (String(m.alvo_bytes) !== String(bytes.length)) issues.push(`${r}: 'alvo_bytes' (${m.alvo_bytes}) difere do tamanho da copia (${bytes.length})`);
  if (String(m.tarefa_id || "") !== tarefa) issues.push(`${r}: 'tarefa_id' (${m.tarefa_id || "ausente"}) difere da tarefa dona da raiz (${tarefa}) — tarefa posterior nao acrescenta arquivo a raiz alheia`);
  if (String(m.gerado_por || "") !== "agente-cientifico") issues.push(`${r}: 'gerado_por' deve ser 'agente-cientifico' (etapa 0), veio '${m.gerado_por || "ausente"}'`);
  if (!m.ator) issues.push(`${r}: sem 'ator' — nao ha como conferir quem criou a copia`);
  else if (montadores.size && !montadores.has(String(m.ator))) issues.push(`${r}: 'ator' ${m.ator} nao entrou em montando_contexto de ${tarefa} (montadores: ${[...montadores].join(", ")}) — a copia foi criada por ator diferente da tarefa da raiz`);
  const ref = String(m.fonte_referencia || "");
  if (!ref.trim()) issues.push(`${r}: sem 'fonte_referencia' (URL, ou comando de recuperacao com commit por extenso)`);
  else if (!REFERENCIA_VALIDA.some((re) => re.test(ref))) issues.push(`${r}: 'fonte_referencia' nao e URL nem 'git show <commit de 40 hex>:<caminho>'`);
  // Historico do sidecar: o sidecar nao muda de byte sem entrada nova; correcao de copia e nova raiz.
  const log = `${sidecar.slice(0, -3)}.log.md`;
  const rows = fs.existsSync(log) ? linhas(root, log) : null;
  if (!rows || !rows.length) { issues.push(`${r}: sem historico '${path.basename(log)}' legivel`); return; }
  if (rows.some((x) => x.tipo === "correcao")) issues.push(`${rotulo(root, log)}: entrada 'correcao' num sidecar de copia verbatim — os bytes sao imutaveis, correcao e nova copia em nova raiz (secao 8 item 5)`);
  const ultima = rows[rows.length - 1];
  if (/^[0-9a-f]{12}$/.test(ultima.digest) && sha256(fs.readFileSync(sidecar)).slice(0, 12) !== ultima.digest) {
    issues.push(`${r}: o sidecar mudou depois da ultima entrada do historico (digest_depois ${ultima.digest}) — editar alvo_sha256 e o gesto que esconde troca de bytes`);
  }
}

function conferirFontesExternas(root, issues) {
  if (!fs.existsSync(root)) return 0;
  let raizes = 0;
  for (const e of fs.readdirSync(root, { withFileTypes: true })) {
    if (!e.isDirectory() || !RAIZ_FONTE.test(e.name) || EXCECOES_FONTES_T.has(e.name)) continue;
    raizes += 1;
    conferirRaizFonte(root, e.name, issues);
  }
  return raizes;
}

// ---- (c) notas datadas em artigos/ ------------------------------------------------------

function companheiro(file) {
  return file.endsWith(".md") ? `${file.slice(0, -3)}.log.md` : `${file}.log.md`;
}

function conferirNotasEmArtigos(root, issues) {
  const dir = path.join(root, "artigos");
  const resumo = { varridos: 0, ignorados: 0, comNota: 0 };
  for (const f of listarArquivos(dir)) {
    if (f.endsWith(".log.md") || !EXT_ARTIGO.has(path.extname(f).toLowerCase())) continue;
    let texto;
    try {
      const b = fs.readFileSync(f);
      if (b.length > TETO_ARTIGO) { resumo.ignorados += 1; continue; }
      texto = new TextDecoder("utf-8", { fatal: true }).decode(b);
    } catch { resumo.ignorados += 1; continue; }
    resumo.varridos += 1;
    if (!NOTA_ARTIGO.test(texto)) continue;
    resumo.comNota += 1;
    const r = rotulo(root, f);
    const log = companheiro(f);
    const rl = rotulo(root, log);
    const rows = fs.existsSync(log) ? linhas(root, log) : null;
    if (!rows) { issues.push(`${r}: tem nota datada e nao tem historico companheiro '${path.basename(log)}' (FONTES-E-ESCRITA secao 7 item 5)`); continue; }
    if (!rows.length) { issues.push(`${rl}: historico sem entradas`); continue; }
    if (rows[0].tipo !== "criacao") issues.push(`${rl}: a primeira entrada deve ser 'criacao' (estado anterior a regra)`);
    if (!rows.some((x) => x.tipo === "extensao")) issues.push(`${rl}: nenhuma entrada 'extensao' registra a nota datada de ${r}`);
    const ultima = rows[rows.length - 1];
    const atual = sha256(fs.readFileSync(f)).slice(0, 12);
    if (ultima.digest !== atual) issues.push(`${r}: mudou fora do historico — sha256 ${atual} difere do digest_depois ${ultima.digest} da ultima entrada de ${path.basename(log)}`);
  }
  return resumo;
}

// ---- (d) claims nativos -----------------------------------------------------------------

// T-300 (OP-1001): claim NATIVO e o dossie `research/evidencias/brain/C-NNN/evidencia.md` sem `legado_id`.
// Esta guarda so ACRESCENTA conferencia e torna VISIVEL, no preflight, o que o rito de
// `research/governanca/protocolos/claim-nativo.md` manda existir. Mora aqui e nao em `validar.js`
// porque `validar.js` e nivel 3 (`ARQUIVOS_N3` de `catraca-normativa.js`) — mesma razao desta
// ferramenta existir. LIMITE DECLARADO: confere PRESENCA e COERENCIA dos campos de proveniencia
// (arquivo existe, `alvo_entidade` bate, tres atores distintos), nao a verdade deles: o merito
// continua sendo do parecer e a conformidade do integrador. Dossie com `legado_id` (os 76 de hoje)
// continua sob `migracao-entidade.md` e so e conferido quanto a K1: o `legado_id` tem de bater com a
// pasta e o ID tem de existir no REGISTRY legado ou em propriedade.md (do contrario e nativo disfarcado).
// K2: o `conformidade_evento` tem de ser o evento de aceite (concluida) da tarefa de origem.
const CAMPOS_NATIVOS = ["origem_claim", "tarefa_origem", "parecer_merito", "conformidade_evento", "ator_executor", "ator_critico", "ator_criacao", "rascunho_sha256"];

function conferirClaimsNativos(root, issues) {
  const dir = path.join(root, "research", "evidencias", "brain");
  if (!fs.existsSync(dir)) return 0;
  const registryPath = path.join(root, "fontes-legadas", "brain", "REGISTRY.md");
  const registry = fs.existsSync(registryPath) ? fs.readFileSync(registryPath, "utf8") : "";
  // leitura por linha de tabela, sem `propriedade.js`: o teste CLI de T-242 copia so tres modulos para a raiz temporaria
  const propriedadePath = path.join(root, "research", "migracao", "propriedade.md");
  const propriedade = fs.existsSync(propriedadePath) ? fs.readFileSync(propriedadePath, "utf8") : "";
  let nativos = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || !/^C-\d+$/.test(e.name)) continue;
    const arquivo = path.join(dir, e.name, "evidencia.md");
    if (!fs.existsSync(arquivo)) continue;
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.legado_id) {
      // K1: `legado_id` nao pode ser a porta dos fundos. Dossie que se diz legado tem de ter o ID na pasta,
      // no REGISTRY ou em propriedade.md; senao e um nativo disfarcado e sai da guarda sem prova nenhuma.
      const rl = `research/evidencias/brain/${e.name}/evidencia.md`;
      const noRegistry = new RegExp(`^\\| ${e.name} \\|`, "m").test(registry);
      const noManifesto = new RegExp(`^\\| ${e.name} \\|`, "m").test(propriedade);
      if (String(meta.legado_id) !== e.name) issues.push(`${rl}: legado_id ${meta.legado_id} difere da pasta ${e.name}`);
      if (!noRegistry && !noManifesto) issues.push(`${rl}: legado_id ${meta.legado_id} sem linha no REGISTRY legado nem em propriedade.md; dossie sem origem legada e nativo e paga o rito de claim-nativo.md`);
      continue;
    }
    nativos += 1;
    const n = e.name;
    const r = `research/evidencias/brain/${n}/evidencia.md`;
    for (const campo of CAMPOS_NATIVOS) if (!meta[campo]) issues.push(`${r}: claim nativo (sem legado_id) sem campo ${campo}`);
    if (meta.origem_claim && meta.origem_claim !== "nativa") issues.push(`${r}: origem_claim deve ser 'nativa'`);
    if (meta.id !== `EVD-A-BRAIN-${n}`) issues.push(`${r}: id deve ser EVD-A-BRAIN-${n}`);
    if (meta.alvo !== `[[research/evidencias/brain/${n}/evidencia.md#^A-BRAIN-${n}]]`) issues.push(`${r}: alvo deve ser a ancora do proprio dossie`);
    if (!new RegExp(`^\\^A-BRAIN-${n}\\s*$`, "m").test(parsed.body)) issues.push(`${r}: falta o block ID ^A-BRAIN-${n}`);
    if (new RegExp(`^\\| ${n} \\|`, "m").test(registry)) issues.push(`${r}: ${n} existe no REGISTRY legado; claim nativo nao reutiliza ID (dual-write)`);
    if (new RegExp(`^\\| ${n} \\|`, "m").test(propriedade)) issues.push(`${r}: ${n} tem linha em propriedade.md; claim nativo nao tem origem legada a declarar`);
    if (!new Set(["R3", "R4"]).has(String(meta.rigor))) issues.push(`${r}: rigor ${meta.rigor} nao entra na superficie canonica; claim nativo exige R3 ou R4, em qualquer estado_documental (revisor-integrador secao 5)`);
    const tarefa = String(meta.tarefa_origem || "");
    if (tarefa && !fs.existsSync(path.join(root, "research", "tarefas", tarefa, "tarefa.md"))) issues.push(`${r}: tarefa_origem ${tarefa} nao existe`);
    if (meta.conformidade_evento) {
      const ev = String(meta.conformidade_evento);
      if (!ev.startsWith(`research/tarefas/${tarefa}/eventos/`)) issues.push(`${r}: conformidade_evento deve estar em research/tarefas/${tarefa}/eventos/`);
      else if (!fs.existsSync(path.join(root, ev))) issues.push(`${r}: conformidade_evento ${ev} nao existe`);
      else {
        // K2: o evento tem de ser o de aceite (estado_destino concluida) DA tarefa de origem; o evento de criacao nao serve.
        let em = {};
        try { em = parseMarkdownFile(path.join(root, ev)).metadata || {}; } catch { /* ilegivel: cai nos achados abaixo */ }
        if (String(em.estado_destino) !== "concluida") issues.push(`${r}: conformidade_evento tem estado_destino '${em.estado_destino}'; o evento de aceite exige 'concluida'`);
        if (String(em.tarefa_id) !== tarefa) issues.push(`${r}: conformidade_evento tem tarefa_id '${em.tarefa_id}' diferente de tarefa_origem ${tarefa}`);
      }
    }
    if (meta.parecer_merito) {
      const pasta = path.join(root, "research", "revisoes");
      const candidatos = fs.existsSync(pasta) ? fs.readdirSync(pasta).filter((f) => f.startsWith(`${meta.parecer_merito}-`) && f.endsWith(".md") && !f.endsWith(".log.md")) : [];
      const confere = candidatos.some((f) => {
        try { const p = parseMarkdownFile(path.join(pasta, f)).metadata || {}; return p.id === meta.parecer_merito && p.alvo_entidade === tarefa; } catch { return false; }
      });
      if (!confere) issues.push(`${r}: parecer_merito ${meta.parecer_merito} nao existe com alvo_entidade ${tarefa}`);
    }
    const atores = [meta.ator_executor, meta.ator_critico, meta.ator_criacao].filter(Boolean);
    if (atores.length === 3 && new Set(atores).size !== 3) issues.push(`${r}: ator_executor, ator_critico e ator_criacao devem ser tres atores distintos`);
  }
  return nativos;
}

// ---- conjunto ----------------------------------------------------------------------------

function conferirSuperficies(projectRoot, issues = []) {
  const bloco = conferirBlocoDoDono(projectRoot, issues);
  const raizes = conferirFontesExternas(projectRoot, issues);
  const artigos = conferirNotasEmArtigos(projectRoot, issues);
  const nativos = conferirClaimsNativos(projectRoot, issues);
  return { ok: issues.length === 0, issues, bloco, raizes, artigos, nativos };
}

function main() {
  const root = path.resolve(__dirname, "..", "..");
  const r = conferirSuperficies(root, []);
  if (!r.ok) {
    console.error(`[SUPERFICIES] FALHOU (${r.issues.length} erro(s))`);
    r.issues.forEach((i) => console.error(`- ${i}`));
    return 1;
  }
  console.log(`[SUPERFICIES] PASSOU: bloco do dono ${r.bloco ? "conferido" : "nao conferido"}, ${r.raizes} raiz(es) fontes-tNNN (excecao historica: ${[...EXCECOES_FONTES_T].join(", ")}), artigos/ ${r.artigos.varridos} arquivo(s) texto varridos, ${r.artigos.ignorados} ignorado(s), ${r.artigos.comNota} com nota datada, ${r.nativos} claim(s) nativo(s) conferido(s)`);
  return 0;
}

if (require.main === module) process.exitCode = main();

module.exports = {
  EXCECOES_FONTES_T, blocoDoDono, conferirBlocoDoDono, conferirFontesExternas, conferirNotasEmArtigos, conferirClaimsNativos, conferirSuperficies, main,
};

## research/ferramentas/projetar.js

// research-meta
// id: research.ferramentas.projetar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-10-08
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { ownershipByEntity, parseOwnershipFile, validateOwnership } = require("./propriedade");
const { bloqueios } = require("./revisao-critica");
const { caminhoLegado, relativoLegado } = require("../../lib/legado");

const STATUS_MAP = {
  CONFIRMED: "confirmed",
  PARTIAL: "partial",
  RETRACTED: "retracted",
};

const EPISTEMIC_STATUS_MAP = {
  confirmado_no_escopo: "confirmed",
  apoiado: "partial",
  apoiado_parcialmente: "partial",
  em_teste: "partial",
  nao_testado: "partial",
  inconclusivo: "partial",
  contestado: "partial",
  refutado: "retracted",
  retratado: "retracted",
  superado: "partial",
};

function humanize(value) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function parseFrontiers(registryContent, claims) {
  const definitions = new Map();
  for (const line of registryContent.split(/\r?\n/)) {
    const match = line.match(/^###\s+(?:Fronteira\s+)?(F-\d+):\s*(.+)$/);
    if (match && !definitions.has(match[1])) definitions.set(match[1], match[2].trim());
  }
  const scopeIds = [...new Set(claims.map((claim) => claim.frontier || claim.scope).filter((scope) => /^F-/.test(scope)))];
  return scopeIds.map((id, index) => ({
    id,
    title: definitions.get(id) || id,
    status: "ativa",
    color: ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"][index % 6],
    icon: "F",
    claims: claims.filter((claim) => (claim.frontier || claim.scope) === id && claim.status !== "retracted").map((claim) => claim.id),
    retracted: claims.filter((claim) => (claim.frontier || claim.scope) === id && claim.status === "retracted").map((claim) => claim.id),
  }));
}

function parseObjectives(stateContent, claims) {
  const objectives = new Map();
  for (const line of stateContent.split(/\r?\n/)) {
    const match = line.match(/^(O-\d+)\s+(.+?)(?:\s{2,}|\s+[✅🔍🟢])/u);
    if (match) objectives.set(match[1], humanize(match[2].trim()));
  }
  for (const claim of claims) {
    const scope = claim.frontier || claim.scope;
    if (/^O-/.test(scope) && !objectives.has(scope)) objectives.set(scope, scope);
  }
  return [...objectives].map(([id, title]) => ({ id, title, status: "ativa", icon: "O", color: "#10b981", frontiers: [] }));
}

function applyResearchOwnership(claims, manifest, projectRoot) {
  const byEntity = ownershipByEntity(manifest);
  return claims.map((claim) => {
    const ownership = byEntity.get(claim.id);
    if (!ownership || ownership.fase !== "migrada") return claim;
    const destination = path.resolve(projectRoot, ownership.destino.replace(/`/g, ""));
    const metadata = parseMarkdownFile(destination).metadata || {};
    return {
      ...claim,
      status: EPISTEMIC_STATUS_MAP[metadata.estado_epistemico] || claim.status,
      detail: metadata.resumo || claim.detail,
      evidence_dossier: ownership.destino.replace(/`/g, ""),
      source: "research",
      rigor: metadata.rigor || null,
      statement_type: metadata.tipo_enunciado || null,
    };
  });
}

// Parecer critico bloqueante aberto e a condicao 2 da barra de AGENTS.md secao 2.5 — a que
// impede a promocao. Ela nao aparecia aqui: C-020, C-043 e C-097 sairam da projecao como
// `confirmed` limpos enquanto tinham parecer aberto contra eles, e a projecao e a superficie
// mais lida do projeto. Quem consultava nao via o que bloqueava.
//
// Isto NAO reclassifica nada: `status` continua vindo do registro canonico. O que a projecao
// ganha e um eixo separado — `contested` — porque estado epistemico e objecao aberta sao
// coisas distintas, e derivar um do outro seria a inferencia entre eixos que a taxonomia
// proibe.
function applyOpenObjections(claims, projectRoot) {
  const abertos = bloqueios(projectRoot);
  if (!abertos.size) return claims;
  return claims.map((claim) => {
    const pareceres = abertos.get(claim.id);
    return pareceres ? { ...claim, contested: true, contested_by: pareceres.map((p) => p.id), objections: pareceres } : claim;
  });
}

// O REGISTRY afirma os dois estados para os mesmos claims: a prosa da fronteira diz
// "**Claims retratados**: C-012, C-013" e a tabela diz ✅ e ⚠️. O parser le a TABELA, entao
// toda projecao derivada propagava `C-012 = confirmed` sem avisar — medido em T-014.
//
// Isto e pior que ligacao faltante: ligacao faltante e silencio, e aqui o registro afirma as
// duas coisas e a maquina escolhe uma. A projecao passa a carregar a contradicao em vez de
// resolve-la, porque resolver altera o registro canonico e depende de revisao cientifica
// (categoria (c) de T-014). Aviso, nao excecao: derrubar a projecao inteira bloquearia todo
// mundo por algo que ninguem nesta camada tem autoridade para consertar.
function applyRegistryContradictions(claims, registryContent) {
  const declaradosRetratados = new Set();
  for (const line of registryContent.split(/\r?\n/)) {
    const m = line.match(/\*\*Claims retratados\*\*:\s*(.*)$/);
    if (!m) continue;
    // Corta na travessao. Depois dele vem comentario, e comentario cita claim no papel
    // OPOSTO: "C-012, C-013 (R-09, R-10) — mecanismo agora explicado por C-108" retrata os
    // dois primeiros e nomeia o terceiro como a EXPLICACAO. Ler a linha inteira marcava
    // C-108 como contradito, que e o mesmo erro de sentido que T-014 achou no ledger.
    for (const id of m[1].split("—")[0].match(/C-\d+/g) || []) declaradosRetratados.add(id);
  }
  if (!declaradosRetratados.size) return { claims, contradictions: [] };
  const contradictions = [];
  const marcados = claims.map((claim) => {
    if (!declaradosRetratados.has(claim.id) || claim.status === "retracted") return claim;
    contradictions.push({ id: claim.id, prosa: "retratado", tabela: claim.status });
    return { ...claim, registry_contradiction: { prosa: "retratado", tabela: claim.status } };
  });
  return { claims: marcados, contradictions };
}

// Vizinhanca externa: trabalho publicado fora do projeto que incide sobre o TERRENO de um
// claim. Um claim cujo terreno tem publicacao externa e cuja pagina nao diz isso e defeito —
// foi preciso uma leitura manual em 12/ago para alguem notar que o estado da arte de zeros na
// linha critica tinha mudado, e nada no registro apontava para la.
//
// Eixo SEPARADO de `status` e de `contested`, e a distincao e o ponto:
//
//   contested            ha parecer critico bloqueante ABERTO contra a entidade. E juizo, e
//                        e a condicao 2 da barra: impede promocao.
//   vizinhanca externa   existe trabalho externo registrado no mesmo terreno. NAO e juizo:
//                        nao apoia e nao contesta. So diz "isto existe, leia antes".
//
// A tentacao de ler o selo como corroboracao e real — quem montou este registro cometeu
// exatamente esse erro ao repassar "C-108 sai reforcado" antes de ler a fonte. Por isso a
// legenda no topo do index.md diz o que o selo NAO significa, e nao so o que ele significa.
//
// O vinculo mora na FONTE (campo `entidades_vizinhas`), nunca no dossie do claim: dossie em
// fase `preparada` e transcricao do legado e nao admite atribuicao, e a projecao e regeneravel
// justamente para carregar este tipo de leitura sem tocar na superficie transcrita.
function applyExternalNeighbourhood(claims, projectRoot) {
  const dir = path.join(projectRoot, "research", "evidencias", "externas");
  if (!fs.existsSync(dir)) return { claims, fontes: [] };
  const porClaim = new Map();
  const fontes = [];
  for (const arquivo of listMarkdownFiles(dir)) {
    if (arquivo.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(arquivo).metadata || {}; } catch { continue; }
    if (!String(meta.tipo_documento || "").startsWith("evidencia.fonte_")) continue;
    const vizinhas = Array.isArray(meta.entidades_vizinhas) ? meta.entidades_vizinhas : [];
    if (!vizinhas.length) continue;
    const fonte = {
      id: String(meta.id),
      titulo: meta.fonte_titulo ? String(meta.fonte_titulo) : String(meta.id),
      url: meta.fonte_url ? String(meta.fonte_url) : null,
      documento: path.relative(projectRoot, arquivo).split(path.sep).join("/"),
      entidades: vizinhas.map(String),
    };
    fontes.push(fonte);
    for (const entidade of fonte.entidades) {
      if (!porClaim.has(entidade)) porClaim.set(entidade, []);
      porClaim.get(entidade).push(fonte);
    }
  }
  if (!porClaim.size) return { claims, fontes };
  const marcados = claims.map((claim) => {
    const vizinhas = porClaim.get(claim.id);
    return vizinhas
      ? { ...claim, external_neighbours: vizinhas.map((f) => ({ id: f.id, titulo: f.titulo, url: f.url, documento: f.documento })) }
      : claim;
  });
  // Fonte que declara vizinhanca com entidade inexistente e defeito da fonte, nao do registro:
  // sinalizar e barato e o silencio custaria um link morto que ninguem revisita.
  const conhecidos = new Set(claims.map((c) => c.id));
  const orfas = [...porClaim.keys()].filter((id) => !conhecidos.has(id));
  return { claims: marcados, fontes, orfas };
}

function projectionSourceDigest(projectRoot, manifest, fixedPaths) {
  const migrated = manifest.records
    .filter((record) => record.fase === "migrada")
    .map((record) => record.destino.replace(/`/g, ""));
  const files = [...new Set([...fixedPaths, ...migrated])].sort();
  const hash = crypto.createHash("sha256");
  for (const relative of files) {
    const absolute = path.resolve(projectRoot, relative);
    hash.update(relative).update("\0").update(fs.readFileSync(absolute)).update("\0");
  }
  return hash.digest("hex");
}

function validateRetractionLedger(registryRetractions, content, source = "RETRACTIONS.md") {
  const ids = [];
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^(R-\d+)\s*\|/);
    if (match) ids.push(match[1]);
  }
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  const registryIds = registryRetractions.map((item) => item.id);
  const missing = registryIds.filter((id) => !ids.includes(id)), extra = ids.filter((id) => !registryIds.includes(id));
  if (duplicates.length || missing.length || extra.length) {
    const error = new Error(`${source} diverge do REGISTRY (duplicadas: ${[...new Set(duplicates)].join(", ") || "nenhuma"}; ausentes: ${missing.join(", ") || "nenhuma"}; extras: ${extra.join(", ") || "nenhuma"})`);
    error.code = "RETRACTION_LEDGER_DIVERGED";
    throw error;
  }
  return ids;
}

// ENUMERAR PELA UNIAO, e nao por um lado so.
//
// Ate 2026-08-31 esta projecao montava a lista inteira de `registry.claims` e so sobrepunha
// campos do dossie quando a fase era `migrada`. Como NENHUMA entidade jamais esteve em
// `migrada`, a superficie mais lida do projeto — `index.md`, `graph.json` e a API de
// `brain.js` — era 100% legado, e a camada `research/` nao aparecia nela nem como existencia.
//
// A TROCA CEGA SERIA PIOR, e e por isso que isto nao e uma troca de fonte. Medido no dia:
// o `REGISTRY` tem 80 claims e `research/evidencias/brain/` tem 70 dossies. Enumerar so de
// `research/` publicaria 70 e sumiria com 10 sem dizer nada — e projecao que encolhe sem se
// declarar e pior que projecao legada, porque parece completa.
//
// Entao a lista e a UNIAO, e cada claim carrega de onde veio. O que a projecao ganha nao e
// mudar de fonte: e passar a MEDIR a distancia entre as duas, que e o numero que diz quando a
// leitura do legado pode cair.
//
// O QUE ISTO NAO FAZ: nao mexe em autoridade. O conteudo de entidade em fase `preparada`
// continua vindo do legado. A norma NAO e `AGENTS.md` §2.4 (essa e "Todo numero cita sua
// fonte"): a regra esta em `AGENTS.md`, sob "## 4. Onde esta a norma" — a linha e MEDIDA por
// `linhaNormaAutoridade` a cada projecao, nao escrita a mao (Z-096) —, e a
// tabela por entidade e `research/migracao/propriedade.md`. `applyResearchOwnership` sobrepoe
// so em `migrada`. Enumerar e dizer QUEM esta na lista; autoridade e dizer DE ONDE vem o
// conteudo de quem esta nela. As duas se parecem e sao coisas diferentes.
// Z-096 (2026-10-08): a projecao escrevia `AGENTS.md`:254 como literal, e cada linha acrescentada
// acima da secao 4 tirava o endereco do lugar — segunda vez (a primeira foi 252 -> 254 em T-176).
// Agora a linha e medida pelo TEXTO da norma; se o texto sumir, devolve null e a projecao cita a
// secao sem numero em vez de publicar um endereco falso.
const NORMA_AUTORIDADE = /continua autoritativo enquanto a entidade estiver em/;
function linhaNormaAutoridade(projectRoot) {
  const arquivo = path.join(projectRoot, "AGENTS.md");
  if (!fs.existsSync(arquivo)) return null;
  const indice = fs.readFileSync(arquivo, "utf8").split("\n").findIndex((linha) => NORMA_AUTORIDADE.test(linha));
  return indice < 0 ? null : indice + 1;
}

function enumerarClaims(registry, projectRoot) {
  const dir = path.join(projectRoot, "research", "evidencias", "brain");
  const dossies = new Map();
  if (fs.existsSync(dir)) {
    for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entrada.isDirectory()) continue;
      const arquivo = path.join(dir, entrada.name, "evidencia.md");
      if (!fs.existsSync(arquivo)) continue;
      let meta = {};
      try { meta = parseMarkdownFile(arquivo).metadata || {}; } catch { /* validar.js reporta ilegivel */ }
      // `legado_id` quando existe, nome do diretorio como fallback. Divergencia entre os dois
      // e achado, e por isso ela e REGISTRADA em vez de resolvida em silencio.
      const id = String(meta.legado_id || entrada.name).trim();
      dossies.set(id, {
        id,
        diretorio: entrada.name,
        divergencia_de_id: meta.legado_id && String(meta.legado_id).trim() !== entrada.name ? entrada.name : null,
        rigor: meta.rigor || null,
        tipo_enunciado: meta.tipo_enunciado || null,
      });
    }
  }

  const noRegistry = new Map(registry.claims.map((c) => [c.id, c]));
  const soLegado = registry.claims.filter((c) => !dossies.has(c.id)).map((c) => c.id);
  const soResearch = [...dossies.keys()].filter((id) => !noRegistry.has(id));
  const divergenciasDeId = [...dossies.values()].filter((d) => d.divergencia_de_id).map((d) => `${d.diretorio} declara ${d.id}`);

  const claims = registry.claims.map((claim) => ({
    id: claim.id,
    text: claim.claim,
    status: STATUS_MAP[claim.status],
    frontier: claim.scope,
    date: claim.date,
    detail: claim.evidence,
    evidence: claim.evidence,
    retraction: claim.retraction,
    source: "obsidian",
    presente_em: dossies.has(claim.id) ? "ambos" : "so_legado",
  }));

  // Claim que existe como dossie e nao existe no `REGISTRY` entra na lista mesmo assim, e
  // entra DECLARADO. Hoje sao zero; o dia em que deixar de ser zero e achado — significa que a
  // camada nova ganhou entidade que o legado nunca teve, e ninguem enxergaria isso se a
  // enumeracao continuasse saindo so do legado.
  for (const id of soResearch) {
    const d = dossies.get(id);
    claims.push({
      id, text: null, status: null, frontier: null, date: null,
      detail: null, evidence: null, retraction: null,
      source: "research", presente_em: "so_research",
      rigor: d.rigor, statement_type: d.tipo_enunciado,
    });
  }

  return {
    claims,
    reconciliacao: {
      total: claims.length,
      no_registry: registry.claims.length,
      com_dossie: dossies.size,
      ambos: claims.filter((c) => c.presente_em === "ambos").length,
      so_legado: soLegado,
      so_research: soResearch,
      divergencias_de_id: divergenciasDeId,
    },
  };
}

function buildGraph(options = {}) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const registryPath = caminhoLegado(projectRoot, "brain", "REGISTRY.md");
  const statePath = caminhoLegado(projectRoot, "brain", ".research", "STATE.md");
  const retractionsPath = caminhoLegado(projectRoot, "brain", ".research", "RETRACTIONS.md");
  const registryRel = relativoLegado(projectRoot, "brain", "REGISTRY.md");
  const stateRel = relativoLegado(projectRoot, "brain", ".research", "STATE.md");
  const retractionsRel = relativoLegado(projectRoot, "brain", ".research", "RETRACTIONS.md");
  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md");
  const registry = parseRegistryFile(registryPath);
  if (fs.existsSync(retractionsPath)) validateRetractionLedger(registry.retractions, fs.readFileSync(retractionsPath, "utf8"), retractionsPath);
  const manifest = fs.existsSync(ownershipPath)
    ? validateOwnership(parseOwnershipFile(ownershipPath), projectRoot)
    : { records: [] };
  const fixedSources = [
    registryRel,
    stateRel,
    retractionsRel,
    "research/migracao/propriedade.md",
  ].filter((relative) => fs.existsSync(path.resolve(projectRoot, relative)));

  const enumeracao = enumerarClaims(registry, projectRoot);
  let claims = enumeracao.claims;
  claims = applyResearchOwnership(claims, manifest, projectRoot);
  claims = applyOpenObjections(claims, projectRoot);
  const contradicoes = applyRegistryContradictions(claims, registry.content);
  claims = contradicoes.claims;
  const vizinhanca = applyExternalNeighbourhood(claims, projectRoot);
  claims = vizinhanca.claims;
  const frontiers = parseFrontiers(registry.content, claims);
  const stateContent = fs.existsSync(statePath) ? fs.readFileSync(statePath, "utf8") : "";
  const retractions = registry.retractions.map((item) => {
    const linkedClaim = registry.claims.find((claim) => claim.retraction === item.id);
    return {
      id: item.id,
      claim: item.claim,
      reason: item.reason,
      date: item.date,
      evidence: item.evidence,
      claimId: linkedClaim?.id || null,
    };
  });
  return {
    meta: {
      title: "Segundo Cerebro — projecao dos arquivos do projeto",
      author: "Guilherme Farias Lima",
      source_digest: projectionSourceDigest(projectRoot, manifest, fixedSources),
      norma_autoridade_linha: linhaNormaAutoridade(projectRoot),
      stats: {
        objectives: parseObjectives(stateContent, claims).length,
        frontiers: frontiers.length,
        claims_confirmed: claims.filter((claim) => claim.status === "confirmed").length,
        claims_partial: claims.filter((claim) => claim.status === "partial").length,
        claims_retracted: claims.filter((claim) => claim.status === "retracted").length,
        claims_contested: claims.filter((claim) => claim.contested).length,
        claims_registry_contradiction: contradicoes.contradictions.length,
        claims_with_external_neighbours: claims.filter((claim) => claim.external_neighbours).length,
        retractions_total: retractions.length,
        // A distancia entre as duas camadas, publicada. Enquanto `so_legado` nao for vazio, a
        // leitura do `REGISTRY` nao pode cair — e o numero diz exatamente quanto falta.
        claims_so_legado: enumeracao.reconciliacao.so_legado.length,
        claims_so_research: enumeracao.reconciliacao.so_research.length,
        claims_em_ambos: enumeracao.reconciliacao.ambos,
        // A segunda metade do criterio de encerramento era prosa fixa ("nenhuma entidade
        // alcancou `migrada`"), e prosa fixa nao acompanha a promocao. Agora e contada.
        entidades_total: manifest.records.length,
        entidades_migradas: manifest.records.filter((record) => record.fase === "migrada").length,
      },
      projection: true,
      canonical_sources: [
        registryRel,
        stateRel,
        "research/migracao/propriedade.md",
        "research/evidencias/**",
      ],
    },
    reconciliacao: enumeracao.reconciliacao,
    objectives: parseObjectives(stateContent, claims),
    frontiers,
    claims,
    retractions,
    external_sources: vizinhanca.fontes,
    external_orphans: vizinhanca.orfas || [],
    connections: [],
    next_steps: [],
    completed: [],
    articles: [],
  };
}

// Nomeia QUAL das duas divergencias esta aberta. Dizer "falta dossie para N claim(s)" quando
// a divergencia e do outro lado descreveria o estado errado com o numero certo.
function descreveDivergencia(stats) {
  const partes = [];
  if (stats.claims_so_legado) partes.push(`falta dossie em \`research/\` para ${stats.claims_so_legado} claim(s)`);
  if (stats.claims_so_research) partes.push(`${stats.claims_so_research} claim(s) existem so em \`research/\`, sem linha no \`REGISTRY\``);
  return partes.join(" e ");
}

// A fase e contada do manifesto, nao afirmada em prosa: no dia da primeira promocao a linha
// acompanha sozinha.
function descreveMigracao(stats) {
  if (!stats.entidades_total) return "o manifesto de propriedade nao declara entidade alguma";
  if (!stats.entidades_migradas) return `nenhuma das ${stats.entidades_total} entidades do manifesto alcancou a fase \`migrada\``;
  if (stats.entidades_migradas === stats.entidades_total) return `as ${stats.entidades_total} entidades do manifesto estao em \`migrada\``;
  return `${stats.entidades_migradas} das ${stats.entidades_total} entidades do manifesto estao em \`migrada\``;
}

function descreveCondicaoMigracao(stats) {
  if (!stats.entidades_total) return "o manifesto declarar ao menos uma entidade";
  const restantes = stats.entidades_total - stats.entidades_migradas;
  if (restantes <= 0) return "todas as entidades permanecerem em `migrada`";
  if (restantes === stats.entidades_total) return `as ${stats.entidades_total} entidades do manifesto alcancarem a fase \`migrada\``;
  if (restantes === 1) return "a entidade restante alcancar a fase `migrada`";
  return `as ${restantes} entidades restantes alcancarem a fase \`migrada\``;
}

function renderIndex(graph) {
  return [
    "---",
    "id: PROJ-INDEX-PESQUISA",
    "tipo_documento: operacao.estado",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    "---",
    "",
    "# Projecao do estado de pesquisa",
    "",
    "> GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.",
    "",
    `- Claims: ${graph.claims.length}`,
    `- Confirmados: ${graph.meta.stats.claims_confirmed}`,
    `- Parciais: ${graph.meta.stats.claims_partial}`,
    `- Retratados: ${graph.meta.stats.claims_retracted}`,
    `- Retratacoes registradas: ${graph.retractions.length}`,
    `- **Contestados** (parecer critico bloqueante aberto): ${graph.meta.stats.claims_contested}`,
    `- **Contradicao no REGISTRY** (prosa diz retratado, tabela diz outra coisa): ${graph.meta.stats.claims_registry_contradiction}`,
    `- **Com vizinhanca externa registrada**: ${graph.meta.stats.claims_with_external_neighbours}`,
    "",
    "## Reconciliacao das duas camadas",
    "",
    "> A lista acima e a UNIAO de `research/evidencias/brain/` com a tabela do `REGISTRY`, e nao",
    "> uma nem outra. Ate 2026-08-31 ela saia so do legado; enumerar so de `research/` teria",
    "> publicado menos claims sem dizer quais faltavam, que e pior — projecao que encolhe sem se",
    "> declarar parece completa.",
    "",
    "> **Isto nao e autoridade.** Enquanto a fase for `preparada`, o CONTEUDO do claim continua",
    `> vindo do legado (\`AGENTS.md\`${graph.meta.norma_autoridade_linha ? `:${graph.meta.norma_autoridade_linha}` : ""}, sob "## 4. Onde esta a norma"; a tabela por entidade e`,
    "> `research/migracao/propriedade.md`). O que esta secao mede e quem esta na lista, nao de onde",
    "> vem o texto de quem esta nela.",
    "",
    `- nas duas camadas: **${graph.meta.stats.claims_em_ambos}**`,
    `- so no legado, ainda sem dossie em \`research/\`: **${graph.meta.stats.claims_so_legado}**${graph.reconciliacao.so_legado.length ? ` — ${graph.reconciliacao.so_legado.join(", ")}` : ""}`,
    `- so em \`research/\`, sem linha no \`REGISTRY\`: **${graph.meta.stats.claims_so_research}**${graph.reconciliacao.so_research.length ? ` — ${graph.reconciliacao.so_research.join(", ")}` : ""}`,
    ...(graph.reconciliacao.divergencias_de_id.length
      ? [`- **diretorio e \`legado_id\` divergem** em ${graph.reconciliacao.divergencias_de_id.length}: ${graph.reconciliacao.divergencias_de_id.join("; ")}`]
      : []),
    "",
    // O gatilho e a UNIAO das duas divergencias, nao `so_legado` sozinho. Ate 2026-09-01 esta
    // condicao lia so `claims_so_legado`: no regime `so_legado == 0` com `so_research > 0` a
    // projecao publicava "as duas camadas enumeram o mesmo conjunto" DUAS LINHAS abaixo da
    // linha que lista os claims que so existem em uma delas. O mecanismo escrito para tornar
    // esse dia visivel era exatamente o que mentia nele.
    ...(graph.meta.stats.claims_so_legado + graph.meta.stats.claims_so_research
      ? ["> **Quando a leitura do legado pode cair:** quando as duas listas acima ficarem vazias",
         "> E todas as entidades estiverem em fase `migrada`. As duas condicoes, nao uma. Hoje",
         `> ${descreveDivergencia(graph.meta.stats)}, e ${descreveMigracao(graph.meta.stats)}`,
         "> — a promocao tem comando proprio desde 2026-08-31 (`migrar.js promote`) e e ato do",
         "> revisor-integrador, nao desta projecao.", ""]
      : graph.meta.stats.entidades_migradas === graph.meta.stats.entidades_total
        ? ["> **As duas camadas enumeram o mesmo conjunto e todas as entidades estao em",
           "> `migrada`.** As duas condicoes fecharam: a leitura do `REGISTRY` e redundante para",
           "> enumerar e pode cair.", ""]
        : ["> **As duas camadas enumeram o mesmo conjunto.** Falta so a fase: a leitura do legado",
           `> pode cair quando ${descreveCondicaoMigracao(graph.meta.stats)}.`, ""]),
    ...(graph.meta.stats.claims_contested
      ? ["> Claim marcado `CONTESTADO` tem parecer bloqueante ABERTO contra ele. Isso nao muda",
         "> o estado epistemico — muda o que a barra de `AGENTS.md` §2.5 permite: a condicao 2",
         "> recusa promocao enquanto durar. Nao usar como premissa sem ler o parecer.", ""]
      : []),
    // A legenda diz primeiro o que o selo NAO significa. Selo de vizinhanca lido como
    // corroboracao e o erro que esta projecao existe para nao induzir — e ele ja foi cometido
    // uma vez, por leitura apressada de fonte externa.
    ...(graph.meta.stats.claims_with_external_neighbours
      ? ["> `VIZINHANCA EXTERNA` aponta trabalho publicado FORA deste projeto que incide sobre o",
         "> mesmo terreno do claim. **Nao e apoio e nao e contestacao**: nao altera enunciado,",
         "> estado epistemico nem rigor, e nao conta para condicao alguma da barra de `AGENTS.md`",
         "> §2.5. O selo diz apenas *isto existe, leia antes de trabalhar aqui*. A avaliacao de",
         "> impacto, quando houver, e documento proprio — para `EXT-ZETA23` e `AUD-ZETA23`, que",
         "> concluiu **sem impacto medido** sobre os 79 claims.", ""]
      : []),
    ...graph.frontiers.flatMap((frontier) => [
      `## ${frontier.id} — ${frontier.title}`,
      "",
      ...graph.claims.filter((claim) => claim.frontier === frontier.id).map((claim) => {
        const selo = [claim.contested ? `**[CONTESTADO: ${claim.contested_by.join(", ")}]**` : null, claim.registry_contradiction ? `**[REGISTRY SE CONTRADIZ: prosa diz retratado, tabela diz ${claim.registry_contradiction.tabela}]**` : null, claim.external_neighbours ? `**[VIZINHANCA EXTERNA: ${claim.external_neighbours.map((f) => f.id).join(", ")}]**` : null].filter(Boolean).join(" ");
        const sufixo = selo ? ` ${selo}` : "";
        return `- ${claim.id}: ${claim.text} (${claim.status})${sufixo}`;
      }),
      "",
    ]),
  ].join("\n");
}

function renderHtml(graph) {
  const rows = graph.claims.map((claim) => `<tr><td>${claim.id}</td><td>${claim.status}</td><td>${String(claim.text ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c])}</td><td>${claim.source}</td></tr>`).join("\n");
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Projecao da pesquisa</title><body><h1>Projecao da pesquisa</h1><p><strong>Gerado automaticamente; nao e fonte cientifica.</strong></p><table border="1"><thead><tr><th>ID</th><th>Estado</th><th>Enunciado</th><th>Fonte</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
}

function writeProjections(options = {}) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const output = path.join(projectRoot, "research", "projecoes");
  const graph = buildGraph({ projectRoot });
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, "graph.json"), `${JSON.stringify(graph, null, 2)}\n`, "utf8");
  fs.writeFileSync(path.join(output, "index.md"), `${renderIndex(graph)}\n`, "utf8");
  fs.writeFileSync(path.join(output, "index.html"), renderHtml(graph), "utf8");
  return graph;
}

if (require.main === module) {
  const graph = writeProjections();
  console.log(`[PROJECAO] PASSOU: ${graph.claims.length} claims, ${graph.retractions.length} retratacoes`);
  if (graph.external_orphans?.length) console.warn(`[PROJECAO] AVISO: vizinhanca declarada para entidade inexistente: ${graph.external_orphans.join(", ")} — defeito da fonte externa, nao do registro.`);
  if (graph.meta.stats.claims_with_external_neighbours) console.log(`[PROJECAO] ${graph.meta.stats.claims_with_external_neighbours} claim(s) com vizinhanca externa registrada — selo neutro, nao e apoio nem contestacao.`);
  if (graph.meta.stats.claims_registry_contradiction) console.warn(`[PROJECAO] AVISO: ${graph.meta.stats.claims_registry_contradiction} claim(s) com contradicao no REGISTRY — a projecao marca, nao resolve: resolver e revisao cientifica sobre o registro canonico.`);
}

module.exports = { buildGraph, renderHtml, renderIndex, validateRetractionLedger, writeProjections };

## research/ferramentas/projetar-espinha.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.projetar-espinha
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-08-11
"use strict";

// Projeta fronteiras e objetivos A PARTIR DA ESPINHA MIGRADA — nada e lido de
// `obsidian/`. E o ponto do exercicio: se a projecao gerada so daqui diverge do documento
// de navegacao legado, a divergencia e um ACHADO, nao um erro de conversao.
//
// A projecao nao classifica e nao promove: reexpoe o que os dossies ja transcrevem.
// Onde a espinha nao tem o dado, a projecao DIZ que nao tem, em vez de completar pelo
// legado — completar apagaria justamente o que se quer medir.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata");
const { parseOwnershipFile } = require("./propriedade");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const ESPINHA = path.join(PROJECT_ROOT, "research", "evidencias", "brain");
const SAIDA = path.join(PROJECT_ROOT, "research", "projecoes");
const FASES_NA_CAMADA = new Set(["preparada", "validada", "migrada"]);

function fasePorDestino() {
  const manifesto = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");
  const mapa = new Map();
  if (!fs.existsSync(manifesto)) return mapa;
  for (const record of parseOwnershipFile(manifesto).records) {
    if (!record.destino) continue;
    mapa.set(record.destino.replace(/`/g, "").split(path.sep).join("/").trim(), record.fase);
  }
  return mapa;
}

function lerEspinha() {
  const fases = fasePorDestino();
  const claims = [];
  const retratacoes = [];
  for (const entrada of fs.readdirSync(ESPINHA).sort()) {
    for (const [nome, destino] of [["evidencia.md", claims], ["retratacao.md", retratacoes]]) {
      const absoluto = path.join(ESPINHA, entrada, nome);
      if (!fs.existsSync(absoluto)) continue;
      const relativo = path.relative(PROJECT_ROOT, absoluto).split(path.sep).join("/");
      const fase = fases.get(relativo);
      if (!FASES_NA_CAMADA.has(fase)) continue;
      const { metadata, body } = parseMarkdownFile(absoluto);
      destino.push({ metadata: metadata || {}, body, relativo, fase });
    }
  }
  return { claims, retratacoes };
}

// O escopo vive no corpo do dossie, na secao `Estado legado` escrita por `prepare-claim`.
// Falha alto se faltar: um escopo silenciosamente ausente sairia da projecao sem deixar
// rastro, e uma fronteira que perde claim sem aviso e pior que uma projecao que nao roda.
function escopoDe(dossie) {
  const achado = dossie.body.match(/^-\s*Escopo:\s*(\S+)\s*$/m);
  if (!achado) throw new Error(`${dossie.relativo}: dossie sem 'Escopo' na secao Estado legado`);
  return achado[1];
}

function agrupar(claims, prefixo) {
  const grupos = new Map();
  for (const dossie of claims) {
    const escopo = escopoDe(dossie);
    if (!escopo.startsWith(prefixo)) continue;
    if (!grupos.has(escopo)) grupos.set(escopo, []);
    grupos.get(escopo).push({
      id: dossie.metadata.legado_id,
      statusLegado: dossie.metadata.legado_status || "—",
      epistemico: dossie.metadata.estado_epistemico || "—",
      rigor: dossie.metadata.rigor || "—",
      enunciado: dossie.metadata.tipo_enunciado || "—",
      fase: dossie.fase,
      caminho: dossie.relativo,
    });
  }
  for (const lista of grupos.values()) lista.sort((a, b) => a.id.localeCompare(b.id));
  return new Map([...grupos].sort((a, b) => a[0].localeCompare(b[0])));
}

function digest(dossies) {
  const hash = crypto.createHash("sha256");
  for (const dossie of [...dossies].sort((a, b) => a.relativo.localeCompare(b.relativo))) {
    hash.update(dossie.relativo).update("\0").update(fs.readFileSync(path.join(PROJECT_ROOT, dossie.relativo))).update("\0");
  }
  return hash.digest("hex");
}

function renderizar({ titulo, id, prefixo, grupos, total, fonteDigest, naoDerivavel }) {
  const linhas = [
    "---",
    `id: ${id}`,
    "tipo_documento: operacao.estado",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    "---",
    "",
    `# ${titulo}`,
    "",
    "> GERADO AUTOMATICAMENTE por `research/ferramentas/projetar-espinha.js`. Nao editar.",
    "> Projetado **somente** da espinha em `research/evidencias/brain/`; nada foi lido de",
    "> `legacy/`. Nao e fonte cientifica e nao classifica nada: reexpoe o que os dossies",
    "> ja transcrevem do legado.",
    "",
    `- escopos \`${prefixo}\` presentes na espinha: **${grupos.size}**`,
    `- claims projetados: **${total}**`,
    `- digest da fonte: \`${fonteDigest}\``,
    "",
  ];
  if (naoDerivavel) linhas.push(naoDerivavel, "");
  for (const [escopo, itens] of grupos) {
    linhas.push(`## ${escopo} — ${itens.length} claim(s)`, "");
    linhas.push("| claim | status legado | estado epistemico | rigor | tipo de enunciado | fase |");
    linhas.push("|---|---|---|---|---|---|");
    for (const item of itens) {
      linhas.push(`| \`${item.id}\` | ${item.statusLegado} | ${item.epistemico} | ${item.rigor} | ${item.enunciado} | ${item.fase} |`);
    }
    linhas.push("");
  }
  return linhas.join("\n");
}

function projetar() {
  const { claims, retratacoes } = lerEspinha();
  const fonteDigest = digest([...claims, ...retratacoes]);
  const fronteiras = agrupar(claims, "F-");
  const objetivos = agrupar(claims, "O-");

  const arquivos = [
    [path.join(SAIDA, "fronteiras.md"), renderizar({
      titulo: "Projecao de fronteiras — a partir da espinha migrada",
      id: "PROJ-FRONTEIRAS-ESPINHA", prefixo: "F-", grupos: fronteiras,
      total: [...fronteiras.values()].reduce((n, l) => n + l.length, 0), fonteDigest,
    })],
    [path.join(SAIDA, "objetivos.md"), renderizar({
      titulo: "Projecao de objetivos — a partir da espinha migrada",
      id: "PROJ-OBJETIVOS-ESPINHA", prefixo: "O-", grupos: objetivos,
      total: [...objetivos.values()].reduce((n, l) => n + l.length, 0), fonteDigest,
      // O dossie carrega um unico `Escopo`; a relacao objetivo->fronteira so existe no
      // documento legado. Declarar a lacuna e mais honesto que ir busca-la em `obsidian/`.
      naoDerivavel: "> **Nao derivavel da espinha:** a relacao objetivo -> fronteira. O dossie de claim\n"
        + "> carrega um unico `Escopo`, entao um objetivo so aparece aqui se algum claim apontar\n"
        + "> diretamente para ele. Objetivo sem claim direto nao e objetivo vazio — e objetivo\n"
        + "> cuja ligacao nao migrou.",
    })],
  ];
  fs.mkdirSync(SAIDA, { recursive: true });
  for (const [arquivo, conteudo] of arquivos) fs.writeFileSync(arquivo, conteudo, "utf8");
  return { claims: claims.length, retratacoes: retratacoes.length, fronteiras, objetivos, fonteDigest, arquivos: arquivos.map(([a]) => path.relative(PROJECT_ROOT, a).split(path.sep).join("/")) };
}

if (require.main === module) {
  try {
    const resultado = projetar();
    console.log(`espinha: ${resultado.claims} claims, ${resultado.retratacoes} retratacoes`);
    console.log(`fronteiras: ${resultado.fronteiras.size}  objetivos: ${resultado.objetivos.size}`);
    resultado.arquivos.forEach((a) => console.log(`gerado: ${a}`));
  } catch (error) { console.error(`[PROJECAO] ${error.message}`); process.exitCode = 1; }
}

module.exports = { escopoDe, lerEspinha, projetar };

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

## research/ferramentas/propriedade.js

// research-meta
// id: research.ferramentas.propriedade
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-23
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const PHASES = new Set([
  "legado",
  "preparada",
  "validada",
  "migrada",
]);

class OwnershipError extends Error {
  constructor(issues) {
    super(`Manifesto de propriedade invalido (${issues.length} erro(s)):\n${issues.join("\n")}`);
    this.name = "OwnershipError";
    this.issues = issues;
  }
}

function normalizeHeader(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_");
}

function splitTableRow(line) {
  const cells = [];
  let current = "";
  for (let index = 1; index < line.length - 1; index += 1) {
    const character = line[index];
    if (character === "|" && line[index - 1] !== "\\") {
      cells.push(current.trim().replace(/\\\|/g, "|"));
      current = "";
    } else {
      current += character;
    }
  }
  cells.push(current.trim().replace(/\\\|/g, "|"));
  return cells;
}

function parseOwnership(content, source = "research/migracao/propriedade.md") {
  const lines = content.split(/\r?\n/);
  let header = null;
  const records = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line.startsWith("|") || !line.endsWith("|")) continue;
    const cells = splitTableRow(line);
    if (!header && cells.some((cell) => normalizeHeader(cell) === "entidade")) {
      header = cells.map(normalizeHeader);
      continue;
    }
    if (!header || cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    if (cells.length !== header.length) continue;
    const record = Object.fromEntries(header.map((key, position) => [key, cells[position]]));
    if (record.entidade && !record.entidade.startsWith("<!--")) {
      record.line = index + 1;
      records.push(record);
    }
  }
  return { source, records };
}

function parseOwnershipFile(filePath) {
  return parseOwnership(fs.readFileSync(filePath, "utf8"), path.resolve(filePath));
}

function resolveInside(projectRoot, relativePath) {
  const root = path.resolve(projectRoot);
  const resolved = path.resolve(root, relativePath || ".");
  const relative = path.relative(root, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`caminho fora do projeto: ${relativePath}`);
  }
  return resolved;
}

function sha256File(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

// Em fase `legado` a entidade ainda pertence ao repositorio antigo e muda por rotina:
// o `Hash legado` registra QUANDO o snapshot foi tomado, nao um invariante vivo. A partir
// de `preparada` o snapshot governa a migracao e qualquer deriva e erro.
// Motivo concreto: `obsidian/brain/ROADMAP.md` e a unica escrita que o brain autoriza a
// um agente; com o hash tratado como invariante, cada escrita legitima derrubava o
// preflight de todos os papeis.
function validateOwnership(manifest, projectRoot, options = {}) {
  const warnings = Array.isArray(options.warnings) ? options.warnings : null;
  const issues = [];
  const seen = new Map();
  const researchOwned = new Set(["migrada"]);
  for (const record of manifest.records) {
    const prefix = `${manifest.source}:${record.line}`;
    if (seen.has(record.entidade)) {
      issues.push(`${prefix}: entidade ${record.entidade} duplicada (linha ${seen.get(record.entidade)})`);
      continue;
    }
    seen.set(record.entidade, record.line);
    if (!PHASES.has(record.fase)) issues.push(`${prefix}: fase desconhecida '${record.fase}'`);
    if (!new Set(["obsidian", "research"]).has(record.origem_atual)) {
      issues.push(`${prefix}: origem_atual deve ser obsidian ou research`);
    }
    const expectedOrigin = researchOwned.has(record.fase) ? "research" : "obsidian";
    if (PHASES.has(record.fase) && record.origem_atual !== expectedOrigin) {
      issues.push(`${prefix}: fase ${record.fase} exige origem_atual ${expectedOrigin}`);
    }
    if (record.destino) {
      let destination;
      try {
        destination = resolveInside(projectRoot, record.destino.replace(/`/g, ""));
      } catch (error) {
        issues.push(`${prefix}: ${error.message}`);
      }
      if (destination && record.fase !== "legado" && !fs.existsSync(destination)) {
        issues.push(`${prefix}: equivalente/destino nao existe: ${record.destino}`);
      }
    } else if (record.fase !== "legado") {
      issues.push(`${prefix}: destino obrigatorio para fase ${record.fase}`);
    }
    // T-186 (RES-T-136 secao 2.2): ate aqui so havia paridade — uma linha podia largar as
    // duas colunas juntas, em qualquer fase, e a proveniencia deixava de ser conferida sem
    // mudar norma nenhuma, so editando o ledger. Agora as duas sao obrigatorias em toda fase.
    // Quem um dia quiser trocar a conferencia (corpo da linhagem, objeto do git) troca AQUI
    // antes de largar a coluna, e nao depois.
    const faltando = ["origem_legada", "hash_legado"].filter((campo) => !record[campo]);
    if (faltando.length) {
      issues.push(`${prefix}: ${faltando.join(" e ")} ausente(s); origem_legada e hash_legado sao obrigatorios em toda fase (fase ${record.fase})`);
    }
    if (record.origem_legada && record.hash_legado) {
      try {
        const legacy = resolveInside(projectRoot, record.origem_legada.replace(/`/g, ""));
        if (!fs.existsSync(legacy)) issues.push(`${prefix}: origem legada nao existe`);
        else if (sha256File(legacy) !== record.hash_legado) {
          const message = `${prefix}: origem legada mudou depois do hash registrado`;
          if (record.fase !== "legado") issues.push(message);
          else if (warnings) warnings.push(`${message} (fase legado: esperado, snapshot desatualizado)`);
        }
      } catch (error) {
        issues.push(`${prefix}: ${error.message}`);
      }
    }
  }
  if (issues.length) throw new OwnershipError(issues);
  return manifest;
}

function ownershipByEntity(manifest) {
  return new Map(manifest.records.map((record) => [record.entidade, record]));
}

module.exports = {
  OwnershipError,
  PHASES,
  ownershipByEntity,
  parseOwnership,
  parseOwnershipFile,
  resolveInside,
  sha256File,
  validateOwnership,
};

// T-186: bloco exigido pelo portao da outbox (`require.main`). Nao muda nada para quem importa
// o modulo. Uso: node propriedade-corrigido.js <propriedade.md> <raiz do projeto>
if (require.main === module) {
  const [manifesto, raiz] = process.argv.slice(2);
  if (!manifesto || !raiz) { console.error("uso: <propriedade.md> <raiz do projeto>"); process.exit(2); }
  const warnings = [];
  try {
    const m = validateOwnership(parseOwnershipFile(manifesto), raiz, { warnings });
    console.log(JSON.stringify({ ok: true, linhas: m.records.length, warnings }, null, 2));
  } catch (error) {
    console.log(JSON.stringify({ ok: false, issues: error.issues || [error.message], warnings }, null, 2));
    process.exit(1);
  }
}

## brain.js

/**
 * Backend documental do Segundo Cérebro.
 *
 * O SQLite foi removido em 2026-08-04. As rotas que já liam arquivos continuam
 * disponíveis. O grafo é montado em memória a partir das fontes autorizadas;
 * projeções persistidas são apenas derivados descartáveis.
 */

const fs = require("fs");
const path = require("path");
const { buildGraph } = require("./research/ferramentas/projetar");
const { assertNoRetiredDatabaseArtifacts } = require("./research/ferramentas/artefatos-aposentados");
const { caminhoLegado, raizLegada } = require("./lib/legado");

// A raiz do legado e resolvida, nao escrita: o commit 425706c renomeou `obsidian/` para
// `legacy/` em 2026-08-18 e este arquivo nao foi atualizado junto, entao `BRAIN_DIR` apontou
// para diretorio inexistente por tres dias — o backend lia o grafo de lugar nenhum. Medido e
// registrado em `OP-317`.
//
// `BRAIN_DIR` sobrevive de proposito a liberacao de `OP-414`. O comentario que estava aqui
// dizia que, com a pasta ausente, `scanMarkdown` guarda com `existsSync` e o backend devolve
// LISTA VAZIA. **Isso era falso**, e uma revisao adversarial de 2026-08-26 mediu o quanto:
//
//   `caminhoLegado` cai para `fontes-legadas/brain`, que EXISTE — logo o `existsSync` de
//   `scanMarkdown` nunca dispara. A arvore tem 338 `.md` contra 535 de `legacy/brain`, e as
//   rotas respondem **200 com lista parcial**:
//
//     /api/brain/claims/C-001/doc   11 docs -> 9
//     /api/brain/claims/C-046/doc    8 docs -> 6
//     /api/brain/system-docs/README.md         200 -> 404
//     /api/brain/find-doc?name=INDEX.md        200 -> 404
//
//   Somem, entre outros, `descobertas/TIMELINE.md`, `fronteiras/F-01_*`, `fronteiras/F-05_*`
//   e `analise_claims_fronteiras.md`. Lista parcial servida como 200 e pior que lista vazia:
//   quem consome nao tem como saber que falta algo.
//
// A queda continua existindo — tira-la faria a rota do REGISTRY morrer, e ela e a unica com
// teste. O que muda e que a degradacao passa a FALAR: `avisarAcervoParcial()` diz, uma vez,
// qual raiz respondeu e quantos documentos ela tem. Quando `legacy/` for excluida, esta
// constante e as rotas `/api/brain/*` sao a ultima coisa a sair daqui.
const BRAIN_DIR = caminhoLegado(__dirname, "brain");
const ACERVO_PARCIAL = raizLegada(__dirname) === "fontes-legadas";
let avisouAcervoParcial = false;

// Uma vez por processo, e em `stderr`: o objetivo e que quem rodar o servidor veja, nao que
// cada requisicao pague o preco.
function avisarAcervoParcial() {
  if (!ACERVO_PARCIAL || avisouAcervoParcial) return;
  avisouAcervoParcial = true;
  console.error(
    "[BRAIN] ACERVO PARCIAL: `legacy/brain/` nao existe e as rotas /api/brain/* estao lendo\n"
    + "        `fontes-legadas/brain/`, que guarda so as origens DECLARADAS no manifesto de\n"
    + "        propriedade. As respostas sao 200 com lista INCOMPLETA, nao lista vazia.\n"
    + "        Documento ausente aqui nao significa documento inexistente — significa nao\n"
    + "        declarado. Ver OP-414."
  );
}
const MIGRATION_TASK = "research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md";
const RESEARCH_ROOT = path.join(__dirname, "research");

// Estas quatro fontes eram anunciadas pelo caminho legado (`legacy/brain/...`). Em 2026-08-25,
// na liberacao das dependencias de `legacy/` (`OP-414`), foram transcritas VERBATIM para
// `research/linhagens/src/`, com o digest da origem no cabecalho de cada uma, conferido byte a
// byte contra o manifesto. A lista passa a apontar para a copia preservada, porque e ela que
// sobrevive a exclusao da pasta: anunciar ao cliente um caminho que vai deixar de existir seria
// entregar uma referencia morta.
const AUTHORITATIVE_FILES = [
  "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
  "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
  "research/linhagens/src/SRC-BRAIN-STATE.md",
  "research/linhagens/src/SRC-BRAIN-RETRACTIONS.md",
  "research/migracao/propriedade.md",
  "research/evidencias/**",
];

assertNoRetiredDatabaseArtifacts(__dirname);

let sseClients = [];

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function broadcast(event, data) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  sseClients = sseClients.filter((res) => {
    try {
      res.write(msg);
      return true;
    } catch {
      return false;
    }
  });
}

function scanMarkdown(dir, predicate, baseDir = BRAIN_DIR) {
  const docs = [];
  if (!fs.existsSync(dir)) return docs;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith(".") && entry.name !== "node_modules") {
      docs.push(...scanMarkdown(full, predicate, baseDir));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      const content = fs.readFileSync(full, "utf8");
      if (predicate(entry.name, content)) {
        docs.push({
          path: full.replace(baseDir, "").replace(/\\/g, "/"),
          content,
        });
      }
    }
  }
  return docs;
}

function readProposals() {
  const proposalsDir = path.join(BRAIN_DIR, "propostas");
  if (!fs.existsSync(proposalsDir)) return [];
  const proposals = [];
  for (const entry of fs.readdirSync(proposalsDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
    const proposalPath = path.join(proposalsDir, entry.name, "PROPOSTA.md");
    if (!fs.existsSync(proposalPath)) continue;
    const content = fs.readFileSync(proposalPath, "utf8");
    const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() || entry.name;
    const status = content.match(/^\*\*Status:\*\*\s*(.+)$/mi)?.[1]?.trim() || "nao informado";
    const declaredType = content.match(/^\*\*Tipo:\*\*\s*(.+)$/mi)?.[1]?.trim() || "proposta";
    proposals.push({
      dir: entry.name,
      path: `propostas/${entry.name}/PROPOSTA.md`,
      type: /retrata/i.test(`${title} ${declaredType}`) ? "retraction" : "proposal",
      text: title,
      detail: status,
      status,
      source: "obsidian-markdown",
    });
  }
  return proposals.sort((left, right) => left.dir.localeCompare(right.dir));
}

function api(req, res, url) {
  avisarAcervoParcial();
  const route = url.pathname;

  if (route.startsWith("/api/brain/") && ["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    sendJson(res, 410, {
      error: "DATABASE_WRITE_API_REMOVED",
      message: "Alterações no brain exigem o fluxo de proposta e edição aprovada dos arquivos canônicos.",
      migration_task: MIGRATION_TASK,
    });
    return true;
  }

  if (route === "/api/brain/status" && req.method === "GET") {
    sendJson(res, 200, {
      storage: "project-files",
      database: "removed",
      database_guard: "startup-and-preflight",
      graph: "file-projection",
      migration: "controlled-coexistence",
      research_root: "research",
      ownership_manifest: "research/migracao/propriedade.md",
      authoritative_files: AUTHORITATIVE_FILES,
    });
    return true;
  }

  if (route === "/api/brain/events") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
    });
    res.write(`data: ${JSON.stringify({ type: "connected", storage: "project-files" })}\n\n`);
    sseClients.push(res);
    req.on("close", () => {
      sseClients = sseClients.filter((client) => client !== res);
    });
    return true;
  }

  if (route === "/api/brain/graph" && req.method === "GET") {
    try {
      sendJson(res, 200, buildGraph({ projectRoot: __dirname }));
    } catch (error) {
      sendJson(res, 500, {
        error: "BRAIN_FILE_PROJECTION_FAILED",
        message: error.message,
        authoritative_files: AUTHORITATIVE_FILES,
      });
    }
    return true;
  }

  const claimDocMatch = route.match(/^\/api\/brain\/claims\/(C-\d+)\/doc$/);
  if (claimDocMatch && req.method === "GET") {
    const id = claimDocMatch[1];
    const docs = scanMarkdown(
      BRAIN_DIR,
      (name, content) => !["REGISTRY.md", "CLAIMS.md"].includes(name) && content.includes(id),
    );
    docs.push(
      ...scanMarkdown(
        path.join(RESEARCH_ROOT, "evidencias"),
        (_name, content) => content.includes(id),
        __dirname,
      ),
    );
    const indexes = new Set(["timeline.md", "state.md", "roadmap.md", "readme.md"]);
    docs.sort((a, b) => {
      const nameA = a.path.split("/").pop().toLowerCase();
      const nameB = b.path.split("/").pop().toLowerCase();
      if (indexes.has(nameA) !== indexes.has(nameB)) return indexes.has(nameA) ? 1 : -1;
      const header = new RegExp(`^#+.*(?:^|[^0-9])${id}(?![0-9])`, "m");
      return Number(header.test(b.content)) - Number(header.test(a.content));
    });
    sendJson(res, 200, docs);
    return true;
  }

  if (route === "/api/brain/proposals" && req.method === "GET") {
    sendJson(res, 200, readProposals());
    return true;
  }

  const systemDocMatch = route.match(/^\/api\/brain\/system-docs\/([^/]+)$/);
  if (systemDocMatch && req.method === "GET") {
    const safeName = path.basename(systemDocMatch[1]);
    const file = path.join(BRAIN_DIR, safeName);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      sendJson(res, 404, { error: "File not found" });
      return true;
    }
    sendJson(res, 200, { path: safeName, content: fs.readFileSync(file, "utf8") });
    return true;
  }

  if (route === "/api/brain/find-doc" && req.method === "GET") {
    const name = path.basename(url.searchParams.get("name") || "");
    const docs = scanMarkdown(BRAIN_DIR, (entryName) => entryName === name);
    docs.push(...scanMarkdown(RESEARCH_ROOT, (entryName) => entryName === name, __dirname));
    if (docs.length === 0) sendJson(res, 404, { error: "Not found" });
    else sendJson(res, 200, docs[0]);
    return true;
  }

  return false;
}

module.exports = { api, broadcast };

## lib/registry-parser.js

const fs = require("fs");
const path = require("path");

const STATUS_CELLS = [
  {
    test: (value) => value === "✅",
    marker: "✅",
    status: "CONFIRMED",
  },
  {
    test: (value) => /^⚠\uFE0F?$/.test(value),
    marker: "⚠️",
    status: "PARTIAL",
  },
  {
    test: (value) => value === "🟡",
    marker: "🟡",
    status: "PARTIAL",
  },
  {
    test: (value) => /^❌\s+R-\d+$/.test(value),
    marker: "❌",
    status: "RETRACTED",
  },
];

const DATE_CELL = /^(?:\d{1,2}\s*\/\s*)?(?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)(?:\s*\([^)]*\))?$/i;

class RegistryValidationError extends Error {
  constructor(source, issues) {
    const summary = issues
      .map((issue) => `${source}:${issue.line}: ${issue.message}`)
      .join("\n");
    super(`REGISTRY invalido (${issues.length} erro(s)):\n${summary}`);
    this.name = "RegistryValidationError";
    this.source = source;
    this.issues = issues;
  }
}

function unescapedPipePositions(line) {
  const positions = [];
  for (let index = 0; index < line.length; index += 1) {
    if (line[index] !== "|") continue;

    let backslashes = 0;
    for (let previous = index - 1; previous >= 0 && line[previous] === "\\"; previous -= 1) {
      backslashes += 1;
    }
    if (backslashes % 2 === 0) positions.push(index);
  }
  return positions;
}

function cellBetween(line, positions, index) {
  return line.slice(positions[index] + 1, positions[index + 1]).trim();
}

function validateTableEnvelope(line, lineNumber, issues) {
  const positions = unescapedPipePositions(line);
  if (positions.length < 2 || positions[0] !== 0 || positions.at(-1) !== line.length - 1) {
    issues.push({
      line: lineNumber,
      message: "linha de tabela deve comecar e terminar com '|' nao escapado",
    });
    return null;
  }
  return positions;
}

function parseClaimRow(line, lineNumber, scope, issues) {
  const positions = validateTableEnvelope(line, lineNumber, issues);
  if (!positions) return null;

  const id = cellBetween(line, positions, 0);
  if (!/^C-\d+$/.test(id)) {
    issues.push({ line: lineNumber, message: `ID de claim invalido: '${id}'` });
    return null;
  }
  if (!scope) {
    issues.push({
      line: lineNumber,
      message: `${id} nao esta sob cabecalho '### Fronteira F-NN' ou '### Objetivo O-NN'`,
    });
  }

  const candidates = [];
  for (let index = 1; index < positions.length - 1; index += 1) {
    const value = cellBetween(line, positions, index);
    const definition = STATUS_CELLS.find((candidate) => candidate.test(value));
    if (definition) candidates.push({ index, value, definition });
  }

  if (candidates.length !== 1) {
    issues.push({
      line: lineNumber,
      message:
        candidates.length === 0
          ? `${id} sem status reconhecido (aceitos: ✅, ⚠️, 🟡, ❌ R-NN)`
          : `${id} tem ${candidates.length} celulas que parecem status; linha ambigua`,
    });
    return null;
  }

  const statusCell = candidates[0];
  const statusEnd = statusCell.index + 1;
  const dateStart = positions.length - 2;
  if (statusCell.index <= 1 || statusEnd >= dateStart) {
    issues.push({
      line: lineNumber,
      message: `${id} deve ter texto antes do status e evidencia/data depois dele`,
    });
    return null;
  }

  const claim = line.slice(positions[1] + 1, positions[statusCell.index]).trim();
  const evidence = line.slice(positions[statusEnd] + 1, positions[dateStart]).trim();
  const date = cellBetween(line, positions, dateStart);

  if (!claim) issues.push({ line: lineNumber, message: `${id} tem texto vazio` });
  if (!evidence) issues.push({ line: lineNumber, message: `${id} tem evidencia vazia` });
  if (!date) issues.push({ line: lineNumber, message: `${id} tem data vazia` });

  const retraction =
    statusCell.definition.status === "RETRACTED"
      ? statusCell.value.match(/R-\d+/)?.[0] || null
      : null;

  return {
    id,
    claim,
    status: statusCell.definition.status,
    statusMarker: statusCell.definition.marker,
    statusRaw: statusCell.value,
    retraction,
    evidence,
    date,
    scope,
    line: lineNumber,
  };
}

function parseRetractionRow(line, lineNumber, issues) {
  const positions = validateTableEnvelope(line, lineNumber, issues);
  if (!positions) return null;

  const id = cellBetween(line, positions, 0);
  if (!/^R-\d+$/.test(id)) {
    issues.push({ line: lineNumber, message: `ID de retratacao invalido: '${id}'` });
    return null;
  }

  const dateCandidates = [];
  for (let index = 1; index < positions.length - 1; index += 1) {
    const value = cellBetween(line, positions, index);
    if (DATE_CELL.test(value)) dateCandidates.push(index);
  }
  if (dateCandidates.length !== 1) {
    issues.push({
      line: lineNumber,
      message:
        dateCandidates.length === 0
          ? `${id} sem celula de data reconhecivel`
          : `${id} tem ${dateCandidates.length} celulas que parecem data; linha ambigua`,
    });
    return null;
  }

  const dateIndex = dateCandidates[0];
  const evidenceStart = positions.length - 2;
  if (dateIndex <= 1 || dateIndex + 1 >= evidenceStart) {
    issues.push({
      line: lineNumber,
      message: `${id} deve ter claim original, data, motivo e evidencia`,
    });
    return null;
  }

  const claim = line.slice(positions[1] + 1, positions[dateIndex]).trim();
  const date = cellBetween(line, positions, dateIndex);
  const reason = line.slice(positions[dateIndex + 1] + 1, positions[evidenceStart]).trim();
  const evidence = cellBetween(line, positions, evidenceStart);

  if (!claim) issues.push({ line: lineNumber, message: `${id} tem claim original vazio` });
  if (!reason) issues.push({ line: lineNumber, message: `${id} tem motivo vazio` });
  if (!evidence) issues.push({ line: lineNumber, message: `${id} tem evidencia vazia` });

  return { id, claim, date, reason, evidence, line: lineNumber };
}

function parseRegistry(content, options = {}) {
  const source = options.source || "REGISTRY.md";
  const issues = [];
  const claims = [];
  const retractions = [];
  const claimIds = new Map();
  const retractionIds = new Map();
  let scope = null;

  const lines = content.replace(/^\uFEFF/, "").split(/\r?\n/);
  lines.forEach((line, offset) => {
    const lineNumber = offset + 1;
    const scopeMatch = line.match(/^###\s+(?:Fronteira|Objetivo)\s+([FO]-\d+)\b/);
    if (scopeMatch) {
      scope = scopeMatch[1];
      return;
    }

    if (/^\|\s*C-/i.test(line)) {
      const claim = parseClaimRow(line, lineNumber, scope, issues);
      if (!claim) return;
      if (claimIds.has(claim.id)) {
        issues.push({
          line: lineNumber,
          message: `${claim.id} duplicado (primeira ocorrencia na linha ${claimIds.get(claim.id)})`,
        });
        return;
      }
      claimIds.set(claim.id, lineNumber);
      claims.push(claim);
      return;
    }

    if (/^\|\s*R-/i.test(line)) {
      const retraction = parseRetractionRow(line, lineNumber, issues);
      if (!retraction) return;
      if (retractionIds.has(retraction.id)) {
        issues.push({
          line: lineNumber,
          message: `${retraction.id} duplicado (primeira ocorrencia na linha ${retractionIds.get(retraction.id)})`,
        });
        return;
      }
      retractionIds.set(retraction.id, lineNumber);
      retractions.push(retraction);
    }
  });

  const retractionsById = new Map(retractions.map((item) => [item.id, item]));
  for (const claim of claims) {
    if (claim.status === "RETRACTED" && !retractionsById.has(claim.retraction)) {
      issues.push({
        line: claim.line,
        message: `${claim.id} referencia ${claim.retraction}, ausente na tabela de retratacoes`,
      });
    }
  }

  if (claims.length === 0) issues.push({ line: 1, message: "nenhum claim C-NNN encontrado" });
  if (issues.length > 0) throw new RegistryValidationError(source, issues);

  const claimsById = new Map(claims.map((item) => [item.id, item]));
  const counts = {
    claims: claims.length,
    retractions: retractions.length,
    confirmed: claims.filter((item) => item.status === "CONFIRMED").length,
    partial: claims.filter((item) => item.status === "PARTIAL").length,
    retracted: claims.filter((item) => item.status === "RETRACTED").length,
    byMarker: Object.fromEntries(
      ["✅", "⚠️", "🟡", "❌"].map((marker) => [
        marker,
        claims.filter((item) => item.statusMarker === marker).length,
      ])
    ),
  };

  return {
    source,
    content,
    claims,
    claimsById,
    retractions,
    retractionsById,
    counts,
  };
}

function parseRegistryFile(filePath) {
  const resolved = path.resolve(filePath);
  return parseRegistry(fs.readFileSync(resolved, "utf8"), { source: resolved });
}

module.exports = {
  RegistryValidationError,
  parseRegistry,
  parseRegistryFile,
};

## lib/legado.js

#!/usr/bin/env node
// research-meta
// id: research.lib.legado
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-21
// atualizado_em: 2026-08-28
"use strict";

// Onde mora o legado, hoje.
//
// O commit 425706c renomeou `obsidian/` para `legacy/` em 2026-08-18 — 3695 arquivos, rename
// puro. `montar-contexto.js` foi atualizado no mesmo commit; `migrar.js`, `projetar.js` e
// `auditar-escala.js` nao foram, e as tres passaram a abortar com `ENOENT` na primeira
// leitura. Medido em 2026-08-21 (`OP-317`): `research/projecoes/index.md` estava congelado
// desde 15/ago declarando "Contestados: 3" enquanto os tres pareceres tinham sido resolvidos,
// e `migrar.js prepare-claim` nao conseguia preparar entidade nenhuma.
//
// A licao do conserto anterior e por que este arquivo existe: quem escreveu `"obsidian"` tres
// vezes em tres arquivos pagou o rename tres vezes, e uma dessas vezes ninguem pagou. O nome
// da raiz passa a ser resolvido num lugar so.
//
// Mora em `lib/` e nao em `research/ferramentas/` porque as duas camadas precisam dele: a
// varredura de 21/ago mostrou `brain.js` e `server.js` lendo do caminho antigo, e ferramenta
// de pesquisa nao e dependencia legitima da aplicacao. `lib/registry-parser.js` ja e
// compartilhado assim, e as ferramentas de `research/` o alcancam por `../../lib/`.
//
// Os DOIS prefixos continuam validos, e nao por nostalgia: bundles congelados guardam copias
// sob o caminho antigo, e registro historico datado nao se reescreve (`AGENTS.md` §2.4). A
// ordem da lista e a ordem de preferencia — `legacy/` primeiro porque e onde o legado esta.
//
// O que este modulo NAO faz: nao normaliza o rotulo `origem_atual: obsidian` de
// `propriedade.md`, nem o `source: "obsidian"` das projecoes. Esses dois sao VALOR DE ENUM
// com o sentido "o lado legado", nao caminho, e trocar por `legacy` mudaria o vocabulario do
// ledger sem que nenhuma leitura pedisse. `montar-contexto.js` faz a mesma distincao desde o
// dia do rename.

const fs = require("node:fs");
const path = require("node:path");

// `fontes-legadas/` entra por ULTIMO, e a posicao e o ponto. Ela guarda copias byte a byte das
// 547 origens que `research/migracao/propriedade.md` declara, criadas na liberacao de `OP-414`
// e espelhando a mesma estrutura de caminho (`legacy/brain/X` virou `fontes-legadas/brain/X`).
//
// Enquanto `legacy/` existir, nada muda: ela vence a busca e todo consumidor le exatamente o
// que lia antes. Quando ela sair, os caminhos declarados continuam resolvendo, agora contra a
// copia preservada — mesmos bytes, mesmo sha256, mesma conferencia.
//
// A ordem importa e nao pode ser invertida: `fontes-legadas/` contem apenas as origens
// DECLARADAS no manifesto, nao a arvore legada inteira. Promove-la enquanto `legacy/` existe
// encolheria silenciosamente o que varreduras recursivas enxergam.
const RAIZES = ["legacy", "obsidian", "fontes-legadas"];

// A raiz que existe em disco. Sem nenhuma delas, devolve a preferida: quem chamar vai falhar
// ao ler, e falhar apontando para `legacy/` diz a verdade sobre o que se esperava encontrar.
function raizLegada(projectRoot) {
  return RAIZES.find((raiz) => fs.existsSync(path.join(projectRoot, raiz))) || RAIZES[0];
}

// Caminho absoluto dentro do legado: caminhoLegado(root, "brain", "REGISTRY.md").
function caminhoLegado(projectRoot, ...partes) {
  return path.join(projectRoot, raizLegada(projectRoot), ...partes);
}

// A raiz DURAVEL de um arquivo especifico: a que vai continuar existindo depois de `legacy/`
// ser excluida. Preferencia por `fontes-legadas/` **quando aquele arquivo esta la** — e nao
// pela raiz em geral, porque a copia guarda so as origens DECLARADAS no manifesto. Caminho que
// nao tem copia continua apontando para a raiz viva, que e a verdade sobre onde ele mora.
//
// Existe por causa de uma armadilha de sequenciamento que uma revisao adversarial mediu em
// 2026-08-26: `relativoLegado` devolvia `legacy/brain/REGISTRY.md` enquanto a pasta existisse,
// e `migrar.js` grava esse valor em `origem_legada` no manifesto. Qualquer
// `migrar.js prepare-claim` rodado ANTES da exclusao plantava uma linha que `propriedade.js`
// reprovaria no dia seguinte com `origem legada nao existe` — derrubando o preflight inteiro.
// As 630 linhas ja existentes apontam 100% para `fontes-legadas/`; a armadilha era so para as
// linhas novas.
function raizDuravel(projectRoot, ...partes) {
  const preservada = "fontes-legadas";
  if (partes.length && fs.existsSync(path.join(projectRoot, preservada, ...partes))) return preservada;
  return raizLegada(projectRoot);
}

// O mesmo, em forma relativa com barras normais — que e como o ledger e os dossies gravam.
// Grava a raiz DURAVEL de proposito: valor persistido tem de sobreviver a exclusao de
// `legacy/`. Quem quer saber onde o arquivo esta AGORA usa `caminhoLegado`, que continua
// resolvendo pela raiz viva.
function relativoLegado(projectRoot, ...partes) {
  return [raizDuravel(projectRoot, ...partes), ...partes].join("/");
}

module.exports = { RAIZES, caminhoLegado, raizDuravel, raizLegada, relativoLegado };

## test/brain-file-backend.test.js

"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { EventEmitter } = require("node:events");
const test = require("node:test");

const { api } = require("../brain.js");
const { parseRegistryFile } = require("../lib/registry-parser.js");
const { caminhoLegado } = require("../lib/legado.js");

function callApi(method, pathname) {
  const req = new EventEmitter();
  req.method = method;
  req.url = pathname;
  req.headers = { host: "localhost" };
  const response = { status: null, headers: null, body: "" };
  const res = {
    writeHead(status, headers) {
      response.status = status;
      response.headers = headers;
    },
    write(chunk) {
      response.body += chunk;
    },
    end(chunk = "") {
      response.body += chunk;
    },
  };
  const handled = api(req, res, new URL(pathname, "http://localhost"));
  return { handled, response };
}

test("backend inicia sem qualquer artefato brain.db", () => {
  const dataDir = caminhoLegado(path.resolve(__dirname, ".."), "data");
  // O diretorio NAO existir e a forma mais forte da garantia, nao um caso de erro: zero
  // artefato e zero lugar onde pode haver um. `legacy/data/brain.db*` e gitignorado, entao
  // o diretorio so existia na maquina onde o banco tinha rodado; num clone limpo ele nunca
  // aparece, e o teste quebrava com ENOENT ao tentar ler o que nao ha.
  //
  // Isto deixava `npm test` vermelho enquanto `npm run research:preflight` passava — e a
  // sessao inteira de 12/ago reportou "37/37" rodando so os dois arquivos de research/testes,
  // sem tocar o portao completo.
  const artifacts = fs.existsSync(dataDir)
    ? fs.readdirSync(dataDir).filter((name) => /^brain\.db(?:[.-].*)?$/i.test(name))
    : [];
  assert.deepEqual(artifacts, []);
});

test("status declara arquivos como armazenamento e projecao do grafo", () => {
  const { handled, response } = callApi("GET", "/api/brain/status");
  assert.equal(handled, true);
  assert.equal(response.status, 200);
  const body = JSON.parse(response.body);
  assert.equal(body.storage, "project-files");
  assert.equal(body.database, "removed");
  assert.equal(body.database_guard, "startup-and-preflight");
  assert.equal(body.graph, "file-projection");
  assert.equal(body.ownership_manifest, "research/migracao/propriedade.md");
});

test("grafo e projetado do REGISTRY sem banco ou arquivo estatico", () => {
  const { response } = callApi("GET", "/api/brain/graph");
  assert.equal(response.status, 200);
  const body = JSON.parse(response.body);
  const registry = parseRegistryFile(caminhoLegado(path.resolve(__dirname, ".."), "brain", "REGISTRY.md"));
  assert.equal(body.meta.projection, true);
  // OP-1011: a contagem sozinha nao distingue um claim nativo (dossie sem `legado_id`, que a
  // projecao marca `so_research`) de um legado que sumiu. Entao: (a) todo claim do REGISTRY esta
  // no grafo, uma vez cada; (b) todo claim a mais e nativo — `so_research` e dossie em
  // `research/evidencias/brain/` sem `legado_id`.
  const ids = body.claims.map((claim) => claim.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const claim of registry.claims) assert(ids.includes(claim.id), `claim legado ${claim.id} ausente do grafo`);
  const noRegistry = new Set(registry.claims.map((claim) => claim.id));
  for (const extra of body.claims.filter((claim) => !noRegistry.has(claim.id))) {
    assert.equal(extra.presente_em, "so_research", `${extra.id} esta no grafo, nao esta no REGISTRY e nao e nativo`);
    assert.equal(extra.source, "research", extra.id);
    const dossie = path.resolve(__dirname, "..", "research", "evidencias", "brain", extra.id, "evidencia.md");
    assert(fs.existsSync(dossie), `${extra.id}: sem dossie em research/evidencias/brain`);
    assert.doesNotMatch(fs.readFileSync(dossie, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)[1], /^legado_id:/m, `${extra.id}: dossie com legado_id nao e nativo`);
  }
  assert.equal(body.retractions.length, registry.retractions.length);
  assert.equal(body.meta.stats.claims_confirmed, registry.claims.filter((claim) => claim.status === "CONFIRMED").length);
  assert.equal(body.claims.find((claim) => claim.id === "C-046").status, "retracted");
});

test("toda API mutavel do brain permanece removida", () => {
  for (const method of ["POST", "PUT", "PATCH", "DELETE"]) {
    for (const route of ["/api/brain/claims", "/api/brain/retractions", "/api/brain/events"]) {
      const { response } = callApi(method, route);
      assert.equal(response.status, 410, `${method} ${route}`);
      assert.equal(JSON.parse(response.body).error, "DATABASE_WRITE_API_REMOVED");
    }
  }
});

test("guard mutavel precede inclusive a rota SSE", () => {
  const { response } = callApi("POST", "/api/brain/events");
  assert.equal(response.status, 410);
  assert.equal(JSON.parse(response.body).error, "DATABASE_WRITE_API_REMOVED");
});

test("propostas sao projetadas de PROPOSTA.md, sem proposal.json", () => {
  const { response } = callApi("GET", "/api/brain/proposals");
  assert.equal(response.status, 200);
  const proposals = JSON.parse(response.body);
  assert(proposals.length >= 3);
  assert(proposals.every((proposal) => proposal.source === "obsidian-markdown"));
  assert(proposals.some((proposal) => proposal.dir.startsWith("P-018_")));
});

test("rotas documentais continuam lendo arquivos do projeto", () => {
  const { response } = callApi("GET", "/api/brain/system-docs/REGISTRY.md");
  assert.equal(response.status, 200);
  const body = JSON.parse(response.body);
  assert.equal(body.path, "REGISTRY.md");
  assert.match(body.content, /C-046/);
});

// O segundo dos dois testes destes arquivos que nao sobrevive a exclusao de `legacy/`.
// O alvo aqui e `legacy/index.html`, o visualizador autocontido do vault legado — NAO o
// frontend vivo, que e `public/index.html` (ver `server.js`, onde as rotas `/brain` foram
// retiradas). O visualizador nunca integrou o app: mostrava o vault ao lado dele. Some com a
// pasta, e o teste da garantia dele some junto, o que esta certo.
//
// `skip` com motivo, e nao remocao: enquanto o legado existir a garantia continua sendo
// exercitada, e quem rodar sem ele le por que o teste nao rodou.
const FRONTEND_LEGADO = caminhoLegado(path.resolve(__dirname, ".."), "index.html");
test("frontend nao contem escrita nem segunda fonte estatica do grafo", {
  skip: fs.existsSync(FRONTEND_LEGADO) ? false : "legacy/index.html e o visualizador do vault legado, nao o frontend vivo (public/index.html): sai com a pasta",
}, () => {
  const html = fs.readFileSync(FRONTEND_LEGADO, "utf8");
  assert.doesNotMatch(html, /id=["']graph-data["']/);
  assert.doesNotMatch(html, /\/api\/brain\/claims["']/);
  assert.doesNotMatch(html, /data\/graph\.json/);
  assert.match(html, /Erro na projeção canônica/i);
});

## research/testes/claims-nativos.test.js

// research-meta
// id: research.testes.claims-nativos
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-25
"use strict";

// T-300 (OP-1001) — teste do diff proposto: guarda (d) `conferirClaimsNativos` em
// research/ferramentas/guardas-superficie.js e conserto de uma linha em projetar.js `renderHtml`.
// Instalado em research/testes/, resolve `../ferramentas/...`. Fora do repositorio (ensaio), as duas
// variaveis de ambiente apontam as copias ja corrigidas:
//   GUARDAS=<.../guardas-superficie.js>  PROJETAR=<.../projetar.js>  node --test teste-claims-nativos.js
// Fixtures vivem em diretorio temporario; o repositorio vivo nao e tocado.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const g = require(process.env.GUARDAS || "../ferramentas/guardas-superficie.js");
const projetar = require(process.env.PROJETAR || "../ferramentas/projetar.js");

const N = "C-200";
const ANCORA = `[[research/evidencias/brain/${N}/evidencia.md#^A-BRAIN-${N}]]`;
const cabecalho = (extra = {}) => {
  const c = {
    id: `EVD-A-BRAIN-${N}`, tipo_documento: "evidencia.dossie", estado_documental: "em_revisao", autoria: "Guilherme Farias Lima",
    criado_em: "2026-11-24", atualizado_em: "2026-11-24", alvo: `"${ANCORA}"`, tipo_enunciado: "afirmacao_condicional",
    estado_epistemico: "apoiado", rigor: "R3", originalidade: "nao_avaliada",
    origem_claim: "nativa", tarefa_origem: "T-900", parecer_merito: "RC-T-900", conformidade_evento: "research/tarefas/T-900/eventos/000009-tarefa-transicao.md",
    ator_executor: "exec-a", ator_critico: "crit-b", ator_criacao: "integ-c", rascunho_sha256: "ab" + "0".repeat(62), ...extra,
  };
  const linhas = Object.entries(c).filter(([, v]) => v !== null).map(([k, v]) => `${k}: ${v}`);
  return ["---", ...linhas, "modo_sustentacao:", "  - argumento_teorico", "---"].join("\n");
};
const corpo = `\n\n# ${N}\n\n> [!afirmacao] A-BRAIN-${N} — afirmacao_condicional\n> enunciado\n> Evidência: [[research/evidencias/brain/${N}/evidencia.md]]\n^A-BRAIN-${N}\n\n## Enunciado-alvo\n\ntexto\n`;

function fixture({ extra = {}, semBloco = false, registry = "| C-001 | claim |\n", propriedade = null, parecer = true, evento = true, tarefa = true, legado = null, eventoMeta = "tarefa_id: T-900\nestado_destino: concluida" } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t300-"));
  const w = (rel, txt) => { const d = path.join(root, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, txt); };
  w(`research/evidencias/brain/${N}/evidencia.md`, cabecalho({ ...extra, ...(legado ? { legado_id: legado } : {}) }) + (semBloco ? "\n\n# x\n" : corpo));
  w("fontes-legadas/brain/REGISTRY.md", registry);
  w("research/migracao/propriedade.md", propriedade || "# vazio\n");
  if (tarefa) w("research/tarefas/T-900/tarefa.md", "---\nid: T-900\n---\n");
  if (evento) {
    w("research/tarefas/T-900/eventos/000009-tarefa-transicao.md", `---\n${eventoMeta}\n---\n`);
    w("research/tarefas/T-900/eventos/000001-tarefa-criada.md", "---\ntarefa_id: T-900\ntipo_evento: tarefa.criada\n---\n");
  }
  if (parecer) w("research/revisoes/RC-T-900-x.md", "---\nid: RC-T-900\nalvo_entidade: T-900\n---\n");
  return { root, issues: () => { const i = []; const n = g.conferirClaimsNativos(root, i); return { i, n }; }, limpar: () => fs.rmSync(root, { recursive: true, force: true }) };
}
const com = (opts, fn) => () => { const f = fixture(opts); try { fn(f); } finally { f.limpar(); } };
const acusa = (achados, trecho) => assert(achados.some((x) => x.includes(trecho)), `esperava '${trecho}' em ${JSON.stringify(achados)}`);

function registrar() {
test("T-300 (d): claim nativo conforme gera zero achado e conta 1", com({}, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 1); }));
test("T-300 (d): dossie legado de verdade (legado_id = pasta, ID no REGISTRY) nao conta como nativo e nao gera achado", com({ legado: N, registry: `| ${N} | claim legado |\n`, extra: { origem_claim: null, tarefa_origem: null, rigor: "R2" } }, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 0); }));
test("T-300 K1: legado_id INVENTADO (ID fora do REGISTRY e de propriedade.md) reprova: nativo disfarcado nao escapa", com({ legado: N, extra: { origem_claim: null, tarefa_origem: null } }, (f) => { const { i, n } = f.issues(); acusa(i, "sem linha no REGISTRY legado nem em propriedade.md"); assert.equal(n, 0); }));
test("T-300 K1: legado_id diferente da pasta reprova", com({ legado: "C-001", registry: "| C-001 | claim |\n| C-200 | claim |\n", extra: { origem_claim: null, tarefa_origem: null } }, (f) => acusa(f.issues().i, "legado_id C-001 difere da pasta C-200")));
test("T-300 K1: legado_id com linha so em propriedade.md (sem REGISTRY) passa", com({ legado: N, propriedade: `| Entidade | Origem atual |\n|---|---|\n| ${N} | obsidian |\n`, extra: { origem_claim: null, tarefa_origem: null } }, (f) => assert.deepEqual(f.issues().i, [])));
test("T-300 K2: evento de CRIACAO da tarefa (000001, sem estado_destino) como conformidade_evento reprova", com({ extra: { conformidade_evento: "research/tarefas/T-900/eventos/000001-tarefa-criada.md" } }, (f) => acusa(f.issues().i, "o evento de aceite exige 'concluida'")));
test("T-300 K2: evento com estado_destino diferente de concluida reprova", com({ eventoMeta: "tarefa_id: T-900\nestado_destino: em_conformidade" }, (f) => acusa(f.issues().i, "estado_destino 'em_conformidade'")));
test("T-300 K2: evento concluida de OUTRA tarefa (tarefa_id) reprova", com({ eventoMeta: "tarefa_id: T-777\nestado_destino: concluida" }, (f) => acusa(f.issues().i, "tarefa_id 'T-777' diferente de tarefa_origem T-900")));
test("T-300 K3 (controle): o fixture conforme que K1 e K2 mutilam passa limpo, com 1 nativo contado; entao K1 e K2 reprovaram pela regra, nao por fixture quebrado", com({}, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 1); }));
test("T-300 (d): brain/ inexistente devolve 0", () => { const r = fs.mkdtempSync(path.join(os.tmpdir(), "t300-")); try { assert.equal(g.conferirClaimsNativos(r, []), 0); } finally { fs.rmSync(r, { recursive: true, force: true }); } });

for (const campo of ["origem_claim", "tarefa_origem", "parecer_merito", "conformidade_evento", "ator_executor", "ator_critico", "ator_criacao", "rascunho_sha256"]) {
  test(`T-300 (d): sem o campo ${campo} reprova`, com({ extra: { [campo]: null } }, (f) => acusa(f.issues().i, `sem campo ${campo}`)));
}
test("T-300 (d): origem_claim diferente de nativa reprova", com({ extra: { origem_claim: "migrada" } }, (f) => acusa(f.issues().i, "origem_claim deve ser 'nativa'")));
test("T-300 (d): id fora do padrao reprova", com({ extra: { id: "EVD-X" } }, (f) => acusa(f.issues().i, `id deve ser EVD-A-BRAIN-${N}`)));
test("T-300 (d): alvo placeholder reprova (o portao de validar.js nao confere isto)", com({ extra: { alvo: '"[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"' } }, (f) => acusa(f.issues().i, "alvo deve ser a ancora")));
test("T-300 (d): sem o block ID reprova", com({ semBloco: true }, (f) => acusa(f.issues().i, `falta o block ID ^A-BRAIN-${N}`)));
test("T-300 (d): ID existente no REGISTRY reprova (dual-write)", com({ registry: `| ${N} | claim legado |\n` }, (f) => acusa(f.issues().i, "existe no REGISTRY legado")));
test("T-300 (d): linha em propriedade.md reprova", com({ propriedade: `| Entidade | Origem atual |\n|---|---|\n| ${N} | obsidian |\n` }, (f) => acusa(f.issues().i, "tem linha em propriedade.md")));
for (const rigor of ["R0", "R1", "R2"]) {
  for (const estado of ["rascunho", "em_revisao", "ativo"]) {
    test(`T-300 (d): rigor ${rigor} em ${estado} reprova (R0, R1 e R2 nao entram em brain/)`, com({ extra: { rigor, estado_documental: estado } }, (f) => acusa(f.issues().i, `rigor ${rigor} nao entra na superficie canonica`)));
  }
}
test("T-300 (d): R3 em em_revisao e R4 passam", () => { for (const rigor of ["R3", "R4"]) { const f = fixture({ extra: { rigor } }); try { assert.deepEqual(f.issues().i, []); } finally { f.limpar(); } } });
test("T-300 (d): tarefa_origem inexistente reprova", com({ tarefa: false }, (f) => acusa(f.issues().i, "tarefa_origem T-900 nao existe")));
test("T-300 (d): evento de conformidade inexistente reprova", com({ evento: false }, (f) => acusa(f.issues().i, "conformidade_evento research/tarefas/T-900/eventos/000009-tarefa-transicao.md nao existe")));
test("T-300 (d): evento de OUTRA tarefa reprova", com({ extra: { conformidade_evento: "research/tarefas/T-901/eventos/000009-tarefa-transicao.md" } }, (f) => acusa(f.issues().i, "deve estar em research/tarefas/T-900/eventos/")));
test("T-300 (d): parecer inexistente reprova", com({ parecer: false }, (f) => acusa(f.issues().i, "parecer_merito RC-T-900 nao existe com alvo_entidade T-900")));
test("T-300 (d): parecer com alvo_entidade de outra tarefa reprova", com({ extra: { parecer_merito: "RC-T-900" } }, (f) => {
  fs.writeFileSync(path.join(f.root, "research/revisoes/RC-T-900-x.md"), "---\nid: RC-T-900\nalvo_entidade: T-777\n---\n");
  acusa(f.issues().i, "nao existe com alvo_entidade T-900");
}));
test("T-300 (d): executor igual ao critico reprova", com({ extra: { ator_critico: "exec-a" } }, (f) => acusa(f.issues().i, "tres atores distintos")));
test("T-300 (d): criador igual ao executor reprova", com({ extra: { ator_criacao: "exec-a" } }, (f) => acusa(f.issues().i, "tres atores distintos")));

test("T-300 projetar.js: renderHtml aceita claim so_research com text null (antes: TypeError)", () => {
  const graph = { claims: [{ id: "C-1", status: "confirmed", text: "a < b", source: "obsidian" }, { id: "C-2", status: null, text: null, source: "research" }] };
  const html = projetar.renderHtml(graph);
  assert.match(html, /<td>C-2<\/td>/);
  assert.match(html, /a &lt; b/);
});
}

module.exports = { registrar };
if (require.main === module) registrar();

## research/testes/guardas-superficie.test.js

// research-meta
// id: research.testes.guardas-superficie
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Suite de `research/ferramentas/guardas-superficie.js` (T-242; OP-907, OP-909). Layout apos a
// instalacao: research/ferramentas/guardas-superficie.js e research/testes/guardas-superficie.test.js.
// Fixtures vivem em diretorio temporario do sistema; o repositorio vivo so e LIDO (ultimo teste).

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const g = require("../ferramentas/guardas-superficie.js");

const RAIZ_VIVA = path.resolve(__dirname, "..", "..");
const sha = (t) => crypto.createHash("sha256").update(Buffer.from(t, "utf8")).digest("hex");

const BLOCO = "## Estado Atual\n\n### Objetivo 1\n**Status: ALCANCADO**";
const objetivos = (bloco = BLOCO, notas = "") =>
  `---\nid: x.obj\n---\n\n# Objetivos\n\n<!-- inicio-texto-do-dono -->\n${bloco}\n<!-- fim-texto-do-dono -->\n\n## Notas datadas\n${notas}`;
const linhaLog = (n, papel, origem, tipo, motivo, digest = "0".repeat(12)) => `| ${n} | 2026-10-12 | ${papel} | ${origem} | ${tipo} | ${motivo} | ${digest} |`;
const log = (alvo, linhasTexto) => [
  "---", `id: x.log.${sha(alvo).slice(0, 6)}`, "tipo_documento: operacao.historico_arquivo", "estado_documental: ativo",
  "autoria: Guilherme Farias Lima", `alvo: ${alvo}`, "criado_em: 2026-10-12", "atualizado_em: 2026-10-12", "---", "",
  "## Entradas", "", "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
  "|--:|------|-------|--------|--------------|--------|---------------|", ...linhasTexto, ""].join("\n");

function sidecar(alvo, bytes, extra = {}) {
  const c = {
    id: `fx.${sha(alvo).slice(0, 8)}`, tipo_documento: "evidencia.fonte_primaria", estado_documental: "final",
    autoria: "Guilherme Farias Lima", criado_em: "2026-10-12", atualizado_em: "2026-10-12",
    alvo, alvo_sha256: sha(bytes), alvo_bytes: Buffer.byteLength(bytes), origem: "T-777 (etapa 0)", gerado_por: "agente-cientifico",
    ator: "cientifico-T777-s1", tarefa_id: "T-777", fonte_referencia: `"https://exemplo.org/a.txt (sha256 ${sha(bytes)})"`, ...extra,
  };
  return ["---", ...Object.entries(c).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${v}`), "---", "", "# sidecar", ""].join("\n");
}

function montar() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t242-guardas-"));
  const w = (rel, conteudo) => { const f = path.join(root, ...rel.split("/")); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, conteudo, "utf8"); };
  const r = (rel) => fs.readFileSync(path.join(root, ...rel.split("/")), "utf8");
  // (a) objetivos com pino na criacao
  w("research/objetivos/OBJETIVOS.md", objetivos());
  w("research/objetivos/OBJETIVOS.log.md", log("research/objetivos/OBJETIVOS.md",
    [linhaLog(1, "revisor-integrador", "T-237", "criacao", `copia verbatim (sha256 do bloco ${sha(BLOCO).slice(0, 16)}), sem nota`)]));
  // (b) T-777 com montador cientifico-T777-s1
  w("research/tarefas/T-777/eventos/000003-tarefa-transicao.md",
    "---\ntarefa_id: T-777\ntipo_evento: tarefa.transicao\nestado_anterior: contexto_pendente\nestado_destino: montando_contexto\nator: cientifico-T777-s1\n---\n\n# e\n");
  const txt = "texto integral externo\n";
  w("fontes-t777/a.txt", txt);
  const sc = sidecar("fontes-t777/a.txt", txt);
  w("fontes-t777/a.txt.meta.md", sc);
  w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-777", "criacao", "sidecar criado com a copia na etapa 0", sha(sc).slice(0, 12))]));
  // (c) artigo com nota e historico em ordem
  const antes = "\\section{A}\ntexto\n";
  const nota = "% --- nota datada T-900 / OP-900 (2026-10-12) ---\n\\paragraph{Nota} interna\n% --- fim da nota datada T-900 ---\n";
  w("artigos/x/main.tex", antes + nota);
  w("artigos/x/main.tex.log.md", log("artigos/x/main.tex", [
    linhaLog(1, "revisor-integrador", "T-900", "criacao", "arquivo anterior a regra da secao 7; estado antes da nota", sha(antes).slice(0, 12)),
    linhaLog(2, "revisor-integrador", "T-900", "extensao", "nota datada T-900 acrescentada; pdf defasado", sha(antes + nota).slice(0, 12))]));
  return { root, w, r, issues: () => g.conferirSuperficies(root, []).issues, limpar: () => fs.rmSync(root, { recursive: true, force: true }) };
}

const com = (fn) => () => { const f = montar(); try { fn(f); } finally { f.limpar(); } };
const acusa = (achados, trecho) => assert(achados.some((i) => i.includes(trecho)), `esperava '${trecho}' em ${JSON.stringify(achados)}`);

function registrar() {
  test("T-242: fixture conforme nao gera issue", com((f) => assert.deepEqual(f.issues(), [])));

  // ---- (a) bloco do dono -------------------------------------------------------------
  test("T-242 (a): bloco do dono editado sem entrada de historico reprova", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos(BLOCO.replace("ALCANCADO", "EM EXPANSAO")));
    acusa(f.issues(), "o bloco do dono mudou");
  }));

  test("T-242 (a): agente edita o bloco E grava novo pino com seu papel: reprova", com((f) => {
    const novo = BLOCO.replace("ALCANCADO", "EM EXPANSAO");
    f.w("research/objetivos/OBJETIVOS.md", objetivos(novo));
    const antigo = f.r("research/objetivos/OBJETIVOS.log.md").trimEnd();
    f.w("research/objetivos/OBJETIVOS.log.md", `${antigo}\n${linhaLog(2, "revisor-integrador", "T-999", "correcao", `ajuste (sha256 do bloco ${sha(novo).slice(0, 16)})`)}\n`);
    acusa(f.issues(), "foi gravado por papel 'revisor-integrador'");
  }));

  test("T-242 (a): papel dono com origem que nao e dono reprova", com((f) => {
    const novo = BLOCO.replace("ALCANCADO", "EM EXPANSAO");
    f.w("research/objetivos/OBJETIVOS.md", objetivos(novo));
    const antigo = f.r("research/objetivos/OBJETIVOS.log.md").trimEnd();
    f.w("research/objetivos/OBJETIVOS.log.md", `${antigo}\n${linhaLog(2, "dono", "T-999", "correcao", `ajuste (sha256 do bloco ${sha(novo).slice(0, 16)})`)}\n`);
    acusa(f.issues(), "foi gravado por papel 'dono'");
  }));

  test("T-242 (a): o dono edita o bloco e registra o pino com papel dono e origem dono: passa", com((f) => {
    const novo = BLOCO.replace("ALCANCADO", "EM EXPANSAO");
    f.w("research/objetivos/OBJETIVOS.md", objetivos(novo));
    const antigo = f.r("research/objetivos/OBJETIVOS.log.md").trimEnd();
    f.w("research/objetivos/OBJETIVOS.log.md", `${antigo}\n${linhaLog(2, "dono", "dono (Guilherme)", "correcao", `status do objetivo 1 muda (sha256 do bloco ${sha(novo).slice(0, 16)})`)}\n`);
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (a): nota datada fora do bloco nao dispara a guarda", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos(BLOCO, "\n### Nota 1\ntexto de agente\n"));
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (a): marcador duplicado, ausente ou invertido reprova", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos().replace("<!-- fim-texto-do-dono -->", "<!-- fim-texto-do-dono -->\n<!-- fim-texto-do-dono -->"));
    acusa(f.issues(), "marcadores do bloco do dono");
    f.w("research/objetivos/OBJETIVOS.md", "---\nid: x\n---\n\nsem marcadores\n");
    acusa(f.issues(), "marcadores do bloco do dono");
    f.w("research/objetivos/OBJETIVOS.md", "---\nid: x\n---\n<!-- fim-texto-do-dono -->\n" + BLOCO + "\n<!-- inicio-texto-do-dono -->\n");
    acusa(f.issues(), "antes do de inicio");
  }));

  test("T-242 (a): historico ausente, sem pino, e arquivo ausente reprovam", com((f) => {
    f.w("research/objetivos/OBJETIVOS.log.md", log("research/objetivos/OBJETIVOS.md", [linhaLog(1, "revisor-integrador", "T-237", "criacao", "copia verbatim sem pino algum aqui")]));
    acusa(f.issues(), "sem pino");
    fs.rmSync(path.join(f.root, "research/objetivos/OBJETIVOS.log.md"));
    acusa(f.issues(), "OBJETIVOS.log.md: ausente");
    fs.rmSync(path.join(f.root, "research/objetivos/OBJETIVOS.md"));
    acusa(f.issues(), "OBJETIVOS.md: ausente");
  }));

  test("T-242 (a): CRLF no arquivo nao muda o digest do bloco", com((f) => {
    f.w("research/objetivos/OBJETIVOS.md", objetivos().replace(/\n/g, "\r\n"));
    assert.deepEqual(f.issues(), []);
  }));

  // ---- (b) fontes-tNNN ---------------------------------------------------------------
  test("T-242 (b): raiz fontes-tNNN sem tarefa NNN reprova", com((f) => {
    const txt = "x\n"; f.w("fontes-t888/b.txt", txt);
    const sc = sidecar("fontes-t888/b.txt", txt, { tarefa_id: "T-888" });
    f.w("fontes-t888/b.txt.meta.md", sc);
    f.w("fontes-t888/b.txt.meta.log.md", log("fontes-t888/b.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-888", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
    acusa(f.issues(), "fontes-t888/: sem tarefa T-888");
  }));

  test("T-242 (b): tarefa NNN sem evento de entrada em montando_contexto reprova", com((f) => {
    fs.rmSync(path.join(f.root, "research/tarefas/T-777/eventos/000003-tarefa-transicao.md"));
    acusa(f.issues(), "nao tem evento de entrada em montando_contexto");
  }));

  test("T-242 (b): sidecar de ator que nao montou a tarefa da raiz reprova", com((f) => {
    const txt = "texto integral externo\n";
    const sc = sidecar("fontes-t777/a.txt", txt, { ator: "cientifico-T231-s1" });
    f.w("fontes-t777/a.txt.meta.md", sc);
    f.w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-231", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
    acusa(f.issues(), "criada por ator diferente da tarefa da raiz");
  }));

  test("T-242 (b): tarefa_id do sidecar diferente da raiz reprova (tarefa posterior em raiz alheia)", com((f) => {
    const txt = "texto integral externo\n";
    const sc = sidecar("fontes-t777/a.txt", txt, { tarefa_id: "T-778" });
    f.w("fontes-t777/a.txt.meta.md", sc);
    f.w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-778", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
    acusa(f.issues(), "difere da tarefa dona da raiz");
  }));

  test("T-242 (b): copia que nao e verbatim do sidecar reprova (bytes e tamanho)", com((f) => {
    f.w("fontes-t777/a.txt", "texto integral externo, EDITADO\n");
    const achados = f.issues();
    acusa(achados, "a copia nao e verbatim do sidecar");
    acusa(achados, "'alvo_bytes'");
  }));

  test("T-242 (b): script, saida e extrato sem sidecar na raiz reprovam", com((f) => {
    f.w("fontes-t777/scripts/excerto.js", "// script do projeto\n");
    f.w("fontes-t777/portao/saida.json", "{}\n");
    const achados = f.issues();
    acusa(achados, "fontes-t777/scripts/excerto.js: arquivo sem sidecar");
    acusa(achados, "fontes-t777/portao/saida.json: arquivo sem sidecar");
  }));

  test("T-242 (b): fonte_referencia ausente ou que nao e URL nem git show de 40 hex reprova", com((f) => {
    const txt = "texto integral externo\n";
    for (const [extra, trecho] of [[{ fonte_referencia: undefined }, "sem 'fonte_referencia'"], [{ fonte_referencia: '"git show HEAD:legacy/x"' }, "nao e URL nem 'git show"], [{ fonte_referencia: '"visto num site"' }, "nao e URL nem 'git show"]]) {
      const sc = sidecar("fontes-t777/a.txt", txt, extra);
      f.w("fontes-t777/a.txt.meta.md", sc);
      f.w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-777", "criacao", "sidecar criado com a copia", sha(sc).slice(0, 12))]));
      acusa(f.issues(), trecho);
    }
    const ok = sidecar("fontes-t777/a.txt", txt, { fonte_referencia: `"git show ${"a".repeat(40)}:legacy/brain/README.md (commit ${"a".repeat(40)})"` });
    f.w("fontes-t777/a.txt.meta.md", ok);
    f.w("fontes-t777/a.txt.meta.log.md", log("fontes-t777/a.txt.meta.md", [linhaLog(1, "agente-cientifico", "T-777", "criacao", "sidecar criado com a copia", sha(ok).slice(0, 12))]));
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (b): sidecar editado depois do historico (troca de alvo_sha256) reprova; correcao e proibida", com((f) => {
    f.w("fontes-t777/a.txt", "texto trocado\n");
    const sc = f.r("fontes-t777/a.txt.meta.md").replace(/alvo_sha256: .*/, `alvo_sha256: ${sha("texto trocado\n")}`).replace(/alvo_bytes: .*/, `alvo_bytes: ${Buffer.byteLength("texto trocado\n")}`);
    f.w("fontes-t777/a.txt.meta.md", sc);
    acusa(f.issues(), "o sidecar mudou depois da ultima entrada do historico");
    const antigo = f.r("fontes-t777/a.txt.meta.log.md").trimEnd();
    f.w("fontes-t777/a.txt.meta.log.md", `${antigo}\n${linhaLog(2, "agente-cientifico", "T-777", "correcao", "troca a copia por outra versao", sha(sc).slice(0, 12))}\n`);
    acusa(f.issues(), "entrada 'correcao' num sidecar");
  }));

  test("T-242 (b): fontes-t225 e excecao historica nomeada; outra raiz de mesmo padrao nao e", com((f) => {
    f.w("fontes-t225/scripts/excerto.js", "// misto, como o precedente\n");
    assert.deepEqual(f.issues(), []);
    f.w("fontes-t226/scripts/excerto.js", "// nao e excecao\n");
    acusa(f.issues(), "fontes-t226/");
    assert(g.EXCECOES_FONTES_T.has("fontes-t225") && g.EXCECOES_FONTES_T.size === 1);
  }));

  test("T-242 (b): diretorio que nao e fontes-tNNN nao e varrido", com((f) => {
    f.w("fontes-txyz/solto.txt", "x\n"); f.w("outra/solto.txt", "x\n");
    assert.deepEqual(f.issues(), []);
  }));

  // ---- (c) artigos/ ------------------------------------------------------------------
  test("T-242 (c): nota datada em artigos/ sem historico reprova (.tex e .md)", com((f) => {
    fs.rmSync(path.join(f.root, "artigos/x/main.tex.log.md"));
    acusa(f.issues(), "artigos/x/main.tex: tem nota datada e nao tem historico");
    f.w("artigos/y/README.md", "# a\n<!-- --- nota datada T-901 / OP-901 (2026-10-12) --- -->\ntexto\n<!-- --- fim da nota datada T-901 --- -->\n");
    acusa(f.issues(), "artigos/y/README.md: tem nota datada e nao tem historico companheiro 'README.log.md'");
  }));

  test("T-242 (c): historico de .md usa X.log.md e conforme passa", com((f) => {
    const md = "# a\n<!-- --- nota datada T-901 / OP-901 (2026-10-12) --- -->\ntexto\n";
    f.w("artigos/y/README.md", md);
    f.w("artigos/y/README.log.md", log("artigos/y/README.md", [
      linhaLog(1, "revisor-integrador", "T-901", "criacao", "arquivo anterior a regra da secao 7", sha("# a\n").slice(0, 12)),
      linhaLog(2, "revisor-integrador", "T-901", "extensao", "nota datada T-901 acrescentada", sha(md).slice(0, 12))]));
    assert.deepEqual(f.issues(), []);
  }));

  test("T-242 (c): historico sem extensao, sem criacao inicial ou com digest velho reprova", com((f) => {
    const tex = f.r("artigos/x/main.tex");
    f.w("artigos/x/main.tex", `${tex}% edicao posterior\n`);
    acusa(f.issues(), "mudou fora do historico");
    f.w("artigos/x/main.tex.log.md", log("artigos/x/main.tex", [linhaLog(1, "revisor-integrador", "T-900", "criacao", "arquivo anterior a regra da secao 7", sha(`${tex}% edicao posterior\n`).slice(0, 12))]));
    acusa(f.issues(), "nenhuma entrada 'extensao'");
    f.w("artigos/x/main.tex.log.md", log("artigos/x/main.tex", [linhaLog(1, "revisor-integrador", "T-900", "extensao", "nota datada sem criacao anterior", sha(`${tex}% edicao posterior\n`).slice(0, 12))]));
    acusa(f.issues(), "a primeira entrada deve ser 'criacao'");
  }));

  test("T-242 (c): artigo sem nota datada nao exige historico; binario e fora do padrao sao ignorados", com((f) => {
    f.w("artigos/z/main.tex", "\\section{B}\nsem nota\n");
    fs.writeFileSync(path.join(f.root, "artigos/z/lixo.tex"), Buffer.from([0xff, 0xfe, 0x00, 0x25]));
    f.w("artigos/z/figura.svg", "% --- nota datada T-1 ---\n");
    assert.deepEqual(f.issues(), []);
    const r = g.conferirNotasEmArtigos(f.root, []);
    assert.equal(r.ignorados, 1); assert.equal(r.comNota, 1);
  }));

  test("T-242: CLI sai com 1 e lista o issue quando uma guarda dispara (processo real)", com((f) => {
    // a CLI resolve a raiz por __dirname; copia o modulo e suas duas dependencias para a raiz temporaria
    for (const n of ["guardas-superficie", "metadata", "historico"]) {
      fs.mkdirSync(path.join(f.root, "research/ferramentas"), { recursive: true });
      fs.copyFileSync(path.join(__dirname, "..", "ferramentas", `${n}.js`), path.join(f.root, "research/ferramentas", `${n}.js`));
    }
    const { spawnSync } = require("node:child_process");
    const exec = () => spawnSync(process.execPath, [path.join(f.root, "research/ferramentas/guardas-superficie.js")], { encoding: "utf8" });
    const ok = exec(); assert.equal(ok.status, 0, ok.stderr); assert.match(ok.stdout, /\[SUPERFICIES\] PASSOU/);
    f.w("research/objetivos/OBJETIVOS.md", objetivos(BLOCO.replace("ALCANCADO", "X")));
    const ruim = exec(); assert.equal(ruim.status, 1); assert.match(ruim.stderr, /o bloco do dono mudou/);
  }));

  // ---- arvore real -------------------------------------------------------------------
  test("T-242: a arvore real do repositorio passa nas tres guardas", () => {
    const r = g.conferirSuperficies(RAIZ_VIVA, []);
    assert.deepEqual(r.issues, []);
    assert(r.bloco === 1 && r.artigos.comNota >= 3, `controle positivo: ${JSON.stringify(r)}`);
  });
}

if (require.main === module) registrar();

module.exports = { registrar, montar };

## research/testes/nucleo.test.js

// research-meta
// id: research.testes.nucleo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-23
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { parseMarkdown, parseMarkdownFile, parseYamlSubset } = require("../ferramentas/metadata");
const { OwnershipError, parseOwnership, validateOwnership } = require("../ferramentas/propriedade");
const { caminhoLegado } = require("../../lib/legado");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { buildGraph, renderHtml, renderIndex, validateRetractionLedger } = require("../ferramentas/projetar");
const { validateOpportunityReservations, validateResearch } = require("../ferramentas/validar");
const { assertNoRetiredDatabaseArtifacts, findRetiredDatabaseArtifacts } = require("../ferramentas/artefatos-aposentados");
const { comparePreparedClaim, prepareClaim } = require("../ferramentas/migrar");
const { createHistory } = require("../ferramentas/historico");
const { escopoDe } = require("../ferramentas/projetar-espinha");
const { dataLocal } = require("../ferramentas/metadata");
const { writeQueue } = require("../ferramentas/oportunidades");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

// T-186: `propriedade.js` exige `origem_legada` e `hash_legado` em toda fase. Fixture que monta
// manifesto de propriedade para exercitar OUTRA regra grava uma origem legada real e declara o
// hash dela — senao o manifesto da fixture reprova no portao e o teste so passa porque filtra
// as issues por texto (medido em RES-T-186, sonda-fixtures-nucleo.js).
const ORIGEM_FIXTURE = "fontes-legadas/fixture-origem.md";
function origemLegadaDeFixture(root) {
  const alvo = path.join(root, ...ORIGEM_FIXTURE.split("/"));
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, "origem legada de fixture\n", "utf8");
  const hash = require("node:crypto").createHash("sha256").update(fs.readFileSync(alvo)).digest("hex");
  return { origem: ORIGEM_FIXTURE, hash };
}

test("OP-134: a escrita da fila materializa a projecao no mesmo caminho reutilizavel pela criacao", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-op134-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const output = path.join(root, "fila-oportunidades.md");
  assert.equal(writeQueue(output), output);
  const fila = fs.readFileSync(output, "utf8");
  assert.match(fila, /# Fila de oportunidades/);
  assert.match(fila, /Total: \d+\./);
});

test("parser de front matter separa eixos e listas", () => {
  const parsed = parseMarkdown([
    "---",
    "id: EVD-A-001",
    "tipo_documento: evidencia.dossie",
    "rigor: R3",
    "modo_sustentacao:",
    "  - evidencia_computacional",
    "  - referencia_primaria",
    "relacoes:",
    "  apoia:",
    "    - '[[arquivo#^A-001]]'",
    "---",
    "corpo",
  ].join("\n"));
  assert.equal(parsed.metadata.id, "EVD-A-001");
  assert.deepEqual(parsed.metadata.modo_sustentacao, [
    "evidencia_computacional",
    "referencia_primaria",
  ]);
  assert.deepEqual(parsed.metadata.relacoes.apoia, ["[[arquivo#^A-001]]"]);
  assert.equal(parsed.body, "corpo");
});

// Z-049: o bloco `research-meta` em codigo era lido so na forma `//`, e o schema de cabecalho
// §3 sempre aceitou tambem `#`. Efeito medido em 2026-09-04: os quatro `.py` de `research/`
// que cumprem o schema devolviam `metadata.id` nulo, e com isso `researchFrameworkSource` de
// `montar-contexto.js` os recusava como `propriedade nao resolvida` — nenhuma tarefa cujo
// objeto fosse Python de `research/` podia ser montada pela porta normal.
//
// O teste aponta para os arquivos REAIS, e nao para literais fabricados aqui: um literal
// afirmaria que o parser aceita a forma que eu escrevi, e o que precisa ficar de pe e que ele
// aceita a forma que o acervo usa.
test("Z-049: cabecalho research-meta e lido com o comentario nativo da linguagem, e nao so com //", () => {
  const pythonComCabecalho = [
    "research/evidencias/gate-tautologia-rotas-16-20.py",
    "research/evidencias/op172-poder-faixa-barata-vs-cara.py",
    "research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py",
    "research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py",
  ];
  for (const rel of pythonComCabecalho) {
    const alvo = path.join(PROJECT_ROOT, rel);
    if (!fs.existsSync(alvo)) continue;
    const lido = parseMarkdownFile(alvo);
    assert(lido.metadata?.id, `${rel} carrega bloco '# research-meta' e tem de resolver metadata.id`);
    assert.equal(lido.metadata.tipo_documento, "evidencia.codigo", `${rel}: o bloco inteiro tem de ser lido, nao so a primeira chave`);
  }
  // O `.js` continua valendo, inclusive com shebang antes do bloco.
  assert.equal(parseMarkdownFile(path.join(PROJECT_ROOT, "research/ferramentas/metadata.js")).metadata.id, "research.ferramentas.metadata");
  assert.equal(parseMarkdown("#!/usr/bin/env node\n// research-meta\n// id: X\nresto\n").metadata.id, "X");
  assert.equal(parseMarkdown("#!/usr/bin/env python3\n# research-meta\n# id: Y\nresto\n").metadata.id, "Y");
  assert.equal(parseMarkdown("# -*- coding: utf-8 -*-\n# research-meta\n# id: Z\nresto\n").metadata.id, "Z");

  // As duas guardas que o conserto NAO pode derrubar. A primeira e OP-197: a prosa comentada
  // que vem depois dos campos para o bloco em vez de chegar a `parseYamlSubset`, que lanca.
  const comProsa = parseMarkdown("# research-meta\n# id: W\n# compilar com gcc -O2\ncorpo\n");
  assert.equal(comProsa.metadata.id, "W");
  assert.equal(comProsa.body, "# compilar com gcc -O2\ncorpo\n");
  // A segunda: prefixo capturado, entao bloco aberto com `//` nao aceita continuacao `#`.
  const misturado = parseMarkdown("// research-meta\n// id: V\n# tipo_documento: evidencia.codigo\ncorpo\n");
  assert.equal(misturado.metadata.id, "V");
  assert.equal(misturado.metadata.tipo_documento, undefined, "linha com outro prefixo de comentario nao entra no bloco");
  // E comentario livre antes do marcador continua recusado: o schema §3 manda o bloco comecar
  // na primeira linha util, e so o preambulo obrigatorio da linguagem o precede.
  assert.equal(parseMarkdown("# nota qualquer\n# research-meta\n# id: U\ncorpo\n").metadata, null);
});

test("manifesto impede duas origens e detecta hash legado alterado", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-owner-"));
  try {
    fs.mkdirSync(path.join(root, "obsidian"));
    fs.mkdirSync(path.join(root, "research", "evidencias"), { recursive: true });
    fs.writeFileSync(path.join(root, "obsidian", "C-001.md"), "legado");
    const manifest = parseOwnership([
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|",
      "| C-001 | research | research/evidencias/C-001.md | preparada | obsidian/C-001.md | incorreto | 2026-08-04 |",
    ].join("\n"));
    assert.throws(() => validateOwnership(manifest, root), OwnershipError);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("T-186: origem_legada e hash_legado sao obrigatorios em toda fase", () => {
  // RES-T-136 secao 2.2: o portao so exigia paridade, entao uma linha em qualquer fase podia
  // largar as DUAS colunas e a proveniencia deixava de ser conferida sem mudar norma nenhuma.
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-t186-"));
  try {
    fs.mkdirSync(path.join(root, "research"), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "alvo.md"), "destino\n");
    const { origem, hash } = origemLegadaDeFixture(root);
    const fases = [["legado", "obsidian", ""], ["preparada", "obsidian", "research/alvo.md"],
      ["validada", "obsidian", "research/alvo.md"], ["migrada", "research", "research/alvo.md"]];
    const manifesto = (fase, origemAtual, destino, o, h) => parseOwnership([
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|",
      `| X-1 | ${origemAtual} | ${destino} | ${fase} | ${o} | ${h} | 2026-09-23 |`,
    ].join("\n"));
    for (const [fase, origemAtual, destino] of fases) {
      // controle positivo: com as duas colunas, e a origem batendo, a linha passa
      assert.doesNotThrow(() => validateOwnership(manifesto(fase, origemAtual, destino, origem, hash), root), fase);
      for (const [o, h] of [["", ""], [origem, ""], ["", hash]]) {
        assert.throws(() => validateOwnership(manifesto(fase, origemAtual, destino, o, h), root),
          (error) => error instanceof OwnershipError && error.issues.some((i) => i.includes("obrigatorios em toda fase")),
          `${fase} com origem='${o}' hash='${h ? "..." : ""}' tinha de reprovar`);
      }
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("projecao viva representa o REGISTRY completo", () => {
  const graph = buildGraph({ projectRoot: PROJECT_ROOT });
  // Contra o REGISTRY, e nao contra um numero escrito aqui. O teste se chama "representa o
  // REGISTRY completo": o que ele tem de afirmar e que a projecao nao PERDE claim, e um
  // literal afirma outra coisa — que o REGISTRY nao cresceu. Ele quebrou em 21/ago ao nascer
  // `C-112` da divisao de `C-097`, que e evento normal de pesquisa e nao regressao. O piso
  // continua porque parser quebrado devolvendo zero passaria numa igualdade consigo mesmo.
  const registry = parseRegistryFile(caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md"));
  assert(registry.claims.length >= 79, "REGISTRY nao deveria encolher abaixo do medido em 2026-08-21");
  // Desde 2026-08-31 a lista e a UNIAO de `research/evidencias/brain/` com o REGISTRY, entao
  // a igualdade simples deixou de ser o enunciado certo: ela vale so ENQUANTO nao existir
  // dossie sem linha no legado. O que o teste passa a afirmar e a relacao, que continua
  // verdadeira nos dois regimes — e afirmar a relacao e o que impede a projecao de encolher
  // em silencio no dia em que os conjuntos divergirem.
  assert.equal(graph.claims.length, registry.claims.length + graph.reconciliacao.so_research.length);
  assert.equal(graph.reconciliacao.ambos + graph.reconciliacao.so_legado.length, registry.claims.length);
  assert.equal(graph.meta.stats.claims_so_legado, graph.reconciliacao.so_legado.length);
  for (const id of graph.reconciliacao.so_legado) {
    assert.equal(graph.claims.find((c) => c.id === id).presente_em, "so_legado", `${id} tem de sair marcado como so_legado`);
  }
  assert.match(renderIndex(graph), /## Reconciliacao das duas camadas/, "a distancia entre as camadas tem de ser PUBLICADA, nao so calculada");
  assert.equal(graph.retractions.length, registry.retractions.length);
  assert.equal(graph.retractions.length, 13);
  assert.equal(graph.claims.find((claim) => claim.id === "C-046").status, "retracted");
  assert(graph.frontiers.length >= 9);
  assert(graph.frontiers.find((frontier) => frontier.id === "F-05").claims.includes("C-044"));
  assert.deepEqual(buildGraph({ projectRoot: PROJECT_ROOT }), graph);
  assert.match(graph.meta.source_digest, /^[0-9a-f]{64}$/);
  assert.match(renderIndex(graph), /GERADO AUTOMATICAMENTE/);
  assert.match(renderHtml(graph), /nao e fonte cientifica/);
});

// O criterio de encerramento so podia ser exercido no regime de hoje (`so_legado > 0`), e por
// isso o defeito passou: lendo `claims_so_legado` sozinho, a projecao publicava "as duas
// camadas enumeram o mesmo conjunto" DUAS LINHAS abaixo da lista de claims que so existem em
// uma delas, no regime `so_legado == 0` com `so_research > 0`. O mecanismo escrito para tornar
// esse dia visivel era o que mentia nele. O teste percorre os quatro regimes, e nao so o vivo.
test("criterio de encerramento nao declara coincidencia enquanto qualquer camada divergir", () => {
  const grafo = (so_legado, so_research, entidades_migradas) => ({
    claims: [], retractions: [], objectives: [], frontiers: [], external_sources: [], connections: [],
    reconciliacao: {
      ambos: 70,
      so_legado: Array.from({ length: so_legado }, (_, i) => `C-${i}`),
      so_research: Array.from({ length: so_research }, (_, i) => `R-${i}`),
      divergencias_de_id: [],
    },
    meta: { stats: {
      claims_confirmed: 0, claims_partial: 0, claims_retracted: 0, claims_contested: 0,
      claims_registry_contradiction: 0, claims_with_external_neighbours: 0, retractions_total: 0,
      claims_em_ambos: 70, claims_so_legado: so_legado, claims_so_research: so_research,
      entidades_total: 630, entidades_migradas,
    } },
  });
  const COINCIDE = /As duas camadas enumeram o mesmo conjunto/;
  assert.doesNotMatch(renderIndex(grafo(10, 0, 0)), COINCIDE, "so_legado>0 diverge");
  assert.doesNotMatch(renderIndex(grafo(0, 3, 0)), COINCIDE, "so_research>0 diverge: era este o regime que mentia");
  assert.doesNotMatch(renderIndex(grafo(4, 3, 0)), COINCIDE, "as duas divergem");
  assert.match(renderIndex(grafo(0, 0, 12)), COINCIDE, "sem divergencia, a coincidencia de enumeracao e verdadeira");
  // A segunda metade publica a CONDICAO restante, nao o estado parcial como se bastasse.
  assert.match(renderIndex(grafo(0, 0, 12)), /pode cair quando as 618 entidades restantes alcancarem a fase `migrada`/);
  assert.match(renderIndex(grafo(0, 0, 629)), /pode cair quando a entidade restante alcancar a fase `migrada`/);
  assert.doesNotMatch(renderIndex(grafo(0, 0, 629)), /pode cair quando 629 das 630 entidades/);
  assert.match(renderIndex(grafo(0, 0, 630)), /todas as entidades estao em/);
  assert.match(renderIndex(grafo(10, 0, 0)), /nenhuma das 630 entidades do manifesto alcancou a fase `migrada`/);
});

// `AGENTS.md` §2.4 e "Todo numero cita sua fonte"; a regra de que o legado segue autoritativo
// enquanto a fase nao for `migrada` esta em `AGENTS.md`, sob "## 4. Onde esta a norma". A
// projecao citou o endereco errado na superficie mais lida do projeto — o teste ancora o certo.
test("a projecao cita a norma de autoridade no endereco que existe", () => {
  const agents = fs.readFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), "utf8").split("\n");
  // Historico da ancora: 252 -> 254 em 2026-09-09 (T-176), quando `08d73f8e` acrescentou 2
  // linhas a 2.5; e de novo em 2026-10-08 (Z-096), quando a norma desceu de linha e
  // `agents[253]` passou a ler a linha de `npm run legado:*`. Duas derivas, nenhuma regressao.
  // A ancora agora e por TEXTO, como a catraca de `catraca-normativa.js` faz: reprova remocao
  // e tolera adicao. O numero que a projecao publica e conferido contra a linha MEDIDA.
  const linha24 = agents.findIndex((l) => /^### 2\.4 Todo n[uú]mero cita sua fonte/.test(l));
  const secao4 = agents.findIndex((l) => /^## 4\. Onde est[aá] a norma/.test(l));
  const secao5 = agents.findIndex((l, i) => i > secao4 && /^## /.test(l));
  const norma = agents.findIndex((l) => /continua autoritativo enquanto a entidade estiver em/.test(l));
  assert.ok(linha24 >= 0, "§2.4 (fonte de numero) tem de existir em AGENTS.md");
  assert.ok(secao4 >= 0, "a secao 4 tem de existir em AGENTS.md");
  assert.ok(norma > secao4 && (secao5 < 0 || norma < secao5), "a norma de autoridade tem de estar sob a secao 4, nao em §2.4");
  const index = renderIndex(buildGraph({ projectRoot: PROJECT_ROOT }));
  assert.doesNotMatch(index, /AGENTS\.md` §2\.4/, "a projecao nao pode enderecar a autoridade do legado em §2.4");
  assert.match(index, new RegExp(`AGENTS\\.md\`:${norma + 1}\\b`), `a projecao tem de citar AGENTS.md:${norma + 1}`);
});

test("ledger de retratacoes divergente bloqueia a projecao", () => {
  assert.throws(() => validateRetractionLedger([{ id: "R-01" }, { id: "R-02" }], "R-01 | data | claim | motivo\nR-03 | data | claim | motivo"), (error) => error.code === "RETRACTION_LEDGER_DIVERGED");
});

test("validador rejeita classificacoes derivadas declaradas", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-schema-"));
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "research", "migracao", "propriedade.md"),
      [
        "---",
        "id: MIG-PROPRIEDADE",
        "tipo_documento: governanca.protocolo",
        "estado_documental: ativo",
        "autoria: Guilherme Farias Lima",
        "---",
        "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
        "|---|---|---|---|---|---|---|",
      ].join("\n"),
    );
    fs.writeFileSync(
      path.join(root, "research", "invalido.md"),
      [
        "---",
        "id: DOC-INVALIDO",
        "tipo_documento: estudo.relatorio",
        "estado_documental: final",
        "autoria: Guilherme Farias Lima",
        "fato_cientifico: true",
        "---",
      ].join("\n"),
    );
    const result = validateResearch(root);
    assert.equal(result.ok, false);
    assert(result.issues.some((issue) => issue.includes("classificacao derivada")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("isencao da linhagem vale na fase preparada e cai na fase migrada", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-linhagem-"));
  const destino = "research/linhagens/tst/TST-prova.md";
  const legado = origemLegadaDeFixture(root);
  const manifesto = (fase) => [
    "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|",
    // origem_atual segue a fase: o legado so deixa de ser autoritativo em `migrada`
    `| TST-PROVA | ${fase === "migrada" ? "research" : "obsidian"} | ${destino} | ${fase} | ${legado.origem} | ${legado.hash} | 2026-08-11 |`,
  ].join("\n");
  const provaSemEstado = [
    "---", "id: TST-PROVA", "tipo_documento: formal.prova", "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    // wikilink na convencao do Obsidian: nome nu, que so resolve por busca no cofre legado
    "corpo verbatim citando [[um-arquivo-que-nao-existe-aqui]]",
  ].join("\n");
  const caminhoManifesto = path.join(root, "research", "migracao", "propriedade.md");
  const falhas = (fase) => {
    fs.writeFileSync(caminhoManifesto, manifesto(fase));
    return validateResearch(root).issues.filter((issue) => issue.includes("TST-prova"));
  };
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "linhagens", "tst"), { recursive: true });
    fs.writeFileSync(path.join(root, destino), provaSemEstado);
    createHistory(path.join(root, destino), {
      motivo: "fixture de linhagem preparada, criada pelo proprio caso de teste",
      papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-11", root,
    });

    // Copia fiel: o legado ainda e autoritativo, e a preparacao transcreve sem atribuir.
    assert.deepEqual(falhas("preparada"), []);
    assert.deepEqual(falhas("validada"), []);

    // Autoridade transferida: as regras plenas voltam, e o documento nao as cumpre.
    const aposMigrar = falhas("migrada");
    assert(aposMigrar.some((issue) => issue.includes("formal.prova exige estado_prova")));
    assert(aposMigrar.some((issue) => issue.includes("um-arquivo-que-nao-existe-aqui")));

    // Fora do manifesto nao ha fase — logo nao ha isencao, mesmo estando sob linhagens/.
    fs.writeFileSync(caminhoManifesto, manifesto("preparada").replace(/^\| TST-PROVA .*$/m, ""));
    assert(validateResearch(root).issues.some((issue) => issue.includes("formal.prova exige estado_prova")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("projecao da espinha falha alto quando o dossie nao declara escopo", () => {
  const corpo = (linhas) => linhas.join(String.fromCharCode(10));
  const comEscopo = { relativo: "d.md", body: corpo(["## Estado legado", "", "- Status: CONFIRMED", "- Escopo: F-09", ""]) };
  assert.equal(escopoDe(comEscopo), "F-09");
  // Sem escopo o claim sairia da fronteira sem deixar rastro. Perder claim em silencio e
  // pior que a projecao nao rodar, entao o leitor tem de estourar.
  const semEscopo = { relativo: "d.md", body: corpo(["## Estado legado", "", "- Status: CONFIRMED", ""]) };
  assert.throws(() => escopoDe(semEscopo), /sem 'Escopo'/);
});

test("data civil usa o fuso do projeto, nao UTC", () => {
  // 12/ago 02:58Z ainda e 11/ago em -03:00. Carimbar UTC datava os documentos um dia a
  // frente do resto do acervo por tres horas todo dia — e isso chegou a acontecer.
  assert.equal(dataLocal(new Date("2026-08-12T02:58:59Z")), "2026-08-11");
  assert.equal(dataLocal(new Date("2026-08-12T03:00:01Z")), "2026-08-12");
});

test("parecer bloqueante aberto impede a entidade de chegar a migrada", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-parecer-"));
  const legado = origemLegadaDeFixture(root);
  const linha = (fase) => `| C-999 | ${fase === "migrada" ? "research" : "obsidian"} | research/evidencias/C-999.md | ${fase} | ${legado.origem} | ${legado.hash} | 2026-08-11 |`;
  const manifesto = (fase) => [
    "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|", linha(fase),
  ].join(String.fromCharCode(10));
  const parecer = (estado, severidade) => [
    "---", "id: RC-C-999", "tipo_documento: avaliacao.revisao_critica", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "alvo_entidade: C-999", `severidade: ${severidade}`, `estado: ${estado}`,
    "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "", "# RC-C-999", "",
  ].join(String.fromCharCode(10));
  const dossie = [
    "---", "id: EVD-C-999", "tipo_documento: evidencia.dossie", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11",
    "alvo: C-999", "tipo_enunciado: medicao", "estado_epistemico: apoiado", "rigor: R2",
    "originalidade: nao_avaliada", "modo_sustentacao:", "  - evidencia_computacional", "---", "", "corpo", "",
  ].join(String.fromCharCode(10));

  const bloqueada = (fase, estado, severidade) => {
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), manifesto(fase));
    fs.writeFileSync(path.join(root, "research", "revisoes", "RC-C-999-x.md"), parecer(estado, severidade));
    return validateResearch(root).issues.some((issue) => issue.includes("parecer bloqueante aberto"));
  };

  try {
    for (const dir of ["migracao", "revisoes", "evidencias"]) fs.mkdirSync(path.join(root, "research", dir), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "evidencias", "C-999.md"), dossie);
    for (const [nome, arquivo] of [["C-999", "evidencias/C-999.md"], ["RC-C-999-x", "revisoes/RC-C-999-x.md"]]) {
      fs.writeFileSync(path.join(root, "research", `${arquivo.slice(0, -3)}.log.md`), "");
    }

    // Em `validada` o legado ainda manda, e o parecer nao impede nada: ele existe para
    // barrar a transferencia de autoridade, nao a copia.
    assert.equal(bloqueada("validada", "aberta", "bloqueante"), false);

    // Em `migrada` o parecer aberto e bloqueante fecha a porta.
    assert.equal(bloqueada("migrada", "aberta", "bloqueante"), true);

    // Fechar o parecer levanta o bloqueio; rebaixar a severidade tambem — `maior` e
    // registro, nao porta.
    assert.equal(bloqueada("migrada", "resolvida", "bloqueante"), false);
    assert.equal(bloqueada("migrada", "aberta", "maior"), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("parser YAML recusa chaves duplicadas", () => {
  assert.throws(() => parseYamlSubset("id: A\nid: B", "fixture"), /chave duplicada/);
});

test("OP-411: oportunidade escrita a mao sem reserva falha no preflight", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-op411-"));
  try {
    const dir = path.join(root, "research", "oportunidades");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "RESERVAS.jsonl"), `${JSON.stringify({ numero: 1, id: "OP-001", reservado_em: "2026-08-25T00:00:00Z" })}\n`);
    fs.writeFileSync(path.join(dir, "OP-001-reservada.md"), "---\nid: OP-001\ntipo_documento: investigacao.oportunidade\n---\n");
    fs.writeFileSync(path.join(dir, "OP-002-manual.md"), "---\nid: OP-002\ntipo_documento: investigacao.oportunidade\n---\n");
    const issues = [];
    validateOpportunityReservations(root, issues);
    assert.equal(issues.some((issue) => issue.includes("OP-001")), false);
    assert.equal(issues.filter((issue) => issue.includes("OP-002 ausente de RESERVAS.jsonl")).length, 1);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("brain.db e arquivos auxiliares bloqueiam startup e preflight", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-retired-db-"));
  try {
    const directory = path.join(root, "qualquer", "lugar");
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, "brain.db-wal"), "aposentado");
    assert.deepEqual(findRetiredDatabaseArtifacts(root), ["qualquer/lugar/brain.db-wal"]);
    assert.throws(() => assertNoRetiredDatabaseArtifacts(root), (error) => error.code === "RETIRED_BRAIN_DATABASE_PRESENT");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("promover transfere as DUAS colunas e recusa nos quatro portoes", () => {
  // `migrar.js promote` nasceu em 2026-08-31 porque nao existia rota nenhuma para a fase
  // `migrada`: as tres escritas em `propriedade.md` eram todas de insercao e todas gravavam
  // `preparada`. O que este teste protege nao e o caminho feliz — e as RECUSAS, porque um
  // comando de promocao sem portao e pior que promover a mao: parece conferido.
  const { promoteEntity } = require("../ferramentas/migrar.js");
  const { createHistory } = require("../ferramentas/historico.js");
  const crypto = require("node:crypto");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-promote-"));

  // Origem legada REAL: `validateOwnership` confere que o arquivo existe e que o hash
  // registrado bate com o conteudo, entao um placeholder de hash fixo nao sobrevive a
  // `validateResearch` rodando de verdade (OP-530: antes o retorno era descartado e isso
  // nunca era testado).
  fs.mkdirSync(path.join(root, "fontes-legadas"), { recursive: true });
  fs.writeFileSync(path.join(root, "fontes-legadas", "x.md"), "conteudo legado de teste\n", "utf8");
  const hashLegado = crypto.createHash("sha256").update(fs.readFileSync(path.join(root, "fontes-legadas", "x.md"))).digest("hex");

  const linha = (ent, origem, fase, destino) =>
    `| ${ent} | ${origem} | ${destino} | ${fase} | fontes-legadas/x.md | ${hashLegado} | 2026-08-31T00:00:00Z |`;
  const manifesto = (linhas) => [
    "---", "id: propriedade:test", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|", ...linhas, "", "## Regras da tabela", "", "Teste.", "",
  ].join(String.fromCharCode(10));
  const propriedadePath = path.join(root, "research", "migracao", "propriedade.md");
  let propriedadeHistoriada = false;
  const escrever = (linhas) => {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.writeFileSync(propriedadePath, manifesto(linhas), "utf8");
    // Companheiro de historico criado uma vez so: digest desatualizado depois de reescritas
    // subsequentes e apenas WARNING em `validar.js` (nao derruba `ok`), o que importa para
    // `validateResearch` e o par existir.
    if (!propriedadeHistoriada) {
      createHistory(propriedadePath, { motivo: "manifesto de teste para exercitar as guardas de promocao", papel: "arquiteto", origem: "nucleo.test.js", root });
      propriedadeHistoriada = true;
    }
  };
  // `historia: false` cria o dossie SEM historico companheiro: usado no teste da guarda de
  // pos-escrita (PROMOCAO_INVALIDA) para induzir uma reprovacao real do validador depois que
  // a entidade sai de `FASES_ISENTAS`.
  const dossie = (ent, { historia = true } = {}) => {
    const dir = path.join(root, "research", "evidencias", "brain", ent);
    fs.mkdirSync(dir, { recursive: true });
    const alvo = path.join(dir, "evidencia.md");
    fs.writeFileSync(alvo, [
      "---", "id: EVD-" + ent, "tipo_documento: evidencia.saida_bruta", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---",
      "", "# EVD-" + ent, "",
    ].join(String.fromCharCode(10)), "utf8");
    if (historia && !fs.existsSync(alvo.slice(0, -3) + ".log.md")) {
      createHistory(alvo, { motivo: "dossie de teste para exercitar as guardas de promocao", papel: "arquiteto", origem: "nucleo.test.js", root });
    }
    return `research/evidencias/brain/${ent}/evidencia.md`;
  };
  const argsOk = { projectRoot: root, ator: "arquiteto", motivo: "causa declarada com mais de trinta caracteres para passar na guarda" };

  try {
    // --- portao: entidade fora do manifesto
    escrever([linha("TST-001", "obsidian", "preparada", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-404" }), (e) => e.code === "OWNERSHIP_MISSING");

    // --- portao 1: fase nao promovivel (ja migrada, e tambem `legado`)
    escrever([linha("TST-001", "research", "migrada", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "FASE_NAO_PROMOVIVEL");
    escrever([linha("TST-001", "obsidian", "legado", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "FASE_NAO_PROMOVIVEL");

    // --- portao 4: destino declarado que nao existe em disco
    escrever([linha("TST-002", "obsidian", "preparada", "research/evidencias/brain/TST-002/evidencia.md")]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-002" }), (e) => e.code === "DESTINO_AUSENTE");

    // --- guardas de chamada: promover sem dizer quem, ou sem dizer por que
    escrever([linha("TST-001", "obsidian", "preparada", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ projectRoot: root, entityId: "TST-001", motivo: argsOk.motivo }), (e) => e.code === "INVALID_ARGUMENT");
    assert.throws(() => promoteEntity({ projectRoot: root, entityId: "TST-001", ator: "arquiteto", motivo: "curto" }), (e) => e.code === "INVALID_ARGUMENT");

    // --- portao 3: parecer bloqueante aberto contra a entidade
    const revisoes = path.join(root, "research", "revisoes");
    fs.mkdirSync(revisoes, { recursive: true });
    const rcPath = path.join(revisoes, "RC-TST-001-teste.md");
    fs.writeFileSync(rcPath, [
      "---", "id: RC-TST-001", "tipo_documento: avaliacao.revisao_critica", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "alvo_entidade: TST-001", "severidade: bloqueante", "estado: aberta",
      "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "", "# RC-TST-001", "",
    ].join(String.fromCharCode(10)), "utf8");
    createHistory(rcPath, { motivo: "parecer de teste para exercitar o portao 3 de promocao", papel: "arquiteto", origem: "nucleo.test.js", root });
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "PARECER_BLOQUEANTE_ABERTO");

    // OP-580: a faixa precisa bloquear tanto a promocao quanto o backstop.
    const parecerExato = fs.readFileSync(rcPath, "utf8");
    fs.writeFileSync(rcPath, parecerExato.replace("alvo_entidade: TST-001", "alvo_entidade: TST-000..TST-002"));
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "PARECER_BLOQUEANTE_ABERTO");
    escrever([linha("TST-001", "research", "migrada", dossie("TST-001"))]);
    assert(validateResearch(root).issues.some((i) => i.includes("TST-001 em fase migrada com parecer bloqueante aberto")));
    for (const alvoFora of ["TST-002..TST-003", "C-000..C-002"]) {
      fs.writeFileSync(rcPath, parecerExato.replace("alvo_entidade: TST-001", "alvo_entidade: " + alvoFora));
      assert(!validateResearch(root).issues.some((i) => i.includes("TST-001 em fase migrada com parecer bloqueante aberto")));
    }
    escrever([linha("TST-001", "obsidian", "preparada", dossie("TST-001"))]);
    fs.writeFileSync(rcPath, parecerExato.replace("alvo_entidade: TST-001", "alvo_entidade: TST-000..TST-002"));

    // --- caminho feliz, com o parecer resolvido: AS DUAS colunas mudam juntas
    fs.writeFileSync(path.join(revisoes, "RC-TST-001-teste.md"),
      fs.readFileSync(path.join(revisoes, "RC-TST-001-teste.md"), "utf8").replace("estado: aberta", "estado: resolvida"), "utf8");
    const seco = promoteEntity({ ...argsOk, entityId: "TST-001", seco: true });
    assert.equal(seco.seco, true);
    assert.match(fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8"), /preparada/,
      "--seco nao pode escrever: simulacao que grava e pior que nenhuma");

    const feito = promoteEntity({ ...argsOk, entityId: "TST-001" });
    assert.equal(feito.de, "preparada");
    assert.equal(feito.para, "migrada");
    const depois = fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8");
    const alvo = depois.split(String.fromCharCode(10)).find((l) => l.includes("TST-001"));
    assert.match(alvo, /\| migrada \|/, "a fase tem de virar migrada");
    assert.match(alvo, /\| research \|/, "origem_atual tem de virar research junto: propriedade.js exige o par");
    assert.doesNotMatch(alvo, /obsidian/, "deixar origem_atual em obsidian com fase migrada derruba o validador");

    // --- guarda POS-escrita (OP-530): promocao que o validador reprova tem de ser DESFEITA.
    // TST-003 sai de `preparada` promovivel, mas o dossie nao tem historico companheiro —
    // ao sair de `FASES_ISENTAS` isso vira reprovacao real de `validateResearch`. Antes do
    // conserto de OP-530 o retorno de `validateResearch` era descartado e este cenario
    // gravava `migrada` mesmo com o repositorio invalido.
    escrever([
      linha("TST-001", "research", "migrada", "research/evidencias/brain/TST-001/evidencia.md"),
      linha("TST-003", "obsidian", "preparada", dossie("TST-003", { historia: false })),
    ]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-003" }), (e) => e.code === "PROMOCAO_INVALIDA");
    const posGuarda = fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8");
    const linhaTst003 = posGuarda.split(String.fromCharCode(10)).find((l) => l.includes("TST-003"));
    assert.match(linhaTst003, /\| preparada \|/, "reprovado pelo validador, TST-003 tem de VOLTAR a preparada");
    assert.match(linhaTst003, /\| obsidian \|/, "a escrita desfeita tem de restaurar origem_atual tambem");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// PORTAO 2 (`DOSSIE_DIVERGE`), a cobertura que faltava — OP-579, achado 2 de RC-T-128.
//
// O portao vive atras de `if (/^C-[0-9]+$/.test(entityId))`, e o caso acima so usa `TST-NNN`:
// nenhuma daquelas entidades casa com o padrao, entao `comparePreparedClaim` nunca era chamada
// de dentro de `promoteEntity` em teste — nem no vermelho nem no verde. Ate 2026-08-31 quem
// exercitava a recusa era uma execucao ad-hoc contra `C-073` em producao; o dossie de `C-073`
// foi consertado em 03/set e com ele desapareceu o unico caso que a demonstrava.
//
// Por isso este bloco atravessa o portao NAS DUAS DIRECOES. So a recusa nao bastaria: um portao
// que recusa tudo tambem passa num teste que so mede recusa, e o caso convergente e o que prova
// que `comparacao.aplicavel` chega a `true` e que o verde passa POR DENTRO da comparacao.
test("portao 2 de promote: dossie que diverge do legado e recusado, e o convergente atravessa", () => {
  const { promoteEntity } = require("../ferramentas/migrar.js");
  const semear = (root) => {
    fs.mkdirSync(path.join(root, "obsidian", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    // Mesma fixture do caso de preparacao logo abaixo: a COPIA vem da raiz legada real, e o
    // destino fica em `obsidian/` para exercitar que a ferramenta resolve as duas raizes.
    fs.copyFileSync(caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md"), path.join(root, "obsidian", "brain", "REGISTRY.md"));
    const ownership = path.join(root, "research", "migracao", "propriedade.md");
    fs.writeFileSync(ownership, [
      "---", "id: propriedade:test", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-05", "atualizado_em: 2026-08-05", "---", "",
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|", "", "## Regras da tabela", "", "Teste.", "",
    ].join(String.fromCharCode(10)), "utf8");
    createHistory(ownership, { motivo: "fixture de teste do manifesto de propriedade, criada pelo proprio caso", papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-05", root });
    // `prepareClaim` e quem grava os tres digests legados no dossie: sao eles que
    // `comparePreparedClaim` confere. Escrever a linha a mao pularia o objeto do teste.
    assert.equal(prepareClaim({ projectRoot: root, claimId: "C-046", statementType: "resultado_computacional", rigor: "R1", originality: "nao_avaliada", supportModes: ["evidencia_computacional"] }).ok, true);
    return ownership;
  };
  const argsOk = { ator: "arquiteto", motivo: "causa declarada com mais de trinta caracteres para passar na guarda" };

  // --- recusa: o REGISTRY deriva DEPOIS da preparacao, e `legado_registry_sha256` para de bater
  const rootRuim = fs.mkdtempSync(path.join(os.tmpdir(), "promote-portao2-ruim-"));
  try {
    const ownership = semear(rootRuim);
    fs.appendFileSync(path.join(rootRuim, "obsidian", "brain", "REGISTRY.md"), String.fromCharCode(10));
    const antes = fs.readFileSync(ownership, "utf8");
    assert.throws(() => promoteEntity({ ...argsOk, projectRoot: rootRuim, entityId: "C-046" }), (e) => e.code === "DOSSIE_DIVERGE" && /REGISTRY mudou/.test(e.message));
    assert.equal(fs.readFileSync(ownership, "utf8"), antes,
      "o portao 2 recusa ANTES de escrever: o ledger tem de sair byte a byte identico");
  } finally {
    fs.rmSync(rootRuim, { recursive: true, force: true });
  }

  // --- convergente: o portao e atravessado, e `aplicavel` prova que ele foi de fato consultado
  const rootBom = fs.mkdtempSync(path.join(os.tmpdir(), "promote-portao2-bom-"));
  try {
    const ownership = semear(rootBom);
    const feito = promoteEntity({ ...argsOk, projectRoot: rootBom, entityId: "C-046" });
    assert.equal(feito.comparacao.aplicavel, true, "C-046 casa com ^C-[0-9]+$: o portao 2 TEM de ter sido consultado");
    assert.equal(feito.comparacao.ok, true);
    assert.deepEqual(feito.comparacao.issues, []);
    const linha = fs.readFileSync(ownership, "utf8").split(String.fromCharCode(10)).find((l) => l.includes("C-046"));
    assert.match(linha, /\| migrada \|/);
    assert.match(linha, /\| research \|/);
  } finally {
    fs.rmSync(rootBom, { recursive: true, force: true });
  }
});

test("preparacao de claim exige classificacao e compara shadow read sem mudar autoridade", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-migration-"));
  try {
    fs.mkdirSync(path.join(root, "obsidian", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    // A COPIA vem da raiz legada real (`legacy/` hoje); o DESTINO fica em `obsidian/` de
    // proposito, porque o sandbox existe para exercitar que a ferramenta resolve as duas
    // raizes. Literal na origem foi o que quebrou este teste entre 18 e 21/ago (`OP-317`).
    fs.copyFileSync(caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md"), path.join(root, "obsidian", "brain", "REGISTRY.md"));
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), [
      "---", "id: propriedade:test", "tipo_documento: governanca.protocolo", "estado_documental: ativo", "autoria: Guilherme Farias Lima",
      "criado_em: 2026-08-05", "atualizado_em: 2026-08-05", "---", "",
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|", "", "## Regras da tabela", "", "Teste.", "",
    ].join("\n"));
    createHistory(path.join(root, "research", "migracao", "propriedade.md"), {
      motivo: "fixture de teste do manifesto de propriedade, criada pelo proprio caso de teste",
      papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-05", root,
    });
    const prepared = prepareClaim({ projectRoot: root, claimId: "C-046", statementType: "resultado_computacional", rigor: "R1", originality: "nao_avaliada", supportModes: ["evidencia_computacional"] });
    assert.equal(prepared.ok, true);
    // OP-628: ok sozinho nao acusa deriva de historico, que e aviso.
    const validation = validateResearch(root);
    assert.equal(validation.ok, true);
    assert.deepEqual(validation.warnings, []);
    const { readEntries } = require("../ferramentas/historico");
    const entries = readEntries(path.join(root, "research", "migracao", "propriedade.log.md"));
    assert.equal(entries.length, 2);
    assert.equal(entries.at(-1)[3], "migrar.js prepare-claim C-046");
    assert.equal(entries.at(-1)[6], require("node:crypto").createHash("sha256")
      .update(fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md")))
      .digest("hex").slice(0, 12));
    const ownership = fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8");
    assert.match(ownership, /\| C-046 \| obsidian \| research\/evidencias\/brain\/C-046\/evidencia\.md \| preparada \|/);
    fs.appendFileSync(path.join(root, "obsidian", "brain", "REGISTRY.md"), "\n");
    const diverged = comparePreparedClaim({ projectRoot: root, claimId: "C-046" });
    assert.equal(diverged.ok, false);
    assert(diverged.issues.some((issue) => issue.includes("REGISTRY mudou")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// A quarta raiz. `fontes-legadas/` guarda as 547 origens declaradas no manifesto, e existe para
// que `legacy/` possa ser apagada sem que a regra de `propriedade.js` (a origem tem de existir e
// bater o hash) perca o objeto que confere. Ate 2026-08-26 `normalizeWikiTarget` conhecia so
// `research/`, `obsidian/` e `legacy/`, entao wikilink para a raiz nova resolvia relativo ao
// arquivo que o cita e nunca fechava — `AGENTS.md` declarava isso como limitacao conhecida.
test("wikilink para fontes-legadas resolve como raiz de projeto", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-fontes-"));
  try {
    fs.mkdirSync(path.join(root, "fontes-legadas", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "evidencias"), { recursive: true });
    fs.writeFileSync(path.join(root, "fontes-legadas", "brain", "REGISTRY.md"), "origem preservada");

    const doc = (corpo) => [
      "---", "id: C-777", "tipo_documento: evidencia.dossie", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-26", "atualizado_em: 2026-08-26",
      "---", "", "# C-777 — dossie de teste", "", corpo, "",
    ].join("\n");
    const alvo = path.join(root, "research", "evidencias", "C-777.md");
    const log = alvo.replace(/[.]md$/, ".log.md");
    const historico = [
      "# Historico", "", "## Entradas", "",
      "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
      "|--:|------|-------|--------|--------------|--------|---------------|", "",
    ].join("\n");

    // a raiz nova resolve, e o wikilink nao vira erro
    fs.writeFileSync(alvo, doc("Origem em [[fontes-legadas/brain/REGISTRY.md]]."));
    fs.writeFileSync(log, historico);
    const bom = validateResearch(root);
    assert.equal(bom.issues.filter((i) => /Wikilink nao resolvido/.test(i)).length, 0,
      "wikilink para a quarta raiz tem de resolver: " + JSON.stringify(bom.issues));

    // e o portao continua acusando alvo que nao existe de verdade, sob a mesma raiz
    fs.writeFileSync(alvo, doc("Origem em [[fontes-legadas/brain/NAO-EXISTE.md]]."));
    const ruim = validateResearch(root);
    assert.equal(ruim.issues.filter((i) => /Wikilink nao resolvido/.test(i)).length, 1,
      "a raiz nova nao pode virar passe livre");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("OP-120 e OP-465: wikilink em codigo literal nao e resolvido", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-literal-"));
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), [
      "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-28", "atualizado_em: 2026-08-28", "---", "",
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|", "",
    ].join("\n"));
    const doc = path.join(root, "research", "literal.md");
    fs.writeFileSync(doc, [
      "---", "id: DOC-LITERAL", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-28", "atualizado_em: 2026-08-28", "---", "",
      "Inline: `[[nao-existe-inline]]`.", "", "```text", "[[nao-existe-fence]]", "```", "",
      "    [[nao-existe-indentado]]", "", "Referencia real: [[nao-existe-prosa]].", "",
    ].join("\n"));
    const issues = validateResearch(root).issues.filter((issue) => issue.includes("Wikilink nao resolvido"));
    assert.deepEqual(issues.map((issue) => issue.match(/\[\[.*?\]\]/)[0]), ["[[nao-existe-prosa]]"]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// OP-755 (T-192): evento de tarefa e historico `.log.md` sao append-only. Um wikilink quebrado
// ali nao tem canal de correcao — reescrever o arquivo e proibido —, e em 2026-09-23 isso deixou
// o preflight vermelho para sempre com 5 falso-positivos. A isencao vale so para esses dois
// portadores: o mesmo link quebrado em documento comum continua acusado.
test("OP-755: wikilink quebrado em evento de tarefa e em .log.md nao e acusado; em .md comum e", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-append-only-"));
  try {
    const cabecalho = (id, tipo) => [
      "---", `id: ${id}`, `tipo_documento: ${tipo}`, "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-09-23", "atualizado_em: 2026-09-23", "---", "",
    ];
    const escrever = (rel, linhas) => {
      const alvo = path.join(root, ...rel.split("/"));
      fs.mkdirSync(path.dirname(alvo), { recursive: true });
      fs.writeFileSync(alvo, linhas.join("\n"));
    };
    escrever("research/comum.md", [...cabecalho("DOC-COMUM", "governanca.protocolo"),
      "Link real: [[nao-existe-comum]].", ""]);
    escrever("research/tarefas/T-999/eventos/000001-tarefa-criada.md", [...cabecalho("EV-999-1", "operacao.evento"),
      "Motivo cita [[nao-existe-evento]] sem crase.", ""]);
    escrever("research/oportunidades/OP-999-teste.log.md", [...cabecalho("HIST-OP-999", "governanca.historico"),
      "Motivo cita [[nao-existe-log]] sem crase.", ""]);
    const acusados = validateResearch(root).issues
      .filter((issue) => issue.includes("Wikilink nao resolvido"))
      .map((issue) => issue.match(/\[\[.*?\]\]/)[0])
      .sort();
    assert.deepEqual(acusados, ["[[nao-existe-comum]]"],
      "so o documento comum pode ser acusado: " + JSON.stringify(acusados));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// A armadilha de sequenciamento, medida por revisao adversarial em 2026-08-26: `relativoLegado`
// devolvia `legacy/...` enquanto a pasta existisse, e `migrar.js` grava esse valor em
// `origem_legada` no manifesto. Um `prepare-claim` rodado ANTES da exclusao plantava linha que
// `propriedade.js` reprovaria no dia seguinte, derrubando o preflight inteiro.
test("caminho GRAVADO aponta para a raiz duravel; caminho LIDO aponta para a raiz viva", () => {
  const { caminhoLegado, raizDuravel, raizLegada, relativoLegado } = require("../../lib/legado");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "legado-duravel-"));
  try {
    // as duas raizes coexistem, que e o estado do repositorio hoje
    fs.mkdirSync(path.join(root, "legacy", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "fontes-legadas", "brain"), { recursive: true });
    fs.writeFileSync(path.join(root, "legacy", "brain", "REGISTRY.md"), "conteudo");
    fs.writeFileSync(path.join(root, "fontes-legadas", "brain", "REGISTRY.md"), "conteudo");
    // este so existe do lado que vai sumir: nao ha copia declarada
    fs.writeFileSync(path.join(root, "legacy", "brain", "SO-NO-LEGADO.md"), "conteudo");

    // a raiz viva continua sendo `legacy` — a leitura de hoje nao muda
    assert.equal(raizLegada(root), "legacy");
    assert.match(caminhoLegado(root, "brain", "REGISTRY.md").split(path.sep).join("/"), /\/legacy\/brain\/REGISTRY[.]md$/);

    // o que se GRAVA aponta para a copia que sobrevive
    assert.equal(relativoLegado(root, "brain", "REGISTRY.md"), "fontes-legadas/brain/REGISTRY.md");
    assert.equal(raizDuravel(root, "brain", "REGISTRY.md"), "fontes-legadas");

    // sem copia declarada, gravar `fontes-legadas` seria mentira: aponta para onde ele mora
    assert.equal(relativoLegado(root, "brain", "SO-NO-LEGADO.md"), "legacy/brain/SO-NO-LEGADO.md");

    // e depois da exclusao os dois convergem, sem ninguem reescrever nada
    fs.rmSync(path.join(root, "legacy"), { recursive: true, force: true });
    assert.equal(raizLegada(root), "fontes-legadas");
    assert.equal(relativoLegado(root, "brain", "REGISTRY.md"), "fontes-legadas/brain/REGISTRY.md");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

## research/governanca/protocolos/claim-nativo.md

---
id: research.protocolo.claim-nativo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Claim nativo — criar claim que não nasceu do legado

Este protocolo é o único rito para um claim que **não tem linha no `REGISTRY` legado**. O único
rito de entrada que existia, [[research/governanca/protocolos/migracao-entidade.md]], trata
entidade que já está no legado, e continua sendo o único para ela. Os dois não se misturam: um
dossiê que tem `legado_id` é migração; um que não tem é nativo.

Ele só **acrescenta** passos. Nenhuma das quatro condições de `AGENTS.md` §2.5 é dispensada ou
reescrita aqui, e a conferência de propriedade de [[research/migracao/propriedade.md]] não muda.
Este arquivo é norma de governança (nível 2, [[research/governanca/PAPEIS.md]] §7, que fixa nível
3 para `AGENTS.md`, `escalada-ao-dono.md` §1 e `DEC-009` e nível 2 para o resto de
`research/governanca/`): mudá-lo exige tarefa com critério de morte, parecer de mérito e
conformidade, como qualquer protocolo. **Este protocolo, a guarda do §11 e o conserto de
`projetar.js` entram no mesmo ato de instalação**: sem a guarda, o §10 seria promessa sem código.

## 1. O que é um claim nativo, e como se lista

Claim nativo é o dossiê `research/evidencias/brain/C-NNN/evidencia.md` **sem** o campo
`legado_id`. Para listar:

```bash
grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md
```

Medido em 2026-11-24 (GNU grep 3.0): 76 dossiês `C-*`, 76 com `legado_id`, **0** nativos. O
controle positivo da mesma varredura (`grep -l -E '^legado_id:' …`) reencontra os 76. A saída
vazia do primeiro comando é o estado de hoje, não uma ausência a ser tomada como garantia: conte
o denominador sempre. Esta listagem **é** o registro dos nativos; não existe segundo ledger.
`legado_id` não é salvo-conduto: a guarda do §11 (K1) reprova dossiê cujo `legado_id` difere da
pasta ou cujo ID não está no `REGISTRY` legado nem em `propriedade.md`.

## 2. Raiz e ID

- **Raiz:** `research/evidencias/brain/`. Quatro ferramentas trazem o caminho escrito no código
  (`git grep -n -E 'evidencias/brain' -- research/ferramentas` acha `migrar.js`, `projetar.js`,
  `projetar-espinha.js` e `sobrepor-nota.js`, esta na allowlist de dossiê), e a rota
  `/api/brain/claims/(C-\d+)/doc` de `brain.js` só atende ID no formato `C-NNN`; outra raiz ou
  outro prefixo seria mudança de ferramenta, que o rito não precisa.
- **Namespace:** o mesmo `C-NNN`, continuando a numeração. A origem do claim se reconhece pela
  **ausência** de `legado_id`, não pelo prefixo. A única colisão possível é com um claim do
  `REGISTRY` legado, e ela é conferida no passo 6 e excluída: o `REGISTRY` tem 80 claims, o maior
  é `C-112`, e `git log -1 -- fontes-legadas/brain/REGISTRY.md` devolve o commit `e11181c3` de
  2026-08-26: nenhum commit posterior altera o arquivo, e a pasta que o escrevia (`legacy/`) saiu
  do repositório nesse dia (`AGENTS.md` §4).
- **Quem atribui, sem colisão:** o integrador que cria, e só ele, **reservando a pasta**. O ID é
  `max(C-NNN em research/evidencias/brain/, C-NNN no REGISTRY) + 1`, e a reserva é um `mkdir`
  **sem `-p`**: se a pasta já existe, o `mkdir` falha e outro ator tomou o número — recalcule. No
  Windows PowerShell 5.1, `New-Item -ItemType Directory` e `mkdir` **também falham** quando a
  pasta existe (medido por `RC-T-300`); só `-Force` os torna idempotentes, e por isso `-Force`
  e `mkdir -p` são **proibidos** na reserva.
  **Escopo da reserva:** vale para **uma árvore de trabalho**. Duas worktrees ou clones
  distintos não se enxergam, e o `mkdir` de cada um tem sucesso com o mesmo número; a colisão só
  aparece no merge. O rito não resolve isso — hoje há uma árvore. Pasta **vazia órfã** (reservada
  e não preenchida) é removida ou reutilizada **no mesmo ato**, nunca deixada para o ator seguinte.
- **Hoje o próximo é `C-113`**, e só vale se os comandos do passo 6 disserem o mesmo no instante
  da criação.

## 3. Propriedade — não há linha em `propriedade.md`

O dossiê nativo **não** ganha linha em `research/migracao/propriedade.md`. Três razões medidas
(`research/tarefas/T-300/outbox/resultado.md`, §1):

1. `validateOwnership` exige `origem_legada` e `hash_legado` em **toda** fase; uma linha para claim
   nativo teria de declarar uma origem que não existe, e o conferidor aceita qualquer arquivo
   existente com hash certo — uma linha apontando o `REGISTRY` para um ID que ele não contém, ou o
   próprio dossiê para si mesmo, passa. Aceitar o que o conferidor aceita seria **declarar origem
   legada falsa**: justamente o dual-write que a propriedade existe para impedir.
2. Na fase `migrada`, com o dossiê como a própria origem, cada acréscimo legítimo ao dossiê
   mudaria o hash e reprovaria o portão (`origem legada mudou depois do hash registrado`).
3. **`C-020` não é precedente de nativo.** Ele tem `legado_id: C-020` e linha no `REGISTRY`
   (`grep -c -E '^\| C-020 ' fontes-legadas/brain/REGISTRY.md` → 1), e não tem linha em
   `propriedade.md` (→ 0): é uma **anomalia conhecida** (`OP-007`, `T-175`), isto é, claim
   legado cuja linha de propriedade nunca foi criada. Não use `C-020` como modelo; a guarda do §11
   trata a ausência de linha com `legado_id` ausente do `REGISTRY` como achado (K1).

O que declara a autoridade é o próprio dossiê (`origem_claim: nativa` no cabeçalho) e a
**exclusão ativa** do passo 6: o ID não está no `REGISTRY` e não está em `propriedade.md`. Quem
quiser dar linha de propriedade a nativo no futuro precisa mudar `propriedade.js`, que é decisão
de norma e não deste rito.

Efeitos medidos, que o rito aceita e declara:

- O nativo **não aparece** em `fronteiras.md` e `objetivos.md` de `projetar-espinha.js`, as
  projeções que alimentam o planejador e o diretor (`RC-T-300` achado 5): `projetar-espinha.js` só lê dossiê com linha em
  `propriedade.md` e seção `Estado legado`. O claim existe e não é visto por quem decide a fila;
  ver o nativo exige ler `graph.json`/`index.md` ou listar com o comando do §1.
- Ele **entra** em `graph.json` e `index.md` de `projetar.js` como `so_research` (e, sem o conserto
  de uma linha de `projetar.diff.txt`, derruba `renderHtml`).
- `validateCriticalReviews` (`validar.js`) só confere entidade com linha em `propriedade.md`, então
  **não alcança** o nativo: parecer `bloqueante` aberto contra ele só é conferido por
  `revisao-critica.js bloqueios`, a cada promoção.
- Os campos `origem_claim`, `tarefa_origem`, `parecer_merito`, `conformidade_evento`,
  `ator_executor`, `ator_critico`, `ator_criacao` e `rascunho_sha256` não estão em
  `research/schemas/`: a lacuna de schema fica registrada como oportunidade, e a guarda do §11 é
  hoje a única que os lê.

## 4. Quem cria, e quando

**O `revisor-integrador`**, em ato posterior à aceitação da entrega e distinto dela. O ator que
cria (`ator_criacao`) é diferente do executor **e** do crítico — as mesmas exclusões da
condição 4. Dois momentos, e o primeiro **não cria claim**:

1. **Candidato.** A tarefa que produz o resultado entrega, na `outbox/`, `evidencia.md` no molde
   do §9, com `<N>` no lugar do ID (o executor não escolhe ID e não escreve em
   `research/evidencias/`). O parecer de mérito cobre o enunciado **e a classificação** e declara
   a entrega *candidato a claim nativo*. O integrador aceita (`accept_delivery`) e nomeia, no
   `--reason`, as quatro condições (§5). Isto certifica a barra naquele dia; não cria nada.
2. **Criação.** Passos do §6, que **reconferem** as condições no instante da criação.

## 5. As quatro condições, nomeadas por evento ou parecer

Cada uma aparece no dossiê (campo do cabeçalho) e na entrada 1 do histórico, com o comando:

| condição de `AGENTS.md` §2.5 | prova exigida | onde fica registrada |
|---|---|---|
| 1. artefato regenerável | script + comando + saída reexecutados pelo criador; `sha256` (LF) do código e da saída iguais aos declarados | seção `Proveniência e reprodução` e histórico |
| 2. nenhum parecer bloqueante aberto | `node research/ferramentas/revisao-critica.js bloqueios`, **no instante da criação**, com denominador (a linha final `N entidade(s) bloqueada(s)`), controle positivo (um alvo bloqueado conhecido aparece na saída) e a conferência de que nenhuma chave é a tarefa de origem nem as de que ela depende | histórico |
| 3. parecer de mérito de ator distinto | `parecer_merito: RC-T-X`, com `alvo_entidade: T-X`, ator ≠ executor ≠ criador, e cobrindo a classificação | `parecer_merito`, `ator_critico` |
| 4. conformidade | o evento de `accept_delivery` do integrador, ator ≠ crítico e ≠ executor | `conformidade_evento`, `ator_criacao` |

## 6. Passos da criação

Todos os comandos na raiz do repositório. Ausência é sempre afirmada com motor, denominador e
controle (`AGENTS.md` §2.10): `grep` é GNU grep 3.0 e **nunca** com `-i` e `-F` juntos.

1. Reconfira a condição 1: reexecute o script do artefato e compare `sha256` (LF) do código e da
   saída com os declarados.
2. Reconfira a condição 2 (tabela do §5). Parecer `bloqueante` aberto contra a tarefa de origem
   ou contra uma tarefa de que ela depende: **pare**.
3. Reconfira as condições 3 e 4: o parecer e o evento existem, os três atores são distintos, e
   nenhum achado `maior` ou `bloqueante` do parecer está aberto. Confira o evento de aceite por
   `node research/ferramentas/tarefas.js verify --root research/tarefas --id <T-X>`: a saída tem
   de ser `status concluida` com o denominador `events N`; cadeia adulterada sai como
   `EVENT_CHAIN_CORRUPT` (`RC-T-300-r2` achado 4). Isto é condição da criação, não do preflight.
4. Confira o rigor (§8): `R0`, `R1` e `R2` **não entram**; só `R3` e `R4`. Candidato abaixo de
   `R3` **para aqui**: fica na `outbox/` (ou em estudo) e não ganha ID nem pasta.
5. Calcule o ID e **reserve a pasta**:
   ```bash
   ls research/evidencias/brain | grep -E '^C-[0-9]+$' | sed 's/^C-//' | sort -n | tail -1
   grep -o -E '^\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md | sed -E 's/^\| C-([0-9]+) $/\1/' | sort -n | tail -1
   grep -c -E '^\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md
   mkdir research/evidencias/brain/C-<N>
   ```
   O terceiro comando é o denominador do segundo (80 hoje). Se o `mkdir` falhar, recalcule.
6. Exclua o dual-write — as duas saídas têm de ser **zero**, e o controle positivo é o mesmo
   comando com `C-112`, que tem de dar 1 em cada arquivo:
   ```bash
   grep -c -E '^\| C-<N> ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md
   grep -c -E '^\| C-112 ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md
   ```
7. Grave `research/evidencias/brain/C-<N>/evidencia.md` a partir de `outbox/evidencia.md`
   (bytes da `outbox/`), aplicando **somente** as edições do §7. Preencha `rascunho_sha256` com
   o `sha256` (LF) do `outbox/evidencia.md` antes de editar.
8. Crie o histórico no mesmo ato:
   ```bash
   node research/ferramentas/historico.js criar research/evidencias/brain/C-<N>/evidencia.md \
     --papel revisor-integrador --origem "T-X (RC-T-X); ator_criacao <ator>" \
     --motivo "<causa: claim nativo criado porque as condicoes 1 a 4 conferem, com os comandos do passo 1 a 3; ID reservado pelo passo 5; edicoes do passo 7 listadas com achado>"
   ```
   O `motivo` cita o comando e a saída de cada condição e lista cada edição do §7(2) com o
   achado que a ditou. `"atualiza documento"` não é motivo.
9. `npm run research:preflight` tem de passar. Se falhar por algo que **este ato** produziu,
   conserte; se não houver conserto, remova **somente** a pasta criada por este ato e registre
   por oportunidade (`oportunidades.md`). Falha que já existia antes do ato não é do ato.
10. Fechamento: a oportunidade de origem se move como o papel do integrador manda (item 10).

## 7. O que se pode e o que não se pode mudar na criação

Permitido, e só isto:

1. **Mecânico:** `id`, `alvo` e `relacoes.apoia` (âncora do próprio dossiê), título, bloco
   `[!afirmacao]` com o block ID, `estado_documental`, e os campos de proveniência do molde.
2. **Conserto ditado pelo parecer:** achado `menor` cujo **Menor conserto** está escrito no
   parecer. Cada edição cita o achado (`RC-T-X achado N`) na entrada de histórico. Achado
   `maior` ou `bloqueante`: não se edita, **devolve-se** (nova entrega, novo parecer).
3. **Seção de criação** acrescentada ao fim de `Proveniência e reprodução`.

Proibido: qualquer mudança em enunciado, escopo, números, `tipo_enunciado`, `estado_epistemico`,
`rigor`, `originalidade` ou `modo_sustentacao` (isso é julgamento do crítico, e o integrador não
refaz o mérito: `revisor-integrador.md` §11). O `rascunho_sha256` e o `digest_depois` da entrada 1
deixam o diff antes/depois reproduzível por qualquer um.

## 8. Rigor e estado documental

`revisor-integrador.md` §5 (linha "É proibido integrar R0/R1/R2 na superfície canônica, mesmo com
red team completo"): **R0, R1 e R2 não entram em `research/evidencias/brain/`**, em nenhum
`estado_documental` — `rascunho` não tira o dossiê da superfície (medido: dossiê em `rascunho` passa
`validar.js` e aparece como `so_research` em `graph.json`). Só **R3 e R4** nascem, com
`estado_documental: ativo`. Candidato R2 permanece na `outbox/` ou em estudo. Se R2 pode ter
dossiê-rascunho em `brain/` é **pergunta aberta** (`OP-1002`), não regra deste rito; este
protocolo não abre esse canal. Passar de `em_revisao` a `ativo` é **promoção** e paga a barra
inteira de novo. `originalidade` nasce `nao_avaliada` e só decisão humana, após busca de
precedência, a muda. A regra vale para claim **nativo**; dossiê legado já em `brain/` (muitos R2,
fase `preparada`) segue sob `migracao-entidade.md`.

## 9. Molde do cabeçalho

```yaml
---
id: EVD-A-BRAIN-C-<N>
tipo_documento: evidencia.dossie
estado_documental: ativo          # so R3/R4 entram (§8)
autoria: Guilherme Farias Lima
criado_em: AAAA-MM-DD
atualizado_em: AAAA-MM-DD
alvo: "[[research/evidencias/brain/C-<N>/evidencia.md#^A-BRAIN-C-<N>]]"
tipo_enunciado: <valor canonico>
estado_epistemico: <valor canonico>
rigor: <R3|R4>
originalidade: nao_avaliada
modo_sustentacao: [<valores canonicos>]
origem_claim: nativa
tarefa_origem: T-X
parecer_merito: RC-T-X
conformidade_evento: research/tarefas/T-X/eventos/NNNNNN-tarefa-transicao.md
ator_executor: <ator>
ator_critico: <ator>
ator_criacao: <ator>
rascunho_sha256: <sha256 (LF) de outbox/evidencia.md antes das edicoes>
relacoes:
  apoia:
    - "[[research/evidencias/brain/C-<N>/evidencia.md#^A-BRAIN-C-<N>]]"
---
```

O corpo segue [[research/schemas/evidencia.schema.md]] (sete seções obrigatórias) e abre com o
bloco de afirmação, que é o callout `[!afirmacao]` do Obsidian (citação com `>` na frente),
com o título `A-BRAIN-C-<N> — <tipo_enunciado>` e terminado em `^A-BRAIN-C-<N>`. A linha não é
escrita aqui na forma literal porque o `validar.js` a tomaria por afirmação real e reprovaria
este protocolo por falta de dossiê; o modelo é o de qualquer dossiê de `research/evidencias/brain/`.
O dossiê **não** carrega `legado_id` nem seção `Estado legado`: não há legado a transcrever.

## 10. O que o rito não faz

- Não cria a linha de `propriedade.md`, não migra, não promove, não declara originalidade.
- Não dispensa nem substitui nenhuma das quatro condições; um dossiê nativo criado fora deste
  rito não passa a barra por existir em `brain/`, e o preflight o reprova se lhe faltar a
  proveniência do §9 (§11). O que a guarda não alcança é falsificação coerente (§11, último
  parágrafo).
- Não abre canal para R2 em `brain/` (`OP-1002`).
- Não resolve retratação de claim nativo: retratação continua sendo mudança na superfície e paga
  a barra do §2.5.
- Número já visto por preflight verde não se reusa: conserto de claim criado é nova entrada no
  histórico, e desistência é retratação, não remoção.

## 11. Guarda de código (obrigatória, instalada com este protocolo)

`research/ferramentas/guardas-superficie.js` carrega a guarda `(d) claims nativos`, e **o
preflight confere** (`npm run research:preflight` roda `guardas-superficie.js` depois de
`validar.js`). Ela reprova:

- dossiê sem `legado_id` a que falte qualquer campo do §9, com `origem_claim` diferente de
  `nativa`, `id`/`alvo`/block ID fora do padrão, ID no `REGISTRY` ou em `propriedade.md`, ou
  `rigor` diferente de `R3`/`R4` em **qualquer** `estado_documental`;
- **K1:** dossiê com `legado_id` diferente da pasta, ou cujo ID não está no `REGISTRY` nem em
  `propriedade.md` (nativo disfarçado de legado);
- **K2:** `conformidade_evento` que não exista, que não esteja em `research/tarefas/<tarefa_origem>/eventos/`,
  cujo `estado_destino` não seja `concluida` ou cujo `tarefa_id` não seja `tarefa_origem` (o evento de
  criação da tarefa não serve);
- parecer inexistente ou com `alvo_entidade` diferente da tarefa, e três atores não distintos.

Cada regra tem teste (`research/testes/claims-nativos.test.js`, saído de
`outbox/codigo/teste-claims-nativos.js`), inclusive o controle **K3**: o fixture conforme passa
limpo com 1 nativo contado, o que prova que K1 e K2 reprovam pela regra e não por fixture quebrado.

A guarda confere **presença e coerência** do que o §9 manda escrever, **não a verdade** dele: um
agente que forje um evento `concluida` de outra tarefa com `tarefa_id` certo, ou invente um
parecer com o `alvo_entidade` certo, passa; o mérito continua do parecer e a conformidade do
integrador. Ela fecha a edição silenciosa e a omissão, não a falsificação.

## research/evidencias/brain/C-113/evidencia.md

---
id: EVD-A-BRAIN-C-113
tipo_documento: evidencia.dossie
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-26
atualizado_em: 2026-11-26
alvo: "[[research/evidencias/brain/C-113/evidencia.md#^A-BRAIN-C-113]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: apoiado
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - referencia_primaria
  - evidencia_computacional
origem_claim: nativa
tarefa_origem: T-301
parecer_merito: RC-T-301
conformidade_evento: research/tarefas/T-301/eventos/000009-tarefa-transicao.md
ator_executor: cientista-t301
ator_critico: critico-t301
ator_criacao: integrador-t301
rascunho_sha256: 7471995022f6ade12cf66c0398fdee2d1d0260d6c0ebcc0cbba0d6e099ff7854
relacoes:
  apoia:
    - "[[research/evidencias/brain/C-113/evidencia.md#^A-BRAIN-C-113]]"
---

# C-113 — forma fechada do ruído de Kummer de P-007 (dossiê nativo, rigor R3 como afirmação condicional)

> [!afirmacao] A-BRAIN-C-113 — afirmacao_condicional
> **Forma fechada do ruído de Kummer (condicional a Sander, Crelle 430, Teorema 3):** para `θ_1, …, θ_k` racionais em `(0,1)` de soma 1, `C(N) → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)` quando `N → ∞` em `Mℤ`, limite sem taxa
> Evidência: [[research/evidencias/brain/C-113/evidencia.md]]
^A-BRAIN-C-113

> **Origem.** Dossiê criado pelo rito de `research/governanca/protocolos/claim-nativo.md` a partir do candidato aceito de `T-301` (`research/tarefas/T-301/outbox/evidencia.md`, revisão R3 de `EVD-RASCUNHO-T-299`). Não tem `legado_id` nem linha em `propriedade.md` (`claim-nativo.md` §3). As edições feitas na criação estão na seção "Criação pelo rito de claim nativo", ao fim de "Proveniência e reprodução".
>
> **Mudanças em relação a `EVD-RASCUNHO-T-299`:** reprodução numérica (4 escalas, 7 configurações) acrescentada; lacuna L1 tratada (sem errata achada, parcial); correções de `RC-T-299` aplicadas (`N^(1/2−c/64)`, sem "três atores independentes", `tipo_enunciado` coerente, P1 fora, `Node` em ambiente, varredura de bloqueantes); rito de claim nativo existe agora e foi lido.

## Enunciado-alvo

Sejam `k ≥ 2` e `θ_1, …, θ_k` racionais em `(0,1)` com `Σ θ_j = 1`; seja `M` o menor inteiro positivo com `Mθ_j ∈ ℤ` para todo `j`; para `N ∈ Mℤ_{>0}` seja `x_j = θ_j N` e

`C(N) := N^(−1/2) · Σ_{p ≤ √N, p primo} v_p( N! / (x_1! ⋯ x_k!) ) · ln p`.

Então, quando `N → ∞` em `Mℤ`,

`C(N) → (k−1)/2 − ζ(1/2) · ( Σ_j √θ_j − 1 )`.

Condicional a: (a) Sander, J. reine angew. Math. 430 (1992), Teorema 3, **tomado como publicado**, com a uniformidade em `σ` **lida da prova** (não enunciada) por leitores nomeados em `prova.md` §4; (b) o teorema dos números primos e os resultados de livro-texto de `prova.md` §4. O `δ` de `H(x) = O(N^(1/2−δ))` é **não efetivo**: o enunciado é um limite, sem taxa.

## Escopo

`θ_j` racionais fixos; `N` múltiplo de `M`; limite, sem taxa. Não cobre `θ_j` irracional, nem a identidade de quantidades com a de `C-091` (`ln A_n/√(2n)`; `OP-1000`), nem originalidade. Casos particulares: `k = 2`, `θ = (1/2,1/2)` dá `1/2 + η(1/2) = 1,1048986`; central com `k` partes iguais dá `(k−1)/2 − ζ(1/2)(√k − 1)`.

## Evidências

1. **Demonstração (rascunho, com caixas-pretas):** `research/tarefas/T-301/outbox/prova.md` (revisão de `PROVA-T-299`), cadeia de 7 passos, cada um com fonte. Peças: Teorema A, redução e Cor. A1/A2 (`RES-T-288` §3–4, parecer `RC-T-288`); H1\* por Sander Teorema 3 (`RES-T-298` §5, parecer `RC-T-298`, com as três correções); composição revista por `RC-T-299` (seis menores, nenhum bloqueante), cujas correções entram em `prova.md`.
2. **Fonte primária lida:** Sander, Crelle 430, pp. 2, 13 a 16, pelos leitores e páginas de `prova.md` §4 `[LIDO — por RC-T-298 pp. 13–16, executor de T-299 pp. 14–16, RC-T-299 pp. 2, 13–16; sha256 do PDF d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6; esta tarefa NÃO releu]`. Lemas 1–8, Teorema 2 e Karatsuba: caixa-preta.
3. **Reprodução numérica nova (T-301):** `research/tarefas/T-301/outbox/codigo/reproduzir-forma.js`, saída em `tabelas/reproduzir-forma.saida.txt` e agregado `tabelas/resumo-por-escala.tsv`; `v_p` por dígitos de Kummer (independente do `g` de `T-288`/`T-299`). 7 configurações (`θ = 1/2, 2/5, 3/7, 4/9`; `k = 3` `1:3:5`; `k = 4` `5:7:11:13`; `k = 5` central), 4 escalas (`N ≈ 10^10, 10^12, 10^14, 10^15`), 3 `N` por escala, 84 pontos. Pré-registro congelado antes de medir (`bundle/instrucoes.md`). Resultado pré-registrado: em `N ≥ 10^13` (42 pontos), `max |C/pred − 1| = 0,115 %` contra o limiar de `0,300 %`; cláusulas de morte (a) e (b): não dispararam. Detalhe, com a tabela por configuração e escala, em `research/tarefas/T-301/outbox/resultado.md` §2.
4. **Conferência numérica herdada (não refeita):** `RES-T-288` §6, 18 casos, `N` de `10^8` a `7,9·10^15`; reproduzido com contador independente em 6 casos novos por `RC-T-288`. As duas implementações (g e Kummer) coincidem nos algarismos impressos em 4 casos comparados por `grep` (`resultado.md` §2).
5. **Conferência algébrica exata da cadeia (T-299):** `research/tarefas/T-299/outbox/codigo/verificar-cadeia.js`; só P2 e P3 medem algo; P1 era tautológica e **não é citada** como evidência (`RC-T-299` achado 3). Não exercita Sander.
6. **Busca de errata:** nenhuma errata, corrigenda ou citação corretiva achada nas fontes abertas consultadas (`resultado.md` §3); ausência **parcial**: dos 11 citantes do OpenAlex, 5 fechados e 5 abertos **não obtidos em forma extraível** (tentativa do crítico: `HTTP 403`, página vazia, PDF de imagem sem texto); o vão é `OP-1009`.

## Controles e ground truth

`reproduzir-forma.js`, cabeçalho da saída (falha aborta o programa): `π(10^6) = 78498` e `π(10^7) = 664579`; `ζ(1/2)` e `ζ(2)`; `v_p` Kummer = `BigInt` exato em 138 pares; Kummer = Legendre-por-`g` em 16812 pares (`N ~ 10^9`); `C(75)` por `BigInt` = por Kummer; `lim(1/2,1/2) = 1,1048986434`. **O ancoramento exercita crivo, `ζ`, `v_p` e a previsão em `θ = 1/2`; não exercita a cota de Sander nem o Teorema A (OP-447).**

**Controle de poder, com o alcance real (`RC-T-301` achado 5):** previsões rivais testadas nas mesmas linhas de `N ≥ 10^14` (38 linhas com `N ≥ 1e14` exato), critério `|C/prev − 1| > 0,5 %`: forma testada `0/38` rejeitadas; sem o termo `(k−1)/2`, `38/38` (maior desvio `110,366 %`); com `Σθ_j` no lugar de `Σ√θ_j` (`c_2 = 0`), `38/38` (`120,561 %`); `lim` sem a cauda `i ≥ 3`, `0/38` (maior desvio `0,235 %`). Os rivais (a) e (b) são **grosseiros**: qualquer previsão errada por ordem de grandeza os rejeita, e o teste não mede com eles agudeza nenhuma. O único rival fino é `lim` sem cauda, e ele **não é separado** em `N ≥ 10^14` (`0/38`, abaixo do critério de rejeição de `0,5 %` e do limiar de aceitação de `0,3 %`); em `10^12` rejeita `9/21` e em `10^10` `21/21`, como o pré-registro previa. **A sensibilidade real da numérica é a do limiar, `0,3 %` de `C`**: ela não distingue `lim` de `lim + O(10^(−3))`, e o resíduo observado, `0,115 %` de `C`, é da mesma ordem. Controle nulo da distribuição de `{N/p}`: `RES-T-288` §4.4 (compatível, não prova nada). Controle estatístico de dependência (shuffle, jitter, binning) **não se aplica**: a quantidade é uma soma determinística exata, sem estimador de dependência.

## Resultado esperado e obtido

Esperado (pré-registro): `|C/pred − 1| ≤ 0,3 %` em `N ≥ 10^13`, sem morte (a) nem (b). Obtido: `max |C/pred − 1| = 0,115 %`; `estado_execucao: passou`; critério de morte da tarefa **não disparou** nas duas cláusulas (numérica e errata). **Anomalia declarada:** em `N ≈ 10^10`, `11` das `21` linhas têm `|C/pred − 1| > 0,5 %` (até `0,679 %`); fora da faixa pré-registrada. **Não explicada.** A hipótese de que ela seja de ordem `N^(−1/4)` não vale: `pred` já inclui `c_4 N^(−1/4)` e todos os `i ≥ 3` (função `cauda` de `reproduzir-forma.js`). O que fica fora de `pred` são os erros `o(N^(1/i))` de cada parcela `S_i`, não somados, e a flutuação de `H`; é compatível com isso, e não está demonstrado. O erro cai de `0,679` a `0,196`, `0,115` e `0,04 %` (máximos por escala, `RC-T-301`). Para esta tarefa, `passou` é estado de execução; não é teorema, claim confirmado nem publicação.

## Classificação proposta (justificada contra `research/taxonomia/`)

| eixo | proposta | justificativa |
|---|---|---|
| `tipo_enunciado` | `afirmacao_condicional` | "conclusão dependente de hipóteses nomeadas" (`enunciados.md`): depende de um teorema publicado como caixa-preta, com uniformidade lida. `teorema` exige prova válida completa e rastreabilidade a `formal.prova`, que não há (`prova.md` é `formal.rascunho_demonstracao`). `limite` seria também válido (descreve o enunciado) mas esconde a dependência |
| `estado_epistemico` | `apoiado` | há dedução revista (`RC-T-298`, `RC-T-299`) e reprodução numérica; `confirmado_no_escopo` fica fora porque a prova é condicional e `δ` não é efetivo |
| `rigor` | **`R3`** | `revisor-integrador.md` §5: "R3 exige reprodução: 2+ escalas, ou 3+ configurações, ou método alternativo independente, ou 5+ pontos de dados". Cumpridos: 4 escalas, 7 configurações, 84 pontos. **O que R3 significa aqui:** dedução condicional revista sem bloqueante (`RC-T-298`, `RC-T-299`) mais a reprodução numérica da **consequência** da dedução a `0,115 %` de `C` em `N ≤ 10^15`; **não** significa "limite verificado numericamente", nem que a lacuna L1 esteja fechada, nem que a numérica teste a hipótese de que a dedução depende (a cota de Sander). A reprodução é a condição que o §5 exige; o que sustenta o enunciado é a dedução condicional, e `confirmado_no_escopo` continua fora. **Método alternativo independente não conta** (a rota LWY segue condicional a preprint v1 e a partes lidas, `resultado.md` §5.1) e o R3 **não se apoia nele**. O parecer de mérito `RC-T-301` (ator distinto do executor) julgou R3 sustentável pela letra do §5 com os consertos de texto que entram aqui. Se alguém exigir L1 fechada ou método alternativo independente, o rigor cai a R2, e isso não está no texto do §5 |
| `modo_sustentacao` | `argumento_teorico`, `referencia_primaria`, `evidencia_computacional` | `demonstracao_formal` e `demonstra` proibidas sem `formal.prova` completa (`relacoes.md`); Sander é fonte primária; a reprodução é computacional |
| `originalidade` | `nao_avaliada` | só decisão humana após busca; o `1/2` e a forma geral não foram achados, mas é "zero hits" e não ausência (`RES-T-291`). `η(1/2)` de `θ = 1/2` é de Sárközy (1985, via Sander, Mathematika 39) |

## Limitações

- Caixas-pretas: Lemas 1–8 e Teorema 2 de Sander via Karatsuba [8] (e Titchmarsh, Vaughan, Davenport); Mathematika 39, Lema 1; PNT, Chebyshev, fórmula de `ζ`, Legendre, Abel (`prova.md` §4).
- Dependência de leitura: uniformidade em `σ` do `O(·)` do Teorema 3. Base: `RC-T-298` (pp. 13–16), executor de `T-299` (pp. 14–16), `RC-T-299` (pp. 2, 13–16). **Não são três atores independentes** (`RC-T-299` achado 2).
- L1 (errata): sem errata achada nas fontes abertas (Crossref, OpenAlex, zbMATH API, arXiv); 619 itens do Crelle de 1992 a 1996 enumerados no Crossref, 59 sem título; MathSciNet e zbMATH HTML inacessíveis. Dos 11 citantes do OpenAlex, **10 não foram lidos no corpo**: 5 fechados e 5 abertos **não obtidos em forma extraível** (tentativa do crítico: `HTTP 403`, página vazia, PDF de imagem sem texto), e o único arXiv aberto foi lido. Ausência parcial, **não estabelecida**; PDF não extraível é vão de literatura, não licença (`AGENTS.md` §2.11). Vão registrado em `OP-1009`.
- **L1, nota datada de 2026-11-27** (`T-303`, executor `cientista-t303`; parecer de mérito `RC-T-303`, `critico-t303`, sem bloqueante, achado 1 `maior` de escopo; aplicada pelo `revisor-integrador` `integrador-t303`; não altera o texto de L1 acima nem grau algum, e a contagem "10 não lidos" dele fica **substituída** pela abaixo). Dos 13 citantes de Sander 1992 listados (OpenAlex 11, mais 2 do Semantic Scholar; Crossref e OpenCitations devolvem zero), **5 obras foram lidas no corpo** (`[LIDO - texto completo]`, Teorema 3 conferido por imagem em `c430.pdf` p. 14), mas só **4 delas citam Sander 1992 no texto**: o preprint arXiv 2004.05376 v1 (Sanna) não o cita (`grep -c -E "Sander|Sárk|Sark"` = `0`; a atribuição vem só do Semantic Scholar e a versão publicada não foi obtida). Entre as 4 que citam: **2 reenunciam o Teorema 3 sem restringi-lo** (Sander, Mathematika 39, Lema 1, e Granville 1999, preprint do autor, Lema 2, `J=1` e `J=2`), das quais só Granville é terceiro, e por OCR; **1 usa outro resultado** de Sander 1992 (Sander, Math. Proc. Cambridge 1993, estimativa de somas exponenciais, não o Teorema 3); **1 só menciona** o artigo numa lista (arXiv 2606.29062). Nenhuma das 5 corrige, restringe ou contesta o Teorema 3 na faixa `J=1`, `P=⌊√N⌋`, `x ≥ θ0 N`, mas isto é **aceitação por reenunciação, não verificação**, e é o resultado esperado também se houvesse defeito não detectado. **8 não foram lidas**: 3 de acesso aberto bloqueadas por captcha (Kolesnik 2001, Erdős–Kolesnik 1999, Acta Math. 174, 1995; `OP-1014`) e 5 fechadas pelo flag do OpenAlex (Granville–Ramaré 1996, Monthly 1995, *Divisibility*, Math. Programming 1995, IJNT 2007; para Granville–Ramaré só duas vias foram tentadas). Fonte: `research/tarefas/T-303/outbox/resultado.md` §4 e §7, `tabelas/citantes.tsv`, `tabelas/trechos.tsv`, `codigo/varrer-citacoes.sh` (GNU grep 3.0, `-E`). Ausência parcial, não estabelecida.
- L2: Sárközy 1985 no original não lido (só crédito de `η(1/2)`). L3 (composição sem revisão independente) foi coberta por `RC-T-299` para a cadeia de T-299, e a reprodução, a errata e as correções de T-301 foram cobertas por `RC-T-301`, de ator distinto do executor; os seis menores de `RC-T-299` entraram em `prova.md`.
- `δ` e `c` não explícitos; nenhuma taxa. O Teorema 3 é sem constante explícita e não testável em `N ≤ 8·10^15`. A numérica mede convergência lenta (`C − lim ≈ 2e−3` em `10^15`) e não separa `lim` de `lim + O(N^(−1/4))` nessa escala; a sensibilidade real é a do limiar (ver "Controles e ground truth").
- A contagem `42` contra `38` (limiar de aceitação sobre `N ≥ 10^13`, `42` linhas; morte (a) e tabela C sobre `N ≥ 10^14` exato, `38` linhas) é declarada e não muda o veredito (`RC-T-301` achado 6).
- `θ_j` irracional e identidade com `C-091` (`OP-1000`) fora de escopo.
- **Rota LWY não é método alternativo independente** (`resultado.md` §5.1): `T-290` condicional a preprint v1; `T-292` e `T-295` falharam por critério de morte; Ma–Wu, LWY publicado, Vaughan no original e Graham–Kolesnik A.6 não lidos (`OP-985`).
- Autoria: forma e hipótese de Guilherme Farias Lima; crédito externo a J. W. Sander (H1\*, Crelle 430, Teorema 3) e a A. Sárközy (`η(1/2)`, 1985, via Sander, Mathematika 39).
- **Bloqueantes (condição 2):** `node research/ferramentas/revisao-critica.js bloqueios` (Node v26.7.0) em 2026-11-26: `25 entidade(s) bloqueada(s)`; nenhuma casa com `T-288`, `T-290`, `T-291`, `T-298`, `T-299`, `T-301`, `OP-981`, `C-091` (`grep -c -E` = `0`, GNU grep 3.0); controle positivo: `T-155` e `T-160` aparecem na saída. Repetido pelo integrador no instante da criação (seção de criação, abaixo).

## Proveniência e reprodução

- **Ambiente:** Node v26.7.0; GNU grep 3.0; Windows 11; sem dependências externas; sem rede no programa.
- **Comando:** `node research/tarefas/T-301/outbox/codigo/reproduzir-forma.js > research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt` (entradas: nenhuma além do código; determinístico, sem semente, **exceto a última linha `tempo`**, que é de parede e não é critério; uso de CPU não medido). `estado_execucao: passou`.
- **Digests (sha256, bytes LF, sem CR conferido):** código `ae3dff346218fe19ac3cbbc606b15041d1780328d707c37f4bc175696cdace45` (final; versão medida `5b27d5a4d1f58bd93c5b02b29007f530bd3e4be8ce6dec322f333f45747c0f90`, mesma saída exceto a linha `tempo`, ver `resultado.md` §6). **Saída, sem a linha `tempo`:** `grep -v '^tempo' research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt | sha256sum` = `95bcd31570a1c0c6c1902ea46c26c36cbd389a76e96cdd4980dce16afa747f22`, reproduzido pelo crítico e pelo integrador em execuções com `tempo` diferente (`24,066 s` e `17,614 s`, contra `10,271 s` na entrega). O digest do arquivo inteiro da entrega (`be50d37d833f49cd49f262aa467d093246b79b8950991f85531906b1f9a96232`) inclui a linha `tempo` e **não é reproduzível** por quem reexecutar. Agregado: `node research/tarefas/T-301/outbox/codigo/resumir-saida.js research/tarefas/T-301/outbox/tabelas/reproduzir-forma.saida.txt > research/tarefas/T-301/outbox/tabelas/resumo-por-escala.tsv` (sha256 `f184f33e2a57a27f56ebc62ab8fe76c5eb87deab1b119080b768d5e32abbe722`).
- **Herdados:** `node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js` (`RES-T-288` §10); `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js` (código `ced98bc43cc74919a5a045b2f78d08a7544621215e545a155d6cdc9127a6637a`, saída `f0f5896a37b7a3241dd6ce768360300119f5c4237817a0613ee515e80a4c7c33`, reexecutada por `RC-T-299` e pelo integrador de T-299); `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`.
- **Fontes externas (dados):** Sander, Crelle 430, `c430.pdf` sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`; Mathematika 39, `m39.pdf` sha256 `c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8` (conferidos por `sha256sum` em T-299; nesta tarefa o PDF não foi reaberto). Consultas de errata: `resultado.md` §3 (APIs abertas do Crossref, OpenAlex e zbMATH; nenhum paywall contornado).
- `tarefa_id: T-301`; autor de execução `cientista-t301`; parecer de mérito `RC-T-301` (`critico-t301`, severidade menor, sem bloqueante); parecer anterior sobre a cadeia: `RC-T-299`.

### Criação pelo rito de claim nativo

Criado (segundo ato de criação, depois do desfazer causado por OP-1011; o primeiro ato foi desfeito em 2026-11-26) em 2026-11-26 por `integrador-t301` (`claim-nativo.md` §6), em ato posterior ao aceite de `T-301` (`research/tarefas/T-301/eventos/000009-tarefa-transicao.md`, `concluida`). `rascunho_sha256` é o do `outbox/evidencia.md` antes das edições. Condições de `AGENTS.md` §2.5, reconferidas no instante:

1. **Artefato regenerável:** `reproduzir-forma.js` reexecutado (Node v26.7.0): `grep -v '^tempo' <saída> | sha256sum` = `95bcd315…7f22`; código `ae3dff34…ce45`; `estado_execucao: passou`.
2. **Nenhum bloqueante aberto:** `node research/ferramentas/revisao-critica.js bloqueios` = `25 entidade(s) bloqueada(s)`; nenhuma contra `T-288`, `T-290`, `T-291`, `T-298`, `T-299`, `T-301`, `OP-981`, `C-091` (`grep -c -E` = `0`); controle positivo `T-155` e `T-160`.
3. **Parecer de mérito:** `RC-T-301`, `alvo_entidade: T-301`, `critico-t301` distinto de `cientista-t301`; nenhum achado `maior` ou `bloqueante`.
4. **Conformidade:** `integrador-t301`, distinto dos dois; `tarefas.js verify` = `status concluida`, `events 9`.

Edições feitas na criação (`claim-nativo.md` §7), cada uma ditada por achado de `RC-T-301`: A1 (frase do que R3 significa, na linha `rigor` da classificação), A2 (L1: 5 fechados, 5 abertos não obtidos; `OP-1009`), A3 (digest da saída sem a linha `tempo`, com o comando), A4 (L3 revista por ator distinto), A5 (controle de poder com o alcance real; explicação de `10^10` corrigida). A6 (`42` contra `38`) entrou como limitação sem mudar número. Mecânicas: cabeçalho do molde, título, bloco `[!afirmacao]`, nota de origem. Enunciado, escopo, números, `tipo_enunciado`, `estado_epistemico`, `rigor`, `originalidade` e `modo_sustentacao` **não foram alterados**.

## research/tarefas/T-301/eventos/000009-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-11-27T00:05:14.451Z
atualizado_em: 2026-11-27T00:05:14.451Z
id: 348af8dc-f558-49fc-afa3-a2735c4f07dd
evento_id: 348af8dc-f558-49fc-afa3-a2735c4f07dd
tarefa_id: T-301
sequencia: 9
tipo_evento: tarefa.transicao
ocorrido_em: 2026-11-27T00:05:14.451Z
hash_anterior: ac4bb8c234ab843dc94c76106c106cf75d9e99ce6e83011da4f38ea6717c021e
hash: 6f605babaab98749122639ea88ce0450515b41c5eed486af4f4728c8b93ba7b9
estado_anterior: em_conformidade
estado_destino: concluida
motivo: accept_delivery (candidato a claim nativo, claim-nativo.md 4.1; NAO cria o claim). Condicao 1: reexecutei reproduzir-forma.js (Node v26.7.0), grep -v '^tempo' | sha256sum = 95bcd31570a1c0c6c1902ea46c26c36cbd389a76e96cdd4980dce16afa747f22 igual ao da entrega; sha256 LF do codigo ae3dff34..ce45 e das tabelas conferem; resumo-por-escala.tsv idem (f184f33e...2722); estado_execucao passou. Condicao 2: revisao-critica.js bloqueios = 25 entidade(s) bloqueada(s), nenhuma contra T-288, T-290, T-291, T-298, T-299, T-301, OP-981, C-091 (grep -c = 0), controle positivo T-155 e T-160 presentes. Condicao 3: RC-T-301 (critico-t301, menor, sem bloqueante, A1-A7), cobre enunciado e classificacao, R3 pela letra do par. 5 como afirmacao condicional com A1-A5 no texto. Condicao 4: integrador-t301, distinto de cientista-t301 e critico-t301. Pre-registro: bundle/instrucoes.md sha256 855fb1a1...18de, commit 683d66f0 (20:43:20) precede o primeiro commit da outbox be4c8adb (20:45:31). A7 aceito por escrito: prova.md e evidencia.md estao na outbox, com sha256 conferido por mim; a allowlist de bundle/outbox/MANIFESTO.md e defeito de montagem sobre vao de ferramenta (OP-1010), nao toca nem proveniencia nem mérito. A6 cosmetico, sem conserto. OP-981 nao foi movida: estava aberta (nao em_tarefa), a Decisao e do planejador, e ela so se resolve se o claim for criado, ato posterior.
ator: integrador-t301
---

# Evento 000009 — tarefa.transicao

## Motivo

accept_delivery (candidato a claim nativo, claim-nativo.md 4.1; NAO cria o claim). Condicao 1: reexecutei reproduzir-forma.js (Node v26.7.0), grep -v '^tempo' | sha256sum = 95bcd31570a1c0c6c1902ea46c26c36cbd389a76e96cdd4980dce16afa747f22 igual ao da entrega; sha256 LF do codigo ae3dff34..ce45 e das tabelas conferem; resumo-por-escala.tsv idem (f184f33e...2722); estado_execucao passou. Condicao 2: revisao-critica.js bloqueios = 25 entidade(s) bloqueada(s), nenhuma contra T-288, T-290, T-291, T-298, T-299, T-301, OP-981, C-091 (grep -c = 0), controle positivo T-155 e T-160 presentes. Condicao 3: RC-T-301 (critico-t301, menor, sem bloqueante, A1-A7), cobre enunciado e classificacao, R3 pela letra do par. 5 como afirmacao condicional com A1-A5 no texto. Condicao 4: integrador-t301, distinto de cientista-t301 e critico-t301. Pre-registro: bundle/instrucoes.md sha256 855fb1a1...18de, commit 683d66f0 (20:43:20) precede o primeiro commit da outbox be4c8adb (20:45:31). A7 aceito por escrito: prova.md e evidencia.md estao na outbox, com sha256 conferido por mim; a allowlist de bundle/outbox/MANIFESTO.md e defeito de montagem sobre vao de ferramenta (OP-1010), nao toca nem proveniencia nem mérito. A6 cosmetico, sem conserto. OP-981 nao foi movida: estava aberta (nao em_tarefa), a Decisao e do planejador, e ela so se resolve se o claim for criado, ato posterior.

## research/revisoes/RC-T-301-r3-pela-letra-do-par-5-se-sustenta-como-afirmacao-condiciona.md

---
id: RC-T-301
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-301
ator: critico-t301
severidade: menor
estado: aberta
origem: T-301
criado_em: 2026-11-26T20:59:57-03:00
atualizado_em: 2026-11-26T21:25:00-03:00
---

# RC-T-301 — R3 pela letra do par. 5 se sustenta como afirmacao condicional; a reproducao reproduz de fato, mas o poder e a errata estao mais fracos do que o texto diz; nenhum bloqueante

## Contrato e execução

**Prometido** (`tarefa.md`): (1) reprodução em 2+ escalas e 3+ configurações, com uma fora da amostra e um `k>=3`, saída salva, controles e ground truth, declarando o critério do §5 cumprido e se a rota LWY conta; (2) errata de Sander, Crelle 430, Teorema 3, com motor, denominador e controle positivo; (3) correções de `RC-T-299`; (4) `prova.md` e `evidencia.md` com rigor proposto e justificativa. Critério de morte: errata que restrinja o Teorema 3, ou numérica que contradiga a forma além de `N^(-1/6)`.

**Medido** (executor): 4 escalas, 7 configurações, 84 pontos; `max |C/pred - 1| = 0,115 %` em `N >= 1e13` (42 pontos) contra 0,3 %; rigor proposto R3 apoiado só na numérica.

**Profundidade da leitura (AGENTS §2.11):** fonte interna lida inteira (`resultado.md`, `prova.md`, `evidencia.md`, `reproduzir-forma.js`, `resumir-saida.js`, `bundle/instrucoes.md`, `claim-nativo.md`, `revisor-integrador.md` §5). Fonte externa: **não li Sander**; tentei três citantes de acesso aberto (resultado em A2). Não refiz a dedução de `RC-T-298`/`RC-T-299`; reconferi só a álgebra do passo 4 e a aplicabilidade de `J=1`, `P=⌊√N⌋`, `x>=θ_0 N` ao Teorema 3 (`P <= x^(1/J)`, `A -> 1/4`), sem achar erro.

**Comandos que rodei** (Node v26.7.0; GNU grep 3.0; nenhum `grep` com `-i` e `-F` juntos):

- Reprodução completa: `node research/tarefas/T-301/outbox/codigo/reproduzir-forma.js` em background, saída no scratchpad (`ct301/saida-final.txt`), 152 linhas, 24.066 s. `diff` contra `outbox/tabelas/reproduzir-forma.saida.txt`: **uma única linha difere, a `tempo`** (24.066 contra 10.271 s). `resumir-saida.js` sobre a minha saída: `resumo-por-escala.tsv` idêntico ao da entrega. `max |C/pred-1|` em `N>=1e13`: 0,115 %; `estado_execucao: passou`; tabela C: pred `0/38`, (a) `38/38`, (b) `38/38`, (c) `0/38`.
- Digests: `git show be4c8adb:<codigo>` (autocommit das 20:45:31) devolve `5b27d5a4...` (a versão medida); reconstruí a versão medida com `head -219` + `main();` e deu `5b27d5a4...` também; a final é `ae3dff34...` (`sha256sum`). Logo o código final difere do medido só pelas duas últimas linhas (embrulho), e a saída da final reproduz a medida byte a byte salvo `tempo`.
- Pré-registro: `git show 683d66f0:research/tarefas/T-301/bundle/instrucoes.md | sha256sum` = `855fb1a1...` = `sha256sum` do arquivo de hoje; esse commit é de 20:43:20, e o primeiro commit com `outbox/` (código e saída) é `be4c8adb`, de 20:45:31; o evento de `contexto_pronto` é de 20:42:56. O pré-registro **precede** a medição e não foi editado depois.
- Linhas por escala (`awk` sobre a tabela A): `1e10`: 21 linhas, 11 com `|rel| > 0,5 %`, máximo 0.679 %; `1e12`: 0, máx. 0.196 %; `1e14`: 0, máx. 0,115 %; `1e15`: 0, máx. 0,04 %. Quatro linhas da escala `1e14` têm `N < 1e14` (valores impressos pelo `awk`: 99999999999998, 99999999999999, 99999999999999, 99999999999972).
- Configurações: `grep -n -E "CASOS"` e linhas 136-140 de `research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js`: T-288 tem `[1,1]`, `[2,3]`, `[3,4]` e mais 15; **não** tem `[4,5]`, `[1,3,5]`, `[5,7,11,13]`, `[1,1,1,1,1]`. Portanto as quatro "fora de T-288" são novas, como declarado; `2/5` e `3/7` não são, e o executor o diz.
- Termo `N^(-1/6)`: `grep -n -E "c_i|c_3" research/tarefas/T-288/outbox/resultado.md` (linhas 24, 34, 50, 63): `c_i = -ζ(1/i)(Σθ_j^(1/i) - 1)` é teorema de T-288 para `i` fixo; **não foi ajustado aos dados**. O que é heurística, e T-288 diz (linha 63), é somar os `c_i` como previsão de `N` finito.
- Correções de `RC-T-299`: `grep -n -E "c/32|1/32" prova.md evidencia.md resultado.md` só acha menções à correção e a passagem 5d(iii) com `c/32` na cota intermediária e `c/64` no resultado; `grep -n -E "tr.{1,2}s atores"` só acha negações; `grep -n -E "^tipo_enunciado"` dá `afirmacao_condicional` em `prova.md` e `evidencia.md`, valor que `taxonomia/enunciados.md:50` define como "conclusão dependente de hipóteses nomeadas"; a coluna P1 só aparece como "fora/não é medição"; `Node v26.7.0` está em "Ambiente".
- Bloqueantes: `node research/ferramentas/revisao-critica.js bloqueios` → `25 entidade(s) bloqueada(s)`, controles `T-155`, `T-160` presentes, igual ao que a entrega declara.
- Allowlist: `sed -n 975,990p research/ferramentas/montar-contexto.js`: `const outbox = (options.outbox || ["resultado.md"])`.
- OpenAlex: `curl "https://api.openalex.org/works?filter=cites:W4230804751&select=...&per-page=50"` → `meta.count = 11`, com `oa_status`: 5 `closed`, 4 `green`/`bronze` fora o arXiv já lido, 1 `green` (Mathematika 39, já lido), 1 arXiv `green`.

## Achados

**Nenhum bloqueante.** Seis menores e uma observação de conformidade.

**A1. menor — O §5 pela letra: o R3 proposto cumpre a condição de reprodução, e só ela; não pode ser lido como "validado" no sentido de `estados.md:98`.** `revisor-integrador.md` §5 diz "R3 exige reprodução: 2+ escalas, ou 3+ configurações, ou método alternativo independente, ou 5+ pontos". Cumpridos: escalas (4), configurações (7; 4 novas), pontos (84). A ressalva "exceto identidade matemática com erro exatamente zero" **não se aplica** ao enunciado (limite, erro de `C(N)` não nulo em nenhum `N`); logo a reprodução é exigida, e foi feita. O §5 não diz que a reprodução numérica basta, diz que é **exigida**; o que sustenta o enunciado é a dedução condicional já passada por `RC-T-298` e `RC-T-299` (sem bloqueante), e a numérica não toca a hipótese de que ela depende. Mas a numérica **toca a consequência** do passo 5, e isso não é pouco: `H(x)=o(√N)` entra em `C` como `((k-1)/2)ϑ(√N)`, e o rival (a) sem `(k-1)/2` é rejeitado; a forma prevê `C` a 0,115 % em `N<=1e15`. A condição 3 da barra (refutador que falhou) também é cumprida por este parecer. **Menor conserto:** o dossiê diz na "Classificação proposta" que R3 aqui significa "dedução condicional revista + reprodução numérica da consequência a ±0,12 % em `N<=1e15`", e não "limite verificado numericamente"; `confirmado_no_escopo` continua fora (já está).

**A2. menor — L1: a razão declarada para os 10 citantes não lidos é falsa; a lacuna é real, mas é menor em diligência do que o texto diz.** `resultado.md` §3 diz "a maioria em acesso fechado ... não tentei obter cada um por via aberta". Pelo `curl` do OpenAlex acima, `oa_status`: **fechados 5** (Granville–Ramaré 1996, Monthly 1995, Mathematika 1999, *Divisibility*, Math. Programming 1995) e **abertos 5** (Sander, Math. Proc. Cambridge 1993, repositório de Hannover; Erdős–Kolesnik, Discrete Math. 1999; Acta Math. 174, 1995; Kolesnik, J. Number Theory 2001, sobre multinomiais, o mais próximo do nosso objeto; mais o arXiv 2606.29062, já lido). Tentei três pelo meu leitor de páginas: Kolesnik 2001 devolveu `HTTP 403`; Acta Math. devolveu página vazia; Sander (Cambridge) é PDF de imagem digitalizada sem texto extraível. **Não consegui ler nenhum no corpo**; portanto o meu controle é o mesmo do executor: "sem errata achada nas fontes abertas; 10 de 11 não lidos no corpo", e **a ausência continua não estabelecida** (`AGENTS.md` §2.11; PDF não extraível é vão de literatura, não licença). O que muda: a frase "a maioria em acesso fechado" deve sair (é 5 contra 5), e o vão deve ser registrado por oportunidade (leitura dos cinco abertos, o de Kolesnik 2001 primeiro). Suficiente para o rito? **Sim, como limitação declarada, não como ausência**: o critério de morte pedia errata achada; nada foi achado; e a barra não pede prova de ausência, pede que o claim não afirme o que não conferiu. O dossiê já declara isso na seção Limitações (L1). **Menor conserto:** trocar a frase falsa por "5 fechados, 5 abertos não obtidos em forma extraível; tentativa do crítico: 403, vazio, imagem"; abrir oportunidade de literatura.

**A3. menor — o `sha256` da saída declarada não é reproduzível por quem reexecutar.** A saída termina em `tempo <s> s (nao e criterio)`, não determinístico (10.271 s na entrega, 24.066 s na minha). A condição 1 de `claim-nativo.md` §5 exige `sha256` (LF) da saída igual ao declarado; a minha saída dá `1cc9d465...` e a da entrega `be50d37d...` **só por essa linha**. Sem a linha: `grep -v '^tempo' <saida> | sha256sum` dá `95bcd31570a1c0c6c1902ea46c26c36cbd389a76e96cdd4980dce16afa747f22` para as duas (conferido). **Menor conserto:** o dossiê declara o digest **sem a linha `tempo`**, com esse comando e este valor, e diz que `tempo` é excluída; sem isso o integrador reprova a condição 1 por razão mecânica.

**A4. menor — `prova.md` contradiz o `evidencia.md` sobre L3.** `prova.md:18` e `prova.md:83` dizem que a composição "não foi revista como um todo / não passou por revisor distinto"; `evidencia.md:78` diz que `RC-T-299` a cobriu (e `RC-T-299` existe, sem bloqueante). Dois textos do mesmo candidato com estados diferentes para a mesma lacuna. **Menor conserto:** `prova.md` §4 L3 e a "Classificação do documento" passam a dizer "revista por `RC-T-299` (ator distinto do executor), cujos seis menores entraram aqui".

**A5. menor — o "controle de poder" é mais forte na retórica do que no teste, e a anomalia de `1e10` é explicada com a causa errada.** (i) Os rivais (a) e (b) erram por 110 % e 120 %; qualquer previsão errada por ordem de grandeza os rejeita. O único rival com poder fino é (c), `lim` sem cauda: **0/38 rejeitados** em `N>=1e14`, máximo 0,235 % contra o limiar de 0,3 %. Logo, na faixa pré-registrada (`N>=1e13`) o teste **não separa a forma com cauda do limite nu**, e a sensibilidade real da numérica é a do limiar, 0,3 % de `C` ≈ 0.0033 [juizo: 0,3 % de C, com C perto de 1,1], com resíduo observado 0,115 % ≈ 0.0013 [juizo: 0,115 % de C]; a numérica não distingue `lim` de `lim + O(1e-3)`. O dossiê já diz que não separa de `lim + O(N^(-1/4))`, mas a frase "o teste pode falhar" com "38/38" sugere agudeza que não existe; **o critério de sucesso e a cláusula (b) foram escritos sabendo o resultado de T-288 (0,05 % em 7,9e15)**, e (b) só dispara se **todas** as 7 configurações derivarem juntas, o que dificilmente ocorre; isso é pré-registro honesto, mas folgado. (ii) `resultado.md` §2 atribui o erro de `10^10` (até 0.679 %, 11 de 21 linhas acima de 0,5 %) a "termos de ordem `N^(-1/4)`"; mas `pred` **já inclui** `c_4 N^(-1/4)` e todos os `i>=3` (`reproduzir-forma.js`, função `cauda`). O que sobra são os erros `o(N^(1/i))` de cada `S_i`, sobretudo `S_2` (`RES-T-288` §6.3: `r2` rms de `1,30e-2` a `1,42e-4`), e a flutuação de `H`. A anomalia não compromete nada: está fora da faixa pré-registrada, `|rel|` cai 0.679 → 0.196 → 0,115 → 0,04 % (máximos por escala, `awk`), e `pred` erra **menos** que (c) em `1e10` (11 de 21 contra 21 de 21). **Menor conserto:** reescrever o parágrafo de controle de poder dizendo que (a) e (b) são rivais grosseiros, que (c) não é separado em `N>=1e14`, e que a sensibilidade é ≈ 0,3 %; trocar "compatível com termos `N^(-1/4)`" por "compatível com os erros `o(N^(1/i))` não somados e a flutuação de `H`; não explicada".

**A6. menor — contagem 42 contra 38.** O filtro `N >= 1e14` do script deixa 4 linhas fora (`N` poucas unidades abaixo), de modo que o limiar usa 42 linhas e a morte (a) e a tabela C usam 38. O executor declara e mostra que não muda veredito (as 4 linhas têm `|rel| <= 0,115 %`). Conferido pelo `awk`. Registro, sem conserto; **não** é defeito de mérito. O executor perguntou se vira oportunidade: não, é cosmético.

**A7. observação de conformidade (eixo do integrador; não bloqueia o mérito): allowlist da outbox.** `prova.md` e `evidencia.md` estão fora de `bundle/outbox/MANIFESTO.md`. A causa é dupla e medida: `montar-contexto.js` (linhas 975-990) usa o padrão `["resultado.md"]` quando a montagem não passa `options.outbox`, e o contrato de `tarefa.md` pede dois arquivos que o padrão não lista; o executor montou o bundle e não passou `outbox`. É defeito de **montagem** (executor, etapa 0) sobre um **vão de ferramenta** (padrão ignora o contrato); o mesmo ocorreu em `T-299`. Não toca o mérito. O integrador decide; sugiro oportunidade `defeito` para a ferramenta derivar a allowlist do contrato.

## Explicação rival

A mais barata para "`C(N)` está a 0,12 % da forma em `N` de `1e14` a `1e15`": **`C = (k-1)/2 + c_2 + cauda` é uma identidade assintótica de todo multinomial e o teste só confere o que a decomposição já impõe**. Excluída em parte: a decomposição `S_1 + S_2 + R_3` é exata, mas `S_1 ≈ ((k-1)/2)ϑ(√N)` é precisamente a equidistribuição `H = o(√N)` que o passo 5 usa, e a numérica o confere por medição e não por álgebra (`C` é medido por Kummer, não montado das parcelas); os rivais (a) e (b) o provam, ainda que grosseiros. **Não excluída:** que o dado seja igualmente bem descrito por `lim + const` com `const` da ordem de `1e-3`; A5 e as limitações já a nomeiam. Rival de implementação (artefato do contador): excluída, Kummer = BigInt em 138 pares e = Legendre-por-`g` em 16812; reexecução minha idêntica. Rival de HARKing no limiar: afastada para o **pré-registro** (`instrucoes.md` com hash igual ao de `683d66f0`, 20:43:20, antes da saída), não para a folga do limiar (A5).

Gate de tautologia (papel §3), **aplicado por analogia e declarado**: o enunciado é um limite sem variável `p`; o teste análogo (polinômio de grau baixo na escala reproduzindo `C(N)` com resíduo `< 1e-9`) não se aplica, porque `C(N)` oscila na ordem de `1e-3` entre `N` vizinhos (84 pontos), e uma forma que não varia com `N` não é um polinômio em `N`. A forma não é identidade em `Z[p]`: os rivais (a) e (b) diferem e falham.

## O que não caiu

- **A reprodução** reproduz byte a byte (salvo `tempo`), e o resumo também; o max `0,115 %` e `passou` são fatos reproduzidos por mim, não afirmações.
- **O pré-registro** precede a medição, com hash igual ao do commit das 20:43:20; o executor não o reescreveu.
- **O termo `N^(-1/6)`** é de `T-288` (`c_3`), derivado, e não ajustado.
- **A independência do contador** (Kummer contra Legendre-por-`g`) vale como independência de implementação, e é isso que a entrega diz; a entrega **não** a vende como método alternativo.
- **A rota LWY não conta** como método alternativo: concordo, pelo próprio resumo do lab (preprint v1, `T-292` e `T-295` falharam, partes lidas em leitura). A entrega não se apoia nela.
- **Os digests:** a versão medida (`5b27d5a4`) é exatamente a de `be4c8adb` e a final difere só no embrulho; saída idêntica.
- **As correções de `RC-T-299`** entraram (comandos acima), exceto o resíduo de A4.
- **Nenhuma errata achada** pelo caminho do executor; não achei nenhuma por outro.

## Oportunidades

- **Vão de literatura (§2.9; registrar, não decidir):** obter e ler no corpo os cinco citantes abertos do Teorema 3 de Sander, Kolesnik 2001 primeiro (multinomiais). Registrada como `pesquisa`: `OP-1009`.
- **Defeito de ferramenta:** `montar-contexto.js` deriva a allowlist de `["resultado.md"]` e ignora o contrato da tarefa. Registrada como `defeito`: `OP-1010` (A7).
- Proposta: uma réplica com rival fino (`lim ± 0,5 %`) calculável da própria tabela, sem rodar nada novo, se o dono quiser reforçar a sensibilidade; **não é condição** do parecer.

## Juízo explícito sobre o rigor

**R3 é o rigor sustentável pela letra do §5**, **com A1 a A5 aplicados ao texto do dossiê** (nenhum muda enunciado, escopo, números, `tipo_enunciado`, `estado_epistemico`, `rigor`, `originalidade` ou `modo_sustentacao`, e portanto o integrador pode aplicá-los pelo §7(2) de `claim-nativo.md`). R3 aqui significa: dedução condicional revista sem bloqueante + reprodução forward em 4 escalas e 7 configurações com 4 novas, a 0,115 %. Não significa nem que L1 está fechada nem que a numérica verifica o limite. Se o integrador ou o dono exigirem L1 fechada ou método alternativo independente, o rigor cai a R2; isso não está no texto do §5 e não decido por gosto.

## research/revisoes/RC-T-300-r2-reentrega-os-nove-consertos-entraram-r0-r1-r2-fora-guarda-ob.md

---
id: RC-T-300-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-300
ator: critico-t300
severidade: menor
estado: aberta
origem: T-300
criado_em: 2026-11-24T21:59:32-03:00
atualizado_em: 2026-11-24T22:30:00-03:00
---

# RC-T-300-r2 — Reentrega: os nove consertos entraram; R0/R1/R2 fora, guarda obrigatoria com K1 a K3; restam quatro menores, nenhum bloqueante

## Contrato e execução

Prometido pela devolução (evento 000009 de T-300, `integrador-t300` [relato: `ls research/tarefas/T-300/eventos` e motivo do evento, lidos nesta sessao]): nove consertos, a saber (1) R0/R1/R2 fora e só R3/R4 como `em_revisao`; (2) guarda com rigor fora de R3/R4 reprovando em qualquer estado; (3) K1; (4) K2; (5) protocolo e dois diffs instalados no mesmo ato, com a §11 dizendo "o preflight confere"; (6) `C-020` como anomalia e `validateCriticalReviews` declarado; (7) PowerShell e escopo da reserva; (8) projeções omitem o nativo e lacuna de schema como oportunidade; (9) `PAPEIS.md` §7. Reentrega no evento 000012 [relato: mesma listagem de eventos]. O parecer anterior `RC-T-300` (dois maiores e quatro menores) foi fechado por mim com `revisao-critica.js resolver`, com o motivo apontando para este.

**Profundidade da leitura (AGENTS §2.11):** só fonte interna, lida no texto inteiro do protocolo proposto (`claim-nativo.proposto.txt`), do `resultado.md`, do `propostas.md`, do diff da guarda e dos testes; nenhuma fonte externa.

**Comandos que rodei** (Node v26.7.0; GNU grep 3.0; git 2.47.1.windows.2; nenhum `grep` com `-i` e `-F` juntos; nada escrito em `research/` além deste parecer, históricos, oportunidades e transições):

- Teste: aplicados os dois diffs com `git apply -p1 --check` e `git apply -p1` num diretório novo do scratchpad (`t300-critico2-unit`), `GUARDAS=... PROJETAR=... node --test research/tarefas/T-300/outbox/codigo/teste-claims-nativos.js` → `tests 42, pass 42, fail 0`. Bate com o declarado (42 de 42).
- Guarda contra a árvore real: `conferirClaimsNativos(<raiz>, [])` com a guarda corrigida → `nativos=0 achados=0` (K1 não acusa nenhum dos dossiês legados reais; `grep -l -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md` = 76 na rodada anterior, e a guarda percorre as pastas `C-*`).
- Meu script de bypass da rodada anterior (`t300-critico-bypass.js`) contra a guarda nova: K1 (`legado_id: C-113` inventado) → 1 achado ("sem linha no REGISTRY legado nem em propriedade.md"), antes 0; K2 (evento de criação como `conformidade_evento`) → achado de `estado_destino 'undefined'`, antes aceito; K3 (controle sem proveniência) → 8 achados, a guarda roda.
- Rigor: o laço de testes `for rigor of R0,R1,R2 × rascunho,em_revisao,ativo` (linhas 79-81 do teste) dá 9 casos; todos entre os 42 que passam.
- Ensaio completo: `node ensaio-portao.js . <scratch novo> <out novo> research/tarefas/T-299/outbox/evidencia.md research/tarefas/T-300/outbox/tabelas` em `run_in_background`, scratch novo `scratchpad/t300-critico2/`; resultado em "Reprodução do ensaio".
- Falsificação do limite declarado: copiei `T-299` (sem `bundle/`) para `scratchpad/t300-critico2-verify/`; `node research/ferramentas/tarefas.js verify --root <copia> --id T-299` → `status concluida, events 9` (controle); depois `sed` trocando `tarefa_id: T-299` por `T-300` no evento 000009 da cópia; o mesmo `verify` → `[EVENT_CHAIN_CORRUPT] Evento 9 malformado`.
- Cadeia de testes: `git grep -n -c 'guardas-superficie.test' -- test/run.js` → 1; `test/run.js` lista os arquivos de teste explicitamente (array `ARQUIVOS`, leitura das linhas 18-37), e o nome `claims-nativos.test.js` não está nele.
- Fase dos dossiês em `brain/`: `grep -E 'evidencias/brain/C-' research/migracao/propriedade.md | awk -F'|' '{print $5}' | sort | uniq -c` → 75 `preparada`; confirma a frase do §8 ("muitos R2, fase preparada").

## Achados

**Conferência dos nove consertos (todos presentes, nenhum abre buraco que eu tenha achado além dos menores abaixo):**

| # | conserto | onde está | verificação |
|--:|---|---|---|
| 1 | R0/R1/R2 fora, só R3/R4 em `em_revisao` | protocolo §6 passo 4, §8, molde do §9 (`rigor: <R3\|R4>`, `estado_documental: em_revisao`); `resultado.md` §2(c) | leitura do texto inteiro; passo 4 recusa o candidato R2 de T-299 |
| 2 | guarda reprova rigor ∉ {R3,R4} em qualquer estado | diff da guarda, linha `new Set(["R3","R4"]).has(...)` | 9 testes R0/R1/R2 × 3 estados, 42 de 42 |
| 3 | K1 | diff, ramo `if (meta.legado_id)`; protocolo §1 e §11 | bypass antes 0 achados, agora 1; 3 testes K1 |
| 4 | K2 | diff, ramo `else` do `conformidade_evento`; §11 | bypass antes aceito, agora reprova; 3 testes K2 |
| 5 | protocolo, guarda e `projetar.js` no mesmo ato; §11 "o preflight confere" | protocolo linhas 22-23 e §11; `propostas.md` | texto; `package.json` mostra `research:preflight` = validate + superficies |
| 6 | `C-020` anomalia; `validateCriticalReviews` declarado | §3 razão 3 e "Efeitos medidos" | reconferido: C-020 tem linha no REGISTRY e nenhuma em `propriedade.md` (medido na rodada anterior, o texto repete o comando) |
| 7 | PowerShell e escopo da reserva | §2 | medição minha da rodada anterior (falha sem `-Force`) |
| 8 | projeções omitem o nativo; schema vira oportunidade | §3 "Efeitos medidos"; `propostas.md` oportunidade 2 | texto; aceita por mim (abaixo) |
| 9 | `PAPEIS.md` §7 | protocolo linhas 19-21 | rodada anterior mostrou nível 2 em `PAPEIS.md:219` |

**Julgamento 1: o limite "falsificação coerente passa" é aceitável como limite declarado, não é bloqueante.** Razões, por comando: (a) a §2.5 põe as condições 3 e 4 na conferência do integrador, e `DEC-005` aceita rito conferido por ator no lugar de código; o texto novo deixou de prometer mais que isso (§10 e §11 dizem "fecha a edição silenciosa e a omissão, não a falsificação"); (b) o exemplo que o executor dá, evento `concluida` de outra tarefa com `tarefa_id` editado, **é detectável hoje** por comando que já existe: `tarefas.js verify` devolveu `EVENT_CHAIN_CORRUPT` sobre a cópia adulterada e `status concluida, events 9` sobre o controle; o limite está, portanto, descrito mais forte do que é para esse exemplo, e o que fica de fora é só a fabricação completa de arquivo de evento com cadeia de hash válida, que exige um ator disposto a forjar e é o modelo de ameaça de qualquer arquivo do repositório; (c) o contorno sem querer (erro, omissão, edição silenciosa), que era o buraco da rodada anterior, está fechado. O que falta para tornar o limite menor custa pouco e vira o achado 4, menor.

1. **menor — o novo teste não entra em `npm test`.** O §11 e a proposta dizem que `teste-claims-nativos.js` vai para `research/testes/claims-nativos.test.js` e que "cada regra tem teste", mas `test/run.js` roda uma lista fixa (`ARQUIVOS`) e o nome novo não está nela; sem a linha, a suíte nunca executa os 42 testes e uma regressão da guarda passa. **Menor conserto:** o integrador acrescenta `"research/testes/claims-nativos.test.js"` ao array `ARQUIVOS` de `test/run.js` no mesmo ato e confirma que `npm test` lista o arquivo. O texto do protocolo e `propostas.md` passam a dizer isso.

2. **menor — referência cruzada errada no §4.** O passo "Candidato" manda entregar `evidencia.md` "no molde do §7"; o molde do cabeçalho é o §9 (o §7 é "O que se pode e o que não se pode mudar"). Reconferido por leitura das linhas 112-113 e 173-174 do arquivo. **Menor conserto:** trocar "§7" por "§9" nessa frase.

3. **menor — a guarda não cruza `ator` do parecer com `ator_critico`, nem o ator do evento com os três atores.** `parecer_merito` só precisa existir com `alvo_entidade` certo, e `ator_critico` é texto livre; um erro de digitação ou troca de ator passa. É coerência que o repositório confirma sem custo (o parecer tem `ator:` no front matter; o evento também). **Menor conserto:** na guarda, `parecer.ator === ator_critico` e `evento.ator !== ator_executor` e `!== ator_critico`, mais dois testes. Se o integrador preferir não mexer, fica como limite já declarado.

4. **menor — o §6 passo 3 não nomeia o comando que fecha o exemplo do limite.** Ver "Julgamento 1": `tarefas.js verify` já detecta evento adulterado e não está no rito. **Menor conserto:** acrescentar ao passo 3 `node research/ferramentas/tarefas.js verify --root research/tarefas --id <T-X>` com saída `status concluida` e o denominador `events N`, como condição da criação (não do preflight, que ficaria lento).

## Explicação rival

A rival mais barata para "a guarda obrigatória é a menor mudança que fecha o buraco": **manter o protocolo sem guarda e fazer o §10 dizer que o portão não impede nativo fora do rito.** Foi uma das duas saídas que a devolução admitiu; o executor escolheu a guarda, e a medição dele e a minha mostram que a guarda reprova o caso real R2 e K1/K2 sem acusar nenhum dos 76 dossiês reais. A rival não é mais barata do que a guarda já escrita e testada, e deixaria a separação dos três atores sem código; está excluída. Para o rigor, a rival "R2 como rascunho" foi retirada pela entrega.

## O que não caiu

- Os nove consertos estão na `outbox/` como a devolução os pediu; os 42 testes reproduzem; K1 e K2 reprovam o que antes passava, e o controle K3 prova que a guarda roda.
- A decisão de não ter linha em `propriedade.md`, a raiz e o ID `C-NNN` (sem colisão: comandos da rodada anterior continuam valendo, e a entrega não alterou essa parte).
- O critério de morte da tarefa continua sem disparar: o rito só acrescenta passos e agora **endurece** o piso de rigor; nenhuma das quatro condições foi enfraquecida.
- A consequência para T-299 está dita sem rodeio: `C-113` com R2 **não pode ser criado**; a tarefa de criar C-113 não voltou a ser proposta (a nota sobre T-299 em `propostas.md` está correta).

## Reprodução do ensaio

Scratch novo `scratchpad/t300-critico2/`, saída em `scratchpad/t300-critico2-out/`; `run.log` termina em `done 0`. Os scratches antigos não foram apagados. `diff` (após `tr -d '\r'`) contra cada arquivo de `outbox/tabelas/`:

- `ensaio-dossie-C-113.evidencia.txt` e `.log.txt`: idênticos.
- `ensaio-diff-rascunho-para-dossie.txt`: só caminhos e datas dos cabeçalhos do `diff -u`.
- `ensaio-portao.saida.txt`: mesmos veredictos caso a caso (A, C, D, F, G, I, H, J, R, K1, K2). Só mudam contagens que cresceram porque o repositório recebeu arquivos desde a entrega: rastreados e copiados maiores em 6 [relato: linha 5 do `diff` entre `ensaio-portao.saida.txt` do executor e o meu, rodado nesta sessao], e `[RESEARCH] PASSOU: N documentos` com N maior em 3 nos três casos mostrados.

Conclusão: o ensaio reentregue é reproduzível e as saídas em `outbox/tabelas/` correspondem ao que os scripts da `outbox/` produzem hoje.

## Oportunidades

Propostas (`propor.js confirmar`, ator `critico-t300`): **aceitas** 2 (campos de proveniência fora de `research/schemas/`) e 3 (a guarda não detecta falsificação coerente; acrescento que `tarefas.js verify` fecha o exemplo, achado 4); **recusada** 1 (tarefa nova para instalar protocolo, guarda e `projetar.js`).

**Julgamento 2, a proposta de tarefa de instalação: mantenho a recusa, com a mesma razão e uma a mais.** A instalação é o ato do `revisor-integrador` desta própria tarefa (`tarefa.md`: "o diff fica na outbox e quem aplica é o integrador, com teste"; `revisor-integrador.md` §7: uma transição, idempotente). O integrador já devolveu a entrega justamente para não instalar "fatia" e ficar meio integrado; uma tarefa-filha de instalação recria esse meio-estado em outra fila. A razão acrescentada: a "morte" que a proposta escreve (a guarda acusar algum dos 76 dossiês reais, ou `guardas-superficie.test.js` perder teste) é conferência de aceitação, e eu a transfiro ao integrador como condição de instalação (lista abaixo), onde ela cabe sem ciclo novo.

## research/revisoes/RC-T-302-o-diff-sustenta-o-contrato-e-reproduz-6-de-6-o-classificador.md

---
id: RC-T-302
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-302
ator: critico-t302
severidade: menor
estado: aberta
origem: T-302
criado_em: 2026-11-26T22:02:14-03:00
atualizado_em: 2026-11-26T22:30:00-03:00
---

# RC-T-302 — o diff sustenta o contrato e reproduz 6 de 6; o classificador de nativo por regex e mais fraco que o do projetar.js (legado_id com indentacao passa), coberto pela guarda (d); nenhum bloqueante

## Contrato e execução

Prometido (`tarefa.md`): o menor diff do TESTE que (a) exige todo claim legado do REGISTRY no grafo, um a um; (b) exige que todo extra seja nativo (`so_research`, pasta em `research/evidencias/brain` sem `legado_id`); (c) nao afrouxa mais nada; com quatro casos (sem nativo passa; nativo valido passa; extra nao nativo falha; legado faltando falha). Entregue: `outbox/tabelas/brain-file-backend.diff.txt`, +15 -1, so em `test/brain-file-backend.test.js`, mais o ensaio e a saida. O diff substitui `assert.equal(body.claims.length, registry.claims.length)` por unicidade de ids, inclusao do REGISTRY um a um e classificacao do excedente; as linhas de `retractions`, `claims_confirmed` e C-046 ficam. Lacuna: nenhuma no escopo pedido; o classificador de (b) por regex nao e o do `projetar.js` (achado 1).

**Profundidade da leitura (AGENTS 2.11):** so fonte interna, lida inteira: `resultado.md`, `propostas.md`, o diff, o ensaio `.js` (312 linhas), `varredura-asserts.txt`, `projetar.js` 263-330, `guardas-superficie.js` 235-310, `metadata.js` 85-126, `test/brain-file-backend.test.js` 1-110. Nenhuma fonte externa. A tarefa nao tem afirmacao de ausencia ou ineditismo; a pergunta 9 nao se aplica. Pergunta 10: o bundle (`prova-contexto.md`) nao exclui fonte que mudaria a conclusao; os testes que contam claims foram varridos por mim no repositorio inteiro (abaixo).

**Comandos que rodei** (Node v26.7.0; git 2.47.1.windows.2; nenhum grep com `-i` e `-F` juntos; nada escrito em `research/` alem deste parecer, historico e transicoes; sem commit):

- Reproducao: `node research/tarefas/T-302/outbox/codigo/ensaio-brain-file-backend.js . <scratch novo> <out novo> research/tarefas/T-302/outbox/tabelas/brain-file-backend.diff.txt` em `run_in_background`, scratch novo `scratchpad/t302-critico/copia-ens`, `exit 0`. `sha256sum` do ensaio: bate com o declarado (`71bd35bc...`). Saida: 80 claims, 13 retractions, 72 CONFIRMED no REGISTRY; 76 dossies com `legado_id`, 0 nativos (estado base); casos 1 a 6 todos `CONFERE` (`Resumo dos casos: 6 de 6`); `npm test` na copia: sem nativo 519 pass / 2 fail, com nativo e teste novo 519 / 2, com nativo e teste original 518 / 3 (todos de 530 testes, 9 skipped). Identico ao declarado em `resultado.md` secao 5.
- As 2 falhas comuns sao `T-174 E3.7` e `E3.8`. No repositorio REAL, sem aplicar nada: `node --test --test-name-pattern "T-174 E3" research/testes/frente-cientifica.test.js` -> `tests 8, pass 8, fail 0` (HEAD `2a41408e`). Confirmado: sao artefato da copia sem `.git`.
- Ataques proprios (`scratchpad/t302-critico/adv.js`, chamando a guarda (d) direto e o teste novo, na copia): ver achado 1 e a tabela em "O que nao caiu".
- C-113 real desfeito (`scratchpad/int301/C-113-desfeito`, `evidencia.md` + `evidencia.log.md`) colocado na copia, com o teste novo instalado: `node research/ferramentas/validar.js` -> `PASSOU: 9371 documentos` (base sem C-113 na mesma copia, mesmo comando, rodado antes: `[RESEARCH] PASSOU: 9369 documentos` [relato: saida do mesmo comando na sessao]; 3 avisos iguais nas duas); `node research/ferramentas/guardas-superficie.js` -> `PASSOU ... 1 claim(s) nativo(s) conferido(s)` (base: 0); `node --test test/brain-file-backend.test.js` -> `pass 7 fail 0`; o teste ORIGINAL na mesma copia -> `expected 80, actual 81`, `pass 6 fail 1`; `node --test research/testes/nucleo.test.js research/testes/claims-nativos.test.js` -> `pass 66 fail 0`; `node research/ferramentas/projetar.js` -> `PASSOU: 81 claims, 13 retratacoes`; `projetar-espinha.js` roda (75 claims na espinha, o nativo e omitido, como `claim-nativo.md` declara); rota `/api/brain/claims/C-113/doc` responde 200. `node test/run.js` inteiro na copia com o C-113 real e o teste novo -> `tests 530, pass 519, fail 2, skipped 9`, as 2 falhas sendo `T-174 E3.7` e `E3.8` (as mesmas do ensaio sem `.git`); nenhuma falha nova com o dossie real.

## Achados

1. **menor — o classificador de nativo do teste e uma regex, nao o `metadata.js` que o `projetar.js` usa; `legado_id` com indentacao fica invisivel a ele.** A linha nova faz `.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]` e `doesNotMatch(..., /^legado_id:/m)`. O `projetar.js` (linha 275) decide pelo parser `parseMarkdownFile(...).metadata.legado_id`, e o parser aceita chave de topo com recuo: `parseYamlSubset` usa `rawLine.trim()` e so olha o recuo para empilhar (linhas 96-99, 109). Comando (ataque A1 em `adv.js`): dossie `C-998` com a linha ` legado_id: C-998` (um espaco) -> grafo `so_research ["C-998"]`, teste NOVO `exit 0; pass 7; fail 0` (aceita extra nao nativo), enquanto a guarda (d) `conferirClaimsNativos` da mesma copia acusa 1 achado (`legado_id C-998 sem linha no REGISTRY legado nem em propriedade.md`). Controle A2: o mesmo dossie com `legado_id:` na coluna 0 -> teste NOVO `fail 1: 'C-998: dossie com legado_id nao e nativo'`. Ou seja, o teste cumpre (b) no caso comum e perde o caso disfarcado que o proprio `projetar.js` ja trata como legado; o limite que `resultado.md` secao 7 declara e "regex em vez de parser" e o `TypeError` sem front matter, nao este buraco. **Cobertura:** a guarda (d) cobre, no preflight, o que o teste perde (K1); logo nao e bloqueante, e a entrega nao enfraquece nada que existia (o teste original nao olhava o dossie). **Menor conserto:** na linha 23 trocar a regex por `require("../research/ferramentas/metadata.js").parseMarkdownFile(dossie).metadata` e exigir `!meta.legado_id` (mesma definicao do `projetar.js`, o que tambem troca o `TypeError` do `match` nulo por mensagem legivel). Se o integrador preferir instalar como esta, o limite fica como esta aqui declarado.

2. **menor — a classificacao de `source`/`presente_em` confia no que o proprio grafo diz de si.** Os casos 3 e 6 simulam defeito de `projetar.js` por mutacao na copia (declarado em `resultado.md` secao 7). O teste checa o extra contra o disco (pasta e cabecalho) so em parte (existencia e regex); nao cruza com `reconciliacao.so_research`. Reconferido: a guarda (d) e `nucleo.test.js:181-182` ja cobrem a outra face. Nao muda a conclusao; registro para nao parecer que a mutacao prova defeito real do `projetar.js`. **Menor conserto:** nenhum no diff; a limitacao ja esta em `resultado.md` secao 7.

3. **menor — a varredura por padrao de texto e declarada incompleta, e eu a complementei.** `varredura-asserts.txt` (22 arquivos em `test/` e `research/testes/`, `git grep -n -E`, controle positivo 2 linhas) deixou de fora o codigo fora dessas pastas. Complemento por comando (motor `git grep` 2.47.1, sem `-i` e sem `-F`): `git grep -n -E "claims\.length|so_research|registry\.claims" -- '*.js' ':!research/tarefas' ':!research/labs' ':!test' ':!research/testes'` -> nenhum teste e nenhum assert; so codigo de producao (`projetar.js`, `migrar.js`, `auditar-escala.js`, `projetar-espinha.js`), e rodei `projetar.js`, `projetar-espinha.js`, `brain.js` (rotas `/api/brain/graph`, `/status`, `/claims/C-113/doc`) na copia com o C-113 real sem erro. `nucleo.test.js:181-182`, `189` (retractions == 13, nativo nao toca) e `193` passam com nativo (66 de 66 junto de `claims-nativos.test.js`). Nao vi outro assert quebrado; a ausencia vale para o motor, o padrao e o denominador acima, nao para contagem escrita com outros nomes.

## Explicação rival

A rival mais barata para "o diff e o menor que cumpre (a), (b), (c)": **trocar so a igualdade por `body.claims.length === registry.claims.length + body.meta.stats.claims_so_research`**, uma linha. Seria o mesmo que `nucleo.test.js:181` ja faz. Excluida porque nao cumpre (a) um a um: uma contagem so compara cardinalidades, e a cardinalidade sozinha nao distingue um legado que sumiu de outro que entrou no lugar (a soma deixa de ser sensivel quando o grafo troca um por outro, ex.: um legado some e um extra aparece). So a inclusao do REGISTRY um a um pega isso, e o caso 6 do ensaio exercita o mesmo mecanismo (nativo valido mais legado filtrado, total do grafo igual ao do REGISTRY) e reprova no teste novo pela mensagem do ausente. O teste original so o pegou por `claims_confirmed` 72 != 71, sorte da escolha de C-016. Nao achei explicacao mais simples que cumpra (a).

## O que não caiu

- Reproducao: 6 de 6 casos, 2/2/3 falhas no `npm test` da copia, as duas comuns sao so da copia sem `.git`; no repositorio real elas passam (8 de 8).
- O diff nao afrouxa: (i) legado duplicado no grafo reprova (`new Set(ids).size === ids.length`); (ii) legado ausente reprova, com nome do ausente (casos 4 e 6); (iii) claim do REGISTRY nao pode virar extra, porque o conjunto de extras exclui ids do REGISTRY e a inclusao os exige no grafo; `presente_em` de legado nao era checado antes e continua nao sendo, sem perda; (iv) nativo cujo id colide com legado: a colisao e entre pasta e REGISTRY, e entao o id nao e extra; a guarda (d) acusa (`existe no REGISTRY legado; claim nativo nao reutiliza ID`) e a tabela `propriedade.md` tambem; (v) extra com pasta divergente (`legado_id: C-401` na pasta `C-400`): teste `fail 1: 'C-401: sem dossie em research/evidencias/brain'`, guarda (d) 2 achados (ataque A3); (vi) extra sem front matter (ataque A4): o teste reprova, so que com `TypeError: Cannot read properties of null` em vez de mensagem — declarado em `resultado.md` secao 7. Todos por `adv.js`.
- Ataques A0 (nativo valido) -> `pass 7 fail 0`, guarda 0 achados.
- A implicacao "contagem implicada": unicidade + inclusao + extras nativos implicam `len == registry + nativos`; nao ha afrouxamento em relacao a original, e a original nao olhava extra algum.
- O critério de morte da tarefa nao dispara, pela letra: (a) todo legado um a um, (b) extra so nativo, nenhum caminho de passar com nativo afrouxando; defeito de `projetar.js`/`brain.js`: nenhum (o grafo marca o nativo `so_research`, `source: research`, que e o desenho de `claim-nativo.md`).

## Oportunidades

Propostas de `outbox/propostas.md` (a confirmar por `propor.js confirmar`, ator `critico-t302`): **1 (`nucleo.test.js` nao confere que o excedente e nativo)** — recusar como tarefa: a guarda (d) cobre no preflight, o proprio executor classifica o risco como baixo e o achado 1 acima, se o integrador aceitar o conserto, fecha o buraco no teste de `brain-file-backend`; nasce do resultado mas nao tem critério de morte proprio para virar tarefa. **2 (`T-174 E3.7/E3.8` quebram em copia sem `.git`)** — aceitar como oportunidade de defeito: reproduzido por mim (copia: falha; real: 8 de 8), e ensaio em copia e o que o fluxo manda fazer.

Registro (nao bloqueia): para o integrador, o ato de recriar o C-113 depois de instalar o diff precisa de `RC-T-301` e `T-301/eventos/000009` (`estado_destino: concluida`) no disco; ambos existem rastreados hoje (`git ls-files research/tarefas/T-301/eventos` lista 9; `RC-T-301` com `id: RC-T-301`).

## research/oportunidades/OP-1008-guarda-de-claims-nativos-nao-cruza-o-ator-do-parecer-com-ato.md

---
id: OP-1008
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-300; integrador-t300
criado_em: 2026-11-25
atualizado_em: 2026-11-25
---

# OP-1008 — Guarda de claims nativos nao cruza o ator do parecer com ator_critico nem o ator do evento com os tres atores (RC-T-300-r2 achado 3)

## Oportunidade

`conferirClaimsNativos` (`research/ferramentas/guardas-superficie.js`) aceita um dossiê nativo cujo `ator_critico` difere do `ator:` do parecer apontado por `parecer_merito`, e cujo `conformidade_evento` tem `ator` igual a `ator_executor` ou a `ator_critico`. Acrescentar as duas conferências (`parecer.ator === ator_critico`; `evento.ator` diferente de `ator_executor` e de `ator_critico`) e dois testes em `research/testes/claims-nativos.test.js` faz a guarda reprovar esses dois dossiês, sem acusar nenhum dos 76 dossiês legados.

Origem: `RC-T-300-r2` achado 3 (menor, `critico-t300`), não instalado na `T-300` por ser código novo (`revisor-integrador.md` §11).

## Por que vale

Hoje a separação dos três atores (condições 3 e 4 de `AGENTS.md` §2.5) é conferida na guarda só como "`ator_executor`, `ator_critico` e `ator_criacao` são distintos entre si", e esses três campos são texto livre do dossiê. Erro de digitação ou troca de ator em `ator_critico` passa, e o ator real do parecer e do evento nunca é lido. O repositório confirma os dois atores sem custo (o parecer e o evento têm `ator` no front matter). Ao não fazer, o §11 do `claim-nativo.md` continua descrevendo "coerência" menos forte do que o arquivo permite; o limite é declarado, não corrigido.

## Custo estimado

Pequeno: cerca de 4 linhas na guarda e dois testes (um por conferência), mais uma rodada de `node --test research/testes/claims-nativos.test.js research/testes/guardas-superficie.test.js` e `npm run research:preflight`. A mudança fica em `guardas-superficie.js`; `validar.js` (nível 3) não é tocado. O que encarece: exige tarefa com parecer de mérito e conformidade, porque muda ferramenta do portão.

## Critério de morte

Morre se, medindo, a guarda corrigida (a) acusar qualquer dossiê legado dos 76 de hoje ou o fixture conforme do teste (controle K3), ou (b) exigir que `ator` do parecer ou do evento coincida com um campo que o fluxo não grava de forma estável (por exemplo, evento de `accept_delivery` cujo `ator` varia por reentrega). Morre também se o dono ou o fluxo decidir não ter dossiê nativo (resposta a `OP-1002`), caso em que a guarda inteira perde objeto.

## Busca de duplicata

Motor: GNU grep 3.0, sem `-i` e `-F` juntos. Comando: `grep -l -E 'ator_critico|conferirClaimsNativos' research/oportunidades/OP-*.md` (excluídos `*.log.md`). Denominador: 998 arquivos `OP-*.md` (`ls research/oportunidades/OP-*.md | grep -v log.md | wc -l`). Achado: `OP-1006` (campos de proveniência do claim nativo fora de `research/schemas/`, lacuna de schema, outro defeito) e esta própria. Nenhuma duplicata. Controle positivo: a mesma varredura reencontra a OP-1008, que contém `ator_critico`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-1005-projetar-js-imprime-null-para-claim-so-research-em-renderind.md

---
id: OP-1005
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-300 RC-T-300: projetar.js:529 interpola claim.text e status nulos
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# OP-1005 — projetar.js imprime null para claim so_research em renderIndex e na coluna de estado

## Oportunidade

`projetar.js` imprime a palavra null para claim `so_research` (texto e status nulos) em `renderIndex` e na coluna de estado do HTML.

## Por que vale

E o que o leitor ve do primeiro claim nativo.

## Custo estimado

Baixo: tratar nulo em duas interpolacoes.

## Critério de morte

Morre se o primeiro claim `so_research` renderizar sem a palavra null apos o conserto de uma linha de T-300.

## Busca de duplicata

[juizo] leitura de projetar.js:529; duplicata nao conferida por comando.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-1006-campos-de-proveniencia-do-claim-nativo-fora-de-research-sche.md

---
id: OP-1006
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-300 RC-T-300-r2
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# OP-1006 — Campos de proveniencia do claim nativo fora de research/schemas/

## Oportunidade

Os campos origem_claim, tarefa_origem, parecer_merito, conformidade_evento, ator_executor, ator_critico, ator_criacao e rascunho_sha256 do claim nativo nao estao em `research/schemas/evidencia.schema.md` nem em `cabecalho.schema.md`.

## Por que vale

AGENTS 2.6 manda contrato de documento morar em schemas; hoje so a guarda de guardas-superficie.js os le.

## Custo estimado

Baixo: acrescentar um bloco condicional ao schema (governanca, nivel 2).

## Critério de morte

Morre se o schema ja declarar os campos quando o protocolo claim-nativo for instalado.

## Busca de duplicata

[relato: RC-T-300 achado 5, grep dos schemas na rodada anterior]; duplicata nao conferida por comando.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/zeladoria/Z-106-o-teste-novo-de-test-brain-file-backend-test-js-classifica-n.md

---
id: Z-106
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: aberta
alvo: test/brain-file-backend.test.js
origem: T-302; RC-T-302 achado 1
criado_em: 2026-11-26
atualizado_em: 2026-11-26
---

# Z-106 — O teste novo de test/brain-file-backend.test.js classifica nativo por regex e ignora legado_id com recuo, que projetar.js trata como legado

## O que esta errado

`test/brain-file-backend.test.js:82` decide "dossie nativo" por `doesNotMatch(<front matter>, /^legado_id:/m)`, e o `projetar.js` (linha 275) decide por `parseMarkdownFile(...).metadata.legado_id`; o parser aceita chave de topo com recuo (`parseYamlSubset` usa `rawLine.trim()`), a regex nao. Medido por `critico-t302` (RC-T-302, achado 1, ataque A1): dossie `C-998` com ` legado_id: C-998` (um espaco) -> grafo `so_research`, teste novo `pass 7 fail 0` (aceita extra nao nativo), e a guarda (d) `conferirClaimsNativos` acusa 1 achado. Controle A2: `legado_id:` na coluna 0 -> teste reprova. Cobertura: a guarda (d) pega o caso no preflight; o teste perde. Instalado como esta por `integrador-t302` (o papel proibe consertar a entrega); o conserto abaixo e codigo novo.

## O menor conserto

Na linha 82, trocar a regex por `require("../research/ferramentas/metadata.js").parseMarkdownFile(dossie).metadata` e exigir `!meta.legado_id` (mesma definicao do `projetar.js`; troca tambem o `TypeError` do `match` nulo, em dossie sem front matter, por mensagem legivel). Reconferir com o ataque A1 e A2 do RC-T-302.

## research/zeladoria/Z-105-projetar-js-imprime-null-para-claim-so-research-em-renderind.md

---
id: Z-105
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: aberta
alvo: projetar.js
origem: T-300 RC-T-300: projetar.js:529 interpola claim.text e status nulos
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Z-105 — projetar.js imprime null para claim so_research em renderIndex e na coluna de estado

## O que esta errado

<!-- uma frase, com arquivo e linha -->

## O menor conserto

<!-- o ato exato que resolve; se nao couber num ato, promova -->

## research/tarefas/T-300/outbox/codigo/ensaio-portao.js

// research-meta
// id: research.tarefas.T-300.ensaio-portao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
"use strict";

// T-300 (OP-1001) — mede O QUE O PORTAO EXIGE de uma pasta nova em research/evidencias/brain/ e
// faz o ENSAIO EM SECO do rito `claim-nativo` sobre o rascunho de T-299, tudo em COPIAS TEMPORARIAS
// FORA DO REPOSITORIO. Nada e escrito em research/ (a unica escrita no repositorio e a de --out).
//
// Uso: node ensaio-portao.js <raiz do repositorio> <scratch fora do repositorio> <--out outbox/tabelas>
//        <rascunho evidencia.md de T-299> <pasta com guardas-superficie.diff.txt e projetar.diff.txt (git apply -p1)>
//
// Casos (cada um e uma copia do repositorio rastreado por git, sem bundle/lease/outbox/projecoes):
//   A  controle: copia limpa                               (espera: validar PASSOU)
//   C  rascunho CRU de T-299 como brain/C-<N>, sem .log.md (espera: reprova so por falta de historico)
//   D  dossie nativo do rito + LINHA de propriedade.md com origem fingida no REGISTRY
//                                                           (espera: PASSA — o conferidor nao distingue)
//   F  dossie nativo do rito, SEM linha de propriedade.md   (espera: PASSA)
//   G  F + guarda (d) de guardas-superficie.js proposta     (espera: PASSA, 1 nativo)
//   H  F sem os campos de proveniencia + guarda (d)         (espera: REPROVA, campo a campo)
//   I  A + guarda (d)                                       (espera: PASSA, 0 nativos)
//   J  F com ator_executor = ator_critico + guarda (d)      (espera: REPROVA, atores distintos)
// Mais: propriedade.js isolado sobre tres linhas (vazia, autorreferente, REGISTRY fingido);
// projetar.js e projetar-espinha.js sobre F (antes e depois do conserto de projetar.js).
//
// Ground truth do proprio instrumento (aparece na saida): A passa; C-112 tem 1 linha no REGISTRY
// e em propriedade.md (controle positivo); 80 claims no REGISTRY; 76 dossies C-*, 76 com legado_id;
// sha256 das ferramentas copiadas igual ao do manifesto do bundle.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawn } = require("node:child_process");

function principal() {
const [ROOT, SCRATCH, OUT, RASCUNHO, PATCH] = process.argv.slice(2).map((p) => path.resolve(p));
if (!ROOT || !SCRATCH || !OUT || !RASCUNHO || !PATCH) { console.error("uso: ver cabecalho"); process.exit(2); }
if (SCRATCH.startsWith(ROOT + path.sep)) { console.error("scratch tem de ficar FORA do repositorio"); process.exit(2); }

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const lf = (s) => s.replace(/\r\n/g, "\n");
const linhas = [];
const say = (s = "") => { linhas.push(s); console.log(s); };
const bash = (cmd, cwd) => { try { return execFileSync("bash", ["-c", cmd], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).replace(/\r\n/g, "\n").trimEnd(); } catch (e) { return `EXIT ${e.status}\n${(e.stdout || "").toString().trimEnd()}\n${(e.stderr || "").toString().trimEnd()}`.trimEnd(); } };
const node = (args, cwd) => { try { return { code: 0, out: execFileSync(process.execPath, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }) }; } catch (e) { return { code: e.status, out: `${e.stdout || ""}${e.stderr || ""}` }; } };

// ---- 1. copia base -------------------------------------------------------------------------
fs.rmSync(SCRATCH, { recursive: true, force: true });
fs.mkdirSync(SCRATCH, { recursive: true });
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
const rastreados = git("ls-files", "-z", "research", "fontes-legadas", "lib", "package.json").split("\0").filter(Boolean);
const EXCLUI = /^research\/tarefas\/[^/]+\/(bundle|lease|outbox)\/|^research\/projecoes\//;
// outbox que wikilinks de dossies existentes apontam (sem elas o controle A falha por artefato da copia)
const EXTRAS = [...git("ls-files", "-z", "research/tarefas/T-286/outbox/resultado.md", "research/tarefas/T-287/outbox/resultado.md", "research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv", "research/tarefas/T-299/outbox").split("\0").filter(Boolean)];
const lista = [...rastreados.filter((f) => !EXCLUI.test(f)), ...EXTRAS];
const BASE = path.join(SCRATCH, "base");
for (const f of lista) {
  const dest = path.join(BASE, f);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(ROOT, f), dest);
}
say("# Ensaio do portao — T-300 (OP-1001)");
say("");
say("## 0. Instrumento e ground truth");
say(`- Node ${process.version}; ${bash("grep --version | head -1")}; ${git("--version").trim()}; plataforma ${process.platform}`);
say(`- arquivos rastreados (research, fontes-legadas, lib, package.json): ${rastreados.length}; copiados (menos bundle/lease/outbox/projecoes, mais ${EXTRAS.length} de outbox citados por wikilink): ${lista.length}`);

// ground truth do que a medicao presume (comandos do protocolo, sobre a copia)
const gt = (rotulo, cmd, esperado) => { const r = bash(cmd, BASE); say(`- ${rotulo}: \`${cmd}\` -> ${r.replace(/\n/g, " | ")} (esperado ${esperado}) ${String(r) === String(esperado) ? "OK" : "DIVERGE"}`); };
gt("maior C-NNN em brain/", "ls research/evidencias/brain | grep -E '^C-[0-9]+$' | sed 's/^C-//' | sort -n | tail -1", "112");
gt("maior C-NNN no REGISTRY", "grep -o -E '^\\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md | sed -E 's/^\\| C-([0-9]+) $/\\1/' | sort -n | tail -1", "112");
gt("claims no REGISTRY (denominador)", "grep -c -E '^\\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md", "80");
gt("dossies C-* com legado_id", "grep -l -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md | wc -l | tr -d ' '", "76");
gt("dossies C-* sem legado_id (nativos)", "grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md | wc -l | tr -d ' '", "0");
say(`- controle positivo do zero acima: \`grep -c -E '^\\| C-112 ' propriedade.md REGISTRY.md\` -> ${bash("grep -c -E '^\\| C-112 ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md", BASE).replace(/\n/g, " | ")} (esperado 1 em cada)`);
say(`- linha de propriedade.md para C-020 (dossie sem linha, precedente): \`grep -c -E '^\\| C-020 ' propriedade.md\` -> ${bash("grep -c -E '^\\| C-020 ' research/migracao/propriedade.md || true", BASE)}; dossie existe: ${fs.existsSync(path.join(BASE, "research/evidencias/brain/C-020/evidencia.md"))}`);

const provaBundle = fs.readFileSync(path.join(ROOT, "research/tarefas/T-300/bundle/prova-contexto.md"), "utf8");
say("- sha256 das ferramentas copiadas contra a prova de contexto do bundle (coluna manifest_sha256):");
let conferidas = 0;
for (const [, f, h] of provaBundle.matchAll(/\| \S+ \| (research\/ferramentas\/[^ |]+\.js|lib\/[^ |]+\.js) \| \S+ \| \S+ \|[^|]*\| ([0-9a-f]{64}) \|/g)) {
  const real = sha(fs.readFileSync(path.join(BASE, f)));
  conferidas += 1;
  say(`  - ${f}: ${real === h ? "IGUAL" : "DIVERGE"} (${h.slice(0, 12)})`);
}
if (!conferidas) throw new Error("nenhuma ferramenta conferida contra a prova de contexto: o instrumento nao leu nada");
say(`  - total conferidas: ${conferidas}`);
say("");

// ---- 2. rito aplicado ao rascunho (passos 1-8 de claim-nativo.md) ---------------------------
const BASE_CASO = (nome) => { const d = path.join(SCRATCH, nome); fs.cpSync(BASE, d, { recursive: true }); return d; };
const bloco = (titulo, corpo) => { say(`### ${titulo}`); say("```"); say(corpo); say("```"); };

function aplicarRito(raiz, opcoes = {}) {
  const rel = [];
  const draft = lf(fs.readFileSync(RASCUNHO, "utf8"));
  const rascunhoSha = sha(Buffer.from(draft, "utf8"));
  // passo 1 — condicao 1: reexecuta o artefato de T-299 e compara os digests declarados no rascunho
  const codigo = path.join(raiz, "research/tarefas/T-299/outbox/codigo/verificar-cadeia.js");
  const exec = node([codigo], raiz);
  const saidaSha = sha(Buffer.from(lf(exec.out), "utf8"));
  const codigoSha = sha(Buffer.from(lf(fs.readFileSync(codigo, "utf8")), "utf8"));
  const declCodigo = (draft.match(/c[oó]digo `([0-9a-f]{64})`/) || [])[1];
  const declSaida = (draft.match(/da sa[ií]da `([0-9a-f]{64})`/) || [])[1];
  rel.push(`passo 1 (cond. 1): reexecucao de verificar-cadeia.js: exit ${exec.code}; sha256(LF) codigo ${codigoSha === declCodigo ? "IGUAL" : "DIVERGE"} ao declarado (${(declCodigo || "?").slice(0, 8)}); saida ${saidaSha === declSaida ? "IGUAL" : "DIVERGE"} ao declarado (${(declSaida || "?").slice(0, 8)}); ground truth na saida: ${/pi\(1e6\)=78498|78498/.test(exec.out) ? "pi(1e6)=78498 presente" : "AUSENTE"}`);
  // passo 2 — condicao 2, no instante da criacao
  const bq = bash("node research/ferramentas/revisao-critica.js bloqueios", raiz);
  const ultima = bq.split("\n").filter(Boolean).pop();
  const chaves = bq.split("\n").map((l) => l.split(":")[0]);
  const alvos = ["T-299", "T-288", "T-298", "T-291", "OP-981", "C-091"];
  rel.push(`passo 2 (cond. 2): revisao-critica.js bloqueios -> "${ultima}"; chaves lidas: ${chaves.length - 1}; alguma chave em {${alvos.join(", ")}}: ${alvos.filter((a) => chaves.includes(a)).join(",") || "nenhuma"}; controle positivo (PSQ-RH-C-K-SERIE aparece): ${chaves.includes("PSQ-RH-C-K-SERIE") ? "sim" : "NAO"}`);
  // passos 3-4 — condicoes 3 e 4: parecer e evento existem, atores distintos
  const rcDir = path.join(raiz, "research/revisoes");
  const rcArq = fs.readdirSync(rcDir).filter((f) => f.startsWith("RC-T-299-") && !f.endsWith(".log.md"))[0];
  const rcTxt = lf(fs.readFileSync(path.join(rcDir, rcArq), "utf8"));
  const rcMeta = (k) => (rcTxt.match(new RegExp(`^${k}: (.+)$`, "m")) || [])[1];
  const evDir = path.join(raiz, "research/tarefas/T-299/eventos");
  const ev = (n) => lf(fs.readFileSync(path.join(evDir, fs.readdirSync(evDir).filter((f) => f.startsWith(n))[0]), "utf8"));
  const evMeta = (t, k) => (t.match(new RegExp(`^${k}: (.+)$`, "m")) || [])[1];
  const e6 = ev("000006"), e9 = ev("000009");
  const atores = { executor: evMeta(e6, "ator"), critico: rcMeta("ator"), integrador: evMeta(e9, "ator") };
  rel.push(`passos 3-4 (cond. 3 e 4): parecer ${rcMeta("id")} alvo_entidade ${rcMeta("alvo_entidade")} severidade ${rcMeta("severidade")} ator ${atores.critico}; evento 000006 (entrega) ator ${atores.executor}; evento 000009 estado_destino ${evMeta(e9, "estado_destino")} ator ${atores.integrador}; tres atores distintos: ${new Set(Object.values(atores)).size === 3 ? "sim" : "NAO"}`);
  // passo 4 — rigor: R0, R1 e R2 NAO entram em brain/. O candidato de T-299 e R2: o rito RECUSA aqui.
  const rigorCandidato = (draft.match(/^rigor: (R\d)$/m) || [])[1];
  const recusa = !new Set(["R3", "R4"]).has(rigorCandidato);
  rel.push(`passo 4 (rigor): candidato com rigor ${rigorCandidato}; ${recusa ? (opcoes.rigorR2 ? "o rito RECUSARIA (R0/R1/R2 nao entram); este caso CONTORNA o rito de proposito para medir o que o portao aceita sem a guarda" : "o rito RECUSA (R0/R1/R2 nao entram) e C-113 NAO seria criado; o que segue neste caso e SIMULACAO com rigor elevado a R3 so para exercitar a mecanica") : "entra"}`);
  // passo 5 — ID e reserva
  const maxDir = Number(bash("ls research/evidencias/brain | grep -E '^C-[0-9]+$' | sed 's/^C-//' | sort -n | tail -1", raiz));
  const maxReg = Number(bash("grep -o -E '^\\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md | sed -E 's/^\\| C-([0-9]+) $/\\1/' | sort -n | tail -1", raiz));
  const N = Math.max(maxDir, maxReg) + 1;
  const pasta = path.join(raiz, "research/evidencias/brain", `C-${N}`);
  fs.mkdirSync(pasta); // sem recursive: EEXIST = outro ator tomou o numero
  let segundo = "nao tentado";
  try { fs.mkdirSync(pasta); segundo = "NAO FALHOU (reserva nao e atomica!)"; } catch (e) { segundo = `falha ${e.code} (esperado EEXIST)`; }
  rel.push(`passo 5 (ID): max dossies ${maxDir}, max REGISTRY ${maxReg}, denominador REGISTRY ${bash("grep -c -E '^\\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md", raiz)}; ID = C-${N}; mkdir sem -p: ok; segundo mkdir: ${segundo}`);
  // passo 6 — exclusao do dual-write
  const ex = bash(`grep -c -E '^\\| C-${N} ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md`, raiz);
  const ctl = bash("grep -c -E '^\\| C-112 ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md", raiz);
  rel.push(`passo 6 (dual-write): C-${N} -> ${ex.replace(/\n/g, " | ")}; controle C-112 -> ${ctl.replace(/\n/g, " | ")}`);
  // passo 7 — edicoes (mecanicas, e consertos ditados por achado menor do parecer)
  let t = draft;
  const sub = (de, para, rotulo) => { if (!t.includes(de)) throw new Error(`edicao '${rotulo}' sem alvo no rascunho`); t = t.replace(de, () => para); rel.push(`  edicao: ${rotulo}`); };
  const ancora = `[[research/evidencias/brain/C-${N}/evidencia.md#^A-BRAIN-C-${N}]]`;
  sub("id: EVD-RASCUNHO-T-299", `id: EVD-A-BRAIN-C-${N}`, "mecanica: id");
  sub('alvo: "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"', `alvo: "${ancora}"`, "mecanica: alvo");
  sub('    - "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"', `    - "${ancora}"`, "mecanica: relacoes.apoia");
  const prov = [
    "origem_claim: nativa", "tarefa_origem: T-299", `parecer_merito: ${rcMeta("id")}`,
    `conformidade_evento: research/tarefas/T-299/eventos/${fs.readdirSync(evDir).filter((f) => f.startsWith("000009"))[0]}`,
    `ator_executor: ${atores.executor}`, `ator_critico: ${atores.critico}`, "ator_criacao: integrador-ensaio-t300",
    `rascunho_sha256: ${rascunhoSha}`,
  ].join("\n");
  sub("modo_sustentacao:\n  - argumento_teorico\n  - referencia_primaria\n  - evidencia_computacional\n", `modo_sustentacao:\n  - argumento_teorico\n  - referencia_primaria\n  - evidencia_computacional\n${prov}\n`, "mecanica: campos de proveniencia do molde");
  sub("# Rascunho de dossiê — forma fechada do ruído de Kummer de P-007", `# C-${N} — forma fechada do ruído de Kummer de P-007`, "mecanica: titulo");
  const m = t.match(/\n> \*\*Rascunho de proposta, não é dossiê criado\.\*\*[^\n]*\n/);
  if (!m) throw new Error("aviso de rascunho nao encontrado");
  sub(m[0], `\n> [!afirmacao] A-BRAIN-C-${N} — afirmacao_condicional\n> Forma fechada do ruído de Kummer de P-007: enunciado exato na seção \`Enunciado-alvo\` (condicional a Sander, Teorema 3).\n> Evidência: [[research/evidencias/brain/C-${N}/evidencia.md]]\n^A-BRAIN-C-${N}\n`, "mecanica: bloco [!afirmacao] no lugar do aviso de rascunho");
  sub("(0 falhas em 12 casos)", "(0 falhas em 12 casos; a coluna P1 reescreve a mesma soma de Legendre termo a termo e é só verificação de transcrição, não de Legendre — o contador independente de `v_p` é o de `RC-T-288`; P2 e P3 comparam representações diferentes)", "conserto RC-T-299 achado 3 (P1 tautologica)");
  sub("Node do ambiente, `estado_execucao: passou`.", "Node v26.7.0 (reexecutado por RC-T-299 e pelo integrador), `estado_execucao: passou`.", "conserto RC-T-299 achado 5(c) (versao do Node)");
  sub("- `tarefa_id: T-299`; autor de execução `cientista-t299`.", "- `tarefa_id: T-299`; autor de execução `cientista-t299`.\n- Varredura de pareceres bloqueantes (condição 2), feita por `RC-T-299` e **citada, não refeita aqui**: GNU grep 3.0; denominador 376 pareceres em `research/revisoes/`, 239 `estado: aberta`, 25 `severidade: bloqueante`; nenhum bloqueante aberto contra `T-299`, `T-288`, `T-298`, `T-291`, `OP-981`, `C-091`; controle positivo: `grep -l \"Sander\"` reencontra `RC-T-291` e `RC-T-298` (conserto `RC-T-299` achado 4).\n\n### Criação do dossiê (rito `claim-nativo`)\n\n- ID `C-" + N + "` reservado por `mkdir` sem `-p`; ausente do `REGISTRY` legado e de `propriedade.md` (passos 5 e 6 do rito, saídas no histórico).\n- Candidato: `research/tarefas/T-299/outbox/evidencia.md`, `sha256` (LF) `" + rascunhoSha + "` (campo `rascunho_sha256`); criado por `ator_criacao`, distinto do executor e do crítico.\n- Edições em relação ao candidato: só as mecânicas do §7(1) e os três consertos ditados por `RC-T-299` (achados 3, 4 e 5c), listados na entrada 1 do histórico.\n- Sem linha em `research/migracao/propriedade.md` e sem `legado_id`: não há legado a transcrever.", "conserto RC-T-299 achado 4 (varredura de bloqueantes) + secao de criacao");
  if (!opcoes.rigorR2) {
    t = t.replace("estado_documental: rascunho", "estado_documental: em_revisao").replace(/^rigor: R2$/m, "rigor: R3");
    t = t.trimEnd() + "\n- SIMULAÇÃO DE ENSAIO (T-300): `rigor` e `estado_documental` foram elevados a `R3` e `em_revisao` só para exercitar a mecânica do rito. O candidato real é R2 e o rito o recusa no passo 4; este dossiê não é a classificação de T-299 e não existe no repositório.\n";
  }
  if (opcoes.legadoInventado) t = t.replace(/^origem_claim: nativa$/m, `legado_id: C-${N}\norigem_claim: nativa`);
  if (opcoes.eventoCriacao) t = t.replace(/^conformidade_evento: .*$/m, "conformidade_evento: research/tarefas/T-299/eventos/000001-tarefa-criada.md");
  if (opcoes.semCampos) for (const campo of ["origem_claim", "tarefa_origem", "parecer_merito", "conformidade_evento", "ator_executor", "ator_critico", "ator_criacao", "rascunho_sha256"]) t = t.replace(new RegExp(`^${campo}: .*\\n`, "m"), "");
  if (opcoes.atoresIguais) t = t.replace(/^ator_critico: .*$/m, `ator_critico: ${atores.executor}`);
  fs.writeFileSync(path.join(pasta, "evidencia.md"), t, "utf8");
  // passo 8 — historico no mesmo ato, pela ferramenta
  const motivo = `claim nativo C-${N} criado a partir do candidato de T-299 porque as condicoes 1 a 4 conferem no instante da criacao: cond 1 reexecucao de verificar-cadeia.js com digests iguais; cond 2 revisao-critica.js bloqueios sem chave de T-299 e dependencias (denominador e controle positivo no ensaio); cond 3 ${rcMeta("id")} de ${atores.critico}; cond 4 evento 000009 de ${atores.integrador}; ID reservado por mkdir; edicoes: mecanicas do 7(1) e consertos de ${rcMeta("id")} achados 3, 4 e 5c`;
  const h = node(["research/ferramentas/historico.js", "criar", `research/evidencias/brain/C-${N}/evidencia.md`, "--papel", "revisor-integrador", "--origem", `T-299 (${rcMeta("id")}); ator_criacao integrador-ensaio-t300 (ENSAIO EM SECO)`, "--motivo", motivo], raiz);
  rel.push(`passo 8 (historico): historico.js criar -> exit ${h.code} ${h.out.trim()}`);
  return { N, pasta, rel, rascunhoSha, texto: t };
}

// ---- 3. execucao dos casos ----------------------------------------------------------------
const casos = {};
function rodar(nome, args, cwd) {
  return new Promise((res) => {
    const p = spawn(process.execPath, args, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let out = ""; p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d));
    p.on("close", (code) => res({ nome, code, out: lf(out) }));
  });
}
const aplicarDiff = (raiz, nomeDiff) => execFileSync("git", ["-c", "core.autocrlf=false", "apply", "-p1", path.join(PATCH, nomeDiff)], { cwd: raiz, encoding: "utf8" });

(async () => {
  // A
  casos.A = BASE_CASO("A");
  // C: rascunho cru, sem historico
  casos.C = BASE_CASO("C");
  const nC = Math.max(Number(bash("ls research/evidencias/brain | grep -E '^C-[0-9]+$' | sed 's/^C-//' | sort -n | tail -1", casos.C)), 112) + 1;
  fs.mkdirSync(path.join(casos.C, "research/evidencias/brain", `C-${nC}`));
  fs.copyFileSync(RASCUNHO, path.join(casos.C, "research/evidencias/brain", `C-${nC}`, "evidencia.md"));
  // F: rito aplicado
  casos.F = BASE_CASO("F");
  const rito = aplicarRito(casos.F);
  say("## 1. O rito aplicado ao rascunho de T-299 (caso F; o passo 4 RECUSA o candidato R2, e o resto e SIMULACAO com R3)");
  say("");
  rito.rel.forEach((l) => say(`- ${l}`));
  say("");
  // D: F + linha fingida
  casos.D = BASE_CASO("D");
  fs.cpSync(path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`), path.join(casos.D, "research/evidencias/brain", `C-${rito.N}`), { recursive: true });
  const regHash = sha(fs.readFileSync(path.join(casos.D, "fontes-legadas/brain/REGISTRY.md")));
  const propD = path.join(casos.D, "research/migracao/propriedade.md");
  let tp = fs.readFileSync(propD, "utf8"); const nl = tp.includes("\r\n") ? "\r\n" : "\n";
  tp = tp.replace(nl + nl + "## Regras da tabela", () => `${nl}| C-${rito.N} | obsidian | research/evidencias/brain/C-${rito.N}/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | ${regHash} | 2026-11-24T17:00:00-03:00 |${nl}${nl}## Regras da tabela`);
  fs.writeFileSync(propD, tp);
  // variantes com a guarda (d)
  casos.G = BASE_CASO("G"); fs.cpSync(path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`), path.join(casos.G, "research/evidencias/brain", `C-${rito.N}`), { recursive: true });
  casos.H = BASE_CASO("H");
  const ritoH = aplicarRito(casos.H, { semCampos: true });
  casos.I = BASE_CASO("I");
  casos.J = BASE_CASO("J");
  const ritoJ = aplicarRito(casos.J, { atoresIguais: true });
  // R: o candidato REAL (R2), contornando o rito de proposito; K1: legado_id inventado; K2: evento de criacao como conformidade
  casos.R = BASE_CASO("R");
  const ritoR = aplicarRito(casos.R, { rigorR2: true });
  casos.K1 = BASE_CASO("K1");
  aplicarRito(casos.K1, { legadoInventado: true });
  casos.K2 = BASE_CASO("K2");
  aplicarRito(casos.K2, { eventoCriacao: true });
  for (const k of ["G", "H", "I", "J", "R", "K1", "K2"]) aplicarDiff(casos[k], "guardas-superficie.diff.txt");

  // projetar.js e projetar-espinha.js sobre F, antes e depois do conserto de projetar.js
  say("## 2. Projecoes sobre o caso F (copia temporaria)");
  const pj0 = node(["research/ferramentas/projetar.js"], casos.F);
  say(`- projetar.js ORIGINAL (sha256 ${sha(fs.readFileSync(path.join(casos.F, "research/ferramentas/projetar.js"))).slice(0, 12)}): exit ${pj0.code}; ${pj0.out.split("\n").filter((l) => /TypeError|PROJECAO\]/.test(l)).join(" || ").slice(0, 300)}`);
  say(`  - arquivos escritos antes da falha (research/projecoes): ${fs.existsSync(path.join(casos.F, "research/projecoes")) ? fs.readdirSync(path.join(casos.F, "research/projecoes")).join(", ") : "nenhum"}`);
  const pjA = node(["research/ferramentas/projetar.js"], casos.A);
  say(`- projetar.js ORIGINAL sobre o controle A: exit ${pjA.code}; ${pjA.out.split("\n").filter((l) => /PROJECAO\] PASSOU/.test(l)).join(" || ")}`);
  const origem = fs.readFileSync(path.join(casos.F, "research/ferramentas/projetar.js"));
  aplicarDiff(casos.F, "projetar.diff.txt");
  const pj1 = node(["research/ferramentas/projetar.js"], casos.F);
  say(`- projetar.js COM o conserto de uma linha: exit ${pj1.code}; ${pj1.out.split("\n").filter((l) => /PROJECAO\] PASSOU/.test(l)).join(" || ")}`);
  const graph = JSON.parse(fs.readFileSync(path.join(casos.F, "research/projecoes/graph.json"), "utf8"));
  const cNovo = graph.claims.find((c) => c.id === `C-${rito.N}`);
  say(`  - claim C-${rito.N} em graph.json: ${JSON.stringify({ presente_em: cNovo && cNovo.presente_em, source: cNovo && cNovo.source, rigor: cNovo && cNovo.rigor, statement_type: cNovo && cNovo.statement_type })}; so_research: ${JSON.stringify(graph.reconciliacao.so_research)}`);
  fs.writeFileSync(path.join(casos.F, "research/ferramentas/projetar.js"), origem); // F volta a ser o estado do repositorio
  fs.rmSync(path.join(casos.F, "research/projecoes"), { recursive: true, force: true });
  const esp = node(["research/ferramentas/projetar-espinha.js"], casos.F);
  const espA = node(["research/ferramentas/projetar-espinha.js"], casos.A);
  say(`- projetar-espinha.js sobre F: ${esp.out.split("\n")[0]}; sobre o controle A: ${espA.out.split("\n")[0]} (diferenca = 0 mostra que o nativo, como C-020, nao entra; entra so dossie com linha em propriedade.md)`);
  fs.rmSync(path.join(casos.F, "research/projecoes"), { recursive: true, force: true });
  fs.rmSync(path.join(casos.A, "research/projecoes"), { recursive: true, force: true });
  say("");

  // propriedade.js isolado
  say("## 3. propriedade.js isolado (a conferencia que nao pode enfraquecer)");
  const propBase = fs.readFileSync(path.join(casos.F, "research/migracao/propriedade.md"), "utf8");
  const dossieF = path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`, "evidencia.md");
  const variantes = {
    "E1 linha nativa com origem_legada e hash_legado VAZIOS (fase migrada)": `| C-${rito.N} | research | research/evidencias/brain/C-${rito.N}/evidencia.md | migrada |  |  | 2026-11-24T17:00:00-03:00 |`,
    "E2 linha AUTORREFERENTE (origem_legada = o proprio dossie, hash conferindo, fase migrada)": `| C-${rito.N} | research | research/evidencias/brain/C-${rito.N}/evidencia.md | migrada | research/evidencias/brain/C-${rito.N}/evidencia.md | ${sha(fs.readFileSync(dossieF))} | 2026-11-24T17:00:00-03:00 |`,
    "E3 linha com origem FINGIDA no REGISTRY (C-N que o REGISTRY nao contem, fase preparada)": `| C-${rito.N} | obsidian | research/evidencias/brain/C-${rito.N}/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | ${regHash} | 2026-11-24T17:00:00-03:00 |`,
  };
  const ctlProp = node(["research/ferramentas/propriedade.js", "research/migracao/propriedade.md", "."], casos.F);
  say(`- controle (propriedade.md do repositorio, sem linha nova): ${ctlProp.out.replace(/\s+/g, " ").slice(0, 120)}`);
  let nlp = propBase.includes("\r\n") ? "\r\n" : "\n";
  for (const [rot, linha] of Object.entries(variantes)) {
    const arq = path.join(SCRATCH, `prop-${rot.slice(0, 2)}.md`);
    fs.writeFileSync(arq, propBase.replace(nlp + nlp + "## Regras da tabela", () => `${nlp}${linha}${nlp}${nlp}## Regras da tabela`));
    const r = node(["research/ferramentas/propriedade.js", arq, "."], casos.F);
    say(`- ${rot}: exit ${r.code}; ${r.out.replace(/\s+/g, " ").replace(/C:\\\\[^ ]*prop-E\d\.md/g, "<arquivo>").slice(0, 260)}`);
  }
  say("");

  // validar.js (lento, ~4-5 min por caso) e guardas-superficie.js (rapido)
  say("## 4. validar.js e guardas-superficie.js por caso");
  const grandes = ["A", "C", "D", "F"];
  const resultados = {};
  await Promise.all(grandes.map(async (k) => { resultados[k] = await rodar(k, ["research/ferramentas/validar.js"], casos[k]); }));
  for (const k of ["A", "C", "D", "F", "G", "H", "I", "J", "R", "K1", "K2"]) {
    const g = await rodar(k, ["research/ferramentas/guardas-superficie.js"], casos[k]);
    const v = resultados[k];
    say(`### caso ${k}`);
    if (v) { say("validar.js:"); say("```"); say(`exit ${v.code}\n${v.out.trim()}`); say("```"); }
    say("guardas-superficie.js:"); say("```"); say(`exit ${g.code}\n${g.out.trim()}`); say("```");
  }
  // saidas do rito (dossie e historico) para a outbox
  fs.writeFileSync(path.join(OUT, `ensaio-dossie-C-${rito.N}.evidencia.txt`), rito.texto, "utf8");
  fs.copyFileSync(path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`, "evidencia.log.md"), path.join(OUT, `ensaio-dossie-C-${rito.N}.evidencia.log.txt`));
  fs.writeFileSync(path.join(OUT, "ensaio-diff-rascunho-para-dossie.txt"), bash(`diff -u '${RASCUNHO.replace(/\\/g, "/")}' '${path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`, "evidencia.md").replace(/\\/g, "/")}'`, SCRATCH) + "\n", "utf8");
  fs.writeFileSync(path.join(OUT, "ensaio-portao.saida.txt"), linhas.join("\n") + "\n", "utf8");
  console.log("\nSaidas gravadas em", OUT);
})();
}

module.exports = { principal };
if (require.main === module) principal();

## research/tarefas/T-300/outbox/codigo/teste-claims-nativos.js

// research-meta
// id: research.tarefas.T-300.teste-claims-nativos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
"use strict";

// T-300 (OP-1001) — teste do diff proposto: guarda (d) `conferirClaimsNativos` em
// research/ferramentas/guardas-superficie.js e conserto de uma linha em projetar.js `renderHtml`.
// Instalado em research/testes/, resolve `../ferramentas/...`. Fora do repositorio (ensaio), as duas
// variaveis de ambiente apontam as copias ja corrigidas:
//   GUARDAS=<.../guardas-superficie.js>  PROJETAR=<.../projetar.js>  node --test teste-claims-nativos.js
// Fixtures vivem em diretorio temporario; o repositorio vivo nao e tocado.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const g = require(process.env.GUARDAS || "../ferramentas/guardas-superficie.js");
const projetar = require(process.env.PROJETAR || "../ferramentas/projetar.js");

const N = "C-200";
const ANCORA = `[[research/evidencias/brain/${N}/evidencia.md#^A-BRAIN-${N}]]`;
const cabecalho = (extra = {}) => {
  const c = {
    id: `EVD-A-BRAIN-${N}`, tipo_documento: "evidencia.dossie", estado_documental: "em_revisao", autoria: "Guilherme Farias Lima",
    criado_em: "2026-11-24", atualizado_em: "2026-11-24", alvo: `"${ANCORA}"`, tipo_enunciado: "afirmacao_condicional",
    estado_epistemico: "apoiado", rigor: "R3", originalidade: "nao_avaliada",
    origem_claim: "nativa", tarefa_origem: "T-900", parecer_merito: "RC-T-900", conformidade_evento: "research/tarefas/T-900/eventos/000009-tarefa-transicao.md",
    ator_executor: "exec-a", ator_critico: "crit-b", ator_criacao: "integ-c", rascunho_sha256: "ab" + "0".repeat(62), ...extra,
  };
  const linhas = Object.entries(c).filter(([, v]) => v !== null).map(([k, v]) => `${k}: ${v}`);
  return ["---", ...linhas, "modo_sustentacao:", "  - argumento_teorico", "---"].join("\n");
};
const corpo = `\n\n# ${N}\n\n> [!afirmacao] A-BRAIN-${N} — afirmacao_condicional\n> enunciado\n> Evidência: [[research/evidencias/brain/${N}/evidencia.md]]\n^A-BRAIN-${N}\n\n## Enunciado-alvo\n\ntexto\n`;

function fixture({ extra = {}, semBloco = false, registry = "| C-001 | claim |\n", propriedade = null, parecer = true, evento = true, tarefa = true, legado = null, eventoMeta = "tarefa_id: T-900\nestado_destino: concluida" } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t300-"));
  const w = (rel, txt) => { const d = path.join(root, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, txt); };
  w(`research/evidencias/brain/${N}/evidencia.md`, cabecalho({ ...extra, ...(legado ? { legado_id: legado } : {}) }) + (semBloco ? "\n\n# x\n" : corpo));
  w("fontes-legadas/brain/REGISTRY.md", registry);
  w("research/migracao/propriedade.md", propriedade || "# vazio\n");
  if (tarefa) w("research/tarefas/T-900/tarefa.md", "---\nid: T-900\n---\n");
  if (evento) {
    w("research/tarefas/T-900/eventos/000009-tarefa-transicao.md", `---\n${eventoMeta}\n---\n`);
    w("research/tarefas/T-900/eventos/000001-tarefa-criada.md", "---\ntarefa_id: T-900\ntipo_evento: tarefa.criada\n---\n");
  }
  if (parecer) w("research/revisoes/RC-T-900-x.md", "---\nid: RC-T-900\nalvo_entidade: T-900\n---\n");
  return { root, issues: () => { const i = []; const n = g.conferirClaimsNativos(root, i); return { i, n }; }, limpar: () => fs.rmSync(root, { recursive: true, force: true }) };
}
const com = (opts, fn) => () => { const f = fixture(opts); try { fn(f); } finally { f.limpar(); } };
const acusa = (achados, trecho) => assert(achados.some((x) => x.includes(trecho)), `esperava '${trecho}' em ${JSON.stringify(achados)}`);

function registrar() {
test("T-300 (d): claim nativo conforme gera zero achado e conta 1", com({}, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 1); }));
test("T-300 (d): dossie legado de verdade (legado_id = pasta, ID no REGISTRY) nao conta como nativo e nao gera achado", com({ legado: N, registry: `| ${N} | claim legado |\n`, extra: { origem_claim: null, tarefa_origem: null, rigor: "R2" } }, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 0); }));
test("T-300 K1: legado_id INVENTADO (ID fora do REGISTRY e de propriedade.md) reprova: nativo disfarcado nao escapa", com({ legado: N, extra: { origem_claim: null, tarefa_origem: null } }, (f) => { const { i, n } = f.issues(); acusa(i, "sem linha no REGISTRY legado nem em propriedade.md"); assert.equal(n, 0); }));
test("T-300 K1: legado_id diferente da pasta reprova", com({ legado: "C-001", registry: "| C-001 | claim |\n| C-200 | claim |\n", extra: { origem_claim: null, tarefa_origem: null } }, (f) => acusa(f.issues().i, "legado_id C-001 difere da pasta C-200")));
test("T-300 K1: legado_id com linha so em propriedade.md (sem REGISTRY) passa", com({ legado: N, propriedade: `| Entidade | Origem atual |\n|---|---|\n| ${N} | obsidian |\n`, extra: { origem_claim: null, tarefa_origem: null } }, (f) => assert.deepEqual(f.issues().i, [])));
test("T-300 K2: evento de CRIACAO da tarefa (000001, sem estado_destino) como conformidade_evento reprova", com({ extra: { conformidade_evento: "research/tarefas/T-900/eventos/000001-tarefa-criada.md" } }, (f) => acusa(f.issues().i, "o evento de aceite exige 'concluida'")));
test("T-300 K2: evento com estado_destino diferente de concluida reprova", com({ eventoMeta: "tarefa_id: T-900\nestado_destino: em_conformidade" }, (f) => acusa(f.issues().i, "estado_destino 'em_conformidade'")));
test("T-300 K2: evento concluida de OUTRA tarefa (tarefa_id) reprova", com({ eventoMeta: "tarefa_id: T-777\nestado_destino: concluida" }, (f) => acusa(f.issues().i, "tarefa_id 'T-777' diferente de tarefa_origem T-900")));
test("T-300 K3 (controle): o fixture conforme que K1 e K2 mutilam passa limpo, com 1 nativo contado; entao K1 e K2 reprovaram pela regra, nao por fixture quebrado", com({}, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 1); }));
test("T-300 (d): brain/ inexistente devolve 0", () => { const r = fs.mkdtempSync(path.join(os.tmpdir(), "t300-")); try { assert.equal(g.conferirClaimsNativos(r, []), 0); } finally { fs.rmSync(r, { recursive: true, force: true }); } });

for (const campo of ["origem_claim", "tarefa_origem", "parecer_merito", "conformidade_evento", "ator_executor", "ator_critico", "ator_criacao", "rascunho_sha256"]) {
  test(`T-300 (d): sem o campo ${campo} reprova`, com({ extra: { [campo]: null } }, (f) => acusa(f.issues().i, `sem campo ${campo}`)));
}
test("T-300 (d): origem_claim diferente de nativa reprova", com({ extra: { origem_claim: "migrada" } }, (f) => acusa(f.issues().i, "origem_claim deve ser 'nativa'")));
test("T-300 (d): id fora do padrao reprova", com({ extra: { id: "EVD-X" } }, (f) => acusa(f.issues().i, `id deve ser EVD-A-BRAIN-${N}`)));
test("T-300 (d): alvo placeholder reprova (o portao de validar.js nao confere isto)", com({ extra: { alvo: '"[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"' } }, (f) => acusa(f.issues().i, "alvo deve ser a ancora")));
test("T-300 (d): sem o block ID reprova", com({ semBloco: true }, (f) => acusa(f.issues().i, `falta o block ID ^A-BRAIN-${N}`)));
test("T-300 (d): ID existente no REGISTRY reprova (dual-write)", com({ registry: `| ${N} | claim legado |\n` }, (f) => acusa(f.issues().i, "existe no REGISTRY legado")));
test("T-300 (d): linha em propriedade.md reprova", com({ propriedade: `| Entidade | Origem atual |\n|---|---|\n| ${N} | obsidian |\n` }, (f) => acusa(f.issues().i, "tem linha em propriedade.md")));
for (const rigor of ["R0", "R1", "R2"]) {
  for (const estado of ["rascunho", "em_revisao", "ativo"]) {
    test(`T-300 (d): rigor ${rigor} em ${estado} reprova (R0, R1 e R2 nao entram em brain/)`, com({ extra: { rigor, estado_documental: estado } }, (f) => acusa(f.issues().i, `rigor ${rigor} nao entra na superficie canonica`)));
  }
}
test("T-300 (d): R3 em em_revisao e R4 passam", () => { for (const rigor of ["R3", "R4"]) { const f = fixture({ extra: { rigor } }); try { assert.deepEqual(f.issues().i, []); } finally { f.limpar(); } } });
test("T-300 (d): tarefa_origem inexistente reprova", com({ tarefa: false }, (f) => acusa(f.issues().i, "tarefa_origem T-900 nao existe")));
test("T-300 (d): evento de conformidade inexistente reprova", com({ evento: false }, (f) => acusa(f.issues().i, "conformidade_evento research/tarefas/T-900/eventos/000009-tarefa-transicao.md nao existe")));
test("T-300 (d): evento de OUTRA tarefa reprova", com({ extra: { conformidade_evento: "research/tarefas/T-901/eventos/000009-tarefa-transicao.md" } }, (f) => acusa(f.issues().i, "deve estar em research/tarefas/T-900/eventos/")));
test("T-300 (d): parecer inexistente reprova", com({ parecer: false }, (f) => acusa(f.issues().i, "parecer_merito RC-T-900 nao existe com alvo_entidade T-900")));
test("T-300 (d): parecer com alvo_entidade de outra tarefa reprova", com({ extra: { parecer_merito: "RC-T-900" } }, (f) => {
  fs.writeFileSync(path.join(f.root, "research/revisoes/RC-T-900-x.md"), "---\nid: RC-T-900\nalvo_entidade: T-777\n---\n");
  acusa(f.issues().i, "nao existe com alvo_entidade T-900");
}));
test("T-300 (d): executor igual ao critico reprova", com({ extra: { ator_critico: "exec-a" } }, (f) => acusa(f.issues().i, "tres atores distintos")));
test("T-300 (d): criador igual ao executor reprova", com({ extra: { ator_criacao: "exec-a" } }, (f) => acusa(f.issues().i, "tres atores distintos")));

test("T-300 projetar.js: renderHtml aceita claim so_research com text null (antes: TypeError)", () => {
  const graph = { claims: [{ id: "C-1", status: "confirmed", text: "a < b", source: "obsidian" }, { id: "C-2", status: null, text: null, source: "research" }] };
  const html = projetar.renderHtml(graph);
  assert.match(html, /<td>C-2<\/td>/);
  assert.match(html, /a &lt; b/);
});
}

module.exports = { registrar };
if (require.main === module) registrar();

## research/tarefas/T-302/outbox/codigo/ensaio-brain-file-backend.js

// research-meta
// id: research.tarefas.T-302.ensaio-brain-file-backend
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-26
// atualizado_em: 2026-11-26
"use strict";

// T-302 (OP-1011) — mede como o grafo marca um claim nativo e prova o diff de
// test/brain-file-backend.test.js numa COPIA TEMPORARIA do repositorio FORA dele.
// Nada e escrito no repositorio: a unica escrita fora do scratch e a de --out (outbox/tabelas).
//
// Uso: node ensaio-brain-file-backend.js <raiz do repositorio> <scratch fora do repositorio> <pasta --out>
//        <diff do teste (git apply -p1)> [--so-medir]
//   --so-medir: so as fases 1 a 3 (medicao com o teste ORIGINAL), sem diff e sem npm test.
// Modo interno: node ensaio-brain-file-backend.js --grafo <raiz>   (JSON do grafo, usado em subprocesso)
//
// Casos do teste novo (cada um sobre a mesma copia, estado montado e desmontado pelo script):
//   1 sem nativo                                   espera PASSA
//   2 com nativo valido (sem legado_id)            espera PASSA
//   3 extra NAO nativo (C-999 empurrado no grafo)  espera FALHA
//   4 legado faltando (um claim do REGISTRY some)  espera FALHA
//   5 nativo disfarcado: dossie com legado_id inventado, em pasta de mesmo nome  espera FALHA
//   6 nativo + legado faltando (contagem total igual a do REGISTRY)             espera FALHA
// O teste ORIGINAL roda nos mesmos casos, para contraste.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawnSync } = require("node:child_process");

if (process.argv[2] === "--grafo") {
  const raiz = path.resolve(process.argv[3]);
  const { buildGraph } = require(path.join(raiz, "research/ferramentas/projetar.js"));
  const g = buildGraph({ projectRoot: raiz });
  const so = g.claims.filter((c) => c.presente_em === "so_research");
  const ref = g.claims.find((c) => c.id === "C-046");
  console.log(JSON.stringify({
    claims: g.claims.length, retractions: g.retractions.length, stats: g.meta.stats,
    reconciliacao: { total: g.reconciliacao.total, no_registry: g.reconciliacao.no_registry, com_dossie: g.reconciliacao.com_dossie, ambos: g.reconciliacao.ambos, so_legado: g.reconciliacao.so_legado, so_research: g.reconciliacao.so_research },
    so_research: so, c046_status: ref ? ref.status : null,
    chaves_nativo: so.length ? Object.keys(so[0]) : [],
  }));
  process.exit(0);
}

function principal() {
  const args = process.argv.slice(2);
  const soMedir = args.includes("--so-medir");
  const [ROOT, SCRATCH, OUT, DIFF] = args.filter((a) => !a.startsWith("--")).map((p) => path.resolve(p));
  if (!ROOT || !SCRATCH || !OUT || (!DIFF && !soMedir)) { console.error("uso: ver cabecalho"); process.exit(2); }
  if (SCRATCH.startsWith(ROOT + path.sep)) { console.error("scratch tem de ficar FORA do repositorio"); process.exit(2); }

  const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
  const lf = (s) => s.replace(/\r\n/g, "\n");
  const linhas = [];
  const say = (s = "") => { linhas.push(s); console.log(s); };
  const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
  const node = (argv, cwd, extra = {}) => {
    const r = spawnSync(process.execPath, argv, { cwd, encoding: "utf8", maxBuffer: 1 << 28, ...extra });
    return { code: r.status, out: `${r.stdout || ""}${r.stderr || ""}` };
  };
  const bloco = (titulo, corpo) => { say(`### ${titulo}`); say("```"); say(corpo); say("```"); };

  // ---- 1. copia base --------------------------------------------------------------------------
  fs.rmSync(SCRATCH, { recursive: true, force: true });
  const COPIA = path.join(SCRATCH, "copia");
  fs.mkdirSync(COPIA, { recursive: true });
  const rastreados = git("ls-files", "-z", "research", "fontes-legadas", "lib", "test", "public", "artigos", "brain.js", "server.js", "package.json", "package-lock.json", ".gitattributes", ".gitignore", "AGENTS.md", "CLASSIFICACAO-2026-08-31.md", "FUNCIONAMENTO.md", "LEIA-ME-WORKTREE.md", "info_clique.txt").split("\0").filter(Boolean);
  // so o que o git rastreia E existe no disco (arquivo apagado e ainda nao commitado nao e copiado)
  let copiados = 0;
  for (const f of rastreados) {
    const origem = path.join(ROOT, f);
    // gitlink (diretorio rastreado como submodulo, ex.: research/tarefas/T-198/outbox/.lean-work/.lake/packages/Cli) nao e arquivo
    if (!fs.existsSync(origem) || !fs.statSync(origem).isFile()) continue;
    const dest = path.join(COPIA, f);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(origem, dest);
    copiados += 1;
  }
  const P = (...p) => path.join(COPIA, ...p);

  say("# Ensaio — T-302 (OP-1011): test/brain-file-backend.test.js e claim nativo");
  say("");
  say("## 0. Instrumento e ground truth");
  say(`- Node ${process.version}; ${git("--version").trim()}; plataforma ${process.platform}`);
  say(`- arquivos rastreados nas raizes copiadas: ${rastreados.length}; copiados (existem no disco): ${copiados}; copia em scratch fora do repositorio`);
  const manifesto = fs.readFileSync(path.join(ROOT, "research/tarefas/T-302/manifesto-montagem.md"), "utf8");
  let conferidas = 0, divergentes = 0;
  for (const [, f, h] of manifesto.matchAll(/\| \S+ \| ((?:research\/ferramentas\/|lib\/|test\/|research\/testes\/)[^ |]+\.js|brain\.js) \| ([0-9a-f]{64}) \|/g)) {
    if (!fs.existsSync(P(f))) continue;
    const real = sha(fs.readFileSync(P(f)));
    conferidas += 1;
    if (real !== h) { divergentes += 1; say(`  - DIVERGE ${f}: copia ${real.slice(0, 12)} manifesto ${h.slice(0, 12)}`); }
  }
  if (!conferidas) throw new Error("nenhum sha256 conferido contra o manifesto: o instrumento nao leu nada");
  say(`- sha256 das fontes JS copiadas contra manifesto-montagem.md: conferidas ${conferidas}, divergentes ${divergentes}`);

  const { parseRegistryFile } = require(path.join(COPIA, "lib/registry-parser.js"));
  const { caminhoLegado } = require(path.join(COPIA, "lib/legado.js"));
  const registry = parseRegistryFile(caminhoLegado(COPIA, "brain", "REGISTRY.md"));
  const dirBrain = P("research/evidencias/brain");
  const pastas = fs.readdirSync(dirBrain, { withFileTypes: true }).filter((e) => e.isDirectory() && /^C-\d+$/.test(e.name)).map((e) => e.name);
  const comLegado = pastas.filter((n) => /^legado_id:/m.test(fs.readFileSync(path.join(dirBrain, n, "evidencia.md"), "utf8")));
  say(`- REGISTRY (parseRegistryFile da copia): ${registry.claims.length} claims, ${registry.retractions.length} retractions, ${registry.claims.filter((c) => c.status === "CONFIRMED").length} CONFIRMED`);
  say(`- dossies C-* em research/evidencias/brain da copia: ${pastas.length}; com legado_id: ${comLegado.length}; nativos (sem legado_id): ${pastas.length - comLegado.length}`);
  say(`- controle positivo: C-046 esta no REGISTRY: ${registry.claims.some((c) => c.id === "C-046")}; C-113 NAO esta (colisao): ${!registry.claims.some((c) => c.id === "C-113")}; pasta C-113 inexistente na copia: ${!fs.existsSync(P("research/evidencias/brain/C-113"))}`);
  if (pastas.length - comLegado.length !== 0) throw new Error("a copia ja tem claim nativo: o caso 'sem nativo' nao seria sem nativo");
  say("");

  // ---- dossie nativo ficticio (molde de claim-nativo.md sec.9; nao e o C-113 real) ------------
  const dossie = (N, { legadoId = null } = {}) => {
    const ancora = `[[research/evidencias/brain/${N}/evidencia.md#^A-BRAIN-${N}]]`;
    const c = {
      id: `EVD-A-BRAIN-${N}`, tipo_documento: "evidencia.dossie", estado_documental: "ativo", autoria: "Guilherme Farias Lima",
      criado_em: "2026-11-26", atualizado_em: "2026-11-26", alvo: `"${ancora}"`, tipo_enunciado: "afirmacao_condicional",
      estado_epistemico: "apoiado", rigor: "R3", originalidade: "nao_avaliada",
      origem_claim: "nativa", tarefa_origem: "T-900", parecer_merito: "RC-T-900", conformidade_evento: "research/tarefas/T-900/eventos/000009-tarefa-transicao.md",
      ator_executor: "exec-a", ator_critico: "crit-b", ator_criacao: "integ-c", rascunho_sha256: "ab" + "0".repeat(62),
    };
    if (legadoId) c.legado_id = legadoId;
    const cab = ["---", ...Object.entries(c).map(([k, v]) => `${k}: ${v}`), "modo_sustentacao:", "  - argumento_teorico", "---"].join("\n");
    return `${cab}\n\n# ${N}\n\n> [!afirmacao] A-BRAIN-${N} — afirmacao_condicional\n> enunciado ficticio do ensaio T-302\n> Evidência: [[research/evidencias/brain/${N}/evidencia.md]]\n^A-BRAIN-${N}\n\n## Enunciado-alvo\n\ntexto\n`;
  };
  // Tarefa, evento de aceite e parecer FICTICIOS (T-900/RC-T-900), na copia, para o dossie passar a guarda (d)
  // e o npm test com nativo nao reprovar por fixture quebrado (fixture de teste-claims-nativos.js).
  const apoio = [
    ["research/tarefas/T-900/tarefa.md", "---\nid: T-900\n---\n"],
    ["research/tarefas/T-900/eventos/000009-tarefa-transicao.md", "---\ntarefa_id: T-900\nestado_destino: concluida\n---\n"],
    ["research/tarefas/T-900/eventos/000001-tarefa-criada.md", "---\ntarefa_id: T-900\ntipo_evento: tarefa.criada\n---\n"],
    ["research/revisoes/RC-T-900-x.md", "---\nid: RC-T-900\nalvo_entidade: T-900\n---\n"],
  ];
  const poeDossie = (pasta, opcoes) => {
    fs.mkdirSync(P("research/evidencias/brain", pasta), { recursive: true });
    fs.writeFileSync(P("research/evidencias/brain", pasta, "evidencia.md"), dossie(pasta, opcoes));
    for (const [rel, txt] of apoio) { fs.mkdirSync(path.dirname(P(rel)), { recursive: true }); fs.writeFileSync(P(rel), txt); }
  };
  const tiraDossie = (pasta) => {
    fs.rmSync(P("research/evidencias/brain", pasta), { recursive: true, force: true });
    fs.rmSync(P("research/tarefas/T-900"), { recursive: true, force: true });
    fs.rmSync(P("research/revisoes/RC-T-900-x.md"), { force: true });
  };

  // ---- mutacoes da projecao (so na copia): simulam defeito de projetar.js --------------------
  const PROJETAR = P("research/ferramentas/projetar.js");
  const projetarOriginal = fs.readFileSync(PROJETAR, "utf8");
  const idFalta = registry.claims[10].id;
  const mutar = (nome) => {
    let t = projetarOriginal, de, para;
    if (nome === "legado-falta") {
      de = "const claims = registry.claims.map((claim) => ({";
      para = `const claims = registry.claims.filter((claim) => claim.id !== ${JSON.stringify(idFalta)}).map((claim) => ({`;
    } else if (nome === "extra-nao-nativo") {
      de = "  return {\n    claims,\n    reconciliacao: {";
      para = "  claims.push({ id: \"C-999\", text: \"extra fabricado\", status: null, frontier: null, date: null, detail: null, evidence: null, retraction: null, source: \"obsidian\", presente_em: \"so_legado\" });\n  return {\n    claims,\n    reconciliacao: {";
    } else throw new Error(`mutacao desconhecida ${nome}`);
    if (!t.includes(de) || t.split(de).length !== 2) throw new Error(`mutacao ${nome}: ancora ausente ou nao unica em projetar.js da copia`);
    fs.writeFileSync(PROJETAR, t.replace(de, () => para));
  };
  const desmutar = () => fs.writeFileSync(PROJETAR, projetarOriginal);

  // ---- grafo ----------------------------------------------------------------------------------
  const grafo = () => { const r = node([__filename, "--grafo", COPIA], COPIA); if (r.code !== 0) throw new Error(`--grafo saiu ${r.code}: ${r.out}`); return JSON.parse(r.out.trim().split("\n").pop()); };

  // ---- 2. medicao: como o grafo marca o nativo ------------------------------------------------
  say("## 1. Como projetar.js marca o claim nativo (grafo da copia)");
  const g0 = grafo();
  poeDossie("C-113");
  const g1 = grafo();
  tiraDossie("C-113");
  say(`- sem nativo: claims ${g0.claims}, retractions ${g0.retractions}, claims_confirmed ${g0.stats.claims_confirmed}, claims_so_research ${g0.stats.claims_so_research}, claims_so_legado ${g0.stats.claims_so_legado}, claims_em_ambos ${g0.stats.claims_em_ambos}`);
  say(`- com nativo (C-113 ficticio): claims ${g1.claims}, retractions ${g1.retractions}, claims_confirmed ${g1.stats.claims_confirmed}, claims_so_research ${g1.stats.claims_so_research}, claims_so_legado ${g1.stats.claims_so_legado}, claims_em_ambos ${g1.stats.claims_em_ambos}`);
  say(`- diferenca (com - sem), por quantidade: claims ${g1.claims - g0.claims}, retractions ${g1.retractions - g0.retractions}, claims_confirmed ${g1.stats.claims_confirmed - g0.stats.claims_confirmed}, claims_partial ${g1.stats.claims_partial - g0.stats.claims_partial}, claims_retracted ${g1.stats.claims_retracted - g0.stats.claims_retracted}, claims_contested ${g1.stats.claims_contested - g0.stats.claims_contested}`);
  say(`- C-046 status: sem ${g0.c046_status}; com ${g1.c046_status}`);
  say(`- reconciliacao com nativo: total ${g1.reconciliacao.total}, no_registry ${g1.reconciliacao.no_registry}, com_dossie ${g1.reconciliacao.com_dossie}, ambos ${g1.reconciliacao.ambos}, so_legado ${JSON.stringify(g1.reconciliacao.so_legado)}, so_research ${JSON.stringify(g1.reconciliacao.so_research)}`);
  bloco("entrada do nativo em graph.claims", JSON.stringify(g1.so_research, null, 2));
  say(`- chaves da entrada nativa: ${JSON.stringify(g1.chaves_nativo)}`);
  say("");

  // ---- 3. teste ORIGINAL com e sem nativo -----------------------------------------------------
  const TESTE = P("test/brain-file-backend.test.js");
  const TESTE_ORIG = P("test/brain-file-backend.orig.test.js");
  fs.copyFileSync(TESTE, TESTE_ORIG);
  const origSha = sha(Buffer.from(lf(fs.readFileSync(TESTE, "utf8")), "utf8"));
  const rodaTeste = (arquivo) => {
    const r = node(["--test", "--test-reporter=tap", arquivo], COPIA);
    const pass = Number((r.out.match(/^# pass (\d+)/m) || [])[1]);
    const fail = Number((r.out.match(/^# fail (\d+)/m) || [])[1]);
    const falhas = [...r.out.matchAll(/^not ok \d+ - (.+)$/gm)].map((m) => m[1]);
    const msg = [...r.out.matchAll(/^\s+(error|expected|actual): (.+)$/gm)].map((m) => `${m[1]} ${m[2]}`).slice(0, 4).join("; ");
    return { code: r.code, pass, fail, falhas, msg, out: r.out };
  };
  const fmt = (r) => `exit ${r.code}; pass ${r.pass}; fail ${r.fail}${r.falhas.length ? `; reprovou: ${r.falhas.join(" | ")}` : ""}${r.msg ? `; ${r.msg}` : ""}`;
  say("## 2. Teste ORIGINAL (sha256 LF " + origSha.slice(0, 12) + ") na copia");
  const o0 = rodaTeste(TESTE_ORIG);
  say(`- sem nativo: ${fmt(o0)}`);
  poeDossie("C-113");
  const o1 = rodaTeste(TESTE_ORIG);
  tiraDossie("C-113");
  say(`- com nativo: ${fmt(o1)}`);
  say("- leitura: os asserts de brain-file-backend.test.js que mudam com um nativo sao os que comparam body.claims.length ao REGISTRY; os de retractions, claims_confirmed e C-046 estao na mesma funcao de teste e so nao rodam se o primeiro falhar (assert lanca). Os tres foram medidos isoladamente na secao 1 (diferenca zero).");
  say("");

  // ---- 4. varredura de asserts que contam claims contra o REGISTRY ----------------------------
  say("## 3. Varredura de asserts que contam claims contra o REGISTRY");
  const gg = (padrao, ...alvos) => { try { return execFileSync("git", ["grep", "-n", "-E", padrao, "--", ...alvos], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 }).trimEnd(); } catch (e) { return e.status === 1 ? "" : `ERRO git grep status ${e.status}: ${(e.stderr || "").toString()}`; } };
  const lista = git("ls-files", "test", "research/testes").split("\n").filter(Boolean);
  say(`- motor: git grep -n -E (${git("--version").trim()}), sem -i e sem -F; denominador: ${lista.length} arquivos rastreados em test/ e research/testes/ (${lista.filter((f) => f.endsWith(".js")).length} .js)`);
  const padroes = [
    ["parseRegistryFile", "parseRegistryFile"],
    ["registry.claims (uso do REGISTRY como contagem)", "registry\\.claims"],
    ["claims.length", "claims\\.length"],
    ["retractions.length", "retractions\\.length"],
    ["claims_confirmed / claims_so_*", "claims_confirmed|claims_so_|claims_em_ambos"],
    ["so_research", "so_research"],
    ["reconciliacao", "reconciliacao"],
    ["buildGraph", "buildGraph"],
    ["/api/brain/graph", "api/brain/graph"],
  ];
  for (const [rotulo, pad] of padroes) {
    const r = gg(pad, "test", "research/testes");
    const n = r ? r.split("\n").length : 0;
    say(`- \`${pad}\` (${rotulo}): ${n} linhas`);
    if (r) for (const l of r.split("\n")) say(`    ${l.length > 220 ? l.slice(0, 220) + "..." : l}`);
  }
  const controle = gg("parseRegistryFile", "test/brain-file-backend.test.js");
  say(`- controle positivo: \`parseRegistryFile\` em test/brain-file-backend.test.js: ${controle ? controle.split("\n").length : 0} linhas (esperado >= 1; o instrumento le)`);
  say("- leitura (comentario do executor, nao comando): so test/brain-file-backend.test.js linhas 69-71 comparam o grafo ao REGISTRY por contagem; research/testes/nucleo.test.js linhas 181-182 ja usam graph.reconciliacao.so_research; test/registry-parser.test.js nao chama buildGraph.");
  say("");

  if (soMedir) {
    fs.writeFileSync(path.join(OUT, "ensaio-brain-file-backend.medicao.txt"), linhas.join("\n") + "\n");
    return;
  }

  // ---- 5. diff e os casos ---------------------------------------------------------------------
  say("## 4. Diff aplicado e os casos (teste NOVO vs ORIGINAL)");
  const diffTxt = fs.readFileSync(DIFF, "utf8");
  say(`- diff: ${path.basename(DIFF)}, ${diffTxt.split("\n").length} linhas, sha256 (LF) ${sha(Buffer.from(lf(diffTxt), "utf8")).slice(0, 16)}`);
  const ck = spawnSync("git", ["apply", "-p1", "--check", DIFF], { cwd: COPIA, encoding: "utf8" });
  say(`- git apply -p1 --check na copia: exit ${ck.status} ${ck.stderr.trim()}`);
  if (ck.status !== 0) throw new Error("diff nao aplica");
  const ap = spawnSync("git", ["apply", "-p1", DIFF], { cwd: COPIA, encoding: "utf8" });
  if (ap.status !== 0) throw new Error(`git apply falhou: ${ap.stderr}`);
  const novoSha = sha(Buffer.from(lf(fs.readFileSync(TESTE, "utf8")), "utf8"));
  say(`- sha256 (LF) do teste: original ${origSha.slice(0, 12)} -> novo ${novoSha.slice(0, 12)}`);
  if (novoSha === origSha) throw new Error("o diff nao mudou o teste");
  say(`- ground truth do teste novo: o caso 1 abaixo tem de passar; os casos 3, 4, 5 e 6 reprovam pela regra apenas se o caso 2 (nativo valido) tambem passa (controle K3: o instrumento nao reprova por quebra do proprio ensaio)`);
  say("");

  const casos = [
    { n: 1, nome: "sem nativo", espera: "PASSA", prep: () => {}, desfaz: () => {} },
    { n: 2, nome: "com nativo valido (C-113 ficticio, sem legado_id)", espera: "PASSA", prep: () => poeDossie("C-113"), desfaz: () => tiraDossie("C-113") },
    { n: 3, nome: "extra NAO nativo no grafo (C-999, source obsidian, so_legado)", espera: "FALHA", prep: () => mutar("extra-nao-nativo"), desfaz: desmutar },
    { n: 4, nome: `legado faltando (${idFalta} some do grafo)`, espera: "FALHA", prep: () => mutar("legado-falta"), desfaz: desmutar },
    { n: 5, nome: "nativo disfarcado: dossie C-998 com legado_id: C-998 (ID fora do REGISTRY)", espera: "FALHA", prep: () => poeDossie("C-998", { legadoId: "C-998" }), desfaz: () => tiraDossie("C-998") },
    { n: 6, nome: `nativo valido + legado faltando (${idFalta}): a contagem total do grafo iguala a do REGISTRY`, espera: "FALHA", prep: () => { poeDossie("C-113"); mutar("legado-falta"); }, desfaz: () => { desmutar(); tiraDossie("C-113"); } },
  ];
  const resultado = [];
  for (const c of casos) {
    c.prep();
    const gc = grafo();
    const novo = rodaTeste(TESTE);
    const velho = rodaTeste(TESTE_ORIG);
    c.desfaz();
    const veredicto = novo.fail === 0 && novo.code === 0 ? "PASSA" : "FALHA";
    resultado.push({ ...c, veredicto, novo, velho, gc });
    say(`### Caso ${c.n} — ${c.nome}`);
    say(`- grafo: claims ${gc.claims} (REGISTRY ${registry.claims.length}), so_research ${JSON.stringify(gc.reconciliacao.so_research)}, so_legado ${JSON.stringify(gc.reconciliacao.so_legado)}`);
    say(`- teste NOVO: ${fmt(novo)}`);
    say(`- teste ORIGINAL (contraste): ${fmt(velho)}`);
    say(`- veredicto do teste novo: ${veredicto}; esperado: ${c.espera}; ${veredicto === c.espera ? "CONFERE" : "DIVERGE"}`);
    say("");
  }
  const tudoCerto = resultado.every((r) => r.veredicto === r.espera);
  say(`## Resumo dos casos: ${resultado.filter((r) => r.veredicto === r.espera).length} de ${resultado.length} conferem com o esperado. ${tudoCerto ? "CRITERIO DE MORTE NAO DISPARADO pelos casos" : "HA DIVERGENCIA: ver acima"}`);
  say("");
  // estado final limpo da copia: sem mutacao e sem dossie
  if (fs.readFileSync(PROJETAR, "utf8") !== projetarOriginal) throw new Error("projetar.js da copia ficou mutado");
  if (fs.existsSync(P("research/evidencias/brain/C-113")) || fs.existsSync(P("research/evidencias/brain/C-998"))) throw new Error("dossie ficticio ficou na copia");
  fs.writeFileSync(path.join(OUT, "ensaio-brain-file-backend.saida.txt"), linhas.join("\n") + "\n");

  // ---- 6. npm test inteiro na copia -----------------------------------------------------------
  const npmTest = (rotulo, arquivoSaida, ant) => {
    const t0 = Date.now();
    const r = spawnSync(process.execPath, ["test/run.js"], { cwd: COPIA, encoding: "utf8", maxBuffer: 1 << 29 });
    const out = `${r.stdout || ""}${r.stderr || ""}`;
    const resumo = out.split("\n").filter((l) => /^ℹ (tests|suites|pass|fail|cancelled|skipped|todo|duration_ms)/.test(l) || /^\[suite\]/.test(l));
    const nao = out.split("\n").filter((l) => /^✖ |^not ok /.test(l)).slice(0, 20);
    const txt = [`# npm test (node test/run.js) na copia — ${rotulo}`, `# exit ${r.status}; parede ${((Date.now() - t0) / 1000).toFixed(1)} s; ${ant}`, "", "## linhas de resumo", ...resumo, "", "## primeiras linhas de falha (max 20)", ...nao, "", "## ultimas 30 linhas", ...out.split("\n").slice(-30)].join("\n") + "\n";
    fs.writeFileSync(path.join(OUT, arquivoSaida), txt);
    return { code: r.status, resumo, nao };
  };
  const npmSem = npmTest("SEM nativo, teste NOVO", "npm-test-sem-nativo.txt", "teste novo aplicado");
  poeDossie("C-113");
  const npmCom = npmTest("COM nativo (C-113 ficticio), teste NOVO", "npm-test-com-nativo.txt", "teste novo aplicado");
  // contraste: reproduz OP-1011 com o teste original
  fs.copyFileSync(TESTE, P("test/brain-file-backend.novo.test.js.bak"));
  fs.copyFileSync(TESTE_ORIG, TESTE);
  const npmOrig = npmTest("COM nativo (C-113 ficticio), teste ORIGINAL (reproduz OP-1011)", "npm-test-com-nativo-teste-original.txt", "teste original restaurado");
  tiraDossie("C-113");
  say("## 5. npm test inteiro na copia");
  for (const [rot, r] of [["sem nativo, teste novo", npmSem], ["com nativo, teste novo", npmCom], ["com nativo, teste ORIGINAL (reproducao de OP-1011)", npmOrig]]) {
    say(`- ${rot}: exit ${r.code}; ${r.resumo.filter((l) => /^ℹ (tests|pass|fail|skipped)/.test(l)).join("; ")}`);
  }
  fs.writeFileSync(path.join(OUT, "ensaio-brain-file-backend.saida.txt"), linhas.join("\n") + "\n");
}

module.exports = { principal };
if (require.main === module) principal();

## research/tarefas/T-302/outbox/tabelas/brain-file-backend.diff.txt

diff --git a/test/brain-file-backend.test.js b/test/brain-file-backend.test.js
index d84fdd1..12072ac 100644
--- a/test/brain-file-backend.test.js
+++ b/test/brain-file-backend.test.js
@@ -66,7 +66,21 @@ test("grafo e projetado do REGISTRY sem banco ou arquivo estatico", () => {
   const body = JSON.parse(response.body);
   const registry = parseRegistryFile(caminhoLegado(path.resolve(__dirname, ".."), "brain", "REGISTRY.md"));
   assert.equal(body.meta.projection, true);
-  assert.equal(body.claims.length, registry.claims.length);
+  // OP-1011: a contagem sozinha nao distingue um claim nativo (dossie sem `legado_id`, que a
+  // projecao marca `so_research`) de um legado que sumiu. Entao: (a) todo claim do REGISTRY esta
+  // no grafo, uma vez cada; (b) todo claim a mais e nativo — `so_research` e dossie em
+  // `research/evidencias/brain/` sem `legado_id`.
+  const ids = body.claims.map((claim) => claim.id);
+  assert.equal(new Set(ids).size, ids.length);
+  for (const claim of registry.claims) assert(ids.includes(claim.id), `claim legado ${claim.id} ausente do grafo`);
+  const noRegistry = new Set(registry.claims.map((claim) => claim.id));
+  for (const extra of body.claims.filter((claim) => !noRegistry.has(claim.id))) {
+    assert.equal(extra.presente_em, "so_research", `${extra.id} esta no grafo, nao esta no REGISTRY e nao e nativo`);
+    assert.equal(extra.source, "research", extra.id);
+    const dossie = path.resolve(__dirname, "..", "research", "evidencias", "brain", extra.id, "evidencia.md");
+    assert(fs.existsSync(dossie), `${extra.id}: sem dossie em research/evidencias/brain`);
+    assert.doesNotMatch(fs.readFileSync(dossie, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)[1], /^legado_id:/m, `${extra.id}: dossie com legado_id nao e nativo`);
+  }
   assert.equal(body.retractions.length, registry.retractions.length);
   assert.equal(body.meta.stats.claims_confirmed, registry.claims.filter((claim) => claim.status === "CONFIRMED").length);
   assert.equal(body.claims.find((claim) => claim.id === "C-046").status, "retracted");
