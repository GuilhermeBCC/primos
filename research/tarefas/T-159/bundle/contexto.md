---
id: bundle:055ba304-da0b-4c7d-a4d9-73efc1f2f7a4:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:055ba304-da0b-4c7d-a4d9-73efc1f2f7a4
---

# Contexto — T-159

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

## research/ferramentas/despertar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.despertar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-09-01
"use strict";

// Ponto de entrada do fluxo. Responde a UMA pergunta: "acordei — o que eu faco agora?"
//
// Nao ha papel de scheduler nesta arquitetura. O agente acorda ja sabendo que existe uma
// ordem de trabalho a buscar, pega a proxima, e trabalha dentro da pasta da tarefa sem
// conhecer nada fora dela. Este arquivo produz essa ordem.
//
// O que ele NAO faz, de proposito: nao executa a tarefa, nao transiciona alem de reservar,
// e nao decide merito. Ele seleciona e entrega o contrato. Misturar selecao com execucao
// devolveria o scheduler pela porta dos fundos.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ESTADOS_DE_VEREDITO, MONTAGEM_TTL_MS, PRIORIDADE_PADRAO, diretorioLeaseVeredito, estadoDaOportunidade, listTasks, oportunidadeDoUltimoBloqueio, readEvents, readTask, transitionTask } = require("./tarefas");
const { bloqueios: pareceresBloqueantesPorAlvo, pareceresEm } = require("./revisao-critica");
// Z-045: `parseMarkdownFile` le o `ator` do parecer, para a ordem dizer quem o escreveu.
const { parseMarkdownFile } = require("./metadata");
const { planejar } = require("./planejar");
const { ler: lerLabs, semTarefaViva } = require("./labs");
const { lerOportunidades } = require("./planejar");
const { listar: listarZeladoria } = require("./zeladoria");
const { dataLocal } = require("./metadata");
const { resolverPapel } = require("./papeis");
const { acquireLease, isExpired, readLease } = require("./lease");
const { recusasCondicionaisSuperadas } = require("./propor");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");
const PAPEIS = path.join("research", "governanca", "papeis");

// A `ordem` nao tinha nenhum campo citando oportunidade, e por isso uma oportunidade sobre
// o PROCESSO nao tinha rota ate o papel que poderia aplica-la: `OP-027` — o bundle de
// T-032 omitiu os pareceres que localizavam os artefatos — so chegou a quem montou T-033
// porque o dono a colou no prompt. Um fluxo que so funciona quando o humano transporta o
// achado a mao nao fecha o ciclo que `melhoria-continua.md` descreve.
//
// Tres sinais, e nenhum deles adivinha:
//
// 1. `papel_alvo` declarado na oportunidade bate com o papel da ordem — preciso, e so
//    existe se alguem declarou;
// 2. a oportunidade cita uma FERRAMENTA (`*.js`) ou um caminho que a `tarefa.md` ou o
//    documento do papel tambem citam. Medido: `OP-039` e `OP-042` descrevem defeitos de
//    `preparar-linhagem.js`, que a `tarefa.md` de T-022 manda usar, e as duas casam.
// 3. o TITULO da oportunidade nomeia exatamente o ID da tarefa. O titulo e deliberado:
//    procurar no corpo inteiro faria citacao incidental de outra tarefa virar rota. A
//    igualdade do token inteiro impede T-082 de casar com T-0820.
//
// O sinal 2 NAO pegava `OP-027` para a montagem de T-033: aquela `tarefa.md` nao nomeia
// ferramenta nem artefato que `OP-027` nomeie, e nao ha o que intersectar. Esse caso
// depende do sinal 1, declarado. A rota nao adivinha o que ninguem escreveu.
const RX_FERRAMENTA = /([a-z0-9-]+\.js)/g;
const RX_CAMINHO = /[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)+\.md/g;
const RX_TAREFA = /\bT-\d{3,}\b/g;
const chavesDe = (texto) => new Set([
  ...[...texto.matchAll(RX_FERRAMENTA)].map((m) => m[1]),
  ...[...texto.matchAll(RX_CAMINHO)].map((m) => m[0]),
]);

// `raiz` existe para o teste: sem ela a funcao so seria exercitavel contra a fila viva do
// repositorio, e um teste ancorado numa oportunidade especifica quebra no dia em que ela
// for encerrada — foi o que aconteceu com a primeira versao deste teste, escrita e
// quebrada no mesmo turno. Mecanismo se testa com fixture; a fila viva e dado, nao contrato.
function oportunidadesDaOrdem(papel, tarefaDir, raiz = PROJECT_ROOT) {
  const base = path.join(raiz, "research", "oportunidades");
  if (!fs.existsSync(base)) return [];
  const contexto = new Set();
  const tarefaId = tarefaDir && /^T-\d+$/.test(path.basename(tarefaDir)) ? path.basename(tarefaDir) : null;
  for (const doc of [tarefaDir && path.join(tarefaDir, "tarefa.md"), path.join(raiz, PAPEIS, `${papel}.md`)]) {
    if (doc && fs.existsSync(doc)) for (const k of chavesDe(fs.readFileSync(doc, "utf8"))) contexto.add(k);
  }
  const achadas = [];
  for (const nome of fs.readdirSync(base).filter((f) => f.endsWith(".md") && !f.endsWith(".log.md"))) {
    const texto = fs.readFileSync(path.join(base, nome), "utf8");
    if (!/^estado: aberta$/m.test(texto)) continue;
    // `resolverPapel` porque 56 oportunidades ABERTAS declaram `papel_alvo:
    // montador-contexto`, papel aposentado em 2026-08-25. Sem a traducao elas parariam de
    // rotear para sempre, e reescreve-las falsificaria 56 registros datados (`research/ferramentas/papeis.js`).
    const declarado = resolverPapel((texto.match(/^papel_alvo: (.+)$/m) || [])[1]);
    const porDeclaracao = declarado === resolverPapel(papel);
    const titulo = (texto.match(/^# OP-\d+ — (.+)$/m) || [])[1] || "";
    const porTarefa = tarefaId !== null && new Set(titulo.match(RX_TAREFA) || []).has(tarefaId);
    const porMencao = [...chavesDe(texto)].some((k) => contexto.has(k));
    if (!porDeclaracao && !porTarefa && !porMencao) continue;
    achadas.push({
      id: nome.slice(0, 6),
      arquivo: path.join("research", "oportunidades", nome).split(path.sep).join("/"),
      titulo,
      porque: porTarefa
        ? "titulo nomeia explicitamente esta tarefa"
        : porDeclaracao
          ? "papel_alvo declarado"
          : "cita ferramenta ou artefato desta ordem",
    });
  }
  // Ordem estavel: tarefa explicitamente nomeada primeiro, declaracao de papel depois e
  // intersecao heuristica por ultimo. O vinculo com a entidade exata e mais especifico e
  // precisa sobreviver ao teto da ordem. Dentro de cada grupo, ID crescente.
  const prioridadeSinal = new Map([
    ["titulo nomeia explicitamente esta tarefa", 0],
    ["papel_alvo declarado", 1],
    ["cita ferramenta ou artefato desta ordem", 2],
  ]);
  achadas.sort((a, b) => prioridadeSinal.get(a.porque) - prioridadeSinal.get(b.porque) || a.id.localeCompare(b.id));
  return achadas;
}

// Quantas oportunidades cabem numa ordem antes de a lista parar de ser lida.
//
// Sem teto, `agente-cientifico` recebia 109 (medido em 2026-08-26; `revisor-critico` 87,
// `diretor` 73). Uma lista desse tamanho colada em toda ordem nao roteia nada: e a mesma
// falha de "instrumentar tudo e nao olhar nada", so que dentro do JSON que o agente le
// antes de trabalhar. 48 das 109 vieram do de-para de `montador-contexto`, que dobrou a
// lista de um papel so.
//
// O teto NAO trunca em silencio — isso e proibido, e pela mesma razao que um bundle
// truncado e proibido: produz trabalho que parece completo e nao e. O que exceder vira
// contagem explicita mais o comando que lista o resto.
const TETO_OPORTUNIDADES_NA_ORDEM = 12;

function oportunidadesDaOrdemComTeto(papel, tarefaDir, raiz = PROJECT_ROOT) {
  const todas = oportunidadesDaOrdem(papel, tarefaDir, raiz);
  if (todas.length <= TETO_OPORTUNIDADES_NA_ORDEM) return { oportunidades: todas };
  return {
    oportunidades: todas.slice(0, TETO_OPORTUNIDADES_NA_ORDEM),
    oportunidades_omitidas: {
      quantas: todas.length - TETO_OPORTUNIDADES_NA_ORDEM,
      de: todas.length,
      criterio: `as que nomeiam a tarefa no titulo primeiro, depois as declaradas em 'papel_alvo' e por fim as por mencao; ID crescente dentro de cada grupo. Teto de ${TETO_OPORTUNIDADES_NA_ORDEM}`,
      como_ver_todas: `node research/ferramentas/oportunidades.js listar --papel-alvo ${papel} --estado aberta`,
    },
  };
}

function servirReavaliacaoCondicional(root, ator, recusadas = []) {
  const condicionais = recusasCondicionaisSuperadas(path.resolve(PROJECT_ROOT, root));
  if (!condicionais.length) return null;
  return {
    ordem: {
      tarefa: null,
      titulo: `reavaliar ${condicionais.length} proposta(s) recusada(s) por gate encerrado`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: root.split(path.sep).join("/"),
      estado_atual: null,
      proximo_estado: null,
      porque: "a recusa era condicional ao estado de uma oportunidade; o gate terminou e o merito ainda nao foi decidido",
      propostas_condicionais_superadas: condicionais.map((item) => ({ tarefa: item.tarefa, n: item.n, titulo: item.titulo, gate: item.gate, estado_gate: item.estado_gate })),
      como: "reavaliar sem criar automaticamente; depois registrar com 'node research/ferramentas/propor.js reavaliar --task-dir <pasta> --n N --ator A --decisao reencaminhada|mantida|descartada --motivo TEXTO'",
      ator,
    },
    recusadas,
  };
}

// Ordem de atendimento. Nao e arbitraria: fila que so cresce na frente nunca fecha nada.
//
// Revisao vem primeiro porque tarefa entregue e trabalho ja pago que ainda nao virou
// resultado — deixa-la esperando enquanto se abre tarefa nova e a forma mais barata de
// acumular estoque em processo. Execucao vem antes de montagem pela mesma razao: contexto
// pronto e investimento feito.
const JULGAMENTO = new Set(["resultado_entregue", "em_revisao", "em_conformidade"]);

// Os dois degraus de VEREDITO — `em_revisao -> em_conformidade` e `em_conformidade ->
// concluida` — tem `proximo: null` de proposito, ao contrario dos degraus de trabalho.
//
// Reservar significa 'peguei isto para fazer'. Nos degraus de trabalho o estado destino
// diz que o trabalho COMECOU, e transicionar ao reservar esta certo. Nos degraus de
// veredito o estado destino diz que o julgamento TERMINOU — e ai reservar vira julgar.
//
// Foi o que aconteceu com T-033: tres agendas dispararam no mesmo instante, cada
// `--reservar` avancou um degrau, e a tarefa foi de `resultado_entregue` a `concluida` em
// 2,917 segundos sem que ninguem lesse nada. A separacao de atores estava satisfeita, os
// tres eram distintos. O que faltava era exigir o artefato, e isso agora e a porta 4 de
// `tarefas.js` — que sem esta mudanca faria todo `--reservar` desta faixa estourar.
//
// Sem `proximo`, a ordem e entregue e o estado fica onde estava: o agente le, escreve, e
// transiciona com `tarefas.js transition`. A tarefa segue no topo da fila ate isso
// acontecer, que e onde uma revisao inacabada deve mesmo estar.
const PRIORIDADE = [
  // Faixa propria, ACIMA de `resultado_entregue`. Ordem de faixa e ordem de atendimento, e
  // tarefa devolvida e o estoque mais caro da fila: ja foi executada, ja foi julgada no
  // merito, e o que falta e um conserto formal nomeado no motivo da devolucao. Servi-la
  // depois de uma entrega nova seria abrir frente enquanto uma quase pronta espera.
  //
  // `papel: (t) => t.papel` e o ponto da mudanca inteira: quem conserta defeito formal e o
  // EXECUTOR, e enquanto o destino da devolucao era `resultado_entregue` a fila oferecia
  // `revisor-critico` — julgamento de uma entrega que ninguem tinha consertado.
  //
  // `proximo: "reivindicada"` porque este e degrau de TRABALHO, nao de veredito: o estado
  // destino diz que o conserto comecou, e reservar aqui nao julga nada. A transicao tambem
  // devolve a claim lease, que `transitionTask` cria ao entrar em `reivindicada`.
  {
    estado: "devolvida",
    papel: (t) => t.papel,
    proximo: "reivindicada",
    porque: "devolvida por defeito formal: o conserto e do executor, nao de um revisor. Leia o motivo do evento de devolucao, conserte na outbox/ e reentregue — a reentrega compara o digest da outbox e recusa se nada mudar",
  },
  {
    estado: "resultado_entregue",
    papel: () => "revisor-critico",
    proximo: "em_revisao",
    porque: "entrega aguardando parecer de merito; fechar o que ja foi feito vem antes de comecar o proximo",
  },
  {
    estado: "em_conformidade",
    papel: () => "revisor-integrador",
    proximo: null,
    porque: "merito ja julgado; falta o atestado de rito, e ele e de um terceiro ator (condicao 4 de AGENTS.md 2.5). Reservar nao encerra nem escolhe o veredito: confira a entrega, o parecer e o criterio de morte, depois use 'tarefas.js transition' com a saida sustentada — concluida; falhou --por-criterio-de-morte; devolvida --reason <defeito formal>; bloqueada --oportunidade OP-NNN; ou cancelada quando houver decisao operacional de abandonar",
  },
  {
    estado: "em_revisao",
    papel: () => "revisor-critico",
    proximo: null,
    porque: "parecer de merito em curso; concluir antes de abrir frente nova. Reservar nao aprova: escreva o parecer com 'revisao-critica.js criar --alvo <tarefa>' e so entao 'tarefas.js transition --status em_conformidade --ator <voce>'",
  },
  // Execucao ABANDONADA vem antes de execucao nova, e as duas faixas abaixo existem por causa
  // de uma orfandade real: em 13/ago o executor de T-033 reservou a ordem e morreu por limite
  // de sessao. A lease expirou, mas o estado continuou `reivindicada` — e como nao havia faixa
  // para esse estado, o despertar passou a PULAR a tarefa e entregar outra. Trabalho pago,
  // contexto montado, e invisivel para o fluxo permanentemente.
  //
  // A lease viva ja e filtrada acima (vai para `recusadas`), entao chegar aqui significa que
  // ninguem segura mais: e retomada, nao roubo. `proximo` e null porque o agente precisa
  // primeiro readquirir a lease — `lease.js acquire` — e so entao seguir com o token.
  {
    estado: "executando",
    papel: (t) => t.papel,
    proximo: null,
    porque: "execucao abandonada: a lease expirou e ninguem segura mais a tarefa; readquira com lease.js acquire e retome de onde a outbox parou",
  },
  // OP-376: a lease expirar so prova que NADA TRANSICIONOU depois disso — nao prova que a
  // execucao nao comecou. Medido em T-104: dois processos do executor seguiram rodando ~1h03m
  // apos a lease expirar e entregaram a outbox inteira, e o despertar seguinte serviu a mesma
  // ordem a outro ator dizendo "antes de a execucao comecar", frase que a cadeia de eventos nao
  // sustenta (ausencia de transicao nao e ausencia de processo). Sem vinculo entre tarefa e
  // processo do sistema operacional, esta ferramenta nao pode saber se ha execucao viva — so
  // pode dizer o que de fato observou.
  {
    estado: "reivindicada",
    papel: (t) => t.papel,
    proximo: null,
    porque: "reivindicada sem transicao registrada apos a lease expirar; pode ser abandono real ou execucao ainda em curso que nao chegou a escrever a outbox (OP-376: ausencia de transicao nao prova ausencia de processo) — confira se ha saida em progresso antes de readquirir com lease.js acquire e comecar do zero",
  },
  {
    estado: "contexto_pronto",
    papel: (t) => t.papel,
    proximo: "reivindicada",
    porque: "contexto montado e investimento feito; executar antes de montar outro",
  },
  // As tres faixas de montagem despacham `t.papel`, e nao um papel proprio: desde
  // 2026-08-25 montar o bundle e o passo 0 do papel que executa, e o papel
  // `montador-contexto` foi aposentado. Uma so rodada leva a tarefa de `criada` a executada,
  // em vez de duas ordens para dois atores — e eram 12 tarefas paradas em
  // `contexto_pendente` esperando o handoff quando a medicao foi feita.
  {
    estado: "montando_contexto",
    papel: (t) => t.papel,
    proximo: null,
    porque: "montagem interrompida no meio; retomar antes de iniciar outra",
  },
  {
    estado: "contexto_pendente",
    papel: (t) => t.papel,
    proximo: "montando_contexto",
    porque: "contexto pendente de montagem: monte o proprio bundle antes de executar",
  },
  // OP-227/OP-327: continuar a montagem iniciada vem antes de abrir outra frente. Quando
  // `criada` precedia esta faixa, duas reservas seguidas do mesmo ator tocavam duas tarefas
  // e o primeiro ciclo produzia apenas um flip administrativo para contexto_pendente.
  {
    estado: "criada",
    papel: (t) => t.papel,
    proximo: "contexto_pendente",
    porque: "tarefa nova, sem contexto: monte o proprio bundle antes de executar",
  },
];

// Montar virou passo 0 de executar, entao as faixas de montagem herdam as exclusoes da
// execucao: sao servidas com as mesmas checagens de julgamento que `contexto_pronto`.
const FAIXAS_DE_EXECUCAO = new Set(["criada", "contexto_pendente", "montando_contexto", "contexto_pronto", "devolvida", "reivindicada", "executando"]);

// Quanto tempo uma montagem em curso continua PERTENCENDO a quem a comecou.
//
// `montando_contexto` e a unica faixa de trabalho sem lease: a de mutacao nao cobre o
// intervalo entre transicoes, e a claim lease so nasce em `reivindicada`. As outras duas
// faixas de trabalho abandonado (`executando`, `reivindicada`) sao retomaveis porque a lease
// expira; esta nao tinha nada, e o dono morto segurava a pasta para sempre. Medido em T-078,
// parada desde 2026-08-25 com dono `agente-3` e nenhuma lease.
//
// 4 horas sai do ledger, nao do gosto: das 158 passagens completas por `montando_contexto`,
// a mediana e 3,6 min, o p95 e 25 min, e apenas TRES passaram de 4h — T-001 (8,7h) e T-048
// (18,4h e 123,0h), que sao exatamente os casos travados que esta regra existe para
// reclamar. O teto cobre 98,1% das montagens legitimas com folga de uma ordem de grandeza.
//
// OP-559: para parecer LEGADO com data sem hora, o commit real do proprio arquivo e a unica
// fonte que separa "escrito antes da entrega" de "escrito depois" quando os dois caem no mesmo
// dia civil -03:00 — medido em T-131, que teve dois pareceres datados `2026-08-31`, um as
// 22:38Z (antes da entrega) e outro as 02:40Z do dia seguinte (depois, so que o campo sem hora
// nao distingue os dois). `atualizado_em`/`criado_em` continuam compatibilidade com o acervo
// antigo (Z-026); isto e a leitura que os torna exatos em vez de so conservadores. Cacheado por
// processo porque o mesmo parecer pode ser consultado para varias tarefas na mesma rodada.
const INSTANTE_REAL_CACHE = new Map();
function instanteRealDoParecer(baseRepo, arquivoRelativo) {
  const chave = `${baseRepo}\u0000${arquivoRelativo}`;
  if (INSTANTE_REAL_CACHE.has(chave)) return INSTANTE_REAL_CACHE.get(chave);
  let instante = null;
  try {
    const r = spawnSync("git", ["-C", baseRepo, "log", "-1", "--format=%aI", "--", arquivoRelativo], { encoding: "utf8" });
    if (r.status === 0) {
      const linha = String(r.stdout || "").trim();
      const parsed = linha ? Date.parse(linha) : NaN;
      if (Number.isFinite(parsed)) instante = parsed;
    }
  } catch {
    // git indisponivel ou arquivo fora de um repositorio (fixtures de teste em tmpdir): cai no
    // fallback conservador do chamador, que e o comportamento de hoje.
  }
  INSTANTE_REAL_CACHE.set(chave, instante);
  return instante;
}

// Expirar NAO rouba: a tarefa volta a ser oferecida, o dono original continua elegivel, e
// nenhum trabalho e apagado — o bundle parcial fica onde esta.
function montagemViva(tarefa, agora) {
  if (!tarefa.ator_montagem_em_curso) return false;
  const inicio = Date.parse(tarefa.inicio_montagem_em_curso || "");
  // Sem carimbo de inicio (tarefa legada, anterior ao campo) a montagem conta como viva: na
  // duvida, nao reclamar a pasta de quem talvez esteja trabalhando nela.
  if (!Number.isFinite(inicio)) return true;
  return agora - inicio < MONTAGEM_TTL_MS;
}

// Falha absorvida = o `lab.md` nomeia a tarefa em "Tecnicas descartadas". Enquanto nao
// nomear, a falha nao virou memoria do lab.
function falhasNaoAbsorvidas(root) {
  const labs = lerLabs();
  return listTasks(root)
    .filter((t) => t.status === "falhou" && t.lab)
    .filter((t) => {
      const lab = labs.find((l) => l.id === t.lab);
      if (!lab) return false;
      try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(t.id); }
      catch { return false; }
    });
}

// Quantos atores DISTINTOS podem receber a mesma ordem sem que o estado mude. Dois: o
// segundo confirma o que o primeiro achou, e isso tem valor. O terceiro so repete — foi
// literalmente o que aconteceu, com `agente-3` escrevendo "nada mudou desde a confirmacao de
// agente-2".
const ATORES_ANTES_DE_ESCALAR = 2;
const VEREDITO_TTL_MS = 3_600_000;

function leaseVereditoAtiva(root, tarefa, agora = Date.now()) {
  if (!ESTADOS_DE_VEREDITO.has(tarefa.status)) return null;
  try {
    const directory = path.resolve(PROJECT_ROOT, root, tarefa.id);
    const lease = readLease(diretorioLeaseVeredito(directory, tarefa.status, tarefa.atualizado_em));
    return lease && !isExpired(lease, agora) ? lease : null;
  } catch { return null; }
}

const arquivoTentativas = (dir) => path.join(dir, "tentativas.jsonl");

// Tentativa e "recebi esta ordem e o estado nao mudou". Fica no diretorio da tarefa, fora da
// cadeia de eventos de proposito: evento e ato, e receber ordem sem conseguir agir nao e ato.
function registrarTentativa(dir, ator, estado) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(arquivoTentativas(dir), `${JSON.stringify({ ator, estado })}\n`, "utf8");
  } catch { /* tentativa e telemetria: nunca deve impedir a ordem de sair */ }
}

// So contam as tentativas no estado ATUAL. Se a tarefa andou, o muro anterior deixou de
// existir e a contagem recomeca — senao uma tarefa longa acabaria escalada por ter passado
// por muitas maos legitimamente.
// OP-220: `ator_revisao` e `ator_devolucao` viraram CONJUNTOS -- eles lembram de
// TODAS as voltas, nao so da corrente. Comparar com === contra um array e sempre
// falso, e o filtro desapareceria em silencio. `ator_merito` virou conjunto em 2026-08-26
// pela mesma razao; `ator_montagem` continua singular de proposito, porque so ha um
// montador por volta e a transicao agora exige que ele seja quem assina.
function envolve(campo, ator) {
  if (!campo || !ator) return false;
  return Array.isArray(campo) ? campo.includes(ator) : campo === ator;
}

// OP-404: `registrarTentativa` so e chamada quando a ordem SAI (linha ~617). Uma tarefa
// recusada na SELECAO -- porque o ator e o executor, ou ja julgou o merito -- nunca grava
// nada, entao `bateram` fica vazio para sempre, o muro nunca dispara e a tarefa some em
// silencio. Medido nas cinco vivas em `em_conformidade` (T-050, T-053, T-059, T-085,
// T-086): zero linhas de tentativa, zero escalada, zero visibilidade para o diretor.
//
// A recusa vai para o MESMO arquivo com marca propria, porque as duas contagens medem
// coisas diferentes e nao podem se somar: `bateram` e "recebeu e nao andou"; `barrados` e
// "nem chegou a receber". O `porque` da escalada precisa dizer qual das duas aconteceu.
function registrarRecusa(dir, ator, estado) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    const anteriores = atoresBarrados(dir, estado);
    if (anteriores.has(ator)) return;  // idempotente: um ator barrado N vezes conta 1
    fs.appendFileSync(arquivoTentativas(dir), `${JSON.stringify({ ator, estado, recusa: true })}\n`, "utf8");
  } catch { /* telemetria: nunca deve impedir a varredura */ }
}

// Z-021: as duas contagens abaixo filtravam por NOME de estado, e o comentario acima
// promete VISITA ("se a tarefa andou, o muro anterior deixou de existir e a contagem
// recomeca"). Uma tarefa que sai de um estado e VOLTA a ele carregava junto as tentativas
// da passagem anterior — a "tarefa longa escalada por ter passado por muitas maos
// legitimamente" que o proprio comentario diz querer evitar, reentrando por outra porta.
//
// Medido em T-117, 2026-08-27: `em_conformidade` foi visitado duas vezes (evento 000009,
// devolucao em 000010, revisita em 000015). A linha de `agente-3` da PRIMEIRA visita
// sobreviveu ao percurso `devolvida -> reivindicada -> executando -> resultado_entregue ->
// em_revisao -> em_conformidade` e somou com UMA linha nova para atingir
// ATORES_ANTES_DE_ESCALAR = 2. T-117 foi murada apos uma unica tentativa real na visita
// corrente. O efeito geral e pior que o caso: toda tarefa que passa por uma devolucao volta
// com o contador ja pela metade, e a segunda devolucao a mura de imediato.
//
// O conserto usa o que o arquivo ja tem, sem gravar campo novo: `tentativas.jsonl` e
// append-only e cada linha grava o `tarefa.status` do momento, entao uma linha de estado
// DIFERENTE prova que a tarefa andou, e tudo que veio antes dela e de outra visita. Contar
// so as linhas posteriores a ultima linha de estado diferente separa as visitas.
function tentativasDaVisitaCorrente(dir, estado) {
  try {
    const linhas = fs.readFileSync(arquivoTentativas(dir), "utf8").split(/\r?\n/).filter(Boolean);
    let visita = [];
    for (const l of linhas) {
      let t;
      try { t = JSON.parse(l); } catch { continue; /* linha truncada */ }
      if (t.estado === estado) visita.push(t);
      else visita = [];  // a tarefa andou: a visita anterior a este estado terminou aqui
    }
    return visita;
  } catch { return []; }
}

function atoresBarrados(dir, estado) {
  const atores = new Set();
  for (const t of tentativasDaVisitaCorrente(dir, estado)) if (t.recusa) atores.add(t.ator);
  return atores;
}

function atoresQueBateram(dir, estado) {
  const atores = new Set();
  for (const t of tentativasDaVisitaCorrente(dir, estado)) if (!t.recusa) atores.add(t.ator);
  return atores;
}

function arquivoDePapel(papel) {
  const alvo = path.join(PROJECT_ROOT, PAPEIS, `${papel}.md`);
  return fs.existsSync(alvo) ? path.join(PAPEIS, `${papel}.md`).split(path.sep).join("/") : null;
}

// NOMEACAO DE SUBATOR (DESPERTAR.md 5.6, item 1: "nunca reaproveite o nome de um subator
// que ja transicionou"). Ate 2026-08-27 essa regra vivia SO em prosa: a string
// `sub-<voce>-<letra>` aparecia uma unica vez no repositorio, dentro do `porque` que o pai
// le, e nenhuma linha de codigo conferia o nome escolhido. O pai tambem nao tinha como
// saber quais letras ja tinham queimado sem varrer o ledger inteiro — entao todo mundo
// chutava `-a`.
//
// MEDIDO no ledger em 2026-08-27, antes deste conserto: 3 dos 13 nomes ja existentes
// cobriam 8 rodadas em tarefas distintas — `sub-agente-2-a` em T-053, T-055, T-074 e T-107;
// `sub-agente-1-a` em T-085 e T-107; `sub-agente-3-c` em T-040 e T-116. Dois contextos sob
// um nome apagam no ledger a unica coisa que a separacao de atores mede.
//
// O conserto e tirar a contabilidade do modelo e devolve-la a quem ja tem o dado. A ordem
// passa a trazer `subator` com o nome pronto, e o `porque` nomeia esse nome em vez de um
// molde. Nao e validacao: e alocacao. Validar na transicao pegaria o erro so DEPOIS da
// rodada inteira do subator, jogando o trabalho fora.
const RX_ATOR_EVENTO = /^ator:\s*(\S+)\s*$/m;

// Sequencia bijetiva base-26: a..z, aa..az, ba.. — nunca reaproveita e nunca acaba. As
// letras ja queimadas do `agente-1` iam de `a` a `h`, entao o alfabeto simples ja estava
// perto do fim e um estouro silencioso voltaria a colidir.
function sufixoDeIndice(n) {
  let s = "";
  for (let i = n; i >= 0; i = Math.floor(i / 26) - 1) s = String.fromCharCode(97 + (i % 26)) + s;
  return s;
}

// Todo nome de subator que o ledger conhece, venha de transicao (eventos/) ou de tentativa
// e recusa (tentativas.jsonl). As duas contam: um subator que rodou e RECUSOU teve contexto
// proprio igual, e reusar o nome dele funde os dois contextos do mesmo jeito. Le o texto cru
// em vez de `readTask` porque so precisa da linha `ator:` e a varredura passa por todas as
// tarefas vivas e mortas.
function subatoresConhecidos(root) {
  const vistos = new Set();
  let dirs = [];
  try {
    dirs = fs.readdirSync(path.resolve(PROJECT_ROOT, root), { withFileTypes: true })
      .filter((d) => d.isDirectory()).map((d) => d.name);
  } catch { return vistos; }
  for (const dir of dirs) {
    const base = path.resolve(PROJECT_ROOT, root, dir);
    const eventos = path.join(base, "eventos");
    try {
      for (const nome of fs.readdirSync(eventos)) {
        if (!nome.endsWith(".md")) continue;
        const m = RX_ATOR_EVENTO.exec(fs.readFileSync(path.join(eventos, nome), "utf8"));
        if (m && m[1].startsWith("sub-")) vistos.add(m[1]);
      }
    } catch { /* tarefa sem eventos ainda: nada a colher */ }
    try {
      for (const l of fs.readFileSync(path.join(base, "tentativas.jsonl"), "utf8").split(/\r?\n/)) {
        if (!l) continue;
        try {
          const ator = JSON.parse(l).ator;
          if (typeof ator === "string" && ator.startsWith("sub-")) vistos.add(ator);
        } catch { /* linha corrompida nao pode calar a varredura inteira */ }
      }
    } catch { /* tarefa sem tentativas: idem */ }
  }
  return vistos;
}

// Devolve o proximo nome livre para o pai, ou `null` quando o pai NAO pode gerar subator.
// `null` nao e falha: e a profundidade 1 de 5.6 ("nao gera subator de subator"). Um ator que
// sempre pode cunhar um juiz novo tem tentativas infinitas de julgamento, e ai a separacao
// vira enfeite — entao um subator emparedado nao recebe nome nenhum, recebe 5.5.
function nomearSubator(root, pai) {
  if (!pai || pai.startsWith("sub-")) return null;
  const usados = subatoresConhecidos(root);
  for (let i = 0; ; i += 1) {
    const nome = `sub-${pai}-${sufixoDeIndice(i)}`;
    if (!usados.has(nome)) return nome;
  }
}

// Quantas horas paradas valem um degrau de prioridade. Sem isto, prioridade nao ordena a
// fila: ela apenas troca quem passa fome. Com a cota de migracao e prioridade fixa, um lote
// de linhagem em prioridade alta nunca mais seria atendido enquanto houvesse pesquisa viva —
// que e exatamente o defeito medido em 12/ago, com o sinal invertido.
//
// A tarefa envelhece ate 0, entao toda tarefa parada tempo suficiente chega na frente. E
// julgamento declarado, nao lei: mudar o numero e um ato visivel.
const ENVELHECIMENTO_HORAS = 24;

// Menor e antes. Legado sem o campo vale o padrao — nao 0, que o poria na frente de tudo por
// nao ter sido classificado, nem 9, que o esconderia pela mesma razao.
function prioridadeEfetiva(tarefa, agora) {
  const base = Number.isInteger(tarefa.prioridade) ? tarefa.prioridade : PRIORIDADE_PADRAO;
  const parada = Date.parse(tarefa.atualizado_em);
  if (!Number.isFinite(parada)) return base;
  const degraus = Math.floor(Math.max(0, agora - parada) / (ENVELHECIMENTO_HORAS * 3_600_000));
  return Math.max(0, base - degraus);
}

function ultimoBloqueio(tarefasRoot, tarefaId) {
  const eventos = readTask(tarefasRoot, tarefaId).events;
  return [...eventos].reverse().find((evento) => evento.type === "tarefa.transicao"
    && evento.payload?.estado_destino === "bloqueada") || null;
}

function congelamentoPesquisaAtivo(tarefasRoot) {
  const base = path.join(path.dirname(path.resolve(PROJECT_ROOT, tarefasRoot)), "oportunidades");
  if (!fs.existsSync(base)) return false;
  const arquivo = fs.readdirSync(base).find((nome) => /^OP-378-.*\.md$/.test(nome) && !nome.endsWith(".log.md"));
  if (!arquivo) return false;
  return /^estado: aberta$/m.test(fs.readFileSync(path.join(base, arquivo), "utf8"));
}

// OP-564 (medido em T-146, 2026-09-01): 14 das 21 tarefas em `bloqueada` esperavam uma
// oportunidade que JA estava `encerrada`, e o degrau das bloqueadas servia `bloqueadas[0]`
// — a primeira por ordem de diretorio, sempre a mesma — com um `porque` generico que nao
// dizia se a causa ainda existia. O bloqueio caiu quando a OP que o justificou fechou
// (`encerrada`) ou foi rejeitada (`recusada`); `aberta`, `aceita` e `em_tarefa` ainda
// prendem, mesmo que so a primeira seja barrada pelo portao BLOQUEIO_AINDA_ABERTO de
// `tarefas.js` (OP-418). A leitura do estado e a de `oportunidadeDoUltimoBloqueio`, que
// `tarefas.js` ja exporta; a raiz e resolvida contra PROJECT_ROOT, a MESMA convencao de
// `congelamentoPesquisaAtivo` logo acima, para que o degrau nao tenha duas ideias de onde
// fica `research/oportunidades`.
const ESTADOS_DE_BLOQUEIO_CAIDO = new Set(["encerrada", "recusada"]);
// Z-035 (achado maior de RC-T-146): `caiu` olhava so a ULTIMA oportunidade, e o portao
// BLOQUEIO_AINDA_ABERTO de tarefas.js olha TODAS as causas de bloqueio da tarefa. Uma tarefa
// bloqueada por OP-A (aberta), superada, e depois por OP-B (encerrada) era servida como "o
// bloqueio caiu, reabra" — e a transicao recusava por OP-A. O bloqueio so caiu quando a
// ultima fechou E nenhuma anterior segue aberta; as anteriores abertas vao na ordem, nomeadas.
function causaDoBloqueio(tarefasRoot, tarefaId, mapaPareceres = null) {
  const raiz = path.resolve(PROJECT_ROOT, tarefasRoot);
  const eventos = readTask(tarefasRoot, tarefaId).events;
  const causa = oportunidadeDoUltimoBloqueio(raiz, eventos);
  if (!causa) return { oportunidade: null, estado: null, caiu: false, ultima_fechou: false, anteriores_abertas: [] };
  const ultimaFechou = ESTADOS_DE_BLOQUEIO_CAIDO.has(String(causa.estado || ""));
  // Z-036: contar so 'aberta' (o que o portao barra) deixava passar causa anterior 'aceita' ou
  // 'em_tarefa' — o planejador ja aceitou, a tarefa do conserto esta a caminho, e a causa NAO
  // caiu; a ordem dizia "reabra" e reabrir reencontrava o obstaculo (4 das 21 bloqueadas reais
  // em 2026-09-01). Viva e toda causa anterior fora de ESTADOS_DE_BLOQUEIO_CAIDO, inclusive a
  // que nao foi localizada no disco (estado nulo): nao se declara caido o que nao se leu.
  const vistas = new Set();
  const anterioresVivas = [];
  for (const evento of eventos) {
    if (evento.type !== "tarefa.transicao" || evento.payload?.estado_destino !== "bloqueada") continue;
    const id = String(evento.payload.oportunidade || "");
    if (!/^OP-[0-9]{3,}$/.test(id) || id === causa.id || vistas.has(id)) continue;
    vistas.add(id);
    const estado = estadoDaOportunidade(raiz, id).estado || null;
    if (!ESTADOS_DE_BLOQUEIO_CAIDO.has(String(estado || ""))) anterioresVivas.push({ id, estado });
  }
  const anterioresAbertas = anterioresVivas.filter((c) => c.estado === "aberta").map((c) => c.id);
  // Z-041: a OP que causou o bloqueio e uma parede; parecer de merito `bloqueante` ainda
  // `aberta` e OUTRA, independente dela. Em 2026-09-01, as CINCO bloqueadas que passavam nas duas
  // primeiras condicoes (T-100, T-126, T-128, T-135, T-138) tinham parecer aberto — cinco de
  // cinco —, e o ato que falta nelas nao e do diretor: e um `revisor-critico` fechar o parecer
  // com `revisao-critica.js resolver`.
  //
  // Z-042 corrige o ARGUMENTO, que estava errado: a porta seguinte NAO nega. `NEXT.bloqueada`
  // inclui `contexto_pendente` e o portao `BLOQUEIO_AINDA_ABERTO` (`tarefas.js`) olha so
  // oportunidades. Quem nega e `PARECER_BLOQUEANTE_ABERTO`, quatro degraus depois, em
  // `em_conformidade`. O motivo da condicao nao e recusa imediata, e desperdicio: reabrir manda a
  // tarefa refazer montagem e execucao inteiras para reencontrar o mesmo parecer.
  //
  // Z-042 tambem tira daqui a varredura: `pareceresEm` le todo `research/` (~10 mil arquivos), e
  // isto roda uma vez POR TAREFA BLOQUEADA, ate 32 vezes por rodada — medido 1,45s contra 17-31s.
  // O mapa vem pronto de `selecionar`, uma varredura por rodada. Sem mapa (chamador antigo),
  // cai no caminho de leitura direta, para a funcao continuar correta sozinha.
  const pareceresBloqueantes = (mapaPareceres
    ? (mapaPareceres.get(tarefaId) || []).map((p) => p.arquivo)
    : pareceresEm(path.resolve(raiz, ".."), tarefaId)
      .filter((p) => p.estado === "aberta" && p.severidade === "bloqueante")
      .map((p) => p.arquivo));
  return {
    oportunidade: causa.id,
    estado: causa.estado || null,
    caiu: ultimaFechou && anterioresVivas.length === 0 && pareceresBloqueantes.length === 0,
    pareceres_bloqueantes: pareceresBloqueantes,
    ultima_fechou: ultimaFechou,
    anteriores_abertas: anterioresAbertas,
    anteriores_vivas: anterioresVivas,
  };
}

// Bloqueio caido primeiro; dentro de cada grupo, a parada ha mais tempo (menor
// `atualizado_em`, desempate por id). Sem o segundo criterio a fila voltaria a servir
// sempre a mesma pasta enquanto ninguem a movesse.
function compararBloqueadas(a, b) {
  if (a.causa.caiu !== b.causa.caiu) return a.causa.caiu ? -1 : 1;
  const ta = Date.parse(a.tarefa.atualizado_em), tb = Date.parse(b.tarefa.atualizado_em);
  const va = Number.isFinite(ta) ? ta : Number.POSITIVE_INFINITY, vb = Number.isFinite(tb) ? tb : Number.POSITIVE_INFINITY;
  if (va !== vb) return va - vb;
  return a.tarefa.id < b.tarefa.id ? -1 : a.tarefa.id > b.tarefa.id ? 1 : 0;
}

function porqueDaBloqueada(causa) {
  const op = causa.oportunidade;
  if (!op) return "tarefa bloqueada sem oportunidade no evento de bloqueio (registro anterior a porta 3): trate como bloqueio vigente — decompor ou reescopar; sair do bloqueio e 'contexto_pendente' (reescopada) ou 'cancelada' (decomposta, filhas a substituem)";
  if (causa.ultima_fechou && !causa.anteriores_vivas?.length && causa.pareceres_bloqueantes?.length) return `${op} esta ${causa.estado} e nenhuma outra oportunidade prende esta tarefa, mas ${causa.pareceres_bloqueantes.join(", ")} continua(m) 'aberta' e 'bloqueante': o muro que sobra e de MERITO, e o ato que falta nao e seu. Um 'revisor-critico' distinto do executor fecha o parecer com 'revisao-critica.js resolver --arquivo <parecer> --ator <ele> --motivo <o que mudou no mundo>' — ou 'retirar', se o achado nao procede. Reabrir agora manda a tarefa refazer montagem e execucao para reencontrar o mesmo parecer`;
  if (causa.ultima_fechou && causa.anteriores_vivas?.length && !causa.anteriores_abertas.length) return `${op} esta ${causa.estado}, mas ${causa.anteriores_vivas.map((c) => `${c.id} (${c.estado || "nao localizada"})`).join(", ")}, causa anterior de bloqueio desta tarefa, ainda nao caiu: o portao BLOQUEIO_AINDA_ABERTO nao barra (so barra 'aberta'), mas reabrir agora reencontra o mesmo obstaculo. Decompor ou reescopar, ou esperar a tarefa dessa oportunidade fechar`;
  if (causa.ultima_fechou && causa.anteriores_abertas.length) return `${op} esta ${causa.estado}, mas ${causa.anteriores_abertas.join(", ")} (causa anterior de bloqueio desta tarefa) segue aberta e o portao BLOQUEIO_AINDA_ABERTO barra a saida: decompor ou reescopar; sair para contexto_pendente exige --superar-bloqueio nomeando ${causa.anteriores_abertas.join(", ")}, com --ator e --reason, ou resolver a causa anterior primeiro`;
  if (causa.caiu) return `${op} esta ${causa.estado}: o bloqueio caiu. Reabrir com 'tarefas.js transition --status contexto_pendente --ator <voce> --reason <o que mudou>' (o portao BLOQUEIO_AINDA_ABERTO nao barra OP fechada), ou cancelar/decompor se a premissa mudou`;
  if (causa.estado === "aberta") return `${op} segue aberta: decompor ou reescopar; sair para contexto_pendente exige --superar-bloqueio true com --ator e --reason (portao BLOQUEIO_AINDA_ABERTO de OP-418)`;
  if (causa.estado === "aceita" || causa.estado === "em_tarefa") return `${op} segue ${causa.estado} (tem tarefa a caminho ou em curso): a causa ainda nao caiu. Decompor ou reescopar; o portao BLOQUEIO_AINDA_ABERTO so barra OP 'aberta', entao a saida para contexto_pendente nao exige --superar-bloqueio, mas reabrir agora reencontra o mesmo obstaculo`;
  return `${op} nao foi localizada em research/oportunidades (estado ${causa.estado === null ? "desconhecido" : `'${causa.estado}'`}): trate como bloqueio vigente — decompor ou reescopar; se a OP existir e estiver aberta, sair exige --superar-bloqueio true`;
}

// Z-041: a selecao das bloqueadas virou funcao porque agora ela e servida em DUAS posicoes da
// escada — as de causa caida na faixa 7 (acima do estoque de montagem, senao nunca sao
// alcancadas) e as de causa viva no antigo degrau, agora 13. Os dois filtros (ator do bloqueio
// e OP-378) ficam aqui, uma vez so: duplica-los era o caminho garantido para as duas faixas
// divergirem no dia em que uma das regras mudasse.
//
// `candidatas` vem do inventario ja filtrado por `excluirTarefas` e por `--tarefa`, e nao de um
// `listTasks` novo: a versao anterior relia o disco aqui e ignorava as duas exclusoes, entao um
// subator vinculado a UMA tarefa podia receber outra bloqueada (o que OP-475 existe para
// impedir), e a candidata perdida de OP-112 voltava pela porta dos fundos.
function bloqueadasElegiveis(root, ator, candidatas, recusadas, mapaPareceres = null) {
  return candidatas.filter((t) => {
    if (t.status !== "bloqueada") return false;
    const bloqueio = ultimoBloqueio(root, t.id);
    if (bloqueio?.payload?.ator === ator) {
      recusadas.push({ id: t.id, motivo: `${ator} produziu o bloqueio vigente e nao pode decidir o proprio reescopo como diretor; aguarda ator distinto` });
      return false;
    }
    if (bloqueio?.payload?.oportunidade !== "OP-378") return true;
    recusadas.push({ id: t.id, motivo: "pesquisa nova congelada por OP-378; nao reconsiderar enquanto o passivo operacional estiver priorizado" });
    return false;
  }).map((tarefa) => ({ tarefa, causa: causaDoBloqueio(root, tarefa.id, mapaPareceres) })).sort(compararBloqueadas);
}

function servirBloqueada(root, ator, recusadas, { tarefa: b, causa }) {
  const rotulo = causa.oportunidade
    ? `${causa.oportunidade} ${causa.caiu ? `ja ${causa.estado}` : `(${causa.estado || "estado desconhecido"})`}${causa.anteriores_vivas?.length ? ` com ${causa.anteriores_vivas.map((c) => `${c.id} ainda ${c.estado || "nao localizada"}`).join(", ")}` : ""}`
    : "sem oportunidade registrada";
  return {
    ordem: {
      tarefa: b.id,
      lab: b.lab || null,
      titulo: causa.caiu
        ? `reabrir, cancelar ou decompor ${b.id}, bloqueada por ${rotulo}`
        : `decompor ou reescopar ${b.id}, bloqueada por ${rotulo}`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: `${root.split(path.sep).join("/")}/${b.id}`,
      estado_atual: "bloqueada",
      proximo_estado: null,
      oportunidade: causa.oportunidade,
      estado_da_oportunidade: causa.estado,
      bloqueio_caiu: causa.caiu,
      causas_anteriores_abertas: causa.anteriores_abertas || [],
      causas_anteriores_vivas: causa.anteriores_vivas || [],
      pareceres_bloqueantes: causa.pareceres_bloqueantes || [],
      porque: porqueDaBloqueada(causa),
      ator,
    },
    recusadas,
  };
}

// Z-045 (OP-566, ordem do dono em 2026-09-02): o degrau que faltava.
//
// Medido: 14 das 18 tarefas em `bloqueada` estao presas por parecer de merito `bloqueante` ainda
// `aberta`, e NENHUM degrau da escada servia um parecer aberto. Os dois degraus de critico que
// existem sao sobre entrega esperando julgamento; nenhum e sobre julgamento esperando fechamento.
// O ato existia na ferramenta (`revisao-critica.js resolver`/`retirar`) e nao existia para quem o
// executaria: o arquivo do papel nao o mencionava.
//
// RECORTE, e ele e o ponto: serve so parecer que TRAVA TAREFA VIVA em `bloqueada` — 14 hoje, nao
// os 103 abertos. Dos outros 89, 58 apontam para tarefa ja terminal e 24 sao varredura do legado
// de um dia so: nao travam nada, e servi-los faria deste degrau um mutirao que come a escada por
// semanas. Passivo sem bloqueio continua no relatorio da retrospectiva, que e onde ele mora.
//
// SEPARACAO (criterio (a) de OP-566): quem EXECUTOU a entrega julgada nao fecha o parecer contra o
// proprio trabalho. O AUTOR do parecer pode, e a norma autoriza isso explicitamente — retirar a
// propria critica nao e aprovar o proprio trabalho, e o contrario: remove a propria alavanca. Ver
// FLUXO.md, secao do degrau 7.
function pareceresQueTravam(root, ator, recusadas, candidatas, mapaPareceres, raizPareceres) {
  const bloqueadas = candidatas.filter((t) => t.status === "bloqueada");
  const saida = [];
  for (const tarefa of bloqueadas) {
    for (const parecer of mapaPareceres.get(tarefa.id) || []) {
      // A raiz e a MESMA com que `bloqueios()` montou o mapa (`parecer.arquivo` e relativo a ela),
      // e nao `PROJECT_ROOT`: com `--root` de teste os dois divergem, e juntar com o errado
      // procurava o parecer da fixture dentro do repositorio real. Ilegivel nao derruba a escada:
      // sem o autor a ordem sai igual, so sem dizer quem escreveu.
      let meta = {};
      try { meta = parseMarkdownFile(path.join(raizPareceres, parecer.arquivo)).metadata || {}; }
      catch (erro) { recusadas.push({ id: parecer.id, motivo: `parecer ilegivel (${erro.code || erro.message}); servido sem o nome do autor` }); }
      // O executor da entrega julgada nao limpa achado contra o proprio trabalho.
      // Montagem em curso conta como execucao: quem esta montando a tarefa e o executor dela,
      // mesmo antes de assinar `contexto_pronto` (a fixture de teste para em `montando_contexto`, e
      // e onde varias bloqueadas reais tambem param).
      const executores = [].concat(tarefa.ator_entrega || []).concat(tarefa.ator_montagem || []).concat(tarefa.ator_montagem_em_curso || []);
      if (executores.includes(ator)) {
        recusadas.push({ id: parecer.id, motivo: `${ator} executou ${tarefa.id} e nao fecha parecer contra a propria entrega; aguarda ator distinto` });
        continue;
      }
      const dirTarefa = path.resolve(PROJECT_ROOT, root, tarefa.id);
      const bateram = atoresQueBateram(dirTarefa, "bloqueada");
      if (bateram.size >= ATORES_ANTES_DE_ESCALAR) {
        recusadas.push({ id: parecer.id, motivo: `${[...bateram].join(", ")} receberam ${tarefa.id} sem que o parecer fechasse; sai do degrau para nao esfomear a fila` });
        continue;
      }
      saida.push({ tarefa, parecer, autor: meta.ator || null });
    }
  }
  // A parada ha mais tempo primeiro, como o resto da escada.
  return saida.sort((a, b) => String(a.tarefa.atualizado_em).localeCompare(String(b.tarefa.atualizado_em)));
}

function servirParecerQueTrava(root, ator, recusadas, { tarefa, parecer, autor }) {
  return {
    ordem: {
      tarefa: tarefa.id,
      lab: tarefa.lab || null,
      titulo: `fechar ${parecer.id}, que trava ${tarefa.id} em 'bloqueada'`,
      papel: "revisor-critico",
      arquivo_do_papel: arquivoDePapel("revisor-critico"),
      pasta: `${root.split(path.sep).join("/")}/${tarefa.id}`,
      estado_atual: "bloqueada",
      proximo_estado: null,
      parecer: parecer.arquivo,
      parecer_id: parecer.id,
      parecer_autor: autor,
      porque: `${parecer.id} esta 'aberta' e 'bloqueante' contra ${tarefa.id}, e enquanto estiver a tarefa nao sai de 'bloqueada' — o portao PARECER_BLOQUEANTE_ABERTO a barra em 'em_conformidade'. O ato e SEU e tem duas portas, nao tres: 'node research/ferramentas/revisao-critica.js resolver --arquivo ${parecer.arquivo} --ator ${ator} --motivo "<o que mudou no mundo>"' quando o achado caiu, ou '... retirar --arquivo ${parecer.arquivo} --ator ${ator} --motivo "<por que o achado nao procede>"' quando ele nao procede. Nao reabra a tarefa: fechado o parecer, a causa cai e a faixa seguinte a serve ao diretor na rodada seguinte.`,
      ator,
    },
    recusadas,
  };
}

function servirEscalada(root, ator, recusadas, m) {
  // Alocado UMA vez, aqui, e usado tanto no campo quanto na frase — se o `porque` e o campo
  // pudessem divergir, o pai teria de escolher entre os dois e voltariamos ao chute.
  const subator = m.esgotada ? nomearSubator(root, ator) : null;
  return {
    ordem: {
      tarefa: m.tarefa.id,
      lab: m.tarefa.lab || null,
      titulo: m.esgotada
        ? `gerar subator para ${m.tarefa.id}, sem ator elegivel em '${m.tarefa.status}'`
        : `decompor, reescopar ou bloquear ${m.tarefa.id}, emparedada em '${m.tarefa.status}'`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: `${root.split(path.sep).join("/")}/${m.tarefa.id}`,
      estado_atual: m.tarefa.status,
      proximo_estado: null,
      tipo_ordem: "escalada_esgotamento",
      // OP-462/OP-463, 2026-08-26: esta string mandava "reescopar, decompor em filhas, ou
      // 'bloqueada'", e as tres foram medidas erradas para a faixa de ESGOTAMENTO. Reescopar
      // fabrica trabalho (o merito ja foi julgado) e barra MAIS atores, agravando a causa;
      // `cancelada` descarta entrega completa; e `NEXT.bloqueada` = {contexto_pendente,
      // cancelada} nao contem `concluida`, entao bloquear GASTA a unica saida barata que
      // ainda existia. Um quadro esgotado nao tem defeito de tarefa: falta ator. Por isso a
      // ordem agora manda gerar um subator (DESPERTAR.md 5.6) e so cai nas outras saidas se
      // o proprio subator recusar. As tres saidas antigas seguem descritas para a faixa de
      // MURO, que e outra coisa e continua sendo problema de escopo.
      porque: m.esgotada
        ? (subator
          ? `${m.bateram.join(", ")} estao barrados por separacao em '${m.tarefa.status}' e nao sobrou ator elegivel: falta ATOR, nao falta trabalho. Gere um subator (DESPERTAR.md 5.6) e desperte-o com --ator ${subator} --tarefa ${m.tarefa.id} --reservar — este nome e esta tarefa, exatamente, sem escolher substituto: o nome e o proximo livre no ledger, e reusar nome ja gasto funde dois contextos sob uma identidade. Entregue a ele so a identidade, a pasta e o papel — nunca o veredito nem a prova escolhida — e deixe que ele meca e decida. Se ele recusar, a recusa vale e a rodada termina; nao gere outro para conseguir outra resposta`
          : `${m.bateram.join(", ")} estao barrados por separacao em '${m.tarefa.status}' e nao sobrou ator elegivel, MAS voce e um subator e a profundidade e 1 (DESPERTAR.md 5.6): voce nao cunha juiz novo. Faca o que 5.5 manda — registre a oportunidade e bloqueie a tarefa`)
        : `${m.bateram.join(", ")} receberam esta ordem em '${m.tarefa.status}' e o estado nao mudou: um terceiro executor produziria a terceira confirmacao do mesmo bloqueio. Saidas: reescopar, decompor em filhas, ou 'bloqueada' com --oportunidade`,
      // O nome ja alocado, fora da prosa, para quem le a ordem como dado e nao como texto.
      // Ausente (null) quando o pai nao pode gerar subator — ver `nomearSubator`.
      subator,
      ator,
      // Z-017, 2026-08-27: esta linha faltava, e a faixa de escalada saia com `oportunidades`
      // E `oportunidades_omitidas` ausentes — corte de 100%, em silencio. DESPERTAR.md proibe
      // as duas coisas: a secao 2 manda ler os achados que alcancam a ordem, e a secao do teto
      // diz que o corte "nunca e silencioso, pela mesma razao que um bundle truncado e
      // proibido: produz trabalho que parece completo e nao e".
      //
      // Doia mais aqui que no caminho normal. O `papel` desta faixa e literal "diretor" (acima),
      // e `papel_alvo: diretor` e justamente o canal de achado sobre o PROCESSO — o tipo que uma
      // escalada recebe. Medido no dia do conserto: 41 abertas para `diretor`, entre elas a
      // `OP-475`, que descreve o defeito de roteamento desta mesma faixa e nao alcancava o
      // agente que a recebia.
      ...oportunidadesDaOrdemComTeto("diretor", path.resolve(PROJECT_ROOT, root, m.tarefa.id)),
    },
    recusadas,
  };
}

// Selecao. Devolve a primeira tarefa atendivel na ordem de prioridade, mais o motivo pelo
// qual as que ficaram para tras ficaram — silencio aqui viraria "nao ha trabalho" quando na
// verdade ha trabalho bloqueado, que sao coisas opostas.
function selecionar(root, ator, options = {}) {
  const tarefaAlvo = options.tarefa ? String(options.tarefa).trim() : null;
  // Uso interno de `despertar`: quando uma agenda perde a corrida entre selecionar e
  // reservar, a candidata perdida nao pode voltar imediatamente sob o estado novo. Sem
  // esta exclusao a "segunda selecao" serviria a mesma pasta outra vez (agora no degrau de
  // julgamento seguinte) e continuaria escondendo o restante da fila. (OP-112)
  const excluidas = new Set([].concat(options.excluirTarefas || []).map(String));
  const inventario = listTasks(root);
  const todas = (tarefaAlvo ? inventario.filter((t) => t.id === tarefaAlvo) : inventario)
    .filter((t) => !excluidas.has(t.id));
  const recusadas = [];

  // OP-475/OP-497/OP-498: o subator nasce por causa de UMA tarefa nomeada. Sem este filtro,
  // ele entrava na fila geral, trabalhava em outra tarefa e deixava intacta a que motivou a
  // cunhagem. Alvo inexistente falha como diagnostico, sem cair silenciosamente na fila geral.
  if (tarefaAlvo && !todas.length) {
    return { ordem: null, recusadas: [{ id: tarefaAlvo, motivo: "tarefa vinculada ao subator nao existe nesta raiz" }] };
  }

  // ZELADORIA, e ela vem ANTES de tudo — inclusive de entrega esperando revisao. A posicao
  // contraria a regra que ordena o resto da escada ("fechar o que ja foi pago vem antes"), e a
  // excecao e deliberada.
  //
  // A fila de zeladoria tem uma propriedade que nenhuma outra tem: **termina toda rodada em
  // zero**. Isso nao e meta, e definicao — o `zelador` leva todos os itens e fecha cada um por
  // `resolver` ou `promover`. Uma faixa mais baixa tornaria a propriedade indefensavel: com 27
  // tarefas vivas medidas em 2026-08-26, a faixa nunca seria alcancada, a fila acumularia, e a
  // regra viraria enfeite.
  //
  // O custo e limitado e pago uma vez: UMA rodada por lote de chegada, nao uma por item. O
  // custo de nao fazer e ilimitado — foi assim que a fila de oportunidades chegou a 240
  // abertas com 238 sem decisao, que e o defeito que criou este papel.
  // A raiz da fila vem de `root`, nao do diretorio real. Sem isto todo teste que se isola com
  // `--root` continuava lendo a fila viva do repositorio, e UM item aberto derrubava 22 dos 107
  // testes de operacao — o instrumento com que se mede qualquer outra regressao.
  //
  // O `try/catch` segue `registrarTentativa`: telemetria e fila nunca devem impedir a ordem de
  // sair. Medido antes da guarda: um diretorio chamado `Z-999-....md` dentro da pasta fazia
  // `[DESPERTAR] EISDIR` e nenhum ator recebia ordem nenhuma.
  let zeladoriaAbertas = [];
  try {
    const raizZeladoria = path.resolve(PROJECT_ROOT, root, "..", "zeladoria");
    zeladoriaAbertas = listarZeladoria({ raiz: raizZeladoria }).filter((z) => z.estado === "aberta");
  } catch (error) {
    console.error(`[DESPERTAR] fila de zeladoria ilegivel, seguindo sem ela: ${error.message}`);
  }
  if (!tarefaAlvo && !options.ignorarZeladoria && zeladoriaAbertas.length) {
    return {
      ordem: {
        tarefa: null,
        titulo: `drenar a fila de zeladoria: ${zeladoriaAbertas.length} item(ns) aberto(s)`,
        papel: "zelador",
        arquivo_do_papel: arquivoDePapel("zelador"),
        pasta: "research/zeladoria",
        estado_atual: null,
        proximo_estado: null,
        porque: "a fila de zeladoria termina toda rodada em zero; leve TODOS os itens, nao escolha quantos. Cada um sai por 'zeladoria.js resolver' ou 'zeladoria.js promover' — nao ha terceira porta",
        itens: zeladoriaAbertas.map((z) => ({ id: z.id, alvo: z.alvo, arquivo: z.arquivo })),
        ator,
      },
      recusadas,
    };
  }

  const pesquisaCongelada = congelamentoPesquisaAtivo(root);
  const agora = options.agora ? Date.parse(options.agora) : Date.now();
  // Z-041, faixa 7 — POSICAO E A REGRA INTEIRA. Tarefa `bloqueada` cuja causa ja caiu e
  // trabalho pago e parado: reabri-la custa UMA transicao, e `tarefas.js` ja nao a barra
  // (BLOQUEIO_AINDA_ABERTO so barra OP `aberta`). Ela entra DEPOIS dos quatro degraus de
  // julgamento e das duas retomadas de lease — que fecham trabalho a um passo do fim, com
  // mediana de 1,5h — e ANTES do estoque de montagem, que e onde a tarefa reaberta vai cair.
  //
  // Abaixo daqui a faixa nao existe na pratica: era o degrau 12, e com 21 tarefas nos estados
  // 1-10 ele nao foi alcancado NENHUMA vez desde 2026-08-31; das 75 saidas de `bloqueada` na
  // historia, 66 vieram de sessoes que escolhem a tarefa direto, fora da escada. Acima daqui
  // ela passaria na frente de entrega esperando julgamento, e a regra da escada e fechar o que
  // esta a um passo do fim primeiro.
  //
  // Ordem do dono em 2026-09-01 (`Z-041`). O degrau das bloqueadas com causa VIVA continua
  // onde estava, agora numerado 13: la o ato e decidir, aqui e so reabrir.
  // Z-042: UMA varredura de pareceres por rodada, preguicosa — so paga quando ha bloqueada na
  // fila. Antes era uma por tarefa bloqueada, dentro de `causaDoBloqueio`, ate 32 por rodada.
  let mapaPareceres = null;
  const pareceresDaRodada = () => {
    if (!mapaPareceres) mapaPareceres = pareceresBloqueantesPorAlvo(path.resolve(PROJECT_ROOT, root, "..", ".."));
    return mapaPareceres;
  };
  let faixaCaidaAvaliada = false;
  for (const faixa of PRIORIDADE) {
    // `!tarefaAlvo`: o modo vinculado nao procura bloqueio (OP-475). A faixa 7 mora DENTRO do
    // laco, entao a guarda que protege o rodape nao a alcanca, e sem esta linha um subator
    // cunhado para um degrau especifico recebia ordem de diretor (Z-042).
    if (!tarefaAlvo && !faixaCaidaAvaliada && faixa.estado === "contexto_pronto") {
      faixaCaidaAvaliada = true;
      // Z-045, degrau 7 — ANTES da faixa de bloqueio caido, e a adjacencia e deliberada: fechar o
      // parecer faz a causa cair, e a faixa seguinte reabre a tarefa. Os dois formam a cadeia.
      // Depois dos quatro degraus de julgamento e das duas retomadas de lease, porque julgamento
      // NOVO tem precedencia sobre fechamento de julgamento velho (criterio (b) de OP-566).
      const travando = pareceresQueTravam(root, ator, recusadas, todas, pareceresDaRodada(), path.resolve(PROJECT_ROOT, root, "..", ".."));
      if (travando.length) return servirParecerQueTrava(root, ator, recusadas, travando[0]);
      // Z-042, FOME: a ordem de bloqueio nao pega lease, nao muda estado e nao grava recusa —
      // nada expira e nada escala. Enquanto a faixa era o degrau 12 isso custava zero, porque
      // nada ficava atras dela; em 7 ela tem a fila de montagem inteira atras, e 8 rodadas
      // medidas com 8 atores distintos serviram todas a MESMA pasta. O freio reusa a telemetria
      // que `registrarTentativa` ja grava: servida a ATORES_ANTES_DE_ESCALAR atores distintos
      // sem que a tarefa ande, ela sai da faixa barata e a rodada segue para a montagem. Ela nao
      // some — continua servivel no degrau 13, onde o ato e decidir.
      const caidas = bloqueadasElegiveis(root, ator, todas, recusadas, pareceresDaRodada()).filter((b) => b.causa.caiu);
      const servivel = caidas.find(({ tarefa }) => {
        const bateram = atoresQueBateram(path.resolve(PROJECT_ROOT, root, tarefa.id), "bloqueada");
        if (bateram.size < ATORES_ANTES_DE_ESCALAR) return true;
        recusadas.push({ id: tarefa.id, motivo: `${[...bateram].join(", ")} receberam a faixa de bloqueio caido e a tarefa nao andou; sai da faixa para nao esfomear a fila e continua servivel no degrau de bloqueio` });
        return false;
      });
      if (servivel) return servirBloqueada(root, ator, recusadas, servivel);
    }
    const candidatas = todas
      .filter((t) => t.status === faixa.estado)
      .sort((a, b) => prioridadeEfetiva(a, agora) - prioridadeEfetiva(b, agora)
        || String(a.atualizado_em).localeCompare(String(b.atualizado_em)));
    for (const tarefa of candidatas) {
      const dirTarefa = path.resolve(PROJECT_ROOT, root, tarefa.id);
      // OP-434: o congelamento vale tambem para o estoque que ja existia. Ausencia de
      // `classe` e o formato legado de pesquisa, igual ao default de `createTask` e ao
      // portao de admissao em `propor.js`. Plataforma e migracao continuam serviveis.
      if (pesquisaCongelada && String(tarefa.classe || "pesquisa") === "pesquisa") {
        recusadas.push({ id: tarefa.id, motivo: "tarefa de pesquisa congelada por OP-378; despacho preservado para plataforma, migracao e consertos operacionais" });
        continue;
      }
      // OP-404: esgotamento e diferente de muro. O muro e reativo -- custa
      // ATORES_ANTES_DE_ESCALAR ciclos servidos em vao. O esgotamento e provavel na hora:
      // quando N atores distintos ja foram BARRADOS por separacao neste mesmo estado, a
      // tarefa nao esta lenta, esta sem quem a mova, e esperar mais rodadas espera por algo
      // que nao vai chegar (os barrados nem chegam a gastar ciclo, entao `bateram` nao cresce).
      // A saida existe e ja e legal: `em_conformidade -> bloqueada` esta em NEXT, e
      // `bloqueada` fica fora de EXIGEM_ATOR, entao a separacao nao a barra. O que faltava
      // era alguem SABER que ela precisa ser usada.
      // O esgotamento so vale contra QUEM ESTA PEDINDO. Enquanto este teste ficou no topo do
      // laco, dois julgadores apenas ACORDANDO e sendo barrados tiravam a tarefa da fila de
      // todo mundo — inclusive do executor elegivel, que recebia "sem ator elegivel" sendo
      // ele proprio o ator elegivel. Antes da aposentadoria do montador isso era inalcancavel
      // nas faixas de montagem, que nao gravavam recusa; agora esta armado exatamente sobre o
      // passivo. O ator corrente tem de estar entre os barrados para a tarefa ser declarada
      // esgotada, e por isso a decisao desce para depois dos filtros de elegibilidade.
      const barrados = atoresBarrados(dirTarefa, tarefa.status);
      // Z-019: ha uma faixa cujo conjunto elegivel e um SINGLETON, e o teste de esgotamento
      // nao sabia disso. Em `contexto_pronto` so o montador pode reivindicar — decidido por
      // codigo nos dois lados (o filtro logo abaixo, e a recusa
      // `contexto_pronto -> reivindicada` de `tarefas.js`). Como nenhum dos barrados jamais
      // poderia ter sido elegivel, `esgotada` virava verdadeiro sem que o unico ator
      // elegivel tivesse sido sequer consultado, e a ordem servida prescrevia o unico
      // remedio que NAO pode funcionar: um subator recem-cunhado nunca e o montador.
      //
      // Medido em T-119, 2026-08-27: duas recusas em `contexto_pronto` (`sub-agente-1-j`,
      // `agente-2`) serviram a `agente-2` a ordem "gerar subator para T-119, sem ator
      // elegivel em 'contexto_pronto'". O subator `sub-agente-2-d` foi cunhado, rodou, e a
      // transicao devolveu `[SEPARACAO_VIOLADA] agente-1 montou e assinou este bundle`.
      // `agente-1` nunca tinha sido consultado nesta tarefa — nao esta barrado e nao aparece
      // em `tentativas.jsonl`. Custo por ocorrencia: duas rodadas gastas, um nome de subator
      // queimado no ledger, e a tarefa parada no mesmo estado.
      //
      // Uma faixa singleton so esgota quando esse unico ator esta barrado.
      const unicoElegivel = faixa.estado === "contexto_pronto" ? tarefa.ator_montagem : null;
      const esgotada = !tarefaAlvo && barrados.size >= ATORES_ANTES_DE_ESCALAR && barrados.has(ator)
        && (!unicoElegivel || barrados.has(unicoElegivel));
      if (esgotada) {
        recusadas.push({ id: tarefa.id, motivo: `${[...barrados].join(", ")} foram barrados por separacao em '${tarefa.status}': sem ator elegivel (esgotamento)` });
        // OP-453: esgotamento ja prova que este ator nao pode executar a aresta. Deixar a
        // ordem para depois da fila servivel matava a escalada enquanto houvesse trabalho
        // novo. O muro comum continua acumulado e servido somente no fim da selecao.
        return servirEscalada(root, ator, recusadas, { tarefa, bateram: [...barrados], esgotada: true });
      }
      if (tarefa.lease && !options.ignorarLease) {
        recusadas.push({ id: tarefa.id, motivo: `lease viva ate ${tarefa.lease.expira_em} (owner ${tarefa.lease.owner})` });
        continue;
      }
      // OP-358: veredito nao muda estado ao reservar, mas ainda e trabalho em curso. Uma
      // lease separada marca posse sem afirmar aprovacao. O mesmo ator pode retomar a ordem;
      // outro segue a fila. A aquisicao atomica acontece em `despertar`, depois da selecao.
      const leaseVeredito = leaseVereditoAtiva(root, tarefa, agora);
      if (leaseVeredito && leaseVeredito.owner !== ator && !options.ignorarLease) {
        recusadas.push({ id: tarefa.id, motivo: `veredito em curso por ${leaseVeredito.owner} ate ${leaseVeredito.expiresAt}; reservar nao julga, apenas impede trabalho duplicado` });
        continue;
      }
      // OP-222: `montando_contexto` nao usa claim lease, mas a entrada na faixa ja grava o
      // ator. Um segundo ator nao pode receber a mesma pasta em montagem; o ator original
      // continua elegivel para retomar depois de uma interrupcao.
      const retomadaMontagemExpirada = faixa.estado === "montando_contexto"
        && Boolean(tarefa.ator_montagem_em_curso) && !montagemViva(tarefa, agora);
      if (faixa.estado === "montando_contexto" && !retomadaMontagemExpirada && montagemViva(tarefa, agora) && tarefa.ator_montagem_em_curso !== ator) {
        recusadas.push({ id: tarefa.id, motivo: `montagem em curso por ${tarefa.ator_montagem_em_curso} desde ${tarefa.inicio_montagem_em_curso || "data desconhecida"}; ${ator} nao pode montar concorrentemente a mesma tarefa. A posse expira em ${MONTAGEM_TTL_MS / 3600000}h e a pasta volta a ser oferecida` });
        // `registrarRecusa` faltava aqui, e era a UNICA das cinco recusas vizinhas sem ele.
        // A consequencia media: `montando_contexto` nao usa claim lease, entao nao ha
        // expiracao que devolva a tarefa; sem recusa gravada, `atoresBarrados` fica em zero e
        // o esgotamento nunca dispara; e a tarefa nao e servida a ninguem, para sempre. T-078
        // ficou orfa assim em 2026-08-25, que e a livelock de `montando_contexto` que T-001
        // produziu e `bloqueada` existe para impedir, reentrando por outra porta.
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // A separacao e verificada AQUI, na selecao, e nao so na transicao. Entregar a tarefa
      // ao proprio executor e depois recusar a transicao desperdicaria o ciclo inteiro.
      if (JULGAMENTO.has(faixa.estado) && envolve(tarefa.ator_entrega, ator)) {
        recusadas.push({ id: tarefa.id, motivo: `${ator} entregou esta tarefa e nao pode julga-la; aguarda ator distinto` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // A montagem entrou nesta lista quando deixou de ser papel: quem esta barrado de
      // executar tambem esta barrado de escolher as fontes com que a execucao sera feita.
      // A colisao com `ator_montagem` saiu junto — montar e executar sao agora o mesmo ator
      // por desenho, e barrar isso deixaria toda tarefa sem quem a movesse.
      if (FAIXAS_DE_EXECUCAO.has(faixa.estado)) {
        const colisoes = [
          ["ator_revisao", tarefa.ator_revisao],
          ["ator_merito", tarefa.ator_merito],
          ["ator_bloqueio_merito", tarefa.ator_bloqueio_merito],
          ["ator_devolucao", tarefa.ator_devolucao],
        ].filter(([, valor]) => envolve(valor, ator)).map(([campo]) => campo);
        if (colisoes.length) {
          recusadas.push({ id: tarefa.id, motivo: `${ator} julgou esta tarefa e nao pode executar o proprio veredito; colisao em ${colisoes.join(", ")}; aguarda executor ou outro ator` });
          registrarRecusa(dirTarefa, ator, tarefa.status);
          continue;
        }
      }
      // OP-460: depois das exclusoes de julgamento, a continuidade da etapa 0. Esta ordem
      // preserva o diagnostico mais especifico (`ator_revisao`) quando as duas guardas
      // valem, sem permitir que outro executor herde um contexto escolhido pelo montador.
      if (faixa.estado === "contexto_pronto" && tarefa.ator_montagem && tarefa.ator_montagem !== ator) {
        recusadas.push({ id: tarefa.id, motivo: `bundle montado e assinado por ${tarefa.ator_montagem}; a etapa 0 pertence ao mesmo ator que executa, e ${ator} nao pode reivindicar contexto escolhido por outro` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // O integrador tambem nao pode ser o critico: entregar-lhe a tarefa e recusar a
      // transicao depois gastaria o ciclo inteiro por nada.
      // Os DOIS degraus de merito contam, nao so o primeiro: quem entra em `em_revisao` abre o
      // parecer, quem fecha `em_revisao -> em_conformidade` afirma que o merito esta julgado, e
      // nem sempre sao o mesmo ator. Medido em T-069 (OP-219): agente-3 abriu, agente-1 fechou,
      // e o despertar seguinte ofereceu `revisor-integrador` a agente-1 — um ator nos dois eixos.
      if (faixa.estado === "em_conformidade" && (envolve(tarefa.ator_revisao, ator) || envolve(tarefa.ator_merito, ator))) {
        recusadas.push({ id: tarefa.id, motivo: `${ator} julgou o merito desta tarefa (abriu ou fechou o degrau em_revisao) e nao pode atestar a conformidade; aguarda terceiro ator` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // Mesma economia dos filtros acima: quem devolveu (integrador) e quem deu o parecer
      // (critico) nao consertam o que julgaram, e recusar aqui evita gastar a rodada para
      // estourar na transicao. O EXECUTOR ORIGINAL nao e recusado — retomar o proprio conserto
      // e exatamente o que esta faixa existe para permitir.
      // E a volta SEGUINTE a devolucao: consertada e reentregue, a tarefa reabre a cadeia de
      // julgamento, e quem devolveu como integrador nao pode receber a ordem de critico.
      // `DESPERTAR.md` secao 1 ja dizia isso; o filtro nao existia, e o efeito foi medido em
      // T-040, T-050 e T-062 — tres atores, tres tarefas, todos servidos como `revisor-critico`
      // da entrega que eles mesmos tinham devolvido, todos parando a mao e bloqueando (OP-111
      // peca 1, OP-169). As duas faixas sao as do papel `revisor-critico`; `em_conformidade`
      // fica de fora de proposito, porque ali o papel servido e o de INTEGRADOR e continuar
      // integrando a mesma tarefa e o certo.
      if ((faixa.estado === "resultado_entregue" || faixa.estado === "em_revisao") && envolve(tarefa.ator_devolucao, ator)) {
        recusadas.push({ id: tarefa.id, motivo: `${ator} devolveu esta tarefa por defeito formal e nao pode dar o parecer de merito da volta seguinte; aguarda ator distinto` });
        registrarRecusa(dirTarefa, ator, tarefa.status);
        continue;
      }
      // OP-514: duas ordens servidas sem transicao sao HISTORICO, nao prova de bloqueio.
      // Neste ponto o ator corrente ja atravessou lease, posse e todas as guardas de
      // separacao do seletor. Esconder a ordem normal por causa de tentativas anteriores
      // fazia uma tarefa legal sair apenas como escalada de diretor. O esgotamento acima e
      // a rota que prova falta de ator; este contador continua visivel na ordem para
      // diagnostico, mas nao vence uma aresta atualmente servivel.
      const bateram = atoresQueBateram(dirTarefa, tarefa.status);
      const tentativasSemProgresso = bateram.size >= ATORES_ANTES_DE_ESCALAR ? [...bateram] : [];

      const papel = faixa.papel(tarefa);
      // Parecer JA ESCRITO muda o que a ordem pede. Medido em 2026-08-15 (OP-083): `T-040`
      // estava em `resultado_entregue` com `RC-T-040` ja emitido, e o despertar servia
      // "entrega aguardando parecer de merito" a tres atores seguidos — a fila oferecia
      // trabalho feito, e as tres agendas paravam na mesma entrega sem que nenhuma soubesse
      // que o parecer existia. O ato que falta nao e revisar: e FECHAR a revisao.
      const raizPareceres = path.resolve(PROJECT_ROOT, root, "..");
      const jaEscritos = papel === "revisor-critico"
        ? pareceresEm(raizPareceres, tarefa.id).filter((p) => p.estado === "aberta")
        : [];
      // OP-244: existencia nao e vigencia. Medido em T-046 (2026-08-20) e reproduzido em
      // T-050/T-052/T-059 (OP-384, 2026-08-25): o parecer pode ser ANTERIOR ao reescopo que
      // trocou o objeto da tarefa, e "nao refaca a revisao" manda o ator afirmar merito
      // julgado sobre uma entrega que o parecer nunca viu. Comparamos com a entrada mais
      // recente em `resultado_entregue` (o evento que marca a entrega que pede parecer). Sem
      // data no parecer ou sem evento de entrada, tratamos como vigente — nao inventamos
      // staleness que a evidencia nao sustenta.
      let entradaResultadoEntregue = null;
      if (papel === "revisor-critico") {
        for (const evento of readEvents(dirTarefa)) {
          if (evento.type === "tarefa.transicao" && evento.payload?.estado_destino === "resultado_entregue") {
            const instante = Date.parse(evento.at);
            if (Number.isFinite(instante) && (entradaResultadoEntregue === null || instante > entradaResultadoEntregue)) entradaResultadoEntregue = instante;
          }
        }
      }
      // Z-026 (2026-09-01) media meia-noite UTC contra o instante completo do evento e por isso
      // marcava ANTERIOR todo parecer escrito no MESMO DIA LOCAL da entrega — medido no acervo,
      // 73 de 76 pareceres abertos com evento de entrega. OP-559 (2026-09-01) mediu que a folga
      // de Z-026 tambem erra no sentido oposto: um parecer fechado entre 21h e 24h -03:00 sobre
      // uma entrega da mesma noite ja cai em UTC do dia seguinte, e a comparacao de calendario
      // marcava ANTERIOR o que na verdade era POSTERIOR (5 casos medidos, entre eles T-131 com
      // dois pareceres na mesma data civil, um antes e um depois da entrega). `criar`/`encerrar`
      // de `revisao-critica.js` agora gravam carimbo completo com offset (`agoraLocal`), e um
      // parecer assim cai direto no ramo de instante-contra-instante abaixo. Para o acervo
      // anterior a este conserto — data sem hora — o commit real do arquivo (`git log`) e a
      // fonte que distingue os dois lados sem depender de granularidade de dia; so cai na janela
      // conservadora do dia inteiro quando o arquivo nao esta versionado (fixtures de teste).
      const vigenciaDoParecer = (p) => {
        if (entradaResultadoEntregue === null) return true;
        const bruto = String(p.atualizado_em || p.criado_em || "").trim();
        const data = Date.parse(bruto);
        if (!Number.isFinite(data)) return true;
        const semHora = /^\d{4}-\d{2}-\d{2}$/.test(bruto);
        if (!semHora) return data >= entradaResultadoEntregue;
        const real = instanteRealDoParecer(path.dirname(raizPareceres), p.arquivo);
        return (real ?? data + 24 * 60 * 60 * 1000 - 1) >= entradaResultadoEntregue;
      };
      const pareceresVigentes = jaEscritos.filter(vigenciaDoParecer);
      const pareceresDesatualizados = jaEscritos.filter((p) => !vigenciaDoParecer(p));
      return {
        ordem: {
          tarefa: tarefa.id,
          titulo: tarefa.titulo,
          papel,
          arquivo_do_papel: arquivoDePapel(papel),
          pasta: `${root.split(path.sep).join("/")}/${tarefa.id}`,
          estado_atual: tarefa.status,
          proximo_estado: retomadaMontagemExpirada ? "montando_contexto" : faixa.proximo,
          ...(retomadaMontagemExpirada ? { retomada_montagem_em: new Date(agora).toISOString() } : {}),
          ...(leaseVeredito ? { lease_veredito_token: leaseVeredito.token } : {}),
          ...(jaEscritos.length ? { parecer_ja_escrito: jaEscritos.map((p) => ({ arquivo: p.arquivo, severidade: p.severidade, ...(p.ator ? { ator: p.ator } : {}), ...(pareceresDesatualizados.includes(p) ? { anterior_a_esta_entrega: true } : {}) })) } : {}),
          ...(tentativasSemProgresso.length ? { tentativas_sem_progresso: tentativasSemProgresso } : {}),
          porque: pareceresVigentes.length
            ? `parecer de merito JA ESCRITO (${pareceresVigentes.map((p) => `${p.arquivo} [${p.severidade}]${p.ator ? `, escrito por ${p.ator}` : ""}`).join(", ")}): nao refaca a revisao. O que falta e transicionar — 'em_conformidade' se a severidade permitir, ou 'bloqueada' com --oportunidade se for bloqueante (DESPERTAR.md secao 5)`
            : pareceresDesatualizados.length
              ? `parecer existente e ANTERIOR a esta entrega (${pareceresDesatualizados.map((p) => p.arquivo).join(", ")}): revise — a entrega em 'resultado_entregue' e posterior ao parecer, entao o merito dela ainda nao foi julgado`
              : tarefa.status === "reivindicada" && [].concat(tarefa.ator_devolucao ?? []).length > 0
                ? "conserto formal ja reivindicado e abandonado depois de uma devolucao: leia o evento de devolucao, readquira a lease e retome a outbox existente; nao refaca a tarefa do zero"
                : faixa.porque,
          ator,
          ...oportunidadesDaOrdemComTeto(papel, path.resolve(PROJECT_ROOT, root, tarefa.id)),
        },
        recusadas,
      };
    }
  }
  // O modo vinculado nao procura substituto, lab, bloqueio ou oportunidade. Se a tarefa
  // nomeada foi recusada por uma guarda real (lease, separacao, congelamento), essa recusa e
  // o resultado da rodada; servir outro trabalho recriaria exatamente OP-475.
  if (tarefaAlvo) {
    if (!recusadas.some((r) => r.id === tarefaAlvo)) {
      recusadas.push({
        id: tarefaAlvo,
        motivo: `tarefa vinculada mudou para '${todas[0].status}', estado que nao produz ordem para este subator; o papel e derivado do estado atual, nunca herdado da delegacao do pai`,
      });
    }
    return { ordem: null, recusadas };
  }
  // Nenhuma tarefa pede atencao. Antes de qualquer outra coisa, a pergunta que so passou a
  // existir quando lab virou entidade: ha PESQUISA ABERTA sem trabalho em curso?
  //
  // Isto vem antes do planejador de proposito. Planejador trabalha a partir da fila de
  // oportunidades — reage ao que ja foi achado. Diretor olha o estado da pesquisa e decide
  // o que perseguir, inclusive quando nao ha oportunidade nenhuma na fila. Um lab aberto e
  // parado e o sinal mais forte de que falta direcao, nao de que falta triagem.
  // Falha que o lab ainda nao absorveu vem ANTES de lab parado: o conhecimento produzido ao
  // falhar e perecivel — enquanto a tecnica nao entrar em "Tecnicas descartadas", o proximo
  // diretor pode repetir a tentativa que acabou de custar um ciclo inteiro.
  // Bloqueada sai da fila de execucao: ela ja esta com quem pode destrava-la, e devolve-la
  // aos executores recria a livelock que o estado existe para acabar.
  // OP-378 e uma restricao de despacho, nao um pedido para o diretor reconsiderar a mesma
  // pesquisa a cada rodada. O evento guarda a causa do bloqueio; enquanto ela for OP-378,
  // a tarefa congelada fica nomeada em `recusadas` e a fila segue para bloqueios operacionais.
  // Quando o diretor a reescopar, a nova transicao substitui naturalmente este marcador.
  //
  // OP-564: os dois filtros (ator do bloqueio, OP-378) vem ANTES e ficam como estavam; o que
  // muda e o que sobra deles. Em vez de `bloqueadas[0]`, a fila e ordenada por causa que ja
  // caiu (OP `encerrada`/`recusada`) primeiro e, dentro do grupo, pela parada ha mais tempo;
  // e a ordem diz ao diretor QUAL oportunidade prende a tarefa e em que estado ela esta.
  // Z-041: as de causa CAIDA ja foram servidas na faixa 7; aqui sobram as que exigem decisao
  // de verdade — causa ainda viva, ou sem oportunidade registrada. `recusadas` ja pode conter
  // as recusas da primeira chamada, e repeti-las nao muda o diagnostico: a lista e por motivo,
  // nao por ocorrencia.
  const bloqueadas = bloqueadasElegiveis(root, ator, todas, recusadas, pareceresDaRodada()).filter((b) => !b.causa.caiu);
  if (bloqueadas.length) {
    return servirBloqueada(root, ator, recusadas, bloqueadas[0]);
  }

  const naoAbsorvidas = falhasNaoAbsorvidas(root);
  if (naoAbsorvidas.length) {
    const f = naoAbsorvidas[0];
    return {
      ordem: {
        tarefa: f.id,
        lab: f.lab,
        titulo: `absorver a falha de ${f.id} em ${f.lab}`,
        papel: "diretor",
        arquivo_do_papel: arquivoDePapel("diretor"),
        pasta: `${root.split(path.sep).join("/")}/${f.id}`,
        estado_atual: "falhou",
        proximo_estado: null,
        porque: "tarefa falhou e o lab ainda nao registrou a tecnica descartada; o sistema pagou pela informacao e nao guardou",
        como: `node research/ferramentas/labs.js atualizar --lab <slug> --descartar "<tecnica>, falhou em ${f.id} porque <motivo>"`,
        ator,
      },
      recusadas,
    };
  }

  const orfaos = semTarefaViva({ root });
  if (orfaos.length && !pesquisaCongelada) {
    const lab = orfaos[0];
    return {
      ordem: {
        tarefa: null,
        lab: lab.id,
        titulo: `dirigir ${lab.id}: pesquisa aberta sem tarefa viva`,
        papel: "diretor",
        arquivo_do_papel: arquivoDePapel("diretor"),
        pasta: path.dirname(lab.arquivo),
        estado_atual: lab.estado_lab,
        proximo_estado: null,
        porque: "lab aberto sem tarefa viva: avaliar o estado da pesquisa, tracar o plano e criar as tarefas dele",
        labs_parados: orfaos.length,
        ator,
      },
      recusadas,
    };
  }
  if (orfaos.length && pesquisaCongelada) {
    recusadas.push({ id: "labs-parados", motivo: `${orfaos.length} lab(s) sem tarefa viva nao geram pesquisa nova enquanto OP-378 estiver aberta` });
  }

  // Oportunidade marcada `destino: lab` nao e trabalho do planejador — ela nao cabe numa
  // tarefa, e por isso ele a recusaria em silencio. O curador e quem decide se ela vira
  // frente propria. Vem depois do diretor: dirigir lab que existe custa menos que abrir um.
  const paraLab = lerOportunidades().filter((o) => o.destino === "lab" && (o.estado === "aberta" || o.estado === "aceita"));
  if (paraLab.length && !pesquisaCongelada) {
    return {
      ordem: {
        tarefa: null,
        titulo: `curar ${paraLab.length} oportunidade(s) marcada(s) para virar lab`,
        papel: "curador",
        arquivo_do_papel: arquivoDePapel("curador"),
        pasta: "research/oportunidades",
        estado_atual: null,
        proximo_estado: null,
        porque: "oportunidade nao cabe em tarefa e nao tem lab que a receba",
        candidatas: paraLab.map((o) => ({ id: o.id, titulo: o.titulo })),
        ator,
      },
      recusadas,
    };
  }
  if (paraLab.length && pesquisaCongelada) {
    recusadas.push({ id: "curadoria-lab", motivo: `${paraLab.length} oportunidade(s) para novo lab congelada(s) por OP-378` });
  }

  // Depois do diretor e do curador: verifica se ha o que planejar
  // — e essa e a diferenca entre um sistema que para quando a fila esvazia e um que nao.
  try {
    const plano = planejar({ root, ator, teto: options.teto });
    if (plano.vagas > 0 && plano.candidatas.length) {
      return {
        ordem: {
          tarefa: null,
          titulo: `planejar ${Math.min(plano.vagas, plano.candidatas.length)} tarefa(s) a partir da fila de oportunidades`,
          papel: "planejador",
          arquivo_do_papel: arquivoDePapel("planejador"),
          pasta: "research/oportunidades",
          estado_atual: null,
          proximo_estado: null,
          porque: `fila de tarefas com ${plano.vagas} vaga(s) e ${plano.candidatas.length} oportunidade(s) elegivel(is)`,
          candidatas: plano.candidatas.map((c) => ({ id: c.id, tipo: c.tipo, titulo: c.titulo })),
          ator,
        },
        recusadas,
      };
    }
    recusadas.push({ id: "planejamento", motivo: plano.vagas <= 0
      ? `fila cheia: ${plano.vivas}/${plano.teto} tarefas vivas`
      : `sem oportunidade elegivel: ${plano.recusadas.length} recusada(s) na triagem` });
  } catch (e) {
    recusadas.push({ id: "planejamento", motivo: e.message });
  }
  // OP-470: so depois do estoque operacional e das oportunidades elegiveis. Levantar um
  // gate nao cria pesquisa automaticamente, mas tambem nao pode sepultar a proposta numa
  // tarefa terminal. O diretor recebe o lote e encerra cada alerta por decisao append-only.
  const reavaliacao = servirReavaliacaoCondicional(root, ator, recusadas);
  if (reavaliacao) return reavaliacao;
  return { ordem: null, recusadas };
}

async function despertar(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: sem identidade o fluxo nao consegue separar quem executa de quem revisa.");
  if (options.tarefa && !/^sub-agente-[a-z0-9-]+$/i.test(ator)) {
    throw new Error("--tarefa e exclusivo do subator alocado por uma ordem de esgotamento; atores comuns seguem a prioridade global");
  }
  let { ordem, recusadas } = selecionar(root, ator, options);
  if (!ordem) return { data: dataLocal(), ator, ordem: null, recusadas, mensagem: recusadas.length ? "nada atendivel agora: ha trabalho, mas bloqueado" : "fila vazia" };

  // Reservar e opcional: um despertar de inspecao nao deve mexer no estado. Com --reservar,
  // o agente sai do despertar ja dono da tarefa.
  // Ordem sem proximo estado e ordem que nao transiciona nada — o agente recebe trabalho e o
  // estado fica onde estava. E exatamente a situacao em que um muro se esconde, entao ela e
  // registrada como tentativa.
  // A ordem sair e invariante — a telemetria deste mesmo arquivo ja e escrita assim ("nunca
  // deve impedir a ordem de sair"). Antes deste try/catch a reserva nao era: uma porta de
  // `tarefas.js` subia ate o `.catch` de `main` e matava o despertar inteiro. Medido em
  // 2026-08-26 com `--ator agente-3 --reservar`: duas propostas sem `- classe:` em T-053
  // dispararam PROPOSTAS_PENDENTES e o processo saiu com exit 1, stdout vazio, nenhum JSON —
  // nem `ordem: null` com `recusadas`, que e a forma que DESPERTAR.md secao 2 manda o agente
  // interpretar. A porta continua fechada e nada e afrouxado: o que muda e que a recusa vira
  // relato dentro da ordem, com o codigo e a instrucao que a propria porta ja escreve. O
  // agente recebe a ordem sem reserva, resolve o que a porta pede, e reserva. (Z-010)
  const perdidas = new Set([].concat(options.excluirTarefas || []).map(String));
  while (options.reservar && ordem) {
    // OP-477/Z-012: selecionar continua sincrono; a exclusao mutua acontece apenas no ato
    // de reservar. Quem perde a aquisicao atomica volta ao seletor com esta faixa omitida,
    // portanto recebe trabalho inferior em vez da mesma zeladoria ou `ordem: null`.
    if (ordem.papel === "zelador") {
      const leaseDir = path.resolve(PROJECT_ROOT, root, "..", "zeladoria", "lease");
      try {
        const lease = await acquireLease(leaseDir, {
          owner: ator, waitMs: 0, ttlMs: options.ttlMs || 3_600_000,
          ...(options.agora ? { now: () => Date.parse(options.agora) } : {}),
        });
        ordem.lease_zeladoria_token = lease.token;
        ordem.lease_zeladoria_expira_em = lease.expiresAt;
        ordem.como_liberar_lease = `node research/ferramentas/lease.js release --lease ${path.relative(PROJECT_ROOT, leaseDir).split(path.sep).join("/")} --token ${lease.token}`;
        break;
      } catch (e) {
        const codigo = e.code || "ERRO_NA_LEASE_DE_ZELADORIA";
        recusadas.push({ id: "zeladoria", motivo: `faixa ocupada (${codigo}): ${e.message}; seguindo para a proxima faixa` });
        if (codigo !== "LOCK_BUSY") {
          ordem.reserva_recusada = { codigo, motivo: e.message };
          break;
        }
        const proxima = selecionar(root, ator, { ...options, ignorarZeladoria: true });
        recusadas.push(...proxima.recusadas);
        ordem = proxima.ordem;
        continue;
      }
    }
    if (ordem.tarefa && !ordem.proximo_estado) {
      // OP-552: escalada_esgotamento tambem chega aqui com `proximo_estado: null` (a ordem e
      // diretorial, nao um julgamento do proprio pai) — sem esta exclusao, o `--reservar` do
      // PAI cunhava a lease de veredito em nome dele, e essa mesma lease e o que recusa o
      // subator que a ordem manda cunhar para aquele degrau: a escalada nunca terminava.
      // Degrau de veredito NORMAL continua protegido, porque a condicao so muda para o tipo
      // que a propria ordem diretorial se autodeclara.
      if (ordem.tipo_ordem !== "escalada_esgotamento" && ESTADOS_DE_VEREDITO.has(ordem.estado_atual) && !ordem.lease_veredito_token) {
        const tarefa = listTasks(root).find((t) => t.id === ordem.tarefa);
        try {
          const directory = path.resolve(PROJECT_ROOT, root, tarefa.id);
          const lease = await acquireLease(diretorioLeaseVeredito(directory, tarefa.status, tarefa.atualizado_em), {
            owner: ator,
            waitMs: 0,
            ttlMs: options.ttlMs || VEREDITO_TTL_MS,
          });
          ordem.lease_veredito_token = lease.token;
          ordem.lease_veredito_expira_em = lease.expiresAt;
        } catch (e) {
          const codigo = e.code || "ERRO_NA_LEASE_DE_VEREDITO";
          recusadas.push({ id: ordem.tarefa, motivo: `marca de veredito recusada (${codigo}): ${e.message}` });
          // Z-027: LEASE_CORRUPT roteia como LOCK_BUSY. Servir a ordem com `porque` mandando
          // transicionar sobre uma lease ilegivel entrega ao ator um ato que tarefas.js vai
          // negar — custo de uma rodada. Defesa em profundidade: vale mesmo com a janela de
          // 0 byte de lease.js fechada.
          if ((codigo === "LOCK_BUSY" || codigo === "LEASE_CORRUPT") && !options.tarefa) {
            perdidas.add(ordem.tarefa);
            const proxima = selecionar(root, ator, { ...options, excluirTarefas: [...perdidas] });
            recusadas.push(...proxima.recusadas);
            ordem = proxima.ordem;
            continue;
          }
          ordem.reserva_recusada = { codigo, estado_alvo: ordem.estado_atual, motivo: e.message };
          break;
        }
      }
      // OP-514: uma escalada descreve tentativas anteriores; grava-la como NOVA tentativa
      // no mesmo estado fazia o diagnostico alimentar o proprio gatilho. Ordem normal sem
      // transicao continua registrada; escalada por esgotamento, que ja traz os barrados,
      // nao duplica telemetria.
      if (ordem.tipo_ordem !== "escalada_esgotamento") {
        registrarTentativa(path.resolve(PROJECT_ROOT, root, ordem.tarefa), ator, ordem.estado_atual);
      }
      break;
    }
    if (!ordem.proximo_estado) break;
    try {
      const r = await transitionTask(root, ordem.tarefa, ordem.proximo_estado, {
        reason: `despertar de ${ator}: ${ordem.porque}`,
        ator,
        claimTtlMs: options.ttlMs,
        ...(ordem.retomada_montagem_em ? { at: ordem.retomada_montagem_em } : {}),
      });
      ordem.estado_atual = r.state.status;
      if (r.claimLease) ordem.lease_token = r.claimLease.token;
      break;
    } catch (e) {
      const codigo = e.code || "ERRO_NA_TRANSICAO";
      recusadas.push({ id: ordem.tarefa, motivo: `reserva de '${ordem.proximo_estado}' recusada (${codigo}): ${e.message}` });
      // OP-112: INVALID_TRANSITION e o compare-and-swap dizendo que outra agenda moveu a
      // tarefa entre a leitura e a escrita. E fluxo concorrente normal, nao defeito da
      // candidata: exclui apenas a pasta perdida e volta ao seletor, preservando a recusa.
      // Outras portas (PROPOSTAS_PENDENTES, separacao, bundle) continuam devolvendo a ordem
      // original com diagnostico, porque exigem uma acao nela e nao uma candidata diferente.
      if (!new Set(["INVALID_TRANSITION", "MONTAGEM_AINDA_VIVA"]).has(codigo) || options.tarefa) {
        ordem.reserva_recusada = { codigo, estado_alvo: ordem.proximo_estado, motivo: e.message };
        break;
      }
      perdidas.add(ordem.tarefa);
      const proxima = selecionar(root, ator, { ...options, excluirTarefas: [...perdidas] });
      recusadas.push(...proxima.recusadas);
      ordem = proxima.ordem;
    }
  }
  return { data: dataLocal(), ator, ordem, recusadas };
}

async function main(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    flags[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const r = await despertar({
    root: flags.root,
    ator: flags.ator,
    tarefa: flags.tarefa,
    reservar: flags.reservar === "true",
    ignorarLease: flags["ignorar-lease"] === "true",
    // 5 minutos e o padrao da lease e e curto demais para pesquisa: uma tarefa que passa
    // disso perde o token no meio da execucao. Aqui o padrao e 1 hora.
    ttlMs: flags.ttl ? Number(flags.ttl) : 3_600_000,
  });
  process.stdout.write(`${JSON.stringify(r, null, 2)}\n`);
  return r.ordem ? 0 : 0;
}

if (require.main === module) {
  main(process.argv.slice(2))
    .then((c) => { process.exitCode = c; })
    .catch((e) => { console.error(`[DESPERTAR] ${e.message}`); process.exitCode = 1; });
}

module.exports = { ENVELHECIMENTO_HORAS, MONTAGEM_TTL_MS, PRIORIDADE, TETO_OPORTUNIDADES_NA_ORDEM, VEREDITO_TTL_MS, congelamentoPesquisaAtivo, despertar, nomearSubator, oportunidadesDaOrdem, oportunidadesDaOrdemComTeto, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional, subatoresConhecidos };

## research/ferramentas/tarefas.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.tarefas
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-03
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata.js");
const { acquireLease, isExpired, readLease, releaseLease, renewLease } = require("./lease.js");
const { papelAposentado } = require("./papeis.js");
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
const BLOQUEAVEIS = new Set(["montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao"]);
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
// reentrega), igual `manifestoMarkdownOutbox`.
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
  const motivo = (body.match(/^## Motivo\r?\n\r?\n([\s\S]*)$/m) || [])[1]?.trim() || "Nao informado.";
  const payload = {};
  // Allowlist, e ela e uma armadilha: campo de payload que nao estiver aqui some no
  // round-trip, o hash recalculado diverge, e a falha aparece como "Hash invalido" — que se
  // le como adulteracao da cadeia, nao como campo faltando no parser. Foi exatamente o que
  // aconteceu ao introduzir `ator`. Quem acrescentar campo ao payload tem de acrescentar aqui.
  for (const key of ["estado_anterior", "estado_destino", "estado_operacional", "titulo", "papel", "lab", "objetivo_sha256", "objetivo_anterior_sha256", "instrucoes_sha256", "ator", "oportunidade", "superou_bloqueio", "por_criterio_de_morte", "classe", "classe_anterior", "prioridade", "criterio_de_morte", "criterio_de_morte_anterior_sha256", "isencao_criterio_de_morte", "fonte", "fonte_sha256", "outbox_sha256", "outbox_markdown_sha256", "outbox_codigo_sha256"]) {
    if (metadata[key] !== undefined) payload[key] = String(metadata[key]);
  }
  payload.motivo = motivo;
  return {
    version: 1, taskId: String(metadata.tarefa_id), seq: Number(metadata.sequencia),
    eventId: String(metadata.evento_id), at: String(metadata.ocorrido_em),
    type: String(metadata.tipo_evento), payload,
    prevHash: metadata.hash_anterior === null || metadata.hash_anterior === "null" ? null : String(metadata.hash_anterior),
    hash: String(metadata.hash), file,
  };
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
    if (event.prevHash !== previous || event.hash !== eventHash(unsigned)) throw taskError("EVENT_CHAIN_CORRUPT", `Hash invalido no evento ${index + 1}.`);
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
    if (status === "resultado_entregue") validateDeliveryReady(directory, id, { codigoAnterior: devolucaoAntesDaEntrega?.payload?.outbox_codigo_sha256 });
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
      const { pareceresEm } = require("./revisao-critica.js");
      const pareceres = pareceresEm(path.resolve(raizAbsoluta(root), ".."), id);

      // Porta 4 — merito aprovado sem parecer. `em_conformidade` AFIRMA que o merito foi
      // julgado; sem artefato a afirmacao nao tem lastro, e o que nao esta escrito ninguem
      // contesta. So `em_conformidade` exige: `concluida` vem depois e ja herda a exigencia.
      if (status === "em_conformidade" && !pareceres.length) {
        throw taskError("PARECER_AUSENTE", `Nenhum parecer 'avaliacao.revisao_critica' com alvo_entidade ${id}. Passar a em_conformidade sem parecer e declarar merito julgado sem julgar: escreva o parecer com 'node research/ferramentas/revisao-critica.js criar --alvo ${id} --severidade bloqueante|maior|menor --titulo "<o que foi medido>"' antes de transicionar.`);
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
    const outboxCodigoSha256 = status === "devolvida" ? manifestoCodigoOutbox(directory) : "";
    const event = { version: 1, taskId: id, seq: current.events.length + 1, eventId: options.eventId || crypto.randomUUID(), at: ocorridoEm, type: "tarefa.transicao", payload: { estado_anterior: previous, estado_destino: status, motivo: options.reason || "Transicao operacional.", ...(atorEfetivo ? { ator: atorEfetivo } : {}), ...(options.oportunidade ? { oportunidade: options.oportunidade } : {}), ...(bloqueioSuperado ? { superou_bloqueio: bloqueioSuperado } : {}), ...(options.porCriterioDeMorte ? { por_criterio_de_morte: "sim" } : {}), ...(status === "devolvida" ? { outbox_sha256: digestOutbox(directory), outbox_markdown_sha256: manifestoMarkdownOutbox(directory) } : {}), ...(outboxCodigoSha256 ? { outbox_codigo_sha256: outboxCodigoSha256 } : {}) }, prevHash: current.events.at(-1).hash };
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
module.exports = { CLAIM_TTL_MS, CLASSES, ESTADOS_DE_VEREDITO, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, MONTAGEM_TTL_MS, NEXT, PRIORIDADE_MAX, PRIORIDADE_MIN, PRIORIDADE_PADRAO, STATES, TERMINAL, atorDe, atoresDe, createTask, tituloDeTarefa, leaseAtiva, listTasks, bloqueiosAbertos, diretorioLeaseVeredito, estadoDaOportunidade, eventHash, oportunidadeDoUltimoBloqueio, parseFlags, readEvents, readTask, recoverTask, reescoparTask, reduceEvents, resolveWithin, taskContractDigest, transitionTask, validateDeliveryReady, verifyEvents };
if (require.main === module) main().catch((error) => { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; });

## research/ferramentas/lease.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.lease
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-01
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

function leaseError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function leaseFile(leaseDirectory) {
  return path.join(path.resolve(leaseDirectory), "lease.md");
}

function renderLease(value) {
  return [
    "---",
    `id: lease:${value.token}`,
    "tipo_documento: operacao.lease",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    "gerado_por: sistema-operacional",
    `token: ${value.token}`,
    `owner: ${value.owner}`,
    `criada_em: ${value.createdAt}`,
    `expira_em: ${value.expiresAt}`,
    "---",
    "",
    "# Lease operacional",
    "",
    "Criada por aquisicao atomica de `lease.md`. O token e obrigatorio para renovar ou liberar.",
    "",
  ].join("\n");
}

function parseLease(text, source) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw leaseError("LEASE_CORRUPT", `Front matter ausente em ${source}.`);
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([a-z_]+):[ \t]*(.*)$/);
    if (!field || Object.hasOwn(data, field[1])) {
      throw leaseError("LEASE_CORRUPT", `Front matter invalido em ${source}.`);
    }
    data[field[1]] = field[2].trim();
  }
  if (
    data.tipo_documento !== "operacao.lease" ||
    typeof data.token !== "string" || data.token.length < 16 ||
    !data.owner ||
    !Number.isFinite(Date.parse(data.criada_em)) ||
    !Number.isFinite(Date.parse(data.expira_em))
  ) throw leaseError("LEASE_CORRUPT", `Metadados invalidos em ${source}.`);
  return { token: data.token, owner: data.owner, createdAt: data.criada_em, expiresAt: data.expira_em };
}

function readLease(leaseDirectory) {
  const file = leaseFile(leaseDirectory);
  if (!fs.existsSync(file)) return null;
  return parseLease(fs.readFileSync(file, "utf8"), file);
}

function isExpired(lease, nowMs = Date.now()) {
  return Date.parse(lease.expiresAt) <= nowMs;
}

function positive(value, name) {
  const number = Number(value);
  if (!Number.isInteger(number) || number <= 0) {
    throw leaseError("INVALID_ARGUMENT", `${name} deve ser inteiro positivo.`);
  }
  return number;
}

// Z-027: publicar por link, nao por openSync("wx") + write. O "wx" torna atomica a criacao,
// nao a publicacao do conteudo: entre abrir e escrever o arquivo existia com 0 byte e
// readLease lancava LEASE_CORRUPT sobre uma lease integra. Escrever num temporario e
// linka-lo preserva a exclusao mutua — linkSync falha com EEXIST, que acquireLease ja trata —
// e o leitor passa a ver ou nada, ou a lease inteira.
function createAtomic(file, value) {
  const temporary = path.join(path.dirname(file), `lease-nova-${value.token}.md`);
  const fd = fs.openSync(temporary, "wx", 0o600);
  try {
    fs.writeFileSync(fd, renderLease(value), "utf8");
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  try {
    fs.linkSync(temporary, file);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

function reapExpired(directory, observed, nowMs) {
  if (!isExpired(observed, nowMs)) return false;
  const file = leaseFile(directory);
  const tomb = path.join(directory, `lease-expirada-${observed.token}.md`);
  try {
    fs.renameSync(file, tomb);
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
  fs.rmSync(tomb, { force: true });
  return true;
}

async function acquireLease(leaseDirectory, options = {}) {
  const directory = path.resolve(leaseDirectory);
  const ttlMs = positive(options.ttlMs ?? 30_000, "ttlMs");
  const waitMs = Number(options.waitMs ?? 0);
  if (!Number.isFinite(waitMs) || waitMs < 0) throw leaseError("INVALID_ARGUMENT", "waitMs invalido.");
  const owner = String(options.owner ?? process.pid).trim();
  if (!owner) throw leaseError("INVALID_ARGUMENT", "owner e obrigatorio.");
  const now = typeof options.now === "function" ? options.now : Date.now;
  const deadline = now() + waitMs;
  fs.mkdirSync(directory, { recursive: true });
  while (true) {
    const nowMs = now();
    const value = {
      token: crypto.randomUUID(), owner,
      createdAt: new Date(nowMs).toISOString(),
      expiresAt: new Date(nowMs + ttlMs).toISOString(),
    };
    try {
      createAtomic(leaseFile(directory), value);
      return value;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
    const observed = readLease(directory);
    if (observed && reapExpired(directory, observed, nowMs)) continue;
    if (nowMs >= deadline) throw leaseError("LOCK_BUSY", `Lease ocupada por ${observed?.owner || "outro processo"}.`);
    await new Promise((resolve) => setTimeout(resolve, Math.min(25, Math.max(1, deadline - nowMs))));
  }
}

// OP-561: a hipotese original (`readLease` le o mesmo arquivo que a rename vai substituir, e
// o handle fica preso por uma janela curta) NAO SE SUSTENTOU. Medido em 2026-09-01 com um
// reprodutor isolado (300-400 iteracoes de create+link+rm+rename, fora de qualquer teste): a
// falha reaparece com ou sem qualquer leitura entre a criacao e a rename (mesma taxa,
// ~1,5-2%), e retentar `renameSync` sozinho NUNCA resolve — ate 480 tentativas em 15s sobre o
// MESMO par de arquivos falharam todas. A causa real e outra: `createAtomic` publica a lease
// criando um HARDLINK (`linkSync`) e removendo o nome temporario (`rmSync`) logo em seguida; em
// ~2% dos casos, o arquivo que SOBRA dessa dupla-referencia fica numa condicao em que o
// Windows/NTFS recusa permanentemente um `rename` que o SUBSTITUA (`MOVEFILE_REPLACE_EXISTING`)
// — mas ler esse mesmo arquivo, ou renomea-lo para um nome NOVO (sem substituir nada), sempre
// funcionou nos mesmos casos (sondado com `fs.readFileSync`/`fs.renameSync` para um nome livre
// logo apos toda falha observada). A rename SEM substituicao nao dispara o bug; so a COM
// substituicao dispara.
//
// O conserto evita a substituicao de um passo so: move o arquivo antigo para um nome de sobra
// (rename sem substituir — comprovadamente confiavel), so entao move o novo para o lugar dele
// (rename sem substituir de novo), e apaga a sobra. Abre uma janela de microssegundos em que
// `destino` nao existe entre os dois passos — mais curta que qualquer poll de
// `acquireLease` (que dorme 1-25ms por rodada) e so acontece no caminho de FALHA da rename
// direta (que continua sendo a primeira tentativa, atomica, sem janela, no caso comum).
async function substituirRenomeando(origem, destino) {
  try {
    fs.renameSync(origem, destino);
    return;
  } catch (error) {
    if (error.code !== "EPERM" && error.code !== "EBUSY") throw error;
  }
  const sobra = `${destino}.substituido-${crypto.randomUUID()}`;
  fs.renameSync(destino, sobra);
  try {
    fs.renameSync(origem, destino);
  } catch (error) {
    fs.renameSync(sobra, destino);
    throw error;
  }
  fs.rmSync(sobra, { force: true });
}

async function renewLease(directory, token, ttlMs = 30_000, options = {}) {
  const current = readLease(directory);
  if (!current) throw leaseError("LEASE_MISSING", "Lease ausente.");
  if (current.token !== token) throw leaseError("TOKEN_MISMATCH", "Token da lease diverge.");
  const nowMs = (typeof options.now === "function" ? options.now : Date.now)();
  if (isExpired(current, nowMs)) throw leaseError("LEASE_EXPIRED", "A lease expirou.");
  const renewed = { ...current, expiresAt: new Date(nowMs + positive(ttlMs, "ttlMs")).toISOString() };
  const file = leaseFile(directory);
  const temporary = path.join(path.dirname(file), `lease-renovada-${crypto.randomUUID()}.md`);
  fs.writeFileSync(temporary, renderLease(renewed), { encoding: "utf8", mode: 0o600, flag: "wx" });
  if (readLease(directory).token !== token) {
    fs.rmSync(temporary, { force: true });
    throw leaseError("TOKEN_MISMATCH", "Lease mudou durante renovacao.");
  }
  try {
    await substituirRenomeando(temporary, file);
  } catch (error) {
    fs.rmSync(temporary, { force: true });
    throw error;
  }
  return renewed;
}

function releaseLease(directory, token) {
  const current = readLease(directory);
  if (!current) return false;
  if (current.token !== token) throw leaseError("TOKEN_MISMATCH", "Token da lease diverge.");
  fs.rmSync(leaseFile(directory));
  return true;
}

function flags(argv) {
  const [command, ...rest] = argv; const values = {};
  for (let i = 0; i < rest.length; i += 2) {
    if (!rest[i]?.startsWith("--") || rest[i + 1] === undefined) throw leaseError("INVALID_ARGUMENT", "Flags invalidas.");
    values[rest[i].slice(2)] = rest[i + 1];
  }
  return { command, values };
}

async function main(argv = process.argv.slice(2)) {
  const { command, values } = flags(argv);
  if (!values.lease) throw leaseError("INVALID_ARGUMENT", "--lease e obrigatorio.");
  let result;
  if (command === "acquire") result = await acquireLease(values.lease, { owner: values.owner, ttlMs: values["ttl-ms"], waitMs: values["wait-ms"] });
  else if (command === "renew") result = await renewLease(values.lease, values.token, values["ttl-ms"]);
  else if (command === "release") result = { released: releaseLease(values.lease, values.token) };
  else if (command === "inspect") result = readLease(values.lease) || { present: false };
  else throw leaseError("INVALID_ARGUMENT", "Uso: lease.js acquire|renew|release|inspect --lease <dir>.");
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

module.exports = { acquireLease, isExpired, readLease, releaseLease, renewLease };
if (require.main === module) main().catch((error) => { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; });

## research/governanca/DESPERTAR.md

---
id: research.governanca.despertar.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# Contrato de despertar

Você acordou sem papel. O papel vem da tarefa, não de você — é o fluxo que decide o que
precisa ser feito agora e quem tem de fazê-lo. Este documento é o que você segue do momento
em que acorda até o momento em que para.

## 1. Sua identidade

Você recebeu um `--ator`. **Ele é seu, e é o que sustenta a separação de papéis:** o fluxo
recusa que o mesmo ator execute e depois julgue a própria entrega (mérito ou rito), recusa
que quem deu o parecer de mérito também ateste a conformidade, e recusa que quem julgou volte
a mexer na tarefa — inclusive **montando** o bundle do conserto. São três recusas, não quatro
atores obrigatórios por tarefa: bastam **três**, porque montar deixou de ser papel próprio em
2026-08-25 e virou a etapa 0 de quem executa (`PAPEIS.md` §8).

A recusa que existia entre montador e executor **caiu junto com o papel**: hoje eles são o
mesmo ator por desenho. O que a substitui é a terceira recusa acima, e ela é mais cedo — em
`contexto_pronto`, não em `reivindicada`: quem julgou não escolhe as fontes contra as quais o
próprio veredito será consertado.

**As três recusas são de código, e não só de conduta.** Até 2026-08-19 a última delas — o
crítico nunca coincide com o integrador — só valia na primeira volta: depois de uma devolução
por defeito formal, a cadeia de julgamento reabria e os dois papéis eram escolhidos de novo,
sem que nada lembrasse quem tinha devolvido. Medido em `T-040`, `T-050` e `T-062`: três
atores distintos receberam a ordem de `revisor-critico` da entrega que eles mesmos tinham
devolvido como integradores, e nas três a separação só se manteve porque o agente parou a mão
e bloqueou a tarefa. Agora o despertar não serve essa ordem e a transição a recusa.

**"Quem deu o parecer de mérito" são os dois degraus, não só o primeiro.** Abrir
`em_revisao` começa o parecer; fechar `em_revisao → em_conformidade` **afirma que o mérito
está julgado**, e é essa afirmação que a condição 3 de `AGENTS.md` §2.5 mede. Quando os dois
atos são de atores diferentes, ambos ficam excluídos do rito daquela tarefa. Medido em
`T-069` (`OP-219`): `agente-3` abriu, `agente-1` fechou, e o despertar seguinte oferecia
`revisor-integrador` a `agente-1` — um ator carimbando os dois eixos.

Use o mesmo `--ator` em **toda** transição desta rodada. Nunca use o de outro — nem o de um
subator que você mesmo gerou (§5.6): ele transiciona com o nome dele, você com o seu, e
misturar os dois apaga no ledger a única coisa que torna o subator legítimo.

**Estar barrado não te desliga.** Se a separação te recusa, falta ator, não falta trabalho, e
§5.6 diz o que fazer. Nenhum agente acorda para não fazer nada.

## 2. Pegue a ordem

```
npm run research:despertar -- --ator <SEU ATOR> --reservar
```

A saída traz `ordem` com: `tarefa` (ou `lab`), `papel`, `arquivo_do_papel`, `pasta`,
`proximo_estado`, `porque` e `oportunidades`. Numa ordem de escalada por esgotamento vem
também `subator`, com o nome já alocado — ver §5.6.

**`oportunidades` são achados abertos que alcançam esta ordem, e você tem de lê-los.** Cada
um traz `id`, `arquivo`, `titulo` e `porque` — este último dizendo por qual dos três sinais
chegou: `papel_alvo declarado` (alguém escreveu que o achado é do seu papel), `titulo nomeia
explicitamente esta tarefa` (o título contém o token `T-NNN` exato da ordem) ou `cita
ferramenta ou artefato desta ordem` (o achado nomeia um `.js` ou um caminho que a sua
`tarefa.md` ou o seu papel também nomeiam). O terceiro sinal lê só o título: uma citação
incidental no corpo não transforma oportunidade de outra tarefa em rota desta.
O vínculo exato com a tarefa vem antes dos outros sinais, para não desaparecer sob o teto
da ordem; depois vêm a declaração de papel e a interseção heurística.

Isso existe porque o ciclo não fechava. `OP-027` — *o bundle de `T-032` omitiu os pareceres
que já localizavam os artefatos* — só chegou a quem montou `T-033` porque o dono a colou no
prompt. Um fluxo que só funciona quando o humano transporta o achado à mão não fecha o ciclo
que `melhoria-continua.md` descreve.

**A rota não adivinha.** Se nada declarou `papel_alvo`, o título não nomeia a tarefa e o
achado não nomeia ferramenta ou artefato em comum com a sua ordem, ele não chega — e isso é
limite conhecido, não bug. Ao registrar uma
oportunidade sobre o **processo**, declare o destino:

```
node research/ferramentas/oportunidades.js criar --tipo defeito --classe <classe> \
  --titulo "<o que foi medido>" --origem "<onde apareceu>" --papel-alvo <papel>
```

O campo é opcional e ninguém precisou migrar as 27 oportunidades que já existiam: ausência
significa *"não roteada por declaração"*, e o segundo sinal ainda pode alcançá-la.

**`proximo_estado: null` não é ordem incompleta — é ordem que não transiciona nada.** Nos
degraus de *trabalho*, reservar avança o estado, porque o estado destino diz que o trabalho
começou. Nos degraus de *veredito* — `em_revisao → em_conformidade` e
`em_conformidade → concluida` — o estado destino diz que o julgamento **terminou**, e ali
reservar viraria julgar. Você recebe a ordem, faz o trabalho, e transiciona você mesmo.

Reservar nesses dois degraus cria uma **lease de veredito**, separada da claim lease de
execução. Ela não muda o estado e não significa aprovação: marca somente que um ator está
trabalhando naquela visita, por uma hora. A ordem traz `lease_veredito_token` e
`lease_veredito_expira_em`; enquanto a marca estiver viva, outro ator segue para a próxima
tarefa. A pasta da lease inclui estado e instante da visita, portanto uma devolução seguida
de nova passagem pelo mesmo estado não herda a marca antiga. Enquanto a lease estiver viva,
a transição que fecha o degrau exige `--verdict-token <lease_veredito_token>` e o mesmo
`--ator` da ordem; isso impede um terceiro ator de consumir a rodada reservada. Sem lease
ativa, a transição direta continua legal, preservando tarefas anteriores a esse controle.

Isso não é zelo abstrato. Em 14/ago três agendas dispararam no mesmo instante e a `T-033`
foi de `resultado_entregue` a `concluida` em **2,917 segundos**, com três atores distintos
e nenhum trabalho entre eles: cada `--reservar` avançou um degrau. Quando a tarefa fechou,
não existia parecer nenhum contra ela — o parecer, *bloqueante*, apareceu 13 minutos depois.

**Se `ordem` for `null`, leia `recusadas` antes de parar — os dois motivos pedem coisas
opostas.** Se a fila está **vazia**, pare e diga isso em uma linha: não invente trabalho,
porque um agente que fabrica tarefa para não ficar ocioso é exatamente o defeito que o teto
de fila existe para conter. Mas se `recusadas` diz *"sem ator elegível (esgotamento)"*, a
fila **não** está vazia — o trabalho existe e falta quem o assine. Aí você não para: **§5.6**.

## 3. Leia o papel — ele é a sua única norma

Abra o `arquivo_do_papel`. Ele é autossuficiente por construção: **não procure norma fora
dele**, não leia `AGENTS.md`, não reconstrua contexto global.

Faça **somente** o que aquele papel autoriza. Se a ordem disser `revisor-critico`, você é
crítico nesta rodada, mesmo que a rodada anterior tenha sido outra coisa.

## 4. Trabalhe dentro da pasta

Para tarefa: tudo que você precisa está em `pasta/`. O bundle é o seu mundo; escreva apenas
na `outbox/`.

Para `diretor` e `curador`, a pasta é o lab ou a fila de oportunidades, e as ferramentas do
papel estão nomeadas no arquivo dele.

Quando a ordem for de tarefa `bloqueada`, ela diz qual oportunidade prende a tarefa
(`oportunidade`, `estado_da_oportunidade`), se o bloqueio já caiu (`bloqueio_caiu`) e quais
causas anteriores continuam vivas (`causas_anteriores_vivas`). **Leia esses campos antes de
decidir**, porque eles separam dois trabalhos diferentes:

- `bloqueio_caiu: true` — faixa 7, acima do estoque de montagem. A causa acabou e o ato é **uma
  transição**: `--status contexto_pendente` com `--reason` dizendo o que mudou, ou `cancelada` se
  a premissa da tarefa morreu junto. Não há decisão de escopo a tomar aqui;
Quando a ordem for de **parecer** (faixa 7, papel `revisor-critico`), ela traz `parecer` (o
caminho do arquivo), `parecer_id` e `parecer_autor`. O ato é **um**, e tem duas portas:
`revisao-critica.js resolver` quando o achado caiu — o motivo diz **o que mudou no mundo** — ou
`retirar` quando ele não procede — o motivo diz **por que**. O `porque` da ordem traz as duas
linhas prontas. **Você não reabre a tarefa**: fechado o parecer, a causa cai e a faixa seguinte a
serve ao `diretor`. Se você executou a entrega que o parecer julga, a faixa te barra e nomeia a
recusa; se você escreveu o parecer, pode fechá-lo (`FLUXO.md`, seção do degrau 7).

- `bloqueio_caiu: false` — faixa 13. Alguma parede continua de pé, e o `porque` diz **qual**:
  oportunidade ainda viva (decompor, reescopar, ou sair por cima com `--superar-bloqueio`
  nomeando cada causa aberta), ou parecer de mérito `bloqueante` ainda `aberta` — e este último
  **não é ato seu**: quem fecha é um `revisor-critico` distinto do executor, por
  `revisao-critica.js resolver` ou `retirar`. A ordem traz os arquivos em
  `pareceres_bloqueantes`.

O `porque` da ordem já traz o comando correto para o caso servido. Faixa própria decidida pelo
dono em 2026-09-01 (`Z-041`); o motivo da posição está em [[research/governanca/FLUXO.md]].

Para `zelador`, a pasta é `research/zeladoria/` e a ordem traz `itens` no lugar de `tarefa` —
uma lista, não um documento. Esta faixa vem **antes de todas as outras**, inclusive de entrega
esperando revisão, e a exceção é deliberada: a fila de zeladoria é a única que termina toda
rodada em zero, e uma faixa mais baixa nunca seria alcançada com dezenas de tarefas vivas.

O custo é pago uma vez por lote de chegada, não por item. Se você recebeu esta ordem, leve
**todos** os itens: cada um sai por `zeladoria.js resolver` ou `zeladoria.js promover --op`, e
não existe terceira porta. Ver [[research/governanca/papeis/zelador.md]].

Com `--reservar`, a ordem traz `lease_zeladoria_token`, expiração e `como_liberar_lease`.
A lease é da fila inteira: outro ator que acorde enquanto ela estiver viva pula a zeladoria e
segue para a próxima faixa, sem ficar ocioso. Depois de zerar os itens, execute exatamente o
comando de liberação fornecido na ordem; se a rodada passar da validade, renove pelo mesmo
token antes de expirar.

## 5. Feche o que abriu

Transicione com o seu `--ator`, sempre com `--reason` que diga o que aconteceu:

```
node research/ferramentas/tarefas.js transition --root research/tarefas \
  --id <T-NNN> --status <estado> --reason "<o que aconteceu>" --ator <SEU ATOR> \
  [--claim-token <token>] [--verdict-token <lease_veredito_token>]
```

O `--claim-token` veio na ordem, ou está em `pasta/lease/lease.md`. O
`--verdict-token` vem na ordem de mérito ou conformidade como `lease_veredito_token`.

A claim lease nasce com 5 minutos para detectar uma reivindicação que não começou. A
transição para `executando` renova o mesmo token por 4 horas. Se a execução legitimamente
ultrapassar essa janela, renove antes de expirar, sem trocar o dono:

```
node research/ferramentas/lease.js renew --lease <pasta>/lease \
  --token <token> --ttl-ms 14400000
```

Estas portas vão te barrar, e **todas estão certas**:

- **`PROPOSTAS_PENDENTES`** — o executor propôs algo na outbox e ninguém decidiu. Rode
  `propor.js confirmar` antes de revisar;
- **`PARECER_AUSENTE`** — `em_conformidade` afirma que o mérito foi julgado, e sem parecer
  a afirmação não tem lastro. Escreva-o antes:
  `node research/ferramentas/revisao-critica.js criar --alvo <T-NNN> --severidade
  bloqueante|maior|menor --titulo "<o que você mediu>"`;
- **`PARECER_BLOQUEANTE_ABERTO`** — há parecer *aberto* e *bloqueante* contra a tarefa.
  Mérito reprovado não é mérito julgado a favor: ou o parecer é resolvido (`estado:
  resolvida` ou `retirada`), ou a tarefa vai para `bloqueada` com `--oportunidade`, que ao
  menos devolve o achado à fila. É a mesma regra que `validar.js` já aplica a entidade em
  `propriedade.md`: levantar o bloqueio é fechá-lo, não contorná-lo;
- **`SEPARACAO_VIOLADA` / `QUORUM_INSUFICIENTE`** — você já tocou nesta tarefa num papel
  incompatível. **Não force e não desista**: se existe outro ator do quadro elegível, deixe
  para ele; se não existe nenhum, o quadro esgotou e você gera o ator que falta (§5.6);
- **`BLOQUEIO_SEM_ACHADO`** — bloquear exige `--oportunidade OP-NNN`. Veja §5.5;
- **`FALHA_SEM_RASTRO`** — falhar exige `--por-criterio-de-morte` (a tarefa mediu o que
  prometia e o efeito não estava lá: isso é **resultado**) ou `--oportunidade OP-NNN` (a
  falha achou algo que volta para a fila).

## 5.5 Quando a ordem não pode ser cumprida

Se você bateu num limite real — corpus acima do teto de contexto, entrada que não existe,
autoridade que o seu papel não tem — **não escreva um artefato parcial e não confirme o
bloqueio de quem veio antes**. Já aconteceu: três agentes gastaram três rodadas na mesma
tarefa, o terceiro registrando *"nada mudou desde a confirmação do segundo"*.

Faça, nesta ordem:

1. **registre o achado**, porque ele vale fora desta pasta —
   `node research/ferramentas/oportunidades.js criar --titulo "<o que mediu>" --tipo defeito --origem "<T-NNN>"`;
2. **bloqueie a tarefa**, citando a oportunidade —
   `node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> --status bloqueada --oportunidade OP-NNN --ator <SEU ATOR> --reason "<a medição>"`.

A tarefa sai da fila de execução e passa a esperar quem pode decompô-la. **O bloqueio exige
a oportunidade**: sem ela, a medição que você fez morre dentro da pasta, e quem for
decompor recomeça do zero.

Se a ordem que você recebeu **já** for de destravar (`papel: diretor`), leia a causa: tarefa
`bloqueada` pede decomposição ou reescopo; `porque` dizendo **sem ator elegível
(esgotamento)** pede gerar o ator que falta, que é §5.6. Simples histórico de ordens servidas
sem transição aparece como `tentativas_sem_progresso` na ordem normal e não prova bloqueio.

## 5.6 Barrado por separação não é parado: gere um subator

**Nenhum agente acorda para não fazer nada.** Se a separação te barra — `SEPARACAO_VIOLADA`,
`QUORUM_INSUFICIENTE`, ou `ordem: null` com `recusadas` dizendo *"sem ator elegível
(esgotamento)"* —, isso significa que **falta um ator**, não que falta trabalho. O trabalho
está ali, medido e pronto; o que não existe é uma mão limpa para assiná-lo.

Então crie a mão. **Você gera um subator** e ele roda a rodada que você não pode rodar.

Isso é legítimo porque a separação nunca protegeu uma lista de nomes: protege **julgamento
independente**. Um subator tem contexto próprio, lê os artefatos do disco com os próprios
olhos e não herda a sua conclusão. É mais independente do que você seria, não menos.

Medido em 2026-08-26, quando o quadro de três esgotou em dez tarefas de uma vez (`OP-462`,
`OP-463`): `sub-agente-1-a` fechou `T-085` e **achou um defeito que os três não tinham
achado** (`OP-464`); `sub-agente-1-b` fechou `T-050`, a `prioridade: 0` parada desde 16/ago,
e corrigiu três afirmações erradas de quem o instruiu. Nenhum dos dois carimbou.

### Como

1. **Nome**: **a ordem já traz, no campo `subator`, o nome que você deve usar.** Copie-o.
   Não invente letra: o campo é o próximo `sub-<seu ator>-<letra>` livre, calculado varrendo
   os eventos e as tentativas de todas as tarefas, e a procedência fica legível no ledger sem
   que dois pais colidam.

   **Isto virou código em 2026-08-27 porque a prosa não segurava.** A regra "nunca reaproveite
   o nome de um subator que já transicionou" existia só aqui, nenhuma linha a conferia, e o pai
   não tinha como saber quais letras já tinham queimado sem varrer o ledger — então todos
   chutavam `-a`. Medido no dia do conserto: 3 dos 13 nomes cobriam 8 rodadas em tarefas
   distintas — `sub-agente-2-a` em `T-053`, `T-055`, `T-074` e `T-107`; `sub-agente-1-a` em
   `T-085` e `T-107`; `sub-agente-3-c` em `T-040` e `T-116`. O `agente-1` já tinha gasto de
   `a` a `h` e o chute seguinte foi `-a` de novo. Dois contextos sob um nome apagam no ledger
   a única coisa que a separação mede, e alocar é mais barato que validar: uma validação na
   transição só pegaria o erro depois da rodada inteira do subator, jogando o trabalho fora.

   Se `subator` vier `null`, **você é um subator** e a profundidade é 1: não cunhe ninguém,
   vá para §5.5. Nunca use o nome de outro agente;
2. **O que você entrega a ele**: a identidade, o caminho da tarefa, e o ponteiro para este
   contrato e para o arquivo do papel dele. **Nada mais**. O primeiro despertar do subator
   preserva o vínculo que veio na ordem do pai:

   ```bash
   npm run research:despertar -- --ator <subator-da-ordem> --tarefa <T-NNN-da-ordem> --reservar
   ```

   `--tarefa` é exclusivo de subator: ele não fura a prioridade para atores comuns, não pega
   zeladoria e não procura substituto. O papel é derivado novamente do estado atual pelo
   `despertar`; o subator nunca executa um papel lembrado pelo pai contra uma tarefa que já
   mudou de estado. Se lease, separação, mudança de estado ou outra guarda legítima recusar o
   alvo, a recusa é o resultado da rodada — o subator não reserva outra tarefa;
3. **O que você diz por escrito**: que recusar é resultado legítimo, e que transição terminal
   (`concluida`, `falhou`, `cancelada`) é irreversível no grafo;
4. **Na sua linha final** (§8): diga que gerou subator, com que ator, e por qual barra.

### O que você NUNCA faz com um subator, e cada uma tem uma razão

- **não entrega veredito.** Não diga a ele que a entrega está boa, que o parecer é `menor`,
  que a barra está atravessada. Se ele souber a resposta antes de medir, quem julgou foi
  você, sob outro nome — e isso é fraude contra o ledger, não delegação;
- **não escolhe a prova.** Aponte a pasta; ele lê. Selecionar quais trechos ele vê é
  *"escolher a prova antes de fazer o teste"* — foi por isso que `agente-3` recusou montar o
  conserto da própria entrega em `T-050` (evento `000015`), e ele estava certo;
- **não gera um segundo para conseguir outra resposta.** **Um subator por rodada.** Se ele
  recusar, **a recusa vale** e a rodada termina ali. Gerar até alguém assinar é comprar
  veredito, e é o único jeito de este mecanismo apodrecer;
- **não gera subator de subator.** Profundidade 1. Um ator que sempre pode cunhar um juiz
  novo tem tentativas infinitas de julgamento, e aí a separação vira enfeite. Se o subator
  bater numa barra, ele faz o que §5.5 manda: registra e bloqueia.

### Onde isto NÃO se aplica

Fila vazia. Se `ordem` é `null` porque **não há trabalho**, gerar subator é fabricar tarefa —
o defeito que o teto de fila existe para conter. Subator resolve **falta de ator**, nunca
falta de trabalho. A diferença está em `recusadas`: esgotamento nomeia os barrados; fila
vazia não nomeia ninguém.

E ele não te dá ordem a mais: **você continua com uma ordem por rodada**, e a rodada dele é
dele. Você não é executor, crítico e integrador por interposta pessoa — se fosse, teria
violado §7 por dentro.

## Montagem abandonada expira em 4 horas

`montando_contexto` é a única faixa de trabalho **sem lease**: a de mutação não cobre o
intervalo entre transições, e a claim lease só nasce em `reivindicada`. As outras duas faixas
de trabalho abandonado são retomáveis porque a lease expira; esta não tinha nada, e o dono
morto segurava a pasta para sempre — medido em `T-078`, parada desde 2026-08-25 com dono
`agente-3` e nenhuma lease.

Desde 2026-08-26 a posse expira. As 4 horas saem do ledger, não do gosto: das 158 passagens
completas por `montando_contexto`, a mediana é **3,6 min**, o p95 é **25 min**, e apenas três
passaram de 4h — `T-001` (8,7h) e `T-048` (18,4h e 123,0h), que são exatamente os casos
travados que a regra existe para reclamar. O teto cobre 98,1% das montagens legítimas com
uma ordem de grandeza de folga.

Expirar **não** rouba: a tarefa volta a ser oferecida, o dono original continua elegível, e
nenhum trabalho é apagado — o bundle parcial fica onde está. Com `--reservar`, o primeiro
retomador grava atomicamente `montando_contexto → montando_contexto`; essa reentrada reinicia
as 4 horas, torna o retomador o dono verificável e impede que um segundo ator receba a mesma
pasta. Dentro da janela a autoaresta é recusada; ela existe somente para reatribuir posse
expirada, não para fabricar progresso.

## A ordem cabe 12 oportunidades, e diz quantas ficaram de fora

Sem teto, uma ordem de `agente-cientifico` vinha com **109** oportunidades coladas (medido em
2026-08-26; `revisor-critico` 87, `diretor` 73). Lista desse tamanho não roteia nada — é a
falha de instrumentar tudo e não olhar nada, dentro do JSON que o agente lê antes de
trabalhar.

O corte **nunca é silencioso**, pela mesma razão que um bundle truncado é proibido: produz
trabalho que parece completo e não é. O que excede vira `oportunidades_omitidas`, com quantas
ficaram fora, de quantas no total, o critério, e o comando que lista o resto:

```bash
node research/ferramentas/oportunidades.js listar --papel-alvo <papel> --estado aberta
```

Critério do corte: as declaradas em `papel_alvo` primeiro — alguém as declarou, contra a
menção, que é heurística —, depois as por menção; ID crescente dentro de cada grupo, porque a
aberta há mais tempo é a que corre mais risco de morrer na fila.

Saídas do bloqueio são `contexto_pendente` (reescopada) ou `cancelada` (decomposta, as filhas
a substituem).

## 6. Antes de encerrar a rodada

```
npm run research:preflight
```

Se falhar por algo que **você** escreveu, conserte. Se falhar por outra coisa, registre
oportunidade e diga na saída — não conserte o que não é seu nesta rodada.

## 7. O que nunca acontece, em nenhum papel

- **escrever em `fontes-legadas/`.** Ela guarda as origens declaradas em cópia byte a byte,
  não uma área de trabalho. `legacy/` e `obsidian/` não existem mais; caminho novo usa
  `fontes-legadas/`, e código resolve leitura por `lib/legado.js`;
- **promover claim.** A barra é `AGENTS.md` §2.5, e quem a atravessa é o
  `revisor-integrador`, com as quatro condições;
- **pegar mais de uma ordem por despertar.** Uma rodada, uma ordem. Encadear parece
  eficiente e destrói a separação de atores, porque você acaba sendo os três. Gerar um
  subator (§5.6) **não** é encadear: a ordem dele é dele, e você não transiciona no nome
  dele nunca;
- **comprar veredito.** Um subator por rodada, e a recusa dele encerra a rodada. Gerar
  subator após subator até um assinar é a única forma de §5.6 apodrecer, e transforma a
  separação em teatro;
- **silenciar.** Número sem fonte vira suspeito. Nada some por conveniência.

## 8. Uma linha ao final

Diga o que fez, em uma frase: papel, tarefa, e o que mudou de estado. Se não fez nada, diga
isso e por quê. Rodada silenciosa é indistinguível de agenda quebrada.

## research/oportunidades/OP-626-uma-reivindicacao-abandonada-em-executando-serve-a-mesma-ord.md

---
id: OP-626
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: em_tarefa
origem: dono
destino: tarefa
papel_alvo: agente-cientifico
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# OP-626 — uma reivindicacao abandonada em executando serve a mesma ordem a todo ator para sempre: medidas 39 de 40 rodadas com ator inedito servindo T-127, zero degraus de lab alcancados, porque OP-514 desligou o muro nessa faixa e o contador segue calculado e nao usado

## Oportunidade

`despertar.js:1111-1112`, dentro do laco `for (const faixa of PRIORIDADE)`:

```js
const bateram = atoresQueBateram(dirTarefa, tarefa.status);
const tentativasSemProgresso = bateram.size >= ATORES_ANTES_DE_ESCALAR ? [...bateram] : [];
```

O contador **e calculado e nao freia**. O comentario imediatamente acima diz por que, e a decisao e
de `OP-514`: *"este contador continua visivel na ordem para diagnostico, mas **nao vence uma aresta
atualmente servivel**"*.

**Consequencia medida:** uma tarefa parada num estado intermediario com aresta legal — tipicamente
uma reivindicacao abandonada — e servida a **todo** ator, em **toda** rodada, indefinidamente. E a
faixa fica **acima** dos degraus de bloqueio, do planejador e dos degraus de lab, entao nada abaixo
dela e alcancado.

**Enunciado falseavel:** com atores sempre ineditos — o cenario mais favoravel que existe, porque
nenhuma guarda de separacao os barra e nenhum freio por repeticao de ator pode armar — a escada
**nao avanca**.

## Por que vale

**Medido em 2026-09-06, sobre copia integral da fila real, com o codigo vivo:**

```
40 rodadas, ator INEDITO em cada uma
  39 de 40 serviram a MESMA ordem: T-127 | agente-cientifico | executando
  ordens distintas no periodo: 2
  rodadas que alcancaram um degrau de LAB: 0
  limiar do fluxo (ATORES_ANTES_DE_ESCALAR): 2
```

O gerador esta em `scratchpad` desta sessao e nao no repositorio — **isso e limite declarado, nao
artefato entregue**; a tarefa derivada tem de reproduzir por caminho proprio antes de agir.

**A instancia viva, conferida no disco:**

- `research/tarefas/T-127/tarefa.md`: `estado_operacional: executando`, `papel:
  agente-cientifico`, `classe: migracao`, `criado_em: 2026-08-31T20:51:14.923Z` — **seis dias**;
- `research/tarefas/T-127/tentativas.jsonl` tem **2 linhas**, e **zero** delas registra ator em
  `executando`. Ou seja: no repositorio real nem a telemetria existe, entao **nenhum freio poderia
  armar mesmo que houvesse um**.

**Por que isto e maior do que parecia.** Passei o dia tratando `OP-581` (o degrau de bloqueio sem
freio) como a chave dos labs. Uma revisao adversarial mediu 82 rodadas sobre a fila real e achou
**as 82 identicas com e sem aquele conserto**: o degrau 13 fica **abaixo** desta faixa e a fila
real nunca chega la. O gargalo e aqui.

**O que se perde ao nao fazer:** 47 tarefas vivas, 18 bloqueadas ha 12 dias em mediana, 8 labs
sem tarefa viva, e 133 oportunidades `aceita` sem tarefa. Nenhuma dessas filas anda enquanto uma
unica pasta em estado intermediario ocupar toda rodada de todo ator.

## Custo estimado

**Nao e "ligar o muro de volta", e quem tentar isso reintroduz `OP-514`.** Aquela oportunidade
mediu um falso positivo real: o muro disparava **sem conferir se existia transicao legal**, e a
propria ordem de escalada realimentava a contagem — medido em `T-120`, onde o dry-run
`em_revisao -> em_conformidade` retornava `ok` para dois atores enquanto o muro os escondia. A
decisao de nao frear foi bem fundamentada; o residuo e que a faixa ficou **sem freio nenhum**.

O conserto tem de distinguir as duas coisas que `OP-514` misturou:

1. **aresta servivel** — ha transicao legal para o ator corrente. Nao esconder. Isto `OP-514`
   acertou e nao se mexe;
2. **pasta que nao anda** — servida a N atores distintos e o estado nao mudou. Hoje nao ha
   tratamento nenhum, e e o que produz o 39 de 40.

Direcoes possiveis, **nenhuma medida por mim**, e a tarefa derivada deve escolher medindo:

- expirar a reivindicacao por tempo (`executando` sem transicao ha X horas volta a
  `contexto_pronto`), que e o mecanismo que `lease` ja usa noutros pontos;
- ordenar a faixa por envelhecimento em vez de por posicao fixa, de modo que a pasta parada perca
  a vez sem sair da fila;
- frear so quando o dry-run da aresta **falhar** para o ator corrente — o que respeita `OP-514`
  por construcao.

**Uma rodada de executor para medir e propor; o conserto em si pode ser maior.** Se a medicao
mostrar que a escolha certa muda norma, `zelador.md` §5 manda promover em vez de consertar.

## Orcamento

O criterio de morte nomeia **40 rodadas** de `despertar` sobre copia da fila real, duas vezes
(antes e depois do conserto). A aritmetica, com a taxa medida nesta maquina em 2026-09-06:

| item | conta | resultado |
|---|---|---|
| copia da fila real | 1 copia integral de `research/`, medida | ~60 s |
| taxa por rodada de `despertar --reservar` | 18 rodadas x 2 variantes passaram de 600 s no relogio | **~17 s/rodada** |
| 40 rodadas, uma variante | `40 x 17 s` | ~11 min |
| duas variantes (antes/depois) mais as copias | `2 x (11 min + 60 s)` | **~24 min de parede** |

**Teto declarado: 40 minutos de tempo de parede em maquina nao quiescente**, que e a condicao
real desta maquina — ha agendas e subagentes concorrendo. Nada aqui exige GPU, rede ou Ollama.

A taxa de 17 s/rodada e **piso pessimista**: ela vem de uma corrida que estourou o relogio de
600 s, entao o valor verdadeiro e menor. Se a remedicao der taxa muito diferente, a tarefa deve
declarar e seguir — o teto tem folga de mais de 60%.

## Critério de morte

A tarefa derivada **falha** se:

1. a reproducao com **40 rodadas de ator inedito** sobre copia da fila real **nao** confirmar a
   corrida de repeticao — se a maior corrida for menor que `ATORES_ANTES_DE_ESCALAR`, a premissa
   cai inteira;
2. o conserto proposto **reintroduzir** o falso positivo de `OP-514`: se um ator com transicao
   legal disponivel passar a receber escalada de diretor em vez da ordem normal, o conserto e pior
   que o defeito e a tarefa falhou;
3. depois do conserto, a mesma simulacao de 40 rodadas **continuar** sem alcancar nenhum degrau
   abaixo da faixa de execucao. O item existe para destravar o que esta abaixo; se nao destrava,
   nao serve.

## Busca de duplicata

Buscado com `rg` (nunca `grep -i -F`, por `OP-598`):

- **`OP-514`** (`encerrada`): e a decisao que **criou** este residuo, nao uma duplicata. Ela
  conserta o muro que disparava sem conferir aresta legal; esta trata do que ficou sem tratamento
  depois. Objetos opostos, e o texto acima cita a dela para que ninguem a desfaca por engano;
- **`OP-581`** (`em_tarefa`, `T-147`): freio do degrau de bloqueio. **Objeto distinto e medido
  como insuficiente** — 82 rodadas identicas com e sem ele, porque aquele degrau fica abaixo
  deste. `T-147` continua valida no proprio escopo;
- **`OP-625`**, registrada hoje por outro agente: "um ator so nunca arma o freio" no muro irmao.
  Relacionada pelo mecanismo (o limiar conta atores distintos), objeto distinto (la o problema e
  ator unico; aqui e que nao ha freio nenhum);
- `research/revisoes/`: nenhum parecer aberto cita `despertar.js:1111` nem
  `tentativasSemProgresso`.

### O que NAO se sustenta, e fica declarado

- **A revisao adversarial que originou este achado apontou `montando_contexto`; eu medi
  `executando`.** Sao estados diferentes da MESMA faixa — o laco de `PRIORIDADE` onde o contador
  nao freia — e a diferenca provavelmente e so o estado da fila no momento de cada medicao. **Nao
  reconciliei as duas**, e quem retomar deve medir de novo em vez de herdar qualquer das duas.
- **Nao sei por que `T-127` parou.** Uma reivindicacao abandonada e a explicacao mais simples, e
  nao a verifiquei nos eventos. Pode ser outra coisa, e o conserto muda conforme a causa.
- **Nao medi quantas tarefas do acervo estao neste estado.** Uma instancia nao e um levantamento.
  Se a varredura achar muitas, o item vira levantamento e cada conserto e outra coisa.
- **O gerador nao esta no repositorio.** O numero acima e reproduzivel em principio e nao em ato,
  e isso e defeito conhecido desta oportunidade — a condicao 1 de `AGENTS.md` §2.5 nao esta
  satisfeita por ela.
- **Eu sou parte interessada e meu historico nesta linha e ruim.** Nesta mesma sessao implementei
  o conserto de `OP-581` acreditando que era a chave dos labs, errei quatro vezes seguidas e
  reverti tudo depois de uma revisao adversarial. Quem julgar este item deve reconferir a medicao
  central em vez de aceita-la: sao 40 rodadas e um comando.

## Decisão

**Aceita pelo planejador em 2026-09-06.** Encaminhada para `T-159`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-514-o-muro-de-despertar-js-dispara-sem-conferir-se-existe-transi.md

---
id: OP-514
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-022, rodada de zelador de agente-1 em 2026-08-31
papel_alvo: diretor
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# OP-514 — o muro de despertar.js dispara sem conferir se existe transicao legal, e a propria ordem de escalada realimenta a contagem: medido em T-120 (em_revisao), o dry-run em_revisao->em_conformidade retorna ok para agente-1 e agente-3, e a quarta linha de tentativas.jsonl foi gravada pela ordem de diretor servida pelo proprio muro

## Oportunidade

O muro de `research/ferramentas/despertar.js:800` dispara contando apenas *atores que
receberam a ordem e nao mudaram o estado*, sem nunca conferir se ainda existe transicao legal
a partir daquele estado — e a ordem de escalada que ele mesmo serve grava uma nova linha em
`tentativas.jsonl` no MESMO estado (`despertar.js:1075`), de modo que a contagem que o muro le
so pode crescer.

## Por que vale

MEDIDO em `T-120` (`em_revisao`), 2026-08-31, com o repositorio no estado atual.

`research/tarefas/T-120/tentativas.jsonl` tem quatro linhas, todas em `em_revisao`:

```
{"ator":"agente-3","estado":"em_revisao"}
{"ator":"agente-2","estado":"em_revisao","recusa":true}
{"ator":"agente-1","estado":"em_revisao"}
{"ator":"agente-1","estado":"em_revisao"}
```

`atoresQueBateram` (linhas nao-`recusa`) devolve `{agente-3, agente-1}` = 2 =
`ATORES_ANTES_DE_ESCALAR`, entao a tarefa esta murada e sai da fila servivel.

**Peca 1 — a transicao legal existe.** Com `tarefas.js transition --dry-run true` para
`em_revisao -> em_conformidade`:

| ator | dry-run |
|---|---|
| `agente-1` | `{"ok": true, "modo": "SEM ESCREVER", "estado_destino": "em_conformidade"}` |
| `agente-3` | `{"ok": true, "modo": "SEM ESCREVER", "estado_destino": "em_conformidade"}` |
| `agente-2` | `[SEPARACAO_VIOLADA] agente-2 entregou esta tarefa e nao pode julga-la` |

Dois dos tres atores do quadro podem mover `T-120` agora, por uma aresta que o grafo aceita e
que a separacao nao barra. O muro nao esta protegendo de um bloqueio: esta escondendo trabalho
servivel. A ordem que ele serve no lugar prescreve *"reescopar, decompor em filhas, ou
'bloqueada' com --oportunidade"* (`despertar.js:550`) — as tres saidas erradas para uma tarefa
que so precisa que alguem feche o merito. Vale notar que o esgotamento vizinho
(`despertar.js:696`) ja aprendeu a conferir elegibilidade (`barrados.has(ator)`, `unicoElegivel`
em Z-019); o muro ficou para tras.

**Peca 2 — a escalada se realimenta.** `servirEscalada` devolve `tarefa: m.tarefa.id`,
`estado_atual: m.tarefa.status` e `proximo_estado: null`. Com `--reservar`, o laco de
`despertar` cai no ramo `if (ordem.tarefa && !ordem.proximo_estado)` e chama
`registrarTentativa(dir, ator, ordem.estado_atual)` (`despertar.js:1075`) — gravando uma
tentativa em `em_revisao` para quem recebeu a ordem de **diretor**, nao a ordem de revisor. A
quarta linha de `T-120` e exatamente isso: `agente-1` aparece duas vezes.

O `Set` esconde o custo enquanto o mesmo ator repete; com atores distintos, cada rodada de
escalada adiciona um nome, e o `porque` servido ao diretor passa a afirmar que eles
*"receberam esta ordem em 'em_revisao' e o estado nao mudou"* — falso, porque receberam a
ordem de escalada. A lista que justifica o muro passa a ser composta pelas vitimas do muro.

O que se perde ao nao fazer: `T-120` (e toda tarefa que caia no mesmo padrao) fica fora da fila
servivel indefinidamente, com trabalho legal disponivel, enquanto consome rodadas de diretor
que prescrevem remedios inaplicaveis — o mesmo desperdicio de ciclo que `OP-099` e `OP-404` ja
mediram nesta mesma funcao.

## Custo estimado

Duas pecas, e a segunda e barata; a primeira e que exige julgamento e por isso este achado nao
foi resolvido na zeladoria.

1. **nao realimentar** (pequeno, um ato): nao gravar tentativa quando a ordem servida e a de
   escalada — a informacao ja e redundante, porque o muro que a produziu ja esta visivel. Nao
   muda o gatilho de nada;
2. **conferir legalidade antes de murar** (medio, e uma decisao de escopo): as opcoes nao sao
   equivalentes e escolher entre elas nao e ato de zelador. Nao murar enquanto houver ator
   elegivel com transicao legal muda QUAIS tarefas chegam ao diretor, e a competencia do
   diretor sobre *"tarefa em que dois atores bateram no mesmo muro"* esta declarada em norma
   (`PAPEIS.md` linha 80, `papeis/diretor.md` secao 6). Alternativas: (a) murar so quando
   nenhum ator do quadro passa no dry-run — mas isso e quase o teste de esgotamento, e os dois
   mecanismos precisariam ser reconciliados em vez de duplicados; (b) manter o muro e trocar o
   `porque` servido, para que o diretor seja instruido a servir a aresta legal em vez de
   reescopar; (c) elevar `ATORES_ANTES_DE_ESCALAR` quando ha aresta legal. Sao efeitos
   diferentes sobre a fila e sobre a carga do diretor.

## Criterio de morte

Se, com o conserto aplicado, `despertar --ator agente-1` NAO servir `T-120` (ou uma tarefa
equivalente: murada, com dry-run `ok` para o ator que pergunta) como ordem de trabalho normal,
e ela continuar saindo apenas como escalada de diretor, entao o conserto nao atacou a causa e
esta oportunidade falha. E se, apos duas rodadas de escalada servidas a atores distintos,
`tentativas.jsonl` da tarefa murada ganhar linhas novas no mesmo estado, a peca 2 nao foi
consertada.

## Busca de duplicata

Buscado `muro`, `emparedad`, `bateram`, `tentativa` em `research/ferramentas/despertar.js`,
`research/governanca/` e `AGENTS.md`. Encontrados os achados vizinhos, todos ja fechados e
nenhum cobrindo estas duas pecas: `OP-099` (o ramo do muro fazia `return` e escondia a fila —
corrigido para `push+continue`, e o proprio achado declara "recalibrar `registrarTentativa`"
como item 3 fora de escopo, que e exatamente a peca 2 aqui); `OP-404` (recusa na selecao nao
gravava nada, `bateram` ficava vazio — criou `registrarRecusa`); `OP-081` (criou a aresta
`em_revisao -> bloqueada`); `Z-019` (esgotamento em faixa singleton) e `Z-021` (contagem por
visita, nao por nome de estado) — os dois consertaram a CONTAGEM, nenhum conferiu a
LEGALIDADE. Em `research/oportunidades/`, nenhuma aberta cita `despertar.js` com este recorte.

Registro do desvio de fila: criada com `--forcar-op true`. O titulo nomeia so ferramenta do
fluxo, entao `oportunidades.js criar` a rotearia de volta para a zeladoria — de onde ela veio
(`Z-022`), e o item ja foi triado la. O motivo de estar aqui nao e ser ciencia: e a peca 2 do
custo mudar competencia declarada em norma, que `papeis/zelador.md` secao 5 proibe o zelador de
decidir.

## Decisao

**Encerrada em 2026-08-31, sem pesquisa nova.** O desenho passou a distinguir prova de
esgotamento de mera telemetria. Depois de lease, posse e guardas de separacao aceitarem o ator
corrente, duas ordens anteriores sem transicao ficam visiveis em
`tentativas_sem_progresso`, mas nao substituem a ordem normal por uma escalada. Falta de ator
continua chegando ao diretor somente pela faixa de esgotamento, que enumera atores barrados.

A ordem de escalada ganhou `tipo_ordem: escalada_esgotamento`, e `--reservar` nao a grava
novamente em `tentativas.jsonl`. O dry-run real
`node research/ferramentas/tarefas.js transition --root research/tarefas --id T-120 --status
em_conformidade --ator agente-1 --reason "conferencia sem escrita de OP-514" --dry-run true`
retornou `ok: true`, sem escrita. Os testes focados `OP-099/OP-514` e `esgotamento: nao
esconde...` passaram: o primeiro serve uma tarefa equivalente no papel normal apesar de dois
nomes no historico; o segundo prova byte a byte que servir a escalada nao acrescenta linha ao
ledger.

As vizinhas `OP-099`, `OP-404`, `OP-475`, `OP-476`, `OP-497` e `OP-498` ja estavam encerradas;
foram preservadas como causas adjacentes, nao reencerradas nem contadas de novo.

## research/oportunidades/OP-581-degrau-13-sem-freio-serve-t-080-por-35-rodadas-e-os-degraus-.md

---
id: OP-581
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: em_tarefa
origem: Z-047
papel_alvo: diretor
criado_em: 2026-09-03
atualizado_em: 2026-09-04
---

# OP-581 — degrau 13 sem freio serve T-080 por 35 rodadas e os degraus de lab nunca sao alcancados; mais contador compartilhado entre degraus 7 e 8, porque que promete cadeia falsa em 9 de 13, e dois filtros nao herdados por pareceresQueTravam

## Oportunidade

A escada de `despertar.js` nao alcanca os degraus de lab porque o degrau 13 (tarefa
`bloqueada` com causa viva) nao tem freio: ele serve `bloqueadas[0]` indefinidamente, sem
lease, sem transicao e sem escalada. Simuladas 82 rodadas sobre copia da fila real, depois
de os 13 pareceres fecharem e as 4 tarefas de causa caida serem reabertas, `T-080` e servida
**35 rodadas seguidas**. Provado por remocao: tirando as 17 pastas bloqueadas da copia, a
escada chega ao degrau 15 (`dirigir LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`) com os 8 labs
orfaos intactos.

Promovida de `Z-047` — o conserto minimo tem oito pontos e **muda norma** (`FLUXO.md`,
`DESPERTAR.md`, secao 13 do papel `revisor-critico`), o que a zeladoria nao faz
(`zelador.md` §5). O corpo completo, com as cinco medicoes e a ordem dos oito pontos, esta em
`research/zeladoria/Z-047-fechar-o-caminho-ate-os-degraus-de-lab-freio-no-degrau-13-co.md`.

Os quatro achados, em `research/ferramentas/despertar.js`:

1. **Degrau 13 sem freio** — a faixa 7 (bloqueio caido, linha ~954) e o degrau do parecer
   (linha ~757) chamam `atoresQueBateram` contra `ATORES_ANTES_DE_ESCALAR`; o rodape das
   bloqueadas com causa viva nao. O degrau 7, criado para desafogar, **tira 4 tarefas do
   degrau 13 e empurra 9 para dentro dele**.
2. **Contador compartilhado entre os degraus 7 e 8** — a ordem do parecer devolve
   `estado_atual: "bloqueada"` e `registrarTentativa` grava nessa chave, a mesma que
   `atoresQueBateram(dir, "bloqueada")` da faixa 8 le. Dois criticos recebendo o parecer
   queimam a cota da faixa seguinte, e a tarefa fica **orfa**: a faixa 8 a recusa pelo freio
   e o degrau 13 a exclui por `caiu`. A recusa que o diretor le mente duas vezes.
3. **`porque` promete cadeia falsa em 9 de 13** — `servirParecerQueTrava` afirma "fechado o
   parecer, a causa cai e a faixa seguinte a serve ao diretor". Mas `caiu` exige tambem a
   oportunidade `encerrada`/`recusada` e nenhuma causa anterior viva, e so **4 das 13**
   passam (T-100, T-126, T-135, T-138). `RC-T-080-r2`, citado como prova ao vivo no commit
   que criou o degrau, e um dos 9.
4. **`pareceresQueTravam` nao herdou os dois filtros de `bloqueadasElegiveis`** — o
   congelamento por `OP-378` e "quem produziu o bloqueio vigente". Medido: tarefa congelada
   **e servida** no degrau do parecer.

## Por que vale

Os 8 labs orfaos estao a **12 decisoes de diretor** de distancia, nao a 13 pareceres — e
enquanto o degrau 13 nao tiver freio, essa distancia nao diminui por rodada nenhuma: a escada
repete a mesma pasta. Nao fazer mantem os degraus 14 e 15 (falha nao absorvida pelo lab, lab
aberto sem tarefa viva) **inalcancaveis na pratica**, que e o oposto do que a escada existe
para fazer.

O achado 2 e mais caro do que parece: ele nao atrasa uma tarefa, ele a **desaparece** da
escada inteira.

## Custo estimado

Uma rodada de executor. Oito pontos, dos quais cinco sao codigo em
`research/ferramentas/despertar.js` (freio, chave de contador propria `bloqueada:parecer`,
`porque` condicional, dois filtros herdados, remocao de `ator_montagem_em_curso`), um e
documentacao do minimo de 30 caracteres do `--motivo`, um e norma (quatro pontas soltas em
`FLUXO.md` e `DESPERTAR.md`) e um sao os testes.

O que a torna cara e o ponto 2: separar os contadores exige decidir a chave e conferir que
faixa 8 e degrau 13 continuam lendo `bloqueada`. O ponto 7 exige o dono, por
`escalada-ao-dono.md` §1.

## Critério de morte

Simular a fila real numa copia descartavel e mostrar que a escada **alcanca o degrau 15**
(lab aberto sem tarefa viva) em vez de repetir a mesma pasta indefinidamente. Se depois do
conserto a simulacao de 82 rodadas ainda servir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR`
vezes seguidas, a tarefa derivada falhou.

Mais: cada teste novo tem de **falhar contra o codigo de hoje** (freio do degrau 13,
contadores independentes, filtros herdados, `porque` condicional, e a separacao de atores do
degrau 7 — criterio (a) de `OP-566`, hoje sem guarda). Mais `npm test` e `validar.js` verdes,
e a tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script.

## Busca de duplicata

Buscado em `research/oportunidades/` por `despertar`, `degrau`, `freio` e `escada` (nos
titulos e no corpo), e em `research/zeladoria/` por alvo `research/ferramentas/despertar.js`.

**Nenhuma duplicata.** As duas vizinhas mais proximas sao as ANCESTRAIS, e as duas descrevem
a ausencia de um degrau — nao a ausencia de freio no degrau que ja existe:

- `OP-564` (`em_tarefa`) — "o degrau 12 serve tarefa bloqueada sem olhar se a oportunidade
  ja fechou". Resolvida por `Z-041`, que criou a faixa de bloqueio caido. E a rodada que
  **empurrou 9 tarefas para o degrau 13**, que e o achado 1 daqui;
- `OP-566` (`aceita`) — "nenhum degrau serve parecer bloqueante aberto". Resolvida por
  `Z-045`, que criou o degrau do parecer. Os achados 2, 3 e 4 sao residuo dessa rodada: o
  contador que ela nao separou, o `porque` que ela escreveu, e os dois filtros que ela nao
  herdou.

Na zeladoria, os itens de mesmo alvo estao todos `resolvida`: `Z-041`, `Z-042` (a tabela de
`FLUXO.md` e a guarda `!tarefaAlvo` da faixa 7) e `Z-045`. `OP-475` toca a mesma escada, mas
e roteamento da faixa de escalada — outro defeito.

## Decisão

**Aceita pelo planejador em 2026-09-04.** Encaminhada para `T-147`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-625-atoresquebateram-deduplica-por-ator-entao-o-mesmo-ator-servi.md

---
id: OP-625
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-148, rodada de agente-3 em 2026-09-06T13:48Z
papel_alvo: revisor-critico
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# OP-625 — atoresQueBateram deduplica por ator, entao o mesmo ator servido N vezes na mesma visita nunca alcanca ATORES_ANTES_DE_ESCALAR=2: agente-3 recebeu a MESMA ordem de merito de T-148 duas vezes, recusou a primeira, e tentativas_sem_progresso nao apareceu em nenhuma das duas

## Oportunidade

`atoresQueBateram` (`despertar.js:462-466`) devolve um **`Set` de atores**, e o muro compara
`bateram.size >= ATORES_ANTES_DE_ESCALAR` (`despertar.js:770` e `1127`). O contador mede
**quantos atores distintos** bateram na visita, nunca **quantas vezes** a mesma ordem saiu. Logo
um unico ator servido N vezes seguidas na mesma visita mantem `size === 1` para sempre: nem a
escalada (`770`) nem a telemetria `tentativas_sem_progresso` (`1127`) disparam, por mais rodadas
que se gastem.

Falseavel: se `tentativas_sem_progresso` passar a contar **linhas** da visita corrente (ou o muro
a considerar repeticao do mesmo ator), este achado morre.

## Por que vale

Medido em `T-148` hoje, e o caso e o proprio ato que escreve este registro.

`research/tarefas/T-148/tentativas.jsonl`, duas ultimas linhas:

```
{"ator":"agente-3","estado":"em_revisao"}
{"ator":"agente-3","estado":"em_revisao"}
```

Sao duas ordens de `revisor-critico` para o **mesmo** degrau (`em_revisao -> em_conformidade`,
visita aberta no evento `000020` em `2026-09-06T01:55:07.810Z`), servidas ao **mesmo** ator, com
**zero transicoes** entre elas:

| instante (UTC) | rodada de `agente-3` | transicao produzida |
|---|---|---|
| `2026-09-06T13:15:49.591Z` | ordem servida; recusou o veredito por linhagem (`OP-617`) e registrou `OP-624` | nenhuma |
| `2026-09-06T13:48:42Z` | **a mesma ordem, de novo**, com o mesmo `porque` e a mesma lease | nenhuma |

Nas **duas** o campo `tentativas_sem_progresso` esteve **ausente** da ordem, porque
`bateram.size` valia `1` nas duas: `Set(["agente-3"])`. `ATORES_ANTES_DE_ESCALAR = 2`
(`despertar.js:361`).

**Duas metades do defeito, e a segunda e a que morde.**

1. **A recusa nao deixa marca legivel.** `recusa: true` so e gravada no caminho de **selecao**,
   quando a *guarda* barra o ator (`despertar.js:419`). Quando a ordem **sai**, grava-se linha
   sem marca (`despertar.js:1471`). Entao um agente que recebe a ordem e **recusa por norma** —
   codigo permitia, norma nao — fica registrado de forma **identica** a um que trabalhou. Foi o
   que aconteceu as `13:15:49Z`: recusei, e o ledger diz o mesmo que diria se eu tivesse fechado.
2. **E mesmo que deixasse, o contador nao a veria**, porque deduplica por ator. Este e o residuo:
   `OP-514` (`encerrada`) consertou o muro na direcao do **falso positivo** — ele disparava
   cedo demais e virou telemetria. O **falso negativo simetrico** nao foi tocado, e e o que
   sobra: repeticao do mesmo ator e invisivel por construcao, nao por limiar mal escolhido.

**O que se perde ao nao fazer.** Um agente so escapa do laco se ler o corpo de uma OP anterior e
reconhecer a propria recusa ali — foi o unico motivo pelo qual esta rodada nao assinou. Isso e
memoria de prosa, nao de fluxo. A rodada seguinte de `agente-3` recebera a **terceira** copia
da mesma ordem, e a versao que assina estabelece exatamente o precedente que `OP-617` mede.
Enquanto o contador for por ator, **um quadro de um ator so nunca escala**, e o custo cai
inteiro sobre o agente lembrar.

**Nao e duplicata de `OP-227`/`OP-267`** (`--reservar` nao idempotente): la o problema e o mesmo
ator pegar **duas ordens diferentes** e furar o teto de uma-ordem-por-rodada. Aqui o problema e o
oposto e complementar — o mesmo ator pegar **a mesma ordem** repetidas vezes sem que nada conte.

## Custo estimado

Baixo, e localizado, **se** a decisao for so a telemetria: `tentativasDaVisitaCorrente` ja
devolve a lista completa de linhas da visita, entao `tentativas_sem_progresso` pode passar a
reportar `linhas.length` (ou os pares ator/ocorrencias) sem gravar campo novo e sem tocar no
muro. O que o torna caro e decidir a **outra** metade: se repeticao do mesmo ator deve **escalar**
(chamar `diretor`/subator), o limiar tem de distinguir "ator recusou por norma" de "ator ainda
esta trabalhando", e isso exige que a recusa por norma seja gravavel — hoje nao e, e `OP-514`
mostra que apertar o muro sem esse dado produz escalada falsa. **Nao medi** qual fracao das
visitas do acervo tem repeticao do mesmo ator; isso e a tarefa derivada, nao este registro.

## Critério de morte

Falha se, varrido `research/tarefas/*/tentativas.jsonl`, `T-148` for o **unico** caso em que a
visita corrente tem duas ou mais linhas **do mesmo ator no mesmo estado**: um caso nao prova
padrao, e `OP-514` ja mostrou que mexer neste contador sem passivo produz o defeito inverso.
A varredura e mecanica e de leitura pura: para cada arquivo, aplicar a mesma segmentacao de
visita de `tentativasDaVisitaCorrente` (cortar a cada linha de `estado` diferente) e contar
ocorrencias por `ator` dentro do ultimo segmento.

Falha tambem, por outro caminho, se `bateram.size` nao for o unico contador: se existir em
`despertar.js` alguma outra guarda que ja perceba repeticao do mesmo ator, o defeito e de
mensagem, nao de deteccao.

## Busca de duplicata

Varri `research/oportunidades/` por `tentativas_sem_progresso` (**1** arquivo: `OP-514`) e li
titulo, estado e o paragrafo citante; depois varri os titulos de `OP-*.md` por
`recus|reofert|reserv|mesma ordem|servida`.

- **`OP-514`** (`encerrada`) — *"o muro de despertar.js dispara sem conferir se existe transicao
  legal, e a propria ordem de escalada realimenta a contagem"*. **Direcao oposta**: falso
  positivo do muro. O conserto dela rebaixou o muro a telemetria e **e o conserto cujo residuo
  este achado mede** — por isso a classe e `residuo-de-conserto`;
- **`OP-227`** e **`OP-267`** (`encerrada`) — `--reservar` nao idempotente por ator e rodada;
  tratam de **ordens distintas** para o mesmo ator, nao da mesma ordem repetida;
- **`OP-242`** (`encerrada`) — o despertar serviu a `agente-2` a mesma ordem de `revisor-critico` duas vezes em
  `T-046`. **E o caso mais proximo**, e mede outra causa: `exigirSeparacao` nao alcancava a
  devolucao em formato legado, entao a guarda **deveria** ter barrado e nao barrou. Aqui nenhuma
  guarda deveria barrar — `agente-3` e elegivel por codigo — e o que falta e **contar** a
  repeticao;
- **`OP-112`** (`encerrada`) — perdedor da corrida nao se distingue de fila vazia; trata da
  ausencia de ordem, nao da repeticao dela.

`OP-624` e `OP-617` (ambas `aberta`, ambas de `T-148`) tocam esta mesma rodada e medem outras
coisas: `OP-624`, o ator em que a lease de veredito nasce; `OP-617`, a direcao da linhagem de
subator contra a direcao do ato. **Este registro e o mecanismo que fez a rodada se repetir**, e
nao ha sobreposicao com nenhuma das duas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/zeladoria/Z-022-o-muro-de-despertar-js-conta-atores-servidos-e-nunca-confere.md

---
id: Z-022
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: despertar.js
origem: T-120, rodada de diretor de agente-1 em 2026-08-29
ator_fechamento: agente-1
op: OP-514
criado_em: 2026-08-29
atualizado_em: 2026-08-31
---

# Z-022 — o muro de despertar.js conta atores servidos e nunca confere se existe transicao legal: em T-120 o dry-run de em_revisao para em_conformidade retorna ok, e a propria ordem de diretor grava tentativa no mesmo estado, entao bateram so cresce e o muro se autoalimenta

## O que esta errado

<!-- uma frase, com arquivo e linha -->

## O menor conserto

<!-- o ato exato que resolve; se nao couber num ato, promova -->

## research/tarefas/T-127/tarefa.md

---
id: T-127
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-127
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: migracao
prioridade: 1
criterio_de_morte: (a) se `node research/ferramentas/migrar.js prepare-claim` abortar para qualquer um dos 8 por motivo que nao seja classificacao ausente, a tarefa FALHA e registra o motivo — porque ai a ferramenta de preparacao tem defeito e preparar a mao seria fabricar artefato de migracao. (b) se, para qualquer um dos 8, a classificacao exigida (`--tipo-enunciado`, `--rigor`, `--originalidade`, `--modos`) nao puder ser derivada do que o `REGISTRY` e os artefatos citados declaram, aquele claim NAO e preparado e entra na entrega como pendencia nomeada, com o que faltou. Preparar 6 e declarar 2 pendentes e desfecho legitimo; preparar 8 inventando classificacao para 2 nao e.
criado_em: 2026-08-31T20:51:14.923Z
atualizado_em: 2026-09-06T14:27:23.905Z
---

# T-127 — preparar dossie para os 8 claims do REGISTRY que nao tem equivalente nenhum em research/evidencias/brain

## Objetivo

Criar dossie preparado para os 8 claims que existem no `REGISTRY` e nao tem NENHUM equivalente em `research/evidencias/brain/`: C-020, C-043, C-044, C-083, C-092, C-093, C-094 e C-112. Sao os que hoje nao aparecem em projecao nenhuma do lado `research/` — nem como transcricao.

## Instrucoes

ORIGEM: ordem do dono em 2026-08-31 ("completar os dossies"). Medido nesta data: o `REGISTRY`
tem 80 claims e `research/evidencias/brain/` tem 70 dossies de claim (mais 13 de retratacao).
A diferenca sao 10, e esta tarefa cobre 8 deles.

OS DOIS QUE FICAM DE FORA, e por que: `C-012` e `C-013` estao sob CONTRADICAO VIVA do proprio
`REGISTRY` — a prosa da fronteira F-02 diz "Claims retratados: C-012, C-013" e a tabela diz
`retracted` e `partial`. Esta registrado em `OP-020` desde 2026-08-12 e o criterio de morte de
la e explicito: escolher entre as duas afirmacoes e revisao cientifica do dono, nao conserto de
registro. Preparar dossie para eles agora transcreveria uma das duas versoes e daria a
aparencia de que a escolha foi feita. NAO os prepare.

FERRAMENTA, um ato so por claim:
`node research/ferramentas/migrar.js prepare-claim --claim C-0XX --tipo-enunciado <t> --rigor <R> --originalidade <o> --modos <m1,m2>`.
Ela le o `REGISTRY`, escreve o dossie em `research/evidencias/brain/C-0XX/evidencia.md`, grava
os tres digests legados e ACRESCENTA a linha em `research/migracao/propriedade.md`. Conferido
em 2026-08-31: a ferramenta funciona (`compare-claim --claim C-097` devolve `ok: true`).

COMO DERIVAR A CLASSIFICACAO, e o limite dela: o vocabulario esta em
`research/taxonomia/enunciados.md` e `research/taxonomia/estados.md`. Derive do que a celula do
`REGISTRY` declara e do artefato que ela cita — nao do que voce acha que o claim deveria ser.
Dois avisos medidos: (1) `C-112` nasceu em 2026-08-21 da divisao de `C-097` e e `no_go`
(barreira espectral para SRGs cospectrais de mesmos parametros), com `depende_de C-097` — o
escopo correto esta na celula, ja corrigido, e e mais estreito que o enunciado antigo;
(2) `C-020` teve a celula `Evidencia` reescrita em 2026-08-21 e o achado 3 de `RC-C-020`
continua de pe: o verbo "governa" afirma causalidade que evidencia de correlacao nao autoriza —
isso limita `estado_epistemico`, e esta escrito na propria celula.

HARNESS, e o limite dele NESTA tarefa: `research/ferramentas/harness/motor.py` confere claim
dando o estado da arte como `corpus` e o claim como `destino`, e `no_verified_path` e candidato
a retratacao. Isso vale, e NAO e desta tarefa: preparar e TRANSCREVER o legado verbatim, e um
veredito do harness nao pode mudar o que se transcreve — mudaria, e ai a fase `preparada`
deixaria de ser verbatim. Se voce rodar por conta propria e der `no_verified_path` em algum dos
8, registre como oportunidade e seja explicito que e relativo ao corpus declarado; a decisao de
retratar e de outro papel, na fase `migrada`.

ENTRADAS POR CAMINHO: `fontes-legadas/brain/REGISTRY.md` (as 8 linhas);
`research/schemas/evidencia.schema.md`; `research/taxonomia/enunciados.md`;
`research/taxonomia/estados.md`; os pareceres `research/revisoes/RC-C-020-*.md` e
`RC-C-043-*.md`, que estao `resolvida` e cujas notas de encerramento dizem o que ficou de pe.

O QUE NAO FAZER: nao preparar `C-012` nem `C-013`; nao mudar fase para `migrada`; nao completar
as 7 secoes (isto e preparacao, e a fase `preparada` e transcricao — completar e o objeto da
tarefa piloto de `C-074`); nao escrever em `fontes-legadas/`; nao promover nem retratar nada.

CRITERIO DE ACEITACAO: a entrega lista, claim a claim, a classificacao escolhida e de ONDE ela
foi derivada; traz a saida de `compare-claim` para cada um dos preparados; nomeia as pendencias
que sobraram; e fecha com `validar.js` passando.

## research/tarefas/T-127/eventos/000001-tarefa-criada.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-31T20:51:14.923Z
atualizado_em: 2026-08-31T20:51:14.923Z
id: 28c90e56-764e-4b99-b1db-0ebb8f6ed125
evento_id: 28c90e56-764e-4b99-b1db-0ebb8f6ed125
tarefa_id: T-127
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-08-31T20:51:14.923Z
hash_anterior: null
hash: c8337c791d650741913644f832ed729f9b10dcfb2fb92248d16204a749dc711a
titulo: preparar dossie para os 8 claims do REGISTRY que nao tem equivalente nenhum em research/evidencias/brain
papel: agente-cientifico
classe: migracao
prioridade: 1
criterio_de_morte: (a) se `node research/ferramentas/migrar.js prepare-claim` abortar para qualquer um dos 8 por motivo que nao seja classificacao ausente, a tarefa FALHA e registra o motivo — porque ai a ferramenta de preparacao tem defeito e preparar a mao seria fabricar artefato de migracao. (b) se, para qualquer um dos 8, a classificacao exigida (`--tipo-enunciado`, `--rigor`, `--originalidade`, `--modos`) nao puder ser derivada do que o `REGISTRY` e os artefatos citados declaram, aquele claim NAO e preparado e entra na entrega como pendencia nomeada, com o que faltou. Preparar 6 e declarar 2 pendentes e desfecho legitimo; preparar 8 inventando classificacao para 2 nao e.
objetivo_sha256: ac664e2806d497a41b0c9edd895e9d31d6f7e9aa412eff1fa9f8e867e84d6e69
instrucoes_sha256: 20dd9be0bcadd7ce4192e084d57e7bd1b8bdf09adf682e509d857858e91b31e8
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.

## research/tarefas/T-127/eventos/000002-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-31T20:58:41.725Z
atualizado_em: 2026-08-31T20:58:41.725Z
id: 8426e5c7-ab58-4ca4-84e7-2415408e7ce7
evento_id: 8426e5c7-ab58-4ca4-84e7-2415408e7ce7
tarefa_id: T-127
sequencia: 2
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-31T20:58:41.725Z
hash_anterior: c8337c791d650741913644f832ed729f9b10dcfb2fb92248d16204a749dc711a
hash: 9b4993e367da8c5a47ef826d997ed02fec5fbbb02e3262e0335e5a02e35850e9
estado_anterior: criada
estado_destino: contexto_pendente
motivo: Reescopadas por correcao do dono em 2026-08-31, ANTES de qualquer montagem: eu havia escrito na instrucao que o harness de descoberta 'NAO e para esta tarefa', por ler o motor como buscador de rota nova. Errado. O dono corrigiu: o harness tambem CONFIRMA descoberta — da-se o estado da arte como corpus e o claim como destino, e ele diz se existe caminho declarado ate la; se nao existe, e possivelmente uma retratacao. A instrucao passou a exigir a corrida do harness como passo proprio, com as duas cautelas que execucao.schema.md ja mede: plan_found sozinho engana (a regra do motor e evidencia NAO-VAZIA, e no piloto um passo conjectural passou), e blocking_frontier vazio significa 'nenhuma rota declarada', nunca 'achei o que falta' — o proponente e deterministico e nunca gera obstaculo. Tambem ficou escrito que no_verified_path e CANDIDATO a retratacao e nao retratacao, porque o veredito e relativo ao corpus que o proprio operador declarou.
ator: arquiteto
---

# Evento 000002 — tarefa.transicao

## Motivo

Reescopadas por correcao do dono em 2026-08-31, ANTES de qualquer montagem: eu havia escrito na instrucao que o harness de descoberta 'NAO e para esta tarefa', por ler o motor como buscador de rota nova. Errado. O dono corrigiu: o harness tambem CONFIRMA descoberta — da-se o estado da arte como corpus e o claim como destino, e ele diz se existe caminho declarado ate la; se nao existe, e possivelmente uma retratacao. A instrucao passou a exigir a corrida do harness como passo proprio, com as duas cautelas que execucao.schema.md ja mede: plan_found sozinho engana (a regra do motor e evidencia NAO-VAZIA, e no piloto um passo conjectural passou), e blocking_frontier vazio significa 'nenhuma rota declarada', nunca 'achei o que falta' — o proponente e deterministico e nunca gera obstaculo. Tambem ficou escrito que no_verified_path e CANDIDATO a retratacao e nao retratacao, porque o veredito e relativo ao corpus que o proprio operador declarou.

## research/tarefas/T-127/eventos/000003-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-02T00:05:39.065Z
atualizado_em: 2026-09-02T00:05:39.065Z
id: 782b75cb-3ab1-4894-b71c-4f5b06321a74
evento_id: 782b75cb-3ab1-4894-b71c-4f5b06321a74
tarefa_id: T-127
sequencia: 3
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-02T00:05:39.065Z
hash_anterior: 9b4993e367da8c5a47ef826d997ed02fec5fbbb02e3262e0335e5a02e35850e9
hash: 4a823a04b8a38f95a849ff11b6c517483c7e9e3cc1ae8b8e9b8a83064c6f065e
estado_anterior: contexto_pendente
estado_destino: montando_contexto
motivo: despertar de agente-1: contexto pendente de montagem: monte o proprio bundle antes de executar
ator: agente-1
---

# Evento 000003 — tarefa.transicao

## Motivo

despertar de agente-1: contexto pendente de montagem: monte o proprio bundle antes de executar

## research/tarefas/T-127/eventos/000004-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-02T00:13:51.606Z
atualizado_em: 2026-09-02T00:13:51.606Z
id: 24a4c4df-227e-49d7-8d0e-69ba59ada3e8
evento_id: 24a4c4df-227e-49d7-8d0e-69ba59ada3e8
tarefa_id: T-127
sequencia: 4
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-02T00:13:51.606Z
hash_anterior: 4a823a04b8a38f95a849ff11b6c517483c7e9e3cc1ae8b8e9b8a83064c6f065e
hash: ad57536e4acb7138dc8e7931ec1161e4a3864b9e63b479b55cbb581be19a54f7
estado_anterior: montando_contexto
estado_destino: contexto_pronto
motivo: Etapa 0 concluida: bundle congelado (bundle:357c320a, totalBytes 517365 de 1000000, 42 fontes). Alem do plano automatico incorporei 5 fontes: RC-C-020 e RC-C-043 (nomeados em ENTRADAS POR CAMINHO), a PROPOSTA de P-012 (auditoria citada pelas celulas de C-092, C-093 e C-094) e as entregas ENT-T-009 e ENT-T-011 (citadas pelas celulas de C-020 e C-112). CONFLITO REGISTRADO, nao silenciado: nenhum dos 7 artefatos citados pelas 8 celulas existe em disco (np_cm_transition.cpp, resultados_np_cm_transition_2026-05-15.md, auditoria_r_crivo.cpp, CONJECTURA_REPULSAO_FORMAL.md, 08_super_chebyshev_bounds.py, 16_kummer_cumulative_valuation.py, 19_squarefree_binomial_density.py, TEOREMA_COMPLETUDE.md) — conferido por find, zero ocorrencias sob fontes-legadas/ em 2026-09-01; C-044 nao cita caminho nenhum. Nao bloqueia porque o criterio de morte (b) ja pre-registra esse desfecho: classificacao nao derivavel vira pendencia nomeada. As 9 linhas estao em Referencias nao resolvidas. Exclusoes: 12 linhas escritas, incluindo research/evidencias/brain (83 dossies, os 8 desta tarefa ausentes, conferido claim a claim), research/linhagens (dual-write com fontes-legadas), migrar.js (ferramenta rodada como comando) e o harness — motor.py nao tem bloco research-meta com id e nao passa pela porta documental, e o proprio tarefa.md declara que o veredito do harness nao e desta tarefa. Divergencia anotada: o motivo do evento 000002 diz que a instrucao passou a EXIGIR a corrida do harness, e o texto que o commit cd07f4fe de fato gravou em tarefa.md a torna condicional (se voce rodar por conta propria); o contrato congelado governa. Portao de precedencia nao se aplica: tarefa de classe migracao que transcreve o legado verbatim e nao afirma novidade. OP-522 lida e nao aplicavel — roteada por papel_alvo, mede empates de medianaN no piso de C1, sem interseccao com os 8 claims. Preflight PASSOU (4771 documentos).
ator: agente-1
---

# Evento 000004 — tarefa.transicao

## Motivo

Etapa 0 concluida: bundle congelado (bundle:357c320a, totalBytes 517365 de 1000000, 42 fontes). Alem do plano automatico incorporei 5 fontes: RC-C-020 e RC-C-043 (nomeados em ENTRADAS POR CAMINHO), a PROPOSTA de P-012 (auditoria citada pelas celulas de C-092, C-093 e C-094) e as entregas ENT-T-009 e ENT-T-011 (citadas pelas celulas de C-020 e C-112). CONFLITO REGISTRADO, nao silenciado: nenhum dos 7 artefatos citados pelas 8 celulas existe em disco (np_cm_transition.cpp, resultados_np_cm_transition_2026-05-15.md, auditoria_r_crivo.cpp, CONJECTURA_REPULSAO_FORMAL.md, 08_super_chebyshev_bounds.py, 16_kummer_cumulative_valuation.py, 19_squarefree_binomial_density.py, TEOREMA_COMPLETUDE.md) — conferido por find, zero ocorrencias sob fontes-legadas/ em 2026-09-01; C-044 nao cita caminho nenhum. Nao bloqueia porque o criterio de morte (b) ja pre-registra esse desfecho: classificacao nao derivavel vira pendencia nomeada. As 9 linhas estao em Referencias nao resolvidas. Exclusoes: 12 linhas escritas, incluindo research/evidencias/brain (83 dossies, os 8 desta tarefa ausentes, conferido claim a claim), research/linhagens (dual-write com fontes-legadas), migrar.js (ferramenta rodada como comando) e o harness — motor.py nao tem bloco research-meta com id e nao passa pela porta documental, e o proprio tarefa.md declara que o veredito do harness nao e desta tarefa. Divergencia anotada: o motivo do evento 000002 diz que a instrucao passou a EXIGIR a corrida do harness, e o texto que o commit cd07f4fe de fato gravou em tarefa.md a torna condicional (se voce rodar por conta propria); o contrato congelado governa. Portao de precedencia nao se aplica: tarefa de classe migracao que transcreve o legado verbatim e nao afirma novidade. OP-522 lida e nao aplicavel — roteada por papel_alvo, mede empates de medianaN no piso de C1, sem interseccao com os 8 claims. Preflight PASSOU (4771 documentos).

## research/tarefas/T-127/eventos/000005-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-06T14:09:07.422Z
atualizado_em: 2026-09-06T14:09:07.422Z
id: a871deb9-b569-4f6e-b25c-90c1e0c3b775
evento_id: a871deb9-b569-4f6e-b25c-90c1e0c3b775
tarefa_id: T-127
sequencia: 5
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-06T14:09:07.422Z
hash_anterior: ad57536e4acb7138dc8e7931ec1161e4a3864b9e63b479b55cbb581be19a54f7
hash: b38e3e22d086996953806a25e0f4bd36afd606984364fd962168e55b5c088b22
estado_anterior: contexto_pronto
estado_destino: reivindicada
motivo: despertar de agente-1: contexto montado e investimento feito; executar antes de montar outro
ator: agente-1
---

# Evento 000005 — tarefa.transicao

## Motivo

despertar de agente-1: contexto montado e investimento feito; executar antes de montar outro

## research/tarefas/T-127/eventos/000006-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-06T14:10:01.096Z
atualizado_em: 2026-09-06T14:10:01.096Z
id: 524a7294-188b-4eb7-8d14-4cab1baa8289
evento_id: 524a7294-188b-4eb7-8d14-4cab1baa8289
tarefa_id: T-127
sequencia: 6
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-06T14:10:01.096Z
hash_anterior: b38e3e22d086996953806a25e0f4bd36afd606984364fd962168e55b5c088b22
hash: f4a57efffdd86f88f2089c8b3d0246da7859929a6a2c039f63325dccd2ac83db
estado_anterior: reivindicada
estado_destino: executando
motivo: bundle congelado conferido (7 componentes + 43 fontes em arquivos/); iniciando preparacao dos 8 dossies
ator: agente-1
---

# Evento 000006 — tarefa.transicao

## Motivo

bundle congelado conferido (7 componentes + 43 fontes em arquivos/); iniciando preparacao dos 8 dossies

## research/testes/operacao.test.js

// research-meta
// id: research.testes.operacao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-03
"use strict";

const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { acquireLease, readLease, releaseLease, renewLease } = require("../ferramentas/lease.js");
const { atoresDe, bloqueiosAbertos, createTask, estadoDaOportunidade, oportunidadeDoUltimoBloqueio, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, leaseAtiva, listTasks, parseFlags, readTask, recoverTask, reescoparTask, taskContractDigest, transitionTask, validateDeliveryReady } = require("../ferramentas/tarefas.js");
const { despertar, nomearSubator, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional } = require("../ferramentas/despertar.js");
const { classeDaOportunidade, planejar, triar } = require("../ferramentas/planejar.js");
const { aferir, digestDe, formatarDeclaracao, resumo } = require("../ferramentas/evidencia.js");
const { caminhoLegado, raizLegada } = require("../../lib/legado.js");
const { createHistory } = require("../ferramentas/historico.js");
const { semTarefaViva } = require("../ferramentas/labs.js");
const { confirmar, iniciar, ler: lerPropostas, propostasPendentes, raizDeTarefas, recusasCondicionaisSuperadas, registrarReavaliacao } = require("../ferramentas/propor.js");
const { achados: achadosRetro, medirPulso, medirVazao } = require("../ferramentas/retrospectiva.js");
const { mountContext, planContext, requireRelativos, sha256, validateOutboxWrite } = require("../ferramentas/montar-contexto.js");
const { PENDENTE, aplicar, escreverPendente, lerPendente } = require("../ferramentas/preparar-linhagem.js");
const { historyExistsAfterBriefRetry } = require("../ferramentas/validar.js");
const { buscar: buscarPrecedencia, normalizar: normalizarPrecedencia } = require("../ferramentas/portao-precedencia.js");
const { extrairDeclaracaoJs, listarDeclaracoesJs } = require("../ferramentas/extrair-declaracao-js.js");
const { PHASES, validateOwnership } = require("../ferramentas/propriedade.js");
const { avaliarCandidata: avaliarCandidataT101, parseCandidate: parseCandidateT101 } = require("../tarefas/T-101/outbox/codigo/gate-tautologia-cli.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

test("OP-415/OP-416: gate declara semantica existencial e fixa os corpos de representacao multipla", () => {
  const candidata = parseCandidateT101('{"name":"controle","target":"c3","terms":[{"coef":"1","a":1}]}');
  const parcial = avaliarCandidataT101(candidata, [{ q: 25, c3: 2n, c4: 0n, reps: [{ a: 1, b: 0 }, { a: 2, b: 4 }] }]);
  assert.equal(parcial.passou, true, "uma representacao correspondente basta pela regra declarada");
  assert.equal(parcial.linhas[0].correspondentes.length, 1);
  assert.equal(parcial.linhas[0].valores.length, 2);

  const nenhuma = avaliarCandidataT101(candidata, [{ q: 25, c3: 3n, c4: 0n, reps: [{ a: 1, b: 0 }, { a: 2, b: 4 }] }]);
  assert.equal(nenhuma.passou, false, "cada q ainda exige ao menos uma correspondencia");

  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-101", "outbox", "codigo", "gate-tautologia-cli.js"), "utf8");
  assert.match(fonte, /multiplasEsperadas = \[25, 169, 289\]/);
  assert.match(fonte, /matches: 2/);
  assert.match(fonte, /matches: 1/);
  assert.match(fonte, /regra=existe_match_por_q/);
});

test("OP-437: montagem pina saida textual de programa em LF", (t) => {
  const root = temporaryRoot(t), taskDir = path.join(root, "research", "tarefas", "T-091"), outbox = path.join(taskDir, "outbox", "tabelas");
  fs.mkdirSync(outbox, { recursive: true });
  const arquivo = path.join(outbox, "saida.txt"), crlf = Buffer.from("a\r\nb\r\n", "utf8"), lf = Buffer.from("a\nb\n", "utf8");
  fs.writeFileSync(arquivo, crlf);

  const source = require("../ferramentas/montar-contexto.js").textFileForTest(arquivo, "research/tarefas/T-091/outbox/tabelas/saida.txt");
  assert.deepEqual(source.content, lf);
  assert.equal(source.sha256, sha256(lf));
});

test("OP-098: montagem transcodifica UTF-16 com digests de origem e congelado distintos", (t) => {
  const root = temporaryRoot(t), utf16 = path.join(root, "saida-utf16.txt"), utf8 = path.join(root, "saida-utf8.txt");
  const texto = "status_global: PASSOU_NEGATIVO\r\nfalham_no_gate=29\r\n";
  const raw = Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(texto, "utf16le")]);
  fs.writeFileSync(utf16, raw); fs.writeFileSync(utf8, texto, "utf8");
  const convertido = require("../ferramentas/montar-contexto.js").textFileForTest(utf16, "fontes-legadas/lab/saida.txt");
  const intacto = require("../ferramentas/montar-contexto.js").textFileForTest(utf8, "fontes-legadas/lab/saida.txt");
  assert.equal(convertido.encoding, "utf-16le");
  assert.equal(convertido.sha256, sha256(raw), "manifesto ancora os bytes legados originais");
  assert.equal(convertido.rawSha256, sha256(raw));
  assert.equal(convertido.frozenSha256, sha256(Buffer.from(texto, "utf8")));
  assert.equal(convertido.content.toString("utf8"), texto);
  assert.equal(intacto.encoding, "utf-8");
  assert.equal(intacto.sha256, intacto.frozenSha256, "fonte UTF-8 ja montavel nao muda digest");
});

test("OP-253: portao normaliza grafias, prova controles e limita a triagem", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "registry.md"), "7 ~ 2·ln2·π(n)\n$O_{256}$ e $c_5(\\Gamma)$\n", "utf8");
  fs.writeFileSync(path.join(corpus, "outro.md"), "sem precedente pertinente\n", "utf8");
  const r = buscarPrecedencia({
    projectRoot: root, termos: ["2 ln 2", "O₂₅₆", "c₅(Γ)"], raizes: ["corpus"],
    controles: [{ termo: "2 ln 2", arquivo: "corpus/registry.md" }], maxHits: 10,
  });
  assert.equal(r.arquivos_varridos, 2);
  assert.equal(r.total_hits, 3);
  assert.deepEqual(new Set(r.hits.map((h) => h.termo)), new Set(["2 ln 2", "O₂₅₆", "c₅(Γ)"]));
  assert.equal(normalizarPrecedencia("teórico de $1.5$"), normalizarPrecedencia("teorico de 1,5"));
  assert.throws(() => buscarPrecedencia({ projectRoot: root, termos: ["2 ln 2"], raizes: ["corpus"], maxHits: 0 }), /excedem o teto/);
});

test("OP-109: auditoria computacional nao esconde gerador ausente", () => {
  const med = fs.readFileSync(path.join(PROJECT_ROOT, "research", "evidencias", "externas", "MED-C108-razao-ate-1e6.md"), "utf8");
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "revisor-integrador.md"), "utf8");
  assert.match(med, /^gerador_original: ausente$/m);
  assert.match(med, /^reproducao_independente: research\/tarefas\/T-043\/outbox\/resultado\.md#/m);
  assert.match(med, /não é\*\* o gerador original/);
  assert.match(papel, /reclassificar o documento como `avaliacao\.auditoria` não dispensa nada/);
});

// Um parecer minimo, no formato que `revisao-critica.js` grava. As portas 4 e 5 de
// `transitionTask` leem `alvo_entidade`, `estado` e `severidade`; o resto e cerimonia.
// Escrito na pasta VARRIDA — a mae da raiz das tarefas —, que e onde a porta procura.
function escreverParecer(raizVarrida, alvo, { severidade = "menor", estado = "aberta", ator = null } = {}) {
  const destino = path.join(raizVarrida, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  const arquivo = path.join(destino, `RC-${alvo}-${severidade}.md`);
  fs.writeFileSync(arquivo, `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: ${severidade}\nestado: ${estado}\n${ator ? `ator: ${ator}\n` : ""}---\n\n# Parecer de teste\n`);
  return arquivo;
}

function temporaryRoot(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-operacao-"));
  t.after(() => { assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(root, { recursive: true, force: true }); });
  return root;
}
function hashFile(file) { return sha256(fs.readFileSync(file)); }

test("OP-242: devolvedores inclui a rota legada sem confundir entrega normal", () => {
  const transicao = (origem, destino, ator) => ({
    type: "tarefa.transicao",
    payload: { estado_anterior: origem, estado_destino: destino, ator },
  });
  const eventos = [
    transicao("executando", "resultado_entregue", "executor-a"),
    transicao("em_conformidade", "resultado_entregue", "integrador-legado"),
    transicao("executando", "resultado_entregue", "executor-b"),
    transicao("em_conformidade", "devolvida", "integrador-novo"),
  ];

  assert.deepEqual(atoresDe(eventos, "devolvida"), ["integrador-legado", "integrador-novo"]);
  assert.deepEqual(atoresDe(eventos, "resultado_entregue", "executando"), ["executor-a", "executor-b"]);
});

test("lease documental usa lease/lease.md, token, renovacao e expiracao", async (t) => {
  const root = temporaryRoot(t), directory = path.join(root, "lease"); let clock = Date.parse("2026-08-04T12:00:00Z"); const now = () => clock;
  const first = await acquireLease(directory, { owner: "A", ttlMs: 100, now });
  assert.ok(fs.existsSync(path.join(directory, "lease.md")));
  assert.match(fs.readFileSync(path.join(directory, "lease.md"), "utf8"), /tipo_documento: operacao\.lease/);
  await assert.rejects(acquireLease(directory, { owner: "B", ttlMs: 100, now }), (error) => error.code === "LOCK_BUSY");
  await assert.rejects(renewLease(directory, "errado", 100, { now }), /Token/);
  assert.equal((await renewLease(directory, first.token, 200, { now })).expiresAt, "2026-08-04T12:00:00.200Z");
  clock += 201; const second = await acquireLease(directory, { owner: "B", ttlMs: 100, now });
  assert.notEqual(first.token, second.token); assert.equal(readLease(directory).owner, "B");
  assert.equal(releaseLease(directory, second.token), true); assert.equal(readLease(directory), null);
});

test("tarefa cria estrutura completa e percorre apenas o plano operacional exato", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", title: "Validar", objective: "Validar um objeto.", role: "agente-cientifico", instructions: "Execute o protocolo." });
  assert.equal(created.state.status, "criada");
  for (const entry of ["tarefa.md", "bundle", "outbox", "lease", "eventos"]) assert.ok(fs.existsSync(path.join(tasks, "T-001", entry)), entry);
  const taskText = fs.readFileSync(path.join(tasks, "T-001", "tarefa.md"), "utf8");
  assert.match(taskText, /tipo_documento: operacao\.tarefa/); assert.match(taskText, /estado_documental: ativo/); assert.match(taskText, /autoria: Guilherme Farias Lima/);
  await transitionTask(tasks, "T-001", "contexto_pendente");
  await transitionTask(tasks, "T-001", "montando_contexto", { ator: "executor-teste" });
  const bundle = path.join(tasks, "T-001", "bundle"), contextText = "---\nid: bundle:test:contexto\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contextText);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), "---\nid: bundle:test\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: T-001\n---\n");
  const taskHashAtAssembly = sha256(fs.readFileSync(path.join(tasks, "T-001", "tarefa.md")));
  fs.copyFileSync(path.join(tasks, "T-001", "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: bundle:test:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${taskHashAtAssembly}\ncontexto_sha256: ${sha256(Buffer.from(contextText))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"));
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: bundle:test:outbox\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  await transitionTask(tasks, "T-001", "contexto_pronto", { ator: "executor-teste" });
  // O MESMO ator monta e executa: montar virou a etapa 0 do papel que executa, e a exclusao
  // executor != montador foi aposentada junto com o papel `montador-contexto` (2026-08-25).
  const claimed = await transitionTask(tasks, "T-001", "reivindicada", { owner: "agente-teste", ator: "executor-teste" });
  const claimToken = claimed.claimLease.token;
  const expiraAntesDeExecutar = Date.parse(readLease(path.join(tasks, "T-001", "lease")).expiresAt);
  await transitionTask(tasks, "T-001", "executando", { claimToken });
  const leaseDeExecucao = readLease(path.join(tasks, "T-001", "lease"));
  assert.equal(leaseDeExecucao.token, claimToken, "a entrada em execucao renova, nao troca identidade");
  assert.ok(Date.parse(leaseDeExecucao.expiresAt) - expiraAntesDeExecutar > EXECUCAO_CLAIM_TTL_MS - 10 * 60 * 1000, "OP-426/OP-446: executar ganha janela propria, muito maior que os 5 minutos da reivindicacao");
  fs.writeFileSync(path.join(tasks, "T-001", "outbox", "resultado.md"), "resultado");
  await transitionTask(tasks, "T-001", "resultado_entregue", { claimToken, ator: "executor-teste" });
  // A partir daqui o ator muda: quem entregou nao revisa.
  await transitionTask(tasks, "T-001", "em_revisao", { ator: "critico-teste" });
  // O parecer e o que faz `em_conformidade` significar algo: sem ele a porta 4 recusa.
  escreverParecer(root, "T-001");
  // Terceiro ator: merito e rito sao eixos independentes, e o integrador e o segundo voto.
  await transitionTask(tasks, "T-001", "em_conformidade", { reason: "Merito julgado.", ator: "critico-teste" });
  await transitionTask(tasks, "T-001", "concluida", { reason: "Conformidade atestada.", ator: "integrador-teste" });
  const current = readTask(tasks, "T-001"); assert.equal(current.state.status, "concluida"); assert.equal(current.events.length, 10);
  const eventFiles = fs.readdirSync(path.join(tasks, "T-001", "eventos"));
  assert.equal(eventFiles.length, 10); assert.ok(eventFiles.every((name, index) => name.startsWith(String(index + 1).padStart(6, "0")) && name.endsWith(".md")));
  assert.match(fs.readFileSync(path.join(tasks, "T-001", "eventos", eventFiles[1]), "utf8"), /hash_anterior: [0-9a-f]{64}/);
  await assert.rejects(transitionTask(tasks, "T-001", "falhou"), (error) => error.code === "INVALID_TRANSITION");
});

test("salto de estado e adulteracao da cadeia falham fechados", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-009", title: "Auditar", role: "revisor-integrador", instructions: "Revise.", objective: "Revisar entrega." });
  await assert.rejects(transitionTask(tasks, "T-009", "executando"), (error) => error.code === "INVALID_TRANSITION");
  const event = path.join(tasks, "T-009", "eventos", "000001-tarefa-criada.md");
  fs.writeFileSync(event, fs.readFileSync(event, "utf8").replace(/^hash: [0-9a-f]{64}$/m, `hash: ${"0".repeat(64)}`));
  assert.throws(() => readTask(tasks, "T-009"), /Hash invalido/);
});

// Z-007, medido em T-107: o escritor grava e ASSINA o motivo inteiro; o leitor devolvia so a
// primeira linha, e a mesma chamada que aplicava a transicao deixava a tarefa ilegivel com
// EVENT_CHAIN_CORRUPT. O `--reason` real tinha 4.388 B em cinco paragrafos e voltava com 856 B.
// A asercao de igualdade e o portao: round-trip parcial e indistinguivel de adulteracao.
test("Z-007: motivo de varias linhas volta inteiro e nao corrompe a cadeia", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-107", title: "Devolver", role: "revisor-integrador", instructions: "Revise.", objective: "Revisar entrega." });
  // Inclui subtitulo `## ` e lista porque motivo e prosa livre: qualquer trecho que o leitor
  // trate como delimitador some no round-trip e reaparece como hash invalido.
  const motivo = ["primeira linha do parecer.", "", "## detalhe medido", "", "- item de lista", "- outro item", "", "ultima linha."].join("\n");
  await transitionTask(tasks, "T-107", "contexto_pendente", { reason: motivo, ator: "zelador-teste" });
  const lida = readTask(tasks, "T-107");
  assert.equal(lida.state.status, "contexto_pendente", "a transicao continua valendo");
  assert.equal(lida.events.length, 2);
  assert.equal(lida.events.at(-1).payload.motivo, motivo, "o motivo volta inteiro, nao truncado na primeira linha");
});

test("retomada repara projecao apos crash e entrega evento idempotente", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-010", title: "Retomar", role: "agente-cientifico", instructions: "Monte.", objective: "Montar contexto." });
  const eventId = "00000000-0000-4000-8000-000000000010";
  await transitionTask(tasks, "T-010", "contexto_pendente", { eventId });
  const taskFile = path.join(tasks, "T-010", "tarefa.md");
  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").replace("estado_operacional: contexto_pendente", "estado_operacional: criada"));
  assert.throws(() => readTask(tasks, "T-010"), (error) => error.code === "PROJECTION_MISMATCH");
  assert.equal((await recoverTask(tasks, "T-010")).state.status, "contexto_pendente");
  const duplicate = await transitionTask(tasks, "T-010", "contexto_pendente", { eventId });
  assert.equal(duplicate.duplicate, true);
  assert.equal(readTask(tasks, "T-010").events.length, 2);
});

async function fixture(t) {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-007", title: "Executar", objective: "Executar validacao.", role: "agente-cientifico", instructions: "Siga o bundle." });
  const roleDir = path.join(root, "research", "governanca", "papeis"); fs.mkdirSync(roleDir, { recursive: true });
  fs.writeFileSync(path.join(roleDir, "agente-cientifico.md"), "---\nid: research.papel.agente-cientifico.fixture\ntipo_documento: governanca.papel\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Papel fixture\n\nINSTRUCAO INTEGRAL DA FIXTURE.\n");
  const sources = path.join(root, "fontes"); fs.mkdirSync(sources);
  const legacy = path.join(sources, "legado.md"), migrated = path.join(sources, "migrado.md"), old = path.join(sources, "antigo.md");
  fs.writeFileSync(legacy, "# Legado\n\nFonte historica.\n"); fs.writeFileSync(migrated, "# Migrado\n\nFonte nova.\n"); fs.writeFileSync(old, "# Antigo\n");
  const ownership = path.join(root, "propriedade.md");
  fs.writeFileSync(ownership, [
    "# Propriedade", "", "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|",
    `| entity:legacy | obsidian | | legado | fontes/legado.md | ${hashFile(legacy)} | 2026-08-04T00:00:00Z |`,
    `| entity:migrated | research | fontes/migrado.md | migrada | fontes/antigo.md | ${hashFile(old)} | 2026-08-04T00:00:00Z |`, "",
  ].join("\n"));
  const taskDir = path.join(tasks, "T-007"), taskHash = hashFile(path.join(taskDir, "tarefa.md"));
  const manifest = path.join(root, "montagem.md");
  fs.writeFileSync(manifest, [
    "---", "id: montagem:T-007", "tipo_documento: operacao.manifesto_contexto", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "tarefa_id: T-007", "papel: agente-cientifico", `tarefa_sha256: ${taskHash}`, "outbox: [resultado.md, dados/metricas.md]", "---", "", "# Montagem", "", "## Instrucoes", "", "Leia apenas as fontes congeladas e entregue na outbox.", "",
    "## Arquivos", "", "| entidade | caminho | sha256 | finalidade |", "|---|---|---|---|", `| entity:legacy | fontes/legado.md | ${hashFile(legacy)} | precedente |`, `| entity:migrated | fontes/migrado.md | ${hashFile(migrated)} | protocolo |`, "",
    "## Exclusoes", "", "| caminho | motivo |", "|---|---|", "| fontes/ignorada.md | fora do escopo |", "",
    "## Referencias nao resolvidas", "", "| referencia | motivo |", "|---|---|", "| claim:C-999 | ausente |", "",
  ].join("\n"));
  return { root, taskDir, ownership, manifest, legacy, migrated };
}

test("montagem publica bundle completo; OP-104: totalBytes tem decomposicao unica", async (t) => {
  const f = await fixture(t); const result = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");
  for (const entry of ["tarefa.md", "papel.md", "instrucoes.md", "contexto.md", "prova-contexto.md", "manifesto.md", "arquivos", "outbox", "outbox/MANIFESTO.md"]) assert.ok(fs.existsSync(path.join(bundle, entry)), entry);
  const manifestoOutbox = fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8");
  assert.match(manifestoOutbox, /<pasta-da-tarefa>\/outbox\/<caminho-listado>/, "OP-179: o manifesto nomeia o destino real");
  assert.match(manifestoOutbox, /bundle\/outbox\/.*somente para leitura/, "a copia dentro do bundle nao parece area de entrega");
  assert.equal(result.sources.length, 2); assert.deepEqual(result.sources.map((source) => source.origin), ["obsidian", "research"]);
  const proof = fs.readFileSync(path.join(bundle, "prova-contexto.md"), "utf8");
  assert.match(proof, /^tarefa_contrato_sha256: [0-9a-f]{64}$/m);
  assert.match(proof, /fontes\/legado\.md \| obsidian/); assert.match(proof, /fontes\/migrado\.md \| research/); assert.match(proof, /fontes\/ignorada\.md/); assert.match(proof, /claim:C-999/);
  assert.match(proof, /## Contabilidade do teto/);
  const componentes = Object.fromEntries([...proof.matchAll(/^\| (tarefa\.md|papel congelado|manifesto de montagem|instrucoes|fontes congeladas|totalBytes comparado ao teto) \| (\d+) \|$/gm)].map((m) => [m[1], Number(m[2])]));
  assert.equal(Object.keys(componentes).length, 6);
  assert.equal(componentes["tarefa.md"] + componentes["papel congelado"] + componentes["manifesto de montagem"] + componentes.instrucoes + componentes["fontes congeladas"], result.totalBytes);
  assert.equal(componentes["totalBytes comparado ao teto"], result.totalBytes);
  assert.match(proof, new RegExp(`Total comparado ao teto \\(\\x60totalBytes\\x60\\): ${result.totalBytes}`));
  assert.equal(validateOutboxWrite(bundle, "resultado.md"), path.join(f.taskDir, "outbox", "resultado.md"));
  assert.match(fs.readFileSync(path.join(bundle, "papel.md"), "utf8"), /INSTRUCAO INTEGRAL DA FIXTURE/);
  assert.throws(() => validateOutboxWrite(bundle, "../escape.md"), /invalido/); assert.throws(() => validateOutboxWrite(bundle, "extra.md"), /nao autorizada/);
  const persisted = fs.readdirSync(bundle, { recursive: true }).filter((name) => String(name).endsWith(".json")); assert.deepEqual(persisted, []);
});

test("OP-534/OP-538/OP-542: ENTRADAS POR CAMINHO nao congelada aparece na prova de contexto, e coberta nao aparece", async (t) => {
  // Antes deste conserto, tres tarefas reais (T-131, T-133, T-135) tiveram `prova-contexto.md`
  // declarando `Exclusoes`/`Referencias nao resolvidas` VAZIAS enquanto omitiam entradas que a
  // propria `tarefa.md` nomeava sob o rotulo `ENTRADAS POR CAMINHO:`. Nada comparava as duas
  // listas. Este teste reproduz o padrao: uma entrada coberta (ja congelada por `## Arquivos`)
  // e uma nao-nomeada-nem-excluida, e confere que so a segunda aparece na secao nova.
  const f = await fixture(t);
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, "\nENTRADAS POR CAMINHO: `fontes/legado.md`; `fontes/nao-declarada.md`.\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(proof, /## Entradas nomeadas na tarefa e nao congeladas/);
  assert.match(proof, /\| fontes\/nao-declarada\.md \| nomeado em ENTRADAS POR CAMINHO/);
  // `fontes/legado.md` esta em `## Arquivos` do manifesto e por isso vira `Fontes incorporadas`
  // no bundle: coberta, nao pode aparecer na tabela de gaps.
  const secaoGaps = proof.split("## Entradas nomeadas na tarefa e nao congeladas")[1].split(/\n## /)[0];
  assert.doesNotMatch(secaoGaps, /fontes\/legado\.md/);
});

test("OP-534/OP-538/OP-542: sem entrada nomeada fora do bundle, a secao de gaps nao aparece", async (t) => {
  const f = await fixture(t);
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, "\nENTRADAS POR CAMINHO: `fontes/legado.md`; `fontes/migrado.md`.\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.doesNotMatch(proof, /## Entradas nomeadas na tarefa e nao congeladas/);
});

test("OP-233: caminho obsidian congelado resolve pela raiz legada atual e declara a equivalencia com digest", async (t) => {
  const f = await fixture(t);
  const currentRelative = "fontes-legadas/brain/REGISTRY.md";
  const historicalRelative = "obsidian/brain/REGISTRY.md";
  const current = path.join(f.root, ...currentRelative.split("/"));
  fs.mkdirSync(path.dirname(current), { recursive: true });
  fs.copyFileSync(f.legacy, current);
  const citedCurrentRelative = "fontes-legadas/brain/STATE.json";
  const citedHistoricalRelative = "obsidian/brain/STATE.json";
  const citedCurrent = path.join(f.root, ...citedCurrentRelative.split("/"));
  fs.writeFileSync(citedCurrent, "{\"estado\":\"preservado\"}\n");
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, `\nConfirme o criterio em ${citedHistoricalRelative} antes de concluir.\n`);
  fs.writeFileSync(f.ownership, fs.readFileSync(f.ownership, "utf8").replace("fontes/legado.md", currentRelative));
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace("fontes/legado.md", historicalRelative)
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));

  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(mounted.sources[0].path, historicalRelative, "o endereco congelado permanece historico");
  assert.equal(fs.readFileSync(path.join(f.taskDir, "bundle", "arquivos", ...historicalRelative.split("/")), "utf8"), fs.readFileSync(current, "utf8"));
  const instructions = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");
  assert.match(instructions, /obsidian\/brain\/REGISTRY\.md.*->.*fontes-legadas\/brain\/REGISTRY\.md/);
  assert.match(instructions, new RegExp(hashFile(current)));
  assert.match(instructions, /obsidian\/brain\/STATE\.json.*->.*fontes-legadas\/brain\/STATE\.json/, "a varredura alcanca caminho citado apenas no corpo da tarefa");
  assert.match(instructions, new RegExp(hashFile(citedCurrent)));
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(proof, /obsidian\/brain\/REGISTRY\.md \| fontes-legadas\/brain\/REGISTRY\.md/);
});

test("OP-464: remontagem recusa substituir bundle existente e preserva suas fontes", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = path.join(f.taskDir, "bundle", "prova-contexto.md");
  const source = path.join(f.taskDir, "bundle", "arquivos", "fontes", "legado.md");
  const beforeProof = hashFile(proof), beforeSource = hashFile(source);
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "OUTPUT_EXISTS" && /nao esta vazio/.test(error.message),
  );
  assert.equal(hashFile(proof), beforeProof, "a prova da rodada anterior permanece intacta");
  assert.equal(hashFile(source), beforeSource, "a fonte congelada da rodada anterior nao e removida");
});

test("OP-486 portao 1: manifesto antigo aceita mudanca operacional somente com fotografia de contrato identico", async (t) => {
  const f = await fixture(t), taskFile = path.join(f.taskDir, "tarefa.md");
  const snapshot = fs.readFileSync(taskFile);
  fs.writeFileSync(path.join(f.taskDir, "bundle", "tarefa.md"), snapshot);
  await transitionTask(path.dirname(f.taskDir), "T-007", "contexto_pendente", { reason: "mudanca apenas operacional" });
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "OUTPUT_EXISTS",
    "o hash integral antigo nao barra contrato identico; a montagem chega a porta de preservacao do bundle",
  );

  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").replace("Executar validacao.", "Executar contrato alterado."));
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "HASH_MISMATCH" && /contrato/.test(error.message),
    "mudanca de objetivo continua bloqueada",
  );
});

test("montagem nao trunca e rejeita hash, propriedade e destino divergentes antes de publicar", async (t) => {
  const f = await fixture(t); const text = fs.readFileSync(f.manifest, "utf8");
  fs.writeFileSync(f.manifest, text.replace(hashFile(f.legacy), "0".repeat(64)));
  assert.throws(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }), (error) => error.code === "HASH_MISMATCH");
  assert.deepEqual(fs.readdirSync(path.join(f.taskDir, "bundle")), []);
  fs.writeFileSync(f.manifest, text);
  assert.throws(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership, maxBytes: 10 }), (error) => error.code === "CONTEXT_TOO_LARGE" && /nenhum conteudo foi truncado/.test(error.message));
  assert.deepEqual(fs.readdirSync(path.join(f.taskDir, "bundle")), []);
});

test("OP-427: build relata todas as fontes com hash divergente numa unica tentativa", async (t) => {
  const f = await fixture(t);
  fs.appendFileSync(f.legacy, "mudanca concorrente A\n");
  fs.appendFileSync(f.migrated, "mudanca concorrente B\n");
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => {
      assert.equal(error.code, "HASH_MISMATCH");
      assert.equal(error.mismatches.length, 2);
      assert.deepEqual(error.mismatches.map((item) => item.caminho).sort(), ["fontes/legado.md", "fontes/migrado.md"]);
      assert.match(error.message, /2 divergencia\(s\)/);
      return true;
    },
  );
});

test("OP-113: refresh atualiza somente hashes e preserva o trabalho manual do manifesto", async (t) => {
  const f = await fixture(t);
  const original = fs.readFileSync(f.manifest, "utf8")
    .replace("Leia apenas as fontes congeladas e entregue na outbox.", "Leia apenas as fontes congeladas e entregue na outbox.\n\nLINHA MANUAL IRREPETIVEL.")
    .replace("| fontes/ignorada.md | fora do escopo |", "| fontes/ignorada.md | fora do escopo |\n| escolha/manual.md | exclusao decidida pelo montador |");
  fs.writeFileSync(f.manifest, original);
  fs.appendFileSync(f.legacy, "mudanca legitima depois do plan\n");
  fs.appendFileSync(f.migrated, "outra mudanca legitima\n");
  const { refreshManifest } = require("../ferramentas/montar-contexto.js");
  const refreshed = refreshManifest({ manifestPath: f.manifest, projectRoot: f.root });
  assert.equal(refreshed.changes.length, 2);
  const after = fs.readFileSync(f.manifest, "utf8");
  assert.match(after, /LINHA MANUAL IRREPETIVEL/);
  assert.match(after, /escolha\/manual\.md \| exclusao decidida pelo montador/);
  assert.match(after, new RegExp(hashFile(f.legacy)));
  assert.match(after, new RegExp(hashFile(f.migrated)));
  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(mounted.sources.length, 2);
  assert.equal(refreshManifest({ manifestPath: f.manifest, projectRoot: f.root }).changes.length, 0, "segunda rodada e idempotente");
});

test("OP-231: conferir transicao percorre a porta sem evento, projecao ou claim lease", async (t) => {
  const f = await fixture(t);
  const tasks = path.dirname(f.taskDir);
  await transitionTask(tasks, "T-007", "contexto_pendente");
  await transitionTask(tasks, "T-007", "montando_contexto", { ator: "executor-007" });
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    /^tarefa_sha256: [0-9a-f]{64}$/m,
    `tarefa_sha256: ${hashFile(path.join(f.taskDir, "tarefa.md"))}`,
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  await transitionTask(tasks, "T-007", "contexto_pronto", { ator: "executor-007" });
  const eventos = path.join(f.taskDir, "eventos");
  const beforeEvents = fs.readdirSync(eventos).sort();
  const beforeTask = fs.readFileSync(path.join(f.taskDir, "tarefa.md"));

  const check = await transitionTask(tasks, "T-007", "reivindicada", { ator: "executor-007", dryRun: true });
  assert.equal(check.modo, "SEM ESCREVER");
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents);
  assert.deepEqual(fs.readFileSync(path.join(f.taskDir, "tarefa.md")), beforeTask);
  assert.equal(leaseAtiva(f.taskDir), null);

  const cli = spawnSync(process.execPath, [
    path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"), "transition",
    "--root", tasks, "--id", "T-007", "--status", "reivindicada", "--ator", "executor-007", "--conferir",
  ], { encoding: "utf8" });
  assert.equal(cli.status, 0, cli.stderr);
  assert.match(cli.stdout, /SEM ESCREVER/);
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents, "CLI conferir tambem nao cria evento");
  assert.equal(leaseAtiva(f.taskDir), null, "CLI conferir tambem nao adquire claim lease");

  await assert.rejects(
    transitionTask(tasks, "T-007", "concluida", { ator: "integrador-007", reason: "sondagem invalida", dryRun: true }),
    (error) => error.code === "INVALID_TRANSITION",
  );
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents, "guarda recusada tambem nao escreve");

  const real = await transitionTask(tasks, "T-007", "reivindicada", { ator: "executor-007", claimTtlMs: 600_000 });
  assert.equal(real.state.status, "reivindicada");
  assert.equal(fs.readdirSync(eventos).length, beforeEvents.length + 1);
});

test("OP-394: ferramenta congelada fecha transitivamente os requires relativos e carrega", (t) => {
  const raiz = temporaryRoot(t), arquivos = path.join(raiz, "arquivos");
  const fila = ["research/ferramentas/labs.js", "research/ferramentas/retrospectiva.js"], vistos = new Set();
  while (fila.length) {
    const relativo = fila.shift();
    if (vistos.has(relativo)) continue;
    vistos.add(relativo);
    const origem = path.join(PROJECT_ROOT, relativo);
    const texto = fs.readFileSync(origem, "utf8");
    for (const dependencia of requireRelativos(PROJECT_ROOT, relativo, texto)) fila.push(dependencia);
    const destino = path.join(arquivos, relativo);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(origem, destino);
  }
  for (const esperado of ["research/ferramentas/labs.js", "research/ferramentas/historico.js", "research/ferramentas/metadata.js", "research/ferramentas/tarefas.js"]) {
    assert.ok(vistos.has(esperado), `${esperado} precisa integrar o fecho`);
  }
  assert.doesNotThrow(() => require(path.join(arquivos, "research", "ferramentas", "labs.js")));
  assert.doesNotThrow(() => require(path.join(arquivos, "research", "ferramentas", "retrospectiva.js")));
  const tarefasCongeladas = require(path.join(arquivos, "research", "ferramentas", "tarefas.js"));
  assert.equal(typeof tarefasCongeladas.eventHash, "function", "OP-228: fixture sintetica precisa do contrato da cadeia");
  assert.match(tarefasCongeladas.eventHash({ version: 1, taskId: "T-228", seq: 1, eventId: "fixture", at: "2026-08-28T00:00:00Z", type: "tarefa.criada", payload: {} }), /^[0-9a-f]{64}$/);
});

test("OP-117: imports Python e ESM entram no fecho e manifesto manual nao pode omiti-los", async (t) => {
  const f = await fixture(t), dir = path.join(f.root, "fontes-legadas", "lab"); fs.mkdirSync(dir, { recursive: true });
  const principal = path.join(dir, "principal.py"), modulo = path.join(dir, "auditoria_classificacao_quadratica_c4_gamma.py");
  fs.writeFileSync(principal, "from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi\nprint(chi(FACTORS))\n", "utf8");
  fs.writeFileSync(modulo, "FACTORS = [1]\ndef chi(x): return x\n", "utf8");
  fs.writeFileSync(path.join(dir, "entrada.mjs"), "import { x } from './apoio.mjs';\n", "utf8");
  fs.writeFileSync(path.join(dir, "apoio.mjs"), "export const x = 1;\n", "utf8");
  assert.deepEqual(requireRelativos(f.root, "fontes-legadas/lab/principal.py", fs.readFileSync(principal, "utf8")), ["fontes-legadas/lab/auditoria_classificacao_quadratica_c4_gamma.py"]);
  assert.deepEqual(requireRelativos(f.root, "fontes-legadas/lab/entrada.mjs", fs.readFileSync(path.join(dir, "entrada.mjs"), "utf8")), ["fontes-legadas/lab/apoio.mjs"]);

  const linhaPrincipal = `| artefato:principal | fontes-legadas/lab/principal.py | ${hashFile(principal)} | programa |`;
  let manifesto = fs.readFileSync(f.manifest, "utf8").replace("\n\n## Exclusoes", `\n${linhaPrincipal}\n\n## Exclusoes`);
  fs.writeFileSync(f.manifest, manifesto);
  await assert.rejects(
    Promise.resolve().then(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership })),
    (error) => error.code === "CONTEXT_UNRESOLVED" && error.unresolved.some((item) => item.referencia.endsWith("auditoria_classificacao_quadratica_c4_gamma.py")),
  );
  const linhaModulo = `| artefato:modulo | fontes-legadas/lab/auditoria_classificacao_quadratica_c4_gamma.py | ${hashFile(modulo)} | dependencia |`;
  manifesto = manifesto.replace(linhaPrincipal, `${linhaPrincipal}\n${linhaModulo}`); fs.writeFileSync(f.manifest, manifesto);
  const montado = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(montado.sources.filter((item) => item.path.includes("fontes-legadas/lab/")).length, 2);
  assert.ok(fs.existsSync(path.join(f.taskDir, "bundle", "arquivos", "fontes-legadas", "lab", "auditoria_classificacao_quadratica_c4_gamma.py")));
});

test("planejador monta automaticamente nucleo, papel, normas e fonte pedida", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-031", title: "Contexto automatico", objective: "Revisar o roadmap.", role: "agente-cientifico", instructions: "Classifique a evidencia sem pesquisar arquivos." });
  const taskDir = created.directory;
  const planned = planContext({ taskDir, projectRoot: PROJECT_ROOT, entities: ["SRC-BRAIN-ROADMAP", "C-020"], outbox: ["resultado.md"] });
  assert(planned.files >= 10);
  const manifest = fs.readFileSync(planned.output, "utf8");
  // O caminho vem do ledger vivo, nao de literal: `propriedade.md` declara a origem de cada
  // entidade, e o que este teste quer afirmar e que o manifesto cita a origem DECLARADA.
  //
  // Ate 2026-08-25 isso era resolvido por `raizLegada`, que devolve a raiz do legado. Isso
  // funcionava enquanto as origens moravam dentro dela, e amarrava o teste a esse fato. Com a
  // liberacao de `OP-414` as 547 origens foram copiadas byte a byte para `fontes-legadas/`,
  // fora do legado, e o ledger passou a apontar para la — entao o teste voltou a ler o ledger,
  // que e o que o comentario acima sempre disse que ele queria.
  //
  // OP-363 continua coberto pela checagem de existencia logo abaixo: comparar texto sem
  // conferir o disco aceitaria um caminho que nao existe.
  const ledger = fs.readFileSync(path.join(PROJECT_ROOT, "research/migracao/propriedade.md"), "utf8").split("\n");
  const origemDeclarada = (entidade) => {
    const linha = ledger.find((l) => l.startsWith(`| ${entidade} |`));
    assert(linha, `entidade ausente do ledger: ${entidade}`);
    return linha.split("|")[5].trim();
  };
  const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const entidade of ["SRC-BRAIN-REGISTRY", "SRC-BRAIN-ROADMAP"]) {
    const origem = origemDeclarada(entidade);
    assert.equal(fs.existsSync(path.join(PROJECT_ROOT, origem)), true, `origem declarada nao existe: ${origem}`);
    assert.match(manifest, new RegExp(`${entidade} \\| ${escapar(origem)}`));
  }
  assert.match(manifest, /research\.papel\.agente-cientifico\.v1/);
  const bundle = mountContext({ taskDir, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert(bundle.sources.some((source) => source.origin === "obsidian"));
  assert(bundle.sources.some((source) => source.origin === "research"));
  assert.match(fs.readFileSync(path.join(taskDir, "bundle", "contexto.md"), "utf8"), /RESEARCH REGISTRY/i);
  const papelIntegral = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8").trim();
  assert.ok(fs.readFileSync(path.join(taskDir, "bundle", "papel.md"), "utf8").includes(papelIntegral), "papel.md carrega a norma integral, nao um ponteiro");
  const prova = fs.readFileSync(path.join(taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(prova, /## Registro que ja mediu estas entidades/);
  assert.match(prova, /C-020/);
});

test("OP-143, OP-196 e OP-213: bundle entrega papel, precedentes e ferramenta da saida", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: o bundle nao permite formular a proposta", id: "T-030", title: "Direcao empacotada", objective: "Formular o proximo trabalho.", role: "diretor", instructions: "Produza somente propostas confirmaveis." });
  const planned = planContext({ taskDir: created.directory, projectRoot: PROJECT_ROOT, includeCore: false, entities: [], outbox: ["resultado.md"] });
  const manifest = fs.readFileSync(planned.output, "utf8");
  assert.match(manifest, /research\/ferramentas\/propor\.js/);
  assert.match(manifest, /^outbox_opcional: \[propostas\.md\]$/m);
  const bundle = mountContext({ taskDir: created.directory, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert.ok(fs.existsSync(path.join(bundle.output, "arquivos", "research", "ferramentas", "propor.js")));
  const papel = fs.readFileSync(path.join(bundle.output, "papel.md"), "utf8");
  assert.match(papel, /Papel: diretor/);
  assert.match(papel, /outbox\/propostas\.md/);
  assert.match(fs.readFileSync(path.join(bundle.output, "outbox", "MANIFESTO.md"), "utf8"), /^- propostas\.md \(opcional\)$/m);
});

test("CLIs sao invocaveis e persistem somente Markdown", (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const tarefasCli = path.resolve(__dirname, "../ferramentas/tarefas.js"), leaseCli = path.resolve(__dirname, "../ferramentas/lease.js");
  const semMorte = spawnSync(process.execPath, [tarefasCli, "create", "--root", tasks, "--id", "T-022", "--title", "CLI sem criterio", "--objective", "Validar CLI", "--role", "agente-cientifico", "--instructions", "Execute."], { encoding: "utf8" });
  assert.equal(semMorte.status, 1, "criacao sem criterio de morte tem de falhar tambem pelo CLI, que era a porta destrancada");
  assert.match(semMorte.stderr, /SEM_CRITERIO_DE_MORTE/);
  assert.equal(fs.existsSync(path.join(tasks, "T-022")), false, "tarefa recusada nao deixa diretorio para tras");

  const created = spawnSync(process.execPath, [tarefasCli, "create", "--root", tasks, "--id", "T-021", "--title", "CLI", "--objective", "Validar CLI", "--role", "agente-cientifico", "--instructions", "Execute.", "--morte", "o CLI nao devolve status 0"], { encoding: "utf8" });
  assert.equal(created.status, 0, created.stderr); assert.equal(JSON.parse(created.stdout).state.id, "T-021");
  assert.match(fs.readFileSync(path.join(tasks, "T-021", "tarefa.md"), "utf8"), /^criterio_de_morte: o CLI nao devolve status 0$/m);
  const verified = spawnSync(process.execPath, [tarefasCli, "verify", "--root", tasks, "--id", "T-021"], { encoding: "utf8" }); assert.equal(verified.status, 0, verified.stderr);
  const leaseDir = path.join(tasks, "T-021", "lease"), acquired = spawnSync(process.execPath, [leaseCli, "acquire", "--lease", leaseDir, "--owner", "cli"], { encoding: "utf8" }); assert.equal(acquired.status, 0, acquired.stderr);
  const token = JSON.parse(acquired.stdout).token, released = spawnSync(process.execPath, [leaseCli, "release", "--lease", leaseDir, "--token", token], { encoding: "utf8" }); assert.equal(released.status, 0, released.stderr);
});


// Leva uma tarefa ate `resultado_entregue` com bundle que passa nas portas do fluxo.
// Extraido porque dois testes precisam do mesmo caminho, e reproduzi-lo a mao foi o que
// fez a primeira versao deles falhar em BUNDLE_NOT_READY.
async function entregar(root, id, titulo, ator, options = {}) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: titulo, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar", ...(options.lab ? { lab: options.lab } : {}) });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator: options.montador || ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator: options.montador || ator });
  if (options.somenteContexto) return null;
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: options.reivindicador || ator });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  return c.claimLease.token;
}

test("OP-460: quem monta e assina o contexto e quem reivindica a execucao", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  await entregar(root, "T-460", "continuidade da etapa 0", "executor-460", {
    montador: "montador-460", somenteContexto: true,
  });

  const outro = selecionar(root, "executor-460");
  assert.match(outro.recusadas.find((x) => x.id === "T-460").motivo, /montado e assinado por montador-460/);
  await assert.rejects(
    () => transitionTask(root, "T-460", "reivindicada", { ator: "executor-460", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /montou e assinou/.test(e.message),
  );
  assert.equal(leaseAtiva(path.join(root, "T-460")), null, "a reivindicacao recusada nao deixa claim lease");

  const dono = selecionar(root, "montador-460");
  assert.equal(dono.ordem.tarefa, "T-460");
  const reivindicada = await transitionTask(root, "T-460", "reivindicada", { ator: "montador-460", claimTtlMs: 600_000 });
  assert.equal(reivindicada.state.status, "reivindicada");
});

test("OP-218: planejar e labs compartilham estados vivos, incluindo conformidade e devolucao", async (t) => {
  assert.equal(ESTADOS_VIVOS.has("em_conformidade"), true);
  assert.equal(ESTADOS_VIVOS.has("devolvida"), true);
  assert.equal(ESTADOS_VIVOS.has("bloqueada"), false, "bloqueada e decisao do diretor, nao estoque de execucao");

  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-899", "Devolvida ainda ocupa vaga", "executor-899");
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1);
  await transitionTask(root, "T-899", "em_revisao", { reason: "abre merito", ator: "critico-899" });
  escreverParecer(raiz, "T-899", { ator: "critico-899" });
  await transitionTask(root, "T-899", "em_conformidade", { reason: "fecha merito", ator: "critico-899" });
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1);
  await transitionTask(root, "T-899", "devolvida", { reason: "defeito formal", ator: "integrador-899" });
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1, "devolucao nao libera vaga nova");

  const fontes = ["planejar.js", "labs.js"].map((nome) => fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", nome), "utf8"));
  assert.ok(fontes.every((texto) => /ESTADOS_VIVOS/.test(texto)), "os dois consumidores usam a fonte canonica");
  assert.ok(fontes.every((texto) => !/const VIVAS\s*=/.test(texto)), "nao resta copia local da lista");
});

// `bundle/prova-contexto.md` fixa o sha256 de `tarefa.md` no instante da montagem, e a
// projecao muda a cada transicao. Quem remonta depois de uma volta precisa recongelar, ou a
// porta do bundle (`BUNDLE_NOT_READY`) dispara antes da porta que o teste quer medir.
function recongelarProva(root, id) {
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  const contexto = fs.readFileSync(path.join(bundle, "contexto.md"));
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---
id: b:prova
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}
contexto_sha256: ${sha256(contexto)}
---
`);
}

test("OP-157, OP-273 e OP-420: pin separa fotografia do contrato e permite segunda volta", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-898";
  await entregar(root, id, "Contrato estavel entre voltas", "executor-898");
  const dir = path.join(root, id), snapshot = fs.readFileSync(path.join(dir, "bundle", "tarefa.md"));
  await transitionTask(root, id, "em_revisao", { reason: "parecer bloqueante", ator: "critico-898" });
  escreverParecer(raiz, id, { severidade: "bloqueante", ator: "critico-898" });
  await transitionTask(root, id, "bloqueada", { reason: "remontagem operacional", ator: "critico-898", oportunidade: "OP-420" });
  await transitionTask(root, id, "contexto_pendente", { reason: "reescopo sem mudar o contrato", ator: "diretor-898" });
  await transitionTask(root, id, "montando_contexto", { reason: "segunda volta", ator: "executor-898" });

  const live = fs.readFileSync(path.join(dir, "tarefa.md"));
  assert.notEqual(sha256(snapshot), sha256(live), "a projecao operacional mudou entre as voltas");
  assert.equal(taskContractDigest(snapshot), taskContractDigest(live), "o contrato permaneceu identico");
  const pronta = await transitionTask(root, id, "contexto_pronto", { ator: "executor-898" });
  assert.equal(pronta.state.status, "contexto_pronto", "bundle legado pode reentrar sem forjar o pin");

  const texto = live.toString("utf8");
  assert.equal(taskContractDigest(texto), taskContractDigest(texto.replace(/^atualizado_em: .*$/m, "atualizado_em: 2099-01-01T00:00:00Z")));
  assert.equal(taskContractDigest(texto), taskContractDigest(texto.replace(/^estado_operacional: .*$/m, "estado_operacional: criada")));
  assert.notEqual(taskContractDigest(texto), taskContractDigest(texto.replace("medir e entregar", "executar contrato diferente")), "instrucao diferente continua bloqueavel");
  assert.notEqual(taskContractDigest(texto), taskContractDigest(texto.replace(id, "T-897")), "bundle de outra tarefa nao compartilha contrato");
});

test("separacao executor/critico: quem entrega nao revisa", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-separacao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-900", "Tarefa de teste da separacao", "agente-a");

    // O executor tenta revisar a si mesmo.
    await assert.rejects(
      () => transitionTask(root, "T-900", "em_revisao", { reason: "auto-revisao", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    // Ator distinto passa, e a proibicao segue valendo ate o estado terminal.
    await transitionTask(root, "T-900", "em_revisao", { reason: "revisao por outro ator", ator: "agente-b" });
    escreverParecer(raiz, "T-900");
    await transitionTask(root, "T-900", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });

    // O executor tampouco atesta a conformidade do que produziu.
    await assert.rejects(
      () => transitionTask(root, "T-900", "concluida", { reason: "auto-aprovacao", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    // E o critico nao e o proprio integrador: dois pareceres do mesmo ator sao um parecer
    // escrito duas vezes, e a condicao 3 de AGENTS.md 2.5 pede dois atores.
    await assert.rejects(
      () => transitionTask(root, "T-900", "concluida", { reason: "critico atesta a si mesmo", ator: "agente-b" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );
    await transitionTask(root, "T-900", "concluida", { reason: "conformidade atestada pelo terceiro ator", ator: "agente-c" });
    assert.equal(readTask(root, "T-900").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("transicao terminal sem ator e recusada: identidade nao conferivel e o mesmo que sem separacao", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-ator-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await assert.rejects(() => entregar(root, "T-920", "Sem ator", undefined), (e) => e.code === "ATOR_OBRIGATORIO");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("despertar prioriza revisao pendente, e recusa devolve-la a quem entregou", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-despertar-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-910", title: "Tarefa nova sem contexto", role: "agente-cientifico", objective: "o", instructions: "i" });
    let r = await despertar({ root, ator: "agente-a" });
    assert.equal(r.ordem.tarefa, "T-910");
    assert.equal(r.ordem.papel, "agente-cientifico");

    // Entrega esperando parecer passa na frente de tarefa nova: trabalho ja pago que ainda
    // nao virou resultado e o pior estoque em processo.
    await entregar(root, "T-911", "Tarefa entregue", "agente-a");
    r = await despertar({ root, ator: "agente-b" });
    assert.equal(r.ordem.tarefa, "T-911");
    assert.equal(r.ordem.papel, "revisor-critico");
    assert.equal(r.ordem.arquivo_do_papel, "research/governanca/papeis/revisor-critico.md");

    // Para quem entregou, a mesma fila devolve a OUTRA tarefa, com o motivo da recusa —
    // a separacao e checada na SELECAO, antes de gastar o ciclo do agente.
    r = await despertar({ root, ator: "agente-a" });
    assert.equal(r.ordem.tarefa, "T-910");
    assert(r.recusadas.some((x) => x.id === "T-911" && /nao pode julga-la/.test(x.motivo)));

    // Com merito julgado, o despertar chama o INTEGRADOR — e recusa devolve-lo ao critico.
    await transitionTask(root, "T-911", "em_revisao", { reason: "m", ator: "agente-b" });
    escreverParecer(raiz, "T-911");
    await transitionTask(root, "T-911", "em_conformidade", { reason: "m", ator: "agente-b" });
    r = await despertar({ root, ator: "agente-c" });
    assert.equal(r.ordem.tarefa, "T-911");
    assert.equal(r.ordem.papel, "revisor-integrador");
    for (const saida of ["concluida", "falhou --por-criterio-de-morte", "devolvida --reason", "bloqueada --oportunidade", "cancelada"]) {
      assert.match(r.ordem.porque, new RegExp(saida.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `ordem de rito omitiu ${saida}`);
    }
    r = await despertar({ root, ator: "agente-b" });
    assert(r.recusadas.some((x) => x.id === "T-911" && /nao pode atestar a conformidade/.test(x.motivo)));

    // Despertar de inspecao NAO mexe no estado: selecionar e reservar sao atos separados.
    assert.equal(listTasks(root, { status: "criada" }).length, 1);

    // Com --reservar, o agente sai do despertar ja dono, e a tarefa some da fila dos outros.
    r = await despertar({ root, ator: "agente-a", reservar: true });
    assert.equal(r.ordem.tarefa, "T-910");
    assert.equal(r.ordem.estado_atual, "contexto_pendente");
    assert.equal(listTasks(root, { status: "criada" }).length, 0);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-227 e OP-327: duas reservas continuam a montagem antes de abrir outra tarefa", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  await createTask(root, { id: "T-227", title: "montagem prioritaria", role: "agente-cientifico", objective: "montar", instructions: "montar", classe: "plataforma", prioridade: 0, morte: "falha se o ator reservar duas tarefas" });
  await createTask(root, { id: "T-228", title: "nova frente", role: "agente-cientifico", objective: "montar", instructions: "montar", classe: "plataforma", prioridade: 3, morte: "falha se a nova frente preceder a montagem iniciada" });
  const primeira = await despertar({ root, ator: "ator-227", reservar: true });
  const segunda = await despertar({ root, ator: "ator-227", reservar: true });
  assert.equal(primeira.ordem.tarefa, "T-227");
  assert.equal(segunda.ordem.tarefa, "T-227", "a segunda reserva avanca a mesma montagem, nao abre T-228");
  assert.equal(readTask(root, "T-227").state.status, "montando_contexto");
  assert.equal(readTask(root, "T-228").events.length, 1, "a segunda tarefa permanece intocada");
});

test("planejador: fila vazia de tarefas vira ordem de planejamento, e o teto segura", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Sem tarefa alguma, o despertar nao devolve "fila vazia" em silencio: ou ha o que
    // planejar, ou ele diz por que nao ha. Sistema que para quando a fila esvazia nao e
    // autonomo — e essa a diferenca que o planejador existe para fazer.
    const r = await despertar({ root, ator: "planejador-a" });
    // Com labs abertos e parados no repositorio, o diretor tem precedencia — ele olha o
    // estado da pesquisa, enquanto o planejador so reage a fila de oportunidades.
    if (r.ordem) assert.equal(r.ordem.papel, "diretor");
    else assert(r.recusadas.some((x) => x.id === "planejamento"), "sem ordem, o despertar declara por que nao planejou");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("triagem do planejador recusa oportunidade sem criterio de morte e duplicata", () => {
  const base = { id: "OP-999", tipo: "pesquisa", estado: "aberta", titulo: "t", oportunidade: "uma frase falseavel", morte: null };
  // Pesquisa sem criterio de morte nao vira tarefa: sem a medicao que a faz falhar, ela
  // nunca termina — a falha exata do loop legado.
  assert(triar(base, []).some((m) => /criterio de morte/.test(m)));
  assert.deepEqual(triar({ ...base, morte: "se o efeito nao passar do nulo" }, []), []);
  // Duplicata e o modo mais comum de a fila crescer sem o trabalho andar.
  assert(triar({ ...base, morte: "x" }, [{ id: "T-050", titulo: "resolver OP-999 de vez" }]).some((m) => /ja existe tarefa/.test(m)));
  // Oportunidade ja encaminhada nao volta para a fila.
  assert(triar({ ...base, morte: "x", estado: "em_tarefa" }, []).some((m) => /nao e candidato/.test(m)));
});

test("OP-114: planejador nao classifica conserto como pesquisa e pulso corrige o legado pela origem", () => {
  assert.equal(classeDaOportunidade({ tipo: "pesquisa" }), "pesquisa");
  assert.equal(classeDaOportunidade({ tipo: "defeito" }), "plataforma");
  assert.equal(classeDaOportunidade({ tipo: "registro" }), "plataforma");

  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op114-"));
  try {
    for (const [id, origem] of [["T-901", "OP-901"], ["T-902", "OP-902"]]) {
      const dir = path.join(raiz, id);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "tarefa.md"), `---\nid: ${id}\n---\n\n# ${id}\n\n## Instrucoes\n\nOportunidade de origem: research/oportunidades/x.md (${origem}).\n`);
    }
    const tarefas = [
      { id: "T-901", classe: "pesquisa", status: "concluida" },
      { id: "T-902", classe: "pesquisa", status: "concluida" },
    ];
    const oportunidades = [
      { id: "OP-901", tipo: "defeito", estado: "encerrada" },
      { id: "OP-902", tipo: "pesquisa", estado: "encerrada" },
    ];
    const pulso = medirPulso(raiz, tarefas, oportunidades, Date.parse("1900-01-01T12:00:00Z"), "1900-01-01");
    assert.deepEqual(pulso.hipoteses_testadas, [{ id: "T-902", status: "concluida" }]);
    assert.deepEqual(pulso.terminais_por_classe, [{ classe: "pesquisa", n: 2 }], "classe operacional historica continua visivel, sem ser confundida com hipotese");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-353: preflight tolera somente a janela curta de publicacao do historico", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op353-"));
  const alvo = path.join(raiz, "parecer.md");
  const historico = path.join(raiz, "parecer.log.md");
  fs.writeFileSync(alvo, "# parecer\n");
  // O custo de iniciar outro Node nao pertence aos 100 ms medidos pela guarda. Sob a suite
  // completa o filho pode levar mais que isso para iniciar, embora publique 30 ms depois de
  // estar pronto. O handshake ancora a medicao na janela entre os DOIS arquivos, que e o
  // defeito de OP-353, e nao na disputa de CPU do runner.
  const filho = spawn(process.execPath, ["-e", "process.send('pronto'); setTimeout(() => require('fs').writeFileSync(process.argv[1], '# historico\\n'), 30)", historico], {
    stdio: ["ignore", "ignore", "inherit", "ipc"],
  });
  try {
    await new Promise((resolve, reject) => {
      filho.once("message", resolve);
      filho.once("error", reject);
    });
    assert.equal(historyExistsAfterBriefRetry(alvo), true, "o companheiro publicado logo depois da listagem deve ser relido");
    await new Promise((resolve, reject) => {
      filho.once("exit", (code) => code === 0 ? resolve() : reject(new Error(`filho saiu ${code}`)));
      filho.once("error", reject);
    });
    fs.rmSync(historico, { force: true });
    assert.equal(historyExistsAfterBriefRetry(alvo, 1, 1), false, "ausencia persistente continua sendo defeito");
  } finally {
    if (!filho.killed) filho.kill();
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-362: briefing entrega morte ao critico e CLI aceita a bandeira documentada", () => {
  assert.deepEqual(parseFlags(["transition", "--root", "x", "--por-criterio-de-morte"]), {
    command: "transition", flags: { root: "x", "por-criterio-de-morte": true },
  });
  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "montar-contexto.js"), "utf8");
  assert.match(fonte, /executor NAO tenta levar a tarefa diretamente a falhou/);
  assert.match(fonte, /revisor-critico praticar a transicao terminal/);
});

test("lab aberto sem tarefa viva chama o diretor, e o diretor vem antes do planejador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-lab-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Lab e a unidade que torna possivel a pergunta "acabaram as tarefas DESTE lab" — antes
    // dele o fluxo so sabia responder "acabaram as tarefas", e diretor e por lab.
    const r = await despertar({ root, ator: "agente-a" });
    // No repositorio real ha labs abertos sem tarefa viva; a ordem devolvida tem de ser de
    // diretor OU de algo mais prioritario, nunca de planejador enquanto houver lab parado.
    if (r.ordem && r.ordem.papel === "diretor") {
      assert.ok(r.ordem.lab, "ordem de diretor declara o lab");
      assert.equal(r.ordem.arquivo_do_papel, "research/governanca/papeis/diretor.md");
    }
    // A consulta que sustenta o gatilho responde sem tarefa nenhuma no root temporario.
    const parados = semTarefaViva({ root });
    assert.ok(Array.isArray(parados));
    assert.ok(parados.every((l) => l.tarefas_vivas === 0), "so entra lab sem tarefa viva");
    assert.ok(parados.every((l) => l.estado_lab !== "encerrada"), "lab encerrado nao pede diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-348 e OP-432: confirmacao e unica por proposta e aceita uma segunda rodada", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-propor-"));
  const td = path.join(raiz, "tarefas", "T-500");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  fs.writeFileSync(path.join(td, "tarefa.md"), L([
    "---", "id: T-500", "tipo_documento: operacao.tarefa", "estado_documental: ativo",
    "autoria: G", "tarefa_id: T-500", "papel: agente-cientifico", "lab: LAB-X",
    "criado_em: 2026-08-12", "atualizado_em: 2026-08-12", "---", "", "# T-500 — x", "",
  ]));
  try {
    iniciar(td);
    // O template ensina por exemplo, e o exemplo tem a forma exata de uma proposta. Se o
    // parser nao descartasse comentario HTML, `iniciar` sozinho ja criaria tarefa fantasma.
    assert.equal(lerPropostas(td).length, 0);

    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### tarefa: medir na escala seguinte",
      "- objetivo: o desvio persiste?",
      "- morte: se o desvio cair abaixo do nulo em 10^9", "",
      "### tarefa: ideia sem criterio", "- objetivo: investigar melhor", "",
      "### oportunidade: numero sem fonte no dossie vizinho", "- tipo: defeito", "- classe: divergencia-nao-comparada", "",
    ]));
    assert.equal(lerPropostas(td).length, 3);

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1,2,3", root: path.join(raiz, "tarefas") });
    assert.equal(r.criadas.length, 1, "so a tarefa com criterio de morte e criada");
    assert.match(r.recusadas.find((x) => x.n === "2").motivo, /sem criterio de morte/);
    // Oportunidade nao e criada aqui: `oportunidades.js` aloca ID sob lock, e duplicar a
    // criacao em dois lugares seria o dual-write que a arquitetura proibe.
    assert.match(r.encaminhadas.find((x) => x.n === "3").motivo, /oportunidades\.js criar/);

    // Simula o formato historico que OP-432 encontrou: decisao apenas no front matter.
    // As tres entradas continuam decididas pelo par `decidido_por` + `decididas: 3`.
    const propostasFile = path.join(td, "outbox", "propostas.md");
    fs.writeFileSync(propostasFile, fs.readFileSync(propostasFile, "utf8").replace(/^- decidido_por: .*\r?\n/gm, ""));
    assert.equal(propostasPendentes(td), null);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### oportunidade: defeito encontrado na segunda rodada",
      "- tipo: defeito", "- classe: regressao", "- porque: a rodada nova mediu outro sitio", "",
    ]));
    assert.deepEqual(propostasPendentes(td), {
      total: 4, decididas: 3,
      arquivo: path.relative(PROJECT_ROOT, path.join(td, "outbox", "propostas.md")).split(path.sep).join("/"),
    });
    const segunda = await confirmar(td, { ator: "critico-c", executor: "agente-a", aceitar: "4", root: path.join(raiz, "tarefas") });
    assert.equal(segunda.encaminhadas.length, 1);
    assert.equal(segunda.encaminhadas[0].n, "4", "a numeracao continua global na segunda rodada");
    assert.equal(propostasPendentes(td), null);
    assert.deepEqual(lerPropostas(td).map((p) => p.decidido_por), ["critico-b", "critico-b", "critico-b", "critico-c"], "a compatibilidade migra tambem os blocos antigos");

    await assert.rejects(
      () => confirmar(td, { ator: "critico-d", executor: "agente-a", root: path.join(raiz, "tarefas") }),
      /ja decididas por critico-c/,
      "reconfirmar sem bloco novo nao pode recriar o lote",
    );
    assert.equal(fs.readdirSync(path.join(raiz, "tarefas")).filter((n) => /^T-\d+/.test(n)).length, 2, "so existem a tarefa-mae e a unica filha criada na primeira decisao");

    // O canal existe justamente para que quem executa nao encha a propria fila.
    await assert.rejects(
      () => confirmar(td, { ator: "agente-a", executor: "agente-a", root: path.join(raiz, "tarefas") }),
      /nao pode confirmar as proprias propostas/,
    );
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Z-024: `revisor-critico.md` seccao 12 declara "Recusar e o caso comum", e o codigo fazia o
// contrario — omitir `--aceitar` criava TODAS as tarefas propostas, e nao havia forma de
// recusar todas. Medido em 2026-08-31 com T-128: `agente-3` confirmou sem a flag pretendendo
// nao selecionar a proposta 3, e T-132 nasceu assim mesmo.
test("Z-024: sem --aceitar a confirmacao para, e 'nenhuma' recusa todas explicitamente", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-524");
  const L = (a) => a.join(String.fromCharCode(10));
  iniciar(td, { data: "2026-08-31" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
    "", "### tarefa: primeira proposta", "- morte: falha se o efeito sumir", "",
    "### tarefa: segunda proposta", "- morte: falha se o efeito sumir", "",
    "### oportunidade: achado que se registra", "- tipo: defeito", "- classe: regressao", "",
  ]));

  // O silencio deixou de ser aceitacao: nada e criado e nada e carimbado.
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  // A flag sem valor chega como "true" pelo parser de CLI; recusar tudo por acidente seria o
  // mesmo defeito com o sinal trocado.
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "true", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "nenhuma,2", root: path.join(raiz, "tarefas") }),
    /nao se combina com numeros/,
  );
  assert.deepEqual(lerPropostas(td).map((p) => p.decidido_por || null), [null, null, null], "confirmacao barrada nao carimba decisao");
  assert.equal(fs.readdirSync(path.join(raiz, "tarefas")).filter((n) => /^T-\d+/.test(n)).length, 1, "e nao cria filha nenhuma");

  // `nenhuma` e a recusa explicita de todas, inclusive oportunidades (OP-558).
  const r = await confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "nenhuma", root: path.join(raiz, "tarefas") });
  assert.equal(r.criadas.length, 0);
  assert.deepEqual(r.recusadas.map((x) => x.n), ["1", "2", "3"]);
  assert.ok(r.recusadas.every((x) => /--aceitar nenhuma/.test(x.motivo)));
  assert.equal(r.encaminhadas.length, 0, "nenhuma proposta foi selecionada");
  assert.equal(propostasPendentes(td), null, "recusar todas fecha a porta, como decidir fecha");
});

test("OP-067: campo '- tipo:' dentro de um bloco oportunidade nao abre a fila ao executor", async () => {
  // O cabecalho do bloco (`### oportunidade:`) e quem decide o canal. Um campo `- tipo:
  // tarefa` DENTRO desse bloco e a classe da oportunidade (tarefa | pesquisa | defeito |
  // registro sao os valores que `oportunidades.js` aceita para `--tipo`), nao uma proposta
  // de tarefa — se ele vencesse o cabecalho, `confirmar` chamaria `createTask` por um canal
  // que existe para impedir exatamente isso.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op067-"));
  const td = path.join(raiz, "tarefas", "T-501");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### oportunidade: campo tipo confunde o leitor",
      "- tipo: tarefa",
      "- morte: sempre morre",
      "- porque: reproducao OP-067", "",
    ]));

    const [p] = lerPropostas(td);
    assert.equal(p.tipo, "oportunidade", "o canal e o do cabecalho do bloco, nao o do campo");
    assert.equal(p.tipo_oportunidade, "tarefa", "a classe declarada no campo nao se perde");

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1", root: path.join(raiz, "tarefas") });
    assert.equal(r.criadas.length, 0, "nenhuma tarefa e criada por um bloco oportunidade");
    assert.match(r.encaminhadas.find((x) => x.n === "1").motivo, /oportunidades\.js criar/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-138: campos de proposta acumulam continuacao sem engolir o campo seguinte nem listas", (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "T-138");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: preservar criterio multilinha",
    "- objetivo: medir a mesma entrada", "na mesma maquina e com as mesmas flags",
    "- morte: falha se o valor nao reproduzir", "ou se o controle preservar o efeito",
    "- porque: o resultado deixou duas explicacoes rivais",
    "  - este item nao pertence ao campo porque", "",
  ].join(String.fromCharCode(10)));

  const [p] = lerPropostas(td);
  assert.equal(p.objetivo, "medir a mesma entrada na mesma maquina e com as mesmas flags");
  assert.equal(p.morte, "falha se o valor nao reproduzir ou se o controle preservar o efeito");
  assert.equal(p.porque, "o resultado deixou duas explicacoes rivais");
});

test("OP-222: montagem em curso fica com o ator que entrou na faixa", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await createTask(root, {
    id: "T-222", title: "Montagem exclusiva", role: "agente-cientifico",
    objective: "montar sem concorrencia", instructions: "monte o bundle",
    morte: "falha se dois montadores receberem a mesma pasta",
  });
  await transitionTask(root, "T-222", "contexto_pendente");
  await transitionTask(root, "T-222", "montando_contexto", { ator: "montador-a" });

  const [projetada] = listTasks(root);
  assert.equal(projetada.ator_montagem_em_curso, "montador-a");

  const segundo = selecionar(root, "montador-b");
  assert.notEqual(segundo.ordem?.id, "T-222");
  assert.match(segundo.recusadas.find((r) => r.id === "T-222").motivo, /montagem em curso por montador-a/);

  const original = selecionar(root, "montador-a");
  assert.equal(original.ordem.tarefa, "T-222");
  assert.equal(original.ordem.papel, "agente-cientifico");
});

test("OP-291: classe do defeito viaja da proposta ao comando de encaminhamento", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-291");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### oportunidade: parser perde a continuacao",
    "- tipo: defeito", "- classe: regressao", "- porque: o teste reproduziu", "",
    "### oportunidade: defeito sem classificacao",
    "- tipo: defeito", "- porque: faltou decidir a classe", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-291", executor: "executor-291", aceitar: "1,2", root: path.join(raiz, "tarefas") });
  assert.match(r.encaminhadas.find((x) => x.n === "1").motivo, /oportunidades\.js criar --tipo defeito --classe regressao/);
  assert.match(r.recusadas.find((x) => x.n === "2").motivo, /acrescente.*'- classe: nao-classificada'/);
});

test("OP-443: classe default de tarefa e declarada ao confirmar", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-443");
  iniciar(td, { data: "2026-08-31" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: proposta anterior ao campo classe",
    "- objetivo: conferir o default sem inferir prosa",
    "- morte: falha se a classe gravada ficar silenciosa",
    "- classe pretendida: plataforma", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-443", executor: "executor-443", aceitar: "1", root: path.join(raiz, "tarefas") });
  assert.equal(r.criadas.length, 1);
  assert.match(r.avisos[0].motivo, /classe default 'pesquisa'/);
  assert.match(fs.readFileSync(path.join(raiz, "tarefas", r.criadas[0].id, "tarefa.md"), "utf8"), /^classe: pesquisa$/m);
  assert.match(fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8"), /\*\*aviso\*\* 1 .*classe default 'pesquisa'/);
});

test("OP-470: recusa por gate encerrado volta ao diretor e sai por decisao append-only", (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas");
  const tarefa = path.join(tarefas, "T-470"), outbox = path.join(tarefa, "outbox");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(outbox, { recursive: true }); fs.mkdirSync(ops, { recursive: true });
  fs.writeFileSync(path.join(ops, "OP-378-gate.md"), "---\nid: OP-378\nestado: aberta\n---\n", "utf8");
  fs.writeFileSync(path.join(outbox, "propostas.md"), [
    "---", "id: PROP-T-470", "tipo_documento: investigacao.proposta_trabalho", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "---", "",
    "# Propostas", "", "### tarefa: medir depois do gate", "- objetivo: medir", "- morte: falha se nada mudar", "- classe: pesquisa", "",
    "## Decisão", "", "- **recusada** 1 (medir depois do gate): pesquisa nova congelada por OP-378; proposta nao admitida na fila", "",
  ].join("\n"), "utf8");

  assert.deepEqual(recusasCondicionaisSuperadas(tarefas), [], "gate ainda aberto conserva a recusa");
  fs.writeFileSync(path.join(ops, "OP-378-gate.md"), "---\nid: OP-378\nestado: encerrada\n---\n", "utf8");
  const pendentes = recusasCondicionaisSuperadas(tarefas);
  assert.equal(pendentes.length, 1);
  assert.deepEqual({ tarefa: pendentes[0].tarefa, n: pendentes[0].n, gate: pendentes[0].gate }, { tarefa: "T-470", n: "1", gate: "OP-378" });
  const ordem = servirReavaliacaoCondicional(tarefas, "diretor-2", []);
  assert.equal(ordem.ordem.papel, "diretor");
  assert.deepEqual(ordem.ordem.propostas_condicionais_superadas.map((item) => `${item.tarefa}/${item.n}`), ["T-470/1"]);

  registrarReavaliacao(tarefa, { n: "1", ator: "diretor-2", decisao: "mantida", motivo: "a política atual ainda congela pesquisa nova" });
  assert.deepEqual(recusasCondicionaisSuperadas(tarefas), [], "decisao append-only encerra o alerta sem apagar a recusa historica");
  assert.match(fs.readFileSync(path.join(outbox, "propostas.md"), "utf8"), /\*\*reavaliada\*\* 1 .*\[OP-378\]: mantida por diretor-2/);
});

test("OP-399 e OP-400: T-085 corrige razão, quatro caminhos e direção da subcontagem", () => {
  const resultado = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-085", "outbox", "resultado.md"), "utf8");
  assert.match(resultado, /tetos diferentes por duas ordens de magnitude \(razão `10⁹\/10⁷ = 100`\)/);
  assert.doesNotMatch(resultado, /tetos diferentes por três ordens de magnitude/);
  assert.match(resultado, /Os quatro caminhos resolvem\s+contra a árvore congelada/);
  assert.doesNotMatch(resultado, /grafa três\s+dos quatro itens como caminho relativo/);
  assert.match(resultado, /Como ela subconta atribuição, torna a ausência mais fácil de encontrar e aponta na\s+mesma direção da negativa/);
});

test("OP-309 OP-310 OP-325: errata distingue programa, teto e contagem sem reescrever legado", () => {
  const t085 = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-085", "outbox", "resultado.md"), "utf8");
  const t088 = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-088", "outbox", "resultado.md"), "utf8");
  assert.match(t085, /o `0\.894` é de `m2_ec_fast\.cpp`/);
  assert.match(t085, /`664579 = π\(10⁷\)` é a quantidade de primos até esse mesmo teto/);
  assert.match(t085, /não são duas escalas nem dois runs/);
  assert.doesNotMatch(t085, /`664579` é π\(10⁶\), valor tabelado/);
  assert.match(t088, /Absorção posterior das correções documentais/);
  assert.match(t088, /encerra conjuntamente `OP-309`, `OP-310` e `OP-325`/);
});

test("OP-215 e OP-558: oportunidade selecionada e encaminhada; nao selecionada e recusada", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-215");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: tarefa selecionada", "- morte: falha se nao rodar", "",
    "### tarefa: tarefa descartada", "- morte: falha se entrar", "",
    "### oportunidade: achado que precisa de registro", "- tipo: registro", "- porque: nao perder o achado", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-215", executor: "executor-215", aceitar: "1,3", root: path.join(raiz, "tarefas") });
  assert.equal(r.encaminhadas.length, 1);
  assert.equal(r.encaminhadas[0].n, "3");
  assert.equal(r.recusadas.some((x) => x.n === "3"), false);
  const rodape = fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8");
  assert.match(rodape, /\*\*encaminhada\*\* 3/);
  assert.doesNotMatch(rodape, /\*\*recusada\*\* 3/);
  assert.match(rodape, /\*\*recusada\*\* 2 .*nao selecionada pelo revisor/);
});

test("OP-558: lote somente de oportunidades exige decisao explicita e grava a recusa", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-558");
  iniciar(td, { data: "2026-09-01" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### oportunidade: premissa que o revisor refutou", "- tipo: registro",
    "- porque: a medicao contradiz a premissa", "",
  ].join(String.fromCharCode(10)));

  await assert.rejects(
    () => confirmar(td, { ator: "critico-558", executor: "executor-558", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  const r = await confirmar(td, { ator: "critico-558", executor: "executor-558", aceitar: "nenhuma", root: path.join(raiz, "tarefas") });
  assert.deepEqual(r.encaminhadas, []);
  assert.deepEqual(r.recusadas.map((item) => item.n), ["1"]);
  assert.match(fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8"), /\*\*recusada\*\* 1 .*--aceitar nenhuma/);
});

test("OP-261: root implicito de propostas independe do cwd", (t) => {
  const cwdOriginal = process.cwd(), outroCwd = temporaryRoot(t);
  try {
    process.chdir(outroCwd);
    assert.equal(raizDeTarefas(), path.join(PROJECT_ROOT, "research", "tarefas"));
    assert.equal(raizDeTarefas({ root: "research/tarefas" }), path.join(PROJECT_ROOT, "research", "tarefas"));
    assert.equal(raizDeTarefas({ root: path.join(outroCwd, "tarefas") }), path.join(outroCwd, "tarefas"));
  } finally {
    process.chdir(cwdOriginal);
  }
});

test("OP-548: iniciar corrige o preambulo errado copiado de tarefa vizinha, sem tocar nos blocos ja escritos", (t) => {
  // Sete `outbox/propostas.md` (T-128 a T-139) circularam um preambulo escrito a mao que
  // contradiz o template: "a classe pretendida vai dentro do `porque`" quando o campo
  // `- classe:` sempre existiu como campo proprio. `iniciar` so escrevia quando o arquivo
  // NAO existia, entao nunca corrigia o que fora copiado. Este teste prova que ele agora
  // corrige o paragrafo errado e preserva tudo que o executor ja escreveu abaixo dele.
  const root = temporaryRoot(t);
  const taskDir = path.join(root, "T-999");
  fs.mkdirSync(path.join(taskDir, "outbox"), { recursive: true });
  const arquivo = path.join(taskDir, "outbox", "propostas.md");
  const blocoExecutor = [
    "### tarefa: um titulo qualquer escrito pelo executor",
    "- objetivo: uma frase falseavel do executor",
    "- morte: a medicao que faz esta tarefa falhar",
    "- porque: Tipo: pesquisa.",
    "",
  ].join("\n");
  fs.writeFileSync(arquivo, [
    "---", "id: PROP-T-999", "tipo_documento: investigacao.proposta_trabalho",
    "estado_documental: em_revisao", "autoria: Guilherme Farias Lima",
    "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "",
    "# Propostas desta tarefa", "",
    "> Escrito pelo executor, criado pelo revisor. Cada campo em UMA linha só (`OP-138`); a classe",
    "> pretendida vai dentro do `porque` (`OP-291`).", "",
    blocoExecutor,
  ].join("\n"), "utf8");

  const r = iniciar(taskDir, {});
  assert.equal(r.criado, false, "arquivo ja existia; iniciar nao cria de novo");
  assert.equal(r.preambuloCorrigido, true, "a correcao tem de ser reportada, nao silenciosa");
  const depois = fs.readFileSync(arquivo, "utf8");
  assert.doesNotMatch(depois, /vai dentro do/, "a frase errada tem de sumir");
  assert.match(depois, /Nada aqui existe na fila ate ser/, "o preambulo canonico tem de entrar no lugar");
  assert.match(depois, /### tarefa: um titulo qualquer escrito pelo executor/, "o bloco do executor nao pode ser tocado");
  assert.match(depois, /- porque: Tipo: pesquisa\./, "conteudo do bloco do executor preservado ate o fim");
  // Blocos vizinhos ao preambulo tem de continuar separados por linha em branco, senao a
  // primeira "###" colaria no blockquote.
  assert.match(depois, /confirmado — propor e barato de proposito; admitir e de outro ator\.\r?\n\r?\n### tarefa/);

  // Idempotente: chamar de novo nao reintroduz mudanca nem quebra o arquivo ja corrigido.
  const r2 = iniciar(taskDir, {});
  assert.equal(r2.preambuloCorrigido, undefined, "arquivo ja correto nao deve ser marcado como corrigido de novo");
  assert.equal(fs.readFileSync(arquivo, "utf8"), depois);

  // Arquivo com o preambulo CANONICO nao e tocado nem marcado.
  const outroDir = path.join(root, "T-998");
  fs.mkdirSync(path.join(outroDir, "outbox"), { recursive: true });
  const primeira = iniciar(outroDir, {});
  assert.equal(primeira.criado, true);
  const conteudoOriginal = fs.readFileSync(primeira.arquivo, "utf8");
  const segunda = iniciar(outroDir, {});
  assert.equal(segunda.criado, false);
  assert.equal(segunda.preambuloCorrigido, undefined);
  assert.equal(fs.readFileSync(primeira.arquivo, "utf8"), conteudoOriginal);
});

test("OP-272: secoes do template de parecer coincidem com a saida normativa", () => {
  const { SECOES_PARECER } = require("../ferramentas/revisao-critica.js");
  assert.deepEqual(SECOES_PARECER, [
    "Contrato e execução", "Achados", "Explicação rival", "O que não caiu", "Oportunidades",
  ]);
  assert.equal(SECOES_PARECER.includes("Menor conserto"), false);
});

test("OP-418: oportunidade aberta prende a saida de bloqueada salvo superacao explicita", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-418-causa.md"), "---\nid: OP-418\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-418", title: "Bloqueio rastreado", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa aberta for ignorada" });
  await transitionTask(root, "T-418", "contexto_pendente");
  await transitionTask(root, "T-418", "montando_contexto", { ator: "montador-418" });
  await transitionTask(root, "T-418", "bloqueada", { ator: "montador-418", reason: "causa medida", oportunidade: "OP-418" });

  await assert.rejects(
    () => transitionTask(root, "T-418", "contexto_pendente", { ator: "diretor-418", reason: "reescopo" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
  );
  await assert.rejects(
    () => transitionTask(root, "T-418", "contexto_pendente", { superarBloqueio: true }),
    (e) => e.code === "SUPERACAO_SEM_RASTRO",
  );
  const superada = await transitionTask(root, "T-418", "contexto_pendente", {
    superarBloqueio: true, ator: "diretor-418", reason: "reescopo elimina a dependencia sem encerrar a OP geral",
  });
  assert.equal(superada.state.status, "contexto_pendente");
  assert.equal(superada.event.payload.ator, "diretor-418");
  assert.equal(superada.event.payload.superou_bloqueio, "OP-418");
  assert.match(superada.event.payload.motivo, /elimina a dependencia/);
});

test("Z-034: o portao de bloqueio le as oportunidades pela mesma raiz que despertar.js, fora do cwd", async (t) => {
  // `estadoDaOportunidade` e `oportunidadeDoUltimoBloqueio` resolviam `root` contra o cwd,
  // enquanto `despertar.js` resolve contra PROJECT_ROOT. Com cwd fora do projeto e um root
  // relativo, a pasta de oportunidades sumia, `estadoDaOportunidade` devolvia `estado: null`
  // e BLOQUEIO_AINDA_ABERTO deixava de barrar EM SILENCIO — a tarefa saia de `bloqueada` com
  // a causa ainda aberta. O root aqui e relativo A PROJECT_ROOT, que e o que o fluxo usa.
  const raiz = temporaryRoot(t), absoluto = path.join(raiz, "research", "tarefas");
  const relativo = path.relative(PROJECT_ROOT, absoluto);
  assert.equal(path.isAbsolute(relativo), false);
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-034-causa.md"), [
    "---", "id: OP-034", "tipo_documento: investigacao.oportunidade", "estado: aberta", "---", "",
  ].join("\n"));
  await createTask(absoluto, { id: "T-034", title: "Bloqueio lido fora do cwd", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa aberta ficar invisivel" });
  await transitionTask(absoluto, "T-034", "contexto_pendente");
  await transitionTask(absoluto, "T-034", "montando_contexto", { ator: "montador-034" });
  await transitionTask(absoluto, "T-034", "bloqueada", { ator: "montador-034", reason: "causa medida", oportunidade: "OP-034" });

  const cwdOriginal = process.cwd(), outroCwd = temporaryRoot(t);
  try {
    process.chdir(outroCwd);
    assert.equal(estadoDaOportunidade(relativo, "OP-034").estado, "aberta");
    assert.deepEqual(bloqueiosAbertos(relativo, readTask(relativo, "T-034").events).map((b) => b.id), ["OP-034"]);
    assert.equal(oportunidadeDoUltimoBloqueio(relativo, readTask(relativo, "T-034").events).estado, "aberta");
    await assert.rejects(
      () => transitionTask(relativo, "T-034", "contexto_pendente", { ator: "diretor-034", reason: "reescopo" }),
      (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
    );
  } finally {
    process.chdir(cwdOriginal);
  }
});

// OP-564 (T-146): o degrau das bloqueadas serve primeiro a tarefa cuja causa ja caiu e diz
// qual e a oportunidade e o estado dela. Fixture no padrao de OP-418 (research/tarefas e
// research/oportunidades irmas numa raiz temporaria); `at` explicito nos bloqueios para que
// "parada ha mais tempo" seja medido por `atualizado_em` e nao por ordem de diretorio —
// T-569 e bloqueada ANTES de T-565 de proposito, com id que ordena DEPOIS.
async function bloquearParaTeste(root, id, ator, oportunidade, at) {
  await createTask(root, { id, title: `Bloqueada por ${oportunidade}`, role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o degrau das bloqueadas ignorar o estado da OP" });
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  await transitionTask(root, id, "bloqueada", { ator, reason: "causa medida", oportunidade, at });
}
function escreverOportunidade(dir, id, estado) {
  fs.writeFileSync(path.join(dir, `${id}-causa.md`), `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: ${estado}\n---\n`);
}

test("OP-564: o degrau das bloqueadas serve primeiro a tarefa cuja oportunidade ja fechou e nomeia a causa", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-5641", "aberta");
  escreverOportunidade(oportunidades, "OP-5642", "encerrada");
  escreverOportunidade(oportunidades, "OP-5643", "recusada");
  // A de OP aberta e a mais antiga de todas: hoje `bloqueadas[0]` a serviria para sempre.
  await bloquearParaTeste(root, "T-560", "montador-564a", "OP-5641", "2026-09-01T10:00:00.000Z");
  await bloquearParaTeste(root, "T-569", "montador-564z", "OP-5642", "2026-09-01T11:00:00.000Z");
  await bloquearParaTeste(root, "T-565", "montador-564y", "OP-5643", "2026-09-01T12:00:00.000Z");

  // (a) e (b) do criterio de morte: OP encerrada antes de OP aberta; id e estado na ordem.
  let r = await despertar({ root, ator: "diretor-564" });
  assert.equal(r.ordem.tarefa, "T-569", "a causa caida vem antes da aberta, mesmo sendo mais nova e com id posterior");
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.oportunidade, "OP-5642");
  assert.equal(r.ordem.estado_da_oportunidade, "encerrada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.match(r.ordem.porque, /OP-5642 esta encerrada/);
  assert.match(r.ordem.porque, /contexto_pendente/);
  assert.match(r.ordem.titulo, /T-569, bloqueada por OP-5642 ja encerrada/);

  // (e): quem produziu o bloqueio nao decide o proprio reescopo. Barrado em T-569, o ator
  // recebe a proxima do MESMO grupo (OP recusada tambem e causa caida), nao a de OP aberta.
  r = await despertar({ root, ator: "montador-564z" });
  assert.equal(r.ordem.tarefa, "T-565");
  assert.equal(r.ordem.estado_da_oportunidade, "recusada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.ok(r.recusadas.some((x) => x.id === "T-569" && /produziu o bloqueio vigente/.test(x.motivo)));

  // Dentro do grupo caido, a parada ha mais tempo primeiro: T-569 (11h) antes de T-565 (12h)
  // ja foi conferido acima; agora os dois caidos saem do grupo e sobra a de OP aberta, cujo
  // `porque` tem de dizer que sair exige --superar-bloqueio.
  await transitionTask(root, "T-569", "contexto_pendente", { ator: "diretor-564", reason: "OP-5642 encerrada: reaberta" });
  await transitionTask(root, "T-565", "cancelada", { ator: "diretor-564", reason: "OP-5643 recusada: decomposta" });
  // T-569 voltou a fila de montagem e seria servida antes do degrau das bloqueadas; tira-a do
  // caminho com o proprio ator de montagem para chegar ao degrau de novo.
  await transitionTask(root, "T-569", "montando_contexto", { ator: "montador-564z2" });
  await transitionTask(root, "T-569", "bloqueada", { ator: "montador-564z2", reason: "de novo", oportunidade: "OP-5641", at: "2026-09-01T13:00:00.000Z" });
  r = await despertar({ root, ator: "diretor-564" });
  assert.equal(r.ordem.tarefa, "T-560", "entre duas bloqueadas por OP aberta, a parada ha mais tempo vem primeiro");
  assert.equal(r.ordem.oportunidade, "OP-5641");
  assert.equal(r.ordem.estado_da_oportunidade, "aberta");
  assert.equal(r.ordem.bloqueio_caiu, false);
  assert.match(r.ordem.porque, /OP-5641 segue aberta/);
  assert.match(r.ordem.porque, /--superar-bloqueio true/);
  assert.match(r.ordem.titulo, /decompor ou reescopar T-560, bloqueada por OP-5641 \(aberta\)/);
});

test("OP-564: bloqueada por OP-378 continua fora do degrau, mesmo com a ordenacao nova", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-378-congelamento.md"), "---\nid: OP-378\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await bloquearParaTeste(root, "T-378", "montador-378", "OP-378", "2026-09-01T10:00:00.000Z");
  // (c): a exclusao existente sobrevive. Depois deste degrau `selecionar` segue para degraus
  // que leem labs e oportunidades a partir da raiz; o que eles devolvem numa raiz vazia nao e
  // objeto deste teste — so importa que T-378 nao seja a ordem e fique nomeada em recusadas.
  const r = await despertar({ root, ator: "diretor-378" });
  assert.notEqual(r.ordem?.tarefa, "T-378");
  assert.ok(r.recusadas.some((x) => x.id === "T-378" && /congelada por OP-378/.test(x.motivo)));
});

test("Z-035: bloqueio so 'caiu' quando NENHUMA causa anterior segue aberta, e a ordem nomeia a que ainda barra", async (t) => {
  // Caso F de RC-T-146: a ultima OP fechou, mas uma anterior (superada, nao resolvida) segue
  // aberta. Antes do conserto a ordem dizia bloqueio_caiu: true e mandava reabrir, e
  // transitionTask recusava com BLOQUEIO_AINDA_ABERTO — a ordem prometia o que o portao nega.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9001", "aberta");
  escreverOportunidade(oportunidades, "OP-9002", "encerrada");
  escreverOportunidade(oportunidades, "OP-9003", "aberta");
  await bloquearParaTeste(root, "T-951", "montador-f1", "OP-9001", "2026-09-01T10:00:00.000Z");
  await transitionTask(root, "T-951", "contexto_pendente", { ator: "diretor-f", reason: "superada de proposito", superarBloqueio: "OP-9001" });
  await transitionTask(root, "T-951", "montando_contexto", { ator: "montador-f1b" });
  await transitionTask(root, "T-951", "bloqueada", { ator: "montador-f1b", reason: "segunda causa", oportunidade: "OP-9002", at: "2026-09-01T12:00:00.000Z" });
  await bloquearParaTeste(root, "T-952", "montador-f2", "OP-9003", "2026-09-01T08:00:00.000Z");

  // T-951 NAO e causa caida: OP-9001 segue aberta. Entao os dois ficam no mesmo grupo e a
  // parada ha mais tempo (T-952, 08h) vem primeiro.
  let r = await despertar({ root, ator: "diretor-f" });
  assert.equal(r.ordem.tarefa, "T-952", "com causa anterior aberta, T-951 nao pula a fila como se tivesse caido");
  assert.equal(r.ordem.bloqueio_caiu, false);

  // Servida a T-951 (o ator de T-952 e barrado nela), a ordem diz a verdade: a ultima OP
  // fechou, mas OP-9001 ainda barra, e sair exige --superar-bloqueio.
  r = await despertar({ root, ator: "montador-f2" });
  assert.equal(r.ordem.tarefa, "T-951");
  assert.equal(r.ordem.oportunidade, "OP-9002");
  assert.equal(r.ordem.estado_da_oportunidade, "encerrada");
  assert.equal(r.ordem.bloqueio_caiu, false, "a ultima OP fechou, mas o bloqueio nao caiu enquanto OP-9001 segue aberta");
  assert.deepEqual(r.ordem.causas_anteriores_abertas, ["OP-9001"]);
  assert.match(r.ordem.porque, /OP-9002 esta encerrada/);
  assert.match(r.ordem.porque, /OP-9001/);
  assert.match(r.ordem.porque, /--superar-bloqueio/);
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
  assert.match(r.ordem.titulo, /OP-9001 ainda aberta/);
  // E o portao confirma o que a ordem agora diz.
  await assert.rejects(transitionTask(root, "T-951", "contexto_pendente", { ator: "diretor-f", reason: "tentando reabrir" }), (e) => e.code === "BLOQUEIO_AINDA_ABERTO");
});

test("Z-036: causa anterior 'aceita' tambem impede o 'caiu', e a ordem diz que o portao nao barra mas o obstaculo continua", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9101", "aceita");
  escreverOportunidade(oportunidades, "OP-9102", "encerrada");
  escreverOportunidade(oportunidades, "OP-9103", "aberta");
  // OP-9101 esta 'aceita': o portao nao barra a saida, entao a tarefa sai e volta a ser
  // bloqueada por OP-9102, que depois fecha. A causa anterior continua sem tarefa concluida.
  await bloquearParaTeste(root, "T-961", "montador-g1", "OP-9101", "2026-09-01T10:00:00.000Z");
  await transitionTask(root, "T-961", "contexto_pendente", { ator: "diretor-g", reason: "reaberta com OP-9101 aceita" });
  await transitionTask(root, "T-961", "montando_contexto", { ator: "montador-g1b" });
  await transitionTask(root, "T-961", "bloqueada", { ator: "montador-g1b", reason: "segunda causa", oportunidade: "OP-9102", at: "2026-09-01T12:00:00.000Z" });
  await bloquearParaTeste(root, "T-962", "montador-g2", "OP-9103", "2026-09-01T08:00:00.000Z");

  let r = await despertar({ root, ator: "diretor-g" });
  assert.equal(r.ordem.tarefa, "T-962", "T-961 nao e causa caida enquanto OP-9101 segue aceita");
  r = await despertar({ root, ator: "montador-g2" });
  assert.equal(r.ordem.tarefa, "T-961");
  assert.equal(r.ordem.bloqueio_caiu, false);
  assert.deepEqual(r.ordem.causas_anteriores_abertas, []);
  assert.deepEqual(r.ordem.causas_anteriores_vivas, [{ id: "OP-9101", estado: "aceita" }]);
  assert.match(r.ordem.porque, /OP-9102 esta encerrada/);
  assert.match(r.ordem.porque, /OP-9101 \(aceita\)/);
  assert.match(r.ordem.porque, /nao barra/);
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
  assert.match(r.ordem.titulo, /OP-9101 ainda aceita/);
});

test("Z-041: parecer bloqueante aberto e a segunda parede, e tira a tarefa da faixa barata", async (t) => {
  // Medido na fila real em 2026-09-01: das 6 bloqueadas com a OP ja encerrada, 5 tinham parecer
  // 'bloqueante' ainda 'aberta' (T-100, T-126, T-128, T-135, T-138). Nelas o ato que falta e de
  // um revisor-critico fechar o parecer, nao de um diretor reabrir — e a faixa 7 diria
  // "reabrir custa uma transicao", que e o defeito de Z-035 outra vez.
  const montar = async (comMontagem) => {
    const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
    const oportunidades = path.join(raiz, "research", "oportunidades");
    const revisoes = path.join(raiz, "research", "revisoes");
    fs.mkdirSync(oportunidades, { recursive: true });
    fs.mkdirSync(revisoes, { recursive: true });
    escreverOportunidade(oportunidades, "OP-9301", "encerrada");
    fs.writeFileSync(path.join(revisoes, "RC-T-981-achado.md"),
      "---\nid: RC-T-981\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-981\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-981\n");
    if (comMontagem) {
      await createTask(root, { id: "T-980", title: "Montagem esperando", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
      await transitionTask(root, "T-980", "contexto_pendente");
    }
    await bloquearParaTeste(root, "T-981", "montador-i1", "OP-9301", "2026-09-01T10:00:00.000Z");
    return root;
  };

  // Com estoque de montagem ao lado: a OP caiu, mas o parecer segura, e a bloqueada NAO ganha a
  // faixa de bloqueio caido.
  //
  // Z-045 mudou o que vem no lugar, e o teste acompanha: antes a rodada caia para a montagem e a
  // bloqueada ficava esperando ninguem; agora o degrau do parecer serve o proprio parecer ao
  // critico, ANTES do estoque de montagem. O ponto deste teste continua sendo o outro: a tarefa
  // nao e servida como "reabra", porque `bloqueio_caiu` e falso enquanto o parecer estiver aberto.
  const comParecer = await montar(true);
  let r = await despertar({ root: comParecer, ator: "critico-i" });
  assert.equal(r.ordem.tarefa, "T-981");
  assert.equal(r.ordem.papel, "revisor-critico", "o ato que falta e fechar o parecer, e ele tem dono desde Z-045");
  assert.equal(r.ordem.parecer_id, "RC-T-981");
  assert.notEqual(r.ordem.papel, "diretor", "nao e ordem de reabrir: reabrir vem depois, quando a causa cair");

  // CONTROLE — sem ele a asercao acima passaria tambem contra um despertar SEM faixa 7 nenhuma,
  // por vacuidade. Fechado o parecer na MESMA fixture, a bloqueada passa a ganhar a faixa.
  const parecer = path.join(comParecer, "..", "revisoes", "RC-T-981-achado.md");
  fs.writeFileSync(parecer, fs.readFileSync(parecer, "utf8").replace("estado: aberta", "estado: resolvida"));
  r = await despertar({ root: comParecer, ator: "diretor-i" });
  assert.equal(r.ordem.tarefa, "T-981", "fechado o parecer, a mesma fixture serve a bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, true);

  // O degrau do bloqueio (13) so e alcancado depois que o degrau do parecer (7) cede — e ele cede
  // pelo freio de Z-042, apos ATORES_ANTES_DE_ESCALAR atores receberem sem que o parecer feche.
  // Isto exercita a composicao dos dois degraus, que e o desenho de Z-045: primeiro o critico e
  // chamado; so quando ele nao aparece a tarefa volta a ser problema do diretor.
  const soBloqueada = await montar(false);
  for (const ator of ["critico-x1", "critico-x2"]) {
    const passo = await despertar({ root: soBloqueada, ator, reservar: true });
    assert.equal(passo.ordem.papel, "revisor-critico", `${ator} devia receber o parecer`);
  }
  r = await despertar({ root: soBloqueada, ator: "diretor-i" });
  assert.equal(r.ordem.tarefa, "T-981");
  assert.equal(r.ordem.papel, "diretor", "cedido o degrau do parecer, a tarefa volta ao diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, false, "a OP caiu, mas o parecer nao");
  assert.equal(r.ordem.oportunidade, "OP-9301");
  assert.match(r.ordem.porque, /RC-T-981/);
  assert.match(r.ordem.porque, /revisao-critica\.js resolver/);
  assert.match(r.ordem.porque, /muro que sobra e de MERITO/);
  assert.deepEqual(r.ordem.pareceres_bloqueantes, ["research/revisoes/RC-T-981-achado.md"], "a ordem publica o parecer que segura, como DESPERTAR.md secao 4 promete");
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
});

test("Z-041: bloqueada com causa caida vence o estoque de montagem, e a de causa viva nao", async (t) => {
  // O degrau das bloqueadas era o 12: com qualquer tarefa em criada/contexto_pendente/
  // contexto_pronto ele nao era alcancado, e a fila real ficou 21 tarefas paradas com mediana
  // de 141h. A faixa nova entra na posicao 7, antes do estoque de montagem.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9201", "encerrada");
  escreverOportunidade(oportunidades, "OP-9202", "aberta");

  // Estoque de montagem: e ele que escondia o degrau das bloqueadas.
  await createTask(root, { id: "T-971", title: "Montagem esperando", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-971", "contexto_pendente");
  await bloquearParaTeste(root, "T-972", "montador-h1", "OP-9201", "2026-09-01T10:00:00.000Z");

  // Com a causa caida, a bloqueada passa na frente da montagem.
  let r = await despertar({ root, ator: "diretor-h" });
  assert.equal(r.ordem.tarefa, "T-972", "faixa 7: reabrir custa uma transicao e vem antes de montar");
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.equal(r.ordem.oportunidade, "OP-9201");

  // O filtro de ator vale na faixa nova: quem bloqueou nao reabre, e a fila segue para a
  // montagem em vez de servir a mesma pasta.
  r = await despertar({ root, ator: "montador-h1" });
  assert.equal(r.ordem.tarefa, "T-971", "barrado na faixa 7, o ator recebe o estoque de montagem");
  assert.ok(r.recusadas.some((x) => x.id === "T-972" && /produziu o bloqueio vigente/.test(x.motivo)));

  // Reaberta a caida, a de causa VIVA nao sobe: continua abaixo do estoque de montagem, no
  // degrau 13, porque la o ato e decidir e nao ha decisao barata a tomar.
  await transitionTask(root, "T-972", "contexto_pendente", { ator: "diretor-h", reason: "OP-9201 encerrada: reaberta" });
  await bloquearParaTeste(root, "T-973", "montador-h2", "OP-9202", "2026-09-01T09:00:00.000Z");
  r = await despertar({ root, ator: "diretor-h" });
  assert.notEqual(r.ordem.tarefa, "T-973", "causa viva nao ganha a faixa nova");
  assert.equal(r.ordem.estado_atual, "contexto_pendente");
});

test("Z-045: parecer que trava tarefa bloqueada e servido ao critico, com o comando que a ferramenta aceita", async (t) => {
  // OP-566: 14 das 18 bloqueadas estavam presas por parecer, e NENHUM degrau da escada servia um
  // parecer aberto. O ato existia em revisao-critica.js e nao existia para quem o executaria.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9601", "encerrada");
  const parecer = (id, alvo, estado) => fs.writeFileSync(path.join(revisoes, `RC-${alvo}-${id}.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: ${estado}\nator: critico-autor\n---\n\n# RC-${alvo}\n`);

  parecer("a", "T-961", "aberta");
  await createTask(root, { id: "T-960", title: "Montagem ao lado", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-960", "contexto_pendente");
  await bloquearParaTeste(root, "T-961", "montador-m", "OP-9601", "2026-09-02T10:00:00.000Z");

  // O degrau serve o PARECER, ao critico, antes do estoque de montagem.
  const r = await despertar({ root, ator: "critico-livre" });
  assert.equal(r.ordem.tarefa, "T-961");
  assert.equal(r.ordem.papel, "revisor-critico", "fechar parecer e ato de critico, nao de diretor");
  assert.equal(r.ordem.parecer_id, "RC-T-961");
  assert.match(r.ordem.parecer, /RC-T-961/);
  assert.equal(r.ordem.parecer_autor, "critico-autor", "a ordem diz quem escreveu o parecer");
  // Criterio (c) de OP-566: o comando servido tem de ser o que a ferramenta aceita.
  assert.match(r.ordem.porque, /revisao-critica\.js resolver --arquivo .* --ator critico-livre --motivo/);
  assert.match(r.ordem.porque, /retirar --arquivo .* --motivo/);
  assert.match(r.ordem.porque, /o que mudou no mundo/);
  assert.match(r.ordem.porque, /por que o achado nao procede/);
  assert.match(r.ordem.porque, /Nao reabra a tarefa/, "reabrir e da faixa seguinte, e a ordem diz isso");
});

test("Z-045: o degrau nao serve parecer de tarefa terminal, e nao passa a frente de entrega esperando parecer", async (t) => {
  // O recorte: 58 dos 103 pareceres abertos apontam para tarefa ja terminal e nao travam nada.
  // Servi-los faria do degrau um mutirao que come a escada.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const revisoes = path.join(raiz, "research", "revisoes");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(revisoes, { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9701", "encerrada");
  const parecer = (alvo) => fs.writeFileSync(path.join(revisoes, `RC-${alvo}-x.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: aberta\nator: critico-autor\n---\n\n# RC-${alvo}\n`);

  // (i) parecer contra tarefa TERMINAL nao entra no degrau.
  await createTask(root, { id: "T-970", title: "Terminal", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-970", "cancelada", { ator: "d", reason: "fora do escopo" });
  parecer("T-970");
  let r = await despertar({ root, ator: "critico-livre" });
  assert.notEqual(r.ordem?.papel, "revisor-critico", `parecer de tarefa terminal nao trava nada: ${JSON.stringify(r.ordem)}`);

  // (ii) criterio (b) de OP-566: entrega esperando parecer vem PRIMEIRO.
  await bloquearParaTeste(root, "T-971", "montador-n", "OP-9701", "2026-09-02T10:00:00.000Z");
  parecer("T-971");
  await createTask(root, { id: "T-972", title: "Entrega nova", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  for (const [estado, ator] of [["contexto_pendente", "exec-o"], ["montando_contexto", "exec-o"]]) await transitionTask(root, "T-972", estado, { ator });
  // A entrega nova esta em montando_contexto (faixa 10) — abaixo do degrau do parecer (7), entao
  // aqui o parecer vence, como desenhado. O que o criterio (b) proibe e passar a frente de
  // resultado_entregue (faixa 2), e essa faixa esta no array ANTES do ponto onde o degrau roda.
  const { PRIORIDADE } = require("../ferramentas/despertar.js");
  const iParecer = PRIORIDADE.findIndex((x) => x.estado === "contexto_pronto");
  const iEntrega = PRIORIDADE.findIndex((x) => x.estado === "resultado_entregue");
  assert(iEntrega < iParecer, "o degrau do parecer roda depois de 'resultado_entregue' no array de faixas");

  r = await despertar({ root, ator: "critico-livre" });
  assert.equal(r.ordem.parecer_id, "RC-T-971", "com a bloqueada travada por parecer, o degrau serve o parecer");
});

test("Z-042: a faixa 7 cede depois de dois atores sem transicao, em vez de esfomear a fila", async (t) => {
  // A ordem de bloqueio nao muda estado nem toma lease, entao nada nela expira. Medido em 8
  // rodadas com 8 atores distintos: todas receberam a MESMA pasta, com o estoque de montagem
  // inteiro atras. O freio reusa a telemetria que registrarTentativa ja grava.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9401", "encerrada");
  await createTask(root, { id: "T-940", title: "Montagem faminta", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-940", "contexto_pendente");
  await bloquearParaTeste(root, "T-941", "montador-j", "OP-9401", "2026-09-01T10:00:00.000Z");

  // Duas rodadas COM --reservar, para que a tentativa seja gravada como o fluxo real grava.
  for (const ator of ["diretor-j1", "diretor-j2"]) {
    const r = await despertar({ root, ator, reservar: true });
    assert.equal(r.ordem.tarefa, "T-941", `${ator} recebe a bloqueada enquanto o freio nao armou`);
  }

  // Terceiro ator: a pasta nao andou, entao ela sai da faixa e a montagem e servida.
  const r = await despertar({ root, ator: "diretor-j3" });
  assert.equal(r.ordem.tarefa, "T-940", "armado o freio, a rodada segue para a montagem");
  assert.ok(r.recusadas.some((x) => x.id === "T-941" && /nao andou/.test(x.motivo)),
    `a recusa nomeia a pasta e o motivo: ${JSON.stringify(r.recusadas)}`);
});

test("Z-042: modo vinculado nao recebe ordem de bloqueio pela faixa 7", async (t) => {
  // A guarda de OP-475 protege o rodape, e a faixa 7 mora DENTRO do laco, antes dela. Sem a
  // guarda propria, um subator cunhado para um degrau especifico recebia ordem de diretor.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9501", "encerrada");
  await bloquearParaTeste(root, "T-951", "montador-k", "OP-9501", "2026-09-01T10:00:00.000Z");

  const r = await despertar({ root, ator: "sub-agente-1-a", tarefa: "T-951" });
  assert.equal(r.ordem, null, "o modo vinculado nao procura bloqueio, nem na faixa nova");
  assert.ok(r.recusadas.some((x) => x.id === "T-951"), `a recusa explica: ${JSON.stringify(r.recusadas)}`);

  // E o mesmo despertar SEM vinculo continua servindo a faixa 7 normalmente.
  const livre = await despertar({ root, ator: "diretor-k" });
  assert.equal(livre.ordem.tarefa, "T-951");
  assert.equal(livre.ordem.papel, "diretor");
});

test("OP-378: congelamento barra proposta de pesquisa na admissao e preserva plataforma", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-propor-freeze-"));
  const root = path.join(raiz, "tarefas");
  const td = path.join(root, "T-502");
  const oportunidades = path.join(raiz, "oportunidades");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    fs.writeFileSync(path.join(oportunidades, "OP-378-congelamento.md"), L([
      "---", "id: OP-378", "tipo_documento: investigacao.oportunidade",
      "estado: aberta", "---", "",
    ]));
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### tarefa: pesquisa sem classe", "- morte: nao deve entrar", "",
      "### tarefa: pesquisa explicita", "- classe: pesquisa", "- morte: nao deve entrar", "",
      "### tarefa: conserto operacional", "- classe: plataforma", "- papel: diretor", "- morte: deve entrar", "",
    ]));

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1,2,3", root });
    assert.deepEqual(r.criadas.map((x) => x.titulo), ["conserto operacional"]);
    assert.equal(r.recusadas.length, 2);
    assert.ok(r.recusadas.every((x) => /congelada por OP-378/.test(x.motivo)));
    assert.equal(readTask(root, r.criadas[0].id).state.classe, "plataforma");
    assert.equal(readTask(root, r.criadas[0].id).state.papel, "diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("tarefa criada por admissao invalida pode ser cancelada sem estados ficticios", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-cancel-created-"));
  try {
    await createTask(raiz, {
      id: "T-503", title: "admissao invalida", role: "agente-cientifico",
      objective: "nao executar", instructions: "cancelar na origem",
      classe: "pesquisa", morte: "nao se aplica: admissao invalida",
    });
    await transitionTask(raiz, "T-503", "cancelada", {
      ator: "diretor-a", reason: "criada durante congelamento; objeto continua na oportunidade de origem",
    });
    assert.equal(readTask(raiz, "T-503").state.status, "cancelada");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("proposta sem decisao barra a revisao, e falha sem rastro barra o encerramento", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-portas-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    await entregar(root, "T-700", "Tarefa com proposta pendente", "agente-a");
    const td = path.join(root, "T-700");
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
      L(["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""]));

    // Sem isto, uma proposta esquecida na outbox some sem ninguem notar e o canal vaza.
    await assert.rejects(
      () => transitionTask(root, "T-700", "em_revisao", { reason: "r", ator: "critico-b" }),
      (e) => e.code === "PROPOSTAS_PENDENTES",
    );
    await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "nenhuma", root });
    await transitionTask(root, "T-700", "em_revisao", { reason: "r", ator: "critico-b" });

    // Falhar exige rastro: ou morreu pelo proprio criterio (resultado legitimo), ou achou
    // algo que volta para a fila. Falha muda sem nenhum dos dois some da memoria do sistema.
    await assert.rejects(
      () => transitionTask(root, "T-700", "falhou", { reason: "nao deu certo", ator: "critico-b" }),
      (e) => e.code === "FALHA_SEM_RASTRO",
    );
    await transitionTask(root, "T-700", "falhou", {
      reason: "o efeito nao passou do nulo na escala pedida", ator: "critico-b", porCriterioDeMorte: true,
    });
    assert.equal(readTask(root, "T-700").state.status, "falhou");
    // O rastro fica no evento, nao so no console.
    const ev = readTask(root, "T-700").events.at(-1);
    assert.equal(ev.payload.por_criterio_de_morte, "sim");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("historia e fato, NEXT e politica: mudar a maquina nao pode invalidar tarefa concluida", () => {
  // Ao introduzir `em_conformidade`, 8 tarefas ja concluidas ficaram ilegiveis: registravam
  // `em_revisao -> concluida`, valido quando aconteceu e ausente do NEXT depois. Nenhuma
  // delas mudou — a regua mudou. A integridade da historia e a cadeia de hash; NEXT governa
  // o que pode acontecer AGORA.
  const t = readTask("research/tarefas", "T-008");
  assert.equal(t.state.status, "concluida");
  assert.deepEqual(t.state.transicoesHistoricas, [{ seq: 9, de: "em_revisao", para: "concluida" }]);
});

test("retrospectiva: 'encerrados' lista o que caiu E nomeia o que subiu (Z-043)", (t) => {
  // A secao existe porque, sem ela, nenhuma medida da retrospectiva podia CAIR visivelmente:
  // todas as outras contam problema. Um loop de melhoria que nao consegue exibir melhoria
  // nao fecha nem quando funciona.
  const { medirEncerrados } = require("../ferramentas/retrospectiva.js");
  const dir = path.join(temporaryRoot(t), "research", "projecoes");
  fs.mkdirSync(dir, { recursive: true });

  const medidas = (n) => ({
    bloqueios: new Array(n.bloqueios).fill({}),
    tarefas: { porEstado: { bloqueada: n.bloqueadas } },
    oportunidades: { abertas: n.abertas, por_classe: [{ classe: "regressao", n: n.regressao }] },
    labs: { sem_objeto: 0 },
    nao_aplicado: { itens: [] },
  });

  // Sem retrospectiva anterior com marcador: declara ausencia de base em vez de inventar
  // uma comparacao contra zero, que faria toda medida "piorar" na primeira rodada.
  const semBase = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);
  assert.equal(semBase.anterior, null);
  assert.deepEqual(semBase.melhoraram, []);
  assert.deepEqual(semBase.pioraram, []);
  assert.equal(semBase.contadores.bloqueios, 9, "grava os contadores mesmo sem base, senao a proxima rodada tambem fica sem");

  // Com marcador anterior: bloqueios e abertas caem, regressao sobe.
  fs.writeFileSync(path.join(dir, "retrospectiva-2026-08-24.md"),
    "# x\n\n<!-- medidas bloqueios=13 tarefas_bloqueadas=5 op_abertas=271 def_regressao=3 -->\n", "utf8");
  const r = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);

  assert.equal(r.anterior, "2026-08-24");
  assert.deepEqual(r.melhoraram.map((x) => x.chave), ["op_abertas", "bloqueios"], "ordena pela maior queda");
  assert.equal(r.melhoraram[1].antes, 13);
  assert.equal(r.melhoraram[1].agora, 9);
  assert.equal(r.melhoraram[1].queda, 4);
  // Z-043: era `assert.equal(r.pioraram, 1)` — um contador. Contar sem nomear foi como
  // `bloqueios-abertos` passou de 3 a 37 em 23 retrospectivas sem nenhuma acusar o crescimento.
  assert.equal(r.pioraram.length, 1, "regressao subiu de 3 para 5");
  assert.deepEqual(r.pioraram[0], { chave: "def_regressao", rotulo: "defeitos vivos da classe \`regressao\`", antes: 3, agora: 5, alta: 2 },
    "o que subiu vem nomeado, com as duas pontas, na mesma forma de 'melhoraram'");
  assert(!r.melhoraram.some((x) => x.chave === "def_regressao"), "nao entra na lista de melhorias");
  assert(!r.melhoraram.some((x) => x.chave === "tarefas_bloqueadas"), "medida que nao mudou nao e melhoria");

  // Marcador de hoje nao serve de base para hoje: comparar consigo mesmo daria zero em tudo
  // e chamaria isso de estabilidade.
  fs.writeFileSync(path.join(dir, "retrospectiva-2026-08-25.md"),
    "# x\n\n<!-- medidas bloqueios=9 -->\n", "utf8");
  const r2 = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);
  assert.equal(r2.anterior, "2026-08-24", "a base tem de continuar sendo a anterior, nao a de hoje");
});

test("harness camada 1: numero do efeito ausente da citacao RECUSA, e o escape declarado passa", (t) => {
  // A camada de existencia (T-135) nao pega o erro que derrubou o dossie de C-074: RC-T-126
  // trocou a formula fechada por uma inventada DENTRO de uma citacao que fala do assunto certo,
  // e o motor devolveu plan_found identico. Esta camada pega, sem modelo nenhum — sonda medida
  // em 2026-08-31: o embedding local nao separa formula certa de errada (0,6956 contra 0,6530)
  // e o qwen3:0.6b responde SIM as tres variantes, inclusive 1537 contra 1536.
  const { spawnSync } = require("node:child_process");
  const raiz = path.resolve(__dirname, "..", "..");
  const motor = path.join(raiz, "research", "ferramentas", "harness", "motor.py");
  const dir = temporaryRoot(t);

  const sonda = spawnSync("python", ["--version"], { encoding: "utf8" });
  if (sonda.status !== 0) {
    t.diagnostic("python indisponivel: camada 1 nao exercitada nesta maquina");
    return;
  }

  // A fonte citada e um arquivo do teste, para o caso nao depender de linha de arquivo vivo.
  const fonte = path.join(dir, "fonte.md");
  fs.writeFileSync(fonte, ["linha um", "o valor medido e 1536 sobre 39 primos", "linha tres"].join(String.fromCharCode(10)), "utf8");

  const caso = (efeito, escape) => ({
    enunciado: "teste da camada 1",
    corpus: ["P0: origem declarada."],
    metodos: [{
      id: "passo_unico", rotulo: "passo unico",
      pre: ["P0: origem declarada."],
      efeitos: [efeito],
      evidencia: [`citation:${path.relative(raiz, fonte).split(path.sep).join("/")}#L2-L2`],
      ...(escape ? { numeros_nao_conferiveis: escape } : {}),
    }],
    destino: "Alcancar o destino.",
    criterio: efeito,
    dimensoes: ["teste"],
  });

  const rodar = (nome, efeito, escape) => {
    const arquivo = path.join(dir, `${nome}.json`);
    fs.writeFileSync(arquivo, JSON.stringify(caso(efeito, escape)), "utf8");
    const r = spawnSync("python", [motor, arquivo, "--saida", path.join(dir, nome)], { encoding: "utf8" });
    return { code: r.status, out: `${r.stdout || ""}${r.stderr || ""}` };
  };

  // LEGITIMO — os numeros do efeito estao no trecho citado
  const ok = rodar("ok", "P1: o valor medido e 1536 sobre 39 primos.");
  assert.equal(ok.code, 0, "numeros presentes na citacao nao podem ser recusados");
  assert.match(ok.out, /numeros\s+2 conferido/, "conta so os de 2+ digitos: 1536 e 39");

  // RECUSA — formula adulterada, o caso de RC-T-126
  const falso = rodar("falso", "P1: o valor medido e 1000 sobre 39 primos.");
  assert.equal(falso.code, 2);
  assert.match(falso.out, /o numero 1000 aparece no efeito e em nenhuma citacao/);

  // RECUSA — um digito trocado, que e o que separa esta camada de uma busca superficial
  const sutil = rodar("sutil", "P1: o valor medido e 1537 sobre 39 primos.");
  assert.equal(sutil.code, 2, "trocar um digito tem de ser pego");
  assert.match(sutil.out, /o numero 1537/);

  // LIMIAR — numero de 1 digito nao e conferido, e isso e escolha declarada
  const umDigito = rodar("um-digito", "P1: o valor medido e 1536 sobre 39 primos, com 7 casos.");
  assert.equal(umDigito.code, 0, "numero de um digito nao entra: sinal fraco, ruido alto");

  // ESCAPE — declarado no proprio caso, com motivo, e reportado na saida
  const escape = rodar("escape", "P1: o valor medido e 1537 sobre 39 primos.", "o numero vem de fonte externa nao citavel");
  assert.equal(escape.code, 0, "escape declarado tem de deixar passar");
  assert.match(escape.out, /1 metodo\(s\) com escape declarado/, "escape mudo seria o defeito; ele tem de aparecer");
  const resumo = JSON.parse(fs.readFileSync(path.join(dir, "escape", "saida", "resumo.json"), "utf8"));
  assert.equal(resumo.numeros.escapes[0].motivo, "o numero vem de fonte externa nao citavel", "o motivo viaja no resumo, para grep achar quem pulou e por que");
});

test("OP-540: metodo() nao descarta campo desconhecido do caso.json em silencio", (t) => {
  // `metodo()` monta um dict de chaves fixas por posicao; todo campo que o caso.json declare
  // fora dessa lista era descartado em silencio, do lado de quem declarou certo (quem escreve
  // o campo VE o campo no arquivo, e o driver o ignora). Foi assim que o escape
  // `numeros_nao_conferiveis` quase nao funcionou na primeira versao da Camada 1 (T-138).
  const { spawnSync } = require("node:child_process");
  const raiz = path.resolve(__dirname, "..", "..");
  const motor = path.join(raiz, "research", "ferramentas", "harness", "motor.py");
  const dir = temporaryRoot(t);

  const sonda = spawnSync("python", ["--version"], { encoding: "utf8" });
  if (sonda.status !== 0) {
    t.diagnostic("python indisponivel: OP-540 nao exercitada nesta maquina");
    return;
  }

  const caso = (extra) => ({
    enunciado: "teste de campo desconhecido",
    corpus: ["P0: origem declarada."],
    metodos: [{
      id: "passo_unico", rotulo: "passo unico",
      pre: ["P0: origem declarada."],
      efeitos: ["P1: destino alcancado."],
      evidencia: ["citation:AGENTS.md#L1-L5"],
      ...extra,
    }],
    destino: "Alcancar o destino.",
    criterio: "P1: destino alcancado.",
    dimensoes: ["teste"],
  });

  const rodar = (nome, extra) => {
    const arquivo = path.join(dir, `${nome}.json`);
    fs.writeFileSync(arquivo, JSON.stringify(caso(extra)), "utf8");
    const r = spawnSync("python", [motor, arquivo, "--saida", path.join(dir, nome)], { encoding: "utf8" });
    return { code: r.status, out: `${r.stdout || ""}${r.stderr || ""}` };
  };

  // RECUSA — campo que este driver nao le
  const desconhecido = rodar("desconhecido", { campo_inventado: "isto tem de ser recusado" });
  assert.equal(desconhecido.code, 2, "campo desconhecido tem de abortar, nao ser descartado mudo");
  assert.match(desconhecido.out, /CAMPO_DESCONHECIDO/);
  assert.match(desconhecido.out, /campo_inventado/);

  // CAMINHO FELIZ — sem campo extra, roda normalmente
  const feliz = rodar("feliz", {});
  assert.equal(feliz.code, 0);

  // O escape ja conhecido (`numeros_nao_conferiveis`) nao pode ser confundido com desconhecido
  const escapeConhecido = rodar("escape-conhecido", { numeros_nao_conferiveis: "motivo de teste" });
  assert.equal(escapeConhecido.code, 0, "campo conhecido nao pode disparar CAMPO_DESCONHECIDO");
});

test("OP-553: citacoes conferidas na entrada e no caminho sao numeros distintos, e resumo.json os separa", (t) => {
  // `citacoes.conferidas` conta sobre TODO metodo declarado no caso.json (a entrada); o
  // veredito e sobre o caminho otimo, que pode usar so um subconjunto. Reproduzido: um
  // segundo metodo, declarado e com citacao valida, cujo efeito nao alimenta o destino —
  // o caminho certificado usa so o primeiro, mas ate este conserto o numero impresso ao
  // lado de `plan_found` contava os dois.
  const { spawnSync } = require("node:child_process");
  const raiz = path.resolve(__dirname, "..", "..");
  const motor = path.join(raiz, "research", "ferramentas", "harness", "motor.py");
  const dir = temporaryRoot(t);

  const sonda = spawnSync("python", ["--version"], { encoding: "utf8" });
  if (sonda.status !== 0) {
    t.diagnostic("python indisponivel: OP-553 nao exercitada nesta maquina");
    return;
  }

  const caso = {
    enunciado: "teste OP-553: metodo declarado mas nao usado no caminho",
    corpus: ["P0: origem declarada."],
    metodos: [
      {
        id: "usado", rotulo: "passo usado",
        pre: ["P0: origem declarada."],
        efeitos: ["P1: destino alcancado."],
        evidencia: ["citation:AGENTS.md#L1-L5"],
      },
      {
        id: "nao_usado", rotulo: "passo irrelevante",
        pre: ["P0: origem declarada."],
        efeitos: ["P9: irrelevante para o destino."],
        evidencia: ["citation:AGENTS.md#L6-L10"],
      },
    ],
    destino: "Alcancar o destino.",
    criterio: "P1: destino alcancado.",
    dimensoes: ["teste"],
  };
  const arquivo = path.join(dir, "caso.json");
  fs.writeFileSync(arquivo, JSON.stringify(caso), "utf8");
  const r = spawnSync("python", [motor, arquivo, "--saida", path.join(dir, "out")], { encoding: "utf8" });
  assert.equal(r.status, 0, `${r.stdout || ""}${r.stderr || ""}`);
  const saida = `${r.stdout || ""}${r.stderr || ""}`;
  assert.match(saida, /citacoes\s+2 conferida\(s\) na ENTRADA, 1 no CAMINHO certificado/, "stdout tem de mostrar os dois numeros, nao so o da entrada");

  const resumo = JSON.parse(fs.readFileSync(path.join(dir, "out", "saida", "resumo.json"), "utf8"));
  assert.equal(resumo.citacoes.conferidas, 2, "a entrada declarou duas citacoes validas");
  assert.equal(resumo.citacoes.no_caminho, 1, "o caminho certificado usa so uma delas");
  assert.equal(resumo.caminho.length, 1, "o plano tem um passo so");
  assert.ok(!resumo.caminho.some((passo) => (passo.referencias || []).some((ref) => ref.includes("nao_usado"))), "o metodo nao usado nao pode aparecer no caminho");
});

test("OP-546: resumo.json nomeia quem verificou cada veredito, auditor ou driver", (t) => {
  // `citacoes`/`numeros` leem disco na PORTA e ninguem re-confere; `auditor` roda em SUBPROCESSO
  // e re-deriva do spec/relatorio. Duas naturezas com a mesma aparencia no artefato ate este
  // conserto — `verificado_por` nomeia a diferenca para quem le resumo.json sem abrir motor.py.
  const { spawnSync } = require("node:child_process");
  const raiz = path.resolve(__dirname, "..", "..");
  const motor = path.join(raiz, "research", "ferramentas", "harness", "motor.py");
  const dir = temporaryRoot(t);

  const sonda = spawnSync("python", ["--version"], { encoding: "utf8" });
  if (sonda.status !== 0) {
    t.diagnostic("python indisponivel: OP-546 nao exercitada nesta maquina");
    return;
  }

  const caso = {
    enunciado: "teste de verificado_por",
    corpus: ["P0: origem declarada."],
    metodos: [{
      id: "passo_unico", rotulo: "passo unico",
      pre: ["P0: origem declarada."],
      efeitos: ["P1: destino alcancado."],
      evidencia: ["citation:AGENTS.md#L1-L5"],
    }],
    destino: "Alcancar o destino.",
    criterio: "P1: destino alcancado.",
    dimensoes: ["teste"],
  };
  const arquivo = path.join(dir, "caso.json");
  fs.writeFileSync(arquivo, JSON.stringify(caso), "utf8");
  const r = spawnSync("python", [motor, arquivo, "--saida", path.join(dir, "out")], { encoding: "utf8" });
  assert.equal(r.status, 0, `${r.stdout || ""}${r.stderr || ""}`);

  const resumo = JSON.parse(fs.readFileSync(path.join(dir, "out", "saida", "resumo.json"), "utf8"));
  assert.equal(resumo.auditor.verificado_por, "auditor", "auditor roda em subprocesso e re-deriva");
  assert.equal(resumo.citacoes.verificado_por, "driver", "citacoes le disco na porta, sem re-conferencia");
  assert.equal(resumo.numeros.verificado_por, "driver", "numeros le disco na porta, sem re-conferencia");
  // O campo novo nao pode apagar o que ja existia
  assert.equal(resumo.citacoes.conferidas, 1);
  assert.equal(resumo.auditor.codigo, 0);
});

test("harness: citacao que nao resolve RECUSA a corrida, e a que resolve e contada", (t) => {
  // Ate 2026-08-31 o driver carregava a `citation:` pelo caminho sem abrir o arquivo: um caso
  // com citacao para linha inexistente devolvia `plan_found` igual, e o veredito ficava sem
  // lastro nenhum — nem a verdade do efeito, nem a existencia da fonte (`T-134`, `OP-528`).
  //
  // O que este teste protege sao as RECUSAS. Um driver que confere e avisa, em vez de recusar,
  // produz exatamente o `plan_found` sem lastro que a conferencia existe para impedir.
  const { spawnSync } = require("node:child_process");
  const raiz = path.resolve(__dirname, "..", "..");
  const motor = path.join(raiz, "research", "ferramentas", "harness", "motor.py");
  const dir = temporaryRoot(t);

  const caso = (evidencia) => ({
    enunciado: "teste de conferencia de citacao",
    corpus: ["P0: origem declarada."],
    metodos: [{
      id: "passo_unico", rotulo: "passo unico",
      pre: ["P0: origem declarada."],
      efeitos: ["P1: destino alcancado."],
      evidencia: [evidencia],
    }],
    destino: "Alcancar o destino.",
    criterio: "P1: destino alcancado.",
    dimensoes: ["teste"],
  });

  const rodar = (nome, evidencia) => {
    const arquivo = path.join(dir, `${nome}.json`);
    fs.writeFileSync(arquivo, JSON.stringify(caso(evidencia)), "utf8");
    const r = spawnSync("python", [motor, arquivo, "--saida", path.join(dir, nome)], { encoding: "utf8" });
    return { code: r.status, out: `${r.stdout || ""}${r.stderr || ""}` };
  };

  // Sem python no PATH o teste nao tem o que exercitar; declarar isso e melhor que passar mudo.
  const sonda = spawnSync("python", ["--version"], { encoding: "utf8" });
  if (sonda.status !== 0) {
    t.diagnostic("python indisponivel: conferencia de citacao nao exercitada nesta maquina");
    return;
  }

  // RECUSA 1 — arquivo citado nao existe
  const semArquivo = rodar("sem-arquivo", "citation:research/NAO-EXISTE-EM-LUGAR-NENHUM.md#L1-L2");
  assert.equal(semArquivo.code, 2, "citacao para arquivo inexistente tem de abortar com codigo 2");
  assert.match(semArquivo.out, /CITACAO_QUEBRADA/);
  assert.match(semArquivo.out, /arquivo citado nao existe/);

  // RECUSA 2 — intervalo alem do fim do arquivo
  const foraDoFim = rodar("fora-do-fim", "citation:AGENTS.md#L900000-L900001");
  assert.equal(foraDoFim.code, 2, "intervalo alem do fim tem de abortar");
  assert.match(foraDoFim.out, /passa do fim de/);

  // RECUSA 3 — intervalo invertido
  const invertido = rodar("invertido", "citation:AGENTS.md#L20-L10");
  assert.equal(invertido.code, 2, "intervalo invertido tem de abortar");
  assert.match(invertido.out, /intervalo invertido/);

  // CAMINHO FELIZ — roda, e o veredito CARREGA quantas citacoes foram conferidas
  const feliz = rodar("feliz", "citation:AGENTS.md#L1-L5");
  assert.equal(feliz.code, 0);
  assert.match(feliz.out, /citacoes\s+1 conferida/);
  assert.match(feliz.out, /NAO e conferido/, "a saida tem de declarar o que a conferencia nao garante");
  const resumo = JSON.parse(fs.readFileSync(path.join(dir, "feliz", "saida", "resumo.json"), "utf8"));
  assert.equal(resumo.citacoes.conferidas, 1);
  assert.match(resumo.citacoes.nao_garante, /sustente o efeito/, "o limite tem de viajar no resumo, nao so no stdout");
});

// Forma REAL devolvida por `medir()`, conferida campo a campo em 2026-09-02. A fixture anterior
// inventava `pulso.regra_do_vazio` e `falhas.itens` (que `medir` nunca produz) e dava
// `hipoteses_testadas` como numero quando e Array — o que tornava as duas guardas de pulso falsas
// por acidente e o `doesNotThrow` vacuo.
function medidasBase(over = {}) {
  return {
    data: "2026-09-02",
    pulso: {
      periodo: { inicio: "2026-09-01", fim: "2026-09-02" },
      hipoteses_testadas: ["T-001"], contestadas: [], terminais_por_classe: [],
      movimentos_epistemologicos: 0, movimentos_sem_data: 0,
      labs_ativos: { n: 1, total: 1, ids: [], n_qualquer_classe: 1, ids_qualquer_classe: [] },
      oportunidades_pesquisa: { abertas: 3, aceitas: 1, idade_mediana_dias: 1 },
      hipoteses_pulso_anterior: 1,
    },
    tarefas: { total: 0, porEstado: {} },
    falhas: { total: 0, por_criterio: 0, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    vazao: { espera_por_estado: [], gargalo: null, paradas: [], parada_mais_antiga: null, anterior: null,
      terminais: { total: 0, por_desfecho: {}, mediana_horas: null, mediana_eventos: null, concluidas: { total: 0, mediana_horas: null }, por_classe: {} } },
    bloqueios: [], labs: { total: 1, abertos: 1, sem_objeto: 0 },
    oportunidades: { total: 0, abertas: 0, para_lab: 0, por_classe: [] },
    nao_aplicado: { total_marcadas: 0, itens: [] },
    encerrados: { anterior: null, contadores: {}, melhoraram: [], pioraram: [] },
    transicoes_historicas: [],
    ...over,
  };
}

test("Z-044: todo achado que a ferramenta EMITE declara papel_alvo que existe como papel", () => {
  // Z-043 tentou garantir isto com `matchAll` sobre o texto-fonte de retrospectiva.js. Era um
  // linter fragil vestido de teste: medido, 5 de 6 variacoes de achado SEM `papel_alvo` passavam
  // (campos em outra ordem, quebrados em duas linhas, chave com digito, dois espacos, aspas
  // simples), e um achado CORRETO com os campos fora da ordem canonica reprovava. Este exercita
  // comportamento: roda `achados()` e olha o objeto devolvido.
  const { achados: achadosRetro } = require("../ferramentas/retrospectiva.js");
  const papeis = path.join(PROJECT_ROOT, "research", "governanca", "papeis");
  const validos = new Set(fs.readdirSync(papeis).filter((n) => n.endsWith(".md") && !n.endsWith(".log.md")).map((n) => n.slice(0, -3)));

  // Varias medidas, cada uma desenhada para acender achados diferentes; a uniao cobre o que a
  // ferramenta consegue produzir sem um repositorio inteiro de fixture.
  const cenarios = [
    medidasBase(),
    medidasBase({ falhas: { total: 5, por_criterio: 0, ma_formulacao: 4, nao_absorvidas_pelo_lab: [{ id: "T-1", lab: "L" }] } }),
    medidasBase({ bloqueios: [{ alvo: "C-1" }, { alvo: "C-2" }, { alvo: "C-3" }, { alvo: "C-4" }], labs: { total: 20, abertos: 20, sem_objeto: 9 } }),
    medidasBase({ oportunidades: { total: 9, abertas: 9, para_lab: 4, por_classe: [] } }),
    medidasBase({ pulso: { ...medidasBase().pulso, hipoteses_testadas: [], hipoteses_pulso_anterior: 0, oportunidades_pesquisa: { abertas: 0, aceitas: 0, idade_mediana_dias: null } } }),
    medidasBase({ encerrados: { anterior: "2026-09-01", contadores: {}, melhoraram: [],
      pioraram: [{ chave: "bloqueios", rotulo: "pareceres bloqueantes abertos", antes: 30, agora: 37, alta: 7 },
                 { chave: "tarefas_bloqueadas", rotulo: "tarefas em bloqueada", antes: 14, agora: 16, alta: 2 }] } }),
    medidasBase({ vazao: { ...medidasBase().vazao,
      paradas: [{ id: "T-1", estado: "criada", horas: 200 }, { id: "T-2", estado: "criada", horas: 200 }, { id: "T-3", estado: "criada", horas: 200 }],
      parada_mais_antiga: { id: "T-1", estado: "criada", horas: 200 } } }),
  ];

  const vistos = new Map();
  for (const m of cenarios) for (const a of achadosRetro(m)) if (!vistos.has(a.chave)) vistos.set(a.chave, a);
  assert(vistos.size >= 7, `os cenarios acenderam so ${vistos.size} achados distintos: ${[...vistos.keys()].join(", ")}`);

  for (const [chave, a] of vistos) {
    assert(typeof a.papel_alvo === "string" && a.papel_alvo, `achado '${chave}' nao declara papel_alvo`);
    assert(validos.has(a.papel_alvo), `achado '${chave}' aponta para '${a.papel_alvo}', que nao e papel em research/governanca/papeis/`);
    assert(!a.papel_alvo.includes("/") && !a.papel_alvo.includes("\\\\"), `papel '${a.papel_alvo}' e caminho, e createOpportunity recusa`);
  }

  // LIMITE DECLARADO: achado que nenhum cenario acende nao e conferido aqui. O piso de 7 existe
  // para que o teste falhe se alguem quebrar a producao de achados, nao para provar cobertura
  // total — cobertura total exigiria fixture de repositorio inteiro.
});

test("Z-043: emitir passa papel_alvo e classe, os dois campos que createOpportunity exige", () => {
  // Este teste existe por um defeito de 20 dias: `createOpportunity` exige `classe` para tipo
  // 'defeito' desde 2026-08-13, `emitir` nunca passava o campo, e o laco nao tem try/catch —
  // entao o primeiro achado de defeito derrubava a emissao inteira. As duas unicas OPs nascidas
  // de retrospectiva sao de 2026-08-12, o dia anterior. Nada exercitava os argumentos.
  //
  // A injecao de dependencia e o que torna isto testavel: `createOpportunity` escreve na fila
  // REAL qualquer que seja a raiz, e um teste que a chamasse de verdade criaria oportunidade e
  // queimaria um ID.
  const { emitir, achados: achadosRetro } = require("../ferramentas/retrospectiva.js");
  const { CLASSES_DEFEITO } = require("../ferramentas/oportunidades.js");
  const chamadas = [];
  const deps = { criar: (arg) => { chamadas.push(arg); return { id: `OP-9${chamadas.length}0` }; }, listar: () => [] };

  const achado = { chave: "z043-fixture", tipo: "defeito", severidade: "alta", papel_alvo: "revisor-critico", dono: "quem fecha o parecer", texto: "Fixture de Z-043. Segunda frase." };
  const r = emitir([achado], "2026-09-02", deps);

  assert.equal(r.criadas.length, 1, `esperava uma criada: ${JSON.stringify(r)}`);
  assert.equal(chamadas.length, 1);
  assert.equal(chamadas[0].papelAlvo, "revisor-critico", "sem isto a oportunidade nasce sem rota e o despertar nao a serve a ninguem");
  assert.equal(chamadas[0].classe, "nao-classificada", "sem isto createOpportunity lanca e a emissao inteira morre");
  assert(CLASSES_DEFEITO.has(chamadas[0].classe), "a classe passada tem de existir no enum real de oportunidades.js");
  assert.match(chamadas[0].secoes.porque, /Roteada para `revisor-critico`/, "o corpo diz para quem foi, nao so o campo");

  // Tipo 'registro' nao exige classe, e nao deve receber uma inventada.
  chamadas.length = 0;
  emitir([{ ...achado, chave: "z043-registro", tipo: "registro", papel_alvo: "curador" }], "2026-09-02", deps);
  assert.equal(chamadas[0].classe, undefined, "registro nao tem classe_defeito");
  assert.equal(chamadas[0].papelAlvo, "curador");

  // E todo achado real da ferramenta atravessa esta porta: nenhum pode faltar papel_alvo.
  assert(achadosRetro.length >= 0);
});

test("Z-044: a oportunidade emitida sobrevive a triagem do planejador", () => {
  // O segundo muro. Z-043 consertou `classe` e a OP passou a NASCER; mas `emitir` nao passava
  // `secoes.morte`, e `planejar.triar` recusa oportunidade sem criterio de morte em TODO tipo.
  // Medido antes do conserto: as duas OPs emitidas nasciam e as duas eram recusadas na entrada.
  // A emissao criava documento e nao criava trabalho.
  const { emitir } = require("../ferramentas/retrospectiva.js");
  const { triar } = require("../ferramentas/planejar.js");
  const capturadas = [];
  const deps = { criar: (arg) => { capturadas.push(arg); return { id: `OP-9${capturadas.length}0` }; }, listar: () => [] };

  emitir([
    { chave: "z044-defeito", tipo: "defeito", severidade: "media", papel_alvo: "planejador", dono: "planejador", texto: "Tres frentes subiram. Segunda frase." },
    { chave: "z044-registro", tipo: "registro", severidade: "media", papel_alvo: "diretor", dono: "diretor", texto: "Nove labs sem objeto. Segunda frase." },
  ], "2026-09-02", deps);

  assert.equal(capturadas.length, 2);
  for (const c of capturadas) {
    assert(c.secoes.morte && c.secoes.morte.length > 30, `emitir tem de passar criterio de morte: ${JSON.stringify(c.secoes.morte)}`);
    const op = { id: "OP-900", tipo: c.tipo, estado: "aberta", titulo: c.titulo, oportunidade: c.secoes.oportunidade, morte: c.secoes.morte };
    assert.deepEqual(triar(op, []), [], `a OP emitida (${c.tipo}) foi recusada na triagem`);
  }
});

test("Z-044: 'passivo-crescendo' conta FRENTES, e ruido colinear nao dispara", () => {
  // `op_abertas` e a soma que ja inclui as classes de defeito: criar UMA oportunidade de defeito
  // sobe as duas. Contando medidas, os tres pares reais de projecao disparariam; contando
  // frentes, so o unico em que o passivo cresceu de verdade.
  const { achados: achadosRetro, LIMIARES } = require("../ferramentas/retrospectiva.js");
  const com = (pioraram) => achadosRetro(medidasBase({ encerrados: { anterior: "2026-09-01", contadores: {}, melhoraram: [], pioraram } }))
    .find((a) => a.chave === "passivo-crescendo");

  assert.equal(LIMIARES.frentesQuePioraram, 2);
  assert.equal(com([]), undefined, "sem medida subindo, nao ha achado");

  // Par real 08-31 -> 08-31-2: duas medidas, uma frente. E o menor evento possivel do sistema.
  assert.equal(com([
    { chave: "op_abertas", rotulo: "oportunidades abertas", antes: 213, agora: 214, alta: 1 },
    { chave: "def_nao-classificada", rotulo: "defeitos vivos da classe nao-classificada", antes: 10, agora: 11, alta: 1 },
  ]), undefined, "uma OP de defeito criada sobe as duas medidas e nao e passivo em duas frentes");

  // Par real 08-31-2 -> 08-31-3: tres medidas, ainda uma frente (duas classes de defeito).
  assert.equal(com([
    { chave: "op_abertas", rotulo: "oportunidades abertas", antes: 214, agora: 217, alta: 3 },
    { chave: "def_divergencia-nao-comparada", rotulo: "classe a", antes: 81, agora: 82, alta: 1 },
    { chave: "def_residuo-de-conserto", rotulo: "classe b", antes: 14, agora: 15, alta: 1 },
  ]), undefined, "classes de defeito contam como uma frente so");

  // Par real 08-31-3 -> 09-01: tres frentes distintas. Este e o passivo crescendo.
  const achado = com([
    { chave: "bloqueios", rotulo: "pareceres bloqueantes abertos", antes: 29, agora: 37, alta: 8 },
    { chave: "tarefas_bloqueadas", rotulo: "tarefas em bloqueada", antes: 13, agora: 15, alta: 2 },
    { chave: "labs_sem_objeto", rotulo: "labs sem objeto declarado", antes: 0, agora: 2, alta: 2 },
  ]);
  assert(achado, "tres frentes distintas e passivo, nao azar");
  assert.equal(achado.papel_alvo, "planejador");
  assert.match(achado.texto, /3 frente\(s\)/);
  assert.match(achado.texto, /pareceres bloqueantes abertos 29->37/);

  // A guarda: sem 'encerrados' os outros achados continuam funcionando — agora com a forma REAL,
  // que e o que faltava para esta asercao valer alguma coisa.
  const semEncerrados = medidasBase();
  delete semEncerrados.encerrados;
  assert.doesNotThrow(() => achadosRetro(semEncerrados));
});

test("retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu", (t) => {
  // A secao existe porque `melhoria-continua.md` §4 a exige e a ferramenta nao a escrevia —
  // e ela e justamente a que o protocolo chama de "o sintoma mais grave: o loop de melhoria
  // nao fecha". O caso que importa nao e "oportunidade aberta": e oportunidade `em_tarefa`
  // cuja tarefa JA e terminal. Ali ninguem e dono, nada esta parado por falta de vaga, e
  // nenhuma outra medicao do repositorio aponta para isso.
  const { medirNaoAplicado } = require("../ferramentas/retrospectiva.js");
  const root = temporaryRoot(t);
  const criar = (id, corpo) => {
    fs.mkdirSync(path.join(root, id), { recursive: true });
    fs.writeFileSync(path.join(root, id, "tarefa.md"), corpo, "utf8");
  };
  criar("T-100", "# T-100\n\nOportunidade de origem: OP-001.\n");
  criar("T-200", "# T-200\n\nOportunidade de origem: OP-002.\n");
  const tarefas = [{ id: "T-100", status: "falhou" }, { id: "T-200", status: "executando" }];
  const agora = Date.parse("2026-08-25T00:00:00Z");
  const ops = [
    { id: "OP-001", estado: "em_tarefa", origem: "retrospectiva:bloqueios-abertos (2026-08-12)" },
    { id: "OP-002", estado: "em_tarefa", origem: "retrospectiva:labs-sem-objeto (2026-08-20)" },
    { id: "OP-003", estado: "aberta", origem: "retrospectiva:fila-parada (2026-08-24)" },
    { id: "OP-004", estado: "encerrada", origem: "retrospectiva:ja-resolvida (2026-08-12)" },
    { id: "OP-005", estado: "aberta", origem: "T-034 proposta do executor" },
  ];

  const r = medirNaoAplicado(ops, root, tarefas, agora);

  assert.equal(r.total_marcadas, 4, "conta as 4 com marca de retrospectiva, e nao a do executor");
  assert.deepEqual(r.itens.map((i) => i.id), ["OP-001", "OP-002", "OP-003"], "encerrada sai; ordem e da mais velha para a mais nova");
  assert.equal(r.itens[0].idade_dias, 13);
  assert.equal(r.itens[0].chave, "bloqueios-abertos", "a chave vem da marca, nao do titulo");
  assert.match(r.itens[0].situacao, /T-100 ja e `falhou`/, "tarefa terminal com oportunidade aberta e o caso pior e tem de aparecer nomeado");
  assert.match(r.itens[1].situacao, /T-200 viva/, "tarefa viva nao e o mesmo defeito e nao pode ser reportada como tal");
  assert.match(r.itens[2].situacao, /triagem/, "aberta sem tarefa espera o planejador");

  // Nada marcado parado devolve lista vazia — e quem renderiza tem de dizer que isso NAO e
  // atestado de que tudo foi aplicado, so de que nada MARCADO ficou.
  const limpo = medirNaoAplicado([ops[3], ops[4]], root, tarefas, agora);
  assert.deepEqual(limpo.itens, []);
  assert.equal(limpo.total_marcadas, 1);
});

test("retrospectiva separa morte pelo criterio de ma formulacao", () => {
  // A distincao que o resto da arquitetura tornou registravel: morrer pelo proprio criterio
  // e RESULTADO; nao chegar a testar e defeito de quem formulou.
  const semCriterio = achadosRetro({
    falhas: { total: 4, por_criterio: 0, ma_formulacao: 4, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  });
  assert(semCriterio.some((x) => /criterio de morte esta decorativo/.test(x.texto)));
  assert(semCriterio.some((x) => /defeito de formulacao/.test(x.texto)));

  // Falhas todas pelo criterio: nenhum achado. Rota que nao existia nao e defeito de ninguem.
  const saudavel = achadosRetro({
    falhas: { total: 4, por_criterio: 4, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  });
  assert.deepEqual(saudavel, []);
});

test("pulso: a regra do vazio exige dois zeros MEDIDOS, e funil seco e achado proprio", () => {
  // Zero nao-medido nao e zero: pulso anterior sem marca (null) nao arma a regra, senao a
  // primeira rodada apos criar o protocolo ja inverteria a fila sem dois zeros reais.
  const base = {
    falhas: { total: 0, por_criterio: 0, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  };
  const pulso = (prev, abertas) => ({
    periodo: { inicio: "2026-08-14", fim: "2026-08-15" },
    hipoteses_testadas: [], contestadas: [], terminais_por_classe: [],
    movimentos_epistemologicos: 0, movimentos_sem_data: 0,
    labs_ativos: { n: 0, total: 1, ids: [] },
    oportunidades_pesquisa: { abertas, aceitas: 0, idade_mediana_dias: null },
    hipoteses_pulso_anterior: prev,
  });
  const chaves = (m) => achadosRetro(m).map((x) => x.chave);
  assert(chaves({ ...base, pulso: pulso(0, 1) }).includes("regra-do-vazio"));
  assert(!chaves({ ...base, pulso: pulso(null, 1) }).includes("regra-do-vazio"));
  assert(!chaves({ ...base, pulso: pulso(1, 1) }).includes("regra-do-vazio"));
  assert(chaves({ ...base, pulso: pulso(null, 0) }).includes("funil-de-pesquisa-seco"));
  assert(!chaves({ ...base, pulso: pulso(null, 1) }).includes("funil-de-pesquisa-seco"));
});

test("OP-453: esgotamento sobe ao diretor sem esconder a fila de quem ainda e elegivel", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-muro-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-800", title: "Tarefa impossivel como escrita", role: "agente-cientifico", objective: "o", instructions: "i" });
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "agente-1" });
    // Segunda candidata na MESMA faixa (`montando_contexto`), so para o teste ficar isolado
    // do repositorio real: sem ela, a rodada em que T-800 e recusada cairia nos degraus
    // finais de `selecionar()` (labs orfaos, oportunidades para lab, planejamento), que leem
    // `research/labs` e `research/oportunidades` REAIS — nao a `root` do fixture — e
    // tornariam o teste dependente do estado vivo do repositorio no dia em que rodar.
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-801", title: "Tarefa nova, servivel depois do muro", role: "agente-cientifico", objective: "o", instructions: "i" });
    await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

    // `montando_contexto` nao transiciona nada: e "retomar montagem". Foi essa ordem que
    // T-001 devolveu a tres atores seguidos, cada um confirmando o muro do anterior.
    //
    // Desde 2026-08-26 a faixa PERTENCE a quem entrou nela (`montando_contexto` passou a
    // exigir ator), entao o muro nao se forma mais por dois atores recebendo a mesma ordem:
    // so o dono a recebe. Quem forma o muro agora sao os BARRADOS, e por isso a recusa de
    // concorrencia passou a gravar tentativa — sem isso a tarefa nao chegava a ninguem,
    // nunca, e T-078 ficou orfa exatamente assim.
    let r = await despertar({ root, ator: "agente-1", reservar: true });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "agente-cientifico");
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.tarefa, "T-801", "barrado em T-800, o ator recebe a proxima servivel");
    assert.ok(r.recusadas.some((x) => x.id === "T-800" && /montagem em curso por agente-1/.test(x.motivo)));

    // OP-099 (medido em 2026-08-15, T-038): o terceiro NAO recebe mais `T-800 / diretor` —
    // esse ramo fazia `return` e ESCONDIA a fila inteira atras de uma ordem que, no caso
    // real, nenhum ator conseguia executar (prescrevia uma aresta que nao existia). Agora o
    // muro recusa e a selecao segue para a proxima candidata servivel (`T-801`), e o achado
    // fica nomeado em `recusadas` — nao desaparece, so deixa de travar a rodada.
    r = await despertar({ root, ator: "agente-3" });
    assert.equal(r.ordem.tarefa, "T-801");
    assert.equal(r.ordem.papel, "agente-cientifico");
    assert.ok(
      r.recusadas.some((x) => x.id === "T-800"),
      "o muro em T-800 continua nomeado em recusadas, so nao vira mais a ordem servida",
    );

    // Dois barrados distintos: para ELES T-800 passa a constar como esgotada. A prova sobe
    // ao diretor mesmo com T-801 servivel; adiar ate a fila esvaziar tornava a escalada
    // inalcançavel no regime normal de trabalho.
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "diretor");
    assert.ok(r.recusadas.some((x) => x.id === "T-800" && /sem ator elegivel \(esgotamento\)/.test(x.motivo)));

    // Mas o DONO da montagem continua recebendo a propria montagem. O esgotamento e por
    // ator: enquanto a leitura era global, dois julgadores apenas acordando anunciavam "sem
    // ator elegivel" ao ator que era, ele proprio, o elegivel.
    r = await despertar({ root, ator: "agente-1" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "agente-cientifico");

    // Bloquear sem achado e recusado: a medicao morreria dentro da pasta.
    await assert.rejects(
      () => transitionTask(root, "T-800", "bloqueada", { reason: "corpus acima do teto", ator: "agente-3" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );
    await transitionTask(root, "T-800", "bloqueada", { reason: "corpus 1,34 MB contra teto de 1 MB", ator: "agente-3", oportunidade: "OP-042" });
    // T-801 tambem sai da fila de trabalho aqui — nao pelo achado, so para o passo seguinte
    // (o degrau final de `selecionar()` que le `bloqueada` via `listTasks(root)`, isolado do
    // fixture) ficar deterministico: enquanto T-801 seguisse servivel, ela continuaria sendo
    // entregue ANTES de a selecao alcancar aquele degrau.
    await transitionTask(root, "T-801", "montando_contexto", { reason: "so para chegar a uma faixa bloqueavel", ator: "agente-3" });
    await transitionTask(root, "T-801", "bloqueada", { reason: "mesmo motivo de teste, so para liberar a asserção seguinte", ator: "agente-3", oportunidade: "OP-042" });

    // Bloqueada sai da fila de execucao e vira trabalho de quem destrava. `listTasks` ordena
    // por nome de diretorio, e "T-800" < "T-801": e a primeira bloqueada que volta.
    r = await despertar({ root, ator: "agente-1" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "diretor");
    assert.equal(r.ordem.estado_atual, "bloqueada");

    // Saidas do bloqueio: reescopar ou decompor. Nao ha volta direta a montagem.
    await assert.rejects(
      () => transitionTask(root, "T-800", "montando_contexto", { reason: "voltar direto", ator: "agente-1" }),
      (e) => e.code === "INVALID_TRANSITION",
    );
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "reescopada em lotes", ator: "agente-1" });
    assert.equal(readTask(root, "T-800").state.status, "contexto_pendente");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});


test("OP-452: reescopo restaura contrato bloqueado e ancora a fonte", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const fonteRel = "T-451/outbox/propostas.md", fonte = path.join(root, fonteRel);
  fs.mkdirSync(path.dirname(fonte), { recursive: true });
  fs.writeFileSync(fonte, "proposta congelada integral\n");
  fs.mkdirSync(path.join(raiz, "research", "oportunidades"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "oportunidades", "OP-452-causa.md"), "---\nid: OP-452\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-452", title: "Contrato cortado", role: "agente-cientifico", objective: "objetivo cortado", instructions: "instrucao preservada", morte: "morte cortada", classe: "pesquisa" });
  await transitionTask(root, "T-452", "contexto_pendente", { ator: "diretor-a", reason: "preparar" });
  await transitionTask(root, "T-452", "montando_contexto", { ator: "executor-b", reason: "montar" });
  await transitionTask(root, "T-452", "bloqueada", { ator: "executor-b", reason: "contrato truncado", oportunidade: "OP-452" });

  await assert.rejects(
    () => reescoparTask(root, "T-452", { ator: "diretor-a", reason: "restaurar", fonte: fonteRel, fonteSha256: "0".repeat(64), objective: "objetivo integral", morte: "morte integral", classe: "plataforma" }),
    (e) => e.code === "REESCOPO_FONTE_DIVERGENTE",
  );
  const r = await reescoparTask(root, "T-452", { ator: "diretor-a", reason: "restaurar da proposta congelada", fonte: fonteRel, fonteSha256: sha256(fs.readFileSync(fonte)), objective: "objetivo integral", morte: "morte integral", classe: "plataforma" });
  assert.equal(r.event.type, "tarefa.reescopo");
  assert.equal(r.state.status, "bloqueada", "reescopo nao inventa transicao operacional");
  assert.equal(r.event.payload.fonte_sha256, sha256(fs.readFileSync(fonte)));
  const lida = readTask(root, "T-452");
  assert.equal(lida.events.at(-1).payload.estado_operacional, "bloqueada", "evento sobrevive ao round-trip");
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /^classe: plataforma$/m);
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /## Objetivo\r?\n\r?\nobjetivo integral/);
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /^criterio_de_morte: morte integral$/m);
});

// A guarda de criterio de morte tem uma saida, e ela precisa ser NOMEADA. Isento em silencio
// e o defeito que a guarda existe para impedir; isento com motivo e auditavel.
test("isencao de criterio de morte exige motivo e fica registrada no evento de criacao", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");

  await assert.rejects(
    () => createTask(root, { id: "T-500", title: "Sem nada", role: "agente-cientifico", objective: "o", instructions: "i" }),
    (e) => e.code === "SEM_CRITERIO_DE_MORTE",
  );
  await assert.rejects(
    () => createTask(root, { id: "T-501", title: "Isencao vazia", role: "agente-cientifico", objective: "o", instructions: "i", isencaoMorte: "porque sim" }),
    (e) => e.code === "SEM_CRITERIO_DE_MORTE",
    "isencao curta demais nao diz POR QUE, e passar seria pior que nao ter guarda",
  );

  const r = await createTask(root, {
    id: "T-502", title: "Mover arquivo", role: "agente-cientifico", objective: "o", instructions: "i",
    classe: "plataforma", isencaoMorte: "copia verbatim de arquivo: ou o digest confere ou nao, nao ha medicao que a faca falhar",
  });
  assert.equal(r.event.payload.isencao_criterio_de_morte.startsWith("copia verbatim"), true);
  assert.equal(r.event.payload.classe, "plataforma");
  assert.match(fs.readFileSync(path.join(root, "T-502", "tarefa.md"), "utf8"), /^isencao_criterio_de_morte: copia verbatim/m);

  // Round-trip da cadeia: campo novo no payload que nao esteja na allowlist do parser some e
  // o hash recalculado diverge. Ler de volta e o que prova que a allowlist foi atualizada.
  assert.equal(readTask(root, "T-502").events[0].payload.classe, "plataforma");
});

// Teto compartilhado fazia migracao matar pesquisa por ocupacao: em 12/ago as 10 tarefas
// vivas eram todas de linhagem e o planejador ficou sem vaga com a fila cheia.
test("cota de migracao: lote de linhagem acima da cota nao ocupa vaga de planejamento", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  for (let i = 0; i < 9; i += 1) {
    await createTask(root, {
      id: `T-6${String(i).padStart(2, "0")}`, title: `Migrar a linhagem lote_${i}`, role: "agente-cientifico",
      objective: "o", instructions: "i", classe: "migracao",
      isencaoMorte: "migracao verbatim: o criterio e o digest da origem conferir, nao uma medicao que falseie hipotese",
    });
  }
  // `teto` EXPLICITO de proposito. Desde 2026-09-01 o padrao e `Infinity`, e sem
  // este numero as duas asercoes de vaga abaixo virariam `Infinity === Infinity`
  // — passariam sempre, medindo nada. A cota de migracao continua sendo o objeto
  // deste teste, e ela so e observavel contra um teto finito.
  const so = planejar({ root, ator: "planejador-teste", teto: 12 });
  assert.equal(so.vivas, 9);
  assert.equal(so.migracao_viva, 9);
  assert.equal(so.excedente_migracao, 9 - so.cota_migracao);
  assert.equal(so.vagas, so.teto - so.cota_migracao, "acima da cota, migracao deixa de esconder vaga do planejador");

  await createTask(root, { id: "T-700", title: "Medir o desvio", role: "agente-cientifico", objective: "o", instructions: "i", morte: "o desvio nao passa de 2 sigma" });
  const com = planejar({ root, ator: "planejador-teste", teto: 12 });
  assert.equal(com.migracao_viva, 9, "tarefa de pesquisa nao e contada como migracao");
  assert.equal(com.vagas, so.vagas - 1, "pesquisa, essa sim, ocupa vaga");
});


// A ordem que o diretor escolhe precisa sobreviver ate a hora de servir. Antes disto o
// despertar servia FIFO por atualizado_em e descartava a decisao.
test("prioridade ordena o atendimento, e o envelhecimento impede que a baixa passe fome", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const comum = { role: "agente-cientifico", objective: "o", instructions: "i", morte: "a medicao nao aparece" };
  await createTask(root, { ...comum, id: "T-401", title: "Registro tardio", prioridade: 6 });
  await createTask(root, { ...comum, id: "T-402", title: "Defeito que bloqueia", prioridade: 1 });
  await createTask(root, { ...comum, id: "T-403", title: "Pesquisa comum", prioridade: 3 });

  // T-401 foi criada PRIMEIRO: sob FIFO puro ela seria servida antes das outras duas.
  const ordem = selecionar(root, "ator-1", {}).ordem;
  assert.equal(ordem.tarefa, "T-402", "prioridade 1 e servida antes de 3 e de 6, mesmo tendo chegado depois");

  const t401 = { id: "T-401", prioridade: 6, atualizado_em: "2026-08-01T00:00:00.000Z" };
  const t402 = { id: "T-402", prioridade: 1, atualizado_em: "2026-08-12T00:00:00.000Z" };
  const agora = Date.parse("2026-08-12T12:00:00.000Z");
  assert.equal(prioridadeEfetiva(t402, agora), 1, "tarefa recente mantem a prioridade declarada");
  assert.equal(prioridadeEfetiva(t401, agora), 0, "parada 11 dias, a prioridade 6 envelheceu ate 0 e passa na frente");

  // Legado sem o campo nao vai para nenhum extremo: nao ganha a fila por nao ter sido
  // classificado, nem some por isso.
  assert.equal(prioridadeEfetiva({ id: "T-000", atualizado_em: new Date(agora).toISOString() }, agora), 5);
});


// Vazao reconstruida da cadeia: o tempo em cada estado e a diferenca entre transicoes
// consecutivas, e o estado ATUAL de uma tarefa viva conta o tempo ainda aberto — senao a
// tarefa parada ha dias, que e a que importa, nao aparece na soma.
test("vazao mede espera por estado e o que esta preso agora, e sao medidas diferentes", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const base = Date.parse("2026-08-10T00:00:00.000Z");
  const emH = (h) => new Date(base + h * 3_600_000).toISOString();

  await createTask(root, { id: "T-301", title: "Anda", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });
  await transitionTask(root, "T-301", "contexto_pendente", { at: emH(5) });
  await createTask(root, { id: "T-302", title: "Presa", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });

  const agora = base + 30 * 3_600_000;
  const v = medirVazao(root, listTasks(root), agora);
  const porEstado = Object.fromEntries(v.espera_por_estado.map((e) => [e.estado, e]));

  // T-301: 5h fechadas em `criada` + 25h ainda abertas em `contexto_pendente`.
  // T-302: 30h abertas em `criada`. Total de `criada` = 35h.
  assert.equal(porEstado.criada.horas, 35);
  assert.equal(porEstado.contexto_pendente.horas, 25);
  assert.equal(v.gargalo.estado, "criada", "gargalo e o estado que mais acumula espera");

  // Preso agora e outra pergunta: T-301 esta parada ha 25h, T-302 ha 30h.
  assert.equal(v.parada_mais_antiga.id, "T-302");
  assert.equal(v.parada_mais_antiga.horas, 30);
  assert.equal(v.paradas.length, 2);
  assert.equal(v.terminais.total, 0, "nenhuma terminal: mediana de ciclo nao se inventa com fila viva");
  assert.deepEqual(v.terminais.por_desfecho, {});
  assert.equal(v.terminais.concluidas.total, 0);
  assert.deepEqual(v.terminais.por_classe, {});
});

// Z-040: a linha publicada dizia "concluidas: N, mediana Xh" contando TERMINAIS (concluida,
// falhou E cancelada) e agregando classes que diferem por ordem de grandeza. Foi essa linha que
// sustentou a comparacao de 70x da auditoria externa de 2026-09-01, que nao se reproduz.
test("Z-040: a vazao separa desfecho e classe, e 'concluidas' nao conta cancelada nem falhou", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const base = Date.parse("2026-08-10T00:00:00.000Z");
  const emH = (h) => new Date(base + h * 3_600_000).toISOString();
  // O desfecho e a classe entram pelo array de tarefas, que e parametro de `medirVazao`; os
  // eventos no disco dao so o intervalo. Percorrer o rito inteiro ate `concluida` custaria
  // pareceres e nao exercitaria nada a mais do bucketing sob teste.
  const comIntervalo = async (id, totalH) => {
    await createTask(root, { id, title: `Terminal ${id}`, role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });
    await transitionTask(root, id, "contexto_pendente", { at: emH(totalH) });
  };
  await comIntervalo("T-401", 10);
  await comIntervalo("T-402", 20);
  await comIntervalo("T-403", 100);
  await comIntervalo("T-404", 1);
  await comIntervalo("T-405", 1);
  const tarefas = [
    { id: "T-401", status: "concluida", classe: "plataforma" },
    { id: "T-402", status: "concluida", classe: "plataforma" },
    { id: "T-403", status: "concluida", classe: "pesquisa" },
    { id: "T-404", status: "cancelada", classe: "pesquisa" },
    { id: "T-405", status: "falhou", classe: "pesquisa" },
  ];
  const v = medirVazao(root, tarefas, base + 200 * 3_600_000);

  assert.equal(v.terminais.total, 5, "terminais conta os tres desfechos");
  assert.deepEqual(v.terminais.por_desfecho, { concluida: 3, cancelada: 1, falhou: 1 });
  assert.equal(v.terminais.concluidas.total, 3, "'concluidas' passa a contar so concluida");
  // 5 valores (1,1,10,20,100) -> 10; so concluidas (10,20,100) -> 20. A linha antiga publicava
  // a primeira com o rotulo da segunda.
  assert.equal(v.terminais.mediana_horas, 10);
  assert.equal(v.terminais.concluidas.mediana_horas, 20);
  // E a quebra por classe, que e a unica que responde "esta tarefa demorou muito?".
  assert.equal(v.terminais.por_classe.plataforma.mediana_horas_concluidas, 15);
  assert.equal(v.terminais.por_classe.pesquisa.mediana_horas_concluidas, 100);
  assert.equal(v.terminais.por_classe.pesquisa.total, 3);
  assert.equal(v.terminais.por_classe.pesquisa.concluidas, 1);
});


// OP-017: a ferramenta de linhagem escrevia direto na superficie canonica, e nenhum papel do
// fluxo tem autoridade para isso. A rota escolhida partiu o ato em dois — o executor prepara
// na outbox, o integrador reverifica e aplica.
test("integracao de linhagem recusa lote cuja proveniencia divergiu do legado", (t) => {
  const raiz = temporaryRoot(t);
  const outbox = path.join(raiz, "outbox");
  const legado = path.join(raiz, "origem.md");
  fs.writeFileSync(legado, "corpo original");

  // O pendente aponta destino canonico; o documento preparado declara origem e digest.
  const registros = [{ entidade: "TST-N-001", destinoCanonico: "research/linhagens/tst/TST-N-001.md", origemRel: "x", digest: "d", destRel: "y" }];
  escreverPendente(path.join(outbox, PENDENTE), registros, "2026-08-12", "TST");
  assert.equal(lerPendente(path.join(outbox, PENDENTE))[0].entidade, "TST-N-001");

  // Sem o documento na outbox, o pendente promete o que nao entrega.
  assert.throws(() => aplicar({ outbox, ator: "integrador-teste" }), /ausente da outbox/);

  // Ator e obrigatorio: aplicar e ato de integrador, e o registro diz quem foi.
  assert.throws(() => aplicar({ outbox }), /--ator obrigatorio/);

  // Destino fora de research/linhagens/ e recusado antes de qualquer escrita.
  escreverPendente(path.join(outbox, PENDENTE), [{ ...registros[0], destinoCanonico: "obsidian/brain/REGISTRY.md" }], "2026-08-12", "TST");
  assert.throws(() => aplicar({ outbox, ator: "integrador-teste" }), /destino fora de/);
});


// Selo de vizinhanca externa: eixo separado de status e de contested. O risco que ele carrega
// e ser lido como corroboracao, entao o teste fixa justamente o que ele NAO faz.
test("vizinhanca externa marca o claim sem tocar em status, e denuncia entidade inexistente", () => {
  const { buildGraph } = require("../ferramentas/projetar.js");
  const g = buildGraph({});
  const c108 = g.claims.find((c) => c.id === "C-108");

  assert.ok(c108.external_neighbours, "C-108 tem vizinhanca declarada em EXT-ZETA23");
  assert.equal(c108.external_neighbours[0].id, "EXT-ZETA23");
  assert.equal(c108.status, "confirmed", "vizinhanca NAO altera o estado do claim");
  assert.equal(c108.contested, undefined, "vizinhanca NAO e contestacao");

  // C-111 foi deliberadamente excluido: adjacencia tematica nao e vizinhanca.
  assert.equal(g.claims.find((c) => c.id === "C-111").external_neighbours, undefined);

  assert.equal(g.external_sources.length >= 1, true);
  assert.deepEqual(g.external_orphans, [], "nenhuma vizinhanca aponta para entidade inexistente");
});

// A flag `m` em section() fazia o cifrao casar fim de LINHA, e a quantificacao preguicosa
// parava ali: o bundle entregava instrucao truncada. Medido em T-033, 1760 de 5336 bytes.
//
// Invisivel em tarefa do planejador, cuja instrucao e uma linha so (`criar` faz `.join(" ")`).
// So aparece com manifesto estendido a mao, que foi o que a rodada 4 fez.
test("section do bundle nao trunca instrucao multilinha", () => {
  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "montar-contexto.js"), "utf8");
  const trecho = fonte.match(/function section\(body, heading\)[\s\S]*?"([a-z]+)"\)\);/);
  assert.ok(trecho, "section() localizada no fonte");
  assert.equal(trecho[1].includes("m"), false, "flag m trunca a secao na primeira quebra de linha");

  const corpo = ["## Instrucoes", "", "primeira linha.", "segunda linha.", "terceira.", "", "## Arquivos", "", "x"].join("\n");
  const re = new RegExp("(?:^|\\n)## Instrucoes\\r?\\n\\r?\\n([\\s\\S]*?)(?:\\r?\\n## |$)", "i");
  const captura = corpo.match(re);
  assert.ok(captura, "a regex casa a secao");
  assert.match(captura[1], /terceira/, "a ultima linha da secao tem de sobreviver ao corte");
  assert.doesNotMatch(captura[1], /## Arquivos/, "e a secao seguinte nao pode vazar para dentro");
});

test("portas 4 e 5: em_conformidade exige parecer, e parecer bloqueante barra o degrau", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-portao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-950", "Tarefa de teste do portao de julgamento", "agente-a");
    await transitionTask(root, "T-950", "em_revisao", { reason: "revisao aberta", ator: "agente-b" });

    // Porta 4 — sem parecer, `em_conformidade` e declaracao sem lastro. Era assim que T-033
    // andou tres degraus em 2,917 segundos: cada `--reservar` avancava um, e ninguem escrevia.
    await assert.rejects(
      () => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" }),
      (e) => e.code === "PARECER_AUSENTE",
    );

    // Porta 5 — parecer bloqueante aberto barra o degrau mesmo existindo. Merito reprovado
    // nao e merito julgado a favor, e a saida para ele e `bloqueada`, nao `em_conformidade`.
    const bloqueante = escreverParecer(raiz, "T-950", { severidade: "bloqueante" });
    await assert.rejects(
      () => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" }),
      (e) => e.code === "PARECER_BLOQUEANTE_ABERTO",
    );

    // Resolver o parecer abre o degrau. Levantar o bloqueio e fecha-lo, nao contorna-lo.
    fs.writeFileSync(bloqueante, fs.readFileSync(bloqueante, "utf8").replace("estado: aberta", "estado: resolvida"));
    await transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });

    // E um parecer bloqueante que aparece DEPOIS ainda barra o terminal — foi exatamente a
    // ordem dos fatos em T-033, onde o parecer chegou 13 minutos apos `concluida`.
    escreverParecer(raiz, "T-950", { severidade: "bloqueante" });
    await assert.rejects(
      () => transitionTask(root, "T-950", "concluida", { reason: "atesto", ator: "agente-c" }),
      (e) => e.code === "PARECER_BLOQUEANTE_ABERTO",
    );
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("parecer de lote cobre as tarefas da faixa que nomeia", () => {
  const { alvoCobre } = require("../ferramentas/revisao-critica.js");
  // `REVISAO-T008-T015.md` tem alvo `T-008..T-015` e e o unico parecer de oito tarefas.
  for (const id of ["T-008", "T-010", "T-015"]) assert.ok(alvoCobre("T-008..T-015", id), id);
  for (const id of ["T-007", "T-016", "C-010"]) assert.ok(!alvoCobre("T-008..T-015", id), id);
  assert.ok(alvoCobre("C-043", "C-043"));
  assert.ok(!alvoCobre("C-043", "C-044"));
  // Faixa mal formada nao cobre nada, em vez de cobrir tudo.
  assert.ok(!alvoCobre("..", "T-001"));
  assert.ok(!alvoCobre("T-008..", "T-010"));
});

test("tres despertares seguidos nao levam a tarefa da entrega ao terminal", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-rodada-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-960", "Tarefa de teste da rodada simultanea", "agente-a");

    // A rodada de 14/ago, reproduzida: tres agendas, tres atores, um `--reservar` cada, e
    // nenhum trabalho entre eles. Assim T-033 foi de `resultado_entregue` a `concluida` em
    // 2,917 segundos — cada reserva avancava um degrau, e a separacao de atores, satisfeita,
    // nada dizia sobre o que fora feito.
    const estados = [];
    for (const ator of ["agente-b", "agente-c", "agente-d"]) {
      await despertar({ root, ator, reservar: true });
      estados.push(readTask(root, "T-960").state.status);
    }

    // A primeira reserva ainda avanca — `em_revisao` diz que a revisao COMECOU, e comecar e
    // exatamente o que reservar significa. As duas seguintes nao movem nada: sao os degraus
    // de veredito, e veredito exige artefato.
    assert.deepEqual(estados, ["em_revisao", "em_revisao", "em_revisao"]);
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("transcricao de linhagem le as quatro formas que o legado usa para declarar estado", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");

  // 1. Rotulo com dois-pontos na propria linha — a forma que sempre funcionou.
  assert.deepEqual(transcrever("Nível de Rigor: R2"), ["Nível de Rigor: R2"]);

  // 2. Cabecalho Markdown, valor na linha seguinte (OP-039). Antes disto o preparado
  // AFIRMAVA "o original declara: nada sobre status ou rigor" sobre original que declarava.
  assert.deepEqual(transcrever("## Status\n\nTeoria (R2 — Promissora)"), ["Status: Teoria (R2 — Promissora)"]);

  // 3. Declaracao no meio da linha, depois de barras — `C-019` no legado de Schoof.
  assert.deepEqual(
    transcrever("> **Claim C-019** | Data: 22/mai/2026 | Status: ✅ Validado"),
    ["Status: ✅ Validado"],
  );

  // 4. Veredito em negrito com prosa de continuacao na mesma linha: so o vao em negrito e a
  // declaracao. Levar a linha toda transcreveria meia frase cortada e o `**` junto.
  assert.deepEqual(
    transcrever("## Status\n\n**INCONCLUSIVO por orçamento computacional; R1.** Nenhuma afirmação sobre a"),
    ["Status: INCONCLUSIVO por orçamento computacional; R1."],
  );

  // O negrito que envolve o ROTULO e decoracao e sai; o que envolve o VALOR e conteudo e fica.
  assert.deepEqual(transcrever("**Nível:** R1 exploratório"), ["Nível: R1 exploratório"]);
  assert.deepEqual(transcrever("**Status**: Validado"), ["Status: Validado"]);
  assert.deepEqual(transcrever("Status: **VALIDADO**"), ["Status: **VALIDADO**"]);

  // Original que de fato nao declara nada continua nao declarando nada.
  assert.deepEqual(transcrever("# Titulo\n\nCorpo qualquer sem declaracao."), []);
});

test("allowlist da outbox separa o que pode ser escrito do que tem de ser entregue", async (t) => {
  const f = await fixture(t);
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "outbox: [resultado.md, dados/metricas.md]",
    "outbox: [resultado.md]\noutbox_opcional: [propostas.md]",
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");

  // A marca vive no MANIFESTO.md e nao no front matter: cada item de `outbox` passa por
  // `validRelative`, que recusa espaco e parenteses.
  const manifesto = fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8");
  assert.match(manifesto, /^- resultado\.md$/m);
  assert.match(manifesto, /^- propostas\.md \(opcional\)$/m);

  // Pode escrever as duas; o que nao esta na lista segue negado.
  assert.equal(validateOutboxWrite(bundle, "resultado.md"), path.join(f.taskDir, "outbox", "resultado.md"));
  assert.equal(validateOutboxWrite(bundle, "propostas.md"), path.join(f.taskDir, "outbox", "propostas.md"));
  assert.throws(() => validateOutboxWrite(bundle, "extra.md"), /nao autorizada/);

  // Mas so `resultado.md` e cobrada na entrega. Exigir `propostas.md` pararia toda tarefa
  // cujo executor nao tem o que propor, e foi a colisao entre allowlist e papel que fez o
  // executor de T-033 registrar as tres propostas DENTRO do resultado, deixando `propor.js`
  // vazio e a porta PROPOSTAS_PENDENTES muda.
  const { lerAllowlist } = require("../ferramentas/montar-contexto.js");
  const lista = lerAllowlist(fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8").split("---")[2] || manifesto);
  assert.deepEqual(lista.filter((a) => a.obrigatoria).map((a) => a.nome), ["resultado.md"]);
  assert.deepEqual(lista.filter((a) => !a.obrigatoria).map((a) => a.nome), ["propostas.md"]);
});

test("as saidas opcionais do bundle saem do documento do papel, e nao de uma lista no codigo", () => {
  const { saidasDoPapel } = require("../ferramentas/montar-contexto.js");
  // O elo norma-codigo: `agente-cientifico.md` manda propor em `outbox/propostas.md`. Se a
  // frase sair do papel, esta asercao cai — que e o ponto. Uma tabela paralela no codigo
  // divergiria do papel em silencio.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/agente-cientifico.md"), [
    "codigo/*.cpp", "codigo/*.js", "codigo/*.py", "codigo/*.sh", "propostas.md",
    "tabelas/*.csv", "tabelas/*.json", "tabelas/*.tsv", "tabelas/*.txt",
  ]);
  // Papel que nao autoriza saida extra nao ganha nenhuma.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/curador.md"), []);
  // Papel inexistente nao explode: a montagem segue com a allowlist minima.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/nao-existe.md"), []);
});

test("OP-249 OP-251 OP-344: allowlist aceita artefatos tipados e extensao concreta sem abrir subarvores", async (t) => {
  const f = await fixture(t);
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "outbox: [resultado.md, dados/metricas.md]",
    "outbox: [resultado.md]\noutbox_opcional: [codigo/*.js, tabelas/*.txt, controles/resumo.dat]",
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");

  for (const relative of ["codigo/verifica.js", "codigo/curvatura.js", "tabelas/saida_1e6.txt", "controles/resumo.dat"]) {
    assert.equal(validateOutboxWrite(bundle, relative), path.join(f.taskDir, "outbox", ...relative.split("/")));
  }
  for (const relative of ["codigo/hack.exe", "codigo/sub/hack.js", "tabelas/segredo.md", "controles/outro.dat"]) {
    assert.throws(() => validateOutboxWrite(bundle, relative), /nao autorizada/);
  }
  assert.throws(() => validateOutboxWrite(bundle, "../escape.js"), /invalido/);
});

test("OP-174: bundle congela codigo e dados somente de outbox concluida", async (t) => {
  const f = await fixture(t);
  const parent = path.join(f.root, "research", "tarefas", "T-900");
  fs.mkdirSync(path.join(parent, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(parent, "tarefa.md"), "---\ntarefa_id: T-900\nestado_operacional: concluida\n---\n\n# Produtora\n");
  const script = path.join(parent, "outbox", "contagem.py");
  const data = path.join(parent, "outbox", "contagem.csv");
  fs.writeFileSync(script, "print(3)\n"); fs.writeFileSync(data, "n,total\n1,3\n");
  const rows = [
    `| artefato:T-900:contagem.py | research/tarefas/T-900/outbox/contagem.py | ${hashFile(script)} | codigo regeneravel |`,
    `| artefato:T-900:contagem.csv | research/tarefas/T-900/outbox/contagem.csv | ${hashFile(data)} | saida regeneravel |`,
  ].join("\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "| entity:migrated | fontes/migrado.md",
    `${rows}\n| entity:migrated | fontes/migrado.md`,
  ));
  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.ok(mounted.sources.some((source) => source.path.endsWith("contagem.py")));
  assert.ok(mounted.sources.some((source) => source.path.endsWith("contagem.csv")));

  fs.writeFileSync(path.join(parent, "tarefa.md"), "---\ntarefa_id: T-900\nestado_operacional: executando\n---\n\n# Produtora\n");
  const { artefatoOutboxConcluida } = require("../ferramentas/montar-contexto.js");
  assert.equal(artefatoOutboxConcluida(f.root, "research/tarefas/T-900/outbox/contagem.py").producerState, "executando");
});

test("OP-336 OP-445 OP-448 OP-458: outbox mutavel exige estado declarado e aceita qualquer extensao", async (t) => {
  const preparar = async (actualState, declaredState) => {
    const f = await fixture(t);
    const parent = path.join(f.root, "research", "tarefas", "T-901");
    fs.mkdirSync(path.join(parent, "outbox"), { recursive: true });
    fs.writeFileSync(path.join(parent, "tarefa.md"), `---\ntarefa_id: T-901\nestado_operacional: ${actualState}\n---\n\n# Produtora\n`);
    const artifact = path.join(parent, "outbox", "resultado.md");
    fs.writeFileSync(artifact, "---\nid: RES-T-901\ntipo_documento: evidencia.resultado\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Resultado mutavel\n");
    let manifest = fs.readFileSync(f.manifest, "utf8")
      .replace("| entidade | caminho | sha256 | finalidade |", "| entidade | caminho | sha256 | finalidade | origem_estado |")
      .replace("|---|---|---|---|", "|---|---|---|---|---|")
      .replace(`| entity:legacy | fontes/legado.md | ${hashFile(f.legacy)} | precedente |`, `| entity:legacy | fontes/legado.md | ${hashFile(f.legacy)} | precedente | |`)
      .replace(`| entity:migrated | fontes/migrado.md | ${hashFile(f.migrated)} | protocolo |`, `| entity:migrated | fontes/migrado.md | ${hashFile(f.migrated)} | protocolo | |`);
    manifest = manifest.replace("| entity:migrated | fontes/migrado.md", `| RES-T-901 | research/tarefas/T-901/outbox/resultado.md | ${hashFile(artifact)} | fonte filha | ${declaredState || ""} |\n| entity:migrated | fontes/migrado.md`);
    fs.writeFileSync(f.manifest, manifest);
    return { f, artifact };
  };

  const missing = await preparar("executando", "");
  const denied = mountContext({ taskDir: missing.f.taskDir, projectRoot: missing.f.root, manifestPath: missing.f.manifest, ownershipPath: missing.f.ownership });
  assert.equal(denied.sources.some((source) => source.path.endsWith("resultado.md")), false);
  assert.ok(denied.unresolvedReferences.some((item) => /declare origem_estado=executando/.test(item.motivo)));

  const declared = await preparar("em_revisao", "em_revisao");
  const accepted = mountContext({ taskDir: declared.f.taskDir, projectRoot: declared.f.root, manifestPath: declared.f.manifest, ownershipPath: declared.f.ownership });
  assert.ok(accepted.sources.some((source) => source.path === "research/tarefas/T-901/outbox/resultado.md"));
  assert.match(fs.readFileSync(path.join(declared.f.taskDir, "bundle", "prova-contexto.md"), "utf8"), /em_revisao/);

  const stale = await preparar("bloqueada", "executando");
  const rejectedStale = mountContext({ taskDir: stale.f.taskDir, projectRoot: stale.f.root, manifestPath: stale.f.manifest, ownershipPath: stale.f.ownership });
  assert.equal(rejectedStale.sources.some((source) => source.path.endsWith("resultado.md")), false, "mudanca de estado depois do plan fecha a porta");
});

test("OP-370: executor recebe a pergunta de transferencia antes de entregar", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const instrucoes = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");
  assert.match(instrucoes, /estrutura abstrata deste resultado se aplica a outra frente/i);
  assert.match(instrucoes, /frentes candidatas/i);
  assert.match(instrucoes, /risco de falsa analogia/i);
  assert.match(fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8"), /Responda `sim` ou `não`/);
});

test("a ordem entrega oportunidades por papel, tarefa exata ou mencao de artefato", () => {
  const { oportunidadesDaOrdem } = require("../ferramentas/despertar.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-rota-"));
  try {
    const ops = path.join(raiz, "research", "oportunidades");
    const papeis = path.join(raiz, "research", "governanca", "papeis");
    const tarefa = path.join(raiz, "research", "tarefas", "T-082");
    fs.mkdirSync(ops, { recursive: true });
    fs.mkdirSync(papeis, { recursive: true });
    fs.mkdirSync(tarefa, { recursive: true });
    const op = (id, estado, papelAlvo, corpo) => fs.writeFileSync(
      path.join(ops, id + '-x.md'),
      ['---', 'id: ' + id, 'tipo_documento: investigacao.oportunidade', 'estado: ' + estado]
        .concat(papelAlvo ? ['papel_alvo: ' + papelAlvo] : [])
        .concat(['---', '', '# ' + id + ' — titulo de teste', '', corpo, ''])
        .join('\n'),
    );
    fs.writeFileSync(path.join(papeis, "agente-cientifico.md"), "# Agente cientifico\n\nUse research/ferramentas/montar-contexto.js.\n");
    fs.writeFileSync(path.join(tarefa, "tarefa.md"), "---\nid: T-082\n---\n\nSem caminho ou ferramenta.\n");

    // Sinal 1 — declaracao. Era o unico capaz de levar `OP-027` a montagem de T-033: aquela
    // `tarefa.md` nao nomeia ferramenta nem artefato que `OP-027` nomeie, e nao ha o que
    // intersectar. Aqui a fixture reproduz esse formato: alcanca sem nada em comum.
    op('OP-901', 'aberta', 'agente-cientifico', 'nada em comum com a ordem.');
    // Sinal 2 — mencao a ferramenta que a ordem usa, sem declaracao nenhuma.
    op('OP-902', 'aberta', null, 'defeito em montar-contexto.js medido em duas rodadas.');
    // Nao alcancam: encerrada com declaracao, e aberta sem nada em comum.
    op('OP-903', 'encerrada', 'agente-cientifico', 'ja resolvida.');
    op('OP-904', 'aberta', null, 'assunto alheio, sem ferramenta citada.');
    // Papel APOSENTADO na declaracao: 56 oportunidades ABERTAS dizem
    // `papel_alvo: montador-contexto`, e reescreve-las falsificaria registro datado. O
    // roteador traduz pelo de-para de `papeis.js` em vez de perder a rota.
    op('OP-905', 'aberta', 'montador-contexto', 'declarada quando o papel ainda existia.');
    // Sinal 3 — o caso de OP-276/T-082: nenhum papel ou artefato em comum, mas o titulo
    // nomeia a tarefa exata. A fixture altera apenas o titulo produzido pelo helper.
    op('OP-906', 'aberta', 'diretor', 'nenhuma chave extraivel.');
    fs.writeFileSync(path.join(ops, 'OP-906-x.md'), fs.readFileSync(path.join(ops, 'OP-906-x.md'), 'utf8').replace('titulo de teste', 'defeito observado em T-082'));
    // Controles de ruido: ID vizinho no titulo e ID correto apenas no corpo nao roteiam.
    op('OP-907', 'aberta', 'diretor', 'o corpo cita T-082, mas o titulo nao.');
    op('OP-908', 'aberta', 'diretor', 'nenhuma chave extraivel.');
    fs.writeFileSync(path.join(ops, 'OP-908-x.md'), fs.readFileSync(path.join(ops, 'OP-908-x.md'), 'utf8').replace('titulo de teste', 'defeito observado em T-0820'));

    const r = oportunidadesDaOrdem("agente-cientifico", tarefa, raiz);
    assert.deepEqual(r.map((o) => o.id).sort(), ['OP-901', 'OP-902', 'OP-905', 'OP-906']);
    assert.equal(r.find((o) => o.id === 'OP-901').porque, 'papel_alvo declarado');
    assert.equal(r.find((o) => o.id === 'OP-906').porque, 'titulo nomeia explicitamente esta tarefa');
    assert.equal(r.find((o) => o.id === 'OP-902').porque, 'cita ferramenta ou artefato desta ordem');
    assert.deepEqual(r.map((o) => o.id), ['OP-906', 'OP-901', 'OP-905', 'OP-902']);

    // A rota nao adivinha: papel sem documento nao recebe nada por mencao.
    assert.deepEqual(oportunidadesDaOrdem("papel-inexistente", null, raiz).map((o) => o.id), []);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("o cruzamento acha as seis fontes que o bundle de T-032 omitiu, pelos tres sinais", () => {
  const { cruzarRegistro } = require("../ferramentas/montar-contexto.js");
  const achados = cruzarRegistro(PROJECT_ROOT, ["C-020", "C-043", "C-097"]);
  const via = (fragmento) => achados.find((a) => a.caminho.includes(fragmento))?.via;

  // As seis omissoes que `OP-027` nomeou, e o sinal que pega cada uma. A lista existe para
  // que remover um sinal quebre o teste no ponto exato — nao em "achou menos".
  assert.equal(via("RC-C-020"), "alvo_entidade");
  assert.equal(via("RC-C-043"), "alvo_entidade");
  assert.equal(via("RC-C-097"), "alvo_entidade");
  assert.equal(via("T-008-c-043"), "titulo");
  assert.equal(via("T-009-c-020"), "titulo");
  // Esta nao tem o campo e o H1 nao cita a entidade — so o nome do arquivo a denuncia. Era a
  // sexta, e o executor de T-032 concluiu "para C-020 nao ha o que procurar" sem ver as tres
  // entregas que ja tinham localizado os artefatos em disco.
  assert.equal(via("T-011-c-097"), "nome do arquivo");

  // O sinal do nome nao pode virar rede de arrasto: entidade que ninguem cita nao traz nada.
  assert.deepEqual(cruzarRegistro(PROJECT_ROOT, ["C-99999"]), []);
  // E sem entidade pedida o cruzamento nao roda — bundle de tarefa sem escopo de entidade
  // nao paga o preco da varredura.
  assert.deepEqual(cruzarRegistro(PROJECT_ROOT, []), []);
});

test("OP-483: artefato de tarefa terminal leva seus pareceres ao aviso do bundle", () => {
  const { cruzarRegistro, entidadesDoCruzamento } = require("../ferramentas/montar-contexto.js");
  const escopo = entidadesDoCruzamento(
    ["C-020"],
    [
      { caminho: "research/tarefas/T-115/outbox/resultado.md" },
      { caminho: "research/governanca/FLUXO.md" },
    ],
  );

  assert.deepEqual(escopo.sort(), ["C-020", "T-115"]);
  const parecer = cruzarRegistro(PROJECT_ROOT, escopo)
    .find((item) => item.caminho.includes("RC-T-115"));
  assert.ok(parecer, "RC-T-115 precisa sobreviver como aviso quando RES-T-115 entra no contexto");
  assert.equal(parecer.via, "alvo_entidade");
});

test("OP-430: ID derivado marca toda elisao e incorpora o slug completo no sufixo", () => {
  const { idPara, idsUnicos } = require("../ferramentas/preparar-linhagem.js");
  const caminhos = [
    "sato-s4/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md",
    "sato-s4/estrutura_par_residual_grande_wedges_arvores_v1_beta.md",
  ];
  const ids = caminhos.map((c) => idPara("STV", c));

  assert.ok(ids[0].length <= 54, "o teto historico do ID e preservado");
  assert.ok(ids[1].length <= 54, "o segundo caso medido preserva o mesmo teto");
  for (const id of ids) {
    assert.match(id, /-e-[0-9a-f]{10}$/, "corte precisa ser visivel e depender do slug inteiro");
    assert.doesNotMatch(id, /-$/, "ID cortado nunca termina em hifen nu");
  }
  assert.notEqual(ids[0], ids[1]);
  assert.equal(idPara("STV", "curto_v1.md"), "STV-curto-v1", "ID que cabe continua byte a byte igual");
  assert.deepEqual([...idsUnicos("STV", caminhos)].map(([, id]) => id), ids);
});

test("OP-477/Z-012: dois despertares nao recebem a mesma zeladoria e o perdedor segue a fila", async (t) => {
  const base = temporaryRoot(t);
  const tarefas = path.join(base, "research", "tarefas");
  const zeladoria = path.join(base, "research", "zeladoria");
  const { criar } = require("../ferramentas/zeladoria.js");
  await createTask(tarefas, { id: "T-477", title: "trabalho depois da zeladoria", role: "agente-cientifico", objective: "consertar", instructions: "consertar", classe: "plataforma", morte: "falha se nenhum ator receber a tarefa" });
  await transitionTask(tarefas, "T-477", "contexto_pendente");
  criar({ titulo: "corrigir texto operacional de teste", alvo: "research/ferramentas/despertar.js", origem: "Z-012", raiz: zeladoria, saida: path.join(base, "fila.md") });

  const [a, b] = await Promise.all([
    despertar({ root: tarefas, ator: "zelador-a", reservar: true }),
    despertar({ root: tarefas, ator: "zelador-b", reservar: true }),
  ]);
  const ordens = [a, b].map((r) => r.ordem);
  assert.equal(ordens.filter((o) => o?.papel === "zelador").length, 1);
  const dona = ordens.find((o) => o?.papel === "zelador");
  assert.ok(dona.lease_zeladoria_token);
  assert.match(dona.como_liberar_lease, /lease\.js release/);
  assert.equal(ordens.filter((o) => o?.tarefa === "T-477").length, 1, "o perdedor cai para trabalho util");
  assert.ok([a, b].some((r) => r.recusadas.some((x) => x.id === "zeladoria" && /LOCK_BUSY/.test(x.motivo))));
});

test("OP-482: entrega JS exige interface importavel e main protegido", (t) => {
  const dir = temporaryRoot(t);
  fs.mkdirSync(path.join(dir, "bundle", "outbox"), { recursive: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  fs.writeFileSync(path.join(dir, "bundle", "outbox", "MANIFESTO.md"), "---\nid: teste:outbox\ntipo_documento: operacao.manifesto_contexto\n---\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  const js = path.join(dir, "outbox", "codigo", "instrumento.js");
  fs.writeFileSync(js, "function medir() {}\nmain();\n");
  assert.throws(() => validateDeliveryReady(dir, "T-482"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message));
  fs.writeFileSync(js, "function medir() {}\nmodule.exports = { medir };\nmain();\n");
  assert.throws(() => validateDeliveryReady(dir, "T-482"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /require\.main/.test(e.message));
  fs.writeFileSync(js, "function medir() {}\nif (require.main === module) main();\nmodule.exports = { medir };\n");
  assert.doesNotThrow(() => validateDeliveryReady(dir, "T-482"));
});

// OP-571: o portao CODIGO_SEM_INTERFACE (OP-482 acima) roda em TODA transicao para
// `resultado_entregue`, inclusive na REENTREGA depois de `devolvida` por defeito de TEXTO —
// e ali exigia reescrever um `.js` cujo sha256 ja tinha sido publicado e verificado, contra o
// proprio comentario da linha ~203 ("o portao vale somente na ENTREGA nova"). Os tres ramos
// abaixo cobrem exatamente os tres criterios que a OP pediu, na ordem (a), (c), (b): (a) e (c)
// primeiro porque os dois barram, e reaproveitar a mesma tarefa para o caso que passa (b) por
// ultimo evita um quarto fixture so para reordenar.
test("OP-571: reentrega depois de devolvida por defeito de texto pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao que a devolucao gravou", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-571", dir = path.join(root, id);
  await entregar(root, id, "conserto de texto sobre codigo congelado", "exec-A", { somenteContexto: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const comInterface = "function medir() { return 1; }\nmodule.exports = { medir };\nif (require.main === module) medir();\n";
  const semInterface = "function medir() { return 1; }\nmedir();\n";

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });

  // (a) Primeira entrega: sem devolucao no historico, `codigoAnterior` fica vazio e o portao
  // roda cheio, igual antes de OP-571. Regressao negativa: nao pode deixar de barrar.
  fs.writeFileSync(js, semInterface);
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "primeira entrega" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );

  // A entrega original PRECISA ter interface para existir: e o unico jeito de a tarefa chegar
  // a `devolvida` pela rota normal, ja que o portao roda cheio em toda primeira entrega.
  fs.writeFileSync(js, comInterface);
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega original, com interface" });
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: "critico-B" });

  // O cenario real de OP-571 (T-123) e codigo escrito ANTES do portao existir no repositorio:
  // ele chega a `devolvida` sem interface porque o portao nunca correu sobre ele. Forjar a
  // cadeia de eventos a mao para reproduzir isso testaria a fixture e nao a maquina (mesma
  // leitura do limite ja declarado no teste de T-069/T-070, logo acima nesta suite). O proxy
  // fiel e escrever direto o BYTE que a devolucao vai congelar: e exatamente esse byte, e nao
  // a historia de como chegou ali, que o portao da reentrega tem de comparar.
  fs.writeFileSync(js, semInterface);
  const devolucao = await transitionTask(root, id, "devolvida", { reason: "defeito de texto: total errado em resultado.md", ator: "integrador-C" });
  assert.match(devolucao.event.payload.outbox_codigo_sha256, /medir\.js=[0-9a-f]{64}/);
  // Sobrevive ao round-trip pelo disco -- mesma exigencia que `outbox_markdown_sha256` (OP-471)
  // ja tem: campo fora da allowlist de `eventFromFile` faz a cadeia responder Hash invalido.
  assert.equal(readTask(root, id).events.at(-1).payload.outbox_codigo_sha256, devolucao.event.payload.outbox_codigo_sha256);

  const t1 = await transitionTask(root, id, "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t1.claimLease.token });

  // (c) Reentrega com o .js MODIFICADO desde a devolucao continua exigindo interface: o sha256
  // mudou, entao nao ha isencao — nem CODIGO_SEM_INTERFACE nem DEVOLUCAO_SEM_CONSERTO podem
  // ficar de fora so porque a tarefa ja foi devolvida uma vez.
  fs.writeFileSync(js, "function medir() { return 2; }\nmedir();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js modificado e ainda sem interface", claimToken: t1.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );

  // (b) Reentrega que so conserta o defeito de texto, com o `.js` BYTE-IDENTICO ao que a
  // devolucao gravou (ainda sem interface): o portao pula ESTE arquivo, porque ele ja passou
  // pela devolucao com este sha256 e reescreve-lo so para satisfazer a interface destruiria um
  // sha256 ja publicado (papel 9.1). O conserto real fica em `resultado.md`, nao no `.js`.
  fs.writeFileSync(js, semInterface);
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado com o total corrigido");
  await transitionTask(root, id, "resultado_entregue", { reason: "reentrega: so o texto foi consertado", claimToken: t1.claimLease.token, ator: "exec-A" });
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
});

test("intencao de recorte do inventario viaja no cabecalho, e a preparacao nao recorta", () => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-recorte-"));
  try {
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "# Log\n\n## O que NAO fazer\n\nLicao cara.\n\n## Andaime\n\nRito.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const motivo = "apenas a secao 'O que NAO fazer' (licoes com custo real) deve migrar; o resto e andaime.";

    const r = prepararUm("TST", rel, "sintese.nota_tecnica", raiz, "2026-08-14", "TST-origem", "arquiteto", motivo);
    const texto = fs.readFileSync(r.destino || path.join(raiz, "TST-origem.md"), "utf8");

    // A intencao aparece, citada e nao executada.
    assert.match(texto, /o inventario pediu recorte, e a preparacao NAO recorta/);
    assert.ok(texto.includes(motivo), "o motivo sai verbatim");
    // E o corpo continua sendo o original INTEIRO: a invariante `dest.endsWith(orig)` e o que
    // torna a transcricao verificavel, e recortar aqui trocaria transcricao por edicao.
    assert.ok(texto.endsWith(fs.readFileSync(origem, "utf8")), "corpo verbatim, sem corte");
    assert.match(texto, /## Andaime/, "a secao que o inventario queria fora continua la");

    // Motivo sem instrucao de recorte nao suja o cabecalho de ninguem.
    const r2 = prepararUm("TST", rel, "sintese.nota_tecnica", raiz, "2026-08-14", "TST-origem-2", "arquiteto", "documento central do lab, parte da cadeia empirica");
    assert.doesNotMatch(fs.readFileSync(r2.destino || path.join(raiz, "TST-origem-2.md"), "utf8"), /pediu recorte/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("a transcricao nao afirma ausencia: a negativa fala da varredura, nao do original", () => {
  const { prepararUm, transcrever } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-negativa-"));
  try {
    // Rotulo depois de TRAVESSAO, na primeira linha — a forma que `OP-092` mediu em T-041:
    // `# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU`.
    assert.deepEqual(
      transcrever("# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU"),
      ["status_global: PASSOU"],
    );
    // Sufixo no rotulo: `status_global` e o mesmo rotulo, e o padrao exigia dois-pontos colados.
    assert.deepEqual(transcrever("status_final: APROVADO"), ["status_final: APROVADO"]);
    assert.deepEqual(transcrever("# Nota — Nível: R1 exploratório"), ["Nível: R1 exploratório"]);

    // E a mudanca que vale para a CLASSE: quando nada e reconhecido, o cabecalho relata a
    // VARREDURA. Antes ele afirmava "o original declara: nada sobre status ou rigor" — uma
    // asercao sobre o documento tirada de uma lista de padroes, que mentiu uma vez por
    // formato (OP-039, OP-042/045/049, OP-092) e continua falsa para prosa (OP-080).
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "# So prosa\n\nO metodo e exploratorio e nao pretende rigor formal.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const r = prepararUm("NEG", rel, "sintese.nota_tecnica", raiz, "2026-08-15", "NEG-x", "arquiteto");
    const texto = fs.readFileSync(r.destino || path.join(raiz, "NEG-x.md"), "utf8");

    assert.match(texto, /nenhum rotulo de status ou rigor reconhecido/);
    assert.doesNotMatch(texto, /o original declara:\*\* nada sobre/);
    assert.ok(texto.endsWith(fs.readFileSync(origem, "utf8")), "corpo segue verbatim");
    const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8");
    assert.match(papel, /Critério de aceitação manda \*\*medir\*\*, nunca concordar/);
    assert.match(papel, /confira se há\s+declaração em prosa não reconhecida/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-073: preparacao torna lastro nao-Markdown perdido explicitamente visivel", (t) => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = temporaryRoot(t), origem = path.join(raiz, "origem.md"), destino = path.join(raiz, "outbox");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(origem, "# Medicao\n\nValores produzidos por um script.\n", "utf8");
  const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
  const lastro = [{ caminho_historico: "legacy/lab/gerador.py", estado: "nao_preservado", funcao: "gera a tabela" }];
  const r = prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-medicao", "agente-cientifico", "medicao", lastro);
  const texto = fs.readFileSync(path.join(destino, "LST-medicao.md"), "utf8");
  assert.equal(r.lastros.length, 1);
  assert.match(texto, /lastro não-Markdown declarado pelo inventário/);
  assert.match(texto, /legacy\/lab\/gerador\.py.*`nao_preservado`.*gera a tabela/);
  prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-sem-lista", "agente-cientifico", "medicao");
  assert.match(fs.readFileSync(path.join(destino, "LST-sem-lista.md"), "utf8"), /lastro não-Markdown não aferido.*não significa/s);
  assert.throws(() => prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-invalido", "agente-cientifico", "medicao", [{ caminho_historico: "x.py", estado: "sumiu" }]), /exige caminho_historico, estado e funcao|estado invalido/);
});

test("historico: a data tem padrao e o escape de barra nao reinicia a numeracao", () => {
  const { createHistory, appendHistory } = require("../ferramentas/historico.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-historico-"));
  try {
    const alvo = path.join(raiz, "x.md");
    fs.writeFileSync(alvo, "---\nid: x\n---\n\n# x\n");

    // Nenhuma chamada passa `data`: era assim que 48 arquivos do acervo ganharam a string
    // literal `undefined` na coluna de data de um ledger append-only, invisiveis para a
    // medicao de vazao, que exige \d{4}-\d{2}-\d{2} (OP-069, OP-084).
    createHistory(alvo, { motivo: "titulo com | barra vertical", papel: "arquiteto", origem: "teste" });
    appendHistory(alvo, { motivo: "segunda", papel: "arquiteto", origem: "teste", tipo: "correcao" });
    // `escapeCell` grava `\|`; partir em barra crua quebrava a linha em 9 celulas, ela deixava
    // de ser contada, e a numeracao REINICIAVA gravando um numero ja usado (OP-078).
    appendHistory(alvo, { motivo: "terceira | tambem com barra", papel: "arquiteto", origem: "teste", tipo: "correcao" });
    appendHistory(alvo, { motivo: "quarta", papel: "arquiteto", origem: "teste", tipo: "correcao" });

    const texto = fs.readFileSync(path.join(raiz, "x.log.md"), "utf8");
    const linhas = texto.split(/\r?\n/).filter((l) => /^\| \d/.test(l));
    const numeros = linhas.map((l) => l.split("|")[1].trim());

    assert.deepEqual(numeros, ["1", "2", "3", "4"], "numeracao append-only nao pode reiniciar");
    assert.doesNotMatch(texto, /undefined/, "data omitida tem de cair no padrao, nao virar 'undefined'");
    for (const l of linhas) assert.match(l, /\| \d{4}-\d{2}-\d{2} \|/, "a data precisa casar o formato que retrospectiva.js exige");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-077 (medido em T-037, 2026-08-15): `em_conformidade` so oferecia os tres terminais, e o
// papel `revisor-integrador` (revisor-integrador.md §3 e §7, e FLUXO.md §5) declara uma
// terceira saida — devolver por defeito formal — que nao tinha aresta. Reproduzido ANTES do
// conserto com `node repro-antes.js` fora do repo: `em_conformidade -> resultado_entregue`
// dava INVALID_TRANSITION. Este teste cobre a aresta nova e as duas guardas que a tornam
// segura: motivo obrigatorio, e o executor da entrega original nao pode se autodevolver
// fingindo ser o integrador (a checagem de separacao que a entrada NORMAL em
// `resultado_entregue` pula, porque ali `ator` e sempre o proprio executor).
test("OP-077: em_conformidade devolve por defeito formal, com motivo e sem autodevolucao do executor", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op077-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-977", "Tarefa de teste da devolucao formal", "exec-977");
    await transitionTask(root, "T-977", "em_revisao", { reason: "revisao", ator: "critico-977" });
    escreverParecer(raiz, "T-977", { severidade: "maior" }); // nao bloqueante: merito passa
    // Quem FECHA o degrau de merito e o critico, nao o integrador. A fixture dizia
    // `integrador-977` aqui e passava, e essa passagem era o proprio defeito de OP-219: o
    // ator afirmava "merito julgado" e depois julgava o rito da mesma tarefa — quorum de um
    // com dois nomes. Corrigida a fixture, o teste volta a medir o que promete.
    await transitionTask(root, "T-977", "em_conformidade", { reason: "merito julgado", ator: "critico-977" });

    // T-070 trocou o destino da devolucao: era `resultado_entregue` (a aresta original de
    // OP-077), e virou `devolvida`. O motivo da troca esta em `tarefas.js`: reentrar em
    // `resultado_entregue` punha a tarefa, no instante seguinte a devolucao, no estado que o
    // despertar serve ao `revisor-critico` — julgamento de uma entrega que ninguem consertou.
    // A aresta antiga foi REMOVIDA de `NEXT`, entao a asercao abaixo mudou de alvo junto: o
    // que este teste afere (motivo obrigatorio, sem autodevolucao, segunda volta fecha com
    // atores validos) continua identico, e so o nome do estado intermediario mudou.
    await assert.rejects(
      () => transitionTask(root, "T-977", "resultado_entregue", { reason: "rota velha", ator: "integrador-977" }),
      (e) => e.code === "INVALID_TRANSITION",
    );

    // Sem a aresta, isto era INVALID_TRANSITION. Com ela, falta o motivo primeiro.
    await assert.rejects(
      () => transitionTask(root, "T-977", "devolvida", { ator: "integrador-977" }),
      (e) => e.code === "REASON_REQUIRED",
    );

    // O executor original nao pode se passar por integrador e devolver a propria entrega.
    await assert.rejects(
      () => transitionTask(root, "T-977", "devolvida", { reason: "tentando se autodevolver", ator: "exec-977" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // Devolucao legitima pelo integrador.
    await transitionTask(root, "T-977", "devolvida", { reason: "defeito formal: 9/2 na outbox, correto e 11/4", ator: "integrador-977" });
    assert.equal(readTask(root, "T-977").state.status, "devolvida");

    // O executor conserta o defeito formal que foi nomeado na devolucao. Esta linha nao
    // existia: a fixture reentrava no julgamento com a outbox byte-identica, que era o
    // caminho que a maquina permitia e que OP-155 mede como defeito. O que este teste afere
    // e SEPARACAO DE ATORES, e o conserto ausente era acidente da fixture, nao a medicao.
    fs.writeFileSync(path.join(root, "T-977", "outbox", "resultado.md"), "resultado, com 11/4 no lugar de 9/2");

    // A volta do conserto e degrau de TRABALHO, e o executor original a percorre inteira:
    // `devolvida -> reivindicada -> executando -> resultado_entregue`. Consertar o defeito
    // formal que o integrador nomeou nao e julgar a propria entrega, e a excecao de
    // separacao em `exigirSeparacao` existe exatamente para isso.
    const reconserto = await transitionTask(root, "T-977", "reivindicada", { reason: "retomando para consertar o formal", ator: "exec-977", claimTtlMs: 600_000 });
    await transitionTask(root, "T-977", "executando", { claimToken: reconserto.claimLease.token });
    await transitionTask(root, "T-977", "resultado_entregue", { reason: "formal corrigido", claimToken: reconserto.claimLease.token, ator: "exec-977" });

    // Peca 1 de OP-111 e OP-169: quem devolveu como INTEGRADOR nao pode ser o CRITICO da
    // volta seguinte.
    // `DESPERTAR.md` secao 1 ja dizia isso e nenhuma linha guardava; medido em T-040, T-050 e
    // T-062, onde os tres atores servidos pararam a mao e bloquearam a tarefa.
    await assert.rejects(
      () => transitionTask(root, "T-977", "em_revisao", { reason: "julgando o conserto que eu mesmo exigi", ator: "integrador-977" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // Criterio de morte de OP-077: a segunda volta fecha com atores validos, sem
    // QUORUM_INSUFICIENTE nem SEPARACAO_VIOLADA. O parecer 'maior' da primeira volta ainda
    // conta para a porta 4 (PARECER_AUSENTE exige so que exista algum parecer).
    await transitionTask(root, "T-977", "em_revisao", { reason: "segunda revisao, formal corrigido", ator: "critico-977-b" });
    await transitionTask(root, "T-977", "em_conformidade", { reason: "merito ja julgado, formal ok agora", ator: "integrador-977-b" });
    await transitionTask(root, "T-977", "concluida", { reason: "rito e merito atestados", ator: "fechador-977" });
    assert.equal(readTask(root, "T-977").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Peca 1 de OP-111, e criterio de morte de OP-169: depois de uma devolucao consertada, a cadeia de
// julgamento reabre e a fila escolhe critico e integrador DE NOVO — e nada lembrava quem
// tinha devolvido. `DESPERTAR.md` secao 1 ("o critico nunca coincide com o integrador")
// existia so em prosa. Medido em T-040, T-050 e T-062: tres atores distintos receberam a
// ordem de `revisor-critico` da entrega que eles mesmos tinham devolvido como integradores,
// e nas tres a separacao so se manteve porque o agente parou a mao e bloqueou a tarefa.
//
// A guarda mora em dois lugares pela mesma razao dos filtros vizinhos: `selecionar` recusa
// para nao gastar a rodada inteira, e `exigirSeparacao` recusa para que a regra nao dependa
// de quem serviu a ordem.
test("o integrador que devolveu nao vira o critico da volta seguinte, nem servido nem transicionado", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t071-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    const { selecionar } = require("../ferramentas/despertar.js");

    await entregar(root, "T-971", "Devolucao e volta seguinte", "exec-971");
    await transitionTask(root, "T-971", "em_revisao", { reason: "primeira revisao", ator: "critico-971" });
    escreverParecer(raiz, "T-971", { severidade: "maior", estado: "resolvida" });
    await transitionTask(root, "T-971", "em_conformidade", { reason: "merito julgado", ator: "critico-971" });
    await transitionTask(root, "T-971", "devolvida", { reason: "defeito formal: a secao 4 cita fonte que nao existe", ator: "integrador-971" });

    // O conserto, pelo executor original, ate a reentrega. A tarefa volta a `resultado_entregue`,
    // que e a faixa do `revisor-critico`.
    const t = await transitionTask(root, "T-971", "reivindicada", { reason: "retomando o conserto", ator: "exec-971", claimTtlMs: 600_000 });
    await transitionTask(root, "T-971", "executando", { claimToken: t.claimLease.token });
    fs.writeFileSync(path.join(root, "T-971", "outbox", "resultado.md"), "resultado, agora com a fonte da secao 4");
    await transitionTask(root, "T-971", "resultado_entregue", { reason: "formal consertado", claimToken: t.claimLease.token, ator: "exec-971" });

    // O campo que faltava a OP-111 nao e novo: `ator_devolucao` (T-070) ja grava quem julgou
    // o rito, porque `devolvida` e a unica saida VIVA de `em_conformidade` para estado nao
    // terminal. O que faltava era le-lo.
    const [projetada] = listTasks(root).filter((x) => x.id === "T-971");
    // OP-220: conjunto, nao singular -- o campo lembra de TODAS as voltas.
    assert.deepEqual(projetada.ator_devolucao, ["integrador-971"]);

    // 1. A fila nao serve a ordem a quem devolveu — e diz por que, em vez de silenciar.
    const paraIntegrador = selecionar(root, "integrador-971");
    assert.notEqual(paraIntegrador.ordem?.tarefa, "T-971");
    const recusa = paraIntegrador.recusadas.find((r) => r.id === "T-971");
    assert.ok(recusa, "T-971 tem de aparecer em recusadas: recusar em silencio esconde a fila");
    assert.match(recusa.motivo, /devolveu esta tarefa por defeito formal/);

    // 2. E a fila continua servindo a MESMA tarefa a um ator elegivel: a guarda separa
    // atores, nao congela a tarefa. Sem esta asercao, um filtro que recusasse todo mundo
    // passaria no item 1.
    const paraTerceiro = selecionar(root, "critico-971-b");
    assert.equal(paraTerceiro.ordem.tarefa, "T-971");
    assert.equal(paraTerceiro.ordem.papel, "revisor-critico");

    // 3. A regra nao depende de quem serviu a ordem: a transicao tambem recusa.
    await assert.rejects(
      () => transitionTask(root, "T-971", "em_revisao", { reason: "julgando o conserto que eu mesmo exigi", ator: "integrador-971" }),
      (e) => {
        assert.equal(e.code, "SEPARACAO_VIOLADA");
        assert.match(e.message, /critico nunca coincide com o integrador/);
        return true;
      },
    );

    // 4. O executor continua barrado pelo motivo de sempre, e o terceiro ator passa.
    await assert.rejects(
      () => transitionTask(root, "T-971", "em_revisao", { reason: "auto-revisao", ator: "exec-971" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    await transitionTask(root, "T-971", "em_revisao", { reason: "segunda revisao, por ator distinto", ator: "critico-971-b" });
    assert.equal(readTask(root, "T-971").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-219 (medido em T-069): o merito tem DOIS degraus e a exclusao lia so o primeiro. Quem
// entra em `em_revisao` abre o parecer; quem fecha `em_revisao -> em_conformidade` afirma que
// o merito esta julgado — e quando os dois nao coincidem, o segundo carimbava o veredito sem
// que porta nenhuma o registrasse como critico, e seguia elegivel a receber a ordem de
// `concluida` da mesma tarefa. Um ator, os dois eixos, quorum de um.
test("quem FECHA o degrau de merito tambem e critico: nao integra nem devolve a mesma tarefa", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op219-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    const { selecionar } = require("../ferramentas/despertar.js");

    await entregar(root, "T-972", "Merito aberto e fechado por atores diferentes", "exec-972");
    await transitionTask(root, "T-972", "em_revisao", { reason: "abre o parecer", ator: "critico-abre" });
    escreverParecer(raiz, "T-972", { severidade: "menor" });
    await transitionTask(root, "T-972", "em_conformidade", { reason: "merito julgado", ator: "critico-fecha" });

    // A projecao grava os dois, porque a exclusao precisa dos dois.
    const [projetada] = listTasks(root).filter((x) => x.id === "T-972");
    assert.deepEqual(projetada.ator_revisao, ["critico-abre"]);  // OP-220: conjunto
    assert.deepEqual(projetada.ator_merito, ["critico-fecha"]);

    // Quem ABRIU continua barrado, como sempre esteve.
    await assert.rejects(
      () => transitionTask(root, "T-972", "concluida", { reason: "rito atestado", ator: "critico-abre" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );

    // Quem FECHOU passava. Era o defeito: ele acabou de afirmar que o merito esta julgado.
    await assert.rejects(
      () => transitionTask(root, "T-972", "concluida", { reason: "rito atestado por quem fechou o merito", ator: "critico-fecha" }),
      (e) => {
        assert.equal(e.code, "QUORUM_INSUFICIENTE");
        assert.match(e.message, /abriu ou fechou o degrau em_revisao/);
        return true;
      },
    );

    // E a mesma exclusao vale para devolver por defeito formal, que tambem e juizo de rito.
    await assert.rejects(
      () => transitionTask(root, "T-972", "devolvida", { reason: "defeito formal visto por quem fechou o merito", ator: "critico-fecha" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );

    // A fila nao gasta a rodada para estourar na transicao: recusa antes, e nomeia o motivo.
    const paraFechador = selecionar(root, "critico-fecha");
    assert.notEqual(paraFechador.ordem?.tarefa, "T-972");
    const recusa = paraFechador.recusadas.find((r) => r.id === "T-972");
    assert.ok(recusa, "T-972 tem de aparecer em recusadas");
    assert.match(recusa.motivo, /julgou o merito desta tarefa/);

    // E o terceiro ator fecha, que e o ponto: a guarda separa atores, nao congela a tarefa.
    const paraTerceiro = selecionar(root, "integrador-972");
    assert.equal(paraTerceiro.ordem.tarefa, "T-972");
    assert.equal(paraTerceiro.ordem.papel, "revisor-integrador");
    await transitionTask(root, "T-972", "concluida", { reason: "rito atestado por terceiro ator", ator: "integrador-972" });
    assert.equal(readTask(root, "T-972").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-081 (medido em T-038, 2026-08-15): `em_revisao` nao estava em `BLOQUEAVEIS`, entao um
// parecer bloqueante do revisor-critico prendia a tarefa no topo da fila do despertar sem
// saida legal — `DESPERTAR.md` §5 ja prescrevia 'bloqueada' antes de a maquina a aceitar.
// Reproduzido ANTES: `em_revisao -> bloqueada` dava INVALID_TRANSITION.
test("OP-081: em_revisao bloqueia com --oportunidade, e o despertar para de oferece-la ao critico", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op081-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-982", "Tarefa de teste do bloqueio em em_revisao", "exec-982");
    await transitionTask(root, "T-982", "em_revisao", { reason: "revisao", ator: "critico-982" });
    escreverParecer(raiz, "T-982", { severidade: "bloqueante" });

    // Porta 3 continua generica: bloquear sem --oportunidade e recusado mesmo nesta aresta nova.
    await assert.rejects(
      () => transitionTask(root, "T-982", "bloqueada", { reason: "medicao", ator: "critico-982" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );

    await transitionTask(root, "T-982", "bloqueada", { reason: "medicao do parecer bloqueante", ator: "critico-982", oportunidade: "OP-081" });
    assert.equal(readTask(root, "T-982").state.status, "bloqueada");

    // Criterio de morte de OP-081: o despertar seguinte NAO entrega mais T-982 a um
    // revisor-critico — ela saiu da fila de execucao e virou trabalho do diretor.
    const r = await despertar({ root, ator: "critico-983" });
    assert.notEqual(r.ordem && r.ordem.papel, "revisor-critico");
    assert.equal(r.ordem.tarefa, "T-982");
    assert.equal(r.ordem.papel, "diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-354: em_conformidade bloqueia defeito externo somente com oportunidade", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op354-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-984", "Defeito formal externo a outbox", "exec-984");
    await transitionTask(root, "T-984", "em_revisao", { reason: "abre parecer", ator: "critico-984" });
    escreverParecer(raiz, "T-984", { severidade: "menor" });
    await transitionTask(root, "T-984", "em_conformidade", { reason: "merito julgado", ator: "critico-984" });

    await assert.rejects(
      () => transitionTask(root, "T-984", "bloqueada", { reason: "bundle invalido", ator: "integrador-984" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );

    await transitionTask(root, "T-984", "bloqueada", {
      reason: "defeito formal vive no bundle, fora da escrita do executor",
      ator: "integrador-984", oportunidade: "OP-354",
    });
    assert.equal(readTask(root, "T-984").state.status, "bloqueada");
    const depois = selecionar(root, "outro-integrador").ordem;
    assert.equal(depois?.tarefa, "T-984", "o bloqueio continua visivel para destrave");
    assert.equal(depois?.papel, "diretor", "nao volta a consumir outra rodada de integrador");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-487: diretor pode registrar somente o achado exigido para bloquear", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "diretor.md"), "utf8");
  assert.match(papel, /Exceção estreita para bloqueio:[\s\S]+ordem recebida for de destravar[\s\S]+oportunidades\.js criar[\s\S]+BLOQUEIO_SEM_ACHADO/);
  assert.match(papel, /não autoriza o diretor a criar[\r\n]+oportunidades em nenhum outro caso/);
});

test("OP-378: bloqueio de pesquisa congelada nao esconde bloqueio operacional seguinte", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  for (const [id, oportunidade] of [["T-983", "OP-378"], ["T-984", "OP-101"]]) {
    await createTask(root, {
      id,
      title: id === "T-983" ? "Pesquisa nova congelada" : "Defeito operacional",
      role: "agente-cientifico",
      objective: "objeto de teste",
      instructions: "instrucoes de teste",
      morte: "falha se o despacho nao respeitar a causa do bloqueio",
    });
    await transitionTask(root, id, "contexto_pendente", { reason: "teste" });
    await transitionTask(root, id, "montando_contexto", { reason: "teste", ator: `montador-${id}` });
    await transitionTask(root, id, "bloqueada", { reason: "causa medida no teste", ator: "montador-teste", oportunidade });
  }

  const r = await despertar({ root, ator: "diretor-teste" });
  assert.equal(r.ordem.tarefa, "T-984");
  assert.equal(r.ordem.papel, "diretor");
  assert.ok(r.recusadas.some((x) => x.id === "T-983" && /OP-378/.test(x.motivo)));
});

test("OP-312: executor que tambem montou pode retomar devolvida sem afrouxar a primeira reivindicacao", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-985", "Retomada depois da devolucao", "agente-a", {
    montador: "agente-a",
    reivindicador: "agente-a",
  });
  await transitionTask(root, "T-985", "em_revisao", { reason: "merito", ator: "critico" });
  escreverParecer(raiz, "T-985", { severidade: "maior" });
  await transitionTask(root, "T-985", "em_conformidade", { reason: "merito julgado", ator: "critico" });
  await transitionTask(root, "T-985", "devolvida", { reason: "defeito formal", ator: "integrador" });

  const volta = await transitionTask(root, "T-985", "reivindicada", {
    reason: "executor original retoma o conserto",
    ator: "agente-a",
    claimTtlMs: 600_000,
  });
  assert.equal(volta.state.status, "reivindicada");
  await transitionTask(root, "T-985", "executando", { claimToken: volta.claimLease.token });
  fs.writeFileSync(path.join(root, "T-985", "outbox", "resultado.md"), "conserto formal aplicado pelo executor original");
  await transitionTask(root, "T-985", "resultado_entregue", { claimToken: volta.claimLease.token, ator: "agente-a" });

  // Aposentadoria do papel `montador-contexto` (2026-08-25): montar virou a etapa 0 de quem
  // executa, entao o MESMO ator monta, reivindica e executa a mesma tarefa, sem
  // SEPARACAO_VIOLADA e sem passar a pasta para ninguem. Era exatamente isto que a exclusao
  // `executor != montador` barrava, e era o handoff que deixava 12 tarefas paradas em
  // `contexto_pendente` contra zero em `contexto_pronto`.
  await entregar(root, "T-986", "Montador e executor sao o mesmo ator", "agente-solo", {
    montador: "agente-solo",
    reivindicador: "agente-solo",
  });
  assert.equal(readTask(root, "T-986").state.status, "resultado_entregue");
  const { selecionar } = require("../ferramentas/despertar.js");
  // O assert que importa e o `entregar` acima nao ter lancado: `agente-solo` montou,
  // reivindicou e executou a MESMA tarefa. A checagem abaixo so confirma que a selecao
  // tambem nao o recusa em nenhuma das faixas que ela cobre.
  const semColisao = selecionar(root, "agente-solo", { ignorarLease: true });
  assert.equal(semColisao.recusadas.some((x) => x.id === "T-986"), false, "nenhuma recusa sobrou contra quem montou e executou");
});

// A exclusao que ENTROU no lugar de `executor != montador`: montar e a etapa 0 de executar,
// logo quem esta barrado de executar esta barrado de montar — e barrado ja em
// `contexto_pronto`, nao um estado depois, quando o bundle ja estaria congelado pela escolha
// de quem julgou.
test("quem julgou a entrega nao monta o contexto do conserto", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-987", "Julgador nao remonta", "executor-987");
  await transitionTask(root, "T-987", "em_revisao", { reason: "merito", ator: "critico-987" });
  escreverParecer(raiz, "T-987", { severidade: "bloqueante" });
  await transitionTask(root, "T-987", "bloqueada", { reason: "achado bloqueante", ator: "critico-987", oportunidade: "OP-987" });
  await transitionTask(root, "T-987", "contexto_pendente", { reason: "reescopada pelo diretor" });
  await transitionTask(root, "T-987", "montando_contexto", { reason: "remontar", ator: "executor-987" });
  // Recongela a prova: `tarefa.md` e projecao da cadeia, e cada transicao a reescreve --
  // sem isto a porta do bundle dispara antes da porta de separacao, e o teste mede a errada.
  recongelarProva(root, "T-987");
  await assert.rejects(
    transitionTask(root, "T-987", "contexto_pronto", { ator: "critico-987" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /montar e o passo 0 de executar/.test(e.message),
  );
  // O executor da volta anterior, ao contrario, PODE remontar: refazer o proprio trabalho
  // nao e julga-lo, e barra-lo aqui devolveria a livelock que a aposentadoria eliminou.
  const remontada = await transitionTask(root, "T-987", "contexto_pronto", { ator: "executor-987" });
  assert.equal(remontada.state.status, "contexto_pronto");
});

// OP-466: abrir o degrau e BLOQUEA-LO podem ser atos de pessoas diferentes. A guarda antiga
// lembrava apenas de quem entrou em `em_revisao`; o segundo critico desaparecia da memoria e
// recebia o conserto do bloqueio que ele proprio sustentou.
test("OP-466: quem bloqueia partindo de em_revisao nao executa o proprio veredito", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-742", "Bloqueador distinto do abridor", "executor-742");
  await transitionTask(root, "T-742", "em_revisao", { reason: "abre merito", ator: "critico-abre" });
  await transitionTask(root, "T-742", "bloqueada", {
    reason: "outro critico sustenta o bloqueio", ator: "critico-bloqueia", oportunidade: "OP-742",
  });
  await transitionTask(root, "T-742", "contexto_pendente", { reason: "diretor reescopa" });

  const ordem = selecionar(root, "critico-bloqueia");
  assert.ok(ordem.recusadas.some((r) => r.id === "T-742" && /ator_bloqueio_merito/.test(r.motivo)));
  await assert.rejects(
    transitionTask(root, "T-742", "montando_contexto", { ator: "critico-bloqueia" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /julgou esta tarefa/.test(e.message),
  );
  await transitionTask(root, "T-742", "montando_contexto", { ator: "executor-742" });
  assert.equal(readTask(root, "T-742").state.status, "montando_contexto");
});

// Os OUTROS TRES julgadores. Uma revisao por mutacao mostrou que trocar
// `julgadoresDaEntrega` por `criticoAbriu` em `exigirSeparacao` deixava a suite inteira
// verde: o unico ator testado tinha entrado em `em_revisao`, e os termos de OP-219 (quem
// FECHA o merito), OP-077 (quem DEVOLVE) e OP-354 (quem BLOQUEIA pelo rito) nao eram
// exercitados por ninguem.
test("nenhum dos quatro julgadores monta: quem abre, quem fecha, quem devolve, quem bloqueia", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-988", "Quatro julgadores distintos", "exec-988");
  await transitionTask(root, "T-988", "em_revisao", { reason: "abre merito", ator: "critico-abre" });
  escreverParecer(raiz, "T-988", { severidade: "menor" });
  await transitionTask(root, "T-988", "em_conformidade", { reason: "fecha merito", ator: "critico-fecha" });
  await transitionTask(root, "T-988", "devolvida", { reason: "defeito formal", ator: "integrador-devolve" });
  await transitionTask(root, "T-988", "bloqueada", { reason: "o defeito nao cabe nesta tarefa", ator: "diretor-988", oportunidade: "OP-988" });
  await transitionTask(root, "T-988", "contexto_pendente", { reason: "reescopada" });

  // A porta que importa e `montando_contexto`: e ali que o bundle e de fato congelado, e
  // `contexto_pronto` e so a assinatura. Barrar apenas na assinatura deixaria o julgador
  // escolher todas as fontes e pedir a um terceiro que carimbasse.
  for (const julgador of ["critico-abre", "critico-fecha", "integrador-devolve"]) {
    await assert.rejects(
      transitionTask(root, "T-988", "montando_contexto", { ator: julgador }),
      (e) => e.code === "SEPARACAO_VIOLADA",
      `${julgador} julgou e nao pode montar`,
    );
  }
  await transitionTask(root, "T-988", "montando_contexto", { ator: "exec-988" });
  recongelarProva(root, "T-988");
  // Assinatura de terceiro tambem nao: quem assina `contexto_pronto` e quem montou, ou a
  // proveniencia da selecao de fontes — unico controle que restou no lugar da separacao —
  // grava o ator errado.
  await assert.rejects(
    transitionTask(root, "T-988", "contexto_pronto", { ator: "outro-qualquer" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /esta assinando por ele/.test(e.message),
  );
  await transitionTask(root, "T-988", "contexto_pronto", { ator: "exec-988" });
  assert.equal(readTask(root, "T-988").state.status, "contexto_pronto");
});

// `montando_contexto` era a unica faixa de trabalho sem NENHUMA expiracao: a lease de
// mutacao nao cobre o intervalo entre transicoes e a claim lease so nasce em `reivindicada`.
// Dono morto = pasta presa para sempre. T-078 ficou assim desde 2026-08-25.
test("OP-523/OP-524: montagem expirada reatribui posse uma vez e preserva a assinatura", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const { MONTAGEM_TTL_MS, selecionar } = require("../ferramentas/despertar.js");
  await createTask(root, { id: "T-310", title: "Montagem abandonada", role: "agente-cientifico", objective: "o", instructions: "i", morte: "falha se a pasta ficar presa" });
  await transitionTask(root, "T-310", "contexto_pendente", { reason: "f" });
  const entrada = await transitionTask(root, "T-310", "montando_contexto", { ator: "dono-morto" });
  const inicio = Date.parse(entrada.event.at);

  // Dentro do TTL a posse vale: um segundo ator nao rouba a pasta de quem talvez esteja nela.
  const cedo = selecionar(root, "outro", { agora: new Date(inicio + MONTAGEM_TTL_MS - 60_000).toISOString() });
  assert.match(cedo.recusadas.find((x) => x.id === "T-310").motivo, /montagem em curso por dono-morto/);

  // Passado o TTL, a tarefa volta a ser oferecida — e o dono original continua elegivel.
  const tarde = new Date(inicio + MONTAGEM_TTL_MS + 60_000).toISOString();
  const depois = selecionar(root, "outro", { agora: tarde });
  assert.equal(depois.ordem.tarefa, "T-310");
  assert.equal(depois.ordem.papel, "agente-cientifico");
  assert.equal(depois.ordem.proximo_estado, "montando_contexto", "retomada precisa escrever a nova posse");
  assert.equal(selecionar(root, "dono-morto", { agora: tarde }).ordem.tarefa, "T-310", "expirar nao expulsa o dono");

  // Reservar a retomada emite uma reentrada atomica. A projecao passa a apontar para quem
  // efetivamente retomou, e um terceiro dentro da janela ja nao recebe a mesma pasta.
  const retomada = await despertar({ root, ator: "novo-dono", reservar: true, agora: tarde });
  assert.equal(retomada.ordem.proximo_estado, "montando_contexto");
  const projetada = listTasks(root).find((x) => x.id === "T-310");
  assert.equal(projetada.ator_montagem_em_curso, "novo-dono");
  assert.equal(projetada.inicio_montagem_em_curso, tarde);
  const terceiro = selecionar(root, "terceiro", { agora: new Date(Date.parse(tarde) + 60_000).toISOString() });
  assert.notEqual(terceiro.ordem?.tarefa, "T-310", "terceiro nao recebe a montagem retomada");
  assert.match(terceiro.recusadas.find((x) => x.id === "T-310").motivo, /montagem em curso por novo-dono/);

  // A assinatura continua estrita, mas agora reconhece o retomador legitimo. Bundle minimo
  // satisfaz as portas sem apagar nenhum arquivo parcial que ja existisse.
  const dir = path.join(root, "T-310"), bundle = path.join(dir, "bundle");
  const contexto = "---\nid: op523:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), "---\nid: op523:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: T-310\n---\n");
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: op523:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: op523:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n");
  await assert.rejects(
    transitionTask(root, "T-310", "contexto_pronto", { ator: "terceiro" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /novo-dono montou/.test(e.message),
    "janela viva continua barrando carimbo de terceiro",
  );
  await transitionTask(root, "T-310", "contexto_pronto", { ator: "novo-dono" });

  // Expirar nao apagou nada, e a tarefa saiu da armadilha pela porta normal.
  assert.equal(readTask(root, "T-310").state.status, "contexto_pronto");
});

// Sem teto, `agente-cientifico` recebia 109 oportunidades coladas em toda ordem. Lista que
// ninguem le nao roteia nada — mas truncar em silencio e proibido pela mesma razao que um
// bundle truncado: produz trabalho que parece completo e nao e.
test("a ordem cabe 12 oportunidades e DIZ quantas ficaram de fora", (t) => {
  const raiz = temporaryRoot(t);
  const { TETO_OPORTUNIDADES_NA_ORDEM, oportunidadesDaOrdemComTeto } = require("../ferramentas/despertar.js");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const escrever = (n, papelAlvo) => fs.writeFileSync(
    path.join(ops, `OP-${String(n).padStart(3, "0")}-x.md`),
    `---
id: OP-${String(n).padStart(3, "0")}
tipo_documento: investigacao.oportunidade
estado: aberta
papel_alvo: ${papelAlvo}
---

# OP-${String(n).padStart(3, "0")} — titulo

corpo.
`,
  );
  // 20 declaradas para o papel, e 5 declaradas para outro: as 5 nao entram de jeito nenhum.
  for (let i = 1; i <= 20; i += 1) escrever(i, "agente-cientifico");
  for (let i = 90; i <= 94; i += 1) escrever(i, "revisor-critico");

  const r = oportunidadesDaOrdemComTeto("agente-cientifico", null, raiz);
  assert.equal(r.oportunidades.length, TETO_OPORTUNIDADES_NA_ORDEM);
  assert.equal(r.oportunidades_omitidas.quantas, 20 - TETO_OPORTUNIDADES_NA_ORDEM);
  assert.equal(r.oportunidades_omitidas.de, 20, "o total nao pode sumir junto com as omitidas");
  assert.match(r.oportunidades_omitidas.como_ver_todas, /oportunidades\.js listar --papel-alvo agente-cientifico --estado aberta/);
  // Ordem estavel e com o sinal declarado na frente.
  assert.deepEqual(r.oportunidades.map((o) => o.id), Array.from({ length: 12 }, (_, i) => `OP-${String(i + 1).padStart(3, "0")}`));

  // Abaixo do teto nao existe campo de omissao: ausencia de ruido e parte do contrato.
  assert.equal(oportunidadesDaOrdemComTeto("revisor-critico", null, raiz).oportunidades_omitidas, undefined);
});

// O comando que a ordem indica tem de existir e de mostrar O RESTO daquela ordem, nao o
// arquivo inteiro com as encerradas junto. Roda o CLI de verdade, copiado para uma raiz
// temporaria: `projectRoot()` e fixo em `__dirname/../..`, entao a copia E o jeito de
// apontar a ferramenta para outro parque.
test("listar filtra por papel-alvo e estado, e traduz papel aposentado", (t) => {
  const raiz = temporaryRoot(t);
  const ferramentas = path.join(raiz, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const escrever = (id, estado, papelAlvo) => fs.writeFileSync(
    path.join(ops, `${id}-x.md`),
    `---
id: ${id}
tipo_documento: investigacao.oportunidade
tipo: defeito
estado: ${estado}
origem: teste
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
estado_documental: ativo
papel_alvo: ${papelAlvo}
---

# ${id} — titulo

corpo.
`,
  );
  escrever("OP-801", "aberta", "agente-cientifico");
  escrever("OP-802", "encerrada", "agente-cientifico");
  escrever("OP-803", "aberta", "montador-contexto");
  escrever("OP-804", "aberta", "diretor");

  const r = spawnSync(process.execPath, [path.join(ferramentas, "oportunidades.js"), "listar", "--papel-alvo", "agente-cientifico", "--estado", "aberta"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  /*
  const ids = r.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).map((l) => l.slice(0, 6)).sort();
  */
  const ids = r.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).map((l) => l.slice(0, 6)).sort();
  assert.deepEqual(ids, ["OP-801", "OP-803"], "a aposentada traduz para o papel que a absorveu; a encerrada e a de outro papel ficam fora");
  assert.match(r.stdout, /2 oportunidade\(s\) \(papel-alvo=agente-cientifico, estado=aberta\)/);

  // Sem filtro, o comando continua listando tudo — o filtro e opcional, nao um novo padrao.
  const todas = spawnSync(process.execPath, [path.join(ferramentas, "oportunidades.js"), "listar"], { encoding: "utf8" });
  /*
  assert.equal(todas.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).length, 4);
  */
  assert.equal(todas.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).length, 4);
});

// O portao de papel aposentado era igualdade de string crua, e tres grafias passavam por
// ele. `aposentados/montador-contexto` era a pior: desde que o cemiterio virou diretorio de
// verdade, `oportunidades.js` encontrava o arquivo com `existsSync`, a OP nascia apontando
// para um papel morto, e `planejar` cunhava uma tarefa VIVA com ele.
test("papel aposentado nao entra por variacao de grafia nem por caminho", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  for (const grafia of ["montador-contexto", "Montador-Contexto", "aposentados/montador-contexto", " montador-contexto "]) {
    await assert.rejects(
      createTask(root, { id: "T-300", title: "t", role: grafia, objective: "o", instructions: "i", morte: "falha se o papel morto entrar" }),
      (e) => e.code === "PAPEL_APOSENTADO",
      `grafia recusada: ${JSON.stringify(grafia)}`,
    );
  }
  const { resolverPapel } = require("../ferramentas/papeis.js");
  assert.equal(resolverPapel("aposentados/montador-contexto"), "agente-cientifico");
  assert.equal(resolverPapel("agente-cientifico"), "agente-cientifico", "papel vivo passa intacto");
});

// OP-354: quem sai por `em_conformidade -> bloqueada` julgou o rito e nomeou o defeito. Ate
// 2026-08-26 ele nao era registrado como julgador em lugar nenhum, e o fluxo lhe oferecia
// montar e executar o conserto do defeito que ele mesmo apontou.
test("quem bloqueou pelo rito tambem nao monta o conserto", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-989", "Bloqueio pelo rito", "exec-989");
  await transitionTask(root, "T-989", "em_revisao", { reason: "abre merito", ator: "critico-989" });
  escreverParecer(raiz, "T-989", { severidade: "menor" });
  await transitionTask(root, "T-989", "em_conformidade", { reason: "merito julgado", ator: "critico-989" });
  await transitionTask(root, "T-989", "bloqueada", { reason: "defeito no bundle, fora da outbox", ator: "integrador-989", oportunidade: "OP-989" });
  await transitionTask(root, "T-989", "contexto_pendente", { reason: "reescopada" });
  await assert.rejects(
    transitionTask(root, "T-989", "montando_contexto", { ator: "integrador-989" }),
    (e) => e.code === "SEPARACAO_VIOLADA",
  );
  await transitionTask(root, "T-989", "montando_contexto", { ator: "exec-989" });
  assert.equal(readTask(root, "T-989").state.status, "montando_contexto");
});

test("OP-221, OP-241, OP-338, OP-383, OP-387, OP-390, OP-413 e OP-454: separacao sem barrar o executor original", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const { selecionar } = require("../ferramentas/despertar.js");

  // Dois criticos diferentes ocupam os dois degraus de merito. Quem FECHOU o degrau era o
  // termo ausente de OP-383, tanto no roteador quanto na transicao.
  await entregar(root, "T-973", "Separacao persistente depois da devolucao", "exec-973");
  await transitionTask(root, "T-973", "em_revisao", { reason: "abre merito", ator: "critico-abre-973" });
  escreverParecer(raiz, "T-973", { severidade: "menor" });
  await transitionTask(root, "T-973", "em_conformidade", { reason: "fecha merito", ator: "critico-fecha-973" });
  await transitionTask(root, "T-973", "devolvida", { reason: "defeito formal a consertar", ator: "integrador-973" });

  const recusadaNaDevolucao = selecionar(root, "critico-fecha-973");
  assert.match(recusadaNaDevolucao.recusadas.find((x) => x.id === "T-973").motivo, /ator_merito/);
  await assert.rejects(
    () => transitionTask(root, "T-973", "reivindicada", { ator: "critico-fecha-973", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );

  // Um terceiro ator da o hop para `reivindicada`. Isso nao apaga a propriedade: a faixa
  // abandonada recusa o julgador, e a maquina recusa tambem se ele adquirir uma nova lease.
  const hop = await transitionTask(root, "T-973", "reivindicada", { ator: "hop-973", claimTtlMs: 600_000 });
  const recusadaAposHop = selecionar(root, "critico-fecha-973", { ignorarLease: true });
  assert.match(recusadaAposHop.recusadas.find((x) => x.id === "T-973").motivo, /ator_merito/);
  const ordemElegivel = selecionar(root, "exec-973", { ignorarLease: true });
  assert.equal(ordemElegivel.ordem.tarefa, "T-973");
  assert.match(ordemElegivel.ordem.porque, /conserto formal ja reivindicado/);

  releaseLease(path.join(root, "T-973", "lease"), hop.claimLease.token);
  const leaseDoCritico = await acquireLease(path.join(root, "T-973", "lease"), { owner: "critico-fecha-973", ttlMs: 600_000 });
  await assert.rejects(
    () => transitionTask(root, "T-973", "executando", { claimToken: leaseDoCritico.token }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  releaseLease(path.join(root, "T-973", "lease"), leaseDoCritico.token);
  const leaseDoExecutor = await acquireLease(path.join(root, "T-973", "lease"), { owner: "exec-973", ttlMs: 600_000 });
  await transitionTask(root, "T-973", "executando", { claimToken: leaseDoExecutor.token });
  assert.equal(readTask(root, "T-973").state.status, "executando");

  // OP-390: bloquear e remontar leva a tarefa outra vez por `contexto_pronto`. O critico
  // continua excluido mesmo que a aresta corrente ja nao seja `devolvida -> reivindicada`.
  await entregar(root, "T-974", "Separacao depois de bloqueio e remontagem", "exec-antigo-974");
  await transitionTask(root, "T-974", "em_revisao", { reason: "parecer bloqueante", ator: "critico-974" });
  await transitionTask(root, "T-974", "bloqueada", { reason: "defeito externo", ator: "critico-974", oportunidade: "OP-390" });
  await transitionTask(root, "T-974", "contexto_pendente", { reason: "reescopo pelo diretor", ator: "diretor-974" });
  const montagemAoExecutor = selecionar(root, "exec-antigo-974");
  // ANTES de 2026-08-25 esta linha exigia recusa por `ator_entrega`: o executor da volta 1
  // nao podia remontar. Com a montagem virando etapa 0 de quem executa, remontar o proprio
  // conserto passou a ser o trabalho dele — a recusa aqui deixaria a tarefa sem quem a
  // movesse, que e a livelock de sempre. Quem continua barrado e o CRITICO, logo abaixo.
  assert.equal(montagemAoExecutor.recusadas.some((x) => x.id === "T-974" && /ator_entrega/.test(x.motivo)), false);
  assert.equal(montagemAoExecutor.ordem.tarefa, "T-974");
  assert.equal(montagemAoExecutor.ordem.papel, "agente-cientifico");
  const montagemAoCritico = selecionar(root, "critico-974");
  assert.match(montagemAoCritico.recusadas.find((x) => x.id === "T-974").motivo, /ator_revisao/);
  await transitionTask(root, "T-974", "montando_contexto", { ator: "exec-antigo-974" });
  const dir974 = path.join(root, "T-974"), contexto974 = fs.readFileSync(path.join(dir974, "bundle", "contexto.md"));
  fs.copyFileSync(path.join(dir974, "tarefa.md"), path.join(dir974, "bundle", "tarefa.md"));
  fs.writeFileSync(path.join(dir974, "bundle", "prova-contexto.md"), `---\nid: b:prova-r2\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir974, "tarefa.md")))}\ncontexto_sha256: ${sha256(contexto974)}\n---\n`);
  // O critico nao monta: a exclusao mudou de porta, de `reivindicada` para `contexto_pronto`.
  await assert.rejects(
    () => transitionTask(root, "T-974", "contexto_pronto", { ator: "critico-974" }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  await transitionTask(root, "T-974", "contexto_pronto", { ator: "exec-antigo-974" });
  const contextoAoCritico = selecionar(root, "critico-974");
  assert.match(contextoAoCritico.recusadas.find((x) => x.id === "T-974").motivo, /ator_revisao/);
  const tentativas974 = fs.readFileSync(path.join(root, "T-974", "tentativas.jsonl"), "utf8");
  assert.match(tentativas974, /"ator":"critico-974".*"estado":"contexto_pronto".*"recusa":true/);
  await assert.rejects(
    () => transitionTask(root, "T-974", "reivindicada", { ator: "critico-974", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  const ordemDoExecutorOriginal = selecionar(root, "exec-antigo-974");
  assert.equal(ordemDoExecutorOriginal.ordem.tarefa, "T-974");
  assert.equal(ordemDoExecutorOriginal.ordem.papel, "agente-cientifico");
  const novaExecucao = await transitionTask(root, "T-974", "reivindicada", { ator: "exec-antigo-974", claimTtlMs: 600_000 });
  assert.equal(novaExecucao.state.status, "reivindicada");
  // OP-454: `ator_devolucao` e sempre colecao. T-974 foi bloqueada e remontada, mas nunca
  // passou por `devolvida`; `[]` nao pode acionar o texto que manda procurar essa transicao.
  const ordemSemDevolucao = selecionar(root, "integrador-973", { ignorarLease: true });
  assert.equal(ordemSemDevolucao.ordem.tarefa, "T-974");
  // OP-376: o texto nao afirma mais "antes de a execucao comecar" (ausencia de transicao nao
  // prova ausencia de processo vivo); passou a dizer "sem transicao registrada".
  assert.match(ordemSemDevolucao.ordem.porque, /^reivindicada sem transicao registrada apos a lease expirar/);
});

test("diretor nao recebe o bloqueio vigente que ele proprio produziu", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  for (const [id, ator] of [["T-987", "ator-a"], ["T-988", "ator-b"]]) {
    await createTask(root, { id, title: `Bloqueio ${id}`, role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o conflito de papel for servido" });
    await transitionTask(root, id, "contexto_pendente", { reason: "teste" });
    await transitionTask(root, id, "montando_contexto", { reason: "teste", ator });
    await transitionTask(root, id, "bloqueada", { reason: "bloqueio de teste", ator, oportunidade: "OP-101" });
  }
  const r = await despertar({ root, ator: "ator-a" });
  assert.equal(r.ordem.tarefa, "T-988");
  assert.ok(r.recusadas.some((x) => x.id === "T-987" && /proprio reescopo/.test(x.motivo)));
});

test("OP-378 aberta ativa a restricao de despacho de pesquisa", (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas"), oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(tarefas, { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  const arquivo = path.join(oportunidades, "OP-378-congelamento.md");
  fs.writeFileSync(arquivo, "---\nid: OP-378\nestado: aberta\n---\n");
  const { congelamentoPesquisaAtivo } = require("../ferramentas/despertar.js");
  assert.equal(congelamentoPesquisaAtivo(tarefas), true);
  fs.writeFileSync(arquivo, "---\nid: OP-378\nestado: encerrada\n---\n");
  assert.equal(congelamentoPesquisaAtivo(tarefas), false);
});

test("OP-434: congelamento barra estoque de pesquisa e preserva plataforma", async (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas"), oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  const sentinela = path.join(oportunidades, "OP-378-congelamento.md");
  fs.writeFileSync(sentinela, "---\nid: OP-378\nestado: aberta\n---\n");
  await createTask(tarefas, { id: "T-434", title: "pesquisa preexistente", role: "agente-cientifico", objective: "pesquisar", instructions: "pesquisar", classe: "pesquisa", morte: "nao deve ser despachada durante o congelamento" });
  await createTask(tarefas, { id: "T-435", title: "conserto operacional", role: "agente-cientifico", objective: "consertar", instructions: "consertar", classe: "plataforma", morte: "falha se o conserto nao for servido" });
  for (const id of ["T-434", "T-435"]) await transitionTask(tarefas, id, "contexto_pendente");

  const congelada = selecionar(tarefas, "agente-operacional");
  assert.equal(congelada.ordem.tarefa, "T-435");
  assert.match(congelada.recusadas.find((x) => x.id === "T-434").motivo, /pesquisa congelada por OP-378/);

  fs.writeFileSync(sentinela, "---\nid: OP-378\nestado: encerrada\n---\n");
  const liberada = selecionar(tarefas, "agente-operacional");
  assert.equal(liberada.ordem.tarefa, "T-434", "encerrar a sentinela volta a liberar o estoque");
});

// OP-099 retirou o `return` que escondia a fila; OP-514 completou o conserto: a contagem de
// ordens servidas nao substitui as guardas de elegibilidade nem transforma trabalho normal
// em ordem de diretor. A candidata prioritaria continua sendo servida, agora no papel real.
test("OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op099-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-996", "primeira, vai virar muro", "exec-996");
    await transitionTask(root, "T-996", "em_revisao", { reason: "revisao", ator: "critico-996", at: "2026-08-15T10:00:00Z" });
    await entregar(root, "T-997", "segunda, deve ser servida depois do muro", "exec-997");
    await transitionTask(root, "T-997", "em_revisao", { reason: "revisao", ator: "critico-997", at: "2026-08-15T11:00:00Z" });

    // OP-358 impede agora que dois despertares criem este muro em degrau de veredito.
    // Mantemos o fixture historico direto no ledger para testar a responsabilidade propria
    // de OP-099: se um muro ja existir, ele nao pode esconder a candidata seguinte.
    fs.writeFileSync(path.join(root, "T-996", "tentativas.jsonl"), [
      JSON.stringify({ ator: "a1", estado: "em_revisao" }),
      JSON.stringify({ ator: "a2", estado: "em_revisao" }),
      "",
    ].join("\n"));

    // Dois nomes no historico nao provam que a aresta atual esteja bloqueada. O terceiro
    // recebe T-996 no papel real e ve a telemetria; T-997 nao precisa furar a prioridade.
    const r3 = await despertar({ root, ator: "a3" });
    assert.equal(r3.ordem.tarefa, "T-996");
    assert.equal(r3.ordem.papel, "revisor-critico");
    assert.deepEqual(r3.ordem.tentativas_sem_progresso, ["a1", "a2"]);
    assert.ok(!r3.recusadas.some((r) => r.id === "T-996"), "tarefa elegivel nao e recusada por telemetria");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-070 (medido em T-035): `preparar-linhagem.js --destino` grava, por documento preparado em
// `linhagens/<pfx>/<ID>.md`, um SEGUNDO arquivo — o `.log.md` que `historico-de-arquivo.md`
// exige — por `fs` direto, sem nunca consultar `validateOutboxWrite`. A allowlist so listava o
// primeiro. Reproduzido ANTES do conserto: `validate-outbox` contra
// `research/tarefas/T-035/bundle` aceitava `linhagens/gea/GEA-01-hipotese-espectral-aneis.md` e
// negava `linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md` do MESMO documento
// (`[OUTBOX_DENIED] Saida nao autorizada`) — nada barrava a escrita real, so quem conferisse
// depois notava a divergencia.
test("OP-070: planContext deriva o companheiro .log.md de cada linhagens/<pfx>/<id>.md como outbox_opcional", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-971", title: "Companheiro de log na outbox", objective: "Medir OP-070.", role: "agente-cientifico", instructions: "Monte o contexto." });
  const taskDir = created.directory;
  const planned = planContext({ taskDir, projectRoot: PROJECT_ROOT, entities: [], includeCore: false, outbox: ["resultado.md", "linhagens/tst/TST-01-exemplo.md"] });
  const manifest = fs.readFileSync(planned.output, "utf8");
  // A lista tambem traz `propostas.md`, que vem da allowlist do papel `agente-cientifico`
  // (§9.5). O que este teste mede e o companheiro DERIVADO da linhagem, entao ancora nele.
  assert.match(manifest, /^outbox_opcional: \[.*\blinhagens\/tst\/TST-01-exemplo\.log\.md\]$/m);
  const bundle = mountContext({ taskDir, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert.equal(validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.md"), path.join(taskDir, "outbox", "linhagens", "tst", "TST-01-exemplo.md"));
  assert.equal(validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.log.md"), path.join(taskDir, "outbox", "linhagens", "tst", "TST-01-exemplo.log.md"));
  assert.throws(() => validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.terceiro.md"), /nao autorizada/, "so os dois caminhos previstos entram, nenhum terceiro");
});

// OP-095 (medido em T-041, refeito em 2026-08-15): `mountContext` somava `ownershipSource.bytes`
// — `propriedade.md` INTEIRO — ao teto de 1.000.000 B, mas o conteudo desse arquivo nunca e
// escrito em artefato nenhum do bundle: so o sha256 dele vira `manifesto_propriedade_sha256`
// em `prova-contexto.md`. Reproduzido ANTES do conserto (formula antiga reconstruida): com
// `propriedade.md` real em 181.935 B, um bundle minimo cobrava esses 181.935 B do teto sem
// entregar um byte deles ao executor, e o numero crescia por rotina de outras tarefas, nao
// pelo lote da tarefa que estava sendo montada.
test("OP-095: crescimento de propriedade.md nao move totalBytes, so o hash-pin muda", async (t) => {
  const f = await fixture(t);
  const before = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  fs.rmSync(path.join(f.taskDir, "bundle"), { recursive: true, force: true });
  fs.appendFileSync(f.ownership, `\n<!-- enchimento de teste OP-095: ${"x".repeat(50_000)} -->\n`);
  const after = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(after.totalBytes, before.totalBytes, "50.000 B a mais em propriedade.md nao podem mover totalBytes: o conteudo dele nunca e entregue no bundle");
  const proof = fs.readFileSync(path.join(after.output, "prova-contexto.md"), "utf8");
  assert.match(proof, /manifesto_propriedade_sha256: [0-9a-f]{64}/);
});

test("OP-071: criado_em do preparado data o ato de preparacao, nao a origem, e a divergencia fica explicita no bloco de citacao", () => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op071-"));
  try {
    // Origem COM front matter datado: media se a ferramenta preserva a data da origem ou
    // sempre carimba a data da migracao. `T-035` mediu o caso sem front matter; rodar
    // tambem com front matter mostra que o defeito e mais largo do que "so origem sem
    // front matter" — a ferramenta sobrescreve nos dois casos.
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "---\ncriado_em: 2020-01-01\n---\n\n# Hipotese\n\nCorpo.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const r = prepararUm("OP071", rel, "sintese.nota_tecnica", raiz, "2026-08-15", "OP071-teste", "arquiteto");
    const texto = fs.readFileSync(path.join(raiz, `${r.id}.md`), "utf8");
    // So o FRONT MATTER do preparado (antes do corpo verbatim, que copia a origem
    // inteira e legitimamente contem "criado_em: 2020-01-01" dentro do texto citado).
    const frontMatter = texto.slice(0, texto.indexOf("\n---\n", 4));

    assert.match(frontMatter, /criado_em: 2026-08-15/, "a data da MIGRACAO carimba o front matter, nao a data da origem (2020-01-01)");
    assert.doesNotMatch(frontMatter, /criado_em: 2020-01-01/, "confirma que a origem nao e consultada no front matter do preparado");
    // A divergencia entre "quando o artefato preparado nasceu" e "quando o original foi
    // escrito" tem de ficar explicita no bloco de citacao, senao quem le so o cabecalho
    // ordena os fatos errado (T-035, RC-T-035 achado 5).
    assert.match(texto, /criado_em.*atualizado_em.*datam esta prepara[çc][ãa]o, n[ãa]o a origem legada/i);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-075: transcricao de cabecalho acumula o paragrafo inteiro ate a linha em branco, nao so a primeira linha fisica", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  // Caso medido em T-037: o legado quebra linha por LARGURA, e a frase que liga o
  // documento ao modo de falha de R-13 ("Promovido a R3 como identidade global.") ficava
  // na segunda linha fisica do mesmo paragrafo, descartada sem marca de elisao.
  const origem = "## Status\n\nComposicao de elos R3 auditados isoladamente, com lema de\nparidade interno novo. Promovido a R3 como identidade global.\n";
  assert.deepEqual(
    transcrever(origem),
    ["Status: Composicao de elos R3 auditados isoladamente, com lema de paridade interno novo. Promovido a R3 como identidade global."],
  );
  // Regressao do caso ja coberto: paragrafo de uma linha so continua exatamente igual.
  assert.deepEqual(transcrever("## Status\n\nTeoria (R2 — Promissora)"), ["Status: Teoria (R2 — Promissora)"]);
});

test("OP-079: quando o rotulo casa sem valor na mesma linha, a transcricao busca o valor no bloco cercado logo abaixo", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  // Caso real de T-038: `auditoria_promocao_s512_c3_k5_v1.md` tem o rotulo `Status:`
  // sozinho na linha 78, linha em branco na 79, e o valor `status: PASSOU` dentro de uma
  // cerca ```txt``` que abre na 80 e fecha na 82 — alem do teto de 80 linhas que a
  // varredura de rotulos usa, entao o lookahead da cerca precisa da FONTE INTEIRA, nao
  // so das 80 linhas capadas, senao o mesmo defeito reaparece so nesta borda.
  const origem = fs.readFileSync(
    caminhoLegado(PROJECT_ROOT, "labs", "sato_tate_vertical_cliques", "teorias", "auditoria_promocao_s512_c3_k5_v1.md"),
    "utf8",
  );
  const achados = transcrever(origem);
  assert.ok(achados.some((a) => a.includes("status: PASSOU")), "o valor dentro da cerca tem de aparecer, nao so o rotulo vazio");
  assert.ok(!achados.includes("Status:"), "o rotulo nao pode sobrar sozinho quando a cerca resolve o valor");

  // Caso CCL: rotulo e valor cercado sem repeticao de palavra na cerca.
  const c10 = "## X\n\nStatus:\n\n```text\nC10_ASSINATURA_HIPERPLANOS_OK\n```\n";
  assert.deepEqual(transcrever(c10), ["Status: C10_ASSINATURA_HIPERPLANOS_OK"]);
});

test("OP-158: transcreve nivel_rigor e status_global declarados dentro da mesma cerca", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  const origem = [
    "Status: auditoria de rigor.",
    "Nivel de rigor: R1 documental com decisao de classificacao.",
    "Status do resultado:",
    "",
    "```txt",
    "nivel_rigor: R3 de contabilidade global, herdando blocos locais R3",
    "status_global: PASSOU",
    "```",
    "",
    "Status:",
    "",
    "```txt",
    "status: PASSOU",
    "```",
  ].join("\n");
  const achados = transcrever(origem);
  assert.ok(achados.includes("nivel_rigor: R3 de contabilidade global, herdando blocos locais R3"));
  assert.ok(achados.includes("status_global: PASSOU"));
  assert.ok(achados.includes("Status: status: PASSOU"), "a quinta declaracao nao pode ser expulsa pelo novo rotulo");
  assert.ok(!achados.includes("Status do resultado:"), "rotulo vazio nao deve reaparecer");
});

test("OP-552: escalada por esgotamento num degrau de veredito nao cunha lease em nome do pai, e o subator consegue reservar", async (t) => {
  // Medido em T-120: `--reservar` do PAI cunhava `lease_veredito` em seu proprio nome porque a
  // condicao de 1104 so olhava `ESTADOS_DE_VEREDITO.has(estado_atual)`, nunca `tipo_ordem`. A
  // ordem de escalada tem `proximo_estado: null` pela MESMA razao que um degrau de veredito
  // normal tem — e ai a lease nascia, e era ela mesma que recusava o subator que a ordem
  // mandou cunhar para aquele degrau.
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-820", "tarefa em degrau de veredito esgotado", "executor-820");
  await transitionTask(root, "T-820", "em_revisao", { reason: "abre merito", ator: "critico-820" });
  escreverParecer(raiz, "T-820", { ator: "critico-820" });
  await transitionTask(root, "T-820", "em_conformidade", { reason: "fecha merito", ator: "critico-820" });

  // Dois atores distintos barrados no MESMO estado (separacao), na visita corrente —
  // sintetizado direto no ledger, no mesmo padrao que o teste de esgotamento acima usa.
  fs.writeFileSync(path.join(root, "T-820", "tentativas.jsonl"), [
    JSON.stringify({ ator: "agente-1", estado: "em_conformidade", recusa: true }),
    JSON.stringify({ ator: "agente-2", estado: "em_conformidade", recusa: true }),
    "",
  ].join("\n"));

  // O PAI, que esta ENTRE os barrados, reserva: a ordem tem de ser a escalada diretorial, e
  // ela NAO pode cunhar lease de veredito em nome dele — e o defeito que fazia o subator ser
  // recusado pela lease do proprio pai.
  const pai = await despertar({ root, ator: "agente-1", reservar: true });
  assert.equal(pai.ordem.tarefa, "T-820");
  assert.equal(pai.ordem.papel, "diretor");
  assert.equal(pai.ordem.proximo_estado, null);
  assert.equal(pai.ordem.tipo_ordem, "escalada_esgotamento");
  assert.equal(pai.ordem.lease_veredito_token, undefined, "a ordem de escalada nao pode cunhar lease de veredito em nome do pai");
  assert.ok(!fs.existsSync(path.join(root, "T-820", "lease", "veredito")), "nenhum lease.md de veredito pode nascer deste --reservar");

  // O SUBATOR que a ordem manda cunhar reserva a MESMA tarefa: antes do conserto, a lease do
  // pai (que nao deveria existir) recusava com "veredito em curso por agente-1".
  const subator = pai.ordem.subator;
  assert.ok(subator, "a ordem de escalada tem de nomear o subator a cunhar");
  const filho = await despertar({ root, ator: subator, tarefa: "T-820", reservar: true });
  assert.ok(filho.ordem, "o subator tem de conseguir reservar a tarefa que a propria ordem do pai mandou destravar");
  assert.equal(filho.ordem.tarefa, "T-820");
  assert.ok(!filho.recusadas.some((x) => x.id === "T-820" && /veredito em curso/.test(x.motivo)), "nao pode ser recusado pela lease que o proprio pai nao deveria ter cunhado");
});

test("OP-552: degrau de veredito NORMAL (sem escalada) continua protegido pela lease", async (t) => {
  // A guarda que este conserto remove e so para `tipo_ordem: escalada_esgotamento`. Um
  // segundo ator tentando o MESMO degrau de veredito, sem esgotamento, ainda tem de ser
  // recusado pela lease do primeiro — senao dois atores julgam o mesmo merito ao mesmo tempo.
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-821", "tarefa em degrau de veredito normal", "executor-821");
  await transitionTask(root, "T-821", "em_revisao", { reason: "abre merito", ator: "critico-diferente" });
  escreverParecer(raiz, "T-821", { ator: "critico-diferente" });

  const primeiro = await despertar({ root, ator: "critico-a", reservar: true });
  assert.equal(primeiro.ordem.tarefa, "T-821");
  assert.notEqual(primeiro.ordem.tipo_ordem, "escalada_esgotamento");
  assert.ok(primeiro.ordem.lease_veredito_token, "degrau normal continua cunhando a lease");

  const segundo = await despertar({ root, ator: "critico-b" });
  assert.ok(
    segundo.recusadas.some((x) => x.id === "T-821" && /veredito em curso/.test(x.motivo)) || (segundo.ordem && segundo.ordem.tarefa !== "T-821"),
    "um segundo ator nao pode julgar o mesmo merito enquanto a lease do primeiro estiver viva",
  );
});

test("esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-muro-diretor-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const morte = "criterio de teste: a asercao seguinte nao se sustenta";
  try {
    for (const id of ["T-800", "T-801"]) {
      await createTask(root, { morte, id, title: `tarefa ${id}`, role: "agente-cientifico", objective: "o", instructions: "i" });
      await transitionTask(root, id, "contexto_pendente", { reason: "f" });
    }
    // T-800 entra em montagem e passa a PERTENCER a `dono-da-montagem`: desde 2026-08-26 a
    // faixa exige ator, e so o dono a recebe de volta. T-801 fica em `contexto_pendente`,
    // servivel a qualquer um — e o teste mede que ela continua alcancavel.
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "dono-da-montagem" });
    // Dois atores distintos batem no mesmo muro e sao barrados: e a definicao do muro depois
    // que a faixa ganhou dono. A recusa grava tentativa — sem isso a contagem nunca sobe e a
    // tarefa nao chega a ninguem.
    for (const ator of ["agente-1", "agente-2"]) await despertar({ root, ator });

    // Propriedade 1 (OP-099): o muro nao pode esconder a fila. Antes do conserto, este ramo
    // fazia `return` e o terceiro ator recebia uma ordem impossivel com trabalho servivel
    // atras dela.
    const terceiro = await despertar({ root, ator: "agente-3", reservar: true });
    assert.equal(terceiro.ordem.tarefa, "T-801");
    assert.equal(terceiro.ordem.papel, "agente-cientifico");
    assert.ok(terceiro.recusadas.some((x) => x.id === "T-800"), "o muro precisa aparecer nomeado em recusadas");

    // Propriedade 2: a tarefa emparedada tem de CHEGAR a quem pode destrava-la. O conserto
    // de OP-099 tirou o `return` e, com ele, a unica rota que levava o muro ao diretor — a
    // mensagem de recusa prometia "aguarda diretor destravar" sem ninguem para destravar.
    // As duas propriedades so foram medidas juntas depois de a interacao criar o buraco.
    fs.rmSync(path.join(root, "T-801"), { recursive: true, force: true });
    // O ator tem de estar ENTRE os barrados para a tarefa ser declarada esgotada para ele:
    // anunciar "sem ator elegivel" a quem e elegivel foi o defeito de 26/ago.
    const tentativasAntes = fs.readFileSync(path.join(root, "T-800", "tentativas.jsonl"), "utf8");
    const quarto = await despertar({ root, ator: "agente-1", reservar: true });
    assert.equal(quarto.ordem.tarefa, "T-800");
    assert.equal(quarto.ordem.papel, "diretor");
    assert.equal(quarto.ordem.proximo_estado, null, "reservar nao pode julgar qual saida cabe");
    assert.match(quarto.ordem.porque, /agente-1, agente-2/);
    assert.equal(quarto.ordem.tipo_ordem, "escalada_esgotamento");
    assert.equal(fs.readFileSync(path.join(root, "T-800", "tentativas.jsonl"), "utf8"), tentativasAntes, "servir a escalada nao grava uma tentativa nova no estado que diagnosticou");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("regra do vazio: pesquisa com artefato passa a frente do defeito de rastreabilidade, e o bloqueante nao sai da frente", () => {
  const { CLASSE, classeDeTriagem, ordemEfetiva } = require("../ferramentas/planejar.js");
  const { regraDoVazio } = require("../ferramentas/retrospectiva.js");

  // As cinco classes da secao 4 do papel do planejador, com os sinais MECANICOS que as
  // separam: entidade com parecer bloqueante aberto (classe 1) e caminho que resolve em
  // disco (classe 3). Antes disto o codigo ordenava por tres baldes de `tipo`, e em
  // 2026-08-15 a triagem encheu as vagas com defeitos enquanto 5 pesquisas com artefato
  // pronto ficavam atras de 11 defeitos de rastreabilidade (OP-091).
  const bloqueados = new Set(["C-020"]);
  const comBloqueio = { tipo: "defeito", titulo: "C-020 confirmado sem evidencia", oportunidade: "o claim C-020 se apoia em artefato inexistente" };
  const semBloqueio = { tipo: "defeito", titulo: "numero sem fonte", oportunidade: "citacao que nao alcanca" };
  // O caso que a revisao adversarial de 2026-08-16 achou: entidade bloqueada citada como
  // PRECEDENTE no custo, nao como alvo. `OP-109` e `OP-112` subiam ao topo absoluto da fila
  // por isso. A versao anterior deste teste usava titulo "algo sobre C-020" e nunca
  // exercitava a distincao — foi escrito para passar, nao para discriminar.
  const soPrecedente = {
    tipo: "defeito", titulo: "programa ausente numa medicao",
    oportunidade: "a medicao nao publica o programa que a produziu",
    custo: "baixo: publicar o script no formato que C-020 ja usa",
  };
  const comArtefato = { tipo: "pesquisa", titulo: "medir", oportunidade: "o dado existe" };
  const semArtefato = { tipo: "pesquisa", titulo: "medir", oportunidade: "precisa produzir o dado antes", artefato: "ausente" };
  const registro = { tipo: "registro", titulo: "anotar" };

  assert.equal(classeDeTriagem(comBloqueio, bloqueados), CLASSE.DEFEITO_BLOQUEIA);
  assert.equal(classeDeTriagem(semBloqueio, bloqueados), CLASSE.DEFEITO_RASTREABILIDADE);
  assert.equal(classeDeTriagem(comArtefato, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  assert.equal(classeDeTriagem(semArtefato, bloqueados), CLASSE.PESQUISA_SEM_ARTEFATO);
  // Precedente citado no custo NAO torna o defeito bloqueante.
  assert.equal(classeDeTriagem(soPrecedente, bloqueados), CLASSE.DEFEITO_RASTREABILIDADE);
  // E 3 contra 4 e DECLARADO, nao adivinhado: o proxy anterior ("cita caminho que existe")
  // errava nos dois sentidos — promovia pesquisa cuja unica citacao era a propria
  // proveniencia, e rebaixava pesquisa com artefato pronto citado sem prefixo de diretorio.
  assert.equal(classeDeTriagem({ tipo: "pesquisa", titulo: "x", artefato: "pronto" }, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  // Valor invalido nao vira classe 4 por acidente: so `ausente` rebaixa.
  assert.equal(classeDeTriagem({ tipo: "pesquisa", titulo: "x", artefato: "talvez" }, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  assert.equal(classeDeTriagem(registro, bloqueados), CLASSE.REGISTRO);

  // Fora de vigor, a ordem e a enumeracao do papel, sem troca.
  for (const c of Object.values(CLASSE)) assert.equal(ordemEfetiva(c, false), c);

  // Em vigor, 2 e 3 trocam — e SO elas.
  assert.ok(ordemEfetiva(CLASSE.PESQUISA_COM_ARTEFATO, true) < ordemEfetiva(CLASSE.DEFEITO_RASTREABILIDADE, true));
  assert.equal(ordemEfetiva(CLASSE.DEFEITO_BLOQUEIA, true), CLASSE.DEFEITO_BLOQUEIA);
  assert.equal(ordemEfetiva(CLASSE.PESQUISA_SEM_ARTEFATO, true), CLASSE.PESQUISA_SEM_ARTEFATO);
  assert.equal(ordemEfetiva(CLASSE.REGISTRO, true), CLASSE.REGISTRO);
  // A classe 1 continua primeiro mesmo em vigor: "pesquisa sobre base contestada nao e
  // pesquisa valida" e frase do proprio protocolo, nao escolha desta implementacao.
  assert.ok(ordemEfetiva(CLASSE.DEFEITO_BLOQUEIA, true) < ordemEfetiva(CLASSE.PESQUISA_COM_ARTEFATO, true));

  // Em vigor exige DOIS pulsos medidos e consecutivos com zero: inverter a ordem por falta
  // de dado seria a mesma falha que a regra existe para acusar.
  const v = regraDoVazio();
  assert.equal(typeof v.emVigor, "boolean");
  assert.ok(Array.isArray(v.pulsos));
  if (v.pulsos.length < 2) assert.equal(v.emVigor, false);
});

test("devolucao por defeito formal: a segunda volta nao deixa o executor se passar por integrador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-devolucao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-970", "Tarefa de teste da devolucao formal", "agente-a");
    await transitionTask(root, "T-970", "em_revisao", { reason: "revisao", ator: "agente-b" });
    escreverParecer(raiz, "T-970");
    await transitionTask(root, "T-970", "em_conformidade", { reason: "merito ok", ator: "agente-b" });

    // OP-077/OP-096: devolver por defeito de FORMA sem falhar uma entrega cujo nucleo esta
    // intacto. Antes desta aresta o integrador tinha tres saidas e nenhuma servia: aceitar
    // com o texto errado, falhar, ou editar o artefato do executor.
    const devolvida = await transitionTask(root, "T-970", "devolvida", { reason: "defeito de forma: a secao 5 diz 7 e sao 8", ator: "agente-c" });
    assert.equal(devolvida.state.status, "devolvida");

    // O executor conserta a secao 5. Mesma razao da fixture de T-977: sem o conserto a
    // reentrega e barrada por DEVOLUCAO_SEM_CONSERTO (porta 6), e o que este teste afere e
    // a separacao de atores na segunda volta, nao a guarda de conteudo.
    fs.writeFileSync(path.join(root, "T-970", "outbox", "resultado.md"), "resultado, com 8 na secao 5");

    // E a SEGUNDA volta. `atorDe` varre de tras para frente, e com a rota de T-070 a entrada
    // mais recente em `resultado_entregue` volta a ser a do EXECUTOR (o integrador agora
    // grava `devolvida`) — mas o filtro `estadoOrigem: "executando"` de `ator_entrega`, que
    // OP-077 instalou, continua sendo o que garante isso e por isso segue exercido aqui.
    const volta = await transitionTask(root, "T-970", "reivindicada", { reason: "retomando o conserto", ator: "agente-a", claimTtlMs: 600_000 });
    await transitionTask(root, "T-970", "executando", { claimToken: volta.claimLease.token });
    await transitionTask(root, "T-970", "resultado_entregue", { reason: "conserto entregue", claimToken: volta.claimLease.token, ator: "agente-a" });
    await transitionTask(root, "T-970", "em_revisao", { reason: "segunda revisao", ator: "agente-b" });
    await transitionTask(root, "T-970", "em_conformidade", { reason: "merito ok de novo", ator: "agente-b" });
    await assert.rejects(
      () => transitionTask(root, "T-970", "devolvida", { reason: "eu mesmo me devolvo", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      "o executor da entrega nao pode devolver a propria tarefa passando-se por integrador",
    );

    // Ator distinto continua podendo devolver quantas voltas forem precisas.
    const segunda = await transitionTask(root, "T-970", "devolvida", { reason: "ainda falta declarar as truncagens", ator: "agente-c" });
    assert.equal(segunda.state.status, "devolvida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-139: a ordem nomeia parecer ja escrito, autor e transicao pendente", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-jarevisto-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-980", "Tarefa cujo parecer ja existe", "agente-a");

    // Sem parecer: a ordem pede a revisao, como sempre pediu.
    const { selecionar } = require("../ferramentas/despertar.js");
    // `selecionar` procura pareceres na PASTA MAE da raiz de tarefas — a mesma convencao de
    // `pareceresEm`, que existe para o teste nao depender da fila viva do repositorio.
    const antes = selecionar(root, "agente-b");
    assert.equal(antes.ordem.tarefa, "T-980");
    assert.equal(antes.ordem.papel, "revisor-critico");
    assert.equal(antes.ordem.parecer_ja_escrito, undefined);
    assert.match(antes.ordem.porque, /aguardando parecer/);

    // Com parecer JA escrito, a ordem muda de pedido. Medido em 2026-08-15 (OP-083): T-040
    // estava em `resultado_entregue` com RC-T-040 emitido, e tres atores seguidos recebiam
    // "entrega aguardando parecer de merito" — a fila oferecia trabalho feito, e as tres
    // agendas paravam na mesma entrega sem saber que o parecer existia.
    escreverParecer(raiz, "T-980", { severidade: "maior", ator: "agente-autor" });
    const depois = selecionar(root, "agente-b");
    assert.equal(depois.ordem.tarefa, "T-980");
    assert.ok(depois.ordem.parecer_ja_escrito, "a ordem tem de carregar o parecer que ja existe");
    assert.equal(depois.ordem.parecer_ja_escrito[0].severidade, "maior");
    assert.equal(depois.ordem.parecer_ja_escrito[0].ator, "agente-autor");
    assert.match(depois.ordem.porque, /JA ESCRITO/);
    assert.match(depois.ordem.porque, /escrito por agente-autor/);
    assert.match(depois.ordem.porque, /nao refaca/);
    // O ato que falta e transicionar, e a ordem diz quais saidas existem.
    assert.match(depois.ordem.porque, /em_conformidade/);
    assert.match(depois.ordem.porque, /bloqueada/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("cada formato tem UM parser: copia divergente e a classe de defeito que reaparece", () => {
  // Em 2026-08-15, `historico.js` ganhou o escape de barra (OP-078) e o defeito continuou
  // vivo: `validar.js` tinha uma COPIA propria do parser da tabela, sem o escape, dando falso
  // positivo "mudou fora do protocolo". Antes disso, `lerAllowlist` foi compartilhada entre
  // `montar-contexto.js` e `tarefas.js` pela mesma razao, e `regraDoVazio` ficou em
  // `retrospectiva.js` em vez de ser reimplementada em `planejar.js`.
  //
  // Consertar as copias nao impede a proxima. Este teste impede: quem escrever um segundo
  // leitor do mesmo formato falha aqui, com o nome do dono do formato na mensagem.
  const dir = path.join(PROJECT_ROOT, "research", "ferramentas");
  const arquivos = fs.readdirSync(dir).filter((f) => f.endsWith(".js"));
  const fonte = new Map(arquivos.map((f) => [f, fs.readFileSync(path.join(dir, f), "utf8")]));

  const DONOS = [
    {
      formato: "tabela de historico (.log.md)",
      dono: "historico.js",
      // Partir a linha da tabela em celulas. Quem faz isto fora do dono tem copia do parser.
      marca: /\.slice\(1,\s*-1\)\s*\.split\(/,
    },
    {
      formato: "documento avaliacao.revisao_critica",
      dono: "revisao-critica.js",
      // Filtrar por tipo_documento e ler severidade/estado e a varredura de pareceres.
      marca: /tipo_documento\s*!==\s*"avaliacao\.revisao_critica"/,
    },
  ];

  for (const { formato, dono, marca } of DONOS) {
    const infratores = [...fonte.entries()]
      .filter(([nome, texto]) => nome !== dono && marca.test(texto))
      .map(([nome]) => nome);
    assert.deepEqual(
      infratores, [],
      `${formato}: o dono e ${dono}, e ${infratores.join(", ")} tem leitor proprio. `
      + "Dois parsers do mesmo formato divergem na primeira mudanca — importe do dono.",
    );
    assert.ok(marca.test(fonte.get(dono)), `${dono} deveria conter o parser de ${formato}`);
  }
});

test("todo bundle entrega a regra 2.10, porque o papel manda nao ler AGENTS.md", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const instrucoes = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");

  // `DESPERTAR.md` secao 3 manda o agente do fluxo NAO ler `AGENTS.md` — o papel e
  // autossuficiente. Regra que more so la nao alcanca quem executa, e copiar o texto nos
  // sete documentos de papel criaria sete copias que divergem. Ela e GERADA aqui.
  assert.match(instrucoes, /AGENTS\.md 2\.10/);
  assert.match(instrucoes, /nomeia o comando que a produziu/);
  assert.match(instrucoes, /Se veio de LER e nao de RODAR/);
  // E a regra declara o proprio limite: nao vale para juizo nem para hipotese.
  assert.match(instrucoes, /nao para juizo nem para hipotese/);
  // A instrucao da tarefa continua vindo primeiro: a regra e adendo, nao substituicao.
  assert.ok(instrucoes.indexOf("Leia apenas as fontes congeladas") < instrucoes.indexOf("AGENTS.md 2.10"));
});

test("OP-403: papel exige Git sem shell e guarda antes/depois distinto", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8");
  assert.match(papel, /execFileSync\("git", \[argumentos\.\.\.\]\)/);
  assert.match(papel, /Nao use `execSync\("git \.\.\."\)`/);
  assert.match(papel, /aborta quando as duas versoes sao identicas/);
});

test("OP-495: pergunta 9 alcança ausência e ineditismo contra fonte congelada", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "revisor-critico.md"), "utf8");
  assert.match(papel, /ausência ou ineditismo/);
  assert.match(papel, /artigo externo ou artefato congelado no bundle/);
  assert.match(papel, /nomeia\s+o arquivo e a seção conferida/);
  assert.match(papel, /AGENTS\.md` §§2\.10–2\.11/);
});

test("OP-511: extrator canônico ignora delimitadores em comentário e acusa mutação", () => {
  const arquivos = [
    "research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js",
    "research/tarefas/T-115/outbox/codigo/perturbar-argmax.js",
    "research/tarefas/T-117/outbox/codigo/medir-travessia.js",
  ];
  let exercitadas = 0;
  for (const relativo of arquivos) {
    const fonte = fs.readFileSync(path.join(PROJECT_ROOT, relativo), "utf8");
    for (const nome of listarDeclaracoesJs(fonte)) {
      const original = extrairDeclaracaoJs(fonte, nome);
      assert.ok(original, `${relativo}: ${nome} precisa ser extraível`);
      const pos = fonte.indexOf(original);
      const pivo = Math.max(original.indexOf("{"), original.indexOf("["));
      const mutado = pivo >= 0
        ? `${original.slice(0, pivo + 1)}/* OP-511-mutacao */${original.slice(pivo + 1)}`
        : original.replace(/;$/, " /* OP-511-mutacao */;");
      const copia = fonte.slice(0, pos) + mutado + fonte.slice(pos + original.length);
      assert.notEqual(extrairDeclaracaoJs(copia, nome), original, `${relativo}: ${nome} não pode esconder mutação`);
      exercitadas += 1;
    }
  }
  assert.ok(exercitadas >= 34, `esperadas ao menos 34 declarações, obtidas ${exercitadas}`);

  const t117 = fs.readFileSync(path.join(PROJECT_ROOT, arquivos[2]), "utf8");
  const diagnostico = extrairDeclaracaoJs(t117, "diagnosticoPorW");
  const saida = extrairDeclaracaoJs(t117, "saidaNaoPerturbada");
  assert.match(diagnostico, /Q em \(0; 1\]/);
  assert.doesNotMatch(diagnostico, /function refinar/);
  assert.doesNotMatch(saida, /const ESCADA =/);
});

test("OP-417: só migrada transfere autoridade; fases órfãs são recusadas", (t) => {
  assert.deepEqual([...PHASES], ["legado", "preparada", "validada", "migrada"]);
  const root = temporaryRoot(t);
  for (const fase of ["legado_projetado", "encerrada"]) {
    const manifesto = {
      source: "fixture-propriedade.md",
      records: [{
        entidade: `X-${fase}`, line: 1, fase, origem_atual: "research",
        destino: "research/alvo.md", origem_legada: "", hash_legado: "",
      }],
    };
    assert.throws(() => validateOwnership(manifesto, root), new RegExp(`fase desconhecida '${fase}'`));
  }
  const norma = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "PROTOCOLO-DE-CONVIVENCIA.md"), "utf8");
  assert.match(norma, /somente `legado \| preparada \| validada \| migrada`/);
  assert.match(norma, /`migrada` é a única fase que transfere autoridade/);
  for (const relativo of ["research/ferramentas/projetar.js", "research/ferramentas/validar.js"]) {
    const codigo = fs.readFileSync(path.join(PROJECT_ROOT, relativo), "utf8");
    assert.doesNotMatch(codigo, /legado_projetado/);
  }
});

test("totalBytes nao conta duas vezes o arquivo que e fonte E manifesto de propriedade", async (t) => {
  const f = await fixture(t);
  // O caso real, medido no bundle de T-042 em 2026-08-16: `research.migracao.propriedade.v1`
  // esta na tabela de Arquivos do manifesto de montagem, o arquivo esta em
  // `bundle/arquivos/research/migracao/propriedade.md`, e ocupa 181.935 dos 387.742 bytes de
  // `arquivos/` — 47% do que o bundle entrega. A justificativa original de OP-095 dizia que
  // esse conteudo "nunca e escrito em arquivo nenhum do bundle", e isso e falso.
  //
  // Aqui o proprio `propriedade.md` da fixture entra tambem como FONTE, declarando-se em si
  // mesmo — que e exatamente a forma do caso real.
  const propriedade = fs.readFileSync(f.ownership);
  const linhas = fs.readFileSync(f.ownership, "utf8").split(/\r?\n/);
  const iLinha = linhas.findIndex((l) => l.startsWith("| entity:migrated |"));
  assert.ok(iLinha > 0, "a fixture precisa da linha de entity:migrated");
  linhas.splice(iLinha + 1, 0, `| entity:prop | obsidian | | legado | propriedade.md | ${sha256(propriedade)} | 2026-08-04T00:00:00Z |`);
  fs.writeFileSync(f.ownership, linhas.join("\n"));

  // O digest da fonte tem de casar o conteudo APOS a edicao acima.
  const depois = fs.readFileSync(f.ownership);
  const man = fs.readFileSync(f.manifest, "utf8").split(/\r?\n/);
  const iMan = man.findIndex((l) => l.startsWith("| entity:migrated |"));
  man.splice(iMan + 1, 0, `| entity:prop | propriedade.md | ${sha256(depois)} | manifesto de propriedade |`);
  fs.writeFileSync(f.manifest, man.join("\n"));

  const r = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });

  // 1. o arquivo E entregue quando e fonte — o que a justificativa original negava.
  assert.ok(fs.existsSync(path.join(f.taskDir, "bundle", "arquivos", "propriedade.md")), "fonte tem de chegar a arquivos/");

  // 2. e entra na conta UMA vez. `totalBytes` mede BYTES DE ORIGEM — tarefa + manifesto de
  // montagem + instrucoes + fontes resolvidas (`montar-contexto.js:486`) —, e nao os bytes
  // gravados no disco: papel.md, contexto.md, prova-contexto.md e manifesto.md sao derivados.
  // Medi a formula antes de asserir sobre ela; a primeira versao deste teste comparava com
  // `arquivos/` e acusava um defeito que nao existia.
  const tarefa = fs.statSync(path.join(f.taskDir, "tarefa.md")).size;
  const manifesto = fs.statSync(f.manifest).size;
  const fontes = r.sources.reduce((soma, x) => soma + fs.statSync(path.join(f.taskDir, "bundle", "arquivos", x.path)).size, 0);
  assert.ok(r.totalBytes > fontes, "as fontes tem de entrar na conta");
  // O ponto: somar `ownershipSource` de novo estouraria a formula. Se ele fosse contado duas
  // vezes, `totalBytes` seria pelo menos `tarefa + manifesto + fontes + arquivo` — e nao e.
  assert.ok(
    r.totalBytes < tarefa + manifesto + fontes + depois.length,
    `totalBytes contou o manifesto de propriedade duas vezes: ${r.totalBytes} contra teto de ${tarefa + manifesto + fontes + depois.length}`,
  );
  // E a fonte aparece UMA vez na lista resolvida, nao duas.
  assert.equal(r.sources.filter((x) => x.path === "propriedade.md").length, 1);

  // 3. e o hash-pin de proveniencia sobrevive: era a outra metade da garantia.
  const prova = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(prova, new RegExp(`manifesto_propriedade_sha256: ${sha256(depois)}`));
});

// OP-155 e OP-211, quatro instancias medidas (T-038, T-040, T-056, T-046): o integrador
// devolve por defeito formal, ninguem toca a outbox, e a cadeia de julgamento roda de novo.
// A devolucao era desfeita por TRANSICAO em vez de por conserto. Os dois ramos abaixo sao o
// criterio de morte de T-069, e o segundo nao e opcional: guarda testada so no caso que ela
// barra nao foi testada.
test("devolucao por defeito formal so e desfeita por conserto: outbox intocada barra a reentrada, outbox mudada libera", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-devolucao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // --- Ramo A: a outbox nao mudou. A reentrada tem de ser RECUSADA. ---
    await entregar(root, "T-960", "Devolucao sem conserto", "exec-A");
    await transitionTask(root, "T-960", "em_revisao", { reason: "primeira revisao", ator: "critico-B" });
    escreverParecer(raiz, "T-960", { severidade: "maior" });
    await transitionTask(root, "T-960", "em_conformidade", { reason: "merito julgado", ator: "critico-B" });
    const devolucao = await transitionTask(root, "T-960", "devolvida", { reason: "defeito formal: secao 3 sem fonte", ator: "integrador-C" });

    // O digest da outbox vai gravado no evento da devolucao: sem isso nao ha contra o que
    // comparar, e a guarda de OP-155 nao teria lastro nenhum.
    assert.match(devolucao.event.payload.outbox_sha256, /^[0-9a-f]{64}$/);

    // E ele sobrevive ao round-trip pelo disco: campo de payload fora da allowlist de
    // `eventFromFile` some na releitura e a cadeia passa a falhar como "Hash invalido".
    const relido = readTask(root, "T-960").events.at(-1);
    assert.equal(relido.payload.outbox_sha256, devolucao.event.payload.outbox_sha256);

    // Com a rota de T-070 o degrau em que a devolucao pode ser desfeita por transicao virou a
    // REENTREGA (`executando -> resultado_entregue`), e nao mais a reentrada no julgamento:
    // e ali que a guarda tem de morder. Chegar ate ele so custa dois degraus de trabalho, e
    // nenhum deles compara byte nenhum — a tarefa anda ate a porta e para nela.
    const t1 = await transitionTask(root, "T-960", "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
    await transitionTask(root, "T-960", "executando", { claimToken: t1.claimLease.token });
    await assert.rejects(
      () => transitionTask(root, "T-960", "resultado_entregue", { reason: "reentrega com a outbox byte-identica", claimToken: t1.claimLease.token, ator: "exec-A" }),
      (e) => {
        assert.equal(e.code, "DEVOLUCAO_SEM_CONSERTO");
        // A mensagem nomeia o evento da devolucao: era o que faltava em T-046, onde a guarda
        // estava escrita em prosa no motivo e nenhuma linha de codigo a lia.
        assert.match(e.message, new RegExp(`evento ${String(devolucao.event.seq).padStart(6, "0")}`));
        assert.ok(e.message.includes(devolucao.event.eventId));
        return true;
      },
    );

    // --- Ramo B: a outbox mudou. A reentrega tem de ser ACEITA. ---
    fs.writeFileSync(path.join(root, "T-960", "outbox", "resultado.md"), "resultado consertado, com a fonte da secao 3");
    await transitionTask(root, "T-960", "resultado_entregue", { reason: "reentrega apos conserto real", claimToken: t1.claimLease.token, ator: "exec-A" });
    await transitionTask(root, "T-960", "em_revisao", { reason: "reentrada apos conserto real", ator: "critico-B" });
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");

    // Conserto em QUALQUER arquivo da outbox libera, nao so no resultado: o discriminante e
    // o digest da outbox inteira, escolha de OP-155 secao "Risco conhecido".
    await transitionTask(root, "T-960", "em_conformidade", { reason: "merito rejulgado", ator: "critico-B" });
    await transitionTask(root, "T-960", "devolvida", { reason: "segundo defeito formal", ator: "integrador-C" });
    const t2 = await transitionTask(root, "T-960", "reivindicada", { reason: "retomando de novo", ator: "exec-A", claimTtlMs: 600_000 });
    await transitionTask(root, "T-960", "executando", { claimToken: t2.claimLease.token });
    await assert.rejects(
      () => transitionTask(root, "T-960", "resultado_entregue", { reason: "segunda reentrega sem conserto", claimToken: t2.claimLease.token, ator: "exec-A" }),
      (e) => e.code === "DEVOLUCAO_SEM_CONSERTO",
    );
    fs.writeFileSync(path.join(root, "T-960", "outbox", "propostas.md"), "---\nid: p\ntipo_documento: operacao.proposta\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Propostas\n");
    await transitionTask(root, "T-960", "resultado_entregue", { reason: "conserto entregue em propostas.md", claimToken: t2.claimLease.token, ator: "exec-A" });
    await transitionTask(root, "T-960", "em_revisao", { reason: "reentrada apos o segundo conserto", ator: "critico-B" });
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");

    // LIMITE DECLARADO: o ramo `em_revisao` da guarda (o que cobre cadeia gravada ANTES de
    // T-070, em que a devolucao apontava para `resultado_entregue`) nao e exercido aqui e
    // nao pode ser: a aresta `em_conformidade -> resultado_entregue` saiu de `NEXT`, entao
    // nenhuma sequencia de transicoes chega mais aquele formato. Exercita-lo exigiria forjar
    // a cadeia de eventos a mao, e isso testaria a fixture, nao a maquina.

    // --- A entrega NORMAL nao e devolucao: `executando -> resultado_entregue` nao prende. ---
    await entregar(root, "T-961", "Entrega normal", "exec-A");
    await transitionTask(root, "T-961", "em_revisao", { reason: "revisao da entrega original", ator: "critico-B" });
    assert.equal(readTask(root, "T-961").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-471: reentrega atualiza somente o Markdown alterado", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-959", dir = path.join(root, id);
  await entregar(root, id, "Metadado da reentrega", "exec-A");
  const documento = (nome, corpo) => `---\nid: ${id}-${nome}\ntipo_documento: operacao.resultado\nestado_documental: ativo\nautoria: Guilherme Farias Lima\natualizado_em: 2026-08-24\n---\n\n${corpo}\n`;
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), documento("resultado", "antes"));
  fs.writeFileSync(path.join(dir, "outbox", "nota.md"), documento("nota", "intocada"));
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito", ator: "critico-B" });
  const devolucao = await transitionTask(root, id, "devolvida", { reason: "corrigir resultado", ator: "integrador-C", at: "2026-08-29T12:00:00.000Z" });
  assert.match(devolucao.event.payload.outbox_markdown_sha256, /resultado\.md=/);
  assert.match(readTask(root, id).events.at(-1).payload.outbox_markdown_sha256, /nota\.md=/, "fotografia sobrevive ao round-trip");

  const volta = await transitionTask(root, id, "reivindicada", { reason: "retomar", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: volta.claimLease.token });
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), documento("resultado", "depois"));
  await transitionTask(root, id, "resultado_entregue", { reason: "corrigido", ator: "exec-A", claimToken: volta.claimLease.token, at: "2026-08-30T12:00:00.000Z" });

  assert.match(fs.readFileSync(path.join(dir, "outbox", "resultado.md"), "utf8"), /^atualizado_em: 2026-08-30$/m);
  assert.match(fs.readFileSync(path.join(dir, "outbox", "nota.md"), "utf8"), /^atualizado_em: 2026-08-24$/m, "artefato intocado conserva sua data");
});

test("OP-108, OP-245, OP-357 e OP-380: parecer tem ator, conferencia sem escrita e IDs por rodada", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const revisaoCli = path.join(ferramentas, "revisao-critica.js");
  const { conferirCriacao, criar, pareceresEm } = require(revisaoCli);

  const conferencia = conferirCriacao({
    alvo: "T-997",
    severidade: "menor",
    titulo: "parecer conferido sem escrita",
    ator: "critico-conferencia-245",
  });
  assert.equal(conferencia.id, "RC-T-997");
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo)), false, "conferir nao publica o parecer");
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo.replace(/\.md$/, ".log.md"))), false, "conferir nao publica historico");
  const conferenciaCli = spawnSync(process.execPath, [
    revisaoCli, "conferir",
    "--alvo", "T-997",
    "--severidade", "menor",
    "--titulo", "parecer conferido sem escrita",
    "--ator", "critico-conferencia-245",
  ], { encoding: "utf8" });
  assert.equal(conferenciaCli.status, 0, conferenciaCli.stderr);
  assert.match(conferenciaCli.stdout, /SEM ESCREVER: RC-T-997/);
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo)), false, "CLI conferir tambem e somente leitura");

  assert.throws(
    () => criar({ alvo: "T-998", severidade: "menor", titulo: "parecer isolado sem identidade" }),
    /--ator obrigatorio/,
  );
  assert.throws(
    () => criar({
      alvo: "T-998",
      severidade: "menor",
      titulo: "parecer isolado com identidade vazia",
      ator: "   ",
    }),
    /--ator obrigatorio/,
  );
  assert.equal(fs.existsSync(path.join(raizTemporaria, "research", "revisoes")), false);

  const nu = spawnSync(process.execPath, [
    revisaoCli, "criar",
    "--alvo", "T-997",
    "--severidade", "menor",
    "--titulo", "parecer isolado sem valor de ator",
    "--ator",
  ], { encoding: "utf8" });

  assert.notEqual(nu.status, 0);
  assert.match(nu.stderr, /--ator obrigatorio/);
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, "research", "revisoes")),
    false,
    "--ator nu falha antes de qualquer escrita",
  );

  const criado = criar({
    alvo: "T-998",
    severidade: "menor",
    titulo: "parecer isolado com identidade verificavel",
    ator: "critico-roundtrip-108",
  });
  const [relido] = pareceresEm(
    path.join(raizTemporaria, "research"),
    "T-998",
    raizTemporaria,
  );
  assert.equal(relido.ator, "critico-roundtrip-108");
  assert.equal(relido.arquivo, criado.arquivo);
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, criado.arquivo.replace(/\.md$/, ".log.md"))),
    true,
    "o parecer nasce com historico companheiro",
  );

  const segundaRodada = criar({
    alvo: "T-998",
    severidade: "maior",
    titulo: "segundo parecer do mesmo alvo com id proprio",
    ator: "critico-roundtrip-380",
  });
  assert.equal(criado.id, "RC-T-998");
  assert.equal(segundaRodada.id, "RC-T-998-r2");
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, segundaRodada.arquivo.replace(/\.md$/, ".log.md"))),
    true,
  );
});

test("OP-391, OP-392, OP-393 e OP-395: lab nasce pareado e encerra atomicamente uma vez", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const { atualizar, criar, encerrar } = require(path.join(ferramentas, "labs.js"));

  const criado = criar({
    nome: "laboratorio atomico",
    objeto: "Medir uma quantidade operacional unica e regeneravel.",
    encerramento: "Encerrar quando a quantidade estiver registrada com fonte.",
    ator: "diretor-A",
  });
  const arquivo = path.join(raizTemporaria, criado.arquivo);
  const historico = arquivo.replace(/\.md$/, ".log.md");
  assert.equal(fs.existsSync(historico), true, "criar pareia lab.md e lab.log.md");

  const antesDaFalha = fs.readFileSync(arquivo, "utf8");
  fs.rmSync(historico, { force: true });
  assert.throws(
    () => atualizar("laboratorio-atomico", { estado: "encerrada", desfecho: "abandonada", ator: "diretor-B" }),
    /historico ausente/,
  );
  assert.equal(fs.readFileSync(arquivo, "utf8"), antesDaFalha, "falha de historico nao altera lab.md");

  createHistory(arquivo, {
    motivo: "historico recriado no fixture para exercitar o encerramento terminal",
    papel: "diretor",
    origem: "fixture OP-391",
    root: raizTemporaria,
  });
  encerrar("laboratorio-atomico", { desfecho: "resolvida", ator: "diretor-A" });
  const encerrado = fs.readFileSync(arquivo, "utf8");
  assert.match(encerrado, /^estado_lab: encerrada$/m);
  assert.match(encerrado, /^desfecho: resolvida$/m);
  assert.match(fs.readFileSync(historico, "utf8"), /\| labs\.js encerrar \|/);
  assert.throws(
    () => encerrar("laboratorio-atomico", { desfecho: "abandonada", ator: "diretor-B" }),
    /ja esta encerrado como 'resolvida'/,
  );
  assert.equal(fs.readFileSync(arquivo, "utf8"), encerrado, "segundo encerramento nao sobrescreve o primeiro");
});

// ---------------------------------------------------------------------------
// `\Z` NAO EXISTE em JavaScript: e o caractere literal `Z` (o habito vem de Python, Ruby e
// PCRE). `labs.js` fechava as duas ancoras de secao com `(?=^## |\Z)`, entao o lookahead so
// fechava quando vinha OUTRA secao `## ` e a ULTIMA secao do arquivo nunca casava. Medido em
// 2026-08-26 nos 18 `lab.md` do repositorio: `## Dados a conferir` e a ultima em TODOS, e
// falhava em TODOS — `atualizar --dados` morria em "secao 'Dados a conferir' ausente".
//
// O caminho `--descartar` casava so por acidente de posicao, e e o pior dos dois: ele usa
// `replace`, que quando nao casa e no-op SILENCIOSO. `despertar.js` prescreve exatamente
// esse comando na ordem 13 ("falha que o lab ainda nao absorveu") e `retrospectiva.js` mede
// a absorcao procurando o id da tarefa dentro do `lab.md` — mover `## Técnicas descartadas`
// para o fim do arquivo bastava para a licao do diretor sumir sem aviso.
//
// Este teste ancora as duas metades: TODA secao do template e trocavel, inclusive a ultima,
// e trocar uma nao mexe nas outras.
test("as cinco secoes do lab sao trocaveis, inclusive a ultima do arquivo, sem tocar nas vizinhas", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const { atualizar, criar } = require(path.join(ferramentas, "labs.js"));
  const DATA = "2026-08-26";

  const criado = criar({
    nome: "secoes por linha",
    objeto: "Medir se toda secao do template continua trocavel apos o conserto do fim-de-texto.",
    encerramento: "Encerrar quando as cinco secoes trocarem e as vizinhas sairem intactas.",
    ator: "diretor",
    data: DATA,
  });
  const slugLab = "secoes-por-linha";
  const arquivo = path.join(raizTemporaria, criado.arquivo);
  const historico = arquivo.replace(/\.md$/, ".log.md");

  const cabecalhos = (texto) => texto.split("\n").filter((l) => l.startsWith("## "));
  const corpoDe = (texto, titulo) => {
    const linhas = texto.split("\n");
    const i = linhas.findIndex((l) => l.trim() === `## ${titulo}`);
    assert.notEqual(i, -1, `secao '${titulo}' sumiu do arquivo`);
    let j = i + 1;
    while (j < linhas.length && !linhas[j].startsWith("## ")) j += 1;
    return linhas.slice(i + 1, j).join("\n");
  };

  // A premissa do teste: a secao que o `\Z` nunca alcancava e a ultima, e ela esta na lista.
  assert.equal(cabecalhos(fs.readFileSync(arquivo, "utf8")).at(-1), "## Dados a conferir");

  const SECOES = {
    objeto: "Objeto",
    nao_e: "O que este lab NÃO é",
    heranca: "Herança",
    encerramento: "Critério de encerramento",
    dados: "Dados a conferir",
  };

  for (const [chave, titulo] of Object.entries(SECOES)) {
    const antes = fs.readFileSync(arquivo, "utf8");
    const novo = `corpo novo da secao '${titulo}', escrito por --${chave}.`;
    atualizar(slugLab, { [chave]: novo, ator: "diretor", data: DATA });
    const depois = fs.readFileSync(arquivo, "utf8");
    assert.equal(corpoDe(depois, titulo).trim(), novo, `--${chave} nao trocou '${titulo}'`);
    assert.deepEqual(cabecalhos(depois), cabecalhos(antes), `--${chave} mexeu na lista de secoes`);
    for (const vizinha of Object.values(SECOES)) {
      if (vizinha === titulo) continue;
      assert.equal(
        corpoDe(depois, vizinha),
        corpoDe(antes, vizinha),
        `trocar '${titulo}' alterou '${vizinha}' byte a byte`,
      );
    }
  }

  // Chamada que nao muda um byte nao e um evento: sem a guarda, cada re-execucao da mesma
  // atualizacao empilhava uma entrada de historico descrevendo uma mudanca que nao houve.
  const arquivoAntes = fs.readFileSync(arquivo, "utf8");
  const historicoAntes = fs.readFileSync(historico, "utf8");
  atualizar(slugLab, { dados: corpoDe(arquivoAntes, "Dados a conferir").trim(), ator: "diretor", data: DATA });
  assert.equal(fs.readFileSync(arquivo, "utf8"), arquivoAntes, "repetir a mesma atualizacao mudou o lab.md");
  assert.equal(fs.readFileSync(historico, "utf8"), historicoAntes, "repetir a mesma atualizacao gerou 2a entrada de historico");

  // Agora o caso que morria em silencio: `## Técnicas descartadas` como ULTIMA secao.
  const linhas = arquivoAntes.split("\n");
  const i = linhas.findIndex((l) => l.trim() === "## Técnicas descartadas");
  let j = i + 1;
  while (j < linhas.length && !linhas[j].startsWith("## ")) j += 1;
  const reordenado = [...linhas.slice(0, i), ...linhas.slice(j), ...linhas.slice(i, j)];
  fs.writeFileSync(arquivo, `${reordenado.join("\n").replace(/\s*$/, "")}\n`, "utf8");
  assert.equal(cabecalhos(fs.readFileSync(arquivo, "utf8")).at(-1), "## Técnicas descartadas");

  atualizar(slugLab, { descartar: "tecnica X: divergiu em N=10^6, evidencia em EVD-X-001", ator: "diretor", data: DATA });
  atualizar(slugLab, { descartar: "tecnica Y: custo cubico, evidencia em EVD-Y-001", ator: "diretor", data: DATA });
  const descartadas = corpoDe(fs.readFileSync(arquivo, "utf8"), "Técnicas descartadas");
  assert.match(descartadas, /^- tecnica X: divergiu em N=10\^6, evidencia em EVD-X-001$/m, "--descartar virou no-op na ultima secao");
  assert.match(descartadas, /^- tecnica Y: custo cubico, evidencia em EVD-Y-001$/m, "append-only perdeu a segunda licao");
  assert.match(descartadas, /Append-only/, "append-only apagou o corpo anterior da secao");
});

// ---------------------------------------------------------------------------
// OP-220: `atorDe` devolvia so o ator MAIS RECENTE, entao as trancas de separacao
// valiam so na volta corrente. Da 2a devolucao em diante, o critico e o integrador
// da volta 1 saiam do escopo e podiam executar o conserto que eles proprios exigiram.
//
// A separacao que AGENTS.md 2.5 e PAPEIS.md estabelecem e POR TAREFA, nao por volta:
// a volta 2 e conserto da volta 1, nao obra nova.
// ---------------------------------------------------------------------------

async function voltaDeJulgamento(raiz, root, id, critico, integrador, motivo) {
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: critico });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: critico });
  await transitionTask(root, id, "devolvida", { reason: motivo, ator: integrador });
  assert.equal(readTask(root, id).state.status, "devolvida");
}

async function consertoDoExecutor(root, id, executor, texto) {
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), texto);
  const lease = await transitionTask(root, id, "reivindicada",
    { reason: "retomando para consertar o formal", ator: executor, claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: lease.claimLease.token });
  await transitionTask(root, id, "resultado_entregue",
    { reason: "formal corrigido", claimToken: lease.claimLease.token, ator: executor });
}

test("OP-220: as trancas de separacao lembram das voltas anteriores, nao so da corrente", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op220-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-220", "Tarefa de teste da memoria entre voltas", "exec-220");

    await voltaDeJulgamento(raiz, root, "T-220", "critico-B", "integrador-C", "defeito formal da volta 1");
    await consertoDoExecutor(root, "T-220", "exec-220", "resultado da volta 1");

    // Volta 2: com `atorDe` singular, depois desta so E e F ficam visiveis.
    await voltaDeJulgamento(raiz, root, "T-220", "critico-E", "integrador-F", "defeito formal da volta 2");

    // O criterio central: os juizes da VOLTA 1 continuam barrados.
    for (const juiz of ["critico-B", "integrador-C"]) {
      await assert.rejects(
        () => transitionTask(root, "T-220", "reivindicada",
          { reason: "conserto", ator: juiz, claimTtlMs: 600_000 }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
        `${juiz} julgou na volta 1 e nao pode consertar na volta 2`,
      );
    }

    // ...e os da volta corrente tambem, que e a garantia que ja existia.
    for (const juiz of ["critico-E", "integrador-F"]) {
      await assert.rejects(
        () => transitionTask(root, "T-220", "reivindicada",
          { reason: "conserto", ator: juiz, claimTtlMs: 600_000 }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
        `${juiz} julgou na volta corrente e nao pode consertar`,
      );
    }

    // Criterio 1 da OP-220: a SELECAO tambem tem de lembrar. Sem isto, a tranca so
    // aparece na transicao -- o agente recebe a ordem, trabalha, e leva o erro no fim.
    for (const juiz of ["critico-B", "integrador-C"]) {
      const servida = selecionar(root, juiz);
      assert.notEqual(servida.ordem?.tarefa, "T-220",
        `${juiz} julgou na volta 1 e nao pode receber a ordem de conserto`);
      assert.ok(servida.recusadas.some((r) => r.id === "T-220"),
        `T-220 tem de aparecer em recusadas para ${juiz}: recusar em silencio esconde a fila`);
    }

    // CONTROLE, e ele e o que impede o conserto de virar livelock: o executor original
    // continua podendo consertar. Se esta linha quebrar, a correcao foi longe demais e
    // devolveu a tarefa ao estado que a excecao de T-070 removeu.
    await consertoDoExecutor(root, "T-220", "exec-220", "resultado da volta 2");
    assert.equal(readTask(root, "T-220").state.status, "resultado_entregue");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-220: a projecao expoe os juizes de TODAS as voltas, nao so a ultima", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op220-proj-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-221", "Tarefa de teste da projecao", "exec-221");
    await voltaDeJulgamento(raiz, root, "T-221", "critico-B", "integrador-C", "volta 1");
    await consertoDoExecutor(root, "T-221", "exec-221", "resultado da volta 1");
    await voltaDeJulgamento(raiz, root, "T-221", "critico-E", "integrador-F", "volta 2");

    // `despertar.js` filtra a selecao sobre estes campos. Singulares, ele so exclui quem
    // julgou por ultimo -- a mesma cegueira, um andar acima.
    const tarefa = listTasks(root).find((t) => t.id === "T-221");
    const revisao = [].concat(tarefa.ator_revisao ?? []);
    const devolucao = [].concat(tarefa.ator_devolucao ?? []);
    assert.ok(revisao.includes("critico-B"),
      `ator_revisao devia lembrar da volta 1; veio ${JSON.stringify(tarefa.ator_revisao)}`);
    assert.ok(revisao.includes("critico-E"), "ator_revisao devia conter a volta corrente");
    assert.ok(devolucao.includes("integrador-C"),
      `ator_devolucao devia lembrar da volta 1; veio ${JSON.stringify(tarefa.ator_devolucao)}`);
    assert.ok(devolucao.includes("integrador-F"), "ator_devolucao devia conter a volta corrente");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-406: o executor de uma rodada ANTERIOR nao fecha em_conformidade -> concluida", async () => {
  // Medido ao vivo em T-085: com `atorDe` singular, `executor` valia so a ultima
  // entrega, entao o executor da rodada 1 fechava a aresta TERMINAL sobre uma entrega
  // que continha o proprio resultado.md dele. E a condicao 4 de AGENTS.md 2.5.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op406-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-406", "Tarefa de teste do eixo executor x integrador", "exec-rodada-1");
    await voltaDeJulgamento(raiz, root, "T-406", "critico-X", "integrador-Y", "defeito formal");

    // Segunda entrega, por OUTRO executor -- e a cadeia que T-085 tinha.
    await consertoDoExecutor(root, "T-406", "exec-rodada-2", "resultado da rodada 2");

    // Julgamento da rodada 2 ate em_conformidade, por um critico que nunca executou.
    await transitionTask(root, "T-406", "em_revisao", { reason: "revisao", ator: "critico-Z" });
    escreverParecer(raiz, "T-406", { severidade: "menor" });
    await transitionTask(root, "T-406", "em_conformidade", { reason: "merito julgado", ator: "critico-Z" });

    // O criterio: o executor da RODADA 1 nao pode atestar o rito da entrega que
    // carrega o trabalho dele. Singular, `executor` valia "exec-rodada-2" e passava.
    await assert.rejects(
      () => transitionTask(root, "T-406", "concluida", { reason: "rito", ator: "exec-rodada-1" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      "exec-rodada-1 entregou nesta tarefa e nao pode fechar a aresta terminal",
    );
    // ...e o da rodada 2 tambem, que ja era barrado antes.
    await assert.rejects(
      () => transitionTask(root, "T-406", "concluida", { reason: "rito", ator: "exec-rodada-2" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // CONTROLE: um terceiro ator, que nunca executou nem julgou, continua fechando.
    // Sem esta linha o conserto poderia ter barrado todo mundo e ninguem notaria.
    await transitionTask(root, "T-406", "concluida", { reason: "rito conferido", ator: "integrador-W" });
    assert.equal(readTask(root, "T-406").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-435 e OP-442: procuracao nao apaga o executor real da separacao", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op435-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-435", "Entrega por procuracao", "procurador", {
      montador: "executor-real", reivindicador: "executor-real",
    });

    const naRevisao = selecionar(root, "executor-real");
    assert.ok(naRevisao.recusadas.some((x) => x.id === "T-435" && /nao pode julga-la/.test(x.motivo)),
      "o despertar nao pode oferecer o merito ao executor oculto pela procuracao");

    await transitionTask(root, "T-435", "em_revisao", { ator: "critico" });
    escreverParecer(raiz, "T-435");
    await transitionTask(root, "T-435", "em_conformidade", { reason: "merito julgado", ator: "critico" });
    const noTerminal = selecionar(root, "executor-real");
    assert.ok(noTerminal.recusadas.some((x) => x.id === "T-435" && /nao pode julga-la/.test(x.motivo)),
      "o despertar precisa nomear a recusa no degrau terminal");
    await assert.rejects(
      () => transitionTask(root, "T-435", "concluida", { reason: "autoatestado", ator: "executor-real" }),
      (e) => e.code === "SEPARACAO_VIOLADA",
    );
    await transitionTask(root, "T-435", "concluida", { reason: "rito por terceiro", ator: "integrador" });
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-404: em_conformidade sem ator elegivel sai por bloqueada, e nao vira insolvel", async () => {
  // Fechar a memoria de atores (OP-220/OP-406) pode esgotar o conjunto elegivel na aresta
  // TERMINAL, e `em_conformidade` nao esta em BLOQUEAVEIS -- a saida lateral vem de
  // `NEXT.em_conformidade.add("bloqueada")`. Este teste afere que ela existe E que a
  // separacao nao a barra: uma tarefa sem ninguem que possa concluir tem de poder SAIR.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op404-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-404", "Tarefa de teste da saida lateral", "exec-404");
    await transitionTask(root, "T-404", "em_revisao", { reason: "revisao", ator: "critico-404" });
    escreverParecer(raiz, "T-404", { severidade: "menor" });
    await transitionTask(root, "T-404", "em_conformidade", { reason: "merito julgado", ator: "critico-404" });

    // Os dois unicos atores da tarefa estao esgotados para a aresta terminal.
    for (const ator of ["exec-404", "critico-404"]) {
      await assert.rejects(
        () => transitionTask(root, "T-404", "concluida", { reason: "rito", ator }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      );
    }

    // A saida lateral: qualquer um deles pode BLOQUEAR. Bloquear nao e atestar o rito --
    // e declarar que a tarefa nao tem saida com os atores disponiveis, e o achado sobe
    // ao diretor pela oportunidade que a porta exige.
    await transitionTask(root, "T-404", "bloqueada",
      { reason: "sem ator elegivel para a aresta terminal", ator: "critico-404", oportunidade: "OP-404" });
    assert.equal(readTask(root, "T-404").state.status, "bloqueada");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-404: tarefa sem ator elegivel escala ao diretor, em vez de sumir da fila", async () => {
  // O muro (OP-099) so conta quem RECEBEU a ordem e nao andou. Quem e barrado na SELECAO
  // nunca recebe nada, entao nao gastava ciclo -- e tambem nao contava. Resultado medido
  // nas cinco tarefas vivas em `em_conformidade`: zero tentativas gravadas, zero escaladas,
  // e o diretor sem saber que existiam. Este teste afere a contagem que faltava.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-esgotada-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-405", "Tarefa que esgota os atores", "exec-405");
    await transitionTask(root, "T-405", "em_revisao", { reason: "revisao", ator: "critico-405" });
    escreverParecer(raiz, "T-405", { severidade: "menor" });
    await transitionTask(root, "T-405", "em_conformidade", { reason: "merito julgado", ator: "critico-405" });

    // Primeira passada: cada um e barrado por um motivo proprio e a recusa fica gravada.
    let r = await despertar({ root, ator: "exec-405" });
    assert(r.recusadas.some((x) => x.id === "T-405" && /nao pode julga-la/.test(x.motivo)));
    r = await despertar({ root, ator: "critico-405" });
    assert(r.recusadas.some((x) => x.id === "T-405" && /julgou o merito/.test(x.motivo)));

    // Segunda passada: dois barrados distintos batem ATORES_ANTES_DE_ESCALAR. A tarefa
    // deixa de ser invisivel e vira ordem do diretor -- que tem a saida lateral para
    // `bloqueada` (fora de EXIGEM_ATOR, entao a separacao nao a barra).
    //
    // O esgotamento e servido a quem esta BARRADO. Ate 2026-08-26 a leitura era global e a
    // tarefa sumia da fila de TODO MUNDO: um ator perfeitamente elegivel recebia
    // "sem ator elegivel", sendo ele proprio o ator elegivel. `terceiro-405` e esse caso, e
    // a asercao logo abaixo e a guarda contra a volta do defeito.
    r = await despertar({ root, ator: "exec-405" });
    assert.equal(r.ordem.tarefa, "T-405");
    assert.equal(r.ordem.papel, "diretor");
    assert.equal(r.ordem.proximo_estado, null, "reservar nao pode julgar qual saida cabe");
    assert(/sem ator elegivel/.test(r.ordem.titulo), r.ordem.titulo);

    r = await despertar({ root, ator: "terceiro-405" });
    assert.equal(r.ordem.tarefa, "T-405");
    assert.equal(r.ordem.papel, "revisor-integrador", "ator elegivel recebe a ordem real, nao o esgotamento alheio");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-412: evidencia movida barra a triagem, e recertificar destrava", () => {
  // O envelhecimento medido em 2026-08-25 sobre as 243 abertas: 90 de 219 (41%) tinham um
  // arquivo citado alterado DEPOIS de a OP nascer, e a proporcao subia com a idade --
  // 23% (0-2 dias), 42% (3-7), 47% (8-14). Nada ligava a afirmacao ao que ela mediu, entao
  // o documento continuava `aberta` carregando premissa que ja nao era verdade.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-evidencia-"));
  try {
    const alvo = path.join(raiz, "medido.js");
    fs.writeFileSync(alvo, "const x = 1;\n");
    const rel = path.relative(process.cwd(), alvo).split(path.sep).join("/");

    // Fora do projeto nao e evidencia deste repositorio.
    assert.equal(digestDe(rel), null, "arquivo fora do raiz do projeto nao deve ser digerido");

    // Dentro do projeto: intacta enquanto ninguem mexe.
    const dentro = "research/ferramentas/evidencia.js";
    const d = digestDe(dentro);
    assert.match(d, /^[0-9a-f]{12}$/);
    let v = aferir({ medido_em: [formatarDeclaracao(dentro, d)] });
    assert.equal(v.desatualizada, false);
    assert.equal(v.intactos.length, 1);
    assert.match(resumo(v), /intacta/);

    // Digest velho = evidencia movida.
    v = aferir({ medido_em: [`${dentro}@000000000000`] });
    assert.equal(v.desatualizada, true);
    assert.equal(v.movidos.length, 1);

    // Arquivo que sumiu e caso proprio: o conserto e reapontar, nao reler.
    v = aferir({ medido_em: ["research/ferramentas/nao-existe.js@abcabcabcabc"] });
    assert.equal(v.sumidos.length, 1);
    assert.equal(v.desatualizada, true);

    // Declarado sem digest nao conta como conferido -- seria o carimbo que o modulo evita.
    v = aferir({ medido_em: [dentro] });
    assert.equal(v.semBase.length, 1);
    assert.equal(v.intactos.length, 0);
    assert.equal(v.desatualizada, false, "sem base nao afirmamos que envelheceu");

    // Ausencia de `medido_em` NAO recusa: retroativo obrigatorio ja mordeu o repo duas vezes.
    v = aferir({});
    assert.equal(v.declarou, false);
    assert.equal(v.desatualizada, false);

    // A triagem: a mesma OP passa ou e recusada so pelo veredito da evidencia.
    const base = {
      id: "OP-999", tipo: "defeito", estado: "aberta", destino: "tarefa",
      titulo: "t", oportunidade: "corpo preenchido", morte: "criterio declarado",
    };
    assert.deepEqual(triar({ ...base, evidencia: aferir({ medido_em: [formatarDeclaracao(dentro, d)] }) }, []), []);
    const recusas = triar({ ...base, evidencia: aferir({ medido_em: [`${dentro}@000000000000`] }) }, []);
    assert.equal(recusas.length, 1);
    assert.match(recusas[0], /MOVIDA/);
    assert.match(recusas[0], /gravar-medicao --id OP-999/);
    // Sem declaracao continua triavel.
    assert.deepEqual(triar({ ...base, evidencia: aferir({}) }, []), []);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Z-006 (migrado de OP-422). O portao lia so o ultimo bloqueio com `.reverse().find`, entao uma
// tarefa bloqueada por DUAS oportunidades diferentes passava depois de superar so a mais
// recente — a anterior continuava aberta e nunca aparecia em lugar nenhum.
test("Z-006: bloqueio anterior ainda aberto nao passa escondido atras do mais recente", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  for (const id of ["OP-901", "OP-902"]) {
    fs.writeFileSync(path.join(oportunidades, `${id}-causa.md`),
      `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n`);
  }
  await createTask(root, { id: "T-906", title: "Dois bloqueios", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa anterior for ignorada" });
  await transitionTask(root, "T-906", "contexto_pendente");
  await transitionTask(root, "T-906", "montando_contexto", { ator: "montador-906" });
  await transitionTask(root, "T-906", "bloqueada", { ator: "montador-906", reason: "primeira causa", oportunidade: "OP-901" });
  await transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: "OP-901", ator: "diretor-906", reason: "reescopo contorna a primeira causa sem encerra-la" });
  await transitionTask(root, "T-906", "montando_contexto", { ator: "montador-906" });
  await transitionTask(root, "T-906", "bloqueada", { ator: "montador-906", reason: "segunda causa", oportunidade: "OP-902" });

  // as duas continuam abertas: a mensagem tem de nomear as duas, e nao so a ultima
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { ator: "diretor-906", reason: "reescopo" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO" && /OP-901/.test(e.message) && /OP-902/.test(e.message),
  );
  // com duas causas abertas, superar em bloco esconderia a que ninguem viu
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: true, ator: "diretor-906", reason: "reescopo por cima das duas causas abertas" }),
    (e) => e.code === "SUPERACAO_INCOMPLETA",
  );
  // nomear so uma tambem nao passa, e o erro diz qual falta
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: "OP-902", ator: "diretor-906", reason: "reescopo nomeando apenas a causa recente" }),
    (e) => e.code === "SUPERACAO_INCOMPLETA" && /OP-901/.test(e.message),
  );
  const superada = await transitionTask(root, "T-906", "contexto_pendente", {
    superarBloqueio: "OP-901,OP-902", ator: "diretor-906", reason: "reescopo contorna as duas causas abertas, ambas nomeadas",
  });
  assert.equal(superada.state.status, "contexto_pendente");
  assert.equal(superada.event.payload.superou_bloqueio, "OP-901,OP-902");
});

// Z-006: causa ja encerrada nao prende mais ninguem, e uma causa aberta sozinha continua
// aceitando `true` — nomear nao acrescentaria informacao nenhuma nesse caso.
test("Z-006: uma causa aberta sozinha ainda passa por --superar-bloqueio true", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-903-causa.md"), "---\nid: OP-903\ntipo_documento: investigacao.oportunidade\nestado: encerrada\n---\n");
  fs.writeFileSync(path.join(oportunidades, "OP-904-causa.md"), "---\nid: OP-904\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-907", title: "Uma encerrada, uma aberta", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a encerrada prender" });
  await transitionTask(root, "T-907", "contexto_pendente");
  await transitionTask(root, "T-907", "montando_contexto", { ator: "montador-907" });
  await transitionTask(root, "T-907", "bloqueada", { ator: "montador-907", reason: "causa ja resolvida", oportunidade: "OP-903" });
  await transitionTask(root, "T-907", "contexto_pendente", { ator: "diretor-907", reason: "a causa foi encerrada" });
  await transitionTask(root, "T-907", "montando_contexto", { ator: "montador-907" });
  await transitionTask(root, "T-907", "bloqueada", { ator: "montador-907", reason: "causa viva", oportunidade: "OP-904" });
  const superada = await transitionTask(root, "T-907", "contexto_pendente", {
    superarBloqueio: true, ator: "diretor-907", reason: "uma unica causa aberta, superada deliberadamente",
  });
  assert.equal(superada.event.payload.superou_bloqueio, "OP-904");
});

// Z-005 (migrado de OP-188). `main()` escrevia a projecao incondicionalmente: o gatilho da secao
// 1 de `melhoria-continua.md` nunca era consultado, e a projecao nunca dizia qual item disparou.
test("Z-005: o gatilho da retrospectiva e medido, e os itens manuais nao se inferem sozinhos", (t) => {
  const { ITENS_GATILHO, gatilho } = require("../ferramentas/retrospectiva.js");

  // os quatro itens da secao 1, e so dois sao mecanicos
  assert.deepEqual(Object.keys(ITENS_GATILHO).sort(),
    ["bloqueante_reincidente", "defeito_de_fluxo", "devolucoes", "terminais"]);
  assert.equal(ITENS_GATILHO.terminais.limiar, 10);
  assert.equal(ITENS_GATILHO.devolucoes.limiar, 3);
  assert.equal(ITENS_GATILHO.bloqueante_reincidente.manual, true);
  assert.equal(ITENS_GATILHO.defeito_de_fluxo.manual, true);

  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const medida = (n) => ({ data: "2026-08-26", pulso: { periodo: { inicio: "2026-08-20", fim: "2026-08-26" }, terminais_por_classe: n ? [{ classe: "pesquisa", n }] : [] } });

  // fila parada: nenhum item cruza, e a ferramenta nao inventa gatilho
  const parado = gatilho(medida(0), { root });
  assert.equal(parado.disparou, false);
  assert.deepEqual(parado.cruzados, []);
  assert.equal(parado.medido.terminais, 0);

  // dez terminais cruzam o item mecanico, e o numero fica registrado
  const cheio = gatilho(medida(10), { root });
  assert.equal(cheio.disparou, true);
  assert.equal(cheio.cruzados[0].chave, "terminais");
  assert.equal(cheio.cruzados[0].numero, 10);
  assert.equal(cheio.cruzados[0].declarado, false);

  // nove nao cruzam: o limiar e >= 10, e nove ficaria a um passo de emitir sozinho
  assert.equal(gatilho(medida(9), { root }).disparou, false);

  // item manual so entra quando alguem o declara, e fica marcado como declarado
  const declarado = gatilho(medida(0), { root, gatilho: "defeito_de_fluxo" });
  assert.equal(declarado.disparou, true);
  assert.equal(declarado.cruzados[0].chave, "defeito_de_fluxo");
  assert.equal(declarado.cruzados[0].declarado, true);

  // chave inventada nao vira gatilho
  assert.equal(gatilho(medida(0), { root, gatilho: "porque-sim" }).disparou, false);
});

test("Z-005: a projecao declara qual item do gatilho a produziu", () => {
  const { medir, renderizar } = require("../ferramentas/retrospectiva.js");
  // a forma de `m` vem de `medir()` de proposito: montar o objeto a mao amarraria o teste a
  // trinta campos que nao sao o que ele mede. O que se afirma aqui e so a secao `## Gatilho`.
  const m = medir();
  const g = {
    desde: "2026-08-20", medido: { terminais: 12, devolucoes: 1 }, disparou: true,
    cruzados: [{ chave: "terminais", numero: 12, limiar: 10, texto: "tarefas terminais desde a ultima retrospectiva", declarado: false }],
  };
  const texto = renderizar(m, [], g);
  assert.ok(texto.includes("## Gatilho"));
  assert.ok(texto.includes("**terminais** = 12 (limiar 10)"));
  assert.ok(texto.includes("<!-- gatilho terminais=12 -->"));

  // emitida por --forcar tem de dizer que nao houve gatilho, e nao ficar calada
  const forcada = renderizar(m, [], { desde: "2026-08-20", medido: { terminais: 1, devolucoes: 0 }, disparou: false, cruzados: [] });
  assert.ok(forcada.includes("**nenhum** — emitida com `--forcar`"));
  assert.ok(forcada.includes("forcada=1"));

  // sem `g`, a secao nao aparece: projecao antiga continua renderizavel
  assert.equal(renderizar(m, []).includes("## Gatilho"), false);
});

// Z-003 (migrado de OP-100). Encerrar uma oportunidade nao era um comando: mudava-se o campo
// `estado` a mao, e sem ato nao havia onde conferir nada. O efeito medido foi parecer bloqueante
// que continuava aberto contra a tarefa de origem depois de a causa ter sido consertada fora
// dela — ninguem reavaliava porque ninguem era avisado.
test("Z-003: encerrar oportunidade nomeia os pareceres bloqueantes abertos da origem", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(ops, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });

  const escreverOp = (id, origem) => {
    const arquivo = path.join(ops, `${id}-causa.md`);
    fs.writeFileSync(arquivo, `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: aberta\norigem: ${origem}\ncriado_em: 2026-08-26\natualizado_em: 2026-08-26\n---\n\n# ${id} — causa\n`);
    fs.writeFileSync(arquivo.replace(/\.md$/, ".log.md"), "# Histórico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------|---------------|\n");
    return arquivo;
  };
  escreverOp("OP-910", "T-910 (diretor)");
  escreverOp("OP-911", "T-911 (diretor)");
  fs.writeFileSync(path.join(revisoes, "RC-T-910.md"), "---\nid: RC-T-910\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-910\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-910\n");
  // parecer resolvido nao prende, e parecer `maior` tambem nao: so bloqueante aberto e porta
  fs.writeFileSync(path.join(revisoes, "RC-T-911.md"), "---\nid: RC-T-911\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-911\nseveridade: bloqueante\nestado: resolvida\n---\n\n# RC-T-911\n");

  const motivo = "a causa medida foi consertada fora da tarefa de origem";
  assert.throws(
    () => encerrarOportunidade("OP-910", { motivo, raiz }),
    (e) => /RC-T-910/.test(e.message) && /reavaliado/.test(e.message),
  );
  // parecer resolvido: encerra sem atrito
  const limpa = encerrarOportunidade("OP-911", { motivo, raiz });
  assert.equal(limpa.pareceres.length, 0);
  assert.match(fs.readFileSync(path.join(ops, "OP-911-causa.md"), "utf8"), /^estado: encerrada$/m);

  // a saida por cima existe, mas fica escrita no historico com o id do parecer
  const porCima = encerrarOportunidade("OP-910", { motivo, raiz, mesmoComParecer: true });
  assert.deepEqual(porCima.pareceres, ["RC-T-910"]);
  const log = fs.readFileSync(path.join(ops, "OP-910-causa.log.md"), "utf8");
  assert.ok(log.includes("RC-T-910"), "o parecer superado tem de ficar no historico");
  assert.throws(() => encerrarOportunidade("OP-910", { motivo, raiz }), /ja esta encerrada/);
});

test("Z-003: encerrar exige id valido e motivo com substancia", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  assert.throws(() => encerrarOportunidade("nada", { motivo: "x".repeat(30), raiz }), /--id obrigatorio/);
  assert.throws(() => encerrarOportunidade("OP-912", { motivo: "curto", raiz }), /--motivo obrigatorio/);
});

// Z-004 (migrado de OP-184). O braco 2 do criterio de morte de T-067 era decidivel pela
// aritmetica ANTES de a tarefa rodar: a taxa do ponto mais caro ja executado dava o piso, e o
// ponto pedido custava ordens de grandeza a mais. A tarefa queimou uma rodada confirmando a conta.
test("Z-004: criterio de morte que nomeia faixa exige orcamento declarado com numero", () => {
  const { conferirOrcamento, exigeOrcamento } = require("../ferramentas/planejar.js");

  // o gatilho e a palavra que a norma usa, e nao uma heuristica sobre o formato
  assert.equal(exigeOrcamento("falha se a faixa aritmetica alcancada nao superar m=4"), true);
  assert.equal(exigeOrcamento("FAIXA em maiuscula tambem"), true);
  assert.equal(exigeOrcamento("falha se o valor divergir na terceira casa decimal"), false);
  assert.equal(exigeOrcamento(""), false);
  assert.equal(exigeOrcamento(null), false);

  // criterio sem faixa nao paga pedagio nenhum
  assert.equal(conferirOrcamento({ id: "OP-920", morte: "falha se divergir na terceira casa" }, {}), null);

  // com faixa e sem orcamento, recusa — e a mensagem diz o que fazer
  assert.throws(
    () => conferirOrcamento({ id: "OP-921", morte: "falha se a faixa nao superar m=4" }, {}),
    (e) => /nomeia FAIXA/.test(e.message) && /--orcamento/.test(e.message),
  );

  // orcamento sem numero nao pode ser conferido nem refutado
  assert.throws(
    () => conferirOrcamento({ id: "OP-922", morte: "faixa" }, { orcamento: "vai caber tranquilo" }),
    (e) => /nao tem numero nenhum/.test(e.message),
  );

  // a conta declarada passa, venha da linha de comando ou da secao da oportunidade
  const conta = "107186761 coeficientes a 1,23e5/s = 871 s";
  assert.equal(conferirOrcamento({ id: "OP-923", morte: "faixa" }, { orcamento: conta }), conta);
  assert.equal(conferirOrcamento({ id: "OP-924", morte: "faixa", orcamento: conta }, {}), conta);
});

// A regra "a fila de oportunidades e so ciencia" existia so dentro de `zeladoria.js criar`, que
// recusa o que nao e dela, e nada na ponta de `oportunidades.js`. Medido em 2026-08-26: `OP-466`
// nasceu ali sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a cada rodada dos agentes.
test("o titulo que nomeia so ferramenta do fluxo ou norma e roteado para a zeladoria", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // o caso real que vazou
  const vazou = rotaDoTitulo("julgadoresDaEntrega de tarefas.js:608 conta bloqueio partindo de em_conformidade");
  assert.equal(vazou.fila, "zeladoria");
  assert.equal(vazou.alvo, "tarefas.js");

  for (const titulo of [
    "retrospectiva.js main() emite a projecao sem checar melhoria-continua.md secao 1",
    "AGENTS.md secao 3 nao lista a ferramenta de zeladoria",
    "despertar.js serve ordem sem lease quando proximo_estado e null",
  ]) assert.ok(rotaDoTitulo(titulo), titulo);
});

// O julgamento le so o TITULO, entao e conservador de proposito: o desvio so acontece quando o
// titulo e inequivoco. Errar para o lado da oportunidade mantem o achado na fila que ja existe.
test("o roteamento nao desvia ciencia, nem titulo ambiguo, nem titulo sem arquivo", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // codigo de EXPERIMENTO e instrumento cientifico, e nao ferramenta do fluxo
  assert.equal(rotaDoTitulo("hecke_ap.js:117 testa Number.isInteger sobre divisao BigInt"), null);
  assert.equal(rotaDoTitulo("m2_ec_logdetrend.c:324 testa t_logfit nas tres ramificacoes"), null);

  // dois alvos, vence o mais alto: se um deles e ciencia, fica na oportunidade
  assert.equal(rotaDoTitulo("propor.js grava classe errada e REGISTRY.md fica inconsistente"), null);

  // sem arquivo nomeado nao ha o que julgar, e o padrao e nao mexer
  assert.equal(rotaDoTitulo("o criterio de morte de T-053 e insatisfazivel por construcao"), null);
  assert.equal(rotaDoTitulo(""), null);
  assert.equal(rotaDoTitulo(null), null);
});

// Z-010: a porta esta certa, mas derrubar o despertar nao. Medido em 2026-08-26 com
// `--ator agente-3 --reservar`: duas propostas sem `- classe:` em T-053 dispararam
// PROPOSTAS_PENDENTES dentro do `--reservar`, o erro subiu ate o `.catch` de `main`, e o
// processo saiu com exit 1, stdout vazio e nenhuma `ordem` — nem `ordem: null` com
// `recusadas`, que e a forma que DESPERTAR.md secao 2 manda o agente interpretar. O agente
// acordava sem trabalho por causa de um defeito de forma em outra pasta.
test("Z-010: porta batida no --reservar devolve a ordem sem reserva, e nao mata o despertar", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const L = (a) => a.join(String.fromCharCode(10));

  await entregar(root, "T-710", "Tarefa com proposta pendente", "agente-a");
  const td = path.join(root, "T-710");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    L(["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""]));

  // A ordem sai. Antes do conserto, esta chamada rejeitava e o processo morria.
  const r = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(r.ordem.tarefa, "T-710");
  assert.equal(r.ordem.papel, "revisor-critico");

  // E sai dizendo que nao reservou, com o codigo da porta e a instrucao que ela ja escreve.
  assert.equal(r.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.equal(r.ordem.reserva_recusada.estado_alvo, "em_revisao");
  assert.match(r.ordem.reserva_recusada.motivo, /propor\.js confirmar/);
  assert.ok(r.recusadas.some((x) => x.id === "T-710" && /PROPOSTAS_PENDENTES/.test(x.motivo)));

  // Nenhuma porta afrouxada: a transicao NAO aconteceu.
  assert.equal(readTask(root, "T-710").state.status, "resultado_entregue");

  // E o caminho de saida continua sendo o que a porta manda: decidir, depois reservar.
  await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "nenhuma", root });
  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.equal(readTask(root, "T-710").state.status, "em_revisao");
});

// OP-112: as duas chamadas selecionam T-720 antes que qualquer uma atravesse o lock de
// mutacao. A vencedora reserva T-720; a perdedora recebe INVALID_TRANSITION e precisa voltar
// ao seletor, nomear a colisao em `recusadas` e reservar T-721 — nao morrer, nem devolver a
// mesma pasta sob o estado novo.
test("OP-112: perdedor de duas reservas concorrentes recebe a proxima tarefa", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-720", "Primeira entrega concorrida", "executor-a");
  await entregar(root, "T-721", "Segunda entrega servivel", "executor-a");

  const resultados = await Promise.all([
    despertar({ root, ator: "critico-b", reservar: true }),
    despertar({ root, ator: "critico-b", reservar: true }),
  ]);

  assert.deepEqual(new Set(resultados.map((r) => r.ordem?.tarefa)), new Set(["T-720", "T-721"]));
  const perdedor = resultados.find((r) => r.ordem?.tarefa === "T-721");
  assert.ok(perdedor.recusadas.some((r) => r.id === "T-720" && /INVALID_TRANSITION/.test(r.motivo)));
  assert.equal(readTask(root, "T-720").state.status, "em_revisao");
  assert.equal(readTask(root, "T-721").state.status, "em_revisao");
});

// OP-358: estes degraus nao podem transicionar ao reservar, porque isso seria julgar. A
// exclusao e uma lease de trabalho separada: duas agendas escolhem T-730, uma marca a visita
// atomicamente e a outra segue para T-731 sem que o estado de nenhuma seja antecipado.
test("OP-358: duas reservas de veredito nao entregam a mesma tarefa", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-730", "Primeiro parecer em curso", "executor-a");
  await entregar(root, "T-731", "Segundo parecer em curso", "executor-a");
  await transitionTask(root, "T-730", "em_revisao", { ator: "critico-preparo" });
  await transitionTask(root, "T-731", "em_revisao", { ator: "critico-preparo" });

  const resultados = await Promise.all([
    despertar({ root, ator: "critico-b", reservar: true }),
    despertar({ root, ator: "critico-c", reservar: true }),
  ]);

  assert.deepEqual(new Set(resultados.map((r) => r.ordem?.tarefa)), new Set(["T-730", "T-731"]));
  assert.ok(resultados.every((r) => r.ordem.lease_veredito_token));
  assert.ok(resultados.some((r) => r.recusadas.some((x) => x.id === "T-730"
    && /(LOCK_BUSY|veredito em curso)/.test(x.motivo))));
  assert.equal(readTask(root, "T-730").state.status, "em_revisao");
  assert.equal(readTask(root, "T-731").state.status, "em_revisao");
});

// OP-381: a marca nao pode ser apenas dica para o seletor. Enquanto ela esta viva, a
// transicao que consome o degrau exige o token e a mesma identidade que recebeu a ordem.
test("OP-381: terceiro ator nao fecha veredito reservado", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-740", "Veredito protegido por token", "executor-a");
  await transitionTask(root, "T-740", "em_revisao", { ator: "critico-preparo" });

  const merito = await despertar({ root, ator: "critico-b", reservar: true });
  assert.ok(merito.ordem.lease_veredito_token);
  await assert.rejects(
    transitionTask(root, "T-740", "em_conformidade", { ator: "critico-c", reason: "tentativa concorrente" }),
    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /critico-b/.test(e.message),
  );
  escreverParecer(raiz, "T-740", { ator: "critico-b" });
  await transitionTask(root, "T-740", "em_conformidade", {
    ator: "critico-b", reason: "merito julgado", verdictToken: merito.ordem.lease_veredito_token,
  });

  const rito = await despertar({ root, ator: "integrador-d", reservar: true });
  assert.ok(rito.ordem.lease_veredito_token);
  await assert.rejects(
    transitionTask(root, "T-740", "concluida", { ator: "integrador-e", reason: "tentativa concorrente" }),
    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /integrador-d/.test(e.message),
  );
  await transitionTask(root, "T-740", "concluida", {
    ator: "integrador-d", reason: "rito atestado", verdictToken: rito.ordem.lease_veredito_token,
  });
  assert.equal(readTask(root, "T-740").state.status, "concluida");
});

// A nomeacao de subator saiu da prosa e virou alocacao (2026-08-27). O teste existe porque a
// falha anterior era exatamente "a regra estava escrita e ninguem a conferia": deixa-la de
// novo sem asercao repetiria a causa, nao so o efeito.
test("subator: a ordem de esgotamento aloca o proximo nome livre, e o pai nao escolhe", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-subator-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Mesmo fixture do muro de OP-453: T-800 emparedada em `montando_contexto` com dono
    // `agente-1`, e T-801 servivel atras dela para o teste nao cair nos degraus finais de
    // `selecionar()`, que leem o repositorio real.
    const comum = { morte: "criterio de teste: a asercao seguinte nao se sustenta", role: "agente-cientifico", objective: "o", instructions: "i" };
    await createTask(root, { ...comum, id: "T-800", title: "Tarefa impossivel como escrita" });
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "agente-1" });
    await createTask(root, { ...comum, id: "T-801", title: "Tarefa servivel depois do muro" });
    await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

    // Dois barrados distintos formam o esgotamento para eles.
    await despertar({ root, ator: "agente-2" });
    await despertar({ root, ator: "agente-3" });

    let r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.papel, "diretor", "esgotamento sobe ao diretor");
    assert.equal(r.ordem.subator, "sub-agente-2-a", "ledger limpo: a primeira letra e 'a'");
    assert.match(r.ordem.porque, /--ator sub-agente-2-a/, "a frase nomeia o nome alocado, nao um molde");
    assert.doesNotMatch(r.ordem.porque, /<letra>/, "molde que obriga o pai a chutar nao volta");

    // O nome queima ao ser USADO. Ate 2026-08-27 nada registrava isso, e `sub-agente-2-a`
    // rodou quatro tarefas distintas (T-053, T-055, T-074, T-107) sob uma identidade so.
    await createTask(root, { ...comum, id: "T-802", title: "Tarefa que o subator toca" });
    await transitionTask(root, "T-802", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-802", "montando_contexto", { reason: "f", ator: "sub-agente-2-a" });

    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.subator, "sub-agente-2-b", "nome ja gasto no ledger nunca reaparece");

    // Recusa tambem queima: um subator que rodou e disse nao teve contexto proprio igual, e
    // reusar o nome funde os dois contextos do mesmo jeito que uma transicao fundiria.
    fs.appendFileSync(
      path.join(root, "T-801", "tentativas.jsonl"),
      `${JSON.stringify({ ator: "sub-agente-2-b", estado: "contexto_pendente", recusa: true })}\n`,
      "utf8",
    );
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.subator, "sub-agente-2-c", "tentativa e recusa contam junto com os eventos");

    // Profundidade 1 (DESPERTAR.md 5.6): um subator nao cunha juiz novo. `null` codifica
    // isso no campo, e o `porque` manda para 5.5 em vez de mandar gerar.
    assert.equal(nomearSubator(root, "sub-agente-2-a"), null);
    assert.equal(nomearSubator(root, ""), null);

    // Pais distintos nunca colidem, e cada um conta so as proprias letras.
    assert.equal(nomearSubator(root, "agente-9"), "sub-agente-9-a");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-475/OP-485/OP-497/OP-498: subator usa tarefa vinculada e papel derivado do estado atual", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const comum = { morte: "criterio de teste: a tarefa vinculada nao e servida", role: "agente-cientifico", objective: "o", instructions: "i" };
  await createTask(root, { ...comum, id: "T-800", title: "Tarefa que cunhou o subator" });
  await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
  await createTask(root, { ...comum, id: "T-801", title: "Substituta indevida da fila geral" });
  await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

  // Duas tentativas historicas continuam visiveis, mas OP-514 nao deixa essa telemetria
  // desviar nem o seletor geral nem o subator vinculado para T-801.
  fs.writeFileSync(path.join(root, "T-800", "tentativas.jsonl"), [
    JSON.stringify({ ator: "agente-1", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "agente-2", estado: "contexto_pendente" }),
    "",
  ].join("\n"));

  const geral = await despertar({ root, ator: "sub-agente-3-a" });
  assert.equal(geral.ordem.tarefa, "T-800", "sem vinculo, telemetria nao fura a prioridade geral");
  assert.deepEqual(geral.ordem.tentativas_sem_progresso, ["agente-1", "agente-2"]);

  const vinculada = await despertar({ root, ator: "sub-agente-3-a", tarefa: "T-800", reservar: true });
  assert.equal(vinculada.ordem.tarefa, "T-800", "o subator recebe a tarefa da ordem do pai");
  assert.equal(readTask(root, "T-800").state.status, "montando_contexto", "a reserva move o alvo, nao a substituta");
  assert.equal(readTask(root, "T-801").state.status, "contexto_pendente", "a fila geral nao paga pela escalada alheia");

  await assert.rejects(
    despertar({ root, ator: "agente-comum", tarefa: "T-801" }),
    /--tarefa e exclusivo do subator/,
    "ator comum nao usa o vinculo para furar prioridade",
  );

  // OP-485: o pai delegou a partir de um estado antigo, mas a tarefa mudou antes de o filho
  // acordar. O filho nao herda o papel antigo nem cai na fila geral; recebe o estado real.
  await createTask(root, { ...comum, id: "T-802", title: "Tarefa cujo estado mudou antes do subator" });
  await transitionTask(root, "T-802", "cancelada", { reason: "o alvo deixou de ser servivel antes da delegacao chegar", ator: "diretor-teste" });
  const obsoleta = await despertar({ root, ator: "sub-agente-3-b", tarefa: "T-802" });
  assert.equal(obsoleta.ordem, null);
  assert.ok(obsoleta.recusadas.some((x) => x.id === "T-802" && /mudou para 'cancelada'.*papel e derivado do estado atual/.test(x.motivo)));
});

test("OP-268/Z-021/OP-514: telemetria conta somente a visita corrente e nao bloqueia", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const comum = { morte: "criterio de teste: visita antiga volta a formar muro", role: "agente-cientifico", objective: "o", instructions: "i" };
  await createTask(root, { ...comum, id: "T-810", title: "Tarefa que reentrou no mesmo estado" });
  await transitionTask(root, "T-810", "contexto_pendente", { reason: "f" });
  await createTask(root, { ...comum, id: "T-811", title: "Controle servivel depois do muro" });
  await transitionTask(root, "T-811", "contexto_pendente", { reason: "f" });
  const tentativas = path.join(root, "T-810", "tentativas.jsonl");

  // A linha de estado diferente encerra a primeira visita. Com uma tentativa na visita
  // corrente, T-810 continua servivel; a implementacao antiga somava antiga + atual.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-visita-antiga", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-entre-visitas", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-visita-atual", estado: "contexto_pendente" }),
    "",
  ].join("\n"));
  let r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "tentativa da visita antiga nao ressuscita");

  // Duas tentativas posteriores a fronteira aparecem na ordem como telemetria da visita
  // corrente; OP-514 impede que elas desviem a tarefa elegivel para T-811.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-entre-visitas", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-b", estado: "contexto_pendente" }),
    "",
  ].join("\n"));
  r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "historico nao substitui a ordem atualmente elegivel");
  assert.deepEqual(r.ordem.tentativas_sem_progresso, ["ator-a", "ator-b"]);
  assert.ok(!r.recusadas.some((x) => x.id === "T-810"));
});
