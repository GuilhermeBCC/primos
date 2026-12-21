---
id: bundle:63d79954-5177-475c-9075-43d072c33347:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:63d79954-5177-475c-9075-43d072c33347
---

# Contexto — T-189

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
atualizado_em: 2026-12-20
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

**O degrau 13 também cede (`T-331`, `OP-1096`).** Tarefa `bloqueada` de causa viva que `ATORES_ANTES_DE_ESCALAR`
(2) diretores distintos já receberam **sem fato novo** sai do degrau e fica nomeada em `recusadas`; a rodada segue
para os degraus de baixo. "Fato novo" é mudança na assinatura do bloqueio que a ferramenta grava em
`tentativas.jsonl` a cada visita a `bloqueada` (campo `bloqueio`: a OP do último bloqueio e o estado dela, as causas
anteriores ainda vivas e os pareceres bloqueantes abertos): quando ela muda, ou quando a tarefa anda, a tarefa volta
ao degrau. A visita anterior ao campo (linha sem `bloqueio`) não conta. A tarefa não ganha estado nem tarefa nova:
continua `bloqueada`, só deixa de ser servida a quem nada tem a decidir.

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

## research/ferramentas/despertar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.despertar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-12-20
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
const { ESTADOS_DE_VEREDITO, MONTAGEM_TTL_MS, PRIORIDADE_PADRAO, TERMINAL, diretorioLeaseVeredito, estadoDaOportunidade, listTasks, oportunidadeDoUltimoBloqueio, readEvents, readTask, transitionTask } = require("./tarefas");
const { bloqueios: pareceresBloqueantesPorAlvo, pareceresEm } = require("./revisao-critica");
// Z-045: `parseMarkdownFile` le o `ator` do parecer, para a ordem dizer quem o escreveu.
const { parseMarkdownFile } = require("./metadata");
const { planejar } = require("./planejar");
const { ler: lerLabs, semTarefaViva } = require("./labs");
const { lerOportunidades } = require("./planejar");
const { listar: listarZeladoria } = require("./zeladoria");
const { dataLocal } = require("./metadata");
const { resolverPapel } = require("./papeis");
const { acquireLease, isExpired, readLease, releaseLease } = require("./lease");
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
// antigo (Z-026); a consulta distingue os instantes quando ha registro git.
// A consulta agora vive em revisao-critica.js, compartilhada com tarefas.js (OP-583).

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

// Z-063 — a guarda de `DESPERTAR.md` secao 7, "uma rodada, uma ordem".
//
// A regra existia so como prosa. As tres leases deste arquivo sao chaveadas por TAREFA
// (claim, veredito) ou pela FILA (zeladoria); nenhuma e chaveada por ATOR, entao a segunda
// chamada do mesmo ator na mesma rodada recebia OUTRA ordem sem nenhum atrito. Medido em
// 2026-09-07, T-078: `agente-1` chamou `--reservar` tres vezes seguidas — a primeira gravou
// `contexto_pendente -> montando_contexto` (evento 000010) e as duas seguintes devolveram uma
// ordem DIFERENTE (`escalada_esgotamento`, que alocou `sub-agente-1-ab`). Nenhuma recusa,
// nenhum aviso, e nenhum rastro: `tentativas.jsonl` grava RECUSA, nao SERVICO.
//
// O caso que a medicao nao alcanca e o pior: leases por tarefa nao atrapalham quando a
// segunda chamada cai em OUTRA tarefa, entao o mesmo ator podia sair executor em T-A e
// julgador em T-B na mesma rodada — a fusao de papeis que a secao 7 diz que destroi a
// separacao de atores. Nao foi executado porque executa-lo seria cometer o defeito.
//
// Terceira vez que este repositorio ve o mesmo padrao: o nome do subator virou codigo em
// 2026-08-27 e a recusa critico-vs-integrador em 2026-08-19, as duas porque "a prosa nao
// segurava". Agrava aqui, porque o fluxo roda em agenda automatica: nao ha humano no laco
// para ler a prosa e intervir.
//
// A guarda NAO recusa a segunda chamada — devolve a MESMA ordem, identica. Recusar travaria
// um agente que reiniciou no meio da rodada; devolver a mesma deixa ele retomar e torna uma
// segunda ordem DISTINTA impossivel por construcao.
//
// TTL de 30 min, tirado do ledger e nao do gosto. Sobre os 1635 eventos com `ator`, agrupando
// os de `agente-1|2|3` em rodadas por corte de 30 min de silencio (488 rodadas): a duracao da
// rodada tem mediana 4,7 min e p95 27,7 min, enquanto o intervalo ENTRE rodadas consecutivas
// do mesmo ator tem p05 42,7 min. 30 min fica na separacao: cobre 95% das rodadas legitimas e
// expira antes da proxima chegar. Expirar nao rouba nada — so devolve, como a posse de
// `montando_contexto` ja faz.
const RODADA_TTL_MS = 1_800_000;

// Fica em `research/rodadas/<ator>/`, derivado de `root` como a lease de zeladoria: um root de
// teste isola a guarda dentro dele em vez de tocar a rodada viva do repositorio.
function diretorioDaRodada(root, ator) {
  return path.resolve(PROJECT_ROOT, root, "..", "rodadas", String(ator).replace(/[^A-Za-z0-9._-]/g, "_"));
}

const leaseDaRodada = (dir) => path.join(dir, "lease");

function lerOrdemDaRodada(dir) {
  try {
    return JSON.parse(fs.readFileSync(path.join(dir, "ordem.json"), "utf8"));
  } catch { return null; }
}

// Escrita direta, sem rename: acontece sempre sob a lease de rodada ja adquirida, portanto nao
// ha segundo escritor a excluir, e `lease.js` documenta em OP-561 que rename COM substituicao e
// justamente a operacao que o NTFS recusa em ~2% dos casos.
function gravarOrdemDaRodada(dir, registro) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "ordem.json"), `${JSON.stringify(registro, null, 2)}\n`, "utf8");
    return true;
  } catch { return false; }
}

const comoEncerrarRodada = (dir, token) => `node research/ferramentas/lease.js release --lease ${path.relative(PROJECT_ROOT, leaseDaRodada(dir)).split(path.sep).join("/")} --token ${token}`;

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
//
// T-331 (OP-1096): a visita a uma tarefa `bloqueada` grava tambem `bloqueio`, a ASSINATURA do que a
// prende no momento da ordem (`assinaturaDoBloqueio`). E o que deixa o freio da faixa de causa viva
// distinguir "visita sem efeito" de "o mundo mudou desde a ultima visita": as linhas antigas guardavam so
// `ator` e `estado`, e a OP de bloqueio nao deixava rastro. Campo extra e aditivo: leitor que o ignora
// (`atoresQueBateram`, `atoresBarrados`) le a mesma linha de antes.
function registrarTentativa(dir, ator, estado, extra = null) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(arquivoTentativas(dir), `${JSON.stringify({ ator, estado, ...(extra || {}) })}\n`, "utf8");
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

// T-331 (OP-1096): a assinatura do que prende uma tarefa `bloqueada`. Muda quando muda QUALQUER um dos
// quatro fatos que `causaDoBloqueio` le: a oportunidade do ultimo bloqueio, o estado dela, as causas
// anteriores ainda vivas (com o estado de cada uma) e os pareceres bloqueantes abertos. Estado de OP que
// anda (aberta -> aceita), OP nova num reescopo, causa anterior que fecha, parecer que abre ou fecha: todos
// sao fato novo, e a assinatura deixa de bater com a das visitas anteriores. Ordenada, para a ordem em que
// a ferramenta lista as causas nao fabricar mudanca.
function assinaturaDoBloqueio({ oportunidade, estado, anterioresVivas, pareceres }) {
  const vivas = (anterioresVivas || []).map((c) => `${c.id}:${c.estado || "?"}`).sort();
  const abertos = [...(pareceres || [])].sort();
  return `op=${oportunidade || "-"};estado=${estado || "-"};vivas=${vivas.join(",")};pareceres=${abertos.join(",")}`;
}
const assinaturaDaCausa = (causa) => assinaturaDoBloqueio({ oportunidade: causa.oportunidade, estado: causa.estado, anterioresVivas: causa.anteriores_vivas, pareceres: causa.pareceres_bloqueantes });
const assinaturaDaOrdem = (ordem) => assinaturaDoBloqueio({ oportunidade: ordem.oportunidade, estado: ordem.estado_da_oportunidade, anterioresVivas: ordem.causas_anteriores_vivas, pareceres: ordem.pareceres_bloqueantes });

// Atores distintos que receberam esta tarefa na visita corrente de `bloqueada` COM a assinatura dada.
// Linha sem `bloqueio` (anterior a T-331) nao conta: nao ha como saber o que prendia a tarefa naquela
// hora, e contar a linha como "mesma assinatura" apagaria a condicao de retorno que o freio promete.
function atoresQueBateramComAssinatura(dir, assinatura) {
  const atores = new Set();
  for (const t of tentativasDaVisitaCorrente(dir, "bloqueada")) if (!t.recusa && t.bloqueio === assinatura) atores.add(t.ator);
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
  // O dominio do alocador e o mesmo dominio de pais que a guarda consegue reconhecer.
  // Nomes fora dele nao sao identidades serviveis em --tarefa.
  if (typeof pai !== "string" || !/^[a-z0-9][a-z0-9-]*$/i.test(pai) || /^sub(?:-|$)/i.test(pai)) return null;
  const usados = subatoresConhecidos(root);
  for (let i = 0; ; i += 1) {
    const nome = `sub-${pai}-${sufixoDeIndice(i)}`;
    if (!usados.has(nome)) return nome;
  }
}

// T-202 (OP-767): a forma exata do nome que `nomearSubator` cunha — `sub-<pai>-<sufixo>`, com
// pai em [a-z0-9][a-z0-9-]* que nao e `sub` nem comeca por `sub-` (profundidade 1) e sufixo bijetivo de letras
// (`sufixoDeIndice`). A guarda de `--tarefa` de `despertar()` testava `^sub-agente-` e recusava
// todo subator de pai que nao se chama `agente-*`: medido em T-188, a escalada de
// `codex-ator-d` alocou `sub-codex-ator-d-a` e o despertar vinculado dele foi recusado antes de
// qualquer guarda de lease ou estado. Guarda e alocador passam a ler a mesma forma; ator comum
// (sem prefixo `sub-`) continua fora.
const RX_NOME_DE_SUBATOR = /^sub-(?!sub-)[a-z0-9][a-z0-9-]*-[a-z]+$/i;
function ehNomeDeSubator(ator) {
  return RX_NOME_DE_SUBATOR.test(String(ator || ""));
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

// DEC-008 §2 item 2 / T-174 E1: onde a frente e declarada. Formato minimo que o seletor le --
// front matter com `tarefa: T-NNN` e `lab: LAB-...`, mais campos livres que o seletor ignora
// (pergunta, evidencia, atores elegiveis: sao para leitura humana, nao para a maquina de
// selecao). Resolvido contra `root` pela MESMA convencao de `congelamentoPesquisaAtivo` logo
// abaixo -- subindo de `research/tarefas` para `research/` -- para que um root de teste isole
// a fixture sem tocar `research/governanca/` viva. So o dono escreve este arquivo (governanca
// protegida); esta funcao nunca cria nem edita, so le.
//
// Ausencia do arquivo e o comportamento anterior: nenhuma frente, nenhum aviso -- e o caso
// comum enquanto o piloto nao roda. Arquivo ILEGIVEL (front matter malformado, encoding
// quebrado) tambem vira "sem frente", mas com aviso em `console.error`: diferente da
// ausencia, um arquivo presente e quebrado e um erro de quem escreveu (so o dono), e
// silencia-lo esconderia esse erro do proximo `despertar`. Tarefa ausente ou mal-formada no
// front matter cai no mesmo "sem frente" silencioso -- o chamador confere existencia na raiz
// contra o inventario que ja tem em maos.
function frenteAdmitida(root) {
  const arquivo = path.join(path.dirname(path.resolve(PROJECT_ROOT, root)), "governanca", "piloto-frente-admitida.md");
  if (!fs.existsSync(arquivo)) return null;
  let metadata;
  try {
    ({ metadata } = parseMarkdownFile(arquivo));
  } catch (erro) {
    console.error(`[DESPERTAR] piloto-frente-admitida.md ilegivel, seguindo sem frente: ${erro.message}`);
    return null;
  }
  const tarefa = String(metadata?.tarefa || "").trim();
  if (!/^T-\d+$/.test(tarefa)) return null;
  const lab = metadata?.lab ? String(metadata.lab).trim() : null;
  return { tarefa, lab };
}

// E2 bullet 4 (T-174): rastro exato de rondas servidas a frente, para o DEC-008 §2 item 3 nao
// depender so da heuristica de `contar-rondas.js`. Vive DENTRO do diretorio da tarefa da
// frente -- nunca um arquivo fora dele, que e a restricao "nada de estado global" do item 1 e
// do criterio de morte 7 desta tarefa.
//
// T-201 (OP-761): a linha so e gravada quando a ordem da frente foi RESERVADA. Ate 2026-09-25
// ela era gravada em `servirEtapaDaFrente`, na SELECAO: `despertar` sem `--reservar` (consulta,
// sem transicao nem lease) e a reserva que perdia a corrida para outra agenda (OP-112,
// `excluirTarefas`) viravam ronda servida -- medido pelos testes T-201 M1 e M3 de
// frente-cientifica.test.js, que falham contra o codigo anterior. Agora a selecao so ANOTA o
// registro, fora do JSON da ordem, e `despertar` o grava depois do laco de reserva, se a ordem
// final e a mesma ordem da frente e nao traz `reserva_recusada`.
const pilotoPendente = new WeakMap();

function anotarPiloto(ordem, dir, registro) {
  pilotoPendente.set(ordem, { dir, registro });
}

function gravarPilotoSeReservada(ordem) {
  const pendente = ordem && !ordem.reserva_recusada ? pilotoPendente.get(ordem) : null;
  if (pendente) registrarPiloto(pendente.dir, pendente.registro);
}

function registrarPiloto(dir, registro) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(path.join(dir, "piloto.jsonl"), `${JSON.stringify({ ...registro, hora: new Date().toISOString() })}\n`, "utf8");
  } catch { /* telemetria: nunca deve impedir a ordem de sair */ }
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
// (`encerrada`), foi rejeitada (`recusada`) ou foi arquivada por obsolescencia (`arquivada`,
// T-327); `aberta`, `aceita`, `em_tarefa` e `sem_desfecho` ainda prendem, mesmo que so a primeira seja barrada pelo portao BLOQUEIO_AINDA_ABERTO de
// `tarefas.js` (OP-418). A leitura do estado e a de `oportunidadeDoUltimoBloqueio`, que
// `tarefas.js` ja exporta; a raiz e resolvida contra PROJECT_ROOT, a MESMA convencao de
// `congelamentoPesquisaAtivo` logo acima, para que o degrau nao tenha duas ideias de onde
// fica `research/oportunidades`.
//
// T-170 / `DEC-006`: `sem_desfecho` fica FORA deste conjunto, e a omissao aqui e decisao
// escrita, nao heranca. O conjunto responde "a causa do bloqueio caiu?", e uma OP
// `sem_desfecho` e, por definicao do rotulo, uma OP que NADA resolveu — a tarefa dela terminou
// e o problema continua de pe. Declarar o bloqueio caido por causa dela mandaria a tarefa
// reabrir para reencontrar o mesmo obstaculo, que e o defeito que `Z-036` (linhas abaixo)
// consertou para `aceita` e `em_tarefa`. O que MUDA em relacao a `em_tarefa` nao e a dureza do
// bloqueio: e a frase que o explica, em `porqueDaBloqueada` — la "tem tarefa a caminho ou em
// curso" seria falsa, e este estado ganha ramo proprio.
//
// T-327 / `DEC-016`: `arquivada` ENTRA neste conjunto, no mesmo lado de `recusada`, e a razao e a
// inversa da de `sem_desfecho`. `arquivada` afirma que o alvo ou a premissa da OP deixou de
// existir ou foi superada (`aceita -> arquivada`, ato do planejador com motivo escrito), e e
// terminal: nao ha aresta de volta. Uma tarefa que esperava a OP nao tem mais o que esperar, e a
// frase de `porqueDaBloqueada` para a causa caida ("reabrir ... ou cancelar/decompor se a premissa
// mudou") e exatamente o que o diretor decide. `arquivada` fora deste conjunto prenderia a tarefa
// em `bloqueada` por uma OP que ninguem vai resolver: o portao BLOQUEIO_AINDA_ABERTO nao a barra
// (so barra `aberta`), mas o degrau a serviria como bloqueio vivo para sempre.
const ESTADOS_DE_BLOQUEIO_CAIDO = new Set(["encerrada", "recusada", "arquivada"]);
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
  // T-170: ramo proprio, e a razao e uma frase falsa. Sem ele, `sem_desfecho` caia no `return`
  // final e a ordem dizia "nao foi localizada em research/oportunidades" — a OP esta la e foi
  // lida. Reusar o ramo de `aceita`/`em_tarefa` seria pior ainda: diria "tem tarefa a caminho
  // ou em curso" sobre a oportunidade cujo rotulo AFIRMA que a tarefa terminou e nada resolveu.
  // O bloqueio continua vivo (o estado esta fora de ESTADOS_DE_BLOQUEIO_CAIDO, de proposito) e
  // o que muda e o ato que falta: nao ha ninguem trabalhando nisto para esperar.
  if (causa.estado === "sem_desfecho") return `${op} esta sem_desfecho: a tarefa derivada dela ja terminou e NADA a resolveu, entao a causa deste bloqueio continua de pe e nao ha tarefa a caminho para esperar. O portao BLOQUEIO_AINDA_ABERTO so barra OP 'aberta', entao a saida para contexto_pendente nao exige --superar-bloqueio — mas reabrir sem tratar ${op} reencontra o mesmo obstaculo. O ato que falta e sobre ${op}: refazer (triar de novo com estado 'aberta'), encerrar apontando o que a resolveu, ou recusar com motivo`;
  return `${op} nao foi localizada em research/oportunidades (estado ${causa.estado === null ? "desconhecido" : `'${causa.estado}'`}): trate como bloqueio vigente — decompor ou reescopar; se a OP existir e estiver aberta, sair exige --superar-bloqueio true`;
}

// Z-056: o freio de Z-042 tira o parecer da faixa 7 depois de ATORES_ANTES_DE_ESCALAR atores sem
// transicao — e a faixa 7 e a UNICA que serve parecer bloqueante ao `revisor-critico`, o unico
// papel autorizado a fecha-lo. Medido em `RC-T-159` (2026-09-06): `agente-3` e `agente-1` na visita
// corrente de `bloqueada`, contador = 2, e nenhum critico voltaria a receber o parecer — enquanto
// ele continua `aberta` e continua bloqueando.
//
// A tarefa NAO fica orfa: a faixa 13 a serve ao `diretor`. O defeito e outro, e e circularidade —
// o menu do diretor (decompor, reescopar, `--superar-bloqueio`) nao contem fechar parecer, e
// `DESPERTAR.md` §4 diz-lhe explicitamente que fechar "nao e ato seu". O unico papel que pode
// fechar deixou de ser servido, e o papel que e servido foi mandado nao fechar.
//
// O conserto e ROTEAR em vez de silenciar (forma (a) do item, a menor): a faixa 13 passa a DIZER
// ao diretor que o parecer ficou sem critico elegivel, quem bateu, e que mover a tarefa para fora
// de `bloqueada` zera `tentativasDaVisitaCorrente` e devolve o parecer ao alcance de um critico.
// Nenhuma aresta nova e nenhum estado novo: dois campos na ordem e uma frase no `porque`.
//
// O freio e propriedade da TAREFA, nao do ator que acorda: `atoresQueBateram` conta a visita
// corrente inteira, entao a leitura aqui e a mesma que `pareceresQueTravam` faz na faixa 7. A
// recusa por execucao propria e por-ator e nao entra nisto — ela nao esfomeia ninguem.
// T-331 (OP-1096): o freio da faixa 13 (bloqueada de causa VIVA). A faixa 13 serve `bloqueadas[0]` a todo
// diretor inedito e nada a esvazia: medido em T-220, 9 atores de um workflow mais 3 de outro receberam a
// mesma pasta, cada um com o mesmo resultado, enquanto T-215 esperava atras (`tentativas.jsonl`). A visita
// que nao muda nada e telemetria, nao trabalho. Armado quando ATORES_ANTES_DE_ESCALAR diretores distintos
// ja receberam a tarefa COM a assinatura atual do bloqueio; a tarefa sai da faixa e fica nomeada em
// `recusadas`. Volta sozinha no instante em que a assinatura muda (OP de bloqueio mudou de estado ou foi
// trocada, causa anterior fechou, parecer abriu ou fechou) ou a tarefa anda (a visita recomeca em
// `tentativasDaVisitaCorrente`). Nao ha tarefa nova nem estado novo: o destino de quem sai e continuar
// `bloqueada`, fora da faixa, ate haver fato novo.
function freioDaBloqueadaViva(tarefasRoot, { tarefa, causa }) {
  const assinatura = assinaturaDaCausa(causa);
  const atores = [...atoresQueBateramComAssinatura(path.resolve(PROJECT_ROOT, tarefasRoot, tarefa.id), assinatura)];
  return atores.length >= ATORES_ANTES_DE_ESCALAR ? { atores, assinatura } : null;
}

function freioDoParecer(tarefasRoot, tarefaId, causa) {
  if (!causa.pareceres_bloqueantes?.length) return null;
  const atores = [...atoresQueBateram(path.resolve(PROJECT_ROOT, tarefasRoot, tarefaId), "bloqueada")];
  if (atores.length < ATORES_ANTES_DE_ESCALAR) return null;
  return { pareceres: causa.pareceres_bloqueantes, atores };
}

// A frase que a forma (a) de Z-056 acrescenta. Vazia quando o freio nao armou: ordem que avisa
// sempre nao avisa nada, e o diretor deixaria de ler o campo em duas rodadas.
function avisoDoFreio(tarefaId, freio) {
  if (!freio) return "";
  return ` ATENCAO, e isto nao esta no menu acima: ${freio.pareceres.join(", ")} ja foi(ram) servido(s) a ${freio.atores.join(", ")} sem fechar, e o freio de Z-042 tirou o parecer da faixa 7 — a UNICA que o serve ao 'revisor-critico', que e o unico papel autorizado a fecha-lo. Enquanto ${tarefaId} ficar parada em 'bloqueada', nenhum critico volta a receber o parecer e ele nao pode ser fechado por ninguem. Mover ${tarefaId} para fora de 'bloqueada' zera a contagem da visita corrente e devolve o parecer ao alcance de um critico na rodada seguinte; se voce reescopar ou decompor, saiba que a contagem do freio — e nao so o merito — e parte do que essa decisao destrava.`;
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
  }).map((tarefa) => {
    const causa = causaDoBloqueio(root, tarefa.id, mapaPareceres);
    return { tarefa, causa, freio: freioDoParecer(root, tarefa.id, causa) };
  }).sort(compararBloqueadas);
}

function servirBloqueada(root, ator, recusadas, { tarefa: b, causa, freio = null }) {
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
      pareceres_sem_critico_elegivel: freio ? freio.pareceres : [],
      atores_que_esgotaram_a_faixa_do_parecer: freio ? freio.atores : [],
      porque: porqueDaBloqueada(causa) + avisoDoFreio(b.id, freio),
      ator,
    },
    recusadas,
  };
}

