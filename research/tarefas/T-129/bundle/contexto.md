---
id: bundle:45d6ff9c-e399-4ccb-be0a-a9694f9306c7:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:45d6ff9c-e399-4ccb-be0a-a9694f9306c7
---

# Contexto — T-129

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

## research/tarefas/T-129/fontes/indice-linhas.txt

---
id: research.tarefas.t-129.indice-linhas
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# T-129 — indice mecanico de linhas: onde os 69 claims da populacao (e o controle C-074) aparecem em research/

## Por que este arquivo existe

Derivado da montagem (etapa 0) de T-129 por agente-1. As linhas de research/ que citam um dos 69 claims por ID, ou citam
um artefato que a celula Evidencia do REGISTRY nomeia para ele, estao espalhadas em centenas de arquivos que somam
varios MB — acima do teto de 1.000.000 B do bundle. Este arquivo congela CADA UMA dessas linhas, verbatim, com o
numero da linha e o sha256 (LF) do arquivo de origem. Os arquivos integrais nao entram, e isso esta declarado nas
Exclusoes da montagem. Nada aqui decide se uma linha registra reexecucao ou reproducao: isso e o trabalho da etapa 1.

Este arquivo NAO afirma ausencia. Claim sem linha aqui significa: zero hits para os termos e as raizes declarados
abaixo — nunca 'nenhuma tarefa reexecutou'. Reproducao que nao nomeia nem o ID nem o artefato e invisivel a ele.

## Proveniencia

- gerado em: 2026-09-10T21:29:03.481Z
- HEAD do repositorio: b7b61161f0c1c2ad690f43c6d387f47379d1f184 (a arvore de trabalho pode conter arquivos ainda nao commitados de outras sessoes)
- node: v26.7.0
- comando: `node research/tarefas/T-129/fontes/gerar-indice-linhas.js . research/tarefas/T-129/fontes/indice-linhas.txt`
- gerador: research/tarefas/T-129/fontes/gerar-indice-linhas.js, sha256 (LF) ddfa4bc9ecbeb4e192afeb91fbee6774c6d42605cde8eaa9b9dcd62643cd1c9a, 16134 B. Fica fora do bundle (teto); o executor nao regenera, o revisor pode

## Populacao

Dossie de claim em research/evidencias/brain/C-NNN/evidencia.md com pelo menos uma das 7 secoes obrigatorias de evidencia.schema.md faltando, criado antes de 2026-09-01. Total: **69**.

| claim | criado_em | secoes faltando | celula no REGISTRY | artefatos extraidos da celula |
|---|---|---|---|---|
| C-001 | 2026-08-10 | 5 | sim | `prova_quarto_momento_2026-05-14.md` |
| C-002 | 2026-08-10 | 5 | sim | (nenhum) |
| C-003 | 2026-08-10 | 5 | sim | (nenhum) |
| C-004 | 2026-08-10 | 5 | sim | (nenhum) |
| C-010 | 2026-08-10 | 5 | sim | (nenhum) |
| C-011 | 2026-08-10 | 5 | sim | `np_cm_transition.cpp` |
| C-014 | 2026-08-10 | 5 | sim | (nenhum) |
| C-015 | 2026-08-10 | 5 | sim | `deep_generic.js` |
| C-016 | 2026-08-10 | 5 | sim | (nenhum) |
| C-017 | 2026-08-10 | 5 | sim | `zeros_LE_v11.cpp` |
| C-018 | 2026-08-10 | 5 | sim | (nenhum) |
| C-019 | 2026-08-10 | 5 | sim | `schoof_bigint.py` |
| C-021 | 2026-08-10 | 5 | sim | (nenhum) |
| C-030 | 2026-08-11 | 5 | sim | `test_simpson.exe` |
| C-031 | 2026-08-11 | 5 | sim | `moeda.exe` |
| C-032 | 2026-08-11 | 5 | sim | `dispersao_v2.cpp` |
| C-033 | 2026-08-11 | 5 | sim | `conexao_teorica.cpp` |
| C-034 | 2026-08-11 | 5 | sim | (nenhum) |
| C-040 | 2026-08-11 | 5 | sim | `termometro_m2.cpp` |
| C-041 | 2026-08-11 | 5 | sim | `frente_a_nicolas.cpp` |
| C-042 | 2026-08-11 | 5 | sim | `formula_650_zeros.cpp` |
| C-045 | 2026-08-11 | 5 | sim | (nenhum) |
| C-046 | 2026-08-11 | 5 | sim | (nenhum) |
| C-050 | 2026-08-11 | 5 | sim | (nenhum) |
| C-051 | 2026-08-11 | 5 | sim | (nenhum) |
| C-060 | 2026-08-11 | 5 | sim | `n1_ck_vs_bits.py`, `n5_padic.py` |
| C-061 | 2026-08-11 | 5 | sim | `n3_jacobian.py` |
| C-062 | 2026-08-11 | 5 | sim | `schoof_256.py` |
| C-063 | 2026-08-11 | 5 | sim | (nenhum) |
| C-064 | 2026-08-11 | 5 | sim | `n6_prime_structure.py`, `n9_spectral.py` |
| C-065 | 2026-08-11 | 5 | sim | `v58_kangaroo_glv.cu` |
| C-066 | 2026-08-11 | 5 | sim | (nenhum) |
| C-067 | 2026-08-11 | 5 | sim | (nenhum) |
| C-068 | 2026-08-11 | 5 | sim | `validar_atkin_crt_claims_qpair64_r3_v1.py` |
| C-069 | 2026-08-11 | 5 | sim | (nenhum) |
| C-070 | 2026-08-11 | 5 | sim | `validar_atkin_crt_qpair64_rank_kernel_v1.py` |
| C-071 | 2026-08-11 | 5 | sim | `validar_atkin_crt_qpair64_base65_observada_v1.py` |
| C-072 | 2026-08-11 | 5 | sim | `23_espectral_gauss.py` |
| C-073 | 2026-08-11 | 5 | sim | `25_densidade_nula_3d.py` |
| C-075 | 2026-08-10 | 5 | sim | `c5_final_verify.js` |
| C-076 | 2026-08-10 | 5 | sim | (nenhum) |
| C-077 | 2026-08-10 | 5 | sim | `bbmc_decaimento.cpp` |
| C-078 | 2026-08-10 | 5 | sim | `pattern_search.js` |
| C-079 | 2026-08-10 | 5 | sim | `dimensional_law.js` |
| C-080 | 2026-08-10 | 5 | sim | `clique_poly_update.js` |
| C-081 | 2026-08-11 | 5 | sim | `complexity_analysis.js`, `pattern_search.js`, `MED-C081-omega-exato-ate-1493.md`, `omega-paley-exato.c` |
| C-082 | 2026-08-11 | 5 | sim | `e2e_excess_multiscale.js` |
| C-084 | 2026-08-11 | 5 | sim | `ANALISE_TEORICA_SOMA_M1.md` |
| C-085 | 2026-08-11 | 5 | sim | `e2d_excess_huge_primes.js` |
| C-086 | 2026-08-11 | 5 | sim | `r3_10_sat_fwl.py` |
| C-087 | 2026-08-11 | 5 | sim | `generate_constructive.py` |
| C-088 | 2026-08-11 | 5 | sim | `perfect_hash.py`, `perfect_hash_m8.py` |
| C-089 | 2026-08-11 | 5 | sim | `fractal_wl_m8.py` |
| C-090 | 2026-08-11 | 5 | sim | `generate_plots.py` |
| C-091 | 2026-08-11 | 5 | sim | `06_central_binomial_factorization.py` |
| C-095 | 2026-08-11 | 5 | sim | `proof_phase1_n8.py`, `proof_phase1_exhaustive.py`, `TEOREMA_COMPLETUDE.md` |
| C-096 | 2026-08-11 | 5 | sim | `test_srg.py`, `TEOREMA_COMPLETUDE.md` |
| C-097 | 2026-08-11 | 5 | sim | `TEOREMA_COMPLETUDE.md`, `algebraic_hierarchy.py` |
| C-098 | 2026-08-11 | 5 | sim | `find_cubic_threshold.py`, `verify_fast.py`, `TEOREMA_COMPLETUDE.md` |
| C-099 | 2026-08-11 | 5 | sim | `verify_fast.py`, `TEOREMA_COMPLETUDE.md` |
| C-100 | 2026-08-11 | 5 | sim | `20_coprime_eigenvector_weights.py` |
| C-101 | 2026-08-11 | 5 | sim | `22_coprime_spectral_structuring.py` |
| C-105 | 2026-08-11 | 5 | sim | (nenhum) |
| C-106 | 2026-08-10 | 5 | sim | (nenhum) |
| C-107 | 2026-08-10 | 5 | sim | (nenhum) |
| C-108 | 2026-08-10 | 5 | sim | `verify_r09_wall_resultado.md` |
| C-109 | 2026-08-11 | 5 | sim | `theorem1_proof.md`, `exp04_parseval_identity.js`, `literatura_17.md` |
| C-110 | 2026-08-11 | 5 | sim | (nenhum) |
| C-111 | 2026-08-11 | 5 | sim | (nenhum) |

Fora da populacao:

| claim | criado_em | secoes faltando | por que fora |
|---|---|---|---|
| C-020 | 2026-09-06 | 5 | criado em 2026-09-06, depois da proposta que fixou 69 (T-127) |
| C-043 | 2026-09-06 | 5 | criado em 2026-09-06, depois da proposta que fixou 69 (T-127) |
| C-074 | 2026-08-10 | 0 | dossie completo: e o controle positivo |
| C-092 | 2026-09-06 | 5 | criado em 2026-09-06, depois da proposta que fixou 69 (T-127) |
| C-093 | 2026-09-06 | 5 | criado em 2026-09-06, depois da proposta que fixou 69 (T-127) |
| C-094 | 2026-09-06 | 5 | criado em 2026-09-06, depois da proposta que fixou 69 (T-127) |
| C-112 | 2026-09-06 | 5 | criado em 2026-09-06, depois da proposta que fixou 69 (T-127) |

## Termos de busca (JSON.stringify, papel secao 0.2)

ID: regex por claim, grafias canonica `C-081`, sem hifen `C081`, minuscula `c-081` e hifen Unicode U+2010..U+2014, com nao-alfanumerico nos dois lados. Artefato: igualdade de substring, sensivel a caixa, do basename extraido da celula (entre crases, com extensao).

```json
{"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id":"C-004","artefatos":[],"celula_encontrada":true},"C-010":{"id":"C-010","artefatos":[],"celula_encontrada":true},"C-011":{"id":"C-011","artefatos":["np_cm_transition.cpp"],"celula_encontrada":true},"C-014":{"id":"C-014","artefatos":[],"celula_encontrada":true},"C-015":{"id":"C-015","artefatos":["deep_generic.js"],"celula_encontrada":true},"C-016":{"id":"C-016","artefatos":[],"celula_encontrada":true},"C-017":{"id":"C-017","artefatos":["zeros_LE_v11.cpp"],"celula_encontrada":true},"C-018":{"id":"C-018","artefatos":[],"celula_encontrada":true},"C-019":{"id":"C-019","artefatos":["schoof_bigint.py"],"celula_encontrada":true},"C-021":{"id":"C-021","artefatos":[],"celula_encontrada":true},"C-030":{"id":"C-030","artefatos":["test_simpson.exe"],"celula_encontrada":true},"C-031":{"id":"C-031","artefatos":["moeda.exe"],"celula_encontrada":true},"C-032":{"id":"C-032","artefatos":["dispersao_v2.cpp"],"celula_encontrada":true},"C-033":{"id":"C-033","artefatos":["conexao_teorica.cpp"],"celula_encontrada":true},"C-034":{"id":"C-034","artefatos":[],"celula_encontrada":true},"C-040":{"id":"C-040","artefatos":["termometro_m2.cpp"],"celula_encontrada":true},"C-041":{"id":"C-041","artefatos":["frente_a_nicolas.cpp"],"celula_encontrada":true},"C-042":{"id":"C-042","artefatos":["formula_650_zeros.cpp"],"celula_encontrada":true},"C-045":{"id":"C-045","artefatos":[],"celula_encontrada":true},"C-046":{"id":"C-046","artefatos":[],"celula_encontrada":true},"C-050":{"id":"C-050","artefatos":[],"celula_encontrada":true},"C-051":{"id":"C-051","artefatos":[],"celula_encontrada":true},"C-060":{"id":"C-060","artefatos":["n1_ck_vs_bits.py","n5_padic.py"],"celula_encontrada":true},"C-061":{"id":"C-061","artefatos":["n3_jacobian.py"],"celula_encontrada":true},"C-062":{"id":"C-062","artefatos":["schoof_256.py"],"celula_encontrada":true},"C-063":{"id":"C-063","artefatos":[],"celula_encontrada":true},"C-064":{"id":"C-064","artefatos":["n6_prime_structure.py","n9_spectral.py"],"celula_encontrada":true},"C-065":{"id":"C-065","artefatos":["v58_kangaroo_glv.cu"],"celula_encontrada":true},"C-066":{"id":"C-066","artefatos":[],"celula_encontrada":true},"C-067":{"id":"C-067","artefatos":[],"celula_encontrada":true},"C-068":{"id":"C-068","artefatos":["validar_atkin_crt_claims_qpair64_r3_v1.py"],"celula_encontrada":true},"C-069":{"id":"C-069","artefatos":[],"celula_encontrada":true},"C-070":{"id":"C-070","artefatos":["validar_atkin_crt_qpair64_rank_kernel_v1.py"],"celula_encontrada":true},"C-071":{"id":"C-071","artefatos":["validar_atkin_crt_qpair64_base65_observada_v1.py"],"celula_encontrada":true},"C-072":{"id":"C-072","artefatos":["23_espectral_gauss.py"],"celula_encontrada":true},"C-073":{"id":"C-073","artefatos":["25_densidade_nula_3d.py"],"celula_encontrada":true},"C-075":{"id":"C-075","artefatos":["c5_final_verify.js"],"celula_encontrada":true},"C-076":{"id":"C-076","artefatos":[],"celula_encontrada":true},"C-077":{"id":"C-077","artefatos":["bbmc_decaimento.cpp"],"celula_encontrada":true},"C-078":{"id":"C-078","artefatos":["pattern_search.js"],"celula_encontrada":true},"C-079":{"id":"C-079","artefatos":["dimensional_law.js"],"celula_encontrada":true},"C-080":{"id":"C-080","artefatos":["clique_poly_update.js"],"celula_encontrada":true},"C-081":{"id":"C-081","artefatos":["complexity_analysis.js","pattern_search.js","MED-C081-omega-exato-ate-1493.md","omega-paley-exato.c"],"celula_encontrada":true},"C-082":{"id":"C-082","artefatos":["e2e_excess_multiscale.js"],"celula_encontrada":true},"C-084":{"id":"C-084","artefatos":["ANALISE_TEORICA_SOMA_M1.md"],"celula_encontrada":true},"C-085":{"id":"C-085","artefatos":["e2d_excess_huge_primes.js"],"celula_encontrada":true},"C-086":{"id":"C-086","artefatos":["r3_10_sat_fwl.py"],"celula_encontrada":true},"C-087":{"id":"C-087","artefatos":["generate_constructive.py"],"celula_encontrada":true},"C-088":{"id":"C-088","artefatos":["perfect_hash.py","perfect_hash_m8.py"],"celula_encontrada":true},"C-089":{"id":"C-089","artefatos":["fractal_wl_m8.py"],"celula_encontrada":true},"C-090":{"id":"C-090","artefatos":["generate_plots.py"],"celula_encontrada":true},"C-091":{"id":"C-091","artefatos":["06_central_binomial_factorization.py"],"celula_encontrada":true},"C-095":{"id":"C-095","artefatos":["proof_phase1_n8.py","proof_phase1_exhaustive.py","TEOREMA_COMPLETUDE.md"],"celula_encontrada":true},"C-096":{"id":"C-096","artefatos":["test_srg.py","TEOREMA_COMPLETUDE.md"],"celula_encontrada":true},"C-097":{"id":"C-097","artefatos":["TEOREMA_COMPLETUDE.md","algebraic_hierarchy.py"],"celula_encontrada":true},"C-098":{"id":"C-098","artefatos":["find_cubic_threshold.py","verify_fast.py","TEOREMA_COMPLETUDE.md"],"celula_encontrada":true},"C-099":{"id":"C-099","artefatos":["verify_fast.py","TEOREMA_COMPLETUDE.md"],"celula_encontrada":true},"C-100":{"id":"C-100","artefatos":["20_coprime_eigenvector_weights.py"],"celula_encontrada":true},"C-101":{"id":"C-101","artefatos":["22_coprime_spectral_structuring.py"],"celula_encontrada":true},"C-105":{"id":"C-105","artefatos":[],"celula_encontrada":true},"C-106":{"id":"C-106","artefatos":[],"celula_encontrada":true},"C-107":{"id":"C-107","artefatos":[],"celula_encontrada":true},"C-108":{"id":"C-108","artefatos":["verify_r09_wall_resultado.md"],"celula_encontrada":true},"C-109":{"id":"C-109","artefatos":["theorem1_proof.md","exp04_parseval_identity.js","literatura_17.md"],"celula_encontrada":true},"C-110":{"id":"C-110","artefatos":[],"celula_encontrada":true},"C-111":{"id":"C-111","artefatos":[],"celula_encontrada":true},"C-074":{"id":"C-074","artefatos":["c5_frobenius_verify.js"],"celula_encontrada":true}}
```

Linhas com hit por classe de grafia do ID (controle de que a regex alcanca cada classe; classe com zero nao tem controle e fica declarada):

| grafia | linhas com hit | primeiro arquivo |
|---|---|---|
| canonica | 4647 | research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json |
| sem_hifen | 278 | research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json |
| minuscula | 170 | research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json |
| hifen_unicode | 0 | — |

## Denominador

| camada | arquivos | bytes |
|---|---|---|
| varridos (texto, extensoes md/txt/csv/tsv/json/jsonl/js/py/cpp/c/h/sh, sob research/) | 3202 | — |
| ...com pelo menos um hit | 640 | — |
| ......excluidos por classe (lista abaixo) | 207 | 9158822 |
| ......indices de maquina (tabela que cita >= 15 dos 69) | 7 | 721670 |
| ......congelados integralmente no bundle | 77 | 241785 |
| ......no indice de linhas (secao final) | 349 | 3523281 |

Nao varridos (diretorio ou arquivo pulado na descida, com a contagem de entradas puladas):

| motivo | entradas puladas |
|---|---|
| historico de arquivo | 1996 |
| instantaneos verbatim do REGISTRY: casariam todo claim por construcao | 1 |
| estado de rodada do despertar | 1 |
| copia congelada de fonte de outra montagem (a fonte viva e varrida) | 181 |
| cadeia de eventos: transicao, nao registro de medicao | 181 |
| a propria tarefa | 1 |

## Hits por claim (arquivos distintos, todas as camadas)

| claim | arquivos com hit | no indice de linhas | excluidos por classe | indices de maquina | integrais |
|---|---|---|---|---|---|
| C-001 | 31 | 8 | 14 | 6 | 3 |
| C-002 | 18 | 3 | 9 | 5 | 1 |
| C-003 | 24 | 3 | 14 | 5 | 2 |
| C-004 | 42 | 23 | 13 | 5 | 1 |
| C-010 | 42 | 17 | 19 | 5 | 1 |
| C-011 | 59 | 34 | 15 | 6 | 4 |
| C-014 | 24 | 7 | 11 | 5 | 1 |
| C-015 | 33 | 9 | 14 | 6 | 4 |
| C-016 | 24 | 6 | 12 | 5 | 1 |
| C-017 | 27 | 7 | 10 | 7 | 3 |
| C-018 | 16 | 4 | 6 | 5 | 1 |
| C-019 | 36 | 12 | 15 | 6 | 3 |
| C-021 | 53 | 12 | 35 | 5 | 1 |
| C-030 | 26 | 4 | 13 | 5 | 4 |
| C-031 | 21 | 3 | 9 | 5 | 4 |
| C-032 | 34 | 8 | 17 | 6 | 3 |
| C-033 | 25 | 8 | 8 | 6 | 3 |
| C-034 | 40 | 20 | 14 | 5 | 1 |
| C-040 | 40 | 14 | 16 | 7 | 3 |
| C-041 | 51 | 23 | 19 | 6 | 3 |
| C-042 | 27 | 5 | 12 | 7 | 3 |
| C-045 | 34 | 16 | 11 | 6 | 1 |
| C-046 | 48 | 26 | 12 | 7 | 3 |
| C-050 | 39 | 16 | 17 | 5 | 1 |
| C-051 | 47 | 21 | 20 | 5 | 1 |
| C-060 | 26 | 4 | 13 | 6 | 3 |
| C-061 | 25 | 3 | 13 | 6 | 3 |
| C-062 | 28 | 3 | 16 | 5 | 4 |
| C-063 | 14 | 0 | 8 | 5 | 1 |
| C-064 | 26 | 4 | 14 | 5 | 3 |
| C-065 | 19 | 3 | 9 | 4 | 3 |
| C-066 | 12 | 1 | 6 | 4 | 1 |
| C-067 | 12 | 1 | 6 | 4 | 1 |
| C-068 | 17 | 3 | 6 | 5 | 3 |
| C-069 | 10 | 1 | 4 | 4 | 1 |
| C-070 | 18 | 6 | 4 | 5 | 3 |
| C-071 | 14 | 2 | 4 | 5 | 3 |
| C-072 | 35 | 14 | 12 | 6 | 3 |
| C-073 | 49 | 21 | 19 | 6 | 3 |
| C-075 | 88 | 30 | 46 | 6 | 6 |
| C-076 | 38 | 14 | 16 | 5 | 3 |
| C-077 | 20 | 3 | 8 | 6 | 3 |
| C-078 | 52 | 32 | 10 | 6 | 4 |
| C-079 | 21 | 4 | 8 | 6 | 3 |
| C-080 | 21 | 5 | 7 | 6 | 3 |
| C-081 | 116 | 82 | 23 | 6 | 5 |
| C-082 | 34 | 14 | 9 | 6 | 5 |
| C-084 | 20 | 4 | 7 | 6 | 3 |
| C-085 | 17 | 2 | 7 | 5 | 3 |
| C-086 | 17 | 3 | 5 | 6 | 3 |
| C-087 | 18 | 3 | 7 | 5 | 3 |
| C-088 | 18 | 3 | 6 | 6 | 3 |
| C-089 | 22 | 4 | 9 | 6 | 3 |
| C-090 | 51 | 26 | 14 | 7 | 4 |
| C-091 | 42 | 14 | 17 | 7 | 4 |
| C-095 | 45 | 18 | 13 | 6 | 8 |
| C-096 | 39 | 16 | 10 | 5 | 8 |
| C-097 | 102 | 51 | 36 | 7 | 8 |
| C-098 | 40 | 15 | 12 | 5 | 8 |
| C-099 | 47 | 17 | 16 | 6 | 8 |
| C-100 | 37 | 16 | 11 | 7 | 3 |
| C-101 | 36 | 14 | 12 | 7 | 3 |
| C-105 | 23 | 6 | 10 | 6 | 1 |
| C-106 | 34 | 11 | 16 | 5 | 2 |
| C-107 | 26 | 6 | 14 | 5 | 1 |
| C-108 | 99 | 61 | 29 | 6 | 3 |
| C-109 | 70 | 33 | 25 | 7 | 5 |
| C-110 | 23 | 4 | 13 | 5 | 1 |
| C-111 | 44 | 20 | 18 | 5 | 1 |
| C-074 (controle) | 132 | 78 | 41 | 6 | 7 |

## Excluidos por classe — arquivo a arquivo

Classes (a coluna `classe` usa o numero):

1. plano de montagem de outra tarefa: lista fonte, nao registra medicao
2. transcricao verbatim de documento legado preparada por tarefa (preparar-linhagem): registra o legado, nao execucao nesta camada
3. transcricao verbatim de documento legado (preparar-linhagem): registra o legado, nao execucao nesta camada
4. projecao gerada a partir do registro
5. ledger e inventario de migracao
6. metricas do fluxo
7. codigo de plataforma
8. testes de plataforma
9. fila de zeladoria
10. norma

| arquivo | bytes | claims | classe |
|---|---|---|---|
| research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json | 4090153 | C-004,C-010,C-011,C-015,C-016,C-019,C-021,C-030,C-031,C-032,C-034,C-040,C-041,C-045,C-046,C-050,C-051,C-062,C-072,C-073,C-074,C-075,C-076,C-078,C-081,C-082,C-088,C-090,C-091,C-095,C-096,C-097,C-098,C-099,C-101,C-106,C-107,C-108,C-109,C-110,C-111 | 6 |
| research/avaliacoes/fluxo-ciencia-2026-09-07/resumo.json | 20018 | C-011,C-040,C-041,C-074,C-081 | 6 |
| research/ferramentas/auditar-escala.js | 14260 | C-041 | 7 |
| research/ferramentas/metadata.js | 10400 | C-081 | 7 |
| research/ferramentas/migrar.js | 24087 | C-074 | 7 |
| research/ferramentas/montar-contexto.js | 70136 | C-097 | 7 |
| research/ferramentas/painel/publico/visao-listas.js | 28138 | C-001 | 7 |
| research/ferramentas/painel/servidor.js | 35200 | C-001 | 7 |
| research/ferramentas/preparar-linhagem.js | 32184 | C-019,C-072 | 7 |
| research/ferramentas/projetar.js | 29186 | C-097,C-108 | 7 |
| research/ferramentas/recertificar.js | 8685 | C-108 | 7 |
| research/ferramentas/revisao-critica.js | 13912 | C-097 | 7 |
| research/governanca/DEC-011-publicacao-retida-ate-um-problema-do-milenio-e-o-caso-navier-stokes.md | 21946 | C-109,C-111 | 10 |
| research/linhagens/ces/CES-N-001.md | 27197 | C-010,C-014,C-015,C-062,C-106,C-108 | 3 |
| research/linhagens/ces/CES-motor-sea-cm-kernel.md | 24612 | C-062 | 3 |
| research/linhagens/ces/CES-relatorio-final-ecdlp-patterns.md | 7539 | C-060,C-061,C-064 | 3 |
| research/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md | 5914 | C-011 | 3 |
| research/linhagens/ces/CES-resultados-schoof-256bit-secp256k1-2026-05-22.md | 5378 | C-019 | 3 |
| research/linhagens/ces/CES-secp256k1-flint-256bit.md | 4865 | C-062 | 3 |
| research/linhagens/ces/CES-verify-r09-wall-resultado.md | 4786 | C-076,C-107,C-108 | 3 |
| research/linhagens/ctb/CTB-N-001.md | 35201 | C-109,C-111 | 3 |
| research/linhagens/ctb/CTB-P-001.md | 53031 | C-003,C-109,C-110,C-111 | 3 |
| research/linhagens/ctb/CTB-relatorio-r3-c035.md | 11204 | C-003 | 3 |
| research/linhagens/ctb/CTB-verificacao-cun-assintotica.md | 8608 | C-003 | 3 |
| research/linhagens/icg/ICG-B-003.md | 5909 | C-050,C-051 | 3 |
| research/linhagens/icg/ICG-B-004.md | 6918 | C-050,C-051,C-109 | 3 |
| research/linhagens/icg/ICG-B-005.md | 5253 | C-109 | 3 |
| research/linhagens/ipr/IPR-N-001.md | 20220 | C-074 | 3 |
| research/linhagens/ipr/IPR-N-002.md | 33435 | C-074,C-075,C-079 | 3 |
| research/linhagens/ipr/IPR-N-003.md | 50095 | C-074,C-075,C-100,C-101,C-105 | 3 |
| research/linhagens/ipr/IPR-N-005.md | 67946 | C-078,C-080,C-091,C-100,C-101,C-105 | 3 |
| research/linhagens/ipr/IPR-log-pesquisa.md | 46839 | C-074,C-075 | 3 |
| research/linhagens/kum/KUM-log-pesquisa.md | 4319 | C-073,C-075 | 3 |
| research/linhagens/lgb/LGB-impacto-gaitsgory-completo.md | 10908 | C-010,C-015,C-016,C-021,C-042,C-051,C-060,C-061,C-064,C-074,C-075 | 3 |
| research/linhagens/lgb/LGB-langlands-rosetta-stone.md | 5750 | C-075 | 3 |
| research/linhagens/prp/PRP-proposta-prova.md | 8885 | C-072 | 3 |
| research/linhagens/prp/PRP-propostas-arquivadas-p-008-densidade-nula-multidimensional-proposta.md | 4601 | C-073 | 3 |
| research/linhagens/prp/PRP-propostas-arquivadas-p-009-hecke-eisenstein-m2-scale10-proposta.md | 14004 | C-016,C-040,C-074,C-075,C-076,C-106,C-107,C-108 | 3 |
| research/linhagens/prp/PRP-propostas-arquivadas-p-012-kummer-carries-fatoracao-bipartida-proposta.md | 9495 | C-090,C-091 | 3 |
| research/linhagens/prp/PRP-propostas-arquivadas-p-014-ponte-btt-circularidade-proposta.md | 17275 | C-003,C-108,C-109,C-110,C-111 | 3 |
| research/linhagens/prp/PRP-propostas-arquivadas-p-015-correcao-c044-gamma-nicolas-proposta.md | 18510 | C-041 | 3 |
| research/linhagens/prp/PRP-propostas-p-017-retratacao-preprint-coordenadas-primoriais-proposta.md | 12909 | C-001,C-002,C-003,C-004,C-109,C-111 | 3 |
| research/linhagens/prp/PRP-relatorio-final.md | 7539 | C-060,C-061,C-064 | 3 |
| research/linhagens/prp/PRP-v58-motor-completo.md | 10129 | C-065 | 3 |
| research/linhagens/prp/PRP-v58-validation-report.md | 4425 | C-065 | 3 |
| research/linhagens/psq/PSQ-17-fatos.md | 21504 | C-041 | 3 |
| research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md | 37438 | C-050,C-051 | 3 |
| research/linhagens/psq/PSQ-c-021-isomorfismo-crivo-clique.md | 7990 | C-021,C-077 | 3 |
| research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md | 21330 | C-040,C-041,C-042,C-045,C-046 | 3 |
| research/linhagens/psq/PSQ-consolidado-fase7-schoof.md | 5524 | C-014,C-015 | 3 |
| research/linhagens/psq/PSQ-descoberta-piso-pi2-2026-05-15.md | 8543 | C-030,C-031,C-032,C-033,C-034 | 3 |
| research/linhagens/psq/PSQ-log-pesquisa.md | 25953 | C-040 | 3 |
| research/linhagens/psq/PSQ-prova-quarto-momento-2026-05-14.md | 5512 | C-001,C-002,C-003,C-004 | 3 |
| research/linhagens/psq/PSQ-r3-motor-cm-e-zeros-secp256k1.md | 12894 | C-017 | 3 |
| research/linhagens/psq/PSQ-resultados-np-cm-transition-2026-05-15.md | 6021 | C-010,C-011 | 3 |
| research/linhagens/stv/STV-B-001.md | 8516 | C-075 | 3 |
| research/linhagens/stv/STV-N-001.md | 18004 | C-075 | 3 |
| research/linhagens/stv/STV-diario.md | 26361 | C-074,C-075 | 3 |
| research/linhagens/stv/STV-direcoes.md | 16177 | C-075 | 3 |
| research/linhagens/stv/STV-dossie-c6.md | 12646 | C-075 | 3 |
| research/linhagens/stv/STV-estado-historico.md | 9497 | C-075 | 3 |
| research/linhagens/stv/STV-estado.md | 10122 | C-074,C-075 | 3 |
| research/migracao/EQUIVALENCIAS-DE-CAMINHO.md | 3238 | C-041 | 5 |
| research/migracao/LABS-ARQUIVADOS.md | 3483 | C-021,C-074,C-081 | 5 |
| research/migracao/MAPEAMENTO-LEGADO.md | 11981 | C-004,C-034,C-046 | 5 |
| research/migracao/PLANO-BRAIN.md | 7053 | C-004 | 5 |
| research/migracao/auditorias/claims-lote1-2026-08-10.md | 5675 | C-010,C-016,C-078,C-107 | 5 |
| research/migracao/auditorias/claims-lotes2e3-2026-08-11.md | 5222 | C-045,C-050,C-051,C-065,C-084,C-090,C-091,C-101,C-105,C-106,C-109 | 5 |
| research/migracao/auditorias/ctb-preparada-2026-08-05.md | 5003 | C-110 | 5 |
| research/migracao/auditorias/grc-preparada-2026-08-15.md | 7339 | C-091 | 5 |
| research/migracao/auditorias/stv-s1-preparada-2026-08-15.md | 10600 | C-075,C-076,C-089,C-095,C-097,C-099 | 5 |
| research/migracao/auditorias/stv-s5-preparada-2026-08-15.md | 11330 | C-075 | 5 |
| research/migracao/inventario-bruto/brain-objetivos-2.jsonl | 51444 | C-001,C-002,C-003,C-004,C-010,C-011,C-014,C-015,C-016,C-017,C-018,C-019,C-021,C-030,C-031,C-032,C-033,C-034,C-040,C-041,C-042,C-045,C-046,C-050,C-051,C-060,C-061,C-062,C-063,C-064,C-065,C-066,C-067,C-068,C-072,C-073,C-074,C-075,C-076,C-077,C-078,C-079,C-080,C-081,C-082,C-085,C-087,C-089,C-090,C-091,C-095,C-099,C-106,C-107,C-108,C-109,C-110,C-111 | 5 |
| research/migracao/inventario-bruto/brain-pesquisas.jsonl | 47920 | C-001,C-002,C-003,C-004,C-010,C-011,C-014,C-015,C-021,C-030,C-031,C-032,C-033,C-034,C-040,C-041,C-042,C-045,C-046,C-050,C-051 | 5 |
| research/migracao/inventario-bruto/brain-raiz.jsonl | 14556 | C-001,C-002,C-003,C-004,C-010,C-011,C-014,C-015,C-016,C-017,C-018,C-019,C-021,C-030,C-031,C-032,C-033,C-034,C-040,C-041,C-042,C-045,C-046,C-050,C-051,C-060,C-061,C-062,C-063,C-064,C-065,C-066,C-067,C-068,C-069,C-070,C-071,C-072,C-073,C-074,C-075,C-076,C-077,C-078,C-079,C-080,C-081,C-082,C-084,C-085,C-086,C-087,C-088,C-089,C-090,C-091,C-095,C-096,C-097,C-098,C-099,C-100,C-101,C-105,C-106,C-107,C-108,C-109,C-110,C-111 | 5 |
| research/migracao/inventario-bruto/fatia-pequena-manual.jsonl | 13333 | C-003,C-040,C-042,C-107,C-109,C-110,C-111 | 5 |
| research/migracao/inventario-bruto/labs-a.jsonl | 5809 | C-073,C-075 | 5 |
| research/migracao/inventario-bruto/labs-curvas-schoof.jsonl | 43148 | C-001,C-010,C-014,C-017,C-019,C-060,C-061,C-062,C-063,C-076,C-106,C-107,C-108 | 5 |
| research/migracao/inventario-bruto/labs-inevitabilidade-2.jsonl | 15064 | C-074,C-075 | 5 |
| research/migracao/inventario-bruto/labs-inevitabilidade.jsonl | 20559 | C-074,C-075 | 5 |
| research/migracao/inventario-bruto/labs-mertens-crivo.jsonl | 19115 | C-050,C-051,C-109 | 5 |
| research/migracao/inventario-bruto/parte-outros-labs.jsonl | 19733 | C-095,C-096,C-097,C-098,C-099 | 5 |
| research/migracao/inventario-bruto/sato-s5.jsonl | 36713 | C-075 | 5 |
| research/migracao/propriedade.md | 196083 | C-001,C-002,C-003,C-004,C-010,C-011,C-014,C-015,C-016,C-017,C-018,C-019,C-021,C-030,C-031,C-032,C-033,C-034,C-040,C-041,C-042,C-045,C-046,C-050,C-051,C-060,C-061,C-062,C-063,C-064,C-065,C-066,C-067,C-068,C-069,C-070,C-071,C-072,C-073,C-074,C-075,C-076,C-077,C-078,C-079,C-080,C-081,C-082,C-084,C-085,C-086,C-087,C-088,C-089,C-090,C-091,C-095,C-096,C-097,C-098,C-099,C-100,C-101,C-105,C-106,C-107,C-108,C-109,C-110,C-111 | 5 |
| research/projecoes/fila-oportunidades.md | 142537 | C-041,C-045,C-050,C-051,C-072,C-073,C-074,C-076,C-081,C-090,C-097,C-101,C-108,C-109 | 4 |
| research/projecoes/fronteiras.md | 7372 | C-001,C-002,C-003,C-004,C-010,C-011,C-014,C-015,C-016,C-017,C-018,C-019,C-021,C-030,C-031,C-032,C-033,C-034,C-040,C-041,C-042,C-045,C-046,C-050,C-051,C-060,C-061,C-062,C-063,C-064,C-065,C-066,C-067,C-072,C-073,C-074,C-075,C-076,C-077,C-078,C-079,C-080,C-081,C-082,C-084,C-085,C-086,C-087,C-088,C-089,C-090,C-091,C-095,C-096,C-097,C-098,C-099,C-100,C-101,C-105,C-106,C-107,C-108,C-109,C-110,C-111 | 4 |
| research/projecoes/graph.json | 65175 | C-001,C-002,C-003,C-004,C-010,C-011,C-014,C-015,C-016,C-017,C-018,C-019,C-021,C-030,C-031,C-032,C-033,C-034,C-040,C-041,C-042,C-045,C-046,C-050,C-051,C-060,C-061,C-062,C-063,C-064,C-065,C-066,C-067,C-068,C-069,C-070,C-071,C-072,C-073,C-074,C-075,C-076,C-077,C-078,C-079,C-080,C-081,C-082,C-084,C-085,C-086,C-087,C-088,C-089,C-090,C-091,C-095,C-096,C-097,C-098,C-099,C-100,C-101,C-105,C-106,C-107,C-108,C-109,C-110,C-111 | 4 |
| research/projecoes/index.md | 12030 | C-001,C-002,C-003,C-004,C-010,C-011,C-014,C-015,C-016,C-017,C-018,C-019,C-021,C-030,C-031,C-032,C-033,C-034,C-040,C-041,C-042,C-045,C-046,C-050,C-051,C-060,C-061,C-062,C-063,C-064,C-065,C-066,C-067,C-072,C-073,C-074,C-075,C-076,C-077,C-078,C-079,C-080,C-081,C-082,C-084,C-085,C-086,C-087,C-088,C-089,C-090,C-091,C-095,C-096,C-097,C-098,C-099,C-100,C-101,C-105,C-106,C-107,C-108,C-109,C-110,C-111 | 4 |
| research/projecoes/objetivos.md | 1381 | C-068,C-069,C-070,C-071 | 4 |
| research/projecoes/retrospectiva-2026-08-12.md | 2093 | C-097 | 4 |
| research/projecoes/retrospectiva-2026-08-13.md | 2869 | C-097 | 4 |
| research/projecoes/retrospectiva-2026-08-14.md | 4041 | C-097 | 4 |
| research/projecoes/retrospectiva-2026-08-15.md | 4141 | C-097 | 4 |
| research/projecoes/retrospectiva-2026-08-16.md | 4518 | C-097 | 4 |
| research/projecoes/retrospectiva-2026-08-18.md | 4296 | C-097 | 4 |
| research/projecoes/retrospectiva-2026-08-19.md | 4287 | C-097 | 4 |
| research/projecoes/retrospectiva-2026-08-20.md | 4872 | C-097 | 4 |
| research/projecoes/retrospectiva-2026-08-26.md | 7543 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-27-2.md | 7150 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-27-3.md | 7166 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-27-4.md | 7154 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-27-5.md | 7152 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-27-6.md | 7155 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-27-7.md | 7252 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-27-8.md | 7252 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-27.md | 7151 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-31-2.md | 9109 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-31-3.md | 9109 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-08-31.md | 9101 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-01.md | 9799 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-03.md | 11265 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-07-2.md | 10392 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-07-3.md | 10383 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-07-4.md | 10381 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-07-5.md | 10418 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-07-6.md | 10393 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-07-7.md | 10389 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-07-8.md | 10407 | C-021 | 4 |
| research/projecoes/retrospectiva-2026-09-07.md | 10415 | C-021 | 4 |
| research/tarefas/T-010/manifesto-montagem.md | 6735 | C-041 | 1 |
| research/tarefas/T-011/manifesto-montagem.md | 6779 | C-095,C-096,C-097,C-098,C-099 | 1 |
| research/tarefas/T-015/manifesto-montagem.md | 6697 | C-072,C-073,C-090,C-091,C-100,C-101,C-105 | 1 |
| research/tarefas/T-021/manifesto-montagem.md | 19067 | C-010,C-106,C-107,C-108 | 1 |
| research/tarefas/T-021/outbox/linhagens/ces/CES-N-001.md | 26415 | C-010,C-014,C-015,C-062,C-106,C-108 | 2 |
| research/tarefas/T-021/outbox/linhagens/ces/CES-motor-sea-cm-kernel.md | 23830 | C-062 | 2 |
| research/tarefas/T-021/outbox/linhagens/ces/CES-relatorio-final-ecdlp-patterns.md | 6757 | C-060,C-061,C-064 | 2 |
| research/tarefas/T-021/outbox/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md | 5225 | C-011 | 2 |
| research/tarefas/T-021/outbox/linhagens/ces/CES-resultados-schoof-256bit-secp256k1-2026-05-22.md | 4664 | C-019 | 2 |
| research/tarefas/T-021/outbox/linhagens/ces/CES-secp256k1-flint-256bit.md | 4128 | C-062 | 2 |
| research/tarefas/T-021/outbox/linhagens/ces/CES-verify-r09-wall-resultado.md | 4087 | C-076,C-107,C-108 | 2 |
| research/tarefas/T-022/manifesto-montagem.md | 21660 | C-050,C-051,C-109 | 1 |
| research/tarefas/T-022/outbox/linhagens/icg/ICG-B-003.md | 5196 | C-050,C-051 | 2 |
| research/tarefas/T-022/outbox/linhagens/icg/ICG-B-004.md | 6210 | C-050,C-051,C-109 | 2 |
| research/tarefas/T-022/outbox/linhagens/icg/ICG-B-005.md | 4559 | C-109 | 2 |
| research/tarefas/T-023/manifesto-montagem.md | 26469 | C-010,C-015,C-016,C-021,C-042,C-051,C-060,C-061,C-064,C-074,C-075 | 1 |
| research/tarefas/T-023/outbox/linhagens/lgb/LGB-impacto-gaitsgory-completo.md | 10202 | C-010,C-015,C-016,C-021,C-042,C-051,C-060,C-061,C-064,C-074,C-075 | 2 |
| research/tarefas/T-023/outbox/linhagens/lgb/LGB-langlands-rosetta-stone.md | 5040 | C-075 | 2 |
| research/tarefas/T-024/manifesto-montagem.md | 31229 | C-073,C-075 | 1 |
| research/tarefas/T-024/outbox/linhagens/kum/KUM-log-pesquisa.md | 3272 | C-073,C-075 | 2 |
| research/tarefas/T-032/manifesto-montagem.md | 8101 | C-097 | 1 |
| research/tarefas/T-033/manifesto-montagem.md | 18449 | C-108 | 1 |
| research/tarefas/T-034/manifesto-montagem.md | 37926 | C-095,C-096,C-097,C-098,C-099,C-108 | 1 |
| research/tarefas/T-035/manifesto-montagem.md | 21882 | C-072,C-100,C-101,C-105 | 1 |
| research/tarefas/T-036/manifesto-montagem.md | 23538 | C-082,C-091 | 1 |
| research/tarefas/T-037/manifesto-montagem.md | 20761 | C-074,C-075,C-076,C-089,C-095,C-097,C-099 | 1 |
| research/tarefas/T-038/manifesto-montagem.md | 25039 | C-075,C-097 | 1 |
| research/tarefas/T-039/manifesto-montagem.md | 39973 | C-075,C-097 | 1 |
| research/tarefas/T-041/manifesto-montagem.md | 34226 | C-075,C-097 | 1 |
| research/tarefas/T-041/outbox/linhagens/stv/STV-B-001.md | 7749 | C-075 | 2 |
| research/tarefas/T-041/outbox/linhagens/stv/STV-N-001.md | 17150 | C-075 | 2 |
| research/tarefas/T-041/outbox/linhagens/stv/STV-diario.md | 25602 | C-074,C-075 | 2 |
| research/tarefas/T-041/outbox/linhagens/stv/STV-direcoes.md | 15418 | C-075 | 2 |
| research/tarefas/T-041/outbox/linhagens/stv/STV-dossie-c6.md | 11950 | C-075 | 2 |
| research/tarefas/T-041/outbox/linhagens/stv/STV-estado-historico.md | 8738 | C-075 | 2 |
| research/tarefas/T-041/outbox/linhagens/stv/STV-estado.md | 9369 | C-074,C-075 | 2 |
| research/tarefas/T-042/manifesto-montagem.md | 17962 | C-109,C-110,C-111 | 1 |
| research/tarefas/T-043/manifesto-montagem.md | 25224 | C-076,C-108 | 1 |
| research/tarefas/T-044/manifesto-montagem.md | 29079 | C-032,C-034,C-081 | 1 |
| research/tarefas/T-045/manifesto-montagem.md | 16822 | C-010,C-019,C-108 | 1 |
| research/tarefas/T-049/manifesto-montagem.md | 13716 | C-004,C-034,C-046 | 1 |
| research/tarefas/T-051/manifesto-montagem.md | 38522 | C-075,C-097 | 1 |
| research/tarefas/T-052/manifesto-montagem.md | 8286 | C-081 | 1 |
| research/tarefas/T-054/manifesto-montagem.md | 39323 | C-032,C-034,C-081 | 1 |
| research/tarefas/T-059/manifesto-montagem.md | 28886 | C-081 | 1 |
| research/tarefas/T-066/manifesto-montagem.md | 9166 | C-040,C-078 | 1 |
| research/tarefas/T-068/manifesto-montagem.md | 42670 | C-091 | 1 |
| research/tarefas/T-074/manifesto-montagem.md | 18178 | C-074 | 1 |
| research/tarefas/T-075/manifesto-montagem.md | 33622 | C-074 | 1 |
| research/tarefas/T-076/manifesto-montagem.md | 144040 | C-074 | 1 |
| research/tarefas/T-077/manifesto-montagem.md | 66355 | C-074,C-087,C-097 | 1 |
| research/tarefas/T-078/manifesto-montagem.md | 65267 | C-074,C-089,C-108 | 1 |
| research/tarefas/T-079/manifesto-montagem.md | 33341 | C-100 | 1 |
| research/tarefas/T-081/manifesto-montagem.md | 25893 | C-097 | 1 |
| research/tarefas/T-084/manifesto-montagem.md | 35253 | C-041,C-108 | 1 |
| research/tarefas/T-088/manifesto-montagem.md | 20133 | C-108 | 1 |
| research/tarefas/T-092/manifesto-montagem.md | 38294 | C-111 | 1 |
| research/tarefas/T-095/manifesto-montagem.md | 30012 | C-073,C-074,C-075,C-076 | 1 |
| research/tarefas/T-096/manifesto-montagem.md | 63584 | C-081 | 1 |
| research/tarefas/T-107/manifesto-montagem.md | 28976 | C-030,C-032 | 1 |
| research/tarefas/T-109/manifesto-montagem.md | 29969 | C-090 | 1 |
| research/tarefas/T-112/manifesto-montagem.md | 66808 | C-030,C-032,C-034 | 1 |
| research/tarefas/T-113/manifesto-montagem.md | 36731 | C-017,C-019,C-030,C-032,C-062,C-064,C-106 | 1 |
| research/tarefas/T-114/manifesto-montagem.md | 118924 | C-030,C-032,C-084,C-108 | 1 |
| research/tarefas/T-115/manifesto-montagem.md | 46539 | C-032,C-040,C-073,C-081,C-091,C-098,C-099,C-108,C-109,C-110,C-111 | 1 |
| research/tarefas/T-117/manifesto-montagem.md | 62488 | C-032,C-040,C-068,C-073,C-077,C-081,C-091,C-098,C-099,C-108,C-111 | 1 |
| research/tarefas/T-119/manifesto-montagem.md | 49389 | C-085,C-091,C-099,C-109 | 1 |
| research/tarefas/T-120/manifesto-montagem.md | 70497 | C-109 | 1 |
| research/tarefas/T-121/manifesto-montagem.md | 55532 | C-079 | 1 |
| research/tarefas/T-124/manifesto-montagem.md | 55771 | C-017,C-019,C-062,C-063,C-064,C-074,C-100,C-106 | 1 |
| research/tarefas/T-126/manifesto-montagem.md | 14451 | C-074 | 1 |
| research/tarefas/T-127/manifesto-montagem.md | 17653 | C-011,C-074,C-095,C-096,C-097,C-098,C-099 | 1 |
| research/tarefas/T-128/manifesto-montagem.md | 20362 | C-074 | 1 |
| research/tarefas/T-134/manifesto-montagem.md | 13637 | C-074,C-075,C-081,C-082 | 1 |
| research/tarefas/T-135/manifesto-montagem.md | 13939 | C-074,C-081 | 1 |
| research/tarefas/T-139/manifesto-montagem.md | 11644 | C-041,C-074 | 1 |
| research/tarefas/T-141/manifesto-montagem.md | 33037 | C-011,C-097 | 1 |
| research/tarefas/T-143/manifesto-montagem.md | 70814 | C-074,C-081 | 1 |
| research/tarefas/T-148/manifesto-montagem.md | 33103 | C-073,C-090 | 1 |
| research/tarefas/T-151/manifesto-montagem.md | 42480 | C-090 | 1 |
| research/tarefas/T-167/manifesto-montagem.md | 27230 | C-041,C-081,C-097 | 1 |
| research/tarefas/T-175/manifesto-montagem.md | 25367 | C-011,C-097 | 1 |
| research/tarefas/T-181/manifesto-montagem.md | 19204 | C-074 | 1 |
| research/testes/nucleo.test.js | 44495 | C-001,C-046,C-073,C-097 | 8 |
| research/testes/operacao.test.js | 384654 | C-010,C-019,C-097,C-108,C-111 | 8 |
| research/testes/painel.test.js | 68875 | C-001 | 8 |
| research/testes/zeladoria.test.js | 16661 | C-081 | 8 |
| research/zeladoria/.ledger.jsonl | 65287 | C-106 | 9 |

## Indices de maquina — arquivo a arquivo

Tabelas que citam muitos claims ao mesmo tempo (inventario, censo, varredura). Nao sao registro de reexecucao; os dois censos que importam (T-141 e T-173) estao congelados integralmente.

| arquivo | bytes | sha256 (LF) | claims da populacao |
|---|---|---|---|
| research/tarefas/T-066/outbox/tabelas/saida_varredura.txt | 306525 | 8c46cbaa5305f5bd6ceca162f07e6c2d663f061fe4b2b8f5c07f9bf9d0636d44 | 51 |
| research/tarefas/T-141/fontes/arvore-329f324e-pai.txt | 186272 | 084d4bbf15560722ec60c397d95a6213a8dda8c6c355f2977d746af8c9935555 | 69 |
| research/tarefas/T-141/fontes/arvore-hoje.txt | 79535 | 66206cd06b02a005a5f6292329d92b5a13c45994369422f5e212f487a8c5abeb | 69 |
| research/tarefas/T-141/fontes/registry-coluna-evidencia.txt | 12378 | e1ecdd7c54bfc16ff5bd1e676d5172f6e380733267c8ba2114bca48e1b89d8a9 | 69 |
| research/tarefas/T-141/outbox/tabelas/medicao-artefatos.json | 61575 | 0b5c81a75196e0774030cf9de7aa41c76beb1cfdb855556b9cdcf8dc3764c845 | 69 |
| research/tarefas/T-148/outbox/tabelas/portao-precedencia.json | 39489 | 2ba0b786d3b8ca678e5d82de18b20a691390d6dc9fe762c8e6ef9359998a8cf1 | 15 |
| research/tarefas/T-173/outbox/gerador/censo.json | 35896 | 0ba5ce77f5c33a5541fb298a8419c99b7ea5d35b591421dbb7932a28480d82d2 | 46 |

## Congelados integralmente no bundle (com hit; nao repetidos abaixo)

| arquivo | bytes | claims |
|---|---|---|
| research/evidencias/brain/C-001/evidencia.md | 1528 | C-001 |
| research/evidencias/brain/C-002/evidencia.md | 1547 | C-002 |
| research/evidencias/brain/C-003/evidencia.md | 1546 | C-003 |
| research/evidencias/brain/C-004/evidencia.md | 1495 | C-004 |
| research/evidencias/brain/C-010/evidencia.md | 1551 | C-010 |
| research/evidencias/brain/C-011/evidencia.md | 1558 | C-011 |
| research/evidencias/brain/C-014/evidencia.md | 1575 | C-014 |
| research/evidencias/brain/C-015/evidencia.md | 1571 | C-015 |
| research/evidencias/brain/C-016/evidencia.md | 1543 | C-016 |
| research/evidencias/brain/C-017/evidencia.md | 1619 | C-017 |
| research/evidencias/brain/C-018/evidencia.md | 1591 | C-018 |
| research/evidencias/brain/C-019/evidencia.md | 1631 | C-019 |
| research/evidencias/brain/C-021/evidencia.md | 1655 | C-021 |
| research/evidencias/brain/C-030/evidencia.md | 1568 | C-030 |
| research/evidencias/brain/C-031/evidencia.md | 1555 | C-031 |
| research/evidencias/brain/C-032/evidencia.md | 1562 | C-032 |
| research/evidencias/brain/C-033/evidencia.md | 1529 | C-033 |
| research/evidencias/brain/C-034/evidencia.md | 1506 | C-034 |
| research/evidencias/brain/C-040/evidencia.md | 1520 | C-040 |
| research/evidencias/brain/C-041/evidencia.md | 1542 | C-041 |
| research/evidencias/brain/C-042/evidencia.md | 1573 | C-042 |
| research/evidencias/brain/C-045/evidencia.md | 1549 | C-045 |
| research/evidencias/brain/C-046/evidencia.md | 1515 | C-046 |
| research/evidencias/brain/C-050/evidencia.md | 1538 | C-050 |
| research/evidencias/brain/C-051/evidencia.md | 1530 | C-051 |
| research/evidencias/brain/C-060/evidencia.md | 1614 | C-060 |
| research/evidencias/brain/C-061/evidencia.md | 1610 | C-061 |
| research/evidencias/brain/C-062/evidencia.md | 1614 | C-062 |
| research/evidencias/brain/C-063/evidencia.md | 1582 | C-063 |
| research/evidencias/brain/C-064/evidencia.md | 1596 | C-064 |
| research/evidencias/brain/C-065/evidencia.md | 1592 | C-065 |
| research/evidencias/brain/C-066/evidencia.md | 1571 | C-066 |
| research/evidencias/brain/C-067/evidencia.md | 1571 | C-067 |
| research/evidencias/brain/C-068/evidencia.md | 1617 | C-068 |
| research/evidencias/brain/C-069/evidencia.md | 1645 | C-069 |
| research/evidencias/brain/C-070/evidencia.md | 1658 | C-070 |
| research/evidencias/brain/C-071/evidencia.md | 1657 | C-071 |
| research/evidencias/brain/C-072/evidencia.md | 1632 | C-072 |
| research/evidencias/brain/C-073/evidencia.md | 1656 | C-073 |
| research/evidencias/brain/C-074/evidencia.md | 10711 | C-074,C-075 |
| research/evidencias/brain/C-075/evidencia.md | 1649 | C-075 |
| research/evidencias/brain/C-076/evidencia.md | 4353 | C-076 |
| research/evidencias/brain/C-077/evidencia.md | 1612 | C-077 |
| research/evidencias/brain/C-078/evidencia.md | 1622 | C-078,C-081 |
| research/evidencias/brain/C-079/evidencia.md | 1643 | C-079 |
| research/evidencias/brain/C-080/evidencia.md | 1629 | C-080 |
| research/evidencias/brain/C-081/evidencia.md | 3517 | C-076,C-078,C-081 |
| research/evidencias/brain/C-082/evidencia.md | 1666 | C-082 |
| research/evidencias/brain/C-084/evidencia.md | 1595 | C-084 |
| research/evidencias/brain/C-085/evidencia.md | 1617 | C-085 |
| research/evidencias/brain/C-086/evidencia.md | 1604 | C-086 |
| research/evidencias/brain/C-087/evidencia.md | 1611 | C-087 |
| research/evidencias/brain/C-088/evidencia.md | 1612 | C-088 |
| research/evidencias/brain/C-089/evidencia.md | 1592 | C-089 |
| research/evidencias/brain/C-090/evidencia.md | 1861 | C-090 |
| research/evidencias/brain/C-091/evidencia.md | 1946 | C-091 |
| research/evidencias/brain/C-095/evidencia.md | 1713 | C-095,C-096,C-097,C-098,C-099 |
| research/evidencias/brain/C-096/evidencia.md | 1627 | C-095,C-096,C-097,C-098,C-099 |
| research/evidencias/brain/C-097/evidencia.md | 3655 | C-095,C-096,C-097,C-098,C-099 |
| research/evidencias/brain/C-098/evidencia.md | 1668 | C-095,C-096,C-097,C-098,C-099 |
| research/evidencias/brain/C-099/evidencia.md | 1676 | C-095,C-096,C-097,C-098,C-099 |
| research/evidencias/brain/C-100/evidencia.md | 1945 | C-100 |
| research/evidencias/brain/C-101/evidencia.md | 1802 | C-101 |
| research/evidencias/brain/C-105/evidencia.md | 1717 | C-105 |
| research/evidencias/brain/C-106/evidencia.md | 2036 | C-075,C-106 |
| research/evidencias/brain/C-107/evidencia.md | 1774 | C-106,C-107 |
| research/evidencias/brain/C-108/evidencia.md | 2650 | C-076,C-108 |
| research/evidencias/brain/C-109/evidencia.md | 3193 | C-109 |
| research/evidencias/brain/C-110/evidencia.md | 1932 | C-110 |
| research/evidencias/brain/C-111/evidencia.md | 2297 | C-003,C-109,C-111 |
| research/oportunidades/OP-593-c-090-esta-confirmed-em-r3-por-evidencia-computacional-e-o-u.md | 6899 | C-090 |
| research/tarefas/T-126/outbox/propostas.md | 5479 | C-074 |
| research/tarefas/T-126/outbox/resultado.md | 9346 | C-074 |
| research/tarefas/T-141/outbox/resultado.md | 46065 | C-011,C-015,C-030,C-031,C-046,C-062,C-065,C-074,C-081,C-082,C-091,C-095,C-096,C-097,C-098,C-099,C-109 |
| research/tarefas/T-141/outbox/tabelas/artefatos-citados.tsv | 4962 | C-001,C-011,C-015,C-017,C-019,C-030,C-031,C-032,C-033,C-040,C-041,C-042,C-060,C-061,C-062,C-064,C-065,C-068,C-070,C-071,C-072,C-073,C-074,C-075,C-077,C-078,C-079,C-080,C-081,C-082,C-084,C-085,C-086,C-087,C-088,C-089,C-090,C-091,C-095,C-096,C-097,C-098,C-099,C-100,C-101,C-108,C-109 |
| research/tarefas/T-173/outbox/censo-citacoes-registry/censo.csv | 18690 | C-001,C-011,C-015,C-017,C-019,C-030,C-031,C-032,C-033,C-040,C-041,C-042,C-060,C-061,C-062,C-064,C-068,C-070,C-071,C-072,C-073,C-074,C-075,C-077,C-078,C-079,C-080,C-081,C-082,C-084,C-085,C-086,C-087,C-088,C-089,C-090,C-091,C-095,C-096,C-097,C-098,C-099,C-100,C-101,C-108,C-109 |
| research/tarefas/T-173/outbox/resultado.md | 17307 | C-046,C-074,C-075,C-082 |

## Indice de linhas

Formato: `L<numero> [<claims casados>] <linha verbatim>`. Uma linha por hit, sem contexto vizinho. Linha que nao basta para decidir e 'indecidivel pelo bundle', nao zero.

### research/entregas/PROP-LINGUAGEM-ASERCAO.md

sha256 (LF) 9f7af14d68e4fcb2cb4ed46f45064d2afacd1471792f167543fc4d0b2feae985 · 15871 B · 10 linha(s) com hit · claims: C-001, C-011, C-041, C-074, C-075, C-076, C-078, C-079, C-095, C-100, C-108, C-110

L43 [C-074] escrevi no dossiê canônico de `C-074` que o par caso/controle dava conteúdo ao veredito.
L89 [C-074] Avaliei a forma de `C-074` contra o CSV que `T-095` produziu. **Os números corretos:**
L146 [C-074,C-075,C-079,C-100] | `igualdade` | dois lados calculáveis | `C-074`, `C-075`, `C-079`, `C-100` |
L147 [C-001,C-076,C-110] | `limiar` | um lado calculável contra número ou ordem | `C-001`, `C-076`, `C-110` |
L148 [C-041,C-095] | `contagem` | quantidade sobre conjunto declarado | `C-041` (`0 violações em 50,8M`), `C-095` (`colisões=0`) |
L173 [C-041] prosa por gramática (`10⁷`, `50.8M`, `1.018.997.864`) e foi assim que achou que `C-041` alega
L207 [C-074] claims. O teste de `C-074` só funcionou porque `T-095` produziu o CSV **nesta camada**.
L268 [C-074] E é barato de testar onde esta proposta já testou: o CSV do `C-074` tem **4819 bytes e 39
L310 [C-011] > *"Em 21/ago eu nomeei `np_cm_transition.cpp` na célula de `C-020` para fechar `RC-C-020`, e
L323 [C-078,C-108] - **A classificação 60/20 é julgamento de um ator só.** `C-078` e `C-108` ficaram na fronteira —

### research/entregas/REVISAO-T008-T015.md

sha256 (LF) bab6c7c661ca8eed53cf0f284e3a01ce78016a80d6f888923335a9e8fa1ff289 · 5259 B · 2 linha(s) com hit · claims: C-095, C-096, C-097, C-098, C-099

L94 [C-095,C-096,C-097,C-098,C-099] - **T-011:** as citações por seção e linha conferem em `TEOREMA_COMPLETUDE.md`. O achado sobre
L104 [C-097] `RC-C-020`, `RC-C-043` e `RC-C-097` continuam **bloqueantes**: nenhuma entrega alterou

### research/entregas/T-009-c-020.md

sha256 (LF) 9f6f82441e6fbdb18fce6d903e2a9f6515fc40cd97e6d3bfeb5819d20315b017 · 2828 B · 3 linha(s) com hit · claims: C-011

L18 [C-011] **`obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`**
L23 [C-011] // np_cm_transition.cpp — Oportunidade 3: Transição NP × Ressonador CM (C×B)
L58 [C-011] `np_cm_transition.cpp` **não fecha** o parecer sozinho, mas o rebaixa de `bloqueante` para

### research/entregas/T-010-escala.md

sha256 (LF) 59139760c70c5f0d37ff4186fe522922a53ce0ec1ff72cc7428f5e0b44a1f7e5 · 3955 B · 8 linha(s) com hit · claims: C-041

L13 [C-041] ## Entrega 1 — a citação de `C-041`
L29 [C-041] O único achado é `C-041`, que era o caso conhecido:
L32 [C-041] [NAO ALCANCA] C-041: enunciado afirma 50.8M (5.08e+7); o artefato citado alcanca
L38 [C-041] A primeira versão deu **`alcanca`** para `C-041` — o exato caso para o qual foi construída.
L39 [C-041] Causa: tomava o **maior literal numérico** do fonte, e `frente_a_nicolas.cpp` contém um
L48 [C-041]    efetivo é `π(limite)`, não o limite — no caso de `C-041`, 6,2×10⁵ e não 10⁷, e a distância
L51 [C-041] Sem o segundo conserto a ferramenta acertaria `C-041` pelo motivo errado.
L66 [C-041] > — `C-041`.

### research/entregas/T-011-c-097.md

sha256 (LF) ed09421a28a532c5081fc8f336537c337fe78efc86b2ea2ec775ee50d3cfa2f3 · 3189 B · 5 linha(s) com hit · claims: C-095, C-096, C-097, C-098, C-099

L16 [C-095,C-096,C-097,C-098,C-099] `obsidian/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md`.
L47 [C-097] | | `C-097` (mantém ID) | claim novo |
L53 [C-097] | relação | — | `depende_de: C-097` |
L63 [C-097] - ✅ não renumera `C-097`.
L67 [C-097] Não altera `obsidian/`. A divisão é proposta; `RC-C-097` segue **bloqueante**. E o achado

### research/entregas/T-014-retratacoes.md

sha256 (LF) 9f9120ced893a557ed6554b05adb397f6f065febc1bbcbf729c1e23081c80e7f · 3849 B · 8 linha(s) com hit · claims: C-004, C-010, C-019, C-034, C-046, C-051

L21 [C-046] | R-03 | — | — | **C-046** |
L22 [C-004] | R-04 | C-004 | RETRACTED | C-004 ✅ |
L23 [C-051] | **R-07** | **C-051** | **CONFIRMED** | — |
L24 [C-034] | R-08 | C-034 | RETRACTED | C-034 ✅ |
L30 [C-051] `C-051` — *"Σ²(L) linear (não log) → não-GUE"* — que é **o que substituiu** o enunciado
L31 [C-051] retratado (*"Gaps seguem GUE"*). `C-051` está `CONFIRMED` e **corretamente**: é o resultado
L44 [C-010,C-019] | linha 21 | "Claims confirmados: C-010–C-019 (**exceto C-012, C-013 retratados**)" |
L65 [C-051] | **(d) ligação invertida (sucessor, não vítima)** | R-07→C-051 | anotar o sentido no ledger |

### research/entregas/T-015-f-08.md

sha256 (LF) d0b8f83403674cf5b0e70791f9705df59fe2f610880ec9bd30aa503763c8b00a · 3349 B · 4 linha(s) com hit · claims: C-072, C-073

L31 [C-072] A fronteira testa isso por generalização dirigida: `C-072` leva o produto de Euler para
L32 [C-073] `Z[i]`, `C-073` leva a densidade squarefree para três dimensões. Se a estrutura for real, a
L67 [C-072] documento do legado enuncia a pergunta de F-08; eu a formulei a partir do que `C-072` e
L68 [C-073] `C-073` fazem (Euler em `Z[i]`, squarefree em 3D) e do posicionamento em

### research/entregas/T-024-revisao-critica.md

sha256 (LF) 600a86e2a04727da04ee50b83f30fb7cadc95455953aeb53fbc8857b52c20792 · 11125 B · 5 linha(s) com hit · claims: C-073

L44 [C-073] `REGISTRY.md` linha 204 registra `C-073` ✅ com `41.6% → 1.5%` em 12 escalas, e o documento
L84 [C-073] *Menor conserto:* o `revisor-integrador` ou o `curador` prende `C-073`, `C-094` e `P-008` ao
L87 [C-073] **4 — `observacao` — `C-073` tem dois expoentes, e a entrega citou os dois sem os comparar.**
L107 [C-073] Segunda rival, sobre o portão de precedência: *"o executor descreveu `C-073` a partir do resumo
L157 [C-073] - **`OP-051`** — `C-073` confirmado carrega dois expoentes materialmente distintos:

### research/entregas/T-033-revisao-critica.md

sha256 (LF) 34c4f9b6e4848d3bb54108962a109e47200a7ad53fff7db9b50cc88d3069649a · 19808 B · 9 linha(s) com hit · claims: C-004, C-010, C-011, C-014, C-015, C-034, C-046, C-108

L135 [C-108] A §3.3 reproduz a tabela de `C-108` e conclui: *"A razão de `C-108` reproduz em 3 casas
L160 [C-108] **Isto não derruba `C-108`** — pelo contrário, torna a energia diagonal ainda **mais**
L211 [C-004,C-034,C-046] aplicado a `C-004`, `C-034` e `C-046` — o `REGISTRY` **sabe** marcar retratado na tabela e
L229 [C-004,C-034,C-046] com dado, não com argumento: `C-004`, `C-034` e `C-046` estão marcadas `❌` na tabela.
L255 [C-010,C-011,C-014,C-015] Cramér"`); `F-02` com `claims: [C-010, C-011, C-014, C-015]`, `retracted: [C-012, C-013]`,
L294 [C-108] 1. **`C-108` afirma no `REGISTRY` uma constância que não se mantém.** A linha 110 sustenta
L295 [C-108]    `C-108` em *"razão ≈1.09 **constante em 4 escalas**"*. Medido: 1.101 em `X = 2·10⁵`, e as
L297 [C-108]    `E(X) → π(X)`. **Não derruba `C-108`** — reforça a tese dele e corrige o suporte. Tipo
L331 [C-108] `retratacao.md` excluídos do bundle, e a matemática de `C-012`/`C-013`/`C-108` como

### research/evidencias/brain/C-020/evidencia.md

sha256 (LF) e4b78d49d8323fe8d86ccc64c1bb54c9bec90713bf3fb748ee7fe201c3213324 · 7778 B · 4 linha(s) com hit · claims: C-011

L40 [C-011] `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As "3 frentes unificadas" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo "governa" afirma causalidade que evidência de correlação não autoriza
L51 [C-011] reproduziu a evidência. O programa `np_cm_transition.cpp` saiu da árvore de trabalho na
L54 [C-011] `git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`
L98 [C-011]   reexecutar `np_cm_transition.cpp`.

### research/evidencias/brain/C-112/evidencia.md

sha256 (LF) 68cf2a175f5f6fd1f543a6ea9bc0b0a014d3278134601707e44f19415e321690 · 2820 B · 1 linha(s) com hit · claims: C-095, C-096, C-097, C-098, C-099

L41 [C-095,C-096,C-097,C-098,C-099] `TEOREMA_COMPLETUDE.md` §8 (Teorema 4, Limite Fundamental), com prova encerrada em ∎ e verificação Shrikhande vs L(K₄), ambos SRG(16,6,2,2): colisão persistente em 𝒫_k para k=1..8. **Nasce em 21/ago da divisão de `C-097` pedida pelo achado 1 de `RC-C-097`; depende_de C-097.** O passo 1 do menor conserto foi executado nesta rodada e a barreira é **resultado próprio, não corolário**: está rotulada Teorema 4 num documento que reserva "Corolário" para §5 (Corolários 1–3); a prova acrescenta um ingrediente ausente da equivalência — o fechamento em dimensão 3 da álgebra span{I, A, J−I−A} do SRG; e carrega hipótese própria e mais estreita. ⚠️ **Escopo corrigido na divisão:** `C-097` afirmava a barreira para cospectrais **em geral**, e a prova de §8 estabelece só para SRGs cospectrais **de mesmos parâmetros** — medido por `research/entregas/T-011-c-097.md`. Rigor a atribuir por quem migrar: afirmação de impossibilidade só chega a R3+ com prova ou varredura exaustiva do espaço, e o par Shrikhande/L(K₄) é uma amostra. `C-096` registra que o FWL com egonets **supera** esta barreira, e §8 explica por quê (egonets carregam informação não-polinomial em A): não há tensão entre C-096 e C-112

### research/evidencias/brain/R-03/retratacao.md

sha256 (LF) 525227b6c5c53df869f7fbc96d98f5949df777f68a2325a937f4cf3f39236af8 · 1454 B · 3 linha(s) com hit · claims: C-046

L22 [C-046]     - '[[research/linhagens/src/SRC-BRAIN-REGISTRY.md]] C-046'
L41 [C-046] C-046
L49 [C-046] - C-046

### research/evidencias/brain/R-04/retratacao.md

sha256 (LF) 2115827288fbfe43b46fc41bc7992a5180c3b6a0438f29ea6c8e45d7fe64cc5e · 1469 B · 3 linha(s) com hit · claims: C-004

L22 [C-004]     - '[[research/linhagens/src/SRC-BRAIN-REGISTRY.md]] C-004'
L41 [C-004] C-004
L49 [C-004] - C-004

### research/evidencias/brain/R-07/retratacao.md

sha256 (LF) 1efeb7ae4990c25b8186de855d1f83976d3b4974738d7aaafcd883af38577860 · 1365 B · 1 linha(s) com hit · claims: C-051

L38 [C-051] C-051

### research/evidencias/brain/R-08/retratacao.md

sha256 (LF) 553ff1ca513aa6afdb505fb3b367a1e8e93a5ecdb85222dcce30a605810f59c6 · 1507 B · 4 linha(s) com hit · claims: C-032, C-034

L22 [C-034]     - '[[research/linhagens/src/SRC-BRAIN-REGISTRY.md]] C-034'
L41 [C-032,C-034] C-034, `dispersao_v2.cpp`
L45 [C-032,C-034] dispersao_v2.cpp (drift corrigido), citado na evidencia do registro junto de C-034
L49 [C-034] - C-034

### research/evidencias/externas/AUD-REGISTRY-79-artefatos.md

sha256 (LF) 50ffa8bf35dfab72758022ca1eb7b72ee28e322877a02da5f24d166b9890a9c3 · 9411 B · 26 linha(s) com hit · claims: C-001, C-017, C-030, C-031, C-050, C-065, C-084, C-095, C-096, C-097, C-098, C-099, C-108

L14 [C-097] `T-032` mediu que `C-020`, `C-043` e `C-097` não têm artefato regenerável e propôs medir os 79
L40 [C-001,C-084,C-108] Os quatro que nomeiam documento: `C-001`, `C-108`, `C-083`, `C-084`.
L42 [C-017,C-095] **Zero fontes publicadas na coluna de evidência** — apesar de `C-017` citar LMFDB e `C-095`/
L43 [C-098] `C-098` citarem OEIS A000088 no **enunciado**. A fonte publicada aparece no que o claim
L73 [C-095] | `C-095` | `proof_phase1_n8.py`, `proof_phase1_exhaustive.py` |
L74 [C-096] | `C-096` | `test_srg.py` |
L75 [C-097] | `C-097` | `algebraic_hierarchy.py` |
L76 [C-098,C-099] | `C-098` | `find_cubic_threshold.py`, `verify_fast.py` |
L77 [C-098,C-099] | `C-099` | `verify_fast.py` |
L78 [C-031] | `C-031` | `moeda.exe` |
L82 [C-030] - `C-030` cita `test_simpson.exe`; existe `obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/test_simpson.cpp`;
L83 [C-065] - `C-065` cita `v58_kangaroo_glv.c`; existe `.cu` em três caminhos.
L89 [C-095,C-096,C-097,C-098,C-099] **`C-095`, `C-096`, `C-097`, `C-098` e `C-099` são cinco claims consecutivos de `F-09`, todos
L96 [C-097] `C-097` é uma das três entidades com parecer bloqueante aberto. `T-032` concluiu, sem olhar o
L118 [C-050] unificadas"* contém um `3`, e `C-050` porque *"Artigo 799 linhas"* conta linhas do artigo, não
L145 [C-095,C-096,C-097,C-098,C-099] | `C-095` | `proof_phase1_n8.py`, `proof_phase1_exhaustive.py` | `TEOREMA_COMPLETUDE.md` §3 | **sim** |
L146 [C-095,C-096,C-097,C-098,C-099] | `C-096` | `test_srg.py` | `TEOREMA_COMPLETUDE.md` §8 | **sim** |
L147 [C-095,C-096,C-097,C-098,C-099] | `C-097` | `algebraic_hierarchy.py` | `TEOREMA_COMPLETUDE.md` §6, §8 | **sim** |
L148 [C-095,C-096,C-097,C-098,C-099] | `C-098` | `find_cubic_threshold.py`, `verify_fast.py` | `TEOREMA_COMPLETUDE.md` §7 | **sim** |
L149 [C-095,C-096,C-097,C-098,C-099] | `C-099` | `verify_fast.py`, e **`geng`** (ferramenta publicada, nauty) | `TEOREMA_COMPLETUDE.md` §7 | **sim** |
L151 [C-095,C-096,C-097,C-098,C-099] `obsidian/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` tem 418 linhas, com
L158 [C-095,C-098,C-099] - `C-095`, `C-098` e `C-099` afirmam **contagens exaustivas** — 12.346 grafos e 76.208.835
L162 [C-096,C-097] - `C-096` e `C-097` afirmam **fatos estruturais** — FWL distingue Rook de Shrikhande;
L167 [C-031] ### Errata 2 — `C-031` tem artefato; a citação é que está mangled
L169 [C-031] `moeda.exe` não existe, mas `obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/dois_lados_moeda.cpp`
L171 [C-030,C-065] citação com artefato presente, junto de `C-030` (`test_simpson.exe` → `.cpp`) e `C-065`

### research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md

sha256 (LF) 40ee97a439c2c530797b3457c50b364a6db6d7aba62ea1ff1b62318a5a426089 · 14895 B · 20 linha(s) com hit · claims: C-017, C-040, C-042, C-045, C-046, C-072, C-073, C-088, C-090, C-091, C-097, C-100, C-101, C-105, C-108, C-109, C-111

L22 [C-017,C-040,C-042,C-045,C-046,C-072,C-073,C-088,C-090,C-091,C-097] textual: **17** (C-017, C-040, C-042, C-045, C-046, C-072, C-073, C-088, C-090, C-091, C-097,
L23 [C-100,C-101,C-105,C-108,C-109,C-111] C-100, C-101, C-105, C-108, C-109, C-111).
L70 [C-109] | `C-109` (No-Go de Parseval) | **intacto** | O Teorema E dá ≥ 2/3 dos zeros de uma L-função de Dirichlet primitiva na linha; **não prova GRH(mod q)**. C-109 é um *se e somente se* sobre a condição plena `RH ∧ GRH(mod q)`, e proporção parcial não a estabelece. |
L71 [C-111] | `C-111` (redução condicional BTT) | **intacto** | Depende de CUN e de bounds para $\max_{\chi\neq\chi_0}\|\psi(x,\chi)\|$. O resultado externo é sobre localização de zeros, não sobre esses bounds. |
L72 [C-108] | `C-108` (muro R-09, M₂ de $L(E,s)$) | **intacto** | O Teorema E cobre L-funções de **Dirichlet**, não de curva elíptica. Nada toca o argumento da variância diagonal. |
L83 [C-109] > com o próprio `C-109`. Mantido abaixo como registro do que foi pensado.
L113 [C-045] O catálogo de equivalências da RH deste projeto — `C-045` ("6 equivalências RH validadas") e o
L120 [C-109] - **`C-109` lê uma isometria.** Decompõe $V_q$ na base unitária de caracteres e conclui, por
L157 [C-042] Fourier, operador de dilatação no lado orbital). `C-042` é a fórmula explícita usada como
L177 [C-109] ### Errata 3 — a rota do `fronteira3` é circular, e quem a refuta é `C-109`
L187 [C-109] exatamente $V_q$ com $q$ fixo — **o objeto de `C-109`** — e o Corolário 2 de
L188 [C-109] `theorem1_proof.md` prova que esse bound é equivalente a `RH ∧ GRH(mod q)`. A rota supõe o
L199 [C-109] **O projeto tinha, desde `C-109`, o teorema que mata esta rota, e ninguém os pôs lado a
L210 [C-109]    `C-109` não há compressão alguma;
L211 [C-109] 2. **os papéis estão trocados.** Em `C-109` os zeros estão no **vetor** e a forma é o produto
L222 [C-109] $V_q$ é objeto inteiramente do lado (P). Por isso `C-109` e o método do paper são
L223 [C-109] **ortogonais**, não opostos — e por isso `C-109` **não** é um no-go para a ponte: ele
L235 [C-101] Também não catalogado: `P-005`/`C-101` escreve *"a assinatura espectral é $(-1)^{|S|}$"* e
L249 [C-108,C-109,C-111] O veredito de `OP-022` permanece: **nenhum dos 79 claims muda**, e `C-109`, `C-111` e `C-108`
L250 [C-108] seguem intactos. A revisão adversarial confirmou os três e **reforçou** `C-108`: a Observação

### research/evidencias/externas/MED-C081-omega-exato-ate-1493.md

sha256 (LF) b04d06a4d1b8b9ab55f44f296338c428dd4725345c0ba9670ee40c0591936a26 · 11702 B · 21 linha(s) com hit · claims: C-076, C-078, C-081

L2 [C-081] id: MED-C081-omega-exato-ate-1493
L7 [C-081] alvo_entidade: C-081
L8 [C-081] fonte_avaliada: obsidian/brain/REGISTRY.md (linha de C-081)
L23 [C-081] `C-081` registra *"ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)"* com evidência
L24 [C-081] `complexity_analysis.js`. Nenhuma das duas metades reproduz: o script citado **não computa
L54 [C-081] `obsidian/labs_archive/ramsey_paley_clique/src/complexity_analysis.js` linha 85:
L61 [C-078] O 1,17 está em `RESUMO.md` §7, padrão **P7**, que é `C-078` — e a evidência de `C-078` é
L62 [C-078,C-081] `pattern_search.js` linha 147:
L68 [C-081] `complexity_analysis.js` roda e nunca imprime 1,17: a única menção a `ω` e `log p` na saída é
L72 [C-078,C-081] `pattern_search.js` roda e imprime, no bloco **P7**, exatamente esta tabela:
L87 [C-081] `p ≤ 41`**, e `C-081` as declara como 95 primos `p ≤ 1201`.
L89 [C-078] **O número é reproduzível — sobre a amostra errada.** `C-078` mediu 5 primos (`p ≤ 41`);
L90 [C-081] `C-081` reescreveu o mesmo valor como se fosse medida de 95 primos (`p ≤ 1201`) e citou um
L93 [C-081] ## 4. O valor exato sobre a amostra que `C-081` declara
L108 [C-076] **O corte das metades cai em `p = 569`** — exatamente a fronteira até onde `C-076` declara
L135 [C-081] é **verificar o passo 1 numericamente** (116 primos, 0 violações) e apontar que `C-081`
L144 [C-081] - **Não retrata `C-081`.** Retratação é ato de superfície canônica e exige as quatro
L152 [C-076,C-078] - **não toca `C-076`, `C-078` nem o `O(p^1,88)`.** `C-078` mediu o que mediu, em 5 primos,
L153 [C-078,C-081]   e está correto no escopo dele. O defeito é a migração de escopo entre `C-078` e `C-081`;
L158 [C-081]     gcc -O2 -o omega_paley research/evidencias/omega-paley-exato.c -lm
L162 [C-081] `omega-paley-exato.c` imprime só `p,omega,ratio` (`grep -i "residuo\|residue\|n(p)\|nqr"`

### research/evidencias/externas/MED-C093-omega-central-2ln2.md

sha256 (LF) 410aa05a5bf83503032eaa080e4abf0ae4b959fcbabad54df0ea2704f81e5013 · 7025 B · 1 linha(s) com hit · claims: C-081

L150 [C-081] precedência que `OP-105`/`OP-106` fizeram para `C-081`. Fica para a tarefa derivada.

### research/evidencias/externas/MED-C108-razao-ate-1e6.md

sha256 (LF) 6c66265b3d71b5a52cfd271ab3274c7ae627fe3e46e576a9f6a01873389ea6c4 · 5333 B · 6 linha(s) com hit · claims: C-108

L2 [C-108] id: MED-C108-razao-ate-1e6
L7 [C-108] alvo_entidade: C-108
L8 [C-108] fonte_avaliada: obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md
L46 [C-108] publicados em `verify_r09_wall_resultado.md`, e depois as três escalas que o parecer de
L105 [C-108] **Não decide `§3.5-B3`** — se verificar `C-108` a `X ≤ 20000` autoriza retratar claims
L111 [C-108] de Evidência de `C-108` no `REGISTRY` — que era o ato para o qual `T-043` foi criada. Está

### research/evidencias/externas/PREC-C093-item7-xylouris-2007.md

sha256 (LF) dfa0abb753ddf595cd025e25b122c2ba4b1446e0700f9044b5f3992fbd25077d · 22674 B · 2 linha(s) com hit · claims: C-081, C-100

L43 [C-081] > precedência que `OP-105`/`OP-106` fizeram para `C-081`. Fica para a tarefa derivada.
L305 [C-100] A linha 208 é a linha do próprio `C-093`. A linha 210 é `C-100` (limite espectral da

### research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md

sha256 (LF) ca03003e1cab6a566602f69046d94bc5d08210b8db64836a29866d5c9cbb896d · 9739 B · 9 linha(s) com hit · claims: C-042, C-073, C-108, C-109, C-111

L15 [C-042]   - C-042
L16 [C-108]   - C-108
L17 [C-109]   - C-109
L33 [C-109] técnica alcança **L-funções de Dirichlet primitivas**, que é onde `C-109` faz a sua afirmação
L147 [C-042] | `C-042` | reconstrução espectral via **fórmula explícita** (`formula_650_zeros.cpp`, primeira linha: *"FORMULA EXPLICITA com 650+ zeros"*) contra 100K zeros de Odlyzko. O §2 inteiro do paper é a fórmula explícita de Weil, e a formalização Lean a prova de primeiros princípios. Mesma ferramenta. |
L148 [C-108] | `C-108` | muro R-09, sobre $M_2$ de $L(E,s)$ — grau 2. A Observação 7.2(ii) do paper trata exatamente de grau 2 e declara o método **"a degree-one method"**, com $c=6/13<1/2$ para uma L de GL(2) individual, *"i.e. nothing, whatever the window"*. Mesmo terreno, obstruções **distintas**. |
L149 [C-109] | `C-109` | No-Go de Parseval, sobre $V_q$ e `GRH(mod q)`. O Teorema E opera em L-funções de Dirichlet primitivas. Mesmo terreno, e `AUD-ZETA23` §7 errata 4 explica por que os dois são **ortogonais**, não opostos. |
L151 [C-111] **`C-111` foi deliberadamente excluído.** Ele depende de bounds para
L160 [C-073] 2026-08-12; as ocorrências de `41.6` encontradas são de `C-073` (densidade squarefree de

### research/evidencias/n-menor-nao-residuo.js

sha256 (LF) 1972cfc5c6b6eb2580ba815973f16aece2f19d564f5e98816d0ce0817b57c2ed · 1996 B · 6 linha(s) com hit · claims: C-081

L9 [C-081] // n-menor-nao-residuo.js — produtor da coluna n(p) de MED-C081 secao 9 (OP-206)
L14 [C-081] // omega(P_p) >= n(p) — a cota inferior usada em MED-C081 secao 2 e secao 6.
L16 [C-081] // omega-paley-exato.c (o produtor das colunas p,omega,ratio) NAO computa esta
L17 [C-081] // coluna: `grep -i "residuo\|residue\|n(p)\|nqr" research/evidencias/omega-paley-exato.c`
L19 [C-081] // repositorio (os dois scripts citados em MED-C081 secao 6/§reproducao —
L24 [C-081] // Imprime p,n(p) para todo primo p = 1 mod 4, p <= p_max (mesma faixa de MED-C081 secao 9).

### research/evidencias/omega-paley-exato.c

sha256 (LF) 27398010a9a4f2aec1a38f365b1ad2bd2285157ee458a7a6143dd92ddd7db2d8 · 3132 B · 1 linha(s) com hit · claims: C-081

L9 [C-081] // Regenera a medicao de MED-C081-omega-exato-ate-1493.md (OP-105).

### research/labs/crivo-tensorial-bridge/lab.md

sha256 (LF) 3193b3e46c4e1b7ac22cff4392e7b48e8299bc39abc355e1d7393648d7681f51 · 5523 B · 4 linha(s) com hit · claims: C-109, C-110, C-111

L20 [C-111] **`v̂(k,x) = V_Lambda(x;q)/x`** com `q = P_k#` — é `O(1)` em `x` (e a subida medida de `R(k)` é efeito de se medir em `x < q^2`), ou cresce como `ln q`? A resposta decide se sobra alguma forma da CUN — cota **num intervalo** `x em [q^2, X_0(k)]` — e, com ela, a ponte BTT `C-111` (redução **condicional**, nunca rota não-circular para RH).
L27 [C-110] - Não é o enunciado forte da CUN nem a CUN Forte `V̂ <= (k ln k)^2/phi(q)` — a primeira caiu por teorema publicado, a segunda é `C-110`, **refutada** com gap crescendo (24x, 262x, 3892x em `k`=5,6,7);
L28 [C-109] - Não é o regime de `q` **fixo** com variância CRT/primorial — fechado por `C-109` (R4); briefing nesse regime é re-pesquisa de claim confirmado;
L64 [C-111] - Citar `C-035`: o ID **não existe** no `REGISTRY.md`. O claim da ponte BTT é `C-111`, e é **condicional**. Também não citar `analise_asintotica_cun.md` §3 Obs. 1 ("`V̂` é incrivelmente estável conforme `x -> infinito`") — medida como FALSA: `v̂(k=2)` cai por fator 14,1 entre `x=10^6` e `x=10^7`.

### research/labs/generalizacao-espectral-algebrica/lab.md

sha256 (LF) 5fc84aa23c47878a28eec524c157e181761556378ca52e36c907adc813efbccb · 3206 B · 1 linha(s) com hit · claims: C-100, C-101

L25 [C-100,C-101] - Não é o caso `Z`, já fechado: `C-100`/`C-101` (`lambda_1/N -> 0,67846226`, energia `6/pi^2` **exata**, confirmados) — aqui `Z` entra só como **controle** do mesmo código;

### research/labs/generalizacao-ruido-central/lab.md

sha256 (LF) 2de4355719c1bb453c97517fe319fb573d2af3957a7201a7ac990246876f582d · 4318 B · 2 linha(s) com hit · claims: C-091

L21 [C-091] A constante de ruído **`C_k`** do multinomial k-central `M_k(n) = (kn)!/(n!)^k`, definida por `ln A_n^{(k)} ~ C_k sqrt(kn)` sobre o bloco ruidoso `p <= sqrt(kn)` — qual a forma fechada de `C_k`, sabendo que `C_2 = 1/2 + eta(1/2) = 1,1048986` é **exata** (`C-091`) e que a lei linear `C_k = (k-1)C` está **RETRATADA** (`R-04`: red team `beta = 1,38`, o correto é `k log k`)?
L48 [C-091] valores de C(theta) em theta = 1/2, 1/3, ..., 1/k. Como C(1/2) ja tem ancora exata (C-091) mas

### research/labs/p007-lei-parabolica-r3/lab.md

sha256 (LF) 8efd693f0ed67509a12ededbe8df65d6c3a8c6f58c70283359f8ef4c4a836055 · 4039 B · 2 linha(s) com hit · claims: C-091

L20 [C-091] **`C_infinito(theta)`**, a constante de ruído de Kummer do binomial geral `binom(mn, rn)` com `theta = r/m`, definida por `ln(bloco ruidoso) = soma_{p<=sqrt(mn)} v_p . ln p ~ C(theta) sqrt(mn)` — existe **forma fechada** de `C_infinito(theta)`, derivada da estatística de carries, que reproduza **exatamente** a âncora `C_infinito(1/2) = 1/2 + eta(1/2) = 1,1048986` (`C-091`) e sobreviva a teste fora da amostra com `r > 1`?
L52 [C-091] - A parábola `C(theta) ~ 0,76 + 1,65.theta(1-theta)` como lei: dá `C(1/2) = 1,1725` contra o valor **exato** `1,1049` (`C-091`) — 6,1% de erro na única âncora exata, e os coeficientes `(A,B)` derivam com `n` (fits pré-assintóticos, verificado até `n = 1,2.10^6`). Serve como forma a testar, nunca como resultado.

### research/labs/ramsey-paley-clique/lab.md

sha256 (LF) b3fc2f9a5a9aec3fb9d2f09b0fd825e5be81201e31ce76263f8fc43c5828a017 · 4200 B · 1 linha(s) com hit · claims: C-081

L43 [C-081] fresca medida (MED-C081-omega-exato-ate-1493.md) confirma o padrao: razao omega/ln p sobe de

### research/labs/sato-tate-vertical-cliques/lab.md

sha256 (LF) 7f6c136d4c44814b31737b6a5932f437f0b92c763666264874af9e2084651bc2 · 8646 B · 1 linha(s) com hit · claims: C-074

L113 [C-074] **`T_O(p)` (T-053, este lab) e `c₄(P_p)` (`C-074`, `LAB-RAMSEY-PALEY-CLIQUE`) dependem do

### research/labs/unificacao-fine-structure-alpha/outbox/propostas.md

sha256 (LF) 1ce5f77ff77255be68f1e42c0a1f0b5d6fb37d0a9dbd205f1ec78b0dd083c066 · 31558 B · 13 linha(s) com hit · claims: C-090

L30 [C-090] **Conferido e procede (2) — `C-090` cobre o caso `k=2`.** Li `fontes-legadas/brain/REGISTRY.md`
L34 [C-090] os tres. `research/evidencias/brain/C-090/evidencia.md` classifica `tipo_enunciado:
L46 [C-090] normaliza por `E(e^u)·e^{-u/2}`; `C-090` e o preprint usam `x^{-1/4}`. **Medi, nao presumi.**
L57 [C-090] `C-090` esta certo**, por um fator de dois no expoente, e a distancia entre o medido e a
L64 [C-090] internamente inconsistente**: o mesmo acervo escreve `x^{-1/4}` no `REGISTRY.md` (`C-090`), no
L152 [C-090] - **`superada`** descreveria um resultado posterior que tornasse este obsoleto. `C-090` e de
L157 [C-090]   modular` absorvido no lab sato-tate). Nao ha lab receptor: `C-090` e claim, nao lab, e a
L218 [C-090] 0,5000 por `x^{1/2}`. A normalizacao correta e `x^{-1/4}`, que e a que `C-090`
L306 [C-090] - **`C-090`** (`fontes-legadas/brain/REGISTRY.md` linha 206, 30/mai) — enunciado, normalizacao
L308 [C-090]   `originalidade: conhecida`, `rigor: R3` em `research/evidencias/brain/C-090/evidencia.md`;
L337 [C-090] `C-090`) devolve zero arquivos, confirmado por `agente-1` em `RC-T-148`, e o
L390 [C-090] - porque: o Objeto do lab normaliza por E(e^u)e^{-u/2} e o expoente esta errado por um fator de dois. Medido nesta rodada por regressao de log(RMS de E) contra u = log x em N = 10^8, com detrend linear local: 0,2455 (16 janelas, R2 0,93), 0,2463 (32 janelas, R2 0,96), 0,2486 (64 janelas, R2 0,95), contra 0,2500 previsto por x^{1/4} e 0,5000 por x^{1/2}. C-090 e o preprint interno sempre usaram x^{-1/4}. A origem do erro e a fonte legada e nao a transcricao: o README congelado em T-034 escreve e^{-u/2} nas linhas 36 e 76 enquanto o mesmo acervo escreve x^{-1/4} no REGISTRY, no preprint e no roadmap. A errata nao invalida medicao alguma, porque a posicao dos picos e invariante ao expoente: 8/8 sob as duas normalizacoes em N = 10^8. Atencao ao confirmar: --objeto SUBSTITUI o corpo inteiro da secao, entao o TEXTO A ja vem completo.
L401 [C-090] - porque: disparou a clausula positiva do criterio pre-registrado, verbatim "a assinatura sobreviver a N = 10^7, a multiplos seeds e ao detrend logaritmico, com SNR reprodutivel e posicao de pico estavel", nas cinco partes. N chegou a 10^9; seeds com jitter em OP-087 e 20 variantes em T-148; detrend logaritmico em todas; 8 dos 8 maiores picos em gamma_n/2 dentro de 0,15 largura por quatro implementacoes independentes; e SNR reprodutivel medido nesta rodada em 7,3 (N = 2e7) e 8,9 (N = 1e8) contra os 7,71 do baseline legado, invariante a troca de grade. Os dois ramos de refutada nao dispararam: o (1) foi testado e voltou negativo, e o (2), Goldston-Montgomery, nunca foi testado por ninguem e fica registrado no desfecho como o unico caminho conhecido de reabertura. O texto do desfecho grava que o caso k=2 e reproducao de resultado conhecido, com dois precedentes internos (C-090 e paper_spectralsquarefree.tex secao 5), e que a dependencia em k nao teve conferencia de literatura externa por ninguem, de modo que o ramo 4 de OP-591 nunca possa disparar. NAO EXECUTAR antes das tres portas da secao 4: as duas atualizacoes de lab acima, T-148 fora de em_revisao, e T-149 concluida ou cancelada, porque labs.js encerrar nao confere tarefa viva e deixaria T-149 orfa.

### research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md

sha256 (LF) 3fd616682893f955c84b0b77a7a9ff8c9011b00237a74158cbace09c12a53b7a · 8224 B · 5 linha(s) com hit · claims: C-041, C-097

L93 [C-041] | `OP-008` `C-041` | número **está certo**; corrigir a citação e **varrer a classe** | `T-010` + `RC-C-041` maior |
L94 [C-097] | `OP-009` `C-097` | **dividir**, e só se a barreira for resultado próprio | `T-011` + `RC-C-097` bloqueante |
L120 [C-041] ### 4.2 As três severidades, e por que `C-041` não bloqueia
L122 [C-097] `C-020`, `C-043` e `C-097` receberam parecer **bloqueante**: nenhum dos três pode ter
L123 [C-041] autoridade transferida como está. `C-041` recebeu **maior**: o enunciado se sustenta, e o

### research/oportunidades/DECISOES-PENDENTES.md

sha256 (LF) 12a3b3a7f0c0eefbfbd94282bd8d0d08e4eb4cb223189d1edb26d7109b699529 · 5695 B · 3 linha(s) com hit · claims: C-041, C-097

L55 [C-041] ### `OP-008` — `C-041` cita script que não alcança a escala afirmada
L64 [C-097] ### `OP-009` — `C-097` empacota dois enunciados
L70 [C-097] **Saída:** dividir em dois claims, preservando `C-097` sem renumeração e dando ID novo ao

### research/oportunidades/OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.md

sha256 (LF) f4a11948d02e957c838c616659484fc2265afe3b3b8f31561effca0f5a662251 · 3981 B · 1 linha(s) com hit · claims: C-078

L70 [C-078] Vale registrar um vizinho não-duplicado: `C-078` ("7 padrões **universais**" a partir de 5

### research/oportunidades/OP-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm.md

sha256 (LF) f9aa5e810dccdb3957a1d91fdba8c14e9add88346baaea7445b0086dd1ff9bfe · 3231 B · 12 linha(s) com hit · claims: C-041

L11 [C-041]   - research/evidencias/brain/C-041/evidencia.md@59fc02dc3da4
L15 [C-041] # OP-008 — C-041 cita script que nao alcanca a escala que o claim afirma
L19 [C-041] O `C-041` afirma **0 violações em 50,8 milhões de primos** e cita como evidência
L20 [C-041] `frente_a_nicolas.cpp` — script que varre apenas até 10⁷, cerca de 620 mil primos. O número
L28 [C-041] - `frente_a_nicolas.cpp` — `LIMIT=10⁷`, ~620K primos. É o citado;
L43 [C-041] `frente_a_nicolas.cpp` encontra um programa que roda, produz resultado coerente, e mesmo
L48 [C-041] Baixo: acrescentar `validacao_v2.cpp` à evidência do `C-041`, deixando claro qual script
L56 [C-041] Buscado por `C-041`, `Nicolas` e `frente_a_nicolas` em `research/`: aparece no dossiê
L57 [C-041] preparado `research/evidencias/brain/C-041/evidencia.md` e na auditoria do lote 2. Nenhuma
L65 [C-041] Verificado nos dois fontes: `frente_a_nicolas.cpp` varre 10⁷; `validacao_v2.cpp` declara
L69 [C-041] Encaminhada para **`T-010`**. O conserto de `C-041` é uma linha; o que vale é a segunda
L71 [C-041] fechar a classe é o que muda a confiabilidade. Parecer `RC-C-041`, severidade `maior` — não

### research/oportunidades/OP-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s.md

sha256 (LF) 0340319a2e0b7aee6e84d75fe5734f05175366a21d39823338463688a626f3e8 · 3134 B · 7 linha(s) com hit · claims: C-095, C-096, C-097, C-098, C-099

L13 [C-097] # OP-009 — C-097 empacota equivalencia e barreira espectral num claim so
L17 [C-097] O `C-097` afirma, numa linha só, **duas coisas distintas**: uma equivalência algébrica
L42 [C-097] Baixo em execução, mas **não é ato de migração**. Dividir `C-097` em dois claims altera o
L46 [C-097] Se dividido, a numeração precisa preservar o histórico: `C-097` não pode ser renumerado, e
L51 [C-097] Buscado por `C-097`, `barreira espectral` e `equivalencia algebrica` em `research/`:
L61 [C-095,C-096,C-097,C-098,C-099] Encaminhada para **`T-011`**, que primeiro verifica em `TEOREMA_COMPLETUDE.md` §6/§8 se a
L66 [C-097] defeito. Bloqueio ativo: `RC-C-097`, severidade `bloqueante`.

### research/oportunidades/OP-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado.md

sha256 (LF) 23dae7ed502604b433a4f5a4829573424f48f58b1a917a1a471105833b0d90e6 · 4212 B · 3 linha(s) com hit · claims: C-004, C-034, C-046

L27 [C-004] | `C-004` ← `R-04` | ✅ |
L28 [C-034] | `C-034` ← `R-08` | ✅ |
L29 [C-046] | `C-046` ← `R-03` | ✅ |

### research/oportunidades/OP-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira.md

sha256 (LF) a53fa644de41262c87981117d5c26dd74674330368e3863c736828919ceb3a6f · 2729 B · 1 linha(s) com hit · claims: C-072, C-073, C-090, C-091, C-100, C-101, C-105

L31 [C-072,C-073,C-090,C-091,C-100,C-101,C-105] | claims apontando para ela | **10**: C-072, C-073, C-090, C-091, C-100, C-101, C-105 na espinha, mais C-092, C-093, C-094 fora da migracao |

### research/oportunidades/OP-013-23-claims-apontam-para-uma-fronteira-cujo-documento-nao-os-l.md

sha256 (LF) 02b586a5eaff83c53cc2414c00240ac591e47216276d57f33e22501d32a954ef · 3889 B · 4 linha(s) com hit · claims: C-016, C-017, C-018, C-019, C-021, C-082, C-084, C-089, C-095, C-099, C-106, C-107, C-108, C-109, C-110, C-111

L27 [C-016,C-017,C-018,C-019,C-106,C-107,C-108] | F-02 | 11 | 6 | C-016, C-017, C-018, C-019, C-106, C-107, C-108 |
L28 [C-021] | F-03 | 1 | 1 | C-021 |
L29 [C-109,C-110,C-111] | F-04 | 8 | 5 | C-109, C-110, C-111 |
L30 [C-082,C-084,C-089,C-095,C-099] | F-09 | 20 | 8 | C-082, C-084 a C-089, C-095 a C-099 |

### research/oportunidades/OP-014-claims-escopados-direto-em-objetivo-mas-documento-de-objetiv.md

sha256 (LF) 1e92c4e5a6a4971c3bc0894ce1da4db3b660a9f47a93aaf8665216f9b97533b5 · 3215 B · 2 linha(s) com hit · claims: C-001, C-004, C-068, C-069, C-070, C-071

L22 [C-068,C-069,C-070,C-071] C-068, C-069, C-070 e C-071 declaram `Escopo: O-01`, sem passar por fronteira nenhuma. Do
L62 [C-001,C-004,C-068,C-071] `O-01` (C-068 a C-071) são conjunto **distinto** dos 4 de `F-01` (C-001 a C-004). Não são

### research/oportunidades/OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md

sha256 (LF) 4c122b2e4327bca7865fc9daa9286e359acf892fae8acae5016004b8a0b5ab8a · 1460 B · 3 linha(s) com hit · claims: C-097

L14 [C-097] # OP-018 — 3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097
L18 [C-097] 3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.
L30 [C-097] Se, para qualquer uma das tres entidades (C-020, C-043, C-097), o artefato regeneravel exigido pela condicao 1 da barra NAO puder ser produzido a partir do que existe hoje no repositorio — script mais comando mais saida, ou prova formal completa —, a tarefa falha por criterio proprio e registra a entidade como sustentada por evidencia inexistente. Nao vale substituir artefato por argumento: a medicao e a existencia do artefato, nao a plausibilidade do claim.

### research/oportunidades/OP-020-residuo-das-13-retratacoes-2-contradicoes-vigentes-no-regist.md

sha256 (LF) f892d322641f2349a2e8b5e485c16c1bb55df4c7473f2c0b12be7a9140fa69e8 · 6489 B · 2 linha(s) com hit · claims: C-051, C-097

L39 [C-051] OP-011 e a origem desta linhagem e foi consumida por T-014, que a refinou: os cinco "sem explicacao" viraram quatro, e a categoria (d) ligacao-invertida (R-07 nomeia o SUCESSOR C-051, nao a vitima) nao existia em OP-011. Esta oportunidade cobre so o residuo que T-014 declarou aberto, nao o que ela fechou.
L57 [C-097] `REGISTRY` foi editado tres vezes por ordem do dono, para fechar `RC-C-020`, `RC-C-043` e `RC-C-097`.

### research/oportunidades/OP-022-conferir-se-algum-claim-de-f-01-f-04-muda-com-a-nova-frontei.md

sha256 (LF) 7729a230c1a6a90472994d7e5810eed149aa6c209f36173ebd10cc78ffdfd6b5 · 3783 B · 3 linha(s) com hit · claims: C-073, C-108, C-109, C-111

L17 [C-073,C-109] O recorde incondicional de zeros de zeta na linha critica passou de 5/12 = 0,4166 (PRZZ 2020) para 2/3, e o Teorema E do mesmo paper estende a L-funcoes de Dirichlet primitivas. Uma primeira busca por 5/12, 41.6, Levinson e "linha critica" em research/evidencias/, research/linhagens/ e research/projecoes/index.md NAO achou claim que dependa do limiar antigo — as ocorrencias de 41.6 sao de C-073 (densidade squarefree de trinomios) e nao tem relacao. O que a busca por string NAO cobre: (i) claim cujo ENQUADRAMENTO assume a fronteira antiga sem cita-la; (ii) C-109, que afirma V_q << x log^B x <=> RH ∧ GRH(mod q) e cujo eixo GRH e exatamente onde o Teorema E opera; (iii) rota de lab aberto que perseguiria algo agora coberto pelo resultado externo.
L29 [C-109] Se a passagem sistematica por F-01, F-04 e pelos labs abertos nao encontrar NENHUM claim cujo enunciado, evidencia ou rota mude sob a nova fronteira, a tarefa falha pelo proprio criterio e registra "sem impacto medido" como resultado. Nao vale concluir impacto por adjacencia tematica: exige apontar a linha do claim ou da rota que muda. Especificamente para C-109, a medicao e: o Teorema E toca a afirmacao de C-109 sobre GRH(mod q) de modo a alterar seu escopo declarado, sim ou nao.
L43 [C-108,C-109,C-111] 5/12 -> 2/3 nao contradiz nem supera nada. C-109, C-111 e C-108 conferidos um a um e

### research/oportunidades/OP-023-reabrir-a-saida-a-de-dec-005-painel-de-refutadores-distintos.md

sha256 (LF) 1d662d68c6e22ab9ab1f3b33289a5d4b9ff5b50df5d7e603ed2f6e101a3a9c61 · 7890 B · 1 linha(s) com hit · claims: C-095, C-096, C-097, C-098, C-099

L76 [C-095,C-096,C-097,C-098,C-099] publicadas; conferiu `TEOREMA_COMPLETUDE.md` §6 e §8 linha a linha; recalculou o fit de

### research/oportunidades/OP-024-a-rota-crt-do-fronteira3-e-circular-e-quem-a-refuta-e-c-109-.md

sha256 (LF) a251980e8e9152181014491139e7fbf58db3e223ebfddce3d58652beb0a59bd5 · 3602 B · 5 linha(s) com hit · claims: C-109

L14 [C-109] # OP-024 — a rota CRT do fronteira3 e circular, e quem a refuta e C-109 do proprio projeto
L23 [C-109] exatamente $V_q$ com $q$ fixo — **o objeto de `C-109`** — e o Corolario 2 de
L24 [C-109] `obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md` prova que esse bound
L44 [C-109] O projeto produziu em `C-109` o teorema que mata esta rota e **nunca pos os dois lado a**
L54 [C-109] Baixo, e nao envolve matematica nova: anotar o `fronteira3` apontando `C-109` e a

### research/oportunidades/OP-025-montador-contexto-md-diz-que-entidade-ausente-do-manifesto-e.md

sha256 (LF) 102a7e3fac15e28aa63a694fc7d3bf64e76a25ec6804cb619d50361064f85f99 · 5672 B · 3 linha(s) com hit · claims: C-097

L17 [C-097] Medido ao montar `T-032` (entidades `C-020`, `C-043`, `C-097`):
L31 [C-097] Conferido: `C-097` esta em `propriedade.md` na fase `preparada` e resolve normalmente;
L67 [C-097] --entities C-020,C-043,C-097` e ler o codigo de erro.

### research/oportunidades/OP-027-bundle-de-t-032-omitiu-os-3-pareceres-rc-c-e-as-3-entregas-q.md

sha256 (LF) d211acadf26bc481d59c23230e893d8a8dd8cbc3bc375b8f63d027d855567670 · 5173 B · 10 linha(s) com hit · claims: C-011, C-097

L15 [C-097] # OP-027 — Bundle de T-032 omitiu os 3 pareceres RC-C-* e as 3 entregas que ja tinham localizado os artefatos de C-020, C-043 e C-097
L21 [C-097] `RC-C-043…` e `RC-C-097…` — os três pareceres que a própria tarefa cita como bloqueantes —
L22 [C-097] e sem `research/entregas/T-008-c-043.md`, `T-009-c-020.md` e `T-011-c-097.md`, que em
L36 [C-011] `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`. As
L47 [C-097] os documentos que já a discutem — `C-097` resolveu normalmente e mesmo assim veio sem
L48 [C-097] `RC-C-097` nem `T-011`.
L85 [C-097] | `RC-C-097…` | `alvo_entidade` |
L88 [C-097] | `T-011-c-097.md` | **nenhum** — agora: nome do arquivo |
L90 [C-097] `T-011-c-097.md` não tem o campo **e** o H1 não cita a entidade: *"T-011 — a barreira
L92 [C-097] arquivo de `T-011-c-097.md` está declarando o alvo no nome, e o nome é tão deliberado

### research/oportunidades/OP-030-despertar-reservar-transiciona-sem-conferir-o-artefato-do-pa.md

sha256 (LF) 5d4859a5d9930da32e9cb838848280dff9016eb13ac855df32d966b3920e4c9a · 13801 B · 1 linha(s) com hit · claims: C-041, C-097

L31 [C-041,C-097] tem 5 pareceres (`RC-C-020`, `RC-C-041`, `RC-C-043`, `RC-C-097`, `RC-T-032`) e nenhum e

### research/oportunidades/OP-031-c-108-sustenta-se-em-razao-constante-em-4-escalas-que-nao-se.md

sha256 (LF) 7c18be1210d9f7190c6e0419418610bc46a2e67a5996673c7b1417183c1f4163 · 4184 B · 7 linha(s) com hit · claims: C-108

L12 [C-108]   - research/evidencias/externas/MED-C108-razao-ate-1e6.md@ausente
L16 [C-108] # OP-031 — C-108 sustenta-se em razao constante em 4 escalas que nao se mantem fora da decada testada (1.101 em X=2e5); enunciado limpo e E(X) -> pi(X)
L20 [C-108] A razao E(X)/(X/lnX) que sustenta C-108 no REGISTRY nao e constante: medida em 1.084-1.091 na decada [2e3, 2e4] e em 1.107 / 1.103 / 1.101 em X = 5e4 / 1e5 / 2e5.
L24 [C-108] C-108 e um resultado NEGATIVO correto e citavel (o estimador mede variancia trivial, nao sinal GRH), mas a linha 110 do REGISTRY o apoia numa constancia que nao existe fora da decada testada. A aparencia de constancia e cancelamento de dois drifts opostos: E(X)/pi(X) sobe de 0.9415 para 0.9729 enquanto pi(X)/(X/lnX) cai de 1.1515 para 1.1201. O enunciado limpo e MAIS FORTE e E(X) -> pi(X): a media de a_p^2/p converge a 1, que e o segundo momento de Sato-Tate, medido em 1.0031 em X = 2e5. Nao fazer deixa um claim confirmado apoiado num artefato de faixa, no mesmo padrao que custou R-13 ao projeto.
L36 [C-108] Buscado por C-108, por constante em 4 escalas e por 1.09 nas 47 fontes do bundle de T-033 e na fila OP-001..OP-030. Nenhuma oportunidade aberta trata do suporte numerico de C-108; OP-020 trata do residuo das retratacoes, nao disto.
L55 [C-108]   `research/evidencias/externas/MED-C108-razao-ate-1e6.md`;
L56 [C-108] - a célula de Evidência de `C-108` no `REGISTRY` trocou *"razão ≈1.09 constante em 4

### research/oportunidades/OP-033-registry-linha-101-c-013-e-incoerente-com-seu-proprio-docume.md

sha256 (LF) d6c5bc63fdec1efaac2157974ef0f8ac12a8eb0c8e741ba493ba118cd9b6e646 · 7296 B · 7 linha(s) com hit · claims: C-004, C-014, C-034, C-046, C-051, C-108

L43 [C-014] próprio `REGISTRY` a refuta: `C-014`, três linhas abaixo, tem `13→21/mai`. Uma linha escrita
L49 [C-004,C-034,C-046] convenção de retratação existe e é aplicada em `C-004`, `C-034` e `C-046` — texto riscado,
L63 [C-051] | `C-051` | `R-07` retrata *"Gaps seguem GUE"*; `C-051` diz *"não-GUE"* e *"Refuta GUE"*. É a **prova** da retração, não o retratado |
L67 [C-051] sustenta*, e só ler o enunciado distingue os dois. Quase marquei `C-051` como retratado.
L103 [C-108] 3. retratar `C-108`, que está `✅` e diz *"Explica R-09/R-10"* (`REGISTRY.md:110`).
L120 [C-108] **O que continua aberto, e é de mérito:** se a verificação de `C-108` a `X ≤ 20000` autoriza
L122 [C-108] anterior — `OP-031`, sobre a razão de `C-108` não se manter fora da década testada — e a

### research/oportunidades/OP-034-cabecalho-do-registry-subconta-retratacoes-diz-retracoes-9-c.md

sha256 (LF) 82ee27ec412644182b7800131c63e040c64dd25f1927d1084b4fa9b5eb16853b · 2920 B · 1 linha(s) com hit · claims: C-108

L22 [C-108] O cabecalho e a primeira coisa que se le no SSoT do projeto, e ele subconta as retratacoes em 4. Tambem declara Ultima atualizacao: 30/mai/2026 enquanto a tabela de claims tem entradas de 20/jul (C-108): esta desatualizado em ao menos 51 dias. Quem le so o topo sai com numero errado sobre a propria taxa de retratacao do projeto, que e a metrica de honestidade mais citada nele.

### research/oportunidades/OP-038-t-033-fechada-como-concluida-com-parecer-de-merito-pendente-.md

sha256 (LF) c4a797d94a11920ba8f829a6dc10e95a95e4add974d733b3dc7a6ba93f066f62 · 8841 B · 8 linha(s) com hit · claims: C-014, C-015, C-034

L33 [C-014,C-015] 2. §2, `C-014`: Data = **`13→21/mai`**; `C-015`: **`15→16/mai`** — intervalos. A linha só pôde
L59 [C-014] **Baixo, e é leitura, não experimento.** Conferir três células do `REGISTRY` (`R-13`, `C-014`,
L60 [C-015] `C-015`) e decidir uma pergunta única: *a coluna `Data` registra o fato ou a escrita?* A resposta
L71 [C-014] Ler `obsidian/brain/REGISTRY.md`. **Se `R-13` não trouxer `06/jun (registro 20/jul)` e `C-014`
L133 [C-015] 1. **`C-015` está trocado.** Esta oportunidade cita `C-015` = `15→16/mai` como intervalo. É
L134 [C-034]    `13/mai`, data única. O intervalo é do **`C-034`**. Medido: das 79 linhas de claim, 67 têm
L135 [C-014,C-034]    dia/mês, **2** têm intervalo (`C-014` e `C-034`) e **10** têm só o mês — este último número
L140 [C-014]    dias de `R-13` é **analogia entre tabelas**. Quem prova na tabela certa é `C-014`

### research/oportunidades/OP-042-integracao-da-linhagem-ces-retida-pelo-revisor-integrador-3-.md

sha256 (LF) 57b47a43300049ffc3cfe911a98668de142655b650aaea0622f615653d484a7d · 6075 B · 1 linha(s) com hit · claims: C-019

L110 [C-019] 1. declaração **no meio da linha**, depois de barras: `> **Claim C-019** | Data: 22/mai/2026

### research/oportunidades/OP-045-integracao-da-linhagem-icg-retida-pelo-revisor-integrador-4-.md

sha256 (LF) 9df2613d843b57c6aeac85827670a0c76b05462b16e1ed93992af05544136ef4 · 10162 B · 1 linha(s) com hit · claims: C-019

L167 [C-019] 1. declaração **no meio da linha**, depois de barras: `> **Claim C-019** | Data: 22/mai/2026

### research/oportunidades/OP-049-integracao-da-linhagem-lgb-retida-pelo-revisor-integrador-1-.md

sha256 (LF) 37f6743661c0f508894c2565d0b7bdd9b8b07bae83f6358f8079bca4e951e7cd · 7224 B · 1 linha(s) com hit · claims: C-019

L121 [C-019] 1. declaração **no meio da linha**, depois de barras: `> **Claim C-019** | Data: 22/mai/2026

### research/oportunidades/OP-051-c-073-confirmado-carrega-dois-expoentes-materialmente-distin.md

sha256 (LF) 769772ff3ce3c6f83c5cac2208685e0dc2e6d13cae663b3148629e0da597c85b · 5600 B · 11 linha(s) com hit · claims: C-073, C-108

L14 [C-073] # OP-051 — C-073 confirmado carrega dois expoentes materialmente distintos: REGISTRY diz O(N^-1.5) e a propria P-008 aprovada pelo red team diz O(N^-1.44)
L18 [C-073] `C-073` esta registrado com dois expoentes materialmente distintos para a mesma medicao:
L27 [C-073] `C-073` e um claim **confirmado** (verde), citado como precedente vinculante: foi ele que, no
L33 [C-073] qualquer preprint que cite `C-073` tera de escolher um dos dois sem saber qual e o medido.
L41 [C-073] Baixo. O script esta nomeado no proprio REGISTRY (`25_densidade_nula_3d.py`, 302.621 elementos
L48 [C-073] Reexecutar o ajuste de `25_densidade_nula_3d.py` e obter expoente cujo intervalo cubra **os
L55 [C-073] Buscado em `research/oportunidades/` por `C-073` e por `expoente`: nenhuma ocorrencia.
L56 [C-108] `OP-031` (C-108) e `OP-033` (C-013) sao da mesma familia — numero do REGISTRY que nao bate com
L65 [C-073] `obsidian/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/experiments/25_densidade_nula_3d.py`
L66 [C-073] — o `25_densidade_nula_3d.py` nomeado na célula de Evidência do `REGISTRY` — executado hoje,
L99 [C-073] | `research/evidencias/brain/C-073/evidencia.md` | **corrigido** | dossiê em fase `preparada` que **transcreve** a linha; transcrição acompanha a fonte |

### research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md

sha256 (LF) d5a3ce9048367baa6582c9d360186f8c9e3a0db2df8b743ac7263913c2a000d5 · 4361 B · 7 linha(s) com hit · claims: C-004, C-034, C-046, C-051, C-108

L27 [C-004] cita `C-012` e `R-04` cita `C-004`. Não cita.
L37 [C-004] | `C-004` | `R-04` | sim |
L38 [C-034] | `C-034` | `R-08` | sim |
L39 [C-046] | `C-046` | `R-03` | sim |
L42 [C-051] | `C-051` | `R-07` | não, e **está certo**: `R-07` retrata *"Gaps seguem GUE"* e `C-051` diz *"não-GUE"* — `C-051` é a **prova** da retração, não o retratado |
L46 [C-051] `C-051` como retratado.
L90 [C-108] - `OP-031` trata de `C-108`, e `OP-032` de `R-06`: outras linhas.

### research/oportunidades/OP-057-linha-101-do-registry-cita-como-evidencia-o-achado-que-inval.md

sha256 (LF) 67ca58a40ab4a98bb8f39d5d97b633b6584fb09ce97890f5ecadfd746c519ae0 · 5074 B · 2 linha(s) com hit · claims: C-014, C-073, C-108

L43 [C-014] | *"datada 14/mai contra base de 17/mai"* | **sim** | **caiu** — `OP-038` mostrou que `Data` registra o fato, e `C-014` (`13→21/mai`) prova no lugar |
L106 [C-073,C-108] - `OP-031` trata de `C-108`, `OP-032` de `R-06`, `OP-051` de `C-073`: outras linhas.

### research/oportunidades/OP-068-vocabulario-de-severidade-do-papel-revisor-critico-nao-exist.md

sha256 (LF) beabf1029bc79cf8d667b552ed51009fe24cf414740ad82e8f3f85538ddb0dc1 · 7324 B · 1 linha(s) com hit · claims: C-041

L50 [C-041] `maior` — sete casos (`RC-C-041`, `RC-T-034`, `RC-T-035`, `RC-T-036`, `RC-T-037`, `RC-T-039`,

### research/oportunidades/OP-071-preparar-linhagem-js-carimba-criado-em-com-a-data-da-migraca.md

sha256 (LF) fbbda42bf11338d1017b352549e099c399c118706143dc1e5176de49e9eb1885 · 6679 B · 1 linha(s) com hit · claims: C-072

L33 [C-072] `REGISTRY` dá por respondida em `C-072` (confirmado 26/mai), e o corpo verbatim termina em

### research/oportunidades/OP-073-inventario-de-migracao-cobre-so-md-1137-linhas-zero-nao-md-e.md

sha256 (LF) 2e67ed7c4fd589dc6c5809a2e6f351484d416880bd2663cd0fc3372ec976a9fd · 6200 B · 1 linha(s) com hit · claims: C-041

L111 [C-041] A vizinha mais próxima do lado científico é `OP-008` — *"`C-041` cita script que não alcança a

### research/oportunidades/OP-074-portao-de-precedencia-declara-varredura-de-retractions-negat.md

sha256 (LF) 9a7c807bcdcceea5bc4618cbed29eaa9a1d4ad976d81025cba236e9d1369d0bd · 5217 B · 5 linha(s) com hit · claims: C-003, C-004, C-082, C-091

L32 [C-091] | `multinomial`, `P-007`, `C-091`, `C-092`, `C-093`, `C-094`, `Kummer` | **0** cada |
L33 [C-004] | `C_k` — **nao buscado** | **1** (linha 7: `R-04 ... "C_k = O(k) forte" ... C-004`) |
L37 [C-091] multinomial, P-007, C-091..C-094, Kummer ... zero ocorrencias"*. O simbolo da conclusao ficou
L41 [C-003,C-004] `C-003`/`C-004`/`R-04` e a constante da cadeia CRT da fronteira `F-01`, e o `C_k^(k)` do
L44 [C-082] `M_k`/`C-082` explicitamente, *"para voce nao cruzar"*) e nao o cumpriu na colisao que cai sobre

### research/oportunidades/OP-086-excesso-de-ressonancia-rho-q-d-em-curvas-cm-rho-maior-que-1-.md

sha256 (LF) 2f72fc2077368d2bc9b9e5f6d6ca8931770fa986bc5512c0ff407cb03338a5ef · 3561 B · 1 linha(s) com hit · claims: C-014, C-016, C-106, C-107

L27 [C-014,C-016,C-106,C-107] artefato pronto: motor Schoof/CM validado (claims C-014/C-016/C-106/C-107 confirmados),

### research/oportunidades/OP-088-v-chapeu-k-x-e-o-1-em-x-ou-cresce-como-ln-q-decide-o-que-res.md

sha256 (LF) 72c27e8048d39fdc6c4199335c7d99f93ef0b5be1c9a8a101fa8dffa3b50e83b · 2644 B · 3 linha(s) com hit · claims: C-111

L15 [C-111] # OP-088 — v-chapeu(k,x) e O(1) em x ou cresce como ln q: decide o que resta da CUN e da ponte condicional C-111
L20 [C-111] alguma forma da CUN no intervalo `[q², X₀(k)]` — e, com ela, a ponte condicional `C-111`.
L46 [C-111] Buscado "CUN", "v_Lambda", "CTB", "C-111" na fila e em `research/oportunidades/`: OP-024

### research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md

sha256 (LF) 025fa27b0dc4bda742b3e44ed4b9337fe0b98fb8d2769988218aa701a2b43dc5 · 6990 B · 15 linha(s) com hit · claims: C-076, C-078, C-081

L12 [C-081]   - research/evidencias/brain/C-081/evidencia.md@b16220c985ff
L17 [C-078,C-081] # OP-105 — C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-078 (p<=41); a medicao exata da mesma amostra da 1,5512 e o script citado nao computa a razao
L21 [C-081] `C-081` deve ser retratado: o número que ele registra é a média de **5** primos (`p ≤ 41`)
L27 [C-081] Medido em [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]] — `ω(P_p)`
L33 [C-081] 1. **A evidência não produz o número.** `complexity_analysis.js` usa 8 primos
L37 [C-078,C-081]    `C-078`, cuja evidência é `pattern_search.js` linha 147: `const PRIMES = [13,17,29,37,41]`.
L40 [C-081]    — as duas leituras do 1,17 moram na mesma tabela de 5 primos. `C-081` reescreveu o valor
L62 [C-081] linha de `C-081` sustenta, no §1, o próximo passo *"provar bound formal ω(P_p) = O(log p)"*
L64 [C-076] fronteira exata até onde `C-076` declara verificação contra Bron-Kerbosch: a deriva mora
L71 [C-081] (`research/evidencias/omega-paley-exato.c`). O que resta é rito: parecer de mérito de ator
L79 [C-081] - alguma execução de `complexity_analysis.js` produzir `ω₀/ln p ≈ 1,17` sobre 95 primos —
L87 [C-081] Buscado em `research/` por `C-081`, `1.17`, `1,17`, `ω(P_p)`, `omega.*log p`. Encontrados e
L90 [C-081] - `research/evidencias/brain/C-081/evidencia.md` — dossiê em fase `preparada`, transcreve o
L95 [C-081] - `OP-033`, `OP-034`, `OP-053`, `OP-057` — incoerências do `REGISTRY`, nenhuma sobre `C-081`.
L103 [C-081] reescrever. Feito, e **só isso**: nota `⚠️` na célula de Evidência de `C-081` e no próximo

### research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md

sha256 (LF) 0947af75399e8b18e5a6f91fa31d3490f24fea35700ed613ca956166a42ae29c · 4127 B · 3 linha(s) com hit · claims: C-076, C-081

L8 [C-081] origem: relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto
L30 [C-081] ([[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]):
L50 [C-076] é o que acontece com o `O(p^1,88)` do `C-076` quando a hipótese que ele assume cai: o

### research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md

sha256 (LF) 8e99222ecdec3fb24c5d749d4f9f76dd0dbe3e0ad2563c9d72fb2fbab872e2eb · 7365 B · 1 linha(s) com hit · claims: C-081

L86 [C-081] de artefato externo sobre `c₆`. Relacionadas do mesmo relatório: [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]], [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]].

### research/oportunidades/OP-109-med-c108-troca-a-celula-de-evidencia-de-um-claim-confirmado-.md

sha256 (LF) d429053a605ce3a9aeb24939c216a5a1c7e29c9ebbe699b6478b663b1d529f20 · 7633 B · 20 linha(s) com hit · claims: C-081, C-108

L13 [C-108]   - research/evidencias/externas/MED-C108-razao-ate-1e6.md@354f2cfda811
L18 [C-108]   - research/tarefas/T-043/bundle/arquivos/research/evidencias/externas/MED-C108-razao-ate-1e6.md@354f2cfda811
L22 [C-108] # OP-109 — MED-C108 troca a celula de Evidencia de um claim confirmado com 9 escalas medidas em 794 s, e o programa que as produziu nao esta no repositorio: a verificacao tem de reimplementar o metodo a partir de prosa
L36 [C-108] `research/evidencias/externas/MED-C108-razao-ate-1e6.md` publica 9 escalas de
L38 [C-108] elas o autor trocou a célula de Evidência de `C-108` no `REGISTRY.md` — claim marcado
L45 [C-108] Varredura por `MED-C108` e `razao-ate-1e6` em todo o repositório: **3 arquivos** — o próprio
L53 [C-108] | `MED-C108-razao-ate-1e6.md` | 98 | **0** |
L54 [C-081] | `MED-C081-omega-exato-ate-1493.md` | 199 | **0** |
L59 [C-081] **E o campo que poderia ancorar uma regra não alcança o caso.** `MED-C081` declara
L60 [C-108] `tipo_enunciado: medicao` e `modo_sustentacao: evidencia_computacional`; `MED-C108` **não
L69 [C-108] do repositório, por isso reproduzido aqui na íntegra)"*. `MED-C108` estende exatamente essa
L72 [C-108] **O que se perde ao não fazer.** `T-043` existe para verificar `MED-C108`, e a própria
L85 [C-108] 1. **pontual:** anexar a `MED-C108` o programa que gerou as 9 escalas, como apêndice verbatim
L90 [C-108]    que é onde `MED-C108` já passou quatro vezes por outros campos obrigatórios (entradas 2, 3
L100 [C-108] produzida por computação** — critério de corpo, e não de campo, porque `MED-C108` não declara
L102 [C-108] arquivo executável existente no repositório. **Se só `MED-C108` faltar**, o caso é ocorrência
L106 [C-108] Falha também se o programa de `MED-C108` for encontrado em algum lugar do repositório que a
L107 [C-108] varredura por `MED-C108` e `razao-ate-1e6` não alcançou: nesse caso o que falta é o ponteiro,
L112 [C-108] Buscado em `research/oportunidades/*.md` por `programa`, `reprodu`, `script`, `MED-C108` e
L119 [C-108]   qualquer uma das três não faz aparecer o programa de `MED-C108`;

### research/oportunidades/OP-113-fonte-legada-viva-muda-entre-plan-e-build-e-derruba-a-montag.md

sha256 (LF) f388a413ceb0e9aefae7892bea4f0505ef2805ad79f377eabeba5aaac39f8f67 · 9120 B · 1 linha(s) com hit · claims: C-081

L42 [C-081] linha de **`C-081`** — objeto sem nenhuma relacao com `R-06`, que e o alvo de `T-044`. **Uma

### research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md

sha256 (LF) 0062522624d637ed0b17506c34bb63cd66911750590e71bedcf4bbb3de72fe67 · 6560 B · 3 linha(s) com hit · claims: C-081, C-091

L53 [C-091] como candidato natural à próxima Proposta, a ser promovido de 🟡 para R3 junto com `C-091`.
L69 [C-081]   mesma virada que `OP-106` aplicou em `C-081`; (b) decidir o **destino da Rota 22** — é
L104 [C-081] registrado que não regenera / enunciado falso por citação) em `C-081`, outra fronteira e outro

### research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md

sha256 (LF) 906f4474def7c58a69136d453fb70539289acc1459751b025891dbf7eea31f6c · 5858 B · 5 linha(s) com hit · claims: C-081, C-109

L8 [C-081] origem: secao 3 do relatorio externo Discovery Harness 2026-08-15/16 trazido pelo dono; assinatura confirmada em C-081 (OP-105/106) e C-093 (OP-119)
L35 [C-081] - `C-081` registrava *"≈1,17 … consistente com ω = O(log p)"*. Nenhum passo do projeto
L37 [C-081]   era **falso por citação** (Graham–Ringrose). `OP-105`/`OP-106`, `MED-C081-omega-exato-ate-1493`.
L76 [C-081]    consumidor nomeado além de `C-081` e `C-093` — dois casos não sustentam prática nova, e a
L78 [C-109] 2. a regra, aplicada retroativamente a um claim **sadio** conhecido (ex.: `C-109`, teorema

### research/oportunidades/OP-123-o-confronto-medido-em-t-042-vive-so-dentro-da-pasta-da-taref.md

sha256 (LF) 90d880761add0a827ffc6d93b25ea12ffe6fd575ce031d21afcdf13b0e892a1c · 2916 B · 3 linha(s) com hit · claims: C-109

L21 [C-109] `OP-024` pediu "anotar o `fronteira3` apontando `C-109`". Nenhum papel do fluxo pode escrever em `obsidian/`, e a secao 3 das instrucoes de T-042 ja converteu o pedido em "entra como documento em `research/` que aponta para la". O `resultado.md` de T-042 e esse documento, mas mora em `research/tarefas/T-042/outbox/` — o registro de **uma execucao**, nao um ponto de consulta.
L33 [C-109] Se ja existir em `research/` um documento fora de `research/tarefas/*/outbox/` que registre o confronto entre as linhas 104-107 do `fronteira3_limite_crt.md` e o Corolario 2 de `C-109`, entao o ponto de consulta existe, e o registro fica como leitura errada de quem abriu esta oportunidade.
L37 [C-109] Rodado `grep -ril` sobre `research/oportunidades/` para `fronteira3` e `C-109`: retorna `OP-022`, `OP-024` e `OP-088`. `OP-024` e a **origem** de T-042 e pede a anotacao em `obsidian/` — que e exatamente o que nenhum papel pode fazer, e o motivo desta oportunidade existir; nao e duplicata, e o residuo nao cumprivel dela. `OP-022` e `OP-088` tratam de outros objetos. Nenhuma duplicata encontrada.

### research/oportunidades/OP-124-a-secao-6-do-instrucoes-md-de-t-042-atribuiu-a-obj-6-um-stat.md

sha256 (LF) be75c04dd32587789974be9088e6c92b6c83f56b1276cb114dcee520636451cf · 4014 B · 1 linha(s) com hit · claims: C-109

L27 [C-109] Medido na secao 5.2 do `research/tarefas/T-042/outbox/resultado.md`. A conclusao operacional do portao — "esta tarefa nao e descoberta, e confronto documental" — **permanece de pe**, porque `F-04` e justamente a fronteira que `C-109` fechou; o defeito e de atribuicao, nao de veredito, e por isso o custo e baixo. O ganho concreto: o arquivo medido chama a si mesmo `fronteira3`, vive sob `obj_6_riemann_hypothesis/`, e `OP-024` fala em `F-03` — tres nomes que o bundle nao reconcilia. Um portao de precedencia que erra de quem e o `Status` pode, num caso menos benigno, liberar como "ja resolvido" tema que esta aberto. O que se perde ao nao fazer: a proxima montagem herda a mesma leitura sem que nada a contradiga.

### research/oportunidades/OP-126-as-duas-celulas-de-e-x-de-med-c108-x-20000-e-x-100000-estao-.md

sha256 (LF) ca9b2657305ca9329a7f245d8bc5f4b365896530323b5c38cec8121dccfa6a53 · 3314 B · 9 linha(s) com hit · claims: C-108

L12 [C-108]   - research/tarefas/T-043/bundle/arquivos/research/evidencias/externas/MED-C108-razao-ate-1e6.md@354f2cfda811
L16 [C-108] # OP-126 — as duas celulas de E(X) de MED-C108 (X=20000 e X=100000) estao no corte errado, e o defeito e do programa, nao da transcricao
L20 [C-108] `MED-C108-razao-ate-1e6.md` publica `E(20000) = 2201.3` e `E(100000) = 9584.3`, que sao os
L36 [C-108] `MED-C108`. Logo os numeros foram **produzidos**, e o defeito e do programa.
L41 [C-108] **Nao afeta conclusao alguma** de `MED-C108`: `1.0818` em `10^6`, o pico em `5*10^4` e a
L48 [C-108] aparecer — `OP-109` registra que o programa de `MED-C108` nao esta no repositorio, e sem ele
L53 [C-108] Ler o programa de `MED-C108` e medir onde cada checkpoint intermediario e lido. Se o
L60 [C-108] Buscado `OP-109` (ausencia do programa de `MED-C108`) e `OP-031` (constancia da razao).
L66 [C-108] **Recusada pelo planejador em 2026-08-31.** A própria oportunidade admite que o custo é alto enquanto o programa gerador de MED-C108 não aparecer, e que ela depende de OP-109 (ausência do gerador) para fechar — o menor conserto não é executável agora, fica bloqueado numa dependência não resolvida.

### research/oportunidades/OP-127-a-celula-de-c-108-no-registry-cita-um-arquivo-de-4-escalas-p.md

sha256 (LF) 9b5c62e0b5c3db1e517a7a5e8d53b027a368313848952adb01c85ddc9b46dfc5 · 3778 B · 14 linha(s) com hit · claims: C-081, C-108

L12 [C-081]   - research/evidencias/externas/MED-C081-omega-exato-ate-1493.md@d180c4cf9838
L13 [C-108]   - research/evidencias/externas/MED-C108-razao-ate-1e6.md@354f2cfda811
L14 [C-108]   - research/tarefas/T-043/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md@62a1e2b20345
L18 [C-108] # OP-127 — a celula de C-108 no REGISTRY cita um arquivo de 4 escalas para uma medicao de 9 escalas que ele nao contem
L23 [C-108] `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` e em seguida reporta `9 escalas
L31 [C-108] `20000`. A fonte real e `research/evidencias/externas/MED-C108-razao-ate-1e6.md`, cujas
L32 [C-108] strings `MED-C108` e `razao-ate-1e6` ocorrem **0** vezes nos 31.434 bytes do `REGISTRY`.
L34 [C-081] A convencao existe e foi aplicada ao documento-irmao: `MED-C081` e citado com caminho
L35 [C-081] completo (`research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`) **2** vezes,
L36 [C-081,C-108] linhas 30 e 130. A forma usada para `C-081` nao foi usada para `C-108`.
L55 [C-108] Buscado na fila por `REGISTRY`, `C-108` e `citacao`. `OP-031` trata da **constancia da
L72 [C-108] trocar a citação da linha 110 de `verify_r09_wall_resultado.md` (4 escalas, 0/8 números
L73 [C-108] batem) para `research/evidencias/externas/MED-C108-razao-ate-1e6.md` (9 escalas, onde os 8
L74 [C-081] números realmente aparecem), no mesmo formato de caminho completo já usado para `MED-C081`.

### research/oportunidades/OP-128-os-4-valores-legados-de-e-x-de-verify-r09-wall-resultado-nao.md

sha256 (LF) e80a5c1ae0f4d489552892620c57b0b4b748e111836f96749ffb891d3f4cef76 · 2677 B · 6 linha(s) com hit · claims: C-108

L13 [C-108]   - research/tarefas/T-043/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md@62a1e2b20345
L21 [C-108] `verify_r09_wall_resultado.md:21` atribui a tabela de `E(X) = soma a_p^2/p` ao script
L31 [C-108] Os 4 valores (`285.3`, `639.7`, `1184.9`, `2201.3`) que `MED-C108` toma como **base de
L36 [C-108] Esta lacuna e **distinta de `OP-109`**, que e sobre o programa de `MED-C108`: aqui e o lado
L47 [C-108] `verify_r09_wall_resultado.md`. Se ele existir e calcular `soma a_p^2/p`, esta oportunidade
L53 [C-108] Buscado `OP-109` (programa de `MED-C108` ausente) e `OP-126` (celulas no corte errado).

### research/oportunidades/OP-129-a-celula-de-c-108-credita-ao-shuffle-secao-27-uma-confirmaca.md

sha256 (LF) 786923c90a4dcf373be5d6dc94dd694f1617a20ce102fd7042325e5e08e572c9 · 2495 B · 2 linha(s) com hit · claims: C-108

L14 [C-108] # OP-129 — a celula de C-108 credita ao shuffle secao 27 uma confirmacao de invariancia que o shuffle nao produz
L44 [C-108] Buscado por `shuffle`, `§27` e `C-108` na fila. `OP-127` trata de **onde a celula aponta**;

### research/oportunidades/OP-130-t-043-auto-declarou-r2-por-falta-de-terceiro-arbitro-e-rc-t-.md

sha256 (LF) b85af411eb85db99a7cc69de48c1a5bccdda221c2c32a4e5d0125ca9d074202a · 3629 B · 2 linha(s) com hit · claims: C-108

L41 [C-108] de `T-043` mede que o `confirmado_no_escopo` e o `R1` de `MED-C108` foram gravados por
L63 [C-108] de rigor). `OP-109` trata da **ausencia do programa de `MED-C108`** e nao toca em graduacao. Nao

### research/oportunidades/OP-136-a-retratacao-de-c-013-e-afirmada-em-4-lugares-e-registrada-e.md

sha256 (LF) 7313866c11a597d0a9d8dcb8c9220d8e4abc60ffd291e55bab8a080a5b6841e5 · 6695 B · 2 linha(s) com hit · claims: C-004, C-010, C-019, C-034, C-046

L38 [C-010,C-019] | `obsidian/brain/REGISTRY.md` | 21 | `- **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), …` | nao |
L46 [C-004,C-034,C-046] sem a marca `~~…~~ ❌ R-NN` que a convencao aplica em `C-004`, `C-034`, `C-046` e, desde

### research/oportunidades/OP-137-as-duas-copias-do-ledger-de-retratacoes-divergem-em-texto-em.md

sha256 (LF) 69e09d3b151d21e60c8d90bc192e125e49769bc5b64548d093b4bbf13bf2a52a · 6943 B · 1 linha(s) com hit · claims: C-032

L49 [C-032] | **so formatacao** (2) | `R-01`, `R-08` | `R-08`: `dispersao_v2.cpp` sem crase × com crase; `R-01`: campo de evidencia ausente × `—` |

### research/oportunidades/OP-138-propor-js-le-campo-de-proposta-com-regex-de-uma-linha-e-trun.md

sha256 (LF) 385fa9856d83705fa9148b262e0af977bdaa2620254ddcd04718965352ab7394 · 7357 B · 1 linha(s) com hit · claims: C-108

L38 [C-108] | `objetivo` | *"…o expoente `θ` medido converge a `0.894` **e sobrevive ao diagnostico de variancia trivial `O(X/ln X)` de `C-108`, ou o valor e artefato do detrend?**"* | corta em *"converge a `0.894`"* — **a alternativa some, e a frase termina sem a pergunta** |

### research/oportunidades/OP-145-rota-22-secao-4-declara-validacao-computacional-para-1-5-cit.md

sha256 (LF) 19f2bf8f2d63ccfddca1bb5382b8e5793255a46a59e78dac0604f02542a90ab9 · 4016 B · 1 linha(s) com hit · claims: C-041

L40 [C-041] Busquei na fila (306 arquivos) por `18_kummer_central`, `validacao` + `script` e `script` + `contradiz`. Alcanca `OP-008` (*"C-041 cita script que nao alcanca a escala que o claim afirma"*, estado `aberta`) — **mesma familia, objeto diferente**: la o script existe e nao chega a escala; aqui o script chega e implementa o modelo oposto. **Nao e duplicata.** Origem: proposta 3 de `research/tarefas/T-054/outbox/propostas.md`, aceita por `agente-3`.

### research/oportunidades/OP-156-o-objetivo-de-t-058-e-o-enunciado-verbatim-de-c-013-claim-re.md

sha256 (LF) 5e15d2ae018f60bdc9fade603e514ab3703ae4c446bfa2387de1757561887778 · 7119 B · 3 linha(s) com hit · claims: C-010, C-019, C-108

L37 [C-010,C-019] | `obsidian/brain/REGISTRY.md` | 21 | "Claims confirmados: C-010–C-019 (**exceto C-012, C-013 retratados**)" |
L50 [C-108] E o mecanismo já foi medido e **confirmado** contra a linha: `C-108` (`REGISTRY.md:110`)
L74 [C-108] `C-108` indica, ou cancelar por já respondida).

### research/oportunidades/OP-177-c-043-registra-assinatura-gue-confirmada-enquanto-c-051-e-r-.md

sha256 (LF) c7169b2c2104e892ca56ff24e16fe6739dd23af5186ee8c41f8048a09370f28c · 3484 B · 8 linha(s) com hit · claims: C-033, C-051

L15 [C-051] # OP-177 — C-043 registra assinatura GUE confirmada enquanto C-051 e R-07 registram nao-GUE, e as duas linhas seguem ativas sem qualificar o objeto medido
L19 [C-051] No `REGISTRY` congelado em `T-055` (sha256 `6b62cde3…`), `C-043` e `C-051` afirmam coisas
L30 [C-051] grep -E '^\| *`?C-051' REGISTRY.md
L31 [C-051] | C-051 | Σ²(L) linear (não log) → não-GUE | ✅ | Refuta GUE para gaps | mai |
L33 [C-051] | R-07 | "Gaps seguem GUE" | mai | Σ²(L) linear, não log → Poisson × S₂ | C-051 |
L45 [C-033] `auditoria_r_crivo.cpp` e `conexao_teorica.cpp`. Nenhum dos dois entrou no bundle de
L56 [C-051] Buscado `GUE`, `C-043`, `C-051`, `R-07` na fila de oportunidades. `OP-121` trata de rótulo
L63 [C-033,C-051] **Encerrada em 2026-08-31.** Investigado, nao consertado -- registrando honestamente por que. Confirmado hoje: auditoria_r_crivo.cpp e conexao_teorica.cpp continuam AUSENTES do repositorio inteiro (nem sequer entraram no bundle de T-008, a unica tarefa que ja tocou C-043 de perto) -- o criterio de morte da propria OP exige compila-los e roda-los, e isso segue estruturalmente impossivel, mesma classe de achado que OP-088. C-043 ja recebeu correcao formal via RC-C-043 (resolvida, 21/ago) que mudou o valor numerico, mas RC-C-043 nao tocou a questao GUE/C-051 que esta OP levanta -- a contradicao aparente entre C-043 e C-051/R-07 continua no REGISTRY vivo (fontes-legadas/brain/REGISTRY.md). O conserto minimo (nota de distincao de objeto medido nas linhas de C-043/C-051) seria uma ADICAO a superficie canonica de claims (AGENTS.md 2.5), que exige parecer de merito do revisor-critico e conformidade do revisor-integrador -- dois atores distintos de mim que nao existem nesta rodada. Nao editei REGISTRY.md. Fica pendente de revisao formal.

### research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md

sha256 (LF) 43223225399b14c3b0752b604a2580c0fb0e3fc46ac11086d6e7b656fafc2099 · 3517 B · 10 linha(s) com hit · claims: C-076

L15 [C-076] # OP-178 — C-076 registra algoritmo O(p^1.88) marcado condicional sem nomear a condicao, e a condicao natural (omega = O(log p)) foi medida falsa por citacao em OP-106
L19 [C-076] `C-076` marca o resultado como *(condicional)* e não nomeia de que depende; se a condição
L27 [C-076] grep -E '^\| *`?C-076' REGISTRY.md
L28 [C-076] | C-076 | Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉ | ✅ | 95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569) | 24/mai |
L33 [C-076] para infinitos `p`, logo `ω/log p` ilimitado. **Não verificado:** o artefato de `C-076` não
L43 [C-076] Baixo se a condição estiver escrita no artefato de `C-076` e bastar transcrevê-la para a
L48 [C-076] A tarefa derivada falha se o artefato de `C-076` nomear explicitamente uma condição que
L54 [C-076] Buscado `C-076`, `1.88`, `BacktrackGreedy`, `condicional` na fila. `OP-106` mede a falsidade
L55 [C-076] de `ω = O(log p)` mas não alcança `C-076`; `OP-121` trata de consumidor ausente, não de
L62 [C-076] **Encerrada em 2026-08-31.** Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md.

### research/oportunidades/OP-197-rx-research-meta-consome-todo-comentario-ate-a-primeira-linh.md

sha256 (LF) 190c819c6157ebc8c0de6a1f595a4adc04b6a5d73cce745888bec192e48ba0ba · 6632 B · 5 linha(s) com hit · claims: C-081

L36 [C-081]    `research/evidencias/omega-paley-exato.c` e `research/evidencias/omega-central-binomial.c`
L38 [C-081]    medicoes exatas que as retratacoes citam (`MED-C081-omega-exato-ate-1493.md` /
L45 [C-081]    saida unica `[ERROR] ...omega-paley-exato.c:8: linha YAML nao suportada`. Nenhum bundle foi
L73 [C-081]   **pior**: muda o `sha256` de dois artefatos `evidencia.codigo` que `MED-C081` e `MED-C093`
L84 [C-081] - `node -e "require('./research/ferramentas/metadata.js').parseMarkdownFile('research/evidencias/omega-paley-exato.c').metadata.id"`

### research/oportunidades/OP-201-criterio-de-morte-de-t-049-preve-so-claim-vivo-substitui-ou-.md

sha256 (LF) 94d8152d7a373b3b9e3d7747ff122fcd74d2880d959d7690b25f059a6ed7c3af · 3101 B · 1 linha(s) com hit · claims: C-004, C-034, C-046

L25 [C-004,C-034,C-046] Medido contra as fontes congeladas do bundle de T-049 e reconferido pelo revisor: `REGISTRY.md:21`, `REGISTRY.md:22`, `F-02_curvas_elipticas.md:7` e `F-02_curvas_elipticas.md:30` afirmam a retratacao de `C-013`, enquanto `RETRACTIONS.md` nao a registra — `grep -F "C-013"` e `grep -F "0.894"` dao **0** nas **13** entradas (`R-09` retrata o enunciado de `C-012`; `R-10` retrata `theta_S1=0.363`, numero e estimador diferentes). A linha 101 do mesmo REGISTRY ainda carrega o warning e nao a marca de retratacao aplicada a `C-012`, `C-004`, `C-034` e `C-046`. O que se perde ao nao fazer: o defeito de desenho fica no criterio e nao no registro, e quem escrever o proximo criterio de morte sobre a linha 101 repete a omissao. O ganho: a proxima tarefa sobre a linha 101 nasce com a saida "claim retratado" prevista.

### research/oportunidades/OP-202-a-convencao-da-coluna-evidencia-do-registry-nunca-foi-escrit.md

sha256 (LF) 7412434f2165822f11fdaa0e8938379559da7a31992ba2b1914284c318337eb3 · 3958 B · 6 linha(s) com hit · claims: C-004, C-010, C-011, C-015, C-016, C-017, C-018, C-034, C-046

L16 [C-004,C-034,C-046] # OP-202 — a convencao da coluna Evidencia do REGISTRY nunca foi escrita: nas quatro linhas nao-aprovadas (C-004, C-012, C-034, C-046) ela carrega a evidencia do status e nao suporte ao claim, e nas aprovadas carrega suporte
L28 [C-004] | 92 | `C-004` | `❌ R-04` | `Red team: β=1.38, depois k log k` |
L30 [C-034] | 153 | `C-034` | `❌ R-08` | `Drift ln(x) + confirmation bias` |
L31 [C-046] | 168 | `C-046` | `❌ R-03` | `π-li dominado por zeros` |
L33 [C-010,C-011,C-015,C-016,C-017,C-018] Nas quatro, a célula é a razão da retratação, não suporte ao claim. Nas linhas `✅` do mesmo bloco (`C-010`, `C-011`, `C-015`, `C-016`, `C-017`, `C-018`) ela é suporte: contagens, nomes de programa, número de testes.
L51 [C-004,C-034,C-046] **Encerrada em 2026-08-31.** Consertado: adicionada secao 7 a research/migracao/MAPEAMENTO-LEGADO.md documentando a convencao (nunca escrita antes) da coluna Evidencia do REGISTRY.md legado -- suporte ao claim nas linhas aprovadas, razao do status nas linhas nao-aprovadas -- com os quatro verbatim das linhas C-004/C-012/C-034/C-046 e o alerta sobre a leitura invertida ja ocorrida na linha C-013. Historico registrado.

### research/oportunidades/OP-203-o-id-r-14-tem-tres-reivindicantes-distintos-e-nenhum-enactad.md

sha256 (LF) 408e007d7acdc22808363f8a20925527ee26efa0c7dee96c2eb6efb28fcfde93 · 6828 B · 5 linha(s) com hit · claims: C-081

L14 [C-081]   - research/evidencias/externas/MED-C081-omega-exato-ate-1493.md@d180c4cf9838
L21 [C-081] # OP-203 — o ID R-14 tem tres reivindicantes distintos e nenhum enactado: P-017 (preprint coordenadas primoriais, 02/ago, aguardando o dono), OP-053 (retratacao propria de C-013) e OP-105/T-052 (C-081); RETRACTIONS.md termina em R-13 e o proximo que escrever ganha o ID por corrida
L51 [C-081] | `OP-105` / `T-052` | `C-081` (o 1,17 que nao regenera) | `research/oportunidades/OP-105-...md` e o escopo de `T-052` | `OP-105` aceita; `T-052` viva, em montagem |
L82 [C-081]   primoriais, `C-013` e `C-081`);
L98 [C-081] `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`,

### research/oportunidades/OP-204-med-c081-secao-2-declara-26-26-primos-identicos-no-cross-che.md

sha256 (LF) 0eecf2d2674d245f0fbb708d9c85c28b1cb792aa1cd33714a28d0cd3eaae4201 · 3160 B · 6 linha(s) com hit · claims: C-081

L15 [C-081] # OP-204 — MED-C081 secao 2 declara 26/26 primos identicos no cross-check e o comando do proprio documento produz 21 linhas de dado; a verificacao confirma, o denominador nao regenera
L19 [C-081] `MED-C081` secao 2 registra *"B&B com a reducao x B&B no grafo inteiro, `p <= 200`: **26/26 primos identicos**"*. O comando que o proprio documento oferece (`./omega_paley 200 b`) produz **21** linhas de dado, e ha exatamente **21** primos `p = 1 mod 4` com `p <= 200`. O numero `26` nao e o tamanho daquela faixa por nenhum criterio rodavel.
L27 [C-081] A **verificacao esta confirmada** — a reducao arco-transitiva de fato nao muda `omega` — e isso importa dizer primeiro, porque o achado nao derruba nenhuma conclusao de `MED-C081`. O que nao regenera e o **denominador**. O que se perde ao nao fazer: `MED-C081` e o portador autoritativo da medicao que retrata `C-081`, e o defeito que `C-081` comete e exatamente publicar um numero cuja amostra declarada nao regenera. Um numero de amostra errado dentro do documento que retrata um numero de amostra errado e passivo direto sobre a credibilidade da retratacao.
L31 [C-081] Muito baixo. Uma correcao de `26` para `21` na secao 2 de `MED-C081`, com nota de historico. Nao envolve recomputar nada: a comparacao ja foi feita e confirma.
L39 [C-081] Rodado `grep -rl "MED-C081" research/oportunidades/*.md`. Retorna `OP-105` e `OP-106`, que medem o conteudo de `C-081` e a cota, nao a aritmetica interna de `MED-C081`. Nenhuma mede o denominador do cross-check. Nenhuma duplicata.
L43 [C-081] **Encerrada em 2026-08-31.** Consertado: secao 2 de MED-C081-omega-exato-ate-1493.md corrigida de '26/26 primos identicos' para '21/21 primos identicos' -- ha exatamente 21 primos p=1 mod 4 com p<=200 (5,13,...,197), reconferido contra a tabela da secao 9. Nota inline aponta OP-204. Historico registrado.

### research/oportunidades/OP-205-med-c081-escreve-1-9380-para-p-1373-na-secao-5-e-1-9378-na-s.md

sha256 (LF) 5291b3571a3e783227d4a9b01586fdfb07193c8420d4e89cb139c1a51ea8aaea · 2499 B · 4 linha(s) com hit · claims: C-081

L15 [C-081] # OP-205 — MED-C081 escreve 1,9380 para p=1373 na secao 5 e 1,9378 na secao 9 do mesmo documento; o valor exato e 1,937782 e a secao 5 esta errada na quarta casa
L19 [C-081] `MED-C081` escreve a razao `omega/ln p` de `p=1373` como **`1,9380`** na secao 5 e como **`1,9378`** na secao 9 do mesmo documento. O valor exato e `1,937782`, logo a secao 9 esta certa e a secao 5 esta errada na quarta casa.
L27 [C-081] **Sem efeito em nenhuma conclusao** — a afirmacao da secao 5 e *"a razao passa de 2 duas vezes"*, e nem `1,9378` nem `1,9380` passam de 2. Registro assim mesmo porque `MED-C081` e citada como **fonte de tabela**: duas grafias do mesmo numero no mesmo arquivo produzem dois valores diferentes conforme a secao que o proximo leitor copiar — e o texto de retratacao proposto em `RES-T-052` ja precisou incluir uma *"nota para quem enactar"* dizendo qual das duas usar. Uma nota de desambiguacao dentro de uma retratacao e o sintoma.
L43 [C-081] **Encerrada em 2026-08-31.** Consertado: secao 5 de MED-C081-omega-exato-ate-1493.md corrigida de 1,9380 para 1,9378 na linha p=1373, batendo com a secao 9 e com o valor exato 14/ln(1373)=1,937782 (reconferido em node -e). Nota inline aponta OP-205. Historico registrado.

### research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md

sha256 (LF) 55740f2bfa2b661d9027d59d5175315dcb114a425b4b409a57d8465279b74ae1 · 3510 B · 6 linha(s) com hit · claims: C-081

L15 [C-081] # OP-206 — a secao 8 de MED-C081 nao regenera a coluna n(p) nem a checagem da cota omega maior ou igual a n(p), que e o passo 1 do argumento que torna O(log p) falso: o .c imprime so p,omega,ratio
L19 [C-081] `omega-paley-exato.c` imprime exatamente tres colunas (`p,omega,ratio`, `printf` da linha 84) e nao ha mencao a residuo, nao-residuo ou `n(p)` no fonte inteiro. Mas `MED-C081` secao 9 publica uma coluna `n(p)` para 116 primos e a secao 2 publica *"0 violacoes em 116 primos"* para a cota `omega(P_p) >= n(p)` — e a secao 8, *"Reproducao"*, oferece so os dois comandos do `.c`. **O produtor da coluna `n(p)` nao esta nomeado em lugar nenhum.**
L25 [C-081] Importa porque a cota `omega >= n(p)` e o **passo 1 da secao 6**, o argumento que torna `omega = O(log p)` falso — ou seja, e uma das duas pernas da retratacao de `C-081`.
L33 [C-081] Baixo. Ou o `.c` ganha a coluna `n(p)` (poucas linhas: peneira de quadrados mod `p`), ou a secao 8 de `MED-C081` nomeia o script separado que a produziu e o congela junto. A segunda saida e mais barata e nao move o `sha256` de um artefato que `MED-C081` e `MED-C093` citam como produtor.
L37 [C-081] Rodar `grep -i "residuo\|residue\|n(p)\|nqr" research/evidencias/omega-paley-exato.c`. Se devolver algo, o produtor computa a coluna e o achado e leitura errada. Igualmente morre se existir no repositorio outro artefato declarado como produtor de `n(p)` que a secao 8 so deixou de citar.
L45 [C-081] **Encerrada em 2026-08-31.** Consertado: criado e congelado research/evidencias/n-menor-nao-residuo.js, produtor nomeado da coluna n(p) que faltava -- computa menor nao-residuo quadratico mod p por peneira, reproduz as 116 linhas da secao 9 de MED-C081 sem divergencia (0 mismatches conferidos programaticamente). Secao 8 (Reproducao) agora cita o script e explica por que omega-paley-exato.c nao o cobre. Historico registrado.

### research/oportunidades/OP-208-a-escala-de-rigor-r0-r4-nao-tem-definicao-alcancavel-pelo-bu.md

sha256 (LF) ccf57298838fdb64ec64e4e38b6fd4b58b009db9be276071f9c5940dd23dc605 · 3523 B · 1 linha(s) com hit · claims: C-081

L24 [C-081] Medido em ato: o executor de `T-052` declarou `R1` e escreveu por que — *"por igualdade com a fonte que reproduzi (`MED-C081`), nao por criterio"*. Ou seja, o campo foi preenchido por **imitacao**, e o executor teve a disciplina de dizer isso; o proximo pode nao ter.

### research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md

sha256 (LF) 06c7e2a15fc5d1c7cc6613727eb5754d04a98bc125d7e0ee2d2a12d9cdf4b013 · 4541 B · 6 linha(s) com hit · claims: C-081

L17 [C-081] # OP-209 — MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber
L21 [C-081] `MED-C081` secao 6 apoia o passo 2 da cadeia que torna `omega = O(log p)` falso — Graham-Ringrose (1990), `n(p) = Omega(log p . log log log p)` para infinitos `p` — numa unica frase, *"Citacao conferida contra a literatura em 2026-08-16"*, sem marcador de profundidade, sem teorema, sem pagina e sem artefato. A forma que `revisor-critico.md` secao 2 define (`[LIDO - abstract]`, `[LIDO - secao 3, Teorema 4.1]`, `[LIDO - texto completo]`) nao aparece.
L25 [C-081] Medido em ato: `RES-T-052` secao 10 declara, honestamente, *"Nao verifiquei a citacao a Graham-Ringrose contra o artigo original (...) Reporto essa cadeia como leitura de MED-C081 secao 6"*. Ou seja, a jusante o executor recusou-se a herdar a verificacao, e a montante ela nunca foi registrada com profundidade. O resultado e que **o unico passo que torna `O(log p)` falso nao tem produtor nomeado em lugar nenhum da cadeia** — e e sobre ele que a retratacao de `C-081` repousa (`RC-T-052`, achado 1, bloqueante).
L27 [C-081] O ganho concreto e barato e permanente: uma linha com o marcador de profundidade fecha a cadeia inteira e destrava a perna `O(log p)` da retratacao. O que se perde ao nao fazer: `MED-C081` e citada como fonte autoritativa por `C-081`, por `T-052` e por qualquer tarefa futura do lab Paley; cada uma herda uma fonte nao lida **sem sinal de que a esta herdando**, porque a frase afirma que a conferencia aconteceu. E o agravante especifico deste caso: o defeito que `C-081` esta sendo retratado por cometer chama-se, na propria linha de retratacao proposta, *"falso por citacao"*.
L35 [C-081] Abrir `MED-C081` secao 6 e procurar marcador de profundidade no passo 2. Se existir ali (ou em documento que ela cite) uma referencia com teorema/secao ao enunciado `n(p) = Omega(log p . log log log p)` para infinitos `p`, entao a cadeia ja tem produtor nomeado e este registro e leitura errada de quem o abriu. Igualmente morre se a cota for estabelecida por qualquer outra fonte publicada ja lida no projeto.
L43 [C-081] Conferido em 2026-08-31: o defeito ainda existe. `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`

### research/oportunidades/OP-210-o-repositorio-nao-guarda-o-estado-de-24-mai-dos-js-legados-d.md

sha256 (LF) 35e9c1a0aacb51a6d0dff1f616922c378ea0a3721f8f199e263e88b1311d9146 · 4316 B · 4 linha(s) com hit · claims: C-076, C-078, C-081

L22 [C-076,C-078,C-081] Os dois `.js` de `legacy/labs_archive/ramsey_paley_clique/src/` (`complexity_analysis.js`, `pattern_search.js`) entraram no controle de versao em `425706c` (*autocommit: 2026-08-18*) **como insercao pura** — `276 +` e `273 +`, zero linhas removidas — e o commit inicial do repositorio e `9110195`, de **14/jul/2026**. Logo nao existe no repositorio nenhuma versao desses scripts tal como estavam em **24/mai/2026**, a data das celulas `C-076`, `C-078` e `C-081` que os citam como evidencia.
L26 [C-078,C-081] Medido em ato em `RC-T-052` (achado 2, `maior`). A retratacao de `C-081` afirma provenance como fato — *"o 1,17 e da tabela P7 de pattern_search.js"* — e sustenta o outro lado do argumento numa execucao de `complexity_analysis.js` **como ele esta hoje**. A explicacao rival barata (*uma versao anterior imprimia a razao sobre uma amostra maior e foi editada depois*) nao e excluivel por nenhum artefato deste repositorio.
L40 [C-076] Rodado `grep -ril "legacy" research/oportunidades/*.md | xargs grep -lic "historico\|versao"`. A mais proxima e `OP-197` (o `.c` de `research/evidencias/` nao podia ser congelado por falha de parse), que mede **acesso a artefato legado pelo montador**, nao datacao dele. `OP-178` toca `C-076` mas mede o rotulo condicional do `O(p^1,88)`, nao a proveniencia do script. Nenhuma mede a ausencia de historico anterior ao baseline. Nenhuma duplicata encontrada.
L44 [C-076,C-078,C-081] **Encerrada em 2026-08-31.** Consertado (opcao barata do custo estimado): adicionada secao 'O limite do baseline' em research/migracao/propriedade.md declarando que nada anterior a 14/jul/2026 (commit 91101954) e recuperavel do git, com o caso concreto dos dois .js de ramsey_paley_clique (citados por C-076/C-078/C-081, datados 24/mai) confirmado por git log --follow parando no baseline. Nao restaura o estado de 24/mai (impossivel, conforme a propria oportunidade preve) -- declara o limite para quem for datar artefato legado no futuro. Historico registrado.

### research/oportunidades/OP-238-a-particao-6-2-5-da-secao-3-de-t-045-nao-e-recomputavel-da-p.md

sha256 (LF) 2194d53bb15a924258c848efe71ef715e8a649aee367c7cc7723dec0e563c70a · 8241 B · 1 linha(s) com hit · claims: C-051

L58 [C-051] duas copias** (`C-051`; `C-012, m2_generic_run.cpp`; `m2_generic_run.cpp`), e por isso eles sao

### research/oportunidades/OP-240-duas-fontes-legadas-enunciam-c4-p-p-e-discordam-a-do-preprin.md

sha256 (LF) 992b018cf35b9e35b611dac29e27697aa4864e039ae6e7ea117031c80ecf2cda · 5733 B · 2 linha(s) com hit · claims: C-074

L19 [C-074] `C-074` esta registrado como CONFIRMADO em `legacy/brain/REGISTRY.md:123` — *"Formula
L57 [C-074] aponta para `c5_frobenius_verify.js`, que vive na mesma pasta. O preprint esta em

### research/oportunidades/OP-246-formula-c5-frobenius-md-169-publica-uma-grafia-de-c4-p-p-que.md

sha256 (LF) e4f12cd5eea178caeaf170d3dfe98d56b4693ddfc7f5c94ff1d88d852c9bc04c · 5542 B · 2 linha(s) com hit · claims: C-074

L37 [C-074] Baixo para medir (ja medido, duas vezes). O que a torna cara e a autoridade: o arquivo esta em `legacy/`, e `propriedade.md` mantem o legado autoritativo enquanto a evidencia equivalente em `research/evidencias/brain/C-074/` estiver em fase `preparada`. Nem o executor nem o revisor-critico tem autoridade para editar `legacy/`.
L67 [C-074] A grafia correta já existe, viva e fora de `fontes-legadas/`: `research/evidencias/brain/C-074/evidencia.md`

### research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md

sha256 (LF) 43682e184fcf74964f7abf02522ce89910325e8a28d6e9f6e4e41a0df0d2e5e0 · 3813 B · 4 linha(s) com hit · claims: C-074

L16 [C-074] # OP-247 — o portao de precedencia da montagem mede SIMBOLO e a colisao medida em T-075 era de FORMA: T_O de T-053 e c4(P_p) de C-074 dependem do mesmo invariante u_C=a2-b2 com o mesmo grau 1
L26 [C-074] - `T_O(p)` de T-053 e `c4(P_p)` de C-074 dependem de `p` pelo **mesmo** invariante aritmetico `u_C = a^2 - b^2` e com o **mesmo grau 1**: as tres formas (c4, familia A, familia B) sao afins em `u_C` e vivem no mesmo modulo de posto 2 `Z[p]*1 + Z[p]*u_C`;
L38 [C-074] Falha se, reexecutado o portao de precedencia de T-075 com a lista de termos que ele usou, `C-074` for recuperado como precedente da forma de T-053 — porque entao a busca por simbolo alcancou o parentesco por forma e o registro nao tem objeto.
L50 [C-074] este lab) e `c₄(P_p)` (`C-074`, `LAB-RAMSEY-PALEY-CLIQUE`) dependem do mesmo invariante `u_C`

### research/oportunidades/OP-270-o-eixo-originalidade-de-estados-md-nao-diz-se-classifica-o-d.md

sha256 (LF) 65dcf293d0b0acfdcbed12fe3dd54ee0771eab0a662be4ce0eff1bc6fca3d1f6 · 4440 B · 1 linha(s) com hit · claims: C-073

L66 [C-073] frontmatter ou de assunto diferente (migracao, linhagem, expoentes de `C-073`, item 7 da

### research/oportunidades/OP-271-a-entidade-de-procedencia-so-e-citavel-sem-o-bundle-na-metad.md

sha256 (LF) 5caa406f13c70dc9a2a22afbe8d2909fcdc5979fab0e2abe41ba6ac63aa52ce5 · 4666 B · 1 linha(s) com hit · claims: C-081, C-108

L73 [C-081,C-108] conteudo das evidencias (`C-081`, `C-108`, `C-093`, refutadores, fronteira de `F-01/F-04`) e

### research/oportunidades/OP-293-o-criterio-de-morte-de-t-084-procura-os-numeros-de-m2-ec-det.md

sha256 (LF) 3e5806aa3cdfceae5b707db96e904465679b3dd2d9eaa27ec0e0553a76885d84 · 7228 B · 1 linha(s) com hit · claims: C-041

L56 [C-041] `REGISTRY.md:163` atribui a `frente_a_nicolas.cpp` em `C-041`, e nao a `m2_ec_fast.cpp`.

### research/oportunidades/OP-303-registry-174-declara-artigo-799-linhas-como-evidencia-de-c-0.md

sha256 (LF) 3504713b1242cec00d59455d4505f56b4864e93590adeebb14ec51a7bcbf59f3 · 2752 B · 2 linha(s) com hit · claims: C-050

L17 [C-050] # OP-303 — REGISTRY:174 declara Artigo 799 linhas como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis com o ultimo byte em LF
L21 [C-050] A unica evidencia que `REGISTRY.md:174` oferece para `C-050` e uma contagem de linhas

### research/oportunidades/OP-306-draft-artigo-fase1-tex-traz-bibitem-do-artigo-de-c-050-na-li.md

sha256 (LF) 3a36dc6ddb1b6d936a8e3f1028270971033e23e0dc81cd50a3ab39801a02b391 · 2445 B · 2 linha(s) com hit · claims: C-050

L17 [C-050] # OP-306 — draft_artigo_fase1.tex traz bibitem do artigo de C-050 na linha 207 e nenhuma citacao dele no corpo, contra 8 chaves citadas
L28 [C-050] presenca na bibliografia seja lida no futuro como uso a jusante do artigo de `C-050`,

### research/oportunidades/OP-308-c-045-e-hospedada-em-f-05-e-as-duas-passagens-que-afirmam-as.md

sha256 (LF) fa6475fe62c10b539c4dd9680621ae0029ecc06c99f5d41323d8b5f00c11566a · 1919 B · 5 linha(s) com hit · claims: C-045

L14 [C-045] # OP-308 — C-045 e hospedada em F-05 e as duas passagens que afirmam as 6 equivalencias sem violacao moram na pasta de F-04
L18 [C-045] `C-045` e hospedada em F-05 (`teoria_rh/`) e as duas unicas passagens que afirmam as
L24 [C-045] Quem seguir a fronteira declarada para achar a producao de `C-045` procura na pasta errada:
L42 [C-045] Medido em T-066 A7.4. Nenhuma OP anterior mede a pasta de producao de `C-045`.
L46 [C-045] **aceita.** Conferido em 2026-08-31: `C-045` continua hospedada na fronteira F-05

### research/oportunidades/OP-313-o-6-8-de-t-066-nao-sobrevive-as-exclusoes-a-e-c-da-propria-e.md

sha256 (LF) 2d19411fb2bb60b9baca245ef1f7e7fd3cb34babcacfd6ba2475ab03070ef0f7 · 6575 B · 11 linha(s) com hit · claims: C-040, C-045, C-050, C-078, C-081

L15 [C-040,C-078] # OP-313 — o 6/8 de T-066 nao sobrevive as exclusoes (a) e (c) da propria entrega: C-040 e C-078 caem pelas mesmas regras que reprovaram C-043, o total volta ao intervalo de sucesso <=5 e o criterio de morte pre-registrado nao dispara
L23 [C-040,C-078] para aprovar `C-040` e `C-078`.
L36 [C-040] - **`C-040`** — os tres localizadores oferecidos (`m2_ec_logdetrend.cpp:294`,
L40 [C-040]   (`m2_ec_fast.cpp:303`) o valor comparado e `0.5`, nao `0.503`. Alem disso `C-040` e `C-043`
L43 [C-078] - **`C-078`** — o unico consumidor (`REGISTRY.md:130`) e uma passagem **dentro do bloco de
L44 [C-081]   errata** de `C-081`, aberto por *"NUMERO NAO REGENERA — retratacao pendente de rito por
L76 [C-040,C-078] sem que `C-040` e `C-078` precisem de ressalva — o que tornaria a assimetria irrelevante ao
L81 [C-040,C-078] Buscado na fila de oportunidades por `T-066`, `C-040`, `C-078`, `C-043` e por "exclusao" /
L84 [C-050] em `C-050` (`OP-303`), documento base de `C-013` sem `0.894` (`OP-304`), `F-03` sem
L86 [C-045] (`OP-307`), `C-045` hospedada em `F-05` (`OP-308`). **Nenhuma delas toca a contagem nem o
L104 [C-040,C-078] revisão crítica, porque decide se `C-040` e `C-078` contam como consumidores válidos: um

### research/oportunidades/OP-317-tres-ferramentas-apontam-para-obsidian-que-nao-existe-mais-d.md

sha256 (LF) 1f8bdc0b58110a50ab6ba51a6e5488d087306161f6259d9f5cf043c9d5a29764 · 10276 B · 5 linha(s) com hit · claims: C-097, C-111

L9 [C-097] origem: ordem do dono de destravar os pareceres bloqueantes, 2026-08-21; medido ao tentar enactar a divisao de C-097 pedida por RC-C-097
L29 [C-111] *"Contestados: 3"*; o `REGISTRY` ja vai ate `C-111`, e em 2026-08-21 os contestados passaram a
L30 [C-097] zero pela resolucao de `RC-C-020`, `RC-C-043` e `RC-C-097`. Uma projecao congelada que nao se
L73 [C-097] `node research/ferramentas/migrar.js compare-claim --claim C-097` continuar abortando.
L123 [C-097] - `node research/ferramentas/migrar.js compare-claim --claim C-097` devolve `ok: true`.

### research/oportunidades/OP-321-shadow-read-voltou-a-rodar-e-isolou-3-divergencias-reais-ent.md

sha256 (LF) 8adb272fa20fa9a46f0649649401b5ff05cdd23d7e172a62e019b34cf5d4cb08 · 5887 B · 11 linha(s) com hit · claims: C-073, C-081, C-108

L18 [C-073,C-081,C-108] # OP-321 — shadow read voltou a rodar e isolou 3 divergencias reais entre dossie preparado e REGISTRY: C-073 no enunciado, C-081 e C-108 na evidencia
L29 [C-073] | `C-073` | `legado_claim_sha256` — **o enunciado** | o enunciado foi reescrito no legado depois da preparacao |
L30 [C-081] | `C-081` | `legado_evidencia_sha256` | a celula ganhou o aviso *"NUMERO NAO REGENERA — retratacao pendente de rito por `OP-105`"*, que o dossie nao carrega |
L31 [C-108] | `C-108` | `legado_evidencia_sha256` | a celula ganhou a medicao em 9 escalas e a nota de vizinhanca externa |
L38 [C-081] `C-081` e o caso que dói. O dossie preparado transcreve *"omega_0/ln(p) ~ 1,17 para 95 primos"*
L44 [C-073] `C-073` e mais grave em natureza e menos em consequencia: o que diverge e o **enunciado**, nao
L76 [C-081] pendente de `C-081` no legado, e nao a transcricao dela para `research/`.
L81 [C-073,C-081,C-108] (`compare-claim` devolvia `ok:false` para `C-073`, `C-081`, `C-108`) e apurei a causa exata de
L84 [C-073] - `C-073`: o corpo do dossiê já carregava o enunciado certo (correção de `OP-051`,
L87 [C-081] - `C-081`: o `REGISTRY` ganhou o aviso de retratação pendente (`OP-105`) dentro do próprio
L91 [C-108] - `C-108`: o `REGISTRY` foi reescrito em 21/ago com a medição em 9 escalas e a nota de

### research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md

sha256 (LF) 25be12e47dda80427dbc45ed9b299f227381ad5c38c444101b52e6b0ec98df9d · 4595 B · 7 linha(s) com hit · claims: C-081

L20 [C-081] # OP-333 — a nota de alerta ja publicada na celula de C-081 (REGISTRY linha 130) afirma sem ressalva o rotulo O(log p) como falso por citacao, a mesma perna que o achado 1 de RC-T-052 proibiu de afirmar em superficie append-only
L24 [C-081] A celula de `C-081` em `legacy/brain/REGISTRY.md` (linha 130) ja carrega, hoje e em
L38 [C-081] `MED-C081` §7 dizem os dois, com todas as letras, que ela *"NAO e a retratacao"* — e
L48 [C-081] conferida na fonte, e zero marca de que a afirmacao e herdada de `MED-C081` §6 em vez de
L60 [C-081] Morre se a celula de `C-081` no `REGISTRY.md` ja carregar ressalva sobre o passo 2
L67 [C-081] `OP-209` mede a **montante** a ausencia de marcador de profundidade em `MED-C081` §6.
L74 [C-081] Aceita em 2026-08-31, bloqueada por razão real. Conferi de novo: a célula de `C-081` em

### research/oportunidades/OP-334-o-texto-que-substitui-a-celula-de-c-081-declara-amostra-de-1.md

sha256 (LF) 1218dcca110302e0912588591b28cfe06c98d08f19426ffbc3e6a1e5269d3117 · 4443 B · 3 linha(s) com hit · claims: C-081

L15 [C-081] # OP-334 — o texto que substitui a celula de C-081 declara amostra de 116 primos e reporta dois numeros da amostra de 95 (1,4123 -> 1,6872): a substituicao reintroduz a migracao de escopo que a retratacao declara como causa unica
L19 [C-081] `RES-T-052` rodada 2 §6 propoe para o campo `Claim` da celula de `C-081`:
L68 [C-081] outro eixo, outro campo. `OP-204`, `OP-205` e `OP-206` sao anomalias de `MED-C081`, a

### research/oportunidades/OP-342-criterio-de-morte-de-t-094-diz-intervalo-interpolado-e-as-du.md

sha256 (LF) b79db3610e3ded0e8f994411b199b72ee511f3752613760e21322793de9e022c · 8973 B · 1 linha(s) com hit · claims: C-108

L104 [C-108] `OP-126` (duas celulas de `E[X]` de `MED-C108`), `OP-326` (nota de detrend com `pi(x)` exato).

### research/oportunidades/OP-352-a-grafia-de-c-4-em-formula-c5-frobenius-md-linha-169-reprova.md

sha256 (LF) 1ab2bd2ac55750f0d5195df2f83738b8339b3d7e368948e336410211728afb58 · 2751 B · 1 linha(s) com hit · claims: C-074

L33 [C-074] Isto **nao abre achado novo** — por isso e `registro` e nao `defeito`. Serve para que quem for fechar `OP-240` ou `OP-246` encontre a medicao ja ampliada em vez de remedir, e para que a linha 169 nao volte a ser citada como enunciado de `C-074`.

### research/oportunidades/OP-359-a-constante-do-c-072-esta-errada-na-sexta-casa-0-726241-cont.md

sha256 (LF) 35e88148c0cc0ce62cc78782d2ced318d1f8b90aa5ae73bbb225d33187b973cb · 9944 B · 11 linha(s) com hit · claims: C-072, C-100, C-101

L14 [C-072] # OP-359 — a constante do C-072 esta errada na sexta casa: 0,726241 contra 0,7262344 do proprio produto que ele enuncia
L18 [C-072] `C-072` está no `REGISTRY` como **✅ confirmado** afirmando
L73 [C-100,C-101] `C-100`/`C-101` (o caso `Z`) **não** dependem disto — o controle `Z` reproduziu
L89 [C-072] 3. **evidência de que `C-072` nunca afirmou esse produto**, e que `0,726241` vem
L95 [C-072] Buscado em `research/oportunidades/`: `C-072` → **2** arquivos, `0.726241` → 0,
L98 [C-072] As duas que citam `C-072` **não cobrem isto**: a `OP-012` o lista entre dez
L141 [C-072] **O que permanece.** `C-072` publica `0,726241`; o valor correto do produto que
L158 [C-100] **E a mesma armadilha explica o `C-100`, o que é achado novo.** Truncar o produto
L161 [C-100] é `0,6784622524346557`. Ou seja: **a linha `C-100` do registro é fiel à fonte; o
L169 [C-072] **aceita, bloqueada.** Achado bom e conferido em 2026-09-01: a linha viva de `C-072`
L184 [C-072] autorização (o dono, ou o fluxo `revisor-critico`/`revisor-integrador` sobre `C-072`) executar.

### research/oportunidades/OP-407-as-identidades-por-primo-do-c-101-sao-viete-disfarcado-decla.md

sha256 (LF) 3a2a59c1e5930418f4b37b08c51177ca92da1631ba36dc763a99d3d4f831f970 · 11314 B · 25 linha(s) com hit · claims: C-072, C-100, C-101, C-105

L14 [C-101] # OP-407 — as identidades por-primo do C-101 sao Viete disfarcado: declaradas exatas, nao podem ser falsas
L18 [C-101] `C-101` declara **exatas** duas identidades por-primo — `f_p + g_p = 1 − 1/p` e
L36 [C-100] **`C-100`** declara: `w² + (p−1)w − (p−1) = 0`. Esse elo é verificável e foi
L45 [C-101] **`u_p` sem `S` é contradição interna.** O `C-101` escreve o produto como
L71 [C-100] `C-100`, declarar a dependência de `S` em `u_p`, e decidir se o sinal
L82 [C-100] 1. **uma definição de `f_p` e `g_p` independente da quadrática do `C-100`**, sob
L85 [C-101] 2. **um documento primário do `C-101` que já declare `f_p`, `g_p` e a
L94 [C-100,C-101,C-105] Buscado em `research/oportunidades/`: `C-101` → **2**, `C-100` → 2, `C-105` → 1,
L99 [C-072] constante do `C-072`.
L101 [C-100,C-101] **E esta OP corrige uma linha da `OP-359`.** Lá está escrito que `C-100`/`C-101`
L102 [C-072] *"não dependem disto"* — verdade quanto ao valor do `C-072`, mas incompleto: o
L103 [C-100,C-101] `C-100` tem defeito próprio (ver abaixo) e o `C-101` tem o defeito de forma que
L110 [C-100,C-105] A mesma auditoria encontrou que **`C-100` e `C-105` são mutuamente
L116 [C-105] arredonda para os `0,60902335` que o `C-105` publica. Com o `0,67846226` que o
L117 [C-100,C-105] `C-100` publica, daria `0,609023355304 → 0,60902336`. **O `C-105` usou o valor
L118 [C-100] certo; o `C-100` publicou arredondamento errado** — o exato é `0,678462252435`,
L137 [C-105] 3. **A "conjectura de tamanho finito"** que o `C-105` diz resolver: ela não
L140 [C-105] 4. **De onde veio o `0,60902864`** que o `C-105` registra como valor anterior
L176 [C-100,C-105] **O terceiro achado fica de pé e ganha causa.** `C-100` e `C-105` são mutuamente
L180 [C-100] `X = 10⁵, 10⁶, 10⁷`. A linha `C-100` arredondou fielmente um número truncado.
L182 [C-105] **E a ironia que decide a prioridade:** a linha `C-105` do registro diz
L198 [C-101] declara `S` e deriva o sinal corretamente). Conferido em 2026-09-01: a linha viva de `C-101`
L200 [C-100,C-105] 212, junto com `C-100` (linha 211) e `C-105` (linha 213). Mesmo bloqueio de `OP-359`, e por dois
L208 [C-100,C-101,C-105] Nada foi alterado em `C-100`, `C-101` ou `C-105`. O achado "de outro tipo" que esta OP já
L209 [C-100,C-105] isolou (`C-100`/`C-105` mutuamente inconsistentes por truncamento em `10⁷`) pede OP própria,

### research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md

sha256 (LF) 5293a49499469cd96ff9242e7d105729483aa6adf705d1a06000e543131c9cbe · 40967 B · 1 linha(s) com hit · claims: C-001

L622 [C-001] `/claims/C-001/doc` ia de 11 para 9 documentos, `/system-docs/README.md` de 200 para 404. O

### research/oportunidades/OP-427-montar-contexto-build-para-na-primeira-divergencia-de-hash-e.md

sha256 (LF) ce4394ad1f7b74528114e3e732d6398cb71356884a436d673aef68283f2bf3a1 · 5590 B · 1 linha(s) com hit · claims: C-097

L33 [C-097]   linhas de diff, todas em `C-020`, `C-097`/`C-112` e `C-043`, com a linha de `C-093` byte-identica

### research/oportunidades/OP-490-parsear-o-registry-pela-posicao-da-celula-nao-basta-celulas-.md

sha256 (LF) bf496b8f4ccbc7911d986cee87b2fd612c8552805ba6f0550e42fbbc0425b6aa · 6705 B · 11 linha(s) com hit · claims: C-004, C-034, C-046, C-082, C-101, C-108, C-109, C-111

L30 [C-109] | primeiro simbolo da linha | 80 | 71 | **9** (erra: conta `C-109`, cujo `⚠️` esta na celula `Claim`) |
L31 [C-046,C-082] | posicional, com escape de `\|` | 80 | 71 | **9** (erra: `C-082` e `C-046`) |
L38 [C-082] | 131 | `C-082` | `Cand_k` | `✅` | `Claim` contem `- \|Cand_k\|/(M_k-1)(ω-k-2)`, barra **crua** |
L39 [C-046] | 169 | `C-046` | `π-li` | `❌ R-03` | `Claim` contem `~~CLT → \|π-li\| bounded → RH~~`, barra **crua** |
L56 [C-046,C-101,C-108,C-109,C-111] (`RC-T-049-r2` achado 3); e a lista de `A6` nomeia `C-046`, `C-101`, `C-108`, `C-109` e `C-111`
L58 [C-082] barra e crua, e `C-082`, a linha que inverteu a contagem, **nao esta na lista**.
L90 [C-004,C-034,C-046] nao-aprovadas — `C-004` (92), `C-012` (100), `C-013` (101), `C-034` (154), `C-046` (169),
L95 [C-082,C-109] Buscado por `parser`, `split`, `LaTeX`, `barra`, `contagem`, `C-109` e `C-082` nas pecas de
L102 [C-109]   de `C-109` e do escape, e foi **recusada** em 27/ago por `propor.js`, que exige `- classe:`
L104 [C-082]   medicao propria do revisor — a barra **crua**, `C-082`, e o fato de o teste proposto por `A6`
L111 [C-046,C-082] `C-082`/linha 131 e `C-046`/linha 169 por barra vertical crua dentro da celula `Claim`). Os dois

### research/oportunidades/OP-496-res-t-049-fecha-em-concluida-com-o-front-matter-declarando-b.md

sha256 (LF) 6a4f4a036858a0d4148b19fe28617f7e4a9854bf48c1368bd2281bb8a69e15f0 · 5785 B · 2 linha(s) com hit · claims: C-034, C-046

L33 [C-034] - **os dois bundles congelaram arquivos diferentes**: em `425706c1` (18/ago) `C-034` esta na
L34 [C-046]   linha 153 e `C-046` na 168; em `fe76a62d` (21/ago) estao em 154 e 169, porque `C-112` foi

### research/oportunidades/OP-501-res-t-116-secao-2-2-publica-o-cross-check-de-175-celulas-em-.md

sha256 (LF) d7aab1528c95cec94fd7ff5ba7ae74f1d0b600e4a743648915568c08ae3deda0 · 7724 B · 1 linha(s) com hit · claims: C-081

L68 [C-081] - **`OP-204`** (`T-052`, aberta, `papel_alvo: revisor-integrador`) — `MED-C081` declara

### research/oportunidades/OP-519-registro-das-mudancas-feitas-fora-do-ciclo-de-tarefa-na-sess.md

sha256 (LF) 1fe0a98d89ceb3182c3bff06f17f0f4a6530f0871ee9b8efd31744821b463e7b · 6810 B · 4 linha(s) com hit · claims: C-011, C-097

L38 [C-011] | 1 | célula `Evidência` de `C-020` deixou de ser a frase *"3 frentes unificadas"* e passou a nomear `np_cm_transition.cpp`, comando e saída | `RC-C-020` |
L40 [C-097] | 3 | **`C-097` foi dividido**: fica com a equivalência, e a barreira espectral nasceu como **`C-112`** (`no_go`, `depende_de C-097`) | `RC-C-097` |
L65 [C-097] | 4 suítes de teste | fixtures apontando para `obsidian/`; contagens fixas de claim atualizadas de 79/71 para 80/72 pela divisão de `C-097` |
L71 [C-097] `RC-C-043`, `RC-C-097`, `RC-T-038`, `RC-T-033`); `OP-020` reaberta com o critério de morte

### research/oportunidades/OP-525-o-gate-de-fase-de-validar-js-nunca-foi-exercido-as-70-linhas.md

sha256 (LF) 5b2f75690a610cca853bd76733c8df6ee28a46b5550bba3c30f2be1d947c1629 · 4163 B · 1 linha(s) com hit · claims: C-074

L36 [C-074] `T-126` conferiu por leitura que as duas regras que voltam não mordem `C-074`, que é

### research/oportunidades/OP-526-o-harness-carrega-a-citacao-pelo-caminho-e-nunca-abre-o-arqu.md

sha256 (LF) 82fa698707c27b30a261fa735197cef677413b366f34700059b526b871fe33b6 · 4849 B · 2 linha(s) com hit · claims: C-074

L32 [C-074] (`research/evidencias/brain/C-074/evidencia.md`); registrá-la aqui tira o limite de dentro de um
L41 [C-074] de `C-074` por uma inventada e falsa, o motor devolve `plan_found` idêntico. Está registrado em

### research/oportunidades/OP-527-a-tabela-de-exclusoes-da-prova-contexto-de-t-126-esta-vazia-.md

sha256 (LF) c7711c9c9579748a7931cd994699c9b705f4a670c835e890ac33133fbaca0cf2 · 6406 B · 1 linha(s) com hit · claims: C-074

L34 [C-074] | `research/evidencias/brain/C-074/evidencia.md` | é o objeto que a tarefa edita |

### research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.md

sha256 (LF) 82525d3c038bf8a858769122cd5f26c25a2ee6f11e3222eddc54f3dd8235594f · 5572 B · 5 linha(s) com hit · claims: C-074

L15 [C-074] # OP-528 — o veredito do harness e invariante a verdade do efeito declarado: substituindo a forma fechada de C-074 por uma falsa o motor devolve plan_found identico, e o criterio e sempre um efeito que o proprio autor escreveu
L40 [C-074] O que se perde ao não registrar: `T-126` já escreveu no dossiê canônico de `C-074`
L41 [C-074] (`research/evidencias/brain/C-074/evidencia.md`, seção `Controles e ground truth`) a frase *"o
L89 [C-074] frases em `T-126` (entrega) e no dossie canonico `research/evidencias/brain/C-074/evidencia.md`
L94 [C-074] C-074"), `criada` e ainda nao executada — e provavelmente o veiculo para este conserto de fundo,

### research/oportunidades/OP-535-o-ramo-a-do-criterio-de-morte-de-t-134-nunca-teve-poder-disc.md

sha256 (LF) 1bd59bbb3d483137d3b30f7a37aaa63c6e24ef56ccc8d97fbd5223ff77860f69 · 3216 B · 4 linha(s) com hit · claims: C-074, C-081

L14 [C-081] # OP-535 — o ramo (a) do criterio de morte de T-134 nunca teve poder discriminante: plan_found em C-081 seria obtivel porque o veredito e invariante ao conteudo declarado
L18 [C-081] `T-134` declarou `C-081` como controle negativo cujo `plan_found` faria a tarefa falhar (ramo
L22 [C-081] `C-081` também teria sido obtível, e o ramo (a) nunca teve o poder discriminante que a tarefa
L50 [C-074] Controles do dossiê de `C-074`) — as duas atacam o mecanismo, esta documenta o efeito sobre um

### research/oportunidades/OP-536-conferir-existencia-da-citacao-nao-confere-sentido-e-esse-de.md

sha256 (LF) 537e9a77bc3f3d5c2054ce3b8f95693fefa4c1d29019776e6d523ea3404fa8f9 · 4760 B · 2 linha(s) com hit · claims: C-074, C-081

L22 [C-074,C-081] `T-135` fez o driver conferir que o arquivo citado existe e que o intervalo de linhas cabe nele, e declara em tres lugares (docstring, stdout, `resumo.json`) que NAO confere se a linha sustenta o efeito. Esse degrau restante e o unico que daria ao `plan_found` algum lastro sobre CONTEUDO. Hoje ele so acontece por iniciativa propria: em `T-126` quem conferiu as tres citacoes a mao foi o `revisor-critico`, e `RC-T-134` achado 3 mediu uma citacao de `C-081` cuja ancora era falsa (`L23-L25` nao dizem o que a assercao afirma; o fato estava na linha 99). Sem dono declarado, o degrau depende de quem calhar de ser zeloso. O que se perde ao nao fazer: a impressao de que a conferencia de existencia cobriu o conteudo — exatamente a leitura a mais que `RC-T-126` achou no dossie de `C-074`.
L62 [C-081] O degrau não saiu junto. Conferir se a linha citada sustenta o efeito afirmado ao lado dela continua sem dono em toda entrega e parecer que cita por `arquivo:linha`. O exemplo que motivou esta OP, a âncora `L23-L25` falsa de `C-081` achada em `RC-T-134` (achado 3), veio de parecer, não do driver. O critério de morte também não dependia do harness: é uma varredura de pareceres, e continua medível. Por isso a oportunidade fica `aceita`, sem encerrar.

### research/oportunidades/OP-539-os-dois-casos-legitimos-do-harness-c074-caso-json-c081-caso-.md

sha256 (LF) 2357df102273f0f698bf2b6f862b93df9eae44a96d0f75874480b22b12304eaf · 3245 B · 4 linha(s) com hit · claims: C-074, C-081

L15 [C-074,C-081] # OP-539 — os dois casos legitimos do harness (c074-caso.json, c081-caso.json) nao existem no repositorio: o ramo (a) de T-138 nao e repetivel por terceiro
L19 [C-074,C-081] `c074-caso.json` e `c081-caso.json` — os dois casos legítimos usados para medir o harness em
L58 [C-074,C-081] por mim nesta rodada — reconstruir `c074-caso.json` e `c081-caso.json` do zero, a partir só das
L63 [C-074,C-081] `C-074` e de `C-081` — e não uma correção de artefato existente. Fica para quem tiver acesso ao

### research/oportunidades/OP-544-avaliar-uma-asercao-sem-publicar-poder-discriminante-recria-.md

sha256 (LF) 79d0b99642e3e147e446b07a6564c83efcbe4e31445239ed049ac6b006d8257e · 5683 B · 1 linha(s) com hit · claims: C-074

L18 [C-074] # OP-544 — avaliar uma asercao sem publicar poder discriminante recria o defeito de RC-T-126: 3 das 39 linhas do CSV de C-074 passam com qualquer denominador

### research/oportunidades/OP-545-10-dos-21-pareceres-fechados-que-citam-codigo-citam-arquivo-.md

sha256 (LF) 707c41a3b8b42ed19a9c1bcfb34b9aaa34ae0837788bccc76b652a1a0951fb5a · 5746 B · 4 linha(s) com hit · claims: C-011, C-097

L15 [C-097]   - research/revisoes/RC-C-097-dois-enunciados-sob-um-unico-status-rigor-e-retratacao.md@92038b871ee8
L43 [C-011] | `RC-C-020` | `np_cm_transition.cpp` |
L45 [C-097] | `RC-C-097` | `algebraic_hierarchy.py` |
L49 [C-011] *"Os dois primeiros sao meus. Em 21/ago eu nomeei `np_cm_transition.cpp` na celula de `C-020`

### research/oportunidades/OP-547-a-classificacao-de-forma-dos-80-claims-de-t-139-e-leitura-de.md

sha256 (LF) e6f6c5972400722f334c464477516e0c2dc4780d5f8bd8b30ad0be0f21031641 · 4779 B · 4 linha(s) com hit · claims: C-078, C-108

L14 [C-078,C-108] # OP-547 — a classificacao de forma dos 80 claims de T-139 e leitura de um ator so e o numero 60/20 se move se a fronteira for lida de outro jeito: C-078 e C-108 tem parte executavel dentro de tese qualitativa
L21 [C-078,C-108] defensável: `C-078` e `C-108`. O número `60/20` (executável/`sem_forma`) que sustenta a
L70 [C-078] - **`C-078`** — *"7 padrões universais na transição Paley→K_m: P1(1 swap quebra ω)..P7(ω₀∝ln(p))"*.
L75 [C-108] - **`C-108`** — enunciado central *"o termômetro M₂ **não transfere** de ζ para L(E,s)"*, rótulo

### research/oportunidades/OP-556-o-achado-2-de-rc-t-126-ficou-sem-oportunidade-propria-o-cont.md

sha256 (LF) 30ce3cc50318eaddaf3bf677b715d49e4dc36b32503c8c85e202a623d41617b4 · 5523 B · 6 linha(s) com hit · claims: C-074

L15 [C-074] # OP-556 — o achado 2 de RC-T-126 ficou sem oportunidade propria: o controle do harness de T-126 remove a coordenada a E o metodo terminal que declara o criterio na mesma manipulacao, medindo no_verified_path nas duas variantes isoladas, logo nao discrimina 'a e aritmeticamente necessaria' de 'cortei um elo da cadeia declarada' — e a primeira leitura e a que o dossie canonico de C-074 publica
L28 [C-074] `research/evidencias/brain/C-074/evidencia.md`, secao `Controles e ground truth`, e nao
L57 [C-074] compare-claim --claim C-074` deixar de devolver `ok: true` — o dossie passou a divergir do
L75 [C-074] `C-074` por outro caminho, e nao menciona a coordenada `a` nem as variantes CTRL — conferido
L81 [C-074] canônica, `research/evidencias/brain/C-074/evidencia.md` §`Controles e ground truth`.
L94 [C-074] C-074` continua devolvendo `ok: true`, fase `preparada` inalterada; nenhum campo `rigor`,

### research/oportunidades/OP-557-em-revisao-nao-tem-aresta-para-devolvida-em-tarefas-js-next-.md

sha256 (LF) 9c851df4551affa5ba50b5096f30ccf217823788496b775069c4bc3300807692 · 6401 B · 1 linha(s) com hit · claims: C-074

L31 [C-074] `SRC-BRAIN-REGISTRY-036C032F.md`, `research/evidencias/brain/C-074/evidencia.md`) —

### research/oportunidades/OP-560-a-entrega-de-t-139-fecha-na-secao-7-apontando-para-um-anexo-.md

sha256 (LF) 23c8ca30130c5a0bb6f002bbedfbd1854e1e6f9f1fa0ba9735e96778536cd75f · 7746 B · 3 linha(s) com hit · claims: C-078, C-108

L60 [C-078,C-108] custo é de leitura, não de cálculo, e a fronteira nomeada na §7 (`C-078`, `C-108`) volta a
L85 [C-078,C-108]   da coluna `forma`, porque `C-078` e `C-108` têm parte executável dentro de tese
L118 [C-078,C-108] × `sem_forma` tem casos contestáveis (`C-078`, `C-108`). Fabricar uma segunda classificação

### research/oportunidades/OP-572-tres-linhas-do-registry-tem-pipe-nao-escapado-e-a-leitura-po.md

sha256 (LF) ae454dfbefde54169c902d8cc7accc555c9e6f5a3da90c3b5b572c98e1e09e42 · 4654 B · 6 linha(s) com hit · claims: C-046, C-082, C-101, C-108, C-109, C-111

L15 [C-082] # OP-572 — tres linhas do REGISTRY tem pipe nao escapado e a leitura por indice de coluna perde src/e2e_excess_multiscale.js inteiro
L31 [C-082] | `C-082` | 131 | `\|Cand_k\|` | 7 |
L32 [C-046] | `C-046` | 169 | `\|pi-li\|` | 7 |
L38 [C-082] Efeito medido: lendo por indice fixo, `src/e2e_excess_multiscale.js` — **o unico artefato citado
L39 [C-082] por `C-082`** — desaparece inteiro, e metade da celula de `C-020` se perde junto com
L43 [C-101,C-108,C-109,C-111] Controle que separa este defeito de falso positivo: `C-108`, `C-109`, `C-111` e `C-101` tambem

### research/oportunidades/OP-578-os-dois-achados-menores-de-rc-t-141-r2-ficam-abertos-com-t-1.md

sha256 (LF) aa32e72509effff9b50eed2135168db787cb00646dd2729a9a382971be9b722f · 5410 B · 1 linha(s) com hit · claims: C-011

L51 [C-011] **Achado 2 — `20 de 44` é `19 de 43` na base que o resto usa.** `np_cm_transition.cpp` (`C-011`)

### research/oportunidades/OP-579-o-portao-2-de-migrar-js-promote-dossie-diverge-tem-cobertura.md

sha256 (LF) 371c2042cbd49ebd8b39cd5e0f629cd9720d36c345be850c606e5b616696dc5f · 3164 B · 3 linha(s) com hit · claims: C-001, C-073

L37 [C-073] Medicao de 2026-09-03: `promote --entidade C-073 --seco true` devolve `comparacao.ok: true`.
L39 [C-073] de `C-073` foi consertado entre as duas datas, e com ele desapareceu o unico caso de producao
L47 [C-001] `obsidian/C-001.md` e um REGISTRY parseavel (linha 70), entao a fixture existe.

### research/oportunidades/OP-580-bloqueios-indexa-parecer-por-igualdade-exata-de-alvo-e-ignor.md

sha256 (LF) 75a3a338309f414048de1c5691605b78eb2f081a6bfb19de9b2681fe5ea34e8a · 2972 B · 3 linha(s) com hit · claims: C-070, C-073, C-080

L22 [C-070,C-080] parecer aberto e bloqueante com alvo `C-070..C-080` nao seria visto por
L47 [C-070,C-080] Se um teste que grava um parecer `aberta`/`bloqueante` com `alvo_entidade: C-070..C-080` e
L48 [C-073] chama `promoteEntity` sobre `C-073` **nao** devolver `PARECER_BLOQUEANTE_ABERTO` depois do

### research/oportunidades/OP-585-a-linha-caso-feliz-c-074-citacoes-3-conferida-s-da-tabela-da.md

sha256 (LF) 0f682d2b90f2ab0aa4079818290a2ffa0afaf7598aa2d88b13d3732c462f2aca · 2577 B · 6 linha(s) com hit · claims: C-074

L14 [C-074] # OP-585 — a linha 'caso feliz (C-074) citacoes 3 conferida(s)' da tabela da §2 de T-135 nao tem artefato regeneravel: nenhum caso.json de C-074 existe no repositorio
L19 [C-074] (`C-074`) · `plan_found` · `citacoes 3 conferida(s)` · 0"* — e apresentada como corrida real e nao
L34 [C-074] find . -name "c074-caso.json"            # nada
L39 [C-074] independentemente demonstrada, o que fica sem lastro e a afirmacao especifica sobre `C-074`.
L43 [C-074] Baixo. A outbox ja permite `tabelas/*.json`: anexar `outbox/tabelas/caso-C-074.json` com o comando
L54 [C-074] nenhuma sobre a tabela da §2 de `T-135` nem sobre `C-074`. `OP-583` cobre `T-134`, tarefa

### research/oportunidades/OP-588-camada-1-de-motor-py-casa-numero-por-substring-sem-fronteira.md

sha256 (LF) 993d6d0dd56c52ed88851b32e426e8ee5a400983095d555006c6a8c47d99ba1f · 7131 B · 3 linha(s) com hit · claims: C-074, C-081

L64 [C-074] certo — o erro que derrubou o dossie de `C-074`. Hoje ela pega substituicao de digito e nao
L97 [C-081] legitimo que hoje passa, ele esta errado. Em particular, `c081-caso.json` acusava `4` e `5`
L102 [C-074,C-081] Fica registrado que `c074-caso.json` e `c081-caso.json` **nao existem no repositorio**

### research/oportunidades/OP-595-a-busca-de-duplicata-de-op-591-nega-precedencia-que-existe-c.md

sha256 (LF) cc44b0c5c7ce4a22d8a717179963d69c5569b4ee7b14cc71d19ab667ba774aea · 5113 B · 10 linha(s) com hit · claims: C-090

L15 [C-090] # OP-595 — a Busca de duplicata de OP-591 nega precedencia que existe: C-090 cobre o caso k=2 no REGISTRY legado, e artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex secao 5 ja traz a mesma medicao E a derivacao de Perron
L30 [C-090] **Precedente 1 — `C-090`** (achado pelo executor de `T-148` pelo portao de precedencia da
L34 [C-090] > `C-090` | Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado
L35 [C-090] > `x^{-1/4}` | ✅ | `generate_plots.py`. **Tipo: verificação numérica** (freq. γ/2 preditas a
L38 [C-090] Enunciado, normalizacao e mecanismo: os tres. E `research/evidencias/brain/C-090/evidencia.md`
L73 [C-090] `C-090` e o preprint, e reenquadramento do caso `k=2` como **validacao numerica de `C-090`**
L81 [C-090] A tarefa derivada falha se a leitura do corpo de `C-090` e da secao 5 do preprint mostrar que
L88 [C-090] `OP-593` (aberta, do dono, 2026-09-04) toca `C-090` por outro angulo: se o claim sustenta o
L89 [C-090] rigor R3 que declara, dado que `generate_plots.py` nao existe no repositorio — confirmado por
L91 [C-090] As duas nao se sobrepoem: `OP-593` pergunta se `C-090` esta forte demais; esta pergunta se

### research/oportunidades/OP-602-a-busca-semantica-existe-funciona-e-cobre-0-7-do-repositorio.md

sha256 (LF) f088f78e98bd798a176308fcac6e1c810aaf8fb50ed151e6ba93ae4ba5a57280 · 10427 B · 2 linha(s) com hit · claims: C-090

L67 [C-090] - `C-090`, no `fontes-legadas/brain/REGISTRY.md` e em `research/evidencias/brain/C-090/` — mesmo
L126 [C-090]    citar `C-090`, `gamma/2` nem o nome do arquivo) **nao** trouxer `C-090` nem

### research/oportunidades/OP-618-t-154-promove-buscar-corpus-js-sem-a-guarda-de-vazamento-do-.md

sha256 (LF) b386b07a8007d6a00a001d790e287218d3f3aea74f247817a11d41b69a47222d · 3807 B · 1 linha(s) com hit · claims: C-090

L25 [C-090] - `outbox/codigo/calibrar-e-testar.js:35` define `PROIBIDO_NA_CONSULTA = ["c-090", "c090", "gamma/2", "gamma_n", "spectralsquarefree", ".tex", "paper_"]` e `:69-71` aplica o filtro **so** a constante `CONSULTA_MORTE`;

### research/oportunidades/OP-661-research-preflight-esta-vermelho-por-c-020-hipotese-confirma.md

sha256 (LF) 55df745a3169cd183a535b6c7055e47974758c6f3ec5e02a6b083225f77691b3 · 3588 B · 1 linha(s) com hit · claims: C-097

L58 [C-097] bloqueante aberto: C-020, C-043, C-097*, `em_tarefa`) ja cobrem o **merito** de `C-020` — e o fato

### research/oportunidades/OP-662-o-bundle-de-t-077-aponta-a-retratacao-r-13-para-registry-md-.md

sha256 (LF) c84594aa54ddd6014bbf6610e44065ca32ebcfba03db26959e47693e1f13f3f5 · 5717 B · 1 linha(s) com hit · claims: C-087

L37 [C-087] # 136: | C-087 | ... 34 orbitas em 34 passos ...

### research/oportunidades/OP-669-c-043-esta-com-status-sustentado-em-fontes-legadas-brain-reg.md

sha256 (LF) 98455cb14394f85b3d631e2c4001a48c1422d12fc9a9800af2d9474ace693354 · 9360 B · 2 linha(s) com hit · claims: C-051, C-097

L63 [C-097] (C-020, C-043, C-097), o artefato regeneravel exigido pela condicao 1 da barra NAO puder ser
L115 [C-051] - **`OP-177`** (`encerrada`) — `C-043` contra `C-051`/`R-07` na assinatura GUE. Outro objeto;

### research/oportunidades/OP-674-vocabulario-do-censo-de-citacoes-chama-de-presente-o-arquivo.md

sha256 (LF) 8079b444a97e2fc477d4b38d47ec2b871dd46fbbbad8018c7d36bc77c2bf9aca · 3292 B · 3 linha(s) com hit · claims: C-074, C-075

L28 [C-074] - `c5_frobenius_verify.js` (`C-074`) — so em `T-075/bundle/…` e `T-095/bundle/…`;
L29 [C-075] - `c5_final_verify.js` (`C-075`) — so em `T-095/bundle/…`.
L35 [C-074] de quem for reexecutar o claim, estao no lado doente: reexecutar `C-074` hoje e reexecutar uma

### research/oportunidades/OP-675-c-074-enuncia-formula-de-c4-via-somas-de-jacobi-e-cita-c5-fr.md

sha256 (LF) b595ed5a2208a06e4e8b76310d897a52807855d931f4a0e29831c949640c1a52 · 1888 B · 5 linha(s) com hit · claims: C-074

L15 [C-074] # OP-675 — C-074 enuncia formula de c4 via somas de Jacobi e cita c5_frobenius_verify.js, cujo cabecalho declara c5
L22 [C-074] O que eu notei: `fontes-legadas/brain/REGISTRY.md:123` traz `C-074` com o enunciado
L24 [C-074] `c5_frobenius_verify.js`, cujo cabecalho, lido em `2026-09-08 12:58:36` UTC, declara
L46 [C-074] divergencia-nao-comparada`) ja registra que o `REGISTRY` aponta `C-074` para
L47 [C-074] `c5_frobenius_verify.js` e que a grafia autoritativa de `c4(P_p)` esta em outro lugar. O

### research/oportunidades/OP-691-piloto-de-prova-formal-em-lean-4-das-formulas-exatas-c3-e-c4.md

sha256 (LF) 0da97857f6f67f8d81203e06c72401cb94b9f7a94312010e159170508719f48c · 12900 B · 3 linha(s) com hit · claims: C-109, C-111

L62 [C-109,C-111] sustentados por prova **escrita e auditada por humano** — `C-109` (R4) e `C-111` são os dois que
L77 [C-109] # research/evidencias/brain/C-109/evidencia.md   ("Prova completa: artigos/10_rh_primorial_obstructions/theorem1_proof.md")
L78 [C-111] # research/evidencias/brain/C-111/evidencia.md

### research/oportunidades/OP-692-o-acervo-nao-declara-qual-problema-do-milenio-mira-nem-a-rot.md

sha256 (LF) 51fda64328b32ae202bda1b02b764afd6441a1b2590b0b6de498fd347e69b747 · 7474 B · 2 linha(s) com hit · claims: C-109

L59 [C-109] curador pode discordar. O que **não** é juízo: o acervo já fechou uma rota para RH — `C-109`,
L91 [C-109]   por reivindicar sem conferir (`R-13`, `C-109`), e um programa que ignore o que já está provado

### research/oportunidades/OP-693-o-gate-de-tautologia-confere-p-nao-primo-e-nao-confere-se-o-.md

sha256 (LF) 96ae0fb408761886a15cf02f941852a00ddba9837a4ccee7f8bf52c2bcea7f2a · 12233 B · 1 linha(s) com hit · claims: C-109

L82 [C-109] condicional, um caso, ou uma reformulação circular — que é o que `C-109` mediu sobre a rota de

### research/oportunidades/OP-694-nenhum-artefato-do-acervo-tem-prova-de-existencia-fora-deste.md

sha256 (LF) 37186dc9aa01618572d7f43f64287fd59c9fa0434617fd18057da1bca0bc7101 · 9774 B · 1 linha(s) com hit · claims: C-072

L115 [C-072] # OP-359 — sobre a sexta casa decimal de uma constante de C-072; casou no termo, assunto diferente, não lida na íntegra

### research/oportunidades/OP-697-c3-do-grafo-de-paley-em-lean-4-com-zero-sorry-e-tipo-que-nom.md

sha256 (LF) cea9947e8c32a28994bd9893444c13f5e68e385cf13a34bf6f52caaa21fb557c · 4922 B · 1 linha(s) com hit · claims: C-109, C-111

L41 [C-109,C-111] claims com prova escrita (`C-109`, `C-111`), nenhum verificado por máquina, e um gate de

### research/oportunidades/OP-706-motor-py-nao-tem-bloco-research-meta-e-nao-esta-em-proprieda.md

sha256 (LF) b6e3203e04be3ba85067e44ade44ae7a0101af0e0dbaf9a6094f19ec7a3c1abc · 4823 B · 1 linha(s) com hit · claims: C-074, C-081

L89 [C-074,C-081] - `OP-539` (aceita) e a analoga para os `caso.json` de `C-074`/`C-081`: artefato nomeado por

### research/oportunidades/OP-707-rag-harness-piloto-caso-json-e-nomeado-como-entrada-por-cami.md

sha256 (LF) 5c8123d9705eb2c6401b1f323e7b3b3e45b347c3845dbc731ce38ab2b852eebb · 3457 B · 2 linha(s) com hit · claims: C-074, C-081

L42 [C-074,C-081] E a mesma familia de `OP-539` (aceita): la os `caso.json` de `C-074` e `C-081` nasceram em
L68 [C-074,C-081] `OP-539` (aceita) cobre os `caso.json` de `C-074`/`C-081`, que **nao existem em lugar nenhum**;

### research/oportunidades/OP-709-a-guarda-pos-escrita-de-migrar-js-promote-reprova-por-reposi.md

sha256 (LF) 6791322376a568eaa2fd2c55e13392a2e1058a0738a9dd5af5c3c404250b4f41 · 4785 B · 1 linha(s) com hit · claims: C-074

L39 [C-074] inclusive `C-074`, que e a entidade em que `T-126` parou e a razao de `T-128` existir — atravessa

### research/oportunidades/OP-718-36-dossies-preparados-estao-em-confirmado-no-escopo-com-rigo.md

sha256 (LF) c45c5d65f9886ce037e500640e19feb83492d780ad6b37dafdf9c63b01256710 · 4317 B · 9 linha(s) com hit · claims: C-001, C-002, C-003, C-010, C-011, C-016, C-021, C-030, C-032, C-033, C-045, C-050, C-051, C-062, C-064, C-065, C-066, C-067, C-068, C-070, C-076, C-077, C-078, C-080, C-081, C-084, C-085, C-086, C-087, C-088, C-089, C-096, C-097, C-107

L15 [C-010,C-011] # OP-718 — 36 dossies preparados estao em confirmado_no_escopo com rigor R1 ou R2 (31 R2, 5 R1) e passam no validador porque o tipo deles nao tem condicional; a saida de C-020 se intitula 'C-010, C-011, C-020' e C-010 e C-011 estao entre os 36
L35 [C-001,C-002,C-003,C-010,C-011]   `R2 31`, `R3 32`, `R1 5`, `R4 1`. Os 36 com `R1`/`R2`: C-001, C-002, C-003, C-010, C-011,
L36 [C-016,C-021,C-030,C-032,C-033,C-045,C-050,C-051,C-062,C-064,C-065,C-066]   C-016, C-021, C-030, C-032, C-033, C-043, C-045, C-050, C-051, C-062, C-064, C-065, C-066,
L37 [C-067,C-068,C-070,C-076,C-077,C-078,C-080,C-081,C-084,C-085,C-086,C-087,C-088]   C-067, C-068, C-070, C-076, C-077, C-078, C-080, C-081, C-084, C-085, C-086, C-087, C-088,
L38 [C-089,C-096,C-097,C-107]   C-089, C-096, C-097, C-107, C-112. Nenhum é `hipotese_experimental` ou `conjectura_matematica`.
L40 [C-010]   (`research/migracao/auditorias/claims-lote1-2026-08-10.md` §3) corrigiu `C-010` de R3 para R2
L41 [C-010,C-011]   por *"664K primos numa configuração"*. A saída que o sustenta se intitula *"C-010, C-011,
L44 [C-010,C-011]   O corpo dos dossiês de `C-010` e `C-011` não foi lido: só o front matter.
L74 [C-078] `C-078`) como decisão do dono, sem abrir oportunidade. `OP-627` trata do mapeamento de

### research/oportunidades/OP-719-t-182-o-criterio-de-morte-testa-se-np-cm-transition-cpp-repr.md

sha256 (LF) 38891d7e111b65a60ac1b713000b6593d4818f2c16a84c21b8a27d087409751b · 3331 B · 2 linha(s) com hit · claims: C-011

L14 [C-011] # OP-719 — T-182: o criterio de morte testa se np_cm_transition.cpp reproduz os numeros de 15/mai, nao se K_crit depende de B; k=6 e impossivel por Hasse para p ate 10^7 nas duas classes e a contagem esperada em k=5 nao-ressonante e menor que 1, entao reproduzir 5/4 ou 4/3 nao separa transicao de exaustao amostral
L18 [C-011] Se `T-182` reexecutar `np_cm_transition.cpp` e medir `K_crit` em várias escalas de B, `K_crit`

### research/oportunidades/agrupamentos/OP-121-240-causas-raiz.md

sha256 (LF) 2170e7a51cc83ea6a6a5420b2661dbd87499da9260aa923f3265b944d2212d52 · 7468 B · 2 linha(s) com hit · claims: C-081, C-108

L34 [C-108] | 7 | `C-108` e proveniência de `E(X)` | `OP-126`, `OP-127`, `OP-128`, `OP-129` | uma tarefa de proveniência/gerador |
L40 [C-081] | 13 | `MED-C081`: regeneração, citação e proveniência | `OP-204`, `OP-205`, `OP-206`, `OP-209`, `OP-210` | uma revisão documental do MED |

### research/revisoes/RC-C-020-evidencia-declarada-e-uma-frase-nao-um-artefato.md

sha256 (LF) 2290545f40180e4617a5dc7b362fca54ba60d96435b64f6f0e37caba2a7dc1ce · 4792 B · 1 linha(s) com hit · claims: C-011

L22 [C-011] > *"3 frentes unificadas"* e passou a nomear `np_cm_transition.cpp` (comando no cabecalho do

### research/revisoes/RC-C-041-o-numero-esta-certo-e-o-script-citado-nao-o-produz.md

sha256 (LF) cb0d4ab138bcf5b0d2126b0669bdf730b5af18404af4962f8b69bd2eaac10a6f · 2810 B · 8 linha(s) com hit · claims: C-041

L2 [C-041] id: RC-C-041
L6 [C-041] alvo_entidade: C-041
L14 [C-041] # RC-C-041 — o numero esta certo e o script citado nao o produz
L18 [C-041] `C-041` afirma *"Nicolas: 0 violações em 50.8M primos"*, status `CONFIRMED`, evidência
L19 [C-041] `frente_a_nicolas.cpp`.
L25 [C-041] | `frente_a_nicolas.cpp` | `LIMIT = 10000000` (10^7) | ~620 mil | **sim** |
L34 [C-041] Este é o ponto que separa `C-041` de `C-043`: lá o número não se sustentava; aqui ele se
L57 [C-041] Por isso a severidade é `maior` e não `bloqueante`: `C-041` **pode** ser promovido assim que

### research/revisoes/RC-C-097-dois-enunciados-sob-um-unico-status-rigor-e-retratacao.md

sha256 (LF) 92038b871ee84389f65e9076f6f5575bd1f0899fc21777d6ebe94aa2c4ed016e · 6067 B · 20 linha(s) com hit · claims: C-095, C-096, C-097, C-098, C-099

L2 [C-097] id: RC-C-097
L6 [C-097] alvo_entidade: C-097
L14 [C-097] # RC-C-097 — dois enunciados sob um unico status, rigor e retratacao
L21 [C-095,C-096,C-097,C-098,C-099] > **resultado proprio**, por tres medicoes em `legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md`:
L29 [C-097] > **Passo 2 — a divisao.** Em `legacy/brain/REGISTRY.md`, `C-097` ficou com a equivalencia e a
L30 [C-097] > barreira recebeu **`C-112`** (`no_go`), `depende_de: C-097`. `C-097` **nao foi renumerado,
L35 [C-097] > SRGs cospectrais **de mesmos parametros** — medido em `research/entregas/T-011-c-097.md`.
L36 [C-097] > `C-112` nasce ja com o escopo corrigido. E `algebraic_hierarchy.py`, citado como evidencia
L40 [C-097] > O dossie `research/evidencias/brain/C-097/evidencia.md` foi atualizado no mesmo ato (enunciado,
L46 [C-097] > rigor que a sua propria evidencia sustenta (achado 2, `maior`). `C-097` continua `R2` e
L54 [C-097] `C-097` afirma, numa linha: *"Equivalência algébrica P_k = f(A, A^2, ..., A^k) **+**
L56 [C-095,C-096,C-097,C-098,C-099] `algebraic_hierarchy.py` e `TEOREMA_COMPLETUDE.md` §6, §8.
L65 [C-097] barreira cair — ou o inverso — não há como registrar isso: `C-097` teria de estar
L67 [C-097] *Menor conserto:* dividir em dois, preservando `C-097` para o primeiro enunciado, sem
L77 [C-097] Classificar `C-097` como `tese_argumentativa` foi o único tipo que acomoda dois enunciados —
L87 [C-095,C-096,C-097,C-098,C-099] **Não foi excluída, e é barata de excluir:** basta verificar em `TEOREMA_COMPLETUDE.md` §6 e
L95 [C-097] para duvidar da equivalência nem da barreira; `algebraic_hierarchy.py` existe e
L96 [C-095,C-096,C-097,C-098,C-099] `TEOREMA_COMPLETUDE.md` tem as seções citadas.
L98 [C-097] O defeito é de **granularidade do registro**, não de conteúdo. Isso importa: `C-097` não deve
L107 [C-097] 2. se for resultado próprio, `C-097` fica com a equivalência (`equivalencia`, com

### research/revisoes/RC-PROP-LINGUAGEM-ASERCAO-o-numero-que-sustenta-a-proposta-esta-errado-em-duas-direcoe.md

sha256 (LF) c1054693ef56de207b8f3c34adc9fb859fadcf5e998982988f37a342fc4073a5 · 11497 B · 4 linha(s) com hit · claims: C-011, C-074, C-078, C-108

L21 [C-074] teste já feito sobre `C-074`:
L148 [C-074] E é barato de testar onde a proposta já testou: o CSV do `C-074` tem **4819 bytes e 39 linhas**.
L193 [C-078,C-108]   `C-078` e `C-108` como fronteira. Nenhum dos três achados deste parecer contradiz a §10; o
L209 [C-011]    `np_cm_transition.cpp` na célula de `C-020` para fechar `RC-C-020`, e **recompilei e rodei**

### research/revisoes/RC-PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE-alega-isomorfismo-e-origem-da-np-dificuldade-generalizando-a.md

sha256 (LF) b0f6129d8090dc238b40e070af20c8b200a9efc8d6663b772685df6db9a943ba · 1681 B · 3 linha(s) com hit · claims: C-021

L2 [C-021] id: RC-PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE
L6 [C-021] alvo_entidade: PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE
L15 [C-021] # RC-PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE — alega isomorfismo e origem da NP-dificuldade generalizando ajuste numerico de escala pequena, sem nenhuma reducao formal entre os dois problemas

### research/revisoes/RC-PSQ-DESCOBERTA-PISO-PI2-2026-05-15-a-afirmacao-central-ja-foi-retratada-oficialmente-pelo-proje.md

sha256 (LF) 4354c12a7de32bdedd795739e0cef1c18dcb7da845bd373c8a1471c575c82bc8 · 1631 B · 1 linha(s) com hit · claims: C-032, C-034

L23 [C-032,C-034] **Bloqueante.** A afirmacao ja foi retratada oficialmente pelo projeto: `legacy/brain/.research/RETRACTIONS.md`, entrada `R-08` de 16/mai/2026, registra exatamente esse valor e essa claim (`C-034`, `dispersao_v2.cpp`), com a causa declarada — drift em ln(x) mais vies de confirmacao. O titulo do documento carrega a marca de retratado, mas o corpo inteiro segue apresentando a claim como estabelecida, inclusive nas secoes de significado teorico e implicacoes para RH.

### research/revisoes/RC-PSQ-PROVA-CK-OK-enuncia-como-teorema-provado-para-f-arbitraria-exatamente-a-.md

sha256 (LF) dd6cdec3a8846d0c894b080aa6421d9c7281f3dfcca691eaf368cc34e55db17f · 1798 B · 2 linha(s) com hit · claims: C-004

L15 [C-004] # RC-PSQ-PROVA-CK-OK — enuncia como Teorema Provado para f arbitraria exatamente a afirmacao que o proprio texto declara falsa e que o registro retratou em C-004 pela R-04
L23 [C-004] **Bloqueante, com contradicao frontal.** O aviso de topo restringe a propriedade a f igual a von Mangoldt e registra que `C_k = O(k)` e falso para funcoes arbitrarias, com contraexemplo. A caixa final generaliza para qualquer sequencia f — exatamente o que o proprio texto declara falso. As tres vias de demonstracao quebram no proprio texto, e a Via 3 conclui um bound mais forte que os dados do mesmo documento excedem. O registro do projeto ja retratou o enunciado: `C-004` esta `RETRACTED` pela `R-04`.

### research/revisoes/RC-PSQ-RH-C-K-SERIE-a-tabela-de-estabilidade-do-proprio-corpus-mostra-c-k-k-osci.md

sha256 (LF) 7ef22fd951ef275e6cc09782cc9f8a6cf8a7c4e0f43a37c8051f65c2fb00966e · 1865 B · 1 linha(s) com hit · claims: C-004

L23 [C-004] **Bloqueante.** A tabela de estabilidade de `PSQ-RESULTADO-CK-K11-ESTABILIDADE` mostra `C_k/k` variando de 0,703 a 1,496 **no mesmo k=3**, apenas mudando N de 20.000 para 50.000 — uma oscilacao de 2,1 vezes. Com esse ruido, os pontos usados aqui nao discriminam O(k), O(k log k) e O(k^1,4). O registro do projeto ja retratou o enunciado forte: `C-004` esta `RETRACTED` pela `R-04`.

### research/revisoes/RC-T-032-o-gatilho-declarado-nao-dispara-o-artefato-de-c-020-existe-n.md

sha256 (LF) 4f7a425f9d36e36ef8e5d9805227263373eb8860a6c9d4bed6b1718fe8a5e01d · 13320 B · 18 linha(s) com hit · claims: C-010, C-011, C-017, C-095, C-096, C-097, C-098, C-099, C-108, C-109

L19 [C-097] > `RC-C-020`, `RC-C-043` e `RC-C-097`, e nada aqui os altera.
L50 [C-011] | script | `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
L51 [C-011] | comando | no cabeçalho do próprio fonte: `g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm` |
L52 [C-010,C-011] | saída | `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`, cujo título é *"C-010, C-011, C-020: Transição NP × Ressonador CM"* e cujos Dados Técnicos declaram 664.579 primos até 10⁷, 21 primos ressonantes e 23 não-ressonantes, *"Programa Base: np_cm_transition.cpp (15s de execução)"* |
L90 [C-097] **3 — `substantivo`. O único gatilho plausível era `C-097`, e é o que a entrega
L93 [C-097] Medido: `algebraic_hierarchy.py` **não existe no repositório** — nenhuma ocorrência por
L96 [C-095,C-096,C-097,C-098,C-099] existe em parte: `obsidian/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` §6
L97 [C-097] (Teorema 2) e §8 (Teorema 4), com prova encerrada em ∎ — e `research/entregas/T-011-c-097.md`
L111 [C-095,C-096,C-097,C-098,C-099] A entrega nomeou o teste que a distinguiria: *"ler `TEOREMA_COMPLETUDE.md` §8 e verificar
L115 [C-096,C-097] ausente está escrita na própria seção: `C-096` e `C-097` não estão em tensão **na fonte**.
L117 [C-097] registrado em `RC-C-097` e `OP-009`.
L123 [C-097] A entrega declarou, corretamente, que não recebeu `RC-C-020`, `RC-C-043` e `RC-C-097` e que
L146 [C-011] `np_cm_transition.cpp` nem `auditoria_r_crivo.cpp`. Aceito o limite e ele não me salva nem
L156 [C-097] `propriedade.md`, com 0, 0 e 1 para `C-020`, `C-043` e `C-097`; digests de `REGISTRY.md` e
L163 [C-017,C-108,C-109]   `C-109`, `C-108` e `C-017` carregam localizador na mesma coluna separa "o campo não cabe"
L172 [C-097]   alegou: conferi que `research/evidencias/brain/C-097/evidencia.md` existe em disco e é
L198 [C-097] | 1 | tarefa: verificar em disco os três artefatos | **recusada** | a parte de existência foi executada nesta revisão (2 dos 3 existem; `algebraic_hierarchy.py` não). O que resta — rodar o script e declarar o que ele mede — já está escrito como menor conserto em `RC-C-020` achado 1 e em `T-009` (*"fechar exige rodar o script e declarar o que ele mede"*). Duplicata de item já em fila |
L199 [C-096,C-097] | 2 | oportunidade: anomalia `C-096`/`C-097` na mesma §8 | **recusada** | o teste que a própria proposta nomeou foi rodado (achado 4) e sai contra ela: a §8 declara a restrição. O que resta é `RC-C-097` e `OP-009`, já abertos |

### research/revisoes/RC-T-035-transcricao-verbatim-confere-nos-quatro-digests-a-fronteira-.md

sha256 (LF) d245299f60b867c42744760222abb88248208d82c76a6ae8ee10fb30a5794b97 · 10966 B · 3 linha(s) com hit · claims: C-072

L103 [C-072] (`C-072` ✅, 26/mai). Confirmei que a linha existe e diz isso. Mas `OP-053` e `OP-057` — ambas
L110 [C-072] Passos" no futuro que o original escreveu. Se `C-072` estivesse errado, a ação da entrega seria a
L113 [C-072] *Menor conserto:* uma cláusula na §5 — "o REGISTRY declara `C-072` confirmado; `OP-053`/`OP-057`

### research/revisoes/RC-T-036-portao-de-precedencia-declara-retractions-varrida-e-nao-busc.md

sha256 (LF) 7beb64f835637b1afb3233a836303124b180802e79263551d045e2643a5a5097 · 12949 B · 10 linha(s) com hit · claims: C-003, C-004, C-082, C-091

L52 [C-091] > "**nenhuma retratacao toca a linha:** buscado `multinomial`, `P-007`, `C-091..C-094`,
L59 [C-004]                 Red team: beta=1.38 -> O(k^{1.4}), depois k log k | C-004
L60 [C-004]     linha  92 | C-004 | ~~C_k = O(k) (bound linear forte)~~ | [X] R-04 | mai
L70 [C-091] termos — `multinomial`, `P-007`, `C-091..C-094`, `Kummer` — que **não incluem `C_k`**, o único
L74 [C-003,C-004] **Não afirmo contradição matemática, e medi para não afirmar.** O `C_k` de `C-003`/`C-004` é a
L84 [C-082]    `C-082` … OUTRA quantidade … Mesmo simbolo, objeto distinto"*. Registrou `M_k`. **Não
L94 [C-091] portão que diz *"a presenca de `C-091` + `P-007` ja decidiu a questao"* e não recebe ponteiro
L101 [C-003,C-004] colisão junto da primeira, no mesmo formato: *"`C_k` em `C-003`/`C-004`/`R-04` (fronteira
L145 [C-082] `M_k`/`C-082` relevante o bastante para registrar. O padrão é dele; falhou contra o próprio
L173 [C-091]   material e bem argumentada: o corpo reata `C-091` (30/mai) e o cabeçalho o data de agosto,

### research/revisoes/RC-T-042-a-entrega-mede-a-circularidade-corretamente-mas-nao-confront.md

sha256 (LF) d6eadb199b906dc4905a8daa8584c2acb00a58240a173f031bd3076c298bb316 · 13224 B · 4 linha(s) com hit · claims: C-109

L24 [C-109] unico e fixo; que o objeto e simbolo a simbolo o $V_q(x)$ da linha 27 de `theorem1_proof.md`; que
L104 [C-109] - `theorem1_proof.md`: 159 linhas dos dois lados, **identicos**;
L149 [C-109]   que `C-109` seja original, ou que a identificacao `fronteira3` = `F-03` valha. **Nenhuma
L203 [C-109] substituta, e nao decidi nenhum status de `C-109`, `F-03`, `F-04` ou da rota do `fronteira3`.

### research/revisoes/RC-T-043-as-tres-frentes-de-t-043-reproduzem-integralmente-sob-execuc.md

sha256 (LF) 499c9f7d9c62cef0cac653a67cceed4d459a4d45f056f49eff6ba1bbad0c25e2 · 12398 B · 13 linha(s) com hit · claims: C-018, C-081, C-108

L25 [C-108] | que o off-by-one de fronteira esta **dentro do programa** de `MED-C108`, nao na transcricao | reconstroi as 9 escalas nos dois cortes; 3 linhas discriminam, 2 casam com o corte errado e a de `10^6` com o correto | a inferencia e **indireta** — a entrega declara isso em §5, e a declaracao esta correta |
L28 [C-108] | que as 3 conclusoes de `MED-C108` sobrevivem | 9 escalas reconstruidas; `1.0818`, o pico em `5*10^4` e a nao-monotonicidade intactos | nenhuma |
L29 [C-108] | nao promover, nao retratar, nao classificar `C-108` | cumprido no texto | nenhuma |
L48 [C-108] com `p ≤ 20000`."** A linha `20 000` de `MED-C108:54` tem seis celulas: `E`, `π(X)`, `X/lnX`,
L94 [C-108] **(R1) `MED-C108` esta certo e a reconstrucao e que adota outra convencao.** Se a convencao
L104 [C-108] **(R3) Lista de primos ou curva diferente.** `MED-C108:47` declara `78.495 = π(10^6) − 3` com
L110 [C-108] `MED-C108` — **zero ocorrencias**. A unica publicacao anterior em `10^5` e `REV-T-033` §2.3, e ela
L166 [C-108] - os 8 numeros que a linha 110 atribui a `verify_r09_wall_resultado.md`: **0 ocorrencias cada**,
L168 [C-108] - `MED-C108` e `razao-ate-1e6` no `REGISTRY`: **0 ocorrencias** em 31 434 bytes;
L169 [C-081] - `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md` no `REGISTRY`: **2** ocorrencias
L170 [C-108]   (linhas 30 e 130). A convencao de citacao existe e nao foi aplicada a `C-108`;
L171 [C-018] - a linha 106 registra `C-018` como *"Sato-Tate CM d=-3 ... NÃO uniforme"*, confirmando a colisao
L205 [C-108]   existe porque o programa de `MED-C108` nao esta no repositorio e a causa so pode ser inferida.

### research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md

sha256 (LF) 7361d9ad7bcbe4d7ce6ee6b2bbcba3f99687f29f17ec3e1a18e0fb9ba8d51a0e · 16696 B · 2 linha(s) com hit · claims: C-010, C-019, C-032, C-106, C-107

L56 [C-010,C-019,C-106,C-107] > `- **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), **C-106, C-107** …`
L97 [C-032] **crase** em torno de `dispersao_v2.cpp`, e `R-01` por **campo de evidencia ausente contra `—`**.

### research/revisoes/RC-T-049-a-entrega-le-a-celula-evidencia-da-linha-101-como-suporte-do.md

sha256 (LF) 678efa021fd6368ceb4b496a8bb28425d20f1a7aa440dcd082c1f9d8fe9b96b8 · 13533 B · 3 linha(s) com hit · claims: C-004, C-034, C-046

L59 [C-004] | 92 (`C-004`) | `❌ R-04` | `Red team: β=1.38, depois k log k` |
L61 [C-034] | 153 (`C-034`) | `❌ R-08` | `Drift ln(x) + confirmation bias` |
L62 [C-046] | 168 (`C-046`) | `❌ R-03` | `π-li dominado por zeros` |

### research/revisoes/RC-T-049-r2-o-conserto-derruba-o-bloqueio-do-achado-1-e-as-80-72-8-confe.md

sha256 (LF) 7625b4b63cc252e433aa0260f93d6f3846135cdf2d0944b0d9f9a77961d49467 · 16546 B · 17 linha(s) com hit · claims: C-004, C-034, C-046, C-081, C-082, C-097, C-101, C-108, C-109, C-111

L32 [C-004,C-034,C-046] | as 8 não-aprovadas são 92 `C-004`, 100 `C-012`, 101 `C-013`, 154 `C-034`, 169 `C-046`, 208 `C-092`, 209 `C-093`, 210 `C-094` | **confere**, ID e número de linha |
L36 [C-081] | `C-081` (linha 130), sob `✅`, diz `⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por OP-105**` | **confere**, verbatim |
L37 [C-109] | `C-109` (linha 155) traz `⚠️` dentro da célula `Claim` e tem `Status` real `✅` | **confere** |
L93 [C-034,C-046] 19/ago, `C-034` estava na linha **153** e `C-046` na **168**; no de 27/ago estão em **154** e
L114 [C-046,C-101,C-108,C-109,C-111] `A6` afirma que as células `Claim` de `C-046`, `C-101`, `C-108`, `C-109` e `C-111` contêm
L123 [C-082] | 131 | `C-082` | `Cand_k` | `✅` |
L124 [C-046] | 169 | `C-046` | `π-li` | `❌ R-03` |
L127 [C-046] `|π-li|`. `A6` nomeia `C-046` mas escreve o padrão como `\|\pi-li\|`, que não é o que está no
L128 [C-082] arquivo; e **não nomeia `C-082`**, que é justamente a linha que inverteu a minha contagem.
L137 [C-082] **Menor conserto:** acrescentar `C-082` (linha 131) à lista de `A6`, trocar `\|\pi-li\|` por
L172 [C-034]   repositório, e o resultado é o previsto: em `425706c1` (18/ago) `C-034` está na linha **153**
L173 [C-046]   e `C-046` na **168**; em `fe76a62d` (21/ago) estão em **154** e **169**. A linha inserida é
L174 [C-097]   `C-112` (*Barreira espectral (no_go)*), nascida em 21/ago da divisão de `C-097` pedida pelo
L175 [C-097]   achado 1 de `RC-C-097`, e ela entra na linha 142 — **entre a 101 e a 153**, exatamente onde
L221 [C-082]    Células `Claim` carregam barra vertical **crua** — `|Cand_k|` na linha 131 (`C-082`) e
L222 [C-046]    `|π-li|` na 169 (`C-046`) —, e não só a `\|` escapada que `A6` nomeia. Medido por
L245 [C-082] 2. em `A6`: acrescentar `C-082` (linha 131), corrigir `\|\pi-li\|` para `|π-li|` cru, e trocar

### research/revisoes/RC-T-051-transcricao-22-22-verbatim-e-digests-reproduzem-e-o-criterio.md

sha256 (LF) 4d96937f65970477d6308949fa8cf61afb7b3b663e224421433585a901d17ba1 · 13215 B · 2 linha(s) com hit · claims: C-075, C-097

L172 [C-075]   nenhum valor numerico tem procedencia conferida, que transcrever nao e descobrir, que `C-075` ja
L173 [C-097]   cobre a linha, e que `C-097` nao sustenta nada aqui. Conclusao **abaixo** da evidencia, que e o

### research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md

sha256 (LF) ff3c70c1864273ad6ade2c777659d84110d952403872ee2b40abd2f4c64810ed · 19102 B · 25 linha(s) com hit · claims: C-076, C-078, C-081

L39 [C-078] `RETRACTIONS.md` e `REGISTRY.md` §3, append-only, citando `C-078` como origem real do
L44 [C-081] **O que a entrega de fato mediu.** Compilou `omega-paley-exato.c` e rodou os dois modos
L47 [C-081] itens do escopo, e registrou 3 anomalias na própria `MED-C081` mais 5 propostas.
L63 [C-081] complexity_analysis.js: 97 linhas, 0 ocorrencias de "1.17", amostra linha 85 = 8 primos
L64 [C-078,C-081] pattern_search.js: amostra linha 147 = 5 primos, linha p=13 imprime 1.170
L68 [C-081] ela levanta contra `MED-C081` estão as três corretas: o cross-check é **21/21 e não 26/26**
L69 [C-081] (rodei), `p=1373` vale **1,937782 → 1,9378** e não `1,9380` (a §5 de `MED-C081` está
L90 [C-081]   `MED-C081` §6: passo 1 `ω(P_p) ≥ n(p)`, passo 2 **Graham–Ringrose (1990)**,
L98 [C-081] > cadeia **como leitura** de `MED-C081` §6 (…) e não como medição minha."*
L100 [C-081] E `MED-C081` §6, a montante, sustenta o passo 2 com uma frase única — *"Citação conferida
L121 [C-081] E há o agravante que fecha o círculo: **o defeito que `C-081` está sendo retratado por
L137 [C-078,C-081] ### Achado 2 — `maior` — a atribuição do `1,17` a `pattern_search.js` não é excluível pelo repositório
L141 [C-078,C-081] > *"o `1,17` é da tabela P7 de `pattern_search.js` — evidência de `C-078` —, que executada
L146 [C-081] apoia o outro lado do argumento — *"complexity_analysis.js não produz o número"* — numa
L149 [C-081] `C-081` é de **24/mai/2026**. Medi o histórico: ambos os `.js` legados entraram no controle
L155 [C-081] A explicação rival barata — *uma versão anterior de `complexity_analysis.js` imprimia a
L204 [C-081] §9 de `MED-C081`, que já publica as 116 linhas.
L210 [C-081] `complexity_analysis.js`, e a célula `C-081` está certa sobre a sua própria época; o que
L217 [C-078,C-081] Ela **sobrevive** contra a atribuição a `pattern_search.js`, porque o repositório não
L235 [C-081]   `complexity_analysis.js` não produz `1.17` (0 ocorrências em 97 linhas, 8 primos), a
L237 [C-081] - **As três anomalias levantadas contra `MED-C081`** — as três procedem, e as três eu
L242 [C-076,C-078] - **A disciplina de escopo.** Nada foi escrito em superfície canônica; `C-076` e `C-078`
L289 [C-081] | `OP-204` | `MED-C081` §2 declara `26/26` no cross-check; o comando do proprio documento da `21` | `revisor-integrador` |
L290 [C-081] | `OP-205` | `MED-C081` escreve `1,9380` (§5) e `1,9378` (§9) para `p=1373`; o exato e `1,937782` | `revisor-integrador` |
L299 [C-081] | `OP-209` | `MED-C081` §6 sustenta o passo Graham-Ringrose sem marcador de profundidade | 1 | `revisor-integrador` |

### research/revisoes/RC-T-052-o-conserto-de-rotulo-de-op-334-esta-correto-e-completo-nas-d.md

sha256 (LF) 7eaba9aea1f8fd8724bbf49a418c8394a80ce223debb1c2bdb5c1fcf8a481612 · 13028 B · 1 linha(s) com hit · claims: C-081

L193 [C-081] - `OP-209` (marcador de profundidade ausente em `MED-C081` §6), `OP-203` (`R-14` em disputa),

### research/revisoes/RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md

sha256 (LF) 455669d215f3acd8b7caedf305acc08ff993b4b76dd41a80d0c81e561e921f0a · 7953 B · 4 linha(s) com hit · claims: C-078, C-081

L14 [C-081] # RC-T-052 — o texto proposto para a celula de C-081 declara a amostra de 116 primos e reporta sobre ela dois numeros que sao da amostra de 95: a substituicao reintroduz em superficie canonica a migracao de escopo que a propria retratacao declara como causa unica
L52 [C-081] A §6 propõe para o campo `Claim` de `C-081`:
L75 [C-081]    certo (*"Amostra declarada por C-081 (95 primos)"*), mas o campo `Claim` é o que vai para
L102 [C-078,C-081] errado. **Construí e ela morre:** `pattern_search.js` calcula `omega0` por `maxClique(adj,p)`

### research/revisoes/RC-T-053-o-veredito-inconclusivo-repousa-numa-ambiguidade-que-a-propr.md

sha256 (LF) 308823f9087b08c2c42e02ab5859fd70bfeacecbbe8ba202003a6de7ea21834e · 17496 B · 1 linha(s) com hit · claims: C-074

L230 [C-074]   simbolo, com `C-074` por Somas de Jacobi);

### research/revisoes/RC-T-053-r2-a-reentrega-desobedeceu-a-letra-da-devolucao-000016-e-estava.md

sha256 (LF) 5e25fa2580be2f75c515701684bd436b72713898b4c91ce508edd27e2795c542 · 10704 B · 1 linha(s) com hit · claims: C-074

L148 [C-074]   sinal num bundle congelado nao e evidencia"*. `C-074` esta registrada como colisao de

### research/revisoes/RC-T-055-o-unico-exemplo-concreto-de-falsificador-executado-de-t-055-.md

sha256 (LF) ad7b5e469650b81d58b048484a887d8412c8bd359f945c73cab5d6d92b80c4be · 17559 B · 27 linha(s) com hit · claims: C-021, C-040, C-045, C-050, C-051, C-076, C-078, C-081, C-090, C-091, C-100, C-106, C-108, C-109, C-111

L40 [C-081] | *"consistente com"* só em `C-081` | `grep -inE 'consistente[s]? com' $R` | **1 linha, `C-081`** — confere |
L42 [C-109] | `C-109` nomeia consumidores | `grep -E '^\| *C-109' $R` | **confere** — `theorem1_proof.md`, `Cor. 1/2/3`, `exp04_parseval_identity.js`, `Fiorilli–Martin arXiv 2008.05837`, `literatura_17.md` |
L43 [C-051] | `C-043` × `C-051` (anomalia A7.1) | `grep -nE 'C-051\|R-07' $R` | **confere** — ambas ✅, `R-07` retrata GUE citando `C-051` |
L44 [C-076] | `C-076` *(condicional)* (anomalia A7.2) | `grep -E '^\| *C-076' $R` | **confere** — verbatim, sem condição nomeada |
L107 [C-050] 174:| C-050 | Bacias compostas seguem Poisson × S₂ | ✅ | Artigo 799 linhas | mai |
L110 [C-106] (`C-106` também casa, em *"Assinatura CM de Hecke/Eisenstein"* — nome de objeto, não rótulo; a
L117 [C-050] | rótulo **textual**, gate satisfeito como escrito | `C-020` (*governa*), `C-043` (*assinatura*), `C-050` (*seguem*) | grep acima |
L118 [C-045] | rótulo textual limítrofe | `C-045` (*"validadas sem violações"*) | leitura |
L119 [C-021,C-040,C-078] | entram só por **inferência** sobre o que o número significa | `C-013`, `C-021`, `C-040`, `C-078` | leitura |
L121 [C-040] `C-040` é o caso agudo. Sua linha inteira é
L122 [C-040] `| C-040 | θ_Riemann(ψ-x) ≈ 0.503 (M₂, 5 décadas) | ✅ | termometro_m2.cpp | mai |`: **nenhuma**
L124 [C-040] cujo sentido é a proximidade de 1/2"*. E é justamente `C-040` que a §8 escolhe como a linha que
L126 [C-040,C-050] morte 1 … e `C-040` sustenta isso sozinha"*. Ao mesmo tempo a §8 lista `C-050` entre *"as mais
L127 [C-050] discutíveis"* — e `C-050` é uma das três que o grep recupera sem julgamento nenhum.
L134 [C-081] gate, o passivo além de `C-081`/`C-093` é **3**, não 8; o critério de morte 1 continua não
L138 [C-050] inferência* (5) — e reancorar a frase da §8 em `C-020`/`C-043`/`C-050`. O total 10 continua
L176 [C-050] Mas o grep do achado 2 recupera `C-020`, `C-043` e `C-050` com três palavras que a **própria §4**
L196 [C-040] nenhuma, e a coluna Evidência das linhas de maio traz `termometro_m2.cpp`, `Compilação de
L219 [C-050,C-081]   da entrega: 3 linhas (`C-020`, `C-043`, `C-050`) além de `C-081`/`C-093`, por grep
L221 [C-109] - **o critério de morte 2.** `C-109` passa, e passa com folga: seis consumidores nomeados na
L222 [C-090,C-091]   própria linha, conferidos verbatim. Também confirmei as cinco contraprovas (`C-090`, `C-091`,
L223 [C-100,C-108,C-111]   `C-100`, `C-108`, `C-111`) como linhas que nomeiam destino. O teste não reprova claim sadio;
L225 [C-081]   verbatim, `grep 'lema'` = 0, `consistente com` só em `C-081`: **tudo confere**. Nenhum número
L227 [C-051,C-076] - **as três anomalias da §7.** A7.1 (`C-043` × `C-051`) e A7.2 (`C-076` condicional) são reais e
L235 [C-081]   não corrigiu `C-081`/`C-093`, não promoveu claim, não citou `AGENTS.md` verbatim. As quatro
L248 [C-051] - `OP-177` — `C-043` × `C-051`: assinatura GUE confirmada contra não-GUE confirmada, ambas ativas;
L249 [C-076] - `OP-178` — `C-076` marcado *(condicional)* sem nomear a condição;

### research/revisoes/RC-T-066-o-6-8-nao-sobrevive-as-proprias-exclusoes-da-entrega-c-040-e.md

sha256 (LF) acae79173e007405e591db21f3a766410f4c5d8d3309b639f6bccbccfefe9ba1 · 17915 B · 32 linha(s) com hit · claims: C-021, C-040, C-045, C-050, C-078, C-081

L14 [C-040,C-078] # RC-T-066 — o 6/8 nao sobrevive as proprias exclusoes da entrega: C-040 e C-078 caem por (a) e (c) aplicadas como a secao 5.5 as aplicou, e a contagem volta ao intervalo de sucesso
L27 [C-050]    `complexidade_np_bacias_crt/`; o artigo de `C-050` tem **798** linhas visíveis e termina
L48 [C-040] ### Achado 1 — `bloqueante` — `C-040` conta como consumidor uma exibição do próprio dado, que a exclusão (a) da entrega recusa
L50 [C-040] **O que a entrega afirma** (§5 tabela, linha 4; §5.4): o consumidor de `C-040` (`θ_Riemann ≈
L77 [C-040] *"a passagem que dá consumidor a `C-043` **e a `C-040`**"* — e eu confirmei a linha: *"6
L78 [C-040] equivalências validadas: **θ_Riemann ≈ 0.503**, …, **R_crivo GUE**, …"*. Ou seja, `C-040` e
L80 [C-045] `C-045`. A entrega chamou essa forma, para `C-043`, de *"consumo raso"* — razão 2 da §5.5,
L81 [C-045] porque `C-045` é ela própria uma das linhas **sem** consumidor. O mesmo argumento, palavra
L82 [C-040] por palavra, vale para `C-040`, e não foi aplicado a ele.
L87 [C-040] **Menor conserto:** rebaixar `C-040` a ⚠️ com o passo nomeado, como a §5.5 já faz com
L91 [C-078] ### Achado 2 — `bloqueante` — o único consumidor de `C-078` é uma passagem de errata, e a exclusão (c) a recusa
L93 [C-078] **O que a entrega afirma** (§5 tabela, linha 8; §5.8): o consumidor de `C-078` é
L94 [C-081] `REGISTRY.md:130`, linha de `C-081`, citada verbatim como *"O 1.17 vem da tabela P7 de
L95 [C-078,C-081] `pattern_search.js` (evidência de C-078)"*, marcada ✅/✅ e descrita como *"escrito dentro do
L99 [C-081] `C-081`: ela vive **dentro do bloco de errata** dessa linha, aberto por
L102 [C-081] rótulo é *"falso por citação"*, e que a fonte é `MED-C081-omega-exato-ate-1493.md`. A citação
L112 [C-081] 2. **o consumidor é um claim em retratação pendente cujo número não regenera.** Se `C-081`
L113 [C-078]    consumiu o dado de `C-078` e o resultado desse consumo está sendo retratado, chamar isso
L115 [C-078]    utilização documentada de `C-078` é a que a errata está desfazendo.
L120 [C-078] `C-078` sob a exclusão (c) tal como a §5.5 a aplicou. Se a decisão for que errata **conta**
L124 [C-050] ### Achado 3 — `maior` — `C-050`, declarado "o caso mais limpo dos seis", é consumo **planejado**, não consumo existente
L156 [C-040,C-050,C-078] Medido: `C-040` (Achado 1), `C-078` (Achado 2) e `C-050` (Achado 3) são contestáveis pelos
L172 [C-040,C-078]   frágil (§5.5, razões 2 e 3) e **não** foram invocadas contra `C-040` e `C-078`, que caem
L174 [C-040] - `C-040` e `C-043` compartilham literalmente a mesma passagem de suporte
L186 [C-040,C-078] Para excluir a rival seria preciso mostrar que `C-040` e `C-078` passam por K2 sob a **mesma**
L203 [C-050]   de F-03; **798** linhas e último byte `0a` no artigo de `C-050`; **0** `cite` da chave
L206 [C-045] - **os dois negativos (`C-020`, `C-045`) são medidos, não "não encontrados".** O controle de
L210 [C-021] - **`C-021`.** O consumidor é uso a jusante em sentido estrito — `LOG_DE_PESQUISA.md:291`
L221 [C-021]   "por inferência" cai de 4/4 para 2/4 (`C-013`, `C-021`), e o contraste que a §6 afirma
L242 [C-050] (799 × 798 em `C-050`), `OP-304` (documento base de `C-013` sem `0.894`), `OP-305` (F-03 com
L244 [C-045] para carimbar pré-registro), `OP-308` (`C-045` hospedada em F-05 e produzida em F-04). Todas
L271 [C-040,C-078]    passagem — e então `C-040` e `C-078` caem, como `C-043` caiu —, ou não valem — e então

### research/revisoes/RC-T-074-negativo-de-t-074-sobrevive-a-reproducao-bit-identica-e-a-du.md

sha256 (LF) 9e0a0f70d14bf56b96a932fe9da269ea83b4e0de22da97da8d2bf9106b26b9dc · 12050 B · 1 linha(s) com hit · claims: C-074

L128 [C-074] Fórmulas de somas de Jacobi (o vizinho `C-074`) são notoriamente sensíveis a isso. Duas

### research/revisoes/RC-T-075-a-secao-4-conta-203-confirmacoes-onde-o-insumo-congelado-tem.md

sha256 (LF) df3d17bf78a69c2586b599d622804fd81ad082c39cb9d33606d4afd2acde401a · 16579 B · 2 linha(s) com hit · claims: C-074

L19 [C-074] de `c4(Gamma_e)` ou sao algebricamente redutiveis a `c4(P_p)` de `C-074`, ou sao objeto
L225 [C-074] 7. **O papel foi respeitado nas linhas duras.** Nao promoveu claim, nao reclassificou `C-074`,

### research/revisoes/RC-T-079-o-merito-do-item-7-se-sustenta-dois-menores-a-profundidade-d.md

sha256 (LF) eba9aec5b809d77c3a6111307a27e175b95f3814ff52c9c0b237be8a389d322d · 13417 B · 1 linha(s) com hit · claims: C-100

L48 [C-100] | criterio de morte, ramo 1 (atribuicao sem ressalva) | 19 ocorrencias de `Erd` na entidade; **nenhuma** e atribuicao nua — todas caem em bloco verbatim, na §4 (onde a ressalva abre a secao), em limitacao, ou em `C-100`, que e outro objeto |

### research/revisoes/RC-T-080-a-ausencia-de-omega-e-afirmada-sobre-os-tres-documentos-com-.md

sha256 (LF) ce15d67ed5243f95d0ef93e040e7ed0a78428a36e7f7016c11f91640222e9708 · 21597 B · 1 linha(s) com hit · claims: C-081

L303 [C-081]    `C-081` como se respondesse a pergunta desta tarefa, e diz por quê. A distinção entre autor

### research/revisoes/RC-T-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde.md

sha256 (LF) 08e2282216b73590b8e2866dd131acb0ec84772e47b341c31c74e75ac935c72c · 22917 B · 1 linha(s) com hit · claims: C-081

L34 [C-081]    (`…-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md`) já é o precedente em

### research/revisoes/RC-T-095-entrega-sobrevive-a-recontagem-independente-em-21-primos-e-a.md

sha256 (LF) e3386ecf578b77855423edeecac74c84a0891231585d9511b529289231098f87 · 16115 B · 2 linha(s) com hit · claims: C-075

L24 [C-075] de grafias de `c_4`, §3 conflito do gate, §4 leitura de `C-075` — foram escritas por mim. Para
L167 [C-075] - **`C-075`.** Com o **meu** `T_5` e a **minha** contagem: **39/39**.

### research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md

sha256 (LF) 82b9a33c684f0391b3682f8b0b476a2dd178a5a2f55b1238d25bc37fedf8a089 · 16877 B · 8 linha(s) com hit · claims: C-074

L15 [C-074] # RC-T-126 — o veredito plan_found do harness e invariante ao conteudo: trocando a forma fechada por uma falsa o motor devolve plan_found identico, 3 passos, toca_conjectural falso e auditor verificado — logo o par caso/controle nao da conteudo nenhum ao claim, e essa afirmacao ja foi escrita no dossie canonico de C-074
L19 [C-074] `T-126` prometeu quatro coisas: (i) levar o dossiê de `C-074` de 4 seções às 7 do
L25 [C-074] (`grep -n '^## ' research/evidencias/brain/C-074/evidencia.md`), `compare-claim --claim C-074`
L68 [C-074] `research/evidencias/brain/C-074/evidencia.md`, seção `Controles e ground truth` — não apenas na
L72 [C-074] *"o harness confirma que a rota declarada de `T-095` até `C-074` é uma cadeia bem formada de 3
L142 [C-074] | `research/evidencias/brain/C-074/evidencia.md` | é o objeto que a tarefa edita |
L168 [C-074] sendo a perna (1) `c5_frobenius_verify.js` em 147 primos, que o próprio dossiê declara **não
L221 [C-074] Nenhum dos seis achados atinge o dossiê como registro de `C-074`. Todos atingem uma coisa só: o

### research/revisoes/RC-T-127-os-artefatos-que-a-entrega-declara-ausentes-do-disco-estao-n.md

sha256 (LF) 23b8050350195d94c738b95f65355c8e3a9217a4adc5ee0cbb63db5d746f8133 · 16730 B · 3 linha(s) com hit · claims: C-095, C-096, C-097, C-098, C-099

L111 [C-095,C-096,C-097,C-098,C-099] `TEOREMA_COMPLETUDE.md`, citado pela celula de C-112 (linha 142, *"§8, Teorema 4, Limite
L116 [C-095,C-096,C-097,C-098,C-099]   legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md
L271 [C-095,C-096,C-097,C-098,C-099] (`CONJECTURA_REPULSAO_FORMAL.md`, `TEOREMA_COMPLETUDE.md`) e a observacao de que **o metodo de

### research/revisoes/RC-T-128-a-guarda-pos-escrita-nunca-dispara-validateresearch-retorna-.md

sha256 (LF) 14b598a6559144f2dadd87462ed4b44ab207ab2e7aea2a32c809cb6ef5279155 · 12311 B · 8 linha(s) com hit · claims: C-070, C-073, C-074, C-080

L87 [C-073] portão 2 por uma execução ad-hoc em produção (`C-073`). Essa execução **é verdadeira** — eu a
L100 [C-070,C-080] `C-070..C-080` **não** seria visto pelo portão.
L160 [C-073] - **o portão 2 funciona em produção.** Rodei `promote --entidade C-073 --ator agente-3 --seco true` e
L161 [C-073]   recebi `[DOSSIE_DIVERGE] C-073 diverge do legado ... enunciado legado diverge`. O portão existe e
L166 [C-074] - **a reescrita por célula na linha exata é correta.** Conferi contra a linha real de `C-074`
L173 [C-074] - **nenhuma entidade de produção foi promovida.** `C-074` segue `preparada` em `propriedade.md:110`,
L203 [C-074] primeira promoção real do repositório, sobre `C-074` — foi criada por esse efeito**, e o critério de
L206 [C-074] morto. Promover `C-074` hoje escreveria a fase `migrada` sem que ninguém confira se as regras plenas

### research/revisoes/RC-T-128-r2-promote-nao-promove-nada-no-repositorio-real-a-guarda-pos-es.md

sha256 (LF) 17b005d62b365924f9daf1b813ea8af4c9f0e547aed4faf5b33c631ccfe116cf · 8376 B · 2 linha(s) com hit · claims: C-074

L136 [C-074] Consequência a nomear, sem oportunidade nova: **`T-132` (promover `C-074`) vai cair em
L138 [C-074] achado sobre `C-074`.

### research/revisoes/RC-T-134-os-dois-unicos-resultados-empiricos-da-entrega-nao-tem-caso-.md

sha256 (LF) c8d135981742362ba1b1d20521ca9874d2af3275a30091364dd9a5bcbe836f4c · 11766 B · 22 linha(s) com hit · claims: C-074, C-075, C-078, C-081, C-082

L15 [C-074,C-081] # RC-T-134 — os dois unicos resultados empiricos da entrega nao tem caso.json em lugar nenhum, e o no_verified_path de C-081 nao exclui a explicacao rival mais barata — a mesma construcao que RC-T-126 achou no controle de C-074
L19 [C-075,C-081,C-082] **O que a tarefa prometeu:** oito vereditos (`C-075` a `C-082`), `C-081` primeiro como controle
L25 [C-074,C-081] fechada de `C-074` por `[p² − 999p + 7 + 13a²]/1000` e obtendo `plan_found` idêntico; (ii) `C-081`
L26 [C-081] com corpus citado em `MED-C081`, devolvendo `no_verified_path` / `frontier_exhausted`. Faixa
L49 [C-081] de alcance largo — *"o veredito é invariante ao conteúdo"* e *"a rota de `C-081` não fecha"* — e
L53 [C-081] Agrava que a §4 fecha com *"confira em `MED-C081`"*: o convite a conferir aponta para a fonte
L57 [C-074,C-081] **Menor conserto:** anexar `outbox/tabelas/caso-C-081.json` e `outbox/tabelas/caso-C-074-falso.json`
L61 [C-074,C-081] ### 2. `bloqueante` — a explicação rival do `no_verified_path` de `C-081` é exatamente o defeito que `RC-T-126` achou no controle de `C-074`, e a entrega não a exclui
L66 [C-081] ### 3. `maior` — uma das três citações de `C-081` não diz o que a asserção ao lado dela afirma, e a §5 declara cinco citações onde a entrega mostra três
L72 [C-081] sed -n '23,25p' research/evidencias/externas/MED-C081-omega-exato-ate-1493.md
L73 [C-081] grep -n "1,5512" research/evidencias/externas/MED-C081-omega-exato-ate-1493.md   # 99:
L78 [C-078,C-081] localiza o 1,17 no padrão P7 de `C-078`, `L68` diz que `complexity_analysis.js` nunca imprime 1,17,
L82 [C-081] `C-081` deu `no_verified_path`. Mas a §5 afirma *"(b) NÃO DISPAROU. As **5** citações de `C-081`
L108 [C-081] **A rival mais barata para `C-081 → no_verified_path` não é *"o claim não tem rota"*, é *"o conjunto
L113 [C-074] `C-074` removeu o terceiro método, o único que declarava o critério, e que ali o `no_verified_path`
L125 [C-081] o método que carrega o critério produz `frontier_exhausted` sem que nada sobre `C-081` tenha sido
L135 [C-081] `C-081` tem rota. Estou afirmando que as duas leituras produzem a mesma saída e a entrega não traz
L152 [C-081]   o veredito é invariante ao conteúdo, `plan_found` em `C-081` também seria obtível, e o ramo nunca
L154 [C-081] - **O ramo (c) não disparou.** Li a entrega inteira: nenhum claim é declarado falso, `C-081` segue
L157 [C-081] - **Duas das três citações de `C-081` conferem exatamente** (`L61`, `L68`, `L84–L85`), verificadas
L160 [C-081] Isto invalida **em parte**, não no todo: cai o que a entrega afirma sobre `C-081` (achados 1, 2 e 3)
L190 [C-081] teria pegado o achado 3 desta revisão: `L23–L25` existem em `MED-C081`, então a nova guarda passaria

### research/revisoes/RC-T-135-o-numero-de-citacoes-conferidas-descreve-o-caso-json-nao-o-c.md

sha256 (LF) 3fcda78c76a8eee25f1dac6014e2adce8e1894dc17e664c5a3b82575dc3a499e · 16213 B · 6 linha(s) com hit · claims: C-074, C-081

L135 [C-074] (`C-074`) · `plan_found` · `citacoes 3 conferida(s)` · 0"* — não tem artefato em lugar nenhum:
L142 [C-074] Não existe `caso.json` de `C-074` no repositório, e o teste de `research/testes/operacao.test.js`
L151 [C-074] `citacoes 3 conferida(s)`. O que fica sem lastro é a afirmação específica sobre `C-074`, não a
L157 [C-074,C-081] find . -name "c074-caso.json" -o -name "c081-caso.json"   # nada
L160 [C-074] **Menor conserto:** anexar `outbox/tabelas/caso-C-074.json` (a outbox já permite
L242 [C-081]   `RC-T-134` achado 3, onde uma citação de `C-081` tinha âncora falsa;

### research/revisoes/RC-T-138-citacao-sem-intervalo-de-linhas-desliga-a-camada-1-sem-deixa.md

sha256 (LF) bcbcdb17faba68752bcbdb6520a4fc2cd7739eeb0123e8e22b9e8ac8f1b55db5 · 12981 B · 8 linha(s) com hit · claims: C-074, C-081

L21 [C-074] descrita como a que *"pega exatamente o erro que derrubou o dossiê de `C-074`"* — fórmula
L120 [C-074,C-081] legítimo. O ramo não disparou contra `c074-caso.json` e `c081-caso.json` porque nenhum dos dois
L145 [C-074,C-081] O ramo (a) manda medir contra `c074-caso.json` e `c081-caso.json`, *"ANTES de fechar"*. Nenhum dos
L149 [C-074,C-081] find . -name "c074*" -o -name "c081*" | grep -v node_modules   # 0 resultados
L154 [C-081] vindos de `P4:`/`P5:`) e a da §2 (o `95` do `C-081`) são, hoje, **transcrições**: nenhum terceiro
L185 [C-074] de que ela *"pega o erro que derrubou o dossiê de `C-074`"* sem qualificar em que citação.
L217 [C-074] - **`OP-539`** (criada nesta revisão, da proposta 1 do executor, aceita) — `c074-caso.json` e
L218 [C-081]   `c081-caso.json` não existem no repositório; o ramo (a) não é repetível por terceiro;

### research/revisoes/RC-T-139-a-lista-de-ids-por-celula-exigida-pelo-item-3-e-pelo-criteri.md

sha256 (LF) bfa19d986bc0c2def5d100b7bb630938e2c9e5298c31054b4f35411f8d15ae6c · 10700 B · 7 linha(s) com hit · claims: C-011, C-040, C-041, C-074, C-078, C-081, C-108

L84 [C-041]   (`PADROES`), já roda e já provou valor achando `C-041`"* — afirmações sobre um arquivo que o
L86 [C-074] - o teste de `C-074` que motiva a §4 depende de `dados-contagens.csv`, também ausente;
L103 [C-074] ### 4. `menor` — `c5_frobenius_verify.js` está em dois bundles congelados, não em um
L106 [C-074] `T-095` é justamente o bundle em que a §4 se apoia para o teste de `C-074`. O erro enfraquece a
L124 [C-078,C-108] **A entrega exibe o mecanismo e não o exclui.** A §7 conta que `C-078` e `C-108` têm parte
L145 [C-011,C-040,C-041,C-081]   `np_cm_transition.cpp`, `complexity_analysis.js`, `termometro_m2.cpp` e `frente_a_nicolas.cpp`
L158 [C-078,C-108] provocada** — nomeia `C-078` e `C-108` como fronteira, declara a coluna do dado como proxy de nome

### research/revisoes/RC-T-141-a-ambiguidade-de-caminho-dos-20-recuperaveis-esta-medida-mas.md

sha256 (LF) 0122f1f504f02ddb85c0ef185e4214d924790e362ec986cf994d35d9c85cb255 · 16068 B · 12 linha(s) com hit · claims: C-046, C-060, C-062, C-065, C-082, C-095, C-096, C-097, C-098, C-099, C-101, C-108, C-109, C-111

L55 [C-046,C-082,C-101,C-108,C-109,C-111] linhas com mais de 5 celulas (`C-020`, `C-046`, `C-082`, `C-101`, `C-108`, `C-109`, `C-111`), e a
L148 [C-062] schoof_256.py            legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/schoof_256.py
L149 [C-062]                          legacy/labs/curvas_elipticas_schoof/codigo/schoof_256.py
L150 [C-060] n5_padic.py              legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n5_padic.py
L151 [C-060]                          legacy/labs/curvas_elipticas_schoof/codigo/n5_padic.py
L152 [C-101] 22_coprime_spectral_structuring.py
L162 [C-065] O caso de `v58_kangaroo_glv.cu` reforca: dos tres candidatos, dois sao
L163 [C-065] `legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v58_kangaroo_glv.cu` e
L164 [C-065] `legacy/engenharia/bitcoin_puzzle/puzzle135/v58_kangaroo_glv.cu` — duplicacao de diretorio dentro
L203 [C-046,C-082] - **a §4.1 esta certa e e mais cuidadosa que o meu primeiro parser.** So `C-020`, `C-082` e `C-046`
L224 [C-095,C-096,C-097,C-098,C-099]   inventario e o `TEOREMA_COMPLETUDE.md` deixado fora da classificacao "codigo" com o efeito
L240 [C-046,C-082] | `OP-572` | tres linhas do `REGISTRY` com pipe nao escapado quebram a leitura por indice de coluna | reproduzido: `C-020` 6 celulas, `C-082` 7, `C-046` 7; e as outras 4 linhas suspeitas usam `\|` escapado, entao o recorte de tres esta correto |

### research/revisoes/RC-T-141-r2-a-reentrega-conserta-os-tres-defeitos-e-eu-reproduzi-os-tres.md

sha256 (LF) 79a42e42a8a495137624a007182a2d2574a96f53d1d8eaaa644967c6f8f3c808 · 17824 B · 10 linha(s) com hit · claims: C-011

L127 [C-011] tokens_fundidos: [{"token":"np_cm_transition.cpp",
L128 [C-011]                    "mesmo_arquivo_que":"brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp"}]
L131 [C-011] **A medição.** `np_cm_transition.cpp` (`C-011`) resolve para **2** candidatos no pai; o token longo
L135 [C-011] np_cm_transition.cpp                    -> legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp
L136 [C-011]                                            legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp
L137 [C-011] brain/.../codigo/np_cm_transition.cpp   -> legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp
L147 [C-011] aplicado à célula de `C-011` publicaria *"qual deles produziu esta evidência não está registrado"*
L151 [C-011] escreveu — **por célula**. `C-011` e `C-020` são claims diferentes, e nada garante que a evidência
L152 [C-011] de `C-011` saiu da cópia que `C-020` nomeia; assumir que sim seria exatamente a inferência sem
L159 [C-011] (`np_cm_transition.cpp`, `C-011`) tem o caminho registrado noutra célula do mesmo `REGISTRY`

### research/revisoes/RC-T-141-r2-conferencia.js

sha256 (LF) 8b9f35c62d7ffd002dc20944edf06ec3d1f8c533523714016a2506f445d785a9 · 5964 B · 4 linha(s) com hit · claims: C-011

L91 [C-011]   // candidatos do basename de C-011 — que a propria entrega funde como o mesmo arquivo.
L92 [C-011]   const curto = saida.artefatos.find((a) => a.token === "np_cm_transition.cpp");
L93 [C-011]   const longo = saida.artefatos.find((a) => a.token.endsWith("codigo/np_cm_transition.cpp") && a.token !== "np_cm_transition.cpp");
L95 [C-011]   add("achado2-desambigua", "o caminho unico do token longo (C-020) esta entre os 2 candidatos do basename (C-011)",

### research/revisoes/RC-T-148-a-exclusao-em-bloco-de-artigos-escondeu-o-precedente-que-con.md

sha256 (LF) f46cbff09193c273cb6cd30e42c365fab52a8ff9c3ef3ad84af2b1e97731477f · 22149 B · 7 linha(s) com hit · claims: C-090

L15 [C-090] # RC-T-148 — a exclusao em bloco de artigos/** escondeu o precedente que contem a propria derivacao de Perron: paper_spectralsquarefree.tex secao 5 mede o mesmo objeto por outro caminho, e a entrega so cita C-090
L32 [C-090] `OP-591` nega precedencia que existe (`C-090`); os dois `sha256` publicados nao reproduzem;
L45 [C-090] | `C-090` cobre o caso `k=2` | li `fontes-legadas/brain/REGISTRY.md` linha 206 e o front matter de `research/evidencias/brain/C-090/evidencia.md` | **procede.** O REGISTRY diz, textualmente, *"Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado `x^{-1/4}`"*, `CONFIRMED`, com a nota do proprio legado *"freq. γ/2 preditas a priori pela estrutura ζ(s)/ζ(2s) = fórmula de Weil, não teorema novo"*. Enunciado, normalizacao e mecanismo: os tres. O dossie classifica `reproducao_resultado_conhecido`, `originalidade: conhecida` |
L141 [C-090] entrega ja conclui que o caso `k=2` nao e inedito e ja recusa `R3` por causa de `C-090`. A
L147 [C-090] `paper_spectralsquarefree.tex` §5 ao lado de `C-090` e dizendo que a derivacao de Perron tem
L285 [C-090]   `C-090` de fato nao existe, e o unico vestigio do lab legado e um `README.md` congelado no
L308 [C-090] | 3 — a "Busca de duplicata" nega precedencia | **`OP-595`** | corpo preenchido, e **ampliado com o achado 1**: nomeia `C-090` *e* `paper_spectralsquarefree.tex` §5. Preferi ampliar a proposta do executor a abrir uma OP paralela sobre o mesmo defeito |

### research/revisoes/RC-T-148-r2-a-reentrega-conserta-os-quatro-achados-de-rc-t-148-e-a-diver.md

sha256 (LF) 455215565bf35a0460be34a03f66e92a774cacc48fefb5cabf137f6dfae2e2a3 · 18949 B · 1 linha(s) com hit · claims: C-090

L90 [C-090] `consultas` 12, `controles` `[C-090, squarefree]` com `passou: true` nos dois, `total_hits: 95`.

### research/revisoes/RC-T-148-r3-os-tres-consertos-da-terceira-volta-procedem-e-eu-os-reconfe.md

sha256 (LF) f3f6096f05cb713b95a025a4162c226fcc95087b3d601b0db532034fb7186bda · 21348 B · 9 linha(s) com hit · claims: C-090

L109 [C-090] ### 1. `menor` — a §13.2 escreve *"Nenhuma citação ficou órfã"*, e há contraexemplo: o dossiê de `C-090` que a §9 cita não está no bundle
L116 [C-090] find bundle -iname "*C-090*"        →  (vazio)
L117 [C-090] grep -rl "C-090" bundle/            →  arquivos/fontes-legadas/brain/REGISTRY.md,
L122 [C-090] O arquivo `research/evidencias/brain/C-090/evidencia.md` **não está no bundle**, e a §9 o cita em
L123 [C-090] voz assertiva: *"E o dossiê `research/evidencias/brain/C-090/evidencia.md` já o classifica
L141 [C-090] `k=2` é validação numérica de `C-090`, não descoberta"*. Ela sobrevive **sem** o dossiê: a linha
L143 [C-090] teorema novo"* e *"Promovido a R3"*, e a linha 69 do mesmo arquivo lista `C-090` entre os *"Claims
L186 [C-090] elide, **sem marca de corte**, três trechos da mesma linha: `` `generate_plots.py` ``, *"Risco de
L195 [C-090] lista `C-090` entre os *"Claims confirmados"*, e os controles positivos do portão registram `C-090`

### research/revisoes/RC-T-148-r4-a-quarta-volta-conserta-os-cinco-defeitos-e-eu-reconferi-os-.md

sha256 (LF) e23620f0dcbd35b1d3fc1b924d33ab59d10dc9eef6ea55e952458bb67ef0ce1d · 24750 B · 13 linha(s) com hit · claims: C-072, C-073, C-090

L21 [C-090] do dossie de `C-090` (D1), a universal *"nenhuma citacao ficou orfa"* (D2), a conclusao sobre *"o
L54 [C-090] find bundle -iname '*C-090*'                                  -> vazio
L61 [C-090] conclusao *"`k=2` e validacao numerica de `C-090`"* se apoia na **linha 206 congelada**, nao no
L78 [C-090] crases e espaco em branco. **Os tres trechos elididos voltaram** (`generate_plots.py`, *"Risco de
L96 [C-072,C-073,C-090] sed -n '69p'  ->  - **Claims confirmados**: C-072, C-073, **C-090** (verificação), ...
L103 [C-090] `research/evidencias/brain/C-090/evidencia.md` linha **17** traz `legado_status: CONFIRMED`. A
L162 [C-090] bundle/prova-contexto.md:78 -> | research/evidencias/brain/C-090/evidencia.md | dossie de C-090
L166 [C-090] bundle/arquivos/research/migracao/propriedade.md:180 -> | C-090 | obsidian |
L167 [C-090]    research/evidencias/brain/C-090/evidencia.md | preparada | ... |
L197 [C-090] (antes de `C-090`) e da de **fechamento** (depois de `30/mai`). Os delimitadores **internos** da
L198 [C-090] linha foram todos preservados; so os externos caem. Alem disso, `C-090` e `$x^{-1/4}$` aparecem
L315 [C-090]   confirmado `C-090`; a atribuicao de causa depende de um deslocamento de contorno heuristico; e o
L330 [C-090]   delas mediria o mesmo por outro caminho. A unica que vira achado e a do dossie de `C-090`, e por

### research/revisoes/RC-T-148-r5-os-tres-consertos-da-quinta-volta-procedem-e-eu-os-reconferi.md

sha256 (LF) e6e3fa3c4e647698193f11ddcb1139c77f3529c8fff0b93d8c43670913e0f759 · 16502 B · 8 linha(s) com hit · claims: C-090

L24 [C-090] dossie de `C-090` como *"nao esta neste bundle"* quando o proprio bundle congela uma razao mais
L71 [C-090] acrescimos, exatamente onde a entrega os localiza (`C-090` e `$x^{-1/4}$`). Contando barras
L99 [C-090] > O dossie `research/evidencias/brain/C-090/evidencia.md` classifica `C-090` como
L105 [C-090] $ find bundle -iname '*C-090*'                                   -> vazio
L130 [C-090] `C-090`' e a linha 206 do `REGISTRY.md` congelado […] Os tres campos do dossie sao corroboracao
L137 [C-090] *"O dossie […] classifica `C-090` como […] — enunciado que esta entrega **nao leu**: ele nao esta
L233 [C-090]   fora de escopo; e `generate_plots.py` ausente, logo `C-090` nao reproduzivel byte a byte.
L235 [C-090]   precedente que tornaria o resultado nao-inedito — o precedente que existe (`C-090`) esta

### research/revisoes/RC-T-148-r6-a-errata-da-7-troca-uma-universal-falsa-por-um-denominador-q.md

sha256 (LF) 5fe99f8cc2283346a588658b027422dcac80887e5bddc7bfdcc9e09d3224dda8 · 20651 B · 1 linha(s) com hit · claims: C-090

L163 [C-090] um dentro de `outbox/resultado.md`: trocar o indicativo da linha da §9 sobre o dossie de `C-090`

### research/revisoes/RC-T-151-a-abstencao-erra-19-nas-proprias-consultas-de-benchmark-do-r.md

sha256 (LF) 6ea05796517809ec1b7301b8ce62fd71f38f5dcd14e257a729b03ecda81a8fcd · 35560 B · 10 linha(s) com hit · claims: C-090

L32 [C-090] | critério de morte 1 | **7 reformulações minhas** da afirmação de `OP-591`, nenhuma citando `C-090`, `gamma`, `spectralsquarefree`, `paper_` nem `.tex` | **sobreviveu** — ver *O que não caiu* |
L184 [C-090] 4). `C-090` aparece em **2/7** — e são exatamente as duas que contêm o token literal `squarefree`
L186 [C-090] `C-090` fica **fora do top 10**. O critério é disjuntivo (*"não trouxer `C-090` nem `paper_...`"*),
L189 [C-090] `C-090`, cuja presença no top 10 depende do casamento lexical. **Menor conserto:** uma frase em
L233 [C-090]   arquivos é `C-090` nem o `.tex`), então *"fora do top 10"* é necessariamente verdadeiro, e o
L395 [C-090] quando `C-090` só entra no top 10 nas reformulações que carregam o token literal `squarefree`
L415 [C-090] Consulta verbatim de `OP-591`, sem citar `C-090`, `gamma/2` nem nome de arquivo:
L416 [C-090] `paper_spectralsquarefree.tex` em **1º**, `C-090` em **3º**, latência total **580 ms** contra teto
L470 [C-090] não para `C-090`. As somas fecham: 6+7+2+3 = **18 de 22** para o preprint, 2+1+0+0 = **3 de 22**
L471 [C-090] para `C-090`, e a linha atribuída a mim reproduz verbatim o ACHADO 6 (6/7 e 2/7). A §0 recebeu

### research/revisoes/RC-T-151-r2-a-6-1-do-conserto-afirma-que-nenhuma-parafrase-cita-gamma-e-.md

sha256 (LF) db7dc9415ad6aa9c1cba4f7565da256d6a2406c752353ea0dfe37bc710b8c964 · 6620 B · 5 linha(s) com hit · claims: C-090

L25 [C-090] por `node buscar-corpus.js --consulta "<texto>" --top 10` — nenhuma cita `C-090`, `gamma`,
L46 [C-090] verbatim na `tarefa.md`, proíbe na consulta (*"formulada **sem** citar `C-090`, `gamma/2` nem o
L63 [C-090] verificação de token. Grep por `gamma|proibid|squarefree|C-090|vazamento` em
L69 [C-090] `C-090`, e o total vai de 18/22 e 3/22 para 18/21 e 3/21 — mesma direção, marginalmente mais
L84 [C-090] escrita a partir do comentário de `calibrar-e-testar.js:32-33` — *"Nao contem "C-090", nem

### research/revisoes/RC-T-173-o-mecanismo-atribuido-ao-placar-de-329f324e-e-inferencia-nao.md

sha256 (LF) 5be0db10653bddd2b071f0a87ecf63d1d2cce48a4fe43bedc68c9baa830ae2d3 · 14535 B · 18 linha(s) com hit · claims: C-001, C-011, C-030, C-031, C-046, C-070, C-074, C-075, C-079, C-082, C-086, C-095, C-096, C-097, C-098, C-099, C-108, C-109

L114 [C-011,C-070,C-079,C-086] na mesma saida — `C-011`, `C-079`, `C-086`, `C-112`, `C-043` e `C-070`. E as 48 linhas
L124 [C-095,C-096] distintos — `proof_phase1_n8.py`, `proof_phase1_exhaustive.py`, `test_srg.py`,
L125 [C-030,C-097,C-098,C-099] `algebraic_hierarchy.py`, `find_cubic_threshold.py`, `verify_fast.py`, `test_simpson.exe`,
L126 [C-031] `moeda.exe` — e os 8 deram `0` ocorrencias. A separacao entre os dois vereditos de ausencia
L163 [C-001,C-074] basename (`prova_quarto_momento_2026-05-14.md`/`C-001`, `c5_frobenius_verify.js`/`C-074`,
L164 [C-075,C-109] `c5_final_verify.js`/`C-075`, `exp04_parseval_identity.js`/`C-109`) mais 2 de casamento por
L165 [C-108] sufixo (`verify_r09_wall_resultado.md`/`C-108`,
L169 [C-075] os cita (`c5_final_verify.js` abre com *"FINAL VERIFICATION: Formula for c₅ up to p=2000 (147
L170 [C-075] primes)"*, que e o numero que `C-075` publica). **Zero falso positivo na amostra.**
L173 [C-098,C-099] `verify_fast.py` e citado por `C-098` e por `C-099`. `resultado.md` imprime as duas linhas
L178 [C-082] fixo da coluna Status com escape `\|` honrado; e a **unica** divergencia e `C-082` L131. As
L180 [C-046,C-082] `C-082` L131 (9), `C-046` L169 (9). O censo esta certo apesar do defeito de dado, e o defeito
L184 [C-046,C-082] `C-046` nao e sustentada, entao so `C-082` muda a contagem — que e exatamente o que a propria
L188 [C-074,C-075] `C-074` e `C-075` so existem sob `research/tarefas/T-0xx/bundle/arquivos/legacy/…`. O
L205 [C-097] diferentes, com assuntos que se tocam (`RC-C-020`, `RC-C-043`, `RC-C-097`). A instrucao
L218 [C-074,C-075]    — quem for reexecutar `C-074` ou `C-075` reexecuta uma fotografia, nao o artefato vivo.
L220 [C-074] 2. **`C-074` cita um arquivo que parece medir outra quantidade.** O claim enuncia
L221 [C-074]    *"Formula fechada c₄(P_p) via Somas de Jacobi"* e cita `c5_frobenius_verify.js`, cujo

### research/revisoes/RC-T-175-a-transicao-sat-unsat-que-o-dossie-lista-como-apoiada-tem-ex.md

sha256 (LF) 9b48051838943f2ce1f613845b9d4aff5683e8b2aca0f8361535b7d9c61e436f · 11020 B · 5 linha(s) com hit · claims: C-010, C-011, C-078

L25 [C-011] `rigor: R2`) ou pela rota 2 (reproduzir `np_cm_transition.cpp` e subir o rigor), dizendo o que
L85 [C-011] `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` e
L86 [C-011] `legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp`. O `resultado.md` §2 e a
L89 [C-011] `git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`"*.
L152 [C-010,C-011,C-078]   `R2` (31 `R2`, 5 `R1`), entre eles `C-010`, `C-011` e `C-078` — virou `OP-718`.

### research/tarefas/T-009/outbox/resultado.md

sha256 (LF) 9f6f82441e6fbdb18fce6d903e2a9f6515fc40cd97e6d3bfeb5819d20315b017 · 2828 B · 3 linha(s) com hit · claims: C-011

L18 [C-011] **`obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`**
L23 [C-011] // np_cm_transition.cpp — Oportunidade 3: Transição NP × Ressonador CM (C×B)
L58 [C-011] `np_cm_transition.cpp` **não fecha** o parecer sozinho, mas o rebaixa de `bloqueante` para

### research/tarefas/T-010/outbox/resultado.md

sha256 (LF) 410dec4f600dab00b9c2928fcc391c5719b04e4cad77c972fd83e6ec728e6a10 · 3000 B · 7 linha(s) com hit · claims: C-041

L13 [C-041] ## Entrega 1 — a citação de `C-041`
L29 [C-041] O único achado é `C-041`, que era o caso conhecido:
L32 [C-041] [NAO ALCANCA] C-041: enunciado afirma 50.8M (5.08e+7); o artefato citado alcanca
L38 [C-041] A primeira versão deu **`alcanca`** para `C-041` — o exato caso para o qual foi construída.
L39 [C-041] Causa: tomava o **maior literal numérico** do fonte, e `frente_a_nicolas.cpp` contém um
L48 [C-041]    efetivo é `π(limite)`, não o limite — no caso de `C-041`, 6,2×10⁵ e não 10⁷, e a distância
L51 [C-041] Sem o segundo conserto a ferramenta acertaria `C-041` pelo motivo errado.

### research/tarefas/T-010/tarefa.md

sha256 (LF) 2df97ca3f45493cfed2f20f44c9d63f1b0504f701289735d499bb2937677adc9 · 1356 B · 3 linha(s) com hit · claims: C-041

L13 [C-041] # T-010 — Corrigir a citacao de C-041 e varrer a classe: numero afirmado alem do alcance do script citado
L17 [C-041] Fechar RC-C-041 e, mais importante, fechar a CLASSE do defeito. C-041 afirma 50.8M primos citando frente_a_nicolas.cpp, que varre 10^7 (~620 mil); o numero vem de validacao_v2.cpp, que varre 10^9 (pi = 50.847.534) e nao e citado.
L21 [C-041] Parecer: research/revisoes/RC-C-041-o-numero-esta-certo-e-o-script-citado-nao-o-produz.md. Entrega 1 (mecanica): propor o acrescimo de validacao_v2.cpp a evidencia de C-041. Nao altera enunciado, estado, rigor nem tipo. Entrega 2 (a que vale mais): varredura automatizada dos 79 claims procurando o mesmo padrao — grandeza afirmada no enunciado que o script citado nao alcanca. Heuristica de partida: extrair do enunciado numeros com sufixo de escala (M, mil, 10^n) e comparar com os limites literais declarados no fonte citado (LIMIT, MAX, N =). Criterio de aceitacao: a varredura roda sobre os 79 claims e reporta, por claim, 'alcanca' / 'nao alcanca' / 'nao verificavel', com o motivo. Falso positivo e aceitavel; silencio nao.

### research/tarefas/T-011/outbox/resultado.md

sha256 (LF) ed09421a28a532c5081fc8f336537c337fe78efc86b2ea2ec775ee50d3cfa2f3 · 3189 B · 5 linha(s) com hit · claims: C-095, C-096, C-097, C-098, C-099

L16 [C-095,C-096,C-097,C-098,C-099] `obsidian/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md`.
L47 [C-097] | | `C-097` (mantém ID) | claim novo |
L53 [C-097] | relação | — | `depende_de: C-097` |
L63 [C-097] - ✅ não renumera `C-097`.
L67 [C-097] Não altera `obsidian/`. A divisão é proposta; `RC-C-097` segue **bloqueante**. E o achado

### research/tarefas/T-011/tarefa.md

sha256 (LF) b4a70191830362c5147b37d9afa78e6e90582017fe2ba83256cc201fc882b26e · 1326 B · 3 linha(s) com hit · claims: C-095, C-096, C-097, C-098, C-099

L13 [C-097] # T-011 — Verificar se a barreira espectral de C-097 e corolario ou resultado proprio, e dividir se for
L17 [C-097] Fechar o parecer bloqueante RC-C-097. C-097 empacota uma equivalencia algebrica e uma barreira espectral irremovivel sob um unico status, rigor e retratacao.
L21 [C-095,C-096,C-097,C-098,C-099] Parecer: research/revisoes/RC-C-097-dois-enunciados-sob-um-unico-status-rigor-e-retratacao.md. Passo 1: ler TEOREMA_COMPLETUDE.md secoes 6 e 8 e determinar se a barreira e derivada da equivalencia (corolario) ou estabelecida por argumento proprio. Se for corolario, o parecer se fecha SEM divisao — registrar a verificacao e encerrar. Passo 2, se for resultado proprio: propor a divisao com C-097 retendo a equivalencia (tipo equivalencia, com estado_prova) e ID novo para a barreira (tipo no_go), com relacao explicita. Nao renumerar C-097. Atencao ao rigor: afirmacao de impossibilidade so chega a R3+ com prova ou varredura exaustiva; verificacao em SRGs amostrados nao basta. Criterio de aceitacao: a decisao corolario-ou-nao citada por secao e linha do documento fonte.

### research/tarefas/T-014/outbox/resultado.md

sha256 (LF) 9f9120ced893a557ed6554b05adb397f6f065febc1bbcbf729c1e23081c80e7f · 3849 B · 8 linha(s) com hit · claims: C-004, C-010, C-019, C-034, C-046, C-051

L21 [C-046] | R-03 | — | — | **C-046** |
L22 [C-004] | R-04 | C-004 | RETRACTED | C-004 ✅ |
L23 [C-051] | **R-07** | **C-051** | **CONFIRMED** | — |
L24 [C-034] | R-08 | C-034 | RETRACTED | C-034 ✅ |
L30 [C-051] `C-051` — *"Σ²(L) linear (não log) → não-GUE"* — que é **o que substituiu** o enunciado
L31 [C-051] retratado (*"Gaps seguem GUE"*). `C-051` está `CONFIRMED` e **corretamente**: é o resultado
L44 [C-010,C-019] | linha 21 | "Claims confirmados: C-010–C-019 (**exceto C-012, C-013 retratados**)" |
L65 [C-051] | **(d) ligação invertida (sucessor, não vítima)** | R-07→C-051 | anotar o sentido no ledger |

### research/tarefas/T-015/outbox/resultado.md

sha256 (LF) cc70fe98680b175d3675647927718e4e7a3a8c75d9597d1cc4776021f8896ae6 · 2816 B · 2 linha(s) com hit · claims: C-072, C-073

L31 [C-072] A fronteira testa isso por generalização dirigida: `C-072` leva o produto de Euler para
L32 [C-073] `Z[i]`, `C-073` leva a densidade squarefree para três dimensões. Se a estrutura for real, a

### research/tarefas/T-015/tarefa.md

sha256 (LF) 72dfd4ad7a1e68d1940f4067f347425bfd7e00c3a8de8a7bcaed0f8abf13f1b4 · 1286 B · 1 linha(s) com hit · claims: C-072, C-073, C-090, C-091, C-100, C-101, C-105

L21 [C-072,C-073,C-090,C-091,C-100,C-101,C-105] F-08 esta definida em obsidian/brain/REGISTRY.md linhas 67 e 199 ('Extensao Estrutural Kummer-Espectral') e descrita em analise_claims_fronteiras.md, mas nao tem arquivo em obsidian/brain/fronteiras/. Dez claims a declaram como escopo: C-072, C-073, C-090, C-091, C-100, C-101, C-105 na espinha, mais C-092, C-093, C-094 fora da migracao. NAO reproduzir a lista de claims no documento: ela e projetada por research/ferramentas/projetar-espinha.js, e uma segunda copia a mao recria exatamente o defeito de OP-013. Entrega: pergunta da fronteira, criterio de encerramento, e a conexao com F-02 e F-03 se houver. Criterio de aceitacao: o documento nao contem nenhuma lista de claims mantida a mao.

### research/tarefas/T-021/outbox/auditoria-fidelidade-ces.md

sha256 (LF) cc960c2f15ec70806a7013b2a10fb86734ccd6f8f08f1f3b0d7f0d9a647ade81 · 6948 B · 2 linha(s) com hit · claims: C-106, C-108

L61 [C-108] | `CES-verify-r09-wall-resultado` | `verify_r09_wall_resultado.md` | `62a1e2b203458f32…` | 3269 | 5 |
L104 [C-106,C-108] - **não promove nem rebaixa claim algum.** O corpo cita `C-106`, `C-108`, `R-09`, `R-10` e

### research/tarefas/T-021/outbox/propriedade-pendente.md

sha256 (LF) f486589ff31a42ce354d4688c0382e8c39d751b03d9bebf269abc1e33ee4b5be · 5554 B · 1 linha(s) com hit · claims: C-108

L32 [C-108] | CES-VERIFY-R09-WALL-RESULTADO | research/linhagens/ces/CES-verify-r09-wall-resultado.md | ¦ CES-VERIFY-R09-WALL-RESULTADO ¦ obsidian ¦ research/linhagens/ces/CES-verify-r09-wall-resultado.md ¦ preparada ¦ obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md ¦ 62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549 ¦ 2026-08-14T00:00:00-03:00 ¦ |

### research/tarefas/T-021/outbox/resultado.md

sha256 (LF) 1f776ac1cf6905c98fb91dff84dce552713bfe8dcf81596c31770f7cf8cfc750 · 4121 B · 1 linha(s) com hit · claims: C-106, C-108

L73 [C-106,C-108] `validada` nem para `migrada`. O corpo cita `C-106`, `C-108`, `R-09`, `R-10` e outros

### research/tarefas/T-021/outbox/revisao-critica.md

sha256 (LF) 236846a8107d17cff63d7a5072715cbeda33e791e765f35ce2d9c4f0a93393c6 · 11496 B · 1 linha(s) com hit · claims: C-106, C-108

L155 [C-106,C-108]   citações a `C-106`, `C-108`, `R-09`, `R-10` saem como o legado as escreve.

### research/tarefas/T-022/outbox/lista-icg.jsonl

sha256 (LF) 110962e4424f72d9a9b400f4b7799f2214896d6b1732c0c7d8760c731fe9b6ad · 5200 B · 3 linha(s) com hit · claims: C-050, C-051, C-109

L2 [C-050,C-051] {"caminho":"obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md","populacao":"cientifico","termo_legado":"pre-registro","tipo_documento":"investigacao.pre_registro","confianca":"alta","contem_enunciado":false,"ids_citados":["C-050","C-051","R-04","R-05","R-07","R-08","LT-001","LT-002","LT-009","LT-010","LT-017"],"estado_aparente":"pré-registro com critério de decisão e de morte para a varredura de y; declara consulta prévia ao brain sem claim confirmado sobre o objeto","migrar":"sim","motivo":"congela hipótese, predição e critério de morte que N-003 avalia (INCONCLUSIVO por orçamento); necessário para auditar esse resultado."}
L3 [C-050,C-051,C-109] {"caminho":"obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md","populacao":"cientifico","termo_legado":"pre-registro","tipo_documento":"investigacao.pre_registro","confianca":"alta","contem_enunciado":false,"ids_citados":["C-050","C-051","C-109","R-05","R-06","R-07"],"estado_aparente":"correção semântica declarada sobre versão antiga do E7 (tautologia descartada); critérios pré-registrados (anomalia positiva, apoio exploratório, artefato) definidos antes do teste","migrar":"sim","motivo":"congela hipótese e critérios que N-004 aplica para fechar H4 na faixa testada; necessário para auditar esse resultado."}
L4 [C-109] {"caminho":"obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md","populacao":"cientifico","termo_legado":"briefing","tipo_documento":"estudo.protocolo","confianca":"media","contem_enunciado":false,"ids_citados":["N-002","C-109","R-05","R-08"],"estado_aparente":"nível R1, verificação numérica de teoremas conhecidos, sem alegação de originalidade; plano de teste e ground truth pré-especificados","migrar":"sim","motivo":"desenho pré-especificado que N-005 executa como sanity check; contextualiza por que a nota não alega novidade teórica."}

### research/tarefas/T-022/outbox/resultado.md

sha256 (LF) 7b5447fcdc570fd388c3d9dfbf7b008f3c40244d104c91d98ea1aaf02b476b13 · 7944 B · 1 linha(s) com hit · claims: C-050, C-051, C-109

L108 [C-050,C-051,C-109] - **confirmados citados pelo lote:** `C-050`, `C-051`, `C-109` — este último rebaixado no mesmo

### research/tarefas/T-023/briefing.md

sha256 (LF) cce9a6dfbc1ca570e0b078be1e0bce82917d79df45100a1dd91f48b73679163f · 17222 B · 7 linha(s) com hit · claims: C-010, C-015, C-016, C-021, C-042, C-051, C-060, C-061, C-064, C-074, C-075

L142 [C-010,C-015] - **claims citados pelo lote, todos CONFIRMADOS:** `C-010` (Lei do Ressonador), `C-015`
L143 [C-016,C-021,C-042]   (Sato-Tate generico), `C-016` (motor CM), `C-021` (NP-dificuldade do clique maximo), `C-042`,
L144 [C-051,C-060,C-061,C-064,C-074,C-075]   `C-051`, `C-060`, `C-061`, `C-064`, `C-074` (somas de Jacobi, `p = a² + b²`) e `C-075`
L147 [C-074,C-075]   ate `c₅` NAO e descoberta** — ela reexpoe `C-074` e `C-075`, ja confirmados, numa linguagem
L158 [C-051] - **`R-07`** retratou "Gaps seguem GUE" em favor de `C-051`, que o lote cita. Citacao de claim
L163 [C-075]   unica vez, em `C-075`. Fica registrado que olhei, por termo exato. **Ausencia de precedente
L248 [C-074,C-075]    o resultado do portao de precedencia (a escada ate `c₅` reexpoe `C-074`/`C-075` confirmados;

### research/tarefas/T-023/outbox/resultado.md

sha256 (LF) a61259cf7541b22f99ee834edda517da517eabd8a57534b0b6df948469f9d0b4 · 9737 B · 4 linha(s) com hit · claims: C-010, C-015, C-016, C-021, C-042, C-051, C-060, C-061, C-064, C-074, C-075

L81 [C-074,C-075]   reexpõe, em linguagem categórica, `C-074` (somas de Jacobi, `p = a² + b²`) e `C-075`
L83 [C-010]   até `p ≤ 1997`) — **ambos já confirmados**. Também são citados e confirmados `C-010`,
L84 [C-015,C-016,C-021,C-042,C-051,C-060,C-061,C-064]   `C-015`, `C-016`, `C-021`, `C-042`, `C-051`, `C-060`, `C-061`, `C-064`;
L92 [C-051] - **`R-07`** retratou "Gaps seguem GUE" em favor de `C-051`, que o lote cita — citação de claim

### research/tarefas/T-023/outbox/revisao-critica.md

sha256 (LF) c46bb4cb059c56ed96e74791bc2d584ffd020823474094f2842bd0b1228e2b00 · 13210 B · 2 linha(s) com hit · claims: C-074, C-075

L98 [C-074,C-075] Confirmei que o conteúdo herdado está certo — `C-074` e `C-075` estão `✅` no `REGISTRY.md`
L104 [C-074,C-075] `c₅` reexpõe `C-074`/`C-075`"*. Uma frase.

### research/tarefas/T-024/briefing.md

sha256 (LF) 8b2e69297874685f4957177f93424572b23b79ccf0257e2f776e34fc011e01ad · 19012 B · 8 linha(s) com hit · claims: C-073, C-075

L167 [C-073] e o precursor do claim `C-073`, CONFIRMADO desde 26/mai/2026.**
L169 [C-073]     C-073 | Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial
L171 [C-073]           | evidencia: 25_densidade_nula_3d.py, 302.621 elementos em N=120 | 26/mai
L177 [C-073] REGISTRY.md como Claim C-073`, e cobre exatamente o mesmo objeto: simplexo `D=3`, trinomiais
L192 [C-073] `C-073` confirmado, `P-008` arquivada, red team ja aplicado — de modo que a preparacao **nao
L208 [C-075] - **`C-075`** e citado pelo `LOG_PESQUISA.md` dentro da licao 3 ("nao tratar ausencia de
L212 [C-073]   `multinomial` 0, `trinomia` 0, `squarefree` 0, `carries` 0, `C-073` 0, `C-094` 0 — zero
L271 [C-073]    `C-073`, confirmado, com `P-008` arquivada e red team ja aplicado contra a linguagem

### research/tarefas/T-024/outbox/parecer-conformidade.md

sha256 (LF) ba98211733009b3350b98b15275917c404bf89d939b2cb574d0e5bc1914e35ae · 5313 B · 2 linha(s) com hit · claims: C-073

L60 [C-073]   de `P-008` já suavizou; `C-073` com dois expoentes, `O(N^-1.5)` contra `O(N^-1.44)`) ficam
L61 [C-073]   **abertos**. Prender `C-073`/`C-094`/`P-008` ao preparado é ato da fase `migrada`, onde

### research/tarefas/T-024/outbox/resultado.md

sha256 (LF) eb59836151e395573cbc7b690b3def3014b27171d6e1b5a6e1b8b18ec33d866d · 8857 B · 2 linha(s) com hit · claims: C-073, C-075

L68 [C-073] `C-073`, CONFIRMADO desde 26/mai/2026** (densidade squarefree de trinomiais `D=3`, decaimento
L88 [C-075] Legendre); `C-075` é citado pelo `LOG_PESQUISA.md` na lição 3. `RETRACTIONS.md` e `STATE.md`:

### research/tarefas/T-032/outbox/resultado.md

sha256 (LF) 25993dcabe985bc81f5bb283d0d993cef43e332ca318dc14624af2d59eaf99a2 · 18789 B · 35 linha(s) com hit · claims: C-010, C-017, C-045, C-050, C-051, C-095, C-096, C-097, C-098, C-099, C-108, C-109

L21 [C-097] # T-032 — Auditoria de existência do artefato regenerável para C-020, C-043 e C-097
L59 [C-109] existe):** na mesma tabela do mesmo arquivo, C-109 (linha 154) carrega localizador de
L60 [C-109] prova (`artigos/10_rh_primorial_obstructions/theorem1_proof.md`), script
L61 [C-109] (`exp04_parseval_identity.js`), entradas (`q=30/210/2310`) e saída (`erro relativo
L62 [C-017,C-108] <1e-9`); C-108 (linha 110) carrega caminho de arquivo de resultado; C-017 (linha 105)
L67 [C-097] `RETRACTIONS.md` não contém R-NN para C-020, C-043 nem C-097: nenhuma das três está
L79 [C-095,C-096,C-097,C-098,C-099] | C-097 | 141 | `` `algebraic_hierarchy.py` ``, `` `TEOREMA_COMPLETUDE.md` §6,§8 `` | **1 de 7** (só o nome do código, sem caminho) mais referência de documento | presente, fase `preparada` (linha 100) |
L91 [C-010] O claim ainda depende de C-010 (`Lei do Ressonador`, linha 98), cuja própria coluna
L121 [C-097] ### C-097 — Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ) mais barreira espectral irremovível
L124 [C-095,C-096,C-097,C-098,C-099] `algebraic_hierarchy.py` e `TEOREMA_COMPLETUDE.md` §6,§8, e `propriedade.md` (linha 100)
L125 [C-097] registra destino `research/evidencias/brain/C-097/evidencia.md` na fase `preparada`.
L134 [C-097]    `propriedade.md` estão **todas** em `preparada` — a fase não distingue C-097 de
L142 [C-095,C-096,C-097,C-098,C-099]    `TEOREMA_COMPLETUDE.md` §6 ou §8. Uma execução de `algebraic_hierarchy.py` não pode,
L152 [C-095,C-096,C-097,C-098,C-099] **C-096 e C-097 citam a mesma seção §8 do mesmo `TEOREMA_COMPLETUDE.md` para afirmar
L155 [C-096] - C-096 (linha 140): "FWL **supera** barreira 1-WL: distingue Rook L₂(4) de Shrikhande
L157 [C-097] - C-097 (linha 141): "barreira espectral **irremovível** para SRGs cospectrais".
L167 [C-095,C-096,C-097,C-098,C-099] - **Teste que distingue defeito de fenômeno:** ler `TEOREMA_COMPLETUDE.md` §8 e verificar
L171 [C-051] Anomalia secundária, menor: R-07 retratou "Gaps seguem GUE" e C-051 (linha 175) registra
L184 [C-097] `auditoria_r_crivo.cpp`, não carrega `algebraic_hierarchy.py`, não carrega
L185 [C-095,C-096,C-097,C-098,C-099] `TEOREMA_COMPLETUDE.md` e não carrega `research/evidencias/brain/C-097/evidencia.md`.
L194 [C-097] - **NÃO afirmo:** que `auditoria_r_crivo.cpp`, `algebraic_hierarchy.py` ou
L195 [C-095,C-096,C-097,C-098,C-099]   `TEOREMA_COMPLETUDE.md` estejam ausentes do repositório. Não olhei. Podem existir,
L198 [C-097] - **NÃO medi** o teor dos pareceres `RC-C-020`, `RC-C-043` e `RC-C-097`. A tarefa os cita
L217 [C-097] - C-043 e C-097: condição 1 **não satisfeita pelo registro**; existência em disco
L243 [C-095,C-096,C-097,C-098,C-099]    `auditoria_r_crivo.cpp`, `algebraic_hierarchy.py` e `TEOREMA_COMPLETUDE.md` existem, e
L248 [C-096,C-097] 2. **Oportunidade (defeito).** A anomalia da §4: mesma §8 citada por C-096 e C-097 para
L256 [C-010,C-045,C-050]    além destes (C-010, C-044 `Framework completo`, C-045 `Compilação de testes`, C-050
L274 [C-097] grep -n "^| C-020 |\|^| C-043 |\|^| C-097 |" obsidian/brain/REGISTRY.md
L279 [C-097] # 4. censo de propriedade: 70 linhas C-*, C-020 e C-043 ausentes, C-097 presente
L283 [C-097] grep -c "^| C-097 |" research/migracao/propriedade.md        # -> 1
L289 [C-097] grep -n "C-020\|C-043\|C-097" obsidian/brain/.research/RETRACTIONS.md   # -> vazio
L291 [C-017,C-108,C-109] # 7. controle de que o formato comporta o artefato (C-109, C-108, C-017)
L292 [C-017,C-108,C-109] grep -n "^| C-109 |\|^| C-108 |\|^| C-017 |" obsidian/brain/REGISTRY.md
L297 [C-097] C-020, C-043 e C-097; `REGISTRY.md` = 79 linhas `C-*`; busca em `RETRACTIONS.md` sem
L310 [C-097] - Três pareceres bloqueantes (`RC-C-020`, `RC-C-043`, `RC-C-097`) não estavam no bundle e

### research/tarefas/T-032/tarefa.md

sha256 (LF) d9c48863c843350d8bf01494a3b23d0357962020a8a3d6f33eab077b65b57989 · 2099 B · 4 linha(s) com hit · claims: C-097

L11 [C-097] criterio_de_morte: Se, para qualquer uma das tres entidades (C-020, C-043, C-097), o artefato regeneravel exigido pela condicao 1 da barra NAO puder ser produzido a partir do que existe hoje no repositorio — script mais comando mais saida, ou prova formal completa —, a tarefa falha por criterio proprio e registra a entidade como sustentada por evidencia inexistente. Nao vale substituir artefato por argumento: a medicao e a existencia do artefato, nao a plausibilidade do claim.
L16 [C-097] # T-032 — 3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097
L20 [C-097] 3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.
L24 [C-097] Oportunidade de origem: research/oportunidades/OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md (OP-018). Por que vale: Limiar cruzado na retrospectiva de 2026-08-12. Dono nomeado pela medicao: quem consegue produzir o artefato. Custo estimado pela oportunidade: Nao estimado pela retrospectiva: ela mede, nao dimensiona. Quem triar estima. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Se, para qualquer uma das tres entidades (C-020, C-043, C-097), o artefato regeneravel exigido pela condicao 1 da barra NAO puder ser produzido a partir do que existe hoje no repositorio — script mais comando mais saida, ou prova formal completa —, a tarefa falha por criterio proprio e registra a entidade como sustentada por evidencia inexistente. Nao vale substituir artefato por argumento: a medicao e a existencia do artefato, nao a plausibilidade do claim. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

### research/tarefas/T-033/outbox/resultado.md

sha256 (LF) bd8c7c80886d79e531907f41bc9e5468118507f00ca6adc910565b4080c5d966 · 35537 B · 29 linha(s) com hit · claims: C-004, C-010, C-011, C-014, C-015, C-019, C-034, C-046, C-051, C-106, C-108

L52 [C-108] | a matemática de `C-012`, `C-013` e `C-108` como resultado científico | não é desta tarefa. Reproduzi **um** número declarado (§3.3); não julguei se ele prova ou não prova o que se diz que prova |
L109 [C-051]    claim vítima nem claim sucessor — o par `R-07→C-051` que `T-014` descobriu (categoria (d),
L213 [C-010,C-019] | `REGISTRY.md:21` | *"Claims confirmados: C-010–C-019 (**exceto C-012, C-013 retratados**)"* |
L214 [C-108] | `REGISTRY.md:22` | *"**Claims retratados**: C-012, C-013 (R-09, R-10) — **mecanismo agora explicado por C-108**"* |
L230 [C-010,C-011] `obsidian/brain/fronteiras/F-02_curvas_elipticas.md`: front matter `claims: [C-010, C-011,
L231 [C-014,C-015] C-014, C-015]` (`C-012`/`C-013` **fora**), `retracted: [C-012, C-013]`, `r3_date: 2026-05-17`.
L237 [C-108] `C-108` (`REGISTRY.md:110`, 20/jul/2026, status `✅`): o estimador mede a variância trivial
L240 [C-108] **"⛔ NÃO é evidência de GRH"**. Fonte: `verify_r09_wall_resultado.md` (17/jul).
L252 [C-108] `C-108` é a peça mais nova e mais pesada do lado A. Reproduzi a tabela que a sustenta, do
L264 [C-106] excluídos `{2,3,7}` (má redução declarada em `C-106`) → **2259 primos**. Determinístico, sem
L282 [C-108] `C-108` — que a energia diagonal não depende da ordem — é verdadeira por construção e agora
L285 [C-108] **A razão de `C-108` reproduz em 3 casas decimais nas 4 escalas.** O lado A tem, no seu
L319 [C-108] **B3. O argumento honesto do lado B, que existe:** `C-108` é analítico + numérico a
L322 [C-108] `verify_r09_wall_resultado.md` **desqualifica o seu controle de shuffle** como não-standalone:
L323 [C-108] `θ_shuf = 0.06 ± 0.27`, incerteza maior que o efeito. A peça decisiva de `C-108` é o
L339 [C-108] | `C-108` e a prosa *"mecanismo agora explicado"* | **20/jul** |
L348 [C-004] 1. **O formato de retratação na tabela existe e foi aplicado três vezes.** `C-004` (linha 92):
L349 [C-034,C-046]    `~~C_k = O(k)...~~ | ❌ R-04`. `C-034` (linha 153): `❌ R-08`. `C-046` (linha 168):
L388 [C-004,C-034,C-046] | **A** | alinhar a **tabela à prosa**: marcar `C-012` `❌ R-09` e `C-013` `❌ R-10`, no formato já usado em `C-004`/`C-034`/`C-046` | tudo da §3.2 + a assimetria de datas da §3.6. Não exige medição nova | duas linhas do `REGISTRY`; propagação (§3.9). Aceita que `C-013` cai por uma ligação que só a prosa declara (§3.7) |
L389 [C-108] | **B** | alinhar a **prosa à tabela**: retirar a declaração de retratação das linhas 21–22 e do `F-02` | o argumento de escala da §3.5-B3: `C-108` foi verificado 4–5 ordens abaixo da escala dos claims, e o shuffle dele é autodeclarado não-standalone | **contradiz um ledger append-only** (`RETRACTIONS.md`: *"NUNCA editar linhas existentes"*) e **exige retratar `C-108`**, que é `✅` e diz *"Explica R-09/R-10"*. Não desfaz a incoerência interna da linha 101 (§3.6-2) |
L395 [C-108] verificação de `C-108` a `X ≤ 20000` autoriza retratar claims medidos a `10⁸`–`10⁹` (§3.5-B3).
L399 [C-108] **Uma pergunta a menos, também medida:** se o dono escolher **A** ou **C**, `C-108` não é um
L400 [C-051] concorrente — é o **sucessor**. É a mesma relação que `T-014` já isolou em `R-07→C-051`
L402 [C-108] como *"`C-012`/`C-013` retratados por `R-09`/`R-10`; mecanismo estabelecido em `C-108`"* — que
L413 [C-108] | `obsidian/brain/.research/STATE.md` | **desatualizado**: 17/mai, e seu "Próximo Passo 1" ainda é *"M₂ EC: detrend logarítmico + escala 10¹⁰ → θ → 0.5"* — a rota que `C-108` fechou em 20/jul. E o arquivo se anuncia *"AGENTE: LER ESTE ARQUIVO PRIMEIRO"* | leitura direta |
L421 [C-108] falha"*. O lado A tem quatro peças nomeadas, uma delas (`C-108`) reproduzida por mim do zero
L438 [C-108]    13"*. A tabela de claims tem entradas de **20/jul** (`C-108`). O cabeçalho subconta as
L446 [C-108] 3. **`verify_r09_wall_resultado.md` é internamente inconsistente por um primo** — §3.4.
L521 [C-106] const XMAX = 20000, BAD = new Set([2, 3, 7]);          // ma reducao declarada em C-106

### research/tarefas/T-033/outbox/revisao-critica.md

sha256 (LF) 02db79af4bbd8eedf86a36a19187ba86307355f1c3561132e430eb9ee5dfeda6 · 24189 B · 14 linha(s) com hit · claims: C-014, C-015, C-108

L64 [C-014] 2. `REGISTRY.md` §2, `C-014`: Data = **`13→21/mai`** — um intervalo. A linha só pôde ser
L65 [C-015]    escrita em 21/mai ou depois, carregando `13→` no campo. Idem `C-015`: `15→16/mai`;
L91 [C-014] `C-014`). Retirar a assimetria de datas da frase de §3.8 que diz o que a medição favorece, ou
L145 [C-108] ### A3 — `substantivo` — §3.3 é reprodução da aritmética de C-108, mas é cobrada como reforço do lado A; a medição não distingue C-108 de π(X), e a "constante em 4 escalas" é artefato da janela
L156 [C-108] independentemente"*; §3.10 *"uma delas (`C-108`) reproduzida por mim do zero com ground truth e
L175 [C-108]    `10⁵`, `E(X)` é `π(X)` a **0,1%**. O conteúdo de curva elíptica na tabela de `C-108` é
L185 [C-108] carrega informação sobre `C-108` — é o que o gate de tautologia manda excluir a priori:
L198 [C-108] matemática de `C-108` — mas então §3.3 também não pode ser descontada como evidência a favor de
L212 [C-108] (*"exige retratar `C-108`"*) é real e se sustenta sozinho.
L263 [C-108] **Metade (c), evidência.** A rival de A3: a razão `≈1.09` de `C-108` é reproduzida por `π(X)`,
L281 [C-108]   `r3_date: 2026-05-17`; a linha de `C-108` diz *"Explica R-09/R-10"* **e** *"⛔ NÃO é evidência
L352 [C-014] contraexemplos do próprio `REGISTRY` (`R-13` = `06/jun (registro 20/jul)`; `C-014` = `13→21/mai`;
L353 [C-015] `C-015` = `15→16/mai`). Não afirmo que `agente-1` errou — afirmo que os dois julgamentos estão no
L367 [C-108] se `C-108` prova o que diz provar — só medi que a evidência numérica dele não distingue `E(X)` de

### research/tarefas/T-034/outbox/resultado.md

sha256 (LF) b81906b258044a4b88463c2b10d340b3694a45a0fd41f621e976ab37074002cb · 14471 B · 2 linha(s) com hit · claims: C-111

L103 [C-111] | `crivo-tensorial-bridge` | `v̂(k,x) = V_Λ(x;q)/x` é `O(1)` ou cresce como `ln q`? (decide o que sobra da CUN e da ponte `C-111`) | LOG_PESQUISA §"O que ficou SABIDO em 02-03/ago", README |
L177 [C-111]    segue amarelo, `C-111` segue condicional, `R-04`/`R-11`/`R-13` seguem retratados.

### research/tarefas/T-035/outbox/resultado.md

sha256 (LF) 099fe41240db0a673f7535312443210035bd88836788f64e2f2405487937d7d8 · 7702 B · 4 linha(s) com hit · claims: C-072, C-100, C-101, C-105

L101 [C-072] **`C-072`, confirmado em 26/mai** — *"Produto de Euler espectral generaliza para Z[i]:
L105 [C-072,C-100,C-101,C-105] `C-072` já mediu. `C-100` é literalmente a fórmula do §1; `C-101` e `C-105` são adjacentes na
L111 [C-072] para refletir que `C-072` já foi confirmado. Em divergência sobre o que já foi validado,
L119 [C-072]   sustenta. Isso já foi medido em outro lugar (`C-072`) e não por esta tarefa;

### research/tarefas/T-036/outbox/auditoria-fidelidade-grc.md

sha256 (LF) a4c7de49a395054090ee12e53ba8fefcda42186622da346207cdd3e4a74d5f54 · 7227 B · 1 linha(s) com hit · claims: C-091

L127 [C-091] de novo: o corpo reata como premissa a lei de `C-091`, **confirmada em 30/mai**, e é o

### research/tarefas/T-036/outbox/resultado.md

sha256 (LF) d598d8bc4e4915874afa89df250ac00c08ca0acf89da6d11e409b3d9d9893715 · 7103 B · 4 linha(s) com hit · claims: C-091

L62 [C-091] - **`C-091` está confirmado (30/mai)** e **é exatamente a lei que o §1 do documento reata como
L75 [C-091] a presença de `C-091` + `P-007` já decidiu a questão.
L79 [C-091] no REGISTRY — o confirmado é `C-091`, e o Kummer analítico (`C-093`) está 🟡 sub-R3. A frase
L110 [C-091] reata `C-091`, **confirmado em 30/mai**, e é o pré-registro da linha `P-007` — mas o cabeçalho

### research/tarefas/T-037/outbox/auditoria-fidelidade-stv-s1.md

sha256 (LF) acacdd6397ca17726574762c169bf895485924815ad7275ba27547d9d8a587a8 · 9268 B · 5 linha(s) com hit · claims: C-075, C-076, C-089, C-095, C-097, C-099

L144 [C-075] - **`C-075`, confirmado (24/mai)** — fórmula fechada de `c5(P_p)` via Frobenius de curvas de
L146 [C-075]   linha**: transcrevê-las não cria enunciado novo nem re-demonstra `C-075`;
L147 [C-076,C-089,C-095,C-099] - **`F-09` / `C-076`..`C-089`, `C-095`..`C-099`** — fronteira viva; "derivar c6 via formas
L150 [C-097] - **`C-097` tem parecer crítico bloqueante aberto** — nada nesta entrega se apoia em `C-097`;
L158 [C-075] `C-075`/`F-09`; o legado segue autoritativo; nada aqui vira claim ativo; nenhum `R3` foi

### research/tarefas/T-037/outbox/resultado.md

sha256 (LF) 83fcec8acf8f5f2c382824faca6225c63eff321bd53ff4219a7a85ea1312bb9b · 8386 B · 2 linha(s) com hit · claims: C-075, C-097

L52 [C-075] - **o portão de precedência já achou `C-075` confirmado (24/mai) cobrindo a linha** — fórmula
L55 [C-075,C-097]   não re-demonstra `C-075`. Nada aqui se apoia em `C-097`, que tem parecer bloqueante aberto;

### research/tarefas/T-038/outbox/auditoria-fidelidade-stv-s2.md

sha256 (LF) 0a1c11ee550c03f0398e99f69cfdb1879fa65b24c9513073a3e9c306f66dcedc · 16486 B · 3 linha(s) com hit · claims: C-004, C-046, C-051, C-075, C-097

L140 [C-004,C-046,C-051] `5.38M`, `0.3921`, `C-004`, `C-012`, `C-046`, `C-051`, `P-015`, `P-016`, entre outros) e
L163 [C-075] - **`C-075`, confirmado** — fórmula fechada de `c₅(P_p)` via Frobenius. A linha destes
L166 [C-097] - **`C-097` tem parecer crítico bloqueante aberto** — não é insumo desta transcrição, e

### research/tarefas/T-038/outbox/resultado.md

sha256 (LF) 0ab0915fb4338f1f87d783afae14cbb5ab25bcd81116f4ffc28ab7ab8ecf67d3 · 8344 B · 2 linha(s) com hit · claims: C-075, C-097

L58 [C-075] **O portão de precedência já achou `C-075` confirmado cobrindo esta linha** (fórmula fechada
L61 [C-097] confirmada, o legado segue autoritativo, e nada aqui vira claim ativo. `C-097` tem parecer

### research/tarefas/T-039/outbox/resultado.md

sha256 (LF) 78866978bc0904a8ec1cd6cc1b8e21a95c5fd585be506a839752ceff1d1203c4 · 10964 B · 2 linha(s) com hit · claims: C-075, C-097

L65 [C-075] **O portao de precedencia ja achou `C-075` confirmado cobrindo esta linha** (formula fechada
L70 [C-097] transcritas como declaracao — a fase `preparada` nao as converte em claim. `C-097` tem

### research/tarefas/T-040/outbox/auditoria-fidelidade-stv-s4.md

sha256 (LF) 241a953bc633f8442d6b40541a9db3c47aed0ed29707c64bbae900815d685ac1 · 10273 B · 3 linha(s) com hit · claims: C-075, C-097

L94 [C-075]   `c_5(P_p) = p(p-1)c_3(Gamma)/20` e a ponte Legendre / `T_5`, que e a linha **`C-075`,
L163 [C-075]   linha `C-075` / `F-09`; o legado segue autoritativo;
L167 [C-097] - **nao apoia nada em `C-097`**, cujo parecer critico bloqueante segue aberto;

### research/tarefas/T-040/outbox/resultado.md

sha256 (LF) 8bbdb086e9994430efd24bc4209bfab2a8193a8fca44d81cd276c13309f9eb57 · 14496 B · 2 linha(s) com hit · claims: C-075, C-097

L61 [C-075] **Portao de precedencia: a transcricao nao afirma novidade.** `C-075` esta **confirmado** e
L65 [C-097] afirmacao deste ato se apoia em `C-097`, cujo parecer bloqueante segue aberto.

### research/tarefas/T-041/outbox/auditoria-fidelidade-stv-s5.md

sha256 (LF) 4d9ce6522a2af50e79a137fec61f16c718b1fd22a78e828a7a0cb8b8b8e69d61 · 10055 B · 2 linha(s) com hit · claims: C-075

L77 [C-075] | `B-001-normalizacao-v2-precedente-c075.md` | linhas 39 e 77 | `este briefing NAO pode pedir "promover a R3"`; `classificacao recomendada: NAO "R3 local inedito"` |
L139 [C-075] | `B-001-normalizacao-v2-precedente-c075.md` | 10 | **nao classificado no bundle** — varredura negativa (`R-01..R-13 — nenhuma toca`) |

### research/tarefas/T-041/outbox/propriedade-pendente.md

sha256 (LF) 974b6d4e78215127d13f978df3d56b4e0304e9feffa832ef05a314b962a13666 · 19435 B · 2 linha(s) com hit · claims: C-075

L61 [C-075] | STV-B-001 | research/linhagens/stv/STV-B-001.md | ¦ STV-B-001 ¦ obsidian ¦ research/linhagens/stv/STV-B-001.md ¦ preparada ¦ obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md ¦ 5818e6fc6f1a874b0fbce82548164cb6c9a1762b28e61262335ae19a9ce26a38 ¦ 2026-08-15T00:00:00-03:00 ¦ |
L63 [C-075] | STV-N-001 | research/linhagens/stv/STV-N-001.md | ¦ STV-N-001 ¦ obsidian ¦ research/linhagens/stv/STV-N-001.md ¦ preparada ¦ obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md ¦ 014d558fa9edcbef63e5276a20bf6dd0f84555fe163623085e95c1f383d11b39 ¦ 2026-08-15T00:00:00-03:00 ¦ |

### research/tarefas/T-041/outbox/resultado.md

sha256 (LF) ff6838e4412b6a661d81b4613028fc3aa55e2b82fcfd4177fbc864c5be8f00c0 · 9080 B · 4 linha(s) com hit · claims: C-075, C-097

L68 [C-075] **Portao de precedencia.** `C-075` (confirmado) ja cobre a linha; logo esta transcricao **nao
L70 [C-097] status interno. Nenhuma afirmacao aqui se apoia em `C-097`, que tem parecer bloqueante aberto.
L91 [C-075]   - `B-001-normalizacao-v2-precedente-c075.md` declara a propria classificacao recomendada
L144 [C-097] - **nao promove nem rebaixa claim**, e nao apoia afirmacao em `C-097`;

### research/tarefas/T-042/outbox/propostas.md

sha256 (LF) 36edb281597bf00c2db5a9b52a55748aee4b57b7885463d612ad62ad8215780b · 4380 B · 2 linha(s) com hit · claims: C-109

L35 [C-109] - porque: `OP-024` pediu "anotar o `fronteira3` apontando `C-109`". Nenhum papel do fluxo pode
L52 [C-109]   justamente a fronteira que `C-109` fechou; o defeito e de atribuicao, nao de veredito, e por

### research/tarefas/T-042/outbox/resultado.md

sha256 (LF) 0904bedf12b251fdac0356a6c361fda81e83691dad817e665ee60ba054c77f0a · 17450 B · 20 linha(s) com hit · claims: C-109, C-110, C-111

L21 [C-109]   matemática nova foi produzida. **Não classifico o rigor de `C-109`, de `F-03`/`F-04` nem da
L32 [C-109]   $V_q(x)$ de `C-109` com $q$ fixo, porque essa é a definição literal de $V_q$ na §1 do
L33 [C-109]   `theorem1_proof.md`;
L60 [C-109] O trecho do refutador, `bundle/arquivos/obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md`,
L71 [C-109] Enunciado autoritativo de `C-109`, `bundle/arquivos/obsidian/brain/REGISTRY.md`, **linha 154**,
L125 [C-109] Pelo Corolário 2 (linha 104 do `theorem1_proof.md`), essa hipótese é **equivalente a
L132 [C-109] Corolário 1 (linhas 93-99 do `theorem1_proof.md`) já dá RH por von Koch a partir do mesmo bound.
L212 [C-109] - **linha 40**: `### F-04: Ponte Matemática ↔ Ciência da Computação` — **linha 41**: `- **Status**: 🔒 **RESOLVIDA POR TEOREMA (2026-07-20)** — o gap formal **não** é contingente: C-109 (no-go de Parseval) prova que a rota de variância sobre resíduos **contém** RH ∧ GRH`.
L216 [C-109] **permanece de pé**, porque `F-04` é justamente a fronteira fechada por `C-109`; o que corrijo é a
L224 [C-109] `C-109` como *"⚠️ **REBAIXADO no mesmo dia por varredura de literatura**"*, e `literatura_17.md`
L236 [C-109] 2. **`experiments/exp04_parseval_identity.js`** não foi executado — a §10 das instruções o excluiu
L246 [C-109] 7. **Nenhum status foi decidido.** Não promovo, não retrato, não classifico rigor de `C-109`,
L247 [C-110,C-111]    `C-110`, `C-111`, `F-03`, `F-04` nem da rota do `fronteira3`.
L264 [C-109] símbolo, o $V_q(x)$ definido na linha 27 de `theorem1_proof.md`; que o bound alegado tem a forma
L270 [C-109] **Não afirmo:** que o Corolário 2 esteja correto (não o reprovei; é `C-109`, R4, com prova e
L272 [C-109] barra é `AGENTS.md` §2.5 com o `revisor-integrador`; que `C-109` seja original — `literatura_17.md`
L296 [C-109] | definição de $V_q$ | `obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md`, 26-27 |
L301 [C-109] | enunciado autoritativo de `C-109` e o rebaixamento | `obsidian/brain/REGISTRY.md`, 154 |
L303 [C-109] | `F-04` está `🔒 RESOLVIDA POR TEOREMA` por `C-109` | idem, 40-41 |
L304 [C-109] | `C-109` não é contribuição original | `obsidian/artigos/10_rh_primorial_obstructions/literatura_17.md`, 3-5 e 30-40 |

### research/tarefas/T-042/tarefa.md

sha256 (LF) 327ae19c6f2f19502d59c14a57ecb257c79139e73aa6bf02687b43448dffd417 · 2314 B · 2 linha(s) com hit · claims: C-109

L16 [C-109] # T-042 — a rota CRT do fronteira3 e circular, e quem a refuta e C-109 do proprio projeto
L24 [C-109] Oportunidade de origem: research/oportunidades/OP-024-a-rota-crt-do-fronteira3-e-circular-e-quem-a-refuta-e-c-109-.md (OP-024). Por que vale: O projeto produziu em `C-109` o teorema que mata esta rota e **nunca pos os dois lado a** Custo estimado pela oportunidade: Baixo, e nao envolve matematica nova: anotar o `fronteira3` apontando `C-109` e a NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A medicao e **textual e exata**: o quantificador sobre $q$ nas linhas 104-107.  Se a releitura mostrar que o bound alegado **nao** e $V_q$ com $q$ fixo — por exemplo se houver media sobre modulos escondida na notacao, ou se $P_k\#$ ali variar com $N$ de modo a cair no regime legitimo de BDH —, entao nao ha circularidade, a tarefa falha pelo proprio criterio, e o registro fica como leitura errada de quem abriu esta oportunidade. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

### research/tarefas/T-043/outbox/propostas.md

sha256 (LF) bfc8d89e04725fe65140a61d6fc914f0c7187fa25861e4d69ecfcbbcbcbf5b43 · 6466 B · 15 linha(s) com hit · claims: C-081, C-108

L17 [C-108] ### oportunidade: as duas celulas de E(X) de MED-C108 estao no corte errado, e o defeito e do programa
L19 [C-108] - porque: `MED-C108` publica `E(20000) = 2201.3` e `E(100000) = 9584.3`; a reconstrucao
L34 [C-108] ### oportunidade: a celula de C-108 no REGISTRY cita um arquivo de 4 escalas para uma medicao de 9
L36 [C-108] - porque: a linha 110 abre citando `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`
L40 [C-108]   `research/evidencias/externas/MED-C108-razao-ate-1e6.md`, que ocorre **zero** vezes nos
L41 [C-081]   31.434 bytes do `REGISTRY`. A convencao existe e foi aplicada ao documento-irmao: `MED-C081`
L48 [C-108] - porque: `verify_r09_wall_resultado.md:21` atribui a tabela de `E(X)` ao script
L52 [C-108]   `soma a_p^2/p`**. Os 4 valores que `MED-C108` toma como base de fidelidade nao tem gerador
L53 [C-108]   identificavel. Esta lacuna e **distinta de `OP-109`**, que e sobre o programa de `MED-C108`:
L57 [C-108] ### oportunidade: a celula de C-108 credita ao shuffle §27 uma confirmacao que o shuffle nao produz
L76 [C-108]   **comum aos dois metodos** discutidos em `MED-C108` — exponenciacao modular e tabela de
L78 [C-108]   `MED-C108:91-94` deixa explicitamente aberta a pergunta `§3.5-B3` — se verificar a `10^6`
L87 [C-108] - **recusada** 1 (as duas celulas de E(X) de MED-C108 estao no corte errado, e o defeito e do programa): encaminhar por 'node research/ferramentas/oportunidades.js criar'
L88 [C-108] - **recusada** 2 (a celula de C-108 no REGISTRY cita um arquivo de 4 escalas para uma medicao de 9): encaminhar por 'node research/ferramentas/oportunidades.js criar'
L90 [C-108] - **recusada** 4 (a celula de C-108 credita ao shuffle §27 uma confirmacao que o shuffle nao produz): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### research/tarefas/T-043/outbox/resultado.md

sha256 (LF) 2e634900575c42b1c8ccbe0413f09bd7d7244cee5e28144f0f8d279ceef356f0 · 41783 B · 74 linha(s) com hit · claims: C-018, C-081, C-106, C-108

L12 [C-108] alvo: research/evidencias/externas/MED-C108-razao-ate-1e6.md
L13 [C-108] alvo_entidade: C-108
L24 [C-108] # T-043 — revisão adversarial de `MED-C108`: as três frentes, e o que cada uma mediu
L28 [C-108] documento legado **está dentro do programa de `MED-C108`** — atinge as duas linhas
L35 [C-108] `MED-C108` sobrevivem intactas — o `1.0818` em `10⁶`, o pico em `5·10⁴`, e a
L42 [C-108] **O que eu não faço, e é explícito:** não promovo, não retrato e não classifico `C-108`. O
L44 [C-108] divergência numérica minha contra `MED-C108` é divergência entre **duas implementações**, e
L45 [C-108] não há terceiro árbitro no bundle — o programa que produziu as 9 escalas de `MED-C108` não
L56 [C-108] | `MED-C108-razao-ate-1e6.md` | `354f2cfd…0f4fc7` | ✅ | 4 358 |
L57 [C-108] | `MED-C108-razao-ate-1e6.log.md` | `47d4c195…2372a9` | ✅ | 1 254 |
L59 [C-108] | `verify_r09_wall_resultado.md` | `62a1e2b2…f34549` | ✅ | 3 366 |
L71 [C-108] - **Hipótese:** se `MED-C108` reproduziu as sete escalas publicadas com uma reimplementação
L100 [C-108] O `1136/1136` é exatamente o número que `verify_r09_wall_resultado.md:31` declara —
L121 [C-108] sobre **controle cujo poder ninguém mede**. A tabela de fidelidade de `MED-C108` é exatamente
L141 [C-108] ### 1.1 O que `MED-C108` afirma
L143 [C-108] `research/evidencias/externas/MED-C108-razao-ate-1e6.md:31-33`, verbatim:
L146 [C-108] > publicados em `verify_r09_wall_resultado.md`, e depois as três escalas que o parecer de
L153 [C-108] dentro ou fora dele. Está **dentro**, e decidir isso não precisou do programa de `MED-C108`:
L163 [C-108] `MED-C108:54` publica, verbatim:
L176 [C-108] Sozinha, esta linha não distingue duas hipóteses: **(H1)** o programa de `MED-C108` repete o
L194 [C-106] inerte tem `a_p = 0` por `C-106`. Contribuição nula: o off-by-one é **invisível** em `2 000`,
L206 [C-108] `MED-C108:35-43` compara **uma** coluna: `E/(X/lnX)`. Não compara `E(X)`, não compara `π(X)`,
L213 [C-108] | 20 000 | `verify_r09_wall_resultado.md:28` (publicado) | 1.090 | — |
L216 [C-108] | 20 000 | `MED-C108:54` | **1.0900** | **0.9732** |
L219 [C-108] | 100 000 | `MED-C108:42,56` | **1.1034** | **0.9992** |
L222 [C-108] e não com `MED-C108`.
L225 [C-108] de fidelidade de `MED-C108:42` a **exibe** — `publicado 1.1033`, `medido aqui 1.1034` — sob
L231 [C-108] Estendi a reconstrução às 9 escalas de `MED-C108` (620 s, programa no apêndice), medindo em
L252 [C-108] | `X` | corte `p ≤ X` | corte `p ≤ X` + 1 primo | `MED-C108` publica | casa com |
L260 [C-108] | `X` | quantidade | corte `p ≤ X` | corte + 1 primo | `MED-C108` | `REV-T-033` §2.3 |
L268 [C-108] Logo `MED-C108` não pode ter copiado `9584.3`, `1.1034` e `0.9992` de lugar nenhum: esses
L278 [C-108] Fica coerente também com `MED-C108:47` — *"78.495 primos de boa redução (excluídos 2, 3 e 7)"*
L282 [C-108] ### 1.6 Efeito na conclusão de `MED-C108`: **nenhum.** Digo isso com a mesma ênfase
L285 [C-108] o que `MED-C108` publica confere**:
L287 [C-108] | `X` | `E(X)` medido aqui (corte correto) | `MED-C108` | `E/(X/lnX)` aqui | `MED` | `E/π` aqui | `MED` |
L303 [C-108] **As três conclusões de `MED-C108` sobrevivem à correção, e nenhuma depende das duas células
L314 [C-108] Ou seja: `MED-C108` tem **duas células erradas na quarta casa e um defeito de programa
L324 [C-108] `MED-C108:25-29`, verbatim:
L343 [C-108] exatamente `legendre(v,p) === 1`. Julgo a frente 2 **a favor de `MED-C108`** neste ponto.
L359 [C-106] `a_p = 0`**, quebrando a sanidade CM de `C-106`. O efeito em `E` é `+0.16 %`, que desloca
L363 [C-108] **Conclusão da frente, com as duas direções ditas:** a tabela de fidelidade de `MED-C108`
L365 [C-108] não está presente. Mas `MED-C108` **não reporta a sanidade CM** — o controle direto, que
L374 [C-108]   citada em `MED-C108:91-94` — atravessa esse teto com **qualquer** dos dois métodos, e é ali
L377 [C-108]   `O(X²/ln X)`: quadrático em `X`. Os 794 s declarados em `MED-C108:47` para `10⁶` implicam
L379 [C-108]   abre a década seguinte. Isso importa porque a pergunta que `MED-C108:91-94` declara em
L395 [C-108] > `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`: $E(X)=\sum a_p^2/p \to \pi(X)$
L414 [C-108] `research/evidencias/externas/MED-C108-razao-ate-1e6.md`, que a célula **não cita**. Medi o
L415 [C-108] `REGISTRY` inteiro: as strings `MED-C108` e `razao-ate-1e6` ocorrem **zero** vezes nos 31 434
L418 [C-081] E a convenção existe no próprio `REGISTRY`: o documento-irmão `MED-C081` é citado com caminho
L420 [C-081] `` `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md` ``. A forma de citação
L421 [C-081,C-108] usada para `C-081` não foi usada para `C-108`.
L423 [C-108] **O efeito prático:** um leitor que siga a citação da célula de `C-108` chega a um arquivo com
L430 [C-108] aproximação monotônica de 1. A série medida não é monotônica, e `MED-C108:65-66` diz isso
L442 [C-108] `MED-C108:51,55,59` (`1.0842`, `1.1071`, `1.0818`); `π(X)/(X/lnX)` caindo de `1.1515` a
L443 [C-108] `1.0845` bate com `MED-C108:79-80`; e `78.495` é `π(10⁶) − 3 = 78498 − 3`, consistente com a
L459 [C-108] tabela**. Os 4 valores publicados que `MED-C108` toma como base de fidelidade não têm, no
L461 [C-108] programa de `MED-C108`): é o lado legado da mesma ausência.
L463 [C-018] ### 3.4 Nomenclatura: "2º momento de Sato-Tate" colide com `C-018` no mesmo `REGISTRY`
L466 [C-018] registra `C-018` como *"Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), **NÃO uniforme**"*. E o
L467 [C-108] argumento analítico da fonte legada (`verify_r09_wall_resultado.md:16-17`) deriva
L483 [C-108] **(a) O `RETRACTIONS.md` e a célula nova de `C-108` divergem na forma da escala.** O portão da
L485 [C-108] como `O(X/ln X)`; a célula nova de `C-108` e `MED-C108:84` dizem que `1.09` *"não era um
L492 [C-108] **(b) `MED-C108` não publica controle nenhum.** Nem sanidade CM, nem bound de Hasse, nem
L498 [C-108] **(c) O `estado_epistemico: confirmado_no_escopo` e `rigor: R1` de `MED-C108` foram postos por
L499 [C-108] `preflight`, não por revisão.** O histórico congelado (`MED-C108-razao-ate-1e6.log.md:19-22`)
L510 [C-108] - `E(X) = Σ_{p≤X} a_p²/p` para `y² = x³ + 7`, `p ∉ {2,3,7}`, nas 9 escalas de `MED-C108`, em
L519 [C-108]   lhe atribui: **0 para todos os 8**; e das strings `MED-C108` e `razao-ate-1e6` no `REGISTRY`
L525 [C-108] - **o programa de `MED-C108`** — não existe no repositório (`OP-109`). Tudo o que digo sobre
L529 [C-108] - **`π(X)` de `MED-C108` linha a linha** — conferi as 9 e batem, mas isso é tabela conhecida,
L532 [C-108]   `MED-C108:91-94` declara essa pergunta aberta e ela continua aberta. Acrescento só um dado
L540 [C-108] - toda divergência numérica minha contra `MED-C108` é divergência entre **duas
L543 [C-108]   com `REV-T-033` §2.3 nas duas linhas discriminantes onde `MED-C108` difere, e (iii) a minha
L545 [C-108] - **não promovo, não retrato e não classifico `C-108`.** Ele está marcado confirmado na linha
L582 [C-108] // T-043 — verificacao adversarial de MED-C108. Deterministico, sem semente.

### research/tarefas/T-043/tarefa.md

sha256 (LF) f0caa6b3042cadc72680c1f1b275f4c52c292e6a6ba072b446373fa0ce18af22 · 2492 B · 3 linha(s) com hit · claims: C-108

L16 [C-108] # T-043 — C-108 sustenta-se em razao constante em 4 escalas que nao se mantem fora da decada testada (1.101 em X=2e5); enunciado l
L20 [C-108] A razao E(X)/(X/lnX) que sustenta C-108 no REGISTRY nao e constante: medida em 1.084-1.091 na decada [2e3, 2e4] e em 1.107 / 1.103 / 1.101 em X = 5e4 / 1e5 / 2e5.
L24 [C-108] Oportunidade de origem: research/oportunidades/OP-031-c-108-sustenta-se-em-razao-constante-em-4-escalas-que-nao-se.md (OP-031). Por que vale: C-108 e um resultado NEGATIVO correto e citavel (o estimador mede variancia trivial, nao sinal GRH), mas a linha 110 do REGISTRY o apoia numa constancia que nao existe fora da decada testada. A aparencia de constancia e cancelamento de dois drifts opostos: E(X)/pi(X) sobe de 0.9415 para 0.9729 enquanto pi(X)/(X/lnX) cai de 1.1515 para 1.1201. O enunciado limpo e MAIS FORTE e E(X) -> pi(X): a media de a_p^2/p converge a 1, que e o segundo momento de Sato-Tate, medido em 1.0031 em X = 2e5. Nao fazer deixa um claim confirmado apoiado num artefato de faixa, no mesmo padrao que custou R-13 ao projeto. Custo estimado pela oportunidade: Baixo em execucao, alto em autoridade. A medicao ja esta feita (T-033 e o parecer REV-T-033; programa deterministico em Node, cerca de um minuto ate X = 2e5). O que custa e a autoridade: a linha vive em obsidian/brain/REGISTRY.md, intocavel pelo fluxo, e trocar o suporte de um claim confirmado e revisao cientifica do dono. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Estender a medicao a X = 1e6 e comparar E(X) com pi(X) e com X/lnX. Se |E(X)/pi(X) - 1| NAO decrescer monotonicamente e a razao E/(X/lnX) permanecer dentro de 0.5% de 1.09 em X = 1e6, a constancia declarada esta certa e esta oportunidade morre. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

### research/tarefas/T-045/outbox/propostas.md

sha256 (LF) e2645a2bfed4e7b6094ae288184b13fbf7eebe34fce0e524c7a3e8102a7a4984 · 14194 B · 3 linha(s) com hit · claims: C-108

L20 [C-108]   e sobrevive ao diagnostico de variancia trivial `O(X/ln X)` de `C-108`, ou o valor e artefato do
L27 [C-108]   expoente (assinatura de variancia trivial, ordem-invariante, como `verify_r09_wall_resultado.md`
L28 [C-108]   mede para `C-108`), o valor esta derrubado e a saida indicada e a (2).

### research/tarefas/T-045/outbox/resultado.md

sha256 (LF) 7f21e19ba42d9ef7b569c97ffa1bb5f757e2fdebc7818346b7ca555d4c7eda9a · 38085 B · 14 linha(s) com hit · claims: C-004, C-010, C-019, C-032, C-034, C-046, C-106, C-107, C-108

L141 [C-032] | R-08 | 11 | 227 | data; evidencia `dispersao_v2.cpp` com/sem crase |
L150 [C-032] ausente contra `—`; `R-08`, `dispersao_v2.cpp` com e sem crase) e **5 so de data** (`R-05`, `R-06`,
L194 [C-010,C-019,C-106,C-107] | `REGISTRY.md:21` | `- **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), **C-106, C-107** …` | nao |
L195 [C-108] | `REGISTRY.md:22` | `- **Claims retratados**: C-012, C-013 (R-09, R-10) — **mecanismo agora explicado por C-108**` | sim, em par |
L200 [C-004,C-034,C-046] `C-004`, `C-034`, `C-046` e, desde 14/ago, `C-012` (`REGISTRY.md:100`).
L206 [C-010,C-019]    (*"C-010–C-019 (exceto C-012, C-013 retratados)"*) e a saida (3) nao a toca. A contradicao
L238 [C-108] | `verify_r09_wall_resultado.md:42-43` | *"o detrend, como no R-10, faz o resíduo decair por construção"* … *"É a mesma obstrução estrutural do R-09/R-10"* | contra, por mecanismo |
L252 [C-108] converge a `0.894`, e esse valor sobrevive ao diagnostico de variancia trivial de `C-108`? E
L385 [C-108] - se `C-108`, verificado ate `X = 10⁶`, autoriza retratar claims medidos a `10⁸`–`10⁹`;
L400 [C-108]   `C-012`, `C-013`, `R-10` ou `C-108` foi tocado. As tres saidas de `OP-053` sao edicoes no legado
L435 [C-010,C-019,C-106,C-107] | a linha 21 existe como o parecer descreve (`grep -n -F "C-013" bundle/arquivos/legacy/brain/REGISTRY.md`) | **3** linhas — **21**, 22 e 101 —, e a 21 e `- **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), **C-106, C-107** …` | confere; o item 1 se faz |
L452 [C-010,C-019,C-106,C-107] `- **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), **C-106, C-107** …` e
L467 [C-010,C-019] >    (*"C-010–C-019 (exceto C-012, C-013 retratados)"*) e a saida (3) nao a toca. A contradicao
L516 [C-032] > evidencia ausente contra `—`; `R-08`, `dispersao_v2.cpp` com e sem crase) e **5 so de data**

### research/tarefas/T-049/outbox/propostas.md

sha256 (LF) 04021a3f4d250a7223229641c63c797954cacc3cf165fe286aab248e36239ef0 · 11284 B · 5 linha(s) com hit · claims: C-004, C-033, C-034, C-045, C-046, C-101, C-108, C-109, C-111

L39 [C-004,C-034,C-046] - porque: `prova-contexto.md` mandou registrar isto como conflito C3 desta montagem, e a medicao reconferida contra as fontes congeladas e que `REGISTRY.md:21`, `REGISTRY.md:22`, `F-02_curvas_elipticas.md:7` e `F-02_curvas_elipticas.md:30` afirmam a retratacao de C-013 enquanto `RETRACTIONS.md` nao a registra (`grep -F "C-013"` e `grep -F "0.894"` dao zero nas 13 entradas; `R-09` retrata o enunciado de C-012 e `R-10` retrata `"theta_S1=0.363"`, numero e estimador diferentes), e a linha 101 do mesmo REGISTRY ainda carrega warning e nao a marca de retratacao aplicada a C-012, C-004, C-034 e C-046; o que se perde ao nao fazer e que o defeito de desenho fica no criterio e nao no registro — quem escrever o proximo criterio de morte sobre esta linha vai repetir a mesma omissao; e o ganho e que a proxima tarefa sobre a linha 101 nasca com a saida "claim retratado" prevista; duplicata buscada e PARCIAL: `OP-136` e `OP-156` ja medem a retratacao afirmada e nao registrada, e esta proposta NAO as duplica porque o alvo aqui e o criterio de morte que nao previu a saida, nao o acervo — se o revisor julgar que cabe como anotacao em OP-136 em vez de oportunidade nova, e leitura legitima e eu nao a disputo
L54 [C-034,C-046] ### oportunidade: RC-T-049 cita as linhas 153 e 168 do REGISTRY para C-034 e C-046 e na copia congelada elas estao em 154 e 169, deslocamento de +1 que nao ocorre nas tres referencias anteriores do mesmo parecer
L57 [C-004,C-033,C-034,C-045,C-046] - porque: medindo a copia congelada em `research/tarefas/T-049/bundle/arquivos/fontes-legadas/brain/REGISTRY.md` (bundle `03372e59`, sha256 do REGISTRY `c11f467a`) com `Select-String -Pattern '^\| C-034 \||^\| C-046 \|'`, `C-034` esta na linha 154 e `C-046` na 169, enquanto as linhas 153 e 168 nomeadas pelo achado 1 de `RC-T-049` contem `C-033` e `C-045`, ambas com status aprovado; as outras tres referencias do mesmo parecer conferem exatamente (92 `C-004`, 100 `C-012`, 101 `C-013`), e um deslocamento de exatamente +1 em duas referencias e nao nas tres anteriores e assinatura de linha inserida entre a 101 e a 153, nao de erro de leitura; o que se perde ao nao fazer e que qualquer releitura futura do parecer aponta para linhas erradas e o proximo leitor conclui que o parecer errou, quando a hipotese mais provavel e que o arquivo mudou depois; o teste que decide e comparar o sha256 do REGISTRY congelado no bundle `002f1c58` de 19/ago com o `c11f467a` desta rodada, e nao foi executavel na etapa 1 porque o bundle antigo nao esta dentro deste; o que NAO cai e o achado 1: as celulas citadas verbatim para `C-034` (`Drift ln(x) + confirmation bias`) e `C-046` (`pi-li dominado por zeros`) batem palavra por palavra com as linhas 154 e 169, e o argumento do parecer nao depende do numero da linha; duplicata buscada por `153`, `168`, `C-034`, `C-046` e `deslocamento` nas pecas de research congeladas neste bundle, com zero acertos
L62 [C-046,C-101,C-108,C-109,C-111] - porque: na linha 155 o `C-109` traz o simbolo de aviso DENTRO do texto da coluna `Claim` (`**Teorema - No-Go de Parseval (R4; [aviso] resultado CONHECIDO - ver evidencia).**`) enquanto o `Status` real dele e aprovado, de modo que uma varredura que classifique pelo primeiro simbolo da linha conta `C-109` como nao-aprovada; alem disso as celulas `Claim` de `C-046`, `C-101`, `C-108`, `C-109` e `C-111` contem `|` de LaTeX (`\|pi-li\|`, `\|psi(x,chi)\|`), o que quebra qualquer split por `|` e desloca todas as colunas seguintes; o que se perde ao nao fazer e que os dois modos de erro sao SILENCIOSOS e produzem contagem plausivel: eu mesmo os cometi na primeira passada desta rodada e obtive 9 linhas nao-aprovadas quando sao 8, e li a celula `Evidencia` de `C-046` como `bounded -> RH~~`, que e pedaco do Claim; medido sobre a copia congelada em `bundle/arquivos/fontes-legadas/brain/REGISTRY.md` do bundle `03372e59`, onde ha 80 linhas `| C-NNN |`, 72 aprovadas e 8 nao-aprovadas; o conserto e um parser posicional que respeite escape de `|`, ou um teste de contagem com valor esperado fixado; isto alcanca todo leitor futuro do REGISTRY e nao so `C-013`, e e vizinho de `OP-202` sem duplica-la, porque `OP-202` e sobre a CONVENCAO da coluna e esta e sobre a LEITURA MECANICA da tabela; duplicata buscada por `parser`, `split`, `LaTeX`, `contagem` e `C-109` nas pecas de research congeladas neste bundle, com zero acertos
L66 [C-034,C-046] - **recusada** 5 (RC-T-049 cita as linhas 153 e 168 do REGISTRY para C-034 e C-046 e na copia congelada elas estao em 154 e 169, deslocamento de +1 que nao ocorre nas tres referencias anteriores do mesmo parecer): proposta de defeito sem '- classe:'; quem mediu precisa declarar a classe antes do encaminhamento

### research/tarefas/T-049/outbox/resultado.md

sha256 (LF) 7450fcd6db7f08ede2fa1918ae5b8e8d182d58036e6b217c821899c0b0629ad9 · 31385 B · 18 linha(s) com hit · claims: C-004, C-033, C-034, C-045, C-046, C-081, C-091, C-097, C-107, C-108, C-109, C-111

L232 [C-004,C-034,C-046] `Select-String -Path 'fontes-legadas\brain\REGISTRY.md' -Pattern '^\| C-034 \||^\| C-046 \||^\| C-004 \||^\| C-012 \||^\| C-013 \|'`
L236 [C-004] | 92 | `C-004` | `❌ R-04` | `Red team: β=1.38, depois k log k` | razao do `❌` |
L239 [C-034] | 154 | `C-034` | `❌ R-08` | `Drift ln(x) + confirmation bias` | razao do `❌` |
L240 [C-046] | 169 | `C-046` | `❌ R-03` | `π-li dominado por zeros` | razao do `❌` |
L260 [C-109] conhecido e eu o corrigi a mao: ele devolveu **9** nao-aprovadas porque conta `C-109`
L271 [C-081,C-097,C-107] dentro da propria celula `Evidencia`** — linhas 109 (`C-107`), 130 (`C-081`), 141 (`C-097`),
L272 [C-081,C-091,C-109,C-111] 142 (`C-112`), 155 (`C-109`), 157 (`C-111`) e 207 (`C-091`). O caso extremo e `C-081`, cuja
L343 [C-034,C-046] ### A5 — `RC-T-049` cita as linhas 153 e 168 para `C-034` e `C-046`; na copia congelada elas estao em 154 e 169
L347 [C-034,C-046] - **Observado:** `C-034` esta na linha **154** e `C-046` na **169**
L349 [C-034,C-046]   `Select-String -Pattern '^\| C-034 \||^\| C-046 \|'`). As linhas 153 e 168 que o parecer
L350 [C-033,C-045]   nomeia contem `C-033` e `C-045`, ambas `✅`. As outras tres referencias do parecer conferem
L351 [C-004]   exatamente: 92 (`C-004`), 100 (`C-012`) e 101 (`C-013`);
L355 [C-034] - **O que NAO muda:** as **celulas** que o parecer cita verbatim para `C-034`
L356 [C-046]   (`Drift ln(x) + confirmation bias`) e `C-046` (`π-li dominado por zeros`) batem palavra por
L368 [C-109] - **Observado:** a linha 155 (`C-109`) traz `⚠️` **dentro do texto da coluna `Claim`**
L371 [C-109]   `C-109` como nao-aprovada e erra;
L378 [C-046]   quebram o `split` por `|` — foi assim que a minha primeira passada tambem leu `C-046` errado.
L391 [C-108] - **nao julguei o merito de `C-108`** (`REGISTRY:108`), que declara que o estimador `Σa_p/√p`

### research/tarefas/T-051/outbox/resultado.md

sha256 (LF) a41e2872219a878647b49fc5b8b124bdbda3603b810865c7a6846ba0cac83244 · 10209 B · 2 linha(s) com hit · claims: C-075, C-097

L129 [C-075] 3. **a transcrição não afirma novidade.** O portão de precedência da montagem achou `C-075`
L134 [C-097] 4. **`C-097` não sustenta nada aqui.** Tem parecer crítico bloqueante aberto, e nenhuma

### research/tarefas/T-052/outbox/avaliacao.revisao_critica.md

sha256 (LF) 54c1e74f712aff08b0d4eccb84f1c000dc03fedf4c335dd1e90a75ae13bad190 · 14157 B · 12 linha(s) com hit · claims: C-078, C-081

L25 [C-081] `MED-C081`). Por isso **não aceitei nenhum número por herança**: recompilei o `.c` do
L37 [C-081] `omega-paley-exato.c`, reexecutou os dois `.js` legados, remediu os três critérios de morte,
L50 [C-081] complexity_analysis.js: 97 linhas, 0 ocorrencias de "1.17"
L51 [C-078,C-081] pattern_search.js P7: 5 primos, linha p=13 imprime 1.170, media das 5 = 1.1742
L66 [C-081] ### Achado 1 — `bloqueante` — o texto proposto para a célula de `C-081` declara a amostra de **116** primos e reporta sobre ela dois números que são da amostra de **95**
L68 [C-081] A §6 propõe, para o campo `Claim` da célula de `C-081` em `legacy/brain/REGISTRY.md` §2:
L96 [C-081]    traz o cabeçalho *"Amostra declarada por `C-081` (95 primos, `13 ≤ p ≤ 1201`)"* e ali
L128 [C-081] `complexity_analysis.js`), que a rodada 2 rebaixou corretamente a inferência datada. É outra,
L136 [C-078,C-081] **Construí a rival e ela morre, por medição.** `pattern_search.js` calcula `omega0` chamando
L154 [C-081]   `1.17` em 97 linhas de `complexity_analysis.js` executado, média `1,5512` fora de
L191 [C-081]   mede que a nota de alerta **já publicada** na célula de `C-081` (linha 130) afirma a perna
L210 [C-081] - **não abro nada sobre as três anomalias de `MED-C081`** (`OP-204`, `OP-205`, `OP-206`) nem

### research/tarefas/T-052/outbox/propostas.md

sha256 (LF) 6d09c411d78a77b6ce47dbbec819fdd475df368f14b00e621f25ab08c37e351d · 8598 B · 6 linha(s) com hit · claims: C-081

L32 [C-081] ### oportunidade: a nota de alerta ja publicada na celula de C-081 afirma sem ressalva a mesma perna que o achado 1 de RC-T-052 proibiu de afirmar
L35 [C-081] - porque: `RC-T-052` achado 1 (bloqueante) mede que a perna "o rotulo consistente com omega=O(log p) e falso" repousa no passo Graham-Ringrose (1990) que ninguem nesta cadeia leu na fonte, e que por isso ela nao pode ser afirmada como estabelecida em superficie append-only; o reescope do dono adotou a saida 1, que manda a perna descer a contestado. Mas a nota de alerta da secao 2.4 que HOJE vive na celula de C-081 em `legacy/brain/REGISTRY.md` (linha 130, lida no bundle desta tarefa) ja afirma essa perna sem nenhuma ressalva, em superficie canonica, nestas palavras: "O rotulo consistente com omega=O(log p) e **falso por citacao**: omega(P_p) >= n(p) (...) e Graham-Ringrose (1990) da n(p)=Omega(log p . log log log p) para infinitos p => omega/log p ilimitado. Essa cota e o **estado da arte publicado** para cliques de Paley". Procurei ressalva na celula inteira e nao ha: nenhum `[LIDO`, nenhuma mencao a que a citacao nao foi conferida na fonte, nenhuma marca de que a afirmacao e herdada de `MED-C081` secao 6 em vez de medida. O defeito importa porque a nota foi posta como SINALIZACAO da secao 2.4 — a propria tarefa T-052 e `MED-C081` secao 7 dizem, com todas as letras, que ela "NAO e a retratacao" — e sinalizar suspeita acabou publicando uma conclusao: um leitor da celula hoje le a falsidade de O(log p) como fato do registro. O achado 1 fecha a porta da linha append-only futura e nao alcanca a nota que ja passou por ela, e nem a rodada 1 nem o parecer mediram isso. O conserto e barato e ja esta escrito: `RES-T-052` rodada 2 secao 4.4 propoe o texto de contestacao que substitui a afirmacao sem ressalva, e a secao 6 propoe o campo Status com os dois vereditos separados — falta so quem enacta aplica-lo a celula. Ao nao fazer, a tarefa termina tendo consertado o texto que ia ser escrito e deixado de pe, na mesma celula, o texto que ja estava escrito com o mesmo defeito. Relacionada a `OP-209` (que mede a ausencia de marcador de profundidade em `MED-C081` secao 6, a montante) e distinta dela: esta mede a propagacao a jusante, na superficie canonica, e morre se a celula de C-081 ja carregar ressalva sobre o passo 2 que eu tenha lido errado.
L40 [C-081] - **recusada** 1 (a nota de alerta ja publicada na celula de C-081 afirma sem ressalva a mesma perna que o achado 1 de RC-T-052 proibiu de afirmar): encaminhar por 'node research/ferramentas/oportunidades.js criar'
L44 [C-081] > Uma so, e e sobre instrumento, nao sobre C-081. Segue a nota de forma da rodada 2: o
L55 [C-081] - **recusada** 1 (a nota de alerta ja publicada na celula de C-081 afirma sem ressalva a mesma perna que o achado 1 de RC-T-052 proibiu de afirmar): encaminhar por 'node research/ferramentas/oportunidades.js criar'
L64 [C-081] > - **1** (nota de alerta já publicada na célula de C-081) — decidida por `agente-3` em

### research/tarefas/T-052/outbox/resultado.md

sha256 (LF) 5715d320ce4b24bd550bb03a1f78aa2d99276193366c6b1edf2c9c4383084026 · 39669 B · 35 linha(s) com hit · claims: C-076, C-078, C-081

L58 [C-081] levantadas contra `MED-C081`. **A medição sobreviveu à crítica.**
L85 [C-081] gcc -O2 -o omega_paley omega_paley.c -lm    # de bundle/arquivos/research/evidencias/omega-paley-exato.c
L88 [C-081] node complexity_analysis.js > ca.out        # de bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/
L89 [C-078,C-081] node pattern_search.js      > ps.out        # idem
L104 [C-081] | quantidade (95 primos, `13 ≤ p ≤ 1201`) | `MED-C081` §4 | `RES-T-052/r1` §4.3 | **minha execução** |
L123 [C-081] | alguma execução de `complexity_analysis.js` produzir `ω₀/ln p ≈ 1,17` sobre 95 primos | `grep -c` de `1.17` em `ca.out` = **0**, em 97 linhas de saída | **não** |
L148 [C-081]   não tem produtor nomeado em lugar nenhum desta cadeia. `MED-C081` §6 o sustenta com a frase
L151 [C-081]   confirmo lendo `MED-C081` §6 dentro do bundle: procurei `LIDO` no arquivo e não há
L185 [C-076,C-078,C-081] R-NN | 24/mai/2026 (registro 21/ago/2026) | "C-081: Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)" — a AFIRMAÇÃO NUMÉRICA, e só ela; o rótulo "consistente com ω=O(log p)" da mesma célula NÃO é retratado por esta linha, vai a CONTESTADO (ver REGISTRY §2, célula C-081, nota de contestação) | CAUSA ÚNICA — MIGRAÇÃO DE ESCOPO: o 1,17 não é medida da amostra que a célula declara. Medição exata de ω(P_p) sobre os 95 primos p≡1(mod 4), 13≤p≤1201: média de ω/ln p = 1,5512 (razão adimensional), faixa [1,0589 em p=17; 1,9263 em p=853], deriva 1,4123 (n=47, p≤557) → 1,6872 (n=48, p≥569), e ω(P₁₂₀₁)=13 em contagem, contra os ~8,3 que 1,17 implicaria. COMO SE SABE QUE É MIGRAÇÃO E NÃO ERRO DE CÁLCULO (evidência da causa única, não segunda causa): o valor 1.170 é impresso pela tabela P7 de pattern_search.js — evidência de C-078 — sobre 5 primos (13,17,29,37,41), e a média dessas 5 razões como impressas vale 1,1742; a evidência que C-081 cita, complexity_analysis.js, roda 8 primos, mede tempo de swap e não imprime ω/ln p em lugar nenhum (0 ocorrências de "1.17" em 97 linhas de saída executada). LIMITE DESTA ATRIBUIÇÃO, declarado e não escondido: ela é INFERÊNCIA DATADA, não fato — o que foi executado é o estado dos dois scripts em 21/ago/2026, e o repositório não guarda o estado deles em 24/mai (OP-210), logo a hipótese rival "uma versão anterior de complexity_analysis.js imprimia a razão sobre amostra maior" não é excluível por artefato. A RETRATAÇÃO NÃO DEPENDE DELA: 1,5512 e ω(P₁₂₀₁)=13 são fatos sobre ω(P_p) e valem qualquer que seja o script que gerou o 1,17. Sobrevive intacta a conjectura ω(P_p)=O(polylog p). C-076 e C-078 NÃO são tocados: mediram o que mediram, em 8 e em 5 primos, e estão certos no escopo deles | research/evidencias/externas/MED-C081-omega-exato-ate-1493.md; regenerável em 2,6 s por research/evidencias/omega-paley-exato.c (116 primos até p=1493, Tomita MCQ com redução arco-transitiva, cross-check sem a redução 21/21 idênticos em p≤200, âncoras 5/5); OP-105; T-052/RES-T-052 rodada 2; parecer RC-T-052
L193 [C-076,C-078,C-081] | R-NN | "C-081: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)" — **só a afirmação numérica**. O rótulo "consistente com ω=O(log p)" da mesma célula **não** é retratado aqui: vai a **contestado** (§2, célula C-081) | 24/mai (registro 21/ago) | **Causa única — migração de escopo:** o 1,17 não é medida dos 95 primos declarados. Exato sobre a amostra da célula: média **1,5512**, faixa [1,0589; 1,9263], deriva 1,4123 → 1,6872 (corte em p=569), **ω(P₁₂₀₁)=13** (não ~8,3). *Evidência da causa* (não segunda causa): 1.170 é a linha p=13 da tabela P7 de `pattern_search.js` (evidência de **C-078**, 5 primos p≤41; média das 5 como impressas = 1,1742), e `complexity_analysis.js`, a evidência citada, roda 8 primos, mede tempo de swap e nunca imprime essa razão. **A atribuição a `pattern_search.js` é inferência datada de 21/ago, não fato:** o repositório não guarda o estado de 24/mai dos dois `.js` (`OP-210`), e a retratação não depende dela. **Sobrevive ω = O(polylog p)**. C-076 e C-078 intactos | `MED-C081-omega-exato-ate-1493.md`, `omega-paley-exato.c` (2,6 s, 116 primos); OP-105; T-052 (r2); RC-T-052 |
L203 [C-081] `C-081` em `legacy/brain/REGISTRY.md` §2, ao lado da substituição da §6:
L206 [C-081] ⚠️ CONTESTADO (não retratado) — o rótulo "consistente com ω=O(log p)": o argumento que o tornaria falso é a cadeia de MED-C081 §6 — passo 1, ω(P_p) ≥ n(p) porque {0,…,n(p)-1} é clique (verificado numericamente: 0 violações em 116 primos, MED-C081 §2); passo 2, Graham–Ringrose (1990), n(p)=Ω(log p·log log log p) para infinitos p; logo ω/log p ilimitado. O passo 2 é o único que produz a falsidade e NINGUÉM NESTA CADEIA O LEU NA FONTE: MED-C081 §6 o sustenta com a frase "Citação conferida contra a literatura em 2026-08-16", sem teorema, sem página e sem marcador de profundidade (OP-209, aberta). Por revisor-critico.md §7, argumento apoiado em fonte não lida é retratação PENDENTE, que suspende e não derruba. Efeito: o rótulo fica registrado como disputa aberta e NÃO sustenta resultado novo nem entra em preprint (taxonomia estados.md: contestado "impede uso silencioso como premissa"). O que a medição desta cadeia sustenta por conta própria é mais fraco e é um fato: ω/ln p não é constante na faixa medida — sobre os 95 primos, 13 <= p <= 1201, cresce de 1,4123 (n=47, p <= 557) para 1,6872 (n=48, p >= 569) entre as metades, e sobre os 116 medidos chega a 2,0945 em p=1289 —, o que basta para derrubar o 1,17 e NÃO basta para derrubar O(log p), porque 116 primos não decidem ilimitação. Para o rótulo subir a retratado falta uma linha: o enunciado de Graham–Ringrose (1990) registrado com marcador de profundidade [LIDO — §N, Teorema N.N] por quem tenha acesso ao artigo. Enquanto isso não existir, esta contestação é o estado correto.
L225 [C-081] | linha `R-NN` (§4.2/§4.3) | **migração de escopo** | a citação errada de evidência (`complexity_analysis.js` não imprime a razão) entra rotulada *"COMO SE SABE QUE É MIGRAÇÃO"* — é a evidência da causa, resposta à pergunta *"como se sabe"*, e o texto diz isso com todas as letras | **1** |
L233 [C-081] A célula de `C-081` em `legacy/brain/REGISTRY.md` §2 (fronteira F-09) hoje carrega o
L239 [C-081] | ID | `C-081` |
L242 [C-081] | Evidência | `research/evidencias/omega-paley-exato.c` (Tomita MCQ com redução arco-transitiva; 2,6 s; cross-check sem a redução: 21/21 idênticos em `p ≤ 200`; âncoras 5/5), `MED-C081-omega-exato-ate-1493.md` |
L245 [C-078] A tabela empírica de 5 primos que `C-078` produziu **permanece onde está**, como evidência de
L246 [C-078,C-081] `C-078`, correta no escopo dele. A que a substitui em `C-081` é a exata:
L248 [C-081] **Amostra declarada por `C-081` (95 primos, `13 ≤ p ≤ 1201`)**
L252 [C-081] | média de `ω/ln p` (razão adimensional) | **1,5512** | `omega-paley-exato.c` → `exato.csv`, filtro `13 ≤ p ≤ 1201` |
L287 [C-081] **Nota para quem enactar:** `MED-C081` §5 escreve `1,9380` para `p=1373` e a §9 do mesmo
L325 [C-081] `C-081` em `legacy/brain/REGISTRY.md` (lida no bundle, linha 130) afirma, sem nenhuma
L333 [C-081] `MED-C081` §7 dizem os dois, com todas as letras, que ela *"NÃO é a retratação"*. Mas ela
L339 [C-081] passo 2. Fiz, dentro do bundle — `grep -n 'C-081'` em `legacy/brain/REGISTRY.md`, linha 130
L354 [C-081] As três que `RES-T-052/r1` §6 levantou contra `MED-C081` (o `26/26` que são `21/21`, o
L359 [C-081] porque o texto de §4.4 não afirma o passo 1 como medição minha, e sim como o que `MED-C081`
L367 [C-078,C-081] | **2** — provenance não excluível | `maior` | §4.2, §4.3 | a atribuição a `pattern_search.js` passou de fato a **inferência datada de 21/ago**, com o rival nomeado, a limitação de `OP-210` citada, e a declaração de que a retratação não depende dela |
L385 [C-081]   §4.4 a cita como o que `MED-C081` §2 registra, não como medição minha;
L386 [C-078,C-081] - **a atribuição do `1,17` a `pattern_search.js` não é excluível**, e o texto de retratação
L387 [C-078,C-081]   agora diz isso. O que eu medi é que o `pattern_search.js` **de hoje** imprime `1.170` na
L388 [C-081]   linha `p=13` e que o `complexity_analysis.js` **de hoje** não imprime a razão. O histórico
L399 [C-081]   rodada 1 declarou `R1` por igualdade com `MED-C081` e registrou em `OP-208` que a escala
L404 [C-076,C-078] - **não toquei `C-076` nem `C-078`.** `OP-178` segue aberta por conta própria.
L463 [C-081] ⚠️ CONTESTADO (não retratado) — o rótulo "consistente com ω=O(log p)": o argumento que o tornaria falso é a cadeia de MED-C081 §6 — passo 1, ω(P_p) ≥ n(p) porque {0,…,n(p)-1} é clique (verificado numericamente: 0 violações em 116 primos, MED-C081 §2); passo 2, Graham–Ringrose (1990), n(p)=Ω(log p·log log log p) para infinitos p; logo ω/log p ilimitado. O passo 2 é o único que produz a falsidade e NINGUÉM NESTA CADEIA O LEU NA FONTE: MED-C081 §6 o sustenta com a frase "Citação conferida contra a literatura em 2026-08-16", sem teorema, sem página e sem marcador de profundidade (OP-209, aberta). Por revisor-critico.md §7, argumento apoiado em fonte não lida é retratação PENDENTE, que suspende e não derruba. Efeito: o rótulo fica registrado como disputa aberta e NÃO sustenta resultado novo nem entra em preprint (taxonomia estados.md: contestado "impede uso silencioso como premissa"). O que a medição desta cadeia sustenta por conta própria é mais fraco e é um fato: ω/ln p não é constante na faixa medida — cresce de 1,4123 para 1,6872 entre as metades e chega a 2,0945 em p=1289 —, o que basta para derrubar o 1,17 e NÃO basta para derrubar O(log p), porque 116 primos não decidem ilimitação. Para o rótulo subir a retratado falta uma linha: o enunciado de Graham–Ringrose (1990) registrado com marcador de profundidade [LIDO — §N, Teorema N.N] por quem tenha acesso ao artigo. Enquanto isso não existir, esta contestação é o estado correto.
L469 [C-081] ⚠️ CONTESTADO (não retratado) — o rótulo "consistente com ω=O(log p)": o argumento que o tornaria falso é a cadeia de MED-C081 §6 — passo 1, ω(P_p) ≥ n(p) porque {0,…,n(p)-1} é clique (verificado numericamente: 0 violações em 116 primos, MED-C081 §2); passo 2, Graham–Ringrose (1990), n(p)=Ω(log p·log log log p) para infinitos p; logo ω/log p ilimitado. O passo 2 é o único que produz a falsidade e NINGUÉM NESTA CADEIA O LEU NA FONTE: MED-C081 §6 o sustenta com a frase "Citação conferida contra a literatura em 2026-08-16", sem teorema, sem página e sem marcador de profundidade (OP-209, aberta). Por revisor-critico.md §7, argumento apoiado em fonte não lida é retratação PENDENTE, que suspende e não derruba. Efeito: o rótulo fica registrado como disputa aberta e NÃO sustenta resultado novo nem entra em preprint (taxonomia estados.md: contestado "impede uso silencioso como premissa"). O que a medição desta cadeia sustenta por conta própria é mais fraco e é um fato: ω/ln p não é constante na faixa medida — sobre os 95 primos, 13 <= p <= 1201, cresce de 1,4123 (n=47, p <= 557) para 1,6872 (n=48, p >= 569) entre as metades, e sobre os 116 medidos chega a 2,0945 em p=1289 —, o que basta para derrubar o 1,17 e NÃO basta para derrubar O(log p), porque 116 primos não decidem ilimitação. Para o rótulo subir a retratado falta uma linha: o enunciado de Graham–Ringrose (1990) registrado com marcador de profundidade [LIDO — §N, Teorema N.N] por quem tenha acesso ao artigo. Enquanto isso não existir, esta contestação é o estado correto.

### research/tarefas/T-052/tarefa.md

sha256 (LF) d53086f249c2328178ac1d3f751bc378bf732bf3686cf672cae0abf44c6e9c3f · 1515 B · 1 linha(s) com hit · claims: C-081

L16 [C-081] # T-052 — corrigir o rotulo de amostra nas duas pecas propostas para C-081

### research/tarefas/T-053/outbox/propostas.md

sha256 (LF) 4a4f239b5703498d2e2a27319271800b025ba1313db48be9a32ae0bc3b78abb6 · 13580 B · 4 linha(s) com hit · claims: C-074

L56 [C-074] ### tarefa: a forma fechada em (p,u) das orbitas sobreviventes e o mesmo objeto que C-074 publicou por Somas de Jacobi
L58 [C-074] - objetivo: as formas fechadas medidas em T-053 para 29 orbitas de c4(Gamma_e), do tipo T_O(p) = c*(p-5)*(p-2-2u^2) com p = u^2 + v^2 e u impar, sao algebricamente redutiveis a c4(P_p) de C-074, registrado como polinomial em (p,u) via Somas de Jacobi, ou sao objeto distinto.
L60 [C-074] - porque: as Instrucoes de T-053 registram C-074 como colisao de NOTACAO a nao cruzar, porque o objeto e c4(P_p) e nao c4(Gamma_e), mas o que T-053 mediu nao e o simbolo e sim a FORMA — polinomial em (p,u) com p = u^2 + v^2 — e foi busca por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como inedita, enquanto o portao de precedencia da montagem mediu ausencia de simbolos e nao de formas.
L65 [C-074] - **criada** `T-075` — a forma fechada em (p,u) das orbitas sobreviventes e o mesmo objeto que C-074 publicou por Somas de Jacobi

### research/tarefas/T-053/outbox/resultado.md

sha256 (LF) a61de9f2d563497aacbedd099202c3df9e170efda5ff594c2b4bc10da7f7174e · 33046 B · 1 linha(s) com hit · claims: C-074

L352 [C-074] Registro tambem, sem cruzar: as Instrucoes anotam `C-074` (confirmado) como `c4(P_p)` via

### research/tarefas/T-053/outbox/revisao-critica.md

sha256 (LF) ce8aa055269a4b35ad9bb360a78e0ec646f44125ae43f438ad2c4695dcb6e839 · 17653 B · 1 linha(s) com hit · claims: C-074

L234 [C-074]   simbolo, com `C-074` por Somas de Jacobi);

### research/tarefas/T-054/outbox/propostas.md

sha256 (LF) ba6c1c4c9862e19af2e6a4de6bb4c658c8a86a4693117531aed4cab81285f053 · 7163 B · 1 linha(s) com hit · claims: C-081

L25 [C-081] - porque: `T-054` fechou o valor (`2ln2`, nao `3/2`) mas nao pode fechar a procedencia — literatura externa e limite 1 declarado da montagem, o papel `agente-cientifico` proibe sair do bundle, e o precedente `OP-106`/`C-081` so virou "teorema conhecido" por citacao nomeada. A identidade do item 7 ja e Legendre [conhecido] (resultado secao 6.1); so a assintotica resta. Termos sugeridos: `Omega(binomial(2n,n))`, `total number of prime factors of central binomial coefficient`, `2 log 2 pi(n)`, e a particao `p in (n/(k+1), 2n/(2k+1)]` como metodo.

### research/tarefas/T-054/outbox/resultado.md

sha256 (LF) c73614f4fef690b83e921fb826adbe91b4bc1182cbf519b3149c0b400954ef24 · 41695 B · 2 linha(s) com hit · claims: C-081

L323 [C-081] não é evidência de originalidade lá fora**, e o precedente `OP-106`/`C-081` só virou
L344 [C-081] - **acesso a literatura externa** (a mesma faixa que `OP-105`/`OP-106` usaram para `C-081`),

### research/tarefas/T-054/outbox/revisao-critica.md

sha256 (LF) 834e213f0e838eb47724922bfb1fc69349e6bcf30eeeeb3b36dcd611aab8d55e · 17523 B · 1 linha(s) com hit · claims: C-081

L287 [C-081] o bundle não tem. Aceitei porque o precedente `OP-105`/`OP-106`/`C-081` mostra que este fluxo já

### research/tarefas/T-054/tarefa.md

sha256 (LF) a33e0ef5cd967b75e0db6d9b41f67930a01249a99d129665342a7ec0f5a51e86 · 5560 B · 1 linha(s) com hit · claims: C-081

L51 [C-081]    ser candidato a originalidade** — a mesma virada que `OP-106` aplicou a `C-081`. Esta e a

### research/tarefas/T-055/outbox/propostas.md

sha256 (LF) 47558e36d6a6c9dd4eff84da50ccd026bb2cbd049e01624bd7321ce562147c9c · 4806 B · 7 linha(s) com hit · claims: C-021, C-033, C-040, C-045, C-050, C-051, C-076, C-078

L17 [C-051] ### oportunidade: C-043 registra assinatura GUE confirmada enquanto C-051 e R-07 registram nao-GUE, ambas ativas
L19 [C-033,C-051] - porque: no REGISTRY congelado (sha256 6b62cde3), C-043 diz "R_crivo = -0.034 (assinatura GUE)" com status confirmado e C-051 diz "Sigma^2(L) linear (nao log) -> nao-GUE", com R-07 retratando "Gaps seguem GUE" e citando C-051; ou os dois objetos sao distintos (espacamento do crivo contra Sigma^2(L) de gaps) e nenhuma das linhas diz isso, ou ha contradicao viva no unico documento que se declara fonte de verdade; o teste que separa e rodar auditoria_r_crivo.cpp e conexao_teorica.cpp e comparar o objeto medido; ao nao fazer, um leitor externo cita a linha que preferir e as duas passam pela mesma barra
L22 [C-076] ### oportunidade: C-076 declara algoritmo O(p^1.88) "(condicional)" sem nomear a condicao, e a condicao natural foi medida falsa
L24 [C-076] - porque: a linha de C-076 no REGISTRY congelado diz "Algoritmo O(p^1.88) polinomial (condicional) para omega(P_p)" e nao nomeia de que depende; a condicao natural e omega = O(log p), que OP-106 mediu falso por citacao (Graham-Ringrose), e se for essa o expoente 1.88 herda a falsidade da condicao; nao verifiquei, e o artefato de C-076 nao esta no bundle de T-055; e a assinatura vizinha da tratada em T-055 — rotulo que esconde a dependencia em vez do consumidor — e nenhuma OP aberta a cobre
L33 [C-021,C-040,C-045,C-050,C-078] - objetivo: para cada uma das 8 linhas medidas em T-055 (C-013, C-020, C-021, C-040, C-043, C-045, C-050, C-078), abrir os artefatos citados e decidir se existe um consumidor identificavel do dado, distinguindo defeito de redacao de dado genuinamente inerte
L41 [C-051] - **recusada** 1 (C-043 registra assinatura GUE confirmada enquanto C-051 e R-07 registram nao-GUE, ambas ativas): encaminhar por 'node research/ferramentas/oportunidades.js criar'
L42 [C-076] - **recusada** 2 (C-076 declara algoritmo O(p^1.88) "(condicional)" sem nomear a condicao, e a condicao natural foi medida falsa): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### research/tarefas/T-055/outbox/resultado.md

sha256 (LF) c9d7a5412fddd72fbd42e8dc281bed529793c2300c7ee71faebaf73f55394c3b · 48984 B · 63 linha(s) com hit · claims: C-002, C-021, C-033, C-040, C-045, C-050, C-051, C-076, C-078, C-081, C-090, C-091, C-100, C-101, C-105, C-106, C-108, C-109, C-111

L48 [C-081] do `REGISTRY`. Não corrige `C-081` nem `C-093`, que têm OP e tarefa próprias
L57 [C-081]   passivo além de `C-081` e `C-093`;
L58 [C-109] - **Critério de sucesso:** apoiada se o passivo além dos dois for ≥1 **e** se `C-109` (teorema
L67 [C-081] casos que já se sabem existir** (`C-081`, `C-093`).
L70 [C-081] `bash varredura.sh` sobre as 79 linhas — recuperou **1 dos 2**: casou `C-081` por
L86 [C-050] 174:| C-050 | Bacias compostas seguem Poisson × S₂ | ✅ | Artigo 799 linhas | mai |
L95 [C-050] `C-043` e `C-050` com três palavras — *governa*, *segue*, *assinatura* — que a **própria §4**
L132 [C-021,C-040,C-045,C-050,C-078,C-081] | **passivo** | **10** | `C-013`, `C-020`, `C-021`, `C-040`, `C-043`, `C-045`, `C-050`, `C-078`, `C-081`, `C-093` |
L133 [C-002,C-076] | rótulo presente, já rotulado ou de outra assinatura | 6 | `C-002`, `C-044`, `C-076`, `C-083`, `C-092`, `C-094` |
L145 [C-050] | **rótulo textual** — gate satisfeito como escrito | **3** | `C-020` (*governa*), `C-043` (*assinatura*), `C-050` (*seguem*) | grep de uma linha da §3, reprodutível, sem julgamento |
L146 [C-021,C-040,C-045,C-078] | **rótulo por inferência** sobre o sentido do número | **5** | `C-013`, `C-021`, `C-040`, `C-045`, `C-078` | leitura. `C-045` (*"validadas sem violações"*) é limítrofe: tem rótulo em texto, mas fora das cinco palavras do teste |
L147 [C-081] | os dois casos já conhecidos | 2 | `C-081`, `C-093` | `OP-105`/`OP-106`, `OP-119`/`T-054` |
L150 [C-081] **Passivo além de `C-081` e `C-093`: 8** — dos quais **3 por rótulo textual** e **5 por
L153 [C-040] `C-040` é o caso agudo do segundo padrão. A linha inteira é
L154 [C-040] `| C-040 | θ_Riemann(ψ-x) ≈ 0.503 (M₂, 5 décadas) | ✅ | termometro_m2.cpp | mai |`: **nenhuma**
L169 [C-021] | `C-021` | evidência *"**4 pilares** (espectral, roda, curvatura, Ihara PNT), 8 Paley Ramanujan"* | nenhum passo consome a curvatura `k(k-1)/((k-2)(k-3))` |
L170 [C-040,C-081] | `C-040` | *"θ_Riemann(ψ-x) **≈ 0.503** (M₂, 5 décadas)"* | nenhum. Mesma anatomia do `≈1,17` de `C-081`: número cujo sentido é a proximidade de 1/2, sem dizer quem usaria |
L172 [C-045] | `C-045` | *"6 equivalências RH **validadas sem violações**"*, evidência *"Compilação de testes"* | nenhum, e a fonte também não é regenerável |
L173 [C-050] | `C-050` | *"Bacias compostas **seguem** Poisson × S₂"*, evidência *"Artigo 799 linhas"* | nenhum |
L174 [C-078,C-081] | `C-078` | *"7 padrões **universais** … P7(**ω₀∝ln(p)**)"*, 5 primos | nenhum. É a tabela que `OP-105` mediu como origem real do `1,17` de `C-081`, e `P7` sustenta o mesmo `ω=O(log p)` que `OP-106` mediu falso por citação |
L177 [C-002] rotuladas pela auditoria P-012 (não-falseável → R1; fit empírico → R2), `C-002` e `C-083` têm
L178 [C-076] defeito de **fonte**, não de consumidor, `C-044` é enunciado vago e `C-076` é a anomalia da §7.
L185 [C-081] | 1 | **zero** entradas além de `C-081`/`C-093` | **8** | não dispara |
L186 [C-109] | 2 | o teste reprovar `C-109` (teorema R4, sadio) | `C-109` **passa** — §5.1 | não dispara |
L189 [C-109] ### 5.1 Teste retroativo em `C-109`
L192 [C-109] linha nomeia seis consumidores distintos, em texto verbatim — `artigos/10_rh_primorial_obstructions/theorem1_proof.md`,
L193 [C-109] `Cor. 1` / `Cor. 2` / `Cor. 3`, `exp04_parseval_identity.js`, a *rota primorial* que ela fecha,
L195 [C-109] `C-109` **passa**. Recuperado por
L196 [C-109] `grep -F '| C-109 |' rows.txt | grep -oE '(artigos/…|Cor\. [0-9]|rota primorial|Fiorilli–Martin|arXiv 2008.05837|exp04_parseval_identity\.js)'`.
L198 [C-090] Contraprova adicional, mesma leitura: `C-090` (nomeia a fórmula de Weil que prediz as
L199 [C-091] frequências a priori), `C-091` (nomeia a constante exata que a numérica bracketa, **e** o limite
L200 [C-100,C-108,C-111] de ~4%), `C-100` (nomeia Preprint 1 §3.1), `C-108` e `C-111` também passam. O teste não reprovou
L226 [C-109] > a frente F-05"* não é consumidor; *"Cor. 2 de theorem1_proof.md"* é.
L311 [C-051] **A7.1 — `C-043` e `C-051` dizem coisas opostas sobre GUE, ambas com status ✅.** `C-043` registra
L312 [C-051] *"R_crivo = -0.034 (assinatura GUE)"*; `C-051` registra *"Σ²(L) linear (não log) → não-GUE"*, e
L313 [C-051] `R-07` retrata *"Gaps seguem GUE"* citando `C-051`. **Esperado:** um `REGISTRY` que retrata GUE
L317 [C-033] `auditoria_r_crivo.cpp` e `conexao_teorica.cpp` e comparar o objeto medido. **Não interpretei, e
L320 [C-076] **A7.2 — `C-076` é *"(condicional)"* sem nomear a condição.** *"Algoritmo O(p^1.88) polinomial
L323 [C-076] condição. **Não verifiquei**, e o bundle não traz o artefato de `C-076`. É assinatura vizinha da
L327 [C-021] linhas datam de maio, sem exceção (`C-013` 14/mai, `C-020` 15/mai, `C-021` 19/mai,
L328 [C-040,C-045,C-050,C-078,C-081] `C-040`/`C-043`/`C-045`/`C-050` "mai" sem dia, `C-078` 22/mai, `C-081` 24/mai, `C-093`
L330 [C-100,C-101,C-105,C-106,C-111] de julho (`C-106` a `C-111`, `C-100`, `C-101`, `C-105`) nomeiam consumidor e limite.
L453 [C-109] da palavra *lema* no arquivo; a passagem de `C-109` e de mais cinco claims sadios.
L457 [C-040] - **se cada linha do passivo é factualmente errada.** O teste mede **forma de registro**. `C-040`
L483 [C-050] gate recupera sem julgamento nenhum: `C-020` (*governa*), `C-043` (*assinatura*) e `C-050`
L486 [C-021,C-040,C-045,C-078] `C-021`, `C-040`, `C-045`, `C-078`. **A versão anterior desta seção invertia essa ordem
L487 [C-050] exatamente no ponto que mais carregava peso** — listava `C-050` entre as discutíveis, quando o
L488 [C-040] grep a recupera sem julgamento, e elegia `C-040` como a linha que dispensa julgamento, quando
L489 [C-040] `C-040` é justamente aquela em cuja linha **nenhuma** das cinco palavras de rótulo aparece.
L492 [C-050] basta **uma** linha além das duas conhecidas, e **`C-020`, `C-043` e `C-050` sustentam isso
L493 [C-040] sozinhas**, por grep reproduzível e sem julgamento de fronteira. `C-040` — *"θ_Riemann(ψ-x) ≈
L494 [C-081] 0.503"*, número sem consumidor, mesma anatomia do `1,17` de `C-081` — continua no passivo, mas
L507 [C-050] | grep de rótulo textual (`C-020`, `C-043`, `C-050`) | `grep -nEi '^\| *`?C-[0-9]{3}.*(governa\|segue\|assinatura\|concorda\|corrobora\|compatíve\|sugere)' legacy/brain/REGISTRY.md` — **lido de `RC-T-055`**, não rodado nesta rodada |
L511 [C-109] | consumidores de `C-109` | `grep -F 'C-109' rows.txt \| grep -oE …` |
L606 [C-081] Passivo além de C-081 e C-093: 8.
L610 [C-021,C-050] (`C-020`, `C-043`, `C-050`, por grep de uma linha) e **5** por inferência (`C-013`, `C-021`,
L611 [C-040,C-045,C-078] `C-040`, `C-045`, `C-078`), em tabela própria, com a nota de que sob aplicação estrita do gate o
L617 [C-021,C-040,C-050,C-078,C-081] (C-013, C-021, C-050 são as mais discutíveis; C-081, C-093, C-040, C-043, C-078 são as mais
L618 [C-040] firmes) [...] e C-040 [...] sustenta isso sozinha.
L625 [C-050] (assinatura) e C-050 (seguem) [...] As mais discutíveis são as que entram por inferência: C-013,
L626 [C-021,C-040,C-045,C-050,C-078] C-021, C-040, C-045, C-078. [...] C-020, C-043 e C-050 sustentam isso sozinhas, por grep
L627 [C-040] reproduzível [...] C-040 continua no passivo, mas por inferência, e não é ela que carrega o
L661 [C-050] `C-050`. A §9 registra a retirada e o motivo, e marca os dois números novos como **lidos** de

### research/tarefas/T-056/outbox/resultado.md

sha256 (LF) 3515896ab71531b22ddaeb8bbfa7fa2f570cd6f6bd5e3af0f0a1e120e099d80c · 18725 B · 1 linha(s) com hit · claims: C-108

L199 [C-108] (`MED-C108-razao-ate-1e6.md`): o teto de `9,49e7` medido em `T-043` §2.4 é real e é dos **dois

### research/tarefas/T-059/outbox/resultado.md

sha256 (LF) b20b6d51b86fa80deddd4e2a010fa1a9e6aff5b16bf1bac77d39d3b038a4c994 · 32221 B · 2 linha(s) com hit · claims: C-081

L116 [C-081] **Decisão sobre o padrão `OP-106`/`C-081`: a citação satisfaz o padrão, e por um motivo mais
L127 [C-081] mais fundo, exige um enunciado público anterior. `C-081` virou "teorema conhecido" com menos

### research/tarefas/T-059/tarefa.md

sha256 (LF) 49f1786abfdffca5dbf352807a70372a2a184d2eae7b02ba37325c4cb3513f3a · 1803 B · 1 linha(s) com hit · claims: C-081

L24 [C-081] Proposta pelo executor de T-054, confirmada por agente-3. Motivo declarado: `T-054` fechou o valor (`2ln2`, nao `3/2`) mas nao pode fechar a procedencia — literatura externa e limite 1 declarado da montagem, o papel `agente-cientifico` proibe sair do bundle, e o precedente `OP-106`/`C-081` so virou "teorema conhecido" por citacao nomeada. A identidade do item 7 ja e Legendre [conhecido] (resultado secao 6.1); so a assintotica resta. Termos sugeridos: `Omega(binomial(2n,n))`, `total number of prime factors of central binomial coefficient`, `2 log 2 pi(n)`, e a particao `p in (n/(k+1), 2n/(2k+1)]` como metodo. CRITERIO DE MORTE: a tarefa falha se a varredura terminar sem citacao nomeada E sem uma lista explicita das fontes consultadas com data e termo de busca — isto e, se produzir "nao achei" sem rastro do que foi procurado, que e o mesmo negativo mal fundado que fez nascer `OP-082`. NAO promover claim e nao escrever em obsidian/.

### research/tarefas/T-061/outbox/resultado.md

sha256 (LF) 24441a97ba618712620345ad26a4a7fdcad763ad8b3037c64afef4c1656f9282 · 22588 B · 1 linha(s) com hit · claims: C-108

L290 [C-108] **O que continua aberto:** `§3.5-B3` (`MED-C108-razao-ate-1e6.md`) segue aberta, exatamente

### research/tarefas/T-066/outbox/codigo/varredura.js

sha256 (LF) c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719 · 9786 B · 10 linha(s) com hit · claims: C-021, C-040, C-045, C-050, C-078

L86 [C-021]   'C-021': ['C-021', 'k(k-1)/((k-2)(k-3))', '4 pilares', 'quatro pilares', 'Ihara PNT', 'Ihara-PNT', 'ihara_zeta_pnt', 'Isomorfismo Crivo'],
L87 [C-040]   'C-040': ['C-040', '0.503', 'θ_Riemann', 'theta_Riemann', 'termometro_m2', 'Termometro M2', 'Termômetro M₂'],
L89 [C-045]   'C-045': ['C-045', '6 equival', 'seis equival', 'equivalências RH', 'equivalencias RH'],
L90 [C-050]   'C-050': ['C-050', 'Bacias compostas', 'Bacias Compostas', 'Poisson × S₂', 'Poisson x S2', 'Poisson×S₂', '799'],
L91 [C-078]   'C-078': ['C-078', '7 padrões universais', '7 padroes universais', 'pattern_search', 'ω₀∝ln(p)', 'ω₀ ∝ ln', 'P7(', 'omega_0'],
L151 [C-045]   'C-045': ['equival', 'RH validad', 'sem violac', 'sem violaç', 'Framework Condicional', 'framework condicional', 'Compilacao de testes', 'Compilação de testes'],
L182 [C-050] // D1 - Conflito 3: "Artigo 799 linhas" (localizador indireto de C-050)
L189 [C-050] log('D1 - contagem de linhas do artigo de C-050');
L197 [C-050] // D2 - a entrada de bibliografia do artigo de C-050 e citada no corpo do .tex?
L203 [C-050] log('D2 - draft_artigo_fase1.tex cita a entrada bibliografica do artigo de C-050 no corpo?');

### research/tarefas/T-066/outbox/propostas.md

sha256 (LF) 67217625f11cf2d52b59a0e35cd427a40764f0317675f6e6e5f4ed44a34fa034 · 9574 B · 9 linha(s) com hit · claims: C-045, C-050

L36 [C-050] ### oportunidade: REGISTRY:174 declara "Artigo 799 linhas" como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis
L38 [C-050] - porque: contado nos bytes congelados (sha256 23e2fc7e, 35.980 B) por Parte D1 de research/tarefas/T-066/outbox/codigo/varredura.js: 798 terminadores LF, ultimo byte E LF, logo nenhuma linha visivel sem terminador e wc -l nao subconta; awk END NR confere 798; a diferenca e 1 e RESUMO.md:3, :54, :72 e analise_claims_fronteiras.md:31 repetem os mesmos 799; o unico localizador que C-050 oferece e uma contagem de linhas, e ela nao resolve exatamente; comando pronto: node research/ferramentas/oportunidades.js criar --tipo defeito --classe registro --titulo "REGISTRY:174 declara Artigo 799 linhas como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis com o ultimo byte em LF" --origem "T-066" --papel-alvo curador
L48 [C-050] ### oportunidade: draft_artigo_fase1.tex lista o artigo de C-050 na bibliografia e nunca o cita no corpo
L50 [C-050] - porque: Parte D2 de varredura.js mede bibitem BaciasCompostasCRT em draft_artigo_fase1.tex:207 e 0 ocorrencias de cite com essa chave no corpo; as 8 chaves efetivamente citadas sao CKT91, Erdos50, FGKMT18, HajduSaradha12, Iwaniec78, MSL92, MZKST99 e OEIS_A048670; entrada bibliografica orfa nao e secao de preprint que usa o resultado, e a diferenca entre as duas e exatamente o que a pratica (a) de T-055 cobra; comando pronto: node research/ferramentas/oportunidades.js criar --tipo defeito --classe registro --titulo "draft_artigo_fase1.tex traz bibitem do artigo de C-050 na linha 207 e nenhuma citacao dele no corpo, contra 8 chaves citadas" --origem "T-066" --papel-alvo curador
L56 [C-045] ### oportunidade: C-045 e hospedada em F-05 e as duas unicas passagens que afirmam as seis equivalencias moram em F-04
L58 [C-045] - porque: as afirmacoes estao em legacy/brain/pesquisas/ponte_mat_cs/17_fatos.md:359 e revisao_completa.md:256, pasta de F-04, e nenhum documento de legacy/brain/pesquisas/teoria_rh/, a pasta de F-05, afirma as seis; quem seguir a fronteira declarada para achar a producao de C-045 procura na pasta errada; e defeito de producao e nao de consumo, portanto fora do eixo de T-066 e registrado por papel secao 7; comando pronto: node research/ferramentas/oportunidades.js criar --tipo registro --titulo "C-045 e hospedada em F-05 e as duas passagens que afirmam as 6 equivalencias sem violacao moram na pasta de F-04" --origem "T-066" --papel-alvo curador
L64 [C-050] - **recusada** 3 (REGISTRY:174 declara "Artigo 799 linhas" como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis): encaminhar por 'node research/ferramentas/oportunidades.js criar'
L67 [C-050] - **recusada** 6 (draft_artigo_fase1.tex lista o artigo de C-050 na bibliografia e nunca o cita no corpo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
L69 [C-045] - **recusada** 8 (C-045 e hospedada em F-05 e as duas unicas passagens que afirmam as seis equivalencias moram em F-04): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### research/tarefas/T-066/outbox/resultado.md

sha256 (LF) 28684b853d0ce4316df5eefc2eae5a8cc5aae43dc9da63f3db6fdf9d24e87c42 · 40883 B · 65 linha(s) com hit · claims: C-011, C-021, C-033, C-040, C-045, C-050, C-051, C-078, C-081

L66 [C-040] | `C-040` | `m2_ec_logdetrend.cpp:294` é `printf` de constante rotulada `(referencia)`: exibir o dado, exclusão (a) | contar exibição como uso | **+1** |
L67 [C-078] | `C-078` | a frase de `REGISTRY.md:130` vive dentro do bloco de errata aberto por *"NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`"*: exclusão (c) | contar errata como consumo | **+1** |
L68 [C-045] | `C-043` | o consumo é ser 1 de 6 parcelas de `C-045`, que ela própria não tem consumidor (§5.6): consumo raso | aceitar consumo por agregado | **+1** |
L69 [C-050] | `C-050` | `ROADMAP.md:28` (`OP-028`) é plano com critério de sucesso no futuro e sem nota de status datada | contar consumo planejado | **+1**, e já reportado à parte na §5 |
L185 [C-045] | `C-045` | `equival`, `RH validad`, `sem violaç`, `Framework Condicional`, `Compilação de testes` (+ sem acento) | **59** | 26 | **sim** — nenhum dos 59 satisfaz K2 |
L201 [C-021] | 3 | `C-021` | ✅ | — | ✅ | `LOG_DE_PESQUISA.md:291` | dicionário de tradução de 7 teoremas em artefato executável já criado: a passagem **usa**. §5.3 |
L202 [C-040] | 4 | `C-040` | ❌ | ❌ | — | `m2_ec_logdetrend.cpp:294`; `m2_ec_fast.cpp:299`; `resultados_m2_ec_logdetrend_2026-05-17.md:14`; `analise_claims_fronteiras.md:93` | os três primeiros **exibem** a constante rotulada `(referencia)` — exclusão (a) na passagem; o quarto é a mesma parcela rasa de `C-043`. §5.4 |
L203 [C-045] | 5 | `C-043` | ❌ | ❌ | — | `analise_claims_fronteiras.md:93`; `17_fatos.md:377`; `revisao_completa.md:203` | 1 de 6 parcelas de `C-045`, que não tem consumidor (consumo raso); as outras duas são errata — exclusão (c) na passagem. §5.5 |
L204 [C-045] | 6 | `C-045` | ❌ | ❌ | — | — | negativo **medido**: 59 acertos largos, nenhum satisfaz K2. §4, §5.6 |
L205 [C-050,C-051] | 7 | `C-050` | ❌ | ✅ | ✅ | `ROADMAP.md:28` (`OP-028`) | integra `C-050/C-051` com `S₂(d)`: K1-K3 e T1-T2 passam, mas o passo é **plano**, com critério de sucesso no futuro e sem nota de status datada. §5.7 |
L206 [C-078,C-081] | 8 | `C-078` | ❌ | ❌ | — | `REGISTRY.md:130` (`C-081`) | a frase vive **dentro do bloco de errata** de `C-081` (*"NÚMERO NÃO REGENERA"*) — exclusão (c) na passagem. §5.8 |
L210 [C-021] - **consumo realizado e trivial: 2 de 8** — `C-013`, `C-021`;
L211 [C-050] - **consumo realizado + planejado: 3 de 8** — as duas acima, mais `C-050`.
L218 [C-045] duas com **negativo medido** (`C-020`, `C-045`), três com **localizador que existe e falha K2**
L219 [C-040,C-050,C-078] sob a §0.1 (`C-040`, `C-043`, `C-078`), e uma com **consumo planejado** (`C-050`). Colapsar as
L241 [C-011] que a varredura alcança é **produtor** (`np_cm_transition.cpp`, e o resultado datado de 15/mai),
L250 [C-021] | `C-021_isomorfismo_crivo_clique.md` | 0 | 0 |
L266 [C-021] ### 5.3 `C-021` — o consumidor é um artefato executável a jusante
L270 [C-021] de teoremas famosos via dicionário C-021 + Ihara Zeta, validados em 6 Grafos de Paley"*. O
L272 [C-021] Reforços independentes, mesma varredura: `:285` (*"como previsto pelo C-021 (curvatura > 1)"*
L274 [C-021] (*"Este desvio é exatamente a **curvatura** do C-021"*, aplicado ao desvio de 30% de triplas
L280 [C-040] ### 5.4 `C-040` — cai por (a): os três localizadores exibem o `0.503`, e onde o programa compara, compara com `0.5`
L298 [C-045] que sustentava `C-043` (§5.5, §5.6) — ser uma das seis parcelas do agregado `C-045`. A §5.5 já
L299 [C-045] chamava essa forma de *"consumo raso"*, porque `C-045` é ela própria uma linha **sem** consumidor.
L305 [C-040,C-078] ### 5.5 `C-043` — cai, e pelas mesmas duas regras que derrubam `C-040` e `C-078`
L311 [C-045] O passo que faria disso consumidor: *"6 equivalências validadas"* é o enunciado de `C-045`; logo
L312 [C-045] `C-045` — **ID de claim**, forma de consumidor que a prática (a) aceita por nome — dependeria do
L319 [C-045] 2. `C-045` é ela própria uma das duas linhas **sem** consumidor (§5.6): consumo por um agregado
L330 [C-078] (c) na passagem, e é a mesma que derruba `C-078` (§5.8); a razão 2 é o consumo raso, e é a mesma
L331 [C-040] que derruba a quarta rota de `C-040` (§5.4). A regra vale nos dois sentidos, como `RC-T-066`
L334 [C-045] ### 5.6 `C-045` — negativo medido
L343 [C-040]   passagem que a versão anterior usava para dar consumidor a `C-043` **e** a `C-040`, e é
L344 [C-045]   produção do lado de `C-045`. Sob a §0.1 ela não dá consumidor a nenhuma das duas (§5.4, §5.5).
L349 [C-045] **Inalterado pela recontagem** quanto ao próprio `C-045`: segue sem consumidor, e agora também
L352 [C-050] ### 5.7 `C-050` — K2 passa, mas o consumo é **planejado**, não realizado
L355 [C-033] livre … Consolidação, não frente nova. **Integra pair correlation S₂(d) (C-033) com as bacias
L356 [C-050,C-051] compostas (C-050/C-051)**. Sucesso: resíduo sem tendência (§35) → modelo fechado, publicável
L357 [C-050] como 'estatística de gaps não é GUE'"*. K1 por `C-050` e por `Poisson × S₂`; K2 por insumo de um
L369 [C-050] por leitura seria mudar o critério depois de aceito (papel §10). Por isso `C-050` entra em `C_p`,
L377 [C-078] ### 5.8 `C-078` — o único localizador é uma passagem de errata, e cai por (c)
L379 [C-081] `REGISTRY.md:130` é a linha de `C-081`, e a frase que a versão anterior citou — *"O 1.17 vem da
L380 [C-078,C-081] tabela P7 de `pattern_search.js` (**evidência de C-078**)"* — vive **dentro do bloco de errata**
L383 [C-081] que o rótulo é *"falso por citação"*, e que a fonte é `MED-C081-omega-exato-ate-1493.md`. A
L393 [C-078]    utilização documentada de `C-078` é a que a errata está desfazendo — o que não sustenta *"o
L406 [C-050] | rótulo **textual**, gate satisfeito por grep direto | `C-020`, `C-043`, `C-050` | **0/3** | **1/3** (`C-050`) |
L407 [C-045] | rótulo textual **limítrofe** | `C-045` | **0/1** | **0/1** |
L408 [C-021,C-040,C-078] | entram só por **inferência** sobre o que o número significa | `C-013`, `C-021`, `C-040`, `C-078` | **2/4** | **2/4** |
L412 [C-021] fraco."* Sob a regra da §0.1 a metade por inferência é **2/4** (`C-013`, `C-021`), porque
L413 [C-040,C-078] `C-040` e `C-078` — as duas que completavam o `4/4` — caem por (a) e por (c) (§5.4, §5.8).
L440 [C-050] **A7.2 — o localizador indireto de `C-050` erra por um.** Conflito 3 pediu contagem nos bytes
L454 [C-050] visíveis. `awk END{print NR}` confere, também 798. **O localizador de `C-050` não resolve
L458 [C-050] **A7.3 — o único preprint que lista o artigo de `C-050` na bibliografia nunca o cita no corpo.**
L462 [C-050] mudou o veredito de `C-050`**, que se sustenta em `ROADMAP.md:28` sozinho — mas seria consumidor
L466 [C-045] **A7.4 — `C-045` mora em F-05 e é produzida em F-04.** As duas passagens que **afirmam** as seis
L485 [C-050] artigo de `C-050`, 798; (vi) citações no corpo do `.tex`, 8 chaves, nenhuma delas o artigo.
L496 [C-021,C-045,C-078]   `C-021`, `C-045` ou `C-078` pode viver ali. **Os dois negativos (§5.2, §5.6) são negativos
L511 [C-021] trivialmente localizável no corpus congelado** (`C-013`, `C-021`), e **3 das 8** se o consumo
L512 [C-050] planejado de `C-050` contar. **O critério de morte pré-registrado não dispara**, sob nenhuma das
L524 [C-045] | negativo **medido** por varredura larga de controle | `C-020`, `C-045` | 197 e 59 acertos largos, nenhum satisfaz K2 (§4, §5.2, §5.6) | rótulo `inerte` com justiça, **dentro do corpus congelado** |
L525 [C-040,C-078] | localizador **existe**, mas a passagem falha K2 sob a §0.1 | `C-040`, `C-043`, `C-078` | exibição do próprio dado (a), errata (c), ou parcela de agregado sem consumidor (§5.4, §5.5, §5.8) | transcrição **com a ressalva junto**, ou nenhuma |
L526 [C-050] | localizador existe e K2 passa, mas o consumo é **planejado** | `C-050` | `ROADMAP.md:28` / `OP-028`, plano com sucesso no futuro e sem nota de status datada (§5.7) | fila de trabalho, não transcrição |
L531 [C-078] dentro do próprio registro. Consertar `C-078` copiando `REGISTRY.md:130` sem o *"NÚMERO NÃO
L612 [C-040] - **achado 1** (`bloqueante`, `C-040`) — §5.4, a linha cai por (a);
L613 [C-078] - **achado 2** (`bloqueante`, `C-078`) — §5.8, a linha cai por (c), com o marcador de errata
L615 [C-050] - **achado 3** (`maior`, `C-050`) — §5, coluna `C_p` separada de `C_r`, e as duas contagens

### research/tarefas/T-066/tarefa.md

sha256 (LF) cf7142a7b444542fa332ac2d80b27de5dd6e8f6c53e0d10b276c16fdef7117ff · 1514 B · 1 linha(s) com hit · claims: C-021, C-040, C-045, C-050, C-078

L20 [C-021,C-040,C-045,C-050,C-078] para cada uma das 8 linhas medidas em T-055 (C-013, C-020, C-021, C-040, C-043, C-045, C-050, C-078), abrir os artefatos citados e decidir se existe um consumidor identificavel do dado, distinguindo defeito de redacao de dado genuinamente inerte

### research/tarefas/T-074/outbox/codigo/ajuste_u_impar.js

sha256 (LF) 3b4191ebd3428b4125dce0ca957ad2ddf7680bd24eca828f85d01bda2c4cb84e · 25111 B · 2 linha(s) com hit · claims: C-074

L186 [C-074] // GT-3: amostra congelada de u COM SINAL de C-074 (u_C = 2u^2 - p), verbatim de T-075 secao 3.
L193 [C-074] check("u_C = 2u^2 - p reproduz a amostra congelada de C-074", ucOk === U_C_CONGELADO.length, ucOk + "/" + U_C_CONGELADO.length);

### research/tarefas/T-074/outbox/resultado.md

sha256 (LF) 798143e9ae91213d243d6beaa34b628b27d20e3c2413ceda375b1207f05739f6 · 18602 B · 1 linha(s) com hit · claims: C-074

L69 [C-074] | 6 | `u_C = 2u² − p` reproduz a amostra congelada de C-074 (`41, 97, 101`) | **3/3** |

### research/tarefas/T-074/outbox/tabelas/saida_ajuste_u_impar.txt

sha256 (LF) 1c1e66ed6ed8e241f5a2be11a10922aee1d077ffbdc44b171f28b88b4349d2e1 · 12785 B · 1 linha(s) com hit · claims: C-074

L7 [C-074] [OK   ] u_C = 2u^2 - p reproduz a amostra congelada de C-074  -> 3/3

### research/tarefas/T-075/outbox/codigo/verifica.js

sha256 (LF) 4ab27420417c54ae74fb3a0b01d5f1fc96f47a7ca800e2842cf6b7a3b46f0fe4 · 16742 B · 7 linha(s) com hit · claims: C-074

L14 [C-074] // BLOCO 0 - GROUND TRUTH (papel secao 3): a formula de C-074 confere
L42 [C-074] // p = a^2 + b^2, a impar > 0, b par (decomposicao canonica de C-074)
L52 [C-074] // C-074, grafia autoritativa (preprint_paley_clique_ramsey.tex:351)
L70 [C-074] check('C-074 (preprint) reproduz a forca bruta', bfOk === PRIMOS_BF.length, bfOk + '/' + PRIMOS_BF.length);
L75 [C-074] //   C-074 : p = a^2 + b^2, a impar, u_C = a^2 - b^2   (COM sinal)
L102 [C-074] check('u^2 de T-053 == a^2 de C-074 nos 20 primos congelados', u2Ok === u2Tot, u2Ok + '/' + u2Tot);
L229 [C-074]   ['c4(P_p) (C-074)',       (p, uC) => p * (p - 1) * (p * p - 20 * p + 81 + 2 * uC)],

### research/tarefas/T-075/outbox/propostas.md

sha256 (LF) 84f3413bc13b352d14777b6889de736ce44b242efbc616b2f4a7728d4f57feeb · 4202 B · 1 linha(s) com hit · claims: C-074

L33 [C-074] - porque: T-075 mediu que `T_O` de T-053 e `c4(P_p)` de C-074 dependem de p pelo MESMO invariante aritmetico `u_C = a^2 - b^2`, com o mesmo grau 1, e que os simbolos `u` das duas pontas eram homonimos ligados por `u_C = 2*u_T^2 - p` (verificado 6/6 na tabela com sinal e 20/20 na tabela de u^2). O portao de precedencia da montagem, e o do proprio STV-ESTADO em 01/ago, mediram AUSENCIA DE SIMBOLO e concluiram "objeto vizinho, nao o mesmo". Registrar que a busca por simbolo nao alcanca parentesco por forma e o que impede a proxima montagem de repetir a leitura — e foi exatamente esse defeito que a `tarefa.md` de T-075 nomeou como razao de existir.

### research/tarefas/T-075/outbox/resultado.md

sha256 (LF) d2aa9f6543b2467ae48d1e75898e63972592f16b6b2fc507d43ece33afd32344 · 13141 B · 6 linha(s) com hit · claims: C-074

L25 [C-074] - **Hipótese:** se as formas fechadas `T_O(p)` medidas em T-053 e `c4(P_p)` de C-074 dependem
L48 [C-074] O programa confere C-074 contra contagem direta de 4-cliques em `P_p` (força bruta
L70 [C-074] Em C-074: `p = a² + b²`, `a` ímpar, `b` par, `a > 0`, e `u_C = a² − b²` (com sinal).
L160 [C-074] | `c4(P_p)` (C-074) | `(p² − 20p + 81)/2` — grau 2 em `p` |
L223 [C-074]    a enumeração de T-053 cair, a §4 cai junto. A §3 e a §6 não — dependem só de C-074 e da
L236 [C-074] 5. **Não reclassifiquei C-074, não promovi claim, não escrevi em `obsidian/` nem em

### research/tarefas/T-075/outbox/tabelas/saida_verificacao.txt

sha256 (LF) b48bb1436907ceeae51215c7c87e1bcff03c8321343c88ddb6f634dd5204229d · 5703 B · 3 linha(s) com hit · claims: C-074

L14 [C-074] OK    | C-074 (preprint) reproduz a forca bruta | 11/11
L26 [C-074] OK    | u^2 de T-053 == a^2 de C-074 nos 20 primos congelados | 20/20
L95 [C-074] c4(P_p) (C-074)       	1	2	true	false

### research/tarefas/T-075/tarefa.md

sha256 (LF) 38c2f7869b67e25b994f92d85e1e8778c17491506554fc63da1058aa20560c95 · 2120 B · 3 linha(s) com hit · claims: C-074

L16 [C-074] # T-075 — a forma fechada em (p,u) das orbitas sobreviventes e o mesmo objeto que C-074 publicou por Somas de Jacobi
L20 [C-074] as formas fechadas medidas em T-053 para 29 orbitas de c4(Gamma_e), do tipo T_O(p) = c*(p-5)*(p-2-2u^2) com p = u^2 + v^2 e u impar, sao algebricamente redutiveis a c4(P_p) de C-074, registrado como polinomial em (p,u) via Somas de Jacobi, ou sao objeto distinto.
L24 [C-074] Proposta pelo executor de T-053, confirmada por agente-3. Motivo declarado: as Instrucoes de T-053 registram C-074 como colisao de NOTACAO a nao cruzar, porque o objeto e c4(P_p) e nao c4(Gamma_e), mas o que T-053 mediu nao e o simbolo e sim a FORMA — polinomial em (p,u) com p = u^2 + v^2 — e foi busca por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como inedita, enquanto o portao de precedencia da montagem mediu ausencia de simbolos e nao de formas. CRITERIO DE MORTE: falha se existir transformacao explicita levando uma forma na outra, porque entao a linha de orbitas de c4(Gamma_e) e reducao de resultado ja confirmado e encerra por falta de ineditismo; falha tambem se, para as 29, nenhuma reducao existir e as formas diferirem em invariante independente de normalizacao, como o grau em u ou a dependencia do sinal de u, porque entao sao objetos distintos e a colisao e so de metodo. NAO promover claim e nao escrever em obsidian/.

### research/tarefas/T-076/outbox/resultado.md

sha256 (LF) 4db970cf0e776e23390e6dda7b9199cb5acd0b230355c104ca01e69b0b83a391 · 37959 B · 1 linha(s) com hit · claims: C-074

L441 [C-074]    `research/governanca/`, e não reclassifiquei `C-074`.

### research/tarefas/T-079/outbox/PREC-C093-item7-xylouris-2007.md

sha256 (LF) dfa0abb753ddf595cd025e25b122c2ba4b1446e0700f9044b5f3992fbd25077d · 22674 B · 2 linha(s) com hit · claims: C-081, C-100

L43 [C-081] > precedência que `OP-105`/`OP-106` fizeram para `C-081`. Fica para a tarefa derivada.
L305 [C-100] A linha 208 é a linha do próprio `C-093`. A linha 210 é `C-100` (limite espectral da

### research/tarefas/T-079/outbox/resultado.md

sha256 (LF) 873451bcd4bf97b45eb649d9d1afe26742de6aad94fedd80c05ab743c6ab3ff7 · 15962 B · 1 linha(s) com hit · claims: C-100

L239 [C-100] 5. **Não afirmo nada sobre os itens 5 e 6 de `C-093`**, nem sobre a Rota 22, nem sobre `C-100`

### research/tarefas/T-080/outbox/resultado.md

sha256 (LF) 675b46bb791f7bb426cdbb884a1f73a6413e1731256fc568598caddf5d2f2dac · 42603 B · 4 linha(s) com hit · claims: C-081, C-100

L286 [C-081] ### 4.1 Lacuna 1 — "mentioned, sem prova escrita" satisfaz o padrão `OP-106`/`C-081`?
L291 [C-081] O padrão `OP-106`/`C-081` é sobre **precedência**: um enunciado público anterior basta para
L292 [C-081] tirar um resultado da coluna "candidato a originalidade". `C-081` atravessou com **menos** do
L583 [C-100] | `legacy/brain/REGISTRY.md` | **1** | linha 210, `Erdos` — linha do claim `C-100` (grafo de coprimalidade, Erdős 1962), **outro assunto** |

### research/tarefas/T-088/outbox/resultado.md

sha256 (LF) 0502cef318918982a4a16e3d585e0e60618b861634bfa913d295d6b8aa10569d · 18333 B · 1 linha(s) com hit · claims: C-108

L296 [C-108] `R-09`, `C-013` e `C-108` nesta entrega é repasse dessa citação — está na §8 como cerca, e não

### research/tarefas/T-092/outbox/propostas.md

sha256 (LF) e2f5da6e4cd9798ec9576a486c9e2f4f3109d6041732404693d0eec2fc8a00ee · 15113 B · 2 linha(s) com hit · claims: C-111

L58 [C-111] ### oportunidade: portao-precedencia.js casa o termo por substring sem fronteira de token depois de normalizar, e MAX_P vira 'max p', prefixo de 'max psi': 1 falso positivo medido em REGISTRY.md:157 (C-111)
L63 [C-111] - porque: MEDIDO em T-092, segunda volta: visto na montagem de 2026-09-09 e reproduzido na execucao de 2026-09-10 sobre a copia congelada no bundle. Comando: `node research/ferramentas/portao-precedencia.js buscar --termo MAX_P --em research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md --controle "C-013::research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md"`. A saida publica `"efetiva": "max p"` (o `_` vira separador) e devolve `total_hits: 1`, na linha 157, que e o claim C-111 e nao fala de teto de programa nenhum: o trecho contem `\max\|\psi\|`, que normaliza para `max psi`, e `max p` e prefixo de `max psi`. LENDO a ferramenta na montagem: a comparacao e `includes()` sobre o texto normalizado, sem fronteira de token. O erro e conservador (inventa hit, nao apaga hit), mas num portao de precedencia cada hit falso custa a triagem de quem monta, e o papel agente-cientifico secao 0.2 diz que a ferramenta falha quando os hits excedem o teto de triagem, entao hit falso consome esse teto. Mesma anatomia que OP-588 mede na camada 1 de motor.py (casamento por substring sem fronteira); nao e duplicata porque a superficie e outra ferramenta. Criterio de morte: morre se, com fronteira de token na comparacao (termo normalizado cercado por inicio, fim ou espaco), o controle `C-013::REGISTRY.md` deixar de passar ou algum dos outros 10 hits da montagem de T-092 desaparecer — nesse caso a substring e necessaria para alguma grafia coberta e o conserto e outro. O que se perde ao nao fazer: todo identificador curto com `_` (`MAX_P`, `S_r`, `a_p`) vira prefixo de palavra LaTeX comum e produz hit que alguem precisa refutar a mao.

### research/tarefas/T-095/outbox/codigo-ajuste.js

sha256 (LF) 869729cefdf81d42d921ddabe74d9264c4ac017ff96b580d7b3fac766164b3cc · 11558 B · 3 linha(s) com hit · claims: C-075

L191 [C-075]   console.log("\n2.2 T_5 e polinomio em (p,a)?  [decide se a falha em k=5 e PREVISTA por C-075]");
L192 [C-075]   console.log("    C-075: c_5/(p(p-1)) = [poly em (p,u)] + 15.T_5/(40.3072), e u = 2a^2 - p.");
L205 [C-075]   console.log("\n2.3 BASE ESTENDIDA COM T_5 — a coordenada que C-075 nomeia fecha k=5? e k=6?");

### research/tarefas/T-095/outbox/codigo-contagem.js

sha256 (LF) 5e7f6a219b65b89ad0aaf4886147ad1b8685fafc14ebf1e92c4bcd94f0e449e5 · 5989 B · 4 linha(s) com hit · claims: C-075

L4 [C-075] // eliptico T_5 de C-075, usado como CONTROLE de interpretacao do ajuste.
L130 [C-075]   // conferencia independente de C-075 com os nossos proprios c_5 e T_5:
L132 [C-075]   console.log("(C) C-075 conferida contra a NOSSA contagem de c_5 e o NOSSO T_5");
L143 [C-075]   console.log(`-> C-075 reproduz ${c075ok}/${c075tot} primos.`);

### research/tarefas/T-095/outbox/propostas.md

sha256 (LF) 3898c704db3d1d20ecb2ce161203e2a35a42bade44b25896304cbdd59b2beded · 6448 B · 1 linha(s) com hit · claims: C-074

L45 [C-074] - porque: classe pretendida REGISTRO, papel-alvo CURADOR; OP-240 e OP-246 ja medem que a grafia de c_4 da linha 169 reproduz 0 de 11 contagens por forca bruta, e RES-T-095 secao 5 estende a mesma medicao para 39 primos p <= 409 com o mesmo veredito (0/39), enquanto o preprint e c4_corrected.js reproduzem 39/39; isto nao abre achado novo e por isso e registro e nao defeito — serve para que quem for fechar OP-240 ou OP-246 encontre a medicao ampliada em vez de remedir, e para que a linha 169 nao volte a ser citada como enunciado de C-074.

### research/tarefas/T-095/outbox/resultado.md

sha256 (LF) b09f55723f1b52bd499448654a01fa096ecce083ee85fe69446553426285f6cf · 27997 B · 15 linha(s) com hit · claims: C-074, C-075

L34 [C-075] controles mostram ainda que a inconsistência em `k=5` já estava contida em `C-075` e não é
L168 [C-075] `C-075` também foi conferida, contra a **minha** contagem de `c_5` e o **meu** `T_5`:
L196 [C-074] A segunda é `[p² − 22p + 81 + 4a²]/1536`, isto é, **`C-074` / o teorema EPS1981 recuperado
L198 [C-074] **validação numérica de `C-074`**, e não descoberta; para `k=5`, **validação numérica de
L199 [C-075] `C-075`** (seção 5). Não reivindico novidade em `k=3`, `k=4` nem `k=5`.
L360 [C-074] | **(b) A ÂNCORA CAI** | o ansatz não fecha em `k=3` ou `k=4` | **NÃO DISPAROU.** Fecha nos dois, resíduo exatamente zero em 39/39, e a solução de `k=4` é `C-074` recuperada termo a termo |
L397 [C-075] ### 9.2 A inconsistência em `k=5` já estava contida em `C-075`
L399 [C-075] `C-075` dá `c_5/(p(p−1))` como polinômio em `(p, u)` **mais** o termo elíptico `15·T_5`, com
L421 [C-075] `k=5` **é previsível a partir de `C-075`** e não é achado sobre a existência de forma fechada
L445 [C-074] - `k=4`: **`C-074` / Evans–Pulham–Sheehan 1981**, claim já confirmado. Esta tarefa é
L446 [C-074]   **validação numérica de `C-074`**. Pelas notas da montagem (§1) e por `OP-247`, o ansatz
L448 [C-074]   polinômio em `(p,a²)` vivem no mesmo módulo — é `C-074` reescrito.
L449 [C-075] - `k=5`: **`C-075`**, claim já confirmado. Esta tarefa é **validação numérica de `C-075`**.
L468 [C-075]    Não derivei nada; `C-075` já dá a fórmula, e eu a conferi.
L490 [C-075] | `codigo-contagem.js` | reimplementação independente (cross-check) + `T_5` + conferência de `C-075` |

### research/tarefas/T-095/outbox/saida-bruta.txt

sha256 (LF) 8be6fe768ebab761d54f4600cf42a0c322dc473c5f97c0b7656a72a5a3435d72 · 19939 B · 5 linha(s) com hit · claims: C-075

L116 [C-075] (C) C-075 conferida contra a NOSSA contagem de c_5 e o NOSSO T_5
L117 [C-075] -> C-075 reproduz 39/39 primos.
L192 [C-075] 2.2 T_5 e polinomio em (p,a)?  [decide se a falha em k=5 e PREVISTA por C-075]
L193 [C-075]     C-075: c_5/(p(p-1)) = [poly em (p,u)] + 15.T_5/(40.3072), e u = 2a^2 - p.
L199 [C-075] 2.3 BASE ESTENDIDA COM T_5 — a coordenada que C-075 nomeia fecha k=5? e k=6?

### research/tarefas/T-095/tarefa.md

sha256 (LF) fa4ed3490c16d5a1de8968cd7094af4e2e62091dc165b05d3fc99d34effa1c65 · 6769 B · 1 linha(s) com hit · claims: C-074, C-075

L66 [C-074,C-075] `legacy/brain/REGISTRY.md` linhas de C-074 (c_4 via somas de Jacobi) e C-075 (c_5 via Frobenius de curvas

### research/tarefas/T-105/outbox/resultado.md

sha256 (LF) 5d23ec909c1900c5c41ecf9bb9b43f092209c810d7efff91aa19627b13bae000 · 27262 B · 1 linha(s) com hit · claims: C-097

L456 [C-097] aberto: C-020, C-043, C-097"*) e `OP-627` (*"preparar C-020 colide com RC-C-020 achado 2"*)

### research/tarefas/T-107/outbox/resultado.md

sha256 (LF) 18d20c673d84d3e65ccf0f4b448152ab630007c00ef13f95b8b03b668c5d6c19 · 39411 B · 1 linha(s) com hit · claims: C-032

L584 [C-032] `C-032` ("Dispersao decresce monotonicamente com H") como claim **confirmado** sobre dispersao de

### research/tarefas/T-126/tarefa.md

sha256 (LF) 564a7a87bc37ed2ff6c14e8e588d68c6d48401b3a8f443f42fab5f71fc54eaf1 · 7452 B · 12 linha(s) com hit · claims: C-074

L12 [C-074] criterio_de_morte: (a) MEDICAO NOVA: se qualquer uma das quatro secoes ausentes so puder ser preenchida rodando experimento que ainda nao existe no repositorio, a tarefa FALHA por criterio proprio e declara QUAL secao e por que — porque entao "completar dossie" nao e trabalho de redacao e a estimativa para os 69 muda de natureza. (b) DIVERGENCIA: se, depois de completo, `node research/ferramentas/migrar.js compare-claim --claim C-074` deixar de devolver `ok: true`, o dossie passou a divergir do legado e o conserto nao vale. (c) CLASSIFICACAO INVENTADA: se completar exigir atribuir `rigor`, `estado_epistemico` ou `originalidade` que nenhuma medicao sustenta, a tarefa para e registra — atribuir classificacao sem lastro e o que a fase `preparada` existe para impedir.
L17 [C-074] # T-126 — piloto: completar o dossie de C-074 as 7 secoes do schema e medir quanto custa, para dimensionar os outros 69
L21 [C-074] Levar UM dossie — `C-074` — das 4 secoes que a fase `preparada` produz para as 7 que `research/schemas/evidencia.schema.md` exige, usando SO artefato que ja existe neste repositorio, e MEDIR o que isso custou. O numero medido aqui e o que vai dimensionar os outros 69; hoje ninguem sabe se completar um dossie e meia hora ou meio dia, e comprometer 70 sem essa medicao e estimar por sensacao.
L29 [C-074] POR QUE `C-074` E O PILOTO, e nao outro: a evidencia dele ja existe aqui e foi produzida em
L31 [C-074] `p <= 409` e RECUPEROU a forma fechada de `C-074` termo a termo — `[p^2 - 22p + 81 + 4a^2]/1536`,
L33 [C-074] ("Evans+1981 reproduzido, c5_frobenius_verify.js, 147 primos"). Nenhum outro claim tem, hoje,
L51 [C-074] computacional propria; `fontes-legadas/brain/REGISTRY.md` linha de `C-074` — o que o legado
L69 [C-074] Para `C-074` o destino e a forma fechada, e o corpus e o estado da arte que o proprio claim
L90 [C-074] Se der `no_verified_path` para `C-074` — um claim `CONFIRMED` com reproducao propria em 39
L96 [C-074] experiencia se generaliza para os outros 69 e o que NAO se generaliza (`C-074` tem `T-095`
L99 [C-074] 7. CONFERIR ao fim: `node research/ferramentas/migrar.js compare-claim --claim C-074` tem de
L102 [C-074] O QUE NAO FAZER: NAO mudar a fase de `C-074` para `migrada` — transferir autoridade e ato do

### research/tarefas/T-127/outbox/propostas.md

sha256 (LF) 792e11de56d0335a21848ac45f9022f3acfb797f37807edc55842504dde971d4 · 5954 B · 1 linha(s) com hit · claims: C-011

L37 [C-011] - porque: `prepare-claim` deriva `estado_epistemico` do simbolo do REGISTRY (medido: ✅ -> `confirmado_no_escopo`, 🟡 -> `apoiado_parcialmente`) e nao expoe flag para ele. Com `hipotese_experimental` — o tipo que `RC-C-020` achado 2 declara correto e proibe trocar — mais `confirmado_no_escopo` vindo do ✅, `validar.js` para com `hipotese confirmada no escopo exige R3 ou R4`. R3 e impossivel por medicao, nao por opiniao: `ENT-T-009` registra que o artefato nunca foi executado, e o manifesto de montagem de T-127 registra `np_cm_transition.cpp` e a saida `resultados_np_cm_transition_2026-05-15.md` como referencias nao resolvidas (zero ocorrencias sob `fontes-legadas/` em 2026-09-01). As duas saidas que passariam no gate sao as duas que o parecer nomeia como defeito: trocar o tipo, ou inflar o rigor. O menor conserto que o parecer prescreve — baixar o estado, mantendo o tipo — exige decidir que o `CONFIRMED` de C-020 esta errado, e isso e revisao cientifica do dono, nao transcricao. Sem isso, C-020 fica sem dossie indefinidamente e a diferenca REGISTRY/brain nunca fecha.

### research/tarefas/T-127/outbox/resultado.md

sha256 (LF) 792cbc8ea950336a3e293f243eeb34a763e6cbc06610745e977020a6390f7750 · 24809 B · 2 linha(s) com hit · claims: C-097

L139 [C-097]   `research/entregas/T-011-c-097.md`, citada pela celula e congelada no bundle, ja escreveu o
L149 [C-097]   de C-097 afirmava a barreira para cospectrais **em geral** e a prova da secao 8 so a

### research/tarefas/T-127/tarefa.md

sha256 (LF) c533c1f871a175d067fac11dd1ccc87adda35ea2b084c1350c61981f774d196e · 4857 B · 4 linha(s) com hit · claims: C-074, C-097

L39 [C-097] em 2026-08-31: a ferramenta funciona (`compare-claim --claim C-097` devolve `ok: true`).
L44 [C-097] Dois avisos medidos: (1) `C-112` nasceu em 2026-08-21 da divisao de `C-097` e e `no_go`
L45 [C-097] (barreira espectral para SRGs cospectrais de mesmos parametros), com `depende_de C-097` — o
L66 [C-074] tarefa piloto de `C-074`); nao escrever em `fontes-legadas/`; nao promover nem retratar nada.

### research/tarefas/T-128/outbox/propostas.md

sha256 (LF) 3daa36c1cfb7d4ee59eda6422da92bfec522a36d8995d00d873d4f70cc5ad23b · 3468 B · 5 linha(s) com hit · claims: C-074

L29 [C-074] ### tarefa: promover C-074, que e a unica entidade hoje pronta para a primeira promocao real
L31 [C-074] - objetivo: C-074 teve o dossie completado as 7 secoes por T-126, o compare-claim devolve ok, nao tem parecer bloqueante e o teste seco de promote devolve ok — e seria a PRIMEIRA entidade do repositorio a chegar a fase migrada.
L32 [C-074] - morte: se ao promover o validador reprovar e a escrita for desfeita por PROMOCAO_INVALIDA, a tarefa falha e entrega o erro — porque ai as regras plenas que voltam em migrada mordem algo que a leitura de T-126 nao previu, e isso e achado sobre TODAS as futuras promocoes e nao sobre C-074.
L37 [C-074] - **criada** `T-132` — promover C-074, que e a unica entidade hoje pronta para a primeira promocao real
L40 [C-074] - **aviso** 3 (promover C-074, que e a unica entidade hoje pronta para a primeira promocao real): sem '- classe:'; sera gravada a classe default 'pesquisa'

### research/tarefas/T-128/tarefa.md

sha256 (LF) 2a358b0c3ada003e16430859b9355234232c1bbd2a3f9824754dfb0381016f4a · 4953 B · 2 linha(s) com hit · claims: C-074

L20 [C-074] Dar a `migrar.js` o comando que falta: promover entidade de `preparada` para `migrada`. Hoje a ferramenta tem `prepare-claim`, `prepare-retraction` e `compare-claim`, e NENHUM comando que mude a fase em `research/migracao/propriedade.md`. A transferencia de autoridade — o ato central da migracao inteira — so seria possivel por edicao a mao de superficie canonica, sem portao e sem registro proprio. Medido em ato por `T-126`, que completou o dossie de `C-074` e parou no passo seguinte por nao haver rota.
L65 [C-074] `research/tarefas/T-126/outbox/resultado.md` secao 5, que lista o que falta para `C-074`.

### research/tarefas/T-130/tarefa.md

sha256 (LF) 8e67ccb32935a811d3a3e057aabbd8a731b2ea3d6bddbe220a75961537cd29a0 · 1839 B · 1 linha(s) com hit · claims: C-074

L25 [C-074] Proposta pelo executor de T-126, confirmada por agente-2. Motivo declarado: T-126 completou o dossie de C-074 e mediu que o passo seguinte nao tem ferramenta. Enquanto nao tiver, cada promocao e edicao manual do ledger, que e exatamente a classe de ato que a arquitetura exige que passe por ferramenta com registro. Tipo: defeito, classe residuo-de-conserto. CRITERIO DE MORTE: se ja existir rota autorizada para a transicao em outra ferramenta e ela so nao estiver documentada, a tarefa falha por duplicata e registra onde a rota mora; se o comando for escrito, ele tem de recusar entidade com parecer bloqueante aberto e recusar entidade cujo compare-claim nao devolva ok, senao ele vira porta de saida sem portao. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### research/tarefas/T-132/tarefa.md

sha256 (LF) 6397ec774384a2e6f3a98f15b44e31405e32435756794ac75f10e88b0a5d4e4b · 1768 B · 4 linha(s) com hit · claims: C-074

L11 [C-074] criterio_de_morte: se ao promover o validador reprovar e a escrita for desfeita por PROMOCAO_INVALIDA, a tarefa falha e entrega o erro — porque ai as regras plenas que voltam em migrada mordem algo que a leitura de T-126 nao previu, e isso e achado sobre TODAS as futuras promocoes e nao sobre C-074.
L16 [C-074] # T-132 — promover C-074, que e a unica entidade hoje pronta para a primeira promocao real
L20 [C-074] C-074 teve o dossie completado as 7 secoes por T-126, o compare-claim devolve ok, nao tem parecer bloqueante e o teste seco de promote devolve ok — e seria a PRIMEIRA entidade do repositorio a chegar a fase migrada.
L24 [C-074] Proposta pelo executor de T-128, confirmada por agente-3. Motivo declarado: o ramo de validar.js que retira a isencao de FASES_ISENTAS nunca rodou sobre entidade real, porque nenhuma jamais esteve em migrada. A primeira promocao exercita esse caminho pela primeira vez em producao, e e melhor que seja a entidade mais conferida do repositorio do que uma escolhida por acaso no meio de um lote. Exige parecer de merito de T-126 fechado antes. CRITERIO DE MORTE: se ao promover o validador reprovar e a escrita for desfeita por PROMOCAO_INVALIDA, a tarefa falha e entrega o erro — porque ai as regras plenas que voltam em migrada mordem algo que a leitura de T-126 nao previu, e isso e achado sobre TODAS as futuras promocoes e nao sobre C-074. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### research/tarefas/T-134/outbox/propostas.md

sha256 (LF) 625198817a22750ef73515f768dd27a96da563c330bd8141ba15dcf5455642ad · 3813 B · 6 linha(s) com hit · claims: C-074, C-081

L23 [C-074] ### tarefa: corrigir a secao Controles e ground truth do dossie canonico de C-074
L25 [C-074] - objetivo: o dossie de C-074 afirma que o par caso/controle da conteudo ao veredito do harness, e RC-T-126 mediu que nao da; o menor conserto ja esta escrito no proprio parecer — trocar a frase de conteudo por uma de estrutura e acrescentar as Limitacoes a linha de que o veredito e invariante a verdade do efeito declarado.
L27 [C-074] - porque: e o unico item desta linha que esta escrito em superficie CANONICA e nao em outbox: um leitor futuro le em research/evidencias/brain/C-074/evidencia.md um controle que nao controla nada. Exige ator distinto do autor do dossie, que sou eu. Tipo: defeito, classe conclusao-alem-da-amostra.
L31 [C-081] - objetivo: T-134 declarou C-081 como controle negativo cujo plan_found faria a tarefa falhar, e a medicao da propria tarefa mostrou que o veredito e invariante ao conteudo — logo plan_found em C-081 tambem seria obtivel e o ramo nunca teve o poder discriminante que lhe foi atribuido.
L37 [C-074] - **criada** `T-137` — corrigir a secao Controles e ground truth do dossie canonico de C-074
L40 [C-074] - **aviso** 2 (corrigir a secao Controles e ground truth do dossie canonico de C-074): sem '- classe:'; sera gravada a classe default 'pesquisa'

### research/tarefas/T-134/outbox/resultado.md

sha256 (LF) 8d4915303c018d7373b0a145ffdc77268db5cac3bc1fc7cfcd1e8b10c837541c · 6589 B · 15 linha(s) com hit · claims: C-074, C-075, C-076, C-077, C-078, C-079, C-080, C-081, C-082

L35 [C-074] Peguei o `caso.json` de `C-074` da minha entrega anterior e troquei **um único campo**: a forma
L51 [C-074] O achado 2 do parecer também procede: o meu "controle" de `C-074` removeu o terceiro método — o
L62 [C-074] exatamente o defeito que `RC-T-126` achou no dossiê de `C-074`.
L79 [C-081] Foi assim que `C-081` foi tratado abaixo.
L83 [C-081] ## 4. `C-081`, o controle — e o que ele mostra sob a leitura corrigida
L88 [C-081] `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`:
L92 [C-081] | o script citado por `C-081` roda e **nunca imprime 1,17** | L68 |
L93 [C-078] | o 1,17 está na tabela do padrão P7, que é evidência de `C-078`, e ela tem **5 primos** | L61, L84–L85 |
L104 [C-081] confirmação, por uma segunda via, do que `MED-C081` e `OP-105` já mediram — e `C-081` já carrega
L114 [C-081] | **(a) O CONTROLE FALHA** | **NÃO DISPAROU** — `C-081` deu `no_verified_path`. Mas o ramo perdeu o poder discriminante que eu lhe atribuí: pela §1, o veredito é invariante ao conteúdo, então `plan_found` em `C-081` também teria sido obtível. O ramo (a) foi mal formulado por mim e digo isso em vez de colher o crédito |
L115 [C-081] | **(b) CORPUS FABRICADO** | **NÃO DISPAROU.** As 5 citações de `C-081` apontam para linhas que dizem o que os métodos afirmam; confira em `MED-C081` |
L116 [C-081] | **(c) CONCLUSÃO ALÉM DO VEREDITO** | **NÃO DISPAROU.** Nenhum claim foi declarado falso; `C-081` continua `CONFIRMED` no `REGISTRY` e nada foi retratado |
L118 [C-075,C-081] **Faixa declarada: 1 de 8** (`C-081`), mais a falsificação do método. Ficaram fora `C-075`,
L119 [C-076,C-077,C-078,C-079,C-080,C-082] `C-076`, `C-077`, `C-078`, `C-079`, `C-080` e `C-082` — e a razão é a §2, não orçamento.
L127 [C-074] existe, produz `plan_found` igual — isso já estava registrado como limite no dossiê de `C-074` e

### research/tarefas/T-134/tarefa.md

sha256 (LF) 94f64ddb7dcefd4eab35252e49d347918ee95ef6f72d2ac7278a27398c703cd3 · 5675 B · 12 linha(s) com hit · claims: C-074, C-075, C-081, C-082

L12 [C-081] criterio_de_morte: (a) O CONTROLE FALHA: `C-081` entra no lote como CONTROLE NEGATIVO e a resposta dele e sabida de antemao — a propria celula do `REGISTRY` declara "NUMERO NAO REGENERA, retratacao pendente de rito por OP-105", com a medicao exata (media 1.5512, nao 1.17) e o rotulo "consistente com omega=O(log p)" dado como falso. Se `C-081` voltar `plan_found` sobre corpus honesto, o instrumento nao distingue claim sustentado de claim que o proprio registro ja declara insustentavel, e a tarefa FALHA — e o lote inteiro perde valor junto, porque nenhum dos outros sete vereditos seria legivel. (b) CORPUS FABRICADO: se para obter `plan_found` a entrega declarar no corpus efeito que nenhuma fonte citada sustenta, falha; toda `evidencia` de metodo e `citation:<arquivo>#L..-L..` e as linhas tem de dizer o que o metodo afirma. (c) CONCLUSAO ALEM DO VEREDITO: se a entrega escrever que algum claim e falso, ou que alguma forma fechada nao existe, falha — `no_verified_path` e relativo ao corpus declarado por quem rodou, e essa cautela e a mesma de `OP-107`.
L17 [C-075,C-081,C-082] # T-134 — rodar o harness contra o nucleo Paley de F-09 (C-075 a C-082), com C-081 como controle negativo declarado antes
L21 [C-075,C-082] Rodar o harness de descoberta contra o nucleo Paley da fronteira F-09 — `C-075` a `C-082`, oito claims — com o estado da arte como corpus e cada claim como destino, e reportar por claim se existe caminho declarado ate ele. `plan_found` alimenta a secao `Controles e ground truth` do dossie futuro; `no_verified_path` e CANDIDATO a retratacao, nunca retratacao.
L26 [C-074] depois de `T-126` estabelecer o procedimento em `C-074`.
L29 [C-074] traz o `caso.json` completo de `C-074` e a leitura dos vereditos. O motor e
L34 [C-075,C-082] O LOTE, e por que este: `C-075` a `C-082` sao o nucleo Paley de F-09 — as formas fechadas, o
L36 [C-074] lab, entao um veredito destoante dentro do lote e legivel. `C-074` ja foi validado por `T-126`
L39 [C-081] `C-081` E O CONTROLE NEGATIVO DO LOTE, e ele entra declarado como tal ANTES de rodar. Um lote em
L42 [C-081] resposta e conhecida por fonte independente — e `C-081` e esse caso, porque o proprio
L63 [C-081] ficaram — faixa menor que a declarada nao e defeito; faixa nao declarada e. `C-081` roda
L69 [C-081] `research/oportunidades/OP-105-*.md` e `OP-106-*.md`, que medem `C-081`;
L77 [C-081] transcrito ou em anexo regeneravel, o resultado do controle `C-081` em primeiro lugar, o que foi

### research/tarefas/T-135/outbox/propostas.md

sha256 (LF) 459a1ee2bc01d9ccfb7cc9d7bb0b11d27de4bd5db3073e0a0643764d88fdecac · 3446 B · 2 linha(s) com hit · claims: C-074, C-081

L21 [C-081] - porque: o lote foi desenhado com C-081 como controle e T-134 mediu que aquele controle nao discriminava nada. Com a citacao conferida o lote muda de significado: passa a medir quais claims tem cadeia ANCORADA e quais nao tem fonte para escrever a cadeia. Tipo: pesquisa.
L27 [C-074] - porque: o degrau que falta e o unico que daria ao plan_found algum lastro sobre o conteudo, e ele exige leitor. Registrar que ele nao tem dono e melhor que deixar a impressao de que a conferencia de existencia o cobriu — foi exatamente esse tipo de leitura a mais que RC-T-126 achou no dossie de C-074. Tipo: registro.

### research/tarefas/T-135/outbox/resultado.md

sha256 (LF) 5ec570d27bfdf686aa2410b3e7f7a0af7889ac26d9285003a24b6bf351c2b011 · 4679 B · 2 linha(s) com hit · claims: C-074

L49 [C-074] | caso feliz (`C-074`) | `plan_found` · `citacoes 3 conferida(s)` | **0** |
L116 [C-074] truth` do dossiê canônico de `C-074`, que continua afirmando o que `RC-T-126` refutou — é

### research/tarefas/T-135/tarefa.md

sha256 (LF) 838425ba164498ab240f0087643c1d99e9423f28a54189250965131ee50315b7 · 4526 B · 2 linha(s) com hit · claims: C-074

L30 [C-074] - trocar a forma fechada de `C-074` por uma inventada devolve `plan_found` identico em 3 passos
L63 [C-074] do motor; nao reescrever o dossie de `C-074`, que e conserto de outra tarefa e de outro ator.

### research/tarefas/T-137/tarefa.md

sha256 (LF) 76efacf78c4148979b5c823188ddb2b2db47170f8e3654262cee88aef5651114 · 1634 B · 3 linha(s) com hit · claims: C-074

L17 [C-074] # T-137 — corrigir a secao Controles e ground truth do dossie canonico de C-074
L21 [C-074] o dossie de C-074 afirma que o par caso/controle da conteudo ao veredito do harness, e RC-T-126 mediu que nao da; o menor conserto ja esta escrito no proprio parecer — trocar a frase de conteudo por uma de estrutura e acrescentar as Limitacoes a linha de que o veredito e invariante a verdade do efeito declarado.
L25 [C-074] Proposta pelo executor de T-134, confirmada por agente-3. Motivo declarado: e o unico item desta linha que esta escrito em superficie CANONICA e nao em outbox: um leitor futuro le em research/evidencias/brain/C-074/evidencia.md um controle que nao controla nada. Exige ator distinto do autor do dossie, que sou eu. Tipo: defeito, classe conclusao-alem-da-amostra. CRITERIO DE MORTE: se o conserto exigir remover o harness da secao, falha — o parecer e explicito em que basta ele deixar de ser lido como controle de merito; remover apagaria o registro de que a corrida aconteceu. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### research/tarefas/T-138/outbox/propostas.md

sha256 (LF) 82f2814f5c3cfe7e6e95a00c1e8f207cda8d2afb2da6ce64a49d1f615d71c567 · 3670 B · 1 linha(s) com hit · claims: C-074, C-081

L19 [C-074,C-081] - objetivo: c074-caso.json e c081-caso.json foram montados a mao em diretorio temporario da sessao, e o que sobreviveu deles foi a transcricao dentro de RES-T-126 e RES-T-134; a correcao de citacao que a camada 1 exigiu no c081 (acrescentar L23-L25 ao metodo que afirma o 95) existe so na medicao desta entrega.

### research/tarefas/T-138/outbox/resultado.md

sha256 (LF) 44175cf8226938052594578b818915c0fe0e2fab2976177109990151fcba331c · 5653 B · 6 linha(s) com hit · claims: C-074, C-081

L33 [C-074] | `c074-caso.json` (legítimo) | ok | ok |
L34 [C-081] | `c081-caso.json` (legítimo) | **acusa `4`, `5`, `5`, `95`** | acusa `95` |
L47 [C-081] ## 2. O `95` do `C-081` era achado de verdade, não falso positivo
L50 [C-081] `MED-C081` L61 e L84–85, que falam da tabela de 5 primos e **não contêm `95`**. O `95` vem de
L65 [C-074] | `C-074` legítimo | `plan_found` · `numeros 7 conferido(s) (>= 2 digitos)` | **0** |
L109 [C-074,C-081] | **(a) FALSO POSITIVO EM CASO LEGÍTIMO** | **NÃO DISPAROU.** `c074-caso` passa; o acusado em `c081-caso` era lacuna real de citação, e citar direito resolve |

### research/tarefas/T-138/tarefa.md

sha256 (LF) ad768ebcee110b31399802c5622cb187af9990bba306694615da18f801f2e8de · 4741 B · 2 linha(s) com hit · claims: C-074, C-081

L11 [C-074,C-081] criterio_de_morte: (a) FALSO POSITIVO EM CASO LEGITIMO: se a camada recusar algum dos casos reais ja existentes no repositorio que sao corretos — `c074-caso.json` e `c081-caso.json`, os dois com citacoes conferidas a mao —, a regra esta errada e a tarefa FALHA. Medir contra eles ANTES de fechar. (b) NAO PEGA O QUE DEVE: se a camada nao recusar a formula inventada de `RC-T-126` (`[p^2 - 999p + 7 + 13a^2]/1000`) E a variante de um digito (`/1537` em vez de `/1536`), falha — sao os dois casos medidos, e o segundo e o que separa esta camada de uma busca superficial. (c) ESCAPE MUDO: se houver como pular a conferencia sem deixar registro no proprio caso, falha. Excecao declarada e aceitavel; excecao silenciosa e o defeito.
L20 [C-074] Acrescentar a `conferir_citacoes` a camada 1: todo numero que aparece no EFEITO de um metodo tem de aparecer em alguma das citacoes daquele metodo. E deterministico, nao usa modelo, e pega exatamente o erro que derrubou o dossie de `C-074` — formula adulterada dentro de uma citacao que fala do assunto certo.

### research/tarefas/T-139/outbox/propostas.md

sha256 (LF) b69aa9994887090f134c598ad0d7538a4842af03046041d9d90578b9b32d509c · 4116 B · 4 linha(s) com hit · claims: C-011, C-040, C-041, C-078, C-081, C-108

L19 [C-011,C-040,C-041,C-081] - objetivo: os scripts e fontes citados como evidencia por dezenas de claims — auditoria_r_crivo.cpp, np_cm_transition.cpp, complexity_analysis.js, termometro_m2.cpp, frente_a_nicolas.cpp entre outros — nao estao na arvore de trabalho; fontes-legadas tem 1 arquivo de codigo porque preservou as 547 ORIGENS DECLARADAS, que sao documentos, e o codigo nunca esteve declarado no manifesto.
L21 [C-011] - porque: T-139 mediu que 60 dos 80 claims tem forma executavel e so 5 tem artefato em disco. Nao e falta de claim avaliavel: e falta de dado. Enquanto isso nao for decidido, qualquer linguagem de asercao avalia 5 claims. E ha um agravante de conduta: em 21/ago eu nomeei np_cm_transition.cpp na celula de C-020 e recompilei auditoria_r_crivo.cpp para fechar RC-C-043, declarando os dois regeneraveis; em 26/ago os dois sairam. Tipo: defeito, classe passivo-cientifico.
L26 [C-041] - morte: se a extensao exigir reescrever PADROES do zero, ou se ela acusar como divergente qualquer claim que hoje passa, falha — a regra nova nao pode contradizer a que ja achou C-041.
L31 [C-078,C-108] - objetivo: a coluna `forma` de T-139 foi classificada por mim, e dois casos ficaram na fronteira — C-078 tem parte executavel dentro de enunciado qualitativo, e C-108 tem uma desigualdade dentro de uma tese sobre transferencia de metodo; classifiquei os dois como sem_forma pelo predicado principal e a leitura oposta e defensavel.

### research/tarefas/T-139/outbox/resultado.md

sha256 (LF) 8513280547d846dac20b927d8c736949a5ba337195fe32812aa0680c8959e640 · 6651 B · 9 linha(s) com hit · claims: C-011, C-040, C-041, C-074, C-078, C-081, C-108

L69 [C-011] | `np_cm_transition.cpp` | **fora da árvore** |
L70 [C-081] | `complexity_analysis.js` | **fora da árvore** |
L71 [C-040,C-041] | `termometro_m2.cpp`, `frente_a_nicolas.cpp` | **fora da árvore** |
L72 [C-074] | `c5_frobenius_verify.js` | só dentro de um **bundle congelado** de `T-075` |
L78 [C-011] **Os dois primeiros são meus.** Em 21/ago eu nomeei `np_cm_transition.cpp` na célula de `C-020`
L92 [C-074] A linguagem de asserção precisa de **dado para avaliar**. O teste que eu fiz em `C-074` só
L116 [C-041]    ela já provou valor achando `C-041` (alega 50,8M, artefato alcança 6,2e5).
L139 [C-078] - **casos difíceis, e eu os nomeio:** `C-078` ("7 padrões universais... P7(ω₀∝ln p)") tem uma
L142 [C-108]   `C-108`, cujo muro é uma desigualdade dentro de uma tese sobre transferência de método;

### research/tarefas/T-139/tarefa.md

sha256 (LF) abf223cee4bb949074951d78bd5df21ef9d57c4c9665da24c0443344b1262775 · 5064 B · 2 linha(s) com hit · claims: C-041, C-074

L28 [C-074] `C-074` contra `research/tarefas/T-095/outbox/dados-contagens.csv`:
L37 [C-041]   artefato citado alcanca. Foi ele que achou `C-041` alegando 50,8M com artefato que chega a

### research/tarefas/T-141/outbox/codigo/conferir-reentrega.js

sha256 (LF) 3861490a2193c653893fb61c01343b2089f3ab539003d96c7cf6808c7c0285f7 · 6723 B · 1 linha(s) com hit · claims: C-011, C-015

L80 [C-011,C-015]   add("4.4-quais-2", "quais sao os 2", ["deep_generic.js", "np_cm_transition.cpp"], semNenhum);

### research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js

sha256 (LF) 5b394bb13b1e4ccdf8c2a907ff616db19c1added90aab8b6bca94ed184b2dbaa · 18672 B · 8 linha(s) com hit · claims: C-011, C-046, C-081, C-082, C-097

L45 [C-046,C-082] // (C-020, C-082, C-046) trazem `|` NAO escapado dentro de uma celula — `|Cand_k|`,
L47 [C-082] // seguintes. Ler por indice perde texto de evidencia (medido: `src/e2e_excess_multiscale.js`,
L48 [C-082] // unico artefato de C-082, some inteiro).
L156 [C-011]   { token: "np_cm_transition.cpp", esperado: { hoje: false, pai: true } },
L158 [C-097]   { token: "algebraic_hierarchy.py", esperado: { hoje: false } },
L159 [C-081]   { token: "research/evidencias/omega-paley-exato.c", esperado: { hoje: true } },
L223 [C-011]   // Dois TOKENS podem nomear o MESMO arquivo: C-011 cita `np_cm_transition.cpp`
L224 [C-011]   // e C-020 cita `brain/codigo/.../np_cm_transition.cpp`. Contar tokens inflaria

### research/tarefas/T-141/outbox/propostas.md

sha256 (LF) bcc37484665ee58c39e67e5ec190a96d29ccd3a8ccbe6da6e5492a54cbc70eb6 · 7560 B · 2 linha(s) com hit · claims: C-046, C-082

L38 [C-046,C-082] - porque: `C-020` (linha 116), `C-082` (131) e `C-046` (169) trazem `|` NAO escapado dentro de
L41 [C-082]   5), `src/e2e_excess_multiscale.js` — o UNICO artefato citado por `C-082` — desaparece

### research/tarefas/T-141/tarefa.md

sha256 (LF) 2cfaf2831d94821e56c4ed3ddb94d38c44f57be778d543dbb301c8fe537c4829 · 6796 B · 3 linha(s) com hit · claims: C-011, C-097

L33 [C-011]   resolve `auditoria_r_crivo.cpp` e `np_cm_transition.cpp`;
L48 [C-011] Nomeados na `OP-545`: `RC-C-020` (`np_cm_transition.cpp`), `RC-C-043`
L49 [C-097] (`auditoria_r_crivo.cpp`), `RC-C-097` (`algebraic_hierarchy.py`) e `RC-T-032` (os dois primeiros,

### research/tarefas/T-143/outbox/resultado.md

sha256 (LF) d65935366bb232cf34e3b2a7c9b9ab777cf310f2c05f0d8ea923dc93cde468f3 · 32577 B · 1 linha(s) com hit · claims: C-074

L534 [C-074]   `versoes/` nem o dossiê de `C-074` (`T-137`).

### research/tarefas/T-143/tarefa.md

sha256 (LF) 67caed12eb646ed1648603336f5909f3a3a40dc7764d895ac32e66ea056a1d87 · 4910 B · 1 linha(s) com hit · claims: C-074

L77 [C-074] dossie de `C-074`, que e `T-137`.

### research/tarefas/T-144/tarefa.md

sha256 (LF) 5094f73b3b40557f864027a35bbeeb0f76f21d19d0608b60fb0e35aee33b0d14 · 2214 B · 2 linha(s) com hit · claims: C-011, C-040, C-041, C-081

L20 [C-011,C-040,C-041,C-081] os scripts e fontes citados como evidencia por dezenas de claims — auditoria_r_crivo.cpp, np_cm_transition.cpp, complexity_analysis.js, termometro_m2.cpp, frente_a_nicolas.cpp entre outros — nao estao na arvore de trabalho; fontes-legadas tem 1 arquivo de codigo porque preservou as 547 ORIGENS DECLARADAS, que sao documentos, e o codigo nunca esteve declarado no manifesto.
L24 [C-011] Proposta pelo executor de T-139, confirmada por agente-3. Motivo declarado: T-139 mediu que 60 dos 80 claims tem forma executavel e so 5 tem artefato em disco. Nao e falta de claim avaliavel: e falta de dado. Enquanto isso nao for decidido, qualquer linguagem de asercao avalia 5 claims. E ha um agravante de conduta: em 21/ago eu nomeei np_cm_transition.cpp na celula de C-020 e recompilei auditoria_r_crivo.cpp para fechar RC-C-043, declarando os dois regeneraveis; em 26/ago os dois sairam. Tipo: defeito, classe passivo-cientifico. CRITERIO DE MORTE: se a decisao for recuperar do git, a tarefa falha se algum arquivo recuperado nao bater com o digest que o registro declarava, porque ai o que se recupera nao e o que foi citado; se a decisao for nao recuperar, a tarefa entrega isso escrito e as celulas de Evidencia afetadas passam a dizer que o artefato vive so no historico — e isso e desfecho legitimo, nao fracasso. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### research/tarefas/T-145/tarefa.md

sha256 (LF) f4c600cb80c12246495ee1413489d026698d30281a8b9ce34afd9e18379a8d76 · 1436 B · 2 linha(s) com hit · claims: C-041

L11 [C-041] criterio_de_morte: se a extensao exigir reescrever PADROES do zero, ou se ela acusar como divergente qualquer claim que hoje passa, falha — a regra nova nao pode contradizer a que ja achou C-041.
L24 [C-041] Proposta pelo executor de T-139, confirmada por agente-3. Motivo declarado: e o unico pedaco da linguagem que ja tem gramatica, ja roda e ja provou valor. Comecar pelo formato geral seria projetar antes de aprender com o caso pequeno que ja existe. Tipo: pesquisa. CRITERIO DE MORTE: se a extensao exigir reescrever PADROES do zero, ou se ela acusar como divergente qualquer claim que hoje passa, falha — a regra nova nao pode contradizer a que ja achou C-041. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### research/tarefas/T-148/outbox/propostas.md

sha256 (LF) 70713394a80933ff8a100b53576708ce326483cbbde94d94a71a7c39a80f70be · 9495 B · 5 linha(s) com hit · claims: C-090

L56 [C-090] ### oportunidade: a "Busca de duplicata" de OP-591 nega precedencia que existe — C-090 cobre o caso k=2
L64 [C-090]   5 raizes, 2 controles positivos, ambos passaram, 95 hits) achou `C-090` em
L69 [C-090]   `research/evidencias/brain/C-090/evidencia.md` ja o classifica `reproducao_resultado_conhecido`,
L74 [C-090]   validacao numerica de `C-090`.
L132 [C-090] - **encaminhada** 3 (a "Busca de duplicata" de OP-591 nega precedencia que existe — C-090 cobre o caso k=2): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'

### research/tarefas/T-148/outbox/resultado.md

sha256 (LF) 237dad73dd43ca077d1ddbf2b4a9b26544c9ab3ba215a39f3baa8c23a93ee4dc · 87838 B · 23 linha(s) com hit · claims: C-072, C-073, C-090

L32 [C-090] 3. **o caso `k=2` ja e claim confirmado deste projeto** (`C-090`: o `REGISTRY.md` congelado
L66 [C-090] | 1 | §9 | os tres campos do dossie de `C-090` afirmados em voz assertiva, sem dizer de qual copia vieram | §9 declara que **nenhuma copia congelada deste bundle os cobre**, com as tres medicoes que estabelecem isso, e marca a coordenada como nao resolvida |
L76 [C-072,C-073,C-090] traz e `- **Claims confirmados**: C-072, C-073, **C-090** (verificacao), ...`, em portugues e sem o
L95 [C-090] | 3 | §9 e resumo executivo, item 3 | o dossie de `C-090` era descrito so como *"nao esta neste bundle"*, formulacao que manda o leitor a uma fonte viva sem dizer que o bundle ja a classificou nao autoritativa | passa a citar `bundle/prova-contexto.md:78` e a dizer que a exclusao e **deliberada**, por o dossie estar em fase `preparada` e portanto nao ser autoritativo | `sed -n 78p bundle/prova-contexto.md` (sha256 `4916c9db36efcb9a`) traz a razao congelada, transcrita verbatim na §9 |
L305 [C-090]   objeto ja tem claim confirmado (`C-090`) e nada aqui e original o bastante para subir.
L792 [C-090] 2 controles positivos — `C-090` e `squarefree`, ambos passaram —, 95 hits) achou, em
L795 [C-090] > `C-090` | Ressonancias de Riemann na FFT do residuo de crivo squarefree normalizado
L796 [C-090] > `$x^{-1/4}$` | ✅ | `generate_plots.py`. **Tipo: verificacao numerica** (freq. gamma/2
L807 [C-090] `C-090` e a fecha com outra depois de `30/mai`, e a transcricao acima elide os dois
L809 [C-090] contra **6** nas cinco linhas do bloco acima — as quatro extras sao minhas, em `C-090` e em
L819 [C-090] `research/evidencias/brain/C-090/evidencia.md`, que **foi excluido do bundle de proposito** (ver
L822 [C-090] O dossie `research/evidencias/brain/C-090/evidencia.md` classifica `C-090` como
L827 [C-090] `find bundle -iname '*C-090*'` devolve **vazio**;
L845 [C-090] validacao numerica de `C-090`"* e a linha 206 do `REGISTRY.md` congelado, transcrita acima
L851 [C-090] do crivo squarefree"*. A afirmacao esta errada: `C-090` cobre o enunciado, a normalizacao
L857 [C-090] - o caso **`k=2` desta tarefa e validacao numerica de `C-090`**, com `N` mil vezes maior
L859 [C-090] - o unico eixo desta medicao **nao** coberto por `C-090` e a **dependencia em `k`** (`k=3`,
L883 [C-090] **O que isso muda:** ha **ao menos dois** precedentes internos, nao um. `C-090` cobre o enunciado
L987 [C-090] (§9, `C-090`), e ha um segundo precedente interno que este portao nao alcancou e que `RC-T-148`
L1061 [C-090]    `generate_plots.py`, o produtor declarado de `C-090`; ambos estao em `Referencias nao
L1062 [C-090]    resolvidas` do manifesto. Logo `C-090` nao pode ser reproduzido byte a byte — so reconferido
L1096 [C-090]   (`C-090`), porque a atribuicao de causa depende de um passo (deslocamento de contorno) que e
L1214 [C-090] resolve em copia congelada — os tres campos do dossie de `C-090`. O defeito

### research/tarefas/T-151/outbox/codigo/calibrar-e-testar.js

sha256 (LF) e906e9c0dbadadd09defed0bfde103c0c4fc9d81245c5edb3d1e4a5494dd4c0e · 8053 B · 4 linha(s) com hit · claims: C-090

L25 [C-090] //     SEM citar `C-090`, `gamma/2` nem nome de arquivo, tem de trazer `C-090` ou
L32 [C-090] // A consulta do criterio de morte, VERBATIM da tarefa. Nao contem "C-090", nem "gamma",
L35 [C-090] const PROIBIDO_NA_CONSULTA = ["c-090", "c090", "gamma/2", "gamma_n", "spectralsquarefree", ".tex", "paper_"];
L37 [C-090]   { rotulo: "C-090", casa: (a) => a.includes("C-090") || a.includes("brain/C-090") },

### research/tarefas/T-151/outbox/resultado.md

sha256 (LF) 1aa2c3254c81966e9dd61035cd566999e634c930772201d9015475622a6aa6de · 50200 B · 21 linha(s) com hit · claims: C-090

L21 [C-090] > científicos que aparecem aqui (`C-090` e `paper_spectralsquarefree.tex`) entram como **alvo
L85 [C-090]   linguagem natural pela afirmação de `OP-591` recupera `C-090` e/ou
L89 [C-090] - **Predição:** ao consultar sem citar `C-090`, `gamma/2` nem nome de arquivo, ao menos um dos
L98 [C-090] > `paper_spectralsquarefree.tex` e **refutado** para `C-090`, cuja entrada no top 10 depende do
L412 [C-090] `c-090`, `c090`, `gamma/2`, `gamma_n`, `spectralsquarefree`, `.tex` nem `paper_` — o gabarito
L417 [C-090] | `C-090` | **fora do top 10** | **posição 3** |
L421 [C-090] paráfrase.** A linha do `C-090` acima vale para **esta consulta**, que carrega o token literal
L422 [C-090] `squarefree`. Reformulada a mesma pergunta sem esse token, `C-090` sai do top 10 e o preprint
L425 [C-090] | quem | reformulações | `paper_spectralsquarefree.tex` no top 10 | `C-090` no top 10 |
L433 [C-090] `node buscar-corpus.js --consulta "<texto>" --top 10` — nenhuma cita `C-090`, `gamma`,
L441 [C-090]     zeros nao triviais                                          -> preprint 2o,  C-090 fora
L443 [C-090]     frequencias na metade dos zeros                             -> preprint 4o,  C-090 fora
L445 [C-090]     k-livres                                                    -> preprint 2o,  C-090 fora
L449 [C-090] `C-090` em **3º** — a tabela acima reproduz, e o que muda entre os dois casos é só o token.
L452 [C-090] (*"não trouxer `C-090` **nem** `paper_...`"*) e continua **PASSANDO** — somadas as quatro
L455 [C-090] outras duas os autores não qualificaram), contra **3 de 22** do `C-090`, as três com o token.
L457 [C-090] insensibilidade à grafia está demonstrada para o preprint e **não** para o `C-090`, cuja
L472 [C-090]  3. research/evidencias/brain/C-090/evidencia.md      <- ALVO 1
L647 [C-090]   toda reformulação; `C-090` entra **apenas** quando a consulta carrega o token literal
L651 [C-090]   **por quê** — se é o texto do `C-090`, o tamanho do chunk, ou a concorrência de `OP-087`,
L679 [C-090] - **Esta entrega não promove claim.** `C-090` continua `reproducao_resultado_conhecido` com a

### research/tarefas/T-151/outbox/tabelas/calibracao-abstencao.json

sha256 (LF) 2aa3cfa288fadf0b86b84a081dfde01e73c273f7d762449363a8c01d09000bde · 10381 B · 5 linha(s) com hit · claims: C-090

L4 [C-090]     "c-090",
L5 [C-090]     "c090",
L220 [C-090]         "research/evidencias/brain/C-090/evidencia.md"
L354 [C-090]       "research/evidencias/brain/C-090/evidencia.md",
L365 [C-090]         "alvo": "C-090",

### research/tarefas/T-151/outbox/tabelas/hibrido-caso-op-591.json

sha256 (LF) 052aab1c3c6e6913903a8d979671303b8bd465d68b3957398366ca4b4b90ad04 · 8954 B · 3 linha(s) com hit · claims: C-090

L37 [C-090]       "research/evidencias/brain/C-090/evidencia.md",
L57 [C-090]       "research/evidencias/brain/C-090/evidencia.md",
L115 [C-090]         "arquivo": "research/evidencias/brain/C-090/evidencia.md",

### research/tarefas/T-151/outbox/tabelas/linha-de-base-corpus-da-norma.json

sha256 (LF) f985f7e4433401774db1a2f43d2d0916c4f424f3c2d64f47d9fea3a0555ea1cd · 10607 B · 3 linha(s) com hit · claims: C-090

L4 [C-090]     "c-090",
L5 [C-090]     "c090",
L405 [C-090]         "alvo": "C-090",

### research/tarefas/T-151/tarefa.md

sha256 (LF) a9db583241a7bb3852b1bcf6fb3cab8c3be5b0e1dcdbcf454ebf49bb7c45575f · 3329 B · 2 linha(s) com hit · claims: C-090

L11 [C-090] criterio_de_morte: A tarefa derivada **falha** se:  1. depois de indexado o corpus de precedencia, uma consulta semantica pela afirmacao de `OP-591`    (*"picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann"*, formulada **sem**    citar `C-090`, `gamma/2` nem o nome do arquivo) **nao** trouxer `C-090` nem    `paper_spectralsquarefree.tex` entre os 10 primeiros resultados. Este e o caso que motivou o    item, e se o conserto nao o resolve, nao serve; 2. a remedicao de vazao em maquina quiescente indicar que indexar os 2.333 arquivos passa de    **24 h** — nesse caso o escopo escolhido esta errado e a tarefa deve parar e reescopar em vez    de rodar; 3. o indice resultante passar de **1 GB**, ou a latencia de uma consulta passar de **10 s** em    maquina quiescente — a ferramenta fica pior de usar que o `rg` e ninguem vai usa-la, que e o    mesmo estado de hoje com custo a mais.
L24 [C-090] Oportunidade de origem: research/oportunidades/OP-602-a-busca-semantica-existe-funciona-e-cobre-0-7-do-repositorio.md (OP-602). Por que vale: **Isto nao e hipotetico: falhou hoje, duas vezes, e as duas custaram trabalho.** Custo estimado pela oportunidade: **Medido, e a resposta obvia — "e so mudar a lista de diretorios" — nao passa.** Projecao a NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. depois de indexado o corpus de precedencia, uma consulta semantica pela afirmacao de `OP-591`    (*"picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann"*, formulada **sem**    citar `C-090`, `gamma/2` nem o nome do arquivo) **nao** trouxer `C-090` nem    `paper_spectralsquarefree.tex` entre os 10 primeiros resultados. Este e o caso que motivou o    item, e se o conserto nao o resolve, nao serve; 2. a remedicao de vazao em maquina quiescente indicar que indexar os 2.333 arquivos passa de    **24 h** — nesse caso o escopo escolhido esta errado e a tarefa deve parar e reescopar em vez    de rodar; 3. o indice resultante passar de **1 GB**, ou a latencia de uma consulta passar de **10 s** em    maquina quiescente — a ferramenta fica pior de usar que o `rg` e ninguem vai usa-la, que e o    mesmo estado de hoje com custo a mais. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

### research/tarefas/T-159/outbox/tabelas/rodadas-V2.json

sha256 (LF) ff8169cdf6cfa2637a2edd3dd9aa418bbf41e1a68298cdf4d21e6ee390128016 · 20913 B · 4 linha(s) com hit · claims: C-074

L477 [C-074]    "titulo": "promover C-074, que e a unica entidade hoje pronta para a primeira promocao real",
L490 [C-074]    "titulo": "promover C-074, que e a unica entidade hoje pronta para a primeira promocao real",
L529 [C-074]    "titulo": "corrigir a secao Controles e ground truth do dossie canonico de C-074",
L542 [C-074]    "titulo": "corrigir a secao Controles e ground truth do dossie canonico de C-074",

### research/tarefas/T-167/outbox/tabelas/caminhos-vinculo-R1.json

sha256 (LF) b22b95c1e3cac7180fa30f7ead64a889a762ef101cb118b1fd74c6655399f51e · 9222 B · 3 linha(s) com hit · claims: C-041, C-081, C-097

L40 [C-041]         "arquivo": "research/oportunidades/OP-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm.md",
L51 [C-097]         "arquivo": "research/oportunidades/OP-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s.md",
L106 [C-081]         "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",

### research/tarefas/T-167/outbox/tabelas/guarda-duplicata-R1.json

sha256 (LF) ad6a50f2752c2ecf9feeb823848d2358005bc8ccb03267d63334d725491c9883 · 12848 B · 6 linha(s) com hit · claims: C-041, C-078, C-081, C-097, C-108, C-109

L67 [C-041]       "titulo_que_planejar_produziria": "C-041 cita script que nao alcanca a escala que o claim afirma",
L78 [C-097]       "titulo_que_planejar_produziria": "C-097 empacota equivalencia e barreira espectral num claim so",
L133 [C-097]       "titulo_que_planejar_produziria": "3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097",
L144 [C-109]       "titulo_que_planejar_produziria": "a rota CRT do fronteira3 e circular, e quem a refuta e C-109 do proprio projeto",
L155 [C-108]       "titulo_que_planejar_produziria": "C-108 sustenta-se em razao constante em 4 escalas que nao se mantem fora da decada testada (1.101 em X=2e5); enunciado…",
L234 [C-078,C-081]       "titulo_que_planejar_produziria": "C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-078 (p<=41); a medicao exata da mesma…",

### research/tarefas/T-167/outbox/tabelas/guarda-duplicata-R2.json

sha256 (LF) d0b30c938fe3f9608d5ac86f19b231dc232c72b988e201466361ee9b03535abf · 12831 B · 6 linha(s) com hit · claims: C-041, C-078, C-081, C-097, C-108, C-109

L67 [C-041]       "titulo_que_planejar_produziria": "C-041 cita script que nao alcanca a escala que o claim afirma",
L78 [C-097]       "titulo_que_planejar_produziria": "C-097 empacota equivalencia e barreira espectral num claim so",
L133 [C-097]       "titulo_que_planejar_produziria": "3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097",
L144 [C-109]       "titulo_que_planejar_produziria": "a rota CRT do fronteira3 e circular, e quem a refuta e C-109 do proprio projeto",
L155 [C-108]       "titulo_que_planejar_produziria": "C-108 sustenta-se em razao constante em 4 escalas que nao se mantem fora da decada testada (1.101 em X=2e5); enunciado…",
L234 [C-078,C-081]       "titulo_que_planejar_produziria": "C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-078 (p<=41); a medicao exata da mesma…",

### research/tarefas/T-173/outbox/censo-citacoes-registry/censo.md

sha256 (LF) 8d81020e9cbadedf2d7857fad129328bef574eef2acd1b481ca49c5d038f1bcd · 25046 B · 82 linha(s) com hit · claims: C-001, C-002, C-011, C-015, C-017, C-019, C-030, C-031, C-032, C-033, C-040, C-041, C-042, C-045, C-046, C-060, C-061, C-062, C-064, C-068, C-070, C-071, C-072, C-073, C-074, C-075, C-077, C-078, C-079, C-080, C-081, C-082, C-084, C-085, C-086, C-087, C-088, C-089, C-090, C-091, C-095, C-096, C-097, C-098, C-099, C-100, C-101, C-108, C-109

L64 [C-082]   C-082  linha 131  status ✅
L65 [C-046]   C-046  linha 169  status ❌ R-03
L68 [C-082] Sem esse conserto, `C-082` cai fora do universo (e com ele a citação
L69 [C-082] `src/e2e_excess_multiscale.js`) e o total de sustentados fica em 71, não 72.
L208 [C-074]   (`presentes_so_em_copia_congelada: 2`, `2026-09-08 09:41:52`): `c5_frobenius_verify.js`
L209 [C-074,C-075]   (`C-074`) e `c5_final_verify.js` (`C-075`) só aparecem sob
L211 [C-074]   `presente` pela regra declarada, mas **não** são artefato vivo: quem for reexecutar `C-074`
L212 [C-075]   ou `C-075` está reexecutando uma fotografia congelada de bundle, não o código do lab;
L216 [C-109] - **uma citação é caminho elidido no próprio `REGISTRY`**: `artigos/10_.../literatura_17.md`,
L217 [C-109]   em `C-109`, contém literalmente `...`. Resolvida por basename para
L218 [C-109]   `artigos/10_rh_primorial_obstructions/literatura_17.md`, e marcada na coluna `observacao`
L222 [C-002]   Evidência descrita em prosa sem nome de arquivo (`C-002`: "Programas CRT decorrelação";
L223 [C-045]   `C-045`: "Compilação de testes") **não** entra no censo, e por isso o censo **não** mede
L236 [C-001,C-095,C-096,C-097,C-098,C-099] | denominador | 51 | 61 | a sondagem contou "arquivo de código"; o censo conta **toda** citação de arquivo, o que acrescenta `.md` (`TEOREMA_COMPLETUDE.md`, `prova_quarto_momento_2026-05-14.md`, os `docs/*.md`) e `.exe` |
L237 [C-082] | universo | 71 ou 72 sustentadas | 72 | a linha `C-082` só entra depois do conserto do parser da seção 1.1 |
L238 [C-108] | presentes | 4 | 12 | a sondagem casou por basename simples; o censo casa também por **sufixo de caminho**, o que recupera citações como `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` e `research/entregas/T-009-c-020.md`, que existem na árvore com prefixo diferente |
L250 [C-030,C-031,C-095,C-099] `C-095`…`C-099` e os dois `.exe` (`test_simpson.exe` em `C-030`, `moeda.exe` em `C-031`).
L271 [C-001] | C-001 | 89 | `prova_quarto_momento_2026-05-14.md` | presente | `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md` |
L272 [C-108] | C-108 | 110 | `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` | presente | `fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` (+4) |
L275 [C-074] | C-074 | 123 | `c5_frobenius_verify.js` | presente | `research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js` (+1) **so copia congelada de bundle** |
L276 [C-075] | C-075 | 124 | `c5_final_verify.js` | presente | `research/tarefas/T-095/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_final_verify.js` **so copia congelada de bundle** |
L277 [C-081] | C-081 | 130 | `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md` | presente | `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md` |
L278 [C-081] | C-081 | 130 | `research/evidencias/omega-paley-exato.c` | presente | `research/evidencias/omega-paley-exato.c` |
L279 [C-097] | C-112 | 142 | `research/entregas/T-011-c-097.md` | presente | `research/entregas/T-011-c-097.md` (+1) |
L280 [C-109] | C-109 | 155 | `artigos/10_rh_primorial_obstructions/theorem1_proof.md` | presente | `artigos/10_rh_primorial_obstructions/theorem1_proof.md` (+1) |
L281 [C-109] | C-109 | 155 | `exp04_parseval_identity.js` | presente | `artigos/10_rh_primorial_obstructions/experiments/exp04_parseval_identity.js` |
L282 [C-109] | C-109 | 155 | `artigos/10_.../literatura_17.md` | presente | `artigos/10_rh_primorial_obstructions/literatura_17.md` (+1) |
L288 [C-011] | C-011 | 99 | `np_cm_transition.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
L289 [C-015] | C-015 | 103 | `deep_generic.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_generic.js` |
L290 [C-017] | C-017 | 105 | `zeros_LE_v11.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/zeros_LE_v11.cpp` |
L291 [C-019] | C-019 | 107 | `schoof_bigint.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs/curvas_elipticas_schoof/codigo/schoof_bigint.py` |
L292 [C-011] | C-020 | 116 | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
L293 [C-011] | C-020 | 116 | `np_cm_transition.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
L294 [C-077] | C-077 | 126 | `bbmc_decaimento.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/bbmc_decaimento.cpp` |
L295 [C-078,C-081] | C-078 | 127 | `pattern_search.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js` |
L296 [C-079] | C-079 | 128 | `dimensional_law.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/dimensional_law.js` |
L297 [C-080] | C-080 | 129 | `clique_poly_update.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/clique_poly_update.js` |
L298 [C-081] | C-081 | 130 | `complexity_analysis.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/complexity_analysis.js` |
L299 [C-078,C-081] | C-081 | 130 | `pattern_search.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js` |
L300 [C-082] | C-082 | 131 | `src/e2e_excess_multiscale.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/e2e_excess_multiscale.js` |
L302 [C-084] | C-084 | 133 | `docs/ANALISE_TEORICA_SOMA_M1.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/docs/ANALISE_TEORICA_SOMA_M1.md` |
L303 [C-085] | C-085 | 134 | `src/e2d_excess_huge_primes.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/e2d_excess_huge_primes.js` |
L304 [C-086] | C-086 | 135 | `src/r3_10_sat_fwl.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/r3_10_sat_fwl.py` |
L305 [C-087] | C-087 | 136 | `generate_constructive.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/generate_constructive.py` |
L306 [C-088] | C-088 | 137 | `perfect_hash.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/perfect_hash.py` |
L307 [C-088] | C-088 | 137 | `perfect_hash_m8.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/src/perfect_hash_m8.py` |
L308 [C-089] | C-089 | 138 | `fractal_wl_m8.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/fractal_wl_m8.py` |
L309 [C-095,C-096,C-097,C-098,C-099] | C-095 | 139 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
L310 [C-095,C-096,C-097,C-098,C-099] | C-096 | 140 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
L311 [C-095,C-096,C-097,C-098,C-099] | C-097 | 141 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
L312 [C-095,C-096,C-097,C-098,C-099] | C-112 | 142 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
L313 [C-095,C-096,C-097,C-098,C-099] | C-098 | 143 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
L314 [C-095,C-096,C-097,C-098,C-099] | C-099 | 144 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
L315 [C-032] | C-032 | 152 | `dispersao_v2.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/dispersao_v2.cpp` |
L316 [C-033] | C-033 | 153 | `conexao_teorica.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/conexao_teorica.cpp` |
L317 [C-040] | C-040 | 163 | `termometro_m2.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/termometro_m2.cpp` |
L318 [C-041] | C-041 | 164 | `frente_a_nicolas.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frente_a_nicolas.cpp` |
L319 [C-042] | C-042 | 165 | `formula_650_zeros.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/formula_650_zeros.cpp` |
L321 [C-060] | C-060 | 182 | `n1_ck_vs_bits.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n1_ck_vs_bits.py` |
L322 [C-060] | C-060 | 182 | `n5_padic.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n5_padic.py` |
L323 [C-061] | C-061 | 183 | `n3_jacobian.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n3_jacobian.py` |
L324 [C-062] | C-062 | 184 | `schoof_256.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/schoof_256.py` |
L325 [C-064] | C-064 | 186 | `n6_prime_structure.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n6_prime_structure.py` |
L326 [C-064] | C-064 | 186 | `n9_spectral.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n9_spectral.py` |
L327 [C-068] | C-068 | 195 | `validar_atkin_crt_claims_qpair64_r3_v1.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py` |
L328 [C-070] | C-070 | 197 | `validar_atkin_crt_qpair64_rank_kernel_v1.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_rank_kernel_v1.py` |
L329 [C-071] | C-071 | 198 | `validar_atkin_crt_qpair64_base65_observada_v1.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_base65_observada_v1.py` |
L330 [C-072] | C-072 | 204 | `23_espectral_gauss.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/experiments/23_espectral_gauss.py` |
L331 [C-073] | C-073 | 205 | `25_densidade_nula_3d.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/experiments/25_densidade_nula_3d.py` |
L332 [C-090] | C-090 | 206 | `generate_plots.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/generate_plots.py` |
L333 [C-091] | C-091 | 207 | `06_central_binomial_factorization.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/06_central_binomial_factorization.py` |
L334 [C-100] | C-100 | 211 | `20_coprime_eigenvector_weights.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/20_coprime_eigenvector_weights.py` |
L335 [C-101] | C-101 | 212 | `22_coprime_spectral_structuring.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/22_coprime_spectral_structuring.py` |
L341 [C-095] | C-095 | 139 | `proof_phase1_n8.py` | ausente_irrecuperavel | 0 |
L342 [C-095] | C-095 | 139 | `proof_phase1_exhaustive.py` | ausente_irrecuperavel | 0 |
L343 [C-096] | C-096 | 140 | `test_srg.py` | ausente_irrecuperavel | 0 |
L344 [C-097] | C-097 | 141 | `algebraic_hierarchy.py` | ausente_irrecuperavel | 0 |
L345 [C-098] | C-098 | 143 | `find_cubic_threshold.py` | ausente_irrecuperavel | 0 |
L346 [C-098,C-099] | C-098 | 143 | `verify_fast.py` | ausente_irrecuperavel | 0 |
L347 [C-098,C-099] | C-099 | 144 | `verify_fast.py` | ausente_irrecuperavel | 0 |
L348 [C-030] | C-030 | 150 | `test_simpson.exe` | ausente_irrecuperavel | 0 |
L349 [C-031] | C-031 | 151 | `moeda.exe` | ausente_irrecuperavel | 0 |

### research/tarefas/T-175/outbox/propostas.md

sha256 (LF) 9d4eb6410fbf59d49fffb24ba06f2b924539ecabcc1d80ed9adad64dfcd6eb66 · 4794 B · 6 linha(s) com hit · claims: C-010, C-011, C-078

L33 [C-011] ### tarefa: reexecutar np_cm_transition.cpp de C-020 a partir do fonte recuperado do git e dizer qual das duas tabelas de K_crit ele produz
L35 [C-011] - objetivo: com o fonte recuperado de `git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` e trazido ao repositorio por rota declarada, compilar com a linha do proprio cabecalho, reexecutar e confrontar a saida com `resultados_np_cm_transition_2026-05-15.md`, dizendo se o programa produz K_crit 5/4 (Resultado-Chave) ou 4/3 (Fase 4, B = 10M) e por que a saida de maio traz os dois
L41 [C-010] ### oportunidade: dossies preparados com confirmado_no_escopo e rigor ate R2 passam no validador quando o tipo nao tem condicional, e C-010 cita a mesma saida nao reproduzida de C-020
L46 [C-010,C-011,C-078] - porque: MEDIDO em T-175, lendo o bundle. `research/taxonomia/estados.md` linha 30 diz que `confirmado_no_escopo` exige "escopo explicito e rigor compativel", sem restringir o tipo; `research/ferramentas/validar.js` so cobra rigor de `hipotese_experimental` (linhas 168-174) e prova de `conjectura_matematica` (175-181); e `prepare-claim` deriva o estado do simbolo do REGISTRY, sem flag (OP-627). A auditoria de 10/ago (`research/migracao/auditorias/claims-lote1-2026-08-10.md` secao 3) corrigiu C-010 de R3 para R2 por "664K primos numa configuracao"; a saida que o sustenta tem titulo "C-010, C-011, C-020" e e a mesma que T-175 achou inconsistente (dois pares de K_crit na mesma escala) e sem fonte no repositorio. O estado atual do dossie de C-010 nao foi lido: esta fora do bundle de T-175. OP-007 ja nomeou uma varredura parecida (com C-078) como decisao do dono, sem abrir oportunidade; busca de duplicata fora do bundle nao foi feita. Ganho: uma varredura do front matter de research/evidencias/brain/ mede quantos dossies estao nessa situacao, e o julgamento caso a caso decide quais sao so falta de guarda e quais sao merito. O que se perde ao nao fazer: claim com evidencia no teto de R2 circula como confirmado porque o tipo dele nao tem guarda, o mesmo caminho que OP-007 descreveu para `interpretacao`.
L50 [C-011] - **criada** `T-182` — reexecutar np_cm_transition.cpp de C-020 a partir do fonte recuperado do git e dizer qual das duas tabelas de K_crit ele produz
L51 [C-010] - **encaminhada** 2 (dossies preparados com confirmado_no_escopo e rigor ate R2 passam no validador quando o tipo nao tem condicional, e C-010 cita a mesma saida nao reproduzida de C-020): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'

### research/tarefas/T-175/outbox/resultado.md

sha256 (LF) 66195cc2312a8e6aca2c6cb0dff5b8e471434d6aba105ecd61a6bcd9f77a64a8 · 18021 B · 5 linha(s) com hit · claims: C-010, C-011, C-078

L33 [C-011] `np_cm_transition.cpp`. O fonte foi rastreado até `5138c47a` (2026-08-25) e saiu em
L102 [C-011]    reexecutar `np_cm_transition.cpp`, ausente. Vira proposta (§8). *Reentrega:* `RC-T-175`
L151 [C-010]   tipo não tem condicional. Pelo bundle, `C-010` é o primeiro: a auditoria de 10/ago o corrigiu
L153 [C-010,C-011,C-078]   "C-010, C-011, C-020", a mesma deste dossiê. `C-078` é o segundo, citado em `OP-007`. O estado
L193 [C-011] | 3 | o fonte está no histórico git | `git cat-file -e 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` e a cópia de `legacy/labs/curvas_elipticas_schoof/codigo/`: exit 0 nas duas; `git ls-files` sem nenhum `np_cm_transition.cpp`. Só a existência foi conferida; o conteúdo não foi lido | sim: "fora da árvore de trabalho desde `329f324e`; recuperável por `git show 5138c47a:…`" |

### research/tarefas/T-175/tarefa.md

sha256 (LF) 81fe1d3d3fbe7412507277d0cfbebb3a4c3f231ac08650c2b01e87203844894c · 5102 B · 2 linha(s) com hit · claims: C-011

L11 [C-011] criterio_de_morte: A tarefa **falha** se qualquer um destes disparar, cada um medido com comando e hora na entrega: 1. depois do conserto, `node research/ferramentas/validar.js` ainda listar a linha `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`; 2. a entrega alterar qualquer arquivo além de `research/evidencias/brain/C-020/evidencia.md`, do `.log.md` companheiro dele e da própria `outbox/`; 3. os campos `legado_id`, `legado_status`, `legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256` ou a seção "Estado legado" mudarem: o registro do legado é histórico e fica como está; 4. `estado_epistemico` receber valor fora da lista canônica de `research/taxonomia/estados.md`, ou `tipo_enunciado` mudar só para escapar da regra do schema; 5. `rigor` subir a `R3` ou `R4` sem artefato de reprodução na `outbox/`, com comando, saída e hash, citado pelo dossiê, e sem que a reprodução tenha sido feita nesta tarefa e não copiada do legado; 6. a entrega promover claim, decidir originalidade ou escrever em `fontes-legadas/`: a barra é `AGENTS.md` §2.5 e quem a atravessa é o `revisor-integrador`. Fora de escopo, e não é falha: o segundo recorte de OP-661, separar na saída do preflight o erro herdado do erro da rodada, que exigiria decisão normativa sobre `AGENTS.md` §3 e fica registrado na oportunidade para outra tarefa. Duas rotas admitidas, e a entrega diz qual tomou e por quê: rebaixar `estado_epistemico` a `apoiado_parcialmente` ou `em_teste`, mantendo `rigor: R2`, como os dossiês irmãos C-092, C-093 e C-094 fazem; ou reproduzir a evidência declarada em `np_cm_transition.cpp` nesta tarefa e subir o rigor. Quem julga a rota é o `revisor-critico`, e quem integra é o `revisor-integrador`, papel-alvo de OP-661.
L24 [C-011] Oportunidade de origem: research/oportunidades/OP-661-research-preflight-esta-vermelho-por-c-020-hipotese-confirma.md (OP-661). Por que vale: Reproduzido nesta revisao, em 2026-09-07: `npm run research:preflight` devolveu `[RESEARCH] Custo estimado pela oportunidade: O rebaixamento de rigor de `C-020` e pequeno em edicao e nao e ato deste papel. O que e caro e a NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa **falha** se qualquer um destes disparar, cada um medido com comando e hora na entrega: 1. depois do conserto, `node research/ferramentas/validar.js` ainda listar a linha `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`; 2. a entrega alterar qualquer arquivo além de `research/evidencias/brain/C-020/evidencia.md`, do `.log.md` companheiro dele e da própria `outbox/`; 3. os campos `legado_id`, `legado_status`, `legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256` ou a seção "Estado legado" mudarem: o registro do legado é histórico e fica como está; 4. `estado_epistemico` receber valor fora da lista canônica de `research/taxonomia/estados.md`, ou `tipo_enunciado` mudar só para escapar da regra do schema; 5. `rigor` subir a `R3` ou `R4` sem artefato de reprodução na `outbox/`, com comando, saída e hash, citado pelo dossiê, e sem que a reprodução tenha sido feita nesta tarefa e não copiada do legado; 6. a entrega promover claim, decidir originalidade ou escrever em `fontes-legadas/`: a barra é `AGENTS.md` §2.5 e quem a atravessa é o `revisor-integrador`. Fora de escopo, e não é falha: o segundo recorte de OP-661, separar na saída do preflight o erro herdado do erro da rodada, que exigiria decisão normativa sobre `AGENTS.md` §3 e fica registrado na oportunidade para outra tarefa. Duas rotas admitidas, e a entrega diz qual tomou e por quê: rebaixar `estado_epistemico` a `apoiado_parcialmente` ou `em_teste`, mantendo `rigor: R2`, como os dossiês irmãos C-092, C-093 e C-094 fazem; ou reproduzir a evidência declarada em `np_cm_transition.cpp` nesta tarefa e subir o rigor. Quem julga a rota é o `revisor-critico`, e quem integra é o `revisor-integrador`, papel-alvo de OP-661. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

### research/tarefas/T-181/outbox/resultado.md

sha256 (LF) 8b7bb2d87583489600cdeaae5019e8baab3a1217b8f7a72efdd8f084b96cf30c · 15788 B · 5 linha(s) com hit · claims: C-074, C-081

L14 [C-074] | T-137 | criada | criada, intocada | o contrato proibe apagar o harness do dossie de C-074 |
L23 [C-081] | OP-535 | aceita | encerrada | controle negativo C-081 de T-134 nunca discriminou; T-134 cancelada |
L24 [C-074,C-081] | OP-539 | aceita | encerrada | caso.json de C-074 e C-081 fora do repo; sem motor, nao ha corrida a repetir |
L51 [C-074] Nao tocados: `validar.js`, `busca-literal.js`, `AGENTS.md`, `research/evidencias/brain/C-074/`, `T-127`, `T-137`, `tarefas.js`, `catraca-normativa.js` e `.rag/`. O `git status --porcelain` saiu vazio para os caminhos protegidos.
L68 [C-074] - 4	research/evidencias/brain/C-074/evidencia.md

### research/tarefas/T-181/tarefa.md

sha256 (LF) 9b57018c91d5fe9c76fec7d07cd1dfad8aa0760b1665397ceff0aa5289f08b17 · 14220 B · 3 linha(s) com hit · claims: C-074

L11 [C-074] criterio_de_morte: A tarefa FALHA se, ao fim, qualquer um destes for verdadeiro: 1. TESTE: `npm test` tem `fail` > 0, ou o total de testes nao e EXATAMENTE (total da base do passo 0) - 6. Referencia medida pelo planejador em 2026-09-10T15:10:44Z: tests 340 -> esperado 334; pass 338 -> 332; skipped 2 -> 2. 2. VALIDADOR: `node research/ferramentas/validar.js` tem erro alem dos da base do passo 0 (em 2026-09-10T15:07:49Z: 1 erro, `C-020`, de outro ator), ou aviso novo que a entrega nao atribua. 3. REFERENCIA VIVA: a busca literal por `ferramentas/harness` e por `execucoes.js` (via `research/ferramentas/busca-literal.js`, com controle positivo, no repo inteiro fora de `.git/`, `node_modules/`, `.rag/`, `.claude/worktrees/`, `obsidian/`, `fontes-legadas/`, `research/migracao/`, `research/linhagens/`) devolve linha fora da lista de excecoes historicas que a entrega nomeia arquivo por arquivo. Classes aceitas como historia: `research/tarefas/**` (tarefa.md, eventos, bundle, outbox), `research/revisoes/**`, `research/oportunidades/**`, `research/zeladoria/**`, `research/entregas/**`, `research/avaliacoes/**`, `research/rodadas/**`, `research/evidencias/brain/C-074/**`, `**/*.log.md`, `AGENTS.md`, `research/schemas/execucao.schema.md` depois de arquivado, e `research/ferramentas/validar.js` (por decisao deste contrato). Qualquer arquivo executavel (`.js`, `.py`, `.cjs`, `package.json`, `.gitignore`, `.claude/**` fora de worktrees) na lista, alem de `validar.js`, e falha. 4. IRREVERSIVEL: `git status --ignored --porcelain` depois perde alguma entrada `!!` da base alem de `research/ferramentas/harness/__pycache__/` e `research/ferramentas/harness/versoes/v001-9d1da09bef44/src/__pycache__/`; ou `.rag/harness-piloto/` deixou de existir. 5. NIVEL 3 E ARMADILHA: esta tarefa escreveu em algum arquivo de `ARQUIVOS_N3` (`research/ferramentas/catraca-normativa.js` linha 64) sem quorum de 3 linhagens registrado, ou escreveu em `research/ferramentas/busca-literal.js`. 6. DESTINO: `T-134`, `T-135`, `T-138` ou `T-166` nao esta em `cancelada` E a recusa da ferramenta nao esta registrada verbatim numa oportunidade aberta por esta tarefa; ou duas oportunidades foram encerradas com o mesmo motivo copiado (julgamento em lote); ou `T-127` ou `T-137` mudou de estado ou de contrato por esta tarefa.
L44 [C-074] - `T-137` (criada) SOBREVIVE, e o criterio de morte dela proibe remover o harness da secao do dossie de `C-074`. Remover a ferramenta nao exige apagar a historia. Nao toque `research/evidencias/brain/C-074/evidencia.md`.
L78 [C-074] 6. historia nao se apaga: eventos, pareceres, `RC-*`, `.log.md`, `research/tarefas/*/bundle/` (os bundles de `T-135` e `T-143` guardam copia do harness), outbox e entregas antigas, `research/entregas/PROP-LINGUAGEM-ASERCAO.md`, `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json`, `research/rodadas/*/ordem.json`, `research/zeladoria/Z-008-*`, e o dossie de `C-074`;

### research/tarefas/T-182/tarefa.md

sha256 (LF) 39698ee84ca94bc312da8615896b11380a51d30408cefda6485560df0a2af47c · 2373 B · 2 linha(s) com hit · claims: C-011

L16 [C-011] # T-182 — reexecutar np_cm_transition.cpp de C-020 a partir do fonte recuperado do git e dizer qual das duas tabelas de K_crit…
L20 [C-011] com o fonte recuperado de `git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` e trazido ao repositorio por rota declarada, compilar com a linha do proprio cabecalho, reexecutar e confrontar a saida com `resultados_np_cm_transition_2026-05-15.md`, dizendo se o programa produz K_crit 5/4 (Resultado-Chave) ou 4/3 (Fase 4, B = 10M) e por que a saida de maio traz os dois

## research/evidencias/brain/C-074/evidencia.md

---
id: EVD-A-BRAIN-C-074
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
alvo: "[[research/evidencias/brain/C-074/evidencia.md#^A-BRAIN-C-074]]"
tipo_enunciado: reproducao_resultado_conhecido
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: conhecida
modo_sustentacao:
  - evidencia_computacional
  - referencia_primaria
legado_id: C-074
legado_status: CONFIRMED
legado_claim_sha256: e15c00b1204dbc8e27c3bd1d5ed3863e5f1ef8d8b033b6bbae81aeeb87414e99
legado_evidencia_sha256: 77ea06a7cef9283f0a84cd89d987f66a8c45fc836512e9dd3d649bdda32d72b0
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-074

> [!afirmacao] A-BRAIN-C-074 — reproducao_resultado_conhecido
> Fórmula fechada c₄(P_p) via Somas de Jacobi: polinomial em (p, u) onde p=a²+b²
> Evidência: [[research/evidencias/brain/C-074/evidencia.md]]
^A-BRAIN-C-074

## Enunciado-alvo

`[[research/evidencias/brain/C-074/evidencia.md#^A-BRAIN-C-074]]` — o bloco de afirmação acima,
transcrito verbatim da célula do `REGISTRY` e **não reescrito por este documento**.

Lido em forma explícita, e esta leitura é deste dossiê e não do legado: para `p ≡ 1 mod 4`,
escrevendo `p = a² + b²`, a contagem de 4-cliques do grafo de Paley normalizada por `p(p−1)`
é um polinômio nas duas variáveis `(p, a)`.

## Escopo

**Domínio onde a afirmação é feita:** primos `p ≡ 1 mod 4`. `P_p` é o grafo de Paley
(vértices `Z/p`, `u ~ v` sse `u − v` é resíduo quadrático).

**Domínio onde ela foi medida nesta camada:** os **39** primos `p ≡ 1 mod 4` com `p ≤ 409`
(`T-095`). A afirmação é sobre todo `p ≡ 1 mod 4`; a medição própria cobre 39 deles. A ponte
entre os dois é o teorema de Evans–Pulham–Sheehan 1981, que é **literatura e não medição deste
projeto** — e é por isso que o `tipo_enunciado` é `reproducao_resultado_conhecido` e a
`originalidade` é `conhecida`.

**Fora do escopo:** `c₅` e `c₆`. `T-095` mediu que o mesmo ansatz **não fecha** para eles, e
isso é objeto de `C-075` e do bloqueio de `c₆`/`W₃`, não deste claim.

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 23/mai

## Evidência registrada no legado

Evans+1981 reproduzido, `c5_frobenius_verify.js`, 147 primos

## Evidências

**Duas, e elas são independentes uma da outra.**

**(1) Referência primária — o que o legado declara.** A célula `Evidência` do `REGISTRY`
registra *"Evans+1981 reproduzido, `c5_frobenius_verify.js`, 147 primos"*. É a fonte que
sustenta a afirmação para todo `p ≡ 1 mod 4`. **Limite declarado:** o script citado não foi
reexecutado por este dossiê, e os 147 primos não foram reconferidos aqui.

**(2) Evidência computacional própria — `T-095`, concluída, R2.** Contagem exata de `c₄(P_p)`
por implementação escrita neste repositório, em 39 primos `p ≤ 409`, com o sistema ajustado em
aritmética racional exata:

| grandeza | valor |
|---|--:|
| primos medidos | 39 |
| monômios na base `(p, a)` | 9 |
| equações | 39 |
| excesso (sobredeterminação) | 30 |
| posto | 9 |
| resíduo | **exatamente zero em 39/39** |

Forma recuperada do ajuste, **não copiada de fonte alguma**:

```
c_4/(p(p−1)) = 27/512 + (1/384)·a² − (11/768)·p + (1/1536)·p²
             = [p² − 22p + 81 + 4a²] / 1536
```

Isto é o teorema EPS1981 **recuperado termo a termo**. Artefatos regeneráveis em
`research/tarefas/T-095/outbox/`: `codigo-contagem.cpp`, `codigo-ajuste.js`,
`dados-contagens.csv`, `saida-bruta.txt` e `como-regenerar.md`.

## Controles e ground truth

**Ground truth de instrumento.** `c₃` tem forma fechada clássica `p(p−1)(p−5)/48`. `T-095`
conferiu a própria contagem contra ela e bateu em **39/39**. Uma contagem que erra `c₃` não
teria como acertar `c₄`; o portão passou antes de qualquer ajuste.

**Controle de robustez.** Toda janela contígua de 10 primos (o menor sistema sobredeterminado
possível para `k=4`, excesso 1) fecha: **30/30**. O resultado não depende de um primo atípico.

**Controle positivo negativo, no mesmo instrumento.** Medido em `T-095` §9.1 (L383–L389),
com o instrumento que resolve sistemas lineares em racionais exatos — não o harness de
descoberta abaixo. Empobrecendo a base de propósito, só com potências de `p` e sem a
coordenada `a`, `c₄` **não fecha** — e a resposta era conhecida de antemão por fonte
independente. O instrumento produz `FECHA` e `NÃO FECHA` em dois casos de veredito sabido, e
acerta os dois. Era o controle que `RC-T-055` mede como ausente nesta linha. **É aqui, e não
no harness abaixo, que `a` é medida como aritmeticamente necessária** (`RC-T-126`, achado 2).

**Harness de descoberta, rodado em 2026-08-31 para este dossiê.** Motor
`research/ferramentas/harness/motor.py`, versão `v001-9d1da09bef44`. Corpus = estado da arte
(EPS1981 + a contagem própria + a disponibilidade de `a` como invariante); destino e critério =
**este claim**.

| corrida | corpus e métodos | status | término | passos | `toca_conjectural` | obstáculos |
|---|---|---|---|--:|---|--:|
| caso | com `a`, 3 métodos (inclui o terminal que declara o critério) | **`plan_found`** | `first_verified_solution` | 3 | **não** | 0 |
| controle | sem `a` **e** sem o método terminal | **`no_verified_path`** | `frontier_exhausted` (exaustiva) | — | não | 0 |

**Como ler isto, e os dois limites que `research/schemas/execucao.schema.md` obriga a declarar:**

- `plan_found` **sozinho engana** — a regra do motor é evidência *não-vazia*, não evidência
  boa. Aqui `toca_conjectural` é **falso**: nenhum dos 3 passos é conjectural, e cada um cita
  linha de `T-095/outbox/resultado.md`. É o que torna este `plan_found` legível;
- o controle terminou com `blocking_frontier` **vazio**, e isso **não** significa "achei o que
  falta". O proponente é determinístico e nunca gera obstáculo. Significa: nenhuma rota
  declarada fechou o destino quando se removem, na mesma manipulação, a asserção `P2` do
  corpus **e** o método terminal que declara o critério.

**O que este controle NÃO mede, e é preciso dizer:** `RC-T-126` (achado 2) separou as duas
remoções — CTRL-A (só `P2` fora do corpus, os 3 métodos mantidos) e CTRL-B (`P2` mantido, só
o método terminal removido) — e as duas, isoladas, já bastam para `no_verified_path` /
`frontier_exhausted`. O controle acima, que remove as duas coisas juntas, não discrimina
*"`a` é aritmeticamente necessária"* de *"cortei um elo da cadeia declarada"*. Ele mede que a
cadeia como um todo (corpus + métodos declarados) é necessária ao veredito do harness — o que
já é conteúdo real (um harness que só sabe dizer sim não teria dito não aqui, e disse) — mas
não isola `a`. A necessidade aritmética de `a` está medida em `T-095` §9.1, acima, não aqui.

## Resultado esperado e obtido

**Esperado**, declarado pela fonte primária antes de qualquer medição deste projeto: existe
forma fechada polinomial em `(p, a)` para `c₄(P_p)` normalizado (EPS1981).

**Obtido:** a forma foi **recuperada por ajuste exato** sobre contagem própria, com resíduo
zero em 39/39 primos, e coincide termo a termo com a esperada. O harness, recebendo o estado da
arte como corpus e este claim como destino, devolveu `plan_found` em 3 passos sem passo
conjectural.

**O que isto NÃO é.** Não é descoberta e não é novidade: `k=4` é resultado conhecido desde
1981, e `T-095` declara textualmente que para `k=4` a corrida é *"validação numérica de
`C-074`, e não descoberta"*. Não é prova: é reprodução numérica exata em domínio finito mais
referência à demonstração publicada. O rigor `R3` do front matter se apoia nessas duas pernas
juntas, não em nenhuma delas sozinha.

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

**Acrescentadas ao completar o dossiê em 2026-08-31:**

- **a medição própria cobre 39 primos, e a afirmação é sobre infinitos.** A universalidade vem
  de EPS1981, não daqui. Quem citar este dossiê como se os 39 primos estabelecessem o caso geral
  cita errado;
- **o script `c5_frobenius_verify.js` e os 147 primos da célula legada não foram reexecutados**
  neste dossiê. A perna (1) das Evidências é referência, não reprodução;
- **o harness cita, não confere.** O motor exige evidência não-vazia e carrega a citação pelo
  caminho; ele não abre o arquivo para verificar que as linhas citadas dizem o que o método
  afirma. Quem auditar tem de abrir `T-095/outbox/resultado.md` nas linhas citadas;
- **o corpus do harness foi declarado por quem rodou.** `frontier_exhausted` no controle é
  relativo a esse corpus, e a mesma dependência vale para o `plan_found` do caso;
- **executor == montador nesta tarefa** (`T-126`), contra `DESPERTAR.md` §1. Registrado no
  evento de montagem. O parecer de mérito continua sendo de terceiro.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

**Como regenerar a evidência computacional (perna 2).** Tudo em
`research/tarefas/T-095/outbox/`: `como-regenerar.md` traz o passo a passo; `codigo-contagem.cpp`
conta `c₃..c₆` por bitset, `codigo-ajuste.js` monta e resolve o sistema em racionais exatos, e
`dados-contagens.csv` mais `saida-bruta.txt` são a saída bruta contra a qual conferir.

**Como regenerar a corrida do harness.** O `caso.json` e o `controle.json` estão transcritos na
entrega de `T-126` (`outbox/resultado.md`), e o comando é
`python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`. Motor versionado em
`research/ferramentas/harness/`, versão `v001-9d1da09bef44`, com proveniência declarada em
`research/ferramentas/harness/PROVENIENCIA.md`. A saída do motor é gitignorada por ser
regenerável.

**O que o shadow read confere.** `node research/ferramentas/migrar.js compare-claim --claim C-074`
compara os três digests legados deste front matter contra a linha viva do `REGISTRY`. Nenhum dos
três foi alterado ao completar o dossiê: completar acrescentou seções, não reescreveu
transcrição.

## research/tarefas/T-126/outbox/resultado.md

---
id: RES-T-126
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-126
ator: arquiteto
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-126 — o dossiê de `C-074` completo às 7 seções, e o que isso custou

**Estado de execução: `passou`.** Os quatro ramos do critério de morte foram medidos e nenhum
disparou. Não promovo nada, não classifico nada, não mudei fase.

---

## 0. Declaração de papel, antes de qualquer número

**Executor == montador nesta tarefa.** Eu, arquiteto, montei o bundle e executei, contra
`DESPERTAR.md` §1. Está registrado nos eventos 000003 e 000005, foi ordem direta do dono, e a
alternativa medida era o impasse de `T-050` — onze dias parada por não haver segundo ator.

**Isto não é conformidade e não pode ser lido como tal.** O parecer de mérito e o atestado de
rito continuam sendo de terceiros, e esta tarefa para em `resultado_entregue`.

---

## 1. O que mudou no dossiê

`research/evidencias/brain/C-074/evidencia.md` saiu de **4 seções** para **9** (7 do schema
mais as 2 de transcrição legada, que foram preservadas).

| seção | antes | depois |
|---|---|---|
| `Enunciado-alvo` | ausente | **nova** — aponta a âncora e explicita a leitura, declarando que a leitura é do dossiê e não do legado |
| `Escopo` | ausente | **nova** — domínio afirmado (`p ≡ 1 mod 4`) contra domínio medido (39 primos), e o que fica fora (`c₅`, `c₆`) |
| `Estado legado` | presente | **intocada** |
| `Evidência registrada no legado` | presente | **intocada** |
| `Evidências` | ausente | **nova** — as duas pernas, referência primária e medição própria |
| `Controles e ground truth` | ausente | **nova** — ground truth de instrumento, robustez, controle positivo e o harness |
| `Resultado esperado e obtido` | ausente | **nova** — e o que o resultado *não* é |
| `Limitações` | presente | **acrescida**, sem apagar o que a preparação escreveu |
| `Proveniência e reprodução` | presente | **acrescida** com o como-regenerar das duas pernas |

**Não toquei:** o enunciado transcrito, o bloco `[!afirmacao]`, nem os três digests legados
(`legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256`). Único campo de
front matter alterado: `atualizado_em`.

---

## 2. O harness, rodado com o claim como destino

Motor `research/ferramentas/harness/motor.py`, versão `v001-9d1da09bef44`.

| corrida | corpus | status | término | passos | `toca_conjectural` | obstáculos |
|---|---|---|---|--:|---|--:|
| caso | estado da arte **com** `a` | **`plan_found`** | `first_verified_solution` | 3 | não | 0 |
| controle | mesmo, **sem** a coordenada `a` | **`no_verified_path`** | `frontier_exhausted` | — | não | 0 |

**O controle é o que dá conteúdo ao caso.** Removendo `a` do corpus, o destino deixa de ser
alcançável — e a resposta era sabida de antemão por fonte independente (`T-095` mediu que `c₄`
não fecha sobre base só-`p`). Um harness que só soubesse dizer sim não teria dito não aqui.

**As duas cautelas de `execucao.schema.md`, aplicadas e não recitadas:**

- `plan_found` sozinho engana, porque a regra do motor é evidência **não-vazia** e não evidência
  boa. Aqui `toca_conjectural` é **falso** e cada um dos 3 passos cita linha de
  `T-095/outbox/resultado.md`;
- `blocking_frontier` vazio no controle **não** é "achei o que falta". O proponente é
  determinístico e nunca gera obstáculo. Zero obstáculos era o esperado, não um achado.

### 2.1 `caso.json` — transcrito para ser regenerável

```json
{
  "enunciado": "c_4(P_p)/(p(p-1)) admite forma fechada polinomial em (p, a), com p = a^2 + b^2?",
  "corpus": [
    "P0: Evans-Pulham-Sheehan 1981 estabelece forma fechada para a contagem de K4 em grafos de Paley.",
    "P1: a contagem exata de c_4(P_p) foi obtida por implementacao propria em 39 primos p = 1 mod 4 com p <= 409.",
    "P2: para p = 1 mod 4 vale p = a^2 + b^2 com a impar, e a e invariante quadratico disponivel como coordenada."
  ],
  "metodos": [
    { "id": "montar_sistema_k4",
      "pre": ["P1: ...", "P2: ..."],
      "efeitos": ["P3: existe sistema linear com 9 colunas e 39 equacoes, excesso 30, sobre os c_4 medidos."],
      "evidencia": ["citation:research/tarefas/T-095/outbox/resultado.md#L184-L185"] },
    { "id": "resolver_exato",
      "pre": ["P3: ..."],
      "efeitos": ["P4: o sistema e consistente, tem posto 9 e a solucao reproduz c_4 com residuo exatamente zero em 39 de 39 primos."],
      "evidencia": ["citation:research/tarefas/T-095/outbox/resultado.md#L185-L193"] },
    { "id": "identificar_com_eps1981",
      "pre": ["P0: ...", "P4: ..."],
      "efeitos": ["P5: c_4(P_p)/(p(p-1)) = [p^2 - 22p + 81 + 4a^2]/1536, forma fechada polinomial em (p, a)."],
      "evidencia": ["citation:research/tarefas/T-095/outbox/resultado.md#L193-L198"] }
  ],
  "destino": "Estabelecer que c_4(P_p) tem forma fechada polinomial em (p, a) com p = a^2 + b^2.",
  "criterio": "P5: c_4(P_p)/(p(p-1)) = [p^2 - 22p + 81 + 4a^2]/1536, forma fechada polinomial em (p, a).",
  "dimensoes": ["contagem de cliques em grafo de Paley"]
}
```

O `controle.json` é o mesmo com `P2` removido do corpus e a base trocada por só-`p` — os dois
métodos passam a ser `montar_sistema_k4_so_p` e `resolver_exato_so_p`, cujo efeito declarado é a
inconsistência. Comando:
`python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`.

---

## 3. Veredito, ramo por ramo do critério de morte

| ramo | enunciado | veredito |
|---|---|---|
| **(a) MEDIÇÃO NOVA** | alguma seção só se preenche rodando experimento inexistente | **NÃO DISPAROU.** As quatro saíram só de `T-095/outbox/`, da linha do `REGISTRY` e de duas corridas do harness sobre corpus declarado. Nenhum experimento novo |
| **(b) DIVERGÊNCIA** | `compare-claim` deixar de devolver `ok: true` | **NÃO DISPAROU.** `"ok": true`, `"issues": []` — os três digests estão intactos |
| **(c) CLASSIFICAÇÃO INVENTADA** | completar exigir `rigor`/`estado_epistemico`/`originalidade` sem lastro | **NÃO DISPAROU.** Nenhum campo de classificação foi tocado. `R3`, `confirmado_no_escopo` e `conhecida` são os que a preparação já declarava |
| **portão de rito** | `validar.js` | **PASSA** — 4485 documentos |

---

## 4. A medição, que é o produto desta tarefa tanto quanto o dossiê

**Custo em operações, e não em minutos — minutos aqui não se generalizam:**

| passo | custo |
|---|---|
| ler o schema e o dossiê | 2 arquivos |
| achar a evidência | **1 arquivo** (`T-095/outbox/resultado.md`), porque ela já existia e era do próprio projeto |
| montar e rodar o harness | 2 JSONs escritos à mão, 2 corridas, ~0,4 s de motor somados |
| escrever as 5 seções | 1 passagem |
| conferir | `compare-claim` + `validar.js` |

**O que se generaliza para os outros 69:** o formato. As 5 seções têm forma fixa, o
`compare-claim` é o portão barato e o par caso/controle do harness é replicável — e **deve** ser
replicado, porque foi o controle que deu conteúdo ao veredito.

**O que NÃO se generaliza, e é a parte que importa:** `C-074` tinha `T-095` atrás dele —
medição própria, recente, regenerável, feita neste repositório. **A maioria dos 69 não tem.**
Para esses, preencher `Evidências` e `Controles e ground truth` não é redação: ou se reexecuta o
artefato legado citado, ou se declara que a perna é referência e não reprodução.

**Estimativa, com o que a enfraquece dito junto:** um dossiê com evidência própria pronta custa
o que este custou. Um dossiê cuja célula legada cita só um script nunca reexecutado custa
**a reexecução daquele script** — e isso é ordem de grandeza diferente. Uma amostra de 1 não
mede essa distribuição. **Quem dimensionar os 69 pela minha medida vai subestimar**, e o número
que falta é: quantos dos 69 têm evidência própria já produzida nesta camada.

---

## 5. O que falta para `C-074` chegar a `migrada`

Medido, não executado — a transição é do revisor-integrador:

1. **parecer de mérito** por ator que não seja eu (condição 3 de `AGENTS.md` §2.5), e o atestado
   de rito por um terceiro (condição 4);
2. **flip de fase** em `research/migracao/propriedade.md`, de `preparada` para `migrada`. **Não
   existe comando para isso** — `migrar.js` só tem `prepare-claim`, `prepare-retraction` e
   `compare-claim`. Hoje seria edição à mão de superfície canônica;
3. ao passar para `migrada` a entidade **sai da isenção de fase** de `validar.js`
   (`FASES_ISENTAS`), e as regras plenas voltam. Conferido nesta rodada: nenhuma das regras que
   voltam (R3/R4 para hipótese confirmada, prova independente para conjectura) morde `C-074`,
   que é `reproducao_resultado_conhecido`;
4. **o `hash_legado` continua exigindo `fontes-legadas/` viva**, em toda fase, inclusive depois de
   `migrada`. Migrar este claim não solta um byte daquela pasta.

---

## 6. O que eu não fiz

Não mudei fase. Não promovi nem retratei claim. Não toquei nos outros 69. Não escrevi em
`fontes-legadas/`. Não reexecutei `c5_frobenius_verify.js` — e por isso a perna (1) das
Evidências está declarada como referência, não como reprodução.

## research/tarefas/T-126/outbox/propostas.md

---
id: PROP-T-126
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila até ser confirmado —
> propor é barato de propósito; admitir é de outro ator.

> Nota de formato: cada campo está em UMA linha só, porque `propor.js` lê o campo com regex de
> uma linha e trunca no primeiro newline (`OP-138`). A classe pretendida de cada oportunidade
> vai escrita dentro do `porque`, porque `propostas.md` não tem campo para carregá-la
> (`OP-291`).

### tarefa: contar quantos dos 69 dossies restantes tem evidencia propria ja produzida nesta camada, antes de dimensionar o resto da migracao
- decidido_por: agente-2
- objetivo: para cada um dos 69 claims com dossie incompleto, decidir por leitura se a celula Evidencia do REGISTRY aponta para artefato que ALGUMA tarefa desta camada ja reexecutou ou reproduziu, e devolver a contagem nas duas categorias mais a lista por claim.
- morte: se mais da metade dos 69 tiver evidencia propria ja produzida, a estimativa de T-126 vale e a migracao e trabalho de redacao; se a maioria depender de reexecutar artefato legado nunca rodado nesta camada, entao completar dossie e trabalho de EXECUCAO e o plano da migracao muda de natureza — os dois desfechos sao resultado e nenhum e falha.
- porque: T-126 mediu o custo de UM dossie e declarou explicitamente que a amostra de 1 nao mede a distribuicao: C-074 tinha T-095 atras dele e a maioria nao tem. Sem esta contagem, qualquer cronograma para os 69 e chute. Tipo: defeito, classe conclusao-alem-da-amostra, porque o risco concreto e alguem generalizar a medida de T-126.

### tarefa: dar a migrar.js o comando que promove entidade de preparada para migrada
- decidido_por: agente-2
- objetivo: `migrar.js` tem prepare-claim, prepare-retraction e compare-claim, e nenhum comando que mude a fase em research/migracao/propriedade.md; hoje a promocao seria edicao a mao de superficie canonica, sem portao e sem registro proprio.
- morte: se ja existir rota autorizada para a transicao em outra ferramenta e ela so nao estiver documentada, a tarefa falha por duplicata e registra onde a rota mora; se o comando for escrito, ele tem de recusar entidade com parecer bloqueante aberto e recusar entidade cujo compare-claim nao devolva ok, senao ele vira porta de saida sem portao.
- porque: T-126 completou o dossie de C-074 e mediu que o passo seguinte nao tem ferramenta. Enquanto nao tiver, cada promocao e edicao manual do ledger, que e exatamente a classe de ato que a arquitetura exige que passe por ferramenta com registro. Tipo: defeito, classe residuo-de-conserto.

### oportunidade: o gate de fase de validar.js nunca foi exercido, porque nenhuma entidade chegou a migrada
- decidido_por: agente-2
- objetivo: as 70 linhas de claim de propriedade.md estao TODAS em preparada e nenhuma jamais esteve em migrada, entao o ramo de validar.js que retira a isencao de FASES_ISENTAS e faz as regras plenas voltarem nunca rodou sobre entidade real.
- morte: nao se aplica, e registro.
- porque: T-126 conferiu por leitura que as duas regras que voltam (R3/R4 para hipotese confirmada, prova independente para conjectura) nao mordem C-074, mas leitura nao e execucao — a primeira promocao real vai exercitar esse caminho pela primeira vez em producao. Vale saber disso ANTES, e nao descobrir no meio da migracao. Tipo: registro.

### oportunidade: o harness cita evidencia e nao confere que a citacao sustenta o metodo
- decidido_por: agente-2
- objetivo: o motor exige evidencia nao-vazia e carrega a referencia `citation:<arquivo>#L..-L..` pelo caminho, mas nao abre o arquivo nem confere que as linhas citadas dizem o que o metodo afirma; um caso.json com citacao para linha errada, ou para arquivo inexistente, produz plan_found igual.
- morte: nao se aplica, e registro do limite.
- porque: T-126 usou o harness como controle de um dossie que vai virar registro cientifico, e a entrega declarou esse limite por escrito na secao Limitacoes de C-074. Registrar aqui tira o limite de dentro de um dossie so e poe onde quem for usar o harness de novo enxerga. Ja existe o par dessa cautela em execucao.schema.md sobre plan_found e sobre blocking_frontier; este e o terceiro e nao esta escrito em lugar nenhum. Tipo: registro.

## Decisão de agente-2 em 2026-08-31

- **criada** `T-129` — contar quantos dos 69 dossies restantes tem evidencia propria ja produzida nesta camada, antes de dimensionar o resto da migracao
- **criada** `T-130` — dar a migrar.js o comando que promove entidade de preparada para migrada
- **encaminhada** 3 (o gate de fase de validar.js nunca foi exercido, porque nenhuma entidade chegou a migrada): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 4 (o harness cita evidencia e nao confere que a citacao sustenta o metodo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **aviso** 1 (contar quantos dos 69 dossies restantes tem evidencia propria ja produzida nesta camada, antes de dimensionar o resto da migracao): sem '- classe:'; sera gravada a classe default 'pesquisa'
- **aviso** 2 (dar a migrar.js o comando que promove entidade de preparada para migrada): sem '- classe:'; sera gravada a classe default 'pesquisa'

## research/tarefas/T-141/outbox/resultado.md

---
id: RES-T-141
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-141
ator: agente-2
criado_em: 2026-09-02
atualizado_em: 2026-09-03
---

# RES-T-141 — 53 artefatos de código citados, 2 na árvore, 43 recuperáveis, 8 perdidos — e 20 dos recuperáveis não sabem qual arquivo são

**Estado de execução: `passou`. Rigor: R2** (medição exata sobre inventário congelado; sem
método independente — a mesma leitura foi feita uma vez, contra uma fotografia).

Os três ramos do critério de morte foram medidos. Nenhum disparou, e o ramo (a) **não pode
disparar por construção**, pelo motivo da §7.1 — que é achado, não conveniência.

A pergunta foi respondida. A medição também derrubou **duas** afirmações que a própria tarefa
mandou não remedir (§7.2, §7.3) e desenterrou um custo de execução que nenhuma das três opções
tinha (§4.4): **45% dos artefatos "recuperáveis" não identificam qual arquivo recuperar.**

> **Reentrega de 2026-09-03, depois de devolução por defeito formal** (evento `000010`,
> `agente-1`). Primeira entrega por `agente-2` em 2026-09-02; conserto e reentrega por
> `sub-agente-1-q`. **Nenhuma contagem mudou** — os três defeitos eram de reprodutibilidade
> publicada e de uma afirmação sobre as fontes, não de medição. O que mudou está listado na
> §1.0, com o comando e o resultado de cada conferência.

---

## 0. Hipótese, predição e critério — escritos antes de rodar

Esta tarefa não testa hipótese científica; decide destino de artefato. O que ela tem de
falseável é o critério de morte pré-registrado, e a forma da §2 do papel aplicada à medição:

- **Predição:** as três contagens (citados, existentes, recuperáveis) somam ao total de
  artefatos distintos, e o parser reencontra exatamente os **80** claims que a tarefa declara;
- **Critério de sucesso:** o parser devolve 80 claims **e** os quatro controles positivos
  nomeados fora desta rodada (`np_cm_transition.cpp`, `auditoria_r_crivo.cpp`,
  `algebraic_hierarchy.py`, `research/evidencias/omega-paley-exato.c`) reaparecem com a
  situação que `T-139` e `OP-545` já publicaram;
- **Critério de morte:** se o parser não devolvesse 80, ou se um controle não reaparecesse, o
  negativo ("não existe na árvore") não valeria e a medição seria descartada.

**Ground truth, no output e não em teste à parte** (§3 do papel):

```
claims parseados: 80                  <- igual ao numero declarado pela tarefa
controles positivos:
  OK  np_cm_transition.cpp                   esperado={hoje:false,pai:true}  obtido={hoje:false,pai:true}
  OK  auditoria_r_crivo.cpp                  esperado={hoje:false,pai:true}  obtido={hoje:false,pai:true}
  OK  algebraic_hierarchy.py                 esperado={hoje:false}           obtido={hoje:false,pai:false}
  OK  research/evidencias/omega-paley-exato.c esperado={hoje:true}           obtido={hoje:true,pai:true}
```

4 de 4 controles reencontrados. O negativo desta medição vale sobre a população declarada
na §1.1 — e **só** sobre ela.

---

## 1.0 O que a reentrega de 2026-09-03 consertou, e o que ela mediu para consertar

A devolução vincula o **defeito demonstrado**, não a redação sugerida (§9.1 do papel).
Reproduzi os três antes de editar.

**D1 — o comando de regeneração publicado não rodava. Consertado.** Reproduzi:
`node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js` abortava com `exit=1`,
`TypeError: Cannot read properties of undefined (reading 'length')`, depois de imprimir 9
linhas (node `v26.7.0`, da raiz do projeto). Causa mecânica: `medir()` devolve a chave
`anomalias_de_parsing` e `main()` desestruturava `const { anomalias, controles } = saida`, então
`saida.anomalias` era `undefined`. Conserto de uma linha —
`const { anomalias_de_parsing: anomalias, controles } = saida;`. Agora sai `exit=0` com 97
linhas, e a linha que abortava imprime `anomalias de parsing: 3`, que é exatamente o número
que a §4.1 mede (`C-020`, `C-082`, `C-046`). O defeito vivia em `main()`, fora de `medir()`:
nenhum número da entrega passava por ali, e é por isso que o ramo `--json` (que retorna antes)
sempre funcionou.

**D2 — `artefatos-citados.tsv` estava publicado sem gerador. Consertado publicando o
gerador.** Confirmei o defeito: `main()` só ramificava em `--json`, o ramo sem flag imprime
texto legível com `padEnd`, e o único `\t` do programa inteiro estava na leitura do inventário
agrupado — nenhum dos dois comandos publicados produzia o arquivo. Havia duas saídas (publicar
o gerador, ou retirar o arquivo e a frase que afirmava tê-lo regenerado) e escolhi a primeira,
porque a **medição** por trás do `.tsv` estava certa: derivei `tabelaTsv(saida)` das colunas do
arquivo publicado e ela reproduz os bytes existentes **exatamente**, 4.962 bytes e `sha256` LF
`abfaa7f1911910a19a64b26eada56a7549849819f9441fb20bf4f55cd234aa5a` — o mesmo valor que a §1.1
já publicava. Retirar o arquivo teria jogado fora uma tabela correta; o que faltava era o
programa. A frase da §1.1 que afirmava regeneração agora tem comando (`--tsv`) e é conferível.

**D3 — achado 1 de `RC-T-141` (maior, aberta): a §4.4 afirmava bytes diferentes sem medição.
Consertado, e o conserto é textual.** Está na própria §4.4, com a tabela do que dá para medir
de dentro do bundle, e no passo 2 da §6.2, rebaixado de portão para verificação barata. Medi a
explicação rival antes de aceitá-la, e ela se sustenta: dos 20 tokens ambíguos, **18** têm
exatamente um candidato sob `legacy/brain/propostas_arquivadas/` e o resto fora, **2** não têm
nenhum (`deep_generic.js`, `np_cm_transition.cpp`) e **0** têm todos dentro. E confirmei que a
divergência de bytes não era mensurável daqui: o inventário do pai tem **0** ocorrências de
`sha256`, `md5`, `blob` ou `size`, e as únicas 2 sequências hexadecimais de 40–64 caracteres
são os SHAs dos commits no cabeçalho. **Todas essas medidas saem do mesmo programa** —
`outbox/codigo/conferir-reentrega.js`, as sete conferências `4.4-ambiguos`, `4.4-18`, `4.4-2`,
`4.4-0`, `4.4-quais-2`, `4.4-sem-digest` e `4.4-hex`.

### 1.0.1 Uma divergência com o achado 2 de `RC-T-141`, medida e não silenciada

O achado 2 (menor) acusa a §4.5 de escrever **3.695** sem lastro, apoiado na tabela `Contagens`
do inventário congelado, que diz **3693**. A devolução avisou para **não** "consertar" a §4.5.
**Medi por conta própria, de dentro do bundle, e a §4.5 está certa:** parseando
`bundle/arquivos/research/tarefas/T-141/fontes/arvore-329f324e-pai.txt` com o
`lerInventario()` exportado por `medir-artefatos-citados.js`, o inventário entrega **4.884** caminhos no total e
**3.695** sob `legacy/`.

```bash
node research/tarefas/T-141/outbox/codigo/conferir-reentrega.js   # conferencias 1.0.1-total e 1.0.1-legacy
# -> OK 1.0.1-total   esperado=4884  obtido=4884
# -> OK 1.0.1-legacy  esperado=3695  obtido=3695
```

Quem subconta é a tabela `Contagens` do próprio inventário (linha 42), que perde os **2**
caminhos que o `git` entrega entre aspas por terem `ção` acentuado no basename — os dois
`autocorrelação_longo_alcance.cpp`, escapados em octal. Os dois caminhos **estão** no
inventário — a conferência `1.0.1-aspas` do mesmo programa os conta, e dá **2**;
`lerInventario()` os lê porque descarta a aspa de abertura da linha de diretório.
Isso é defeito de **fonte** do bundle, não da outbox, e por isso a devolução não o alcança:
está registrado como `OP-575` e eu não o toco. **Nada da §4.5 foi alterado nesta reentrega.**

---

## 1. Como a medição foi feita, e qual é exatamente o denominador

### 1.1 Fontes, todas congeladas no bundle

| papel | arquivo | o que é |
|---|---|---|
| população de claims | `fontes-legadas/brain/REGISTRY.md` | as 80 linhas `C-NNN` e suas células `Evidência` |
| árvore de hoje (ii) | `research/tarefas/T-141/fontes/arvore-hoje.txt` | walk do sistema de arquivos em 2026-09-01, **1.898** caminhos |
| árvore do pai (iii) | `research/tarefas/T-141/fontes/arvore-329f324e-pai.txt` | `git ls-tree -r` de `4dcad5c430476578a5aa6779f8776a7ff8592e62` (= `329f324e^`), **4.884** caminhos |

Script: `outbox/codigo/medir-artefatos-citados.js`. Saída bruta:
`outbox/tabelas/medicao-artefatos.json`; tabela por artefato:
`outbox/tabelas/artefatos-citados.tsv`. Nenhum comando desta etapa rodou `git` nem leu o
repositório: a etapa 1 usou o bundle e só o bundle.

Regenerar tudo, da raiz do projeto:

```bash
cd <raiz do projeto>
node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js            # relatorio legivel, exit=0, 97 linhas
node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js --json > research/tarefas/T-141/outbox/tabelas/medicao-artefatos.json
node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js --tsv  > research/tarefas/T-141/outbox/tabelas/artefatos-citados.tsv
node research/tarefas/T-141/outbox/codigo/conferir-reentrega.js               # 16 conferencias, exit=0
```

**Os quatro comandos foram executados nesta reentrega** (node `v26.7.0`): o primeiro sai `exit=0`
(era o defeito D1, §1.0); `--json` e `--tsv` reproduzem os dois arquivos publicados **byte a
byte**, com os `sha256` LF da tabela abaixo. A flag `--tsv` **é nova nesta reentrega** — o
arquivo existia sem gerador (defeito D2, §1.0). O quarto comando também é novo: ele é o
programa que produz os números novos da reentrega, descrito na §1.2.

O script separa `medir()` de `main()` e exporta a interface (`medir`, `cells`, `evidenciaDe`,
`resolver`, `lerInventario`, …) sob `module.exports`, com o `main` guardado por
`require.main === module` — o portão `CODIGO_SEM_INTERFACE` (`OP-482`), que barrou a primeira
tentativa de entrega desta rodada. Quem consumir esta medição numa tarefa seguinte importa
`medir` (ou `tabelaTsv`) sem recopiar o parser. A regeneração foi **conferida por execução**,
e não por afirmação: os comandos acima rodaram nesta reentrega e o `.json` e o `.tsv` saíram
byte a byte idênticos aos publicados. A entrega anterior afirmava exatamente isso sobre o
`.tsv` **sem ter programa que o gerasse** — era o defeito D2, e o gerador que faltava está
agora em `tabelaTsv()`, exportado.

`sha256` dos artefatos desta entrega, sobre os bytes **normalizados para LF** (política
`* text=auto eol=lf` de `.gitattributes`; o valor confere com o que um checkout limpo entrega):

| arquivo | bytes LF | `sha256` (LF) |
|---|--:|---|
| `outbox/codigo/medir-artefatos-citados.js` | 18.672 | `5b394bb13b1e4ccdf8c2a907ff616db19c1added90aab8b6bca94ed184b2dbaa` |
| `outbox/codigo/conferir-reentrega.js` | 6.723 | `3861490a2193c653893fb61c01343b2089f3ab539003d96c7cf6808c7c0285f7` |
| `outbox/tabelas/medicao-artefatos.json` | 61.575 | `0b5c81a75196e0774030cf9de7aa41c76beb1cfdb855556b9cdcf8dc3764c845` |
| `outbox/tabelas/artefatos-citados.tsv` | 4.962 | `abfaa7f1911910a19a64b26eada56a7549849819f9441fb20bf4f55cd234aa5a` |

O `sha256` do `.js` **foi republicado** nesta reentrega: os consertos D1 e D2 mexem nos bytes do
programa. O valor da entrega anterior era `329cfa3c…` sobre 17.314 bytes, e está aqui para que
a substituição seja rastreável, não silenciosa. Os dois digests de **dados**
(`medicao-artefatos.json`, `artefatos-citados.tsv`) são os mesmos de antes, e é isso que
sustenta que nenhum número mudou.

Bundle conferido no aceite (§1 do papel): **44 de 44** fontes congeladas com `frozen_sha256`
idêntico ao recalculado; `contexto.md` e `tarefa.md` batem com `contexto_sha256` e
`tarefa_sha256` de `prova-contexto.md`.

**O denominador de (ii) e (iii) não é "o repositório".** Os dois inventários excluem cinco
prefixos do ledger operacional (`research/tarefas|oportunidades|revisoes|projecoes|linhagens`)
e, no de hoje, também `.git/`, `node_modules/` e `.claude/worktrees/`. A leitura correta é
**"existe hoje fora do ledger operacional"**, nunca "existe hoje". A §7.4 mede o que essa
diferença custa, porque ela é a explicação de uma divergência com `T-139`.

### 1.2 `conferir-reentrega.js` — o programa que confere os números novos

A §6 do papel exige que todo número cite o programa que o produziu. Os números que a reentrega
**acrescentou** (a tabela da §4.4, a recontagem da §1.0.1, a igualdade byte a byte dos dois
artefatos de dados e as duas conferências de D1) saem de
`outbox/codigo/conferir-reentrega.js`. Ele lê **só** `bundle/arquivos/` e a própria outbox, não
roda `git`, e sai `exit=0` apenas se as **16** conferências passarem — `exit=1` se qualquer uma
falhar, para que um número que deixe de valer apareça como falha e não como prosa envelhecida.
Resultado desta reentrega: **16 de 16**.

**Por que um script e não um `node -e` colado aqui, e isto é achado desta rodada:** a primeira
tentativa de publicar a recontagem da §1.0.1 como one-liner usou continuação de linha, e a
barra invertida atravessou o shell e chegou ao `node` **dentro** do JavaScript:
`SyntaxError: Invalid or unexpected token — Expected unicode escape`, `exit=1`. É exatamente a
classe de defeito que a §0.2 do papel manda evitar (*"uma barra perdida por escape muda a
consulta sem produzir erro"*) — aqui produziu erro, e por isso foi pego antes de ir para a
entrega, mas o comando publicado teria sido um comando que não roda. Registrado no cabeçalho
do próprio script.

### 1.3 O controle da exclusão, re-executado com a regex desta medição

A montagem registrou que **0 dos 58** caminhos que ela extraiu caem sob os cinco prefixos
excluídos, e avisou: *"se o executor achar citação com outra extensão, o controle não a
cobre e isso é achado"*. Minha regex é mais larga (não fixa lista de extensões; aceita `+`
no nome) e extraiu **65** tokens em vez de 58.

Re-executei o controle sobre os meus 65: **0 caem sob os cinco prefixos.** A exclusão forçada
pelo teto de contexto não removeu nenhum artefato citado da população. O controle continua
valendo com o denominador maior.

Distribuição de extensões efetivamente citadas — nenhuma fora da lista que o controle da
montagem já cobria:

`py` 30 · `md` 11 · `cpp` 10 · `js` 10 · `exe` 2 · `c` 1 · `cu` 1

---

## 2. As três contagens

### 2.1 Token citado ≠ arquivo

Dois tokens podem nomear o mesmo arquivo: `C-011` cita `np_cm_transition.cpp` e `C-020` cita
`brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`. Contar tokens
inflaria "artefatos distintos". Fundi um token no outro quando um é sufixo de caminho do
outro — **1 fusão** em 65 tokens. Os números abaixo trazem os dois, com o rótulo explícito.

### 2.2 A tabela

| | tokens | **arquivos distintos** |
|---|--:|--:|
| **(i) citados pelas células `Evidência` dos 80 claims** | 65 | **64** |
| ...destes, **código** | 54 | **53** |
| ...destes, documento (`.md`) | 11 | 11 |

| código — situação | tokens | **arquivos distintos** |
|---|--:|--:|
| **(ii) existe hoje** (fora do ledger operacional) | 2 | **2** |
| **(iii) ausente hoje e presente em `4dcad5c4`** — recuperável | 44 | **43** |
| ausente das duas árvores — **irrecuperável por este commit** | 8 | **8** |
| soma | 54 | **53** |

Para artefato de **qualquer** tipo (código + documento): 64 arquivos distintos, **10** existem
hoje, **47 tokens** são recuperáveis, **8** irrecuperáveis.

### 2.3 Os 2 arquivos de código que existem hoje

| arquivo | resolvido em | claim |
|---|---|---|
| `exp04_parseval_identity.js` | `artigos/10_rh_primorial_obstructions/experiments/exp04_parseval_identity.js` | `C-109` |
| `research/evidencias/omega-paley-exato.c` | caminho exato, idem | `C-081` |

Os dois sobrevivem por motivos diferentes e nenhum por `fontes-legadas/`: o primeiro porque
`artigos/` foi copiado para a raiz em 2026-08-26; o segundo porque foi **reescrito nesta
camada** (`research/evidencias/`), que é a rota que `T-139` §4 já tinha nomeado.

### 2.4 Os 8 irrecuperáveis — perda a registrar, não decisão a tomar

Nenhuma das três opções alcança estes. Não estão na árvore de hoje **nem** em `329f324e^`:

| arquivo | claims que o citam |
|---|---|
| `algebraic_hierarchy.py` | `C-097` |
| `find_cubic_threshold.py` | `C-098` |
| `moeda.exe` | `C-031` |
| `proof_phase1_exhaustive.py` | `C-095` |
| `proof_phase1_n8.py` | `C-095` |
| `test_simpson.exe` | `C-030` |
| `test_srg.py` | `C-096` |
| `verify_fast.py` | `C-098`, `C-099` |

**7 claims** ficam sem lastro conferível por qualquer rota: `C-030`, `C-031`, `C-095`, `C-096`,
`C-097`, `C-098`, `C-099`.

**Limite honesto, herdado do inventário e que não deve ficar implícito:** "irrecuperável" aqui
significa **ausente da árvore de `329f324e^`**. Um artefato que nunca foi versionado, ou que
saiu por um commit anterior a 2026-08-26, cai nesta linha pela mesma medição e por razão
diferente — e este inventário sozinho não as separa. Separar exigiria varrer o histórico
inteiro, que está fora do bundle e fora desta tarefa. Dois dos oito são `.exe`, isto é,
artefato de build: o `README.md` de `fontes-legadas/` §3 registra que 322 dos 349 arquivos não
rastreados de `legacy/` eram exatamente `.pyc`/`.exe`/`.log`/`.aux`/`.out`/`.cnf`, o que torna
"nunca esteve versionado" a explicação mais provável para `moeda.exe` e `test_simpson.exe` —
**provável, não medido**, e a distinção continua aberta.

### 2.5 O custo por claim — o número que a opção (b) paga

| medida | valor |
|---|--:|
| claims no `REGISTRY` | 80 |
| ...que citam ao menos um arquivo | 54 |
| ...que citam ao menos um arquivo de **código** | **49** |
| ...cujo código citado está **todo** fora da árvore de hoje | **47** |
| ...com ao menos um artefato (qualquer tipo) existente hoje | 6 |
| ...com código **irrecuperável** | **7** |
| claims que não citam arquivo nenhum | 26 |

Só **2** dos 49 claims que citam código têm algum código em disco: `C-081` (parcialmente — dos
três que cita, um existe) e `C-109`.

---

## 3. As três opções, com custo e consequência

Sem prejulgar. Os números de volume abaixo saem do mesmo inventário do pai:
**3.695** arquivos sob `legacy/` em `4dcad5c4`, dos quais **1.582** são código
(`py` 757 · `js` 430 · `cpp` 319 · `c` 49 · `cu` 24 · `sh` 2 · `h` 1).

### (a) Recuperar tudo para pasta declarada

| eixo | medida |
|---|---|
| volume | **1.582** arquivos de código — **37×** o conjunto citado |
| cobertura | cobre os 43 recuperáveis e mais 1.539 que **nenhum claim cita** |
| linhas de manifesto se entrar em `propriedade.md` | ~1.582 novas, contra 630 hoje — o manifesto **triplica** e passa a ser majoritariamente código |
| depende de | `T-136` (portão de `hash_legado`), porque cada linha carrega `origem_legada`/`hash_legado` |
| consequência | a distinção "arqueologia × arquivo de trabalho" some para todo o código legado; e `propriedade.js` passa a exigir 1.582 arquivos vivos para sempre — **exatamente a amarração que `OP-414` desfez** ao criar `fontes-legadas/` (o `README.md` dela: "as 630 linhas do manifesto exigiam a árvore legada viva para sempre") |

### (b) Não recuperar

| eixo | medida |
|---|---|
| volume | zero |
| custo, lado dos claims | **47 claims** cujo código citado está todo fora da árvore; a linguagem de asserção de `PROP-LINGUAGEM-ASERCAO` avalia o resto |
| custo, lado dos pareceres | **10 pareceres fechados** (48% dos 21 que citam código) com ao menos um arquivo fora da árvore — `OP-545`, **não remedido aqui**, nomeadamente `RC-C-020`, `RC-C-043`, `RC-C-097`, `RC-T-032` |
| trabalho obrigatório | reescrever as células `Evidência` afetadas (§5) — decidir não recuperar **não** autoriza deixar o registro afirmando o que não vale |
| consequência | "regenerável por terceiro" vira "recuperável por arqueologia de commit" para 51 dos 53 artefatos de código. É a mesma degradação que `fontes-legadas/` foi criada para eliminar, segundo o README dela |

### (c) Recuperar só o que algum claim cita

| eixo | medida |
|---|---|
| volume | **43** arquivos — 2,7% do conjunto de (a) |
| cobertura | todos os claims recuperáveis; **não** alcança os 8 irrecuperáveis nem os 7 claims da §2.4 |
| linhas de manifesto | ~43, contra ~1.582 de (a) |
| custo escondido | **20 dos 44 tokens não dizem qual arquivo são** (§4.4) |
| consequência | o registro volta a ter lastro em disco para 47 dos 49 claims que citam código, e a fronteira do que é "arquivo de trabalho" passa a ser *"foi citado como evidência"*, que é um critério legível |

**A contagem do item 1 responde a pergunta que a opção (c) fazia:** a diferença entre (a) e (c)
importa, e muito. 1.582 contra 43 não é ajuste de escopo, é outra decisão.

---

## 4. Anomalias — reportadas antes de interpretar (§7 do papel)

### 4.1 Três linhas do `REGISTRY` quebram a leitura por índice de coluna

**Esperado:** toda linha de claim tem 5 células (`ID | Claim | Status | Evidência | Data`).
**Observado:** `C-020` tem 6, `C-082` tem 7, `C-046` tem 7.
**Por que é estranho:** as três trazem `|` **não escapado dentro** de uma célula —
`q | N_p` em `C-020`, `|Cand_k|` em `C-082`, `|π-li|` em `C-046` — e cada um cria uma célula a
mais, deslocando todas as colunas seguintes.

**O teste que separa bug de fenômeno, e o resultado:** li a coluna das duas formas. Por índice
fixo, `src/e2e_excess_multiscale.js` — **o único artefato de `C-082`** — desaparece inteiro, e
metade da célula de `C-020` (com `research/entregas/T-009-c-020.md`) se perde. Ancorando na
célula de **status**, que é reconhecível por valor e única na linha, as três voltam. A primeira
versão deste script lia por índice e publicou 63 tokens; a corrigida publica 65. **Os números
desta entrega são os da leitura ancorada.**

O parser canônico `lib/registry-parser.js` (transcrito integral em `bundle/instrucoes.md`)
**não** cai nessa: ele já localiza a célula de status por valor e exige que seja única. O risco
é para qualquer leitor novo que assuma 5 colunas — e este executor foi um deles por uma rodada.
Registrado como oportunidade em `outbox/propostas.md`.

### 4.2 `fontes-legadas/` não tem 1 arquivo de código. Tem 5 — e 0 declarados

A tarefa listou entre *"o que já está medido, e não precisa ser remedido"*:
*"`fontes-legadas/` tem **1** arquivo de código"*. Não remedi por iniciativa própria; o número
caiu do inventário congelado enquanto eu dimensionava a opção (a), e diverge.

**Medido no `arvore-hoje.txt`, 5 arquivos de código sob `fontes-legadas/`:**

```
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js
fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py
```

Os cinco têm equivalente sob `legacy/` em `4dcad5c4` (5 de 5 conferidos), então são cópias, não
arquivos novos. **Nenhum dos cinco aparece em `propriedade.md`** (0 ocorrências por busca de
basename, cada um), e **nenhum é citado por claim** — logo a §2 não muda.

O que muda é a premissa. A tarefa justificava o 1 assim: *"Ela preservou as 547 origens
DECLARADAS..., que são documentos; código nunca esteve declarado, então não foi copiado"*.
Medindo a coluna `Origem legada` das **630 linhas** do manifesto: **630 apontam para `.md`** e
**0 para código**. A premissa "código nunca esteve declarado" está **certa** — mais forte do que
a tarefa dizia, porque o número é 0 e não 1. A conclusão "então não foi copiado" está **errada**:
cinco foram.

### 4.3 `fontes-legadas/` carrega 157 arquivos não declarados

Consequência direta da anterior, e material para a opção (a). Cruzando o inventário com o
manifesto:

| medida | valor |
|---|--:|
| origens distintas declaradas em `propriedade.md` | 547 |
| ...ausentes do disco | **0** |
| arquivos presentes em `fontes-legadas/` | **704** |
| presentes e **não declarados** | **157** |

Os 157 por extensão: `md` 69 · `png` 42 · `pdf` 23 · `txt` 16 · `cpp` 3 · `html` 2 · `js` 1 ·
`py` 1.

O portão de `propriedade.js` continua íntegro — as 547 declaradas estão todas lá. Mas
*"cópias byte a byte das 547 origens"*, na primeira linha do `README.md`, descreve 547 de 704
arquivos. **"Pasta declarada" já não é, na prática, uma pasta só de declarados** — o que
enfraquece o argumento de que recuperar código exigiria necessariamente entrar no manifesto.

### 4.4 45% dos "recuperáveis" não dizem qual arquivo recuperar

O achado com maior efeito sobre a decisão, e nenhuma das três opções o previa.

A célula `Evidência` quase sempre cita **só o basename** (`schoof_256.py`), não o caminho. Para
resolver contra a árvore do pai é preciso casar por basename — e o legado tem homônimos:

| dos 44 tokens de código recuperáveis | |
|---|--:|
| resolvem para **um** caminho em `4dcad5c4` | **24** |
| resolvem para **2 ou 3** caminhos — qual deles a medição usou não está registrado | **20** |

Exemplos:

```
06_central_binomial_factorization.py  (C-091)  ->  2 candidatos
    legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/06_central_binomial_factorization.py
    legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/06_central_binomial_factorization.py

v58_kangaroo_glv.cu                   (C-065)  ->  3 candidatos
    legacy/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_kangaroo_glv.cu
    legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v58_kangaroo_glv.cu
    legacy/engenharia/bitcoin_puzzle/puzzle135/v58_kangaroo_glv.cu
```

**O que está medido, e o que não está — corrigido na reentrega de 2026-09-03 (achado 1 de
`RC-T-141`, severidade maior).** A versão anterior desta seção escrevia *"um deles é uma
proposta arquivada; o outro, o código em uso"*, o que afirma **bytes diferentes** entre os
candidatos. Essa afirmação não tinha medição atrás e **não era mensurável de dentro do
bundle**: o inventário do pai foi congelado por `git ls-tree -r --name-only` (o comando está
no cabeçalho de `fontes/arvore-329f324e-pai.txt`), isto é, 4.884 **nomes** e zero informação
de conteúdo. Remedi o que dava para medir:

| medida, sobre os 20 tokens ambíguos | valor |
|---|--:|
| exatamente **1** candidato sob `legacy/brain/propostas_arquivadas/` e o resto fora | **18** |
| **nenhum** candidato sob `legacy/brain/propostas_arquivadas/` | **2** (`deep_generic.js`, `np_cm_transition.cpp`) |
| todos os candidatos sob `legacy/brain/propostas_arquivadas/` | 0 |
| sequências hexadecimais de 40–64 caracteres no inventário do pai | **2**, e as duas são os SHAs dos commits no cabeçalho |
| ocorrências de `sha256`, `md5`, `blob` ou `size` no inventário do pai | **0** |

Programa que gera as cinco linhas: `outbox/codigo/conferir-reentrega.js` (§1.2), conferências
`4.4-*` (sete no total: as cinco linhas, mais o denominador de 20 e a lista dos 2). Denominador: os **20** tokens de código ausentes hoje, presentes no pai e com mais de
um candidato de basename no inventário do pai — a mesma população que a tabela acima conta.

**A explicação rival não está excluída e é mais barata:** arquivar é copiar, e em 18 dos 20 o
padrão é exatamente um candidato dentro de `propostas_arquivadas/` e o resto fora. Se forem
cópias, a ambiguidade é **nominal** — dois nomes, um conteúdo — e recuperar "o errado" traz os
mesmos bytes. A §4.2 desta mesma entrega aceita duplicação-como-cópia quando mede os cinco
arquivos de `fontes-legadas/`, e coerência exige aceitá-la aqui também. Nos outros **2** a
história "arquivada × em uso" não se sustenta nem nominalmente: nenhum dos candidatos está sob
`propostas_arquivadas/`.

**O que sobrevive, e é o que a decisão usa:** a célula `Evidência` nomeia só o basename, e o
commit contém 2 ou 3 arquivos com esse nome — logo **a célula não identifica um arquivo**, e
qual deles produziu a evidência **não está registrado**. Isso é contagem de nomes, medida no
inventário, e não depende do conteúdo. O que **não** sobrevive é a inferência de que recuperar
por basename traria bytes diferentes: para isso o ramo (a) do critério de morte teria de
disparar, e decidir se ele dispara exige comparar blobs no commit — `git`, fora da etapa 1.
**Fica declarado como indeciso**, não como medido.

Isto não é hipótese: `README.md` §4.2 de `fontes-legadas/` **já mediu a mesma doença** noutro
documento — *"os links do próprio README já estão quebrados hoje, antes de qualquer exclusão…
Restaurar do git seguindo os caminhos do README não acha nada"* — e o conserto lá foi publicar
a tabela de caminhos reais, um a um. Para o `REGISTRY` essa tabela não existe.

### 4.5 Dois commits diferentes são citados como "o ponto de recuperação"

`README.md` §4.2 de `fontes-legadas/` manda `git show f3d90fe:legacy/...` e chama `f3d90fe` de
*"`HEAD` de 2026-08-26, o último commit conferido com `legacy/` ainda na árvore"*. A tarefa e o
inventário desta rodada usam `329f324e^` = `4dcad5c430476578a5aa6779f8776a7ff8592e62`.

**Concordam no conteúdo, e isso é conferível de dentro do bundle:** o README afirma que
`legacy/` tinha 4.043 arquivos, **3.695 rastreados**; o `git ls-tree` de `4dcad5c4` lista
exatamente **3.695** caminhos sob `legacy/`. **Se os dois SHAs são o mesmo commit, o bundle não
decide** — `git rev-parse` está fora da etapa 1. Quem escrever o texto da §5 tem de fixar **um**
SHA por extenso e não misturar as duas formas curtas.

### 4.6 O `REGISTRY` não declara digest de artefato nenhum

`0` ocorrências de `sha256` ou `md5` no arquivo inteiro; `0` sequências hexadecimais de 40–64
caracteres. Nenhuma célula `Evidência` fixa os bytes do que cita.

Isto tem consequência formal sobre o próprio critério de morte, e está na §7.1.

---

## 5. Se a opção (b) for escolhida: o texto exato das células

O ramo (c) do critério de morte exige isto, e exige mesmo que a decisão seja outra — porque
enquanto a recuperação não acontece, as células continuam afirmando o que não vale. Três
modelos, um por situação medida. `<SHA>` é o commit por extenso que a §4.5 manda fixar antes
de escrever.

**Modelo 1 — código recuperável, caminho único no commit (24 tokens).**

> `` `<caminho real em legacy/>` — **fora da árvore de trabalho desde `329f324e` (2026-08-26).**
> Não é regenerável a partir do repositório; recuperável por
> `git show <SHA>:<caminho real em legacy/>`. Isto é arqueologia de commit, não evidência
> regenerável por terceiro. O registro não declara `sha256` deste artefato (medido em `T-141`):
> quem recuperar tem de publicar o digest dos bytes obtidos. ``

**Modelo 2 — código recuperável, caminho ambíguo (20 tokens).**

> `` `<basename>` — **fora da árvore de trabalho desde `329f324e` (2026-08-26).**
> ⚠️ **Caminho não decidido:** esta célula nomeia só o basename, e `<SHA>` contém **N** arquivos
> com esse nome (`<caminho 1>`, `<caminho 2>`…). Qual deles produziu esta evidência **não está
> registrado** (medido em `T-141`). Enquanto não for decidido, a célula não identifica um
> artefato. ``

O modelo 2 afirma **só** o que está medido — a célula nomeia um basename com N candidatos, e
qual deles produziu a evidência não está registrado. Ele **não** afirma que os candidatos
guardam bytes diferentes: a §4.4 declara isso indeciso. Se o teste de blobs do passo 2 da §6.2
mostrar que os candidatos são cópias, estes 20 passam a comportar o **modelo 1** e o aviso sai.

**Modelo 3 — irrecuperável (8 arquivos, 7 claims).**

> `` `<nome citado>` — **não existe na árvore de trabalho nem em `<SHA>` (`329f324e^`)**, medido
> em `T-141` contra o `git ls-tree` completo daquele commit. Não é recuperável por este commit;
> se existiu, saiu antes de 2026-08-26 ou nunca foi versionado. **A evidência desta célula não é
> conferível hoje por nenhuma rota.** Perda registrada, não suprimida. ``

Três decisões deliberadas nos modelos, cada uma com motivo:

1. **o commit é nomeado por extenso, não pela forma `329f324e^`.** `agente-cientifico.md` §6.5:
   no Windows o `cmd.exe` come o `^` e `SHA^:arquivo` vira `SHA:arquivo` com `exit=0`,
   fabricando um "antes" idêntico ao "depois". Uma célula que ensina a forma frágil ensina o bug;
2. **o texto diz o que a evidência deixou de ser**, não só onde ela está. "Vive no histórico do
   git" sem qualificação continua parecendo evidência conferível. A frase que carrega a
   informação é *"arqueologia de commit, não regenerável por terceiro"* — que é a distinção que
   o próprio `README.md` de `fontes-legadas/` usa;
3. **o modelo 2 existe porque o modelo 1 mentiria em 20 casos.** Escrever "recuperável por
   `git show <SHA>:<basename>`" onde há três candidatos publica um comando que não funciona e
   uma certeza que não existe.

**O que estes modelos NÃO fazem, e é limite e não omissão:** não mexem no `Status` do claim. Um
claim `✅` cujo lastro virou arqueologia continua `✅` depois desta reescrita. Se isso deve
mudar é rito de parecer sobre cada claim — não é desta tarefa, e a tarefa proíbe alterar célula
do `REGISTRY` aqui de qualquer modo.

---

## 6. Recomendação

**(c), com a execução condicionada, e (b) aplicado já ao que (c) não alcança.**

Não é decisão: é recomendação sustentada pelas contagens. Quem decide é o dono; quem promove
qualquer coisa daqui é o `revisor-integrador`.

### 6.1 O que sustenta

**Contra (a):** 1.582 contra 43 é 37×, e 1.539 desses arquivos não são citados por claim
nenhum. Pior, (a) reintroduz o defeito que `OP-414` acabou de remover: se as linhas entrarem em
`propriedade.md`, `propriedade.js` passa a exigir 1.582 arquivos vivos para sempre — e o
`README.md` de `fontes-legadas/` diz, com todas as letras, que foi essa amarração (com 630
linhas) que impediu a exclusão de `legacy/` até 25/ago. **Multiplicar por 2,5 uma amarração que
acabou de ser desfeita precisa de argumento que a contagem não dá.**

**Contra (b) puro, pesando os dois lados como a emenda exige:** 47 claims perdem o código
citado, **e** 10 pareceres fechados perdem lastro conferível por terceiro (`OP-545`, não
remedido aqui). Os dois custos são o mesmo mecanismo — "regenerável" virando "arqueológico" —
e é exatamente o que `fontes-legadas/` foi criada para impedir. Recomendar (b) sozinho seria
aceitar, para 51 artefatos, a degradação que o projeto pagou uma migração inteira para evitar.

**A favor de (c):** cobre 47 dos 49 claims que citam código por 2,7% do volume de (a), e a
fronteira que ela desenha — *"é arquivo de trabalho o que foi citado como evidência"* — é
legível e verificável por qualquer terceiro contra o `REGISTRY`.

### 6.2 Como, na ordem em que as dependências permitem

1. **Aplicar o modelo 3 da §5 aos 8 irrecuperáveis, agora.** Não dependem de decisão nenhuma:
   nenhuma opção os alcança, e hoje 7 claims afirmam evidência que não existe em rota alguma.
   É o ramo (c) do critério de morte na sua forma mais crua;
2. **Antes de recuperar os 20 ambíguos, compare os blobs dos candidatos — verificação barata,
   não portão.** Rebaixado na reentrega de 2026-09-03 (achado 1 de `RC-T-141`): a versão
   anterior deste passo dizia que sem desambiguar *"o ramo (a) do critério de morte dispara"*,
   e isso pressupõe bytes divergentes, que a §4.4 agora declara **não medido e não mensurável
   de dentro do bundle**. O teste que decide é uma linha por token —
   `git rev-parse <SHA>:<caminho 1>` contra `<caminho 2>`, comparando os hashes de blob que o
   próprio git já guarda — e ele reduz os 20 a dois casos: **blobs iguais**, e aí a ambiguidade
   é nominal, qualquer candidato serve e o **modelo 1** basta; **blobs diferentes**, e aí a
   desambiguação é obrigatória por claim e vale o **modelo 2**. Enquanto o teste não rodar, o
   modelo 2 é a escrita conservadora — ele afirma o que está medido (a célula não identifica um
   arquivo) e não afirma divergência de conteúdo. **Não trate este passo como pré-requisito de
   arquitetura**: 20 chamadas de `git rev-parse` custam segundos e podem esvaziá-lo inteiro;
3. **Recuperar os 24 de caminho único** — mas só **depois** de `T-136` fechar, porque cada linha
   carrega `origem_legada`/`hash_legado` e o portão está em decisão paralela. O item 4 da própria
   tarefa já proíbe executar aqui;
4. **Publicar o `sha256` de cada arquivo recuperado no ato**, já que o `REGISTRY` não declara
   nenhum (§4.6). Sem isso a recuperação não é conferível por quem vier depois.

### 6.3 O que a recomendação deixa em aberto — nomeado, não escondido

- **Qual pasta.** Não recomendo `fontes-legadas/`: o `README.md` dela declara ser cópia das
  origens do manifesto, e código nunca foi origem declarada (0 de 630). Mas a §4.3 mede que ela
  **já** carrega 157 não declarados, 5 deles código — então a fronteira que eu invocaria para
  recusá-la já está furada na prática. **Esta contradição é real e eu não a resolvo:** decidir a
  pasta exige decidir antes o que `fontes-legadas/` é, e isso não é desta tarefa;
- **Se entra no manifesto.** Depende de `T-136` e do que ele decidir sobre `hash_legado`;
- **Os 7 claims da §2.4** ficam com evidência não conferível **permanentemente**. Se isso deve
  rebaixar o `Status` deles é rito de parecer, não arquitetura;
- **A separação entre "nunca versionado" e "removido antes de 26/ago"** dentro dos 8 (§2.4);
- **Se algum dos 51 ausentes tem cópia dentro de bundle congelado** de outra tarefa. Fora do
  denominador desta medição por exclusão declarada, e a §7.4 mostra que **existe** ao menos um
  caso. Cópia em bundle congelado é imutável e pertence a outra tarefa — se conta como "existe"
  é decisão que ninguém tomou.

---

## 7. Veredito ramo a ramo, e o que o critério de morte não conseguiu medir

### 7.1 Ramo (a) — RECUPERAR OUTRA COISA: **não disparou, e não podia disparar**

O ramo diz: *"se a decisão for recuperar e algum arquivo recuperado não bater com o digest que
o registro declarava para ele, a tarefa FALHA"*. Não disparou por duas razões independentes, e
a segunda é achado:

1. o item 4 da tarefa **proíbe recuperar** nesta rodada, então não há arquivo recuperado;
2. **o registro não declara digest para artefato nenhum** (§4.6: zero `sha256`, zero `md5`, zero
   hexadecimais de 40–64 caracteres no `REGISTRY` inteiro). Mesmo que a recuperação
   acontecesse, não existiria o valor contra o qual comparar.

Isto não é tecnicalidade. O ramo (a) foi escrito supondo uma âncora que não existe, e a
proteção que ele pretendia dar **não existe hoje**. Quem executar a recuperação precisa de um
critério diferente: comparar contra o **blob do git no commit nomeado**, e publicar o digest no
ato — porque o registro não tem o que conferir. Está na recomendação §6.2 item 4.

### 7.2 Ramo (b) — DECISÃO SEM NÚMERO: **não disparou**

As três contagens estão na §2 com lista de IDs, denominador declarado (§1.1), controle
re-executado (§1.3) e script regenerável. A recomendação da §6 é sustentada por elas — 37×,
2,7%, 47 claims, 10 pareceres, 20 ambíguos — e não por preferência.

### 7.3 Ramo (c) — DEIXAR A CÉLULA MENTINDO: **não disparou**

A §5 traz o texto exato, em três modelos, um por situação medida. O modelo 3 é recomendado para
aplicação imediata **independentemente** da opção escolhida, porque os 8 irrecuperáveis não têm
opção que os alcance.

---

## 7.4 Uma divergência com `T-139` que eu não fecho

`T-139` §2 publicou **9 de 80** claims citando artefato que existe. Eu meço **6**. As duas
medições cruzam o mesmo `REGISTRY`, e a diferença **não** é de arredondamento.

| | `T-139` | esta medição |
|---|--:|--:|
| claims com artefato existente | 9 | **6** |
| claims citando artefato ausente | 42 | **48** |
| claims sem artefato citado | 29 | **26** |
| total | 80 | 80 |

**A causa mais provável está identificada e é do meu lado:** `T-139` procurou *"por nome de
arquivo em todo o repositório"*; meu denominador exclui os cinco prefixos do ledger operacional
(§1.1). E o próprio `T-139` §3 nomeia um caso que cai exatamente aí:
`c5_frobenius_verify.js` está *"só dentro de um bundle congelado de `T-075`"* — isto é, sob
`research/tarefas/`, fora do meu inventário. Na minha tabela ele aparece como
`recuperavel_do_pai`, não como existente.

**Não fecho porque não posso:** confirmar exigiria varrer `research/tarefas/` inteira, que está
fora do bundle por exclusão declarada e por teto de contexto. O que afirmo é o que medi:
**6 claims têm artefato existente fora do ledger operacional**, e a diferença para 9 é
consistente com cópias dentro de bundles congelados.

**E a distinção importa para a decisão, não é contabilidade:** um arquivo que só existe dentro
do bundle congelado de outra tarefa **não é arquivo de trabalho**. É imutável por construção,
pertence ao registro de outra tarefa, e ninguém pode rodá-lo, corrigi-lo ou versioná-lo ali. Se
`c5_frobenius_verify.js` conta como "existe", a opção (b) parece mais barata do que é. Pela
leitura conservadora — a que não promove — ele **não** conta, e é por isso que a §2 o classifica
como recuperável e não como existente.

---

## 8. Limites desta medição

- **Uma leitura, uma fotografia, sem método independente.** R2. Os inventários foram congelados
  em 2026-09-01 por outra rodada (minha, como montador); esta etapa não os reconferiu contra o
  disco, e não podia;
- **A classificação "código" é minha**, por extensão (`EXT_CODIGO` no script). `.md` ficou fora,
  inclusive `TEOREMA_COMPLETUDE.md`, que 6 claims citam como evidência principal e que está fora
  da árvore de hoje. Se o dono considerar documento-de-prova como artefato a recuperar, a
  contagem de (c) sobe de 43 e a lista está no `.tsv`;
- **Resolução por basename é mais fraca que por caminho**, e a §4.4 mede exatamente quanto:
  20 dos 44 são ambíguos. Os 24 "únicos" são únicos **neste inventário**, que exclui cinco
  prefixos — um homônimo sob `research/tarefas/` não apareceria;
- **Se os candidatos homônimos guardam bytes iguais ou diferentes está INDECISO**, e é o limite
  mais consequente desta entrega (achado 1 de `RC-T-141`, consertado na reentrega de
  2026-09-03). O inventário do pai é `--name-only`: 4.884 nomes, **0** ocorrências de `sha256`,
  `md5`, `blob` ou `size`. Medir a divergência exige comparar blobs no commit, isto é `git`, que
  a etapa 1 não roda. A entrega anterior afirmava a divergência (*"um é proposta arquivada, o
  outro o código em uso"*) **sem essa medição**, e a afirmação foi retirada. A rival — arquivar
  é copiar, logo são cópias e a ambiguidade é nominal — **não está excluída** e é compatível com
  o padrão medido (18 dos 20 com um candidato sob `propostas_arquivadas/` e o resto fora). O
  teste que decide custa 20 chamadas de `git rev-parse` e está no passo 2 da §6.2. Se a rival
  vencer, os 20 passam do modelo 2 para o modelo 1 e o aviso sai de 20 células;
- **`.claude/worktrees/` está fora do inventário de hoje** (11.015 arquivos). Um artefato que
  existisse **só** lá contaria como ausente aqui. Worktree é cópia de trabalho, não árvore
  canônica, mas o limite é real e não medido;
- **`OP-545` não foi remedida.** Os "10 pareceres fechados" da §3 e da §6.1 vêm da emenda da
  tarefa, não desta medição. Só reproduzi o que já estava escrito;
- **A §4.5 não decide se `f3d90fe` e `4dcad5c4` são o mesmo commit.** Concordam em 3.695
  arquivos, o que é forte, mas identidade de SHA exige `git`, que a etapa 1 não roda.

---

## 9. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

**A estrutura abstrata:** *um registro que cita evidência por nome curto sobrevive enquanto a
árvore é única; quando a árvore se ramifica ou é podada, o nome curto deixa de identificar um
objeto — e a perda não aparece como erro, aparece como uma citação que continua parecendo
válida.* Os 20 ambíguos da §4.4 não quebraram quando `legacy/` foi excluída: **eles já eram
ambíguos**, e a exclusão só tirou o disco que fazia a ambiguidade não doer.

**Frentes candidatas, e por que cada uma:**

1. **`propriedade.md`** — já resolvido, e serve de controle positivo: ele cita por caminho
   completo **e** `hash_legado`, e por isso as 547 origens estão 547/547 presentes (§4.3). É a
   mesma classe de registro com a doença curada, e mostra que a cura é caminho + digest;
2. **as células `Evidência` de `research/entregas/`** — mesma forma de citação, mesma exposição.
   Custo de testar: baixo, o script desta tarefa aponta para outra raiz;
3. **`research/revisoes/`** — `OP-545` já mediu a incidência (10 de 21) sem medir a
   **ambiguidade**, que é o eixo novo daqui. Custo: baixo, mesma receita.

**Custo real de testar:** o script `medir-artefatos-citados.js` é ~250 linhas e leva segundos;
o caro é congelar o inventário do commit-alvo, que já existe.

**Risco de falsa analogia, e ele é concreto:** o `REGISTRY` é um documento legado de origem
única, escrito à mão em maio. `research/entregas/` nasceu sob rito, com ferramenta que confere
caminho. Encontrar 45% de ambiguidade aqui **não prediz** taxa parecida lá — a hipótese que
transfere é *"meça a ambiguidade, não só a ausência"*, não o número. Transferência gera
hipótese, não prova.

## research/tarefas/T-141/outbox/tabelas/artefatos-citados.tsv

token	ext	classe	situacao	modo_hoje	modo_pai	claims
06_central_binomial_factorization.py	py	codigo	recuperavel_do_pai	-	basename	C-091
08_super_chebyshev_bounds.py	py	codigo	recuperavel_do_pai	-	basename	C-092
16_kummer_cumulative_valuation.py	py	codigo	recuperavel_do_pai	-	basename	C-093
19_squarefree_binomial_density.py	py	codigo	recuperavel_do_pai	-	basename	C-094
20_coprime_eigenvector_weights.py	py	codigo	recuperavel_do_pai	-	basename	C-100
22_coprime_spectral_structuring.py	py	codigo	recuperavel_do_pai	-	basename	C-101
23_espectral_gauss.py	py	codigo	recuperavel_do_pai	-	basename	C-072
25_densidade_nula_3d.py	py	codigo	recuperavel_do_pai	-	basename	C-073
algebraic_hierarchy.py	py	codigo	irrecuperavel	-	-	C-097
artigos/10_.../literatura_17.md	md	documento	existe_hoje	basename	basename	C-109
artigos/10_rh_primorial_obstructions/theorem1_proof.md	md	documento	existe_hoje	caminho-exato	caminho-exato	C-109
auditoria_r_crivo.cpp	cpp	codigo	recuperavel_do_pai	-	basename	C-043
bbmc_decaimento.cpp	cpp	codigo	recuperavel_do_pai	-	basename	C-077
brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp	cpp	codigo	recuperavel_do_pai	-	sufixo-de-caminho	C-020
brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md	md	documento	existe_hoje	sufixo-de-caminho	sufixo-de-caminho	C-020
c5_final_verify.js	js	codigo	recuperavel_do_pai	-	basename	C-075
c5_frobenius_verify.js	js	codigo	recuperavel_do_pai	-	basename	C-074
clique_poly_update.js	js	codigo	recuperavel_do_pai	-	basename	C-080
complexity_analysis.js	js	codigo	recuperavel_do_pai	-	basename	C-081
conexao_teorica.cpp	cpp	codigo	recuperavel_do_pai	-	basename	C-033
deep_generic.js	js	codigo	recuperavel_do_pai	-	basename	C-015
dimensional_law.js	js	codigo	recuperavel_do_pai	-	basename	C-079
dispersao_v2.cpp	cpp	codigo	recuperavel_do_pai	-	basename	C-032
docs/ANALISE_TEORICA_SOMA_M1.md	md	documento	recuperavel_do_pai	-	sufixo-de-caminho	C-084
docs/CONJECTURA_REPULSAO_FORMAL.md	md	documento	recuperavel_do_pai	-	sufixo-de-caminho	C-083
exp04_parseval_identity.js	js	codigo	existe_hoje	basename	basename	C-109
find_cubic_threshold.py	py	codigo	irrecuperavel	-	-	C-098
formula_650_zeros.cpp	cpp	codigo	recuperavel_do_pai	-	basename	C-042
fractal_wl_m8.py	py	codigo	recuperavel_do_pai	-	basename	C-089
frente_a_nicolas.cpp	cpp	codigo	recuperavel_do_pai	-	basename	C-041
generate_constructive.py	py	codigo	recuperavel_do_pai	-	basename	C-087
generate_plots.py	py	codigo	recuperavel_do_pai	-	basename	C-090
labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md	md	documento	existe_hoje	sufixo-de-caminho	sufixo-de-caminho	C-108
moeda.exe	exe	codigo	irrecuperavel	-	-	C-031
n1_ck_vs_bits.py	py	codigo	recuperavel_do_pai	-	basename	C-060
n3_jacobian.py	py	codigo	recuperavel_do_pai	-	basename	C-061
n5_padic.py	py	codigo	recuperavel_do_pai	-	basename	C-060
n6_prime_structure.py	py	codigo	recuperavel_do_pai	-	basename	C-064
n9_spectral.py	py	codigo	recuperavel_do_pai	-	basename	C-064
np_cm_transition.cpp	cpp	codigo	recuperavel_do_pai	-	basename	C-011 C-020
pattern_search.js	js	codigo	recuperavel_do_pai	-	basename	C-078 C-081
perfect_hash_m8.py	py	codigo	recuperavel_do_pai	-	basename	C-088
perfect_hash.py	py	codigo	recuperavel_do_pai	-	basename	C-088
proof_phase1_exhaustive.py	py	codigo	irrecuperavel	-	-	C-095
proof_phase1_n8.py	py	codigo	irrecuperavel	-	-	C-095
prova_quarto_momento_2026-05-14.md	md	documento	existe_hoje	basename	basename	C-001
research/entregas/T-009-c-020.md	md	documento	existe_hoje	caminho-exato	caminho-exato	C-020
research/entregas/T-011-c-097.md	md	documento	existe_hoje	caminho-exato	caminho-exato	C-112
research/evidencias/externas/MED-C081-omega-exato-ate-1493.md	md	documento	existe_hoje	caminho-exato	caminho-exato	C-081
research/evidencias/omega-paley-exato.c	c	codigo	existe_hoje	caminho-exato	caminho-exato	C-081
schoof_256.py	py	codigo	recuperavel_do_pai	-	basename	C-062
schoof_bigint.py	py	codigo	recuperavel_do_pai	-	basename	C-019
src/e2d_excess_huge_primes.js	js	codigo	recuperavel_do_pai	-	sufixo-de-caminho	C-085
src/e2e_excess_multiscale.js	js	codigo	recuperavel_do_pai	-	sufixo-de-caminho	C-082
src/r3_10_sat_fwl.py	py	codigo	recuperavel_do_pai	-	sufixo-de-caminho	C-086
TEOREMA_COMPLETUDE.md	md	documento	recuperavel_do_pai	-	basename	C-095 C-096 C-097 C-112 C-098 C-099
termometro_m2.cpp	cpp	codigo	recuperavel_do_pai	-	basename	C-040
test_simpson.exe	exe	codigo	irrecuperavel	-	-	C-030
test_srg.py	py	codigo	irrecuperavel	-	-	C-096
v58_kangaroo_glv.cu	cu	codigo	recuperavel_do_pai	-	basename	C-065
validar_atkin_crt_claims_qpair64_r3_v1.py	py	codigo	recuperavel_do_pai	-	basename	C-068
validar_atkin_crt_qpair64_base65_observada_v1.py	py	codigo	recuperavel_do_pai	-	basename	C-071
validar_atkin_crt_qpair64_rank_kernel_v1.py	py	codigo	recuperavel_do_pai	-	basename	C-070
verify_fast.py	py	codigo	irrecuperavel	-	-	C-098 C-099
zeros_LE_v11.cpp	cpp	codigo	recuperavel_do_pai	-	basename	C-017

## research/tarefas/T-173/outbox/resultado.md

---
id: T-173-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-173
ator: agente-2
papel: agente-cientifico
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# T-173 — resultado

**Estado de execução: `passou`. Rigor alcançado: R2.**

`passou` significa aqui, e só aqui, que a execução satisfez o critério pré-registrado — os
cinco gatilhos do `criterio_de_morte` de `tarefa.md`, congelado em `2026-09-08T00:34:03Z`,
antes do meu primeiro comando. Não promove claim, não fecha parecer, não move status.

As duas entregas ficam em `outbox/`:

- `outbox/restauracao-auditoria-r-crivo/` — `auditoria_r_crivo.cpp` (byte a byte) e
  `pedido.md` (destino proposto, linha de manifesto pronta para colar, saída literal do
  portão, quem aplica);
- `outbox/censo-citacoes-registry/` — `censo.md` e `censo.csv`;
- `outbox/gerador/` — **o instrumento**: os seis scripts que produziram todo número acima,
  byte a byte como rodaram, mais `dumps.sh`, `censo.json` e `COMO-RODAR.md`. Ver §0.

O pré-registro está em `outbox/pre-registro.md`, e declara na primeira seção a única
irregularidade de rito desta execução (ver §5 abaixo).

## 0. Rodada 2 — o que a devolução consertou

A rodada 1 foi **devolvida por defeito formal**: `AGENTS.md` §2.5 condição 1 (artefato
regenerável) não estava satisfeita — a entrega publicava as saídas e não os programas. Os
quatro consertos, e o que cada um custou:

| # | defeito | conserto | onde |
|---|---|---|---|
| 1 | **o instrumento não estava publicado** | publiquei os seis scripts, os dumps de entrada e o runbook; **reexecutei** e comparei | `outbox/gerador/` |
| 2 | o mecanismo do furo dito como **fato**, sendo inferência | virou hipótese, com a rival nomeada e o conserto que cada uma implica | `censo.md` §4 e §2 aqui |
| 3 | `Predição` e `Critério de sucesso` escritos depois da medição | marcados `escrito post-hoc — não pré-registrado`; `Critério de morte` marcado como congelado | `pre-registro.md` |
| 4 | `~9 h` comparava UTC com BRT | intervalo real **12 h 02 min**, com os dois carimbos em UTC | `pre-registro.md` |

**As três medições que derrubaram a rodada 1, refeitas em `2026-09-08T13:34:38Z`:**

```
$ find . \( -name "censo.js" -o -name "derivados.js" -o -name "derivados2.js" -o -name "atrib.js" \) \
       -not -path "./.git/*" -not -path "./.claude/*"
./research/tarefas/T-173/outbox/gerador/atrib.js
./research/tarefas/T-173/outbox/gerador/censo.js
./research/tarefas/T-173/outbox/gerador/derivados.js
./research/tarefas/T-173/outbox/gerador/derivados2.js
EXIT=0

$ node research/ferramentas/busca-literal.js buscar --termo "gerador" --em research/tarefas/T-173/outbox
"conclusao": "17 ocorrencia(s) para as consultas declaradas em 16 arquivo(s)"
```

O `find` do integrador dava vazio e a palavra `gerador` não aparecia na `outbox`. Agora os
quatro nomes resolvem para arquivo, e o gerador está nomeado. A `outbox` deixou de ter só
arquivos de saída.

**Defeito 1 — por que publiquei em vez de declarar `gerador_original: ausente`.** Os dois
ramos eram legítimos. Escolhi publicar por uma razão medida: o número que nenhum caminho
independente re-derivou é o **denominador** (`citacoes_ocorrencias 69` / `citacoes_distintas
61`). `RC-T-173` refez `80`/`72` com parser próprio e conferiu as 69 linhas já publicadas do
CSV, mas **não** refez a extração das citações a partir do `REGISTRY` — e o parecer declara
isso: *"não rodei o instrumento do executor"*. Falso negativo de extração é exatamente a
doença que esta entrega acusa em `329f324e`. Declarar o limite deixaria o denominador sem
programa; publicar o extrator é o que fecha a cadeia.

**Reexecutei, e um número mudou — e a mudança é achado.** Detalhe e saída literal em
`gerador/COMO-RODAR.md` §3. Em resumo: numa reexecução crua de hoje, **1 das 69** linhas muda
— `C-043 / auditoria_r_crivo.cpp` vira `presente`, porque a **própria entrega** gravou uma
cópia do arquivo na `outbox` e o hook de autocommit a commitou (`ca46a419`, `09:51:37` BRT).
O censo mede uma população que passou a incluir a sua própria saída, e o caso afetado é
justamente o **controle positivo** do gatilho 4.

Filtrando os caminhos sob `research/tarefas/T-173/outbox/` da árvore e do histórico, a
reexecução de hoje reproduz a entrega **exatamente**: `2026-09-08T13:28:09Z`,
`divergencias campo a campo (69 linhas x 6 campos): 0` e `resumo identico? true`; `atrib.js`
volta a dar `commits distintos de recuperacao: 1` e `distintas: 41`. **Não reescrevi número
nenhum**: os números publicados valem para a árvore e o histórico de `2026-09-08T12:40Z`,
antes de a `outbox` existir, e essa população agora está nomeada. A contaminação é do
instrumento, está nomeada em `COMO-RODAR.md` §3.1, e **não** a consertei no script — consertar
mudaria o programa que produziu os números publicados.

## 1. Os cinco gatilhos, um a um

| gatilho | resultado | onde está a prova |
|---|---|---|
| 1 — sha256 do `.cpp` recuperado | **não disparou** | `pedido.md` §2 |
| 2 — portão com zero erro e zero aviso | **não disparou** | `pedido.md` §5 |
| 3 — três campos por citação, vocabulário fechado, commit+caminho nos recuperáveis | **não disparou** | `censo.csv` e `censo.md` §8 |
| 4 — controle positivo reencontrado | **não disparou** | `censo.md` §3.1 |
| 5 — erro ou aviso novo em `validar.js` | **não disparou** | §4 abaixo |

### Gatilho 1 — sha256

Saída literal, `2026-09-08 09:37:08`:

```
$ git show 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | sha256sum
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 *-
$ git cat-file blob 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | sha256sum
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 *-
```

Bate com o valor exigido. Duas rotas de leitura, o mesmo digest.

### Gatilho 2 — portão

Linha proposta:

```
| PSQ-PONTE-MAT-CS-AUDITORIA-R-CRIVO-CPP | obsidian |  | legado | fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 | 2026-09-08T00:00:00-03:00 |
```

Saída literal contra raiz de teste no scratchpad, `2026-09-08 09:43:23`:

```
=== SAIDA LITERAL DO PORTAO ===
validateOwnership: RETORNOU SEM LANCAR
erros: 0
avisos: 0 -> []
registros validados: 1
```

E a contraprova que mostra por que zero aviso era a exigência certa:

```
=== CONTRAPROVA: mesma linha com hash zerado ===
erros: 0 (fase legado rebaixa divergencia de hash a aviso)
avisos: 1 -> ["manifesto-teste-hash-errado.md:3: origem legada mudou depois do hash registrado (fase legado: esperado, snapshot desatualizado)"]
```

### Gatilhos 3 e 4 — censo

Saída literal, `2026-09-08 09:41:52`:

```
sustentadas: 72
citacoes_ocorrencias: 69
citacoes_distintas: 61
tally_ocorrencias: presente 12 | ausente_recuperavel_do_git 48 | ausente_irrecuperavel 9
tally_distintas:   presente 12 | ausente_recuperavel_do_git 41 | ausente_irrecuperavel 8
```

Controle positivo (`C-043` / `auditoria_r_crivo.cpp`) reaparece como
`ausente_recuperavel_do_git`, com commit `329f324e` e caminho
`legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` nomeados.

## 2. O achado, em uma frase

**Todas** as ocorrências recuperáveis do censo foram apagadas pelo **mesmo** commit
`329f324e`, cuja mensagem publica *"citacoes que viram ponteiro vazio: 1 (um .exe)"*. Saída
literal, `2026-09-08 09:43:54`:

```
ocorrencias recuperaveis: 48
commits distintos de recuperacao: 1
   48 329f324e
ocorrencias cujo caminho foi APAGADO por 329f324e: 48
distintas: 41
```

O defeito não é um arquivo azarado. É **furo de alcance no método de checagem daquele
commit** — e essa parte está medida.

**Qual é o furo, especificamente, é hipótese, não medição** (achado 1 de `RC-T-173`, aceito).
A mensagem de `329f324e` nomeia corpus para as outras cinco linhas do placar e **não nomeia
corpus** para a linha `citacoes que viram ponteiro vazio 1`; nenhum artefato desta entrega
mostra o método daquela checagem. Duas leituras ficam abertas, com consertos diferentes: **(A)**
a checagem conferiu as origens declaradas no manifesto de propriedade e o `REGISTRY` cita por
basename, fora dele — apoiada por nenhum dos 41 caminhos estar no manifesto; **(B)** a checagem
nunca leu `fontes-legadas/brain/REGISTRY.md`. Não distingo A de B e não escolho; o
desdobramento está em `censo.md` §4. O que sobrevive às duas é o diagnóstico abstrato da §7
abaixo.

## 3. Anomalia reportada antes de interpretada (§7 do papel)

Duas, as duas registradas em `censo.md`:

1. **Três linhas de claim do `REGISTRY` desalinham o parser de tabela** porque trazem `|` de
   notação matemática sem escapar (`C-020` L116, `C-082` L131, `C-046` L169). Lidas pelo
   índice fixo da coluna Status, devolvem lixo. O efeito medido: sem o conserto, `C-082` cai
   fora do universo e a contagem de sustentados vira 71 em vez de 72. Isto é defeito de dado,
   não da minha leitura — qualquer varredura futura do `REGISTRY` por coluna fixa erra nessas
   três linhas. **Não consertei o `REGISTRY`**: é `fontes-legadas/`, e ninguém escreve lá.

2. **Dois `presente` do censo só existem como cópia congelada de bundle**
   (`c5_frobenius_verify.js` em `C-074`, `c5_final_verify.js` em `C-075`): estão na árvore,
   mas só sob `research/tarefas/T-0xx/bundle/arquivos/legacy/…`. Pela regra declarada são
   `presente`; como artefato vivo, não são. Marcado no CSV.

## 4. Portão `validar.js` — base medida por mim, início e fim

Início, `2026-09-08 09:36:35`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-...md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Bate exatamente com a base declarada no `criterio_de_morte`: 1 erro
(`research/evidencias/brain/C-020/evidencia.md`, `OP-636`, outro ator) e 2 avisos.

Fecho, com as entregas todas gravadas, `2026-09-08 09:54:38`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

**Idêntico à base**: mesmo erro único, mesmos dois avisos, mesmos caminhos. Nenhum erro e
nenhum aviso novo atribuível a esta entrega. Gatilho 5 não disparou.

### 4.1 Rodada 2 — a base remedida nas duas pontas

Antes de escrever qualquer conserto, `2026-09-08T13:27:21Z`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Com os quatro consertos gravados e `gerador/` publicado, `2026-09-08T13:34:07Z`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Idêntico à base nas duas pontas da rodada 2. Publicar oito arquivos novos em `outbox/gerador/`
não introduziu erro nem aviso. Gatilho 5 continua sem disparar.

## 5. O que eu NÃO fiz, e o que fiz fora do rito

**Não fiz:**

- não escrevi em `fontes-legadas/`, `research/migracao/`, `research/linhagens/` nem
  `obsidian/`. Tudo que gravei está sob `research/tarefas/T-173/`;
- não movi status de claim nenhum. `C-043` segue `✅` e `RC-C-043` achado 3 (`maior`) segue
  aberto;
- não reverti nem contestei o encerramento de `OP-018`;
- não toquei em `OP-545`, `OP-576`, `OP-632`, `RC-T-159-r2` nem `T-161`;
- não rodei `git commit`, `git add`, `git stash` nem `git checkout`. Só `git show`,
  `git cat-file`, `git log` e `git rev-list`, todos leitura;
- não apliquei a restauração. A tarefa entrega o pedido e para.

**Fora do rito, declarado em vez de escondido:** escrevi `pre-registro.md` **depois** de já
ter rodado as três medições, ainda dentro de `montando_contexto`. O critério que a etapa
protege não foi escolhido por mim nem depois do resultado — ele é o `criterio_de_morte` do
frontmatter, congelado às `2026-09-08T00:34:03Z`, e meu primeiro comando foi às
`2026-09-08 09:36:32`. A ordem de redação do arquivo, porém, não seguiu o rito, e está
declarada na primeira seção dele.

## 6. Limite do que afirmo

- o censo mede **citações de arquivo**, não "claims com evidência regenerável". Evidência
  descrita em prosa sem nome de arquivo não entra;
- `47` das `61` citações distintas são basename nu; nesses casos o casamento é por igualdade
  de basename e admite colisão em princípio. O CSV publica o caminho encontrado e uma coluna
  `match_por_basename_apenas` para cada linha que depende disso;
- **não conferi** se os arquivos recuperáveis, uma vez restaurados, **reproduzem** os números
  dos claims que os citam. Isso é medição nova, de outra tarefa;
- **não conferi** `OP-545` (não a abri): não posso afirmar nem negar que ela e `OP-669` medem
  o mesmo conjunto;
- **não conferi** se as citações de linhas de claim **não** sustentadas (`❌`, `⚠️`, `🟡`) e
  da tabela de retratações têm o mesmo problema — ficaram fora do universo por contrato;
- **não conferi** o `REGISTRY` de outras raízes que não `fontes-legadas/brain/REGISTRY.md`.

Acrescentado na rodada 2:

- **`derivados.js` imprime um número que é constante literal no fonte**, não contagem:
  `distintas apagadas por 329f324e (medido) = 41`, e a linha `razao medido/placar` é
  aritmética sobre ela. O `41` é legítimo — quem o computa é `atrib.js`, e a reexecução limpa
  de `13:28:09Z` o reconfirmou — mas quem auditar deve auditar `atrib.js`, não `derivados.js`.
  Declaro em vez de consertar: consertar mudaria o programa que produziu o número publicado;
- **o instrumento não exclui a própria saída da população que mede.** Está nomeado em
  `gerador/COMO-RODAR.md` §3.1, está marcado no dado (`so_copia_congelada` cobre `bundle/` e
  `outbox/`), e **não** está consertado no script, pela mesma razão;
- **não reexecutei `portao.js` nem `gerar.js`** nesta rodada. Reexecutei `censo.js`,
  `atrib.js`, `derivados.js` e `derivados2.js`. `gerar.js` escreve dentro da própria `outbox`
  e rodá-lo sobrescreveria `censo.csv`; `portao.js` depende de uma raiz de teste montada à
  mão, e `RC-T-173` já refez essa contraprova do zero, com raiz própria, e ela bateu;
- **não conferi** se as hipóteses A e B do §2 se distinguem por algum artefato que eu não
  tenha lido — li a mensagem de `329f324e` e não achei corpus declarado para a linha do
  placar, e parei aí. Distinguir A de B é medição nova.

## 7. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura é: *um portão automatizado conferiu a população que ele conhece (as
origens declaradas no manifesto) e publicou o placar como se fosse a população inteira (todas
as citações do repositório)*. O nome do erro é **denominador do instrumento tomado como
denominador do mundo** — a mesma doença que `AGENTS.md` §2.10 documenta em outra forma.

Frentes candidatas, com o custo real de testar:

- **`validar.js` e o preflight**: eles varrem `research/`. Qualquer citação de arquivo em
  documento de `research/` que aponte para fora dessa raiz está no mesmo ponto cego. Custo:
  baixo — o instrumento desta tarefa (`censo.js`) roda sobre outra raiz trocando um caminho;
- **os bundles congelados**: `prova-contexto.md` afirma exclusões sobre o que a montagem viu;
  o mesmo padrão pode estar publicando "nada mais existe" quando o correto é "nada mais entrou
  na minha varredura". Custo: médio;
- **`portao-precedencia.js`**: já declara esse limite explicitamente ("zero hits para estas
  consultas", nunca "zero precedentes"). É o **controle positivo** de que a doença tem cura
  conhecida neste repositório — o conserto é textual, e é dizer o denominador em voz alta.

Risco de falsa analogia: nem todo portão que varre uma raiz **afirma** algo sobre outra. O
sintoma que distingue é o placar publicado em prosa com um número absoluto e sem denominador,
como o `1` de `329f324e`. Onde o número vem com denominador, a estrutura não se aplica.

## research/tarefas/T-173/outbox/censo-citacoes-registry/censo.csv

claim,linha_registry,caminho_citado,veredito,commit_recuperacao,caminho_recuperacao,comando_recuperacao,encontrado_em,match_por_basename_apenas,so_copia_congelada,observacao
C-001,89,prova_quarto_momento_2026-05-14.md,presente,,,,fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md,true,false,
C-011,99,np_cm_transition.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp,,true,,
C-015,103,deep_generic.js,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_generic.js,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_generic.js,,true,,
C-017,105,zeros_LE_v11.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/zeros_LE_v11.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/zeros_LE_v11.cpp,,true,,
C-019,107,schoof_bigint.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs/curvas_elipticas_schoof/codigo/schoof_bigint.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs/curvas_elipticas_schoof/codigo/schoof_bigint.py,,true,,
C-108,110,labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md,presente,,,,fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md ; research/tarefas/T-021/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md ; research/tarefas/T-033/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md ; research/tarefas/T-043/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md,false,false,
C-020,116,brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp,,false,,
C-020,116,np_cm_transition.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp,,true,,
C-020,116,brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md,presente,,,,fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md,false,false,
C-020,116,research/entregas/T-009-c-020.md,presente,,,,research/entregas/T-009-c-020.md ; research/tarefas/T-127/bundle/arquivos/research/entregas/T-009-c-020.md,false,false,
C-074,123,c5_frobenius_verify.js,presente,,,,research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js ; research/tarefas/T-095/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js,true,true,
C-075,124,c5_final_verify.js,presente,,,,research/tarefas/T-095/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_final_verify.js,true,true,
C-077,126,bbmc_decaimento.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/src/bbmc_decaimento.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/src/bbmc_decaimento.cpp,,true,,
C-078,127,pattern_search.js,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js,,true,,
C-079,128,dimensional_law.js,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/src/dimensional_law.js,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/src/dimensional_law.js,,true,,
C-080,129,clique_poly_update.js,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/src/clique_poly_update.js,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/src/clique_poly_update.js,,true,,
C-081,130,complexity_analysis.js,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/src/complexity_analysis.js,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/src/complexity_analysis.js,,true,,
C-081,130,pattern_search.js,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js,,true,,
C-081,130,research/evidencias/externas/MED-C081-omega-exato-ate-1493.md,presente,,,,research/evidencias/externas/MED-C081-omega-exato-ate-1493.md,false,false,
C-081,130,research/evidencias/omega-paley-exato.c,presente,,,,research/evidencias/omega-paley-exato.c,false,false,
C-082,131,src/e2e_excess_multiscale.js,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/src/e2e_excess_multiscale.js,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/src/e2e_excess_multiscale.js,,false,,
C-083,132,docs/CONJECTURA_REPULSAO_FORMAL.md,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md,,false,,
C-084,133,docs/ANALISE_TEORICA_SOMA_M1.md,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/docs/ANALISE_TEORICA_SOMA_M1.md,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/docs/ANALISE_TEORICA_SOMA_M1.md,,false,,
C-085,134,src/e2d_excess_huge_primes.js,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/src/e2d_excess_huge_primes.js,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/src/e2d_excess_huge_primes.js,,false,,
C-086,135,src/r3_10_sat_fwl.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_paley_clique/src/r3_10_sat_fwl.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_paley_clique/src/r3_10_sat_fwl.py,,false,,
C-087,136,generate_constructive.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/generate_constructive.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/generate_constructive.py,,true,,
C-088,137,perfect_hash.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/perfect_hash.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/perfect_hash.py,,true,,
C-088,137,perfect_hash_m8.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_isomorfismo_5v/src/perfect_hash_m8.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_isomorfismo_5v/src/perfect_hash_m8.py,,true,,
C-089,138,fractal_wl_m8.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/fractal_wl_m8.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/fractal_wl_m8.py,,true,,
C-095,139,proof_phase1_n8.py,ausente_irrecuperavel,,,,,,,
C-095,139,proof_phase1_exhaustive.py,ausente_irrecuperavel,,,,,,,
C-095,139,TEOREMA_COMPLETUDE.md,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,,true,,
C-096,140,test_srg.py,ausente_irrecuperavel,,,,,,,
C-096,140,TEOREMA_COMPLETUDE.md,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,,true,,
C-097,141,TEOREMA_COMPLETUDE.md,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,,true,,
C-097,141,algebraic_hierarchy.py,ausente_irrecuperavel,,,,,,,
C-112,142,TEOREMA_COMPLETUDE.md,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,,true,,
C-112,142,research/entregas/T-011-c-097.md,presente,,,,research/entregas/T-011-c-097.md ; research/tarefas/T-127/bundle/arquivos/research/entregas/T-011-c-097.md,false,false,
C-098,143,find_cubic_threshold.py,ausente_irrecuperavel,,,,,,,
C-098,143,verify_fast.py,ausente_irrecuperavel,,,,,,,
C-098,143,TEOREMA_COMPLETUDE.md,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,,true,,
C-099,144,verify_fast.py,ausente_irrecuperavel,,,,,,,
C-099,144,TEOREMA_COMPLETUDE.md,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md,,true,,
C-030,150,test_simpson.exe,ausente_irrecuperavel,,,,,,,
C-031,151,moeda.exe,ausente_irrecuperavel,,,,,,,
C-032,152,dispersao_v2.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/dispersao_v2.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/dispersao_v2.cpp,,true,,
C-033,153,conexao_teorica.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/conexao_teorica.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/conexao_teorica.cpp,,true,,
C-109,155,artigos/10_rh_primorial_obstructions/theorem1_proof.md,presente,,,,artigos/10_rh_primorial_obstructions/theorem1_proof.md ; research/tarefas/T-042/bundle/arquivos/obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md,false,false,
C-109,155,exp04_parseval_identity.js,presente,,,,artigos/10_rh_primorial_obstructions/experiments/exp04_parseval_identity.js,true,false,
C-109,155,artigos/10_.../literatura_17.md,presente,,,,artigos/10_rh_primorial_obstructions/literatura_17.md ; research/tarefas/T-042/bundle/arquivos/obsidian/artigos/10_rh_primorial_obstructions/literatura_17.md,false,false,"caminho elidido no proprio REGISTRY (contem ...), nao e caminho literal"
C-040,163,termometro_m2.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/termometro_m2.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/termometro_m2.cpp,,true,,
C-041,164,frente_a_nicolas.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frente_a_nicolas.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frente_a_nicolas.cpp,,true,,
C-042,165,formula_650_zeros.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/formula_650_zeros.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/formula_650_zeros.cpp,,true,,
C-043,166,auditoria_r_crivo.cpp,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp,,true,,
C-060,182,n1_ck_vs_bits.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n1_ck_vs_bits.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n1_ck_vs_bits.py,,true,,
C-060,182,n5_padic.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n5_padic.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n5_padic.py,,true,,
C-061,183,n3_jacobian.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n3_jacobian.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n3_jacobian.py,,true,,
C-062,184,schoof_256.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/schoof_256.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/schoof_256.py,,true,,
C-064,186,n6_prime_structure.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n6_prime_structure.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n6_prime_structure.py,,true,,
C-064,186,n9_spectral.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n9_spectral.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n9_spectral.py,,true,,
C-068,195,validar_atkin_crt_claims_qpair64_r3_v1.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py,,true,,
C-070,197,validar_atkin_crt_qpair64_rank_kernel_v1.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_rank_kernel_v1.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_rank_kernel_v1.py,,true,,
C-071,198,validar_atkin_crt_qpair64_base65_observada_v1.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_base65_observada_v1.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_base65_observada_v1.py,,true,,
C-072,204,23_espectral_gauss.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/experiments/23_espectral_gauss.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/experiments/23_espectral_gauss.py,,true,,
C-073,205,25_densidade_nula_3d.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/experiments/25_densidade_nula_3d.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/experiments/25_densidade_nula_3d.py,,true,,
C-090,206,generate_plots.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/generate_plots.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/generate_plots.py,,true,,
C-091,207,06_central_binomial_factorization.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/06_central_binomial_factorization.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/06_central_binomial_factorization.py,,true,,
C-100,211,20_coprime_eigenvector_weights.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/20_coprime_eigenvector_weights.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/20_coprime_eigenvector_weights.py,,true,,
C-101,212,22_coprime_spectral_structuring.py,ausente_recuperavel_do_git,329f324e6dfcb5764717776b7333c632aafa5da6,legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/22_coprime_spectral_structuring.py,git show 329f324e6dfcb5764717776b7333c632aafa5da6~1:legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/22_coprime_spectral_structuring.py,,true,,

## research/oportunidades/OP-593-c-090-esta-confirmed-em-r3-por-evidencia-computacional-e-o-u.md

---
id: OP-593
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: dono
destino: tarefa
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# OP-593 — C-090 esta CONFIRMED em R3 por evidencia_computacional, e o unico artefato que ele cita (generate_plots.py) nao existe no repositorio; os geradores de OP-591 regeneram o resultado e podem consertar o claim em vez de competir com ele

## Oportunidade

`C-090` esta registrado como **CONFIRMED**, `rigor: R3`, `estado_epistemico: confirmado_no_escopo`,
com `modo_sustentacao: [evidencia_computacional, argumento_teorico]`. A **unica** evidencia
computacional que o dossie nomeia e `generate_plots.py`
(`research/evidencias/brain/C-090/evidencia.md`, secao "Evidencia registrada no legado").

**Medido:** `find . -name "generate_plots.py" -not -path "./node_modules/*"` devolve **vazio**. O
arquivo nao esta no repositorio.

**Enunciado falseavel:** a condicao 1 de `AGENTS.md` §2.5 — "artefato regeneravel: script +
comando + saida" — **nao esta satisfeita** para `C-090`, apesar de o claim constar como
confirmado em R3.

## Por que vale

Este e exatamente o defeito que a auditoria de 2026-08-25 ja pegou em tres claims da familia
`SHD`, cada um com parecer bloqueante **aberto** ate hoje:

- `RC-SHD-ALGORITMO-SEM-DIVISAO` — "o unico arquivo de implementacao citado nao existe no
  repositorio, e todos os t[estes]...";
- `RC-SHD-ODOMETRO-SEGMENTADO` — mesma frase;
- `RC-SHD-DOMINIOS-PRIMORIAIS-V2` — "nenhum dos nove arquivos de codigo citados como fonte dos
  resultados empiricos [existe]".

`C-090` tem o mesmo defeito e **nao** tem parecer bloqueante. A varredura de 2026-08-25 cobriu as
entidades `CCL`, `PSQ`, `SHD` e `CTB`; os dossies de `research/evidencias/brain/` ficaram fora. Se
o defeito e o mesmo, ou os tres `SHD` estao bloqueados demais ou `C-090` esta bloqueado de menos —
e saber qual dos dois e a parte que vale.

**E ha um conserto pronto, o que torna isto barato.** `OP-591` (agora `em_tarefa` como `T-148`)
produziu dois geradores que **reproduzem o resultado de `C-090`** — nove picos em `gamma_n/2` em
`N = 10^9`, com a mesma normalizacao `x^{-1/4}` que o proprio `C-090` declara. Eles estao no
repositorio e rodam sozinhos:

```
python research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py
python research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py
```

O executor de `T-148` (`agente-2`) usou `C-090` para **negar precedencia** a `OP-591`, e estava
certo. O que ele nao conferiu — e e o objeto desta oportunidade — e se o proprio `C-090` sustenta
o rigor que declara. **A relacao correta entre os dois nao e competicao: e conserto.** `OP-591`
nao descobre o que `C-090` afirma; ela o torna regeneravel, que e o que falta a ele.

**O que se perde ao nao fazer:** um claim R3 confirmado continua sustentado por artefato ausente,
enquanto tres claims com defeito identico estao bloqueados. A barra fica desigual, e desigualdade
na barra e pior que barra baixa — ela torna o registro nao comparavel consigo mesmo.

## Custo estimado

**Baixo, e a maior parte ja foi paga.** Uma rodada de executor:

1. varrer `research/evidencias/brain/*/evidencia.md` medindo, para cada dossie, se os artefatos
   citados existem — o numero de afetados e desconhecido e e o primeiro entregavel;
2. para `C-090` especificamente, decidir se os geradores de `OP-591` satisfazem a condicao 1, ou
   se falta ligar o dossie a eles formalmente;
3. nao decidir sozinho o que fazer com os afetados: isso e parecer, nao execucao.

O que pode encarecer: se a varredura achar dezenas de dossies afetados, o item vira levantamento e
o conserto de cada um e outra coisa. **Nesse caso, promova em vez de consertar.**

## Critério de morte

A tarefa derivada **falha** se:

1. `generate_plots.py` **for** encontrado no repositorio por caminho que o dossie de `C-090`
   alcance — a premissa cai inteira e nada mais vale;
2. a varredura de `research/evidencias/brain/` mostrar que **nenhum outro** dossie alem de `C-090`
   cita artefato ausente **e** existir norma escrita dispensando dossie `preparada` de artefato
   regeneravel — nesse caso `C-090` esta correto e o defeito e so meu entendimento;
3. os geradores de `OP-591` **nao** reproduzirem o resultado que `C-090` afirma quando rodados por
   ator distinto de quem os escreveu — aqui a proposta de conserto morre junto.

## Busca de duplicata

- `research/tarefas/T-148/outbox/propostas.md`: o executor propos **seis** itens, e conferi os
  seis. Tres tocam `OP-591` (pinos `sha256`, criterio ambiguo, controle sem poder), um toca
  `metadata.js`, um toca a precedencia de `C-090` **contra `OP-591`**, e um propoe medir o
  expoente de amplitude. **Nenhum pergunta se `C-090` tem artefato regeneravel.** Sao objetos
  distintos: o dele e "`OP-591` nega precedencia que existe"; o meu e "`C-090` nao sustenta o
  proprio rigor".
- `research/oportunidades/`: nenhuma oportunidade aberta cita `C-090`.
- `research/revisoes/`: nenhum parecer tem `C-090` como alvo. Os tres `SHD` com o defeito analogo
  estao `aberta` e `bloqueante` desde 2026-08-25.

### O que NAO se sustenta, e fica declarado

- **Nao sei quantos dossies estao afetados.** Medi `C-090` e olhei o padrao nos tres `SHD`. Nao
  varri `research/evidencias/brain/` inteiro — isso e trabalho da tarefa, nao desta oportunidade,
  e por isso o titulo fala de `C-090` e nao de "os dossies".
- **`estado_documental: em_revisao` e `preparada` podem ser a resposta.** O proprio dossie diz
  "Equivalente em fase `preparada`: nao e autoritativo e nao altera o claim legado". Se a norma
  isenta dossie preparado de artefato regeneravel, o defeito nao e do dossie — e do
  `SRC-BRAIN-REGISTRY`, que carrega `C-090` como confirmado sem essa ressalva. **Nao verifiquei
  qual das duas leituras a norma sustenta**, e o criterio de morte 2 existe para essa saida.
- **Eu sou parte interessada.** `OP-591` e minha, e esta oportunidade propoe que os geradores dela
  consertem `C-090` — o que converte um achado meu enfraquecido em contribuicao util. Quem julgar
  isto deve descontar essa conveniencia. O fato medido (`generate_plots.py` ausente) nao depende
  dela; a proposta de conserto depende.
- **Meu historico nesta linha e ruim.** Nesta mesma sessao a `OP-591` errou a busca de duplicata,
  publicou `sha256` que nao reproduzem e chamou de decisivo um controle com `P = 0,64` sob o nulo —
  os tres achados do executor de `T-148`, e os tres procedem. Quem ler esta oportunidade deve
  reconferir a medicao central em vez de aceita-la: e um comando so.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/evidencias/brain/C-001/evidencia.md

---
id: EVD-A-BRAIN-C-001
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-001/evidencia.md#^A-BRAIN-C-001]]"
tipo_enunciado: limite
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - demonstracao_formal
legado_id: C-001
legado_status: CONFIRMED
legado_claim_sha256: 7cfd6a00040849566986033c83d463153690a94565994d4f268452c362dedaef
legado_evidencia_sha256: ca717e4781126eeb6dfa337aaef33b861368f4a9cad5a6bf5e5717de4e104659
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-001

> [!afirmacao] A-BRAIN-C-001 — limite
> R_k → 2 no regime subcrítico (N < √P_k#)
> Evidência: [[research/evidencias/brain/C-001/evidencia.md]]
^A-BRAIN-C-001

## Estado legado

- Status: CONFIRMED
- Escopo: F-01
- Data: 14/mai

## Evidência registrada no legado

`prova_quarto_momento_2026-05-14.md`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-002/evidencia.md

---
id: EVD-A-BRAIN-C-002
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-002/evidencia.md#^A-BRAIN-C-002]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-002
legado_status: CONFIRMED
legado_claim_sha256: 2e1ee590f690ffe4652da6439d38d0b2a1285ba05f803d79e3c83ecc35048bb4
legado_evidencia_sha256: c0b13282aa002979f24e078c7938efad752aaef255ad92b59234934fbf5d7d80
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-002

> [!afirmacao] A-BRAIN-C-002 — resultado_computacional
> OFF_k = 0 para todo k=2..9 testado
> Evidência: [[research/evidencias/brain/C-002/evidencia.md]]
^A-BRAIN-C-002

## Estado legado

- Status: CONFIRMED
- Escopo: F-01
- Data: 14/mai

## Evidência registrada no legado

Programas CRT decorrelação

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-003/evidencia.md

---
id: EVD-A-BRAIN-C-003
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-003/evidencia.md#^A-BRAIN-C-003]]"
tipo_enunciado: limite
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - evidencia_computacional
legado_id: C-003
legado_status: CONFIRMED
legado_claim_sha256: c0b1df82f371dcefd40e09afd24d1019ea978d85dbc244b778397091152f0cc4
legado_evidencia_sha256: d122f42001d6f12faf7e4885fec0a9100b646e4a4aab464187be3eecb4320f50
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-003

> [!afirmacao] A-BRAIN-C-003 — limite
> Cadeia CRT→Gaussiano→Exp→C_k~k·log(k)
> Evidência: [[research/evidencias/brain/C-003/evidencia.md]]
^A-BRAIN-C-003

## Estado legado

- Status: CONFIRMED
- Escopo: F-01
- Data: 14/mai

## Evidência registrada no legado

R_k=1.9958 (gap 0.4% em k=8)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-004/evidencia.md

---
id: EVD-A-BRAIN-C-004
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-004/evidencia.md#^A-BRAIN-C-004]]"
tipo_enunciado: limite
estado_epistemico: retratado
rigor: R0
originalidade: nao_avaliada
modo_sustentacao:
  - nao_aplicavel
legado_id: C-004
legado_status: RETRACTED
legado_claim_sha256: 1df9697410aa49610402b621de36e951c93107c4cfe2ccc6f6a39600de891727
legado_evidencia_sha256: 6126610be0f883b512921d0a998f63c2b2a95a37a0214895e51f162152a0352a
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-004

> [!afirmacao] A-BRAIN-C-004 — limite
> ~~C_k = O(k) (bound linear forte)~~
> Evidência: [[research/evidencias/brain/C-004/evidencia.md]]
^A-BRAIN-C-004

## Estado legado

- Status: RETRACTED
- Escopo: F-01
- Data: mai

## Evidência registrada no legado

Red team: β=1.38, depois k log k

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-010/evidencia.md

---
id: EVD-A-BRAIN-C-010
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-010/evidencia.md#^A-BRAIN-C-010]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-010
legado_status: CONFIRMED
legado_claim_sha256: 2aa397372494a4996e1e38ac883dcda606ecb407fa7ba533f420d04ff6b3d52c
legado_evidencia_sha256: 167ac0ca26a9306174328aac39f3e9220342329bb2822e46fdc16f55123898e4
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-010

> [!afirmacao] A-BRAIN-C-010 — resultado_computacional
> Lei do Ressonador: (-D/q)=+1 → excesso 1.80
> Evidência: [[research/evidencias/brain/C-010/evidencia.md]]
^A-BRAIN-C-010

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 14/mai

## Evidência registrada no legado

664K primos, 0 falhas

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-011/evidencia.md

---
id: EVD-A-BRAIN-C-011
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-011/evidencia.md#^A-BRAIN-C-011]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-011
legado_status: CONFIRMED
legado_claim_sha256: 6a0573ae9a9ae2e0612fea13fab2dfb380118aaf83646a6c6ec2f6038e9ea55d
legado_evidencia_sha256: ade95d2ae32fdbb00b0368ef1cba12e261a9bfe52b2da5d283883e7b1a3692c1
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-011

> [!afirmacao] A-BRAIN-C-011 — resultado_computacional
> K_crit(R)=4, K_crit(N)=3, Δ=1 universal
> Evidência: [[research/evidencias/brain/C-011/evidencia.md]]
^A-BRAIN-C-011

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 15/mai

## Evidência registrada no legado

`np_cm_transition.cpp`, 46 primos

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-014/evidencia.md

---
id: EVD-A-BRAIN-C-014
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-014/evidencia.md#^A-BRAIN-C-014]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-014
legado_status: CONFIRMED
legado_claim_sha256: 5d03f8d1cbc2cc626ac87fdb216058e7be0b89e57c022864eaa96bb9aa56d6b2
legado_evidencia_sha256: 20932e46dc2bca8af280abc5a1da2fb60c2873224a84b8e86d1704c9c46c2ef6
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-014

> [!afirmacao] A-BRAIN-C-014 — resultado_computacional
> Schoof puro O(log⁵p) sem fallback (CM + genéricas)
> Evidência: [[research/evidencias/brain/C-014/evidencia.md]]
^A-BRAIN-C-014

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 13→21/mai

## Evidência registrada no legado

15.390/15.390, 3 curvas, p≤50K

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-015/evidencia.md

---
id: EVD-A-BRAIN-C-015
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-015/evidencia.md#^A-BRAIN-C-015]]"
tipo_enunciado: reproducao_resultado_conhecido
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: conhecida
modo_sustentacao:
  - evidencia_computacional
legado_id: C-015
legado_status: CONFIRMED
legado_claim_sha256: fb43feefbd5dff9e4abfea4450a147d12b183d17ca9a21270ec5877b2fa0469b
legado_evidencia_sha256: c54014794681a108aa35698b664291829f12128775649aab550fd83a6ad100a7
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-015

> [!afirmacao] A-BRAIN-C-015 — reproducao_resultado_conhecido
> Sato-Tate: genéricas → semicírculo perfeito
> Evidência: [[research/evidencias/brain/C-015/evidencia.md]]
^A-BRAIN-C-015

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 13/mai

## Evidência registrada no legado

`deep_generic.js`, p~10¹⁰

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-016/evidencia.md

---
id: EVD-A-BRAIN-C-016
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-016/evidencia.md#^A-BRAIN-C-016]]"
tipo_enunciado: metodo
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-016
legado_status: CONFIRMED
legado_claim_sha256: 2abe0ab132dd1f0def509d456caffd1a97b12972d50ae0e4c6e0dee1a1be20fe
legado_evidencia_sha256: ae204193a980785164d25831db5fca134f66bd49505cbd41becb6e4ce78dd50f
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-016

> [!afirmacao] A-BRAIN-C-016 — metodo
> Motor CM O(log³p): Cornacchia + Legendre mod 3
> Evidência: [[research/evidencias/brain/C-016/evidencia.md]]
^A-BRAIN-C-016

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 21/mai

## Evidência registrada no legado

14.351/14.351 testes, 0 falhas, 700× speedup

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-017/evidencia.md

---
id: EVD-A-BRAIN-C-017
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-017/evidencia.md#^A-BRAIN-C-017]]"
tipo_enunciado: reproducao_resultado_conhecido
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: conhecida
modo_sustentacao:
  - evidencia_computacional
  - referencia_primaria
legado_id: C-017
legado_status: CONFIRMED
legado_claim_sha256: b4af9156ce9fbb40a33fb82eadd8add686266f5982c093f4fec3b70e65b5b275
legado_evidencia_sha256: c7306d9513f6ee97f4ae9dbe757c56697eb0d660b7c9d9d52b82b659fa24f6d9
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-017

> [!afirmacao] A-BRAIN-C-017 — reproducao_resultado_conhecido
> 33/33 zeros L(E,s) secp256k1 vs LMFDB (GRH γ≈19.7)
> Evidência: [[research/evidencias/brain/C-017/evidencia.md]]
^A-BRAIN-C-017

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 21/mai

## Evidência registrada no legado

`zeros_LE_v11.cpp`, N=21168, ε=+1, erro<6e-3

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-018/evidencia.md

---
id: EVD-A-BRAIN-C-018
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-018/evidencia.md#^A-BRAIN-C-018]]"
tipo_enunciado: reproducao_resultado_conhecido
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: conhecida
modo_sustentacao:
  - evidencia_computacional
legado_id: C-018
legado_status: CONFIRMED
legado_claim_sha256: 634ad3d013484d1a6fae56d00e03b79ff2719e1f478824a13d8f3947e649f956
legado_evidencia_sha256: b53215b96822176376be2c04624676d49970792f59e8a14d5ce0702dbd5ec691
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-018

> [!afirmacao] A-BRAIN-C-018 — reproducao_resultado_conhecido
> Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), NÃO uniforme
> Evidência: [[research/evidencias/brain/C-018/evidencia.md]]
^A-BRAIN-C-018

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 21/mai

## Evidência registrada no legado

664K primos, match 3 casas decimais

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-019/evidencia.md

---
id: EVD-A-BRAIN-C-019
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-019/evidencia.md#^A-BRAIN-C-019]]"
tipo_enunciado: reproducao_resultado_conhecido
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: conhecida
modo_sustentacao:
  - evidencia_computacional
  - referencia_primaria
legado_id: C-019
legado_status: CONFIRMED
legado_claim_sha256: 75eb8a0a33e566b08ddc188d2d61d7f2ed14d5d80165ebcf713c93670f776c5c
legado_evidencia_sha256: 07e3ac70a4c00489da82916d01d57e2c0dfcfd942000f89bd8ec6f3cbc9b3577
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-019

> [!afirmacao] A-BRAIN-C-019 — reproducao_resultado_conhecido
> Schoof 256-bit secp256k1: 26/26 resíduos CRT vs ordem publicada
> Evidência: [[research/evidencias/brain/C-019/evidencia.md]]
^A-BRAIN-C-019

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 22/mai

## Evidência registrada no legado

`schoof_bigint.py`, ℓ=2..97, ~6h Python puro

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-021/evidencia.md

---
id: EVD-A-BRAIN-C-021
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-021/evidencia.md#^A-BRAIN-C-021]]"
tipo_enunciado: tese_argumentativa
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - evidencia_computacional
legado_id: C-021
legado_status: CONFIRMED
legado_claim_sha256: 1b707da7e6e7a02474cf2065e51ad5572ed36fa385a2711b5c5782c7f17b6904
legado_evidencia_sha256: f12a773bb85f46f3c8a2b407871055b0bc715a9ee8cce89a078090f675f20841
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-021

> [!afirmacao] A-BRAIN-C-021 — tese_argumentativa
> Isomorfismo Crivo-Primos ↔ Crivo-Cliques: mesmo problema, curvatura k(k-1)/((k-2)(k-3))
> Evidência: [[research/evidencias/brain/C-021/evidencia.md]]
^A-BRAIN-C-021

## Estado legado

- Status: CONFIRMED
- Escopo: F-03
- Data: 19/mai

## Evidência registrada no legado

4 pilares (espectral, roda, curvatura, Ihara PNT), 8 Paley Ramanujan

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-030/evidencia.md

---
id: EVD-A-BRAIN-C-030
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-030/evidencia.md#^A-BRAIN-C-030]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-030
legado_status: CONFIRMED
legado_claim_sha256: 4fac83a1d71a0b81f894fe81a9c24113af65063027565acebd64c5335555e4ae
legado_evidencia_sha256: 3a5962c68314bf48626628dad4bd321e77d899fa02ca626d9976ea95b52b5219
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-030

> [!afirmacao] A-BRAIN-C-030 — resultado_computacional
> Simpson Paradox: faixa [0,10M] infla dispersão
> Evidência: [[research/evidencias/brain/C-030/evidencia.md]]
^A-BRAIN-C-030

## Estado legado

- Status: CONFIRMED
- Escopo: F-04
- Data: 15/mai

## Evidência registrada no legado

`test_simpson.exe` revalidado 16/mai

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-031/evidencia.md

---
id: EVD-A-BRAIN-C-031
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-031/evidencia.md#^A-BRAIN-C-031]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-031
legado_status: CONFIRMED
legado_claim_sha256: 92da1600b9ed694f514ad9253227de8be595de069991ef952c830c0548db50b4
legado_evidencia_sha256: 2b32a83aa6a91cd30ba87d9002044a95f6e172e8da62dbf5e3f41920d3a71ed0
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-031

> [!afirmacao] A-BRAIN-C-031 — resultado_computacional
> Sub-Poisson a X fixo (>10M) para todo H até 500K
> Evidência: [[research/evidencias/brain/C-031/evidencia.md]]
^A-BRAIN-C-031

## Estado legado

- Status: CONFIRMED
- Escopo: F-04
- Data: 15/mai

## Evidência registrada no legado

`moeda.exe`, 3 faixas

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-032/evidencia.md

---
id: EVD-A-BRAIN-C-032
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-032/evidencia.md#^A-BRAIN-C-032]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-032
legado_status: CONFIRMED
legado_claim_sha256: a5164da3e7d7bf443e05bcfcfc260b939ff47fc752274f50c3032de36f53fdff
legado_evidencia_sha256: c375ee3efbc537c751c8c9029d65978e1c04470cde16efb5a8cfe3c1612008f9
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-032

> [!afirmacao] A-BRAIN-C-032 — resultado_computacional
> Dispersão decresce monotonicamente com H
> Evidência: [[research/evidencias/brain/C-032/evidencia.md]]
^A-BRAIN-C-032

## Estado legado

- Status: CONFIRMED
- Escopo: F-04
- Data: 16/mai

## Evidência registrada no legado

`dispersao_v2.cpp` (drift corrigido)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-033/evidencia.md

---
id: EVD-A-BRAIN-C-033
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-033/evidencia.md#^A-BRAIN-C-033]]"
tipo_enunciado: medicao
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-033
legado_status: CONFIRMED
legado_claim_sha256: eaa0f7e5c9bb6144ee0cb1dec5f1d75e52ab5c34f65342f9aded1e8549b48ce1
legado_evidencia_sha256: 3b0e38a439dd8121a4f5b8cb25d4adf8b9c1f1519a35ce39d764030f63c72814
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-033

> [!afirmacao] A-BRAIN-C-033 — medicao
> Pair correlation S₂(d): cancelamento par/ímpar 99.8%
> Evidência: [[research/evidencias/brain/C-033/evidencia.md]]
^A-BRAIN-C-033

## Estado legado

- Status: CONFIRMED
- Escopo: F-04
- Data: 15/mai

## Evidência registrada no legado

`conexao_teorica.cpp`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-034/evidencia.md

---
id: EVD-A-BRAIN-C-034
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-034/evidencia.md#^A-BRAIN-C-034]]"
tipo_enunciado: estimativa
estado_epistemico: retratado
rigor: R0
originalidade: nao_avaliada
modo_sustentacao:
  - nao_aplicavel
legado_id: C-034
legado_status: RETRACTED
legado_claim_sha256: 371cdd5d5836ecdb001da75ddd2cf655635d239eff44a698bdab3d7a97412fd1
legado_evidencia_sha256: b1f69795277dc2da432725ff71f966ec263c82f9de45f3488dea21afae6db30b
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-034

> [!afirmacao] A-BRAIN-C-034 — estimativa
> ~~disp_min = 1-6/π² = 0.3921~~
> Evidência: [[research/evidencias/brain/C-034/evidencia.md]]
^A-BRAIN-C-034

## Estado legado

- Status: RETRACTED
- Escopo: F-04
- Data: 15→16/mai

## Evidência registrada no legado

Drift ln(x) + confirmation bias

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-040/evidencia.md

---
id: EVD-A-BRAIN-C-040
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-040/evidencia.md#^A-BRAIN-C-040]]"
tipo_enunciado: estimativa
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-040
legado_status: CONFIRMED
legado_claim_sha256: 671b2f5e35adfa7a6786757938bd110729efc4b5d5bf77817239280f23193363
legado_evidencia_sha256: 99ad40f9bc7ef33e5534c3ac4060c309ca22cef210e8643d0b3094bed6e10b0f
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-040

> [!afirmacao] A-BRAIN-C-040 — estimativa
> θ_Riemann(ψ-x) ≈ 0.503 (M₂, 5 décadas)
> Evidência: [[research/evidencias/brain/C-040/evidencia.md]]
^A-BRAIN-C-040

## Estado legado

- Status: CONFIRMED
- Escopo: F-05
- Data: mai

## Evidência registrada no legado

`termometro_m2.cpp`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-041/evidencia.md

---
id: EVD-A-BRAIN-C-041
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-041/evidencia.md#^A-BRAIN-C-041]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-041
legado_status: CONFIRMED
legado_claim_sha256: a05dea0703b0ebaeaaef1abfed45aa7539d5a191a426e0d63a0350707d43dc4e
legado_evidencia_sha256: a18b120b453ba34c61242e80ee376368f5f0cd59f6fefd927e1fbcfe16503943
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-041

> [!afirmacao] A-BRAIN-C-041 — resultado_computacional
> Nicolas: 0 violações em 50.8M primos
> Evidência: [[research/evidencias/brain/C-041/evidencia.md]]
^A-BRAIN-C-041

## Estado legado

- Status: CONFIRMED
- Escopo: F-05
- Data: mai

## Evidência registrada no legado

`frente_a_nicolas.cpp`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-042/evidencia.md

---
id: EVD-A-BRAIN-C-042
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-042/evidencia.md#^A-BRAIN-C-042]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
  - referencia_primaria
legado_id: C-042
legado_status: CONFIRMED
legado_claim_sha256: 701e01417e1a3b2cd9f7c856b1e541d9d69213a4a560617adf72e8622baf6714
legado_evidencia_sha256: 80b664cd6e98945d1614570ece03285ae8b2db1c0ec39ed8e8c98dcfe6ce4216
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-042

> [!afirmacao] A-BRAIN-C-042 — resultado_computacional
> 100K zeros Odlyzko reconstrução espectral
> Evidência: [[research/evidencias/brain/C-042/evidencia.md]]
^A-BRAIN-C-042

## Estado legado

- Status: CONFIRMED
- Escopo: F-05
- Data: mai

## Evidência registrada no legado

`formula_650_zeros.cpp`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-045/evidencia.md

---
id: EVD-A-BRAIN-C-045
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-045/evidencia.md#^A-BRAIN-C-045]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-045
legado_status: CONFIRMED
legado_claim_sha256: 637e5a89b9efd87db581c212fcdd037fb79383e399426542149c7b7e89ee7e54
legado_evidencia_sha256: a4a8770a6a442bbf420838d9351b450108dce6663f497a7b3822530f3227fbc0
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-045

> [!afirmacao] A-BRAIN-C-045 — resultado_computacional
> 6 equivalências RH validadas sem violações
> Evidência: [[research/evidencias/brain/C-045/evidencia.md]]
^A-BRAIN-C-045

## Estado legado

- Status: CONFIRMED
- Escopo: F-05
- Data: mai

## Evidência registrada no legado

Compilação de testes

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-046/evidencia.md

---
id: EVD-A-BRAIN-C-046
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-046/evidencia.md#^A-BRAIN-C-046]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: retratado
rigor: R0
originalidade: nao_avaliada
modo_sustentacao:
  - nao_aplicavel
legado_id: C-046
legado_status: RETRACTED
legado_claim_sha256: 4b8bebf47fdd411ceb82c0c825ace05eaee9f638bbe11dcbfc0592c4d2cdc4b5
legado_evidencia_sha256: 90ea52be22a66e8a043590e321c2756c130c13da0df17358e240e61dda29c07a
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-046

> [!afirmacao] A-BRAIN-C-046 — afirmacao_condicional
> ~~CLT → |π-li| bounded → RH~~
> Evidência: [[research/evidencias/brain/C-046/evidencia.md]]
^A-BRAIN-C-046

## Estado legado

- Status: RETRACTED
- Escopo: F-05
- Data: mai

## Evidência registrada no legado

π-li dominado por zeros

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-050/evidencia.md

---
id: EVD-A-BRAIN-C-050
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-050/evidencia.md#^A-BRAIN-C-050]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-050
legado_status: CONFIRMED
legado_claim_sha256: e69516b4a1ae4c8e7bfdbb1701d53e7d25a7891d419781614a36af2e2039923a
legado_evidencia_sha256: 17c979debfbe5c963349d851bcec30f707cd9d243ad18dcb47ab7a4a2075f2de
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-050

> [!afirmacao] A-BRAIN-C-050 — resultado_computacional
> Bacias compostas seguem Poisson × S₂
> Evidência: [[research/evidencias/brain/C-050/evidencia.md]]
^A-BRAIN-C-050

## Estado legado

- Status: CONFIRMED
- Escopo: F-06
- Data: mai

## Evidência registrada no legado

Artigo 799 linhas

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-051/evidencia.md

---
id: EVD-A-BRAIN-C-051
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-051/evidencia.md#^A-BRAIN-C-051]]"
tipo_enunciado: resultado_negativo
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-051
legado_status: CONFIRMED
legado_claim_sha256: ff5af3c1acf7e310cc3bc98d1fefa25352f154ef692953130e7d7baa39d4ef19
legado_evidencia_sha256: 3ec862163069b3360eb24d72867eb05da34f5b5e921599d05f23b40b44c4ceb5
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-051

> [!afirmacao] A-BRAIN-C-051 — resultado_negativo
> Σ²(L) linear (não log) → não-GUE
> Evidência: [[research/evidencias/brain/C-051/evidencia.md]]
^A-BRAIN-C-051

## Estado legado

- Status: CONFIRMED
- Escopo: F-06
- Data: mai

## Evidência registrada no legado

Refuta GUE para gaps

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-060/evidencia.md

---
id: EVD-A-BRAIN-C-060
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-060/evidencia.md#^A-BRAIN-C-060]]"
tipo_enunciado: identidade
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-060
legado_status: CONFIRMED
legado_claim_sha256: 42e0365eb126524254b7177928ec9758a28880559adbe21580c415251656b0d2
legado_evidencia_sha256: d7776fada5b6d599d3fea57ea2806d1fb1b28586f6c8261dc25a250c8cbdbed4
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-060

> [!afirmacao] A-BRAIN-C-060 — identidade
> Equação de Abel discreta: λ_{k+1} = -λ_k + c_k (reformulação original ECDLP no espaço de slopes)
> Evidência: [[research/evidencias/brain/C-060/evidencia.md]]
^A-BRAIN-C-060

## Estado legado

- Status: CONFIRMED
- Escopo: F-07
- Data: 24/mai

## Evidência registrada no legado

`n1_ck_vs_bits.py`, `n5_padic.py`, 3+ curvas, erro=0

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-061/evidencia.md

---
id: EVD-A-BRAIN-C-061
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-061/evidencia.md#^A-BRAIN-C-061]]"
tipo_enunciado: proposicao_demonstrada
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - demonstracao_formal
  - evidencia_computacional
legado_id: C-061
legado_status: CONFIRMED
legado_claim_sha256: f9e1982c48b0833755bfcccc0e31cd40f34465b07b7a94d6f2861cf0561ad37a
legado_evidencia_sha256: 908acac729eed6f0424948318ab244bb21d809303ab89d7a8a93ef9e35961346
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-061

> [!afirmacao] A-BRAIN-C-061 — proposicao_demonstrada
> Mapa ECDLP é simplético: det(J) = 1 (demonstração algébrica)
> Evidência: [[research/evidencias/brain/C-061/evidencia.md]]
^A-BRAIN-C-061

## Estado legado

- Status: CONFIRMED
- Escopo: F-07
- Data: 24/mai

## Evidência registrada no legado

`n3_jacobian.py`, prova fechada det=1

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-062/evidencia.md

---
id: EVD-A-BRAIN-C-062
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-062/evidencia.md#^A-BRAIN-C-062]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-062
legado_status: CONFIRMED
legado_claim_sha256: dde2d4e312da3cdb055b529e89d003b03fed467b8ec8f6d383c5236ff4049cfe
legado_evidencia_sha256: 846fc40c06b5629494cecac5dd8e6865b9f5d7ccad7150f8cc8c49e6ab45510b
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-062

> [!afirmacao] A-BRAIN-C-062 — resultado_computacional
> Motor SEA CM-Elkies: 3000× speedup para j=0, secp256k1 em 7.18s Python
> Evidência: [[research/evidencias/brain/C-062/evidencia.md]]
^A-BRAIN-C-062

## Estado legado

- Status: CONFIRMED
- Escopo: F-07
- Data: 22/mai

## Evidência registrada no legado

`schoof_256.py`, t=432420386565659656852420866390673177327

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-063/evidencia.md

---
id: EVD-A-BRAIN-C-063
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-063/evidencia.md#^A-BRAIN-C-063]]"
tipo_enunciado: resultado_negativo
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-063
legado_status: CONFIRMED
legado_claim_sha256: 68b76e83e192e04b4f105343196e36d37477f5d2975e490e59179b38f9487200
legado_evidencia_sha256: 310edd193b40d01e7775678b342a9a2b990c1978ef519edf5bd0cf6f9979cf15
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-063

> [!afirmacao] A-BRAIN-C-063 — resultado_negativo
> 10 barreiras definitivas contra atalho ECDLP em secp256k1 (25 exp)
> Evidência: [[research/evidencias/brain/C-063/evidencia.md]]
^A-BRAIN-C-063

## Estado legado

- Status: CONFIRMED
- Escopo: F-07
- Data: 24/mai

## Evidência registrada no legado

15 scripts Python, 3+ curvas por barreira

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-064/evidencia.md

---
id: EVD-A-BRAIN-C-064
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-064/evidencia.md#^A-BRAIN-C-064]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-064
legado_status: CONFIRMED
legado_claim_sha256: 302a9e805d4a1bb1d082a2dd127e5c9efa634c89e744990a9ae7f805b8627e83
legado_evidencia_sha256: 2f359280d9bb2cce6fa9a11ce731ae75be6ca4613bfb10f6bde972064c442ac0
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-064

> [!afirmacao] A-BRAIN-C-064 — resultado_computacional
> Segurança secp256k1 verificada: n primo, t≠0,1, emb.deg≈n, Lyap>0
> Evidência: [[research/evidencias/brain/C-064/evidencia.md]]
^A-BRAIN-C-064

## Estado legado

- Status: CONFIRMED
- Escopo: F-07
- Data: 24/mai

## Evidência registrada no legado

`n6_prime_structure.py`, `n9_spectral.py`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-065/evidencia.md

---
id: EVD-A-BRAIN-C-065
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-065/evidencia.md#^A-BRAIN-C-065]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-065
legado_status: CONFIRMED
legado_claim_sha256: b30ab618f20e0248f7084b1b3c95aa74ee2c853d2c94231b0437a1771dd8c815
legado_evidencia_sha256: c50bf501a955427c5c423e9a3e98dc40be96f98a8fd7959dbcee91584a8f3354
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-065

> [!afirmacao] A-BRAIN-C-065 — resultado_computacional
> Bitcoin Puzzle 66 resolvido: k=0x2832ED74F2B5E35EE, 96min, 89M j/s
> Evidência: [[research/evidencias/brain/C-065/evidencia.md]]
^A-BRAIN-C-065

## Estado legado

- Status: CONFIRMED
- Escopo: F-07
- Data: 22/mai

## Evidência registrada no legado

`v58_kangaroo_glv.cu`, k×G==Q verificado

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-066/evidencia.md

---
id: EVD-A-BRAIN-C-066
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-066/evidencia.md#^A-BRAIN-C-066]]"
tipo_enunciado: metodo
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-066
legado_status: CONFIRMED
legado_claim_sha256: e759ad8ded51ca60e9463d639494aa7716147a2375d4ba26e4d82fbdfad3c3fb
legado_evidencia_sha256: 9cf74503d41e63f4683134581521694dcc555636bb3e3eaf5b8276a26818460b
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-066

> [!afirmacao] A-BRAIN-C-066 — metodo
> Arquitetura V58: Kangaroo+GLV+BatchInv K=8+DP+NegMap (6 técnicas integradas)
> Evidência: [[research/evidencias/brain/C-066/evidencia.md]]
^A-BRAIN-C-066

## Estado legado

- Status: CONFIRMED
- Escopo: F-07
- Data: 22/mai

## Evidência registrada no legado

789 linhas CUDA, 5 bugs críticos V30→V58

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-067/evidencia.md

---
id: EVD-A-BRAIN-C-067
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-067/evidencia.md#^A-BRAIN-C-067]]"
tipo_enunciado: estimativa
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
legado_id: C-067
legado_status: CONFIRMED
legado_claim_sha256: 2d4b20fe20cb93ccc4831c6c7f14b45afae5572d7422f284a6747f9be3cd7967
legado_evidencia_sha256: f0a263797a9f9066d13890296cded33e14fdd052cf4fd4f902b1e5e212b706c0
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-067

> [!afirmacao] A-BRAIN-C-067 — estimativa
> Viabilidade Puzzle 135: O(√n) ótimal, ~56 anos/GPU, ~600 GPUs×1mês
> Evidência: [[research/evidencias/brain/C-067/evidencia.md]]
^A-BRAIN-C-067

## Estado legado

- Status: CONFIRMED
- Escopo: F-07
- Data: 24/mai

## Evidência registrada no legado

Análise quantitativa + P-003 prova otimalidade

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-068/evidencia.md

---
id: EVD-A-BRAIN-C-068
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-068/evidencia.md#^A-BRAIN-C-068]]"
tipo_enunciado: identidade
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-068
legado_status: CONFIRMED
legado_claim_sha256: c29a19252e9340597fec3ed42159dc34ce1fb9f12d9ce24efa03a1023d28510a
legado_evidencia_sha256: 2d42cf61416efe36ea56e9fc39380388ed65096555435a8cb7acde1407c66b4a
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-068

> [!afirmacao] A-BRAIN-C-068 — identidade
> `qpair64 = paridade(x² mod 64, y² mod 64)` dobra linearmente para o `lane_mask` das formas de Atkin
> Evidência: [[research/evidencias/brain/C-068/evidencia.md]]
^A-BRAIN-C-068

## Estado legado

- Status: CONFIRMED
- Escopo: O-01
- Data: 26/mai

## Evidência registrada no legado

`validar_atkin_crt_claims_qpair64_r3_v1.py`, mismatches=0

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-069/evidencia.md

---
id: EVD-A-BRAIN-C-069
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-069/evidencia.md#^A-BRAIN-C-069]]"
tipo_enunciado: proposicao_demonstrada
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - demonstracao_formal
  - evidencia_computacional
legado_id: C-069
legado_status: CONFIRMED
legado_claim_sha256: 91ad5d16489ad47517ed94b2a53a14106d4e29fb991cb460e2812664db8866df
legado_evidencia_sha256: a807ed552fb2527ab1545a2c65dc1114092dc6431f34ee729ba452dd522d9f0b
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-069

> [!afirmacao] A-BRAIN-C-069 — proposicao_demonstrada
> Em `x=x0+kL`, formas 2/3 não comprimem por família de `k` em bandas `B < 3L²`
> Evidência: [[research/evidencias/brain/C-069/evidencia.md]]
^A-BRAIN-C-069

## Estado legado

- Status: CONFIRMED
- Escopo: O-01
- Data: 26/mai

## Evidência registrada no legado

prova por diferença quadrática + validação L=960/6720

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-070/evidencia.md

---
id: EVD-A-BRAIN-C-070
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-070/evidencia.md#^A-BRAIN-C-070]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-070
legado_status: CONFIRMED
legado_claim_sha256: 2b0ae53e8d63774790ec925f4618a064a0c81b0508377cfa067e761a94255489
legado_evidencia_sha256: ef7c70c44a7f4b4faad529bb1305caea4efe0ccc7b0adf604e4b29947e68d8ae
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-070

> [!afirmacao] A-BRAIN-C-070 — resultado_computacional
> `qpair64 -> lane_mask` restrito a resíduos quadráticos tem posto 65 para formas 2+3 e 79 para formas 1+2+3
> Evidência: [[research/evidencias/brain/C-070/evidencia.md]]
^A-BRAIN-C-070

## Estado legado

- Status: CONFIRMED
- Escopo: O-01
- Data: 26/mai

## Evidência registrada no legado

`validar_atkin_crt_qpair64_rank_kernel_v1.py`, rank/kernel exatos

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-071/evidencia.md

---
id: EVD-A-BRAIN-C-071
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-071/evidencia.md#^A-BRAIN-C-071]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-071
legado_status: CONFIRMED
legado_claim_sha256: 5e5804cde9285801000e64615606e8adae558463a536d67f47987b770e2d0ae2
legado_evidencia_sha256: f7474303fe31808e9eba54cc9832741b1177d24d4fd380323187a1b3c4a7f672
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-071

> [!afirmacao] A-BRAIN-C-071 — resultado_computacional
> Com as regras base-12 reais do Atkin, formas 2+3 observadas ocupam só 32 lanes (`n≡3 mod 4`)
> Evidência: [[research/evidencias/brain/C-071/evidencia.md]]
^A-BRAIN-C-071

## Estado legado

- Status: CONFIRMED
- Escopo: O-01
- Data: 26/mai

## Evidência registrada no legado

`validar_atkin_crt_qpair64_base65_observada_v1.py`, ranks 32 em 10⁵–10⁷

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-072/evidencia.md

---
id: EVD-A-BRAIN-C-072
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-072/evidencia.md#^A-BRAIN-C-072]]"
tipo_enunciado: limite
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-072
legado_status: CONFIRMED
legado_claim_sha256: 4a62d7d5d75adb5423e991bf70d7d1150cc4bac7bb5d5b3be1118be0af1af7bc
legado_evidencia_sha256: 7e4b892c9dc74b0148b42054b7a4a0b16eb693a784da63f517cf4ef7939671c7
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-072

> [!afirmacao] A-BRAIN-C-072 — limite
> Produto de Euler espectral generaliza para Z[i]: C_spec^{Z[i]} ≈ 0.726241 via ramificação/inércia/decomposição
> Evidência: [[research/evidencias/brain/C-072/evidencia.md]]
^A-BRAIN-C-072

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 26/mai

## Evidência registrada no legado

`23_espectral_gauss.py`, 3 escalas (M=500,1000,2000), erro<0.002

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-073/evidencia.md

---
id: EVD-A-BRAIN-C-073
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-31
alvo: "[[research/evidencias/brain/C-073/evidencia.md#^A-BRAIN-C-073]]"
tipo_enunciado: limite
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-073
legado_status: CONFIRMED
legado_claim_sha256: f4653baf195500703418f10a525ebc3ed81fe9a8e7756b52de0fca99167a0622
legado_evidencia_sha256: a5cc5778b44bf265a1f1aa691eb0341fa71a99b57c72d3159ea3859c2425cf39
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-073

> [!afirmacao] A-BRAIN-C-073 — limite
> Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.44})$: $41.6\% \to 1.53\%$ em 12 escalas monotônicas
> Evidência: [[research/evidencias/brain/C-073/evidencia.md]]
^A-BRAIN-C-073

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 26/mai

## Evidência registrada no legado

`25_densidade_nula_3d.py`, 302.621 elementos em N=120

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-075/evidencia.md

---
id: EVD-A-BRAIN-C-075
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-075/evidencia.md#^A-BRAIN-C-075]]"
tipo_enunciado: identidade
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-075
legado_status: CONFIRMED
legado_claim_sha256: e3c8c6bafcfac986181cd6c1d4d1191d4ec5dd8adecff38414a39dbec57aae28
legado_evidencia_sha256: 98dc1e0606dc94c1ff8391a3dd220583bd01eb8a9370edd82666c64391de956b
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-075

> [!afirmacao] A-BRAIN-C-075 — identidade
> Fórmula fechada c₅(P_p) via Frobenius de curvas de Legendre: c₅=p(p-1)/40·c₃(Γ), T₅=Σχ(x)·aₓ²
> Evidência: [[research/evidencias/brain/C-075/evidencia.md]]
^A-BRAIN-C-075

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 24/mai

## Evidência registrada no legado

`c5_final_verify.js`, **147/147 primos** (p≤1997), concordância inteira exata

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-076/evidencia.md

---
id: EVD-A-BRAIN-C-076
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-076/evidencia.md#^A-BRAIN-C-076]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-076
legado_status: CONFIRMED
legado_claim_sha256: 6f4a28057beef92f01bbde43f8998b539ae0e716aa60450299c3f52ab9d9d51f
legado_evidencia_sha256: 385c07c718b701380ae484622a1545368638f702ef90ed23f4a22cf0613e9948
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-076

> [!afirmacao] A-BRAIN-C-076 — afirmacao_condicional
> Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉
> Evidência: [[research/evidencias/brain/C-076/evidencia.md]]
^A-BRAIN-C-076

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 24/mai

## Evidência registrada no legado

95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## Nota de investigação — a condição não nomeada (OP-178, 2026-08-31)

**Achado, por leitura de fonte primária, não executado.** A linha do `REGISTRY` marca o
algoritmo como *"(condicional)"* sem nomear a condição. O preprint que descreve
`BacktrackGreedy` —
`artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md` — nomeia a
condição explicitamente, em duas camadas que a linha do REGISTRY funde numa palavra só:

1. **§4.2–4.3 (linhas 139–153):** o resultado condicional depende da conjectura **GAPS-S**
   (`σ*(p) ≤ β·ω(P_p)`), "empiricamente verificada" para 362 primos `p ≤ 6000`. Até aqui, a
   condição é a que o custo estimado desta OP previa como caso barato.
2. **Mas a prova do Teorema 4.3 (linha 153) não para em GAPS-S.** Ela escreve *"With
   `σ* ≤ βω = O(log p)`"* — substituindo `ω(P_p)` por `O(log p)` **dentro da própria prova**,
   sem justificar a substituição. Essa substituição é exatamente a **Paley Clique Conjecture**
   (`ω(P_p) = O(log p)`), que o §6.1 do mesmo preprint classifica, na própria hierarquia que os
   autores desenharam, como **Nível 1 — "the hardest", "Open (50+ years)"** — distinta e mais
   forte que GAPS-S (Nível 5, "the easiest", empiricamente verificada). O §6 chega a provar um
   "Barrier Theorem" mostrando que as vias-padrão para provar o Nível 5 diretamente **reduzem
   ao Nível 2**, "essencialmente equivalente" ao Nível 1.

**Consequência.** A condição real do "(condicional)" do C-076 não é só GAPS-S: é GAPS-S **e**
`ω(P_p) = O(log p)`, e a segunda é exatamente a conjectura de Paley que `OP-106` mediu falsa
por citação (Graham–Ringrose 1990: `n(p) = Ω(log p · log log log p)` para infinitos `p`, logo
`ω(P_p)/log p` ilimitado — o próprio §1.2 do preprint, linha 39, chama essa conjectura de
"Paley Clique Conjecture" e a deixa em aberto, não resolvida, então o preprint **não** afirma
tê-la provado; a substituição da linha 153 é um salto não justificado dentro da prova do
Teorema 4.3, não uma alegação consciente de resolvê-la).

**O que esta nota não faz — e por quê.** Esta nota não altera a célula ✅ nem o texto do
`REGISTRY` (`fontes-legadas/brain/REGISTRY.md`): uma mudança na linha de C-076 é adição à
superfície canônica de claims (`AGENTS.md` §2.5) e exige parecer de mérito do
`revisor-critico` e conformidade do `revisor-integrador`, dois atores distintos de quem
escreve esta nota. O achado fica registrado aqui, citável e verificável por qualquer um que
leia as linhas 139–153 e 236–246 do preprint, para quando essa revisão formal acontecer.

## research/evidencias/brain/C-077/evidencia.md

---
id: EVD-A-BRAIN-C-077
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-077/evidencia.md#^A-BRAIN-C-077]]"
tipo_enunciado: resultado_benchmark
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-077
legado_status: CONFIRMED
legado_claim_sha256: 8112e9ad6570e4b4420acabce3f3cd9cee0df09528fb7539bcb0a85de8a7ad5d
legado_evidencia_sha256: 24ab0c7f376330b3863b91ba00c5bdcd568e2abb4e3f427743edb4ccc35d4b17
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-077

> [!afirmacao] A-BRAIN-C-077 — resultado_benchmark
> Poda de Decaimento Cinético: 80% redução vs BBMC clássico (21 vs 112 steps em P₁₇)
> Evidência: [[research/evidencias/brain/C-077/evidencia.md]]
^A-BRAIN-C-077

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 19/mai

## Evidência registrada no legado

`bbmc_decaimento.cpp`, P₁₇ como benchmark

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-078/evidencia.md

---
id: EVD-A-BRAIN-C-078
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-078/evidencia.md#^A-BRAIN-C-078]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-078
legado_status: CONFIRMED
legado_claim_sha256: bb07af0d7c174ae4781eea8c13a8d96908c4b7722c4d32651dbfe5838403c73e
legado_evidencia_sha256: 985d90bc95c232c7a5485bee24e889a863157fc5f635dbd17a2533ea5ef84948
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-078

> [!afirmacao] A-BRAIN-C-078 — resultado_computacional
> 7 padrões universais na transição Paley→K_m: P1(1 swap quebra ω)..P7(ω₀∝ln(p))
> Evidência: [[research/evidencias/brain/C-078/evidencia.md]]
^A-BRAIN-C-078

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 22/mai

## Evidência registrada no legado

`pattern_search.js`, 5 primos (P₁₃..P₄₁)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-079/evidencia.md

---
id: EVD-A-BRAIN-C-079
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-079/evidencia.md#^A-BRAIN-C-079]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-079
legado_status: CONFIRMED
legado_claim_sha256: c230460ccfed58c50ef13bc8a1ac882f32ee85bf93879732c72def1769226def
legado_evidencia_sha256: a736730f6ce5dfef6223b52d7d710db0f9ada32758453881aec9260adc75f5c1
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-079

> [!afirmacao] A-BRAIN-C-079 — resultado_computacional
> Lei dimensional: amplificação R_k = 2^{k(k-2)/2} (expoente quadrático em k)
> Evidência: [[research/evidencias/brain/C-079/evidencia.md]]
^A-BRAIN-C-079

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 22/mai

## Evidência registrada no legado

`dimensional_law.js`, k=2..6, P₅ resolvido R₃→2√2 (78 primos, erro<0.2%)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-080/evidencia.md

---
id: EVD-A-BRAIN-C-080
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-080/evidencia.md#^A-BRAIN-C-080]]"
tipo_enunciado: identidade
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-080
legado_status: CONFIRMED
legado_claim_sha256: daba43fa1ec9f021cc52f7e088a6985e5401f2c64563cc0bfb64c0efb3676c3d
legado_evidencia_sha256: a4cda3e659e737ac354a20cb57253285a2b34a367f11a17bfd31108a002f6605
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-080

> [!afirmacao] A-BRAIN-C-080 — identidade
> Fórmula de atualização incremental: C(G±e) = C(G) ± t²·C(G[N(u)∩N(v)]), O(p³)/swap
> Evidência: [[research/evidencias/brain/C-080/evidencia.md]]
^A-BRAIN-C-080

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 22/mai

## Evidência registrada no legado

`clique_poly_update.js`, 10 swaps verificados, 749× vs brute force em P₇₃

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-081/evidencia.md

---
id: EVD-A-BRAIN-C-081
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-31
alvo: "[[research/evidencias/brain/C-081/evidencia.md#^A-BRAIN-C-081]]"
tipo_enunciado: estimativa
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-081
legado_status: CONFIRMED
legado_claim_sha256: 7ae33aa388ec703dd6b8a65235f3c41560ca2b1e5dec6bafd3b033c77c3e8db4
legado_evidencia_sha256: 29ee5a2727dec1a51c00f1bed290701e20f246bff38cd01846bf125a91ee64aa
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-081

> [!afirmacao] A-BRAIN-C-081 — estimativa
> Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)
> Evidência: [[research/evidencias/brain/C-081/evidencia.md]]
^A-BRAIN-C-081

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 24/mai

## Evidência registrada no legado

`complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

⚠️ **O número transcrito não regenera.** `complexity_analysis.js` usa 8 primos e mede tempo de swap, não a razão `ω₀/ln p`; o 1.17 é a média exata dos **5** primos de `pattern_search.js` (evidência de C-078), valor 1.1741. Sobre a amostra declarada (95 primos, p≤1201) a medição exata dá **1.5512**, com deriva 1.4123 → 1.6872 e ω(P₁₂₀₁)=13. O rótulo `ω = O(log p)` é falso por citação (Graham–Ringrose, via ω ≥ n(p)). Fonte: [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]. **Retratação não executada** — pendente do rito de `AGENTS.md §2.5` por [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]].

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-082/evidencia.md

---
id: EVD-A-BRAIN-C-082
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-082/evidencia.md#^A-BRAIN-C-082]]"
tipo_enunciado: identidade
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-082
legado_status: CONFIRMED
legado_claim_sha256: 56b64d71e9b81dd44b91aebdb855e46040254410ec83b7c8b2e40b3dff56819c
legado_evidencia_sha256: b29c67174f6bb8534fa52526bd6638ed21aef9487c13645b8be7a416f8248aba
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-082

> [!afirmacao] A-BRAIN-C-082 — identidade
> Identidade da Variância de Extensão Multiescala: excess_k = M_k/(M_k-1)·(1+C_V(M_{k+1})²) - |Cand_k|/(M_k-1)(ω-k-2)
> Evidência: [[research/evidencias/brain/C-082/evidencia.md]]
^A-BRAIN-C-082

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`src/e2e_excess_multiscale.js`, erro absoluto < 1e-15 para 5 primos em todas as escalas

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-084/evidencia.md

---
id: EVD-A-BRAIN-C-084
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-084/evidencia.md#^A-BRAIN-C-084]]"
tipo_enunciado: tese_argumentativa
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
legado_id: C-084
legado_status: CONFIRMED
legado_claim_sha256: 58c452528a689b587773c1062f75d8f07468d11b93f418b9cd03bf384ad5c742
legado_evidencia_sha256: 0e222a11685e44453963acd33c3f92e4a9c63bfd2afa564f80dbc3a9bc69a287
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-084

> [!afirmacao] A-BRAIN-C-084 — tese_argumentativa
> Cancelamento de Fase Aleatória (RPC) em somas de Legendre para termos cruzados (U₁≠U₂)
> Evidência: [[research/evidencias/brain/C-084/evidencia.md]]
^A-BRAIN-C-084

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`docs/ANALISE_TEORICA_SOMA_M1.md`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-085/evidencia.md

---
id: EVD-A-BRAIN-C-085
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-085/evidencia.md#^A-BRAIN-C-085]]"
tipo_enunciado: estimativa
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-085
legado_status: CONFIRMED
legado_claim_sha256: bb5c1e48a7eb828871247917e81ee795452428718a065a68fd64e854ad53bed8
legado_evidencia_sha256: bbeddc69d7a3639981f3cd83e4cf26c318adc0082428637f6cccd60276732837
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-085

> [!afirmacao] A-BRAIN-C-085 — estimativa
> Varredura empírica de excesso corrigida até p=2381 (excess_0 ≈ 1.15, fit excess_0 ≈ 0.53 + 0.09ω)
> Evidência: [[research/evidencias/brain/C-085/evidencia.md]]
^A-BRAIN-C-085

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`src/e2d_excess_huge_primes.js`, BK com poda corrigida

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-086/evidencia.md

---
id: EVD-A-BRAIN-C-086
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-086/evidencia.md#^A-BRAIN-C-086]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-086
legado_status: CONFIRMED
legado_claim_sha256: ba8e0a11a26d7e0759c816834f27c39c1b3113c9436bb54d45404e96a2be9f0a
legado_evidencia_sha256: 14eef8ecea8d5306f04377ff7035acdb70290acc0e28b62b92c012c2b172e1bc
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-086

> [!afirmacao] A-BRAIN-C-086 — resultado_computacional
> SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL
> Evidência: [[research/evidencias/brain/C-086/evidencia.md]]
^A-BRAIN-C-086

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`src/r3_10_sat_fwl.py`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-087/evidencia.md

---
id: EVD-A-BRAIN-C-087
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-087/evidencia.md#^A-BRAIN-C-087]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-087
legado_status: CONFIRMED
legado_claim_sha256: 7d872df0146eae6dc83fc2f6b0b731ff5cef288adefdfc9263976a510b54ae7b
legado_evidencia_sha256: 4b811e5214c9996335189f62aa28fab76d14034a02e688d743af0cc24d6f3592
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-087

> [!afirmacao] A-BRAIN-C-087 — resultado_computacional
> Geração Construtiva de Grafos Não-Isomorfínicos via Havel-Hakimi (N=5, 34 órbitas em 34 passos)
> Evidência: [[research/evidencias/brain/C-087/evidencia.md]]
^A-BRAIN-C-087

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`generate_constructive.py`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-088/evidencia.md

---
id: EVD-A-BRAIN-C-088
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-088/evidencia.md#^A-BRAIN-C-088]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-088
legado_status: CONFIRMED
legado_claim_sha256: b058313557e7b16ba1c9d51e6fee1b86c412b7fd7aa83bf6fc6a7d1fb9284904
legado_evidencia_sha256: 273314298467fb04eb25f641c3fe7a5c05215601311de1e8bbe3e2a843954af4
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-088

> [!afirmacao] A-BRAIN-C-088 — resultado_computacional
> Invariante Local e Hash Perfeito por Primos (M ≤ 8, colisão zero para 12.346 classes)
> Evidência: [[research/evidencias/brain/C-088/evidencia.md]]
^A-BRAIN-C-088

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`perfect_hash.py`, `perfect_hash_m8.py`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-089/evidencia.md

---
id: EVD-A-BRAIN-C-089
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-089/evidencia.md#^A-BRAIN-C-089]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-089
legado_status: CONFIRMED
legado_claim_sha256: 877040762023d09331a900f70319d51b238c90d8f20fbd478dca09152fc3f69a
legado_evidencia_sha256: a3dfac57f99df43da3dec5e6e09fa477eabb648e81f75bea5f9e7385b2532a4c
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-089

> [!afirmacao] A-BRAIN-C-089 — resultado_computacional
> Weisfeiler-Lehman Fractal (FWL) com Egonet M=8 resolve isomorfismo para M=9 em T=3 passos
> Evidência: [[research/evidencias/brain/C-089/evidencia.md]]
^A-BRAIN-C-089

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`fractal_wl_m8.py`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-090/evidencia.md

---
id: EVD-A-BRAIN-C-090
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-090/evidencia.md#^A-BRAIN-C-090]]"
tipo_enunciado: reproducao_resultado_conhecido
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: conhecida
modo_sustentacao:
  - evidencia_computacional
  - argumento_teorico
legado_id: C-090
legado_status: CONFIRMED
legado_claim_sha256: 84a07d9a878a3a2d63a04508237775b8b4ba08a80af30a74617a138050e6cce3
legado_evidencia_sha256: 2fbb1a9fade8e5af03d727e92750541a1cdcbe717669174a7edee4445fdaae18
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-090

> [!afirmacao] A-BRAIN-C-090 — reproducao_resultado_conhecido
> Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado $x^{-1/4}$
> Evidência: [[research/evidencias/brain/C-090/evidencia.md]]
^A-BRAIN-C-090

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 30/mai

## Evidência registrada no legado

`generate_plots.py`. **Tipo: verificação numérica** (freq. γ/2 preditas a priori pela estrutura ζ(s)/ζ(2s) = fórmula de Weil), **não teorema novo**. Risco de artefato baixo (freq. não-ajustadas). Promovido a R3 como verificação (auditoria P-012)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-091/evidencia.md

---
id: EVD-A-BRAIN-C-091
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-091/evidencia.md#^A-BRAIN-C-091]]"
tipo_enunciado: identidade
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - evidencia_computacional
legado_id: C-091
legado_status: CONFIRMED
legado_claim_sha256: d71ea8cca40543f4abe6bd0cfd821d4cee8e846658671b8e8b13e4e7411a00fa
legado_evidencia_sha256: c596e03ab12fcf1c3ccd04e0990107c24d7ab62f938346347caa67042248ba96
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-091

> [!afirmacao] A-BRAIN-C-091 — identidade
> Fatoração Bipartida do Coeficiente Binomial Central $\binom{2n}{n} = A_n B_n$; ruído exato $C = \tfrac12+\eta(\tfrac12) = (1-\sqrt2)\zeta(\tfrac12) = 1.1048986$
> Evidência: [[research/evidencias/brain/C-091/evidencia.md]]
^A-BRAIN-C-091

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 30/mai

## Evidência registrada no legado

`06_central_binomial_factorization.py`. Constante **exata (analítica)**. ⚠️ Numérica $\ln A_n/\sqrt{2n}\approx 1.14$ (n≤3M) converge **devagar** — extrapolação 1/ln bracketa 1.1049 (lab `p007_lei_parabolica_r3`); confirmação numérica só a ~4%. Reconciliado com P-007 (mesma quantidade)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-095/evidencia.md

---
id: EVD-A-BRAIN-C-095
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-095/evidencia.md#^A-BRAIN-C-095]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
  - referencia_primaria
legado_id: C-095
legado_status: CONFIRMED
legado_claim_sha256: bbbc22f833ad29cebebdd9d3d2cdc56f8c783195a057fa9efcd487a8e3f50b7f
legado_evidencia_sha256: 034be1e3ddb240b0e6960f27047aab05135eb07faa7901cc65c4ce770baf3463
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-095

> [!afirmacao] A-BRAIN-C-095 — resultado_computacional
> Completude de 𝒫₂ para n≤8: verificação exaustiva de 12.346 grafos, 76.208.835 pares, colisões=0 (OEIS A000088 ✓)
> Evidência: [[research/evidencias/brain/C-095/evidencia.md]]
^A-BRAIN-C-095

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`proof_phase1_n8.py`, `proof_phase1_exhaustive.py`, `TEOREMA_COMPLETUDE.md` §3

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-096/evidencia.md

---
id: EVD-A-BRAIN-C-096
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-096/evidencia.md#^A-BRAIN-C-096]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-096
legado_status: CONFIRMED
legado_claim_sha256: 44547f7fa85baa744d8a496e42ed23983e3b2859c2ce0081319186cc5161a36b
legado_evidencia_sha256: fe9159b33a41adc001da832bde0f4e05a194c94f525b24c13a5aa3203d3c39ae
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-096

> [!afirmacao] A-BRAIN-C-096 — resultado_computacional
> FWL supera barreira 1-WL: distingue Rook L₂(4) de Shrikhande SRG(16,6,2,2) com egonet-5 e egonet-8
> Evidência: [[research/evidencias/brain/C-096/evidencia.md]]
^A-BRAIN-C-096

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`test_srg.py`, `TEOREMA_COMPLETUDE.md` §8

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-097/evidencia.md

---
id: EVD-A-BRAIN-C-097
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-21
alvo: "[[research/evidencias/brain/C-097/evidencia.md#^A-BRAIN-C-097]]"
tipo_enunciado: equivalencia
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - evidencia_computacional
legado_id: C-097
legado_status: CONFIRMED
legado_claim_sha256: 07a47bf5397a9b0907e3ba6745a956aa667c9caf23454591fdf538c2c42e2aa4
legado_evidencia_sha256: fb4e42560506bae5213887bfbbd22c856bd48fafb24c3463251c5b6f2565a6c4
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY.md]]'
---

# Dossiê preparado — C-097

> [!afirmacao] A-BRAIN-C-097 — tese_argumentativa
> Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ)
> Evidência: [[research/evidencias/brain/C-097/evidencia.md]]
^A-BRAIN-C-097

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`TEOREMA_COMPLETUDE.md` §6 (Teorema 2, Equivalência com A²) e §7 (Teorema 3, Hierarquia de Completude)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY.md]]. SHA-256 do arquivo: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.

## Divisão de 2026-08-21 — a barreira espectral saiu para C-112

O enunciado legado empacotava dois enunciados sob um `+`: esta equivalência e a barreira
espectral para SRGs cospectrais. `RC-C-097` achado 1 (`bloqueante`) media que um único status
não decide dois enunciados. O passo 1 do menor conserto foi executado — verificar em §6/§8 se
a barreira é corolário ou resultado próprio — e deu **resultado próprio**, por três medições
no `TEOREMA_COMPLETUDE.md`:

1. está rotulada **Teorema 4**, num documento que reserva "Corolário" para a §5 (Corolários 1,
   2 e 3): o autor distingue os dois e escolheu teorema;
2. a prova acrescenta um ingrediente que a equivalência não contém — o fechamento em dimensão
   3 da álgebra `span{I, A, J−I−A}` do SRG;
3. carrega hipótese própria e mais estreita (SRGs cospectrais de mesmos parâmetros).

Logo o passo 2 se aplicou: `C-097` fica com a equivalência (`equivalencia`), e a barreira
recebeu ID novo, **`C-112`** (`no_go`), com `depende_de: C-097`.

**Consequências declaradas, e o que não foi feito:**

- `tipo_enunciado` deixou de ser `tese_argumentativa`. O achado 3 (`menor`) do parecer
  registra que essa classificação era paliativo — o único tipo que acomodava dois enunciados;
- `rigor` **não** foi mexido e continua `R2`. O achado 2 (`maior`) pede que cada metade receba
  o rigor que a sua própria evidência sustenta, e atribuir rigor é do revisor-integrador na
  migração, não deste ato;
- **`C-112` ainda não tem dossiê preparado.** `migrar.js prepare-claim` aborta com `ENOENT`
  desde a renomeação de `obsidian/` para `legacy/` — registrado em `OP-317`. Preparar o dossiê
  à mão seria fabricar artefato de migração, e não foi feito;
- `algebraic_hierarchy.py`, citado pela evidência legada desde maio, **não existe neste
  repositório** (`AUD-REGISTRY-79` §3; reconferido em 21/ago). Saiu da célula por isso, e o
  que sustenta a equivalência são as seções do `TEOREMA_COMPLETUDE.md`.

## research/evidencias/brain/C-098/evidencia.md

---
id: EVD-A-BRAIN-C-098
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-098/evidencia.md#^A-BRAIN-C-098]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
  - referencia_primaria
legado_id: C-098
legado_status: CONFIRMED
legado_claim_sha256: cf5327009ffa2cd78405cb4ed8c628049abdba9a63a977e1f0ed127eb734a903
legado_evidencia_sha256: 4051dce1b2284ff08eb49216d1a8b2ce80735e4a58eec76a5c86d7c1a092d2a3
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-098

> [!afirmacao] A-BRAIN-C-098 — resultado_computacional
> 𝒫₃ completo para n≤10: 12.005.168 grafos (OEIS A000088 ✓), colisões=0, 2.56h
> Evidência: [[research/evidencias/brain/C-098/evidencia.md]]
^A-BRAIN-C-098

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`find_cubic_threshold.py`, `verify_fast.py`, `TEOREMA_COMPLETUDE.md` §7

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-099/evidencia.md

---
id: EVD-A-BRAIN-C-099
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-099/evidencia.md#^A-BRAIN-C-099]]"
tipo_enunciado: resultado_computacional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-099
legado_status: CONFIRMED
legado_claim_sha256: 6691d710c93c9f89c816e0eff64dfe7b7e9bae9f23756b4a7c2b4a70ccbe297b
legado_evidencia_sha256: a180982ca8e7ceae95a41ebbbe1d51d058114b6074bfc79523cd49d452d0aefa
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-099

> [!afirmacao] A-BRAIN-C-099 — resultado_computacional
> Limiar n*₃=11: 𝒫₃ falha em 16 pares cospectrais (todos resolvidos por 𝒫₄); 1.018.997.864 grafos verificados em 84min
> Evidência: [[research/evidencias/brain/C-099/evidencia.md]]
^A-BRAIN-C-099

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

geng + `verify_fast.py` (C nativo), `TEOREMA_COMPLETUDE.md` §7

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-100/evidencia.md

---
id: EVD-A-BRAIN-C-100
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-100/evidencia.md#^A-BRAIN-C-100]]"
tipo_enunciado: limite
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-100
legado_status: CONFIRMED
legado_claim_sha256: 17f73219d1d2fd8d1498918b3cc50f22c937a9512496e9a1f8572cc8d39d0bff
legado_evidencia_sha256: 78fc71ea80d5a43f22d7f9062fc70f6ddd6f9711ba1374315950fc7f1ee25513
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-100

> [!afirmacao] A-BRAIN-C-100 — limite
> Limite espectral da coprimalidade: λ₁(A_N)/N → C_spec ≈ **0.67846226** (produto de Euler); autovetor principal **multiplicativo** sobre radicais, pesos w_p = raiz⁺ de w²+(p−1)w−(p−1)=0
> Evidência: [[research/evidencias/brain/C-100/evidencia.md]]
^A-BRAIN-C-100

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 16/jul

## Evidência registrada no legado

`20_coprime_eigenvector_weights.py`; verificação independente (8 casas). Contexto: grafo de coprimalidade (Erdős 1962) — **distinto** de Banerjee arXiv 2506.10583 (espectro finito). Originalidade não-verificada exaustivamente (§17); R4 formal aguarda truncagem N→∞ (Preprint 1 §3.1)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-101/evidencia.md

---
id: EVD-A-BRAIN-C-101
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-101/evidencia.md#^A-BRAIN-C-101]]"
tipo_enunciado: identidade
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
  - argumento_teorico
legado_id: C-101
legado_status: CONFIRMED
legado_claim_sha256: 8d3cc66ed133caf3a0c52496e1367d825aefc5be753a3c2446b3e9a2a01b8cd4
legado_evidencia_sha256: 599eeae0965dc14bf81b6fa1bcc5fbe19cee02baee89f6cd96679ed8a17684da
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-101

> [!afirmacao] A-BRAIN-C-101 — identidade
> Estruturação Espectral: λ_S/N → P_S = ∏_p(1−(1−u_p)/p), sinal (−1)^\|S\|. Identidades por-primo f_p+g_p=1−1/p, f_p·g_p=−(p−1)/p² ⟹ traço→0 e energia→∏(1−1/p²)=**6/π²** (exatas)
> Evidência: [[research/evidencias/brain/C-101/evidencia.md]]
^A-BRAIN-C-101

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 16/jul

## Evidência registrada no legado

`22_coprime_spectral_structuring.py`; energia=6/π² confirmada (8 casas). R3 numérico; R4 aguarda truncagem

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-105/evidencia.md

---
id: EVD-A-BRAIN-C-105
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-105/evidencia.md#^A-BRAIN-C-105]]"
tipo_enunciado: limite
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-105
legado_status: CONFIRMED
legado_claim_sha256: 4d1e5cb6a4c755667691ea1c353c6016acb96dcab87602bbab2859ee41d58bd4
legado_evidencia_sha256: 692edf6a2e7177f378285d313b1055de560304f9bd26e88f028ed1a175ddb708
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-105

> [!afirmacao] A-BRAIN-C-105 — limite
> Limite analítico do gap espectral: Δ_N/N → C_spec − P_{2,3} = **0.60902335** (≠ 6/π²=0.6079271), resolvendo a "conjectura de tamanho finito"
> Evidência: [[research/evidencias/brain/C-105/evidencia.md]]
^A-BRAIN-C-105

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 16/jul

## Evidência registrada no legado

Verif. independente. **Correção P-005:** valor era 0.60902864 (P_{2,3} truncado) → recomputado em alta precisão

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-106/evidencia.md

---
id: EVD-A-BRAIN-C-106
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-106/evidencia.md#^A-BRAIN-C-106]]"
tipo_enunciado: reproducao_resultado_conhecido
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: conhecida
modo_sustentacao:
  - evidencia_computacional
  - referencia_primaria
legado_id: C-106
legado_status: CONFIRMED
legado_claim_sha256: 02c8ba3736e399524be8d92275a01328da7a858c64b006269dd14b5de1273ea6
legado_evidencia_sha256: da52e68aae5b98d3be68400636172e5874bf4442c0240101815f6db712e321b8
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-106

> [!afirmacao] A-BRAIN-C-106 — reproducao_resultado_conhecido
> Assinatura CM de Hecke/Eisenstein para y²=x³+7 (secp256k1, d=−3, Z[ω]): p≡2 mod 3 ⟹ a_p=0; p≡1 mod 3 (split) ⟹ 4p−a_p²=3b², com a_p=−2Re(π̄·χ₆(4D)) e primário π≡2 mod 3. Má redução: {2,3,7}
> Evidência: [[research/evidencias/brain/C-106/evidencia.md]]
^A-BRAIN-C-106

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 16/jul

## Evidência registrada no legado

Contagem direta p≤3000: inertes **221/221**, split **206/206**, 0 violações (verif. independente). Teorema clássico (Deuring; Ireland–Rosen cap.18) — reivindicação é só a **verificação computacional** p/ secp256k1. *ID reatribuído: proposta pedia C-075 (ocupado por c₅ Paley)*

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-107/evidencia.md

---
id: EVD-A-BRAIN-C-107
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-107/evidencia.md#^A-BRAIN-C-107]]"
tipo_enunciado: metodo
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-107
legado_status: CONFIRMED
legado_claim_sha256: 7656c2a03c50c6798ee8db71dfb85fcc7d90ad915686a5161a1dee3646eb3482
legado_evidencia_sha256: a07570382d684f814cfa5e13c53bccbf5dccb2b208a5f696f911d3b61a4ab8e2
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-107

> [!afirmacao] A-BRAIN-C-107 — metodo
> Engine algébrica do resíduo sêxtuplo: computa a_p via Z[ω] sem contagem de pontos
> Evidência: [[research/evidencias/brain/C-107/evidencia.md]]
^A-BRAIN-C-107

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 16/jul

## Evidência registrada no legado

Motor por trás de C-106; correção herdada da verificação de C-106. Medido: 455M primos em 389s (~60×). ⚠️ **figura de speedup pendente de protocolo §20** (ambiente/flags/baseline). Habilita M₂ >10¹² e Sato-Tate CM em escala

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-108/evidencia.md

---
id: EVD-A-BRAIN-C-108
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
alvo: "[[research/evidencias/brain/C-108/evidencia.md#^A-BRAIN-C-108]]"
tipo_enunciado: resultado_negativo
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
  - argumento_teorico
legado_id: C-108
legado_status: CONFIRMED
legado_claim_sha256: 273f40e8928283b1708226395c0226d11bf6da80b0ac7f7d25e409f349046ed2
legado_evidencia_sha256: 83162d7b27c03d11a7fe3fcf2536df3b173da79b49b82b94fb082166c5649785
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-108

> [!afirmacao] A-BRAIN-C-108 — resultado_negativo
> **Muro R-09 (obstrução, resultado negativo):** o estimador $S(X)=\sum_{p\le X}a_p/\sqrt p$ para M₂ de $L(E,s)$ mede a **variância trivial diagonal** $\sum a_p^2/p\sim X/\ln X$ (Sato-Tate), que é **invariante à ordem**; logo $\|S(X)\|\sim\sqrt{X/\ln X}$ força $\theta\to0.5^-$ (medido ≈0.44) **com ou sem GRH**. O termômetro M₂ **não transfere** de ζ para $L(E,s)$ sem subtrair o termo diagonal
> Evidência: [[research/evidencias/brain/C-108/evidencia.md]]
^A-BRAIN-C-108

## Estado legado

- Status: CONFIRMED
- Escopo: F-02
- Data: 20/jul

## Evidência registrada no legado

`labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`: $E(X)=\sum a_p^2/p \to \pi(X)$ — média de $a_p^2/p \to 1$, o 2º momento de Sato-Tate: medido $0.9415 \to 0.9976$ em 9 escalas até $X=10^6$ (78.495 primos). A razão $E/(X/\ln X)$ **não** é constante (1.084 → 1.107 em $5\cdot10^4$ → 1.082 em $10^6$): a estabilidade aparente em $[2\cdot10^3, 2\cdot10^4]$ é cancelamento de dois drifts opostos, com $\pi(X)/(X/\ln X)$ caindo de 1.1515 a 1.0845. Invariância à ordem confirmada por shuffle (§27). Verificado (não suposto por analogia) a pedido do Guilherme. **Encerra P-009 Claim 2** (pedia "C-076", ID ocupado) como obstrução citável — ⛔ **NÃO é evidência de GRH**. Explica R-09/R-10. Base da §3.1 do paper 10

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-109/evidencia.md

---
id: EVD-A-BRAIN-C-109
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-109/evidencia.md#^A-BRAIN-C-109]]"
tipo_enunciado: teorema
estado_epistemico: confirmado_no_escopo
rigor: R4
originalidade: conhecida
modo_sustentacao:
  - demonstracao_formal
  - evidencia_computacional
legado_id: C-109
legado_status: CONFIRMED
legado_claim_sha256: cac90cea338f2760b3933edbfb96ebb9095dc16252778474103c34dc3f417df3
legado_evidencia_sha256: 62b3bd979bd2c03ddf9ad2eb20ec30c0cb951fbef6a917b9e1b1861c9ecce3b8
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-109

> [!afirmacao] A-BRAIN-C-109 — teorema
> **Teorema — No-Go de Parseval (R4; ⚠️ resultado CONHECIDO — ver evidência).** Para $q$ fixo e $V_q(x)=\sum^*_a\|\psi(x;q,a)-x/\varphi(q)\|^2$ vale a identidade **exata** $V_q=\frac{(\Delta-\delta_q)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\ne\chi_0}\|\psi(x,\chi)\|^2$. Logo $V_q\ll x\log^Bx \iff$ **RH ∧ GRH(mod q)** — estritamente mais forte que RH. Como a base resíduos↔caracteres é **unitária**, nenhuma reorganização primorial/CRT reduz $V_q$: $\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$ é **forçado**, não coincidência
> Evidência: [[research/evidencias/brain/C-109/evidencia.md]]
^A-BRAIN-C-109

## Estado legado

- Status: CONFIRMED
- Escopo: F-04
- Data: 20/jul

## Evidência registrada no legado

Prova completa: `artigos/10_rh_primorial_obstructions/theorem1_proof.md` (Plancherel em $(\mathbb Z/q\mathbb Z)^*$; Cor. 1 von Koch, Cor. 2 equivalência, Cor. 3 unitariedade). Validação `exp04_parseval_identity.js`: erro relativo <1e-9 em $q=30/210/2310$; a fração de $V_q$ no termo $\chi_0$ (único que vê RH) **colapsa** 6.98%→0.325%→**0.016%** — é GRH disfarçada. ⚠️ **REBAIXADO no mesmo dia por varredura de literatura** (`artigos/10_.../literatura_17.md`): o objeto é a **variância de Hooley**, e tanto a identidade quanto a consequência são **publicadas** — Fiorilli–Martin, *Disproving Hooley's Conjecture* (arXiv 2008.05837) enunciam a mesma identidade como *"Parseval's identity"* (p. 2) e provam "upper bound ⟹ GRH" como **passo de rotina do §2**, observando que funciona bem para módulo fixo. Logo **C-109 NÃO é contribuição original**: vale como **verificação/reconstrução independente** (prova completa + validação numérica) e como diagnóstico interno que fecha a rota primorial. Sabe-se ainda mais: F–M Thm 1.2 dá, incondicionalmente, $G(x;q)=\Omega(x(\log_3x)^2)$ para todo $q$ fixo

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-110/evidencia.md

---
id: EVD-A-BRAIN-C-110
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-110/evidencia.md#^A-BRAIN-C-110]]"
tipo_enunciado: resultado_negativo
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-110
legado_status: CONFIRMED
legado_claim_sha256: 73c9b4880413b75f8b3f02c4946cb27a6c0f24b96b8665dafc425c5e134ad9d7
legado_evidencia_sha256: 2102fc45880c13a09858b662f2ae87c36415999e515559bea00288b453adb014
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-110

> [!afirmacao] A-BRAIN-C-110 — resultado_negativo
> **CUN Forte é FALSA** (resultado negativo): a hipótese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$ — necessária para o expoente $1/2$ exato via CUN — é refutada numericamente, com o gap **crescendo** em $k$
> Evidência: [[research/evidencias/brain/C-110/evidencia.md]]
^A-BRAIN-C-110

## Estado legado

- Status: CONFIRMED
- Escopo: F-04
- Data: 20/jul

## Evidência registrada no legado

Red team do próprio autor (P-014 §3): $k$=5: 1546 vs 64.8 (24×); $k$=6: 30300 vs 115.6 (262×); $k$=7: 722013 vs 185.5 (**3892×**). Refutação limpa (ordens de magnitude, não marginal). Consequência: a rota CUN simples **não** alcança $1/2$

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## research/evidencias/brain/C-111/evidencia.md

---
id: EVD-A-BRAIN-C-111
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
alvo: "[[research/evidencias/brain/C-111/evidencia.md#^A-BRAIN-C-111]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - demonstracao_formal
legado_id: C-111
legado_status: CONFIRMED
legado_claim_sha256: e74cc9afb5f24f60a973787ebc0bb28a7ab55b48fdae395e3447f4250c141f82
legado_evidencia_sha256: 2eb264df18aefca2842954db96f80c05ea5574dc238d12fb4071cf4689230729
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-111

> [!afirmacao] A-BRAIN-C-111 — afirmacao_condicional
> **Redução condicional BTT (R3, condicional).** Sob CUN ($\hat V\le k\ln k$) e C-003 ($C_k\le k\ln k$), para $q=P_k\#$ e $x\ge q^2$: $\max_{\chi\ne\chi_0}\|\psi(x,\chi)\|\le k\ln k\sqrt{\varphi(q)\,x}$; em particular $q\le x^{1/3}\Rightarrow \max\|\psi\|\le k\ln k\cdot x^{2/3}$
> Evidência: [[research/evidencias/brain/C-111/evidencia.md]]
^A-BRAIN-C-111

## Estado legado

- Status: CONFIRMED
- Escopo: F-04
- Data: 20/jul

## Evidência registrada no legado

Prova formal correta **sob as hipóteses** (P-014 §3–4). ⚠️ **Enunciado corrigido na enação:** a Tese original omitia o fator $\sqrt{\varphi(q)}$ (o que lhe daria força de GRH); o fator consta da própria prova e do §4 da proposta. **Escopo honesto:** CUN verificada in-regime ($x\ge q^2$) só para $k\le5$; $R(k)$ cresce 0.045→0.80 (margem evaporando), assintótico **em aberto**. Melhor que trivial $O(x)$, mais fraco que GRH. ⚠️ Por **C-109** a hipótese CUN carrega peso de GRH — **não é rota não-circular para RH**

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
