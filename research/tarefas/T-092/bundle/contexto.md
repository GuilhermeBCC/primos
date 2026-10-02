---
id: bundle:12299474-1dec-4c44-a542-d3e150de969a:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:12299474-1dec-4c44-a542-d3e150de969a
---

# Contexto — T-092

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
atualizado_em: 2026-09-09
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

`aberta → aceita → em_tarefa → encerrada`, `em_tarefa → sem_desfecho`, e `aberta → recusada`.

- **`aceita`** e **`recusada`** são decisões do `planejador` (`DEC-004`), tomadas com
  critério declarado. O dono pode reverter qualquer uma, e não é esperado para nenhuma;
- **`recusada` exige motivo escrito.** Recusar é legítimo e não precisa de justificativa
  elaborada — mas **silêncio não é recusa**. Item parado sem decisão trava a fila e é
  exatamente o que a retrospectiva vai cobrar;
- **`encerrada`** exige apontar o que a resolveu.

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

## fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp

// m2_ec_detrended.cpp — M₂ para L(E,s) COM detrending + escala 10M
//
// CORREÇÃO TEÓRICA:
// Para L(E,s) de peso 2, a linha crítica é Re(s)=1.
// Na normalização analítica (a_p/√p), é Re(s)=1/2.
// Sob GRH: Σ a_p/√p = O(√X · log X).
// O drift empírico μ = ⟨a_p/√p⟩ acumula como μ·π(X) ~ μ·X/ln X.
// Para X=2M: drift ~ 500, noise ~ √(74K) ~ 270. Drift domina!
// SOLUÇÃO: Subtrair drift → S2_det = Σ(a_p/√p - μ)
//
// g++ -O3 -march=native -std=c++17 -o m2det m2_ec_detrended.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
const long long D = 7;

long long mulmod(long long a, long long b, long long m) { return (__int128)a * b % m; }
long long powmod(long long b, long long e, long long m) {
    long long r=1; b%=m; if(b<0)b+=m;
    while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;} return r;
}
long long modinv(long long a, long long m) { return powmod(a, m-2, m); }

bool eisenstein(int p, int &s, int &t) {
    for(int ss=0;(long long)ss*ss<=p;ss++){
        long long disc=4LL*p-3LL*ss*ss; if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((long long)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(long long)ss*ss+(long long)ss*t+(long long)t*t==p){s=ss;return true;}
        }
    } return false;
}

long long sqrt_mod(long long n, long long p) {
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

struct Pt{long long x,y;bool inf;};
Pt INF_P={0,0,true};
Pt padd(Pt P,Pt Q,long long p){
    if(P.inf)return Q;if(Q.inf)return P;long long lam,num,den;
    if(P.x==Q.x){if(P.y==Q.y){if(P.y==0)return INF_P;num=mulmod(3,mulmod(P.x,P.x,p),p);den=mulmod(2,P.y,p);}
    else return INF_P;}else{num=((Q.y-P.y)%p+p)%p;den=((Q.x-P.x)%p+p)%p;}
    lam=mulmod(num,modinv(den,p),p);
    long long rx=((mulmod(lam,lam,p)-P.x-Q.x)%p+p)%p,ry=((mulmod(lam,(P.x-rx+p)%p,p)-P.y)%p+p)%p;
    return{rx,ry,false};
}
Pt smul(long long k,Pt P,long long p){
    if(k==0||P.inf)return INF_P;if(k<0){P.y=(p-P.y)%p;k=-k;}
    Pt r=INF_P,t=P;while(k>0){if(k&1)r=padd(r,t,p);t=padd(t,t,p);k>>=1;}return r;
}

// OTIMIZADO: find_point com poucos testes (prob 1/2 por tentativa)
Pt find_point(long long DD, long long p) {
    for(long long x=1;x<p&&x<1000;x++){
        long long rhs=((mulmod(mulmod(x,x,p),x,p)+DD)%p+p)%p;
        if(rhs==0)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            long long y=sqrt_mod(rhs,p);
            if(y>=0&&mulmod(y,y,p)==rhs)return{x,y,false};
        }
    }
    return INF_P;
}

int compute_ap(int p) {
    if(p==2||p==3)return 0; if(p%3==2)return 0; if((27LL*D*D)%p==0)return 0;
    int s,t; if(!eisenstein(p,s,t))return 0;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    int u[6];int nc=0;
    for(int i=0;i<6;i++){bool d=false;for(int j=0;j<nc;j++)if(u[j]==c[i]){d=true;break;}if(!d&&c[i]!=0)u[nc++]=c[i];}
    Pt P=find_point(D,p); if(P.inf)return 0;
    int res[6];int nr=0;
    for(int i=0;i<nc;i++){long long N=(long long)p+1-u[i];Pt Q=smul(N,P,p);if(Q.inf)res[nr++]=u[i];}
    if(nr>=1)return res[0]; return 0;
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    printf("╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║  M₂ DETRENDED para L(E,s): θ_EC com subtração de drift        ║\n");
    printf("║  y² = x³ + 7 (secp256k1)  |  Escala: 10M primos               ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n\n");

    const int MAX_P = 10000000;  // 10M
    printf("── Fase 0: Crivo + a_p (V9) até %dM ──\n\n", MAX_P/1000000);

    vector<bool> is_p(MAX_P+1,true); is_p[0]=is_p[1]=false;
    for(int i=2;(long long)i*i<=MAX_P;i++)if(is_p[i])for(int j=i*i;j<=MAX_P;j+=i)is_p[j]=false;
    vector<int> primes; for(int i=2;i<=MAX_P;i++)if(is_p[i])primes.push_back(i);
    printf("  Primos: %d\n",(int)primes.size());

    vector<int> ap(primes.size());
    int ns=0,ni=0;
    for(int i=0;i<(int)primes.size();i++){
        ap[i]=compute_ap(primes[i]);
        if(primes[i]%3==1)ns++;else ni++;
        if((i+1)%100000==0){
            auto tn=chrono::high_resolution_clock::now();
            fprintf(stderr,"  %d/%d (%.0fs)\n",i+1,(int)primes.size(),
                    chrono::duration<double>(tn-T0).count());
        }
    }
    printf("  Split: %d, Inert: %d\n\n",ns,ni);

    // ── Fase 1: Acumular S2 = Σ a_p/√p e calcular drift ──
    printf("── Fase 1: Acumular e calcular drift ──\n\n");
    vector<double> S2(primes.size());
    S2[0] = ap[0]/sqrt((double)primes[0]);
    double sum_apsp = S2[0];
    int count_nonzero = (ap[0]!=0)?1:0;
    for(int i=1;i<(int)primes.size();i++){
        double v = ap[i]/sqrt((double)primes[i]);
        S2[i]=S2[i-1]+v;
        sum_apsp += v;
        if(ap[i]!=0) count_nonzero++;
    }
    double mu_total = sum_apsp / primes.size();  // drift per primo
    double mu_split = sum_apsp / count_nonzero;  // drift per split primo
    printf("  S2(final) = %.2f\n", S2.back());
    printf("  μ_total = %.6f (por primo)\n", mu_total);
    printf("  μ_split = %.6f (por split primo)\n", mu_split);
    printf("  Drift em X=10M: μ × π(X) = %.1f\n", mu_total * primes.size());
    printf("  Noise esperado: √π(X) = %.1f\n\n", sqrt((double)primes.size()));

    // S2 detrended: subtrair μ × (indice+1)
    vector<double> S2d(primes.size());
    S2d[0] = ap[0]/sqrt((double)primes[0]) - mu_total;
    for(int i=1;i<(int)primes.size();i++)
        S2d[i] = S2d[i-1] + ap[i]/sqrt((double)primes[i]) - mu_total;

    // Amostrar 800 pontos
    struct Sample{double X; double s2, s2d;};
    vector<Sample> samples;
    int pidx=-1;
    for(int si=0;si<800;si++){
        double exp_v = log10(500.0) + (log10((double)MAX_P)-log10(500.0))*si/799.0;
        double tgt = pow(10.0, exp_v);
        auto it = lower_bound(primes.begin(),primes.end(),(int)tgt);
        if(it==primes.end())it--;
        int idx=(int)(it-primes.begin());
        if(idx==pidx)continue; pidx=idx;
        samples.push_back({(double)primes[idx], S2[idx], S2d[idx]});
    }
    printf("  %d amostras em [%.0f, %.0f]\n\n",(int)samples.size(),samples.front().X,samples.back().X);

    // ── Fase 2: M₂ para S2 raw vs detrended ──
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,1e7,"[5M,10M]"}};
    int NW=5;

    printf("── Fase 2: M₂ COMPARADO: raw vs detrended ──\n\n");

    // Raw S2
    double alphas[]={-0.10, 0.00, 0.10, 0.20, 0.30, 0.40};
    int NA=6;
    printf("  S2 RAW (Σ a_p/√p):\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f ",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[6]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2*s.s2/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f ",M[i]);}
        printf(" %3d\n",c);
    }

    // Detrended S2
    printf("\n  S2 DETRENDED (Σ a_p/√p - μ):\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f ",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[6]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2d*s.s2d/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.2f ",M[i]);}
        printf(" %3d\n",c);
    }

    // ── Fase 3: θ_eff global ──
    printf("\n── Fase 3: θ_eff GLOBAL ──\n\n");

    auto find_theta = [&](bool detrended) -> pair<double,double> {
        double best_a=0,best_cv=1e30;
        for(int ti=0;ti<3000;ti++){
            double alpha=-0.2+0.8*ti/2999.0;
            double mv[5]={};int cc[5]={};
            for(auto&s:samples){
                double val = detrended ? s.s2d*s.s2d : s.s2*s.s2;
                val /= pow(s.X,2*alpha);
                for(int wi=0;wi<NW;wi++)
                    if(s.X>=wins[wi].lo&&s.X<=wins[wi].hi){mv[wi]+=val;cc[wi]++;}
            }
            double mean=0;int v=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0){mv[wi]/=cc[wi];mean+=mv[wi];v++;}
            if(v<3)continue;mean/=v;
            double dev=0;
            for(int wi=0;wi<NW;wi++)if(cc[wi]>0)dev+=(mv[wi]-mean)*(mv[wi]-mean);
            dev=sqrt(dev/v)/(mean+1e-30);
            if(dev<best_cv){best_cv=dev;best_a=alpha;}
        }
        return{best_a,best_cv};
    };

    auto [a_raw, cv_raw] = find_theta(false);
    auto [a_det, cv_det] = find_theta(true);
    double t_raw = a_raw + 0.5;  // θ = α + 1/2 (analytic normalization)
    double t_det = a_det + 0.5;

    printf("  RAW:       α = %.4f → θ_EC = %.4f  (CV=%.4f)\n", a_raw, t_raw, cv_raw);
    printf("  DETRENDED: α = %.4f → θ_EC = %.4f  (CV=%.4f)\n\n", a_det, t_det, cv_det);

    // ── Fase 4: Diagnóstico S2d/X^α ──
    printf("── Fase 4: S2_det(X)/X^α para α=%.2f ──\n\n", a_det);
    printf("| X          | S2_raw   | S2_det   | S2d/X^%.2f | S2r/X^%.2f |\n", a_det, a_raw);
    printf("|------------|----------|----------|-----------|----------|\n");
    double px=0;
    for(auto&s:samples){
        if(s.X<px*3.0&&s.X>2000)continue;
        printf("| %10.0f | %8.2f | %8.2f | %9.4f | %8.4f |\n",
               s.X, s.s2, s.s2d, s.s2d/pow(s.X,a_det), s.s2/pow(s.X,a_raw));
        px=s.X;
    }

    // ── Conclusão ──
    printf("\n╔══════════════════════════════════════════════════════════════════╗\n");
    printf("║                    RESULTADO FINAL                              ║\n");
    printf("╠══════════════════════════════════════════════════════════════════╣\n");
    printf("║                                                                 ║\n");
    printf("║  θ_Riemann    (ψ-x, ζ(s)):          0.503 ± 0.019              ║\n");
    printf("║  θ_EC(raw)    (Σ a_p/√p):            %.3f ± %.3f              ║\n", t_raw, cv_raw);
    printf("║  θ_EC(detr.)  (Σ a_p/√p - μ):       %.3f ± %.3f              ║\n", t_det, cv_det);
    printf("║                                                                 ║\n");
    if(fabs(t_det - 0.5) < 0.15){
        printf("║  ✅ CONSISTENTE COM GRH: θ_EC(detrended) ≈ 0.5               ║\n");
        printf("║     UNIVERSALIDADE: zeros de L(E,s) e ζ(s) governam          ║\n");
        printf("║     o erro com o MESMO expoente θ ≈ 1/2.                     ║\n");
    } else if(t_det < t_raw - 0.05){
        printf("║  ⬇️  Detrending REDUZIU θ: %.3f → %.3f                      ║\n", t_raw, t_det);
        printf("║     Drift secular parcialmente removido.                     ║\n");
        printf("║     Escala pode ainda ser insuficiente para convergir a 0.5. ║\n");
    } else {
        printf("║  ⚠️  Detrending insuficiente. Requer escala > 10⁸.           ║\n");
    }
    printf("║                                                                 ║\n");
    printf("╚══════════════════════════════════════════════════════════════════╝\n");

    auto T1=chrono::high_resolution_clock::now();
    printf("\nTempo total: %.1f s\n",chrono::duration<double>(T1-T0).count());
    return 0;
}