// DEC-008 §2 item 1 / T-174 E2: a etapa elegivel da frente, servida antes de TODAS as faixas.
// Devolve `null` quando a frente nao tem etapa elegivel para este ator -- e ai o chamador
// registra a recusa e segue para a escada atual, sem nenhuma alteracao nela (nem nesta
// funcao nem em `selecionar`: nao ha contador de vez nem alternancia, so a mesma regra
// aplicada de novo a cada despertar).
//
// Nao ha ramo proprio para os nove estados do array `PRIORIDADE`: a chamada recursiva a
// `selecionar` com `tarefa` fixo reaproveita a MESMA filtragem que o modo vinculado de
// subator ja faz -- separacao, lease, esgotamento, congelamento, parecer ja escrito --, sem
// duplicar nenhuma guarda. Bloqueio e terminal ganham ramo proprio porque o modo vinculado
// devolve `ordem: null` para os dois, pelo comentario que fica logo antes do bloco
// `if (tarefaAlvo) {...}` mais abaixo ("nao procura substituto, lab, bloqueio ou
// oportunidade") -- exatamente a insuficiencia que a revisao adversarial da proposta mediu
// nos achados B2 e M1.
function servirEtapaDaFrente(root, ator, frente, tarefaFrente, recusadas, options) {
  const dirFrente = path.resolve(PROJECT_ROOT, root, tarefaFrente.id);

  if (TERMINAL.has(tarefaFrente.status)) {
    if (!frente.lab) {
      registrarRecusa(dirFrente, ator, tarefaFrente.status);
      recusadas.push({ id: tarefaFrente.id, motivo: `frente terminal em '${tarefaFrente.status}' sem lab declarado em piloto-frente-admitida.md; sem etapa elegivel` });
      return null;
    }
    const lab = lerLabs().find((l) => l.id === frente.lab);
    if (!lab) {
      registrarRecusa(dirFrente, ator, tarefaFrente.status);
      recusadas.push({ id: frente.lab, motivo: `lab '${frente.lab}' da frente nao encontrado; sem etapa elegivel` });
      return null;
    }
    const ordem = {
      tarefa: tarefaFrente.id,
      lab: lab.id,
      titulo: `dirigir ${lab.id}: decisao de continuidade do piloto de frente cientifica (${tarefaFrente.id} terminal)`,
      papel: "diretor",
      arquivo_do_papel: arquivoDePapel("diretor"),
      pasta: path.dirname(lab.arquivo),
      estado_atual: lab.estado_lab,
      proximo_estado: null,
      frente: true,
      // Servida "mesmo que o lab tenha outras tarefas vivas" (E2): ao contrario da faixa
      // generica de lab orfao, esta nao passa por `semTarefaViva` -- a frente e servida pela
      // decisao de continuidade do piloto, nao pela ausencia de outro trabalho no lab.
      porque: `${tarefaFrente.id}, tarefa da frente admitida, terminou em '${tarefaFrente.status}'; esta e a decisao de continuidade do piloto (DEC-008 §2 item 1), servida antes de todas as faixas enquanto o arquivo da frente existir`,
      ator,
    };
    anotarPiloto(ordem, dirFrente, { ator, estado: tarefaFrente.status, papel: ordem.papel });
    return { ordem, recusadas };
  }

  if (tarefaFrente.status === "bloqueada") {
    // `mapaPareceres` omitido (null): a frente bloqueada e caso raro dentro de uma rodada, e
    // `bloqueadasElegiveis`/`causaDoBloqueio` ja tem o caminho de leitura direta para quando
    // nao ha mapa pronto (comentario acima de `causaDoBloqueio`). Nao vale hoisting so por
    // isto: a escada normal continua com sua propria varredura preguicosa, sem mudanca.
    const elegiveis = bloqueadasElegiveis(root, ator, [tarefaFrente], recusadas);
    if (!elegiveis.length) {
      // `bloqueadasElegiveis` ja registrou o motivo em `recusadas` (ator produziu o proprio
      // bloqueio, ou OP-378). Falta so a persistencia em tentativas.jsonl, que ela nao faz.
      registrarRecusa(dirFrente, ator, tarefaFrente.status);
      return null;
    }
    const resultado = servirBloqueada(root, ator, recusadas, elegiveis[0]);
    resultado.ordem.frente = true;
    anotarPiloto(resultado.ordem, dirFrente, { ator, estado: tarefaFrente.status, papel: resultado.ordem.papel });
    return resultado;
  }

  const resultado = selecionar(root, ator, { ...options, tarefa: tarefaFrente.id });
  if (!resultado.ordem) {
    for (const r of resultado.recusadas) if (!recusadas.includes(r)) recusadas.push(r);
    registrarRecusa(dirFrente, ator, tarefaFrente.status);
    return null;
  }
  resultado.ordem.frente = true;
  anotarPiloto(resultado.ordem, dirFrente, { ator, estado: resultado.ordem.estado_atual, papel: resultado.ordem.papel });
  for (const r of resultado.recusadas) if (!recusadas.includes(r)) recusadas.push(r);
  return { ordem: resultado.ordem, recusadas };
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
  const resultado = {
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
  if (!autor) resultado.ordem.porque = "AUTOR DESCONHECIDO: o parecer nao informa ator; a condicao de autoria de revisor-critico §13 nao pode ser conferida. Nao presuma autoria pela pessoa que citou ou bloqueou a tarefa; reconcilie a proveniencia antes de invocar permissao de fechar parecer proprio. " + resultado.ordem.porque;
  return resultado;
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
          ? `${m.bateram.join(", ")} estao barrados por separacao em '${m.tarefa.status}' e nao sobrou ator elegivel: falta ATOR, nao falta trabalho. Gere um subator (FLUXO.md 2.1) e desperte-o com --ator ${subator} --tarefa ${m.tarefa.id} --reservar — este nome e esta tarefa, exatamente, sem escolher substituto: o nome e o proximo livre no ledger, e reusar nome ja gasto funde dois contextos sob uma identidade. Entregue a ele so a identidade, a pasta e o papel — nunca o veredito nem a prova escolhida — e deixe que ele meca e decida. Se ele recusar, a recusa vale e a rodada termina; nao gere outro para conseguir outra resposta`
          : `${m.bateram.join(", ")} estao barrados por separacao em '${m.tarefa.status}' e nao sobrou ator elegivel, MAS voce e um subator e a profundidade e 1 (FLUXO.md 2.1): voce nao cunha juiz novo. Faca o que FLUXO.md 5 manda — registre a oportunidade e bloqueie a tarefa`)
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

  // DEC-008 §2 item 1 / T-174: a etapa elegivel da frente admitida vem antes de TUDO,
  // inclusive da zeladoria -- excecao unica registrada em `DESPERTAR.md` §4. Fora do modo
  // vinculado de subator (`tarefaAlvo`): esse modo ja serve uma tarefa fixa por outro motivo
  // (esgotamento, DESPERTAR.md §5.6), e a chamada recursiva que `servirEtapaDaFrente` faz
  // usaria o mesmo mecanismo para outra tarefa -- as duas nao se combinam nesta decisao.
  // `todas`, nao `inventario`: uma frente cuja tarefa acabou de perder uma corrida de
  // reserva (OP-112, `excluirTarefas`) nao deve ser re-oferecida na mesma chamada.
  if (!tarefaAlvo) {
    const frente = frenteAdmitida(root);
    const tarefaFrente = frente && todas.find((t) => t.id === frente.tarefa);
    if (tarefaFrente) {
      const servida = servirEtapaDaFrente(root, ator, frente, tarefaFrente, recusadas, options);
      if (servida) return servida;
    }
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
      const ocorrencias = tentativasDaVisitaCorrente(dirTarefa, tarefa.status).filter((t) => !t.recusa);
      const bateram = new Set(ocorrencias.map((t) => t.ator));
      // OP-625: um ator servido duas vezes tambem precisa aparecer na telemetria.
      // Isto nao altera a elegibilidade nem o muro de escalada.
      const tentativasSemProgresso = ocorrencias.length >= ATORES_ANTES_DE_ESCALAR ? [...bateram] : [];

      const papel = faixa.papel(tarefa);
      // Parecer JA ESCRITO muda o que a ordem pede. Medido em 2026-08-15 (OP-083): `T-040`
      // estava em `resultado_entregue` com `RC-T-040` ja emitido, e o despertar servia
      // "entrega aguardando parecer de merito" a tres atores seguidos — a fila oferecia
      // trabalho feito, e as tres agendas paravam na mesma entrega sem que nenhuma soubesse
      // que o parecer existia. O ato que falta nao e revisar: e FECHAR a revisao.
      const raizPareceres = path.resolve(PROJECT_ROOT, root, "..");
      const jaEscritos = papel === "revisor-critico"
        ? pareceresEm(raizPareceres, tarefa.id).filter((p) => p.estado === "aberta" && p.corpo_escrito)
        : [];
      // OP-244: existencia nao e vigencia. Medido em T-046 (2026-08-20) e reproduzido em
      // T-050/T-052/T-059 (OP-384, 2026-08-25): o parecer pode ser ANTERIOR ao reescopo que
      // trocou o objeto da tarefa, e "nao refaca a revisao" manda o ator afirmar merito
      // julgado sobre uma entrega que o parecer nunca viu. Comparamos com a entrada mais
      // recente em `resultado_entregue` (o evento que marca a entrega que pede parecer). Sem
      // evento de entrada, preservamos a compatibilidade; com entrega, data invalida nao
      // demonstra vigencia e nao pode instruir o ator a dispensar a revisao (OP-583).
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
        return require("./revisao-critica").parecerVigente(p, entradaResultadoEntregue, path.dirname(raizPareceres));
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
          ...(tentativasSemProgresso.length ? {
            tentativas_sem_progresso: tentativasSemProgresso,
            tentativas_sem_progresso_total: ocorrencias.length,
          } : {}),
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
  // T-331 (OP-1096): sem freio, esta faixa servia `bloqueadas[0]` para sempre enquanto a causa seguisse
  // viva. `freioDaBloqueadaViva` tira da faixa a tarefa ja visitada por ATORES_ANTES_DE_ESCALAR diretores
  // sem fato novo, e a rodada segue para o que vem depois.
  const servivelViva = bloqueadas.find((b) => {
    const freio = freioDaBloqueadaViva(root, b);
    if (!freio) return true;
    recusadas.push({ id: b.tarefa.id, motivo: `${freio.atores.join(", ")} receberam a faixa de bloqueio de causa viva (${b.causa.oportunidade || "sem oportunidade registrada"}, ${b.causa.estado || "estado desconhecido"}) e nada mudou desde a primeira visita; sai da faixa para nao esfomear a fila e volta quando a oportunidade de bloqueio, as causas anteriores ou os pareceres bloqueantes mudarem, ou quando a tarefa andar` });
    return false;
  });
  if (servivelViva) {
    return servirBloqueada(root, ator, recusadas, servivelViva);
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
  if (options.tarefa && !ehNomeDeSubator(ator)) {
    throw new Error("--tarefa e exclusivo do subator alocado por uma ordem de esgotamento; atores comuns seguem a prioridade global");
  }

  // Z-063: a guarda de "uma rodada, uma ordem" e adquirida ANTES de selecionar, e nao depois,
  // porque o que ela protege e o ato de SERVIR — se a selecao ja rodou e a transicao ja
  // aconteceu, guardar depois nao desfaz nada.
  //
  // Sem `--reservar` nao ha guarda: um despertar de inspecao nao pega ordem nenhuma, nao
  // transiciona, e travar a rodada de quem so quis olhar seria o oposto do que a secao 7 quer.
  const rodadaDir = diretorioDaRodada(root, ator);
  const avisosDaRodada = [];
  let rodadaLease = null;
  if (options.reservar) {
    try {
      rodadaLease = await acquireLease(leaseDaRodada(rodadaDir), {
        owner: ator,
        waitMs: 0,
        ttlMs: options.rodadaTtlMs || RODADA_TTL_MS,
      });
    } catch (e) {
      const codigo = e.code || "ERRO_NA_LEASE_DE_RODADA";
      if (codigo === "LOCK_BUSY") {
        const guardado = lerOrdemDaRodada(rodadaDir);
        const viva = (() => { try { return readLease(leaseDaRodada(rodadaDir)); } catch { return null; } })();
        // Z-071: o vinculo de uma porta batida nao e ordem servida — devolve-lo como repeticao
        // entregaria de novo a ordem que diz que nao reservou.
        if (guardado && guardado.ordem && !guardado.reserva_pendente) {
          return {
            data: dataLocal(),
            ator,
            ordem: guardado.ordem,
            recusadas: guardado.recusadas || [],
            rodada: {
              repetida: true,
              servida_em: guardado.servida_em,
              expira_em: viva ? viva.expiresAt : null,
              porque: "esta rodada ja tem ordem servida; FLUXO.md secao 3 da uma ordem por despertar. Esta e a MESMA ordem, nao uma segunda: termine-a, ou encerre a rodada pelo comando abaixo se ela realmente acabou",
              ...(viva ? { como_encerrar: comoEncerrarRodada(rodadaDir, viva.token) } : {}),
            },
          };
        }
        // Lease viva e nenhuma ordem gravada: outra chamada do mesmo ator esta no meio de
        // servir. Nao ha o que devolver identico, e servir uma ordem diferente e exatamente o
        // defeito. Recusar aqui e a saida correta — a lease expira sozinha.
        return {
          data: dataLocal(),
          ator,
          ordem: null,
          recusadas: [{ id: "rodada", motivo: `outra chamada de ${ator} esta servindo uma ordem agora${viva ? ` (ate ${viva.expiresAt})` : ""}; uma rodada, uma ordem` }],
          mensagem: "rodada ja em curso para este ator",
        };
      }
      // Qualquer outra falha e da guarda, nao da fila. Bloquear a agenda automatica inteira por
      // um erro de disco na guarda seria pior que o defeito que ela previne, entao a ordem sai
      // sem ela — e a ausencia fica escrita em `recusadas`, nunca silenciosa.
      avisosDaRodada.push({ id: "rodada", motivo: `guarda de rodada indisponivel (${codigo}): ${e.message}; a ordem sai sem ela` });
    }
  }
  const encerrarRodadaVazia = () => {
    if (rodadaLease) { try { releaseLease(leaseDaRodada(rodadaDir), rodadaLease.token); } catch { /* a lease expira sozinha */ } }
  };

  // Z-071: a chamada que segue uma porta batida (`reserva_recusada`) re-serve a MESMA tarefa, e
  // nao a escada inteira. A porta devolve a ordem sem consumir a rodada para que o agente
  // "resolva o que a porta pede, e reserve" — mas resolver a porta ja e agir naquela tarefa, no
  // papel dela. Medido em 2026-09-10: `agente-1` recebeu `T-125 | revisor-critico` com
  // PROPOSTAS_PENDENTES, confirmou as propostas, chamou `--reservar` de novo e recebeu
  // `T-077 | diretor | escalada_esgotamento`, porque nesse intervalo a faixa de escalada passou
  // a valer. Tomar a segunda seria encadear (secao 7); ele nao tomou, e a rodada ficou gravada
  // com uma ordem que ninguem executou.
  //
  // O vinculo usa o modo de `--tarefa` do subator: sem substituto, sem zeladoria, papel
  // derivado do estado atual. Se a tarefa nao produz mais ordem para este ator, a recusa e o
  // resultado da rodada. Vale ate `expira_em`, contado da primeira porta e sem renovar.
  let opcoesSelecao = options;
  let vinculo = null;
  if (rodadaLease && !options.tarefa) {
    const guardado = lerOrdemDaRodada(rodadaDir);
    const pendente = guardado && guardado.reserva_pendente;
    if (pendente && pendente.tarefa && Date.parse(pendente.expira_em) > Date.now()) {
      vinculo = pendente;
      opcoesSelecao = { ...options, tarefa: pendente.tarefa };
    }
  }

  let { ordem, recusadas } = selecionar(root, ator, opcoesSelecao);
  if (!ordem) {
    if (vinculo) {
      recusadas.push({ id: "rodada", motivo: `a chamada anterior de ${ator} bateu em ${vinculo.codigo} ao reservar ${vinculo.tarefa}; ate ${vinculo.expira_em} esta rodada re-serve somente essa tarefa, e ela nao produz mais ordem para este ator. Uma rodada, uma ordem: a rodada termina aqui (Z-071)` });
    }
    // Nada servido: nao segure a rodada. Fila vazia agora nao pode impedir a proxima chamada de
    // pegar a tarefa que nascer daqui a um minuto.
    encerrarRodadaVazia();
    return { data: dataLocal(), ator, ordem: null, recusadas: [...recusadas, ...avisosDaRodada], mensagem: recusadas.length ? "nada atendivel agora: ha trabalho, mas bloqueado" : "fila vazia" };
  }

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
        const proxima = selecionar(root, ator, { ...opcoesSelecao, ignorarZeladoria: true });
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
          if ((codigo === "LOCK_BUSY" || codigo === "LEASE_CORRUPT") && !opcoesSelecao.tarefa) {
            perdidas.add(ordem.tarefa);
            const proxima = selecionar(root, ator, { ...opcoesSelecao, excluirTarefas: [...perdidas] });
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
        registrarTentativa(path.resolve(PROJECT_ROOT, root, ordem.tarefa), ator, ordem.estado_atual,
          ordem.estado_atual === "bloqueada" ? { bloqueio: assinaturaDaOrdem(ordem) } : null);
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
      // T-208 (OP-624, OP-685, OP-777): a aresta resultado_entregue -> em_revisao abre uma visita
      // de veredito, e ate aqui nenhuma lease nascia nela -- o bloco acima so cunha quando a
      // ordem JA chega em estado de veredito, entao quem despertava depois recebia a marca e a
      // ordem de merito da visita que outro ator abriu. A lease nasce agora com quem abriu,
      // no endereco da visita nova (estado + updatedAt do evento que a abriu).
      if (ESTADOS_DE_VEREDITO.has(r.state.status) && ordem.tipo_ordem !== "escalada_esgotamento") {
        try {
          const lease = await acquireLease(diretorioLeaseVeredito(path.resolve(PROJECT_ROOT, root, ordem.tarefa), r.state.status, r.state.updatedAt), {
            owner: ator,
            waitMs: 0,
            ttlMs: options.ttlMs || VEREDITO_TTL_MS,
          });
          ordem.lease_veredito_token = lease.token;
          ordem.lease_veredito_expira_em = lease.expiresAt;
        } catch (e) {
          // A transicao ja aconteceu e nao se desfaz; a ordem sai sem token e diz por que.
          // Quem segura a marca e outro ator, e a porta de tarefas.js exige o token dele.
          recusadas.push({ id: ordem.tarefa, motivo: `marca de veredito da visita aberta recusada (${e.code || "ERRO_NA_LEASE_DE_VEREDITO"}): ${e.message}` });
        }
      }
      break;
    } catch (e) {
      const codigo = e.code || "ERRO_NA_TRANSICAO";
      recusadas.push({ id: ordem.tarefa, motivo: `reserva de '${ordem.proximo_estado}' recusada (${codigo}): ${e.message}` });
      // OP-112: INVALID_TRANSITION e o compare-and-swap dizendo que outra agenda moveu a
      // tarefa entre a leitura e a escrita. E fluxo concorrente normal, nao defeito da
      // candidata: exclui apenas a pasta perdida e volta ao seletor, preservando a recusa.
      // Outras portas (PROPOSTAS_PENDENTES, separacao, bundle) continuam devolvendo a ordem
      // original com diagnostico, porque exigem uma acao nela e nao uma candidata diferente.
      if (!new Set(["INVALID_TRANSITION", "MONTAGEM_AINDA_VIVA"]).has(codigo) || opcoesSelecao.tarefa) {
        ordem.reserva_recusada = { codigo, estado_alvo: ordem.proximo_estado, motivo: e.message };
        break;
      }
      perdidas.add(ordem.tarefa);
      const proxima = selecionar(root, ator, { ...opcoesSelecao, excluirTarefas: [...perdidas] });
      recusadas.push(...proxima.recusadas);
      ordem = proxima.ordem;
    }
  }
  recusadas.push(...avisosDaRodada);
  // T-201 (OP-761): so aqui a ordem da frente vira ronda servida -- com `--reservar`, depois do
  // laco, e so se a reserva nao foi recusada. A ordem que perdeu a corrida foi trocada por
  // `proxima.ordem` no laco e nao e mais a chave anotada; a rodada repetida retorna antes de
  // selecionar e nao passa por aqui.
  if (options.reservar) gravarPilotoSeReservada(ordem);
  if (rodadaLease) {
    // Ordem que NAO reservou nao consome a rodada. `DESPERTAR.md` secao 2 manda, para uma porta
    // batida no `--reservar`, que "o agente recebe a ordem sem reserva, resolve o que a porta
    // pede, e reserva" — e essa segunda chamada e a propria norma, nao uma segunda ordem.
    // Congelar a ordem com `reserva_recusada` dentro deixaria o agente preso: ele consertaria a
    // proposta pendente e receberia de volta, identica, a ordem que ainda diz que nao reservou.
    // Medido pelo teste de Z-010, que e exatamente essa sequencia.
    if (ordem && ordem.reserva_recusada) {
      // Z-071: nao consome a rodada, mas grava o vinculo — sem ele a proxima chamada reavalia
      // a escada e pode servir outra tarefa a quem ja agiu nesta.
      if (ordem.tarefa) {
        const expiraEm = vinculo ? vinculo.expira_em : new Date(Date.now() + (options.rodadaTtlMs || RODADA_TTL_MS)).toISOString();
        const gravou = gravarOrdemDaRodada(rodadaDir, {
          ator,
          servida_em: new Date().toISOString(),
          reserva_pendente: { tarefa: ordem.tarefa, codigo: ordem.reserva_recusada.codigo, expira_em: expiraEm },
          ordem,
          recusadas,
        });
        if (gravou) {
          ordem.reserva_recusada.proxima_chamada = `resolva o que a porta pede e chame --reservar de novo: ate ${expiraEm} a chamada de ${ator} re-serve somente ${ordem.tarefa}, nunca outra ordem (Z-071)`;
        } else {
          recusadas.push({ id: "rodada", motivo: `porta batida em ${ordem.tarefa} mas o vinculo nao foi gravado em rodadas/; a proxima chamada reavalia a escada e pode trazer outra ordem — se trouxer, nao a tome: esta rodada ja agiu em ${ordem.tarefa}` });
        }
      }
      encerrarRodadaVazia();
      return { data: dataLocal(), ator, ordem, recusadas };
    }
    if (ordem) {
      // A ordem servida passa a ter rastro. `tentativas.jsonl` grava recusa, nao servico —
      // ate aqui a ordem que um ator recebeu nao ficava escrita em lugar nenhum, e foi por
      // isso que a segunda ordem de T-078 so apareceu quando alguem foi procurar.
      // Sobrescrever o registro tambem consome o vinculo de Z-071, que so vale ate a reserva.
      const gravou = gravarOrdemDaRodada(rodadaDir, { ator, servida_em: new Date().toISOString(), token: rodadaLease.token, ordem, recusadas });
      if (!gravou) recusadas.push({ id: "rodada", motivo: "ordem servida mas nao gravada em rodadas/; a lease ainda impede uma segunda, mas a repeticao idempotente nao tem o que devolver" });
      return {
        data: dataLocal(),
        ator,
        ordem,
        recusadas,
        rodada: {
          repetida: false,
          expira_em: rodadaLease.expiresAt,
          como_encerrar: comoEncerrarRodada(rodadaDir, rodadaLease.token),
          ...(vinculo ? { apos_porta: { tarefa: vinculo.tarefa, codigo: vinculo.codigo } } : {}),
        },
      };
    }
    encerrarRodadaVazia();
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

module.exports = { ENVELHECIMENTO_HORAS, MONTAGEM_TTL_MS, PRIORIDADE, RODADA_TTL_MS, TETO_OPORTUNIDADES_NA_ORDEM, VEREDITO_TTL_MS, congelamentoPesquisaAtivo, despertar, diretorioDaRodada, ehNomeDeSubator, frenteAdmitida, nomearSubator, oportunidadesDaOrdem, oportunidadesDaOrdemComTeto, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional, subatoresConhecidos };

## research/testes/operacao.test.js

// research-meta
// id: research.testes.operacao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-12-20
"use strict";

const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { acquireLease, readLease, releaseLease, renewLease } = require("../ferramentas/lease.js");
const { atoresDe, bloqueiosAbertos, createTask, estadoDaOportunidade, oportunidadeDoUltimoBloqueio, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, fotografiaDeReferencia, leaseAtiva, listTasks, parseFlags, readTask, recoverTask, reescoparTask, taskContractDigest, transitionTask, validateDeliveryReady } = require("../ferramentas/tarefas.js");
const { despertar, diretorioDaRodada, nomearSubator, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional } = require("../ferramentas/despertar.js");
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
const { FASES_NAO_RECERTIFICAVEIS, separarPorFase } = require("../ferramentas/recertificar.js");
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

test("OP-804/T-214: portao casa termo por fronteira de token, nao por prefixo de palavra", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "registry.md"), [
    "| C-111 | sup max|psi| sobre a faixa |",
    "MAX_P no inicio da linha",
    "no meio, MAX_P, com virgula",
    "no fim vem `MAX_P`",
    "retratado: `C-013`, ver nota",
  ].join("\n"), "utf8");
  fs.writeFileSync(path.join(corpus, "so-prefixo.md"), "| C-111 | sup max|psi| sobre a faixa |\n", "utf8");
  const r = buscarPrecedencia({
    projectRoot: root, termos: ["MAX_P", "C-013"], raizes: ["corpus/registry.md"],
    controles: [{ termo: "MAX_P", arquivo: "corpus/registry.md" }, { termo: "C-013", arquivo: "corpus/registry.md" }], maxHits: 10,
  });
  assert.deepEqual(r.hits.filter((h) => h.termo === "MAX_P").map((h) => h.linha), [2, 3, 4]);
  assert.deepEqual(r.hits.filter((h) => h.termo === "C-013").map((h) => h.linha), [5]);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/so-prefixo.md"] }).total_hits, 0);
  assert.throws(() => buscarPrecedencia({
    projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/so-prefixo.md"],
    controles: [{ termo: "MAX_P", arquivo: "corpus/so-prefixo.md" }],
  }), /controle positivo nao reapareceu/);
});

