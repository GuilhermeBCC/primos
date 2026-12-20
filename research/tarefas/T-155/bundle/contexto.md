---
id: bundle:59441f5a-ff6e-4cc8-b93a-644387a4cc68:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:59441f5a-ff6e-4cc8-b93a-644387a4cc68
---

# Contexto — T-155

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

## research/schemas/oportunidade.schema.md

---
id: research.schemas.oportunidade.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-12-09
---

# Schema canônico de oportunidade

Aplicável a `tipo_documento: investigacao.oportunidade`, em
`research/oportunidades/OP-NNN-<slug>.md`. Protocolo em
[[research/governanca/FLUXO.md]] §7.

## Front matter obrigatório

```yaml
---
id: OP-<número>
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: <pesquisa|defeito|registro>
estado: <aberta|aceita|em_tarefa|sem_desfecho|recusada|arquivada|encerrada>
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
- `## Decisão` — preenchido pelo dono: `aceita` ou `recusada`, com motivo e data; e pelo `planejador`, no ato `arquivar`, o motivo de `arquivada`.

## Regras

- `tipo` é decidido **antes** de escrever o corpo. Se o desfecho ideal for uma edição em
  documento do projeto, o tipo não é `pesquisa`;
- `estado: recusada` exige motivo na seção `## Decisão`. Recusa sem motivo é indistinguível
  de esquecimento, e é o esquecimento que trava a fila;
- `estado: encerrada` exige apontar o artefato que a resolveu;
- `estado: arquivada` (`DEC-016`) exige motivo na seção `## Decisão`, e o comentário HTML do template **não conta**: a seção intocada reprova. O rótulo afirma isto: o **alvo ou a premissa** da oportunidade deixou de existir ou foi superado, e **nada a resolveu e ninguém a recusou**. Difere de `recusada` (decisão do planejador sobre oportunidade `aberta`, nunca trabalhada), de `encerrada` (há artefato que resolveu) e de `sem_desfecho` (a tarefa a caminho terminou sem resolver). É **terminal**: a única aresta de entrada é `aceita -> arquivada`, pelo comando `oportunidades.js arquivar` (`--papel planejador`, `--motivo` com o que mudou e o comando que prova, mínimo 20 caracteres), que grava estado, `atualizado_em`, a seção `## Decisão` e a entrada do `.log.md` com origem `oportunidades.js arquivar` no mesmo ato; não há aresta `arquivada -> *`. O validador cobra o **motivo escrito**, e **não** cobra o rastro do ato no `.log.md` (diferente de `sem_desfecho`): documento posto em `arquivada` à mão com a seção preenchida passa, e essa lacuna está declarada em `T-327`;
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
| `arquivada` sem motivo em `## Decisão` (comentário HTML do template não conta) | erro de validação |
| `sem_desfecho` sem a entrada de histórico do ato (`origem` `sem-desfecho`) nomeando a tarefa | erro de validação |
| `tipo: pesquisa` sem `## Critério de morte` | erro de validação |

## research/ferramentas/indexar-corpus.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.indexar-corpus
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// Gerador de indice semantico sobre o CORPUS DE PRECEDENCIA, sucessor de escopo (nao de
// codigo) de `research/ferramentas/rag-piloto.js`. Reaproveita `criarChunks`, `tokens`,
// `idsEm` e `normalizar` do piloto por `require`, para que a chunkagem seja BIT A BIT a
// mesma que produziu o indice de 2026-08-30 e os cinco benchmarks do `.rag/` — trocar a
// chunkagem junto com o corpus tornaria impossivel atribuir qualquer mudanca de ranking a
// uma das duas coisas.
//
// TRES DIFERENCAS DE FORMATO, e cada uma tem uma medicao por tras (T-151):
//
// 1. VETORES EM float32 BINARIO, fora do JSON. O `index.json` do piloto guarda 1024 floats
//    como texto JSON: 14.667 B/chunk medidos. 1024 float32 ocupam 4.096 B. No corpus desta
//    tarefa (18.624 chunks) isso e 260,5 MiB contra 72,8 MiB de vetores — 97 MiB com meta e
//    lexico —, e o `JSON.parse` da carga deixa de dominar a latencia de consulta, que e o
//    criterio de morte 3. Numeros calculados por `medir-formato-indice.js` e publicados em
//    `tabelas/formato-json-vs-float32.txt`; o indice real mede 90,02 MiB.
//    ERRATA: ate a devolucao formal (evento 000010, defeito F2) esta linha dizia "26.356
//    chunks ... 387 MB contra 108 MB". A aritmetica estava certa e o corpus estava errado:
//    26.356 chunks e uma projecao pre-censo que nunca existiu no disco. O corpus medido tem
//    18.624 chunks. `resultado.md` publicava um TERCEIRO par ("381 MiB / 106 MiB"), que nao
//    sai de entrada publicada nenhuma. A extrapolacao agora e saida de programa.
// 2. VETORES JA NORMALIZADOS (L2). Cosseno vira produto interno; nao ha norma a recalcular
//    por consulta.
// 3. INDICE LEXICAL INVERTIDO. O piloto recomputa `frequencias(chunk.termos)` para CADA
//    chunk a CADA consulta e ordena a lista inteira duas vezes: O(N) com alocacao por chunk.
//    Aqui o BM25 percorre so as postings dos termos da consulta. E o que mantem a latencia
//    sublinear quando o corpus cresce 35x.
//
// O que NAO muda: a saida continua sendo PONTEIRO (arquivo, linhas, secao, sha256), nunca o
// corpo do trecho. `conteudo_fonte_persistido: false` continua verdadeiro.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const RAIZ = path.resolve(__dirname, "..", "..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));
// T-328: a copia preservada do legado mora em `fontes/fontes-legadas` (morada anterior: `fontes-legadas`, numa arvore ainda nao
// movida). A lista abaixo usa a que EXISTE: `visitar` ignora diretorio ausente em silencio, e a raiz errada tiraria o legado do indice.
const { RAIZES_PRESERVADAS } = require(path.join(RAIZ, "lib/legado.js"));
const RAIZ_PRESERVADA = RAIZES_PRESERVADAS.find((r) => fs.existsSync(path.join(RAIZ, ...r.split("/")))) || RAIZES_PRESERVADAS[0];

const DIRETORIO_INDICE = path.join(RAIZ, ".rag");
const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";

// `.tex` entra, e ISTO E UM CONSERTO, nao uma preferencia. `rag-piloto.js:23` declara
// EXTENSOES = {.md, .js, .json}. `paper_spectralsquarefree.tex` — um dos dois alvos do
// criterio de morte 1 de T-151 — e invisivel ao indexador por EXTENSAO, antes e
// independentemente de qualquer decisao de diretorio. Acrescentar `artigos/` a lista de
// diretorios sem acrescentar `.tex` aqui nao teria mudado nada.
const EXTENSOES = new Set([".md", ".js", ".json", ".tex"]);

// Corpus. Decidido por CENSO MEDIDO em T-151, nao por gosto — ver `resultado.md`.
const ARQUIVOS_RAIZ = ["AGENTS.md", "package.json", "research/MANIFESTO.md"];
const DIRETORIOS = [
  // o corpus que o piloto ja cobria (a norma)
  "research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas",
  // o corpus de precedencia, que e o objeto de OP-602
  "research/evidencias", "research/oportunidades", "research/revisoes",
  "research/labs", "research/entregas", "research/zeladoria", "research/projecoes",
  "research/migracao", "research/contexto", "artigos", RAIZ_PRESERVADA,
];
// `research/linhagens` FICA DE FORA, e ISTO RESPONDE A PERGUNTA QUE OP-602 DECLAROU NAO
// PODER RESPONDER ("incluir ou nao research/linhagens (1.096) e decisao com dado que eu nao
// tenho"). O dado, medido em T-151 por sha256 do texto de cada chunk: dos 8.015 textos
// distintos de `linhagens`, **7.441 (92,8%) sao byte a byte identicos a um chunk de
// `fontes-legadas`** — o que e esperado, porque linhagem de fase `preparada` transcreve o
// original VERBATIM por protocolo. So 574 (7,2%) existem exclusivamente ali, e sao os
// cabecalhos de migracao.
//
// O custo nao e so de tempo (8.607 chunks, 32% do escopo): duplicata exata ENVENENA O
// RANKING. O corte de 2 chunks por arquivo nao protege contra dois ARQUIVOS com texto
// identico, entao um documento legado passa a ocupar duas vagas do top-10 em vez de uma, e a
// diversidade efetiva da resposta cai pela metade justamente na pergunta de precedencia.
//
// CONSEQUENCIA DECLARADA, e ela e uma divida real: para entidade em fase `migrada`,
// `research/migracao/propriedade.md` diz que o lado `research/` e o autoritativo, e este
// indice vai devolver o ponteiro LEGADO. Quem usar a busca precisa resolver a propriedade
// por `propriedade.md` antes de citar. O conserto certo e deduplicar por digest e escolher o
// ponteiro pela fase declarada — trabalho de outra tarefa, proposto em `propostas.md`.
// O QUE FICA DE FORA. Esta lista vai inteira para `meta.corpus.nao_indexado` e e a unica
// coisa que diz ao usuario o que a busca NAO olhou. Ate a devolucao formal (evento 000010,
// defeito F3) ela declarava so os dois diretorios e omitia os ~990 arquivos que
// `listarArquivos()` descarta POR NOME dentro dos 15 diretorios declarados indexados. A
// consequencia foi medida: "Graphify" existe no repositorio somente em
// `research/MANIFESTO.log.md` e `research/governanca/papeis/zelador.log.md`, a ferramenta
// abstem nessa pergunta, e o texto de limite informava que as exclusoes eram tarefas e
// linhagens. Exclusao por nome nao declarada e a ferramenta mentindo sobre o proprio escopo.
//
// Os numeros abaixo saem de `censo-de-duplicacao.js` e estao em
// `tabelas/censo-de-duplicacao.json`, ancorados por `git_head`. O CORPUS E VIVO: as
// contagens derivam entre corridas, e a data existe para que o leitor saiba contra o que
// conferir.
const NAO_INDEXADO = [
  "research/tarefas (113.826 chunks, 82,8% de duplicacao interna medida em 2026-09-05)",
  "research/linhagens (8.607 chunks, 92,8% dos textos distintos identicos a um CHUNK de fontes-legadas)",
  "*.log.md — 990 arquivos (1,674 MiB) DENTRO dos diretorios indexados, descartados por nome",
  "benchmark-*.js — 4 arquivos DENTRO dos diretorios indexados, descartados por nome",
];
// `research/tarefas` FICA DE FORA, e o motivo e medido: 113.826 chunks (81% do corpus
// inteiro) para 19.618 textos distintos — 82,8% de duplicacao INTERNA, medida por sha256 do
// texto de cada chunk. Dos 19.618 distintos, 4.896 (25,0%) tem texto identico a um chunk de
// outro diretorio. Sobram 14.722 chunks de texto que existe so ali: 13% do conteudo unico
// por 81% do custo de embedding. O argumento do dono em OP-602 era "bundles congelados que
// duplicam conteudo"; ele esta certo, e agora e medicao COM GERADOR PUBLICADO — o defeito F1
// da devolucao formal era exatamente que estes numeros so existiam nesta prosa.
//   node censo-de-duplicacao.js > ../tabelas/censo-de-duplicacao.json
const PREFIXOS_EXCLUIDOS = [
  "research/governanca/papeis/aposentados/",
  "research/ferramentas/harness/versoes/",
];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules", ".claude"]);
const BATCH_EMBEDDINGS = Number(process.env.RAG_BATCH || 64);
const DIMENSOES = 1024;

function posix(v) { return v.split(path.sep).join("/"); }
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

function listarArquivos() {
  const achados = new Set();
  for (const rel of ARQUIVOS_RAIZ) {
    const abs = path.join(RAIZ, rel);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) achados.add(posix(rel));
  }
  function visitar(rel) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(e.name) || e.name.startsWith("."))) continue;
      const filho = posix(path.join(rel, e.name));
      if (PREFIXOS_EXCLUIDOS.some((p) => `${filho}/`.startsWith(p))) continue;
      if (e.isDirectory()) visitar(filho);
      // Os dois descartes POR NOME. Sao os que o defeito F3 pegou: eles removem arquivo de
      // dentro de diretorio que a ferramenta declara indexado, entao TEM de aparecer em
      // NAO_INDEXADO e no texto de `limite` de buscar-corpus.js. Se alguem acrescentar um
      // terceiro descarte aqui, os dois lugares mudam junto — senao a busca volta a mentir
      // sobre o proprio escopo.
      else if (
        e.isFile() && EXTENSOES.has(path.extname(e.name).toLowerCase())
        && !e.name.endsWith(".log.md") && !/^benchmark-.*\.js$/i.test(e.name)
      ) achados.add(filho);
    }
  }
  for (const d of DIRETORIOS) visitar(d);
  return [...achados].sort();
}

function validarUrlLocal(url) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback; o corpus nao sai da maquina");
  }
  return alvo.origin;
}

async function embeddings(entradas, modelo = MODELO) {
  const origem = validarUrlLocal(OLLAMA_URL);
  const r = await fetch(`${origem}/api/embed`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    // `truncate: false` de proposito, igual ao piloto: `subdividirPorTamanho` ja garante
    // chunk <= MAX_CARACTERES_EMBEDDING (3.200 chars, ~1k tokens contra 32k de contexto),
    // entao truncagem aqui so aconteceria por bug de chunkagem — e nesse caso tem de
    // ESTOURAR, nao encurtar em silencio. Silencio e o defeito que OP-598 mediu do outro lado.
    body: JSON.stringify({ model: modelo, input: entradas, truncate: false }),
  }).catch((e) => { throw new Error(`Ollama local indisponivel em ${origem}: ${e.message}`); });
  if (!r.ok) throw new Error(`Ollama /api/embed respondeu ${r.status}: ${await r.text()}`);
  const o = await r.json();
  if (!Array.isArray(o.embeddings) || o.embeddings.length !== entradas.length) {
    throw new Error(`Ollama devolveu ${(o.embeddings || []).length} embeddings para ${entradas.length} entradas`);
  }
  return o.embeddings;
}

// Indice lexical invertido. `postings[termo]` e uma string "doc:tf doc:tf ...", que e ~3x
// menor em JSON que o array de arrays equivalente e faz um `split` so na carga.
function construirLexico(chunks) {
  const postings = new Map();
  const df = Object.create(null);
  let totalTermos = 0;
  chunks.forEach((chunk, doc) => {
    totalTermos += chunk.termos.length;
    const tf = new Map();
    for (const t of chunk.termos) tf.set(t, (tf.get(t) || 0) + 1);
    for (const [termo, n] of tf) {
      df[termo] = (df[termo] || 0) + 1;
      if (!postings.has(termo)) postings.set(termo, []);
      postings.get(termo).push(`${doc}:${n}`);
    }
  });
  const saida = Object.create(null);
  for (const [termo, lista] of postings) saida[termo] = lista.join(" ");
  return {
    documentos: chunks.length,
    media_termos: chunks.length ? totalTermos / chunks.length : 0,
    df,
    postings: saida,
  };
}

async function indexar({ limite = Infinity, prefixo = "corpus" } = {}) {
  const inicio = Date.now();
  const arquivos = listarArquivos();
  process.stderr.write(`[INDEX] ${arquivos.length} arquivos elegiveis\n`);

  const chunks = [];
  for (const rel of arquivos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) {
      chunks.push(c);
      if (chunks.length >= limite) break;
    }
    if (chunks.length >= limite) break;
  }
  process.stderr.write(`[INDEX] ${chunks.length} chunks\n`);

  const vetores = new Float32Array(chunks.length * DIMENSOES);
  const tChunk0 = Date.now();
  for (let i = 0; i < chunks.length; i += BATCH_EMBEDDINGS) {
    const lote = chunks.slice(i, i + BATCH_EMBEDDINGS);
    const vs = await embeddings(lote.map((c) => `${c.arquivo}\n${c.secao}\n${c.texto}`));
    vs.forEach((v, k) => {
      // normaliza L2 na gravacao: cosseno vira produto interno na consulta
      let norma = 0;
      for (let d = 0; d < DIMENSOES; d += 1) norma += v[d] * v[d];
      norma = Math.sqrt(norma) || 1;
      const base = (i + k) * DIMENSOES;
      for (let d = 0; d < DIMENSOES; d += 1) vetores[base + d] = v[d] / norma;
    });
    const feitos = Math.min(i + lote.length, chunks.length);
    const decorrido = (Date.now() - tChunk0) / 1000;
    const restante = decorrido / feitos * (chunks.length - feitos);
    process.stderr.write(
      `[INDEX] ${feitos}/${chunks.length} (${(100 * feitos / chunks.length).toFixed(1)}%) `
      + `${(decorrido / feitos * 1000).toFixed(0)} ms/chunk  falta ~${(restante / 60).toFixed(1)} min\n`,
    );
  }

  const lexico = construirLexico(chunks);
  const meta = {
    versao: 2,
    gerado_em: new Date().toISOString(),
    comando: "node indexar-corpus.js",
    modelo: MODELO,
    arquivos: arquivos.length,
    chunks: chunks.length,
    dimensoes: DIMENSOES,
    vetores_normalizados: true,
    conteudo_fonte_persistido: false,
    segundos_indexacao: (Date.now() - inicio) / 1000,
    corpus: {
      arquivos_raiz: ARQUIVOS_RAIZ,
      diretorios: DIRETORIOS,
      extensoes: [...EXTENSOES],
      prefixos_excluidos: PREFIXOS_EXCLUIDOS,
      diretorios_excluidos: [...DIRETORIOS_EXCLUIDOS],
      nao_indexado: NAO_INDEXADO,
    },
    documentos: chunks.map((c) => ({
      id: c.id,
      arquivo: c.arquivo,
      linha_inicio: c.linha_inicio,
      linha_fim: c.linha_fim,
      secao: c.secao,
      sha256_arquivo: c.sha256_arquivo,
      ids: c.ids,
      papeis: c.papeis,
      n_termos: c.termos.length,
    })),
  };

  fs.mkdirSync(DIRETORIO_INDICE, { recursive: true });
  const fMeta = path.join(DIRETORIO_INDICE, `${prefixo}-meta.json`);
  const fLex = path.join(DIRETORIO_INDICE, `${prefixo}-lexico.json`);
  const fVec = path.join(DIRETORIO_INDICE, `${prefixo}-vetores.f32`);
  fs.writeFileSync(fMeta, `${JSON.stringify(meta)}\n`, "utf8");
  fs.writeFileSync(fLex, `${JSON.stringify(lexico)}\n`, "utf8");
  fs.writeFileSync(fVec, Buffer.from(vetores.buffer, vetores.byteOffset, vetores.byteLength));

  const tam = (f) => fs.statSync(f).size;
  return {
    arquivos: arquivos.length,
    chunks: chunks.length,
    segundos: (Date.now() - inicio) / 1000,
    ms_por_chunk: (Date.now() - tChunk0) / chunks.length,
    bytes: { meta: tam(fMeta), lexico: tam(fLex), vetores: tam(fVec), total: tam(fMeta) + tam(fLex) + tam(fVec) },
    bytes_por_chunk: (tam(fMeta) + tam(fLex) + tam(fVec)) / chunks.length,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (nome, padrao) => {
    const i = args.indexOf(`--${nome}`);
    return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : padrao;
  };
  if (args[0] === "censo") {
    // conta chunks sem tocar a rede: e o que torna a decisao de escopo barata
    const arquivos = listarArquivos();
    const porDir = {};
    let total = 0;
    for (const rel of arquivos) {
      let texto;
      try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
      const n = piloto.criarChunks(rel, texto).length;
      total += n;
      const p = rel.split("/");
      const topo = p.length === 1 ? "(raiz)" : (p[0] === "research" ? p.slice(0, 2).join("/") : p[0]);
      porDir[topo] = (porDir[topo] || 0) + n;
    }
    console.log(JSON.stringify({ arquivos: arquivos.length, chunks: total, por_diretorio: porDir }, null, 2));
    return;
  }
  const r = await indexar({ limite: Number(flag("limite", Infinity)), prefixo: flag("prefixo", "corpus") });
  console.log(JSON.stringify(r, null, 2));
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[INDEXAR-CORPUS] ${e.message}\n`); process.exit(1); });
}

module.exports = { EXTENSOES, DIRETORIOS, construirLexico, indexar, listarArquivos };

## research/ferramentas/rag-piloto.js

// research-meta
// id: research.ferramenta.rag-piloto.v1
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-27
// atualizado_em: 2026-08-27
"use strict";

// Recuperador local de PONTEIROS. O indice e projecao regeneravel; a saida nunca inclui o
// corpo dos trechos nem substitui a leitura da fonte. Busca exata/lexical e vetorial sao
// fundidas por ranking, e o agente principal recebe somente caminho, linhas e proveniencia.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const RAIZ = path.resolve(__dirname, "../..");
const DIRETORIO_INDICE = path.join(RAIZ, ".rag");
const ARQUIVO_INDICE = path.join(DIRETORIO_INDICE, "index.json");
const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";
const EXTENSOES = new Set([".md", ".js", ".json"]);
const ARQUIVOS_RAIZ = ["AGENTS.md", "package.json", "research/MANIFESTO.md"];
const DIRETORIOS = ["research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas"];
const PREFIXOS_EXCLUIDOS = ["research/governanca/papeis/aposentados/"];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules"]);
const MAX_LINHAS = 80;
const MAX_CARACTERES_EMBEDDING = 3200;
const SOBREPOSICAO_LINHAS = 6;
const BATCH_EMBEDDINGS = 16;
const RRF_K = 60;
const STOPWORDS = new Set([
  "a", "ao", "aos", "as", "com", "como", "da", "das", "de", "do", "dos", "e", "em",
  "esta", "este", "isso", "na", "nas", "no", "nos", "o", "os", "ou", "para", "por",
  "que", "se", "sem", "ser", "sua", "seu", "um", "uma",
]);

function posix(valor) {
  return valor.split(path.sep).join("/");
}

function sha256(conteudo) {
  return crypto.createHash("sha256").update(conteudo).digest("hex");
}

function normalizar(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function tokens(texto) {
  return normalizar(texto).match(/[a-z0-9][a-z0-9_.:/-]*/g)
    ?.filter((token) => token.length > 1 && !STOPWORDS.has(token)) || [];
}

function idsEm(texto) {
  return [...new Set((String(texto).match(/\b(?:T|OP|DEC|C|R|P|B|N|Z)-\d+\b/gi) || [])
    .map((id) => id.toUpperCase()))].sort();
}

function papeisEm(texto) {
  const papeis = [
    "agente-cientifico", "revisor-critico", "revisor-integrador", "arquiteto",
    "planejador", "curador", "diretor", "zelador",
  ];
  const base = normalizar(texto);
  return papeis.filter((papel) => base.includes(papel));
}

function listarArquivos() {
  const encontrados = new Set();
  for (const relativo of ARQUIVOS_RAIZ) {
    const absoluto = path.join(RAIZ, relativo);
    if (fs.existsSync(absoluto) && fs.statSync(absoluto).isFile()) encontrados.add(posix(relativo));
  }
  function visitar(relativo) {
    const absoluto = path.join(RAIZ, relativo);
    if (!fs.existsSync(absoluto)) return;
    for (const entrada of fs.readdirSync(absoluto, { withFileTypes: true })) {
      if (entrada.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(entrada.name) || entrada.name.startsWith("."))) continue;
      const filho = posix(path.join(relativo, entrada.name));
      if (PREFIXOS_EXCLUIDOS.some((prefixo) => `${filho}/`.startsWith(prefixo))) continue;
      if (entrada.isDirectory()) visitar(filho);
      else if (
        entrada.isFile() && EXTENSOES.has(path.extname(entrada.name).toLowerCase()) &&
        !entrada.name.endsWith(".log.md") && !/^benchmark-.*\.js$/i.test(entrada.name)
      ) encontrados.add(filho);
    }
  }
  for (const diretorio of DIRETORIOS) visitar(diretorio);
  return [...encontrados].sort();
}

function faixasMarkdown(linhas) {
  const inicios = [];
  for (let i = 0; i < linhas.length; i += 1) {
    const h = linhas[i].match(/^(#{1,6})\s+(.+?)\s*$/);
    if (h) inicios.push({ indice: i, titulo: h[2].trim() });
  }
  if (!inicios.length || inicios[0].indice > 0) inicios.unshift({ indice: 0, titulo: "cabecalho" });
  return inicios.map((atual, i) => ({
    inicio: atual.indice,
    fim: (inicios[i + 1]?.indice ?? linhas.length) - 1,
    titulo: atual.titulo,
  }));
}

function subdividirFaixa(faixa) {
  const partes = [];
  let inicio = faixa.inicio;
  while (inicio <= faixa.fim) {
    const fim = Math.min(faixa.fim, inicio + MAX_LINHAS - 1);
    partes.push({ inicio, fim, titulo: faixa.titulo });
    if (fim === faixa.fim) break;
    inicio = Math.max(inicio + 1, fim - SOBREPOSICAO_LINHAS + 1);
  }
  return partes;
}

function subdividirPorTamanho(faixa, linhas) {
  const partes = [];
  let inicio = faixa.inicio;
  let buffer = [];
  const descarregar = (fim) => {
    if (!buffer.length) return;
    partes.push({ inicio, fim, titulo: faixa.titulo, texto: buffer.join("\n") });
    buffer = [];
  };
  for (let indice = faixa.inicio; indice <= faixa.fim; indice += 1) {
    const linha = linhas[indice];
    if (linha.length > MAX_CARACTERES_EMBEDDING) {
      descarregar(indice - 1);
      for (let posicao = 0; posicao < linha.length; posicao += MAX_CARACTERES_EMBEDDING) {
        partes.push({ inicio: indice, fim: indice, titulo: faixa.titulo, texto: linha.slice(posicao, posicao + MAX_CARACTERES_EMBEDDING) });
      }
      inicio = indice + 1;
      continue;
    }
    const tamanhoNovo = buffer.reduce((n, item) => n + item.length + 1, 0) + linha.length;
    if (buffer.length && tamanhoNovo > MAX_CARACTERES_EMBEDDING) {
      descarregar(indice - 1);
      inicio = indice;
    }
    buffer.push(linha);
  }
  descarregar(faixa.fim);
  return partes;
}

function criarChunks(relativo, conteudo) {
  const linhas = conteudo.replace(/\r\n/g, "\n").split("\n");
  const markdown = relativo.endsWith(".md");
  const faixasBase = markdown
    ? faixasMarkdown(linhas).flatMap(subdividirFaixa)
    : subdividirFaixa({ inicio: 0, fim: Math.max(0, linhas.length - 1), titulo: path.basename(relativo) });
  const faixas = faixasBase.flatMap((faixa) => subdividirPorTamanho(faixa, linhas));
  const digest = sha256(conteudo);
  return faixas.map((faixa, numero) => {
    const texto = (faixa.texto ?? linhas.slice(faixa.inicio, faixa.fim + 1).join("\n")).trim();
    if (!texto) return null;
    const pesquisavel = `${relativo}\n${faixa.titulo}\n${texto}`;
    return {
      id: `${relativo}#L${faixa.inicio + 1}-L${faixa.fim + 1}-${numero + 1}`,
      arquivo: relativo,
      linha_inicio: faixa.inicio + 1,
      linha_fim: faixa.fim + 1,
      secao: faixa.titulo,
      sha256_arquivo: digest,
      ids: idsEm(pesquisavel),
      papeis: papeisEm(pesquisavel),
      texto,
      termos: tokens(pesquisavel),
    };
  }).filter(Boolean);
}

function validarUrlLocal(url) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback; o piloto nao envia corpus pela rede");
  }
  return alvo.origin;
}

async function embeddings(entradas, modelo = MODELO) {
  const origem = validarUrlLocal(OLLAMA_URL);
  const resposta = await fetch(`${origem}/api/embed`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: modelo, input: entradas, truncate: false }),
  }).catch((erro) => { throw new Error(`Ollama local indisponivel em ${origem}: ${erro.message}`); });
  if (!resposta.ok) throw new Error(`Ollama /api/embed respondeu ${resposta.status}: ${await resposta.text()}`);
  const objeto = await resposta.json();
  if (!Array.isArray(objeto.embeddings) || objeto.embeddings.length !== entradas.length) {
    throw new Error("Ollama devolveu quantidade inesperada de embeddings");
  }
  return objeto.embeddings;
}

function frequencias(termos) {
  const mapa = {};
  for (const termo of termos) mapa[termo] = (mapa[termo] || 0) + 1;
  return mapa;
}

function prepararEstatisticas(chunks) {
  const df = {};
  let total = 0;
  for (const chunk of chunks) {
    total += chunk.termos.length;
    for (const termo of new Set(chunk.termos)) df[termo] = (df[termo] || 0) + 1;
  }
  return { documentos: chunks.length, media_termos: chunks.length ? total / chunks.length : 0, df };
}

function pontuacaoBm25(chunk, consultaTokens, estatisticas) {
  const tf = frequencias(chunk.termos);
  const k1 = 1.2;
  const b = 0.75;
  let total = 0;
  for (const termo of new Set(consultaTokens)) {
    if (!tf[termo]) continue;
    const df = estatisticas.df[termo] || 0;
    const idf = Math.log(1 + (estatisticas.documentos - df + 0.5) / (df + 0.5));
    const normalizador = tf[termo] + k1 * (1 - b + b * chunk.termos.length / Math.max(1, estatisticas.media_termos));
    total += idf * (tf[termo] * (k1 + 1)) / normalizador;
  }
  return total;
}

function cosseno(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  let produto = 0;
  let normaA = 0;
  let normaB = 0;
  for (let i = 0; i < a.length; i += 1) {
    produto += a[i] * b[i];
    normaA += a[i] * a[i];
    normaB += b[i] * b[i];
  }
  return normaA && normaB ? produto / Math.sqrt(normaA * normaB) : 0;
}

function rankingDescendente(chunks, pontuar) {
  return chunks.map((chunk) => ({ chunk, score: pontuar(chunk) }))
    .sort((a, b) => b.score - a.score || a.chunk.id.localeCompare(b.chunk.id));
}

function fundirRankings(chunks, consulta, embeddingConsulta, estatisticas) {
  const consultaTokens = tokens(consulta);
  const consultaIds = new Set(idsEm(consulta));
  const termosCaminho = consultaTokens.filter((termo) => termo.includes("/") || /\.(?:md|js|json)$/.test(termo));
  const lexical = rankingDescendente(chunks, (chunk) => pontuacaoBm25(chunk, consultaTokens, estatisticas));
  const vetorial = rankingDescendente(chunks, (chunk) => cosseno(chunk.embedding, embeddingConsulta));
  const acumulado = new Map(chunks.map((chunk) => [chunk.id, { chunk, score: 0, lexical: 0, semantica: 0, exata: false }]));
  lexical.forEach((item, indice) => {
    const alvo = acumulado.get(item.chunk.id);
    alvo.lexical = item.score;
    if (item.score > 0) alvo.score += 1 / (RRF_K + indice + 1);
  });
  vetorial.forEach((item, indice) => {
    const alvo = acumulado.get(item.chunk.id);
    alvo.semantica = item.score;
    if (item.score > 0) alvo.score += 1 / (RRF_K + indice + 1);
  });
  for (const alvo of acumulado.values()) {
    const exataId = alvo.chunk.ids.some((id) => consultaIds.has(id));
    const exataCaminho = termosCaminho.some((termo) => normalizar(alvo.chunk.arquivo).includes(termo));
    if (exataId || exataCaminho) {
      alvo.exata = true;
      alvo.score += 1;
    }
  }
  return [...acumulado.values()].sort((a, b) => b.score - a.score || a.chunk.id.localeCompare(b.chunk.id));
}

function ponteiro(item) {
  const encontradoPor = [];
  if (item.exata) encontradoPor.push("exata");
  if (item.lexical > 0) encontradoPor.push("lexical");
  if (item.semantica > 0) encontradoPor.push("semantica");
  return {
    arquivo: item.chunk.arquivo,
    linhas: [item.chunk.linha_inicio, item.chunk.linha_fim],
    secao: item.chunk.secao,
    encontrado_por: encontradoPor,
    sha256_arquivo: item.chunk.sha256_arquivo,
  };
}

async function indexar() {
  const arquivos = listarArquivos();
  const chunks = arquivos.flatMap((relativo) => criarChunks(relativo, fs.readFileSync(path.join(RAIZ, relativo), "utf8")));
  for (let inicio = 0; inicio < chunks.length; inicio += BATCH_EMBEDDINGS) {
    const lote = chunks.slice(inicio, inicio + BATCH_EMBEDDINGS);
    const vetores = await embeddings(lote.map((chunk) => `${chunk.arquivo}\n${chunk.secao}\n${chunk.texto}`));
    lote.forEach((chunk, i) => { chunk.embedding = vetores[i]; });
    process.stderr.write(`[RAG] embeddings ${Math.min(inicio + lote.length, chunks.length)}/${chunks.length}\r`);
  }
  process.stderr.write("\n");
  // O texto serve apenas para produzir o embedding. A projecao persistida guarda termos
  // derivados e ponteiros, nunca uma segunda copia legivel do corpus canonico.
  for (const chunk of chunks) delete chunk.texto;
  const indice = {
    versao: 1,
    gerado_em: new Date().toISOString(),
    comando: "npm run research:rag:index",
    modelo: MODELO,
    arquivos: arquivos.length,
    chunks: chunks.length,
    dimensoes: chunks[0]?.embedding?.length || 0,
    conteudo_fonte_persistido: false,
    corpus: { arquivos_raiz: ARQUIVOS_RAIZ, diretorios: DIRETORIOS, prefixos_excluidos: PREFIXOS_EXCLUIDOS, diretorios_excluidos: [...DIRETORIOS_EXCLUIDOS] },
    estatisticas: prepararEstatisticas(chunks),
    documentos: chunks,
  };
  fs.mkdirSync(DIRETORIO_INDICE, { recursive: true });
  fs.writeFileSync(ARQUIVO_INDICE, `${JSON.stringify(indice)}\n`, "utf8");
  return { arquivo_indice: posix(path.relative(RAIZ, ARQUIVO_INDICE)), modelo: MODELO, arquivos: arquivos.length, chunks: chunks.length, dimensoes: indice.dimensoes };
}

function carregarIndice() {
  if (!fs.existsSync(ARQUIVO_INDICE)) throw new Error("indice ausente; rode npm run research:rag:index");
  const indice = JSON.parse(fs.readFileSync(ARQUIVO_INDICE, "utf8"));
  if (indice.modelo !== MODELO) throw new Error(`indice usa ${indice.modelo}, mas RAG_EMBED_MODEL pede ${MODELO}; reindexe`);
  return indice;
}

async function buscar({ consulta, papel = null, top = 6 }) {
  if (!consulta?.trim()) throw new Error("--consulta e obrigatoria");
  const limite = Math.max(1, Math.min(12, Number(top) || 6));
  const indice = carregarIndice();
  const consultaComPapel = papel ? `${consulta}\npapel: ${papel}` : consulta;
  const consultaExata = idsEm(consulta).length > 0 || tokens(consulta).some((termo) => termo.includes("/") || /\.(?:md|js|json)$/.test(termo));
  const vetor = consultaExata ? new Array(indice.dimensoes).fill(0) : (await embeddings([consultaComPapel], indice.modelo))[0];
  const ranking = fundirRankings(indice.documentos, consultaComPapel, vetor, indice.estatisticas);
  const resultados = [];
  const porArquivo = new Map();
  for (const item of ranking) {
    const quantidade = porArquivo.get(item.chunk.arquivo) || 0;
    if (quantidade >= 2) continue;
    porArquivo.set(item.chunk.arquivo, quantidade + 1);
    resultados.push(ponteiro(item));
    if (resultados.length >= limite) break;
  }
  return {
    consulta,
    papel,
    modelo: indice.modelo,
    modo: consultaExata ? "exata_lexical" : "hibrida",
    top: limite,
    resultados,
    limite: "ponteiros candidatos; confirme cada resultado na fonte antes de sustentar afirmacao",
  };
}

function argumentos(argv) {
  const saida = { comando: argv[0] || "status" };
  for (let i = 1; i < argv.length; i += 1) {
    const chave = argv[i];
    if (!chave.startsWith("--")) continue;
    saida[chave.slice(2).replace(/-/g, "_")] = argv[i + 1];
    i += 1;
  }
  return saida;
}

async function main(argv = process.argv.slice(2)) {
  const args = argumentos(argv);
  if (args.comando === "indexar") console.log(JSON.stringify(await indexar(), null, 2));
  else if (args.comando === "buscar") console.log(JSON.stringify(await buscar({ consulta: args.consulta, papel: args.papel || null, top: args.top }), null, 2));
  else if (args.comando === "status") {
    const existe = fs.existsSync(ARQUIVO_INDICE);
    const indice = existe ? JSON.parse(fs.readFileSync(ARQUIVO_INDICE, "utf8")) : null;
    console.log(JSON.stringify({ indice: existe ? posix(path.relative(RAIZ, ARQUIVO_INDICE)) : null, modelo_configurado: MODELO, modelo_indexado: indice?.modelo || null, arquivos: indice?.arquivos || 0, chunks: indice?.chunks || 0 }, null, 2));
  } else throw new Error("uso: rag-piloto.js status | indexar | buscar --consulta <texto> [--papel <papel>] [--top 1..12]");
}

if (require.main === module) {
  main().catch((erro) => {
    console.error(`[RAG-PILOTO] ${erro.message}`);
    process.exit(1);
  });
}

