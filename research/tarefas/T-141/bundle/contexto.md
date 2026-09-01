---
id: bundle:587901f8-f80c-482d-9887-fac5b06efc12:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:587901f8-f80c-482d-9887-fac5b06efc12
---

# Contexto — T-141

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

## Regras da tabela

- `Origem atual` e `obsidian` nas fases `legado`, `preparada` e `validada`.
- `Origem atual` e `research` somente na fase `migrada`.
- `Destino` fica vazio somente em `legado`; nas demais fases e obrigatorio.
- `Hash legado` usa SHA-256 hexadecimal quando `Origem legada` for informada.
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

## research/entregas/PROP-LINGUAGEM-ASERCAO.md

---
id: PROP-LINGUAGEM-ASERCAO
tipo_documento: investigacao.proposta
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Linguagem de asserção — proposta

**Origem:** ideia do dono em 2026-08-31, formulada como pergunta: *"e se tivéssemos uma
linguagem própria com regras que podem ser validadas ou até inferidas?"* — em resposta à
constatação de que julgar se uma citação sustenta um efeito exigiria um leitor.

**Estado:** rascunho. Nada foi construído. Os números vêm de `T-139`, e o teste de viabilidade,
de `T-138`.

> **Revisada em 2026-08-31 depois de avaliação crítica que refez as medições.** Três correções,
> e a primeira é minha: o número da vitrine (§3) estava errado por um filtro que eu apliquei e
> não declarei. O erro escondia um requisito de desenho que agora é §3.1 — **poder
> discriminante**. A ordem de construção (§9) também estava errada. O diagnóstico das §§1, 2, 6
> e 7 foi reconferido e se sustenta.

---

## 1. O problema, medido

O harness diz se existe **rota declarada** até um destino. Ele não diz se a afirmação é
verdadeira — e `RC-T-126` mediu isso com um experimento que eu reproduzi:

| forma fechada declarada no efeito | veredito |
|---|---|
| `[p² − 22p + 81 + 4a²]/1536` (verdadeira) | `plan_found`, 3 passos |
| `[p² − 999p + 7 + 13a²]/1000` (inventada) | **`plan_found`, 3 passos** |

Saídas idênticas. A causa está em `motor.py`: a aplicabilidade de um método é
`set(pre) ⊆ set(afirmado)` — **comparação de strings** — e o critério de sucesso é uma frase que
o próprio autor da entrada escreveu como efeito de um passo seu. Fechar o destino é reencontrar
a própria frase.

Isso **não é defeito do motor**. É o que ele faz por desenho. O defeito foi de leitura: eu
escrevi no dossiê canônico de `C-074` que o par caso/controle dava conteúdo ao veredito.

---

## 2. Por que não um modelo de linguagem — medido, não suposto

Sonda com o Ollama local, em 2026-08-31:

| via | resultado |
|---|---|
| `qwen3-embedding:0.6b` — assunto certo × assunto alheio | 0,6956 × 0,3404 — **separa** |
| `qwen3-embedding:0.6b` — fórmula certa × inventada, **mesma citação** | 0,6956 × 0,6530 — **não separa** (0,04 é ruído) |
| `qwen3:0.6b` como juiz, temp 0, 3 rodadas | `SIM` para as três variantes, inclusive `/1537` × `/1536` |

Um juiz que diz sim para tudo é **pior que nenhum**: o `resumo.json` passaria a dizer
"conferido". Seria trocar um lastro falso por outro — exatamente o defeito que `RC-T-126`
acabou de derrubar.

---

## 3. A proposta

**Parar de comparar prosa com prosa. Tornar o efeito avaliável.**

Hoje o efeito é uma frase:

```json
"efeitos": ["P5: c_4(P_p)/(p(p-1)) = [p^2 - 22p + 81 + 4a^2]/1536, forma fechada polinomial em (p, a)."]
```

Na proposta, ele é uma asserção com forma:

```yaml
forma: igualdade
esquerda: c4 / (p * (p - 1))
direita: (p^2 - 22*p + 81 + 4*a^2) / 1536
sobre:   research/tarefas/T-095/outbox/dados-contagens.csv
colunas: { p: p, a: a, c4: c4_M0 }
dominio: p ≡ 1 mod 4, 5 ≤ p ≤ 409
```

A conferência deixa de ser *"este texto sustenta aquele texto?"* e passa a ser **executar**.
Não há juiz: há avaliador.

### O teste já foi feito — e a primeira versão desta seção estava errada

Avaliei a forma de `C-074` contra o CSV que `T-095` produziu. **Os números corretos:**

| fórmula | batem | falham |
|---|--:|--:|
| `/1536` | **39** | 0 |
| `/1537` | **3** | 36 |

A primeira versão publicou `36 / 0` e `0 / 36`. **O erro foi meu e é de método:** apliquei um
filtro `p < 29` — a faixa onde `c₄ = 0` — e **não o declarei**. Número produzido por recorte não
declarado é a classe `conclusao-alem-da-amostra` que este repositório contabiliza, e ela apareceu
justamente na seção que vende a proposta.

A camada 1 de `T-138` também pega o `1537` — mas porque o dígito não aparece na prosa citada.
**Isto pega porque a igualdade é falsa.** É uma diferença de natureza, não de grau — e continua
sendo, com os números certos.

**Mas os 3 que batem com `/1537` são o achado, e ele é maior que a correção.**

---

## 3.1. Poder discriminante — requisito que a primeira versão não tinha

As três linhas que passam com `/1537` são estas:

```
p=5,  a=1,  c4=0   → numerador p²−22p+81+4a² = 0
p=13, a=-3, c4=0   → numerador 0
p=17, a=1,  c4=0   → numerador 0
```

`0 = 0/1536 = 0/1537`. **Passam com qualquer denominador.**

Daí o requisito, e ele é o mais importante deste documento:

> Uma asserção pode ser **verdadeira nos dados** enquanto os dados **não têm poder de distinguir**
> ela de uma versão falsa.

Se o CSV tivesse apenas as três linhas degeneradas, `/1537` sairia **verdadeiro**, o avaliador
imprimiria `batem: 3, falham: 0` e ninguém saberia que não mediu nada.

**É a falha de `RC-T-126` um andar acima:** um veredito com cara de conteúdo que não é conteúdo.
Esta proposta existe para matar essa classe de erro e a recriou na própria vitrine.

**Portanto, no formato desde o início e não como melhoria posterior:** o avaliador reporta
`verdadeiro`/`falso` **e** o poder discriminante — quantas linhas de fato separam esta asserção
de uma variante adulterada. Uma forma barata de medir isso é a que o próprio caso sugere:
avaliar a asserção e uma **variante perturbada** sobre as mesmas linhas, e contar em quantas as
duas divergem. Linha em que não divergem não mediu nada, e tem de aparecer como tal.

Sem isso, `verdadeiro` volta a ser lastro fraco — com sintaxe melhor.

## 4. O vocabulário mínimo

Quatro formas cobrem o que foi medido em `T-139`:

| forma | o que declara | exemplo do registro |
|---|---|---|
| `igualdade` | dois lados calculáveis | `C-074`, `C-075`, `C-079`, `C-100` |
| `limiar` | um lado calculável contra número ou ordem | `C-001`, `C-076`, `C-110` |
| `contagem` | quantidade sobre conjunto declarado | `C-041` (`0 violações em 50,8M`), `C-095` (`colisões=0`) |
| `escala` | grandeza que um artefato alcança | já implementado, ver §7 |

E um verificador declarado: o arquivo de dados, com o mapeamento de colunas. Sem ele a asserção
não é avaliável e **isso tem de ser dizível** — asserção sem verificador é o estado atual, e o
formato não pode escondê-lo.

E, por §3.1, um campo de **perturbação**: a variante contra a qual medir poder discriminante.
Para `igualdade` ela é natural (mexer num coeficiente); para `contagem` e `limiar` ela precisa
ser pensada, e isso é parte do trabalho de projeto e não detalhe de implementação.

---

## 5. Sobre "inferir" — e onde um modelo caberia sem risco

Ninguém escreve a forma estruturada de 630 entidades à mão. As duas metades se separam bem:

- **inferir** a estrutura candidata a partir da prosa — é *parsing*;
- **avaliar** a estrutura — determinístico, e é onde mora a verdade.

**A assimetria é o ponto:** se um dia um modelo entrar, ele **propõe estrutura e não julga
nada**. Proposta errada falha na avaliação. Um parser ruim custa tempo; um juiz ruim custa
correção.

E boa parte da inferência não precisa de modelo: `auditar-escala.js` já extrai grandezas da
prosa por gramática (`10⁷`, `50.8M`, `1.018.997.864`) e foi assim que achou que `C-041` alega
50,8M com artefato que alcança 6,2e5.

---

## 6. Escopo — 60 de 80, e os 20 que ficam de fora

Medido em `T-139`, com regra escrita antes de classificar:

| forma | claims |
|---|--:|
| `igualdade` | 32 |
| `limiar` | 11 |
| `contagem` | 17 |
| **sem forma executável** | **20** |

**Os 20 não entram, e isso é resultado.** Nenhuma linguagem avalia *"a barreira é fundamental,
não técnica"* ou *"a Lei Ressonador governa SAT→UNSAT"*. Para eles o rito de parecer continua
sendo o instrumento — e **saber quais são os 20 já vale**, porque hoje o registro trata os 80
como se fossem da mesma natureza.

---

## 7. O bloqueio real não é a gramática — é o dado

`T-139` mediu a segunda coluna: **dos 80 claims, apenas 9 citam artefato que existe em disco**, e
desses só 5 são de forma executável.

A causa: os artefatos de código **não sobreviveram à exclusão de `legacy/`** em 2026-08-26.
`fontes-legadas/` preservou as **547 origens declaradas no manifesto**, que são documentos; o
código nunca esteve declarado, então não foi copiado. Estão no git (`329f324e^`), não no disco —
e *recuperável por arqueologia de commit* não é *regenerável por terceiro*.

**Consequência para esta proposta:** uma linguagem perfeita, construída hoje, avaliaria **5**
claims. O teste de `C-074` só funcionou porque `T-095` produziu o CSV **nesta camada**.

---

## 8. Fronteira com o harness — e a primeira versão errou o argumento

**A conclusão desta seção não mudou. O motivo mudou inteiro**, e o motivo certo transforma a
fronteira numa decisão que a primeira versão nem formulava. Achado 3 de
`RC-PROP-LINGUAGEM-ASERCAO`.

### O que a primeira versão dizia, e por que não se sustenta

> *"Misturá-las dentro do mesmo motor recriaria a confusão que `RC-T-126` desmontou: alguém
> lendo `plan_found` como verdade do claim."*

Esse argumento não sobrevive ao código de hoje. `research/ferramentas/harness/motor.py` **já
mistura**, e ninguém alega que isso recriou confusão:

```
:528   citacoes = conferir_citacoes(metodos)      # T-135  — na PORTA
:530   numeros  = conferir_numeros(...)           # T-138  — camada 1
:537   rel      = busca(...)                      # o motor
:538   codigo, veredito = audita(prob, rel)       # auditor, em SUBPROCESSO

:548   r["auditor"]  = {codigo, veredito}
:551   r["citacoes"] = citacoes
:552   r["numeros"]  = numeros
```

Confusão de leitor se resolve com **campos de veredito distintos** — que o `resumo.json` já tem
— e não com ferramenta em outro repositório. Uma linguagem seria o quarto campo, não o primeiro.

### O argumento que de fato sustenta a fronteira

`audita()` roda em subprocesso e recebe **apenas `spec.json` e `report.json`**. Nada de disco —
e o comentário da própria função explica por quê: *"o auditor tem de poder discordar do motor, e
dividir processo com o código sob auditoria é como isso deixa de ser verdade"*.

Uma avaliação de asserção lê um CSV cujo caminho **não está no spec**. Logo:

> **o auditor independente não tem como re-derivar `verdadeiro`.**

Pela regra deste acervo, isso torna `verdadeiro` **auto-relato** — exatamente da natureza de
`r["citacoes"]` e `r["numeros"]`, que hoje já ficam ao lado do veredito auditado sem nunca
passar por ele. É o que `OP-546` registra.

### A decisão que isto abre, e que a primeira versão não formulava

A fronteira real não é *"harness ou ferramenta própria"*. É **"o auditor enxerga o dado?"** — e
a resposta bifurca:

| | o dado | consequência |
|---|---|---|
| **A** | entra no corpus declarado, endereçado por conteúdo | a avaliação **é auditável**: ganha regra espelho e forjaria, e cabe **dentro** do harness como qualquer outra capacidade |
| **B** | fica fora | `verdadeiro` tem de ser rotulado auto-relato, e nunca conta como auditado |

**A rota A dissolve o bloqueio da §7 no mesmo problema.** *"Os artefatos não sobreviveram ao
`legacy/`"* e *"o auditor não enxerga o dado"* são a mesma frase dita duas vezes: **o dado não é
corpus declarado.** Consertar a declaração fecha os dois — e é o mesmo passo 1 da §9, dito de um
jeito que resolve mais.

E é barato de testar onde esta proposta já testou: o CSV do `C-074` tem **4819 bytes e 39
linhas**. Cabe num spec sem esforço.

**Esta proposta não decide entre A e B.** A decisão é do dono, e as duas continuam defensáveis:
A paga declaração de dado e ganha auditoria; B é mais barata e aceita que o veredito nunca seja
auditado. O que a primeira versão fazia era escolher B **sem saber que estava escolhendo**.

### O que permanece, com o motivo corrigido

- o **motor externo** (`harness/versoes/<id>/`) fica congelado — é cópia com proveniência, e
  alterá-lo quebraria a capacidade de rodar a entrada de ontem no motor de ontem. Isto vale nas
  duas rotas;
- o **driver** (`harness/motor.py`) pode crescer com conferências determinísticas — foi o que
  `T-135` e `T-138` fizeram, e é onde a rota B moraria;
- a rota **A** não é "alimentar o harness depois": é declarar o dado e deixar a avaliação nascer
  auditável, com o mesmo regime de regra espelho e forjaria de toda capacidade do motor.

---

## 9. Ordem de construção proposta

**Os quatro passos estão atrás do passo 1, e a primeira versão dizia que só 3 e 4 estavam.**

1. **Decidir o destino dos artefatos** que saíram com `legacy/`. É decisão, não código, e **nada
   anda antes**.
2. **Estender `auditar-escala.js`** — que já é uma linguagem de uma dimensão, com gramática e
   valor provado. **Mas ela não roda hoje:** executada em 2026-08-31 devolve
   *"varredura incompleta: raiz resolvida = fontes-legadas"*, e a própria mensagem explica que
   ali só estão as 547 origens declaradas, não a árvore legada. Chamar este passo de "mais
   barato" sem dizer isso foi erro da primeira versão: ele também depende do passo 1.
3. **`igualdade`** — o alvo grande, 32 claims, e onde a avaliação tem o poder que nenhuma camada
   de conferência textual tem. Já nasce com o campo de perturbação de §3.1.
4. **`contagem` e `limiar`** — depois, com o que os dois primeiros ensinarem, e com a
   perturbação de cada forma decidida.

---

## 9.1. Um passivo que não é desta proposta e não pode ficar como rodapé

`T-139` §3 registrou, e a primeira versão deste documento tratou como detalhe logístico da
falta de dado:

> *"Em 21/ago eu nomeei `np_cm_transition.cpp` na célula de `C-020` para fechar `RC-C-020`, e
> **recompilei e rodei** `auditoria_r_crivo.cpp` para fechar `RC-C-043`."*

Os dois saíram da árvore em 26/ago. **Isso não é sobre a linguagem.** É que **dois pareceres já
fechados se apoiam em artefatos que hoje ninguém consegue rodar** — e o fecho de cada um afirma,
por escrito, que a evidência é regenerável.

É passivo aberto agora, com ou sem linguagem nova, e merece objeto próprio. Está proposto em
`PROP-T-139` como tarefa de decisão sobre os artefatos; o recorte de **revisões fechadas
apoiadas em artefato ausente** é mais estreito e mais urgente que aquele, e ainda não tem dono.

## 10. O que pode dar errado, e é honesto dizer antes

- **A classificação 60/20 é julgamento de um ator só.** `C-078` e `C-108` ficaram na fronteira —
  têm parte executável dentro de enunciado qualitativo, e classifiquei pelo predicado principal.
  A leitura oposta é defensável e move o número que sustenta esta proposta;
- **avaliar não é provar.** Uma igualdade que bate em 36 primos continua sendo verdade sobre 36
  primos. A linguagem elimina o erro de transcrição e a fórmula adulterada; ela **não** eleva
  rigor, e ler `verdadeiro` como `R3` seria o mesmo erro de leitura de novo, com sintaxe melhor;
- **formato novo é dívida nova.** Se a linguagem cobrir menos claims do que custa manter, o
  desfecho certo é não construir — e `T-139` foi escrita para permitir esse desfecho;
- **o que esta seção NÃO previu, e a revisão de 2026-08-31 achou:** que **o próprio avaliador
  precisa ser auditável, e não só correto**. §10 antecipava erro na classificação, na leitura do
  rigor e no custo de manutenção — e não que a saída do avaliador pudesse afirmar `verdadeiro`
  sobre linhas que não distinguem nada. A correção virou §3.1. A lição que fica é que **toda
  camada nova de conferência precisa nascer declarando o que ela não mede**, porque foi
  exatamente isso que faltou no harness, faltou na camada 1 e faltou aqui.

## research/tarefas/T-139/outbox/resultado.md

---
id: RES-T-139
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-139
ator: arquiteto
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-139 — 75% dos claims têm forma executável, e 6% têm o artefato em disco

**Estado de execução: `passou`.** Os três ramos do critério de morte foram medidos e nenhum
disparou. A medição respondeu a pergunta feita **e** desenterrou uma que ninguém tinha feito.

---

## 0. Declaração de papel

**Executor == montador**, por ordem direta, registrado no evento de montagem. Parecer de mérito
é de terceiro.

---

## 1. A regra, escrita antes de abrir o primeiro enunciado

Um claim tem **forma executável** se o enunciado permite escrever, sem interpretar intenção, uma
asserção de um destes tipos:

| tipo | teste |
|---|---|
| `igualdade` | dois lados calculáveis, ligados por `=` ou por "vale/é dado por" |
| `limiar` | um lado calculável comparado a um número ou a uma ordem de grandeza |
| `contagem` | uma quantidade sobre um conjunto declarado (`0 violações em N`, `k/k`, `colisões=0`) |
| `sem_forma` | o predicado principal é qualitativo — *"é fundamental, não técnica"*, *"governa"*, *"unifica"*, *"supera a barreira"* |

**A coluna do dado não é julgamento:** é medida. O artefato nomeado na célula `Evidência`
existe em disco, hoje, procurado por nome de arquivo em todo o repositório?

---

## 2. A tabela cruzada

| forma | artefato existe | **citado, ausente** | sem artefato citado | total |
|---|--:|--:|--:|--:|
| `igualdade` | 4 | **19** | 9 | **32** |
| `limiar` | 1 | 3 | 7 | **11** |
| `contagem` | 0 | **13** | 4 | **17** |
| `sem_forma` | 4 | 7 | 9 | **20** |
| **total** | **9** | **42** | **29** | **80** |

**60 de 80 (75%) têm forma executável.** A linguagem cobriria três quartos do registro — bem
mais do que eu esperava antes de contar, e o suficiente para o projeto se pagar.

**Mas só 9 de 80 (11%) citam artefato que existe** — e desses, 5 são de forma executável.

---

## 3. O que a segunda coluna desenterrou, e não era a pergunta desta tarefa

Fui conferir por que tanta ausência. **Os artefatos de código não sobreviveram à exclusão de
`legacy/`.**

| arquivo citado | está onde |
|---|---|
| `auditoria_r_crivo.cpp` | **fora da árvore** |
| `np_cm_transition.cpp` | **fora da árvore** |
| `complexity_analysis.js` | **fora da árvore** |
| `termometro_m2.cpp`, `frente_a_nicolas.cpp` | **fora da árvore** |
| `c5_frobenius_verify.js` | só dentro de um **bundle congelado** de `T-075` |

`fontes-legadas/` tem **1** arquivo de código. Ela preservou as **547 origens declaradas no
manifesto**, que são documentos — o código nunca esteve declarado, então não foi copiado. O
commit `329f324e` levou **3.697 arquivos**.

**Os dois primeiros são meus.** Em 21/ago eu nomeei `np_cm_transition.cpp` na célula de `C-020`
para fechar `RC-C-020`, e **recompilei e rodei** `auditoria_r_crivo.cpp` para fechar `RC-C-043`.
Eles existiam naquele dia. Sumiram em 26/ago. **A evidência que eu certifiquei como regenerável
não é mais regenerável a partir da árvore de trabalho.**

**Não estão perdidos:** `git cat-file -e 329f324e^:legacy/...` resolve os dois. Estão na
história, não no disco. Mas "regenerável por terceiro" e "recuperável por arqueologia de commit"
são coisas diferentes — e é exatamente a distinção que `fontes-legadas/` foi criada para
eliminar, segundo o próprio README dela.

---

## 4. O que isso faz com a pergunta original

A linguagem de asserção precisa de **dado para avaliar**. O teste que eu fiz em `C-074` só
funcionou porque `T-095` produziu `dados-contagens.csv` **nesta camada**, e não porque o artefato
legado estivesse lá.

Então a distribuição real hoje é:

- **60 claims com forma executável**, dos quais
- **5** têm artefato em disco, e
- **55** precisariam do dado recuperado do git, ou reproduzido nesta camada.

**A linguagem não está bloqueada por falta de claims avaliáveis. Está bloqueada por falta de
dado.** É uma conclusão diferente da que eu esperava e ela muda a ordem do trabalho.

---

## 5. Recomendação

**Construir — mas não começar pela gramática.**

1. **Primeiro o dado.** Decidir o que fazer com os artefatos que saíram com `legacy/`: recuperar
   do git para uma pasta declarada, ou aceitar que 55 claims só serão avaliáveis quando alguém
   reproduzir a medição nesta camada. Sem essa decisão, uma linguagem perfeita avalia 5 claims.
2. **Depois, o subconjunto mais barato: `escala`.** `auditar-escala.js` já é uma linguagem de uma
   dimensão, já tem gramática (`PADROES`) e já roda. Estendê-la é mais barato que formato novo, e
   ela já provou valor achando `C-041` (alega 50,8M, artefato alcança 6,2e5).
3. **`igualdade` é o alvo grande — 32 claims** — e é onde a avaliação tem o poder que a camada 1
   não tem: pega `/1537` porque a igualdade é falsa, não porque o dígito não aparece na prosa.
4. **Os 20 `sem_forma` não entram, e isso é resultado.** Nenhuma linguagem vai avaliar *"a
   barreira é fundamental, não técnica"*. Para eles, o rito de parecer continua sendo o
   instrumento — e saber quais são os 20 já vale, porque hoje o registro os trata igual aos 60.

---

## 6. Veredito, ramo por ramo

| ramo | veredito |
|---|---|
| **(a) REGRA DEPOIS DO DADO** | **NÃO DISPAROU.** A regra da §1 foi escrita antes da classificação e não foi ajustada depois — a distribuição de 75/25 não a favorece nem a prejudica |
| **(b) OTIMISMO SEM DADO** | **NÃO DISPAROU.** As duas colunas estão separadas, e é a separação que produziu o achado da §3 |
| **(c) "NÃO VALE" É RESULTADO** | não se aplicou: o número recomenda construir. Mas a recomendação **inverteu a ordem** — dado antes de gramática |

---

## 7. Limites desta medição

- **A coluna `forma` é julgamento meu.** Listei os 80 IDs por célula no anexo do código
  (`classificar.js`, transcrito abaixo) justamente para outro ator discordar caso a caso;
- **casos difíceis, e eu os nomeio:** `C-078` ("7 padrões universais... P7(ω₀∝ln p)") tem uma
  parte executável dentro de um enunciado que no todo é qualitativo — classifiquei
  `sem_forma` pelo predicado principal, e é defensável classificar como `igualdade`. Idem
  `C-108`, cujo muro é uma desigualdade dentro de uma tese sobre transferência de método;
- **a coluna do dado é proxy:** mede se o **nome do arquivo** citado existe em algum lugar do
  repositório. Não confere que seja o mesmo arquivo, nem que ele rode.

## fontes-legadas/README.md

# `fontes-legadas/` — as origens do manifesto, fora do legado

Cópias **byte a byte** das 547 origens distintas que `research/migracao/propriedade.md`
declara na coluna `Origem legada`. Criadas em 2026-08-25 na liberação das dependências de
`legacy/`, registrada em
[`OP-414`](../research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md).

## Por que existe

Até 2026-08-25 a coluna `Origem legada` apontava para dentro de `legacy/`, e
`research/ferramentas/propriedade.js` exige que o arquivo apontado **exista e bata com o
`hash_legado`** — em toda fase, inclusive depois de `migrada`. O efeito medido: as 630 linhas do
manifesto exigiam a árvore legada viva para sempre, e nenhuma transição de fase soltava uma
linha sequer. Enquanto isso valesse, `legacy/` não podia ser excluída sem quebrar o portão.

A saída não foi afrouxar a regra. Foi **mover os bytes que ela confere** para uma pasta que
sobrevive à exclusão. A verificação continua idêntica: mesmo `sha256`, mesmo `hash_legado`,
mesmo erro se alguém alterar um byte.

## O que isto não é

- **Não é migração.** Nenhuma entidade mudou de fase por causa desta pasta, nenhum campo
  epistemológico foi atribuído, nenhum claim foi promovido ou retratado.
- **Não é a camada nova.** O conteúdo canônico de pesquisa vive em `research/`. Isto aqui é
  o arquivo de origem, preservado para que a proveniência continue conferível.
- **Não é edição.** As cópias são byte a byte. Qualquer diferença faria o portão reprovar.

## Como conferir

```bash
node -e "
const {parseOwnershipFile,validateOwnership}=require('./research/ferramentas/propriedade');
const m=parseOwnershipFile('research/migracao/propriedade.md');
validateOwnership(m, process.cwd(), {warnings: []});
console.log('manifesto valido |', m.records.length, 'registros');
"
```

O comando recalcula o `sha256` de cada origem e compara com o `hash_legado` do manifesto.
Passar significa que os 547 arquivos daqui são idênticos aos que estavam em `legacy/`.

## Proveniência de cada arquivo

O caminho espelha o original sem o prefixo: `legacy/brain/REGISTRY.md` virou
`fontes-legadas/brain/REGISTRY.md`. O caminho legado original de cada entidade continua
registrado no cabeçalho do documento preparado correspondente, em `research/linhagens/`.

---

# O que NÃO está aqui

Esta seção existe porque uma revisão adversarial de 2026-08-26 procurou o que a exclusão de
`legacy/` perderia e achou dois itens que nenhuma cópia cobre. Registrá-los é a diferença
entre uma perda decidida e uma perda descoberta depois.

## 1. `CUDACyclone` — submódulo sem `.gitmodules`

`legacy/engenharia/bitcoin_puzzle/comparativos/CUDACyclone` é um **gitlink** (modo `160000`),
e **não existe `.gitmodules` neste repositório**. A URL do upstream vive apenas dentro de
`.git/`, que vai junto com a pasta. Sem este registro, a referência se perde.

| campo | valor |
|---|---|
| upstream | `https://github.com/jmr2704/CUDACyclone.git` |
| commit fixado | `ac5a0e9751b47d4a872d486823e58aa8b09a2478` |
| data do commit | 2026-06-27 — *Suprime stderr do del e do make clean no PS* |
| estado | `HEAD == upstream/main`; nada local por publicar |

Para recuperar:

```bash
git clone https://github.com/jmr2704/CUDACyclone.git
cd CUDACyclone && git checkout ac5a0e9751b47d4a872d486823e58aa8b09a2478
```

**Limite honesto:** isto depende do upstream continuar no ar. Se o conteúdo importar de
verdade, um espelho local é o único jeito de não depender de terceiro.

## 2. As duas sequências de Mertens — perda aceita, e por quê

`legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/dados/sequencia-100000-*.json` (5,6 MB)
e `sequencia-1000000-*.json` (46 MB) **não estão no git** e não têm cópia aqui. São citadas
por `pesquisa/diario.md` linhas 21 e 33 como os arquivos de duas medições.

A perda é **decisão do próprio projeto, anterior a esta rodada**, e está escrita no
`.gitignore` do lab:

> *Sequências brutas regeneráveis via `npm run research:export` (52 MB). Princípio do projeto:
> dado gerado regenerável não é conhecimento. As métricas de confirmação, nulas e oráculo NÃO
> são ignoradas — são a trilha de auditoria dos vereditos.*

O que foi conferido em 2026-08-26 antes de aceitar:

- os relatórios `analise-100000-*.md` e `analise-1000000-*.md` **estão rastreados no git** —
  a conclusão sobrevive, só o insumo bruto sai;
- os 8 scripts de `codigo/` **estão 8 de 8 rastreados** — a receita sobrevive;
- `pesquisa-exportar-sequencia.js` não usa `Math.random`, semente nem `Date.now` — a geração é
  **determinística**, então o mesmo comando devolve os mesmos bytes;
- a única dependência dele, `lib/pesquisa.js`, mora **na raiz do projeto**, não no legado —
  sobrevive à exclusão.

**Limite honesto:** os scripts saem da árvore de trabalho junto com `legacy/`. Regenerar depois
exige recuperá-los do git primeiro (`git show <commit>:legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-exportar-sequencia.js`).
É custo de arqueologia, não perda.

## 3. O resto do legado

Dos 4.043 arquivos de `legacy/`, **3.695 estão rastreados no git** e são recuperáveis por
`git show`. Dos 349 não rastreados, 322 são artefato de build (`.pyc`, `.exe`, `.log`, `.aux`,
`.out`, `.cnf`) e os demais estão cobertos pelos dois itens acima.

Uma amostra determinística de 200 arquivos não preservados foi conferida na revisão: o blob de
`HEAD` bate **byte a byte** com o disco em **200 de 200**. A recuperação por git é exata.

---

# 4. O README dos 6 objetivos — item a item, onde cada um sobrevive

Esta seção foi acrescentada em 2026-08-26 a pedido do dono, que colou o conteúdo de
`legacy/brain/README.md` (os 6 objetivos, os benchmarks, as frentes A–H, a bibliografia e a
tabela de retratações) e pediu garantia de que nada dali se perde na exclusão de `legacy/`.

**Veredito: nada se perde.** Abaixo, o que foi conferido e com qual comando.

## 4.1 O documento em si

`legacy/brain/README.md` já tem cópia **byte a byte fora do legado**, rastreada no git:

| cópia | md5 |
|---|---|
| `legacy/brain/README.md` | `ea560fdcf271205a635ca6c5a17a366e` |
| `research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md` | `ea560fdcf271205a635ca6c5a17a366e` |

Comando: `md5sum legacy/brain/README.md research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md`
e `diff` entre os dois (saída vazia).

## 4.2 Os 25 arquivos de código citados como "Prova de Código"

**Achado que só aparece agora: os links do próprio README já estão quebrados hoje**, antes de
qualquer exclusão. O README aponta `codigo/spokebit/SpokeBitElevationFracV3.c`; o arquivo real
está em `codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/`. Restaurar do git seguindo os
caminhos do README não acha nada. Por isso a tabela abaixo dá o **caminho real**.

Comando que produziu a coluna `rastreado`: `git ls-files --error-unmatch <caminho>` para cada
linha — **25 de 25 rastreados**.

| citado no README | caminho real em `legacy/` |
|---|---|
| `SpokeBitElevationFracV3.c` | `brain/codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/SpokeBitElevationFracV3.c` |
| `v11_fusion_cayley.c` | `brain/codigo/shared/algoritmos/em_validacao_3/v11_fusion_cayley.c` |
| `crt_primality_extensive.c` | `brain/codigo/objetivos/obj_2_verificacao_primalidade/codigos/crt_primality_extensive.c` |
| `crt_generator_v3.c` | `brain/codigo/objetivos/obj_2_verificacao_primalidade/codigos/crt_generator_v3.c` |
| `fatorador_crt_omp.c` | `brain/codigo/objetivos/obj_3_fatoracao_semiprimos/codigos/fatorador_hibrido/fatorador_crt_omp.c` |
| `v32_rsa_cuda.cu` | `brain/codigo/pesquisas/_labs/codigos/v32_rsa_cuda.cu` |
| `v45_kangaroo_ultimate_135.cu` | `brain/codigo/pesquisas/_labs/codigos/v45_kangaroo_ultimate_135.cu` |
| `v47_algebraic_elevation.cu` | `brain/codigo/pesquisas/_labs/codigos/v47_algebraic_elevation.cu` |
| `v43_puzzle135_spokebit_blocks.cu` | `brain/codigo/pesquisas/_labs/codigos/v43_puzzle135_spokebit_blocks.cu` |
| `large_sieve_primorial.cpp` | `brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/large_sieve_primorial.cpp` |
| `quarto_momento_prova.cpp` | `brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento_prova.cpp` |
| `np_cm_transition.cpp` | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
| `funcao_L.cpp` | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/funcao_L.cpp` |
| `schoof.js` | `brain/codigo/pesquisas/primos_curva_eliptica/schoof.js` |
| `analise_z2.py` | `brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/analise_z2.py` |
| `orquestrador_transicao_fase.py` | `brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py` |
| `cramer_crt.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/cramer_crt.cpp` |
| `termometro_m2.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/termometro_m2.cpp` |
| `red_team_rh.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/red_team_rh.cpp` |
| `weil_w0_v4.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/weil_w0_v4.cpp` |
| `duplicacao_final.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/duplicacao_final.cpp` |
| `validacao_forte_rh.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/validacao_forte_rh.cpp` |
| `sonda_rh_ultra.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_ultra.cpp` |
| `ressonador_gaps.cpp` | `brain/codigo/pesquisas/primos_gaps/codigo/ressonador_gaps.cpp` |
| `solver_bs_multi.py` | `brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py` |

Recuperar qualquer um:

```bash
git show f3d90fe:legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/SpokeBitElevationFracV3.c
```

`f3d90fe` é o `HEAD` de 2026-08-26, o último commit conferido com `legacy/` ainda na árvore.

**Limite honesto:** depois da exclusão esses 25 arquivos deixam de ser arquivo de trabalho.
Continuam recuperáveis por `git show`, exatos. É arqueologia, não perda — mesmo padrão já
aceito em §2 para os scripts de Mertens.

## 4.3 Os números dos benchmarks

Cada tempo da tabela de recordes foi procurado em `research/` com `git grep -lI`. Todos
aparecem: `191.480` (2 arquivos), `198.009` (3), `252.833` (2), `267.124` (2), `430.736` (5),
`438.843` (2), `550.43` (10), `698.65` (11), `1.7 ns` (2). A afirmação numérica sobrevive na
camada nova; não depende do legado.

## 4.4 Bibliografia, artigos e documentos-espinha

| item do README | onde sobrevive |
|---|---|
| `shared/referencias/referencias.md` | `fontes-legadas/brain/shared/referencias/referencias.md` (cópia byte a byte) |
| `REGISTRY.md` (SSoT, claims e retratações) | `fontes-legadas/brain/REGISTRY.md` |
| `ROADMAP.md` | `fontes-legadas/brain/ROADMAP.md` |
| Bober · Lamzouri · Harper · Kowalski–Sawin · Julia–Spector | citados em `research/` (`git grep -lI`: 3, 10, 6, 6, 8/4 arquivos) |
| `artigos/INDEX.md` e os 10 diretórios de preprint | `artigos/` na raiz do repositório — cópia byte a byte feita em 2026-08-26 |

**Atualizado em 2026-08-26 — a lacuna dos artigos foi fechada.** Quando esta seção foi escrita,
`legacy/artigos/` era o único bloco citado pelo README sem cópia fora do legado: preprints são
consumidores do brain, não origens declaradas no manifesto, e por isso não entram em
`fontes-legadas/`. O dono decidiu copiá-los em vez de aceitar a perda. O acervo agora vive em
[`artigos/`](../artigos/README.md) na raiz — 53 arquivos de `legacy/artigos/` mais 19 de texto
autoral que moravam **fora** daquela pasta, entre eles `paper_primorial_dilation.md`, o preprint
do Objetivo 6 que este README cita nominalmente, e as quatro cópias de `preprint_cm_resonance`,
que o `INDEX.md` marca como *pronto para submissão*. Todos conferidos com `cmp`: 72 de 72
idênticos.

**A biblioteca do `sato_tate` também foi copiada**, no mesmo dia e pela mesma decisão do dono —
ver §5. Com isso não sobra nenhum bloco de conhecimento do legado sem cópia fora dele.

## 4.5 O que a exclusão realmente perde (fecha §1–§3)

Recontagem de 2026-08-26 com `comm -23` entre `find legacy -type f` e
`git -c core.quotepath=false ls-files legacy`:

- **4.043** arquivos em disco, **3.695** rastreados, **349** não rastreados;
- dos 349, **305** são artefato de build (`.pyc`, `.exe`, `.aux`, `.log`, `.out`, `.bin`, `.cnf`);
- os **44** restantes são exatamente os itens já registrados em §1 e §2: o submódulo
  `CUDACyclone` (42 arquivos, incluindo o `.git/` interno) e as 2 sequências de Mertens.

Nada fora dessa lista. Uma varredura anterior sugeriu que os dois
`autocorrelação_longo_alcance.cpp` estariam soltos — **é falso alarme**: `git ls-files` os
imprime com escape octal (`autocorrela\303\247\303\243o`), o que quebra a comparação textual
ingênua. Ambos estão rastreados. Conferido com `git ls-files --error-unmatch`.

`CUDACyclone` foi reconferido: `git status` limpo dentro do submódulo e `SESSAO.md`
(139 linhas, a sessão de 2026-06-27 com os três bugfixes de Windows) **está rastreado no
próprio upstream** — não é arquivo local sem publicar.

## 4.6 O portão já não precisa de `legacy/`

```
node -e "...validateOwnership..."  →  manifesto valido | 630 registros | warnings: 0
```

Rodado em 2026-08-26 com `legacy/` ainda presente: o portão confere os 630 registros contra
`fontes-legadas/` e passa. A dependência que `OP-414` mediu como bloqueante está liberada.


---

# 5. A biblioteca de referências do `sato_tate_vertical_cliques`

Acrescentada em 2026-08-26, por decisão do dono, logo depois da cópia dos artigos.

`legacy/labs/sato_tate_vertical_cliques/referencias/` — **110 arquivos, 26 MB** — foi copiada
byte a byte para `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/`, ao lado dos 141
arquivos daquele lab que já vinham do manifesto. Conferência: `cmp` arquivo a arquivo, **110 de
110 idênticos**, nenhum caindo em `.gitignore`.

## Por que valeu, e por que a primeira leitura estava errada

A §4.4 tinha classificado esse bloco como "literatura de terceiros, recuperável por `git show`".
A contagem por extensão mostrou que isso descrevia mal o conteúdo:

| tipo | n | o que é |
|---|--:|---|
| `.png` | 42 | páginas escaneadas de artigos antigos (Carlitz 1956, Katre–Rajwade 1985 e 1987, Parnami–Agrawal–Rajwade 1982) |
| `.md` | 27 | **auditorias de precedência autorais**, não transcrições — ex.: `AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md`, `AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md` |
| `.pdf` | 23 | os artigos de terceiros propriamente ditos, ~24 deles do arXiv |
| `.txt` | 16 | apoio |
| `.html` | 2 | apoio |

Os 27 `.md` são trabalho do projeto, não de terceiros: cada um registra o que já existia na
literatura antes de um claim ser reivindicado. Perder isso não é perder um PDF baixável — é
perder a checagem de precedência que sustenta o claim. Os 42 `.png` de escaneamento são de
artigos de 1956 a 1987, os menos triviais de reobter.

`sato_tate_vertical_cliques` é o lab carro-chefe da linha de Paley. Esta era a biblioteca de
trabalho dele.

## O que isto muda no contrato desta pasta

O topo deste README diz que `fontes-legadas/` guarda as **547 origens** que
`research/migracao/propriedade.md` declara. Continua verdade, e o portão continua conferindo só
essas. Mas a pasta agora guarda **duas** coisas:

1. as 547 origens do manifesto — conferidas por `sha256` contra `hash_legado`;
2. estes 110 arquivos de referência, que **não** estão no manifesto, não são conferidos pelo
   portão e não mudaram a fase de entidade nenhuma. Estão aqui por preservação, não por
   proveniência.

Quem for auditar o manifesto não deve esperar encontrar estes 110 nele. Quem for procurar a
biblioteca do lab deve procurar aqui.

## research/ferramentas/auditar-escala.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.auditar-escala
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-08-11
"use strict";

// Varre os claims procurando UMA classe de defeito: grandeza afirmada no enunciado que o
// artefato citado nao alcanca.
//
// A classe foi descoberta a mao em `C-041` — o claim afirma 50,8 milhoes de primos citando
// um script que varre 10^7 (~620 mil); o numero vem de outro script, nao citado. Achar isso
// exigiu ler o fonte. Esta ferramenta existe para que a proxima ocorrencia nao precise de
// ninguem lendo fonte.
//
// O que ela NAO faz, e e importante: nao decide se o claim esta certo. Um claim pode estar
// correto e mal citado (`C-041` esta), e pode estar errado com citacao impecavel. Ela mede
// so o elo entre a grandeza afirmada e o alcance declarado no artefato.
//
// Falso positivo e aceitavel e esperado; silencio nao e. Toda incerteza vira
// `nao_verificavel` COM MOTIVO, nunca omissao.

const fs = require("node:fs");
const path = require("node:path");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { caminhoLegado, raizLegada } = require("../../lib/legado");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
// A varredura cobre SO a raiz do legado (`legacy/` hoje, `obsidian/` antes de 425706c), e a
// mensagem emitida abaixo dizia "nao encontrado no
// repositorio" — afirmacao sobre o repositorio inteiro tirada de um indice de um diretorio.
// Ha codigo executavel fora daqui: `lib/`, `bin/`, `brain.js`, `server.js` e 61 `.cpp` em
// `primesieve_src/`. T-010 herdou a frase e concluiu "artefato citado nao existe no
// repositorio" para 3 claims, sem qualificar o escopo, e o parecer unico nao pegou.
//
// Mesma classe do defeito da negativa em `preparar-linhagem.js`: relatar a varredura, nao
// o mundo. Se a lista mudar, a mensagem acompanha sozinha.
// A raiz vem de `legado.js` e nao de literal: a varredura e o denominador da mensagem
// ("nao encontrado em X"), e uma raiz errada aqui produz negativa verdadeira sobre lugar
// nenhum. Foi o que aconteceu entre 18 e 21/ago, quando `obsidian/` deixou de existir.
const BUSCA = [raizLegada(PROJECT_ROOT)];

// E uma raiz AUSENTE produz a mesma negativa, so que sem nenhum sinal. Medido em 2026-08-26
// numa revisao adversarial da liberacao de `OP-414`: com `legacy/` presente, os 80 claims saem
// como `{nao_verificavel:78, nao_alcanca:1, alcanca:1}`; com a pasta removida, saem como
// `{nao_verificavel:80}` — o unico `alcanca` e o unico `nao_alcanca` somem — e o processo
// termina com codigo 0 nos dois casos. Veredito trocado em silencio e pior que veredito
// ausente: quem le a saida nao tem como distinguir "auditei e nao alcanca" de "nao tinha o
// que auditar".
//
// `fontes-legadas/` nao resolve isto e nao foi feita para resolver: ela guarda as 547 origens
// DECLARADAS no manifesto, e esta varredura precisa da arvore inteira. Entao a checagem e
// explicita e barulhenta, e a decisao de seguir mesmo assim tem de ser escrita na linha de
// comando.
// A checagem NAO e `existsSync(BUSCA[0])`. Sem `legacy/`, `raizLegada` cai para
// `fontes-legadas/`, que existe — e uma guarda por existencia passaria batido enquanto varria
// 548 arquivos no lugar de 4.043. O que decide e se a raiz resolvida e a arvore COMPLETA.
const raizResolvida = BUSCA[0];
const raizParcial = raizResolvida === "fontes-legadas";
const raizSumida = !fs.existsSync(path.join(PROJECT_ROOT, raizResolvida));
const varreduraIncompleta = raizParcial || raizSumida;

if (varreduraIncompleta && !process.argv.includes("--sem-legado")) {
  console.error(`[auditar-escala] varredura incompleta: raiz resolvida = ${raizResolvida}`);
  console.error("");
  if (raizParcial) {
    console.error("`fontes-legadas/` guarda apenas as 547 origens DECLARADAS no manifesto, nao a");
    console.error("arvore legada inteira. Esta ferramenta procura o artefato citado por cada claim,");
    console.error("e a maioria deles nao e origem declarada de entidade nenhuma.");
  } else {
    console.error("Nenhuma raiz legada existe em disco.");
  }
  console.error("");
  console.error("Rodar assim faz TODO claim sair como `nao_verificavel` — o que nao e um");
  console.error("resultado, e a ausencia de um. Medido em 2026-08-26: com a arvore completa os");
  console.error("80 claims saem `{nao_verificavel:78, nao_alcanca:1, alcanca:1}`; sem ela, saem");
  console.error("`{nao_verificavel:80}`. Dois vereditos trocados, e antes desta guarda o processo");
  console.error("terminava com codigo 0 nos dois casos.");
  console.error("");
  console.error("Se a intencao e mesmo auditar sem a arvore legada, declare: --sem-legado");
  process.exit(2);
}
if (varreduraIncompleta) {
  console.error(`[auditar-escala] AVISO: --sem-legado ativo; raiz resolvida = ${raizResolvida}.`);
  console.error("[auditar-escala] Todo `nao_verificavel` abaixo significa `nao procurado`, nao `procurado e nao achado`.");
}

// --- grandezas afirmadas no enunciado -------------------------------------------------
// Ordem importa: 10^12 casa antes de 12 solto.
const PADROES = [
  { re: /(\d+(?:[.,]\d+)?)\s*[·x×*]?\s*10\s*\^?\s*\{?(\d+)\}?/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 10 ** Number(m[2]) },
  { re: /10([⁰-⁹²³¹]+)/g, valor: (m) => 10 ** Number([...m[1]].map(sobrescrito).join("")) },
  { re: /(\d+(?:[.,]\d+)?)\s*(?:milh(?:o|õ)es|milhao|milhões|M)\b/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 1e6 },
  { re: /(\d+(?:[.,]\d+)?)\s*(?:bilh(?:o|õ)es|bilhao|B)\b/gi, valor: (m) => Number(String(m[1]).replace(",", ".")) * 1e9 },
  { re: /(\d{1,3}(?:\.\d{3}){2,})/g, valor: (m) => Number(m[1].split(".").join("")) },
  { re: /\b(\d{4,})\b/g, valor: (m) => Number(m[1]) },
];

const SOBRESCRITOS = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
function sobrescrito(caractere) { return SOBRESCRITOS[caractere] ?? ""; }

function grandezas(texto) {
  const achados = [];
  for (const { re, valor } of PADROES) {
    re.lastIndex = 0;
    for (const m of texto.matchAll(re)) {
      const v = valor(m);
      if (Number.isFinite(v) && v >= 1000) achados.push({ trecho: m[0].trim(), valor: v });
    }
  }
  return achados;
}

// --- alcance declarado no artefato ----------------------------------------------------
// Le limites literais do fonte. Nao executa nada: o objetivo e comparar o que o codigo
// DECLARA com o que o claim AFIRMA, e executar mudaria a pergunta.
// Dois niveis, e a ordem entre eles e o conserto de um erro que a primeira versao cometeu.
//
// A primeira versao tomava o MAIOR literal numerico do fonte. Em `frente_a_nicolas.cpp` isso
// pegou um `1e18` — que nao e o limite da varredura, e sim uma constante de comparacao — e
// concluiu que o script alcancava 10^18. O script varre 10^7. A ferramenta deu 'alcanca'
// exatamente no caso para o qual foi construida.
//
// Limite NOMEADO (LIMIT, NMAX, BOUND...) e uma declaracao de intencao do autor; literal solto
// e ruido. Quando ha nomeado, so ele vale.
const LIMITES_NOMEADOS = [
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND|CEIL|TOPO)[A-Z_]*)\s*=\s*([0-9][0-9_']*)(?:ULL|UL|LL|L|u)?/g,
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND)[A-Z_]*)\s*=\s*1e(\d+)\b/gi,
  /\b(?:[A-Z_]*(?:LIMIT|LIMITE|MAX|BOUND)[A-Z_]*)\s*=\s*10\s*\*\*\s*(\d+)/g,
];
const LIMITES_SOLTOS = [
  /\brange\s*\(\s*(?:[0-9_]+\s*,\s*)?([0-9][0-9_]*)\s*\)/g,
  /\b10\s*\*\*\s*(\d+)\b/g,
  /\b1e(\d+)\b/gi,
];

function coletar(fonte, padroes, exponencial) {
  let maior = 0;
  const evidencias = [];
  for (const re of padroes) {
    re.lastIndex = 0;
    for (const m of fonte.matchAll(re)) {
      const v = exponencial(re) ? 10 ** Number(m[1]) : Number(String(m[1]).replace(/[_']/g, ""));
      if (!Number.isFinite(v) || v < 1000) continue;
      if (v > maior) maior = v;
      evidencias.push(`${m[0].trim()} -> ${v.toExponential(2)}`);
    }
  }
  return { maior, evidencias: evidencias.slice(0, 4) };
}

function alcance(fonte) {
  const nomeados = coletar(fonte, LIMITES_NOMEADOS, (re) => /1e|\*\*/.test(re.source));
  if (nomeados.maior) return { ...nomeados, origem: "limite nomeado" };
  const soltos = coletar(fonte, LIMITES_SOLTOS, (re) => /1e|\*\*/.test(re.source));
  return { ...soltos, origem: soltos.maior ? "literal solto (sem limite nomeado no fonte)" : "nenhum" };
}

// O claim conta PRIMOS; o script declara um limite em x. Comparar os dois numeros crus
// compara unidades diferentes. Quando o enunciado fala em primos, o alcance efetivo do
// script e pi(limite), nao o limite — e a diferenca e de duas ordens de grandeza.
const contaPrimos = (texto) => /\bprimos?\b/i.test(texto);
const piAprox = (x) => (x < 3 ? 0 : x / Math.log(x));

// --- localizacao do artefato ----------------------------------------------------------
function indiceDeArquivos() {
  const indice = new Map();
  const andar = (dir) => {
    let entradas;
    try { entradas = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entradas) {
      if (e.name === "node_modules" || e.name.startsWith(".git")) continue;
      const alvo = path.join(dir, e.name);
      if (e.isDirectory()) andar(alvo);
      else {
        if (!indice.has(e.name)) indice.set(e.name, []);
        indice.get(e.name).push(path.relative(PROJECT_ROOT, alvo).split(path.sep).join("/"));
      }
    }
  };
  for (const raiz of BUSCA) andar(path.join(PROJECT_ROOT, raiz));
  return indice;
}

const EXECUTAVEL = /\.(c|cc|cpp|cxx|h|hpp|py|js|mjs|ts|rs|go|java|sh)$/i;

function artefatosCitados(evidencia, indice) {
  const nomes = [...String(evidencia).matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
  const soltos = String(evidencia).match(/\b[\w.-]+\.(?:c|cc|cpp|py|js|rs|go|sh)\b/g) || [];
  const candidatos = [...new Set([...nomes, ...soltos])].map((n) => n.split("/").pop());
  const resolvidos = [];
  const ausentes = [];
  for (const nome of candidatos) {
    if (!EXECUTAVEL.test(nome)) continue;
    const caminhos = indice.get(nome);
    if (caminhos && caminhos.length) resolvidos.push({ nome, caminhos });
    else ausentes.push(nome);
  }
  return { resolvidos, ausentes, citadosNaoExecutaveis: candidatos.filter((n) => !EXECUTAVEL.test(n)) };
}

// --- auditoria ------------------------------------------------------------------------
// Tolerancia: o claim arredonda ("50.8M" para 50.847.534), e o script pode varrer um pouco
// alem. So conta como 'nao alcanca' quando a folga passa de 20% — abaixo disso e
// arredondamento, nao exagero.
const FOLGA = 1.2;

function auditar(projectRoot = PROJECT_ROOT) {
  const registry = parseRegistryFile(caminhoLegado(projectRoot, "brain", "REGISTRY.md"));
  const indice = indiceDeArquivos();
  const linhas = [];
  for (const claim of registry.claims) {
    const afirmadas = grandezas(String(claim.claim || ""));
    const { resolvidos, ausentes, citadosNaoExecutaveis } = artefatosCitados(claim.evidence, indice);

    if (!afirmadas.length) {
      linhas.push({ id: claim.id, veredito: "nao_verificavel", motivo: "enunciado nao afirma grandeza numerica >= 1000" });
      continue;
    }
    const maiorAfirmada = afirmadas.reduce((a, b) => (b.valor > a.valor ? b : a));
    if (!resolvidos.length) {
      const motivo = ausentes.length
        ? `artefato citado nao encontrado sob ${BUSCA.join(", ")}/ (escopo da varredura, nao o repositorio inteiro): ${ausentes.join(", ")}`
        : citadosNaoExecutaveis.length
          ? `evidencia cita documento, nao codigo: ${citadosNaoExecutaveis.slice(0, 3).join(", ")}`
          : "evidencia nao cita artefato executavel";
      linhas.push({ id: claim.id, veredito: "nao_verificavel", motivo, afirmada: maiorAfirmada });
      continue;
    }
    let melhor = { maior: 0, evidencias: [], caminho: null };
    for (const artefato of resolvidos) {
      for (const caminho of artefato.caminhos) {
        let fonte;
        try { fonte = fs.readFileSync(path.join(projectRoot, caminho), "utf8"); } catch { continue; }
        const a = alcance(fonte);
        if (a.maior > melhor.maior) melhor = { ...a, caminho };
      }
    }
    if (!melhor.maior) {
      linhas.push({
        id: claim.id, veredito: "nao_verificavel", afirmada: maiorAfirmada,
        motivo: `artefato encontrado mas nao declara limite literal: ${resolvidos.map((r) => r.nome).join(", ")}`,
      });
      continue;
    }
    const emPrimos = contaPrimos(String(claim.claim || ""));
    const efetivo = emPrimos ? piAprox(melhor.maior) : melhor.maior;
    const alcanca = efetivo * FOLGA >= maiorAfirmada.valor;
    linhas.push({
      id: claim.id,
      veredito: alcanca ? "alcanca" : "nao_alcanca",
      afirmada: maiorAfirmada,
      alcance: melhor.maior,
      artefato: melhor.caminho,
      evidenciasDeLimite: melhor.evidencias,
      unidade: emPrimos ? `contagem de primos; alcance efetivo pi(${melhor.maior.toExponential(2)}) = ${efetivo.toExponential(2)}` : "grandeza direta",
      motivo: alcanca
        ? `${maiorAfirmada.trecho} <= alcance efetivo ${efetivo.toExponential(2)} (${melhor.origem})`
        : `enunciado afirma ${maiorAfirmada.trecho} (${maiorAfirmada.valor.toExponential(2)}); o artefato citado alcanca ${efetivo.toExponential(2)}${emPrimos ? ` primos, de um limite ${melhor.maior.toExponential(2)}` : ""} (${melhor.origem})`,
    });
  }
  return linhas;
}

if (require.main === module) {
  const linhas = auditar();
  const contagem = {};
  for (const l of linhas) contagem[l.veredito] = (contagem[l.veredito] || 0) + 1;
  for (const l of linhas.filter((x) => x.veredito === "nao_alcanca")) {
    console.log(`[NAO ALCANCA] ${l.id}: ${l.motivo}`);
    console.log(`              artefato: ${l.artefato}`);
    console.log(`              limites lidos: ${l.evidenciasDeLimite.join(" | ")}`);
  }
  console.log("");
  console.log(`${linhas.length} claims auditados: ${JSON.stringify(contagem)}`);
  if (process.argv.includes("--tudo")) {
    for (const l of linhas.filter((x) => x.veredito !== "nao_alcanca")) console.log(`  ${l.veredito.padEnd(16)} ${l.id}  ${l.motivo}`);
  }
}

module.exports = { alcance, auditar, grandezas };

## research/tarefas/T-141/fontes/registry-coluna-evidencia.txt

---
id: research.tarefas.t-141.registry-coluna-evidencia
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# T-141 — coluna Evidencia das linhas de claim do REGISTRY (transcricao verbatim)

## Procedencia

- fonte: `fontes-legadas/brain/REGISTRY.md`, congelada no mesmo bundle; sha256 dos bytes em disco: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`
- comando exato (Git Bash, sem passar por cmd.exe):

    awk -F'|' '/^\| *C-[0-9]+ *\|/ {printf "%s\t%s\n", $2, $5}' fontes-legadas/brain/REGISTRY.md

- linhas de claim casadas pelo padrao: **80**
- o padrao casa a coluna 1 igual a `C-<digitos>` no inicio da linha de tabela. A tabela tem
  cabecalho `| ID | Claim | Status | Evidencia | Data |`, logo $2=ID e $5=Evidencia.

## Aviso ao executor

Esta transcricao e CONVENIENCIA, nao denominador. O `REGISTRY.md` esta congelado inteiro no
bundle: se a sua contagem de artefatos citados depender desta coluna, re-derive do REGISTRY e
confira contra esta lista. Divergencia entre as duas e achado, nao ruido — o padrao acima pode
nao casar uma linha de claim escrita fora do formato de tabela, e essa possibilidade nao foi
refutada por esta montagem.

## Linhas (ID <TAB> Evidencia)

 C-001 	 `prova_quarto_momento_2026-05-14.md` 
 C-002 	 Programas CRT decorrelação 
 C-003 	 R_k=1.9958 (gap 0.4% em k=8) 
 C-004 	 Red team: β=1.38, depois k log k 
 C-010 	 664K primos, 0 falhas 
 C-011 	 `np_cm_transition.cpp`, 46 primos 
 C-012 	 3 somas comparadas em C++ (10⁸); variância trivial O(X/ln X), não sinal GRH 
 C-013 	 Drift residual é logarítmico 
 C-014 	 15.390/15.390, 3 curvas, p≤50K 
 C-015 	 `deep_generic.js`, p~10¹⁰ 
 C-016 	 14.351/14.351 testes, 0 falhas, 700× speedup 
 C-017 	 `zeros_LE_v11.cpp`, N=21168, ε=+1, erro<6e-3 
 C-018 	 664K primos, match 3 casas decimais 
 C-019 	 `schoof_bigint.py`, ℓ=2..97, ~6h Python puro 
 C-106 	 Contagem direta p≤3000: inertes **221/221**, split **206/206**, 0 violações (verif. independente). Teorema clássico (Deuring; Ireland–Rosen cap.18) — reivindicação é só a **verificação computacional** p/ secp256k1. *ID reatribuído: proposta pedia C-075 (ocupado por c₅ Paley)* 
 C-107 	 Motor por trás de C-106; correção herdada da verificação de C-106. Medido: 455M primos em 389s (~60×). ⚠️ **figura de speedup pendente de protocolo §20** (ambiente/flags/baseline). Habilita M₂ >10¹² e Sato-Tate CM em escala 
 C-108 	\sim\sqrt{X/\ln X}$ força $\theta\to0.5^-$ (medido ≈0.44) **com ou sem GRH**. O termômetro M₂ **não transfere** de ζ para $L(E,s)$ sem subtrair o termo diagonal 
 C-020 	 `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As "3 frentes unificadas" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q 
 C-021 	 4 pilares (espectral, roda, curvatura, Ihara PNT), 8 Paley Ramanujan 
 C-074 	 Evans+1981 reproduzido, `c5_frobenius_verify.js`, 147 primos 
 C-075 	 `c5_final_verify.js`, **147/147 primos** (p≤1997), concordância inteira exata 
 C-076 	 95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569) 
 C-077 	 `bbmc_decaimento.cpp`, P₁₇ como benchmark 
 C-078 	 `pattern_search.js`, 5 primos (P₁₃..P₄₁) 
 C-079 	 `dimensional_law.js`, k=2..6, P₅ resolvido R₃→2√2 (78 primos, erro<0.2%) 
 C-080 	 `clique_poly_update.js`, 10 swaps verificados, 749× vs brute force em P₇₃ 
 C-081 	 `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` 
 C-082 	/(M_k-1)(ω-k-2) 
 C-083 	 `docs/CONJECTURA_REPULSAO_FORMAL.md` 
 C-084 	 `docs/ANALISE_TEORICA_SOMA_M1.md` 
 C-085 	 `src/e2d_excess_huge_primes.js`, BK com poda corrigida 
 C-086 	 `src/r3_10_sat_fwl.py` 
 C-087 	 `generate_constructive.py` 
 C-088 	 `perfect_hash.py`, `perfect_hash_m8.py` 
 C-089 	 `fractal_wl_m8.py` 
 C-095 	 `proof_phase1_n8.py`, `proof_phase1_exhaustive.py`, `TEOREMA_COMPLETUDE.md` §3 
 C-096 	 `test_srg.py`, `TEOREMA_COMPLETUDE.md` §8 
 C-097 	 `TEOREMA_COMPLETUDE.md` §6 (Teorema 2, Equivalência com A²) e §7 (Teorema 3, Hierarquia de Completude). **Dividido em 21/ago pelo achado 1 de `RC-C-097`.** A linha anterior empacotava dois enunciados sob um `+` — esta equivalência e a barreira espectral — e um único status não decide dois enunciados. A barreira saiu para **C-112**. ⚠️ `algebraic_hierarchy.py`, citado aqui desde maio, **não existe neste repositório** (medido por `AUD-REGISTRY-79` §3, reconferido em 21/ago: zero ocorrências fora de arquivos `.md` que o citam) 
 C-112 	 `TEOREMA_COMPLETUDE.md` §8 (Teorema 4, Limite Fundamental), com prova encerrada em ∎ e verificação Shrikhande vs L(K₄), ambos SRG(16,6,2,2): colisão persistente em 𝒫_k para k=1..8. **Nasce em 21/ago da divisão de `C-097` pedida pelo achado 1 de `RC-C-097`; depende_de C-097.** O passo 1 do menor conserto foi executado nesta rodada e a barreira é **resultado próprio, não corolário**: está rotulada Teorema 4 num documento que reserva "Corolário" para §5 (Corolários 1–3); a prova acrescenta um ingrediente ausente da equivalência — o fechamento em dimensão 3 da álgebra span{I, A, J−I−A} do SRG; e carrega hipótese própria e mais estreita. ⚠️ **Escopo corrigido na divisão:** `C-097` afirmava a barreira para cospectrais **em geral**, e a prova de §8 estabelece só para SRGs cospectrais **de mesmos parâmetros** — medido por `research/entregas/T-011-c-097.md`. Rigor a atribuir por quem migrar: afirmação de impossibilidade só chega a R3+ com prova ou varredura exaustiva do espaço, e o par Shrikhande/L(K₄) é uma amostra. `C-096` registra que o FWL com egonets **supera** esta barreira, e §8 explica por quê (egonets carregam informação não-polinomial em A): não há tensão entre C-096 e C-112 
 C-098 	 `find_cubic_threshold.py`, `verify_fast.py`, `TEOREMA_COMPLETUDE.md` §7 
 C-099 	 geng + `verify_fast.py` (C nativo), `TEOREMA_COMPLETUDE.md` §7 
 C-030 	 `test_simpson.exe` revalidado 16/mai 
 C-031 	 `moeda.exe`, 3 faixas 
 C-032 	 `dispersao_v2.cpp` (drift corrigido) 
 C-033 	 `conexao_teorica.cpp` 
 C-034 	 Drift ln(x) + confirmation bias 
 C-109 	^2$ vale a identidade **exata** $V_q=\frac{(\Delta-\delta_q)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\ne\chi_0}\
 C-110 	 Red team do próprio autor (P-014 §3): $k$=5: 1546 vs 64.8 (24×); $k$=6: 30300 vs 115.6 (262×); $k$=7: 722013 vs 185.5 (**3892×**). Refutação limpa (ordens de magnitude, não marginal). Consequência: a rota CUN simples **não** alcança $1/2$ 
 C-111 	\le k\ln k\sqrt{\varphi(q)\,x}$; em particular $q\le x^{1/3}\Rightarrow \max\
 C-040 	 `termometro_m2.cpp` 
 C-041 	 `frente_a_nicolas.cpp` 
 C-042 	 `formula_650_zeros.cpp` 
 C-043 	 `auditoria_r_crivo.cpp` (autocontido: sem argumentos, entradas fixas no fonte; compilar e executar é o comando). **Número corrigido em 21/ago por `RC-C-043`, correção parcial: cai o valor, não o sinal.** O `-0.034` anterior era o limite do ajuste de 10 pontos (`+0,034148`, RMSE 0,0195) com o sinal invertido, e nenhum dos 10 pontos medidos vale -0,034 (o mais próximo é -0,048). O ajuste de 9 pontos tem RMSE 30× melhor; o de 8 pontos (controle) dá -0,027486. **Rigor sustentado: R2** — um único conjunto de 10 pontos, uma configuração, sem método independente. `RC-C-043` achado 3 (`maior`) continua aberto e não é fechado aqui: a exclusão de x = 10⁹ decide o sinal e não foi declarada como critério prévio; separar "converge para -0,029" de "cresce devagar sem limite" exige pontos em x ≥ 10¹⁹, que é medição nova. A linha de conclusão do próprio `auditoria_r_crivo.cpp` ("AMBOS contradizem") está errada e é `OP-015` 
 C-044 	 Framework completo; **4ª lei corrigida H·T~(ln ln X)²** (era ³) — retratação parcial R-12 
 C-045 	 Compilação de testes 
 C-046 	 bounded → RH~~ 
 C-050 	 Artigo 799 linhas 
 C-051 	 Refuta GUE para gaps 
 C-060 	 `n1_ck_vs_bits.py`, `n5_padic.py`, 3+ curvas, erro=0 
 C-061 	 `n3_jacobian.py`, prova fechada det=1 
 C-062 	 `schoof_256.py`, t=432420386565659656852420866390673177327 
 C-063 	 15 scripts Python, 3+ curvas por barreira 
 C-064 	 `n6_prime_structure.py`, `n9_spectral.py` 
 C-065 	 `v58_kangaroo_glv.cu`, k×G==Q verificado 
 C-066 	 789 linhas CUDA, 5 bugs críticos V30→V58 
 C-067 	 Análise quantitativa + P-003 prova otimalidade 
 C-068 	 `validar_atkin_crt_claims_qpair64_r3_v1.py`, mismatches=0 
 C-069 	 prova por diferença quadrática + validação L=960/6720 
 C-070 	 `validar_atkin_crt_qpair64_rank_kernel_v1.py`, rank/kernel exatos 
 C-071 	 `validar_atkin_crt_qpair64_base65_observada_v1.py`, ranks 32 em 10⁵–10⁷ 
 C-072 	 `23_espectral_gauss.py`, 3 escalas (M=500,1000,2000), erro<0.002 
 C-073 	 `25_densidade_nula_3d.py`, 302.621 elementos em N=120 
 C-090 	 `generate_plots.py`. **Tipo: verificação numérica** (freq. γ/2 preditas a priori pela estrutura ζ(s)/ζ(2s) = fórmula de Weil), **não teorema novo**. Risco de artefato baixo (freq. não-ajustadas). Promovido a R3 como verificação (auditoria P-012) 
 C-091 	 `06_central_binomial_factorization.py`. Constante **exata (analítica)**. ⚠️ Numérica $\ln A_n/\sqrt{2n}\approx 1.14$ (n≤3M) converge **devagar** — extrapolação 1/ln bracketa 1.1049 (lab `p007_lei_parabolica_r3`); confirmação numérica só a ~4%. Reconciliado com P-007 (mesma quantidade) 
 C-092 	 `08_super_chebyshev_bounds.py`. **Auditoria P-012:** enunciado **não-falseável** ("mais estável", "menor variância" sem métrica) — reescrever com desigualdade/métrica precisa **ou rebaixar a R1** 
 C-093 	 `16_kummer_cumulative_valuation.py`. **Auditoria P-012 (atribuição):** itens 1–2 = **Teorema de Kummer (1852)**, 3–4 = Legendre [conhecidos]; só 5–7 candidatos a originalidade real (ex.: 7 ~ 2·ln2·π(n)). Citar `[Teorema conhecido]` no preprint 
 C-094 	 `19_squarefree_binomial_density.py`. **Auditoria P-012:** expoente $-0.415$ é **fit empírico sem forma fechada** → "lei de potência empírica **R2**", não "Teorema Provado". Lit. próxima: Sárközy; Granville–Ramaré 
 C-100 	 `20_coprime_eigenvector_weights.py`; verificação independente (8 casas). Contexto: grafo de coprimalidade (Erdős 1962) — **distinto** de Banerjee arXiv 2506.10583 (espectro finito). Originalidade não-verificada exaustivamente (§17); R4 formal aguarda truncagem N→∞ (Preprint 1 §3.1) 
 C-101 	. Identidades por-primo f_p+g_p=1−1/p, f_p·g_p=−(p−1)/p² ⟹ traço→0 e energia→∏(1−1/p²)=**6/π²** (exatas) 
 C-105 	 Verif. independente. **Correção P-005:** valor era 0.60902864 (P_{2,3} truncado) → recomputado em alta precisão

## research/tarefas/T-141/fontes/arvore-hoje.txt

---
id: research.tarefas.t-141.arvore-hoje
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# T-141 — inventario da arvore de trabalho em 2026-09-01 (o que EXISTE HOJE)

## Por que este arquivo existe

A etapa 1 do `agente-cientifico` nao pode ler o repositorio nem rodar `git`: o bundle e o
mundo. A tarefa pede a contagem (ii) "quantos existem hoje na arvore". Sem este inventario
congelado a tarefa seria inexecutavel de dentro do bundle. A montagem congela o INVENTARIO,
nao a resposta: o cruzamento com os artefatos citados, a contagem e a decisao sao do executor.

## Comando exato

    find . -type f -not -path './.git/*' -not -path './node_modules/*'       -not -path './.claude/worktrees/*' | sed 's#^\./##' | sort

Walk do SISTEMA DE ARQUIVOS, nao `git ls-files`. A escolha e deliberada: `git ls-files` lista
so o rastreado e deixaria de fora arquivos ignorados que EXISTEM em disco — entre eles
`bin/*.exe`, e a coluna `Evidencia` cita artefatos `.exe`. Para referencia, no mesmo instante
`git ls-files` devolvia 11397 caminhos e `git ls-files --others --exclude-standard` devolvia 2.

## Contagens

| grandeza | valor |
|---|--:|
| arquivos em disco apos excluir `.git/`, `node_modules/` e `.claude/worktrees/` | 11941 |
| ...sob os prefixos do ledger operacional (excluidos, ver abaixo) | 10043 |
| **caminhos listados neste arquivo** | **1898** |
| arquivos em `.git/` (nao listados) | 5794 |
| arquivos em `node_modules/` (nao listados) | 1 |
| arquivos em `.claude/worktrees/` (nao listados) | 11015 |

## Exclusoes, e o que cada uma custa

1. `.git/`, `node_modules/` — infraestrutura de versionamento e dependencias instaladas; nao
   sao artefatos de pesquisa e nenhum caminho citado na coluna `Evidencia` comeca por eles.
2. `.claude/worktrees/` — COPIA de worktree do proprio repositorio (11015 arquivos). Incluir
   duplicaria cada caminho e inflaria a contagem "existe hoje" com o mesmo arquivo contado duas
   vezes. Custo: se um artefato existisse SOMENTE dentro do worktree, ele nao apareceria aqui.
3. `research/tarefas/`, `research/oportunidades/`, `research/revisoes/`,
   `research/projecoes/`, `research/linhagens/` — 10043 arquivos, o ledger operacional deste
   proprio fluxo. Exclusao FORCADA pelo teto de contexto, nao por julgamento: o inventario
   completo das duas arvores (hoje e `329f324e^`), no formato agrupado deste arquivo, soma
   1.067.911 bytes, acima do teto de 1.000.000 bytes de `montar-contexto.js`. Medido antes de
   escolher o filtro.

   CONTROLE, porque exclusao por teto exige um: dos 58 caminhos distintos extraidos da coluna
   `Evidencia` por `grep -oE '[A-Za-z0-9_][A-Za-z0-9_./-]*\.(py|md|cpp|js|c|cu|exe|R|P)\b'`,
   **0** cai sob esses cinco prefixos. Os tres que comecam por `research/` sao
   `research/entregas/T-011-c-097.md`, `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`
   e `research/evidencias/omega-paley-exato.c` — e `research/entregas/` e `research/evidencias/`
   estao INTEIRAS neste inventario. O controle usa a lista de extensoes que a propria coluna
   cita; se o executor achar citacao com outra extensao, o controle nao a cobre e isso e achado.

## Formato

Agrupado por diretorio, sem perda: uma linha `caminho/do/diretorio/` seguida das linhas de
arquivo indentadas com TAB. O caminho completo e a concatenacao do diretorio corrente com o
basename. Agrupar foi necessario para caber no teto (formato plano: 104.404 bytes so para esta
arvore; agrupado: cerca de 76.000).

## Inventario

.claude/agents/
	executor.md
	explorador.md
.claude/
	settings.json
	settings.local.json
./
	.gitattributes
	.gitignore
.playwright-mcp/
	console-2026-08-02T17-19-27-402Z.log
	console-2026-08-02T17-23-33-113Z.log
	console-2026-08-02T17-23-52-678Z.log
	console-2026-08-02T17-24-23-454Z.log
	console-2026-08-02T17-25-00-159Z.log
	page-2026-08-02T17-19-27-749Z.yml
	page-2026-08-02T17-23-33-332Z.yml
	page-2026-08-02T17-23-52-853Z.yml
	page-2026-08-02T17-24-23-649Z.yml
	page-2026-08-02T17-25-00-417Z.yml
.rag/
	benchmark-comparativo.json
	benchmark-comparativo.md
	benchmark-contexto-ponta-a-ponta.json
	benchmark-contexto-ponta-a-ponta.md
	benchmark-rag-complexo-pos-reindex.json
	benchmark-rag-complexo-pos-reindex.md
	benchmark-rag-complexo-pre-reindex.json
	benchmark-rag-complexo-pre-reindex.md
	benchmark-rag-complexo-profundidade.json
	benchmark-rag-complexo-profundidade.md
	benchmark.json
.rag/harness-piloto/
	RELATORIO.md
	caso.json
.rag/harness-piloto/caso/entrada/
	contrato.json
	problema.json
.rag/harness-piloto/caso/
	relatorio.json
.rag/harness-piloto/caso/saida/
	resumo.json
.rag/harness-piloto/
	controle.json
.rag/harness-piloto/controle/entrada/
	contrato.json
	problema.json
.rag/harness-piloto/controle/
	relatorio.json
.rag/harness-piloto/controle/saida/
	resumo.json
.rag/
	index.json
.scratch-classificacao/
	aplicar.js
	censo2.js
	classificar.js
	log-aplicacao.txt
	log-historico.txt
	registrar_historico.js
	testar_um.js
.vscode/
	c_cpp_properties.json
./
	AGENTS.md
	CLASSIFICACAO-2026-08-31.md
	FUNCIONAMENTO.md
	LEIA-ME-WORKTREE.md
artigos/01_primality_verification/en/
	main.tex
artigos/01_primality_verification/pt/
	main.tex
artigos/02_spokebit_cascade/en/
	main.tex
artigos/02_spokebit_cascade/pt/
	main.tex
artigos/03_primorial_cryptanalysis/en/
	main.tex
artigos/03_primorial_cryptanalysis/pt/
	main.tex
artigos/04_primon_thermodynamics/en/
	main.tex
artigos/04_primon_thermodynamics/pt/
	main.tex
artigos/05_riemann_geometric_constraint/en/
	main.tex
artigos/05_riemann_geometric_constraint/pt/
	main.tex
artigos/06_tensorial_uniformity/
	README.md
artigos/06_tensorial_uniformity/en/
	main.pdf
	main.tex
artigos/07_selberg_duplication/
	preprint_selberg_duplication.pdf
	preprint_selberg_duplication.tex
artigos/08_piso_dispersao/
	preprint_dispersion_floor.tex
artigos/09_paley_clique_ramsey/
	preprint_paley_clique_ramsey.pdf
	preprint_paley_clique_ramsey.tex
artigos/10_rh_primorial_obstructions/
	README.md
artigos/10_rh_primorial_obstructions/experiments/
	exp03_spectral_residual.js
	exp03_spectral_resultado.md
	exp04_parseval_identity.js
	exp05_coef2_decomposicao.js
	nicolas_margin.js
	nicolas_margin_resultado.md
artigos/10_rh_primorial_obstructions/
	literatura_17.md
	theorem1_proof.md
artigos/
	INDEX.md
	README.md
artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/
	paper_primorial_dilation.md
artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/
	draft_artigo_fase1.tex
artigos/_outros-do-legado/brain/pesquisas/primos_curva_eliptica/
	PREPRINT_CM_RESONANCE.tex
artigos/_outros-do-legado/brain/pesquisas/primos_curva_eliptica/artigo/
	preprint_cm_resonance.tex
artigos/_outros-do-legado/labs/curvas_elipticas_schoof/
	PREPRINT_CM_RESONANCE.tex
	PREPRINT_SCHOOF_M2.md
artigos/_outros-do-legado/labs/curvas_elipticas_schoof/artigo/
	preprint_cm_resonance.pdf
	preprint_cm_resonance.tex
artigos/_outros-do-legado/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/paper_source/
	HypergeometricFunctionConnections.tex
	svmult.cls
artigos/_outros-do-legado/labs/survey_3_faces_crt/
	survey_3_faces_crt.tex
artigos/_outros-do-legado/labs_archive/ramsey_isomorfismo_5v/
	PREPRINT.md
	preprint.tex
artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/
	PREPRINT_DRAFT.md
artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/
	24_Rota_Fatoracao_Central_Kummer_Preprint.md
	paper_kummercarries.pdf
	paper_kummercarries.pdf.txt
	paper_kummercarries.tex
	paper_spectralsquarefree.pdf
	paper_spectralsquarefree.tex
artigos/coordenadas_primoriais/en/
	preprint_v1.0.tex
artigos/coordenadas_primoriais/pt_br/
	preprint_v1.0.tex
artigos/extras/bacias_compostas_crt/
	bacias_compostas_crt.tex
artigos/extras/
	quantum_primorial_sieve.tex
artigos/extras/revisao_documentos_teoricos/
	ESTRATEGIA_PUBLICACAO_REVISTA.md
artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/
	artigo2_fita_laboratorio.pdf
	artigo2_fita_laboratorio.tex
artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/dados/
	AUDITORIA_VALIDACAO_FINAL.md
	RELATORIO_4_NOS_DESATADOS.md
	resultado_bound_nicolas.md
artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/
	nota_autocorrelacao_hl.pdf
	nota_autocorrelacao_hl.tex
artigos/extras/
	spectral_thermometer.tex
artigos/figuras/
	fig1_ck_growth.pdf
	fig1_ck_growth.png
	fig2_rho_theorem.pdf
	fig2_rho_theorem.png
	fig3_angular_dist.pdf
	fig3_angular_dist.png
	fig4_m2_thermometer.pdf
	fig4_m2_thermometer.png
	gerar_figuras.py
artigos/puzzle135_dossie/
	dossie_puzzle135.pdf
	dossie_puzzle135.tex
artigos/
	referencias_base.bib
bin/
	curvature_capstone.exe
	ihara_zeta_pnt.exe
	spectral_oracle.exe
	topological_wheel.exe
./
	brain.js
fontes-legadas/
	README.md
fontes-legadas/brain/.research/
	RETRACTIONS.md
	STATE.md
fontes-legadas/brain/
	REGISTRY.md
	ROADMAP.md
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/
	m2_ec_detrended.cpp
	m2_ec_fast.cpp
	m2_ec_psiE.cpp
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/
	hecke_ap.js
fontes-legadas/brain/concluidas/coordenadas_primoriais/
	LOG_PESQUISA.md
	RESUMO.md
	derivacao_ponte_multiplicativa_aditiva.md
fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/
	c10_assinatura_hiperplanos_2026-05-10.md
	c11_assinatura_parcial_2026-05-10.md
	c12_zeta_residuo_controlado_2026-05-10.md
	c13_zeta_janelas_2026-05-10.md
	c14_significancia_zeta_residuo_2026-05-10.md
	c15_predicao_parcial_gaps_2026-05-10.md
	c16_predicao_multiescala_2026-05-10.md
	c17_histograma_hierarquico_2026-05-10.md
	c18_spoke_dead_5m_2026-05-10.md
	c19_spoke_dead_10m_2026-05-10.md
	c20_curva_saturacao_10m_2026-05-10.md
	c21_custo_beneficio_10m_2026-05-10.md
	c22_transferencia_temporal_10m_2026-05-10.md
	c23_bits_por_hiperplano_2026-05-10.md
	c24_bits_por_hiperplano_50m_2026-05-10.md
	c25_q_fixo_vs_proporcional_2026-05-10.md
	c26_alpha_fixo_10m_50m_2026-05-12.md
	c27_curva_i_alpha_2026-05-13.md
	c28_normalizacao_assinatura_2026-05-13.md
	c29_gaps_mask8_curva_2026-05-13.md
	c30_custo_beneficio_estados_2026-05-13.md
	c31_estabilidade_janelas_2026-05-13.md
	c32_predicao_gaps_oos_2026-05-13.md
	c33_sensibilidade_suavizacao_2026-05-13.md
	c34_folds_alternativos_oos_2026-05-13.md
	c35_reproducao_200m_blocos_paridade_2026-05-13.md
	c36_generalizacao_temporal_200m_2026-05-13.md
	c37_degradacao_janelas_posteriores_200m_2026-05-13.md
	c38_treino_fixo_vs_deslizante_200m_2026-05-13.md
	c39_decomposicao_prior_contadores_200m_2026-05-13.md
	c40_horizonte_memoria_temporal_200m_2026-05-13.md
	c41_horizonte_5_10_300m_2026-05-13.md
	c42_sensibilidade_alpha_5_10_300m_2026-05-13.md
	c43_mapa_transicao_alpha_300m_2026-05-13.md
	c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md
	c50_controle_negativo_mask8_300m_2026-05-14.md
	c51_decomposicao_mask8_horizonte_2026-05-14.md
	c52_sintese_rota_assinatura_informacional_2026-05-14.md
	c53_aplicar_c57_alpha070_300m_2026-05-14.md
	c55_ponte_iexcesso_t8_t9_2026-05-14.md
	c56_informacao_operacional_controlada_v1_2026-05-14.md
	c57_protocolo_assinaturas_controladas_2026-05-14.md
	c58_auditoria_r3_parcial_mask8_2026-05-14.md
	c60_c57_segunda_escala_200m_2026-05-14.md
	c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md
	c63_auditoria_r3_duas_escalas_2026-05-14.md
	c64_controle_local_window_spoke_2026-05-14.md
	c65_full_data_agregado_200m_2026-05-14.md
	c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md
	c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md
	c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md
	c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md
	c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md
	c71_auditoria_r3_full_data_agregado_2026-05-14.md
	c72_consolidado_full_data_agregado_2026-05-14.md
	c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md
	c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md
	c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md
	notacao_contadores_primoriais_v1.md
	sintese_contadores_primoriais_v1.md
	teorema_assinatura_parcial_v1.md
	teorema_cascata_exata_v1.md
	teorema_complemento_hiperplanos_v1.md
	teorema_custo_informacional_v1.md
	teorema_entropia_assinatura_parcial_v1.md
	teorema_refinamento_assinatura_t10_v1.md
	teorema_rotacao_hiperplanos_v1.md
	teoremas_hiperplano_odometro_v1.md
	validacao_entropia_assinatura_parcial_2026-05-10.md
	validacao_rotacao_complemento_cascata_2026-05-10.md
	validacao_teorema_assinatura_parcial_2026-05-10.md
	validacao_teoremas_2_3_2026-05-10.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/
	INDICE_PESQUISA.md
	PESQUISA.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/
	dominio_fatorial_beta.md
	taxonomia_primalidade_composicao_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/
	reanalise_elevacoes_dominios_zeta_v1.md
	reavaliacao_zeta3_m2310_fundo_squarefree_v1.md
	topo_cubico_zeta3_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/
	ajuste_suporte_adaptativo_zeta3_v1.md
	comparativo_cubica_propria_dominios_v1.md
	extrapolacao_controles_zeta3_v1.md
	kfold_bolhas_cubica_propria_v1.md
	kfold_interno_bolha200_cubica_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/
	fronteira_m30030_cofactor_v1.md
	mapa_classes_quadraticas_cofactor_m2310_v1.md
	porque_quadratico_m2310_zeta3_v1.md
	reavaliacao_m2310_fundo_squarefree_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/
	comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md
	compatibilidade_primos_pi2_v1.md
	explicacao_residual_restante_v1.md
	hierarquia_natural_dominios_mistos_v1.md
	holdout_q2_cofactor_com_controles_v1.md
	integracao_squarefree_q2310_q30030_v1.md
	lupa_q30030_candidatas_v1.md
	microassinaturas_q2310_v1.md
	relaxamento_squarefree_q2310_v1.md
	residual_corrigido_p2_condicionado_v1.md
	residual_corrigido_p2_v1.md
	residual_p2_features_por_classe_beta.md
	resposta_quadratica_primos_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/
	organizacao_dominios_v1.md
	prioridades_dominios_v2.md
	relacao_dominios_primoriais_v2_com_amplos_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/
	ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md
	atlas_inicial_N1000000_2026-05-08.md
	classificador_portais_holdout_train5000000_test10000000_2026-05-08.md
	comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md
	comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md
	compatibilidade_primos_pi2_2026-05-09.md
	cruzamento_quadratico_produto_N10000000_2026-05-08.md
	cruzamento_quadratico_produto_N1000000_2026-05-08.md
	dominio_fatorial_2026-05-11.md
	elevacao_cubica_N10000000_2026-05-08.md
	estabilidade_cruzamento_1M_10M_2026-05-08.md
	extrapolacao_controles_zeta3_200_250_2026-05-08.md
	fibras_quadraticas_tipos_N1000000_2026-05-08.md
	fronteira_m30030_cofactor_2026-05-09.md
	hierarquia_natural_dominios_mistos_2026-05-10.md
	holdout_q2_cofactor_com_controles_2026-05-10.md
	integracao_squarefree_q2310_q30030_2026-05-09.md
	investigacao_quadratico_m2310_zeta3_2026-05-09.md
	kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md
	kfold_interno_bolha200_cubica_W8_2026-05-08.md
	kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md
	lupa_q30030_candidatas_2026-05-10.md
	mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md
	microassinaturas_q2310_2026-05-10.md
	organizacao_dominios_2026-05-09.md
	porque_quadratica_cubica_N10000000_2026-05-08.md
	prioridades_dominios_v2_2026-05-09.md
	ranking_portais_condicionados_N10000000_2026-05-08.md
	reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md
	reavaliacao_m2310_fundo_squarefree_2026-05-09.md
	reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md
	relacao_dominios_primoriais_v2_2026-05-09.md
	relaxamento_squarefree_q2310_2026-05-10.md
	residual_corrigido_p2_2026-05-10.md
	residual_corrigido_p2_condicionado_2026-05-10.md
	residual_p2_features_por_classe_2026-05-10.md
	resposta_quadratica_primos_2026-05-10.md
	sintese_explicacao_residual_restante_2026-05-10.md
	topo_cubico_zeta3_MAX10000000_2026-05-08.md
	validacao_inicial_2026-05-08.md
fontes-legadas/brain/concluidas/motor_binario/
	analise_motor_binario.md
	mapa_tecnico.md
	motor_primorial_v2.md
	resultado_cruzamento_completo.md
	resultado_pnt_fita.md
	resultado_ponte_mat_cs.md
	resultado_zq4_mertens.md
fontes-legadas/brain/concluidas/padroes_nao_lineares/
	diagnostico.md
fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/
	DERIVACAO_S2_HIPERPLANOS.md
	conexao_contadores_primoriais.md
	onde_esta_o_padrao.md
fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/
	h1_dependencia_nao_linear_gaps.md
fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/
	resultado_100k_zeros.md
	resultado_f1_f2_histograma2d.md
	resultado_f4f7_multiplicativo_mesoscala.md
	resultado_f5_controle_circularidade.md
	resultado_f5_tomografia_crt.md
	resultado_f7_controle_curtose.md
	resultado_hardy_littlewood.md
	resultado_number_variance.md
	resultado_reconstrucao_theta.md
	resultado_teste_gue_wigner.md
	resultado_zeros_riemann.md
	resultado_zeros_s2_modulacao.md
fontes-legadas/brain/concluidas/relacao_quadrado_primo/
	binomio_primorial.md
	constante_quadratica_6_pi2.md
	contribuicao_codex_v1.md
	proximos_passos.md
	q2310_primos_squarefree_v1.md
	relacao_quadrado_primo.md
	residual_projecoes_qprimorial_v1.md
fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/
	busca_dominios_2026-05-09.md
	investigacao_razao_2026-05-09.md
	p10_p17_p18_espectro_resolucao_2026-05-10.md
	p11_goldbach_quadratico_2026-05-10.md
	p13_inversao_p9_2026-05-10.md
	p14_ponte_crt_2026-05-10.md
	p15_p16_c2_t3_escala_2026-05-10.md
	p9_deep_gap_sqfree_2026-05-10.md
	prova_p3_p7_2026-05-09.md
	prova_p5_p6_2026-05-09.md
	prova_p9_p12_2026-05-09.md
	q2310_primos_squarefree_2026-05-09.md
	residual_projecoes_qprimorial_2026-05-09.md
	sintese_experimental.md
	validacao_contribuicao_codex_quadrado_primo_2026-05-09.md
fontes-legadas/brain/concluidas/relacao_quadrado_primo/
	revisao_final.md
fontes-legadas/brain/concluidas/teoria_unificada/
	analise_aderencia_framework.md
	analise_gap_rigidez.md
	validacao_compilado_rh.md
fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/
	C-021_isomorfismo_crivo_clique.md
	RESUMO.md
fontes-legadas/brain/pesquisas/ponte_mat_cs/
	17_fatos.md
	README.md
	RESUMO.md
	conexao_cramer_crt.md
	conservacao_julia_primorial.md
	julia_squarefree.md
	medida_zero.md
fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/
	analise_gap_circularidade_completa_2026-05-15.md
	descoberta_piso_pi2_2026-05-15.md
	prova_conservacao_uninorm.md
	resultado_cruzamento.md
	resultado_fase1_decomposicao.md
	resultado_fase3_bound.md
	resultado_fit_assintotico.md
	resultado_frente_c_explicita.md
	resultado_perspectivas_novas.md
	resultado_pnt_fita.md
	resultado_ponte.md
	resultado_roda_vs_correlacao.md
	resultado_sonda_rh.md
	resultado_sonda_rh_1e11.md
	resultado_sonda_rh_1e18.md
	resultado_sonda_rh_janela.md
	resultado_sonda_rh_stream.md
	resultado_sonda_rh_ultra.md
	resultado_validador_massivo.md
	resultado_variancia_crt_gap_2026-05-15.md
	resultado_zq4_mertens.md
fontes-legadas/brain/pesquisas/ponte_mat_cs/
	revisao_completa.md
	roadmap_rh.md
fontes-legadas/brain/pesquisas/ponte_mat_cs/teoria/
	fita_binaria_objeto_fundamental_v1.md
fontes-legadas/brain/pesquisas/primos_curva_eliptica/
	COMPILADO_DESCOBERTAS.md
	CONSOLIDADO_FASE7_SCHOOF.md
	PREPRINT_SCHOOF_M2.md
	R3_MOTOR_CM_E_ZEROS_SECP256K1.md
	R3_REVIEW.md
	R3_ZEROS_LE_12528a1.md
	RESULTADOS.md
	RESUMO.md
	SINTESE_E_PROXIMOS_PASSOS.md
fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/
	resultados_m2_ec_2026-05-14.md
	resultados_m2_ec_2026-05-16.md
	resultados_m2_ec_logdetrend_2026-05-17.md
	resultados_m2_ec_logdetrend_v2_2026-05-17.md
	resultados_np_cm_transition_2026-05-15.md
fontes-legadas/brain/pesquisas/primos_curva_eliptica/
	zeros_LE_hipotese.md
fontes-legadas/brain/pesquisas/primos_gaps/
	18_cobertura_modular.md
	Bacias Compostas Induzidas por CRT.md
	RESUMO.md
	conexao_cramer_crt.md
fontes-legadas/brain/pesquisas/teoria_rh/
	LOG_PESQUISA.md
	RESUMO.md
	aplicacoes_elevacao_fraccional.md
	artigo_final_primorial_dilation.md
	compilado_resultados_teoria_rh_2026-05-15.md
	conexao_zeta2_elevacao.md
	elevacao_fraccional_selberg.md
	prova_Ck_Ok.md
	rh_C_k_serie.md
	rh_constante_debruijn_newman.md
	rh_elevacao_fraccional_fases.md
	rh_large_sieve_tensorial.md
	rh_ponto_critico_formal.md
	rh_quantum_primorial_circuit.md
	rh_termometro_espectral.md
	rh_trace_selberg_operador.md
	rh_valores_superiores_zeta.md
	sprint1_resultados_verificacao.md
	teoria_forte_elevacao_fraccional.md
	uniformidade_elliott_halberstam.md
fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/
	README.md
	RESUMO.md
fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/
	prova_quarto_momento_2026-05-14.md
	resultado_4_caminhos_prova_Ck.md
	resultado_CLT_gaussianidade.md
	resultado_caminho_hibrido.md
	resultado_cancelamento_full_dft.md
	resultado_ck_k11_estabilidade.md
	resultado_conexao_teoria.md
	resultado_distribuicao_exponencial.md
	resultado_interferencia_destrutiva.md
	resultado_large_sieve_granville.md
	resultado_prova_rho_negativo.md
	resultado_quarto_momento_CLT.md
	resultado_somas_caracteres_ck.md
	resultado_vaughan_decomp.md
fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/
	prova_rho_negativo.md
	teorema_cancelamento_cruzado.md
fontes-legadas/brain/propostas/P-016_retratacao_c7_gate_tautologia/
	PROPOSTA.md
fontes-legadas/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/
	PROPOSTA.md
fontes-legadas/brain/propostas/P-018_higiene_retroativa_R05_R06/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/
	RELATORIO_FINAL.md
fontes-legadas/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/
	V58_MOTOR_COMPLETO.md
	v58_validation_report.md
fontes-legadas/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/
	PROPOSTA_PROVA.md
fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/
	PROPOSTA.md
fontes-legadas/brain/shared/algoritmos/em_validacao_2/
	diagnostico_cascata.md
fontes-legadas/brain/shared/algoritmos/em_validacao_3/
	avalanche_analitica_explicacao.md
fontes-legadas/brain/shared/algoritmos/
	odometro_segmentado.md
fontes-legadas/brain/shared/referencias/
	A004080_numeros_harmonicos.md
	fatoracao_hibrida_crt_vs_sieve.md
	referencias.md
fontes-legadas/brain/shared/teorias/
	RESUMO.md
	algoritmo_geracao_linear_primos.md
	algoritmo_sem_divisao.md
	arvore_genealogica_11.md
	binomio_primorial.md
	compilacao_todos_achados.md
	contribuicoes_originais_v1.md
	dna_primorial_tabela4_v2.md
	dominios_primoriais_v2.md
	dualidade_inteiros_primos.md
	duas_forcas_padrao_N.md
	extrapolacoes_resultados.md
	fatoracao_sistema_booleano_gf2.md
	fita_binaria_objeto_fundamental_v1.md
	formula_conexao_primos.md
	formula_para_primos.md
	formulas_bases_primoriais.md
	implicacoes_teoria_primos.md
fontes-legadas/brain/shared/teorias/legado/fundamentos/
	base_de_tudo_harmonica_primos.md
fontes-legadas/brain/shared/teorias/
	legendre_anomaly.md
	licoes_gnfs_matrioska.md
	organizacao_teorias_v2.md
	predicao_spf_crt.md
	quadrados_primorial.md
	serie_geometrica_primorial_v3.md
	sistema_coordenadas_primorial.md
	spoke_bit_original.md
	validacao_primorial_fourier.md
	verificacoes_zeta_completas.md
fontes-legadas/labs/crivagem_kummer_altas_dimensoes/
	01_topologia_p_adica_kummer.md
	LOG_PESQUISA.md
fontes-legadas/labs/crivo_tensorial_bridge/
	VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md
	analise_asintotica_cun.md
	crivo_tensorial_bridge_log_beta.md
fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/lab/notas/
	N-001-cun-enunciavel-omega-fiorilli-martin.md
fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/propostas/
	CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md
fontes-legadas/labs/curvas_elipticas_schoof/
	COMPILADO_DESCOBERTAS.md
	MOTOR_SEA_CM_KERNEL.md
	R3_REVIEW.md
	RELATORIO_FINAL_ECDLP_PATTERNS.md
	RESULTADOS.md
	SINTESE_E_PROXIMOS_PASSOS.md
fontes-legadas/labs/curvas_elipticas_schoof/pesquisa/lab/notas/
	N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md
fontes-legadas/labs/curvas_elipticas_schoof/resultados/
	auditoria_m2_ec_2026-05-19.md
	resultados_curve_profiles_2026-05-18.md
	resultados_np_cm_transition_2026-05-15.md
	resultados_schoof_256bit_secp256k1_2026-05-22.md
	secp256k1_flint_256bit.md
fontes-legadas/labs/curvas_elipticas_schoof/
	verify_r09_wall_resultado.md
fontes-legadas/labs/generalizacao_espectral_algebrica/
	01_hipotese_espectral_aneis.md
fontes-legadas/labs/generalizacao_ruido_central/
	01_modelo_ruido_k_central.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/
	LOG_PESQUISA.md
	compilado_literatura.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/
	H5_indexacao_combinadic_cliques.md
	H5b_null_grau_preservado_beta.md
	H5c_pressao_exclusao_colapso_beta.md
	H5d_deficit_limite_pontual_beta.md
	H5e_beta_model_core_beta.md
	H5f_colapso_grafonico_beta.md
	H5g_paley_discriminante_beta.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/
	N-001-k4-duas-familias-delta4.md
	N-002-controle-de-mistura-k5-e-segundo-null.md
	N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md
	N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md
	N-005-triagem-tcg-randomizar-aritmetica.md
	N-006-desconfundir-ensemble-F-degrau-M.md
	N-007-teto-de-literatura-do-denominador-arestas-proibidas.md
	N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md
	PP-001-pre-parecer-esboco-ipr-p-002.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/
	primos_ramsey_inevitabilidade_estrutural.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/
	exp02_tcg_vs_random_20seeds_resultado.md
	exp03_euler_product_dk_resultado.md
	exp04_null_grau_preservado_resultado.md
	exp05_pressao_exclusao_resultado.md
	exp06_deficit_triangulos_resultado.md
	exp06b_configmodel_denso_resultado.md
	exp07_beta_model_core_resultado.md
	exp08_colapso_grafonico_resultado.md
	exp09_paley_discriminante_resultado.md
fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/
	B-002-hazard-informacional-proximo-primo.md
	B-003-e6-varredura-y-pipeline-original.md
	B-004-e7-primos-versus-p2.md
	B-005-ponte-fatoracao-um-sobre-log.md
fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/
	N-001-precedencia-mask8-informacao-gaps.md
	N-002-hazard-informacional-proximo-primo.md
	N-003-e6-varredura-y-pipeline-original.md
	N-004-e7-primos-versus-p2.md
fontes-legadas/labs/langlands_geometric_bridge/
	gaitsgory_conexao.md
	impacto_gaitsgory_completo.md
fontes-legadas/labs/langlands_geometric_bridge/teorias/
	langlands_rosetta_stone.md
fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/
	N-001-residuo-segunda-ordem.md
	N-002-oscilacao-e-erro-de-contagem.md
fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/
	P-001-expoente-residuo-absoluto.md
	P-002-expoente-residuo-absoluto-revisada.md
	P-003-erro-de-contagem-carrega-a-oscilacao.md
	P-004-erro-de-contagem-aninhado.md
fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/vereditos/
	veredito-P-004-2026-07-26T01-12-03-054Z.md
fontes-legadas/labs/sato_tate_vertical_cliques/
	DOSSIE_C6.md
	PLANEJAMENTO_EXTRACAO_MAXIMA.md
	SCHEDULER_PESQUISA.md
	STATUS_GLOBAL_POS_512.md
fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/
	c6_paley_modular_report.md
fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/
	avancos.md
	diario.md
	direcoes.md
	estado-historico.md
	estado.md
fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/
	B-001-normalizacao-v2-precedente-c075.md
	TEMPLATE-briefing.md
fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/
	N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md
	TEMPLATE-nota.md
fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
fontes-legadas/labs/sato_tate_vertical_cliques/red_team/
	anomalia_mod7_red_team.md
	cancelamentos_residuais_t5_linear_red_team.md
	decomposicao_nucleos_x_par_grande_red_team.md
	gamma_srg_red_team.md
	identidades_residuais_srg_red_team.md
	metrica_mod7_t5_residual.md
	metrica_nao_t5_anomalia_mod7_v1.md
	normalizacao_c5_red_team.md
	normalizacao_s512_c3_gamma_red_team.md
	orbitas_anharmonicas_uv_par_grande_red_team.md
	orbitas_s3_uv_par_grande_red_team.md
	prova_local_r5_r4_red_team.md
	prova_r5_r4_legendre_red_team.md
	prova_somas_duplas_kernel_x_red_team.md
	red_team_cadeia_sumV_Qp_J.md
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/
	AUDITORIA_ACESSO_DICKSON_1935_T_D.md
	AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md
	AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md
	AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md
	AUDITORIA_SELBERG_DIXON_LEMA_J.md
	BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md
	BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md
	BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md
	BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md
	BUSCA_FORMULA_K4_G2Q_2026-07-27.md
	BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md
	BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md
	BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md
	BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md
	CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md
	FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md
	FICHAMENTO_ESTADO_DA_ARTE.md
	FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md
	FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md
	INDEX.md
	PRECEDENCIA_C5_T5.md
	TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md
	TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md
	TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md
	TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
	TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md
	VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md
	bhowmik_barman_2022_peisert_complete_subgraphs_arxiv2205.03928.pdf
	bhowmik_barman_2023_cliques_orders_three_four_paley_type_arxiv2301.07021.pdf
	bringmann_kane_pujahari_2020_moments_trace_frobenius_arithmetic_progressions_arxiv2010.15325.pdf
	bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf
	brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf
	brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt
	buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf
	buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt
	cameron_goethals_seidel_1978_st_andrews_metadata.html
	carlitz_1956_number_solutions_particular_equation_finite_field.pdf
	carlitz_1956_number_solutions_particular_equation_finite_field.txt
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/
	carlitz_1956_page_01.png
	carlitz_1956_page_02.png
	carlitz_1956_page_03.png
	carlitz_1956_page_04.png
	carlitz_1956_page_05.png
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/
	conrad_2014_quadratic_residue_patterns_modulo_prime.pdf
	conrad_2014_quadratic_residue_patterns_modulo_prime.txt
	dawsey_mccarthy_2020_formula_3_6_crop.png
	dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png
	dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf
	dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt
	dawsey_mccarthy_2020_p7_formula_3_6.png
	dawsey_mccarthy_2020_p7_formula_3_6_700dpi.png
	dawsey_mccarthy_2021_hypergeometric_functions_modular_forms_arxiv2101.06303.pdf
	evans_publications_ucsd_2026-07-23.html
	evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf
	evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt
	fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.pdf
	fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt
	greene_1987_hypergeometric_functions_finite_fields.pdf
	greene_1987_hypergeometric_functions_finite_fields.txt
	greene_1987_p83_corollary_3_14.png
	greene_1987_p84_theorem_3_15.png
	greene_1987_p90_theorem_4_9.png
	greene_1987_p97_theorem_4_37.png
	greene_1987_theorems_3_15_3_20-09.png
	greene_1987_theorems_3_15_3_20-10.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.txt
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_01.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_02.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_03.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_04.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_05.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_06.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_07.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_08.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_09.png
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_04.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_05.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_06.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_07.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_08.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_09.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_10.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_11.png
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.txt
	kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf
	kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt
	kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf
	kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt
	kunisky_yu_2023_sos_lower_bound_paley_clique.pdf
	mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf
	mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.txt
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.txt
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_01.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_02.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_03.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_04.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_05.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_06.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_07.png
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/
	pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf
	pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.txt
	reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf
	reichard_2014_srg_7_vertex_condition_arxiv1401.6816.txt
	yip_2020_clique_number_paley_prime_power_arxiv2004.01175.pdf
fontes-legadas/labs/sato_tate_vertical_cliques/teorias/
	ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md
	analise_pares_residuais_character_sums_v1_beta.md
	auditoria_agregados_corrigidos_triviais_v1.md
	auditoria_beta_fronteira_degenerada_3f2_U_v1.md
	auditoria_beta_rota_dixon_greene_v1.md
	auditoria_cancelamento_grau7_grau8_multi_primos_v1.md
	auditoria_cancelamento_grau8_cauda_p41_v1.md
	auditoria_congruencia_contagens_padroes_e7_e8_v1.md
	auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md
	auditoria_falha_p41_sem_baseline_grau7_v1.md
	auditoria_promocao_s512_c3_k5_v1.md
	auditoria_split_irred_selberg_j_v1.md
	auditoria_vetor_dominante_sem_baseline_grau7_v1.md
	auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md
	bloco_quadratico_total_c4_gamma_v1.md
	bloco_sextico_total_c4_gamma_v1.md
	cadeia_global_512_residuais_fechados_v1.md
	cancelamentos_residuais_paley_v1_beta.md
	classe_vertical_01ef_v1_beta.md
	classes_suporte_t5_linear_v1_beta.md
	classificacao_classes_suporte_t5_linear_v1_beta.md
	classificacao_cubica_c4_gamma_v1.md
	classificacao_excecoes_agregados_e7_v1.md
	classificacao_quadratica_c4_gamma_v1.md
	classificacao_quartica_c4_gamma_v1.md
	classificacao_quintica_c4_gamma_v1.md
	classificacao_setima_c4_gamma_v1.md
	classificacao_sextica_c4_gamma_v1.md
	consolidacao_diagnostico_setimo_por_tamanhos_v1.md
	consolidacao_fechamento_512_masks_v1.md
	contra_auditoria_p61_e7_e8_v1.md
	contrato_indices_xk_c6_w3_v1.md
	decomposicao_nucleos_x_par_grande_v1_beta.md
	defeito_r5_r4_razao_cruzada_v1_beta.md
	derivacao_c3_gamma_ciclotomica_v1_beta.md
	diagnostico_nucleos_residuais_grau34_v1_beta.md
	diagnostico_quinticas_tamanho48_c4_gamma_v1.md
	diagnostico_setimas_tamanho12_c4_gamma_v1.md
	diagnostico_setimas_tamanho24_c4_gamma_v1.md
	diagnostico_setimas_tamanho48_c4_gamma_v1.md
	diagnostico_setimas_tamanho8_c4_gamma_v1.md
	diagnostico_sexticas_pequenas_c4_gamma_v1.md
	diagnostico_sexticas_tamanho12_c4_gamma_v1.md
	diagnostico_sexticas_tamanho24_c4_gamma_v1.md
	diagnostico_traco_cubico_representante_legendre_v1_beta.md
	dupla_contagem_t5_linear_tipos_v1_beta.md
	estrutura_par_residual_grande_wedges_arvores_v1_beta.md
	expansao_afim_par_grande_compacto_v1_beta.md
	expansao_caracteres_t5_linear_v1_beta.md
	explicacao_elementar_e7_e8_por_padroes_v1.md
	explicacao_soma_positiva_produto_sinais_v1.md
	fatores_finos_R_ge7_c4_gamma_v1.md
	fatores_residuo_ge3_c4_gamma_v1.md
	fatores_residuo_ge4_c4_gamma_v1.md
	fatores_residuo_ge5_c4_gamma_v1.md
	fatores_residuo_ge6_c4_gamma_v1.md
	formulas_cubicas_tamanho12_c4_gamma_v1.md
	formulas_cubicas_tamanho24_c4_gamma_v1.md
	formulas_cubicas_tamanho48_c4_gamma_v1.md
	formulas_quadraticas_ancoradas_c4_gamma_v1.md
	formulas_quadraticas_internas_c4_gamma_v1.md
	formulas_quarticas_tamanho12_c4_gamma_v1.md
	formulas_quarticas_tamanho24_c4_gamma_v1.md
	formulas_quarticas_tamanho48_c4_gamma_v1.md
	formulas_quinticas_tamanho12_c4_gamma_v1.md
	formulas_quinticas_tamanho24_c4_gamma_v1.md
	gates_c6_w3_v1.md
	granular_p97_estratos_sinais_v1.md
	identidade_linear_tipos_residuais_paley_v1_beta.md
	irregularidade_gamma_kovacikova_v1_beta.md
	kernel_quartico_legendre_v1_beta.md
	mapa_complemento_512_masks_final_v1.md
	mapa_complemento_512_masks_v10_beta.md
	mapa_complemento_512_masks_v11_beta.md
	mapa_complemento_512_masks_v12_beta.md
	mapa_complemento_512_masks_v1_beta.md
	mapa_complemento_512_masks_v2_beta.md
	mapa_complemento_512_masks_v3_beta.md
	mapa_complemento_512_masks_v4_beta.md
	mapa_complemento_512_masks_v5_beta.md
	mapa_complemento_512_masks_v6_beta.md
	mapa_complemento_512_masks_v7_beta.md
	mapa_complemento_512_masks_v8_beta.md
	mapa_complemento_512_masks_v9_beta.md
	mapa_estratos_nao_globais_s1_309_v1.md
	mapa_rrrrr_vs_k5_v1_beta.md
	normalizacao_afim_par_grande_compacto_v1_beta.md
	normalizacao_global_s512_c3_gamma_k5_v1.md
	normalizacao_global_s512_c3_gamma_k5_v2.md
	orbitas_3f2_mapa_v1_beta.md
	orbitas_anharmonicas_uv_par_grande_v1_beta.md
	orbitas_s3_uv_par_grande_v1_beta.md
	par_residual_pequeno_s4_s5_v1_beta.md
	parametrizacao_classe_razao_cruzada_r5_r4_v1_beta.md
	parametrizacao_uv_par_grande_compacto_v1_beta.md
	parametro_legendre_kernel_quartico_v1_beta.md
	parametros_kovacikova_paley_v1_beta.md
	pivot_e7_produto_global_pos_p97_v1.md
	ponte_legendre_cliques_v1_beta.md
	prefixo_cubico_c4_gamma_v1.md
	prefixo_polinomial_c4_gamma_v1.md
	prefixo_quartico_c4_gamma_v1.md
	prefixo_quintico_c4_gamma_v1.md
	preparacao_c6_w3_bloqueada.md
	primeiro_termo_constante_c4_gamma_v1.md
	produto_global_primeiro_c4_nao_zero_v1.md
	prova_composicao_j_2u_v1.md
	prova_fibras_discriminante_AB_v1.md
	prova_monomios_t5_g1_g2_v1.md
	prova_monomios_t5_g3_v1.md
	prova_orbitas_4_2_polinomiais_restantes_v1.md
	prova_orbitas_4_2_u_restantes_v1.md
	red_team_base_ciclotomica_ordem20_s512_v1_beta.md
	red_team_decomposicao_nucleos_x_par_grande_v1_beta.md
	red_team_e7_e8_padroes_primos_maiores_v1.md
	red_team_p41_orbitas_setimas_sem_baseline_v1.md
	reducao_afim_s4_s5_v1_beta.md
	reducao_nucleo_A_kernel_x_v1_beta.md
	reducao_soma_dupla_lambda_quartica_v1_beta.md
	reducao_tracos_nucleos_residuais_grau34_v1_beta.md
	refino_assinatura_11_v1_beta.md
	refino_assinatura_12_v1_beta.md
	refino_assinatura_22_v1_beta.md
	refino_assinatura_30_v1_beta.md
	refino_assinatura_32_v1_beta.md
	refino_assinatura_51_v1_beta.md
	refino_bordas_puras_20_40_v1_beta.md
	refino_extremos_10_50_v1_beta.md
	refino_l0_assinatura_41_v1_beta.md
	refino_l0_assinaturas_21_31_v1_beta.md
	refino_orbitas_risco_complemento_v1_beta.md
	refino_orbitas_triangulo_bordas_v1_beta.md
	refino_saldo_v12_11_masks_v1_beta.md
	reparametrizacao_R_ge7_pmenos5_v1.md
	soma_w_legendre_lambda_v1_beta.md
	subtotal_cubico_fechado_c4_gamma_v1.md
	subtotal_quartico_48_24_c4_gamma_v1.md
	subtotal_quintico_48_24_12_c4_gamma_v1.md
	subtotal_quintico_48_24_c4_gamma_v1.md
	subtotal_quintico_tamanho48_c4_gamma_v1.md
	subtotal_sextico_48_24_12_c4_gamma_v1.md
	subtotal_sextico_48_24_c4_gamma_v1.md
	subtotal_sextico_tamanho24_c4_gamma_v1.md
	subtotal_sextico_tamanho48_c4_gamma_v1.md
	tabela_bruta_c4_gamma_k6_v1.md
	tabela_camadas_srg_eps_brouwer_lab_v1_beta.md
	termos_lineares_c4_gamma_v1.md
	transformacao_linear_kovacikova_paley_v1_beta.md
fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/
	auditoria_classificacao_quadratica_c4_gamma.py
	auditoria_tautologia_c6_resultado.md
fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/
	H-001_genus2_a2_governs_W3.md
	H-002_genus2_a1_sum_governs_W3.md
lib/
	legado-cmd.js
	legado.js
	pesquisa.js
	registry-parser.js
	tabela.js
./
	package-lock.json
	package.json
primesieve_src/.git/
	COMMIT_EDITMSG
	HEAD
	config
	description
primesieve_src/.git/gk/
	config
primesieve_src/.git/hooks/
	applypatch-msg.sample
	commit-msg.sample
	fsmonitor-watchman.sample
	post-update.sample
	pre-applypatch.sample
	pre-commit.sample
	pre-merge-commit.sample
	pre-push.sample
	pre-rebase.sample
	pre-receive.sample
	prepare-commit-msg.sample
	push-to-checkout.sample
	sendemail-validate.sample
	update.sample
primesieve_src/.git/
	index
primesieve_src/.git/info/
	exclude
primesieve_src/.git/logs/
	HEAD
primesieve_src/.git/logs/refs/heads/
	master
primesieve_src/.git/logs/refs/remotes/origin/
	HEAD
primesieve_src/.git/objects/00/
	09c3109d7b8a2845b5032a81ad8a1ebf4dc5e7
primesieve_src/.git/objects/03/
	84b6bf98fbb0cef7a888abb3c57c9c0340c424
primesieve_src/.git/objects/05/
	33d2d1e7a939673e2b0eec3bc909b5dee5136b
primesieve_src/.git/objects/06/
	09aeef5a8e46cdae1aa54c9ce802d2ef5faeaa
	91f67b202a873c99bdb9b99e15a667cb916a5b
primesieve_src/.git/objects/07/
	f0e7104c6cb69b307d26035e6591fc46e0a1fe
primesieve_src/.git/objects/09/
	7c5bd950df6735377fb44891dd833bcc1d18a0
primesieve_src/.git/objects/0e/
	904e8cfe4265b09b6591c1d56090479817685d
primesieve_src/.git/objects/0f/
	51db8543f10cd40f1f87946f98e59eb441c897
	5c6cbeea7ec1329014a192d807e123138e35b4
	aac3b4824d0ec4a65522d27db4dff56af6701f
primesieve_src/.git/objects/11/
	5479f87c186cd3d4a80deac8f89ed03dd1f04e
	ec63865873202bf77c95bcb269716ce1ac4252
primesieve_src/.git/objects/13/
	303f1baa906ae1bdb3ae8fd51ed785401c8de6
primesieve_src/.git/objects/14/
	4f0c3cf800916a811c091e4c507ff8892fd15e
primesieve_src/.git/objects/16/
	228b147690b1a52779eb8757c090f1683c9af9
	c4ea17b2991fb156a39967ac1cec6350a930db
primesieve_src/.git/objects/19/
	2b9594ddfbf440937d81de747b89ad00cc82e4
	2d4eeb380c7dabf131bf3c5010856e67fcc7fd
	d3b0d342068152df1d64c564256b18a374cbef
primesieve_src/.git/objects/1d/
	977d9d7465772d44e624d7d0df3a8799733d7f
primesieve_src/.git/objects/21/
	b4c50fe3ea3adf709a82e076bc501221c46ecf
primesieve_src/.git/objects/22/
	42c7bd6c5649f3053ad94815bdfeb35e8c186f
primesieve_src/.git/objects/23/
	c55fbdb4bf9c5878a3da5bd68b3bf32fc1bc27
primesieve_src/.git/objects/26/
	17976cdef1c85c3bead979605111b058190eea
	e45dae8059a59af50052f37e787a08fb71ce0e
primesieve_src/.git/objects/27/
	d9d0556a910b46cf6c2373c4f287c1bb399248
primesieve_src/.git/objects/28/
	813565c90d1208b9e448bef4d4e27246ad3c87
primesieve_src/.git/objects/29/
	291450d8e67244826cc6ee953e68d2058ad49e
primesieve_src/.git/objects/2b/
	be05b6b7c0b4bb5048ee2d04b8d6037035495e
primesieve_src/.git/objects/2c/
	83fdb0ddbd7f924195ab51c506de73ed06c009
	f519b969eb99f11a16da6811a9d7bd1f70b6e2
primesieve_src/.git/objects/2e/
	e774f9a7ea9eaab20263b428be897107da3d94
primesieve_src/.git/objects/2f/
	af2213cce61a0ec3fb139f0d27852578b410f5
primesieve_src/.git/objects/30/
	e57fbe2885a98244de174658d53afb84aef067
primesieve_src/.git/objects/35/
	841f39e5715353d4fafd6cc50bb91e51688876
primesieve_src/.git/objects/37/
	f3b2344944fbcfe157a368ae3d24dcf336b3dc
primesieve_src/.git/objects/3a/
	d5016d22379c4a7db7eafd9b122b0e4fdfebed
primesieve_src/.git/objects/3b/
	b331f7564dc9482c2c184c31cb51bb044e647d
primesieve_src/.git/objects/3c/
	c3a9c68dcf28f1e8b188092437332bdc5826eb
primesieve_src/.git/objects/3d/
	ccd731726d7faa8b29d8d7dba3b981a53ca497
primesieve_src/.git/objects/41/
	186a3db4ba31bed885aaf3fce3fad6823aa83d
	bf84d1592b518ade1239cf6afdfe1140b235c3
primesieve_src/.git/objects/42/
	9a790853f14ba200bc6a703bcfd515dd2dfe63
primesieve_src/.git/objects/48/
	f13789ae1c2d4b0f70ffcda5224ada83aea794
primesieve_src/.git/objects/4f/
	1e825f91941f29416fc99d67870c9b2d84a037
	aa89186131decb1b4e35669b33ca9aeacbe227
	ba81e525292b41a7182cac5c6e30fc4a16f96e
primesieve_src/.git/objects/50/
	28e1689dcc3ae20dbcc1040d80fd6e736cd0aa
	5e9b9ea35a8707f4317922cce52543dc450c08
primesieve_src/.git/objects/51/
	29350e5ca1e709ff8693ef6de0561ebd9d9dfb
primesieve_src/.git/objects/53/
	310360d78e2cbd6c6d1c0f09921401cd3b528d
	9b080c8a08fdac795593492c5da01d5efec714
primesieve_src/.git/objects/55/
	3ceb6a085c2ab7aef2032275944db5ce7c14cb
primesieve_src/.git/objects/56/
	b9216a8930cdad2d20fc23dcdec10f66aebd4d
primesieve_src/.git/objects/57/
	74ab72874aad681c2903b1814145b25301780f
primesieve_src/.git/objects/58/
	39b394addb6804110b87d5e46aba0bc65c982a
primesieve_src/.git/objects/5d/
	e03e20c25948fdc453f09b8672437b8466253b
primesieve_src/.git/objects/5e/
	5f361c80da00e81c64586514f828364307b0f3
primesieve_src/.git/objects/60/
	494428e86453ec9e114a301ce8c4274d9cfb5d
primesieve_src/.git/objects/61/
	fa96b4402515977c50a2e9b7655293669b6f5f
primesieve_src/.git/objects/63/
	f62cb1191063c770aa4d8747e62be3460e7f7d
primesieve_src/.git/objects/66/
	51a9e594410a1ead30c10f0f7947e8ad1bc4c7
primesieve_src/.git/objects/6a/
	014cb3c5983ba22f19893f6ff9f83848f4df68
primesieve_src/.git/objects/6b/
	0ef21ca11e4e0fdd7c502e5796715ac58137cc
primesieve_src/.git/objects/6c/
	a427774b8eb262aaa95cdc37e2ba0e6fd3a065
primesieve_src/.git/objects/6f/
	6ce1bff74472c7d8ba876460e671002e57ad9a
	e9cbc434c49b47a0f26948c7b702d3294106d8
primesieve_src/.git/objects/72/
	b0e88ad3abc711ce03dc91a8195592a53db4f5
primesieve_src/.git/objects/74/
	2f5245c09f19a25b79a2b11462c5003277b667
	927ef70f3afefc119599307955f0eb38799522
primesieve_src/.git/objects/78/
	89fad09e5f76de8e5815ac6c372463e981e590
primesieve_src/.git/objects/7b/
	374e5a1dd8b1e36891a52179cbe4e5b05dc7cc
primesieve_src/.git/objects/7d/
	2e3240e4dbb7dd4b43a4d23038d7ee8aaba128
primesieve_src/.git/objects/80/
	3c62736bea92e9d2f4a8cafa1b52a1cccf4c9e
	d13a30dec03c628b68b455f3e72af68019e229
primesieve_src/.git/objects/81/
	67fefdc98c5cb4da6a3f038cf857b2e625030c
primesieve_src/.git/objects/82/
	2f47497574af47840deee1213c9895bdc6e946
primesieve_src/.git/objects/86/
	92a8ebb4fe4c34428436c3980f1e722d260897
primesieve_src/.git/objects/88/
	ce3654c3f156a8fb05ac0f9b61c3e148126c54
primesieve_src/.git/objects/89/
	8d9c013848a1d25aaaad6bb6bde6583948ee28
primesieve_src/.git/objects/8a/
	d02092d2c23abc45f472b2b33d318738f00030
primesieve_src/.git/objects/8c/
	51115fc25c983e949b10b4a986456e09e29fe6
	5d786e41e44c03f64099e9e6eedf919048bd85
	6f702bc4b349d2c4b2ccc7030984113dd8bc63
primesieve_src/.git/objects/8d/
	af8a8ea0c2016b723a2fbdc8bc67e8a4080757
primesieve_src/.git/objects/8e/
	d353a3829e2e4aab0f89737d3e8d263291411a
primesieve_src/.git/objects/8f/
	4991b2ca45fe672d710ca7c0dac2c8390a2ac3
primesieve_src/.git/objects/93/
	7945bb4f12c2c7b5fce8b0fbdcfb216be61eff
	f6de6b2a2ca4df49e724d6c1ea735822b868ab
primesieve_src/.git/objects/94/
	c0311755e8b85d7901654957b95a5dc7fecfe6
primesieve_src/.git/objects/95/
	73f7a358683ed030fe78fd0c5e29d9032337ab
primesieve_src/.git/objects/96/
	b98948d1762e06de2516193628c0cdc48fe939
primesieve_src/.git/objects/97/
	665b59f1723515ff80abb916c7777c5ec800b0
primesieve_src/.git/objects/9b/
	e5d32d7dc1382d6cf8680715e80912fd8abb13
primesieve_src/.git/objects/9e/
	6b769dbfccbb23137f1b6ec5e192df918e9770
primesieve_src/.git/objects/a1/
	c8e45876588763a63fe08926dfc13df9d0ddcb
primesieve_src/.git/objects/a2/
	bd2fba25c3b20743475e1ded3bd4bbeb74def6
primesieve_src/.git/objects/a4/
	e12ac1bf29ee6bd51434c6f0a4cfaac26b419c
primesieve_src/.git/objects/a5/
	2e3ea97c4f440f533ef692a13a9f5d4cbea032
primesieve_src/.git/objects/a8/
	3191951029b5a8d47543ae0d71c41b2aad4555
	de0ddf6a985c11a791127eaf18a114a136f8a6
primesieve_src/.git/objects/a9/
	0cb6ae32971c9ea1e1030f1034a5372c1718b7
	3a7c21a4de9c762b017fbd3f4b2e542deb369b
primesieve_src/.git/objects/aa/
	04e4c94ba935a7dc8c2768d7ae146b7509a9c1
	c3a621b83aff97541dcdae6e9d1efa714c5226
primesieve_src/.git/objects/ab/
	31e5cbb911f1ce3aaeb78bf6fac389d28cec87
primesieve_src/.git/objects/af/
	15a11b29d021bbea47d6735dee7807221b3e48
primesieve_src/.git/objects/b3/
	5f567c2b995ac6939f38bb02d9c14ef707dde9
primesieve_src/.git/objects/b4/
	0667fe93e9cd797a6628a5612d787bd6614785
	0a7ea187c2faed3b88e1e799d5e7091181500a
	380d5cbcf3c191b409b8ce03019396c3284dfb
	5b130e5d942b33e180eaf3c4dd4b870afe0621
primesieve_src/.git/objects/b5/
	58d0d64162183c5300b74aea33fca36d191db4
primesieve_src/.git/objects/b6/
	0028b5d85ba0af5c1a8edb5686b3d13e7f7bde
	5168d87473d2a264cc6c5b1ca953279ae2eb24
primesieve_src/.git/objects/b8/
	168e914682c2e96483fd45f482f91b041a9439
	517bf24d35c312de11126dc3288cc9ef0306ae
primesieve_src/.git/objects/b9/
	44526066b88e47b851c4b24a69bab641071fc8
	5f673b5338de7ee4eedc4aab7b956a94e7deb5
primesieve_src/.git/objects/ba/
	1b61c5bbb67a958b21f8547d1b1e13ba96f287
primesieve_src/.git/objects/bb/
	e454ea7135dd8eb45240a61dfe707258beca6a
primesieve_src/.git/objects/bf/
	a256eb78520ac7492ae803e71ca8dde061c9ff
primesieve_src/.git/objects/c0/
	08fcd210458c71aefd493f4baf1678ffce5ec5
primesieve_src/.git/objects/c1/
	911d0dbc0f9b64ab9f792262f3f294bece413c
primesieve_src/.git/objects/c4/
	5c20a295a86b3f126ba05ce07b8ee5c8e91dff
primesieve_src/.git/objects/c5/
	ac12b42092ebbff63bc0b1366ce17ed8515a7f
primesieve_src/.git/objects/c7/
	291a6b58333cc18b11033a34c14be1c05753ff
primesieve_src/.git/objects/c8/
	bdd928b28e22b52958134c486370f8ad72c3ff
primesieve_src/.git/objects/cb/
	2d05b7fa186f7d16638edf5f88ad9bb10f90fa
primesieve_src/.git/objects/cd/
	afb06dca07aeab6f749e7f60fb02f9498cccd6
primesieve_src/.git/objects/d1/
	7ce63fbbd144c45e4aa409f573c948df4039a9
primesieve_src/.git/objects/d2/
	74ac8c09345970bc76ccc564fbe5d64b559ca5
primesieve_src/.git/objects/d3/
	efd1c612cc62bfe5a9b5009af50c5fcc562e8b
primesieve_src/.git/objects/d4/
	55177880d9bd3c5e7243bb8a789be3be8e6d35
primesieve_src/.git/objects/d6/
	cf7226981b7ef10965f25c90cc3650d9c13a67
primesieve_src/.git/objects/d7/
	2b9eccaf5b8d5da1988b0650c4974ff8637300
primesieve_src/.git/objects/db/
	70ce64782285af59351ef149a0e626fe188c13
primesieve_src/.git/objects/e0/
	0a118b79ae8185bd7b23f8e2695cbba7b00738
	910a6afb04e6c5b35a0e90bcf02eb4ad7934ad
	e75c79e4c0e0fe32ca655350b2a7b559d72abc
primesieve_src/.git/objects/e3/
	2a03a113b646623833276660e5354ae0b8c06a
primesieve_src/.git/objects/e4/
	9bd22548a869be34db21ce7cad03ccc7d8158b
primesieve_src/.git/objects/e5/
	9c5b27453c1fc9abb1f52fa78ba44240f3848b
primesieve_src/.git/objects/eb/
	318cf51ac4201921f0afb3b77e571dd523ac97
primesieve_src/.git/objects/ec/
	91ed352dcf151ddb0ea787e12989a79fc421e5
primesieve_src/.git/objects/ef/
	f2b352ebf3cbfc23e0d67df979137cd4717aa6
primesieve_src/.git/objects/f1/
	50e32d7264c3fab3c4ae99b1b840854570013d
primesieve_src/.git/objects/f2/
	2921ad4d94a432ca769d1ed12769ff5b85d6c8
primesieve_src/.git/objects/f7/
	980f7cd6fe0c36fb04edbd56f190f9afebd441
primesieve_src/.git/objects/f9/
	59638f59da866c7d540d7cf8a0b898c0547261
primesieve_src/.git/objects/fa/
	b4ffff63b527c2a600aeac925f0d2b8f58c39c
primesieve_src/.git/objects/fb/
	d0a627a7c1216e09a3dc506af117fa83806366
primesieve_src/.git/objects/fc/
	1039daa2240dd64a11b92a7d23d59c740628fc
	ebb299d8827dddc7ee603a12032783966cc953
primesieve_src/.git/objects/ff/
	a9eae70487662f6148bc2fa445e7f7fae3ddff
	d1a317b25ea538e422ca473e596662f8638527
primesieve_src/.git/objects/pack/
	pack-f80baded9cb1e681a6bb9551289cf76122b55fb9.idx
	pack-f80baded9cb1e681a6bb9551289cf76122b55fb9.pack
	pack-f80baded9cb1e681a6bb9551289cf76122b55fb9.rev
primesieve_src/.git/
	packed-refs
primesieve_src/.git/refs/heads/
	master
primesieve_src/.git/refs/remotes/origin/
	HEAD
primesieve_src/.git/
	shallow
primesieve_src/
	CMakeCache.txt
primesieve_src/CMakeFiles/4.2.1/
	CMakeCXXCompiler.cmake
	CMakeDetermineCompilerABI_CXX.bin
	CMakeRCCompiler.cmake
	CMakeSystem.cmake
primesieve_src/CMakeFiles/4.2.1/CompilerIdCXX/
	CMakeCXXCompilerId.cpp
	a.exe
primesieve_src/CMakeFiles/
	CMakeConfigureLog.yaml
	CMakeDirectoryInformation.cmake
primesieve_src/CMakeFiles/Export/23cdb2c5b647610a5edc077b0b877328/
	primesieveShared-release.cmake
	primesieveShared.cmake
	primesieveStatic-release.cmake
	primesieveStatic.cmake
primesieve_src/CMakeFiles/
	InstallScripts.json
	Makefile.cmake
	Makefile2
	TargetDirectories.txt
	cmake.check_cache
primesieve_src/CMakeFiles/libprimesieve-static.dir/
	DependInfo.cmake
	build.make
	cmake_clean.cmake
	cmake_clean_target.cmake
	compiler_depend.make
	compiler_depend.ts
	depend.make
	flags.make
	includes_CXX.rsp
	link.txt
	progress.make
primesieve_src/CMakeFiles/libprimesieve-static.dir/src/
	CountPrintPrimes.cpp.obj
	CountPrintPrimes.cpp.obj.d
	CpuInfo.cpp.obj
	CpuInfo.cpp.obj.d
	Erat.cpp.obj
	Erat.cpp.obj.d
	EratBig.cpp.obj
	EratBig.cpp.obj.d
	EratMedium.cpp.obj
	EratMedium.cpp.obj.d
	EratSmall.cpp.obj
	EratSmall.cpp.obj.d
	IteratorHelper.cpp.obj
	IteratorHelper.cpp.obj.d
	LookupTables.cpp.obj
	LookupTables.cpp.obj.d
	MemoryPool.cpp.obj
	MemoryPool.cpp.obj.d
	ParallelSieve.cpp.obj
	ParallelSieve.cpp.obj.d
	PreSieve.cpp.obj
	PreSieve.cpp.obj.d
	PrimeGenerator.cpp.obj
	PrimeGenerator.cpp.obj.d
	PrimeSieveClass.cpp.obj
	PrimeSieveClass.cpp.obj.d
	RiemannR.cpp.obj
	RiemannR.cpp.obj.d
	SievingPrimes.cpp.obj
	SievingPrimes.cpp.obj.d
	api-c.cpp.obj
	api-c.cpp.obj.d
	api.cpp.obj
	api.cpp.obj.d
primesieve_src/CMakeFiles/libprimesieve-static.dir/src/arch/x86/
	cpuid.cpp.obj
	cpuid.cpp.obj.d
primesieve_src/CMakeFiles/libprimesieve-static.dir/src/
	iterator-c.cpp.obj
	iterator-c.cpp.obj.d
	iterator.cpp.obj
	iterator.cpp.obj.d
	nthPrime.cpp.obj
	nthPrime.cpp.obj.d
	popcount.cpp.obj
	popcount.cpp.obj.d
primesieve_src/CMakeFiles/libprimesieve.dir/
	DependInfo.cmake
	build.make
	cmake_clean.cmake
	compiler_depend.make
	compiler_depend.ts
	depend.make
	flags.make
	includes_CXX.rsp
	link.txt
	linkLibs.rsp
	objects.a
	objects1.rsp
	progress.make
primesieve_src/CMakeFiles/libprimesieve.dir/src/
	CountPrintPrimes.cpp.obj
	CountPrintPrimes.cpp.obj.d
	CpuInfo.cpp.obj
	CpuInfo.cpp.obj.d
	Erat.cpp.obj
	Erat.cpp.obj.d
	EratBig.cpp.obj
	EratBig.cpp.obj.d
	EratMedium.cpp.obj
	EratMedium.cpp.obj.d
	EratSmall.cpp.obj
	EratSmall.cpp.obj.d
	IteratorHelper.cpp.obj
	IteratorHelper.cpp.obj.d
	LookupTables.cpp.obj
	LookupTables.cpp.obj.d
	MemoryPool.cpp.obj
	MemoryPool.cpp.obj.d
	ParallelSieve.cpp.obj
	ParallelSieve.cpp.obj.d
	PreSieve.cpp.obj
	PreSieve.cpp.obj.d
	PrimeGenerator.cpp.obj
	PrimeGenerator.cpp.obj.d
	PrimeSieveClass.cpp.obj
	PrimeSieveClass.cpp.obj.d
	RiemannR.cpp.obj
	RiemannR.cpp.obj.d
	SievingPrimes.cpp.obj
	SievingPrimes.cpp.obj.d
	api-c.cpp.obj
	api-c.cpp.obj.d
	api.cpp.obj
	api.cpp.obj.d
primesieve_src/CMakeFiles/libprimesieve.dir/src/arch/x86/
	cpuid.cpp.obj
	cpuid.cpp.obj.d
primesieve_src/CMakeFiles/libprimesieve.dir/src/
	iterator-c.cpp.obj
	iterator-c.cpp.obj.d
	iterator.cpp.obj
	iterator.cpp.obj.d
	nthPrime.cpp.obj
	nthPrime.cpp.obj.d
	popcount.cpp.obj
	popcount.cpp.obj.d
primesieve_src/CMakeFiles/primesieve.dir/
	DependInfo.cmake
	build.make
	cmake_clean.cmake
	compiler_depend.make
	compiler_depend.ts
	depend.make
	flags.make
	includes_CXX.rsp
	link.txt
	linkLibs.rsp
	objects.a
	objects1.rsp
	progress.make
primesieve_src/CMakeFiles/primesieve.dir/src/app/
	CmdOptions.cpp.obj
	CmdOptions.cpp.obj.d
	help.cpp.obj
	help.cpp.obj.d
	main.cpp.obj
	main.cpp.obj.d
	stressTest.cpp.obj
	stressTest.cpp.obj.d
	test.cpp.obj
	test.cpp.obj.d
primesieve_src/CMakeFiles/
	progress.marks
primesieve_src/
	CMakeLists.txt
	COPYING
	ChangeLog
	Makefile
	README.md
primesieve_src/cmake/
	libatomic.cmake
	multiarch_avx512_bw.cmake
	multiarch_avx512_vbmi2.cmake
	multiarch_sve_arm.cmake
	multiarch_x86_popcnt.cmake
	primesieveConfig.cmake.in
primesieve_src/
	cmake_install.cmake
primesieve_src/doc/
	ALGORITHMS.md
	BUILD.md
	CMakeLists.txt
	CPP_API.md
	C_API.md
	Doxyfile.in
	README.md
	RELEASE.md
	mainpage.dox
	primesieve.1
	primesieve.txt
primesieve_src/examples/
	CMakeLists.txt
	README.md
primesieve_src/examples/c/
	CMakeLists.txt
	count_primes.c
	nth_prime.c
	prev_prime.c
	primes_array.c
	primesieve_iterator.c
primesieve_src/examples/cpp/
	CMakeLists.txt
	count_primes.cpp
	nth_prime.cpp
	prev_prime.cpp
	primes_vector.cpp
	primesieve_iterator.cpp
primesieve_src/include/
	primesieve.h
	primesieve.hpp
primesieve_src/include/primesieve/
	StorePrimes.hpp
	Vector.hpp
	bits.hpp
	calculator.hpp
	config.hpp
	cpu_supports_arm_sve.hpp
	cpu_supports_avx512_bw.hpp
	cpu_supports_avx512_vbmi2.hpp
	cpu_supports_popcnt.hpp
	ctz.hpp
	forward.hpp
	iterator.h
	iterator.hpp
	littleendian_cast.hpp
	macros.hpp
	malloc_vector.hpp
	pmath.hpp
	popcnt.hpp
	primesieve_error.hpp
primesieve_src/
	libprimesieve.a
	libprimesieve.dll
	libprimesieve.dll.a
	primesieve.exe
	primesieve.pc
	primesieve.pc.in
	primesieveConfig.cmake
	primesieveConfigVersion.cmake
primesieve_src/scripts/
	benchmark-vs-prev-release.sh
	build_clang_arm64.ps1
	build_clang_x64.ps1
	build_mingw64_arm64.sh
	build_mingw64_x64.sh
	fastest_sieve_size.sh
	update_version.sh
primesieve_src/src/
	Bucket.hpp
	CountPrintPrimes.cpp
	CountPrintPrimes.hpp
	CpuInfo.cpp
	CpuInfo.hpp
	Erat.cpp
	Erat.hpp
	EratBig.cpp
	EratBig.hpp
	EratMedium.cpp
	EratMedium.hpp
	EratSmall.cpp
	EratSmall.hpp
	IteratorHelper.cpp
	IteratorHelper.hpp
	LookupTables.cpp
	MemoryPool.cpp
	MemoryPool.hpp
	ParallelSieve.cpp
	ParallelSieve.hpp
	PreSieve.cpp
	PreSieve.hpp
	PreSieveTables.hpp
	PreSieve_arm_neon.hpp
	PreSieve_arm_sve.hpp
	PreSieve_default.hpp
	PreSieve_x86_avx512.hpp
	PreSieve_x86_sse2.hpp
	PrimeGenerator.cpp
	PrimeGenerator.hpp
	PrimeGenerator_default.hpp
	PrimeGenerator_x86_avx512.hpp
	PrimeSieveClass.cpp
	PrimeSieveClass.hpp
	README.md
	RiemannR.cpp
	RiemannR.hpp
	SievingPrimes.cpp
	SievingPrimes.hpp
	Wheel.hpp
	api-c.cpp
	api.cpp
primesieve_src/src/app/
	CmdOptions.cpp
	CmdOptions.hpp
	help.cpp
	main.cpp
	stressTest.cpp
	test.cpp
primesieve_src/src/arch/arm/
	sve.cpp
primesieve_src/src/arch/x86/
	cpuid.cpp
primesieve_src/src/
	iterator-c.cpp
	iterator.cpp
	nthPrime.cpp
	popcount.cpp
primesieve_src/test/
	CMakeLists.txt
	README.md
	Riemann_R.cpp
	calculator.cpp
	clear_primesieve_iterator1.cpp
	clear_primesieve_iterator2.c
	count_primes1.cpp
	count_primes2.cpp
	count_primes3.cpp
	count_quadruplets.cpp
	count_quintuplets.cpp
	count_sextuplets.cpp
	count_triplets.cpp
	count_twins.cpp
	cpu_info.cpp
	cpuid.cpp
	floorPow2.cpp
	generate_n_primes1.cpp
	generate_n_primes2.c
	generate_primes1.cpp
	generate_primes2.c
	ilog2.cpp
	isqrt.cpp
	isqrt_constexpr.cpp
	move_primesieve_iterator.cpp
	next_prime1.cpp
	next_prime2.c
	nth_prime1.cpp
	nth_prime2.cpp
	nth_prime3.cpp
	number_of_bits.cpp
	prev_prime1.cpp
	prev_prime2.c
	skipto_next_prime.c
	skipto_prev_prime.c
	vector.cpp
public/alpha/
	alpha.css
	alpha.html
	alpha.js
	app.js
	index.html
	styles.css
public/
	app.js
public/dashboard/
	app.js
	hilbert_primes.html
	index.html
	style.css
public/
	espelho_primos.html
	index.html
	ondas_primos.html
	styles.css
	test_toggle.js
	visualizacao_erro_analitico.html
	webgpu_benchmark.html
research/
	MANIFESTO.log.md
	MANIFESTO.md
research/contexto/manifests/
	manifesto-montagem.template.log.md
	manifesto-montagem.template.md
research/contexto/snapshots/
	politica.log.md
	politica.md
research/entregas/
	PROP-LINGUAGEM-ASERCAO.log.md
	PROP-LINGUAGEM-ASERCAO.md
	REVISAO-T008-T015.log.md
	REVISAO-T008-T015.md
	T-008-c-043.log.md
	T-008-c-043.md
	T-009-c-020.log.md
	T-009-c-020.md
	T-010-escala.log.md
	T-010-escala.md
	T-011-c-097.log.md
	T-011-c-097.md
	T-012-w3.log.md
	T-012-w3.md
	T-013-detector.log.md
	T-013-detector.md
	T-014-retratacoes.log.md
	T-014-retratacoes.md
	T-015-f-08.log.md
	T-015-f-08.md
	T-024-revisao-critica.log.md
	T-024-revisao-critica.md
	T-033-revisao-critica.log.md
	T-033-revisao-critica.md
research/evidencias/_templates/
	evidencia.log.md
	evidencia.md
	prova.log.md
	prova.md
	reproducao.log.md
	reproducao.md
research/evidencias/brain/C-001/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-002/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-003/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-004/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-010/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-011/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-014/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-015/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-016/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-017/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-018/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-019/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-021/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-030/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-031/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-032/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-033/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-034/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-040/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-041/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-042/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-045/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-046/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-050/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-051/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-060/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-061/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-062/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-063/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-064/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-065/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-066/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-067/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-068/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-069/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-070/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-071/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-072/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-073/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-074/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-075/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-076/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-077/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-078/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-079/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-080/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-081/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-082/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-084/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-085/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-086/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-087/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-088/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-089/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-090/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-091/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-095/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-096/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-097/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-098/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-099/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-100/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-101/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-105/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-106/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-107/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-108/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-109/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-110/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-111/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/R-01/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-02/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-03/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-04/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-05/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-06/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-07/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-08/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-09/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-10/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-11/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-12/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-13/
	retratacao.log.md
	retratacao.md
research/evidencias/dados/
	TO-7-orbitas-residuais.log.md
	TO-7-orbitas-residuais.md
research/evidencias/
	detector-tautologia-v2.js
research/evidencias/externas/
	AUD-REGISTRY-79-artefatos.log.md
	AUD-REGISTRY-79-artefatos.md
	AUD-ZETA23-impacto-nos-claims.log.md
	AUD-ZETA23-impacto-nos-claims.md
	MED-C081-omega-exato-ate-1493.log.md
	MED-C081-omega-exato-ate-1493.md
	MED-C093-omega-central-2ln2.log.md
	MED-C093-omega-central-2ln2.md
	MED-C108-razao-ate-1e6.log.md
	MED-C108-razao-ate-1e6.md
	PREC-C093-item7-xylouris-2007.log.md
	PREC-C093-item7-xylouris-2007.md
	ZETA23-anthropic-dois-tercos-linha-critica.log.md
	ZETA23-anthropic-dois-tercos-linha-critica.md
research/evidencias/
	gate-tautologia-rotas-16-20.py
	n-menor-nao-residuo.js
	omega-central-binomial.c
	omega-paley-exato.c
	op172-poder-faixa-barata-vs-cara.py
research/ferramentas/
	artefatos-aposentados.js
	auditar-escala.js
	benchmark-busca-contexto.js
	benchmark-contexto-ponta-a-ponta.js
	benchmark-rag-complexo.js
	benchmark-rag-piloto.js
	comparar-ledger-retracoes.js
	despertar.js
	evidencia.js
	execucoes.js
	extrair-declaracao-js.js
research/ferramentas/harness/
	PROVENIENCIA.log.md
	PROVENIENCIA.md
	motor.py
research/ferramentas/harness/versoes/v001-9d1da09bef44/
	VERSAO.json
research/ferramentas/harness/versoes/v001-9d1da09bef44/schemas/
	problem.schema.json
research/ferramentas/harness/versoes/v001-9d1da09bef44/src/
	__init__.py
research/ferramentas/harness/versoes/v001-9d1da09bef44/src/__pycache__/
	__init__.cpython-314.pyc
	discovery_harness.cpython-314.pyc
	solution_graph.cpython-314.pyc
research/ferramentas/harness/versoes/v001-9d1da09bef44/src/
	discovery_harness.py
	independent_audit.py
	solution_graph.py
research/ferramentas/harness/versoes/v001-9d1da09bef44/tools/
	atom_flow.py
research/ferramentas/
	historico.js
	labs.js
	lease.js
	metadata.js
	migrar.js
	montar-contexto.js
	oportunidades.js
research/ferramentas/painel/
	atividade.js
	indice.js
	markdown.js
research/ferramentas/painel/publico/
	app.js
	formato.js
	index.html
	painel.css
	visao-atividade.js
	visao-documento.js
	visao-listas.js
	visao-quadro.js
research/ferramentas/painel/
	quadro.js
	servidor.js
research/ferramentas/
	papeis.js
	planejar.js
	portao-precedencia.js
	preparar-linhagem.js
	projetar-espinha.js
	projetar.js
	propor.js
	propriedade.js
	rag-orquestrador-local.js
	rag-piloto.js
	recertificar.js
	retrospectiva.js
	revisao-critica.js
	tarefas.js
	validar.js
	zeladoria.js
research/governanca/
	DEC-004-autonomia-total.log.md
	DEC-004-autonomia-total.md
	DEC-005-quorum-e-um-refutador-mais-um-auditor.log.md
	DEC-005-quorum-e-um-refutador-mais-um-auditor.md
	DESPERTAR.log.md
	DESPERTAR.md
	FLUXO.log.md
	FLUXO.md
	FONTES-E-ESCRITA.log.md
	FONTES-E-ESCRITA.md
	PAPEIS.log.md
	PAPEIS.md
	PROTOCOLO-DE-CONVIVENCIA.log.md
	PROTOCOLO-DE-CONVIVENCIA.md
research/governanca/decisoes/
	DEC-001-convivencia-controlada.log.md
	DEC-001-convivencia-controlada.md
research/governanca/papeis/
	agente-cientifico.log.md
	agente-cientifico.md
research/governanca/papeis/aposentados/
	montador-contexto.log.md
	montador-contexto.md
research/governanca/papeis/
	curador.log.md
	curador.md
	diretor.log.md
	diretor.md
	planejador.log.md
	planejador.md
	revisor-critico.log.md
	revisor-critico.md
	revisor-integrador.log.md
	revisor-integrador.md
	zelador.log.md
	zelador.md
research/governanca/protocolos/
	ciclo-tarefa.log.md
	ciclo-tarefa.md
	escalada-ao-dono.log.md
	escalada-ao-dono.md
	historico-de-arquivo.log.md
	historico-de-arquivo.md
	isolamento-aplicacao.log.md
	isolamento-aplicacao.md
	melhoria-continua.log.md
	melhoria-continua.md
	migracao-entidade.log.md
	migracao-entidade.md
	oportunidades.log.md
	oportunidades.md
	pulso-da-pesquisa.log.md
	pulso-da-pesquisa.md
	revisao-critica.log.md
	revisao-critica.md
research/labs/caminho-b/
	lab.log.md
	lab.md
research/labs/crivagem-kummer-altas-dimensoes/
	lab.log.md
	lab.md
research/labs/crivo-tensorial-bridge/
	lab.log.md
	lab.md
research/labs/curvas-elipticas-schoof/
	lab.log.md
	lab.md
research/labs/ecdlp-orbit-investigation/
	lab.log.md
	lab.md
research/labs/generalizacao-espectral-algebrica/
	lab.log.md
	lab.md
research/labs/generalizacao-ruido-central/
	lab.log.md
	lab.md
research/labs/inevitabilidade-estrutural-primos-ramsey/
	lab.log.md
	lab.md
research/labs/informacao-crivo-gaps/
	lab.log.md
	lab.md
research/labs/langlands-geometric-bridge/
	lab.log.md
	lab.md
research/labs/mertens-oscilacao-segunda-ordem/
	lab.log.md
	lab.md
research/labs/p007-lei-parabolica-r3/
	lab.log.md
	lab.md
research/labs/ramsey-isomorfismo-5v/
	lab.log.md
	lab.md
research/labs/ramsey-paley-clique/
	lab.log.md
	lab.md
research/labs/relacao-primo-quadrado-avancado/
	lab.log.md
	lab.md
research/labs/sato-tate-vertical-cliques/
	lab.log.md
	lab.md
research/labs/survey-3-faces-crt/
	lab.log.md
	lab.md
research/labs/unificacao-fine-structure-alpha/
	lab.log.md
	lab.md
research/migracao/
	ACHADOS-FASE-3.log.md
	ACHADOS-FASE-3.md
	AUDITORIA-FASE-2.log.md
	AUDITORIA-FASE-2.md
	CRITERIOS-DE-ACEITACAO.log.md
	CRITERIOS-DE-ACEITACAO.md
	DEC-002-regra-dos-talvez.log.md
	DEC-002-regra-dos-talvez.md
	EQUIVALENCIAS-DE-CAMINHO.log.md
	EQUIVALENCIAS-DE-CAMINHO.md
	LABS-ARQUIVADOS.log.md
	LABS-ARQUIVADOS.md
	MAPEAMENTO-LEGADO.log.md
	MAPEAMENTO-LEGADO.md
	PLANO-BRAIN.log.md
	PLANO-BRAIN.md
research/migracao/auditorias/
	claims-lote1-2026-08-10.log.md
	claims-lote1-2026-08-10.md
	claims-lotes2e3-2026-08-11.log.md
	claims-lotes2e3-2026-08-11.md
	ctb-preparada-2026-08-05.log.md
	ctb-preparada-2026-08-05.md
	ctb-validada-2026-08-05.log.md
	ctb-validada-2026-08-05.md
	gea-preparada-2026-08-15.log.md
	gea-preparada-2026-08-15.md
	grc-preparada-2026-08-15.log.md
	grc-preparada-2026-08-15.md
	inicial-2026-08-04.log.md
	inicial-2026-08-04.md
	ipr-validada-2026-08-05.log.md
	ipr-validada-2026-08-05.md
	kum-preparada-2026-08-14.log.md
	kum-preparada-2026-08-14.md
	mer-validada-2026-08-05.log.md
	mer-validada-2026-08-05.md
	stv-s1-preparada-2026-08-15.log.md
	stv-s1-preparada-2026-08-15.md
	stv-s3-preparada-2026-08-15.log.md
	stv-s3-preparada-2026-08-15.md
	stv-s5-preparada-2026-08-15.log.md
	stv-s5-preparada-2026-08-15.md
research/migracao/
	equivalencias.log.md
	equivalencias.md
research/migracao/inventario-bruto/
	_mecanico.jsonl
	brain-concluidas-2.jsonl
	brain-concluidas.jsonl
	brain-objetivos-2.jsonl
	brain-pesquisas.jsonl
	brain-raiz.jsonl
	brain-shared.jsonl
	fatia-pequena-manual.jsonl
	fatia2-manual.jsonl
	labs-a.jsonl
	labs-curvas-schoof.jsonl
	labs-inevitabilidade-2.jsonl
	labs-inevitabilidade.jsonl
	labs-mertens-crivo.jsonl
	parte-outros-labs.jsonl
	sato-s1-provas.jsonl
	sato-s2-auditoria.jsonl
	sato-s3.jsonl
	sato-s4.jsonl
	sato-s5.jsonl
research/migracao/
	pendencias.log.md
	pendencias.md
	propriedade.log.md
	propriedade.md
research/schemas/
	cabecalho.schema.log.md
	cabecalho.schema.md
	documento.schema.log.md
	documento.schema.md
	estudo.schema.log.md
	estudo.schema.md
	evento.schema.log.md
	evento.schema.md
	evidencia.schema.log.md
	evidencia.schema.md
	execucao.schema.log.md
	execucao.schema.md
	historico.schema.log.md
	historico.schema.md
	oportunidade.schema.log.md
	oportunidade.schema.md
	tarefa.schema.log.md
	tarefa.schema.md
research/taxonomia/
	aliases-legado.log.md
	aliases-legado.md
	documentos.log.md
	documentos.md
	enunciados.log.md
	enunciados.md
	estados.log.md
	estados.md
	relacoes.log.md
	relacoes.md
research/testes/
	nucleo.test.js
	operacao.test.js
	painel.test.js
	rag-piloto.test.js
	zeladoria.test.js
research/zeladoria/
	.ledger.jsonl
	Z-001-as-regras-deny-e-ask-de-claude-settings-json-protegem-arquiv.log.md
	Z-001-as-regras-deny-e-ask-de-claude-settings-json-protegem-arquiv.md
	Z-002-papeis-md-ganhou-a-secao-10-papel-zelador-35-linhas-sem-entr.log.md
	Z-002-papeis-md-ganhou-a-secao-10-papel-zelador-35-linhas-sem-entr.md
	Z-003-encerrar-oportunidade-nao-olha-os-pareceres-bloqueantes-que-.log.md
	Z-003-encerrar-oportunidade-nao-olha-os-pareceres-bloqueantes-que-.md
	Z-004-criterio-de-morte-que-nomeia-faixa-e-decidido-pela-aritmetic.log.md
	Z-004-criterio-de-morte-que-nomeia-faixa-e-decidido-pela-aritmetic.md
	Z-005-retrospectiva-js-main-emite-a-projecao-sem-checar-o-gatilho-.log.md
	Z-005-retrospectiva-js-main-emite-a-projecao-sem-checar-o-gatilho-.md
	Z-006-o-portao-de-bloqueio-le-so-a-ultima-causa-com-reverse-find-e.log.md
	Z-006-o-portao-de-bloqueio-le-so-a-ultima-causa-com-reverse-find-e.md
	Z-007-motivo-de-transicao-com-quebra-de-linha-corrompe-a-cadeia-de.log.md
	Z-007-motivo-de-transicao-com-quebra-de-linha-corrompe-a-cadeia-de.md
	Z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com.log.md
	Z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com.md
	Z-009-duas-propostas-sem-classe-derrubam-despertar-js-inteiro-com-.log.md
	Z-009-duas-propostas-sem-classe-derrubam-despertar-js-inteiro-com-.md
	Z-010-duas-propostas-sem-classe-em-t-053-derrubaram-despertar-js-i.log.md
	Z-010-duas-propostas-sem-classe-em-t-053-derrubaram-despertar-js-i.md
	Z-011-escalada-por-esgotamento-manda-cunhar-subator-para-tarefa-em.log.md
	Z-011-escalada-por-esgotamento-manda-cunhar-subator-para-tarefa-em.md
	Z-012-a-faixa-de-zeladoria-em-despertar-js-nao-tem-lease-nem-lock-.log.md
	Z-012-a-faixa-de-zeladoria-em-despertar-js-nao-tem-lease-nem-lock-.md
	Z-013-as-65-origens-legadas-da-unica-integracao-de-linhagem-ainda-.log.md
	Z-013-as-65-origens-legadas-da-unica-integracao-de-linhagem-ainda-.md
	Z-014-o-papel-que-o-pai-entrega-ao-subator-nunca-e-comparado-com-o.log.md
	Z-014-o-papel-que-o-pai-entrega-ao-subator-nunca-e-comparado-com-o.md
	Z-015-diretor-md-secao-6-proibe-rodar-oportunidades-js-diretamente.log.md
	Z-015-diretor-md-secao-6-proibe-rodar-oportunidades-js-diretamente.md
	Z-016-montar-contexto-js-plan-nao-reporta-quanto-do-teto-de-1-000-.log.md
	Z-016-montar-contexto-js-plan-nao-reporta-quanto-do-teto-de-1-000-.md
	Z-017-servirescalada-monta-a-ordem-sem-oportunidadesdaordemcomteto.log.md
	Z-017-servirescalada-monta-a-ordem-sem-oportunidadesdaordemcomteto.md
	Z-018-propor-js-linha-195-trunca-o-titulo-em-120-caracteres-sem-re.log.md
	Z-018-propor-js-linha-195-trunca-o-titulo-em-120-caracteres-sem-re.md
	Z-019-despertar-js-prescreve-gerar-subator-para-tarefa-em-contexto.log.md
	Z-019-despertar-js-prescreve-gerar-subator-para-tarefa-em-contexto.md
	Z-020-despertar-js-nao-tem-como-servir-uma-tarefa-nomeada-entao-o-.log.md
	Z-020-despertar-js-nao-tem-como-servir-uma-tarefa-nomeada-entao-o-.md
	Z-021-atoresquebateram-de-despertar-js-conta-tentativa-por-nome-de.log.md
	Z-021-atoresquebateram-de-despertar-js-conta-tentativa-por-nome-de.md
	Z-022-o-muro-de-despertar-js-conta-atores-servidos-e-nunca-confere.log.md
	Z-022-o-muro-de-despertar-js-conta-atores-servidos-e-nunca-confere.md
	Z-023-migrar-js-promote-existe-desde-2026-08-31-e-nada-no-desperta.log.md
	Z-023-migrar-js-promote-existe-desde-2026-08-31-e-nada-no-desperta.md
	Z-024-propor-js-confirmar-sem-aceitar-cria-todas-as-tarefas-propos.log.md
	Z-024-propor-js-confirmar-sem-aceitar-cria-todas-as-tarefas-propos.md
	Z-025-propor-js-confirmar-nao-le-a-classe-onde-o-proprio-template-.log.md
	Z-025-propor-js-confirmar-nao-le-a-classe-onde-o-proprio-template-.md
	Z-026-vigenciadoparecer-de-despertar-js-compara-data-sem-hora-do-p.log.md
	Z-026-vigenciadoparecer-de-despertar-js-compara-data-sem-hora-do-p.md
	Z-027-createatomic-de-lease-js-86-88-publica-a-lease-em-duas-etapa.log.md
	Z-027-createatomic-de-lease-js-86-88-publica-a-lease-em-duas-etapa.md
	Z-028-t-126-precisa-de-reescopo-nao-de-devolucao-rc-t-126-tem-dois.log.md
	Z-028-t-126-precisa-de-reescopo-nao-de-devolucao-rc-t-126-tem-dois.md
	Z-029-artefato-de-entrega-em-em-revisao-e-mutavel-por-outra-rodada.log.md
	Z-029-artefato-de-entrega-em-em-revisao-e-mutavel-por-outra-rodada.md
./
	server.js
test/
	brain-file-backend.test.js
	registry-parser.test.js
	run.js

## research/tarefas/T-141/fontes/arvore-329f324e-pai.txt

---
id: research.tarefas.t-141.arvore-329f324e-pai
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# T-141 — inventario da arvore em `329f324e^` (o que e RECUPERAVEL do git)

## Por que este arquivo existe

A etapa 1 do `agente-cientifico` nao pode rodar `git`: o bundle e o mundo. A tarefa pede a
contagem (iii) "quantos sao recuperaveis de `329f324e^`". Sem este inventario congelado a
tarefa seria inexecutavel de dentro do bundle. A montagem congela o INVENTARIO, nao a
resposta.

## Commits, por extenso

| papel | sha |
|---|---|
| commit que excluiu `legacy/` | `329f324e6dfcb5764717776b7333c632aafa5da6` |
| pai dele, `329f324e^`, a arvore inventariada aqui | `4dcad5c430476578a5aa6779f8776a7ff8592e62` |

O SHA do pai foi resolvido por `git rev-parse` ANTES da leitura e usado por extenso, nunca
pela forma `329f324e^`. Isto e `agente-cientifico.md` §6.5: no Windows o `cmd.exe` come o
acento circunflexo como escape e `SHA^:arquivo` vira `SHA:arquivo` com `exit=0`, fabricando
um "antes" identico ao "depois". Nenhum comando desta montagem passou `^` a um shell.

## Comando exato

    git ls-tree -r --name-only 4dcad5c430476578a5aa6779f8776a7ff8592e62 | sort

## Contagens

| grandeza | valor |
|---|--:|
| arquivos na arvore de `329f324e^` | 13512 |
| ...sob os prefixos do ledger operacional (excluidos) | 8628 |
| **caminhos listados neste arquivo** | **4884** |
| ...destes, sob `legacy/` | 3693 |
| arquivos que o commit `329f324e` removeu (`git show --name-only`) | 3697 |

## Exclusoes, e o que cada uma custa

`research/tarefas/`, `research/oportunidades/`, `research/revisoes/`, `research/projecoes/`,
`research/linhagens/` — 8628 arquivos do ledger operacional deste fluxo. Exclusao FORCADA pelo
teto de contexto: as duas arvores completas somam 1.067.911 bytes no formato agrupado, acima do
teto de 1.000.000 de `montar-contexto.js`. Medido antes de escolher o filtro; `Exclusoes` do
`prova-contexto.md` repete o registro.

CONTROLE: dos 58 caminhos distintos extraidos da coluna `Evidencia`, **0** cai sob esses cinco
prefixos — mesmo controle documentado em `arvore-hoje.txt`, e pelo mesmo comando.

LIMITE CONHECIDO, que o executor nao deve deixar implicito: "recuperavel" aqui significa
PRESENTE NESTA ARVORE. Um artefato citado que nunca esteve versionado, ou que saiu por um
commit ANTERIOR a `329f324e`, nao aparece aqui e tambem nao e recuperavel por este commit —
mas a razao e outra, e este inventario sozinho nao as distingue. Distinguir exigiria varrer o
historico inteiro, que esta fora do bundle e fora desta tarefa.

## Formato

Agrupado por diretorio, sem perda: uma linha `caminho/do/diretorio/` seguida das linhas de
arquivo indentadas com TAB. O caminho completo e a concatenacao do diretorio corrente com o
basename. Formato plano ocuparia 398.049 bytes; agrupado, cerca de 183.000.

## Inventario

"legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/codigo/
	autocorrela\303\247\303\243o_longo_alcance.cpp"
"legacy/brain/codigo/pesquisas/teoria_rh/codigo/
	autocorrela\303\247\303\243o_longo_alcance.cpp"
.claude/agents/
	executor.md
	explorador.md
.claude/
	settings.json
./
	.gitattributes
	.gitignore
.playwright-mcp/
	page-2026-08-02T17-19-27-749Z.yml
	page-2026-08-02T17-23-33-332Z.yml
	page-2026-08-02T17-23-52-853Z.yml
	page-2026-08-02T17-24-23-649Z.yml
	page-2026-08-02T17-25-00-417Z.yml
.vscode/
	c_cpp_properties.json
./
	AGENTS.md
artigos/01_primality_verification/en/
	main.tex
artigos/01_primality_verification/pt/
	main.tex
artigos/02_spokebit_cascade/en/
	main.tex
artigos/02_spokebit_cascade/pt/
	main.tex
artigos/03_primorial_cryptanalysis/en/
	main.tex
artigos/03_primorial_cryptanalysis/pt/
	main.tex
artigos/04_primon_thermodynamics/en/
	main.tex
artigos/04_primon_thermodynamics/pt/
	main.tex
artigos/05_riemann_geometric_constraint/en/
	main.tex
artigos/05_riemann_geometric_constraint/pt/
	main.tex
artigos/06_tensorial_uniformity/
	README.md
artigos/06_tensorial_uniformity/en/
	main.pdf
	main.tex
artigos/07_selberg_duplication/
	preprint_selberg_duplication.pdf
	preprint_selberg_duplication.tex
artigos/08_piso_dispersao/
	preprint_dispersion_floor.tex
artigos/09_paley_clique_ramsey/
	preprint_paley_clique_ramsey.pdf
	preprint_paley_clique_ramsey.tex
artigos/10_rh_primorial_obstructions/
	README.md
artigos/10_rh_primorial_obstructions/experiments/
	exp03_spectral_residual.js
	exp03_spectral_resultado.md
	exp04_parseval_identity.js
	exp05_coef2_decomposicao.js
	nicolas_margin.js
	nicolas_margin_resultado.md
artigos/10_rh_primorial_obstructions/
	literatura_17.md
	theorem1_proof.md
artigos/
	INDEX.md
	README.md
artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/
	paper_primorial_dilation.md
artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/
	draft_artigo_fase1.tex
artigos/_outros-do-legado/brain/pesquisas/primos_curva_eliptica/
	PREPRINT_CM_RESONANCE.tex
artigos/_outros-do-legado/brain/pesquisas/primos_curva_eliptica/artigo/
	preprint_cm_resonance.tex
artigos/_outros-do-legado/labs/curvas_elipticas_schoof/
	PREPRINT_CM_RESONANCE.tex
	PREPRINT_SCHOOF_M2.md
artigos/_outros-do-legado/labs/curvas_elipticas_schoof/artigo/
	preprint_cm_resonance.pdf
	preprint_cm_resonance.tex
artigos/_outros-do-legado/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/paper_source/
	HypergeometricFunctionConnections.tex
	svmult.cls
artigos/_outros-do-legado/labs/survey_3_faces_crt/
	survey_3_faces_crt.tex
artigos/_outros-do-legado/labs_archive/ramsey_isomorfismo_5v/
	PREPRINT.md
	preprint.tex
artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/
	PREPRINT_DRAFT.md
artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/
	24_Rota_Fatoracao_Central_Kummer_Preprint.md
	paper_kummercarries.pdf
	paper_kummercarries.tex
	paper_spectralsquarefree.pdf
	paper_spectralsquarefree.tex
artigos/coordenadas_primoriais/en/
	preprint_v1.0.tex
artigos/coordenadas_primoriais/pt_br/
	preprint_v1.0.tex
artigos/extras/bacias_compostas_crt/
	bacias_compostas_crt.tex
artigos/extras/
	quantum_primorial_sieve.tex
artigos/extras/revisao_documentos_teoricos/
	ESTRATEGIA_PUBLICACAO_REVISTA.md
artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/
	artigo2_fita_laboratorio.pdf
	artigo2_fita_laboratorio.tex
artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/dados/
	AUDITORIA_VALIDACAO_FINAL.md
	RELATORIO_4_NOS_DESATADOS.md
	resultado_bound_nicolas.md
artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/
	nota_autocorrelacao_hl.pdf
	nota_autocorrelacao_hl.tex
artigos/extras/
	spectral_thermometer.tex
artigos/figuras/
	fig1_ck_growth.pdf
	fig1_ck_growth.png
	fig2_rho_theorem.pdf
	fig2_rho_theorem.png
	fig3_angular_dist.pdf
	fig3_angular_dist.png
	fig4_m2_thermometer.pdf
	fig4_m2_thermometer.png
	gerar_figuras.py
artigos/puzzle135_dossie/
	dossie_puzzle135.pdf
	dossie_puzzle135.tex
artigos/
	referencias_base.bib
./
	brain.js
fontes-legadas/
	README.md
fontes-legadas/brain/.research/
	RETRACTIONS.md
	STATE.md
fontes-legadas/brain/
	REGISTRY.md
	ROADMAP.md
fontes-legadas/brain/concluidas/coordenadas_primoriais/
	LOG_PESQUISA.md
	RESUMO.md
	derivacao_ponte_multiplicativa_aditiva.md
fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/
	c10_assinatura_hiperplanos_2026-05-10.md
	c11_assinatura_parcial_2026-05-10.md
	c12_zeta_residuo_controlado_2026-05-10.md
	c13_zeta_janelas_2026-05-10.md
	c14_significancia_zeta_residuo_2026-05-10.md
	c15_predicao_parcial_gaps_2026-05-10.md
	c16_predicao_multiescala_2026-05-10.md
	c17_histograma_hierarquico_2026-05-10.md
	c18_spoke_dead_5m_2026-05-10.md
	c19_spoke_dead_10m_2026-05-10.md
	c20_curva_saturacao_10m_2026-05-10.md
	c21_custo_beneficio_10m_2026-05-10.md
	c22_transferencia_temporal_10m_2026-05-10.md
	c23_bits_por_hiperplano_2026-05-10.md
	c24_bits_por_hiperplano_50m_2026-05-10.md
	c25_q_fixo_vs_proporcional_2026-05-10.md
	c26_alpha_fixo_10m_50m_2026-05-12.md
	c27_curva_i_alpha_2026-05-13.md
	c28_normalizacao_assinatura_2026-05-13.md
	c29_gaps_mask8_curva_2026-05-13.md
	c30_custo_beneficio_estados_2026-05-13.md
	c31_estabilidade_janelas_2026-05-13.md
	c32_predicao_gaps_oos_2026-05-13.md
	c33_sensibilidade_suavizacao_2026-05-13.md
	c34_folds_alternativos_oos_2026-05-13.md
	c35_reproducao_200m_blocos_paridade_2026-05-13.md
	c36_generalizacao_temporal_200m_2026-05-13.md
	c37_degradacao_janelas_posteriores_200m_2026-05-13.md
	c38_treino_fixo_vs_deslizante_200m_2026-05-13.md
	c39_decomposicao_prior_contadores_200m_2026-05-13.md
	c40_horizonte_memoria_temporal_200m_2026-05-13.md
	c41_horizonte_5_10_300m_2026-05-13.md
	c42_sensibilidade_alpha_5_10_300m_2026-05-13.md
	c43_mapa_transicao_alpha_300m_2026-05-13.md
	c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md
	c50_controle_negativo_mask8_300m_2026-05-14.md
	c51_decomposicao_mask8_horizonte_2026-05-14.md
	c52_sintese_rota_assinatura_informacional_2026-05-14.md
	c53_aplicar_c57_alpha070_300m_2026-05-14.md
	c55_ponte_iexcesso_t8_t9_2026-05-14.md
	c56_informacao_operacional_controlada_v1_2026-05-14.md
	c57_protocolo_assinaturas_controladas_2026-05-14.md
	c58_auditoria_r3_parcial_mask8_2026-05-14.md
	c60_c57_segunda_escala_200m_2026-05-14.md
	c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md
	c63_auditoria_r3_duas_escalas_2026-05-14.md
	c64_controle_local_window_spoke_2026-05-14.md
	c65_full_data_agregado_200m_2026-05-14.md
	c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md
	c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md
	c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md
	c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md
	c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md
	c71_auditoria_r3_full_data_agregado_2026-05-14.md
	c72_consolidado_full_data_agregado_2026-05-14.md
	c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md
	c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md
	c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md
	notacao_contadores_primoriais_v1.md
	sintese_contadores_primoriais_v1.md
	teorema_assinatura_parcial_v1.md
	teorema_cascata_exata_v1.md
	teorema_complemento_hiperplanos_v1.md
	teorema_custo_informacional_v1.md
	teorema_entropia_assinatura_parcial_v1.md
	teorema_refinamento_assinatura_t10_v1.md
	teorema_rotacao_hiperplanos_v1.md
	teoremas_hiperplano_odometro_v1.md
	validacao_entropia_assinatura_parcial_2026-05-10.md
	validacao_rotacao_complemento_cascata_2026-05-10.md
	validacao_teorema_assinatura_parcial_2026-05-10.md
	validacao_teoremas_2_3_2026-05-10.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/
	INDICE_PESQUISA.md
	PESQUISA.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/
	dominio_fatorial_beta.md
	taxonomia_primalidade_composicao_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/
	reanalise_elevacoes_dominios_zeta_v1.md
	reavaliacao_zeta3_m2310_fundo_squarefree_v1.md
	topo_cubico_zeta3_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/
	ajuste_suporte_adaptativo_zeta3_v1.md
	comparativo_cubica_propria_dominios_v1.md
	extrapolacao_controles_zeta3_v1.md
	kfold_bolhas_cubica_propria_v1.md
	kfold_interno_bolha200_cubica_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/
	fronteira_m30030_cofactor_v1.md
	mapa_classes_quadraticas_cofactor_m2310_v1.md
	porque_quadratico_m2310_zeta3_v1.md
	reavaliacao_m2310_fundo_squarefree_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/
	comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md
	compatibilidade_primos_pi2_v1.md
	explicacao_residual_restante_v1.md
	hierarquia_natural_dominios_mistos_v1.md
	holdout_q2_cofactor_com_controles_v1.md
	integracao_squarefree_q2310_q30030_v1.md
	lupa_q30030_candidatas_v1.md
	microassinaturas_q2310_v1.md
	relaxamento_squarefree_q2310_v1.md
	residual_corrigido_p2_condicionado_v1.md
	residual_corrigido_p2_v1.md
	residual_p2_features_por_classe_beta.md
	resposta_quadratica_primos_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/
	organizacao_dominios_v1.md
	prioridades_dominios_v2.md
	relacao_dominios_primoriais_v2_com_amplos_v1.md
fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/
	ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md
	atlas_inicial_N1000000_2026-05-08.md
	classificador_portais_holdout_train5000000_test10000000_2026-05-08.md
	comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md
	comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md
	compatibilidade_primos_pi2_2026-05-09.md
	cruzamento_quadratico_produto_N10000000_2026-05-08.md
	cruzamento_quadratico_produto_N1000000_2026-05-08.md
	dominio_fatorial_2026-05-11.md
	elevacao_cubica_N10000000_2026-05-08.md
	estabilidade_cruzamento_1M_10M_2026-05-08.md
	extrapolacao_controles_zeta3_200_250_2026-05-08.md
	fibras_quadraticas_tipos_N1000000_2026-05-08.md
	fronteira_m30030_cofactor_2026-05-09.md
	hierarquia_natural_dominios_mistos_2026-05-10.md
	holdout_q2_cofactor_com_controles_2026-05-10.md
	integracao_squarefree_q2310_q30030_2026-05-09.md
	investigacao_quadratico_m2310_zeta3_2026-05-09.md
	kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md
	kfold_interno_bolha200_cubica_W8_2026-05-08.md
	kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md
	lupa_q30030_candidatas_2026-05-10.md
	mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md
	microassinaturas_q2310_2026-05-10.md
	organizacao_dominios_2026-05-09.md
	porque_quadratica_cubica_N10000000_2026-05-08.md
	prioridades_dominios_v2_2026-05-09.md
	ranking_portais_condicionados_N10000000_2026-05-08.md
	reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md
	reavaliacao_m2310_fundo_squarefree_2026-05-09.md
	reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md
	relacao_dominios_primoriais_v2_2026-05-09.md
	relaxamento_squarefree_q2310_2026-05-10.md
	residual_corrigido_p2_2026-05-10.md
	residual_corrigido_p2_condicionado_2026-05-10.md
	residual_p2_features_por_classe_2026-05-10.md
	resposta_quadratica_primos_2026-05-10.md
	sintese_explicacao_residual_restante_2026-05-10.md
	topo_cubico_zeta3_MAX10000000_2026-05-08.md
	validacao_inicial_2026-05-08.md
fontes-legadas/brain/concluidas/motor_binario/
	analise_motor_binario.md
	mapa_tecnico.md
	motor_primorial_v2.md
	resultado_cruzamento_completo.md
	resultado_pnt_fita.md
	resultado_ponte_mat_cs.md
	resultado_zq4_mertens.md
fontes-legadas/brain/concluidas/padroes_nao_lineares/
	diagnostico.md
fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/
	DERIVACAO_S2_HIPERPLANOS.md
	conexao_contadores_primoriais.md
	onde_esta_o_padrao.md
fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/
	h1_dependencia_nao_linear_gaps.md
fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/
	resultado_100k_zeros.md
	resultado_f1_f2_histograma2d.md
	resultado_f4f7_multiplicativo_mesoscala.md
	resultado_f5_controle_circularidade.md
	resultado_f5_tomografia_crt.md
	resultado_f7_controle_curtose.md
	resultado_hardy_littlewood.md
	resultado_number_variance.md
	resultado_reconstrucao_theta.md
	resultado_teste_gue_wigner.md
	resultado_zeros_riemann.md
	resultado_zeros_s2_modulacao.md
fontes-legadas/brain/concluidas/relacao_quadrado_primo/
	binomio_primorial.md
	constante_quadratica_6_pi2.md
	contribuicao_codex_v1.md
	proximos_passos.md
	q2310_primos_squarefree_v1.md
	relacao_quadrado_primo.md
	residual_projecoes_qprimorial_v1.md
fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/
	busca_dominios_2026-05-09.md
	investigacao_razao_2026-05-09.md
	p10_p17_p18_espectro_resolucao_2026-05-10.md
	p11_goldbach_quadratico_2026-05-10.md
	p13_inversao_p9_2026-05-10.md
	p14_ponte_crt_2026-05-10.md
	p15_p16_c2_t3_escala_2026-05-10.md
	p9_deep_gap_sqfree_2026-05-10.md
	prova_p3_p7_2026-05-09.md
	prova_p5_p6_2026-05-09.md
	prova_p9_p12_2026-05-09.md
	q2310_primos_squarefree_2026-05-09.md
	residual_projecoes_qprimorial_2026-05-09.md
	sintese_experimental.md
	validacao_contribuicao_codex_quadrado_primo_2026-05-09.md
fontes-legadas/brain/concluidas/relacao_quadrado_primo/
	revisao_final.md
fontes-legadas/brain/concluidas/teoria_unificada/
	analise_aderencia_framework.md
	analise_gap_rigidez.md
	validacao_compilado_rh.md
fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/
	C-021_isomorfismo_crivo_clique.md
	RESUMO.md
fontes-legadas/brain/pesquisas/ponte_mat_cs/
	17_fatos.md
	README.md
	RESUMO.md
	conexao_cramer_crt.md
	conservacao_julia_primorial.md
	julia_squarefree.md
	medida_zero.md
fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/
	analise_gap_circularidade_completa_2026-05-15.md
	descoberta_piso_pi2_2026-05-15.md
	prova_conservacao_uninorm.md
	resultado_cruzamento.md
	resultado_fase1_decomposicao.md
	resultado_fase3_bound.md
	resultado_fit_assintotico.md
	resultado_frente_c_explicita.md
	resultado_perspectivas_novas.md
	resultado_pnt_fita.md
	resultado_ponte.md
	resultado_roda_vs_correlacao.md
	resultado_sonda_rh.md
	resultado_sonda_rh_1e11.md
	resultado_sonda_rh_1e18.md
	resultado_sonda_rh_janela.md
	resultado_sonda_rh_stream.md
	resultado_sonda_rh_ultra.md
	resultado_validador_massivo.md
	resultado_variancia_crt_gap_2026-05-15.md
	resultado_zq4_mertens.md
fontes-legadas/brain/pesquisas/ponte_mat_cs/
	revisao_completa.md
	roadmap_rh.md
fontes-legadas/brain/pesquisas/ponte_mat_cs/teoria/
	fita_binaria_objeto_fundamental_v1.md
fontes-legadas/brain/pesquisas/primos_curva_eliptica/
	COMPILADO_DESCOBERTAS.md
	CONSOLIDADO_FASE7_SCHOOF.md
	PREPRINT_SCHOOF_M2.md
	R3_MOTOR_CM_E_ZEROS_SECP256K1.md
	R3_REVIEW.md
	R3_ZEROS_LE_12528a1.md
	RESULTADOS.md
	RESUMO.md
	SINTESE_E_PROXIMOS_PASSOS.md
fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/
	resultados_m2_ec_2026-05-14.md
	resultados_m2_ec_2026-05-16.md
	resultados_m2_ec_logdetrend_2026-05-17.md
	resultados_m2_ec_logdetrend_v2_2026-05-17.md
	resultados_np_cm_transition_2026-05-15.md
fontes-legadas/brain/pesquisas/primos_curva_eliptica/
	zeros_LE_hipotese.md
fontes-legadas/brain/pesquisas/primos_gaps/
	18_cobertura_modular.md
	Bacias Compostas Induzidas por CRT.md
	RESUMO.md
	conexao_cramer_crt.md
fontes-legadas/brain/pesquisas/teoria_rh/
	LOG_PESQUISA.md
	RESUMO.md
	aplicacoes_elevacao_fraccional.md
	artigo_final_primorial_dilation.md
	compilado_resultados_teoria_rh_2026-05-15.md
	conexao_zeta2_elevacao.md
	elevacao_fraccional_selberg.md
	prova_Ck_Ok.md
	rh_C_k_serie.md
	rh_constante_debruijn_newman.md
	rh_elevacao_fraccional_fases.md
	rh_large_sieve_tensorial.md
	rh_ponto_critico_formal.md
	rh_quantum_primorial_circuit.md
	rh_termometro_espectral.md
	rh_trace_selberg_operador.md
	rh_valores_superiores_zeta.md
	sprint1_resultados_verificacao.md
	teoria_forte_elevacao_fraccional.md
	uniformidade_elliott_halberstam.md
fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/
	README.md
	RESUMO.md
fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/
	prova_quarto_momento_2026-05-14.md
	resultado_4_caminhos_prova_Ck.md
	resultado_CLT_gaussianidade.md
	resultado_caminho_hibrido.md
	resultado_cancelamento_full_dft.md
	resultado_ck_k11_estabilidade.md
	resultado_conexao_teoria.md
	resultado_distribuicao_exponencial.md
	resultado_interferencia_destrutiva.md
	resultado_large_sieve_granville.md
	resultado_prova_rho_negativo.md
	resultado_quarto_momento_CLT.md
	resultado_somas_caracteres_ck.md
	resultado_vaughan_decomp.md
fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/
	prova_rho_negativo.md
	teorema_cancelamento_cruzado.md
fontes-legadas/brain/propostas/P-016_retratacao_c7_gate_tautologia/
	PROPOSTA.md
fontes-legadas/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/
	PROPOSTA.md
fontes-legadas/brain/propostas/P-018_higiene_retroativa_R05_R06/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/
	RELATORIO_FINAL.md
fontes-legadas/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/
	V58_MOTOR_COMPLETO.md
	v58_validation_report.md
fontes-legadas/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/
	PROPOSTA_PROVA.md
fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/
	PROPOSTA.md
fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/
	PROPOSTA.md
fontes-legadas/brain/shared/algoritmos/em_validacao_2/
	diagnostico_cascata.md
fontes-legadas/brain/shared/algoritmos/em_validacao_3/
	avalanche_analitica_explicacao.md
fontes-legadas/brain/shared/algoritmos/
	odometro_segmentado.md
fontes-legadas/brain/shared/referencias/
	A004080_numeros_harmonicos.md
	fatoracao_hibrida_crt_vs_sieve.md
	referencias.md
fontes-legadas/brain/shared/teorias/
	RESUMO.md
	algoritmo_geracao_linear_primos.md
	algoritmo_sem_divisao.md
	arvore_genealogica_11.md
	binomio_primorial.md
	compilacao_todos_achados.md
	contribuicoes_originais_v1.md
	dna_primorial_tabela4_v2.md
	dominios_primoriais_v2.md
	dualidade_inteiros_primos.md
	duas_forcas_padrao_N.md
	extrapolacoes_resultados.md
	fatoracao_sistema_booleano_gf2.md
	fita_binaria_objeto_fundamental_v1.md
	formula_conexao_primos.md
	formula_para_primos.md
	formulas_bases_primoriais.md
	implicacoes_teoria_primos.md
fontes-legadas/brain/shared/teorias/legado/fundamentos/
	base_de_tudo_harmonica_primos.md
fontes-legadas/brain/shared/teorias/
	legendre_anomaly.md
	licoes_gnfs_matrioska.md
	organizacao_teorias_v2.md
	predicao_spf_crt.md
	quadrados_primorial.md
	serie_geometrica_primorial_v3.md
	sistema_coordenadas_primorial.md
	spoke_bit_original.md
	validacao_primorial_fourier.md
	verificacoes_zeta_completas.md
fontes-legadas/labs/crivagem_kummer_altas_dimensoes/
	01_topologia_p_adica_kummer.md
	LOG_PESQUISA.md
fontes-legadas/labs/crivo_tensorial_bridge/
	VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md
	analise_asintotica_cun.md
	crivo_tensorial_bridge_log_beta.md
fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/lab/notas/
	N-001-cun-enunciavel-omega-fiorilli-martin.md
fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/propostas/
	CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md
fontes-legadas/labs/curvas_elipticas_schoof/
	COMPILADO_DESCOBERTAS.md
	MOTOR_SEA_CM_KERNEL.md
	R3_REVIEW.md
	RELATORIO_FINAL_ECDLP_PATTERNS.md
	RESULTADOS.md
	SINTESE_E_PROXIMOS_PASSOS.md
fontes-legadas/labs/curvas_elipticas_schoof/pesquisa/lab/notas/
	N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md
fontes-legadas/labs/curvas_elipticas_schoof/resultados/
	auditoria_m2_ec_2026-05-19.md
	resultados_curve_profiles_2026-05-18.md
	resultados_np_cm_transition_2026-05-15.md
	resultados_schoof_256bit_secp256k1_2026-05-22.md
	secp256k1_flint_256bit.md
fontes-legadas/labs/curvas_elipticas_schoof/
	verify_r09_wall_resultado.md
fontes-legadas/labs/generalizacao_espectral_algebrica/
	01_hipotese_espectral_aneis.md
fontes-legadas/labs/generalizacao_ruido_central/
	01_modelo_ruido_k_central.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/
	LOG_PESQUISA.md
	compilado_literatura.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/
	H5_indexacao_combinadic_cliques.md
	H5b_null_grau_preservado_beta.md
	H5c_pressao_exclusao_colapso_beta.md
	H5d_deficit_limite_pontual_beta.md
	H5e_beta_model_core_beta.md
	H5f_colapso_grafonico_beta.md
	H5g_paley_discriminante_beta.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/
	N-001-k4-duas-familias-delta4.md
	N-002-controle-de-mistura-k5-e-segundo-null.md
	N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md
	N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md
	N-005-triagem-tcg-randomizar-aritmetica.md
	N-006-desconfundir-ensemble-F-degrau-M.md
	N-007-teto-de-literatura-do-denominador-arestas-proibidas.md
	N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md
	PP-001-pre-parecer-esboco-ipr-p-002.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/
	primos_ramsey_inevitabilidade_estrutural.md
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/
	exp02_tcg_vs_random_20seeds_resultado.md
	exp03_euler_product_dk_resultado.md
	exp04_null_grau_preservado_resultado.md
	exp05_pressao_exclusao_resultado.md
	exp06_deficit_triangulos_resultado.md
	exp06b_configmodel_denso_resultado.md
	exp07_beta_model_core_resultado.md
	exp08_colapso_grafonico_resultado.md
	exp09_paley_discriminante_resultado.md
fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/
	B-002-hazard-informacional-proximo-primo.md
	B-003-e6-varredura-y-pipeline-original.md
	B-004-e7-primos-versus-p2.md
	B-005-ponte-fatoracao-um-sobre-log.md
fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/
	N-001-precedencia-mask8-informacao-gaps.md
	N-002-hazard-informacional-proximo-primo.md
	N-003-e6-varredura-y-pipeline-original.md
	N-004-e7-primos-versus-p2.md
fontes-legadas/labs/langlands_geometric_bridge/
	gaitsgory_conexao.md
	impacto_gaitsgory_completo.md
fontes-legadas/labs/langlands_geometric_bridge/teorias/
	langlands_rosetta_stone.md
fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/
	N-001-residuo-segunda-ordem.md
	N-002-oscilacao-e-erro-de-contagem.md
fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/
	P-001-expoente-residuo-absoluto.md
	P-002-expoente-residuo-absoluto-revisada.md
	P-003-erro-de-contagem-carrega-a-oscilacao.md
	P-004-erro-de-contagem-aninhado.md
fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/vereditos/
	veredito-P-004-2026-07-26T01-12-03-054Z.md
fontes-legadas/labs/sato_tate_vertical_cliques/
	DOSSIE_C6.md
	PLANEJAMENTO_EXTRACAO_MAXIMA.md
	SCHEDULER_PESQUISA.md
	STATUS_GLOBAL_POS_512.md
fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/
	c6_paley_modular_report.md
fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/
	avancos.md
	diario.md
	direcoes.md
	estado-historico.md
	estado.md
fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/
	B-001-normalizacao-v2-precedente-c075.md
	TEMPLATE-briefing.md
fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/
	N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md
	TEMPLATE-nota.md
fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
fontes-legadas/labs/sato_tate_vertical_cliques/red_team/
	anomalia_mod7_red_team.md
	cancelamentos_residuais_t5_linear_red_team.md
	decomposicao_nucleos_x_par_grande_red_team.md
	gamma_srg_red_team.md
	identidades_residuais_srg_red_team.md
	metrica_mod7_t5_residual.md
	metrica_nao_t5_anomalia_mod7_v1.md
	normalizacao_c5_red_team.md
	normalizacao_s512_c3_gamma_red_team.md
	orbitas_anharmonicas_uv_par_grande_red_team.md
	orbitas_s3_uv_par_grande_red_team.md
	prova_local_r5_r4_red_team.md
	prova_r5_r4_legendre_red_team.md
	prova_somas_duplas_kernel_x_red_team.md
	red_team_cadeia_sumV_Qp_J.md
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/
	AUDITORIA_ACESSO_DICKSON_1935_T_D.md
	AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md
	AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md
	AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md
	AUDITORIA_SELBERG_DIXON_LEMA_J.md
	BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md
	BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md
	BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md
	BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md
	BUSCA_FORMULA_K4_G2Q_2026-07-27.md
	BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md
	BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md
	BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md
	BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md
	CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md
	FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md
	FICHAMENTO_ESTADO_DA_ARTE.md
	FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md
	FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md
	INDEX.md
	PRECEDENCIA_C5_T5.md
	TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md
	TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md
	TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md
	TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
	TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md
	VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md
	bhowmik_barman_2022_peisert_complete_subgraphs_arxiv2205.03928.pdf
	bhowmik_barman_2023_cliques_orders_three_four_paley_type_arxiv2301.07021.pdf
	bringmann_kane_pujahari_2020_moments_trace_frobenius_arithmetic_progressions_arxiv2010.15325.pdf
	bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf
	brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf
	brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt
	buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf
	buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt
	cameron_goethals_seidel_1978_st_andrews_metadata.html
	carlitz_1956_number_solutions_particular_equation_finite_field.pdf
	carlitz_1956_number_solutions_particular_equation_finite_field.txt
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/
	carlitz_1956_page_01.png
	carlitz_1956_page_02.png
	carlitz_1956_page_03.png
	carlitz_1956_page_04.png
	carlitz_1956_page_05.png
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/
	conrad_2014_quadratic_residue_patterns_modulo_prime.pdf
	conrad_2014_quadratic_residue_patterns_modulo_prime.txt
	dawsey_mccarthy_2020_formula_3_6_crop.png
	dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png
	dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf
	dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt
	dawsey_mccarthy_2020_p7_formula_3_6.png
	dawsey_mccarthy_2020_p7_formula_3_6_700dpi.png
	dawsey_mccarthy_2021_hypergeometric_functions_modular_forms_arxiv2101.06303.pdf
	evans_publications_ucsd_2026-07-23.html
	evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf
	evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt
	fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.pdf
	fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt
	greene_1987_hypergeometric_functions_finite_fields.pdf
	greene_1987_hypergeometric_functions_finite_fields.txt
	greene_1987_p83_corollary_3_14.png
	greene_1987_p84_theorem_3_15.png
	greene_1987_p90_theorem_4_9.png
	greene_1987_p97_theorem_4_37.png
	greene_1987_theorems_3_15_3_20-09.png
	greene_1987_theorems_3_15_3_20-10.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.txt
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_01.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_02.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_03.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_04.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_05.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_06.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_07.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_08.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_09.png
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_04.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_05.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_06.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_07.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_08.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_09.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_10.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_11.png
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.txt
	kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf
	kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt
	kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf
	kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt
	kunisky_yu_2023_sos_lower_bound_paley_clique.pdf
	mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf
	mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.txt
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.txt
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_01.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_02.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_03.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_04.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_05.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_06.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_07.png
fontes-legadas/labs/sato_tate_vertical_cliques/referencias/
	pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf
	pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.txt
	reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf
	reichard_2014_srg_7_vertex_condition_arxiv1401.6816.txt
	yip_2020_clique_number_paley_prime_power_arxiv2004.01175.pdf
fontes-legadas/labs/sato_tate_vertical_cliques/teorias/
	auditoria_agregados_corrigidos_triviais_v1.md
	auditoria_beta_fronteira_degenerada_3f2_U_v1.md
	auditoria_beta_rota_dixon_greene_v1.md
	auditoria_cancelamento_grau7_grau8_multi_primos_v1.md
	auditoria_cancelamento_grau8_cauda_p41_v1.md
	auditoria_congruencia_contagens_padroes_e7_e8_v1.md
	auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md
	auditoria_falha_p41_sem_baseline_grau7_v1.md
	auditoria_promocao_s512_c3_k5_v1.md
	auditoria_split_irred_selberg_j_v1.md
	auditoria_vetor_dominante_sem_baseline_grau7_v1.md
	auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md
	classificacao_classes_suporte_t5_linear_v1_beta.md
	classificacao_cubica_c4_gamma_v1.md
	classificacao_excecoes_agregados_e7_v1.md
	classificacao_quadratica_c4_gamma_v1.md
	classificacao_quartica_c4_gamma_v1.md
	classificacao_quintica_c4_gamma_v1.md
	classificacao_setima_c4_gamma_v1.md
	classificacao_sextica_c4_gamma_v1.md
	diagnostico_nucleos_residuais_grau34_v1_beta.md
	diagnostico_quinticas_tamanho48_c4_gamma_v1.md
	diagnostico_setimas_tamanho12_c4_gamma_v1.md
	diagnostico_setimas_tamanho24_c4_gamma_v1.md
	diagnostico_setimas_tamanho48_c4_gamma_v1.md
	diagnostico_setimas_tamanho8_c4_gamma_v1.md
	diagnostico_sexticas_pequenas_c4_gamma_v1.md
	diagnostico_sexticas_tamanho12_c4_gamma_v1.md
	diagnostico_sexticas_tamanho24_c4_gamma_v1.md
	diagnostico_traco_cubico_representante_legendre_v1_beta.md
	formulas_cubicas_tamanho12_c4_gamma_v1.md
	formulas_cubicas_tamanho24_c4_gamma_v1.md
	formulas_cubicas_tamanho48_c4_gamma_v1.md
	formulas_quadraticas_ancoradas_c4_gamma_v1.md
	formulas_quadraticas_internas_c4_gamma_v1.md
	formulas_quarticas_tamanho12_c4_gamma_v1.md
	formulas_quarticas_tamanho24_c4_gamma_v1.md
	formulas_quarticas_tamanho48_c4_gamma_v1.md
	formulas_quinticas_tamanho12_c4_gamma_v1.md
	formulas_quinticas_tamanho24_c4_gamma_v1.md
	mapa_complemento_512_masks_final_v1.md
	mapa_complemento_512_masks_v10_beta.md
	mapa_complemento_512_masks_v11_beta.md
	mapa_complemento_512_masks_v12_beta.md
	mapa_complemento_512_masks_v1_beta.md
	mapa_complemento_512_masks_v2_beta.md
	mapa_complemento_512_masks_v3_beta.md
	mapa_complemento_512_masks_v4_beta.md
	mapa_complemento_512_masks_v5_beta.md
	mapa_complemento_512_masks_v6_beta.md
	mapa_complemento_512_masks_v7_beta.md
	mapa_complemento_512_masks_v8_beta.md
	mapa_complemento_512_masks_v9_beta.md
	mapa_estratos_nao_globais_s1_309_v1.md
	mapa_rrrrr_vs_k5_v1_beta.md
	prova_composicao_j_2u_v1.md
	prova_fibras_discriminante_AB_v1.md
	prova_monomios_t5_g1_g2_v1.md
	prova_monomios_t5_g3_v1.md
	refino_assinatura_11_v1_beta.md
	refino_assinatura_12_v1_beta.md
	refino_assinatura_22_v1_beta.md
	refino_assinatura_30_v1_beta.md
	refino_assinatura_32_v1_beta.md
	refino_assinatura_51_v1_beta.md
	refino_bordas_puras_20_40_v1_beta.md
	refino_extremos_10_50_v1_beta.md
	refino_l0_assinatura_41_v1_beta.md
	refino_l0_assinaturas_21_31_v1_beta.md
	refino_orbitas_risco_complemento_v1_beta.md
	refino_orbitas_triangulo_bordas_v1_beta.md
	refino_saldo_v12_11_masks_v1_beta.md
	subtotal_cubico_fechado_c4_gamma_v1.md
	subtotal_quartico_48_24_c4_gamma_v1.md
	subtotal_quintico_48_24_12_c4_gamma_v1.md
	subtotal_quintico_48_24_c4_gamma_v1.md
	subtotal_quintico_tamanho48_c4_gamma_v1.md
	subtotal_sextico_48_24_12_c4_gamma_v1.md
	subtotal_sextico_48_24_c4_gamma_v1.md
	subtotal_sextico_tamanho24_c4_gamma_v1.md
	subtotal_sextico_tamanho48_c4_gamma_v1.md
fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/
	auditoria_tautologia_c6_resultado.md
fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/
	H-001_genus2_a2_governs_W3.md
	H-002_genus2_a1_sum_governs_W3.md
legacy/
	README.md
legacy/artigos/01_primality_verification/en/
	main.tex
legacy/artigos/01_primality_verification/pt/
	main.tex
legacy/artigos/02_spokebit_cascade/en/
	main.tex
legacy/artigos/02_spokebit_cascade/pt/
	main.tex
legacy/artigos/03_primorial_cryptanalysis/en/
	main.tex
legacy/artigos/03_primorial_cryptanalysis/pt/
	main.tex
legacy/artigos/04_primon_thermodynamics/en/
	main.tex
legacy/artigos/04_primon_thermodynamics/pt/
	main.tex
legacy/artigos/05_riemann_geometric_constraint/en/
	main.tex
legacy/artigos/05_riemann_geometric_constraint/pt/
	main.tex
legacy/artigos/06_tensorial_uniformity/
	README.md
legacy/artigos/06_tensorial_uniformity/en/
	main.pdf
	main.tex
legacy/artigos/07_selberg_duplication/
	preprint_selberg_duplication.pdf
	preprint_selberg_duplication.tex
legacy/artigos/08_piso_dispersao/
	preprint_dispersion_floor.tex
legacy/artigos/09_paley_clique_ramsey/
	preprint_paley_clique_ramsey.pdf
	preprint_paley_clique_ramsey.tex
legacy/artigos/10_rh_primorial_obstructions/
	README.md
legacy/artigos/10_rh_primorial_obstructions/experiments/
	exp03_spectral_residual.js
	exp03_spectral_resultado.md
	exp04_parseval_identity.js
	exp05_coef2_decomposicao.js
	nicolas_margin.js
	nicolas_margin_resultado.md
legacy/artigos/10_rh_primorial_obstructions/
	literatura_17.md
	theorem1_proof.md
legacy/artigos/
	INDEX.md
legacy/artigos/coordenadas_primoriais/en/
	preprint_v1.0.tex
legacy/artigos/coordenadas_primoriais/pt_br/
	preprint_v1.0.tex
legacy/artigos/extras/bacias_compostas_crt/
	bacias_compostas_crt.tex
legacy/artigos/extras/
	quantum_primorial_sieve.tex
legacy/artigos/extras/revisao_documentos_teoricos/
	ESTRATEGIA_PUBLICACAO_REVISTA.md
legacy/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/
	artigo2_fita_laboratorio.pdf
	artigo2_fita_laboratorio.tex
legacy/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/dados/
	AUDITORIA_VALIDACAO_FINAL.md
	RELATORIO_4_NOS_DESATADOS.md
	resultado_bound_nicolas.md
legacy/artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/
	nota_autocorrelacao_hl.pdf
	nota_autocorrelacao_hl.tex
legacy/artigos/extras/
	spectral_thermometer.tex
legacy/artigos/figuras/
	fig1_ck_growth.pdf
	fig1_ck_growth.png
	fig2_rho_theorem.pdf
	fig2_rho_theorem.png
	fig3_angular_dist.pdf
	fig3_angular_dist.png
	fig4_m2_thermometer.pdf
	fig4_m2_thermometer.png
	gerar_figuras.py
legacy/artigos/puzzle135_dossie/
	dossie_puzzle135.pdf
	dossie_puzzle135.tex
legacy/artigos/
	referencias_base.bib
legacy/brain/.research/
	COMPILADO_RESULTADOS_2026.md
	CONSOLIDADO_PESQUISAS.md
	INDEX.md
	README.md
	RETRACTIONS.md
	ROADMAP_ESTRATEGICO_2026.md
	STATE.md
	STATUS_historico.md
	avancos_historicos.md
	backlog_historico.md
	contraponto_gemini_historico.md
	diario_historico.md
	hipoteses_historicas.md
	plano_historico.md
	plano_pesquisa2_historico.md
	prompt_inicial.md
	validacao_honesta_historico.md
legacy/brain/
	README.md
	REGISTRY.md
	ROADMAP.md
	analise_claims_fronteiras.md
	catalogo_tecnicas.md
legacy/brain/codigo/artigos/coordenadas_primoriais/codigos/
	validar_preprint_v0_2.js
	validar_preprint_v0_2.py
legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/
	bound_nicolas_geometrico.cpp
	formula_explicita_1e8.cpp
	frente_c_10000_zeros.cpp
	nicolas_1e9_stream.cpp
	rosser_schoenfeld_bound.cpp
	validacao_nicolas_cruzada.cpp
legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/codigo/
	hardy_littlewood_controle.cpp
	validacao_autocorr_controle.cpp
legacy/brain/codigo/dashboard/
	app.js
legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/cascata_primorial/
	cascata_crt_v1.c
legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/cayley/
	ElevationFracCayleyFusionV2.c
legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/
	SpokeBitElevationFracV3.c
	spokebit_v8.c
legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/spokebit_legado/
	SpokeBitCascataV2.c
	SpokeBitCascataV3.c
	v3_cascade.c
	v3c.c
	v5_euler_maclaurin.c
	v5_omp_tractors.c
	v6_mirror.c
	v8_1_tile.c
	v8_bucket_harmonic.c
legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/wavebit/
	WaveBitAvalanche.c
	WaveBitCayleyFusionV2.c
	WaveBitLUT.c
	WaveBitMultiLevel.c
	WaveBitPreSieve.c
legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/wavematrix/
	v10_ultimate.c
	v11_mirror.c
legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/webgpu_hiperplanos/
	hiperplano_sieve_v1.wgsl
legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/
	validar_atkin_agregador_dual_cofator_v1.py
	validar_atkin_agregador_s2_classes_finitas_v1.py
	validar_atkin_baseline_v1.py
	validar_atkin_crt_32lanes_compacto_v1.py
	validar_atkin_crt_agenda_quadrados_v1.py
	validar_atkin_crt_bitmap_palavras_v1.py
	validar_atkin_crt_bitmap_segmentado_v1.py
	validar_atkin_crt_bitset_linha_v1.py
	validar_atkin_crt_claims_qpair64_r3_v1.py
	validar_atkin_crt_classes_v1.py
	validar_atkin_crt_fatorado_densidade_v1.py
	validar_atkin_crt_filtro_linha_x_v1.py
	validar_atkin_crt_form23_mask_keys_v1.py
	validar_atkin_crt_form23_preimage_keys_v1.py
	validar_atkin_crt_form23_qpair64_agregado_k_v1.py
	validar_atkin_crt_form23_qpair64_bandas_multiword_v1.py
	validar_atkin_crt_form23_qpair64_classes_k_v1.py
	validar_atkin_crt_form_word_entropy_v1.py
	validar_atkin_crt_incremental_adaptativo_v1.py
	validar_atkin_crt_incremental_gerador_v1.py
	validar_atkin_crt_lane_mask_agenda_classes_x_v1.py
	validar_atkin_crt_lane_mask_congruencia_direta_v1.py
	validar_atkin_crt_lane_mask_direto_oraculo_v1.py
	validar_atkin_crt_lane_mask_formula_inversa_v1.py
	validar_atkin_crt_lane_mask_progressao_quadratica_x_v1.py
	validar_atkin_crt_lane_mask_progressao_wordidx_v1.py
	validar_atkin_crt_lane_mask_quadratic_bitset_v1.py
	validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1.py
	validar_atkin_crt_lane_mask_quadratic_chunks_v1.py
	validar_atkin_crt_lane_mask_word_parity_queries_v1.py
	validar_atkin_crt_popcount_bound_linha_v1.py
	validar_atkin_crt_popcount_linha_v1.py
	validar_atkin_crt_potencial_toggles_classes_v1.py
	validar_atkin_crt_qpair64_base65_observada_v1.py
	validar_atkin_crt_qpair64_rank_kernel_v1.py
	validar_atkin_crt_quadrados_densos_classes_v1.py
	validar_atkin_crt_quadrados_filtrados_v1.py
	validar_atkin_crt_quadrados_roda_fatorada_v1.py
	validar_atkin_crt_roda_hierarquica_v1.py
	validar_atkin_crt_toggles_hibrido_residuo_lane_v1.py
	validar_atkin_crt_toggles_intervalos_palavra_v1.py
	validar_atkin_crt_toggles_por_palavra_v1.py
	validar_atkin_crt_toggles_residuo_n_v1.py
	validar_atkin_crt_wordmask_entropy_v1.py
	validar_atkin_crt_xor_cancellation_scopes_v1.py
	validar_atkin_paridade_agrupamento_bandas_caracteres_v1.py
	validar_atkin_paridade_agrupamento_bandas_q_v1.py
	validar_atkin_paridade_bitsliced_dense_mask_v1.py
	validar_atkin_paridade_bitsliced_popcount_v1.py
	validar_atkin_paridade_caracteres_bandas_hibridas_v1.py
	validar_atkin_paridade_caracteres_crt_v1.py
	validar_atkin_paridade_caracteres_fft_crt_v1.py
	validar_atkin_paridade_caracteres_lane_bloco_v1.py
	validar_atkin_paridade_divisores_densos_esparsos_v1.py
	validar_atkin_paridade_euler_wheel_recurrence_v1.py
	validar_atkin_paridade_mascaras_progressao_v1.py
	validar_atkin_paridade_por_alvo_n_v1.py
	validar_atkin_paridade_sieve_multiplicativo_v1.py
	validar_atkin_paridade_sieve_residual_v1.py
	validar_atkin_residuos_primorial_v1.py
	validar_atkin_s2_celula_coordenada_interna_v1.py
	validar_atkin_s2_classes_bloco_lane_v1.py
	validar_atkin_s2_divisor_inverso_local_v1.py
	validar_atkin_s2_multiplicidade_celulas_v1.py
	validar_atkin_sombras_periodicas_classes_v1.py
	validar_hiperplano_gpu_v1.py
	validar_menor_hiperplano_linear_v1.py
	validar_possibilidades_assintoticas_v1.py
	validar_segmentado_owner_naive_v1.py
legacy/brain/codigo/objetivos/obj_2_verificacao_primalidade/codigos/
	crt_generator.c
	crt_generator_v2.c
	crt_generator_v3.c
	crt_primality.c
	crt_primality_extensive.c
	crt_primality_v2.c
legacy/brain/codigo/objetivos/obj_3_fatoracao_semiprimos/codigos/fatoracao/
	fator.c
	fator_v2.c
legacy/brain/codigo/objetivos/obj_3_fatoracao_semiprimos/codigos/fatorador_hibrido/
	fatorador_crt_omp.c
	fatorador_sieve_510510.c
legacy/brain/codigo/objetivos/obj_6_riemann_hypothesis/codigo/
	chebyshev_psi_verifier.c
	fractional_elevation_variance_verifier.c
	fractional_elevation_variance_verifier.py
legacy/brain/codigo/pesquisas/_concluidas/coordenadas_primoriais/codigos/
	c10_assinatura_hiperplanos.py
	c10_semente_mais_um.js
	c11_assinatura_parcial.py
	c11_danca_hiperplanos.js
	c12_zeta_residuo_controlado.py
	c13_zeta_janelas.py
	c14_significancia_zeta_residuo.py
	c15_predicao_parcial_gaps.py
	c16_predicao_multiescala.py
	c17_histograma_hierarquico.py
	c18_spoke_dead_5m.py
	c19_spoke_dead_10m.py
	c1_cascata_acelerada.js
	c20_curva_saturacao_10m.py
	c21_custo_beneficio_10m.py
	c22_transferencia_temporal_10m.py
	c23_bits_por_hiperplano.py
	c24_bits_por_hiperplano_50m.py
	c25_q_fixo_vs_proporcional.py
	c26_alpha_fixo_10m_50m.py
	c27_curva_i_alpha.py
	c28_normalizacao_assinatura.py
	c29_gaps_mask8_curva.py
	c2_entropia_odometro.js
	c30_custo_beneficio_estados.py
	c31_estabilidade_janelas.py
	c32_predicao_gaps_oos.py
	c33_sensibilidade_suavizacao.py
	c34_folds_alternativos_oos.py
	c35_reproducao_200m_blocos_paridade.py
	c36_generalizacao_temporal_200m.py
	c37_degradacao_janelas_posteriores_200m.py
	c38_treino_fixo_vs_deslizante_200m.py
	c39_decomposicao_prior_contadores_200m.py
	c3_geometria_gaps.js
	c40_horizonte_memoria_temporal_200m.py
	c41_horizonte_5_10_300m.py
	c42_sensibilidade_alpha_5_10_300m.py
	c43_mapa_transicao_alpha_300m.py
	c44_c46_lote1_fronteira_alpha_300m.py
	c4_motor_cascata_viabilidade.js
	c50_controle_negativo_mask8_300m.py
	c51_decomposicao_mask8_horizonte.py
	c52_sintese_rota_assinatura_informacional.py
	c53_aplicar_c57_alpha070_300m.py
	c55_ponte_iexcesso_t8_t9.py
	c56_validar_informacao_operacional_controlada.py
	c57_protocolo_assinaturas_controladas.py
	c58_auditoria_r3_parcial_mask8.py
	c59_metadata_sintese_publicavel.py
	c5_ponte_zeta_odometro.js
	c60_c57_segunda_escala_200m.py
	c61_consolidado_pesquisa_atual.py
	c62_c57_segunda_escala_alpha0675_200m.py
	c63_auditoria_r3_duas_escalas.py
	c64_controle_local_window_spoke.py
	c65_full_data_agregado_200m.py
	c66_auditar_controle_esperado_vs_seeds_50m.py
	c67_controle_aleatorio_agregado_200m_alpha0675.py
	c68_controle_aleatorio_agregado_200m_alpha070.py
	c69_controle_aleatorio_agregado_300m_alpha0675.py
	c6_predicao_probabilistica.js
	c70_controle_aleatorio_agregado_300m_alpha070.py
	c71_auditoria_r3_full_data_agregado.py
	c72_atualizar_sinteses_full_data.py
	c73_controle_prior_gap_bin_200m_alpha0675.py
	c74_controle_prior_gap_bin_300m_alpha0675.py
	c9_carries_mixed_radix.js
	contadores_base_primorial.js
	contadores_c1_analise.js
	experimentos_grande_escala.js
	formula_cascata_contadores.js
	hipoteses_coeficientes.js
	lixo_por_giro.js
	logica_coeficientes.js
	ponte_binomio_coeficientes.js
	ponte_espectral_roda.cpp
	predicao_spoke_contadores.js
	range_coeficientes.js
	roda2_estrutura_comprimida.js
	validar_complemento_cascata.py
	validar_entropia_assinatura_parcial.py
	validar_rotacao_hiperplanos.py
	validar_teorema_assinatura_parcial.py
	validar_teoremas_2_3.py
legacy/brain/codigo/pesquisas/_concluidas/dominios_primoriais_amplos/codigos/
	ajuste_suporte_adaptativo_zeta3.py
	analisar_compatibilidade_primos_pi2.py
	analisar_porque_quadratica_cubica.py
	analisar_relaxamento_squarefree_q2310.py
	analise_cruzada_quadratico_produto.py
	analise_elevacao_cubica.py
	analise_fibras_quadraticas.py
	atlas_dominios.py
	classificador_portais_holdout.py
	comparar_cubica_propria_dominios.py
	comparar_estabilidade_cruzamento.py
	comparar_relaxamento_squarefree_q210_q2310_q30030.py
	comparativo_dominios_com_cubica_beta.py
	comparativo_natureza_primos_beta.py
	cruzar_hierarquia_natural_dominios_mistos.py
	definir_prioridades_dominios.py
	definir_prioridades_dominios_v2.py
	extrapolar_controles_zeta3.py
	holdout_q2_cofactor_com_controles.py
	integrar_squarefree_q2310_q30030.py
	investigar_quadratico_m2310_zeta3.py
	kfold_bolhas_cubica_propria.py
	kfold_interno_bolha200_cubica.py
	kfold_temporal_dominios.py
	mapear_classes_quadraticas_cofactor_m2310.py
	ranking_portais_condicionados.py
	reavaliar_dominios_m2310_com_fundo.py
	reavaliar_zeta3_m2310_com_fundo.py
	refazer_elevacoes_dominios_zeta.py
	relacionar_dominios_primoriais_v2.py
	score_composto_beta.py
	score_composto_beta_comum.py
	testar_fronteira_m30030_cofactor.py
	testar_lupa_q30030_candidatas.py
	testar_microassinaturas_q2310.py
	testar_residual_corrigido_p2.py
	testar_residual_corrigido_p2_condicionado.py
	testar_residual_p2_features_locais.py
	testar_residual_p2_features_por_classe.py
	validar_dominio_fatorial.py
	validar_organizacao_dominios.py
	validar_resposta_quadratica_primos.py
	validar_sintese_explicacao_residual_restante.py
	validar_taxonomia_dominios.py
	validar_taxonomia_primalidade_composicao.py
	validar_topo_cubico_zeta3.py
legacy/brain/codigo/pesquisas/_concluidas/motor_binario/
	motor_v1.cpp
	prova_24b_threshold_sweep.cpp
legacy/brain/codigo/pesquisas/_concluidas/motor_binario/scratch/
	prova_10_suite_validacao.cpp
	prova_11_benchmark_oficial.cpp
	prova_12_motor_p6_unrolled.cpp
	prova_13_motor_p4_unrolled.cpp
	prova_14_wheel_duel.cpp
	prova_15_motor_p4_omp.cpp
	prova_15b_motor_p4_omp_tuning.cpp
	prova_16_duelo_final.cpp
	prova_17_hotloop_tuning.cpp
	prova_17_hotloop_unrolled.cpp
	prova_18_bucket_sieve.cpp
	prova_19_bucket_pool.cpp
	prova_1_2_benchmark.js
	prova_1_cristal.js
	prova_20_profiling.cpp
	prova_21_bucket_class_gaps.cpp
	prova_22_bitmasks.cpp
	prova_23_medium_tuning.cpp
	prova_24_compact_medium.cpp
	prova_24b_threshold_sweep.cpp
	prova_24c_shared_pool.cpp
	prova_25_parallel_strikes.cpp
	prova_25b_mod30.cpp
	prova_2_pouso.js
	prova_3_carimbos.js
	prova_3_carimbos_otimizado.js
	prova_4_fisica.js
	prova_5_motor_v1.js
	prova_6_motor_v1.cpp
	prova_7_hardware_profile.cpp
	prova_8_adaptativo.cpp
	prova_9_espectro.cpp
legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/
	amp_100k_zeros.cpp
	coord_multiplicativas.cpp
	diagnostico_im_fonte.cpp
	direcoes_avancadas.cpp
	f1_histograma2d_gaps.cpp
	f4f7_multiplicativo_mesoscala.cpp
	f5_controle_circularidade.cpp
	f5_tomografia_crt.cpp
	f7_controle_curtose.cpp
	goldbach_hiperplanos.cpp
	mesoscala.cpp
	ponte_hiperplanos.cpp
	provas_hiperplanos.cpp
	reconstrucao_10k.cpp
	reconstrucao_theta.cpp
	red_team_logspace.cpp
	s2_corrigido.cpp
	s2_hiperplanos.cpp
	s2_unificado.cpp
	s6_escala_grande.cpp
	s6_normalizacao_fix.cpp
	s_ktuplas.cpp
	spf_gaps.cpp
	spf_normalizado.cpp
	teste_gue_wigner.cpp
	teste_hardy_littlewood.cpp
	teste_number_variance.cpp
	xmax_deteccao.cpp
	xmax_otimizado.cpp
	zeros_riemann.cpp
	zeros_s2_modulacao.cpp
	zeros_s2_v2.cpp
	zeros_v2.cpp
	zeros_v3.cpp
legacy/brain/codigo/pesquisas/_concluidas/relacao_quadrado_primo/codigos/
	busca_dominios_separadores.py
	investigacao_razao_compostos_primos.py
	p10_p17_p18_espectro_resolucao.py
	p11_goldbach_quadratico.py
	p13_inversao_p9.py
	p14_ponte_crt_quadrado.py
	p15_p16_c2_e_t3_escala.py
	p9_deep_gap_sqfree.py
	prova_p3_p7_convergencia_e_camadas.py
	prova_p5_p6_q2310_e_tabela4.py
	prova_p9_p12_gaps_selberg.py
	testar_q2310_primos_squarefree.py
	testar_residual_projecoes_qprimorial.py
	validar_contribuicao_codex_quadrado_primo.py
legacy/brain/codigo/pesquisas/_labs/codigos/
	v30_kangaroo_cuda.cu
	v30_kangaroo_cuda_batch_inv.cu
	v31_bsgs_cuda.cu
	v32_rsa_cuda.cu
	v43_puzzle135_spokebit_blocks.cu
	v44_kangaroo_spokebit_135.cu
	v45_kangaroo_ultimate_135.cu
	v45_kangaroo_ultimate_66.cu
	v46_tensor_bsgs_batch.cu
	v47_algebraic_elevation.cu
	v48_tensor_algebraic_elevation.cu
	v49_tensor_bsgs_hash.cu
legacy/brain/codigo/pesquisas/_labs/lab3/
	conexao_zeta2_elevacao.js
	ec_audit_cpu.cpp
	ecadd_audit.cpp
	ecadd_audit_debug.cpp
	ecadd_bug_hunt.cpp
	ecdouble_audit.cpp
	ecmul_debug.cpp
	elevacao_fraccional.js
	formula_selberg_trace.js
	fronteiras_conjecturas.js
	lacuna1_correcao_parseval.js
	minv_test.cpp
	mmul_audit.cpp
	mmul_test.cpp
	prova_snr_bound.js
	quantum_primorial_sieve.js
	rh_ponto_critico_s2.js
	simulacao_colapso_geometrico.js
	test_Ck_arbitrary.js
	topos_e_fundos_elevacao.js
	tracker_psi.cpp
	tracker_psi_opt.cpp
	variancia_spoke_primorial.js
	vector_a_bombieri_vinogradov.js
	vector_b_expandido.js
	vector_b_large_sieve_tensorial.js
	vector_c_bdh_variancia.js
	vector_d_absorcao_iterativa.js
	verify_C7_C8.js
	verify_Ck_bound.js
	verify_parseval_convolution.js
	via_a_prova_computacional.js
legacy/brain/codigo/pesquisas/_labs/puzzle45/
	v51_cpu_smoke.cpp
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/
	analise_z2.py
	curvature_capstone.cpp
	ihara_zeta_pnt.cpp
	orquestrador_transicao_fase.py
	spectral_oracle.cpp
	topological_wheel.cpp
legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/
	auditoria.cpp
	auditoria_delta.cpp
	auditoria_r_crivo.cpp
	camadas_squarefree.js
	check_digamma.cpp
	ck_definitivo.cpp
	ck_eh_bound.cpp
	ck_estendido.cpp
	ck_k8.cpp
	ck_k9.cpp
	conexao_teorica.cpp
	controles_finais.cpp
	corrida_primos.cpp
	cramer_crt.cpp
	cramer_crt_deep.cpp
	cramer_gaps.cpp
	cruzamento_completo.cpp
	debruijn_newman.cpp
	delta_selecao.cpp
	dispersao_corrigida.cpp
	dispersao_v2.cpp
	dois_lados_moeda.cpp
	duplicacao_final.cpp
	e1_rcrivo_hiperplano.cpp
	e3_unificacao.cpp
	eh_escala.cpp
	eh_primoriais.cpp
	export_corrida.cpp
	extract_zeros.cpp
	fase1_decomposicao.cpp
	fase3_bound.cpp
	fit_assintotico.cpp
	fita_comparacao.cpp
	formula_650_zeros.cpp
	frente_a_nicolas.cpp
	frente_c_escala.cpp
	frente_c_explicita.cpp
	frentes_novas.cpp
	hcrit_scaling.cpp
	large_sieve_fita.cpp
	large_sieve_mult.cpp
	m2_estendido.cpp
	perspectiva1_entropia_por_nivel.cpp
	pnt_fita.cpp
	ponte_mat_cs.cpp
	ponto_critico_s.cpp
	porque_2310.cpp
	prova_cascata.js
	prova_conservacao.js
	prova_convergencia.cpp
	prova_janela.cpp
	r_crivo_teorico.cpp
	race_data.js
	red_team_rh.cpp
	redund_formal.cpp
	redund_universal.cpp
	revisao_critica.cpp
	scaling_law.cpp
	selberg_teste.cpp
	selberg_v2.cpp
	selberg_v3.cpp
	selberg_v4.cpp
	selberg_v5.cpp
	selberg_v6.cpp
	sonda_rh.cpp
	sonda_rh_janela.cpp
	sonda_rh_stream.cpp
	sonda_rh_ultra.cpp
	termometro_espectral.cpp
	termometro_m2.cpp
	test_simpson.cpp
	teste_roda_vs_correlacao.cpp
	theta_por_spoke.cpp
	validacao_1e9.cpp
	validacao_forte_rh.cpp
	validacao_v2.cpp
	validador_massivo.cpp
	variancia_crt_rh.cpp
	verifica_gamma.cpp
	weil_explicita.cpp
	weil_final.cpp
	weil_w0.cpp
	weil_w0_v2.cpp
	weil_w0_v3.cpp
	weil_w0_v4.cpp
	zq4_mertens_bits.cpp
legacy/brain/codigo/pesquisas/primos_curva_eliptica/
	bench_deep.js
legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/
	analise_profunda_engrenagem.js
	analise_turbulencia_cm.js
	analise_v4_regras.js
	bench_generic.cpp
	bitcoin_curve_primorial.js
	calibracao_carater_cubico.js
	calibracao_v2.js
	calibracao_v6_sinal.js
	carater_cubico_e_discriminantes.js
	carater_cubico_v3.js
	carater_cubico_v7.js
	carater_cubico_v8.js
	carater_cubico_v9.js
	conjectura_ressonador.js
	correcao_e_funcao_L.js
	debug_inv.cpp
	decodificador_sextuplo.js
	diag_cubico.js
	engrenagem_spoke.js
	formula_4p.js
	funcao_L.cpp
	gerador_ap.js
	investigacao_A_diferente.js
	m2_ec_detrended.cpp
	m2_ec_fast.cpp
	m2_ec_logdetrend.cpp
	m2_ec_logdetrend_v2.cpp
	m2_ec_logdetrend_v3.cpp
	m2_ec_psiE.cpp
	m2_elliptic_grh.cpp
	m2_generic_results.txt
	m2_generic_run.cpp
	m2_logdetrend_results.txt
	m2_schoof.cpp
	m2_schoof_results.txt
	np_cm_transition.cpp
	prova_filtro_primorial.js
	ressonador_h_maior.js
	schoof_fast.cpp
	test_compile.cpp
	test_schoof_cpp.cpp
	verificacao_eisenstein.js
	verificacao_eisenstein_v2.js
	verificacao_v3_empirica.js
	zeros_L.cpp
legacy/brain/codigo/pesquisas/primos_curva_eliptica/
	deep_generic.js
	deep_resonance.js
	hecke_ap.js
	m2_elliptic_grh.js
	sato_tate.js
	schoof.js
	schoof_audit.js
legacy/brain/codigo/pesquisas/primos_gaps/codigo/
	ressonador_abc.cpp
	ressonador_abcd.cpp
	ressonador_cli.cpp
	ressonador_gaps.cpp
	solver_bs_multi.py
legacy/brain/codigo/pesquisas/teoria_rh/codigo/
	bound_nicolas_geometrico.cpp
	circuito_quantico_primorial.cpp
	eh_primoriais_tensorial.cpp
	fases_elevacao_fraccional.cpp
	formula_explicita_1e8.cpp
	frente_c_10000_zeros.cpp
	hardy_littlewood_controle.cpp
	nicolas_1e9_stream.cpp
	quimica_aritmetica_zeta.cpp
	rosser_schoenfeld_bound.cpp
	somas_caracteres_ck.cpp
	termodinamica_debruijn.cpp
	termometro_espectral.cpp
	topologia_pi_zeta2.cpp
	validacao_autocorr_controle.cpp
	validacao_nicolas_cruzada.cpp
legacy/brain/codigo/pesquisas/teoria_rh/
	densidade.cpp
legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/
	cancelamento_cruzado.cpp
	cancelamento_full.cpp
	cancelamento_k89.cpp
	ck_estabilidade_N.cpp
	ck_k11_tensorial.cpp
	ck_k11_v2.cpp
	distribuicao_Schi.cpp
	gaussianidade_CLT.cpp
	large_sieve_primorial.cpp
	prova_rho_negativo.cpp
	quarto_momento.cpp
	quarto_momento_decomp.cpp
	quarto_momento_prova.cpp
	vaughan_decomp.cpp
	vaughan_hibrido.cpp
legacy/brain/codigo/scratch/
	motor_binario_duelo.cpp
	motor_binario_puro.cpp
	motor_binario_v2.cpp
	motor_binario_v3.cpp
	motor_binario_v4.cpp
	motor_binario_v5.cpp
	motor_binario_v6.cpp
	motor_binario_v7.cpp
legacy/brain/codigo/shared/algoritmos/em_validacao/
	analise_matriz_arvore.js
	fatorador_hibrido_spokebit.js
	fermat_domain_matrix.js
	harmonia_arvore_primorial.js
	matriz_arvore_primorial.js
	motor_harmonico_primos.js
	rsa_domain_matrix.js
	tractor_harmonico.js
legacy/brain/codigo/shared/algoritmos/em_validacao_2/
	ecc_primorial.c
	lab13_hybrid_tractor.c
	lab14_scaling.c
	lab15_semaev_s4.c
	lab16_s4_optimized.c
	lab17_semaev_s5.c
	lab18_ic_gmp_distinguished.c
	lab19_ic_gmp_scaling.c
	lab20_cayley_sieve.c
	lab4_pollard_batch.c
	lab5_semaev_spokebit.c
	pollard_rho_spokebit.c
legacy/brain/codigo/shared/algoritmos/em_validacao_3/
	avalancha_spokebit.c
	avalanche_analitica.js
	elevacao_vs_riemann_hypothesis.js
	entropia_salto_quadratico.js
	formula_pura_elevacao_riemann.js
	simulacao_colapso_geometrico.js
	v11_fusion_cayley.c
	v9_fusion_avalanche.c
	verificacao_experimental_expandida.js
	verificacao_gas_primonico.js
	verificacao_gue_primos.js
legacy/brain/codigo/shared/verificacoes_js/
	algoritmo_motor_EM.js
	analise_N_primorial.js
	analise_assintotica.js
	analise_convergencia.js
	analise_crt_vs_v7.js
	analise_filtro_emergente.js
	analise_formula_p_lnN.js
	analise_gaps.js
	analise_gaps_N.js
	analise_lixo_arvore.js
	analise_lixo_arvore_2310.js
	analise_padrao_compostos.js
	analise_profunda_nivel3.js
	analise_reducao_cascata.js
	anatomia_motor.js
	arvore_formula_N.js
	arvore_primorial_grafos.js
	auditoria_afirmacoes.js
	bijecao_intruso_spoke.js
	binomio_primorial.js
	bootstrap_analitico.js
	casas_decimais_lnN.js
	cascata_dentro_spoke.js
	comparacao_harmonicas.js
	compostos_anulacao.js
	conexao_bits_harmonica.js
	contadores_base_primorial.js
	contadores_c1_analise.js
	crivo_heranca_tiles.js
	detalhes_harmonica.js
	diagnostico_v4.js
	dickman_compostos_vazio.js
	duas_forcas.js
	engenharia_reversa_N.js
	erros_harmonica_series.js
	escalabilidade_crt.js
	estudo_invisiveis.js
	euler_primorial_sieve.js
	exploracao_formula_analitica.js
	exploracao_mobius.js
	exploracao_zeta.js
	fatoracao_primorial.js
	formula_cascata_contadores.js
	formula_parcial_analitica.js
	formula_parcial_primos.js
	fronteira_impossivel.js
	gaps_dominios_primoriais.js
	gaps_lixo_roda.js
	gaps_vs_primorial.js
	harmonica_primos_tabela4.js
	hibrido_heranca_bitmap.js
	hipoteses_N_primorial.js
	hipoteses_N_spoke_check.js
	ie_truncada_formula.js
	investigacao_bases_primoriais.js
	investigacao_inteiros_primos.js
	investigacao_linear_dominio.js
	investigacao_quadrados_primorial.js
	legendre_meissel_primorial.js
	lixo_por_giro.js
	meissel_lehmer_filtro.js
	modelo_probabilistico_lixo.js
	motor_otimizado.js
	motor_v6_lixo.js
	nivel3_fechamento.js
	padrao_N_desenvolvido.js
	padroes_sequencia_N.js
	predicao_spf.js
	predicao_spoke_contadores.js
	prova_binomio_negativo.js
	prova_simetria.js
	quadrados_vs_N.js
	semi_harmonica.js
	tabela_harmonica_primos.js
	teste_funcao_N.js
	teste_limite_PN.js
	trajetoria_N.js
	triangulo_primorial.js
	validacao_rigorosa_crt.js
	verificacao_rigorosa.js
	verificacao_serie_geometrica.js
	visibilidade_escala.js
legacy/brain/concluidas/
	INDEX.md
legacy/brain/concluidas/coordenadas_primoriais/
	LOG_PESQUISA.md
	RESUMO.md
	caminhos_investigacao.md
	derivacao_ponte_multiplicativa_aditiva.md
	prova_assintotica_Ck_tensorial.md
	resolucao_lacuna_3_RH_consequencia.md
legacy/brain/concluidas/coordenadas_primoriais/resultados/
	c10_assinatura_hiperplanos_2026-05-10.md
	c11_assinatura_parcial_2026-05-10.md
	c12_zeta_residuo_controlado_2026-05-10.md
	c13_zeta_janelas_2026-05-10.md
	c14_significancia_zeta_residuo_2026-05-10.md
	c15_predicao_parcial_gaps_2026-05-10.md
	c16_predicao_multiescala_2026-05-10.md
	c17_histograma_hierarquico_2026-05-10.md
	c18_spoke_dead_5m_2026-05-10.md
	c19_spoke_dead_10m_2026-05-10.md
	c20_curva_saturacao_10m_2026-05-10.md
	c21_custo_beneficio_10m_2026-05-10.md
	c22_transferencia_temporal_10m_2026-05-10.md
	c23_bits_por_hiperplano_2026-05-10.md
	c24_bits_por_hiperplano_50m_2026-05-10.md
	c25_q_fixo_vs_proporcional_2026-05-10.md
	c26_alpha_fixo_10m_50m_2026-05-12.md
	c27_curva_i_alpha_2026-05-13.md
	c28_normalizacao_assinatura_2026-05-13.md
	c29_gaps_mask8_curva_2026-05-13.md
	c30_custo_beneficio_estados_2026-05-13.md
	c31_estabilidade_janelas_2026-05-13.md
	c32_predicao_gaps_oos_2026-05-13.md
	c33_sensibilidade_suavizacao_2026-05-13.md
	c34_folds_alternativos_oos_2026-05-13.md
	c35_reproducao_200m_blocos_paridade_2026-05-13.md
	c36_generalizacao_temporal_200m_2026-05-13.md
	c37_degradacao_janelas_posteriores_200m_2026-05-13.md
	c38_treino_fixo_vs_deslizante_200m_2026-05-13.md
	c39_decomposicao_prior_contadores_200m_2026-05-13.md
	c40_horizonte_memoria_temporal_200m_2026-05-13.md
	c41_horizonte_5_10_300m_2026-05-13.md
	c42_sensibilidade_alpha_5_10_300m_2026-05-13.md
	c43_mapa_transicao_alpha_300m_2026-05-13.md
	c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md
	c50_controle_negativo_mask8_300m_2026-05-14.md
	c51_decomposicao_mask8_horizonte_2026-05-14.md
	c52_sintese_rota_assinatura_informacional_2026-05-14.md
	c53_aplicar_c57_alpha070_300m_2026-05-14.md
	c55_ponte_iexcesso_t8_t9_2026-05-14.md
	c56_informacao_operacional_controlada_v1_2026-05-14.md
	c57_protocolo_assinaturas_controladas_2026-05-14.md
	c58_auditoria_r3_parcial_mask8_2026-05-14.md
	c59_sintese_publicavel_r3_parcial_mask8_2026-05-14.md
	c60_c57_segunda_escala_200m_2026-05-14.md
	c61_consolidado_pesquisa_atual_2026-05-14.md
	c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md
	c63_auditoria_r3_duas_escalas_2026-05-14.md
	c64_controle_local_window_spoke_2026-05-14.md
	c65_full_data_agregado_200m_2026-05-14.md
	c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md
	c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md
	c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md
	c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md
	c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md
	c71_auditoria_r3_full_data_agregado_2026-05-14.md
	c72_consolidado_full_data_agregado_2026-05-14.md
	c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md
	c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md
	c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md
	notacao_contadores_primoriais_v1.md
	revisao_contadores_primorial.md
	sintese_contadores_primoriais_v1.md
	teorema_assinatura_parcial_v1.md
	teorema_cascata_exata_v1.md
	teorema_complemento_hiperplanos_v1.md
	teorema_custo_informacional_v1.md
	teorema_entropia_assinatura_parcial_v1.md
	teorema_refinamento_assinatura_t10_v1.md
	teorema_rotacao_hiperplanos_v1.md
	teoremas_hiperplano_odometro_v1.md
	validacao_entropia_assinatura_parcial_2026-05-10.md
	validacao_rotacao_complemento_cascata_2026-05-10.md
	validacao_teorema_assinatura_parcial_2026-05-10.md
	validacao_teoremas_2_3_2026-05-10.md
legacy/brain/concluidas/dominios_primoriais_amplos/
	INDICE_PESQUISA.md
	LOG_PESQUISA.md
	PESQUISA.md
	RESUMO.md
legacy/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/
	dominio_fatorial_beta.md
	taxonomia_primalidade_composicao_v1.md
legacy/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/
	reanalise_elevacoes_dominios_zeta_v1.md
	reavaliacao_zeta3_m2310_fundo_squarefree_v1.md
	topo_cubico_zeta3_v1.md
legacy/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/
	ajuste_suporte_adaptativo_zeta3_v1.md
	comparativo_cubica_propria_dominios_v1.md
	extrapolacao_controles_zeta3_v1.md
	kfold_bolhas_cubica_propria_v1.md
	kfold_interno_bolha200_cubica_v1.md
legacy/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/
	fronteira_m30030_cofactor_v1.md
	mapa_classes_quadraticas_cofactor_m2310_v1.md
	porque_quadratico_m2310_zeta3_v1.md
	reavaliacao_m2310_fundo_squarefree_v1.md
legacy/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/
	comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md
	compatibilidade_primos_pi2_v1.md
	explicacao_residual_restante_v1.md
	hierarquia_natural_dominios_mistos_v1.md
	holdout_q2_cofactor_com_controles_v1.md
	integracao_squarefree_q2310_q30030_v1.md
	lupa_q30030_candidatas_v1.md
	microassinaturas_q2310_v1.md
	relaxamento_squarefree_q2310_v1.md
	residual_corrigido_p2_condicionado_v1.md
	residual_corrigido_p2_v1.md
	residual_p2_features_locais_beta.md
	residual_p2_features_por_classe_beta.md
	resposta_quadratica_primos_v1.md
legacy/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/
	organizacao_dominios_v1.md
	prioridades_dominios_v1.md
	prioridades_dominios_v2.md
	relacao_dominios_primoriais_v2_com_amplos_v1.md
legacy/brain/concluidas/dominios_primoriais_amplos/resultados/
	ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md
	atlas_inicial_N1000000_2026-05-08.md
	classificador_portais_holdout_train5000000_test10000000_2026-05-08.md
	comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md
	comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md
	comparativo_dominios_com_cubica_beta_train5000000_test10000000_2026-05-08.md
	comparativo_natureza_primos_beta_train5000000_test10000000_2026-05-08.md
	compatibilidade_primos_pi2_2026-05-09.md
	cruzamento_quadratico_produto_N10000000_2026-05-08.md
	cruzamento_quadratico_produto_N1000000_2026-05-08.md
	dominio_fatorial_2026-05-11.md
	elevacao_cubica_N10000000_2026-05-08.md
	estabilidade_cruzamento_1M_10M_2026-05-08.md
	extrapolacao_controles_zeta3_200_250_2026-05-08.md
	fibras_quadraticas_tipos_N1000000_2026-05-08.md
	fronteira_m30030_cofactor_2026-05-09.md
	hierarquia_natural_dominios_mistos_2026-05-10.md
	holdout_q2_cofactor_com_controles_2026-05-10.md
	integracao_squarefree_q2310_q30030_2026-05-09.md
	investigacao_quadratico_m2310_zeta3_2026-05-09.md
	kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md
	kfold_interno_bolha200_cubica_W8_2026-05-08.md
	kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md
	lupa_q30030_candidatas_2026-05-10.md
	mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md
	microassinaturas_q2310_2026-05-10.md
	organizacao_dominios_2026-05-09.md
	porque_quadratica_cubica_N10000000_2026-05-08.md
	prioridades_dominios_2026-05-09.md
	prioridades_dominios_v2_2026-05-09.md
	ranking_portais_condicionados_N10000000_2026-05-08.md
	reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md
	reavaliacao_m2310_fundo_squarefree_2026-05-09.md
	reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md
	relacao_dominios_primoriais_v2_2026-05-09.md
	relaxamento_squarefree_q2310_2026-05-10.md
	residual_corrigido_p2_2026-05-10.md
	residual_corrigido_p2_condicionado_2026-05-10.md
	residual_p2_features_locais_2026-05-10.md
	residual_p2_features_por_classe_2026-05-10.md
	resposta_quadratica_primos_2026-05-10.md
	score_composto_beta_comum_train5000000_test10000000_2026-05-08.md
	score_composto_beta_train5000000_test10000000_2026-05-08.md
	sintese_explicacao_residual_restante_2026-05-10.md
	topo_cubico_zeta3_MAX10000000_2026-05-08.md
	validacao_inicial_2026-05-08.md
legacy/brain/concluidas/motor_binario/
	LOG_PESQUISA.md
	RESUMO.md
	analise_motor_binario.md
	mapa_tecnico.md
	motor_primorial_v1.md
	motor_primorial_v2.md
	resultado_cruzamento_completo.md
	resultado_pnt_fita.md
	resultado_ponte_mat_cs.md
	resultado_zq4_mertens.md
legacy/brain/concluidas/padroes_nao_lineares/
	LOG_PESQUISA.md
	README.md
	RESUMO.md
	diagnostico.md
legacy/brain/concluidas/padroes_nao_lineares/documentos/
	DERIVACAO_S2_HIPERPLANOS.md
	conexao_contadores_primoriais.md
	onde_esta_o_padrao.md
legacy/brain/concluidas/padroes_nao_lineares/hipoteses/
	h1_dependencia_nao_linear_gaps.md
legacy/brain/concluidas/padroes_nao_lineares/resultados/
	resultado_100k_zeros.md
	resultado_f1_f2_histograma2d.md
	resultado_f4f7_multiplicativo_mesoscala.md
	resultado_f5_controle_circularidade.md
	resultado_f5_tomografia_crt.md
	resultado_f7_controle_curtose.md
	resultado_hardy_littlewood.md
	resultado_number_variance.md
	resultado_reconstrucao_10k.md
	resultado_reconstrucao_theta.md
	resultado_teste_gue_wigner.md
	resultado_zeros_riemann.md
	resultado_zeros_s2_modulacao.md
legacy/brain/concluidas/relacao_quadrado_primo/
	LOG_PESQUISA.md
	RESUMO.md
	binomio_primorial.md
	constante_quadratica_6_pi2.md
	contribuicao_codex_v1.md
	proximos_passos.md
	q2310_primos_squarefree_v1.md
	relacao_quadrado_primo.md
	residual_projecoes_qprimorial_v1.md
legacy/brain/concluidas/relacao_quadrado_primo/resultados/
	busca_dominios_2026-05-09.md
	investigacao_razao_2026-05-09.md
	p10_p17_p18_espectro_resolucao_2026-05-10.md
	p11_goldbach_quadratico_2026-05-10.md
	p13_inversao_p9_2026-05-10.md
	p14_ponte_crt_2026-05-10.md
	p15_p16_c2_t3_escala_2026-05-10.md
	p9_deep_gap_sqfree_2026-05-09.md
	p9_deep_gap_sqfree_2026-05-10.md
	prova_p3_p7_2026-05-09.md
	prova_p5_p6_2026-05-09.md
	prova_p9_p12_2026-05-09.md
	q2310_primos_squarefree_2026-05-09.md
	residual_projecoes_qprimorial_2026-05-09.md
	sintese_experimental.md
	validacao_contribuicao_codex_quadrado_primo_2026-05-09.md
legacy/brain/concluidas/relacao_quadrado_primo/
	revisao_final.md
legacy/brain/concluidas/teoria_unificada/
	RESUMO.md
	analise_aderencia_framework.md
	analise_gap_rigidez.md
	validacao_compilado_rh.md
legacy/brain/descobertas/
	PESQUISA.md
	TIMELINE.md
legacy/brain/
	estrategia_financiamento.md
legacy/brain/fronteiras/
	F-01_uniformidade_tensorial.md
	F-02_curvas_elipticas.md
	F-03_np_bacias_crt.md
	F-04_ponte_mat_cs.md
	F-05_teoria_rh.md
	F-06_primos_gaps.md
	F-07_ecdlp_bitcoin_puzzle.md
	F-09_algebra_aritmetica_cliques.md
legacy/brain/objetivos/
	O-01_geracao_primos.md
	O-02_verificacao_primalidade.md
	O-03_fatoracao_semiprimos.md
	O-04_ecdlp_curvas.md
	O-05_fisica_termodinamica.md
	O-06_riemann_hypothesis.md
legacy/brain/objetivos/obj_1_geracao_primos/
	LOG_PESQUISA.md
	README.md
legacy/brain/objetivos/obj_1_geracao_primos/analises/
	algoritmo_sem_divisao.md
	claims_atkin_crt_qpair64_v1.md
	estudo_algoritmo_linear_primos.md
	hipotese_menor_hiperplano_linear_v1.md
	insights_dominios_primoriais_para_atkin_crt_v1.md
	mapa_possibilidades_para_superar_primesieve_v1.md
	plano_atkin_bernstein_primorial_v1.md
	plano_gpu_hiperplanos_v1.md
	plano_limite_assintotico_v1.md
legacy/brain/objetivos/obj_1_geracao_primos/codigos/cascata_primorial/
	README.md
legacy/brain/objetivos/obj_1_geracao_primos/codigos/spokebit_legado/
	README.md
legacy/brain/objetivos/obj_1_geracao_primos/codigos/wavebit_legado/
	README.md
legacy/brain/objetivos/obj_1_geracao_primos/codigos/wavematrix/
	README.md
	documentacao.md
legacy/brain/objetivos/obj_1_geracao_primos/codigos/webgpu_hiperplanos/
	NOTAS_IMPLEMENTACAO.md
legacy/brain/objetivos/obj_1_geracao_primos/resultados/benchmarks/
	bench_resultados_2T.md
	bench_resultados_optimized.md
	resultados_2026-04-29.md
legacy/brain/objetivos/obj_2_verificacao_primalidade/
	README.md
legacy/brain/objetivos/obj_2_verificacao_primalidade/analises/
	algoritmo_geracao_linear_primos.md
	caminho_C_predicao_spf.md
	predicao_spf_crt.md
legacy/brain/objetivos/obj_3_fatoracao_semiprimos/
	README.md
legacy/brain/objetivos/obj_3_fatoracao_semiprimos/analises/
	documentacao_fatorador_hibrido.md
	metrica_rsa4096.md
	semi_prime_coefficients.md
legacy/brain/objetivos/obj_4_ecdlp_curvas/
	README.md
legacy/brain/objetivos/obj_4_ecdlp_curvas/analises/
	arquitetura_motores_v30_v32.md
legacy/brain/objetivos/obj_4_ecdlp_curvas/
	catalogo_tecnico_obj4_ecdlp.md
legacy/brain/objetivos/obj_4_ecdlp_curvas/codigos/curvas_elipticas/
	arquitetura_index_calculus_primorial.md
	ataque_mov_pohlig_hellman.md
	conclusao_frente2_sat_grobner.md
	ecdlp_cayley_kangaroo_architecture.md
	fatiamento_dominio_ecdlp.md
	fusao_trator_semaev.md
	relatorio_ecdlp_laboratorios_4_5.md
	relatorio_ecdlp_primorial.md
	tate_pairing_bitcoin.md
legacy/brain/objetivos/obj_4_ecdlp_curvas/
	consolidado_sessao_ecdlp.md
	lab20_validacao_final.md
	resultados_sessao_ecdlp.md
	v40_tensor_bloom_relatorio.md
legacy/brain/objetivos/obj_5_fisica_termodinamica/
	README.md
legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/
	elevacao_quadratica_deep_dive.md
	horizonte_eventos_primos.md
	respostas_5_perguntas_elevacao.md
	teoria_avalanche_analitica.md
legacy/brain/objetivos/obj_5_fisica_termodinamica/codigos/avalanche/
	v11_cayley_fusion_doc.md
legacy/brain/objetivos/obj_6_riemann_hypothesis/
	README.md
legacy/brain/objetivos/obj_6_riemann_hypothesis/analises/
	alem_da_roda_significado_primos.md
	caminho_a_dispersao_primoriais.md
	conjectura_variancia_primorial.md
	elevacao_vs_riemann_hypothesis.md
	fronteira3_limite_crt.md
	paper_primorial_dilation.md
	ponte_primos_fisica.md
	sintese_caminho_rh_2026.md
legacy/brain/objetivos/obj_6_riemann_hypothesis/resultados/
	resultados_elevacao_fraccional_2026-05-07.md
legacy/brain/pesquisas/complexidade_np_bacias_crt/
	C-021_isomorfismo_crivo_clique.md
	LOG_PESQUISA.md
	README.md
	RESUMO.md
	ROADMAP_PROXIMOS_PASSOS.md
	draft_artigo_fase1.tex
legacy/brain/pesquisas/ponte_mat_cs/
	17_fatos.md
	LOG_PESQUISA.md
	README.md
	RESUMO.md
	conexao_cramer_crt.md
	conservacao_julia_primorial.md
	julia_squarefree.md
	medida_zero.md
legacy/brain/pesquisas/ponte_mat_cs/resultados/
	analise_gap_circularidade_completa_2026-05-15.md
	descoberta_piso_pi2_2026-05-15.md
	descoberta_piso_pi2_2026-05-15_backup.md
	prova_conservacao_uninorm.md
	resultado_cruzamento.md
	resultado_fase1_decomposicao.md
	resultado_fase3_bound.md
	resultado_fit_assintotico.md
	resultado_frente_c_explicita.md
	resultado_perspectivas_novas.md
	resultado_pnt_fita.md
	resultado_ponte.md
	resultado_roda_vs_correlacao.md
	resultado_sonda_rh.md
	resultado_sonda_rh_1e11.md
	resultado_sonda_rh_1e18.md
	resultado_sonda_rh_janela.md
	resultado_sonda_rh_stream.md
	resultado_sonda_rh_ultra.md
	resultado_validador_massivo.md
	resultado_variancia_crt_gap_2026-05-15.md
	resultado_zq4_mertens.md
legacy/brain/pesquisas/ponte_mat_cs/
	revisao_completa.md
	roadmap_rh.md
legacy/brain/pesquisas/ponte_mat_cs/teoria/
	fita_binaria_objeto_fundamental_v1.md
legacy/brain/pesquisas/primos_curva_eliptica/
	COMPILADO_DESCOBERTAS.md
	CONSOLIDADO_FASE7_SCHOOF.md
	LOG_PESQUISA.md
	PREPRINT_CM_RESONANCE.tex
	PREPRINT_SCHOOF_M2.md
	R3_MOTOR_CM_E_ZEROS_SECP256K1.md
	R3_REVIEW.md
	R3_ZEROS_LE_12528a1.md
	R3_ZEROS_LE_21168ce2.md
	RESULTADOS.md
	RESUMO.md
	ROADMAP.md
	SINTESE_E_PROXIMOS_PASSOS.md
legacy/brain/pesquisas/primos_curva_eliptica/artigo/
	preprint_cm_resonance.tex
legacy/brain/pesquisas/primos_curva_eliptica/resultados/
	resultados_m2_ec_2026-05-14.md
	resultados_m2_ec_2026-05-16.md
	resultados_m2_ec_logdetrend_2026-05-17.md
	resultados_m2_ec_logdetrend_v2_2026-05-17.md
	resultados_np_cm_transition_2026-05-15.md
legacy/brain/pesquisas/primos_curva_eliptica/
	zeros_LE_hipotese.md
legacy/brain/pesquisas/primos_gaps/
	18_cobertura_modular.md
	Bacias Compostas Induzidas por CRT.md
	RESUMO.md
	conexao_cramer_crt.md
legacy/brain/pesquisas/teoria_rh/
	LOG_PESQUISA.md
	RESUMO.md
	aplicacoes_elevacao_fraccional.md
	artigo_final_primorial_dilation.md
	compilado_descobertas_rh.md
	compilado_resultados_teoria_rh_2026-05-15.md
	conexao_zeta2_elevacao.md
	elevacao_fraccional_selberg.md
	prova_Ck_Ok.md
	rh_C_k_serie.md
	rh_constante_debruijn_newman.md
	rh_documento_final_unificado.md
	rh_elevacao_fraccional_fases.md
	rh_large_sieve_tensorial.md
	rh_misterio_pi_zeta2.md
	rh_ponto_critico_formal.md
	rh_quantum_primorial_circuit.md
	rh_teorema_rigidez_geometrica.md
	rh_termometro_espectral.md
	rh_trace_selberg_operador.md
	rh_valores_superiores_zeta.md
	sprint1_resultados_verificacao.md
	teoria_forte_elevacao_fraccional.md
	uniformidade_elliott_halberstam.md
legacy/brain/pesquisas/uniformidade_tensorial_vaughan/
	README.md
	RESUMO.md
legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/
	prova_quarto_momento_2026-05-14.md
	resultado_4_caminhos_prova_Ck.md
	resultado_CLT_gaussianidade.md
	resultado_caminho_hibrido.md
	resultado_cancelamento_full_dft.md
	resultado_ck_k11_estabilidade.md
	resultado_conexao_teoria.md
	resultado_distribuicao_exponencial.md
	resultado_interferencia_destrutiva.md
	resultado_large_sieve_granville.md
	resultado_prova_rho_negativo.md
	resultado_quarto_momento_CLT.md
	resultado_somas_caracteres_ck.md
	resultado_vaughan_decomp.md
legacy/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/
	prova_rho_negativo.md
	teorema_cancelamento_cruzado.md
legacy/brain/propostas/P-016_retratacao_c7_gate_tautologia/
	PROPOSTA.md
legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/
	PROPOSTA.md
legacy/brain/propostas/P-018_higiene_retroativa_R05_R06/
	PROPOSTA.md
legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/
	PROPOSTA.md
	R3_ZEROS_LE_21168ce2.md
	cm_engine.cpp
	funcao_L_v2.cpp
	zeros_LE_v11.cpp
legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/
	LOG_PESQUISA_EXCERPT.md
	PROPOSTA.md
	RELATORIO_FINAL.md
	cm_engine.cpp
	n1_ck_vs_bits.py
	n3_jacobian.py
	n3b_hamiltonian.py
	n5_padic.py
	n6_prime_structure.py
	n7_triple_slope.py
	n9_spectral.py
	schoof_256.py
legacy/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/
	PROPOSTA.md
	V58_MOTOR_COMPLETO.md
	rank_algoritmos_puzzles.md
	v58_kangaroo_glv.cu
	v58_validation_report.md
legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/
	20_coprime_eigenvector_weights.py
	22_coprime_spectral_structuring.py
	PROPOSTA.md
	R3_ESTRUTURACAO_ESPECTRAL.md
	coprime_eigenvector_weights.png
	coprime_spectral_structuring.png
legacy/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/
	PROPOSTA.md
	PROPOSTA_PROVA.md
legacy/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/experiments/
	23_espectral_gauss.py
legacy/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/
	PROPOSTA.md
legacy/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/experiments/
	25_densidade_nula_3d.py
legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/
	PROPOSTA.md
legacy/brain/propostas_arquivadas/P-010_repulsao_cliques_paley_ramsey/
	PROPOSTA.md
legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/
	PROPOSTA.md
	fractal_wl_m8.py
	generate_constructive.py
	perfect_hash.py
legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/
	06_central_binomial_factorization.py
	08_super_chebyshev_bounds.py
	16_kummer_cumulative_valuation.py
	19_squarefree_binomial_density.py
	PROPOSTA.md
	generate_plots.py
legacy/brain/propostas_arquivadas/P-013_hierarquia_algebrica_completude_Pk/
	PROPOSTA.md
legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/
	PROPOSTA.md
legacy/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/
	PROPOSTA.md
	approved.json
legacy/brain/shared/algoritmos/em_validacao/
	documentacao_spokebit_harmonic.md
	resultados_v8_bench.md
	teoria_quebra_rsa_dominios.md
legacy/brain/shared/algoritmos/em_validacao_2/
	comparativo_v8_vs_nova_arq.md
	diagnostico_cascata.md
	nova_arquitetura_dominio.md
	paradoxo_redundancia.md
legacy/brain/shared/algoritmos/em_validacao_3/
	arquitetura_avalanche_c.md
	avalanche_analitica_explicacao.md
	teoria_avalanche_analitica.md
	v11_cayley_fusion_doc.md
legacy/brain/shared/algoritmos/
	odometro_segmentado.md
	v32_rsa_primorial_spec.md
legacy/brain/shared/referencias/
	A004080_numeros_harmonicos.md
	fatoracao_hibrida_crt_vs_sieve.md
	referencias.md
legacy/brain/shared/teorias/
	RESUMO.md
	algoritmo_geracao_linear_primos.md
	algoritmo_sem_divisao.md
	arvore_genealogica_11.md
	binomio_primorial.md
	cascata_primorial.md
	compilacao_todos_achados.md
	contribuicoes_originais_v1.md
	dna_primorial_tabela4.md
	dna_primorial_tabela4_v2.md
	dominios_primoriais.md
	dominios_primoriais_2.md
	dominios_primoriais_v2.md
	dualidade_inteiros_primos.md
	duas_forcas_padrao_N.md
	duas_forcas_padrao_N_concluidas.md
	extrapolacoes_resultados.md
	fatoracao_sistema_booleano_gf2.md
	fita_binaria_objeto_fundamental_v1.md
	formula_conexao_primos.md
	formula_para_primos.md
	formulas_bases_primoriais.md
	geometria_tabela4.md
	impacto_algoritmos.md
	implicacoes_teoria_primos.md
legacy/brain/shared/teorias/legado/
	algoritmo_motor_EM.md
	analise_linear_dominio.md
	analise_trajetoria_N.md
	cascata_primorial.md
	descobertas_dp.md
	descobertas_dp2.md
	dna_primorial_tabela4.md
	dominios_primoriais.md
legacy/brain/shared/teorias/legado/fundamentos/
	algoritmos_classicos.md
	base_de_tudo_harmonica_primos.md
	estado_da_arte.md
	euler-riemann.md
	fundamentos.md
legacy/brain/shared/teorias/legado/
	geometria_tabela4.md
	hipoteses_N_primorial.md
	impacto_algoritmos.md
	mapeamento_objetivos.md
	organizacao_teorias_v1.md
	serie_geometrica_primorial.md
	serie_geometrica_primorial_v2.md
	sintese_motor_primos.md
	tabela4.md
	teoria_do_vazio.md
	teoria_ondas.md
	tres_caminhos_sintese.md
	triangulo_primorial.md
	vazio.md
legacy/brain/shared/teorias/
	legendre_anomaly.md
	licoes_gnfs_matrioska.md
	mapeamento_objetivos.md
	organizacao_teorias_v2.md
	predicao_spf_crt.md
	quadrados_primorial.md
	serie_geometrica_primorial.md
	serie_geometrica_primorial_v3.md
	sintese_motor_primos.md
	sistema_coordenadas_primorial.md
	spoke_bit_original.md
	teoria_do_vazio.md
	teoria_ondas.md
	tres_caminhos_sintese.md
	triangulo_primorial.md
	validacao_primorial_fourier.md
	verificacoes_zeta_completas.md
legacy/engenharia/bitcoin_puzzle/
	README.md
legacy/engenharia/bitcoin_puzzle/comparativos/
	CUDACyclone
legacy/engenharia/bitcoin_puzzle/puzzle135/
	V58_MOTOR_COMPLETO.md
	catalogo_tecnico_obj4_ecdlp.md
legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/
	decompress_pubkey.cu
	v56_test_puzzle66_honest.cu
	v57_distributed_kangaroo.cu
	v58_kangaroo_glv.cu
legacy/engenharia/bitcoin_puzzle/puzzle135/
	v58_kangaroo_glv.cu
	v58_validation_report.md
legacy/engenharia/bitcoin_puzzle/puzzle45/
	bench_puzzle45_resultados.md
legacy/engenharia/bitcoin_puzzle/puzzle66/
	relatorio_tecnico_puzzle66_zeta3.md
	v47_elevacao_cubica_teoria.md
legacy/engenharia/bitcoin_puzzle/
	rank_algoritmos_puzzles.md
legacy/engenharia/bitcoin_puzzle/v59_hybrid/
	HIPOTESE_V59_BETA.md
	LOG_PESQUISA.md
	RELATORIO_V59_BETA.md
legacy/engenharia/bitcoin_puzzle/v59_hybrid/codigo/
	v59_kangaroo_hybrid_beta.cu
legacy/engenharia/bitcoin_puzzle/v59_hybrid/resultados/
	benchmark_v59_long.txt
	benchmark_v59_raw.csv
	benchmark_v59_summary.csv
	ground_truth_puzzle45.txt
	puzzle66_full_run_summary.txt
legacy/engenharia/bitcoin_puzzle/v59_hybrid/resultados/puzzle66_run_20260629_224938_inst0/
	ambiente.txt
legacy/engenharia/bitcoin_puzzle/v59_hybrid/resultados/puzzle66_run_20260629_225007_inst0/
	ambiente.txt
legacy/engenharia/bitcoin_puzzle/v59_hybrid/resultados/puzzle66_run_20260629_230126_inst1/
	VITORIA_V59_BETA.txt
	ambiente.txt
legacy/engenharia/bitcoin_puzzle/v59_hybrid/resultados/
	puzzle66_v59_final.txt
legacy/engenharia/bitcoin_puzzle/v59_hybrid/validacoes/
	benchmark_v59.ps1
	run_puzzle135_v59.ps1
	run_puzzle66_v59.ps1
legacy/engenharia/frontend_brain_files/
	TAREFA.md
legacy/engenharia/index_calculus_gpu/
	GUIA_POOL_PUZZLE135.md
	LOG.md
	README.md
legacy/engenharia/index_calculus_gpu/codigo/
	exp01_crossover_analysis.py
	exp02_glv_2d_kangaroo.py
legacy/engenharia/spokebit/
	.gitignore
	RESULTADOS.md
	interleave.sh
	iso.sh
	spokebit_bench.c
legacy/
	index.html
legacy/labs/
	README.md
legacy/labs/_autoavaliacao/
	AV-001-calibracao-dos-portoes.md
	AV-002-medicao-2026-08-01.md
	BASELINE-2026-07-30.md
	DECISOES-PENDENTES-DO-DONO.md
	README.md
	REGISTRO-MUDANCAS.md
legacy/labs/_governanca/
	DEFEITOS.md
	DIRECOES-TRANSVERSAIS.md
	LABS-INSCRITOS.md
	LICOES-TRANSFERIVEIS.md
	LOG-CURADORIA.md
	MESA.md
	NUCLEO.md
	OP-RESERVAS.jsonl
	PATCHES-PENDENTES-prompts-01ago.md
	README.md
legacy/labs/_governanca/TEMPLATE-lab/
	LOG_PESQUISA.md
legacy/labs/_governanca/TEMPLATE-lab/pesquisa/
	TEMPLATE-baseline-operacional.json
	avancos.md
legacy/labs/_governanca/TEMPLATE-lab/pesquisa/dados/
	.gitkeep
legacy/labs/_governanca/TEMPLATE-lab/pesquisa/
	diario.md
	direcoes.md
	estado.md
	hipoteses.md
legacy/labs/_governanca/TEMPLATE-lab/pesquisa/lab/briefings/
	TEMPLATE-briefing.md
legacy/labs/_governanca/TEMPLATE-lab/pesquisa/lab/notas/
	TEMPLATE-nota.md
legacy/labs/_governanca/TEMPLATE-lab/pesquisa/lab/scratch/
	README.md
legacy/labs/_governanca/TEMPLATE-lab/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
legacy/labs/_governanca/TEMPLATE-lab/pesquisa/relatorios/
	.gitkeep
legacy/labs/_governanca/TEMPLATE-lab/pesquisa/vereditos/
	.gitkeep
legacy/labs/_governanca/
	constituicao.md
legacy/labs/_governanca/ferramentas/
	detectar-contradicoes.js
	lease-lock.js
	ledger-operacional.js
	objetos-vigiados.json
	veredito.js
	verificar-ledgers.js
	verificar-loop.js
legacy/labs/_governanca/migrations/
	2026-08-04-ledger-baselines.json
	aplicar-baseline-ledgers.js
legacy/labs/_governanca/
	orcamento.md
	protocolo.md
legacy/labs/_governanca/sondas/
	S-001-assintotica-gim-em-kneser.md
legacy/labs/_governanca/tests/
	lease-lock.test.js
	ledger-operacional.test.js
	template_contract.test.js
legacy/labs/crivagem_kummer_altas_dimensoes/
	01_topologia_p_adica_kummer.md
	LOG_PESQUISA.md
	README.md
legacy/labs/crivagem_kummer_altas_dimensoes/codigo/
	script_multidimensional_kummer.py
legacy/labs/crivagem_kummer_altas_dimensoes/pesquisa/
	avancos.md
	diario.md
	direcoes.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/crivagem_kummer_altas_dimensoes/pesquisa/lab/briefings/
	TEMPLATE-briefing.md
legacy/labs/crivagem_kummer_altas_dimensoes/pesquisa/lab/notas/
	TEMPLATE-nota.md
legacy/labs/crivagem_kummer_altas_dimensoes/pesquisa/lab/scratch/
	README.md
legacy/labs/crivagem_kummer_altas_dimensoes/pesquisa/
	ledger.jsonl
legacy/labs/crivagem_kummer_altas_dimensoes/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
legacy/labs/crivo_tensorial_bridge/
	LOG_PESQUISA.md
	README.md
	VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md
	analise_asintotica_cun.md
legacy/labs/crivo_tensorial_bridge/codigo/
	btt_cun_investigation.py
	btt_r3_validation.py
	crivo_tensorial_bridge.py
legacy/labs/crivo_tensorial_bridge/
	crivo_tensorial_bridge_log_beta.md
legacy/labs/crivo_tensorial_bridge/pesquisa/
	avancos.md
	diario.md
	direcoes.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/crivo_tensorial_bridge/pesquisa/lab/briefings/
	B-001-cun-enunciavel-omega-fiorilli-martin.md
	TEMPLATE-briefing.md
legacy/labs/crivo_tensorial_bridge/pesquisa/lab/notas/
	N-001-cun-enunciavel-omega-fiorilli-martin.md
	TEMPLATE-nota.md
legacy/labs/crivo_tensorial_bridge/pesquisa/lab/scratch/
	README.md
	ckpt_T001.json
	fm_2008.05837_extracao.txt
	s01_frenteB_nulo.py
	s02_tabelas.py
legacy/labs/crivo_tensorial_bridge/pesquisa/
	ledger.jsonl
legacy/labs/crivo_tensorial_bridge/pesquisa/propostas/
	CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md
	TEMPLATE-proposta.md
	fila.md
legacy/labs/curvas_elipticas_schoof/
	COMPILADO_DESCOBERTAS.md
	LOG_PESQUISA.md
	MOTOR_SEA_CM_KERNEL.md
	PREPRINT_CM_RESONANCE.tex
	PREPRINT_SCHOOF_M2.md
	R3_REVIEW.md
	README.md
	RELATORIO_FINAL_ECDLP_PATTERNS.md
	RESULTADOS.md
	RESUMO.md
	ROADMAP.md
	SINTESE_E_PROXIMOS_PASSOS.md
legacy/labs/curvas_elipticas_schoof/artigo/
	preprint_cm_resonance.pdf
	preprint_cm_resonance.tex
legacy/labs/curvas_elipticas_schoof/codigo/
	analise_profunda_engrenagem.js
	analise_turbulencia_cm.js
	analise_v4_regras.js
	ap_D7_0M.csv
	ap_D7_10M.csv
	ap_D7_1M.csv
	audit_report_R3.txt
	bench_deep.js
	bench_generic.cpp
	bitcoin_curve_primorial.js
	calibracao_carater_cubico.js
	calibracao_v2.js
	calibracao_v6_sinal.js
	carater_cubico_e_discriminantes.js
	carater_cubico_v3.js
	carater_cubico_v7.js
	carater_cubico_v8.js
	carater_cubico_v9.js
	cm_engine.cpp
	conjectura_ressonador.js
	correcao_e_funcao_L.js
	cubic_character.cpp
	cubic_diagnose.cpp
	cubic_diagnose2.cpp
	cubic_final.cpp
	cubic_jacobi.cpp
	debug_inv.cpp
	decodificador_sextuplo.js
	deep_generic.js
	deep_resonance.js
	diag_cubico.js
	eisenstein_v2_mod210.csv
	elkies_kernel.py
	elkies_only_check.py
	elkies_quick.py
	engrenagem_spoke.js
	fatoracao_hecke_eisenstein.py
	fatoracao_hecke_gauss.py
	formula_4p.js
	funcao_L.cpp
	funcao_L_output.txt
	funcao_L_v2.cpp
	gerador_ap.js
	hecke_ap.js
	investigacao_A_diferente.js
	m2_ec_detrended.cpp
	m2_ec_fast.cpp
	m2_ec_logdetrend.cpp
	m2_ec_logdetrend_scale10.cpp
	m2_ec_logdetrend_v2.cpp
	m2_ec_logdetrend_v3.cpp
	m2_ec_psiE.cpp
	m2_elliptic_grh.cpp
	m2_elliptic_grh.js
	m2_generic_results.txt
	m2_generic_run.cpp
	m2_logdetrend_results.txt
	m2_scale10_results.txt
	m2_schoof.cpp
	m2_schoof_results.txt
legacy/labs/curvas_elipticas_schoof/codigo/modpolys/
	phi_101.txt
	phi_103.txt
	phi_11.txt
	phi_13.txt
	phi_17.txt
	phi_19.txt
	phi_23.txt
	phi_29.txt
	phi_3.txt
	phi_31.txt
	phi_37.txt
	phi_41.txt
	phi_43.txt
	phi_47.txt
	phi_5.txt
	phi_53.txt
	phi_59.txt
	phi_61.txt
	phi_67.txt
	phi_7.txt
	phi_71.txt
	phi_73.txt
	phi_79.txt
	phi_83.txt
	phi_89.txt
	phi_97.txt
legacy/labs/curvas_elipticas_schoof/codigo/
	n1_ck_vs_bits.py
	n1b_mod2_deep.py
	n2_composition.py
	n2b_rational_degree.py
	n3_jacobian.py
	n3b_hamiltonian.py
	n3c_verify_invariant.py
	n4_multipoint.py
	n4b_verify_multipoint.py
	n4c_correct_invariant.py
	n5_padic.py
	n6_prime_structure.py
	n7_triple_slope.py
	n7b_verify_triple.py
	n9_spectral.py
	np_cm_transition.cpp
	prova_filtro_primorial.js
	quick_schoof_test.cpp
	ressonador_h_maior.js
	sato_tate.js
	schoof.js
	schoof_256.py
	schoof_audit.js
	schoof_bigint.py
	schoof_crossover.cpp
	schoof_fast.cpp
	schoof_flint.cpp
	schoof_gmp.cpp
	schoof_sea.cpp
	schoof_sea_v2.cpp
	schoof_sea_v3.cpp
	schoof_validate.cpp
	synthetic_st_control.cpp
	test_compile.cpp
	test_debug.cpp
	test_elkies.py
	test_schoof_cpp.cpp
	verificacao_eisenstein.js
	verificacao_eisenstein_mod210.csv
	verificacao_eisenstein_v2.js
	verificacao_v3_empirica.js
	verify_r09_wall_shuffle.js
	zeros_L.cpp
	zeros_LE.cpp
	zeros_LE_v10.cpp
	zeros_LE_v11.cpp
	zeros_LE_v12.cpp
	zeros_LE_v2.cpp
	zeros_LE_v3.cpp
	zeros_LE_v4.cpp
	zeros_LE_v5.cpp
	zeros_LE_v6.cpp
	zeros_LE_v7.cpp
	zeros_LE_v8.cpp
	zeros_LE_v9.cpp
legacy/labs/curvas_elipticas_schoof/dados/
	analise_ap_mod30.csv
	analise_v4_completa.csv
	ap_cache_cm_j0_b1.tsv
	ap_cache_cm_j0_b2.tsv
	ap_cache_cm_j1728.tsv
	ap_cache_generic_1_1.tsv
	ap_cache_generic_3_5.tsv
	ap_cache_lmfdb_12528a1.tsv
	ap_cache_secp256k1_cm.tsv
	ap_data_1M.csv
	assinatura_primorial_mod210.csv
	bitcoin_curve_mod30.csv
	carater_cubico_e_discriminantes.csv
	conjectura_ressonador.csv
	eisenstein_v2_mod210.csv
	engrenagem_spoke.csv
	funcao_L_dados.csv
	verificacao_eisenstein_mod210.csv
legacy/labs/curvas_elipticas_schoof/hipoteses/
	controle_cm_secp256k1_raw_primary_300k_2026-05-22.md
	controle_externo_generic_3_5_raw_primary_300k_2026-05-21.md
	criterio_familias_cm_j0_vs_j1728_raw_primary_2026-05-22.md
	criterio_secundario_cm_vs_nao_cm_raw_primary_2026-05-22.md
	matriz_comparativa_raw_primary_curvas_2026-05-22.md
	raw_logderivative_pre_registro_1M_R3_2026-05-21.md
	raw_logderivative_pre_registro_380k_2026-05-21.md
	raw_logderivative_pre_registro_500k_2026-05-21.md
	termo_archimedeano_gaussiano_logwindow_12528a1_beta.md
	zeros_LE_hipotese.md
legacy/labs/curvas_elipticas_schoof/pesquisa/
	avancos.md
	diario.md
	direcoes.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/
	B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md
	TEMPLATE-briefing.md
legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/
	N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md
	TEMPLATE-nota.md
legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/
	README.md
	ck_ap_D11_10000.json
	ck_ap_D11_100000.json
	ck_ap_D11_1000000.json
	ck_ap_D19_10000.json
	ck_ap_D19_100000.json
	ck_ap_D19_1000000.json
	ck_ap_D3_10000.json
	ck_ap_D3_100000.json
	ck_ap_D3_1000000.json
	ck_ap_D43_10000.json
	ck_ap_D43_100000.json
	ck_ap_D43_1000000.json
	ck_ap_D4_10000.json
	ck_ap_D4_100000.json
	ck_ap_D4_1000000.json
	ck_ap_D7_10000.json
	ck_ap_D7_100000.json
	ck_ap_D7_1000000.json
	ck_ap_D8_10000.json
	ck_ap_D8_100000.json
	ck_ap_D8_1000000.json
	ck_ap_GEN_1000000.json
	ck_diag_curvas.json
	ck_generica_1000000.json
	ck_groundtruth.json
	ck_manchete_1000000.json
	ck_nulo_D11_100000.json
	ck_nulo_D11_1000000.json
	ck_nulo_D19_100000.json
	ck_nulo_D19_1000000.json
	ck_nulo_D3_100000.json
	ck_nulo_D3_1000000.json
	ck_nulo_D43_100000.json
	ck_nulo_D43_1000000.json
	ck_nulo_D4_100000.json
	ck_nulo_D4_1000000.json
	ck_nulo_D7_100000.json
	ck_nulo_D7_1000000.json
	ck_nulo_D8_100000.json
	ck_nulo_D8_1000000.json
	ck_nulo_TODOS_100000.json
	ck_nulo_TODOS_1000000.json
	ck_predicao_item2.json
	lib_cm.js
	out_s3_1e5.txt
	out_s3_1e6.txt
	out_s4_1e6.txt
	s0_diag_curvas.js
	s1_ap_cm.js
	s2_predicao.js
	s3_nulo.js
	s4_generica.js
	s5_manchete.js
legacy/labs/curvas_elipticas_schoof/pesquisa/
	ledger.jsonl
legacy/labs/curvas_elipticas_schoof/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
legacy/labs/curvas_elipticas_schoof/resultados/
	R3_raw_logderivative_12528a1_1M_2026-05-21.md
	auditoria_m2_ec_2026-05-19.md
	auditoria_observavel_m2_ec_300k_2026-05-20.md
	bloqueio_performance_raw_primary_500k_380k_2026-05-21.md
	calibracao_metrica_synthetic_st_300k_2026-05-20.md
	controle_cm_secp256k1_raw_primary_300k_2026-05-22.md
	controle_externo_generic_3_5_raw_primary_300k_2026-05-21.md
	criterio_familias_cm_j0_vs_j1728_raw_primary_2026-05-22.md
	criterio_secundario_cm_vs_nao_cm_raw_primary_2026-05-22.md
	m2_12528a1_100k_calibrated_metric_output_2026-05-20.txt
	m2_12528a1_1M_raw_primary_output_2026-05-21.txt
	m2_12528a1_1M_raw_primary_rerun_output_2026-05-21.txt
	m2_12528a1_20k_debug_calibrated_output_2026-05-20.txt
	m2_12528a1_20k_raw_primary_cache_smoke_2026-05-21.txt
	m2_12528a1_300k_10windows_holdout_output_2026-05-18.txt
	m2_12528a1_300k_arch_calibrated_metric_output_2026-05-20.txt
	m2_12528a1_300k_arch_full_calibrated_metric_output_2026-05-20.txt
	m2_12528a1_300k_calibrated_metric_output_2026-05-20.txt
	m2_12528a1_300k_energy_normalized_output_2026-05-20.txt
	m2_12528a1_300k_fixed_alpha_output_2026-05-20.txt
	m2_12528a1_300k_gamma_envelope_output_2026-05-20.txt
	m2_12528a1_300k_global_local_output_2026-05-18.txt
	m2_12528a1_300k_holdout_output_2026-05-18.txt
	m2_12528a1_300k_local_sigma_blocks_output_2026-05-20.txt
	m2_12528a1_300k_log_detrend_output_2026-05-18.txt
	m2_12528a1_300k_logderivative_output_2026-05-19.txt
	m2_12528a1_300k_mellin_detrend_output_2026-05-19.txt
	m2_12528a1_300k_observable_audit_output_2026-05-20.txt
	m2_12528a1_300k_output_2026-05-18.txt
	m2_12528a1_300k_raw_vs_centered_audit_output_2026-05-20.txt
	m2_12528a1_300k_sigma_sweep_output_2026-05-20.txt
	m2_12528a1_300k_smooth_drift_diagnostics_output_2026-05-20.txt
	m2_12528a1_300k_smooth_explicit_output_2026-05-19.txt
	m2_12528a1_380k_raw_primary_cached_output_2026-05-21.txt
	m2_12528a1_380k_raw_primary_cached_rerun_output_2026-05-21.txt
	m2_12528a1_380k_raw_primary_output_2026-05-21.txt
	m2_12528a1_500k_raw_primary_cached_output_2026-05-21.txt
	m2_12528a1_500k_raw_primary_output_2026-05-21.txt
	m2_12528a1_research_1m_output_2026-05-18.txt
	m2_12528a1_smoke_global_local_output_2026-05-18.txt
	m2_12528a1_smoke_output_2026-05-18.txt
	m2_cm_j0_b1_300k_raw_primary_output_2026-05-22.txt
	m2_cm_j0_b2_300k_raw_primary_output_2026-05-22.txt
	m2_cm_j1728_300k_raw_primary_output_2026-05-22.txt
	m2_generic_1_1_300k_raw_primary_output_2026-05-22.txt
	m2_generic_3_5_300k_raw_primary_output_2026-05-21.txt
	m2_secp256k1_cm_300k_raw_primary_output_2026-05-22.txt
	matriz_comparativa_raw_primary_curvas_2026-05-22.md
	resultados_curve_profiles_2026-05-18.md
	resultados_m2_12528a1_10windows_holdout_300k_2026-05-18.md
	resultados_m2_12528a1_300k_2026-05-18.md
	resultados_m2_12528a1_arch_calibrated_metric_300k_2026-05-20.md
	resultados_m2_12528a1_arch_full_calibrated_metric_300k_2026-05-20.md
	resultados_m2_12528a1_calibrated_metric_300k_2026-05-20.md
	resultados_m2_12528a1_energy_normalized_300k_2026-05-20.md
	resultados_m2_12528a1_fixed_alpha_300k_2026-05-20.md
	resultados_m2_12528a1_gamma_envelope_300k_2026-05-20.md
	resultados_m2_12528a1_global_vs_local_300k_2026-05-18.md
	resultados_m2_12528a1_holdout_300k_2026-05-18.md
	resultados_m2_12528a1_local_sigma_blocks_300k_2026-05-20.md
	resultados_m2_12528a1_log_detrend_300k_2026-05-18.md
	resultados_m2_12528a1_logderivative_300k_2026-05-19.md
	resultados_m2_12528a1_mellin_detrend_300k_2026-05-19.md
	resultados_m2_12528a1_raw_vs_centered_audit_300k_2026-05-20.md
	resultados_m2_12528a1_research_1m_2026-05-18.md
	resultados_m2_12528a1_sigma_sweep_300k_2026-05-20.md
	resultados_m2_12528a1_smoke_2026-05-18.md
	resultados_m2_12528a1_smooth_drift_diagnostics_300k_2026-05-20.md
	resultados_m2_12528a1_smooth_explicit_300k_2026-05-19.md
	resultados_m2_ec_2026-05-14.md
	resultados_m2_ec_2026-05-16.md
	resultados_m2_ec_logdetrend_2026-05-17.md
	resultados_m2_ec_logdetrend_v2_2026-05-17.md
	resultados_np_cm_transition_2026-05-15.md
	resultados_raw_primary_380k_cache_checkpoint_2026-05-21.md
	resultados_raw_primary_500k_cached_2026-05-21.md
	resultados_schoof_256bit_secp256k1_2026-05-22.md
	secp256k1_flint_256bit.md
	synthetic_st_control_300k_20seeds_200spw_output_2026-05-20.txt
	synthetic_st_control_300k_20seeds_500spw_output_2026-05-20.txt
	synthetic_st_control_300k_20seeds_output_2026-05-20.txt
legacy/labs/curvas_elipticas_schoof/
	verify_r09_wall_resultado.md
legacy/labs/generalizacao_espectral_algebrica/
	01_hipotese_espectral_aneis.md
	LOG_PESQUISA.md
	README.md
legacy/labs/generalizacao_espectral_algebrica/codigo/
	test_espectral_gauss.py
legacy/labs/generalizacao_espectral_algebrica/pesquisa/
	avancos.md
	diario.md
	direcoes.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/generalizacao_espectral_algebrica/pesquisa/lab/briefings/
	TEMPLATE-briefing.md
legacy/labs/generalizacao_espectral_algebrica/pesquisa/lab/notas/
	TEMPLATE-nota.md
legacy/labs/generalizacao_espectral_algebrica/pesquisa/lab/scratch/
	README.md
legacy/labs/generalizacao_espectral_algebrica/pesquisa/
	ledger.jsonl
legacy/labs/generalizacao_espectral_algebrica/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
legacy/labs/generalizacao_ruido_central/
	01_modelo_ruido_k_central.md
	LOG_PESQUISA.md
	README.md
legacy/labs/generalizacao_ruido_central/pesquisa/
	avancos.md
	diario.md
	direcoes.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/generalizacao_ruido_central/pesquisa/lab/briefings/
	TEMPLATE-briefing.md
legacy/labs/generalizacao_ruido_central/pesquisa/lab/notas/
	TEMPLATE-nota.md
legacy/labs/generalizacao_ruido_central/pesquisa/lab/scratch/
	README.md
legacy/labs/generalizacao_ruido_central/pesquisa/
	ledger.jsonl
legacy/labs/generalizacao_ruido_central/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
legacy/labs/generalizacao_ruido_central/
	script_ruido_k_central.py
legacy/labs/inevitabilidade_estrutural_primos_ramsey/
	LOG.md
	LOG_HISTORICO.md
	LOG_PESQUISA.md
	README.md
legacy/labs/inevitabilidade_estrutural_primos_ramsey/codigo/
	exp01_clique_index_space.js
	exp02_tcg_vs_random_20seeds.js
	exp03_euler_product_dk.js
	exp04_null_grau_preservado.js
	exp05_pressao_exclusao.js
	exp06_deficit_triangulos.js
	exp06b_configmodel_denso.js
	exp07_beta_model_core.js
	exp08_colapso_grafonico.js
	exp09_paley_discriminante.js
	resultados_exp01.txt
legacy/labs/inevitabilidade_estrutural_primos_ramsey/
	compilado_literatura.md
legacy/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/
	H5_indexacao_combinadic_cliques.md
	H5b_null_grau_preservado_beta.md
	H5c_pressao_exclusao_colapso_beta.md
	H5d_deficit_limite_pontual_beta.md
	H5e_beta_model_core_beta.md
	H5f_colapso_grafonico_beta.md
	H5g_paley_discriminante_beta.md
	INDEX.md
legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/
	avancos.md
	diario.md
	direcoes-historico.md
	direcoes.md
	estado-historico.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/briefings/
	B-001-k4-duas-familias.md
	B-002-k4-duas-familias-com-orcamento.md
	B-003-curva-de-pressao-k5-e-controle-de-mistura.md
	B-004-heterogeneidade-vs-exclusao-e-segundo-null-do-TCG.md
	B-005-celula-por-construcao-e-calibracao-do-zero.md
	B-006-triagem-do-TCG-randomizar-a-aritmetica.md
	B-007-desconfundir-o-ensemble-F.md
	B-008-teto-de-literatura-do-denominador-e-braco-longo-condicional.md
	B-009-portao-de-literatura-e-alvo-de-mistura-convergido.md
	TEMPLATE-briefing.md
legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/
	N-001-k4-duas-familias-delta4.md
	N-002-controle-de-mistura-k5-e-segundo-null.md
	N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md
	N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md
	N-005-triagem-tcg-randomizar-aritmetica.md
	N-006-desconfundir-ensemble-F-degrau-M.md
	N-007-teto-de-literatura-do-denominador-arestas-proibidas.md
	N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md
	PP-001-pre-parecer-esboco-ipr-p-002.md
	TEMPLATE-nota.md
legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/scratch/
	B002-k4-tcg-paley.js
	B002-parcial.json
	B003-k5-e-controle-mistura.js
	B003-parcial.json
	B004-heterogeneidade-vs-exclusao.js
	B004-parcial.json
	B005-celula-por-construcao.js
	B005-parcial.json
	B006-parcial.json
	B006-sensibilidade-mediana.js
	B006-sensibilidade-mediana.json
	B006-triagem-incidencia.js
	B007-desconfundir-F.js
	B007-parcial.json
	B007-sensibilidade-mediana.js
	B007-sensibilidade-mediana.json
	B009-alvo-convergido.js
	B009-parcial.json
	README.md
legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/
	ledger.jsonl
legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
legacy/labs/inevitabilidade_estrutural_primos_ramsey/
	primos_ramsey_inevitabilidade_estrutural.md
legacy/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/
	INDEX.md
	exp02_tcg_vs_random_20seeds_resultado.json
	exp02_tcg_vs_random_20seeds_resultado.md
	exp03_euler_product_dk_resultado.md
	exp04_null_grau_preservado_resultado.json
	exp04_null_grau_preservado_resultado.md
	exp05_pressao_exclusao_resultado.json
	exp05_pressao_exclusao_resultado.md
	exp06_deficit_triangulos_resultado.json
	exp06_deficit_triangulos_resultado.md
	exp06b_configmodel_denso_resultado.json
	exp06b_configmodel_denso_resultado.md
	exp07_beta_model_core_resultado.json
	exp07_beta_model_core_resultado.md
	exp08_colapso_grafonico_resultado.json
	exp08_colapso_grafonico_resultado.md
	exp09_paley_discriminante_resultado.json
	exp09_paley_discriminante_resultado.md
legacy/labs/informacao_crivo_gaps/
	LOG_PESQUISA.md
legacy/labs/informacao_crivo_gaps/codigo/
	.gitkeep
	fronteira_lookup_spokebit.js
	teto_previsao_sem_crivo.js
	validacao_representacao_primorial.js
	varredura_y_B_excesso.js
legacy/labs/informacao_crivo_gaps/pesquisa/
	avancos.md
legacy/labs/informacao_crivo_gaps/pesquisa/dados/
	.gitkeep
legacy/labs/informacao_crivo_gaps/pesquisa/
	diario.md
	direcoes.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/
	B-001-precedencia-mask8-informacao-gaps.md
	B-002-hazard-informacional-proximo-primo.md
	B-003-e6-varredura-y-pipeline-original.md
	B-004-e7-primos-versus-p2.md
	B-005-ponte-fatoracao-um-sobre-log.md
	B-006-objeto-sobreviventes-residual-buchstab.md
	TEMPLATE-briefing.md
legacy/labs/informacao_crivo_gaps/pesquisa/lab/notas/
	N-001-precedencia-mask8-informacao-gaps.md
	N-002-hazard-informacional-proximo-primo.md
	N-003-e6-varredura-y-pipeline-original.md
	N-004-e7-primos-versus-p2.md
	N-005-ponte-fatoracao-um-sobre-log.md
	TEMPLATE-nota.md
legacy/labs/informacao_crivo_gaps/pesquisa/lab/scratch/
	README.md
	b002_hazard_runner.js
	b003_e6_original_y_sweep.py
	b003_e6_original_y_sweep_checkpoint.json
	b004_e7_prime_vs_p2.js
	b005_factorization_log_bridge.js
legacy/labs/informacao_crivo_gaps/pesquisa/
	ledger.jsonl
legacy/labs/informacao_crivo_gaps/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
legacy/labs/informacao_crivo_gaps/pesquisa/relatorios/
	.gitkeep
	b005_factorization_log_bridge_2026-08-03.json
	e7_prime_vs_p2_2026-08-02.json
	varredura_y_2026-08-02.txt
legacy/labs/informacao_crivo_gaps/pesquisa/vereditos/
	.gitkeep
legacy/labs/langlands_geometric_bridge/
	LOG_PESQUISA.md
	README.md
	gaitsgory_conexao.md
	impacto_gaitsgory_completo.md
legacy/labs/langlands_geometric_bridge/teorias/
	langlands_rosetta_stone.md
legacy/labs/mertens_oscilacao_segunda_ordem/
	.gitignore
	LOG_PESQUISA.md
	README.md
legacy/labs/mertens_oscilacao_segunda_ordem/codigo/
	pesquisa-ajustar-segunda-ordem.js
	pesquisa-analisar-sequencia.js
	pesquisa-ciclo.js
	pesquisa-confirmar-preditor.js
	pesquisa-exportar-sequencia.js
	pesquisa-gerar-nulos.js
	pesquisa-oraculo-exato.js
	pesquisa-veredito.js
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/
	README.md
	avancos.md
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/dados/
	confirmacao-P004-2026-07-26T01-10-37-041Z.json
	nulos-100000-2026-07-19T23-59-44-186Z.json
	nulos-20000-2026-07-19T15-47-01-641Z.json
	oraculo-100000-2026-07-19T23-59-44-866Z.json
	oraculo-1000000-2026-07-25T22-29-07-199Z.json
	oraculo-10000000-2026-07-26T00-45-09-496Z.json
	oraculo-20000-2026-07-19T15-46-54-905Z.json
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/
	diario.md
	direcoes-historico.md
	direcoes.md
	estado-historico.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/briefings/
	B-001-residuo-segunda-ordem.md
	B-002-oscilacao-e-erro-de-contagem.md
	B-003-null-de-contagem-casada-delta-mertens.md
	TEMPLATE-briefing.md
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/
	N-001-residuo-segunda-ordem.md
	N-002-oscilacao-e-erro-de-contagem.md
	TEMPLATE-nota.md
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/scratch/
	B001-explora.js
	B001-floaterror.js
	B002-preditores.js
	README.md
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/
	ledger.jsonl
	plano.md
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/
	P-001-expoente-residuo-absoluto.md
	P-002-expoente-residuo-absoluto-revisada.md
	P-003-erro-de-contagem-carrega-a-oscilacao.md
	P-004-erro-de-contagem-aninhado.md
	TEMPLATE-proposta.md
	fila.md
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/relatorios/
	analise-100000-2026-03-28T15-47-20-546Z.md
	analise-1000000-2026-03-28T15-47-55-130Z.md
	analise-1000000-2026-03-28T15-47-55-133Z.md
	nulos-100000-2026-07-19T23-59-44-186Z.md
	nulos-20000-2026-07-19T15-47-01-641Z.md
	oraculo-100000-2026-07-19T23-59-44-866Z.md
	oraculo-1000000-2026-07-25T22-29-07-199Z.md
	oraculo-10000000-2026-07-26T00-45-09-496Z.md
	oraculo-20000-2026-07-19T15-46-54-905Z.md
	segunda-ordem-1000000-2026-03-28T15-49-06-768Z.md
legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/vereditos/
	veredito-P-004-2026-07-26T01-12-03-054Z.json
	veredito-P-004-2026-07-26T01-12-03-054Z.md
legacy/labs/p007_lei_parabolica_r3/
	LOG_PESQUISA.md
	README.md
legacy/labs/p007_lei_parabolica_r3/codigo/
	24_ruido_multinomial_k.py
	24b_ruido_binomial_geral.py
	exp01_extrapolacao_ancorada.js
	exp02_convergencia_ancora.js
legacy/labs/p007_lei_parabolica_r3/pesquisa/
	avancos.md
	diario.md
	direcoes.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/p007_lei_parabolica_r3/pesquisa/lab/briefings/
	TEMPLATE-briefing.md
legacy/labs/p007_lei_parabolica_r3/pesquisa/lab/notas/
	TEMPLATE-nota.md
legacy/labs/p007_lei_parabolica_r3/pesquisa/lab/scratch/
	README.md
legacy/labs/p007_lei_parabolica_r3/pesquisa/
	ledger.jsonl
legacy/labs/p007_lei_parabolica_r3/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
legacy/labs/sato_tate_vertical_cliques/
	DOSSIE_C6.md
	LOG.md
	LOG_PESQUISA.md
	PLANEJAMENTO_EXTRACAO_MAXIMA.md
	README.md
	SCHEDULER_PESQUISA.md
	STATUS_GLOBAL_POS_512.md
legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/
	LOG.md
	README.md
	c6_paley_modular_report.md
legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/
	W3_sequence.py
	W3_subsets.json
	all_cached_eigenvalues.json
	all_modular_eigenvalues.json
	analyze_W3_sum.py
	analyze_cross_terms.py
	analyze_g2_regression.py
	analyze_weight3.py
	c4gamma_patterns.json
	c6_data.json
	c6_data_corrected.json
	c7_extended.json
	c7_extended_v2.json
	c7_full_analysis.json
	c7_full_data.json
	c7_genus2_data.json
	c7_genus2_full.json
	c7_independent_audit.py
	calculated_hyp_values.json
	check_T16383.py
	check_all_K.py
	check_correlations.py
	check_eta6.py
	check_genus2_sum.py
	check_inv.py
	check_rank.py
	classify_14factor.py
	classify_64_subsets.py
	classify_patterns.py
	classify_rich.py
	classify_rich_fixed.py
	compute_W3.py
	compute_all_hyp_functions.py
	compute_c7_extended.js
	compute_vertex_twisted.js
	confirm_mccarthy_relation.py
	correlate_W3_T6.py
	correlate_W3_a2.py
	correlate_twisted_eta6.py
	cross_terms_data.json
	cross_validate_modular.py
	debug_classification.py
	deep_regression.py
	direct_formula.py
	download_and_extract_all_eigenvalues.py
	download_and_extract_tex.py
	exact_formula.py
	exact_formula_v2.py
	exp01_c6_bruteforce.js
	exp01b_c6_corrected.js
	exp02_c6_regression.py
	exp03_c6_walsh_hadamard.js
	exp04_surface_traces.js
	exp05_c4gamma_decompose.js
	exp06_full_walsh_hadamard.js
	exp06b_extended.js
	exp06c_bigrun.js
	exp07_full_TS_save.js
	exp08_genus2_verify.js
	exp08b_genus2_fast.js
	exp09_genus2_a2.js
	exp09b_genus2_a2_fast.js
	exp09c_genus2_a2_more.js
	exp10_cross_terms.js
	exp11_wht_anatomy.py
	exp11b_analytic_orbits.py
	exp12_direct_invariants.js
	exp13_H_factorization.js
	exp14_R0_R1_factorization.js
	exp15_c7_computation.js
	exp16_w5_candidates.js
	exp16_w5_candidates.json
	exp16_wht5.js
	exp16_wht5_analyze.js
	exp16_wht5_extra.js
	exp16_wht5_final.js
	exp16_wht5_results.json
	exp16b_w5_regression.js
	exp16c_refine.js
	exp16d_full38.js
	exp16e_parsimonious.js
	exp16f_final.js
	exp17_orbital_sums.js
	exp17_orbital_sums.json
	exp17_test_g2_full.js
	exp17b_extend_and_analyze.js
	exp18_genus2_invariants.js
	exp18b_genus2_full.js
	exp19_extend_dataset.js
	exp20_wht4.js
	exp20_wht4_results.json
	exp21_extend_p3000.js
	exp22_quint_e2.js
	exp23_e3e4.js
	exp24_extend.js
	extract_labels.py
	fetch_arxiv_direct.py
	fetch_lmfdb.py
	find_2396.py
	find_K_formula.py
	find_abcd.py
	find_character_sums.py
	find_greene_definition.py
	find_missing_subsets.py
	find_qexp.py
	find_steps.py
	find_table_definitions.py
	fit_W3_sum.py
	fit_genus2_directly.py
	full_TS_data.json
	full_TS_data_extended.json
	full_wh_data.json
	full_wh_extended.json
	genus2_a2_data.json
	genus2_data.json
	genus2_extended.json
	get_all_W3.py
	get_modular_eigenvalues.py
	identify_W3.py
	inspect_W3_subsets.py
	inspect_c6_data.py
	inspect_c6_primes.py
	inspect_data_files.py
	inspect_extended_primes.py
	inspect_full_ts.py
	inspect_genus2.py
	inspect_genus2_extended.py
	inspect_hyp_values.py
	inspect_json_keys.py
	inspect_wht_bigrun.py
	list_all_newforms.py
	list_primes.py
	model_coefficients.json
	modular_eigenvalues.json
legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/paper_source/
	HypergeometricFunctionConnections.tex
	svmult.cls
legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/
	parse_16_3_c_a.py
	parse_20_3_d_a.py
	parse_24_3_h_a.py
	parse_27_3_b_a.py
	parse_32_3_d_a.py
	parse_8_3_d_a.py
	parse_all_cached_eigenvalues.py
	parse_eta_20_24.py
	parse_lmfdb.py
	parse_newform_page.py
	print_S10_definition.py
	print_failing_str.py
	print_genus2_details.py
	print_html_24_3_h_a.py
	print_html_newforms.py
	print_mFm_definition.py
	print_sequence.py
	query_lmfdb_api.py
	query_lmfdb_nf.py
	quick_regression.py
	run_c7_full_regression.py
	run_c7_js_regression.js
	search_24_3_h_a.py
	search_formulas.py
	search_genus.py
	search_hyp.py
	search_modular_mentions.py
	search_sums.py
	search_terms.py
	stepwise_selection.py
	stepwise_selection_hyp.py
	surface_regression.py
	surface_traces.json
	test_all_features_together.py
	test_all_modular_combinations.py
	test_cross_modular_regression.py
	test_gauss_hyp.py
	test_gauss_hyp_v2.py
	test_lmfdb_tables.py
	test_modular_relation.py
	test_moments.py
	test_regression_W3_modular.py
	topdown_formula.py
	verify_W3_exact.py
	view_20_eigenvalues.py
	view_raw_qexp.py
	w3_invariants_34primes.json
	weight3_invariant.json
	wht_bigrun.json
legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/
	generalizacao_ck.md
	grafos_curvas_primos.md
	hierarquia_clique_frobenius.md
legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/
	exp10_mod_traces.py
	exp10b_cf_dna.py
	exp11_telescopic.py
	exp11b_system.py
	exp12_formal_group.py
	exp13_padic.py
	exp14_abel_Qp.py
	exp15_five_directions.py
	exp16_mod3_deep.py
	exp16b_definitive.py
	exp17_wronskian_product.py
	exp17b_telescoping_verify.py
	exp18_sum_closed_form.py
	exp18b_final_analysis.py
	exp19_alternative_paths.py
	exp19b_deeper.py
	exp1_small_orbits.py
	exp2_recurrence_map.py
	exp3_division_polys.py
	exp4_sign_sequence.py
	exp5_deep_structure.py
	exp6_inversion_semaev.py
	exp7_secp256k1_structure.py
	exp8_primorial_wheel.py
	exp8b_primorial_correct.py
	exp8c_deep_primorial.py
	exp9_smoothness_index.py
	full_output.txt
	output.txt
legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/plots/
	combined_mod2.png
	exp2_recurrence_map.png
	orbit_p101.png
	orbit_p103.png
	orbit_p107.png
	orbit_p109.png
	orbit_p113.png
	orbit_p43.png
	orbit_p59.png
	orbit_p67.png
	orbit_p71.png
	orbit_p79.png
	orbit_p83.png
	orbit_p89.png
	orbit_p97.png
legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/plots_exp2/
	both_branches.png
	cobweb_p43.png
	cobweb_p67.png
	cobweb_p97.png
legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/
	w3_anatomy.md
	walkthrough.md
legacy/labs/sato_tate_vertical_cliques/pesquisa/
	avancos.md
	diario.md
	direcoes.md
	estado-historico.md
	estado-operacional.json
	estado.md
	hipoteses.md
legacy/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/
	B-001-normalizacao-v2-precedente-c075.md
	TEMPLATE-briefing.md
legacy/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/
	N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md
	TEMPLATE-nota.md
legacy/labs/sato_tate_vertical_cliques/pesquisa/lab/scratch/
	B001_cross_check_c075_vs_stv.js
	README.md
legacy/labs/sato_tate_vertical_cliques/pesquisa/
	ledger.jsonl
legacy/labs/sato_tate_vertical_cliques/pesquisa/propostas/
	TEMPLATE-proposta.md
	fila.md
legacy/labs/sato_tate_vertical_cliques/red_team/
	anomalia_mod7_red_team.md
	cancelamentos_residuais_t5_linear_red_team.md
	decomposicao_nucleos_x_par_grande_red_team.md
	gamma_srg_red_team.md
	identidades_residuais_srg_red_team.md
	metrica_mod7_t5_residual.md
	metrica_nao_t5_anomalia_mod7_v1.md
	normalizacao_c5_red_team.md
	normalizacao_s512_c3_gamma_red_team.md
	orbitas_anharmonicas_uv_par_grande_red_team.md
	orbitas_s3_uv_par_grande_red_team.md
	prova_local_r5_r4_red_team.md
	prova_r5_r4_legendre_red_team.md
	prova_somas_duplas_kernel_x_red_team.md
	red_team_cadeia_sumV_Qp_J.md
legacy/labs/sato_tate_vertical_cliques/referencias/
	AUDITORIA_ACESSO_DICKSON_1935_T_D.md
	AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md
	AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md
	AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md
	AUDITORIA_SELBERG_DIXON_LEMA_J.md
	BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md
	BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md
	BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md
	BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md
	BUSCA_FORMULA_K4_G2Q_2026-07-27.md
	BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md
	BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md
	BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md
	BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md
	CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md
	FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md
	FICHAMENTO_ESTADO_DA_ARTE.md
	FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md
	FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md
	INDEX.md
	PRECEDENCIA_C5_T5.md
	TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md
	TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md
	TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md
	TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
	TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md
	VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md
	bhowmik_barman_2022_peisert_complete_subgraphs_arxiv2205.03928.pdf
	bhowmik_barman_2023_cliques_orders_three_four_paley_type_arxiv2301.07021.pdf
	bringmann_kane_pujahari_2020_moments_trace_frobenius_arithmetic_progressions_arxiv2010.15325.pdf
	bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf
	brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf
	brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt
	buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf
	buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt
	cameron_goethals_seidel_1978_st_andrews_metadata.html
	carlitz_1956_number_solutions_particular_equation_finite_field.pdf
	carlitz_1956_number_solutions_particular_equation_finite_field.txt
legacy/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/
	carlitz_1956_page_01.png
	carlitz_1956_page_02.png
	carlitz_1956_page_03.png
	carlitz_1956_page_04.png
	carlitz_1956_page_05.png
legacy/labs/sato_tate_vertical_cliques/referencias/
	conrad_2014_quadratic_residue_patterns_modulo_prime.pdf
	conrad_2014_quadratic_residue_patterns_modulo_prime.txt
	dawsey_mccarthy_2020_formula_3_6_crop.png
	dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png
	dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf
	dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt
	dawsey_mccarthy_2020_p7_formula_3_6.png
	dawsey_mccarthy_2020_p7_formula_3_6_700dpi.png
	dawsey_mccarthy_2021_hypergeometric_functions_modular_forms_arxiv2101.06303.pdf
	evans_publications_ucsd_2026-07-23.html
	evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf
	evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt
	fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.pdf
	fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt
	greene_1987_hypergeometric_functions_finite_fields.pdf
	greene_1987_hypergeometric_functions_finite_fields.txt
	greene_1987_p83_corollary_3_14.png
	greene_1987_p84_theorem_3_15.png
	greene_1987_p90_theorem_4_9.png
	greene_1987_p97_theorem_4_37.png
	greene_1987_theorems_3_15_3_20-09.png
	greene_1987_theorems_3_15_3_20-10.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.txt
legacy/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_01.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_02.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_03.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_04.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_05.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_06.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_07.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_08.png
	katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_09.png
legacy/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_04.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_05.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_06.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_07.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_08.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_09.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_10.png
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_11.png
legacy/labs/sato_tate_vertical_cliques/referencias/
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf
	katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.txt
	kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf
	kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt
	kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf
	kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt
	kunisky_yu_2023_sos_lower_bound_paley_clique.pdf
	mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf
	mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.txt
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.txt
legacy/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_01.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_02.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_03.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_04.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_05.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_06.png
	parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_07.png
legacy/labs/sato_tate_vertical_cliques/referencias/
	pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf
	pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.txt
	reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf
	reichard_2014_srg_7_vertex_condition_arxiv1401.6816.txt
	yip_2020_clique_number_paley_prime_power_arxiv2004.01175.pdf
legacy/labs/sato_tate_vertical_cliques/resultados/
	ajuste_quinticas_tamanho48_remanescentes_c4_gamma.csv
	analise_classes_suporte_t5_linear.txt
	analise_defeito_r5_r4_por_razao_cruzada.txt
	analise_expansao_c3_gamma_monomios.txt
	analise_grupos_monomios_vs_t5.txt
	analise_kernel_quartico_legendre.txt
	analise_monomios_individuais_vs_t5.txt
	analise_monomios_pares_residuais.txt
	analise_orbitas_15_monomios_t5.txt
	analise_orbitas_21_corretivos.txt
	analise_orbitas_t5_vs_formula.txt
	auditoria_ND_para_identidade_transformada.txt
	auditoria_ST5_36_monomios.txt
	auditoria_acesso_dickson_1935_t_d.txt
	auditoria_agregada_10_50.txt
	auditoria_agregada_11.txt
	auditoria_agregada_12.txt
	auditoria_agregada_12_orbitas_risco.txt
	auditoria_agregada_20_40.txt
	auditoria_agregada_22.txt
	auditoria_agregada_30.txt
	auditoria_agregada_32.txt
	auditoria_agregada_41.txt
	auditoria_agregada_51.txt
	auditoria_agregada_l0_21_31.txt
	auditoria_agregada_saldo_v12.txt
	auditoria_agregada_triangulo_bordas.txt
	auditoria_agregados_corrigidos_triviais.txt
	auditoria_ajuste_quinticas_tamanho48_remanescentes_c4_gamma.txt
	auditoria_bloco_quadratico_total_c4_gamma.txt
	auditoria_bloco_quartico_total_c4_gamma.txt
	auditoria_bloco_sextico_total_c4_gamma.txt
	auditoria_busca_dickson_1935_cicotomia_ordem5.txt
	auditoria_busca_formula_k4_g2q.txt
	auditoria_busca_termos_sem_notacao_k4_g2q.txt
	auditoria_cadeia_global_512_residuais_fechados.txt
	auditoria_cancelamento_grau7_grau8_multi_primos.txt
	auditoria_cancelamento_grau8_cauda_p41.txt
	auditoria_classificacao_cubica_c4_gamma.txt
	auditoria_classificacao_quadratica_c4_gamma.txt
	auditoria_classificacao_quartica_c4_gamma.txt
	auditoria_classificacao_quintica_c4_gamma.txt
	auditoria_classificacao_setima_c4_gamma.txt
	auditoria_classificacao_sextica_c4_gamma.txt
	auditoria_congruencia_contagens_padroes_e7_e8.txt
	auditoria_consolidacao_diagnostico_setimo_por_tamanhos.txt
	auditoria_consolidacao_precedencia_k5_c3_t5.txt
	auditoria_constancia_orbital_p41_sem_baseline_grau7.txt
	auditoria_contabilidade_21_corretivos.txt
	auditoria_contrato_indices_xk_c6_w3.txt
	auditoria_definicao_3_10_U.txt
	auditoria_diagnostico_estrato_c4_zero_residuo_ge6.txt
	auditoria_diagnostico_quinticas_tamanho48_c4_gamma.txt
	auditoria_diagnostico_setimas_tamanho12_c4_gamma.txt
	auditoria_diagnostico_setimas_tamanho24_c4_gamma.txt
	auditoria_diagnostico_setimas_tamanho48_c4_gamma.txt
	auditoria_diagnostico_setimas_tamanho8_c4_gamma.txt
	auditoria_diagnostico_sexticas_pequenas_c4_gamma.txt
	auditoria_diagnostico_sexticas_tamanho12_c4_gamma.txt
	auditoria_diagnostico_sexticas_tamanho24_c4_gamma.txt
	auditoria_diagnostico_sexticas_tamanho48_c4_gamma.txt
	auditoria_falha_p41_sem_baseline_grau7.txt
	auditoria_fatores_finos_R_ge7.txt
	auditoria_fatores_residuo_ge3_c4_gamma.txt
	auditoria_fatores_residuo_ge4_c4_gamma.txt
	auditoria_fatores_residuo_ge5_c4_gamma.txt
	auditoria_fatores_residuo_ge6_c4_gamma.txt
	auditoria_fechamento_par_residual_grande.txt
	auditoria_fechamento_r5_r4_par_residual.txt
	auditoria_fibras_discriminante_AB.txt
	auditoria_formulas_cubicas_tamanho12_c4_gamma.txt
	auditoria_formulas_cubicas_tamanho24_c4_gamma.txt
	auditoria_formulas_cubicas_tamanho48_c4_gamma.txt
	auditoria_formulas_quadraticas_ancoradas_c4_gamma.txt
	auditoria_formulas_quadraticas_internas_c4_gamma.txt
	auditoria_formulas_quarticas_tamanho12_c4_gamma.txt
	auditoria_formulas_quarticas_tamanho24_c4_gamma.txt
	auditoria_formulas_quarticas_tamanho48_c4_gamma.txt
	auditoria_gates_c6_w3.txt
	auditoria_identidade_transformada_para_U.txt
	auditoria_incidencia_k5_fator_40.txt
	auditoria_incidencia_k6_fator_60.txt
	auditoria_k4_g2q_equivalencia_k5.txt
	auditoria_mapa_complemento_512_final.txt
	auditoria_mapa_complemento_512_v10.txt
	auditoria_mapa_complemento_512_v11.txt
	auditoria_mapa_complemento_512_v12.txt
	auditoria_mapa_complemento_512_v2.txt
	auditoria_mapa_complemento_512_v3.txt
	auditoria_mapa_complemento_512_v4.txt
	auditoria_mapa_complemento_512_v5.txt
	auditoria_mapa_complemento_512_v6.txt
	auditoria_mapa_complemento_512_v7.txt
	auditoria_mapa_complemento_512_v8.txt
	auditoria_mapa_complemento_512_v9.txt
	auditoria_mask511_completa.txt
	auditoria_metrica_nao_t5_anomalia_mod7.txt
	auditoria_momentos_lineares_av.txt
	auditoria_monomios_t5_g1_g2.txt
	auditoria_monomios_t5_g3.txt
	auditoria_normalizacao_externa_01ef.txt
	auditoria_normalizacao_global_s512_k5.txt
	auditoria_normalizacao_global_s512_k5_v2.txt
	auditoria_nucleo_excepcional_pesos_W_lambda.txt
	auditoria_nucleos_lineares_zero_par_grande.txt
	auditoria_nucleos_quadraticos_zero_par_grande.txt
	auditoria_nucleos_residuais_grau2_par_grande.txt
	auditoria_orbita_41_o01.txt
	auditoria_orbita_61_u_final.txt
	auditoria_orbita_quadratica_l0_o03.txt
	auditoria_orbitas_10_50_extremos.txt
	auditoria_orbitas_11_lineares.txt
	auditoria_orbitas_11_quadraticas.txt
	auditoria_orbitas_12_12p48.txt
	auditoria_orbitas_12_3p21.txt
	auditoria_orbitas_12p48_l0.txt
	auditoria_orbitas_20_40_12p48.txt
	auditoria_orbitas_20_40_quadraticas.txt
	auditoria_orbitas_22_12p48.txt
	auditoria_orbitas_22_lineares_finais.txt
	auditoria_orbitas_22_quadraticas.txt
	auditoria_orbitas_30_12p48.txt
	auditoria_orbitas_30_pequenas.txt
	auditoria_orbitas_32_6p42.txt
	auditoria_orbitas_32_menos24_menos12u.txt
	auditoria_orbitas_32_pequenas.txt
	auditoria_orbitas_40_3p21.txt
	auditoria_orbitas_41_lineares.txt
	auditoria_orbitas_41_menos24_menos12u.txt
	auditoria_orbitas_4_2_bloco_p7.txt
	auditoria_orbitas_4_2_polinomiais_restantes.txt
	auditoria_orbitas_4_2_u_restantes.txt
	auditoria_orbitas_51_6p42.txt
	auditoria_orbitas_51_menos12_menos6u.txt
	auditoria_orbitas_5_3_479_495.txt
	auditoria_orbitas_6p24_l0.txt
	auditoria_orbitas_6p42_l0.txt
	auditoria_orbitas_constantes_l0.txt
	auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.txt
	auditoria_orbitas_menos12_menos6u_triangulo_bordas.txt
	auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.txt
	auditoria_orbitas_polinomiais_saldo_v12.txt
	auditoria_orbitas_polinomiais_triangulo_bordas.txt
	auditoria_orbitas_unitarias_triangulo_bordas.txt
	auditoria_par_residual_pequeno_s4_s5.txt
	auditoria_pesos_W_lambda_cubico_representante.txt
	auditoria_pesos_W_lambda_outros_cubicos.txt
	auditoria_plano_precedencia_final_k5_c3_t5.txt
	auditoria_prefixo_cubico_c4_gamma.txt
	auditoria_prefixo_polinomial_c4_gamma.txt
	auditoria_prefixo_quartico_c4_gamma.txt
	auditoria_prefixo_quintico_c4_gamma.txt
	auditoria_primeiro_termo_constante_c4_gamma.txt
	auditoria_promocao_s512_c3_k5.txt
	auditoria_quinticas_tamanho12_c4_gamma.txt
	auditoria_quinticas_tamanho24_c4_gamma.txt
	auditoria_reparametrizacao_R_ge7_pmenos5.txt
	auditoria_s512_base_ciclotomica_ordem20.txt
	auditoria_saldo_v12_11_masks_formulas.txt
	auditoria_selberg_total_para_AB.txt
	auditoria_somas_duplas_kernel_x.txt
	auditoria_split_irred_selberg_j.txt
	auditoria_subtotal_cubico_fechado_c4_gamma.txt
	auditoria_subtotal_quartico_48_24_c4_gamma.txt
	auditoria_subtotal_quintico_48_24_12_c4_gamma.txt
	auditoria_subtotal_quintico_48_24_c4_gamma.txt
	auditoria_subtotal_quintico_tamanho48_c4_gamma.txt
	auditoria_subtotal_sextico_48_24_12_c4_gamma.txt
	auditoria_subtotal_sextico_48_24_c4_gamma.txt
	auditoria_subtotal_sextico_tamanho24_c4_gamma.txt
	auditoria_subtotal_sextico_tamanho48_c4_gamma.txt
	auditoria_termos_lineares_c4_gamma.txt
	auditoria_traco_quartico_pesos_W_lambda.txt
	auditoria_transcricao_dickson_1935_composite_e20.txt
	auditoria_transcricao_katre_rajwade_1985_ordem5.txt
	auditoria_varredura_citacoes_ablmp_k4_g2q.txt
	auditoria_vetor_dominante_sem_baseline_grau7.txt
	auditoria_vetores_recorrentes_sem_baseline_grau7.txt
	bloco_sextico_total_c4_gamma.csv
	cancelamento_grau7_grau8_multi_primos.csv
	cancelamento_por_grau_p41.csv
	checagem_A_nucleos_x_vs_u.txt
	classificacao_classes_suporte_t5_linear.txt
	classificacao_cubica_c4_gamma.csv
	classificacao_excecoes_agregados_e7.csv
	classificacao_excecoes_agregados_e7.txt
	classificacao_excecoes_agregados_e7_padroes.csv
	classificacao_quartica_c4_gamma.csv
	classificacao_quintica_c4_gamma.csv
	classificacao_setima_c4_gamma.csv
	classificacao_sextica_c4_gamma.csv
	componentes_soma_dupla_kernel_x.txt
	congruencia_contagens_padroes_e7_e8.csv
	consolidacao_diagnostico_setimo_por_tamanhos.csv
	constancia_orbital_p41_sem_baseline_grau7.csv
	contra_auditoria_p61_e7_e8.txt
	contra_auditoria_p61_e7_e8_padroes.csv
	decomposicao_nucleos_x_par_grande.txt
	detector_tautologia_w3.txt
	diagnostico_estrato_c4_zero_residuo_ge6.csv
	diagnostico_nucleos_residuais_grau34.txt
	diagnostico_quinticas_tamanho48_c4_gamma.csv
	diagnostico_setimas_tamanho12_c4_gamma.csv
	diagnostico_setimas_tamanho24_c4_gamma.csv
	diagnostico_setimas_tamanho48_c4_gamma.csv
	diagnostico_setimas_tamanho8_c4_gamma.csv
	diagnostico_sexticas_pequenas_c4_gamma.csv
	diagnostico_sexticas_tamanho12_c4_gamma.csv
	diagnostico_sexticas_tamanho24_c4_gamma.csv
	diagnostico_sexticas_tamanho48_c4_gamma.csv
	diagnostico_traco_cubico_representante_legendre.txt
	diagnostico_tracos_completos_grau34.txt
	e7_e8_por_padroes.csv
	estrutura_par_residual_grande_wedges_arvores.txt
	expansao_afim_par_grande_compacto.txt
	explicacao_elementar_e7_e8_por_padroes.txt
	explicacao_soma_positiva_produto_sinais.csv
	explicacao_soma_positiva_produto_sinais.txt
	extracao_carlitz_scan_pages.txt
	extracao_katre_rajwade_1985_scan_pages.txt
	extracao_katre_rajwade_1987_scan_pages.txt
	extracao_parnami_agrawal_rajwade_1982_scan_pages.txt
	falha_p41_por_familia_grau7.csv
	fatores_finos_R_ge7.csv
	fatores_residuo_ge3_c4_gamma.csv
	fatores_residuo_ge4_c4_gamma.csv
	fatores_residuo_ge5_c4_gamma.csv
	fatores_residuo_ge6_c4_gamma.csv
	formulas_quinticas_tamanho12_c4_gamma.csv
	formulas_quinticas_tamanho24_c4_gamma.csv
	granular_p97_estratos_sinais.csv
	granular_p97_estratos_sinais.txt
	identidade_linear_tipos_residuais_paley.txt
	mapa_estratos_nao_globais_s1_309.csv
	mapa_estratos_nao_globais_s1_309.txt
	mapa_maquinas_complemento_512.txt
	normalizacao_afim_par_grande_compacto.txt
	orbitas_anharmonicas_uv_par_grande.txt
	orbitas_pequenas_e_bloco_quintico_total_c4_gamma.csv
	orbitas_s3_uv_par_grande.txt
	parametrizacao_classe_razao_cruzada_r5_r4.txt
	parametrizacao_uv_par_grande_compacto.txt
	parametro_legendre_kernel_quartico.txt
	prefixo_cubico_c4_gamma.csv
	prefixo_polinomial_c4_gamma.csv
	prefixo_quartico_c4_gamma.csv
	prefixo_quintico_c4_gamma.csv
	produto_global_primeiro_c4_nao_zero.csv
	produto_global_primeiro_c4_nao_zero.txt
	red_team_cancelamentos_residuais_t5_linear.txt
	red_team_decomposicao_nucleos_x_par_grande.txt
	red_team_e7_e8_padroes_primos_maiores.csv
	red_team_e7_e8_padroes_primos_maiores.txt
	red_team_e7_e8_padroes_primos_maiores_resumo.csv
	red_team_gamma_srg.txt
	red_team_identidades_residuais_srg.txt
	red_team_mod7_t5_residual.txt
	red_team_normalizacao_c5.txt
	red_team_normalizacao_s512_c3_gamma.txt
	red_team_p41_orbitas_setimas_sem_baseline.csv
	red_team_p41_orbitas_setimas_sem_baseline.txt
	red_team_prova_local_r5_r4.txt
	red_team_prova_r5_r4_legendre.txt
	red_team_selberg_split_vs_full.txt
	reducao_nucleo_A_kernel_x.txt
	reducao_soma_dupla_lambda_quartica.txt
	reducao_tracos_nucleos_residuais_grau34.txt
	refino_assinatura_11.txt
	refino_assinatura_12.txt
	refino_assinatura_22.txt
	refino_assinatura_30.txt
	refino_assinatura_32.txt
	refino_assinatura_51.txt
	refino_bordas_puras_20_40.txt
	refino_extremos_10_50.txt
	refino_l0_assinatura_41.txt
	refino_l0_assinaturas_21_31.txt
	refino_orbitas_risco_complemento.txt
	refino_orbitas_triangulo_bordas.txt
	refino_saldo_v12_11_masks.txt
	reparametrizacao_R_ge7_pmenos5.csv
	soma_w_legendre_lambda.txt
	subtotal_quintico_48_24_12_c4_gamma.csv
	subtotal_quintico_48_24_c4_gamma.csv
	subtotal_quintico_tamanho48_c4_gamma.csv
	subtotal_sextico_48_24_12_c4_gamma.csv
	subtotal_sextico_48_24_c4_gamma.csv
	subtotal_sextico_tamanho24_c4_gamma.csv
	subtotal_sextico_tamanho48_c4_gamma.csv
	tabela_bruta_c4_gamma_k6.csv
	tabela_bruta_c4_gamma_k6.txt
	validacao_3f2_especial_sublema_U.txt
	validacao_3f2_sublema_U_v2.txt
	validacao_ND_legendre_transform.txt
	validacao_Qp_superficie_legendre.txt
	validacao_appell_para_greene_2f1.txt
	validacao_bloco_t5_assinaturas.txt
	validacao_bordas_diagonais_01ef_t5.txt
	validacao_c3_c4_character_expansion.txt
	validacao_c3_c4_character_sums.txt
	validacao_c3_gamma_ciclotomica.txt
	validacao_cancelamentos_residuais_paley.txt
	validacao_carlitz_1956_equacao_diagonal.txt
	validacao_classe_vertical_01ef.txt
	validacao_colisoes_3f2_U_fronteira.txt
	validacao_composicao_j_2u_end_to_end.txt
	validacao_conjugacao_termos_A.txt
	validacao_decomposicao_fase_UA.txt
	validacao_decomposicao_split_irred_selberg_j.txt
	validacao_dupla_contagem_t5_linear_tipos.txt
	validacao_eps_1981_k4_por_aresta.txt
	validacao_expansao_caracteres_t5_linear.txt
	validacao_expansao_ortogonal_sumVA.txt
	validacao_fibras_discriminante_selberg_ab.txt
	validacao_grupo_afim_15_monomios_t5.txt
	validacao_grupo_conjugacao_soma_A.txt
	validacao_identidade_j_2u.txt
	validacao_identidade_transformada_dixon_jacobi.txt
	validacao_involucao_soma_A.txt
	validacao_irregularidade_gamma_vs_kovacikova.txt
	validacao_j_quartic_jacobi.txt
	validacao_j_vs_phi2_p2.txt
	validacao_katre_rajwade_ordem4.txt
	validacao_kovacikova_parametros_paley.txt
	validacao_momento_cubico_global_VA.txt
	validacao_momentos_legendre_c5.txt
	validacao_normalizacao_jacobi_quartica_A_mod4.txt
	validacao_orbitas_3f2.txt
	validacao_orbitas_par_misto_MA.txt
	validacao_parametrizacao_trig_orbital_VA.txt
	validacao_parnami_aij_jacobi.txt
	validacao_perfil_valores_orbitas_A.txt
	validacao_ponte_quartica_global_j.txt
	validacao_red_team_ponte_global_j.txt
	validacao_red_team_soma_A_nao_esparsa.txt
	validacao_reducao_afim_01ef_t5.txt
	validacao_reducao_afim_s4_s5.txt
	validacao_reducao_multiplicativa_Ht.txt
	validacao_reducao_torica_sumVA.txt
	validacao_reducao_total_selberg_por_ab.txt
	validacao_reflexao_gauss_mixed_pair_UA.txt
	validacao_reparam_appell_sublema_U.txt
	validacao_reparam_orbita_corretiva_1.txt
	validacao_reparam_orbita_corretiva_2.txt
	validacao_reparam_orbita_corretiva_3.txt
	validacao_reparam_orbita_corretiva_4.txt
	validacao_reparam_orbita_corretiva_5.txt
	validacao_rota_dixon_3f2_U.txt
	validacao_rota_fourier_ponte_j.txt
	validacao_rrrrr_vs_k5.txt
	validacao_simplificacao_UA_por_gauss.txt
	validacao_sublema_excepcionais_T1_Tchi.txt
	validacao_sublema_selberg_dixon_j.txt
	validacao_transformacao_linear_kovacikova_paley.txt
	validacao_unidade_fase_ReTA.txt
	vetor_dominante_sem_baseline_grau7.csv
	vetores_recorrentes_sem_baseline_grau7.csv
legacy/labs/sato_tate_vertical_cliques/teorias/
	ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md
	analise_pares_residuais_character_sums_v1_beta.md
	auditoria_ND_para_identidade_transformada_v1.md
	auditoria_agregados_corrigidos_triviais_v1.md
	auditoria_beta_fronteira_degenerada_3f2_U_v1.md
	auditoria_beta_rota_dixon_greene_v1.md
	auditoria_cancelamento_grau7_grau8_multi_primos_v1.md
	auditoria_cancelamento_grau8_cauda_p41_v1.md
	auditoria_congruencia_contagens_padroes_e7_e8_v1.md
	auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md
	auditoria_falha_p41_sem_baseline_grau7_v1.md
	auditoria_fibras_discriminante_AB_v1.md
	auditoria_identidade_transformada_para_U_v1.md
	auditoria_independente_definicao_3_10_U_v1.md
	auditoria_promocao_s512_c3_k5_v1.md
	auditoria_selberg_total_para_AB_v1.md
	auditoria_split_irred_selberg_j_v1.md
	auditoria_vetor_dominante_sem_baseline_grau7_v1.md
	auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md
	bloco_quadratico_total_c4_gamma_v1.md
	bloco_quartico_total_c4_gamma_v1.md
	bloco_sextico_total_c4_gamma_v1.md
	cadeia_global_512_residuais_fechados_v1.md
	cancelamentos_residuais_paley_v1_beta.md
	classe_vertical_01ef_v1_beta.md
	classes_suporte_t5_linear_v1_beta.md
	classificacao_classes_suporte_t5_linear_v1_beta.md
	classificacao_cubica_c4_gamma_v1.md
	classificacao_excecoes_agregados_e7_v1.md
	classificacao_quadratica_c4_gamma_v1.md
	classificacao_quartica_c4_gamma_v1.md
	classificacao_quintica_c4_gamma_v1.md
	classificacao_setima_c4_gamma_v1.md
	classificacao_sextica_c4_gamma_v1.md
	consolidacao_diagnostico_setimo_por_tamanhos_v1.md
	consolidacao_fechamento_512_masks_v1.md
	contra_auditoria_p61_e7_e8_v1.md
	contrato_indices_xk_c6_w3_v1.md
	decomposicao_nucleos_x_par_grande_v1_beta.md
	defeito_r5_r4_razao_cruzada_v1_beta.md
	derivacao_c3_gamma_ciclotomica_v1_beta.md
	diagnostico_estrato_c4_zero_residuo_ge6_v1.md
	diagnostico_nucleos_residuais_grau34_v1_beta.md
	diagnostico_quinticas_tamanho48_c4_gamma_v1.md
	diagnostico_setimas_tamanho12_c4_gamma_v1.md
	diagnostico_setimas_tamanho24_c4_gamma_v1.md
	diagnostico_setimas_tamanho48_c4_gamma_v1.md
	diagnostico_setimas_tamanho8_c4_gamma_v1.md
	diagnostico_sexticas_pequenas_c4_gamma_v1.md
	diagnostico_sexticas_tamanho12_c4_gamma_v1.md
	diagnostico_sexticas_tamanho24_c4_gamma_v1.md
	diagnostico_sexticas_tamanho48_c4_gamma_v1.md
	diagnostico_traco_cubico_representante_legendre_v1_beta.md
	diagnostico_tracos_completos_grau34_v1_beta.md
	dupla_contagem_t5_linear_tipos_v1_beta.md
	estrutura_par_residual_grande_wedges_arvores_v1_beta.md
	expansao_afim_par_grande_compacto_v1_beta.md
	expansao_caracteres_t5_linear_v1_beta.md
	explicacao_elementar_e7_e8_por_padroes_v1.md
	explicacao_soma_positiva_produto_sinais_v1.md
	fatores_finos_R_ge7_c4_gamma_v1.md
	fatores_residuo_ge3_c4_gamma_v1.md
	fatores_residuo_ge4_c4_gamma_v1.md
	fatores_residuo_ge5_c4_gamma_v1.md
	fatores_residuo_ge6_c4_gamma_v1.md
	formulas_cubicas_tamanho12_c4_gamma_v1.md
	formulas_cubicas_tamanho24_c4_gamma_v1.md
	formulas_cubicas_tamanho48_c4_gamma_v1.md
	formulas_quadraticas_ancoradas_c4_gamma_v1.md
	formulas_quadraticas_internas_c4_gamma_v1.md
	formulas_quarticas_tamanho12_c4_gamma_v1.md
	formulas_quarticas_tamanho24_c4_gamma_v1.md
	formulas_quarticas_tamanho48_c4_gamma_v1.md
	formulas_quinticas_tamanho12_c4_gamma_v1.md
	formulas_quinticas_tamanho24_c4_gamma_v1.md
	gates_c6_w3_v1.md
	granular_p97_estratos_sinais_v1.md
	identidade_linear_tipos_residuais_paley_v1_beta.md
	irregularidade_gamma_kovacikova_v1_beta.md
	kernel_quartico_legendre_v1_beta.md
	mapa_complemento_512_masks_final_v1.md
	mapa_complemento_512_masks_v10_beta.md
	mapa_complemento_512_masks_v11_beta.md
	mapa_complemento_512_masks_v12_beta.md
	mapa_complemento_512_masks_v1_beta.md
	mapa_complemento_512_masks_v2_beta.md
	mapa_complemento_512_masks_v3_beta.md
	mapa_complemento_512_masks_v4_beta.md
	mapa_complemento_512_masks_v5_beta.md
	mapa_complemento_512_masks_v6_beta.md
	mapa_complemento_512_masks_v7_beta.md
	mapa_complemento_512_masks_v8_beta.md
	mapa_complemento_512_masks_v9_beta.md
	mapa_estratos_nao_globais_s1_309_v1.md
	mapa_rrrrr_vs_k5_v1_beta.md
	normalizacao_afim_par_grande_compacto_v1_beta.md
	normalizacao_global_s512_c3_gamma_k5_v1.md
	normalizacao_global_s512_c3_gamma_k5_v2.md
	orbitas_3f2_mapa_v1_beta.md
	orbitas_anharmonicas_uv_par_grande_v1_beta.md
	orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md
	orbitas_pequenas_e_bloco_quintico_total_c4_gamma_v1.md
	orbitas_s3_uv_par_grande_v1_beta.md
	par_residual_pequeno_s4_s5_v1_beta.md
	parametrizacao_classe_razao_cruzada_r5_r4_v1_beta.md
	parametrizacao_uv_par_grande_compacto_v1_beta.md
	parametro_legendre_kernel_quartico_v1_beta.md
	parametros_kovacikova_paley_v1_beta.md
	pivot_e7_produto_global_pos_p97_v1.md
	ponte_legendre_cliques_v1_beta.md
	prefixo_cubico_c4_gamma_v1.md
	prefixo_polinomial_c4_gamma_v1.md
	prefixo_quartico_c4_gamma_v1.md
	prefixo_quintico_c4_gamma_v1.md
	preparacao_c6_w3_bloqueada.md
	primeiro_termo_constante_c4_gamma_v1.md
	produto_global_primeiro_c4_nao_zero_v1.md
	prova_3f2_sublema_U_v2.md
	prova_ND_para_identidade_transformada_v1.md
	prova_ST5_36_monomios_v1.md
	prova_agregada_10_50_v1.md
	prova_agregada_11_v1.md
	prova_agregada_12_orbitas_risco_v1.md
	prova_agregada_12_v1.md
	prova_agregada_20_40_v1.md
	prova_agregada_22_v1.md
	prova_agregada_30_v1.md
	prova_agregada_32_v1.md
	prova_agregada_41_v1.md
	prova_agregada_51_v1.md
	prova_agregada_l0_21_31_v1.md
	prova_agregada_saldo_v12_v1.md
	prova_agregada_triangulo_bordas_v1.md
	prova_beta_3f2_especial_sublema_U_v1.md
	prova_beta_3f2_sublema_U_v2.md
	prova_beta_ND_legendre_v1.md
	prova_beta_appell_para_greene_2f1_v1.md
	prova_beta_avaliacao_total_selberg_j_v1.md
	prova_beta_fibras_discriminante_selberg_j_v1.md
	prova_beta_identidade_transformada_dixon_jacobi_v1.md
	prova_beta_j_2u.md
	prova_beta_lema_global_selberg_dixon_j_v1.md
	prova_beta_orbitas_corretivas_c3_gamma.md
	prova_beta_reparam_appell_sublema_U_v1.md
	prova_beta_split_selberg_j_v1.md
	prova_composicao_j_2u_v1.md
	prova_fechamento_par_residual_grande_v1.md
	prova_fibras_discriminante_AB_v1.md
	prova_formal_beta_j_2u_v1.md
	prova_identidade_transformada_para_U_v1.md
	prova_incidencia_k5_fator_40_v1.md
	prova_incidencia_k6_fator_60_v1.md
	prova_mask511_completa_v1.md
	prova_momentos_lineares_av_v1.md
	prova_monomios_t5_g1_g2_v1.md
	prova_monomios_t5_g3_v1.md
	prova_normalizacao_externa_01ef_v1.md
	prova_nucleo_A_kernel_x_v1.md
	prova_nucleo_excepcional_pesos_W_lambda_v1.md
	prova_nucleos_lineares_zero_par_grande_v1.md
	prova_nucleos_quadraticos_zero_par_grande_v1.md
	prova_nucleos_residuais_grau2_par_grande_v1.md
	prova_orbita_41_o01_v1.md
	prova_orbita_61_u_final_v1.md
	prova_orbita_quadratica_l0_o03_v1.md
	prova_orbitas_10_50_extremos_v1.md
	prova_orbitas_11_lineares_v1.md
	prova_orbitas_11_quadraticas_v1.md
	prova_orbitas_12_12p48_v1.md
	prova_orbitas_12_3p21_v1.md
	prova_orbitas_12p48_l0_v1.md
	prova_orbitas_20_40_12p48_v1.md
	prova_orbitas_20_40_quadraticas_v1.md
	prova_orbitas_22_12p48_v1.md
	prova_orbitas_22_lineares_finais_v1.md
	prova_orbitas_22_quadraticas_v1.md
	prova_orbitas_30_12p48_v1.md
	prova_orbitas_30_pequenas_v1.md
	prova_orbitas_32_6p42_v1.md
	prova_orbitas_32_menos24_menos12u_v1.md
	prova_orbitas_32_pequenas_v1.md
	prova_orbitas_40_3p21_v1.md
	prova_orbitas_41_lineares_v1.md
	prova_orbitas_41_menos24_menos12u_v1.md
	prova_orbitas_4_2_bloco_p7_v1.md
	prova_orbitas_4_2_polinomiais_restantes_v1.md
	prova_orbitas_4_2_u_restantes_v1.md
	prova_orbitas_51_6p42_v1.md
	prova_orbitas_51_menos12_menos6u_v1.md
	prova_orbitas_5_3_479_495_v1.md
	prova_orbitas_6p24_l0_v1.md
	prova_orbitas_6p42_l0_v1.md
	prova_orbitas_constantes_l0_v1.md
	prova_orbitas_corretivas_21_v1.md
	prova_orbitas_menos12_menos6u_triangulo_bordas_v1.md
	prova_orbitas_polinomiais_saldo_v12_v1.md
	prova_orbitas_polinomiais_triangulo_bordas_v1.md
	prova_orbitas_unitarias_triangulo_bordas_v1.md
	prova_pesos_W_lambda_cubico_representante_v1.md
	prova_pesos_W_lambda_outros_cubicos_v1.md
	prova_r5_r4_via_legendre_lambda_v1.md
	prova_r5_r4_via_legendre_lambda_v1_beta.md
	prova_selberg_total_para_AB_v1.md
	prova_somas_duplas_kernel_x_v1_beta.md
	prova_split_irred_selberg_j_v1.md
	prova_sublema_01ef_t5_v1.md
	prova_traco_quartico_pesos_W_lambda_v1.md
	red_team_base_ciclotomica_ordem20_s512_v1_beta.md
	red_team_decomposicao_nucleos_x_par_grande_v1_beta.md
	red_team_e7_e8_padroes_primos_maiores_v1.md
	red_team_p41_orbitas_setimas_sem_baseline_v1.md
	reducao_afim_s4_s5_v1_beta.md
	reducao_nucleo_A_kernel_x_v1_beta.md
	reducao_soma_dupla_lambda_quartica_v1_beta.md
	reducao_tracos_nucleos_residuais_grau34_v1_beta.md
	refino_assinatura_11_v1_beta.md
	refino_assinatura_12_v1_beta.md
	refino_assinatura_22_v1_beta.md
	refino_assinatura_30_v1_beta.md
	refino_assinatura_32_v1_beta.md
	refino_assinatura_51_v1_beta.md
	refino_bordas_puras_20_40_v1_beta.md
	refino_extremos_10_50_v1_beta.md
	refino_l0_assinatura_41_v1_beta.md
	refino_l0_assinaturas_21_31_v1_beta.md
	refino_orbitas_risco_complemento_v1_beta.md
	refino_orbitas_triangulo_bordas_v1_beta.md
	refino_saldo_v12_11_masks_v1_beta.md
	reparametrizacao_R_ge7_pmenos5_v1.md
	soma_w_legendre_lambda_v1_beta.md
	subtotal_cubico_fechado_c4_gamma_v1.md
	subtotal_quartico_48_24_c4_gamma_v1.md
	subtotal_quintico_48_24_12_c4_gamma_v1.md
	subtotal_quintico_48_24_c4_gamma_v1.md
	subtotal_quintico_tamanho48_c4_gamma_v1.md
	subtotal_sextico_48_24_12_c4_gamma_v1.md
	subtotal_sextico_48_24_c4_gamma_v1.md
	subtotal_sextico_tamanho24_c4_gamma_v1.md
	subtotal_sextico_tamanho48_c4_gamma_v1.md
	tabela_bruta_c4_gamma_k6_v1.md
	tabela_camadas_srg_eps_brouwer_lab_v1_beta.md
	termos_lineares_c4_gamma_v1.md
	transformacao_linear_kovacikova_paley_v1_beta.md
legacy/labs/sato_tate_vertical_cliques/validacoes/
	ajuste_quinticas_tamanho48_remanescentes_c4_gamma.py
	analise_classes_suporte_t5_linear.py
	analise_defeito_r5_r4_por_razao_cruzada.py
	analise_expansao_c3_gamma_monomios.py
	analise_grupos_monomios_vs_t5.py
	analise_kernel_quartico_legendre.py
	analise_monomios_individuais_vs_t5.py
	analise_monomios_pares_residuais.py
	analise_orbitas_15_monomios_t5.py
	analise_orbitas_21_corretivos.py
	analise_orbitas_t5_vs_formula.py
	auditoria_ND_para_identidade_transformada.py
	auditoria_ST5_36_monomios.py
	auditoria_acesso_dickson_1935_t_d.py
	auditoria_agregada_10_50.py
	auditoria_agregada_11.py
	auditoria_agregada_12.py
	auditoria_agregada_12_orbitas_risco.py
	auditoria_agregada_20_40.py
	auditoria_agregada_22.py
	auditoria_agregada_30.py
	auditoria_agregada_32.py
	auditoria_agregada_41.py
	auditoria_agregada_51.py
	auditoria_agregada_l0_21_31.py
	auditoria_agregada_saldo_v12.py
	auditoria_agregada_triangulo_bordas.py
	auditoria_agregados_corrigidos_triviais.py
	auditoria_bloco_quadratico_total_c4_gamma.py
	auditoria_bloco_quartico_total_c4_gamma.py
	auditoria_bloco_sextico_total_c4_gamma.py
	auditoria_busca_dickson_1935_cicotomia_ordem5.py
	auditoria_busca_formula_k4_g2q.py
	auditoria_busca_termos_sem_notacao_k4_g2q.py
	auditoria_cadeia_global_512_residuais_fechados.py
	auditoria_cancelamento_grau7_grau8_multi_primos.py
	auditoria_cancelamento_grau8_cauda_p41.py
	auditoria_classificacao_cubica_c4_gamma.py
	auditoria_classificacao_quadratica_c4_gamma.py
	auditoria_classificacao_quartica_c4_gamma.py
	auditoria_classificacao_quintica_c4_gamma.py
	auditoria_classificacao_setima_c4_gamma.py
	auditoria_classificacao_sextica_c4_gamma.py
	auditoria_congruencia_contagens_padroes_e7_e8.py
	auditoria_consolidacao_precedencia_k5_c3_t5.py
	auditoria_constancia_orbital_p41_sem_baseline_grau7.py
	auditoria_contabilidade_21_corretivos.py
	auditoria_contrato_indices_xk_c6_w3.py
	auditoria_definicao_3_10_U.py
	auditoria_falha_p41_sem_baseline_grau7.py
	auditoria_fatores_finos_R_ge7.py
	auditoria_fatores_residuo_ge3_c4_gamma.py
	auditoria_fatores_residuo_ge4_c4_gamma.py
	auditoria_fatores_residuo_ge5_c4_gamma.py
	auditoria_fatores_residuo_ge6_c4_gamma.py
	auditoria_fechamento_par_residual_grande.py
	auditoria_fechamento_r5_r4_par_residual.py
	auditoria_fibras_discriminante_AB.py
	auditoria_formulas_cubicas_tamanho12_c4_gamma.py
	auditoria_formulas_cubicas_tamanho24_c4_gamma.py
	auditoria_formulas_cubicas_tamanho48_c4_gamma.py
	auditoria_formulas_quadraticas_ancoradas_c4_gamma.py
	auditoria_formulas_quadraticas_internas_c4_gamma.py
	auditoria_formulas_quarticas_tamanho12_c4_gamma.py
	auditoria_formulas_quarticas_tamanho24_c4_gamma.py
	auditoria_formulas_quarticas_tamanho48_c4_gamma.py
	auditoria_gates_c6_w3.py
	auditoria_identidade_transformada_para_U.py
	auditoria_incidencia_k5_fator_40.py
	auditoria_incidencia_k6_fator_60.py
	auditoria_k4_g2q_equivalencia_k5.py
	auditoria_mapa_complemento_512_final.py
	auditoria_mapa_complemento_512_v10.py
	auditoria_mapa_complemento_512_v11.py
	auditoria_mapa_complemento_512_v12.py
	auditoria_mapa_complemento_512_v2.py
	auditoria_mapa_complemento_512_v3.py
	auditoria_mapa_complemento_512_v4.py
	auditoria_mapa_complemento_512_v5.py
	auditoria_mapa_complemento_512_v6.py
	auditoria_mapa_complemento_512_v7.py
	auditoria_mapa_complemento_512_v8.py
	auditoria_mapa_complemento_512_v9.py
	auditoria_mask511_completa.py
	auditoria_metrica_nao_t5_anomalia_mod7.py
	auditoria_momentos_lineares_av.py
	auditoria_monomios_t5_g1_g2.py
	auditoria_monomios_t5_g3.py
	auditoria_normalizacao_externa_01ef.py
	auditoria_normalizacao_global_s512_k5.py
	auditoria_normalizacao_global_s512_k5_v2.py
	auditoria_nucleo_excepcional_pesos_W_lambda.py
	auditoria_nucleos_lineares_zero_par_grande.py
	auditoria_nucleos_quadraticos_zero_par_grande.py
	auditoria_nucleos_residuais_grau2_par_grande.py
	auditoria_orbita_41_o01.py
	auditoria_orbita_61_u_final.py
	auditoria_orbita_quadratica_l0_o03.py
	auditoria_orbitas_10_50_extremos.py
	auditoria_orbitas_11_lineares.py
	auditoria_orbitas_11_quadraticas.py
	auditoria_orbitas_12_12p48.py
	auditoria_orbitas_12_3p21.py
	auditoria_orbitas_12p48_l0.py
	auditoria_orbitas_20_40_12p48.py
	auditoria_orbitas_20_40_quadraticas.py
	auditoria_orbitas_22_12p48.py
	auditoria_orbitas_22_lineares_finais.py
	auditoria_orbitas_22_quadraticas.py
	auditoria_orbitas_30_12p48.py
	auditoria_orbitas_30_pequenas.py
	auditoria_orbitas_32_6p42.py
	auditoria_orbitas_32_menos24_menos12u.py
	auditoria_orbitas_32_pequenas.py
	auditoria_orbitas_40_3p21.py
	auditoria_orbitas_41_lineares.py
	auditoria_orbitas_41_menos24_menos12u.py
	auditoria_orbitas_4_2_bloco_p7.py
	auditoria_orbitas_4_2_polinomiais_restantes.py
	auditoria_orbitas_4_2_u_restantes.py
	auditoria_orbitas_51_6p42.py
	auditoria_orbitas_51_menos12_menos6u.py
	auditoria_orbitas_5_3_479_495.py
	auditoria_orbitas_6p24_l0.py
	auditoria_orbitas_6p42_l0.py
	auditoria_orbitas_constantes_l0.py
	auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.py
	auditoria_orbitas_menos12_menos6u_triangulo_bordas.py
	auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.py
	auditoria_orbitas_polinomiais_saldo_v12.py
	auditoria_orbitas_polinomiais_triangulo_bordas.py
	auditoria_orbitas_unitarias_triangulo_bordas.py
	auditoria_par_residual_pequeno_s4_s5.py
	auditoria_pesos_W_lambda_cubico_representante.py
	auditoria_pesos_W_lambda_outros_cubicos.py
	auditoria_plano_precedencia_final_k5_c3_t5.py
	auditoria_prefixo_cubico_c4_gamma.py
	auditoria_prefixo_polinomial_c4_gamma.py
	auditoria_prefixo_quartico_c4_gamma.py
	auditoria_prefixo_quintico_c4_gamma.py
	auditoria_primeiro_termo_constante_c4_gamma.py
	auditoria_promocao_s512_c3_k5.py
	auditoria_quinticas_tamanho12_c4_gamma.py
	auditoria_quinticas_tamanho24_c4_gamma.py
	auditoria_reparametrizacao_R_ge7_pmenos5.py
	auditoria_s512_base_ciclotomica_ordem20.py
	auditoria_saldo_v12_11_masks_formulas.py
	auditoria_selberg_total_para_AB.py
	auditoria_somas_duplas_kernel_x.py
	auditoria_split_irred_selberg_j.py
	auditoria_subtotal_cubico_fechado_c4_gamma.py
	auditoria_subtotal_quartico_48_24_c4_gamma.py
	auditoria_subtotal_quintico_48_24_12_c4_gamma.py
	auditoria_subtotal_quintico_48_24_c4_gamma.py
	auditoria_subtotal_quintico_tamanho48_c4_gamma.py
	auditoria_subtotal_sextico_48_24_12_c4_gamma.py
	auditoria_subtotal_sextico_48_24_c4_gamma.py
	auditoria_subtotal_sextico_tamanho24_c4_gamma.py
	auditoria_subtotal_sextico_tamanho48_c4_gamma.py
	auditoria_tautologia_c6_resultado.md
	auditoria_termos_lineares_c4_gamma.py
	auditoria_traco_quartico_pesos_W_lambda.py
	auditoria_transcricao_dickson_1935_composite_e20.py
	auditoria_transcricao_katre_rajwade_1985_ordem5.py
	auditoria_varredura_citacoes_ablmp_k4_g2q.py
	auditoria_vetor_dominante_sem_baseline_grau7.py
	auditoria_vetores_recorrentes_sem_baseline_grau7.py
	checagem_A_nucleos_x_vs_u.py
	classificacao_classes_suporte_t5_linear.py
	classificacao_excecoes_agregados_e7.py
	componentes_soma_dupla_kernel_x.py
	consolidacao_diagnostico_setimo_por_tamanhos.py
	contra_auditoria_p61_e7_e8.py
	decomposicao_nucleos_x_par_grande.py
	detector_tautologia_polinomial.js
	diagnostico_estrato_c4_zero_residuo_ge6.py
	diagnostico_nucleos_residuais_grau34.py
	diagnostico_quinticas_tamanho48_c4_gamma.py
	diagnostico_setimas_tamanho12_c4_gamma.py
	diagnostico_setimas_tamanho24_c4_gamma.py
	diagnostico_setimas_tamanho48_c4_gamma.py
	diagnostico_setimas_tamanho8_c4_gamma.py
	diagnostico_sexticas_pequenas_c4_gamma.py
	diagnostico_sexticas_tamanho12_c4_gamma.py
	diagnostico_sexticas_tamanho24_c4_gamma.py
	diagnostico_sexticas_tamanho48_c4_gamma.py
	diagnostico_traco_cubico_representante_legendre.py
	diagnostico_tracos_completos_grau34.py
	estrutura_par_residual_grande_wedges_arvores.py
	expansao_afim_par_grande_compacto.py
	explicacao_elementar_e7_e8_por_padroes.py
	explicacao_soma_positiva_produto_sinais.py
	extrair_carlitz_scan_pages.py
	granular_p97_estratos_sinais.cpp
	identidade_linear_tipos_residuais_paley.py
	mapa_estratos_nao_globais_s1_309.py
	mapa_maquinas_complemento_512.py
	normalizacao_afim_par_grande_compacto.py
	orbitas_anharmonicas_uv_par_grande.py
	orbitas_s3_uv_par_grande.py
	parametrizacao_classe_razao_cruzada_r5_r4.py
	parametrizacao_uv_par_grande_compacto.py
	parametro_legendre_kernel_quartico.py
	produto_global_primeiro_c4_nao_zero.py
	red_team_cancelamentos_residuais_t5_linear.py
	red_team_decomposicao_nucleos_x_par_grande.py
	red_team_e7_e8_padroes_primos_maiores.py
	red_team_gamma_srg.py
	red_team_identidades_residuais_srg.py
	red_team_mod7_t5_residual.py
	red_team_normalizacao_c5.py
	red_team_normalizacao_s512_c3_gamma.py
	red_team_p41_orbitas_setimas_sem_baseline.py
	red_team_prova_local_r5_r4.py
	red_team_prova_r5_r4_legendre.py
	red_team_selberg_split_vs_full.py
	reducao_nucleo_A_kernel_x.py
	reducao_soma_dupla_lambda_quartica.py
	reducao_tracos_nucleos_residuais_grau34.py
	refino_assinatura_11.py
	refino_assinatura_12.py
	refino_assinatura_22.py
	refino_assinatura_30.py
	refino_assinatura_32.py
	refino_assinatura_51.py
	refino_bordas_puras_20_40.py
	refino_extremos_10_50.py
	refino_l0_assinatura_41.py
	refino_l0_assinaturas_21_31.py
	refino_orbitas_risco_complemento.py
	refino_orbitas_triangulo_bordas.py
	refino_saldo_v12_11_masks.py
	soma_w_legendre_lambda.py
	tabela_bruta_c4_gamma_k6.py
	validacao_3f2_especial_sublema_U.py
	validacao_3f2_sublema_U_v2.py
	validacao_ND_legendre_transform.py
	validacao_Qp_superficie_legendre.py
	validacao_appell_para_greene_2f1.py
	validacao_bloco_t5_assinaturas.py
	validacao_bordas_diagonais_01ef_t5.py
	validacao_c3_c4_character_expansion.py
	validacao_c3_c4_character_sums.py
	validacao_c3_gamma_ciclotomica.py
	validacao_cancelamentos_residuais_paley.py
	validacao_carlitz_1956_equacao_diagonal.py
	validacao_classe_vertical_01ef.py
	validacao_colisoes_3f2_U_fronteira.py
	validacao_composicao_j_2u_end_to_end.py
	validacao_conjugacao_termos_A.py
	validacao_decomposicao_fase_UA.py
	validacao_decomposicao_split_irred_selberg_j.py
	validacao_dupla_contagem_t5_linear_tipos.py
	validacao_eps_1981_k4_por_aresta.py
	validacao_expansao_caracteres_t5_linear.py
	validacao_expansao_ortogonal_sumVA.py
	validacao_fibras_discriminante_selberg_ab.py
	validacao_grupo_afim_15_monomios_t5.py
	validacao_grupo_conjugacao_soma_A.py
	validacao_identidade_j_2u.py
	validacao_identidade_transformada_dixon_jacobi.py
	validacao_involucao_soma_A.py
	validacao_irregularidade_gamma_vs_kovacikova.py
	validacao_j_quartic_jacobi.py
	validacao_j_vs_phi2_p2.py
	validacao_katre_rajwade_ordem4.py
	validacao_kovacikova_parametros_paley.py
	validacao_momento_cubico_global_VA.py
	validacao_momentos_legendre_c5.py
	validacao_normalizacao_jacobi_quartica_A_mod4.py
	validacao_orbitas_3f2.py
	validacao_orbitas_par_misto_MA.py
	validacao_parametrizacao_trig_orbital_VA.py
	validacao_parnami_aij_jacobi.py
	validacao_perfil_valores_orbitas_A.py
	validacao_ponte_quartica_global_j.py
	validacao_red_team_ponte_global_j.py
	validacao_red_team_soma_A_nao_esparsa.py
	validacao_reducao_afim_01ef_t5.py
	validacao_reducao_afim_s4_s5.py
	validacao_reducao_multiplicativa_Ht.py
	validacao_reducao_torica_sumVA.py
	validacao_reducao_total_selberg_por_ab.py
	validacao_reflexao_gauss_mixed_pair_UA.py
	validacao_reparam_appell_sublema_U.py
	validacao_reparam_orbita_corretiva_1.py
	validacao_reparam_orbita_corretiva_2.py
	validacao_reparam_orbita_corretiva_3.py
	validacao_reparam_orbita_corretiva_4.py
	validacao_reparam_orbita_corretiva_5.py
	validacao_rota_dixon_3f2_U.py
	validacao_rota_fourier_ponte_j.py
	validacao_rrrrr_vs_k5.py
	validacao_simplificacao_UA_por_gauss.py
	validacao_sublema_excepcionais_T1_Tchi.py
	validacao_sublema_selberg_dixon_j.py
	validacao_transformacao_linear_kovacikova_paley.py
	validacao_unidade_fase_ReTA.py
legacy/labs/sato_tate_vertical_cliques/w3_langlands/
	README.md
legacy/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/
	H-001_genus2_a2_governs_W3.md
	H-002_genus2_a1_sum_governs_W3.md
	H-003_hecke_spectral_decomposition.md
	H-004_klingen_eisenstein_decomposition.md
	H-005_local_arithmetic_restrictions.md
	H-006_pure_python_siegel_solver.md
	H-007_nonlinear_moments_decomposition.md
legacy/labs/sato_tate_vertical_cliques/w3_langlands/
	langlands_siegel_hecke.md
legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/
	compute_genus2_a2.cpp
	compute_siegel_eigenvalues.py
	compute_siegel_eigenvalues.sage
	compute_siegel_eigenvalues_core.cpp
	convolutions_W3.py
	cross_terms_only_W3.py
	cross_validate_15feat.py
	cross_validate_7feat.py
	cross_validate_W3.py
	cross_validate_a1_only.py
	cross_validate_stepwise.py
	extend_genus2_dataset.py
	extract_all_dimensions.py
	extract_gamma3_table.py
	extract_gsp_links.py
	klingen_eisenstein_sieve.py
	local_restrictions_verifier.py
	nonlinear_moments_sieve.py
	stepwise_W3.py
	verify_ground_truth.py
	verify_sage_structure.py
legacy/labs/survey_3_faces_crt/
	README.md
	RESUMO.md
	survey_3_faces_crt.tex
legacy/labs/unificacao_fine_structure_alpha/
	README.md
	validar_acoplamento_alpha_beta.py
legacy/labs_archive/caminho_B/
	README.md
	RESULTADOS_CAMINHO_B.md
legacy/labs_archive/caminho_B/codigo/
	analise_oraculo.cu
	controle_xy.cu
	extrapolar_xy.cu
	projecoes_exoticas.cu
	rayleigh_oraculo.cu
legacy/labs_archive/ecdlp_orbit_investigation/
	README.md
	exp19_alternative_paths_report.md
	investigacao_orbita_eliptica.md
	status_2026_05_22.md
legacy/labs_archive/ramsey_isomorfismo_5v/
	LOG_PESQUISA.md
	PREPRINT.md
	README.md
	TEOREMA_COMPLETUDE.md
	preprint.tex
legacy/labs_archive/ramsey_isomorfismo_5v/src/
	fractal_wl.py
	fractal_wl_m8.py
	generate_constructive.py
	generate_orderly.py
	perfect_hash.py
	perfect_hash_m8.py
legacy/labs_archive/ramsey_isomorfismo_5v/
	validacao_e_proximos_passos.md
legacy/labs_archive/ramsey_paley_clique/
	ISOMORFISMO_PRIMO_CLIQUE.md
	LOG_DE_PESQUISA.md
	RESUMO.md
legacy/labs_archive/ramsey_paley_clique/data/
	sigma_star_raw.md
legacy/labs_archive/ramsey_paley_clique/
	do_endereco_a_formula.md
legacy/labs_archive/ramsey_paley_clique/docs/
	ALGORITMO_EXATO_SOTA.md
	ALGORITMO_POLINOMIAL.md
	ANALISE_TEORICA_SOMA_M1.md
	ANATOMIA_ARVORE_VIVA.md
	ANATOMIA_GREEDY.md
	ARXIV_DRAFT.md
	BURGESS_SIGMA_BOUND.md
	CINETICA_DE_DECAIMENTO.md
	CLIQUE_DECAY_ALGORITHM.md
	CONJECTURA_REPULSAO_FORMAL.md
	DENSIDADE_SIGMA_STAR.md
	DO_ENDERECO_A_FORMULA.md
	FORMULA_C5_FROBENIUS.md
	GODEL_HASHING_GRAFOS.md
	HIPOTESES_RAMSEY.md
	LARGE_SIEVE_QUASE_TODO_P.md
	LEI_DIMENSIONAL_E_UPDATE.md
	LEMA_SUBSTITUICAO.md
	MARTINGALE_POTENCIAL.md
	ORBITAS_FORMALIZACAO.md
	ORBITAS_OMEGA_CLIQUES.md
	OVERLAP_CONCENTRATION.md
	PADROES_TRANSICAO_PALEY_CLIQUE.md
	PASCAL_COMBINADIC_GRAFOS.md
	PONTE_EC_CLIQUES.md
	PREPRINT_DRAFT.md
	PROOF_ROADMAP.md
	PROVA_COMPLETA.md
	PROVA_OMEGA_LOG_P.md
	PROVA_P1_P2.md
	PROVA_SIGMA_EPSILON.md
	RAMSEY_CONNECTION.md
	RATIO_REPULSAO.md
	REFERENCIAS_ALGEBRA_ARITMETICA.md
	SEGUNDO_MOMENTO.md
	SOTA_ALGORITMOS_CLIQUE.md
	TABELA_SIGMA_STAR.md
	TEOREMA_BRANCHING.md
	TEOREMA_OVERLAP_BOUND.md
	UNIFICACAO_BINOMIO_CLIQUE.md
	WEIL_BOUND_INCONDICIONAL.md
	WEIL_FIRSTALIVE_BOUND.md
legacy/labs_archive/ramsey_paley_clique/
	pascal_combinadic_grafos.md
	r3_5_N13_s42.json
	ramsey_3_3_v5.cnf.model
	ramsey_4_4_v17.cnf.model
legacy/labs_archive/ramsey_paley_clique/scripts/
	fast_paley_bk.js
legacy/labs_archive/ramsey_paley_clique/src/
	algebraic_representations.cpp
	av_character_sums.js
	av_compilation.js
	av_deep.js
	av_eigenvalues.js
	av_structure.js
	bbmc_decaimento.cpp
	bbmc_deterministico.cpp
	benchmark_paley.cpp
	benchmark_paley_v2.cpp
	benchmark_random.cpp
	benchmark_solver_hibrido.cpp
	c4_corrected.js
	c4_formula.js
	c5_ab_44.js
	c5_all512.js
	c5_chi_augment.js
	c5_data_1000.json
	c5_data_2000.json
	c5_data_full.json
	c5_decompose.js
	c5_def2.js
	c5_definitive.js
	c5_deg6_full.js
	c5_ec_bridge.js
	c5_ec_bridge2.js
	c5_eisenstein.js
	c5_even8.js
	c5_exact.js
	c5_ext2000.js
	c5_extended.js
	c5_fast.js
	c5_final.js
	c5_final_validate.js
	c5_final_verify.js
	c5_fit_44.js
	c5_fitval.js
	c5_formula.js
	c5_frobenius_verify.js
	c5_full_deg4.js
	c5_full_poly.js
	c5_full_pu.js
	c5_fullmodel.js
	c5_gauss_search.js
	c5_lsq.js
	c5_mod8.js
	c5_model2.js
	c5_pattern5.js
	c5_poly_ab.js
	c5_refit.js
	c5_residuals.js
	c5_search.js
	c5_search_model.js
	c5_split8_80.js
	c5_t5_derive.js
	c5_unified.js
	c5_validate.js
	c5_withab.js
	clique_decay.cpp
	clique_poly_update.js
	complexity_analysis.js
	corrected_scan.cpp
	curvature_capstone.cpp
	dimensional_law.js
	e1_overlap_measurement.js
	e1b_overlap_refined.js
	e1c_delta_by_level.js
	e1d_involution_overlap.js
	e1e_interorbit_gap.js
	e1f_corrected_pz.js
	e1g_rho_extended.js
	e1h_excess_ratio.js
	e2_excess_extended.js
	e2b_cv_excess_verify.js
	e2c_excess_high_omega.js
	e2d_excess_huge_primes.js
	e2e_excess_multiscale.js
	exoo_cayley_search.cpp
	frontier_explained.js
	generate_sat_generic.cpp
	generate_sat_r55.cpp
	godel_clique.cpp
	graph6_pipeline.py
	higher_moments.cpp
	ihara_zeta_pnt.cpp
	isomorfismo_binomio.cpp
	km_to_target_test.js
	lovasz_theta_frontier.cpp
	multivalue_spectrum.cpp
	omega_algorithm_test.js
	omega_catalog_v2.js
	omega_cliff_analysis.js
	omega_clique_catalog.js
	omega_construct_strategies.js
	omega_decay_predict.js
	omega_decay_v2.js
	omega_empirical_fast.js
	omega_greedy_construct.js
	omega_orbit_structure.js
	omega_orbit_verify.js
	omega_p229_verify.js
	omega_polynomial_algo.js
	omega_proof_infra.js
	omega_residual_verify.js
	omega_sigma_star.js
	omega_sigma_star_ext.js
	omega_skip_analysis.js
	omega_task1_bk500.js
	omega_task2_large.js
	p5_investigation.js
	paley_to_clique_transition.js
	pattern_search.js
	perturbation_p41.cpp
	practical_uses.cpp
	prime_theorems_refined.cpp
	prime_theorems_translated.cpp
	r3_10_anneal.py
	r3_10_attack.py
	r3_10_sa2.py
	r3_10_sat_encoder.js
	r3_10_sat_fwl.py
	r3_10_solver.py
	ramsey_5_5_oraculo.cpp
	ramsey_generator_cayley_blocks.cpp
	ramsey_sat_verifier.cpp
	real_scaling.js
	reverse_translation.cpp
	s4_gauss.js
	s5_analysis.js
	s5_regression.js
	simulated_annealing_ramsey.cpp
	solve_cnfs.py
	spectral_fingerprint.cpp
	spectral_oracle.cpp
	spectral_satisfiability.cpp
	structure_tracking.js
	subgraph_anatomy.cpp
	topological_wheel.cpp
	triangleramsey-1.1.zip
legacy/labs_archive/ramsey_paley_clique/src/triangleramsey/triangleramsey-1.1/
	makefile
	triangleramsey-manual.txt
	triangleramsey.c
	triangleramsey.h
legacy/labs_archive/ramsey_paley_clique/src/
	unificacao_3frentes.cpp
	validacao_total_cinetica.cpp
	verify_model.cpp
legacy/labs_archive/relacao_primo_quadrado_avancado/
	00_Hub_Pesquisa.md
	01_Rota_Paradoxo_Fatoracao_Bipartida.md
	02_Rota_Goldbach_Quadratico.md
	03_Rota_Triangulo_Primorial_Quadrado.md
	05_Roadmap_Completo_Pesquisa.md
	06_Rota_Sintese_Combinadica_Grafos.md
	07_Rota_Unificacao_Draft_beta.md
	08_Rota_Constante_Hardy_Littlewood.md
	09_Rota_Conexao_Riemann_Mobius.md
	10_Rota_Geometria_Pascal_P2.md
	11_Rota_Fatoracao_Bipartida.md
	12_Rota_Super_Chebyshev.md
	13_Rota_Equivalencia_Media_Singular.md
	14_Rota_Triangulo_Primorial_Damped.md
	15_Rota_Grande_Sintese_Ponte.md
	16_Rota_Teorema_Carry_Unico_Kummer.md
	17_Rota_Teorema_Geral_Carries_Kummer.md
	18_Rota_Teorema_Carry_Linha_Kummer.md
	19_Rota_Teorema_Soma_Valoracoes_Kummer.md
	20_Rota_Teorema_Valoracao_Acumulada_Kummer.md
	21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md
	22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md
	23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md
	24_Rota_Fatoracao_Central_Kummer_Preprint.md
	PROXIMOS_PASSOS.md
legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/
	01_squarefree_density.py
	02_additive_singular_series.js
	03_coprime_graph_spectrum.py
	04_fft_riemann_squarefree.py
	05_pascal_mod_p2.py
	06_central_binomial_factorization.py
	07_fft_significance.py
	08_super_chebyshev_bounds.py
	09_goldbach_singular_series_mean.py
	10_damped_primorial_triangle.py
	11_grand_synthesis_bridge.py
	12_kummer_single_carry.py
	13_kummer_general_carry.py
	14_kummer_row_carry.py
	15_kummer_valuation_sum.py
	16_kummer_cumulative_valuation.py
	17_kummer_asymptotic_valuation.py
	18_kummer_central_valuation_sum.py
	19_squarefree_binomial_density.py
	20_coprime_eigenvector_weights.py
	21_noise_constant_convergence.py
	22_coprime_spectral_structuring.py
legacy/labs_archive/relacao_primo_quadrado_avancado/
	fractal_squarefree.txt
	generate_plots.py
legacy/labs_archive/relacao_primo_quadrado_avancado/images/
	central_binomial_factorization.png
	coprime_eigenvector_weights.png
	coprime_spectral_structuring.png
	damped_primorial_triangle.png
	fft_power_spectrum.png
	kummer_asymptotic_valuation.png
	kummer_central_valuation_sum.png
	kummer_cumulative_valuation.png
	kummer_general_carry.png
	kummer_row_carry.png
	kummer_single_carry.png
	kummer_squarefree_binomial_density.png
	kummer_valuation_sum.png
	noise_constant_convergence.png
	sierpinski_quadratico.png
	spectral_convergence.png
	squarefree_density.png
legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/
	additive_singular_series.csv
	central_binomial_factorization.csv
	coprime_eigenvector_weights.csv
	coprime_graph_spectrum.csv
	coprime_spectral_structuring.csv
	damped_primorial_triangle.csv
	fft_riemann_squarefree.csv
	goldbach_singular_series_mean.csv
	grand_synthesis_bridge.csv
	kummer_asymptotic_valuation.csv
	kummer_central_valuation_sum.csv
	kummer_cumulative_valuation.csv
	kummer_general_carry.csv
	kummer_row_carry.csv
	kummer_single_carry.csv
	kummer_squarefree_binomial_density.csv
	kummer_valuation_sum.csv
	noise_constant_convergence.csv
	pascal_mod_p2.csv
	squarefree_density.csv
	super_chebyshev_bounds.csv
legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/plots/
	central_binomial_factorization.png
	coprime_eigenvector_weights.png
	coprime_spectral_structuring.png
	damped_primorial_triangle.png
	fft_power_spectrum.png
	goldbach_singular_series_mean.png
	grand_synthesis_bridge.png
	kummer_asymptotic_valuation.png
	kummer_central_valuation_sum.png
	kummer_cumulative_valuation.png
	kummer_general_carry.png
	kummer_row_carry.png
	kummer_single_carry.png
	kummer_squarefree_binomial_density.png
	kummer_valuation_sum.png
	noise_constant_convergence.png
	sierpinski_quadratico.png
	spectral_convergence.png
	squarefree_density.png
	super_chebyshev_error.png
legacy/labs_archive/relacao_primo_quadrado_avancado/
	paper_kummercarries.pdf
	paper_kummercarries.tex
	paper_spectralsquarefree.pdf
	paper_spectralsquarefree.tex
	redteam_espectral.py
	redteam_hardy.js
	riemann_mobius_envelope.txt
	rota10_sierpinski_quadratico.py
	rota1_extracao.js
	rota1_resultados.csv
	rota2_goldbach.js
	rota2_resultados.csv
	rota3_fractal.py
	rota3_resultados.csv
	rota3_triangulo.js
	rota5_espectral.py
	rota5_resultados.csv
	rota6_correcao.js
	rota6_hardy_littlewood.csv
	rota9_fourier_riemann.py
	rota9_riemann_mobius.js
	rota9_riemann_wave.js
legacy/labs_archive/relacao_primo_quadrado_avancado/scratch/
	analyze_second_eigenvector.py
	check_large_n.py
	check_refined_expansion.py
	check_systematics.py
	compare_formula.py
	coprime_spectral_perturbation.py
	find_proof_words.py
	find_valida_words.py
	inspect_all_links.py
	inspect_links.py
	measure_components.py
	test_constant.py
legacy/scripts/
	audit.js
	validate_registry.js
lib/
	legado-cmd.js
	legado.js
	pesquisa.js
	registry-parser.js
	tabela.js
./
	package-lock.json
	package.json
	primesieve_src
public/alpha/
	alpha.css
	alpha.html
	alpha.js
	app.js
	index.html
	styles.css
public/
	app.js
public/dashboard/
	app.js
	hilbert_primes.html
	index.html
	style.css
public/
	espelho_primos.html
	index.html
	ondas_primos.html
	styles.css
	test_toggle.js
	visualizacao_erro_analitico.html
	webgpu_benchmark.html
research/
	MANIFESTO.log.md
	MANIFESTO.md
research/contexto/manifests/
	manifesto-montagem.template.log.md
	manifesto-montagem.template.md
research/contexto/snapshots/
	politica.log.md
	politica.md
research/entregas/
	REVISAO-T008-T015.log.md
	REVISAO-T008-T015.md
	T-008-c-043.log.md
	T-008-c-043.md
	T-009-c-020.log.md
	T-009-c-020.md
	T-010-escala.log.md
	T-010-escala.md
	T-011-c-097.log.md
	T-011-c-097.md
	T-012-w3.log.md
	T-012-w3.md
	T-013-detector.log.md
	T-013-detector.md
	T-014-retratacoes.log.md
	T-014-retratacoes.md
	T-015-f-08.log.md
	T-015-f-08.md
	T-024-revisao-critica.log.md
	T-024-revisao-critica.md
	T-033-revisao-critica.log.md
	T-033-revisao-critica.md
research/evidencias/_templates/
	evidencia.log.md
	evidencia.md
	prova.log.md
	prova.md
	reproducao.log.md
	reproducao.md
research/evidencias/brain/C-001/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-002/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-003/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-004/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-010/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-011/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-014/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-015/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-016/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-017/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-018/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-019/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-021/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-030/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-031/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-032/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-033/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-034/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-040/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-041/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-042/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-045/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-046/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-050/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-051/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-060/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-061/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-062/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-063/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-064/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-065/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-066/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-067/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-068/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-069/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-070/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-071/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-072/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-073/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-074/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-075/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-076/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-077/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-078/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-079/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-080/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-081/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-082/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-084/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-085/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-086/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-087/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-088/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-089/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-090/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-091/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-095/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-096/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-097/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-098/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-099/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-100/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-101/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-105/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-106/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-107/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-108/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-109/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-110/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/C-111/
	evidencia.log.md
	evidencia.md
research/evidencias/brain/R-01/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-02/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-03/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-04/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-05/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-06/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-07/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-08/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-09/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-10/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-11/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-12/
	retratacao.log.md
	retratacao.md
research/evidencias/brain/R-13/
	retratacao.log.md
	retratacao.md
research/evidencias/dados/
	TO-7-orbitas-residuais.log.md
	TO-7-orbitas-residuais.md
research/evidencias/
	detector-tautologia-v2.js
research/evidencias/externas/
	AUD-REGISTRY-79-artefatos.log.md
	AUD-REGISTRY-79-artefatos.md
	AUD-ZETA23-impacto-nos-claims.log.md
	AUD-ZETA23-impacto-nos-claims.md
	MED-C081-omega-exato-ate-1493.log.md
	MED-C081-omega-exato-ate-1493.md
	MED-C093-omega-central-2ln2.log.md
	MED-C093-omega-central-2ln2.md
	MED-C108-razao-ate-1e6.log.md
	MED-C108-razao-ate-1e6.md
	PREC-C093-item7-xylouris-2007.log.md
	PREC-C093-item7-xylouris-2007.md
	ZETA23-anthropic-dois-tercos-linha-critica.log.md
	ZETA23-anthropic-dois-tercos-linha-critica.md
research/evidencias/
	omega-central-binomial.c
	omega-paley-exato.c
research/ferramentas/
	artefatos-aposentados.js
	auditar-escala.js
	despertar.js
	evidencia.js
	historico.js
	labs.js
	lease.js
	metadata.js
	migrar.js
	montar-contexto.js
	oportunidades.js
	papeis.js
	planejar.js
	preparar-linhagem.js
	projetar-espinha.js
	projetar.js
	propor.js
	propriedade.js
	recertificar.js
	retrospectiva.js
	revisao-critica.js
	tarefas.js
	validar.js
	zeladoria.js
research/governanca/
	DEC-004-autonomia-total.log.md
	DEC-004-autonomia-total.md
	DEC-005-quorum-e-um-refutador-mais-um-auditor.log.md
	DEC-005-quorum-e-um-refutador-mais-um-auditor.md
	DESPERTAR.log.md
	DESPERTAR.md
	FLUXO.log.md
	FLUXO.md
	FONTES-E-ESCRITA.log.md
	FONTES-E-ESCRITA.md
	PAPEIS.log.md
	PAPEIS.md
	PROTOCOLO-DE-CONVIVENCIA.log.md
	PROTOCOLO-DE-CONVIVENCIA.md
research/governanca/decisoes/
	DEC-001-convivencia-controlada.log.md
	DEC-001-convivencia-controlada.md
research/governanca/papeis/
	agente-cientifico.log.md
	agente-cientifico.md
research/governanca/papeis/aposentados/
	montador-contexto.log.md
	montador-contexto.md
research/governanca/papeis/
	curador.log.md
	curador.md
	diretor.log.md
	diretor.md
	planejador.log.md
	planejador.md
	revisor-critico.log.md
	revisor-critico.md
	revisor-integrador.log.md
	revisor-integrador.md
	zelador.log.md
	zelador.md
research/governanca/protocolos/
	ciclo-tarefa.log.md
	ciclo-tarefa.md
	escalada-ao-dono.log.md
	escalada-ao-dono.md
	historico-de-arquivo.log.md
	historico-de-arquivo.md
	isolamento-aplicacao.log.md
	isolamento-aplicacao.md
	melhoria-continua.log.md
	melhoria-continua.md
	migracao-entidade.log.md
	migracao-entidade.md
	oportunidades.log.md
	oportunidades.md
	pulso-da-pesquisa.log.md
	pulso-da-pesquisa.md
	revisao-critica.log.md
	revisao-critica.md
research/labs/caminho-b/
	lab.log.md
	lab.md
research/labs/crivagem-kummer-altas-dimensoes/
	lab.log.md
	lab.md
research/labs/crivo-tensorial-bridge/
	lab.log.md
	lab.md
research/labs/curvas-elipticas-schoof/
	lab.log.md
	lab.md
research/labs/ecdlp-orbit-investigation/
	lab.log.md
	lab.md
research/labs/generalizacao-espectral-algebrica/
	lab.log.md
	lab.md
research/labs/generalizacao-ruido-central/
	lab.log.md
	lab.md
research/labs/inevitabilidade-estrutural-primos-ramsey/
	lab.log.md
	lab.md
research/labs/informacao-crivo-gaps/
	lab.log.md
	lab.md
research/labs/langlands-geometric-bridge/
	lab.log.md
	lab.md
research/labs/mertens-oscilacao-segunda-ordem/
	lab.log.md
	lab.md
research/labs/p007-lei-parabolica-r3/
	lab.log.md
	lab.md
research/labs/ramsey-isomorfismo-5v/
	lab.log.md
	lab.md
research/labs/ramsey-paley-clique/
	lab.log.md
	lab.md
research/labs/relacao-primo-quadrado-avancado/
	lab.log.md
	lab.md
research/labs/sato-tate-vertical-cliques/
	lab.log.md
	lab.md
research/labs/survey-3-faces-crt/
	lab.log.md
	lab.md
research/labs/unificacao-fine-structure-alpha/
	lab.log.md
	lab.md
research/migracao/
	ACHADOS-FASE-3.log.md
	ACHADOS-FASE-3.md
	AUDITORIA-FASE-2.log.md
	AUDITORIA-FASE-2.md
	CRITERIOS-DE-ACEITACAO.log.md
	CRITERIOS-DE-ACEITACAO.md
	DEC-002-regra-dos-talvez.log.md
	DEC-002-regra-dos-talvez.md
	EQUIVALENCIAS-DE-CAMINHO.log.md
	EQUIVALENCIAS-DE-CAMINHO.md
	LABS-ARQUIVADOS.log.md
	LABS-ARQUIVADOS.md
	MAPEAMENTO-LEGADO.log.md
	MAPEAMENTO-LEGADO.md
	PLANO-BRAIN.log.md
	PLANO-BRAIN.md
research/migracao/auditorias/
	claims-lote1-2026-08-10.log.md
	claims-lote1-2026-08-10.md
	claims-lotes2e3-2026-08-11.log.md
	claims-lotes2e3-2026-08-11.md
	ctb-preparada-2026-08-05.log.md
	ctb-preparada-2026-08-05.md
	ctb-validada-2026-08-05.log.md
	ctb-validada-2026-08-05.md
	gea-preparada-2026-08-15.log.md
	gea-preparada-2026-08-15.md
	grc-preparada-2026-08-15.log.md
	grc-preparada-2026-08-15.md
	inicial-2026-08-04.log.md
	inicial-2026-08-04.md
	ipr-validada-2026-08-05.log.md
	ipr-validada-2026-08-05.md
	kum-preparada-2026-08-14.log.md
	kum-preparada-2026-08-14.md
	mer-validada-2026-08-05.log.md
	mer-validada-2026-08-05.md
	stv-s1-preparada-2026-08-15.log.md
	stv-s1-preparada-2026-08-15.md
	stv-s3-preparada-2026-08-15.log.md
	stv-s3-preparada-2026-08-15.md
	stv-s5-preparada-2026-08-15.log.md
	stv-s5-preparada-2026-08-15.md
research/migracao/
	equivalencias.log.md
	equivalencias.md
research/migracao/inventario-bruto/
	_mecanico.jsonl
	brain-concluidas-2.jsonl
	brain-concluidas.jsonl
	brain-objetivos-2.jsonl
	brain-pesquisas.jsonl
	brain-raiz.jsonl
	brain-shared.jsonl
	fatia-pequena-manual.jsonl
	fatia2-manual.jsonl
	labs-a.jsonl
	labs-curvas-schoof.jsonl
	labs-inevitabilidade-2.jsonl
	labs-inevitabilidade.jsonl
	labs-mertens-crivo.jsonl
	parte-outros-labs.jsonl
	sato-s1-provas.jsonl
	sato-s2-auditoria.jsonl
	sato-s3.jsonl
	sato-s4.jsonl
	sato-s5.jsonl
research/migracao/
	pendencias.log.md
	pendencias.md
	propriedade.log.md
	propriedade.md
research/schemas/
	cabecalho.schema.log.md
	cabecalho.schema.md
	documento.schema.log.md
	documento.schema.md
	estudo.schema.log.md
	estudo.schema.md
	evento.schema.log.md
	evento.schema.md
	evidencia.schema.log.md
	evidencia.schema.md
	historico.schema.log.md
	historico.schema.md
	oportunidade.schema.log.md
	oportunidade.schema.md
	tarefa.schema.log.md
	tarefa.schema.md
research/taxonomia/
	aliases-legado.log.md
	aliases-legado.md
	documentos.log.md
	documentos.md
	enunciados.log.md
	enunciados.md
	estados.log.md
	estados.md
	relacoes.log.md
	relacoes.md
research/testes/
	nucleo.test.js
	operacao.test.js
	zeladoria.test.js
research/zeladoria/
	.ledger.jsonl
	Z-001-as-regras-deny-e-ask-de-claude-settings-json-protegem-arquiv.log.md
	Z-001-as-regras-deny-e-ask-de-claude-settings-json-protegem-arquiv.md
	Z-002-papeis-md-ganhou-a-secao-10-papel-zelador-35-linhas-sem-entr.log.md
	Z-002-papeis-md-ganhou-a-secao-10-papel-zelador-35-linhas-sem-entr.md
	Z-003-encerrar-oportunidade-nao-olha-os-pareceres-bloqueantes-que-.log.md
	Z-003-encerrar-oportunidade-nao-olha-os-pareceres-bloqueantes-que-.md
	Z-004-criterio-de-morte-que-nomeia-faixa-e-decidido-pela-aritmetic.log.md
	Z-004-criterio-de-morte-que-nomeia-faixa-e-decidido-pela-aritmetic.md
	Z-005-retrospectiva-js-main-emite-a-projecao-sem-checar-o-gatilho-.log.md
	Z-005-retrospectiva-js-main-emite-a-projecao-sem-checar-o-gatilho-.md
	Z-006-o-portao-de-bloqueio-le-so-a-ultima-causa-com-reverse-find-e.log.md
	Z-006-o-portao-de-bloqueio-le-so-a-ultima-causa-com-reverse-find-e.md
	Z-007-motivo-de-transicao-com-quebra-de-linha-corrompe-a-cadeia-de.log.md
	Z-007-motivo-de-transicao-com-quebra-de-linha-corrompe-a-cadeia-de.md
./
	server.js
test/
	brain-file-backend.test.js
	registry-parser.test.js
	run.js