test("OP-824/T-216: normalizar separa comando LaTeX do vizinho, e a fronteira de token volta a casar", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "latex.md"), [
    String.raw`a hipotese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$`,
    String.raw`o termo $b\zeta_3$ do kernel`,
    String.raw`custo $\Omega\left(n\right)$`,
  ].join("\n"), "utf8");
  fs.writeFileSync(path.join(corpus, "max-psi.md"), String.raw`em particular $\max\|\psi\|\le k\ln k$` + "\n", "utf8");
  const r = buscarPrecedencia({ projectRoot: root, termos: ["ln", "zeta", "omega"], raizes: ["corpus/latex.md"], maxHits: 10 });
  assert.deepEqual(r.hits.map((h) => `${h.termo}@${h.linha}`), ["ln@1", "zeta@2", "omega@3"]);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/max-psi.md"] }).total_hits, 0);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["ln"], raizes: ["corpus/max-psi.md"] }).total_hits, 1);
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
function escreverParecer(raizVarrida, alvo, { severidade = "menor", estado = "aberta", ator = null, vazio = false } = {}) {
  const destino = path.join(raizVarrida, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  const arquivo = path.join(destino, `RC-${alvo}-${severidade}.md`);
  fs.writeFileSync(arquivo, `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: ${severidade}\nestado: ${estado}\natualizado_em: ${new Date().toISOString()}\n${ator ? `ator: ${ator}\n` : ""}---\n\n# Parecer de teste\n`);
  fs.appendFileSync(arquivo, vazio
    ? "\n## Contrato e execução\n<!-- preencher o contrato -->\n## Achados\n<!-- preencher os achados -->\n## Explicação rival\n<!-- preencher -->\n## O que não caiu\n<!-- preencher -->\n## Oportunidades\n<!-- preencher -->\n"
    : "\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n");
  return arquivo;
}

function temporaryRoot(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-operacao-"));
  t.after(() => { assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(root, { recursive: true, force: true }); });
  return root;
}
function hashFile(file) { return sha256(fs.readFileSync(file)); }

// Z-063: um teste que chama `despertar --reservar` duas vezes seguidas esta simulando duas
// RODADAS, nao duas ordens na mesma. Em producao a rodada termina quando o agente para; num
// teste ela nunca termina sozinha, porque as duas chamadas acontecem em milissegundos e a
// guarda de rodada (lease por ator, 30 min) devolveria a mesma ordem. Este helper e o "o
// agente parou": encerra a rodada explicitamente entre as duas.
function encerrarRodada(root, ator) {
  fs.rmSync(diretorioDaRodada(root, ator), { recursive: true, force: true });
}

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

// Z-095, medido em T-178 (evento 000011): o escritor assinava o `--reason` CRU e o leitor relia
// o motivo aparado; um motivo terminado em "; " (lista de digests montada em laco shell) gravou
// um evento cujo hash nunca reconfere, e a mesma chamada que aplicou `resultado_entregue`
// deixou a tarefa ilegivel com EVENT_CHAIN_CORRUPT.
test("Z-095: --reason com espaco nas pontas e aparado antes de assinar e a cadeia continua legivel", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-178", title: "Entregar", role: "agente-cientifico", instructions: "Execute.", objective: "Executar." });
  await transitionTask(tasks, "T-178", "contexto_pendente", { reason: "  digests: a1; b2; ", ator: "zelador-teste" });
  const lida = readTask(tasks, "T-178");
  assert.equal(lida.state.status, "contexto_pendente");
  assert.equal(lida.events.at(-1).payload.motivo, "digests: a1; b2;", "o motivo assinado e o motivo relido sao o mesmo texto");
});

// Z-095, segunda metade: eventos JA gravados com o motivo cru (T-178/000011) tem de voltar a
// ser legiveis sem que ninguem reescreva o ledger a mao. O leitor confere tambem o motivo
// exato que o escritor gravou (o corpo menos a quebra de linha final que `renderEvent` poe);
// isso nao afrouxa a cadeia — o texto conferido continua sendo o do arquivo, byte a byte.
test("Z-095: evento legado assinado com o motivo cru volta a reconferir, e adulteracao continua falhando", async (t) => {
  const { eventHash, readEvents } = require("../ferramentas/tarefas.js");
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-178", title: "Entregar", role: "agente-cientifico", instructions: "Execute.", objective: "Executar." });
  await transitionTask(tasks, "T-178", "contexto_pendente", { reason: "digests: a1; b2;", ator: "zelador-teste" });
  // Reproduz o escritor anterior ao conserto: corpo e hash com o motivo terminado em "; ".
  const file = path.join(tasks, "T-178", "eventos", "000002-tarefa-transicao.md");
  const [evento] = readEvents(path.join(tasks, "T-178")).slice(-1);
  const cru = { ...evento, payload: { ...evento.payload, motivo: "digests: a1; b2; " } }; delete cru.file; delete cru.hash;
  const hashCru = eventHash(cru);
  const original = fs.readFileSync(file, "utf8");
  const legado = original.replace(/^hash: [0-9a-f]{64}$/m, `hash: ${hashCru}`).replace(/digests: a1; b2;\n$/, "digests: a1; b2; \n");
  assert.notEqual(legado, original);
  fs.writeFileSync(file, legado);
  const taskFile = path.join(tasks, "T-178", "tarefa.md");
  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").split(evento.hash).join(hashCru));
  const lida = readTask(tasks, "T-178");
  assert.equal(lida.state.status, "contexto_pendente", "o evento legado reconfere e a tarefa volta a ser legivel");
  assert.equal(lida.events.at(-1).payload.motivo, "digests: a1; b2; ", "o motivo devolvido e o que foi assinado");
  // Adulterar o texto do motivo continua sendo detectado: a tolerancia e so ao texto exato.
  fs.writeFileSync(file, legado.replace("digests: a1; b2; \n", "digests: a1; b9; \n"));
  assert.throws(() => readTask(tasks, "T-178"), /Hash invalido/);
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

test("OP-590: bundle novo preserva fonte Markdown CRLF e todos os pinos conferem", async (t) => {
  const f = await fixture(t);
  const antigo = hashFile(f.migrated);
  fs.writeFileSync(f.migrated, "# Migrado\r\n\r\nFonte científica em CRLF.\r\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(antigo, hashFile(f.migrated)));
  const r = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");
  const proof = fs.readFileSync(path.join(bundle, "prova-contexto.md"), "utf8");
  for (const source of r.sources) {
    const bytes = fs.readFileSync(path.join(bundle, "arquivos", source.path));
    assert.equal(sha256(bytes), source.sha256);
    assert.equal(sha256(bytes), source.frozenSha256);
    const linha = proof.split(/\r?\n/).find((l) => l.startsWith("| ") && l.includes(`| ${source.path} |`));
    assert.ok(linha);
    assert.ok(linha.includes(source.sha256));
  }
  assert.deepEqual(fs.readFileSync(path.join(bundle, "arquivos", "fontes", "migrado.md")), fs.readFileSync(f.migrated));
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
    // T-328: a linha do ledger diz `fontes-legadas/...` (nao se reescreve) e o arquivo mora em `fontes/fontes-legadas/...`: existe por compatibilidade.
    assert.equal(fs.existsSync(require("../../lib/legado.js").resolverCompat(PROJECT_ROOT, origem).absoluto), true, `origem declarada nao existe: ${origem}`);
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
  // Z-063: a segunda chamada e a rodada SEGUINTE do mesmo ator — e o que o teste sempre quis
  // dizer com "duas reservas". Sem encerrar a primeira, a guarda de rodada devolveria a ordem
  // identica e o teste mediria a guarda em vez da precedencia do seletor, que e o seu assunto.
  encerrarRodada(root, "ator-227");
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
  assert.doesNotMatch(r.ordem.porque, /AUTOR DESCONHECIDO/);
  const arquivo586 = path.join(revisoes, "RC-T-961-a.md");
  fs.writeFileSync(arquivo586, fs.readFileSync(arquivo586, "utf8").replace("ator: critico-autor\n", ""));
  const semAutor586 = await despertar({ root, ator: "critico-outro" });
  assert.equal(semAutor586.ordem.parecer_autor, null);
  assert.match(semAutor586.ordem.porque, /AUTOR DESCONHECIDO/);
  assert.match(semAutor586.ordem.porque, /§13 nao pode ser conferida/);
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

test("Z-056: armado o freio da faixa 7, a ordem do diretor nomeia o parecer e o caminho de volta", async (t) => {
  // Medido em `RC-T-159`, em producao, 2026-09-06: dois atores na visita corrente de `bloqueada`,
  // `atoresQueBateram` = ATORES_ANTES_DE_ESCALAR, e a faixa 7 — a UNICA que serve parecer
  // bloqueante ao `revisor-critico` — para de servir o parecer. A tarefa nao fica orfa (a faixa 13
  // a serve ao diretor), mas o menu do diretor nao contem fechar parecer: sem este aviso, o unico
  // papel que pode fechar deixa de ser servido e o que e servido foi mandado nao fechar.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9701", "encerrada");
  fs.writeFileSync(path.join(revisoes, "RC-T-991-achado.md"),
    "---\nid: RC-T-991\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-991\nseveridade: bloqueante\nestado: aberta\nator: critico-autor\n---\n\n# RC-T-991\n");
  await bloquearParaTeste(root, "T-991", "montador-z", "OP-9701", "2026-09-02T10:00:00.000Z");

  // ANTES do freio: a faixa 7 serve o parecer ao critico, e a ordem NAO carrega o aviso — ordem
  // que avisa sempre nao avisa nada.
  const primeira = await despertar({ root, ator: "critico-z1", reservar: true });
  assert.equal(primeira.ordem.papel, "revisor-critico");
  assert.equal(primeira.ordem.pareceres_sem_critico_elegivel, undefined, "ordem de parecer nao tem o campo do freio");

  const segunda = await despertar({ root, ator: "critico-z2", reservar: true });
  assert.equal(segunda.ordem.papel, "revisor-critico", "o segundo ator ainda alcanca o parecer");

  // DEPOIS do freio: a faixa 7 cede, e a faixa 13 tem de carregar o achado para o diretor.
  const r = await despertar({ root, ator: "diretor-z" });
  assert.equal(r.ordem.tarefa, "T-991");
  assert.equal(r.ordem.papel, "diretor", "cedida a faixa 7, a tarefa volta ao diretor");
  assert.deepEqual(r.ordem.pareceres_sem_critico_elegivel, ["research/revisoes/RC-T-991-achado.md"],
    `a ordem nomeia o parecer que ficou sem critico: ${JSON.stringify(r.ordem.pareceres_sem_critico_elegivel)}`);
  assert.deepEqual(r.ordem.atores_que_esgotaram_a_faixa_do_parecer.sort(), ["critico-z1", "critico-z2"],
    "a ordem nomeia quem bateu sem fechar");
  assert.match(r.ordem.porque, /RC-T-991/, "o porque nomeia o parecer");
  assert.match(r.ordem.porque, /critico-z1/, "o porque nomeia os atores que bateram");
  assert.match(r.ordem.porque, /fora de 'bloqueada'/, "o porque diz o caminho de volta");
  assert.match(r.ordem.porque, /nenhum critico volta a receber o parecer/,
    "o porque diz POR QUE mover a tarefa importa, e nao so que ela pode ser movida");

  // CONTROLE: a frase tem de vir do PARECER, nao da contagem do freio. Mesma contagem (dois
  // atores na visita corrente), causa ainda viva e nenhum parecer aberto: a ordem do diretor sai
  // limpa. Sem isto a asercao acima passaria contra um codigo que colasse a frase em toda ordem
  // de bloqueio que atingisse o limiar.
  const semParecer = temporaryRoot(t), rootSP = path.join(semParecer, "research", "tarefas");
  const opsSP = path.join(semParecer, "research", "oportunidades");
  fs.mkdirSync(opsSP, { recursive: true });
  escreverOportunidade(opsSP, "OP-9702", "aberta");
  await bloquearParaTeste(rootSP, "T-992", "montador-z2", "OP-9702", "2026-09-02T10:00:00.000Z");
  for (const a of ["diretor-w1", "diretor-w2"]) {
    const passo = await despertar({ root: rootSP, ator: a, reservar: true });
    assert.equal(passo.ordem.tarefa, "T-992", `${a} recebe a bloqueada de causa viva`);
  }
  // T-331: a faixa 13 ganhou freio por visita sem efeito, entao o terceiro ator com a MESMA
  // assinatura de bloqueio nao recebe mais T-992 (teste proprio abaixo). O controle precisa do
  // terceiro servido com a contagem de Z-056 intacta (dois atores na visita), e isso se obtem com
  // fato novo: a OP de bloqueio anda de 'aberta' para 'aceita' e continua VIVA.
  escreverOportunidade(opsSP, "OP-9702", "aceita");
  const limpa = await despertar({ root: rootSP, ator: "diretor-w3" });
  assert.equal(limpa.ordem.tarefa, "T-992", "com fato novo a tarefa volta a ser servida, e a contagem de Z-056 segue em dois atores");
  assert.deepEqual(limpa.ordem.pareceres_sem_critico_elegivel, [], "sem parecer, nao ha freio a denunciar");
  assert.doesNotMatch(limpa.ordem.porque, /ATENCAO/, "e a frase nao aparece");
});

test("T-331/OP-1096: bloqueada de causa viva visitada por ATORES_ANTES_DE_ESCALAR diretores sem fato novo sai da faixa, e volta com fato novo", async (t) => {
  // Medido em T-220 (research/tarefas/T-220/tentativas.jsonl): doze diretores ineditos receberam a
  // mesma pasta por OP-849 enquanto as tarefas abaixo dela na escada nao eram servidas. A faixa 13
  // servia bloqueadas[0] sem nenhum freio por visita sem efeito.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9601", "aberta");
  escreverOportunidade(oportunidades, "OP-9602", "aberta");
  // T-996 e a mais antiga: sem freio, bloqueadas[0] a serviria a todos. T-997 e a que ela esfomeia.
  await bloquearParaTeste(root, "T-996", "montador-t331a", "OP-9601", "2026-12-01T10:00:00.000Z");
  await bloquearParaTeste(root, "T-997", "montador-t331b", "OP-9602", "2026-12-01T11:00:00.000Z");

  const bateu = async (ator) => despertar({ root, ator, reservar: true });
  assert.equal((await bateu("diretor-f1")).ordem.tarefa, "T-996", "primeira visita: a mais antiga");
  assert.equal((await bateu("diretor-f2")).ordem.tarefa, "T-996", "segunda visita ainda confirma (ATORES_ANTES_DE_ESCALAR = 2)");

  // Terceiro e quarto atores ineditos: T-996 sai da faixa, nomeada em recusadas, e a fila anda.
  for (const a of ["diretor-f3", "diretor-f4"]) {
    const r = await despertar({ root, ator: a });
    assert.notEqual(r.ordem?.tarefa, "T-996", `${a}: a faixa nao serve mais a pasta sem fato novo`);
    assert.ok(r.recusadas.some((x) => x.id === "T-996" && /diretor-f1, diretor-f2/.test(x.motivo) && /nada mudou/.test(x.motivo)),
      `a recusa nomeia a pasta, quem visitou e o motivo: ${JSON.stringify(r.recusadas)}`);
  }
  assert.equal((await bateu("diretor-f3")).ordem.tarefa, "T-997", "a tarefa de baixo deixa de ser esfomeada");

  // A telemetria carrega a assinatura do bloqueio.
  const linhas = fs.readFileSync(path.join(root, "T-996", "tentativas.jsonl"), "utf8").trim().split(/\r?\n/).map((l) => JSON.parse(l));
  assert.ok(linhas.every((l) => l.estado === "bloqueada" && /^op=OP-9601;estado=aberta;/.test(l.bloqueio)), JSON.stringify(linhas));

  // Fato novo 1: a OP de bloqueio anda (aberta -> aceita) e continua viva. A tarefa volta, e o freio rearma sobre a assinatura nova.
  escreverOportunidade(oportunidades, "OP-9601", "aceita");
  assert.equal((await bateu("diretor-f5")).ordem.tarefa, "T-996", "fato novo: a visita deixa de ser sem efeito");
  assert.equal((await bateu("diretor-f6")).ordem.tarefa, "T-996", "segunda visita da assinatura nova");
  const r7 = await despertar({ root, ator: "diretor-f7" });
  assert.notEqual(r7.ordem?.tarefa, "T-996", "rearmou: dois atores na assinatura nova");
  assert.ok(r7.recusadas.some((x) => x.id === "T-996" && /diretor-f5, diretor-f6/.test(x.motivo)), JSON.stringify(r7.recusadas));

});

test("T-331/OP-1096: linha de tentativa anterior ao campo 'bloqueio' nao conta para o freio, e linha de outra assinatura tambem nao", async (t) => {
  // Sem a assinatura nao ha como saber o que prendia a tarefa na hora da visita, e contar a linha
  // como 'mesma assinatura' apagaria a condicao de retorno que o freio promete.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9611", "aberta");
  await bloquearParaTeste(root, "T-998", "montador-t331c", "OP-9611", "2026-12-01T10:00:00.000Z");
  const arquivo = path.join(root, "T-998", "tentativas.jsonl");
  fs.writeFileSync(arquivo, ["a", "b", "c"].map((x) => JSON.stringify({ ator: `legado-${x}`, estado: "bloqueada" })).join("\n") + "\n");
  assert.equal((await despertar({ root, ator: "diretor-g1", reservar: true })).ordem.tarefa, "T-998", "legado nao freia");
  assert.equal((await despertar({ root, ator: "diretor-g2", reservar: true })).ordem.tarefa, "T-998");
  assert.notEqual((await despertar({ root, ator: "diretor-g3" })).ordem?.tarefa, "T-998", "dois atores com assinatura freiam, os legados nao contaram");

  // Linha de assinatura diferente da vigente nao conta.
  fs.appendFileSync(arquivo, JSON.stringify({ ator: "diretor-g9", estado: "bloqueada", bloqueio: "op=OP-9611;estado=outra;vivas=;pareceres=" }) + "\n");
  escreverOportunidade(oportunidades, "OP-9611", "em_tarefa");
  assert.equal((await despertar({ root, ator: "diretor-g4" })).ordem.tarefa, "T-998", "assinatura nova, nenhuma visita com ela");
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

// Z-097: reescopo que troca o criterio de morte nao pode deixar a versao antiga no corpo `## Instrucoes`.
test("Z-097: reescopo troca o CRITERIO DE MORTE embutido no corpo, e anota quando nao ha coincidencia exata", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const fonteRel = "T-460/outbox/propostas.md", fonte = path.join(root, fonteRel);
  fs.mkdirSync(path.dirname(fonte), { recursive: true });
  fs.writeFileSync(fonte, "proposta\n");
  fs.mkdirSync(path.join(raiz, "research", "oportunidades"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "oportunidades", "OP-461-causa.md"), "---\nid: OP-461\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  const sha = sha256(fs.readFileSync(fonte));
  const reescopar = (id, morte) => reescoparTask(root, id, { ator: "diretor-a", reason: "trocar criterio", fonte: fonteRel, fonteSha256: sha, morte });
  const preparar = async (id, instructions) => {
    await createTask(root, { id, title: "Contrato", role: "agente-cientifico", objective: "obj", instructions, morte: "!= 257 -> defeito", classe: "pesquisa" });
    await transitionTask(root, id, "contexto_pendente", { ator: "diretor-a", reason: "preparar" });
    await transitionTask(root, id, "montando_contexto", { ator: "executor-b", reason: "montar" });
    await transitionTask(root, id, "bloqueada", { ator: "executor-b", reason: "contrato", oportunidade: "OP-461" });
  };
  await preparar("T-461", "Proposta X. CRITERIO DE MORTE: != 257 -> defeito NAO promover claim.");
  await reescopar("T-461", "< 257 -> defeito; > 257 -> compativel");
  const md = fs.readFileSync(path.join(root, "T-461", "tarefa.md"), "utf8");
  assert.match(md, /CRITERIO DE MORTE: < 257 -> defeito; > 257 -> compativel NAO promover claim\./);
  assert.doesNotMatch(md, /!= 257/);
  assert.match(md, /^criterio_de_morte: < 257 -> defeito; > 257 -> compativel$/m);
  assert.doesNotThrow(() => readTask(root, "T-461"), "projecao continua coerente com os eventos");

  // Corpo editado a mao: sem coincidencia exata, anexa nota em vez de adivinhar fronteira.
  await preparar("T-462", "CRITERIO DE MORTE: redacao parafraseada.");
  await reescopar("T-462", "novo criterio");
  const md2 = fs.readFileSync(path.join(root, "T-462", "tarefa.md"), "utf8");
  assert.match(md2, /Nota do reescopo \(evento 000005\)/);
  // Corpo sem o marcador: intacto.
  await preparar("T-463", "Sem criterio embutido.");
  await reescopar("T-463", "outro criterio");
  assert.doesNotMatch(fs.readFileSync(path.join(root, "T-463", "tarefa.md"), "utf8"), /Nota do reescopo|CRITERIO DE MORTE/);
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
    const vazio = escreverParecer(raiz, "T-950", { vazio: true });
    await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
      (e) => e.code === "PARECER_AUSENTE");
    fs.unlinkSync(vazio);
    const bloqueante = escreverParecer(raiz, "T-950", { severidade: "bloqueante" });
    await assert.rejects(
      () => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" }),
      (e) => e.code === "PARECER_BLOQUEANTE_ABERTO",
    );

    // Resolver o parecer abre o degrau. Levantar o bloqueio e fecha-lo, nao contorna-lo.
    fs.writeFileSync(bloqueante, fs.readFileSync(bloqueante, "utf8").replace("estado: aberta", "estado: resolvida"));
    // OP-583: existir e estar resolvido nao autentica uma entrega posterior.
    const parecerResolvido = fs.readFileSync(bloqueante, "utf8");
    for (const estado of ["resolvida", "aberta"]) {
      fs.writeFileSync(bloqueante, parecerResolvido.replace("estado: resolvida", "estado: " + estado)
        .replace(/^atualizado_em:.*$/m, "atualizado_em: 2000-01-01T00:00:00Z"));
      await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
        (e) => e.code === "PARECER_DESATUALIZADO");
    }
    const parecerNovo = parecerResolvido.replace(/^atualizado_em:.*$/m, "atualizado_em: " + new Date().toISOString());
    fs.writeFileSync(bloqueante, parecerNovo.replace("estado: resolvida", "estado: retirada"));
    await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
      (e) => e.code === "PARECER_DESATUALIZADO");
    fs.writeFileSync(bloqueante, parecerNovo);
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
  const leaseAntes698 = fs.readFileSync(path.join(dir, "lease", "lease.md"));
  const eventosAntes698 = readTask(root, id).events.length;
  for (const reason of ["teste-de-porta", "teste de porta", " TESTE DE PORTA. "]) {
    await assert.rejects(() => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason }), (e) => e.code === "ENTREGA_SEM_RELATO");
    assert.deepEqual(fs.readFileSync(path.join(dir, "lease", "lease.md")), leaseAntes698);
    assert.equal(readTask(root, id).events.length, eventosAntes698);
  }
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "primeira entrega" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );
  // OP-698: falhar na entrega nao pode remover a claim que o executor ja detinha.
  assert.deepEqual(fs.readFileSync(path.join(dir, "lease", "lease.md")), leaseAntes698);
  assert.equal(readTask(root, id).events.length, eventosAntes698);
  t.diagnostic(`OP-698 ${new Date().toISOString()}: CODIGO_SEM_INTERFACE preservou lease byte a byte e ${eventosAntes698} eventos`);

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

// OP-716 (T-194): a isencao de OP-571 acima so conhecia a fotografia gravada em `devolvida`.
// Tarefa que volta a `executando` por BLOQUEIO (caso real: T-092, `em_conformidade -> bloqueada
// -> contexto_pendente`) nao passa por `devolvida`, e o portao rodava cheio sobre `.js` que a
// propria tarefa ja tinha entregue e pinado por sha256. A fotografia de referencia passa a ser
// tambem a do ULTIMO `resultado_entregue`, gravada agora nesse evento. Ordem das asercoes: as que
// barram primeiro, e a que passa por ultimo -- rodado contra `tarefas.js` sem o conserto, o teste
// cai exatamente na reentrega byte-identica, com CODIGO_SEM_INTERFACE.
test("OP-716: reentrega que volta por bloqueada pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao do ultimo resultado_entregue", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-716", dir = path.join(root, id);
  await entregar(root, id, "reentrega depois de bloqueio sobre codigo congelado", "exec-A", { somenteContexto: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const novo = path.join(dir, "outbox", "codigo", "novo.js");
  const comInterface = "function medir() { return 1; }\nmodule.exports = { medir };\nif (require.main === module) medir();\n";
  const semInterface = "function medir() { return 1; }\nmedir();\n";
  const resultado = path.join(dir, "outbox", "resultado.md");

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });

  // (1) Primeira entrega: nao ha `resultado_entregue` anterior, entao nao ha fotografia e o
  // portao roda cheio. Regressao negativa: o conserto nao pode abrir a primeira entrega.
  fs.writeFileSync(js, semInterface);
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "primeira entrega sem interface" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );

  // A rota ate um `resultado_entregue` com `.js` sem interface e a mesma de OP-571: entrega com
  // interface, e o byte historico escrito antes de `devolvida` (proxy do codigo anterior ao
  // portao, justificado no teste de OP-571). A reentrega depois da devolucao e o
  // `resultado_entregue` cuja fotografia a volta por bloqueio vai precisar.
  fs.writeFileSync(js, comInterface);
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega original, com interface" });
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: "critico-B" });
  fs.writeFileSync(js, semInterface);
  await transitionTask(root, id, "devolvida", { reason: "defeito de texto: total errado em resultado.md", ator: "integrador-C" });
  const t1 = await transitionTask(root, id, "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t1.claimLease.token });
  fs.writeFileSync(resultado, "resultado com o total corrigido");
  await transitionTask(root, id, "resultado_entregue", { reason: "reentrega: so o texto foi consertado", claimToken: t1.claimLease.token, ator: "exec-A" });

  // A volta por BLOQUEIO, e nao por `devolvida` -- o caminho que OP-571 deixou de fora.
  await transitionTask(root, id, "em_revisao", { reason: "segunda revisao", ator: "critico-B" });
  await transitionTask(root, id, "bloqueada", { reason: "rito sem ator elegivel", ator: "critico-B", oportunidade: "OP-716" });
  await transitionTask(root, id, "contexto_pendente", { reason: "bloqueio caiu", ator: "diretor-D" });
  await transitionTask(root, id, "montando_contexto", { ator: "exec-A" });
  await transitionTask(root, id, "contexto_pronto", { ator: "exec-A" });
  const t2 = await transitionTask(root, id, "reivindicada", { reason: "retomando depois do bloqueio", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t2.claimLease.token });
  fs.writeFileSync(resultado, "resultado da terceira volta");

  // (3, sonda) Primeiro o caso que o conserto abre, por --dry-run (que exerce o mesmo portao sem
  // gravar): e AQUI que `tarefas.js` sem o conserto cai, com CODIGO_SEM_INTERFACE em medir.js.
  fs.writeFileSync(js, semInterface);
  const sonda = await transitionTask(root, id, "resultado_entregue", { reason: "sonda da reentrega byte-identica", claimToken: t2.claimLease.token, ator: "exec-A", dryRun: true });
  assert.equal(sonda.ok, true);

  // (2a) `.js` ALTERADO desde o ultimo `resultado_entregue`: o sha256 nao bate, nao ha isencao.
  fs.writeFileSync(js, "function medir() { return 2; }\nmedir();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js alterado", claimToken: t2.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message),
  );
  // (2b) `.js` NOVO, que nenhum `resultado_entregue` desta tarefa fotografou: portao cheio.
  fs.writeFileSync(js, semInterface);
  fs.writeFileSync(novo, "function outro() {}\noutro();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js novo sem interface", claimToken: t2.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message),
  );
  fs.unlinkSync(novo);

  // (3) O `.js` BYTE-IDENTICO ao do ultimo `resultado_entregue` passa sem ser reescrito.
  const entrega = await transitionTask(root, id, "resultado_entregue", { reason: "reentrega depois do bloqueio, .js intocado", claimToken: t2.claimLease.token, ator: "exec-A" });
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
  // A fotografia e gravada no proprio `resultado_entregue` e sobrevive ao round-trip pelo disco.
  assert.equal(entrega.event.payload.outbox_codigo_sha256, `medir.js=${sha256(Buffer.from(semInterface))}`);
  assert.equal(readTask(root, id).events.at(-1).payload.outbox_codigo_sha256, entrega.event.payload.outbox_codigo_sha256);
});