module.exports = { buscar, criarChunks, fundirRankings, idsEm, indexar, listarArquivos, normalizar, ponteiro, prepararEstatisticas, tokens };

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
// T-328: as origens legadas moram em `fontes/fontes-legadas/`; linha de ledger que ainda diz `fontes-legadas/...`
// resolve por compatibilidade (lib/legado.js), sem reescrever a linha.
const { resolverCompat } = require("../../lib/legado.js");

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
        const origem = record.origem_legada.replace(/`/g, "");
        let legacy = resolveInside(projectRoot, origem);
        if (!fs.existsSync(legacy)) legacy = resolveInside(projectRoot, resolverCompat(projectRoot, origem).relativo);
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

// T-328 (pedido do dono, 2026-12-09): as oito raizes de fonte (`fontes-legadas/` e as `fontes-tNNN/`)
// deixaram a raiz do repositorio e moram sob `fontes/`, com o nome interno preservado:
// `fontes/fontes-legadas/`, `fontes/fontes-t225/` ... O nome interno preservado e o ponto: toda
// citacao historica `fontes-legadas/x` ou `fontes-tNNN/x` e SUFIXO do caminho novo, e por isso a
// compatibilidade se escreve em UM lugar so, aqui, sem reescrever registro datado (`AGENTS.md`
// §2.4). A regra e `resolverCompat`: o caminho como esta escrito; se nao existe e e do padrao
// antigo, o mesmo caminho com o prefixo `fontes/`.
//
// O que cada lado faz:
//  - LER por compatibilidade (wikilink, `origem_legada` do ledger, caminho de manifesto): aceita o
//    nome antigo e o novo. Nao ha reescrita das linhas existentes do ledger.
//  - GRAVAR (`relativoLegado`, `raizDuravel`): grava o caminho NOVO quando o arquivo esta la.
//  - CRIAR ou RECONHECER raiz de copia congelada: so o padrao `fontes/fontes-tNNN/`
//    (`RAIZ_COPIA_CONGELADA`, regex ancorada). `fontes/<outra-coisa>/` e recusado, e a pasta
//    `fontes-tNNN/` na raiz do projeto deixa de ser reconhecida (e `validar.js` a acusa).
//
// NAO cobre (declarado em `research/tarefas/T-328/outbox/resultado.md`): comando de shell e script que
// montam o caminho antigo por conta propria (`node x.js fontes-t225/...`, `path.join(root,
// "fontes-t225")`) — compatibilidade vale para quem passa por esta funcao, nao para quem concatena;
// caminho com caixa diferente (`Fontes-Legadas/`) nao casa o padrao; e citacao relativa (`../fontes-...`).

// Nomes LOGICOS das raizes legadas, na ordem de preferencia. `legacy` primeiro porque e onde o legado
// estaria; `fontes-legadas` e a copia preservada das 547 origens declaradas.
const NOMES_LEGADOS = ["legacy", "obsidian", "fontes-legadas"];

// Onde cada nome logico pode estar em disco, do mais novo para o mais antigo. `fontes-legadas`
// tem duas moradas: `fontes/fontes-legadas` (vigente) e `fontes-legadas` (anterior a T-328).
const MORADAS = {
  legacy: ["legacy"],
  obsidian: ["obsidian"],
  "fontes-legadas": ["fontes/fontes-legadas", "fontes-legadas"],
};

// A ORDEM importa e nao pode ser invertida (e ja era assim antes de T-328): a copia preservada contem apenas as
// origens DECLARADAS no manifesto, nao a arvore legada inteira. Promove-la enquanto `legacy/` existe encolheria
// silenciosamente o que varreduras recursivas enxergam; por isso ela entra por ULTIMO, e a morada nova
// (`fontes/fontes-legadas`) antes da antiga, que so existe numa arvore ainda nao movida.
// Lista plana das moradas candidatas, na ordem de preferencia de `raizLegada`. `legacy/` e `obsidian/`
// nao existem mais; ficam porque a regra de `AGENTS.md` §4 manda tratar raiz ausente como nao resolvida,
// nao como erro.
const RAIZES = ["legacy", "obsidian", "fontes/fontes-legadas", "fontes-legadas"];

// As moradas da copia PRESERVADA (parcial: so as origens declaradas), para quem precisa saber se a raiz
// que respondeu e a arvore inteira (`brain.js`, `auditar-escala.js`).
const RAIZES_PRESERVADAS = ["fontes/fontes-legadas", "fontes-legadas"];

// Padrao do NOME ANTIGO de raiz de fonte: `fontes-legadas` ou `fontes-tNNN`, ancorado, minusculo. E o
// unico que a compatibilidade completa com o prefixo `fontes/`.
const CITACAO_ANTIGA = /^(?:fontes-legadas|fontes-t\d+)(?:\/|$)/;

// Padrao NOVO de raiz de copia congelada, ancorado: so `fontes/fontes-tNNN`, minusculo (FLUXO.md §10).
const NOME_COPIA_CONGELADA = /^fontes-t\d+$/;
const RAIZ_COPIA_CONGELADA = /^fontes\/fontes-t\d+$/;

// `fontes/<nome>` com nome conhecido: o que pode existir como filho direto de `fontes/`.
function nomeDeRaizDeFonte(nome) {
  return nome === "fontes-legadas" || NOME_COPIA_CONGELADA.test(nome);
}

const comBarras = (valor) => String(valor).replace(/\\/g, "/");

// Tira o prefixo `fontes/` quando vem antes de uma raiz de fonte: o NOME CANONICO usado para comparar
// citacao antiga e nova (`fontes/fontes-legadas/x` -> `fontes-legadas/x`). Nao toca em mais nada.
function nomeCanonico(relativo) {
  const r = comBarras(relativo);
  const m = r.match(/^fontes\/((?:fontes-legadas|fontes-t\d+)(?:\/.*)?)$/);
  return m ? m[1] : r;
}

// A regra de compatibilidade. Devolve `{ relativo, absoluto, compat }`: o caminho como esta escrito se
// existe; senao, se e do padrao antigo, o caminho com prefixo `fontes/` se ESSE existe (`compat: true`);
// senao o pedido intacto (quem chamou decide o que fazer com inexistente). Nao aceita `..`, caminho
// absoluto nem caixa diferente, e nunca devolve caminho fora de `projectRoot`.
function resolverCompat(projectRoot, relativo) {
  const rel = comBarras(relativo).replace(/^\.\//, "");
  const intacto = { relativo: rel, absoluto: path.join(projectRoot, ...rel.split("/")), compat: false };
  if (!rel || path.isAbsolute(rel) || rel.split("/").some((parte) => parte === "..")) return intacto;
  if (fs.existsSync(intacto.absoluto)) return intacto;
  if (!CITACAO_ANTIGA.test(rel)) return intacto;
  const novo = `fontes/${rel.replace(/\/$/, "")}`;
  const absoluto = path.join(projectRoot, ...novo.split("/"));
  return fs.existsSync(absoluto) ? { relativo: novo, absoluto, compat: true } : intacto;
}

// Partes de um caminho sob raiz legada, aceitando as DUAS formas de `fontes-legadas`:
// `fontes-legadas/x` e `fontes/fontes-legadas/x`. `root` e o nome LOGICO.
function partesLegadas(relativo) {
  const partes = comBarras(relativo).split("/");
  const inicio = partes[0] === "fontes" && partes[1] === "fontes-legadas" ? 1 : 0;
  const root = partes[inicio];
  const cauda = partes.slice(inicio + 1);
  return NOMES_LEGADOS.includes(root) && cauda.length ? { root, tail: cauda.join("/") } : null;
}

// Caminhos candidatos, em ordem, para um pedido sob raiz legada: o pedido como escrito; as outras moradas
// do mesmo nome logico; depois as outras raizes (a ordem que `resolverAliasLegado` ja tinha).
function candidatosLegados(relativo) {
  const p = partesLegadas(relativo);
  if (!p) return [];
  const escrito = comBarras(relativo);
  const mesmas = MORADAS[p.root].map((m) => `${m}/${p.tail}`);
  const outras = NOMES_LEGADOS.filter((n) => n !== p.root).flatMap((n) => MORADAS[n]).map((m) => `${m}/${p.tail}`);
  return [...new Set([escrito, ...mesmas, ...outras])];
}

// A raiz que existe em disco. Sem nenhuma delas, devolve a preferida: quem chamar vai falhar
// ao ler, e falhar apontando para `legacy/` diz a verdade sobre o que se esperava encontrar.
function raizLegada(projectRoot) {
  return RAIZES.find((raiz) => fs.existsSync(path.join(projectRoot, ...raiz.split("/")))) || RAIZES[0];
}

// Caminho absoluto dentro do legado: caminhoLegado(root, "brain", "REGISTRY.md").
function caminhoLegado(projectRoot, ...partes) {
  return path.join(projectRoot, ...raizLegada(projectRoot).split("/"), ...partes);
}

// A raiz DURAVEL de um arquivo especifico: a que vai continuar existindo depois de `legacy/`
// ser excluida. Preferencia pela copia preservada **quando aquele arquivo esta la** — e nao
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
//
// T-328: a morada vigente e `fontes/fontes-legadas`; a anterior (`fontes-legadas`) so responde
// numa arvore ainda nao movida. As linhas JA gravadas no ledger com o nome antigo nao sao
// reescritas: `resolverCompat` as resolve.
function raizDuravel(projectRoot, ...partes) {
  if (partes.length) {
    for (const preservada of RAIZES_PRESERVADAS) {
      if (fs.existsSync(path.join(projectRoot, ...preservada.split("/"), ...partes))) return preservada;
    }
  }
  return raizLegada(projectRoot);
}

// O mesmo, em forma relativa com barras normais — que e como o ledger e os dossies gravam.
// Grava a raiz DURAVEL de proposito: valor persistido tem de sobreviver a exclusao de
// `legacy/`. Quem quer saber onde o arquivo esta AGORA usa `caminhoLegado`, que continua
// resolvendo pela raiz viva.
function relativoLegado(projectRoot, ...partes) {
  return [raizDuravel(projectRoot, ...partes), ...partes].join("/");
}

// Raizes de copia congelada existentes em disco, no padrao NOVO e so nele: `fontes/fontes-tNNN`.
// Devolve caminhos absolutos ordenados. `fontes/<outra-coisa>` nao entra.
function raizesDeCopiaCongelada(projectRoot) {
  const base = path.join(projectRoot, "fontes");
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base, { withFileTypes: true })
    .filter((e) => e.isDirectory() && NOME_COPIA_CONGELADA.test(e.name))
    .map((e) => path.join(base, e.name))
    .sort();
}

// O que esta FORA do padrao em relacao a `fontes/`: filhos de `fontes/` que nao sao `fontes-legadas` nem
// `fontes-tNNN` (arquivo ou pasta) e pastas `fontes-tNNN` na raiz do projeto (lugar antigo, que nao e
// mais reconhecido). `fontes-legadas/` na raiz NAO entra: a arvore ainda nao movida continua legivel
// por compatibilidade, e a fase `legado` da propriedade nao depende do lugar.
function foraDoPadraoDeFontes(projectRoot) {
  const achados = [];
  const base = path.join(projectRoot, "fontes");
  if (fs.existsSync(base)) {
    for (const e of fs.readdirSync(base, { withFileTypes: true })) {
      if (!(e.isDirectory() && nomeDeRaizDeFonte(e.name))) achados.push({ caminho: `fontes/${e.name}`, motivo: "fora do padrao: so fontes/fontes-legadas/ e fontes/fontes-tNNN/ existem sob fontes/" });
    }
  }
  if (fs.existsSync(projectRoot)) {
    for (const e of fs.readdirSync(projectRoot, { withFileTypes: true })) {
      if (e.isDirectory() && NOME_COPIA_CONGELADA.test(e.name)) achados.push({ caminho: e.name, motivo: `raiz de copia congelada no lugar antigo; o caminho vigente e fontes/${e.name}/` });
    }
  }
  return achados;
}

module.exports = {
  CITACAO_ANTIGA, NOME_COPIA_CONGELADA, NOMES_LEGADOS, RAIZ_COPIA_CONGELADA, RAIZES, RAIZES_PRESERVADAS,
  candidatosLegados, caminhoLegado, foraDoPadraoDeFontes, nomeCanonico, nomeDeRaizDeFonte, partesLegadas,
  raizDuravel, raizLegada, raizesDeCopiaCongelada, relativoLegado, resolverCompat,
};

## research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.censo-de-duplicacao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// O GERADOR DOS NUMEROS QUE DECIDIRAM O ESCOPO DE T-151.
//
// Existe porque na primeira entrega ele NAO existia: os numeros que cortaram
// `research/tarefas` (83,0% de duplicacao interna) e `research/linhagens` (92,8% identico a
// `fontes-legadas`) estavam so em prosa no `resultado.md` e em comentario de
// `indexar-corpus.js`. Numero que decide escopo e nao tem programa que o regenere e
// nao-verificado (papel `agente-cientifico` secao 6). Devolucao formal de T-151, evento
// 000010, defeito F1.
//
// NAO TOCA A REDE e nao gasta Ollama: e so `criarChunks` + `sha256`. E por isso que a
// decisao de escopo e barata — da para medir o corpus inteiro (incluindo o que NAO vai ser
// indexado) antes de gastar um unico embedding.
//
// A chunkagem e a do piloto (`research/ferramentas/rag-piloto.js`), por `require`, a MESMA
// que `indexar-corpus.js` usa. Se as duas divergissem, a contagem de chunks deste censo nao
// seria a contagem de chunks do indice.
//
// AS TRES GRANDEZAS, e elas sao diferentes (papel secao 6: todo numero nomeia a quantidade
// exata que representa):
//
//   chunks               contagem bruta de chunks produzidos pelo diretorio
//   textos_distintos     contagem de sha256 distintos do CAMPO `texto` do chunk
//   duplicacao_interna   1 - textos_distintos/chunks, DENTRO do diretorio
//   identicos_a_<X>      dos textos DISTINTOS do diretorio, quantos tem sha256 identico a
//                        algum chunk de <X> — e cruzamento entre diretorios, nao interno
//
// `duplicacao_interna` e `identicos_a_*` respondem perguntas diferentes e nao se somam:
// a primeira mede quanto o diretorio repete a si mesmo, a segunda quanto ele repete outro.
//
// USO
//   node censo-de-duplicacao.js                       # censo do escopo padrao de T-151
//   node censo-de-duplicacao.js --cruzar research/tarefas::TODOS_OS_OUTROS
//   node censo-de-duplicacao.js --cruzar research/linhagens::fontes-legadas
//   node censo-de-duplicacao.js --dirs a,b,c          # sobrescreve a lista de diretorios

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "../../../../..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));

// O corpus e VIVO: tres agendas autonomas escrevem nele o tempo todo. Sem ancora, um censo
// publicado hoje nao pode ser conferido amanha — foi assim que os 83,0% da primeira entrega
// ficaram sem populacao recuperavel. `execFileSync` com argumentos separados (papel 6.5).
function gitSha() {
  try { return execFileSync("git", ["-C", RAIZ, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(); }
  catch { return null; }
}

// Os 15 diretorios que `indexar-corpus.js` declara indexados. O agregado de descarte por
// nome so faz sentido DENTRO deles: e ali que o usuario acredita que a busca olhou.
const ESCOPO_INDEXADO = [
  "research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas",
  "research/evidencias", "research/oportunidades", "research/revisoes", "research/labs",
  "research/entregas", "research/zeladoria", "research/projecoes", "research/migracao",
  "research/contexto", "artigos", "fontes-legadas",
];

// As MESMAS regras de elegibilidade de `indexar-corpus.js`, replicadas aqui de proposito:
// o censo mede tambem os diretorios que o indexador NAO varre, entao nao da para reusar
// `listarArquivos` dele, que ja tem a lista de corpus embutida. As duas listas de extensao e
// de descarte tem de continuar iguais — se divergirem, o censo mede outro corpus que o
// indice, e a decisao de escopo passa a repousar sobre uma populacao que nao e a indexada.
const EXTENSOES = new Set([".md", ".js", ".json", ".tex"]);
const PREFIXOS_EXCLUIDOS = [
  "research/governanca/papeis/aposentados/",
  "research/ferramentas/harness/versoes/",
];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules", ".claude"]);
const DESCARTADOS = {
  ".log.md": (nome) => nome.endsWith(".log.md"),
  "benchmark-*.js": (nome) => /^benchmark-.*\.js$/i.test(nome),
};

// Todo diretorio de topo do repositorio que contem texto, indexado ou nao. O censo cobre os
// dois lados porque a decisao de escopo compara quem entra com quem fica de fora.
const DIRETORIOS_PADRAO = [
  "research/tarefas", "research/linhagens", "fontes-legadas", "research/oportunidades",
  "research/revisoes", "research/evidencias", "artigos", "research/projecoes",
  "research/migracao", "research/zeladoria", "research/labs", "research/entregas",
  "research/governanca", "research/ferramentas", "research/schemas", "research/taxonomia",
  "research/contexto",
];

function posix(v) { return v.split(path.sep).join("/"); }
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

function listar(raizRelativa) {
  const achados = [];
  const descartados = { ".log.md": { n: 0, bytes: 0 }, "benchmark-*.js": { n: 0, bytes: 0 } };
  (function visitar(rel) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(e.name) || e.name.startsWith("."))) continue;
      const filho = posix(path.join(rel, e.name));
      if (PREFIXOS_EXCLUIDOS.some((p) => `${filho}/`.startsWith(p))) continue;
      if (e.isDirectory()) { visitar(filho); continue; }
      if (!e.isFile() || !EXTENSOES.has(path.extname(e.name).toLowerCase())) continue;
      let marcado = false;
      for (const [rotulo, teste] of Object.entries(DESCARTADOS)) {
        if (teste(e.name)) {
          descartados[rotulo].n += 1;
          try { descartados[rotulo].bytes += fs.statSync(path.join(RAIZ, filho)).size; } catch { /* ignora */ }
          marcado = true;
          break;
        }
      }
      if (!marcado) achados.push(filho);
    }
  })(raizRelativa);
  return { arquivos: achados.sort(), descartados };
}

// Devolve, por diretorio: contagem de chunks, bytes de texto, Set dos sha256 distintos, e a
// contagem de arquivos descartados pelas duas regras de exclusao por nome.
function censoDe(dirRelativo) {
  const { arquivos, descartados } = listar(dirRelativo);
  const distintos = new Set();
  let chunks = 0;
  let bytesTexto = 0;
  for (const rel of arquivos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) {
      chunks += 1;
      bytesTexto += Buffer.byteLength(c.texto, "utf8");
      distintos.add(sha256(c.texto));
    }
  }
  return {
    diretorio: dirRelativo,
    arquivos: arquivos.length,
    chunks,
    bytes_texto: bytesTexto,
    mb_texto: bytesTexto / 1e6,
    chunks_por_arquivo: arquivos.length ? chunks / arquivos.length : 0,
    textos_distintos: distintos.size,
    duplicacao_interna: chunks ? 1 - distintos.size / chunks : 0,
    descartados_por_nome: {
      ".log.md": descartados[".log.md"],
      "benchmark-*.js": descartados["benchmark-*.js"],
    },
    _distintos: distintos,
  };
}

function main() {
  const args = process.argv.slice(2);
  const flag = (n, p) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : p; };
  const dirs = String(flag("dirs", DIRETORIOS_PADRAO.join(","))).split(",").map((s) => s.trim()).filter(Boolean);

  const censos = dirs.map(censoDe);
  const porDir = {};
  for (const c of censos) {
    const { _distintos, ...publico } = c;
    porDir[c.diretorio] = publico;
  }

  // Cruzamentos. `A::B` conta quantos dos textos DISTINTOS de A existem tambem em B;
  // `A::TODOS_OS_OUTROS` usa a uniao de todos os outros diretorios do censo como B.
  const cruzamentos = {};
  const pedidos = args.reduce((acc, a, i) => (a === "--cruzar" && args[i + 1] ? acc.concat(args[i + 1]) : acc), []);
  const padrao = ["research/tarefas::TODOS_OS_OUTROS", "research/linhagens::fontes-legadas"];
  for (const pedido of (pedidos.length ? pedidos : padrao)) {
    const [a, b] = pedido.split("::");
    const ca = censos.find((c) => c.diretorio === a);
    if (!ca) continue;
    let alvo;
    if (b === "TODOS_OS_OUTROS") {
      alvo = new Set();
      for (const c of censos) if (c.diretorio !== a) for (const h of c._distintos) alvo.add(h);
    } else {
      const cb = censos.find((c) => c.diretorio === b);
      if (!cb) continue;
      alvo = cb._distintos;
    }
    let n = 0;
    for (const h of ca._distintos) if (alvo.has(h)) n += 1;
    cruzamentos[pedido] = {
      textos_distintos_de_a: ca._distintos.size,
      identicos_em_b: n,
      fracao: ca._distintos.size ? n / ca._distintos.size : 0,
      exclusivos_de_a: ca._distintos.size - n,
    };
  }

  const totais = censos.reduce((acc, c) => ({
    arquivos: acc.arquivos + c.arquivos,
    chunks: acc.chunks + c.chunks,
    mb_texto: acc.mb_texto + c.mb_texto,
  }), { arquivos: 0, chunks: 0, mb_texto: 0 });

  // Agregado do que `listarArquivos()` descarta POR NOME dentro dos diretorios que a
  // ferramenta declara indexados. A primeira entrega nao publicava este numero em lugar
  // nenhum — nem em NAO_INDEXADO, nem no `limite` que o usuario le ao receber abstencao.
  const descarteNoEscopo = { ".log.md": { n: 0, bytes: 0 }, "benchmark-*.js": { n: 0, bytes: 0 }, por_diretorio: {} };
  for (const dir of ESCOPO_INDEXADO) {
    const c = censos.find((x) => x.diretorio === dir) || censoDe(dir);
    const d = c.descartados_por_nome;
    if (d[".log.md"].n || d["benchmark-*.js"].n) descarteNoEscopo.por_diretorio[dir] = d;
    for (const k of [".log.md", "benchmark-*.js"]) {
      descarteNoEscopo[k].n += d[k].n;
      descarteNoEscopo[k].bytes += d[k].bytes;
    }
  }
  descarteNoEscopo[".log.md"].mib = +(descarteNoEscopo[".log.md"].bytes / 1048576).toFixed(3);

  console.log(JSON.stringify({
    gerado_por: "research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js",
    comando: `node censo-de-duplicacao.js ${args.join(" ")}`.trim(),
    gerado_em: new Date().toISOString(),
    git_head: gitSha(),
    corpus_e_vivo: "o repositorio muda entre corridas; este censo vale para o git_head acima e "
      + "so e conferivel contra ele. Numero de censo sem ancora nao e reproduzivel.",
    chunkagem: "criarChunks de research/ferramentas/rag-piloto.js (a mesma de indexar-corpus.js)",
    elegibilidade: "extensoes .md/.js/.json/.tex; descarta *.log.md e benchmark-*.js; "
      + "exclui research/governanca/papeis/aposentados/ e research/ferramentas/harness/versoes/",
    grandezas: {
      chunks: "contagem bruta de chunks",
      bytes_texto: "soma de Buffer.byteLength(chunk.texto) — NAO e o tamanho dos arquivos",
      textos_distintos: "sha256 distintos do campo texto do chunk",
      duplicacao_interna: "1 - textos_distintos/chunks, dentro do diretorio",
      "cruzamentos[A::B].fracao": "dos textos DISTINTOS de A, fracao com sha256 tambem presente em B",
    },
    totais,
    descartados_por_nome_no_escopo_indexado: descarteNoEscopo,
    por_diretorio: porDir,
    cruzamentos,
  }, null, 2));
}

if (require.main === module) main();

module.exports = { censoDe, listar, EXTENSOES, DESCARTADOS };

## research/tarefas/T-151/outbox/resultado.md

---
id: T-151-resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
tarefa_id: T-151
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# T-151 — o índice RAG cobria 0,37% do corpus textual; o conserto foi medido, não argumentado

**Estado de execução:** `passou`
**Rigor alcançado:** R2 (medição instrumental reprodutível sobre população declarada; não há
claim científico nesta tarefa — `classe: plataforma`).

> Esta entrega **não promove claim, não classifica e não integra**. A barra de promoção é
> `AGENTS.md` §2.5 e quem a atravessa é o `revisor-integrador`. Os dois documentos
> científicos que aparecem aqui (`C-090` e `paper_spectralsquarefree.tex`) entram como **alvo
> de recuperação**: a pergunta é *"a busca os encontra?"*, nunca *"o que eles afirmam é
> verdade?"*.

---

## Reentrega — o que mudou depois da devolução formal

Devolvida em `em_conformidade → devolvida` pelo `revisor-integrador` (evento `000010`,
`sub-agente-1-s`), **eixo rito**: os três critérios de morte passam e foram verificados três
vezes por caminhos independentes. Quatro defeitos formais, todos na `outbox/` e **nenhum
exigindo reindexar**. Reproduzi os quatro antes de consertar; os comandos e as saídas estão nas
seções.

| defeito | o que era | reproduziu? | o que mudou |
|---|---|---|---|
| **F1** — condição 1 da barra | os números que decidem o escopo, e a tabela de vazão, sem programa publicado | **sim** — nenhum gerador existia; `censo-de-chunks.json` não contém nenhum daqueles números | 4 geradores novos em `outbox/codigo/`, com comando, `git HEAD` e saída bruta (§2, §3, §4.1, §6.2) |
| **F2** — relatório ≠ saída bruta | §4.1 publicava `381 MiB / 106 MiB`; a tabela, `260 / 73` para o mesmo corpus | **sim**, e achei um **terceiro** par (`26.356 chunks / 387 MB / 108 MB`, em `indexar-corpus.js:22`) | a extrapolação passou a ser **saída de programa**, com o nº de chunks lido do índice (§4.1) |
| **F3** — exclusão não declarada | `*.log.md` e `benchmark-*.js` descartados **dentro** dos diretórios indexados, declarados em lugar nenhum | **sim** — **990** `.log.md` (1,674 MiB) + 4 `benchmark-*.js`; e `Graphify` só existe em dois `.log.md` | declarados em `NAO_INDEXADO` e no texto de `limite` que o usuário lê (§5) |
| **F4** — o texto do usuário estava errado | *"erra ~1/10, tipicamente por erro de digitação"* | **sim, exato** — **4/21 = 19,0%**, termos `graphify`, `enviar`, `limitam`, `ligam`, **zero** por digitação | número e causa trocados em `buscar-corpus.js` (saída e cabeçalho) e na §6.2; a promessa de "se conserta sozinha na leitura" foi retirada |

**Divergência registrada, e é uma só.** A sugestão do integrador para F2 era *"corrigir a
extrapolação para a da tabela ou publicar a entrada que gera 381/106"*. Corrigi para a da
tabela **e fui além**, porque parar ali publicaria outro número enganoso: os `0,04 s` da tabela
contam **só o arquivo de vetores**, e `carregar()` também lê `meta` e `léxico` a cada processo
novo (`RC-T-151` ACHADO 2). O gerador publica **as duas razões de carga** — 45,7× (vetores) e
**5,9× (o que a consulta paga)** — e a §4.1 cita a segunda. Trocar 381 por 260 sem isso teria
consertado a aritmética e mantido a leitura errada.

Onde uma medição **minha** contradiz o texto — as 20 threads de `llama-server` contra a
inferência "o processo é monothread" — a correção entrou, porque publicar afirmação que a
própria saída desmente é o defeito F2 com outro nome.

## Terceira reentrega — as duas afirmações que a segunda deixou de pé

Devolvida de novo em `em_conformidade → devolvida` (evento `000016`, `sub-agente-1-s`), **eixo
rito**, por dois defeitos: a §2 e a §7 anomalia 2 publicavam em negrito *"a vazão é limitada por
caractere, não por chunk"*, e a §6.1 publicava a robustez a paráfrase sem dizer para qual alvo
ela vale.

**Retiro o motivo que dei na volta anterior**, que era *"os achados 4 e 6 são de mérito e quem os
resolve é um `revisor-critico`, não o executor"*. Ele não se sustenta: o mérito **foi** julgado,
por dois atores distintos e no mesmo sentido — `agente-2` dentro de `RC-T-151` (achado 4 original
e remedição) e `agente-1` no evento `000015` desta tarefa —, e os dois pediram a **mesma** frase.
Aplicar no relatório o texto que o crítico já mediu não é julgar; deixar de aplicá-lo é publicar
o que a própria saída bruta desmente, que é o defeito F2 com um terceiro nome. A distinção que eu
usei — mérito × rito — separa **quem decide**, não **quem digita**; ela não me autorizava a
manter no documento uma afirmação medida como falsa quatro vezes.

| defeito | onde | o que era | o que mudou |
|---|---|---|---|
| **F5** — afirmação refutada pela própria saída | §2 e §7 anomalia 2 | *"a vazão é limitada por caractere"*, sustentada por `chars/s` *"estável em ~4.400–5.100"* | as duas passam a publicar o **modelo afim** e a declarar a faixa em que `chars/s` foi medido |
| **F6** — limite medido não declarado | §6.1 (e §0) | a tabela do critério 1 traz os dois alvos no top 10, sem ressalva | §6.1 declara que a robustez a paráfrase foi verificada para **um** alvo, com as consultas verbatim; §0 recebe errata datada, sem reescrever o pré-registro |

**Reproduzi os dois antes de editar** (papel §9.1), e as duas conferências estão nas seções: uma
corrida nova de `medir-vazao-ollama.js` e quatro paráfrases novas por `buscar-corpus.js`. Nenhum
número que já reproduzia foi tocado, nada foi reindexado e nenhum gerador foi alterado nesta
volta.

---

## 0. Hipótese pré-registrada

- **Hipótese:** se o corpus de precedência for indexado por embedding, então uma consulta em
  linguagem natural pela afirmação de `OP-591` recupera `C-090` e/ou
  `paper_spectralsquarefree.tex`, **porque** o modo de falha medido é de *notação* (o preprint
  escreve `E(e^u)e^{-u/4}` e `\zeta(2s)`; a busca lexical procurava `gamma/2` e `x^{-1/4}`) e
  embedding é insensível à grafia.
- **Predição:** ao consultar sem citar `C-090`, `gamma/2` nem nome de arquivo, ao menos um dos
  dois alvos aparece no top 10.
- **Critério de morte:** os três de `OP-602`, pré-registrados pelo dono na `tarefa.md` e
  **não reescritos** por esta entrega. Reproduzidos e julgados na §6.

> **Errata datada — 2026-09-05, terceira reentrega.** O pré-registro acima fica **verbatim**: o
> papel proíbe reescrever pré-registro depois de ver o resultado (§9.1), e o mecanismo que ele
> declara é justamente o que foi posto à prova. O resultado é **parcial, e o texto do bloco não
> distingue os dois alvos**: *"embedding é insensível à grafia"* está demonstrado para
> `paper_spectralsquarefree.tex` e **refutado** para `C-090`, cuja entrada no top 10 depende do
> token literal `squarefree` na consulta. Quatro medições independentes, uma delas minha, na
> §6.1. Onde a hipótese diz "os dois alvos", leia "um deles".

---

## 1. A cobertura, reproduzida — e três correções

Ordem direta: *"Reproduza a medição de cobertura antes de agir. Não aceite de mim."* Feito
antes do congelamento do bundle, por `JSON.parse` de `.rag/index.json` mais varredura
recursiva do disco (`ANEXO C` do `manifesto-montagem.md`).

**O que confere, chunk a chunk:** 80 arquivos → 778 chunks, distribuídos exatamente como
`OP-602` publica (390 `ferramentas`, 250 `governanca`, 62 `schemas`, 46 `taxonomia`, 17
`AGENTS.md`, 11 `MANIFESTO.md`, 2 `package.json`). Índice de 11.411.056 B, `dimensoes: 1024`,
`conteudo_fonte_persistido: false`.

| correção | `OP-602` diz | medido | por quê importa |
|---|---|---|---|
| 1 | cobertura **0,7%** | **0,71%** sobre `.md/.js/.json/.tex` (80 de 11.304) | confere |
| 2 | — | **0,37%** sobre `.md/.tex` (41 de 11.083) | 39 dos 80 arquivos indexados são `.js`/`.json`. Do corpus **textual**, onde mora a precedência, a cobertura é **metade** do que a oportunidade diz. O erro é a favor da tese dela |
| 3 | 10.842 fora | **11.042** fora | o repositório cresceu entre a redação (04/set) e a montagem: `tarefas` 7.252→7.312, `oportunidades` 1.212→1.214. **`rag-piloto.js` só tem `indexar` (rebuild completo) e nenhum caminho incremental — um índice nasce desatualizado** |

**Correção 4, que a oportunidade não viu e que sozinha derruba "é só mudar a lista de
diretórios":** `rag-piloto.js:23` declara `EXTENSOES = new Set([".md", ".js", ".json"])`.
**`.tex` não está na lista.** `paper_spectralsquarefree.tex` — um dos dois alvos do critério de
morte 1 — é invisível ao indexador **por extensão**, antes e independentemente de qualquer
decisão de diretório. Acrescentar `artigos/` sem acrescentar `.tex` não teria mudado nada.

---

## 2. Vazão do Ollama, remedida

`OP-602` declara `2.048 ms/chunk` medido com subagentes rodando, e chama o número de "teto
pessimista, provavelmente por fator grande". Ele é.

**Método:** 60 arquivos do corpus de precedência amostrados deterministicamente (cada
k-ésimo da lista ordenada de `listarArquivos()`), chunkados por `criarChunks` **do próprio
`rag-piloto.js`** — não por texto sintético — para que a distribuição de tamanho seja a real.
Aquecimento de 4 chunks descartado. Gerador: `outbox/codigo/medir-vazao-ollama.js`; saída:
`tabelas/vazao-ollama.txt`.

**Duas corridas, e a diferença entre elas é o resultado mais útil desta seção.**

| corrida | batch 16 | batch 32 | batch 64 | estado da máquina |
|---|--:|--:|--:|---|
| **1** — 2026-09-05 ~03h, script **não publicado**, 584 chunks | 179,6 | 158,3 | 153,4 | jogo (`underlords`) + Chrome; CPU 48%→6% |
| **2** — 04:31Z, `medir-vazao-ollama.js`, 649 chunks | **87,1** | 82,2 | 82,6 | CPU 12%→9%; `cpu/parede = 0,83`, 20 threads |

(ms/chunk. A corrida 2 foi executada duas vezes, 3 min de intervalo: 86,7 e 87,1 no batch 16 —
**0,5% de diferença**. O programa reproduz; o que não reproduz é a máquina.)

