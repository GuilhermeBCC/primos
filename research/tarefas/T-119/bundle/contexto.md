---
id: bundle:49f45be2-68b5-4c9d-92ec-40d970c1de2d:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:49f45be2-68b5-4c9d-92ec-40d970c1de2d
---

# Contexto — T-119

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
atualizado_em: 2026-08-26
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
atualizado_em: 2026-08-04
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

`legado | preparada | validada | migrada | legado_projetado | encerrada`

A fase controla o escritor autorizado da entidade; não altera estado epistemológico.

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
atualizado_em: 2026-08-04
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
tipo_evento: <tarefa.criada|tarefa.transicao>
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
atualizado_em: 2026-08-26
---

# Protocolo do ciclo de tarefa

Fluxo autorizado:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`.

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
atualizado_em: 2026-08-26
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
| `legado`, `preparada`, `validada` | `legacy/` |
| `migrada`, `legado_projetado`, `encerrada` | `research/` |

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

**Qual é a raiz legada:** `legacy/`, desde o commit 425706c (2026-08-18), que renomeou
`obsidian/` sem mover conteúdo. `montar-contexto.js` aceita os **dois** prefixos
(`RAIZES_LEGADAS = ["legacy/", "obsidian/"]`) e é deliberado: bundle congelado guarda cópia
sob o caminho antigo, e registro histórico datado não se reescreve (`AGENTS.md` §2.4).
Para caminho novo, use `legacy/`. Quem precisar resolver a raiz em código chama
`lib/legado.js`, que é onde ela é decidida uma vez só (`OP-317`).

### 0.2 Portão de precedência — antes de montar tarefa que afirme novidade

Busque por **constante e termo técnico exato**, não por tema. Foi busca por tema que fez
uma cadeia algebricamente idêntica a um claim existente passar meses como inédita.

- tema toca claim **retratado** → a linha está morta antes de nascer; registre e não monte;
- tema toca claim **confirmado** → não é descoberta; a tarefa é "validação numérica de
  `<ID>`", e o bundle diz isso explicitamente;
- tema **não aparece** → registre que você olhou. Ausência de precedente **não** prova
  originalidade.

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

A etapa 1 recebe isto e nada mais. Se algo necessário ficou de fora, a tarefa é devolvida
ou bloqueada — e isso é falha da sua montagem, não do bundle.

Fonte sob `research/tarefas/T-NNN/outbox/` passa por uma porta própria, independente da
extensão. Se a tarefa produtora está `concluida` ou `cancelada`, o artefato é imutável e pode
entrar normalmente. Em qualquer estado vivo, a linha de `## Arquivos` precisa declarar
`origem_estado` igual ao estado atual: isso registra que você decidiu congelar uma fotografia
mutável. O `build` recusa declaração ausente ou envelhecida; mudança de estado entre plano e
build exige nova conferência, nunca atualização silenciosa.

### 0.4 Critério de morte no bundle

Tarefa que testa hipótese sai com **critério de morte pré-registrado**: o que faria a
hipótese ser abandonada, e quantas tentativas antes de pivotar. Critério escrito depois de
ver o resultado não é critério.

Se a tarefa propõe estatística candidata, o bundle **exige** que ela seja medida também em
≥1 modelo nulo, no mesmo conjunto de pontos. Sem isso, um resultado com R² alto pode ser
reproduzido por réplica de mesma densidade e a tarefa inteira se perde na revisão.

### 0.5 Conflito é objeto, não obstáculo

Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não resolvida
**bloqueiam** a montagem. Registre o conflito explicitamente; não o omita para tornar a
própria tarefa executável — e a tentação aqui é maior que era, porque quem monta agora é
quem quer executar.

Acima do limite configurado de contexto (padrão 1.000.000 bytes textuais) a montagem
**falha** e exige decomposição explícita da tarefa, que é do `diretor`. **Nunca trunque
silenciosamente** — um bundle truncado produz execução que parece completa e não é.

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

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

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

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-26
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
- decompoe ou reescopa tarefa bloqueada, e tarefa em que dois atores bateram no mesmo muro;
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
atualizado_em: 2026-08-11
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
atualizado_em: 2026-08-04
---

# Manifesto Canonico de Propriedade

**Autor intelectual:** Guilherme Farias Lima

Esta tabela e a unica fonte operacional para a propriedade de entidades durante a
migracao. Uma entidade so pode ocupar uma fase aprovada:
`legado`, `preparada`, `validada`, `migrada`, `legado_projetado` ou `encerrada`.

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
- `Origem atual` e `research` nas fases `migrada`, `legado_projetado` e `encerrada`.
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
atualizado_em: 2026-08-14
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

## 2. As cinco perguntas antes de aceitar

1. **Existe critério de morte?** Qual medição faria esta tarefa falhar? Se nenhuma faria, não
   é tarefa — é opinião com cronograma.
2. **O artefato existe ou é produzível?** Tarefa que depende de dado que ninguém tem produz
   relatório sobre a ausência do dado.
3. **É duplicata?** Busque na fila e nas tarefas concluídas. Duplicata é o modo mais comum de
   a fila crescer sem o trabalho andar.
4. **O menor conserto já está nomeado?** Oportunidade que diz o defeito e não diz o conserto
   vira tarefa exploratória cara. Prefira devolvê-la para detalhamento.
5. **Cabe num ciclo?** Tarefa que não termina numa execução vira tarefa que ninguém termina.
   Fatie antes de criar.

Duas respostas negativas bastam para recusar.

## 3. O que você NUNCA faz

- **criar tarefa que promove.** Promoção ao canônico passa pela barra de `AGENTS.md` §2.5, e
  quem a atravessa é o `revisor-integrador`. Você cria investigação e conserto;
- **criar tarefa sem critério de morte.** É a regra que impede o sistema de rodar para sempre
  sem concluir — a falha exata do loop legado;
- **criar acima do teto da fila.** Fila que só cresce é indistinguível de sistema quebrado;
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

Tarefa criada pelo dono entra **na frente de tudo**, sem passar pelas cinco perguntas. Ele é
fonte, não candidato.

## 5. O que você escreve

Uma tarefa via `node research/ferramentas/planejar.js`, com:

- **objetivo** — o que se quer saber, em uma frase falseável;
- **instruções** — entradas nomeadas por caminho, saídas esperadas, e o que **não** fazer;
- **critério de aceitação** — como se sabe que ficou pronto;
- **critério de morte** — a medição que faz a tarefa falhar. Obrigatório, e a ferramenta
  recusa sem ele.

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
atualizado_em: 2026-08-12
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
atualizado_em: 2026-08-26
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
9. Alguma afirmação de **ausência** sobre fonte externa foi feita sem o corpo do artigo lido?
10. A **seleção de fontes** do bundle exclui algo que mudaria a conclusão?

A **9 é bloqueante quando a resposta é sim**, e não vira `menor` por ser plausível.
*"O artigo não cita X"*, *"não trata Y"*, *"não cobre o caso Z"* são afirmações sobre o
texto inteiro; abstract não as sustenta, porque resumo omite por projeto e a omissão é
exatamente o que a afirmação mede. A forma que passa declara a profundidade —
`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]` — e, sem o
corpo, recua para *"o abstract não menciona X; o corpo não foi lido"*.

Confira contra a entrega, não contra a bibliografia: a pergunta é se **cada** afirmação de
ausência carrega o marcador ao lado dela. Um experimento já mediu a ausência de uma citação
que estava no artigo, e nenhuma das outras oito perguntas pegava isso — as oito atacam a
medição, e aqui a medição estava certa sobre o objeto errado. Norma em `AGENTS.md` §2.11.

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
voltar — quem for consertar lê esse campo e nada mais. Nomeie arquivo, linha e o texto certo.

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
atualizado_em: 2026-08-26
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
atualizado_em: 2026-08-26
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

O registro de migração declara `legado | preparada | validada | migrada |
legado_projetado | encerrada`.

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

## research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js

#!/usr/bin/env node
"use strict";
// T-116 — o argmax de A cai alguma vez num W que C1 reprova, nas 25 grades de T-114?
//
// Entrada UNICA: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, nao escreve arquivo nenhum (so stdout).
//
// `horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `mulberry32`,
// `embaralhar`, `G1`, `G2`, `G3`, `S`, `GRADES` e `DEFINIDOR` sao COPIA VERBATIM de
// medir-c2-selecao.js de T-114 (sha256 1a4f5859...), congelado neste bundle; `vazaoAsOf` e por
// sua vez copia verbatim de replay.js de T-106 (sha256 dd7b0433...). O que e NOVO aqui, e so
// isto: a mediana de n por W, o criterio C1, a ordenacao por A (cheia e arredondada), a forma
// do conjunto admissivel, e o N1 sobre A.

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
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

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
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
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
    const medN = mediana(n);                        // NOVO — mediana sobre TODOS os instantes
    porW[w] = {
      w, n, cobertura, s,
      covMediana: mediana(cobertura.filter((x) => x !== null)),
      c2: mediana(cobertura.filter((x) => x !== null)) !== null && mediana(cobertura.filter((x) => x !== null)) <= 0.5,
      medianaN: medN,
      c1: medN !== null && medN >= PISO_C1,         // NOVO — o criterio sob teste
      guarda: q.m >= 3,                             // RES-T-106 sec. 1.4
      vacuo: n.some((x) => x === 0),                // OP-450
      ...a, ...q,
    };
  }

  const ordemA = ordenarPor(porW, "A");             // GOVERNANTE (pre-registro 1.5)
  const ordemAround = ordenarPor(porW, "Around");   // a forma publicada
  const admissiveis = GRADE_W.filter((w) => porW[w].c1);
  const idx = (w) => GRADE_W.indexOf(w);
  // forma do conjunto admissivel: contiguo? sufixo? prefixo?
  const indices = admissiveis.map(idx);
  const contiguo = indices.length === 0
    || indices.every((v, i) => i === 0 || v === indices[i - 1] + 1);
  const sufixo = indices.length > 0 && contiguo && indices.at(-1) === GRADE_W.length - 1;
  const prefixo = indices.length > 0 && contiguo && indices[0] === 0;
  const corte = admissiveis.length ? admissiveis[0] : null;   // MENOR admissivel
  // monotonia da mediana de n em W — verificada, nao suposta
  let monoMedN = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a0 = porW[GRADE_W[i - 1]].medianaN;
    const b0 = porW[GRADE_W[i]].medianaN;
    if (a0 !== null && b0 !== null && b0 < a0) monoMedN = false;
  }
  let monoNInstante = true;
  for (let t = 0; t < instantes.length; t += 1) {
    for (let i = 1; i < GRADE_W.length; i += 1) {
      if (porW[GRADE_W[i]].n[t] < porW[GRADE_W[i - 1]].n[t]) monoNInstante = false;
    }
  }

  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW,
    ordemA, ordemAround, admissiveis, corte, contiguo, sufixo, prefixo,
    monoMedN, monoNInstante,
    argmax: ordemA[0] ?? null, segundo: ordemA[1] ?? null,
    argmaxRound: ordemAround[0] ?? null, segundoRound: ordemAround[1] ?? null,
    degenerada: admissiveis.length === 0,
    saturada: admissiveis.length === GRADE_W.length,
  };
}

function n1(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c1));
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) q[GRADE_W[i]] = calcularA(perm.map((l) => l[i]));
    const ordem = ordenarPor(q, "A");
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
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
  // NOVO — as 14 celulas de C1, de RES-T-106 secao 3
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
  out.push("## 0. GROUND TRUTH — grade primaria, 68 celulas de T-114 + 14 celulas de C1");
  out.push("");
  out.push(`estados obtidos:    ${g.gargalos.join(" / ")}`);
  out.push(`estados publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  for (let i = 0; i < GT.estados.length; i += 1) cmp(`estado[${i}]`, GT.estados[i], g.gargalos[i]);
  out.push("| W (d) | n obtido | n publicado | cob.med. | pub | A obtido | pub | Q obtido | pub | m | pub | **medN** | **pub** | **C1** | **pub** |");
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
    out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${cov.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.Around} | ${GT.A[w]} | ${qq.toFixed(2)} | ${GT.Q[w].toFixed(2)} | ${p.m} | ${GT.m[w]} | **${p.medianaN}** | **${GT.medN[w]}** | ${p.c1 ? "ok" : "ABAIXO"} | ${GT.c1[w] ? "ok" : "ABAIXO"} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); for (const d of detalhe) out.push(`- DIVERGE ${d}`); }
  out.push("");
  out.push(`admissivel por C1 na grade primaria: {${GRADE_W.filter((w) => g.porW[w].c1).join(", ")}} | contiguo: ${g.contiguo ? "SIM" : "NAO"} | sufixo: ${g.sufixo ? "SIM" : "NAO"} | prefixo: ${g.prefixo ? "SIM" : "NAO"}`);
  out.push(`argmax de A (cheia) = ${g.argmax} | segundo = ${g.segundo} | os dois admissiveis por C1: ${g.porW[g.argmax].c1 && g.porW[g.segundo].c1 ? "SIM" : "NAO"}`);
  out.push("");
  return falhas === 0;
}

/* ---------------------------------- main -------------------------------- */
function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push("# T-116 — saida bruta de medir-c1-selecao.js");
  out.push("");
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO contra o valor das Instrucoes)`);
  out.push("");

  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("GROUND TRUTH FALHOU — nenhum resultado abaixo vale (papel, secao 3).");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exit(1);
  }

  // 1. conferencia das grades contra o conjunto definidor
  out.push("## 1. Conferencia das grades contra o conjunto definidor");
  out.push("");
  let colisoes = 0;
  const colididos = [];
  for (const g of GRADES) for (const i of g.instantes) if (DEFINIDOR.has(i)) { colisoes += 1; colididos.push(`${g.nome}:${i}`); }
  out.push(`grades: ${GRADES.length} | G1 ${G1.length} | G2 ${G2.length} | G3 ${G3.length} | S1..S${S.length} de 5 cada`);
  out.push(`instantes definidores testados: ${DEFINIDOR.size}`);
  out.push(`colisoes: ${colisoes === 0 ? "NENHUMA" : colididos.join(", ")}`);
  out.push(`G2 contido em G3: ${G2.every((i) => G3.includes(i)) ? "SIM" : "NAO"} (declarado nas Instrucoes)`);
  out.push("");

  // 2. por grade
  out.push("## 2. Por grade");
  out.push("");
  const res = [];
  for (const g of GRADES) {
    const m = medirGrade(cadeias, g.instantes);
    const theta = n1(m, SEEDS);
    res.push({ nome: g.nome, m, theta });
    out.push(`### ${g.nome} — ${g.instantes.length} instantes: ${g.instantes[0]} .. ${g.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante: ${m.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |");
    out.push("|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|");
    for (const w of GRADE_W) {
      const p = m.porW[w];
      const sTxt = p.s.map((x) => (x === null ? "—" : x)).join("/");
      const aTxt = p.A === null ? "—" : (Number.isFinite(p.A) ? p.A.toFixed(4) : "inf");
      out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${p.medianaN} | ${p.c1 ? "ok" : "**reprova**"}${p.vacuo ? " [vacuo]" : ""} | ${sTxt} | ${p.m} | ${p.guarda ? "ok" : "reprova"} | ${aTxt} | ${p.Around === null ? "—" : p.Around} | ${p.descartadas} |`);
    }
    const pa = m.porW[m.argmax], ps = m.porW[m.segundo];
    out.push("");
    out.push(`ordem de A cheia (desc, empate: W menor): ${m.ordemA.join(" > ")}`);
    out.push(`ordem de A arredondada:                  ${m.ordemAround.join(" > ")}`);
    out.push(`argmax(cheia) = ${m.argmax} (indice ${GRADE_W.indexOf(m.argmax) + 1}/7) | segundo = ${m.segundo} | argmax(arred.) = ${m.argmaxRound} | segundo(arred.) = ${m.segundoRound}`);
    out.push(`DIVERGENCIA cheia x arredondada no argmax: ${m.argmax === m.argmaxRound ? "nao" : "**SIM**"} | no segundo: ${m.segundo === m.segundoRound ? "nao" : "**SIM**"}`);
    out.push(`admissiveis por C1: {${m.admissiveis.join(", ") || "VAZIO"}} | corte (menor admissivel) = ${m.corte === null ? "—" : m.corte} | contiguo: ${m.contiguo ? "SIM" : "**NAO**"} | sufixo: ${m.sufixo ? "SIM" : "NAO"} | prefixo: ${m.prefixo ? "SIM" : "NAO"}`);
    out.push(`argmax admissivel por C1 (a) PURO: ${pa ? (pa.c1 ? "SIM" : "**NAO**") : "—"} | segundo admissivel: ${ps ? (ps.c1 ? "SIM" : "**NAO**") : "—"}`);
    out.push(`argmax admissivel por C1+guarda (b): ${pa ? ((pa.c1 && pa.guarda) ? "SIM" : "**NAO**") : "—"}`);
    out.push(`N0 — mediana de n nao-decrescente em W: ${m.monoMedN ? "SIM" : "**NAO**"} | n nao-decrescente em W por instante: ${m.monoNInstante ? "SIM" : "**NAO**"} | corte a ESQUERDA do argmax: ${m.corte === null ? "—" : (GRADE_W.indexOf(m.corte) <= GRADE_W.indexOf(m.argmax) ? "SIM" : "NAO")}`);
    out.push(`grade degenerada (C1 reprova todos): ${m.degenerada ? "SIM" : "nao"} | saturada (C1 admite todos): ${m.saturada ? "SIM" : "nao"}`);
    out.push(`N1 — theta (${SEEDS} seeds) = ${theta.toFixed(3)}`);
    out.push("");
  }

  // 3. sintese
  out.push("## 3. Sintese das 25 grades");
  out.push("");
  out.push("| grade | argmax A | 2o | corte C1 | admiss. | forma | argmax adm.(a) | 2o adm.(a) | argmax adm.(b) | theta |");
  out.push("|---|--:|--:|--:|---|---|:-:|:-:|:-:|--:|");
  for (const r of res) {
    const m = r.m, pa = m.porW[m.argmax], ps = m.porW[m.segundo];
    const forma = m.degenerada ? "VAZIO" : (m.saturada ? "todos" : (m.contiguo ? (m.sufixo ? "sufixo" : (m.prefixo ? "prefixo" : "contiguo")) : "**NAO contiguo**"));
    out.push(`| ${r.nome} | ${m.argmax}${m.argmax === 0.5 ? " *" : ""} | ${m.segundo}${m.segundo === 0.5 ? " *" : ""} | ${m.corte === null ? "—" : m.corte} | {${m.admissiveis.join(",") || "-"}} | ${forma} | ${pa && pa.c1 ? "SIM" : "**NAO**"} | ${ps && ps.c1 ? "SIM" : "**NAO**"} | ${pa && pa.c1 && pa.guarda ? "SIM" : "**NAO**"} | ${r.theta.toFixed(3)} |`);
  }
  out.push("");

  const naoDeg = res.filter((r) => !r.m.degenerada);
  const argInad = naoDeg.filter((r) => !r.m.porW[r.m.argmax].c1);
  const segInad = naoDeg.filter((r) => !r.m.porW[r.m.segundo].c1);
  const argInadB = naoDeg.filter((r) => { const p = r.m.porW[r.m.argmax]; return !(p.c1 && p.guarda); });
  const litArgInad = res.filter((r) => !r.m.porW[r.m.argmax].c1);
  const thetas = naoDeg.map((r) => r.theta);
  const media = thetas.reduce((a, b) => a + b, 0) / thetas.length;
  const sigma = Math.sqrt(thetas.reduce((a, b) => a + (b - media) ** 2, 0) / thetas.length);
  const fObs = argInad.length / naoDeg.length;
  const delta = fObs - media;
  const pNenhuma = thetas.reduce((a, t) => a * (1 - t), 1);

  out.push("## 4. N0 — controle de estrutura, dedutivo");
  out.push("");
  out.push("| medida | resultado |");
  out.push("|---|---|");
  out.push(`| conjunto admissivel por C1 e CONTIGUO | **${res.filter((r) => r.m.contiguo).length} de ${res.length}** |`);
  out.push(`| conjunto admissivel por C1 e SUFIXO | **${res.filter((r) => r.m.sufixo).length} de ${res.length}** |`);
  out.push(`| conjunto admissivel por C1 e PREFIXO | **${res.filter((r) => r.m.prefixo).length} de ${res.length}** |`);
  out.push(`| mediana de n nao-decrescente em W | **${res.filter((r) => r.m.monoMedN).length} de ${res.length}** |`);
  out.push(`| n nao-decrescente em W, instante a instante | **${res.filter((r) => r.m.monoNInstante).length} de ${res.length}** |`);
  out.push(`| corte de C1 a ESQUERDA do argmax (por indice) | **${res.filter((r) => r.m.corte !== null && GRADE_W.indexOf(r.m.corte) <= GRADE_W.indexOf(r.m.argmax)).length} de ${res.length}** |`);
  out.push(`| grades degeneradas (C1 nao admite nenhum W) | **${res.length - naoDeg.length}** |`);
  out.push(`| grades saturadas (C1 admite os sete W) | **${res.filter((r) => r.m.saturada).length}** |`);
  out.push(`| divergencia argmax cheia x arredondada | **${res.filter((r) => r.m.argmax !== r.m.argmaxRound).length} de ${res.length}** |`);
  out.push("");

  out.push("## 5. Veredito do criterio de morte, e o delta que discrimina");
  out.push("");
  out.push(`argmax inadmissivel por C1 (a), nao-degeneradas: **${argInad.length} de ${naoDeg.length}** — ${argInad.map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`segundo inadmissivel por C1 (a), nao-degeneradas: **${segInad.length} de ${naoDeg.length}** — ${segInad.map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`argmax inadmissivel sob (b) C1+guarda: **${argInadB.length} de ${naoDeg.length}** — ${argInadB.map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`veredito LITERAL (25 grades, argmax inadmissivel em ${litArgInad.length}): ${litArgInad.length === 0 && res.every((r) => r.m.porW[r.m.segundo].c1) ? "DISPARA" : "NAO DISPARA"}`);
  out.push(`veredito NAO-DEGENERADO (GOVERNANTE): ${argInad.length === 0 && segInad.length === 0 ? "DISPARA" : "NAO DISPARA"}`);
  out.push("");
  out.push(`N1 — theta medio = ${media.toFixed(4)} | sigma = ${sigma.toFixed(4)} | min = ${Math.min(...thetas).toFixed(3)} (${naoDeg[thetas.indexOf(Math.min(...thetas))].nome}) | max = ${Math.max(...thetas).toFixed(3)} (${naoDeg[thetas.indexOf(Math.max(...thetas))].nome})`);
  out.push(`f_obs = ${argInad.length}/${naoDeg.length} = ${fObs.toFixed(4)}`);
  out.push(`**delta = f_obs - <theta> = ${delta.toFixed(4)}** | limiar de legibilidade pre-registrado: |delta| >= 0,10 -> ${Math.abs(delta) >= 0.10 ? "LEGIVEL" : "INDISTINGUIVEL DE ZERO"}`);
  out.push(`P(nenhuma grade inadmissivel | N1, independencia SUPOSTA e falsa) = ${pNenhuma.toExponential(4)}`);
  out.push(`P(pelo menos uma | N1, idem) = ${(1 - pNenhuma).toFixed(6)} — o criterio de sucesso e satisfeito por acaso nessa fracao das realizacoes`);
  out.push("");

  /* ------------------------------------------------------------------ *
   * 6. POST-HOC — NAO pre-registrado. Escrito DEPOIS de ver a secao 5.
   * Nenhum numero aqui e re-medicao: sao re-agregacoes das mesmas celulas
   * ja produzidas acima, e cada uma responde a uma pergunta que o
   * pre-registro nao fez. Marcado como post-hoc para que ninguem o leia
   * como confirmacao pre-registrada (papel, secao 7 e secao 10).
   * ------------------------------------------------------------------ */
  out.push("## 6. POST-HOC — re-agregacoes escritas DEPOIS de ver a secao 5");
  out.push("");

  // 6.a delta sem as grades saturadas, onde theta e zero POR CONSTRUCAO
  const naoSat = naoDeg.filter((r) => !r.m.saturada);
  const thetasNS = naoSat.map((r) => r.theta);
  const mediaNS = thetasNS.reduce((a, b) => a + b, 0) / thetasNS.length;
  const fObsNS = naoSat.filter((r) => !r.m.porW[r.m.argmax].c1).length / naoSat.length;
  out.push(`6.a — sem as ${naoDeg.length - naoSat.length} grades SATURADAS (theta = 0 por construcao: nao ha W reprovado onde o argmax pudesse cair):`);
  out.push(`      grades = ${naoSat.length} | <theta> = ${mediaNS.toFixed(4)} | f_obs = ${fObsNS.toFixed(4)} | delta = ${(fObsNS - mediaNS).toFixed(4)}`);
  out.push("");

  // 6.b vacuidade: C1 admite W com n = 0 em algum instante (analogo de OP-450, que mede C2)
  let vacuos = 0; const vacuosLista = [];
  for (const r of res) for (const w of GRADE_W) {
    const p = r.m.porW[w];
    if (p.c1 && p.vacuo) { vacuos += 1; vacuosLista.push(`${r.nome}:W=${w}(n=${p.n.join("/")})`); }
  }
  out.push(`6.b — pares (grade, W) em que C1 ADMITE um W com n = 0 em algum instante: **${vacuos}**`);
  out.push(`      grades afetadas: ${new Set(vacuosLista.map((x) => x.split(":")[0])).size} de ${res.length}`);
  out.push(`      lista: ${vacuosLista.join(" | ")}`);
  out.push("");

  // 6.c celulas exatamente no piso
  const noPiso = [];
  for (const r of res) for (const w of GRADE_W) if (r.m.porW[w].medianaN === PISO_C1) noPiso.push(`${r.nome}:W=${w}`);
  out.push(`6.c — pares (grade, W) com mediana de n EXATAMENTE no piso 10: **${noPiso.length}** — ${noPiso.join(", ") || "nenhum"}`);
  out.push("");

  // 6.d sobreposicao com o resultado de C2 publicado em RES-T-114 secao 3.1
  const C2_POSITIVAS = ["S19", "S20"];   // RES-T-114 secao 3.1, argmax de Q inadmissivel por C2
  const c1Pos = argInad.map((r) => r.nome);
  const inter = C2_POSITIVAS.filter((x) => c1Pos.includes(x));
  out.push(`6.d — grades em que o argmax e inadmissivel por C2 (RES-T-114 sec. 3.1): ${C2_POSITIVAS.join(", ")}`);
  out.push(`      grades em que o argmax e inadmissivel por C1 (aqui): ${c1Pos.join(", ")}`);
  out.push(`      **intersecao: ${inter.join(", ") || "VAZIA"}**`);
  out.push(`      estado de S19/S20 sob C1: ${C2_POSITIVAS.map((n) => `${n}=${res.find((r) => r.nome === n).m.saturada ? "SATURADA" : "nao saturada"}`).join(", ")}`);
  out.push("");

  process.stdout.write(`${out.join("\n")}\n`);
}

main();

## research/tarefas/T-116/outbox/tabelas/medicao.txt

# T-116 — saida bruta de medir-c1-selecao.js

cadeia congelada: 1296 linhas, 57505 B, 114 tarefas, sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 (CONFERIDO contra o valor das Instrucoes)

## 0. GROUND TRUTH — grade primaria, 68 celulas de T-114 + 14 celulas de C1

estados obtidos:    criada / criada / criada / contexto_pendente / contexto_pendente
estados publicados: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n obtido | n publicado | cob.med. | pub | A obtido | pub | Q obtido | pub | m | pub | **medN** | **pub** | **C1** | **pub** |
|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|
| 0.5 * | 6/6/0/0/0 | 6/6/0/0/0 | 0.000 | 0.000 | 3.2 | 3.2 | 1.71 | 1.71 | 2 | 2 | **0** | **0** | ABAIXO | ABAIXO |
| 1 | 9/14/6/0/0 | 9/14/6/0/0 | 0.059 | 0.059 | 2.7 | 2.7 | 1.74 | 1.74 | 3 | 3 | **6** | **6** | ABAIXO | ABAIXO |
| 2 | 18/23/20/6/0 | 18/23/20/6/0 | 0.198 | 0.198 | 8.2 | 8.2 | 3.75 | 3.75 | 4 | 4 | **18** | **18** | ok | ok |
| 3 | 28/32/29/21/6 | 28/32/29/21/6 | 0.287 | 0.287 | 9.1 | 9.1 | 3.13 | 3.13 | 5 | 5 | **28** | **28** | ok | ok |
| 5 | 36/47/48/44/36 | 36/47/48/44/36 | 0.450 | 0.450 | 1.8 | 1.8 | 1.07 | 1.07 | 5 | 5 | **44** | **44** | ok | ok |
| 7 | 56/69/56/54/50 | 56/69/56/54/50 | 0.554 | 0.554 | 2 | 2 | 1.60 | 1.60 | 5 | 5 | **56** | **56** | ok | ok |
| 10 | 77/91/88/77/76 | 77/91/88/77/76 | 0.871 | 0.871 | 2.5 | 2.5 | 2.15 | 2.15 | 5 | 5 | **77** | **77** | ok | ok |

**celulas conferidas: 82 | iguais: 82 | divergentes: 0**

admissivel por C1 na grade primaria: {2, 3, 5, 7, 10} | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax de A (cheia) = 3 | segundo = 2 | os dois admissiveis por C1: SIM

## 1. Conferencia das grades contra o conjunto definidor

grades: 25 | G1 6 | G2 5 | G3 26 | S1..S22 de 5 cada
instantes definidores testados: 21
colisoes: NENHUMA
G2 contido em G3: SIM (declarado nas Instrucoes)

## 2. Por grade

### G1 — 6 instantes: 2026-08-25T06:00:00Z .. 2026-08-26T12:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 43/28/0/2/8/12 | 10 | ok [vacuo] | 45.4/43.2/—/5.9/10.1/11.2 | 5 | ok | 7.6949 | 7.7 | 0 |
| 1 | 43/43/43/30/8/14 | 36.5 | ok | 45.4/45.4/45.4/40.7/10.1/10.4 | 6 | ok | 4.4950 | 4.5 | 0 |
| 2 | 43/43/43/45/51/57 | 44 | ok | 45.4/45.4/45.4/43.6/39.9/36.8 | 6 | ok | 1.2337 | 1.2 | 0 |
| 3 | 43/43/43/45/51/57 | 44 | ok | 45.4/45.4/45.4/43.6/39.9/36.8 | 6 | ok | 1.2337 | 1.2 | 0 |
| 5 | 67/64/58/56/58/63 | 60.5 | ok | 33/33.8/35.6/36.3/36.2/34.2 | 6 | ok | 1.1000 | 1.1 | 0 |
| 7 | 90/87/85/84/88/93 | 87.5 | ok | 27.8/28.8/29.4/29.9/28.5/27.2 | 6 | ok | 1.0993 | 1.1 | 0 |
| 10 | 100/100/100/101/105/111 | 100.5 | ok | 25/25/25/24.9/24.6/23.9 | 6 | ok | 1.0460 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 1 > 2 > 3 > 5 > 7 > 10
ordem de A arredondada:                  0.5 > 1 > 2 > 3 > 5 > 7 > 10
argmax(cheia) = 0.5 (indice 1/7) | segundo = 1 | argmax(arred.) = 0.5 | segundo(arred.) = 1
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### G2 — 5 instantes: 2026-08-20T15:00:00Z .. 2026-08-24T15:00:00Z

gargalo por instante: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 7/5/0/0/0 | 0 | **reprova** [vacuo] | 0.7/1/—/—/— | 2 | reprova | 1.4286 | 1.4 | 0 |
| 1 | 12/13/4/0/0 | 4 | **reprova** [vacuo] | 1/1.4/3.2/—/— | 3 | ok | 3.2000 | 3.2 | 0 |
| 2 | 19/25/17/4/0 | 17 | ok [vacuo] | 3.9/1.2/1.8/0.1/— | 4 | ok | 39.0000 | 39 | 0 |
| 3 | 31/32/29/18/4 | 29 | ok | 12.4/2.9/1.5/8.8/0.1 | 5 | ok | 124.0000 | 124 | 0 |
| 5 | 39/48/48/43/35 | 43 | ok | 14.3/11.1/8.7/12.8/12.4 | 5 | ok | 1.6437 | 1.6 | 0 |
| 7 | 59/70/56/53/50 | 56 | ok | 19.8/16/10.5/10.4/11 | 5 | ok | 1.9038 | 1.9 | 0 |
| 10 | 80/93/88/77/75 | 80 | ok | 17.1/14.9/15.7/7.2/7.4 | 5 | ok | 2.3750 | 2.4 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 2 > 1 > 10 > 7 > 5 > 0.5
ordem de A arredondada:                  3 > 2 > 1 > 10 > 7 > 5 > 0.5
argmax(cheia) = 3 (indice 4/7) | segundo = 2 | argmax(arred.) = 3 | segundo(arred.) = 2
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.270

### G3 — 26 instantes: 2026-08-20T03:00:00Z .. 2026-08-26T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 5/8/7/7/8/7/5/3/4/3/0/0/0/0/0/0/0/0/0/13/17/30/26/0/4/9 | 4 | **reprova** [vacuo] | 1.4/0.9/0.7/1.1/1.6/1.5/1/1.3/3.2/4/—/—/—/—/—/—/—/—/—/48.2/50.5/44.2/42/—/8/10.5 | 16 | ok | 72.1429 | 72.1 | 0 |
| 1 | 6/9/12/15/15/14/13/10/9/6/4/3/0/0/0/0/0/0/0/13/17/43/43/30/30/9 | 9 | **reprova** [vacuo] | 1.2/1/1/1/1.2/1.3/1.4/1.4/2/2.7/3.2/0.1/—/—/—/—/—/—/—/48.2/50.5/45.4/45.4/44.2/37.5/10.5 | 19 | ok | 505.0000 | 505 | 0 |
| 2 | 18/20/19/20/21/23/25/25/24/20/17/13/9/7/4/3/0/0/0/13/17/43/43/43/47/52 | 19.5 | ok [vacuo] | 10.3/4.9/3.9/3.4/1.2/1.2/1.2/1.2/1.5/1.7/1.8/8.8/7.4/9.5/0.1/0.1/—/—/—/48.2/50.5/45.4/45.4/45.4/42.2/39.4 | 23 | ok | 505.0000 | 505 | 0 |
| 3 | 25/28/31/35/33/34/32/30/30/29/29/33/28/21/18/13/9/7/4/16/17/43/43/43/47/52 | 29.5 | ok | 16.6/13.7/12.4/11.2/6.1/3.4/2.9/2.8/1.4/1.5/1.5/12.4/11.8/10/8.8/8.8/7.4/9.5/0.1/39.2/50.5/45.4/45.4/45.4/42.2/39.4 | 26 | ok | 505.0000 | 505 | 0 |
| 5 | 37/36/39/43/45/47/48/48/49/48/48/50/47/45/43/41/38/37/35/46/45/64/61/56/56/59 | 46.5 | ok | 15.6/15.4/14.3/13.1/12.4/11.7/11.1/10.5/9.2/8.7/8.7/11/11.7/12.2/12.8/13.4/13.2/12.7/12.4/22.5/26.4/33.8/34.6/36.9/36.6/35.8 | 26 | ok | 4.2414 | 4.2 | 0 |
| 7 | 52/56/59/63/66/69/70/69/61/56/56/57/55/54/53/52/51/50/50/63/64/88/86/84/85/89 | 60 | ok | 22.4/20.8/19.8/18.6/17.5/16.8/16/15.1/10.1/10.5/10.5/9.7/10/10.2/10.4/10.6/10.8/11/11/18.7/22/28.4/29.1/29.8/29.2/28.3 | 26 | ok | 3.0722 | 3.1 | 0 |
| 10 | 73/77/80/84/88/91/93/94/97/88/88/88/77/77/77/77/76/76/75/86/79/100/100/100/102/106 | 87 | ok | 18.6/17.7/17.1/16.3/15.7/15.2/14.9/14.7/14.4/15.7/15.7/6.3/7.2/7.2/7.2/7.2/7.3/7.3/7.4/13.7/17.8/25/25/25/24.8/24.5 | 26 | ok | 3.9683 | 4 | 0 |

ordem de A cheia (desc, empate: W menor): 1 > 2 > 3 > 0.5 > 5 > 10 > 7
ordem de A arredondada:                  1 > 2 > 3 > 0.5 > 5 > 10 > 7
argmax(cheia) = 1 (indice 2/7) | segundo = 2 | argmax(arred.) = 1 | segundo(arred.) = 2
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.500

### S1 — 5 instantes: 2026-08-20T03:00:00Z .. 2026-08-21T03:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 5/8/7/7/8 | 7 | **reprova** | 1.4/0.9/0.7/1.1/1.6 | 5 | ok | 2.2857 | 2.3 | 0 |
| 1 | 6/9/12/15/15 | 12 | ok | 1.2/1/1/1/1.2 | 5 | ok | 1.2000 | 1.2 | 0 |
| 2 | 18/20/19/20/21 | 20 | ok | 10.3/4.9/3.9/3.4/1.2 | 5 | ok | 8.5833 | 8.6 | 0 |
| 3 | 25/28/31/35/33 | 31 | ok | 16.6/13.7/12.4/11.2/6.1 | 5 | ok | 2.7213 | 2.7 | 0 |
| 5 | 37/36/39/43/45 | 39 | ok | 15.6/15.4/14.3/13.1/12.4 | 5 | ok | 1.2581 | 1.3 | 0 |
| 7 | 52/56/59/63/66 | 59 | ok | 22.4/20.8/19.8/18.6/17.5 | 5 | ok | 1.2800 | 1.3 | 0 |
| 10 | 73/77/80/84/88 | 80 | ok | 18.6/17.7/17.1/16.3/15.7 | 5 | ok | 1.1847 | 1.2 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 0.5 > 7 > 5 > 1 > 10
ordem de A arredondada:                  2 > 3 > 0.5 > 5 > 7 > 1 > 10
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.155

### S2 — 5 instantes: 2026-08-20T09:00:00Z .. 2026-08-21T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 8/7/7/8/7 | 7 | **reprova** | 0.9/0.7/1.1/1.6/1.5 | 5 | ok | 2.2857 | 2.3 | 0 |
| 1 | 9/12/15/15/14 | 14 | ok | 1/1/1/1.2/1.3 | 5 | ok | 1.3000 | 1.3 | 0 |
| 2 | 20/19/20/21/23 | 20 | ok | 4.9/3.9/3.4/1.2/1.2 | 5 | ok | 4.0833 | 4.1 | 0 |
| 3 | 28/31/35/33/34 | 33 | ok | 13.7/12.4/11.2/6.1/3.4 | 5 | ok | 4.0294 | 4 | 0 |
| 5 | 36/39/43/45/47 | 43 | ok | 15.4/14.3/13.1/12.4/11.7 | 5 | ok | 1.3162 | 1.3 | 0 |
| 7 | 56/59/63/66/69 | 63 | ok | 20.8/19.8/18.6/17.5/16.8 | 5 | ok | 1.2381 | 1.2 | 0 |
| 10 | 77/80/84/88/91 | 84 | ok | 17.7/17.1/16.3/15.7/15.2 | 5 | ok | 1.1645 | 1.2 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 0.5 > 5 > 1 > 7 > 10
ordem de A arredondada:                  2 > 3 > 0.5 > 1 > 5 > 7 > 10
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.100

### S3 — 5 instantes: 2026-08-20T15:00:00Z .. 2026-08-21T15:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 7/7/8/7/5 | 7 | **reprova** | 0.7/1.1/1.6/1.5/1 | 5 | ok | 2.2857 | 2.3 | 0 |
| 1 | 12/15/15/14/13 | 14 | ok | 1/1/1.2/1.3/1.4 | 5 | ok | 1.4000 | 1.4 | 0 |
| 2 | 19/20/21/23/25 | 21 | ok | 3.9/3.4/1.2/1.2/1.2 | 5 | ok | 3.2500 | 3.3 | 0 |
| 3 | 31/35/33/34/32 | 33 | ok | 12.4/11.2/6.1/3.4/2.9 | 5 | ok | 4.2759 | 4.3 | 0 |
| 5 | 39/43/45/47/48 | 45 | ok | 14.3/13.1/12.4/11.7/11.1 | 5 | ok | 1.2883 | 1.3 | 0 |
| 7 | 59/63/66/69/70 | 66 | ok | 19.8/18.6/17.5/16.8/16 | 5 | ok | 1.2375 | 1.2 | 0 |
| 10 | 80/84/88/91/93 | 88 | ok | 17.1/16.3/15.7/15.2/14.9 | 5 | ok | 1.1477 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 2 > 0.5 > 1 > 5 > 7 > 10
ordem de A arredondada:                  3 > 2 > 0.5 > 1 > 5 > 7 > 10
argmax(cheia) = 3 (indice 4/7) | segundo = 2 | argmax(arred.) = 3 | segundo(arred.) = 2
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.170

### S4 — 5 instantes: 2026-08-20T21:00:00Z .. 2026-08-21T21:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 7/8/7/5/3 | 7 | **reprova** | 1.1/1.6/1.5/1/1.3 | 5 | ok | 1.6000 | 1.6 | 0 |
| 1 | 15/15/14/13/10 | 14 | ok | 1/1.2/1.3/1.4/1.4 | 5 | ok | 1.4000 | 1.4 | 0 |
| 2 | 20/21/23/25/25 | 23 | ok | 3.4/1.2/1.2/1.2/1.2 | 5 | ok | 2.8333 | 2.8 | 0 |
| 3 | 35/33/34/32/30 | 33 | ok | 11.2/6.1/3.4/2.9/2.8 | 5 | ok | 4.0000 | 4 | 0 |
| 5 | 43/45/47/48/48 | 47 | ok | 13.1/12.4/11.7/11.1/10.5 | 5 | ok | 1.2476 | 1.2 | 0 |
| 7 | 63/66/69/70/69 | 69 | ok | 18.6/17.5/16.8/16/15.1 | 5 | ok | 1.2318 | 1.2 | 0 |
| 10 | 84/88/91/93/94 | 91 | ok | 16.3/15.7/15.2/14.9/14.7 | 5 | ok | 1.1088 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 2 > 0.5 > 1 > 5 > 7 > 10
ordem de A arredondada:                  3 > 2 > 0.5 > 1 > 5 > 7 > 10
argmax(cheia) = 3 (indice 4/7) | segundo = 2 | argmax(arred.) = 3 | segundo(arred.) = 2
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.145

### S5 — 5 instantes: 2026-08-21T03:00:00Z .. 2026-08-22T03:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 8/7/5/3/4 | 5 | **reprova** | 1.6/1.5/1/1.3/3.2 | 5 | ok | 3.2000 | 3.2 | 0 |
| 1 | 15/14/13/10/9 | 13 | ok | 1.2/1.3/1.4/1.4/2 | 5 | ok | 1.6667 | 1.7 | 0 |
| 2 | 21/23/25/25/24 | 24 | ok | 1.2/1.2/1.2/1.2/1.5 | 5 | ok | 1.2500 | 1.3 | 0 |
| 3 | 33/34/32/30/30 | 32 | ok | 6.1/3.4/2.9/2.8/1.4 | 5 | ok | 4.3571 | 4.4 | 0 |
| 5 | 45/47/48/48/49 | 48 | ok | 12.4/11.7/11.1/10.5/9.2 | 5 | ok | 1.3478 | 1.3 | 0 |
| 7 | 66/69/70/69/61 | 69 | ok | 17.5/16.8/16/15.1/10.1 | 5 | ok | 1.7327 | 1.7 | 0 |
| 10 | 88/91/93/94/97 | 93 | ok | 15.7/15.2/14.9/14.7/14.4 | 5 | ok | 1.0903 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 0.5 > 7 > 1 > 5 > 2 > 10
ordem de A arredondada:                  3 > 0.5 > 1 > 7 > 2 > 5 > 10
argmax(cheia) = 3 (indice 4/7) | segundo = 0.5 | argmax(arred.) = 3 | segundo(arred.) = 0.5
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: **NAO**
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.180

### S6 — 5 instantes: 2026-08-21T09:00:00Z .. 2026-08-22T09:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 7/5/3/4/3 | 4 | **reprova** | 1.5/1/1.3/3.2/4 | 5 | ok | 4.0000 | 4 | 0 |
| 1 | 14/13/10/9/6 | 10 | ok | 1.3/1.4/1.4/2/2.7 | 5 | ok | 2.0769 | 2.1 | 0 |
| 2 | 23/25/25/24/20 | 24 | ok | 1.2/1.2/1.2/1.5/1.7 | 5 | ok | 1.4167 | 1.4 | 0 |
| 3 | 34/32/30/30/29 | 30 | ok | 3.4/2.9/2.8/1.4/1.5 | 5 | ok | 2.4286 | 2.4 | 0 |
| 5 | 47/48/48/49/48 | 48 | ok | 11.7/11.1/10.5/9.2/8.7 | 5 | ok | 1.3448 | 1.3 | 0 |
| 7 | 69/70/69/61/56 | 69 | ok | 16.8/16/15.1/10.1/10.5 | 5 | ok | 1.6634 | 1.7 | 0 |
| 10 | 91/93/94/97/88 | 93 | ok | 15.2/14.9/14.7/14.4/15.7 | 5 | ok | 1.0903 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 3 > 1 > 7 > 2 > 5 > 10
ordem de A arredondada:                  0.5 > 3 > 1 > 7 > 2 > 5 > 10
argmax(cheia) = 0.5 (indice 1/7) | segundo = 3 | argmax(arred.) = 0.5 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.145

### S7 — 5 instantes: 2026-08-21T15:00:00Z .. 2026-08-22T15:00:00Z

gargalo por instante: criada / criada / criada / criada / criada

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 5/3/4/3/0 | 3 | **reprova** [vacuo] | 1/1.3/3.2/4/— | 4 | ok | 4.0000 | 4 | 0 |
| 1 | 13/10/9/6/4 | 9 | **reprova** | 1.4/1.4/2/2.7/3.2 | 5 | ok | 2.2857 | 2.3 | 0 |
| 2 | 25/25/24/20/17 | 24 | ok | 1.2/1.2/1.5/1.7/1.8 | 5 | ok | 1.5000 | 1.5 | 0 |
| 3 | 32/30/30/29/29 | 30 | ok | 2.9/2.8/1.4/1.5/1.5 | 5 | ok | 2.0714 | 2.1 | 0 |
| 5 | 48/48/49/48/48 | 48 | ok | 11.1/10.5/9.2/8.7/8.7 | 5 | ok | 1.2759 | 1.3 | 0 |
| 7 | 70/69/61/56/56 | 61 | ok | 16/15.1/10.1/10.5/10.5 | 5 | ok | 1.5842 | 1.6 | 0 |
| 10 | 93/94/97/88/88 | 93 | ok | 14.9/14.7/14.4/15.7/15.7 | 5 | ok | 1.0903 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 1 > 3 > 7 > 2 > 5 > 10
ordem de A arredondada:                  0.5 > 1 > 3 > 7 > 2 > 5 > 10
argmax(cheia) = 0.5 (indice 1/7) | segundo = 1 | argmax(arred.) = 0.5 | segundo(arred.) = 1
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: **NAO**
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.315

### S8 — 5 instantes: 2026-08-21T21:00:00Z .. 2026-08-22T21:00:00Z

gargalo por instante: criada / criada / criada / criada / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 3/4/3/0/0 | 3 | **reprova** [vacuo] | 1.3/3.2/4/—/— | 3 | ok | 3.0769 | 3.1 | 0 |
| 1 | 10/9/6/4/3 | 6 | **reprova** | 1.4/2/2.7/3.2/0.1 | 5 | ok | 32.0000 | 32 | 0 |
| 2 | 25/24/20/17/13 | 20 | ok | 1.2/1.5/1.7/1.8/8.8 | 5 | ok | 7.3333 | 7.3 | 0 |
| 3 | 30/30/29/29/33 | 30 | ok | 2.8/1.4/1.5/1.5/12.4 | 5 | ok | 8.8571 | 8.9 | 0 |
| 5 | 48/49/48/48/50 | 48 | ok | 10.5/9.2/8.7/8.7/11 | 5 | ok | 1.2644 | 1.3 | 0 |
| 7 | 69/61/56/56/57 | 57 | ok | 15.1/10.1/10.5/10.5/9.7 | 5 | ok | 1.5567 | 1.6 | 0 |
| 10 | 94/97/88/88/88 | 88 | ok | 14.7/14.4/15.7/15.7/6.3 | 5 | ok | 2.4921 | 2.5 | 0 |

ordem de A cheia (desc, empate: W menor): 1 > 3 > 2 > 0.5 > 10 > 7 > 5
ordem de A arredondada:                  1 > 3 > 2 > 0.5 > 10 > 7 > 5
argmax(cheia) = 1 (indice 2/7) | segundo = 3 | argmax(arred.) = 1 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.310

### S9 — 5 instantes: 2026-08-22T03:00:00Z .. 2026-08-23T03:00:00Z

gargalo por instante: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 4/3/0/0/0 | 0 | **reprova** [vacuo] | 3.2/4/—/—/— | 2 | reprova | 1.2500 | 1.3 | 0 |
| 1 | 9/6/4/3/0 | 4 | **reprova** [vacuo] | 2/2.7/3.2/0.1/— | 4 | ok | 32.0000 | 32 | 0 |
| 2 | 24/20/17/13/9 | 17 | ok | 1.5/1.7/1.8/8.8/7.4 | 5 | ok | 5.8667 | 5.9 | 0 |
| 3 | 30/29/29/33/28 | 29 | ok | 1.4/1.5/1.5/12.4/11.8 | 5 | ok | 8.8571 | 8.9 | 0 |
| 5 | 49/48/48/50/47 | 48 | ok | 9.2/8.7/8.7/11/11.7 | 5 | ok | 1.3448 | 1.3 | 0 |
| 7 | 61/56/56/57/55 | 56 | ok | 10.1/10.5/10.5/9.7/10 | 5 | ok | 1.0825 | 1.1 | 0 |
| 10 | 97/88/88/88/77 | 88 | ok | 14.4/15.7/15.7/6.3/7.2 | 5 | ok | 2.4921 | 2.5 | 0 |

ordem de A cheia (desc, empate: W menor): 1 > 3 > 2 > 10 > 5 > 0.5 > 7
ordem de A arredondada:                  1 > 3 > 2 > 10 > 0.5 > 5 > 7
argmax(cheia) = 1 (indice 2/7) | segundo = 3 | argmax(arred.) = 1 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.280

### S10 — 5 instantes: 2026-08-22T09:00:00Z .. 2026-08-23T09:00:00Z

gargalo por instante: criada / criada / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 3/0/0/0/0 | 0 | **reprova** [vacuo] | 4/—/—/—/— | 1 | reprova | 1.0000 | 1 | 0 |
| 1 | 6/4/3/0/0 | 3 | **reprova** [vacuo] | 2.7/3.2/0.1/—/— | 3 | ok | 32.0000 | 32 | 0 |
| 2 | 20/17/13/9/7 | 13 | ok | 1.7/1.8/8.8/7.4/9.5 | 5 | ok | 5.5882 | 5.6 | 0 |
| 3 | 29/29/33/28/21 | 29 | ok | 1.5/1.5/12.4/11.8/10 | 5 | ok | 8.2667 | 8.3 | 0 |
| 5 | 48/48/50/47/45 | 48 | ok | 8.7/8.7/11/11.7/12.2 | 5 | ok | 1.4023 | 1.4 | 0 |
| 7 | 56/56/57/55/54 | 56 | ok | 10.5/10.5/9.7/10/10.2 | 5 | ok | 1.0825 | 1.1 | 0 |
| 10 | 88/88/88/77/77 | 88 | ok | 15.7/15.7/6.3/7.2/7.2 | 5 | ok | 2.4921 | 2.5 | 0 |

ordem de A cheia (desc, empate: W menor): 1 > 3 > 2 > 10 > 5 > 7 > 0.5
ordem de A arredondada:                  1 > 3 > 2 > 10 > 5 > 7 > 0.5
argmax(cheia) = 1 (indice 2/7) | segundo = 3 | argmax(arred.) = 1 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {2, 3, 5, 7, 10} | corte (menor admissivel) = 2 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.260

### S11 — 5 instantes: 2026-08-22T15:00:00Z .. 2026-08-23T15:00:00Z

gargalo por instante: criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 4/3/0/0/0 | 0 | **reprova** [vacuo] | 3.2/0.1/—/—/— | 2 | reprova | 32.0000 | 32 | 0 |
| 2 | 17/13/9/7/4 | 9 | **reprova** | 1.8/8.8/7.4/9.5/0.1 | 5 | ok | 95.0000 | 95 | 0 |
| 3 | 29/33/28/21/18 | 28 | ok | 1.5/12.4/11.8/10/8.8 | 5 | ok | 8.2667 | 8.3 | 0 |
| 5 | 48/50/47/45/43 | 47 | ok | 8.7/11/11.7/12.2/12.8 | 5 | ok | 1.4713 | 1.5 | 0 |
| 7 | 56/57/55/54/53 | 55 | ok | 10.5/9.7/10/10.2/10.4 | 5 | ok | 1.0825 | 1.1 | 0 |
| 10 | 88/88/77/77/77 | 77 | ok | 15.7/6.3/7.2/7.2/7.2 | 5 | ok | 2.4921 | 2.5 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 1 > 3 > 10 > 5 > 7
ordem de A arredondada:                  2 > 1 > 3 > 10 > 5 > 7
argmax(cheia) = 2 (indice 3/7) | segundo = 1 | argmax(arred.) = 2 | segundo(arred.) = 1
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {3, 5, 7, 10} | corte (menor admissivel) = 3 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: **NAO**
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.470

### S12 — 5 instantes: 2026-08-22T21:00:00Z .. 2026-08-23T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 3/0/0/0/0 | 0 | **reprova** [vacuo] | 0.1/—/—/—/— | 1 | reprova | 1.0000 | 1 | 0 |
| 2 | 13/9/7/4/3 | 7 | **reprova** | 8.8/7.4/9.5/0.1/0.1 | 5 | ok | 95.0000 | 95 | 0 |
| 3 | 33/28/21/18/13 | 21 | ok | 12.4/11.8/10/8.8/8.8 | 5 | ok | 1.4091 | 1.4 | 0 |
| 5 | 50/47/45/43/41 | 45 | ok | 11/11.7/12.2/12.8/13.4 | 5 | ok | 1.2182 | 1.2 | 0 |
| 7 | 57/55/54/53/52 | 54 | ok | 9.7/10/10.2/10.4/10.6 | 5 | ok | 1.0928 | 1.1 | 0 |
| 10 | 88/77/77/77/77 | 77 | ok | 6.3/7.2/7.2/7.2/7.2 | 5 | ok | 1.1429 | 1.1 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 5 > 10 > 7 > 1
ordem de A arredondada:                  2 > 3 > 5 > 7 > 10 > 1
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {3, 5, 7, 10} | corte (menor admissivel) = 3 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.465

### S13 — 5 instantes: 2026-08-23T03:00:00Z .. 2026-08-24T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 2 | 9/7/4/3/0 | 4 | **reprova** [vacuo] | 7.4/9.5/0.1/0.1/— | 4 | ok | 95.0000 | 95 | 0 |
| 3 | 28/21/18/13/9 | 18 | ok | 11.8/10/8.8/8.8/7.4 | 5 | ok | 1.5946 | 1.6 | 0 |
| 5 | 47/45/43/41/38 | 43 | ok | 11.7/12.2/12.8/13.4/13.2 | 5 | ok | 1.1453 | 1.1 | 0 |
| 7 | 55/54/53/52/51 | 53 | ok | 10/10.2/10.4/10.6/10.8 | 5 | ok | 1.0800 | 1.1 | 0 |
| 10 | 77/77/77/77/76 | 77 | ok | 7.2/7.2/7.2/7.2/7.3 | 5 | ok | 1.0139 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 5 > 7 > 10
ordem de A arredondada:                  2 > 3 > 5 > 7 > 10
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {3, 5, 7, 10} | corte (menor admissivel) = 3 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.450

### S14 — 5 instantes: 2026-08-23T09:00:00Z .. 2026-08-24T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 2 | 7/4/3/0/0 | 3 | **reprova** [vacuo] | 9.5/0.1/0.1/—/— | 3 | ok | 95.0000 | 95 | 0 |
| 3 | 21/18/13/9/7 | 13 | ok | 10/8.8/8.8/7.4/9.5 | 5 | ok | 1.3514 | 1.4 | 0 |
| 5 | 45/43/41/38/37 | 41 | ok | 12.2/12.8/13.4/13.2/12.7 | 5 | ok | 1.0984 | 1.1 | 0 |
| 7 | 54/53/52/51/50 | 52 | ok | 10.2/10.4/10.6/10.8/11 | 5 | ok | 1.0784 | 1.1 | 0 |
| 10 | 77/77/77/76/76 | 77 | ok | 7.2/7.2/7.2/7.3/7.3 | 5 | ok | 1.0139 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 5 > 7 > 10
ordem de A arredondada:                  2 > 3 > 5 > 7 > 10
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {3, 5, 7, 10} | corte (menor admissivel) = 3 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.440

### S15 — 5 instantes: 2026-08-23T15:00:00Z .. 2026-08-24T15:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 1 | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | reprova | — | — | 0 |
| 2 | 4/3/0/0/0 | 0 | **reprova** [vacuo] | 0.1/0.1/—/—/— | 2 | reprova | 1.0000 | 1 | 0 |
| 3 | 18/13/9/7/4 | 9 | **reprova** | 8.8/8.8/7.4/9.5/0.1 | 5 | ok | 95.0000 | 95 | 0 |
| 5 | 43/41/38/37/35 | 38 | ok | 12.8/13.4/13.2/12.7/12.4 | 5 | ok | 1.0806 | 1.1 | 0 |
| 7 | 53/52/51/50/50 | 51 | ok | 10.4/10.6/10.8/11/11 | 5 | ok | 1.0577 | 1.1 | 0 |
| 10 | 77/77/76/76/75 | 76 | ok | 7.2/7.2/7.3/7.3/7.4 | 5 | ok | 1.0278 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 5 > 7 > 10 > 2
ordem de A arredondada:                  3 > 5 > 7 > 2 > 10
argmax(cheia) = 3 (indice 4/7) | segundo = 5 | argmax(arred.) = 3 | segundo(arred.) = 5
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {5, 7, 10} | corte (menor admissivel) = 5 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.620

### S16 — 5 instantes: 2026-08-23T21:00:00Z .. 2026-08-24T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/0/13 | 0 | **reprova** [vacuo] | —/—/—/—/48.2 | 1 | reprova | 1.0000 | 1 | 0 |
| 1 | 0/0/0/0/13 | 0 | **reprova** [vacuo] | —/—/—/—/48.2 | 1 | reprova | 1.0000 | 1 | 0 |
| 2 | 3/0/0/0/13 | 0 | **reprova** [vacuo] | 0.1/—/—/—/48.2 | 2 | reprova | 482.0000 | 482 | 0 |
| 3 | 13/9/7/4/16 | 9 | **reprova** | 8.8/7.4/9.5/0.1/39.2 | 5 | ok | 392.0000 | 392 | 0 |
| 5 | 41/38/37/35/46 | 38 | ok | 13.4/13.2/12.7/12.4/22.5 | 5 | ok | 1.8145 | 1.8 | 0 |
| 7 | 52/51/50/50/63 | 51 | ok | 10.6/10.8/11/11/18.7 | 5 | ok | 1.7642 | 1.8 | 0 |
| 10 | 77/76/76/75/86 | 76 | ok | 7.2/7.3/7.3/7.4/13.7 | 5 | ok | 1.9028 | 1.9 | 0 |

ordem de A cheia (desc, empate: W menor): 2 > 3 > 10 > 5 > 7 > 0.5 > 1
ordem de A arredondada:                  2 > 3 > 10 > 5 > 7 > 0.5 > 1
argmax(cheia) = 2 (indice 3/7) | segundo = 3 | argmax(arred.) = 2 | segundo(arred.) = 3
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {5, 7, 10} | corte (menor admissivel) = 5 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: **NAO**
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.620

### S17 — 5 instantes: 2026-08-24T03:00:00Z .. 2026-08-25T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/0/13/17 | 0 | **reprova** [vacuo] | —/—/—/48.2/50.5 | 2 | reprova | 1.0477 | 1 | 0 |
| 1 | 0/0/0/13/17 | 0 | **reprova** [vacuo] | —/—/—/48.2/50.5 | 2 | reprova | 1.0477 | 1 | 0 |
| 2 | 0/0/0/13/17 | 0 | **reprova** [vacuo] | —/—/—/48.2/50.5 | 2 | reprova | 1.0477 | 1 | 0 |
| 3 | 9/7/4/16/17 | 9 | **reprova** | 7.4/9.5/0.1/39.2/50.5 | 5 | ok | 505.0000 | 505 | 0 |
| 5 | 38/37/35/46/45 | 38 | ok | 13.2/12.7/12.4/22.5/26.4 | 5 | ok | 2.1290 | 2.1 | 0 |
| 7 | 51/50/50/63/64 | 51 | ok | 10.8/11/11/18.7/22 | 5 | ok | 2.0370 | 2 | 0 |
| 10 | 76/76/75/86/79 | 76 | ok | 7.3/7.3/7.4/13.7/17.8 | 5 | ok | 2.4384 | 2.4 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
ordem de A arredondada:                  3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax(cheia) = 3 (indice 4/7) | segundo = 10 | argmax(arred.) = 3 | segundo(arred.) = 10
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {5, 7, 10} | corte (menor admissivel) = 5 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.585

### S18 — 5 instantes: 2026-08-24T09:00:00Z .. 2026-08-25T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/0/13/17/30 | 13 | ok [vacuo] | —/—/48.2/50.5/44.2 | 3 | ok | 1.1425 | 1.1 | 0 |
| 1 | 0/0/13/17/43 | 13 | ok [vacuo] | —/—/48.2/50.5/45.4 | 3 | ok | 1.1123 | 1.1 | 0 |
| 2 | 0/0/13/17/43 | 13 | ok [vacuo] | —/—/48.2/50.5/45.4 | 3 | ok | 1.1123 | 1.1 | 0 |
| 3 | 7/4/16/17/43 | 16 | ok | 9.5/0.1/39.2/50.5/45.4 | 5 | ok | 505.0000 | 505 | 0 |
| 5 | 37/35/46/45/64 | 45 | ok | 12.7/12.4/22.5/26.4/33.8 | 5 | ok | 2.7258 | 2.7 | 0 |
| 7 | 50/50/63/64/88 | 63 | ok | 11/11/18.7/22/28.4 | 5 | ok | 2.5818 | 2.6 | 0 |
| 10 | 76/75/86/79/100 | 79 | ok | 7.3/7.4/13.7/17.8/25 | 5 | ok | 3.4247 | 3.4 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
ordem de A arredondada:                  3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax(cheia) = 3 (indice 4/7) | segundo = 10 | argmax(arred.) = 3 | segundo(arred.) = 10
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### S19 — 5 instantes: 2026-08-24T15:00:00Z .. 2026-08-25T15:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 0/13/17/30/26 | 17 | ok [vacuo] | —/48.2/50.5/44.2/42 | 4 | ok | 1.2024 | 1.2 | 0 |
| 1 | 0/13/17/43/43 | 17 | ok [vacuo] | —/48.2/50.5/45.4/45.4 | 4 | ok | 1.1123 | 1.1 | 0 |
| 2 | 0/13/17/43/43 | 17 | ok [vacuo] | —/48.2/50.5/45.4/45.4 | 4 | ok | 1.1123 | 1.1 | 0 |
| 3 | 4/16/17/43/43 | 17 | ok | 0.1/39.2/50.5/45.4/45.4 | 5 | ok | 505.0000 | 505 | 0 |
| 5 | 35/46/45/64/61 | 46 | ok | 12.4/22.5/26.4/33.8/34.6 | 5 | ok | 2.7903 | 2.8 | 0 |
| 7 | 50/63/64/88/86 | 64 | ok | 11/18.7/22/28.4/29.1 | 5 | ok | 2.6455 | 2.6 | 0 |
| 10 | 75/86/79/100/100 | 86 | ok | 7.4/13.7/17.8/25/25 | 5 | ok | 3.3784 | 3.4 | 0 |

ordem de A cheia (desc, empate: W menor): 3 > 10 > 5 > 7 > 0.5 > 1 > 2
ordem de A arredondada:                  3 > 10 > 5 > 7 > 0.5 > 1 > 2
argmax(cheia) = 3 (indice 4/7) | segundo = 10 | argmax(arred.) = 3 | segundo(arred.) = 10
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### S20 — 5 instantes: 2026-08-24T21:00:00Z .. 2026-08-25T21:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 13/17/30/26/0 | 17 | ok [vacuo] | 48.2/50.5/44.2/42/— | 4 | ok | 1.2024 | 1.2 | 0 |
| 1 | 13/17/43/43/30 | 30 | ok | 48.2/50.5/45.4/45.4/44.2 | 5 | ok | 1.1425 | 1.1 | 0 |
| 2 | 13/17/43/43/43 | 43 | ok | 48.2/50.5/45.4/45.4/45.4 | 5 | ok | 1.1123 | 1.1 | 0 |
| 3 | 16/17/43/43/43 | 43 | ok | 39.2/50.5/45.4/45.4/45.4 | 5 | ok | 1.2883 | 1.3 | 0 |
| 5 | 46/45/64/61/56 | 56 | ok | 22.5/26.4/33.8/34.6/36.9 | 5 | ok | 1.6400 | 1.6 | 0 |
| 7 | 63/64/88/86/84 | 84 | ok | 18.7/22/28.4/29.1/29.8 | 5 | ok | 1.5936 | 1.6 | 0 |
| 10 | 86/79/100/100/100 | 100 | ok | 13.7/17.8/25/25/25 | 5 | ok | 1.8248 | 1.8 | 0 |

ordem de A cheia (desc, empate: W menor): 10 > 5 > 7 > 3 > 0.5 > 1 > 2
ordem de A arredondada:                  10 > 5 > 7 > 3 > 0.5 > 1 > 2
argmax(cheia) = 10 (indice 7/7) | segundo = 5 | argmax(arred.) = 10 | segundo(arred.) = 5
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### S21 — 5 instantes: 2026-08-25T03:00:00Z .. 2026-08-26T03:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 17/30/26/0/4 | 17 | ok [vacuo] | 50.5/44.2/42/—/8 | 4 | ok | 6.3125 | 6.3 | 0 |
| 1 | 17/43/43/30/30 | 30 | ok | 50.5/45.4/45.4/44.2/37.5 | 5 | ok | 1.3467 | 1.3 | 0 |
| 2 | 17/43/43/43/47 | 43 | ok | 50.5/45.4/45.4/45.4/42.2 | 5 | ok | 1.1967 | 1.2 | 0 |
| 3 | 17/43/43/43/47 | 43 | ok | 50.5/45.4/45.4/45.4/42.2 | 5 | ok | 1.1967 | 1.2 | 0 |
| 5 | 45/64/61/56/56 | 56 | ok | 26.4/33.8/34.6/36.9/36.6 | 5 | ok | 1.3977 | 1.4 | 0 |
| 7 | 64/88/86/84/85 | 85 | ok | 22/28.4/29.1/29.8/29.2 | 5 | ok | 1.3545 | 1.4 | 0 |
| 10 | 79/100/100/100/102 | 100 | ok | 17.8/25/25/25/24.8 | 5 | ok | 1.4045 | 1.4 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 10 > 5 > 7 > 1 > 2 > 3
ordem de A arredondada:                  0.5 > 5 > 7 > 10 > 1 > 2 > 3
argmax(cheia) = 0.5 (indice 1/7) | segundo = 10 | argmax(arred.) = 0.5 | segundo(arred.) = 5
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: **SIM**
admissiveis por C1: {0.5, 1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 0.5 | contiguo: SIM | sufixo: SIM | prefixo: SIM
argmax admissivel por C1 (a) PURO: SIM | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): SIM
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: SIM
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): SIM
N1 — theta (200 seeds) = 0.000

### S22 — 5 instantes: 2026-08-25T09:00:00Z .. 2026-08-26T09:00:00Z

gargalo por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |
|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|
| 0.5 * | 30/26/0/4/9 | 9 | **reprova** [vacuo] | 44.2/42/—/8/10.5 | 4 | ok | 5.5250 | 5.5 | 0 |
| 1 | 43/43/30/30/9 | 30 | ok | 45.4/45.4/44.2/37.5/10.5 | 5 | ok | 4.3238 | 4.3 | 0 |
| 2 | 43/43/43/47/52 | 43 | ok | 45.4/45.4/45.4/42.2/39.4 | 5 | ok | 1.1523 | 1.2 | 0 |
| 3 | 43/43/43/47/52 | 43 | ok | 45.4/45.4/45.4/42.2/39.4 | 5 | ok | 1.1523 | 1.2 | 0 |
| 5 | 64/61/56/56/59 | 59 | ok | 33.8/34.6/36.9/36.6/35.8 | 5 | ok | 1.0917 | 1.1 | 0 |
| 7 | 88/86/84/85/89 | 86 | ok | 28.4/29.1/29.8/29.2/28.3 | 5 | ok | 1.0530 | 1.1 | 0 |
| 10 | 100/100/100/102/106 | 100 | ok | 25/25/25/24.8/24.5 | 5 | ok | 1.0204 | 1 | 0 |

ordem de A cheia (desc, empate: W menor): 0.5 > 1 > 2 > 3 > 5 > 7 > 10
ordem de A arredondada:                  0.5 > 1 > 2 > 3 > 5 > 7 > 10
argmax(cheia) = 0.5 (indice 1/7) | segundo = 1 | argmax(arred.) = 0.5 | segundo(arred.) = 1
DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: nao
admissiveis por C1: {1, 2, 3, 5, 7, 10} | corte (menor admissivel) = 1 | contiguo: SIM | sufixo: SIM | prefixo: NAO
argmax admissivel por C1 (a) PURO: **NAO** | segundo admissivel: SIM
argmax admissivel por C1+guarda (b): **NAO**
N0 — mediana de n nao-decrescente em W: SIM | n nao-decrescente em W por instante: SIM | corte a ESQUERDA do argmax: NAO
grade degenerada (C1 reprova todos): nao | saturada (C1 admite todos): nao
N1 — theta (200 seeds) = 0.140

## 3. Sintese das 25 grades

| grade | argmax A | 2o | corte C1 | admiss. | forma | argmax adm.(a) | 2o adm.(a) | argmax adm.(b) | theta |
|---|--:|--:|--:|---|---|:-:|:-:|:-:|--:|
| G1 | 0.5 * | 1 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| G2 | 3 | 2 | 2 | {2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.270 |
| G3 | 1 | 2 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.500 |
| S1 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.155 |
| S2 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.100 |
| S3 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.170 |
| S4 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0.145 |
| S5 | 3 | 0.5 * | 1 | {1,2,3,5,7,10} | sufixo | SIM | **NAO** | SIM | 0.180 |
| S6 | 0.5 * | 3 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.145 |
| S7 | 0.5 * | 1 | 2 | {2,3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0.315 |
| S8 | 1 | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.310 |
| S9 | 1 | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.280 |
| S10 | 1 | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.260 |
| S11 | 2 | 1 | 3 | {3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0.470 |
| S12 | 2 | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.465 |
| S13 | 2 | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.450 |
| S14 | 2 | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.440 |
| S15 | 3 | 5 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.620 |
| S16 | 2 | 3 | 5 | {5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0.620 |
| S17 | 3 | 10 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.585 |
| S18 | 3 | 10 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| S19 | 3 | 10 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| S20 | 10 | 5 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| S21 | 0.5 * | 10 | 0.5 | {0.5,1,2,3,5,7,10} | todos | SIM | SIM | SIM | 0.000 |
| S22 | 0.5 * | 1 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0.140 |

## 4. N0 — controle de estrutura, dedutivo

| medida | resultado |
|---|---|
| conjunto admissivel por C1 e CONTIGUO | **25 de 25** |
| conjunto admissivel por C1 e SUFIXO | **25 de 25** |
| conjunto admissivel por C1 e PREFIXO | **5 de 25** |
| mediana de n nao-decrescente em W | **25 de 25** |
| n nao-decrescente em W, instante a instante | **25 de 25** |
| corte de C1 a ESQUERDA do argmax (por indice) | **11 de 25** |
| grades degeneradas (C1 nao admite nenhum W) | **0** |
| grades saturadas (C1 admite os sete W) | **5** |
| divergencia argmax cheia x arredondada | **0 de 25** |

## 5. Veredito do criterio de morte, e o delta que discrimina

argmax inadmissivel por C1 (a), nao-degeneradas: **14 de 25** — G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22
segundo inadmissivel por C1 (a), nao-degeneradas: **4 de 25** — S5, S7, S11, S16
argmax inadmissivel sob (b) C1+guarda: **14 de 25** — G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22
veredito LITERAL (25 grades, argmax inadmissivel em 14): NAO DISPARA
veredito NAO-DEGENERADO (GOVERNANTE): NAO DISPARA

N1 — theta medio = 0.2648 | sigma = 0.2012 | min = 0.000 (G1) | max = 0.620 (S15)
f_obs = 14/25 = 0.5600
**delta = f_obs - <theta> = 0.2952** | limiar de legibilidade pre-registrado: |delta| >= 0,10 -> LEGIVEL
P(nenhuma grade inadmissivel | N1, independencia SUPOSTA e falsa) = 1.5654e-4
P(pelo menos uma | N1, idem) = 0.999843 — o criterio de sucesso e satisfeito por acaso nessa fracao das realizacoes

## 6. POST-HOC — re-agregacoes escritas DEPOIS de ver a secao 5

6.a — sem as 5 grades SATURADAS (theta = 0 por construcao: nao ha W reprovado onde o argmax pudesse cair):
      grades = 20 | <theta> = 0.3310 | f_obs = 0.7000 | delta = 0.3690

6.b — pares (grade, W) em que C1 ADMITE um W com n = 0 em algum instante: **11**
      grades afetadas: 7 de 25
      lista: G1:W=0.5(n=43/28/0/2/8/12) | G2:W=2(n=19/25/17/4/0) | G3:W=2(n=18/20/19/20/21/23/25/25/24/20/17/13/9/7/4/3/0/0/0/13/17/43/43/43/47/52) | S18:W=0.5(n=0/0/13/17/30) | S18:W=1(n=0/0/13/17/43) | S18:W=2(n=0/0/13/17/43) | S19:W=0.5(n=0/13/17/30/26) | S19:W=1(n=0/13/17/43/43) | S19:W=2(n=0/13/17/43/43) | S20:W=0.5(n=13/17/30/26/0) | S21:W=0.5(n=17/30/26/0/4)

6.c — pares (grade, W) com mediana de n EXATAMENTE no piso 10: **2** — G1:W=0.5, S6:W=1

6.d — grades em que o argmax e inadmissivel por C2 (RES-T-114 sec. 3.1): S19, S20
      grades em que o argmax e inadmissivel por C1 (aqui): G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22
      **intersecao: VAZIA**
      estado de S19/S20 sob C1: S19=SATURADA, S20=SATURADA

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

## research/tarefas/T-116/outbox/propostas.md

---
id: PROP-T-116
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-27
atualizado_em: 2026-08-27
decidido_por: agente-2
decididas: 5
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

### tarefa: medir se as 14 grades em que C1 muda a selecao sobrevivem quando C3 maximiza Q em vez de A
- decidido_por: agente-2

- objetivo: em 11 das 14 grades positivas de T-116 o argmax de `A` e um `W` cujo `A` e uma divisao pelo minimo `0,1 h`, que e o piso de resolucao de `horas()` (RES-T-116 secao 7.1); recomputar, sobre as MESMAS 25 grades pre-registradas e a mesma cadeia congelada, quantas das 14 sobrevivem quando a estatistica maximizada e `Q = P75/P25` (RES-T-107 secao 1.3, insensivel ao minimo) em vez de `A`, e reportar a intersecao entre os dois conjuntos de grades positivas.
- morte: se as 14 grades positivas se reproduzirem sob `Q` com intersecao de 12 ou mais, entao a interacao entre C1 e a selecao NAO e artefato do minimo de A, a anomalia 7.1 de T-116 nao muda o veredito, e a tarefa **falha** por medir um efeito que a estatistica nao decide — e o registro da falha e o que fecha a duvida que RES-T-116 secao 7.1 deixou aberta.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-116 secao 7.1 mede que 11 de 14 resultados positivos tem `A` dominada por um unico minimo no piso de resolucao, e declara explicitamente que NAO fez esse teste por nao estar pre-registrado. O ganho concreto: o instrumento, as 25 grades, a cadeia congelada e o proprio `calcularQ` ja existem e ja foram conferidos (82 de 82 celulas de ground truth, 175 de 175 celulas de `A` cruzadas), entao a medicao custa o replay e nada mais. O que se perde ao nao fazer: o resultado `14/25` de T-116 fica permanentemente ambiguo entre "C1 interage com a selecao" e "C1 remove janelas onde a regua quebrou", e essas duas leituras levam a decisoes opostas sobre manter ou remover C1. NAO e duplicata de T-116: la a estatistica e `A` e o filtro e `C1`; aqui o filtro e o mesmo e a estatistica muda, que e exatamente a variavel que a anomalia 7.1 poe em duvida.

### tarefa: varrer o piso de C1 e medir como a contagem de 14 de 25 se move
- decidido_por: agente-2

- objetivo: o piso `10` de C1 (RES-T-106 secao 1.4, herdado do criterio de morte de PROP-T-072) nunca foi variado, e RES-T-116 secao 7.3 mede que dois vereditos inteiros dependem de UMA unidade na contagem — `G1` com `mediana_t n(0,5d) = 10` exato e `S6` com `mediana_t n(1d) = 10` exato, mais `S15` com `9`; recomputar a contagem de grades com argmax de `A` inadmissivel por C1, sobre as mesmas 25 grades e a mesma cadeia congelada, para pisos de 5 a 30, e publicar a curva.
- morte: se a contagem ficar entre 13 e 15 em toda a faixa de piso de 5 a 30, entao o valor `10` nao e um ponto especial e a fragilidade que a secao 7.3 registra nao tem consequencia, e a tarefa **falha** por medir uma sensibilidade que nao existe.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-116 secao 7.3 mede que o veredito de `G1` (saturada, argmax admissivel) vira o oposto se o piso for 11, o que levaria a contagem de 14 para 15, e declara que NAO varreu o piso por nao estar pre-registrado. O ganho: mesmo replay, uma dimensao a mais, e a curva diz se `10` foi escolha ou coincidencia. O que se perde ao nao fazer: `10` continua no criterio com a mesma inercia que RC-T-106 achado 5 nomeia para o proprio C1, e nenhum numero autoriza discutir se ele deve mudar.

### oportunidade: C1 admite janela com n = 0 em algum instante, em 11 pares (grade, W) de 7 grades — OP-450 reproduzida no filtro OPOSTO
- decidido_por: agente-2

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `OP-450` mede que `C2` da nota maxima a janela vazia porque `C2` so tem TETO. Medido em RES-T-116 secao 7.2, o mesmo defeito aparece em `C1`, que so tem PISO e portanto deveria ser imune: em 11 pares `(grade, W)`, distribuidos por 7 das 25 grades, `C1` admite um `W` com `n = 0` em pelo menos um instante — o extremo e `S20`, `W = 0,5d`, com `n = 13/17/30/26/0` e mediana 17. A causa e a mediana: ela ignora ate dois zeros em cinco instantes sem se mover, e um piso sobre a mediana e um piso sobre o instante tipico, nao sobre a amostra. O ganho concreto: `OP-450` esta na fila como defeito de `C2` e o conserto discutido la (um `C2` de duas caudas) nao alcanca este caso; quem for consertar precisa saber que o defeito e do ESTIMADOR e nao do sentido do limiar. O que se perde ao nao fazer: o conserto de `OP-450` sai pela metade e `C1` continua admitindo janela vazia depois de `C2` deixar de admitir.

### oportunidade: o bundle de T-116 fechou com 751 B de folga em 1.000.000 e um refresh de qualquer fonte quebra a reconstrucao
- decidido_por: agente-2

- tipo: defeito
- classe: passivo-cientifico
- porque: medido em `bundle/prova-contexto.md` de T-116: *"Total de bytes de origem: 999249. Limite: 1000000"* — 0,08% de folga, com 56 fontes e zero referencias nao resolvidas. Nada foi truncado e a montagem nao falhou, mas 37,6% do bundle (368.662 B) e o perfil normativo que `montar-contexto.js plan` acrescenta por padrao — taxonomia, schemas e protocolos que nenhuma medicao de replay usa — enquanto as 19 fontes cientificas somam 449.864 B. O ganho concreto: quem montar a proxima tarefa desta linhagem (as duas propostas acima usam as MESMAS fontes) vai bater no teto, e vai bater sem aviso, porque o `plan` nao reporta quanto do orcamento ele proprio consumiu. O que se perde ao nao fazer: a proxima montagem falha por `MAX_BYTES` e o montador e empurrado ou a truncar em silencio, ou a excluir fonte cientifica para caber norma que ninguem le. NAO e pedido para mudar o teto: e para o `plan` reportar a divisao entre perfil normativo e fontes pedidas, e para o papel dizer o que se corta primeiro.

### oportunidade: o objetivo de T-116 contradiz a si mesmo sobre a direcao de C1, e a contradicao nasceu na proposta
- decidido_por: agente-2

- tipo: defeito
- classe: residuo-de-conserto
- porque: o `objetivo` de `T-116` diz, na primeira clausula, que `C1` *"corta um prefixo de W pequeno em vez de um sufixo de W grande"* — correto — e, na ultima, manda medir *"em quantas o conjunto admissivel por C1 e de fato um prefixo"*, que e o complemento do que a primeira clausula descreve: o admissivel e o complemento do cortado, logo um SUFIXO. A contradicao ja estava em `PROP-T-114` linha 45 e foi copiada por igualdade de string para `tarefa.md`, o que quer dizer que o portao de nao-truncamento (`OP-138`) funcionou e nenhum portao olha para a COERENCIA do enunciado. Medido em RES-T-116 secao 4.1: sufixo em 25 de 25, prefixo em 5 de 25, e as cinco sao exatamente as grades saturadas em que o admissivel e o conjunto inteiro e portanto trivialmente prefixo E sufixo — em nenhuma grade o admissivel foi um prefixo proprio. O ganho concreto: a montagem de T-116 gastou uma secao inteira das Instrucoes declarando a contradicao e pre-registrando a leitura conservadora, e a proxima tarefa que herdar a clausula errada gastara de novo. O que se perde ao nao fazer: um executor menos cuidadoso mede "prefixo" literalmente, acha `5 de 25` e reporta que o filtro tem a forma esperada em um quinto das grades, que e falso. `papel_alvo: planejador`.

## Decisão de agente-2 em 2026-08-27

- **criada** `T-118` — medir se as 14 grades em que C1 muda a selecao sobrevivem quando C3 maximiza Q em vez de A
- **criada** `T-119` — varrer o piso de C1 e medir como a contagem de 14 de 25 se move
- **encaminhada** 3 (C1 admite janela com n = 0 em algum instante, em 11 pares (grade, W) de 7 grades — OP-450 reproduzida no filtro OPOSTO): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 4 (o bundle de T-116 fechou com 751 B de folga em 1.000.000 e um refresh de qualquer fonte quebra a reconstrucao): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 5 (o objetivo de T-116 contradiz a si mesmo sobre a direcao de C1, e a contradicao nasceu na proposta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'

## research/tarefas/T-106/outbox/resultado.md

---
id: RES-T-106
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-106
papel: agente-cientifico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RES-T-106 — calibrar a janela `janelaRecenteDias` fora da amostra

## 0. Aceite do bundle (papel, secao 1)

Conferi os onze sha256 de `prova-contexto.md` contra os arquivos vivos, por
`sha256sum` sobre `bundle/arquivos/<path>` e sobre `<path>`:

| entidade | bundle == vivo |
|---|---|
| `research/ferramentas/retrospectiva.js` | IGUAL `b16cfaea1f9d03c5aec25cf2fa3d51c539f1d875557129ecf143f5ff19a18bfa` |
| `research/ferramentas/tarefas.js` | IGUAL `35a338624c984c2f2cf8adf01d5e84e43f41a835163f65a918ee4f4f38007c1a` |
| `research/projecoes/retrospectiva-2026-08-20.md` | IGUAL `232ce05cd84cd134ad47138ce619b95ae0424e6eebe6d16c3b4805efa6472221` |
| `research/projecoes/retrospectiva-2026-08-21.md` | IGUAL `e93aac1ca1c7531a58a84d3198e73f0e7d5468929da54579feff023c76ceec8d` |

Os sete restantes sao documentos congelados (PROP-T-072, RES-T-072, RC-T-072, RES-T-047,
OP-138, OP-225, papel) e conferem com a tabela de `prova-contexto.md`.

**Objetivo unico**: sim. **Criterio de morte**: presente, e TRUNCADO em `tarefa.md` por
`OP-138`. Respondo ao texto integral de `PROP-T-072`, como as instrucoes mandam:

> "usar 20/ago em diante como amostra de validacao independente e escolher `W` por criterio
> declarado antes de olhar. Se em qualquer `W` testado a mediana de fechamentos por janela
> ficar **abaixo de 10**, a amostra e pequena demais para calibrar e a tarefa falha por falta
> de dado — e nao por `W = 2d` estar certo ou errado."

E ao objetivo integral: "`LIMIARES.janelaRecenteDias = 2` foi escolhido **depois** de ver a
varredura, sobre os mesmos oito pontos que o validam; refazer a escolha contra pontos que nao
participaram da calibracao."

**Conflito bloqueante aberto**: sim, `RC-T-072`, e as instrucoes mandam nao julga-lo e sim
declarar com numero se a minha escolha de `W` sobrevive a mudanca de forma que ele propoe.
Tratado na secao 8. Nao recuso por ele.

## 1. Pre-registro — escrito e congelado ANTES de qualquer medicao fora da amostra

Esta secao foi gravada em `outbox/resultado.md` e teve o sha256 tomado **antes** de
`replay.js` existir e antes de eu olhar qualquer valor de 20/ago em diante. O hash do
arquivo neste estado esta na secao 1.6.

### 1.1 Hipotese

Se `W = 2d` for propriedade do fluxo e nao ajuste aos oito pontos de `RES-T-047` secao 4,
entao aplicar um criterio de selecao declarado a instantes que nao participaram da
calibracao seleciona de novo `W = 2d`, porque a estrutura que a janela mede — fechamentos
concentrados no tempo — nao depende de quais oito instantes foram amostrados.

### 1.2 Predicao

Aplicado o criterio `C` (secao 1.4) a grade de instantes primaria (secao 1.3.2), o `W`
selecionado e **2 dias**.

### 1.3 As duas grades, fixadas agora (instrucoes, ponto (a) e (b))

**1.3.1 Grade de `W`, sete valores:** `0,5 / 1 / 2 / 3 / 5 / 7 / 10` dias.

Identica, valor a valor, a de `RES-T-072` secao 5. Escolhida por ser a grade contra a qual
`W = 2d` foi escolhido pos-hoc: refazer a escolha sobre outra grade mediria outra coisa.
**Nao a encolho**, e declaro por que isso importa: o criterio de morte manda falhar se a
mediana de `n` cair abaixo de 10 em QUALQUER `W` testado, e `W = 0,5d` e o candidato obvio
a aciona-lo. Encolher a grade para escapar do piso seria escolher depois de ver.

**1.3.2 Grade de instantes primaria, cinco instantes:** `12:00Z` de `2026-08-20` a
`2026-08-24`, passo de 1 dia.

Por que: (a) e exatamente a grade que `RES-T-072` secao 8 publicou, entao meu replay pode
ser conferido casa a casa contra tabela ja escrita — que e a exigencia de ground truth do
papel, secao 3; (b) `12:00Z` e hora fixa do dia, entao nenhum instante e escolhido pelo
valor que produz; (c) o ultimo e 24/ago porque `25/ago 12:00Z` ainda nao aconteceu (a lease
desta tarefa foi criada em `2026-08-25T01:24:58Z`).

**1.3.3 Grade de instantes secundaria, so sensibilidade:** de 6 em 6 horas, de
`2026-08-20T00:00Z` a `2026-08-25T00:00Z`, 21 instantes.

Declarada agora para que a leitura seja pre-registrada e nao escolhida depois. **O veredito
sai da grade primaria.** A secundaria responde uma unica pergunta — se o veredito depende do
passo — e e reportada como sensibilidade, nunca como substituta.

### 1.4 Criterio `C` de selecao de `W`, declarado antes de olhar

- **C1 — piso de amostra.** `W` e admissivel se `mediana_t n(W,t) >= 10`, onde `n(W,t)` e o
  numero de passagens que FECHARAM em `(t - W, t]` pelo estado avaliado. Adoto de proposito
  o mesmo piso do criterio de morte, para que admissibilidade e morte sejam a MESMA medicao
  e eu nao introduza um segundo piso conveniente;
- **C2 — nao-redundancia.** `W` e admissivel se `mediana_t [n(W,t) / passagens(W,t)] <= 0,50`.
  Justificativa do limiar, de `RES-T-072` secao 5: la, `W >= 5d` cobre 40 a 61 das 71
  passagens (0,56 a 0,86) e "a serie recai na faixa da cumulativa". `0,50` fica logo abaixo
  da menor cobertura que a entrega-mae ja chamou de redundante. Uma janela que contem mais
  da metade da historia e a cumulativa com outro nome;
- **C3 — selecao.** Entre os admissiveis, escolho o que maximiza a amplitude
  `A(W) = max_t s(W,t) / min_t s(W,t)`, com `s = media_recente_horas`, sobre os instantes com
  `n >= 1`. Amplitude e a faixa dinamica: o comentario que hoje justifica a constante em
  `retrospectiva.js:62-68` diz que a grandeza recente vale por ser "a unica das duas que pode
  cair", e amplitude e quanto ela pode. Empate: `W` menor;
- **guarda declarada agora:** se menos de 3 dos instantes tiverem `n >= 1` para um dado `W`,
  `A(W)` nao e computavel e esse `W` e inadmissivel.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** `C` sobre a grade primaria seleciona `W = 2d`;
- **Falseamento da hipotese (nao e o criterio de morte da tarefa):** `C` seleciona `W != 2d`.
  Isso NAO e falha da tarefa — e o resultado que a tarefa existe para poder obter, e nesse
  caso a constante muda;
- **Criterio de morte da tarefa, integral de `PROP-T-072`:** se em QUALQUER dos sete `W` da
  secao 1.3.1 a mediana de `n` sobre a grade primaria ficar **abaixo de 10**, a tarefa
  **falha por falta de dado**, e nao por `W = 2d` estar certo ou errado. Registro o veredito
  e nao reescolho grade nenhuma para escapar;
- **Rigor pretendido:** R2.

### 1.6 Tratamento da troca de gargalo, declarado antes (instrucoes, secao "O GARGALO TROCA")

`RES-T-072` secao 9.1 mede que `vazao.gargalo` e `criada` ate `2026-08-22T16:00Z` e
`contexto_pendente` a partir dali, e a minha janela de validacao atravessa a troca. Declaro
os tres tratamentos ANTES de rodar:

- **primario — top-1 movel:** o estado que e `vazao.gargalo` em cada instante, que e o que o
  codigo publicado le (`retrospectiva.js:487`). `W` e parametro DESSE alarme, entao e sobre
  essa serie que a calibracao tem de valer;
- **trecho A — `criada` fixo** em todos os instantes: o estado dos oito pontos da amostra;
- **trecho B — `contexto_pendente` fixo** em todos os instantes: o estado depois da troca.

O veredito de `C` sai do primario. A e B sao reportados lado a lado, e se discordarem do
primario isso vai dito, nao escondido.

**sha256 desta secao 0-1 no momento do congelamento, antes de `replay.js` existir:**
`16b74c85676b7480a509c4ce261a56f961d01aa9381519c102718e6ded096ace`.
Nada acima desta linha foi alterado depois de eu ver o primeiro numero fora da amostra.

## 2. Instrumento, e os tres ground truths que o autorizam (papel, secao 3)

O instrumento e `outbox/codigo/replay.js`, **gravado na outbox** — que e o conserto que
`RC-T-072` achado 3 pediu (`OP-251` ampliou a allowlist para isso). Ele le a cadeia de
eventos pela funcao `readEvents` da propria `research/ferramentas/tarefas.js`, descarta todo
evento com `ocorrido_em > T`, deriva o status de cada tarefa do ultimo evento sobrevivente e
reproduz o laco de `retrospectiva.js:97-160` com `agora = T`. Nao le documento nenhum, nao
grava nada, nao usa rede. As diferencas em relacao a `medirVazao` sao **aditivas** e estao
comentadas no fonte: varre varios `W` na mesma passada, guarda o VETOR dos `dt` da janela em
vez da soma (para devolver mediana e maximo), e separa `aberto_ms`/`abertas` dentro da soma
cumulativa.

Programa novo nao vale sem conferir tabela conhecida. Confiro contra **tres** tabelas que
nao saem dele.

### 2.1 Ground truth 1 — contra a ferramenta viva

Comando: `node research/ferramentas/retrospectiva.js --json true` as `2026-08-25T01:29:52Z`,
contra `replay.js` no mesmo instante.

| grandeza | estados conferidos | resultado |
|---|--:|---|
| `passagens` | 11 de 11 | identico em 11 |
| `media_horas` | 11 de 11 | identico em 11 |
| `media_recente_horas` (W=2d) | 11 de 11 | identico em 11 |
| `passagens_recentes` (W=2d) | 11 de 11 | identico em 11 |
| `horas` | 11 de 11 | identico em 11 |

Gargalo vivo, nos dois: `contexto_pendente`, 2479h somadas em 128 passagens, 19,4h de media
cumulativa, 50,5h de media recente em 17 fechamentos. **Identico.**

Registro a unica discrepancia que apareceu e a sua causa, medida: replayando as `01:30:11Z`
em vez de `01:29:52Z`, `contexto_pendente` da 2479,1h e `bloqueada` da 935,3h, contra 2479h e
935,2h da ferramenta. Sao os **19 segundos** entre as duas execucoes entrando nos intervalos
abertos. Replayando no instante exato da execucao viva, os 11 estados conferem nas cinco
grandezas.

### 2.2 Ground truth 2 — contra `RES-T-072` secao 8, casa a casa

A secao 8 da entrega-mae publicou os cinco instantes de 12:00Z de 20 a 24/ago. Nao ajustei
nada: rodei a grade e comparei.

| instante | gargalo | cumulativa | recente 2d | `n` | `r` | contra RES-T-072 sec. 8 |
|---|---|--:|--:|--:|--:|---|
| 20/ago 12:00Z | `criada` | 17h | 4,6h | 18 | 0,27 | identico |
| 21/ago 12:00Z | `criada` | 15h | 1,2h | 23 | 0,08 | identico |
| 22/ago 12:00Z | `criada` | 14,4h | 1,7h | 20 | 0,12 | identico |
| 23/ago 12:00Z | `contexto_pendente` | 15,7h | 9,8h | 6 | 0,62 | identico |
| 24/ago 12:00Z | `contexto_pendente` | 19,4h | — | 0 | — | identico |

**As 25 celulas das cinco linhas reproduzem exatamente**, incluindo qual estado e o gargalo
em cada instante e o `—` de ausencia de medida em 24/ago. Reproduzi antes de estender a
serie, como as instrucoes item 5 mandam.

### 2.3 Ground truth 3 — contra as duas projecoes publicadas, que nao saem de replay nenhum

Este e o unico ancoramento **independente** disponivel: `RETRO-2026-08-20` e
`RETRO-2026-08-21` foram gravadas pela ferramenta antes desta tarefa existir. Elas so trazem
o lado cumulativo (`horas`, `passagens`, `media`) — nenhuma das nove projecoes tem coluna
`recente`, o que as instrucoes ja declaravam e eu nao remedi. Ajustei `T` por minuto contra o
par `(horas, passagens)` de `criada`, como `RES-T-072` secao 2 fez:

| projecao | `T` ajustado | `criada` publicado | `criada` replay | erro |
|---|---|---|---|--:|
| `RETRO-2026-08-20` | `2026-08-20T11:03Z` | 1362,5h / 78p / 17,5h | 1362,5h / 78p / 17,5h | 0,0h |
| `RETRO-2026-08-21` | `2026-08-21T18:19Z` | 1384,2h / 95p / 14,6h | 1384,2h / 95p / 14,6h | 0,0h |

E a tabela inteira, e nao so a linha do gargalo:

- **20/ago:** 10 estados. `passagens` identico em 10 de 10; `media` identico em 10 de 10;
  `horas` identico em 7 de 10. Os tres que diferem sao `contexto_pendente` (636,1 contra
  636,7), `bloqueada` (440,9 contra 441,2) e `em_conformidade` (73,3 contra 73,5) — os tres
  com intervalo aberto, que e a parcela sensivel ao minuto exato, e `T` so foi ajustado ao
  minuto contra `criada`;
- **21/ago:** 11 estados. `passagens` identico em 11 de 11; `media` identico em 11 de 11;
  `horas` identico em 8 de 11, e os tres restantes com erro de 0,1h.

O gargalo do replay nos dois instantes e `criada`, que e o que as duas projecoes publicam.

**O instrumento esta conferido contra tabela conhecida em tres fontes distintas antes de
produzir qualquer numero novo.**

### 2.4 Ausencia de efeito colateral (instrucoes, item 3)

sha256 de `research/projecoes/retrospectiva-2026-08-20.md` e de
`research/projecoes/retrospectiva-2026-08-21.md`, por `sha256sum`, **antes** e **depois** de
rodar `retrospectiva.js --json true`: `232ce05c...6472221` e `e93aac1c...3c76ceec8d` nos dois
momentos — **nao mudaram**. `ls research/projecoes/` devolve as mesmas nove retrospectivas
(12 a 21/ago, sem 17/ago): **nenhuma projecao nova foi gerada**. Rodei apenas com
`--json true`, nunca sem.

## 3. Veredito do criterio de morte — a tarefa FALHA por falta de dado

A tabela completa esta em `outbox/tabelas/varredura_w.txt`. O piso de `C1`, que e o mesmo
piso do criterio de morte, na grade primaria e no tratamento primario (top-1 movel):

| `W` (d) | `n` nos 5 instantes | **mediana de `n`** | piso 10 |
|--:|---|--:|---|
| **0,5** | 6 / 6 / 0 / 0 / 0 | **0** | **ABAIXO** |
| **1** | 9 / 14 / 6 / 0 / 0 | **6** | **ABAIXO** |
| 2 | 18 / 23 / 20 / 6 / 0 | 18 | ok |
| 3 | 28 / 32 / 29 / 21 / 6 | 28 | ok |
| 5 | 36 / 47 / 48 / 44 / 36 | 44 | ok |
| 7 | 56 / 69 / 56 / 54 / 50 | 56 | ok |
| 10 | 77 / 91 / 88 / 77 / 76 | 77 | ok |

**Dois dos sete `W` da grade pre-registrada tem mediana de `n` abaixo de 10.** O criterio de
morte integral de `PROP-T-072` diz, sem ambiguidade: "Se em qualquer `W` testado a mediana de
fechamentos por janela ficar abaixo de 10, a amostra e pequena demais para calibrar e a
tarefa falha por falta de dado — e nao por `W = 2d` estar certo ou errado."

**O criterio dispara. A tarefa falha por falta de dado.** Nao reescolho a grade: a da secao
1.3.1 e identica a de `RES-T-072` secao 5 e foi congelada por hash antes de eu medir,
exatamente porque as instrucoes anteciparam esta saida.

**O veredito nao e do passo da grade de instantes.** Na grade secundaria pre-registrada (6 em
6h, 21 instantes) as medianas de `n` sao **3** para `W = 0,5d` e **6** para `W = 1d`, e ficam
em 16 ou acima nos outros cinco. Os mesmos dois `W` caem, pelos mesmos motivos, com 21
instantes em vez de 5.

## 4. O que a varredura mediu, e que NAO sustenta escolha de `W`

Reporto porque a medicao foi feita, e silencia-la seria o erro que o papel secao 7 nomeia.
**Nada nesta secao e veredito**: o criterio de morte ja disparou, e ele diz explicitamente
que a falha nao e sobre `W = 2d` estar certo ou errado.

Aplicando `C2` e `C3` como se `C1` tivesse passado, grade primaria, top-1 movel:

| `W` (d) | cobertura mediana | `C2` (<= 0,50) | `A(W)` = max/min de `media_recente_horas` |
|--:|--:|---|--:|
| 0,5 | 0,000 | ok | 3,2x — so 2 instantes com `n>=1`, a guarda da secao 1.4 reprova |
| 1 | 0,059 | ok | 2,7x |
| 2 | 0,198 | ok | 8,2x |
| **3** | 0,287 | ok | **9,1x** |
| 5 | 0,450 | ok | 1,8x |
| 7 | 0,554 | **reprova** | 2,0x |
| 10 | 0,871 | **reprova** | 2,5x |

`C2` reprova `W = 7d` e `W = 10d` fora da amostra pela mesma razao que `RES-T-072` os
reprovou dentro dela — a cobertura passa de metade da historia e a serie vira a cumulativa
com outro nome. Este e o unico ponto em que a leitura fora da amostra **confirma** a leitura
de dentro.

Entre os que passariam, o maximo de `A(W)` e **`W = 3d`, com 9,1x**, contra **8,2x** de
`W = 2d` — margem de **11%**. Se a amostra fosse suficiente, `C` teria selecionado `3d` e a
hipotese da secao 1.1 estaria falseada. **Nao afirmo isso**: com dois `W` da grade abaixo do
piso, o criterio pre-registrado diz que esta amostra nao calibra, e 11% e menor que a
diferenca que qualquer par de tratamentos da secao 5 produz entre si.

## 5. A troca de gargalo, tratada e nao ignorada

Os cinco instantes atravessam a troca que `RES-T-072` secao 9.1 mediu. Confirmo a troca com o
meu replay: o gargalo e `criada` em 20, 21 e 22/ago 12:00Z e `contexto_pendente` em 23 e
24/ago 12:00Z. Na grade secundaria a virada cai entre `22/ago 12:00Z` e `22/ago 18:00Z` —
compativel com o `2026-08-22T16:00Z` que a entrega-mae publicou.

`A(W)` sob os tres tratamentos declarados na secao 1.6:

| `W` (d) | primario (top-1 movel) | trecho A (`criada` fixo) | trecho B (`contexto_pendente` fixo) |
|--:|--:|--:|--:|
| 0,5 | 3,2x | 3,2x | 10,4x |
| 1 | 2,7x | 2,7x | 1,5x |
| 2 | 8,2x | 3,8x | 1,5x |
| 3 | **9,1x** | 9,1x | 1,3x |
| 5 | 1,8x | **10,3x** | 1,3x |
| 7 | 2,0x | 2,4x | **1,8x** |
| 10 | 2,5x | 1,2x | 1,7x |

**Os tres tratamentos escolhem tres `W` diferentes: 3d, 5d e 7d. Nenhum escolhe 2d.** E a
medicao mais direta de que a serie fora da amostra nao decide `W`: trocar qual estado se
observa muda a resposta mais do que trocar `W` dentro de um mesmo tratamento. O piso de `C1`
cai igual nos tres — `W = 0,5d` e `W = 1d` tem mediana de `n` abaixo de 10 em todos.

## 6. O alarme fora da amostra: silencio em 35 de 35

Gatilho publicado (`r = media_recente / media_horas >= 1,5`, com `n >= 5`), grade primaria,
top-1 movel, os sete `W`:

| `W` | 0,5d | 1d | 2d | 3d | 5d | 7d | 10d |
|---|--:|--:|--:|--:|--:|--:|--:|
| disparos em 5 instantes | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

**Nenhum `W` da grade dispara em nenhum dos cinco instantes.** Isso e informacao, e e ruim
para a calibracao: a serie fora da amostra nao distingue os `W` pelo comportamento que
interessa. `RES-T-072` secao 8 ja registrara as "cinco amostras diarias seguidas em silencio"
com `W = 2d`; o que medi e que o silencio nao e de `2d`, e de toda a grade.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — O fluxo fora da amostra e rajada, nao taxa, e e isso que mata a amostra.**
*Esperado:* fechamentos espalhados, de modo que uma janela de 12h contenha alguns.
*Observado:* com `W = 0,5d`, `n` = 6 / 6 / **0 / 0 / 0**. Tres dos cinco instantes tem
**zero** fechamentos nas 12h anteriores, e o de 24/ago 12:00Z tem zero ate em `W = 2d`.
*Por que e estranho:* o mesmo periodo tem 77 a 91 fechamentos em `W = 10d`, entao o trabalho
existe — ele so nao esta distribuido. *Teste que distingue bug de fenomeno:* na grade
secundaria, `n(0,5d)` percorre 3 / 7 / 6 / 7 / 8 / 9 / 6 / 3 / 6 / 3 e depois **dez instantes
seguidos com zero**, com o ultimo (25/ago 00:00Z) saltando para **15**. Um bug de janela daria
zeros dispersos; dez zeros contiguos seguidos de um salto e lote. **Esta e a mesma assinatura
que `RC-T-072` achado 1 mediu** — seis passagens represadas desde 19/ago soltas em 3h24 na
tarde de 24/ago —, vista agora do lado do denominador: o achado mede que a MEDIA da janela e
de lote; eu meco que a CONTAGEM da janela tambem e, e por isso nao existe janela curta com
amostra. Nao julgo o parecer; registro que as duas medicoes sao do mesmo fenomeno.

**7.2 — A estatistica `A(W)` do meu proprio criterio `C3` e instavel, e registro contra mim.**
*Esperado:* amplitudes distinguiveis entre `W`. *Observado:* na grade secundaria,
`A(0,5d) = 99x` e `A(1d) = A(2d) = A(3d) = 495x`. *Por que e estranho:* tres `W` diferentes
com amplitude identica ao decimo. *Teste que distingue:* o minimo das tres series e o mesmo
valor, **0,1h**, no instante `24/ago 18:00Z`, e o maximo tambem e o mesmo, **49,5h**, em
25/ago 00:00Z — a razao e 495x por construcao, e nao mede a janela. **`A(W)` como razao
max/min e dominada por um minimo que tende a zero.** Isto e defeito do criterio que EU
pre-registrei, e nao de `retrospectiva.js`. Nao altera o veredito, que vem de `C1`, mas
invalida a leitura de `C3` na grade secundaria e enfraquece a da primaria — e e mais uma
razao para a secao 4 nao promover o `3d`.

**7.3 — A fracao de intervalo aberto no gargalo chega a 75,7%, acima dos 47,1% que `RC-T-072`
achado 2 mediu.** *Observado*, no gargalo de cada instante:

| instante | gargalo | soma | abertas / passagens | aberto | % da soma |
|---|---|--:|--:|--:|--:|
| 20/ago | `criada` | 1363,5h | 3 / 80 | 1,1h | 0,1% |
| 21/ago | `criada` | 1380,7h | 1 / 92 | 0,5h | 0,0% |
| 22/ago | `criada` | 1456,3h | 4 / 101 | 60,2h | 4,1% |
| 23/ago | `contexto_pendente` | 1835,1h | 18 / 117 | 1283,3h | **69,9%** |
| 24/ago | `contexto_pendente` | 2267,1h | 18 / 117 | 1715,3h | **75,7%** |

*Por que e estranho:* a assimetria que o achado 2 mede nao e uma constante do instrumento —
ela e ~0 no estado antigo e ~0,7 no novo. *Leitura, e nao medicao:* a troca de gargalo da
secao 5 e tambem uma troca de regime do vies. Nao julgo o parecer; a secao 8 mede o efeito
disso sobre `W`.

## 8. A escolha de `W` sobrevive a mudanca de forma que `RC-T-072` propoe? Medido: NAO

As instrucoes mandam declarar isto com numero. Meco as duas formas que o parecer propoe como
menor conserto, e distingo o que cada uma pode e o que nao pode alcancar.

**8.1 — O achado 2 (razao simetrica) nao pode mudar a selecao de `W`, por construcao.** `C3`
compara `A(W)`, que e razao entre valores da MESMA serie `media_recente_horas`. Trocar o
denominador de `r` de `media_horas` para `media_horas_fechadas` divide todos os `r` de um
instante pelo mesmo fator e nao toca em `A(W)`. **Mas muda o alarme:** a razao publicada da 0
disparos em 35 (secao 6); a simetrica da 5 — `W = 2d` dispara 1 vez, e `3d`, `5d` e `7d` duas
cada. No instante de 23/ago 12:00Z, `contexto_pendente` tem `media_horas` 15,7h contra
`media_horas_fechadas` **5,6h**, e `r` vai de **0,62** (mudo) a **1,75** (dispara, com
`n = 6 >= 5`). Um criterio que calibrasse `W` por comportamento de disparo mudaria de
resposta; o meu `C3` nao usa disparo, e por isso e imune — o que e limitacao do meu criterio,
e nao virtude dele.

**8.2 — O achado 1 (mediana da janela) inverte a ordenacao de `A(W)` inteira.** Substituindo
`s = media_recente_horas` por `s = mediana_recente_horas`, grade primaria, top-1 movel:

| `W` (d) | `A` com media (forma publicada) | `A` com mediana (forma do parecer) |
|--:|--:|--:|
| 0,5 | 3,2x | 2,5x |
| 1 | 2,7x | 4,5x |
| 2 | 8,2x | 13x |
| 3 | **9,1x** | 39x |
| 5 | 1,8x | 78x |
| 7 | 2,0x | **102x** |
| 10 | 2,5x | 85x |

**A forma publicada tem maximo interior em `3d`; a forma do parecer e monotona crescente ate
`7d`.** Sob `C2`, que reprova 7d e 10d por cobertura, a mediana selecionaria `5d`; sem `C2`,
`7d`. **A escolha de `W` NAO sobrevive a mudanca de forma.** A razao esta medida na secao
7.1: a mediana da janela fica em ~0,1h sempre que a janela contem o lote, entao ela cresce em
amplitude exatamente onde a media achata — as duas formas ordenam os `W` de modo oposto.

**Consequencia declarada, e nao julgada:** `W` e `RC-T-072` estao acoplados. Enquanto o
parecer bloqueante estiver aberto, calibrar `W` contra `media_recente_horas` e calibrar
parametro de uma grandeza cuja forma esta contestada, e a medicao acima diz que a resposta
depende de qual forma vence. Nao e meu papel decidir qual. Registro que **a ordem correta e
resolver a forma primeiro**, e proponho isso em `outbox/propostas.md` em vez de fazer.

## 9. O que mudou em `research/ferramentas/retrospectiva.js`

**A constante NAO mudou: `janelaRecenteDias` segue 2.** `grep -n "janelaRecenteDias: "`
devolve `78:  janelaRecenteDias: 2,`. A calibracao fora da amostra falhou por falta de dado e
nao produziu valor para substitui-lo. As instrucoes item 2 mandam, nesse caso, nao mexer na
linha **e** atualizar o comentario, "porque hoje ele apresenta como calibracao o que a secao
12 item 1 da propria entrega declara pos-hoc". Fiz so isso.

O comentario dizia "2d e escolha medida, nao arbitraria". Passou a dizer que e escolha
**pos-hoc**, que a propria entrega-mae declara isso como sua limitacao principal
(`RES-T-072` secao 12 item 1), e o que T-106 mediu ao tentar refazer a escolha fora da
amostra: `W = 0,5d` com mediana de `n` = 0 e `W = 1d` com mediana 6, abaixo do piso de 10, e
falha por falta de dado, confirmada com 21 instantes.

`git diff --stat` devolve 15 linhas alteradas em `retrospectiva.js`, todas dentro do bloco de
comentario que justifica a constante. **Nao toquei** em `medirVazao`, no gatilho
`gargalo-espera-recente`, em `razaoEsperaRecente`, em `passagensRecentesMin` nem no texto
emitido pelo achado — os cinco que as instrucoes protegem por serem objeto de `RC-T-072`.
`node research/ferramentas/retrospectiva.js --json true` roda sem erro depois da edicao, e os
sha256 das duas projecoes seguem inalterados.

## 10. Classificacao (papel, secao 8)

- **Estado de execucao: `falhou`** — por criterio de morte pre-registrado, e por **falta de
  dado**, nao por veredito sobre `W = 2d`. O criterio disparou na forma exata em que foi
  escrito: dois dos sete `W` da grade tem mediana de fechamentos por janela abaixo de 10;
- **Rigor alcancado: R2.** Ha hipotese falseavel pre-registrada e congelada por hash antes da
  medicao, instrumento conferido contra tres tabelas conhecidas, e criterio de morte
  respondido na forma em que foi escrito. Nao alcanca R3 porque nao ha controle de
  dependencia: a varredura de `W` e o analogo do controle de sensibilidade a resolucao, mas
  `shuffle` e `jitter` nao foram rodados — e rodar controle sobre amostra ja declarada
  insuficiente nao acrescentaria rigor;
- **`falhou` nao e evidencia contra `W = 2d`.** O criterio pre-registrado antecipou esta
  confusao e a proibiu por escrito. O que esta medido e que **esta amostra nao calibra**, e a
  secao 4 mostra que mesmo o numero que ela produziria (`3d`, 11% acima de `2d`) e menor que
  a dispersao entre os tratamentos da secao 5.

## 11. Limitacoes e o que ficou fora do escopo

1. **A amostra fora da amostra tem cinco instantes uteis.** O repositorio publicou projecao
   ate 21/ago, e todo instante posterior so existe por replay. Nao ha como aumenta-la hoje;
2. **`A(W)` e estatistica ruim**, medido na secao 7.2. Uma repeticao desta tarefa deveria
   pre-registrar outra;
3. **Nao rodei `shuffle` nem `jitter`** (papel, secao 4). A varredura de `W` cobre o terceiro
   controle. Declarado, e nao suprido;
4. **Nao medi `vazao.paradas` filtrada por estado ao longo do tempo** — a referencia nao
   resolvida herdada de `RES-T-047` secao 5 e `RES-T-072` secao 12 item 5 continua nao
   resolvida. `RC-T-072` achado 1 a torna mais relevante, e a secao 7.1 mostra por que: e ela
   que distinguiria represamento liberado de degradacao de fluxo;
5. **Nao julguei `RC-T-072`** e nao consertei nada do que ele aponta. A secao 8 mede o efeito
   das duas formas sobre `W` e para ali;
6. **Fonte congelada de tarefa nao concluida** (`OP-336`): `RES-T-072` e `PROP-T-072` estao em
   `em_revisao` e podem ser reescritos por quem responder ao parecer. Todo numero que citei
   deles traz a secao — 5, 8, 9.1, 12 item 1 — para que a divergencia futura seja detectavel;
7. **Nao corrigi a classe** carimbada (`pesquisa`, contra `plataforma` pretendida em
   `PROP-T-072`); `OP-212` ja mede e as instrucoes mandam nao duplicar;
8. **Nao abri oportunidade sobre o truncamento** de `tarefa.md`: `OP-138` ja mede, e `OP-142`
   ja foi encerrada como duplicata dela.

## 12. Preflight

Comando: `npm run research:preflight`, que roda `research/ferramentas/validar.js`.

- **antes** de eu escrever a entrega: `[RESEARCH] PASSOU: 3557 documentos, 3557 IDs`;
- **depois**: `[RESEARCH] PASSOU: 3559 documentos, 3559 IDs` — os dois a mais sao
  `RES-T-106` e `PROP-T-106`. Passou nas duas vezes, e nao falhou por nada meu nem alheio.

`git status --short` devolve, alem da outbox e dos eventos que o proprio fluxo gravou,
apenas `M research/ferramentas/retrospectiva.js` (o comentario da secao 9) e
`M research/tarefas/T-106/tarefa.md` (a projecao que as transicoes atualizam). **Nada em**
`legacy/`, **nada em** `obsidian/`, **nada em** `research/governanca/`, nenhuma oportunidade
ou parecer preexistente alterado, nenhuma projecao nova.

> Nota de honestidade: esta secao 12 foi acrescentada **depois** da transicao para
> `resultado_entregue`, porque o preflight de encerramento so pode ser rodado no fim. As
> secoes 0 a 11 estao como estavam na entrega. Registro em vez de silenciar.

## research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md

---
id: RC-T-106
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-106
ator: agente-1
severidade: bloqueante
estado: aberta
origem: T-106 / RES-T-106, revisao de merito
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-106 — o veredito 'falha por FALTA DE DADO' e negado pela propria entrega: W=2d tem mediana n=18 e W=3d mediana 28 contra o piso de 10, e a secao 7.1 mede a causa como lote e nao como amostra curta

Parecer de **merito** sobre `RES-T-106`. Conformidade e do `revisor-integrador` e nao esta
julgada aqui. Montei o bundle desta tarefa (`agente-1`, evento 000004); o papel, secao 10,
declara que isso nao impede criticar — o que continua barrado sem excecao e julgar o merito
do que o proprio ator entregou, e quem executou T-106 foi `agente-2`.

## Contrato e execução

**O que a entrega promete.** Que a calibracao de `LIMIARES.janelaRecenteDias` foi refeita
contra instantes que nao participaram da escolha original; que o criterio de morte
pre-registrado em `PROP-T-072` disparou; e — o ponto que este parecer ataca — que a tarefa
**"FALHA por falta de dado"**, porque **"esta amostra nao calibra"** (secoes 3 e 10), tese
gravada tambem no comentario vivo de `research/ferramentas/retrospectiva.js`.

**O que o artefato de fato mede.** Refiz as medicoes por conta propria, rodando
`research/tarefas/T-106/outbox/codigo/replay.js` a partir da raiz do repositorio, e conferi
antes o instrumento contra a ferramenta viva, chamando `medir({agora})` de `retrospectiva.js`
e `vazaoAsOf` no mesmo instante (`2026-08-25T02:08:09Z`): **11 estados, 5 grandezas, identico
em todos** — `contexto_pendente` 2486,6h / 128 passagens / 19,4h / 50,5h / n=17 nos dois.
Confiro tambem os onze `sha256` de `prova-contexto.md`: **11 de 11 batem** na copia do bundle;
o unico divergente no arquivo vivo e `retrospectiva.js`, e diverge exatamente pela edicao de
comentario que a secao 9 declara.

Reproduzi, casa a casa, **todas** as tabelas numericas da entrega:

| tabela | resultado da minha reproducao |
|---|---|
| secao 3 — `n` e mediana, grade primaria | identico: `0 / 6 / 18 / 28 / 44 / 56 / 77` |
| secao 4 — `A(W)`, top-1 movel | identico: `2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5` |
| secao 5 — trecho A (`criada` fixo) | identico: `2,7 / 3,8 / 9,1 / 10,3 / 2,4 / 1,2` |
| secao 5 — trecho B (`contexto_pendente` fixo) | identico: `1,5 / 1,5 / 1,3 / 1,3 / 1,8 / 1,7` |
| secao 6 — disparos da razao publicada | identico: **0 em 35** |
| secao 7.2 — grade secundaria | identico: `A(0,5d)=99`, `A(1d)=A(2d)=A(3d)=495` |
| secao 7.3 — fracao de intervalo aberto | identico nas 5 linhas, ate 75,7% em 24/ago |
| secao 8.2 — forma mediana | identico: `4,5 / 13 / 39 / 78 / 102 / 85` |
| secao 9 — diff de `retrospectiva.js` | identico: 15 linhas, **todas** dentro do comentario; `janelaRecenteDias: 2` intacto |

**A lacuna nao esta na medicao — esta na inferencia.** A entrega mede bem e conclui contra o
que mediu: a mesma secao 3 que declara "falta de dado" publica `W = 2d` com mediana `n = 18` e
`W = 3d` com mediana `28`, e a secao 7.1 mede a causa dos zeros como **lote**, nao como serie
curta.

## Achados

### Achado 1 — `bloqueante` — o diagnostico "falta de dado" e negado por tres medicoes da propria entrega, e foi gravado no arquivo vivo

O criterio de morte herdado de `PROP-T-072` disparou, e o executor fez certo em nao
reinterpreta-lo. **Nao e o veredito `falhou` que este achado ataca — e a causa que a entrega
lhe atribui.**

A entrega afirma, em tres lugares, que a causa e o tamanho da amostra:

- secao 3, titulo: *"a tarefa FALHA por falta de dado"*;
- secao 10: *"o que esta medido e que **esta amostra nao calibra**"*;
- `research/ferramentas/retrospectiva.js`, comentario novo, linhas 70-73: *"a tarefa falhou
  por FALTA DE DADO"* — agora no arquivo que o repositorio inteiro le.

E nega isso, com numero, em tres outros:

1. **Ha amostra de sobra onde ela e usada.** A tabela da propria secao 3 da mediana de `n`
   igual a **18** em `W = 2d` (1,8x o piso) e **28** em `W = 3d` (2,8x o piso), e 44 / 56 / 77
   nos tres maiores. Cinco dos sete `W` passam o piso; os dois que caem sao janelas de 12h e
   24h. Reproduzido por mim, valor a valor;
2. **Amostrar mais denso nao levanta o piso.** A grade secundaria pre-registrada tem 21
   instantes em vez de 5, e a secao 3 reporta que os **mesmos dois** `W` caem, pelos **mesmos
   motivos** — medianas 3 e 6. A entrega apresenta isso como robustez do veredito ("o veredito
   nao e do passo da grade"); e a medicao que **distingue** as duas causas, e ela sai do lado
   contrario ao que a entrega conclui;
3. **A causa esta medida, e nao e escassez.** A secao 7.1 mede, na grade secundaria,
   `n(0,5d)` percorrendo `3/7/6/7/8/9/6/3/6/3` e depois **dez instantes seguidos com zero**,
   com o ultimo saltando para **15**, e conclui em letras: *"dez zeros contiguos seguidos de um
   salto e lote"*. Um processo em lote com essa granularidade nao enche uma janela de 12h por
   mais longa que a serie fique.

O proprio executor escreve a leitura correta — mas so em `outbox/propostas.md`, fora da
entrega: *"o que esta medido e que **a grade, e nao a amostra**, e inadequada a este
repositorio"*. A entrega afirma numa secao o que nega em outra, e foi a versao negada que
subiu para o codigo.

Isto importa para alem da redacao: o diagnostico "falta de dado" prescreve **esperar**, e a
proposta 1 da outbox pedia exatamente uma repeticao futura da mesma calibracao. Sob o que a
secao 7.1 mede, essa espera nao termina.

**Menor conserto.** Manter `falhou`, manter o criterio como disparou, e trocar a **causa** em
tres lugares: secao 3, secao 10 e o comentario de `retrospectiva.js:70-73`. Onde hoje se le
"falta de dado" / "esta amostra nao calibra", passar a ler o que esta medido — *duas das sete
janelas da grade sao mais curtas que a granularidade de lote do fluxo (secao 7.1), e a grade
secundaria com 21 instantes confirma que amostrar mais denso nao as levanta*. Nenhuma medicao
nova e exigida: os tres numeros ja estao na entrega.

### Achado 2 — `menor` — a secao 8.1 publica 5 disparos e a sua propria itemizacao soma 7; o valor medido e 7

A secao 8.1 diz: *"a simetrica da **5** — `W = 2d` dispara 1 vez, e `3d`, `5d` e `7d` duas
cada."* A itemizacao soma `1 + 2 + 2 + 2 = 7`. Rodei a contagem sobre as 35 celulas com
`razaoEsperaRecente = 1,5` e `passagensRecentesMin = 5` lidos de `LIMIARES`, usando
`media_horas_fechadas` como denominador:

```
2026-08-23T12:00Z  W=2 r=1,75 | W=3 r=1,79 | W=5 r=2,23 | W=7 r=1,82
2026-08-24T12:00Z  W=3 r=1,75 | W=5 r=2,16 | W=7 r=1,96
```

**7 disparos**, e a itemizacao da entrega esta certa em cada `W`. Erro de soma, nao de
medicao — e a direcao reforca o argumento da secao 8.1 em vez de enfraquece-lo. O par
`r = 0,62 -> 1,75` em 23/ago, e `media_horas 15,7h` contra `media_horas_fechadas 5,6h` que a
secao cita, conferem exatamente.

**Menor conserto.** Trocar "5" por "7" na secao 8.1.

### Achado 3 — `menor` — `A(0,5d)` e declarado incomputavel pela guarda da secao 1.4 e mesmo assim aparece como numero, sem a marca, em duas tabelas

A guarda pre-registrada na secao 1.4 diz: *"se menos de 3 dos instantes tiverem `n >= 1` para
um dado `W`, `A(W)` nao e computavel e esse `W` e inadmissivel."* Medi: `W = 0,5d` tem
`n = 6/6/0/0/0`, ou seja **2** instantes com `n >= 1`. A guarda se aplica.

A secao 4 respeita isso e escreve `3,2x` **com** a marca (*"so 2 instantes com `n>=1`, a guarda
da secao 1.4 reprova"*). Mas a **secao 5** publica `3,2x / 3,2x / 10,4x` na linha `0,5` das
tres colunas de tratamento **sem marca nenhuma**, e a **secao 8.2** publica `2,5x` na mesma
linha, tambem sem marca. Numero pre-registrado como nao computavel, impresso como se fosse.

Nao altera o veredito — `W = 0,5d` ja esta morto por `C1` — mas a linha `0,5` da secao 5
carrega o unico `10,4x` da tabela, que e o maior valor da coluna do trecho B e o que mais
chama a leitura.

**Menor conserto.** Substituir os quatro valores por `—`, ou repetir a marca da secao 4 nas
linhas `0,5` das tabelas das secoes 5 e 8.2.

### Achado 4 — `menor` — o "comando pronto" da proposta 3 nao executa

`outbox/propostas.md`, bloco 3, oferece um comando declarado como pronto *"contra `OP-291` e a
rota de `DESPERTAR.md` secao 2"*, com `--classe plataforma`. Executei-o: falha com
`[OPORTUNIDADES] --classe invalida 'plataforma'`. As classes que `oportunidades.js` aceita sao
`divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto |
passivo-cientifico | nao-classificada`; `plataforma` e vocabulario de **classe de tarefa**, e o
bloco o reusa para oportunidade.

O defeito e pequeno mas anula o proprio ganho declarado: o comando existia para que a classe
fosse escolhida por quem mediu, e como nao roda, a classe acabou escolhida por mim, que
admiti — que e exatamente o que `OP-291` mede.

**Menor conserto.** Trocar `--classe plataforma` por `--classe divergencia-nao-comparada` no
bloco 3. Ja encaminhei a oportunidade como `OP-373` com essa classe.

### Achado 5 — `menor` — `C1` nao pode excluir nenhum `W`: qualquer exclusao que ele faria ja matou a tarefa pelo mesmo piso

A secao 1.4 justifica alinhar o piso de `C1` ao do criterio de morte assim: *"para que
admissibilidade e morte sejam a MESMA medicao e eu nao introduza um segundo piso conveniente"*.
Os dois usam o mesmo numero, mas com quantificadores opostos: `C1` e **por `W`** (*este* `W` e
inadmissivel), o criterio de morte e **universal** (se **qualquer** `W` cai, a tarefa morre).

A consequencia e que `C1` e inalcancavel por construcao: o primeiro `W` que ele reprovaria ja
encerrou a tarefa, entao `C1` nunca chega a filtrar nada e `C3` nunca chega a selecionar. E o
que a secao 4 registra sem nomear, ao rodar `C2` e `C3` *"como se `C1` tivesse passado"* — um
contrafactual que, com esta grade, nao podia ocorrer.

Nao acuso a escolha de grade: manter `W = 0,5d` foi a decisao certa e esta bem defendida na
secao 1.3.1 (*"encolher a grade para escapar do piso seria escolher depois de ver"*). O defeito
e a apresentacao de `C1` como parcimonia quando o efeito medido e inercia.

**Menor conserto.** Uma linha na secao 1.4, ou nas limitacoes, registrando que com o piso
compartilhado `C1` e `C3` so sao alcancaveis numa grade em que nenhum `W` reprove — o que e
insumo direto para `T-107`.

## Explicação rival

**A explicacao mais barata para os zeros nao foi excluida — foi confirmada e depois ignorada.**

Rival: *o fluxo fecha em lote, e duas das sete janelas da grade sao mais curtas que o intervalo
entre lotes. Nenhuma quantidade de espera as enche.*

Ela e mais barata que "falta de dado" porque nao postula nada: usa so a serie que a entrega ja
publicou. E ela **preve diferente** — sob "falta de dado", esperar produz a calibracao; sob o
lote, esperar nao produz nada — o que a torna decidivel.

O experimento que decide entre as duas **esta na entrega**: a grade secundaria, pre-registrada
na secao 1.3.3, com 21 instantes de amostragem em vez de 5. Resultado publicado na secao 3: os
mesmos dois `W`, medianas 3 e 6. E a secao 7.1 fecha a questao com a assinatura — dez zeros
contiguos e um salto para 15 —, medida pelo proprio executor e por ele mesmo lida como *"lote"*.

A entrega tem a rival medida em duas secoes, escreve-a por extenso em `propostas.md`, e ainda
assim conclui pela cara nas secoes 3, 10 e no comentario de `retrospectiva.js`. Pelo papel,
secao 6, rival barata existente e nao excluida e achado **bloqueante**; aqui ela nao so nao foi
excluida como foi confirmada.

Ressalva de honestidade, contra mim: a rival tambem nao esta **provada**. Cinco dias de serie
nao decidem se a granularidade de lote e propriedade estavel deste repositorio ou regime da
ultima semana. O que esta medido e que a entrega afirmou a causa errada com dados que apontam
para a outra, nao que a outra esteja estabelecida.

## O que não caiu

Tentei derrubar a entrega e a maior parte dela **sobreviveu**. Registro o que resistiu, porque
e muito:

- **o instrumento.** `replay.js` reproduz a ferramenta viva em **11 estados x 5 grandezas,
  identico**, na minha execucao independente, e reproduz as tabelas publicadas de `RES-T-072`
  secao 8. O `ground truth` que o papel, secao 3, exige esta cumprido de verdade — e a gravacao
  do replay na outbox responde `RC-T-072` achado 3, que media a ausencia desse mesmo
  instrumento;
- **o pre-registro.** Hipotese, predicao, as duas grades, o criterio `C`, a guarda e os tres
  tratamentos da troca de gargalo estao escritos antes, congelados por `sha256`, e — o que
  importa mais — **foram honrados quando deram contra a hipotese do executor**. A secao 4 mede
  que `3d` bateria `2d` por 11% e a entrega **nao promove** o `3d`. Isso e o oposto do defeito
  que o papel, secao 10, chama de reinterpretar criterio depois de ver o resultado;
- **a recusa de encolher a grade.** Manter `W = 0,5d` sabendo que ele acionaria a morte e a
  decisao dificil e certa da entrega;
- **os 11 `sha256` do bundle**, conferidos por mim: 11 de 11;
- **o diff de `retrospectiva.js`**: 15 linhas, todas dentro do bloco de comentario;
  `janelaRecenteDias: 2` intacto; `medirVazao`, `razaoEsperaRecente`, `passagensRecentesMin` e o
  texto do achado nao tocados, como as instrucoes exigiam;
- **a secao 8.2 inteira.** A inversao de ordenacao entre media e mediana reproduz valor a valor.
  E o resultado mais util da tarefa, e virou `OP-373`;
- **as anomalias registradas contra o proprio autor.** A secao 7.2 derruba `A(W)`, que e
  criterio que o executor pre-registrou. Autocritica medida, e nao concedida;
- **a nota de honestidade da secao 12**, declarando que aquela secao foi escrita apos a
  transicao. Nada foi silenciado.

**Nenhuma afirmacao de ausencia sobre fonte externa** (papel, pergunta 9): as ausencias que a
entrega declara sao todas internas ao repositorio e verificaveis — conferi *"zero das nove
projecoes tem `media_recente_horas`"* (9 arquivos, 12 a 21/ago sem 17/ago; **0** ocorrencias) e
*"o replay de T-072 nao esta no repositorio"*. A pergunta 9 nao dispara.

**O gate de tautologia** (papel, secao 3) nao se aplica: nao ha formula fechada de quantidade
aritmetica aqui.

Registro tambem, contra o meu proprio achado, que o `ground truth 3` (secao 2.3) e chamado de
*"o unico ancoramento independente"* enquanto o instante `T` foi **ajustado** contra o par
`(horas, passagens)` de `criada` — a linha de `criada` bate por construcao do ajuste. A entrega
**declara** o ajuste na mesma frase, e as outras 20 celulas da tabela nao sao ajustadas e batem
em 17. Nao levanto isto a achado: e ancoragem fraca e declarada, nao ancoragem falsa.

## Menor conserto

Para o parecer deixar de ser bloqueante basta **um** conserto, e ele nao exige medicao nova:

> Trocar a **causa** atribuida a falha em tres lugares — `RES-T-106` secao 3, `RES-T-106`
> secao 10, e o comentario de `research/ferramentas/retrospectiva.js` linhas 70-73 —, mantendo
> `falhou`, mantendo o criterio como disparou, e mantendo `janelaRecenteDias: 2`. Onde hoje se
> le "falta de dado" / "esta amostra nao calibra", passar a ler o que a propria entrega mede:
> **duas das sete janelas da grade sao mais curtas que a granularidade de lote do fluxo
> (secao 7.1), e a grade secundaria com 21 instantes confirma que amostrar mais denso nao as
> levanta.**

Os achados 2 a 5 sao `menor` e nao bloqueiam: cada um traz o seu conserto de uma linha na secao
correspondente.

**O que este parecer nao pede.** Nao pede experimento novo (papel, secao 10) — os tres numeros
do conserto ja estao publicados na entrega. Nao pede que `W` seja recalibrado agora: `OP-373`
mede que isso depende de `RC-T-072` estar resolvido. Nao julga `RC-T-072`, nem conformidade.

## Oportunidades

- **`OP-373`** (`defeito` / `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) —
  *a escolha de `janelaRecenteDias` inverte sob a forma mediana de `RC-T-072` achado 1*.
  Encaminhada da proposta 3 da outbox de T-106, com a tabela das duas formas reproduzida por
  mim. Corrige a classe invalida do "comando pronto" (achado 4);
- **`OP-374`** (`defeito` / `residuo-de-conserto`, `papel_alvo: revisor-critico`) —
  *`propor.js confirmar --aceitar` carimba `nao selecionada pelo revisor` em proposta de
  oportunidade omitida da lista*. Medido nesta rodada: a proposta 3, que eu **encaminhei** como
  `OP-373`, ficou gravada em `outbox/propostas.md` como recusada. `confirmar` nao e idempotente,
  entao re-rodar para corrigir duplicaria `T-107`;
- **`T-107`** criada ao confirmar a proposta 2 (*pre-registrar uma estatistica de selecao de
  janela robusta a minimo tendendo a zero*), que nasce da secao 7.2 e que eu confirmei: medi
  `A(1d) = A(2d) = A(3d) = 495x` na grade secundaria — tres janelas diferentes com amplitude
  identica ao decimo nao e medida de janela. O achado 5 deste parecer e insumo direto dela.

## Decisão sobre as propostas da outbox (papel, secao 12)

Decididas as tres, por `agente-1`, antes de abrir o parecer.

- **proposta 1 — `refazer a calibracao quando a serie alcancar o piso` — RECUSADA.** Duas
  negativas. (a) *Nasce do resultado?* Nasce do **diagnostico** que o achado 1 deste parecer
  derruba: o seu objetivo abre com *"T-106 falhou por falta de dado"*, e a secao 7.1 da propria
  entrega mede que o piso de `W = 0,5d` nao e alcancavel por espera. (b) *O criterio de morte
  discrimina?* O criterio escrito e *"a tarefa falha de novo por falta de dado, exatamente como
  T-106"* — que e o resultado ja medido, e nao uma medicao que possa surpreender. Somado a
  isso, a proposta nao traz gatilho que impeca a fila de serve-la hoje, e servida hoje ela
  reproduz T-106. A propria proposta concede a leitura correta na ultima frase do seu criterio
  de morte (*"a grade, e nao a amostra, e inadequada"*); e essa a tarefa que faltaria, e nao
  esta;
- **proposta 2 — `pre-registrar uma estatistica robusta` — CONFIRMADA**, criada como
  **`T-107`**. Tem criterio de morte que pode falhar (mesma ordenacao que `A(W)` nas duas grades
  ⟹ falhou), e desta pesquisa, e nasce de medicao que reproduzi. E, ordenada antes da proposta
  1, e a sequencia certa: consertar a regua antes de voltar a medir;
- **proposta 3 — `o acoplamento entre a forma e o parametro` — ENCAMINHADA**, criada como
  **`OP-373`**. `propostas.md` a registra como *"recusada: nao selecionada pelo revisor"*;
  **esse carimbo esta errado** e a causa e do `propor.js`, medida em `OP-374`. Fica aqui a
  correcao de registro: a proposta 3 foi aceita e encaminhada, nao recusada.

## research/tarefas/T-072/outbox/resultado.md

---
id: RES-T-072
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-072
papel_executor: agente-cientifico
ator: agente-1
criado_em: 2026-08-24
atualizado_em: 2026-08-24
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-072 — o gargalo ganha limiar proprio, e a grandeza nao e `media_horas`

## 0. Aceite do bundle

Conferi por `sha256sum` as **15** fontes de `bundle/prova-contexto.md`. **As 15 batem.**
Comando, rodado dentro de `bundle/arquivos/`:

    sha256sum research/ferramentas/retrospectiva.js research/governanca/papeis/agente-cientifico.md \
      research/oportunidades/OP-22*.md research/projecoes/retrospectiva-2026-08-1*.md \
      research/tarefas/T-047/outbox/resultado.md research/tarefas/T-073/outbox/resultado.md

O fonte vivo de `research/ferramentas/retrospectiva.js` conferia com o congelado antes de eu
tocar nele — `9df35661cbb02b1001946cb4fd514970c287e55f66ed6454330d3ea99b0e93a5`, 34.711 B,
por `sha256sum` no fonte vivo. Editei em cima desse estado.

**Conferencia de ausencia de efeito colateral (instrucoes, item 3).** `sha256sum
research/projecoes/retrospectiva-2026-08-19.md` devolveu
`06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f` antes e depois de rodar
`node research/ferramentas/retrospectiva.js --json true`, e `ls research/projecoes/` devolveu
as mesmas 9 retrospectivas antes e depois. Nenhuma projecao nova foi gravada. Rodei o script
**somente** com `--json true`, em todas as invocacoes desta rodada.

## 1. Hipotese, pre-registrada antes de medir

- **Hipotese:** se a espera do estado gargalo for medida como **media das passagens que
  FECHARAM numa janela** em vez de media cumulativa vitalicia, entao um limiar sobre ela
  disparara em alguns e nao em todos os oito pontos, porque o denominador da janela nao
  herda a historia do repositorio e por isso nao amortece.
- **Predicao:** com janela `W = 7d` e gatilho `r = media_recente / media_cumulativa >= 1,5`,
  com piso de amostra `n >= 5`, o alarme dispara em ao menos 1 e no maximo 7 dos oito.
- **Criterio de sucesso:** dispara em 2 a 6 dos oito **e** acompanha a serie de contraste
  (dispara onde a espera por passagem nova e alta), em vez da faixa achatada da cumulativa.
- **Criterio de morte (o pre-registrado em `tarefa.md`):** dispara nos oito, ou em nenhum.
- **Rigor pretendido:** R2.

`W = 7d` e `r = 1,5` foram fixados **antes** de eu calcular qualquer valor de janela. O que
aconteceu com eles esta na secao 5, e nao e o que eu previa.

## 2. Instrumento, e o ground truth que o autoriza (papel, secao 3)

Os oito pontos publicam so `horas`, `passagens` e `media_horas`. Nenhuma grandeza de janela e
computavel a partir deles — **as sete projecoes congeladas nao carregam o instante de
fechamento de passagem nenhuma**. Para responder ao criterio de morte sobre os oito pontos
foi preciso um instrumento que reconstruisse o estado do fluxo **no instante de cada
projecao**, e nao apenas o numero ja publicado.

O instrumento e um replay *as-of*: para um instante `T`, ele le a mesma cadeia de eventos que
`retrospectiva.js` le, descarta todo evento com `ocorrido_em > T`, deriva o status de cada
tarefa do ultimo evento sobrevivente, e reproduz linha a linha o laco de
`retrospectiva.js:82-116`. Ele nao le documento nenhum: le `ocorrido_em` e `estado_destino` do
front matter dos eventos, que e a mesma entrada de `medirVazao`.

**Decisao de escopo, declarada para ser julgada.** O replay le a arvore viva de eventos — a
mesma que a execucao autorizada de `--json true` percorre. Tomei isso como *instrumento de
medicao*, e nao como reconstrucao de contexto (instrucoes, item 1): nenhum documento externo
ao bundle foi lido como fonte, e o replay foi escrito **fora** do repositorio, em diretorio de
trabalho temporario, sem gravar nada em `research/`. Se o revisor entender que a linha e
outra, o efeito e sobre a secao 4 (a serie de janela nos sete pontos historicos); as secoes 6,
7 e 8 sobrevivem sem ela.

**Ground truth.** O replay so vale se reproduzir a tabela conhecida. Ajustei `T` por minuto
contra o par `(horas, passagens)` publicado em RES-T-047 secao 4, e o resultado e:

| ponto | publicado | replay | `T` ajustado | erro em `horas` |
|---|---|---|---|--:|
| 2026-08-12 | 193,5h / 34p / 5,7h | 193,4h / 34p / 5,7h | `2026-08-12T22:31Z` | 0,1h |
| 2026-08-13 | 543,9h / 34p / 16h | 543,9h / 34p / 16h | `2026-08-14T01:21Z` | 0,0h |
| 2026-08-14 | 785h / 41p / 19,1h | 785h / 41p / 19,1h | `2026-08-14T23:46Z` | 0,0h |
| 2026-08-15 | 808h / 41p / 19,7h | 808h / 41p / 19,7h | `2026-08-15T04:15Z` | 0,0h |
| 2026-08-16 | 975h / 52p / 18,7h | 975h / 52p / 18,7h | `2026-08-16T13:56Z` | 0,0h |
| 2026-08-18 | 1339,6h / 64p / 20,9h | 1339,6h / 64p / 20,9h | `2026-08-18T15:16Z` | 0,0h |
| 2026-08-19 | 1353,2h / 68p / 19,9h | 1353,2h / 68p / 19,9h | `2026-08-19T03:45Z` | 0,0h |
| 2026-08-19 (vivo) | 1359,2h / 71p / 19,1h | 1359,2h / 71p / 19,1h | `2026-08-19T23:21Z` | 0,0h |

**`passagens` bate exatamente nos oito; `media_horas` reproduz exatamente a serie
5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1** — que e a mesma serie que `OP-225` cita.
Sete dos oito `horas` batem a 0,0h e um a 0,1h. O instrumento esta conferido contra tabela
conhecida antes de produzir qualquer numero novo.

Segunda conferencia, independente: o replay em `T` de hoje devolve `criada` = 1672,5h / 103p /
16,2h, e `node research/ferramentas/retrospectiva.js --json true` devolve 1672,5h / 103p /
16,2h. Identico.

**Anomalia do ajuste, ja conhecida e nao registrada de novo.** O ponto rotulado `2026-08-13`
so bate com `T = 2026-08-14T01:21Z`, isto e, depois da meia-noite UTC. E a assinatura de
`OP-188` (projecao nomeada por data local), ja aberta; as instrucoes item 4 mandam nao
registrar isso de novo, e nao registro.

## 3. A grandeza do objetivo, medida antes de ser trocada

O objetivo de `tarefa.md` manda usar `media_horas`. Medi essa opcao, com numero, antes de
trocar de grandeza — e o resultado confirma o que `OP-225` previu **por escrito**:

- `media_horas` nos oito pontos: **5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1**;
- um corte em torno de 18h dispara em **6 dos 8** — formalmente "nem todos, nem nenhum", logo
  **passa** no criterio de morte pre-registrado;
- de 14/ago em diante a faixa e **18,7 a 20,9h**, amplitude **1,12x**. Os unicos dois pontos
  que nao disparam sao 12 e 13/ago, o aquecimento do repositorio. **O alarme detecta um degrau
  unico e depois fica cego.**

Confirmo, portanto, a afirmacao de `OP-225` de que **o criterio de morte de T-072 nao protege
contra esta armadilha**: a grandeza nomeada no objetivo satisfaz o criterio e nao mede nada.
Nao adotei `media_horas` como gatilho, e a razao esta medida acima, nao arbitrada.

## 4. A grandeza adotada, e o contraste obrigatorio

**`media_recente_horas`**: media do `dt` das passagens pelo estado que **fecharam** na janela
`(T - W, T]`. Duas propriedades, ambas por construcao:

1. o denominador conta so fechamentos da janela, entao **nao cresce com a historia** — que e
   exatamente o defeito de `media_horas` (`total_ms / passagens`, `retrospectiva.js:115`);
2. exclui intervalo **aberto** de tarefa viva. Essa exclusao e deliberada e responde ao que a
   propria `OP-225` declara sobre a serie de contraste: o numerador de `Δhoras/Δpassagens`
   inclui acrescimo em intervalos ja abertos, e por isso ela nao e taxa limpa. Quem enxerga
   tarefa viva presa e o achado `fila-parada`, sobre a populacao disjunta de `paradas`
   (OP-223) — as duas medidas ficam complementares em vez de sobrepostas.

**Contraste obrigatorio (instrucoes; papel, secao 4).** Computei a serie de contraste de
`OP-225` a partir do meu proprio replay, sem copiar os numeros dela:

| janela | Δhoras | Δpassagens | h por passagem nova |
|---|--:|--:|--:|
| 12→13/ago | 350,5 | 0 | n/d |
| 13→14/ago | 241,1 | 7 | **34,4** |
| 14→15/ago | 23,0 | 0 | n/d |
| 15→16/ago | 167,0 | 11 | **15,2** |
| 16→18/ago | 364,6 | 12 | **30,4** |
| 18→19/ago | 13,6 | 4 | **3,4** |
| 19/ago→vivo | 6,0 | 3 | **2,0** |

**Reproduz `OP-225` valor a valor** (34,4 / 15,2 / 30,4 / 3,4 / 2,0; e 350,5 contra 350,4,
diferenca de arredondamento na primeira casa). Instrumento diferente, mesma serie. E ela e
inutilizavel como gatilho por conta propria: **2 das 7 janelas sao `n/d`**, porque
`Δpassagens = 0`, entao ela nao e avaliavel nos oito pontos exigidos pelo criterio de morte.

## 5. Sensibilidade a janela — e o que aconteceu com o meu pre-registro

Varredura de `W` (o analogo direto do controle de sensibilidade a binning do papel, secao 4):

| serie | valores nos 8 pontos | amplitude max/min |
|---|---|--:|
| `media_horas` (cumulativa) | 5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1 | 3,7x |
| recente `W=0,5d` | 16,5 / 26 / 46,4 / 31,3 / 15,6 / 19,2 / 11,7 / 2,8 | 16,6x |
| recente `W=1d` | 9,6 / 26 / 44,9 / 32,3 / 11 / 25,9 / 14,8 / 1,5 | 29,9x |
| **recente `W=2d`** | **9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8** | **4,4x** |
| recente `W=3d` | 9,6 / 10,1 / 22,9 / 25 / 27,4 / 24,1 / 22,7 / 20 | 2,9x |
| recente `W=5d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 27,4 / 25,1 / 17 | 2,9x |
| recente `W=7d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 22,9 / 23,3 | 2,4x |
| recente `W=10d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 20,2 / 19,4 | 2,4x |
| contraste `Δh/Δp` (OP-225) | — / 34,4 / — / 15,2 / 30,4 / 3,4 / 2,0 | 17,2x |

Numero de fechamentos dentro da janela, contra o total de passagens do estado:

| `W` | `n` nos 8 pontos | total de passagens |
|---|---|---|
| 2d | 20 / 22 / 14 / 19 / 22 / 16 / 18 / 18 | 34 / 34 / 41 / 41 / 52 / 64 / 68 / 71 |
| 7d | 20 / 22 / 34 / 40 / 45 / **61** / **59** / **50** | 34 / 34 / 41 / 41 / 52 / 64 / 68 / 71 |

**O meu pre-registro estava errado, e a medicao diz por que.** Com `W = 7d` num repositorio de
treze dias, a janela cobre 50 a 61 das 71 passagens: `media_recente_horas(7d)` **e a media
cumulativa com outro nome**, e a amplitude de 2,4x contra 3,7x mede isso. De 14/ago em diante
ela vale 18,9 a 23,3h — a mesma faixa achatada. E o resultado do alarme pre-registrado e
coerente com isso:

| ponto | cumulativa | recente 7d | `n` | `r` | dispara |
|---|--:|--:|--:|--:|---|
| 12/ago | 5,7h | 9,6h | 20 | 1,68 | **SIM** |
| 13/ago | 16h | 10,1h | 22 | 0,63 | nao |
| 14/ago | 19,1h | 22,9h | 34 | 1,20 | nao |
| 15/ago | 19,7h | 20,1h | 40 | 1,02 | nao |
| 16/ago | 18,7h | 18,9h | 45 | 1,01 | nao |
| 18/ago | 20,9h | 21,2h | 61 | 1,01 | nao |
| 19/ago | 19,9h | 22,9h | 59 | 1,15 | nao |
| 19/ago (vivo) | 19,1h | 23,3h | 50 | 1,22 | nao |

**Dispara em 1 dos 8.** Nao e 8 e nao e 0, entao o criterio de morte pre-registrado **nao
dispara**. Mas o unico ponto em que ele acende e **12/ago** — exatamente o degrau unico que
`OP-225` nomeou como a armadilha. **Nao trato esse 1/8 como apoio a hipotese.** Ele passa na
letra do criterio e falha no que o criterio queria proteger, e registro isso em vez de
apresentar o numero limpo.

`W = 1d` tem amplitude maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento
nao e taxa. `W = 2d` mantem `n` entre 14 e 22 nos oito pontos e amplitude 4,4x. **Foi por isso
que a ferramenta foi ao ar com `W = 2d`, e essa escolha e POS-HOC** — feita depois de ver a
varredura, sobre os mesmos oito pontos contra os quais e validada. Nao e fora-da-amostra, e a
secao 12 registra isso como a limitacao principal desta entrega.

## 6. O alarme que foi ao ar, nos oito pontos

Gatilho: `media_recente_horas / media_horas >= 1,5`, com `passagens_recentes >= 5`, `W = 2d`.

| ponto | cumulativa | recente 2d | `n` | `r` | dispara |
|---|--:|--:|--:|--:|---|
| 12/ago | 5,7h | 9,6h | 20 | 1,68 | **SIM** |
| 13/ago | 16h | 10,1h | 22 | 0,63 | nao |
| 14/ago | 19,1h | 41,8h | 14 | 2,19 | **SIM** |
| 15/ago | 19,7h | 32h | 19 | 1,62 | **SIM** |
| 16/ago | 18,7h | 26,9h | 22 | 1,44 | nao |
| 18/ago | 20,9h | 27,4h | 16 | 1,31 | nao |
| 19/ago | 19,9h | 20,7h | 18 | 1,04 | nao |
| 19/ago (vivo) | 19,1h | 14,8h | 18 | 0,77 | nao |

**Dispara em 3 dos 8** — 12, 14 e 15/ago. Nao sao os oito, nao e nenhum, e nao e so o degrau
de 12/ago. O 14/ago que acende e a mesma janela em que a serie de contraste marca 34,4h por
passagem nova, o maximo dela: o alarme acende onde o contraste diz que a espera piorou.

**A grandeza pode cair, e cai:** 0,77 no ponto vivo de 19/ago, e 0,04 em `bloqueada` hoje
(0,8h recente contra 17,8h cumulativa). `horas` nao consegue cair — e o defeito estrutural que
RES-T-047 secao 5 item 1 mediu.

## 7. Controle shuffle — 30 seeds

Embaralhei **qual `dt` pertence a cada instante de fechamento**, preservando a marginal dos
`dt` e o conjunto de instantes, e recontei os disparos:

- **real:** `k = 3` de 8;
- **shuffle, 30 seeds:** `⟨k⟩ = 1,13 ± 0,34`, min **1**, max **2**; distribuicao `k=1` em 26
  seeds, `k=2` em 4.

O `k = 3` real fica **acima das 30 realizacoes embaralhadas**. O padrao de disparo e
dependencia entre *quando* a passagem fechou e *quanto* ela esperou, e nao estrutura da
marginal dos tempos.

⚠️ **Limite do piso de amostra (papel, secao 4).** Com `M = 30` realizacoes o percentil extremo
resolvivel e `1 - 1/30 ≈ p96,7`. Isto **nao** sustenta afirmacao a p99. O que esta medido e que
nenhuma das 30 alcancou `k = 3`.

## 8. Fora da amostra — o unico teste que nao usa os oito pontos

Avaliei o alarme ja calibrado em cinco instantes que **nao** sao pontos pre-registrados, as
12:00Z de 20 a 24/ago, sempre sobre o estado que era o gargalo naquele instante:

| instante | gargalo | cumulativa | recente 2d | `n` | `r` | dispara |
|---|---|--:|--:|--:|--:|---|
| 20/ago 12:00Z | `criada` | 17h | 4,6h | 18 | 0,27 | nao |
| 21/ago 12:00Z | `criada` | 15h | 1,2h | 23 | 0,08 | nao |
| 22/ago 12:00Z | `criada` | 14,4h | 1,7h | 20 | 0,12 | nao |
| 23/ago 12:00Z | `contexto_pendente` | 15,7h | 9,8h | 6 | 0,62 | nao |
| 24/ago 12:00Z | `contexto_pendente` | 19,4h | — | 0 | — | nao |

**Cinco amostras diarias seguidas em silencio.** E a medicao viva de hoje, por
`node research/ferramentas/retrospectiva.js --json true`, **dispara**:

    A espera recente em 'contexto_pendente' esta 2.72x acima da propria media historica:
    53h por passagem fechada nos ultimos 2 dia(s) (14 fechamentos) contra 19.5h de media
    cumulativa em 125 passagens.

Este e um **ponto NOVO** (instrucoes, item 4): nao substitui nenhum dos oito, e o criterio de
morte foi respondido na secao 6 sobre os oito. O que ele mostra e que entre 12:00Z e 22:30Z de
hoje fecharam 14 passagens por `contexto_pendente` com media de 53h, enquanto a media
cumulativa do mesmo estado (19,5h) permanecia dentro da faixa 18,7-20,9 que `OP-225` mediu.
**A grandeza cumulativa nao teria acendido.**

## 9. Anomalias, reportadas antes de interpretar (papel, secao 7)

**9.1 — O gargalo trocou de estado, e os oito pontos sao todos do estado antigo.** Rodando o
replay hora a hora de 19 a 24/ago, `vazao.gargalo` e `criada` ate **`2026-08-22T16:00Z`** e
`contexto_pendente` a partir dali. Nos oito pontos pre-registrados o gargalo e `criada` **nos
oito** — conferido no replay. O achado, porem, e chaveado em `vazao.gargalo`, que e o **top-1
por soma vitalicia**: a serie contra a qual o limiar foi calibrado e de um estado, e a serie
sobre a qual ele roda amanha e de outro. *Esperado:* gargalo estavel na janela de validacao.
*Observado:* troca no dia 22. *Por que e estranho:* a identidade do alvo nao e parte do
gatilho, e ninguem e avisado quando ela muda. *Teste que distingue bug de fenomeno:* rodar o
replay em passo horario e ver se a troca coincide com um lote de transicoes — coincide com
22/ago, dia em que `contexto_pendente` salta de 67 para 117 passagens. Nao interpreto alem
disto.

**9.2 — O top-1 por soma vitalicia nao e o estado que mais piorou.** Hoje, se o alarme
varresse todos os estados em vez de so o gargalo:

| estado | cumulativa | recente 2d | `n` | `r` |
|---|--:|--:|--:|--:|
| `contexto_pendente` (gargalo) | 19,5h | 53h | 14 | **2,72** |
| `criada` | 16,2h | 46,1h | 6 | **2,85** |
| `resultado_entregue` | 1,5h | 3,1h | 21 | **2,07** |
| `em_conformidade` | 19,2h | 38,3h | 23 | **1,99** |
| `reivindicada` | 2,3h | 3,4h | 21 | 1,48 |

**Quatro estados cruzariam o limiar e so um e visto**, e o de maior razao (`criada`, 2,85x) nao
e o gargalo. Nao ampliei o escopo: o objetivo de `tarefa.md` diz "dispare sobre `vazao.gargalo`
por si so", e trocar isso seria alterar escopo depois de aceitar (papel, secao 10). Vai como
proposta.

**9.3 — `media_horas` de `criada` CAIU 19,1h → 16,2h entre 19 e 24/ago**, enquanto `horas`
subia 1359,2 → 1672,5. A queda de 15% e maior que toda a faixa 18,7-20,9 sobre a qual `OP-225`
construiu o argumento de amortecimento. Isso **nao** derruba `OP-225` — a media cumulativa
continua sem isolar taxa recente, e a secao 5 mede isso —, mas mostra que aquela faixa estreita
era propriedade do periodo medido, e nao uma constante da grandeza. Reporto e nao interpreto.

**9.4 — Existem projecoes de 20 e 21/ago no repositorio, e o bundle (montado em
2026-08-24T21:55Z) congelou apenas 12 a 19/ago.** Observado por `ls research/projecoes/`, que
rodei para conferir que nao havia sobrescrito nada. Nao abri esses dois arquivos, e nao os usei
como fonte. Sao dois pontos medidos que a montagem deixou de fora. Vai como proposta.

**9.5 — Reproduzi `OP-179` executando a tarefa, e o erro quase passou silencioso.** Escrevi
`resultado.md` em `research/tarefas/T-072/bundle/outbox/` — que e onde vive o unico
`MANIFESTO.md` do bundle, e o que `bundle/instrucoes.md` item 6 chama de "`outbox/`". So
descobri o caminho certo porque
`node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-072` respondeu
`criado: ...\T-072\outbox\propostas.md`, o **outro** caminho. Conferido em
`research/ferramentas/tarefas.js` por `grep -n "outbox"`: `:127` le a allowlist em
`bundle/outbox/MANIFESTO.md`, `:139` resolve a entrega em `outbox/` e `:156` digere `outbox/`
inteiro. **O caminho valido e `research/tarefas/T-072/outbox/`**, e movi os arquivos para la;
`bundle/outbox/` voltou a conter apenas `MANIFESTO.md`. *Por que e estranho:* duas
ferramentas do mesmo fluxo ensinam caminhos diferentes ao mesmo executor na mesma rodada, e
`OP-179` ja media exatamente que quem erra o caminho e indistinguivel de outbox vazia. Nao
abro duplicata — a reproducao vai como anexo a `OP-179` em `propostas.md`.

## 10. O que mudou em `research/ferramentas/retrospectiva.js`

Unico arquivo do repositorio escrito nesta rodada (instrucoes, item 2). `git diff --stat`:
**70 insercoes, 6 delecoes**. sha256 depois:
`b16cfaea1f9d03c5aec25cf2fa3d51c539f1d875557129ecf143f5ff19a18bfa`, 40.150 B.

1. **`LIMIARES`** ganha `janelaRecenteDias: 2`, `razaoEsperaRecente: 1.5`,
   `passagensRecentesMin: 5`, cada um com o comentario que diz de qual medicao o valor saiu.
2. **`medirVazao`** acumula `recente_ms` e `recentes` por estado, pelo instante de
   **fechamento** do intervalo. Intervalo aberto de tarefa viva nao entra.
3. **`espera_por_estado`** expoe `media_recente_horas` (`null`, e nao `0`, quando nada fechou na
   janela) e `passagens_recentes`.
4. **Achado novo `gargalo-espera-recente`**, `tipo: defeito`, **`severidade: media`**, com
   gatilho proprio. O registro `gargalo-por-estado` de T-073 fica intacto, com sua
   `severidade: baixa`: sao dois achados sobre o mesmo estado, um que nomeia e outro que acusa.
5. **`renderizar`** ganha as colunas `recente (2d)` e `fechamentos` na tabela de espera, mais a
   nota que separa cumulativa de recente.

**Consequencia declarada da severidade.** `media` esta dentro de `EMITEM`
(`retrospectiva.js`, `EMITEM = new Set(["alta", "media"])`), entao a proxima execucao com
`--emitir true` **abrira uma oportunidade** para este achado. E o que as instrucoes pedem — "o
limiar e a severidade que fariam esse registro virar achado acionavel" — e e uma escolha minha,
nao uma consequencia tecnica inevitavel: `baixa` deixaria o alarme mudo como o anterior. **Nao
rodei `--emitir`**, entao nenhuma oportunidade foi criada por esta rodada.

**Nao houve regressao nas grandezas antigas.** Comparando o JSON de antes e o de depois da
edicao: `passagens` identico nos 11 estados; `criada` = 1672,5h / 16,2h em ambos; a lista de
achados ganha `gargalo-espera-recente` e nao perde nenhum dos quatro anteriores.

## 11. Resposta ao criterio de morte, na forma pre-registrada

> *rodar o alarme proposto contra os oito pontos medidos em RES-T-047 secao 4; se ele disparar
> nos oito, ou em nenhum, a tarefa falhou.*

Rodado nos oito, com o replay conferido contra os oito valores publicados (secao 2):

- alarme que foi ao ar (`W = 2d`, `r >= 1,5`, `n >= 5`): **3 disparos de 8** — 12, 14, 15/ago;
- alarme como pre-registrado (`W = 7d`): **1 disparo de 8**;
- alarme sobre a grandeza nomeada no objetivo (`media_horas`, corte ~18h): **6 de 8**.

Nenhuma das tres leituras dispara nos oito nem em nenhum. **O criterio de morte nao disparou.**
Registro, porem, que a terceira delas passa no criterio medindo apenas o degrau de 12/ago, e
que por isso o criterio, sozinho, nao teria separado o alarme util do inutil — exatamente como
`OP-225` afirmou por antecipacao.

`estado_execucao: passou` significa **apenas** que a execucao satisfez o criterio
pre-registrado. Nao e hipotese provada e nao e claim. Quem julga o merito e o `revisor-critico`.

## 12. Limitacoes e o que ficou fora

1. **`W = 2d` e pos-hoc.** Escolhido depois da varredura, sobre os mesmos oito pontos que o
   validam. A unica evidencia fora da amostra sao os seis instantes da secao 8, de um so
   instrumento e de um so periodo. Um `W` calibrado fora da amostra exigiria historico que nao
   existe: o repositorio tem treze dias.
2. **A razao e auto-referente.** `media_recente / media_cumulativa` compara o estado consigo
   mesmo. Ganha independencia de escala e perde a capacidade de acusar um estado que sempre foi
   ruim: se a espera for alta e **constante**, `r ≈ 1` e o alarme fica mudo. Isso e deliberado —
   quem acusa nivel absoluto e `fila-parada` —, mas e um vao real entre os dois.
3. **Intervalo aberto nunca entra.** Uma tarefa parada indefinidamente no gargalo jamais fecha
   passagem e jamais entra na grandeza. A cobertura depende de `fila-parada`, cujo portao de
   72h `OP-224` mediu como nunca cruzado de 12 a 19/ago.
4. **O alarme ve so o top-1 por soma vitalicia** (secao 9.2). Quatro estados cruzariam o limiar
   hoje; um e reportado.
5. **A serie de `paradas` filtrada por estado ao longo do tempo** continua nao rodada — e a
   referencia nao resolvida que o proprio `prova-contexto.md` declara. Meu replay poderia
   produzi-la, mas isso e outra pergunta e nao esta nesta tarefa.
6. **Os `T` dos sete pontos historicos sao ajustados, nao registrados.** O instante em que cada
   projecao foi gerada nao esta em lugar nenhum; eu o recuperei por ajuste contra
   `(horas, passagens)`. O ajuste e exato ao minuto em sete dos oito, mas continua sendo ajuste.

## 13. Preflight

`npm run research:preflight` → `[RESEARCH] PASSOU: 3509 documentos, 3509 IDs`. Nao falhou por
nada que eu escrevi, e nao falhou por outra coisa.

## research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md

---
id: RC-T-072
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-072
ator: agente-3
severidade: bloqueante
estado: aberta
origem: T-072 / RES-T-072, revisao de merito
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-072 — os 14 fechamentos que acendem o alarme ao vivo tem mediana 0,05h contra media 53h: 6 sao tarefas represadas 115-128h soltas em lote, e a complementaridade com fila-parada declarada na secao 4 nao vale

Parecer de **merito** sobre `RES-T-072`. Conformidade e do `revisor-integrador` e nao esta
julgada aqui.

## Contrato e execução

**O que a entrega promete.** Que `media_recente_horas` (media dos `dt` das passagens que
FECHARAM numa janela de 2 dias pelo estado `vazao.gargalo`), comparada por razao contra
`media_horas` do mesmo estado, e um gatilho que mede a espera recente e nao a soma vitalicia;
que ela dispara em 3 dos 8 pontos pre-registrados, logo o criterio de morte nao disparou; e
que ela e complementar — nao sobreposta — ao achado `fila-parada` porque **exclui intervalo
aberto de tarefa viva** (secao 4, propriedade 2).

**O que o artefato de fato mede.** Reimplementei o replay as-of por conta propria, em
~40 linhas sobre `listTasks`/`readTask` de `research/ferramentas/tarefas.js`, e rodei nos oito
`T` que a secao 2 publica:

| ponto | `media_rec` reproduzida | `media_rec` de RES-T-072 §6 | `n` reproduzido | `n` de §6 |
|---|--:|--:|--:|--:|
| 12/ago | 9,6 | 9,6 | 20 | 20 |
| 13/ago | 10,1 | 10,1 | 22 | 22 |
| 14/ago | 41,8 | 41,8 | 14 | 14 |
| 15/ago | 32,0 | 32 | 19 | 19 |
| 16/ago | 26,9 | 26,9 | 22 | 22 |
| 18/ago | 27,4 | 27,4 | 16 | 16 |
| 19/ago | 20,7 | 20,7 | 18 | 18 |
| 19/ago (vivo) | 14,8 | 14,8 | 18 | 18 |

**Os 16 valores batem, casa a casa.** A secao 9.1 tambem reproduz: rodei o replay as-of em
passo horario de 12/ago a 24/ago 22:00Z sobre a soma vitalicia por estado (intervalo fechado
mais intervalo aberto, como `medirVazao`) e ha exatamente **duas** trocas de `vazao.gargalo`
em toda a serie — `criada` na inicializacao e `contexto_pendente` em **`2026-08-22T16:00Z`**,
o mesmo instante ao minuto. O instrumento do executor esta certo, e o digo antes de qualquer
achado.

**A lacuna.** A entrega mede a **media** da janela e nunca mede a **forma** da distribuicao
dentro dela. Nos oito pontos de calibracao isso nao custa nada — reproduzi a mediana de cada
janela e ela acompanha a media (8,5 / 8,5 / 48,4 / 43,3 / 30,9 / 28,9 / 16,5 / 6,9 contra
9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8), e a maior passagem de cada janela vale
entre 8,1% e 21,6% da soma dela. Na **unica** medicao fora da amostra em que o alarme acende
— a viva da secao 8, que a secao 12 item 1 nomeia como a unica evidencia fora da amostra — a
forma e outra, e a entrega nao a mediu.

## Achados

### 1. `bloqueante` — a media de 53h que acende o alarme ao vivo e um lote de represamento, e a propriedade de complementaridade declarada na secao 4 nao vale

A secao 8 apresenta o disparo vivo (`contexto_pendente`, 53h em 14 fechamentos, `r = 2,72`)
como a evidencia de que o alarme mede o fenomeno e de que *"a grandeza cumulativa nao teria
acendido"*. Listei as 14 passagens que compoem esses 53h, com o mesmo criterio de janela do
codigo (`fim > agora - 2d && fim <= agora`), e elas nao sao uma taxa:

| # | tarefa | entrou | saiu | horas |
|--:|---|---|---|--:|
| 1 | T-098 | 24/ago 17:59:40 | 24/ago 18:00:08 | 0,0 |
| 2 | T-099 | 24/ago 18:02:34 | 24/ago 18:03:46 | 0,0 |
| 3 | T-100 | 24/ago 18:04:18 | 24/ago 18:05:12 | 0,0 |
| 4 | T-101 | 24/ago 18:07:49 | 24/ago 18:09:01 | 0,0 |
| 5 | **T-040** | **19/ago 12:10:00** | 24/ago 18:24:06 | **126,2** |
| 6 | T-102 | 24/ago 19:19:09 | 24/ago 19:20:05 | 0,0 |
| 7 | T-103 | 24/ago 19:35:59 | 24/ago 19:36:40 | 0,0 |
| 8 | **T-056** | **19/ago 12:10:00** | 24/ago 19:40:48 | **127,5** |
| 9 | **T-062** | **19/ago 12:10:00** | 24/ago 20:02:43 | **127,9** |
| 10 | **T-067** | **19/ago 12:10:00** | 24/ago 20:14:52 | **128,1** |
| 11 | **T-071** | 19/ago 23:21:11 | 24/ago 20:24:59 | **117,1** |
| 12 | T-067 | 24/ago 20:55:20 | 24/ago 20:56:22 | 0,0 |
| 13 | T-103 | 24/ago 20:54:46 | 24/ago 20:58:43 | 0,1 |
| 14 | **T-072** | 20/ago 02:05:35 | 24/ago 21:48:27 | **115,7** |

- **media 53,0h, mediana 0,05h.** Oito das 14 esperaram `<= 0,1h`; seis esperaram
  `>= 115,7h`. Nao ha nenhuma passagem entre 0,1h e 115,7h;
- **quatro das seis longas entraram no estado no mesmo segundo** — `2026-08-19T12:10:00`,
  com milissegundos `.155`, `.299`, `.335`, `.379`. E carimbo de lote, nao de fluxo;
- as seis saem em **3h24 do dia 24/ago**, entre 18:24 e 21:48.

**Explicacao mais barata, e nao excluida:** um lote de seis tarefas represadas desde 19/ago
foi solto em uma tarde. O alarme nao mediu que *"quem passou por `contexto_pendente` nesta
janela esperou mais do que quem passou por ele na historia inteira"* — que e o texto que ele
proprio emite (`retrospectiva.js:494`). A mediana diz que **quem passou nesta janela esperou
0,05h**; a media diz 53h porque seis represadas foram liberadas juntas.

Isso derruba, por medicao, a propriedade 2 da secao 4 — a que justifica a escolha de grandeza:

> *"exclui intervalo **aberto** de tarefa viva. Essa exclusao e deliberada [...] as duas
> medidas ficam complementares em vez de sobrepostas."*

Nao ficam. O intervalo aberto de uma tarefa represada **vira** intervalo fechado no instante
em que ela e destravada, e entra inteiro na janela recente naquele momento. `fila-parada` ve a
tarefa **enquanto** ela esta presa; `gargalo-espera-recente` a ve **quando** ela e solta. As
duas medidas nao sao complementares: a segunda e um eco atrasado e concentrado da primeira. E
como `gargalo-espera-recente` esta em `EMITEM` (`severidade: media`), esse eco **abre
oportunidade** na proxima execucao com `--emitir`.

Agrava, e registro sem interpretar alem do medido: **a passagem #14 e a propria T-072**, cujas
115,7h entram nos 53h que a entrega usa como sua unica evidencia fora da amostra. Sem ela a
media cai a 48,2h e `r = 2,46`, entao o disparo sobrevive — a autoinclusao nao e o que
sustenta este achado, e nao a uso como tal.

**Menor conserto:** medir a forma da janela junto com a media e nao emitir quando ela e
degenerada. O mais barato que fecha isto: exigir, alem de `passagens_recentes >= 5`, que a
**mediana** da janela tambem cruze o limiar (hoje: 0,05h contra 19,6h → `r_mediana = 0,003`,
mudo), e levar `n`, mediana e maximo ao texto do achado. Nao pede experimento novo: os `dt`
ja estao no laco de `medirVazao` que acumula `recente_ms`, e a mediana sai de guardar o vetor
em vez da soma.

### 2. `maior` — o numerador exclui intervalo aberto e o denominador o inclui: no gargalo, 47,1% da soma cumulativa e intervalo aberto, e a razao publicada (2,71) e 1,7x menor que a simetrica (4,63)

`media_recente_horas` conta **so passagens fechadas** (`retrospectiva.js:113-116`).
`media_horas` e `total_ms / passagens`, e o bloco de `medirVazao` que trata tarefa viva
(`acc.total_ms += aberto; acc.passagens += 1`) **soma o intervalo aberto ao numerador e ao
denominador da cumulativa**. A razao `r` compara, portanto, duas populacoes diferentes, e a
entrega nao declara isso em lugar nenhum — a secao 4 declara a exclusao so do lado do
numerador.

Medido hoje, com a mesma cadeia de eventos, separando as duas parcelas:

| estado | soma | passagens | abertas | % da soma que e intervalo aberto | `r` publicada | `r` simetrica (so fechadas no denominador) |
|---|--:|--:|--:|--:|--:|--:|
| `contexto_pendente` (gargalo) | 2446,0h | 125 | 12 | **47,1%** | 2,71 | **4,63** |
| `criada` | 1672,9h | 104 | 1 | 0,0% | 2,86 | 2,84 |
| `em_conformidade` | 1290,8h | 67 | 7 | 27,6% | 1,99 | 2,46 |
| `bloqueada` | 910,0h | 51 | 9 | 40,9% | 0,04 | 0,06 |
| `reivindicada` | 211,4h | 93 | 1 | 48,4% | **1,42** | **2,73** |
| `montando_contexto` | 158,5h | 113 | 1 | 74,3% | 0,05 | 0,18 |

O vies tem sinal fixo e direcao ruim: quanto mais tarefa viva presa no estado, mais inflado o
denominador e **menos sensivel** o alarme — exatamente onde ele deveria ser mais sensivel. O
efeito nao e teorico: `reivindicada` fica **mudo** com a razao publicada (1,42 < 1,50) e
**dispararia** com a simetrica (2,73). Isso alcanca a secao 9.2 e o criterio de morte da
tarefa `T-105` que confirmei nesta rodada, cujo enunciado depende de qual conjunto de estados
cruza o limiar: com a razao simetrica o conjunto de hoje tem **cinco** estados, e nao quatro.

Nao invalida a resposta ao criterio de morte: nos oito pontos o gargalo e `criada`, cuja soma
tem 0,0% de intervalo aberto, entao as duas razoes coincidem ali e o 3/8 nao muda.

**Menor conserto:** uma linha — usar no denominador a media das passagens **fechadas**
(`(total_ms - aberto_ms) / (passagens - abertas)`), ou declarar a assimetria na secao 4 e nas
limitacoes. Qualquer das duas resolve o achado; a primeira tambem conserta o vies.

### 3. `menor` — o replay que produz as secoes 4 a 9 nao esta no repositorio nem na entrega, e a `outbox` podia te-lo recebido

A secao 2 declara que o replay foi *"escrito **fora** do repositorio, em diretorio de trabalho
temporario"*. Conferido: `ls research/tarefas/T-072/outbox/` devolve `propostas.md` e
`resultado.md`, e `grep -rln "as-of|as_of|replay" research/ferramentas/` nao devolve nada.
Todo numero novo da entrega — as sete series de `W`, o shuffle de 30 seeds, a varredura de
estados, o replay horario — vem de um programa que nao existe mais.

Registro como `menor` e nao mais, por dois motivos medidos: **(a)** reimplementei o metodo a
partir da prosa da secao 4 em ~40 linhas e reproduzi os 16 valores da tabela acima casa a
casa, entao a barreira e real mas baixa; **(b)** `instrucoes.md` item 6 proibiu o executor de
escrever qualquer arquivo do repositorio alem do `.js`, e ele obedeceu. O defeito e da
montagem, nao da execucao — e `OP-251` mede que o montador **pode** ampliar a allowlist da
outbox pelo front matter do manifesto, com precedente em `T-077`, que passou em
`validate-outbox` com `codigo/analise.js` e `tabelas/saida_analise.txt`.

**Menor conserto:** colar o fonte do replay num apendice de `outbox/resultado.md`, que a
`MANIFESTO.md` do bundle ja autoriza (`- resultado.md`). Nao exige experimento novo nem
alteracao de allowlist.

### 4. `menor` — o texto que o achado emite afirma sobre "quem passou pelo estado" o que a media nao sustenta

`retrospectiva.js:494` emite *"o que ela mede e que quem passou por '<estado>' nesta janela
esperou mais do que quem passou por ele na historia inteira"*. Com a janela de hoje, oito dos
14 que passaram esperaram `<= 0,1h`. A frase generaliza para a populacao uma media que a
populacao nao tem, e e a frase que o planejador ou o diretor vao ler ao decidir. Mesma familia
do achado 1, e por isso `menor` e nao bloqueante: o conserto do 1 conserta este.

**Menor conserto:** trocar a frase por uma que nomeie a estatistica — *"a media dos N
fechamentos desta janela e X h (mediana Y h, maior Z h)"*.

## Explicação rival

**Construida e nao excluida — e por isso o achado 1 e bloqueante.** A alternativa mais barata
que produz o disparo vivo de `r = 2,72` sem que a espera do fluxo tenha piorado: **seis
tarefas represadas desde 19/ago foram destravadas em lote na tarde de 24/ago**, quatro delas
tendo entrado no estado no mesmo segundo (`2026-08-19T12:10:00.155/.299/.335/.379`). Sob essa
explicacao a media de 53h nao mede espera recente: mede o **tamanho do represamento que
acabou de ser liberado**, e o alarme acende depois que o problema foi resolvido, nao enquanto
ele existe.

Ela e mais barata que a explicacao da entrega porque nao precisa de nenhuma degradacao de
fluxo — so de um evento de destravamento, que e observavel na propria cadeia — e porque
explica tambem por que os cinco instantes diarios de 20 a 23/ago ficaram **em silencio**: nao
houve destravamento em lote neles.

O que a distinguiria da explicacao da entrega: a distribuicao dentro da janela. Unimodal com
mediana proxima da media ⟹ espera piorou para quem passou. Bimodal com mediana em zero e uma
cauda de represadas ⟹ lote liberado. **Medida: mediana 0,05h contra media 53,0h, sem nenhum
valor entre 0,1h e 115,7h.** A explicacao rival vence nesta janela, e a entrega nao a mediu.

Nao afirmo que ela vence nos oito pontos de calibracao: la medi a mediana e ela acompanha a
media, entao ali a serie e taxa. O defeito e que o gatilho nao distingue os dois regimes.

## O que não caiu

1. **O instrumento.** Os 16 valores de `media_rec`/`n` da secao 6 e o instante de troca do
   gargalo da secao 9.1 (`2026-08-22T16:00Z`) reproduzem exatamente numa reimplementacao
   independente. O ground truth da secao 2 estava certo sobre o objeto certo.
2. **A recusa de `media_horas`.** A secao 3 mede, com numero, que a grandeza nomeada no
   objetivo dispara 6/8 detectando so o degrau de 12/ago, e recusa adota-la mesmo passando no
   criterio de morte. E o oposto de escolher a grandeza que faz a tarefa passar.
3. **A resposta ao criterio de morte.** 3 de 8 no alarme que foi ao ar, e o gargalo dos oito
   pontos e `criada`, cujo denominador tem 0,0% de intervalo aberto — o achado 2 nao a
   alcanca. Nem oito nem nenhum: **o criterio de morte nao disparou**, e o achado 1 nao muda
   isso, porque ataca a secao 8 e a propriedade da secao 4, nao a contagem dos oito.
4. **O pre-registro derrubado em publico.** A secao 5 declara que `W = 7d` estava errado, diz
   por que (cobre 50 a 61 das 71 passagens, e a cumulativa com outro nome), e declara `W = 2d`
   como **pos-hoc** em vez de apresenta-lo como previsto. A secao 11 recusa tratar o 1/8 do
   alarme pre-registrado como apoio a hipotese.
5. **O limite do controle.** A secao 7 declara sozinha que 30 realizacoes resolvem no maximo
   `p96,7` e que isso nao sustenta afirmacao a `p99`. Nao inflei nem desconto isso.
6. **As afirmacoes sobre o codigo.** Conferidas uma a uma: `sha256sum
   research/ferramentas/retrospectiva.js` → `b16cfaea1f...18bfa`, 40.150 B, identico ao
   declarado na secao 10; `git show --stat 44a50d7` → **70 insercoes, 6 delecoes**;
   `LIMIARES` tem `janelaRecenteDias: 2` (l. 69), `razaoEsperaRecente: 1.5` (l. 73),
   `passagensRecentesMin: 5` (l. 75); o achado novo esta em `severidade: "media"` (l. 493) e
   `EMITEM = new Set(["alta", "media"])` (l. 533), entao a consequencia que a secao 10 declara
   — a proxima `--emitir` abre oportunidade — e real e esta declarada.
7. **Pergunta 9 (afirmacao de ausencia sobre fonte externa).** Nao se aplica: a entrega nao
   faz afirmacao de ausencia sobre nenhum artigo ou fonte externa.
8. **Gate de tautologia (papel §3).** Nao se aplica: `media_recente_horas` nao e formula
   fechada sobre quantidade aritmetica, e nao ha variavel de escala em que testar polinomio.

## Menor conserto

Para o parecer deixar de ser `bloqueante`, **um** dos dois, e nenhum exige experimento novo:

1. **fechar o vao no gatilho** — acrescentar a condicao de forma ao `if` de
   `gargalo-espera-recente` (mediana da janela tambem acima do limiar, ou exclusao das
   passagens cuja entrada precede a janela em mais de `k·W`), e levar `n`, mediana e maximo ao
   texto emitido. Os `dt` ja passam pelo laco que acumula `recente_ms`; e guardar o vetor em
   vez da soma; **ou**
2. **rebaixar o escopo declarado** — retirar da secao 4 a propriedade 2 (complementaridade com
   `fila-parada`), reescrever a secao 8 como *"um disparo fora da amostra, cuja janela e um
   lote de destravamento e nao uma taxa"*, e baixar a severidade do achado para `baixa`, fora
   de `EMITEM`, ate que a condicao de forma exista. Isso mantem `gargalo-espera-recente` como
   registro impresso, como `gargalo-por-estado` de T-073, sem que ele abra oportunidade sobre
   um eco.

Os achados 2, 3 e 4 nao bloqueiam e seguem como estao: o 2 pede uma linha ou uma frase de
limitacao, o 3 pede um apendice, o 4 e absorvido pelo conserto do 1.

## Oportunidades

Abertas nesta rodada, a partir das secoes 9.1 e 9.4 da entrega, reconferidas por mim:

- **`OP-366`** (defeito, `conclusao-alem-da-amostra`, `papel_alvo: agente-cientifico`) —
  `vazao.gargalo` trocou de `criada` para `contexto_pendente` em `2026-08-22T16:00Z` e todo
  limiar chaveado nele foi calibrado sobre a serie do estado antigo, sem que nada registre a
  troca. Reproduzido por replay horario proprio;
- **`OP-367`** (registro, `papel_alvo: montador-contexto`) — o bundle, montado em 24/ago
  18:55 -0300, congela as projecoes de 12 a 19/ago e omite `retrospectiva-2026-08-20.md` e
  `-21.md`, que existiam no disco, sem nenhuma linha em Exclusoes nem em Referencias nao
  resolvidas.

Nao abertas, e por que:

- **`OP-368`** foi aberta por mim e **recusada por mim no mesmo turno**, por duplicata
  semantica de **`OP-215`**, que ja mede — com a mesma causa na mesma linha de `propor.js` —
  que `--aceitar` corta antes do despacho por canal e grava `nao selecionada pelo revisor` no
  que o critico aceitou e encaminhou. Erro meu: criei antes de buscar. A reproducao de hoje
  fica registrada no corpo de `OP-368` como terceiro caso medido, e o achado vivo e `OP-215`;
- a proposta 5 de `PROP-T-072` (reproducao de `OP-179`) **nao virou oportunidade nova**, por
  pedido explicito da propria proposta: ela e anexo a `OP-179`, que esta aberta.

## Decisão sobre as propostas do executor (papel §12)

`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-072 --ator agente-3 --aceitar 1,2`:

| # | canal | decisao | motivo |
|--:|---|---|---|
| 1 | tarefa | **aceita** → `T-105` | tem morte falseavel; nasce da secao 9.2, que mede quatro estados cruzando o limiar e um reportado |
| 2 | tarefa | **aceita** → `T-106` | tem morte falseavel, inclusive a saida "amostra pequena demais"; nasce da secao 12 item 1, que a propria entrega nomeia como sua limitacao principal |
| 3 | oportunidade | **aceita**, encaminhada → `OP-366` | achado de processo, fora da fila de tarefas |
| 4 | oportunidade | **aceita**, encaminhada → `OP-367` | achado de montagem, fora da fila de tarefas |
| 5 | oportunidade | **aceita**, encaminhada → anexo a `OP-179` | a propria proposta pede anexo em vez de duplicata |

**O rodape de `propostas.md` contradiz esta tabela** e diz `nao selecionada pelo revisor` nas
tres ultimas. Nao foi recusa de merito: e o defeito que `OP-215` mede, reproduzido aqui pela
terceira vez. Esta tabela e o registro correto da decisao.

Registro tambem, sem abrir duplicata, que `OP-212` ja mede o carimbo de
`classe: pesquisa` / `prioridade: 3` em toda tarefa criada por `confirmar`: `T-105` e `T-106`
declaram **classe pretendida `plataforma`** no corpo da proposta e nasceram com `pesquisa`.
Quem reordenar a fila tem a classe pretendida escrita em
`research/tarefas/T-072/outbox/propostas.md`.

## research/tarefas/T-114/outbox/resultado.md

---
id: RES-T-114
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-114
bundle_id: bundle:692615e6-1657-49a7-b241-3315ba7a5745
---

# RES-T-114 — medir se C2 chega a mudar a SELECAO de Q fora das duas grades em que ja foi medido que nao muda

## 0. Aceite do bundle (papel, secao 1)

Conferido antes de tocar em dado, por comando, e cada linha abaixo nomeia o comando que a
produziu (`AGENTS.md` 2.10, repetido no fim das Instrucoes).

- **digest das 12 fontes congeladas.** `find bundle/arquivos -type f -exec sha256sum {} \;`
  devolve os 12 `sha256` da tabela "Fontes incorporadas" de `prova-contexto.md`, casa a casa,
  sem divergencia. `sha256sum bundle/contexto.md` devolve
  `a51599e11ba4f70ef2000a84a6bd24bcaf90585f12372d963875c6bada884165`, igual ao
  `contexto_sha256` do front matter de `prova-contexto.md`; `sha256sum bundle/tarefa.md`
  devolve `b2e2e4801db5ba9e7396534658c3431f3b5657f29e971fa3f0c57d42d9c1539f`, igual ao
  `tarefa_sha256`;
- **divergencia declarada e nao silenciada.** `sha256sum bundle/papel.md` devolve
  `cadb4cfb54409f69cbbb0c2641b8cc8304f838db238cbcb7733ba600399d20e3`, 17.464 B, que **nao** e
  o `3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403` / 16.920 B da entidade
  `research.papel.agente-cientifico.v1`. A copia congelada em
  `bundle/arquivos/research/governanca/papeis/agente-cientifico.md` **casa** com `3e7aa07`; a
  diferenca e o cabecalho de bundle que a ferramenta de montagem acrescenta a `papel.md`. Nao
  e deriva de conteudo, mas `prova-contexto.md` nao publica hash de `papel.md`, entao registro
  o valor aqui em vez de deixa-lo sem lastro;
- **cadeia congelada, a unica entrada do replay.** Extraida do bloco de codigo `csv` de "Dados
  transcritos 2" das Instrucoes por um `awk` que abre no delimitador `csv` e fecha no
  delimitador seguinte. `wc -l` = **1.296**, `wc -c` = **57.505**,
  `cut -d, -f1 | sort -u | wc -l` = **114**, `sha256sum` =
  **`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`** — identico ao
  declarado nas Instrucoes e em `prova-contexto.md`. Primeira linha
  `T-001,2026-08-11T20:57:50.063Z,`; ultima `T-114,2026-08-26T14:05:36.457Z,montando_contexto`.
  A copia usada esta em `outbox/tabelas/cadeia_congelada.csv`, para que a entrega carregue a
  propria entrada e o proximo nao tenha de reextrai-la das Instrucoes;
- **nao-truncamento.** `grep -c SENTINELA-T-114-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1;
- **objetivo unico, criterio de morte presente, outbox declarada.** `bundle/tarefa.md` tem um
  objetivo; o criterio de morte esta no front matter e no corpo; `bundle/outbox/MANIFESTO.md`
  declara `resultado.md`, `propostas.md`, `codigo/*.js`, `tabelas/*.txt`, `*.csv`, `*.json`;
- **conflito bloqueante aberto contra T-114:** nenhum. Os dois bloqueantes que as Instrucoes
  ponto 5 declaram (`RC-T-106` e `RC-T-072`) sao contra ancestrais. O custo disso esta na
  secao 1.7, antes de qualquer numero, e nao enterrado nas limitacoes.

**Aceito.** Nenhum motivo de recusa do papel secao 1 se aplica.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

O bundle ja fixou as **grades** (25), os **controles** (N0, N1) e o **ground truth**. O que
esta abaixo e o que sobrou para mim, e nada abaixo desta linha foi escrito depois de eu ver
qualquer valor derivado da cadeia.

### 1.1 Hipotese (papel, secao 2)

**Se** existir alguma grade de instantes fora do conjunto definidor em que a serie
`s(W,t) = media_recente_horas` do estado `vazao.gargalo` tenha razao interquartil maxima num
`W` **grande**, **entao** o argmax de `Q` cai acima do corte de `C2` e `C2` exerce selecao,
**porque** `C2` corta sempre um sufixo dos `W` (a cobertura e nao-decrescente em `W` —
`RES-T-113` secao 1.2, propriedade 2) e so pode se exercer sobre o argmax se o argmax estiver
nessa cauda.

### 1.2 Predicao

- **P1.** Em nenhuma das 25 grades o argmax de `Q` cai acima do corte de `C2`. Predigo o
  disparo do criterio de morte, e predigo-o porque a explicacao rival de `RC-T-113` achado 2 —
  duas monotonias em sentidos opostos sobre o mesmo eixo — nao precisa de nada empirico para
  produzir esse resultado;
- **P2.** O corte de `C2` fica em `W = 5d` (indice 5 dos 7) na maioria das grades, porque a
  cobertura mediana ja publicada da primaria e da secundaria poe a fronteira entre `5`
  (`0,450`) e `7` (`0,554`), e as grades novas vivem no mesmo regime de fila;
- **P3.** `W = 0,5d` sera admitido por `C2` por vacuidade (`n = 0` em parte dos instantes,
  cobertura mediana baixa por ausencia e nao por parcimonia) em pelo menos uma grade nova,
  repetindo `OP-450`;
- **P4, contra mim.** Sob o modelo nulo N1 o argmax tambem quase nunca cai acima do corte, e
  entao o resultado de P1 nao tem poder nenhum. Predigo `theta` medio abaixo de `0,10`, isto e,
  predigo que a minha propria medicao principal nao decide nada — e reporto isso mesmo se P1 se
  confirmar.

### 1.3 Definicao operacional de "o argmax e admissivel por `C2`", e do segundo colocado

Fixada agora, com a regra de desempate ja publicada, e nao inventada:

1. **Ordenacao de `Q`.** Sobre os **sete** `W` da grade `0,5 < 1 < 2 < 3 < 5 < 7 < 10`,
   decrescente em `Q`. **Empate em `Q` resolve pelo `W` MENOR** (`RES-T-113` secao 4, herdado
   de `C3` em `RES-T-106` secao 1.4). Igualdade de empate por igualdade exata de ponto
   flutuante, sem tolerancia — declaro a ausencia de tolerancia agora em vez de escolher uma
   depois de ver um empate quase-empate;
2. **argmax** = o primeiro dessa ordenacao. **Segundo colocado** = o segundo dessa ordenacao.
   Os dois sao tomados sobre os **sete**, e nao sobre os sobreviventes: e a ordem completa que
   `C2` filtraria;
3. **`Q(W)`** = `P75 / P25` da serie `s(W,t)` sobre os instantes com `n(W,t) >= 1`, com `P25` e
   `P75` por interpolacao linear tipo 7 exatamente como `RES-T-107` secao 1.3 a escreve:
   ordenados `s_(1) <= ... <= s_(m)`, `h = (m-1)p`, quantil
   `= s_(floor(h)+1) + (h - floor(h)) * (s_(floor(h)+2) - s_(floor(h)+1))`;
4. **`C2` admite `W`** sse `mediana_t [n(W,t) / passagens(W,t)] <= 0,50` (`RES-T-106` secao
   1.4), com a mediana tomada sobre **todos** os instantes da grade, inclusive os de `n = 0` —
   e assim que sai `0,000` para `W = 0,5d` na grade primaria publicada, e adotar outro
   denominador quebraria o ground truth obrigatorio;
5. **corte de `C2`** = o maior `W` admissivel. Pela propriedade 2 de `RES-T-113` secao 1.2 o
   conjunto admissivel e um prefixo, mas **isso e verificado em cada grade e nao suposto** — e
   o que N0 mede.

### 1.4 Os casos de borda, declarados antes de olhar

- **`m = 0` (`n = 0` em todos os instantes).** `Q(W)` nao existe. O `W` fica **fora** da
  ordenacao e nao pode ser argmax nem segundo. Reportado na tabela como `—`;
- **`m >= 1` e `P25 = 0`.** `Q` = infinito. Reporto o valor literalmente, o `W` **permanece
  elegivel** a argmax, e marco como anomalia (papel, secao 7). Escolho a regra que **nao** me
  protege: `0,5d` e o menor `W`, esta sempre dentro do prefixo admissivel, e portanto um
  infinito ali empurra o veredito PARA o disparo do criterio de morte;
- **guarda de `RES-T-106` secao 1.4 (`m < 3` implica `W` inadmissivel).** Ela e parte do
  criterio `C` publicado, mas o criterio de morte de T-114 nomeia **`C2`** e so ele. Reporto as
  **duas** leituras em cada grade: **(a)** admissibilidade por `C2` puro — **GOVERNANTE**,
  porque e o que o criterio de morte enuncia; **(b)** `C2` mais a guarda. Se as duas
  divergirem, a divergencia vai dita, nao escolhida;
- **`C2` reprova TODOS os sete `W` de alguma grade.** Literalmente o argmax nao seria
  admissivel e o criterio de morte nao dispararia. Declaro agora que isso **nao** conta como
  evidencia de que `C2` exerce selecao: e o caso degenerado em que `C2` nao deixa nada para
  selecionar. Reporto o veredito **literal** e o veredito **nao-degenerado** (grades sem
  admissivel algum excluidas da contagem), e o **nao-degenerado GOVERNA** — a leitura que nao
  salva a tarefa, pela regra conservadora do papel secao 0.2 e pela licao de `R-08`;
- **a guarda reprova o argmax.** Reporto o `W` e o `m` que a disparou; a leitura (a) segue
  governando o veredito e a leitura (b) aparece ao lado.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** existe **pelo menos uma** das 25 grades, nao-degenerada, em que o argmax de `Q`
  sobre os sete `W` e um `W` que `C2` reprova. Uma so basta, e ela tem de vir nomeada com a
  grade, o `W`, o `Q` e a cobertura mediana que o reprovou;
- **Criterio de morte, integral de `tarefa.md`:** *"se em todas as grades medidas o argmax de
  `Q` sobre os sete `W` for admissivel por `C2`, e o segundo colocado tambem, entao `C2` nunca
  se exerce sobre a selecao no regime observado e a tarefa **falha** por medir um filtro que
  nunca filtra o que importa"*. "Todas as grades medidas" = as 25 pre-registradas no bundle e
  nenhuma outra. Se disparar, registro `falhou`, **nao** acrescento grade, **nao** troco de
  leitura para escapar, e **nao** tiro a conclusao de arquitetura que o proprio enunciado
  oferece — ela e de outro papel (Instrucoes, secao "SE O CRITERIO DE MORTE DISPARAR");
- **Rigor pretendido:** R2. Nao pode passar de R2: e replay determinista sobre uma unica
  realizacao da fila, sem replica independente do processo gerador.

### 1.6 N1 — o poder, declarado antes de rodar

- **Permutacao:** dentro de cada instante `t`, os **sete** valores `s(W,t)` sao embaralhados
  ENTRE os `W`, inclusive os ausentes (`n = 0` implica `s` nulo), o que preserva exatamente a
  marginal por instante e destroi so a associacao entre `W` e a grandeza. `n(W,t)`,
  `passagens(W,t)` e portanto `C2` **nao** sao permutados: e a estrutura de `C2` que esta sob
  teste (Instrucoes, N1);
- **`theta`** = fracao de seeds em que o argmax de `Q` cai num `W` que `C2` reprova;
- **Poder suficiente, declarado agora: `theta >= 0,10`.** Abaixo disso o teste nao tem poder, e
  "nunca cai acima do corte" no dado real nao e evidencia de nada — e a classificacao tem de
  dizer isso;
- **Seeds: 200 por grade**, acima do piso de 20 do papel secao 4. O limiar `0,10` e central e
  nao exige p99, entao o piso ja bastaria; uso 200 para que o erro binomial de `theta` por
  grade fique perto de `0,02` e nao domine a leitura. Gerador determinista `mulberry32`, seeds
  `1..200`, embaralhamento Fisher-Yates, tudo declarado antes de rodar para que a permutacao
  seja reproduzivel byte a byte;
- **Reporte:** `theta` medio `+/- sigma`, min e max sobre as 25 grades, mais o `theta` de cada
  grade.

### 1.7 Contaminacao do pre-registro, declarada e nao escondida

- As grades, os controles e o ground truth **nao** sao meus: vieram do bundle, montado por
  `agente-1`. Eu nao os escolhi e nao posso te-los escolhido vendo resultado — mas tambem nao
  reivindico o credito de te-los pre-registrado;
- Eu **ja vi**, antes de escrever isto, os numeros publicados das tres grades ja medidas
  (primaria, oito pontos, secundaria), porque eles estao no bundle como ground truth
  obrigatorio. Isso torna P1 e P2 **informadas**, nao cegas, e eu as escrevo como informadas;
- `RC-T-113` achado 2 me deu a explicacao rival **antes** de eu medir. Ela e a razao de P1
  predizer o disparo. Uma predicao que acerta porque ja conhecia a explicacao rival nao e
  evidencia a favor de nada, e digo isso agora e nao depois;
- **duas fontes deste bundle estao sob parecer `bloqueante` aberto** (`RC-T-106` contra
  `RES-T-106`, `RC-T-072` contra `RES-T-072`) e duas sob `maior` aberto (`RC-T-113`,
  `RC-T-107`). `C2` e o limiar `0,50` vem de `RES-T-106` secao 1.4, isto e, de uma entrega cujo
  veredito esta sob bloqueante. O custo: se `RC-T-106` derrubar `RES-T-106`, o objeto que T-114
  mede muda de definicao e este resultado inteiro cai junto. Declaro a dependencia; nao a
  resolvo, porque resolver parecer alheio nao e desta tarefa.

### 1.8 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, conferida por mim depois de escreve-la — a
licao de `RC-T-107` achado 3, cuja receita de congelamento nao reproduzia o proprio hash:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-114 -->$/p' research/tarefas/T-114/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.9, **abaixo** da sentinela e portanto fora da regiao
hasheada. Isso e deliberado: um hash impresso dentro da propria regiao que ele autentica nao
pode ser reproduzido por receita nenhuma, que e a forma exata do defeito de `RC-T-107`
achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-114 -->

### 1.9 Valor do congelamento

`sha256` do pre-registro (tudo acima da sentinela, sentinela inclusive), pela receita da secao
1.8: **`19ef4fd26e533f008bfe3adb123f5857af679318ca76239e432f8d4ddce1aa63`**.

Conferi a receita **depois** de escreve-la e **antes** de escrever o programa: naquele momento o
arquivo terminava na sentinela e `sha256sum` do arquivo inteiro devolvia o mesmo valor
(12.712 B). Como tudo o que vem abaixo esta apos a sentinela, o `sed` continua recortando
exatamente aqueles bytes.

## 2. Instrumento e ground truth (papel, secao 3)

Programa: `outbox/codigo/medir-c2-selecao.js`, `sha256`
`1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452`, 21.352 B. Saida bruta
integral: `outbox/tabelas/medicao.txt`, `sha256`
`22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964`, 36.708 B. Entrada:
`outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`. Comando unico, rodado da
pasta da tarefa:

```
node outbox/codigo/medir-c2-selecao.js > outbox/tabelas/medicao.txt
```

`vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao **copia verbatim** dos "Dados transcritos 1".
`carregarCadeias`, `grade` e `main` de `replay.js` **nao** foram copiados: eles varrem
`research/tarefas/` vivo, que e leitura fora do bundle (Instrucoes, ponto 3). O programa
reextrai a cadeia do bloco `csv` das proprias Instrucoes e **aborta** se o `sha256` divergir de
`af09e376...`; nao abortou. Ele nao grava arquivo nenhum: escreve em `stdout`, e o
redirecionamento e meu. `research/ferramentas/retrospectiva.js` **nao** foi executado
(Instrucoes, ponto 3); entrou so como leitura, e e de la que vem o significado de
`media_recente_horas`, `passagens` e `vazao.gargalo`.

### 2.1 Ground truth — 68 de 68 celulas identicas

Reproduzido a partir da cadeia congelada e de mais nada, contra a grade primaria publicada:

| W (d) | `n` por instante (obtido = publicado) | cob. mediana | `A(W)` | `Q(W)` | `m` |
|--:|---|--:|--:|--:|--:|
| 0,5 * | 6/6/0/0/0 | 0,000 | 3,2 | 1,71 | 2 |
| 1 | 9/14/6/0/0 | 0,059 | 2,7 | 1,74 | 3 |
| 2 | 18/23/20/6/0 | 0,198 | 8,2 | 3,75 | 4 |
| 3 | 28/32/29/21/6 | 0,287 | 9,1 | 3,13 | 5 |
| 5 | 36/47/48/44/36 | 0,450 | 1,8 | 1,07 | 5 |
| 7 | 56/69/56/54/50 | 0,554 | 2,0 | 1,60 | 5 |
| 10 | 77/91/88/77/76 | 0,871 | 2,5 | 2,15 | 5 |

Sequencia de estados obtida: `criada / criada / criada / contexto_pendente / contexto_pendente`,
igual a publicada. **Celulas conferidas: 68. Iguais: 68. Divergentes: 0.** As 68 sao 5 estados
mais 35 valores de `n`, 7 coberturas medianas, 7 `A(W)`, 7 `Q(W)` e 7 `m`; a contagem sai do
programa, secao 0 da saida bruta.

As Instrucoes declaram que a montagem ja rodou esta verificacao e que ela passa, entao **isto
nao e corroboracao independente** — e a condicao de o resto valer, e nao evidencia a favor de
nada. Digo assim porque a propria montagem mandou dizer.

### 2.2 As grades, conferidas em codigo contra o conjunto definidor

25 grades: `G1` (6 instantes), `G2` (5), `G3` (26), `S1..S22` (5 cada). O programa testa cada
instante das 25 contra o conjunto definidor reconstruido em codigo — os 5 da grade primaria mais
os 21 da secundaria, 21 distintos porque `2026-08-20T12:00Z` a `2026-08-24T12:00Z` pertencem as
duas: **colisoes = NENHUMA**. `G2` esta contido em `G3`, como as Instrucoes ja declaravam;
repito aqui em vez de apresentar as duas como independentes.

Os oito pontos de `RES-T-047` secao 4 nao entram nessa conferencia automatica porque nao sao
instantes de uma rede de 6 h, e nenhuma das 25 os toca por construcao: todas vivem na rede
`03/09/15/21` a partir de `2026-08-20` ou em `2026-08-25`/`2026-08-26`, e os oito pontos vao de
12 a 19/ago. Declaro que essa parte da conferencia e **por argumento** e nao por codigo.

## 3. O resultado — as 25 grades

Colunas: argmax de `Q` sobre os sete `W`; segundo colocado; corte de `C2` (maior `W`
admissivel); admissibilidade do argmax pela leitura **(a)** `C2` puro (GOVERNANTE) e **(b)**
`C2` mais a guarda; `theta` do modelo nulo N1.

| grade | argmax | 2o | corte `C2` | argmax adm. (a) | 2o adm. (a) | argmax adm. (b) | `theta` N1 |
|---|--:|--:|--:|:-:|:-:|:-:|--:|
| G1 | 0,5 * | 1 | 5 | SIM | SIM | SIM | 0,245 |
| G2 | 3 | 2 | 5 | SIM | SIM | SIM | 0,280 |
| G3 | 1 | 2 | 5 | SIM | SIM | SIM | 0,320 |
| S1 | 0,5 * | 2 | 3 | SIM | SIM | SIM | 0,375 |
| S2 | 2 | 3 | 3 | SIM | SIM | SIM | 0,370 |
| S3 | 3 | 2 | 3 | SIM | SIM | SIM | 0,380 |
| S4 | 3 | 0,5 * | 3 | SIM | SIM | SIM | 0,400 |
| S5 | 0,5 * | 3 | 3 | SIM | SIM | SIM | 0,380 |
| S6 | 0,5 * | 3 | 5 | SIM | SIM | SIM | 0,265 |
| S7 | 0,5 * | 1 | 5 | SIM | SIM | SIM | 0,245 |
| S8 | 1 | 3 | 5 | SIM | SIM | SIM | 0,290 |
| S9 | 3 | 2 | 5 | SIM | SIM | SIM | 0,285 |
| S10 | 3 | 2 | 7 | SIM | SIM | SIM | 0,155 |
| S11 | 2 | 1 | 7 | SIM | SIM | SIM | 0,140 |
| S12 | 2 | 3 | 7 | SIM | SIM | SIM | 0,120 |
| S13 | 2 | 3 | 7 | SIM | SIM | SIM | 0,110 |
| S14 | 2 | 3 | 7 | SIM | SIM | SIM | 0,160 |
| S15 | 3 | 5 | 7 | SIM | SIM | SIM | 0,130 |
| S16 | 2 | 3 | 7 | SIM | SIM | **NAO** | 0,155 |
| S17 | 3 | **10** | 7 | SIM | **NAO** | SIM | 0,165 |
| S18 | 3 | **10** | 7 | SIM | **NAO** | SIM | 0,170 |
| **S19** | **10** | **7** | 5 | **NAO** | **NAO** | **NAO** | 0,270 |
| **S20** | **10** | **7** | 5 | **NAO** | **NAO** | **NAO** | 0,280 |
| S21 | 0,5 * | 5 | 5 | SIM | SIM | SIM | 0,280 |
| S22 | 0,5 * | 1 | 5 | SIM | SIM | SIM | 0,205 |

`*` marca `W = 0,5d` em toda tabela em que ele aparece (`RC-T-106` achado 3).

**Grades degeneradas (`C2` nao admite nenhum `W`): 0.** O caso de borda que o pre-registro 1.4
previu nao ocorreu, e por isso o veredito literal e o nao-degenerado coincidem.

### 3.1 O criterio de morte NAO dispara

Ele exige que **em todas** as grades o argmax **e** o segundo sejam admissiveis por `C2`.

- argmax inadmissivel por `C2`: **`S19` e `S20`** — 2 das 25;
- segundo inadmissivel por `C2`: **`S17`, `S18`, `S19`, `S20`** — 4 das 25;
- argmax inadmissivel sob a leitura (b), `C2` mais a guarda: `S16`, `S19`, `S20` — 3 das 25.

**Veredito literal (25 grades): NAO DISPARA. Veredito nao-degenerado (GOVERNANTE): NAO
DISPARA.** As duas leituras concordam, e a leitura que eu havia declarado como a que me
prejudica nao chegou a ter efeito, porque nenhuma grade foi degenerada.

Minha predicao **P1 foi falseada** — predisse que em nenhuma das 25 o argmax cairia acima do
corte, e ele caiu em duas.

### 3.2 A grade que sustenta o criterio de sucesso, nomeada com numero

O criterio de sucesso da secao 1.5 pede **uma** grade nao-degenerada em que o argmax de `Q` seja
um `W` que `C2` reprova, nomeada com grade, `W`, `Q` e cobertura.

**`S19`** — instantes `2026-08-24T15:00Z`, `2026-08-24T21:00Z`, `2026-08-25T03:00Z`,
`2026-08-25T09:00Z`, `2026-08-25T15:00Z`; gargalo `contexto_pendente` nos cinco:

| W (d) | `n` por instante | `s = media_recente_horas` | `m` | cob. mediana | `C2` | `Q` | `A` |
|--:|---|---|--:|--:|:-:|--:|--:|
| 0,5 * | 0/13/17/30/26 | —/48,2/50,5/44,2/42 | 4 | 0,133 | ok [vacuo] | 1,12 | 1,2 |
| 1 | 0/13/17/43/43 | —/48,2/50,5/45,4/45,4 | 4 | 0,133 | ok [vacuo] | 1,07 | 1,1 |
| 2 | 0/13/17/43/43 | —/48,2/50,5/45,4/45,4 | 4 | 0,133 | ok [vacuo] | 1,07 | 1,1 |
| 3 | 4/16/17/43/43 | 0,1/39,2/50,5/45,4/45,4 | 5 | 0,133 | ok | 1,16 | 505 |
| 5 | 35/46/45/64/61 | 12,4/22,5/26,4/33,8/34,6 | 5 | 0,368 | ok | 1,50 | 2,8 |
| 7 | 50/63/64/88/86 | 11/18,7/22/28,4/29,1 | 5 | 0,504 | **reprova** | 1,52 | 2,6 |
| 10 | 75/86/79/100/100 | 7,4/13,7/17,8/25/25 | 5 | 0,688 | **reprova** | **1,82** | 3,4 |

Ordem de `Q`: `10 > 7 > 5 > 3 > 0,5 > 1 > 2`. **argmax = `10d`, `Q(10d) = 1,82`, cobertura
mediana `0,688`, acima do limiar `0,50`: `C2` reprova.** Segundo = `7d`, cobertura mediana
`0,504`: tambem reprovado. Corte de `C2` = `5d`, indice 5 de 7, **a esquerda** do argmax
(indice 7). Sem `C2`, `C3` selecionaria `10d`; com `C2`, o selecionado passa a ser `5d`.
**`C2` mudou a selecao.**

**`S20`** — instantes `2026-08-24T21:00Z` a `2026-08-25T21:00Z` — repete a forma: argmax `10d`
com `Q = 1,40` e cobertura `0,688`; segundo `7d` com `Q = 1,32` e cobertura `0,542`; corte em
`5d`.

### 3.3 O que essas duas grades NAO sao

- **Nao sao dois achados.** `S19` e `S20` compartilham **4 dos 5 instantes** (`S19` sao os
  indices 19 a 23 de `G3`; `S20`, 20 a 24). Somando `S17` e `S18`, que tem o SEGUNDO
  inadmissivel, as quatro janelas cobrem os indices 17 a 24 de `G3`, isto e, os oito instantes
  contiguos de `2026-08-24T03:00Z` a `2026-08-25T21:00Z`. **E um episodio, nao quatro
  medicoes.** Reporto a familia como as Instrucoes exigem: janelas DISTINTAS com argmax
  inadmissivel = 2; episodios distintos = **1**;
- **Nao sobrevivem a mudanca de escala.** `G3` contem todos os oito instantes do episodio, e o
  argmax de `G3` e `1d`, admissivel, com corte em `5d`. O efeito existe na janela de 5
  instantes e desaparece na de 26. E limitacao real, nao detalhe: a cardinalidade 5 foi
  escolhida por comparabilidade com a grade primaria, nao porque seja a escala certa;
- **Nao sao margem larga.** Em `S19` o argmax vence o segundo por `1,82` contra `1,52` (razao
  `1,197`) e o terceiro por `1,82` contra `1,50` (razao `1,213`); em `S20`, por `1,40` contra
  `1,32` (razao `1,061`). Para comparacao, na grade primaria publicada o argmax vence o segundo
  por `3,75` contra `3,13` (razao `1,198`) — mesma ordem de razao. Mas os `Q` de `S19` e `S20`
  vivem todos entre `1,00` e `1,82`: quase nao ha dispersao a ordenar, porque a serie `s` esta
  quase plana em todo `W`.

## 4. N0 — o controle de estrutura, dedutivo

| medida | resultado |
|---|---|
| conjunto admissivel e prefixo dos `W` ordenados | **25 de 25** |
| cobertura nao-decrescente em `W`, instante a instante | **25 de 25**, em todos os instantes |
| cobertura mediana nao-decrescente em `W` | **25 de 25** |
| corte de `C2` a direita do argmax (por indice) | **23 de 25** — falha exatamente em `S19` e `S20` |

A monotonia da cobertura em `W` foi **verificada** e nao suposta, como as Instrucoes exigem: vale
em todas as celulas de todas as grades, e portanto a propriedade 2 de `RES-T-113` secao 1.2 se
sustenta no dado novo.

**E isto e o que decide a leitura do resultado.** `RC-T-113` achado 2 diz que `L3 = identica`
sai de duas monotonias em sentidos opostos: `C2` corta um sufixo, e `Q` tem argmax em `W`
pequeno. A primeira metade continua verdadeira em 25 de 25. A segunda — argmax em `W` pequeno —
**falha em 2 de 25**, e e so por isso que existe resultado. O achado desta tarefa nao e que a
explicacao rival esteja errada; e que ela **nao e uma necessidade**, porque a segunda monotonia
nao e monotonia nenhuma, e sim uma regularidade empirica que quebra.

## 5. N1 — o modelo nulo, e o poder

Permutacao dos sete `s(W,t)` entre os `W` dentro de cada instante, com `n`, `passagens` e
portanto `C2` mantidos reais; 200 seeds por grade, `mulberry32`, seeds `1..200`, Fisher-Yates.

- **`theta` medio = `0,2470`; `sigma` = `0,0899`; min = `0,110` (`S13`); max = `0,400`
  (`S4`)**, sobre as 25 grades;
- limiar de poder pre-registrado: `theta >= 0,100`. **Atingido** — e atingido em todas as 25
  grades individualmente, ja que o minimo e `0,110`.

O teste tem poder: sob o nulo o argmax cai acima do corte em cerca de um quarto das
realizacoes, logo "nao cair" no dado real seria informativo. **Mas a leitura que esse poder
autoriza e a oposta da que parece.** A fracao observada no dado real e `2/25 = 0,080` para o
argmax e `4/25 = 0,160` para o segundo; a esperada sob o nulo e `0,247`. O dado real poe o
argmax acima do corte **menos** vezes do que o acaso poria.

Isto e, a associacao real entre `W` e a grandeza `s` empurra o argmax para `W` pequeno **mais**
do que o embaralhamento — que e exatamente a segunda metade de `RC-T-113` achado 2, agora medida
contra um nulo em vez de suposta. Minha predicao **P4 foi falseada** (predisse `theta < 0,10`,
medi `0,247`), e o falseamento **fortalece** a explicacao rival em vez de enfraquece-la. Registro
assim, e nao ao contrario.

**Advertencia sobre `2/25`.** As 25 grades **nao** sao independentes: 22 sao janelas deslizantes
com 4 de 5 instantes em comum com as vizinhas, e `G2` esta contido em `G3`. `2/25` **nao e uma
taxa** e nao pode ser comparado a `0,247` como se fosse proporcao amostral. A comparacao acima e
indicativa, nao um teste; nao computo `p`-valor, porque nao existe denominador honesto aqui.

## 6. Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir, como as Instrucoes exigem. O unico controle estocastico e N1, e ele
e de permutacao de rotulo, nao de dependencia.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 `C2` admite janela literalmente vazia — `OP-450` reproduzida e agravada

Em **19 das 25 grades** existe ao menos um `W` que `C2` admite tendo `n = 0` em algum instante.
O caso extremo e `S15` (`2026-08-23T15:00Z` a `2026-08-24T15:00Z`): `W = 0,5d` e `W = 1d` tem
`n = 0` nos **cinco** instantes, cobertura mediana `0,000`, e `C2` os **admite**. Com `m = 0`,
`Q` nao existe e o pre-registro 1.4 os tira da ordenacao — mas foi o **meu pre-registro** que os
tirou, nao `C2`. `C2` deu nota maxima a duas janelas sem um unico dado.

Isso e mais forte do que `OP-450` mede: la o caso era `n = 0` em 3 de 5 instantes; aqui e 5 de 5.
**Nao proponho o conserto** (um `C2` de duas caudas), porque as Instrucoes o proibem
explicitamente e `OP-450` ja esta na fila.

### 7.2 O argmax positivo esta a menos de um decimo do quarto colocado

Em `S19` os sete `Q` sao `1,82 / 1,52 / 1,50 / 1,16 / 1,12 / 1,07 / 1,07`; em `S20`,
`1,40 / 1,32 / 1,31 / 1,12 / 1,06 / 1,06 / 1,00`. Em `S20`, `W = 1` e `W = 2` tem `Q` identico a
`1,06` e sao separados so pelo desempate. O resultado da secao 3.2 e real pela definicao
pre-registrada, mas a distancia entre "o argmax e inadmissivel" e "o argmax e `5d` e
admissivel" e da ordem de `0,3` em `Q` num intervalo total de `0,8`.

**O teste que distingue bug de fenomeno:** perturbar `s` na ordem do proprio arredondamento de
`horas` (`0,05 h`) e ver se o argmax de `S19` e `S20` sobrevive. **Nao fiz esse teste** — ele nao
esta pre-registrado, e acrescenta-lo agora seria escolher instrumento depois de ver resultado.
Registro como o teste que falta, e nao como teste feito.

### 7.3 `A(W)` explode onde `Q` nao se move — a candidata funcionando como projetada

Em `S17`, `S18` e `S19`, `A(3d) = 505` enquanto `Q(3d)` vale `5,30`, `4,78` e `1,16`. O `505`
sai inteiro de um unico minimo, `s = 0,1 h`, no instante `2026-08-24T15:00Z`. Em `S16`,
`A(2d) = 482` com `m = 2`. E a insensibilidade ao minimo que `RES-T-107` secao 1.3 anunciou,
observada num regime novo — e reporto como observacao, nao como confirmacao: `Q` foi construida
com essa propriedade **por definicao**, entao ve-la nao acrescenta evidencia sobre `Q`.

### 7.4 `Q` nunca foi infinito

`P25 = 0` nao ocorreu em nenhuma das 25 grades nem em nenhuma das 5.000 permutacoes de N1. O
caso de borda do pre-registro 1.4 ficou sem uso, e digo isso para que ninguem o leia como se
tivesse sido exercido.

### 7.5 O episodio positivo coincide com uma inundacao da fila

Nos oito instantes de `2026-08-24T03:00Z` a `2026-08-25T21:00Z`, `s(3d,t)` vai de `0,1 h` a
`50,5 h` e `n(10d,t)` vai de 75 a 100. E um surto, nao um regime estacionario. **O que
distinguiria bug de fenomeno:** o mesmo surto deveria produzir o mesmo efeito em outro periodo
de inundacao da fila — e o dado congelado tem exatamente um. Nao ha como distinguir aqui, e essa
e a limitacao 1 da secao 10.

## 8. O que a medicao NAO autoriza a concluir

- **Nao autoriza dizer que `C2` precisa continuar existindo separado.** Mede que existe um
  episodio, num regime de surto, numa escala de 5 instantes, em que `C2` mudaria a selecao de
  `10d` para `5d`. Se essa mudanca e desejavel e decisao de arquitetura, e ela e de outro papel;
- **Nao autoriza a conclusao que o proprio criterio de morte oferece** — embutir a
  admissibilidade em `Q` —, porque o criterio nao disparou; e mesmo se tivesse disparado, as
  Instrucoes proibem tirar essa conclusao aqui;
- **Nao e evidencia contra a explicacao estrutural de `RC-T-113` achado 2.** `R-13`, retratado
  em 06/jun, mede que uma formula sobreviveu a cinco predicoes cegas fora da amostra com erro
  zero e ainda assim era identidade formal vazia: *"nenhum controle estatistico pega erro
  semantico"*. T-114 e inteiramente um argumento fora da amostra. O que ela mostra e mais
  modesto e mais util: a explicacao rival tem uma metade **dedutiva** (`C2` corta sufixo — 25 de
  25) e uma metade **empirica** (argmax em `W` pequeno — falha em 2 de 25). Separar as duas e o
  resultado; refutar a explicacao nao e;
- **Nao autoriza tratar `2/25` como taxa** (secao 5), nem `S19` e `S20` como dois casos
  independentes (secao 3.3);
- **`C-043`, confirmado, com `RC-C-043` achado 3 aberto**, anota que *"a extensao de `x = 10^9`
  decide o sinal e nao foi declarada como criterio previo"*. Aqui a extensao para novos
  instantes e o instrumento, e as grades foram fechadas no bundle **antes** de qualquer numero.
  Nao acrescentei nem removi grade: as 25 medidas sao as 25 pre-registradas.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `passou`.** O criterio de sucesso pre-registrado na secao 1.5 — existir
  ao menos uma grade nao-degenerada em que o argmax de `Q` seja reprovado por `C2` — foi
  satisfeito por `S19` e `S20`. `passou` significa **apenas** que a execucao satisfez o criterio
  pre-registrado: nao e hipotese provada nem claim confirmado;
- **Criterio de morte: NAO disparou** (secao 3.1), sob as duas leituras declaradas;
- **Rigor alcancado: R2**, o pretendido. Nao sobe: e replay determinista sobre uma unica
  realizacao da fila, com um unico episodio sustentando o resultado positivo;
- **Predicoes, contadas honestamente: 2 de 4.** `P1` **falseada** (predisse nenhuma grade, medi
  duas); `P2` **acertada no conteudo e errada no quantificador** — o corte fica em `5d` em 11
  das 25, `7d` em 9 e `3d` em 5, logo `5d` e a moda mas **nao** e "a maioria" como escrevi, e
  nao reescrevo a predicao para consertar isso; `P3` **acertada** (19 das 25 tem admissao
  vacua); `P4` **falseada** (predisse `theta < 0,10`, medi `0,247`). Conto `P2` e `P3` como
  acertadas e `P1` e `P4` como falseadas.

## 10. Limitacoes e o que ficou fora do escopo

1. **Um episodio.** Todo o resultado positivo vem de oito instantes contiguos de um surto de
   fila. Nao ha replica, e o dado congelado nao contem outro surto comparavel;
2. **Escala.** O efeito vive em janelas de 5 instantes e desaparece em `G3`, de 26. A
   cardinalidade 5 veio de comparabilidade com a grade primaria, nao de teoria;
3. **Fim do dado.** A cadeia termina em `2026-08-26T14:05:36.457Z`. `G1` tem 6 instantes e `G3`
   para em `2026-08-26T09:00Z` por isso. Nenhuma janela de 5 alcanca 26/ago inteiro;
4. **Dependencia de fontes sob parecer aberto.** `C2`, o limiar `0,50` e a guarda vem de
   `RES-T-106`, sob `RC-T-106` **bloqueante** e aberto; `Q` vem de `RES-T-107`, sob `RC-T-107`
   `maior` e aberto; a leitura `L3` vem de `RES-T-113`, sob `RC-T-113` `maior` e aberto; `A` e a
   serie dos oito pontos vem de `RES-T-072`, sob `RC-T-072` **bloqueante** e aberto. Se qualquer
   um desses pareceres derrubar a definicao que empresta, este resultado cai junto. Declarado na
   secao 1.7 antes de medir, e repetido aqui;
5. **Fora do escopo por proibicao das Instrucoes:** propor conserto de `C2` (secao 7.1), decidir
   entre `C2` separado e `C2` embutido em `Q` (secao 8), tocar `janelaRecenteDias`, editar
   `retrospectiva.js`, promover claim;
6. **Nao medido:** a interacao com a proposta irma de `PROP-T-107` — invariancia de `Q` a troca
   de forma de `RC-T-072` —, que varia a GRANDEZA `s` enquanto esta varia os INSTANTES. As duas
   juntas cobririam os dois eixos; sozinha, esta cobre um;
7. **Nao medido:** a robustez do argmax de `S19` e `S20` a perturbacao da ordem do
   arredondamento (secao 7.2).

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

- **Estrutura abstrata:** quando um criterio composto e "filtro puro `F` seguido de selecao `S`
  sobre o sobrevivente", a afirmacao "`F` nunca muda a escolha de `S`" pode ter **duas** causas
  logicamente distintas: (i) `F` e `S` sao monotonos em sentidos opostos sobre o mesmo eixo, e
  ai a coincidencia e **dedutiva** e nenhum dado pode fasea-la; ou (ii) a monotonia de `S` e
  apenas **regularidade empirica** do regime observado. O teste que separa as duas e procurar
  deliberadamente um regime em que a monotonia empirica quebre — nao acumular concordancia em
  regimes onde ela vale, porque isso mede (i), que ja se sabia;
- **Frentes candidatas neste projeto:** qualquer criterio de aceitacao em cascata com portao
  monotono seguido de maximizador. Duas concretas: o piso `C1` (`mediana_t n(W,t) >= 10`)
  seguido de `C3`, que tem exatamente a mesma forma que `C2` seguido de `C3` e nunca foi testado
  assim; e o portao `artefatoOutboxConcluida` seguido da escolha de fonte na montagem;
- **Custo real de testar:** baixo para `C1` mais `C3` — o instrumento e o desta tarefa, as
  grades ja estao pre-registradas, e a medicao inteira roda em segundos sobre a cadeia
  congelada. Alto para o portao de montagem, que exigiria a serie temporal do estado das tarefas
  produtoras, dado que nao existe;
- **Risco de falsa analogia: alto.** `C1` e `C2` sao ambos monotonos em `W`, mas em sentidos
  **opostos**: `C1` exige `n` grande e `C2` exige cobertura pequena, entao `C1` corta um
  **prefixo** e nao um sufixo. A conclusao "portao monotono mais maximizador raramente
  interagem" nao transfere sem refazer a analise de direcao. **Transferencia gera hipotese, nao
  prova.**

## 12. Preflight

`npm run research:preflight` rodado antes de encerrar a rodada. Saida:
`[RESEARCH] PASSOU: 4109 documentos, 4109 IDs`. **Passou**, e nada nesta entrega precisou de
conserto por causa dele.

**Desvio de fluxo declarado (`OP-446`).** A claim lease de T-114 tem TTL de 300 s na aquisicao
do despertar e o `renew` de `lease.js` a estende so por 30 s (medido: `acquire` devolveu
`createdAt 2026-08-26T15:04:12.323Z` e `expiresAt 2026-08-26T15:04:42.323Z`). A execucao desta
tarefa levou mais que isso, e a lease `5c61245f-...` **expirou** durante a escrita da entrega:
`lease.js renew` devolveu `[LEASE_EXPIRED]`. Readquiri com `lease.js acquire --owner agente-3`,
sem que nenhum outro ator tivesse tomado a tarefa (`inspect` mostrava `owner: agente-3` e a
tarefa seguia `reivindicada`). A expiracao **nao** invalida nenhuma medicao — a medicao e
determinista sobre a cadeia congelada e o programa nao toca a lease —, mas invalida a transicao,
que e o que as Instrucoes ponto 7 anteciparam. Registro em vez de silenciar, e nao abro
duplicata: `OP-446` ja mede exatamente isto.

## 13. O que este resultado NAO afirma

- nao afirma que `C2` deva permanecer no criterio `C`;
- nao afirma que `C2` deva ser embutido em `Q`;
- nao afirma que `RC-T-113` achado 2 esteja errado — mede que a metade empirica dele quebra em
  2 de 25 grades e que a metade dedutiva vale em 25 de 25;
- nao afirma que `W = 10d` seja a janela certa em regime de surto: `Q(10d) = 1,82` num intervalo
  em que todos os sete `Q` cabem entre `1,00` e `1,82`;
- nao afirma nada sobre instantes posteriores a `2026-08-26T14:05:36.457Z`, que nao existem no
  dado congelado;
- nao promove claim, nao integra a propria entrega e nao emite decisao de arquitetura.

## research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md

---
id: RC-T-114
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-114
ator: agente-2
severidade: maior
estado: aberta
origem: T-114 revisao critica de merito
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-114 — as 25 grades reproduzem byte a byte sob implementacao independente e a rival do arredondamento cai em 1000 de 1000 seeds, mas o unico episodio positivo e a recuperacao de uma parada de 64,04 h da propria agenda (3x a segunda maior lacuna, com chegadas no minimo de 5 por dia) e nao a inundacao de fila que a secao 7.5 declara

## Contrato e execução

**O que a entrega promete afirmar.** Que existe ao menos uma grade de instantes fora do
conjunto definidor em que o argmax de `Q` sobre os sete `W` é um `W` que `C2` reprova — isto
é, que `C2` chega a mudar a seleção — e, por consequência, que a metade *empírica* da
explicação rival de `RC-T-113` achado 2 ("argmax em `W` pequeno") é regularidade e não
necessidade.

**O que o artefato de fato mede.** Replay determinista de `vazaoAsOf` sobre uma cadeia
congelada de 1.296 eventos, em 25 grades pré-registradas no bundle, com dois controles (N0
estrutural, N1 de permutação com 200 seeds por grade). O critério de morte não dispara: em
`S19` e `S20` o argmax é `W = 10d`, cobertura mediana `0,688`, reprovado por `C2`, com corte
em `5d`.

**Reproduzi a medição inteira por implementação independente**, escrita a partir das
definições de `RES-T-114` §1.3 e dos "Dados transcritos 1/2" das Instruções, sem copiar
`medir-c2-selecao.js`. Ela reproduz o ground truth 68/68 e os valores de `S16` a `S20` célula
a célula. **A execução está correta.** A lacuna não é de medição.

**A lacuna é de caracterização do regime.** A entrega nomeia o episódio positivo como *"uma
inundação da fila"* (§7.5) e *"um surto de fila"* (§10 limitação 1), e é dessa nomeação que
saem a limitação 1, o teste de replicação que a §7.5 propõe (*"o mesmo surto deveria produzir
o mesmo efeito em outro período de inundação da fila"*) e o argumento de transferência da
§11. Medido na própria cadeia congelada, o episódio não é uma inundação: é a **recuperação de
uma parada de 64,04 h da agenda**, e as chegadas naquele período estavam no mínimo da série.

## Achados

### Achado 1 — `maior`. O episódio positivo é a recuperação de uma parada de 64,04 h da própria agenda, não uma inundação de fila; a §7.5 nomeia o regime errado e o teste de replicação que ela propõe mira o objeto errado

**Medido sobre `outbox/tabelas/cadeia_congelada.csv`, a única entrada do replay.**

1. **A maior lacuna da cadeia inteira tem `64,04 h`** — de `2026-08-22T00:27:46.386Z` a
   `2026-08-24T16:30:10.873Z`. A segunda maior tem `21,15 h`. A parada é **3,03x** a segunda
   e é um outlier isolado, não a cauda de uma distribuição;
2. **`2026-08-23` tem ZERO eventos** e `2026-08-22` tem 6, contra 157 em 20/ago e 110 em
   21/ago. Depois: 178 em 24/ago e 211 em 25/ago;
3. **Não houve inundação de chegadas.** Tarefas com primeiro evento: **5** em 24/ago e **5**
   em 25/ago, contra 27 em 12/ago, 17 em 20/ago e 12 em 21/ago. Os 374 eventos da janela do
   episódio são backlog **drenando**, não trabalho **chegando**.

**O mecanismo, e é o que liga a parada ao argmax.** Os instantes de `S19` são
`2026-08-24T15:00Z` a `2026-08-25T15:00Z`. O primeiro deles cai **antes** da retomada
(`16:30:10Z`), e é por isso que `W = 0,5/1/2` têm `n = 0` ali. Depois da retomada, as janelas
estreitas enchem-se só de fechamentos cuja duração é a própria parada — `s = 42 a 50,5 h`,
quase constante, logo `Q ~ 1,07`. `W = 10d` é a janela cujo `media_recente_horas` ainda está
**em trânsito**: vai de `7,4 h` (fechamentos pré-parada) a `25 h`, dispersão `P75/P25 = 1,82`,
a maior das sete. **O argmax em `10d` é a assinatura do transiente de recuperação, e a largura
da janela decide qual `W` ainda não saturou.**

**Por que isto reduz o escopo, e o que sobrevive.** A afirmação determinista — *"em `S19` e
`S20`, `C2` mudaria a seleção de `10d` para `5d`"* — **sobrevive**: eu a reproduzi. A
afirmação de *regime* não sobrevive como escrita, e com ela caem três derivações:

- o teste de distinção da §7.5 (*"outro período de inundação da fila"*) mira um objeto que a
  série não contém e que não é o objeto certo: o certo é **outra parada de duração
  comparável**, e a cadeia congelada não tem nenhuma — a segunda maior é `21,15 h`, um terço;
- a limitação 1 da §10 (*"não há réplica, e o dado congelado não contém outro surto
  comparável"*) está certa na conclusão e errada na razão, e a razão certa é mais forte:
  não é que falte um segundo surto, é que o evento é **único por construção** na série;
- a §11 transfere a "estrutura abstrata" invocando o regime; com o regime renomeado, a
  transferência precisa dizer que a quebra da monotonia empírica foi observada **em um
  transiente de retomada**, não em operação.

**Menor conserto** (não altera nenhuma medição, nem a tabela da §3): reescrever a §7.5 para
declarar a parada de `64,04 h` com as três medições acima; trocar o teste de distinção por
*"outra parada de duração comparável, que a cadeia congelada não contém"*; e acrescentar à
§10 limitação 1 a frase que o dado sustenta — o efeito vive no transiente de recuperação de
uma parada que é 3x a segunda maior lacuna da série.

### Achado 2 — `menor`. O critério de sucesso da §1.5 é satisfeito com probabilidade próxima de 1 sob o próprio modelo nulo da entrega, e a §9 carimba `passou` sem publicar esse número

O critério de sucesso é *"existe **pelo menos uma** das 25 grades ... em que o argmax de `Q`
seja um `W` que `C2` reprova"*. A entrega mede `theta` — a fração de seeds de N1 em que o
argmax cai acima do corte — e publica `theta` grade a grade na tabela da §3.

**A grade que a §3.2 nomeia como o caso de sucesso é `S19`, e a mesma tabela lhe atribui
`theta = 0,270`.** Isto é: sob permutação de rótulo, `S19` sozinha produz um argmax
inadmissível em **27% das realizações**. Esta leitura não depende de independência entre
grades — é uma grade, o seu próprio `theta`.

Tomando as 25 `theta` como independentes (o que **não** são, e a entrega diz isso corretamente
na §5), `P(nenhuma grade inadmissível | nulo) = 0,000693`, logo o critério de sucesso é
satisfeito por acaso em **99,93%** das realizações. Registro o número com a ressalva de
independência que a própria entrega impõe, e por isso o achado é `menor` e repousa no `theta`
de `S19`, que não precisa dela.

**A entrega chega perto e para.** A §5 mede que `2/25 = 0,080` observado é **menor** que
`0,247` esperado sob o nulo e declara que *"a leitura que esse poder autoriza é a oposta da
que parece"*; a §9 diz que `passou` significa *"apenas que a execução satisfez o critério
pré-registrado"*. O que falta é ligar as duas: o critério pré-registrado que `passou`
certifica é um critério que o acaso satisfaz. Por isso é `menor` e não `maior` — a conclusão
já está hedgeada nas §8 e §13, e nenhuma afirmação da entrega depende de o critério
discriminar.

**Menor conserto:** acrescentar uma linha à §9, ao lado de `passou`: *"o critério de sucesso
da §1.5 é satisfeito por `S19` sozinha em 27% das seeds de N1, e portanto satisfazê-lo não é
evidência; o resultado que vale é a afirmação determinista da §3.2, não o carimbo `passou`."*

### Achado 3 — `menor`. A premissa da §7.2 está errada: a proximidade dos `Q` não é imprecisão dos `Q`, e a rival do arredondamento cai em 1000 de 1000 seeds

A §7.2 declara *"o teste que falta"* — perturbar `s` na ordem do arredondamento de `horas()`
(`0,05 h`) — e não o faz, corretamente, por não estar pré-registrado. Mas a razão que ela dá
para o teste importar não se sustenta: ela vai de *"os sete `Q` cabem entre `1,00` e `1,82`"*
(proximidade) para *"a distância entre 'o argmax é inadmissível' e 'o argmax é `5d`' é da
ordem de `0,3` em `Q`"* (fragilidade). São coisas diferentes. Cada `Q` é uma razão de
quantis de valores de `s` entre `7,4` e `50,5 h`; uma incerteza de `0,05 h` propaga para
`Q` na ordem de `0,5%`, isto é, cerca de `0,009` em `Q(10d) = 1,82` — cerca de **30x menor**
que a margem de `0,30` para o segundo colocado.

**Rodei o teste como crítico** (papel §2 pergunta 2 e §6): `s(W,t) + U(-0,05; +0,05)` por
célula, 1.000 seeds, `mulberry32`, sobre os valores de `s` que a minha reimplementação
produziu. **`S19`: argmax permanece `10d` e inadmissível em 1000/1000. `S20`: 1000/1000.** A
explicação rival do arredondamento **não sobrevive** — o resultado positivo não é artefato do
quantum do instrumento.

Isto **não substitui `T-115`**, criada nesta rodada a partir da proposta 1 do executor: aquela
é pré-registrada, tem o seu próprio critério de morte (`< 50%` de seeds implica falha) e é o
registro canônico. Declaro o limite do meu teste: ele é *post hoc*, usa perturbação
independente por célula (que é o modelo da proposta, mas não o único), e a minha implementação
não é a que `T-115` vai congelar.

**Menor conserto:** trocar, na §7.2, a justificativa *"a distância ... é da ordem de `0,3` em
`Q` num intervalo total de `0,8`"* por *"os sete `Q` são próximos entre si, mas cada `Q` é
determinado a cerca de `0,5%` pelo arredondamento de `s`; o teste de perturbação é barato e
vale como confirmação, não como dúvida sobre a §3.2"*.

## Explicação rival

Construí duas, e as duas foram **testadas**, não argumentadas:

1. **"O argmax em `10d` é ruído do arredondamento de `horas()`."** É a mais barata, e é a que
   a própria §7.2 levanta. **REFUTADA** — 1000/1000 seeds mantêm `10d` inadmissível em `S19` e
   em `S20` (achado 3). Registro como refutada e não como não-excluída;
2. **"O argmax em `10d` não mede dinâmica de fila nenhuma: mede que `W = 10d` é a única janela
   que ainda não saturou depois de uma parada de 64 h da agenda."** **PROCEDE, e não foi
   excluída pela entrega** — é o achado 1. Ela não contradiz a afirmação determinista da §3.2,
   que eu reproduzi; ela *explica* a quebra da monotonia empírica e, ao explicá-la, renomeia o
   regime em que a entrega diz que o resultado vive. É por isso que o achado é `maior`
   (escopo) e não `bloqueante` (conclusão).

Uma terceira, considerada e **descartada por medição**: *"a projeção congelada de 1.296 eventos
perdeu os eventos de 22–23/ago e a parada é artefato do bundle"*. Contei os eventos vivos em
`research/tarefas/*/eventos/*.md` dia a dia: `2026-08-22 = 6`, `2026-08-23 = 0`, idênticos à
projeção em **todos** os dias até 26/ago, onde a viva tem 79 contra 71 congelados — os 8 de
diferença são posteriores ao congelamento (`14:05:36.457Z`), inclusive os meus. **A projeção é
fiel e a parada é real.**

## O que não caiu

Ataquei a entrega por reprodução independente e por dois modelos rivais. Sobreviveu:

- **os 12 digests do bundle.** `find bundle/arquivos -type f -exec sha256sum {} +` casa
  **12 de 12** com a tabela "Fontes incorporadas" de `prova-contexto.md`; `contexto.md` e
  `tarefa.md` casam com `contexto_sha256` e `tarefa_sha256`;
- **os digests da outbox**, byte a byte: `medir-c2-selecao.js` `1a4f5859...` (21.352 B),
  `medicao.txt` `22d5a540...` (36.708 B), `cadeia_congelada.csv` `af09e376...` (57.505 B);
- **o congelamento do pré-registro.** A receita da §1.8 reproduz
  `19ef4fd26e533f008bfe3adb123f5857af679318ca76239e432f8d4ddce1aa63` em 12.712 B, exatamente o
  publicado na §1.9. O defeito de `RC-T-107` achado 3 — hash impresso dentro da região que
  autentica — **não** se repete aqui: a sentinela está acima do valor, e a receita funciona;
- **o ground truth, sob terceira implementação.** Escrevi `Q`, `C2`, o quantil tipo 7 e
  `vazaoAsOf` a partir das definições, sem copiar o programa do executor, e obtive as 68
  células da grade primária idênticas: `n` por instante, coberturas medianas
  (`0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`) e
  `Q` (`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`);
- **o resultado positivo, célula a célula.** `S19`: argmax `10d`, `Q = 1,82`, cobertura
  `0,688`, reprovado; segundo `7d`, `Q = 1,52`, cobertura `0,504`, reprovado; corte `5d`. `S20`:
  argmax `10d`, `Q = 1,40`, cobertura `0,688`; segundo `7d`, `Q = 1,32`, cobertura `0,542`. Os
  sete `Q` de `S19` (`1,82/1,52/1,50/1,16/1,12/1,07/1,07`) e de `S20`
  (`1,40/1,32/1,31/1,12/1,06/1,06/1,00`) saem idênticos aos da §7.2, **inclusive o empate
  exato de `S20` em `1,06` entre `W = 1` e `W = 2`** que só o desempate separa;
- **`S17`, `S18` e `S16`.** `S17`/`S18` com argmax `3d` admissível e segundo `10d` inadmissível,
  corte `7d`; `S16` com argmax `2d` e `m = 2`, admissível por `C2` puro e reprovado pela guarda
  — exatamente a divergência (a)/(b) que a tabela da §3 marca;
- **N0.** O conjunto admissível é prefixo em todas as grades que reconstruí, e a cobertura é
  não-decrescente em `W`. A propriedade 2 de `RES-T-113` §1.2 se sustenta no dado novo;
- **a honestidade do relato.** A entrega falseia duas das próprias predições (`P1` e `P4`),
  registra que `P2` errou o quantificador em vez de reescrevê-la, declara na §1.7 que `P1` e
  `P2` são **informadas** e não cegas, declara a dependência de quatro fontes sob parecer
  aberto, declara a expiração da lease (`OP-446`) e recusa nas §8 e §13 exatamente as
  conclusões que o resultado convidaria a tirar. Nada disso é endosso — é o que a tentativa de
  refutação não conseguiu derrubar;
- **pergunta 9 do papel — não se aplica, e digo em vez de omitir.** A entrega não faz nenhuma
  afirmação de ausência sobre corpo de artigo externo: todas as suas fontes são artefatos
  internos congelados e hasheados, e as afirmações de ausência que ela faz (`P25 = 0` nunca
  ocorreu; `Q` nunca foi infinito) são sobre a própria medição, verificáveis no `medicao.txt`
  que ela publica;
- **pergunta 10 do papel — as exclusões foram lidas, e nenhuma muda a conclusão.** A que mais
  pesava era `reconciliacao.js` de `T-113`, excluída **por escolha** para forçar
  reimplementação a partir da definição; a minha terceira implementação independente é a
  verificação dessa escolha, e ela passou. A substituição dos 1.297 arquivos de evento pela
  projeção `(tarefa, instante, estado_destino)` é suficiente porque `vazaoAsOf` lê apenas `at`
  e `destino` — conferido no código transcrito — e a fidelidade da projeção foi medida acima;
- **o gate de tautologia (§3 do papel) não se aplica:** não há fórmula fechada sobre quantidade
  aritmética aqui. `Q` é uma razão de quantis empíricos, não uma identidade candidata.

## Oportunidades

- **`OP-461`** (aberta por mim nesta rodada, `papel_alvo: diretor`): a parada de `64,04 h` de
  22–24/ago é 3x a segunda maior lacuna da cadeia e é **endógena** — é a agenda do próprio
  fluxo que parou. Toda a evidência positiva de `T-114` vive no transiente de recuperação dela.
  Vale medir, e é do `diretor` decidir, porque o objeto é o fluxo e não a pesquisa;
- **`OP-450`**, já na fila: a §7.1 a reproduz e a **agrava** — `C2` admite `W` com `n = 0` nos
  **cinco** instantes de `S15`, contra 3 de 5 no caso original. Confirmo a agravação e não abro
  duplicata;
- **`OP-446`**, já na fila: a §12 declara a expiração da claim lease durante a execução, com os
  instantes medidos. Confirmo o relato e não abro duplicata;
- **`T-115`** (criada nesta rodada da proposta 1): quem a executar deve saber que o achado 3
  acima antecipa sobrevivência próxima de 100% do argmax, isto é, que `T-115` é corrida de
  **confirmação** e não pergunta aberta. Isso não a dispensa — ela é o registro pré-registrado
  —, mas evita que o resultado seja lido como surpresa;
- **não abri oportunidade sobre o achado 1** além de `OP-461`: o menor conserto é reescrita de
  três parágrafos da própria entrega e é do executor, pela devolução, não da fila.

## research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md

---
id: RC-T-107
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-107
ator: agente-2
severidade: maior
estado: aberta
origem: T-107
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-107 — a diferenca de ordenacao da grade primaria vem inteira do regime m<=4: restrita a m>=5, onde a secao 4 mede Q como exatamente invariante, Q reproduz a ordenacao de A posto a posto

## Contrato e execução

**O que T-107 prometeu.** Derivar e pre-registrar uma estatistica de selecao de janela cuja
ordenacao de `W` nao mude quando um instante da janela tem espera quase nula, e compara-la com
`A(W) = max/min` sobre a grade de `RES-T-106` e sobre os oito pontos de `RES-T-047` secao 4.
Criterio de morte: se a candidata produzir a **mesma** ordenacao de `W` que `A(W)` **nas duas**
grades, ela nao acrescenta robustez e a tarefa falhou.

**O que o artefato mede.** `Q(W) = P75/P25` por interpolacao tipo 7, sobre os mesmos instantes
com `n >= 1`, nas duas grades do criterio mais uma grade secundaria de sensibilidade. Reporta a
ordenacao sob tres leituras declaradas antes de olhar (`O1` permutacao completa, `O2` argmax,
`O3` permutacao restrita aos admissiveis), quatro predicoes pre-registradas, um controle de
perturbacao do minimo em cinco fatores, e um ancoramento que recomputa `A(W)` das tres grades
contra a coluna publicada.

**Refiz a entrega inteira por implementacao independente**, em Python, sem reusar
`outbox/codigo/estatistica.js`. Reproduzi os 21 de 21 do ancoramento, os sete `A(W)` e os sete
`Q(W)` de cada grade, e os seis vetores de posto publicados nas secoes 3.1, 3.2 e 5. Unica
divergencia em tudo: `Q(3d)` da grade primaria e exatamente `10/3,2 = 3,125`, e a entrega
publica `3,13` (meio para cima) onde eu obtive `3,12` (meio para par). Nao tem consequencia
sobre posto nem sobre veredito, e nao e achado.

**A lacuna.** O veredito do criterio de morte esta certo e sobrevive a tudo que eu tentei: ele
nao dispara. Mas a entrega apresenta as duas grades como duas medicoes concordantes da mesma
propriedade, e elas nao sao. Nos oito pontos, onde `m = 8` em todos os sete `W`, a diferenca de
ordenacao e produzida no regime em que a propria entrega mede a candidata como robusta. Na
grade primaria, onde `m` varia de 2 a 5, ela e produzida **inteira** pelo regime que a secao 4
mede como nao-robusto. A secao 9 atribui a diferenca a "um mecanismo medido (secao 4)"; na
grade primaria a atribuicao corre ao contrario, e e isso que o achado 1 mede.

## Achados

### Achado 1 — `maior` — restrita ao regime que a propria entrega chama de robusto, a grade primaria da ordenacao IDENTICA sob `A` e sob `Q`

*Medido.* A secao 4 da entrega estabelece tres regimes e os separa por `m`: com `m >= 5`, `Q` e
**exatamente** invariante a dividir o minimo por mil (`h = (m-1) * 0,25 >= 1`, entao `P25` nao
toca a menor observacao); com `m = 4`, `Q` anda **23%**; com `m = 2`, nao ha robustez a ter.
Na grade primaria os `m` sao `0,5d: 2`, `1d: 3`, `2d: 4`, e `3d / 5d / 7d / 10d: 5`.

Restringindo a grade primaria aos quatro `W` com `m >= 5` — o unico regime em que a entrega
mede a propriedade que a candidata promete:

| `W` (d) | `m` | `A(W)` | posto `A` | `Q(W)` | posto `Q` |
|--:|--:|--:|--:|--:|--:|
| 3 | 5 | 9,13 | **1** | 3,13 | **1** |
| 5 | 5 | 1,77 | **4** | 1,07 | **4** |
| 7 | 5 | 2,04 | **3** | 1,60 | **3** |
| 10 | 5 | 2,46 | **2** | 2,15 | **2** |

`A` = `[1,4,3,2]`; `Q` = `[1,4,3,2]`. **Vetores identicos, e o mesmo argmax (`3d`).**

Os quatro postos que a secao 3.2 reporta como movidos sao `0,5d` (`m = 2`, e a guarda de
`RES-T-106` secao 1.4 o reprova), `2d` (`m = 4`), `3d` (`m = 5`) e `10d` (`m = 5`) — mas `3d` e
`10d` so se movem **relativamente** a entrada de `0,5d`, `1d` e `2d`, que sao os tres `W` de
`m <= 4`. Retirados os tres, os quatro restantes nao trocam de posto entre si. Em particular a
diferenca de argmax (`A = 3d` contra `Q = 2d`), que e a **unica** leitura `O2` "diferente" entre
as duas grades do criterio de morte, e carregada por `W = 2d`, com `m = 4` — exatamente a celula
onde a secao 4 mede que `Q` **nao** e invariante e ainda carrega o minimo com peso `0,25`.

*O que isso invalida, e o que nao.* **Nao invalida o veredito.** O criterio de morte dispara
somente se a ordenacao for a mesma **nas duas** grades, e nos oito pontos — `m = 8` constante,
regime robusto, e a unica grade cujas series eu pude conferir contra fonte congelada no bundle —
`O1` e `O3` dao "diferente". O criterio nao dispara, e `passou` esta correto. **Invalida o
escopo**: a grade primaria nao e corroboracao independente da propriedade de robustez, e a
atribuicao da secao 9 nao vale para ela. Sobra uma grade sustentando a conclusao, e nao duas.

*Menor conserto.* Acrescentar a secao 3.2 a linha restrita a `m >= 5` acima — e aritmetica sobre
a tabela ja publicada, sem medicao nova e sem instante novo — e reescrever a atribuicao da secao
9 para dizer que a diferenca de ordenacao e atribuivel ao mecanismo da secao 4 **nos oito
pontos**, e que na grade primaria ela e produzida pela entrada dos `W` de `m <= 4`. A secao 10
ja tem o lugar certo para a limitacao: o item 2 fala das duas grades como igualmente conhecidas,
e esta e uma assimetria entre elas que o item nao registra.

### Achado 2 — `menor` — o ancoramento de 21 de 21 nao tem poder nenhum sobre o interior das series, que e onde `Q` vive

*Medido.* A secao 2 declara o limite do ancoramento como sendo que ele "nao confere as series
contra o fluxo real", e afirma positivamente que ele "confere que eu li as series certas". A
segunda metade nao se sustenta: `A = max/min` e funcao de **exatamente duas** das `m`
observacoes, e `Q = P75/P25` e funcao do interior. O controle e cego a tudo que a estatistica
nova le.

Demonstrado, trocando um unico valor **interior** da serie primaria de `W = 3d`, de `3,2` para
`2,66` (17%), sem tocar no maximo nem no minimo:

| | `A(3d)` | ancoramento `A` recomputado x publicado | `Q(3d)` | argmax `Q` da grade primaria |
|---|--:|--:|--:|---|
| serie publicada | 9,13 | **7/7** | 3,13 | `2d` |
| um valor interior trocado | 9,13 | **7/7** | 3,76 | **`3d`** — o mesmo de `A` |

Os postos de `Q` passam de `[5,4,1,2,7,6,3]` para `[5,4,2,1,7,6,3]`, e o ancoramento continua
intacto em 7 de 7. Na grade primaria ha 13 valores nessa condicao (interiores, em `W` de
`m >= 3`), e na grade secundaria a situacao e a mesma em escala maior.

*O que isso invalida.* **Nada da conclusao**, e digo por que: eu conferi as series por fora e
elas estao exatas (ver "O que nao caiu"). O defeito e no que o controle e dito estabelecer, nao
no dado. Fica `menor` por isso, e nao por ser pequeno — se o dado nao tivesse conferido, este
seria o achado que derrubaria a entrega, e nenhum controle da entrega o teria pego.

*Menor conserto.* Trocar a frase da secao 2 por "confere que eu li corretamente o maximo e o
minimo de cada serie, e que entendi `A` como a entrega-mae a definiu; **nao** confere nenhum
valor interior, que e o que `Q` le". Uma linha.

### Achado 3 — `menor` — a receita de verificacao do congelamento da secao 1.8 nao reproduz o proprio hash como esta escrita

*Medido.* A secao 1.8 manda "recorte as secoes 0 e 1 deste documento, troque a linha do hash de
volta por `PLACEHOLDER_SHA256_SECAO_1`, e recompute. Sao 10.942 B." Executei a receita nas
leituras naturais — do titulo `# RES-T-107`, do cabecalho `## 0. Aceite`, ate o fim da secao 1 —
e nenhuma da 10.942 B nem o hash publicado. Os cortes dao 11.077 B e 10.976 B.

O corte que **funciona**, achado por varredura de fronteira, e outro: do **byte 0 do arquivo,
front matter YAML incluido**, ate o fim da linha `Nada acima desta linha foi alterado depois de
eu ver o primeiro valor de Q.` **inclusive** — isto e, parando **dentro** da secao 1.8, antes do
paragrafo "Como verificar este congelamento", com quebras `LF`. Da exatamente **10.942 B** e
exatamente `015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`.

*O que isso invalida.* Nada: **o congelamento e verdadeiro e eu o verifiquei** (ver "O que nao
caiu"). O defeito e que a instrucao publicada nao leva la, e o congelamento e a principal
mitigacao que a secao 1.7 oferece contra o pre-registro nao ter sido cego — uma mitigacao que o
proximo leitor tem de conseguir refazer sem varrer fronteiras.

*Menor conserto.* Substituir a receita por: "do inicio do arquivo, front matter incluido, ate o
fim da linha 'Nada acima desta linha...' inclusive, com a linha do hash trocada pelo placeholder
e quebras LF".

### Achado 4 — `menor` — a guarda herdada admite, nos oito pontos, um instante que a fonte congelada no proprio bundle declara nao ser taxa

*Medido.* A secao 3.1 afirma que "a guarda de `RES-T-106` secao 1.4 nao reprova ninguem: os oito
pontos tem `n >= 1` nos sete `W`". E verdade na letra da guarda. Mas `RES-T-072` secao 5 —
congelada no bundle, e a fonte da propria serie — escreve sobre o mesmo `W`: *"`W = 1d` tem
amplitude maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento nao e taxa."*

Esse instante e o valor `26` da serie de `W = 1d`, e ele nao e periferico: ordenada a serie, `26`
e um dos **dois** valores que interpolam `P75(1d) = 27,58`. Ou seja, ele entra diretamente no
numerador de `Q(1d) = 2,59` — o argmax dos oito pontos, o unico ponto onde `O2` da "mesma", e a
base da secao 6 declarar a predicao **P1 errada**.

Medi o efeito, retirando o instante:

| serie de `W = 1d`, oito pontos | `m` | `A` | `Q` | postos `Q` da grade | argmax `Q` |
|---|--:|--:|--:|---|---|
| com o instante `n = 1` | 8 | 29,93 | 2,59 | `[3,1,2,5,4,6,7]` | `1d` |
| sem o instante `n = 1` | 7 | 29,93 | 2,83 | `[3,1,2,5,4,6,7]` | `1d` |

**Nada se move**: mesmo vetor de postos, mesmo argmax, e `P1` continua errada. O achado e que a
entrega declarou a guarda satisfeita sem registrar a ressalva que a fonte do bundle publica ao
lado da serie — e a ressalva alcanca justamente a celula que sustenta tres conclusoes.

*Menor conserto.* Uma nota na secao 3.1 dizendo que `W = 1d` tem um instante com `n = 1` nos
oito pontos, que `RES-T-072` secao 5 o marca como nao sendo taxa, e que retira-lo leva `Q(1d)` de
2,59 a 2,83 sem mudar posto nem argmax. O numero ja esta medido aqui.

## Explicação rival

A explicacao mais barata que produziria o mesmo resultado, e que eu construi para derrubar a
entrega: **`Q` ordena diferente de `A` nao por ser robusta, mas porque `m` varia entre os `W`.**
Quantis tipo 7 sao funcao de indices `h = (m-1)p` que mudam de posicao com `m`; comparar
`Q(0,5d)` com `m = 2` contra `Q(10d)` com `m = 5` e comparar duas estatisticas diferentes com o
mesmo nome. `A = max/min` nao tem esse problema: e a mesma funcao para todo `m`.

**Na grade primaria a rival NAO foi excluida — ela vence.** E o achado 1: mantido `m` constante
em 5, a diferenca de ordenacao desaparece por completo.

**Nos oito pontos a rival esta excluida, e por medicao.** Ali `m = 8` para os sete `W`, a
estatistica e literalmente a mesma funcao em todas as celulas, e `O1` ainda da `[2,1,3,4,4,6,7]`
contra `[3,1,2,5,4,6,7]`. Sem variacao de `m` para explicar a diferenca, sobra o mecanismo — e o
mecanismo confere no detalhe: `Q` desempata `3d` e `5d`, que tem minimo (9,6) **e** maximo (27,4)
identicos e por isso davam `A = 2,85` os dois.

Como o criterio de morte exige "mesma nas duas grades" para disparar, e a grade onde a rival
esta excluida ja da "diferente", **o veredito sobrevive a rival**. E por isso que o achado 1 e
`maior` e nao `bloqueante`: a conclusao continua de pe, apoiada em uma grade em vez de duas.

## O que não caiu

Ataquei a entrega por sete vias. Seis nao derrubaram nada, e uma delas produziu evidencia
**a favor** que a entrega nao tinha.

1. **A aritmetica inteira.** Implementacao independente em Python, sem reusar `estatistica.js`:
   reproduz os 21 de 21 do ancoramento, os 42 valores de `A` e `Q` das tres grades, os seis
   vetores de posto e os dois argmax. Zero divergencias fora do arredondamento de `3,125`;

2. **A transcricao da etapa 0, que era o ponto mais exposto.** O `varredura_w.txt` de T-106 e
   declarado irresoluvel no bundle, e a entrega o supriu por transcricao a mao com `sha256` da
   fonte. **Fui ler a fonte viva na arvore de trabalho**: o `sha256` bate exatamente com o pino
   publicado (`cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`), e comparei
   celula a celula as constantes de `estatistica.js` contra ela. **238 celulas conferidas — 35 da
   grade primaria, 147 da secundaria, 56 dos oito pontos contra `RES-T-072` secao 5 — e ZERO
   divergencias.** A transcricao esta exata. Declaro que essa conferencia usou um arquivo **fora
   do bundle**: um leitor restrito ao bundle nao poderia te-la feito, e e por isso que o achado 2
   e um achado e nao uma refutacao;

3. **O congelamento do pre-registro.** Verificado e exato, com a fronteira corrigida do achado 3:
   10.942 B, `sha256` `015874c5...`. A secao 1 **nao** foi tocada depois da primeira medicao. Numa
   entrega que declara nao ser cega, essa era a mitigacao central, e ela e real e reproduzivel;

4. **A cauda alta, que a entrega afirma e nunca perturba.** A secao 1.3 descarta `max/mediana`
   dizendo que `Q` "conserta as duas caudas", mas a tabela da secao 4 so perturba o **minimo**.
   Fui atras da metade que faltava: multipliquei o **maximo** por mil nas **11** series com
   `m >= 5` das duas grades do criterio. `A` explode nas 11; **`Q` fica exatamente invariante nas
   11** (`3,1250 -> 3,1250`, `2,5892 -> 2,5892`, e assim por diante). A afirmacao e verdadeira, e
   agora esta medida. Nao viro achado o que se sustenta;

5. **As duas afirmacoes de ausencia (pergunta 9).** *"`RES-T-106` secao 8.2 publica os valores de
   `A` sob a forma mediana, e nao a serie por instante"* — conferido no corpo da secao 8.2
   congelada no bundle: publica uma tabela de sete `A` e nenhuma serie. A recusa da secao 8 a
   responder o acoplamento com `RC-T-072` esta correta, e nao e desculpa. *"Nenhuma projecao
   publicada tem coluna `media_recente_horas`"*, na exclusao do `prova-contexto.md` — conferido
   por busca literal em `research/projecoes/`: **zero ocorrencias**. Nenhuma afirmacao de ausencia
   depende de resumo nao lido;

6. **A selecao de fontes (pergunta 10).** Li as oito exclusoes e as quatro referencias nao
   resolvidas do `prova-contexto.md`. Nenhuma exclusao, se estivesse dentro, mudaria a conclusao:
   as projecoes nao carregam a grandeza (item 5 acima), `T-105` nao toca a estatistica, o bundle
   de T-106 serviria segundo hash das mesmas fontes, e as nove oportunidades sao processo. A
   unica exclusao com poder real e `tarefas.js`, que abriria o replay e permitiria validar `Q`
   fora da amostra — mas isso e **experimento novo**, que a secao 10 do meu papel me proibe de
   exigir como condicao de parecer. Fica registrado como limitacao, e a entrega ja o declara na
   limitacao 2;

7. **A honestidade da entrega, que e o que mais tentei quebrar e menos cedeu.** Duas das quatro
   predicoes sairam erradas e estao reportadas como erradas, com `P1` — a mais desconfortavel —
   analisada contra o autor. A secao 7.2 recusa explicitamente a leitura auto-favoravel de que
   `Q(2d)` ser o argmax apoiaria o `janelaRecenteDias = 2` que esta vivo em `retrospectiva.js`. A
   secao 7.1 registra, como principal limite de uso, que `Q` sozinha promove a janela cumulativa.
   O desvio de fluxo da lease esta declarado em vez de escondido. O pre-registro nao-cego esta
   declarado na secao 0, na 1.7 e na 9, inclusive a admissao de que ver o empate `495x` informou
   a escolha entre `Q` e `max/mediana`. Nao encontrei nenhum numero silenciado.

O rigor **R2** declarado na secao 9 esta correto e nao esta inflado: uma configuracao, duas
grades ja conhecidas, nenhum dado novo, pre-registro nao cego. A entrega recusa `R3` pelos
motivos certos e nao tenta compra-lo.

## Oportunidades

Uma, e e de processo, nao desta entrega. Encaminhada pelo protocolo de oportunidades com
`--papel-alvo revisor-critico`, porque o sinal que a dispara e a leitura do parecer:

**Ancoramento de instrumento que so exercita a grandeza ANTIGA quando a entrega introduz uma
grandeza NOVA.** O achado 2 e a instancia concreta: `A = max/min` le duas observacoes, `Q` le o
interior, e a conferencia de 21 de 21 tem poder zero sobre o objeto novo. A forma geral e
verificavel e nao e opiniao — dada a estatistica nova `f` e o ancoramento contra a estatistica
antiga `g`, pergunta-se se existe perturbacao da entrada que mova `f` e deixe `g` fixa; se
existir, o ancoramento nao ancora `f`. Aqui existe, e esta medida com numero. Isso alcanca
qualquer entrega futura que valide um instrumento novo contra tabela conhecida, que e o que a
secao 3 do papel `agente-cientifico` pede a todas elas.

Nao abro oportunidade sobre os achados 1, 3 e 4: os tres tem menor conserto dentro da propria
entrega e nao valem fora dela.

## research/tarefas/T-047/outbox/resultado.md

---
id: RES-T-047
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-047
papel_executor: agente-cientifico
ator: agente-1
criado_em: 2026-08-19
atualizado_em: 2026-08-19
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-047 — o alarme `fila-parada` nao enxerga o gargalo `criada`

## 0. Aceite do bundle

Conferi por `sha256sum` as 10 fontes de que este resultado depende, contra
`bundle/prova-contexto.md`: `retrospectiva.js`, `tarefas.js`, as sete projecoes
`retrospectiva-2026-08-12..19.md` e `OP-055`. **As 10 batem.** Comando, rodado dentro de
`bundle/arquivos/`:

    sha256sum research/ferramentas/retrospectiva.js research/ferramentas/tarefas.js \
      research/projecoes/retrospectiva-2026-08-1*.md research/oportunidades/OP-055-*.md

**Defeito formal registrado no aceite, nao bloqueante.** O campo `## Objetivo` de
`research/tarefas/T-047/tarefa.md` termina em "nada compara a tend" — cortado no meio da
palavra. Nao devolvi a tarefa porque `bundle/instrucoes.md` traz o escopo inteiro e nao
depende do trecho perdido. O corte e a assinatura de **OP-138**, ja aberta, e por isso nao
registro achado novo.

## 1. Hipotese (pre-registrada em OP-055, criterio de morte)

- **Hipotese:** se o achado `fila-parada` so dispara sobre o relogio da tarefa VIVA parada
  no estado atual, entao a espera acumulada no estado `criada` pode crescer sem limite sem
  jamais aparecer em achado nenhum, porque as duas grandezas sao calculadas sobre
  populacoes diferentes de tarefas.
- **Predicao:** ao rodar `retrospectiva.js --json true` com o historico atual,
  `vazao.gargalo.estado` sera `criada` com o maior valor ja medido, e `achados[].chave`
  **nao** contera `fila-parada`.
- **Criterio de sucesso:** apoiada se `vazao.gargalo.estado == "criada"` e nenhum achado
  emitido nomear `criada`.
- **Criterio de morte:** abandonada se algum achado nomear o gargalo `criada` com a serie
  crescente.
- **Rigor pretendido:** R2 (medicao unica sobre estado vivo, nao replicavel por seeds).

## 2. O que o codigo faz — leitura, com arquivo e linha

Todas as afirmacoes desta secao vem de **ler** os arquivos congelados em
`bundle/arquivos/`, com os numeros de linha conferidos por `awk` e `grep -n`.

### 2.1 O gatilho de `fila-parada`

`research/ferramentas/retrospectiva.js:407` filtra **`m.vazao.paradas`** pelo campo
**`p.horas`**, com o limiar **`LIMIARES.horasParadaViva`**, declarado em
`retrospectiva.js:59` com o valor **72**:

    407:  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
    408:  if (presas.length >= LIMIARES.tarefasParadas) {

`LIMIARES.tarefasParadas` vale **3** (`retrospectiva.js:61`). Sao portanto **dois** portoes
em serie, e ambos sobre `paradas` — nenhum sobre a espera acumulada.

### 2.2 O gargalo nunca e gatilho: e so narrativa dentro do achado alheio

`retrospectiva.js:409` le `m.vazao.gargalo` **depois** do `if` da linha 408, e o unico uso
dele em texto de achado esta em `retrospectiva.js:412`. Varri o arquivo inteiro:

    grep -n 'gargalo\|espera_por_estado' retrospectiva.js

As unicas ocorrencias sao `:60` e `:80` (comentarios), `:119` e `:120` (construcao do
retorno), `:409` e `:412` (dentro do `if`) e `:551`, `:555`, `:560` (renderizacao da
projecao). **Nenhuma linha de `achados()` testa `gargalo` ou `espera_por_estado` contra
limiar nenhum.** O gargalo so chega ao leitor como oracao subordinada de um achado que
dispara por outra medida.

### 2.3 Por que as duas medidas sao de populacoes disjuntas

Em `medirVazao` (`retrospectiva.js:82`):

- `retrospectiva.js:90-97` — para **toda** tarefa, incluindo as terminais, soma os
  intervalos FECHADOS em `porEstado`. `retrospectiva.js:91` rotula o primeiro intervalo de
  toda tarefa como `"criada"`, sempre;
- `retrospectiva.js:105-109` — so para tarefa **nao terminal**, calcula
  `aberto = agora - ultimo` a partir do ULTIMO evento, soma em `porEstado` **e** empurra a
  entrada em `paradas` com o estado ATUAL da tarefa.

Logo: uma tarefa so entra em `paradas` no estado `criada` se estiver **sentada em `criada`
agora**. Toda a espera de tarefas que ja sairam de `criada` vive exclusivamente em
`espera_por_estado`, e `paradas` nunca a ve. Nao e um relogio que "zera": sao dois
contadores que nunca olharam para o mesmo conjunto.

### 2.4 O que a recriacao faz ao relogio

`research/ferramentas/tarefas.js:573` monta o evento de criacao com
`at = new Date().toISOString()` (`tarefas.js:567`), `seq: 1` e **`prevHash: null`** — cadeia
de eventos nova, sem ligacao com a tarefa cancelada que a originou.
`retrospectiva.js:98` toma `ev.at(-1).at`, entao para a tarefa recriada o `aberto` da linha
105 comeca em zero. **Isto e leitura de codigo, nao reproducao:** nao recriei tarefa nenhuma
nesta rodada, e o log de eventos de T-036..T-041 nao esta no bundle (secao 8).

### 2.5 Nada compara retrospectivas consecutivas — a varredura

Rodei tres varreduras. A primeira, sobre `retrospectiva.js`:

    grep -n 'projecoes' retrospectiva.js
    grep -n 'readFileSync\|readdirSync\|match(' retrospectiva.js

O diretorio `research/projecoes` e tocado em exatamente tres pontos: `:145`
(`pulsoAnterior`), `:166` (`ultimosPulsos`) e `:579` (destino da escrita). Os dois leitores
aplicam **um unico regex**, identico nos dois — `<!-- pulso hipoteses_testadas=(\d+)` —
em `:154` e `:175`.

A segunda, sobre todo o bundle:

    grep -rn 'retrospectiva-' --include=*.js --include=*.md .
    grep -rn 'gargalo\|espera_por_estado' --include=*.js --include=*.md .

Fora das proprias projecoes, nenhum arquivo do bundle le uma projecao de retrospectiva alem
de `retrospectiva.js`, e nenhum consumidor de `gargalo` ou `espera_por_estado` existe fora
dele. As unicas mencoes sao em `OP-055` e `OP-188`, que sao achados, nao consumidores.

A terceira, por termo, sobre `retrospectiva.js`, cobrindo 14 termos:

    grep -nEi 'tend[eê]ncia|anterior|delta|crescimento|cresce|s[eé]rie|comparar|compara|varia[cç][aã]o|hist[oó]ric|previous|trend|diff' retrospectiva.js

Toda ocorrencia de `anterior` (`:139`, `:140`, `:141`, `:144`, `:194`, `:197`, `:245`,
`:257`, `:268`, `:280`, `:423`) esta no circuito do **pulso**; `transicoes_historicas`
(`:349`, `:533`) e contagem de um instante, nao comparacao entre instantes. **Nenhum termo
caiu em `vazao`.**

Conclusao da varredura: o unico valor que atravessa de uma retrospectiva para a seguinte e
`hipoteses_testadas`. Nenhum numero de vazao e lido de volta.

## 3. Medicao do estado vivo

**Comando** (a forma autorizada, e so ela), do diretorio do projeto:

    node research/ferramentas/retrospectiva.js --json true

**Prova de que nao escreveu.** O `sha256` de `research/projecoes/retrospectiva-2026-08-19.md`
antes e depois deu `06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f` nos
dois, e a contagem de arquivos `retrospectiva-*` em `research/projecoes/` permaneceu **7**.
Bate com a leitura de `retrospectiva.js:578`, onde o ramo `if (o.json === "true")` da
`return 0` antes do `fs.writeFileSync` de `:581`.

### 3.1 `vazao.gargalo`

    {"estado":"criada","horas":1359.2,"passagens":71,"media_horas":19.1}

### 3.2 `vazao.espera_por_estado` (lista completa, 10 entradas, na ordem do JSON)

| estado | horas somadas | passagens | media_horas |
|---|---|---|---|
| `criada` | 1359.2h | 71 | 19.1h |
| `contexto_pendente` | 503.2h | 84 | 6h |
| `bloqueada` | 410.1h | 35 | 11.7h |
| `contexto_pronto` | 136.2h | 43 | 3.2h |
| `resultado_entregue` | 71.4h | 49 | 1.5h |
| `em_revisao` | 63.4h | 48 | 1.3h |
| `em_conformidade` | 48.7h | 29 | 1.7h |
| `montando_contexto` | 33.4h | 70 | 0.5h |
| `reivindicada` | 13h | 43 | 0.3h |
| `executando` | 2h | 42 | 0h |

`criada` e o maior, e e **2,7 vezes** o segundo colocado (1359,2 / 503,2 = 2,70).

### 3.3 `vazao.paradas` contra o limiar

- entradas em `paradas`: **19**;
- entradas com `horas >= 72`: **0**. Nao "menos de 3": **zero**;
- maior parada viva: **49,2h**, `T-053` em `contexto_pendente`, que e tambem
  `parada_mais_antiga`;
- distribuicao por estado das 19: `contexto_pendente` 14, `bloqueada` 2,
  `montando_contexto` 2, `reivindicada` 1. **`criada`: 0.**

O portao de `retrospectiva.js:407` corta tudo, e `:408` nunca e avaliado com lista nao
vazia.

### 3.4 `achados[].chave`

    ["ma-formulacao", "bloqueios-abertos", "op-para-lab"]

**`fila-parada` nao esta entre eles.**

### 3.5 Contexto do denominador

`tarefas.total` = **71**; `vazao.concluidas.total` = **52**. As 71 passagens de `criada`
igualam exatamente o total de tarefas — coerente com `retrospectiva.js:91`, que da a toda
tarefa exatamente uma passagem por `criada`.

## 4. A serie do gargalo `criada`

Um valor por projecao, com a fonte de cada um. As sete primeiras linhas vem dos arquivos
congelados em `bundle/arquivos/research/projecoes/`, lidos por `grep -n 'gargalo:'` e pela
linha da tabela de espera por estado; a oitava vem do comando da secao 3, campo
`vazao.gargalo`.

| data | horas somadas | passagens | media_horas | fonte |
|---|---|---|---|---|
| 2026-08-12 | 193.5h | 34 | 5.7h | `retrospectiva-2026-08-12.md:44` e `:49` |
| 2026-08-13 | 543.9h | 34 | 16h | `retrospectiva-2026-08-13.md:59` e `:64` |
| 2026-08-14 | 785h | 41 | 19.1h | `retrospectiva-2026-08-14.md:75` e `:80` |
| 2026-08-15 | 808h | 41 | 19.7h | `retrospectiva-2026-08-15.md:78` e `:83` |
| 2026-08-16 | 975h | 52 | 18.7h | `retrospectiva-2026-08-16.md:80` e `:85` |
| 2026-08-18 | 1339.6h | 64 | 20.9h | `retrospectiva-2026-08-18.md:79` e `:84` |
| 2026-08-19 | 1353.2h | 68 | 19.9h | `retrospectiva-2026-08-19.md:79` e `:84` |
| 2026-08-19 (vivo) | 1359.2h | 71 | 19.1h | comando da secao 3, `vazao.gargalo` |

**A serie cresce, e cresce em todos os oito pontos, sem uma unica queda.** As tres primeiras
linhas sao exatamente as que `OP-055` cita (193,5h, 543,9h, 785h) e conferem com a fonte
congelada.

Nao ha projecao de 17/ago no bundle nem em `research/projecoes/` (contagem: 7 arquivos), e
`OP-188` ja registra que a saida e nomeada por data local — nao registro isso de novo.

**Recomputacao (papel, secao 6).** `media_horas` e recomputavel de `horas / passagens`
dentro do arredondamento de ambos: 1359,2/71 = 19,14 contra 19,1 publicado; 785/41 = 19,15
contra 19,1; 193,5/34 = 5,69 contra 5,7; 1339,6/64 = 20,93 contra 20,9. As duas grandezas
sao arredondadas de forma independente a partir de milissegundos (`retrospectiva.js:69` e
`:115`), entao a concordancia esperada e no ultimo algarismo, e e o que se observa.

## 5. Anomalia — reportada antes de interpretar

**O que era esperado:** que a serie crescente de `criada` fosse evidencia de um gargalo
piorando, e que comparar dois valores consecutivos fosse o conserto natural.

**O que foi observado:** duas coisas que nao encaixam nisso.

1. `espera_por_estado` **so pode crescer**. A soma de `retrospectiva.js:95` e `:107` nunca
   decrementa, e tarefas terminais permanecem no laco de `:87` — `vazao.concluidas.total` =
   52 confirma que 52 tarefas terminais continuam contribuindo. E soma vitalicia sobre um
   conjunto que so aumenta, nao taxa. Crescer nao e sinal: e a unica coisa que ela sabe
   fazer.
2. A **media** por passagem esta parada. De 14/ago em diante: 19,1 / 19,7 / 18,7 / 20,9 /
   19,9 / 19,1. Enquanto o total foi de 785h a 1359,2h, a espera media por passagem nao
   saiu da faixa de 18,7h a 20,9h. O crescimento do total de 14/ago em diante e explicado
   pelas passagens (41 para 71), isto e, por terem sido criadas mais tarefas — nao por cada
   tarefa esperar mais.

**Por que e estranho:** o mesmo instante em que a soma de `criada` esta no seu maximo
historico (1359,2h) e o instante em que ha **zero** tarefas vivas em `criada` (secao 3.3).
As duas afirmacoes sao verdadeiras juntas, e essa e a demonstracao mais forte de que
`espera_por_estado` e `paradas` nao medem o mesmo objeto.

**Teste que distingue bug de fenomeno:** se for fenomeno (backlog de `criada` drenado, e a
soma so guardando historia), entao a media por passagem fica estavel enquanto as passagens
crescem — foi o observado. Se fosse gargalo piorando, a media subiria. O teste discriminante
que **nao** pude rodar: a serie de `paradas` filtrada por `estado == "criada"` em cada uma
das sete datas, que exigiria o log de eventos historico e nao esta no bundle.

**Interpretacao, so agora e limitada ao que foi medido:** o defeito que `OP-055` enuncia
esta confirmado — o alarme nao ve `criada`. Mas a leitura de que "o gargalo esta crescendo"
nao se sustenta nesta serie sozinha, porque a serie e monotona por construcao. Quem
consertar o alarme comparando totais consecutivos vai construir um alarme que dispara
sempre, o que e tao inutil quanto um que nunca dispara. Isso vai como proposta, nao como
conserto: nao edito ferramenta do fluxo.

## 6. Resposta ao criterio de morte, na forma pre-registrada

**Pergunta:** com o historico atual, ALGUM achado nomeia o gargalo `criada` com a serie
crescente?

**Resposta: nenhum.** Duas medicoes independentes:

- na rodada viva, `achados[].chave` = `["ma-formulacao","bloqueios-abertos","op-para-lab"]`
  (secao 3.4);
- nas sete projecoes congeladas, a contagem de ocorrencias da palavra `criada` na secao
  `## Achados` e **0 em todas as sete**. Comando:
  `awk '/^## Achados/,0' <arquivo> | grep -c "criada"`. E a assinatura textual de
  `fila-parada` (`retrospectiva.js:412`, o trecho "paradas ha mais de") nao aparece em
  nenhuma das sete: `grep -n 'paradas ha mais de' retrospectiva-2026-08-1*.md` devolve
  vazio. **`fila-parada` nunca disparou na janela inteira de 12 a 19/ago.**

**A distincao que nao resolvo por conta propria.** O criterio como escrito em `OP-055` diz
que, se nenhum achado nomear o gargalo `criada`, a **tarefa derivada** falhou. A tarefa
derivada e a do conserto, e ela **nao existe**. Aplicado a T-047, "nenhum achado nomeia" e o
**resultado esperado sob a hipotese**, nao a morte dela: T-047 mede o defeito, nao o
conserta. Declaro a distincao e deixo a decisao para o `revisor-critico`; nao reescrevi o
criterio.

## 7. Classificacao

- **estado de execucao:** `passou`. A execucao satisfez o criterio pre-registrado da secao
  1: `vazao.gargalo.estado == "criada"` com o maior valor da serie, e nenhum achado nomeando
  `criada`. `passou` aqui significa **apenas** isso — nao e hipotese provada nem claim
  confirmado;
- **rigor alcancado:** **R2**. Medicao unica sobre estado vivo, com fontes conferidas por
  hash e comando declarado, mas nao replicavel: rodar de novo amanha da outros numeros, e
  nao ha seeds nem repeticao. As sete projecoes congeladas dao a serie, nao replicas;
- **nao promovo claim, nao classifico entidade, e nao escrevi em `obsidian/` nem em
  `legacy/`.** Escrevi apenas `outbox/resultado.md` e `outbox/propostas.md`.

## 8. O que NAO foi medido — declarado

1. **`research/tarefas/T-036..T-041/eventos/` nao esta congelado no bundle.** A afirmacao de
   `OP-055` de que essas tarefas "estao em `criada` com um unico evento cada" **nao foi
   verificada** e nao sustenta nada aqui. O comando autorizado devolve agregados de
   `medirVazao`, nao o log por tarefa. Observo apenas, dos agregados, que hoje ha zero
   tarefas vivas em `criada` (secao 3.3) — o que e consistente com aquelas tarefas ja terem
   saido de `criada`, e nao prova nada sobre o que elas eram em 14/ago;
2. **`AGENTS.md` nao entra em bundle nenhum** (sem cabecalho, na raiz; nenhuma das tres
   rotas de `resolveSources` o alcanca — `OP-176`, aberta). Nao li o texto dele. A instrucao
   herdada dele e cumprida nao promovendo claim, e nada em T-047 depende de le-lo;
3. **`package.json` nao foi congelado** (fora de `research/` e de `legacy/`). O script
   `npm run research:retrospectiva` **nao foi conferido pelo bundle** e nao o usei — a
   medicao da secao 3 invocou `node research/ferramentas/retrospectiva.js` diretamente;
4. **Nao reproduzi a recriacao de tarefa.** A secao 2.4 e leitura de `tarefas.js`, nao
   execucao;
5. **Nao medi a serie de `paradas` por estado ao longo das sete datas**, que e o teste
   discriminante da secao 5 — exigiria o log historico, ausente do bundle;
6. **`fila-oportunidades.md` foi excluido do bundle por escopo**; nada aqui afirma coisa
   alguma sobre a fila de oportunidades alem das chaves de achado devolvidas pelo comando.

## 9. Limite do que este resultado afirma

Afirma que, no repositorio em 2026-08-19, o achado `fila-parada` de `retrospectiva.js` esta
condicionado a `paradas` e ao limiar de 72h (`:407` e `:59`), que zero das 19 paradas vivas
cruza esse limiar, que o gargalo medido e `criada` com 1359,2h, que nenhum achado o nomeia,
e que nada no bundle compara valores de vazao entre retrospectivas consecutivas.

**Nao afirma** que o fluxo esta com um gargalo piorando em `criada` — a secao 5 mostra que a
serie e monotona por construcao e que a media esta estavel. **Nao afirma** o que fazer:
`retrospectiva.js` nao foi tocado, e o conserto esta em `propostas.md` como proposta.

## research/ferramentas/retrospectiva.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.retrospectiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-08-15
"use strict";

// Mede o proprio fluxo. E a peca que separa um sistema que RODA de um que MELHORA: sem ela,
// um planejador que formula mal ou um diretor que abre lab sem rota erram indefinidamente, e
// o erro so aparece como fila que nao anda.
//
// A medida central e uma distincao que o resto da arquitetura ja tornou registravel:
//
//   morreu PELO CRITERIO      a tarefa mediu o que prometeu e o efeito nao estava la.
//                             Isso e RESULTADO, e uma taxa saudavel dele e sinal de que os
//                             criterios de morte tem dente.
//   morreu SEM criterio       a tarefa nao chegou a testar o que prometia. Defeito de
//                             formulacao — de quem escreveu a tarefa, nao de quem executou.
//
// `DEC-004` ja avisava: se a taxa de morte pelo criterio for zero, o criterio e decorativo.
// Esta ferramenta e o que torna essa frase verificavel em vez de retorica.
//
// Ela NAO conserta nada. Mede, e registra oportunidade quando o padrao passa do limiar —
// consertar e de quem tem o papel.
//
// Desde 2026-08-14 ela tambem emite o PULSO DA PESQUISA (protocolo pulso-da-pesquisa.md):
// o fluxo e meio, e um sistema pode passar em toda medida de fluxo enquanto zera a ciencia.
// O pulso mede o fim — hipoteses testadas, movimento epistemologico, labs vivos — e a regra
// do vazio do protocolo dispara por ele.

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { listTasks, readTask } = require("./tarefas");
const { alvoCobre, bloqueios } = require("./revisao-critica");
const { ler: lerLabs } = require("./labs");
const { createOpportunity, listOpportunities } = require("./oportunidades");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);

// Limiares. Sao julgamento declarado, nao lei — mas ficam no codigo para que mudar a regua
// seja um ato visivel em vez de uma leitura generosa do relatorio.
const LIMIARES = {
  // Nenhuma morte pelo criterio depois de N falhas: os criterios nao estao mordendo.
  falhasSemNenhumaPorCriterio: 3,
  // Maioria das falhas sem chegar a testar: quem formula esta errando.
  fracaoMaFormulacao: 0.5,
  // Parecer bloqueante parado: o trabalho a jusante se acumula sobre algo contestado.
  bloqueiosAbertos: 3,
  // Lab aberto sem objeto: o diretor foi chamado e nao formulou, ou nunca foi chamado.
  labsSemObjeto: 5,
  // Horas paradas no mesmo estado sem transicao. Nao e "tarefa demorada": e tarefa que nao
  // ANDA, que e diferente e e o unico dos dois que a fila consegue ver.
  horasParadaViva: 72,
  // Quantas precisam estar paradas para o padrao deixar de ser azar e virar gargalo.
  tarefasParadas: 3,
  // Janela da espera RECENTE, em dias. `media_horas` e cumulativa vitalicia (OP-225) e nao
  // serve de gatilho: o denominador so cresce, entao ela amortece por construcao. A janela
  // conta so as passagens que FECHARAM nela, e por isso o denominador nao herda a historia.
  // 2d e escolha POS-HOC, e nao calibracao validada. Ela saiu de varrer 0,5/1/2/3/5/7/10d
  // contra os oito pontos de RES-T-047 secao 4 DEPOIS de ver a varredura, sobre os mesmos oito
  // pontos que a validam: W>=5d cobre 40 a 61 das 71 passagens e a serie recai na faixa da
  // cumulativa (amplitude 2,4x contra 3,7x); W=1d cai a n=1 num dos pontos, pequeno demais
  // para media; W=2d mantem n entre 14 e 22 e amplitude 4,4x. A propria entrega que a produziu
  // declara isso como sua limitacao principal (RES-T-072 secao 12 item 1).
  // T-106 tentou refazer a escolha FORA da amostra e NAO conseguiu: nos cinco instantes de
  // 12:00Z de 20 a 24/ago, W=0,5d tem mediana de n = 0 e W=1d mediana 6, ambos abaixo do piso
  // de 10 fechamentos por janela que o criterio de morte pre-registrado exigia, e a tarefa
  // falhou por FALTA DE DADO (medianas 3 e 6 numa grade de 6 em 6h com 21 instantes: o
  // veredito nao e do passo da grade). O valor 2 permanece por ausencia de razao medida para
  // troca-lo, e nao por ter passado em validacao fora da amostra.
  // Medido em T-072 (dentro da amostra) e em T-106 (tentativa fora da amostra, RES-T-106).
  janelaRecenteDias: 2,
  // Gatilho por RAZAO, e nao por hora absoluta: quantas vezes a espera recente supera a
  // cumulativa do mesmo estado. Razao e livre de escala, entao nao precisa ser reajustada
  // quando o repositorio envelhece — que e exatamente o defeito de um corte em horas.
  razaoEsperaRecente: 1.5,
  // Piso de amostra: media sobre menos de 5 fechamentos nao e taxa, e ruido de uma tarefa so.
  passagensRecentesMin: 5,
};

function eventosDe(root, id) {
  try { return readTask(root, id).events; } catch { return []; }
}

const HORA = 3_600_000;
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;
const JANELA_RECENTE_MS = LIMIARES.janelaRecenteDias * 24 * HORA;

// Vazao. Ate aqui a retrospectiva media se o fluxo estava CORRETO — falha por criterio contra
// ma formulacao, lab orfao, parecer parado — e nada sobre se ele estava ANDANDO. Sem isto,
// "o fluxo esta otimizado?" so se respondia lendo codigo, e nao com dado deste repositorio.
//
// A cadeia de eventos ja tinha tudo: cada transicao carrega `at`, entao o tempo em cada
// estado e a diferenca entre transicoes consecutivas. Nao foi preciso instrumentar nada —
// so parar de jogar fora o que a cadeia ja registrava.
//
// Duas medidas distintas, e confundi-las e o erro classico:
//   ESPERA POR ESTADO   quanto tempo o trabalho passou parado em cada estado. Mede gargalo.
//   PARADA AGORA        ha quanto tempo a tarefa viva nao transiciona. Mede o que esta preso.
function medirVazao(root, tarefas, agora) {
  const porEstado = new Map();
  const paradas = [];
  const concluidas = [];

  for (const t of tarefas) {
    const ev = eventosDe(root, t.id);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].payload?.estado_destino;
      const dt = Date.parse(ev[i + 1].at) - Date.parse(ev[i].at);
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const acc = porEstado.get(estado) || { estado, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += dt; acc.passagens += 1;
      // Janela por instante de FECHAMENTO: a passagem entra na taxa recente quando terminou
      // de esperar, nao quando comecou. Intervalo aberto de tarefa viva fica de fora de
      // proposito — ele nunca fechou, e incluir acrescimo de intervalo ainda aberto e o
      // defeito que OP-225 mede na serie dhoras/dpassagens. Quem ve tarefa viva presa e o
      // achado 'fila-parada', sobre a populacao disjunta de `paradas` (OP-223).
      const fim = Date.parse(ev[i + 1].at);
      if (fim > agora - JANELA_RECENTE_MS && fim <= agora) { acc.recente_ms += dt; acc.recentes += 1; }
      porEstado.set(estado, acc);
    }
    const ultimo = Date.parse(ev.at(-1).at);
    if (TERMINAIS.has(t.status)) {
      const total = ultimo - Date.parse(ev[0].at);
      if (Number.isFinite(total) && total >= 0) concluidas.push({ id: t.id, horas: horas(total), eventos: ev.length });
    } else if (Number.isFinite(ultimo)) {
      // Estado atual conta o tempo aberto: uma tarefa parada ha 5 dias nao aparece na soma
      // por estado se a gente so contar transicoes fechadas, e ela e justamente a que importa.
      const aberto = Math.max(0, agora - ultimo);
      const acc = porEstado.get(t.status) || { estado: t.status, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += aberto; acc.passagens += 1;
      porEstado.set(t.status, acc);
      paradas.push({ id: t.id, estado: t.status, horas: horas(aberto), eventos: ev.length });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()]
    .map((x) => ({
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      // Espera media das passagens fechadas na janela. `null` quando nada fechou nela: e
      // ausencia de medida, e nao zero — zero diria "esperou 0h", que e outra afirmacao.
      media_recente_horas: x.recentes ? horas(x.recente_ms / x.recentes) : null,
      passagens_recentes: x.recentes,
    }))
    .sort((a, b) => b.horas - a.horas);

  return {
    espera_por_estado: espera,
    gargalo: espera[0] || null,
    paradas,
    parada_mais_antiga: paradas[0] || null,
    concluidas: {
      total: concluidas.length,
      mediana_horas: mediana(concluidas.map((c) => c.horas)),
      mediana_eventos: mediana(concluidas.map((c) => c.eventos)),
    },
  };
}

function mediana(valores) {
  if (!valores.length) return null;
  const v = [...valores].sort((a, b) => a - b), m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : Math.round(((v[m - 1] + v[m]) / 2) * 10) / 10;
}

const DIA = 24 * HORA;

// Pulso da pesquisa (pulso-da-pesquisa.md). O periodo e "desde o pulso anterior", e o pulso
// anterior vive na propria projecao: a marca legivel por maquina no rodape da secao. Sem
// marca no anterior — primeiro pulso, ou retrospectiva pre-pulso — a regra do vazio nao tem
// como contar dois consecutivos, e nao dispara. Isso e deliberado: a regra exige DOIS zeros
// MEDIDOS, e zero nao-medido nao e zero.
function pulsoAnterior(hoje) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  if (!datas.length) return null;
  let hipoteses = null;
  try {
    const marca = fs.readFileSync(path.join(dir, `retrospectiva-${datas.at(-1)}.md`), "utf8")
      .match(/<!-- pulso hipoteses_testadas=(\d+)/);
    if (marca) hipoteses = Number(marca[1]);
  } catch { /* projecao ilegivel: validar.js reporta */ }
  return { data: datas.at(-1), hipoteses };
}

// A regra do vazio (`pulso-da-pesquisa.md` §3) tem consequencia AUTOMATICA na ordem de
// escolha do planejador, entao precisa ser legivel de FORA deste modulo. Mora aqui, e nao em
// `planejar.js`, porque quem sabe ler um pulso e quem os escreve: um segundo leitor do
// marcador divergiria deste na primeira mudanca de formato. Foi exatamente o que aconteceu
// em 2026-08-15 entre `historico.js` e a copia do parser dentro de `validar.js`.
function ultimosPulsos(limite = 2) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).sort()
    .map((data) => {
      let hipoteses = null;
      try {
        const marca = fs.readFileSync(path.join(dir, `retrospectiva-${data}.md`), "utf8")
          .match(/<!-- pulso hipoteses_testadas=(\d+)/);
        if (marca) hipoteses = Number(marca[1]);
      } catch { /* projecao ilegivel: validar.js reporta */ }
      return { data, hipoteses };
    })
    .filter((p) => p.hipoteses !== null)
    .slice(-limite);
}

// Em vigor exige DOIS pulsos medidos e consecutivos com zero. Um pulso so nao basta, e
// ausencia de pulso tampouco: a regra inverte a ordem de escolha do planejador, e inverter
// por falta de dado seria a mesma falha que ela existe para acusar.
function regraDoVazio() {
  const pulsos = ultimosPulsos(2);
  const emVigor = pulsos.length === 2 && pulsos.every((p) => p.hipoteses === 0);
  return { emVigor, pulsos };
}

function medirPulso(root, tarefas, oportunidades, agora, hoje, bloqueados = new Set()) {
  const anterior = pulsoAnterior(hoje);
  // A data civil do projeto e -03:00 (metadata.js, FUSO_MINUTOS). Date.parse("YYYY-MM-DD")
  // sozinho daria meia-noite UTC e roubaria 3h da fronteira do periodo.
  const inicio = anterior ? Date.parse(`${anterior.data}T00:00:00-03:00`) : null;

  const noPeriodo = (t) => {
    if (inicio === null) return true; // primeiro pulso: o periodo e toda a historia, e a projecao declara
    const ev = eventosDe(root, t.id);
    const ultimo = ev.length ? Date.parse(ev.at(-1).at) : NaN;
    return Number.isFinite(ultimo) && ultimo >= inicio;
  };

  const terminais = tarefas.filter((t) => TERMINAIS.has(t.status) && noPeriodo(t));
  const porClasse = {};
  for (const t of terminais) {
    const k = t.classe || "sem_classe";
    porClasse[k] = (porClasse[k] || 0) + 1;
  }

  // Hipotese testada: tarefa de classe `pesquisa` terminal que respondeu a propria pergunta —
  // concluida, ou falhou PELO criterio de morte. Resultado negativo e resultado; `cancelada`
  // e ma formulacao nao respondem nada. E terminal com parecer bloqueante aberto NAO conta:
  // resposta em disputa nao e resposta — vira `contestada`, visivel mas fora do numero que a
  // regra do vazio le. A primeira medicao real ja mordeu isto: T-033 contou como testada no
  // mesmo relatorio que a listava entre os quatro bloqueios abertos.
  // OP-114: `classe` e cota operacional (schema de tarefa), nao tipo epistemologico. O
  // planejador antigo carimbou `pesquisa` inclusive nas tarefas vindas de OPs de defeito.
  // Sem reescrever projecoes e bundles historicos, a proveniencia explicita nas instrucoes
  // permite excluir esses consertos. Tarefa de pesquisa criada diretamente, sem OP, conserva
  // o comportamento historico; so uma origem conhecida e nao-cientifica a exclui.
  const tipoPorOp = new Map(oportunidades.map((o) => [o.id, o.tipo]));
  const origemDaTarefa = (t) => {
    try {
      const arquivo = path.join(path.resolve(root), t.id, "tarefa.md");
      const texto = fs.readFileSync(arquivo, "utf8");
      return texto.match(/Oportunidade de origem:[^\n]*\((OP-\d+)\)/)?.[1] || null;
    } catch { return null; }
  };
  const respondidas = terminais.filter((t) => {
    if (t.classe !== "pesquisa") return false;
    const origem = origemDaTarefa(t);
    if (origem && tipoPorOp.has(origem) && tipoPorOp.get(origem) !== "pesquisa") return false;
    if (t.status === "concluida") return true;
    if (t.status !== "falhou") return false;
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    return ev?.payload?.por_criterio_de_morte === "sim";
  });
  // Cobertura por alvoCobre, nao por igualdade: parecer em lote (T-008..T-015) e formato
  // real deste repositorio, e Set.has nao enxerga faixa.
  const bloqueada = (t) => [...bloqueados].some((alvo) => alvoCobre(alvo, t.id));
  const hipoteses = respondidas.filter((t) => !bloqueada(t));
  const contestadas = respondidas.filter(bloqueada);

  // Movimento epistemologico: cada linha de propriedade.log.md e um lote registrado de
  // mudanca de fase ou estado. Conta-se o registro; intencao sem registro nao conta.
  const movimentos = [];
  let movimentosSemData = 0;
  try {
    const txt = fs.readFileSync(path.join(PROJECT_ROOT, "research", "migracao", "propriedade.log.md"), "utf8");
    for (const linha of txt.split("\n")) {
      const c = linha.split("|").map((x) => x.trim());
      if (c.length < 9 || !/^\d+$/.test(c[1])) continue; // linha completa: 2 bordas + 7 celulas
      // Data ilegivel ("undefined", defeito do escritor) nao se descarta em silencio: sem
      // data nao ha periodo, entao conta a parte, sempre — numero suspeito nunca vira
      // omissao (AGENTS.md 2.4). A primeira medicao publicou 3 onde o log tinha 9.
      if (!/^\d{4}-\d{2}-\d{2}$/.test(c[2])) { movimentosSemData += 1; continue; }
      if (anterior && c[2] < anterior.data) continue; // datas civis comparam como texto
      movimentos.push({ data: c[2], tipo: c[5] });
    }
  } catch { /* sem manifesto de propriedade: nada a contar */ }

  // Atividade de lab: a ultima entrada datada do lab.log.md. Arquivo mexido sem entrada de
  // historico nao conta — mudanca sem historico ja e defeito por outro protocolo.
  const labs = lerLabs();
  const ativos = labs.filter((l) => {
    try {
      const txt = fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo.replace(/lab\.md$/, "lab.log.md")), "utf8");
      const datas = [...txt.matchAll(/^\|\s*\d+\s*\|\s*(\d{4}-\d{2}-\d{2})\s*\|/gm)].map((x) => x[1]);
      return datas.length > 0 && (!anterior || datas.at(-1) >= anterior.data);
    } catch { return false; }
  });

  const pesquisaOPs = oportunidades.filter((o) => o.tipo === "pesquisa");
  const abertas = pesquisaOPs.filter((o) => o.estado === "aberta");
  const idades = abertas
    .map((o) => (o.criado_em ? Math.round((agora - Date.parse(o.criado_em)) / DIA) : null))
    .filter((x) => Number.isFinite(x));

  return {
    periodo: { inicio: anterior ? anterior.data : null, fim: hoje },
    hipoteses_testadas: hipoteses.map((t) => ({ id: t.id, status: t.status })),
    contestadas: contestadas.map((t) => ({ id: t.id, status: t.status })),
    terminais_por_classe: Object.entries(porClasse).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n })),
    movimentos_epistemologicos: movimentos.length,
    movimentos_sem_data: movimentosSemData,
    labs_ativos: { n: ativos.length, total: labs.length, ids: ativos.map((l) => l.id) },
    oportunidades_pesquisa: {
      abertas: abertas.length,
      aceitas: pesquisaOPs.filter((o) => o.estado === "aceita" || o.estado === "em_tarefa").length,
      idade_mediana_dias: mediana(idades),
    },
    hipoteses_pulso_anterior: anterior ? anterior.hipoteses : null,
  };
}

function medir(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const agora = options.agora ? Date.parse(options.agora) : Date.now();
  const tarefas = listTasks(root);
  const porEstado = {};
  for (const t of tarefas) porEstado[t.status] = (porEstado[t.status] || 0) + 1;

  const falhas = [];
  for (const t of tarefas.filter((x) => x.status === "falhou")) {
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    falhas.push({
      id: t.id,
      lab: t.lab || null,
      porCriterio: ev?.payload?.por_criterio_de_morte === "sim",
      oportunidade: ev?.payload?.oportunidade || null,
      motivo: ev?.payload?.motivo || "",
    });
  }
  const porCriterio = falhas.filter((f) => f.porCriterio);
  const maFormulacao = falhas.filter((f) => !f.porCriterio);

  const labs = lerLabs();
  const semObjeto = labs.filter((l) => {
    try { return /Objeto nao declarado/.test(fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo), "utf8")); }
    catch { return false; }
  });

  // Falha absorvida: o lab registrou a tecnica descartada nomeando a tarefa. Falha que nao
  // foi absorvida e conhecimento que o sistema pagou para obter e nao guardou.
  const naoAbsorvidas = falhas.filter((f) => {
    if (!f.lab) return false;
    const lab = labs.find((l) => l.id === f.lab);
    if (!lab) return true;
    try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(f.id); }
    catch { return true; }
  });

  const oportunidades = [];
  const dirOP = path.join(PROJECT_ROOT, "research", "oportunidades");
  if (fs.existsSync(dirOP)) {
    for (const a of listMarkdownFiles(dirOP)) {
      if (a.endsWith(".log.md")) continue;
      try {
        const m = parseMarkdownFile(a).metadata || {};
        if (m.tipo_documento === "investigacao.oportunidade") oportunidades.push({ id: String(m.id), estado: String(m.estado), tipo: String(m.tipo || ""), classe: m.classe_defeito ? String(m.classe_defeito) : null, destino: m.destino ? String(m.destino) : "tarefa", criado_em: m.criado_em ? String(m.criado_em) : null, origem: m.origem ? String(m.origem) : "" });
      } catch { /* ignorado: validar.js ja reporta arquivo ilegivel */ }
    }
  }

  const hoje = dataLocal();
  const bloqueiosLista = [...bloqueios(PROJECT_ROOT)].map(([alvo, lista]) => ({ alvo, pareceres: lista.length }));
  return {
    data: hoje,
    pulso: medirPulso(root, tarefas, oportunidades, agora, hoje, new Set(bloqueiosLista.map((b) => b.alvo))),
    tarefas: { total: tarefas.length, porEstado },
    falhas: {
      total: falhas.length,
      por_criterio: porCriterio.length,
      ma_formulacao: maFormulacao.length,
      nao_absorvidas_pelo_lab: naoAbsorvidas.map((f) => ({ id: f.id, lab: f.lab })),
    },
    // Transicao que era valida quando aconteceu e nao existe mais no `NEXT`. Nao e defeito
    // da tarefa: e a regua tendo mudado depois. Vale medir porque acumular muitas significa
    // que a maquina de estados esta girando mais rapido que o trabalho.
    vazao: medirVazao(root, tarefas, agora),
    nao_aplicado: medirNaoAplicado(oportunidades, root, tarefas, agora),
    transicoes_historicas: tarefas.reduce((n, t) => n + (t.transicoes_historicas || []).length, 0),
    bloqueios: bloqueiosLista,
    labs: { total: labs.length, abertos: labs.filter((l) => l.estado_lab === "aberta" || l.estado_lab === "em_curso").length, sem_objeto: semObjeto.length },
    oportunidades: {
      total: oportunidades.length,
      abertas: oportunidades.filter((o) => o.estado === "aberta").length,
      para_lab: oportunidades.filter((o) => o.destino === "lab" && o.estado !== "encerrada").length,
      // Agregacao por CLASSE, e `nao_classificada` aparece explicito em vez de sumir. Fingir
      // cobertura total sobre defeito encerrado antes do campo existir seria atribuir causa que
      // ninguem observou.
      por_classe: (() => {
        const vivos = oportunidades.filter((o) => o.tipo === "defeito" && !["encerrada", "recusada"].includes(o.estado));
        const m = {};
        for (const o of vivos) { const k = o.classe || "nao_classificada"; m[k] = (m[k] || 0) + 1; }
        return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n }));
      })(),
    },
  };
}

// Achado e o que vira acao. Cada um nomeia o limiar que cruzou e QUEM conserta — retrospectiva
// que aponta problema sem dono produz relatorio, nao melhoria.
function achados(m) {
  const saida = [];
  const f = m.falhas;
  if (f.total >= LIMIARES.falhasSemNenhumaPorCriterio && f.por_criterio === 0) {
    saida.push({
      chave: "criterio-decorativo", tipo: "defeito", severidade: "alta", dono: "planejador e diretor",
      texto: `${f.total} tarefas falharam e NENHUMA morreu pelo proprio criterio. O criterio de morte esta decorativo: se ele nunca dispara, nao esta medindo nada. Quem formula tarefa precisa escrever criterio que possa de fato ser atingido.`,
    });
  }
  if (f.total && f.ma_formulacao / f.total >= LIMIARES.fracaoMaFormulacao) {
    saida.push({
      chave: "ma-formulacao", tipo: "defeito", severidade: "alta", dono: "quem formula a tarefa",
      texto: `${f.ma_formulacao} de ${f.total} falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.`,
    });
  }
  if (f.nao_absorvidas_pelo_lab.length) {
    saida.push({
      chave: "falha-nao-absorvida", tipo: "defeito", severidade: "media", dono: "diretor do lab",
      texto: `${f.nao_absorvidas_pelo_lab.length} falha(s) nao foram absorvidas pelo lab: ${f.nao_absorvidas_pelo_lab.map((x) => `${x.id}->${x.lab}`).join(", ")}. Enquanto a tecnica nao entrar em 'Tecnicas descartadas', o proximo diretor pode repetir a tentativa — o sistema pagou pela informacao e nao guardou.`,
    });
  }
  if (m.bloqueios.length >= LIMIARES.bloqueiosAbertos) {
    saida.push({
      chave: "bloqueios-abertos", tipo: "defeito", severidade: "alta", dono: "quem consegue produzir o artefato",
      texto: `${m.bloqueios.length} entidade(s) com parecer bloqueante aberto: ${m.bloqueios.map((b) => b.alvo).join(", ")}. Trabalho a jusante segue se apoiando no que esta contestado.`,
    });
  }
  if (m.labs.sem_objeto >= LIMIARES.labsSemObjeto) {
    saida.push({
      chave: "labs-sem-objeto", tipo: "registro", severidade: "media", dono: "diretor",
      texto: `${m.labs.sem_objeto} de ${m.labs.total} labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.`,
    });
  }
  // Gargalo nao e "tarefa demorada": e trabalho parado no MESMO estado, que a fila enxerga e
  // ninguem move. A distincao importa porque tarefa longa pode ser tarefa difícil, e tarefa
  // parada e sempre defeito de fluxo — de formulacao, de autoridade ou de falta de ator.
  //
  // Ate T-073 estas eram UMA condicao so: `vazao.gargalo` era lido dentro do `if` de
  // `presas`, e o unico texto que o citava era o de 'fila-parada'. As duas grandezas, porem,
  // olham populacoes DISJUNTAS (OP-223): `paradas` ve so tarefa viva, no estado ATUAL, com o
  // tempo aberto desde o ultimo evento; `espera_por_estado` ve TODA tarefa, em intervalos
  // fechados. Encadea-las fazia a segunda depender do portao da primeira, e o portao
  // `horasParadaViva` (72h) nunca foi cruzado de 12 a 19/ago (OP-224): o gargalo ficava
  // INERTE, nao apenas silencioso. Agora sao dois achados com gatilhos proprios.
  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
  if (presas.length >= LIMIARES.tarefasParadas) {
    saida.push({
      chave: "fila-parada", tipo: "defeito", severidade: "alta", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `${presas.length} tarefa(s) viva(s) paradas ha mais de ${LIMIARES.horasParadaViva}h no mesmo estado: ${presas.slice(0, 6).map((p) => `${p.id} em '${p.estado}' ha ${p.horas}h`).join(", ")}. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.`,
    });
  }
  // Gargalo por estado, com gatilho proprio. O gatilho e a EXISTENCIA da medida, e nao um
  // limiar numerico: qual grandeza pesar (soma vitalicia x espera media) e onde cortar e o
  // objeto declarado de T-072, e escolher aqui seria decidir por ela. Por isso severidade
  // `baixa`, que fica FORA de EMITEM ({alta, media}): este achado NOMEIA o estado na
  // projecao e nao abre oportunidade. Os dois numeros vao juntos e rotulados porque medem
  // coisas diferentes — `horas` e soma vitalicia absoluta sobre todas as passagens, e
  // `media_horas` e essa soma dividida pelas passagens, cumulativa e amortecida por
  // construcao, e nao taxa recente (OP-225).
  const g = m.vazao?.gargalo;
  if (g && g.passagens > 0) {
    saida.push({
      chave: "gargalo-por-estado", tipo: "registro", severidade: "baixa", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `O estado que mais acumula espera e '${g.estado}': ${g.horas}h somadas em ${g.passagens} passagens, media cumulativa de ${g.media_horas}h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se '${g.estado}' e defeito ainda nao existe.`,
    });
  }
  // Gargalo com LIMIAR proprio — o que T-073 deixou explicitamente em aberto. O registro
  // acima nomeia o estado; este decide se ele e defeito, e a decisao nao pode ser tomada
  // sobre `horas` nem sobre `media_horas`:
  //   `horas`        e soma vitalicia monotona (`:95` e `:107` nunca decrementam). Qualquer
  //                  corte nela dispara em toda rodada a partir do dia em que for cruzado.
  //   `media_horas`  e essa soma dividida pelas passagens, cumulativa e amortecida (OP-225).
  //                  Medida nos oito pontos de RES-T-047 secao 4, ela vale 5,7 / 16 / 19,1 /
  //                  19,7 / 18,7 / 20,9 / 19,9 / 19,1: de 14/ago em diante a faixa e
  //                  18,7-20,9, amplitude 1,12x, enquanto a espera por passagem nova variava
  //                  de 2,0 a 34,4 no mesmo periodo. Um corte em ~18h ali dispara em 6 dos 8
  //                  e detecta apenas o degrau unico de 12/ago — passa no criterio e nao mede
  //                  nada. OP-225 previu esse desfecho por escrito, e T-072 o reproduziu.
  // A grandeza deste gatilho e `media_recente_horas`: media das passagens que FECHARAM na
  // janela, contra a cumulativa do mesmo estado. Medida nos mesmos oito pontos, com W=2d ela
  // vale 9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8 — amplitude 4,4x, e a razao
  // dispara em 3 dos 8 (12, 14 e 15/ago). Controle shuffle com 30 seeds, embaralhando qual
  // dt pertence a cada instante de fechamento: <k> = 1,13 +/- 0,34, max 2. O 3 real fica
  // acima das 30 realizacoes embaralhadas, entao o padrao e dependencia temporal e nao
  // estrutura da marginal.
  const gr = m.vazao?.gargalo;
  if (gr && gr.passagens_recentes >= LIMIARES.passagensRecentesMin
        && gr.media_recente_horas != null && gr.media_horas > 0
        && gr.media_recente_horas / gr.media_horas >= LIMIARES.razaoEsperaRecente) {
    const r = Math.round((gr.media_recente_horas / gr.media_horas) * 100) / 100;
    saida.push({
      chave: "gargalo-espera-recente", tipo: "defeito", severidade: "media", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `A espera recente em '${gr.estado}' esta ${r}x acima da propria media historica: ${gr.media_recente_horas}h por passagem fechada nos ultimos ${LIMIARES.janelaRecenteDias} dia(s) (${gr.passagens_recentes} fechamentos) contra ${gr.media_horas}h de media cumulativa em ${gr.passagens} passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por '${gr.estado}' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma \`horas\` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.`,
    });
  }
  if (m.oportunidades.para_lab) {
    saida.push({
      chave: "op-para-lab", tipo: "registro", severidade: "baixa", dono: "curador",
      texto: `${m.oportunidades.para_lab} oportunidade(s) marcada(s) para virar lab e ainda sem lab.`,
    });
  }
  // Regra do vazio (pulso-da-pesquisa.md §3): dois pulsos consecutivos MEDIDOS com zero
  // hipotese testada tem consequencia automatica na ordem do planejador, e o achado e o que
  // a declara em vigor. Um zero so, ou zero contra anterior nao-medido, nao dispara.
  const p = m.pulso;
  if (p && p.hipoteses_testadas.length === 0 && p.hipoteses_pulso_anterior === 0) {
    saida.push({
      chave: "regra-do-vazio", tipo: "defeito", severidade: "alta", dono: "planejador",
      texto: `Dois pulsos consecutivos com ZERO hipotese testada (ate ${p.periodo.fim}). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.`,
    });
  }
  if (p && p.hipoteses_testadas.length === 0 && p.oportunidades_pesquisa.abertas === 0) {
    saida.push({
      chave: "funil-de-pesquisa-seco", tipo: "defeito", severidade: "alta", dono: "curador e diretor",
      texto: `Zero hipoteses testadas no periodo E zero oportunidades de pesquisa abertas na fila. Nao ha o que o planejador aceite para reverter o quadro: o funil de ideias secou, que o protocolo pulso-da-pesquisa.md secao 3 registra como o achado pior que o vazio simples.`,
    });
  }
  return saida;
}

// A retrospectiva media e escrevia prosa numa projecao — e projecao nao e fila. O achado
// ficava correto e parado: ninguem o consumia, porque o unico caminho que vira trabalho e a
// fila de oportunidades. Em 12/ago a fila estava com ZERO abertas enquanto a retrospectiva
// apontava tres pareceres bloqueantes e 17 labs sem objeto.
//
// `--emitir` fecha esse laco. A execucao deixa de ser a unica fonte de oportunidade, que era
// a fragilidade estrutural: com a execucao parada, o sistema nao gerava mais trabalho.
//
// Dedup por CHAVE, nao por titulo: o titulo carrega numeros que mudam a cada rodada, e
// deduplicar por ele criaria uma OP nova toda vez que o contador mexesse.
const MARCA = "retrospectiva:";
const EMITEM = new Set(["alta", "media"]);

function emitir(achadosLista, data) {
  const vivas = listOpportunities().filter(({ metadata }) => metadata.estado !== "encerrada" && metadata.estado !== "recusada");
  const jaAberta = new Set(vivas.map(({ metadata }) => {
    const m = String(metadata.origem || "").match(/retrospectiva:([a-z-]+)/);
    return m ? m[1] : null;
  }).filter(Boolean));

  const criadas = [], ignoradas = [];
  for (const achado of achadosLista) {
    if (!EMITEM.has(achado.severidade)) { ignoradas.push({ chave: achado.chave, motivo: `severidade ${achado.severidade}` }); continue; }
    if (jaAberta.has(achado.chave)) { ignoradas.push({ chave: achado.chave, motivo: "ja ha oportunidade viva com esta chave" }); continue; }
    const titulo = achado.texto.split(".")[0].trim().slice(0, 110);
    const r = createOpportunity({
      titulo, tipo: achado.tipo || "defeito", data,
      origem: `${MARCA}${achado.chave} (${data})`,
      secoes: {
        oportunidade: achado.texto,
        porque: `Limiar cruzado na retrospectiva de ${data}. Dono nomeado pela medicao: ${achado.dono}.`,
        custo: "Nao estimado pela retrospectiva: ela mede, nao dimensiona. Quem triar estima.",
        duplicata: `Deduplicado por chave \`${achado.chave}\` contra oportunidades nao encerradas. Nenhuma viva com esta chave no momento da emissao.`,
      },
      motivoHistorico: `limiar '${achado.chave}' cruzado na retrospectiva de ${data}: o achado precisava virar fila, e projecao nao e fila`,
    });
    criadas.push({ chave: achado.chave, id: r.id });
  }
  return { criadas, ignoradas };
}

// `## Nao aplicado`, exigido por `melhoria-continua.md` §4 e ausente desde que esta
// ferramenta existe.
//
// O protocolo nomeia este item, textualmente, como "o sintoma mais grave: o loop de melhoria
// nao fecha" — e era o unico dos cinco que a retrospectiva nao sabia medir. Ou seja: a falha
// principal dela era invisivel para ela mesma. Medido em 2026-08-25 sobre 404 oportunidades:
// duas nasceram de retrospectiva (`OP-018`, `OP-019`), as duas seguem `em_tarefa` treze dias
// depois, e a tarefa de `OP-018` (`T-032`) FALHOU — a fila aponta para o passado e ninguem e
// dono. Nenhuma projecao dizia isso.
//
// O que ela NAO mede, e e limite declarado: so alcanca item que virou oportunidade com a
// marca `retrospectiva:`. Achado que a retrospectiva emitiu antes de a marca existir, ou que
// alguem transcreveu a mao para outra fila, nao aparece aqui. Ausencia nesta secao significa
// "nada marcado esta parado", nunca "tudo foi aplicado".
function medirNaoAplicado(oportunidades, root, tarefas, agora) {
  const TERMINAIS_OP = new Set(["encerrada", "recusada"]);
  const TERMINAIS_T = new Set(["concluida", "cancelada", "falhou"]);
  const nascidas = oportunidades.filter((o) => String(o.origem || "").startsWith(MARCA));
  const paradas = nascidas.filter((o) => !TERMINAIS_OP.has(o.estado));
  if (!paradas.length) return { total_marcadas: nascidas.length, itens: [] };

  // O vinculo oportunidade -> tarefa nao existe em campo: a tarefa cita a OP no corpo. Le uma
  // vez so, e so quando ha item `em_tarefa` para resolver — varrer 100+ tarefas para nada
  // seria custo que a secao nao paga.
  const porOP = new Map();
  if (paradas.some((o) => o.estado === "em_tarefa")) {
    for (const t of tarefas) {
      let corpo = "";
      // `resolve` e nao `join`: em teste o root e um diretorio temporario ABSOLUTO, e
      // `join(PROJECT_ROOT, "/tmp/x")` concatena em vez de respeitar. `resolve` devolve o
      // absoluto quando ele ja e absoluto, e resolve contra a raiz quando e relativo.
      try { corpo = fs.readFileSync(path.resolve(PROJECT_ROOT, root, t.id, "tarefa.md"), "utf8"); } catch { continue; }
      for (const o of paradas) if (corpo.includes(o.id)) porOP.set(o.id, { tarefa: t.id, status: t.status });
    }
  }

  const itens = paradas.map((o) => {
    const marcado = String(o.origem).slice(MARCA.length);
    const corte = marcado.lastIndexOf(" (");
    const chave = corte > 0 ? marcado.slice(0, corte) : marcado;
    const nascida = corte > 0 ? marcado.slice(corte + 2).replace(")", "") : (o.criado_em || "");
    const t = porOP.get(o.id) || null;
    let situacao = "aguarda triagem do planejador";
    if (o.estado === "em_tarefa" && t && TERMINAIS_T.has(t.status)) {
      situacao = `**${t.tarefa} ja e \`${t.status}\` e a oportunidade nao fechou** — a fila aponta para o passado`;
    } else if (o.estado === "em_tarefa" && t) {
      situacao = `${t.tarefa} viva em \`${t.status}\``;
    } else if (o.estado === "em_tarefa") {
      situacao = "declara `em_tarefa` e nenhuma tarefa a cita";
    }
    return { id: o.id, chave, nascida, idade_dias: nascida ? Math.round((agora - Date.parse(nascida)) / DIA) : null, estado: o.estado, situacao };
  });
  itens.sort((x, y) => (y.idade_dias ?? -1) - (x.idade_dias ?? -1));
  return { total_marcadas: nascidas.length, itens };
}

function renderizar(m, a, g = null) {
  const l = [
    "---",
    `id: RETRO-${m.data}`,
    "tipo_documento: avaliacao.retrospectiva",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${m.data}`,
    `atualizado_em: ${m.data}`,
    "---",
    "",
    `# Retrospectiva do fluxo — ${m.data}`,
    "",
    // Z-005: a projecao passa a declarar QUAL item do gatilho a produziu e com que numero.
    // Sem isso, seis projecoes congeladas ficaram sem nomear item nenhum, e nao foi possivel
    // excluir que as emissoes de 08-16 e 08-18 tivessem cruzado outro item que nao os
    // terminais.
    ...(g ? [
      "## Gatilho",
      "",
      "> Item da secao 1 de `melhoria-continua.md` que produziu esta emissao. Periodo medido:",
      `> desde **${g.desde || "o início da história"}**.`,
      "",
      ...(g.disparou
        ? g.cruzados.map((c) => `- **${c.chave}** = ${c.numero} (limiar ${c.limiar}) — ${c.texto}${c.declarado ? " — **declarado** por quem emitiu, não inferido dos eventos" : ""}`)
        : ["- **nenhum** — emitida com `--forcar`, fora do gatilho. Não conta como retrospectiva por acúmulo."]),
      "",
      `<!-- gatilho ${g.disparou ? g.cruzados.map((c) => `${c.chave}=${c.numero}`).join(" ") : "nenhum forcada=1"} -->`,
      "",
    ] : []),
    "> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção",
    "> `## Pulso da pesquisa`, o fim que o fluxo serve.",
    "",
    "## Pulso da pesquisa",
    "",
    "> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a",
    "> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui",
    "> é hipótese **não testada**, nunca hipótese que caiu.",
    "",
    `- período: ${m.pulso.periodo.inicio ? `de **${m.pulso.periodo.inicio}** (pulso anterior)` : "**toda a história** (primeiro pulso)"} até **${m.pulso.periodo.fim}**`,
    `- **hipóteses testadas: ${m.pulso.hipoteses_testadas.length}**${m.pulso.hipoteses_testadas.length ? ` — ${m.pulso.hipoteses_testadas.map((h) => `${h.id} (\`${h.status}\`)`).join(", ")}` : ""} — fonte: eventos das tarefas de classe \`pesquisa\` terminais que responderam à própria pergunta (\`falhou\` só conta pelo critério de morte; parecer bloqueante aberto não conta)`,
    ...(m.pulso.contestadas.length
      ? [`- contestadas, fora da conta: ${m.pulso.contestadas.map((h) => `${h.id} (\`${h.status}\`, bloqueante aberto)`).join(", ")} — resposta em disputa não é resposta`]
      : []),
    `- tarefas terminais no período, por classe: ${m.pulso.terminais_por_classe.map((c) => `\`${c.classe}\` ${c.n}`).join(", ") || "_nenhuma_"} — fonte: campo \`classe\` de \`tarefa.md\``,
    `- movimentos de fase/estado epistemológico: **${m.pulso.movimentos_epistemologicos}** lote(s) no período${m.pulso.movimentos_sem_data ? ` + **${m.pulso.movimentos_sem_data}** com data ilegível no log, contados à parte por não terem período` : ""} — fonte: \`research/migracao/propriedade.log.md\``,
    `- labs com atividade registrada: **${m.pulso.labs_ativos.n}** de ${m.pulso.labs_ativos.total}${m.pulso.labs_ativos.n ? ` — ${m.pulso.labs_ativos.ids.join(", ")}` : ""} — fonte: última entrada datada de cada \`lab.log.md\``,
    `- oportunidades de pesquisa: abertas **${m.pulso.oportunidades_pesquisa.abertas}**${m.pulso.oportunidades_pesquisa.idade_mediana_dias != null ? ` (idade mediana ${m.pulso.oportunidades_pesquisa.idade_mediana_dias} dia(s))` : ""}, aceitas/em tarefa ${m.pulso.oportunidades_pesquisa.aceitas} — fonte: front matter em \`research/oportunidades/\``,
    "",
    `<!-- pulso hipoteses_testadas=${m.pulso.hipoteses_testadas.length} periodo=${m.pulso.periodo.inicio || "inicio"}..${m.pulso.periodo.fim} -->`,
    "",
    "## Tarefas",
    "",
    `- total: **${m.tarefas.total}**`,
    ...Object.entries(m.tarefas.porEstado).sort().map(([k, v]) => `- \`${k}\`: ${v}`),
    "",
    "## Falhas — e a distinção que importa",
    "",
    `| | |`, `|---|--:|`,
    `| falhas totais | ${m.falhas.total} |`,
    `| **morreram pelo próprio critério** (resultado) | **${m.falhas.por_criterio}** |`,
    `| morreram sem chegar a testar (formulação) | ${m.falhas.ma_formulacao} |`,
    `| não absorvidas pelo lab | ${m.falhas.nao_absorvidas_pelo_lab.length} |`,
    "",
    "## Labs e fila",
    "",
    `- labs: ${m.labs.total}, abertos ${m.labs.abertos}, sem objeto **${m.labs.sem_objeto}**`,
    `- oportunidades: ${m.oportunidades.total}, abertas ${m.oportunidades.abertas}, marcadas para lab ${m.oportunidades.para_lab}`,
    `- pareceres bloqueantes: **${m.bloqueios.length}**`,
    `- transições históricas (válidas quando ocorreram, fora do \`NEXT\` atual): ${m.transicoes_historicas}`,
    "",
    ...(m.oportunidades.por_classe && m.oportunidades.por_classe.length
      ? ["## Defeitos vivos, por classe",
         "",
         "> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados",
         "> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.",
         "> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como",
         "> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.",
         "",
         "| classe | vivos |",
         "|---|--:|",
         ...m.oportunidades.por_classe.map((c) => `| \`${c.classe}\` | ${c.n} |`),
         ""]
      : []),
    "## Vazão — o fluxo está andando?",
    "",
    "> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada",
    "> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;",
    "> parada agora mede **o que está preso**. São perguntas diferentes.",
    "",
    `- concluídas: **${m.vazao.concluidas.total}**, mediana de **${m.vazao.concluidas.mediana_horas ?? "—"}h** e **${m.vazao.concluidas.mediana_eventos ?? "—"}** transições da criação ao fim`,
    `- gargalo: **\`${m.vazao.gargalo?.estado ?? "—"}\`** com ${m.vazao.gargalo?.horas ?? 0}h somadas em ${m.vazao.gargalo?.passagens ?? 0} passagens`,
    `- viva parada há mais tempo: ${m.vazao.parada_mais_antiga ? `**${m.vazao.parada_mais_antiga.id}** em \`${m.vazao.parada_mais_antiga.estado}\` há ${m.vazao.parada_mais_antiga.horas}h` : "_nenhuma_"}`,
    "",
    "> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por",
    "> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de",
    `> ${LIMIARES.janelaRecenteDias} dia(s), e é a única das duas que pode cair. \`—\` é nada fechou na janela, não zero.`,
    "",
    `| estado | espera acumulada | passagens | média | recente (${LIMIARES.janelaRecenteDias}d) | fechamentos |`,
    "|---|--:|--:|--:|--:|--:|",
    ...m.vazao.espera_por_estado.map((e) => `| \`${e.estado}\` | ${e.horas}h | ${e.passagens} | ${e.media_horas}h | ${e.media_recente_horas == null ? "—" : `${e.media_recente_horas}h`} | ${e.passagens_recentes} |`),
    "",
    "## Não aplicado",
    "",
    "> Exigido por `melhoria-continua.md` §4, que chama este item de **\"o sintoma mais grave:",
    "> o loop de melhoria não fecha\"**. Era o único dos cinco que esta ferramenta não media —",
    "> a falha principal dela era invisível para ela mesma.",
    "",
    "> Mede: oportunidade nascida de retrospectiva anterior (`origem: retrospectiva:<chave>`)",
    "> que ainda não chegou a `encerrada` nem `recusada`. **Limite declarado:** só alcança o que",
    "> carrega essa marca. Seção vazia significa *nada marcado está parado*, nunca *tudo foi",
    "> aplicado*.",
    "",
    ...(m.nao_aplicado.itens.length
      ? [`- **${m.nao_aplicado.itens.length}** de ${m.nao_aplicado.total_marcadas} oportunidade(s) nascida(s) de retrospectiva seguem sem fechar`,
         "",
         "| OP | chave do achado | nascida em | idade | estado | situação |",
         "|---|---|---|--:|---|---|",
         ...m.nao_aplicado.itens.map((i) => `| ${i.id} | \`${i.chave}\` | ${i.nascida || "—"} | ${i.idade_dias == null ? "—" : `${i.idade_dias}d`} | \`${i.estado}\` | ${i.situacao} |`),
         ""]
      : [`Nenhuma das ${m.nao_aplicado.total_marcadas} oportunidade(s) marcada(s) como nascida de retrospectiva está parada.`,
         ""]),
    "## Achados",
    "",
  ];
  if (!a.length) l.push("Nenhum limiar cruzado nesta rodada. Isso não é atestado de saúde: os limiares cobrem o que se sabia medir.", "");
  for (const x of a) l.push(`### ${x.severidade} — dono: ${x.dono}`, "", x.texto, "");
  return l.join("\n");
}

// Z-005 (migrado de OP-188). `main()` escrevia a projecao incondicionalmente: o gatilho da
// secao 1 de `melhoria-continua.md` nunca era consultado, entao emissao por gatilho e emissao
// por chamada avulsa eram indistinguiveis depois do fato — e a projecao nunca dizia QUAL dos
// quatro itens disparou.
//
// Dois dos quatro itens sao mecanicos e a ferramenta os mede sozinha. Os outros dois
// (bloqueante reincidente, defeito de norma/ferramenta que travou o fluxo) dependem de
// julgamento e NAO sao inferiveis dos eventos; quem os observou nomeia com `--gatilho`.
//
// A escolha de recusar em vez de emitir mesmo assim e deliberada: retrospectiva emitida sem
// gatilho e exatamente a "retrospectiva vazia em semana parada" que a secao 1 existe para
// evitar. `--forcar` continua disponivel e fica gravado na projecao.
const ITENS_GATILHO = {
  terminais: { limiar: 10, texto: "tarefas terminais desde a ultima retrospectiva" },
  devolucoes: { limiar: 3, texto: "devolucoes ou rejeicoes desde a ultima retrospectiva" },
  bloqueante_reincidente: { limiar: 1, texto: "achado bloqueante que ja tinha aparecido antes", manual: true },
  defeito_de_fluxo: { limiar: 1, texto: "defeito de norma ou ferramenta que travou o fluxo", manual: true },
};

function contarDevolucoes(root, inicio) {
  let n = 0;
  for (const tarefa of listTasks(root)) {
    for (const evento of eventosDe(root, tarefa.id)) {
      if (evento.payload?.estado_destino !== "devolvida") continue;
      if (inicio === null) { n += 1; continue; }
      const quando = Date.parse(evento.at);
      if (Number.isFinite(quando) && quando >= inicio) n += 1;
    }
  }
  return n;
}

function gatilho(m, options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const desde = m.pulso.periodo.inicio;
  const inicio = desde ? Date.parse(desde + "T00:00:00-03:00") : null;
  const terminais = m.pulso.terminais_por_classe.reduce((s, c) => s + c.n, 0);
  const devolucoes = contarDevolucoes(root, inicio);
  const medido = { terminais, devolucoes };
  const cruzados = [];
  for (const [chave, item] of Object.entries(ITENS_GATILHO)) {
    if (item.manual) continue;
    if (medido[chave] >= item.limiar) cruzados.push({ chave, numero: medido[chave], limiar: item.limiar, texto: item.texto, declarado: false });
  }
  const declarado = String(options.gatilho || "").trim();
  if (declarado && ITENS_GATILHO[declarado]) {
    const item = ITENS_GATILHO[declarado];
    if (!cruzados.some((c) => c.chave === declarado)) {
      cruzados.push({ chave: declarado, numero: medido[declarado] ?? item.limiar, limiar: item.limiar, texto: item.texto, declarado: true });
    }
  }
  return { desde, medido, cruzados, disparou: cruzados.length > 0 };
}

function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const m = medir({ root: o.root });
  const a = achados(m);
  const g = gatilho(m, { root: o.root, gatilho: o.gatilho !== "true" ? o.gatilho : null });
  if (o.json === "true") { process.stdout.write(`${JSON.stringify({ ...m, achados: a, gatilho: g }, null, 2)}
`); return 0; }
  const forcado = o.forcar === "true";
  if (!g.disparou && !forcado) {
    console.log(`[RETROSPECTIVA] nenhum item do gatilho cruzou desde ${g.desde || "o inicio"}: ${g.medido.terminais}/10 terminais, ${g.medido.devolucoes}/3 devolucoes.`);
    console.log("Os outros dois itens dependem de julgamento e nao sao inferiveis dos eventos.");
    console.log("Se um deles ocorreu, nomeie: --gatilho bloqueante_reincidente | --gatilho defeito_de_fluxo.");
    console.log("Para emitir sem gatilho (fica gravado na projecao): --forcar true.");
    return 0;
  }
  // O nome colidia por dia: duas emissoes na mesma data sobrescreviam a primeira em silencio.
  let destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}.md`);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  for (let n = 2; fs.existsSync(destino); n += 1) {
    destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}-${n}.md`);
  }
  fs.writeFileSync(destino, renderizar(m, a, g), "utf8");
  console.log(`gerado: ${path.relative(PROJECT_ROOT, destino).split(path.sep).join("/")}`);
  if (g.disparou) g.cruzados.forEach((c) => console.log(`gatilho: ${c.chave} = ${c.numero} (limiar ${c.limiar})${c.declarado ? " [declarado]" : ""}`));
  else console.log("gatilho: NENHUM — emitida com --forcar");
  a.forEach((x) => console.log(`[${x.severidade}] ${x.dono}: ${x.texto.split(".")[0]}.`));
  console.log(`${a.length} achado(s)`);
  if (o.emitir === "true") {
    const r = emitir(a, m.data);
    r.criadas.forEach((c) => console.log(`emitida ${c.id} para '${c.chave}'`));
    r.ignoradas.forEach((c) => console.log(`nao emitida '${c.chave}': ${c.motivo}`));
    console.log(`${r.criadas.length} oportunidade(s) emitida(s). Rode 'oportunidades.js fila' para regenerar a projecao.`);
  }
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[RETROSPECTIVA] ${e.message}`); process.exitCode = 1; }
}

module.exports = { ITENS_GATILHO, LIMIARES, achados, gatilho, emitir, medir, medirNaoAplicado, medirPulso, medirVazao, regraDoVazio, renderizar, ultimosPulsos };