// OP-773 / OP-798 (T-210): a fotografia de OP-716 e PROSPECTIVA. Cadeia cujo ultimo
// `resultado_entregue` foi gravado antes dela (casos reais: T-092 evento 000010, T-066 evento
// 000015) nao tem `outbox_codigo_sha256` em evento nenhum, e a volta por bloqueio caia no portao
// cheio sobre `.js` que a propria tarefa ja tinha publicado. A referencia passa a ser derivada dos
// blobs de `outbox/codigo/*.js` no commit git que ACRESCENTOU o arquivo desse evento.
//
// Como a fixture chega a um `resultado_entregue` SEM fotografia sem forjar a cadeia: a entrega e
// feita pela maquina de hoje com `outbox/codigo` AUSENTE -- o escritor omite a chave quando nao ha
// `.js` (comentario de `outboxCodigoSha256` em tarefas.js), entao o evento nasce sem ela e o hash
// encadeado e o que `transitionTask` calculou. O `.js` sem interface e escrito DEPOIS do evento e
// ANTES do commit: o commit que acrescenta o evento carrega o blob, que e o que a cadeia antiga
// tem no git. O que o proxy NAO reproduz: a ordem evento/arquivo dentro do commit (na cadeia
// antiga o `.js` existia antes do evento); o portao so compara bytes do disco com o blob, e essa
// ordem nao entra na comparacao.
//
// Ordem das assercoes: a sonda que o conserto abre vem primeiro -- rodado contra `tarefas.js` sem
// o conserto, o teste cai nela, com CODIGO_SEM_INTERFACE em medir.js. Depois as negativas.
test("OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-773", dir = path.join(root, id);
  const git = (...args) => {
    const r = spawnSync("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.invalid", "-c", "commit.gpgsign=false", "-c", "core.autocrlf=false", "-c", "core.hooksPath=.git/sem-ganchos", ...args], { cwd: raiz, encoding: "utf8", windowsHide: true });
    assert.equal(r.status, 0, `git ${args.join(" ")}: ${r.stderr}`);
    return r.stdout;
  };
  git("init", "-q");
  await entregar(root, id, "reentrega de cadeia anterior a fotografia", "exec-A", { somenteContexto: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const novo = path.join(dir, "outbox", "codigo", "novo.js");
  const semInterface = "function medir() { return 1; }\nmedir();\n";
  const resultado = path.join(dir, "outbox", "resultado.md");

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  const primeira = await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega sem outbox/codigo: o evento nasce sem fotografia" });
  assert.equal(primeira.event.payload.outbox_codigo_sha256, undefined, "a fixture precisa de um resultado_entregue SEM fotografia");
  fs.mkdirSync(path.dirname(js), { recursive: true });
  fs.writeFileSync(js, semInterface);
  git("add", "-A");
  git("commit", "-q", "-m", "commit que acrescenta o evento de resultado_entregue e o .js publicado");

  // A volta por BLOQUEIO, como T-092 e T-066.
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  await transitionTask(root, id, "bloqueada", { reason: "rito sem ator elegivel", ator: "critico-B", oportunidade: "OP-773" });
  await transitionTask(root, id, "contexto_pendente", { reason: "bloqueio caiu", ator: "diretor-D" });
  await transitionTask(root, id, "montando_contexto", { ator: "exec-A" });
  await transitionTask(root, id, "contexto_pronto", { ator: "exec-A" });
  const t2 = await transitionTask(root, id, "reivindicada", { reason: "retomando depois do bloqueio", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t2.claimLease.token });
  fs.writeFileSync(resultado, "resultado da segunda volta");
  assert.equal(readTask(root, id).events.some((e) => e.payload.outbox_codigo_sha256), false, "nenhum evento da cadeia grava fotografia");
  const entregarDeNovo = (reason, extra = {}) => transitionTask(root, id, "resultado_entregue", { reason, claimToken: t2.claimLease.token, ator: "exec-A", ...extra });

  // (sonda) `.js` byte-identico ao blob do commit do evento: o portao pula ESTE arquivo.
  const sonda = await entregarDeNovo("sonda da reentrega byte-identica ao blob do commit", { dryRun: true });
  assert.equal(sonda.ok, true);
  assert.equal(fotografiaDeReferencia(readTask(root, id).events, null), `medir.js=${sha256(Buffer.from(semInterface))}`);

  // (negativa 1) `.js` sem interface que NAO estava no commit do evento -- nem solto no disco,
  // nem acrescentado por um commit posterior: so o commit que acrescentou o evento conta.
  fs.writeFileSync(novo, "function outro() {}\noutro();\n");
  await assert.rejects(() => entregarDeNovo("reentrega com .js novo, fora do git"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message));
  git("add", "-A");
  git("commit", "-q", "-m", "commit posterior com .js novo");
  await assert.rejects(() => entregarDeNovo("reentrega com .js novo, de commit posterior"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message));
  fs.unlinkSync(novo);

  // (negativa 2) `.js` do commit com um byte alterado no disco: o sha256 nao bate, sem isencao.
  fs.writeFileSync(js, semInterface.replace("return 1", "return 2"));
  await assert.rejects(() => entregarDeNovo("reentrega com um byte alterado"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message));
  fs.writeFileSync(js, semInterface);

  // (negativa 3) raiz que nao e repositorio git: falha FECHADA -- referencia vazia e portao cheio,
  // com o mesmo `.js` byte-identico que a sonda aceitou. O `.git` e afastado e devolvido.
  fs.renameSync(path.join(raiz, ".git"), path.join(raiz, ".git-afastado"));
  try {
    assert.equal(fotografiaDeReferencia(readTask(root, id).events, null), "");
    await assert.rejects(() => entregarDeNovo("reentrega em raiz sem git"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message));
  } finally {
    fs.renameSync(path.join(raiz, ".git-afastado"), path.join(raiz, ".git"));
  }

  // A reentrega de verdade passa sem reescrever o `.js`, e grava a fotografia de OP-716: a volta
  // seguinte desta cadeia ja nao depende do git.
  const entrega = await entregarDeNovo("reentrega depois do bloqueio, .js intocado");
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
  assert.equal(entrega.event.payload.outbox_codigo_sha256, `medir.js=${sha256(Buffer.from(semInterface))}`);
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
// papel `revisor-integrador` (revisor-integrador.md §3 e §7, e FLUXO.md §6) declara uma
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
    // QUORUM_INSUFICIENTE nem SEPARACAO_VIOLADA, com parecer da nova entrega (OP-583).
    await transitionTask(root, "T-977", "em_revisao", { reason: "segunda revisao, formal corrigido", ator: "critico-977-b" });
    escreverParecer(raiz, "T-977", { ator: "critico-977-b" });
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

// OP-714 (medido em T-138, achado em T-181, consertado em T-183): `contexto_pendente` nao estava
// em `BLOQUEAVEIS` e era o unico estado de trabalho sem saida lateral. Quem julgou a tarefa e a
// ve voltar de `bloqueada` para `contexto_pendente` nao pode monta-la (SEPARACAO_VIOLADA) e nao
// podia bloquea-la: T-138 custou tres despachos (eventos 11 a 13) para sair.
// Reproduzido ANTES: `contexto_pendente -> bloqueada` dava INVALID_TRANSITION.
test("OP-714: quem julgou tira de contexto_pendente por bloqueada com --oportunidade, e cancelada direta continua fechada", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  await entregar(root, "T-714", "Tarefa de teste da saida lateral de contexto_pendente", "exec-714");
  await transitionTask(root, "T-714", "em_revisao", { reason: "abre o merito", ator: "critico-714" });
  escreverOportunidade(oportunidades, "OP-7141", "aberta");
  await transitionTask(root, "T-714", "bloqueada", { reason: "achado do merito", ator: "critico-714", oportunidade: "OP-7141" });

  // A volta continua guardada, sem afrouxar: com OP-7141 aberta reabrir e recusado; encerrada, passa.
  await assert.rejects(
    () => transitionTask(root, "T-714", "contexto_pendente", { reason: "reescopo", ator: "diretor-714" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
  );
  escreverOportunidade(oportunidades, "OP-7141", "encerrada");
  await transitionTask(root, "T-714", "contexto_pendente", { reason: "OP-7141 encerrada, tarefa reescopada", ator: "diretor-714" });

  // Montar continua vedado a quem julgou: era isto que deixava a tarefa sem saida.
  await assert.rejects(
    () => transitionTask(root, "T-714", "montando_contexto", { reason: "montar", ator: "critico-714" }),
    (e) => e.code === "SEPARACAO_VIOLADA",
  );
  // A saida (a) NAO entrou: `cancelada` nao esta em EXIGEM_ATOR, e a aresta direta abriria
  // cancelamento sem ator registrado num estado que ja teve julgamento.
  await assert.rejects(
    () => transitionTask(root, "T-714", "cancelada", { reason: "atalho", ator: "critico-714" }),
    (e) => e.code === "INVALID_TRANSITION",
  );
  // Porta 3 continua valendo na aresta nova. ANTES da mudanca, aqui vinha INVALID_TRANSITION.
  await assert.rejects(
    () => transitionTask(root, "T-714", "bloqueada", { reason: "sem achado", ator: "critico-714" }),
    (e) => { assert.equal(e.code, "BLOQUEIO_SEM_ACHADO", `${e.code}: ${e.message}`); return true; },
  );
  escreverOportunidade(oportunidades, "OP-7142", "aberta");
  const motivo = "quem julgou nao pode montar; achado registrado em OP-7142";
  const saida = await transitionTask(root, "T-714", "bloqueada", { reason: motivo, ator: "critico-714", oportunidade: "OP-7142" });
  assert.equal(saida.state.status, "bloqueada");
  assert.equal(saida.event.payload.estado_anterior, "contexto_pendente");
  assert.equal(saida.event.payload.ator, "critico-714");
  assert.equal(saida.event.payload.motivo, motivo);
  assert.equal(saida.event.payload.oportunidade, "OP-7142");

  // Como em OP-081: o despertar seguinte entrega a tarefa ao diretor e nao oferece montagem.
  const r = await despertar({ root, ator: "diretor-715" });
  assert.equal(r.ordem.tarefa, "T-714");
  assert.equal(r.ordem.papel, "diretor");
  // Cancelar continua ato do diretor a partir de `bloqueada`, com motivo.
  await transitionTask(root, "T-714", "cancelada", { reason: "decisao do diretor: tarefa decomposta", ator: "diretor-715" });
  assert.equal(readTask(root, "T-714").state.status, "cancelada");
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
    escreverParecer(raiz, "T-970", { ator: "agente-b" });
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
    escreverParecer(raiz, "T-980", { severidade: "maior", ator: "agente-autor", vazio: true });
    const gabarito = selecionar(root, "agente-b");
    assert.doesNotMatch(gabarito.ordem.porque, /nao refaca|JA ESCRITO/);
    assert.equal(gabarito.ordem.parecer_ja_escrito, undefined);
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
  const norma = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "FLUXO.md"), "utf8");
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
    escreverParecer(raiz, "T-960", { ator: "critico-B" });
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

// Z-073 (RES-T-136 secao 3.3). `recertificar` regravava `hash_legado` de toda linha da origem
// editada sem ler a fase; em `migrada` isso troca o que o digest certifica — dos bytes migrados
// para o arquivo de hoje. A guarda separa antes de calcular divergentes e dossies.
test("Z-073: recertificar nunca regrava linha em migrada, e conta as que pulou", () => {
  assert(FASES_NAO_RECERTIFICAVEIS.has("migrada"));
  for (const fase of FASES_NAO_RECERTIFICAVEIS) assert(PHASES.has(fase), `fase ${fase} precisa existir no ledger`);
  const linhas = [
    { entidade: "C-1", fase: "preparada" },
    { entidade: "C-2", fase: "validada" },
    { entidade: "C-3", fase: "migrada" },
    { entidade: "C-4", fase: "legado" },
  ];
  const { recertificaveis, puladas } = separarPorFase(linhas);
  assert.deepEqual(recertificaveis.map((r) => r.entidade), ["C-1", "C-2", "C-4"]);
  assert.deepEqual(puladas.map((r) => r.entidade), ["C-3"]);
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
  const artefato = "research/tarefas/T-910/outbox/resultado.md";
  assert.throws(
    () => encerrarOportunidade("OP-910", { motivo, artefato, raiz, papel: "revisor-integrador" }),
    (e) => /RC-T-910/.test(e.message) && /reavaliado/.test(e.message),
  );
  // parecer resolvido: encerra sem atrito
  const limpa = encerrarOportunidade("OP-911", { motivo, artefato, raiz, papel: "revisor-integrador" });
  assert.equal(limpa.pareceres.length, 0);
  assert.match(fs.readFileSync(path.join(ops, "OP-911-causa.md"), "utf8"), /^estado: encerrada$/m);

  // a saida por cima existe, mas fica escrita no historico com o id do parecer
  const porCima = encerrarOportunidade("OP-910", { motivo, artefato, raiz, mesmoComParecer: true, papel: "revisor-integrador" });
  assert.deepEqual(porCima.pareceres, ["RC-T-910"]);
  const log = fs.readFileSync(path.join(ops, "OP-910-causa.log.md"), "utf8");
  assert.ok(log.includes("RC-T-910"), "o parecer superado tem de ficar no historico");
  assert.throws(() => encerrarOportunidade("OP-910", { motivo, artefato, raiz, papel: "revisor-integrador" }), /ja esta encerrada/);
});

test("Z-003: encerrar exige id valido e motivo com substancia", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  assert.throws(() => encerrarOportunidade("nada", { motivo: "x".repeat(30), raiz }), /--id obrigatorio/);
  assert.throws(() => encerrarOportunidade("OP-912", { motivo: "curto", raiz }), /--motivo obrigatorio/);
});

// Z-065. `oportunidade.schema.md:47` exige que `encerrada` aponte o artefato que a resolveu, e
// nada no caminho de `encerrar` cobrava isso: o unico portao (`pareceresBloqueantesDaOrigem`) so
// dispara quando a `origem` casa `/T-[0-9]{2,}/`, e em `OP-018` ele passou vazio. Medido em
// 2026-09-07: 398 documentos em `encerrada`, 218 sem entrada de historico do ato.
test("Z-065: encerrar exige o artefato que resolveu, e o grava na linha do ato", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  // `origem` SEM `T-NNN`, que e a instancia medida (`OP-018`): ali o portao de parecer nao
  // dispara, e ate Z-065 nao restava nenhuma exigencia no caminho de `encerrar`.
  const arquivo = path.join(ops, "OP-920-causa.md");
  fs.writeFileSync(arquivo, "---\nid: OP-920\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: aberta\norigem: retrospectiva:bloqueios-abertos (2026-08-12)\ncriado_em: 2026-09-07\natualizado_em: 2026-09-07\n---\n\n# OP-920 causa\n");
  fs.writeFileSync(arquivo.replace(/\.md$/, ".log.md"), "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------|---------------|\n");

  const motivo = "a causa medida foi consertada fora da tarefa de origem";
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, raiz }), /--artefato obrigatorio/);
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, artefato: "  ", raiz }), /--artefato obrigatorio/);
  // `parseArgs` transforma flag sem valor em "true": aceitar isso gravaria rastro falso
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, artefato: "true", raiz }), /--artefato obrigatorio/);

  const feito = encerrarOportunidade("OP-920", { motivo, artefato: "research/ferramentas/validar.js", raiz, papel: "revisor-integrador" });
  assert.equal(feito.artefato, "research/ferramentas/validar.js");
  assert.match(fs.readFileSync(arquivo, "utf8"), /^estado: encerrada$/m);
  // o rastro vai na MESMA linha do ato que gravou o estado, e com o prefixo que a guarda de
  // `validar.js` procura
  const log = fs.readFileSync(arquivo.replace(/\.md$/, ".log.md"), "utf8");
  assert.match(log, /artefato: research\/ferramentas\/validar\.js/);
  assert.ok(log.includes(motivo), "o motivo original nao pode ser engolido pelo prefixo");
});