**`87,1 ms/chunk` contra `2.048 ms/chunk` do mesmo batch: 23,5× mais rápido** — e a corrida 1,
na máquina carregada, já dava 11,4×. A conclusão de `OP-602` (*"teto pessimista, por fator
grande"*) vale nas duas.

**Estado da máquina e contabilidade de CPU (§5 do papel, `OP-440`):** 12 processadores
lógicos, 23,7 GB de RAM. Na corrida 2, `llama-server` acumulou **136,4 s de CPU** em
**164,9 s de parede**: `cpu/parede = 0,83` — pouco mais de 1 núcleo de 12, num processo de
**20 threads**.

> **Reentrega, defeito F1.** A linha de proveniência da tabela dizia *"Gerado por: script de
> amostragem descrito em resultado.md seção 2"*. Descrição não é programa: para refazer a
> medição era preciso reescrever o script a partir da prosa. O gerador agora existe, e a
> primeira coisa que ele mostrou foi que a corrida 1 **não é reproduzível como número** — a
> mesma amostra determinística, na mesma máquina, 1h30 depois e sem o jogo aberto, roda
> **2,06× mais rápido**. Isso é exatamente o fenômeno que `OP-440` descreve, agora medido em
> vez de afirmado, e é a razão de a tabela publicar estado de máquina e `cpu/parede`. A
> corrida 1 fica registrada dentro do arquivo, marcada como não regenerável.

**A explicação que `OP-602` dá para a própria medição lenta fica não isolada.** A oportunidade
atribui o número lento à contenção por subagentes. O embedding consome pouco mais de um núcleo
de doze (`cpu/parede = 0,83`), mas **isso sozinho não decide nada**: `llama-server` tem 20
threads, e `cpu/parede ≈ 1` num processo multithread é tanto a assinatura de "não disputa"
quanto a de "está faminto por CPU". A corrida 2 mostra que a diferença entre as duas corridas
é de máquina; **qual** parte da carga (jogo, Chrome, agendas concorrentes, ou nenhuma delas)
produz o fator continua **não isolada**. O que está estabelecido é o número novo, não o
diagnóstico do antigo. *(Correção da primeira entrega, que inferia "o processo é monothread"
de `cpu/parede ≈ 0,92`: medido, são 20 threads. `RC-T-151` ACHADO 3 pegou a mesma inferência e
rodou o teste discriminante — 11 processos ocupando CPU em 12 núcleos degradam a vazão em
`0,99×`.)*

**Ressalva, e ela corta nos dois sentidos:** a taxa observada durante a indexação real
**variou de 283 a 115 ms/chunk dentro da mesma corrida**, terminando em **115,3 ms/chunk de
média** sobre os 18.624 chunks. Ela começou acima da amostra (o corpus completo tem chunks
maiores: `.tex` e `fontes-legadas` têm linhas longas que enchem o teto de 3.200 caracteres) e
terminou abaixo, conforme a máquina esvaziou — o jogo foi fechado no meio da corrida. Isso é
**variação de carga somada a variação de tamanho de chunk**, e as duas não foram separadas.
**O custo por chunk é afim, e nem `ms/chunk` nem `chars/s` é constante de projeto.**
`ms/chunk ≈ a + b·chars`, com um termo **fixo** por chunk mais um proporcional ao caractere —
três variações controladas de tamanho de chunk (`N = 32` fixo, 200 a 3.200 caracteres) o mediram
independentemente e concordam: `27 + 0,066·chars` (`RC-T-151` ACHADO 4), `19,3 + 0,0681·chars`
com `R² = 0,99983` (remedição de `agente-2` no mesmo parecer) e `23,36 + 0,06916·chars` com
`R² = 0,99938` (`agente-1`, evento `000015` desta tarefa). Nessas três séries `chars/s` **varia
2,22× a 2,6×** — a mesma ordem do fator `2,5×` de `ms/chunk`, então o contraste entre as duas
grandezas não existe; e o modelo proporcional puro (`0,07978·chars`), que é o que "`chars/s`
constante" afirma, tem `SSE` **68,4× pior** que o afim. Pelo ajuste de `agente-1`, o termo fixo
é **29,7%** do custo em 800 chars/chunk, que é a média real deste corpus.

> **Errata da segunda entrega, aplicada nesta volta.** Aqui se lia, em negrito, *"a vazão é
> limitada por caractere, não por chunk — `chars/s` ficou estável em ~4.400–5.100"*. Era falso, e
> a **saída bruta desta própria entrega** já o dizia: `vazao-ollama.txt` mede a corrida 2 em
> **9.181 / 9.723 / 9.676 chars/s a 799 chars/chunk** contra **4.391 / 4.979 / 5.139 a 788** na
> corrida 1 — com o tamanho de chunk praticamente igual, `chars/s` se moveu **2,09×** só por
> estado de máquina, exatamente como `ms/chunk`. Pior: os `~4.400–5.100` publicados vinham da
> corrida 1, que a linha 27 do mesmo arquivo declara **não regenerável**. Mais dois pontos, fora
> da faixa publicada, pelo gerador publicado (`medir-vazao-ollama.js --arquivos 8 --batches 16`):
> **7.401 chars/s a ~633 chars/chunk** (`sub-agente-1-s`, evento `000016`) e **7.286 chars/s a
> 633 chars/chunk, 86,9 ms/chunk** (medido por mim agora, `git HEAD 79c3905c`, CPU 7%/2%,
> `cpu/parede = 0,78`), os dois reproduzindo-se em **1,6%**. Quatro pontos varrem **4.391 a
> 9.723 chars/s** enquanto o tamanho de chunk mal se move: "estável" não é leitura possível da
> saída.

**O limite do que esta seção afirma.** O ajuste afim vale na faixa **200–3.200 caracteres por
chunk**, com `N = 32`, nesta máquina e neste modelo; os coeficientes variam de ~19 a ~27 ms de
termo fixo entre as três séries, e essa dispersão é de carga de máquina, não de modelo. Para
projeto, use o **afim** com a incerteza dos coeficientes; qualquer número único — `ms/chunk` ou
`chars/s` — só vale dentro da faixa de tamanho em que foi medido, e nenhuma das duas grandezas
sobrevive à mudança de carga.

---

## 3. Censo exato de chunks — medido, não extrapolado

`OP-602` projeta ~22.700 chunks aplicando 9,72 chunks/arquivo (a densidade do índice **atual**,
cujo corpus é `.js` grande e norma longa) a um corpus de média 5.087 B/arquivo. O papel chama
isso de ancorar grandeza nova em tabela de grandeza antiga (§3, `OP-447`). Então foi medido,
rodando `criarChunks` sem tocar a rede — **é barato e não gasta Ollama**.

> **Reentrega, defeito F1.** Na primeira entrega estes números existiam **só nesta prosa** e
> num comentário de `indexar-corpus.js`: nenhum programa, comando ou saída bruta foi
> publicado, e a tabela apontada pela §10 (`censo-de-chunks.json`) contém apenas o corpus
> **indexado**, que por construção não inclui os dois diretórios que a decisão de escopo
> corta. Número que decide escopo sem gerador é não-verificado (papel §6). O gerador agora
> existe e a tabela é a saída dele:
>
> ```
> node research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js \
>   > research/tarefas/T-151/outbox/tabelas/censo-de-duplicacao.json
> ```

| diretório | arquivos | chunks | MB de texto | chunk/arq | textos distintos | **% duplicação interna** |
|---|--:|--:|--:|--:|--:|--:|
| research/tarefas | 7.147 | **113.826** | 105,3 | 15,93 | 19.618 | **82,8%** |
| fontes-legadas | 615 | 8.853 | 4,4 | 14,40 | 8.127 | 8,2% |
| research/linhagens | 548 | 8.607 | 5,1 | 15,71 | 8.015 | 6,9% |
| research/oportunidades | 615 | 5.080 | 3,3 | 8,26 | 5.005 | 1,5% |
| research/revisoes | 137 | 1.496 | 1,7 | 10,92 | 1.396 | 6,7% |
| research/evidencias | 96 | 630 | 0,3 | 6,56 | 440 | 30,2% |
| artigos | 53 | 509 | 0,8 | 9,60 | 500 | 1,8% |
| research/projecoes | 32 | 463 | 0,4 | 14,47 | 336 | 27,4% |
| research/migracao | 24 | 275 | 0,3 | 11,46 | 275 | 0,0% |
| research/zeladoria | 50 | 208 | 0,1 | 4,16 | 200 | 3,8% |
| research/labs | 19 | 168 | 0,1 | 8,84 | 147 | 12,5% |
| research/entregas | 12 | 115 | 0,1 | 9,58 | 115 | 0,0% |

Duplicação medida por `sha256` do texto de cada chunk, não por semelhança. A coluna de MB é
**soma de `byteLength` do texto dos chunks**, não tamanho dos arquivos — as duas diferem
porque a chunkagem repete a linha de título de seção.

**A tabela mudou entre a primeira entrega e esta, e a diferença é o próprio defeito.** Os
valores acima são a saída do gerador em `git 63f54ca5`, 2026-09-05T04:18Z. A primeira entrega
publicava 7.248 arquivos / 114.157 chunks / 97,1 MB / 19.439 distintos / 83,0% para
`research/tarefas`, de um script que **não foi publicado** — e sem ele **não é possível saber
qual população aquele 83,0% descrevia**. Testei quatro populações candidatas numa mesma
corrida (04:20Z) e nenhuma reproduz a linha inteira: a regra do indexador dá
7.142 arq / 113.799 chunks / 82,8%; incluindo `.log.md` e `benchmark-*.js`,
7.413 / 114.630 / 82,2%; só `.md` incluindo `.log.md`, 7.253 / 112.709 / **83,0%**; só `.md`
sem `.log.md`, 6.986 / 111.908 / 83,6%. A terceira acerta a porcentagem e erra a contagem de
chunks por 1.448 — não há candidata que feche as duas colunas.

`research/linhagens`, cujo diretório não mudou, **reproduz exatamente** (548 / 8.607 / 8.015 /
7.441 / 92,8%), o que localiza a deriva em `research/tarefas`. E ela é rápida: entre a corrida
de teste (04:20Z) e a publicada (04:35Z) o diretório ganhou 5 arquivos e 27 chunks, sem
ninguém trabalhar nele além das próprias agendas. **A decisão de escopo não se move** — 82,8%
contra 83,0%, e o corte continua o mesmo. O que se move é a possibilidade de conferir, e é por
isso que a saída agora carrega `git_head`.

---

## 4. Os dois argumentos de engenharia do dono, contestados

`OP-602` os declara argumentos, não medições, e manda contestá-los. **Os dois se sustentam — e
os dois estavam pelo motivo secundário.**

### 4.1 "float32 binário em vez de float em JSON" — **CONFIRMADO, e o número que importa não era o citado**

Medido sobre os mesmos 778 chunks reais, convertendo o índice do piloto e cronometrando.
Gerador: `outbox/codigo/medir-formato-indice.js`; saída: `tabelas/formato-json-vs-float32.txt`
(`git 63f54ca5`, mediana de 5 corridas no mesmo processo, cache de página quente).

| | JSON (piloto) | float32 (só vetores) | formato novo (completo) |
|---|--:|--:|--:|
| bytes/chunk (só vetor) | 12.741 | 4.096 | — |
| bytes/chunk (tudo que a consulta lê) | 14.667 | — | 5.461 |
| tempo de carga | 44,4 ms | 0,97 ms | 7,5 ms |
| razão de tamanho contra o JSON | — | **3,58×** | **2,69×** |
| razão de carga contra o JSON | — | 45,7× | **5,9×** |

O dono citou **3,5×** de tamanho e acertou (3,58×). A razão de carga é a que morde o critério
de morte 3, porque `carregar()` relê o índice **a cada processo novo** — e são **duas** razões,
não uma: 45,7× conta só o arquivo de vetores, mas `carregar()` também faz `JSON.parse` de
`meta` e de `lexico`. **A razão que a consulta paga é 5,9×**, e é ela que vale citar.

Extrapolação linear para o corpus escolhido (18.624 chunks lidos de `.rag/corpus-meta.json`),
**calculada pelo programa, não digitada**: JSON **260,5 MiB e ~1,06 s** de carga, contra
**97,0 MiB e ~0,18 s** do formato novo completo (**72,8 MiB e ~0,02 s** se contados só os
vetores). A extrapolação é **otimista para o JSON**: `JSON.parse` degrada com pressão de heap
e a view sobre `Float32Array` não. O índice real, medido e não extrapolado, dá 90,02 MiB e
carga de 102–105 ms (§6.4) — a extrapolação erra por ~8% para cima, o que é o esperado de uma
regra linear.

> **Reentrega, defeito F2.** A primeira entrega publicava aqui *"JSON 381 MiB e ~2,4 s, contra
> float32 106 MiB e ~0,06 s"*, enquanto a própria saída bruta publicava 260 MiB / 73 MiB para
> o mesmo corpus de 18.624 chunks. **A tabela reproduzia e o relatório não** (fator 1,46),
> e não existe entrada publicada que gere 381/106. Havia ainda um **terceiro** par
> incompatível no comentário de `indexar-corpus.js` — *"26.356 chunks … 387 MB contra
> 108 MB"* —, aritmeticamente correto para um corpus que nunca existiu no disco. Os três pares
> vinham de extrapolação feita à mão em momentos diferentes. Agora a multiplicação é do
> computador e o número de chunks vem do índice; não há onde digitar errado. O `68,2 ms` da
> primeira entrega também não reproduz — esta corrida mede 44,4 ms de mediana sobre 5, e a
> diferença é estado de máquina (§2), não formato.

Custo de precisão, medido: erro de arredondamento f64→f32 **máx. 7,44e-9**, médio 5,15e-10,
por componente do vetor normalizado — sobre cossenos de ordem 0,5 é ~1e-8 relativo,
irrelevante para ordenar ranking.

### 4.2 "não indexar `research/tarefas`" — **CONFIRMADO, e mais forte do que o argumento dado**

O dono argumenta *"bundles congelados que duplicam conteúdo"*. Medido por
`censo-de-duplicacao.js` (`git 63f54ca5`): `research/tarefas` tem **113.826 chunks para 19.618
textos distintos — 82,8% de duplicação interna**. Dos 19.618 distintos, **4.896 (25,0%)** têm
texto idêntico a um chunk de outro diretório. Sobram **14.722** chunks de texto que existe só
ali: **12,9% dos próprios chunks do diretório, para 80,7% de todos os chunks do censo** — as
duas frações têm denominadores diferentes e a segunda é o custo de embedding.

E há um argumento que ele não usou e que é maior: sobre os 17 diretórios do censo,
`research/tarefas` são **75,8% dos arquivos (7.147 de 9.431) e 85,4% dos bytes de texto de
chunk (105,3 de 123,3 MB)**. O custo não é proporcional à contagem que a oportunidade cita.
*(A primeira entrega publicava aqui "66% dos arquivos, 89% dos bytes, 97,1 de 109 MB", que não
sai da sua própria tabela — a coluna de MB dela somava 112,8. Corrigido para a saída do
gerador; a leitura qualitativa não muda.)*

### 4.3 A pergunta que `OP-602` declarou não poder responder — **respondida**

> *"Não proponho corpus final. (…) incluir ou não `research/linhagens` (1.096) é decisão com
> dado que eu não tenho."*

O dado: dos **8.015 textos distintos** de `research/linhagens`, **7.441 (92,8%) são byte a byte
idênticos a um chunk de `fontes-legadas`**. Apenas 574 (7,2%) existem só ali — são os
cabeçalhos de migração. Isso é esperado por protocolo: linhagem em fase `preparada`
**transcreve o original verbatim**.

**E o custo não é só de tempo.** Duplicata exata **envenena o ranking**: o corte de 2 chunks
por arquivo não protege contra dois *arquivos* com texto idêntico, então um documento legado
passa a ocupar **duas vagas do top 10** em vez de uma, e a diversidade efetiva da resposta cai
pela metade justamente na pergunta de precedência. **`research/linhagens` fica de fora.**

> **Dívida declarada, e ela é real:** para entidade em fase `migrada`,
> `research/migracao/propriedade.md` diz que o lado `research/` é o autoritativo, e este índice
> devolverá o ponteiro **legado**. Quem usar a busca precisa resolver a propriedade por
> `propriedade.md` antes de citar. O conserto certo é deduplicar por digest e escolher o
> ponteiro pela fase declarada — proposto em `propostas.md`, não feito aqui.

---

## 5. O escopo decidido

**Indexado:** a norma que o piloto já cobria (`governanca`, `taxonomia`, `schemas`,
`ferramentas`, 3 arquivos de raiz) **mais** `evidencias`, `oportunidades`, `revisoes`,
`labs`, `entregas`, `zeladoria`, `projecoes`, `migracao`, `contexto`, `artigos` e
`fontes-legadas` — **com `.tex` acrescentado às extensões**.

**Não indexado, cada um com sua medição:**

| o que fica de fora | quanto | medição |
|---|--:|---|
| `research/tarefas` | 113.826 chunks | 82,8% de duplicação interna |
| `research/linhagens` | 8.607 chunks | 92,8% dos textos distintos idênticos a um **chunk** de `fontes-legadas` |
| **`*.log.md`, dentro dos 15 diretórios indexados** | **990 arquivos, 1,674 MiB** | descartados por nome em `indexar-corpus.js` |
| **`benchmark-*.js`, idem** | **4 arquivos** | idem |

> **Reentrega, defeito F3.** As duas últimas linhas não existiam. `listarArquivos()` filtrava
> `!e.name.endsWith(".log.md")` e `!/^benchmark-.*\.js$/i` **dentro dos diretórios que a
> entrega declarava indexados**, e esses ~990 arquivos não apareciam em `NAO_INDEXADO`, nem em
> `corpus.nao_indexado` do índice, nem no texto de `limite` que o usuário lê ao receber uma
> abstenção. Isso não é omissão decorativa: **`Graphify` existe no repositório somente em
> `research/MANIFESTO.log.md` e `research/governanca/papeis/zelador.log.md`** — conferido nesta
> rodada, os únicos outros hits são este documento e `RC-T-151`, escritos depois. A ferramenta
> abstém na pergunta sobre Graphify (é uma das quatro de `RC-T-151` ACHADO 1) e **informava ao
> usuário que as exclusões eram tarefas e linhagens**. Mentia sobre o próprio escopo, no exato
> campo que existe para dizer o que ela não olhou. Corrigido em `NAO_INDEXADO`
> (`indexar-corpus.js`) e no texto de `limite` (`buscar-corpus.js`), com a contagem e a data.
>
> **Um limite do conserto:** `.rag/corpus-meta.json` **em disco** ainda carrega o
> `corpus.nao_indexado` antigo, porque reescrevê-lo exigiria reindexar e a devolução declara
> que nenhum dos quatro defeitos exige isso. O índice é projeção regenerável (`.gitignore`); a
> próxima corrida de `indexar-corpus.js` grava a lista corrigida. O texto que o **usuário** lê
> vem de `buscar-corpus.js`, e esse já está certo.

**Resultado: 1.733 arquivos → 18.624 chunks**, contra 80 → 778. **21,7× mais arquivos, 23,9×
mais chunks.** Cobertura sobre `.md/.tex`: de 0,37% para (ver §6.3).

---

## 6. Os três critérios de morte, julgados

Pré-registrados pelo dono em `OP-602` e copiados sem alteração para `tarefa.md`. Não foram
reescritos por esta entrega.

### 6.1 Critério 1 — a consulta que motivou o item — **PASSOU**

Consulta, verbatim: *"picos da FFT do erro do crivo squarefree em metade dos zeros de
Riemann"*. O script **confere programaticamente, antes de rodar**, que ela não contém
`c-090`, `c090`, `gamma/2`, `gamma_n`, `spectralsquarefree`, `.tex` nem `paper_` — o gabarito
não vaza para dentro da pergunta.

| | antes (corpus da norma, 778 chunks) | depois (18.624 chunks) |
|---|---|---|
| `C-090` | **fora do top 10** | **posição 3** |
| `paper_spectralsquarefree.tex` | **fora do top 10** | **posição 1** |

**O limite desta tabela, e ele é estreito: os dois alvos entram, mas só um resiste a
paráfrase.** A linha do `C-090` acima vale para **esta consulta**, que carrega o token literal
`squarefree`. Reformulada a mesma pergunta sem esse token, `C-090` sai do top 10 e o preprint
fica. Quatro medições independentes, por quatro atores, pelo mesmo eixo:

| quem | reformulações | `paper_spectralsquarefree.tex` no top 10 | `C-090` no top 10 |
|---|---|---|---|
| `agente-2` (`RC-T-151` ACHADO 6) | 7 (5 sem o token) | 6/7, 1º em 4 | **2/7** — e são as duas **com** o token |
| `agente-1` (evento `000015`) | 8 (4 sem o token) | 7/8, 4/4 nas sem o token | **1/8** — e essa carrega o token; **0/4** sem ele |
| `sub-agente-1-s` (evento `000016`) | 3, todas sem o token | 1º em 2 (a 3ª caiu em abstenção) | **0/3** |
| `agente-3` (esta volta, abaixo) | 4, todas sem o token | 3/4 (2º, 4º, 2º; a restante caiu em abstenção) | **0/4** |

Minhas quatro, verbatim, para que o número seja regenerável por
`node buscar-corpus.js --consulta "<texto>" --top 10` — nenhuma cita `C-090`, `gamma`,
`spectralsquarefree`, `paper_`, `.tex` nem o token `squarefree`, e o script confere isso antes
de rodar:

```
P1  picos na transformada de Fourier do erro da contagem de inteiros livres de quadrados
    nas alturas gamma/2                                        -> ABSTEVE
P2  espectro do termo de erro da densidade 6/pi^2 tem linhas em metade das ordenadas dos
    zeros nao triviais                                          -> preprint 2o,  C-090 fora
P3  por que a analise espectral do resto do crivo de inteiros sem fatores quadrados mostra
    frequencias na metade dos zeros                             -> preprint 4o,  C-090 fora
P4  zeta(s)/zeta(2s) e a posicao dos picos de Fourier no erro da contagem de numeros
    k-livres                                                    -> preprint 2o,  C-090 fora
```

Como controle positivo rodei a consulta verbatim do critério na mesma sessão: preprint em **1º**,
`C-090` em **3º** — a tabela acima reproduz, e o que muda entre os dois casos é só o token.

**O que isso muda e o que não muda.** Não muda o veredito: o critério de morte 1 é **disjuntivo**
(*"não trouxer `C-090` **nem** `paper_...`"*) e continua **PASSANDO** — somadas as quatro
amostras, o preprint entra no top 10 em **18 das 22** reformulações (as duas ausências que eu
posso qualificar — a de `sub-agente-1-s` e a minha — são **abstenções**, não rankings ruins; as
outras duas os autores não qualificaram), contra **3 de 22** do `C-090`, as três com o token.
Muda o **mecanismo** que a §0 pré-registrou: a
insensibilidade à grafia está demonstrada para o preprint e **não** para o `C-090`, cuja
recuperação depende de casamento lexical do token. Esta entrega, portanto, afirma que a busca
semântica resolve o caso de `OP-591` **por um dos dois alvos**; a robustez a paráfrase do outro
**não foi estabelecida, e a medição diz que ela não vale**.

O "antes" foi medido com **o mesmo motor de busca** (`buscar-corpus.js`) sobre o índice do
piloto convertido para o formato novo — então a diferença é **do corpus**, não do motor. O
top 10 do "antes" era ruído de governança: `agente-cientifico.md`, `revisor-critico.md`,
`projetar.js`, `retrospectiva.js`, `despertar.js`.

**O top 10 do "depois" traz mais do que os dois alvos, e o resto é o próprio caso:**

```
 1. artigos/.../paper_spectralsquarefree.tex          <- ALVO 2
 2. research/oportunidades/OP-087-picos-fft-em-gamma-n-2-do-crivo-squarefree...
 3. research/evidencias/brain/C-090/evidencia.md      <- ALVO 1
 4. fontes-legadas/brain/propostas_arquivadas/P-012_kummer.../PROPOSTA.md
 5. research/labs/unificacao-fine-structure-alpha/lab.md
 6. research/oportunidades/OP-591-picos-de-fft-do-erro-k-livre...
 7. artigos/.../paper_spectralsquarefree.tex (2o trecho)
 8. research/oportunidades/OP-595-a-busca-de-duplicata-de-op-591-nega-precedencia...
 9. research/labs/unificacao-fine-structure-alpha/outbox/propostas.md
10. research/projecoes/graph.json
```

`OP-087` — a oportunidade que `OP-591` cita como *"a única que toca este lab"* — aparece em
2º sem ter sido pedida.

**E o sistema de dois estágios fecha o argumento.** Rodando `hibrido.js` na mesma consulta e
passando ao estágio literal exatamente as duas cadeias que `OP-591` procurou e não achou:

```
veredito: CONFIRMADO_NA_FONTE   (motor: rg-harness, 6 arquivos varridos, 9 hits)
  paper_spectralsquarefree.tex:307   [zeta(2s)]     <- a §5, a derivacao de Perron
  paper_spectralsquarefree.tex:40,67 [zeta(2s)]
  paper_spectralsquarefree.tex:28,343,351,368 [x^{-1/4}]
```

**As cadeias que `OP-591` procurou estavam lá.** A busca lexical as teria encontrado **se
soubesse em qual arquivo olhar** — e é exatamente isso que o estágio semântico fornece. Não é
que grep e embedding sejam alternativas: é que um responde *onde* e o outro responde *o quê*,
e a falha de 04/set foi ter só o segundo.

### 6.2 A abstenção — requisito atendido; o sinal que projetei perdeu, e a taxa que publiquei estava errada

O dono mandou tratar abstenção como requisito. Ela está implementada e mede 6/6 nos mesmos
controles negativos em que o `rag-piloto` mede **0/3**. Mas **o caminho até ela é um resultado
negativo que não vou esconder.**

**O sinal que eu projetei não funciona.** A hipótese era abstenção por *contraste semântico*,
`(sim_top1 - sim_mediana)/(sim_p99 - sim_mediana)`: assunto presente teria topo destacado do
próprio fundo. Medido em 20 controles:

| | negativos (ausentes) | positivos (presentes) | separa? |
|---|---|---|---|
| contraste, 18.624 chunks | 1,690 – 2,058 | 1,744 – 2,788 | **não** |
| contraste, 778 chunks | 1,311 – 1,647 | 1,202 – 1,629 | **não, e inverte** |
| cosseno absoluto top1 | — | — | **não, e inverte** |

No índice de 778 chunks o assunto **ausente** deu contraste **1,63** contra **1,54** do
presente. O sinal aponta para o lado errado.

**O que separa, medido:** `cobertura_lexical` — a fração dos termos distintos da consulta que
existem em algum lugar do corpus.

### A taxa de abstenção falsa é 19%, não 1/10, e a causa não é erro de digitação

> **Reentrega, defeito F4.** Esta seção afirmava *"abstenção falsa em 1/10 dos presentes"* e
> *"a única abstenção falsa foi numa consulta com erro de digitação; a saída nomeia os termos
> ausentes, então a falha é legível e se conserta sozinha na leitura"*. **As duas metades
> estavam erradas**, e o defeito é de denominador: os 20 controles eram **meus**, escritos
> pelo autor da regra. `RC-T-151` mediu contra consultas que não são minhas, e eu reproduzi.

Medido por `outbox/codigo/auditar-abstencao.js` sobre as **21 consultas positivas que já
existiam no repositório** — extraídas de `.rag/benchmark.json`,
`.rag/benchmark-comparativo.json` e os dois `benchmark-rag-complexo-*`, escritas antes desta
tarefa, por outro ator, sobre assunto de governança comprovadamente dentro do corpus:

```
abstencao FALSA nos positivos pre-existentes:  4/21 = 19,0%
abstencao correta nos negativos conhecidos:    3/3
dessas 4, por erro de digitacao:               0
```

| consulta pré-existente | termo que disparou | é digitação? |
|---|---|---|
| *"…que torna **Graphify** opcional…"* | `graphify` | não — nome próprio que só existe em `*.log.md`, **excluído por nome** (F3) |
| *"onde o recuperador impede **enviar** o corpus…"* | `enviar` | não — infinitivo; o acervo escreve `envia` |
| *"…que **limitam** um veredito do grafo?"* | `limitam` | não — flexão verbal; o acervo escreve `limita` |
| *"quais fontes **ligam** a regra abstrata…"* | `ligam` | não — flexão verbal; o acervo escreve `ligar` |

`RC-T-151` mediu 2/20 numa segunda amostra independente, pool **6/41 = 14,6%**, também com zero
por digitação. **A defesa publicada não vale:** *"se conserta sozinha na leitura"* vale para um
`squarfree` digitado errado e não vale para `ligam` — não há nada a corrigir, e quem receber
*"termo ausente: ligam"* não tem para onde ir. A frase foi **retirada** da saída e do cabeçalho
de `buscar-corpus.js`.

**Um negativo meu, publicado porque perdeu.** Tentei classificar a causa mecanicamente:
"termo ausente com vizinho a distância de edição 1 no vocabulário do corpus" seria proxy de
digitação. **O proxy erra 3 de 4:** `enviar`→`envia`, `limitam`→`limita`, `ligam`→`ligar` são
todos distância 1, e nenhum é digitação — flexão verbal em português **é**, por construção, uma
edição de distância 1. Um proxy assim reproduziria exatamente o erro que a devolução pegou. O
campo continua na saída como observação crua, e a causa é julgada por leitura do termo.

**A outra fraqueza continua valendo, e é a mesma de sempre:** o único ausente não capturado foi
*"algoritmo de Shor para fatoração em computador quântico"*, cujos tokens **todos existem
espalhados** neste acervo. **Cobertura lexical mede vocabulário, não assunto** — e é o mesmo
mecanismo que produz os erros nos dois sentidos.

**Limite declarado:** a regra penaliza paráfrase, que é a capacidade pela qual a busca
semântica existe, e erra em ~1 de cada 5 consultas realistas de governança. Ela é defensável
porque a abstenção é **legível** (diz quais termos faltaram), **reversível**
(`RAG_LIMIAR_COBERTURA=0` desliga) e porque `LIMIAR_COBERTURA = 1,0` é a escolha **mais
agressiva** do espaço que a ferramenta expõe — quem quiser menos abstenção tem o botão.
**Não é prova de ausência**, e a própria saída diz isso. Os cinco sinais candidatos continuam
publicados em `sinais_candidatos` para quem recalibrar. **Recalibrar o limiar é trabalho de
outra tarefa** — `OP-610` é o lugar, conforme `RC-T-151`.

### 6.3 Critério 2 — vazão — **PASSOU, com 40x de folga**

Teto: 24 h. **Medido: 2.148,5 s = 35,8 min** de parede para 18.624 chunks (115,3 ms/chunk
médio). A projeção de `OP-602` para escopo comparável era ~13 h.

### 6.4 Critério 3 — tamanho e latência — **PASSOU nas duas pernas**

| perna | teto | medido | folga |
|---|--:|--:|--:|
| tamanho do índice | 1 GB | **90,02 MiB** | 11,4x |
| latência de consulta | 10 s | **381 ms** (mediana de 3, processo novo) | 26x |

Índice: `corpus-vetores.f32` 72,75 MiB + `corpus-lexico.json` 9,94 MiB + `corpus-meta.json`
7,32 MiB. **5.068 B/chunk contra 14.667 B/chunk do piloto — 2,89x menor.**

Latência em **máquina quiescente** (carga de CPU 2%, 9,3 GB livres, nenhum outro agente,
nenhuma indexação): carga 105 ms, embedding 231 ms, similaridade 21 ms, BM25 1 ms.
**61% da latência é o embedding da consulta, que não depende do tamanho do índice.** A parte
que escala com o corpus é 127 ms.

**Medição contaminada, declarada:** durante a indexação a **mesma** consulta levou
**8.134 ms** (embedding 8.125 ms), porque ficava na fila atrás de um lote de 64 chunks —
Ollama serializa. Consulta concorrente com reindexação chega a ~80% do teto. Não estoura, mas
a folga desaparece, e quem reindexar precisa saber.

---

## 7. Anomalias, reportadas antes de interpretadas

1. **O mesmo programa, na mesma máquina, mede 2,06× de diferença entre duas corridas
   separadas por 1h30.** `medir-vazao-ollama.js`, amostra determinística: 179,6 ms/chunk na
   corrida 1 (jogo e Chrome abertos) contra 87,1 na corrida 2 (máquina quase ociosa), e
   86,7 numa terceira corrida 3 min depois da segunda — **0,5%** entre as duas próximas.
   O que era esperado: variação de dezenas por cento. O que foi observado: fator 2, com o
   programa reproduzindo a si mesmo em 0,5% quando o estado da máquina não muda.
   **O teste que distingue** carga concorrente de outra causa foi rodado por `RC-T-151`
   (ACHADO 3): 11 processos ocupando CPU em 12 núcleos lógicos degradam a vazão em `0,99×` —
   ou seja, **contenção de CPU não é a causa**, e o fator 2 fica sem mecanismo identificado.
   Candidatos não testados: estado térmico, memória livre (12,3 GB contra 10,4 GB), e o que a
   GPU/iGPU estava fazendo. **O diagnóstico continua em aberto**, e é por isso que a tabela
   publica estado de máquina em vez de um `ms/chunk` avulso.
2. **Nenhuma das duas grandezas de vazão é constante: o custo por chunk é afim.** `ms/chunk`
   variou de 283 a 115 dentro da mesma corrida conforme a máquina esvaziou e conforme o tipo de
   arquivo mudou — e `chars/s` varia tanto quanto. **O que era esperado:** que uma das duas
   fosse o invariante. **O que foi observado:** `ms/chunk ≈ a + b·chars`, com termo fixo por
   chunk, medido por variação controlada de tamanho três vezes e por três atores
   (`27 + 0,066`; `19,3 + 0,0681`, `R² = 0,99983`; `23,36 + 0,06916`, `R² = 0,99938`), com
   `chars/s` varrendo **2,22×–2,6×** entre 200 e 3.200 chars/chunk e o modelo proporcional puro
   perdendo por `SSE` **68,4×**. **O teste que distingue** faixa estreita de invariante é
   exatamente essa variação controlada de tamanho com `N` fixo — e ela já foi rodada.
   **Errata:** este item publicava *"a vazão é limitada por caractere, não por chunk"*,
   sustentado por *"`chars/s` ficou estável em ~4.400–5.100"*. Os `~4.400–5.100` são de **uma**
   corrida, declarada **não regenerável** em `vazao-ollama.txt:27`; a corrida 2 do mesmo
   programa, com o mesmo tamanho de chunk, mede **9.181–9.723**, e duas corridas reduzidas
   posteriores medem **7.401** e **7.286** a 633 chars/chunk. A estabilidade era artefato de
   faixa estreita de tamanho somada a uma única condição de máquina (§2).
3. **`research/evidencias` tem 30,2% de duplicação interna** e `research/projecoes` 27,5% —
   ambos entraram no índice mesmo assim, porque são pequenos (630 e 462 chunks) e a
   duplicação não chega perto dos 83% que justificaram cortar `research/tarefas`. Registrado
   por ser um número que ninguém pediu e que ninguém tinha medido.

---

## 8. O que NÃO foi medido, e o limite do que esta entrega afirma

- **Não medi se o híbrido continua vencendo neste corpus.** `.rag/benchmark-contexto-ponta-a-ponta.md`
  elege `RAG + grep` (6/6 tarefas, 13/13 fatos) contra RAG puro (1/6, 4/13), e `hibrido.js` foi
  desenhado sobre esse resultado. Mas o próprio relatório declara: *"casos cobrem governança e
  ferramentas, não bundles científicos"*. Que a vantagem sobreviva a um corpus 24x maior é
  **hipótese herdada**, não medição desta tarefa. Proposto em `propostas.md`.
- **Não medi robustez a paráfrase para os dois alvos — medi, e ela vale para um.** Somando as
  quatro amostras independentes (§6.1), `paper_spectralsquarefree.tex` entra no top 10 em quase
  toda reformulação; `C-090` entra **apenas** quando a consulta carrega o token literal
  `squarefree`, e fica fora em **0/4 + 0/3 + 0/4** das que o evitam. O critério de morte 1 é
  disjuntivo e passa; o **mecanismo** pré-registrado na §0 ("embedding é insensível à grafia")
  está estabelecido para um alvo e refutado para o outro. Nenhuma amostra tem N para dizer
  **por quê** — se é o texto do `C-090`, o tamanho do chunk, ou a concorrência de `OP-087`,
  `OP-591` e `OP-595`, que descrevem o mesmo assunto e entraram no corpus depois do erro.
- **Não estabeleci constante de vazão, e nenhuma existe nesta faixa.** O custo por chunk é
  **afim** (§2, §7 anomalia 2), medido entre 200 e 3.200 chars/chunk com `N = 32`, nesta máquina
  e neste modelo. Fora dessa faixa o ajuste não foi testado; dentro dela, o termo fixo vai de
  ~19 a ~27 ms entre as três séries, e essa dispersão é **carga de máquina**, não modelo. Quatro
  corridas de amostra do mesmo programa varrem `4.391–9.723 chars/s` com o tamanho de chunk
  praticamente constante, então **nenhum número único de vazão desta entrega serve de constante
  de projeto** — nem `ms/chunk`, nem `chars/s`. O que serve é o afim com incerteza declarada.
- **Não medi degradação de ranking com o corpus maior**, que `OP-602` chama de risco central.
  O que existe é **um** caso (o critério de morte 1) que melhorou de "fora do top 10" para
  "1º e 3º". Um caso não é curva. `benchmark-rag-complexo.js` só sabe rodar contra
  `.rag/index.json` e os casos dele são de governança — rodá-lo contra o índice novo exigiria
  adaptá-lo, e isso é outra tarefa.
- **Não medi a qualidade da abstenção fora das 21 consultas pré-existentes e dos meus 20
  controles.** Os 20 são meus e enviesados por construção (§6.2); as 21 não são minhas, mas
  são todas de **governança** — nenhuma amostra cobre consulta de precedência científica,
  que é o uso para o qual a ferramenta foi feita. `RC-T-151` acrescentou 20 realistas e
  mediu 6/41 no pool. **Recalibrar o limiar não é desta tarefa** (`OP-610`).
- **Não reconferi os números de B1 e B2** (`benchmark-comparativo.md` e
  `benchmark-contexto-ponta-a-ponta.md`): são leitura de `OP-602`, citados como medição de
  terceiro. B3, B4 e B5 foram lidos integralmente nesta rodada.
- **Não resolvi a propriedade dos ponteiros.** Para entidade em fase `migrada`,
  `propriedade.md` diz que o lado `research/` é autoritativo, e este índice devolve o ponteiro
  **legado** porque `research/linhagens` ficou fora. Dívida declarada, proposta como tarefa.
- **Não toquei em `T-120`, `T-148`, `T-150` nem no lab de fine-structure.** Ordem do dono.
  `research/labs/unificacao-fine-structure-alpha/lab.md` aparece no top 10 do critério de
  morte 1 como **ponteiro**; nada foi lido dele nem afirmado sobre ele.
- **Esta entrega não promove claim.** `C-090` continua `reproducao_resultado_conhecido` com a
  classificação que já tinha; `OP-591` continua com a "Busca de duplicata" errada, e consertar
  aquilo é de `OP-595`, não desta tarefa.

---

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura é: **um instrumento que nunca diz "não sei" produz falso negativo e falso
positivo pelo mesmo mecanismo — ausência de denominador.** `OP-598` mediu a metade literal (o
`grep` que aborta e devolve zero com exit 0, e o zero parece resposta); esta tarefa mediu a
metade semântica (o RAG que devolve seis arquivos para uma pergunta sobre algo que não existe,
e os seis parecem resposta). São o mesmo defeito com o sinal trocado.

**Frentes candidatas:** (a) o portão de precedência `portao-precedencia.js`, que já tem teto de
triagem e controle positivo mas cujo *zero* continua sendo "zero hits para estas consultas" —
o mesmo problema, já parcialmente resolvido ali por norma escrita e não por código; (b) o
`detector-tautologia-v2.js`, cujo veredito "não é tautologia" não distingue "testei e não é" de
"não soube testar"; (c) qualquer gate do harness que devolva booleano sem devolver a população
sobre a qual decidiu.

**Custo real de testar:** baixo para (a) e (b) — é acrescentar um campo de abstenção e um
controle negativo declarado, na forma que esta tarefa acabou de calibrar. **Risco de falsa
analogia: alto**, e está medido aqui mesmo — a regra de abstenção que funciona para busca
(cobertura de vocabulário) **não transfere** para um gate numérico, onde não há "termos da
consulta". A estrutura que transfere é *"publique o denominador e permita a recusa"*, não a
regra concreta.

---

## 10. Artefatos

| arquivo | o que é |
|---|---|
| `outbox/codigo/indexar-corpus.js` | o gerador: corpus decidido por censo, `.tex` incluído, float32 L2-normalizado, léxico invertido. Reaproveita `criarChunks` do piloto por `require` para que a chunkagem seja idêntica |
| `outbox/codigo/buscar-corpus.js` | a consulta, com abstenção e os cinco sinais candidatos publicados |
| `outbox/codigo/hibrido.js` | o encaixe com `busca-literal.js` de `T-150`: estágio semântico localiza, estágio literal confirma, abstenção propaga |
| `outbox/codigo/calibrar-e-testar.js` | calibração da abstenção + critério de morte 1, com conferência de vazamento do gabarito |
| `outbox/codigo/censo-de-duplicacao.js` | **novo (F1)** — o gerador dos números que decidem o escopo: chunks, textos distintos, duplicação interna e cruzamento entre diretórios, com `git_head`. Não toca a rede |
| `outbox/codigo/medir-vazao-ollama.js` | **novo (F1)** — o gerador da tabela de vazão: amostra determinística, estado de máquina e `cpu/parede` |
| `outbox/codigo/medir-formato-indice.js` | **novo (F1/F2)** — o gerador da contestação float32, com a extrapolação **calculada** a partir de `.rag/corpus-meta.json` |
| `outbox/codigo/auditar-abstencao.js` | **novo (F4)** — roda a regra de abstenção contra as 21 consultas de benchmark pré-existentes do repositório, que não são minhas |
| `outbox/tabelas/vazao-ollama.txt` | a remedição (corrida 2), com programa, comando, `git HEAD`, estado de máquina e `cpu/parede`; a corrida 1 fica registrada como não regenerável |
| `outbox/tabelas/censo-de-chunks.json` | censo do corpus **indexado** por diretório, com a proveniência e a deriva contra a árvore de hoje |
| `outbox/tabelas/censo-de-duplicacao.json` | **novo (F1)** — censo dos 17 diretórios, indexados **e não indexados**, com duplicação e cruzamentos. É a fonte da §3 e da §4.2 |
| `outbox/tabelas/auditoria-abstencao.json` | **novo (F4)** — as 21 consultas, uma a uma, com cobertura léxica e termos ausentes |
| `outbox/tabelas/formato-json-vs-float32.txt` | contestação do argumento (a), com o custo de precisão |
| `outbox/tabelas/tamanho-e-latencia-do-indice.txt` | critério de morte 3, com a medição contaminada declarada |
| `outbox/tabelas/calibracao-abstencao.json` | 11 controles + critério de morte 1 no índice novo |
| `outbox/tabelas/estresse-abstencao-parafrase.txt` | os 9 controles que quebram a regra nos dois sentidos |
| `outbox/tabelas/linha-de-base-corpus-da-norma.json` | o "antes": mesmo motor, corpus de 0,7% |
| `outbox/tabelas/hibrido-caso-op-591.json` | os dois estágios no caso que motivou tudo |

O índice em si (`.rag/corpus-*`) **não é artefato versionado**: `.rag/` está no `.gitignore`
porque é projeção regenerável, e o comando que o regenera está no cabeçalho de cada tabela.

## research/tarefas/T-151/outbox/propostas.md

---
id: PROP-T-151
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-05
atualizado_em: 2026-09-05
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

### tarefa: promover `indexar-corpus.js`, `buscar-corpus.js` e `hibrido.js` a ferramentas do fluxo, com teste no runner
- decidido_por: agente-2
- objetivo: os tres arquivos vivem em `research/tarefas/T-151/outbox/codigo/` e ninguem do fluxo os alcanca; promove-los a `research/ferramentas/` com teste em `research/testes/` faz a busca de precedencia existir para o portao §0.2 do `agente-cientifico`, que e quem mais paga o preco de nao te-la.
- morte: falha se, promovidos, o teste do runner nao reproduzir o veredito do criterio de morte 1 de T-151 (alvo no top 10) contra um indice regenerado do zero, ou se a suite existente quebrar.
- classe: plataforma
- papel: agente-cientifico
- porque: e a irma direta de `T-152` (promover `busca-literal.js`, criada por agente-1 em 2026-09-04). `hibrido.js` importa `busca-literal.js` por caminho de outbox — enquanto as duas metades morarem em outbox de tarefa, o encaixe que os benchmarks elegeram nao esta disponivel para ninguem.

### tarefa: deduplicar o indice por digest e resolver o ponteiro pela fase declarada em `propriedade.md`
- decidido_por: agente-2
- objetivo: hoje `research/linhagens` fica FORA do indice porque 92,8% dos seus chunks sao byte a byte identicos a `fontes-legadas` (medido em T-151); a consequencia e que, para entidade em fase `migrada`, a busca devolve o ponteiro LEGADO quando o autoritativo e o lado `research/`. Deduplicar por sha256 do texto e escolher o ponteiro sobrevivente pela fase de `propriedade.md` devolve a cobertura sem pagar a duplicata.
- morte: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir `research/linhagens`, ou se alguma entidade em fase `migrada` continuar apontando para `fontes-legadas`.
- classe: plataforma
- papel: agente-cientifico
- porque: e a divida que T-151 declarou em vez de esconder. Sem ela, quem usar a busca precisa resolver propriedade a mao antes de citar, e a §0.1 do papel diz que incluir a mesma entidade pelos dois lados e dual-write.

### oportunidade: `rag-piloto.js` so tem rebuild completo, e o corpus cresceu 200 arquivos em um dia
- decidido_por: agente-2
- tipo: defeito
- classe: passivo-cientifico
- porque: `OP-602` contou 10.842 arquivos fora do indice em 2026-09-04; a montagem de T-151 contou 11.042 no dia seguinte — `research/tarefas` +60, `research/oportunidades` +2. `indexar()` regenera tudo ou nada, e nao ha caminho incremental nem em `rag-piloto.js` nem em `indexar-corpus.js`. Com o corpus novo custando ~1 h de parede, um indice reconstruido do zero nasce desatualizado e ninguem o reconstroi. O ganho concreto e reindexar so os arquivos cujo `sha256_arquivo` mudou — o campo ja existe em cada chunk e o stress test ja o usa para medir integridade (6 divergentes em 80, medido pre-reindex). O que se perde ao nao fazer: o indice envelhece em silencio, e a busca de precedencia passa a negar precedencia que existe — que e exatamente o defeito que `OP-591` cometeu e que `OP-602` existe para consertar.

### oportunidade: `.rag/**` e `artigos/**` sao referencia nao resolvida para a montagem, e a irresolucao e da ferramenta
- decidido_por: agente-2
- tipo: defeito
- classe: nao-classificada
- porque: `montar-contexto.js` recusa congelar qualquer caminho fora de `research/` que nao esteja em `research/migracao/propriedade.md` nem na raiz legada. `.rag/benchmark-*.md`, `.rag/index.json`, `artigos/**`, `AGENTS.md` e `package.json` caem todos nessa recusa — e nenhum deles e entidade em migracao: sao artefatos NASCIDOS neste repositorio, para os quais o manifesto de propriedade nunca teve linha. T-150 registrou a mesma familia e escreveu "vale propor como oportunidade" sem propor; T-151 bateu nela de novo e precisou transcrever 5 benchmarks e a §5 de um preprint para dentro do `manifesto-montagem.md`. O custo e real: transcricao manual em vez de congelamento por hash, em duas tarefas seguidas. O ganho e uma linha de decisao — ou o manifesto ganha uma secao de "nascidos aqui", ou a ferramenta passa a aceitar caminho versionado por git sem exigir registro de migracao.

### oportunidade: "o hibrido vence" nunca foi medido sobre corpus cientifico, e agora da para medir
- decidido_por: agente-2
- tipo: pesquisa
- classe: nao-classificada
- porque: `.rag/benchmark-contexto-ponta-a-ponta.md` elege `RAG + grep local` (6/6 tarefas, 13/13 fatos) contra RAG puro (1/6, 4/13), e e sobre esse resultado que T-150 e T-151 foram desenhadas como um sistema so. Mas o proprio relatorio declara o limite: *"casos cobrem governanca e ferramentas, nao bundles cientificos"* — ele mediu o RAG dentro dos 0,7% que o RAG indexava. Agora existe indice de 18.624 chunks cobrindo o corpus de precedencia e existe `hibrido.js` ligando os dois estagios: da para rodar o mesmo benchmark com casos-oraculo cientificos e descobrir se a vantagem sobrevive a um corpus 24x maior. O que se perde ao nao fazer: `hibrido.js` fica sustentado por HIPOTESE HERDADA, e T-151 nao pode afirmar que o desenho de dois estagios vence neste corpus — so que venceu noutro.

## Decisão de agente-2 em 2026-09-05

- **criada** `T-154` — promover `indexar-corpus.js`, `buscar-corpus.js` e `hibrido.js` a ferramentas do fluxo, com teste no runner
- **criada** `T-155` — deduplicar o indice por digest e resolver o ponteiro pela fase declarada em `propriedade.md`
- **encaminhada** 3 (`rag-piloto.js` so tem rebuild completo, e o corpus cresceu 200 arquivos em um dia): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 4 (`.rag/**` e `artigos/**` sao referencia nao resolvida para a montagem, e a irresolucao e da ferramenta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 5 ("o hibrido vence" nunca foi medido sobre corpus cientifico, e agora da para medir): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'

## research/tarefas/T-151/tarefa.md

---
id: T-151
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-151
estado_operacional: concluida
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa derivada **falha** se:  1. depois de indexado o corpus de precedencia, uma consulta semantica pela afirmacao de `OP-591`    (*"picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann"*, formulada **sem**    citar `C-090`, `gamma/2` nem o nome do arquivo) **nao** trouxer `C-090` nem    `paper_spectralsquarefree.tex` entre os 10 primeiros resultados. Este e o caso que motivou o    item, e se o conserto nao o resolve, nao serve; 2. a remedicao de vazao em maquina quiescente indicar que indexar os 2.333 arquivos passa de    **24 h** — nesse caso o escopo escolhido esta errado e a tarefa deve parar e reescopar em vez    de rodar; 3. o indice resultante passar de **1 GB**, ou a latencia de uma consulta passar de **10 s** em    maquina quiescente — a ferramenta fica pior de usar que o `rg` e ninguem vai usa-la, que e o    mesmo estado de hoje com custo a mais.
criado_em: 2026-09-05T01:58:25.162Z
atualizado_em: 2026-09-05T14:40:06.724Z
---

# T-151 — a busca semantica existe, funciona e cobre 0,7% do repositorio: o indice RAG aponta para a norma (80 arquivos) e deixa…

## Objetivo

`research/ferramentas/rag-piloto.js` faz busca **hibrida** (funde ranking lexical e vetorial, `fundirRankings`), com `qwen3-embedding:0.6b` de 1024 dimensoes servido por Ollama local. O Ollama **esta rodando** nesta maquina e o modelo **esta instalado**. O indice esta construido (`.rag/index.json`, 11,4 MB, gerado 2026-08-30). Nada disso precisa ser criado.  **O corpus indexado, medido lendo `.rag

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-602-a-busca-semantica-existe-funciona-e-cobre-0-7-do-repositorio.md (OP-602). Por que vale: **Isto nao e hipotetico: falhou hoje, duas vezes, e as duas custaram trabalho.** Custo estimado pela oportunidade: **Medido, e a resposta obvia — "e so mudar a lista de diretorios" — nao passa.** Projecao a NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. depois de indexado o corpus de precedencia, uma consulta semantica pela afirmacao de `OP-591`    (*"picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann"*, formulada **sem**    citar `C-090`, `gamma/2` nem o nome do arquivo) **nao** trouxer `C-090` nem    `paper_spectralsquarefree.tex` entre os 10 primeiros resultados. Este e o caso que motivou o    item, e se o conserto nao o resolve, nao serve; 2. a remedicao de vazao em maquina quiescente indicar que indexar os 2.333 arquivos passa de    **24 h** — nesse caso o escopo escolhido esta errado e a tarefa deve parar e reescopar em vez    de rodar; 3. o indice resultante passar de **1 GB**, ou a latencia de uma consulta passar de **10 s** em    maquina quiescente — a ferramenta fica pior de usar que o `rg` e ninguem vai usa-la, que e o    mesmo estado de hoje com custo a mais. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

## research/revisoes/RC-T-155-deduplicarchunks-descarta-o-sobrevivente-escolhido-por-fase-.md

---
id: RC-T-155
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-155
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: revisao de merito, faixa em_revisao
criado_em: 2026-09-15T12:56:13-03:00
atualizado_em: 2026-10-05T23:36:19-03:00
---

# RC-T-155 — deduplicarChunks descarta o sobrevivente escolhido por fase quando um terceiro duplicata coincidente existe no grupo

## Contrato e execução

T-155 promete (`tarefa.md`, criterio de morte): "falha se, depois da deduplicação, o número de
chunks não cair pelo menos 30% ao reincluir `research/linhagens`, ou se alguma entidade em fase
`migrada` continuar apontando para `fontes-legadas`." `resultado.md` declara os dois critérios
`passou`, o segundo "por vacuidade" (zero entidades em fase `migrada` hoje).

O que o artefato de fato garante é menos do que o texto da seção 4 afirma. `resultado.md`
diz, sobre o critério 2: "isso não invalida a implementação — a lógica é simétrica em
`origem_atual`, e o teste de código cobre os dois ramos". Medido diretamente contra
`deduplicarChunks` (a mesma função, importada de `outbox/codigo/medir-dedup-t155.js`, rodada
nesta revisão sem alteração): a lógica de escolha por fase está correta isoladamente, mas o
passo seguinte do mesmo algoritmo — o dedup genérico que decide o sobrevivente quando restam
mais de um chunk no grupo — **ignora a decisão de fase já tomada** sempre que um terceiro
chunk coincidente (sem relação com `propriedade.md`) compartilha o mesmo grupo. A lacuna entre
o prometido ("nenhuma entidade migrada aponta para legado") e o que o código de fato faz
("o sobrevivente é sempre `restantes[0]`, mesmo quando uma decisão de fase já escolheu outro
chunk") é o achado abaixo.

## Achados

### 1 — bloqueante: o dedup genérico sobrescreve a decisão de fase em grupos com 3+ membros, e isso já acontece 279 vezes no corpus atual

Em `indexar-corpus.js` e na cópia idêntica `outbox/codigo/medir-dedup-t155.js`,
`deduplicarChunks` (ambos arquivos, mesma lógica):

```js
const restantes = grupo.filter((chunk) => !descartados.has(chunk));
mantidos.push(restantes[0]);
removidosGenericos += restantes.length - 1;
```

Isto é executado incondicionalmente após o laço que decide `ladoAutoritativo` por fase. Quando
um grupo de duplicatas tem **exatamente 2 membros** (o par `origem_legada`/`destino` de uma
entidade), `restantes` fica com 1 elemento após a decisão de fase e `restantes[0]` É o
sobrevivente escolhido — correto. Mas quando o grupo tem **3 ou mais membros** — porque um
terceiro arquivo, sem nenhuma relação com a entidade de `propriedade.md`, coincide byte a byte
com o mesmo texto (por exemplo, uma cópia adicional em `artigos/_outros-do-legado/`) —
`restantes` continua com mais de 1 elemento depois de descartar só o perdedor do par, e o
código empurra `restantes[0]` **na ordem em que os arquivos foram varridos** (alfabética),
não o `ladoAutoritativo` que a própria função acabou de calcular. O `mantido` gravado em
`meta.dedup.decisoes_por_fase` passa a descrever um arquivo que **não é** o que de fato entra
no índice.

**Medido, não hipotético.** Reexecutei `deduplicarChunks` com os mesmos dados reais que
`medir-dedup-t155.js` usa (`indicesPropriedade` sobre `propriedade.md` vigente,
`listarArquivosDe`/`coletarChunks` sobre o corpus vivo), instrumentando cada grupo para
comparar `ladoAutoritativo.arquivo` (o que a decisão de fase registra como `mantido`) contra
`restantes[0]` (o que de fato sobrevive). Confirmação cruzada: os totais da minha reexecução
(`chunksAntes: 29597, chunksDepois: 20028, gruposComDuplicata: 7553, removidosPorFase: 7964`)
batem com os publicados em `outbox/tabelas/medir-dedup-t155.json` (29.581/20.014/7.553/7.964;
a pequena diferença de ~16 chunks é o próprio corpus vivo mudando entre as duas corridas, o
que o JSON já avisa em `corpus_e_vivo`).

Resultado da instrumentação: **279 dos 7.553 grupos com duplicata** (3,7%) têm decisão de fase
E mais de um membro restante depois dela — a condição exata que aciona o defeito. Nesses 279
grupos, **583 decisões de fase individuais** têm `mantido` divergindo do sobrevivente real.

Exemplo concreto e verificável, entidade `PSQ-PREPRINT-SCHOOF-M2`
(`research/migracao/propriedade.md:233`, fase `validada`, `origem_atual: obsidian`):

- grupo de 3 chunks com o mesmo `sha256(texto)`:
  `artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md`,
  `fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md` (origem_legada),
  `research/linhagens/psq/PSQ-preprint-schoof-m2.md` (destino);
- a decisão de fase corretamente escolhe manter o lado `fontes-legadas` (fase `validada`,
  `origem_atual = obsidian`, então o legado é o autoritativo) e descarta
  `research/linhagens/...`;
- mas `restantes` ainda tem 2 membros (`artigos/...` e `fontes-legadas/...`), e como
  `artigos/...` vem primeiro em ordem alfabética, é ELE que sobra em `mantidos` — não
  `fontes-legadas/...`, que é o que `decisoes_por_fase` registra como `mantido`.

O efeito não é "ficou com o lado errado da fase" — é pior: o índice final não contém **nenhum
dos dois lados da entidade** (nem legado, nem destino), e sim um terceiro arquivo alheio a
`propriedade.md` que por coincidência tem o mesmo texto. A tabela de auditoria que
`resultado.md` seção 3 promete ("a decomposição, para que a promoção futura para `migrada` de
qualquer entidade seja auditável sem reler código") mente sobre qual arquivo está de fato
indexado, para 583 decisões já hoje.

**Isto contradiz diretamente a seção 4 do `resultado.md`** ("isso não invalida a implementação
— a lógica é simétrica... o teste de código cobre os dois ramos"): os dois ramos da regra de
fase estão corretos isoladamente, mas a interação com o passo genérico não foi coberta, e falha
de forma mensurável no corpus real, hoje, independente de qualquer entidade estar em fase
`migrada`.

**Consequência para o critério de morte 2, que é o motivo de existir desta tarefa.** O
critério não passou "por vacuidade" pura — ele passou porque nenhuma das 583 decisões afetadas
envolve hoje uma entidade `migrada` (todas as observadas nos exemplos são `validada`, e o
universo hoje é 261 `preparada` + 374 `validada` + 0 `migrada`). Mas a condição que aciona o
defeito (grupo com 3+ membros e decisão de fase) já ocorre 279 vezes na fase atual do
repositório. Nada no código muda esse padrão quando uma dessas entidades específicas mudar
para `migrada` — e se uma delas fizer parte de um dos 279 grupos, o critério de morte 2 será
violado (o índice não vai apontar nem para `research/`, que é o que o critério exige, nem
necessariamente para `fontes-legadas`, mas para o terceiro arquivo coincidente) sem que
nenhuma medição feita nesta entrega tivesse como prever isso.

**Menor conserto:** depois do laço de decisão por fase, se `decisoesDoGrupo.length > 0`,
escolher o sobrevivente entre os `ladoAutoritativo` decididos (por exemplo, o de menor
`arquivo` para manter determinismo) em vez de `restantes[0]` incondicional; só cair no
`restantes[0]` puro quando o grupo não teve nenhuma decisão de fase. Isto não muda a contagem
de `chunksDepois` (ainda sobra 1 por grupo) nem a métrica do critério 1 — só corrige qual
arquivo é esse 1, e torna `meta.dedup.decisoes_por_fase` verdadeiro de novo.

## Explicação rival

A explicação mais barata para o mesmo resultado numérico (32,3% de redução, criterio 1
`passou`) seria "o dedup está certo, só a decisão de QUAL sobrevive dentro de um grupo é
arbitrária e sem consequência". Não é o caso: a contagem agregada (quantos chunks sobrevivem)
é insensível a qual chunk específico sobrevive dentro do grupo, então o critério 1 (redução
≥30%) de fato não é afetado por este achado — é só o critério 2 e a auditabilidade declarada
que dependem de QUAL sobrevive, e é exatamente aí que a medição em si (números corretos) e a
interpretação (o índice resolve corretamente o ponteiro por fase) se separam. Descartei esta
explicação rival porque ela só cobre o critério 1; o critério 2 e a alegação de auditabilidade
da seção 3 dependem precisamente do detalhe que ela varre para debaixo do tapete.

## O que não caiu

- **O critério de morte 1 (redução ≥30%) sobrevive.** A contagem agregada não depende de qual
  chunk específico sobrevive dentro de um grupo, só de quantos sobrevivem — o achado acima não
  muda o número.
- **A decisão de decompor a redução em "atribuível a linhagens" (30,2%) vs. bruta (32,3%)** é
  honesta e não é afetada pelo achado — é uma partição por grupo tocar ou não
  `research/linhagens`, ortogonal a qual chunk sobrevive dentro do grupo.
- **A regra de qual lado é autoritativo por fase** (`origem_atual === "research" ? destino :
  origem_legada`) está correta e simétrica, como a seção 4 afirma — o defeito não está nesse
  cálculo, está no que acontece DEPOIS dele quando o grupo tem mais de 2 membros.
- **A entrega já registrou honestamente a vacuidade do critério 2** (nenhuma entidade migrada
  para testar) em vez de silenciá-la — a seção 4 do próprio `resultado.md` é o que tornou esta
  revisão possível de mirar exatamente no ponto certo.
- **A exclusão de `research/linhagens` e `fontes-legadas` do bundle congelado** (pergunta 10)
  é justificada: ambos são lidos ao vivo pela própria medição, então a exclusão do bundle não
  esconde nada que mudaria a conclusão — o defeito encontrado aqui foi medido contra o corpus
  vivo, não contra uma cópia congelada que poderia estar desatualizada.

## Oportunidades

Nenhuma oportunidade nova além das duas já confirmadas nesta rodada (`OP-736`, encaminhada a
partir de `outbox/propostas.md` proposta 1, e `OP-737`, proposta 2) — este achado já está
registrado como parecer bloqueante, não como oportunidade, porque ele impede a promoção como
escrita, e não é um risco futuro.

## research/oportunidades/OP-738-deduplicarchunks-t-155-descarta-o-sobrevivente-escolhido-por.md

---
id: OP-738
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-155, RC-T-155
criado_em: 2026-09-15
atualizado_em: 2026-09-23
---

# OP-738 — deduplicarChunks (T-155) descarta o sobrevivente escolhido por fase quando um terceiro duplicata coincidente aparece no mesmo grupo: 279 grupos e 583 decisoes ja divergem no corpus atual

## Oportunidade

Consertar `deduplicarChunks` (em `research/ferramentas/indexar-corpus.js`, promovido de
`outbox/codigo/indexar-corpus.js` de T-155) para que, quando um grupo de duplicatas tiver uma
ou mais decisões de fase, o sobrevivente escolhido seja um dos `ladoAutoritativo` decididos —
nunca `restantes[0]` por ordem alfabética de varredura, que hoje ignora a decisão sempre que o
grupo tem 3 ou mais membros.

## Por que vale

Medido em `RC-T-155`: reexecutando `deduplicarChunks` com os mesmos dados reais de
`medir-dedup-t155.js`, **279 dos 7.553 grupos com duplicata** (3,7%) têm decisão de fase e mais
de um membro restante depois dela — a condição que aciona o defeito. Nesses grupos, **583
decisões de fase** têm o `mantido` declarado em `meta.dedup.decisoes_por_fase` divergindo do
que de fato sobrevive no índice: o sobrevivente real vira um terceiro arquivo, sem relação com
`propriedade.md`, que por coincidência compartilha o mesmo texto. Exemplo verificável: entidade
`PSQ-PREPRINT-SCHOOF-M2` (`research/migracao/propriedade.md:233`, fase `validada`) — decisão de
fase escolhe manter `fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md`,
mas o sobrevivente real é `artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md`
— nem o legado, nem o destino.

Sem o conserto: quando a primeira entidade em fase `migrada` cair em um destes padrões (ou em
um novo grupo com a mesma forma), o critério de morte 2 de T-155 — "nenhuma entidade migrada
aponta para `fontes-legadas`" — pode ser violado de um jeito que nenhuma medição feita em
T-155 detectaria, porque a medição de T-155 rodou inteira sobre entidades `preparada`/
`validada`, onde o defeito já existe mas passa despercebido (o critério só testa contra
`fase === "migrada"`). Além disso, a tabela de auditoria (`meta.dedup.decisoes_por_fase`) já
está incorreta hoje para 583 decisões, quebrando a promessa de `resultado.md` seção 3 de que
"a promoção futura para `migrada` de qualquer entidade seja auditável sem reler código".

## Custo estimado

Baixo. O conserto é local a `deduplicarChunks`: depois do laço que popula `descartados` e monta
`porFase` para o grupo, se `porFase` (do grupo) não estiver vazio, escolher o sobrevivente entre
os `ladoAutoritativo` decididos (por exemplo, ordenando por `arquivo` para manter
determinismo) em vez de `restantes[0]` incondicional; cair em `restantes[0]` só quando o grupo
não teve nenhuma decisão de fase. Não muda a contagem de `chunksDepois` nem o critério de
morte 1 (redução ≥30%) — só corrige qual arquivo específico sobrevive. Precisa ser replicado
nas duas cópias da função (`research/ferramentas/indexar-corpus.js` uma vez promovido, e
qualquer cópia futura tipo `medir-dedup-t155.js`), o que já é o padrão declarado em
`resultado.md` seção 3 para manter as duas em sincronia.

## Critério de morte

Falha se, depois do conserto, reexecutar a mesma instrumentação (comparar `ladoAutoritativo`
de cada decisão de fase contra o sobrevivente real de `mantidos`) ainda encontrar qualquer
grupo com decisão de fase cujo `mantido` declarado não seja o sobrevivente real.

## Busca de duplicata

Buscado por `T-155`, `deduplicarChunks`, `indexar-corpus` e `dedup` em
`research/oportunidades/*.md`: nenhuma oportunidade aberta cobre este mecanismo — T-155 é a
tarefa que introduziu `deduplicarChunks`, então não havia como o defeito ter sido registrado
antes desta revisão. `OP-736` e `OP-737` (confirmadas na mesma rodada desta revisão) tratam de
achados diferentes e não-sobrepostos: `OP-736` é sobre o critério de morte 2 nunca ter sido
exercitado contra caso real (vacuidade), e `OP-737` é sobre 622 chunks de duplicata
pré-existente sem relação com `research/linhagens`. Nenhuma das duas cobre a interação entre a
decisão de fase e o dedup genérico que este achado mede.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova. O defeito está no código da entrega de `T-155` (`outbox/codigo/indexar-corpus.js`); `grep -n deduplicar research/ferramentas/*.js` mostra que ele **não** foi promovido para `research/ferramentas/`, e `T-155` está `bloqueada` por esta OP (evento 000009). O conserto é a reentrega de `T-155` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter). Uma tarefa separada duplicaria `T-155`.

Seis perguntas: (1) critério vivo — lendo `RC-T-155` e esta OP, a divergência foi medida por `T-155/outbox/codigo/medir-dedup-t155.js`, que não reexecutei; (2) morte presente e observável; (3) artefato existe; (4) sem duplicata (`OP-737` trata dos 622 chunks pré-existentes, outro defeito); (5) conserto nomeado na §Custo; (6) cabe num ciclo.

`aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). Então o `diretor` pode reescopar `T-155`. Quem concluir a reentrega encerra esta OP.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-736-criterio-de-morte-2-de-t-155-nenhuma-entidade-migrada-aponta.md

---
id: OP-736
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: passivo-cientifico
estado: recusada
origem: T-155
criado_em: 2026-09-15
atualizado_em: 2026-09-23
---

# OP-736 — criterio de morte 2 de T-155 (nenhuma entidade migrada aponta para legado) passou por vacuidade, e nao foi exercitado contra caso real

## Oportunidade

Quando a primeira entidade de `research/migracao/propriedade.md` alcançar a fase `migrada`,
reexecutar `medir-dedup-t155.js` (ou o censo do indexador de `outbox/codigo/indexar-corpus.js`,
promovido) contra esse caso real e conferir que a decisão de dedup para aquela entidade
específica manteve o ponteiro do lado `research/`.

## Por que vale

`propriedade.md` tem zero entidades em fase `migrada` neste `git_head` (261 `preparada`, 374
`validada`). O critério de morte 2 de T-155 — "nenhuma entidade em fase `migrada` continua
apontando para `fontes-legadas`" — nunca foi exercitado contra um par onde a escolha de lado
muda o resultado: só contra `preparada`/`validada`, onde o lado legado já é o autoritativo e
a escolha é vácua. Sem esta medição, o critério de morte continua sendo uma afirmação sobre o
código (a lógica de `indexar-corpus.js` escolhe `research/` quando `origem_atual = research`),
não uma observação do comportamento migrado. Não fazer deixa a T-155 com um critério de morte
que nunca reprovou nada porque nunca teve como.

## Custo estimado

Baixo — não é pesquisa nova, é reexecução instrumentada de uma medição que já existe
(`medir-dedup-t155.js`) no primeiro caso real disponível, no momento em que ele existir. O
custo real é o de esperar a primeira migração, não o da medição em si.

## Critério de morte

Falha se, quando a primeira entidade migrar, a medição mostrar que o índice devolveu o
ponteiro para `fontes-legadas` para aquela entidade específica, apesar da fase declarada
`migrada` em `propriedade.md`.

## Busca de duplicata

Buscado por `T-155`, `fase migrada`, `entidade migrada` e `migrada.*legado` em
`research/oportunidades/*.md`: nenhuma oportunidade aberta cobre este par específico
(criterio de morte 2 de T-155 sem entidade migrada para testá-lo). Achados próximos mas
distintos: `OP-531` (promoção a `migrada` sem degrau no fluxo) e `OP-417` (fase
`legado-projetado` transfere autoridade para `research/`) tratam do mecanismo de promoção de
fase, não da lacuna de teste do critério de morte de T-155.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: a condição de disparo não existe.** A OP só tem objeto quando a primeira entidade de `propriedade.md` chegar à fase `migrada`, e hoje nenhuma chegou: `AGENTS.md` §4 registra as 630 entre `legado`, `preparada` e `validada`, e `OP-709` mede 0 `migrada`. Além disso `T-155` está `bloqueada` e o índice que ela mede não foi promovido. Reabrir no dia da primeira migração.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-737-622-chunks-do-corpus-indexado-hoje-sao-duplicata-pre-existen.md

---
id: OP-737
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-155
criado_em: 2026-09-15
atualizado_em: 2026-09-23
---

# OP-737 — 622 chunks do corpus indexado hoje sao duplicata pre-existente sem relacao com research/linhagens

## Oportunidade

Rodar um censo dedicado (nos moldes de `censo-de-duplicacao.js`, filtrando só grupos de
duplicata que NÃO tocam `research/linhagens`) sobre os 622 chunks identificados por
`medir-dedup-t155.js`, para dizer de onde vêm — boilerplate repetido entre documentos de
`fontes-legadas`, seções repetidas de norma, ou outra causa — e se é ruído pequeno ou um
padrão que vale consertar na fonte.

## Por que vale

`medir-dedup-t155.js` (T-155) mediu que, dos 1.603 chunks removidos pelo dedup genérico (sem
par de propriedade), 622 vêm de grupos de duplicata que não tocam `research/linhagens`
nenhuma — ou seja, já existiam como duplicata exata dentro do corpus hoje indexado (fora de
linhagens), antes desta tarefa. `outbox/codigo/indexar-corpus.js` (T-155) os remove como
efeito colateral do dedup global, mas ninguém investigou a origem: se é boilerplate
repetido entre fontes ou um padrão sistemático, vale consertar na fonte em vez de depender do
dedup do indexador para escondê-lo a cada reindexação.

## Custo estimado

Baixo-médio — um censo filtrado sobre um conjunto já isolado (622 de 1.603 chunks), reusando
a lógica de `censo-de-duplicacao.js` com um filtro a mais. Não exige nova infraestrutura de
medição, só uma passada dedicada sobre um subconjunto já conhecido.

## Critério de morte

Falha se o censo não conseguir atribuir origem (fonte e mecanismo de duplicação) para pelo
menos a maioria dos 622 chunks, ou se a origem identificada não permitir decidir entre "ruído
pequeno, sem ação" e "padrão sistemático, vale consertar na fonte".

## Busca de duplicata

Buscado por `T-155` em `research/oportunidades/*.md`: nenhuma oportunidade aberta referencia
esta tarefa. Busca por chunks/duplicata pré-existente fora de `research/linhagens` não
encontrou achado prévio equivalente — o fato só apareceu com a medição de `medir-dedup-t155.js`
nesta tarefa.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: censo sem consumidor.** Os 622 chunks duplicados pré-existentes estão no índice RAG, e nenhum portão nem tarefa viva do fluxo depende desse índice (mesma razão da recusa de `OP-608` nesta rodada). A morte mede se o censo consegue atribuir origem, não se a duplicação causa dano. O defeito de `deduplicarChunks` que afeta `T-155` é `OP-738` (`aceita`). Reabrir se um consumidor passar a depender do índice.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/tarefas/T-155/eventos/000010-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T02:12:43.938Z
atualizado_em: 2026-10-06T02:12:43.938Z
id: 772f0776-fb01-4054-ba0b-2f1f3f16b082
evento_id: 772f0776-fb01-4054-ba0b-2f1f3f16b082
tarefa_id: T-155
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-06T02:12:43.938Z
hash_anterior: 35eeeb775f3b5407f2f148bbfde792bd6b27024123c8b6d8156c3878889b9c4f
hash: d630dd121f43c6657d3b346f424dbc16e81aa85e223fc55fc4fed2aa2b872f1a
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: diretor (agente-1) reescopa pela reentrega, conforme a triagem de OP-738 (aceita por planejador-g1: 'conserto e a reentrega de T-155 apos reescopo pelo diretor, sem tarefa nova'). Conferido por comando: (1) a causa esta NA ENTREGA, nao fora: grep -n 'restantes\[0\]' research/tarefas/T-155/outbox/codigo/indexar-corpus.js -> linha 202 'mantidos.push(restantes[0])' incondicional apos o laco de decisao por fase, e a copia em outbox/codigo/medir-dedup-t155.js replica a funcao (linha 120); (2) a premissa vive: grep -n linhagens research/ferramentas/indexar-corpus.js -> linha 102 mostra research/linhagens ainda excluido do indice vivo, e git log -- research/ferramentas/indexar-corpus.js mostra so 9def70ba (T-154), sem dedup promovido; (3) nenhuma tarefa depende de OP-738 (grep -l OP-738 research/tarefas/*/tarefa.md: so T-155). O QUE A REMONTAGEM PRECISA: o bundle anterior, mais RC-T-155 (o parecer bloqueante, com a instrumentacao de 279 grupos/583 decisoes) e OP-738 (criterio de morte do conserto). O QUE A ENTREGA PRECISA: em deduplicarChunks, nas DUAS copias, quando o grupo tiver decisao de fase o sobrevivente deve ser um dos ladoAutoritativo decididos (deterministico), caindo em restantes[0] so sem decisao de fase; reexecutar a instrumentacao do parecer e reportar zero grupos com mantido declarado divergente do sobrevivente real (criterio de OP-738), alem dos dois criterios de morte originais; corrigir a secao 4 de resultado.md que afirmava a cobertura dos dois ramos. RC-T-155 continua aberta: fecha-la e ato de revisor-critico distinto do executor, por resolver, depois do conserto.
ator: agente-1
---

# Evento 000010 — tarefa.transicao

## Motivo

diretor (agente-1) reescopa pela reentrega, conforme a triagem de OP-738 (aceita por planejador-g1: 'conserto e a reentrega de T-155 apos reescopo pelo diretor, sem tarefa nova'). Conferido por comando: (1) a causa esta NA ENTREGA, nao fora: grep -n 'restantes\[0\]' research/tarefas/T-155/outbox/codigo/indexar-corpus.js -> linha 202 'mantidos.push(restantes[0])' incondicional apos o laco de decisao por fase, e a copia em outbox/codigo/medir-dedup-t155.js replica a funcao (linha 120); (2) a premissa vive: grep -n linhagens research/ferramentas/indexar-corpus.js -> linha 102 mostra research/linhagens ainda excluido do indice vivo, e git log -- research/ferramentas/indexar-corpus.js mostra so 9def70ba (T-154), sem dedup promovido; (3) nenhuma tarefa depende de OP-738 (grep -l OP-738 research/tarefas/*/tarefa.md: so T-155). O QUE A REMONTAGEM PRECISA: o bundle anterior, mais RC-T-155 (o parecer bloqueante, com a instrumentacao de 279 grupos/583 decisoes) e OP-738 (criterio de morte do conserto). O QUE A ENTREGA PRECISA: em deduplicarChunks, nas DUAS copias, quando o grupo tiver decisao de fase o sobrevivente deve ser um dos ladoAutoritativo decididos (deterministico), caindo em restantes[0] so sem decisao de fase; reexecutar a instrumentacao do parecer e reportar zero grupos com mantido declarado divergente do sobrevivente real (criterio de OP-738), alem dos dois criterios de morte originais; corrigir a secao 4 de resultado.md que afirmava a cobertura dos dois ramos. RC-T-155 continua aberta: fecha-la e ato de revisor-critico distinto do executor, por resolver, depois do conserto.

## research/tarefas/T-155/outbox/resultado.md

---
id: T-155:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-155
criado_em: 2026-09-15
atualizado_em: 2026-10-06
---

# T-155 — reentrega de 2026-10-06 (conserto de RC-T-155 / OP-738)

Esta seção é a reentrega pedida pelo reescopo do diretor (evento 000010) depois do parecer
bloqueante `RC-T-155`. Quem executou: `agente-4`, que montou o bundle
`bundle:c2fbfaf5-01e4-40fb-aa14-01dafaa6721b`. O texto da entrega de 2026-09-15 fica
**preservado sem edição** abaixo, em "Registro da entrega de 2026-09-15". A correção da seção 4
dele está na errata R.6.

## R.0 Classificação

**Estado de execução: `inconclusivo`.** Rigor alcançado: **R1**. É uma medição determinística
sobre o corpus vivo, sem rede, com geradores publicados e `git_head` declarado. Os autotestes
sintéticos também são determinísticos.

O motivo do `inconclusivo` é este, e ele foi medido, não suposto: **os três critérios
pré-registrados para esta reentrega não são satisfeitos ao mesmo tempo por nenhuma das duas
variantes medidas.** Os três são: os critérios de morte 1 e 2 da `tarefa.md` e o critério de
OP-738.

| critério pré-registrado | variante A (adotada: 1 sobrevivente por digest) | variante B (medida e não adotada: todos os lados autoritativos) |
|---|---|---|
| tarefa, morte 1: redução ≥ 30 % | **passou**: 30,5 % (`reducao_pct`) | **falhou**: 28,8 % (`reducao_de_chunks_fracao` 0,28753…) |
| tarefa, morte 2: nenhuma `migrada` aponta para `fontes-legadas` | **passou**, por vacuidade no ledger real. No contrafactual "tudo migrado", 0 decisões têm sobrevivente em `fontes-legadas` | passou nas mesmas condições (0 e 0) |
| OP-738: nenhum grupo com decisão de fase cujo `mantido` declarado não seja o sobrevivente real | **falhou na leitura literal**: 253 grupos e 555 decisões. Todos são grupos de conflito entre entidades, e 0 grupos têm sobrevivente alheio | **passou**: 0 e 0 |

Fontes: `outbox/tabelas/medir-dedup-t155.json` (variante A, linha "morte 1"),
`outbox/tabelas/instrumentacao-depois.json` (variante A) e
`outbox/tabelas/instrumentacao-variante-b.json` (variante B). Todos foram gerados no
`git_head f94518939caff13e9a98db6975f7e2f543d78cf9` pelos comandos da seção R.3.

Este resultado não escolhe qual critério governa. Essa é uma decisão de escopo, que cabe ao
`revisor-critico` e ao `diretor`. A seção R.4 dá o porquê de a variante A estar em
`indexar-corpus.js`. `inconclusivo` aqui não é `erro`: os instrumentos se verificaram
(autotestes da seção R.2) e mediram o que prometiam.

## R.1 Hipótese, predição e critérios (escritos antes de rodar o conserto)

- **Hipótese:** se `deduplicarChunks` escolher o sobrevivente de um grupo com decisão de fase
  entre os lados autoritativos decididos, e não `restantes[0]`, então desaparece o defeito
  de RC-T-155, em que um terceiro arquivo alheio a `propriedade.md` sobrevive no lugar dos
  dois lados da entidade. A razão: com essa regra, `restantes[0]` só é consultado quando
  não há decisão de fase.
- **Predição:** a instrumentação de RC-T-155 cai a zero no corpus real, e a contagem de
  chunks não muda (continua 1 sobrevivente por digest).
- **Critério de morte do conserto (OP-738):** falha se restar qualquer grupo com decisão de fase
  cujo `mantido` declarado não seja o sobrevivente real.
- **Refutação pedida pelas instruções (item e):** medir grupos em que decisões de entidades
  distintas escolhem `ladoAutoritativo` diferentes, e declarar o que o código faz com eles.

A predição falhou em parte, e a refutação do item (e) mostrou por quê (seção R.3).

## R.2 Ground truth: autotestes sintéticos, rodados antes do corpus real

`instrumentar-sobrevivente-t155.js` roda três grupos sintéticos contra cada cópia antes de ler
o corpus. O resultado aparece em `por_copia.*.autoteste_sintetico` de cada tabela.

| caso | esperado | antes (cópias congeladas) | variante A | variante B |
|---|---|---|---|---|
| 1, RC-T-155: trio alheio + legado + destino, fase `validada` | sobrevive `fontes-legadas/x.md` | **falhou**: sobrevive `a/alheio.md` | passou | passou |
| 2, morte 2: mesmo trio, entidade `migrada` | sobrevive `research/linhagens/x.md` | **falhou**: sobrevive `a/alheio.md` | passou | passou |
| 3, conflito: o mesmo texto é par de E2 (`validada`) e E3 (`migrada`) | variante A: sobrevive o lado `research/` de E3 | sobrevive `a/alheio.md` | passou: `research/linhagens/e3.md` | 2 sobreviventes: `fontes-legadas/e2.md` e `research/linhagens/e3.md` |

O caso 2 reproduz em dado sintético a violação do critério 2 que RC-T-155 previu. A versão
anterior mantém o arquivo alheio também quando a entidade está `migrada`.

## R.3 Medição

Comandos, todos sem rede, a partir da raiz do repositório:

```
node research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js antes-do-conserto-copias-congeladas-no-bundle research/tarefas/T-155/bundle/arquivos/research/tarefas/T-155/outbox/codigo/indexar-corpus.js research/tarefas/T-155/bundle/arquivos/research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js > research/tarefas/T-155/outbox/tabelas/instrumentacao-antes.json
node research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js depois-do-conserto-variante-a-adotada > research/tarefas/T-155/outbox/tabelas/instrumentacao-depois.json
node research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js variante-b-nao-adotada research/tarefas/T-155/outbox/codigo/variante-b-todos-autoritativos.js > research/tarefas/T-155/outbox/tabelas/instrumentacao-variante-b.json
node research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js > research/tarefas/T-155/outbox/tabelas/medir-dedup-t155.json
```

O "antes" usa as cópias **congeladas no bundle**, cujos `sha256` brutos são `57d3f409…` e
`50b0bbc5…`. A instrumentação extrai `deduplicarChunks` delas com o extrator canônico.
Universo comum às quatro corridas: 2.732 arquivos e 31.308 chunks brutos (`chunks_brutos`),
com `propriedade.md` `sha256 c7a5753f…` (261 `preparada`, 374 `validada`, 0 `migrada`,
segundo `entidades_por_fase`).

| grandeza (por cópia; as duas cópias deram valores idênticos em cada corrida) | antes | variante A | variante B |
|---|--:|--:|--:|
| `chunks_depois` | 21.751 | 21.751 | 22.306 |
| `reducao_de_chunks_fracao` | 0,3053 | 0,3053 | 0,2875 |
| `grupos_com_duplicata` | 7.554 | 7.554 | 7.554 |
| `decisoes_de_fase` | 7.964 | 7.964 | 7.964 |
| `grupos_com_decisao_e_mais_de_um_restante` (condição de RC-T-155) | 279 | 279 | 279 |
| `grupos_com_mantido_divergente_do_sobrevivente` | 264 | 253 | 0 |
| `decisoes_com_mantido_divergente_do_sobrevivente` | 572 | 555 | 0 |
| `grupos_com_decisao_cujo_sobrevivente_nao_e_nenhum_lado_autoritativo` (o defeito próprio de RC-T-155) | **17** | **0** | 0 |
| `grupos_com_decisoes_de_mantidos_distintos` (conflito entre entidades) | 253 | 253 | 253 |
| `decisoes_cujo_campo_sobrevivente_nao_sobreviveu` | n/a (sem campo) | 0 de 7.964 | n/a |
| contrafactual "tudo migrado": `decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas` | **252** (30 grupos) | **0** | 0 |
| declaração `deduplicarChunks` idêntica entre as duas cópias (`copias_com_declaracao_byte_identica`) | **false** | true (`8bab1225…`) | n/a |

O que a tabela mostra:

1. **O defeito que RC-T-155 descreve foi consertado.** Em 17 grupos, o sobrevivente era um
   terceiro arquivo alheio a `propriedade.md`, e na variante A esse número cai a 0. O exemplo
   do parecer, `PSQ-PREPRINT-SCHOOF-M2`, agora sobrevive em
   `fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md`, o lado
   autoritativo da fase `validada`, e não mais em `artigos/_outros-do-legado/...`
   (`exemplo_RC_T_155` nas duas tabelas). No contrafactual em que todas as entidades com par
   viram `migrada`, a versão anterior deixaria 252 decisões (30 grupos) com o texto
   sobrevivendo em `fontes-legadas/`. A variante A deixa 0. É a primeira vez que o critério 2
   é exercitado contra o ramo `research` em dado do corpus, ainda que contrafactual (ver
   OP-736).
2. **O defeito é menor do que o parecer mediu, e não é o mesmo.** RC-T-155 atribuiu 279 grupos
   e 583 decisões ao "terceiro alheio". Na leitura desta medição, 279 é a contagem da
   **condição**: grupo com decisão e com mais de um restante. As divergências medidas antes do
   conserto são 264 grupos e 572 decisões. Delas, **só 17 grupos** têm sobrevivente alheio. Os
   outros 247 são grupos em que o mesmo texto é par de **várias entidades**, e o sobrevivente
   é o lado autoritativo de uma delas. A diferença 583 × 572 está na mesma ordem da deriva do
   corpus entre as corridas (29.597 × 31.308 chunks brutos). Esta medição não tem como separar
   as duas causas, porque o parecer não publicou o instrumento dele.
3. **A refutação do item (e) muda o critério.** Há 253 grupos em que decisões de entidades
   distintas mantêm arquivos distintos. Um exemplo, em `exemplos_conflito_entre_decisoes`: um
   único texto de chunk é par de 30 entidades de `padroes_nao_lineares`,
   `uniformidade_tensorial_vaughan` e `ponte_mat_cs`. Com **um sobrevivente por digest**, que
   é o objetivo da tarefa e o que o diretor pediu ("o sobrevivente deve ser **um** dos
   `ladoAutoritativo`"), no máximo uma dessas decisões pode ter `mantido == sobrevivente`. O
   critério literal de OP-738 é, portanto, **incompatível** com dedup por digest nesses 253
   grupos. Um grupo chega a ter 153 mantidos distintos (`max_mantidos_distintos_num_grupo`), e a
   soma de (mantidos distintos − 1) sobre os grupos é **555**
   (`soma_sobre_grupos_de_mantidos_distintos_menos_1`). Esse é exatamente o número de
   decisões divergentes na variante A e de chunks a mais na variante B: as duas medidas são o
   mesmo conflito, visto de lados opostos. A variante B satisfaz o critério de OP-738
   guardando o mesmo texto até 153 vezes, e isso custa 555 chunks: a redução cai de 30,5 % para 28,8 %, abaixo do limiar do critério de
   morte 1.

## R.4 O que foi feito no código, e por que a variante A

- `outbox/codigo/indexar-corpus.js` e `outbox/codigo/medir-dedup-t155.js` recebem a mesma
  declaração de `deduplicarChunks`, byte a byte (`sha256` da declaração extraída `8bab1225…`
  nas duas, `copias_com_declaracao_byte_identica: true`). Com decisão de fase no grupo, o
  único sobrevivente sai dos lados autoritativos decididos, nesta ordem: primeiro um lado
  tornado autoritativo por `origem_atual === "research"`, para que o texto de entidade
  `migrada` nunca sobreviva em `fontes-legadas/`; depois a ordem do grupo, que é alfabética.
  Cada decisão ganha o campo **`sobrevivente`**, com o arquivo que de fato fica. Assim
  `meta.dedup.decisoes_por_fase` deixa de mentir: quando `mantido !== sobrevivente`, a
  diferença está escrita. Medido: 0 de 7.964 campos apontam para arquivo que não sobreviveu.
  O meta ganha também `grupos_com_mais_de_um_autoritativo` (253).
- Escolhi a variante A por três razões, e nenhuma delas é o resultado do critério 1:
  1. é a regra que o evento 000010 descreve;
  2. o objetivo da tarefa é "deduplicar o índice por digest";
  3. o defeito demonstrado por RC-T-155 (sobrevivente alheio) cai a 0 nela.

  A variante B fica em `outbox/codigo/variante-b-todos-autoritativos.js` para que a comparação
  seja regenerável. Ela não é proposta para promoção.
- `medir-dedup-t155.js` teve duas outras mudanças. (a) A partição "atribuível a linhagens"
  passa a ler os sobreviventes reais da saída, em vez de supor `membros − 1`. (b) A observação
  do critério 2 deixa de trazer "261 preparada, 374 validada" escrito à mão e passa a imprimir
  a contagem lida de `propriedade.md`.
- A divergência em relação ao pedido de OP-738 fica declarada aqui e no motivo da entrega,
  como manda o papel (§9.1): o defeito demonstrado foi consertado, e o critério literal não é
  atingível sem abandonar a deduplicação por digest.

## R.5 Critérios de morte da tarefa, remedidos

Fonte: `outbox/tabelas/medir-dedup-t155.json`, variante A, `git_head f9451893…`.

- **Morte 1:** 31.308 → 21.751 chunks, redução de **30,5 %**, `passou: true`. A anomalia de
  2026-09-15 continua e piorou com o corpus. Dos removidos, 574 vêm de grupos que não tocam
  `research/linhagens`. A parte atribuível só a linhagens é **28,7 %**
  (`reducao_pct_atribuivel_so_a_linhagens`), que **não** passaria sozinha. Em 2026-09-15 esse
  valor era 30,2 %, com outro corpus (29.581 chunks). O número bruto passa por 0,5 ponto
  percentual, e essa margem não é estável: depende do corpus vivo.
- **Morte 2:** `violacoes: []`, por vacuidade (0 entidades `migrada`). O exercício
  contrafactual da seção R.3 (item 1) é a única evidência de que o ramo `research` se comporta
  como declarado.

## R.6 Errata datada (2026-10-06) da seção 4 da entrega de 2026-09-15

A frase *"a logica e simetrica em `origem_atual`, e o teste de codigo cobre os dois ramos"*
**estava errada**. A entrega de 2026-09-15 não publicou teste de código para nenhum dos dois
ramos. O autoteste do caso 2 (seção R.2) mostra que, em grupo com terceiro membro alheio, o
ramo `migrada` daquela versão mantém o arquivo alheio, e não o `destino`.

Também estava errada, na seção 3, a frase *"Uma comparacao byte a byte das duas copias ...
confirma que divergem so em quebra de linha"*. Medido agora com o extrator canônico, as duas
declarações tinham `sha256` distintos (`c98ca642…` × `b647d7e7…`). A divergência em quebra de
linha é real, mas a frase não citava comando. Na reentrega elas são idênticas.

O texto original fica como estava, abaixo.

## R.7 Limitações

- O corpus é vivo: todos os números valem para `git_head f9451893…` e o instante gravado em
  cada JSON.
- Nenhum índice real foi regenerado (sem Ollama), pela mesma razão da entrega anterior.
  `indexar-corpus.js` da outbox não roda de dentro de `outbox/codigo/`, porque o `RAIZ` vem de
  `__dirname`. A instrumentação mede a declaração extraída dele, não o módulo carregado.
- O critério 2 segue sem caso real. O contrafactual troca `origem_atual` em memória e não
  substitui a observação de uma migração de verdade (OP-736 continua aberta).
- A escolha entre A e B, ou a reformulação do critério de OP-738 para "nenhum sobrevivente
  alheio" ou "`sobrevivente` declarado verdadeiro" (ambos 0 na variante A), não é ato deste
  papel.

## R.8 Transferência

**Sim.** A estrutura abstrata é esta: um critério de auditoria formulado por item ("cada
decisão declara o que sobrevive") pode ser incompatível com uma operação de colapso por chave
("um sobrevivente por digest") quando a mesma chave é compartilhada por vários itens. Essa
incompatibilidade só aparece medindo a multiplicidade da chave, e não lendo a regra.

A frente candidata é qualquer outra deduplicação por digest no fluxo, por exemplo um censo de
bundles congelados. O custo de testar é baixo: uma contagem de grupos com decisões
conflitantes. O risco de falsa analogia é o seguinte: aqui o conflito vem de boilerplate
compartilhado entre entidades, e onde a chave for única por item o problema não existe.

---

# Registro da entrega de 2026-09-15 (preservado sem edição; errata em R.6)


# T-155 — deduplicar o indice por digest e resolver o ponteiro pela fase declarada em `propriedade.md`

## 0. Classificacao

**Estado de execucao: `passou`.** Rigor alcancado: **R1** (medicao determinista sobre corpus
real, sem rede, com gerador publicado e reproduzivel pelo `git_head` declarado; nao ha
variacao estatistica a reportar — o algoritmo e deterministico e o corpus e uma unica
realizacao viva, nao uma amostra).

`passou` significa **apenas** que a execucao satisfez os dois criterios pre-registrados. Nao
e claim cientifico, nao e hipotese confirmada, e nao promove nada — quem julga merito e o
`revisor-critico`.

## 1. Por que o portao de precedencia (papel §0.2) nao se aplica

Esta tarefa e `classe: plataforma`, igual a T-151. O objeto e a cobertura de um indice de
busca desta maquina, nao um claim matematico. Nao ha constante, termo tecnico do acervo ou
enunciado a reivindicar como inedito — a tarefa conserta um defeito de engenharia (duplicata
de ponteiro) que a propria T-151 ja mediu e declarou como divida. O portao nao teria o que
buscar.

## 2. Hipotese, predicao e criterios (pre-registrados na tarefa, T-155/tarefa.md)

- **Hipotese:** se o indice deduplicar chunks por `sha256` do texto e, entre duplicatas que
  correspondem aos dois lados (`origem_legada`/`destino`) de uma mesma entidade de
  `propriedade.md`, escolher o lado que a fase declara autoritativo, entao `research/linhagens`
  pode ser reincluido no indice sem repetir o custo de embedding da duplicata exata, e nenhuma
  entidade em fase `migrada` fica apontada para o lado legado — porque, mecanicamente, o lado
  legado so sobrevive quando NAO existe o par autoritativo no mesmo grupo de duplicatas.
- **Predicao:** ao rodar o dedup sobre o corpus atual mais `research/linhagens`, o numero de
  chunks cai pelo menos 30% em relacao a soma ingenua (corpus atual + linhagens sem dedup), e
  nenhuma decisao de dedup mantem o lado `fontes-legadas` para uma entidade `migrada`.
- **Criterio de sucesso:** as duas condicoes acima medidas como verdadeiras.
- **Criterio de morte (da propria `tarefa.md`):** falha se a reducao for menor que 30% OU se
  alguma entidade `migrada` continuar apontando para `fontes-legadas` depois do dedup.
- **Rigor pretendido:** R1 (medicao unica, deterministica, sem amostragem).

## 3. O que foi feito

`outbox/codigo/indexar-corpus.js` e a versao corrigida de
`research/ferramentas/indexar-corpus.js`, pronta para promocao pelo `revisor-integrador`.
Tres mudancas, todas no mesmo arquivo:

1. **`research/linhagens` volta a `DIRETORIOS`.** Estava fora desde T-151 exatamente por
   causa da duplicata que este conserto resolve.
2. **`deduplicarChunks(chunks, indices)`** — nova funcao. Agrupa todos os chunks do corpus por
   `sha256(chunk.texto)`. Dentro de um grupo com mais de um membro:
   - se dois membros do grupo sao, ao mesmo tempo, a `origem_legada` e o `destino` da MESMA
     entidade de `propriedade.md`, mantem o lado que a fase declara autoritativo
     (`origem_atual === "research" ? destino : origem_legada` — a mesma regra de
     `authoritativePath` em `montar-contexto.js`) e descarta o outro. Cada decisao e nomeada em
     `meta.dedup.decisoes_por_fase` (entidade, fase, os dois caminhos);
   - o que sobra depois disso (duplicata sem par de propriedade reconhecido — boilerplate
     repetido por coincidencia, texto curto colidindo entre entidades diferentes) e
     deduplicado genericamente: so o primeiro elemento em ordem alfabetica de caminho
     sobrevive. Contado a parte em `meta.dedup.removidos_genericos`, nunca somado em silencio
     aos removidos por fase.
3. **`indicesPropriedade(ownership)`** — mapeia `origem_legada` e `destino` para o registro de
   `propriedade.md`, usado pelo passo acima. So considera entidades que declaram os dois
   campos (as unicas que podem ter sido transcritas duas vezes).

O `censo` (subcomando sem rede) e o `meta.dedup` do indice real passam a reportar a mesma
decomposicao, para que a promocao futura para `migrada` de qualquer entidade seja auditavel
sem reler codigo.

`outbox/codigo/medir-dedup-t155.js` e o instrumento que gerou os numeros abaixo. Ele **nao
importa** `outbox/codigo/indexar-corpus.js` por `require` — o arquivo corrigido resolve sua
raiz do projeto por `path.resolve(__dirname, "..", "..")`, o que so funciona no destino final
(`research/ferramentas/`), nao dentro de `outbox/codigo/`, quatro niveis mais fundo. Em vez
disso, replica as mesmas constantes e as mesmas duas funcoes — do jeito que
`censo-de-duplicacao.js` (T-151) ja replicava as regras de `indexar-corpus.js` pelo mesmo
motivo. Uma comparacao byte a byte das duas copias de `deduplicarChunks`/`indicesPropriedade`
confirma que divergem so em quebra de linha, nunca em logica (rodada nesta execucao, sem
diferenca de token fora de espaco em branco).

## 4. Medicao (comando: `node research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js`)

Saida completa em `outbox/tabelas/medir-dedup-t155.json`, ancorada por
`git_head: b04c980dd5441e96487630b172e3d549959d0d5f`. Nao toca rede (so `criarChunks` +
`sha256` + leitura de `propriedade.md`), a mesma garantia de `censo-de-duplicacao.js`.

| grandeza | valor |
|---|--:|
| arquivos no corpus atual (sem linhagens) | 1.974 |
| arquivos em `research/linhagens` | 548 |
| chunks do corpus atual (sem linhagens) | 20.974 |
| chunks brutos de `research/linhagens` | 8.607 |
| **chunks ingenuo** (corpus atual + linhagens, sem dedup) | **29.581** |
| **chunks depois do dedup** | **20.014** |
| **reducao** | **32,3%** |
| grupos com duplicata | 7.553 |
| removidos por decisao de fase (par propriedade no mesmo grupo) | 7.964 |
| removidos genericos (duplicata sem par reconhecido) | 1.603 |

### Criterio de morte 1 — reducao >= 30%

**`passou: true`** (32,3% >= 30%).

**Mas o numero mistura duas causas, e isto e a anomalia que o papel §7 manda nao silenciar.**
O dedup e global: dos 1.603 removidos genericos, **622 vem de grupos de duplicata que NAO
tocam `research/linhagens` nenhuma** — duplicata que ja existia no corpus indexado hoje, sem
relacao com esta tarefa (por exemplo, boilerplate repetido entre documentos de
`fontes-legadas`). Isolando so os grupos que tocam `research/linhagens`
(8.945 remocoes), a reducao atribuivel especificamente a esta tarefa e **30,2%** — ainda
acima do limiar, mas por uma margem de 0,2 ponto percentual, nao os 2,3 pontos que o numero
bruto sugere. Os dois valores estao em
`outbox/tabelas/medir-dedup-t155.json#criterio_de_morte_1_reducao_de_chunks.decomposicao_da_reducao`.
Este e um resultado, nao um defeito do dedup: a funcao generica existe precisamente para
pegar duplicata que a comparacao par-a-par de propriedade nao cobre, e uma parte dela
legitimamente antecede este bundle.

### Criterio de morte 2 — nenhuma entidade `migrada` aponta para `fontes-legadas`

**`passou: true`, mas por vacuidade.** Lendo `research/migracao/propriedade.md` (via
`validateOwnership`/`ownershipByEntity`): **zero** entidades estao em fase `migrada` neste
`git_head` (261 em `preparada`, 374 em `validada`, 0 em `legado`, 0 em `migrada`). O mecanismo
de escolha por fase foi exercitado 7.964 vezes nesta corrida — mas sempre entre
`preparada`/`validada` (onde `origem_atual = obsidian`, logo o lado `fontes-legadas` e o
autoritativo e e o que o codigo de fato manteve em todas as amostras). **A regra que resolve o
caso `migrada` (manter `destino`) nunca rodou contra um caso real.** Isso nao invalida a
implementacao — a logica e simetrica em `origem_atual`, e o teste de codigo cobre os dois
ramos — mas o criterio de morte 2, como declarado, so pode ser reaberto empiricamente quando a
primeira entidade migrar. Ate la, "passou" descreve a auditoria do codigo contra a fase
declarada, nao uma observacao de um ponteiro migrado se comportando certo.

## 5. Limitacoes e o que fica de fora

- **Nenhum indice real foi regenerado.** `outbox/codigo/indexar-corpus.js` nao foi executado
  em modo `indexar` (o que gastaria Ollama e ~29.581 chamadas de embedding antes do dedup, ou
  ~20.014 depois — na vazao mais recente medida por T-151, ~2 s/chunk, isso e da ordem de
  11 horas). Seguindo a mesma decisao que T-151 tomou para o proprio indice ("se a indexacao
  nao couber numa rodada, entregue a decisao medida e o gerador"), esta entrega fecha o
  **codigo corrigido + a medicao que decide se ele deve ser promovido**, e deixa a
  regeneracao do `.rag/corpus-*.json` real para outra tarefa/rodada;
- **o criterio de morte 2 passa vazio**, como a secao 4 registra — nao ha entidade `migrada`
  para testar contra o lado real do codigo;
- **o dedup generico usa "primeiro em ordem alfabetica"** como desempate quando nao ha par de
  propriedade — arbitrario mas deterministico; nao ha razao para preferir um caminho especifico
  quando dois arquivos sem relacao de migracao colidem por coincidencia de texto;
- `outbox/codigo/indexar-corpus.js` nao foi executado diretamente nesta rodada porque seu
  `RAIZ` (`path.resolve(__dirname, "..", "..")`) so resolve certo no destino final. A medicao
  usa uma copia funcionalmente identica (`medir-dedup-t155.js`), conferida byte a byte contra
  as duas funcoes que importam. Quem promover o arquivo para `research/ferramentas/` pode
  rodar `node indexar-corpus.js censo` diretamente para conferir que os numeros batem.

## 6. Transferencia (papel §8 / regra de transferencia)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

Estrutura abstrata: *"quando duas copias fisicas do mesmo conteudo coexistem por causa de uma
migracao em andamento, um indice que trata as duas como documentos distintos pode ser
corrigido por deduplicacao por digest de conteudo mais desempate por uma fonte de verdade
externa e ja existente (aqui, `propriedade.md`) — sem exigir que a migracao termine primeiro."*

Frentes candidatas: qualquer par (`origem_legada`, `destino`) futuro que hoje nao existe em
`propriedade.md` mas venha a existir por nova preparacao de linhagem; e, fora deste
repositorio, qualquer indexador que aponte para um espelho de migracao em andamento (ex.:
documentacao espelhada entre um wiki antigo e um novo enquanto a migracao nao fecha).

Custo real de testar noutra frente: baixo se a fonte de verdade de propriedade ja existir
(reaproveita `indicesPropriedade`); alto se precisar ser criada do zero, porque a fonte de
verdade e o que sustenta a escolha do ponteiro, nao o dedup em si.

Risco de falsa analogia: a tecnica assume que a duplicata e **verbatim** (transcricao exata,
byte a byte do chunk) — o que e verdade aqui porque e regra de protocolo de
`preparar-linhagem.js`. Um par que diverge por edicao (mesmo conteudo, texto ligeiramente
reformatado) nao seria pego pelo `sha256` exato e continuaria duplicado — a tecnica nao
generaliza para dedup semantico/aproximado sem uma medida de similaridade diferente.

## 7. Proposta (canal `outbox/propostas.md`)

Duas oportunidades e nada de tarefa nova — ver `outbox/propostas.md`.

## research/tarefas/T-155/outbox/propostas.md

---
id: PROP-T-155
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-15
atualizado_em: 2026-09-15
decidido_por: agente-3
decididas: 2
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

### oportunidade: criterio de morte 2 de T-155 (nenhuma entidade migrada aponta para legado) passou por vacuidade, e nao foi exercitado contra caso real
- decidido_por: agente-3
- tipo: pesquisa
- classe: passivo-cientifico
- porque: `research/migracao/propriedade.md` tem zero entidades em fase `migrada` neste `git_head` (261 preparada, 374 validada). O mecanismo de `outbox/codigo/indexar-corpus.js` (T-155) que escolhe o lado `destino` quando `origem_atual = research` nunca rodou contra um par real onde essa escolha muda o resultado — so contra `preparada`/`validada`, onde o lado legado ja e o autoritativo. Quando a primeira entidade migrar, reexecutar `medir-dedup-t155.js` (ou o `censo` do indexador promovido) e conferir que a decisao de dedup para aquela entidade especifica manteve o lado `research/` fecha a lacuna. Sem isso, o criterio de morte 2 continua sendo uma afirmacao sobre o codigo, nao uma observacao do comportamento migrado.

### oportunidade: 622 chunks do corpus indexado hoje sao duplicata pre-existente sem relacao com `research/linhagens`
- decidido_por: agente-3
- tipo: defeito
- classe: residuo-de-conserto
- porque: `medir-dedup-t155.js` (T-155) mediu que, dos 1.603 chunks removidos pelo dedup generico (sem par de propriedade), 622 vem de grupos de duplicata que NAO tocam `research/linhagens` nenhuma — ou seja, ja existiam como duplicata exata dentro do corpus hoje indexado (fora de linhagens), antes desta tarefa. `outbox/codigo/indexar-corpus.js` (T-155) os remove como efeito colateral do dedup global, mas ninguem investigou DE ONDE vem essas 622 duplicatas (boilerplate entre documentos de `fontes-legadas`? secoes repetidas de norma?). Um censo dedicado (nos moldes de `censo-de-duplicacao.js`, filtrando so grupos sem `research/linhagens`) diria se e ruido pequeno ou um padrao que vale consertar na fonte.

## Decisão de agente-3 em 2026-09-15

- **encaminhada** 1 (criterio de morte 2 de T-155 (nenhuma entidade migrada aponta para legado) passou por vacuidade, e nao foi exercitado contra caso real): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe passivo-cientifico'
- **encaminhada** 2 (622 chunks do corpus indexado hoje sao duplicata pre-existente sem relacao com `research/linhagens`): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'

## research/tarefas/T-155/outbox/codigo/indexar-corpus.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.indexar-corpus
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-10-06
"use strict";

// Gerador de indice semantico sobre o CORPUS DE PRECEDENCIA, sucessor de escopo (nao de
// codigo) de `research/ferramentas/rag-piloto.js`. Reaproveita `criarChunks`, `tokens`,
// `idsEm` e `normalizar` do piloto por `require`, para que a chunkagem seja BIT A BIT a
// mesma que produziu o indice de 2026-08-30 e os cinco benchmarks do `.rag/` — trocar a
// chunkagem junto com o corpus tornaria impossivel atribuir qualquer mudanca de ranking a
// uma das duas coisas.
//
// TRES DIFERENCAS DE FORMATO, e cada uma tem uma medicao por tras (T-151):
//
// 1. VETORES EM float32 BINARIO, fora do JSON. O `index.json` do piloto guarda 1024 floats
//    como texto JSON: 14.667 B/chunk medidos. 1024 float32 ocupam 4.096 B. No corpus desta
//    tarefa (18.624 chunks) isso e 260,5 MiB contra 72,8 MiB de vetores — 97 MiB com meta e
//    lexico —, e o `JSON.parse` da carga deixa de dominar a latencia de consulta, que e o
//    criterio de morte 3. Numeros calculados por `medir-formato-indice.js` e publicados em
//    `tabelas/formato-json-vs-float32.txt`; o indice real mede 90,02 MiB.
// 2. VETORES JA NORMALIZADOS (L2). Cosseno vira produto interno; nao ha norma a recalcular
//    por consulta.
// 3. INDICE LEXICAL INVERTIDO. O piloto recomputa `frequencias(chunk.termos)` para CADA
//    chunk a CADA consulta e ordena a lista inteira duas vezes: O(N) com alocacao por chunk.
//    Aqui o BM25 percorre so as postings dos termos da consulta. E o que mantem a latencia
//    sublinear quando o corpus cresce 35x.
//
// O que NAO muda: a saida continua sendo PONTEIRO (arquivo, linhas, secao, sha256), nunca o
// corpo do trecho. `conteudo_fonte_persistido: false` continua verdadeiro.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const RAIZ = path.resolve(__dirname, "..", "..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));
const { parseOwnershipFile, validateOwnership } = require(path.join(RAIZ, "research/ferramentas/propriedade.js"));

const DIRETORIO_INDICE = path.join(RAIZ, ".rag");
const CAMINHO_PROPRIEDADE = path.join(RAIZ, "research/migracao/propriedade.md");
const MODELO = process.env.RAG_EMBED_MODEL || "qwen3-embedding:0.6b";
const OLLAMA_URL = process.env.RAG_OLLAMA_URL || "http://127.0.0.1:11434";

// `.tex` entra, e ISTO E UM CONSERTO, nao uma preferencia. `rag-piloto.js:23` declara
// EXTENSOES = {.md, .js, .json}. `paper_spectralsquarefree.tex` — um dos dois alvos do
// criterio de morte 1 de T-151 — e invisivel ao indexador por EXTENSAO, antes e
// independentemente de qualquer decisao de diretorio. Acrescentar `artigos/` a lista de
// diretorios sem acrescentar `.tex` aqui nao teria mudado nada.
const EXTENSOES = new Set([".md", ".js", ".json", ".tex"]);

// Corpus. Decidido por CENSO MEDIDO em T-151, nao por gosto — ver `resultado.md`.
const ARQUIVOS_RAIZ = ["AGENTS.md", "package.json", "research/MANIFESTO.md"];
const DIRETORIOS = [
  // o corpus que o piloto ja cobria (a norma)
  "research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas",
  // o corpus de precedencia, que e o objeto de OP-602
  "research/evidencias", "research/oportunidades", "research/revisoes",
  "research/labs", "research/entregas", "research/zeladoria", "research/projecoes",
  "research/migracao", "research/contexto", "artigos", "fontes-legadas",
  // T-155: `research/linhagens` VOLTA a entrar. Em T-151 ficara de fora porque 92,8% dos
  // seus textos distintos sao byte a byte identicos a um chunk de `fontes-legadas` — esperado,
  // porque linhagem de fase `preparada`/`validada` transcreve o original VERBATIM por
  // protocolo — e duplicata exata envenenava o ranking (dois arquivos com o mesmo texto
  // ocupando duas vagas do top-10 em vez de uma). A consequencia declarada em T-151 era pior
  // que o custo de tempo: para entidade em fase `migrada`, `propriedade.md` diz que o lado
  // `research/` e o autoritativo, mas o indice so tinha o ponteiro LEGADO — dual-write que a
  // secao 0.1 do papel `agente-cientifico` proibe. `deduplicarChunks`, abaixo, resolve as
  // duas coisas juntas: remove a duplicata exata por sha256 do TEXTO do chunk e, quando os
  // dois lados de uma mesma entidade aparecem no mesmo grupo de duplicatas, mantem o lado que
  // `propriedade.md` declara autoritativo para a fase daquela entidade.
];
// O QUE FICA DE FORA. Esta lista vai inteira para `meta.corpus.nao_indexado` e e a unica
// coisa que diz ao usuario o que a busca NAO olhou. Ate a devolucao formal de T-151 (evento
// 000010, defeito F3) ela declarava so os diretorios e omitia os arquivos que
// `listarArquivos()` descarta POR NOME dentro dos diretorios declarados indexados.
//
// `research/linhagens` SAIU desta lista em T-155 — ver o comentario em `DIRETORIOS`. O que
// continua de fora, e por que, esta medido em `censo-de-duplicacao.js` (T-151) e em
// `medir-dedup-t155.js` (T-155, `outbox/codigo/`), ambos ancorados por `git_head`.
const NAO_INDEXADO = [
  "research/tarefas (113.826 chunks, 82,8% de duplicacao interna medida em 2026-09-05)",
  "*.log.md — arquivos DENTRO dos diretorios indexados, descartados por nome",
  "benchmark-*.js — arquivos DENTRO dos diretorios indexados, descartados por nome",
];
// `research/tarefas` FICA DE FORA, e o motivo e medido: 113.826 chunks (81% do corpus
// inteiro) para 19.618 textos distintos — 82,8% de duplicacao INTERNA, medida por sha256 do
// texto de cada chunk. O argumento do dono em OP-602 era "bundles congelados que duplicam
// conteudo"; ele esta certo, e a medicao tem gerador publicado em `censo-de-duplicacao.js`.
//   node censo-de-duplicacao.js > ../tabelas/censo-de-duplicacao.json
const PREFIXOS_EXCLUIDOS = [
  "research/governanca/papeis/aposentados/",
  "research/ferramentas/harness/versoes/",
];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules", ".claude"]);
const BATCH_EMBEDDINGS = Number(process.env.RAG_BATCH || 64);
const DIMENSOES = 1024;

function posix(v) { return v.split(path.sep).join("/"); }
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

function listarArquivos() {
  const achados = new Set();
  for (const rel of ARQUIVOS_RAIZ) {
    const abs = path.join(RAIZ, rel);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) achados.add(posix(rel));
  }
  function visitar(rel) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(e.name) || e.name.startsWith("."))) continue;
      const filho = posix(path.join(rel, e.name));
      if (PREFIXOS_EXCLUIDOS.some((p) => `${filho}/`.startsWith(p))) continue;
      if (e.isDirectory()) visitar(filho);
      // Os dois descartes POR NOME. TEM de aparecer em NAO_INDEXADO e no texto de `limite`
      // de `buscar-corpus.js`. Se alguem acrescentar um terceiro descarte aqui, os dois
      // lugares mudam junto — senao a busca volta a mentir sobre o proprio escopo (T-151,
      // defeito F3).
      else if (
        e.isFile() && EXTENSOES.has(path.extname(e.name).toLowerCase())
        && !e.name.endsWith(".log.md") && !/^benchmark-.*\.js$/i.test(e.name)
      ) achados.add(filho);
    }
  }
  for (const d of DIRETORIOS) visitar(d);
  return [...achados].sort();
}

// T-155. Dois mapas caminho -> registro de `propriedade.md`, um por lado da migracao. Uma
// entidade so entra aqui quando declara os DOIS campos (`origem_legada` e `destino`), que e
// exatamente quando ela pode ter sido transcrita duas vezes no corpus.
function indicesPropriedade(ownership) {
  const porLegado = new Map();
  const porDestino = new Map();
  for (const registro of ownership.records) {
    if (registro.origem_legada && registro.destino) {
      porLegado.set(registro.origem_legada.replace(/`/g, ""), registro);
      porDestino.set(registro.destino.replace(/`/g, ""), registro);
    }
  }
  return { porLegado, porDestino };
}

// T-155 — o conserto declarado no comentario de `DIRETORIOS`. Agrupa TODOS os chunks do
// corpus (nao so linhagens x fontes-legadas) por sha256 do CAMPO `texto`, que e a mesma
// grandeza que `censo-de-duplicacao.js` (T-151) ja usava para medir "textos distintos".
//
// Dentro de um grupo de duplicatas:
//   1. se dois membros do MESMO grupo sao, ao mesmo tempo, a `origem_legada` e o `destino`
//      de uma MESMA entidade de `propriedade.md`, o sobrevivente e o lado que a fase da
//      entidade declara autoritativo (`origem_atual === "research" ? destino : origem_legada`,
//      a mesma regra de `authoritativePath` em `montar-contexto.js`). Isso e o que fecha a
//      divida: para entidade em fase `migrada`, o ponteiro que sobra e o de `research/`, nunca
//      o de `fontes-legadas`.
//   2. se o grupo teve ao menos uma decisao do passo 1, o UNICO sobrevivente do digest e
//      escolhido entre os lados autoritativos decididos: primeiro um lado tornado autoritativo
//      por `origem_atual === "research"`, depois a ordem do grupo. Ate 2026-10-06 sobrevivia
//      `restantes[0]`, que em grupo de 3+ membros podia ser um terceiro arquivo alheio a
//      `propriedade.md` (RC-T-155, OP-738). Cada decisao grava em `sobrevivente` o arquivo
//      que de fato fica: quando o mesmo texto e par de varias entidades com lados
//      autoritativos distintos, `mantido !== sobrevivente` fica declarado na auditoria.
//   3. grupo SEM decisao de fase (duplicata sem par de propriedade reconhecido) e deduplicado
//      GENERICAMENTE: so o primeiro elemento, na ordem de `listarArquivos()` (que e ordem
//      alfabetica de caminho, portanto deterministica), sobrevive.
//
// Nao muta os chunks recebidos; devolve uma lista nova mais o registro de decisoes, para que
// a auditoria (`meta.dedup`) nomeie CADA remocao e o motivo, em vez de publicar so a contagem.
function deduplicarChunks(chunks, indices) {
  const grupos = new Map();
  for (const chunk of chunks) {
    const hash = sha256(chunk.texto);
    if (!grupos.has(hash)) grupos.set(hash, []);
    grupos.get(hash).push(chunk);
  }
  const mantidos = [];
  const porFase = [];
  let removidosGenericos = 0;
  let gruposComDuplicata = 0;
  let gruposComMaisDeUmAutoritativo = 0;
  for (const [hash, grupo] of grupos) {
    if (grupo.length === 1) { mantidos.push(grupo[0]); continue; }
    gruposComDuplicata += 1;
    const porArquivo = new Map(grupo.map((chunk) => [chunk.arquivo, chunk]));
    const descartados = new Set();
    const ladoResearch = new Map(); // chunk autoritativo -> true se a fase o tornou `research`
    const decisoesDoGrupo = [];
    for (const [arquivo, chunk] of porArquivo) {
      if (descartados.has(chunk)) continue;
      const registro = indices.porLegado.get(arquivo);
      if (!registro) continue;
      const par = porArquivo.get(registro.destino);
      if (!par || descartados.has(par)) continue;
      const ladoAutoritativo = registro.origem_atual === "research" ? par : chunk;
      const perdedor = ladoAutoritativo === chunk ? par : chunk;
      descartados.add(perdedor);
      ladoResearch.set(ladoAutoritativo, ladoResearch.get(ladoAutoritativo) || registro.origem_atual === "research");
      const decisao = {
        entidade: registro.entidade,
        fase: registro.fase,
        sha256_texto: hash,
        mantido: ladoAutoritativo.arquivo,
        removido: perdedor.arquivo,
        sobrevivente: null,
      };
      porFase.push(decisao);
      decisoesDoGrupo.push(decisao);
    }
    // T-155 reentrega (RC-T-155, OP-738): um sobrevivente por digest, como antes, mas com
    // decisao de fase no grupo ele e escolhido ENTRE os lados autoritativos decididos — nunca
    // um terceiro membro alheio a `propriedade.md` (o defeito de `restantes[0]`). Ordem
    // deterministica: primeiro um lado autoritativo por fase `research` (entidade migrada),
    // para que o texto de uma entidade migrada nunca sobreviva em `fontes-legadas/`; depois a
    // ordem do grupo (alfabetica de caminho, de `listarArquivos()`). Sem decisao de fase, o
    // generico de antes: o primeiro na ordem do grupo.
    const restantes = grupo.filter((chunk) => !descartados.has(chunk));
    const candidatos = restantes.filter((chunk) => ladoResearch.has(chunk));
    if (candidatos.length > 1) gruposComMaisDeUmAutoritativo += 1;
    const sobrevivente = candidatos.length > 0
      ? (candidatos.find((chunk) => ladoResearch.get(chunk)) || candidatos[0])
      : restantes[0];
    // A decisao registra o sobrevivente REAL do digest. Quando o mesmo texto e par de varias
    // entidades com lados autoritativos distintos, so um deles sobrevive e as demais decisoes
    // ficam com `mantido !== sobrevivente` declarado, nao escondido.
    for (const decisao of decisoesDoGrupo) decisao.sobrevivente = sobrevivente.arquivo;
    mantidos.push(sobrevivente);
    removidosGenericos += restantes.length - 1;
  }
  return {
    chunks: mantidos,
    chunksAntes: chunks.length,
    chunksDepois: mantidos.length,
    gruposComDuplicata,
    gruposComMaisDeUmAutoritativo,
    porFase,
    removidosPorFase: porFase.length,
    removidosGenericos,
  };
}

function validarUrlLocal(url) {
  const alvo = new URL(url);
  if (!new Set(["127.0.0.1", "localhost", "::1"]).has(alvo.hostname)) {
    throw new Error("RAG_OLLAMA_URL precisa apontar para loopback; o corpus nao sai da maquina");
  }
  return alvo.origin;
}

async function embeddings(entradas, modelo = MODELO) {
  const origem = validarUrlLocal(OLLAMA_URL);
  const r = await fetch(`${origem}/api/embed`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    // `truncate: false` de proposito, igual ao piloto: `subdividirPorTamanho` ja garante
    // chunk <= MAX_CARACTERES_EMBEDDING (3.200 chars, ~1k tokens contra 32k de contexto),
    // entao truncagem aqui so aconteceria por bug de chunkagem — e nesse caso tem de
    // ESTOURAR, nao encurtar em silencio. Silencio e o defeito que OP-598 mediu do outro lado.
    body: JSON.stringify({ model: modelo, input: entradas, truncate: false }),
  }).catch((e) => { throw new Error(`Ollama local indisponivel em ${origem}: ${e.message}`); });
  if (!r.ok) throw new Error(`Ollama /api/embed respondeu ${r.status}: ${await r.text()}`);
  const o = await r.json();
  if (!Array.isArray(o.embeddings) || o.embeddings.length !== entradas.length) {
    throw new Error(`Ollama devolveu ${(o.embeddings || []).length} embeddings para ${entradas.length} entradas`);
  }
  return o.embeddings;
}

// Indice lexical invertido. `postings[termo]` e uma string "doc:tf doc:tf ...", que e ~3x
// menor em JSON que o array de arrays equivalente e faz um `split` so na carga.
function construirLexico(chunks) {
  const postings = new Map();
  const df = Object.create(null);
  let totalTermos = 0;
  chunks.forEach((chunk, doc) => {
    totalTermos += chunk.termos.length;
    const tf = new Map();
    for (const t of chunk.termos) tf.set(t, (tf.get(t) || 0) + 1);
    for (const [termo, n] of tf) {
      df[termo] = (df[termo] || 0) + 1;
      if (!postings.has(termo)) postings.set(termo, []);
      postings.get(termo).push(`${doc}:${n}`);
    }
  });
  const saida = Object.create(null);
  for (const [termo, lista] of postings) saida[termo] = lista.join(" ");
  return {
    documentos: chunks.length,
    media_termos: chunks.length ? totalTermos / chunks.length : 0,
    df,
    postings: saida,
  };
}

function coletarChunks(arquivos, limite = Infinity) {
  const chunks = [];
  for (const rel of arquivos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) {
      chunks.push(c);
      if (chunks.length >= limite) break;
    }
    if (chunks.length >= limite) break;
  }
  return chunks;
}

function carregarIndicesPropriedade() {
  const ownership = validateOwnership(parseOwnershipFile(CAMINHO_PROPRIEDADE), RAIZ);
  return indicesPropriedade(ownership);
}

async function indexar({ limite = Infinity, prefixo = "corpus" } = {}) {
  const inicio = Date.now();
  const arquivos = listarArquivos();
  process.stderr.write(`[INDEX] ${arquivos.length} arquivos elegiveis\n`);

  const chunksBrutos = coletarChunks(arquivos, limite);
  process.stderr.write(`[INDEX] ${chunksBrutos.length} chunks brutos\n`);

  const dedup = deduplicarChunks(chunksBrutos, carregarIndicesPropriedade());
  const chunks = dedup.chunks;
  process.stderr.write(
    `[INDEX] ${chunks.length} chunks apos dedup `
    + `(${dedup.removidosPorFase} por fase, ${dedup.removidosGenericos} genericos)\n`,
  );

  const vetores = new Float32Array(chunks.length * DIMENSOES);
  const tChunk0 = Date.now();
  for (let i = 0; i < chunks.length; i += BATCH_EMBEDDINGS) {
    const lote = chunks.slice(i, i + BATCH_EMBEDDINGS);
    const vs = await embeddings(lote.map((c) => `${c.arquivo}\n${c.secao}\n${c.texto}`));
    vs.forEach((v, k) => {
      // normaliza L2 na gravacao: cosseno vira produto interno na consulta
      let norma = 0;
      for (let d = 0; d < DIMENSOES; d += 1) norma += v[d] * v[d];
      norma = Math.sqrt(norma) || 1;
      const base = (i + k) * DIMENSOES;
      for (let d = 0; d < DIMENSOES; d += 1) vetores[base + d] = v[d] / norma;
    });
    const feitos = Math.min(i + lote.length, chunks.length);
    const decorrido = (Date.now() - tChunk0) / 1000;
    const restante = decorrido / feitos * (chunks.length - feitos);
    process.stderr.write(
      `[INDEX] ${feitos}/${chunks.length} (${(100 * feitos / chunks.length).toFixed(1)}%) `
      + `${(decorrido / feitos * 1000).toFixed(0)} ms/chunk  falta ~${(restante / 60).toFixed(1)} min\n`,
    );
  }

  const lexico = construirLexico(chunks);
  const meta = {
    versao: 3,
    gerado_em: new Date().toISOString(),
    comando: "node indexar-corpus.js",
    modelo: MODELO,
    arquivos: arquivos.length,
    chunks: chunks.length,
    dimensoes: DIMENSOES,
    vetores_normalizados: true,
    conteudo_fonte_persistido: false,
    segundos_indexacao: (Date.now() - inicio) / 1000,
    corpus: {
      arquivos_raiz: ARQUIVOS_RAIZ,
      diretorios: DIRETORIOS,
      extensoes: [...EXTENSOES],
      prefixos_excluidos: PREFIXOS_EXCLUIDOS,
      diretorios_excluidos: [...DIRETORIOS_EXCLUIDOS],
      nao_indexado: NAO_INDEXADO,
    },
    // T-155: registro da deduplicacao. `chunks_antes_do_dedup` e a contagem bruta ANTES de
    // remover qualquer duplicata (inclui research/linhagens inteiro); `removidos_por_fase`
    // conta so as remocoes decididas por par origem_legada/destino de propriedade.md — cada
    // uma nomeada em `decisoes_por_fase`, que e o que a pergunta "alguma entidade migrada
    // continua apontando para fontes-legadas?" precisa para ser auditavel sem reler o codigo.
    dedup: {
      metodo: "sha256(chunk.texto); ponteiro sobrevivente por fase de propriedade.md quando "
        + "origem_legada e destino da MESMA entidade aparecem no mesmo grupo de duplicatas; "
        + "residual mantem so o primeiro em ordem alfabetica de caminho",
      chunks_antes_do_dedup: dedup.chunksAntes,
      chunks_depois_do_dedup: dedup.chunksDepois,
      grupos_com_duplicata: dedup.gruposComDuplicata,
      removidos_por_fase: dedup.removidosPorFase,
      removidos_genericos: dedup.removidosGenericos,
      grupos_com_mais_de_um_autoritativo: dedup.gruposComMaisDeUmAutoritativo,
      decisoes_por_fase: dedup.porFase,
    },
    documentos: chunks.map((c) => ({
      id: c.id,
      arquivo: c.arquivo,
      linha_inicio: c.linha_inicio,
      linha_fim: c.linha_fim,
      secao: c.secao,
      sha256_arquivo: c.sha256_arquivo,
      ids: c.ids,
      papeis: c.papeis,
      n_termos: c.termos.length,
    })),
  };

  fs.mkdirSync(DIRETORIO_INDICE, { recursive: true });
  const fMeta = path.join(DIRETORIO_INDICE, `${prefixo}-meta.json`);
  const fLex = path.join(DIRETORIO_INDICE, `${prefixo}-lexico.json`);
  const fVec = path.join(DIRETORIO_INDICE, `${prefixo}-vetores.f32`);
  fs.writeFileSync(fMeta, `${JSON.stringify(meta)}\n`, "utf8");
  fs.writeFileSync(fLex, `${JSON.stringify(lexico)}\n`, "utf8");
  fs.writeFileSync(fVec, Buffer.from(vetores.buffer, vetores.byteOffset, vetores.byteLength));

  const tam = (f) => fs.statSync(f).size;
  return {
    arquivos: arquivos.length,
    chunks: chunks.length,
    dedup: meta.dedup,
    segundos: (Date.now() - inicio) / 1000,
    ms_por_chunk: (Date.now() - tChunk0) / chunks.length,
    bytes: { meta: tam(fMeta), lexico: tam(fLex), vetores: tam(fVec), total: tam(fMeta) + tam(fLex) + tam(fVec) },
    bytes_por_chunk: (tam(fMeta) + tam(fLex) + tam(fVec)) / chunks.length,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (nome, padrao) => {
    const i = args.indexOf(`--${nome}`);
    return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : padrao;
  };
  if (args[0] === "censo") {
    // conta chunks sem tocar a rede: e o que torna a decisao de escopo barata. T-155 aplica
    // o MESMO dedup que `indexar()` aplicaria, para que este numero seja o que o indice real
    // produziria sem gastar um unico embedding.
    const arquivos = listarArquivos();
    const brutos = coletarChunks(arquivos);
    const dedup = deduplicarChunks(brutos, carregarIndicesPropriedade());
    const porDir = {};
    for (const c of dedup.chunks) {
      const p = c.arquivo.split("/");
      const topo = p.length === 1 ? "(raiz)" : (p[0] === "research" ? p.slice(0, 2).join("/") : p[0]);
      porDir[topo] = (porDir[topo] || 0) + 1;
    }
    console.log(JSON.stringify({
      arquivos: arquivos.length,
      chunks_antes_do_dedup: dedup.chunksAntes,
      chunks: dedup.chunks.length,
      removidos_por_fase: dedup.removidosPorFase,
      removidos_genericos: dedup.removidosGenericos,
      por_diretorio: porDir,
    }, null, 2));
    return;
  }
  const r = await indexar({ limite: Number(flag("limite", Infinity)), prefixo: flag("prefixo", "corpus") });
  console.log(JSON.stringify(r, null, 2));
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[INDEXAR-CORPUS] ${e.message}\n`); process.exit(1); });
}

module.exports = {
  EXTENSOES, DIRETORIOS, construirLexico, indexar, listarArquivos,
  deduplicarChunks, indicesPropriedade, coletarChunks, carregarIndicesPropriedade,
};

## research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.medir-dedup-t155
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-15
// atualizado_em: 2026-10-06
"use strict";

// O GERADOR DOS NUMEROS DO CRITERIO DE MORTE DE T-155.
//
// NAO TOCA A REDE (mesma garantia de `censo-de-duplicacao.js`, T-151): so `criarChunks` +
// `sha256` + a leitura de `propriedade.md`. Compara duas contagens:
//
//   chunks_ingenuo   corpus ATUAL (sem research/linhagens) + research/linhagens SEM dedup —
//                    e o que a ferramenta faria se so acrescentasse o diretorio a `DIRETORIOS`
//                    sem o conserto desta tarefa.
//   chunks_dedup     o que `indexar-corpus.js` corrigido (`outbox/codigo/indexar-corpus.js`)
//                    produz de fato: corpus atual + research/linhagens, com
//                    `deduplicarChunks` aplicado.
//
// AS REGRAS DE ELEGIBILIDADE (EXTENSOES, descarte por nome, DIRETORIOS, PREFIXOS_EXCLUIDOS) E
// A FUNCAO `deduplicarChunks` ESTAO REPLICADAS AQUI DE PROPOSITO, do mesmo jeito que
// `censo-de-duplicacao.js` (T-151) replica as regras de `indexar-corpus.js`: rodar de dentro
// de `outbox/codigo/` (4 niveis mais fundo que `research/ferramentas/`) quebraria o `RAIZ`
// fixo por `__dirname` do arquivo corrigido se este script o importasse por `require`. As
// duas listas TEM de continuar iguais ao arquivo em `outbox/codigo/indexar-corpus.js` —
// se divergirem, este numero deixa de medir o que a promocao vai produzir.
//
// CRITERIO DE MORTE DE T-155: falha se `reducao = 1 - chunks_dedup/chunks_ingenuo` for menor
// que 0,30, OU se alguma decisao de dedup mantiver o lado `fontes-legadas` para uma entidade
// em fase `migrada` (a busca dessa entidade continuaria devolvendo o ponteiro legado, que e
// exatamente o dual-write que a tarefa existe para fechar).
//
// USO
//   node medir-dedup-t155.js

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "../../../../..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));
const { parseOwnershipFile, validateOwnership } = require(path.join(RAIZ, "research/ferramentas/propriedade.js"));

function gitSha() {
  try { return execFileSync("git", ["-C", RAIZ, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(); }
  catch { return null; }
}

function posix(v) { return v.split(path.sep).join("/"); }
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

// Copia EXATA das constantes de `outbox/codigo/indexar-corpus.js` (T-155).
const EXTENSOES = new Set([".md", ".js", ".json", ".tex"]);
const ARQUIVOS_RAIZ = ["AGENTS.md", "package.json", "research/MANIFESTO.md"];
const DIRETORIOS_SEM_LINHAGENS = [
  "research/governanca", "research/taxonomia", "research/schemas", "research/ferramentas",
  "research/evidencias", "research/oportunidades", "research/revisoes",
  "research/labs", "research/entregas", "research/zeladoria", "research/projecoes",
  "research/migracao", "research/contexto", "artigos", "fontes-legadas",
];
const PREFIXOS_EXCLUIDOS = [
  "research/governanca/papeis/aposentados/",
  "research/ferramentas/harness/versoes/",
];
const DIRETORIOS_EXCLUIDOS = new Set([".git", ".rag", "node_modules", ".claude"]);

function listarArquivosDe(diretorios, comArquivosRaiz) {
  const achados = new Set();
  if (comArquivosRaiz) {
    for (const rel of ARQUIVOS_RAIZ) {
      const abs = path.join(RAIZ, rel);
      if (fs.existsSync(abs) && fs.statSync(abs).isFile()) achados.add(posix(rel));
    }
  }
  function visitar(rel) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.isDirectory() && (DIRETORIOS_EXCLUIDOS.has(e.name) || e.name.startsWith("."))) continue;
      const filho = posix(path.join(rel, e.name));
      if (PREFIXOS_EXCLUIDOS.some((p) => `${filho}/`.startsWith(p))) continue;
      if (e.isDirectory()) { visitar(filho); continue; }
      if (
        e.isFile() && EXTENSOES.has(path.extname(e.name).toLowerCase())
        && !e.name.endsWith(".log.md") && !/^benchmark-.*\.js$/i.test(e.name)
      ) achados.add(filho);
    }
  }
  for (const d of diretorios) visitar(d);
  return [...achados].sort();
}

function coletarChunks(arquivos) {
  const chunks = [];
  for (const rel of arquivos) {
    let texto;
    try { texto = fs.readFileSync(path.join(RAIZ, rel), "utf8"); } catch { continue; }
    for (const c of piloto.criarChunks(rel, texto)) chunks.push(c);
  }
  return chunks;
}

// Copia EXATA de `deduplicarChunks`/`indicesPropriedade` de `outbox/codigo/indexar-corpus.js`.
// Desde a reentrega de 2026-10-06 a igualdade da declaracao de `deduplicarChunks` e conferida
// por `instrumentar-sobrevivente-t155.js` (sha256 da declaracao extraida pelo extrator
// canonico); na entrega de 2026-09-15 as duas copias tinham a mesma logica e bytes distintos.
function indicesPropriedade(ownership) {
  const porLegado = new Map();
  const porDestino = new Map();
  for (const registro of ownership.records) {
    if (registro.origem_legada && registro.destino) {
      porLegado.set(registro.origem_legada.replace(/`/g, ""), registro);
      porDestino.set(registro.destino.replace(/`/g, ""), registro);
    }
  }
  return { porLegado, porDestino };
}

function deduplicarChunks(chunks, indices) {
  const grupos = new Map();
  for (const chunk of chunks) {
    const hash = sha256(chunk.texto);
    if (!grupos.has(hash)) grupos.set(hash, []);
    grupos.get(hash).push(chunk);
  }
  const mantidos = [];
  const porFase = [];
  let removidosGenericos = 0;
  let gruposComDuplicata = 0;
  let gruposComMaisDeUmAutoritativo = 0;
  for (const [hash, grupo] of grupos) {
    if (grupo.length === 1) { mantidos.push(grupo[0]); continue; }
    gruposComDuplicata += 1;
    const porArquivo = new Map(grupo.map((chunk) => [chunk.arquivo, chunk]));
    const descartados = new Set();
    const ladoResearch = new Map(); // chunk autoritativo -> true se a fase o tornou `research`
    const decisoesDoGrupo = [];
    for (const [arquivo, chunk] of porArquivo) {
      if (descartados.has(chunk)) continue;
      const registro = indices.porLegado.get(arquivo);
      if (!registro) continue;
      const par = porArquivo.get(registro.destino);
      if (!par || descartados.has(par)) continue;
      const ladoAutoritativo = registro.origem_atual === "research" ? par : chunk;
      const perdedor = ladoAutoritativo === chunk ? par : chunk;
      descartados.add(perdedor);
      ladoResearch.set(ladoAutoritativo, ladoResearch.get(ladoAutoritativo) || registro.origem_atual === "research");
      const decisao = {
        entidade: registro.entidade,
        fase: registro.fase,
        sha256_texto: hash,
        mantido: ladoAutoritativo.arquivo,
        removido: perdedor.arquivo,
        sobrevivente: null,
      };
      porFase.push(decisao);
      decisoesDoGrupo.push(decisao);
    }
    // T-155 reentrega (RC-T-155, OP-738): um sobrevivente por digest, como antes, mas com
    // decisao de fase no grupo ele e escolhido ENTRE os lados autoritativos decididos — nunca
    // um terceiro membro alheio a `propriedade.md` (o defeito de `restantes[0]`). Ordem
    // deterministica: primeiro um lado autoritativo por fase `research` (entidade migrada),
    // para que o texto de uma entidade migrada nunca sobreviva em `fontes-legadas/`; depois a
    // ordem do grupo (alfabetica de caminho, de `listarArquivos()`). Sem decisao de fase, o
    // generico de antes: o primeiro na ordem do grupo.
    const restantes = grupo.filter((chunk) => !descartados.has(chunk));
    const candidatos = restantes.filter((chunk) => ladoResearch.has(chunk));
    if (candidatos.length > 1) gruposComMaisDeUmAutoritativo += 1;
    const sobrevivente = candidatos.length > 0
      ? (candidatos.find((chunk) => ladoResearch.get(chunk)) || candidatos[0])
      : restantes[0];
    // A decisao registra o sobrevivente REAL do digest. Quando o mesmo texto e par de varias
    // entidades com lados autoritativos distintos, so um deles sobrevive e as demais decisoes
    // ficam com `mantido !== sobrevivente` declarado, nao escondido.
    for (const decisao of decisoesDoGrupo) decisao.sobrevivente = sobrevivente.arquivo;
    mantidos.push(sobrevivente);
    removidosGenericos += restantes.length - 1;
  }
  return {
    chunks: mantidos,
    chunksAntes: chunks.length,
    chunksDepois: mantidos.length,
    gruposComDuplicata,
    gruposComMaisDeUmAutoritativo,
    porFase,
    removidosPorFase: porFase.length,
    removidosGenericos,
  };
}

function main() {
  const arquivosSemLinhagens = listarArquivosDe(DIRETORIOS_SEM_LINHAGENS, true);
  const arquivosLinhagens = listarArquivosDe(["research/linhagens"], false);

  const chunksSemLinhagens = coletarChunks(arquivosSemLinhagens);
  const chunksLinhagensBrutos = coletarChunks(arquivosLinhagens);
  const chunksIngenuo = chunksSemLinhagens.length + chunksLinhagensBrutos.length;

  const ownership = validateOwnership(parseOwnershipFile(path.join(RAIZ, "research/migracao/propriedade.md")), RAIZ);
  const indices = indicesPropriedade(ownership);
  const todosChunksBrutos = [...chunksSemLinhagens, ...chunksLinhagensBrutos];
  const dedup = deduplicarChunks(todosChunksBrutos, indices);

  const reducao = 1 - dedup.chunksDepois / chunksIngenuo;
  const violacoesMigrada = dedup.porFase.filter(
    (d) => d.fase === "migrada" && d.mantido.startsWith("fontes-legadas/"),
  );
  const entidadesMigradas = ownership.records.filter((r) => r.fase === "migrada").length;
  const entidadesPorFase = {};
  for (const r of ownership.records) entidadesPorFase[r.fase] = (entidadesPorFase[r.fase] || 0) + 1;

  // ANOMALIA A NAO SILENCIAR (papel secao 7): o dedup e GLOBAL, entao parte da reducao pode
  // vir de duplicata PRE-EXISTENTE no corpus sem linhagens (nada a ver com esta tarefa), nao
  // so da duplicata linhagens<->fontes-legadas que a tarefa foi aberta para consertar.
  // Particiona os grupos com duplicata em tres classes para que o numero nao misture as duas
  // causas em silencio.
  const gruposPorHash = new Map();
  for (const c of todosChunksBrutos) {
    const h = sha256(c.texto);
    if (!gruposPorHash.has(h)) gruposPorHash.set(h, []);
    gruposPorHash.get(h).push(c);
  }
  // A remocao por grupo e lida da saida de `deduplicarChunks` (membros - sobreviventes
  // reais), e nao suposta (membros - 1): assim a particao continua certa para qualquer
  // variante da funcao que a reentrega de 2026-10-06 mediu (ver resultado.md).
  const sobreviventesPorHash = new Map();
  for (const c of dedup.chunks) {
    const h = sha256(c.texto);
    sobreviventesPorHash.set(h, (sobreviventesPorHash.get(h) || 0) + 1);
  }
  let removidosSoLinhagens = 0; // grupo tem >=1 chunk de linhagens
  let removidosSemLinhagens = 0; // grupo NAO toca linhagens: duplicata pre-existente
  for (const [h, grupo] of gruposPorHash) {
    if (grupo.length <= 1) continue;
    const removidos = grupo.length - sobreviventesPorHash.get(h);
    const tocaLinhagens = grupo.some((c) => c.arquivo.startsWith("research/linhagens/"));
    if (tocaLinhagens) removidosSoLinhagens += removidos;
    else removidosSemLinhagens += removidos;
  }
  const reducaoAtribuivelALinhagens = 1 - (chunksIngenuo - removidosSoLinhagens) / chunksIngenuo;

  console.log(JSON.stringify({
    gerado_por: "research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js",
    gerado_em: new Date().toISOString(),
    git_head: gitSha(),
    corpus_e_vivo: "o repositorio muda entre corridas; este numero vale para o git_head acima.",
    universo: {
      arquivos_corpus_sem_linhagens: arquivosSemLinhagens.length,
      arquivos_linhagens: arquivosLinhagens.length,
    },
    criterio_de_morte_1_reducao_de_chunks: {
      chunks_corpus_sem_linhagens: chunksSemLinhagens.length,
      chunks_linhagens_brutos: chunksLinhagensBrutos.length,
      chunks_ingenuo_a_mais_linhagens_sem_dedup: chunksIngenuo,
      chunks_apos_dedup: dedup.chunksDepois,
      reducao_fracao: reducao,
      reducao_pct: +(100 * reducao).toFixed(1),
      limiar_exigido_pct: 30,
      passou: reducao >= 0.3,
      decomposicao_da_reducao: {
        removidos_em_grupos_que_tocam_linhagens: removidosSoLinhagens,
        removidos_em_grupos_sem_nenhum_chunk_de_linhagens: removidosSemLinhagens,
        aviso: removidosSemLinhagens > 0
          ? `${removidosSemLinhagens} remocoes vem de duplicata PRE-EXISTENTE no corpus atual `
            + "(nada a ver com research/linhagens); o dedup e global, entao a reducao medida "
            + "mistura o conserto desta tarefa com uma limpeza incidental do corpus ja indexado."
          : "nenhuma remocao veio de grupo sem chunk de linhagens; toda a reducao e atribuivel a esta tarefa.",
        reducao_pct_atribuivel_so_a_linhagens: +(100 * reducaoAtribuivelALinhagens).toFixed(1),
        passaria_so_com_a_parte_atribuivel_a_linhagens: reducaoAtribuivelALinhagens >= 0.3,
      },
    },
    criterio_de_morte_2_nenhuma_migrada_aponta_para_legado: {
      entidades_em_fase_migrada_hoje: entidadesMigradas,
      decisoes_de_dedup_envolvendo_par_propriedade: dedup.porFase.length,
      violacoes: violacoesMigrada,
      passou: violacoesMigrada.length === 0,
      observacao: entidadesMigradas === 0
        ? `zero entidades estao em fase 'migrada' neste git_head (${JSON.stringify(entidadesPorFase)}); `
          + "o criterio passa por vacuidade — nao ha caso real para exercitar a regra ainda. "
          + "Ver resultado.md, secao de limitacoes."
        : `${entidadesMigradas} entidades em fase migrada exercitaram a regra nesta corrida.`,
    },
    decisoes_por_fase_amostra: dedup.porFase.slice(0, 20),
    total_decisoes_por_fase: dedup.porFase.length,
    removidos_genericos: dedup.removidosGenericos,
    grupos_com_mais_de_um_autoritativo: dedup.gruposComMaisDeUmAutoritativo,
    grupos_com_duplicata: dedup.gruposComDuplicata,
  }, null, 2));
}

if (require.main === module) main();

module.exports = {
  listarArquivosDe, coletarChunks, indicesPropriedade, deduplicarChunks,
  EXTENSOES, DIRETORIOS_SEM_LINHAGENS, ARQUIVOS_RAIZ,
};

## research/tarefas/T-155/outbox/tabelas/medir-dedup-t155.json

{
  "gerado_por": "research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js",
  "gerado_em": "2026-10-06T02:29:02.871Z",
  "git_head": "f94518939caff13e9a98db6975f7e2f543d78cf9",
  "corpus_e_vivo": "o repositorio muda entre corridas; este numero vale para o git_head acima.",
  "universo": {
    "arquivos_corpus_sem_linhagens": 2184,
    "arquivos_linhagens": 548
  },
  "criterio_de_morte_1_reducao_de_chunks": {
    "chunks_corpus_sem_linhagens": 22701,
    "chunks_linhagens_brutos": 8607,
    "chunks_ingenuo_a_mais_linhagens_sem_dedup": 31308,
    "chunks_apos_dedup": 21751,
    "reducao_fracao": 0.30525744218730033,
    "reducao_pct": 30.5,
    "limiar_exigido_pct": 30,
    "passou": true,
    "decomposicao_da_reducao": {
      "removidos_em_grupos_que_tocam_linhagens": 8983,
      "removidos_em_grupos_sem_nenhum_chunk_de_linhagens": 574,
      "aviso": "574 remocoes vem de duplicata PRE-EXISTENTE no corpus atual (nada a ver com research/linhagens); o dedup e global, entao a reducao medida mistura o conserto desta tarefa com uma limpeza incidental do corpus ja indexado.",
      "reducao_pct_atribuivel_so_a_linhagens": 28.7,
      "passaria_so_com_a_parte_atribuivel_a_linhagens": false
    }
  },
  "criterio_de_morte_2_nenhuma_migrada_aponta_para_legado": {
    "entidades_em_fase_migrada_hoje": 0,
    "decisoes_de_dedup_envolvendo_par_propriedade": 7964,
    "violacoes": [],
    "passou": true,
    "observacao": "zero entidades estao em fase 'migrada' neste git_head ({\"preparada\":261,\"validada\":374}); o criterio passa por vacuidade — nao ha caso real para exercitar a regra ainda. Ver resultado.md, secao de limitacoes."
  },
  "decisoes_por_fase_amostra": [
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "9c915d3e7075cc48a355a01fa7309851b2bce8075e271108e9d94b58d821917f",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "29eb24f0d073e0f74fa2a4519d59e0f09c15f7fff2a6042edcaec4a7fd98ce6a",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "594ccdf80bf6911bb7fe499209998edf5c4460d42ea891a6756acab3ea93e870",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "5878cd75522016f6648a9b9a25b8c910209f36bd2c5fda2269c39db023606b83",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "5afd13c22ff9b28ba479dd65a7f0c2b13df98748873d8d9a17919d39332a5842",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "6985cbfbd80100f5110b3318382ef2f99667173b541c7fc9d662faafd00e22da",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "b73257f92e0b0b2df61a383d4913fcd93537705db84000dbd4a6f4862bd7b429",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "360e5b95db71d7d664cc0528eebca4d7c0b10cdf45f2c688aabff9c9aac4ffc0",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "b4cd37dcd24e1a94b246afa6a66a1ad0d5e27b36a5f4b3d8116395c417dde402",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "79486505475836e28f90803930d4c7d1e0017ecc414b763f611c2c9f85a5c635",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "PSQ-PREPRINT-SCHOOF-M2",
      "fase": "validada",
      "sha256_texto": "db19eeb3a5acb1540ec63aba2fe4e32e4243a367d20ba523674012115bd7da40",
      "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
      "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
      "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
    },
    {
      "entidade": "CCL-CONEXAO-CONTADORES-PRIMORIAIS",
      "fase": "validada",
      "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
      "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
      "removido": "research/linhagens/ccl/CCL-conexao-contadores-primoriais.md",
      "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
    },
    {
      "entidade": "CCL-ONDE-ESTA-O-PADRAO",
      "fase": "validada",
      "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
      "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md",
      "removido": "research/linhagens/ccl/CCL-onde-esta-o-padrao.md",
      "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
    },
    {
      "entidade": "CCL-RESULTADO-100K-ZEROS",
      "fase": "validada",
      "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
      "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md",
      "removido": "research/linhagens/ccl/CCL-resultado-100k-zeros.md",
      "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
    },
    {
      "entidade": "CCL-RESULTADO-F1-F2-HISTOGRAMA2D",
      "fase": "validada",
      "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
      "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md",
      "removido": "research/linhagens/ccl/CCL-resultado-f1-f2-histograma2d.md",
      "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
    },
    {
      "entidade": "CCL-RESULTADO-F4F7-MULTIPLICATIVO-MESOSCALA",
      "fase": "validada",
      "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
      "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md",
      "removido": "research/linhagens/ccl/CCL-resultado-f4f7-multiplicativo-mesoscala.md",
      "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
    },
    {
      "entidade": "CCL-RESULTADO-F5-CONTROLE-CIRCULARIDADE",
      "fase": "validada",
      "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
      "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md",
      "removido": "research/linhagens/ccl/CCL-resultado-f5-controle-circularidade.md",
      "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
    },
    {
      "entidade": "CCL-RESULTADO-F5-TOMOGRAFIA-CRT",
      "fase": "validada",
      "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
      "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md",
      "removido": "research/linhagens/ccl/CCL-resultado-f5-tomografia-crt.md",
      "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
    },
    {
      "entidade": "CCL-RESULTADO-F7-CONTROLE-CURTOSE",
      "fase": "validada",
      "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
      "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md",
      "removido": "research/linhagens/ccl/CCL-resultado-f7-controle-curtose.md",
      "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
    },
    {
      "entidade": "CCL-RESULTADO-HARDY-LITTLEWOOD",
      "fase": "validada",
      "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
      "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md",
      "removido": "research/linhagens/ccl/CCL-resultado-hardy-littlewood.md",
      "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
    }
  ],
  "total_decisoes_por_fase": 7964,
  "removidos_genericos": 1593,
  "grupos_com_mais_de_um_autoritativo": 253,
  "grupos_com_duplicata": 7554
}

## research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md

---
id: RC-T-155-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-155
ator: agente-3
severidade: bloqueante
estado: aberta
origem: revisao de merito da reentrega de 2026-10-06, faixa em_revisao
criado_em: 2026-10-05T23:36:24-03:00
atualizado_em: 2026-10-05T23:36:24-03:00
---

# RC-T-155-r2 — indicesPropriedade guarda um registro por origem_legada e 89 entidades dividem fontes-legadas/brain/REGISTRY.md: no contrafactual tudo-migrado 32 digests de SRC-BRAIN-REGISTRY sobrevivem em fontes-legadas sem decisao de fase

## Contrato e execução

A reentrega de 2026-10-06 (`agente-4`, bundle `c2fbfaf5…`) promete três coisas:

1. consertar o defeito de RC-T-155, o sobrevivente alheio a `propriedade.md`;
2. remedir os dois critérios de morte da tarefa;
3. declarar `inconclusivo`, porque o critério literal de OP-738 não fecha junto com os outros.

Ela também afirma, em `resultado.md` R.3 item 1 e R.5, que o critério 2 foi exercitado pela
primeira vez contra o ramo `research`, no contrafactual "tudo migrado", e que nele a variante A
deixa **0 decisões com sobrevivente em `fontes-legadas/`**.

As promessas 1 e 3 se cumprem. A afirmação sobre o contrafactual não se sustenta como está
escrita: o instrumento conta **decisões de fase**, e uma entidade cujo par nunca vira decisão
fica invisível para ele. Medido abaixo, no mesmo contrafactual, 32 digests de uma entidade
sobrevivem em `fontes-legadas/`.

## Reprodução dos números centrais (feita antes de procurar defeito)

Condições da reprodução: `git_head a0234de627fb…`, corpus vivo, `propriedade.md` com `sha256
c7a5753f…`. Rodei os quatro comandos de R.3 com a saída redirecionada para o scratchpad de
`agente-3`.

| grandeza | entrega (`f9451893`) | reproduzido (`a0234de6`) |
|---|--:|--:|
| `chunks_brutos` | 31.308 | 31.316 |
| `chunks_depois` (A) | 21.751 | 21.758 |
| `reducao_pct` (A) / atribuível só a linhagens | 30,5 / 28,7 | 30,5 / 28,7 |
| condição de RC-T-155 (grupos com decisão e mais de um restante) | 279 | 279 |
| divergentes antes, grupos / decisões | 264 / 572 | 264 / 572 |
| sobrevivente alheio, antes → A | 17 → 0 | 17 → 0 |
| conflito entre entidades; `soma(n−1)`; máximo num grupo | 253; 555; 153 | 253; 555; 153 |
| variante B: fração de redução | 0,28753 | 0,28749 |
| autotestes 1–3: antes / A | falham / passam | falham / passam |

A diferença de 8 chunks é deriva do corpus entre os dois `git_head` e não muda nenhuma
conclusão da entrega.

## Achados

### 1 — bloqueante: `indicesPropriedade` guarda só um registro por `origem_legada`, e o critério 2 falha no contrafactual para `SRC-BRAIN-REGISTRY` sem que o instrumento da entrega veja

O código, idêntico nas duas cópias da outbox, é este:

```js
porLegado.set(registro.origem_legada.replace(/`/g, ""), registro);
```

`porLegado` é um `Map`. Quando várias entidades declaram a mesma `origem_legada`, só a última
fica. O que medi:

- `propriedade.md` tem 635 registros com par e **uma** `origem_legada` repetida:
  `fontes-legadas/brain/REGISTRY.md`, com **89** registros, todos `preparada`.
  `porLegado.get(...)` devolve `C-112`.
- Das 89 entidades, só `SRC-BRAIN-REGISTRY` (`destino research/linhagens/src/SRC-BRAIN-REGISTRY.md`)
  tem digests de chunk em comum com o legado: **32**.
- O grupo `9fc07a587d58…` tem exatamente dois membros: `fontes-legadas/brain/REGISTRY.md` e
  `research/linhagens/src/SRC-BRAIN-REGISTRY.md`. Como o índice guardou `C-112`, a decisão de
  fase nunca acontece (`decisoes no grupo: 0`), e o grupo cai no desempate genérico
  `restantes[0]`, que é alfabético.
- **No ledger real** o resultado sai certo por sorte: a entidade é `preparada`, o legado é o
  autoritativo e `fontes-legadas/` vem antes de `research/` na ordem alfabética. A checagem
  independente dá **0** digests com sobrevivente alheio entre os 7.441 digests com par.
- **No contrafactual "tudo migrado"** (o mesmo de R.3: toda entidade com par passa a
  `fase: migrada` e `origem_atual: research`), os **32** digests sobrevivem em
  `fontes-legadas/brain/REGISTRY.md`. São 32 pares entidade×digest de entidade `migrada`
  apontando para o legado, que é o que o critério de morte 2 proíbe. A entrega publica **0**
  para a mesma grandeza porque `decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas` e
  `violacoes` de `medir-dedup-t155.js` só percorrem `porFase`.

O que isto derruba:

- a frase de R.3 item 1, *"A variante A deixa 0. É a primeira vez que o critério 2 é
  exercitado contra o ramo `research`"*;
- a frase de R.5 que toma o contrafactual como evidência de que o ramo `research` se comporta
  como declarado.

O código a promover viola o critério 2 no dia em que `SRC-BRAIN-REGISTRY` migrar, e o
instrumento que deveria acusar a violação passa vazio, pela mesma razão. O defeito já estava na
entrega de 2026-09-15, que tinha a mesma `indicesPropriedade`. RC-T-155 também não o viu,
porque media decisões, do mesmo jeito que a entrega.

**Menor conserto:** `porLegado` guarda uma lista de registros por chave, e `deduplicarChunks`
percorre essa lista. O critério 2 passa a ser medido **por digest**: os sobreviventes reais
contra os lados autoritativos de todas as entidades com par, e não só das que viraram decisão.
Encaminhado como [[research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md]].

Medição, rodada a partir da raiz do repositório. O script é `snippet.js` no scratchpad
`agente-3-T-155`, transcrito aqui inteiro porque o scratchpad não persiste. Em `a0234de6` ele
imprime `32`:

```js
const M = require(process.cwd() + "/research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js");
const { parseOwnershipFile, validateOwnership } = require(process.cwd() + "/research/ferramentas/propriedade.js");
const sha = (v) => require("crypto").createHash("sha256").update(v).digest("hex"), strip = (s) => s.replace(/`/g, "");
const own = validateOwnership(parseOwnershipFile("research/migracao/propriedade.md"), process.cwd());
const chunks = M.coletarChunks([...M.listarArquivosDe(M.DIRETORIOS_SEM_LINHAGENS, true), ...M.listarArquivosDe(["research/linhagens"], false)]);
const tx = new Map(); for (const c of chunks) (tx.get(c.arquivo) || tx.set(c.arquivo, new Set()).get(c.arquivo)).add(sha(c.texto));
const cf = own.records.map((r) => ({ ...r, fase: "migrada", origem_atual: "research" }));
const sob = new Map(); for (const c of M.deduplicarChunks(chunks, M.indicesPropriedade({ records: cf })).chunks) sob.set(sha(c.texto), c.arquivo);
let v = 0; for (const r of cf) { const L = strip(r.origem_legada), D = strip(r.destino);
  for (const h of tx.get(D) || []) if ((tx.get(L) || new Set()).has(h) && sob.get(h).startsWith("fontes-legadas/")) v++; }
console.log(v);
```

### 2 — menor: o critério de morte 1 passa por 0,5 ponto, e a parte atribuível à tarefa não passa

Reproduzi 30,5 % bruto e 28,7 % atribuível só a `research/linhagens`. A entrega já declara os
dois números (R.5), e este achado não muda a conclusão dela. Registro mesmo assim porque o
critério diz *"ao reincluir `research/linhagens`"*, e na leitura estrita a parte atribuível à
reinclusão fica abaixo de 30 %. Escolher entre a leitura bruta e a estrita é decisão de escopo,
que cabe ao `diretor` e não a este parecer. **Menor conserto:** o diretor declara qual leitura
governa.

## Explicação rival

A explicação mais barata para o "0 no contrafactual" seria que nenhuma entidade com par fica
fora das decisões. Testei e ela caiu: recomputei os lados autoritativos de **todas** as 635
entidades com par, direto dos digests de chunk e sem passar por `porFase`, e 32 digests ficam
sem decisão.

A rival oposta seria que o achado é artefato do meu script. Para excluí-la, conferi o grupo
concreto `9fc07a587d58…`, membro a membro e pelo sobrevivente, com o próprio `deduplicarChunks`
da outbox: `decisoes no grupo: 0`, sobrevivente `fontes-legadas/brain/REGISTRY.md`.

## O que não caiu

- **O conserto de RC-T-155.** O sobrevivente alheio cai de 17 para 0 grupos. Reproduzi pelo
  instrumento da entrega e, de forma independente, por digest no ledger real (0 em 7.441).
  RC-T-155 foi resolvida nesta mesma rodada.
- **A retificação do meu parecer anterior.** 279 era a contagem da condição, não de
  divergências. As divergências eram 264 grupos e 572 decisões, e só 17 desses grupos tinham
  sobrevivente alheio. A reprodução confirma os três números.
- **A incompatibilidade do critério literal de OP-738 com dedup por digest.** Reproduzi
  `soma(mantidos distintos − 1) = 555`, que é igual tanto às decisões divergentes da variante A
  quanto aos chunks a mais da variante B. Com um único sobrevivente por digest, um grupo com k
  mantidos distintos tem pelo menos k − 1 decisões divergentes. Isso é contagem, não escolha de
  implementação.
- **As duas cópias de `deduplicarChunks`**, com declaração byte-idêntica (`8bab1225…`), e os
  autotestes sintéticos: a versão de antes falha nos casos 1 e 2, e a variante A passa nos 3.
  Reproduzido.
- **A classificação `inconclusivo`**, e a recusa da entrega de escolher sozinha qual critério
  governa.
- **Pergunta 10 (seleção de fontes).** `research/linhagens`, `fontes-legadas` e `propriedade.md`
  são lidos ao vivo pela medição. A exclusão do bundle não esconde a fonte do achado 1, que foi
  medido contra o mesmo `propriedade.md` vivo que a entrega lê.

## Oportunidades

- [[research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md]]
  registra o achado 1, com critério de morte. É a oportunidade que a tarefa cita ao ir para
  `bloqueada`.

## research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md

---
id: OP-845
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-155 (revisao de merito da reentrega, RC-T-155-r2)
papel_alvo: agente-cientifico
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-845 — indicesPropriedade de T-155 (outbox indexar-corpus.js e medir-dedup-t155.js) guarda um registro por origem_legada; 89 entidades dividem fontes-legadas/brain/REGISTRY.md e so C-112 fica, entao SRC-BRAIN-REGISTRY (32 digests em comum com o legado) nunca recebe decisao de fase e, migrada, sobrevive em fontes-legadas; o contrafactual de R.3 conta so decisoes e da 0

## Oportunidade

Se `indicesPropriedade` indexar **todos** os registros que dividem uma mesma `origem_legada`
(lista por chave, não um registro por chave), então no contrafactual "tudo migrado" nenhum
digest que é par `origem_legada`/`destino` de uma entidade sobrevive em `fontes-legadas/`; hoje
sobrevivem 32.

## Por que vale

Medido por `agente-3` em `git_head a0234de6`, com o script de checagem transcrito em
[[research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md]]:

- `propriedade.md` tem 635 registros com par. **Uma** `origem_legada` se repete:
  `fontes-legadas/brain/REGISTRY.md`, com 89 registros, todos `preparada`. `porLegado` é um `Map`
  e guarda só o último: `C-112`.
- Só uma das 89 entidades, `SRC-BRAIN-REGISTRY` (`destino research/linhagens/src/SRC-BRAIN-REGISTRY.md`),
  tem digests em comum com o legado: 32. Esses 32 grupos não recebem nenhuma decisão de fase
  e vão para o desempate genérico, que é alfabético (`fontes-legadas/` < `research/`).
- No ledger real (`preparada`) isso acerta por sorte: o lado legado é o autoritativo. No
  contrafactual com todas as entidades `migrada`, os 32 digests sobrevivem em
  `fontes-legadas/brain/REGISTRY.md`. Isso viola o critério de morte 2 de T-155 no momento em que
  `SRC-BRAIN-REGISTRY` migrar.
- A contagem de `resultado.md` R.3, item 1 ("0 decisões com sobrevivente em `fontes-legadas`")
  e `violacoes` de `medir-dedup-t155.js` olham **só as decisões**. Entidade sem decisão é
  invisível para os dois, e nenhum dos dois dispararia.

Sem o conserto, a primeira migração de `SRC-BRAIN-REGISTRY` deixa o índice apontando para o
legado, e o instrumento que deveria pegar isso passa vazio.

## Custo estimado

É pequeno: troca `Map<arquivo, registro>` por `Map<arquivo, registro[]>` em `indicesPropriedade`
e itera sobre a lista em `deduplicarChunks`. O critério 2 passa a ser medido por digest e não
por decisão. Remedir leva uma corrida sem rede, de segundos.

## Critério de morte

A tarefa derivada falha se, depois do conserto, a checagem por digest (sobreviventes reais
contra os lados autoritativos de **todas** as entidades com par, em vez de só das decididas)
continuar dando mais de 0 digests com sobrevivente em `fontes-legadas/` para entidade
`migrada` no contrafactual "tudo migrado".

## Busca de duplicata

Busca: `grep -rlE "porLegado|SRC-BRAIN-REGISTRY.*(dedup|indexar)|origem_legada (repetida|compartilhada)" research/oportunidades research/revisoes`,
sem resultado. OP-736 (critério 2 por vacuidade) e OP-738 (sobrevivente alheio) são vizinhas,
mas não cobrem o sombreamento de registros por chave repetida.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/tarefas/T-155/eventos/000017-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T06:34:20.069Z
atualizado_em: 2026-10-06T06:34:20.069Z
id: 9b544b4a-ae17-479e-b304-d3c01643741c
evento_id: 9b544b4a-ae17-479e-b304-d3c01643741c
tarefa_id: T-155
sequencia: 17
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-06T06:34:20.069Z
hash_anterior: e19297a7c7ef5e9084d8492ed282ab53bc914df31c35a0317728d14eb43d6004
hash: 7b98eab7b9adf27db172bbe4c99984c7f0f796efc38554fef515a1a93bcb1e0b
estado_anterior: em_revisao
estado_destino: bloqueada
motivo: merito da reentrega julgado: RC-T-155 resolvida (sobrevivente alheio 17->0 reproduzido em a0234de6 pelo instrumento da entrega e por checagem independente por digest, 0 em 7441 digests com par); novo parecer RC-T-155-r2 (bloqueante, aberta): indicesPropriedade guarda um registro por origem_legada, 89 entidades dividem fontes-legadas/brain/REGISTRY.md e so C-112 fica; no contrafactual tudo-migrado 32 digests de SRC-BRAIN-REGISTRY sobrevivem em fontes-legadas sem decisao de fase, e R.3 item 1/R.5 publicam 0 porque contam so porFase. Numeros centrais reproduzidos (31316 chunks, 30,5%/28,7%, 279, 264/572, 253/555/153, variante B 0,2875). Achado encaminhado como OP-845.
ator: agente-3
oportunidade: OP-845
---

# Evento 000017 — tarefa.transicao

## Motivo

merito da reentrega julgado: RC-T-155 resolvida (sobrevivente alheio 17->0 reproduzido em a0234de6 pelo instrumento da entrega e por checagem independente por digest, 0 em 7441 digests com par); novo parecer RC-T-155-r2 (bloqueante, aberta): indicesPropriedade guarda um registro por origem_legada, 89 entidades dividem fontes-legadas/brain/REGISTRY.md e so C-112 fica; no contrafactual tudo-migrado 32 digests de SRC-BRAIN-REGISTRY sobrevivem em fontes-legadas sem decisao de fase, e R.3 item 1/R.5 publicam 0 porque contam so porFase. Numeros centrais reproduzidos (31316 chunks, 30,5%/28,7%, 279, 264/572, 253/555/153, variante B 0,2875). Achado encaminhado como OP-845.

## research/tarefas/T-155/eventos/000018-tarefa-reescopo.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-20T19:56:45.426Z
atualizado_em: 2026-12-20T19:56:45.426Z
id: 12d66921-c6c9-4d0e-b72c-951b950b9872
evento_id: 12d66921-c6c9-4d0e-b72c-951b950b9872
tarefa_id: T-155
sequencia: 18
tipo_evento: tarefa.reescopo
ocorrido_em: 2026-12-20T19:56:45.426Z
hash_anterior: 7b98eab7b9adf27db172bbe4c99984c7f0f796efc38554fef515a1a93bcb1e0b
hash: 5abdb736bd424349fa23a10dcf8be056bc44239103ef5d8a319ca8662cd397f2
estado_operacional: bloqueada
ator: sub-wf1210-17
fonte: T-155/eventos/000017-tarefa-transicao.md
fonte_sha256: dede5040a62688b2b6b699059b7bb71d708ebfd56454859b162a6f90acdbe026
objetivo_anterior_sha256: 22b1b126aaa9c59bb79b248b465f31fb4faa292f8957df211b3dd23dc90c4b76
objetivo_sha256: 22b1b126aaa9c59bb79b248b465f31fb4faa292f8957df211b3dd23dc90c4b76
criterio_de_morte_anterior_sha256: 8c3aa6e400758bfb15c5c491d5a2003e433dd702a3e7c1c1c7b8c9c95f895056
criterio_de_morte: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir research/linhagens, ou se, no contrafactual tudo-migrado e medido POR DIGEST sobre todas as entidades com par (nao so as que viraram decisao de fase, e com indicesPropriedade guardando lista de registros por origem_legada), algum digest de entidade em fase migrada sobreviver em fontes-legadas
classe_anterior: plataforma
classe: plataforma
motivo: diretor reescopa o criterio de morte 2 conforme RC-T-155-r2 e OP-845: medir por digest, e nao so por decisao de fase, porque indicesPropriedade (outbox/codigo/indexar-corpus.js linha 142, lida por grep) guarda um registro por origem_legada e 88 de 89 registros de REGISTRY.md ficam sombreados
---

# Evento 000018 — tarefa.reescopo

## Motivo

diretor reescopa o criterio de morte 2 conforme RC-T-155-r2 e OP-845: medir por digest, e nao so por decisao de fase, porque indicesPropriedade (outbox/codigo/indexar-corpus.js linha 142, lida por grep) guarda um registro por origem_legada e 88 de 89 registros de REGISTRY.md ficam sombreados

## research/tarefas/T-155/eventos/000019-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-20T19:56:52.411Z
atualizado_em: 2026-12-20T19:56:52.411Z
id: ac2e6fda-8546-4e9a-964c-7882beee1568
evento_id: ac2e6fda-8546-4e9a-964c-7882beee1568
tarefa_id: T-155
sequencia: 19
tipo_evento: tarefa.transicao
ocorrido_em: 2026-12-20T19:56:52.411Z
hash_anterior: 5abdb736bd424349fa23a10dcf8be056bc44239103ef5d8a319ca8662cd397f2
hash: f5fbd94c6ec6f790ca3eac57f01b12d123d3e3cbbb8bc42e75f7e954093d5d7e
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: diretor (sub-wf1210-17) reescopa pela reentrega, conforme OP-845 e RC-T-155-r2. Conferido por comando: (1) grep -n porLegado research/tarefas/T-155/outbox/codigo/indexar-corpus.js mostra linha 142 porLegado.set(origem_legada, registro), Map de um registro por chave: a causa esta na entrega; (2) grep -n linhagens research/ferramentas/indexar-corpus.js mostra linha 102: linhagens segue fora do indice vivo, a premissa vive; (3) grep -l OP-845 research/tarefas/*/tarefa.md: nenhuma outra tarefa depende. A REMONTAGEM PRECISA: bundle anterior mais RC-T-155-r2, OP-845 e o evento de reescopo do criterio de morte. A ENTREGA PRECISA: indicesPropriedade como lista de registros por origem_legada, deduplicarChunks percorrendo a lista, nas DUAS copias (indexar-corpus.js e medir-dedup-t155.js), e criterio 2 medido por digest sobre todas as entidades com par no contrafactual tudo-migrado (script de RC-T-155-r2 devolve 32 hoje, deve devolver 0), alem do criterio 1 e de OP-738. RC-T-155-r2 continua aberta; fecha-la e ato de revisor-critico distinto do executor, e sair de bloqueada zera a contagem do freio de Z-042 e devolve o parecer a faixa 7. Decidido sem o dono.
ator: sub-wf1210-17
superou_bloqueio: OP-845
---

# Evento 000019 — tarefa.transicao

## Motivo

diretor (sub-wf1210-17) reescopa pela reentrega, conforme OP-845 e RC-T-155-r2. Conferido por comando: (1) grep -n porLegado research/tarefas/T-155/outbox/codigo/indexar-corpus.js mostra linha 142 porLegado.set(origem_legada, registro), Map de um registro por chave: a causa esta na entrega; (2) grep -n linhagens research/ferramentas/indexar-corpus.js mostra linha 102: linhagens segue fora do indice vivo, a premissa vive; (3) grep -l OP-845 research/tarefas/*/tarefa.md: nenhuma outra tarefa depende. A REMONTAGEM PRECISA: bundle anterior mais RC-T-155-r2, OP-845 e o evento de reescopo do criterio de morte. A ENTREGA PRECISA: indicesPropriedade como lista de registros por origem_legada, deduplicarChunks percorrendo a lista, nas DUAS copias (indexar-corpus.js e medir-dedup-t155.js), e criterio 2 medido por digest sobre todas as entidades com par no contrafactual tudo-migrado (script de RC-T-155-r2 devolve 32 hoje, deve devolver 0), alem do criterio 1 e de OP-738. RC-T-155-r2 continua aberta; fecha-la e ato de revisor-critico distinto do executor, e sair de bloqueada zera a contagem do freio de Z-042 e devolve o parecer a faixa 7. Decidido sem o dono.

## research/tarefas/T-155/eventos/000015-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T02:29:50.794Z
atualizado_em: 2026-10-06T02:29:50.794Z
id: 37f5ca88-f3cf-4812-aa71-c674fc32def3
evento_id: 37f5ca88-f3cf-4812-aa71-c674fc32def3
tarefa_id: T-155
sequencia: 15
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-06T02:29:50.794Z
hash_anterior: 82b6eba7eb27e9507383cdf0caa185992cd7d8c3d70a45761cecbc7e10c49f1e
hash: c0611be8c0a235afc6bcc685ea5655b342e59c1e19103c75ab84fdd2b2b802f2
estado_anterior: executando
estado_destino: resultado_entregue
motivo: reentrega (RC-T-155/OP-738), estado de execucao INCONCLUSIVO: os tres criterios pre-registrados nao fecham juntos em nenhuma das duas variantes medidas (git_head f9451893, 31308 chunks brutos, instrumentar-sobrevivente-t155.js + medir-dedup-t155.js). Variante A adotada (1 sobrevivente por digest escolhido entre lados autoritativos, research primeiro; campo sobrevivente por decisao), nas DUAS copias com declaracao byte-identica (sha256 8bab1225...): defeito proprio de RC-T-155 (sobrevivente alheio) 17 -> 0 grupos; morte 1 30,5% passou (atribuivel so a linhagens 28,7%); morte 2 passou por vacuidade, contrafactual tudo-migrado 252 -> 0 decisoes com sobrevivente em fontes-legadas; criterio literal de OP-738 FALHA: 253 grupos/555 decisoes com mantido != sobrevivente, todos conflito entre entidades (ate 153 mantidos distintos num grupo; soma(n-1)=555), incompativel com dedup por digest. Variante B (todos autoritativos, codigo/variante-b-todos-autoritativos.js) zera OP-738 mas morte 1 cai a 28,8% (falha). Divergencia do pedido de OP-738 declarada (papel 9.1). Anomalia: RC-T-155 atribuiu 279/583 ao terceiro alheio; medido antes do conserto 264/572 divergentes, so 17 grupos alheios. Errata datada da secao 4 (e da frase de comparacao byte a byte da secao 3) em resultado.md R.6, registro anterior preservado. Autotestes sinteticos: versao anterior falha casos 1 e 2, A passa os 3. Preflight: PASSOU 7262 documentos. sha256 (LF, sem CRLF): resultado.md ec1a0f6da93470bc472e4cf438b860fb6d589ffefbbed68f1f6d947d4e69012d; propostas.md ae92fa8ed4bd7e3a8150d084369bf6761bf0671963216dde97957a8d588dc7d7 (inalterado); codigo/indexar-corpus.js 1c8f7500812ac2d3e2acb81086891f9ce91ce6afc04a33dc1e5a9fc9728b407b; codigo/instrumentar-sobrevivente-t155.js b83ae54cd33f4932883ba6c38cc291fbf8a64f39e781c71bdba67192ce1bede8; codigo/medir-dedup-t155.js 890f1ffaefd0342fb90e4b112182c0c91fceb1ee6a8abfe7d9ee3e519ee17bb4; codigo/variante-b-todos-autoritativos.js a99089a881dfbfda324acce2242c432cc4c6f442dca357920275de7265493e1d; tabelas/instrumentacao-antes.json 600c4d325b6b0ccf93d31a76317b16b0c7a6ccbb87b1dc144f8f4c5c06874e83; tabelas/instrumentacao-depois.json b1f52914bedc788b47e3ad9bcd319f609211372f671bd3ab947e68c9f834c36e; tabelas/instrumentacao-variante-b.json 57e6aef6a0535216c59bd9017ef3b64292cb7f0998ca6d9ceb52e527494371bd; tabelas/medir-dedup-t155.json af2d4badf62435d6ab88ee843755472d523d3ed2f8cc1e36781f8cd9646b0bdd. RC-T-155 continua aberta: fecha-la e ato de revisor-critico distinto.
ator: agente-4
outbox_codigo_sha256: indexar-corpus.js=1c8f7500812ac2d3e2acb81086891f9ce91ce6afc04a33dc1e5a9fc9728b407b;instrumentar-sobrevivente-t155.js=b83ae54cd33f4932883ba6c38cc291fbf8a64f39e781c71bdba67192ce1bede8;medir-dedup-t155.js=890f1ffaefd0342fb90e4b112182c0c91fceb1ee6a8abfe7d9ee3e519ee17bb4;variante-b-todos-autoritativos.js=a99089a881dfbfda324acce2242c432cc4c6f442dca357920275de7265493e1d
---

# Evento 000015 — tarefa.transicao

## Motivo

reentrega (RC-T-155/OP-738), estado de execucao INCONCLUSIVO: os tres criterios pre-registrados nao fecham juntos em nenhuma das duas variantes medidas (git_head f9451893, 31308 chunks brutos, instrumentar-sobrevivente-t155.js + medir-dedup-t155.js). Variante A adotada (1 sobrevivente por digest escolhido entre lados autoritativos, research primeiro; campo sobrevivente por decisao), nas DUAS copias com declaracao byte-identica (sha256 8bab1225...): defeito proprio de RC-T-155 (sobrevivente alheio) 17 -> 0 grupos; morte 1 30,5% passou (atribuivel so a linhagens 28,7%); morte 2 passou por vacuidade, contrafactual tudo-migrado 252 -> 0 decisoes com sobrevivente em fontes-legadas; criterio literal de OP-738 FALHA: 253 grupos/555 decisoes com mantido != sobrevivente, todos conflito entre entidades (ate 153 mantidos distintos num grupo; soma(n-1)=555), incompativel com dedup por digest. Variante B (todos autoritativos, codigo/variante-b-todos-autoritativos.js) zera OP-738 mas morte 1 cai a 28,8% (falha). Divergencia do pedido de OP-738 declarada (papel 9.1). Anomalia: RC-T-155 atribuiu 279/583 ao terceiro alheio; medido antes do conserto 264/572 divergentes, so 17 grupos alheios. Errata datada da secao 4 (e da frase de comparacao byte a byte da secao 3) em resultado.md R.6, registro anterior preservado. Autotestes sinteticos: versao anterior falha casos 1 e 2, A passa os 3. Preflight: PASSOU 7262 documentos. sha256 (LF, sem CRLF): resultado.md ec1a0f6da93470bc472e4cf438b860fb6d589ffefbbed68f1f6d947d4e69012d; propostas.md ae92fa8ed4bd7e3a8150d084369bf6761bf0671963216dde97957a8d588dc7d7 (inalterado); codigo/indexar-corpus.js 1c8f7500812ac2d3e2acb81086891f9ce91ce6afc04a33dc1e5a9fc9728b407b; codigo/instrumentar-sobrevivente-t155.js b83ae54cd33f4932883ba6c38cc291fbf8a64f39e781c71bdba67192ce1bede8; codigo/medir-dedup-t155.js 890f1ffaefd0342fb90e4b112182c0c91fceb1ee6a8abfe7d9ee3e519ee17bb4; codigo/variante-b-todos-autoritativos.js a99089a881dfbfda324acce2242c432cc4c6f442dca357920275de7265493e1d; tabelas/instrumentacao-antes.json 600c4d325b6b0ccf93d31a76317b16b0c7a6ccbb87b1dc144f8f4c5c06874e83; tabelas/instrumentacao-depois.json b1f52914bedc788b47e3ad9bcd319f609211372f671bd3ab947e68c9f834c36e; tabelas/instrumentacao-variante-b.json 57e6aef6a0535216c59bd9017ef3b64292cb7f0998ca6d9ceb52e527494371bd; tabelas/medir-dedup-t155.json af2d4badf62435d6ab88ee843755472d523d3ed2f8cc1e36781f8cd9646b0bdd. RC-T-155 continua aberta: fecha-la e ato de revisor-critico distinto.

## research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js

#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-155.instrumentar-sobrevivente
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// INSTRUMENTACAO DE RC-T-155 / OP-738 (reentrega de T-155).
//
// Pergunta medida: para cada decisao de fase registrada por `deduplicarChunks` em
// `porFase` (o que vira `meta.dedup.decisoes_por_fase` no indice), o arquivo declarado como
// `mantido` e o sobrevivente REAL do grupo em `chunks`?
//
// Caixa-preta de proposito: os sobreviventes reais de cada grupo sao lidos da SAIDA (`chunks`,
// agrupada por sha256 do texto), nao de variavel interna da funcao. Assim a mesma medicao
// serve para a versao com defeito (um sobrevivente por grupo) e para a corrigida (um ou mais:
// os lados autoritativos decididos). Uma decisao diverge quando o seu `mantido` nao esta
// entre os sobreviventes reais do grupo.
//
// As DUAS copias da funcao (`indexar-corpus.js` e `medir-dedup-t155.js`, ambas em
// `outbox/codigo/`) sao medidas separadamente: a declaracao e extraida pelo extrator
// canonico `research/ferramentas/extrair-declaracao-js.js` e compilada com `sha256` no escopo.
// Isso evita depender do `RAIZ` por `__dirname` de `indexar-corpus.js`, que quebra fora de
// `research/ferramentas/`.
//
// NAO TOCA A REDE. Le o corpus vivo (mesmas regras de `medir-dedup-t155.js`) e
// `research/migracao/propriedade.md` vivo.
//
// USO
//   node instrumentar-sobrevivente-t155.js [rotulo] [copia1.js copia2.js ...]
//   (sem copias: as duas de outbox/codigo/)

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "../../../../..");
const AQUI = __dirname;
const { extrairDeclaracaoJs } = require(path.join(RAIZ, "research/ferramentas/extrair-declaracao-js.js"));
const { parseOwnershipFile, validateOwnership } = require(path.join(RAIZ, "research/ferramentas/propriedade.js"));
const medir = require(path.join(AQUI, "medir-dedup-t155.js"));

function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }
function sha256Arquivo(p) { return sha256(fs.readFileSync(p)); }
function gitSha() {
  try { return execFileSync("git", ["-C", RAIZ, "rev-parse", "HEAD"], { encoding: "utf8" }).trim(); }
  catch { return null; }
}

function compilarDedup(arquivo) {
  const fonte = fs.readFileSync(arquivo, "utf8");
  const declaracao = extrairDeclaracaoJs(fonte, "deduplicarChunks");
  if (!declaracao) throw new Error(`deduplicarChunks nao encontrada em ${arquivo}`);
  // eslint-disable-next-line no-new-func
  const fn = new Function("sha256", `${declaracao}\nreturn deduplicarChunks;`)(sha256);
  return { fn, declaracao, declaracao_sha256: sha256(declaracao) };
}

// Mede uma saida de deduplicarChunks contra a pergunta de OP-738.
function medirDivergencias(chunksBrutos, dedup) {
  const membrosPorHash = new Map();
  for (const c of chunksBrutos) {
    const h = sha256(c.texto);
    membrosPorHash.set(h, (membrosPorHash.get(h) || 0) + 1);
  }
  const sobrevivente = new Map(); // hash -> Set de arquivos sobreviventes
  let gruposComMaisDeUmSobrevivente = 0;
  for (const c of dedup.chunks) {
    const h = sha256(c.texto);
    if (!sobrevivente.has(h)) sobrevivente.set(h, new Set());
    const s = sobrevivente.get(h);
    if (s.size === 1) gruposComMaisDeUmSobrevivente += 1;
    s.add(c.arquivo);
  }
  const lista = (h) => [...sobrevivente.get(h)];
  const decisoesPorHash = new Map();
  for (const d of dedup.porFase) {
    if (!decisoesPorHash.has(d.sha256_texto)) decisoesPorHash.set(d.sha256_texto, []);
    decisoesPorHash.get(d.sha256_texto).push(d);
  }
  const divergentes = dedup.porFase.filter((d) => !sobrevivente.get(d.sha256_texto).has(d.mantido));
  // Defeito proprio de RC-T-155: grupo com decisao de fase cujo sobrevivente real nao e
  // NENHUM dos lados autoritativos decididos (um terceiro arquivo alheio a propriedade.md).
  const mantidosPorHash = new Map();
  for (const d of dedup.porFase) {
    if (!mantidosPorHash.has(d.sha256_texto)) mantidosPorHash.set(d.sha256_texto, new Set());
    mantidosPorHash.get(d.sha256_texto).add(d.mantido);
  }
  let gruposComSobreviventeAlheio = 0;
  for (const [h, ms] of mantidosPorHash) {
    if (![...sobrevivente.get(h)].some((a) => ms.has(a))) gruposComSobreviventeAlheio += 1;
  }
  // Campo `sobrevivente` gravado pela versao corrigida: confere se ele diz a verdade.
  const comCampo = dedup.porFase.filter((d) => Object.prototype.hasOwnProperty.call(d, "sobrevivente"));
  const campoMentindo = comCampo.filter((d) => !sobrevivente.get(d.sha256_texto).has(d.sobrevivente)).length;
  const removidoSobrevivendo = dedup.porFase.filter((d) => sobrevivente.get(d.sha256_texto).has(d.removido)).length;
  const gruposDivergentes = new Set(divergentes.map((d) => d.sha256_texto));
  let gruposComDecisaoERestantesMaiorQue1 = 0;
  let gruposComMaisDeUmMantidoDistinto = 0;
  let maxMantidosDistintos = 0;
  let somaMantidosDistintosMenos1 = 0;
  const exemplosConflito = [];
  for (const [h, ds] of decisoesPorHash) {
    if (membrosPorHash.get(h) - ds.length > 1) gruposComDecisaoERestantesMaiorQue1 += 1;
    const mantidosDistintos = new Set(ds.map((d) => d.mantido));
    maxMantidosDistintos = Math.max(maxMantidosDistintos, mantidosDistintos.size);
    somaMantidosDistintosMenos1 += mantidosDistintos.size - 1;
    if (mantidosDistintos.size > 1) {
      gruposComMaisDeUmMantidoDistinto += 1;
      if (exemplosConflito.length < 5) {
        exemplosConflito.push({ sha256_texto: h, mantidos: [...mantidosDistintos], sobreviventes: lista(h) });
      }
    }
  }
  const removidos = new Set(dedup.porFase.map((d) => `${d.sha256_texto}|${d.removido}`));
  const mantidoTambemRemovido = dedup.porFase.filter((d) => removidos.has(`${d.sha256_texto}|${d.mantido}`)).length;
  return {
    chunks_antes: dedup.chunksAntes,
    chunks_depois: dedup.chunksDepois,
    grupos_com_duplicata: dedup.gruposComDuplicata,
    decisoes_de_fase: dedup.porFase.length,
    grupos_com_decisao_de_fase: decisoesPorHash.size,
    grupos_com_decisao_e_mais_de_um_restante: gruposComDecisaoERestantesMaiorQue1,
    grupos_com_mantido_divergente_do_sobrevivente: gruposDivergentes.size,
    decisoes_com_mantido_divergente_do_sobrevivente: divergentes.length,
    grupos_com_decisoes_de_mantidos_distintos: gruposComMaisDeUmMantidoDistinto,
    max_mantidos_distintos_num_grupo: maxMantidosDistintos,
    soma_sobre_grupos_de_mantidos_distintos_menos_1: somaMantidosDistintosMenos1,
    decisoes_cujo_mantido_foi_removido_por_outra_decisao: mantidoTambemRemovido,
    decisoes_cujo_removido_sobreviveu: removidoSobrevivendo,
    grupos_com_decisao_cujo_sobrevivente_nao_e_nenhum_lado_autoritativo: gruposComSobreviventeAlheio,
    decisoes_com_campo_sobrevivente: comCampo.length,
    decisoes_cujo_campo_sobrevivente_nao_sobreviveu: campoMentindo,
    reducao_de_chunks_fracao: 1 - dedup.chunksDepois / dedup.chunksAntes,
    grupos_com_mais_de_um_sobrevivente: gruposComMaisDeUmSobrevivente,
    exemplos_conflito_entre_decisoes: exemplosConflito,
    exemplos_divergencia: divergentes.slice(0, 5).map((d) => ({ ...d, sobreviventes_reais: lista(d.sha256_texto) })),
    sobrevivente,
  };
}

// Contrafactual para o ramo `origem_atual === "research"`: zero entidades estao em fase
// `migrada` no ledger vivo, entao o criterio 2 so e exercitado se fingirmos a migracao.
// Aqui TODA entidade com par (origem_legada, destino) passa a `migrada`/`research`, e se
// conta, para cada grupo em que o destino de alguma delas aparece, se o sobrevivente esta
// em `fontes-legadas/`. Nao muda propriedade.md; e uma copia em memoria dos indices.
function contrafactualTudoMigrado(indices) {
  const porLegado = new Map();
  const porDestino = new Map();
  for (const [k, r] of indices.porLegado) {
    const r2 = { ...r, fase: "migrada", origem_atual: "research" };
    porLegado.set(k, r2);
    porDestino.set(r2.destino.replace(/`/g, ""), r2);
  }
  return { porLegado, porDestino };
}

function medirContrafactual(chunksBrutos, dedup) {
  const r = medirDivergencias(chunksBrutos, dedup);
  const violacoes = dedup.porFase.filter((d) => [...r.sobrevivente.get(d.sha256_texto)].some((a) => a.startsWith("fontes-legadas/")));
  const gruposViolando = new Set(violacoes.map((d) => d.sha256_texto));
  return {
    decisoes_de_fase: dedup.porFase.length,
    decisoes_cujo_mantido_declarado_e_fontes_legadas: dedup.porFase.filter((d) => d.mantido.startsWith("fontes-legadas/")).length,
    decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas: violacoes.length,
    grupos_com_algum_sobrevivente_em_fontes_legadas: gruposViolando.size,
    decisoes_com_mantido_divergente_do_sobrevivente: r.decisoes_com_mantido_divergente_do_sobrevivente,
    decisoes_cujo_removido_sobreviveu: r.decisoes_cujo_removido_sobreviveu,
    exemplos: violacoes.slice(0, 5).map((d) => ({ ...d, sobreviventes_reais: [...r.sobrevivente.get(d.sha256_texto)] })),
  };
}

// GROUND TRUTH (papel secao 3): tres grupos sinteticos com resposta conhecida, rodados contra
// cada copia ANTES do corpus real. Aparece na saida; falhar nao aborta, porque a versao com
// defeito TEM de falhar o caso 1 — e isso que a reproducao do parecer exige.
//   caso 1 (RC-T-155): texto T em a/alheio.md, fontes-legadas/x.md (legado de E1, fase
//          validada, origem_atual obsidian) e research/linhagens/x.md (destino de E1).
//          Esperado: sobrevive fontes-legadas/x.md.
//   caso 2 (criterio 2): mesmo trio, E1 em fase migrada (origem_atual research).
//          Esperado: sobrevive research/linhagens/x.md.
//   caso 3 (conflito): texto U e par de E2 (validada) e de E3 (migrada), mais um alheio.
//          Esperado na variante adotada: sobrevive o lado research de E3, e a decisao de E2
//          declara mantido != sobrevivente.
function autoteste(fn) {
  const reg = (entidade, fase, origem_atual, legado, destino) => ({ entidade, fase, origem_atual, origem_legada: legado, destino });
  const idx = (registros) => ({ porLegado: new Map(registros.map((r) => [r.origem_legada, r])), porDestino: new Map(registros.map((r) => [r.destino, r])) });
  const ch = (arquivo, texto) => ({ arquivo, texto, id: arquivo });
  const trio = (t) => [ch("a/alheio.md", t), ch("fontes-legadas/x.md", t), ch("research/linhagens/x.md", t)];
  const unico = (out, t) => out.chunks.filter((c) => c.texto === t).map((c) => c.arquivo);
  const r1 = unico(fn(trio("T"), idx([reg("E1", "validada", "obsidian", "fontes-legadas/x.md", "research/linhagens/x.md")])), "T");
  const r2 = unico(fn(trio("T"), idx([reg("E1", "migrada", "research", "fontes-legadas/x.md", "research/linhagens/x.md")])), "T");
  const c3 = [ch("a/alheio.md", "U"), ch("fontes-legadas/e2.md", "U"), ch("fontes-legadas/e3.md", "U"), ch("research/linhagens/e2.md", "U"), ch("research/linhagens/e3.md", "U")];
  const o3 = fn(c3, idx([reg("E2", "validada", "obsidian", "fontes-legadas/e2.md", "research/linhagens/e2.md"), reg("E3", "migrada", "research", "fontes-legadas/e3.md", "research/linhagens/e3.md")]));
  const r3 = unico(o3, "U");
  return {
    caso1_rc_t_155: { sobreviventes: r1, esperado: ["fontes-legadas/x.md"], passou: JSON.stringify(r1) === JSON.stringify(["fontes-legadas/x.md"]) },
    caso2_migrada: { sobreviventes: r2, esperado: ["research/linhagens/x.md"], passou: JSON.stringify(r2) === JSON.stringify(["research/linhagens/x.md"]) },
    caso3_conflito: {
      sobreviventes: r3,
      esperado_variante_adotada: ["research/linhagens/e3.md"],
      nenhum_sobrevivente_em_fontes_legadas_nem_alheio: r3.length > 0 && r3.every((a) => a.startsWith("research/")),
      decisoes: o3.porFase,
    },
  };
}

function semMapa(r) { const { sobrevivente, ...resto } = r; return resto; }

function main(argv = process.argv.slice(2)) {
  const rotulo = argv[0] || "sem-rotulo";
  const copias = argv.length > 1 ? argv.slice(1) : [path.join(AQUI, "indexar-corpus.js"), path.join(AQUI, "medir-dedup-t155.js")];

  const arquivos = [
    ...medir.listarArquivosDe(medir.DIRETORIOS_SEM_LINHAGENS, true),
    ...medir.listarArquivosDe(["research/linhagens"], false),
  ];
  const chunksBrutos = medir.coletarChunks(arquivos);
  const ownershipPath = path.join(RAIZ, "research/migracao/propriedade.md");
  const ownership = validateOwnership(parseOwnershipFile(ownershipPath), RAIZ);
  const indices = medir.indicesPropriedade(ownership);
  const fases = {};
  for (const r of ownership.records) fases[r.fase] = (fases[r.fase] || 0) + 1;

  const porCopia = {};
  for (const copia of copias) {
    const { fn, declaracao_sha256 } = compilarDedup(copia);
    const dedup = fn(chunksBrutos, indices);
    const medido = medirDivergencias(chunksBrutos, dedup);
    const real = semMapa(medido);
    const exemploDecisoes = dedup.porFase.filter((d) => d.entidade === "PSQ-PREPRINT-SCHOOF-M2").map((d) => ({ ...d, sobreviventes_reais: [...medido.sobrevivente.get(d.sha256_texto)] }));
    const violacoesMigradaReal = dedup.porFase.filter((d) => d.fase === "migrada").length;
    const contra = medirContrafactual(chunksBrutos, fn(chunksBrutos, contrafactualTudoMigrado(indices)));
    porCopia[path.relative(RAIZ, copia).split(path.sep).join("/")] = {
      arquivo_sha256_bytes_brutos: sha256Arquivo(copia),
      autoteste_sintetico: autoteste(fn),
      declaracao_deduplicarChunks_sha256: declaracao_sha256,
      ledger_real: { ...real, decisoes_envolvendo_entidade_migrada: violacoesMigradaReal, exemplo_RC_T_155: exemploDecisoes },
      contrafactual_todas_as_entidades_com_par_migradas: contra,
    };
  }
  const declaracoes = Object.values(porCopia).map((c) => c.declaracao_deduplicarChunks_sha256);

  const exemplo = "PSQ-PREPRINT-SCHOOF-M2";
  const saida = {
    gerado_por: "research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js",
    rotulo,
    gerado_em: new Date().toISOString(),
    git_head: gitSha(),
    corpus_e_vivo: "o repositorio muda entre corridas; os numeros valem para o git_head e o instante acima.",
    propriedade_md_sha256: sha256Arquivo(ownershipPath),
    entidades_por_fase: fases,
    arquivos_lidos: arquivos.length,
    chunks_brutos: chunksBrutos.length,
    copias_com_declaracao_byte_identica: new Set(declaracoes).size === 1,
    por_copia: porCopia,
    exemplo_RC_T_155: exemplo,
  };
  process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);
  return saida;
}

module.exports = { autoteste, compilarDedup, medirDivergencias, contrafactualTudoMigrado, medirContrafactual, main };

if (require.main === module) main();

## research/tarefas/T-155/outbox/codigo/variante-b-todos-autoritativos.js

#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-155.variante-b-todos-autoritativos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// VARIANTE B de `deduplicarChunks`, MEDIDA E NAO ADOTADA na reentrega de T-155 (2026-10-06).
//
// Difere da adotada (`indexar-corpus.js`/`medir-dedup-t155.js`, variante A) num ponto so:
// com decisao de fase no grupo, sobrevivem TODOS os lados autoritativos decididos, e nao um
// por digest. Satisfaz o criterio literal de OP-738 (nenhum `mantido` declarado fora dos
// sobreviventes), mas guarda o mesmo texto mais de uma vez — deixa de ser deduplicacao por
// digest, que e o objetivo da tarefa — e a reducao de chunks cai abaixo do limiar de 30 %
// do criterio de morte 1 no corpus medido. Os numeros estao em
// `tabelas/instrumentacao-variante-b.json`, gerados por:
//   node instrumentar-sobrevivente-t155.js variante-b variante-b-todos-autoritativos.js
// Guardada para que a comparacao A x B seja regeneravel, nao para ser promovida.

const crypto = require("node:crypto");
function sha256(v) { return crypto.createHash("sha256").update(v).digest("hex"); }

function deduplicarChunks(chunks, indices) {
  const grupos = new Map();
  for (const chunk of chunks) {
    const hash = sha256(chunk.texto);
    if (!grupos.has(hash)) grupos.set(hash, []);
    grupos.get(hash).push(chunk);
  }
  const mantidos = [];
  const porFase = [];
  let removidosGenericos = 0;
  let gruposComDuplicata = 0;
  let gruposComMaisDeUmAutoritativo = 0;
  for (const [hash, grupo] of grupos) {
    if (grupo.length === 1) { mantidos.push(grupo[0]); continue; }
    gruposComDuplicata += 1;
    const porArquivo = new Map(grupo.map((chunk) => [chunk.arquivo, chunk]));
    const descartados = new Set();
    const autoritativos = new Set();
    for (const [arquivo, chunk] of porArquivo) {
      if (descartados.has(chunk)) continue;
      const registro = indices.porLegado.get(arquivo);
      if (!registro) continue;
      const par = porArquivo.get(registro.destino);
      if (!par || descartados.has(par)) continue;
      const ladoAutoritativo = registro.origem_atual === "research" ? par : chunk;
      const perdedor = ladoAutoritativo === chunk ? par : chunk;
      descartados.add(perdedor);
      autoritativos.add(ladoAutoritativo);
      porFase.push({
        entidade: registro.entidade,
        fase: registro.fase,
        sha256_texto: hash,
        mantido: ladoAutoritativo.arquivo,
        removido: perdedor.arquivo,
      });
    }
    // T-155 reentrega (RC-T-155, OP-738): com decisao de fase no grupo, sobrevivem os lados
    // autoritativos decididos — todos eles, na ordem do grupo — e nunca um terceiro membro
    // alheio a `propriedade.md`. Um so sobrevivente nao basta: o mesmo texto pode ser par de
    // VARIAS entidades, cada uma com o seu lado autoritativo, e manter so um faria o
    // `mantido` declarado das outras mentir. Sem decisao de fase, o generico de antes:
    // sobrevive o primeiro na ordem de `listarArquivos()` (alfabetica, deterministica).
    const restantes = grupo.filter((chunk) => !descartados.has(chunk));
    const sobreviventes = autoritativos.size > 0
      ? restantes.filter((chunk) => autoritativos.has(chunk))
      : [restantes[0]];
    if (sobreviventes.length > 1) gruposComMaisDeUmAutoritativo += 1;
    for (const chunk of sobreviventes) mantidos.push(chunk);
    removidosGenericos += restantes.length - sobreviventes.length;
  }
  return {
    chunks: mantidos,
    chunksAntes: chunks.length,
    chunksDepois: mantidos.length,
    gruposComDuplicata,
    gruposComMaisDeUmAutoritativo,
    porFase,
    removidosPorFase: porFase.length,
    removidosGenericos,
  };
}

module.exports = { deduplicarChunks };

if (require.main === module) {
  process.stdout.write("variante B: so exporta deduplicarChunks; meca com instrumentar-sobrevivente-t155.js\n");
}

## research/tarefas/T-155/outbox/tabelas/instrumentacao-antes.json

{
  "gerado_por": "research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js",
  "rotulo": "antes-do-conserto-copias-congeladas-no-bundle",
  "gerado_em": "2026-10-06T02:28:56.902Z",
  "git_head": "f94518939caff13e9a98db6975f7e2f543d78cf9",
  "corpus_e_vivo": "o repositorio muda entre corridas; os numeros valem para o git_head e o instante acima.",
  "propriedade_md_sha256": "c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e",
  "entidades_por_fase": {
    "preparada": 261,
    "validada": 374
  },
  "arquivos_lidos": 2732,
  "chunks_brutos": 31308,
  "copias_com_declaracao_byte_identica": false,
  "por_copia": {
    "research/tarefas/T-155/bundle/arquivos/research/tarefas/T-155/outbox/codigo/indexar-corpus.js": {
      "arquivo_sha256_bytes_brutos": "57d3f409d4ee36a012bfeeea5bed0f2380c6b2f5009feeccf129e6cf35105ee5",
      "autoteste_sintetico": {
        "caso1_rc_t_155": {
          "sobreviventes": [
            "a/alheio.md"
          ],
          "esperado": [
            "fontes-legadas/x.md"
          ],
          "passou": false
        },
        "caso2_migrada": {
          "sobreviventes": [
            "a/alheio.md"
          ],
          "esperado": [
            "research/linhagens/x.md"
          ],
          "passou": false
        },
        "caso3_conflito": {
          "sobreviventes": [
            "a/alheio.md"
          ],
          "esperado_variante_adotada": [
            "research/linhagens/e3.md"
          ],
          "nenhum_sobrevivente_em_fontes_legadas_nem_alheio": false,
          "decisoes": [
            {
              "entidade": "E2",
              "fase": "validada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "fontes-legadas/e2.md",
              "removido": "research/linhagens/e2.md"
            },
            {
              "entidade": "E3",
              "fase": "migrada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "research/linhagens/e3.md",
              "removido": "fontes-legadas/e3.md"
            }
          ]
        }
      },
      "declaracao_deduplicarChunks_sha256": "c98ca642a548a30adc25ad64a0ebb653a5e33502944acecf97a9207ffc3568a4",
      "ledger_real": {
        "chunks_antes": 31308,
        "chunks_depois": 21751,
        "grupos_com_duplicata": 7554,
        "decisoes_de_fase": 7964,
        "grupos_com_decisao_de_fase": 7409,
        "grupos_com_decisao_e_mais_de_um_restante": 279,
        "grupos_com_mantido_divergente_do_sobrevivente": 264,
        "decisoes_com_mantido_divergente_do_sobrevivente": 572,
        "grupos_com_decisoes_de_mantidos_distintos": 253,
        "max_mantidos_distintos_num_grupo": 153,
        "soma_sobre_grupos_de_mantidos_distintos_menos_1": 555,
        "decisoes_cujo_mantido_foi_removido_por_outra_decisao": 0,
        "decisoes_cujo_removido_sobreviveu": 0,
        "grupos_com_decisao_cujo_sobrevivente_nao_e_nenhum_lado_autoritativo": 17,
        "decisoes_com_campo_sobrevivente": 0,
        "decisoes_cujo_campo_sobrevivente_nao_sobreviveu": 0,
        "reducao_de_chunks_fracao": 0.30525744218730033,
        "grupos_com_mais_de_um_sobrevivente": 0,
        "exemplos_conflito_entre_decisoes": [
          {
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantidos": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/medida_zero.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md"
            ],
            "sobreviventes": [
              "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/dados/resultado_bound_nicolas.md"
            ]
          },
          {
            "sha256_texto": "d276987bbeefa69472a269f9ef11a25e8f6014e50aed6ddf8c8e336a1b23c97e",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md"
            ]
          },
          {
            "sha256_texto": "0cf1da4480e4839a442e7f4f245b4053bea96d4c1278601a460a41155130b4ac",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md"
            ]
          },
          {
            "sha256_texto": "853103901bef5941c816a9afad528815a4075ab69fbb8e99fd0209c817d38027",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md"
            ]
          },
          {
            "sha256_texto": "04d9004be0954bc987555a3eb44ff382192285651be44ddba15ec8a668a533e2",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md",
              "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
              "fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md"
            ]
          }
        ],
        "exemplos_divergencia": [
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "9c915d3e7075cc48a355a01fa7309851b2bce8075e271108e9d94b58d821917f",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "29eb24f0d073e0f74fa2a4519d59e0f09c15f7fff2a6042edcaec4a7fd98ce6a",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "594ccdf80bf6911bb7fe499209998edf5c4460d42ea891a6756acab3ea93e870",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5878cd75522016f6648a9b9a25b8c910209f36bd2c5fda2269c39db023606b83",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5afd13c22ff9b28ba479dd65a7f0c2b13df98748873d8d9a17919d39332a5842",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          }
        ],
        "decisoes_envolvendo_entidade_migrada": 0,
        "exemplo_RC_T_155": [
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "9c915d3e7075cc48a355a01fa7309851b2bce8075e271108e9d94b58d821917f",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "29eb24f0d073e0f74fa2a4519d59e0f09c15f7fff2a6042edcaec4a7fd98ce6a",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "594ccdf80bf6911bb7fe499209998edf5c4460d42ea891a6756acab3ea93e870",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5878cd75522016f6648a9b9a25b8c910209f36bd2c5fda2269c39db023606b83",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5afd13c22ff9b28ba479dd65a7f0c2b13df98748873d8d9a17919d39332a5842",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "6985cbfbd80100f5110b3318382ef2f99667173b541c7fc9d662faafd00e22da",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b73257f92e0b0b2df61a383d4913fcd93537705db84000dbd4a6f4862bd7b429",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "360e5b95db71d7d664cc0528eebca4d7c0b10cdf45f2c688aabff9c9aac4ffc0",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b4cd37dcd24e1a94b246afa6a66a1ad0d5e27b36a5f4b3d8116395c417dde402",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "79486505475836e28f90803930d4c7d1e0017ecc414b763f611c2c9f85a5c635",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "db19eeb3a5acb1540ec63aba2fe4e32e4243a367d20ba523674012115bd7da40",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          }
        ]
      },
      "contrafactual_todas_as_entidades_com_par_migradas": {
        "decisoes_de_fase": 7964,
        "decisoes_cujo_mantido_declarado_e_fontes_legadas": 0,
        "decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas": 252,
        "grupos_com_algum_sobrevivente_em_fontes_legadas": 30,
        "decisoes_com_mantido_divergente_do_sobrevivente": 598,
        "decisoes_cujo_removido_sobreviveu": 11,
        "exemplos": [
          {
            "entidade": "SRC-BRAIN-ROADMAP",
            "fase": "migrada",
            "sha256_texto": "cb3f91d54eee30e53e35b2b99905f70f169ed549fd78909d3dac2defc9ed8d3b",
            "mantido": "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
            "removido": "fontes-legadas/brain/ROADMAP.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/ROADMAP.md"
            ]
          },
          {
            "entidade": "CCL-LOG-PESQUISA",
            "fase": "migrada",
            "sha256_texto": "3d4220ea427bb21ad90596ae8e5a4e387352818400c23c2879d48ab1cf6ee01d",
            "mantido": "research/linhagens/ccl/CCL-log-pesquisa.md",
            "removido": "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md"
            ]
          },
          {
            "entidade": "CCL-LOG-PESQUISA",
            "fase": "migrada",
            "sha256_texto": "4f3d4d8e22de6258cdaac559147937d2fe24049a6b381c73017cae85140a170c",
            "mantido": "research/linhagens/ccl/CCL-log-pesquisa.md",
            "removido": "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md"
            ]
          },
          {
            "entidade": "CCL-LOG-PESQUISA",
            "fase": "migrada",
            "sha256_texto": "60e5a1d939d6aa23e663eccd6ee147868ac1ef6bd7ccdcbb73c3d963e73c3fc7",
            "mantido": "research/linhagens/ccl/CCL-log-pesquisa.md",
            "removido": "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md"
            ]
          },
          {
            "entidade": "CCL-LOG-PESQUISA",
            "fase": "migrada",
            "sha256_texto": "90939773ccafaff8dc2d80b6d98e4a64493cfda5b69c952ba03d475a521c1a9c",
            "mantido": "research/linhagens/ccl/CCL-log-pesquisa.md",
            "removido": "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md"
            ]
          }
        ]
      }
    },
    "research/tarefas/T-155/bundle/arquivos/research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js": {
      "arquivo_sha256_bytes_brutos": "50b0bbc5ef8f6cda3705d19aaacd8dbbb2c640e8f79971e5ddc1c9f1ff523f56",
      "autoteste_sintetico": {
        "caso1_rc_t_155": {
          "sobreviventes": [
            "a/alheio.md"
          ],
          "esperado": [
            "fontes-legadas/x.md"
          ],
          "passou": false
        },
        "caso2_migrada": {
          "sobreviventes": [
            "a/alheio.md"
          ],
          "esperado": [
            "research/linhagens/x.md"
          ],
          "passou": false
        },
        "caso3_conflito": {
          "sobreviventes": [
            "a/alheio.md"
          ],
          "esperado_variante_adotada": [
            "research/linhagens/e3.md"
          ],
          "nenhum_sobrevivente_em_fontes_legadas_nem_alheio": false,
          "decisoes": [
            {
              "entidade": "E2",
              "fase": "validada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "fontes-legadas/e2.md",
              "removido": "research/linhagens/e2.md"
            },
            {
              "entidade": "E3",
              "fase": "migrada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "research/linhagens/e3.md",
              "removido": "fontes-legadas/e3.md"
            }
          ]
        }
      },
      "declaracao_deduplicarChunks_sha256": "b647d7e732b20c12c99f77ac214062549a5c86febbedb921d2e1aff10cfa72ad",
      "ledger_real": {
        "chunks_antes": 31308,
        "chunks_depois": 21751,
        "grupos_com_duplicata": 7554,
        "decisoes_de_fase": 7964,
        "grupos_com_decisao_de_fase": 7409,
        "grupos_com_decisao_e_mais_de_um_restante": 279,
        "grupos_com_mantido_divergente_do_sobrevivente": 264,
        "decisoes_com_mantido_divergente_do_sobrevivente": 572,
        "grupos_com_decisoes_de_mantidos_distintos": 253,
        "max_mantidos_distintos_num_grupo": 153,
        "soma_sobre_grupos_de_mantidos_distintos_menos_1": 555,
        "decisoes_cujo_mantido_foi_removido_por_outra_decisao": 0,
        "decisoes_cujo_removido_sobreviveu": 0,
        "grupos_com_decisao_cujo_sobrevivente_nao_e_nenhum_lado_autoritativo": 17,
        "decisoes_com_campo_sobrevivente": 0,
        "decisoes_cujo_campo_sobrevivente_nao_sobreviveu": 0,
        "reducao_de_chunks_fracao": 0.30525744218730033,
        "grupos_com_mais_de_um_sobrevivente": 0,
        "exemplos_conflito_entre_decisoes": [
          {
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantidos": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/medida_zero.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md"
            ],
            "sobreviventes": [
              "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/dados/resultado_bound_nicolas.md"
            ]
          },
          {
            "sha256_texto": "d276987bbeefa69472a269f9ef11a25e8f6014e50aed6ddf8c8e336a1b23c97e",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md"
            ]
          },
          {
            "sha256_texto": "0cf1da4480e4839a442e7f4f245b4053bea96d4c1278601a460a41155130b4ac",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md"
            ]
          },
          {
            "sha256_texto": "853103901bef5941c816a9afad528815a4075ab69fbb8e99fd0209c817d38027",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md"
            ]
          },
          {
            "sha256_texto": "04d9004be0954bc987555a3eb44ff382192285651be44ddba15ec8a668a533e2",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md",
              "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
              "fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md"
            ]
          }
        ],
        "exemplos_divergencia": [
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "9c915d3e7075cc48a355a01fa7309851b2bce8075e271108e9d94b58d821917f",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "29eb24f0d073e0f74fa2a4519d59e0f09c15f7fff2a6042edcaec4a7fd98ce6a",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "594ccdf80bf6911bb7fe499209998edf5c4460d42ea891a6756acab3ea93e870",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5878cd75522016f6648a9b9a25b8c910209f36bd2c5fda2269c39db023606b83",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5afd13c22ff9b28ba479dd65a7f0c2b13df98748873d8d9a17919d39332a5842",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          }
        ],
        "decisoes_envolvendo_entidade_migrada": 0,
        "exemplo_RC_T_155": [
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "9c915d3e7075cc48a355a01fa7309851b2bce8075e271108e9d94b58d821917f",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "29eb24f0d073e0f74fa2a4519d59e0f09c15f7fff2a6042edcaec4a7fd98ce6a",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "594ccdf80bf6911bb7fe499209998edf5c4460d42ea891a6756acab3ea93e870",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5878cd75522016f6648a9b9a25b8c910209f36bd2c5fda2269c39db023606b83",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5afd13c22ff9b28ba479dd65a7f0c2b13df98748873d8d9a17919d39332a5842",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "6985cbfbd80100f5110b3318382ef2f99667173b541c7fc9d662faafd00e22da",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b73257f92e0b0b2df61a383d4913fcd93537705db84000dbd4a6f4862bd7b429",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "360e5b95db71d7d664cc0528eebca4d7c0b10cdf45f2c688aabff9c9aac4ffc0",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b4cd37dcd24e1a94b246afa6a66a1ad0d5e27b36a5f4b3d8116395c417dde402",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "79486505475836e28f90803930d4c7d1e0017ecc414b763f611c2c9f85a5c635",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "db19eeb3a5acb1540ec63aba2fe4e32e4243a367d20ba523674012115bd7da40",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md"
            ]
          }
        ]
      },
      "contrafactual_todas_as_entidades_com_par_migradas": {
        "decisoes_de_fase": 7964,
        "decisoes_cujo_mantido_declarado_e_fontes_legadas": 0,
        "decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas": 252,
        "grupos_com_algum_sobrevivente_em_fontes_legadas": 30,
        "decisoes_com_mantido_divergente_do_sobrevivente": 598,
        "decisoes_cujo_removido_sobreviveu": 11,
        "exemplos": [
          {
            "entidade": "SRC-BRAIN-ROADMAP",
            "fase": "migrada",
            "sha256_texto": "cb3f91d54eee30e53e35b2b99905f70f169ed549fd78909d3dac2defc9ed8d3b",
            "mantido": "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
            "removido": "fontes-legadas/brain/ROADMAP.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/ROADMAP.md"
            ]
          },
          {
            "entidade": "CCL-LOG-PESQUISA",
            "fase": "migrada",
            "sha256_texto": "3d4220ea427bb21ad90596ae8e5a4e387352818400c23c2879d48ab1cf6ee01d",
            "mantido": "research/linhagens/ccl/CCL-log-pesquisa.md",
            "removido": "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md"
            ]
          },
          {
            "entidade": "CCL-LOG-PESQUISA",
            "fase": "migrada",
            "sha256_texto": "4f3d4d8e22de6258cdaac559147937d2fe24049a6b381c73017cae85140a170c",
            "mantido": "research/linhagens/ccl/CCL-log-pesquisa.md",
            "removido": "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md"
            ]
          },
          {
            "entidade": "CCL-LOG-PESQUISA",
            "fase": "migrada",
            "sha256_texto": "60e5a1d939d6aa23e663eccd6ee147868ac1ef6bd7ccdcbb73c3d963e73c3fc7",
            "mantido": "research/linhagens/ccl/CCL-log-pesquisa.md",
            "removido": "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md"
            ]
          },
          {
            "entidade": "CCL-LOG-PESQUISA",
            "fase": "migrada",
            "sha256_texto": "90939773ccafaff8dc2d80b6d98e4a64493cfda5b69c952ba03d475a521c1a9c",
            "mantido": "research/linhagens/ccl/CCL-log-pesquisa.md",
            "removido": "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md"
            ]
          }
        ]
      }
    }
  },
  "exemplo_RC_T_155": "PSQ-PREPRINT-SCHOOF-M2"
}

## research/tarefas/T-155/outbox/tabelas/instrumentacao-depois.json

{
  "gerado_por": "research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js",
  "rotulo": "depois-do-conserto-variante-a-adotada",
  "gerado_em": "2026-10-06T02:28:59.278Z",
  "git_head": "f94518939caff13e9a98db6975f7e2f543d78cf9",
  "corpus_e_vivo": "o repositorio muda entre corridas; os numeros valem para o git_head e o instante acima.",
  "propriedade_md_sha256": "c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e",
  "entidades_por_fase": {
    "preparada": 261,
    "validada": 374
  },
  "arquivos_lidos": 2732,
  "chunks_brutos": 31308,
  "copias_com_declaracao_byte_identica": true,
  "por_copia": {
    "research/tarefas/T-155/outbox/codigo/indexar-corpus.js": {
      "arquivo_sha256_bytes_brutos": "1c8f7500812ac2d3e2acb81086891f9ce91ce6afc04a33dc1e5a9fc9728b407b",
      "autoteste_sintetico": {
        "caso1_rc_t_155": {
          "sobreviventes": [
            "fontes-legadas/x.md"
          ],
          "esperado": [
            "fontes-legadas/x.md"
          ],
          "passou": true
        },
        "caso2_migrada": {
          "sobreviventes": [
            "research/linhagens/x.md"
          ],
          "esperado": [
            "research/linhagens/x.md"
          ],
          "passou": true
        },
        "caso3_conflito": {
          "sobreviventes": [
            "research/linhagens/e3.md"
          ],
          "esperado_variante_adotada": [
            "research/linhagens/e3.md"
          ],
          "nenhum_sobrevivente_em_fontes_legadas_nem_alheio": true,
          "decisoes": [
            {
              "entidade": "E2",
              "fase": "validada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "fontes-legadas/e2.md",
              "removido": "research/linhagens/e2.md",
              "sobrevivente": "research/linhagens/e3.md"
            },
            {
              "entidade": "E3",
              "fase": "migrada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "research/linhagens/e3.md",
              "removido": "fontes-legadas/e3.md",
              "sobrevivente": "research/linhagens/e3.md"
            }
          ]
        }
      },
      "declaracao_deduplicarChunks_sha256": "8bab1225a856756cb01a07983b9a815ea3a183639b68a0044f5a5ce9e15da586",
      "ledger_real": {
        "chunks_antes": 31308,
        "chunks_depois": 21751,
        "grupos_com_duplicata": 7554,
        "decisoes_de_fase": 7964,
        "grupos_com_decisao_de_fase": 7409,
        "grupos_com_decisao_e_mais_de_um_restante": 279,
        "grupos_com_mantido_divergente_do_sobrevivente": 253,
        "decisoes_com_mantido_divergente_do_sobrevivente": 555,
        "grupos_com_decisoes_de_mantidos_distintos": 253,
        "max_mantidos_distintos_num_grupo": 153,
        "soma_sobre_grupos_de_mantidos_distintos_menos_1": 555,
        "decisoes_cujo_mantido_foi_removido_por_outra_decisao": 0,
        "decisoes_cujo_removido_sobreviveu": 0,
        "grupos_com_decisao_cujo_sobrevivente_nao_e_nenhum_lado_autoritativo": 0,
        "decisoes_com_campo_sobrevivente": 7964,
        "decisoes_cujo_campo_sobrevivente_nao_sobreviveu": 0,
        "reducao_de_chunks_fracao": 0.30525744218730033,
        "grupos_com_mais_de_um_sobrevivente": 0,
        "exemplos_conflito_entre_decisoes": [
          {
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantidos": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/medida_zero.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "sha256_texto": "d276987bbeefa69472a269f9ef11a25e8f6014e50aed6ddf8c8e336a1b23c97e",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md"
            ]
          },
          {
            "sha256_texto": "0cf1da4480e4839a442e7f4f245b4053bea96d4c1278601a460a41155130b4ac",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md"
            ]
          },
          {
            "sha256_texto": "853103901bef5941c816a9afad528815a4075ab69fbb8e99fd0209c817d38027",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md"
            ]
          },
          {
            "sha256_texto": "04d9004be0954bc987555a3eb44ff382192285651be44ddba15ec8a668a533e2",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md",
              "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
              "fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md"
            ]
          }
        ],
        "exemplos_divergencia": [
          {
            "entidade": "CCL-ONDE-ESTA-O-PADRAO",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md",
            "removido": "research/linhagens/ccl/CCL-onde-esta-o-padrao.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "entidade": "CCL-RESULTADO-100K-ZEROS",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md",
            "removido": "research/linhagens/ccl/CCL-resultado-100k-zeros.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "entidade": "CCL-RESULTADO-F1-F2-HISTOGRAMA2D",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md",
            "removido": "research/linhagens/ccl/CCL-resultado-f1-f2-histograma2d.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "entidade": "CCL-RESULTADO-F4F7-MULTIPLICATIVO-MESOSCALA",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md",
            "removido": "research/linhagens/ccl/CCL-resultado-f4f7-multiplicativo-mesoscala.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "entidade": "CCL-RESULTADO-F5-CONTROLE-CIRCULARIDADE",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md",
            "removido": "research/linhagens/ccl/CCL-resultado-f5-controle-circularidade.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          }
        ],
        "decisoes_envolvendo_entidade_migrada": 0,
        "exemplo_RC_T_155": [
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "9c915d3e7075cc48a355a01fa7309851b2bce8075e271108e9d94b58d821917f",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "29eb24f0d073e0f74fa2a4519d59e0f09c15f7fff2a6042edcaec4a7fd98ce6a",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "594ccdf80bf6911bb7fe499209998edf5c4460d42ea891a6756acab3ea93e870",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5878cd75522016f6648a9b9a25b8c910209f36bd2c5fda2269c39db023606b83",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5afd13c22ff9b28ba479dd65a7f0c2b13df98748873d8d9a17919d39332a5842",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "6985cbfbd80100f5110b3318382ef2f99667173b541c7fc9d662faafd00e22da",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b73257f92e0b0b2df61a383d4913fcd93537705db84000dbd4a6f4862bd7b429",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "360e5b95db71d7d664cc0528eebca4d7c0b10cdf45f2c688aabff9c9aac4ffc0",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b4cd37dcd24e1a94b246afa6a66a1ad0d5e27b36a5f4b3d8116395c417dde402",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "79486505475836e28f90803930d4c7d1e0017ecc414b763f611c2c9f85a5c635",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "db19eeb3a5acb1540ec63aba2fe4e32e4243a367d20ba523674012115bd7da40",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          }
        ]
      },
      "contrafactual_todas_as_entidades_com_par_migradas": {
        "decisoes_de_fase": 7964,
        "decisoes_cujo_mantido_declarado_e_fontes_legadas": 0,
        "decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas": 0,
        "grupos_com_algum_sobrevivente_em_fontes_legadas": 0,
        "decisoes_com_mantido_divergente_do_sobrevivente": 555,
        "decisoes_cujo_removido_sobreviveu": 0,
        "exemplos": []
      }
    },
    "research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js": {
      "arquivo_sha256_bytes_brutos": "890f1ffaefd0342fb90e4b112182c0c91fceb1ee6a8abfe7d9ee3e519ee17bb4",
      "autoteste_sintetico": {
        "caso1_rc_t_155": {
          "sobreviventes": [
            "fontes-legadas/x.md"
          ],
          "esperado": [
            "fontes-legadas/x.md"
          ],
          "passou": true
        },
        "caso2_migrada": {
          "sobreviventes": [
            "research/linhagens/x.md"
          ],
          "esperado": [
            "research/linhagens/x.md"
          ],
          "passou": true
        },
        "caso3_conflito": {
          "sobreviventes": [
            "research/linhagens/e3.md"
          ],
          "esperado_variante_adotada": [
            "research/linhagens/e3.md"
          ],
          "nenhum_sobrevivente_em_fontes_legadas_nem_alheio": true,
          "decisoes": [
            {
              "entidade": "E2",
              "fase": "validada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "fontes-legadas/e2.md",
              "removido": "research/linhagens/e2.md",
              "sobrevivente": "research/linhagens/e3.md"
            },
            {
              "entidade": "E3",
              "fase": "migrada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "research/linhagens/e3.md",
              "removido": "fontes-legadas/e3.md",
              "sobrevivente": "research/linhagens/e3.md"
            }
          ]
        }
      },
      "declaracao_deduplicarChunks_sha256": "8bab1225a856756cb01a07983b9a815ea3a183639b68a0044f5a5ce9e15da586",
      "ledger_real": {
        "chunks_antes": 31308,
        "chunks_depois": 21751,
        "grupos_com_duplicata": 7554,
        "decisoes_de_fase": 7964,
        "grupos_com_decisao_de_fase": 7409,
        "grupos_com_decisao_e_mais_de_um_restante": 279,
        "grupos_com_mantido_divergente_do_sobrevivente": 253,
        "decisoes_com_mantido_divergente_do_sobrevivente": 555,
        "grupos_com_decisoes_de_mantidos_distintos": 253,
        "max_mantidos_distintos_num_grupo": 153,
        "soma_sobre_grupos_de_mantidos_distintos_menos_1": 555,
        "decisoes_cujo_mantido_foi_removido_por_outra_decisao": 0,
        "decisoes_cujo_removido_sobreviveu": 0,
        "grupos_com_decisao_cujo_sobrevivente_nao_e_nenhum_lado_autoritativo": 0,
        "decisoes_com_campo_sobrevivente": 7964,
        "decisoes_cujo_campo_sobrevivente_nao_sobreviveu": 0,
        "reducao_de_chunks_fracao": 0.30525744218730033,
        "grupos_com_mais_de_um_sobrevivente": 0,
        "exemplos_conflito_entre_decisoes": [
          {
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantidos": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/medida_zero.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "sha256_texto": "d276987bbeefa69472a269f9ef11a25e8f6014e50aed6ddf8c8e336a1b23c97e",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md"
            ]
          },
          {
            "sha256_texto": "0cf1da4480e4839a442e7f4f245b4053bea96d4c1278601a460a41155130b4ac",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md"
            ]
          },
          {
            "sha256_texto": "853103901bef5941c816a9afad528815a4075ab69fbb8e99fd0209c817d38027",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md"
            ]
          },
          {
            "sha256_texto": "04d9004be0954bc987555a3eb44ff382192285651be44ddba15ec8a668a533e2",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md",
              "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
              "fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md"
            ]
          }
        ],
        "exemplos_divergencia": [
          {
            "entidade": "CCL-ONDE-ESTA-O-PADRAO",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md",
            "removido": "research/linhagens/ccl/CCL-onde-esta-o-padrao.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "entidade": "CCL-RESULTADO-100K-ZEROS",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md",
            "removido": "research/linhagens/ccl/CCL-resultado-100k-zeros.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "entidade": "CCL-RESULTADO-F1-F2-HISTOGRAMA2D",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md",
            "removido": "research/linhagens/ccl/CCL-resultado-f1-f2-histograma2d.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "entidade": "CCL-RESULTADO-F4F7-MULTIPLICATIVO-MESOSCALA",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md",
            "removido": "research/linhagens/ccl/CCL-resultado-f4f7-multiplicativo-mesoscala.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          },
          {
            "entidade": "CCL-RESULTADO-F5-CONTROLE-CIRCULARIDADE",
            "fase": "validada",
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantido": "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md",
            "removido": "research/linhagens/ccl/CCL-resultado-f5-controle-circularidade.md",
            "sobrevivente": "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md"
            ]
          }
        ],
        "decisoes_envolvendo_entidade_migrada": 0,
        "exemplo_RC_T_155": [
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "9c915d3e7075cc48a355a01fa7309851b2bce8075e271108e9d94b58d821917f",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "29eb24f0d073e0f74fa2a4519d59e0f09c15f7fff2a6042edcaec4a7fd98ce6a",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "594ccdf80bf6911bb7fe499209998edf5c4460d42ea891a6756acab3ea93e870",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5878cd75522016f6648a9b9a25b8c910209f36bd2c5fda2269c39db023606b83",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5afd13c22ff9b28ba479dd65a7f0c2b13df98748873d8d9a17919d39332a5842",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "6985cbfbd80100f5110b3318382ef2f99667173b541c7fc9d662faafd00e22da",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b73257f92e0b0b2df61a383d4913fcd93537705db84000dbd4a6f4862bd7b429",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "360e5b95db71d7d664cc0528eebca4d7c0b10cdf45f2c688aabff9c9aac4ffc0",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b4cd37dcd24e1a94b246afa6a66a1ad0d5e27b36a5f4b3d8116395c417dde402",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "79486505475836e28f90803930d4c7d1e0017ecc414b763f611c2c9f85a5c635",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "db19eeb3a5acb1540ec63aba2fe4e32e4243a367d20ba523674012115bd7da40",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobrevivente": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          }
        ]
      },
      "contrafactual_todas_as_entidades_com_par_migradas": {
        "decisoes_de_fase": 7964,
        "decisoes_cujo_mantido_declarado_e_fontes_legadas": 0,
        "decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas": 0,
        "grupos_com_algum_sobrevivente_em_fontes_legadas": 0,
        "decisoes_com_mantido_divergente_do_sobrevivente": 555,
        "decisoes_cujo_removido_sobreviveu": 0,
        "exemplos": []
      }
    }
  },
  "exemplo_RC_T_155": "PSQ-PREPRINT-SCHOOF-M2"
}

## research/tarefas/T-155/outbox/tabelas/instrumentacao-variante-b.json

{
  "gerado_por": "research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js",
  "rotulo": "variante-b-nao-adotada",
  "gerado_em": "2026-10-06T02:29:01.214Z",
  "git_head": "f94518939caff13e9a98db6975f7e2f543d78cf9",
  "corpus_e_vivo": "o repositorio muda entre corridas; os numeros valem para o git_head e o instante acima.",
  "propriedade_md_sha256": "c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e",
  "entidades_por_fase": {
    "preparada": 261,
    "validada": 374
  },
  "arquivos_lidos": 2732,
  "chunks_brutos": 31308,
  "copias_com_declaracao_byte_identica": true,
  "por_copia": {
    "research/tarefas/T-155/outbox/codigo/variante-b-todos-autoritativos.js": {
      "arquivo_sha256_bytes_brutos": "a99089a881dfbfda324acce2242c432cc4c6f442dca357920275de7265493e1d",
      "autoteste_sintetico": {
        "caso1_rc_t_155": {
          "sobreviventes": [
            "fontes-legadas/x.md"
          ],
          "esperado": [
            "fontes-legadas/x.md"
          ],
          "passou": true
        },
        "caso2_migrada": {
          "sobreviventes": [
            "research/linhagens/x.md"
          ],
          "esperado": [
            "research/linhagens/x.md"
          ],
          "passou": true
        },
        "caso3_conflito": {
          "sobreviventes": [
            "fontes-legadas/e2.md",
            "research/linhagens/e3.md"
          ],
          "esperado_variante_adotada": [
            "research/linhagens/e3.md"
          ],
          "nenhum_sobrevivente_em_fontes_legadas_nem_alheio": false,
          "decisoes": [
            {
              "entidade": "E2",
              "fase": "validada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "fontes-legadas/e2.md",
              "removido": "research/linhagens/e2.md"
            },
            {
              "entidade": "E3",
              "fase": "migrada",
              "sha256_texto": "a25513c7e0f6eaa80a3337ee18081b9e2ed09e00af8531c8f7bb2542764027e7",
              "mantido": "research/linhagens/e3.md",
              "removido": "fontes-legadas/e3.md"
            }
          ]
        }
      },
      "declaracao_deduplicarChunks_sha256": "e6264853dea5e559b6278c61961986176f9a613941c645f7a60c7be25943aa18",
      "ledger_real": {
        "chunks_antes": 31308,
        "chunks_depois": 22306,
        "grupos_com_duplicata": 7554,
        "decisoes_de_fase": 7964,
        "grupos_com_decisao_de_fase": 7409,
        "grupos_com_decisao_e_mais_de_um_restante": 279,
        "grupos_com_mantido_divergente_do_sobrevivente": 0,
        "decisoes_com_mantido_divergente_do_sobrevivente": 0,
        "grupos_com_decisoes_de_mantidos_distintos": 253,
        "max_mantidos_distintos_num_grupo": 153,
        "soma_sobre_grupos_de_mantidos_distintos_menos_1": 555,
        "decisoes_cujo_mantido_foi_removido_por_outra_decisao": 0,
        "decisoes_cujo_removido_sobreviveu": 0,
        "grupos_com_decisao_cujo_sobrevivente_nao_e_nenhum_lado_autoritativo": 0,
        "decisoes_com_campo_sobrevivente": 0,
        "decisoes_cujo_campo_sobrevivente_nao_sobreviveu": 0,
        "reducao_de_chunks_fracao": 0.28753034368212593,
        "grupos_com_mais_de_um_sobrevivente": 253,
        "exemplos_conflito_entre_decisoes": [
          {
            "sha256_texto": "9a4e1774c82adb10243600d20da3dc30b41c9b83f16a96f9d320a13819494fed",
            "mantidos": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/medida_zero.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/medida_zero.md",
              "fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md",
              "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md"
            ]
          },
          {
            "sha256_texto": "d276987bbeefa69472a269f9ef11a25e8f6014e50aed6ddf8c8e336a1b23c97e",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md"
            ]
          },
          {
            "sha256_texto": "0cf1da4480e4839a442e7f4f245b4053bea96d4c1278601a460a41155130b4ac",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md"
            ]
          },
          {
            "sha256_texto": "853103901bef5941c816a9afad528815a4075ab69fbb8e99fd0209c817d38027",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md"
            ]
          },
          {
            "sha256_texto": "04d9004be0954bc987555a3eb44ff382192285651be44ddba15ec8a668a533e2",
            "mantidos": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md",
              "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
              "fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md"
            ],
            "sobreviventes": [
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md",
              "fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md",
              "fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md",
              "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
              "fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md",
              "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md",
              "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md"
            ]
          }
        ],
        "exemplos_divergencia": [],
        "decisoes_envolvendo_entidade_migrada": 0,
        "exemplo_RC_T_155": [
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "9c915d3e7075cc48a355a01fa7309851b2bce8075e271108e9d94b58d821917f",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "29eb24f0d073e0f74fa2a4519d59e0f09c15f7fff2a6042edcaec4a7fd98ce6a",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "594ccdf80bf6911bb7fe499209998edf5c4460d42ea891a6756acab3ea93e870",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5878cd75522016f6648a9b9a25b8c910209f36bd2c5fda2269c39db023606b83",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "5afd13c22ff9b28ba479dd65a7f0c2b13df98748873d8d9a17919d39332a5842",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "6985cbfbd80100f5110b3318382ef2f99667173b541c7fc9d662faafd00e22da",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b73257f92e0b0b2df61a383d4913fcd93537705db84000dbd4a6f4862bd7b429",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "360e5b95db71d7d664cc0528eebca4d7c0b10cdf45f2c688aabff9c9aac4ffc0",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "b4cd37dcd24e1a94b246afa6a66a1ad0d5e27b36a5f4b3d8116395c417dde402",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "79486505475836e28f90803930d4c7d1e0017ecc414b763f611c2c9f85a5c635",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          },
          {
            "entidade": "PSQ-PREPRINT-SCHOOF-M2",
            "fase": "validada",
            "sha256_texto": "db19eeb3a5acb1540ec63aba2fe4e32e4243a367d20ba523674012115bd7da40",
            "mantido": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md",
            "removido": "research/linhagens/psq/PSQ-preprint-schoof-m2.md",
            "sobreviventes_reais": [
              "fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md"
            ]
          }
        ]
      },
      "contrafactual_todas_as_entidades_com_par_migradas": {
        "decisoes_de_fase": 7964,
        "decisoes_cujo_mantido_declarado_e_fontes_legadas": 0,
        "decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas": 0,
        "grupos_com_algum_sobrevivente_em_fontes_legadas": 0,
        "decisoes_com_mantido_divergente_do_sobrevivente": 0,
        "decisoes_cujo_removido_sobreviveu": 0,
        "exemplos": []
      }
    }
  },
  "exemplo_RC_T_155": "PSQ-PREPRINT-SCHOOF-M2"
}