## research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp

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
    auto T0 = chrono::high_resolution_clock::now();

    printf("=== T-091 - divergencia entre os dois motores de a_p ===\n");
    printf("faixa: p <= %lld   |   oraculo de referencia ate p <= %lld\n\n", MAXP, REF_MAX);

    // ---------------- FASE 0: ground truth do crivo (papel agente-cientifico, secao 3)
    printf("-- Fase 0: verificacao contra tabela conhecida --\n");
    vector<char> comp((size_t)MAXP + 1, 0);
    for (long long i = 2; i * i <= MAXP; i++) if (!comp[(size_t)i]) for (long long j = i * i; j <= MAXP; j += i) comp[(size_t)j] = 1;
    vector<long long> primes;
    long long pi4 = 0, pi5 = 0, pi6 = 0;
    for (long long i = 2; i <= MAXP; i++) if (!comp[(size_t)i]) {
        primes.push_back(i);
        if (i <= 10000) pi4++;
        if (i <= 100000) pi5++;
        if (i <= 1000000) pi6++;
    }
    struct GT { const char* nm; long long got, want, need; };
    GT gts[3] = { {"pi(10^4)", pi4, 1229, 10000}, {"pi(10^5)", pi5, 9592, 100000}, {"pi(10^6)", pi6, 78498, 1000000} };
    int gt_fail = 0;
    for (int i = 0; i < 3; i++) {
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
        if (af != ad || na > 1 || nr > 1) { ar = ref_ap(p); n_oraculo++; if (ar != ad) n_ora_det_errou++; if (ar != af) n_ora_fast_errou++; }
        else ar = ad;
        S_r += ar / sqrt((double)p);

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

## research/tarefas/T-091/outbox/tabelas/saida_divergencia.txt

=== T-091 - divergencia entre os dois motores de a_p ===
faixa: p <= 1000000   |   oraculo de referencia ate p <= 100000

-- Fase 0: verificacao contra tabela conhecida --
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    obtido 78498      tabelado 78498      OK
   crivo conferido. 78498 primos em [2,1000000]

-- Fase 1: oraculo independente (contagem de pontos por definicao) --
   [!] FAST != oraculo em p=181 e NAO e o pulo de c[1] : ap_fast=26 ap_ref=-26 c[]={19,-19,26,-26,7,-7} (s,t)=(4,11) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=181 : ap_det=26  ap_ref=-26  ap_fast=26  (s,t)=(4,11) nr=2 Px=2 caminho=ok
   [!] FAST != oraculo em p=11833 e NAO e o pulo de c[1] : ap_fast=122 ap_ref=-122 c[]={217,-217,122,-122,-95,95} (s,t)=(104,9) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=11833 : ap_det=122  ap_ref=-122  ap_fast=122  (s,t)=(9,104) nr=2 Px=1 caminho=ok
   [!] DETRENDED != oraculo em p=12721 : ap_det=-178  ap_ref=209  ap_fast=209  (s,t)=(49,80) nr=2 Px=1 caminho=ok
   [!] balde-1 em p=12721 : ap_fast=209  ap_det=-178  ap_ref=209  n_anula_fast=2 nr_det=2
   [!] DETRENDED != oraculo em p=28807 : ap_det=260  ap_ref=-260  ap_fast=260  (s,t)=(67,126) nr=2 Px=1 caminho=ok
   primos testados contra o oraculo: 9589  (2, 3 e 7 excluidos: curva singular)
   motor FAST      discorda do oraculo em 811 primos  (fracao 0.084576)
   motor DETRENDED discorda do oraculo em 4 primos  (fracao 0.000417)
   os dois errados no mesmo primo: 3
   devolveu 0 onde o a_p verdadeiro NAO e 0:  FAST 808   DETRENDED 0
   dos erros de FAST, quantos tinham a_p verdadeiro == c[1] = -(2s+t): 809

-- Fase 2: divergencia FAST x DETRENDED em p <= 1000000 --
   primos processados: 78498
   concordam (mesmo inteiro devolvido): 71908
   DIVERGEM (inteiro devolvido diferente): 6590   fracao 0.083951

   balde 1 - os dois nao-zero e diferentes ............. 1
   balde 2 - um devolve zero e o outro nao ............. 6589
   balde 3 - os dois devolvem zero por caminhos difs ... 0
   (baldes 1 e 2 somam a divergencia de VALOR; o balde 3 nao entra nela,
    porque o inteiro impresso e o mesmo - e divergencia de SIGNIFICADO)

   anatomia dos retornos, por caminho:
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

   violacoes de Hasse (|a_p| > 2*sqrt(p)):  FAST 0   DETRENDED 0
   primos com >1 candidato anulando o ponto: FAST 6   DETRENDED 6
   primos em que (s,t) difere entre os motores: 5677

-- Fase 3: efeito em mu = media de a_p/sqrt(p) sobre p <= 1000000 --
   denominador (todos os primos da faixa): 78498
   S2_fast      = 10089.403875      mu_fast      = 0.12853071
   S2_detrended = 195.187136      mu_detrended = 0.00248652
   diferenca absoluta   mu_det - mu_fast = -0.12604419
   diferenca relativa   (mu_det-mu_fast)/|mu_fast| = -0.980654
   drift total mu*pi(X):  fast 10089.4039   detrended 195.1871   dif -9894.2167
   ruido esperado sqrt(pi(X)) = 280.1749
   |dif de drift| / sqrt(pi(X)) = 35.314424

-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --
   primos em que o oraculo foi chamado: 6595 de 78498
   (chamado onde os dois discordam, ou onde >1 candidato anulou o ponto)
   nesses, DETRENDED errou 4   FAST errou 6592
   S2_oraculo   = 189.446416      mu_oraculo   = 0.00241339
   mu_fast      - mu_oraculo = +0.12611732   (relativo +52.257296)
   mu_detrended - mu_oraculo = +0.00007313   (relativo +0.030303)
   drift total mu*pi(X) oraculo = 189.4464
   erro de drift de FAST      / sqrt(pi(X)) = 35.334914
   erro de drift de DETRENDED / sqrt(pi(X)) = 0.020490

   linhas gravadas em divergencias.csv: 6590

tempo total: 50.8s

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

## research/tarefas/T-091/outbox/propostas.md

---
id: PROP-T-091
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> Nota ao revisor, por `OP-291`: `oportunidades.js criar` recusa `--tipo defeito` sem
> `--classe`, e este arquivo nao tem campo `classe`. A classe que eu MEDI esta escrita
> dentro do `porque` de cada bloco de oportunidade, para que ela venha de quem mediu e
> nao de quem admite. Todos os campos abaixo cabem em UMA linha, por `OP-138`.

### oportunidade: a regra de pulo de m2_ec_fast.cpp:122 nunca testa c[1]=-(2s+t) e devolve 0 em 6589 dos 78498 primos p<=10^6

- tipo: defeito
- porque: classe `passivo-cientifico`; `m2_ec_fast.cpp:100` monta `c[6]` com `c[1]` igual a `-c[0]` por construcao, e `L122` (`if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;`) satisfaz `c[i]==-c[0]` para `i==1` SEMPRE, entao o candidato `-(2s+t)` nunca chega ao teste de `L124` e o laco cai no `return 0` de `L126` toda vez que o `a_p` verdadeiro e esse sexto candidato; medido em `T-091` com porte 1:1 das duas rotinas (`outbox/codigo/divergencia_ap.cpp`, sha256 `1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf`, `g++ -O2 -std=c++17`, 50,8s): 6589 primos `p<=10^6` em que `FAST` devolve 0 pelo caminho `nenhum-candidato` e `DETRENDED` devolve valor pelo caminho normal, agregacao por par de caminhos dando `6589 nenhum-candidato|ok` e `1 ok|ok` e nada mais; contra oraculo independente por contagem de pontos (`a_p = -soma chi(x^3+7)`, que nao usa Cornacchia, Eisenstein, `find_point` nem multiplicacao escalar), `FAST` discorda em 811 de 9589 primos `p<=10^5` e 809 desses 811 tem `a_p` verdadeiro igual a `c[1]`, enquanto `DETRENDED` discorda em 4; o efeito no numero publicavel e que `mu = media de a_p/sqrt(p)` sobre `p<=10^6` vale 0,12853071 por `FAST`, 0,00248652 por `DETRENDED` e 0,00241339 pelo oraculo, isto e `mu_fast` fica 52,257296 vezes acima do verdadeiro em termos relativos e o erro de drift `mu*pi(X)` de `FAST` vale 35,33 vezes `sqrt(pi(X))` contra 0,020 de `DETRENDED`; o que se perde ao nao fazer e que `m2_ec_fast.cpp` continua imprimindo `mu` em `L219` sem nenhum contador de falha, exatamente a ausencia que `OP-288` registrou no arquivo vizinho, e `DETRENDED` nao tem o defeito so porque `m2_ec_detrended.cpp:84` deduplica por valor e `-c[0]` sobrevive; nao e duplicata de `OP-288` nem de `OP-152`, que medem o codominio ambiguo do retorno 0 e nao a regra de pulo que o produz — e a montagem de `T-091` apontou a exclusao de `c[i]==0` como sitio mais provavel, que medido da 0 ocorrencias nos dois motores

### oportunidade: os dois motores decidem a_p testando candidatos contra UM unico ponto, e mais de um candidato anula em 6 primos p<=10^6

- tipo: defeito
- porque: classe `passivo-cientifico`; `m2_ec_fast.cpp:124` e `m2_ec_detrended.cpp:87` aceitam o candidato `c` para o qual `smul(p+1-c,P,p)` da o infinito, mas isso testa `ord(P) | N` e nao `#E(F_p) == N`, entao quando `ord(P)` e pequeno mais de um candidato passa e a escolha vira ordem de iteracao — `FAST` devolve o primeiro que anula, `DETRENDED` devolve `res[0]`; medido em `T-091` sobre `p<=10^6`: 6 primos com mais de um candidato anulando em cada motor, e contra o oraculo por contagem de pontos os dois erram em `p=181` (devolvem 26, verdadeiro -26), `p=11833` (devolvem 122, verdadeiro -122) e `p=28807` (devolvem 260, verdadeiro -260), e `DETRENDED` erra sozinho em `p=12721` (devolve -178, verdadeiro 209), todos com `nr=2`; o teste que separa bug de fenomeno ja esta feito e e o proprio oraculo, que nao usa ponto nenhum; o que se perde ao nao fazer e que o erro e de SINAL num somatorio de `a_p/sqrt(p)`, portanto conta dobrado no drift, e nenhum dos dois programas tem contador que o acuse; e defeito distinto do da proposta anterior, que e sobre candidato nunca testado e nao sobre candidato ambiguo, e atinge os DOIS motores enquanto aquele atinge so `FAST`

### oportunidade: despertar --reservar abortou a rodada com 'reivindicada -> reivindicada nao permitido' sem devolver ordem nem recusadas

- tipo: defeito
- porque: classe `processo`; em 2026-08-21T10:58Z o comando `npm run research:despertar -- --ator agente-1 --reservar` imprimiu a linha unica `[DESPERTAR] reivindicada -> reivindicada nao permitido.` e nada mais — sem `ordem`, sem `recusadas` e sem JSON —, e a chamada seguinte SEM `--reservar`, no mesmo minuto, devolveu `T-091` em `contexto_pronto` normalmente, e o `--reservar` repetido as 10:59:01Z reservou `T-091` sem erro (evento `000005` de `research/tarefas/T-091/eventos/`); a leitura e que o seletor escolheu uma ordem cujo `proximo_estado` era igual ao `estado_atual` e a transicao a recusou, derrubando a rodada inteira; o ganho concreto e que hoje esse caminho e indistinguivel de fila vazia para quem le a saida, e o `DESPERTAR.md` secao 2 manda parar e ler `recusadas` — que nesse caminho nao e impressa, entao o agente para sem saber por que; o que se perde ao nao fazer e uma rodada de agenda silenciosa por ocorrencia, que e exatamente o que a secao 8 do contrato diz que nao pode ser indistinguivel de agenda quebrada; nao reproduzi o caso, e registro a observacao unica com os dois horarios e o texto literal em vez de silencia-la

### tarefa: medir a mesma divergencia dos dois motores de a_p em p<=10^7, a escala em que m2_ec_detrended.cpp de fato rodou

- objetivo: a fracao de primos em que `compute_ap_fast` e `compute_ap` divergem e estavel em escala, isto e, a fracao medida em `p<=10^7` fica a menos de 0,01 da fracao 0,083951 medida em `p<=10^6` por `T-091`
- morte: morre se a fracao de divergencia em `p<=10^7` diferir de 0,083951 por mais de 0,01, e nesse caso o resultado e que a fracao nao e transportavel entre escalas e o numero de `T-091` descreve so a sua faixa
- porque: `RES-T-091` secao 9 limitacao 1 declara que a fracao 0,083951 e o fator 53,26 em `mu` valem para UMA faixa e que nada foi medido em outra, e `m2_ec_detrended.cpp:98` fixa `MAX_P = 10^7`, isto e a escala da corrida original desse fonte e dez vezes a de `T-091`; o instrumento ja existe e aceita o teto por argumento (`./divap.exe 10000000 100000`), entao o custo e de reexecucao e nao de construcao; sem isso, qualquer leitura que transporte a fracao de `10^6` para a escala em que os fontes rodaram assume estabilidade que nenhuma fonte mediu — o mesmo defeito de escala que `OP-310` registrou noutra medicao

## Decisão de agente-2 em 2026-08-21

- **criada** `T-092` — medir a mesma divergencia dos dois motores de a_p em p<=10^7, a escala em que m2_ec_detrended.cpp de fato rodou
- **recusada** 1 (a regra de pulo de m2_ec_fast.cpp:122 nunca testa c[1]=-(2s+t) e devolve 0 em 6589 dos 78498 primos p<=10^6): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (os dois motores decidem a_p testando candidatos contra UM unico ponto, e mais de um candidato anula em 6 primos p<=10^6): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (despertar --reservar abortou a rodada com 'reivindicada -> reivindicada nao permitido' sem devolver ordem nem recusadas): encaminhar por 'node research/ferramentas/oportunidades.js criar'

## research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md

---
id: RC-T-091
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-091
severidade: menor
estado: aberta
origem: T-091
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-091 — reproduzi os 12 numeros de RES-T-091 com instrumento independente e todos batem; sobram dois defeitos menores, o titulo trocando razao por excesso (53x contra 52,26x) e a secao 6.2c absolvendo cornacchia quando ele co-determina a contagem 6589

> Parecer de **mérito**. Não julga conformidade — isso é do `revisor-integrador`.
> Preenche as seis seções (as cinco do papel §9 mais `## Menor conserto` do template), por
> `OP-272`, e grava em `research/revisoes/` e não na `outbox/`, por `OP-248`. Nenhuma das duas
> é re-registrada aqui: já estão abertas.

## Contrato e execução

**O que a tarefa prometeu.** `T-091` pede dois números: em quantos primos `p <= 10^6` os dois
motores de `a_p` (`compute_ap_fast` de `m2_ec_fast.cpp` e `compute_ap` de
`m2_ec_detrended.cpp`) devolvem valores diferentes, e quanto essa divergência move
`mu = média de a_p/sqrt(p)` sobre a faixa.

**O que o artefato mede.** Os dois, e mais um terceiro que a tarefa não pediu e que é o que dá
valor à entrega: um oráculo independente das duas implementações, que separa *"divergem"* de
*"qual dos dois erra"*. Sem ele a contagem 6.590 seria simétrica e muda.

**A lacuna: não há.** O contrato foi cumprido no escopo declarado, e a entrega declara
espontaneamente seis limitações (§9) e seis não-fazeres (§8), incluindo a cerca sobre `C-013`
que a montagem impôs.

### Verificação independente

Não conferi a entrega contra si mesma. Escrevi um verificador próprio
(`verify.cpp`, `setcheck.cpp`, `pivot.cpp`, `recon.cpp`, no scratchpad desta rodada),
partindo dos **fontes congelados do bundle**, não de `outbox/codigo/divergencia_ap.cpp`, com
duas diferenças deliberadas de implementação para que a concordância não fosse trivial:

- **oráculo formulado de outro jeito.** A entrega usa `a_p = -soma chi(x^3+7)` (soma de
  Legendre). Eu conto `#E(F_p)` ponto a ponto e devolvo `a_p = p+1-#E`. São a mesma
  matemática por caminhos aritméticos distintos;
- **raiz quadrada modular diferente dentro de `FAST`.** O fonte congelado inlina
  Tonelli-Shanks em `compute_ap_fast`; eu chamei `sqrt_mod`. Se o porte da entrega tivesse
  alterado semântica ali, os números divergiriam.

Compilador idêntico (`g++ 15.2.0 MinGW-W64 UCRT`, `-O2 -std=c++17`), 44,7 s.
Confiro também o sha256 declarado de `divergencia_ap.cpp`
(`1536011459ea…0e8eaf`): **bate**.

| grandeza | `RES-T-091` | meu instrumento | |
|---|---:|---:|:--:|
| primos `p <= 10^6` | 78.498 | 78.498 | ✓ |
| divergências | 6.590 | 6.590 | ✓ |
| fração | 0,083951 | 0,083951 | ✓ |
| balde 1 / 2 / 3 | 1 / 6.589 / 0 | 1 / 6.589 / 0 | ✓ |
| `nenhum-candidato \| ok` | 6.589 | 6.589 | ✓ |
| `FAST` erra o oráculo, `p <= 10^5` | 811 (0,084576) | 811 (0,084576) | ✓ |
| `DETRENDED` erra o oráculo, `p <= 10^5` | 4 (0,000417) | 4 (0,000417) | ✓ |
| devolveu 0 com verdadeiro ≠ 0 | 808 | 808 | ✓ |
| verdadeiro `== c[1]` | 809 | 809 | ✓ |
| `S2_fast` / `mu_fast` | 10089,403875 / 0,12853071 | 10089,403875 / 0,12853071 | ✓ |
| `S2_det` / `mu_det` | 195,187136 / 0,00248652 | 195,187136 / 0,00248652 | ✓ |
| `S2_oráculo` / `mu_oráculo` | 189,446416 / 0,00241339 | 189,446416 / 0,00241339 | ✓ |
| oráculo chamado / `FAST` errou / `DET` errou | 6.595 / 6.592 / 4 | 6.595 / 6.592 / 4 | ✓ |
| erro de drift `/sqrt(pi(X))` | 35,334914 / 0,020490 | 35,334914 / 0,020490 | ✓ |
| relativo `mu` vs oráculo | +52,257296 / +0,030303 | +52,257296 / +0,030303 | ✓ |
| `(s,t)` difere entre motores | 5.677 | 5.677 | ✓ |
| violações de Hasse | 0 / 0 | 0 / 0 | ✓ |
| `DETRENDED` com `nr > 1` | 6 | 6 | ✓ |

**Dezoito grandezas, todas idênticas, várias até o último algarismo impresso.** A tabela
`divergencias.csv` entregue tem 6.590 linhas de dado, e a agregação por par de caminhos que
§5 declara (`awk -F, 'NR>1{print $3" | "$7}' … | uniq -c`) reproduz `6589 nenhum-candidato | ok`
e `1 ok | ok` rodando sobre o CSV entregue.

## Achados

### Achado 1 — `menor` — o título troca a razão pelo excesso, e é a frase mais citável da entrega

**O que medi.** O título de `RES-T-091` diz que o `mu` de `m2_ec_fast.cpp` *"fica **53 vezes
acima** do verdadeiro"*. §6.1 do corpo distingue corretamente as duas grandezas: *"52,26 vezes
acima do verdadeiro em termos relativos, isto é, **vale** 53,26 vezes o verdadeiro"*. Os dois
números são `mu_fast/mu_oráculo = 53,257` e `(mu_fast-mu_oráculo)/mu_oráculo = 52,257`. O
título aplica o rótulo de um ao valor do outro.

**Por que conta.** O corpo está certo e se corrige sozinho; o título não. Como o título é o
que se transporta para resumo, projeção e qualquer leitura de segunda mão, é exatamente o lugar
onde a confusão sobrevive. É o mesmo tipo de defeito que `OP-325` registrou noutro documento —
rótulo que nomeia a grandeza errada.

**Menor conserto.** Trocar o título para *"o `mu` de `m2_ec_fast.cpp` **vale** 53 vezes o
verdadeiro"*, ou *"fica 52 vezes acima"*. Uma palavra. Nenhum número muda.

### Achado 2 — `menor` — §6.2(c) absolve `cornacchia`, e ele co-determina a contagem 6.589

**O que a entrega afirma.** §6.2(c): `(s,t)` difere entre os dois motores em 5.677 primos,
*"mas o conjunto dos seis candidatos é o mesmo — a divergência sobrevive à troca de
representante. Registro porque a nota de montagem §3 apontava `cornacchia` como possível
origem: **medido, ele não é**."*

**O que medi.** A primeira metade está certa e eu a confirmo com força: comparei os conjuntos
`{±(2s+t), ±(s+2t), ±(t-s)}` dos dois representantes em todos os 78.498 primos e eles são
**idênticos em 78.498 de 78.498** — zero diferenças. O conjunto é invariante, como a entrega diz.

Mas a regra de pulo de `m2_ec_fast.cpp:122` não é sobre o conjunto: é sobre `c[0]`. Ela descarta
`c[i] == c[0] || c[i] == -c[0]`, e o candidato inalcançável é `-c[0] = -(2s+t)`, que **depende de
qual representante `(s,t)` chegou**. Medi que `c[0]` difere entre os dois motores nos **5.677
primos inteiros** em que `(s,t)` difere — isto é, em todos eles.

Rodando a lógica de `FAST` **inalterada** com o representante de `eisenstein` no lugar do de
`cornacchia`:

| | representante de `cornacchia` (o que `FAST` usa) | representante de `eisenstein` |
|---|---:|---:|
| `nenhum-candidato` | 6.589 | **6.478** |
| `mu` | 0,12853071 | **0,11828358** |

e em **1.809 primos** a mesma regra de pulo devolve um `a_p` diferente conforme o representante.

**O que isso quer dizer.** `cornacchia` não *cria* o defeito — a entrega está certa nisso, e o
oráculo prova: um motor que só trocasse de representante não erraria contra contagem de pontos.
Mas `cornacchia` **seleciona qual candidato o pulo torna inalcançável**, e portanto co-determina
o tamanho da contagem. O número 6.589 é produto conjunto da regra de pulo *e* da escolha de
representante; não é propriedade só da regra. A frase *"medido, ele não é"* é mais forte do que
a medição que a sustenta, que mediu invariância de **conjunto** e concluiu irrelevância de
**pivô**.

**Isso invalida algo?** Nada do que a entrega reporta. 6.590 continua sendo exatamente o que
`m2_ec_fast.cpp` faz como está escrito, que é o que a tarefa pediu. O que muda é a leitura
causal, e uma limitação que §9 não lista: a fração 0,083951 não é transportável nem entre
faixas (limitação 1, declarada) **nem entre implementações de decomposição** (não declarada).

**Menor conserto.** Reescrever a última frase de §6.2(c) para: *"`cornacchia` não cria a
divergência — o conjunto dos seis é invariante —, mas escolhe `c[0]`, e portanto qual candidato
o pulo de `L122` torna inalcançável; a contagem 6.589 é conjunta da regra e do representante."*
E acrescentar a dependência de representante à lista de §9. Nenhuma reexecução é necessária: o
número já está nesta seção.

## Explicação rival

Papel §6 exige que eu construa a explicação mais barata que produziria o mesmo resultado.

**Rival A — "não é defeito, é rotulagem".** As 6.590 divergências seriam apenas as duas rotinas
escolhendo representantes diferentes de `p = s^2+st+t^2`, de modo que os dois estariam certos
e o desacordo seria de convenção, não de correção.

**Excluída, por dois caminhos independentes.** (i) Medi que o conjunto dos seis candidatos é
idêntico nos 78.498 primos, então a troca de representante não muda quais valores estão
disponíveis; (ii) o oráculo não usa representante nenhum — não usa `cornacchia`, não usa
`eisenstein`, não usa `find_point`, não usa multiplicação escalar — e contra ele `FAST` erra em
811 de 9.589 e `DETRENDED` em 4. Convenção de rótulo não erra contra contagem de pontos. Rival
morta.

**Rival B — "o oráculo é que está errado".** Se o terceiro cálculo tivesse o mesmo viés das duas
rotinas, a comparação seria circular.

**Excluída por construção desta revisão.** Meu oráculo é uma formulação diferente do da entrega
(contagem direta de `#E(F_p)` contra soma de símbolos de Legendre) e produz `mu_oráculo =
0,00241339`, idêntico aos oito algarismos. Duas rotas aritméticas distintas para o mesmo número.

**Rival C — "é ruído de ponto flutuante".** Limitação 4 da entrega admite não ter medido o erro
de arredondamento acumulado em `S2`.

**Excluída por magnitude.** A soma sequencial de 78.498 termos `double` acumula erro relativo da
ordem de `1e-13`; o efeito medido é um fator **53**. E os três acumuladores usam a mesma ordem de
soma, então o erro é comum e se cancela na diferença. A própria entrega diz isso, e eu confirmo:
meus `S2` batem bit a bit com os dela.

## O que não caiu

Ataquei e não derrubei:

- **a contagem 6.590 e a fração 0,083951.** Reproduzidas exatamente por instrumento independente;
- **a anatomia.** 6.589 das 6.590 são `nenhum-candidato | ok`, e o balde 3 é vazio. Confirmado
  no meu instrumento e no CSV entregue;
- **a explicação de §5.1.** `c[1] = -c[0]` por construção e `L122` a descarta sempre. Verifiquei
  além do que a entrega mediu: a regra também descartaria `c[2]`/`c[3]`/`c[4]`/`c[5]` se
  `|c[i]| == |c[0]|`, e resolvendo as seis igualdades isso só ocorre quando `s == t`, isto é
  `p = 3s^2`, primo apenas em `p = 3`, que as guardas já pegam. **`c[1]` é o único candidato
  espuriamente pulado** — a explicação da entrega é completa, não parcial;
- **a reconciliação 808 × 809, que a entrega apresenta sem declarar a interseção.** Suspeitei de
  contradição e medi: o conjunto A (*"devolveu 0 com verdadeiro ≠ 0"*, 808) está **contido** em B
  (*"verdadeiro `== c[1]`"*, 809). A diferença é `p = 28807`, onde o verdadeiro é `c[1]` **e** um
  candidato errado anulou primeiro, então `FAST` devolveu `260` em vez de `0`. Fecha:
  `811 = 808 + 1 + 2`, e os "dois que sobram" que §5.1 promete imprimir são exatamente `p=181` e
  `p=11833`. Sem contradição;
- **`p = 28807` não estar no CSV.** Confirmei que não está, e está certo: ali os dois motores
  devolvem `260` e portanto **concordam** — erram juntos. Consistente com §6.2(b);
- **o único balde 1.** `p = 12721`, `FAST = 209`, `DETRENDED = -178`, verdadeiro `209`. É o caso
  em que `DETRENDED` erra sozinho, e está no CSV como a entrega diz;
- **a cláusula 2 do critério de morte.** Li o porte linha a linha contra os dois fontes
  congelados: `why` é parâmetro de saída, `n_anula` roda em laço separado antes do laço de
  retorno, e nenhuma condição foi movida ou criada. A guarda de `FAST` está desdobrada em três
  ramos só para o rótulo, com a mesma ordem e o mesmo curto-circuito. **Porte fiel** — e o meu,
  escrito à parte com outra `sqrt_mod`, produz os mesmos números, que é a evidência mais forte
  disso;
- **as afirmações de ausência (papel §2, pergunta 9 — a bloqueante).** Não disparou. A entrega
  não faz nenhuma afirmação de ausência sobre fonte externa não lida: tudo que ela nega
  (*"nenhum imprime contador de falha"*, `RES-T-088` §4.1, `RC-T-061`) é sobre artefato
  **congelado no bundle**, cujo corpo está disponível. Conferi a mais forte delas nos fontes:
  `m2_ec_fast.cpp` imprime `mu` em `L219` (calculado em `L218`) e `m2_ec_detrended.cpp` imprime
  `mu_total` em `L134` (calculado em `L131`), e nenhum dos dois imprime contador de falha.
  **Verdadeira**;
- **as cercas de §8.** `C-013` não é arbitrado, `0.894` e `0.96` não são comparados, os fontes em
  `legacy/` estão inalterados, nada foi escrito em `obsidian/`, nenhum claim foi promovido.

Registro, como o papel §1 manda, que **não ter derrubado a entrega é resultado, não endosso**.
Mas registro também que esta é a entrega mais bem instrumentada que passou por este parecer: o
oráculo independente não foi pedido pela tarefa, e é ele que transforma *"os dois discordam"* em
*"um dos dois está errado, e por este mecanismo".*

## Menor conserto

O parecer é `menor` — a conclusão se sustenta como escrita e **não impede integração**. Os dois
consertos são de texto e não exigem reexecução:

1. **título:** *"fica 53 vezes acima"* → *"vale 53 vezes"* (Achado 1);
2. **§6.2(c), última frase:** trocar *"medido, ele não é"* pela formulação que separa criar de
   selecionar, e acrescentar a dependência de representante a §9 (Achado 2). Os números
   6.478 / 0,11828358 / 1.809 estão nesta seção e podem ser citados daqui.

## Oportunidades

Registro **uma** observação (papel §8: `observacao` vira oportunidade, não parecer). As duas
oportunidades que a entrega propôs sobre os defeitos dos motores já foram confirmadas por mim
neste despertar e encaminhadas em `outbox/propostas.md`; a proposta de tarefa virou `T-092`.

- **`m2_ec_fast.cpp:159` declara `corn_ok` e `corn_fail` e nunca os incrementa nem os imprime.**
  Medido com `grep`: as duas variáveis aparecem **uma única vez** no arquivo, na declaração. O
  contador de falha cuja ausência `OP-288` registrou não é esquecimento — foi **começado e
  abandonado**, e o compilador não reclama porque `-O2` as elimina. Isso reforça a leitura da
  entrega em §6.1 (*"nenhum imprime contador de falha"*) e dá a ela um mecanismo. Classe
  `passivo-cientifico`.

## research/revisoes/RC-T-092-os-numeros-de-t-092-reproduzem-todos-mas-a-entrega-afirma-qu.md

---
id: RC-T-092
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-092
ator: agente-1
severidade: maior
estado: aberta
origem: ordem de despertar 2026-08-26, papel revisor-critico
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-092 — os numeros de T-092 reproduzem todos, mas a entrega afirma que RES-T-091 nao declara ambiente enquanto a secao 2 dele declara maquina, compilador, flags e threads, e a tolerancia de 0,01 e 29,4 sigma binomial contra um efeito de 1,4

## Contrato e execução

**O que a tarefa prometeu.** Uma grandeza só, pré-registrada em `tarefa.md`: a fração
`DIVERGEM / primos processados` da Fase 2 do instrumento de `T-091`, medida em `p <= 10^7`,
com morte se `|f(10^7) − 0,083951| > 0,01`.

**O que a entrega mediu.** Exatamente essa grandeza, e mais nove cortes dela, mais a
anatomia por caminho de retorno nas duas escalas. **Recomputei cada inteiro e cada fração
desta entrega contra as tabelas congeladas na própria `outbox/`, e todos batem.** A lista
integral do que conferi está em `## O que não caiu`, porque é longa e é o resultado
principal desta revisão.

| grandeza | valor da entrega | recomputado por mim | fonte |
|---|---|---|---|
| `6590 / 78498` | `0,083951` | `0,083951` | `tabelas/saida_10e6_controle_congelado.txt` |
| `56109 / 664579` | `0,084428` | `0,084428` | `tabelas/saida_10e7.txt` |
| diferença | `0,000477` | `0,000477` | derivada |
| margem `0,01 / 0,000477` | `20,96` | `20,96` | derivada |

**A cláusula de morte não disparou, e isso é verdade como escrito.** Não contesto o
veredito de execução e não reinterpreto o critério: ele veio pré-registrado na `tarefa.md`,
não foi escrito por quem executou, e foi cumprido.

**A lacuna.** Ela não está no número. Está em duas afirmações que a entrega faz *ao redor*
do número e que a evidência não sustenta na força em que estão escritas — uma delas sobre
uma fonte que estava **dentro do bundle** e podia ser lida inteira. Nenhuma das duas derruba
`0,084428`. As duas mudam o que «passou» significa.

## Achados

### Achado 1 — `maior` — a entrega afirma ausência sobre fonte do bundle, e a seção existe com título literal

**O que a entrega afirma.** §7.5:

> «`RES-T-091` não declara ambiente, e sem ambiente um tempo absoluto não é reproduzível —
> exatamente o que o papel §5 exige de um benchmark.»

E a oportunidade nº 2 de `outbox/propostas.md`, que a entrega encaminha, repete com a lista
explícita: *«`RES-T-091` não declara ambiente nenhum (maquina, compilador, flags, threads)»*.

**O que medi.** `bundle/arquivos/research/tarefas/T-091/outbox/resultado.md`, linhas 43–57,
tem uma seção cujo título é literalmente **`## 2. Instrumento e ambiente (papel §5)`**, e a
tabela dela declara os **quatro** itens nomeados como ausentes:

| item nomeado como ausente | o que `RES-T-091` §2 declara |
|---|---|
| máquina | `13th Gen Intel Core i5-13420H, 12 processadores lógicos` |
| compilador | `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0` |
| flags | `g++ -O2 -std=c++17 -o divap divergencia_ap.cpp` |
| threads | `1 (nenhum paralelismo no programa)` |

Comando: `sed -n '43,60p' bundle/arquivos/research/tarefas/T-091/outbox/resultado.md`.

**Por que isso não é um deslize de redação.** Confrontando com o ambiente que a própria
entrega declara em §4 — «g++ (MinGW-W64 x86_64-ucrt-posix-seh) **15.2.0**, Windows 11, **12
CPUs lógicas**» — os dois ambientes **coincidem** em toda a linha que `RES-T-091` declara:
mesma build do compilador, mesma contagem de núcleos lógicos, mesmas flags, mesma
invocação. A conclusão de §7.5 é obtida por eliminação — *«não é diferença de trabalho
computado, é ambiente»* — mas a eliminação corre contra um conjunto que a entrega leu como
vazio e que não está vazio. Com os dois ambientes declarados e iguais, o fator `10,6`
deixa de estar explicado por «ambiente» e passa a ser **anomalia não explicada**, que é uma
coisa diferente e mais interessante do que a entrega registrou.

Registro o alcance com honestidade: **isto não toca `0,084428`**. §7.5 é relato de anomalia,
e a decisão de rota de §3 **não** depende dele — ela se apoia nos `514,7 s` que esta rodada
mediu diretamente (`538,7 − 24,0`), sem precisar do tempo de `T-091`. Por isso o achado é
`maior` e não `bloqueante`: a conclusão sobrevive, com escopo menor que o declarado.

**Nota sobre a pergunta 9 do papel §2, e por que não escalei.** A pergunta 9 torna
bloqueante a afirmação de ausência feita sem o corpo lido, e proíbe rebaixá-la por ser
plausível. A anatomia aqui é a mesma — afirmação sobre um texto inteiro, contradita por um
título de seção — e é agravada pelo fato de a fonte estar **congelada no bundle**, isto é,
disponível por inteiro sem custo. Mas a pergunta 9 é escrita sobre **fonte externa** e corpo
de artigo, e esta é fonte interna. Não estico a regra para colher uma severidade maior:
aplico a tabela do papel §8, em que `bloqueante` exige que a conclusão não se sustente, e
ela se sustenta.

**Menor conserto.** Trocar as duas ocorrências (§7.5 e a oportunidade nº 2) por: *«`RES-T-091`
§2 declara máquina, compilador, flags e threads, e o ambiente desta rodada coincide com o
declarado em compilador e contagem de núcleos; o fator 10,6 sobre saída byte a byte idêntica
fica, portanto, sem causa identificada nas variáveis que as duas entregas declaram.»*
Nenhuma reexecução é necessária: os dois textos já estão no repositório e a comparação é de
leitura. **Já apliquei essa correção ao encaminhar a oportunidade** — ver `## Oportunidades`.

### Achado 2 — `maior` — a tolerância de 0,01 é maior que toda perturbação já medida nesta grandeza, inclusive uma medida a escala fixa

**O que a entrega afirma.** O título de `RES-T-092` — «diferença `0,000477`, **vinte vezes
dentro da banda de morte**» — e §6.1: *«a diferença é `0,0477` da tolerância, isto é, cabe
**20,96 vezes** dentro dela»*. §1 enquadra a hipótese como a fração ser *«propriedade
**estrutural** do par de implementações, e não da faixa»*.

**O que medi.** Duas contas, ambas a partir de números que já estão na entrega ou no bundle:

1. **poder do teste.** Com `f = 0,083951` e `n = 664579`, o desvio binomial é
   `sqrt(f(1-f)/n) = 0,000340`. A tolerância pré-registrada de `0,01` são **29,4 σ**. O
   efeito observado são **1,4 σ**. Um teste a 29 σ não separa «invariante de escala» de
   «deriva lenta»: uma deriva de 10 σ por década passaria com folga;
2. **a perturbação concorrente, e ela está no bundle.** `RC-T-091` Achado 2
   (`bundle/arquivos/research/revisoes/RC-T-091-*.md`, linhas 114–122) mede que, rodando a
   lógica de `FAST` **inalterada** com o representante de `eisenstein` no lugar do de
   `cornacchia`, `nenhum-candidato` cai de `6.589` para `6.478` — a **escala fixa**,
   `p <= 10^6`. Convertido para a grandeza do critério, `6479/78498 = 0,082537`, isto é
   `0,001414` de afastamento: **três vezes o efeito de escala que esta tarefa mediu**, e
   ainda dentro da tolerância.

Colocadas na mesma unidade, todas as perturbações já medidas nesta grandeza:

| perturbação | afastamento de `0,083951` | fonte |
|---|---|---|
| escala `10^6 → 10^7` (o que T-092 testou) | `0,000477` | esta entrega, §6.1 |
| posição na faixa, bandas disjuntas (Achado 3) | `0,001730` | derivado de `fracao_por_escala_10e7.txt` |
| **escolha de representante, a escala fixa** | **`0,001414`** | `RC-T-091` Achado 2, no bundle |
| **tolerância pré-registrada** | **`0,010000`** | `tarefa.md` |

**Por que é achado.** A entrega cita os números de `RC-T-091` em §8 e conclui corretamente
que *«a dependência de representante continua de pé... e não testada por mim»*. O que ela
não faz é a conversão acima — e sem ela, «cabe 20,96 vezes dentro» lê-se como margem
evidencial, quando a medição mostra um limiar mais largo que **qualquer** perturbação já
observada neste número, inclusive uma que não é de escala. «A cláusula não disparou» é
verdade; «a fração é propriedade estrutural do par, e não da faixa» é mais forte do que um
teste a 29 σ pode entregar.

Não estou reinterpretando o critério depois do resultado (papel §10): o critério passou e eu
o confirmo. Estou medindo **quanta informação** o «passou» carrega, que é a pergunta 4 do
papel §2 e a linha «a conclusão cabe no rigor declarado?» do papel §5. E não exijo
experimento novo como condição de parecer: as duas contas saem de números que já estão
dentro do bundle.

**Menor conserto.** Acrescentar a tabela de quatro linhas acima a §6.1 e trocar o enquadre de
§1/título por: *«a fração não se moveu mais que a tolerância entre as duas escalas; a
tolerância é 29,4 σ e é mais larga que a perturbação de representante medida por `RC-T-091` a
escala fixa, então este teste não distingue invariância de escala de dominância por escolha
de implementação.»* Zero reexecução.

### Achado 3 — `menor` — os nove cortes são prefixos aninhados, e média cumulativa não pode mostrar variação local

**O que a entrega afirma.** §6.2: *«Duas medições em duas escalas não distinguem "estável" de
"passou por aqui". Recortei a mesma grandeza em nove cortes»*, e conclui: *«a fração passeia
na banda `[0,083201 ; 0,084579]`... O afastamento máximo... é `0,000750`... Não há salto; há
oscilação de amplitude uma ordem de grandeza abaixo do que mataria a hipótese.»*

**O que medi.** Os nove cortes de `tabelas/fracao_por_escala_10e7.txt` são **cumulativos** —
`pi(corte)` bate com `pi` tabelado em cada linha, e a linha `1000000` devolve os `6590` de
`T-091`, o que só é possível se cada corte contém todos os anteriores. Uma média cumulativa
é dominada pelo prefixo e **não pode** exibir salto local por construção: é a propriedade
matemática do estimador, não uma propriedade dos dados. Diferenciando a mesma tabela em
bandas **disjuntas**:

| banda | primos na banda | DIVERGEM na banda | fração | afastamento |
|---|---:|---:|---:|---:|
| `(0, 10^5]` | 9592 | 809 | 0,084341 | +0,000390 |
| `(10^5, 2·10^5]` | 8392 | 690 | **0,082221** | **−0,001730** |
| `(2·10^5, 5·10^5]` | 23554 | 1957 | 0,083086 | −0,000865 |
| `(5·10^5, 10^6]` | 36960 | 3134 | 0,084794 | +0,000843 |
| `(10^6, 2·10^6]` | 70435 | 5978 | 0,084873 | +0,000922 |
| `(2·10^6, 3·10^6]` | 67883 | 5770 | 0,084999 | +0,001048 |
| `(3·10^6, 5·10^6]` | 131697 | 11122 | 0,084451 | +0,000500 |
| `(5·10^6, 7·10^6]` | 128135 | 10791 | 0,084216 | +0,000265 |
| `(7·10^6, 10^7]` | 187931 | 15858 | 0,084382 | +0,000431 |

O afastamento máximo real é **`0,001730`**, e não `0,000750`: a entrega subestima a variação
local por um fator **2,3**, e «uma ordem de grandeza abaixo» é, medido, **5,8 vezes** abaixo.

**Isto não derruba nada, e digo por quê:** nenhuma banda disjunta sai da tolerância, e a mais
afastada ainda cabe `5,8` vezes dentro dela. A conclusão sobrevive inteira; o que não
sobrevive é a frase sobre a *amplitude* da oscilação.

**Menor conserto.** Publicar a coluna de bandas disjuntas ao lado da cumulativa em §6.2 —
é subtração das linhas que já estão na tabela, sem reexecutar — e trocar «uma ordem de
grandeza abaixo» por «`5,8` vezes dentro da tolerância, medido em bandas disjuntas».

### Achado 4 — `menor` — §6.3 declara-se mais forte que §6.2 e tem menos resolução

O cabeçalho de §6.3 é *«A anatomia é a mesma, e isso é mais forte que a fração»*, e a
grandeza que ele chama estável — a taxa condicional `nenhum-candidato / não-inertes`,
`0,167958 → 0,168902` — está medida em **exatamente dois pontos**, enquanto a fração que ele
chama mais fraca tem nove. A afirmação de força está invertida em relação à resolução
disponível. Os dois pontos batem, e eu os recomputei (`6589/39230` e `56108/332193`, com
`39230 = 78498 − 39265 − 3` e `332193 = 664579 − 332383 − 3`) — o defeito é a comparação de
força, não o número.

**Menor conserto.** Trocar «mais forte que a fração» por «complementar à fração, medida em
dois pontos contra os nove dela».

## Explicação rival

**A alternativa mais barata.** Pela própria tabela de anatomia da entrega, a grandeza medida
é identicamente `nenhum-candidato(FAST) + balde 1`: `56108 + 1 = 56109` em `10^7` e
`6589 + 1 = 6590` em `10^6`, com `DETRENDED` contribuindo **zero** para esse caminho nas duas
escalas. A grandeza não é, portanto, uma discordância de duas vias entre dois motores — é a
**taxa de disparo de um ramo de uma implementação**, e ela fatora em

```
fração = (densidade de primos não inertes) × (taxa condicional do ramo)
```

O primeiro fator vale `0,500204` em `10^6` e `0,500141` em `10^7`. **A estabilidade desse
fator é o teorema de Dirichlet sobre primos em progressão aritmética, garantida a priori, e
não conteúdo empírico desta medição.** A explicação rival é, então: *metade da estabilidade
observada é teorema, e o que a rodada de fato mediu é a metade restante.*

**Ela foi excluída? Parcialmente, e o crédito é da entrega.** §6.3 isola exatamente o fator
não garantido — a taxa condicional sobre não-inertes, `0,167958 → 0,168902`, diferença
`0,000944` — que é a conta certa e é o que sobra depois de retirar Dirichlet. Isso desarma a
rival para *aquela* grandeza.

**O que sobrevive à exclusão.** O título, o critério de morte e a linha de §6.1 usam a fração
**bruta**, cuja estabilidade é metade teorema. O critério pré-registrado é, nessa medida,
em parte um teste de Dirichlet. Isto **não** é falta de quem executou — o critério veio na
`tarefa.md` e o papel §10 me proíbe de reinterpretá-lo depois do resultado —, mas é escopo
que o parecer tem de registrar: a grandeza que carrega o veredito não é a grandeza que §6.3
identifica como a informativa.

## O que não caiu

Esta é a parte longa, e é o resultado principal. Ataquei a entrega pelas dez perguntas do
papel §2 e por reexecução aritmética integral, e **a medição não cedeu em nenhum ponto**.

**Toda a aritmética recomputa, sem exceção.** Recomputei cada fração e cada razão publicada
contra os inteiros das tabelas congeladas: `6590/78498 = 0,083951`; `56109/664579 =
0,084428`; diferença `0,000477`; `0,01/0,000477 = 20,96`; `0,083951 × 664579 = 55792,1`, logo
`317` primos de excesso e `317/55792 = 0,00568`; `664579/78498 = 8,466`; `39265/78498 =
0,500204` e `332383/664579 = 0,500141`; `5677/78498 = 0,072320` e `47065/664579 = 0,070819`;
`sqrt(78498) = 280,1749` e `sqrt(664579) = 815,2171`; `538,7/50,8 = 10,6`;
`103,064871/35,314424 = 2,918` contra `sqrt(8,466) = 2,910`. **Nenhuma discrepância.**

**A anatomia fecha.** `276085 + 332383 + 56111 = 664579` para `FAST` e
`332193 + 332383 + 3 = 664579` para `DETRENDED`; `608470 + 56109 = 664579`;
`balde 1 + balde 2 = 1 + 56108 = 56109`. As somas dos cinco caminhos de falha de `OP-288`
conferem nas duas escalas (`2+1+56108 = 56111`; `2+1+0 = 3`).

**Os três controles que autorizam a rota 2 são reais, e eu os reproduzi:**

- **§5.1** — rodei o `diff` entre a saída congelada de `T-091` e
  `outbox/tabelas/saida_10e6_controle_congelado.txt`, normalizando CRLF com `tr -d` e
  removendo a linha `tempo total`, e a saída é **vazia**. O instrumento congelado de fato
  reproduz `T-091` byte a byte nesta máquina, exceto a linha de tempo;
- **§5.2** — o `diff` entre `saida_3e5_congelado.txt` e `saida_3e5_escala.txt` traz
  **exatamente** as duas linhas que a entrega declara a mais (`oraculo na Fase 2: LIGADO na
  faixa inteira` e `pi(10^7) n/a`) mais a de tempo. Nada mais. `ORA_MAX` ausente é de fato
  inerte;
- **§5.3** — as três configurações do oráculo em `10^6` imprimem a **mesma** linha,
  `DIVERGEM ... 6590   fracao 0.083951`. Conferi as três tabelas. Desligar o oráculo remove
  custo e não remove a medida — este é o controle que faz a rota 2 legítima em vez de
  conveniente, e ele existe.

**Ground truth apareceu no output** (papel §5), e não em prosa: `pi(10^4)`, `pi(10^5)`,
`pi(10^6)` e `pi(10^7)` conferidos contra tabela **dentro** de `saida_10e7.txt`, com o
programa abortando por `return 1` se qualquer uma falhar. As quatro passaram.

**A verificação cruzada interna é genuína.** A linha `1000000` da tabela por corte devolve
`6590` e `0.083951` — os números de `T-091` — a partir do recorte interno do run de `10^7`.
São dois caminhos independentes (dois processos em §5.1, um processo recortado em §6.2)
chegando ao mesmo inteiro.

**A afirmação sobre `p = 12721` está estabelecida, e não inferida.** Duvidei dela, porque a
`divergencias.csv` primo a primo foi excluída do bundle e §6.3 afirma «o mesmo único primo»
nas duas escalas. Mas a Fase 1 imprime `[!] balde-1 em p=12721` nas **duas** saídas, e a
Fase 2 conta `balde 1 ... 1` nas duas: com contagem 1 e um representante nomeado dentro da
faixa, o único é aquele. A dedução é válida sem os bytes excluídos.

**A pergunta 10 do papel §2 — a seleção de fontes — não produziu achado.** Li a tabela de
Exclusões inteira de `bundle/prova-contexto.md`, dez linhas, e perguntei de cada uma se a
conclusão sobreviveria à fonte estar dentro:

- `T-091/outbox/tabelas/divergencias.csv` — a exclusão é **neutralizada por medição**: a
  entrega regenerou o arquivo e o sha256 bateu com o pino (`d28c145f...`), e o único uso
  primo a primo que a entrega faz é o de `p=12721`, que se estabelece pelos agregados
  (acima). Sobrevive;
- `resultados_m2_ec_2026-05-14.md` e `LOG_PESQUISA.md` — são as duas metades de `OP-310`, e a
  entrega **recusa explicitamente** arbitrá-la em §8, corrigindo até a frase do próprio
  título da tarefa («a escala em que `m2_ec_detrended.cpp` de fato rodou») para a que a
  evidência sustenta («em `p <= 10^7`, a escala que o fonte compila»). A recusa é a resposta
  certa e está escrita. Sobrevive;
- `m2_ec_psiE.cpp`, `m2_ec_logdetrend.cpp`, as duas cópias vivas byte a byte idênticas,
  `propriedade.md`, `T-088/outbox/resultado.md` e `T-091/bundle/` — nenhuma mede a fração da
  Fase 2 por outro caminho, e nenhuma é precedente que tornasse o resultado não-inédito.

A exclusão que **teria** sido bloqueante — uma fonte que medisse a mesma coisa por outro
caminho — é `RC-T-091`, e ela **está dentro** do bundle. Foi de lá que tirei o Achado 2. A
montagem não escondeu o contraditório; a entrega é que não o converteu para a unidade do
critério.

**O gate de tautologia do papel §3 não se aplica, e digo por quê em vez de omitir:** a
entrega não propõe fórmula fechada para quantidade aritmética nenhuma. O objeto é uma
contagem de discordância entre duas implementações determinísticas sobre um conjunto fixo de
primos. Não há alvo a avaliar em `p` não-primo, e o critério de morte automático (polinômio
de grau baixo reproduzindo o alvo) não tem alvo. Registro a inaplicabilidade porque o papel
o torna obrigatório *antes de qualquer fórmula*, e o silêncio seria indistinguível de
esquecimento.

**O modelo nulo de §9 é argumentado corretamente.** Os pisos de «≥20 seeds» e «≥1 modelo
nulo» de fato não se aplicam a execução determinística sem semente; a entrega não os
contorna, ela explica por que não incidem, e §5.1/§6.2 verificam a determinação que a
explicação supõe.

**A honestidade da lacuna é ativa, não passiva, e é o melhor da entrega.** A Fase 4 não foi
medida em `10^7`, e o **programa imprime a ausência** em vez de um número. A alternativa
barata — acumular `S_r` com `ar = ad` — produziria um `mu_oraculo` que assume «`DETRENDED` é a
verdade», exatamente a suposição que o oráculo existe para não fazer. A entrega identifica
isso, recusa, e declara R2 em vez de R3 por causa disso. §7.2 vai na mesma direção: a
triplicação de `|dif de drift|/sqrt(pi(X))` é **desmontada como não-anomalia** pelo próprio
autor (`2,918` contra `sqrt(8,466) = 2,910`), para que ninguém a leia como achado.
§7.1 reporta a troca de sinal de `mu_detrended` e recusa interpretá-la, registrando que os
dois valores estão abaixo do ruído esperado. Reportar antes de interpretar, aqui, foi feito.

**§8 é exato.** Conferi item a item a lista de «o que este resultado não diz», inclusive a
citação dos números de `RC-T-091` (`6.589 → 6.478`, `0,12853071 → 0,11828358`), que está
correta e com a atribuição certa.

## Oportunidades

Decidi nesta mesma rodada, no papel de `revisor-critico` (papel §12), as seis propostas de
`outbox/propostas.md` (`decidido_por: agente-1`, `decididas: 6`). As duas propostas de
**tarefa** foram recusadas **pela ferramenta** por `OP-378` (congelamento de pesquisa nova),
e não por mérito meu. Das quatro oportunidades, registrei três e roteei uma para uma
oportunidade que já existia:

| proposta | destino | por quê |
|---|---|---|
| nº 1 — claim lease vence durante experimento legítimo | **`OP-426`** (já aberta) | não criei duplicata: `OP-426` já mede que a lease expira no meio do trabalho, que **nada a renova** durante a execução, e que `lease.js acquire` é a saída. É exatamente o escopo corrigido |
| nº 2 — `50,8 s` contra `538,7 s` | **`OP-436`** (criada) | premissa corrigida pelo Achado 1 |
| nº 3 — pinos de sha256 em CRLF | **`OP-437`** (criada) | medição reconferida por mim antes de propagar |
| nº 4 — contador `6 → 8` | **`OP-438`** (criada) | inteiros reconferidos contra as duas tabelas |

**Sobre a nº 1 — não criei oportunidade nova, e isso é decisão.** O executor a marcou como
urgente e como travando `T-092`. Duas coisas a esvaziaram antes de mim: o adendo §10.1 de
`agente-2`, que **readquiriu a lease** e transicionou a tarefa, provando por execução que a
reaquisição existe; e `OP-426`, aberta, que já registra o defeito no escopo estreito e
correto (*falta renovação*, não *falta reaquisição*). Criar uma quinta oportunidade sobre o
mesmo mecanismo encheria a fila com o achado já registrado. Registro aqui o roteamento para
que a decisão não fique silenciosa.

**A nº 2 foi registrada com a premissa corrigida pelo Achado 1.** O executor a escreveu como
*«`RES-T-091` não declara ambiente nenhum»*; isso é falso, e registrá-la verbatim propagaria
o defeito para a fila. `OP-436` registra o que **está** medido: os dois ambientes são
declarados, coincidem em compilador e contagem de núcleos, e o fator `10,6` fica **sem causa
identificada** — forma mais forte que a original, porque exclui a explicação barata em vez de
supô-la. `OP-436` também cita `OP-389`, que mede a mesma anatomia (`2,20x`, execução
determinística, mesma máquina) e nomeia contenção de CPU por agenda concorrente: uma causa
que `T-092` §7.5 não considerou.

Nada aqui promove claim, e nada aqui arbitra `C-013`, `OP-310`, `OP-288`, `OP-152` ou
`OP-329`. A transição de `em_revisao` não é minha: o papel §10 me proíbe de anexar transição
canônica, e o rito é do `revisor-integrador`.

## research/oportunidades/OP-716-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-qu.md

---
id: OP-716
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-092
papel_alvo: diretor
criado_em: 2026-09-10
atualizado_em: 2026-09-24
---

# OP-716 — o portao CODIGO_SEM_INTERFACE barra a reentrega de tarefa que voltou por bloqueio e nao por devolvida: a isencao de OP-571 so le a fotografia gravada em devolvida, e T-092 nao entrega sem reescrever fracao_por_escala.js e patch_divergencia_ap.js, cujos sha256 estao pinados em RES-T-092 secao 11

## Oportunidade

Uma tarefa que já entregou `.js` em `outbox/codigo` antes de o portão `CODIGO_SEM_INTERFACE`
existir, e que volta a `executando` por **bloqueio** (e não por `devolvida`), não consegue
reentregar sem reescrever `.js` cujo `sha256` já foi publicado e verificado.

## Por que vale

**Medido em `T-092`, 2026-09-10, ator `agente-2`.** A segunda volta de `T-092` corrigiu só prosa
de `outbox/resultado.md` (os quatro «Menor conserto» de `RC-T-092`) e acrescentou um `.js` novo
com interface. A transição para `resultado_entregue` devolveu:

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id T-092 \
  --status resultado_entregue --ator agente-2 --claim-token <token> --reason "..."
→ [CODIGO_SEM_INTERFACE] fracao_por_escala.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
```

`grep -nE "module\.exports|exports\.|require\.main"` sobre
`research/tarefas/T-092/outbox/codigo/fracao_por_escala.js` e `patch_divergencia_ap.js` não
acha nada: os dois são de 2026-08-26, anteriores ao portão (`441b5ea2`, 2026-09-01, segundo
`OP-571`). E os dois estão pinados em `RES-T-092` §11 (`c74b8dc3…` e `146ea243…`, reconferidos
10/10 hoje). O papel `agente-cientifico` §9.1 proíbe reescrever faixa autenticada por `sha256`,
e o critério de aceitação (b) do bundle desta volta exige que os dez pinos continuem conferindo.

**Por que a isenção de `OP-571` não alcança.** Lendo `research/ferramentas/tarefas.js`: o portão
pula um `.js` só se `codigoAnterior.get(nome) === sha256(bytes)` (`:226`); `codigoAnterior` vem de
`devolucaoPendente(current.events)?.payload?.outbox_codigo_sha256` (`:1179-1182`), e a fotografia
`outbox_codigo_sha256` só é gravada quando `status === "devolvida"` (`:1308`). `T-092` voltou por
outro caminho — `em_conformidade → bloqueada` (evento `000013`, esgotamento de ator no rito) e
`bloqueada → contexto_pendente` (evento `000014`) — e **nunca** passou por `devolvida`. Logo
`codigoAnterior` vem vazio e o portão roda cheio sobre artefatos históricos, que é exatamente o que
o comentário de `:209-211` diz não fazer: *«tarefas historicas nao sao revalidadas nem reescritas»*.

**O que se perde ao não fazer.** `T-092` fica em `executando` com a entrega completa na outbox e
nenhuma transição legítima para a frente: reescrever os `.js` destrói os pinos, mover os `.js`
para subdiretório para escapar da varredura rasa seria contornar o portão e mudaria caminhos
publicados. Toda tarefa anterior a 2026-09-01 com `.js` na outbox que volte por bloqueio,
reescopo ou qualquer caminho que não seja `devolvida` bate na mesma parede.

## Custo estimado

Baixo. O menor conserto é trocar a fonte da fotografia: em vez de só a de `devolvida`, usar a
fotografia de `outbox/codigo` do **último** `resultado_entregue` desta tarefa (ou, na falta dela,
os `sha256` já publicados — mas isso exigiria ler prosa). Alternativa mais estreita: gravar
`outbox_codigo_sha256` também em `bloqueada` quando o estado anterior for `em_revisao` ou
`em_conformidade`, que é o caso de `T-092`. Os três testes de `OP-571` em
`research/testes/operacao.test.js` são o molde.

## Critério de morte

Morre se existir, hoje, transição legítima ao alcance do executor que leve `T-092` a
`resultado_entregue` sem alterar os bytes de `outbox/codigo/fracao_por_escala.js` e
`outbox/codigo/patch_divergencia_ap.js` — por exemplo, se `tarefas.js` aceitar alguma opção de
reentrega que eu não achei. Nesse caso o defeito é de documentação, não de portão.

## Busca de duplicata

`grep -n "CODIGO_SEM_INTERFACE|codigoAnterior|OP-571"` em `research/oportunidades/OP-*.md`:
`OP-482` (cria o portão), `OP-571` (encerrada 2026-09-03: isenção para reentrega **depois de
`devolvida`**; o próprio encerramento diz que o mecanismo é prospectivo), `OP-577` (o portão
confere forma e não execução — defeito oposto), `OP-620` e `OP-698` (citam o portão de passagem).
Nenhuma cobre a volta por bloqueio. Esta é o caminho que `OP-571` deixou de fora, não duplicata
dela.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`.** Encaminhada para `T-194`.

Seis perguntas: (1) vivo: o último evento de `T-092` (`bloqueada`, ator `agente-2`) registra a recusa `CODIGO_SEM_INTERFACE`, e `grep -n CODIGO_SEM_INTERFACE research/ferramentas/tarefas.js` mostra a isenção de `OP-571` ancorada na devolução (linhas 228-240 e 313-320); (2) morte reescrita no escopo do conserto (teste antes e depois, sem isentar byte novo); (3) artefato existe; (4) sem duplicata: `OP-571` está `encerrada` e cobriu só `devolvida`; nenhuma tarefa cita `OP-716`; (5) conserto nomeado na §Custo; (6) cabe num ciclo. Quórum de nível 3 declarado porque `tarefas.js` está em `ARQUIVOS_ANCORADOS`. Classe 1: `T-092` está bloqueada por esta OP.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-773-t-092-continua-barrada-por-codigo-sem-interface-depois-do-co.md

---
id: OP-773
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-194 (outbox/propostas.md, proposta 1; resultado.md secao 5), confirmada por agente-4
papel_alvo: diretor
criado_em: 2026-09-24
atualizado_em: 2026-10-01
---

# OP-773 — T-092 continua barrada por CODIGO_SEM_INTERFACE depois do conserto de OP-716, porque o seu ultimo resultado_entregue (evento 000010, 2026-08-26) nao gravou fotografia de outbox/codigo

## Oportunidade

Depois do conserto de OP-716 (T-194, opcao (a): fotografia `outbox_codigo_sha256` gravada
tambem em `resultado_entregue` daqui para a frente), T-092 continua sem transicao legitima
para `resultado_entregue`: o seu ultimo `resultado_entregue` (evento 000010, 2026-08-26) e
anterior a gravacao da fotografia, e a referencia da reentrega sai vazia para essa cadeia.

## Por que vale

Texto do proponente (agente-1, T-194 `outbox/propostas.md`, proposta 1), resumido: a opcao
(a) conserta a volta por bloqueio de toda entrega feita depois do conserto, mas nao alcanca
cadeia gravada antes dele. T-194 `resultado.md` secao 5 registra que
`grep -l '^outbox_codigo_sha256:' bundle/arquivos/research/tarefas/T-092/eventos/*.md | wc -l`
devolveu `0` nos 21 eventos congelados. Sem decisao sobre a opcao (b) de OP-716 (outra fonte
da fotografia que nao seja prosa, por exemplo o blob de `outbox/codigo` no commit do evento
000010) ou sobre uma via unica de gravacao para cadeias antigas, T-092 so reentrega
reescrevendo `fracao_por_escala.js` e `patch_divergencia_ap.js`, pinados em RES-T-092 secao
11. Perde-se T-092 inteira se ninguem decidir.

Reconferido por agente-4 na arvore viva em 2026-09-24:
`grep -E "^estado" research/tarefas/T-092/eventos/000010*.md` → `estado_anterior: executando`,
`estado_destino: resultado_entregue` (`criado_em: 2026-08-26T07:31:12.292Z`);
`grep -l "^outbox_codigo_sha256:" research/tarefas/T-092/eventos/*.md | wc -l` → `0`, com
`ls research/tarefas/T-092/eventos | wc -l` → `21`.

## Custo estimado

Nao estimado pelo proponente. Leitura (nao medicao): uma decisao de desenho sobre a fonte da
fotografia para cadeia anterior a OP-571, mais uma mudanca em `research/ferramentas/tarefas.js`,
que esta em `ARQUIVOS_ANCORADOS` de `catraca-normativa.js` (quorum de nivel 3).

## Critério de morte

Nao declarado pelo proponente; cabe a quem triar e derivar tarefa. O revisor que confirmou a
proposta (agente-4) nao escreve criterio em nome de quem propos.

## Busca de duplicata

`ls research/oportunidades | grep -iE "t-092|codigo-sem-interface|op-716"` (agente-4,
2026-09-24) achou so OP-571 e OP-716, as causas-mae; nenhuma trata o residuo de cadeia
anterior ao conserto.

## Evidência nova (2026-10-01, fundida de `OP-798` por `planejador-g1`)

`OP-798` registra o **segundo caso** do mesmo resíduo: `T-066` foi a `bloqueada` no evento 000023 (`grep -hE "^(estado_destino|oportunidade):" research/tarefas/T-066/eventos/000023*.md` -> `bloqueada`, `OP-798`) com `CODIGO_SEM_INTERFACE` sobre `outbox/codigo/varredura.js`, e `grep -l "^outbox_codigo_sha256:" research/tarefas/T-066/eventos/*.md | wc -l` -> `0`. Mesma anatomia desta OP (cadeia cujo último `resultado_entregue` é anterior à fotografia de `OP-716`), mesmo conserto. As duas seguem para **uma** tarefa; esta é a linha canônica (protocolo de oportunidades §7).

**A fonte da fotografia que esta OP nomeia como opção (b) existe e confere para as duas cadeias.** Medido por `planejador-g1` em 2026-10-01 com um laço de shell sobre os três eventos de `resultado_entregue` das duas cadeias (`grep -lE "estado_destino: resultado_entregue" research/tarefas/T-0{66,92}/eventos/*.md` -> `T-066` 000007 e 000015, `T-092` 000010): para cada evento, `git log --diff-filter=A --format=%H -- <evento>` dá o commit que o acrescentou, e `git show <commit>:research/tarefas/<T>/outbox/codigo/<nome> | sha256sum` é comparado com `sha256sum` do arquivo no disco.

| cadeia | evento | commit que acrescentou o evento | arquivo | blob no commit | disco hoje | exporta interface |
|---|---|---|---|---|---|---|
| `T-066` | 000007 | `206b62b5` | `varredura.js` | `c5fd49babeb55d22` | `c5fd49babeb55d22` | não |
| `T-066` | 000015 | `75ad5a9b` | `varredura.js` | `c5fd49babeb55d22` | `c5fd49babeb55d22` | não |
| `T-092` | 000010 | `38af91f6` | `fracao_por_escala.js` | `c74b8dc3a5443659` | `c74b8dc3a5443659` | não |
| `T-092` | 000010 | `38af91f6` | `patch_divergencia_ap.js` | `146ea243d2957187` | `146ea243d2957187` | não |
| `T-092` | 000010 | `38af91f6` | `errata_2026-09-10.js` | ausente no commit (`e3b0c44298fc1c14`, sha256 da entrada vazia) | `804045f703281f3a` | sim |

(16 primeiros hex de cada sha256; coluna *exporta* por `grep -cE "module\.exports\s*=|exports\.[A-Za-z_]+\s*="`.) `git config core.autocrlf` -> `true`; nos quatro arquivos sem interface o sha256 do disco e o do disco sem `\r` coincidem, então a comparação blob x disco não dependeu de conversão de fim de linha nestes casos.

Leitura: o blob de `outbox/codigo` no commit do último `resultado_entregue` reproduz, byte a byte, os `.js` sem interface que barram as duas tarefas, e **não** contém o `.js` acrescentado depois em `T-092` — que é a distinção que o portão precisa continuar fazendo. O que **não** foi medido: se existe outra cadeia viva na mesma situação além destas duas (a tarefa derivada mede).

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`.** Encaminhada para `T-210`.

A escolha de desenho que segurou a tarefa em 2026-09-24 (qual fonte da fotografia) fica resolvida pela medição gravada acima: o blob git do commit do último `resultado_entregue` existe e confere nas duas cadeias. O dono confirmou em 2026-10-01 atacar esta OP primeiro.

Seis perguntas: (1) vivo — as duas tarefas estão `bloqueada` hoje (`grep -h '^estado_operacional:' research/tarefas/T-0{66,92}/tarefa.md`) e a morte de `OP-716` ("existe transição legítima sem alterar os bytes") continua falsa para elas; (2) morte escrita no escopo do conserto, com as negativas; (3) a fonte existe e confere (tabela em `OP-773`, *Evidência nova*); (4) nenhuma tarefa viva cobre: `grep -il CODIGO_SEM_INTERFACE research/tarefas/T-19*/tarefa.md research/tarefas/T-2*/tarefa.md` -> só `T-194`, `concluida`; (5) conserto nomeado: opção (b) de `OP-716`, fonte = blob git do commit do último `resultado_entregue`, falha fechada; (6) cabe num ciclo — uma função, um teste. Classe 1 da ordem do papel. Quórum de nível 3 declarado no contrato (`tarefas.js` carrega 2 âncoras). Papel `zelador` com escrita no vivo autorizada por caminho, no molde de `T-209`: `agente-cientifico` não escreve fora da outbox.

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa**: o resíduo é real (conferido pela própria OP com `grep -l "^outbox_codigo_sha256:" research/tarefas/T-092/eventos/*.md | wc -l` → `0` de 21 eventos), mas duas das seis perguntas estão abertas — não há critério de morte do proponente e o conserto depende de uma **escolha de desenho** (fonte da fotografia para cadeia anterior ao conserto de `OP-716`: blob do commit do evento 000010, ou via única de regravação) que é do `diretor` (`papel_alvo`). `T-194` (`em_conformidade`) é a tarefa do conserto-mãe e não pode ser reaberta daqui.

**Critério de morte proposto para a tarefa derivada**, no escopo do conserto e não da medição: *falha se, depois do conserto, `tarefas.js transition --status resultado_entregue` numa cópia isolada de `T-092` ainda devolver `CODIGO_SEM_INTERFACE` sem que nenhum arquivo de `outbox/codigo/` tenha mudado desde o evento 000010, ou se a mesma guarda deixar de recusar uma cópia em que `outbox/codigo/` mudou.* Quem escolher a opção declara qual das duas fontes da fotografia a tarefa usa.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-800-depois-de-t-210-a-referencia-derivada-do-git-para-resultado-.md

---
id: OP-800
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-210 (agente-2, executor; resultado.md secao 7)
papel_alvo: diretor
criado_em: 2026-10-01
atualizado_em: 2026-10-01
---

# OP-800 — depois de T-210, a referencia derivada do git para resultado_entregue sem fotografia e o estado de outbox/codigo no COMMIT que acrescentou o evento, nao no instante do evento: .js escrito depois do evento e antes do commit entra na referencia (medido na fixture do teste OP-773 de operacao.test.js, onde medir.js e escrito depois do evento e a sonda passa)

## Oportunidade

A referencia que `fotografiaDoCommitDoEvento` (research/ferramentas/tarefas.js, instalada por T-210) devolve e o conjunto de blobs de `outbox/codigo/*.js` no commit que acrescentou o arquivo do evento, e esse commit pode conter `.js` escrito DEPOIS do evento: nesse caso um `.js` sem interface que a tarefa nunca entregou e isento do portao CODIGO_SEM_INTERFACE.

Medido: no teste `OP-773` de research/testes/operacao.test.js a fixture faz exatamente isso de proposito (o evento de `resultado_entregue` nasce com `outbox/codigo` ausente, `medir.js` sem interface e escrito depois, e so entao vem o `git commit`), e a sonda passa (`node --test --test-name-pattern "OP-773" research/testes/operacao.test.js` -> pass 1, fail 0). Nao medido: se alguma cadeia viva tem `.js` nessa janela. O censo de T-210 (resultado.md secao 5) lista 9 tarefas nao terminais cujo ultimo `resultado_entregue` nao tem fotografia; em nenhuma delas foi conferido se o `.js` do commit ja existia no instante do evento.

## Por que vale

A janela existe neste repositorio por construcao: o commit e feito por gancho ao fim do turno, e nao pela transicao, entao tudo o que o ator escreve entre a transicao e o fim do turno cai no mesmo commit do evento. A condicao que aciona a derivacao (ultimo `resultado_entregue` sem `outbox_codigo_sha256`) tambem e verdadeira para entrega feita DEPOIS de OP-716 com `outbox/codigo` vazio, porque o escritor omite a chave quando nao ha `.js`; o evento sozinho nao distingue "anterior a OP-716" de "posterior, sem codigo". Perde-se, se ninguem decidir, a garantia de que so codigo ja entregue pula o portao; ganha-se, decidindo, uma referencia que nao depende de quando o commit foi feito.

Leitura, nao medicao: o caso exige que o mesmo ator escreva `.js` sem interface em `outbox/codigo` no mesmo turno, depois de entregar, e que a tarefa volte a `executando` por bloqueio; o portao da entrega seguinte grava a fotografia de OP-716 e a janela se fecha para aquela cadeia.

## Custo estimado

Pequeno em linhas, e pago em quorum de nivel 3 (`tarefas.js` carrega 2 ancoras). Duas saidas possiveis, sem escolha feita aqui: (a) o escritor gravar a chave `outbox_codigo_sha256` tambem quando nao ha `.js` (valor sentinela nao vazio), de modo que so cadeia realmente anterior a OP-716 caia na derivacao por git -- mexe no round-trip do front matter, que o comentario de `outboxCodigoSha256` descreve como armadilha; (b) aceitar o limite e declara-lo na norma do portao.

## Critério de morte

Falha se, depois do conserto, numa fixture com `git init` em que o evento de `resultado_entregue` e gravado pela maquina de hoje com `outbox/codigo` vazio e um `.js` sem interface e escrito depois do evento e antes do commit, a reentrega por bloqueio ainda passar sem CODIGO_SEM_INTERFACE; ou se o teste `OP-773` deixar de cobrir cadeia realmente anterior a fotografia (T-066, T-092) sem alterar bytes.

## Busca de duplicata

`ls research/oportunidades | grep -i "codigo-sem-interface\|fotografia\|commit"` (agente-2, 2026-10-01) -> OP-543, OP-571, OP-716, OP-773, OP-798. OP-543 trata de branch de migracao; as outras quatro sao as causas-mae deste portao e nenhuma trata da granularidade do commit, que so passou a existir com T-210.

Roteamento: criada com `--forcar-op true`. O titulo nomeia ferramenta do fluxo e iria para a zeladoria, mas o conserto nao fecha numa rodada de zelador (exige decisao de desenho e quorum de nivel 3), que e o caso que zelador.md secao 2-bis manda nao por na fila.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-801-depois-de-t-210-pasta-de-tarefa-renomeada-por-git-mv-faz-fot.md

---
id: OP-801
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-210 (agente-3, revisor-critico; fixture isolada fechada.js caso 9)
papel_alvo: diretor
criado_em: 2026-10-01
atualizado_em: 2026-10-01
---

# OP-801 — depois de T-210, pasta de tarefa renomeada por git mv faz fotografiaDoCommitDoEvento tomar o commit do mv como o que acrescentou o evento: .js sem interface acrescentado nesse commit entra na referencia (medido em fixture isolada: referencia devolveu medir.js e tardio.js)

## Oportunidade

Quando a pasta de uma tarefa e renomeada no git depois do `resultado_entregue`, `fotografiaDoCommitDoEvento` (research/ferramentas/tarefas.js, instalada por T-210) passa a tomar o commit do `git mv` como "o commit que acrescentou o arquivo do evento", e a referencia vira o estado de `outbox/codigo` nesse commit posterior: `.js` sem interface acrescentado junto com o mv entra na referencia.

Medido em fixture isolada, fora do repositorio (script `fechada.js` do `revisor-critico` de T-210, caso 9, contra o `tarefas.js` vivo de sha256 `6c7eebfd...`): commit 1 com o evento e `medir.js` com interface; commit 2 com `git mv tarefas/T-900 tarefas/T-901` mais `tardio.js` sem interface; `fotografiaDoCommitDoEvento` sobre o evento no caminho novo devolveu `medir.js=74094e22...;tardio.js=a3d9c67a...`. O script e a saida estao reproduzidos no parecer de merito de T-210 em research/revisoes/.

Nao medido: transicao completa por `transitionTask` nesse cenario (so a referencia).

## Por que vale

E a mesma familia de OP-800 (a referencia e de um COMMIT, nao do instante do evento), por outro mecanismo: `git log --diff-filter=A -- <caminho>` limita o diff ao caminho e ve o arquivo renomeado como acrescentado. Hoje o caso nao ocorre no acervo: `git log -M --diff-filter=R --format= --name-status -- research/tarefas | grep -c "eventos/"` -> 0 (2026-10-01). Vale registrar porque o comentario da funcao lista as falhas fechadas e esta nao e fechada; se um dia as pastas de tarefa forem movidas em massa (como `obsidian/` -> `legacy/` foi, OP-170), toda cadeia sem fotografia passa a ter como referencia o estado do commit da mudanca.

## Custo estimado

Pequeno em linhas e pago em quorum de nivel 3 (`tarefas.js` carrega 2 ancoras). Cabe na mesma decisao de OP-800; nenhuma saida e escolhida aqui.

## Critério de morte

Falha se, depois do conserto, na fixture acima (evento commitado, pasta renomeada por `git mv` num commit posterior que tambem acrescenta `.js` sem interface) a referencia ainda contiver o `.js` acrescentado no commit do mv; ou se o teste `OP-773` de research/testes/operacao.test.js deixar de passar.

## Busca de duplicata

`ls research/oportunidades | grep -v ".log.md" | grep -i "renome|git-mv|pasta-da-tarefa|fotografia|commit-do-evento"` (agente-3, 2026-10-01) -> so OP-170, que trata da renomeacao `obsidian/` -> `legacy/` fora do rito, nao deste portao. OP-800 trata da janela evento/commit dentro do MESMO commit; esta trata de commit posterior que o git reporta como o que acrescentou o caminho.

Roteamento: criada com `--forcar-op true`, pelo mesmo motivo escrito em OP-800 (conserto exige decisao de desenho e quorum de nivel 3, nao fecha numa rodada de zelador).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/tarefas/T-210/outbox/resultado.md

---
id: T-210-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-210
ator: agente-2
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# T-210 — resultado: referencia de `outbox/codigo` derivada do blob git do ultimo `resultado_entregue` sem fotografia, instalada em `tarefas.js` vivo (OP-773, OP-798)

**Estado de execucao: `passou`**, no sentido estrito: o teste novo de fixture falha contra o
`tarefas.js` de sha256 `c5e9933e...` e passa contra o vivo de depois; as negativas recusam; a
referencia derivada sem escrever contem os tres sha256 pinados; as suites, a catraca e o preflight
seguem passando. Nao e claim cientifico e nao promove nada. O desenho (opcao (b) de OP-716, fonte =
git) e o que a tarefa nomeou; o julgamento desta instalacao e do `revisor-critico` e do
`revisor-integrador`, e o quorum de nivel 3 nao e deste executor para dispensar.

Datas em UTC. Ambiente: `git --version` -> 2.47.1.windows.2; `node --version` -> v26.7.0.

## 1. O que mudou

Dois arquivos vivos, e so eles. Medido primeiro na arvore de trabalho (`git diff --stat -- research/ferramentas research/testes`, 2026-10-02T00:06Z); durante a execucao o gancho de autocommit de outra sessao levou os dois arquivos para o commit `62f1e105` (`git log --format='%h %cI' -1 -- research/ferramentas/tarefas.js` -> `62f1e105 2026-10-01T21:07:54-03:00`; este executor nao rodou `git add` nem `git commit`), e desde entao o comando que regenera a mesma tabela e `git diff --stat 94784b46 62f1e105 -- research/ferramentas research/testes` (`94784b46` e o pai, por `git log --format=%h -1 62f1e105~1`):

```
 research/ferramentas/tarefas.js  | 55 +++++++++++++++++++++---
 research/testes/operacao.test.js | 91 +++++++++++++++++++++++++++++++++++++++-
 2 files changed, 140 insertions(+), 6 deletions(-)
```

Por `git diff -U0` (cabecalhos de hunk), em `research/ferramentas/tarefas.js`:

- linha 11: `const { execFileSync } = require("node:child_process");` — a dependencia nova;
- linhas 243-244: comentario de `validateDeliveryReady`, que afirmava que `resultado_entregue` anterior a OP-716 continuava sem fotografia;
- linhas 375-416: funcao nova `fotografiaDoCommitDoEvento(evento)` com o comentario que declara a falha fechada;
- linhas 421-423: comentario de `fotografiaDeReferencia`;
- linha 429: `return evento.payload.outbox_codigo_sha256 || fotografiaDoCommitDoEvento(evento);` (era `|| ""`) — a unica mudanca de comportamento;
- linha 1500: `module.exports` ganha `fotografiaDeReferencia` e `fotografiaDoCommitDoEvento`.

Em `research/testes/operacao.test.js`: linha 17 (importa `fotografiaDeReferencia`) e linhas 3129-3217 (teste `OP-773`, que comeca na linha 3146, logo depois do teste de OP-716).

As duas linhas ancoradas ficaram byte-identicas: `grep -n` pelo require de `./catraca-normativa.js` e pela chamada `exigirQuorumNivel3(root, id, ...)` em research/ferramentas/tarefas.js -> linhas 23 e 1431 (eram 22 e 1386), e `node research/ferramentas/catraca-normativa.js conferir` -> `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`, antes e depois.

O diff aplicado esta em `outbox/tabelas/instalacao-diff.txt` (saida de `git diff -- research/ferramentas/tarefas.js research/testes/operacao.test.js` antes do autocommit, 203 linhas por `wc -l`, sha256 `8c0df4acecd60fedea629f69917bea8f7251d88c04eb5c8fc119fb487c0fcbb8`). Regeneravel depois do autocommit: `git diff 94784b46 62f1e105 -- research/ferramentas/tarefas.js research/testes/operacao.test.js | sha256sum` -> o mesmo `8c0df4ac...`. O lado "antes" do commit confere com a secao 2: `git show 8bf71d0d:research/ferramentas/tarefas.js | sha256sum` -> `c5e9933e...` e `git show 8bf71d0d:research/testes/operacao.test.js | sha256sum` -> `20f57889...`.

Consequencia para a fixture, declarada: o commit `62f1e105` nao contem `outbox/resultado.md` desta tarefa (ainda nao existia), e o evento de entrega de T-210 sera acrescentado por outro commit; T-210 nao tem `outbox/codigo`, entao a derivacao nova nao se aplica a ela mesma.

**Historico companheiro.** `ls research/ferramentas/tarefas*.md research/testes/operacao.test*.md` -> nenhum arquivo: os dois alvos nao tem `.log.md`, entao nao houve entrada de historico a registrar neles. O porque do conserto esta nos comentarios do codigo e neste documento.

## 2. sha256 do vivo, antes e depois

`sha256sum research/ferramentas/tarefas.js research/testes/operacao.test.js`:

| arquivo | antes (2026-10-02T00:01:58Z) | depois (2026-10-02T00:05:22Z) |
|---|---|---|
| research/ferramentas/tarefas.js | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | 6c7eebfdced6c5a899d44292558c1a4128cd8dcb1849cd3069cf739d9e0c741f |
| research/testes/operacao.test.js | 20f5788918e062150d0026a3312f25cb29d66685aeab3c2de3a2be1c0a2f30ba | 64616b31a7c89343665ce5f8de621d8c73bf172ffce477cb3c8473fa15988110 |

O "antes" de `tarefas.js` e igual ao medido pelo planejador-g1 na tarefa e ao congelado no bundle (`bundle/arquivos/research/ferramentas/tarefas.js`); nao houve delta de terceiro. Os dois arquivos estao em LF (`grep -c` de retorno de carro -> 0 nos dois).

## 3. Procedimento (1): o teste novo falha contra o vivo de antes

O teste foi instalado ANTES do conserto e rodado contra `tarefas.js` ainda em `c5e9933e...`: `node --test --test-name-pattern "OP-773" research/testes/operacao.test.js`:

```
✖ OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele (538.2664ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 653.887
✖ failing tests:
test at research\testes\operacao.test.js:3146:1
✖ OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele (538.2664ms)
  Error: medir.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
      at taskError (C:\Users\guilh\projects\javascript\primos\research\ferramentas\tarefas.js:152:51)
      at validateDeliveryReady (C:\Users\guilh\projects\javascript\primos\research\ferramentas\tarefas.js:251:15)
      at transitionTask (C:\Users\guilh\projects\javascript\primos\research\ferramentas\tarefas.js:1270:42)
      at entregarDeNovo (C:\Users\guilh\projects\javascript\primos\research\testes\operacao.test.js:3179:50)
      at TestContext.<anonymous> (C:\Users\guilh\projects\javascript\primos\research\testes\operacao.test.js:3182:23)
      at async Test.run (node:internal/test_runner/test:1404:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
    code: 'CODIGO_SEM_INTERFACE'
  }
```

Cai na sonda (linha 3182 do arquivo de teste), com `CODIGO_SEM_INTERFACE` em `medir.js`, vindo de `validateDeliveryReady` (tarefas.js:251 do vivo de antes).

**Como a fixture chega a um `resultado_entregue` sem fotografia sem corromper o encadeamento.** Raiz temporaria com `git init` proprio. A cadeia e toda escrita por `transitionTask`: a primeira entrega e feita com `outbox/codigo` AUSENTE, e o escritor de hoje omite a chave `outbox_codigo_sha256` quando nao ha `.js` (o teste afirma `primeira.event.payload.outbox_codigo_sha256 === undefined` e, adiante, que nenhum evento da cadeia grava fotografia). O `.js` sem interface e escrito depois do evento e antes do `git commit`, de modo que o commit que acrescenta o evento carrega o blob — que e o que as cadeias antigas tem no git. Nenhum evento e forjado nem editado. O que esse proxy nao reproduz esta na secao 7.

## 4. Procedimento (3): passa depois, e as negativas recusam

`node --test --test-name-pattern 'OP-716|OP-571|OP-482|OP-773' research/testes/operacao.test.js`, depois do conserto:

```
✔ OP-482: entrega JS exige interface importavel e main protegido (25.8907ms)
✔ OP-571: reentrega depois de devolvida por defeito de texto pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao que a devolucao gravou (587.6479ms)
✔ OP-716: reentrega que volta por bloqueada pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao do ultimo resultado_entregue (482.5336ms)
✔ OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele (1462.9564ms)
ℹ tests 4
ℹ pass 4
ℹ fail 0
```

Dentro do teste `OP-773`, na ordem, todas com o mesmo `claimToken` e a tarefa em `executando`:

| passo | o que muda no disco | resultado exigido |
|---|---|---|
| sonda (`dryRun`) | `medir.js` byte-identico ao blob do commit do evento | passa; `fotografiaDeReferencia` devolve `medir.js=<sha256 do disco>` |
| negativa 1a | `novo.js` sem interface, fora do git | `CODIGO_SEM_INTERFACE` em `novo.js` |
| negativa 1b | o mesmo `novo.js`, agora num commit POSTERIOR | `CODIGO_SEM_INTERFACE` em `novo.js` |
| negativa 2 | `medir.js` com um byte alterado (`return 1` -> `return 2`) | `CODIGO_SEM_INTERFACE` em `medir.js` |
| negativa 3 | `.git` afastado por `renameSync` (raiz deixa de ser repositorio) | `fotografiaDeReferencia` devolve `""`; `CODIGO_SEM_INTERFACE` em `medir.js` |
| entrega real | `.git` devolvido, `medir.js` intocado | passa; o `.js` sai com o mesmo sha256; o evento novo grava a fotografia de OP-716 |

A negativa 3 usa os mesmos bytes que a sonda aceitou: o que muda entre as duas e so a existencia do repositorio.

## 5. Procedimentos (4) e (5): cadeias vivas, sem escrever

Script `medir-vivas.js` (apendice A), que so chama `readTask`, `listTasks`, `fotografiaDeReferencia` e `sha256` do disco: `node medir-vivas.js .`:

```
## (4) referencia derivada sem escrever
T-066 estado=bloqueada ultimo_resultado_entregue=000015 fotografia_no_evento=nao ms=186
  varredura.js disco=c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719 referencia=c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719 isento=sim interface=nao portao=passa
  referencia_bruta=varredura.js=c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719
T-092 estado=bloqueada ultimo_resultado_entregue=000010 fotografia_no_evento=nao ms=210
  errata_2026-09-10.js disco=804045f703281f3aad84b8ad766dbf821da90a4b48039d22178f86392eb2fb2b referencia=(ausente) isento=nao interface=sim portao=passa
  fracao_por_escala.js disco=c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08 referencia=c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08 isento=sim interface=nao portao=passa
  patch_divergencia_ap.js disco=146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3 referencia=146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3 isento=sim interface=nao portao=passa
  referencia_bruta=fracao_por_escala.js=c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08;patch_divergencia_ap.js=146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3
## (5) censo: tarefas nao terminais com .js em outbox/codigo e ultimo resultado_entregue sem fotografia
  nao_terminais=32 com_js_em_outbox_codigo=12 ultimo_resultado_entregue_sem_fotografia=9
  T-066 estado=bloqueada evento=000015 js_no_disco=1 na_referencia=1 isentos=1
  T-077 estado=bloqueada evento=000060 js_no_disco=1 na_referencia=1 isentos=1
  T-092 estado=bloqueada evento=000010 js_no_disco=3 na_referencia=2 isentos=2
  T-105 estado=bloqueada evento=000014 js_no_disco=1 na_referencia=1 isentos=1
  T-106 estado=bloqueada evento=000007 js_no_disco=1 na_referencia=1 isentos=1
  T-112 estado=bloqueada evento=000028 js_no_disco=4 na_referencia=4 isentos=4
  T-119 estado=montando_contexto evento=000007 js_no_disco=1 na_referencia=1 isentos=1
  T-124 estado=bloqueada evento=000010 js_no_disco=2 na_referencia=2 isentos=2
  T-155 estado=bloqueada evento=000007 js_no_disco=2 na_referencia=2 isentos=2
exit=0
```

Conferencia independente do disco, `sha256sum research/tarefas/T-066/outbox/codigo/*.js research/tarefas/T-092/outbox/codigo/*.js`:

```
c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719 *research/tarefas/T-066/outbox/codigo/varredura.js
804045f703281f3aad84b8ad766dbf821da90a4b48039d22178f86392eb2fb2b *research/tarefas/T-092/outbox/codigo/errata_2026-09-10.js
c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08 *research/tarefas/T-092/outbox/codigo/fracao_por_escala.js
146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3 *research/tarefas/T-092/outbox/codigo/patch_divergencia_ap.js
```

A referencia contem `varredura.js=c5fd49ba...2719` (T-066), `fracao_por_escala.js=c74b8dc3...2d08` e `patch_divergencia_ap.js=146ea243...c4e3` (T-092), iguais ao disco, e NAO contem `errata_2026-09-10.js`. Os commits de origem conferem com a tabela de OP-773: `git log --diff-filter=A --format=%h -- <evento>` -> `75ad5a9b` para T-066/000015 e `38af91f6` para T-092/000010.

O portao real sobre as mesmas pastas, sem transicionar (`validateDeliveryReady` so le): script `portao-vivo.js` (apendice B), `node portao-vivo.js . T-066 T-092 T-077 T-105 T-106 T-112 T-119 T-124 T-155`:

```
T-066 referencia_vazia -> CODIGO_SEM_INTERFACE: varredura.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
T-066 referencia_do_git -> passa
T-092 referencia_vazia -> CODIGO_SEM_INTERFACE: fracao_por_escala.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
T-092 referencia_do_git -> passa
T-077 referencia_vazia -> passa
T-077 referencia_do_git -> passa
T-105 referencia_vazia -> passa
T-105 referencia_do_git -> passa
T-106 referencia_vazia -> passa
T-106 referencia_do_git -> passa
T-112 referencia_vazia -> passa
T-112 referencia_do_git -> passa
T-119 referencia_vazia -> CODIGO_SEM_INTERFACE: varrer-piso-c1.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
T-119 referencia_do_git -> passa
T-124 referencia_vazia -> passa
T-124 referencia_do_git -> passa
T-155 referencia_vazia -> passa
T-155 referencia_do_git -> passa
```

`git status --short research/tarefas/T-066 research/tarefas/T-092` -> vazio, antes e depois: nenhum byte dessas pastas mudou, e nenhuma das duas foi transicionada.

**Censo (5).** 32 tarefas em estado nao terminal; 12 delas com `.js` em `outbox/codigo`; 9 com ultimo `resultado_entregue` sem fotografia (lista acima). Em todas as 9 o git devolveu referencia e todo `.js` da referencia e byte-identico ao disco (`isentos` = `na_referencia`). Pelo portao real, 3 das 9 eram barradas com referencia vazia e passam com a do git: T-066, T-092 e **T-119** (`varrer-piso-c1.js`) — um terceiro caso, que OP-773 declarava nao medido. As outras 6 ja passavam, porque os `.js` delas tem interface.

## 6. Procedimento (6): suites, catraca e preflight, antes e depois

| comando | antes | depois |
|---|---|---|
| `node --test --test-name-pattern` com OP-716, OP-571 e OP-482, em research/testes/operacao.test.js | tests 3, pass 3, fail 0 | os mesmos 3 mais OP-773: tests 4, pass 4, fail 0 |
| `npm test` | tests 380, pass 372, fail 0, skipped 8, exit 0 | tests 381, pass 373, fail 0, skipped 8, exit 0 |
| `node research/ferramentas/catraca-normativa.js conferir` | PASSOU: 28 ancoras, exit 0 | PASSOU: 28 ancoras, exit 0 |
| `npm run research:preflight` | PASSOU: 6858 documentos, exit 0 | PASSOU: 6858 documentos, exit 0 |

O teste a mais em `npm test` e o `OP-773`. Rodape das duas corridas de `npm test`:

```
antes:
ℹ tests 380
ℹ pass 372
ℹ fail 0
ℹ cancelled 0
ℹ skipped 8
exit=0
depois:
ℹ tests 381
ℹ pass 373
ℹ fail 0
ℹ cancelled 0
ℹ skipped 8
exit=0
```

O preflight "depois" desta tabela e anterior a escrita deste documento; o preflight final da rodada esta no motivo da transicao de entrega.

## 7. Custo declarado, limites e o que NAO foi medido

**Dependencia nova de git.** `tarefas.js` nao chamava subprocesso (`grep -n` por child_process, execFileSync e spawnSync em research/ferramentas/tarefas.js -> vazio antes; linhas 11 e 400 depois). Agora chama `git log`, `git ls-tree` e `git cat-file` (so leitura), por `execFileSync` com argumentos separados (sem shell), `cwd` na pasta da tarefa, tempo maximo de 30 s. So chama quando as tres condicoes valem: nao ha devolucao pendente com fotografia, o ULTIMO `resultado_entregue` nao gravou fotografia, e ha `.js` no nivel raso de `outbox/codigo` no disco. Tempo medido nas duas cadeias vivas: 186 ms e 210 ms (campo `ms` da secao 5, uma corrida, sem repeticao — numero informativo, nao benchmark).

**Falha fechada.** Qualquer erro devolve `""` e o portao roda cheio, como antes: git ausente, raiz fora de repositorio (negativa 3), evento nao rastreado, zero ou mais de um commit acrescentando o arquivo do evento, commit sem `outbox/codigo`, estouro de tempo. Medido so o caso da negativa 3; os outros sao leitura do `try/catch` e do teste `commits.length !== 1`, nao execucao.

**`core.autocrlf`.** A referencia e o sha256 do BLOB (`git cat-file blob`), sem filtro de checkout. Se o checkout converter fim de linha, o disco em CRLF nao bate com o blob em LF e o arquivo nao e isento — erra para o lado fechado, nunca para o aberto. Neste repositorio `git config core.autocrlf` -> true, mas `git check-attr text eol -- research/tarefas/T-066/outbox/codigo/varredura.js` -> `text: auto`, `eol: lf`, e a contagem de retorno de carro nos quatro `.js` de T-066 e T-092 (`grep -c`) -> 0; nas 9 tarefas do censo todo blob da referencia bate com o disco. Nao foi construido caso com CRLF no disco.

**O commit nao e o instante do evento (OP-800).** A referencia e o estado de `outbox/codigo` no commit que acrescentou o evento. `.js` escrito depois do evento e antes do commit entra na referencia; a propria fixture do teste faz isso de proposito, e a sonda passa. Neste repositorio o commit e feito ao fim do turno, entao a janela existe. A condicao que aciona a derivacao tambem vale para entrega posterior a OP-716 feita com `outbox/codigo` vazio, porque o evento nao distingue os dois casos. Registrado em OP-800, sem decisao; e consequencia do desenho nomeado pela tarefa, e a tarefa proibe trocar a fonte.

**Reescrita de historico.** Se o commit que acrescentou o evento deixar de existir (squash, rebase, clone raso), a referencia muda ou fica vazia. Nao medido.

**Nao medido:** nenhuma transicao real de T-066 ou T-092 (a tarefa proibe); o que se mediu e a referencia e o portao `validateDeliveryReady` sobre as pastas vivas, e a transicao completa so na fixture. Nao foi conferido, para as 9 tarefas do censo, se cada `.js` do commit ja existia no instante do evento. Nao foi medido o comportamento sob `GIT_DIR`/`GIT_WORK_TREE` definidos no ambiente.

**Fora do escopo, por ordem da tarefa:** OP-577, OP-698, OP-731; a regra de OP-571 e a de OP-716 nao mudaram (os dois testes seguem passando); as duas regex do portao estao intactas (nao aparecem no diff).

## 8. Quorum de nivel 3

`node research/ferramentas/catraca-normativa.js quorum --id T-210`, com a tarefa em `executando`, antes da entrega:

```
T-210: rotulos=1 [agente-2] (TODAS as transicoes; nao e o quorum)
T-210: linhagens com papel=1 [agente-2]
T-210:   executor: agente-2
T-210:   critico: AUSENTE
T-210:   integrador: AUSENTE
T-210: quorum nivel 3 = 3 linhagens independentes com papel -> NAO ATINGIDO
```

Faltam duas linhagens independentes (critico e integrador), que nao podem ser `agente-2` nem subator de `agente-2`.

## 9. O que fica para depois desta tarefa

T-066 e T-092 nao foram tocadas. Quando T-210 concluir e OP-773/OP-798 forem encerradas, quem as executa reentrega sem reescrever `varredura.js`, `fracao_por_escala.js` e `patch_divergencia_ap.js`. T-119 aparece no censo como terceiro caso.

A estrutura abstrata deste resultado se aplica a outra frente? **Nao.** E conserto de ferramenta do fluxo; nao ha hipotese cientifica nem transferencia.

## Apendice A — medir-vivas.js

```js
// Medicao (4) e censo (5) de T-210. So leitura: readTask, fotografiaDeReferencia, sha256 do disco.
// Uso: node medir-vivas.js <raiz do projeto>
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const raiz = path.resolve(process.argv[2] || ".");
const { TERMINAL, fotografiaDeReferencia, listTasks, readTask } = require(path.join(raiz, "research", "ferramentas", "tarefas.js"));
const root = path.join(raiz, "research", "tarefas");
const sha = (f) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const ultimoEntregue = (eventos) => [...eventos].reverse().find((e) => e.type === "tarefa.transicao" && e.payload.estado_destino === "resultado_entregue");

console.log("## (4) referencia derivada sem escrever");
for (const id of ["T-066", "T-092"]) {
  const tarefa = readTask(root, id), ult = ultimoEntregue(tarefa.events);
  const t0 = Date.now(), ref = fotografiaDeReferencia(tarefa.events, null), ms = Date.now() - t0;
  console.log(`${id} estado=${tarefa.state.status} ultimo_resultado_entregue=${String(ult.seq).padStart(6, "0")} fotografia_no_evento=${ult.payload.outbox_codigo_sha256 ? "sim" : "nao"} ms=${ms}`);
  const pares = new Map(ref.split(";").filter(Boolean).map((p) => [decodeURIComponent(p.slice(0, p.lastIndexOf("="))), p.slice(p.lastIndexOf("=") + 1)]));
  const dir = path.join(root, id, "outbox", "codigo");
  for (const nome of fs.readdirSync(dir).filter((n) => n.endsWith(".js")).sort()) {
    const disco = sha(path.join(dir, nome)), fonte = fs.readFileSync(path.join(dir, nome), "utf8");
    const interfaceOk = /\bmodule\.exports\s*=|\bexports\.[A-Za-z_$][\w$]*\s*=/.test(fonte) && /\brequire\.main\s*===\s*module\b/.test(fonte);
    console.log(`  ${nome} disco=${disco} referencia=${pares.get(nome) || "(ausente)"} isento=${pares.get(nome) === disco ? "sim" : "nao"} interface=${interfaceOk ? "sim" : "nao"} portao=${pares.get(nome) === disco || interfaceOk ? "passa" : "RECUSA"}`);
  }
  for (const nome of pares.keys()) if (!fs.existsSync(path.join(dir, nome))) console.log(`  ${nome} so na referencia (ausente do disco)`);
  console.log(`  referencia_bruta=${ref}`);
}

console.log("## (5) censo: tarefas nao terminais com .js em outbox/codigo e ultimo resultado_entregue sem fotografia");
let vivas = 0, comJs = 0;
const achadas = [];
for (const item of listTasks(root)) {
  const id = item.id || item.metadata?.tarefa_id;
  let tarefa;
  try { tarefa = readTask(root, id); } catch (e) { console.log(`  ${id}: ilegivel (${e.code || e.message})`); continue; }
  if (TERMINAL.has(tarefa.state.status)) continue;
  vivas += 1;
  const dir = path.join(root, id, "outbox", "codigo");
  const js = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => n.endsWith(".js")).sort() : [];
  if (!js.length) continue;
  comJs += 1;
  const ult = ultimoEntregue(tarefa.events);
  if (!ult || ult.payload.outbox_codigo_sha256) continue;
  const ref = fotografiaDeReferencia(tarefa.events, null);
  const pares = new Map(ref.split(";").filter(Boolean).map((p) => [decodeURIComponent(p.slice(0, p.lastIndexOf("="))), p.slice(p.lastIndexOf("=") + 1)]));
  achadas.push(`${id} estado=${tarefa.state.status} evento=${String(ult.seq).padStart(6, "0")} js_no_disco=${js.length} na_referencia=${pares.size} isentos=${js.filter((n) => pares.get(n) === sha(path.join(dir, n))).length}`);
}
console.log(`  nao_terminais=${vivas} com_js_em_outbox_codigo=${comJs} ultimo_resultado_entregue_sem_fotografia=${achadas.length}`);
for (const linha of achadas) console.log(`  ${linha}`);
```

## Apendice B — portao-vivo.js

```js
// O portao REAL (validateDeliveryReady, que so le) sobre as cadeias vivas, com a referencia vazia
// (o que o vivo de antes passava) e com a referencia derivada do git. Nao escreve nem transiciona.
// Uso: node portao-vivo.js <raiz do projeto>
const path = require("path");
const raiz = path.resolve(process.argv[2] || ".");
const { fotografiaDeReferencia, readTask, validateDeliveryReady } = require(path.join(raiz, "research", "ferramentas", "tarefas.js"));
const root = path.join(raiz, "research", "tarefas");
const roda = (dir, id, codigoAnterior) => { try { validateDeliveryReady(dir, id, { codigoAnterior }); return "passa"; } catch (e) { return `${e.code}: ${e.message}`; } };
for (const id of process.argv.slice(3)) {
  const dir = path.join(root, id), eventos = readTask(root, id).events;
  console.log(`${id} referencia_vazia -> ${roda(dir, id, "")}`);
  console.log(`${id} referencia_do_git -> ${roda(dir, id, fotografiaDeReferencia(eventos, null))}`);
}
```

## research/oportunidades/OP-325-res-t-085-secao-5-2-identifica-664579-como-pi-10-6-e-o-valor.md

---
id: OP-325
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-088 (proposta 1 do executor agente-3, confirmada por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-085/outbox/resultado.md@015153ab50b4
  - research/tarefas/T-088/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md@3bcd27e773f6
atualizado_em: 2026-08-31
---

# OP-325 — RES-T-085 secao 5.2 identifica 664579 como pi(10^6) e o valor e pi(10^7), o que dissolve a divergencia de escala que OP-310 registra

## Oportunidade

RES-T-085 secao 5.2 (`research/tarefas/T-085/outbox/resultado.md:193`) afirma que
`664579` e pi(10^6); o valor tabelado de pi(10^6) e 78498, e 664579 e pi(10^7).

## Por que vale

O proprio RES-T-085 se contradiz: a linha 54 do mesmo documento escreve
"pi(10^6) = 78498", e a linha 193 chama 664579 de pi(10^6). Nenhuma das duas foi
comparada com a outra.

Com o valor certo, as duas escalas que RES-T-085 secao 5.2 declara **incompativeis**
para `m2_ec_detrended.cpp` deixam de ser duas: "10M primos" e o teto
`MAX_P = 10^7` (`m2_ec_detrended.cpp:98`) e "664K primos" e pi desse mesmo teto.
`resultados_m2_ec_2026-05-14.md:10` ja traz as duas na mesma celula
(`theta_EC(detrended, 664K) | 0.96 | 0.78 | Run anterior (10M)`) — uma execucao
descrita por teto e por contagem, nao duas execucoes.

O que se perde ao nao corrigir: **OP-310** (aberta, `papel_alvo: agente-cientifico`)
fica na fila como divergencia de corpus quando a medicao ja a resolve, e o proximo
executor gasta rodada procurando um run ate 10^6 que o teste errado de RES-T-085
secao 5.2 previu e que nenhum fonte do bundle tem.

## Custo estimado

Baixo — uma rodada de leitura. Cara so se a correcao de RES-T-085 exigir reabrir o
veredito daquela tarefa, e nao apenas anotar a errata.

## Criterio de morte

Morre se pi(10^6) = 664579 — isto e, se um crivo independente devolver 664579 como a
contagem de primos ate 10^6. Morre tambem se `m2_ec_detrended.cpp` tiver `MAX_P`
diferente de 10^7, porque entao "10M" e "664K" nao sao teto e contagem da mesma
corrida e a divergencia de OP-310 permanece.

## Busca de duplicata

Buscado `664579` no corpus: aparece em RES-T-085:193 (o erro) e na tabela de
`resultados_m2_ec_2026-05-14.md:10`. OP-310 registra a divergencia de escala que este
achado dissolve, mas nao aponta o valor errado — sao complementares, nao duplicatas.
Nenhuma OP existente nomeia a contradicao interna de RES-T-085 (linha 54 contra 193).

## Decisao

**Encerrada em 2026-08-31 junto com `OP-310` e `OP-309`.** `RES-T-085` §5.2 não identifica
mais `664579` com `π(10⁶)`: agora publica os valores crivados por `T-088`, distingue teto de
contagem e declara que `10M`/`664K` descrevem a mesma execução. Isso corrige o erro local e
dissolve a divergência que mantinha `OP-310` aberta.

A regressão focada do lote passou e recusa a antiga igualdade no ponto corrigido. Digests:
`RES-T-085` `09c807e598df` e `RES-T-088` `0502cef31891`.

## research/oportunidades/OP-310-o-corpus-legado-da-duas-escalas-incompativeis-para-m2-ec-det.md

---
id: OP-310
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-085 (proposta 2, confirmada por agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-310 — o corpus legado da duas escalas incompativeis para m2_ec_detrended.cpp: LOG_PESQUISA.md:34 diz 10M primos e resultados_m2_ec_2026-05-14.md:54 diz 664K primos, fator ~15, e e a unica atribuicao de numero que :67 recebe

## Oportunidade

As duas unicas fontes que dao numero a `m2_ec_detrended.cpp` discordam da escala:
`LOG_PESQUISA.md:34` diz "10M primos" com `theta_EC ~ 0.96`, e
`resultados_m2_ec_2026-05-14.md:54` diz "26s, 664K primos" — fator ~15 entre as duas. `:67` de
`resultados_m2_ec_2026-05-16.md` e o unico dos quatro itens da lista de `## Arquivos Tecnicos`
cujo numero nao existe dentro do proprio documento base, entao a atribuicao dele depende de
qual das duas fontes externas se acredita.

## Por que vale

Fecha a unica atribuicao de numero que a leitura de corpus concede a `:67`. Ao nao fazer, `:67`
fica com proveniencia que muda conforme o documento consultado, e qualquer tarefa que dependa
da escala de `m2_ec_detrended.cpp` herda a ambiguidade.

## Custo estimado

Baixo. Tres arquivos ja congelados no bundle de `T-085`, mais o fonte. Nao exige execucao dos
binarios.

## Critério de morte

Morre se as duas linhas descreverem runs declaradamente diferentes (data, tempo de run ou teto
de `p` distintos e nomeados), porque duas escalas de dois runs nao sao divergencia. Morre
tambem se qualquer uma das duas linhas deixar de citar `m2_ec_detrended.cpp`. Morre ainda se
`theta_EC ~ 0.96` aparecer associado a `664K` em alguma linha do corpus, o que faria as duas
fontes concordarem na quantidade e discordarem so na escala declarada.

## Busca de duplicata

Buscado em `research/oportunidades/` por `664K`, `664579`, `LOG_PESQUISA` e
`m2_ec_detrended`. **`OP-293` cita as mesmas tres linhas** (`05-14:10`, `05-14:54`,
`LOG_PESQUISA:34`), mas mede outra coisa: la o objeto e o escopo do criterio de morte de
`T-084` — a clausula de `664579` nao pode disparar no documento que ela nomeia. Aqui o objeto e
a **discordancia entre as duas fontes**, que sobrevive a `OP-293` inteira. `OP-288` e sobre o
codominio de `compute_ap` dentro do fonte.

Datum medido por `agente-3` ao conferir esta proposta, e que a tarefa derivada nao deve
herdar sem reconferir: o fonte congelado `m2_ec_detrended.cpp` declara `escala 10M` em `L1` e
`const int MAX_P = 10000000` em `L98`. Isso e compativel com "10M" ser o teto do programa e
"664K primos" ser `pi(10^6)`, de um run anterior — **compativel, nao medido**: nenhum dos dois
binarios foi executado.

## Decisão

**Encerrada em 2026-08-31 como absorvida por `OP-325`, no mesmo lote de `OP-309`.** O crivo
publicado por `T-088` confirma `π(10⁶)=78498`, `π(10⁷)=664579` e o fonte fixa
`MAX_P=10⁷`. Portanto `10M` e `664K` são teto e contagem da mesma execução, não duas escalas
nem dois runs. `RES-T-085` §5.2 passou a declarar essa distinção e a origem regenerável.

A regressão focada do lote passou. Digests: `RES-T-085` `09c807e598df` e `RES-T-088`
`0502cef31891`.

## research/oportunidades/OP-152-compute-ap-fast-de-m2-ec-psie-cpp-usa-0-como-sentinela-de-3-.md

---
id: OP-152
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: RC-T-056
papel_alvo: agente-cientifico
criado_em: 2026-08-18
atualizado_em: 2026-08-31
---

# OP-152 — compute_ap_fast de m2_ec_psiE.cpp usa 0 como sentinela de 3 caminhos de falha num codominio onde a_p=0 e o valor legitimo dos primos inertes, e nenhum contador de falha aparece na saida

## Oportunidade

`compute_ap_fast` sinaliza falha devolvendo `0`, e `0` e tambem o `a_p` correto dos primos
inertes — entao uma falha de calculo entra nas somas `psiE`, `S1` e `S_sqrt` como se fosse
medicao, e nenhuma saida do programa permite distinguir as duas coisas.

## Por que vale

Medido em `RC-T-056` por leitura de `research/tarefas/T-056/bundle/arquivos/obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp`.
O cabecalho do arquivo (linha 11) declara o codominio: «Primos inertes (p≡2 mod 3): a_p = 0.»
Rodando `grep -n "return 0"` no corpo de `compute_ap_fast` (linhas 102-131) aparecem quatro
saidas com o mesmo valor:

| linha | natureza |
|---|---|
| 103 — guarda de `p<5`, `p%3==2`, discriminante nulo | legitima: inerte, `a_p = 0` de verdade |
| 105 — `!cornacchia(...) && !eisenstein_bf(...)` | falha: nenhuma representacao `4p = L²+27M²` encontrada |
| 124 — `if (P.inf)` | falha: nenhum ponto da curva achado com `x < 200` |
| 130 — fim do laco dos seis candidatos | falha: nenhum `c[i]` anulou `N·P` |

As tres falhas caem em `psiE += ap*logp; S1 += ap; S_sqrt += ap/sqrt(p); total++`
(linhas 176-180 e 201-206) pelo mesmo caminho do zero legitimo. Para um primo split
(`p ≡ 1 mod 3`), onde `a_p ≠ 0` pela CM de `y²=x³+7`, isso e um valor errado somado em
silencio.

O que se perde ao nao consertar: `grep -n` por `fail`, `erro`, `warn` e `miss` no arquivo nao
retorna nada, e a saida imprime `%lld primos (%lld split)` sem nunca comparar a contagem de
`a_p` nao-nulos contra `split`. Logo **uma corrida degradada e indistinguivel de uma corrida
limpa a partir do artefato publicado**, e qualquer `θ` derivado de `psiE` herda o vies para
baixo sem sinal. Nao ha aqui afirmacao de que isso ocorreu: a `RC-T-056` mediu que a `10^8` os
argumentos de `sqrt` sao `≤ 4·10^8`, exatos em `double`, entao as tres falhas provavelmente
nao disparam nesta escala. O passivo e que **ninguem consegue verificar isso pelo output**, e
a escala seguinte pretendida pelo proprio documento base e `10^10`.

## Custo estimado

Baixo. Duas linhas: um contador incrementado em cada um dos tres `return 0` de falha, e uma
linha de saida com esse contador ao lado de `%lld primos (%lld split)`. Alternativa igualmente
barata: comparar, ao final, a contagem de `a_p` nao-nulos contra `split` e imprimir a
diferenca, que deve ser zero.

## Custo de nao fazer

Toda soma publicada a partir deste programa carrega um modo de falha silencioso nao medido.

## Critério de morte

Instrumentar o contador e rodar a `10^6` e a `10^7`. Morre se o contador der **zero** nas duas
escalas **e** um argumento de faixa mostrar que ele permanece zero ate `10^8` — nesse caso o
sentinela e ambiguo no tipo mas nunca exercitado, e o defeito e de forma, nao de numero.
Morre tambem se a contagem de `a_p` nao-nulos ja igualar `split` exatamente nas duas escalas,
o que fecha a mesma pergunta sem tocar no codigo.

## Busca de duplicata

Buscado por `sentinela`, `a_p`, `psiE`, `silenc` e `falha` nos titulos das 151 oportunidades
existentes; nenhuma trata do codominio de retorno de `compute_ap_fast`. `OP-118` e o vizinho
conceitual — nulo que entra na contagem de controles sem poder medido — mas mede modelo nulo
estatistico, e este achado e sobre sentinela de erro em codigo, superficie distinta.

## Decisão

**Encerrada em 2026-08-31.** Restaurado fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp (arquivo so existia congelado em bundles antigos; copia verificada por sha256 identico a T-045/T-056/T-061/T-084/etc) e aplicado o conserto: contador g_ap_fail_count incrementado nos 3 return-0 de falha (nao no do primo inerte), impresso como linha SENTINELA na saida. Compilado e rodado: em 1e6/1e7/1e8 a falha NAO e zero -- 8,4% dos primos em todas as tres escalas (6589/78496, 56108/664577, 486644/5761453), contradizendo a suposicao do texto original de que provavelmente nao disparava a 1e8. Resultado negativo medido, registrado no proprio codigo e aqui.

## research/oportunidades/OP-288-compute-ap-de-m2-ec-detrended-cpp-79-89-devolve-0-em-5-camin.md

---
id: OP-288
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-061
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-288 — compute_ap de m2_ec_detrended.cpp:79-89 devolve 0 em 5 caminhos de falha num codominio onde a_p=0 e o valor legitimo do primo inerte, sem contador de falha na saida, e ns/ni de L107-L110 contam split/inerte pelo primo e nao pelo sucesso

## Oportunidade

`compute_ap` de `m2_ec_detrended.cpp:79-89` devolve `0` em cinco caminhos de falha — `p==2||p==3` (L80), `(27*D*D)%p==0` (L80), `!eisenstein(p,s,t)` (L81), `find_point` sem ponto em `x<1000` (L85) e `nr<1` (L88) — dentro de um codominio em que `a_p=0` e tambem o valor CERTO do primo inerte (`p%3==2`, L80), e nenhum contador de falha aparece na saida.

## Por que vale

`L107-L110` contam `ns` (split) e `ni` (inerte) por `primes[i]%3==1`, isto e pelo primo e nao pelo sucesso de `compute_ap`: um primo split cuja decomposicao falhou entra em `S2` como `a_p=0` e segue contado como split. `mu_total` (L131) divide por `primes.size()` e `count_nonzero` (L124, L129) conta `ap!=0`, de modo que a falha silenciosa desloca o drift subtraido em `S2d` (L141-L143). Sem contador, ninguem sabe se o deslocamento e 0 ou material. Nao fazer mantem um numero publicado cuja barra de erro nao existe.

Medido por `OP-152` em `compute_ap_fast` de `m2_ec_psiE.cpp`; `T-061` mediu a mesma anatomia inteira no arquivo vizinho. Admitida por `agente-2` no parecer `RC-T-061`, a partir de `outbox/propostas.md` de `T-061`.

## Custo estimado

Baixo para instrumentar (um contador por caminho de falha, mais uma linha de saida); medio para rodar, porque exige recompilar e reexecutar `m2_ec_detrended.cpp` a `MAX_P = 10^7` (`L98`). O que a encarece e a reexecucao, nao a mudanca.

## Critério de morte

Instrumentar os cinco caminhos com contador separado, recompilar e rodar a `MAX_P=10^7`; morre se a soma dos cinco contadores for `0` (nenhuma falha silenciosa existe na escala congelada), ou se o deslocamento induzido em `mu_total` for menor que a precisao com que `mu_total` e impresso (`%.6f`, L133). Morre tambem se `m2_ec_detrended.cpp` nao existir mais no repositorio.

## Busca de duplicata

Buscado em `research/oportunidades/` pelo arquivo e pelas linhas citadas. `OP-152` cobre a MESMA anatomia em `m2_ec_psiE.cpp` (`compute_ap_fast`), e nao neste arquivo; este e o segundo sitio, com o agravante proprio de `ns`/`ni` em `L107-L110`, que `OP-152` nao mede. Nao e duplicata: mesmo defeito, outro arquivo, e um efeito a mais.

## Decisão

**Aceita em 2026-08-31, bloqueada por alvo em `fontes-legadas/`.** Conferi que o defeito
continua exatamente como medido:
`fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp:79-89`
segue com os cinco caminhos de falha (`p==2||p==3`, `p%3==2`, `(27·D²)%p==0`,
`!eisenstein`, `find_point` sem ponto, `nr<1`) devolvendo `0` — o mesmo valor legítimo do
primo inerte —, sem contador de falha, e `L107-L110` seguem contando `ns`/`ni` pelo primo e
não pelo sucesso de `compute_ap`. `fontes-legadas/` é o santuário com hashes registrados e
entidades certificadas, dono-exclusivo (`PAPEIS.md` §7, `DESPERTAR.md`): "escrever em
`fontes-legadas/` ... código resolve leitura por `lib/legado.js`". O conserto pedido —
instrumentar os cinco caminhos, recompilar e rodar a `MAX_P=10^7` — exige editar
`m2_ec_detrended.cpp` no lugar, não uma cópia solta: uma cópia instrumentada em scratchpad
mediria um programa diferente do que está publicado, sem valor probatório sobre o artefato
real. Não fiz essa cópia por não substituir a medição que a oportunidade pede.

## research/oportunidades/OP-329-m2-ec-fast-cpp-159-declara-corn-ok-e-corn-fail-e-nunca-os-in.md

---
id: OP-329
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: RC-T-091 (parecer de merito de T-091), medido por grep no fonte congelado do bundle
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-091/bundle/prova-contexto.md@4018baef3254
atualizado_em: 2026-08-31
---

# OP-329 — m2_ec_fast.cpp:159 declara corn_ok e corn_fail e nunca os incrementa nem os imprime: o contador de falha cuja ausencia OP-288 registrou foi comecado e abandonado

## Oportunidade

`m2_ec_fast.cpp:159` declara `int corn_ok=0, corn_fail=0;` e essas duas variáveis **não
aparecem em nenhum outro lugar do arquivo** — nunca são incrementadas, nunca são lidas, nunca
são impressas.

Falseável: se `grep -n "corn_ok\|corn_fail"` sobre `m2_ec_fast.cpp` devolver qualquer linha além
de `159`, esta oportunidade está errada.

Medido no fonte congelado em
`research/tarefas/T-091/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`:

```
159:    int corn_ok=0, corn_fail=0;
```

e nada mais. Para contraste, `split_primes`, declarado na **linha anterior** (`L158`), aparece
quatro vezes: `158`, `167`, `198` e `214` (impresso).

## Por que vale

`OP-288` registrou que `compute_ap` devolve `0` em cinco caminhos de falha num codomínio onde
`a_p = 0` é o valor legítimo do primo inerte, **sem contador de falha na saída**. `RES-T-091`
§6.1 mede o outro lado disso e conclui: *"os dois imprimem `mu` e nenhum imprime contador de
falha"* — afirmação que conferi e é verdadeira (`m2_ec_fast.cpp:219` e
`m2_ec_detrended.cpp:134` imprimem `mu`; nenhum imprime contagem de falha).

O ganho é que isto **muda a leitura do defeito**. A ausência do contador não é lacuna de quem
nunca pensou nela: `L159` é a evidência de que o autor começou a instrumentar exatamente esse
caminho — `corn_fail` só pode significar *"quantas vezes `cornacchia` falhou"* — e parou antes de
ligar o fio. Um defeito abandonado no meio é mais barato de consertar do que um nunca pensado, e
localiza onde o conserto entra: o ponto de chamada de
`cornacchia`/`eisenstein_bf` em `compute_ap_fast`.

O que se perde ao não registrar: `RES-T-091` mede que `m2_ec_fast.cpp` publica
`mu = 0,12853071` contra um verdadeiro de `0,00241339` — erro de drift de 35,33 `sqrt(pi(X))` —
e que **nada na saída acusa isso**. Enquanto `L159` ficar como está, qualquer releitura do fonte
vai reencontrar as duas variáveis e ter de remedir se elas fazem alguma coisa. O compilador não
avisa porque `-O2` as elimina como código morto.

Note-se que `corn_fail`, mesmo se tivesse sido ligado, **não** pegaria o defeito que `T-091`
mediu: as 6.589 divergências saem da regra de pulo de `L122`, não de falha de `cornacchia` —
`decomp-falhou` é `0` nos dois motores em toda a faixa (`RES-T-091` §6.2d). O contador abandonado
mediria o caminho errado, o que é informação e não conforto.

## Custo estimado

Baixo — leitura, não execução. Confirmar o `grep` (segundos) e decidir entre remover as duas
declarações mortas ou ligá-las. Ligar corretamente é mais caro do que parece, porque o contador
útil não é o de `cornacchia` e sim o de `nenhum-candidato`, e essa decisão é de quem for
consertar `m2_ec_fast.cpp`, não desta oportunidade.

Não há custo de reexecução: `T-091` já produziu todos os números que dimensionam o efeito.

## Critério de morte

Morre se `grep -n "corn_ok\|corn_fail" m2_ec_fast.cpp` devolver qualquer ocorrência fora da
linha `159` — nesse caso as variáveis são usadas e o achado é falso.

Morre também se o fonte em `legacy/` divergir do congelado no bundle de `T-091`
(sha256 `4a367ad3…` declarado em `prova-contexto.md`), e nesse caso o resultado é que a medição
descreve uma versão que não é mais a corrente.

## Busca de duplicata

- `grep -l "corn_ok\|corn_fail" research/oportunidades/*.md` → **2 arquivos, e os dois são este
  OP-329** (o documento e o seu `.log.md`). Nenhuma oportunidade anterior nomeia as duas
  variáveis;
- `grep -il "m2_ec_fast" research/oportunidades/*.md` → **15 documentos** (fora os `.log.md`),
  contando este. Li os 14 anteriores pelo título. Treze deles são sobre `theta_EC`, `C-013`,
  `C-012`, grades de busca e documentos de resultado — citam o fonte como origem de número
  publicado, não como código com defeito. O décimo quarto é `OP-293`, sobre o critério de morte
  de `T-084`, também não sobre este fonte;
- `OP-288` e `OP-152` **não aparecem nessa lista** — são sobre `m2_ec_detrended.cpp`, o arquivo
  vizinho. Medem o **codomínio ambíguo** do retorno `0` e a ausência de contador na saída.
  Relacionadas por tema, não duplicatas: esta aqui mede uma **declaração morta em outro fonte**,
  e é evidência de que a ausência que `OP-288` registrou tem um começo abandonado;
- as duas oportunidades propostas por `T-091` e encaminhadas neste mesmo despertar (regra de pulo
  de `L122`; decisão de `a_p` contra um único ponto) medem **lógica que executa**. Esta mede
  código que **não** executa. Disjuntas.

Não é duplicata.

> Correção de rastro: a primeira redação desta seção dizia *"10 arquivos"* e *"nenhum
> resultado"*. Os dois números vieram de `grep` truncado por `head` e estavam errados; os
> corretos são 15 e 2, e estão acima. Registro em vez de silenciar, por `DESPERTAR.md` §7.

## Decisão

Aceita em 2026-08-31, bloqueada por razão real. Conferi de novo: `grep -n "corn_ok\|corn_fail"`
em `m2_ec_fast.cpp` continua devolvendo só a linha `159`, em `fontes-legadas/brain/codigo/…` e
no bundle congelado de `T-091` — o defeito segue de pé e a leitura do achado está correta.

O conserto que o próprio achado descreve (remover as duas declarações mortas, ou ligá-las ao
caminho de falha de `cornacchia`) exige editar `m2_ec_fast.cpp`, e as únicas cópias existentes
do arquivo são: (1) `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`
— escrita reservada ao dono por `PAPEIS.md` §7 ("escrita em `legacy/`"); e (2) as cópias
congeladas dentro de `research/tarefas/*/bundle/arquivos/legacy/…` — imutáveis por construção
(`research/governanca/protocolos/historico-de-arquivo.md` §1, `bundle/` é isento e não se
reescreve). Não existe hoje uma terceira cópia editável em `research/` fora de bundle. O
achado é correto e o conserto de código é real, mas nenhuma superfície que este papel pode
escrever contém o arquivo a corrigir.

## research/oportunidades/OP-309-resultados-m2-ec-2026-05-16-md-atribui-o-detrend-linear-a-do.md

---
id: OP-309
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-085 (proposta 1, confirmada por agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-309 — resultados_m2_ec_2026-05-16.md atribui o detrend linear a dois arquivos (:40 e :47 a m2_ec_fast.cpp, :67 a m2_ec_detrended.cpp) e so a atribuicao a m2_ec_fast carrega numero (50.8M, theta=0.894)

## Oportunidade

`resultados_m2_ec_2026-05-16.md` (`sha256 26ed0e49`) atribui o papel "detrend linear" a
dois programas diferentes: `:40` escreve "O detrending linear (m2_ec_fast.cpp) subtraiu
mu*pi(X)" e a coluna "Detrend usado" de `:47` diz "Linear (mu*pi)" na linha de `m2_ec_fast`,
enquanto `:67` descreve `m2_ec_detrended.cpp` como "versao com detrend linear". Das tres
atribuicoes, so as duas de `m2_ec_fast.cpp` carregam numero (50.8M primos, theta=0.894).

## Por que vale

Quem for reproduzir o `0.894` hoje tem dois candidatos e nenhuma regra escrita para escolher
entre eles. Ao nao fazer, o proximo leitor repete o cruzamento que `T-084` e `T-085` ja
fizeram — o custo exato que `OP-027` mediu.

## Custo estimado

Baixo. Os dois fontes ja estao congelados em `research/tarefas/T-085/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/`;
a decisao e de leitura, nao de execucao.

## Critério de morte

Morre se apenas um dos dois fontes contiver subtracao de drift, o que faz da divergencia um
erro de nome e nao uma duplicacao de papel. Morre tambem se o documento passar a nomear, em
alguma linha, qual dos dois produziu o `0.894`. Morre ainda se qualquer um dos dois arquivos
deixar de existir no corpus congelado.

## Busca de duplicata

Buscado em `research/oportunidades/` por `detrend`, `m2_ec_detrended` e `m2_ec_fast`.
`OP-288` cita `m2_ec_detrended.cpp:79-89` (codominio de `compute_ap`) — outro defeito, dentro
do fonte e nao no documento. `OP-151` mede a ausencia de congelamento dos quatro arquivos, nao
a atribuicao do papel. `T-088`, criada no mesmo ato de confirmacao desta proposta, decide qual
dos dois de fato detrenda por leitura dos fontes; **esta oportunidade e sobre o documento**, e
sobrevive a `T-088` mesmo que ela conclua que os dois detrendam.

## Decisão

**Encerrada em 2026-08-31 junto com `OP-310` e `OP-325`.** A leitura regenerável de `T-088`
já decidiu o objeto: ambos os fontes implementam o detrend, mas `50.8M = π(10⁹)` fixa o
`0.894` em `m2_ec_fast.cpp`, enquanto a escala de `m2_ec_detrended.cpp` traz `0.96`.
`RES-T-085` §5.1 agora incorpora explicitamente essa atribuição como camada de correção; a
fonte legada datada não foi reescrita.

A regressão `node --test --test-name-pattern="OP-309 OP-310 OP-325"
research/testes/operacao.test.js` passou. Digests: `RES-T-085` `09c807e598df` e `RES-T-088`
`0502cef31891`.

## research/oportunidades/OP-436-tempo-absoluto-declarado-em-entrega-vira-base-de-planejament.md

---
id: OP-436
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-092 via RC-T-092
papel_alvo: revisor-critico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-436 — tempo absoluto declarado em entrega vira base de planejamento de outra tarefa e nao e reproduzivel: 50,8 s de RES-T-091 contra 538,7 s em T-092 com saida byte a byte identica e ambiente declarado coincidente

> Proposta pelo executor de `T-092` e encaminhada por `agente-1` ao confirmar
> `outbox/propostas.md`. **O escopo foi corrigido no encaminhamento**, e a correção é o
> Achado 1 de `RC-T-092`: o executor escreveu que `RES-T-091` *«não declara ambiente
> nenhum (maquina, compilador, flags, threads)»*, e isso é falso. A medição do executor —
> o número não reproduz — continua de pé; o diagnóstico dele é que não sobrevive.

## Oportunidade

Um tempo absoluto declarado numa entrega não é grandeza planejável neste corpus, e usá-lo
como base de custo para uma tarefa seguinte erra por uma ordem de magnitude mesmo quando o
ambiente declarado das duas rodadas coincide.

## Por que vale

**O que foi medido, e por quem.** `T-092` compilou o fonte congelado `divergencia_ap.cpp`
(sha256 `1536011459ea...0e8eaf`) com a linha do próprio cabeçalho dele,
`g++ -O2 -std=c++17`, e rodou `./divap.exe 1000000 100000`. A saída é **idêntica** à
`saida_divergencia.txt` de `T-091` em toda linha exceto a de tempo — conferido em
`RC-T-092` com `diff` sobre os dois arquivos normalizados, saída vazia — e a
`divergencias.csv` produzida dá o mesmo sha256 `d28c145f...` pinado pela montagem de
`T-092`. Mesmo trabalho computado, portanto: `538,7 s` contra os `50,8 s` registrados.
Razão `538,7 / 50,8 = 10,6`.

**A correção de escopo, medida em `RC-T-092`.** A entrega de `T-092` §7.5 atribuiu a
diferença a «ambiente (máquina, compilador, ou o processo estar em sandbox)» **por
eliminação**, tendo lido `RES-T-091` como não declarando ambiente. Mas
`research/tarefas/T-091/outbox/resultado.md` linhas 43–57 tem a seção
`## 2. Instrumento e ambiente (papel §5)`, cuja tabela declara:

| item | `RES-T-091` §2 | `RES-T-092` §4 |
|---|---|---|
| compilador | `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0` | `g++ (MinGW-W64 x86_64-ucrt-posix-seh) 15.2.0` |
| máquina | `13th Gen Intel Core i5-13420H, 12 processadores lógicos` | Windows 11, 12 CPUs lógicas, 23,7 GiB RAM |
| flags | `g++ -O2 -std=c++17` | `g++ -O2 -std=c++17` |
| threads | `1 (nenhum paralelismo no programa)` | (programa inalterado) |

Os dois ambientes **coincidem** em toda a linha declarada. O fator `10,6` fica, portanto,
**sem causa identificada nas variáveis que as duas entregas declaram** — e essa é a forma
correta do achado, mais forte que a original, porque exclui a explicação barata em vez de
supô-la.

**O precedente que já está na fila, e que a entrega não citou.** `OP-389` mede a **mesma
anatomia** noutro programa: `verificacao-kummer-estendida.py` variou `2,20x`
(`156,46 s` contra `71,05 s`) entre duas rodadas na mesma máquina e mesmo interpretador,
com zero contagens diferentes, e a causa que `OP-389` registra é **contenção de CPU por
agenda concorrente**. Essa é uma causa que `T-092` §7.5 não considerou e que o quadro deste
projeto — várias agendas disparando na mesma máquina — torna imediata. Duas medições
independentes, `2,20x` e `10,6x`, na mesma direção.

**O ganho concreto.** A proposta que **criou** `T-092` justificou-se com «o custo é de
reexecução e não de construção», frase lida contra `50,8 s`. Contra `538,7 s`, a rota
completa da montagem passa de cara a inviável, e foi exatamente isso que obrigou `T-092` a
desligar o oráculo da Fase 2 e a entregar R2 em vez de R3, com a Fase 4 não medida. O custo
já é histórico, não hipotético.

**O que se perde ao não fazer.** Todo planejamento de custo do corpus continua ancorado em
tempos absolutos que duas medições independentes mostram variar por fatores de 2,2 a 10,6
sem mudança de código, e a próxima tarefa que extrapolar deles erra do mesmo jeito — e,
como em `T-092`, o erro se paga em rigor perdido, não só em tempo.

## Custo estimado

Baixo, e é de política e não de construção. Não exige reexecutar nada: o que falta é decidir
o que uma entrega declara no lugar de (ou ao lado de) tempo absoluto — por exemplo tempo
normalizado contra um micro-benchmark fixo rodado na mesma rodada, ou contagem de operações,
ou a declaração explícita de que o número não é planejável. A parte cara é a escolha entre
essas rotas, não a implementação de qualquer uma.

## Critério de morte

Morre se, rodando o **mesmo** binário com o **mesmo** comando três vezes em rodadas
separadas na mesma máquina, os três tempos ficarem dentro de `±20%` entre si — e nesse caso
o resultado é que o tempo absoluto **é** reproduzível neste corpus e que os fatores `10,6`
de `T-092` e `2,20` de `OP-389` têm causa pontual a ser achada, não sistêmica.

## Busca de duplicata

Busquei em `research/oportunidades/` por tempo de parede e reprodutibilidade de benchmark.
Encontrei **`OP-389`** (aberta), que mede a mesma anatomia — execução determinística, mesma
máquina e interpretador, zero contagens diferentes, tempo variando `2,20x` — e atribui a
contenção de CPU por agenda concorrente. Também **`OP-399`** (aberta), que é sobre ordens de
magnitude declaradas contra medidas em `RES-T-085`, mas sobre `MAX_P` e não sobre tempo.

**Por que registro assim mesmo, e não como duplicata de `OP-389`.** `OP-389` mede a
variação **dentro** de um par de execuções e nomeia a causa. O que é novo aqui é o **uso**:
um tempo declarado numa entrega atravessou para a *proposta* que criou a tarefa seguinte,
virou a base de custo dela, e a diferença mudou a rota executada e o rigor entregue. É o
mesmo fenômeno físico com uma consequência de fluxo que `OP-389` não cobre. Quem triar pode
legitimamente fundi-las; se o fizer, o material desta deve ir para lá inteiro, sobretudo a
tabela de ambientes coincidentes.

## Decisão

Consertado — rodei o critério de morte pré-registrado, e o resultado é negativo para a leitura
de não-reprodutibilidade sistêmica. Recompilei `divergencia_ap.cpp` a partir do fonte congelado
de `T-091` (mesmo sha256 `1536011459ea...0e8eaf` citado nesta oportunidade, `g++ -O2 -std=c++17`)
e rodei `./divap.exe 1000000 100000` três vezes em rodadas separadas nesta máquina, em
2026-09-01: `55,1 s`, `53,6 s`, `57,3 s` de tempo total autodeclarado pelo programa. As três
ficam dentro de `±20%` entre si (na prática, dentro de `±7%`), e a saída é idêntica nas três
rodadas exceto a linha do tempo (`diff` confere). A carga da máquina no momento não era zero
(`~30%` de CPU total, `~2,7 GiB` livres de `~23,7 GiB`), mas ficou longe do extremo que `OP-440`
mediu durante a bateria de `T-100` (`40%` de CPU e apenas `1027 MB` livres).

Pela lógica que esta própria oportunidade pré-registrou: como os três tempos reproduziram
dentro de `±20%`, "o resultado é que o tempo absoluto **é** reproduzível neste corpus e que os
fatores `10,6` de `T-092` e `2,20` de `OP-389` têm causa pontual a ser achada, não sistêmica."
Isso aponta para a hipótese de contenção de CPU por agenda concorrente (`OP-389`, e a causa
operacional que `OP-440` mede — três agendas autônomas dividindo a mesma máquina de 12
núcleos) como explicação mais provável do fator `10,6x` medido entre `RES-T-091` e `T-092`, e
não para uma propriedade inerente de "tempo absoluto declarado não é grandeza planejável neste
corpus". Não escrevo uma política nova aqui: a norma de nomear parede vs. CPU somada já existe
(`research/governanca/papeis/planejador.md` §5, de `OP-337`), e a norma de pré-condição de
máquina quiesciente que resolveria a causa apontada é objeto de `OP-440`, que trato em
seguida — duplicá-la aqui seria a mesma política escrita duas vezes.

## research/oportunidades/OP-437-pino-de-sha256-sobre-saida-de-programa-e-tomado-em-crlf-na-a.md

---
id: OP-437
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-092 via RC-T-092
papel_alvo: revisor-integrador
criado_em: 2026-08-26
atualizado_em: 2026-08-30
---

# OP-437 — pino de sha256 sobre saida de programa e tomado em CRLF na arvore de trabalho enquanto gitattributes declara LF, e os dois pinos de T-091 nao conferem a partir de um checkout

> Proposta pelo executor de `T-092` e encaminhada por `agente-1` ao confirmar
> `outbox/propostas.md`. **Reconferi a medição antes de propagá-la** e ela bate exatamente
> nos quatro digests (`RC-T-092`, seção `O que não caiu`).

## Oportunidade

Um sha256 pinado sobre saída de programa neste repositório é tomado sobre a árvore de
trabalho em `CRLF`, enquanto `.gitattributes` declara `LF` como o nível reproduzível; o pino
resultante não confere a partir de um checkout limpo, e a falha é indistinguível de
adulteração para quem só vê o número.

## Por que vale

**O que foi medido.** `git config core.autocrlf` devolve `true` e `.gitattributes` declara
`* text=auto eol=lf`, com o comentário dizendo explicitamente que «LF é o que o git de fato
guarda, então LF é o máximo de reprodutibilidade alcançável». Mas os binários C++ escrevem
`.txt` em `CRLF` no Windows, e o digest acaba sendo tomado sobre a árvore. Nos dois pinos
que `T-092` herdou, reconferidos por `agente-1` em `RC-T-092` com
`sha256sum <path>` e `git cat-file -p ":<path>" | sha256sum`:

| artefato | árvore de trabalho (o valor pinado) | blob do git (o que um checkout entrega) |
|---|---|---|
| `research/tarefas/T-091/outbox/tabelas/divergencias.csv` | `d28c145fee3aa158...` | `f2355522a4a4d34d...` |
| `research/tarefas/T-091/outbox/tabelas/saida_divergencia.txt` | `cfa51617149d2209...` | `4eb6f048317d71c5...` |

O primeiro é o valor pinado na tabela de Exclusões do `manifesto.md` de `T-092`; o segundo é
o pinado em `prova-contexto.md`. **Nenhum dos dois confere a partir de um checkout.**

**Por que não é a mesma coisa que `OP-026`, e a diferença importa.** `OP-026` registra a
mesma anatomia para os 45 hashes legados, mas aqueles certificam um estado transitório
**anterior** ao versionamento, e o próprio `.gitattributes` diz que não há política que os
reproduza. Estes são artefatos **novos**, produzidos depois de a política existir, e
portanto evitáveis. É passivo que continua crescendo, não passivo herdado.

**O ganho concreto.** A integridade por digest é o controle central desta arquitetura: é
o que faz `prova-contexto.md`, a tabela de Exclusões e o aceite de bundle significarem
alguma coisa. Um pino que não confere por normalização gasta o crédito desse controle
exatamente na situação em que ele deveria funcionar — alguém clonando e conferindo.

**O que se perde ao não fazer.** Cada tarefa que congela ou pina saída de programa em
Windows acrescenta um pino inconferível. `T-092` consertou o próprio caso publicando as
duas colunas (`LF` e `CRLF`) em `resultado.md` §11 e declarando qual vale para conferência —
o que é a resposta certa localmente —, mas é remendo por tarefa. O que falta é a montagem e
a revisão tomarem o digest de saída de programa sobre os bytes normalizados por padrão.

## Custo estimado

Baixo para a regra, médio para o passivo. A regra é uma linha nos pontos onde o digest é
tomado (`tr -d '\r'` antes do `sha256sum`, ou tomar o digest do blob). O que exige cuidado é
decidir o que fazer com os pinos **já gravados**: reescrevê-los altera documentos com
histórico append-only, e deixá-los exige que cada um declare a convenção usada — que é o que
`RES-T-092` §11 faz à mão.

## Critério de morte

Morre se, num checkout limpo do repositório em plataforma com `core.autocrlf` desligado,
todos os pinos de saída de programa gravados depois de `2026-08-18` conferirem sem
normalização — e nesse caso o resultado é que o defeito é local a `T-091`/`T-092` e não uma
propriedade da política de digest.

## Busca de duplicata

Busquei `crlf` em `research/oportunidades/` (`grep -ril`). Encontrei `OP-026`
(45 hashes do legado), `OP-098`, `OP-101`, `OP-113` e `OP-120`. **`OP-026` é a mais
próxima** e é explicitamente sobre o legado pré-versionamento; a distinção — artefato novo,
produzido depois de a política existir — está argumentada acima e é a razão de esta não ser
duplicata. As outras três tratam de montagem e wikilink, não de convenção de fim de linha em
pino de digest.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-438-o-contador-de-mais-de-um-candidato-anulando-o-ponto-vai-de-6.md

---
id: OP-438
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aceita
origem: T-092 via RC-T-092
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-438 — o contador de mais de um candidato anulando o ponto vai de 6 para 8 entre 10^6 e 10^7 enquanto o resto escala por 8,466, e nenhuma fonte diz se e familia finita ou taxa que decai

> Proposta pelo executor de `T-092` e encaminhada por `agente-1` ao confirmar
> `outbox/propostas.md`. Os inteiros abaixo foram reconferidos contra as duas tabelas
> congeladas em `RC-T-092`.

## Oportunidade

Os primos em que mais de um candidato anula o ponto formam uma família finita, e não uma
fração fixa da faixa: o contador cresce `+2` entre `10^6` e `10^7` enquanto o número de
primos cresce `8,466x`.

## Por que vale

**O que foi medido.** Comparando
`research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt` com
`saida_10e7.txt`, Fase 2, linha `primos com >1 candidato anulando o ponto`:

| grandeza | `p <= 10^6` | `p <= 10^7` | se fosse fração fixa |
|---|---:|---:|---:|
| `>1 candidato anulando o ponto`, FAST | 6 | **8** | ~51 |
| `>1 candidato anulando o ponto`, DETRENDED | 6 | **8** | ~51 |
| soma dos 5 caminhos de FALHA de `OP-288`, DETRENDED | 3 | **3** | ~25 |
| (referência: primos processados) | 78 498 | 664 579 | `x 8,466` |

Duas linhas, portanto, que **não** escalam: uma cresce `+2` em absoluto, a outra é
**constante absoluta**. Tudo o mais na tabela de anatomia escala por `8,466`.

**Por que esses primos, e não outros.** São exatamente os primos em que o oráculo foi
chamado na Fase 2 de `T-091` por precaução, e em que os `4` erros de `DETRENDED` da Fase 1
se concentram — todos com `nr = 2`, nenhum com `nr = 1`. E é nessa vizinhança que vive o
único primo de balde 1 conhecido, `p = 12721`, que `T-092` mediu ser **o mesmo** nas duas
escalas (contagem `balde 1 = 1` nas duas, com `[!] balde-1 em p=12721` impresso na Fase 1
das duas saídas — dedução reconferida em `RC-T-092`).

**O ganho concreto.** Se for família finita, ela é **enumerável**, e isso dá um teste exato
para os dois motores de `a_p` — um conjunto pequeno e nomeado contra o qual qualquer
implementação futura pode ser conferida sem oráculo caro. Se for taxa que decai, então o
gate `nr > 1` que `T-091` usou como rede de segurança vai ficando vazio com a escala, e a
premissa dele muda: a rede deixa de pegar o que foi construída para pegar.

**O que se perde ao não fazer.** Continua sem se saber se `p = 12721` — o único balde-1
conhecido, e o mesmo em duas escalas — é caso isolado ou o primeiro de uma família. E
continua sem existir o teste exato barato que a primeira hipótese, se verdadeira, entrega de
graça.

## Custo estimado

Baixo. O instrumento já existe e já imprime o contador; a lista dos primos em questão é
subproduto do run que `T-092` mediu em `213,9 s` com `ORA_MAX = 0`. O trabalho é fazer o
programa **imprimir quais** primos são, em vez de só contá-los, e olhar se os 6 de `10^6`
estão contidos nos 8 de `10^7`.

## Critério de morte

Morre se o contador exceder `40` em `p <= 10^8` — e nesse caso o resultado é que não é
família finita e sim taxa que decai lentamente, e a leitura correta passa a ser sobre o
esvaziamento do gate `nr > 1`, não sobre enumeração.

## Busca de duplicata

Busquei `candidato anulando` em `research/oportunidades/` (`grep -ril`): **zero
ocorrências**. Conferi também as oportunidades já abertas sobre os dois motores de `a_p` —
`OP-288` (`compute_ap` devolve 0 em 5 caminhos de falha), `OP-152` (sentinela 0 em
`m2_ec_psiE.cpp`) e `OP-329` (`corn_ok`/`corn_fail` declarados e nunca impressos): as três
são sobre **caminhos de retorno** dos motores, e nenhuma mede a contagem de candidatos que
anulam o ponto nem o comportamento dela com a escala. Não é duplicata.

## Decisão

Bloqueado. Conferi as saídas congeladas citadas
(`research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt` e
`saida_10e7.txt`): a contagem "primos com >1 candidato anulando o ponto" (6 e 8) existe, mas
**nenhuma das duas imprime quais primos são** — só o balde-1 (`p=12721`) e as divergências da
Fase 1 (limitada a `p ≤ 100000` pelo oráculo) aparecem nominalmente; o contador de Fase 2 é
agregado sobre toda a faixa sem listar identidade. Confirmar a hipótese de família finita
exige (1) instrumentar o motor para imprimir os primos, não só contá-los, e (2) rodar até
`p ≤ 10^8` conforme o critério de morte pré-registrado — trabalho computacional novo, não
correção de um defeito existente, e a tarefa é do tipo `pesquisa`. Fazer isso direito passa
pela esteira normal (`agente-científico` monta o contexto, pré-registra o instrumento
modificado, executa e registra o custo real de `p ≤ 10^8`, que pelo escalonamento observado
não é trivial). Este lote de conserto proíbe explicitamente criar tarefa nova ou rodar
`planejar.js`, e uma reimplementação improvisada da lógica de "candidato anulando o ponto"
fora da esteira arrisca introduzir um erro novo no lugar de resolver o que está registrado.
Não é decisão minha decompor isso numa tarefa formal dentro deste lote.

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
atualizado_em: 2026-09-10
---

# RES-T-092 — a fração de divergência entre os dois motores de `a_p` é 0,084428 em `p <= 10^7` contra 0,083951 em `p <= 10^6`: diferença 0,000477, dentro de uma tolerância larga demais para separar invariância de escala de deriva lenta

## 0. Estado de execução e rigor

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

## research/tarefas/T-092/outbox/propostas.md

---
id: PROP-T-092
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-1
decididas: 6
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **A primeira oportunidade abaixo trava T-092 agora.** A tarefa esta `reivindicada` com a
> claim lease vencida e nao ha comando de renovar: qualquer ator que o despertar sirva vai
> bater no mesmo `CLAIM_LEASE_REQUIRED`. A entrega em `outbox/` esta COMPLETA — falta so o
> ato de fluxo. Ver `outbox/resultado.md` secao 10.

### oportunidade: claim lease de 1 hora vence durante experimento legitimo e nao ha como readquiri-la: T-092 gastou 826,4 s so de execucao, a lease expirou, e transition para 'executando' devolve CLAIM_LEASE_REQUIRED sem nenhuma saida no proprio papel do executor
- tipo: defeito
- classe: nao-classificada
- papel-alvo: diretor
- porque: MEDIDO em T-092, 2026-08-26. A lease foi criada pelo despertar em 05:48:48.622Z com `expira_em: 06:48:48.622Z` (research/tarefas/T-092/lease/lease.md). Os experimentos que a tarefa exigia levaram 538,7 + 24,0 + 11,5 + 213,9 + 20,3 + 18,0 = 826,4 s de execucao pura, mais compilacao e escrita: a lease venceu antes do fim. O comando `node research/ferramentas/tarefas.js transition --root research/tarefas --id T-092 --status executando --ator agente-3 --claim-token e34b8ca4-574e-4087-b67d-4c33f608faab --reason "..."` devolveu literalmente `[CLAIM_LEASE_REQUIRED] Lease ativa e token do agente sao obrigatorios.`. LENDO tarefas.js: `acquireLease` sobre `lease/` e chamada em UMA linha, :802, e so quando `status === "reivindicada"`; `NEXT` nao tem aresta `reivindicada -> reivindicada`; `requireClaimLease` (:246-249) exige `!isExpired` para entrar em `executando` E em `resultado_entregue`; `tarefas.js recover` (:758) repara a projecao e nao a lease. Nao existe comando de renovar nem de readquirir. A consequencia e a MESMA livelock que o comentario de NEXT em tarefas.js:111-118 descreve para `montando_contexto` — o despertar servira T-092 a cada ator, e cada um batera na mesma porta — so que aqui a saida lateral (`bloqueada`) exige `--oportunidade OP-NNN`, e criar oportunidade e proibido ao papel `agente-cientifico` (papel secao 10: propoe, quem cria e o revisor ou o curador). O executor fica sem nenhuma acao legitima. Nota adicional: o `porque` que o despertar imprimiu nesta ordem diz "readquira a lease" — instrucao para a qual nao existe mecanismo, e que descreve mal o estado (o evento 000008 e uma reivindicacao minha, nao uma devolucao). O que se perde ao nao fazer: toda tarefa cuja execucao honesta passe de 1 hora fica inentregavel, e a fila acumula tarefas `reivindicada` mortas com outbox completa dentro.

### oportunidade: RES-T-091 declara 'tempo total: 50.8s' sem ambiente e o mesmo binario, mesmo comando e saida byte a byte identica leva 538,7 s aqui, fator 10,6, e foi esse fator que decidiu a rota de T-092
- tipo: defeito
- classe: nao-classificada
- papel-alvo: revisor-critico
- porque: MEDIDO em T-092, 2026-08-26. Compilei o fonte congelado `divergencia_ap.cpp` (sha256 1536011459ea...0e8eaf conferido com sha256sum) com a linha do proprio cabecalho dele, `g++ -O2 -std=c++17`, e rodei `./divap.exe 1000000 100000`. A saida e IDENTICA a `saida_divergencia.txt` de T-091 em toda linha exceto a de tempo (`diff` vazio), e a `divergencias.csv` produzida tem sha256 d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762, exatamente o valor que a montagem de T-092 pinou na tabela de Exclusoes. Mesmo trabalho computado, portanto: `tempo total: 538.7s` contra os `50.8s` registrados. Razao 538,7/50,8 = 10,6. Como a saida e identica, a diferenca e de ambiente e nao de codigo — e `RES-T-091` nao declara ambiente nenhum (maquina, compilador, flags, threads), que e justamente o que o papel `agente-cientifico` secao 5 exige de benchmark. O ganho concreto: a proposta que criou T-092 justificou-se com "o custo e de reexecucao e nao de construcao", frase lida contra 50,8 s; contra 538,7 s a rota completa da montagem passa de cara a inviavel, e foi exatamente isso que obrigou T-092 a desligar o oraculo da Fase 2. O que se perde ao nao fazer: todo planejamento de custo do corpus continua ancorado num tempo absoluto irreproduzivel, e a proxima tarefa que extrapolar dele erra por uma ordem de magnitude do mesmo jeito.

### oportunidade: pino de sha256 sobre saida de programa e tomado em CRLF enquanto .gitattributes declara LF como o nivel reproduzivel, e o pino d28c145f de T-091 nao confere a partir de um checkout
- tipo: defeito
- classe: nao-classificada
- papel-alvo: revisor-integrador
- porque: MEDIDO em T-092, 2026-08-26. `git config core.autocrlf` devolve `true` e `.gitattributes` declara `* text=auto eol=lf`, com o comentario dizendo explicitamente que "LF e o que o git de fato guarda, entao LF e o maximo de reprodutibilidade alcancavel". Mas os binarios C++ escrevem `.txt` em CRLF no Windows, e o sha256 acaba sendo tomado sobre a arvore de trabalho. Medi nos dois pinos que T-092 herdou: `research/tarefas/T-091/outbox/tabelas/divergencias.csv` da d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762 na arvore de trabalho (o valor pinado na tabela de Exclusoes do `manifesto.md` de T-092) e f2355522a4a4d34ddcb26977c90c4f53c266bccfa05eea7ebd3e4e2609cbcb89 no blob; `research/tarefas/T-091/outbox/tabelas/saida_divergencia.txt` da cfa51617149d2209a83ce2a1b2e16f7ab87fc1143df62d91df49d97a75f8f13f na arvore (o valor pinado em `prova-contexto.md`) e 4eb6f048317d71c5b580ca621b225e188129b6edc8f14fbeb1fd5a38fa62631e no blob. Comandos: `sha256sum <path>` e `git cat-file -p ":<path>" | sha256sum`. Consequencia: quem clonar o repositorio e conferir os pinos NAO bate, e a conferencia falha por normalizacao e nao por corrupcao — indistinguivel de adulteracao para quem so ve o numero. Isto e a MESMA anatomia que OP-026 registra para os 45 hashes legados, com uma diferenca que importa: aqueles certificam um estado transitorio anterior ao versionamento e o proprio .gitattributes diz que nao ha politica que os reproduza; estes sao artefatos NOVOS, produzidos depois de a politica existir, e portanto evitaveis. T-092 consertou o proprio caso publicando as duas colunas em `resultado.md` secao 11, mas isso e remendo local: o que falta e a montagem e a revisao tomarem o digest de saida de programa sobre os bytes normalizados. O que se perde ao nao fazer: cada tarefa que congela ou pina saida de programa em Windows acrescenta um pino inconferivel, e a integridade por digest — que e o controle central desta arquitetura — vira ritual.

### oportunidade: o contador de '>1 candidato anulando o ponto' vai de 6 para 8 entre 10^6 e 10^7 enquanto todo o resto escala por 8,466, e nenhuma fonte diz se e familia finita ou taxa que decai
- tipo: pesquisa
- porque: MEDIDO em T-092, 2026-08-26, comparando `tabelas/saida_10e6_controle_congelado.txt` com `tabelas/saida_10e7.txt`, Fase 2, linha "primos com >1 candidato anulando o ponto": FAST 6 / DETRENDED 6 em p <= 10^6, FAST 8 / DETRENDED 8 em p <= 10^7. Se fosse fracao fixa da faixa seriam ~51 (6 x 8,466). Cresceu +2. A mesma anatomia aparece na linha "soma dos 5 caminhos de FALHA de OP-288" do lado DETRENDED, que fica em 3 nas DUAS escalas — constante absoluta, nao fracao. Esses sao exatamente os primos em que o oraculo foi chamado na Fase 2 de T-091 por precaucao, e em que os 4 erros de DETRENDED da Fase 1 se concentram (todos com nr=2, nenhum com nr=1). O ganho: se for familia finita, ela e enumeravel e da um teste exato para os dois motores; se for taxa que decai, o gate "nr > 1" que T-091 usou como rede de seguranca vai ficando vazio com a escala e a premissa dele muda. O que se perde ao nao fazer: continua sem se saber se o unico balde-1 conhecido (p=12721, o MESMO nas duas escalas) e caso isolado ou o primeiro de uma familia.

### tarefa: medir se S2_detrended e flutuacao ou drift, cortando a mesma faixa de 10^7 em 6 pontos
- objetivo: |S2_detrended| / sqrt(pi(X)) fica limitado por 1,5 em todos os seis cortes de p <= 10^7, isto e, a soma de a_p/sqrt(p) do motor DETRENDED e compativel com flutuacao sem drift e a troca de sinal entre 10^6 e 10^7 nao carrega informacao
- morte: morre se |S2_detrended| / sqrt(pi(X)) exceder 1,5 em dois ou mais dos seis cortes, e nesse caso o resultado e que ha drift no motor DETRENDED e que mu_detrended tem sinal, contra o que esta tarefa supoe
- classe: pesquisa
- papel: agente-cientifico
- porque: MEDIDO em T-092, 2026-08-26, secao 7.1 de `outbox/resultado.md`. `S2_detrended` vale +195.187136 em p <= 10^6 e -483.587601 em p <= 10^7 (Fase 3 das duas saidas congeladas na outbox): TROCA DE SINAL. Os dois valores estao abaixo do ruido esperado sqrt(pi(X)), que e 280.1749 e 815.2171 respectivamente, entao os dois sao compativeis com "soma sem drift" — mas com dois pontos so nao da para distinguir isso de drift lento, e a leitura ingenua "mu_detrended = 0.00248652, positivo" de T-091 nao sobrevive a escala. O instrumento ja existe e ja produz a Fase 3 sem custo de oraculo: T-092 mediu que rodar ate 10^7 com `ORA_MAX = 0` custa 213,9 s, entao seis cortes custam menos que um run completo do instrumento original em 10^6. NAO toca C-013, theta_EC, 0.894 nem 0.96: mede a soma do motor, nao a estatistica detrended. A cerca da montagem de T-092 vale inteira para a tarefa filha.

### tarefa: medir a Fase 4 em 10^7 com o oraculo limitado, e fechar a lacuna que T-092 declarou
- objetivo: mu_oraculo em p <= 10^7 fica a menos de 0,0005 de mu_detrended na mesma faixa, medido com o oraculo chamado em todos os primos divergentes ate um teto ORA_MAX que caiba em 4 horas de execucao, e o teto efetivamente alcancado e reportado
- morte: morre se o teto ORA_MAX que cabe em 4 horas ficar abaixo de 3 x 10^6, e nesse caso o resultado e que a Fase 4 nao e alcancavel em 10^7 com este oraculo nesta maquina e o que falta e um oraculo mais barato, nao mais tempo
- classe: pesquisa
- papel: agente-cientifico
- porque: MEDIDO em T-092, 2026-08-26, secao 3 de `outbox/resultado.md`. T-092 desligou o oraculo dentro da Fase 2 e DECLAROU no proprio output do programa que mu_oraculo, o erro de drift contra ground truth e a contagem de erros de cada motor contra o oraculo NAO foram medidos em p <= 10^7. Isso e limitacao declarada, nao esquecida, e e o que impede T-092 de passar de R2. A medida do custo ja esta feita e nao precisa ser refeita: o oraculo custa 514,7 s dos 538,7 s do run de 10^6, ou seja 0,955 do total, e cresce ao menos como X^2/ln X. O instrumento `outbox/codigo/divergencia_ap_escala.cpp` de T-092 JA aceita `ORA_MAX` como terceiro argumento e ja imprime honestamente quando a Fase 4 nao foi medida — a tarefa filha e escolher o teto por medicao e reportar ate onde chegou, nao construir ferramenta. O que se perde ao nao fazer: a unica verificacao contra ground truth do corpus continua em p <= 10^5, uma ordem e meia abaixo da escala em que os dois motores agora foram comparados.

### oportunidade: portao-precedencia.js casa o termo por substring sem fronteira de token depois de normalizar, e MAX_P vira 'max p', prefixo de 'max psi': 1 falso positivo medido em REGISTRY.md:157 (C-111)
- tipo: defeito
- classe: nao-classificada
- papel-alvo: agente-cientifico
- morte: morre se, com fronteira de token na comparacao (termo normalizado cercado por inicio, fim ou espaco), o controle `C-013::REGISTRY.md` deixar de passar ou algum dos outros 10 hits da montagem de T-092 desaparecer — nesse caso a substring e necessaria para alguma grafia coberta e o conserto e outro
- porque: MEDIDO em T-092, segunda volta: visto na montagem de 2026-09-09 e reproduzido na execucao de 2026-09-10 sobre a copia congelada no bundle. Comando: `node research/ferramentas/portao-precedencia.js buscar --termo MAX_P --em research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md --controle "C-013::research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md"`. A saida publica `"efetiva": "max p"` (o `_` vira separador) e devolve `total_hits: 1`, na linha 157, que e o claim C-111 e nao fala de teto de programa nenhum: o trecho contem `\max\|\psi\|`, que normaliza para `max psi`, e `max p` e prefixo de `max psi`. LENDO a ferramenta na montagem: a comparacao e `includes()` sobre o texto normalizado, sem fronteira de token. O erro e conservador (inventa hit, nao apaga hit), mas num portao de precedencia cada hit falso custa a triagem de quem monta, e o papel agente-cientifico secao 0.2 diz que a ferramenta falha quando os hits excedem o teto de triagem, entao hit falso consome esse teto. Mesma anatomia que OP-588 mede na camada 1 de motor.py (casamento por substring sem fronteira); nao e duplicata porque a superficie e outra ferramenta. Criterio de morte: morre se, com fronteira de token na comparacao (termo normalizado cercado por inicio, fim ou espaco), o controle `C-013::REGISTRY.md` deixar de passar ou algum dos outros 10 hits da montagem de T-092 desaparecer — nesse caso a substring e necessaria para alguma grafia coberta e o conserto e outro. O que se perde ao nao fazer: todo identificador curto com `_` (`MAX_P`, `S_r`, `a_p`) vira prefixo de palavra LaTeX comum e produz hit que alguem precisa refutar a mao.

## Decisão de agente-1 em 2026-08-26

- **encaminhada** 1 (claim lease de 1 hora vence durante experimento legitimo e nao ha como readquiri-la: T-092 gastou 826,4 s so de execucao, a lease expirou, e transition para 'executando' devolve CLAIM_LEASE_REQUIRED sem nenhuma saida no proprio papel do executor): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (RES-T-091 declara 'tempo total: 50.8s' sem ambiente e o mesmo binario, mesmo comando e saida byte a byte identica leva 538,7 s aqui, fator 10,6, e foi esse fator que decidiu a rota de T-092): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 3 (pino de sha256 sobre saida de programa e tomado em CRLF enquanto .gitattributes declara LF como o nivel reproduzivel, e o pino d28c145f de T-091 nao confere a partir de um checkout): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 4 (o contador de '>1 candidato anulando o ponto' vai de 6 para 8 entre 10^6 e 10^7 enquanto todo o resto escala por 8,466, e nenhuma fonte diz se e familia finita ou taxa que decai): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **recusada** 5 (medir se S2_detrended e flutuacao ou drift, cortando a mesma faixa de 10^7 em 6 pontos): pesquisa nova congelada por OP-378; proposta nao admitida na fila
- **recusada** 6 (medir a Fase 4 em 10^7 com o oraculo limitado, e fechar a lacuna que T-092 declarou): pesquisa nova congelada por OP-378; proposta nao admitida na fila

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

## research/tarefas/T-092/outbox/codigo/fracao_por_escala.js

#!/usr/bin/env node
// fracao_por_escala.js — T-092
//
// Le divergencias.csv produzido por divergencia_ap_escala.cpp em p <= 10^7 e recorta a
// MESMA fracao do criterio de morte (DIVERGEM / primos processados) em cortes intermediarios.
// Nao mede nada novo: e aritmetica sobre a tabela que a execucao ja produziu, feita para
// mostrar se a fracao chega a 0,084428 por uma subida suave ou por um salto.
//
// Ground truth no proprio output (papel agente-cientifico, secao 3): pi(10^4), pi(10^5),
// pi(10^6) e pi(10^7) do crivo deste script sao conferidos contra a tabela.
//
// uso: node fracao_por_escala.js <caminho de divergencias.csv>

"use strict";
const fs = require("node:fs");

const MAXP = 10000000;
const CSV = process.argv[2];
if (!CSV) { console.error("uso: node fracao_por_escala.js <divergencias.csv>"); process.exit(2); }

// ---- crivo proprio, e a conferencia contra tabela conhecida ----
const comp = new Uint8Array(MAXP + 1);
for (let i = 2; i * i <= MAXP; i++) if (!comp[i]) for (let j = i * i; j <= MAXP; j += i) comp[j] = 1;

const CORTES = [100000, 200000, 500000, 1000000, 2000000, 3000000, 5000000, 7000000, 10000000];
const piAte = new Map(CORTES.map((c) => [c, 0]));
let pi4 = 0, pi5 = 0, pi6 = 0, pi7 = 0;
for (let i = 2; i <= MAXP; i++) {
  if (comp[i]) continue;
  if (i <= 10000) pi4++;
  if (i <= 100000) pi5++;
  if (i <= 1000000) pi6++;
  pi7++;
  for (const c of CORTES) if (i <= c) piAte.set(c, piAte.get(c) + 1);
}

console.log("-- Fase 0: verificacao contra tabela conhecida --");
const GT = [["pi(10^4)", pi4, 1229], ["pi(10^5)", pi5, 9592], ["pi(10^6)", pi6, 78498], ["pi(10^7)", pi7, 664579]];
let falhou = 0;
for (const [nome, obtido, tabelado] of GT) {
  const ok = obtido === tabelado;
  if (!ok) falhou++;
  console.log(`   ${nome.padEnd(10)} obtido ${String(obtido).padEnd(9)} tabelado ${String(tabelado).padEnd(9)} ${ok ? "OK" : "FALHOU"}`);
}
if (falhou) { console.log("\n   GROUND TRUTH FALHOU - nenhum resultado deste script vale. Abortando."); process.exit(1); }
console.log(`   crivo conferido. ${pi7} primos em [2,${MAXP}]\n`);

// ---- os primos divergentes, lidos da tabela produzida pela execucao ----
const linhas = fs.readFileSync(CSV, "utf8").split(/\r?\n/).filter((l) => l.length > 0);
const cabecalho = linhas.shift();
if (!cabecalho.startsWith("p,ap_fast,")) { console.error("cabecalho inesperado em " + CSV); process.exit(1); }
const divergentes = linhas.map((l) => Number(l.slice(0, l.indexOf(","))));
console.log(`-- fracao de divergencia por corte, sobre ${divergentes.length} linhas de ${CSV} --`);
console.log(`   (a fracao e DIVERGEM / primos processados, a MESMA grandeza do criterio de morte)\n`);
console.log(`   ${"corte".padEnd(12)} ${"pi(corte)".padStart(10)} ${"DIVERGEM".padStart(9)} ${"fracao".padStart(9)}   ${"dif p/ 0,083951".padStart(16)}`);
const BASE = 6590 / 78498; // T-091, p <= 10^6
for (const c of CORTES) {
  const n = divergentes.filter((p) => p <= c).length;
  const pi = piAte.get(c);
  const f = n / pi;
  console.log(`   ${String(c).padEnd(12)} ${String(pi).padStart(10)} ${String(n).padStart(9)} ${f.toFixed(6).padStart(9)}   ${(f - BASE >= 0 ? "+" : "") + (f - BASE).toFixed(6).padStart(15)}`);
}
console.log(`\n   base de T-091 (p <= 10^6): 6590/78498 = ${BASE.toFixed(6)}`);
console.log(`   tolerancia do criterio de morte: 0.010000`);

## research/tarefas/T-092/outbox/codigo/patch_divergencia_ap.js

const fs = require('fs');
const NL = String.fromCharCode(92) + 'n'; // a barra invertida seguida de n, como aparece no fonte C++
let s = fs.readFileSync('divergencia_ap.cpp', 'utf8');
const rep = (a, b) => {
  const n = s.split(a).length - 1;
  if (n !== 1) throw new Error('ancora ' + n + 'x: ' + a.slice(0, 70));
  s = s.replace(a, b);
};

// (1) cabecalho: declara a modificacao
rep(`// divergencia_ap.cpp — T-091`,
`// divergencia_ap_escala.cpp — T-092 (derivado de divergencia_ap.cpp de T-091,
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
// divergencia_ap.cpp — T-091`);

// (2) quarta linha de ground truth
rep(`    long long pi4 = 0, pi5 = 0, pi6 = 0;`,
    `    long long pi4 = 0, pi5 = 0, pi6 = 0, pi7 = 0;`);
rep(`        if (i <= 1000000) pi6++;
    }`,
`        if (i <= 1000000) pi6++;
        if (i <= 10000000) pi7++;
    }`);
rep(`    GT gts[3] = { {"pi(10^4)", pi4, 1229, 10000}, {"pi(10^5)", pi5, 9592, 100000}, {"pi(10^6)", pi6, 78498, 1000000} };`,
    `    GT gts[4] = { {"pi(10^4)", pi4, 1229, 10000}, {"pi(10^5)", pi5, 9592, 100000}, {"pi(10^6)", pi6, 78498, 1000000}, {"pi(10^7)", pi7, 664579, 10000000} };`);
rep(`    for (int i = 0; i < 3; i++) {
        if (MAXP < gts[i].need)`,
`    for (int i = 0; i < 4; i++) {
        if (MAXP < gts[i].need)`);

// (3) ORA_MAX
rep(`    const long long REF_MAX = (argc > 2) ? atoll(argv[2]) : 100000LL;`,
`    const long long REF_MAX = (argc > 2) ? atoll(argv[2]) : 100000LL;
    const long long ORA_MAX = (argc > 3) ? atoll(argv[3]) : MAXP;   // T-092: teto do oraculo na Fase 2
    const bool ora_full = (ORA_MAX >= MAXP);                        // T-092`);

const faixaOld = `    printf("faixa: p <= %lld   |   oraculo de referencia ate p <= %lld${NL}${NL}", MAXP, REF_MAX);`;
const faixaNew = `    printf("faixa: p <= %lld   |   oraculo de referencia ate p <= %lld${NL}", MAXP, REF_MAX);
    printf("oraculo na Fase 2: %s (ORA_MAX = %lld)${NL}${NL}", ora_full ? "LIGADO na faixa inteira" : "DESLIGADO acima de ORA_MAX - a Fase 4 NAO sera medida", ORA_MAX);`;
rep(faixaOld, faixaNew);

// (4) a chamada do oraculo dentro da Fase 2, e a acumulacao de S_r
rep(`        int ar;
        if (af != ad || na > 1 || nr > 1) { ar = ref_ap(p); n_oraculo++; if (ar != ad) n_ora_det_errou++; if (ar != af) n_ora_fast_errou++; }
        else ar = ad;
        S_r += ar / sqrt((double)p);`,
`        int ar;
        if (ora_full) {                                              // T-092: bloco identico ao congelado
            if (af != ad || na > 1 || nr > 1) { ar = ref_ap(p); n_oraculo++; if (ar != ad) n_ora_det_errou++; if (ar != af) n_ora_fast_errou++; }
            else ar = ad;
            S_r += ar / sqrt((double)p);
        }                                                            // T-092: senao S_r nao e acumulado`);

// (5) Fase 4 so imprime se o oraculo cobriu a faixa inteira
const f4Old = `    // ---------------- FASE 4: mu contra o oraculo, na mesma faixa
    double mu_r = S_r / (double)n_tot;
    printf("-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --${NL}");`;
const f4New = `    // ---------------- FASE 4: mu contra o oraculo, na mesma faixa
    if (!ora_full) {                                                 // T-092
        printf("-- Fase 4: NAO MEDIDA nesta rodada --${NL}");
        printf("   o oraculo da Fase 2 foi desligado (ORA_MAX = %lld < MAXP = %lld).${NL}", ORA_MAX, MAXP);
        printf("   mu_oraculo, o erro de drift contra ground truth e a contagem de erros${NL}");
        printf("   de cada motor contra o oraculo NAO foram medidos em p <= %lld.${NL}", MAXP);
        printf("   Nenhuma coluna da Fase 4 desta rodada e comparavel com a de 10^6.${NL}${NL}");
        printf("   linhas gravadas em divergencias.csv: %lld${NL}", ncsv);
        printf("${NL}tempo total: %.1fs${NL}", chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count());
        return 0;
    }
    double mu_r = S_r / (double)n_tot;
    printf("-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --${NL}");`;
rep(f4Old, f4New);

fs.writeFileSync('divergencia_ap_escala.cpp', s);
console.log('ok');

## research/tarefas/T-092/outbox/codigo/errata_2026-09-10.js

#!/usr/bin/env node
// errata_2026-09-10.js — recomputa, a partir das tabelas congeladas desta outbox, todo numero
// que a segunda volta de T-092 (errata de 2026-09-10, resultado.md secao 13) publica.
// Nao reexecuta o instrumento: le as saidas ja pinadas na secao 11 e faz aritmetica sobre elas.
// Uso: node errata_2026-09-10.js [dir-das-tabelas]   (padrao: ../tabelas ao lado deste arquivo)
// Como modulo: require("./errata_2026-09-10.js").calcular(dir) devolve as linhas do relatorio;
// fase2(texto) e lerCortes(texto) sao os dois leitores de tabela, reutilizaveis sozinhos.
// Numeros que NAO saem de tabela desta outbox sao constantes nomeadas abaixo, com a fonte.
"use strict";
const fs = require("fs");
const path = require("path");

const TOL = 0.01; // tarefa.md, criterio_de_morte

// RC-T-091 Achado 2, linhas 114-122 (congelado no bundle): nenhum-candidato de FAST com o
// representante de eisenstein, p <= 10^6. Numero de revisao, nao de tabela desta outbox.
const NC_EIS_10E6 = 6478;
const PRIMOS_AP_DIFERENTE_EIS = 1809;

// OP-152, secao Decisao (encerrada 2026-08-31), congelada no bundle: contador de falha de
// compute_ap_fast em m2_ec_psiE.cpp. Numeros de oportunidade, nao de tabela desta outbox.
const OP152 = [
  { escala: "10^6", falha: 6589, den: 78496 },
  { escala: "10^7", falha: 56108, den: 664577 },
  { escala: "10^8", falha: 486644, den: 5761453 },
];

// OP-436, secao Decisao (encerrada 2026-09-01): tres rodadas do binario congelado de T-091.
const T091_S = 50.8, T092_S = 538.7, OP436_S = [55.1, 53.6, 57.3];

// Le a Fase 2 de uma saida do instrumento (saida_10e6_*.txt, saida_10e7.txt).
function fase2(texto, rotulo = "saida") {
  texto = texto.replace(/\r\n/g, "\n");
  const num = (re) => {
    const m = texto.match(re);
    if (!m) throw new Error(`${rotulo}: linha ausente ${re}`);
    return Number(m[1]);
  };
  const par = (re) => {
    const m = texto.match(re);
    if (!m) throw new Error(`${rotulo}: linha ausente ${re}`);
    return { fast: Number(m[1]), det: Number(m[2]) };
  };
  return {
    processados: num(/primos processados: (\d+)/),
    divergem: num(/DIVERGEM \(inteiro devolvido diferente\): (\d+)/),
    balde1: num(/balde 1 - [^\n]*?(\d+)\n/),
    inerte: par(/inerte\(p%3==2\)\s+(\d+)\s+(\d+)/),
    guardaPequeno: par(/guarda-pequeno\s+(\d+)\s+(\d+)/),
    guardaMaReducao: par(/guarda-ma-reducao\s+(\d+)\s+(\d+)/),
    nenhumCandidato: par(/nenhum-candidato\s+(\d+)\s+(\d+)/),
  };
}

// Le a tabela cumulativa de fracao_por_escala_10e7.txt.
function lerCortes(texto) {
  const cortes = [];
  for (const linha of texto.replace(/\r\n/g, "\n").split("\n")) {
    const m = linha.match(/^\s+(\d+)\s+(\d+)\s+(\d+)\s+0\.\d+/);
    if (m) cortes.push({ corte: Number(m[1]), pi: Number(m[2]), div: Number(m[3]) });
  }
  return cortes;
}

function calcular(dir) {
  const ler = (nome) => fs.readFileSync(path.join(dir, nome), "utf8");
  const f6t = fase2(ler("saida_10e6_controle_congelado.txt"), "10^6");
  const f7t = fase2(ler("saida_10e7.txt"), "10^7");
  const cortes = lerCortes(ler("fracao_por_escala_10e7.txt"));
  if (cortes.length !== 9) throw new Error(`esperava 9 cortes, li ${cortes.length}`);

  const fx = (x, d = 6) => x.toFixed(d);
  const out = [];
  const p = (s = "") => out.push(s);

  // controle: a tabela cumulativa tem de devolver os inteiros das duas saidas da Fase 2
  const c6 = cortes.find((c) => c.corte === 1000000);
  const c7 = cortes.find((c) => c.corte === 10000000);
  if (c6.pi !== f6t.processados || c6.div !== f6t.divergem) throw new Error("corte 10^6 nao bate com saida_10e6");
  if (c7.pi !== f7t.processados || c7.div !== f7t.divergem) throw new Error("corte 10^7 nao bate com saida_10e7");
  p("== controle: corte 10^6 e 10^7 da tabela cumulativa == Fase 2 das duas saidas: OK ==");
  p();

  const n6 = f6t.processados, n7 = f7t.processados;
  const f0 = f6t.divergem / n6;
  const f7 = f7t.divergem / n7;
  const delta = f7 - f0;
  p("== A. a tolerancia em unidades de desvio binomial (Achado 2) ==");
  p(`   f(10^6) = ${f6t.divergem}/${n6} = ${fx(f0)}     f(10^7) = ${f7t.divergem}/${n7} = ${fx(f7)}`);
  p(`   diferenca = ${fx(delta)}     tolerancia = ${fx(TOL)}     tolerancia/diferenca = ${(TOL / delta).toFixed(2)}`);
  const sA = Math.sqrt((f0 * (1 - f0)) / n7);
  p(`   (i)  sigma de f(10^7) com a referencia tratada como constante: sqrt(f(1-f)/n7) = ${fx(sA)}`);
  p(`        tolerancia = ${(TOL / sA).toFixed(1)} sigma      diferenca observada = ${(delta / sA).toFixed(2)} sigma`);
  const sB = Math.sqrt(f0 * (1 - f0) * (1 / n6 - 1 / n7));
  p(`   (ii) sigma da DIFERENCA, amostras aninhadas (10^6 contido em 10^7): sqrt(f(1-f)(1/n6-1/n7)) = ${fx(sB)}`);
  p(`        tolerancia = ${(TOL / sB).toFixed(1)} sigma      diferenca observada = ${(delta / sB).toFixed(2)} sigma`);
  p(`   deriva de 10 sigma(ii) = ${fx(10 * sB)}: ${10 * sB < TOL ? "passaria" : "nao passaria"} pelo criterio`);
  p();

  p("== B. bandas disjuntas diferenciadas da tabela cumulativa (Achado 3) ==");
  p("   banda                      primos  DIVERGEM    fracao   afastamento  sigma_banda   z");
  let ant = { corte: 0, pi: 0, div: 0 };
  let maxAbs = 0, maxBanda = "", chi2 = 0;
  for (const c of cortes) {
    const n = c.pi - ant.pi, d = c.div - ant.div, f = d / n, dev = f - f0;
    const sb = Math.sqrt((f0 * (1 - f0)) / n), z = dev / sb;
    chi2 += z * z;
    const rot = `(${ant.corte}, ${c.corte}]`;
    if (Math.abs(dev) > maxAbs) { maxAbs = Math.abs(dev); maxBanda = rot; }
    p(`   ${rot.padEnd(24)} ${String(n).padStart(8)} ${String(d).padStart(9)}  ${fx(f)}  ${(dev >= 0 ? "+" : "") + fx(dev)}   ${fx(sb)}  ${(z >= 0 ? "+" : "") + z.toFixed(2)}`);
    ant = c;
  }
  p(`   afastamento maximo em banda disjunta: ${fx(maxAbs)} em ${maxBanda}; tolerancia/afastamento = ${(TOL / maxAbs).toFixed(1)}`);
  let maxCum = 0;
  for (const c of cortes) maxCum = Math.max(maxCum, Math.abs(c.div / c.pi - f0));
  p(`   afastamento maximo nos cortes CUMULATIVOS: ${fx(maxCum)}; razao banda/cumulativo = ${(maxAbs / maxCum).toFixed(1)}`);
  p(`   soma de z^2 nas 9 bandas contra f(10^6) = ${chi2.toFixed(2)} (referencia de escala: 9 graus de liberdade)`);
  p();

  p("== C. a perturbacao por representante, na unidade do criterio (Achado 2) ==");
  p(`   nenhum-candidato/processados, cornacchia: ${f6t.nenhumCandidato.fast}/${n6} = ${fx(f6t.nenhumCandidato.fast / n6)}`);
  p(`   nenhum-candidato/processados, eisenstein: ${NC_EIS_10E6}/${n6} = ${fx(NC_EIS_10E6 / n6)}   (RC-T-091, linha 119)`);
  p(`   deslocamento dessa COMPONENTE: ${fx((f6t.nenhumCandidato.fast - NC_EIS_10E6) / n6)}`);
  p(`   DIVERGEM/processados com eisenstein: NAO MEDIDO. RC-T-091 linha 122 registra ${PRIMOS_AP_DIFERENTE_EIS} primos`);
  p("   com a_p de FAST diferente conforme o representante, e esses podem mover o balde 1;");
  p("   supor balde 1 = 1 daria (6478+1)/78498 = " + fx((NC_EIS_10E6 + 1) / n6) + ", que e suposicao e nao medida.");
  p();

  p("== D. a taxa condicional de secao 6.3 (Achado 4) ==");
  for (const [rot, t] of [["10^6", f6t], ["10^7", f7t]]) {
    const naoInertes = t.processados - t.inerte.fast - t.guardaPequeno.fast - t.guardaMaReducao.fast;
    p(`   ${rot}: nao-inertes = ${t.processados} - ${t.inerte.fast} - ${t.guardaPequeno.fast} - ${t.guardaMaReducao.fast} = ${naoInertes};` +
      `  nenhum-candidato/nao-inertes = ${t.nenhumCandidato.fast}/${naoInertes} = ${fx(t.nenhumCandidato.fast / naoInertes)}`);
  }
  p(`   pontos da taxa condicional: 2;  pontos da fracao bruta (cortes): ${cortes.length}`);
  p();

  p("== E. OP-152 contra as duas tabelas desta outbox (mudanca de mundo b) ==");
  const t092 = { "10^6": f6t, "10^7": f7t };
  for (const o of OP152) {
    let linha = `   ${o.escala}: OP-152 ${o.falha}/${o.den} = ${fx(o.falha / o.den)}`;
    const t = t092[o.escala];
    if (t) {
      const falhaT = t.nenhumCandidato.fast; // decomp-falhou e ponto-falhou sao 0 nas duas tabelas
      linha += ` | T-092 nenhum-candidato FAST ${falhaT} (${falhaT === o.falha ? "IGUAL" : "DIFERENTE"})` +
        `, processados ${t.processados}, processados - den OP-152 = ${t.processados - o.den}` +
        `, guarda-pequeno ${t.guardaPequeno.fast}`;
    } else {
      linha += " | sem tabela T-092 nesta escala";
    }
    p(linha);
  }
  p("   (hipotese de leitura, nao medida: o denominador de OP-152 exclui os 2 primos da guarda-pequeno;");
  p("    m2_ec_psiE.cpp esta em Exclusoes do bundle, e a identidade da funcao nao e conferivel aqui)");
  p();

  p("== F. tempo do instrumento congelado em p <= 10^6 (mudanca que toca secoes 3 e 7.5) ==");
  const media = OP436_S.reduce((a, b) => a + b, 0) / OP436_S.length;
  p(`   RES-T-091 ${T091_S} s | RES-T-092 ${T092_S} s | OP-436 (2026-09-01) ${OP436_S.join(" / ")} s, media ${media.toFixed(1)} s`);
  p(`   RES-T-092 / media OP-436 = ${(T092_S / media).toFixed(1)}    media OP-436 / RES-T-091 = ${(media / T091_S).toFixed(3)}`);
  p(`   meia-amplitude das tres de OP-436 sobre a media: +-${((Math.max(...OP436_S) - Math.min(...OP436_S)) / 2 / media).toFixed(3)} (razao, nao porcentagem)`);
  return out;
}

module.exports = { TOL, NC_EIS_10E6, PRIMOS_AP_DIFERENTE_EIS, OP152, OP436_S, fase2, lerCortes, calcular };

if (require.main === module) {
  const dir = process.argv[2] || path.join(__dirname, "..", "tabelas");
  process.stdout.write(calcular(dir).join("\n") + "\n");
}

## research/tarefas/T-092/outbox/tabelas/errata_2026-09-10.txt

== controle: corte 10^6 e 10^7 da tabela cumulativa == Fase 2 das duas saidas: OK ==

== A. a tolerancia em unidades de desvio binomial (Achado 2) ==
   f(10^6) = 6590/78498 = 0.083951     f(10^7) = 56109/664579 = 0.084428
   diferenca = 0.000477     tolerancia = 0.010000     tolerancia/diferenca = 20.98
   (i)  sigma de f(10^7) com a referencia tratada como constante: sqrt(f(1-f)/n7) = 0.000340
        tolerancia = 29.4 sigma      diferenca observada = 1.40 sigma
   (ii) sigma da DIFERENCA, amostras aninhadas (10^6 contido em 10^7): sqrt(f(1-f)(1/n6-1/n7)) = 0.000929
        tolerancia = 10.8 sigma      diferenca observada = 0.51 sigma
   deriva de 10 sigma(ii) = 0.009295: passaria pelo criterio

== B. bandas disjuntas diferenciadas da tabela cumulativa (Achado 3) ==
   banda                      primos  DIVERGEM    fracao   afastamento  sigma_banda   z
   (0, 100000]                  9592       809  0.084341  +0.000390   0.002832  +0.14
   (100000, 200000]             8392       690  0.082221  -0.001730   0.003027  -0.57
   (200000, 500000]            23554      1957  0.083086  -0.000866   0.001807  -0.48
   (500000, 1000000]           36960      3134  0.084794  +0.000843   0.001442  +0.58
   (1000000, 2000000]          70435      5978  0.084873  +0.000921   0.001045  +0.88
   (2000000, 3000000]          67883      5770  0.084999  +0.001048   0.001064  +0.98
   (3000000, 5000000]         131697     11122  0.084451  +0.000500   0.000764  +0.65
   (5000000, 7000000]         128135     10791  0.084216  +0.000265   0.000775  +0.34
   (7000000, 10000000]        187931     15858  0.084382  +0.000431   0.000640  +0.67
   afastamento maximo em banda disjunta: 0.001730 em (100000, 200000]; tolerancia/afastamento = 5.8
   afastamento maximo nos cortes CUMULATIVOS: 0.000750; razao banda/cumulativo = 2.3
   soma de z^2 nas 9 bandas contra f(10^6) = 3.66 (referencia de escala: 9 graus de liberdade)

== C. a perturbacao por representante, na unidade do criterio (Achado 2) ==
   nenhum-candidato/processados, cornacchia: 6589/78498 = 0.083938
   nenhum-candidato/processados, eisenstein: 6478/78498 = 0.082524   (RC-T-091, linha 119)
   deslocamento dessa COMPONENTE: 0.001414
   DIVERGEM/processados com eisenstein: NAO MEDIDO. RC-T-091 linha 122 registra 1809 primos
   com a_p de FAST diferente conforme o representante, e esses podem mover o balde 1;
   supor balde 1 = 1 daria (6478+1)/78498 = 0.082537, que e suposicao e nao medida.

== D. a taxa condicional de secao 6.3 (Achado 4) ==
   10^6: nao-inertes = 78498 - 39265 - 2 - 1 = 39230;  nenhum-candidato/nao-inertes = 6589/39230 = 0.167958
   10^7: nao-inertes = 664579 - 332383 - 2 - 1 = 332193;  nenhum-candidato/nao-inertes = 56108/332193 = 0.168902
   pontos da taxa condicional: 2;  pontos da fracao bruta (cortes): 9

== E. OP-152 contra as duas tabelas desta outbox (mudanca de mundo b) ==
   10^6: OP-152 6589/78496 = 0.083941 | T-092 nenhum-candidato FAST 6589 (IGUAL), processados 78498, processados - den OP-152 = 2, guarda-pequeno 2
   10^7: OP-152 56108/664577 = 0.084427 | T-092 nenhum-candidato FAST 56108 (IGUAL), processados 664579, processados - den OP-152 = 2, guarda-pequeno 2
   10^8: OP-152 486644/5761453 = 0.084465 | sem tabela T-092 nesta escala
   (hipotese de leitura, nao medida: o denominador de OP-152 exclui os 2 primos da guarda-pequeno;
    m2_ec_psiE.cpp esta em Exclusoes do bundle, e a identidade da funcao nao e conferivel aqui)

== F. tempo do instrumento congelado em p <= 10^6 (mudanca que toca secoes 3 e 7.5) ==
   RES-T-091 50.8 s | RES-T-092 538.7 s | OP-436 (2026-09-01) 55.1 / 53.6 / 57.3 s, media 55.3 s
   RES-T-092 / media OP-436 = 9.7    media OP-436 / RES-T-091 = 1.089
   meia-amplitude das tres de OP-436 sobre a media: +-0.033 (razao, nao porcentagem)

## research/tarefas/T-092/outbox/tabelas/fracao_por_escala_10e7.txt

-- Fase 0: verificacao contra tabela conhecida --
   pi(10^4)   obtido 1229      tabelado 1229      OK
   pi(10^5)   obtido 9592      tabelado 9592      OK
   pi(10^6)   obtido 78498     tabelado 78498     OK
   pi(10^7)   obtido 664579    tabelado 664579    OK
   crivo conferido. 664579 primos em [2,10000000]

-- fracao de divergencia por corte, sobre 56109 linhas de C:/Users/guilh/AppData/Local/Temp/claude/C--Users-guilh/9e00e0eb-2db2-4d5c-8141-147e77c4df25/scratchpad/run7/divergencias.csv --
   (a fracao e DIVERGEM / primos processados, a MESMA grandeza do criterio de morte)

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

   base de T-091 (p <= 10^6): 6590/78498 = 0.083951
   tolerancia do criterio de morte: 0.010000

## research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt

=== T-091 - divergencia entre os dois motores de a_p ===
faixa: p <= 1000000   |   oraculo de referencia ate p <= 100000

-- Fase 0: verificacao contra tabela conhecida --
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    obtido 78498      tabelado 78498      OK
   crivo conferido. 78498 primos em [2,1000000]

-- Fase 1: oraculo independente (contagem de pontos por definicao) --
   [!] FAST != oraculo em p=181 e NAO e o pulo de c[1] : ap_fast=26 ap_ref=-26 c[]={19,-19,26,-26,7,-7} (s,t)=(4,11) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=181 : ap_det=26  ap_ref=-26  ap_fast=26  (s,t)=(4,11) nr=2 Px=2 caminho=ok
   [!] FAST != oraculo em p=11833 e NAO e o pulo de c[1] : ap_fast=122 ap_ref=-122 c[]={217,-217,122,-122,-95,95} (s,t)=(104,9) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=11833 : ap_det=122  ap_ref=-122  ap_fast=122  (s,t)=(9,104) nr=2 Px=1 caminho=ok
   [!] DETRENDED != oraculo em p=12721 : ap_det=-178  ap_ref=209  ap_fast=209  (s,t)=(49,80) nr=2 Px=1 caminho=ok
   [!] balde-1 em p=12721 : ap_fast=209  ap_det=-178  ap_ref=209  n_anula_fast=2 nr_det=2
   [!] DETRENDED != oraculo em p=28807 : ap_det=260  ap_ref=-260  ap_fast=260  (s,t)=(67,126) nr=2 Px=1 caminho=ok
   primos testados contra o oraculo: 9589  (2, 3 e 7 excluidos: curva singular)
   motor FAST      discorda do oraculo em 811 primos  (fracao 0.084576)
   motor DETRENDED discorda do oraculo em 4 primos  (fracao 0.000417)
   os dois errados no mesmo primo: 3
   devolveu 0 onde o a_p verdadeiro NAO e 0:  FAST 808   DETRENDED 0
   dos erros de FAST, quantos tinham a_p verdadeiro == c[1] = -(2s+t): 809

-- Fase 2: divergencia FAST x DETRENDED em p <= 1000000 --
   primos processados: 78498
   concordam (mesmo inteiro devolvido): 71908
   DIVERGEM (inteiro devolvido diferente): 6590   fracao 0.083951

   balde 1 - os dois nao-zero e diferentes ............. 1
   balde 2 - um devolve zero e o outro nao ............. 6589
   balde 3 - os dois devolvem zero por caminhos difs ... 0
   (baldes 1 e 2 somam a divergencia de VALOR; o balde 3 nao entra nela,
    porque o inteiro impresso e o mesmo - e divergencia de SIGNIFICADO)

   anatomia dos retornos, por caminho:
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

   violacoes de Hasse (|a_p| > 2*sqrt(p)):  FAST 0   DETRENDED 0
   primos com >1 candidato anulando o ponto: FAST 6   DETRENDED 6
   primos em que (s,t) difere entre os motores: 5677

-- Fase 3: efeito em mu = media de a_p/sqrt(p) sobre p <= 1000000 --
   denominador (todos os primos da faixa): 78498
   S2_fast      = 10089.403875      mu_fast      = 0.12853071
   S2_detrended = 195.187136      mu_detrended = 0.00248652
   diferenca absoluta   mu_det - mu_fast = -0.12604419
   diferenca relativa   (mu_det-mu_fast)/|mu_fast| = -0.980654
   drift total mu*pi(X):  fast 10089.4039   detrended 195.1871   dif -9894.2167
   ruido esperado sqrt(pi(X)) = 280.1749
   |dif de drift| / sqrt(pi(X)) = 35.314424

-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --
   primos em que o oraculo foi chamado: 6595 de 78498
   (chamado onde os dois discordam, ou onde >1 candidato anulou o ponto)
   nesses, DETRENDED errou 4   FAST errou 6592
   S2_oraculo   = 189.446416      mu_oraculo   = 0.00241339
   mu_fast      - mu_oraculo = +0.12611732   (relativo +52.257296)
   mu_detrended - mu_oraculo = +0.00007313   (relativo +0.030303)
   drift total mu*pi(X) oraculo = 189.4464
   erro de drift de FAST      / sqrt(pi(X)) = 35.334914
   erro de drift de DETRENDED / sqrt(pi(X)) = 0.020490

   linhas gravadas em divergencias.csv: 6590

tempo total: 538.7s

## research/tarefas/T-092/outbox/tabelas/saida_10e6_sem_oraculo.txt

=== T-091 - divergencia entre os dois motores de a_p ===
faixa: p <= 1000000   |   oraculo de referencia ate p <= 100000
oraculo na Fase 2: DESLIGADO acima de ORA_MAX - a Fase 4 NAO sera medida (ORA_MAX = 0)

-- Fase 0: verificacao contra tabela conhecida --
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    obtido 78498      tabelado 78498      OK
   pi(10^7)    n/a (fora da faixa rodada)
   crivo conferido. 78498 primos em [2,1000000]

-- Fase 1: oraculo independente (contagem de pontos por definicao) --
   [!] FAST != oraculo em p=181 e NAO e o pulo de c[1] : ap_fast=26 ap_ref=-26 c[]={19,-19,26,-26,7,-7} (s,t)=(4,11) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=181 : ap_det=26  ap_ref=-26  ap_fast=26  (s,t)=(4,11) nr=2 Px=2 caminho=ok
   [!] FAST != oraculo em p=11833 e NAO e o pulo de c[1] : ap_fast=122 ap_ref=-122 c[]={217,-217,122,-122,-95,95} (s,t)=(104,9) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=11833 : ap_det=122  ap_ref=-122  ap_fast=122  (s,t)=(9,104) nr=2 Px=1 caminho=ok
   [!] DETRENDED != oraculo em p=12721 : ap_det=-178  ap_ref=209  ap_fast=209  (s,t)=(49,80) nr=2 Px=1 caminho=ok
   [!] balde-1 em p=12721 : ap_fast=209  ap_det=-178  ap_ref=209  n_anula_fast=2 nr_det=2
   [!] DETRENDED != oraculo em p=28807 : ap_det=260  ap_ref=-260  ap_fast=260  (s,t)=(67,126) nr=2 Px=1 caminho=ok
   primos testados contra o oraculo: 9589  (2, 3 e 7 excluidos: curva singular)
   motor FAST      discorda do oraculo em 811 primos  (fracao 0.084576)
   motor DETRENDED discorda do oraculo em 4 primos  (fracao 0.000417)
   os dois errados no mesmo primo: 3
   devolveu 0 onde o a_p verdadeiro NAO e 0:  FAST 808   DETRENDED 0
   dos erros de FAST, quantos tinham a_p verdadeiro == c[1] = -(2s+t): 809

-- Fase 2: divergencia FAST x DETRENDED em p <= 1000000 --
   primos processados: 78498
   concordam (mesmo inteiro devolvido): 71908
   DIVERGEM (inteiro devolvido diferente): 6590   fracao 0.083951

   balde 1 - os dois nao-zero e diferentes ............. 1
   balde 2 - um devolve zero e o outro nao ............. 6589
   balde 3 - os dois devolvem zero por caminhos difs ... 0
   (baldes 1 e 2 somam a divergencia de VALOR; o balde 3 nao entra nela,
    porque o inteiro impresso e o mesmo - e divergencia de SIGNIFICADO)

   anatomia dos retornos, por caminho:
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

   violacoes de Hasse (|a_p| > 2*sqrt(p)):  FAST 0   DETRENDED 0
   primos com >1 candidato anulando o ponto: FAST 6   DETRENDED 6
   primos em que (s,t) difere entre os motores: 5677

-- Fase 3: efeito em mu = media de a_p/sqrt(p) sobre p <= 1000000 --
   denominador (todos os primos da faixa): 78498
   S2_fast      = 10089.403875      mu_fast      = 0.12853071
   S2_detrended = 195.187136      mu_detrended = 0.00248652
   diferenca absoluta   mu_det - mu_fast = -0.12604419
   diferenca relativa   (mu_det-mu_fast)/|mu_fast| = -0.980654
   drift total mu*pi(X):  fast 10089.4039   detrended 195.1871   dif -9894.2167
   ruido esperado sqrt(pi(X)) = 280.1749
   |dif de drift| / sqrt(pi(X)) = 35.314424

-- Fase 4: NAO MEDIDA nesta rodada --
   o oraculo da Fase 2 foi desligado (ORA_MAX = 0 < MAXP = 1000000).
   mu_oraculo, o erro de drift contra ground truth e a contagem de erros
   de cada motor contra o oraculo NAO foram medidos em p <= 1000000.
   Nenhuma coluna da Fase 4 desta rodada e comparavel com a de 10^6.

   linhas gravadas em divergencias.csv: 6590

tempo total: 24.0s

## research/tarefas/T-092/outbox/tabelas/saida_10e6_sem_oraculo_sem_fase1.txt

=== T-091 - divergencia entre os dois motores de a_p ===
faixa: p <= 1000000   |   oraculo de referencia ate p <= 2
oraculo na Fase 2: DESLIGADO acima de ORA_MAX - a Fase 4 NAO sera medida (ORA_MAX = 0)

-- Fase 0: verificacao contra tabela conhecida --
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    obtido 78498      tabelado 78498      OK
   pi(10^7)    n/a (fora da faixa rodada)
   crivo conferido. 78498 primos em [2,1000000]

-- Fase 1: oraculo independente (contagem de pontos por definicao) --
   primos testados contra o oraculo: 0  (2, 3 e 7 excluidos: curva singular)
   motor FAST      discorda do oraculo em 0 primos  (fracao 0.000000)
   motor DETRENDED discorda do oraculo em 0 primos  (fracao 0.000000)
   os dois errados no mesmo primo: 0
   devolveu 0 onde o a_p verdadeiro NAO e 0:  FAST 0   DETRENDED 0
   dos erros de FAST, quantos tinham a_p verdadeiro == c[1] = -(2s+t): 0

-- Fase 2: divergencia FAST x DETRENDED em p <= 1000000 --
   primos processados: 78498
   concordam (mesmo inteiro devolvido): 71908
   DIVERGEM (inteiro devolvido diferente): 6590   fracao 0.083951

   balde 1 - os dois nao-zero e diferentes ............. 1
   balde 2 - um devolve zero e o outro nao ............. 6589
   balde 3 - os dois devolvem zero por caminhos difs ... 0
   (baldes 1 e 2 somam a divergencia de VALOR; o balde 3 nao entra nela,
    porque o inteiro impresso e o mesmo - e divergencia de SIGNIFICADO)

   anatomia dos retornos, por caminho:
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

   violacoes de Hasse (|a_p| > 2*sqrt(p)):  FAST 0   DETRENDED 0
   primos com >1 candidato anulando o ponto: FAST 6   DETRENDED 6
   primos em que (s,t) difere entre os motores: 5677

-- Fase 3: efeito em mu = media de a_p/sqrt(p) sobre p <= 1000000 --
   denominador (todos os primos da faixa): 78498
   S2_fast      = 10089.403875      mu_fast      = 0.12853071
   S2_detrended = 195.187136      mu_detrended = 0.00248652
   diferenca absoluta   mu_det - mu_fast = -0.12604419
   diferenca relativa   (mu_det-mu_fast)/|mu_fast| = -0.980654
   drift total mu*pi(X):  fast 10089.4039   detrended 195.1871   dif -9894.2167
   ruido esperado sqrt(pi(X)) = 280.1749
   |dif de drift| / sqrt(pi(X)) = 35.314424

-- Fase 4: NAO MEDIDA nesta rodada --
   o oraculo da Fase 2 foi desligado (ORA_MAX = 0 < MAXP = 1000000).
   mu_oraculo, o erro de drift contra ground truth e a contagem de erros
   de cada motor contra o oraculo NAO foram medidos em p <= 1000000.
   Nenhuma coluna da Fase 4 desta rodada e comparavel com a de 10^6.

   linhas gravadas em divergencias.csv: 6590

tempo total: 11.5s

## research/tarefas/T-092/outbox/tabelas/saida_10e7.txt

=== T-091 - divergencia entre os dois motores de a_p ===
faixa: p <= 10000000   |   oraculo de referencia ate p <= 100000
oraculo na Fase 2: DESLIGADO acima de ORA_MAX - a Fase 4 NAO sera medida (ORA_MAX = 0)

-- Fase 0: verificacao contra tabela conhecida --
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    obtido 78498      tabelado 78498      OK
   pi(10^7)    obtido 664579     tabelado 664579     OK
   crivo conferido. 664579 primos em [2,10000000]

-- Fase 1: oraculo independente (contagem de pontos por definicao) --
   [!] FAST != oraculo em p=181 e NAO e o pulo de c[1] : ap_fast=26 ap_ref=-26 c[]={19,-19,26,-26,7,-7} (s,t)=(4,11) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=181 : ap_det=26  ap_ref=-26  ap_fast=26  (s,t)=(4,11) nr=2 Px=2 caminho=ok
   [!] FAST != oraculo em p=11833 e NAO e o pulo de c[1] : ap_fast=122 ap_ref=-122 c[]={217,-217,122,-122,-95,95} (s,t)=(104,9) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=11833 : ap_det=122  ap_ref=-122  ap_fast=122  (s,t)=(9,104) nr=2 Px=1 caminho=ok
   [!] DETRENDED != oraculo em p=12721 : ap_det=-178  ap_ref=209  ap_fast=209  (s,t)=(49,80) nr=2 Px=1 caminho=ok
   [!] balde-1 em p=12721 : ap_fast=209  ap_det=-178  ap_ref=209  n_anula_fast=2 nr_det=2
   [!] DETRENDED != oraculo em p=28807 : ap_det=260  ap_ref=-260  ap_fast=260  (s,t)=(67,126) nr=2 Px=1 caminho=ok
   primos testados contra o oraculo: 9589  (2, 3 e 7 excluidos: curva singular)
   motor FAST      discorda do oraculo em 811 primos  (fracao 0.084576)
   motor DETRENDED discorda do oraculo em 4 primos  (fracao 0.000417)
   os dois errados no mesmo primo: 3
   devolveu 0 onde o a_p verdadeiro NAO e 0:  FAST 808   DETRENDED 0
   dos erros de FAST, quantos tinham a_p verdadeiro == c[1] = -(2s+t): 809

-- Fase 2: divergencia FAST x DETRENDED em p <= 10000000 --
   primos processados: 664579
   concordam (mesmo inteiro devolvido): 608470
   DIVERGEM (inteiro devolvido diferente): 56109   fracao 0.084428

   balde 1 - os dois nao-zero e diferentes ............. 1
   balde 2 - um devolve zero e o outro nao ............. 56108
   balde 3 - os dois devolvem zero por caminhos difs ... 0
   (baldes 1 e 2 somam a divergencia de VALOR; o balde 3 nao entra nela,
    porque o inteiro impresso e o mesmo - e divergencia de SIGNIFICADO)

   anatomia dos retornos, por caminho:
   caminho                      FAST    DETRENDED
   inerte(p%3==2)             332383       332383
   guarda-pequeno                  2            2
   guarda-ma-reducao               1            1
   decomp-falhou                   0            0
   ponto-falhou                    0            0
   nenhum-candidato            56108            0
   zero-como-sucesso               0            0
   ok                         276085       332193

   soma dos 5 caminhos de FALHA de OP-288 (exclui inerte e ok):
     FAST      56111
     DETRENDED 3

   violacoes de Hasse (|a_p| > 2*sqrt(p)):  FAST 0   DETRENDED 0
   primos com >1 candidato anulando o ponto: FAST 8   DETRENDED 8
   primos em que (s,t) difere entre os motores: 47065

-- Fase 3: efeito em mu = media de a_p/sqrt(p) sobre p <= 10000000 --
   denominador (todos os primos da faixa): 664579
   S2_fast      = 83536.662812      mu_fast      = 0.12569862
   S2_detrended = -483.587601      mu_detrended = -0.00072766
   diferenca absoluta   mu_det - mu_fast = -0.12642628
   diferenca relativa   (mu_det-mu_fast)/|mu_fast| = -1.005789
   drift total mu*pi(X):  fast 83536.6628   detrended -483.5876   dif -84020.2504
   ruido esperado sqrt(pi(X)) = 815.2171
   |dif de drift| / sqrt(pi(X)) = 103.064871

-- Fase 4: NAO MEDIDA nesta rodada --
   o oraculo da Fase 2 foi desligado (ORA_MAX = 0 < MAXP = 10000000).
   mu_oraculo, o erro de drift contra ground truth e a contagem de erros
   de cada motor contra o oraculo NAO foram medidos em p <= 10000000.
   Nenhuma coluna da Fase 4 desta rodada e comparavel com a de 10^6.

   linhas gravadas em divergencias.csv: 56109

tempo total: 213.9s

## research/tarefas/T-092/outbox/tabelas/saida_3e5_congelado.txt

=== T-091 - divergencia entre os dois motores de a_p ===
faixa: p <= 300000   |   oraculo de referencia ate p <= 100000

-- Fase 0: verificacao contra tabela conhecida --
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    n/a (fora da faixa rodada)
   crivo conferido. 25997 primos em [2,300000]

-- Fase 1: oraculo independente (contagem de pontos por definicao) --
   [!] FAST != oraculo em p=181 e NAO e o pulo de c[1] : ap_fast=26 ap_ref=-26 c[]={19,-19,26,-26,7,-7} (s,t)=(4,11) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=181 : ap_det=26  ap_ref=-26  ap_fast=26  (s,t)=(4,11) nr=2 Px=2 caminho=ok
   [!] FAST != oraculo em p=11833 e NAO e o pulo de c[1] : ap_fast=122 ap_ref=-122 c[]={217,-217,122,-122,-95,95} (s,t)=(104,9) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=11833 : ap_det=122  ap_ref=-122  ap_fast=122  (s,t)=(9,104) nr=2 Px=1 caminho=ok
   [!] DETRENDED != oraculo em p=12721 : ap_det=-178  ap_ref=209  ap_fast=209  (s,t)=(49,80) nr=2 Px=1 caminho=ok
   [!] balde-1 em p=12721 : ap_fast=209  ap_det=-178  ap_ref=209  n_anula_fast=2 nr_det=2
   [!] DETRENDED != oraculo em p=28807 : ap_det=260  ap_ref=-260  ap_fast=260  (s,t)=(67,126) nr=2 Px=1 caminho=ok
   primos testados contra o oraculo: 9589  (2, 3 e 7 excluidos: curva singular)
   motor FAST      discorda do oraculo em 811 primos  (fracao 0.084576)
   motor DETRENDED discorda do oraculo em 4 primos  (fracao 0.000417)
   os dois errados no mesmo primo: 3
   devolveu 0 onde o a_p verdadeiro NAO e 0:  FAST 808   DETRENDED 0
   dos erros de FAST, quantos tinham a_p verdadeiro == c[1] = -(2s+t): 809

-- Fase 2: divergencia FAST x DETRENDED em p <= 300000 --
   primos processados: 25997
   concordam (mesmo inteiro devolvido): 23836
   DIVERGEM (inteiro devolvido diferente): 2161   fracao 0.083125

   balde 1 - os dois nao-zero e diferentes ............. 1
   balde 2 - um devolve zero e o outro nao ............. 2160
   balde 3 - os dois devolvem zero por caminhos difs ... 0
   (baldes 1 e 2 somam a divergencia de VALOR; o balde 3 nao entra nela,
    porque o inteiro impresso e o mesmo - e divergencia de SIGNIFICADO)

   anatomia dos retornos, por caminho:
   caminho                      FAST    DETRENDED
   inerte(p%3==2)              13025        13025
   guarda-pequeno                  2            2
   guarda-ma-reducao               1            1
   decomp-falhou                   0            0
   ponto-falhou                    0            0
   nenhum-candidato             2160            0
   zero-como-sucesso               0            0
   ok                          10809        12969

   soma dos 5 caminhos de FALHA de OP-288 (exclui inerte e ok):
     FAST      2163
     DETRENDED 3

   violacoes de Hasse (|a_p| > 2*sqrt(p)):  FAST 0   DETRENDED 0
   primos com >1 candidato anulando o ponto: FAST 6   DETRENDED 6
   primos em que (s,t) difere entre os motores: 1879

-- Fase 3: efeito em mu = media de a_p/sqrt(p) sobre p <= 300000 --
   denominador (todos os primos da faixa): 25997
   S2_fast      = 3490.342295      mu_fast      = 0.13425943
   S2_detrended = 255.850186      mu_detrended = 0.00984153
   diferenca absoluta   mu_det - mu_fast = -0.12441790
   diferenca relativa   (mu_det-mu_fast)/|mu_fast| = -0.926698
   drift total mu*pi(X):  fast 3490.3423   detrended 255.8502   dif -3234.4921
   ruido esperado sqrt(pi(X)) = 161.2359
   |dif de drift| / sqrt(pi(X)) = 20.060626

-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --
   primos em que o oraculo foi chamado: 2166 de 25997
   (chamado onde os dois discordam, ou onde >1 candidato anulou o ponto)
   nesses, DETRENDED errou 4   FAST errou 2163
   S2_oraculo   = 250.109466      mu_oraculo   = 0.00962070
   mu_fast      - mu_oraculo = +0.12463872   (relativo +12.955259)
   mu_detrended - mu_oraculo = +0.00022082   (relativo +0.022953)
   drift total mu*pi(X) oraculo = 250.1095
   erro de drift de FAST      / sqrt(pi(X)) = 20.096230
   erro de drift de DETRENDED / sqrt(pi(X)) = 0.035604

   linhas gravadas em divergencias.csv: 2161

tempo total: 20.3s

## research/tarefas/T-092/outbox/tabelas/saida_3e5_escala.txt

=== T-091 - divergencia entre os dois motores de a_p ===
faixa: p <= 300000   |   oraculo de referencia ate p <= 100000
oraculo na Fase 2: LIGADO na faixa inteira (ORA_MAX = 300000)

-- Fase 0: verificacao contra tabela conhecida --
   pi(10^4)    obtido 1229       tabelado 1229       OK
   pi(10^5)    obtido 9592       tabelado 9592       OK
   pi(10^6)    n/a (fora da faixa rodada)
   pi(10^7)    n/a (fora da faixa rodada)
   crivo conferido. 25997 primos em [2,300000]

-- Fase 1: oraculo independente (contagem de pontos por definicao) --
   [!] FAST != oraculo em p=181 e NAO e o pulo de c[1] : ap_fast=26 ap_ref=-26 c[]={19,-19,26,-26,7,-7} (s,t)=(4,11) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=181 : ap_det=26  ap_ref=-26  ap_fast=26  (s,t)=(4,11) nr=2 Px=2 caminho=ok
   [!] FAST != oraculo em p=11833 e NAO e o pulo de c[1] : ap_fast=122 ap_ref=-122 c[]={217,-217,122,-122,-95,95} (s,t)=(104,9) n_anula=2 idx_dev=2 caminho=ok
   [!] DETRENDED != oraculo em p=11833 : ap_det=122  ap_ref=-122  ap_fast=122  (s,t)=(9,104) nr=2 Px=1 caminho=ok
   [!] DETRENDED != oraculo em p=12721 : ap_det=-178  ap_ref=209  ap_fast=209  (s,t)=(49,80) nr=2 Px=1 caminho=ok
   [!] balde-1 em p=12721 : ap_fast=209  ap_det=-178  ap_ref=209  n_anula_fast=2 nr_det=2
   [!] DETRENDED != oraculo em p=28807 : ap_det=260  ap_ref=-260  ap_fast=260  (s,t)=(67,126) nr=2 Px=1 caminho=ok
   primos testados contra o oraculo: 9589  (2, 3 e 7 excluidos: curva singular)
   motor FAST      discorda do oraculo em 811 primos  (fracao 0.084576)
   motor DETRENDED discorda do oraculo em 4 primos  (fracao 0.000417)
   os dois errados no mesmo primo: 3
   devolveu 0 onde o a_p verdadeiro NAO e 0:  FAST 808   DETRENDED 0
   dos erros de FAST, quantos tinham a_p verdadeiro == c[1] = -(2s+t): 809

-- Fase 2: divergencia FAST x DETRENDED em p <= 300000 --
   primos processados: 25997
   concordam (mesmo inteiro devolvido): 23836
   DIVERGEM (inteiro devolvido diferente): 2161   fracao 0.083125

   balde 1 - os dois nao-zero e diferentes ............. 1
   balde 2 - um devolve zero e o outro nao ............. 2160
   balde 3 - os dois devolvem zero por caminhos difs ... 0
   (baldes 1 e 2 somam a divergencia de VALOR; o balde 3 nao entra nela,
    porque o inteiro impresso e o mesmo - e divergencia de SIGNIFICADO)

   anatomia dos retornos, por caminho:
   caminho                      FAST    DETRENDED
   inerte(p%3==2)              13025        13025
   guarda-pequeno                  2            2
   guarda-ma-reducao               1            1
   decomp-falhou                   0            0
   ponto-falhou                    0            0
   nenhum-candidato             2160            0
   zero-como-sucesso               0            0
   ok                          10809        12969

   soma dos 5 caminhos de FALHA de OP-288 (exclui inerte e ok):
     FAST      2163
     DETRENDED 3

   violacoes de Hasse (|a_p| > 2*sqrt(p)):  FAST 0   DETRENDED 0
   primos com >1 candidato anulando o ponto: FAST 6   DETRENDED 6
   primos em que (s,t) difere entre os motores: 1879

-- Fase 3: efeito em mu = media de a_p/sqrt(p) sobre p <= 300000 --
   denominador (todos os primos da faixa): 25997
   S2_fast      = 3490.342295      mu_fast      = 0.13425943
   S2_detrended = 255.850186      mu_detrended = 0.00984153
   diferenca absoluta   mu_det - mu_fast = -0.12441790
   diferenca relativa   (mu_det-mu_fast)/|mu_fast| = -0.926698
   drift total mu*pi(X):  fast 3490.3423   detrended 255.8502   dif -3234.4921
   ruido esperado sqrt(pi(X)) = 161.2359
   |dif de drift| / sqrt(pi(X)) = 20.060626

-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --
   primos em que o oraculo foi chamado: 2166 de 25997
   (chamado onde os dois discordam, ou onde >1 candidato anulou o ponto)
   nesses, DETRENDED errou 4   FAST errou 2163
   S2_oraculo   = 250.109466      mu_oraculo   = 0.00962070
   mu_fast      - mu_oraculo = +0.12463872   (relativo +12.955259)
   mu_detrended - mu_oraculo = +0.00022082   (relativo +0.022953)
   drift total mu*pi(X) oraculo = 250.1095
   erro de drift de FAST      / sqrt(pi(X)) = 20.096230
   erro de drift de DETRENDED / sqrt(pi(X)) = 0.035604

   linhas gravadas em divergencias.csv: 2161

tempo total: 18.0s