// Z-065, a outra metade. `validar.js:300` declarava em comentario a simetria dos tres rotulos,
// mas so `recusada` e `sem_desfecho` viraram codigo: para `encerrada` nao havia verificacao
// nenhuma. Este teste trava as DUAS coisas ao mesmo tempo — que a guarda cobra o rastro do ato
// novo, E que ela nao reprova o acervo, que e a razao de ela ser datada. Medido em 2026-09-07:
// 398 documentos em `encerrada`, 218 sem entrada de historico do ato; uma guarda no molde exato
// da de `sem_desfecho` reprovaria os 218, que e o oposto do servico dela.
test("Z-065: validar cobra o artefato de 'encerrada' no ato novo, e nao reprova o acervo", (t) => {
  const { validateResearch } = require("../ferramentas/validar.js");
  const { appendHistory } = require("../ferramentas/historico.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const arquivo = path.join(ops, "OP-903-fixture.md");
  const historia = `${arquivo.slice(0, -3)}.log.md`;

  // `ato` e null quando o documento foi posto em `encerrada` a mao, que e o caso dos 218.
  const problemas = (ato) => {
    fs.rmSync(historia, { force: true });
    fs.writeFileSync(arquivo, [
      "---", "id: OP-903", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "tipo: defeito", "estado: encerrada",
      "origem: retrospectiva:bloqueios-abertos (2026-08-12)",
      "criado_em: 2026-08-12", "atualizado_em: 2026-09-08", "---", "", "# OP-903 fixture", "",
    ].join("\n"));
    createHistory(arquivo, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-08-12", root: raiz });
    if (ato) appendHistory(arquivo, { motivo: ato.motivo, papel: "sistema", origem: "oportunidades.js encerrar", tipo: "reclassificacao", data: ato.data });
    return validateResearch(raiz).issues.filter((i) => /OP-903/.test(i) && /exige o artefato/.test(i));
  };

  // o ato novo sem artefato e o unico caso acusado
  assert.ok(
    problemas({ data: "2026-09-08", motivo: "a causa foi consertada fora da tarefa de origem" }).some((i) => /exige o artefato/.test(i)),
    "ato de encerramento posterior ao corte sem 'artefato:' tem de ser acusado",
  );
  assert.deepEqual(
    problemas({ data: "2026-09-08", motivo: "artefato: research/ferramentas/validar.js — a causa foi consertada" }),
    [],
    "o mesmo ato com o rastro tem de passar",
  );
  // ACERVO: as duas formas em que os 398 aparecem no disco, e nenhuma pode ser reprovada
  assert.deepEqual(
    problemas({ data: "2026-09-05", motivo: "encerrada antes de --artefato existir" }),
    [],
    "ato anterior ao corte nao pode ser reprovado: quem o gravou nao tinha como saber",
  );
  assert.deepEqual(problemas(null), [], "documento sem ato nenhum (os 218) nao pode ser reprovado");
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

// Z-058: `--papel-alvo agente-cientifico` e o autor DECLARANDO a fila, e o desvio le so o titulo,
// que e heuristica. Ate 2026-09-07 a heuristica vencia a declaracao. Medido no caso real: a
// proposta 3 de `T-105` foi decidida por `agente-3` como oportunidade com
// `papel-alvo: agente-cientifico`, e nasceu na zeladoria como `Z-057` porque o titulo nomeia
// `retrospectiva.js`; so voltou para a fila certa quando um zelador a promoveu a mao (`OP-643`).
test("Z-058: papel-alvo cientifico declarado bloqueia o desvio que o titulo sozinho faria", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // o titulo real de Z-057, encurtado: sem a declaracao, o desvio acontece
  const titulo = "o controle shuffle de RES-T-105 nao separa a multiplicidade, e qualquer conserto "
    + "de retrospectiva.js que passe a acusar N estados publicara um N indistinguivel do acaso";
  const semDeclaracao = rotaDoTitulo(titulo);
  assert.equal(semDeclaracao.fila, "zeladoria");
  assert.equal(semDeclaracao.alvo, "retrospectiva.js");

  // com a declaracao, o MESMO titulo fica na oportunidade
  assert.equal(rotaDoTitulo(titulo, "agente-cientifico"), null);
  assert.equal(rotaDoTitulo(titulo, "  agente-cientifico  "), null);

  // CONTROLE, e sem ele a asercao acima passaria contra um codigo que aceitasse `--papel-alvo`
  // qualquer: o corte e estreito, e papel de FLUXO continua sendo desviado. A fila de
  // oportunidades e so ciencia, e e o papel cientifico que a nomeia.
  for (const papel of ["diretor", "planejador", "zelador", "revisor-critico", "", null, undefined]) {
    const r = rotaDoTitulo(titulo, papel);
    assert.ok(r, `papel de fluxo '${papel}' nao pode bloquear o desvio`);
    assert.equal(r.fila, "zeladoria");
  }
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

  // Z-063: "as duas chamadas" sao duas AGENDAS, e agenda e ator — com o mesmo nome nos dois
  // lados isto pediria que um unico ator recebesse duas ordens na mesma rodada, que e o que
  // DESPERTAR.md secao 7 proibe e a guarda de rodada agora recusa. A colisao que OP-112 mede
  // (perdedor do lock volta ao seletor e pega a proxima) e a mesma com dois atores.
  const resultados = await Promise.all([
    despertar({ root, ator: "critico-b", reservar: true }),
    despertar({ root, ator: "critico-c", reservar: true }),
  ]);

  assert.deepEqual(new Set(resultados.map((r) => r.ordem?.tarefa)), new Set(["T-720", "T-721"]));
  const perdedor = resultados.find((r) => r.ordem?.tarefa === "T-721");
  assert.ok(perdedor.recusadas.some((r) => r.id === "T-720" && /INVALID_TRANSITION/.test(r.motivo)));
  assert.equal(readTask(root, "T-720").state.status, "em_revisao");
  assert.equal(readTask(root, "T-721").state.status, "em_revisao");
});

// Z-063: `DESPERTAR.md` secao 7 diz "uma rodada, uma ordem" e nada em `despertar.js` conferia
// isso — as tres leases existentes sao por TAREFA ou pela FILA, nenhuma por ATOR. Medido em
// T-078 no dia 2026-09-07: `agente-1` chamou `--reservar` tres vezes, a primeira gravou uma
// transicao real e as duas seguintes devolveram uma ordem DIFERENTE, sem recusa e sem rastro.
test("Z-063: a segunda chamada do mesmo ator devolve a MESMA ordem, nao uma segunda", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-760", "Primeira entrega da rodada", "executor-a");
  await entregar(root, "T-761", "Segunda entrega, que nao pode ser aberta", "executor-a");

  const primeira = await despertar({ root, ator: "critico-b", reservar: true });
  assert.ok(primeira.ordem.tarefa);
  assert.equal(primeira.rodada.repetida, false);
  const aberta = primeira.ordem.tarefa;
  const outra = aberta === "T-760" ? "T-761" : "T-760";

  const segunda = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(segunda.rodada.repetida, true, "a repeticao se declara, nao se disfarca de ordem nova");
  assert.deepEqual(segunda.ordem, primeira.ordem, "identica, byte a byte: o agente que reiniciou retoma o mesmo trabalho");
  assert.equal(readTask(root, outra).state.status, "resultado_entregue", "a outra tarefa nao pode ser aberta na mesma rodada");

  // E o caminho de saida existe e e explicito: encerrada a rodada, a proxima serve trabalho novo.
  assert.match(segunda.rodada.como_encerrar, /lease\.js release/);
  encerrarRodada(root, "critico-b");
  const terceira = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(terceira.ordem.tarefa, outra, "rodada encerrada libera a proxima ordem");
});

// Z-063, contrapartida: a guarda protege o ato de SERVIR trabalho, e ordem que bateu numa porta
// nao serviu nada. Sem esta excecao o proprio caminho de recuperacao que DESPERTAR.md secao 2
// manda ("resolve o que a porta pede, e reserva") ficaria preso na ordem congelada.
test("Z-063: ordem que nao reservou nao consome a rodada", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-762", "Entrega com proposta pendente", "executor-a");
  const td = path.join(root, "T-762");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.equal(batida.rodada, undefined, "sem reserva, sem rodada consumida");

  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });
  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.equal(depois.rodada.repetida, false, "a rodada so e consumida quando a ordem de fato reserva");
  assert.equal(readTask(root, "T-762").state.status, "em_revisao");
});

// Z-071: a chamada que segue a porta reavaliava a escada inteira. Medido em 2026-09-10:
// `agente-1` recebeu T-125 com PROPOSTAS_PENDENTES, confirmou as propostas — ja agindo como
// revisor dela — e a segunda chamada trouxe T-077 (escalada) porque a faixa mudou no intervalo.
// Aqui a faixa que aparece no intervalo e a zeladoria, que fica acima de tudo na escada.
test("Z-071: depois de uma porta, a chamada seguinte re-serve a mesma tarefa, nao outra ordem", async (t) => {
  const base = temporaryRoot(t);
  const root = path.join(base, "research", "tarefas");
  const { criar } = require("../ferramentas/zeladoria.js");
  await entregar(root, "T-771", "Entrega com proposta pendente", "executor-a");
  const td = path.join(root, "T-771");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.tarefa, "T-771");
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.match(batida.ordem.reserva_recusada.proxima_chamada, /somente T-771/);

  // No intervalo, nasce trabalho acima na escada.
  criar({ titulo: "corrigir texto operacional de teste", alvo: "research/ferramentas/despertar.js", origem: "Z-071", raiz: path.join(base, "research", "zeladoria"), saida: path.join(base, "fila.md") });
  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });

  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.tarefa, "T-771", "a segunda chamada e a mesma rodada: nao pode trazer a zeladoria");
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.deepEqual(depois.rodada.apos_porta, { tarefa: "T-771", codigo: "PROPOSTAS_PENDENTES" });
  assert.equal(readTask(root, "T-771").state.status, "em_revisao");

  // CONTROLE: a zeladoria estava de fato acima — outro ator, sem vinculo, a recebe. Sem isto a
  // asercao acima passaria contra um codigo em que a zeladoria nunca teria sido servida.
  const outro = await despertar({ root, ator: "critico-c", reservar: true });
  assert.equal(outro.ordem.papel, "zelador");

  // O vinculo foi consumido pela reserva: a repeticao agora e a ordem servida, identica.
  const repetida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(repetida.rodada.repetida, true);
  assert.deepEqual(repetida.ordem, depois.ordem);
});

// Z-071, o lado da recusa: se a tarefa vinculada nao produz mais ordem para este ator, a rodada
// termina vazia — e nao cai na escada, que e o encadeamento que o vinculo existe para impedir.
test("Z-071: tarefa vinculada que nao serve mais este ator encerra a rodada, sem outra ordem", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-772", "Entrega com proposta pendente", "executor-a");
  await entregar(root, "T-773", "Outra entrega servivel", "executor-a");
  const td = path.join(root, "T-772");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.tarefa, "T-772");
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");

  // No intervalo outro ator leva a tarefa a um estado terminal.
  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });
  await transitionTask(root, "T-772", "em_revisao", { ator: "critico-c" });
  await transitionTask(root, "T-772", "cancelada", { ator: "critico-c", reason: "teste" });

  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem, null, "a outra entrega nao pode ser servida na mesma rodada");
  assert.ok(depois.recusadas.some((r) => r.id === "rodada" && /Z-071/.test(r.motivo)));
  assert.equal(readTask(root, "T-773").state.status, "resultado_entregue");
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
  // OP-625: repeticao do mesmo ator nao desaparece dentro do Set.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-antigo", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-barrado", estado: "contexto_pendente", recusa: true }),
    "",
  ].join("\n"));
  r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "repeticao e telemetria, nao escalada");
  assert.deepEqual(r.ordem.tentativas_sem_progresso, ["ator-a"]);
  assert.equal(r.ordem.tentativas_sem_progresso_total, 2, "conta ocorrencias, nao atores nem recusas");
});

// ---------------------------------------------------------------------------------------
// T-170, implementando `DEC-006`: `sem_desfecho` — a saida que a maquina de oportunidades nao
// tinha. `em_tarefa` tinha entrada automatica (`planejar.marcarEmTarefa`) e nenhuma saida, e
// `T-167` mediu 25 oportunidades presas assim, 24 com tarefa `concluida`.
//
// ESTE TESTE REPROVA NA ARVORE SEM O CONSERTO, e reprova por COMPORTAMENTO e nao por simbolo
// ausente. As duas asercoes que caem antes do conserto:
//
//   (b) `validar.js` recusa `estado: sem_desfecho` com "estado de oportunidade invalido" — o
//       documento nao existe para o validador;
//   (c) `despertar.js` descreve a tarefa bloqueada por essa OP com "nao foi localizada em
//       research/oportunidades", frase FALSA: o arquivo esta la e acabou de ser lido. E o ramo
//       vizinho, o de `aceita`/`em_tarefa`, diria "tem tarefa a caminho ou em curso", que e
//       falsa de outro jeito — o rotulo AFIRMA que a tarefa terminou.
//
// As demais travam o que o conserto nao pode quebrar: a OP no estado novo continua fora da
// triagem (senao o laco de recriacao de `DEC-006` secao 2 reabre) e continua sendo bloqueio VIVO.
test("DEC-006/T-170: sem_desfecho e canonico, fica fora da triagem, prende bloqueio e nao e descrito como tarefa a caminho", async (t) => {
  const ESTADO = "sem_desfecho";
  const { STATES: ESTADOS_OP, marcarSemDesfecho } = require("../ferramentas/oportunidades.js");
  const { validateResearch } = require("../ferramentas/validar.js");
  const { ORDEM_OPORTUNIDADE } = require("../ferramentas/painel/quadro.js");

  // (a) canonico nas listas de codigo, e na POSICAO decidida: depois de `em_tarefa`, de onde a
  // aresta sai, e antes das duas que fecham o item.
  assert.ok(ESTADOS_OP.has(ESTADO), `'${ESTADO}' tem de ser estado canonico em oportunidades.js`);
  assert.deepEqual(ORDEM_OPORTUNIDADE, ["aberta", "aceita", "em_tarefa", ESTADO, "recusada", "encerrada"]);
  // A faixa do painel e `lateral` e nao `neutro`: `neutro` e o que a folha chama de "sem estado
  // conhecido", e este estado e conhecido. Lido da fonte porque `publico/` e IIFE de navegador.
  const formato = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "painel", "publico", "formato.js"), "utf8");
  assert.match(formato, new RegExp(`${ESTADO}:\\s*"lateral"`), "o painel tem de pintar o estado novo, e nao cair em 'neutro'");

  // (b) o validador aceita o documento — e continua exigindo a tarefa que terminou sem resolver.
  const raizV = temporaryRoot(t);
  const opsV = path.join(raizV, "research", "oportunidades");
  fs.mkdirSync(opsV, { recursive: true });
  const documento = (corpo) => [
    "---", "id: OP-902", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", `estado: ${ESTADO}`, "origem: fixture de T-170",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "", "# OP-902 — fixture", "", corpo, "",
  ].join("\n");
  const arquivoV = path.join(opsV, "OP-902-fixture.md");
  const historiaV = `${arquivoV.slice(0, -3)}.log.md`;
  const { appendHistory } = require("../ferramentas/historico.js");
  // So as queixas sobre o ESTADO. A raiz temporaria nao tem `RESERVAS.jsonl`, e essa queixa
  // aparece identica antes e depois do conserto — incluir o que nao muda dos dois lados
  // diluiria a asercao que importa.
  //
  // `rastro` escreve o `.log.md` como `oportunidades.js sem-desfecho` o escreve: uma entrada com
  // a origem do ato e a tarefa no motivo. E o que a guarda cobra desde `RC-T-170` achado 3 —
  // antes ela aceitava qualquer `T-NNN` em qualquer posicao, e 636 de 663 documentos do acervo a
  // satisfaziam por acidente (`outbox/codigo/medir-guarda-sem-desfecho.js`, 19:04:32-03:00).
  const problemas = (corpo, rastro) => {
    fs.rmSync(historiaV, { force: true });
    fs.writeFileSync(arquivoV, documento(corpo));
    if (rastro) {
      createHistory(arquivoV, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-09-07", root: raizV });
      appendHistory(arquivoV, { motivo: rastro, papel: "revisor-integrador", origem: "oportunidades.js sem-desfecho", tipo: "reclassificacao" });
    }
    return validateResearch(raizV).issues
      .filter((i) => /OP-902/.test(i) && /estado de oportunidade invalido|exige o rastro do ato/.test(i));
  };
  assert.deepEqual(
    problemas("Encaminhada para T-902, que terminou sem resolver isto.", "T-902 chegou a 'concluida' sem resolver OP-902: respondeu outra pergunta"),
    [],
    `'${ESTADO}' com o rastro do ato nomeando a tarefa tem de passar no validador`,
  );
  assert.ok(
    problemas("Nada aqui nomeia tarefa alguma.").some((i) => /exige o rastro do ato/.test(i)),
    "rotulo sem referente e o mesmo defeito de 'em_tarefa' sem tarefa: o validador tem de pegar",
  );
  // A asercao que a guarda frouxa NAO passava: citar uma tarefa no corpo, sem o ato que moveu o
  // documento, e exatamente a afirmacao sem referente — o `T-NNN` pode ser qualquer um.
  assert.ok(
    problemas("Duplicata de T-902; nada aqui diz que alguma tarefa terminou sem resolver isto.")
      .some((i) => /exige o rastro do ato/.test(i)),
    "citacao solta no corpo nao e rastro: a guarda tem de cobrar a entrada de historico do ato",
  );

  // (d) a triagem NAO aceita a OP de volta, e isso vale dos dois lados do conserto: e a porta
  // que mantem o laco de recriacao fechado sem depender da guarda de duplicata, medida cega em
  // 29 de 29 casos por `T-167`.
  const candidata = { id: "OP-902", estado: ESTADO, oportunidade: "enunciado", morte: "criterio", tipo: "defeito" };
  assert.ok(triar(candidata, []).some((m) => /nao e candidato/.test(m)), "sem_desfecho nao pode voltar a fila do planejador");

  // (c) o despertar: bloqueio VIVO, e a frase que o explica nao afirma tarefa a caminho nem
  // que a oportunidade nao foi localizada.
  const raizD = temporaryRoot(t), rootD = path.join(raizD, "research", "tarefas");
  const opsD = path.join(raizD, "research", "oportunidades");
  fs.mkdirSync(opsD, { recursive: true });
  escreverOportunidade(opsD, "OP-9021", ESTADO);
  await bloquearParaTeste(rootD, "T-902", "montador-902", "OP-9021", "2026-09-07T10:00:00.000Z");
  const r = await despertar({ root: rootD, ator: "diretor-902" });
  assert.equal(r.ordem.tarefa, "T-902");
  assert.equal(r.ordem.estado_da_oportunidade, ESTADO);
  assert.equal(r.ordem.bloqueio_caiu, false, "nada resolveu a OP, entao a causa do bloqueio nao caiu");
  assert.doesNotMatch(r.ordem.porque, /nao foi localizada em research\/oportunidades/,
    `a OP esta no disco e foi lida: dizer o contrario e afirmacao falsa (${r.ordem.porque})`);
  assert.doesNotMatch(r.ordem.porque, /tem tarefa a caminho ou em curso/,
    `o rotulo afirma que a tarefa terminou: dizer que ela esta a caminho e afirmacao falsa (${r.ordem.porque})`);
  assert.match(r.ordem.porque, /NADA a resolveu/);

  // (e) a entrada no estado e ATO COM RASTRO, no molde de `encerrar`: front matter e historico
  // no mesmo ato. E so a partir de `em_tarefa`, e so com tarefa TERMINAL — a faixa
  // `falhou`/`cancelada` foi decidida por T-311 (`DEC-006` secao 6b, nota de 2026-11-28) e tem
  // teste proprio em `oportunidades-faixa-falhou-cancelada.test.js`.
  const raizA = temporaryRoot(t);
  const rootA = path.join(raizA, "research", "tarefas");
  const opsA = path.join(raizA, "research", "oportunidades");
  fs.mkdirSync(opsA, { recursive: true });
  fs.mkdirSync(rootA, { recursive: true });
  const arquivoA = path.join(opsA, "OP-903-fixture.md");
  fs.writeFileSync(arquivoA, [
    "---", "id: OP-903", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", "estado: em_tarefa", "origem: fixture de T-170",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "", "# OP-903 — fixture", "",
    "## Decisao", "", "Aceita pelo planejador em 2026-09-07. Encaminhada para T-903.", "",
  ].join("\n"));
  createHistory(arquivoA, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-09-07", root: raizA });

  // T-904 esta VIVA (`criada`): ate T-311 este caso era `cancelada` e o comando recusava a faixa
  // `falhou`/`cancelada` por falta de regra (`DEC-006` secao 6b). T-311 (OP-670) decidiu a faixa — a
  // regressao dela mora em `oportunidades-faixa-falhou-cancelada.test.js` — e o que continua recusado
  // aqui e tarefa que nao terminou: `sem_desfecho` afirma que nao ha tarefa a caminho.
  await createTask(rootA, { id: "T-904", title: "viva", role: "agente-cientifico", objective: "x", instructions: "x", morte: "x" });
  assert.throws(
    () => marcarSemDesfecho("OP-903", { motivo: "a tarefa ainda esta viva e nada resolveu isto", tarefa: "T-904", raiz: raizA }),
    /so trata tarefa terminal/,
    "com a tarefa viva a frase 'nao ha tarefa a caminho' seria falsa, e a ferramenta tem de recusar dizendo isso",
  );
  assert.match(fs.readFileSync(arquivoA, "utf8"), /^estado: em_tarefa$/m, "recusa nao pode escrever no documento");

  // T-903 percorre o rito ate `concluida`; so entao o ato passa.
  await entregar(rootA, "T-903", "tarefa que terminou sem resolver OP-903", "agente-a");
  await transitionTask(rootA, "T-903", "em_revisao", { reason: "merito", ator: "agente-b" });
  escreverParecer(path.join(raizA, "research"), "T-903");
  await transitionTask(rootA, "T-903", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });
  await transitionTask(rootA, "T-903", "concluida", { reason: "conformidade atestada", ator: "agente-c" });

  const antes = sha256(fs.readFileSync(arquivoA));
  const movida = marcarSemDesfecho("OP-903", {
    motivo: "T-903 respondeu a pergunta que tinha, e a pergunta nao era esta",
    tarefa: "T-903", papel: "revisor-integrador", raiz: raizA,
  });
  assert.equal(movida.estado_anterior, "em_tarefa");
  assert.equal(movida.estado, ESTADO);
  assert.notEqual(sha256(fs.readFileSync(arquivoA)), antes, "o documento tem de mudar: era isso que nao acontecia");
  assert.match(fs.readFileSync(arquivoA, "utf8"), new RegExp(`^estado: ${ESTADO}$`, "m"));
  const historia = fs.readFileSync(`${arquivoA.slice(0, -3)}.log.md`, "utf8");
  assert.match(historia, /T-903/, "o rastro nomeia a tarefa: estado sem rastro e o defeito, nao o conserto");
  assert.match(historia, /sem-desfecho/);

  // A aresta e uma so: de `em_tarefa`. Repetir o ato na OP ja movida e recusado, e a volta para
  // `aceita`/`aberta` nao existe aqui — `DEC-006` secao 5 a barra enquanto a guarda estiver cega.
  assert.throws(
    () => marcarSemDesfecho("OP-903", { motivo: "tentativa de mover de novo, ja fora de em_tarefa", tarefa: "T-903", raiz: raizA }),
    /unica aresta para 'sem_desfecho' sai de 'em_tarefa'/,
  );
});

