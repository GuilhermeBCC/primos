---
id: bundle:98424fa3-3f61-4c59-a383-e8bc124e4825:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:98424fa3-3f61-4c59-a383-e8bc124e4825
---

# Contexto — T-078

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

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-09-08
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
- durante o piloto de frente cientifica (`DEC-008`, dono, 2026-09-08), pode ser servido so
  depois da etapa elegivel da frente admitida; quando servido, drena ate o zero do mesmo jeito;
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

## research/tarefas/T-053/tarefa.md

---
id: T-053
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-053
estado_operacional: concluida
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: nenhuma orbita fechar nos quatro primos, ou toda orbita que fecha ter vetor de coeficientes identicamente zero (o mesmo colapso que matou os 11 candidatos de graus/caudas em T-050) — negativo limpo que encerra a linha vertical de S1.
criado_em: 2026-08-16T15:06:36.122Z
atualizado_em: 2026-08-26T23:37:13.155Z
---

# T-053 — orbitas de D4 sob o estabilizador dos 14 fatores, o pivo que S1-311 declara

## Objetivo

as orbitas de `D4` sob o grupo que permuta os 14 fatores de `c4(Gamma_e)` produzem, no gate completo em `p=61,73,89,97`, algum candidato que fecha e sobrevive ao nulo de emparelhamento e ao teste anti-R-13.

## Instrucoes

Proposta pelo executor de T-050, confirmada por agente-1. Motivo declarado: `S1-311` diz textualmente "se falhar ou colapsar para identidade, pivotar para orbitas". T-050 mediu as duas condicoes de uma vez: 464 candidatos, 11 fecham nos quatro primos, e os 11 sao identidade formal que nem depende de `p`. O pivo esta autorizado pela propria fila e nao foi executado em T-050 porque orbitas nao eram daquela tarefa. Entrada ja disponivel: a decomposicao por estratos so usa `(zeros, negs)`, que e um invariante grosseiro demais — orbitas separam quadruplas que os estratos agregam, e o enumerador parametrizado de T-050 (`outbox/codigo/reenumera_counts_controle.cpp`) ja percorre `D4` para sete primos em 12,8 s. CRITERIO DE MORTE: nenhuma orbita fechar nos quatro primos, ou toda orbita que fecha ter vetor de coeficientes identicamente zero (o mesmo colapso que matou os 11 candidatos de graus/caudas em T-050) — negativo limpo que encerra a linha vertical de S1. NAO promover claim e nao escrever em obsidian/.

## research/tarefas/T-053/outbox/resultado.md

---
id: T-053-resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-053
papel: agente-cientifico
prefixo: STV
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# T-053 — S1-311, clausula final: orbitas de D4 sob `G = S4 x C2`

## 0. Estado de execucao

- **execucao: `passou`.** Nenhuma das duas metades do criterio de morte disparou, e o
  criterio de sucesso **como esta pre-registrado** — *"nao e identidade formal em `Z[p]`"* —
  e satisfeito por **36** candidatos. As duas leituras do controle decisivo discordam sobre
  esses 36, mas nao sao co-iguais: a formula pre-registrada nomeia o anel, e por isso vincula
  a leitura de §7.2; §7.1 e uma operacionalizacao dela que a **propria entrega mede
  invalida** (36 falsos positivos). O veredito sob a outra leitura tambem esta emitido em §8,
  e a divergencia de montagem segue registrada em `OP-236`. Detalhe em §8. **`passou`
  significa apenas que a execucao satisfez o criterio pre-registrado** (papel §8): nao e
  hipotese provada nem claim confirmado, e §7.5 continua valendo integralmente.
- **rigor alcancado:** R2 (computacional local, reprodutivel, ground truth conferido contra
  tabela congelada antes de qualquer resultado, dois controles pre-registrados medidos,
  incluindo o **poder** do nulo que `RC-T-050` achado 1 cobra).
- **metade formal do criterio de morte:** **nao** disparou. Todos os artefatos do gate
  reproduziram; nada foi devolvido; o bundle bastou.

Isto **nao** e claim promovido nem classificacao. Quem julga merito e o `revisor-critico`;
quem integra e o `revisor-integrador`.

## 1. Hipotese pre-registrada

Escrita antes de qualquer medicao, em `outbox/hipotese-pre-registrada.md`
(sha256 dos primeiros 16 hex: `72e927dc855dbec8`).

- **Hipotese:** se a camada vertical de `c4(Gamma_e)` deixa residuo aritmetico numa resolucao
  mais fina que os estratos `(zeros, negs)`, entao alguma orbita `O` sob `G = S4 x C2` tem
  `T_O(p) ≡ 0 mod (p-5)` nos quatro primos **e** nao e identidade formal.
- **Criterio de sucesso:** `>=1` candidato fecha nos quatro primos **e** nao e identidade
  formal **e** o nulo de emparelhamento tem poder medido `> 0` e o candidato fecha com
  frequencia baixa sob ele.
- **Criterio de morte (verbatim de `tarefa.md`):** nenhuma orbita fechar nos quatro primos,
  **ou** toda orbita que fecha ter vetor de coeficientes identicamente zero.

Duas **predicoes estruturais** foram registradas junto, para que a conferencia fosse
falseavel e nao retrospectiva. Ambas se confirmaram:

| predicao | medicao | fonte |
|---|---|---|
| `zeros = 0` em todo `D4`; histograma vive em `{-1,+1}^14`, `<= 16384` padroes | confirmada: `estratos_negs_ocupados` = 15 em `p=97`, e a coluna `zeros` bate 0 nas 15 linhas congeladas | `outbox/tabelas/saida_gate_orbitas_s1_311.txt` |
| `W_S` constante em cada orbita, logo `T_O = |O| · W_rep` | confirmada: 114.688 pares (orbita, primo) conferidos, **0 violacoes**, desvio maximo 0 | idem, secao `[PREDICAO_2_W_CONSTANTE_NA_ORBITA]` |

A segunda predicao tem consequencia que importa para ler o resto: a orbita nao produz um
objeto novo alem da soma de caracteres individual — ela a **pesa** por `|O|`. Sob `G`, nao
existe refinamento mais fino de `e_d` do que este.

## 2. Rota do enumerador (criterio de aceitacao 7 / conflito 1 / `OP-174`)

O enumerador parametrizado de `T-050` nao esta no bundle. Reescrevi a partir do ancestral
congelado `arquivos/legacy/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp`,
em `outbox/codigo/enumera_padroes_sinais.cpp`. Duas mudancas, exatamente as que as Instrucoes
preveem, e nada mais:

1. **`p` parametrizado:** `std::array<int, 97> chi` → `std::vector<int> chi(p)`, `p` vem de
   `argv`. `all_factors()`, `factor_value()`, `mod_norm()` e a construcao de `chi` estao
   verbatim do ancestral;
2. **acumulador trocado:** `count[zeros][negs]` → histograma sobre o **padrao de sinal**
   (mascara de 14 bits, bit `i` = 1 sse `chi(fator_i) = -1`).

A mudanca 2 e mais forte do que "agregar por orbita", e de proposito: o padrao de sinal e
estritamente mais fino que `(zeros, negs)` **e** que a orbita, entao os dois se recuperam
dele sem reenumerar `D4`. Como `zeros = 0` sempre (predicao 1), ha no maximo `2^14 = 16384`
padroes, e a soma sobre orbita sai de `T_O = Σ_{S∈O} W_S` com `W = ` transformada de
Walsh-Hadamard do histograma — `14 × 16384` operacoes por primo em vez de reenumerar.

**A perda medida foi a que as Instrucoes anteciparam** ("poucas linhas"), e nao maior:
confirmo, e nao ha achado aqui. Custo total, medido por `time` sobre o laco unico que gera os
20 histogramas do zero: **34,529 s** de parede para `p = 13` a `p = 197`, somando
**6.361.735.296** quadruplas de `D4` (`Σ_p (p-2)(p-3)(p-4)(p-5)` sobre os 20 primos).
Ambiente: `g++ -O2 -march=native`, MinGW-W64 x86_64-ucrt-posix-seh 15.2.0, Windows 11,
execucao de um nucleo (sem threads).

## 3. Ground truth — conferido antes de qualquer interpretacao (papel §3)

Nenhum numero abaixo foi lido antes destas conferencias passarem. Todas saem no **output**
dos proprios programas, nao em teste separado.

| conferencia | quantidade | divergencias | fonte |
|---|--:|--:|---|
| sha256 das fontes congeladas do bundle contra `prova-contexto.md` | 65 | **0** | conferido no aceite |
| celulas de `granular_p97_estratos_sinais.csv` recomputadas pelo enumerador novo | 120 | **0** | `enumera_padroes_sinais.exe 97 ... <csv congelado>` |
| valores-resumo do `.txt` congelado de `p=97` (`grau7_res=68`, `grau8_res=48`, `grau7_plus_8_res=24`, `todos_graus_positivos_res=8`, `produto_formula_res=8`) | 5 | **0** | idem |
| celulas das 3 tabelas de estratos congeladas (61/73/89/97), 57 linhas | 228 | **0** | `gate_orbitas_s1_311.js` |
| linhas do gate congelado `mapa_estratos_nao_globais_s1_309.csv` reproduzidas | 29 | **0** | idem |
| `91` pares → 7 classes `Q1..Q7` nos tamanhos que o modulo congelado declara | 7 | **0** | idem |
| `|D4| = (p-2)(p-3)(p-4)(p-5)` nos 20 primos (`d4_count` = `expected_d4`, `d4_ok`) | 20 | **0** | enumerador |
| `chi` de Legendre: `Σ chi = 0`, imagem em `{-1,0,1}`, `chi(-1) = +1` | 20 primos | **0** | enumerador |
| mascaras reconferidas pela rota verbatim (`factor_value` + `chi`) contra a rota rapida | 193/primo | **0** | enumerador |

**Correcao de fonte, exigida pela devolucao formal do evento `000016` e medida por mim antes
de escrever.** A linha do `|D4|` atribuia a conferencia dos 20 primos a
`gate_orbitas_s1_311.js`, pela cadeia de `idem` que comeca na linha das tabelas de estratos.
A atribuicao estava **errada**: aquele script imprime `|D4|=` em **7** primos
(`TODOS = GATE_PRIMES + FORA_DO_GATE = 61, 73, 89, 97, 101, 109, 113`, linhas 21-23 e 152-160),
e `tabelas/saida_gate_orbitas_s1_311.txt` tem exatamente **7** linhas `|D4|=`. A fonte certa e
o **enumerador**, que imprime `d4_count`, `expected_d4` e `d4_ok` para cada `p` que recebe
(`enumera_padroes_sinais.cpp` linhas 171 e 179) e que rodou nos 20 primos de `p=13` a `p=197`
(§2). Reconferi regenerando `p=13` com o `.exe` congelado da outbox: `d4_count=7920`,
`expected_d4=7920`, `d4_ok=True`, `status_ground_truth: PASSOU`, e
`tabelas/hist_sinais_p13.csv` saiu com o mesmo `sha256`
(`d55c354c968f1f5c60f82bf6b95f1e05101ac34c58180bb8e7ca4051795e2643`). **O denominador 20 esta
certo e o preambulo desta secao continua valendo**: a conferencia sai no output do programa.
A mesma conferencia existe ainda como `throw` silencioso em `modelo_p_u_blind.js` linhas
110-111 (`AJUSTE` de 16 + `CEGOS` de 4 = 20) e em `polinomialidade_anti_r13.js` linhas
104-105 (16 primos), mas essas sao redundantes e **fora** do output, e por isso nao sao a
fonte que a tabela cita.

`grupo_ordem = 48`, `orbita_respeita_classe = true`: a acao `transform_factor(f, perm,
swap_anchor)` que reconstrui em JS reproduz a particao congelada dos 91 pares em
`{Q1:4, Q2:12, Q3:12, Q4:24, Q5:24, Q6:12, Q7:3}`.

**Conferencia independente do item 3 da montagem.** `N_all_positive(p)` medido pela minha
enumeracao: `0, 0, 0, 1680, 0, 1680, 2520` para `p = 61, 73, 89, 97, 101, 109, 113` —
identico ao que `OP-115` congela. A montagem esta certa neste item.

## 4. Multiplicidade — o denominador, antes de qualquer fechamento (criterio 4)

| quantidade | valor |
|---|--:|
| subconjuntos dos 14 fatores | 16.384 |
| orbitas sob `G` (incluindo o conjunto vazio) | 572 |
| **orbitas ao gate, graus `d = 1..14`** | **571** |
| candidatos de nivel 2 (5 agrupamentos pre-registrados sobre o rotulo de grau da orbita) | 27 |
| **total de candidatos ao gate** | **598** |
| fecham nos quatro primos (nivel 1) | 256 |
| fecham nos quatro primos (nivel 2) | 4 |
| **total de fechamentos** | **260** |

Orbitas por grau, e quantas fecham:

| grau | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| orbitas | 2 | 7 | 18 | 40 | 68 | 96 | 108 | 96 | 68 | 40 | 18 | 7 | 2 | 1 |
| fecham | 2 | 7 | 18 | 40 | 49 | 73 | 30 | 28 | 4 | 3 | 1 | 1 | 0 | 0 |

**Leitura da multiplicidade, e ela e o contrario da de `T-050`.** `T-050` levou 464
candidatos e teve 11 fechamentos (~2,4 %). Aqui sao 260 fechamentos em 598 candidatos —
**43,5 %**. Uma taxa dessa ordem nao e "candidato raro sobrevivendo ao acaso": e sinal de que
o gate esta medindo uma propriedade que quase metade da familia tem. §7 mede qual.

Tabela por candidato: `outbox/tabelas/gate_orbitas_s1_311.csv` (571 linhas) e
`outbox/tabelas/gate_agrupamentos_orbitas_s1_311.csv` (27 linhas).

## 5. `primos_presentes` em toda linha (criterio 5 / conflito 2 / `OP-116`)

Toda linha das duas tabelas traz `primos_presentes` e `status_incompleto`. Medicao:
**`primos_presentes = 4` em 598 de 598 linhas; `INCOMPLETO` em 0; linhas `INCOMPLETO`
contadas como fechamento: 0.**

**A familia de orbitas nao herda o defeito de `OP-116`, e a razao e estrutural, nao sorte.**
`T_O(p) = Σ_{x ∈ D4(p)} Σ_{S∈O} Π_{f∈S} chi(f(x))` e uma soma sobre **todo** `D4`, que e
nao-vazio em todo primo do gate. Nao existe "orbita ausente num primo" do jeito que existe
"estrato ausente num primo". A previsao da montagem — "sob orbitas o risco e maior, nao
menor" — **nao se confirmou**, e registro isso como o achado que e: o risco previsto vinha de
orbitas produzirem grupos de suporte estreito, mas o suporte de um candidato de orbita e o
`D4` inteiro, nao um estrato. Isto **nao** desfaz `OP-116`, que segue valendo para a familia
de estratos de `T-050`.

## 6. Controle 1 — nulo de emparelhamento, com o **poder medido** (criterio 6)

`RC-T-050` achado 1 mediu que este nulo teve poder **exatamente zero** em `T-050` (`57/57`
counts divisiveis por 4). Nao herdei nem assumi nenhum dos dois lados: medi para a minha
familia. O analogo para orbitas e permutar o histograma entre os 16.384 padroes de sinal
dentro de cada primo — preserva `|D4|` e a marginal do padrao.

| metrica | valor |
|---|---|
| permutacoes `M` | 200 (piso do papel: 20) |
| fechamentos por permutacao | ⟨·⟩ = **0,010** ± 0,099, min **0**, max **1** |
| observado real | **260** |
| candidatos que fecham em `200/200` permutacoes | **0** de 260 |
| **poder do nulo, por candidato que fechou** | **1,000** para os 260 (cada um fecha em `0/200`) |
| percentil extremo resolvivel | `1 − 1/200` = p99,5 |

**Aqui o nulo e um controle de verdade, ao contrario de `T-050`** — e a diferenca tem
mecanismo: em `T-050` os candidatos que fechavam tinham coeficiente identicamente zero, e
embaralhar `count` nao mexia neles; aqui o fechamento depende da estrutura geometrica de
`D4`, que a permutacao destroi.

**E, mesmo assim, ele nao decide a pergunta desta tarefa.** O nulo separa "estrutura" de
"acaso". Nao separa **estrutura aritmetica** de **identidade formal** — uma identidade formal
tambem e destruida pela permutacao e tambem daria poder 1,000. As Instrucoes ja diziam qual e
o controle decisivo, e e o proximo.

## 7. Controle 2 (decisivo) — anti-`R-13`, e ele **explica o gate inteiro**

### 7.1 Leitura literal do criterio pre-registrado

Instrucoes, controles, item 2, verbatim: *"Avalie o candidato como expressao em `p` **fora**
do gate: em primos `p = 1 mod 4` nao usados no gate (`101, 109, 113`) [...]. Se a igualdade
persistir ali, o candidato e identidade formal em `Z[p]`."*

Medicao: **os 260 fechamentos persistem em `101, 109, 113`.** Nenhum e refutado.
Ampliei para 16 primos `≡ 1 mod 4` (`13` a `157`): **os 260 fecham em 16/16.**

Pela letra deste criterio, **260 de 260 sao identidade formal** e a linha morre aqui.

### 7.2 Leitura verbatim de `R-13`, que e mais estrita e discorda

`RETRACTIONS.md` linha 21 define o modo de falha: *"sao polinomios puros em `p` → identidade
formal em `Z[p]` (vale composto/negativo/zero), sem conteudo aritmetico"*. O marcador nao e
"persiste noutros primos" — e **ser polinomio em `p`**, o que se testa e vale onde a
aritmetica nem existe.

Implementei esse teste em aritmetica exata (`BigInt` racional, sem ajuste numerico):
ajuste de polinomio em 5 primos, **predicao fora da amostra em 11**. Ground truth do proprio
testador: `|D4|` e polinomio de grau 4 conhecido, e o testador tem de redescobri-lo — grau
medido 4, `11/11` predicoes exatas, `P(5) = 0`.

| classe | orbitas | |
|---|--:|---|
| **FECHA e e polinomio em `p`** | **220** | identidade formal, no sentido exato de `R-13` |
| **FECHA e nao e polinomio em `p`** | **36** | sobrevivem a este criterio |
| FALHA e e polinomio em `p` | **0** | — |
| FALHA e nao e polinomio | 315 | — |

Para os 220, a identidade foi confirmada **onde a interpretacao aritmetica nao existe**,
como `R-13` exige — e o resultado e `220/220` em cada braco:

- `P(5) = 0` exato: **220/220**;
- `(p-5) | P(p)` em `p` composto `{9, 15, 21, 25, 33, 49}`: **220/220**;
- em `p` negativo `{-3, -7, -11}`: **220/220**;
- em `p = 0`: **220/220**.

Graus: 108 de grau 1, 103 de grau 2, 9 de grau 3.

**`FALHA & polinomio = 0` e o numero que importa: ser polinomio em `p` e condicao
suficiente para fechar o gate, sem uma excecao em 220.**

### 7.3 O mecanismo, testado como explicacao rival e nao como narrativa

Explicacao rival: `D4` e **vazio** em `p = 5` — conferido por enumeracao direta, nao por
extrapolacao: `F_5` tem so 3 valores fora de `{0,1}`, e nao ha 4 distintos, logo `|D4| = 0`.
Entao toda forma fechada de `T_O` se anula em `p = 5`; e **quando `(p-5)` divide a forma
identicamente**, o residuo `mod (p-5)` e zero em todo primo e o gate fecha por construcao.

Isso e falseavel, e prediz algo especifico: fechar `⟺` divisibilidade **identica** por
`(p-5)`, e **nao** apenas anular-se no ponto. Medido sobre as 439 orbitas que tem forma
fechada exata:

| | `(p-5)` divide identicamente | nao divide |
|---|--:|--:|
| **FECHA** | **249** | **0** — celula livre |
| **FALHA** | **0** — **forcada por algebra** | **190** |

**A celula `FALHA & divisivel` nao poderia ser diferente, e por isso nao e evidencia.** Se a
forma fechada e exata e `(p-5)` a divide identicamente, entao `T_O(p) ≡ 0 mod (p-5)` em todo
primo e o candidato fecha **necessariamente**: `FALHA & divisivel = 0` e consequencia
algebrica, nao medicao. O conteudo empirico do quadro esta inteiro na outra celula, e o que
se pode afirmar dela e **zero excecao na unica celula livre** (`FECHA & nao divide = 0`, em
249 fechamentos com forma fechada) — nao "concordancia 100,00 %", que soma o teorema à
medicao. E o discriminante e mesmo a divisibilidade identica, nao o ponto: **439 de 439**
modelos se anulam em `(p, u²) = (5, 1)` — inclusive os 190 que falham.

**Consequencia, e ela e sobre o gate e nao sobre os candidatos:** sobre as orbitas que
admitem forma fechada exata, o gate `mod (p-5)` de `S1-309`/`S1-311` se comporta como
**detector de divisibilidade por `(p-5)` na forma fechada**. Ele nao mede conteudo
aritmetico; mede uma propriedade algebrica da forma fechada do candidato. **O denominador,
declarado porque a frase nao vale como universal:** o quadro cobre **439 de 571** orbitas —
as que admitem forma fechada exata na escada de bases de §7.4 — e explica **249 de 256**
fechamentos. As **7** orbitas que fecham sem forma fechada (§7.4) ficam **fora** deste
mecanismo e nao estao cobertas pela afirmacao. Nao interpreto alem disso, e registro como
oportunidade.

### 7.4 Os 36 que sobrevivem a §7.2 — reportados antes de interpretar (papel §7)

**Esperado:** que o pivo para orbitas repetisse `T-050` — fechamentos colapsando em
identidade. **Observado:** 36 orbitas fecham nos 16 primos e **nao** sao polinomio em `p`.
**Por que e estranho:** `FALHA & polinomio = 0` diz que polinomialidade e suficiente para
fechar; estes fecham sem ela.

Testes que distinguem bug de fenomeno, e os resultados:

1. **fecham nos 16 primos, ou so nos 4 do gate?** — `36/36` fecham em 16/16;
2. **sao quasi-polinomios (polinomio dentro de cada classe `p mod 8`)?** — **0 de 36**;
3. **o ajuste foi azarado?** Reajustei numa amostra disjunta (`13,17,29,37,41`) —
   **0 de 36** viraram polinomio, e o **controle passou**: `220/220` dos ja classificados
   como polinomio seguem polinomio na outra amostra;
4. **tem forma fechada em `(p, u²)`, com `p = u² + v²` e `u` impar?** Ajuste exato em 16
   primos, predicao **cega** em 4 primos (`173, 181, 193, 197`) que foram **enumerados
   depois** de a hipotese ser formada. **Isto e busca de modelo, e a escada de bases fica
   declarada aqui e nao so no codigo:** `outbox/codigo/modelo_p_u_blind.js` linhas 73-79 tem
   **tres** bases de monomios `p^i (u²)^j` — **6, 10 e 15** monomios, graus totais 2, 3 e 4 —
   e escolhe, por candidato, a **menor que ajusta exato** (linhas 156-160). Distribuicao
   medida, recontada de `outbox/tabelas/modelo_p_u2.csv` coluna `base_usada`: das **439** com
   modelo exato, **425 usaram a base de 6**, **14 a de 10** e **0 a de 15**; entre os **29**
   sobreviventes com modelo, **24 usaram 6**, **5 usaram 10** e **0 a de 15**. Em todos,
   `livres = 0` (coluna `livres`, 0 linhas com valor diferente de zero em 439) — o sistema e
   determinado, o `rank` iguala o tamanho da base. Com 16 primos de ajuste, isso e 10 ou 6
   restricoes satisfeitas exatamente **alem** do ajuste, mais as 4 predicoes cegas:

| | |
|---|--:|
| dos 36, com modelo `(p, u²)` exato predizendo `4/4` cegos | **29** |
| destes, que dependem de `u` (algum coeficiente de `u²` nao nulo) | **29** |
| dos 36, sem modelo em nenhuma base testada (grau total `<= 4`) | **7** |

Ground truth do ajustador, nos dois sentidos: rejeita as bases de grau `<= 2` e `<= 3` para
o alvo `|D4|` de grau 4 (`true`, `true`), aceita a de grau `<= 4`, prediz `4/4` cegos, e da
coeficientes de `u²` exatamente **zero** — como tem de dar, porque `|D4|` nao depende de `u`.

Forma fechada legivel, exibida porque e curta e verificavel (orbita 38, grau 6, `|O| = 24`),
com coeficientes exatos na base `[1, p, u², p², p·u², u²²]` = `480, -336, 480, 48, -96, 0`:

```
T_O(p) = 48 · (p - 5) · (p - 2 - 2u²)
```

O fator `(p-5)` aparece **explicito** — e por isso ela fecha, pelo mecanismo de §7.3.

**O gate de tautologia nao foi aplicado as 29 formas em `(p, u²)`, e declaro por que.** Para
os 220 polinomios em `p`, §7.2 o roda inteiro (composto, negativo, zero — `220/220` em cada
braco). Para as formas em `(p, u²)` a avaliacao **nao existe**: conferi
`outbox/codigo/modelo_p_u_blind.js` e ele nao avalia em `p` composto, negativo ou zero. A
razao e que `u` vem de `p = u² + v²` com `u` impar, e **fora dos primos `≡ 1 mod 4` esse `u`
nao esta definido, ou esta ambiguo** — `25 = 3² + 4²` da `u = 3` sem ambiguidade, mas
`65 = 1² + 8² = 4² + 7²` da dois valores, e em `p` negativo ou zero a representacao nao
existe. O gate e, portanto, **parcialmente** aplicavel (compostos `≡ 1 mod 4` de
representacao unica), e nao o rodei nem nesse caso. **Consequencia declarada: as 29 formas em
`(p, u²)` permanecem nao testadas pelo gate de tautologia**, e nada nesta entrega as promove —
§7.5 diz explicitamente que nao afirmo conteudo aritmetico para elas.

**As 7 sem forma fechada** (orbitas 102, 103, 224, 479, 491, 517, 547; graus 7, 8, 7, 8, 12,
8, 11) sao o unico residuo desta tarefa para o qual **nao tenho forma fechada nenhuma** e que
mesmo assim fecham em 16/16 primos. Nao as investiguei alem disso: seria escopo de outra
tarefa, e vai como proposta.

### 7.5 O limite que nao se omite

**`R-13` sobreviveu a cinco predicoes cegas out-of-sample com erro zero e ainda assim era
erro semantico.** Predicao exata fora da amostra **nao** estabelece conteudo aritmetico.
O que §7.4 mede e apenas que os 36 nao sao polinomio em `p` — o modo de falha de `R-13` na
letra — e que 29 deles tem forma fechada em `(p, u²)`. **Se forma fechada em `Z[p,u]` e
conteudo aritmetico ou apenas a mesma identidade formal num anel maior, esta tarefa nao
decide, e eu nao decido.**

Registro tambem, sem cruzar: as Instrucoes anotam `C-074` (confirmado) como `c4(P_p)` via
**Somas de Jacobi**, "polinomial em `(p,u)`". A forma que medi e polinomial em `(p, u²)`. Os
objetos sao declaradamente distintos (`c4(P_p)` × `c4(Gamma_e)`), mas a **forma** e do mesmo
tipo, e isso e colisao de metodo que o `revisor-critico` precisa ver — foi exatamente busca
por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como
inedita.

## 7.6 Dependencia de massa all-positive — a declaracao que `S1-311` exige textualmente

Medida do jeito que decide: removida a massa all-positive dos primos do gate, o **veredito**
muda?

| | |
|---|--:|
| `N_all_positive` nos primos do gate | `61:0  73:0  89:0  97:1680` |
| fecham COM a massa | 256 |
| fecham SEM a massa | **0** |
| **dependem, no sentido de o veredito mudar** | **256 de 256** |

**Mas a dependencia nao distingue candidato nenhum, e o mecanismo mostra por que.** A mascara
`0` entra em `W_S` com coeficiente `+1` para **todo** `S`, entao remover `N_all_positive(97) =
1680` desloca todo `T_O` por `-1680·|O|` em `p=97`. Como `1680 = 18·92 + 24`, isto e
`1680 ≡ 24 mod 92`, o deslocamento so preservaria o residuo se `92 | 24·|O|` — o que nao vale
para **nenhum** dos 256 (conferido: `0 de 256`). A dependencia e consequencia de a massa
all-positive existir so em `p=97` entre os quatro primos do gate, nao propriedade dos
candidatos. Registro como limite da medicao.

## 8. O veredito: `passou` sob o criterio pre-registrado, e por que nao `falhou` nem `inconclusivo`

**O criterio de morte, como esta escrito em `tarefa.md`, nao disparou — nos dois ramos:**

- *"nenhuma orbita fechar nos quatro primos"* — **falso**: 256 fecham;
- *"toda orbita que fecha ter vetor de coeficientes identicamente zero"* — **falso**:
  `0 de 256` tem `T_O = 0` como inteiro. Como qualquer orbita com `T_O ≡ 0` fecharia
  necessariamente, isso implica que **nenhuma** das 571 orbitas tem `T_O` identicamente zero.
  Esse ramo do criterio e **insatisfazivel por construcao** para a familia de orbitas — e a
  mesma anatomia que `RC-T-050` achado 1 encontrou na terceira conjuncao de `T-050`. Vai como
  oportunidade.

**O criterio de sucesso pre-registrado nomeia o anel, e e essa formula que decide.** Verbatim
de `outbox/hipotese-pre-registrada.md` (sha registrado antes de qualquer medicao, §1):
*"apoiada se `>=1` candidato fecha nos quatro primos (com `primos_presentes = 4`), **e** nao e
identidade formal em `Z[p]`, **e** o nulo de emparelhamento tem poder medido maior que zero e
o candidato fecha com frequencia baixa sob ele."*

**"Identidade formal em `Z[p]`" e uma afirmacao sobre o anel de polinomios — e e exatamente o
marcador de §7.2.** As duas leituras nao sao definicoes rivais: e uma **definicao** (§7.2, o
verbatim de `R-13`: polinomio puro em `p`, valido em composto, negativo e zero) e uma
**operacionalizacao** dela (§7.1: persistir fora do gate). E esta entrega mede a
operacionalizacao **invalida**: persistir noutros primos e condicao necessaria de identidade
polinomial, nao suficiente, e §7.2 exibe as 36 testemunhas — fecham em 16/16 primos e **nao**
sao polinomio em `p`, com o controle do ajustador passando (`220/220` seguem polinomio numa
amostra disjunta, §7.4 teste 3). Uma regra de decisao que a propria medicao demonstra gerar 36
falsos positivos nao empata com a definicao que ela pretendia operacionalizar. O codigo
entregue ja adota a definicao: `outbox/tabelas/saida_polinomialidade.txt` linha 16 anota, de
proprio punho do programa, `FECHA  & ~polinomio  = 36   <- unicos candidatos possiveis de
conteudo aritmetico`.

**Emito os dois vereditos, e declaro qual governa:**

| leitura | quantos colapsam | criterio de sucesso | estado |
|---|--:|---|---|
| **§7.2 — verbatim de `R-13`, "polinomio puro em `p`, vale composto/negativo/zero"; e a definicao que a formula pre-registrada `em Z[p]` nomeia** | 220 de 256 | **satisfeito** por 36 candidatos | **governa: `passou`** |
| §7.1 — literal das Instrucoes, "a igualdade persiste fora do gate ⟹ identidade formal" | 260 de 260 | **nao** satisfeito | operacionalizacao medida invalida; sob ela a linha vertical de `S1` encerraria |

**Veredito sob o contrato que vincula: `passou`, R2.** Os 36 satisfazem as tres conjuncoes do
criterio pre-registrado: fecham nos quatro primos com `primos_presentes = 4`, nao sao
identidade formal em `Z[p]` no sentido exato de `R-13`, e o nulo de emparelhamento tem poder
medido 1,000 com frequencia de fechamento 0,000 sob permutacao.

**O que `passou` nao significa aqui, e o limite e o mesmo de §7.5.** Satisfazer o criterio
pre-registrado nao estabelece conteudo aritmetico: dos 36, **29** tem forma fechada exata em
`(p, u²)` que pode ser identidade formal num anel **maior** (`Z[p,u]`) em vez de conteudo
aritmetico — rival que esta entrega **nao** exclui e nao afirma contra — e **7** nao tem forma
fechada em base nenhuma testada, o que a explicacao mais barata atribui a base curta demais.
Nao promovo claim sobre nenhum dos 36. Quem julga merito e o `revisor-critico`; quem integra e
o `revisor-integrador`.

**A divergencia entre as duas leituras permanece registrada como `OP-236`, e e de montagem,
nao de merito.** O que estava em aberto nunca foi o veredito sob um contrato — sob cada uma
das duas leituras havia resposta determinada, e ambas estao acima. O que estava em aberto e
qual contrato o bundle deveria ter fixado, e isso e defeito de montagem: nenhuma fonte
congelada arbitra entre a letra das Instrucoes e o verbatim de `R-13`, e cada montagem futura
escolheria uma sem saber que escolheu. `OP-236` fica **aberta** por isso.

## 9. O que medi, o que nao medi, e o limite do que afirmo (criterio 1)

**Medi:**

- as 571 orbitas de subconjuntos dos 14 fatores sob `G = S4 x C2` e os 27 candidatos dos 5
  agrupamentos pre-registrados sobre o rotulo de grau, no gate completo dos quatro primos;
- o histograma completo de padroes de sinal sobre `D4` em 20 primos `≡ 1 mod 4`, de `p=13` a
  `p=197`, com `|D4|` conferido contra `(p-2)(p-3)(p-4)(p-5)` em todos;
- o nulo de emparelhamento com 200 permutacoes, **com o poder medido por candidato**;
- o teste anti-`R-13` nas duas leituras, com aritmetica exata, incluindo avaliacao em `p`
  composto, negativo e zero para os 220 em que ele e formavel;
- a explicacao rival do mecanismo (divisibilidade identica por `(p-5)`), como predicao
  falseavel, sobre as 439 orbitas com forma fechada;
- a dependencia de massa all-positive no sentido que muda veredito.

**Nao medi:**

- as 7 orbitas sem forma fechada, alem de constatar que fecham em 16/16 primos e nao cabem em
  nenhuma base de grau total `<= 4` em `(p, u²)`;
- bases com potencia **impar** de `u` (isto e, com o **sinal** de `u` normalizado), que sao a
  proxima base natural e que esta tarefa nao autoriza inventar depois de ver residuo;
- primos `p ≡ 3 mod 4`: `chi(-1) = +1` — de que depende a invariancia de `W_S` sob
  `swap_anchor`, predicao 2 — so vale em `p ≡ 1 mod 4`, e o lab trabalha nessa faixa;
- agrupamentos fora dos 5 pre-registrados, e grupos fora de `G = S4 x C2`;
- `X_k` e `W_3`, excluidos por escrito;
- se o lab avancou depois de 04/ago e ja rodou orbitas no legado. Nao ha fonte no bundle que
  permita, como a propria montagem registrou (conflito 4). **Nao encontrei sinal de que tenha
  avancado**, mas ausencia de sinal num bundle congelado nao e evidencia.

**O limite do que afirmo:** afirmo que, **na familia pre-registrada nesta montagem e nos 20
primos que enumerei**, 256 de 571 orbitas fecham o gate completo; que 220 delas sao identidade
formal no sentido exato de `R-13`, confirmado onde a aritmetica nao existe; que, nas 439
orbitas com forma fechada exata, fechar o gate acompanha `(p-5)` dividir a forma
identicamente com **zero excecao na unica celula livre** (`FECHA & nao divide = 0`, em 249
fechamentos com forma fechada) — e **nao** com "concordancia 100 %", porque a celula
`FALHA & divisivel = 0` e forcada por algebra e nao e medicao (§7.3), e porque as **7**
orbitas que fecham sem forma fechada ficam fora da afirmacao; e que 36 fechamentos nao sao
polinomio em `p`, dos quais 29 tem forma fechada em `(p, u²)` que prediz 4 primos cegos
exatamente. **Nao afirmo que os 36 tenham
conteudo aritmetico** — `R-13` e a prova viva de que este tipo de evidencia nao basta. Nao
afirmo originalidade: o portao de precedencia da montagem mediu ausencia destes simbolos em
tres arquivos, numa data, e ausencia de precedente nao prova originalidade.

## 10. Conferencia dos itens que a montagem declarou (criterio 8)

Confiro os quatro, porque e barato, e nenhum e criterio de aceitacao disfarcado:

| item da montagem | veredito | como |
|---|---|---|
| 1. o grupo `G = S4 x C2`, ordem 48, existe em codigo congelado | **certo** | reproduzi a particao dos 91 pares em 7 classes com os tamanhos declarados |
| 2. o gate completo e o mesmo de `S1-309` e se reusa sem alterar | **certo** | 29/29 linhas do CSV congelado reproduzidas, residuo a residuo |
| 3. `N_all_positive` = `0,0,0,1680,0,1680,2520` | **certo** | enumeracao independente, valor a valor |
| 4. `LOG.md` fora do bundle; se precisar dele, e falha da montagem | **nao precisei** | nada em §§3–7 dependeu dele |

**Uma previsao da montagem nao se confirmou**, e registro como achado e nao como erro de
fato: "sob orbitas o risco [de `OP-116`] e maior, nao menor". Medido: `INCOMPLETO` em 0 de
598 linhas, pela razao estrutural de §5. A previsao era razoavel e o resultado a contraria.

## 11. Artefatos

Codigo (`outbox/codigo/`): `enumera_padroes_sinais.cpp` (enumerador parametrizado),
`gate_orbitas_s1_311.js` (gate + nulo + anti-`R-13` literal), `polinomialidade_anti_r13.js`
(anti-`R-13` verbatim, exato), `anomalia_36_sobreviventes.js` (T1–T4 sobre os 36),
`modelo_p_u_blind.js` (teste cego em `(p,u²)`), `mecanismo_e_massa.js` (explicacao rival +
massa all-positive), `legado-copia/` (copia dos scripts congelados, para nao rodar de dentro
de `legacy/`).

Tabelas e saidas integrais (`outbox/tabelas/`): `hist_sinais_p*.csv` (20 histogramas),
`gate_orbitas_s1_311.csv`, `gate_agrupamentos_orbitas_s1_311.csv`, `anti_r13_orbitas.csv`,
`polinomialidade_orbitas.csv`, `modelo_p_u2.csv`, `anomalia_36_sobreviventes.csv`,
`mecanismo_divisibilidade.csv`, `dependencia_all_positive.csv`, e os `saida_*.txt`.

Propostas: `outbox/propostas.md` — **6 oportunidades e 2 tarefas** (as duas tarefas com
criterio de morte; oportunidade nao o exige). As duas ultimas sao desta volta de conserto
formal e nao das medicoes: a 7 e sobre a escalada por esgotamento, a 8 e sobre a devolucao
do evento `000016` ter ditado texto com premissa medida errada (§3). Escrevi todos os campos em **uma linha** de proposito: `OP-138` (aberta, e chegou a
esta ordem pela rota de oportunidades) mede que `propor.js` le cada campo com regex de uma
linha e descarta a continuacao, e o nome do campo e `papel_alvo` porque o parser aceita so
`[a-z_]+`. Conferi que os **8** blocos parseiam com os campos inteiros, sem truncamento.

**Preflight:** `npm run research:preflight` → `PASSOU: 2708 documentos, 2708 IDs, 1 aviso`.
O aviso e `OP-233` ("mudou fora do protocolo — digest nao bate com a ultima entrada do
historico"). **Nao e meu**: nao toquei em `research/oportunidades/` nesta rodada, e o aviso
nao e falha. Registro sem consertar, como manda o contrato de despertar §6.

Na volta de conserto formal de 2026-08-26 (sub-agente-1-f), `npm run research:preflight` →
`PASSOU: 4184 documentos, 4184 IDs`, **sem aviso**: o `OP-233` acima ja nao aparece. As duas
medicoes ficam lado a lado porque sao de datas diferentes e nenhuma se reescreve.

**Nada foi escrito em `legacy/` nem em `obsidian/`.** Os dois scripts congelados que montam
caminho de saida (`granular_p97_estratos_sinais.cpp` pela variavel `base`,
`mapa_estratos_nao_globais_s1_309.py` derivando `RESULTADOS` de `__file__`) nao foram
executados a partir da copia congelada; o enumerador novo recebe o caminho de saida por
`argv`.

## research/tarefas/T-075/outbox/resultado.md

---
id: T-075:outbox:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-075
ator: agente-1
criado_em: 2026-08-20
---

# T-075 — resultado

**Estado de execução:** `falhou`, pelo critério de morte pré-registrado, segunda metade.
**Rigor alcançado:** R2 (igualdade exata em inteiros sobre dado congelado e reproduzido por
segundo ator; sem enumeração própria de órbitas).

`falhou` aqui significa **apenas** que o critério de morte pré-registrado disparou. Não é
claim, não é promoção, e a leitura de mérito é do `revisor-critico`.

---

## 1. Hipótese, predição e critérios (§2 do papel, escritos antes de rodar)

- **Hipótese:** se as formas fechadas `T_O(p)` medidas em T-053 e `c4(P_p)` de C-074 dependem
  do mesmo invariante aritmético de `p`, então existe transformação explícita levando uma na
  outra, porque ambas seriam a mesma função a menos de normalização.
- **Predição:** ao reescrever as duas na mesma parametrização e comparar por igualdade exata
  em inteiros nos 7 primos do gate, espera-se ou (a) um fator `λ(p)` que iguale as duas, ou
  (b) um invariante que as separe.
- **Critério de sucesso:** apoiada se existir `λ(p) ≠ 0` com `λ(p)·c4(P_p) = T_O(p)`.
- **Critério de morte (o da `tarefa.md`, verbatim, não reescrito):** falha se existir
  transformação explícita levando uma forma na outra; falha também se, para as 29, nenhuma
  redução existir **e** as formas diferirem em invariante independente de normalização.
- **Modelo nulo:** dispensado por escrito pela montagem (§5 das `instrucoes.md`). Não
  introduzi nenhum ajuste com grau de liberdade — toda verificação abaixo é igualdade exata
  em inteiros contra valor congelado. A dispensa continua válida.

Fonte de todo número deste documento: `outbox/codigo/verifica.js`, saída completa em
`outbox/tabelas/saida_verificacao.txt`. Rodado com `node v26.7.0` em
`node outbox/codigo/verifica.js`, exit 0, **0 falhas**. Os dados de entrada estão embutidos
no script **verbatim** de `bundle/instrucoes.md` — nenhuma leitura fora do bundle.

---

## 2. Ground truth primeiro (§3 do papel)

O programa confere C-074 contra contagem direta de 4-cliques em `P_p` (força bruta
`O(p^4)`) **antes** de qualquer álgebra. `verifica.js` bloco 0, 11 primos
(`13,17,29,37,41,53,61,73,89,97,101`):

| grafia | fonte congelada | reproduz a força bruta |
|---|---|---|
| `c4 = p(p-1)/1536·[(p-9)² - 4b²]` | `preprint_paley_clique_ramsey.tex:351` | **11/11** |
| `c4 = p(p-1)/1536·[p² - 20p + 81 + 2u]` | mesma linha, forma em `u` | **11/11** |
| `c4 = p(p-1)/384·[(p-5)(p-9) + 12u]` | `FORMULA_C5_FROBENIUS.md:169` | **0/11** |

O CONFLITO 1 da montagem se confirma por medição independente, e com a mesma direção: a
grafia do `FORMULA_C5_FROBENIUS.md` devolve não-inteiro em 10 dos 11 e `37,375` contra
`c4 = 0` em `p = 13`. A leitura autoritativa usada daqui em diante é a do preprint. **Não
corrigi o `FORMULA_C5_FROBENIUS.md`** — não é minha autoridade; a correção está proposta em
`outbox/propostas.md`.

---

## 3. A transformação de parametrização existe, é explícita e é exata

Este é o CONFLITO 2, e a resposta é de uma linha.

Em C-074: `p = a² + b²`, `a` ímpar, `b` par, `a > 0`, e `u_C = a² − b²` (com sinal).
Em T-053: `p = u² + v²`, `u` ímpar, base de ajuste em `u²`.

`a` e `u_T` são o **mesmo** objeto — o membro ímpar do par, único a menos de sinal. Logo
`u_T² = a²`, e como `b² = p − a²`:

> **`u_C = 2·u_T² − p`**  (equivalentemente `u_T² = (p + u_C)/2`)

Verificação (`verifica.js` bloco 1):

- **6/6** contra a única amostra congelada do `u` **com sinal**
  (`FORMULA_C5_FROBENIUS.md:151-156`, `p = 5,41,97,101,293,997`): `p=101 → −99`,
  `p=97 → +65`, `p=997 → +925`, todos batendo;
- **20/20** contra a lista `u² por primo` congelada em
  `saida_modelo_p_u.txt [MODELO_p_u2_AJUSTADO_EM_16_PRIMOS_PREDIZENDO_4_CEGOS]`.

O símbolo `u` era homônimo; o objeto por trás dele não é independente. Isso responde a metade
da pergunta da tarefa e **não** é a metade decisiva — ver §6.

---

## 4. As 29 órbitas, fatoradas — e as duas famílias do CONFLITO 3

Reescrevendo os coeficientes congelados de `modelo_p_u2.csv` em `u_C`, as 29 fatoram, e o
tamanho da órbita `|O|` sai como fator linear:

| família | órbitas | forma fechada em `u_C` | forma em `u_T` |
|---|---|---|---|
| **A** | 24 | `T_O = −2·|O|·(p−5)·(u_C + 2)` | `T_O = 2·|O|·(p−5)·(p − 2 − 2u_T²)` |
| **B** | 5 — `28, 221, 226, 550, 563` | `T_O = 2·|O|·(p−4)·(p−5)·u_C` | `T_O = 2·|O|·(p−4)·(p−5)·(2u_T² − p)` |

Verificação (`verifica.js` bloco 2 e 3), toda por igualdade exata em inteiros:

- os coeficientes congelados reproduzem os 7 `T_O` medidos de `gate_orbitas_s1_311.csv`:
  **29/29 órbitas, 7/7 primos cada** — a recontagem do bundle bate;
- as duas formas fechadas acima reproduzem os mesmos valores: **29/29 órbitas, 7/7 primos**;
- a partição é **24 + 5**, e as 5 são exatamente `28, 221, 226, 550, 563` — o que `OP-239` e
  o CONFLITO 3 mediram, confirmado de forma independente;
- na família A, `c = 2·|O|` em **24/24** órbitas;
- nos **4 primos cegos** (`173,181,193,197`, enumerados DEPOIS da hipótese de T-053), as
  formas acertam **12/12** valores, cobrindo uma órbita de cada família.

**Isto fecha o CONFLITO 3 pelo lado que a montagem deixou aberto.** As 5 órbitas que não
cabiam na base de 6 termos **têm** forma fechada — a base de 10 termos era a base errada para
ler o objeto, não sinal de ausência de forma. A frase da `tarefa.md` (`T_O = c(p−5)(p−2−2u²)`
para "as 29") permanece falsa para as 5, exatamente como `OP-239` registrou, e a correção não
é acrescentar termos: é trocar de família.

---

## 5. Anomalias (§7 do papel — reportadas antes de interpretar)

`verifica.js` bloco 7.

**A1 — as 29 formas colapsam em 2.** Dividindo `T_O` por `|O|`, a assinatura nos 7 primos
assume **2 valores distintos** nas 29 órbitas. Esperado: 29 formas independentes, ou ao menos
tantas quantas as constantes `c ∈ {96,48,24,12}` sugeriam. Observado: duas. É estranho porque
o tamanho da órbita não é quantidade aritmética — e mesmo assim divide exatamente.
*Teste que distingue bug de fenômeno:* recomputar `T_O` para órbitas fora das 29 (as 190 que
falham o gate, e as 7 restantes das 36) e ver se `T_O/|O|` continua colapsando. Não está no
bundle; proposto em `outbox/propostas.md`.

**A2 — `|O|` não determina a família.** `|O| = 6` aparece nas duas (órbita 28 → B, órbita
566 → A).

**A3 — o grau não determina a família.** Os graus `5, 6, 9, 10` aparecem nas duas. Portanto
nenhum dos dois rótulos congelados explica a partição 24/5; o que separa as famílias não está
medido.

**A4 — a família B não tem parte polinomial em `p` sem `u_C`.** `ρ[B] = 0` nos 7 primos
(§6). As 5 órbitas são `polinômio(p) × u_C` puro. Não há nada no bundle que preveja isso.

**A5 — a família B carrega um fator `(p−4)` que a A não tem.** T-053 §7.3 explica o fator
`(p−5)` (o gate `mod (p−5)` é detector de divisibilidade por `(p−5)`, com concordância de
100 % em 439 órbitas). Ele **não** explica `(p−4)`. Registrado, não interpretado.

---

## 6. O invariante que separa — e os dois que o critério nomeia e que não separam

Escrevendo `1536·c4(P_p) = p(p−1)(p²−20p+81) + 2p(p−1)·u_C`, as três formas são **afins em
`u_C`**, `F = A(p) + B(p)·u_C` com `B ≠ 0`. Todas vivem no mesmo módulo de posto 2
`Z[p]·1 ⊕ Z[p]·u_C`.

Normalizar é multiplicar por `λ(p) ≠ 0`. Sob isso, `ρ(F) := A(p)/B(p) ∈ Q(p)` é **invariante**
— e é o invariante independente de normalização que a segunda metade do critério de morte
exige. Medido em 7/7 primos (`verifica.js` bloco 4):

| forma | `ρ` |
|---|---|
| `c4(P_p)` (C-074) | `(p² − 20p + 81)/2` — grau 2 em `p` |
| família A (24 órbitas) | `2` — constante |
| família B (5 órbitas) | `0` |

Três elementos distintos de `Q(p)`. Logo **não existe `λ(p) ≠ 0`** com `λ(p)·c4(P_p)` igual a
qualquer das duas famílias — nem entre as duas famílias.

**Os dois invariantes que o critério nomeia não servem, e isso precisa ficar escrito**
(`verifica.js` bloco 5): grau em `u` é `1` em `u_C` e `2` em `u_T` nas **três** formas; a
dependência do sinal muda com o sinal de `u_C` nas três e não muda com o sinal de `u_T` em
nenhuma — este último por identidade algébrica, já que `u_C = 2u_T² − p` é par em `u_T`, e
não por medição independente. `ρ` é invariante diferente dos dois nomeados; o critério diz
"como o grau em `u` ou a dependência do sinal", e li "como" como exemplo, não como lista
fechada.

**A relação afim existe e não é redução** (`verifica.js` bloco 6). Resolvendo
`T_O = α(p)·c4(P_p) + β(p)` para a família A:

```
α(p) = −1536·|O|·(p−5) / (p(p−1))        β(p) = |O|·(p−5)·(p² − 20p + 77)
```

reconstrói `T_O` em **7/7** primos, e `α(p)` **não é inteiro em 0/7** deles. Lendo a
expressão: `deg(p(p−1)) = 2 > deg(p−5) = 1` e os fatores são coprimos em `Q[p]`, logo `α` não
é polinômio e a relação não é normalização. Ela também é automática: **qualquer** par de
formas afins no mesmo `u_C` se relaciona assim, porque o módulo tem posto 2. Uma relação que
vale para todo o módulo não distingue nada e não é evidência de redução.

---

## 7. Veredito contra o critério de morte

O critério tem duas metades e **as duas terminam em `falha`**. O veredito não depende de qual
leitura se adote, e isso é o que o torna robusto:

- **primeira metade** — "existir transformação explícita levando uma forma na outra". Existe
  transformação explícita entre as **parametrizações** (§3, `u_C = 2u_T² − p`, exata, 26/26
  pontos). Se alguém contar a relação afim de §6 como "transformação entre formas", esta
  metade dispara;
- **segunda metade** — "nenhuma redução existir **e** as formas diferirem em invariante
  independente de normalização". Nenhuma redução por normalização existe, e `ρ` as separa
  (§6). Esta metade dispara.

Pelo que foi medido, a segunda é a leitura sustentada: a relação afim de §6 não é redução, é
pertinência ao mesmo módulo de posto 2. A conclusão que o próprio critério prescreve para esta
metade é **"são objetos distintos e a colisão é só de método"**.

**Uma ressalva que não pode ser omitida, e que qualifica essa frase.** A colisão medida é mais
funda do que "método": `T_O` e `c4(P_p)` dependem de `p` através do **mesmo invariante
aritmético** `u_C = a² − b²`, com o **mesmo grau 1**. Isso é colisão de *objeto de
dependência*, e a montagem estava certa em reabrir por FORMA o que a busca por SÍMBOLO tinha
fechado — o portão anterior (`STV-ESTADO`, 01/ago) leu "objeto vizinho, não o mesmo" por
símbolo, e por forma o parentesco é real ainda que a igualdade não seja. Escrever apenas "só
de método" subdeclararia o que foi medido; escrever "é o mesmo objeto" contradiria `ρ`. As
duas frases juntas são o resultado.

---

## 8. Limitações e o que ficou fora

1. **Não enumerei órbita nenhuma.** Todos os `T_O` são valores congelados de T-053, que está
   `em_revisao`, com veredito próprio `inconclusivo` e `RC-T-053` **aberta** (severidade
   `maior`) contra si. O que este resultado estabelece é álgebra **sobre** esses números; se
   a enumeração de T-053 cair, a §4 cai junto. A §3 e a §6 não — dependem só de C-074 e da
   definição das parametrizações.
2. **7 primos no gate, 4 cegos.** As formas de §4 são exatas nesses 11 pontos. Não são prova
   de identidade polinomial: 6 e 10 coeficientes ajustados contra 7 valores é underdetermined
   para a base de 10 termos, e foi T-053 que fixou os coeficientes, não eu. O que medi é que
   a **fatoração** reproduz os mesmos valores, não que a base fosse determinada.
3. **T-053 §7.5 limita o peso dos 4 primos cegos**, e a limitação vale igual aqui: `R-13`
   sobreviveu a cinco predições cegas com erro zero e ainda era erro semântico. Os 12/12 de
   §4 não estabelecem conteúdo aritmético.
4. **`ρ` supõe normalização = multiplicação por `λ(p)`.** Se alguém definir normalização como
   incluindo soma de `β(p)`, `ρ` deixa de ser invariante e a segunda metade do critério não
   fecha — mas então a primeira fecha, pela relação afim de §6. O veredito `falha` sobrevive
   às duas definições; a *interpretação* não, e essa escolha é do `revisor-critico`.
5. **Não reclassifiquei C-074, não promovi claim, não escrevi em `obsidian/` nem em
   `legacy/`, não corrigi o `FORMULA_C5_FROBENIUS.md`.** As duas tentativas pré-registradas
   pela montagem (§6 das `instrucoes.md`, uma por família) foram gastas nas famílias A e B.
6. **Não medi o que separa as famílias** (A2, A3): nem `|O|` nem grau explicam a partição
   24/5, e o bundle não traz outro rótulo por órbita.

## research/tarefas/T-077/tarefa.md

---
id: T-077
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-077
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se, esgotados os rotulos que a enumeracao de T-053 produz por orbita, nenhum particionar exatamente {28,221,226,550,563} contra as outras 24, porque entao a familia e propriedade da acao e nao do rotulo, e a pergunta muda de objeto.
criado_em: 2026-08-20T07:31:29.653Z
atualizado_em: 2026-09-08T12:44:40.592Z
---

# T-077 — o que separa a familia A da familia B nao esta medido

## Objetivo

a particao 24/5 das orbitas sobreviventes de T-053 e determinada por algum rotulo por orbita disponivel na enumeracao, e nao por tamanho nem por grau.

## Instrucoes

Proposta pelo executor de T-075, confirmada por agente-2. Motivo declarado: `verifica.js` bloco 7 mediu A2 e A3 — |O|=6 aparece nas duas familias (orbita 28 em B, orbita 566 em A) e os graus 5, 6, 9 e 10 aparecem nas duas. Os dois unicos rotulos congelados no bundle foram descartados por medicao. A familia B ainda carrega um fator (p-4) que T-053 secao 7.3 nao explica, e tem parte sem u_C identicamente nula (rho = 0), o que a familia A nao tem. CRITERIO DE MORTE: falha se, esgotados os rotulos que a enumeracao de T-053 produz por orbita, nenhum particionar exatamente {28,221,226,550,563} contra as outras 24, porque entao a familia e propriedade da acao e nao do rotulo, e a pergunta muda de objeto. NAO promover claim e nao escrever em obsidian/.

## research/tarefas/T-077/outbox/resultado.md

---
id: T-077:outbox:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-077
ator: agente-2
criado_em: 2026-08-20
atualizado_em: 2026-09-08
---

# T-077 — resultado

## 0. Volta de 2026-09-07 — o que mudou nesta reentrega, e o que não mudou

**Nenhum número mudou. O veredito não mudou. O que mudou foi redação que a medição não
sustentava, e ela mudou porque a devolução formal do evento `000010` o exigiu.**

Esta é a segunda passagem do executor (`agente-2`) por esta tarefa. A primeira entregou em
2026-08-20; `RC-T-077` (`agente-3`, severidade `maior`, **não bloqueante**) julgou o mérito,
reproduziu a entrega inteira de duas formas e achou quatro frases erradas ao lado de números
certos; o evento `000010` devolveu por defeito **formal**, nomeando os quatro consertos. A
tarefa foi depois `bloqueada` por separação (`OP-383`) e destravada para `contexto_pendente`,
o que obrigou a **remontar o bundle** — hoje `bundle:9fc56de2`, com a auditoria de deriva em
`bundle/prova-contexto.md` e nas instruções.

**Antes de tocar em texto, reconferi a medição (papel §9.1).** Três checagens, nesta ordem:

| o que conferi | como | resultado |
|---|---|---|
| a saída congelada ainda reproduz | `node outbox/codigo/analise.js`, `node v26.7.0`, exit 0 | `diff` contra `outbox/tabelas/saida_analise.txt` **vazio**; `grep -c FALHA` = **0** |
| o dado embutido no script bate com a fonte viva de T-053 | cruzamento por órbita de `TAB_A`/`TAB_B`/`TAB_C` contra `gate_orbitas_s1_311.csv`, `modelo_p_u2.csv`, `anomalia_36_sobreviventes.csv` | 29 + 29 + 36 linhas, **0 divergências** |
| o bundle remontado carrega o mesmo dado | blocos verbatim (A)–(H), (I), (L), (M) contra os CSV e o código vivos | **0 linhas ausentes** da fonte viva, nos onze blocos |

**Os quatro consertos aplicados**, cada um conferido contra `RC-T-077` congelado em
`bundle/arquivos/research/revisoes/` e contra a saída congelada, antes de editar:

1. **§6/A2 e §8 item 3** (achado 1, `maior`) — `|Stab| = 48/|O|` é o **mesmo** eixo de `|O|`
   reescrito, não um eixo independente; a novidade é só a refinação por multiconjunto de ordens
   de elemento;
2. **§4** (achado 2, `menor`) — **46**, não 68, é o número de rótulos que não separam alvo
   nenhum **dos 118.755**; o 68 é sobre os 2.000 nulos sorteados;
3. **§5.3 e §8** (achado 3, `menor`) — reduzir `L` de 104 para 41 foi decisão minha
   **pós-medição**, e sobre o `L` literal do pré-registro a condição 4 não dispara;
4. **§8 item 1** (achado 4, `menor`) — "reconferência sobre a mesma implementação congelada",
   não "medição independente".

**Duas coisas que esta volta acrescenta e que ninguém pediu, porque calar seria pior:**

- **uma divergência declarada contra o próprio parecer** (§5.3): o achado 3 afirma que a
  terceira condição de §1 já barra `passou` sozinha, e a medição diz que não — ela elimina os 30
  do estrato 1 e não elimina `E-ordensStab`, que é do estrato 2. Corrigi o defeito que a
  evidência sustenta e declarei a divergência, como manda o papel §9.1, em vez de publicar a
  redação sugerida;
- **um achado novo, e ele é sobre o instrumento** (§5.3, e proposta 6 em `propostas.md`): a
  condição 4 do bundle **não pode reprovar** nesta tarefa. `max_exato = 33 = n_real` e o único
  alvo dos 118.755 que alcança o limiar é o verdadeiro, porque 30 dos 33 rótulos que compõem
  `n_real` são funções de `T_O`, que define a família B. É a mesma anatomia de A1 e da classe
  que `OP-235` nomeia, agora no critério de **sucesso**.

### 0.1 Terceira passagem, 2026-09-07 — devolução formal `000021`

**Nenhum número foi remedido, nenhum artefato pinado foi tocado e o veredito não mudou.** O
evento `000021` (`sub-agente-3-k`) passou os itens 1–4 da ordem de verificação — os dois
`sha256` batem, `node outbox/codigo/analise.js` reproduz com `diff` vazio e 0 `FALHA`,
`ground_truth_ok = true`, as 7 propostas estão decididas — e parou no item 5 com **três
defeitos formais**, os mesmos que `RC-T-077-r2` deixara abertos ao integrador. Todos são de
texto e de citação. **Reconferi cada um por conta própria antes de editar (papel §9.1)**, e em
nenhum a sugestão contrariou a medição:

| defeito | o que a evidência mostra | onde consertei |
|---|---|---|
| 1 — atribuição de condição | `E-rep` e `E-perfilLocalCanon` **separam** o alvo verdadeiro (`saida_analise.txt` linhas 251-252, terceiro campo `true`) e compõem `n_real = 33` (linha 144); logo **passam** a primeira condição. Quem os barra é a **segunda**, taxa exata `1,000`. O texto contradizia a tabela impressa em §5.3 ao lado | §8 |
| 2 — citação de linha | o verbatim *"rotulos que nao separam alvo nenhum dos 118755: 46 de 104"* está na linha **309**; a 310 é *"alvos distintos separados por ao menos um rotulo: 118755 de 118755"*, outra afirmação. Conferido por `awk 'NR==309||NR==310'`. O número **46** está certo | §4 e §8 |
| 3 — especificidade do agregado | a união `4.592` (`3,867e-2`) responde *"algum rótulo estrutural separaria este alvo"*, não a sentença que o achado recebeu. `E-nAvsNE` sozinho é `4.157` — **90,5 %** da união — e **não** separa o alvo verdadeiro. Restrita a censo `≤ 13`: `38` (`3,200e-4`), `120,8` vezes mais rara | §5.3 (com tabela e fonte regenerável) e §8 |

**O que esta passagem acrescenta ao documento são dois valores derivados, não medidos de novo:**
`528` (`4,446e-3`, união sem `E-nAvsNE`) e `38` (`3,200e-4`, união restrita a censo `≤ 13`).
Ambos saem dos mesmos censos congelados, por agregação diferente do **mesmo**
`alvosPorRotulo` que `analise.js` já exporta; `4.592` e `4.157` já estavam publicados na saída
congelada (linhas 315 e 253). §5.3 publica o trecho executável que os regenera e a saída dele
verbatim, para que nenhum dos quatro fique sendo número sem fonte (papel §6).

**O que esta passagem não faz:** não rejulga o veredito `inconclusivo`, que `RC-T-077-r2`
declara não cair; não promove nada; não reabre a medição. A razão de fundo para não promover
o achado — `max_exato = 33 = n_real`, limiar inatingível por construção — é **independente**
desta fração e continua de pé. O defeito 3 é a mesma anatomia que `OP-653` registra sobre a
condição 4 do bundle.

**Errata de pino: o `sha256` de `outbox/codigo/analise.js` mudou nesta volta, e os dois ficam
publicados.** O portão `CODIGO_SEM_INTERFACE` de `tarefas.js` (`OP-482`), que **não existia** em
2026-08-20, recusa a entrega de `outbox/codigo/*.js` sem `module.exports` e sem `main` sob
`if (require.main === module)`. Cumpri-lo obriga a tocar o arquivo, então declaro em vez de
apagar:

| digest (LF, `sha256`) | quando | o que é |
|---|---|---|
| `06a1bc9df9fa8e3f119841e47b76aaee278c87aeea912249e9e32a306a6a19fd` | 2026-08-20 | versão medida por `RC-T-077` e citada em `OP-259` `medido_em` |
| `8264a0f791d861365a8e5b6f25d6274e3046a67ad3c20598991e7c393ba33b22` | 2026-09-07 | esta, com a interface exigida pelo portão |

A mudança de corpo é **uma**: `say` passou a acumular num vetor em vez de escrever direto, e o
flush do fim, sob `require.main === module`, junta com `"\n"` e acrescenta o `"\n"` final —
mesma sequência de bytes. O resto do acréscimo é o `module.exports`, avaliado depois de toda a
computação, que expõe a reconstrução do universo (`FACTORS`, `transformFactor`,
`orbitasDeMascaras`, `orbs`), o objeto (`IDS29`, `FAMILIA_B`, `L`), os `n_real` por estrato e os
censos — que é exatamente o que `OP-482` pede para a tarefa seguinte não recopiar declaração.
**Conferido depois da mudança:** `node outbox/codigo/analise.js` devolve arquivo com `sha256`
`67acced16292a54c70f5d22b85ae33c1c7e94ed55dc88c106589d2834664f9af`, **idêntico** ao de
`outbox/tabelas/saida_analise.txt` (`diff` vazio, 0 linhas `FALHA`, exit 0). O arquivo não tem
`CRLF`: digest bruto e digest normalizado em LF coincidem. **Nenhum número desta entrega depende
dessa troca**, e o digest de 20/ago não foi reescrito em lugar nenhum — está acima, com a data.

**O veredito segue `inconclusivo`** — e passa a repousar declaradamente numa decisão minha,
pós-medição (a redução de `L`), e não na letra da regra pré-registrada. Não promovo claim e não
julgo o próprio mérito: a leitura é do `revisor-critico`.

> **Errata de 2026-09-08 (devolução formal `000027`, defeito 2):** a frase acima — "repousa
> numa decisão minha, pós-medição (a redução de `L`)" — **foi superada**, e fica onde está
> apenas como registro datado do que a terceira passagem escreveu. O apoio que ela nomeia é
> justamente o `3,867e-2` que o parágrafo anterior desta mesma seção retira como estatística
> não comparável ao achado. O `inconclusivo` **não** muda; o que muda é a perna que o sustenta,
> agora nomeada em §0.2 e medida em §8: o critério de sucesso pré-registrado é **degenerado**
> (`max_exato = 33 = n_real`, alcançado por um único alvo dos 118.755). Nenhum número foi
> tocado.

### 0.2 Quarta passagem, 2026-09-08 — devolução formal `000027`

**Nenhum número foi remedido, nenhum artefato pinado foi tocado, o veredito `inconclusivo` não
mudou e nenhum parecer foi reclassificado.** O evento `000027` (`sub-agente-1-aa`) passou os
itens 1-4 e 6 da ordem de verificação — os dois `sha256` batem, `node outbox/codigo/analise.js`
reproduz com `diff` vazio e 0 `FALHA`, `ground_truth_ok = true`, o bloco executável de §5.3
reproduz as quatro linhas verbatim, as 7 propostas estão decididas, nenhum parecer bloqueante
aberto — e parou no item 5 com **dois defeitos formais**, ambos de texto e de citação,
computáveis do que já está publicado. **Reconferi cada um por conta própria antes de editar
(papel §9.1)**, e em nenhum a sugestão contrariou a medição:

| defeito | o que eu medi | onde consertei |
|---|---|---|
| 1 — coordenada de `R-13` | na cópia congelada `bundle/arquivos/fontes-legadas/brain/REGISTRY.md` (`sha256` `c11f467a…`, que confere com `prova-contexto.md` linha 20), `awk 'NR==232'` devolve a linha de **`R-12`** e `grep -n "R-13"` devolve **233**. O prefixo `legacy/` não existe no disco (`ls -d legacy` → `No such file or directory`); a raiz é `fontes-legadas/`, como `bundle/instrucoes.md` 594/596 já mapeia. `RETRACTIONS.md` linha 21 **é** `R-13` (conferido, `sha256` `662e222b…`) e a leitura de §7 sobrevive inteira | §7 |
| 2 — conclusão além da evidência | das **três** leituras da condição 2 que esta entrega publica, **duas dizem "pequena"**: `8,421e-6` sob o `L` literal (saída linha 246) e `3,200e-4` sob a união restrita a censo `≤ 13` (§5.3). A única que não diz é o `3,867e-2`, e é exatamente a que §5.3 e §8 já retiram como agregado não comparável ao achado. Logo a condição 2 **não** barra `E-ordensStab` sob leitura que sobreviva, e o `inconclusivo` não podia repousar na redução de `L`, que produz o número retirado | §5.3, §8, resumo executivo e errata de §0.1 |

**O defeito 2 estava em cinco lugares, não nos dois que a devolução nomeou.** A devolução mediu
as linhas 598 e 620 de §8; ao conferir a medição encontrei a mesma afirmação propagada no resumo
executivo ("não cruza a barra pré-registrada do modelo nulo"), em §5.3 duas vezes ("quem barra
`E-ordensStab` é a segunda condição" e "passa a repousar numa decisão pós-medição minha") e no
fecho de §0.1. Consertei os cinco: deixar três de pé manteria o documento contradizendo a si
mesmo dentro da mesma seção. O fecho de §0.1 é registro datado da terceira passagem e por isso
**não** foi reescrito — recebeu errata datada ao lado, como manda o papel §9.1.

**A troca de apoio, dita inteira.** O `inconclusivo` passa a repousar em três pernas que esta
entrega mede e que **não** dependem do `3,867e-2`: (1) o critério de sucesso pré-registrado é
**degenerado** — `max_exato = 33 = n_real`, alcançado por um único alvo dos 118.755, logo nenhum
sorteio pode reprovar; (2) `L` é declaradamente **incompleto** (§3.1), e a lacuna (b) é
exatamente a vizinhança do único rótulo estrutural que separa; (3) a separação sobrevivente tem
**explicação de contagem pura** (§5, A2) — `E-tamanho` e `E-stabOrdem` com o mesmo censo `9` e a
mesma taxa `7,579e-5` (saída linhas 269-270, conferidas por mim). Detalhe em §8.

**O que esta passagem não faz:** não rejulga o mérito, não reclassifica parecer nenhum
(`RC-T-077-r2` e `RC-T-077-r3` seguem `maior` e abertas, e não as toquei), não reabre a medição,
não promove nada e não registra oportunidade nova — o lado do bundle do defeito 1 já é `OP-662`
e o instrumento do defeito 2 já é `OP-653`. Nenhum valor de `outbox/codigo/analise.js` nem de
`outbox/tabelas/saida_analise.txt` foi alterado, e os dois `sha256` publicados em §0.1 seguem
válidos.

---

**Estado de execução:** `inconclusivo`.
**Rigor alcançado:** R2 (censo exato sobre dado congelado, com ground truth reproduzido e
controle de multiplicidade exaustivo; nenhuma quantidade nova de `p` foi calculada).

O critério de morte pré-registrado **não disparou**: 33 rótulos de `L` particionam exatamente
`{28, 221, 226, 550, 563}` contra as outras 24. Mas `passou` seria leitura errada, e a razão é
o próprio controle que o bundle exigiu: dos 33, **30 são circulares por construção** e **2 dos
3 restantes separam os 118.755 alvos possíveis**, isto é, separam qualquer coisa. Sobra **um**
rótulo estrutural não vazio, `E-ordensStab`. **Corrigido em 2026-09-08 (devolução formal
`000027`, defeito 2):** a redação anterior fechava aqui com "e ele não cruza a barra
pré-registrada do modelo nulo", e a entrega não sustenta isso — das três leituras da condição 2
que ela publica, **duas dizem "pequena"** (`8,421e-6` sob o `L` literal, `3,200e-4` sob a união
restrita a censo `≤ 13`), e a única que não diz é o `3,867e-2`, que §8 retira como estatística
não comparável ao achado. O que impede `passou` **não** é a barra do modelo nulo: é que a barra
é **degenerada** — com `max_exato = 33 = n_real`, o único alvo dos 118.755 que a alcança é o
próprio alvo verdadeiro, logo nenhum sorteio pode reprovar e aprovar nela não é evidência
(§5.3 e §8). Nenhum número mudou.

Isto não é claim, não é promoção, e a leitura de mérito é do `revisor-critico`.

Fonte de todo número deste documento: `outbox/codigo/analise.js`, saída integral em
`outbox/tabelas/saida_analise.txt`. Rodado com `node v26.7.0`, comando
`node outbox/codigo/analise.js`, exit 0, **0 linhas `FALHA`** (`grep -c FALHA` sobre a saída
devolve 0). Todo dado de entrada está embutido no script **verbatim** de `bundle/instrucoes.md`;
o script não abre arquivo nenhum e não usa rede.

---

## 1. Hipótese, predição e critérios (§2 do papel, escritos antes de rodar)

- **Hipótese:** se a partição 24/5 das órbitas sobreviventes é propriedade de um **rótulo por
  órbita** e não da ação de `G = S4 × C2`, então existe rótulo produzido pela enumeração de
  T-053 cujos valores nas 5 são disjuntos dos valores nas 24, **porque** um rótulo é função
  constante na órbita e uma partição induzida por rótulo é união de fibras dele.
- **Predição:** ao varrer o conjunto `L` fixado antes de olhar, espera-se `n_real ≥ 1` com
  fração nula pequena.
- **Critério de sucesso:** apoiada se existir rótulo com `n_real ≥ 1` **e** fração de alvos
  nulos com contagem `≥ n_real` pequena, **e** o rótulo não for função de `T_O`.
- **Critério de morte (o da `tarefa.md`, verbatim, não reescrito):** "falha se, esgotados os
  rótulos que a enumeração de T-053 produz por órbita, nenhum particionar exatamente
  {28,221,226,550,563} contra as outras 24, porque então a família é propriedade da ação e não
  do rótulo, e a pergunta muda de objeto."
- **Rigor pretendido:** R2.

### 1.1 Uma decisão de método declarada antes de qualquer medição: os dois estratos

`L` foi partido em dois estratos **antes** de rodar, e a razão é de mecanismo, não de
conveniência:

- **Estrato 1 — rótulos derivados de `T_O` ou do ajuste de forma fechada** (`T_O(p)`, `W(p)`,
  `base_usada`, `rank`, coeficientes, sinais). A família B **foi definida** pela forma fechada
  de `T_O` (bundle item N, T-075 §4). Um rótulo deste estrato que separe a família B está
  reproduzindo a própria definição dela. Separar aqui é tautologia, não explicação.
- **Estrato 2 — rótulos estruturais**: função **só** da máscara e da ação de `G`. Nenhum primo,
  nenhum `T_O`, nenhum ajuste. É o único estrato onde separar poderia *explicar*.

O bundle não pediu essa separação. Ela é minha, está declarada aqui antes dos números, e o
resultado é reportado nos dois estratos em toda medição abaixo, para que quem revisar possa
descartá-la e reler os agregados.

---

## 2. Ground truth primeiro (§3 do papel)

O programa reconstrói o universo inteiro (`2^14` máscaras sob `G` de ordem 48) a partir de
`FACTORS`, `transformFactor` e `orbitasDeMascaras` **verbatim** do item (I) do bundle, e se
confere contra valor congelado **antes** de produzir qualquer resultado. `analise.js` bloco 0,
saída linhas 5–17. A tabela `π(x)` do §3 do papel não se aplica (esta tarefa não tem crivo);
os valores tabelados aqui são as contagens congeladas do próprio bundle.

| verificação | esperado (fonte congelada) | obtido |
|---|---|---|
| ordem de `G` | 48 (item I) | 48 |
| número de fatores | 14 (item I) | 14 |
| tamanhos das 7 classes de `classify_pair` | `TAM_ESPERADO` (item I) | idênticos |
| órbitas totais incluindo grau 0 | 572 (item M) | 572 |
| órbitas de grau 1..14 | 571 (item M) | 571 |
| soma dos tamanhos de órbita | 16384 (item M) | 16384 |
| `(grau, tamanho, representante)` das 29 | tabela (A) | 29/29, zero divergências |
| `(grau, tamanho)` das 36 | tabela (C) | 36/36, zero divergências |
| `W(61) = T_61/|O|` assume 2 valores nas 29 | CONFLITO 3 | `{-70224, 1008}` |
| `W(61)` inteiro nas 29 | CONFLITO 3 | true |

Falhou qualquer uma, o programa aborta com `process.exit(1)` e nenhum resultado dele vale.
Nenhuma falhou.

**Verificação adicional, e ela importa:** todo rótulo do estrato 2 é avaliado em **todos os
membros** de cada uma das 29 órbitas e tem de sair constante. Um rótulo que varia dentro da
órbita não é rótulo de órbita e envenenaria a varredura inteira. 31 rótulos × todos os membros
das 29 órbitas: **zero variações** (saída linha 17).

**Confirmação independente do CONFLITO 3.** A montagem afirma que o objeto por órbita é `W(p)`
e não `T_O`, porque `T_O = |O| · W(p)` por construção. Recomputei `T_61/|O|` das 29 a partir das
colunas `T_61` e `tamanho_orbita` da tabela (A): dá exatamente dois inteiros, `1008` nas 24 e
`-70224` nas 5. A afirmação da montagem se sustenta por medição, e `OP-250` está correta.

---

## 3. O conjunto `L`, fixado antes de olhar quem separa

`|L| = 104` rótulos: **61 no estrato 1**, **43 no estrato 2**. A lista integral, com a regra de
derivação de cada um, está na saída, linhas 28–132, no formato `id|estrato|regra`. Resumo das
famílias de derivação:

**Estrato 1 (61).** Os 7 `T_O(p)` das colunas `T_61…T_113` de (A); os 7 `W(p) = T_O/|O|`; sinal
de `T_61`; vetor dos 7 sinais; `base_usada`; `rank`; `livres`; vetor de coeficientes de (B);
os 10 coeficientes individualmente; contagem de coeficientes não nulos; suporte dos não nulos;
vetor normalizado pelo primeiro não nulo; e as **31 colunas constantes nas 29** das tabelas
(A),(B),(C),(D),(E),(F),(G) — `primos_presentes`, `status_gate`, `veredito` anti-`R-13`,
`divisivel_por_p_menos_5`, `depende_de_u` e as demais. As constantes entram por completude: um
rótulo constante não induz partição nenhuma, e omiti-las faria a varredura parecer mais
seletiva do que é.

**Estrato 2 (43).** Grau; `|O|`; `|Stab|`; `|Stab ∩ (S4 × 1)|`; máscara canônica; `nA`; `nE`;
multiconjunto de códigos de âncora por vértice canonizado sob a troca de lado; vértices com
ambos os lados / um lado / nenhum; par não ordenado das contagens por lado; sequência de graus
do grafo `E`; componentes; triângulos; grau máximo e mínimo; regularidade; `E` completo; `E`
vazio; arestas do complemento; tamanho do suporte de âncoras; arestas de `E` dentro / cruzando
/ fora do suporte; `E` completo no suporte; código de âncora constante no suporte; a conjunção
"completo dentro e vazio fora"; presença de elemento com troca de lado no estabilizador; a
troca de lado pura fixando o representante; quantos membros da órbita a troca pura fixa;
tamanhos dos blocos de vértice sob a projeção do estabilizador; transitividade nos 4 vértices;
**multiconjunto das ordens dos elementos do estabilizador**; perfil local `(âncora, grau em E)`
por vértice canonizado; paridades de `nE`, `nA` e grau; `|O|` potência de 2; `grau − nE`; e os
pares `(suporte, nE)` e `(nA, nE)`.

### 3.1 Completude de `L` — declarada, e `L` **não** é completo

O critério de morte fala em "esgotados os rótulos que a enumeração produz". Torno isso
verificável dizendo o que ficou de fora, e não afirmando exaustão:

- **(a)** rótulos que exigem avaliar `χ` ou `W` em primos fora dos 7 congelados — o bundle não
  traz `W` como função, só 7 avaliações;
- **(b)** invariantes do estabilizador como **grupo abstrato** além da ordem e do multiconjunto
  de ordens de elemento: tipo de isomorfismo, reticulado de subgrupos, série de classes de
  conjugação. Esta é a lacuna que mais dói, porque o único rótulo estrutural que separa mora
  exatamente nessa vizinhança (§5);
- **(c)** qualquer rótulo que dependa de dado fora do bundle.

Rodadas usadas: **2**, como pré-registrado. Rodada 1 = colunas dos dados congelados (estrato 1
mais grau, `|O|`, `representante`). Rodada 2 = derivação a partir da definição do universo
(bloco I): perfil de fatores, grafo induzido por `E`, estabilizador e o que a ação produziu.
Não houve rodada 3.

---

## 4. `n_real`

`n_real = 33` (estrato 1: **30**; estrato 2: **3**). Saída, bloco 2, linhas 141–179.

Critério de separação, e ele é o mesmo para o alvo verdadeiro e para todo alvo nulo: **o
conjunto de valores do rótulo nas 5 é disjunto do conjunto de valores nas 24**.

**Os 30 do estrato 1**, todos circulares pelo argumento de §1.1: os 7 `T_O(p)`; os 7 `W(p)`;
`sinalT61`; vetor de sinais; `base_usada`; `rank`; vetor de coeficientes; os coeficientes de
índice 0, 1, 3, 4, 6, 7, 8, 9; contagem e suporte dos não nulos; vetor normalizado. Valores,
para leitura: `W(61) = -70224` nas 5 contra `+1008` nas 24; `base_usada = 10` nas 5 contra `6`
nas 24; `sinal(T_61) = -1` nas 5 contra `+1` nas 24.

**Os 3 do estrato 2:** `E-rep` (a máscara canônica), `E-perfilLocalCanon` (o perfil local por
vértice) e `E-ordensStab` (o multiconjunto das ordens dos elementos do estabilizador).

**Dois deles são vazios, e isso é medido, não julgado.** `E-rep` e `E-perfilLocalCanon` têm
**29 valores distintos nas 29 órbitas** — são injetivos. Um rótulo injetivo separa **qualquer**
subconjunto, inclusive os 118.755 de tamanho 5 (§5 mede exatamente isso: taxa `1.000`). Separar
o alvo verdadeiro com eles não é informação sobre o alvo verdadeiro.

Sobra **`E-ordensStab`**, único rótulo estrutural não vazio de `L` que separa a partição 24/5.

**31 dos 104 rótulos são constantes nas 29** e não induzem partição nenhuma. **46 dos 104 não
separam alvo nenhum dos 118.755** (`saida_analise.txt` **linha 309**, verbatim: *"rotulos que
nao separam alvo nenhum dos 118755: 46 de 104"*).

**Correção de denominador, aplicada em 2026-09-07 (achado 2 de `RC-T-077`, `menor`), conferida
contra a saída congelada antes de editar.** A redação anterior escrevia **68** e o descrevia
como *"nem o verdadeiro, nem qualquer um dos 118.755"*. O 68 é outro número: sai da **linha
232**, *"rotulos que nao separam alvo nenhum (nem o verdadeiro, nem qualquer nulo): 68"*, e
"nulo" ali são os **2.000 sorteados** de §5.1 — não o censo. Trocar 68 por 46 corrige uma
inflação de 48 % na seletividade aparente da varredura, justamente no parágrafo que existe para
dizer quão pouco os rótulos discriminam. Nada disso muda o veredito.

Dos 10 rótulos que este parágrafo nomeava como exemplo, **8 separam pelo menos um alvo no
censo** e só 2 são mudos nele — medido nas linhas 269-311 da saída congelada: `E-tamanho` 9,
`E-stabOrdem` 9, `E-edegSeq` 4, `E-nA` 3, `E-blocosVertice` 2, `E-grau` 1, `E-nE` 1,
`E-suporte` 1; mudos no censo: `E-transitivo` e `E-completoNoSuporte`. Os dez continuam na
lista dos **68 que não separam nenhum dos 2.000 nulos sorteados** (linha 233), e é essa a
afirmação que a fonte sustenta. A conexão com as anomalias A2 e A3 de T-075 permanece, com a
palavra corrigida pelo achado 4 abaixo: é **reconferência sobre a mesma implementação
congelada**, não medição independente.

---

## 5. Modelo nulo — os quatro passos, e depois o censo exato

### 5.1 O modelo nulo pré-registrado (obrigatório pelo bundle)

`M = 2000` alvos nulos (o piso do bundle é 200), subconjuntos de tamanho 5 sorteados
uniformemente das 29, **semente `20260820`**, PRNG `mulberry32`, sorteio Fisher-Yates. A
semente está fixa e declarada no script (`const SEMENTE = 20260820`). Nenhum dos 2000 alvos
sorteados coincidiu com o alvo verdadeiro. Saída, bloco 3.

| estrato | `n_real` | média nula | desvio | mín | máx | fração com contagem ≥ `n_real` |
|---|---|---|---|---|---|---|
| todos | 33 | 2,043 | 0,210 | 2 | 4 | 0,0000 |
| 1 — derivado de `T_O` | 30 | 0,000 | 0,000 | 0 | 0 | 0,0000 |
| 2 — estrutural | 3 | 2,043 | 0,210 | 2 | 4 | 0,0415 |

A média nula do estrato 2 é `2,043` porque os dois rótulos injetivos separam **todo** alvo:
a contagem de qualquer alvo já nasce em 2.

### 5.2 Censo exato — porque o espaço cabe e amostrar aqui é desnecessário

O sorteio acima é obrigatório e fica registrado. Mas `C(29,5) = 118.755` é pequeno, e há uma
identidade que dispensa amostragem: **um rótulo separa um alvo de tamanho 5 se e só se o alvo é
união de fibras inteiras do rótulo.** Enumerando os subconjuntos de fibras com soma de tamanhos
5 obtém-se, para cada rótulo, a lista **exata** dos alvos que ele separa; nenhum alvo fora
dessas listas é separado por rótulo algum. O censo reproduz `n_real = 33`, `30` e `3` no alvo
verdadeiro (três verificações `OK` na saída, linhas 241–243) — o que também confere o próprio
bloco 2 por caminho independente.

| estrato | `n_real` | média exata | máx exato | alvos com contagem ≥ `n_real` | fração exata |
|---|---|---|---|---|---|
| todos | 33 | 2,04146 | 33 | 1 de 118.755 | `8,421e-6` |
| 1 — derivado de `T_O` | 30 | 0,00144 | 30 | 1 de 118.755 | `8,421e-6` |
| 2 — estrutural | 3 | 2,04002 | 9 | 4.592 de 118.755 | `3,867e-2` |

Confirmação de que o censo está certo por conta à mão, e não só por concordar consigo mesmo:
`E-tamanho` (`|O|`) tem fibras de tamanhos `5,14,4,2,1,1,1,1`; os subconjuntos de fibras com
soma 5 são `{5}`, `{2}+3 dos 4 singletons` (4 modos) e `{4}+1 singleto` (4 modos), total **9** —
e o censo devolve 9. `E-ordensStab` tem fibras `5,14,4,1,1,1,1,1,1`, dando `1 + C(6,5) + 6 = 13`
— e o censo devolve 13.

### 5.3 Taxa exata por rótulo, e a conclusão que o bundle manda escrever

| rótulo | estrato | separa o alvo verdadeiro | alvos que separa | taxa exata |
|---|---|---|---|---|
| `E-rep` | 2 | **sim** | 118.755 | `1,000` |
| `E-perfilLocalCanon` | 2 | **sim** | 118.755 | `1,000` |
| `E-nAvsNE` | 2 | não | 4.157 | `3,500e-2` |
| `E-aCanon` | 2 | não | 265 | `2,231e-3` |
| `E-suporteVsNE` | 2 | não | 237 | `1,996e-3` |
| `E-parLados` | 2 | não | 27 | `2,274e-4` |
| 7× `A-T(p)`, `A-coefVetor`, `A-coef1/3/4` | 1 | **sim** | 13 | `1,095e-4` |
| **`E-ordensStab`** | **2** | **sim** | **13** | **`1,095e-4`** |
| `E-tamanho`, `E-stabOrdem` | 2 | não | 9 | `7,579e-5` |
| 7× `A-W(p)`, `A-base`, `A-rank`, `A-sinalT61`, e outros 8 | 1 | **sim** | 1 | `8,421e-6` |

**O número que a condição 4 do bundle manda comparar.** Removendo os dois rótulos vazios, o
estrato 2 fica com 41 rótulos, dos quais **1** separa o alvo verdadeiro (`E-ordensStab`). A
união dos alvos separados por **ao menos um** rótulo estrutural não vazio é de **4.592 dos
118.755**, isto é **3,87 %**. Essa é a fração de alvos sorteados que também receberiam a
sentença "algum rótulo estrutural o separa".

**3,87 % não é pequeno**, e **a redução de `L` que produz esse número é decisão minha,
pós-medição — não exigência do texto pré-registrado.** Declarado em 2026-09-07 (achado 3 de
`RC-T-077`, `menor`), conferido contra a saída congelada antes de editar:

- **sobre o `L` literal do pré-registro**, o passo 4 das `instrucoes.md` compara a fração de
  alvos nulos com contagem `≥ n_real` para o `L` **fixado antes de olhar** — os 104 rótulos,
  com `n_real = 33`. Esse número está impresso na linha 246 da saída: `todos|33|2.04146|33|1|`
  **`8.421e-6`**, e é **pequeno**. Pela letra do que foi pré-registrado, **a condição 4 não
  dispara**;
- **e ela não dispara por construção, o que a torna inútil aqui — isto é medição, não
  desculpa.** Na mesma linha 246, `max_exato = 33 = n_real`: o único alvo dos 118.755 que
  alcança a contagem `33` é **o próprio alvo verdadeiro** (linha 241, `censo reproduz n_real no
  alvo verdadeiro: obtido=33 esperado=33`), e a média sobre os 118.755 é `2,04`. A razão é que
  **30 dos 33** rótulos que contam para `n_real` são os circulares do estrato 1 — funções de
  `T_O`, que **define** a família B (§1.1). Nenhum alvo sorteado pode empatar com um limiar que
  só o alvo verdadeiro atinge, e por isso a fração sai `1/118.755` qualquer que fosse o achado
  estrutural. É a mesma doença de A1 e da classe que `OP-235` nomeia — ramo de critério que não
  pode disparar por construção —, agora no lado do critério de **sucesso** em vez do de morte.
  Registro como oportunidade (§10), e é este defeito, e não a letra da regra, que justifica ter
  reduzido `L`;
- **os 3,87 % vêm de um `L` reduzido depois da medição** — os 41 rótulos do estrato 2 sem os
  dois injetivos, com `n_real` recomputado para 1 (linhas 313-316: `estrato 2 sem os vazios: 41
  rotulos`, `alvos ... separados por AO MENOS UM rotulo estrutural nao vazio: 4592`,
  `fracao exata = 3.867e-2`). A redução é metodologicamente melhor que a regra original e
  empurra na direção **conservadora**, o oposto de conveniência — é o conteúdo de `OP-259`, que
  propus nesta mesma entrega. Mas é escolha do executor, feita depois de ver o resultado, e a
  redação anterior a apresentava como *"a regra pré-registrada [...] escrevo com a palavra que
  ela exige"*, o que atribuía ao pré-registro uma estatística que ele não define.

**Segunda correção, aplicada em 2026-09-07 (devolução formal `000021`, defeito 3;
`RC-T-077-r2` achado 1, `maior`): o `3,867e-2` agrega a UNIÃO sobre `L` e não distingue
especificidade.** A união responde *"algum rótulo estrutural separaria este alvo"*. A sentença
que o achado de fato recebeu é mais forte — *"um rótulo tão específico quanto `E-ordensStab`
separaria este alvo"* —, e as duas não têm o mesmo denominador. A decomposição, computada dos
mesmos censos congelados:

| recorte da união (estrato 2, sem os dois injetivos) | alvos | fração | alvo verdadeiro dentro |
|---|---|---|---|
| os 41 rótulos, como §8 publicava sozinho | 4.592 | `3,867e-2` | sim |
| só `E-nAvsNE` | 4.157 | `3,500e-2` | **não** |
| os 41 **sem** `E-nAvsNE` | 528 | `4,446e-3` | sim |
| os 21 com censo `≤ 13` (a taxa exata do próprio `E-ordensStab`) | 38 | `3,200e-4` | sim |

`E-nAvsNE` sozinho responde por **90,5 %** da união (`4.157/4.592`) e **não** separa o alvo
verdadeiro (`saida_analise.txt` linha 253, `E-nAvsNE|2|false|4157|118755|3.500e-2`, terceiro
campo `false`): ele infla o agregado sem ser comparável ao achado. Removê-lo derruba a união a
`4,446e-3`; restringir a especificidade a derruba a `3,200e-4`, que é `120,8` vezes mais rara
que `3,867e-2` (`4.592/38`).

Fonte regenerável dos quatro valores. Não abre arquivo nenhum além do script já congelado:
agrega de outra forma o **mesmo** `alvosPorRotulo` que `analise.js` (`sha256 8264a0f7…`) já
exporta, sem remedir nada. Rodar de `research/tarefas/T-077/`, como `node -e "<o bloco>"` ou
salvando o bloco num arquivo dessa pasta — nos dois casos o `require` relativo resolve para
`outbox/codigo/analise.js`. Conferido nesta volta pelas duas rotas:

```js
const A = require("./outbox/codigo/analise.js"), T = 118755;
const V = A.L.filter((l) => A.alvosPorRotulo.get(l.id).length === T).map((l) => l.id);
const nv = A.L.filter((l) => l.estrato === 2 && !V.includes(l.id));
const R = [...A.FAMILIA_B].sort((a, b) => a - b).join(",");
const c = A.alvosPorRotulo.get("E-ordensStab").length;   // 13
const U = (s) => { const u = new Set(); for (const l of s) for (const k of A.alvosPorRotulo.get(l.id)) u.add(k); return u; };
const peq = nv.filter((l) => { const q = A.alvosPorRotulo.get(l.id).length; return q > 0 && q <= c; });
for (const [n, s] of [["uniao dos " + nv.length, nv], ["so E-nAvsNE", nv.filter((l) => l.id === "E-nAvsNE")],
                      ["sem E-nAvsNE", nv.filter((l) => l.id !== "E-nAvsNE")], ["censo<=" + c + " (" + peq.length + " rotulos)", peq]]) {
  const u = U(s);
  console.log(n + " | " + u.size + " | " + (u.size / T).toExponential(3) + " | alvo verdadeiro: " + u.has(R));
}
```

Saída obtida em `node v26.7.0`, verbatim:

```
uniao dos 41 | 4592 | 3.867e-2 | alvo verdadeiro: true
so E-nAvsNE | 4157 | 3.500e-2 | alvo verdadeiro: false
sem E-nAvsNE | 528 | 4.446e-3 | alvo verdadeiro: true
censo<=13 (21 rotulos) | 38 | 3.200e-4 | alvo verdadeiro: true
```

Com as duas correções a frase que sustento é: **sobre o `L` reduzido, o rótulo estrutural
achado NÃO é estrutura pelo agregado que a condição 4 manda comparar** — um em cada 26
subconjuntos de tamanho 5 sorteados das 29 receberia *algum* separador estrutural —, **mas o
agregado não mede a especificidade do achado**: um em cada 3.125 (`118.755/38`) receberia um
separador tão específico quanto `E-ordensStab`, e é este o número comparável. A varredura
testou 41 rótulos estruturais contra um alvo fixo. O veredito permanece `inconclusivo` — o que
esta correção derruba é a **perna estatística** da frase, não a conclusão, e nada aqui promove
o achado: a razão de §5.3 e §8 para não promovê-lo (`max_exato = 33 = n_real`, limiar
inatingível por construção) é independente desta fração e continua de pé.

**Divergência que declaro em vez de publicar (papel §9.1).** `RC-T-077` achado 3 escreve, ao
justificar que nada disso muda o veredito, que *"o critério de sucesso do próprio executor (§1,
três condições) já barra `passou` de forma independente, pela terceira condição"*. **Não é o que
a medição diz, e não publico o erro.** A terceira condição de §1 é *"o rótulo não for função de
`T_O`"*; ela elimina os **30** do estrato 1 e **não** elimina `E-ordensStab`, que é função só da
máscara e da ação de `G` (§1.1, estrato 2). Conferido na saída congelada antes de editar:
`E-ordensStab` está no estrato `2` em todas as linhas em que aparece (91-123, 231, 268, 314,
327-329). Quem seria o candidato a barrá-lo é a **segunda** condição — a fração nula —, e é
exatamente a condição cuja leitura este achado 3 reabre. **Corrigido em 2026-09-08 (devolução
formal `000027`, defeito 2):** a redação anterior afirmava aqui que a segunda condição **barra**
`E-ordensStab`, e o parágrafo seguinte, na mesma seção, já dizia o oposto — sob o `L` literal a
fração é `8,421e-6` e a condição **não** dispara. Das três leituras publicadas, duas dizem
"pequena"; a única que barra é a do `L` reduzido, cujo `3,867e-2` esta mesma §5.3 retira logo
acima como agregado não comparável. Nenhuma condição de §1 barra `E-ordensStab` sob leitura que
sobreviva — e é isso, não um barramento, que o parágrafo seguinte diz inteiro. Registro a
consequência sem escondê-la e sem promover nada com ela.

**A consequência, dita inteira: sob a letra do pré-registro as três condições de §1 seriam
satisfeitas por `E-ordensStab`** — `n_real ≥ 1` (condição 1), fração nula pequena (condição 2:
`8,421e-6` sobre o `L` literal, e `1,095e-4` para o próprio `E-ordensStab`, linha 268) e não ser
função de `T_O` (condição 3). **Mantenho `inconclusivo` mesmo assim, e a razão não é modéstia:**
a condição 2 só sai "pequena" porque o limiar `n_real = 33` é inatingível por construção para
qualquer alvo que não seja o verdadeiro, como o item anterior mede. Trocar o veredito para
`passou` seria adotar, depois de ver o resultado, a leitura que produz o resultado mais
interessante, apoiada num teste que a própria entrega mede como incapaz de reprovar — o vício
que o bundle desta tarefa e `OP-235` existem para conter. **O veredito `inconclusivo` não muda
por isto.** **Corrigido em 2026-09-08 (devolução formal `000027`, defeito 2):** a redação
anterior fechava dizendo que o veredito "passa a repousar declaradamente numa decisão
pós-medição minha (a redução de `L`)" — e essa redução é exatamente o que produz o `3,867e-2`
retirado acima. O apoio correto é o que este próprio parágrafo acaba de medir e que **não**
depende da redução: o limiar `n_real = 33` é inatingível por construção para qualquer alvo que
não seja o verdadeiro, logo o critério de sucesso pré-registrado não pode reprovar e satisfazê-lo
não é evidência. As outras duas pernas estão em §8. Quem julga se elas se sustentam é o
`revisor-critico`; eu não as promovo.

Para o estrato 1 a mesma união dá **13 de 118.755** (`1,095e-4`), que **é** pequeno — e não
sustenta nada, porque é circular: a família B foi definida pela forma fechada de `T_O`, e medir
que `T_O` separa o conjunto definido por `T_O` é tautologia. O `p` pequeno aqui mede a rigidez
da tabela `T_O` (só 4 ou 5 valores distintos entre as 29), não descoberta.

---

## 6. Anomalias — reportadas antes de interpretar (§7 do papel)

### A1 — o critério de morte desta tarefa é insatisfazível por construção

- **Esperado:** que o ramo "nenhum rótulo particiona exatamente" fosse alcançável, já que é ele
  que faria a tarefa `falhar` com resultado.
- **Observado:** `representante` é coluna congelada da tabela (A) e é **injetivo** nas 29 —
  medido: `E-rep` separa **118.755 de 118.755** alvos, taxa `1,000`. Enquanto `representante`
  estiver entre "os rótulos que a enumeração de T-053 produz por órbita", o antecedente do
  critério de morte é falso para **todo** subconjunto de tamanho 5, e não só para este.
- **Por que é estranho:** as próprias `instrucoes.md` apontam `representante` como "o rótulo que
  NENHUMA medição anterior usou" e o congelam no bundle. O bundle entrega, no mesmo parágrafo,
  o rótulo indicado para a busca e o rótulo que torna o critério de parada inalcançável.
- **Teste que distingue defeito de fenômeno:** contar valores distintos de `representante` nas
  29. São 29. Um rótulo com uma fibra por órbita separa qualquer partição; nada de aritmético
  está envolvido. É defeito de formulação do critério, não fenômeno.
- Mesma classe de `OP-235`, `OP-250`, `OP-254` e `OP-255` ("ramo de critério de morte
  insatisfazível"), que a montagem me mandou conferir contra o critério desta tarefa antes de
  começar. Conferi. É a mesma. Proposta como oportunidade em `outbox/propostas.md`.

### A2 — `|Stab|` erra a partição em exatamente uma órbita, e é a 566

- **Esperado:** que a ordem do estabilizador, sendo a mais grosseira medida de simetria
  disponível, ou separasse ou errasse difusamente.
- **Observado:** `|Stab| ∈ {6, 8, 12, 24, 48}` para as **5** da família B, e `|Stab| ∈ {1, 2, 4}`
  para **23** das 24 da família A. A única exceção é a **órbita 566**, com `|Stab| = 8`. A regra
  "`|Stab| ≥ 6`" acerta 28 das 29 e erra uma.
- **Por que é estranho:** 566 é exatamente a órbita que T-075 já tinha isolado na anomalia A2 —
  `|O| = 6` na família A contra `|O| = 6` da órbita 28 na família B. A mesma órbita reaparece
  como obstrução única **no mesmo eixo, reescrito** — `|Stab| = 48/|O|` pelo teorema
  órbita-estabilizador, com `|G| = 48` —, e a única novidade é a refinação por multiconjunto de
  ordens de elemento. **Corrigido em 2026-09-07 (achado 1 de `RC-T-077`, `maior`), conferido
  contra a saída congelada antes de editar:** a redação anterior dizia "um eixo independente
  (simetria, não tamanho)", e a própria saída desta entrega mede que não é independente —
  `E-tamanho` e `E-stabOrdem` têm **o mesmo** censo `9` e **a mesma** taxa exata `7,579e-5`
  (`saida_analise.txt` linhas 269 e 270), porque `|Stab|` é função bijetiva de `|O|` e os dois
  rótulos induzem a mesma partição das 29. A linha 92 da saída já define `E-stabOrdem` como
  `|Stab_G(rep)| = 48/|O|`. Portanto a regra "`|Stab| ≥ 6` acerta 28 das 29 e erra a 566" é a
  mesma frase que "`|O| ≤ 8` acerta 28 das 29 e erra a 566", que é literalmente a anomalia A2 de
  T-075. A 566 é obstrução única em **um** eixo, não em dois, e A2 não confirma nada por um
  segundo caminho. Isto não toca o veredito `inconclusivo`, que não repousa em A2.
- **O que distingue as duas:** 28 e 566 têm a mesma ordem de estabilizador (8) e multiconjuntos
  de ordens de elemento diferentes — `1,2,2,2,2,2,2,2` para a 28 (todo elemento não trivial é
  involução) contra `1,2,2,2,2,2,4,4` para a 566 (há elementos de ordem 4). É **só** por isso
  que `E-ordensStab` separa e `E-stabOrdem` não.
- **Teste que distingue bug de fenômeno:** recomputar o estabilizador de 566 por força bruta
  sobre os 48 elementos de `G` e conferir contra `48/|O| = 48/6 = 8`. Feito, no próprio
  `analise.js`: bate. Não é bug de contagem.
- **Consequência para a leitura de `E-ordensStab`:** ele separa porque **5 das 6 órbitas cujo
  tipo de estabilizador é único entre as 29 são exatamente a família B** — e a sexta é a 566.
  A separação repousa inteiramente nessa coincidência de cardinalidade, e é isso que o censo
  quantifica em `13/118.755`.

### A3 — nenhum rótulo do estrato 2 separa 5 de 31, e nenhum foi testado nas 36 pelo estrato 1

Bloco 4 da saída: os três rótulos do estrato 2 que separam nas 29 (`E-rep`, `E-ordensStab`,
`E-perfilLocalCanon`) **também separam nas 36**, incluindo as 7 órbitas de comparação
(`102, 103, 224, 479, 491, 517, 547`). Isso responde a pergunta que a montagem mandou fazer: os
três separam 5 de 31, não apenas 5 de 24. Mas o estrato 1 **não é testável** nas 36, porque as
tabelas (A) e (B) não trazem `T_O` nem coeficiente para as 7 — limitação do bundle, registrada,
não contornada.

Registro adicional, medido no bloco 5: entre as 7 de comparação, `|Stab| ≥ 6` valeria também
para a **479** (`|Stab| = 8`) e a **491** (`|Stab| = 16`), o que degrada ainda mais a
quase-regra de A2 no universo de 36.

### A4 — 31 dos 104 rótulos são colunas constantes

`primos_presentes`, `status_gate`, `veredito` anti-`R-13`, `divisivel_por_p_menos_5`,
`predicoes_exatas`, `depende_de_massa_all_positive` e outras 25 têm um único valor nas 29.
Elas ocupam espaço de tabela sem discriminar nada. Não é anomalia aritmética; é observação
sobre o que as tabelas de T-053 conseguem e não conseguem distinguir dentro deste subconjunto.

---

## 7. `R-13` — a linha lida antes de concluir

`fontes-legadas/brain/.research/RETRACTIONS.md` linha 21 e `fontes-legadas/brain/REGISTRY.md`
linha 233, ambos congelados no bundle: `R-13` foi retratada por **erro semântico** — uma relação
que era identidade formal em `Z[p]`, sem conteúdo aritmético, e que sobreviveu a **cinco**
predições cegas out-of-sample com erro zero.

**Coordenada corrigida em 2026-09-08 (devolução formal `000027`, defeito 1), remedida por mim
antes de editar.** A redação anterior citava `legacy/brain/REGISTRY.md` **linha 232**, e as duas
metades estavam erradas. **(i) O número da linha:** na cópia congelada
`bundle/arquivos/fontes-legadas/brain/REGISTRY.md`, `sha256`
`c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26` (conferido por mim, bate com
`prova-contexto.md` linha 20), `awk 'NR==232'` devolve a linha de **`R-12`** ("4ª lei de `C-044`:
`H·T ~ (ln ln X)³`") e `grep -n "R-13"` devolve **233** — a única linha de `R-13` na tabela.
`bundle/instrucoes.md` linha 74 já escrevia `R-13` (linha 233), enquanto as linhas 162 e 165 do
mesmo arquivo escreviam 232: o bundle se contradiz e a entrega copiou o lado errado. **A
contradição do bundle não é conserto desta entrega** e já está na fila como `OP-662`; o que
conserto aqui é a coordenada que **eu** publiquei. **(ii) O prefixo do caminho:** `legacy/` não
existe no disco (`ls -d legacy` na raiz devolve `No such file or directory`); a raiz legada é
`fontes-legadas/`, exatamente como `bundle/instrucoes.md` linhas 594 e 596 já registram no
mapeamento durável. **O que não muda:** `RETRACTIONS.md` linha 21 **é** `R-13` — conferido por
mim na cópia congelada `bundle/arquivos/fontes-legadas/brain/.research/RETRACTIONS.md`, `sha256`
`662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`, que também bate com
`prova-contexto.md` (linha 22) —, os dois arquivos **estão** de fato congelados no bundle, e a
leitura desta seção sobrevive inteira. Nenhum número medido foi tocado.

Isto é diretamente o eixo desta tarefa, e a leitura muda a conclusão do estrato 1. Os 30 rótulos
derivados de `T_O` separam com fração nula `1,095e-4` — um número que, lido sozinho, pareceria
forte. Ele é exatamente o tipo de número que `R-13` produziu: acerto perfeito de uma relação
que é identidade formal, não fato aritmético. A família B é definida por `T_O = 2|O|(p-4)(p-5)u_C`;
que `T_O`, `W(p)`, `base_usada` e os coeficientes a separem é consequência algébrica dessa
definição, não medição sobre as órbitas. **Não trato a fração pequena do estrato 1 como
evidência.**

---

## 8. Estado de execução, e por que não é `passou` nem `falhou`

**Não é `falhou`.** O critério de morte pede que **nenhum** rótulo particione exatamente.
Trinta e três particionam. O antecedente é falso e o critério não disparou — e, por A1, ele não
podia disparar.

**Não é `passou`.** `passou` significaria que a execução satisfez o critério pré-registrado de
sucesso, que exigia as três coisas juntas: `n_real ≥ 1`, fração nula pequena, e o rótulo não
ser função de `T_O`. A terceira elimina os 30 do estrato 1. A **segunda** também elimina
`E-rep` e `E-perfilLocalCanon`.

**Corrigido em 2026-09-07 (devolução formal `000021`, defeito 1).** A redação anterior
atribuía essa eliminação à **primeira** condição, e a saída congelada diz o contrário: os dois
**separam** o alvo verdadeiro — `saida_analise.txt` linha 251 `E-rep|2|true|118755|118755|1.000e+0`
e linha 252 `E-perfilLocalCanon|2|true|118755|118755|1.000e+0`, terceiro campo `true` —, logo
**passam** `n_real ≥ 1` e compõem o próprio `n_real = 33` (linha 144). A tabela de §5.3 já
imprimia "separa o alvo verdadeiro: **sim**" para ambos, ao lado do texto que dizia o oposto.
Quem os barra é a **segunda** condição, a fração nula: eles separam **todos** os 118.755 alvos,
taxa exata `1,000`, o oposto de "pequena". Conferido por conta própria antes de editar, sobre
os mesmos censos congelados; nenhum número mudou.

Resta `E-ordensStab`, e **a segunda condição não o barra sob nenhuma leitura que sobreviva** —
corrigido em 2026-09-08 (devolução formal `000027`, defeito 2), remedido por mim antes de
editar. A redação anterior escrevia "a segunda condição o barra também: **3,87 %** dos alvos
sorteados também receberiam um separador estrutural", e o parágrafo imediatamente abaixo, escrito
na rodada anterior, **retira** exatamente esse `3,87 %` como estatística não comparável ao
achado. A afirmação ficava apoiada no único número que a própria entrega tinha acabado de
retirar. Esta entrega publica **três** leituras da fração de alvos nulos com contagem
`≥ n_real` (§1, condição 2), e **duas delas dizem "pequena"**:

| leitura de `L` | `n_real` | alvos com contagem `≥ n_real` | fração | fonte congelada | condição 2 |
|---|---|---|---|---|---|
| `L` literal do pré-registro, 104 rótulos | 33 | 1 de 118.755 | `8,421e-6` | `saida_analise.txt` linha 246, `todos\|33\|2.04146\|33\|1\|8.421e-6` | **satisfeita** |
| `L` reduzido pós-medição, 41 estruturais | 1 | 4.592 de 118.755 | `3,867e-2` | linhas 313-316 | não satisfeita |
| união restrita a censo `≤ 13`, 21 rótulos | 1 | 38 de 118.755 | `3,200e-4` | §5.3, bloco regenerável | **satisfeita** |

A única leitura que **não** satisfaz a condição 2 é a do meio, e é precisamente aquela cujo apoio
o parágrafo seguinte retira. Logo a frase antiga não tem, dentro desta entrega, estatística que a
sustente, e eu a retiro. **Isto é conserto de escopo declarado, não de número:** nenhum dos três
valores mudou, nenhum artefato pinado foi tocado, e o veredito `inconclusivo` **não** cai — o que
muda é qual perna o sustenta, e isso está três parágrafos abaixo.

**Esse `3,87 %`, porém, não é a estatística comparável ao achado — corrigido em 2026-09-07
(devolução formal `000021`, defeito 3; `RC-T-077-r2` achado 1, `maior`). A decomposição está
em §5.3 e é computável dos censos já publicados.** A união sobre os 41 estruturais responde
*"algum rótulo estrutural separaria este alvo"*; `E-nAvsNE` sozinho responde por **90,5 %**
dela (4.157 de 4.592) e **não** separa o alvo verdadeiro. Restrita a rótulos tão específicos
quanto o observado — censo `≤ 13`, a taxa exata do próprio `E-ordensStab` —, a fração é
**`3,200e-4`**, `120,8` vezes mais rara (`4.592/38`). O veredito segue `inconclusivo`: o que
cai é a **perna estatística** desta frase, não a conclusão.

**De onde esse `3,87 %` vem, corrigido em 2026-09-07 (achado 3 de `RC-T-077`) — leia §5.3
antes deste parágrafo.** Os **3,87 %** vêm de um `L` reduzido **depois** da medição (41 rótulos
estruturais, sem os dois injetivos, `n_real` recomputado para 1), e não do `L` literal do
pré-registro. Sobre o `L` literal — 104 rótulos, `n_real = 33` — a fração é `8,421e-6`,
**pequena**, e a condição 4 do bundle **não dispara**; sob essa leitura as três condições de §1
seriam satisfeitas por `E-ordensStab`. Não troco o veredito por isso, e §5.3 mede por quê: com
`max_exato = 33 = n_real` e a média em `2,04`, o único alvo dos 118.755 que alcança o limiar é
o próprio alvo verdadeiro, porque 30 dos 33 rótulos que compõem `n_real` são funções de `T_O`,
que **define** a família B. O teste literal não pode reprovar, logo aprovar nele não é
evidência.

**Em que o `inconclusivo` se apoia — corrigido em 2026-09-08 (devolução formal `000027`,
defeito 2).** A redação anterior fechava dizendo que `inconclusivo` "fica declaradamente apoiado
numa decisão minha, pós-medição, e não na letra da regra" — e essa decisão pós-medição é a
redução de `L` de 104 para 41, cujo produto é o `3,867e-2` que o parágrafo anterior retira. O
veredito ficava pendurado no apoio já retirado. Ele não precisa desse apoio: as três pernas que
o sustentam são medidas nesta entrega e **nenhuma delas depende do `3,867e-2`**.

1. **O critério de sucesso pré-registrado é degenerado — não pode reprovar.** É a medição do
   parágrafo acima e de §5.3: `max_exato = 33 = n_real` (linha 246 da saída), alcançado por
   **um** alvo dos 118.755, que é o próprio alvo verdadeiro (linha 241), porque 30 dos 33
   rótulos que compõem `n_real` são funções de `T_O`, que **define** a família B. Passar num
   teste que nenhum sorteio pode reprovar não é evidência de estrutura — mesma classe que
   `OP-235` nomeia, agora do lado do critério de sucesso. **Esta é a perna principal**, e ela
   sobrevive inteira à retirada do `3,867e-2`;
2. **`L` é declaradamente incompleto** (§3.1): ficaram de fora os invariantes do estabilizador
   como grupo abstrato além da ordem e do multiconjunto de ordens de elemento — e é exatamente
   nessa vizinhança que mora o único rótulo estrutural que separa. Um `L` que não esgota não
   autoriza `passou` nem dispara o critério de morte, que fala em "esgotados os rótulos";
3. **a separação sobrevivente tem explicação de contagem pura** (§5, A2): a `566` é obstrução
   única num eixo só, e `E-tamanho` e `E-stabOrdem` têm o **mesmo** censo `9` e a **mesma** taxa
   exata `7,579e-5` — a separação repousa numa coincidência de cardinalidade, não em mecanismo
   demonstrado.

Nenhuma das três é decisão pós-medição sobre o instrumento: são propriedades do que foi medido.
`inconclusivo` fica, apoiado nelas.

**É `inconclusivo`**, e a pergunta da `tarefa.md` fica onde estava: *o que separa a família A da
família B não está medido*. O que esta rodada acrescenta é que agora se sabe **por que** não
está, e o que exatamente teria de ser feito diferente:

1. `|O|` e grau não separam — **reconferência sobre a mesma implementação congelada** de T-075
   (§4). Corrigido em 2026-09-07 (achado 4 de `RC-T-077`, `menor`): a redação anterior dizia
   "medição independente da de T-075", e não é. O item (I) do bundle é
   `gate_orbitas_s1_311.js` **verbatim** — o mesmo código que produziu as tabelas de T-053 e a
   medição de T-075. Reconstruir as órbitas com ele e concordar com a coluna `tamanho_orbita`
   da tabela (A) é autoconsistência de **uma** implementação, e não exclui artefato de
   implementação comum às duas. O fato afirmado sobrevive — `RC-T-077` reimplementou a
   enumeração e o estabilizador por conta própria e obteve `divergencias tamanho vs CSV: 0` —,
   mas essa independência é do parecer, não desta entrega, e a palavra tinha de mudar;
2. mais 39 rótulos estruturais não separam **nenhum dos 2.000 nulos sorteados** (§4, lista da
   linha 233 da saída); no censo dos 118.755 os mudos são **46 de 104** (linha 309);
3. o único candidato estrutural não vazio é o **tipo de estabilizador**, e a única órbita que o
   força a ser tão fino quanto o multiconjunto de ordens de elemento é a **566** (A2). Corrigido
   em 2026-09-07 (achado 1 de `RC-T-077`, `maior`): a 566 é obstrução única **num eixo só**, e
   não em dois — `|Stab| = 48/|O|` é o mesmo eixo de `|O|` reescrito pelo teorema
   órbita-estabilizador, e `E-tamanho` e `E-stabOrdem` têm censo e taxa exata idênticos
   (`9`, `7,579e-5`). A novidade está **só** na refinação por multiconjunto de ordens de
   elemento, que é o que separa a 28 da 566;
4. o critério de morte, como escrito, não pode disparar (A1) — e §5.3 mede que **o critério de
   sucesso literal também não pode reprovar**, pela mesma anatomia, com o limiar `n_real = 33`
   atingido só pelo alvo verdadeiro.

---

## 9. Limitações e o que ficou fora

- **A base do objeto está `em_revisao` e tem parecer aberto contra si.** Todo `T_O`, todo
  coeficiente e a própria partição 24/5 vêm da `outbox/` de T-053, que não está concluída:
  veredito próprio `inconclusivo` e `RC-T-053` **aberta**, severidade `maior`. Se a enumeração
  de T-053 cair, esta tarefa cai junto. Declarado conforme o CONFLITO 1 da montagem.

  > **Errata datada de 2026-09-07** — o parágrafo acima descreve o estado do mundo em
  > 2026-08-20 e fica como está, porque registro datado não se reescreve. O que mudou desde
  > então, medido na remontagem desta rodada e registrado em
  > `bundle/prova-contexto.md`: `T-053` está **`concluida`** e `T-075` também; `RC-T-053`
  > (`maior`) está **`resolvida`**. **A parede do CONFLITO 1 caiu.** Duas ressalvas que
  > seguem de pé, e ambas são declaradas em vez de silenciadas: (a) existe um segundo parecer,
  > `RC-T-053-r2`, severidade `menor`, estado `aberta`; (b) o veredito de T-053 mudou de
  > `inconclusivo` para `passou` na volta de conserto de 2026-08-26, e isso é mudança de
  > **leitura** do critério pré-registrado dela, não de medição. **Nada disso move um número
  > desta entrega**, e a razão é medida, não presumida: os oito blocos de dados verbatim do
  > bundle (A–H) e os três de código e saída (I, L, M) foram reconferidos linha a linha contra
  > os CSV e o código vivos da outbox de T-053 e reproduzem com **zero** linhas ausentes; os
  > dados embutidos em `outbox/codigo/analise.js` foram cruzados com as mesmas fontes vivas
  > (29 linhas de `TAB_A`, 29 de `TAB_B`, 36 de `TAB_C`) com **zero divergências**; e
  > `node outbox/codigo/analise.js` reexecutado hoje (`node v26.7.0`, exit 0) devolve saída
  > **byte a byte idêntica** a `outbox/tabelas/saida_analise.txt` (`diff` vazio, 0 linhas
  > `FALHA`). A dependência muda de texto; o resultado, não.
- **`L` não é completo**, e a classe que ficou de fora é nomeada em §3.1. A lacuna (b) —
  invariantes do estabilizador como grupo abstrato — é a que mais importa, porque o único
  candidato estrutural mora nela.
- **O estrato 1 não é testável nas 36** (A3): o bundle não traz `T_O` para as 7 de comparação.
- **Não reenumerei nada de T-053 nem recalculei `T_O`.** Reconstruí o universo de órbitas a
  partir do código congelado (item I) — o que é conferência, não recálculo — e tomei os `T_O`
  como dados, conforme as `instrucoes.md`.
- **Não cruzei os dois universos de órbita** (CONFLITO 2): `rep 221` do universo de 512 máscaras
  do lab legado é objeto diferente de `orbita 221` daqui. As duas provas congeladas
  (`STV-PROVA-ORBITAS-4-2-POLINOMIAIS`, `STV-PROVA-ORBITAS-4-2-U`) classificam órbita por
  presença de `u` na forma fechada, que é precedente de **método** e não de resultado; não
  promovem nada e não foram usadas como fonte de rótulo.
- **O portão de precedência foi corrido pela montagem, não por mim**, e mede símbolo e não forma
  (`OP-247`, aberta). Ausência de precedente não é originalidade, e não a trato assim.
- **Nada aqui é claim.** Não promovi, não integrei, não escrevi em `obsidian/`.

---

## 10. Propostas

Em `outbox/propostas.md`, para o revisor confirmar ou recusar. Não julgo o que propus.

As cinco de 2026-08-20 já foram decididas por `agente-3` (`T-078` criada; 1, 2 e 5
encaminhadas e hoje `OP-258`, `OP-259` e `OP-260`; a 4 recusada, não selecionada — e não a
reabro, porque proposta recusada não volta para discussão nesta tarefa). Esta volta acrescenta
**uma**, a de número 6: *a condição 4 do modelo nulo não pode reprovar quando `n_real` é
inflado por rótulos circulares*. Ela é irmã de `OP-235`/`OP-258` pela classe (ramo de critério
inalcançável por construção) mas fica do lado do critério de **sucesso**, e é distinta de
`OP-259`, que mede contaminação do **nulo** por rótulo injetivo e não inflação do **limiar** por
rótulo circular. Deixo as duas nomeadas lado a lado para que quem decidir possa fundir se
julgar que é a mesma coisa — não decido isso.

E a de número **7**, que não é sobre ciência e sim sobre o sinal de encerramento:
`npm run research:preflight` rodado ao fim desta rodada devolve `[RESEARCH] FALHOU (1 erro(s))`
— `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`.
**Não é meu e não conserto** (contrato de despertar §6): o dossiê foi criado e commitado em
2026-09-06 (`cbb821fd`), está limpo na árvore de trabalho, e `T-077` não escreve em
`research/evidencias/`. Registro em vez de calar. Na mesma corrida há dois **avisos**, também
alheios: `research/migracao/propriedade.md` e
`research/revisoes/RC-T-159-r3-…md` mudaram fora do protocolo.

---

## 11. A estrutura abstrata deste resultado se aplica a outra frente? (papel §8)

**Sim**, e a estrutura é esta: *um teste de significância cujo limiar é calculado a partir do
próprio alvo que ele deveria checar deixa de poder reprovar quando parte dos preditores é
função da grandeza que define o alvo.* Aqui o limiar é `n_real = 33`, 30 dos 33 preditores são
funções de `T_O`, `T_O` define a família B, e o único dos 118.755 alvos que alcança o limiar é
o verdadeiro — a fração sai `1/118.755` independentemente do que a varredura tivesse achado.

**Frentes candidatas dentro deste projeto**, todas com o mesmo formato "varredura de muitos
rótulos contra um alvo fixo, com controle por embaralhamento do alvo":

- `T-078` (o estabilizador como subgrupo), que herda o desenho de varredura desta tarefa e cujo
  critério de morte já pede taxa exata **por rótulo** em vez de agregado — se essa formulação
  se mantiver, ela é imune por construção, e vale conferir se ela se mantém;
- as varreduras de candidato de `T-050` e `T-053`, onde o nulo de emparelhamento tem a mesma
  forma agregada.

**Custo real de testar:** baixo, e é aritmético — para cada varredura já entregue, recomputar a
fração usando `n_real` restrito ao estrato não circular, ou publicar a taxa exata por rótulo. O
dado necessário já está nas saídas congeladas dessas tarefas; não exige reenumerar nada.

**Risco de falsa analogia, declarado:** o defeito só existe quando `L` mistura preditores
circulares com preditores independentes **e** o teste agrega sobre `L` inteiro. Uma varredura
cujo `L` seja inteiramente independente do alvo não sofre disso, e um teste que já reporte por
rótulo também não. Transferência gera hipótese, não prova — não afirmo que as frentes acima
tenham o defeito, afirmo que têm o formato onde ele cabe e que a checagem é barata.

## research/tarefas/T-077/outbox/propostas.md

---
id: PROP-T-077
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-09-07
decidido_por: sub-agente-2-k
decididas: 7
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: criterio de morte de T-077 insatisfazivel porque representante e injetivo
- decidido_por: agente-3

- tipo: defeito
- porque: o criterio de morte de T-077 so dispara se NENHUM rotulo por orbita da enumeracao de T-053 particionar exatamente {28,221,226,550,563}, mas `representante` e coluna congelada da tabela (A) e tem 29 valores distintos nas 29 orbitas; medido em analise.js bloco 3B, o rotulo `E-rep` separa 118755 de 118755 alvos de tamanho 5, taxa exata 1,000, logo o antecedente do criterio e falso para TODO subconjunto de tamanho 5 e o ramo de falha e inalcancavel por construcao; agrava que as proprias instrucoes.md apontam `representante` como "o rotulo que NENHUMA medicao anterior usou", isto e, o bundle entrega no mesmo paragrafo o rotulo indicado para a busca e o rotulo que trava o criterio de parada; mesma classe de OP-235, OP-250, OP-254 e OP-255; ao nao registrar, a proxima varredura por rotulo herda um criterio que nao pode falhar e volta a gastar rodada para descobrir isso; papel-alvo sugerido: planejador
- origem: T-077

### oportunidade: condicao 4 do modelo nulo agrega sobre L e um unico rotulo injetivo contamina a estatistica
- decidido_por: agente-3

- tipo: defeito
- porque: a condicao 4 do modelo nulo pre-registrado das instrucoes.md manda comparar a fracao de alvos nulos com contagem maior ou igual a n_real, onde a contagem e o numero de rotulos de L que separam o alvo, mas basta UM rotulo injetivo em L para cravar a contagem de todo alvo em pelo menos 1 e deslocar a distribuicao inteira; medido em T-077: com `E-rep` e `E-perfilLocalCanon` (ambos injetivos) dentro de L, os 118755 alvos tem contagem maior ou igual a 2 por construcao, a media nula do estrato estrutural sobe a 2,040 e a fracao com contagem maior ou igual a n_real=3 vai a 3,867e-2 sem que nenhum rotulo informativo tenha participado; a medida que discrimina e a taxa EXATA por rotulo (fracao dos 118755 que aquele rotulo sozinho separa), que poe `E-rep` em 1,000 e `E-ordensStab` em 1,095e-4; ao nao registrar, toda tarefa de varredura futura montada com este texto vai reportar um agregado dominado por rotulos vazios; papel-alvo sugerido: montador-contexto
- origem: T-077

### tarefa: o estabilizador como subgrupo, e nao como ordem, contra a particao 24/5
- decidido_por: agente-3

- objetivo: a particao 24/5 das 29 orbitas sobreviventes e determinada pela classe de conjugacao do estabilizador Stab_G(O) em G = S4 x C2, e nao pela ordem dele
- morte: falha se, computadas a classe de conjugacao de Stab_G em G, o tipo de isomorfismo de Stab_G, a imagem de Stab_G em S4 e a imagem em C2 para as 29, nenhum desses quatro rotulos separar exatamente {28,221,226,550,563} contra as outras 24 com taxa exata de censo abaixo de 1e-3 sobre os 118755 alvos de tamanho 5 — e o censo e obrigatorio porque um rotulo fino o bastante separa qualquer coisa
- porque: T-077 mediu que `|Stab|` NAO separa e que o multiconjunto das ordens dos elementos de Stab separa, com taxa exata 13/118755; a diferenca entre os dois mora exatamente na lacuna (b) que T-077 declarou fora de L (invariantes do estabilizador como grupo abstrato alem de ordem e ordens de elemento), e e a unica direcao estrutural que a varredura deixou aberta; as 7 orbitas de comparacao das 36 (102, 103, 224, 479, 491, 517, 547) sao computaveis no mesmo eixo e entram como controle 5-contra-31
- origem: T-077

### tarefa: a orbita 566 e a unica obstrucao a |Stab| separar as familias
- decidido_por: agente-3

- objetivo: existe propriedade da acao de G, computavel so da mascara, que a orbita 566 tem e as 5 da familia B nao tem, e que explica por que 566 fica na familia A tendo |Stab| = 8 como a orbita 28
- morte: falha se, esgotados os invariantes que distinguem Stab(566) de Stab(28) como subgrupos de G, nenhum deles der veredito diferente para 566 e para as 5 da familia B — porque entao a exclusao de 566 nao e propriedade do estabilizador e a quase-regra "|Stab| >= 6" e coincidencia de 28 casos
- porque: T-077 mediu que "|Stab| >= 6" acerta 28 das 29 e erra exatamente uma, a orbita 566 (|Stab| = 8); 28 e 566 tem a MESMA ordem de estabilizador e multiconjuntos de ordens de elemento diferentes — 1,2,2,2,2,2,2,2 para a 28 (todo elemento nao trivial e involucao) contra 1,2,2,2,2,2,4,4 para a 566 (ha elementos de ordem 4); e a 566 ja era a orbita isolada pela anomalia A2 de T-075 (|O| = 6 na familia A contra |O| = 6 da orbita 28 na familia B), o que a poe como obstrucao unica em dois eixos independentes, tamanho e simetria
- origem: T-077

### oportunidade: 31 das colunas congeladas de T-053 sao constantes nas 29 sobreviventes
- decidido_por: agente-3

- tipo: registro
- porque: medido em analise.js bloco 2, 31 dos 104 rotulos de L tem um unico valor nas 29 e nao induzem particao nenhuma — entre eles `primos_presentes`, `status_gate`, `status_incompleto`, `residues_gate`, `veredito` anti-R-13, `residuos_fora_do_gate`, `divisivel_por_p_menos_5`, `anula_em_p5_u2_1`, `tem_modelo`, `depende_de_u`, `predicoes_exatas`, `depende_de_massa_all_positive`, `classe1`, `classe5` e `quasi_polinomio`; isso nao e defeito aritmetico, e sim medida de quanto as tabelas de T-053 conseguem discriminar DENTRO do subconjunto das 29: quase nada, porque foram construidas para discriminar as 29 contra as outras 543 orbitas; registrar poupa a proxima montagem de congelar sete tabelas para entregar quatro colunas informativas
- origem: T-077

### oportunidade: a condicao 4 do modelo nulo nao pode reprovar quando n_real e inflado por rotulos circulares
- decidido_por: sub-agente-2-k

- tipo: defeito
- porque: a condicao 4 do modelo nulo pre-registrado compara a fracao de alvos nulos com contagem maior ou igual a n_real, e n_real e a contagem de rotulos de L que separam o alvo VERDADEIRO — logo o limiar do teste e definido pelo proprio alvo que o teste deveria checar; quando parte de L e circular (funcao da grandeza que DEFINE o alvo), n_real absorve todos esses rotulos e o limiar sobe ate onde nenhum alvo sorteado alcanca, e a fracao sai minima por construcao, aprovando qualquer coisa; medido em T-077 na linha 246 de outbox/tabelas/saida_analise.txt: `todos|33|2.04146|33|1|8.421e-6`, isto e max_exato = 33 = n_real, media 2,04 sobre os 118755, e o UNICO alvo que alcanca 33 e o proprio alvo verdadeiro (linha 241, censo reproduz n_real no alvo verdadeiro: obtido=33 esperado=33), porque 30 dos 33 sao os rotulos do estrato 1, funcoes de T_O, que e a grandeza que define a familia B; consequencia concreta e ja materializada: sob a letra do pre-registro as tres condicoes do criterio de sucesso de T-077 seriam satisfeitas por E-ordensStab e o veredito viraria `passou` num teste que a propria entrega mede como incapaz de reprovar — o executor manteve `inconclusivo` reduzindo L depois da medicao, decisao pos-registro que RC-T-077 achado 3 cobrou com razao; e classe irma de OP-235 e OP-258 (ramo de criterio inalcancavel por construcao) mas do lado do criterio de SUCESSO, e e distinta de OP-259, que mede contaminacao do NULO por rotulo injetivo e nao inflacao do LIMIAR por rotulo circular — o curador que julgar duplicata deve olhar as duas antes de fundir; conserto que a montagem futura pode adotar: comparar a fracao usando n_real calculado SO sobre o estrato nao circular, ou publicar a taxa exata por rotulo em vez do agregado; papel-alvo sugerido: agente-cientifico
- origem: T-077 (segunda volta do executor, 2026-09-07)

### oportunidade: preflight falha por dossie C-020 preparado em 06/set com estado confirmado_no_escopo e rigor R2
- decidido_por: sub-agente-2-k

- tipo: defeito
- porque: `npm run research:preflight` rodado em 2026-09-07 ao fim de T-077 devolve `[RESEARCH] FALHOU (1 erro(s))` com a linha `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`; o dossie declara `estado_epistemico: confirmado_no_escopo`, `rigor: R2` e `modo_sustentacao: evidencia_computacional`, e validar.js exige R3 ou R4 para essa combinacao, logo ou o rigor esta subdeclarado ou o estado epistemico esta sobredeclarado e um dos dois tem de ceder; NAO e defeito desta rodada nem desta tarefa: o arquivo foi criado e commitado em 2026-09-06 (commit cbb821fd), esta limpo na arvore de trabalho e T-077 nao toca research/evidencias/; registro em vez de consertar porque o contrato de despertar secao 6 manda registrar e nao consertar o que nao e meu, e porque enquanto o preflight estiver vermelho toda rodada seguinte herda um sinal que nao distingue defeito novo de defeito herdado; ha ainda dois AVISOS na mesma corrida, tambem alheios a esta tarefa: research/migracao/propriedade.md e research/revisoes/RC-T-159-r3-...md mudaram fora do protocolo (digest nao bate com a ultima entrada do historico); nota de escopo: OP-007 (estado em_tarefa) fala de C-020 mas mede outra coisa — claim confirmado no registro sem evidencia que o sustente —, e nao cobre a contradicao rigor/estado do dossie preparado; papel-alvo sugerido: curador
- origem: T-077 (preflight de encerramento, 2026-09-07)

## Nota de agente-3 — a decisão anterior citava `T-001`, e isso era artefato de ferramenta

`propor.js confirmar` resolve o root das tarefas contra o `cwd` e não contra o `--task-dir`
recebido. Rodado de dentro de `research/tarefas/T-077/`, criou a tarefa em
`research/tarefas/T-077/research/tarefas/T-001/` e o contador de ID recomeçou em `T-001` — ID
que já pertence a uma tarefa de 2026-08-11. A árvore intrusa foi removida e a decisão foi
refeita da raiz do repositório com `--root research/tarefas`. A tarefa válida é a `T-078`
registrada abaixo; nenhuma outra foi criada. Defeito registrado como oportunidade.

## Decisão de agente-3 em 2026-08-20

- **criada** `T-078` — o estabilizador como subgrupo, e nao como ordem, contra a particao 24/5
- **recusada** 1 (criterio de morte de T-077 insatisfazivel porque representante e injetivo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (condicao 4 do modelo nulo agrega sobre L e um unico rotulo injetivo contamina a estatistica): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (a orbita 566 e a unica obstrucao a |Stab| separar as familias): nao selecionada pelo revisor
- **recusada** 5 (31 das colunas congeladas de T-053 sao constantes nas 29 sobreviventes): encaminhar por 'node research/ferramentas/oportunidades.js criar'

## Decisão de sub-agente-2-k em 2026-09-07

- **recusada** 6 (a condicao 4 do modelo nulo nao pode reprovar quando n_real e inflado por rotulos circulares): proposta de defeito sem '- classe:'; acrescente ao bloco uma linha como '- classe: nao-classificada' e confirme novamente
- **recusada** 7 (preflight falha por dossie C-020 preparado em 06/set com estado confirmado_no_escopo e rigor R2): nao selecionada pelo revisor

## research/revisoes/RC-T-053-o-veredito-inconclusivo-repousa-numa-ambiguidade-que-a-propr.md

---
id: RC-T-053
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-053
severidade: maior
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# RC-T-053 — o veredito inconclusivo repousa numa ambiguidade que a propria hipotese pre-registrada resolve: sob as duas leituras a entrega tinha resposta determinada, e nenhuma foi dada

## Contrato e execução

**Ator deste parecer: `agente-3`.** Registro no corpo porque `revisao-critica.js criar`
aceitou `--ator agente-3` e nao gravou campo nenhum no frontmatter — recorrencia direta de
`OP-108`/`OP-139`, que chegaram a esta ordem pela rota de oportunidades.

**Prometido** (`tarefa.md` + `outbox/hipotese-pre-registrada.md`, esta com sha registrado
antes de medir): que as orbitas de `D4` sob `G = S4 x C2` produzem, no gate completo em
`p = 61, 73, 89, 97`, ao menos um candidato que fecha, **nao e identidade formal em `Z[p]`**,
e sobrevive ao nulo de emparelhamento.

**Medido:** 571 orbitas + 27 agrupamentos ao gate; 256 + 4 fechamentos; nulo de 200
permutacoes; teste anti-`R-13` em aritmetica exata; explicacao rival do mecanismo; dependencia
de massa all-positive. Rigor declarado R2.

**A lacuna e uma so, e nao esta na medicao:** a entrega declara `inconclusivo` porque duas
leituras do controle decisivo discordam sobre 36 dos 256 fechamentos, e se recusa a arbitrar.
Sob **cada uma** das duas leituras, porem, a entrega tinha resposta determinada — e nao deu
nenhuma. Isso e achado 1.

**Reproduzi as medicoes antes de criticar.** Todos os numeros de titulo saem dos artefatos da
propria `outbox/`, recontados por mim linha a linha:

| afirmacao da entrega | recontagem independente | fonte |
|---|---|---|
| 256 FECHA / 315 FALHA em 571 | 256 / 315 | `gate_orbitas_s1_311.csv` |
| `primos_presentes = 4` e `COMPLETO` em todas | 571 / 571 | idem |
| 260 fechamentos persistem fora do gate | 260 linhas, todas `PERSISTE_FORA_DO_GATE` | `anti_r13_orbitas.csv` |
| FECHA&poli = 220, FECHA&~poli = 36, FALHA&poli = 0, FALHA&~poli = 315 | 220 / 36 / 0 / 315 | `polinomialidade_orbitas.csv` |
| 439 com forma fechada; FECHA&div = 249, FALHA&~div = 190 | 439; 249 / 190 | `mecanismo_divisibilidade.csv` |
| 439 de 439 se anulam em `(p,u^2) = (5,1)` | 439 / 439 | idem |
| os 36 sobreviventes | 36 linhas | `anomalia_36_sobreviventes.csv` |

E conferi a **unica formula fechada que a entrega publica**, por aritmetica minha e nao pela
dela: `T_O(p) = 48 (p-5)(p - 2 - 2u^2)` para a orbita 38 reproduz os **sete** valores medidos
de `T_38` — `24192, 172992, 149184, -295872, 446976, 444288, 67392` — incluindo os tres primos
fora do gate. A expansao nos coeficientes publicados (`480, -336, 480, 48, -96, 0`) tambem
confere termo a termo. Nao encontrei divergencia numerica em nenhum ponto que conferi.

## Achados

### Achado 1 — `maior`. O `inconclusivo` e mais fraco do que a propria evidencia da entrega permite

A entrega apresenta §7.1 e §7.2 como **duas leituras co-iguais** do controle decisivo e se
abstem (§8). Tres coisas medidas contradizem essa simetria:

1. **A hipotese pre-registrada ja escolhe o anel.** Ela define o criterio de sucesso como
   *"nao e identidade formal **em `Z[p]`**"* — a mesma formula que `RETRACTIONS.md` linha 21
   usa. "Identidade em `Z[p]`" e uma afirmacao sobre o anel de polinomios, que e exatamente o
   marcador de §7.2. A frase de §7.1 conclui o **mesmo predicado** ("o candidato e identidade
   formal em `Z[p]`") a partir de um **teste**: persistir fora do gate. Nao sao duas
   definicoes rivais; e uma definicao e uma operacionalizacao dela.
2. **A propria entrega mede que a operacionalizacao e invalida.** Persistir noutros primos e
   condicao *necessaria* de identidade polinomial, nao suficiente, e §7.2 exibe as 36
   testemunhas: fecham em 16/16 primos e **nao** sao polinomio em `p`, com o controle do
   ajustador passando (`220/220` seguem polinomio numa amostra disjunta). Uma regra de decisao
   que a mesma entrega demonstra gerar 36 falsos positivos nao pode empatar com a definicao
   que ela pretendia operacionalizar.
3. **O artefato compromete-se onde a prosa recua.** `saida_polinomialidade.txt` anota, de
   proprio punho do programa: `FECHA & ~polinomio = 36  <- unicos candidatos possiveis de
   conteudo aritmetico`. O codigo entregue adota §7.2; §8 diz nao adotar nenhuma.

E ha um ponto que fecha o argumento independentemente de qual leitura governe: **sob as duas,
a entrega tinha resposta.** Pela letra das Instrucoes, o criterio de sucesso **nao** e
satisfeito (260 de 260 colapsam) e a linha vertical de S1 encerra; pelo verbatim de `R-13`,
**e** satisfeito por 36. O que estava em aberto nao era o veredito sob um contrato, era **qual
contrato governa** — e isso e questao de montagem, nao de merito. A saida correta era relatar
o veredito sob o contrato que vincula o executor (as Instrucoes) e registrar a divergencia
como oportunidade; a entrega registrou a oportunidade e suprimiu os dois vereditos.

Isto **nao invalida medicao nenhuma**. Invalida a rotulagem do estado de execucao e a §8.

> **Menor conserto:** em §8, citar a formula pre-registrada "identidade formal **em `Z[p]`**",
> declarar qual das duas ela seleciona — ou, se a entrega sustenta que nao seleciona, dizer
> por que "em `Z[p]`" nao decide — e emitir o veredito sob o contrato que vincula o executor,
> mantendo a divergencia como oportunidade. Nenhuma medicao muda; muda o rotulo de §0 e a
> conclusao de §8.

### Achado 2 — `menor`. A "concordancia 100,00 %" de §7.3 soma um teorema a uma medicao, e omite o denominador

A tabela 2x2 de §7.3 tem uma celula que **nao poderia ser diferente**: se a forma fechada e
exata e `(p-5)` a divide identicamente, entao `T_O(p) = 0 mod (p-5)` em todo primo e o
candidato fecha **necessariamente**. Logo `FALHA & divisivel = 0` e consequencia algebrica,
nao resultado empirico. O conteudo empirico do quadro esta inteiro na outra celula —
`FECHA & nao divide = 0` — e essa sim e informativa.

Segundo ponto, de escopo: o quadro cobre as **439 de 571** orbitas que admitem forma fechada,
e explica **249 dos 256** fechamentos (97,3 %). As 7 orbitas sem forma fechada fecham o gate e
ficam fora do mecanismo. A frase *"o gate ... e um detector de divisibilidade por `(p-5)` na
forma fechada"* carrega, como escrita, um universal que a medicao nao cobre.

Registro que a **direcao** do diagnostico sobrevive: `FALHA & polinomio = 0` em 220 e um
resultado forte e independente desta objecao, e o controle do ponto contra o divisor
(439/439 se anulam em `(5,1)`, inclusive os 190 que falham) e o controle certo e passa.

> **Menor conserto:** marcar a celula `FALHA & divisivel` como forcada por algebra, trocar
> "concordancia 100,00 %" por "zero excecao na unica celula livre", e qualificar a frase do
> detector com o denominador (439 de 571 candidatos; 249 de 256 fechamentos).

### Achado 3 — `menor`. O gate de tautologia nao foi aplicado as formas fechadas em `(p, u^2)`, nem declarado inaplicavel

O gate de tautologia exige, antes de qualquer forma fechada que pretenda descrever quantidade
aritmetica subir a R2+, avaliar a formula em `p` **nao-primo** e verificar que ela **falha**
ali. §7.2 faz exatamente isso para os 220 polinomios em `p` (composto, negativo, zero —
`220/220` em cada braco), e o faz para **confirmar** a identidade. Para as **29** formas em
`(p, u^2)` — que sao as que a entrega exibe, incluindo a formula publicada da orbita 38 — a
avaliacao nao existe: conferi `outbox/codigo/modelo_p_u_blind.js` e ele nao tem nenhuma
avaliacao em `p` composto, negativo ou zero.

O gate e parcialmente aplicavel aqui, e por isso a omissao nao e automatica: `u` fica bem
definido em compostos `= 1 mod 4` com representacao unica como soma de dois quadrados
(`25 = 3^2 + 4^2`, `u = 3`), e ambiguo em outros (`65 = 1^2 + 8^2 = 4^2 + 7^2`). A entrega nao
roda nem o caso aplicavel nem declara a inaplicabilidade com a razao.

Atenuante que registro: a entrega **nao promove claim** sobre as 29 e diz explicitamente
(§7.5) que nao afirma conteudo aritmetico para elas. Por isso `menor` e nao `maior` — o gate
protege contra uma afirmacao que a entrega nao faz.

> **Menor conserto:** uma linha em §7.4 declarando que o gate de tautologia nao se aplica as
> formas em `(p, u^2)` porque `u` nao esta definido — ou e ambiguo — em `p` nao-primo, e que as
> 29 permanecem, por isso, nao testadas por ele. Rodar a avaliacao nos compostos de
> representacao unica e melhor, mas nao e condicao deste parecer.

### Achado 4 — `menor`. O ajuste em `(p, u^2)` e uma busca de modelo, e §7.4 nao diz isso

§7.4 apresenta *"Ajuste exato em 16 primos, predicao cega em 4"* como se a base fosse unica e
pre-declarada. `modelo_p_u_blind.js` tem, de fato, uma **escada de tres bases** (6, 10 e 15
monomios `p^i (u^2)^j`, graus totais 2, 3 e 4) e escolhe por candidato a menor que ajusta
exato. Um leitor de §7.4 nao consegue avaliar os graus de liberdade do "ajuste exato" sem
abrir o codigo.

Medi a distribuicao, e ela **favorece** a entrega — motivo pelo qual isto e `menor` e nao
`maior`: das 439 com modelo, **425 usaram a base de 6** e 14 a de 10; entre os 29
sobreviventes, **24 usaram 6** e 5 usaram 10. **Nenhum candidato precisou da base de 15**, e
`livres = 0` em todos (`rank` = tamanho da base). Com 16 primos de ajuste, isso significa 10
ou 6 restricoes satisfeitas exatamente **alem** do ajuste, mais 4 predicoes cegas. A omissao
custou credito a entrega, nao o inverso.

> **Menor conserto:** uma linha em §7.4 com a escada (6/10/15, escolhida a menor que ajusta
> exato) e a distribuicao medida (425/14/0 nas 439; 24/5/0 nos 29), mais `livres = 0`.

## Explicação rival

Tentei construir a explicacao mais barata que produziria os resultados de titulo sem que haja
qualquer conteudo, e a que existe **a propria entrega ja construiu e ja venceu**: os 43,5 % de
fechamento nao sao candidatos raros sobrevivendo ao acaso, sao o gate selecionando a favor de
divisibilidade identica por `(p-5)` — isto e, a favor do modo de falha de `R-13`. A entrega
levanta essa explicacao contra o proprio resultado, mede-a, e ela derruba 220 dos 256
fechamentos. Isto e o oposto de carimbo.

Restam **duas** explicacoes rivais que a entrega **nao** excluiu, e nenhuma e bloqueante:

1. **Para os 29:** forma fechada exata em `(p, u^2)` pode ser identidade formal num anel maior
   — `Z[p, u]` em vez de `Z[p]` — em vez de conteudo aritmetico. A entrega **declara** esta
   rival em §7.5, sem afirmar contra ela; nao esta excluida, e por isso os 29 nao sustentam
   nada. Nao e bloqueante porque a entrega nao afirma o contrario. E a rival que o achado 3
   torna testavel.
2. **Para as 7 sem forma fechada:** a explicacao mais barata para "fecha em 16/16 e nao cabe
   em base de grau <= 4" e que a base testada e curta demais, nao que haja residuo aritmetico.
   A entrega tambem nao afirma o contrario, e o registra como nao-medido.

Para os 220 nao ha rival mais barata a construir: a identidade esta confirmada onde a
interpretacao aritmetica nem existe (`p` composto, negativo e zero), que e o teste que fecha a
questao.

## O que não caiu

Ataquei o que segue e **nada caiu**:

- **Todos os numeros de titulo reproduzem** dos artefatos da `outbox/`, recontados por mim
  (tabela em "Contrato e execução"). Nao achei uma divergencia.
- **A formula publicada e correta.** `48 (p-5)(p - 2 - 2u^2)` reproduz os 7 valores medidos de
  `T_38`, incluindo 3 primos fora do gate, e a expansao nos coeficientes publicados confere.
- **As duas predicoes estruturais eram pre-registradas e se confirmaram**, com o teste certo:
  `W_S` constante na orbita em 114.688 pares (orbita, primo), **0 violacoes**, desvio maximo 0.
- **Ground truth do ajustador nos dois sentidos** — rejeita as bases de grau 2 e 3 para o alvo
  `|D4|` de grau 4, aceita a de grau 4, prediz `4/4` cegos, e da coeficientes de `u^2`
  exatamente zero, como tem de dar. Um ajustador que so aceita nao e ground truth; este
  rejeita.
- **O teste de polinomialidade nao tem escada nem sobreajuste:** interpolacao de Newton em 5
  primos (logo grau <= 4 sempre) e **11 predicoes cegas** decidindo. `315 + 36 = 351`
  rejeitados. Procurei folga aqui e nao ha.
- **O controle que separa o ponto do divisor e o controle certo e passa:** 439/439 modelos se
  anulam em `(5,1)`, inclusive os 190 que FALHAM — logo o discriminante nao pode ser o ponto.
- **O nulo e honesto sobre o proprio alcance.** Poder 1,000 por candidato e `p99,5` de
  resolucao com `M = 200`; e a entrega declara, sem ser cobrada, que o nulo **nao** separa
  estrutura aritmetica de identidade formal. Verificacao independente que corrobora §7.6:
  `padroes_ocupados = 16383` em `p = 61, 73, 89, 101` contra `16384` em `97, 109, 113` — exatamente
  os primos com `N_all_positive > 0`.
- **Pergunta 9 (afirmacao de ausencia sobre fonte externa) — passa.** As duas afirmacoes de
  sabor-ausencia da entrega estao explicitamente recuadas: *"nao encontrei sinal de que tenha
  avancado, mas ausencia de sinal num bundle congelado nao e evidencia"* e *"nao afirmo
  originalidade: o portao de precedencia mediu ausencia destes simbolos em tres arquivos,
  numa data"*. Nenhuma afirmacao de ausencia sem marcador.
- **Linguagem:** procurei *trivial, obvio, claramente, consequencia direta, basta ver* na
  entrega inteira. Nao ha ocorrencia que esconda ausencia de prova.
- **Nao houve promocao de claim**, nada escrito em `obsidian/` nem em `legacy/`, e a entrega
  registra por que os dois scripts congelados que montam caminho de saida nao foram executados
  de dentro da copia congelada.
- **A entrega relata contra si mesma** em tres pontos onde ninguem a cobraria: a previsao da
  montagem que **nao** se confirmou (§5, `OP-116` sob orbitas), o mecanismo que derruba 220 dos
  proprios fechamentos (§7.3), e o limite de `R-13` sobre predicao cega (§7.5).

**Nao encontrei defeito bloqueante.** Declaro isso como resultado, nao como endosso: os quatro
achados acima sao o que sobrou de uma tentativa de derrubar a entrega, e nenhum toca a
validade de uma medicao.

## Oportunidades

Confirmei as **6** propostas do executor (`propor.js confirmar --aceitar 1,2,3,4,5,6`). As
tres perguntas do papel passam em todas: cada uma nomeia o que no resultado a pediu, todas sao
deste lab, e as duas tarefas trazem criterio de morte com ramo falseavel.

- criadas `T-074` (as 7 orbitas sem forma fechada) e `T-075` (colisao de **forma**, nao de
  simbolo, com `C-074` por Somas de Jacobi);
- roteadas por mim, ja com corpo preenchido: `OP-234` (o gate seleciona a favor de identidade
  formal — `diretor`), `OP-235` (segundo ramo do criterio de morte insatisfazivel por
  construcao — `diretor`), `OP-236` (as duas leituras do anti-`R-13` sem arbitro —
  `montador-contexto`), `OP-237` (`zeros` constante zero por construcao — `montador-contexto`).

**Ressalva sobre `T-074`:** aceitei-a pelo criterio de morte, que e falseavel nos dois ramos,
mas registro que o **objetivo** como escrito e tautologico — *"admitem forma fechada ... **ou**
permanecem sem forma fechada conhecida"* esgota as possibilidades. Quem montar `T-074` deve
reescrever o objetivo na forma afirmativa; o criterio de morte ja esta correto e e ele que o
fluxo cobra.

**Duas recorrencias de defeito aberto, medidas nesta rodada, e nao registro duplicata de
nenhuma:**

- **`OP-150` reproduziu-se.** Aceitei as 6 propostas; `propor.js confirmar` gravou
  permanentemente **"recusada"** para as 4 do tipo oportunidade em `outbox/propostas.md`,
  linhas 60-63, exatamente o que `OP-150` mediu em `T-054`. Por isso as roteei a mao por
  `oportunidades.js criar`. Um leitor futuro de `propostas.md` lera "recusada" onde houve
  aceite — o registro permanente esta errado, e o certo esta aqui e nos quatro `OP-`.
- **`OP-108`/`OP-139` reproduziram-se.** `revisao-critica.js criar --ator agente-3` aceitou a
  flag e nao gravou ator nenhum no frontmatter deste parecer. Meu ator esta no corpo, no topo.

## Menor conserto

Nenhum achado e bloqueante, entao nao ha bloqueio a levantar — mas o parecer nao e carimbo,
e o achado 1 exige acao antes de a entrega ser lida como conclusiva:

1. **Achado 1 (`maior`, o unico que muda o que a entrega afirma):** citar em §8 a formula
   pre-registrada "identidade formal **em `Z[p]`**", declarar qual leitura ela seleciona (ou
   por que nao seleciona), e emitir o veredito sob o contrato que vincula o executor. Manter
   `OP-236` aberta como a divergencia de montagem que e. Nenhuma medicao muda.
2. **Achado 2 (`menor`):** marcar a celula forcada por algebra e qualificar o "detector" com o
   denominador (439 de 571; 249 de 256).
3. **Achado 3 (`menor`):** declarar em §7.4 a inaplicabilidade do gate de tautologia as formas
   em `(p, u^2)`, com a razao (`u` indefinido ou ambiguo em `p` nao-primo).
4. **Achado 4 (`menor`):** uma linha com a escada de bases e a distribuicao medida.

Os itens 2 a 4 sao redacao sobre medicao que ja existe. O item 1 e o unico que altera uma
conclusao — e a altera para **mais forte**, nao para menos.

## research/revisoes/RC-T-077-a-anomalia-a2-le-como-dois-eixos-independentes-o-que-e-um-so.md

---
id: RC-T-077
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
severidade: maior
estado: resolvida
ator: agente-3
origem: T-077 (revisao critica, agente-3)
criado_em: 2026-08-20
atualizado_em: 2026-09-07T12:30:28-03:00
---

# RC-T-077 — a anomalia A2 le como dois eixos independentes o que e um so: |Stab| = 48/|O| induz particao identica a de |O| nas 29, e a secao 4 afirma sobre os 118755 o que a propria saida mede sobre 2000 nulos e conta 46, nao 68

## Contrato e execução

Parecer de **mérito** por `agente-3`, papel `revisor-critico`. Não julgo conformidade e não
integro. Postura: refutar.

**Prometido** (`tarefa.md`): que a partição 24/5 das 29 órbitas sobreviventes de T-053 seja
determinada por algum rótulo por órbita disponível na enumeração, e não por tamanho nem por
grau. Critério de morte pré-registrado: falha se, esgotados os rótulos, nenhum particionar
exatamente `{28,221,226,550,563}` contra as outras 24.

**Medido pela entrega:** 104 rótulos varridos, `n_real = 33`, modelo nulo pré-registrado
(M=2000, semente 20260820) **mais** censo exato sobre os 118.755 subconjuntos de tamanho 5.
Veredito de execução declarado: `inconclusivo`, com recusa explícita de `passou` e de
`falhou`, sem promover claim.

**Reproduzi a entrega inteira, de duas formas.**

1. `node outbox/codigo/analise.js` na mesma máquina, `node v26.7.0`, exit 0: a saída é
   **byte a byte idêntica** à congelada em `outbox/tabelas/saida_analise.txt` (`diff` vazio),
   0 linhas `FALHA`. A entrega é reprodutível como afirma.
2. Script próprio, sem reusar `analise.js` (integral na última secção deste parecer): reconstruí as 572
   órbitas a partir de `FACTORS`/`transformFactor` do item (I), recomputei o estabilizador por
   força bruta sobre os 48 elementos de `G`, e escrevi meu próprio censo por união de fibras:

```
orbitas totais: 572   soma tamanhos: 16384
divergencias tamanho vs CSV: 0
|Stab| == 48/|O| em todas: true
E-tamanho:    separa alvo? false   censo= 9
E-stabOrdem:  separa alvo? false   censo= 9
E-ordensStab: separa alvo? true    censo= 13
E-rep:        separa alvo? true    censo= 118755
particao(|O|) === particao(|Stab|): true
fibras |O| tamanhos:          14,5,4,2,1,1,1,1
fibras ordensStab tamanhos:   14,5,4,1,1,1,1,1,1
ordens 28 : 1,2,2,2,2,2,2,2      ordens 566: 1,2,2,2,2,2,4,4
```

Todo número de cabeçalho da entrega bate com medição minha independente. **A lacuna não está
na medição.** Está em quatro frases que a entrega escreve ao lado dos números e que os números
não sustentam — e a mais séria é a leitura da anomalia A2.

## Achados

### 1 — `maior` — a anomalia A2 chama de "eixo independente" o mesmo eixo, reescrito

`outbox/resultado.md`, §6/A2, verbatim: *"A mesma órbita reaparece como obstrução única em um
eixo independente (simetria, não tamanho)."*

Não é eixo independente. Pelo teorema órbita-estabilizador, `|Stab| = |G|/|O| = 48/|O|` para
todo membro de toda órbita — e o próprio `analise.js` confere isso por força bruta na 566 e o
acha correto. `|Stab|` é função **bijetiva** de `|O|`, logo os dois rótulos induzem a **mesma
partição** das 29. Medido por mim, sem reusar o código da entrega:

```
|Stab| == 48/|O| em todas: true
particao(|O|) === particao(|Stab|): true
E-tamanho censo=9    E-stabOrdem censo=9
```

A própria entrega carrega a evidência disso e não a lê: em §5.3 `E-tamanho` e `E-stabOrdem`
estão na mesma linha, com taxa exata idêntica `7,579e-5`.

Consequência: a regra *"`|Stab| >= 6` acerta 28 das 29 e erra a 566"* é a mesma frase que
*"`|O| <= 8` acerta 28 das 29 e erra a 566"* — e esta última é literalmente a anomalia A2 de
T-075, a que originou esta tarefa. A2 não confirma nada por um segundo caminho: reescreve o
primeiro. A 566 é obstrução única em **um** eixo, não em dois.

Não derruba a conclusão `inconclusivo`, que não repousa em A2. Derruba a leitura de A2 — e
derrubava também a proposta 4 do executor, que pedia tarefa nova tendo essa coincidência de
dois eixos como motivo declarado.

**Menor conserto:** trocar "eixo independente (simetria, não tamanho)" por "o mesmo eixo,
reescrito — `|Stab| = 48/|O|` —, e a única novidade é a refinação por multiconjunto de ordens
de elemento"; ajustar §8 item 3 na mesma direção. Uma frase, sem remedir nada.

### 2 — `menor` — §4 afirma sobre o censo o que a saída mede sobre 2.000 nulos, e o número certo está impresso

`outbox/resultado.md`, §4, verbatim: *"**68 dos 104 não separam alvo nenhum** — nem o
verdadeiro, nem qualquer um dos 118.755."*

O 68 vem da linha 232 da saída, que diz outra coisa: *"rotulos que nao separam alvo nenhum
(nem o verdadeiro, nem qualquer nulo): 68"* — "nulo" ali são os **2.000 sorteados**. O número
do censo está impresso 78 linhas abaixo, na linha 310: *"rotulos que nao separam alvo nenhum
dos 118755: **46** de 104"*.

Dos 10 rótulos que §4 nomeia como exemplo dos "68 mudos", **8 separam pelo menos um alvo no
censo**: `E-tamanho` 9, `E-stabOrdem` 9, `E-edegSeq` 4, `E-nA` 3, `E-blocosVertice` 2,
`E-grau` 1, `E-nE` 1, `E-suporte` 1. Só `E-transitivo` e `E-completoNoSuporte` são mudos no
censo.

Não altera a conclusão, e o erro é de leitura da própria fonte, não de medição — mas infla a
seletividade aparente da varredura em 48 % (68 contra 46) num parágrafo que existe justamente
para dizer quão pouco os rótulos discriminam.

**Menor conserto:** trocar 68 por 46 e citar a linha 310; ou manter 68 e escrever "não separam
nenhum dos 2.000 nulos sorteados", citando a linha 232.

### 3 — `menor` — §5.3 atribui à regra pré-registrada uma estatística que ela não define

`outbox/resultado.md`, §5.3, verbatim: *"Pela regra pré-registrada nas `instrucoes.md`, passo
4, escrevo com a palavra que ela exige: o rótulo estrutural achado NÃO é estrutura."*

O passo 4 das `instrucoes.md` compara "a fração de alvos nulos com contagem `>= n_real`", com
`L` sendo o conjunto **fixado antes de olhar**. Sobre esse `L`, a própria entrega mede
`8,421e-6` (censo) e `0,0000` (amostra) — **pequeno**. Pela letra do que foi pré-registrado, a
condição 4 não dispara.

Os 3,87 % vêm de um `L` reduzido **depois** da medição (41 rótulos, os dois injetivos
removidos) com `n_real` recomputado para 1. A redução é metodologicamente melhor que a regra
original — é o conteúdo de `OP-259`, que registrei — e empurra na direção conservadora, o
oposto de conveniência. Mas é decisão do executor, pós-registro, e a entrega a apresenta como
exigência do texto pré-registrado.

Nada disso muda o veredito: o critério de sucesso do próprio executor (§1, três condições) já
barra `passou` de forma independente, pela terceira condição.

**Menor conserto:** uma frase declarando que a redução de `L` é do executor e pós-medição, e
que sobre o `L` literal do pré-registro a condição 4 não dispara — como `OP-259` registra.

### 4 — `menor` — "medição independente" descreve uma reconferência da mesma implementação

`outbox/resultado.md`, §8 item 1: *"`|O|` e grau não separam — confirmado por medição
independente da de T-075."*

O item (I) do bundle é `gate_orbitas_s1_311.js` **verbatim** — o mesmo código que produziu as
tabelas de T-053 e a medição de T-075. Reconstruir as órbitas com ele e concordar com a coluna
`tamanho_orbita` da tabela (A) é autoconsistência de uma implementação, não independência, e
não exclui artefato de implementação comum às duas (pergunta 2 do papel).

O fato afirmado **sobrevive**: reimplementei a enumeração e o estabilizador por conta própria e
obtive os mesmos números (`divergencias tamanho vs CSV: 0`). É a palavra que não cabe.

**Menor conserto:** trocar "medição independente" por "reconferência sobre a mesma
implementação congelada".

## Explicação rival

**Para o único positivo estrutural (`E-ordensStab`), a explicação rival mais barata é de
contagem pura, e a entrega a construiu, mediu e adotou** — por isso não é achado.

Das 29 órbitas, exatamente **6** têm multiconjunto de ordens de estabilizador que ocorre uma só
vez (fibras `14,5,4,1,1,1,1,1,1`: seis singletons). Cinco delas são a família B; a sexta é a
566. Qualquer rótulo fino o bastante para singularizar essas 6 e grosso o bastante para não
quebrar as outras 23 separa a família B, sem que nada aritmético participe. Conferi as fibras
por conta própria e batem. A entrega diz isto em A2 e quantifica em `13/118755`.

**A explicação rival que a entrega NÃO excluiu** é a do achado 1: que `E-ordensStab` seja
apenas `|O|` — o rótulo que T-075 já descartara — refinado um degrau. É exatamente o que é:
`|Stab| = 48/|O|`, e `E-ordensStab` refina `|Stab|` separando a 566 da 28. Lido assim, a
varredura não achou eixo novo; achou o eixo velho com uma casa decimal a mais. Não é
bloqueante porque a conclusão da entrega já é negativa e essa leitura só a torna mais negativa
— mas é a leitura correta, e é a que `T-078` tem de carregar.

Para o estrato 1 a explicação rival é a tautologia, e a entrega a declarou **antes** de medir
(§1.1) e a aplicou contra o próprio resultado (§7): a família B foi *definida* pela forma
fechada de `T_O`, logo `T_O`, `W(p)`, `base_usada` e os coeficientes a separarem é
consequência algébrica, não medição. O `1,095e-4` do estrato 1 não sustenta nada, e a entrega
diz isso com todas as letras.

## O que não caiu

Muita coisa, e vale dizer o que é.

- **Reprodutibilidade exata.** `node outbox/codigo/analise.js` devolve saída byte a byte
  idêntica à congelada, exit 0, 0 linhas `FALHA`. Sem rede, sem arquivo externo, dado de
  entrada embutido verbatim do bundle.
- **Ground truth.** As 8 conferências do bloco 0 (ordem de `G`, 14 fatores, as 7 classes de
  `classify_pair`, 572 órbitas, soma 16384, as 29 e as 36 contra as tabelas congeladas,
  `W(61)` com 2 valores) rodam **antes** de qualquer resultado e abortam com `exit(1)` se
  falharem. Refiz as principais por fora: nenhuma falha.
- **Constância na órbita.** Todo rótulo do estrato 2 é avaliado em todos os membros das 29 e
  tem de sair constante — 31 rótulos, zero variações. Sem esse controle a varredura inteira
  estaria envenenada, e ele foi feito.
- **A identidade do censo está certa.** "Um rótulo separa um alvo de tamanho 5 se e só se o
  alvo é união de fibras inteiras do rótulo" é verdadeiro sob o critério de separação usado.
  Reimplementei o censo com ela: 9, 13 e 118.755 batem.
- **A1 é achado do executor, e é correto.** `representante` é injetivo nas 29 e `E-rep` separa
  118.755 de 118.755, taxa `1,000`; o critério de morte da tarefa não podia disparar.
  Confirmei por medição própria. Registrado como `OP-258`.
- **A leitura de `R-13` (§7) é fiel à fonte.** Conferi `RETRACTIONS.md` linha 21 e
  `REGISTRY.md` linha 232, ambos congelados no bundle: erro semântico, identidade formal em
  `Z[p]`, 5 predições cegas com erro zero. A entrega usa isso **contra** o próprio estrato 1,
  que é o uso correto.
- **Gate de tautologia (§3 do papel): não se aplica e não foi burlado.** Nenhuma fórmula
  fechada nova sobe a R2+ aqui; o que havia de tautológico é o estrato 1, e a entrega o marcou
  como tautológico por conta própria.
- **A recusa de `passou` e de `falhou` é honesta.** Com `n_real = 33` e fração nula
  `8,421e-6` sobre o `L` pré-registrado havia um caminho de leitura que produzia "passou"; o
  executor não o tomou e argumentou contra si. É o oposto do defeito que o modelo nulo existe
  para pegar.
- **Nenhuma afirmação de ausência sobre fonte externa não lida (pergunta 9).** A entrega
  atribui o portão de precedência à montagem e escreve que ausência de precedente não é
  originalidade. As fontes que cita estão todas no bundle; conferi.
- **Nenhum claim promovido, nada escrito em `obsidian/` ou `legacy/`.** As únicas escritas são
  as quatro da `outbox/`, e as duas extras estavam autorizadas pelo `outbox_opcional` do
  manifesto.

## Menor conserto

Este parecer é `maior`, não `bloqueante`: a conclusão `inconclusivo` se sustenta e a medição
está certa. O que não cabe no rigor declarado são quatro frases, e as quatro se consertam sem
remedir nada:

1. §6/A2 e §8 item 3: "eixo independente (simetria, não tamanho)" → "o mesmo eixo, reescrito
   (`|Stab| = 48/|O|`); a novidade é só a refinação por ordens de elemento";
2. §4: "68 ... nem qualquer um dos 118.755" → "46 no censo (saída, linha 310)", ou manter 68 e
   dizer "dos 2.000 nulos sorteados (linha 232)";
3. §5.3: declarar que a redução de `L` é do executor e pós-medição, e que sobre o `L` literal
   do pré-registro a condição 4 não dispara;
4. §8 item 1: "medição independente" → "reconferência sobre a mesma implementação congelada".

Feitas as quatro, não me resta achado contra esta entrega.

## Oportunidades

Registradas nesta rodada, com corpo preenchido e histórico no mesmo ato. A fila de triagem
(`research/projecoes/fila-oportunidades.md`) foi regenerada com `oportunidades.js fila`, e as
cinco aparecem nela:

- `OP-258` — o critério de morte de T-077 é insatisfazível por construção (`representante` é
  injetivo; `E-rep` separa 118.755 de 118.755). Proposta 1 do executor, aceita.
  `papel_alvo: planejador`. Mesma classe de `OP-132`, `OP-254` e `OP-255`;
- `OP-259` — a condição 4 do modelo nulo agrega sobre `L` inteiro e um único rótulo injetivo
  crava a contagem de todo alvo. Proposta 2 do executor, aceita.
  `papel_alvo: montador-contexto`. É a base documental do achado 3;
- `OP-260` — 31 dos 104 rótulos são constantes nas 29: sete tabelas congeladas entregam quatro
  colunas informativas. Proposta 5 do executor, aceita. `papel_alvo: montador-contexto`;
- `OP-261` — `propor.js confirmar` resolve o root das tarefas contra o `cwd` e não contra o
  `--task-dir` recebido: rodado de dentro de `T-077/`, criou a tarefa em
  `T-077/research/tarefas/T-001/` com o contador de ID recomeçando em `T-001`, ID que já
  pertence a uma tarefa de 2026-08-11. Medido por mim nesta rodada; a árvore intrusa foi
  removida, a decisão refeita da raiz com `--root research/tarefas` (que produziu `T-078`) e a
  nota ficou em `T-077/outbox/propostas.md`. `papel_alvo: revisor-critico`.

- `OP-262` — `projetar.js` lê `obsidian/brain/REGISTRY.md` e o diretório `obsidian/` não existe
  mais (o legado está em `legacy/brain/`): a regeneração aborta com `ENOENT` antes de escrever,
  e `graph.json`, `index.md` e `index.html` estão congelados em 2026-08-15, `fronteiras.md` e
  `objetivos.md` em 2026-08-12. `preflight` passa, porque valida documentos e não a atualidade
  das projeções. Achado meu, fora do alvo desta tarefa, medido ao tentar levar as quatro
  oportunidades acima à fila de triagem. `papel_alvo: diretor`. Não é `OP-134`: ali falta um
  passo, aqui a regeneração é impossível.

Reencontrados, sem registrar duplicata:

- `OP-150` (aberta) — `propor.js confirmar` grava "recusada" para proposta do tipo
  `oportunidade` **mesmo quando aceita** pelo revisor. Aconteceu de novo: aceitei 1, 2 e 5 e o
  registro permanente diz "recusada" nas três, com o encaminhamento ao lado. As três estão
  criadas;
- `OP-108` / `OP-139` (abertas) — `revisao-critica.js criar` ignorou o `--ator agente-3` que
  passei e gravou `origem: revisao critica avulsa` sem campo `ator`. Corrigi o front matter à
  mão para `ator: agente-3` e `origem: T-077 (revisao critica, agente-3)`, como o precedente
  `RC-T-076`. Medição nova para as duas, não oportunidade nova;
- `OP-248` (aberta) — o papel manda escrever o parecer na `outbox/` da tarefa,
  `revisao-critica.js` grava em `research/revisoes/` e a allowlist da outbox recusa o arquivo.
  Segui a ferramenta, como toda a série `RC-*` anterior.

**Decisão sobre as propostas do executor** (§12 do papel): aceitas 1, 2, 3 e 5; recusada a 4.
A 3 virou `T-078`. A 4 — *"a órbita 566 é a única obstrução a `|Stab|` separar as famílias"* —
foi recusada por duas razões: (a) o motivo declarado é a coincidência "em dois eixos
independentes, tamanho e simetria", que o achado 1 mede como um eixo só; (b) o objeto já cabe
dentro do critério de morte da proposta 3, aceita — qualquer rótulo que separe dá veredito
sobre a 566 como subproduto, e se nenhum separar, a proposta 4 morre junto. Duas negativas.

## Anexo — o script de verificação do revisor, integral

Embutido aqui porque a `outbox/` de T-077 não me aceita arquivo (`OP-248`/`OP-249`, abertas) e
número sem fonte vira suspeito. Roda sozinho, sem argumento, sem rede e sem ler arquivo: as
definições vêm do item (I) do bundle e as duas colunas de referência da tabela (A) estão
embutidas.

```js
// verificacao independente do critico (agente-3) — nao reusa analise.js
const N=14, NMASK=1<<N;
const FACTORS=[];
for(let i=0;i<4;i++){FACTORS.push(["A",i,0]);FACTORS.push(["A",i,1]);}
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)FACTORS.push(["E",i,j]);
const KEY=f=>f.join("|"); const INDEX=new Map(FACTORS.map((f,i)=>[KEY(f),i]));
function tf(f,perm,swap){const[k,a,b]=f;if(k==="A"){let s=b;if(swap)s=1-s;return["A",perm[a],s];}
 const i=perm[a],j=perm[b];return["E",Math.min(i,j),Math.max(i,j)];}
function perms(a){if(a.length<=1)return[a];const r=[];for(let i=0;i<a.length;i++){const rest=[...a.slice(0,i),...a.slice(i+1)];for(const q of perms(rest))r.push([a[i],...q]);}return r;}
const G=[];
for(const p of perms([0,1,2,3]))for(const sw of [false,true])G.push(FACTORS.map(f=>INDEX.get(KEY(tf(f,p,sw)))));
if(G.length!==48) throw new Error("G nao tem 48");
const permMask=(g,m)=>{let r=0;for(let i=0;i<N;i++)if(m&(1<<i))r|=(1<<g[i]);return r;};
const pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
// orbitas
const orbId=new Int32Array(NMASK).fill(-1); const orbs=[];
for(let m=0;m<NMASK;m++){if(orbId[m]!==-1)continue;const id=orbs.length;const mem=new Set();
 for(const g of G)mem.add(permMask(g,m));for(const s of mem)orbId[s]=id;
 orbs.push({id,rep:m,grau:pc(m),membros:[...mem].sort((a,b)=>a-b)});}
console.log("orbitas totais:",orbs.length,"soma tamanhos:",orbs.reduce((s,o)=>s+o.membros.length,0));
// ordem de um elemento de G (permutacao de 14 indices)
function ordem(g){let cur=g.map((_,i)=>i);let k=0;
 while(true){cur=cur.map((_,i)=>g[cur[i]]);k++;if(cur.every((v,i)=>v===i))return k;}}
const ORD=G.map(ordem);
const CINCO=[28,221,226,550,563];
const AS29=[28,37,38,41,45,88,98,100,217,220,221,222,223,225,226,231,253,306,346,380,411,431,499,503,512,550,553,563,566];
// tabela A: orbita->representante
const REP={28:271,37:283,38:287,41:307,45:319,88:781,98:797,100:799,217:2821,220:2831,221:2837,222:2838,223:2839,225:2847,226:2879,231:2885,253:3023,306:3349,346:3439,380:3860,411:3925,431:3965,499:7952,503:7957,512:7989,550:16128,553:16133,563:16213,566:16218};
const TAM={28:6,37:48,38:24,41:24,45:12,88:48,98:48,100:48,217:24,220:12,221:8,222:24,223:24,225:24,226:4,231:24,253:12,306:48,346:24,380:24,411:24,431:24,499:24,503:24,512:24,550:1,553:12,563:2,566:6};
const rows=AS29.map(id=>{
  const o=orbs[orbId[REP[id]]];
  const stab=[]; for(let gi=0;gi<48;gi++) if(permMask(G[gi],o.rep)===o.rep) stab.push(gi);
  const ordens=stab.map(gi=>ORD[gi]).sort((a,b)=>a-b).join(",");
  return {id, tam:o.membros.length, tamCSV:TAM[id], stab:stab.length, ordens};
});
let bad=rows.filter(r=>r.tam!==r.tamCSV);
console.log("divergencias tamanho vs CSV:",bad.length);
console.log("|Stab| == 48/|O| em todas:",rows.every(r=>r.stab===48/r.tam));
// funcao separa
const idx=new Map(AS29.map((v,i)=>[v,i]));
function fibras(vals){const m=new Map();vals.forEach((v,i)=>{if(!m.has(v))m.set(v,[]);m.get(v).push(i)});return [...m.values()];}
function separa(vals,alvoIdx){const S=new Set(alvoIdx);const va=new Set(),vb=new Set();
 vals.forEach((v,i)=>{(S.has(i)?va:vb).add(v)});for(const v of va)if(vb.has(v))return false;return true;}
// censo exato: quantos dos C(29,5) o rotulo separa = subconjuntos de fibras com soma 5
function censo(vals){const f=fibras(vals).map(a=>a.length);
 let cnt=0; const n=f.length;
 (function rec(i,s){if(s===5){cnt++;return}if(i>=n||s>5)return;rec(i+1,s+f[i]);rec(i+1,s);})(0,0);
 return cnt;}
const alvo=CINCO.map(v=>idx.get(v));
const vTam=rows.map(r=>r.tam), vStab=rows.map(r=>r.stab), vOrd=rows.map(r=>r.ordens), vRep=AS29.map(v=>REP[v]);
console.log("E-tamanho: separa alvo?",separa(vTam,alvo),"censo=",censo(vTam));
console.log("E-stabOrdem: separa alvo?",separa(vStab,alvo),"censo=",censo(vStab));
console.log("E-ordensStab: separa alvo?",separa(vOrd,alvo),"censo=",censo(vOrd));
console.log("E-rep: separa alvo?",separa(vRep,alvo),"censo=",censo(vRep));
// as duas particoes |O| e |Stab| sao a mesma?
const pTam=JSON.stringify(fibras(vTam).map(a=>a.join(",")).sort());
const pStab=JSON.stringify(fibras(vStab).map(a=>a.join(",")).sort());
console.log("particao(|O|) === particao(|Stab|):",pTam===pStab);
console.log("fibras |O| tamanhos:",fibras(vTam).map(a=>a.length).sort((a,b)=>b-a).join(","));
console.log("fibras ordensStab tamanhos:",fibras(vOrd).map(a=>a.length).sort((a,b)=>b-a).join(","));
console.log("ordens 28 :",rows.find(r=>r.id===28).ordens);
console.log("ordens 566:",rows.find(r=>r.id===566).ordens);
console.log("|Stab| das 5:",CINCO.map(v=>rows.find(r=>r.id===v).stab).join(","));
console.log("|Stab| das 24:",AS29.filter(v=>!CINCO.includes(v)).map(v=>rows.find(r=>r.id===v).stab).join(","));
```

## research/oportunidades/OP-236-as-duas-leituras-do-controle-anti-r-13-discordam-em-36-candi.md

---
id: OP-236
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-053
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-053/bundle/arquivos/legacy/brain/.research/RETRACTIONS.md@662e222bdca8
atualizado_em: 2026-08-31
---

# OP-236 — as duas leituras do controle anti-R-13 discordam em 36 candidatos e nenhuma fonte do bundle arbitra: pela letra das Instrucoes 260 de 260 colapsam, pelo verbatim de RETRACTIONS linha 21 colapsam 220 de 256

## Oportunidade

As duas leituras do controle decisivo anti-R-13 discordam sobre 36 dos 256 fechamentos de T-053, e nenhuma fonte do bundle arbitra qual governa.

## Por que vale

As Instrucoes de T-053 definem o controle decisivo como *"se a igualdade persistir fora do
gate, o candidato e identidade formal em `Z[p]`"*. Por essa letra, **260 de 260** fechamentos
colapsam (medido: persistem em 101, 109, 113 e em 16 primos `= 1 mod 4` de 13 a 157;
`anti_r13_orbitas.csv`, 260 linhas, todas `PERSISTE_FORA_DO_GATE`).

`RETRACTIONS.md` linha 21 define R-13 por outro marcador: *"sao polinomios puros em `p` ->
identidade formal em `Z[p]` (vale composto/negativo/zero)"*. Por esse, colapsam **220 de
256** e **36 sobrevivem** (`polinomialidade_orbitas.csv`: FECHA & polinomio = 220,
FECHA & nao polinomio = 36, FALHA & polinomio = 0).

Os dois nao sao o mesmo teste, e a diferenca decide o veredito da linha vertical de S1:
encerrar, ou seguir com 36 candidatos. Persistir noutros primos e condicao **necessaria** de
identidade polinomial, nao suficiente -- e os 36 sao a testemunha medida disso.

**Ao nao fazer:** cada montagem futura escolhe uma das duas sem saber que escolheu, e o
executor herda a ambiguidade dentro do proprio criterio decisivo. Ja aconteceu: T-053 entregou
`inconclusivo` por nao ter como arbitrar.

**Nota do parecer RC-T-053 (achado 1):** a hipotese pre-registrada de T-053 escreve o criterio
de sucesso como *"nao e identidade formal **em `Z[p]`**"* -- a mesma formula do anel que
RETRACTIONS usa. Isso e argumento de que a definicao governa e o teste de persistencia e uma
operacionalizacao dela; mas quem decide o que governa a montagem nao e o executor nem o
critico, e por isso o achado vem aqui em vez de virar veredito.

## Custo estimado

Baixo. Uma linha canonica no protocolo de montagem dizendo qual dos dois marcadores define
`identidade formal em Z[p]`, e a instrucao de que o outro, quando usado, seja nomeado como
teste necessario e nao como definicao.

## Critério de morte

A tarefa derivada falha se, lida a fonte primaria de R-13 (`RETRACTIONS.md` e o resultado
retratado), os dois marcadores se mostrarem equivalentes para a classe de objetos do lab --
porque entao nao ha ambiguidade a arbitrar e os 36 de T-053 sao erro de medicao, nao
divergencia de definicao. Falha tambem se, aplicada a definicao escolhida as tarefas ja
fechadas que usaram o gate, nenhum veredito mudar, porque entao a escolha nao tem
consequencia operacional.

## Busca de duplicata

Buscado em `research/oportunidades/` por `R-13`, `identidade formal`, `Z[p]`, `anti-R-13`,
`controle decisivo`. Existem oportunidades sobre R-13 como modo de falha, nenhuma sobre a
**divergencia entre os dois marcadores**. Nao encontrei duplicata.

## Decisão

Conferido em 2026-08-31: a divergência ainda é real e o bundle de `T-053` continua sem árbitro
entre as duas leituras (persistência fora do gate = 260/260 colapsam; polinomialidade pura em
`p` conforme `RETRACTIONS.md` linha 21 = 220/256 colapsam, 36 sobrevivem). O conserto proposto
— uma linha canônica dizendo qual dos dois marcadores define "identidade formal em `Z[p]`" —
é decisão de mérito científico sobre qual teste é a definição operante de `R-13`, com efeito
direto sobre o veredito de 36 candidatos. A própria oportunidade já registra por que não é
minha: "quem decide o que governa a montagem não é o executor nem o crítico" — cruza a barra
de `AGENTS.md` §2.5. Fixá-la também tocaria o protocolo de montagem
(`research/governanca/protocolos/`), governança protegida por `PAPEIS.md` §8. Estado: aceita
— bloqueio real de mérito e de governança, não falta de tempo.

## research/oportunidades/OP-239-a-tarefa-md-de-t-075-declara-que-as-29-orbitas-sobreviventes.md

---
id: OP-239
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-075 (montagem, agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-239 — a tarefa.md de T-075 declara que as 29 orbitas sobreviventes tem forma T_O=c*(p-5)*(p-2-2u^2), e a recontagem dos coeficientes congelados de T-053 le 24: as outras 5 (28, 221, 226, 550, 563) ajustam em base de 10 termos com p^3 e p^2*u^2 nao nulos

## Oportunidade

O objetivo de `research/tarefas/T-075/tarefa.md` afirma que "as formas fechadas medidas em
T-053 para 29 orbitas de c4(Gamma_e)" sao "do tipo `T_O(p) = c*(p-5)*(p-2-2u^2)`". A
afirmacao vale para 24 das 29 e e falsa para 5.

**A medicao, com o comando.** Recontei os coeficientes das 29 linhas de
`research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv` — as linhas cujo `orbita` aparece em
`anomalia_36_sobreviventes.csv` e cujo `modelo_exato` e `true` — testando proporcionalidade
exata ao vetor `(10, -7, 10, 1, -2, 0)` da base de 6 termos `[1, p, u^2, p^2, p*u^2, u^2^2]`,
que e a expansao de `c*(p-5)*(p-2-2u^2)`. Script proprio em Node, 2026-08-20, sobre as
tabelas congeladas:

| | orbitas |
|---|---|
| casam, com `c` em `{96, 48, 24, 12}` | **24** — 37, 38, 41, 45, 88, 98, 100, 217, 220, 222, 223, 225, 231, 253, 306, 346, 380, 411, 431, 499, 503, 512, 553, 566 |
| **nao casam** | **5** — 28, 221, 226, 550, 563 |

As 5 sao exatamente as que a coluna `base_usada` do proprio CSV marca com `10` e nao com `6`:
ajustam na base de 10 termos, com coeficiente **nao nulo** em `p^3` e em `p^2*u^2` e
coeficiente **nulo** no termo constante. Nenhuma delas cabe numa base de 6 termos, logo
nenhuma pode ser escrita como `c*(p-5)*(p-2-2u^2)` para constante `c` alguma.

## Por que vale

**A origem da generalizacao e rastreavel, e e o padrao que importa.** `T-053-resultado`
secao 7.4 exibe **uma** forma fechada, e diz por que a exibe: *"Forma fechada legivel,
exibida porque e curta e verificavel (orbita 38, grau 6, |O| = 24)"*. A entrega nunca afirmou
que as 29 tem essa forma — afirmou que 29 tem **modelo `(p, u^2)` exato**, que e outra coisa.
A generalizacao aparece pela primeira vez na proposta (`PROP-T-053`) e foi copiada verbatim
para o objetivo e para o `criterio_de_morte` de `T-075`. E a mesma anatomia que `OP-226` mediu
no criterio de morte herdado: o texto viaja da proposta para a tarefa sem que ninguem o
reconfira contra a tabela.

**O que se perde ao nao fazer.** O `criterio_de_morte` de T-075 fala em "as 29" nas duas
metades. Um executor que leia a premissa como verdadeira tem tres saidas ruins e nenhuma boa:
procura a reducao so para a forma de 6 termos e responde por 24 chamando-as de 29; ou tenta
encaixar as 5 na forma que elas nao tem e conclui que "nao ha reducao" por um motivo que e
artefato da premissa; ou repete a frase da tarefa no resultado — que e literalmente o defeito
de `OP-082`, em que o criterio de aceitacao obrigava o executor a repetir uma afirmacao falsa
da montagem.

**O conserto e barato e nao e do executor.** Reescopar o objetivo e o criterio de morte de
T-075 para "duas familias de forma fechada" e edicao de `tarefa.md`, que e autoridade de
`diretor`/`planejador`. A montagem de T-075 ja declarou o conflito em `instrucoes.md`
(conflito 3) e mandou o executor responder pelas duas familias separadamente, o que contem o
dano nesta rodada mas **nao** conserta o texto da tarefa nem o das tarefas futuras que
derivarem dela.

## Custo estimado

Baixo. Uma edicao de `research/tarefas/T-075/tarefa.md` (objetivo e `criterio_de_morte`), ou
uma decisao explicita de que o escopo de T-075 sao so as 24 e as 5 vao para tarefa propria. O
que a torna nao trivial e que `tarefa.md` ja esta congelada por `tarefa_sha256` no bundle de
T-075: editar agora invalida o bundle e exige remontagem (`OP-101`). Decidir antes de o
executor aceitar custa uma remontagem; decidir depois custa a rodada inteira.

## Critério de morte

Falha se a recontagem por um segundo ator, sobre a mesma
`research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv`, devolver 29 orbitas com vetor de
coeficientes proporcional a `(10, -7, 10, 1, -2, 0)` — porque entao a premissa da `tarefa.md`
esta certa e o defeito e da minha recontagem. Falha tambem se as 5 orbitas (28, 221, 226,
550, 563) admitirem, em base de 6 termos, ajuste exato que preveja os 4 primos cegos
(173, 181, 193, 197) com os `T_O` congelados em `saida_modelo_p_u.txt` — porque entao a base
de 10 termos era escolha do ajustador e nao propriedade das orbitas.

## Busca de duplicata

Busquei por `p-2-2u`, `p - 2 - 2u`, `(p-5)(p-2` e `modelo_p_u2` em `research/oportunidades/`
e em `research/revisoes/`. `RC-T-053` conferiu a formula de **uma** orbita (a 38) e a validou
— *"a formula publicada e correta"* — e nao mediu a generalizacao para as 29, que e o objeto
aqui. `OP-236` toca as mesmas 36 orbitas mas por outro eixo: a discordancia entre as duas
leituras do controle anti-`R-13`. `OP-226` e a duplicata mais proxima em **anatomia** (texto
herdado que chega errado a tarefa derivada), e nao em objeto. Nenhuma cobre esta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-075` registrou a correção histórica em seu resultado: duas famílias, `24 + 5`, com as cinco órbitas excepcionais nomeadas e ambas as formas verificadas em 29/29 órbitas. Evento terminal `000010`.**

## research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md

---
id: OP-247
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-075 (aceita pelo revisor-critico agente-2; propor.js confirmar a registrou como 'recusada', OP-150)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-075/outbox/codigo/verifica.js@4ab27420417c
atualizado_em: 2026-08-31
---

# OP-247 — o portao de precedencia da montagem mede SIMBOLO e a colisao medida em T-075 era de FORMA: T_O de T-053 e c4(P_p) de C-074 dependem do mesmo invariante u_C=a2-b2 com o mesmo grau 1

## Oportunidade

O portao de precedencia que a montagem executa mede AUSENCIA DE SIMBOLO, e o parentesco que ele existe para detectar pode ser de FORMA: em T-075 as duas pontas usavam simbolos `u` homonimos e independentes, e ainda assim dependiam do mesmo invariante aritmetico.

## Por que vale

Medido em T-075 (`outbox/resultado.md` secoes 3 e 7, `outbox/codigo/verifica.js` blocos 1 e 4; reconferido por aritmetica propria do revisor-critico agente-2):

- `T_O(p)` de T-053 e `c4(P_p)` de C-074 dependem de `p` pelo **mesmo** invariante aritmetico `u_C = a^2 - b^2` e com o **mesmo grau 1**: as tres formas (c4, familia A, familia B) sao afins em `u_C` e vivem no mesmo modulo de posto 2 `Z[p]*1 + Z[p]*u_C`;
- os simbolos `u` das duas pontas eram **homonimos**, ligados por `u_C = 2*u_T^2 - p` — exato em 6/6 na unica amostra congelada de `u` com sinal e em 20/20 na lista de `u^2` por primo;
- o portao de precedencia da montagem de T-075, e o do proprio `STV-ESTADO` em 01/ago, mediram ausencia de simbolo e concluiram "objeto vizinho, nao o mesmo". Por forma, o parentesco e real — ainda que a igualdade nao seja (`rho` separa as tres em 7/7 primos).

O que se perde ao nao registrar: a proxima montagem repete a leitura. Foi exatamente esse defeito que a `tarefa.md` de T-075 nomeou como razao de existir — "foi busca por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como inedita".

## Custo estimado

Registro: baixo. A versao *executavel* (um portao que compare por forma, e nao por simbolo) e cara e nao esta proposta aqui — exigiria normalizar candidatos a uma parametrizacao comum antes de comparar, que e o trabalho que T-075 fez a mao para um unico par.

## Critério de morte

Falha se, reexecutado o portao de precedencia de T-075 com a lista de termos que ele usou, `C-074` for recuperado como precedente da forma de T-053 — porque entao a busca por simbolo alcancou o parentesco por forma e o registro nao tem objeto.

## Busca de duplicata

Buscado `portao de precedencia` na fila: `OP-074` e a vizinha mais proxima e mede outra coisa — la a varredura falha porque a **lista de termos** omitia o simbolo da conclusao, e o conserto e corrigir a lista. Aqui a lista pode estar completa e o portao ainda nao alcanca, porque o parentesco nao esta no simbolo. `OP-240` e `OP-246` tratam da divergencia entre as grafias de `c4`, nao do portao.

## Decisão

**Encerrada em 2026-08-31.** Conferido que o parentesco por forma ainda vale (`u_C =
2·u_T² - p`, exato em 6/6 e 20/20) e que nenhum documento vivo registrava a ressalva contra o
portão de precedência medir só símbolo. Registrei em
`research/labs/sato-tate-vertical-cliques/lab.md`, seção "Dados a conferir": `T_O(p)` (T-053,
este lab) e `c₄(P_p)` (`C-074`, `LAB-RAMSEY-PALEY-CLIQUE`) dependem do mesmo invariante `u_C`
com o mesmo grau 1, apesar de símbolos `u` homônimos independentes terem escondido isso do
portão de precedência em T-075. Não implementei a versão executável do portão por forma — o
próprio "Custo estimado" da oportunidade já a classificava como cara e fora do escopo deste
registro.

## research/oportunidades/OP-249-a-allowlist-da-outbox-nega-os-artefatos-que-o-pacote-minimo-.md

---
id: OP-249
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-075 (agente-3, revisor-integrador)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-075/outbox/codigo/verifica.js@4ab27420417c
atualizado_em: 2026-08-26
---

# OP-249 — a allowlist da outbox nega os artefatos que o pacote minimo do revisor-integrador exige: em T-075 validate-outbox recusa codigo/verifica.js e tabelas/saida_verificacao.txt, as duas unicas fontes executaveis da entrega

## Oportunidade

A allowlist gravada em `bundle/outbox/MANIFESTO.md` enumera apenas `resultado.md` e
`propostas.md`, mas o pacote minimo de `revisor-integrador.md` secao 4 exige, nos itens 2 e 4,
"artefato de validacao" e "entrada e saida reproduziveis" — que nao cabem em nenhum dos dois
nomes. Enquadrar a allowlist como a lista completa da entrega faz a conformidade exigir
artefatos que a propria allowlist recusa.

## Por que vale

Medido em `T-075`, com o bundle `bundle:f30d9e7b-5f0a-4c42-920c-fb9ee2d8117f`:

```
node research/ferramentas/montar-contexto.js validate-outbox \n  --bundle research/tarefas/T-075/bundle --path codigo/verifica.js
[OUTBOX_DENIED] Saida nao autorizada: codigo/verifica.js

node research/ferramentas/montar-contexto.js validate-outbox \n  --bundle research/tarefas/T-075/bundle --path tabelas/saida_verificacao.txt
[OUTBOX_DENIED] Saida nao autorizada: tabelas/saida_verificacao.txt
```

Os mesmos dois caminhos passam para `resultado.md` e `propostas.md`. E os dois negados sao as
unicas fontes executaveis da entrega: `outbox/resultado.md` declara, na secao 1, *"Fonte de
todo numero deste documento: `outbox/codigo/verifica.js`, saida completa em
`outbox/tabelas/saida_verificacao.txt`"*, e foi rodando exatamente esses dois que o
`revisor-critico` (RC-T-075) e eu reproduzimos a entrega — `node outbox/codigo/verifica.js`,
exit 0, saida **byte-identica** ao arquivo congelado, nas duas rodadas.

O executor escreveu os dois porque o papel exige; a allowlist nega os dois; e `tarefas.js
transition` deixou a entrega passar de `executando` a `resultado_entregue` (evento 000007) sem
notar. Ou seja: **a regra so e aplicada por quem chama `validate-outbox` a mao**, e os tres
documentos — o papel do executor, a allowlist e a porta de transicao — discordam sobre o que e
uma entrega completa.

O que se perde ao nao fazer: um executor que obedecer a allowlist entrega irreproduzivel e o
integrador tem de devolver por falta do pacote minimo; um que obedecer ao papel entrega
artefatos fora da allowlist e nada os congela — `OP-174` ja mediu que a montagem seguinte nao
carrega `.py`/`.csv` de outbox de tarefa concluida, ou seja, o artefato negado tambem nao
chega ao proximo bundle. Nos dois sentidos a fonte executavel se perde.

## Custo estimado

Baixo, se for so a allowlist: `saidasDoPapel` em `montar-contexto.js` (linhas ~231-244 ja
tratam o caso vizinho dos `.log.md` companheiros, `OP-070`) passa a admitir um prefixo de
diretorio declarado pelo papel — algo como `codigo/**` e `tabelas/**` — em vez de nomes
literais.

Caro se for decidido no lugar certo: a pergunta de fundo e **quem** declara a superficie de
entrega. Hoje ela esta escrita tres vezes (papel do executor, `MANIFESTO.md` do bundle, porta
de `tarefas.js`) e as tres podem divergir sem que nada meca. Unificar exige tocar as tres, e e
a mesma familia de `OP-036` (allowlist x papel), `OP-179` (allowlist x caminho resolvido) e
`OP-248` (allowlist x destino do parecer).

## Critério de morte

Falha se, sobre os bundles ja montados, a allowlist e o pacote minimo **nao** divergirem de
fato — isto e, se para toda tarefa de classe `pesquisa` ja entregue, todo arquivo presente em
`outbox/` passar por `validate-outbox`. Entao o achado e de `T-075` e nao do fluxo, e a rota
correta e devolver a tarefa, nao consertar a ferramenta.

Falha tambem se o pacote minimo da secao 4 admitir ser satisfeito **dentro** de `resultado.md`
— codigo e saida embutidos no proprio documento —, porque entao a allowlist esta certa como
escrita e o defeito e o executor ter escolhido arquivos separados.

## Busca de duplicata

Busquei `grep -rl "allowlist" research/oportunidades/`. Encontrei quatro vizinhas, e nenhuma
cobre este caso:

- **`OP-036`** — allowlist colide com o papel porque nenhuma outbox tinha `propostas.md`.
  Mesma familia, e ja **reclassificada**: a allowlist "passou a distinguir o que pode ser
  escrito do que tem de ser entregue, e `propostas.md` entrou como opcional" (historico,
  entrada 3). O conserto cobriu `propostas.md` e parou ali; os artefatos de reproducao
  continuam fora;
- **`OP-070`** — allowlist nao previa o `.log.md` companheiro de `preparar-linhagem.js`. Caso
  de linhagem, ja consertado por `companheirosDeLog`;
- **`OP-179`** — `tarefas.js` le a allowlist em `bundle/outbox/MANIFESTO.md` e resolve a
  entrega em `outbox/`: e sobre **onde** o arquivo e procurado, nao sobre **quais** nomes sao
  admitidos;
- **`OP-248`** — os tres destinos do parecer critico discordam. Mesmo padrao, outro papel e
  outro artefato (o parecer, nao a fonte executavel da entrega).

Vizinha por consequencia, nao por causa: **`OP-174`** (a montagem nao congela `.py`/`.csv` de
outbox concluida) — descreve a outra ponta do mesmo artefato negado.

Nao abro duplicata; registro que o conserto de `OP-036` resolveu `propostas.md` e deixou este
caso de pe.

## Decisão

**Encerrada em 2026-08-26, pela causa-raiz compartilhada com `OP-251` e `OP-344`.** O papel
`agente-cientifico` passou a declarar padrões opcionais tipados para código e tabelas, e a
montagem os deriva da norma. `validateOutboxWrite` aceita, por exemplo,
`codigo/verifica.js` e `tabelas/saida_verificacao.txt`, sem aceitar outra extensão ou uma
subárvore não declarada.

O comando `node --test --test-name-pattern "OP-249 OP-251 OP-344|as saidas opcionais|allowlist
da outbox separa" research/testes/operacao.test.js` passou **3/3**. A regressão também nega
`codigo/hack.exe`, `codigo/sub/hack.js`, extensão de tabela não autorizada e travessia `../`.

## research/oportunidades/OP-250-a-segunda-metade-do-criterio-de-morte-de-t-076-e-insatisfazi.md

---
id: OP-250
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-076 (montagem, agente-1)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - legacy/brain/.research/RETRACTIONS.md@662e222bdca8
  - legacy/brain/.research/STATE.md@1abcb23d25b0
  - legacy/brain/REGISTRY.md@6b62cde389b4
  - research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js@57d84e662331
  - research/tarefas/T-076/bundle/instrucoes.md@0e40b2a11380
  - research/tarefas/T-076/outbox/resultado.md@4db970cf0e77
atualizado_em: 2026-08-31
---

# OP-250 — a segunda metade do criterio de morte de T-076 e insatisfazivel por construcao: gate_orbitas_s1_311.js:258 define T_O = soma_{S em O} W_S(p) e o proprio T-053 mediu W constante na orbita com violacoes=0 em 114.688 pares, logo |O| divide T_O exatamente em todas as 572 orbitas

## Oportunidade

O segundo ramo do criterio de morte de T-076 — *"falha tambem se `|O|` nao dividir `T_O`
exatamente em alguma orbita fora das 29, porque entao a divisao nao esta definida e a
pergunta nao se sustenta"* — nao pode disparar, porque a definicao congelada de `T_O` ja o
satisfaz identicamente.

## Por que vale

Duas medicoes, ambas sobre fonte congelada da `outbox/` de T-053, e ambas com o comando que
as produziu:

1. **A definicao.** `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js` linha 258,
   verbatim: `// T_O(p) = soma sobre D4 de soma_{S em O} prod_{f em S} chi(f) = soma_{S em O} W_S(p)`.
   `T_O` e **soma sobre os membros da orbita** de `W_S(p)` — nao uma quantidade aritmetica
   independente que por acaso e divisivel por `|O|`.
   (Lido com `node -e` decodificando o arquivo. **Correção registrada em 2026-08-31, medida
   por `OP-252`:** o arquivo é UTF-8 válido, não UTF-16LE — `TextDecoder('utf-8',{fatal:true})`
   decodifica os 25.232 bytes inteiros sem lançar; a causa de `grep` reportá-lo como binário
   são 2 bytes NUL em 25.232, não encoding de 16 bits. A citação a `OP-098` acima estava
   errada: `OP-098` é sobre arquivos que **são** UTF-16LE de fato; este não é um deles.)
2. **A constancia na orbita, medida pelo proprio T-053.**
   `research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt` linhas 22-23,
   verbatim:
   `[PREDICAO_2_W_CONSTANTE_NA_ORBITA]` / `orbitas=572 pares_(orbita,primo)_checados=114688 violacoes=0 desvio_max=0`.

Das duas juntas: `T_O(p) = |O| * W(p)` exatamente, em **todas** as 572 orbitas e em todos os
primos checados, onde `W(p)` e o valor de `W_S(p)` em qualquer representante. Logo `|O|`
divide `T_O` sempre, e `T_O/|O| = W(p)`.

Consequencias que a montagem de T-076 nao pode omitir:

- o ramo 2 do criterio de morte e **insatisfazivel por construcao**, exatamente a classe que
  `OP-235` mediu no criterio de morte de T-053. Um criterio que nao pode disparar nao e
  criterio: `criterio_de_morte` que so tem um ramo vivo deve dizer isso na `tarefa.md`;
- a anomalia **A1** de T-075 (`outbox/resultado.md` secao 5), que registra como estranho que
  *"o tamanho da orbita nao e quantidade aritmetica e mesmo assim divide exatamente"*, tem
  explicacao na fonte congelada que T-075 nao tinha no bundle: `gate_orbitas_s1_311.js` nao
  estava la, e nao podia estar (`OP-141`, `OP-174`). A estranheza e artefato de bundle
  incompleto, nao da matematica;
- o que **permanece** aberto e mensuravel e so o ramo 1 (quantas assinaturas distintas
  `T_O/|O|` assume fora das 29). Esse nao e vazio: contar valores distintos de `W(p)` nos 7
  primos do gate entre as 542 orbitas restantes e medicao real com resultado desconhecido.

**Ao nao fazer:** toda tarefa derivada desta linha herda um criterio de morte de dois ramos
em que um e decorativo, e o executor gasta rodada medindo divisibilidade que a definicao ja
garante — que foi o custo que `OP-235` registrou uma vez e que se repete aqui.

## Custo estimado

Baixo. Duas linhas: uma no protocolo de montagem obrigando o montador a congelar, ou citar
verbatim, a **definicao** do observavel quando a tarefa afirma surpresa sobre uma propriedade
dele; e a reescrita do `criterio_de_morte` de T-076 para um ramo so. A montagem desta rodada
ja cita a definicao verbatim nas `instrucoes.md`, entao a tarefa nao fica bloqueada por isto.

## Critério de morte

A tarefa derivada falha se, relida a fonte primaria, `W_S(p)` **nao** for constante na orbita
em alguma orbita fora das 572 checadas, ou se existir orbita em que `T_O` seja calculado por
via diferente da soma sobre membros — porque entao a divisibilidade volta a ser fato empirico
e o ramo 2 volta a poder disparar. Falha tambem se, aplicada a mesma leitura as tarefas ja
fechadas que usaram `T_O`, nenhum veredito mudar, porque entao a distincao nao tem
consequencia operacional.

## Busca de duplicata

Buscado `grep -rIn -e 'T_O' -e 'T_{O}'` sobre `legacy/` e `research/`: o simbolo nao aparece
em `legacy/brain/REGISTRY.md`, `legacy/brain/.research/RETRACTIONS.md` nem
`legacy/brain/.research/STATE.md` (0 linhas nos tres). No lado `research/`, encontrados
`OP-235` (insatisfazibilidade do ramo 2 do criterio de morte de **T-053**, sobre `T_O = 0`,
objeto diferente), `OP-239` (a forma fechada das 29 vale para 24), `OP-247` (o portao mede
simbolo e nao forma) e `RC-T-053`. **Nenhum** deles mede a divisibilidade por `|O|` nem cita
a linha 258 de `gate_orbitas_s1_311.js`. Nao e duplicata de `OP-235`: aquela e sobre o
criterio de T-053 e o valor zero; esta e sobre o criterio de T-076 e a divisao por `|O|`.

## Decisão

Conferido em 2026-08-31: `T-076` (`estado_operacional: bloqueada`) continua com o mesmo
`criterio_de_morte` de dois ramos, e o segundo ("falha também se `|O|` não dividir `T_O`
exatamente...") continua insatisfazível pela mesma definição congelada. Mas `T-076` está
travada por um problema **diferente e anterior**, registrado no próprio evento 000015
(2026-08-26, `OP-420`): divergência de `tarefa_sha256` que a porta `[BUNDLE_NOT_READY]` já
recusou, com o evento dizendo explicitamente "as duas saídas que restam estão fora da
autoridade deste papel... a decisão é do diretor" e "RC-T-076 segue aberta e bloqueante". Não
vou editar `criterio_de_morte` de uma tarefa viva, bloqueada e já sob disputa de contrato —
qualquer edição de critério de morte muda o `tarefa_contrato_sha256` e fecha a porta de novo
(`ciclo-tarefa.md` §"Monte o bundle DEPOIS de montando_contexto"), empilhando uma segunda
mudança não autorizada sobre uma primeira que já aguarda o diretor. A outra metade do conserto
proposto — uma regra no protocolo de montagem obrigando citar a definição verbatim — edita
`research/governanca/protocolos/`, governança protegida por `PAPEIS.md` §8. Estado: aceita —
bloqueio real duplo (tarefa viva sob disputa de contrato + governança protegida), não falta de
tempo.

## research/oportunidades/OP-259-a-condicao-4-do-modelo-nulo-agrega-sobre-l-inteiro-e-um-unic.md

---
id: OP-259
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-077 (revisao critica, agente-3)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-077/bundle/instrucoes.md@a514bada4efc
  - research/tarefas/T-077/outbox/codigo/analise.js@06a1bc9df9fa
atualizado_em: 2026-08-31
---

# OP-259 — a condicao 4 do modelo nulo agrega sobre L inteiro e um unico rotulo injetivo crava a contagem de todo alvo: com E-rep e E-perfilLocalCanon dentro de L a media nula do estrato estrutural sobe a 2,040 sem rotulo informativo nenhum

## Oportunidade

A condição 4 do modelo nulo pré-registrado nas `instrucoes.md` de `T-077` manda comparar a
fração de alvos nulos com contagem maior ou igual a `n_real`, onde a contagem é quantos rótulos
de `L` separam o alvo — mas basta UM rótulo injetivo dentro de `L` para cravar a contagem de
todo alvo em pelo menos 1 e deslocar a distribuição inteira, sem que nenhum rótulo informativo
tenha participado.

## Por que vale

Medido em `T-077`: com `E-rep` e `E-perfilLocalCanon` (ambos injetivos nas 29) dentro de `L`,
os 118.755 alvos têm contagem maior ou igual a 2 por construção; a média nula do estrato
estrutural sobe a **2,040** e a fração com contagem maior ou igual a `n_real = 3` vai a
`3,867e-2`.

A medida que de fato discrimina é a taxa EXATA por rótulo — a fração dos 118.755 que aquele
rótulo sozinho separa — que põe `E-rep` em `1,000` e `E-ordensStab` em `1,095e-4`.

Há um segundo efeito, e ele empurra na direção contrária: o mesmo rótulo injetivo também infla
`n_real`, o que endurece o limiar. Os dois efeitos não se cancelam de forma controlada, e o
agregado deixa de ter leitura. O executor de `T-077` contornou removendo os dois injetivos de
`L` DEPOIS de medi-los e recomputando `n_real` — decisão declarada e conservadora, mas
pós-registro, precisamente porque o texto pré-registrado não previa o caso.

Ao não registrar, toda tarefa de varredura futura montada com este texto vai reportar um
agregado dominado por rótulos vazios.

## Custo estimado

Baixo. É emenda de uma frase no texto de montagem: a condição 4 passa a excluir de `L`, ANTES
de medir, todo rótulo com número de valores distintos igual ao número de objetos, e a reportar
também a taxa exata por rótulo. O código que mede isso já existe em
`T-077/outbox/codigo/analise.js` bloco 3B.

## Critério de morte

Falha se, refeita a estatística de `T-077` com `L` sem os dois rótulos injetivos, a fração de
alvos nulos com contagem maior ou igual a `n_real` cair na mesma ordem de grandeza da fração
medida com eles dentro — porque então a contaminação não muda a leitura e a emenda é cosmética.

## Busca de duplicata

Buscado `modelo nulo`, `injetivo` e `condicao 4` sobre `research/oportunidades/*.md`. Nenhuma
oportunidade aberta trata da agregação do modelo nulo sobre rótulos vazios. `OP-255` mede que o
limiar do critério de morte de `T-076` é cruzado pela união de classes disjuntas — mesmo gênero
(agregado sem leitura), objeto diferente. Não é duplicata.

## Decisão

**Aceita em 2026-08-31, bloqueada por imutabilidade de bundle.** Mesmo par
`bundle/instrucoes.md`/`outbox/codigo/analise.js` de `T-077` que `OP-258` mede: a condição 4
do modelo nulo pré-registrado continua agregando sobre `L` inteiro sem excluir rótulos
injetivos antes de medir. A emenda é de uma frase no texto de montagem, mas esse texto vive
em `bundle/instrucoes.md`, imutável por construção
(`research/governanca/protocolos/historico-de-arquivo.md` §1), e só é reescrito por
`reescopo` de tarefa `bloqueada` — ato do `diretor`, não do executor (mesmo padrão confirmado
no evento 000010 de `T-082`, citado em `OP-258`). `papel_alvo: montador-contexto` na própria
oportunidade já indica que o conserto é para a PRÓXIMA montagem que reusar este texto, não
para a entrega já congelada de `T-077`. Este lote não autoriza remontar tarefa nem criar
tarefa nova; a linha certa a mudar está identificada e documentada, falta autoridade.

## research/oportunidades/OP-260-31-dos-104-rotulos-de-l-sao-constantes-nas-29-sobreviventes-.md

---
id: OP-260
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-077 (revisao critica, agente-3)
papel_alvo: montador-contexto
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-260 — 31 dos 104 rotulos de L sao constantes nas 29 sobreviventes de T-053: as sete tabelas congeladas do bundle de T-077 entregam quatro colunas informativas dentro desse subconjunto

## Oportunidade

31 dos 104 rótulos de `L` em `T-077` têm um único valor nas 29 órbitas sobreviventes e não
induzem partição nenhuma: as sete tabelas congeladas no bundle entregam quatro colunas
informativas dentro desse subconjunto.

## Por que vale

Medido em `T-077/outbox/tabelas/saida_analise.txt` bloco 2: "rotulos constantes nas 29 (nao
induzem particao nenhuma): 31". Entre eles `primos_presentes`, `status_gate`,
`status_incompleto`, `residues_gate`, `veredito` anti-`R-13`, `residuos_fora_do_gate`,
`divisivel_por_p_menos_5`, `anula_em_p5_u2_1`, `tem_modelo`, `depende_de_u`,
`predicoes_exatas`, `depende_de_massa_all_positive`, `classe1`, `classe5` e `quasi_polinomio`.

Isto não é defeito aritmético. É medida de quanto as tabelas de T-053 conseguem discriminar
DENTRO das 29: quase nada, porque foram construídas para discriminar as 29 contra as outras 543
órbitas. Registrar poupa a próxima montagem de congelar sete tabelas para entregar quatro
colunas informativas — e o teto de bundle já é passivo conhecido (`OP-095`).

## Custo estimado

Nenhum para medir: já está medido e reproduzível. O ganho aparece na próxima montagem sobre
este objeto, que pode congelar as quatro colunas informativas e citar esta oportunidade em vez
das sete tabelas.

## Critério de morte

Falha se, listadas as colunas das sete tabelas de T-053, menos de 20 delas forem constantes nas
29 — porque então a economia de contexto não se paga e a montagem deve continuar congelando as
tabelas inteiras.

## Busca de duplicata

Buscado `colunas constantes` e `rotulos constantes` sobre `research/oportunidades/*.md`: zero
arquivos. `OP-095` mede o teto de bundle consumido por `propriedade.md` — mesmo eixo (custo de
contexto), objeto diferente. Não é duplicata.

## Decisão

**Aceita em 2026-08-31, bloqueada por alvo em governança protegida / trabalho futuro.** O
achado (31 de 104 rótulos constantes nas 29, quatro colunas informativas) já está registrado
por completo no corpo desta oportunidade, com a fonte exata
(`T-077/outbox/tabelas/saida_analise.txt` bloco 2). Não há hoje nenhum arquivo vivo com
defeito para eu corrigir: o ganho só se realiza na PRÓXIMA montagem que reusar este objeto,
que ainda não existe. O lugar óbvio para a orientação — secção 2 do papel
`montador-contexto` — é `research/governanca/papeis/`, governança protegida e exclusiva do
dono (`research/governanca/protocolos/escalada-ao-dono.md` §1.1); não crio nem edito norma de
papel. Sem essa norma, não há outra superfície canônica hoje para "quatro colunas
informativas em vez de sete tabelas congeladas" pousar, e inventar uma seria criar
infraestrutura de processo nova, fora do que este lote autoriza.

## fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md

# Estado do loop — Sato-Tate Vertical & Cliques (STV)

Atualizado em: 2026-08-04 (diretor — **ocioso**; a condicao pre-registrada em 01/ago respondeu **contra** o briefing)
Prefixo de proposta: `STV` (registrado em `_governanca/LABS-INSCRITOS.md`)
Fase atual: **sem trabalho em andamento no loop** — nenhuma tarefa, nenhuma proposta
Briefing ativo: nenhum (`B-001` encerrado em 29/jul; entregou `N-001`)

Governanca: `obsidian/labs/_governanca/` (`constituicao.md` v2.0.0, `protocolo.md`).
Nao ha copia local dessas regras. Historico datado em `estado-historico.md`
(**o diretor nao le esse arquivo** — existe so para respeitar o teto de 150 linhas).

---

## ⚠️ CONVIVENCIA COM O `SCHEDULER_PESQUISA.md` — leia antes de agir

Este lab tem fluxo proprio, **anterior e mais maduro** que o loop, em
`../SCHEDULER_PESQUISA.md` (fila priorizada, bloqueios, checklist por sessao). A
inscricao no loop **nao o substitui e nao o revoga.** O scheduler manda na
**agenda** (o que investigar, em que ordem, o que esta bloqueado; prioridade e
escopo); o loop manda no **rito de promocao** (pre-registro → revisao
adversarial → confirmacao → veredito) e so nele.

**Vinculante para o diretor do loop:**

1. **Nao inventa agenda.** Todo briefing/proposta deve sair de um item ja
   priorizado na "Fila atual" do scheduler, **citando o item**.
2. **Nao desbloqueia nada.** Os bloqueios (em especial `c₆`/`W₃`) so saem pelos
   gates de `teorias/preparacao_c6_w3_bloqueada.md`.
3. Conflito sobre **o que pesquisar** → vale o scheduler; sobre **o que pode ser
   promovido** → vale a constituicao. O `GATE DE TAUTOLOGIA` (§44) e pre-requisito
   de todo trabalho em `c₆`/`W₃`/`c₇`.

---

## Onde este lab esta (fontes reais: `../LOG_PESQUISA.md`, `../SCHEDULER_PESQUISA.md`)

| camada | status |
|---|---|
| `c₃`, `c₄` | ✅ validado — **conhecido** (Dawsey–McCarthy, EPS 1981) |
| `J(p) = 2u` | ✅ **R3 interno** (6 elos R3 + lema de paridade) |
| `c₅` / `c₃(Γ)` / `S_512` | formula = **C-075** ✅ (precedente interno, 24/mai); derivacao formal do lab 🟡 beta. **Linha encerrada como objeto do loop** em 29/jul |
| `c₄(Γ_e)` | 🔵 **em derivacao pelo scheduler** — `B2`…`B6` fechados, mas o **grau 7 NAO fechou**: `e7+e8` refutado em `p=61/73/89`, agregado sobrevivente tautologico e falho em `p=97`; scheduler pivotou (`S1-308` PIVOT, `S1-311` READY). `D-003` morta na forma enunciada — ver `direcoes.md` |
| `c₆` / `W₃` | ⛔ **BLOQUEADA** pelos gates |
| `c₇` | ⚠️ **retratacao** historica (P-016/R-13) — origem do §44 |

Claims promovidos: 1 (`R5 = (p−4)R4` + fechamento do par residual pequeno).
Anomalia mod 7 em `T₅`: red team **falhou**. Nao usar `T₅` como evidencia positiva
(e abandonada como motivacao ativa pelo proprio scheduler em `S1-234`).

## Portao do brain (AGENTS.md §1 — uma linha por ciclo)

| ciclo | termos buscados | IDs achados | ausencias |
|---|---|---|---|
| 27/jul | `Paley`, `clique`, `c3.*gamma`, `K_5`, `S_512` | **C-075** (F-09, ✅ 24/mai) — precedente interno direto da cadeia `c₅`; R-01..R-13 nao a tocam | — |
| 01/ago | `c4`, `c_4`, `Gamma_e`, `M4`, `c₄` | **C-074** (`c₄(P_p)` via somas de Jacobi, 23/mai) — objeto **vizinho**, nao o mesmo; **R-13** (a retratacao do elo `c₇` deste lab) delimita a classe de erro a evitar | `c₄(Γ_e)` **nao aparece** no REGISTRY sob nenhum nome — ausencia registrada, nao prova originalidade (§17, `LT-008`) |
| 04/ago | **portao nao exigido** — sem briefing e sem proposta neste ciclo. Lido do `brain/`: `ROADMAP.md` §1 e §4 | `OP-043` atualizada; `OP-052` registrada; `OP-039` (§4, deste lab) **intacta** pela excecao `STV` do Passo 4-bis — linha encaminhada ao `STV` e recomendacao ao dono, nao se converte nem se recusa | `STATE.md`/`RETRACTIONS.md`/`REGISTRY.md` **nao** varridos, declarado de proposito: nao houve tema novo. O proximo briefing refaz o portao completo |

## Contadores

- ciclos concluidos: 1   (B-001 → N-001, encerrado em 29/jul)
- ciclos ociosos: 3   (26/jul, 01/ago, 04/ago — nao contam em nada)
- ciclos sem ganho consecutivos: 0   (gatilho do Artigo 7.4 = 5)
- exploracoes desde a ultima confirmacao: 1
- confirmacoes concluidas: 0
- ciclos nao-ociosos gastos nesta semana: 2   (**informativo** — nao ha mais teto
  de ritmo desde 30/jul; ver `protocolo.md`)

> Nota: as 178 validacoes, 7 red teams e 1 claim promovido sao anteriores a
> inscricao (rito do scheduler) e **nao** entram nestes contadores.

## Tarefa delegada

- id:
- tipo:
- referencia:
- instrucoes:
- status:
- resultado:

> Nenhuma tarefa viva, e isso e **decisao**, nao esquecimento — ver "Ultimo ciclo".
> Historico de tarefas processadas: `estado-historico.md`.

---

## Ultimo ciclo — 2026-08-04, OCIOSO (condicao pre-registrada respondeu CONTRA)

O ciclo de 01/ago condicionou este: *se o subtotal setimo tiver fechado
(`R_ge7 → 0`), a `D-003` vira candidata a briefing/pre-parecer; se nao, ocioso
com throttle.*

**Verificado: nao fechou — foi REFUTADO.** O scheduler avancou de `S1-296` para
`S1-311` (**15 tarefas**) e derrubou a rota: `S1-302` refutou `e7+e8 ≡ 0 (mod p−5)`
na primeira extensao (`p=61`: `e7_res=40`, `e8_res=0`, `e7+e8_res=40 mod 56`,
`d4_ok=True`), `S1-303` (P0) **confirmou** o contraexemplo e `S1-304` reproduziu em
`p=73`/`p=89`; o agregado sobrevivente e **tautologico** (`S1-305`) e **falha** em
`p=97`, primeiro primo com `c₄>0` (`8 mod 92`, `S1-306`). `S1-308` = `PIVOT`;
ponteiro atual **`S1-311` `READY`**.

**Consequencia, pela regra de convivencia:** itens 1-2 da fila estao sendo
executados pelo proprio lab; itens 3-5 sao bloqueios (`c₆`/`W₃`). Nada que o loop
possa tomar sem refazer trabalho (`OP-034`). **Ciclo ocioso, sem briefing.**
Throttle nao se aplica (ultima contribuicao ha 3 dias; estado mudou).

**Contribuicoes entregues:**

1. **`direcoes.md`, bloco de 04/ago na `D-003`** — morta na forma enunciada (o
   criterio de morte (a) de 01/ago esta satisfeito). Sobrevive o **criterio de
   cobertura**, reforcado: `p=61,73,89` sao **tambem** degenerados (`c₄=0`), logo a
   refutacao ocorreu dentro do estrato do treino, e o unico ponto nao-degenerado
   tocado (`p=97`) tambem reprovou.
2. **`LT-021`** (`_governanca/LICOES-TRANSFERIVEIS.md`) — *imprima a distribuicao
   do ingrediente sobre o conjunto medido; regularidade em estrato degenerado e
   identidade, nao sinal.* Custo real: 9 tarefas (`S1-300`–`S1-308`).
3. **`ROADMAP.md`** — `OP-043` atualizada sem apagar o anterior; **`OP-052`** nova
   em §1 (o gate do §44 nao alcanca formula com ingrediente aritmetico; o teste de
   constancia de estrato alcanca e custa uma coluna — §44.b e decisao do dono).
4. **`LOG_PESQUISA.md`** — resumo de fila refrescado (29/jul → 04/ago) e item **12**
   em "O que NAO fazer": nao reabrir `e7+e8` nem `sum_{d≥1} e_d` (gate de `S1-307`).

### Proximo passo sugerido ao diretor

1. **Reler a "Fila atual priorizada" do scheduler primeiro** — ela muda ~5-15
   itens/dia; plano com mais de um dia esta velho.
2. **Nao redespachar a `D-003`** na forma antiga: o pre-requisito foi refutado,
   nao adiado.
3. **Gatilho novo para o loop agregar sem competir:** se `S1-311` (graus/caudas)
   ou o pivot para orbitas produzir agregado que **sobreviva ao gate de `S1-307`**
   (`p=61,73,89,97`, com dependencia de `|D4|`/`c₄` declarada), ha objeto maduro
   para pre-parecer/pre-registro — e o loop entra com o que o scheduler nao faz
   sozinho: o rito de promocao.
4. **Senao:** ocioso com **throttle** (nada mudou em 24h ⟹ uma linha no diario).
5. **Proibido sempre:** tocar `c₆`/`W₃`/`c₇`, inventar agenda fora da fila do
   scheduler, reabrir `c₅`/`S_512`/`K₅` como pesquisa.

## Pendencias de escalada ao usuario

Duas pendencias ✅ **RESOLVIDAS** (precedencia interna `C-075`, 27/jul; edicao
autorizada de 3 trechos do `README.md`, 29/jul) foram movidas na integra para
`estado-historico.md` em 04/ago, para respeitar o teto de 150 linhas. **Uma
continua aberta:**

- **2026-07-29 — informativo, nao bloqueante: loop e scheduler trabalham em
  paralelo sem se ver.** Continua **aberto e continua se agravando**: entre 29/jul
  e 04/ago o scheduler executou mais **63 tarefas** (`S1-248`→`S1-311`) sem
  consultar este arquivo — e neste intervalo chegou, por conta propria, ao mesmo
  criterio de cobertura que a `D-003` registrara tres dias antes (`S1-307`),
  duplicando raciocinio. Nao e gatilho do Artigo 7. Fica para o dono decidir se
  quer uma superficie de status compartilhada; hoje o `STV` e o unico lab com
  fluxo duplo, entao o custo de nao decidir e local. `LOG_PESQUISA.md` item 11,
  `OP-034`.

## fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py

#!/usr/bin/env python3
"""Classifica e audita os termos quadraticos de c4(Gamma_e)."""

from __future__ import annotations

from collections import defaultdict
from itertools import combinations, permutations

from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


Factor = tuple[str, int, int | None]


def all_factors() -> list[Factor]:
    factors: list[Factor] = []
    for i in range(4):
        factors.append(("A", i, 0))
        factors.append(("A", i, 1))
    for i in range(4):
        for j in range(i + 1, 4):
            factors.append(("E", i, j))
    return factors


FACTORS = all_factors()


def canonical_edge(i: int, j: int) -> tuple[int, int]:
    return (i, j) if i < j else (j, i)


def transform_factor(f: Factor, perm: tuple[int, ...], swap_anchor: bool) -> Factor:
    kind, a, b = f
    if kind == "A":
        side = int(b)
        if swap_anchor:
            side = 1 - side
        return ("A", perm[a], side)
    i, j = canonical_edge(perm[a], perm[int(b)])
    return ("E", i, j)


def factor_key(f: Factor) -> tuple:
    return f


def pair_key(pair: tuple[Factor, Factor]) -> tuple[Factor, Factor]:
    a, b = pair
    return tuple(sorted((a, b), key=factor_key))  # type: ignore[return-value]


def pair_orbit(pair: tuple[Factor, Factor]) -> set[tuple[Factor, Factor]]:
    out = set()
    for perm in permutations(range(4)):
        for swap in (False, True):
            out.add(pair_key((transform_factor(pair[0], perm, swap), transform_factor(pair[1], perm, swap))))
    return out


def classify_pair(pair: tuple[Factor, Factor]) -> str:
    a, b = pair
    if a[0] == "A" and b[0] == "A":
        if a[1] == b[1]:
            return "Q1_anchor_same_vertex"
        return "Q2_anchor_distinct_same_side" if a[2] == b[2] else "Q3_anchor_distinct_cross"
    if a[0] == "E" and b[0] == "E":
        va = {a[1], int(a[2])}
        vb = {b[1], int(b[2])}
        return "Q6_edge_edge_adjacent" if va & vb else "Q7_edge_edge_disjoint"
    anchor = a if a[0] == "A" else b
    edge = b if a[0] == "A" else a
    edge_vertices = {edge[1], int(edge[2])}
    return "Q4_anchor_edge_incident" if anchor[1] in edge_vertices else "Q5_anchor_edge_disjoint"


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    v = pow(x, (p - 1) // 2, p)
    return -1 if v == p - 1 else v


def factor_value(f: Factor, xs: tuple[int, int, int, int], p: int) -> int:
    kind, a, b = f
    if kind == "A":
        return xs[a] if b == 0 else xs[a] - 1
    return xs[a] - xs[int(b)]


def d4_tuples(p: int):
    values = [x for x in range(p) if x not in (0, 1)]
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            for x3 in values:
                if x3 in (x1, x2):
                    continue
                for x4 in values:
                    if x4 in (x1, x2, x3):
                        continue
                    yield (x1, x2, x3, x4)


def pair_sum(pair: tuple[Factor, Factor], p: int) -> int:
    total = 0
    for xs in d4_tuples(p):
        total += chi(factor_value(pair[0], xs, p), p) * chi(factor_value(pair[1], xs, p), p)
    return total


def pair_sums_many(pairs: list[tuple[Factor, Factor]], p: int) -> dict[tuple[Factor, Factor], int]:
    totals = {pair: 0 for pair in pairs}
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        vals = {factor: chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS}
        for pair in pairs:
            totals[pair] += vals[pair[0]] * vals[pair[1]]
    return totals


def main() -> int:
    all_pairs = [pair_key(pair) for pair in combinations(FACTORS, 2)]
    classes: dict[str, list[tuple[Factor, Factor]]] = defaultdict(list)
    for pair in all_pairs:
        classes[classify_pair(pair)].append(pair)

    direct_primes = [p for p in primes_1mod4_until(29)]

    print("[VALIDACAO]")
    print("hipotese: os 91 termos quadraticos de M4 se particionam em 7 classes por incidencia")
    print("arquivo_teorico: teorias/classificacao_quadratica_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_classificacao_quadratica_c4_gamma.py")
    print("entrada: 14 fatores de c4(Gamma_e), simetria S4 e troca global 0<->1")
    print("criterio_sucesso: classes somam 91, orbitas respeitam classes, valores constantes por classe em primos pequenos")
    print("nivel_rigor: R1/R2 computacional")
    print()

    expected_sizes = {
        "Q1_anchor_same_vertex": 4,
        "Q2_anchor_distinct_same_side": 12,
        "Q3_anchor_distinct_cross": 12,
        "Q4_anchor_edge_incident": 24,
        "Q5_anchor_edge_disjoint": 24,
        "Q6_edge_edge_adjacent": 12,
        "Q7_edge_edge_disjoint": 3,
    }

    class_ok = sum(len(v) for v in classes.values()) == 91 and {
        k: len(v) for k, v in classes.items()
    } == expected_sizes

    orbit_ok = True
    for name, pairs in classes.items():
        for pair in pairs:
            orbit_names = {classify_pair(q) for q in pair_orbit(pair)}
            orbit_ok = orbit_ok and orbit_names == {name}

    value_ok = True
    sums_by_prime = {p: pair_sums_many(all_pairs, p) for p in direct_primes}
    for name in sorted(classes):
        pairs = classes[name]
        print(f"[{name}] tamanho={len(pairs)} representante={pairs[0]}")
        for p in direct_primes:
            vals = [sums_by_prime[p][pair] for pair in pairs]
            unique = sorted(set(vals))
            ok = len(unique) == 1
            value_ok = value_ok and ok
            print(f"  p={p:2d} valores_unicos={unique} ok={ok}")
        print()

    all_ok = class_ok and orbit_ok and value_ok
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"classes={len(classes)}")
    print(f"tamanho_total={sum(len(v) for v in classes.values())}")
    print(f"class_ok={class_ok}")
    print(f"orbit_ok={orbit_ok}")
    print(f"value_ok={value_ok}")
    print(f"multiplicidades={dict(sorted((k, len(v)) for k, v in classes.items()))}")
    print("resultado_obtido: 91 termos quadraticos classificados em 7 classes de incidencia")
    print("limite_da_validacao: valores por classe foram auditados diretamente apenas em primos pequenos; formulas fechadas ficam para S1-242")
    print("proximo_passo: derivar formulas para Q1/Q2/Q3 por fibras")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())

## fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md

# Classificacao Cubica de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Classificacao combinatoria local.

## Nivel de Rigor

R1/R2 computacional.

## Objetivo

Classificar os `binom(14,3)=364` termos cubicos da expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)).
```

A classificacao usa a acao de:

1. permutacoes dos quatro vertices `S4`;
2. troca global dos pontos ancorados `0 <-> 1`.

Nao usa `W_3`, `3F2`, newforms, regressao, LLL ou orbitas `X_k`.

## Fatores

No dominio ordenado:

```txt
D4 = {(x1,x2,x3,x4) : xi notin {0,1}, xi != xj}.
```

ha 14 fatores:

```txt
A_i^0 = x_i,
A_i^1 = x_i - 1,
E_ij  = x_i - x_j, 1 <= i < j <= 4.
```

## Hipotese

Se a classificacao cubica por simetria esta correta, entao os 364 triplos de
fatores se particionam em orbitas sob `S4 x C2`, e os valores por orbita devem
ser constantes em primos pequenos `p == 1 mod 4`.

## Predicao

A auditoria deve:

1. gerar todos os 364 triplos;
2. calcular o representante canonico de cada orbita;
3. reportar multiplicidades;
4. confirmar que cada orbita tem valor constante em primos pequenos.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_cubica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_cubica_c4_gamma.txt`
- CSV: `resultados/classificacao_cubica_c4_gamma.csv`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** duas classes com mesma descricao verbal podem ser
orbitas distintas; por isso a classificacao usa representante canonico, nao
rotulo manual.

**Risco de artefato:** medio se a constancia por orbita for confundida com
formula fechada. Esta etapa nao deriva formulas.

**Metrica mede o avanco real?** Sim para reduzir os 364 termos a classes
auditaveis; nao para `W_3`.

**Explicacao alternativa:** orbitas diferentes podem ter os mesmos valores em
primos pequenos. Isso nao autoriza fusao sem prova adicional.

**Conclusao:** usar a tabela de orbitas cubicas como roteiro para escolher as
primeiras formulas cubicas a derivar.

## Limitacoes

1. Nao deriva formulas fechadas para classes cubicas.
2. Nao consolida o bloco cubico total.
3. Nao valida `W_3`.
4. Nao mapeia para `X_k`.

## Proximo Passo

Escolher as maiores orbitas cubicas com valores polinomiais aparentes e tentar
derivar as primeiras formulas por fibra.

## fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md

# Classificacao quartica de `M4` para `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental estrutural.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota registra a primeira classificacao dos termos quarticos da expansao de
`M4 = 24*2^14*c_4(Gamma_e)`. O objetivo e reduzir os `binom(14,4)=1001` termos
sem repeticao a orbitas sob a simetria `S4` das quatro variaveis e a troca
global dos fatores ancora `0<->1`.

## Problema

Apos fechar os graus `0`, `1`, `2` e `3` como blocos polinomiais, o residuo
`R_ge4` ainda nao apresenta fator de borda universal alem do gcd constante
`48`. Antes de buscar `X_k`, formas modulares ou `W_3`, e necessario separar o
grau quartico em classes orbitais auditaveis.

## Hipotese

Se a acao de `S4 x C2` captura as simetrias naturais dos fatores de
`c_4(Gamma_e)`, entao os 1001 termos quarticos devem se particionar em orbitas
com valores constantes por orbita em somas diretas sobre o dominio `D4`.

## Predicao

Ao executar a auditoria em primos pequenos `p == 1 mod 4`, cada representante
orbital deve ter o mesmo valor que todos os seus transformados.

## Criterio de Sucesso

- total de termos igual a `1001`;
- soma dos tamanhos das classes igual a `1001`;
- cada classe coincide com a orbita gerada do representante;
- cada classe tem valor unico em `p=5,13,17`.

## Criterio de Fracasso

Abandonar esta classificacao se alguma orbita calculada sair da classe
canonizada, se algum termo for perdido/duplicado, ou se dois membros da mesma
orbita tiverem valores diferentes em algum primo de teste.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_quartica_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_quartica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_quartica_c4_gamma.txt`
- CSV: `resultados/classificacao_quartica_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `1001` termos quarticos particionados em `40` orbitas.
- Histograma de tamanhos: `{2: 1, 3: 1, 6: 2, 8: 3, 12: 6, 24: 17, 48: 10}`.
- Limite da validacao: a classificacao nao fornece formulas fechadas para as
  orbitas, nao consolida o bloco quartico e nao valida `X_k` ou `W_3`.

## Red Team

- Contraexemplo simples: um termo fora da contagem `1001`, uma orbita incompleta
  ou valores diferentes dentro da mesma orbita.
- Risco de artefato: erro na acao da troca global `0<->1` sobre fatores
  ancora; mitigado por reusar `transform_factor` da auditoria quadratica.
- Explicacao alternativa: constancia em primos pequenos pode ser apenas
  consequencia da simetria implementada, nao formula fechada.
- Conclusao: manter como classificacao estrutural ate derivar formulas por
  classe.

## Originalidade

Nao foi feita busca de precedencia nesta sessao. A classificacao e um artefato
interno de decomposicao da expansao de `M4`; nao deve ser descrita como
resultado original sem auditoria historica separada.

## Limitacoes

A auditoria usa apenas primos pequenos e verifica constancia orbital, nao
deriva expressoes em `p`, `u`, `T_5`, `X_k` ou `W_3`.

## Proximos Testes

1. Escolher classes quarticas de maior tamanho ou maior valor absoluto.
2. Derivar formulas por fibras para os representantes selecionados.
3. Consolidar subtotais quarticos antes de qualquer comparacao modular.

## fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md

# Classificacao quintica de `M4` para `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental estrutural.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota registra a classificacao dos termos quinticos da expansao de
`M4 = 24*2^14*c_4(Gamma_e)`. O objetivo e reduzir os
`binom(14,5)=2002` termos sem repeticao a orbitas sob `S4` e a troca global
dos fatores ancora `0<->1`.

## Problema

Os graus `0..4` de `M4` foram fechados como polinomiais, e o residuo `R_ge5`
nao tem fator de borda universal. Antes de procurar `X_k` ou `W_3`, a camada de
grau 5 deve ser organizada por orbitas.

## Hipotese

Se a acao de `S4 x C2` ainda captura as simetrias naturais dos fatores de
`c_4(Gamma_e)`, entao os 2002 termos quinticos devem se particionar em orbitas
com valores constantes por orbita.

## Predicao

Ao executar a auditoria em primos pequenos, cada representante orbital deve ter
o mesmo valor que todos os seus transformados.

## Criterio de Sucesso

- total de termos igual a `2002`;
- soma dos tamanhos das classes igual a `2002`;
- cada classe coincide com a orbita gerada do representante;
- cada classe tem valor unico em `p=5,13`.

## Criterio de Fracasso

Abandonar esta classificacao se alguma orbita calculada sair da classe
canonizada, se algum termo for perdido/duplicado, ou se dois membros da mesma
orbita tiverem valores diferentes em algum primo de teste.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_quintica_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_quintica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_quintica_c4_gamma.txt`
- CSV: `resultados/classificacao_quintica_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `2002` termos quinticos particionados em `68` orbitas.
- Histograma de tamanhos: `{4: 2, 6: 3, 8: 1, 12: 4, 24: 36, 48: 22}`.

## Red Team

- Contraexemplo simples: um termo fora da contagem `2002`, uma orbita
  incompleta ou valores diferentes dentro da mesma orbita.
- Risco de artefato: `p=13` ainda e pequeno; a classificacao e estrutural, nao
  formula fechada.
- Explicacao alternativa: constancia orbital decorre da simetria implementada,
  mas nao decide quais orbitas sao polinomiais.
- Conclusao: usar apenas como mapa de grau 5 antes de derivar formulas.

## Limitacoes

A auditoria nao deriva expressoes em `p`, `u`, `T_5`, `X_k` ou `W_3`; tambem
nao consolida o grau 5.

## Proximos Testes

1. Priorizar orbitas de maior tamanho.
2. Auditar representantes em mais primos antes de propor formulas.
3. Consolidar subtotais de grau 5 antes de comparar novo prefixo.

## fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md

# Prova das orbitas (4,2) polinomiais restantes

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O03 e O09.

## Resumo

Esta nota prova as duas orbitas `(4,2)` polinomiais que restavam apos o bloco
`p-7`:

```txt
O03 rep 219, tamanho 6: 12p - 48
O09 rep 252, tamanho 3: 9p - 27
```

No dominio restrito `D`, os representantes valem:

```txt
S_219 = 2p - 8,
S_252 = 3p - 9.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

## Proposicao 1 - Rep 219

O representante e

```txt
M_219 = chi(x(x-1)(y-1)z(x-y)(x-z)).
```

Fixando `x,y notin {0,1}`, `x != y`, a soma interna em `z` e a mesma do bloco
`p-7`:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)).
```

Multiplicando pelo peso externo `chi(x(x-1)(y-1)(x-y))`, obtemos tres
componentes:

```txt
C_1 = - sum chi(x(x-1)(y-1)(x-y))                    = -2,
C_2 = - sum chi(x(x-1)(y-1)(x-y)) chi(x-1)            = p-3,
C_3 = - sum chi(x(x-1)(y-1)(x-y)) chi(y(x-y))         = p-3.
```

Logo

```txt
S_219 = -2 + (p-3) + (p-3) = 2p - 8.
```

Como O03 tem tamanho 6:

```txt
O03 = 6(2p-8) = 12p - 48.
```

## Proposicao 2 - Rep 252

O representante e

```txt
M_252 = chi(y(y-1)z(z-1)(x-y)(x-z)).
```

Agora fixamos `y,z notin {0,1}`, `y != z`, e somamos em `x`:

```txt
sum_{x notin {0,1,y,z}} chi((x-y)(x-z))
= -1 - chi(yz) - chi((1-y)(1-z)).
```

Multiplicando pelo peso externo `chi(y(y-1)z(z-1))`, as tres componentes sao:

```txt
D_1 = - sum chi(y(y-1)z(z-1))                         = p-3,
D_2 = - sum chi(y(y-1)z(z-1)) chi(yz)                 = p-3,
D_3 = - sum chi(y(y-1)z(z-1)) chi((1-y)(1-z))         = p-3.
```

Portanto

```txt
S_252 = 3(p-3) = 3p - 9.
```

Como O09 tem tamanho 3:

```txt
O09 = 3(3p-9) = 9p - 27.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py`
- Resultado: `resultados/auditoria_orbitas_4_2_polinomiais_restantes.txt`
- Status: `PASSOU`

A auditoria verifica:

1. a formula interna em `z` para rep `219`;
2. a formula interna em `x` para rep `252`;
3. as componentes `[-2,p-3,p-3]` e `[p-3,p-3,p-3]`;
4. os valores restritos dos reps `219` e `252`;
5. os totais orbitais O03 e O09.

## Red Team

**Risco de artefato:** o mesmo risco dos blocos anteriores: misturar soma
completa com soma restrita. A prova trabalha diretamente em `D`.

**Risco de sinal:** as orbitas por permutacao usam `chi(-1)=1`; o escopo segue
`p == 1 mod 4`.

**Conclusao:** promover O03 e O09 a R3.

## Limitacoes

Restam apenas as duas orbitas `(4,2)` com termo `u`:

```txt
O04 rep 221: -24 - 12u
O08 rep 238: -24 - 12u
```

## Proximo Passo

Provar O04/O08. A expectativa e que uma das componentes bidimensionais deixe de
ser polinomial e exponha o momento `J=2u`.

## fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_orbitas_4_2_u_restantes_v1.md

# Prova das orbitas (4,2) restantes com termo u

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3 para O04 e O08.

## Resumo

Esta nota fecha as duas ultimas orbitas `(4,2)` de maior risco:

```txt
O04 rep 221, tamanho 6: -24 - 12u
O08 rep 238, tamanho 6: -24 - 12u
```

No dominio restrito `D`, cada representante vale

```txt
-4 - 2u.
```

A decomposicao e paralela aos blocos polinomiais, mas uma das tres componentes
bidimensionais e o momento torcido de Legendre

```txt
sum_v chi(v(v-1)) a_v = -2u.
```

## Definicoes

`D` e o dominio onde todos os nove fatores

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z
```

sao nao nulos.

O traco de Legendre e

```txt
a_v = - sum_t chi(t(t-1)(t-v)).
```

Usamos os lemas R3 ja provados:

```txt
sum_v chi(v)a_v = -2,
sum_v chi(v(v-1))a_v = -2u.
```

Os termos `v=0,1` anulam nos pesos quando necessario.

## Proposicao 1 - Rep 221

O representante e

```txt
M_221 = chi(x y(y-1) z (x-y)(x-z)).
```

Fixando `x,y notin {0,1}`, `x != y`, a soma interna em `z` e:

```txt
sum_{z notin {0,1,x,y}} chi(z(x-z))
= -1 - chi(x-1) - chi(y(x-y)).
```

Multiplicando pelo peso externo `chi(x y(y-1)(x-y))`, obtemos:

```txt
C_1 = - sum chi(x y(y-1)(x-y))                         = -2,
C_2 = - sum chi(x y(y-1)(x-y)) chi(x-1)                 = -2u,
C_3 = - sum chi(x y(y-1)(x-y)) chi(y(x-y))              = -2.
```

Assim

```txt
S_221 = -2 - 2u - 2 = -4 - 2u.
```

Esboco da componente `C_2`: com `y=xv`, o peso vira exatamente uma
reparametrizacao do momento `sum chi(v(v-1))a_v`, com sinal positivo no
somatorio externo e sinal negativo vindo de `a_v`; portanto `C_2=-2u`.

## Proposicao 2 - Rep 238

O representante e

```txt
M_238 = chi((x-1)y(y-1)(z-1)(x-y)(x-z)).
```

Fixando `x,y` e somando em `z`:

```txt
sum_{z notin {0,1,x,y}} chi((z-1)(x-z))
= -1 - chi(-x) - chi((y-1)(x-y)).
```

Como `p == 1 mod 4`, `chi(-x)=chi(x)`. Multiplicando pelo peso externo
`chi((x-1)y(y-1)(x-y))`, as tres componentes sao novamente:

```txt
-2, -2u, -2.
```

Logo

```txt
S_238 = -4 - 2u.
```

## Orbitas

As orbitas auditadas sao:

```txt
O04 = [221, 245, 343, 373, 407, 413]
O08 = [238, 250, 363, 378, 427, 430]
```

Portanto:

```txt
O04 = 6(-4-2u) = -24 - 12u,
O08 = 6(-4-2u) = -24 - 12u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_4_2_u_restantes.py`
- Resultado: `resultados/auditoria_orbitas_4_2_u_restantes.txt`
- Status: `PASSOU`

A auditoria verifica:

1. as formulas internas em `z` para todos os pares admissiveis;
2. as componentes `[-2,-2u,-2]` para reps `221` e `238`;
3. os valores restritos dos representantes;
4. os totais orbitais O04 e O08.

## Red Team

**Risco de artefato:** a prova trabalha diretamente no dominio restrito `D`;
nao compara contra soma completa.

**Risco de normalizacao:** o termo `u` usa a convencao do lab
`p=A^2+B^2`, `A` impar, `u=A^2-B^2`, equivalente a `J(p)=2u`.

**Risco de prova incompleta:** a componente `-2u` depende do lema R3
`sum chi(v(v-1))a_v=-2u`; esta nota nao reprova esse lema, apenas o reutiliza.

**Conclusao:** promover O04/O08 a R3.

## Limitacoes

O resultado fecha as 9 orbitas `(4,2)` de maior risco junto com as notas:

```txt
prova_orbitas_4_2_bloco_p7_v1.md
prova_orbitas_4_2_polinomiais_restantes_v1.md
```

Ainda falta consolidar a contabilidade das 52 masks de risco em uma nota unica.

## Proximo Passo

Consolidar as 12 orbitas de maior risco (`(4,2)`, `(5,3)`, `(6,3)`) em uma
prova agregada, substituindo o mapa R1 por um bloco R3 completo.

## research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv

orbita,grau,tamanho_orbita,representante,primos_presentes,status_incompleto,residues_gate,status_gate,T_61,T_73,T_89,T_97,T_101,T_109,T_113,zero_inteiro_no_gate,zero_inteiro_em_7_primos
1,1,8,1,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1481088,-2627520,-4912320,-6434112,-7300608,-9260160,-10359360,false,false
2,2,4,3,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-740544,-1313760,-2456160,-3217056,-3650304,-4630080,-5179680,false,false
3,2,12,5,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2221632,-3941280,-7368480,-9651168,-10950912,-13890240,-15539040,false,false
4,2,12,6,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
5,3,24,7,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
6,4,6,15,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1110816,-1970640,-3684240,-4825584,-5475456,-6945120,-7769520,false,false
7,3,8,21,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
8,3,24,22,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
9,4,24,23,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
10,4,24,27,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
11,5,24,31,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
12,6,4,63,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,38976,57120,86688,103776,112896,132288,142560,false,false
13,4,2,85,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,19488,28560,43344,51888,56448,66144,71280,false,false
14,4,8,86,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
15,5,8,87,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
16,4,6,90,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,18144,26928,41328,49680,54144,63648,68688,false,false
17,5,24,91,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
18,6,12,95,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
19,6,12,111,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
20,7,8,127,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
21,8,1,255,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,9744,14280,21672,25944,28224,33072,35640,false,false
22,1,6,256,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,38304,56304,85680,102672,111744,131040,141264,false,false
23,2,24,257,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4443264,-7882560,-14736960,-19302336,-21901824,-27780480,-31078080,false,false
24,3,12,259,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
25,3,12,261,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
26,3,12,262,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2221632,-3941280,-7368480,-9651168,-10950912,-13890240,-15539040,false,false
27,4,24,263,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
28,5,6,271,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-421344,-3096720,-3341520,6673680,-11062656,-11924640,-2118960,false,false
29,2,24,272,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
30,3,48,273,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
31,3,48,274,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
32,4,48,275,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
33,4,24,277,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
34,4,48,278,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
35,5,48,279,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
36,4,24,282,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
37,5,48,283,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
38,6,24,287,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
39,3,12,304,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
40,4,48,305,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
41,5,24,307,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
42,5,24,309,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
43,5,24,310,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
44,6,48,311,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
45,7,12,319,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
46,3,12,336,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
47,4,24,337,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
48,4,24,338,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
49,5,24,339,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
50,5,12,341,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
51,5,24,342,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
52,6,24,343,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
53,5,12,346,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
54,6,24,347,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
55,7,12,351,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
56,3,12,352,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
57,4,48,353,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
58,5,24,355,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
59,5,24,357,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
60,5,24,358,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-5760,-9024,-9792,-5568,-13824,-14208,-10944,false,false
61,6,48,359,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
62,7,12,367,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
63,4,24,368,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
64,5,48,369,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
65,5,48,370,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
66,6,48,371,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
67,6,24,373,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
68,6,48,374,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
69,7,48,375,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
70,6,24,378,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
71,7,48,379,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
72,8,24,383,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
73,5,6,496,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,-864,-2064,-1872,528,-3456,-3360,-1584,false,false
74,6,24,497,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
75,7,12,499,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
76,7,12,501,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
77,7,12,502,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
78,8,24,503,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
79,9,6,511,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,7200,43632,38448,-70128,111744,111456,19152,false,false
80,2,12,768,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2221632,-3941280,-7368480,-9651168,-10950912,-13890240,-15539040,false,false
81,3,24,769,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
82,4,12,771,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,116928,171360,260064,311328,338688,396864,427680,false,false
83,3,48,772,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
84,4,48,773,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
85,4,48,774,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
86,5,48,775,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
87,4,24,780,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
88,5,48,781,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
89,6,24,783,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
90,4,24,788,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4443264,-7882560,-14736960,-19302336,-21901824,-27780480,-31078080,false,false
91,5,24,789,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
92,5,24,790,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,233856,342720,520128,622656,677376,793728,855360,false,false
93,6,24,791,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
94,4,24,792,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
95,5,48,793,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
96,6,24,795,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
97,5,48,796,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
98,6,48,797,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
99,6,48,798,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
100,7,48,799,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
101,6,12,828,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,116928,171360,260064,311328,338688,396864,427680,false,false
102,7,24,829,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-744576,-257856,-1447488,1046592,-3617280,4967040,2431296,false,false
103,8,12,831,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-372288,-128928,-723744,523296,-1808640,2483520,1215648,false,false
104,3,24,832,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
105,4,24,833,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
106,4,24,834,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
107,5,24,835,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
108,4,48,836,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
109,5,48,837,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
110,5,48,838,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
111,6,48,839,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
112,4,48,840,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
113,5,48,841,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
114,5,48,842,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
115,6,48,843,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
116,5,48,844,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
117,6,48,845,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
118,6,48,846,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
119,7,48,847,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
120,5,24,852,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
121,6,24,853,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
122,6,24,854,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
123,7,24,855,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
124,5,48,856,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
125,6,48,857,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
126,6,48,858,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
127,7,48,859,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
128,6,48,860,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
129,7,48,861,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
130,7,48,862,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
131,8,48,863,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
132,5,24,872,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
133,6,24,873,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
134,6,24,874,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
135,7,24,875,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
136,6,48,876,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
137,7,48,877,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
138,7,48,878,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
139,8,48,879,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
140,7,24,892,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
141,8,24,893,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
142,8,24,894,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
143,9,24,895,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
144,4,12,960,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
145,5,24,961,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
146,6,12,963,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
147,5,48,964,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
148,6,48,965,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
149,6,48,966,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
150,7,48,967,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
151,6,24,972,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
152,7,48,973,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
153,8,24,975,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
154,6,24,980,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
155,7,24,981,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
156,7,24,982,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
157,8,24,983,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
158,6,24,984,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
159,7,48,985,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
160,8,24,987,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
161,7,48,988,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
162,8,48,989,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
163,8,48,990,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
164,9,48,991,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
165,8,12,1020,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
166,9,24,1021,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
167,10,12,1023,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
168,3,4,1792,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
169,4,8,1793,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
170,5,4,1795,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
171,4,24,1796,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
172,5,24,1797,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
173,5,24,1798,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
174,6,24,1799,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
175,5,12,1804,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
176,6,24,1805,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
177,7,12,1807,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
178,5,24,1812,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
179,6,24,1813,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
180,6,24,1814,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
181,7,24,1815,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
182,5,24,1816,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
183,6,48,1817,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
184,7,24,1819,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
185,6,48,1820,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
186,7,48,1821,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
187,7,48,1822,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
188,8,48,1823,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
189,7,12,1852,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
190,8,24,1853,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
191,9,12,1855,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
192,6,8,1876,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
193,7,8,1877,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
194,7,8,1878,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
195,8,8,1879,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
196,6,24,1880,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
197,7,24,1881,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
198,7,24,1882,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
199,8,24,1883,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
200,7,24,1884,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
201,8,24,1885,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
202,8,24,1886,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
203,9,24,1887,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
204,7,24,1900,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
205,8,48,1901,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
206,9,24,1903,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
207,8,24,1916,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
208,9,24,1917,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
209,9,24,1918,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
210,10,24,1919,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
211,9,4,2044,4,COMPLETO,61:0;73:44;89:0;97:20,FALHA,-28224,5280,-39648,-8352,74496,36672,-99360,false,false
212,10,8,2045,4,COMPLETO,61:0;73:20;89:0;97:40,FALHA,-56448,10560,-79296,-16704,148992,73344,-198720,false,false
213,11,4,2047,4,COMPLETO,61:0;73:40;89:12;97:88,FALHA,9408,-26208,90144,-57504,34560,146496,163296,false,false
214,3,4,2816,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
215,4,24,2817,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
216,5,12,2819,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
217,5,24,2821,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
218,5,24,2822,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
219,6,48,2823,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
220,7,12,2831,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
221,6,8,2837,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-561792,-4128960,-4455360,8898240,-14750208,-15899520,-2825280,false,false
222,6,24,2838,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
223,7,24,2839,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
224,7,24,2843,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-744576,-257856,-1447488,1046592,-3617280,4967040,2431296,false,false
225,8,24,2847,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
226,9,4,2879,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-280896,-2064480,-2227680,4449120,-7375104,-7949760,-1412640,false,false
227,4,8,2880,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
228,5,24,2881,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
229,5,24,2882,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
230,6,24,2883,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
231,6,24,2885,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
232,6,48,2886,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
233,7,48,2887,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
234,6,24,2890,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
235,7,48,2891,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
236,8,24,2895,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
237,7,8,2901,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
238,7,24,2902,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
239,8,24,2903,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
240,7,24,2906,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
241,8,48,2907,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
242,9,24,2911,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
243,7,8,2922,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
244,8,24,2923,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
245,9,24,2927,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
246,10,8,2943,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
247,5,4,3008,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
248,6,24,3009,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
249,7,12,3011,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
250,7,24,3013,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
251,7,24,3014,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
252,8,48,3015,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
253,9,12,3023,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
254,8,8,3029,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
255,8,24,3030,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
256,9,24,3031,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
257,9,24,3035,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
258,10,24,3039,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
259,11,4,3071,4,COMPLETO,61:40;73:52;89:12;97:76,FALHA,4800,29088,25632,-46752,74496,74304,12768,false,false
260,2,3,3072,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,19152,28152,42840,51336,55872,65520,70632,false,false
261,3,24,3073,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
262,4,12,3075,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
263,4,24,3077,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
264,4,24,3078,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
265,5,48,3079,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
266,6,12,3087,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
267,4,12,3092,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
268,5,24,3093,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
269,5,24,3094,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
270,6,24,3095,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
271,4,12,3096,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
272,5,48,3097,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
273,6,24,3099,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
274,5,24,3100,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
275,6,48,3101,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
276,6,48,3102,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
277,7,48,3103,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
278,6,6,3132,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,-864,-2064,-1872,528,-3456,-3360,-1584,false,false
279,7,24,3133,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
280,8,12,3135,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
281,6,6,3157,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,38304,56304,85680,102672,111744,131040,141264,false,false
282,6,24,3158,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
283,7,24,3159,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
284,6,12,3162,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
285,7,48,3163,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
286,8,24,3167,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
287,6,6,3177,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2016,-2448,-3024,-3312,-3456,-3744,-3888,false,false
288,7,24,3179,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
289,8,24,3183,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
290,8,12,3197,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
291,8,12,3198,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
292,9,24,3199,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
293,10,3,3327,4,COMPLETO,61:0;73:16;89:0;97:84,FALHA,-21168,3960,-29736,-6264,55872,27504,-74520,false,false
294,3,12,3328,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
295,4,48,3329,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
296,5,24,3331,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
297,5,24,3333,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
298,5,24,3334,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-5760,-9024,-9792,-5568,-13824,-14208,-10944,false,false
299,6,48,3335,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
300,7,12,3343,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
301,4,48,3344,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
302,5,48,3345,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
303,5,48,3346,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
304,6,48,3347,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
305,5,48,3348,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
306,6,48,3349,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
307,6,48,3350,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
308,7,48,3351,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
309,5,48,3352,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
310,6,48,3353,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
311,6,48,3354,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
312,7,48,3355,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
313,6,48,3356,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
314,7,48,3357,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
315,7,48,3358,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
316,8,48,3359,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
317,5,24,3376,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
318,6,48,3377,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
319,7,24,3379,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
320,6,48,3380,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
321,7,48,3381,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
322,7,48,3382,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
323,8,48,3383,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
324,7,24,3388,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
325,8,48,3389,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
326,9,24,3391,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
327,5,24,3408,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
328,6,48,3409,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
329,6,48,3410,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
330,7,48,3411,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
331,7,24,3413,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
332,7,48,3414,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
333,8,48,3415,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
334,7,24,3418,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
335,8,48,3419,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
336,9,24,3423,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
337,5,24,3424,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
338,6,48,3425,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
339,6,48,3426,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
340,7,48,3427,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
341,7,48,3429,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
342,7,24,3430,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
343,8,48,3431,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
344,7,24,3433,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
345,8,48,3435,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
346,9,24,3439,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
347,6,48,3440,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
348,7,48,3441,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
349,7,48,3442,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
350,8,48,3443,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
351,7,48,3444,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
352,8,48,3445,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
353,8,48,3446,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
354,9,48,3447,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
355,7,48,3448,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,57600,349056,307584,-561024,893952,891648,153216,false,false
356,8,48,3449,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
357,8,48,3450,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,57600,349056,307584,-561024,893952,891648,153216,false,false
358,9,48,3451,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
359,8,48,3452,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
360,9,48,3453,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
361,9,48,3454,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
362,10,48,3455,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
363,7,12,3568,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
364,8,48,3569,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
365,9,24,3571,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
366,9,24,3573,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
367,9,24,3574,4,COMPLETO,61:0;73:0;89:0;97:8,FALHA,72576,-22848,-168000,-220608,-32256,-276864,-75456,false,false
368,10,48,3575,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
369,11,12,3583,4,COMPLETO,61:16;73:52;89:0;97:76,FALHA,-4800,38880,-43680,-15840,14592,-37440,-252000,false,false
370,4,12,3840,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
371,5,24,3841,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
372,6,12,3843,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
373,5,48,3844,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
374,6,48,3845,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
375,6,48,3846,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
376,7,48,3847,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
377,6,24,3852,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
378,7,48,3853,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
379,8,24,3855,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
380,6,24,3860,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
381,7,24,3861,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
382,7,24,3862,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
383,8,24,3863,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
384,6,24,3864,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
385,7,48,3865,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
386,8,24,3867,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
387,7,48,3868,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
388,8,48,3869,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
389,8,48,3870,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
390,9,48,3871,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
391,8,12,3900,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
392,9,24,3901,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
393,10,12,3903,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
394,5,24,3904,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
395,6,24,3905,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
396,6,24,3906,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
397,7,24,3907,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
398,6,48,3908,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
399,7,48,3909,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
400,7,48,3910,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
401,8,48,3911,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
402,6,48,3912,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
403,7,48,3913,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
404,7,48,3914,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
405,8,48,3915,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
406,7,48,3916,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
407,8,48,3917,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
408,8,48,3918,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
409,9,48,3919,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
410,7,24,3924,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
411,8,24,3925,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
412,8,24,3926,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
413,9,24,3927,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
414,7,48,3928,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
415,8,48,3929,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
416,8,48,3930,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
417,9,48,3931,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
418,8,48,3932,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
419,9,48,3933,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
420,9,48,3934,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
421,10,48,3935,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
422,7,24,3944,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
423,8,24,3945,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
424,8,24,3946,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
425,9,24,3947,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
426,8,48,3948,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
427,9,48,3949,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
428,9,48,3950,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
429,10,48,3951,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
430,9,24,3964,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
431,10,24,3965,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
432,10,24,3966,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
433,11,24,3967,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
434,6,12,4032,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
435,7,24,4033,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
436,8,12,4035,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
437,7,48,4036,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
438,8,48,4037,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
439,8,48,4038,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
440,9,48,4039,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
441,8,24,4044,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
442,9,48,4045,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
443,10,24,4047,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
444,8,24,4052,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
445,9,24,4053,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
446,9,24,4054,4,COMPLETO,61:0;73:60;89:0;97:28,FALHA,-169344,31680,-237888,-50112,446976,220032,-596160,false,false
447,10,24,4055,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
448,8,24,4056,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
449,9,48,4057,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
450,10,24,4059,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
451,9,48,4060,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
452,10,48,4061,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
453,10,48,4062,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
454,11,48,4063,4,COMPLETO,61:8;73:4;89:0;97:28,FALHA,-19200,155520,-174720,-63360,58368,-149760,-1008000,false,false
455,10,12,4092,4,COMPLETO,61:0;73:64;89:0;97:60,FALHA,-84672,15840,-118944,-25056,223488,110016,-298080,false,false
456,11,24,4093,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
457,12,12,4095,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
458,4,3,7680,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-555408,-985320,-1842120,-2412792,-2737728,-3472560,-3884760,false,false
459,5,24,7681,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
460,6,12,7683,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
461,6,12,7685,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,116928,171360,260064,311328,338688,396864,427680,false,false
462,6,12,7686,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
463,7,24,7687,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
464,8,6,7695,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,58464,85680,130032,155664,169344,198432,213840,false,false
465,6,24,7697,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
466,6,24,7698,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-5760,-9024,-9792,-5568,-13824,-14208,-10944,false,false
467,7,48,7699,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
468,7,24,7701,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
469,7,48,7702,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
470,8,48,7703,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
471,7,24,7706,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
472,8,48,7707,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
473,9,24,7711,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
474,8,12,7731,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
475,8,24,7733,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
476,8,24,7734,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
477,9,48,7735,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
478,10,12,7743,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
479,8,6,7765,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-186144,-64464,-361872,261648,-904320,1241760,607824,false,false
480,8,24,7766,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
481,9,24,7767,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
482,8,6,7770,4,COMPLETO,61:8;73:52;89:12;97:88,FALHA,1632,-1104,1776,-5616,6528,-15072,-8880,false,false
483,9,24,7771,4,COMPLETO,61:0;73:60;89:0;97:28,FALHA,-169344,31680,-237888,-50112,446976,220032,-596160,false,false
484,10,12,7775,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
485,8,12,7782,4,COMPLETO,61:24;73:56;89:60;97:36,FALHA,5568,-1440,5856,-3552,13056,-29376,-13152,false,false
486,9,48,7783,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
487,10,12,7791,4,COMPLETO,61:0;73:64;89:0;97:60,FALHA,-84672,15840,-118944,-25056,223488,110016,-298080,false,false
488,10,24,7799,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
489,10,24,7803,4,COMPLETO,61:0;73:0;89:0;97:8,FALHA,72576,-22848,-168000,-220608,-32256,-276864,-75456,false,false
490,11,24,7807,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
491,12,3,7935,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-93072,-32232,-180936,130824,-452160,620880,303912,false,false
492,5,6,7936,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,-864,-2064,-1872,528,-3456,-3360,-1584,false,false
493,6,24,7937,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
494,7,12,7939,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
495,7,12,7941,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
496,7,12,7942,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
497,8,24,7943,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
498,9,6,7951,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,7200,43632,38448,-70128,111744,111456,19152,false,false
499,6,24,7952,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
500,7,48,7953,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
501,7,48,7954,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
502,8,48,7955,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
503,8,24,7957,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
504,8,48,7958,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
505,9,48,7959,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
506,8,24,7962,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
507,9,48,7963,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
508,10,24,7967,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
509,7,12,7984,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
510,8,48,7985,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
511,9,24,7987,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
512,9,24,7989,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
513,9,24,7990,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
514,10,48,7991,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
515,11,12,7999,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
516,7,12,8016,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
517,8,24,8017,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-744576,-257856,-1447488,1046592,-3617280,4967040,2431296,false,false
518,8,24,8018,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
519,9,24,8019,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
520,9,12,8021,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
521,9,24,8022,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
522,10,24,8023,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
523,9,12,8026,4,COMPLETO,61:0;73:64;89:0;97:60,FALHA,-84672,15840,-118944,-25056,223488,110016,-298080,false,false
524,10,24,8027,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
525,11,12,8031,4,COMPLETO,61:0;73:52;89:36;97:80,FALHA,28224,-78624,270432,-172512,103680,439488,489888,false,false
526,7,12,8032,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
527,8,48,8033,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
528,9,24,8035,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
529,9,24,8037,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
530,9,24,8038,4,COMPLETO,61:0;73:0;89:0;97:8,FALHA,72576,-22848,-168000,-220608,-32256,-276864,-75456,false,false
531,10,48,8039,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
532,11,12,8047,4,COMPLETO,61:16;73:52;89:0;97:76,FALHA,-4800,38880,-43680,-15840,14592,-37440,-252000,false,false
533,8,24,8048,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
534,9,48,8049,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
535,9,48,8050,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
536,10,48,8051,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
537,10,24,8053,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
538,10,48,8054,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
539,11,48,8055,4,COMPLETO,61:8;73:4;89:0;97:28,FALHA,-19200,155520,-174720,-63360,58368,-149760,-1008000,false,false
540,10,24,8058,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
541,11,48,8059,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
542,12,24,8063,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
543,9,6,8176,4,COMPLETO,61:0;73:32;89:0;97:76,FALHA,-42336,7920,-59472,-12528,111744,55008,-149040,false,false
544,10,24,8177,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
545,11,12,8179,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
546,11,12,8181,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
547,11,12,8182,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-372288,-128928,-723744,523296,-1808640,2483520,1215648,false,false
548,12,24,8183,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
549,13,6,8191,4,COMPLETO,61:0;73:60;89:60;97:40,FALHA,14112,-39312,135216,-86256,51840,219744,244944,false,false
550,6,1,16128,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-70224,-516120,-556920,1112280,-1843776,-1987440,-353160,false,false
551,7,8,16129,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
552,8,4,16131,4,COMPLETO,61:40;73:52;89:12;97:76,FALHA,4800,29088,25632,-46752,74496,74304,12768,false,false
553,8,12,16133,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
554,8,12,16134,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
555,9,24,16135,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
556,10,6,16143,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,7200,43632,38448,-70128,111744,111456,19152,false,false
557,9,8,16149,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
558,9,24,16150,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
559,10,24,16151,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
560,10,24,16155,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
561,11,24,16159,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
562,12,4,16191,4,COMPLETO,61:0;73:40;89:12;97:88,FALHA,9408,-26208,90144,-57504,34560,146496,163296,false,false
563,10,2,16213,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-140448,-1032240,-1113840,2224560,-3687552,-3974880,-706320,false,false
564,10,8,16214,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
565,11,8,16215,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
566,10,6,16218,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,6048,43248,37296,-73968,111744,111072,16848,false,false
567,11,24,16219,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
568,12,12,16223,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
569,12,12,16239,4,COMPLETO,61:16;73:52;89:0;97:76,FALHA,-4800,38880,-43680,-15840,14592,-37440,-252000,false,false
570,13,8,16255,4,COMPLETO,61:0;73:12;89:24;97:84,FALHA,18816,-52416,180288,-115008,69120,292992,326592,false,false
571,14,1,16383,4,COMPLETO,61:0;73:44;89:24;97:68,FALHA,2352,-6552,22536,-14376,8640,36624,40824,false,false

## research/tarefas/T-053/outbox/tabelas/anomalia_36_sobreviventes.csv

orbita,grau,tam,fecha_em,primos,classe1,classe5,quasi_polinomio
28,5,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
37,5,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
38,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
41,5,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
45,7,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
88,5,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
98,6,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
100,7,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
102,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
103,8,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
217,5,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
220,7,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
221,6,8,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
222,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
223,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
224,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
225,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
226,9,4,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
231,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
253,9,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
306,6,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
346,9,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
380,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
411,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
431,10,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
479,8,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
491,12,3,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
499,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
503,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
512,9,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
517,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
547,11,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
550,6,1,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
553,8,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
563,10,2,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
566,10,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false

## research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js

// T-053 — gate de orbitas de D4 sob G = S4 x C2.
//
// Entrada: histogramas de padrao de sinal produzidos por enumera_padroes_sinais.cpp.
// Familia de candidatos: PRE-REGISTRADA em bundle/instrucoes.md, secao "A familia de
// candidatos". Nada aqui a reescreve.
//
// GROUND TRUTH primeiro (papel secao 3): antes de emitir qualquer resultado novo, o script
//   (a) reconstroi as 3 tabelas de estratos congeladas (61/73/89/97) do histograma;
//   (b) reproduz as 29 linhas do gate congelado mapa_estratos_nao_globais_s1_309.csv;
//   (c) reconfere o grupo contra o congelado: 91 pares -> 7 classes Q1..Q7 nos tamanhos
//       que auditoria_classificacao_quadratica_c4_gamma.py declara.
// Falhou qualquer uma, nenhum resultado abaixo vale.

"use strict";
const fs = require("fs");
const path = require("path");

const RAIZ = path.resolve(__dirname, "..", "..");
const BUNDLE = path.join(RAIZ, "bundle", "arquivos", "legacy", "labs", "sato_tate_vertical_cliques");
const TAB = path.join(RAIZ, "outbox", "tabelas");
const GATE_PRIMES = [61, 73, 89, 97];
const FORA_DO_GATE = [101, 109, 113];
const TODOS = [...GATE_PRIMES, ...FORA_DO_GATE];
const N = 14, NMASK = 1 << N;
const out = [];
const say = (s) => { out.push(s); console.log(s); };

// ---------------------------------------------------------------- os 14 fatores e o grupo
// all_factors() verbatim de auditoria_classificacao_quadratica_c4_gamma.py
const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));

// transform_factor(f, perm, swap_anchor) verbatim do mesmo modulo
function transformFactor(f, perm, swap) {
  const [kind, a, b] = f;
  if (kind === "A") { let side = b; if (swap) side = 1 - side; return ["A", perm[a], side]; }
  const i = perm[a], j = perm[b];
  return ["E", Math.min(i, j), Math.max(i, j)];
}
function permutacoes(arr) {
  if (arr.length <= 1) return [arr];
  const r = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const q of permutacoes(rest)) r.push([arr[i], ...q]);
  }
  return r;
}
// G = S4 x C2, ordem 48, como permutacoes dos 14 indices de fator
const G = [];
for (const perm of permutacoes([0, 1, 2, 3])) for (const swap of [false, true]) {
  const img = FACTORS.map((f) => INDEX.get(KEY(transformFactor(f, perm, swap))));
  if (img.some((v) => v === undefined)) throw new Error("acao do grupo saiu do conjunto de fatores");
  G.push(img);
}

// ------------------------------------------------------- (c) conferencia do grupo congelado
function classifyPair(a, b) {                       // classify_pair verbatim
  if (a[0] === "A" && b[0] === "A") {
    if (a[1] === b[1]) return "Q1_anchor_same_vertex";
    return a[2] === b[2] ? "Q2_anchor_distinct_same_side" : "Q3_anchor_distinct_cross";
  }
  if (a[0] === "E" && b[0] === "E") {
    const va = new Set([a[1], a[2]]), vb = new Set([b[1], b[2]]);
    return [...va].some((v) => vb.has(v)) ? "Q6_edge_edge_adjacent" : "Q7_edge_edge_disjoint";
  }
  const anchor = a[0] === "A" ? a : b, edge = a[0] === "A" ? b : a;
  return (anchor[1] === edge[1] || anchor[1] === edge[2]) ? "Q4_anchor_edge_incident" : "Q5_anchor_edge_disjoint";
}
const TAM_ESPERADO = { Q1_anchor_same_vertex: 4, Q2_anchor_distinct_same_side: 12,
  Q3_anchor_distinct_cross: 12, Q4_anchor_edge_incident: 24, Q5_anchor_edge_disjoint: 24,
  Q6_edge_edge_adjacent: 12, Q7_edge_edge_disjoint: 3 };

// orbitas de mascaras sob G
function orbitasDeMascaras() {
  const orbId = new Int32Array(NMASK).fill(-1);
  const orbs = [];
  const permMask = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
  for (let m = 0; m < NMASK; m++) {
    if (orbId[m] !== -1) continue;
    const id = orbs.length, membros = new Set();
    for (const g of G) membros.add(permMask(g, m));
    for (const s of membros) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...membros].sort((a, b) => a - b) });
  }
  return { orbId, orbs };
}
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }

// -------------------------------------------------------------------- leitura e transformada
function lerHistograma(p) {
  const f = path.join(TAB, `hist_sinais_p${p}.csv`);
  const h = new Float64Array(NMASK);
  const linhas = fs.readFileSync(f, "utf8").trim().split(/\r?\n/).slice(1);
  let soma = 0;
  for (const l of linhas) { const c = l.split(","); const m = +c[1], n = +c[3]; h[m] = n; soma += n; }
  return { h, soma, linhas: linhas.length };
}
// Walsh-Hadamard: W[S] = sum_m h[m] * (-1)^popcount(S & m) = soma sobre D4 de prod_{f in S} chi(f)
function wht(h) {
  const w = Float64Array.from(h);
  for (let len = 1; len < NMASK; len <<= 1)
    for (let i = 0; i < NMASK; i += len << 1)
      for (let j = i; j < i + len; j++) { const a = w[j], b = w[j + len]; w[j] = a + b; w[j + len] = a - b; }
  return w;
}
const modNorm = (x, m) => { const r = x % m; return r < 0 ? r + m : r; };

// elementary_coeff(n,d): coeficiente de z^d em (1+z)^(14-n)(1-z)^n
function elementaryCoeff(n, d) {
  let poly = new Array(N + 1).fill(0); poly[0] = 1;
  for (let i = 0; i < N; i++) { const s = i < n ? -1 : 1; for (let k = Math.min(i + 1, N); k >= 1; k--) poly[k] += s * poly[k - 1]; }
  return poly[d];
}

// ============================================================================ GROUND TRUTH
say("[GROUND_TRUTH]");
let gtFalhas = 0;

// (c) grupo
{
  const pares = [], classes = {};
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) pares.push([FACTORS[i], FACTORS[j]]);
  for (const [a, b] of pares) { const c = classifyPair(a, b); classes[c] = (classes[c] || 0) + 1; }
  const tamOk = JSON.stringify(Object.keys(classes).sort().map((k) => [k, classes[k]]))
             === JSON.stringify(Object.keys(TAM_ESPERADO).sort().map((k) => [k, TAM_ESPERADO[k]]));
  // orbitas de pares sob G respeitam as classes (orbit_ok do congelado)
  const { orbId } = orbitasDeMascaras();
  let orbitaRespeitaClasse = true;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const alvo = classifyPair(FACTORS[i], FACTORS[j]);
    for (const g of G) { const a = FACTORS[g[i]], b = FACTORS[g[j]];
      if (classifyPair(a, b) !== alvo) orbitaRespeitaClasse = false; }
  }
  const nOrbPares = new Set();
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) nOrbPares.add(orbId[(1 << i) | (1 << j)]);
  say(`grupo_ordem=${G.length}`);
  say(`grupo_ordem_esperada=48 ok=${G.length === 48}`);
  say(`pares=${pares.length} esperado=91 ok=${pares.length === 91}`);
  say(`classes_tamanhos=${JSON.stringify(classes)}`);
  say(`classes_batem_congelado=${tamOk}`);
  say(`orbitas_de_pares=${nOrbPares.size} classes_congeladas=7 ok=${nOrbPares.size === 7}`);
  say(`orbita_respeita_classe=${orbitaRespeitaClasse}`);
  if (!(tamOk && pares.length === 91 && G.length === 48 && nOrbPares.size === 7 && orbitaRespeitaClasse)) gtFalhas++;
}

// (a) tabelas de estratos congeladas
const HIST = {}, W = {}, COUNT_NEGS = {};
for (const p of TODOS) {
  const { h, soma, linhas } = lerHistograma(p);
  const esperado = (p - 2) * (p - 3) * (p - 4) * (p - 5);
  if (soma !== esperado) { say(`FALHA soma do histograma p=${p}: ${soma} != ${esperado}`); gtFalhas++; }
  HIST[p] = h; W[p] = wht(h);
  const cn = new Array(N + 1).fill(0);
  for (let m = 0; m < NMASK; m++) if (h[m]) cn[popcount(m)] += h[m];
  COUNT_NEGS[p] = cn;
  say(`p=${p} |D4|=${soma} esperado=${esperado} ok=${soma === esperado} padroes_ocupados=${linhas}`);
}

function conferirCongelada(arquivo, colContrib, colRes) {
  const txt = fs.readFileSync(path.join(BUNDLE, "resultados", arquivo), "utf8").trim().split(/\r?\n/);
  const head = txt[0].split(","); let cel = 0, bad = 0;
  for (const l of txt.slice(1)) {
    const c = l.split(","), r = {}; head.forEach((k, i) => r[k] = c[i]);
    const p = +r.p, mod = +r.mod, negs = +r.negs;
    const contribEsp = +r[colContrib], resEsp = +r[colRes];
    const cnt = COUNT_NEGS[p][negs];
    const contrib = cnt * (elementaryCoeff(negs, 7) + elementaryCoeff(negs, 8));
    cel += 4;
    if (+r.zeros !== 0) { bad++; say(`  DIVERGENCIA zeros p=${p} negs=${negs}`); }
    if (cnt !== +r.count) { bad++; say(`  DIVERGENCIA count p=${p} negs=${negs} obtido=${cnt} congelado=${r.count}`); }
    if (contrib !== contribEsp) { bad++; say(`  DIVERGENCIA contribuicao p=${p} negs=${negs} obtido=${contrib} congelado=${contribEsp}`); }
    if (modNorm(contrib, mod) !== resEsp) { bad++; say(`  DIVERGENCIA residuo p=${p} negs=${negs} obtido=${modNorm(contrib, mod)} congelado=${resEsp}`); }
  }
  say(`${arquivo}: linhas=${txt.length - 1} celulas=${cel} divergencias=${bad}`);
  if (bad) gtFalhas++;
  return txt.length - 1;
}
let linhasCongeladas = 0;
linhasCongeladas += conferirCongelada("contra_auditoria_p61_e7_e8_padroes.csv", "contribution_e7e8", "residue_e7e8");
linhasCongeladas += conferirCongelada("classificacao_excecoes_agregados_e7_padroes.csv", "contribution_e7e8", "residue_e7e8");
linhasCongeladas += conferirCongelada("granular_p97_estratos_sinais.csv", "coeff_sum_e7e8", "residue_e7e8");

// (b) reproduzir as 29 linhas do gate congelado
function groupKey(name, negs) {                      // group_key verbatim
  if (name === "individual") return `n=${negs}`;
  if (name === "paridade") return negs % 2 === 0 ? "negs_par" : "negs_impar";
  if (name === "metade") return negs <= 7 ? "n<=7" : "n>=8";
  if (name === "complemento") return `pair=${Math.min(negs, 15 - negs)}`;
  if (name === "faixa_central") return (negs >= 6 && negs <= 9) ? "central_6_9" : "borda";
  throw new Error(name);
}
const AGRUPAMENTOS = ["individual", "paridade", "metade", "complemento", "faixa_central"];
{
  const linhas = [];
  for (const g of AGRUPAMENTOS) {
    const acc = new Map();
    for (const p of GATE_PRIMES) for (let n = 0; n <= N; n++) {
      const cnt = COUNT_NEGS[p][n];
      if (!cnt) continue;                            // estrato ausente: o congelado o IGNORA (OP-116)
      const k = `${groupKey(g, n)} ${p}`;
      acc.set(k, (acc.get(k) || 0) + cnt * (elementaryCoeff(n, 7) + elementaryCoeff(n, 8)));
    }
    const porGrupo = new Map();
    for (const [k, v] of acc) { const [key, p] = k.split(" ");
      if (!porGrupo.has(key)) porGrupo.set(key, []); porGrupo.get(key).push([+p, modNorm(v, +p - 5)]); }
    for (const key of [...porGrupo.keys()].sort()) {
      const res = porGrupo.get(key).sort((a, b) => a[0] - b[0]);
      linhas.push({ grouping: g, group: key,
        residues_gate: res.map(([p, r]) => `${p}:${r}`).join(";"),
        status_gate: res.every(([, r]) => r === 0) ? "FECHA" : "FALHA" });
    }
  }
  const congelado = fs.readFileSync(path.join(BUNDLE, "resultados", "mapa_estratos_nao_globais_s1_309.csv"), "utf8")
    .trim().split(/\r?\n/).slice(1).map((l) => { const c = l.split(","); return { grouping: c[0], group: c[1], residues_gate: c[2], status_gate: c[3] }; });
  let bad = 0;
  const chave = (r) => `${r.grouping}|${r.group}`;
  const meu = new Map(linhas.map((r) => [chave(r), r]));
  for (const r of congelado) { const m = meu.get(chave(r));
    if (!m || m.residues_gate !== r.residues_gate || m.status_gate !== r.status_gate) { bad++;
      say(`  DIVERGENCIA gate ${chave(r)} obtido=${m ? m.residues_gate + "/" + m.status_gate : "AUSENTE"} congelado=${r.residues_gate}/${r.status_gate}`); } }
  say(`gate_s1_309_congelado: linhas=${congelado.length} reproduzidas=${congelado.length - bad} divergencias=${bad}`);
  if (bad || congelado.length !== 29) gtFalhas++;
}
say(`status_ground_truth: ${gtFalhas === 0 ? "PASSOU" : "FALHOU"} (falhas=${gtFalhas})`);
if (gtFalhas) { fs.writeFileSync(path.join(TAB, "saida_gate_orbitas_s1_311.txt"), out.join("\n") + "\n"); process.exit(1); }
say("");

// ================================================================ PREDICAO 2 pre-registrada
say("[PREDICAO_2_W_CONSTANTE_NA_ORBITA]");
const { orbId, orbs } = orbitasDeMascaras();
{
  let viola = 0, checados = 0, maxDesvio = 0;
  for (const o of orbs) { for (const p of TODOS) { const v0 = W[p][o.membros[0]];
    for (const s of o.membros) { checados++; const d = Math.abs(W[p][s] - v0); if (d > 0) { viola++; maxDesvio = Math.max(maxDesvio, d); } } } }
  say(`orbitas=${orbs.length} pares_(orbita,primo)_checados=${checados} violacoes=${viola} desvio_max=${maxDesvio}`);
  say(`predicao_2_confirmada=${viola === 0}`);
}
say("");

// ============================================================== MULTIPLICIDADE, antes de ler
say("[MULTIPLICIDADE]");
const orbsGate = orbs.filter((o) => o.grau >= 1);           // grau 0 = conjunto vazio, fora da familia (d = 1..14)
const porGrau = {};
for (const o of orbsGate) porGrau[o.grau] = (porGrau[o.grau] || 0) + 1;
say(`subconjuntos_possiveis=2^14=${NMASK}`);
say(`orbitas_totais_incluindo_grau_0=${orbs.length}`);
say(`orbitas_ao_gate_graus_1_a_14=${orbsGate.length}`);
for (let d = 1; d <= N; d++) say(`  grau_${d}: orbitas=${porGrau[d] || 0} subconjuntos=${binom(N, d)}`);
function binom(n, k) { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return Math.round(r); }
say("");

// ============================================================================== O GATE
// candidato nivel 1 (familia pre-registrada, item 3): uma orbita = um candidato.
// T_O(p) = soma sobre D4 de soma_{S em O} prod_{f em S} chi(f) = soma_{S em O} W_S(p)
function TO(o, p) { let s = 0; const w = W[p]; for (const m of o.membros) s += w[m]; return s; }

say("[GATE_ORBITAS]");
const linhasGate = [];
for (const o of orbsGate) {
  const res = GATE_PRIMES.map((p) => [p, modNorm(TO(o, p), p - 5)]);
  const inteiros = TODOS.map((p) => TO(o, p));
  const primosPresentes = GATE_PRIMES.length;   // T_O e soma sobre TODO D4: definida em todo primo
  const fecha = res.every(([, r]) => r === 0);
  const zeroInteiroNoGate = GATE_PRIMES.every((p, i) => inteiros[i] === 0);
  const zeroInteiroEm7 = inteiros.every((v) => v === 0);
  linhasGate.push({ orbita: o.id, grau: o.grau, tamanho_orbita: o.membros.length,
    representante: o.rep, primos_presentes: primosPresentes,
    status_incompleto: primosPresentes === 4 ? "COMPLETO" : "INCOMPLETO",
    residues_gate: res.map(([p, r]) => `${p}:${r}`).join(";"),
    status_gate: primosPresentes === 4 && fecha ? "FECHA" : "FALHA",
    T_61: inteiros[0], T_73: inteiros[1], T_89: inteiros[2], T_97: inteiros[3],
    T_101: inteiros[4], T_109: inteiros[5], T_113: inteiros[6],
    zero_inteiro_no_gate: zeroInteiroNoGate, zero_inteiro_em_7_primos: zeroInteiroEm7 });
}
const fecham = linhasGate.filter((r) => r.status_gate === "FECHA");
const incompletas = linhasGate.filter((r) => r.status_incompleto === "INCOMPLETO");
say(`candidatos_nivel_1_ao_gate=${linhasGate.length}`);
say(`linhas_INCOMPLETO=${incompletas.length}   (contadas como fechamento: 0, por construcao)`);
say(`fecham_nos_quatro_primos=${fecham.length}`);
const fechamZero = fecham.filter((r) => r.zero_inteiro_no_gate);
say(`  destes, com T_O = 0 como INTEIRO nos quatro primos=${fechamZero.length}`);
say(`  destes, com T_O = 0 como INTEIRO nos sete primos=${fecham.filter((r) => r.zero_inteiro_em_7_primos).length}`);
say(`  destes, com algum T_O != 0 (fechamento nao trivial)=${fecham.filter((r) => !r.zero_inteiro_no_gate).length}`);
say(`fecham_por_grau=${JSON.stringify(fecham.reduce((a, r) => (a[r.grau] = (a[r.grau] || 0) + 1, a), {}))}`);
say("");

// candidato nivel 2 (item 5): os 5 agrupamentos pre-registrados sobre o rotulo de orbita (grau)
say("[GATE_AGRUPAMENTOS_SOBRE_ROTULO_DE_ORBITA]");
const linhasAgr = [];
for (const g of AGRUPAMENTOS) {
  const grupos = new Map();
  for (const o of orbsGate) { const k = groupKey(g, o.grau); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(o); }
  for (const k of [...grupos.keys()].sort()) {
    const membros = grupos.get(k);
    const inteiros = TODOS.map((p) => membros.reduce((s, o) => s + TO(o, p), 0));
    const res = GATE_PRIMES.map((p, i) => [p, modNorm(inteiros[i], p - 5)]);
    linhasAgr.push({ grouping: g, group: k, orbitas_no_grupo: membros.length, primos_presentes: 4,
      status_incompleto: "COMPLETO", residues_gate: res.map(([p, r]) => `${p}:${r}`).join(";"),
      status_gate: res.every(([, r]) => r === 0) ? "FECHA" : "FALHA",
      T_61: inteiros[0], T_73: inteiros[1], T_89: inteiros[2], T_97: inteiros[3],
      T_101: inteiros[4], T_109: inteiros[5], T_113: inteiros[6],
      zero_inteiro_no_gate: GATE_PRIMES.every((p, i) => inteiros[i] === 0) });
  }
}
const fechamAgr = linhasAgr.filter((r) => r.status_gate === "FECHA");
say(`candidatos_nivel_2_ao_gate=${linhasAgr.length}`);
say(`fecham_nos_quatro_primos=${fechamAgr.length}`);
for (const r of fechamAgr) say(`  ${r.grouping}::${r.group} -> ${r.residues_gate} | T inteiros: ${r.T_61},${r.T_73},${r.T_89},${r.T_97} | zero_inteiro=${r.zero_inteiro_no_gate}`);
say(`TOTAL_candidatos_ao_gate=${linhasGate.length + linhasAgr.length}`);
say(`TOTAL_fechamentos=${fecham.length + fechamAgr.length}`);
say("");

// escreve tabelas
const csv = (rows, cols) => [cols.join(",")].concat(rows.map((r) => cols.map((c) => r[c]).join(","))).join("\n") + "\n";
fs.writeFileSync(path.join(TAB, "gate_orbitas_s1_311.csv"), csv(linhasGate,
  ["orbita", "grau", "tamanho_orbita", "representante", "primos_presentes", "status_incompleto",
   "residues_gate", "status_gate", "T_61", "T_73", "T_89", "T_97", "T_101", "T_109", "T_113",
   "zero_inteiro_no_gate", "zero_inteiro_em_7_primos"]));
fs.writeFileSync(path.join(TAB, "gate_agrupamentos_orbitas_s1_311.csv"), csv(linhasAgr,
  ["grouping", "group", "orbitas_no_grupo", "primos_presentes", "status_incompleto", "residues_gate",
   "status_gate", "T_61", "T_73", "T_89", "T_97", "T_101", "T_109", "T_113", "zero_inteiro_no_gate"]));

// ===================================================== CONTROLE 2 (decisivo): anti-R-13
say("[CONTROLE_ANTI_R13]");
const todosFechamentos = [
  ...fecham.map((r) => ({ rotulo: `orbita_${r.orbita}(grau=${r.grau},|O|=${r.tamanho_orbita})`, ...r })),
  ...fechamAgr.map((r) => ({ rotulo: `${r.grouping}::${r.group}`, ...r })),
];
say(`fechamentos_a_testar=${todosFechamentos.length}`);
let colapsam = 0, sobrevivem = 0, ramoSubstituto = 0;
const detalhe = [];
for (const r of todosFechamentos) {
  const fora = FORA_DO_GATE.map((p, i) => [p, modNorm([r.T_101, r.T_109, r.T_113][i], p - 5)]);
  // LEITURA LITERAL do criterio pre-registrado (Instrucoes, controles, item 2):
  // "Se a igualdade persistir ali [fora do gate], o candidato e identidade formal em Z[p]".
  // Persistir fora do gate e o COLAPSO, nao sobrevivencia. A classificacao decisiva entre
  // "identidade formal em Z[p]" e "forma fechada num anel maior" vem do teste de
  // polinomialidade (polinomialidade_anti_r13.js), nao daqui.
  const zeroSempre = r.zero_inteiro_no_gate && [r.T_101, r.T_109, r.T_113].every((v) => v === 0);
  let veredito;
  if (zeroSempre) { veredito = "COLAPSO_TRIVIAL_T_O_IDENTICAMENTE_ZERO"; colapsam++; }
  else if (fora.every(([, x]) => x === 0)) { veredito = "PERSISTE_FORA_DO_GATE"; sobrevivem++; ramoSubstituto++; }
  else { veredito = "REFUTADO_FORA_DO_GATE"; ramoSubstituto++; }
  detalhe.push({ candidato: r.rotulo, ...(r.grau !== undefined ? { grau: r.grau } : {}),
    residuos_fora_do_gate: fora.map(([p, x]) => `${p}:${x}`).join(";"),
    T_101: r.T_101, T_109: r.T_109, T_113: r.T_113, veredito });
}
say(`colapso_trivial (T_O = 0 em todos os 7 primos)=${colapsam}`);
say(`refutados_pelo_ramo_substituto (avaliacao em 101/109/113)=${ramoSubstituto - sobrevivem}`);
say(`PERSISTEM_FORA_DO_GATE=${sobrevivem}   <- pela leitura LITERAL do criterio, isto e identidade formal`);
say("   (a separacao entre identidade formal em Z[p] e forma fechada em Z[p,u] esta em saida_polinomialidade.txt)");
for (const d of detalhe.slice(0, 5)) say(`  ${JSON.stringify(d)}`);
say(`  [... ${detalhe.length} linhas em anti_r13_orbitas.csv]`);
fs.writeFileSync(path.join(TAB, "anti_r13_orbitas.csv"), csv(detalhe,
  ["candidato", "residuos_fora_do_gate", "T_101", "T_109", "T_113", "veredito"]));
say("");

// ============================== CONTROLE 1: nulo de emparelhamento, COM O PODER MEDIDO
// RC-T-050 achado 1: em T-050 este nulo teve poder EXATAMENTE ZERO. Nao herdo nem assumo:
// meco. O analogo para orbitas e permutar o histograma entre os 16384 padroes de sinal,
// dentro de cada primo (preserva |D4| e a marginal do padrao).
say("[CONTROLE_NULO_DE_EMPARELHAMENTO]");
{
  const M = 200;
  let seed = 20260820;
  const rnd = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
  const contagens = [];
  const fechaPorCandidato = new Map(todosFechamentos.map((r) => [r.rotulo, 0]));
  const orbsPorRotulo = new Map();
  for (const r of fecham) orbsPorRotulo.set(`orbita_${r.orbita}(grau=${r.grau},|O|=${r.tamanho_orbita})`,
    { tipo: "orbita", orbs: [orbs[r.orbita]] });
  for (const r of fechamAgr) { const g = r.grouping, k = r.group;
    orbsPorRotulo.set(`${g}::${k}`, { tipo: "agrupamento", orbs: orbsGate.filter((o) => groupKey(g, o.grau) === k) }); }

  for (let it = 0; it < M; it++) {
    const Wp = {};
    for (const p of GATE_PRIMES) {
      const h = Float64Array.from(HIST[p]);
      for (let i = NMASK - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = h[i]; h[i] = h[j]; h[j] = t; }
      Wp[p] = wht(h);
    }
    const somaOrb = (lista, p) => { let s = 0; for (const o of lista) for (const m of o.membros) s += Wp[p][m]; return s; };
    let n = 0;
    for (const o of orbsGate) if (GATE_PRIMES.every((p) => modNorm(somaOrb([o], p), p - 5) === 0)) n++;
    for (const g of AGRUPAMENTOS) { const grupos = new Map();
      for (const o of orbsGate) { const k = groupKey(g, o.grau); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(o); }
      for (const [, lista] of grupos) if (GATE_PRIMES.every((p) => modNorm(somaOrb(lista, p), p - 5) === 0)) n++; }
    contagens.push(n);
    for (const [rot, info] of orbsPorRotulo)
      if (GATE_PRIMES.every((p) => modNorm(somaOrb(info.orbs, p), p - 5) === 0)) fechaPorCandidato.set(rot, fechaPorCandidato.get(rot) + 1);
  }
  const media = contagens.reduce((a, b) => a + b, 0) / M;
  const sd = Math.sqrt(contagens.reduce((a, b) => a + (b - media) ** 2, 0) / M);
  say(`permutacoes M=${media !== null ? M : M}  (piso do papel: 20)`);
  say(`fechamentos_por_permutacao: media=${media.toFixed(3)} sigma=${sd.toFixed(3)} min=${Math.min(...contagens)} max=${Math.max(...contagens)}`);
  say(`observado_real=${fecham.length + fechamAgr.length}`);
  say(`percentil_extremo_resolvivel=1-1/${M}=p${(100 * (1 - 1 / M)).toFixed(1)}`);
  say("poder do nulo POR CANDIDATO que fechou no dado real:");
  let semPoder = 0;
  for (const [rot, c] of fechaPorCandidato) {
    const frac = c / M;
    if (c === M) semPoder++;
    say(`  ${rot}: fecha em ${c}/${M} permutacoes (frequencia=${frac.toFixed(3)}) poder=${c === M ? "ZERO" : (1 - frac).toFixed(3)}`);
  }
  say(`candidatos_para_os_quais_o_nulo_tem_poder_ZERO=${semPoder} de ${fechaPorCandidato.size}`);
}
say("");

// ================================================ dependencia de massa all-positive (S1-311)
say("[DEPENDENCIA_DE_MASSA_ALL_POSITIVE]");
{
  // massa all-positive = estrato negs=0, isto e a mascara 0. Um candidato "depende" dela se
  // remove-la do histograma muda T_O em algum primo do gate.
  const dep = [];
  for (const r of todosFechamentos) {
    const info = r.orbita !== undefined ? [orbs[r.orbita]] : orbsGate.filter((o) => groupKey(r.grouping, o.grau) === r.group);
    let muda = false;
    for (const p of GATE_PRIMES) {
      if (!HIST[p][0]) continue;                       // sem massa all-positive nesse primo
      const h = Float64Array.from(HIST[p]); h[0] = 0; const w2 = wht(h);
      let a = 0, b = 0; for (const o of info) for (const m of o.membros) { a += W[p][m]; b += w2[m]; }
      if (a !== b) muda = true;
    }
    dep.push({ candidato: r.rotulo, depende_de_massa_all_positive: muda });
  }
  const nDep = dep.filter((d) => d.depende_de_massa_all_positive).length;
  say(`N_all_positive por primo: ${TODOS.map((p) => `${p}:${HIST[p][0]}`).join(" ")}`);
  say(`fechamentos_que_dependem_de_massa_all_positive=${nDep} de ${dep.length}`);
  for (const d of dep) say(`  ${d.candidato}: depende=${d.depende_de_massa_all_positive}`);
  fs.writeFileSync(path.join(TAB, "dependencia_all_positive.csv"), csv(dep, ["candidato", "depende_de_massa_all_positive"]));
}

fs.writeFileSync(path.join(TAB, "saida_gate_orbitas_s1_311.txt"), out.join("\n") + "\n");
console.log("\n[saida integral gravada em outbox/tabelas/saida_gate_orbitas_s1_311.txt]");

## research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt

[GROUND_TRUTH]
grupo_ordem=48
grupo_ordem_esperada=48 ok=true
pares=91 esperado=91 ok=true
classes_tamanhos={"Q1_anchor_same_vertex":4,"Q2_anchor_distinct_same_side":12,"Q3_anchor_distinct_cross":12,"Q4_anchor_edge_incident":24,"Q5_anchor_edge_disjoint":24,"Q6_edge_edge_adjacent":12,"Q7_edge_edge_disjoint":3}
classes_batem_congelado=true
orbitas_de_pares=7 classes_congeladas=7 ok=true
orbita_respeita_classe=true
p=61 |D4|=10923024 esperado=10923024 ok=true padroes_ocupados=16383
p=73 |D4|=23319240 esperado=23319240 ok=true padroes_ocupados=16383
p=89 |D4|=53421480 esperado=53421480 ok=true padroes_ocupados=16383
p=97 |D4|=76405080 esperado=76405080 ok=true padroes_ocupados=16384
p=101 |D4|=90345024 esperado=90345024 ok=true padroes_ocupados=16383
p=109 |D4|=123854640 esperado=123854640 ok=true padroes_ocupados=16384
p=113 |D4|=143736120 esperado=143736120 ok=true padroes_ocupados=16384
contra_auditoria_p61_e7_e8_padroes.csv: linhas=14 celulas=56 divergencias=0
classificacao_excecoes_agregados_e7_padroes.csv: linhas=28 celulas=112 divergencias=0
granular_p97_estratos_sinais.csv: linhas=15 celulas=60 divergencias=0
gate_s1_309_congelado: linhas=29 reproduzidas=29 divergencias=0
status_ground_truth: PASSOU (falhas=0)

[PREDICAO_2_W_CONSTANTE_NA_ORBITA]
orbitas=572 pares_(orbita,primo)_checados=114688 violacoes=0 desvio_max=0
predicao_2_confirmada=true

[MULTIPLICIDADE]
subconjuntos_possiveis=2^14=16384
orbitas_totais_incluindo_grau_0=572
orbitas_ao_gate_graus_1_a_14=571
  grau_1: orbitas=2 subconjuntos=14
  grau_2: orbitas=7 subconjuntos=91
  grau_3: orbitas=18 subconjuntos=364
  grau_4: orbitas=40 subconjuntos=1001
  grau_5: orbitas=68 subconjuntos=2002
  grau_6: orbitas=96 subconjuntos=3003
  grau_7: orbitas=108 subconjuntos=3432
  grau_8: orbitas=96 subconjuntos=3003
  grau_9: orbitas=68 subconjuntos=2002
  grau_10: orbitas=40 subconjuntos=1001
  grau_11: orbitas=18 subconjuntos=364
  grau_12: orbitas=7 subconjuntos=91
  grau_13: orbitas=2 subconjuntos=14
  grau_14: orbitas=1 subconjuntos=1

[GATE_ORBITAS]
candidatos_nivel_1_ao_gate=571
linhas_INCOMPLETO=0   (contadas como fechamento: 0, por construcao)
fecham_nos_quatro_primos=256
  destes, com T_O = 0 como INTEIRO nos quatro primos=0
  destes, com T_O = 0 como INTEIRO nos sete primos=0
  destes, com algum T_O != 0 (fechamento nao trivial)=256
fecham_por_grau={"1":2,"2":7,"3":18,"4":40,"5":49,"6":73,"7":30,"8":28,"9":4,"10":3,"11":1,"12":1}

[GATE_AGRUPAMENTOS_SOBRE_ROTULO_DE_ORBITA]
candidatos_nivel_2_ao_gate=27
fecham_nos_quatro_primos=4
  individual::n=1 -> 61:0;73:0;89:0;97:0 | T inteiros: -1442784,-2571216,-4826640,-6331440 | zero_inteiro=false
  individual::n=2 -> 61:0;73:0;89:0;97:0 | T inteiros: -9378096,-16712904,-31373160,-41154360 | zero_inteiro=false
  individual::n=3 -> 61:0;73:0;89:0;97:0 | T inteiros: -888384,-1969824,-4352544,-6030048 | zero_inteiro=false
  individual::n=4 -> 61:0;73:0;89:0;97:0 | T inteiros: -2443056,-5417016,-11969496,-16582632 | zero_inteiro=false
TOTAL_candidatos_ao_gate=598
TOTAL_fechamentos=260

[CONTROLE_ANTI_R13]
fechamentos_a_testar=260
colapso_trivial (T_O = 0 em todos os 7 primos)=0
refutados_pelo_ramo_substituto (avaliacao em 101/109/113)=0
PERSISTEM_FORA_DO_GATE=260   <- pela leitura LITERAL do criterio, isto e identidade formal
   (a separacao entre identidade formal em Z[p] e forma fechada em Z[p,u] esta em saida_polinomialidade.txt)
  {"candidato":"orbita_1(grau=1,|O|=8)","grau":1,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":-7300608,"T_109":-9260160,"T_113":-10359360,"veredito":"PERSISTE_FORA_DO_GATE"}
  {"candidato":"orbita_2(grau=2,|O|=4)","grau":2,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":-3650304,"T_109":-4630080,"T_113":-5179680,"veredito":"PERSISTE_FORA_DO_GATE"}
  {"candidato":"orbita_3(grau=2,|O|=12)","grau":2,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":-10950912,"T_109":-13890240,"T_113":-15539040,"veredito":"PERSISTE_FORA_DO_GATE"}
  {"candidato":"orbita_4(grau=2,|O|=12)","grau":2,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":223488,"T_109":262080,"T_113":282528,"veredito":"PERSISTE_FORA_DO_GATE"}
  {"candidato":"orbita_5(grau=3,|O|=24)","grau":3,"residuos_fora_do_gate":"101:0;109:0;113:0","T_101":446976,"T_109":524160,"T_113":565056,"veredito":"PERSISTE_FORA_DO_GATE"}
  [... 260 linhas em anti_r13_orbitas.csv]

[CONTROLE_NULO_DE_EMPARELHAMENTO]
permutacoes M=200  (piso do papel: 20)
fechamentos_por_permutacao: media=0.010 sigma=0.099 min=0 max=1
observado_real=260
percentil_extremo_resolvivel=1-1/200=p99.5
poder do nulo POR CANDIDATO que fechou no dado real:
  orbita_1(grau=1,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_2(grau=2,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_3(grau=2,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_4(grau=2,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_5(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_6(grau=4,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_7(grau=3,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_8(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_9(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_10(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_11(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_12(grau=6,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_13(grau=4,|O|=2): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_14(grau=4,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_15(grau=5,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_16(grau=4,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_17(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_18(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_19(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_20(grau=7,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_21(grau=8,|O|=1): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_22(grau=1,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_23(grau=2,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_24(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_25(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_26(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_27(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_28(grau=5,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_29(grau=2,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_30(grau=3,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_31(grau=3,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_32(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_33(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_34(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_35(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_36(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_37(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_38(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_39(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_40(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_41(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_42(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_43(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_44(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_45(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_46(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_47(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_48(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_49(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_50(grau=5,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_51(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_52(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_56(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_57(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_59(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_63(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_64(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_67(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_68(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_70(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_74(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_76(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_77(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_78(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_80(grau=2,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_81(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_82(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_83(grau=3,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_84(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_85(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_86(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_87(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_88(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_89(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_90(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_91(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_92(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_93(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_94(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_95(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_96(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_97(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_98(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_99(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_100(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_101(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_102(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_103(grau=8,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_104(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_105(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_106(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_107(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_108(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_109(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_110(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_111(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_112(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_115(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_120(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_121(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_122(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_123(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_124(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_126(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_132(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_133(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_136(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_144(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_146(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_147(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_149(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_151(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_154(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_155(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_156(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_157(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_158(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_159(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_160(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_168(grau=3,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_169(grau=4,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_170(grau=5,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_171(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_172(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_173(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_174(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_176(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_178(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_179(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_180(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_181(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_182(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_183(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_192(grau=6,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_193(grau=7,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_194(grau=7,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_195(grau=8,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_196(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_197(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_198(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_199(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_200(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_202(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_214(grau=3,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_215(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_216(grau=5,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_217(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_218(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_219(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_220(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_221(grau=6,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_222(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_223(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_224(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_225(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_226(grau=9,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_227(grau=4,|O|=8): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_229(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_230(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_231(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_247(grau=5,|O|=4): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_248(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_253(grau=9,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_260(grau=2,|O|=3): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_261(grau=3,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_262(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_263(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_264(grau=4,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_266(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_267(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_268(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_269(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_271(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_272(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_273(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_276(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_281(grau=6,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_282(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_283(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_284(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_286(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_287(grau=6,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_294(grau=3,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_295(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_296(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_299(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_301(grau=4,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_303(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_304(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_306(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_309(grau=5,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_313(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_317(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_318(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_327(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_328(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_329(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_330(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_332(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_335(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_337(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_338(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_339(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_346(grau=9,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_347(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_348(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_350(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_370(grau=4,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_371(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_372(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_374(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_375(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_377(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_379(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_380(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_394(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_395(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_396(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_397(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_398(grau=6,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_400(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_403(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_405(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_406(grau=7,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_408(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_411(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_431(grau=10,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_436(grau=8,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_439(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_441(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_458(grau=4,|O|=3): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_459(grau=5,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_460(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_461(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_462(grau=6,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_463(grau=7,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_464(grau=8,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_465(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_472(grau=8,|O|=48): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_474(grau=8,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_476(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_479(grau=8,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_491(grau=12,|O|=3): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_493(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_494(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_496(grau=7,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_497(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_499(grau=6,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_503(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_512(grau=9,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_517(grau=8,|O|=24): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_547(grau=11,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_550(grau=6,|O|=1): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_553(grau=8,|O|=12): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_563(grau=10,|O|=2): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  orbita_566(grau=10,|O|=6): fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  individual::n=1: fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  individual::n=2: fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  individual::n=3: fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
  individual::n=4: fecha em 0/200 permutacoes (frequencia=0.000) poder=1.000
candidatos_para_os_quais_o_nulo_tem_poder_ZERO=0 de 260

[DEPENDENCIA_DE_MASSA_ALL_POSITIVE]
N_all_positive por primo: 61:0 73:0 89:0 97:1680 101:0 109:1680 113:2520
fechamentos_que_dependem_de_massa_all_positive=260 de 260
  orbita_1(grau=1,|O|=8): depende=true
  orbita_2(grau=2,|O|=4): depende=true
  orbita_3(grau=2,|O|=12): depende=true
  orbita_4(grau=2,|O|=12): depende=true
  orbita_5(grau=3,|O|=24): depende=true
  orbita_6(grau=4,|O|=6): depende=true
  orbita_7(grau=3,|O|=8): depende=true
  orbita_8(grau=3,|O|=24): depende=true
  orbita_9(grau=4,|O|=24): depende=true
  orbita_10(grau=4,|O|=24): depende=true
  orbita_11(grau=5,|O|=24): depende=true
  orbita_12(grau=6,|O|=4): depende=true
  orbita_13(grau=4,|O|=2): depende=true
  orbita_14(grau=4,|O|=8): depende=true
  orbita_15(grau=5,|O|=8): depende=true
  orbita_16(grau=4,|O|=6): depende=true
  orbita_17(grau=5,|O|=24): depende=true
  orbita_18(grau=6,|O|=12): depende=true
  orbita_19(grau=6,|O|=12): depende=true
  orbita_20(grau=7,|O|=8): depende=true
  orbita_21(grau=8,|O|=1): depende=true
  orbita_22(grau=1,|O|=6): depende=true
  orbita_23(grau=2,|O|=24): depende=true
  orbita_24(grau=3,|O|=12): depende=true
  orbita_25(grau=3,|O|=12): depende=true
  orbita_26(grau=3,|O|=12): depende=true
  orbita_27(grau=4,|O|=24): depende=true
  orbita_28(grau=5,|O|=6): depende=true
  orbita_29(grau=2,|O|=24): depende=true
  orbita_30(grau=3,|O|=48): depende=true
  orbita_31(grau=3,|O|=48): depende=true
  orbita_32(grau=4,|O|=48): depende=true
  orbita_33(grau=4,|O|=24): depende=true
  orbita_34(grau=4,|O|=48): depende=true
  orbita_35(grau=5,|O|=48): depende=true
  orbita_36(grau=4,|O|=24): depende=true
  orbita_37(grau=5,|O|=48): depende=true
  orbita_38(grau=6,|O|=24): depende=true
  orbita_39(grau=3,|O|=12): depende=true
  orbita_40(grau=4,|O|=48): depende=true
  orbita_41(grau=5,|O|=24): depende=true
  orbita_42(grau=5,|O|=24): depende=true
  orbita_43(grau=5,|O|=24): depende=true
  orbita_44(grau=6,|O|=48): depende=true
  orbita_45(grau=7,|O|=12): depende=true
  orbita_46(grau=3,|O|=12): depende=true
  orbita_47(grau=4,|O|=24): depende=true
  orbita_48(grau=4,|O|=24): depende=true
  orbita_49(grau=5,|O|=24): depende=true
  orbita_50(grau=5,|O|=12): depende=true
  orbita_51(grau=5,|O|=24): depende=true
  orbita_52(grau=6,|O|=24): depende=true
  orbita_56(grau=3,|O|=12): depende=true
  orbita_57(grau=4,|O|=48): depende=true
  orbita_59(grau=5,|O|=24): depende=true
  orbita_63(grau=4,|O|=24): depende=true
  orbita_64(grau=5,|O|=48): depende=true
  orbita_67(grau=6,|O|=24): depende=true
  orbita_68(grau=6,|O|=48): depende=true
  orbita_70(grau=6,|O|=24): depende=true
  orbita_74(grau=6,|O|=24): depende=true
  orbita_76(grau=7,|O|=12): depende=true
  orbita_77(grau=7,|O|=12): depende=true
  orbita_78(grau=8,|O|=24): depende=true
  orbita_80(grau=2,|O|=12): depende=true
  orbita_81(grau=3,|O|=24): depende=true
  orbita_82(grau=4,|O|=12): depende=true
  orbita_83(grau=3,|O|=48): depende=true
  orbita_84(grau=4,|O|=48): depende=true
  orbita_85(grau=4,|O|=48): depende=true
  orbita_86(grau=5,|O|=48): depende=true
  orbita_87(grau=4,|O|=24): depende=true
  orbita_88(grau=5,|O|=48): depende=true
  orbita_89(grau=6,|O|=24): depende=true
  orbita_90(grau=4,|O|=24): depende=true
  orbita_91(grau=5,|O|=24): depende=true
  orbita_92(grau=5,|O|=24): depende=true
  orbita_93(grau=6,|O|=24): depende=true
  orbita_94(grau=4,|O|=24): depende=true
  orbita_95(grau=5,|O|=48): depende=true
  orbita_96(grau=6,|O|=24): depende=true
  orbita_97(grau=5,|O|=48): depende=true
  orbita_98(grau=6,|O|=48): depende=true
  orbita_99(grau=6,|O|=48): depende=true
  orbita_100(grau=7,|O|=48): depende=true
  orbita_101(grau=6,|O|=12): depende=true
  orbita_102(grau=7,|O|=24): depende=true
  orbita_103(grau=8,|O|=12): depende=true
  orbita_104(grau=3,|O|=24): depende=true
  orbita_105(grau=4,|O|=24): depende=true
  orbita_106(grau=4,|O|=24): depende=true
  orbita_107(grau=5,|O|=24): depende=true
  orbita_108(grau=4,|O|=48): depende=true
  orbita_109(grau=5,|O|=48): depende=true
  orbita_110(grau=5,|O|=48): depende=true
  orbita_111(grau=6,|O|=48): depende=true
  orbita_112(grau=4,|O|=48): depende=true
  orbita_115(grau=6,|O|=48): depende=true
  orbita_120(grau=5,|O|=24): depende=true
  orbita_121(grau=6,|O|=24): depende=true
  orbita_122(grau=6,|O|=24): depende=true
  orbita_123(grau=7,|O|=24): depende=true
  orbita_124(grau=5,|O|=48): depende=true
  orbita_126(grau=6,|O|=48): depende=true
  orbita_132(grau=5,|O|=24): depende=true
  orbita_133(grau=6,|O|=24): depende=true
  orbita_136(grau=6,|O|=48): depende=true
  orbita_144(grau=4,|O|=12): depende=true
  orbita_146(grau=6,|O|=12): depende=true
  orbita_147(grau=5,|O|=48): depende=true
  orbita_149(grau=6,|O|=48): depende=true
  orbita_151(grau=6,|O|=24): depende=true
  orbita_154(grau=6,|O|=24): depende=true
  orbita_155(grau=7,|O|=24): depende=true
  orbita_156(grau=7,|O|=24): depende=true
  orbita_157(grau=8,|O|=24): depende=true
  orbita_158(grau=6,|O|=24): depende=true
  orbita_159(grau=7,|O|=48): depende=true
  orbita_160(grau=8,|O|=24): depende=true
  orbita_168(grau=3,|O|=4): depende=true
  orbita_169(grau=4,|O|=8): depende=true
  orbita_170(grau=5,|O|=4): depende=true
  orbita_171(grau=4,|O|=24): depende=true
  orbita_172(grau=5,|O|=24): depende=true
  orbita_173(grau=5,|O|=24): depende=true
  orbita_174(grau=6,|O|=24): depende=true
  orbita_176(grau=6,|O|=24): depende=true
  orbita_178(grau=5,|O|=24): depende=true
  orbita_179(grau=6,|O|=24): depende=true
  orbita_180(grau=6,|O|=24): depende=true
  orbita_181(grau=7,|O|=24): depende=true
  orbita_182(grau=5,|O|=24): depende=true
  orbita_183(grau=6,|O|=48): depende=true
  orbita_192(grau=6,|O|=8): depende=true
  orbita_193(grau=7,|O|=8): depende=true
  orbita_194(grau=7,|O|=8): depende=true
  orbita_195(grau=8,|O|=8): depende=true
  orbita_196(grau=6,|O|=24): depende=true
  orbita_197(grau=7,|O|=24): depende=true
  orbita_198(grau=7,|O|=24): depende=true
  orbita_199(grau=8,|O|=24): depende=true
  orbita_200(grau=7,|O|=24): depende=true
  orbita_202(grau=8,|O|=24): depende=true
  orbita_214(grau=3,|O|=4): depende=true
  orbita_215(grau=4,|O|=24): depende=true
  orbita_216(grau=5,|O|=12): depende=true
  orbita_217(grau=5,|O|=24): depende=true
  orbita_218(grau=5,|O|=24): depende=true
  orbita_219(grau=6,|O|=48): depende=true
  orbita_220(grau=7,|O|=12): depende=true
  orbita_221(grau=6,|O|=8): depende=true
  orbita_222(grau=6,|O|=24): depende=true
  orbita_223(grau=7,|O|=24): depende=true
  orbita_224(grau=7,|O|=24): depende=true
  orbita_225(grau=8,|O|=24): depende=true
  orbita_226(grau=9,|O|=4): depende=true
  orbita_227(grau=4,|O|=8): depende=true
  orbita_229(grau=5,|O|=24): depende=true
  orbita_230(grau=6,|O|=24): depende=true
  orbita_231(grau=6,|O|=24): depende=true
  orbita_247(grau=5,|O|=4): depende=true
  orbita_248(grau=6,|O|=24): depende=true
  orbita_253(grau=9,|O|=12): depende=true
  orbita_260(grau=2,|O|=3): depende=true
  orbita_261(grau=3,|O|=24): depende=true
  orbita_262(grau=4,|O|=12): depende=true
  orbita_263(grau=4,|O|=24): depende=true
  orbita_264(grau=4,|O|=24): depende=true
  orbita_266(grau=6,|O|=12): depende=true
  orbita_267(grau=4,|O|=12): depende=true
  orbita_268(grau=5,|O|=24): depende=true
  orbita_269(grau=5,|O|=24): depende=true
  orbita_271(grau=4,|O|=12): depende=true
  orbita_272(grau=5,|O|=48): depende=true
  orbita_273(grau=6,|O|=24): depende=true
  orbita_276(grau=6,|O|=48): depende=true
  orbita_281(grau=6,|O|=6): depende=true
  orbita_282(grau=6,|O|=24): depende=true
  orbita_283(grau=7,|O|=24): depende=true
  orbita_284(grau=6,|O|=12): depende=true
  orbita_286(grau=8,|O|=24): depende=true
  orbita_287(grau=6,|O|=6): depende=true
  orbita_294(grau=3,|O|=12): depende=true
  orbita_295(grau=4,|O|=48): depende=true
  orbita_296(grau=5,|O|=24): depende=true
  orbita_299(grau=6,|O|=48): depende=true
  orbita_301(grau=4,|O|=48): depende=true
  orbita_303(grau=5,|O|=48): depende=true
  orbita_304(grau=6,|O|=48): depende=true
  orbita_306(grau=6,|O|=48): depende=true
  orbita_309(grau=5,|O|=48): depende=true
  orbita_313(grau=6,|O|=48): depende=true
  orbita_317(grau=5,|O|=24): depende=true
  orbita_318(grau=6,|O|=48): depende=true
  orbita_327(grau=5,|O|=24): depende=true
  orbita_328(grau=6,|O|=48): depende=true
  orbita_329(grau=6,|O|=48): depende=true
  orbita_330(grau=7,|O|=48): depende=true
  orbita_332(grau=7,|O|=48): depende=true
  orbita_335(grau=8,|O|=48): depende=true
  orbita_337(grau=5,|O|=24): depende=true
  orbita_338(grau=6,|O|=48): depende=true
  orbita_339(grau=6,|O|=48): depende=true
  orbita_346(grau=9,|O|=24): depende=true
  orbita_347(grau=6,|O|=48): depende=true
  orbita_348(grau=7,|O|=48): depende=true
  orbita_350(grau=8,|O|=48): depende=true
  orbita_370(grau=4,|O|=12): depende=true
  orbita_371(grau=5,|O|=24): depende=true
  orbita_372(grau=6,|O|=12): depende=true
  orbita_374(grau=6,|O|=48): depende=true
  orbita_375(grau=6,|O|=48): depende=true
  orbita_377(grau=6,|O|=24): depende=true
  orbita_379(grau=8,|O|=24): depende=true
  orbita_380(grau=6,|O|=24): depende=true
  orbita_394(grau=5,|O|=24): depende=true
  orbita_395(grau=6,|O|=24): depende=true
  orbita_396(grau=6,|O|=24): depende=true
  orbita_397(grau=7,|O|=24): depende=true
  orbita_398(grau=6,|O|=48): depende=true
  orbita_400(grau=7,|O|=48): depende=true
  orbita_403(grau=7,|O|=48): depende=true
  orbita_405(grau=8,|O|=48): depende=true
  orbita_406(grau=7,|O|=48): depende=true
  orbita_408(grau=8,|O|=48): depende=true
  orbita_411(grau=8,|O|=24): depende=true
  orbita_431(grau=10,|O|=24): depende=true
  orbita_436(grau=8,|O|=12): depende=true
  orbita_439(grau=8,|O|=48): depende=true
  orbita_441(grau=8,|O|=24): depende=true
  orbita_458(grau=4,|O|=3): depende=true
  orbita_459(grau=5,|O|=24): depende=true
  orbita_460(grau=6,|O|=12): depende=true
  orbita_461(grau=6,|O|=12): depende=true
  orbita_462(grau=6,|O|=12): depende=true
  orbita_463(grau=7,|O|=24): depende=true
  orbita_464(grau=8,|O|=6): depende=true
  orbita_465(grau=6,|O|=24): depende=true
  orbita_472(grau=8,|O|=48): depende=true
  orbita_474(grau=8,|O|=12): depende=true
  orbita_476(grau=8,|O|=24): depende=true
  orbita_479(grau=8,|O|=6): depende=true
  orbita_491(grau=12,|O|=3): depende=true
  orbita_493(grau=6,|O|=24): depende=true
  orbita_494(grau=7,|O|=12): depende=true
  orbita_496(grau=7,|O|=12): depende=true
  orbita_497(grau=8,|O|=24): depende=true
  orbita_499(grau=6,|O|=24): depende=true
  orbita_503(grau=8,|O|=24): depende=true
  orbita_512(grau=9,|O|=24): depende=true
  orbita_517(grau=8,|O|=24): depende=true
  orbita_547(grau=11,|O|=12): depende=true
  orbita_550(grau=6,|O|=1): depende=true
  orbita_553(grau=8,|O|=12): depende=true
  orbita_563(grau=10,|O|=2): depende=true
  orbita_566(grau=10,|O|=6): depende=true
  individual::n=1: depende=true
  individual::n=2: depende=true
  individual::n=3: depende=true
  individual::n=4: depende=true

## research/tarefas/T-077/outbox/tabelas/saida_analise.txt

==============================================================================
[BLOCO 0] GROUND TRUTH — o programa se confere contra valor congelado antes de produzir
==============================================================================
fonte dos valores esperados: bundle/instrucoes.md itens (A), (C), (I), (M)
  OK   ordem do grupo G: obtido=48 esperado=48
  OK   numero de fatores: obtido=14 esperado=14
  OK   classes de par (classify_pair): obtido=[["Q1_anchor_same_vertex",4],["Q2_anchor_distinct_same_side",12],["Q3_anchor_distinct_cross",12],["Q4_anchor_edge_incident",24],["Q5_anchor_edge_disjoint",24],["Q6_edge_edge_adjacent",12],["Q7_edge_edge_disjoint",3]] esperado=[["Q1_anchor_same_vertex",4],["Q2_anchor_distinct_same_side",12],["Q3_anchor_distinct_cross",12],["Q4_anchor_edge_incident",24],["Q5_anchor_edge_disjoint",24],["Q6_edge_edge_adjacent",12],["Q7_edge_edge_disjoint",3]]
  OK   orbitas totais incluindo grau 0: obtido=572 esperado=572
  OK   orbitas de grau 1..14: obtido=571 esperado=571
  OK   soma dos tamanhos de orbita = 2^14: obtido=16384 esperado=16384
  OK   todo |O| divide 48: obtido=true esperado=true
  OK   29 orbitas congeladas (grau,tamanho,representante) reproduzidas: obtido=[] esperado=[]
  OK   36 orbitas da anomalia (grau,tamanho) reproduzidas: obtido=[] esperado=[]
  OK   W(61)=T_61/|O| assume exatamente 2 valores nas 29: obtido=[-70224,1008] esperado=[-70224,1008]
  OK   W(61) inteiro em todas as 29: obtido=true esperado=true
ground_truth_ok=true
  OK   rotulos estruturais constantes em toda a orbita (29 orbitas, todos os membros): obtido=[] esperado=[]

==============================================================================
[BLOCO 1] CONJUNTO L DE ROTULOS — fixado ANTES de olhar qual separa
==============================================================================
|L| = 104 rotulos  (estrato 1 = 61, estrato 2 = 43)

ESTRATO 1 — funcao de T_O ou do ajuste de forma fechada. A familia B FOI DEFINIDA pela forma
fechada de T_O (bundle item N); separar com um rotulo deste estrato e circular por construcao.
ESTRATO 2 — funcao SO da mascara e da acao de G = S4 x C2. Nenhum primo, nenhum T_O.

id|estrato|regra de derivacao
A-T61|1|T_O em p=61, coluna T_61 da tabela (A)
A-T73|1|T_O em p=73, coluna T_73 da tabela (A)
A-T89|1|T_O em p=89, coluna T_89 da tabela (A)
A-T97|1|T_O em p=97, coluna T_97 da tabela (A)
A-T101|1|T_O em p=101, coluna T_101 da tabela (A)
A-T109|1|T_O em p=109, coluna T_109 da tabela (A)
A-T113|1|T_O em p=113, coluna T_113 da tabela (A)
A-W61|1|W(p)=T_O/|O| em p=61, razao das colunas T_61 e tamanho_orbita de (A)
A-W73|1|W(p)=T_O/|O| em p=73, razao das colunas T_73 e tamanho_orbita de (A)
A-W89|1|W(p)=T_O/|O| em p=89, razao das colunas T_89 e tamanho_orbita de (A)
A-W97|1|W(p)=T_O/|O| em p=97, razao das colunas T_97 e tamanho_orbita de (A)
A-W101|1|W(p)=T_O/|O| em p=101, razao das colunas T_101 e tamanho_orbita de (A)
A-W109|1|W(p)=T_O/|O| em p=109, razao das colunas T_109 e tamanho_orbita de (A)
A-W113|1|W(p)=T_O/|O| em p=113, razao das colunas T_113 e tamanho_orbita de (A)
A-sinalT61|1|sinal de T_61 (coluna T_61 de (A))
A-vetorSinais|1|vetor dos 7 sinais de T_O em (A)
A-base|1|coluna base_usada da tabela (B)
A-rank|1|coluna rank da tabela (B)
A-livres|1|coluna livres da tabela (B)
A-coefVetor|1|vetor completo de coeficientes da tabela (B)
A-coef0|1|coeficiente de indice 0 da tabela (B) (ausente na base de 6 => "vazio")
A-coef1|1|coeficiente de indice 1 da tabela (B) (ausente na base de 6 => "vazio")
A-coef2|1|coeficiente de indice 2 da tabela (B) (ausente na base de 6 => "vazio")
A-coef3|1|coeficiente de indice 3 da tabela (B) (ausente na base de 6 => "vazio")
A-coef4|1|coeficiente de indice 4 da tabela (B) (ausente na base de 6 => "vazio")
A-coef5|1|coeficiente de indice 5 da tabela (B) (ausente na base de 6 => "vazio")
A-coef6|1|coeficiente de indice 6 da tabela (B) (ausente na base de 6 => "vazio")
A-coef7|1|coeficiente de indice 7 da tabela (B) (ausente na base de 6 => "vazio")
A-coef8|1|coeficiente de indice 8 da tabela (B) (ausente na base de 6 => "vazio")
A-coef9|1|coeficiente de indice 9 da tabela (B) (ausente na base de 6 => "vazio")
A-coefNaoNulos|1|quantidade de coeficientes nao nulos em (B)
A-coefSuporte|1|indices dos coeficientes nao nulos em (B)
A-coefNormalizado|1|vetor de coeficientes de (B) dividido pelo primeiro nao nulo
A-primosPresentes|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor 4
A-statusIncompleto|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "COMPLETO"
A-residuesGate|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "61:0;73:0;89:0;97:0"
A-statusGate|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "FECHA"
A-zeroInteiroGate|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor false
A-zeroInteiro7|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor false
A-modeloPrediz|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "4/4"
A-modeloExato|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor true
A-prediz4Depois|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "4/4"
A-dependeDeU|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor true
A-ehPolinomioEmP|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor false
A-grauDoPolinomio|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "vazio"
A-predicoesExatas|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "0/11"
A-PemCinco|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "vazio"
A-valeEmComposto|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "vazio"
A-valeEmNegativo|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "vazio"
A-valeEmZero|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "vazio"
A-temModelo|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor true
A-anulaEmP5U21|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor true
A-divisivelPorPmenos5|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor true
A-vereditoAntiR13|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "PERSISTE_FORA_DO_GATE"
A-residuosForaDoGate|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "101:0;109:0;113:0"
A-dependeMassaAllPositive|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor true
A-fechaEm|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor 16
A-primos16|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157"
A-classe1|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "0/2"
A-classe5|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor "0/4"
A-quasiPolinomio|1|coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor false
E-grau|2|popcount do representante (= grau da orbita)
E-tamanho|2||O|, cardinalidade da orbita sob G
E-stabOrdem|2||Stab_G(rep)| = 48/|O|
E-stabS4Ordem|2||Stab ∩ (S4 x 1)|, parte do estabilizador sem troca de lado
E-rep|2|mascara canonica (menor mascara da orbita) — rotulo injetivo por construcao
E-nA|2|quantidade de fatores A (ancora) na mascara
E-nE|2|quantidade de fatores E (aresta) na mascara
E-aCanon|2|multiconjunto ordenado dos codigos de ancora por vertice (0 nenhum,1 lado0,2 lado1,3 ambos), canonizado sob a troca de lado
E-nAmbos|2|vertices com os dois lados ancorados
E-nNenhum|2|vertices sem ancora
E-nUmLado|2|vertices com exatamente um lado ancorado
E-parLados|2|par nao ordenado (min,max) das contagens de ancora por lado
E-edegSeq|2|sequencia de graus do grafo E sobre os 4 vertices, ordenada
E-comps|2|componentes conexas do grafo E sobre os 4 vertices
E-triangulos|2|triangulos do grafo E
E-eMax|2|grau maximo do grafo E
E-eMin|2|grau minimo do grafo E
E-eRegular|2|grafo E regular
E-eCompleto|2|grafo E e K4
E-eVazio|2|grafo E vazio
E-eComplemento|2|arestas do complemento do grafo E
E-suporte|2|quantidade de vertices com ao menos uma ancora
E-arestasDentro|2|arestas E com os dois extremos no suporte de ancoras
E-arestasCruzam|2|arestas E com exatamente um extremo no suporte de ancoras
E-arestasFora|2|arestas E com nenhum extremo no suporte de ancoras
E-completoNoSuporte|2|E restrito ao suporte de ancoras e completo
E-aConstNoSuporte|2|todos os vertices do suporte tem o mesmo codigo de ancora
E-completoDentroVazioFora|2|E completo no suporte e sem aresta cruzando nem fora
E-temTroca|2|o estabilizador contem algum elemento com troca de lado
E-trocaPura|2|a troca de lado pura (permutacao identidade) fixa o representante
E-membrosFixosPorTrocaPura|2|quantos membros da orbita a troca de lado pura fixa
E-blocosVertice|2|tamanhos dos blocos de vertice sob a projecao do estabilizador em S4
E-transitivo|2|o estabilizador age transitivamente nos 4 vertices
E-ordensStab|2|multiconjunto das ordens dos elementos do estabilizador
E-perfilLocalCanon|2|multiconjunto de (codigo de ancora, grau em E) por vertice, canonizado sob a troca de lado
E-nEparidade|2|paridade de nE
E-nAparidade|2|paridade de nA
E-tamPotenciaDe2|2||O| e potencia de 2
E-grauMenosNE|2|grau - nE (identico a nA; entra para expor a redundancia)
E-grauParidade|2|paridade do grau
E-stabParidade|2|paridade de |Stab|
E-suporteVsNE|2|par (suporte de ancoras, nE)
E-nAvsNE|2|par (nA, nE)

COMPLETUDE DECLARADA: L NAO e o conjunto completo dos rotulos que a enumeracao produz.
Fica de fora, explicitamente: (a) rotulos que exigem avaliar chi ou W em primos fora dos 7
congelados; (b) invariantes do estabilizador como grupo abstrato alem de ordem e multiconjunto
de ordens de elemento (tipo de isomorfismo, reticulado de subgrupos); (c) qualquer rotulo que
dependa de dado fora do bundle.

==============================================================================
[BLOCO 2] n_real — rotulos de L que separam exatamente {28,221,226,550,563} das outras 24
==============================================================================
criterio de separacao: o conjunto de valores do rotulo nas 5 e disjunto do conjunto de valores nas 24
n_real = 33   (estrato 1 = 30, estrato 2 = 3)
  ACERTA A-T61 (estrato 1)  valores_em_B=[-421344 -561792 -280896 -70224 -140448]  |valores_em_A|=4  valores_em_A=[48384 24192 12096 6048]
  ACERTA A-T73 (estrato 1)  valores_em_B=[-3096720 -4128960 -2064480 -516120 -1032240]  |valores_em_A|=4  valores_em_A=[345984 172992 86496 43248]
  ACERTA A-T89 (estrato 1)  valores_em_B=[-3341520 -4455360 -2227680 -556920 -1113840]  |valores_em_A|=4  valores_em_A=[298368 149184 74592 37296]
  ACERTA A-T97 (estrato 1)  valores_em_B=[6673680 8898240 4449120 1112280 2224560]  |valores_em_A|=4  valores_em_A=[-591744 -295872 -147936 -73968]
  ACERTA A-T101 (estrato 1)  valores_em_B=[-11062656 -14750208 -7375104 -1843776 -3687552]  |valores_em_A|=4  valores_em_A=[893952 446976 223488 111744]
  ACERTA A-T109 (estrato 1)  valores_em_B=[-11924640 -15899520 -7949760 -1987440 -3974880]  |valores_em_A|=4  valores_em_A=[888576 444288 222144 111072]
  ACERTA A-T113 (estrato 1)  valores_em_B=[-2118960 -2825280 -1412640 -353160 -706320]  |valores_em_A|=4  valores_em_A=[134784 67392 33696 16848]
  ACERTA A-W61 (estrato 1)  valores_em_B=[-70224]  |valores_em_A|=1  valores_em_A=[1008]
  ACERTA A-W73 (estrato 1)  valores_em_B=[-516120]  |valores_em_A|=1  valores_em_A=[7208]
  ACERTA A-W89 (estrato 1)  valores_em_B=[-556920]  |valores_em_A|=1  valores_em_A=[6216]
  ACERTA A-W97 (estrato 1)  valores_em_B=[1112280]  |valores_em_A|=1  valores_em_A=[-12328]
  ACERTA A-W101 (estrato 1)  valores_em_B=[-1843776]  |valores_em_A|=1  valores_em_A=[18624]
  ACERTA A-W109 (estrato 1)  valores_em_B=[-1987440]  |valores_em_A|=1  valores_em_A=[18512]
  ACERTA A-W113 (estrato 1)  valores_em_B=[-353160]  |valores_em_A|=1  valores_em_A=[2808]
  ACERTA A-sinalT61 (estrato 1)  valores_em_B=[-1]  |valores_em_A|=1  valores_em_A=[1]
  ACERTA A-vetorSinais (estrato 1)  valores_em_B=["-1,-1,-1,1,-1,-1,-1"]  |valores_em_A|=1  valores_em_A=["1,1,1,-1,1,1,1"]
  ACERTA A-base (estrato 1)  valores_em_B=[10]  |valores_em_A|=1  valores_em_A=[6]
  ACERTA A-rank (estrato 1)  valores_em_B=[10]  |valores_em_A|=1  valores_em_A=[6]
  ACERTA A-coefVetor (estrato 1)  valores_em_B=["0,-240,480,108,-216,0,-12,24,0,0" "0,-320,640,144,-288,0,-16,32,0,0" "0,-160,320,72,-144,0,-8,16,0,0" "0,-40,80,18,-36,0,-2,4,0,0" "0,-80,160,36,-72,0,-4,8,0,0"]  |valores_em_A|=4  valores_em_A=["960,-672,960,96,-192,0" "480,-336,480,48,-96,0" "240,-168,240,24,-48,0" "120,-84,120,12,-24,0"]
  ACERTA A-coef0 (estrato 1)  valores_em_B=[0]  |valores_em_A|=4  valores_em_A=[960 480 240 120]
  ACERTA A-coef1 (estrato 1)  valores_em_B=[-240 -320 -160 -40 -80]  |valores_em_A|=4  valores_em_A=[-672 -336 -168 -84]
  ACERTA A-coef3 (estrato 1)  valores_em_B=[108 144 72 18 36]  |valores_em_A|=4  valores_em_A=[96 48 24 12]
  ACERTA A-coef4 (estrato 1)  valores_em_B=[-216 -288 -144 -36 -72]  |valores_em_A|=4  valores_em_A=[-192 -96 -48 -24]
  ACERTA A-coef6 (estrato 1)  valores_em_B=[-12 -16 -8 -2 -4]  |valores_em_A|=1  valores_em_A=["vazio"]
  ACERTA A-coef7 (estrato 1)  valores_em_B=[24 32 16 4 8]  |valores_em_A|=1  valores_em_A=["vazio"]
  ACERTA A-coef8 (estrato 1)  valores_em_B=[0]  |valores_em_A|=1  valores_em_A=["vazio"]
  ACERTA A-coef9 (estrato 1)  valores_em_B=[0]  |valores_em_A|=1  valores_em_A=["vazio"]
  ACERTA A-coefNaoNulos (estrato 1)  valores_em_B=[6]  |valores_em_A|=1  valores_em_A=[5]
  ACERTA A-coefSuporte (estrato 1)  valores_em_B=["1,2,3,4,6,7"]  |valores_em_A|=1  valores_em_A=["0,1,2,3,4"]
  ACERTA A-coefNormalizado (estrato 1)  valores_em_B=["0,1,-2,-0.45,0.9,0,0.05,-0.1,0,0"]  |valores_em_A|=1  valores_em_A=["1,-0.7,1,0.1,-0.2,0"]
  ACERTA E-rep (estrato 2)  valores_em_B=[271 2837 2879 16128 16213]  |valores_em_A|=24  valores_em_A=[283 287 307 319 781 797 ...]
  ACERTA E-ordensStab (estrato 2)  valores_em_B=["1,2,2,2,2,2,2,2" "1,2,2,2,3,3" "1,2,2,2,2,2,2,2,3,3,6,6" "1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,6,6,6,6,6,6,6,6" "1,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4"]  |valores_em_A|=4  valores_em_A=["1" "1,2" "1,2,2,2" "1,2,2,2,2,2,4,4"]
  ACERTA E-perfilLocalCanon (estrato 2)  valores_em_B=["0:0+0:0+3:1+3:1" "0:0+1:2+1:2+1:2" "0:0+3:2+3:2+3:2" "0:3+0:3+0:3+0:3" "1:3+1:3+1:3+1:3"]  |valores_em_A|=24  valores_em_A=["0:0+1:0+2:1+3:1" "0:0+1:0+3:1+3:1" "0:0+0:1+3:0+3:1" "0:0+3:0+3:1+3:1" "0:0+0:1+1:2+3:1" "0:0+1:1+1:2+3:1" ...]
rotulos constantes nas 29 (nao induzem particao nenhuma): 31
rotulos injetivos nas 29 (separam QUALQUER subconjunto, inclusive os 118755): 2 -> E-rep, E-perfilLocalCanon

==============================================================================
[BLOCO 3] MODELO NULO — o MESMO L contra M alvos nulos de tamanho 5 sorteados das 29
==============================================================================
M = 2000   semente = 20260820   PRNG = mulberry32   sorteio = Fisher-Yates, uniforme, sem reposicao dentro do alvo
espaco amostral: C(29,5) = 118755 subconjuntos de tamanho 5
alvos nulos identicos ao alvo verdadeiro: 0 de 2000

estrato|n_real|media_nulo|desvio_nulo|min_nulo|max_nulo|fracao_de_nulos_com_contagem_maior_ou_igual_a_n_real
todos|33|2.043|0.210|2|4|0.0000
1_derivado_de_T_O|30|0.000|0.000|0|0|0.0000
2_estrutural|3|2.043|0.210|2|4|0.0415

taxa nula POR ROTULO — fracao dos M alvos nulos que o proprio rotulo tambem separa.
Um rotulo que separa o alvo verdadeiro e tambem separa boa parte dos alvos sorteados nao explicou nada.
rotulo|estrato|separa_o_alvo_verdadeiro|valores_distintos_nas_29|taxa_nula
E-rep|2|true|29|1.0000
E-perfilLocalCanon|2|true|29|1.0000
E-nAvsNE|2|false|20|0.0405
E-suporteVsNE|2|false|14|0.0020
E-aCanon|2|false|15|0.0005
A-T61|1|true|9|0.0000
A-T73|1|true|9|0.0000
A-T89|1|true|9|0.0000
A-T97|1|true|9|0.0000
A-T101|1|true|9|0.0000
A-T109|1|true|9|0.0000
A-T113|1|true|9|0.0000
A-W61|1|true|2|0.0000
A-W73|1|true|2|0.0000
A-W89|1|true|2|0.0000
A-W97|1|true|2|0.0000
A-W101|1|true|2|0.0000
A-W109|1|true|2|0.0000
A-W113|1|true|2|0.0000
A-sinalT61|1|true|2|0.0000
A-vetorSinais|1|true|2|0.0000
A-base|1|true|2|0.0000
A-rank|1|true|2|0.0000
A-coefVetor|1|true|9|0.0000
A-coef0|1|true|5|0.0000
A-coef1|1|true|9|0.0000
A-coef3|1|true|9|0.0000
A-coef4|1|true|9|0.0000
A-coef6|1|true|6|0.0000
A-coef7|1|true|6|0.0000
A-coef8|1|true|2|0.0000
A-coef9|1|true|2|0.0000
A-coefNaoNulos|1|true|2|0.0000
A-coefSuporte|1|true|2|0.0000
A-coefNormalizado|1|true|2|0.0000
E-ordensStab|2|true|9|0.0000
rotulos que nao separam alvo nenhum (nem o verdadeiro, nem qualquer nulo): 68
  A-livres, A-coef2, A-coef5, A-primosPresentes, A-statusIncompleto, A-residuesGate, A-statusGate, A-zeroInteiroGate, A-zeroInteiro7, A-modeloPrediz, A-modeloExato, A-prediz4Depois, A-dependeDeU, A-ehPolinomioEmP, A-grauDoPolinomio, A-predicoesExatas, A-PemCinco, A-valeEmComposto, A-valeEmNegativo, A-valeEmZero, A-temModelo, A-anulaEmP5U21, A-divisivelPorPmenos5, A-vereditoAntiR13, A-residuosForaDoGate, A-dependeMassaAllPositive, A-fechaEm, A-primos16, A-classe1, A-classe5, A-quasiPolinomio, E-grau, E-tamanho, E-stabOrdem, E-stabS4Ordem, E-nA, E-nE, E-nAmbos, E-nNenhum, E-nUmLado, E-parLados, E-edegSeq, E-comps, E-triangulos, E-eMax, E-eMin, E-eRegular, E-eCompleto, E-eVazio, E-eComplemento, E-suporte, E-arestasDentro, E-arestasCruzam, E-arestasFora, E-completoNoSuporte, E-aConstNoSuporte, E-completoDentroVazioFora, E-temTroca, E-trocaPura, E-membrosFixosPorTrocaPura, E-blocosVertice, E-transitivo, E-nEparidade, E-nAparidade, E-tamPotenciaDe2, E-grauMenosNE, E-grauParidade, E-stabParidade

==============================================================================
[BLOCO 3B] NULO EXATO — censo dos 118755 alvos, sem amostragem
==============================================================================
identidade usada: um rotulo separa um alvo de tamanho 5 se e so se o alvo e uniao de fibras
inteiras do rotulo. Enumerando os subconjuntos de fibras com soma 5 obtem-se, para cada rotulo,
a lista EXATA dos alvos que ele separa. Nenhum alvo fora dessas listas e separado por rotulo algum.
  OK   censo reproduz n_real no alvo verdadeiro: obtido=33 esperado=33
  OK   censo reproduz n_real do estrato 1: obtido=30 esperado=30
  OK   censo reproduz n_real do estrato 2: obtido=3 esperado=3

estrato|n_real|media_exata|max_exato|alvos_com_contagem_>=_n_real|fracao_exata
todos|33|2.04146|33|1|8.421e-6
1_derivado_de_T_O|30|0.00144|30|1|8.421e-6
2_estrutural|3|2.04002|9|4592|3.867e-2

rotulo|estrato|separa_o_alvo_verdadeiro|alvos_que_o_rotulo_separa|de_118755|taxa_exata
E-rep|2|true|118755|118755|1.000e+0
E-perfilLocalCanon|2|true|118755|118755|1.000e+0
E-nAvsNE|2|false|4157|118755|3.500e-2
E-aCanon|2|false|265|118755|2.231e-3
E-suporteVsNE|2|false|237|118755|1.996e-3
E-parLados|2|false|27|118755|2.274e-4
A-T61|1|true|13|118755|1.095e-4
A-T73|1|true|13|118755|1.095e-4
A-T89|1|true|13|118755|1.095e-4
A-T97|1|true|13|118755|1.095e-4
A-T101|1|true|13|118755|1.095e-4
A-T109|1|true|13|118755|1.095e-4
A-T113|1|true|13|118755|1.095e-4
A-coefVetor|1|true|13|118755|1.095e-4
A-coef1|1|true|13|118755|1.095e-4
A-coef3|1|true|13|118755|1.095e-4
A-coef4|1|true|13|118755|1.095e-4
E-ordensStab|2|true|13|118755|1.095e-4
E-tamanho|2|false|9|118755|7.579e-5
E-stabOrdem|2|false|9|118755|7.579e-5
A-coef2|1|false|7|118755|5.894e-5
E-membrosFixosPorTrocaPura|2|false|6|118755|5.052e-5
E-edegSeq|2|false|4|118755|3.368e-5
E-arestasDentro|2|false|4|118755|3.368e-5
A-coef0|1|true|3|118755|2.526e-5
E-nA|2|false|3|118755|2.526e-5
E-grauMenosNE|2|false|3|118755|2.526e-5
E-stabS4Ordem|2|false|2|118755|1.684e-5
E-nUmLado|2|false|2|118755|1.684e-5
E-blocosVertice|2|false|2|118755|1.684e-5
A-W61|1|true|1|118755|8.421e-6
A-W73|1|true|1|118755|8.421e-6
A-W89|1|true|1|118755|8.421e-6
A-W97|1|true|1|118755|8.421e-6
A-W101|1|true|1|118755|8.421e-6
A-W109|1|true|1|118755|8.421e-6
A-W113|1|true|1|118755|8.421e-6
A-sinalT61|1|true|1|118755|8.421e-6
A-vetorSinais|1|true|1|118755|8.421e-6
A-base|1|true|1|118755|8.421e-6
A-rank|1|true|1|118755|8.421e-6
A-coef6|1|true|1|118755|8.421e-6
A-coef7|1|true|1|118755|8.421e-6
A-coef8|1|true|1|118755|8.421e-6
A-coef9|1|true|1|118755|8.421e-6
A-coefNaoNulos|1|true|1|118755|8.421e-6
A-coefSuporte|1|true|1|118755|8.421e-6
A-coefNormalizado|1|true|1|118755|8.421e-6
E-grau|2|false|1|118755|8.421e-6
E-nE|2|false|1|118755|8.421e-6
E-nAmbos|2|false|1|118755|8.421e-6
E-nNenhum|2|false|1|118755|8.421e-6
E-comps|2|false|1|118755|8.421e-6
E-eMax|2|false|1|118755|8.421e-6
E-eMin|2|false|1|118755|8.421e-6
E-eComplemento|2|false|1|118755|8.421e-6
E-suporte|2|false|1|118755|8.421e-6
E-stabParidade|2|false|1|118755|8.421e-6
rotulos que nao separam alvo nenhum dos 118755: 46 de 104
alvos distintos separados por ao menos um rotulo: 118755 de 118755

rotulos VAZIOS (separam TODOS os 118755 alvos, logo separar com eles nao e informacao): E-rep, E-perfilLocalCanon
estrato 2 sem os vazios: 41 rotulos
  separam o alvo verdadeiro: 1 -> E-ordensStab
  alvos dos 118755 separados por AO MENOS UM rotulo estrutural nao vazio: 4592
  fracao exata = 3.867e-2  (= 3.87 por cento dos alvos)
  LEITURA: esta e a fracao de alvos SORTEADOS que tambem receberiam 'algum rotulo estrutural
  o separa'. E o numero que a condicao 4 do modelo nulo pre-registrado manda comparar.
estrato 1 sem os vazios: 61 rotulos; alvos separados por ao menos um: 13 (1.095e-4)

==============================================================================
[BLOCO 4] CONTROLE — o rotulo separa 5 de 24, ou apenas 5 de 31? (tabela (C) integral)
==============================================================================
as 7 orbitas das 36 que nao estao nas 29: 102, 103, 224, 479, 491, 517, 547
Estrato 2 e computavel nas 36 (so depende da mascara). Estrato 1 nao: as tabelas (A) e (B) nao
trazem T_O nem coeficiente para as 7. Logo este bloco corre SO no estrato 2.
rotulos do estrato 2 que separam nas 29: E-rep, E-ordensStab, E-perfilLocalCanon
  E-rep: separa_tambem_nas_36=true
  E-ordensStab: separa_tambem_nas_36=true
  E-perfilLocalCanon: separa_tambem_nas_36=true

==============================================================================
[BLOCO 5] PERFIL ESTRUTURAL DAS 29 — tabela integral, para leitura e conferencia independente
==============================================================================
orbita|familia|grau|tam|rep|stabOrdem|nA|nE|aCanon|suporte|dentro|cruza|fora|completoNoSuporte|aConstNoSuporte|completoDentroVazioFora|edegSeq|comps|tri|temTroca|trocaPura|blocosVertice|transitivo|perfilLocalCanon|ordensStab
28|B|5|6|271|8|4|1|0033|2|1|0|0|true|true|true|0,0,1,1|3|0|true|true|2,2|false|0:0+0:0+3:1+3:1|1,2,2,2,2,2,2,2
37|A|5|48|283|1|4|1|0123|3|1|0|0|false|false|false|0,0,1,1|3|0|false|false|1,1,1,1|false|0:0+1:0+2:1+3:1|1
38|A|6|24|287|2|5|1|0133|3|1|0|0|false|false|false|0,0,1,1|3|0|false|false|1,1,2|false|0:0+1:0+3:1+3:1|1,2
41|A|5|24|307|2|4|1|0033|2|0|1|0|false|true|false|0,0,1,1|3|0|true|true|1,1,1,1|false|0:0+0:1+3:0+3:1|1,2
45|A|7|12|319|4|6|1|0333|3|1|0|0|false|true|false|0,0,1,1|3|0|true|true|1,1,2|false|0:0+3:0+3:1+3:1|1,2,2,2
88|A|5|48|781|1|3|2|0013|2|1|1|0|true|false|false|0,1,1,2|2|0|false|false|1,1,1,1|false|0:0+0:1+1:2+3:1|1
98|A|6|48|797|1|4|2|0113|3|2|0|0|false|false|false|0,1,1,2|2|0|false|false|1,1,1,1|false|0:0+1:1+1:2+3:1|1
100|A|7|48|799|1|5|2|0133|3|2|0|0|false|false|false|0,1,1,2|2|0|false|false|1,1,1,1|false|0:0+1:1+3:1+3:2|1
217|A|5|24|2821|2|2|3|0011|2|1|2|0|true|true|false|0,2,2,2|2|1|false|false|1,1,2|false|0:0+0:2+1:2+1:2|1,2
220|A|7|12|2831|4|4|3|0033|2|1|2|0|true|true|false|0,2,2,2|2|1|true|true|1,1,2|false|0:0+0:2+3:2+3:2|1,2,2,2
221|B|6|8|2837|6|3|3|0111|3|3|0|0|true|true|true|0,2,2,2|2|1|false|false|1,3|false|0:0+1:2+1:2+1:2|1,2,2,2,3,3
222|A|6|24|2838|2|3|3|0112|3|3|0|0|true|false|true|0,2,2,2|2|1|false|false|1,1,2|false|0:0+1:2+1:2+2:2|1,2
223|A|7|24|2839|2|4|3|0113|3|3|0|0|true|false|true|0,2,2,2|2|1|false|false|1,1,2|false|0:0+1:2+1:2+3:2|1,2
225|A|8|24|2847|2|5|3|0133|3|3|0|0|true|false|true|0,2,2,2|2|1|false|false|1,1,2|false|0:0+1:2+3:2+3:2|1,2
226|B|9|4|2879|12|6|3|0333|3|3|0|0|true|true|true|0,2,2,2|2|1|true|true|1,3|false|0:0+3:2+3:2+3:2|1,2,2,2,2,2,2,2,3,3,6,6
231|A|6|24|2885|2|3|3|0111|3|1|2|0|false|true|false|0,2,2,2|2|1|false|false|1,1,2|false|0:2+1:0+1:2+1:2|1,2
253|A|9|12|3023|4|6|3|0333|3|1|2|0|false|true|false|0,2,2,2|2|1|true|true|1,1,2|false|0:2+3:0+3:2+3:2|1,2,2,2
306|A|6|48|3349|1|3|3|0111|3|2|1|0|false|true|false|1,1,2,2|1|0|false|false|1,1,1,1|false|0:1+1:1+1:2+1:2|1
346|A|9|24|3439|2|6|3|1233|4|3|0|0|false|false|false|1,1,2,2|1|0|true|false|2,2|false|1:1+2:1+3:2+3:2|1,2
380|A|6|24|3860|2|2|4|0011|2|1|2|1|true|true|false|1,2,2,3|1|1|false|false|1,1,2|false|0:1+0:3+1:2+1:2|1,2
411|A|8|24|3925|2|4|4|1111|4|4|0|0|false|true|false|1,2,2,3|1|1|false|false|1,1,2|false|1:1+1:2+1:2+1:3|1,2
431|A|10|24|3965|2|6|4|1133|4|4|0|0|false|false|false|1,2,2,3|1|1|false|false|1,1,2|false|1:1+1:3+3:2+3:2|1,2
499|A|6|24|7952|2|1|5|0001|1|0|2|3|true|true|false|2,2,3,3|1|2|false|false|1,1,2|false|0:2+0:3+0:3+1:2|1,2
503|A|8|24|7957|2|3|5|0111|3|3|2|0|true|true|false|2,2,3,3|1|2|false|false|1,1,2|false|0:2+1:2+1:3+1:3|1,2
512|A|9|24|7989|2|4|5|0113|3|3|2|0|true|false|false|2,2,3,3|1|2|false|false|1,1,2|false|0:2+1:3+1:3+3:2|1,2
550|B|6|1|16128|48|0|6|0000|0|0|0|6|true|true|false|3,3,3,3|1|4|true|true|4|true|0:3+0:3+0:3+0:3|1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,6,6,6,6,6,6,6,6
553|A|8|12|16133|4|2|6|0011|2|1|4|1|true|true|false|3,3,3,3|1|4|false|false|2,2|false|0:3+0:3+1:3+1:3|1,2,2,2
563|B|10|2|16213|24|4|6|1111|4|6|0|0|true|true|true|3,3,3,3|1|4|false|false|4|true|1:3+1:3+1:3+1:3|1,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4
566|A|10|6|16218|8|4|6|1122|4|6|0|0|true|false|true|3,3,3,3|1|4|true|false|4|true|1:3+1:3+2:3+2:3|1,2,2,2,2,2,4,4

as 7 orbitas de comparacao (nas 36, fora das 29):
orbita|familia|grau|tam|rep|stabOrdem|nA|nE|aCanon|suporte|dentro|cruza|fora|completoNoSuporte|aConstNoSuporte|completoDentroVazioFora|edegSeq|comps|tri|temTroca|trocaPura|blocosVertice|transitivo|perfilLocalCanon|ordensStab
102|-|7|24|829|2|5|2|0133|3|2|0|0|false|false|false|0,1,1,2|2|0|false|false|1,1,2|false|0:0+1:2+3:1+3:1|1,2
103|-|8|12|831|4|6|2|0333|3|2|0|0|false|true|false|0,1,1,2|2|0|true|true|1,1,2|false|0:0+3:1+3:1+3:2|1,2,2,2
224|-|7|24|2843|2|4|3|0123|3|3|0|0|true|false|true|0,2,2,2|2|1|true|false|1,1,2|false|0:0+1:2+2:2+3:2|1,2
479|-|8|6|7765|8|4|4|1111|4|4|0|0|false|true|false|2,2,2,2|1|0|false|false|4|true|1:2+1:2+1:2+1:2|1,2,2,2,2,2,4,4
491|-|12|3|7935|16|8|4|3333|4|4|0|0|false|true|false|2,2,2,2|1|0|true|true|4|true|3:2+3:2+3:2+3:2|1,2,2,2,2,2,2,2,2,2,2,2,4,4,4,4
517|-|8|24|8017|2|3|5|0111|3|2|3|0|false|true|false|2,2,3,3|1|2|false|false|1,1,2|false|0:3+1:2+1:2+1:3|1,2
547|-|11|12|8182|4|6|5|1233|4|5|0|0|false|false|false|2,2,3,3|1|2|true|false|2,2|false|1:3+2:3+3:2+3:2|1,2,2,2

==============================================================================
[FIM] ground_truth_ok=true  |L|=104  n_real=33  n_real_estrato1=30  n_real_estrato2=3
==============================================================================