// ---------------------------------------------------------------------------------------
// T-177 — a cobranca do quorum de nivel 3 na transicao. RC-T-176 achado 1: `linhagensDaTarefa`
// existia, estava exportada e ninguem a chamava fora da CLI da propria catraca, entao o
// quorum de nivel 3 era prosa. Os dois testes abaixo prendem as duas pontas: a cobranca
// DISPARA quando a entrega toca arquivo guardado por ancora, e NAO dispara quando nao toca.
// ---------------------------------------------------------------------------------------
test("T-177: a cobranca de quorum de nivel 3 e estreita — tarefa que nao toca arquivo ancorado transiciona como sempre", async (t) => {
  const { arquivosNivel3Tocados } = require("../ferramentas/tarefas.js");
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "research-t177-quorum-"));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  // A raiz E copia do repositorio (tem `AGENTS.md`), que e a condicao para a cobranca olhar.
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);
  const antigo = new Date("2020-01-01T00:00:00Z");
  fs.utimesSync(agents, antigo, antigo);

  await entregar(root, "T-950", "entrega que nao toca nivel 3", "agente-a");
  await transitionTask(root, "T-950", "em_revisao", { reason: "abre merito", ator: "agente-b" });
  escreverParecer(raiz, "T-950");
  await transitionTask(root, "T-950", "em_conformidade", { reason: "fecha merito", ator: "agente-b" });
  assert.deepEqual(arquivosNivel3Tocados(proj, new Date(Date.now() - 60_000).toISOString()), [], "nenhum arquivo ancorado mudou na janela");
  // Um so rotulo de linhagem entre os tres atores (`agente-a|b|c` colapsam em `agente`), e
  // ainda assim passa: a cobranca de nivel 3 nao se aplica a esta entrega.
  await transitionTask(root, "T-950", "concluida", { reason: "conformidade atestada", ator: "agente-c" });
  assert.equal(readTask(root, "T-950").state.status, "concluida");
});

test("T-177: entrega que toca arquivo ancorado so fecha com 3 linhagens com papel", async (t) => {
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "research-t177-n3-"));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);

  // Caso B — a entrega toca `AGENTS.md` e so o executor conta (DEC-014, T-312): `critico` e `integrador`
  // sao nome de papel puro e nao sao linhagens; antes eram `agente-a|b|c`, que valem 3 desde DEC-014.
  await entregar(root, "T-951", "entrega que toca nivel 3", "agente-a");
  await transitionTask(root, "T-951", "em_revisao", { reason: "abre merito", ator: "critico" });
  escreverParecer(raiz, "T-951");
  await transitionTask(root, "T-951", "em_conformidade", { reason: "fecha merito", ator: "critico" });
  const agora = new Date();
  fs.utimesSync(agents, agora, agora);
  await assert.rejects(
    () => transitionTask(root, "T-951", "concluida", { reason: "conformidade atestada", ator: "integrador" }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE" && /AGENTS\.md/.test(e.message),
  );
  // A mesma porta responde igual em conferencia: `--dry-run` exerce a cobranca.
  await assert.rejects(
    () => transitionTask(root, "T-951", "concluida", { reason: "so conferindo", ator: "integrador", dryRun: true }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE",
  );

  // Caso C — mesma entrega de nivel 3, tres linhagens de verdade: passa.
  // T-317: com o quorum atingido, `concluida` tambem confere a catraca (CATRACA_N3_REPROVADA), e a
  // raiz desta fixture so tinha `AGENTS.md`: `conferir` reprovava por arquivo ausente. Os arquivos
  // ancorados entram na raiz, copiados byte a byte, para a catraca ficar verde pelo motivo certo.
  // T-318: os arquivos de teste de TESTES_QUORUM tambem entram (a catraca confere que cada teste de quorum existe).
  const { ARQUIVOS_ANCORADOS, TESTES_QUORUM } = require("../ferramentas/catraca-normativa.js");
  for (const rel of [...ARQUIVOS_ANCORADOS, ...TESTES_QUORUM.map((t) => t.arquivo)].filter((r) => r !== "AGENTS.md")) {
    fs.mkdirSync(path.dirname(path.join(proj, rel)), { recursive: true });
    fs.copyFileSync(path.join(PROJECT_ROOT, rel), path.join(proj, rel));
  }
  await entregar(root, "T-952", "entrega de nivel 3 com quorum", "agente-1");
  await transitionTask(root, "T-952", "em_revisao", { reason: "abre merito", ator: "auditoria" });
  escreverParecer(raiz, "T-952");
  await transitionTask(root, "T-952", "em_conformidade", { reason: "fecha merito", ator: "auditoria" });
  const agora2 = new Date();
  fs.utimesSync(agents, agora2, agora2);
  await transitionTask(root, "T-952", "concluida", { reason: "conformidade atestada", ator: "opus-3" });

  // Caso D (DEC-013, DEC-014) — tres nomes de papel puros: nao sao linhagens. Com DEC-014 `critico-x` ja
  // conta (e rotulo de subagente), entao o caso usa o nome de papel exato.
  await entregar(root, "T-953", "entrega de nivel 3 com nomes de papel", "executor");
  await transitionTask(root, "T-953", "em_revisao", { reason: "abre merito", ator: "critico" });
  escreverParecer(raiz, "T-953");
  await transitionTask(root, "T-953", "em_conformidade", { reason: "fecha merito", ator: "critico" });
  const agora3 = new Date();
  fs.utimesSync(agents, agora3, agora3);
  await assert.rejects(
    () => transitionTask(root, "T-953", "concluida", { reason: "conformidade atestada", ator: "integrador" }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE" && /nome de papel/.test(e.message),
  );
  assert.equal(readTask(root, "T-952").state.status, "concluida");
});

// T-307 (OP-1018, leitura C). `encerrarOportunidade` aceitava encerrar de qualquer estado e de
// qualquer papel (medido antes do conserto: 5 de 5 origens; 10 chamadas em `operacao.test.js`,
// nenhuma com papel, por `T-307/outbox/codigo/medir-chamadores-sem-papel.js`). A norma passa a
// escrever `aberta`, `aceita` e `em_tarefa` como origens e o `revisor-integrador` como unico
// papel. O teste trava: as tres origens aceitas COM o papel; as tres recusadas SEM papel e com
// OUTRO papel; `recusada` recusada ate com o papel certo, nomeando aresta e secao; e que a OP
// recusada nao muda de estado nem ganha historico do ato. T-315 (OP-1028) acrescentou
// `sem_desfecho` as origens aceitas (`research/testes/oportunidades-saida-sem-desfecho.test.js`);
// antes dele este teste a travava como recusa.
test("T-307/T-315: encerrar so aceita aberta, aceita, em_tarefa e sem_desfecho, e so do revisor-integrador (FLUXO.md §7)", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const motivo = "T-307: o artefato resolveu a oportunidade e o criterio foi reconferido";
  const artefato = "research/ferramentas/oportunidades.js";
  const fixture = (estado) => {
    const raiz = temporaryRoot(t);
    const ops = path.join(raiz, "research", "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const arquivo = path.join(ops, "OP-950-causa.md");
    fs.writeFileSync(arquivo, `---\nid: OP-950\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: ${estado}\norigem: fixture sem tarefa\ncriado_em: 2026-11-27\natualizado_em: 2026-11-27\n---\n\n# OP-950 causa\n`);
    const log = arquivo.replace(/\.md$/, ".log.md");
    fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
    return { raiz, arquivo, log };
  };
  const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
  const intacta = (f, estado, rotulo) => {
    assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: o estado nao pode mudar`);
    assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /oportunidades\.js encerrar/, `${rotulo}: recusa nao grava historico`);
  };

  for (const estado of ["aberta", "aceita", "em_tarefa", "sem_desfecho"]) {
    const f = fixture(estado);
    // sem papel e com outro papel: recusa nomeando o papel exigido
    assert.throws(() => encerrarOportunidade("OP-950", { motivo, artefato, raiz: f.raiz }), (e) => /--papel revisor-integrador/.test(e.message) && /ausente/.test(e.message), `${estado} sem papel`);
    intacta(f, estado, `${estado} sem papel`);
    assert.throws(() => encerrarOportunidade("OP-950", { motivo, artefato, papel: "planejador", raiz: f.raiz }), (e) => /--papel revisor-integrador/.test(e.message) && /'planejador'/.test(e.message), `${estado} com outro papel`);
    intacta(f, estado, `${estado} com outro papel`);
    // com o papel certo: encerra e grava o historico do ato
    const feito = encerrarOportunidade("OP-950", { motivo, artefato, papel: "revisor-integrador", raiz: f.raiz });
    assert.equal(feito.id, "OP-950");
    assert.equal(estadoDe(f.arquivo), "encerrada", `${estado} -> encerrada tem de passar com o papel certo`);
    assert.match(fs.readFileSync(f.log, "utf8"), /revisor-integrador \| oportunidades\.js encerrar/, `${estado}: o ato grava historico com o papel`);
  }

  for (const estado of ["recusada"]) {
    const f = fixture(estado);
    assert.throws(
      () => encerrarOportunidade("OP-950", { motivo, artefato, papel: "revisor-integrador", raiz: f.raiz }),
      (e) => e.message.includes(`aresta ${estado} -> encerrada`) && /FLUXO\.md secao 7/.test(e.message),
      `${estado} -> encerrada tem de ser recusada nomeando aresta e secao, ate com o papel certo`,
    );
    intacta(f, estado, estado);
  }

  // a guarda de duplicata continua antes da de origem: encerrada nao vira "aresta inexistente"
  const g = fixture("encerrada");
  assert.throws(() => encerrarOportunidade("OP-950", { motivo, artefato, papel: "revisor-integrador", raiz: g.raiz }), /ja esta encerrada/);
});

// T-308 (Z-109 parte a, OP-1018 leitura C). `aberta -> aceita` era a unica aresta da secao 5 de
// `FLUXO.md` sem comando: nenhum arquivo de `research/ferramentas/` escrevia
// `estado: aceita` (medido por `T-308/outbox/codigo/medir-escritores-aceita.js`). O teste trava
// a aresta nova: `aberta` aceita com `--papel planejador` e grava estado, data e historico no
// mesmo ato; as cinco outras origens, a falta de motivo, a falta de papel e outro papel sao
// recusadas sem tocar o arquivo nem o historico; parecer bloqueante aberto contra a origem
// recusa, e `--mesmo-com-parecer` o supera dizendo isso no historico.
test("T-308: aceitar so sai de aberta, so do planejador, com motivo, e escreve estado e historico no mesmo ato (FLUXO.md §7)", (t) => {
  const { aceitarOportunidade } = require("../ferramentas/oportunidades.js");
  const motivo = "T-308: criterio de DEC-004 satisfeito e destino tarefa";
  const fixture = (estado, origem = "fixture sem tarefa") => {
    const raiz = temporaryRoot(t);
    const ops = path.join(raiz, "research", "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const arquivo = path.join(ops, "OP-951-causa.md");
    fs.writeFileSync(arquivo, `---\nid: OP-951\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: ${estado}\norigem: ${origem}\ncriado_em: 2026-11-01\natualizado_em: 2026-11-01\n---\n\n# OP-951 causa\n`);
    const log = arquivo.replace(/\.md$/, ".log.md");
    fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
    return { raiz, arquivo, log };
  };
  const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
  const intacta = (f, estado, rotulo) => {
    assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: o estado nao pode mudar`);
    assert.match(fs.readFileSync(f.arquivo, "utf8"), /^atualizado_em: 2026-11-01$/m, `${rotulo}: atualizado_em nao pode mudar`);
    assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /oportunidades\.js aceitar/, `${rotulo}: recusa nao grava historico`);
  };

  // aberta + planejador + motivo: aceita, e o ato escreve estado, data e a linha do historico juntos
  const ok = fixture("aberta");
  const feito = aceitarOportunidade("OP-951", { motivo, papel: "planejador", raiz: ok.raiz });
  assert.equal(feito.id, "OP-951");
  assert.equal(feito.estado_anterior, "aberta");
  assert.equal(feito.estado, "aceita");
  assert.equal(estadoDe(ok.arquivo), "aceita");
  assert.doesNotMatch(fs.readFileSync(ok.arquivo, "utf8"), /^atualizado_em: 2026-11-01$/m, "atualizado_em tem de avancar no mesmo ato");
  const historico = fs.readFileSync(ok.log, "utf8");
  assert.match(historico, /planejador \| oportunidades\.js aceitar \| reclassificacao \|/, "o ato grava historico com papel, origem e tipo");
  assert.ok(historico.includes(motivo), "o --motivo vai para a linha do historico");

  // as cinco origens que nao sao `aberta`: recusa nomeando aresta e secao, ate com o papel certo
  for (const estado of ["aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]) {
    const f = fixture(estado);
    assert.throws(
      () => aceitarOportunidade("OP-951", { motivo, papel: "planejador", raiz: f.raiz }),
      (e) => e.message.includes(`${estado} -> aceita`) && /FLUXO\.md secao 7/.test(e.message),
      `${estado} -> aceita tem de ser recusada nomeando aresta e secao`,
    );
    intacta(f, estado, estado);
  }

  // motivo ausente, curto ou so "true" da CLI: recusa
  for (const ruim of [undefined, null, "", "curto", "true"]) {
    const f = fixture("aberta");
    assert.throws(() => aceitarOportunidade("OP-951", { motivo: ruim, papel: "planejador", raiz: f.raiz }), /--motivo obrigatorio/, `motivo ${JSON.stringify(ruim)}`);
    intacta(f, "aberta", `motivo ${JSON.stringify(ruim)}`);
  }

  // papel ausente e papel diferente (rotulo declarado, comparado como texto): recusa nomeando o exigido
  for (const papel of [undefined, null, "", "revisor-integrador", "agente-cientifico", "Planejador"]) {
    const f = fixture("aberta");
    assert.throws(
      () => aceitarOportunidade("OP-951", { motivo, papel, raiz: f.raiz }),
      (e) => /--papel planejador/.test(e.message) && (papel ? e.message.includes(`'${papel}'`) : /ausente/.test(e.message)),
      `papel ${JSON.stringify(papel)}`,
    );
    intacta(f, "aberta", `papel ${JSON.stringify(papel)}`);
  }

  // id fora do formato e OP inexistente
  assert.throws(() => aceitarOportunidade("951", { motivo, papel: "planejador", raiz: ok.raiz }), /--id obrigatorio/);
  assert.throws(() => aceitarOportunidade("OP-952", { motivo, papel: "planejador", raiz: ok.raiz }), /nao encontrada/);

  // parecer bloqueante aberto contra a tarefa de origem: recusa como encerrar recusa; o contorno
  // exige --mesmo-com-parecer e deixa a marca no historico
  const bloqueada = fixture("aberta", "T-960 (diretor)");
  const revisoes = path.join(bloqueada.raiz, "research", "revisoes");
  fs.mkdirSync(revisoes, { recursive: true });
  fs.writeFileSync(path.join(revisoes, "RC-T-960.md"), "---\nid: RC-T-960\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-960\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-960\n");
  assert.throws(
    () => aceitarOportunidade("OP-951", { motivo, papel: "planejador", raiz: bloqueada.raiz }),
    (e) => /RC-T-960/.test(e.message) && /reavaliado/.test(e.message),
  );
  intacta(bloqueada, "aberta", "parecer bloqueante");
  const porCima = aceitarOportunidade("OP-951", { motivo, papel: "planejador", mesmoComParecer: true, raiz: bloqueada.raiz });
  assert.deepEqual(porCima.pareceres, ["RC-T-960"]);
  assert.equal(estadoDe(bloqueada.arquivo), "aceita");
  assert.ok(fs.readFileSync(bloqueada.log, "utf8").includes("RC-T-960"), "o parecer superado tem de ficar no historico");
});

// T-309 (Z-109 parte b; decisao do dono de 2026-11-27, DEC-006 §6d/§6e). `create --oportunidade
// OP-NNN` grava o vinculo no evento `tarefa.criada` e leva a OP `aberta`/`aceita` a `em_tarefa`,
// com a mesma marca e a mesma linha de historico de `planejar.marcarEmTarefa`. O teste trava:
// (1) as duas origens aceitas, o vinculo no evento (cadeia de hashes intacta), a marca no corpo e
// a linha do `.log.md`; (2) as recusas — formato, ator, inexistente, quatro estados fora da fila,
// tarefa em curso ja vinculada — sem criar pasta de tarefa nem tocar a OP; (3) tarefa terminal
// nao trava uma nova; (4) `create` sem a flag inalterado; (5) falha na escrita da OP desfaz a
// tarefa (ordem dos atos); (6) `planejar.js` e `tarefas.js` escrevem o MESMO texto.
test("T-309: create --oportunidade vincula no evento e move a OP aberta/aceita para em_tarefa; recusas nao deixam rastro", async (t) => {
  const { readTask: lerTarefa, verifyEvents: verificar, readEvents: lerEventos } = require("../ferramentas/tarefas.js");
  const morte = "criterio de teste: a asercao seguinte nao se sustenta";
  const base = { morte, title: "Resolver a OP", objective: "Resolver.", role: "agente-cientifico", instructions: "Execute." };
  const fixture = (estado) => {
    const raiz = temporaryRoot(t);
    const ops = path.join(raiz, "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const arquivo = path.join(ops, "OP-951-causa.md");
    const texto = `---\nid: OP-951\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: ${estado}\norigem: fixture sem tarefa\ncriado_em: 2026-11-01\natualizado_em: 2026-11-01\n---\n\n# OP-951 causa\n\n## Decisão\n\nTexto da decisao que nao pode sumir.\n`;
    fs.writeFileSync(arquivo, texto);
    const log = arquivo.replace(/\.md$/, ".log.md");
    fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
    return { raiz, tasks: path.join(raiz, "tarefas"), arquivo, log, texto };
  };
  const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
  const pastas = (tasks) => (fs.existsSync(tasks) ? fs.readdirSync(tasks).filter((n) => /^T-\d+$/.test(n)) : []);
  const intacta = (f, estado, rotulo) => {
    assert.equal(fs.readFileSync(f.arquivo, "utf8"), f.texto, `${rotulo}: a OP nao pode mudar um byte`);
    assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: estado`);
    assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /tarefas\.js create/, `${rotulo}: recusa nao grava historico`);
  };

  // (1) aberta e aceita viram em_tarefa, com vinculo no evento e rastro no corpo e no historico
  for (const estado of ["aberta", "aceita"]) {
    const f = fixture(estado);
    const feito = await createTask(f.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" });
    assert.equal(feito.state.id, "T-001");
    assert.deepEqual(feito.oportunidade, { id: "OP-951", estado_anterior: estado, estado: "em_tarefa" });
    const eventos = lerEventos(path.join(f.tasks, "T-001"));
    assert.equal(eventos[0].type, "tarefa.criada");
    assert.equal(eventos[0].payload.oportunidade, "OP-951", `${estado}: o vinculo vai no payload de tarefa.criada`);
    assert.equal(lerTarefa(f.tasks, "T-001").state.status, "criada", "a cadeia releia sem divergencia de hash");
    assert.ok(verificar(eventos, "T-001") !== false, "verifyEvents aceita o evento com o campo novo");
    assert.equal(estadoDe(f.arquivo), "em_tarefa");
    const corpo = fs.readFileSync(f.arquivo, "utf8");
    assert.doesNotMatch(corpo, /^atualizado_em: 2026-11-01$/m, "atualizado_em avanca no mesmo ato");
    assert.match(corpo, /\*\*Aceita pelo planejador em \d{4}-\d{2}-\d{2} por `diretor-teste`\.\*\* Encaminhada para `T-001`\./);
    assert.ok(corpo.indexOf("Encaminhada para `T-001`") < corpo.indexOf("Texto da decisao que nao pode sumir."), "a marca entra abaixo do titulo e preserva o resto");
    const historico = fs.readFileSync(f.log, "utf8");
    assert.match(historico, /planejador \| tarefas\.js create \| reclassificacao \|/);
    assert.ok(historico.includes("triada por diretor-teste; aceita pelo planejador e encaminhada para T-001; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada"));
  }

  // (2) recusas: formato, ator, inexistente, quatro estados fora da fila — nenhuma cria pasta nem toca a OP
  const recusa = async (f, estado, input, codigo, rotulo, msg) => {
    const antes = pastas(f.tasks);
    await assert.rejects(() => createTask(f.tasks, { ...base, ator: "diretor-teste", ...input }), (e) => e.code === codigo && (!msg || msg.test(e.message)), rotulo);
    assert.deepEqual(pastas(f.tasks), antes, `${rotulo}: nenhuma pasta de tarefa pode nascer`);
    intacta(f, estado, rotulo);
  };
  for (const ruim of ["951", "OP-12", "op-951", "OP-951 ", "OP-951x", "true", true, ""]) {
    const f = fixture("aberta");
    // "OP-951 " com espaco e aparado de proposito pelo `trim`; so ele e aceito entre os ruins
    if (ruim === "OP-951 ") { const feito = await createTask(f.tasks, { ...base, oportunidade: ruim, ator: "a-teste" }); assert.equal(feito.oportunidade.id, "OP-951"); continue; }
    await recusa(f, "aberta", { oportunidade: ruim }, "OPORTUNIDADE_INVALIDA", `formato ${JSON.stringify(ruim)}`);
  }
  for (const semAtor of [undefined, "", "true", true]) {
    const f = fixture("aberta");
    await recusa(f, "aberta", { oportunidade: "OP-951", ator: semAtor }, "OPORTUNIDADE_SEM_ATOR", `ator ${JSON.stringify(semAtor)}`);
  }
  await recusa(fixture("aberta"), "aberta", { oportunidade: "OP-952" }, "OPORTUNIDADE_INEXISTENTE", "OP inexistente", /OP-952 nao existe/);
  for (const estado of ["em_tarefa", "encerrada", "recusada", "sem_desfecho"]) {
    const f = fixture(estado);
    await recusa(f, estado, { oportunidade: "OP-951" }, "OPORTUNIDADE_FORA_DA_FILA", estado, new RegExp(`${estado} -> em_tarefa nao existe em research/governanca/FLUXO\\.md secao 7`));
  }

  // tarefa em curso ja vinculada: marcacao incompleta (OP devolvida a aberta) NAO ganha segunda tarefa
  const dupla = fixture("aberta");
  await createTask(dupla.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" });
  fs.writeFileSync(dupla.arquivo, dupla.texto); // simula a marcacao perdida: OP volta a aberta, a tarefa T-001 segue viva
  fs.writeFileSync(dupla.log, fs.readFileSync(dupla.log, "utf8").split("\n").filter((l) => !/tarefas\.js create/.test(l)).join("\n"));
  await recusa(dupla, "aberta", { oportunidade: "OP-951" }, "OPORTUNIDADE_JA_TEM_TAREFA", "OP com tarefa em curso", /T-001 \(criada\)/);
  assert.deepEqual(pastas(dupla.tasks), ["T-001"]);
  // (3) a mesma tarefa em estado terminal nao trava: a OP volta a ser candidata, e uma nova e legitima
  await transitionTask(dupla.tasks, "T-001", "cancelada", { ator: "diretor-teste", reason: "teste" });
  const segunda = await createTask(dupla.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" });
  assert.equal(segunda.state.id, "T-002");
  assert.equal(estadoDe(dupla.arquivo), "em_tarefa");

  // (4) sem --oportunidade create e o de sempre: sem campo no payload, OP intocada, --ator ignorado
  const sem = fixture("aberta");
  const plain = await createTask(sem.tasks, { ...base, ator: "ignorado" });
  assert.equal(plain.oportunidade, undefined);
  assert.equal(Object.hasOwn(lerEventos(path.join(sem.tasks, "T-001"))[0].payload, "oportunidade"), false);
  intacta(sem, "aberta", "create sem --oportunidade");

  // (5) ordem dos atos: se a escrita na OP falha, a tarefa NAO fica e a OP volta ao que era
  const falha = fixture("aberta");
  const escreverReal = fs.writeFileSync;
  fs.writeFileSync = function (alvo, ...resto) {
    const r = escreverReal.call(this, alvo, ...resto);
    // grava e DEPOIS falha: o arquivo da OP ja mudou, e quem desfaz tem de devolve-lo ao que era
    if (String(alvo) === falha.arquivo && String(resto[0]).includes("estado: em_tarefa")) throw new Error("disco cheio (simulado)");
    return r;
  };
  try {
    await assert.rejects(() => createTask(falha.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" }), /disco cheio/);
  } finally { fs.writeFileSync = escreverReal; }
  assert.deepEqual(pastas(falha.tasks), [], "a tarefa desaparece junto com a escrita que falhou");
  intacta(falha, "aberta", "falha na escrita da OP");
  const refeita = await createTask(falha.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" });
  assert.equal(refeita.state.id, "T-001", "o id desfeito volta a ser o proximo");

  // (6) UMA funcao: planejar.js e tarefas.js escrevem a mesma marca e o mesmo motivo; so a origem difere
  const { marcarEmTarefa } = require("../ferramentas/marcar-em-tarefa.js");
  const a = fixture("aberta"), b = fixture("aberta");
  marcarEmTarefa(a.arquivo, "T-777", { ator: "x-teste", origem: "planejar.js", data: "2026-11-28" });
  marcarEmTarefa(b.arquivo, "T-777", { ator: "x-teste", origem: "tarefas.js create", data: "2026-11-28" });
  assert.equal(fs.readFileSync(a.arquivo, "utf8"), fs.readFileSync(b.arquivo, "utf8"));
  const linha = (f) => fs.readFileSync(f.log, "utf8").split("\n").find((l) => /reclassificacao/.test(l)).replace(/planejar\.js|tarefas\.js create/, "ORIGEM");
  assert.equal(linha(a), linha(b));
  const planejarFonte = fs.readFileSync(path.join(__dirname, "..", "ferramentas", "planejar.js"), "utf8");
  assert.doesNotMatch(planejarFonte, /Aceita pelo planejador em/, "o texto da marca nao pode ser copiado de volta para planejar.js");
});

// T-277 (OP-935): `reivindicada -> reivindicada` e a readquirida da claim de 5 min VENCIDA pelo seu
// proprio dono. Fecha o caminho P2 que T-273 deixou aberto (`devolvida -> reivindicada -> executando`,
// medido 1/5 em RES-T-273 secao 3) SEM elevar CLAIM_TTL_MS, que reprovaria o teste de OP-426/OP-446
// (execucao ganha janela propria) por apagar a deteccao de reivindicacao nao iniciada em 5 min.
// O relogio e falseado por Date.now (mesma tecnica do harness de T-273/T-277), restaurado no finally.
async function ateDevolvidaT277(raiz, root, id, executor) {
  await entregar(root, id, "T-277 devolvida", executor);
  await transitionTask(root, id, "em_revisao", { reason: "abre merito", ator: "critico-277" });
  escreverParecer(raiz, id, { ator: "critico-277" });
  await transitionTask(root, id, "em_conformidade", { reason: "fecha merito", ator: "critico-277" });
  await transitionTask(root, id, "devolvida", { reason: "defeito formal", ator: "integrador-277" });
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), "resultado consertado");
}
async function comRelogioFalso(corpo) {
  const real = Date.now.bind(Date); let deslocamento = 0;
  Date.now = () => real() + deslocamento;
  try { return await corpo((min) => { deslocamento += min * 60_000; }); } finally { Date.now = real; }
}
const codigoDe = async (fn) => { try { await fn(); return "ACEITA"; } catch (e) { return e.code || "ERRO"; } };

test("T-277: o dono readquire a claim vencida (devolvida -> reivindicada -> 6 min -> reivindicada -> executando) e a janela segue de 5 min", async (t) => {
  const { CLAIM_TTL_MS } = require("../ferramentas/tarefas.js");
  assert.equal(CLAIM_TTL_MS, 5 * 60 * 1000, "T-277 nao toca o TTL: o teste de OP-426/OP-446 depende dele");
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await ateDevolvidaT277(raiz, root, "T-277", "exec-277");
  await comRelogioFalso(async (avancar) => {
    const c1 = await transitionTask(root, "T-277", "reivindicada", { ator: "exec-277" });
    avancar(6);
    // controle: a falha que T-273 fixou continua sendo a de quem tenta executar com a claim vencida
    await assert.rejects(() => transitionTask(root, "T-277", "executando", { claimToken: c1.claimLease.token }), (e) => e.code === "CLAIM_LEASE_REQUIRED");
    const c2 = await transitionTask(root, "T-277", "reivindicada", { ator: "exec-277" });
    assert.equal(c2.state.status, "reivindicada");
    assert.notEqual(c2.claimLease.token, c1.claimLease.token, "readquirir emite token novo");
    const lease = readLease(path.join(root, "T-277", "lease"));
    assert.equal(Date.parse(lease.expiresAt) - Date.parse(lease.createdAt), CLAIM_TTL_MS, "a readquirida tem a janela de 5 min, nao a de execucao");
    await assert.rejects(() => transitionTask(root, "T-277", "executando", { claimToken: c1.claimLease.token }), (e) => e.code === "CLAIM_LEASE_REQUIRED", "o token antigo nao volta");
    const r = await transitionTask(root, "T-277", "executando", { claimToken: c2.claimLease.token });
    assert.equal(r.state.status, "executando");
  });
});

test("T-277: a readquirida recusa quem nao e o dono, o julgador, lease viva, sem ator, lease ausente e a corrida", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await ateDevolvidaT277(raiz, root, "T-278", "exec-277");
  await comRelogioFalso(async (avancar) => {
    const c = await transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" });
    // lease VIVA: nem o dono readquire, nem a renovacao com token vivo vira readquirida
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" })), "LEASE_BUSY");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-outro" })), "LEASE_BUSY");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277", claimToken: c.claimLease.token })), "LEASE_BUSY");
    avancar(6);
    // lease vencida: so o dono
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-outro" })), "SEPARACAO_VIOLADA");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "integrador-277" })), "SEPARACAO_VIOLADA");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "critico-277" })), "SEPARACAO_VIOLADA");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", {})), "ATOR_OBRIGATORIO");
    // duas chamadas do dono ao mesmo tempo: exatamente uma ganha
    const corrida = await Promise.all([codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" })), codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" }))]);
    assert.equal(corrida.filter((x) => x === "ACEITA").length, 1, corrida.join("/"));
    // lease ausente (liberada): nao ha claim a readquirir
    const viva = readLease(path.join(root, "T-278", "lease"));
    releaseLease(path.join(root, "T-278", "lease"), viva.token);
    avancar(6);
    assert.notEqual(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" })), "ACEITA");
  });
});

test("T-277: a aresta nao vaza para fora de reivindicada", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-279", "T-277 fora de reivindicada", "exec-277", { somenteContexto: true });
  // contexto_pronto -> reivindicada continua valendo; a autoaresta so existe depois dela
  assert.equal(await codigoDe(() => transitionTask(root, "T-279", "contexto_pronto", { ator: "exec-277" })), "INVALID_TRANSITION");
  const c = await transitionTask(root, "T-279", "reivindicada", { ator: "exec-277" });
  await transitionTask(root, "T-279", "executando", { claimToken: c.claimLease.token });
  assert.equal(await codigoDe(() => transitionTask(root, "T-279", "reivindicada", { ator: "exec-277" })), "INVALID_TRANSITION", "executando -> reivindicada segue proibida");
});

## research/oportunidades/OP-581-degrau-13-sem-freio-serve-t-080-por-35-rodadas-e-os-degraus-.md

---
id: OP-581
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: sem_desfecho
origem: Z-047
papel_alvo: diretor
criado_em: 2026-09-03
atualizado_em: 2026-09-14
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

## research/zeladoria/Z-047-fechar-o-caminho-ate-os-degraus-de-lab-freio-no-degrau-13-co.md

---
id: Z-047
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: agente-1
op: OP-581
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Z-047 — fechar o caminho ate os degraus de lab: freio no degrau 13, contador do freio separado do degrau 7, o porque que promete cadeia falsa em 9 de 13, e os dois filtros que o degrau novo nao herdou

## O que esta errado

Cinco achados, de três revisões adversariais independentes que convergiram. Os dois primeiros são o que impede a escada de chegar nos degraus de lab; os três últimos são dívida da rodada anterior.

**1. O degrau 13 não tem freio, e é o muro.** Simuladas 82 rodadas sobre cópia da fila real: depois de os 13 pareceres fecharem e as 4 tarefas de causa caída serem reabertas, **`T-080` é servida 35 rodadas seguidas** — `bloqueadas[0]` para sempre, sem lease, sem transição, sem escalada. Os degraus de lab nunca são alcançados. Provado por remoção: tirando as 17 pastas bloqueadas da cópia, a escada chega ao degrau 15 (`dirigir LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`) com os 8 labs órfãos intactos.

**O número que importa: os 8 labs estão a 12 decisões de diretor de distância, não a 13 pareceres.** E o degrau 7, criado para desafogar, **tira 4 tarefas do degrau 13 e empurra 9 para dentro dele**.

**2. O contador do freio é compartilhado entre os degraus 7 e 8.** A ordem do parecer devolve `estado_atual: "bloqueada"`, e `registrarTentativa` grava nessa chave — a mesma que `atoresQueBateram(dir, "bloqueada")` da faixa 8 lê. Dois críticos recebendo o parecer **queimam a cota da faixa que deveria vir depois**. Medido: fechado o parecer, a tarefa fica **órfã** — a faixa 8 a recusa pelo freio e o degrau 13 a exclui por `caiu`. Nenhum degrau a serve. E a recusa que o diretor lê mente duas vezes: diz "receberam a faixa de bloqueio caído" (receberam o degrau do parecer) e "continua servível no degrau de bloqueio" (não continua).

**3. O `porque` do degrau 7 promete uma cadeia falsa em 9 de 13.** Ele afirma: *"fechado o parecer, a causa cai e a faixa seguinte a serve ao diretor na rodada seguinte"*. Mas `caiu` exige **também** a oportunidade `encerrada`/`recusada` e nenhuma causa anterior viva — e só **4 das 13** passam nisso (T-100, T-126, T-135, T-138). Nas outras 9 a tarefa segue bloqueada depois de o parecer fechar. O caso que o commit citou como prova ao vivo, `RC-T-080-r2`, é um dos 9.

**4. `pareceresQueTravam` não herdou os dois filtros de `bloqueadasElegiveis`.** Medido: tarefa congelada por `OP-378` **é servida** no degrau do parecer, e quem produziu o bloqueio não é barrado.

**5. Dívida menor, da mesma rodada.** `tarefa.ator_montagem_em_curso` no filtro do executor é **código morto** (a projeção só o preenche em `montando_contexto`, e aqui a tarefa está sempre `bloqueada`), e o comentário que o justifica afirma o contrário do que a fixture faz. O critério (a) de `OP-566` — a separação de atores — **não tem teste**, embora o próprio item o tenha declarado como verificação. O mínimo de **30 caracteres** do `--motivo` não é dito na ordem, nem em `DESPERTAR.md`, nem na seção 13 do papel: quem seguir o texto de exemplo toma erro. E a renumeração deixou quatro pontas soltas: `FLUXO.md` diz "de 5 a 11" onde agora vai a 12; `DESPERTAR.md` ainda chama a faixa de bloqueio caído de "faixa 7", contradizendo `FLUXO.md`; o parágrafo novo quebrou uma lista de bullets; e a citação de `Z-042` lê como se falasse do degrau do parecer.

## O menor conserto

Uma rodada, oito pontos, nesta ordem — o (1) é o que abre o caminho até os labs.

1. **Freio no degrau 13**, o mesmo mecanismo da faixa 8: servida a `ATORES_ANTES_DE_ESCALAR` atores distintos sem que a tarefa ande, sai do degrau com a recusa nomeada e a escada segue. Sem isto nada mais nesta lista faz a escada chegar no lab.
2. **Separar os contadores.** A ordem do degrau 7 passa a gravar tentativa numa chave própria (`bloqueada:parecer`), e o freio dele lê essa chave. Os degraus 8 e 13 continuam lendo `bloqueada`. Fim do órfão e da recusa que mente.
3. **O `porque` do degrau 7 passa a dizer a verdade condicional:** o parecer é *uma* parede; se a oportunidade do bloqueio ainda estiver viva, fechar o parecer **não** reabre a tarefa. O texto nomeia a OP e o estado dela quando houver, e só promete a cadeia quando ela realmente vale.
4. **Herdar os dois filtros** em `pareceresQueTravam`: congelamento por `OP-378` e "quem produziu o bloqueio vigente".
5. **Tirar `ator_montagem_em_curso`** do filtro e corrigir o comentário.
6. **Documentar o mínimo de 30 caracteres** do `--motivo` no `porque` e na seção 13 do papel.
7. **Norma:** as quatro pontas soltas.
8. **Testes:** separação de atores no degrau 7 (executor barrado, autor servido) — o critério (a), hoje sem guarda; freio do degrau 13; contadores independentes; filtros herdados; e o `porque` condicional.

**Verificação, e ela tem um alvo objetivo:** simular a fila real numa cópia descartável e mostrar que a escada **alcança o degrau 15** (lab aberto sem tarefa viva) em vez de repetir a mesma pasta para sempre. Mais `npm test`, `validar.js`, a tabela conferida contra o array por script, e a prova de que cada teste novo falha contra o código de hoje.

## research/oportunidades/OP-566-nenhum-degrau-da-escada-serve-parecer-de-merito-bloqueante-a.md

---
id: OP-566
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: auditoria externa do sistema, 2026-09-01
papel_alvo: diretor
criado_em: 2026-09-02
medido_em:
  - research/ferramentas/despertar.js@5d7130240b7a
  - research/ferramentas/revisao-critica.js@a803da658d18
  - research/governanca/FLUXO.md@a9f9c0c48f17
  - research/governanca/papeis/revisor-critico.md@3abc383ec02d
atualizado_em: 2026-09-24
---

# OP-566 — nenhum degrau da escada serve parecer de merito bloqueante aberto, e sao 102 pareceres abertos contra 25 fechados na historia inteira: 14 das 16 tarefas bloqueadas esperam por um ato que ninguem e mandado fazer

## Oportunidade

Se a escada de `despertar.js` ganhar um degrau que sirva **parecer de mérito `bloqueante` ainda `aberta`** ao `revisor-critico` — cujo ato é `revisao-critica.js resolver` (o achado caiu, e diga o que mudou no mundo) ou `retirar` (o achado não procede) —, então as 14 tarefas hoje em `bloqueada` por parecer deixam de esperar um ato que nenhum papel é mandado fazer, e o passivo de 102 pareceres abertos passa a ter dono.

## Por que vale

**Medido em 2026-09-01**, depois de a faixa 7 (`Z-041`) entrar:

| | |
|---|--:|
| pareceres no acervo, `estado: aberta` | **102** |
| pareceres `resolvida` em toda a história | **25** |
| alvos com parecer `bloqueante` **aberto** | 37 |
| desses, alvos que são tarefa (`T-NNN`) | **14** |
| tarefas em `bloqueada` | 16 |
| bloqueadas cujo alvo tem parecer bloqueante aberto | **14** — T-066, T-072, T-076, T-080, T-100, T-106, T-119, T-126, T-128, T-133, T-134, T-135, T-138, T-139 |
| bloqueadas que a faixa 7 serviria hoje | **0** |

A faixa 7 foi criada para destravar bloqueio cuja causa caiu, e ela está correta — mas na fila
real **não sobra nenhuma candidata**, porque a segunda parede (parecer) está de pé em 14 das 16.
O gargalo mudou de lugar assim que o primeiro foi medido.

**Por que ninguém fecha:** `research/governanca/papeis/revisor-critico.md` **não menciona**
`resolver` nem `retirar` (`grep -i "resolver\|retirar"` no arquivo: zero linhas). A ferramenta
existe e é documentada só no `--help` de `revisao-critica.js`. E a escada não tem condição que
sirva um parecer aberto: os degraus de crítico são `resultado_entregue` (2) e `em_revisao` (4),
ambos sobre **entrega esperando julgamento** — nenhum sobre **julgamento esperando fechamento**.
É o mesmo formato do defeito que `OP-083` mediu em 2026-08-15 ("o ato que falta não é revisar: é
FECHAR a revisão"), resolvido lá só para a tarefa que está em `resultado_entregue`.

**O que se perde sem isso:** 14 tarefas — a maioria de pesquisa — ficam paradas indefinidamente,
e o passivo de pareceres cresce monotonicamente: 102 abertos contra 25 fechados em toda a
história é uma razão de 4 para 1 que não se estabiliza sozinha.

## Custo estimado

Pequeno em código, **grande em decisão**. O código é um degrau novo na escada (o mesmo formato
de `Z-041`: uma condição, uma ordem, um teste) mais as instruções no arquivo do papel.

O que a torna cara é o que **não** é código: onde o degrau entra e o que o crítico pode fazer com
o parecer alheio. Fechar parecer é ato de mérito, e a separação de atores vale — quem escreveu o
parecer não deveria ser o único que pode fechá-lo, e quem executou a entrega não pode fechá-lo de
jeito nenhum. Isso é **norma**, e `DEC-004` §5 diz que mudar norma é exclusivo do dono.

**Fora de escopo, e declarado:** fechar os 102 pareceres em lote. Cada um exige julgar se o
achado ainda procede — é exatamente o trabalho que o degrau existiria para distribuir, não um
mutirão.

## Critério de morte

A tarefa derivada FALHA se qualquer um destes ocorrer: (a) o degrau novo servir parecer a quem
executou a entrega julgada, ou ao próprio autor do parecer sem que a norma o autorize
explicitamente; (b) o degrau passar à frente de entrega esperando parecer (`resultado_entregue`,
degrau 2), porque julgamento novo tem precedência sobre fechamento de julgamento velho; (c) o
ato servido não corresponder ao que `revisao-critica.js` aceita (`resolver` exige "o que mudou no
mundo", `retirar` exige "por que o achado não procede") — ordem que prescreve comando inválido é
o defeito de `Z-035` outra vez; (d) `npm test` ou `validar.js` regredirem; (e) o número de
pareceres `aberta` não cair em 7 dias após o degrau entrar, medido pelo mesmo comando desta OP —
se não cair, o degrau é decorativo e a hipótese desta OP está errada.

## Busca de duplicata

Buscado em `research/oportunidades/` por `parecer`, `bloqueante`, `resolver`, `revisao-critica`.
A mais próxima é **OP-083** (2026-08-15, encerrada): mediu que o despertar servia "entrega
aguardando parecer" para uma tarefa cujo parecer **já estava escrito**, e o conserto foi mudar o
`porque` do degrau `resultado_entregue` — cobre o parecer recém-escrito sobre entrega viva, não o
parecer aberto sobre tarefa bloqueada, que é este achado. **OP-081** e **OP-195** tratam das
arestas da máquina de estados sob parecer bloqueante, não de quem o fecha. Em
`research/zeladoria/`: nada. Não achei duplicata.

## Decisão

**Nota do planejador em 2026-09-24 (`planejador-g1`): resolvida por `Z-045`, encerramento pendente.** O degrau que esta OP pede existe: `research/zeladoria/Z-045-criar-o-degrau-que-serve-parecer-bloqueante-aberto-ao-reviso.md` está `estado: resolvida` (`grep -m1 "^estado:"`), e `research/ferramentas/despertar.js` traz `// Z-045 (OP-566, ordem do dono em 2026-09-02): o degrau que faltava.` e os comentários dos critérios (a) e (b) desta OP (`grep -n "OP-566" research/ferramentas/despertar.js` → linhas 933, 946, 1175). Não confiro aqui se os critérios (c)-(e) foram todos cobertos — isso é do `revisor-integrador` ao encerrar com `oportunidades.js encerrar --artefato`. Sem tarefa nova: seria duplicar trabalho feito.

aceita. Achado confirmado ao reler `research/ferramentas/despertar.js` em 2026-09-03: a escada
tem degraus para "entrega esperando julgamento" (`resultado_entregue`, `em_revisao`) mas nenhum
para "julgamento esperando fechamento" — nao ha condicao alguma que sirva um parecer
`bloqueante`/`aberta` ao `revisor-critico`. O bloqueio real e de norma, nao de codigo: a propria
OP diz que "fechar parecer e ato de merito" e que a separacao de ator (quem escreveu o parecer
nao deveria ser o unico que pode fecha-lo; quem executou a entrega nao pode fecha-lo de jeito
nenhum) e norma, e `DEC-004` §5 reserva mudanca de norma ao dono. `research/governanca/papeis/
revisor-critico.md` esta em `research/governanca/`, fora do alcance deste executor (papel
executor nao edita governanca inteira). Nao apliquei o conserto.

Texto proposto para o dono aplicar, se concordar:

1. Em `research/governanca/papeis/revisor-critico.md`, acrescentar uma secao (ou paragrafo)
   dizendo explicitamente que o revisor-critico tem o dever de rodar `revisao-critica.js
   resolver` (quando o achado caiu e o motivo diz o que mudou no mundo) ou `revisao-critica.js
   retirar` (quando o achado nao procede) sobre pareceres `bloqueante`/`aberta` que ele mesmo
   nao escreveu e cuja entrega ele nao executou — replicando a separacao de ator que ja vale
   para os degraus 2 e 4 da escada.
2. Em `research/ferramentas/despertar.js`, um degrau novo (mesmo formato de `Z-041`/faixa 7:
   uma condicao, uma ordem, um teste) que sirva ao `revisor-critico` um parecer
   `bloqueante`/`aberta` cujo autor nao seja o proprio ator e cujo executor da entrega julgada
   tambem nao seja o proprio ator — entrando DEPOIS de `resultado_entregue` (degrau 2, condicao
   (b) do criterio de morte exige julgamento novo na frente de fechamento de julgamento velho).
3. Teste de regressao em `research/testes/` cobrindo os cinco itens do criterio de morte desta
   OP, principalmente (a) autor/executor barrados e (c) a ordem so prescrever `resolver`
   (motivo = "o que mudou no mundo") ou `retirar` (motivo = "por que o achado nao procede").
4. Reavaliar a 7 dias apos o degrau entrar: contar pareceres `estado: aberta` outra vez com o
   mesmo metodo desta OP; se nao cair, a hipotese caiu e o degrau e decorativo (item (e) do
   criterio de morte).

O dono pode reverter esta decisao ou aplicar o conserto ele mesmo / delegar a quem tenha
alcance sobre `research/governanca/`.

## research/oportunidades/OP-850-com-contadores-independentes-t-189-a-mesma-pasta-pode-ser-se.md

---
id: OP-850
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-189
papel_alvo: diretor
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-850 — com contadores independentes (T-189) a mesma pasta pode ser servida ate 2 x ATORES_ANTES_DE_ESCALAR vezes seguidas (degraus 7 e 13), contra a letra do criterio de morte de T-147 que diz no maximo ATORES_ANTES_DE_ESCALAR

## Oportunidade

Com os contadores separados de T-189 (chave `bloqueada:parecer` no degrau 7, `bloqueada` na faixa 8 e no degrau 13), a mesma pasta pode ser servida ate `2 x ATORES_ANTES_DE_ESCALAR` = 4 vezes seguidas — medido na sequencia de P1 de `research/tarefas/T-189/outbox/codigo/despertar-freio-t189.test.js` (`T-9101#7 T-9101#7 T-9101#13 T-9101#13`), reproduzida por agente-4 com `node --test research/testes/despertar-freio-t189.test.js` numa copia do repositorio com o `despertar.js` da outbox. A letra do `criterio_de_morte` de T-147/T-189 diz "repetir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas" e o teste adicional do diretor exige que os dois freios nao se consumam; as duas exigencias juntas nao cabem na leitura literal.

## Por que vale

Sem decisao escrita sobre qual leitura vale (por pasta, ou por pasta e degrau), o proximo revisor de qualquer conserto da escada le a letra e reprova uma entrega que cumpre a outra metade do mesmo criterio — ou aprova sem notar que o teto mudou. A decisao tambem fixa o que os testes de `despertar.js` devem afirmar.

## Custo estimado

Baixo: uma decisao de norma (diretor) e, conforme a leitura escolhida, uma linha em `FLUXO.md` ou uma asserção em P1. Cara so se a leitura escolhida for 'por pasta', porque ai um freio passa a consumir o outro e o achado 2 de OP-581 volta.

## Critério de morte

Morre se a leitura 'por pasta e por degrau' ja estiver escrita em norma vigente (`FLUXO.md`, `DESPERTAR.md`) antes desta OP, ou se um teto unico por pasta puder ser implementado sem que um freio consuma o orcamento do outro (o teste P2a/P2b de T-189 continuaria passando).

## Busca de duplicata

`grep -lE "ATORES_ANTES_DE_ESCALAR vezes seguidas" research/oportunidades/*.md`: so OP-581 (origem do criterio, `sem_desfecho`), que nao trata a soma de dois freios. OP-268 e OP-667 tratam a fronteira de visita, nao o teto por pasta. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-851-tentativas-jsonl-vivos-trazem-linhas-bloqueada-gravadas-por-.md

---
id: OP-851
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-189
papel_alvo: diretor
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-851 — tentativas.jsonl vivos trazem linhas bloqueada gravadas por ordens do degrau 7 antes de T-189; instalado o conserto, elas contam no orcamento do degrau 13 ate a tarefa sair de bloqueada

## Oportunidade

Os `tentativas.jsonl` vivos ja trazem linhas `{estado: 'bloqueada'}` gravadas por ordens do degrau 7 (parecer) antes de T-189, indistinguiveis das do diretor; instalado o conserto de T-189, elas passam a contar so no orcamento do diretor (faixa 8 e degrau 13), e o do parecer recomeca do zero. Medido por agente-4 em 2026-10-06 com um script que replica a visita corrente de `tentativasDaVisitaCorrente` consertada sobre `research/tarefas` vivo: das 12 tarefas em `bloqueada`, T-155 (agente-3, agente-1) e T-203 (agente-2, agente-4) ja tem 2 atores distintos na visita corrente — nascem com o freio do degrau 13 armado no dia da instalacao. Em consulta (`despertar.js --ator agente-1`, sem `--reservar`, copia do repositorio), o vivo serve T-191 ao diretor e o consertado serve `RC-T-155-r2` ao critico: o parecer de T-155 volta a ser servido porque o contador dele zerou.

## Por que vale

Sem anotar a data de corte, quem ler as recusas do degrau 13 nas duas pastas atribuira a dois diretores o que pode ter sido dois criticos; e o parecer de T-155 recebe duas rodadas novas que o freio antigo ja tinha consumido. Nao e perda grave, mas e o tipo de residuo que vira medicao errada depois.

## Custo estimado

Uma decisao de quem instalar: aceitar o residuo (2 pastas hoje) e anotar a data de corte no historico de `despertar.js`, ou acrescentar uma linha de estado diferente nas duas pastas. Minutos.

## Critério de morte

Morre se, no dia da instalacao, nenhuma tarefa em `bloqueada` tiver 2 ou mais atores distintos na visita corrente de `bloqueada` (as duas de hoje tiverem saido do estado).

## Busca de duplicata

`ls research/oportunidades | grep -iE "tentativa|freio"`: OP-207 (montagem sem tentativa), OP-268 e OP-667 (fronteira de visita), OP-632 e OP-666 (freio em outras faixas). Nenhuma trata linha herdada do degrau 7 depois da troca de chave.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-852-pontos-5-a-7-de-op-581-z-047-ficaram-fora-de-t-189-ator-mont.md

---
id: OP-852
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-189
papel_alvo: diretor
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-852 — pontos 5 a 7 de OP-581/Z-047 ficaram fora de T-189 (ator_montagem_em_curso sem efeito em pareceresQueTravam, minimo de 30 caracteres do --motivo nao documentado, pontas soltas de FLUXO.md e DESPERTAR.md, linha 13 da tabela sem freio)

## Oportunidade

OP-581 lista oito pontos (corpo em `research/zeladoria/Z-047-...`); T-189 cobre os achados 1 a 4 (objetivo (a)-(d)) e deixa de fora: (5) `ator_montagem_em_curso`, que lendo `tarefas.js` so e preenchido em `montando_contexto` e portanto nao tem efeito no filtro de executores de `pareceresQueTravam` (tarefa sempre `bloqueada`); (6) o minimo de 30 caracteres do `--motivo` de `revisao-critica.js` sem documentacao; (7) as pontas soltas de `FLUXO.md` e `DESPERTAR.md` — entre elas a frase de `FLUXO.md` (secao da faixa 8) 'continua servivel no degrau 13', que o proprio conserto de T-189 mostra falsa, e a ausencia de qualquer mencao ao freio novo do degrau 13. `grep -lE "ator_montagem_em_curso|30 caracteres" research/tarefas/*/tarefa.md` devolve so T-189, que os declara fora do escopo.

## Por que vale

Instalado o conserto, a norma passa a descrever uma escada que nao existe mais (degrau 13 sem freio, faixa 8 cedendo para o 13). OP-581 esta `sem_desfecho` e T-147 `concluida`: sem esta OP os tres pontos nao tem portador.

## Custo estimado

Uma rodada de executor para (5) e (6); (7) e norma e passa pelo rito de mudanca de norma (OP-581 diz que o ponto 7 exige o dono por `escalada-ao-dono.md` §1).

## Critério de morte

Morre se, depois da instalacao de T-189, `FLUXO.md` e `DESPERTAR.md` ja descreverem o freio do degrau 13 e a recusa da faixa 8 sem a frase 'continua servivel no degrau 13', e se `ator_montagem_em_curso` tiver efeito medido em `pareceresQueTravam` (um teste que falhe sem ele).

## Busca de duplicata

`grep -lE "ator_montagem_em_curso|30 caracteres" research/oportunidades/*.md`: OP-222, OP-454, OP-523, OP-666 (outros usos do campo, outras faixas) e OP-581 (a origem, `sem_desfecho`, encaminhada a T-147 que gerou T-189 so com (a)-(d)). Nenhuma duplicata viva para os pontos 5 a 7.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-853-instalado-o-despertar-js-de-t-189-npm-test-reprova-z-056-ope.md

---
id: OP-853
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: T-189
papel_alvo: agente-cientifico
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-853 — instalado o despertar.js de T-189, npm test reprova Z-056 (operacao.test.js:1874): o controle afirma 'a faixa 13 nao tem freio' e a entrega nao traz a atualizacao do teste; operacao.test.js ficou fora do bundle por teto

## Oportunidade

Numa copia do repositorio (sem `.git`), com `research/ferramentas/despertar.js` trocado pelo `research/tarefas/T-189/outbox/codigo/despertar.js` (sha256 `fc2339b3...`), o teste novo instalado em `research/testes/` e a linha dele em `test/run.js`, `npm test` da 392 testes, 379 pass, 4 fail, 9 skipped. Com o `despertar.js` vivo (sha256 `fd6d43d6...`) na mesma copia: 374 pass, 9 fail. O diff dos conjuntos de falha (`diff` das linhas `✖`) mostra que o conserto remove as 6 falhas de P1-P5 e introduz UMA: `Z-056: armado o freio da faixa 7, a ordem do diretor nomeia o parecer e o caminho de volta`, em `research/testes/operacao.test.js:1874` — `null !== 'T-992'`, mensagem 'a faixa 13 nao tem freio: a tarefa continua servida'. O controle de Z-056 (linhas 1867-1878) serve T-992 a dois diretores com `--reservar` e afirma que o terceiro ainda recebe a pasta: e a ausencia de freio que OP-581 achado 1 manda remover, gravada como controle. As outras 3 falhas (T-174 E3.7, E3.8 por `git show 31a9b3fc` e 'a projecao cita a norma de autoridade') reprovam nas duas versoes.

## Por que vale

O `criterio_de_morte` de T-189 exige `npm test` verde, e a secao 5 de `RES-T-189` propoe instalacao em quatro passos que deixariam a suite vermelha. O integrador instala o que esta na outbox; sem a atualizacao do controle de Z-056 dentro dela, ou a instalacao quebra a suite, ou alguem edita um teste fora do rito. O comentario do mesmo teste (linha ~1824, 'a tarefa nao fica orfa (a faixa 13 a serve ao diretor)') tambem fica falso depois do conserto.

## Custo estimado

Pequeno: reescrever o controle de Z-056 para que o terceiro diretor NAO receba T-992 e a recusa nomeie a pasta (ou servir so um diretor antes do controle, mantendo o que ele mede: frase vinda do parecer, nao da contagem), entregar o `operacao.test.js` alterado na outbox de T-189, e rodar `npm test` com o conserto instalado numa copia. `operacao.test.js` tem de entrar no bundle da reentrega (estava fora por teto, `RES-T-189` secao 3).

## Critério de morte

Morre se o controle de Z-056 passar contra o `despertar.js` da outbox sem alteracao do teste (isto e, se a falha medida aqui for artefato do ambiente de copia) — conferivel rodando `node --test research/testes/operacao.test.js --test-name-pattern Z-056` com o conserto instalado.

## Busca de duplicata

`grep -l "Z-056" research/oportunidades/*.md` e `ls research/oportunidades | grep -i regress`: nenhuma OP trata a regressao de Z-056 diante do freio do degrau 13; OP-581 e OP-632 tratam o freio, nao o teste que o nega.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-1096-escada-de-despertar-js-bloqueada-de-causa-viva-e-servida-ao-.md

---
id: OP-1096
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-120
papel_alvo: diretor
criado_em: 2026-12-20
atualizado_em: 2026-12-21
---

# OP-1096 — escada de despertar.js: bloqueada de causa viva e servida ao diretor sem freio por visitas sem efeito (T-220 recebeu 11 ordens por OP-849; T-215 ficou sem ser servida)

## Oportunidade

A faixa de bloqueada de causa viva da escada de `research/ferramentas/despertar.js` (linha 1502, `bloqueadasElegiveis(...).filter((b) => !b.causa.caiu)` seguida de `servirBloqueada(... bloqueadas[0])`) nao tem freio por visita sem efeito: a mesma tarefa volta a todo diretor inedito enquanto a causa seguir viva. **Enunciado falseavel:** com atores sempre ineditos, a mesma `bloqueada` com causa viva e servida a mais de `ATORES_ANTES_DE_ESCALAR` (=2, linha 342) diretores sem transicao e sem mudanca da OP de bloqueio.

Promovida de `Z-120` (e duplicada em `Z-121` por engano de roteamento do `criar`): o conserto proposto escolhe N, a condicao de retorno (mudanca de estado da OP exige gravar o estado da OP na visita, hoje `tentativas.jsonl` guarda so `ator` e `estado`) e o destino da tarefa retirada da faixa, o que e decisao de desenho da escada, nao conserto de um ato.

## Por que vale

Evidencia do item de origem: no workflow wf_f7b1c4a5-0fe as ordens 20 a 30 (sub-wf1210-20..30) serviram "diretor em T-220, bloqueada por OP-849", cada uma mantendo bloqueada e escrevendo entrada de historico de OP-849 com o mesmo resultado, enquanto T-215 (em contexto_pronto) nao era servida. Conferido nesta rodada: `grep -c sub-wf1210 research/tarefas/T-220/tentativas.jsonl` devolve 9 linhas (nao 11; as 9 estao todas em `"estado":"bloqueada"`). Sem o freio, uma OP bloqueante de longa vida sequestra a faixa de diretor e esfomeia as tarefas abaixo.

Mesmo desenho ja medido e nunca resolvido: `OP-581` (degrau 13 sem freio, 35 rodadas sobre T-080; estado `sem_desfecho`, o conserto derivou para T-189, hoje `bloqueada`) e `OP-632` (ausencia de freio e desenho de varias faixas; `aceita`, sem tarefa).

## Custo estimado

Pequeno no codigo (filtro sobre `atoresQueBateram(dir,"bloqueada")` ja usado em `pareceresQueTravam` e `freioDoParecer`, mais teste), mas a retirada da faixa pode deixar a tarefa sem servidor ate a causa mudar, e a condicao de retorno por mudanca da OP exige campo novo na telemetria. Pode tocar `FLUXO.md` (descricao da escada), logo nivel 2.

## Critério de morte

Morre se, reproduzida a corrida em raiz sintetica com 3 atores ineditos sobre uma bloqueada de causa viva, a segunda faixa em diante ja deixar de servir a mesma tarefa (freio existente que a leitura nao viu), ou se `OP-632`/T-189 entregarem freio que cubra a faixa.

## Busca de duplicata

Lido (sem comando de ausencia): `OP-581` e `OP-632` tratam o mesmo desenho; `OP-632` e `aceita` e a propria morte dela declara quando vira duplicata de `OP-626`. Busca por abertas com "degrau 13|bloqueada...freio" achou `OP-632` entre outras; nao ha OP aberta especifica da faixa de bloqueada de causa viva por visita sem efeito. Diretor decide se funde em `OP-632`.

## Decisão

**Aceita pelo planejador em 2026-12-20 por `sub-wf1220op-1`.** Encaminhada para `T-331`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/tarefas/T-331/outbox/resultado.md

---
id: research.tarefas.T-331.outbox.resultado
tipo_documento: evidencia.resultado_processado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-20
atualizado_em: 2026-12-20
---

# T-331 — freio na faixa de bloqueada de causa viva de despertar.js (OP-1096)

Executor: `sub-wf1220op-2` (papel `agente-cientifico`). Tarefa de **plataforma** e **instrumento**: nenhum claim, nenhum delta sobre o estado
da arte. Estado de execução: **passou** o critério pré-registrado (o critério de morte não disparou, §1). `passou` é estado de execução, não
mérito, e não declaro o conserto promovido: parecer é do `revisor-critico`, conformidade e promoção são do `revisor-integrador`.

Por ser classe `plataforma`, editei os arquivos vivos (`research/ferramentas/despertar.js`, `research/testes/operacao.test.js`,
`research/governanca/FLUXO.md`); o diff está em `outbox/tabelas/diff-despertar.txt` (`git diff -- <os três arquivos>`, 234 linhas).
Não toquei T-325, T-328, `AGENTS.md`, `catraca-normativa.js`, OP-849 nem T-220.

## 1. Reprodução e critério de morte

`node research/tarefas/T-331/outbox/codigo/reproduzir-corrida.js` (raiz sintética: T-801 bloqueada por OP-8001 `aberta`, cinco diretores
ineditos com `--reservar`, um por vez). Saída antes do conserto em `outbox/tabelas/corrida-antes.txt`:

| ator | tarefa recebida (antes) |
|---|---|
| diretor-r1 … diretor-r4 | T-801 (os quatro) |
| diretor-r5, depois de OP-8001 `aberta` → `aceita` | T-801 |

Critério de morte ("a segunda faixa em diante já deixa de servir a mesma tarefa"): **não disparou**. Com três atores ineditos o freio não existia, o
que a leitura de OP-1096 afirmava. O outro braço (OP-632/T-189 entregarem freio que cubra a faixa) não foi conferido por comando; leitura: OP-632
está `aceita` sem tarefa (campo `estado` do front matter) e T-189 está fora do meu bundle.

## 2. O que mudou

`research/ferramentas/despertar.js`:

- `registrarTentativa(dir, ator, estado, extra)`: linha ganha, **só para visita a `bloqueada`**, o campo `bloqueio`, a assinatura do que prende a
  tarefa naquele momento. Aditivo: `atoresQueBateram` e `atoresBarrados` leem a linha como antes.
- `assinaturaDoBloqueio`: `op=<OP do último bloqueio>;estado=<estado dela>;vivas=<causas anteriores vivas com estado, ordenadas>;pareceres=<bloqueantes abertos, ordenados>`.
- `freioDaBloqueadaViva`: conta atores distintos da visita corrente de `bloqueada` cujas linhas trazem **a mesma assinatura da vigente**. Armado quando a
  contagem chega a `ATORES_ANTES_DE_ESCALAR`.
- A faixa 13 (a que servia `bloqueadas[0]`) agora `find`a a primeira bloqueada sem freio; a que freou entra em `recusadas` com motivo que nomeia os atores.

Escolhas pedidas pelo contrato (passo 3), registradas também no histórico de OP-1096 (entrada 5):

- **N = `ATORES_ANTES_DE_ESCALAR` = 2**, o mesmo das faixas 7 e 8 (o segundo ator confirma, o terceiro só repete, comentário de `despertar.js` na constante).
- **Condição de retorno**: a assinatura muda (OP do bloqueio mudou de estado ou foi trocada, causa anterior fechou, parecer abriu ou fechou) ou a tarefa
  anda (`tentativasDaVisitaCorrente` já zera a visita quando o estado da tarefa muda). Rearma sobre a assinatura nova, com mais dois atores.
- **Destino da tarefa retirada**: continua `bloqueada`, fora da faixa, nomeada em `recusadas`. Sem estado novo, sem tarefa nova.
- **Fusão com OP-632**: não fundi. Cobri só a faixa 13 de causa viva; o desenho de várias faixas de OP-632 segue em aberto.
- **Linha antiga sem `bloqueio` não conta.** Sem a assinatura não há como saber o que prendia a tarefa, e contá-la como "mesma assinatura" tiraria a
  condição de retorno. Custo medido na leitura de `tentativas.jsonl` de T-220 (12 linhas, nenhuma com o campo): o freio dela arma só depois de dois atores
  novos. Não destravei T-220 à mão.

`research/governanca/FLUXO.md` §3: parágrafo "O degrau 13 também cede" (entradas 34 e 35 em `FLUXO.log.md`; a 34 foi registrada antes do texto
entrar por falha de âncora minha, e a 35 a corrige). Nível 2: exige o rito de três rótulos (`FLUXO.md` §14); não o cumpri sozinho.

`research/testes/operacao.test.js`:

- Dois testes novos, `T-331/OP-1096: …`: (a) 2 atores recebem, o 3º e o 4º não, `recusadas` nomeia a pasta e quem visitou, a tarefa de baixo (T-997) volta a ser
  servida, a linha traz `bloqueio`, fato novo (OP `aberta` → `aceita`) devolve a tarefa e o freio rearma; (b) linha legada sem `bloqueio` e linha de outra
  assinatura não contam.
- Teste existente **ajustado**: o controle de Z-056 (`limpa`) afirmava "a faixa 13 não tem freio: a tarefa continua servida" ao 3º ator, o comportamento que
  esta tarefa remove. O controle existia para provar que o aviso `ATENCAO` vem do parecer e não da contagem; mantive a contagem (dois atores) e troquei o
  terceiro "servido sem fato novo" por "servido com fato novo" (OP-9702 `aberta` → `aceita`). Revisor: confira que a força do controle não caiu.

## 3. Medição depois

`node research/tarefas/T-331/outbox/codigo/reproduzir-corrida.js` (saída em `outbox/tabelas/corrida-depois.txt`):

| ator | tarefa recebida (depois) |
|---|---|
| diretor-r1, diretor-r2 | T-801 |
| diretor-r3, diretor-r4 | nenhuma ordem de tarefa; `recusadas` traz T-801 com motivo "…receberam a faixa de bloqueio de causa viva (OP-8001, aberta) e nada mudou…" |
| diretor-r5, depois de OP-8001 `aberta` → `aceita` | T-801 |

Testes: `npm test` → `tests 654, pass 646, fail 0, skipped 8` (os 8 pulados são anteriores: `grep` dos `﹣` no TAP mostra os de legado). Mutação: com
`freioDaBloqueadaViva` trocado por `return null`, `node --test research/testes/operacao.test.js --test-name-pattern="T-331"` dá `pass 204, fail 2`
(os dois testes novos); restaurado, `pass 206, fail 0`.

`npm run research:preflight` → saída 0 (`[GATE-QUORUM] PASSOU: 29 testes de quorum executados, 0 skip, 0 todo, 0 fail, 0 cancelled`). Os avisos
"mudou fora do protocolo" de `validar.js` sobre outros 24 arquivos (`research/labs/clique-maximo-espacos/*`, `RC-T-325-*`, `RC-T-329-*`…) são anteriores a
esta tarefa e não são meus (`validar.js` imprime "25 arquivo(s) mudaram fora do protocolo" antes da entrada 35 de FLUXO; depois dela o aviso de FLUXO.md saiu).

## 4. Achado lateral (não resolvido, em `outbox/propostas.md`)

A faixa 7 (causa **caída**) tira a tarefa depois de 2 atores, e o comentário de Z-042 diz que ela "continua servível no degrau 13"; mas o degrau 13 filtra
`!b.causa.caiu`, então não é servida em faixa nenhuma. `node research/tarefas/T-331/outbox/codigo/reproduzir-faixa7-caida.js`
(`outbox/tabelas/faixa7-caida.txt`): d1 e d2 recebem "reabrir, cancelar ou decompor T-811", d3 e d4 recebem uma ordem de lab. Consequência para T-220: quando
OP-849 cair, as 12 linhas planas já contam na faixa 7 e a tarefa nasce freada. Não mudei: o contrato proíbe mexer em outras faixas.

## 5. Limitações

- Ordem servida **sem** `--reservar` não grava tentativa (comportamento anterior); o freio só vê visitas reservadas.
- A assinatura não inclui o texto do `--reason` do bloqueio nem o `atualizado_em` da OP: OP que muda de conteúdo sem mudar de estado não é fato novo.
- `servirEtapaDaFrente` (frente do piloto, `DEC-008`) serve `bloqueada` por rota própria e não passa pelo freio, de propósito.

## 6. Transferência

A estrutura abstrata (visita sem efeito gravada com o estado do mundo que a justificaria, retorno por mudança desse estado) se aplica a outra frente? **Sim**:
as faixas 7 (causa caída, acima) e 8 contam visitas planas e sofrem do mesmo problema de retorno; custo de testar: um campo a mais na mesma linha e um teste por
faixa; risco de falsa analogia: a faixa 7 tem o ato de fechar parecer, que muda o mundo, então a assinatura dela é a do parecer.

## research/tarefas/T-331/outbox/propostas.md

---
id: PROP-T-331
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-20
atualizado_em: 2026-12-20
decidido_por: sub-wf1220op-3
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: faixa 7 tira bloqueada de causa CAIDA da faixa e a faixa 13 filtra !caiu, entao ela nao e servida a mais ninguem
- decidido_por: sub-wf1220op-3
- tipo: defeito
- classe: residuo-de-conserto
- porque: o comentario de Z-042 em despertar.js (faixa 7, "Ela nao some — continua servivel no degrau 13") nao descreve o codigo: o degrau 13 faz `bloqueadasElegiveis(...).filter((b) => !b.causa.caiu)`, entao tarefa de causa caida freada na faixa 7 por `atoresQueBateram >= ATORES_ANTES_DE_ESCALAR` nao e servida em faixa nenhuma. Reproduzido em raiz sintetica (`outbox/codigo/reproduzir-faixa7-caida.js`, saida em `outbox/tabelas/faixa7-caida.txt`, T-811 bloqueada por OP encerrada, `despertar --reservar` com d1..d4): d1 e d2 recebem "reabrir, cancelar ou decompor T-811", d3 e d4 recebem outra ordem (lab) e `recusadas` traz "continua servivel no degrau de bloqueio". Consequencia pratica para T-220: as 12 linhas de `tentativas.jsonl` sem campo `bloqueio` contam todas na faixa 7 (contagem plana), entao quando OP-849 cair a tarefa nasce freada e nenhum diretor a recebe para reabrir. Perde-se ao nao fazer: tarefa com causa resolvida fica parada sem que ninguem a veja. Nao resolvido por T-331 (fora do escopo: "nao mudar outras faixas"); o executor so deixou de afirmar o contrario no FLUXO.md.

## Decisão de sub-wf1220op-3 em 2026-12-21

- **encaminhada** 1 (faixa 7 tira bloqueada de causa CAIDA da faixa e a faixa 13 filtra !caiu, entao ela nao e servida a mais ninguem): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
