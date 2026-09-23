---
id: bundle:bd8dedae-e81c-4e5e-8e80-812123797ce2:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:bd8dedae-e81c-4e5e-8e80-812123797ce2
---

# Contexto — T-184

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

## research/tarefas/T-184/fontes/indice-candidatos.txt

---
id: research.tarefas.t-184.indice-candidatos
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# T-184 — indice mecanico de candidatos: programas sob legacy/ em 4dcad5c4 que acertam os termos de cada um dos 15 claims C-prosa

## Por que este arquivo existe

Derivado da montagem (etapa 0) de T-184 por agente-2. Os 1.5xx arquivos de codigo sob `legacy/` no commit pai da exclusao somam
varios MB, acima do teto de 1.000.000 B do bundle. Este arquivo congela, por claim, quais blobs acertam os termos declarados no gerador,
e para os de faixa 1 TODA linha com hit e TODA linha de saida (print/log/write) verbatim, com numero de linha. Nada aqui decide se um
programa imprime a grandeza da celula: isso e o trabalho da etapa 1.

Este arquivo NAO afirma ausencia. Claim sem candidato aqui significa: zero hits para os termos declarados, nos arquivos de codigo
com as extensoes declaradas, sob `legacy/` em 4dcad5c4 — nunca 'o programa nao existiu'. Programa que nao usa nenhum dos termos e
invisivel a ele. Linha de saida que chama funcao auxiliar (o print esta em outra funcao ou outro arquivo) pode nao aparecer.

## Proveniencia

- gerado em: 2026-09-23T18:58:24.299Z
- HEAD do repositorio: 3634010e3e2ce676f3e6eae27cdb1e698fb43819
- commit varrido: 4dcad5c430476578a5aa6779f8776a7ff8592e62 (`git ls-tree -r -l 4dcad5c430476578a5aa6779f8776a7ff8592e62 -- legacy` + `git cat-file --batch`)
- node: v26.7.0
- comando: `node research/tarefas/T-184/fontes/gerar-indice-candidatos.js . research/tarefas/T-184/fontes/indice-candidatos.txt`
- gerador: research/tarefas/T-184/fontes/gerar-indice-candidatos.js, sha256 (LF) 69d22ce8b8debcc60f22e096cb437835b221b4a1126dc5f3f87b9e5d7c156711, 17728 B
- texto dos blobs: decodificado como UTF-8, CRLF -> LF, normalizado NFC; o regex e aplicado com flag `i`; numero de linha e o do blob com LF

## Universo

- blobs sob legacy/ em 4dcad5c4: 3694
- arquivos de codigo (extensao \.(js|mjs|cjs|py|cpp|c|cu|h|hpp|sh|sage)$): 1583, 14398537 B
- documentos lidos para pistas (extensao \.(md|txt|tex|log)$, < 5000000 B): 1704; documentos acima do teto, NAO lidos: 3 — legacy/labs/curvas_elipticas_schoof/codigo/modpolys/phi_101.txt, legacy/labs/curvas_elipticas_schoof/codigo/modpolys/phi_103.txt, legacy/labs/curvas_elipticas_schoof/codigo/modpolys/phi_97.txt
- regex de linha de saida: `console\.(log|error|warn|table)|\bprintf\b|\bfprintf\b|\bprint\s*\(|\bcout\b|\bcerr\b|\bputs\s*\(|stdout\.write|stderr\.write|writeFileSync|appendFileSync|\.write\(`
- corte por linha publicada: 240 caracteres; faixa 2 publica ate 5 linhas com hit por blob

## Controles positivos

| termo | arquivo esperado | achado | acertou |
|---|---|---|---|
| `ressonador|resonador|resonator` | `legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp` | `legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp` | sim |
| `kangaroo` | `*/v58_kangaroo_glv.cu` | `legacy/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_kangaroo_glv.cu` | sim |
| `schoof` | `*/schoof_256.py` | `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/schoof_256.py` | sim |

Controle do extrator de saida: `legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp` tem 59 linhas de saida (tem de ser > 0).

## Termos por claim (consulta efetiva)

Serializacao `JSON.stringify` de cada regex, e numero de blobs de codigo que acertam cada um.

| claim | termo (JSON) | especifico | blobs com hit |
|---|---|---|--:|
| C-002 | `"OFF_k"` | sim | 1 |
| C-002 | `"OFF\\["` | sim | 1 |
| C-002 | `"off.?diag"` | nao | 6 |
| C-002 | `"decorrela"` | sim | 6 |
| C-003 | `"1\\.9958"` | sim | 0 |
| C-003 | `"\\bR_k\\b"` | nao | 11 |
| C-003 | `"\\bC_k\\b"` | nao | 71 |
| C-003 | `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | sim | 9 |
| C-010 | `"C-010"` | sim | 1 |
| C-010 | `"ressonador|resonador|resonator"` | sim | 9 |
| C-010 | `"\\b1\\.80\\b"` | nao | 1 |
| C-014 | `"15390|15\\.390|15,390"` | sim | 1 |
| C-014 | `"schoof"` | nao | 37 |
| C-016 | `"14351|14\\.351|14,351"` | sim | 1 |
| C-016 | `"cornacchia"` | nao | 31 |
| C-018 | `"C-018"` | sim | 0 |
| C-018 | `"sato.?tate"` | nao | 23 |
| C-018 | `"arcsin|asin\\(|arco.?seno|semicirc"` | sim | 2 |
| C-021 | `"C-021"` | sim | 4 |
| C-021 | `"ihara"` | sim | 7 |
| C-021 | `"crivo.?cliques|sieve.?clique"` | sim | 0 |
| C-021 | `"curvatur"` | nao | 6 |
| C-045 | `"robin"` | nao | 4 |
| C-045 | `"lagarias"` | nao | 0 |
| C-045 | `"redheffer"` | nao | 0 |
| C-045 | `"riesz"` | nao | 0 |
| C-045 | `"franel"` | nao | 0 |
| C-045 | `"nicolas"` | nao | 12 |
| C-050 | `"poisson"` | nao | 25 |
| C-050 | `"bacia|basin"` | nao | 12 |
| C-051 | `"sigma.?2|Σ²|number.?variance"` | sim | 14 |
| C-051 | `"\\bGUE\\b"` | nao | 10 |
| C-063 | `"secp256k1"` | nao | 73 |
| C-063 | `"barreira|barrier"` | nao | 22 |
| C-066 | `"\\bv58\\b"` | sim | 4 |
| C-066 | `"\\bGLV\\b"` | nao | 7 |
| C-066 | `"kangaroo"` | nao | 14 |
| C-066 | `"batch.?inv"` | nao | 10 |
| C-066 | `"neg.?map"` | nao | 0 |
| C-076 | `"backtrack.?greedy"` | sim | 9 |
| C-076 | `"budget"` | nao | 5 |
| C-107 | `"s[eê]xtupl|sextupl|sextic"` | sim | 21 |
| C-107 | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | nao | 45 |
| C-110 | `"\\bCUN\\b"` | sim | 4 |
| C-110 | `"v.?hat|V̂"` | nao | 4 |
| C-110 | `"1546|30300|722013"` | sim | 2 |

Faixa 1 = blob que acerta um termo especifico, OU >= 2 termos distintos do claim, OU cujo nome de arquivo aparece numa linha de pista do claim.
Faixa 2 = os demais (1 termo generico). A faixa e regra mecanica de orcamento, nao juizo de relevancia.

## Resumo por claim

| claim | pistas em doc | pistas com nome de codigo | candidatos | faixa 1 | faixa 2 |
|---|--:|--:|--:|--:|--:|
| C-002 | 10 | 0 | 12 | 8 | 4 |
| C-003 | 47 | 1 | 82 | 13 | 69 |
| C-010 | 44 | 3 | 9 | 9 | 0 |
| C-014 | 10 | 1 | 38 | 3 | 35 |
| C-016 | 6 | 0 | 32 | 1 | 31 |
| C-018 | 4 | 0 | 23 | 2 | 21 |
| C-021 | 24 | 2 | 15 | 12 | 3 |
| C-045 | 10 | 0 | 16 | 0 | 16 |
| C-050 | 10 | 0 | 37 | 0 | 37 |
| C-051 | 15 | 0 | 18 | 14 | 4 |
| C-063 | 9 | 0 | 90 | 5 | 85 |
| C-066 | 5 | 0 | 25 | 6 | 19 |
| C-076 | 24 | 1 | 13 | 11 | 2 |
| C-107 | 8 | 0 | 63 | 21 | 42 |
| C-110 | 19 | 0 | 6 | 6 | 0 |

## Pistas em documento (linhas de doc de 4dcad5c4 que citam o ID)

Pista nao e prova: e onde o legado disse algo sobre o claim. Verbatim, cortadas em 240 caracteres.

### C-002 — 10 linhas

- `legacy/artigos/10_rh_primorial_obstructions/README.md:70`: - O apelo: CRT decorrelaciona exatamente (OFF_k=0, C-002); parece controlar a variância de $\psi$.
- `legacy/brain/.research/INDEX.md:15`: - Claims: C-001, C-002, C-003, ~~C-004~~ (R-04)
- `legacy/brain/REGISTRY.md:14`: - **Claims confirmados**: C-001, C-002, C-003
- `legacy/brain/REGISTRY.md:90`: | C-002 | OFF_k = 0 para todo k=2..9 testado | ✅ | Programas CRT decorrelação | 14/mai |
- `legacy/brain/ROADMAP.md:29`: | OP-030 | Formalizar a 4ª face do diamante CRT: **RIGIDEZ** | doc planejamento 13/jul | O-06, F-01, F-03 | 26/jul | O §6 deste arquivo desenha 3 faces (Uniformidade · Ressonância · Complexidade). A tese do documento de planejamento é que h [...]
- `legacy/brain/descobertas/TIMELINE.md:21`: - CRT → decorrelação exata: OFF_k = 0 → [[C-002]]
- `legacy/brain/fronteiras/F-01_uniformidade_tensorial.md:6`: claims: [C-001, C-002, C-003]
- `legacy/brain/fronteiras/F-01_uniformidade_tensorial.md:20`: - [[C-002]] OFF_k = 0 para todo k=2..9
- `legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md:1`: # C-001, C-002, C-003, C-004: Prova do 4º Momento — Gap FECHADO
- `legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md:199`: - Qualquer alteração em `C-001`, `C-002`, `C-003`. Eles seguem ✅ com o escopo que

### C-003 — 47 linhas

- `legacy/brain/.research/INDEX.md:15`: - Claims: C-001, C-002, C-003, ~~C-004~~ (R-04)
- `legacy/brain/REGISTRY.md:14`: - **Claims confirmados**: C-001, C-002, C-003
- `legacy/brain/REGISTRY.md:91`: | C-003 | Cadeia CRT→Gaussiano→Exp→C_k~k·log(k) | ✅ | R_k=1.9958 (gap 0.4% em k=8) | 14/mai |
- `legacy/brain/REGISTRY.md:157`: | C-111 | **Redução condicional BTT (R3, condicional).** Sob CUN ($\hat V\le k\ln k$) e C-003 ($C_k\le k\ln k$), para $q=P_k\#$ e $x\ge q^2$: $\max_{\chi\ne\chi_0}\|\psi(x,\chi)\|\le k\ln k\sqrt{\varphi(q)\,x}$; em particular $q\le x^{1/3}\ [...]
- `legacy/brain/ROADMAP.md:24`: | OP-024 | Crux não-circular: variância CRT separa σ=0.5 de σ=0.6 **sem** os zeros | doc planejamento 13/jul | O-06, F-05 | 26/jul | 🔴 Maior risco e maior retorno do projeto. Teste mínimo (discrimina, não prova): sequência sintética com "f [...]
- `legacy/brain/ROADMAP.md:40`: | OP-049 | **`C-109` cita o teorema errado, e `C-111` está condicionado a uma hipótese hoje conhecidamente FALSA como quantificada.** Duas correções no `REGISTRY.md` que só o dono aprova (§41 / Artigo 7.6) | `CTB` / nota `N-001` (leitura de [...]
- `legacy/brain/ROADMAP.md:134`: | OP-046 | **`C-001` (`R_k → 2` no regime subcrítico) pode ser vacuamente verdadeiro: no regime onde está provado, o enunciado não distingue primos de inteiros quaisquer — e existe um falsificador de uma tarde que decide isso** | Auditoria  [...]
- `legacy/brain/descobertas/TIMELINE.md:26`: - **4º Momento FECHADO**: cadeia completa CRT→C_k~k·log(k) → [[C-003]]
- `legacy/brain/fronteiras/F-01_uniformidade_tensorial.md:6`: claims: [C-001, C-002, C-003]
- `legacy/brain/fronteiras/F-01_uniformidade_tensorial.md:21`: - [[C-003]] Cadeia CRT→Gaussiano→Exp→C_k~k·log(k) completa
- `legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md:1`: # C-001, C-002, C-003, C-004: Prova do 4º Momento — Gap FECHADO
- `legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md:68`: O que sobreviveu (`C-003`, cadeia `CRT→Gaussiano→Exp→C_k~k log k`) tem escopo
- `legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md:199`: - Qualquer alteração em `C-001`, `C-002`, `C-003`. Eles seguem ✅ com o escopo que
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:38`: 3. **Uniformidade Tensorial C-003** — verificada a R3
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:77`: **Motivação teórica:** A CUN é a tradução quantitativa de C-003 (Uniformidade Tensorial) para o espaço espectral de caracteres. C-003 afirma que a energia espectral é distribuída uniformemente entre os $\varphi(q)$ spokes com rácio $R_k \to [...]
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:104`: **Hipótese:** CUN é válida (i.e., $\hat{V}(k,x) \le k\ln k$) e C-003 vale (i.e., $C_k \le k\ln k$).
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:113`: Sob CUN e C-003:
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:147`: O Teorema Ponte BTT estabelece **formalmente e incondicionalmente** (sob CUN + C-003):
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:151`: Para $q = P_k\# \ll x^{1/2}$ (regime sub-crítico de C-003), este bound é **sub-polinomial** no sentido de que é $o(x^{3/4})$.
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:181`: | A prova usa RH circular? | Não — CUN + C-003 são as únicas hipóteses, ambas com suporte empírico. Não garante validade para $k \to \infty$. A extrapolação divergente foi refutada como modelo preferencial; o ajuste convergente sugere $L \a [...]
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:182`: | C_k ≤ k·ln(k) é provado? | C-003 é R3 empírico, não prova formal |
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:190`: **Status desta proposta:** R3 Condicional (CUN + C-003)
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:193`: - O resultado é original: combinação nova de Parseval + BTT + C-003
- `legacy/labs/_governanca/LOG-CURADORIA.md:40`: **q = P_k# crescente** (C-003, C-111) — regime assintótico diferente que pode escapar da
- `legacy/labs/_governanca/LOG-CURADORIA.md:744`: | 3 | não duplica, não depende de coisa morta | **PASSA** — audita a *citação* de `C-109` e o *quantificador* de `C-111`, não re-pesquisa o conteúdo de nenhum dos dois. Nenhuma das 13 retratações toca variância de Hooley, Parseval ou CUN: ` [...]
- `legacy/labs/crivo_tensorial_bridge/LOG_PESQUISA.md:16`: Bound espectral `max_chi |psi(x,chi)| <= k ln k sqrt(x phi(q))` encadeando Parseval incondicional com CUN e `C-003`. R3 condicional local (20 pontos, k=2..8, x ate 5e6); extrapolacao assintotica em aberto.
- `legacy/labs/crivo_tensorial_bridge/LOG_PESQUISA.md:23`: `C-111` (a ponte BTT — reducao condicional), `C-003` (`C_k <= k ln k`), `C-109` (No-Go de
- `legacy/labs/crivo_tensorial_bridge/LOG_PESQUISA.md:51`:    em 30/jul (`C-003`, `C-010`, `C-060/061/063`, `C-072/073`, `C-091`, `C-094`,
- `legacy/labs/crivo_tensorial_bridge/README.md:3`: > **Objetivo**: Estabelecer um bound espectral $\max_\chi|\psi(x,\chi)| \le k\ln k \cdot \sqrt{x\varphi(q)}$ combinando a identidade de Parseval com a Conjectura de Uniformidade Normalizada (CUN) e o claim C-003 ($C_k \le k\ln k$).
- `legacy/labs/crivo_tensorial_bridge/README.md:9`: A "Ponte BTT" (Claim C-035) encadeia um lema de Parseval incondicional com duas hipóteses verificadas empiricamente (CUN e C-003) para obter um bound espectral a partir de uniformidade de crivo. Verificado em 20 pontos (k=2..8, x até 5×10⁶) [...]
- `legacy/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md:237`: hipotese: Ponte BTT condicional local esta correta sob CUN + C-003.
- `legacy/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md:14`: > A identidade de Parseval $\text{Var}_a = \frac{1}{\varphi(q)^2}\sum_{\chi\neq\chi_0}|\psi(x,\chi)|^2$ é incondicionalmente exata (erro $< 10^{-9}$). Sob a Conjectura de Uniformidade Normalizada (CUN: $\hat{V} \le k\ln k$) e C-003 ($C_k \l [...]
- `legacy/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md:85`: C-003 (R3 empírico)     CUN (R3 empírico, 20 pontos)
- `legacy/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md:97`: - **C-003**: verificado R3 em $k=2..9$
- `legacy/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md:132`: 2. **Não é incondicional.** Depende de CUN + C-003, ambas empíricas.
- `legacy/labs/crivo_tensorial_bridge/pesquisa/diario.md:42`:    30/jul (`C-003`, `C-010`, `C-060/061/063`, `C-072/073`, `C-091`, `C-094`, `C-100/101/105`,
- `legacy/labs/crivo_tensorial_bridge/pesquisa/diario.md:98`: das 13 toca CUN/BTT/variância; `R-04` retratou `C_k = O(k)` **forte**, o que deixa `C-003` do
- `legacy/labs/crivo_tensorial_bridge/pesquisa/estado.md:18`: Bound espectral `max_chi |psi(x,chi)| <= k ln k sqrt(x phi(q))` encadeando Parseval incondicional com CUN e `C-003`. R3 condicional local (20 pontos, k=2..8, x ate 5e6); extrapolacao assintotica em aberto.
- `legacy/labs/crivo_tensorial_bridge/pesquisa/estado.md:22`: `C-111` (a ponte BTT — **reducao condicional**), `C-003` (`C_k <= k ln k`), `C-109`
- `legacy/labs/crivo_tensorial_bridge/pesquisa/estado.md:42`: | 01/ago | `Parseval`, `CUN`, `BTT`, `tensorial`, `crivo`, `C-003`, `C-035`, `C-109` | `C-003` ✅, `C-109` ✅ (R4), `C-110` ✅ (CUN Forte refutada), `C-111` ✅ (ponte BTT condicional); F-04 marcada 🔒 "resolvida por teorema, nenhum proximo pass [...]
- `legacy/labs/crivo_tensorial_bridge/pesquisa/estado.md:43`: | 03/ago | `CUN`, `Hooley`, `Fiorilli`, `Parseval`, `variancia`, `C-109/110/111` | `C-111` diz textualmente *"`R(k)` cresce 0.045→0.80 (margem evaporando), assintotico **em aberto**"* — logo a `CTB-P-001` mira algo que o proprio claim decla [...]
- `legacy/labs/crivo_tensorial_bridge/pesquisa/lab/briefings/B-001-cun-enunciavel-omega-fiorilli-martin.md:15`: | `brain/.research/RETRACTIONS.md` (13 retratacoes) | `CUN`, `Parseval`, `C_k`, `variancia` | **Nenhuma retratacao toca a CUN nem a ponte BTT.** A mais proxima e **`R-04`** (retratou `C_k = O(k)` **forte**; a forma correta e `k log k`) — e  [...]
- `legacy/labs/crivo_tensorial_bridge/pesquisa/lab/briefings/B-001-cun-enunciavel-omega-fiorilli-martin.md:16`: | `brain/REGISTRY.md` | `Parseval`, `CUN`, `BTT`, `C-003`, `C-035`, `C-109`, `crivo` | **`C-003`** ✅ (cadeia `C_k ~ k log k`); **`C-109`** ✅ (teorema R4, No-Go de Parseval, `q` FIXO); **`C-110`** ✅ (**CUN Forte e FALSA** — a forma `V̂ <= (k [...]
- `legacy/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md:20`: | `.research/RETRACTIONS.md` (13 retratacoes) | `CUN`, `Hooley`, `Parseval`, `variancia`, `C_k` | **nenhuma** retratacao toca CUN/BTT/variancia de Hooley. `R-04` retratou `C_k = O(k)` **forte**, o que deixa `C-003` (`C_k ≤ k ln k`) do lado  [...]
- `legacy/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md:740`: A §0 cita `C-111`, `C-109`, `C-110` e `C-003` (via `R-04`) e o faz **corretamente**: nao
- `legacy/labs/informacao_crivo_gaps/LOG_PESQUISA.md:150`:   (`C-001`–`C-003`, `C-004` ❌ RETRATADO por `R-04`, `C-109`–`C-111`).
- `legacy/labs/informacao_crivo_gaps/LOG_PESQUISA.md:371`:    caracteres de Dirichlet (F-01, `C-001`–`C-003`, objeto do `CTB`) **não é** o

### C-010 — 44 linhas

- `legacy/brain/.research/INDEX.md:23`: - Claims: C-010 a C-015
- `legacy/brain/REGISTRY.md:21`: - **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), **C-106, C-107** (P-009 Claim 1 — Hecke/Eisenstein CM + engine sêxtupla), **C-108** (muro R-09 verificado — obstrução M₂-EC)
- `legacy/brain/REGISTRY.md:98`: | C-010 | Lei do Ressonador: (-D/q)=+1 → excesso 1.80 | ✅ | 664K primos, 0 falhas | 14/mai |
- `legacy/brain/ROADMAP.md:38`: | OP-048 | **O script que produz a manchete de `C-010` rotula 3 das suas 8 curvas com o discriminante errado — e a correção já existe DENTRO do lab, num arquivo vizinho, sem nunca ter sido aplicada.** Quanto da manchete "8 discriminantes" é [...]
- `legacy/brain/ROADMAP.md:65`: | OP-029 | Fatoração de Hecke `L(E,s) = L(ψ,s)` para curvas CM — **duas cláusulas:** (1) a fatoração em si; (2) se ela vale, a Lei do Ressonador (`C-010`) vira corolário de Hecke? | F-02 | ✅ **FECHADA em 03/ago/2026 (curadoria) — as DUAS cl [...]
- `legacy/brain/analise_claims_fronteiras.md:56`: | C-010 (Ressonador) | Lei universal: excesso de 1.80 para $(-D/q)=+1$, 664K primos, 0 falhas |
- `legacy/brain/descobertas/TIMELINE.md:27`: - **Lei do Ressonador**: 664K primos, 0 falhas, O/E=1.80 → [[C-010]]
- `legacy/brain/fronteiras/F-02_curvas_elipticas.md:6`: claims: [C-010, C-011, C-014, C-015]
- `legacy/brain/fronteiras/F-02_curvas_elipticas.md:20`: - [[C-010]] Lei do Ressonador: (-D/q)=+1 → excesso ~1.80, (-D/q)=-1 → supressão ~0.69
- `legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md:1`: # C-010, C-011, C-020: Transição NP × Ressonador CM (C×B)
- `legacy/labs/_governanca/LOG-CURADORIA.md:485`: | §1, linha 39 | rotulagem errada de 3 das 8 curvas de `C-010` em `conjectura_ressonador.js` | diretor, via `SCH/N-001` | `SCH/pesquisa/lab/notas/N-001-…md:402`; `_governanca/LICOES-TRANSFERIVEIS.md:142` |
- `legacy/labs/_governanca/LOG-CURADORIA.md:494`: (`C-010` vs `C-001`), então um ponteiro não atualizado passaria a apontar para a OP errada em vez de
- `legacy/labs/_governanca/LOG-CURADORIA.md:503`: se ela valer: renumerar a de **§1** (`SCH`/`C-010`), porque as duas referências dela ficam **fora do
- `legacy/labs/_governanca/LOG-CURADORIA.md:541`: a fila depende deles: a colisão de `OP-046` foi desfeita (a linha de §1, `SCH`/`C-010`, virou
- `legacy/labs/_governanca/LOG-CURADORIA.md:597`: rebaixa e não re-rotula `C-010`, que segue ✅ CONFIRMADO. O que a `N-001` estabeleceu é a
- `legacy/labs/crivo_tensorial_bridge/LOG_PESQUISA.md:51`:    em 30/jul (`C-003`, `C-010`, `C-060/061/063`, `C-072/073`, `C-091`, `C-094`,
- `legacy/labs/crivo_tensorial_bridge/pesquisa/diario.md:42`:    30/jul (`C-003`, `C-010`, `C-060/061/063`, `C-072/073`, `C-091`, `C-094`, `C-100/101/105`,
- `legacy/labs/curvas_elipticas_schoof/LOG_PESQUISA.md:65`: 11. **NÃO citar "664K primos, 0 falhas" como suporte de `C-010`.** Marcado **NÃO-VERIFICADO**
- `legacy/labs/curvas_elipticas_schoof/LOG_PESQUISA.md:1659`: **Pergunta, e ela não é a que parece.** Não *"o excesso existe?"* — existe, é `C-010`,
- `legacy/labs/curvas_elipticas_schoof/pesquisa/diario.md:39`: (`C-010`) e corolario da lei de decomposicao CM, ou sobra residuo? O desenho e `LT-002`
- `legacy/labs/curvas_elipticas_schoof/pesquisa/diario.md:51`: - **nao toquei `C-010`.** E claim CONFIRMADO; o briefing mede a **atribuicao**, nao a
- `legacy/labs/curvas_elipticas_schoof/pesquisa/diario.md:53`:   delegada, nota exigida). Qualquer sugestao de re-rotular `C-010` e Artigo 7.2/7.6 —
- `legacy/labs/curvas_elipticas_schoof/pesquisa/diario.md:135`: - **nao toquei `C-010`.** Continua **CONFIRMADO**, sem promocao, rebaixamento ou re-rotulagem.
- `legacy/labs/curvas_elipticas_schoof/pesquisa/direcoes.md:21`: nao e re-pesquisa de `C-010` nem de `C-106`. E o lab ja **tem** as curvas na mao, por
- `legacy/labs/curvas_elipticas_schoof/pesquisa/direcoes.md:33`: em qualquer `(D,q)` com `q ∤ f` ⟹ a extensao morre e o enunciado de `C-010` fica **restrito a
- `legacy/labs/curvas_elipticas_schoof/pesquisa/estado.md:34`: `C-010` (Lei do Ressonador CM), `C-060`/`C-061`/`C-063` (ECDLP hamiltoniano), fronteira `F-02`.
- `legacy/labs/curvas_elipticas_schoof/pesquisa/estado.md:69`: | 1 (01/ago) | `Hecke`, `ressonador`, `resonan`, `L(E`, `L(psi`, `CM`, `LMFDB`, `Schoof`, `eliptic` | `C-010`, `C-106`, `C-108`, `C-014`, `C-017`, `C-019`, `C-062`; retratados `C-012`, `C-013` (`R-09`/`R-10`); `OP-029` | nenhuma retratacao  [...]
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:28`: | `C-010` ✅ 14/mai | Lei do Ressonador: `(−D/q)=+1` ⟹ excesso 1.80 | **e o objeto** — mas ver a ressalva abaixo |
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:35`: > `C-010` e claim **CONFIRMADO** e o `AGENTS.md` §1 proibe re-pesquisa-lo. Este briefing
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:40`: > promove, rebaixa ou re-rotula `C-010`** — qualquer sugestao nesse sentido e escalada ao
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:45`: Se coincidem, a Lei do Ressonador (`C-010`) vira corolario de Hecke"* — como **pendente**
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:61`: ### Item 1 — o que a manchete de `C-010` realmente afirma (`LT-014`, custo zero, so leitura)
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:73`: **Responder explicitamente:** (i) o "excesso 1.80" de `C-010` e `ratio` ou `avgSplit`?
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:138`: `C-010` nomeia `(D/q)` como mecanismo, e ele tem **dois** valores. Dois extremos nao elegem
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:152`:   2 de `OP-029`** e **nao** contesta `C-010`.
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:196`: (A)/(B)/(C) que de fato ocorreu. Repetir na nota a ressalva sobre `C-010` (secao (c) acima).
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:8`: > `C-010` e claim **CONFIRMADO** e o `AGENTS.md` §1 proibe re-pesquisa-lo. Esta nota
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:12`: > **Nenhum desfecho desta nota promove, rebaixa ou re-rotula `C-010`** — qualquer sugestao
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:64`: ### Item 1 — o que a manchete de `C-010` realmente afirma (`LT-014`, so leitura)
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:109`: **"664K primos, 0 falhas" como suporte de `C-010` fica marcada NAO-VERIFICADA** (§43): nao
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:296`:    (nem poderia: `C-010` esta CONFIRMADO). `ratio_real ∈ [2.58, 2.94]` nos 7
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:348`: a clausula 2 de `OP-029`** e **nao** contesta, promove nem rebaixa `C-010`, que continua
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:397`: promove e nao rebaixa `C-010`, que continua **CONFIRMADO** exatamente como esta. O que ela
- `legacy/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md:46`: *A "Lei do Ressonador" (C-010) e Sato-Tate CM (C-015) são assinaturas de Hecke characters.*

### C-014 — 10 linhas

- `legacy/brain/REGISTRY.md:102`: | C-014 | Schoof puro O(log⁵p) sem fallback (CM + genéricas) | ✅ | 15.390/15.390, 3 curvas, p≤50K | 13→21/mai |
- `legacy/brain/analise_claims_fronteiras.md:57`: | C-014 (Schoof puro) | 15.390/15.390 testes, O(log⁵p) sem fallback |
- `legacy/brain/descobertas/TIMELINE.md:11`: - Implementação do Motor V9 (Cornacchia + scalar mul) → [[C-014]]
- `legacy/brain/fronteiras/F-02_curvas_elipticas.md:6`: claims: [C-010, C-011, C-014, C-015]
- `legacy/brain/fronteiras/F-02_curvas_elipticas.md:22`: - [[C-014]] Schoof puro O(log⁵p) — C++ nativo __int128, 0 fallback, bug ψ₄ corrigido
- `legacy/brain/pesquisas/primos_curva_eliptica/CONSOLIDADO_FASE7_SCHOOF.md:1`: # C-014, C-015: Consolidado Fase 7+: Motor Schoof C++ & Análise Espectral
- `legacy/labs/curvas_elipticas_schoof/LOG_PESQUISA.md:45`:    use Cornacchia ou o motor Schoof do lab (`C-014`, `C-062`), **sem** reusar pipeline de M₂.
- `legacy/labs/curvas_elipticas_schoof/pesquisa/estado.md:69`: | 1 (01/ago) | `Hecke`, `ressonador`, `resonan`, `L(E`, `L(psi`, `CM`, `LMFDB`, `Schoof`, `eliptic` | `C-010`, `C-106`, `C-108`, `C-014`, `C-017`, `C-019`, `C-062`; retratados `C-012`, `C-013` (`R-09`/`R-10`); `OP-029` | nenhuma retratacao  [...]
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/briefings/B-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:32`: | `C-014`, `C-017`, `C-019`, `C-062` | Schoof puro, 33 zeros vs LMFDB, Schoof 256-bit, SEA CM-Elkies | **ferramentas**, nao objeto |
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md:59`: | motor **Schoof do lab** (`codigo/schoof.js`, `C-014`/`C-062`) vs meu `a_p`, 7 curvas × {101, 1009, 10007} | **21/21 PASS** |

### C-016 — 6 linhas

- `legacy/brain/REGISTRY.md:104`: | C-016 | Motor CM O(log³p): Cornacchia + Legendre mod 3 | ✅ | 14.351/14.351 testes, 0 falhas, 700× speedup | 21/mai |
- `legacy/brain/analise_claims_fronteiras.md:58`: | C-016 (Motor CM) | 14.351 testes, 0 falhas, **700× speedup** |
- `legacy/brain/analise_claims_fronteiras.md:247`: - ✅ Motor CM $O(\log^3 p)$ (C-016)
- `legacy/brain/descobertas/TIMELINE.md:46`: - **Motor CM v2.0**: Cornacchia Euclidiano + Legendre mod 3. 14.351/14.351, speedup 700× → [[C-016]]
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md:38`: 1. **Extensão da Fatoração de Hecke** do domínio de Gauss $\mathbb{Z}[i]$ (já validado em C-016) para o domínio de Eisenstein $\mathbb{Z}[\omega]$, validando-a para a curva criptográfica secp256k1 ($y^2 = x^3 + 7$, com CM por $D = -3$).
- `legacy/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md:106`: * **Impacto**: O Motor CM (C-016) se beneficia diretamente da teoria de representações de GL(2). A validação das curvas CM via ressonador confirma que as propriedades criptográficas estão ligadas aos autovalores espectrais de Langlands.

### C-018 — 4 linhas

- `legacy/brain/REGISTRY.md:106`: | C-018 | Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), NÃO uniforme | ✅ | 664K primos, match 3 casas decimais | 21/mai |
- `legacy/brain/analise_claims_fronteiras.md:60`: | C-018 (Sato-Tate CM) | Distribuição arco-seno provada, match 3 casas decimais |
- `legacy/brain/analise_claims_fronteiras.md:248`: - ✅ Sato-Tate CM arco-seno provado (C-018)
- `legacy/brain/descobertas/TIMELINE.md:48`: - **Sato-Tate CM**: arco-seno 1/(π√(1-x²)), NÃO uniforme. 664K primos → [[C-018]]

### C-021 — 24 linhas

- `legacy/brain/REGISTRY.md:28`: - **Claims confirmados**: C-020, C-021, C-074 a C-081
- `legacy/brain/REGISTRY.md:117`: | C-021 | Isomorfismo Crivo-Primos ↔ Crivo-Cliques: mesmo problema, curvatura k(k-1)/((k-2)(k-3)) | ✅ | 4 pilares (espectral, roda, curvatura, Ihara PNT), 8 Paley Ramanujan | 19/mai |
- `legacy/brain/ROADMAP.md:14`: | OP-038 | **Número de clique do grafo de coprimalidade sobre os COMPOSTOS de um intervalo de Bertrand:** `ω(COMP[n,2n]) = π(√(2n))`? | IPR / nota `N-003`, item 3 (achado lateral do `B-004`; ninguém pediu) | F-09, F-03, F-06 | 29/jul | **Re [...]
- `legacy/brain/analise_claims_fronteiras.md:72`: **O Claim C-021 (Isomorfismo Crivo-Primos ↔ Crivo-Cliques) é o resultado conceitual mais ambicioso da pesquisa.**
- `legacy/brain/analise_claims_fronteiras.md:270`: 3. [C-021_isomorfismo_crivo_clique.md](file:///C:/Users/guilh/projects/javascript/primos/obsidian/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md) — Isomorfismo Crivo↔Clique
- `legacy/brain/analise_claims_fronteiras.md:387`: | Falta prova formal do isomorfismo C-021 | F-03 | 🟡 | As fórmulas $c_4, c_5$ fortalecem enormemente |
- `legacy/brain/descobertas/TIMELINE.md:45`: - Isomorfismo Crivo-Primos ↔ Crivo-Cliques → [[C-021]]
- `legacy/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md:1`: # CLAIM C-021: Isomorfismo Crivo de Primos ↔ Crivo de Cliques
- `legacy/labs/_governanca/LOG-CURADORIA.md:241`: | 3 | não duplica, não depende de coisa morta | **PASSA** — `REGISTRY.md` não tem claim de número de clique de grafo de coprimalidade: as entradas de coprimalidade são de **espectro** (`C-100` λ₁/N=0,67846226, `C-101`, `C-105` Δ_N/N=0,60902 [...]
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/estado-historico.md:979`: **Nada retratado é reutilizado** e **nada confirmado é re-pesquisado.** `C-021`
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/briefings/B-005-celula-por-construcao-e-calibracao-do-zero.md:39`: | `C-021` | ✅ CONFIRMADO | isomorfismo crivo↔clique. Adjacente conceitual ("exclusão do crivo vira estrutura de clique"), **sem** quantidade compartilhada com este briefing |
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/briefings/B-006-triagem-do-TCG-randomizar-a-aritmetica.md:42`: | `C-021` | ✅ CONFIRMADO | isomorfismo crivo↔clique. Adjacente **conceitual** ("a exclusão do crivo vira estrutura de clique"), sem quantidade compartilhada |
- `legacy/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md:60`:   * A NP-dificuldade de encontrar o Clique Máximo (C-021) emerge geometricamente quando as restrições locais (adélicas) introduzem curvatura não-nula, impedindo o alinhamento perfeito do CRT.
- `legacy/labs_archive/ramsey_paley_clique/ISOMORFISMO_PRIMO_CLIQUE.md:5`: > **Claim formal:** C-021 no REGISTRY
- `legacy/labs_archive/ramsey_paley_clique/ISOMORFISMO_PRIMO_CLIQUE.md:396`: **Insight crucial:** Pares coprimos (QR1) são perfeitamente quasi-aleatórios. Mas triplas coprimas (QR3) **desviam 30%** da predição independente. Este desvio é exatamente a **curvatura** do C-021! A coprimalidade entre pares é independente [...]
- `legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:119`: ## 14. Roda Topológica e Curvatura: Prova do Isomorfismo (C-021)
- `legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:120`: **Ação:** Criação de `topological_wheel.cpp` e `curvature_capstone.cpp`. Registrado como **Claim C-021** no REGISTRY.
- `legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:206`: * O gap é ~60% — o mesmo escalar em ambos os lados do isomorfismo C-021.
- `legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:285`: * Confirma computacionalmente que **cirurgia local não funciona** — os K₅ e IS₅ estão emaranhados pela geometria, como previsto pelo C-021 (curvatura > 1).
- `legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:288`: **Interpretação no contexto C-021:** A taxa de troca 2:1 é uma manifestação direta da curvatura. No regime CRT (curvatura→1), restrições seriam independentes e cada flip destruiria K₅ sem criar IS₅. A curvatura > 1 significa que as restriçõ [...]
- `legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:291`: **Ação:** Criação de `prime_theorems_translated.cpp` e `prime_theorems_refined.cpp` — tradução e teste computacional de teoremas famosos via dicionário C-021 + Ihara Zeta, validados em 6 Grafos de Paley ($P_{29}$–$P_{97}$).
- `legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:416`: | 25 | Curvatura = 1 (CRT, independência) | Curvatura = $k(k-1)/((k-2)(k-3)) \to 1$ | §14 (C-021) |
- `legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:437`: | 3 | **Quasi-Randomness** (CGW) | QR1 ✅ (pares coprimos: $6/\pi^2$). QR3 ❌ (triplas: desvio **30%**) | O desvio = curvatura C-021 |
- `legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:464`: Validado em P_41 ($p=1/2$): ratio cai de 1.00 ($k=2$) para 0.28 ($k=5$) — a curvatura C-021 medida diretamente.

### C-045 — 10 linhas

- `legacy/artigos/10_rh_primorial_obstructions/README.md:135`: | Robin ($\sigma(n)<e^\gamma n\ln\ln n$, $n>5040$) | $10^8$ | 0 violações (26 exceções $\le5040$ previstas) | C-045 |
- `legacy/artigos/10_rh_primorial_obstructions/README.md:138`: | Li ($\lambda_n>0$), Re=0.5 vs 0.6 | 100K zeros | Re=0.5 vence 1286× | C-045 |
- `legacy/artigos/10_rh_primorial_obstructions/README.md:191`: | §4 — evidência computacional | **C-040**–**C-045** (F-05); curva de Nicolas = OP-022 (ROADMAP) |
- `legacy/brain/.research/INDEX.md:37`: - Claims: C-040 a C-045, ~~C-046~~ (R-03)
- `legacy/brain/REGISTRY.md:49`: - **Claims confirmados**: C-040 a C-045
- `legacy/brain/REGISTRY.md:168`: | C-045 | 6 equivalências RH validadas sem violações | ✅ | Compilação de testes | mai |
- `legacy/brain/descobertas/TIMELINE.md:19`: - Framework Condicional RH: 6 equivalências → [[C-045]]
- `legacy/brain/fronteiras/F-05_teoria_rh.md:6`: claims: [C-040, C-041, C-042, C-043, C-044, C-045]
- `legacy/brain/fronteiras/F-05_teoria_rh.md:24`: - [[C-045]] 6 equivalências RH validadas sem violações
- `legacy/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md:1`: # C-040, C-041, C-042, C-043, C-044, C-045, ~~C-046~~ (RETRATADO R-03): Compilado dos Resultados da Teoria RH

### C-050 — 10 linhas

- `legacy/brain/.research/INDEX.md:41`: - Claims: C-050, C-051
- `legacy/brain/REGISTRY.md:56`: - **Claims confirmados**: C-050, C-051
- `legacy/brain/REGISTRY.md:175`: | C-050 | Bacias compostas seguem Poisson × S₂ | ✅ | Artigo 799 linhas | mai |
- `legacy/brain/ROADMAP.md:28`: | OP-028 | Σ²(L) ajustado ao modelo Poisson × S₂ sem parâmetro livre | doc planejamento 13/jul | F-06, F-04 | 26/jul | Consolidação, não frente nova. Integra pair correlation S₂(d) (C-033) com as bacias compostas (C-050/C-051). Sucesso: res [...]
- `legacy/brain/analise_claims_fronteiras.md:103`: C-050 (Poisson × S₂) e C-051 (Σ²(L) linear, refutando GUE) formam um resultado elegante e contra-intuitivo. A refutação de GUE para gaps é um resultado **publicável e provocador**.
- `legacy/brain/fronteiras/F-06_primos_gaps.md:6`: claims: [C-050, C-051]
- `legacy/brain/fronteiras/F-06_primos_gaps.md:19`: - [[C-050]] Bacias compostas seguem Poisson × S₂ (não GUE puro)
- `legacy/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md:1`: # C-050, C-051: Bacias Compostas CRT-Induzidas: Um Estudo Experimental de Cobertura Modular, Amplificação de Gaps e Otimização no Espaço de Fases
- `legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md:12`: - `obsidian/brain/REGISTRY.md`, em especial `C-050` e `C-051`;
- `legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md:10`: ICG e `_governanca/LICOES-TRANSFERIVEIS.md`. IDs relevantes: `C-050`, `C-051`,

### C-051 — 15 linhas

- `legacy/brain/.research/INDEX.md:41`: - Claims: C-050, C-051
- `legacy/brain/.research/RETRACTIONS.md:10`: R-07 | mai/2026 | "Gaps seguem GUE" | Σ²(L) linear, não log → Poisson × S₂ | C-051
- `legacy/brain/REGISTRY.md:56`: - **Claims confirmados**: C-050, C-051
- `legacy/brain/REGISTRY.md:176`: | C-051 | Σ²(L) linear (não log) → não-GUE | ✅ | Refuta GUE para gaps | mai |
- `legacy/brain/REGISTRY.md:227`: | R-07 | "Gaps seguem GUE" | mai | Σ²(L) linear, não log → Poisson × S₂ | C-051 |
- `legacy/brain/ROADMAP.md:28`: | OP-028 | Σ²(L) ajustado ao modelo Poisson × S₂ sem parâmetro livre | doc planejamento 13/jul | F-06, F-04 | 26/jul | Consolidação, não frente nova. Integra pair correlation S₂(d) (C-033) com as bacias compostas (C-050/C-051). Sucesso: res [...]
- `legacy/brain/analise_claims_fronteiras.md:103`: C-050 (Poisson × S₂) e C-051 (Σ²(L) linear, refutando GUE) formam um resultado elegante e contra-intuitivo. A refutação de GUE para gaps é um resultado **publicável e provocador**.
- `legacy/brain/fronteiras/F-06_primos_gaps.md:6`: claims: [C-050, C-051]
- `legacy/brain/fronteiras/F-06_primos_gaps.md:20`: - [[C-051]] Σ²(L) linear (não logarítmico) → refuta GUE para gaps
- `legacy/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md:1`: # C-050, C-051: Bacias Compostas CRT-Induzidas: Um Estudo Experimental de Cobertura Modular, Amplificação de Gaps e Otimização no Espaço de Fases
- `legacy/labs/_governanca/LOG-CURADORIA.md:952`: ("R_crivo = −0.034 (assinatura GUE)", ✅) e `C-051` ("Σ²(L) linear (não log) → não-GUE", ✅);
- `legacy/labs/_governanca/LOG-CURADORIA.md:961`: | 3 | não duplica, não depende de coisa morta | **passa** | Não duplica: `C-043` é assinatura GUE do **crivo**, `C-051` é `Σ²(L)` de **gaps de primos**, `C-042` é o conjunto de zeros de Odlyzko — nenhum é o espectro de um mapa de dilatação  [...]
- `legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md:12`: - `obsidian/brain/REGISTRY.md`, em especial `C-050` e `C-051`;
- `legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md:10`: ICG e `_governanca/LICOES-TRANSFERIVEIS.md`. IDs relevantes: `C-050`, `C-051`,
- `legacy/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md:96`:   * O fato de gaps de primos seguirem Poisson × $S_2$ em vez de GUE (C-051) reflete que a estrutura aritmética global (representada pelos produtos de Euler locais em $S_2$) prevalece sobre o caos espectral clássico para escalas curtas. A co [...]

### C-063 — 9 linhas

- `legacy/brain/REGISTRY.md:62`: - **Claims confirmados**: C-060, C-061, C-062, C-063, C-064, C-065, C-066, C-067
- `legacy/brain/REGISTRY.md:185`: | C-063 | 10 barreiras definitivas contra atalho ECDLP em secp256k1 (25 exp) | ✅ | 15 scripts Python, 3+ curvas por barreira | 24/mai |
- `legacy/brain/ROADMAP.md:26`: | OP-026 | Preprint "ECDLP como sistema hamiltoniano discreto" | doc planejamento 13/jul | O-04, F-07 | 26/jul | Valor teórico independente do Puzzle 135. C-060 (Abel discreta) e C-061 (mapa simplético det J=1) são R3 e originais. **Teste:* [...]
- `legacy/brain/analise_claims_fronteiras.md:300`: - Porém, as 10 barreiras definitivas (C-063) mostram que para secp256k1 **não existe atalho sub-exponencial** — o Kangaroo $O(\sqrt{n})$ é ótimo
- `legacy/brain/descobertas/TIMELINE.md:61`: - **10 barreiras ECDLP**: espectral, p-ádico, algébrico, estrutural → [[C-063]]
- `legacy/brain/fronteiras/F-07_ecdlp_bitcoin_puzzle.md:6`: claims: [C-060, C-061, C-062, C-063, C-064, C-065, C-066, C-067]
- `legacy/brain/fronteiras/F-07_ecdlp_bitcoin_puzzle.md:25`: - [[C-063]] 10 barreiras definitivas contra atalho ECDLP em secp256k1 (espectral, p-ádico, algébrico, estrutural, index calculus).
- `legacy/brain/fronteiras/F-07_ecdlp_bitcoin_puzzle.md:32`: - [[C-067]] Viabilidade Puzzle 135: O(√n) é ótimal (provado em C-063). ~56 anos/GPU ou ~600 GPUs × 1 mês.
- `legacy/labs/curvas_elipticas_schoof/pesquisa/estado.md:34`: `C-010` (Lei do Ressonador CM), `C-060`/`C-061`/`C-063` (ECDLP hamiltoniano), fronteira `F-02`.

### C-066 — 5 linhas

- `legacy/brain/REGISTRY.md:62`: - **Claims confirmados**: C-060, C-061, C-062, C-063, C-064, C-065, C-066, C-067
- `legacy/brain/REGISTRY.md:188`: | C-066 | Arquitetura V58: Kangaroo+GLV+BatchInv K=8+DP+NegMap (6 técnicas integradas) | ✅ | 789 linhas CUDA, 5 bugs críticos V30→V58 | 22/mai |
- `legacy/brain/descobertas/TIMELINE.md:54`: - Arquitetura V58: 6 técnicas integradas, 5 bugs críticos V30→V58 → [[C-066]]
- `legacy/brain/fronteiras/F-07_ecdlp_bitcoin_puzzle.md:6`: claims: [C-060, C-061, C-062, C-063, C-064, C-065, C-066, C-067]
- `legacy/brain/fronteiras/F-07_ecdlp_bitcoin_puzzle.md:31`: - [[C-066]] Arquitetura V58: integração de 6 técnicas (Kangaroo, GLV, BatchInv K=8, DP dinâmico, NegMap, DP export/import). 5 bugs críticos corrigidos na evolução V30→V58.

### C-076 — 24 linhas

- `legacy/brain/REGISTRY.md:110`: | C-108 | **Muro R-09 (obstrução, resultado negativo):** o estimador $S(X)=\sum_{p\le X}a_p/\sqrt p$ para M₂ de $L(E,s)$ mede a **variância trivial diagonal** $\sum a_p^2/p\sim X/\ln X$ (Sato-Tate), que é **invariante à ordem**; logo $\|S(X [...]
- `legacy/brain/REGISTRY.md:125`: | C-076 | Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉ | ✅ | 95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569) | 24/mai |
- `legacy/brain/REGISTRY.md:130`: | C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8  [...]
- `legacy/brain/analise_claims_fronteiras.md:398`: | 3 | Algoritmo $O(p^{1.88})$ para $\omega(P_p)$ | 95 primos, $p \leq 1201$ | C-076 |
- `legacy/brain/fronteiras/F-09_algebra_aritmetica_cliques.md:6`: claims: [C-074, C-075, C-076, C-077, C-078, C-079, C-080, C-081]
- `legacy/brain/fronteiras/F-09_algebra_aritmetica_cliques.md:49`: - [[C-076]] Algoritmo O(p^1.88) polinomial (condicional a ω=O(log p) + σ*≤0.7ω).
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md:14`: **Claim 2 (M₂ em 10¹⁰, proposto como "C-076" — também ocupado) — ❌ DEVOLVIDO.** Duas exigências antes de enactar:
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md:23`: **Resultado: o estimador de C-076 mede a variância trivial, provadamente.** Mecanismo: $\mathrm{Var}(S(X))$ é
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md:28`: **Decisão final: C-076 ENCERRADO como resultado negativo VERIFICADO** (não abandonado por suspeita). Vai para o
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md:73`: **ID Proposto:** C-076  
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md:150`: 2. **Injetar C-076** no REGISTRY.md (Fronteira F-02, nível R3, com a redação conservadora auditada)
- `legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md:1`: # Verificação do Muro R-09 (P-009 Claim 2 / C-076) — RESULTADO
- `legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md:9`: C-076 (`m2_ec_logdetrend_*.cpp`): $S(X)=\sum_{p\le X} a_p/\sqrt p$, detrend em $\ln X$, e $\theta$ = expoente
- `legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md:39`: - **O expoente $\theta\approx 0.44$ de C-076 é a assinatura da variância TRIVIAL $O(X/\ln X)$**, ordem-invariante,
- `legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md:47`: C-076 é um **resultado negativo CITÁVEL**: "o termômetro M₂ não transfere de $\zeta$ para $L(E,s)$ porque mede a
- `legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md:52`: sobrevive ao encerramento — é ativo da F-02, independente do destino de C-076.
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/diario.md:157`: `C-076`..`C-083` revistos: tratam de cliques em Paley, nenhum da razao contra
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/estado-historico.md:952`: `C-076`/`C-078`/`C-083` e "próximos passos" de F-03) e `coprimalidade` 4× (todas
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/estado-historico.md:1029`: Também revisto: `C-076`…`C-083` (F-09 — `ω(P_p)`, lei dimensional
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/briefings/B-003-curva-de-pressao-k5-e-controle-de-mistura.md:27`: | `C-076`…`C-083` | ✅ CONFIRMADOS | fronteira F-09 (ω(P_p), poda, lei dimensional `R_k = 2^{k(k−2)/2}`, atualização incremental). Tratam de **cliques em Paley**; nenhum trata da **razão contra null grau-preservado** |
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/briefings/B-004-heterogeneidade-vs-exclusao-e-segundo-null-do-TCG.md:33`: | `C-076`…`C-083` | ✅ CONFIRMADOS | fronteira F-09, cliques em Paley. Nenhum trata de razão contra null |
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/briefings/B-005-celula-por-construcao-e-calibracao-do-zero.md:38`: | `C-076`…`C-083` | ✅ CONFIRMADOS | fronteira F-09, cliques em **grafos de Paley** (`ω(P_p)`, lei dimensional `R_k = 2^{k(k−2)/2}`, atualização incremental `C(G±e)`). Nenhum trata de **grafo de Kneser**, de contagem contra null grau-preserv [...]
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/briefings/B-006-triagem-do-TCG-randomizar-a-aritmetica.md:41`: | `C-074`, `C-075`, `C-076`…`C-083` | ✅ CONFIRMADOS | fronteira F-09, cliques em **grafos de Paley**. **Nenhum item deste briefing toca Paley** (o ramo está encerrado pela `N-003`). Registrados para que a nota não os invoque por hábito |
- `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/briefings/B-006-triagem-do-TCG-randomizar-a-aritmetica.md:49`: F-09 — número de clique de Paley, `C-076`/`C-078`/`C-083` e "próximos passos" de F-03) e

### C-107 — 8 linhas

- `legacy/artigos/10_rh_primorial_obstructions/README.md:119`: - *Subproduto que sobrevive:* a engine sêxtupla 60× (C-107) — nota de rodapé, não resultado do paper.
- `legacy/artigos/10_rh_primorial_obstructions/README.md:192`: | rodapé — engine sêxtupla | **C-107** |
- `legacy/brain/REGISTRY.md:21`: - **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), **C-106, C-107** (P-009 Claim 1 — Hecke/Eisenstein CM + engine sêxtupla), **C-108** (muro R-09 verificado — obstrução M₂-EC)
- `legacy/brain/REGISTRY.md:109`: | C-107 | Engine algébrica do resíduo sêxtuplo: computa a_p via Z[ω] sem contagem de pontos | ✅ | Motor por trás de C-106; correção herdada da verificação de C-106. Medido: 455M primos em 389s (~60×). ⚠️ **figura de speedup pendente de prot [...]
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md:18`: Reapresentar com θ no formato do C-040 (por década, com estabilidade de janela), idealmente já em 10¹¹–10¹² usando a própria engine (C-107, registrada como artefato técnico da F-02).
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md:30`: um ajuste ad-hoc dentro desse regime trivial — irrelevante dado o encerramento. **Engine C-107 sobrevive.**
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md:163`: | Claim 1 — Hecke/Eisenstein CM (secp256k1) | ✅ enactado (verificação: 221/221 inertes + 206/206 split) | **C-106** (+ **C-107**, engine) |
- `legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md:51`: **NÃO entra** no paper como evidência de GRH; **entra** como obstrução documentada. A **engine sêxtupla (C-107)**

### C-110 — 19 linhas

- `legacy/artigos/10_rh_primorial_obstructions/README.md:27`: | **C-110** | CUN Forte refutada | red team próprio, refutação limpa (24×→3892×) |
- `legacy/artigos/10_rh_primorial_obstructions/README.md:121`: **3.2. A Ponte Tensorial (BTT) é uma redução condicional, não um caminho não-circular** *(**C-110**, **C-111**)*
- `legacy/artigos/10_rh_primorial_obstructions/README.md:190`: | §3.2 — BTT como redução condicional | **C-111** (bound condicional, enunciado corrigido) + **C-110** (CUN Forte refutada) |
- `legacy/brain/REGISTRY.md:42`: - **Claims confirmados**: C-030, C-031, C-032, C-033, **C-109** (teorema R4), **C-110** (CUN Forte refutada), **C-111** (redução condicional $x^{2/3}$)
- `legacy/brain/REGISTRY.md:156`: | C-110 | **CUN Forte é FALSA** (resultado negativo): a hipótese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$ — necessária para o expoente $1/2$ exato via CUN — é refutada numericamente, com o gap **crescendo** em $k$ | ✅ | Red team do próprio aut [...]
- `legacy/brain/objetivos/O-06_riemann_hypothesis.md:27`: > literatura), C-110/C-111, e a verificação computacional em escala (Nicolas a $\ln N=2\times10^7$,
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:7`: **Status:** ✅ **ENCERRADA E ARQUIVADA (2026-07-20)** — 3 claims enactados **em forma corrigida**: C-109, C-110, C-111  
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:213`: | CUN Forte refutada (red team do autor) | ✅ enactado (resultado negativo) | **C-110** |
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md:240`: teorema** (C-109); o que sobrevive é o **mapa de obstruções**, que é o paper 10 (§2 = C-109, §3 = C-108/C-110/C-111).
- `legacy/labs/crivo_tensorial_bridge/LOG_PESQUISA.md:24`: Parseval, R4, `q` FIXO), `C-110` (**CUN Forte e FALSA**: `V̂ <= (k ln k)^2/φ(q)` refutada,
- `legacy/labs/crivo_tensorial_bridge/LOG_PESQUISA.md:100`: - **A CUN Forte ja e falsa** (`C-110`, confirmado no brain): `V̂ <= (k ln k)^2/φ(q)` foi
- `legacy/labs/crivo_tensorial_bridge/pesquisa/diario.md:99`: lado certo. `REGISTRY.md`: `C-109` ✅ (já rebaixado a "verificação independente"), `C-110` ✅,
- `legacy/labs/crivo_tensorial_bridge/pesquisa/estado.md:23`: (No-Go de Parseval, R4, `q` FIXO), `C-110` (**CUN Forte e FALSA**).
- `legacy/labs/crivo_tensorial_bridge/pesquisa/estado.md:42`: | 01/ago | `Parseval`, `CUN`, `BTT`, `tensorial`, `crivo`, `C-003`, `C-035`, `C-109` | `C-003` ✅, `C-109` ✅ (R4), `C-110` ✅ (CUN Forte refutada), `C-111` ✅ (ponte BTT condicional); F-04 marcada 🔒 "resolvida por teorema, nenhum proximo pass [...]
- `legacy/labs/crivo_tensorial_bridge/pesquisa/lab/briefings/B-001-cun-enunciavel-omega-fiorilli-martin.md:16`: | `brain/REGISTRY.md` | `Parseval`, `CUN`, `BTT`, `C-003`, `C-035`, `C-109`, `crivo` | **`C-003`** ✅ (cadeia `C_k ~ k log k`); **`C-109`** ✅ (teorema R4, No-Go de Parseval, `q` FIXO); **`C-110`** ✅ (**CUN Forte e FALSA** — a forma `V̂ <= (k [...]
- `legacy/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md:21`: | `REGISTRY.md` | `CUN`, `Hooley`, `Fiorilli`, `Parseval`, `BTT`, `C-109/110/111` | `C-109` ✅ (No-Go de Parseval, R4, **ja rebaixado a "verificacao/reconstrucao independente"** por varredura de literatura); `C-110` ✅ (CUN **Forte** e FALSA) [...]
- `legacy/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md:27`:   CUN Forte (`C-110`). Esta proposta **nao** as toca.
- `legacy/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md:740`: A §0 cita `C-111`, `C-109`, `C-110` e `C-003` (via `R-04`) e o faz **corretamente**: nao
- `legacy/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md:744`: premissa propria. O enquadramento tambem esta certo: `C-109` e `C-110` sao CONFIRMADOS e nao

## Pistas nesta camada (linhas de research/ com o ID do claim e um nome de arquivo de codigo)

Arvore de trabalho no HEAD acima; 3162 arquivos varridos (md/txt/csv/tsv/json/jsonl; fora bundle/, eventos/, rodadas/, lease/, linhagens/src/, projecoes/, T-184/ e *.log.md).
Pista nao e prova: o nome de arquivo pode ser de outro claim citado na mesma linha. Verbatim, cortadas em 240 caracteres.

### C-002 — 1 linhas

- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

### C-003 — 1 linhas

- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

### C-010 — 23 linhas

- `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:25571`:             "motivo": "devolucao por defeito formal (return_for_formal_fix), nao rejeicao: a resposta esta certa e nao consome tentativa cientifica. Conferi na ordem de revisor-integrador.md 1 e parei no item 5 (consistencia). Passaram: pro [...]
- `research/oportunidades/OP-723-c-010-e-c-011-citam-a-saida-de-15-mai-de-np-cm-transition-cp.md:15`: # OP-723 — C-010 e C-011 citam a saida de 15/mai de np_cm_transition.cpp, que o defeito da linha 82 do fonte reproduz celula a celula e que nao e #E(F_p) de y^2 = x^3 + 7; na curva exata o Delta = 1 'universal' de C-011 depende do limiar 0. [...]
- `research/revisoes/RC-T-032-o-gatilho-declarado-nao-dispara-o-artefato-de-c-020-existe-n.md:52`: | saída | `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`, cujo título é *"C-010, C-011, C-020: Transição NP × Ressonador CM"* e cujos Dados Técnicos declaram 664.579 primos até 10⁷, 21  [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:453`: | research/testes/operacao.test.js | 384654 | C-010,C-019,C-097,C-108,C-111 | 8 |
- `research/tarefas/T-129/fontes/indice-linhas.txt:2126`: L52 [C-010,C-011] | saída | `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`, cujo título é *"C-010, C-011, C-020: Transição NP × Ressonador CM"* e cujos Dados Técnicos declaram 664.579 p [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:4268`: L46 [C-010,C-011,C-078] - porque: MEDIDO em T-175, lendo o bundle. `research/taxonomia/estados.md` linha 30 diz que `confirmado_no_escopo` exige "escopo explicito e rigor compativel", sem restringir o tipo; `research/ferramentas/validar.js` [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:4270`: L51 [C-010] - **encaminhada** 2 (dossies preparados com confirmado_no_escopo e rigor ate R2 passam no validador quando o tipo nao tem condicional, e C-010 cita a mesma saida nao reproduzida de C-020): encaminhar por 'node research/ferrament [...]
- `research/tarefas/T-129/outbox/propostas.md:23`: - porque: RES-T-129 §6 mede que o ramo 2 literal do criterio de T-129 depende inteiramente de como se contam esses 15: com eles em `C-prosa` (leitura pre-registrada) B = 28 e o ramo nao dispara; com eles em `B`, B = 43 e dispara. A contagem [...]
- `research/tarefas/T-175/outbox/propostas.md:46`: - porque: MEDIDO em T-175, lendo o bundle. `research/taxonomia/estados.md` linha 30 diz que `confirmado_no_escopo` exige "escopo explicito e rigor compativel", sem restringir o tipo; `research/ferramentas/validar.js` so cobra rigor de `hipo [...]
- `research/tarefas/T-175/outbox/propostas.md:48`: ### oportunidade: a saida de 15/mai de np_cm_transition.cpp nao reproduz #E(F_p) exato de y^2 = x^3 + 7, e o titulo dela a liga tambem a C-010 e C-011, que o REGISTRY mantem CONFIRMED
- `research/tarefas/T-175/outbox/propostas.md:53`: - porque: MEDIDO em T-175, segunda reentrega, por duas rotas: o script de RC-T-175-r2, reexecutado com saida byte-identica a do parecer (sha256 904cf11dd53f), e `research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js`, que tira o trac [...]
- `research/tarefas/T-175/outbox/propostas.md:58`: - **encaminhada** 2 (dossies preparados com confirmado_no_escopo e rigor ate R2 passam no validador quando o tipo nao tem condicional, e C-010 cita a mesma saida nao reproduzida de C-020): encaminhar por 'node research/ferramentas/oportunid [...]
- `research/tarefas/T-175/outbox/propostas.md:62`: - **encaminhada** 3 (a saida de 15/mai de np_cm_transition.cpp nao reproduz #E(F_p) exato de y^2 = x^3 + 7, e o titulo dela a liga tambem a C-010 e C-011, que o REGISTRY mantem CONFIRMED): encaminhar por 'node research/ferramentas/oportunid [...]
- `research/tarefas/T-176/manifesto-montagem.md:34`: - **o pool nao sustenta dois saques.** Reproduzi o script de `DEC-010` secao 4 as `01:04:42Z` de 2026-09-09 UTC, da raiz do repositorio, e a saida bateu com a de la: `janela=30d transicoes=1667 rotulos=90 linhagens=35` e `janela=7d transico [...]
- `research/tarefas/T-176/manifesto-montagem.md:70`: falha se qualquer um destes for verdadeiro na entrega: (1) o esquema entregue nao declarar, em texto, em que nivel dele mesmo o mecanismo se coloca e por que esse nivel fecha o laco de DEC-010 secao 5; (2) o numero de atores independentes e [...]
- `research/tarefas/T-176/tarefa.md:11`: criterio_de_morte: falha se qualquer um destes for verdadeiro na entrega: (1) o esquema entregue nao declarar, em texto, em que nivel dele mesmo o mecanismo se coloca e por que esse nivel fecha o laco de DEC-010 secao 5; (2) o numero de ato [...]
- `research/tarefas/T-176/tarefa.md:37`: - **o pool nao sustenta dois saques.** Reproduzi o script de `DEC-010` secao 4 as `01:04:42Z` de 2026-09-09 UTC, da raiz do repositorio, e a saida bateu com a de la: `janela=30d transicoes=1667 rotulos=90 linhagens=35` e `janela=7d transico [...]
- `research/tarefas/T-176/tarefa.md:73`: falha se qualquer um destes for verdadeiro na entrega: (1) o esquema entregue nao declarar, em texto, em que nivel dele mesmo o mecanismo se coloca e por que esse nivel fecha o laco de DEC-010 secao 5; (2) o numero de atores independentes e [...]
- `research/tarefas/T-177/manifesto-montagem.md:26`: `RC-T-176` inteiro, com o adendo — em especial o **achado 1** (`bloqueante`, com o script de ataque regeneravel e as saidas coladas) e o **achado 2**. Depois: `research/ferramentas/catraca-normativa.js` inteiro (232 linhas); `research/ferra [...]
- `research/tarefas/T-177/outbox/resultado.md:170`: `tarefas.js` **não** entrou em `ARQUIVOS_N3`: a lista dos seis é a que `DEC-009` §5 e `DEC-010`
- `research/tarefas/T-177/tarefa.md:29`: `RC-T-176` inteiro, com o adendo — em especial o **achado 1** (`bloqueante`, com o script de ataque regeneravel e as saidas coladas) e o **achado 2**. Depois: `research/ferramentas/catraca-normativa.js` inteiro (232 linhas); `research/ferra [...]
- `research/zeladoria/.ledger.jsonl:139`: {"numero":null,"id":"Z-070","evento":"promovida","de":"aberta","ator":"agente-1","motivo":"o menor conserto muda research/governanca/protocolos/historico-de-arquivo.md secoes 1 e 5, que e norma nivel 2 por DEC-010 (tres atores distintos por [...]

### C-014 — 3 linhas

- `research/linhagens/ces/CES-N-001.md:90`: | motor **Schoof do lab** (`codigo/schoof.js`, `C-014`/`C-062`) vs meu `a_p`, 7 curvas × {101, 1009, 10007} | **21/21 PASS** |
- `research/tarefas/T-021/outbox/linhagens/ces/CES-N-001.md:78`: | motor **Schoof do lab** (`codigo/schoof.js`, `C-014`/`C-062`) vs meu `a_p`, 7 curvas × {101, 1009, 10007} | **21/21 PASS** |
- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

### C-016 — 2 linhas

- `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:43677`:             "motivo": "Bundle remontado do zero e congelado (bundle:e7569571-f138-4d65-afd4-d05bd4abb287, 655786 B de 1000000, 0 exclusoes, 0 referencias nao resolvidas). O bloqueio de 2026-08-24 (OP-174: montar-contexto.js nao congelava .p [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

### C-018 — 1 linhas

- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

### C-021 — 7 linhas

- `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:32969`:             "motivo": "montagem de agente-1: bundle congelado com 93 arquivos e 915.243 B de 1.000.000; os 3 artefatos nomeados (termometro_m2.cpp, auditoria_r_crivo.cpp, pattern_search.js) mais os candidatos a consumidor das 5 linhas que n [...]
- `research/tarefas/T-066/outbox/tabelas/saida_varredura.txt:1305`:         120| **Ação:** Criação de `topological_wheel.cpp` e `curvature_capstone.cpp`. Registrado como **Claim C-021** no REGISTRY.
- `research/tarefas/T-066/outbox/tabelas/saida_varredura.txt:1313`:    >>   120| **Ação:** Criação de `topological_wheel.cpp` e `curvature_capstone.cpp`. Registrado como **Claim C-021** no REGISTRY.
- `research/tarefas/T-066/outbox/tabelas/saida_varredura.txt:1370`:         291| **Ação:** Criação de `prime_theorems_translated.cpp` e `prime_theorems_refined.cpp` — tradução e teste computacional de teoremas famosos via dicionário C-021 + Ihara Zeta, validados em 6 Grafos de Paley ($P_{29}$–$P_{97}$).
- `research/tarefas/T-066/outbox/tabelas/saida_varredura.txt:1376`:    >>   291| **Ação:** Criação de `prime_theorems_translated.cpp` e `prime_theorems_refined.cpp` — tradução e teste computacional de teoremas famosos via dicionário C-021 + Ihara Zeta, validados em 6 Grafos de Paley ($P_{29}$–$P_{97}$).
- `research/tarefas/T-066/outbox/tabelas/saida_varredura.txt:1419`:   [legacy/labs_archive/ramsey_paley_clique/src/unificacao_3frentes.cpp:98] termo(s): C-021
- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

### C-045 — 5 linhas

- `research/tarefas/T-066/outbox/propostas.md:58`: - porque: as afirmacoes estao em legacy/brain/pesquisas/ponte_mat_cs/17_fatos.md:359 e revisao_completa.md:256, pasta de F-04, e nenhum documento de legacy/brain/pesquisas/teoria_rh/, a pasta de F-05, afirma as seis; quem seguir a fronteira [...]
- `research/tarefas/T-066/outbox/propostas.md:69`: - **recusada** 8 (C-045 e hospedada em F-05 e as duas unicas passagens que afirmam as seis equivalencias moram em F-04): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:3510`: L58 [C-045] - porque: as afirmacoes estao em legacy/brain/pesquisas/ponte_mat_cs/17_fatos.md:359 e revisao_completa.md:256, pasta de F-04, e nenhum documento de legacy/brain/pesquisas/teoria_rh/, a pasta de F-05, afirma as seis; quem seguir [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:3513`: L69 [C-045] - **recusada** 8 (C-045 e hospedada em F-05 e as duas unicas passagens que afirmam as seis equivalencias moram em F-04): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### C-050 — 12 linhas

- `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:29807`:             "motivo": "Menor conserto de RC-T-055 aplicado em outbox/resultado.md, 15 edicoes exatas, cada alvo casando uma unica vez. Achado 1 (bloqueante): secao 6.2 reclassifica o ansatz de Jacobi como falsificador IMAGINAVEL por dois mo [...]
- `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:29841`:             "motivo": "Merito julgado a favor. Os quatro achados de RC-T-055 foram aplicados na rodada 2 (executor agente-2) e conferi cada um sobre o CORPO da entrega (secoes 1-9; a secao 10 e o registro do 'Antes' e nao conta): achado 1 b [...]
- `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:32969`:             "motivo": "montagem de agente-1: bundle congelado com 93 arquivos e 915.243 B de 1.000.000; os 3 artefatos nomeados (termometro_m2.cpp, auditoria_r_crivo.cpp, pattern_search.js) mais os candidatos a consumidor das 5 linhas que n [...]
- `research/tarefas/T-066/outbox/propostas.md:38`: - porque: contado nos bytes congelados (sha256 23e2fc7e, 35.980 B) por Parte D1 de research/tarefas/T-066/outbox/codigo/varredura.js: 798 terminadores LF, ultimo byte E LF, logo nenhuma linha visivel sem terminador e wc -l nao subconta; awk [...]
- `research/tarefas/T-066/outbox/propostas.md:50`: - porque: Parte D2 de varredura.js mede bibitem BaciasCompostasCRT em draft_artigo_fase1.tex:207 e 0 ocorrencias de cite com essa chave no corpo; as 8 chaves efetivamente citadas sao CKT91, Erdos50, FGKMT18, HajduSaradha12, Iwaniec78, MSL92 [...]
- `research/tarefas/T-066/outbox/propostas.md:64`: - **recusada** 3 (REGISTRY:174 declara "Artigo 799 linhas" como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- `research/tarefas/T-066/outbox/propostas.md:67`: - **recusada** 6 (draft_artigo_fase1.tex lista o artigo de C-050 na bibliografia e nunca o cita no corpo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:3506`: L38 [C-050] - porque: contado nos bytes congelados (sha256 23e2fc7e, 35.980 B) por Parte D1 de research/tarefas/T-066/outbox/codigo/varredura.js: 798 terminadores LF, ultimo byte E LF, logo nenhuma linha visivel sem terminador e wc -l nao s [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:3508`: L50 [C-050] - porque: Parte D2 de varredura.js mede bibitem BaciasCompostasCRT em draft_artigo_fase1.tex:207 e 0 ocorrencias de cite com essa chave no corpo; as 8 chaves efetivamente citadas sao CKT91, Erdos50, FGKMT18, HajduSaradha12, Iwan [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:3511`: L64 [C-050] - **recusada** 3 (REGISTRY:174 declara "Artigo 799 linhas" como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- `research/tarefas/T-129/fontes/indice-linhas.txt:3512`: L67 [C-050] - **recusada** 6 (draft_artigo_fase1.tex lista o artigo de C-050 na bibliografia e nunca o cita no corpo): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### C-051 — 10 linhas

- `research/oportunidades/OP-177-c-043-registra-assinatura-gue-confirmada-enquanto-c-051-e-r-.md:63`: **Encerrada em 2026-08-31.** Investigado, nao consertado -- registrando honestamente por que. Confirmado hoje: auditoria_r_crivo.cpp e conexao_teorica.cpp continuam AUSENTES do repositorio inteiro (nem sequer entraram no bundle de T-008, a  [...]
- `research/oportunidades/OP-238-a-particao-6-2-5-da-secao-3-de-t-045-nao-e-recomputavel-da-p.md:58`: duas copias** (`C-051`; `C-012, m2_generic_run.cpp`; `m2_generic_run.cpp`), e por isso eles sao
- `research/tarefas/T-055/outbox/propostas.md:19`: - porque: no REGISTRY congelado (sha256 6b62cde3), C-043 diz "R_crivo = -0.034 (assinatura GUE)" com status confirmado e C-051 diz "Sigma^2(L) linear (nao log) -> nao-GUE", com R-07 retratando "Gaps seguem GUE" e citando C-051; ou os dois o [...]
- `research/tarefas/T-055/outbox/propostas.md:41`: - **recusada** 1 (C-043 registra assinatura GUE confirmada enquanto C-051 e R-07 registram nao-GUE, ambas ativas): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- `research/tarefas/T-066/outbox/tabelas/saida_varredura.txt:2698`:    >>    41| - **recusada** 1 (C-043 registra assinatura GUE confirmada enquanto C-051 e R-07 registram nao-GUE, ambas ativas): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:1387`: L63 [C-033,C-051] **Encerrada em 2026-08-31.** Investigado, nao consertado -- registrando honestamente por que. Confirmado hoje: auditoria_r_crivo.cpp e conexao_teorica.cpp continuam AUSENTES do repositorio inteiro (nem sequer entraram no b [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:1502`: L58 [C-051] duas copias** (`C-051`; `C-012, m2_generic_run.cpp`; `m2_generic_run.cpp`), e por isso eles sao
- `research/tarefas/T-129/fontes/indice-linhas.txt:3386`: L19 [C-033,C-051] - porque: no REGISTRY congelado (sha256 6b62cde3), C-043 diz "R_crivo = -0.034 (assinatura GUE)" com status confirmado e C-051 diz "Sigma^2(L) linear (nao log) -> nao-GUE", com R-07 retratando "Gaps seguem GUE" e citando C [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:3390`: L41 [C-051] - **recusada** 1 (C-043 registra assinatura GUE confirmada enquanto C-051 e R-07 registram nao-GUE, ambas ativas): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### C-063 — 1 linhas

- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

### C-066 — 1 linhas

- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

### C-076 — 14 linhas

- `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:28227`:             "motivo": "bundle montado e congelado: 44 fontes, 454.438 B de 1.000.000. Congelados o produtor (research/evidencias/omega-paley-exato.c, que OP-197 destravou) e as duas evidencias legadas que a tarefa manda medir contra (comple [...]
- `research/evidencias/brain/C-081/evidencia.md:40`: `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evi [...]
- `research/migracao/propriedade.md:58`: `pattern_search.js` de `ramsey_paley_clique/src/` (evidencia citada por `C-076`, `C-078` e
- `research/oportunidades/OP-210-o-repositorio-nao-guarda-o-estado-de-24-mai-dos-js-legados-d.md:22`: Os dois `.js` de `legacy/labs_archive/ramsey_paley_clique/src/` (`complexity_analysis.js`, `pattern_search.js`) entraram no controle de versao em `425706c` (*autocommit: 2026-08-18*) **como insercao pura** — `276 +` e `273 +`, zero linhas r [...]
- `research/tarefas/T-052/outbox/resultado.md:185`: R-NN | 24/mai/2026 (registro 21/ago/2026) | "C-081: Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)" — a AFIRMAÇÃO NUMÉRICA, e só ela; o rótulo "consistente com ω=O(log p)" da mesma célula NÃO é retratado por es [...]
- `research/tarefas/T-052/outbox/resultado.md:193`: | R-NN | "C-081: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)" — **só a afirmação numérica**. O rótulo "consistente com ω=O(log p)" da mesma célula **não** é retratado aqui: vai a **contestado** (§2, célula C-081) | 24/mai (registro 21/ago) | ** [...]
- `research/tarefas/T-055/outbox/propostas.md:42`: - **recusada** 2 (C-076 declara algoritmo O(p^1.88) "(condicional)" sem nomear a condicao, e a condicao natural foi medida falsa): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- `research/tarefas/T-066/outbox/tabelas/saida_varredura.txt:2699`:          42| - **recusada** 2 (C-076 declara algoritmo O(p^1.88) "(condicional)" sem nomear a condicao, e a condicao natural foi medida falsa): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:1493`: L22 [C-076,C-078,C-081] Os dois `.js` de `legacy/labs_archive/ramsey_paley_clique/src/` (`complexity_analysis.js`, `pattern_search.js`) entraram no controle de versao em `425706c` (*autocommit: 2026-08-18*) **como insercao pura** — `276 +`  [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:3301`: L185 [C-076,C-078,C-081] R-NN | 24/mai/2026 (registro 21/ago/2026) | "C-081: Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)" — a AFIRMAÇÃO NUMÉRICA, e só ela; o rótulo "consistente com ω=O(log p)" da mesma célu [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:3302`: L193 [C-076,C-078,C-081] | R-NN | "C-081: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)" — **só a afirmação numérica**. O rótulo "consistente com ω=O(log p)" da mesma célula **não** é retratado aqui: vai a **contestado** (§2, célula C-081) | 24/m [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:3391`: L42 [C-076] - **recusada** 2 (C-076 declara algoritmo O(p^1.88) "(condicional)" sem nomear a condicao, e a condicao natural foi medida falsa): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- `research/tarefas/T-141/fontes/registry-coluna-evidencia.txt:59`:  C-081 	 `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search [...]

### C-107 — 2 linhas

- `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json:43677`:             "motivo": "Bundle remontado do zero e congelado (bundle:e7569571-f138-4d65-afd4-d05bd4abb287, 655786 B de 1000000, 0 exclusoes, 0 referencias nao resolvidas). O bloqueio de 2026-08-24 (OP-174: montar-contexto.js nao congelava .p [...]
- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

### C-110 — 1 linhas

- `research/tarefas/T-129/fontes/indice-linhas.txt:124`: {"C-001":{"id":"C-001","artefatos":["prova_quarto_momento_2026-05-14.md"],"celula_encontrada":true},"C-002":{"id":"C-002","artefatos":[],"celula_encontrada":true},"C-003":{"id":"C-003","artefatos":[],"celula_encontrada":true},"C-004":{"id": [...]

## Candidatos por claim

### C-002

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 22a60afb27b4 | 7871 | `legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/spokebit_v8.c` | `"OFF\\["` | termo especifico (OFF\[) |
| 1 | c7e4c72e19bd | 7226 | `legacy/brain/codigo/pesquisas/_labs/lab3/verify_Ck_bound.js` | `"decorrela"` | termo especifico (decorrela) |
| 1 | f38f8b0f911a | 12227 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/dois_lados_moeda.cpp` | `"decorrela"` | termo especifico (decorrela) |
| 1 | 05d668421d13 | 15335 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/variancia_crt_rh.cpp` | `"decorrela"` | termo especifico (decorrela) |
| 1 | 9e95d255b88f | 15505 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento_decomp.cpp` | `"OFF_k"` ; `"off.?diag"` | termo especifico (OFF_k) + 2 termos |
| 1 | 74d7b1292e14 | 10764 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento_prova.cpp` | `"off.?diag"` ; `"decorrela"` | termo especifico (decorrela) + 2 termos |
| 1 | 33ed118e0596 | 14905 | `legacy/labs_archive/ramsey_paley_clique/src/prime_theorems_refined.cpp` | `"decorrela"` | termo especifico (decorrela) |
| 1 | 9cfffb065544 | 11189 | `legacy/labs_archive/ramsey_paley_clique/src/unificacao_3frentes.cpp` | `"decorrela"` | termo especifico (decorrela) |
| 2 | 52e4bd70bb76 | 16070 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frentes_novas.cpp` | `"off.?diag"` | 1 termo generico |
| 2 | fa9366a58f5a | 9374 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento.cpp` | `"off.?diag"` | 1 termo generico |
| 2 | 6a0124c79cdd | 12817 | `legacy/labs_archive/ramsey_paley_clique/src/higher_moments.cpp` | `"off.?diag"` | 1 termo generico |
| 2 | 7669f7475211 | 12200 | `legacy/labs_archive/ramsey_paley_clique/src/spectral_fingerprint.cpp` | `"off.?diag"` | 1 termo generico |

### C-003

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 90737a03e9ac | 8810 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/ck_k11_v2.cpp` | `"\\bC_k\\b"` | nome citado em pista de documento |
| 1 | a4fc57913255 | 9406 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/distribuicao_Schi.cpp` | `"\\bC_k\\b"` ; `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | termo especifico (k\s*\*\s*(Math\.|np\.|math\.)?log\(k\)) + 2 termos + nome citado em pista de documento |
| 1 | 8edc21000344 | 12658 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/gaussianidade_CLT.cpp` | `"\\bC_k\\b"` ; `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | termo especifico (k\s*\*\s*(Math\.|np\.|math\.)?log\(k\)) + 2 termos |
| 1 | 375361dd8afd | 7137 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/large_sieve_primorial.cpp` | `"\\bC_k\\b"` ; `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | termo especifico (k\s*\*\s*(Math\.|np\.|math\.)?log\(k\)) + 2 termos |
| 1 | fa9366a58f5a | 9374 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento.cpp` | `"\\bC_k\\b"` ; `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | termo especifico (k\s*\*\s*(Math\.|np\.|math\.)?log\(k\)) + 2 termos |
| 1 | ac0d813cfdc2 | 13656 | `legacy/brain/codigo/shared/verificacoes_js/investigacao_bases_primoriais.js` | `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | termo especifico (k\s*\*\s*(Math\.|np\.|math\.)?log\(k\)) |
| 1 | c391358ad772 | 6891 | `legacy/brain/codigo/shared/verificacoes_js/trajetoria_N.js` | `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | termo especifico (k\s*\*\s*(Math\.|np\.|math\.)?log\(k\)) |
| 1 | 1d96694f01d6 | 7431 | `legacy/labs_archive/ramsey_paley_clique/src/dimensional_law.js` | `"\\bR_k\\b"` ; `"\\bC_k\\b"` | 2 termos |
| 1 | be856080f4bd | 7146 | `legacy/labs_archive/ramsey_paley_clique/src/omega_decay_predict.js` | `"\\bR_k\\b"` ; `"\\bC_k\\b"` | 2 termos |
| 1 | 9cfffb065544 | 11189 | `legacy/labs_archive/ramsey_paley_clique/src/unificacao_3frentes.cpp` | `"\\bR_k\\b"` ; `"\\bC_k\\b"` | 2 termos |
| 1 | 0ce3badef80d | 10046 | `legacy/labs/crivo_tensorial_bridge/codigo/btt_cun_investigation.py` | `"\\bC_k\\b"` ; `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | termo especifico (k\s*\*\s*(Math\.|np\.|math\.)?log\(k\)) + 2 termos |
| 1 | c0a1c0e04ccd | 18628 | `legacy/labs/crivo_tensorial_bridge/codigo/btt_r3_validation.py` | `"\\bC_k\\b"` ; `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | termo especifico (k\s*\*\s*(Math\.|np\.|math\.)?log\(k\)) + 2 termos |
| 1 | 7c065dc2766e | 6569 | `legacy/labs/crivo_tensorial_bridge/pesquisa/lab/scratch/s02_tabelas.py` | `"k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"` | termo especifico (k\s*\*\s*(Math\.|np\.|math\.)?log\(k\)) |
| 2 | d2e83fba9a0c | 5829 | `legacy/artigos/figuras/gerar_figuras.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 58d7723e5c6a | 3091 | `legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/bound_nicolas_geometrico.cpp` (+1) | `"\\bR_k\\b"` | 1 termo generico |
| 2 | 340f709e1fbd | 9209 | `legacy/brain/codigo/pesquisas/_concluidas/coordenadas_primoriais/codigos/range_coeficientes.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 6ffed64caeee | 11575 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/s2_unificado.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 058a220e5182 | 7592 | `legacy/brain/codigo/pesquisas/_labs/lab3/test_Ck_arbitrary.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | dd07d1af7a4f | 8740 | `legacy/brain/codigo/pesquisas/_labs/lab3/verify_C7_C8.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | c7e4c72e19bd | 7226 | `legacy/brain/codigo/pesquisas/_labs/lab3/verify_Ck_bound.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 1a6b870d17ba | 9146 | `legacy/brain/codigo/pesquisas/_labs/lab3/verify_parseval_convolution.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 418e45afabee | 7448 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_definitivo.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 3482e09eca83 | 8361 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_eh_bound.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 046d1c58da5b | 8322 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_estendido.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 2ddca1018d3b | 7849 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_k8.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | d2dbc069e712 | 7861 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_k9.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 232aff83e04e | 11278 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/cramer_crt_deep.cpp` | `"\\bR_k\\b"` | 1 termo generico |
| 2 | 752dd07e4565 | 6381 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/large_sieve_fita.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | d39f62d3ac12 | 9333 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/large_sieve_mult.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | e8a0e6a7b567 | 16304 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/red_team_rh.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 37862e8c35db | 12450 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp` (+1) | `"\\bC_k\\b"` | 1 termo generico |
| 2 | a3f38cbbddca | 3196 | `legacy/brain/codigo/pesquisas/teoria_rh/codigo/eh_primoriais_tensorial.cpp` | `"\\bR_k\\b"` | 1 termo generico |
| 2 | 6d5d1a9c8800 | 5215 | `legacy/brain/codigo/pesquisas/teoria_rh/codigo/somas_caracteres_ck.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | f00e3dfdceb9 | 8809 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/cancelamento_cruzado.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 7076c94cfe73 | 8687 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/cancelamento_full.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 6065a55b8aaf | 8738 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/cancelamento_k89.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | e5a6511b20d1 | 5640 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/ck_estabilidade_N.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 8c9b79041d20 | 8142 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/ck_k11_tensorial.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 9e95d255b88f | 15505 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento_decomp.cpp` | `"\\bR_k\\b"` | 1 termo generico |
| 2 | 74d7b1292e14 | 10764 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento_prova.cpp` | `"\\bR_k\\b"` | 1 termo generico |
| 2 | 3cf15efb2f5b | 8683 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/vaughan_decomp.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 30f52c6cf0be | 8562 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/vaughan_hibrido.cpp` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | b945de655b7e | 1543 | `legacy/brain/codigo/shared/verificacoes_js/analise_N_primorial.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 64e8d05f4c6b | 14520 | `legacy/brain/codigo/shared/verificacoes_js/compostos_anulacao.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | c3f02543d126 | 14801 | `legacy/brain/codigo/shared/verificacoes_js/dickman_compostos_vazio.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 78a1d3a56ecf | 12603 | `legacy/brain/codigo/shared/verificacoes_js/padrao_N_desenvolvido.js` | `"\\bR_k\\b"` | 1 termo generico |
| 2 | 83e098d4310f | 14924 | `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n1_ck_vs_bits.py` (+1) | `"\\bC_k\\b"` | 1 termo generico |
| 2 | f04ffe8cb49f | 10644 | `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n5_padic.py` (+1) | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 758626eb30ca | 9850 | `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n7_triple_slope.py` (+1) | `"\\bC_k\\b"` | 1 termo generico |
| 2 | f0fc1c19ccce | 10694 | `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n9_spectral.py` (+1) | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 1316598fb34c | 14026 | `legacy/labs_archive/ramsey_paley_clique/src/av_character_sums.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 1391385917ff | 12331 | `legacy/labs_archive/ramsey_paley_clique/src/av_compilation.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | eb250eac0c6c | 21706 | `legacy/labs_archive/ramsey_paley_clique/src/av_eigenvalues.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 2183f85c253a | 11545 | `legacy/labs_archive/ramsey_paley_clique/src/av_structure.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | b99fa577f27d | 10198 | `legacy/labs_archive/ramsey_paley_clique/src/c4_corrected.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 548cf2559d94 | 12787 | `legacy/labs_archive/ramsey_paley_clique/src/clique_poly_update.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | dcad5f3164ba | 11899 | `legacy/labs_archive/ramsey_paley_clique/src/e1c_delta_by_level.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 20f15c4ef713 | 7025 | `legacy/labs_archive/ramsey_paley_clique/src/e2e_excess_multiscale.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 60686d34c2e7 | 16886 | `legacy/labs_archive/ramsey_paley_clique/src/frontier_explained.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 2095509aeb97 | 6638 | `legacy/labs_archive/ramsey_paley_clique/src/omega_cliff_analysis.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | f3583898eefb | 8932 | `legacy/labs_archive/ramsey_paley_clique/src/omega_decay_v2.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | da8698ef6155 | 8960 | `legacy/labs_archive/ramsey_paley_clique/src/omega_proof_infra.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | e70efcc4c74a | 5169 | `legacy/labs_archive/ramsey_paley_clique/src/omega_residual_verify.js` | `"\\bR_k\\b"` | 1 termo generico |
| 2 | 8de4c27f7efd | 9503 | `legacy/labs_archive/ramsey_paley_clique/src/omega_skip_analysis.js` | `"\\bR_k\\b"` | 1 termo generico |
| 2 | f7d9c97b4d4b | 8258 | `legacy/labs_archive/ramsey_paley_clique/src/s4_gauss.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | b15f0d6fa919 | 10014 | `legacy/labs/crivo_tensorial_bridge/codigo/crivo_tensorial_bridge.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | d9be25a982e6 | 7234 | `legacy/labs/curvas_elipticas_schoof/codigo/n1b_mod2_deep.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | d634b7d2acac | 15819 | `legacy/labs/curvas_elipticas_schoof/codigo/n4_multipoint.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | d8a07d00a683 | 11218 | `legacy/labs/curvas_elipticas_schoof/codigo/n4b_verify_multipoint.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 3d53a7b27145 | 9028 | `legacy/labs/curvas_elipticas_schoof/codigo/n4c_correct_invariant.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | a35891ec9c35 | 1695 | `legacy/labs/generalizacao_ruido_central/script_ruido_k_central.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | cc18c9d2d07d | 9752 | `legacy/labs/informacao_crivo_gaps/codigo/validacao_representacao_primorial.js` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | b94ee30e0ab8 | 2366 | `legacy/labs/p007_lei_parabolica_r3/codigo/24_ruido_multinomial_k.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | f1ba7cd5a963 | 11459 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp10b_cf_dna.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | f9c9e298ee29 | 14111 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp11_telescopic.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | d14924af69b8 | 13561 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp11b_system.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 76c941c254f2 | 15646 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp13_padic.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | ee3d6c36d3e4 | 10650 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp14_abel_Qp.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | d0ac5af8cfa9 | 25319 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp15_five_directions.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 785935fb7765 | 19309 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp17_wronskian_product.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 2c37672ebcc4 | 10536 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp17b_telescoping_verify.py` | `"\\bC_k\\b"` | 1 termo generico |
| 2 | 5e2d0e71e77f | 18221 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp18_sum_closed_form.py` | `"\\bC_k\\b"` | 1 termo generico |

### C-010

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 9b92cda278fc | 6293 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/conjectura_ressonador.js` (+1) | `"ressonador|resonador|resonator"` | termo especifico (ressonador|resonador|resonator) + nome citado em pista de documento |
| 1 | c1a9ce961308 | 9028 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/correcao_e_funcao_L.js` (+1) | `"ressonador|resonador|resonator"` | termo especifico (ressonador|resonador|resonator) + nome citado em pista de documento |
| 1 | 32f7ce0551a4 | 15880 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` (+1) | `"ressonador|resonador|resonator"` | termo especifico (ressonador|resonador|resonator) |
| 1 | 649a830dacec | 9754 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/ressonador_h_maior.js` (+1) | `"ressonador|resonador|resonator"` | termo especifico (ressonador|resonador|resonator) |
| 1 | 6a1ae6b91cef | 8693 | `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/lib_cm.js` | `"ressonador|resonador|resonator"` | termo especifico (ressonador|resonador|resonator) |
| 1 | cd24ecddf854 | 3479 | `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s0_diag_curvas.js` | `"ressonador|resonador|resonator"` | termo especifico (ressonador|resonador|resonator) + nome citado em pista de documento |
| 1 | 3f2174758908 | 4308 | `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s2_predicao.js` | `"ressonador|resonador|resonator"` | termo especifico (ressonador|resonador|resonator) |
| 1 | 39a3bd162b9d | 11472 | `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s3_nulo.js` | `"ressonador|resonador|resonator"` | termo especifico (ressonador|resonador|resonator) |
| 1 | 27c5cf693bdf | 2854 | `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s5_manchete.js` | `"C-010"` ; `"ressonador|resonador|resonator"` ; `"\\b1\\.80\\b"` | termo especifico (C-010 ; ressonador|resonador|resonator) + 3 termos |

### C-014

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 79e93f3dd70d | 913843 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/race_data.js` | `"15390|15\\.390|15,390"` | termo especifico (15390|15\.390|15,390) |
| 1 | 1acadadfdaa4 | 16095 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/schoof.js` | `"schoof"` | nome citado em pista de documento |
| 1 | 52cd1def8f0f | 17344 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof.js` | `"schoof"` | nome citado em pista de documento |
| 2 | 6594d95f6b51 | 718 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/bench_deep.js` (+1) | `"schoof"` | 1 termo generico |
| 2 | 0622d806e827 | 8852 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/bench_generic.cpp` (+1) | `"schoof"` | 1 termo generico |
| 2 | 9fd4501815e9 | 14389 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_run.cpp` (+1) | `"schoof"` | 1 termo generico |
| 2 | 8f4f227ddbb6 | 18370 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof.cpp` | `"schoof"` | 1 termo generico |
| 2 | d923c966c035 | 12408 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/schoof_fast.cpp` | `"schoof"` | 1 termo generico |
| 2 | 93de73a66db9 | 2013 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_generic.js` (+1) | `"schoof"` | 1 termo generico |
| 2 | c3a142c029c0 | 1872 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_resonance.js` (+1) | `"schoof"` | 1 termo generico |
| 2 | 01222b205bdb | 8935 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/m2_elliptic_grh.js` (+1) | `"schoof"` | 1 termo generico |
| 2 | 3003f8a54551 | 2738 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/sato_tate.js` (+1) | `"schoof"` | 1 termo generico |
| 2 | bff01b471d27 | 7397 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/schoof_audit.js` | `"schoof"` | 1 termo generico |
| 2 | 943f6d672f98 | 21302 | `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/schoof_256.py` (+1) | `"schoof"` | 1 termo generico |
| 2 | 3f07e4352914 | 8238 | `legacy/labs_archive/ramsey_paley_clique/src/c5_ec_bridge2.js` | `"schoof"` | 1 termo generico |
| 2 | 9ce5a228f379 | 14775 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_character.cpp` | `"schoof"` | 1 termo generico |
| 2 | a5b4593475a3 | 8265 | `legacy/labs/curvas_elipticas_schoof/codigo/elkies_kernel.py` | `"schoof"` | 1 termo generico |
| 2 | d2793452dbb5 | 3000 | `legacy/labs/curvas_elipticas_schoof/codigo/elkies_only_check.py` | `"schoof"` | 1 termo generico |
| 2 | 93ae221f8d45 | 2725 | `legacy/labs/curvas_elipticas_schoof/codigo/elkies_quick.py` | `"schoof"` | 1 termo generico |
| 2 | 3604e022f5c3 | 100574 | `legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp` | `"schoof"` | 1 termo generico |
| 2 | 1a39d2ca1196 | 9922 | `legacy/labs/curvas_elipticas_schoof/codigo/quick_schoof_test.cpp` | `"schoof"` | 1 termo generico |
| 2 | f5532450dd02 | 7488 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_audit.js` | `"schoof"` | 1 termo generico |
| 2 | f0dc7e9855a1 | 20260 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_bigint.py` | `"schoof"` | 1 termo generico |
| 2 | 758b2ec8ee7b | 14176 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_crossover.cpp` | `"schoof"` | 1 termo generico |
| 2 | b1803c2828d7 | 13117 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_fast.cpp` | `"schoof"` | 1 termo generico |
| 2 | b36eb76993b5 | 23259 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_flint.cpp` | `"schoof"` | 1 termo generico |
| 2 | a8be828f2675 | 18597 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_gmp.cpp` | `"schoof"` | 1 termo generico |
| 2 | b97e65941f85 | 31927 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea_v2.cpp` | `"schoof"` | 1 termo generico |
| 2 | 953a57a9bdd3 | 39980 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea_v3.cpp` | `"schoof"` | 1 termo generico |
| 2 | 6ffe7967423b | 30854 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea.cpp` | `"schoof"` | 1 termo generico |
| 2 | 43b8d7469509 | 19156 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_validate.cpp` | `"schoof"` | 1 termo generico |
| 2 | b3b46a46b287 | 3978 | `legacy/labs/curvas_elipticas_schoof/codigo/test_elkies.py` | `"schoof"` | 1 termo generico |
| 2 | c0104f2358b5 | 11182 | `legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v10.cpp` | `"schoof"` | 1 termo generico |
| 2 | fced04943475 | 10078 | `legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp` | `"schoof"` | 1 termo generico |
| 2 | a2de07854229 | 16564 | `legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE.cpp` | `"schoof"` | 1 termo generico |
| 2 | fff9232ff71b | 6079 | `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s1_ap_cm.js` | `"schoof"` | 1 termo generico |
| 2 | 15a831aecf7f | 5177 | `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s4_generica.js` | `"schoof"` | 1 termo generico |
| 2 | a95d62b123ce | 36154 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp3_division_polys.py` | `"schoof"` | 1 termo generico |

### C-016

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 79e93f3dd70d | 913843 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/race_data.js` | `"14351|14\\.351|14,351"` | termo especifico (14351|14\.351|14,351) |
| 2 | 2584c15075a2 | 3403 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/analise_turbulencia_cm.js` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | 9f938649fcd5 | 7887 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/calibracao_v2.js` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | 7910d43ee5db | 7021 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/decodificador_sextuplo.js` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | 13cd9b70452d | 13159 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | 37862e8c35db | 12450 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | f15d27d45bad | 11439 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v3.cpp` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | 7f3d13b21bc5 | 13510 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | 44da368c1b31 | 13023 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | fe9b0631507f | 10564 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_eisenstein_v2.js` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | 3f369791bfcb | 10325 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_eisenstein.js` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | 98ff0dbe2994 | 13206 | `legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/cm_engine.cpp` (+2) | `"cornacchia"` | 1 termo generico |
| 2 | d7b0e438bb86 | 18885 | `legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/funcao_L_v2.cpp` (+1) | `"cornacchia"` | 1 termo generico |
| 2 | 5328d06f69f8 | 18063 | `legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/zeros_LE_v11.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | 9ce5a228f379 | 14775 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_character.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | fe89659fc002 | 5490 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_diagnose.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | 031db3c59f21 | 12432 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_final.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | 01de4899d735 | 7738 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_jacobi.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | a5b4593475a3 | 8265 | `legacy/labs/curvas_elipticas_schoof/codigo/elkies_kernel.py` | `"cornacchia"` | 1 termo generico |
| 2 | 93ae221f8d45 | 2725 | `legacy/labs/curvas_elipticas_schoof/codigo/elkies_quick.py` | `"cornacchia"` | 1 termo generico |
| 2 | 58f7f3a011a2 | 9287 | `legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale10.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | f0dc7e9855a1 | 20260 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_bigint.py` | `"cornacchia"` | 1 termo generico |
| 2 | b97e65941f85 | 31927 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea_v2.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | 953a57a9bdd3 | 39980 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea_v3.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | 6ffe7967423b | 30854 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | f35a2ea9ba56 | 18024 | `legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v11.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | 84e1c8172f82 | 20615 | `legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v12.cpp` | `"cornacchia"` | 1 termo generico |
| 2 | 39a3bd162b9d | 11472 | `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s3_nulo.js` | `"cornacchia"` | 1 termo generico |
| 2 | 6975c543dc93 | 5754 | `legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_expansao_ortogonal_sumVA.py` | `"cornacchia"` | 1 termo generico |
| 2 | af6c3da1738d | 6594 | `legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_momento_cubico_global_VA.py` | `"cornacchia"` | 1 termo generico |
| 2 | c34e2dbeb32b | 4398 | `legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_Qp_superficie_legendre.py` | `"cornacchia"` | 1 termo generico |
| 2 | 192b6840d897 | 5451 | `legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_reducao_torica_sumVA.py` | `"cornacchia"` | 1 termo generico |

### C-018

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | d7b0e438bb86 | 18885 | `legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/funcao_L_v2.cpp` (+1) | `"sato.?tate"` ; `"arcsin|asin\\(|arco.?seno|semicirc"` | termo especifico (arcsin|asin\(|arco.?seno|semicirc) + 2 termos |
| 1 | d26e69886d8c | 9437 | `legacy/labs_archive/ramsey_paley_clique/src/c5_ec_bridge.js` | `"sato.?tate"` ; `"arcsin|asin\\(|arco.?seno|semicirc"` | termo especifico (arcsin|asin\(|arco.?seno|semicirc) + 2 termos |
| 2 | d453d1bd7736 | 14980 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/funcao_L.cpp` (+1) | `"sato.?tate"` | 1 termo generico |
| 2 | 3003f8a54551 | 2738 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/sato_tate.js` (+1) | `"sato.?tate"` | 1 termo generico |
| 2 | 3604e022f5c3 | 100574 | `legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp` | `"sato.?tate"` | 1 termo generico |
| 2 | 52cd1def8f0f | 17344 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof.js` | `"sato.?tate"` | 1 termo generico |
| 2 | b07a3b3e8b1b | 10426 | `legacy/labs/curvas_elipticas_schoof/codigo/synthetic_st_control.cpp` | `"sato.?tate"` | 1 termo generico |
| 2 | 03e2bfb3071d | 24498 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py` | `"sato.?tate"` | 1 termo generico |
| 2 | 97bed2a2cc36 | 558 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/find_2396.py` | `"sato.?tate"` | 1 termo generico |
| 2 | f68407a1aace | 3773 | `legacy/labs/sato_tate_vertical_cliques/validacoes/extrair_carlitz_scan_pages.py` | `"sato.?tate"` | 1 termo generico |
| 2 | 0c34ce82b3b9 | 6286 | `legacy/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp` | `"sato.?tate"` | 1 termo generico |
| 2 | fb53bbb71109 | 6571 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/convolutions_W3.py` | `"sato.?tate"` | 1 termo generico |
| 2 | eb3a2ad67a40 | 6621 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_terms_only_W3.py` | `"sato.?tate"` | 1 termo generico |
| 2 | fda941e3e70f | 6236 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_15feat.py` | `"sato.?tate"` | 1 termo generico |
| 2 | 3b57c32f9068 | 6169 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_7feat.py` | `"sato.?tate"` | 1 termo generico |
| 2 | b7f0b723b9f2 | 4964 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_a1_only.py` | `"sato.?tate"` | 1 termo generico |
| 2 | 13559ddca3c9 | 6691 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_stepwise.py` | `"sato.?tate"` | 1 termo generico |
| 2 | 1c467909166d | 6216 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_W3.py` | `"sato.?tate"` | 1 termo generico |
| 2 | 083b666a94eb | 2512 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/extend_genus2_dataset.py` | `"sato.?tate"` | 1 termo generico |
| 2 | 1aa51c7a9c8d | 7014 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/klingen_eisenstein_sieve.py` | `"sato.?tate"` | 1 termo generico |
| 2 | c2c9d4ada9de | 4084 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/local_restrictions_verifier.py` | `"sato.?tate"` | 1 termo generico |
| 2 | 8828906e6130 | 7499 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/nonlinear_moments_sieve.py` | `"sato.?tate"` | 1 termo generico |
| 2 | d6029ce3df19 | 7762 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/stepwise_W3.py` | `"sato.?tate"` | 1 termo generico |

### C-021

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 082fb55fcf36 | 4092 | `legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/curvature_capstone.cpp` (+1) | `"curvatur"` | nome citado em pista de documento |
| 1 | 2576cd5e32e5 | 10233 | `legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/ihara_zeta_pnt.cpp` (+1) | `"ihara"` | termo especifico (ihara) |
| 1 | 7aefdbc38fe9 | 7750 | `legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/topological_wheel.cpp` (+1) | (nenhum) | nome citado em pista de documento |
| 1 | a6dd573c759a | 18576 | `legacy/brain/codigo/shared/verificacoes_js/arvore_primorial_grafos.js` | `"ihara"` | termo especifico (ihara) |
| 1 | 62337c77ce12 | 16671 | `legacy/labs_archive/ramsey_paley_clique/src/algebraic_representations.cpp` | `"ihara"` | termo especifico (ihara) |
| 1 | d26e69886d8c | 9437 | `legacy/labs_archive/ramsey_paley_clique/src/c5_ec_bridge.js` | `"ihara"` | termo especifico (ihara) |
| 1 | b454c4f7af49 | 10347 | `legacy/labs_archive/ramsey_paley_clique/src/lovasz_theta_frontier.cpp` | `"C-021"` | termo especifico (C-021) |
| 1 | 33ed118e0596 | 14905 | `legacy/labs_archive/ramsey_paley_clique/src/prime_theorems_refined.cpp` | `"ihara"` | termo especifico (ihara) + nome citado em pista de documento |
| 1 | ed35e287f936 | 13378 | `legacy/labs_archive/ramsey_paley_clique/src/prime_theorems_translated.cpp` | `"C-021"` ; `"ihara"` | termo especifico (C-021 ; ihara) + 2 termos + nome citado em pista de documento |
| 1 | 046c2001bae9 | 19016 | `legacy/labs_archive/ramsey_paley_clique/src/reverse_translation.cpp` | `"C-021"` ; `"curvatur"` | termo especifico (C-021) + 2 termos |
| 1 | 7669f7475211 | 12200 | `legacy/labs_archive/ramsey_paley_clique/src/spectral_fingerprint.cpp` | `"ihara"` | termo especifico (ihara) |
| 1 | 9cfffb065544 | 11189 | `legacy/labs_archive/ramsey_paley_clique/src/unificacao_3frentes.cpp` | `"C-021"` ; `"curvatur"` | termo especifico (C-021) + 2 termos |
| 2 | fbe6c6fc0918 | 3892 | `legacy/labs_archive/ramsey_paley_clique/src/ramsey_5_5_oraculo.cpp` | `"curvatur"` | 1 termo generico |
| 2 | 9b577df16909 | 7368 | `legacy/labs_archive/ramsey_paley_clique/src/ramsey_generator_cayley_blocks.cpp` | `"curvatur"` | 1 termo generico |
| 2 | 785935fb7765 | 19309 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp17_wronskian_product.py` | `"curvatur"` | 1 termo generico |

### C-045

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 2 | f25ede074671 | 5046 | `legacy/artigos/10_rh_primorial_obstructions/experiments/exp03_spectral_residual.js` | `"nicolas"` | 1 termo generico |
| 2 | a24e56dd115b | 2657 | `legacy/artigos/10_rh_primorial_obstructions/experiments/exp05_coef2_decomposicao.js` | `"nicolas"` | 1 termo generico |
| 2 | fd38807cf6b2 | 4118 | `legacy/artigos/10_rh_primorial_obstructions/experiments/nicolas_margin.js` | `"nicolas"` | 1 termo generico |
| 2 | 58d7723e5c6a | 3091 | `legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/bound_nicolas_geometrico.cpp` (+1) | `"nicolas"` | 1 termo generico |
| 2 | 49ea8e1d5f17 | 3149 | `legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/nicolas_1e9_stream.cpp` (+1) | `"nicolas"` | 1 termo generico |
| 2 | 5527739a023f | 4354 | `legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/rosser_schoenfeld_bound.cpp` (+1) | `"nicolas"` | 1 termo generico |
| 2 | 5e821a15c0a1 | 3031 | `legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/validacao_nicolas_cruzada.cpp` (+1) | `"nicolas"` | 1 termo generico |
| 2 | 1b17e6532a22 | 8299 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/controles_finais.cpp` | `"robin"` | 1 termo generico |
| 2 | 90106d2f0504 | 8771 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frente_a_nicolas.cpp` | `"nicolas"` | 1 termo generico |
| 2 | 52e4bd70bb76 | 16070 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frentes_novas.cpp` | `"robin"` | 1 termo generico |
| 2 | 92ef5086c0e6 | 11302 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_stream.cpp` | `"nicolas"` | 1 termo generico |
| 2 | 2e41675f74d5 | 14151 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh.cpp` | `"nicolas"` | 1 termo generico |
| 2 | a824063f9642 | 16128 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/validacao_forte_rh.cpp` | `"nicolas"` | 1 termo generico |
| 2 | 7bdf6e7195cd | 17156 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/validacao_v2.cpp` | `"nicolas"` | 1 termo generico |
| 2 | 16b395d10d35 | 19071 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/validador_massivo.cpp` | `"robin"` | 1 termo generico |
| 2 | 3003f8a54551 | 2738 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/sato_tate.js` (+1) | `"robin"` | 1 termo generico |

### C-050

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 2 | 6902cb9e3788 | 8249 | `legacy/brain/codigo/dashboard/app.js` | `"poisson"` | 1 termo generico |
| 2 | d6e4027a08b7 | 8212 | `legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_sombras_periodicas_classes_v1.py` | `"bacia|basin"` | 1 termo generico |
| 2 | ea6a6f46ca4d | 10651 | `legacy/brain/codigo/pesquisas/_concluidas/coordenadas_primoriais/codigos/c11_danca_hiperplanos.js` | `"poisson"` | 1 termo generico |
| 2 | 33952708be96 | 8014 | `legacy/brain/codigo/pesquisas/_concluidas/dominios_primoriais_amplos/codigos/validar_sintese_explicacao_residual_restante.py` | `"bacia|basin"` | 1 termo generico |
| 2 | 73615a2a9ead | 16310 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/f4f7_multiplicativo_mesoscala.cpp` | `"poisson"` | 1 termo generico |
| 2 | 009765158d27 | 10252 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/f7_controle_curtose.cpp` | `"poisson"` | 1 termo generico |
| 2 | 282056c9c902 | 6790 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/mesoscala.cpp` | `"poisson"` | 1 termo generico |
| 2 | 716cf842aede | 15050 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/provas_hiperplanos.cpp` | `"poisson"` | 1 termo generico |
| 2 | f99f72940d50 | 11174 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/s2_hiperplanos.cpp` | `"poisson"` | 1 termo generico |
| 2 | c69af7c70afe | 12120 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/teste_gue_wigner.cpp` | `"poisson"` | 1 termo generico |
| 2 | af9ba4500120 | 10500 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/teste_hardy_littlewood.cpp` | `"poisson"` | 1 termo generico |
| 2 | 3229ae1eba32 | 14210 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/teste_number_variance.cpp` | `"poisson"` | 1 termo generico |
| 2 | bd690471253e | 11480 | `legacy/brain/codigo/pesquisas/_concluidas/relacao_quadrado_primo/codigos/p14_ponte_crt_quadrado.py` | `"bacia|basin"` | 1 termo generico |
| 2 | 9aeb5827a733 | 14716 | `legacy/brain/codigo/pesquisas/_labs/lab3/formula_selberg_trace.js` | `"poisson"` | 1 termo generico |
| 2 | 5e4d42ed91b2 | 4946 | `legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py` | `"bacia|basin"` | 1 termo generico |
| 2 | 232aff83e04e | 11278 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/cramer_crt_deep.cpp` | `"bacia|basin"` | 1 termo generico |
| 2 | 4f6588560c03 | 9215 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/cramer_crt.cpp` | `"bacia|basin"` | 1 termo generico |
| 2 | a291a9d58b91 | 11203 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/debruijn_newman.cpp` | `"poisson"` | 1 termo generico |
| 2 | f38f8b0f911a | 12227 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/dois_lados_moeda.cpp` | `"poisson"` | 1 termo generico |
| 2 | 91e1233ea114 | 7295 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/e1_rcrivo_hiperplano.cpp` | `"poisson"` | 1 termo generico |
| 2 | 7e5a67315695 | 11483 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/e3_unificacao.cpp` | `"poisson"` | 1 termo generico |
| 2 | 168b092f1e85 | 13463 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/fita_comparacao.cpp` | `"poisson"` | 1 termo generico |
| 2 | 21515a2ba5aa | 7406 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/hcrit_scaling.cpp` | `"poisson"` | 1 termo generico |
| 2 | b27342def2e2 | 13900 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/porque_2310.cpp` | `"poisson"` | 1 termo generico |
| 2 | 60c1360a3258 | 8864 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/r_crivo_teorico.cpp` | `"poisson"` | 1 termo generico |
| 2 | ac55f42b8146 | 11642 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/revisao_critica.cpp` | `"poisson"` | 1 termo generico |
| 2 | 439fbf7514a4 | 8682 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/teste_roda_vs_correlacao.cpp` | `"poisson"` | 1 termo generico |
| 2 | 05d668421d13 | 15335 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/variancia_crt_rh.cpp` | `"poisson"` | 1 termo generico |
| 2 | 2584c15075a2 | 3403 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/analise_turbulencia_cm.js` (+1) | `"bacia|basin"` | 1 termo generico |
| 2 | 508c9e2cf708 | 3804 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/bitcoin_curve_primorial.js` (+1) | `"bacia|basin"` | 1 termo generico |
| 2 | 7910d43ee5db | 7021 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/decodificador_sextuplo.js` (+1) | `"bacia|basin"` | 1 termo generico |
| 2 | a12504aa1a46 | 3346 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/gerador_ap.js` (+1) | `"bacia|basin"` | 1 termo generico |
| 2 | 93de73a66db9 | 2013 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_generic.js` (+1) | `"bacia|basin"` | 1 termo generico |
| 2 | c3a142c029c0 | 1872 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_resonance.js` (+1) | `"bacia|basin"` | 1 termo generico |
| 2 | 929d0fd048b6 | 11378 | `legacy/brain/codigo/shared/algoritmos/em_validacao_3/verificacao_experimental_expandida.js` | `"poisson"` | 1 termo generico |
| 2 | b1fbbfbb0492 | 13949 | `legacy/brain/codigo/shared/algoritmos/em_validacao_3/verificacao_gue_primos.js` | `"poisson"` | 1 termo generico |
| 2 | 6ec0f2495b7a | 21606 | `legacy/labs/informacao_crivo_gaps/pesquisa/lab/scratch/b002_hazard_runner.js` | `"poisson"` | 1 termo generico |

### C-051

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | e21762972073 | 18517 | `legacy/brain/codigo/pesquisas/_concluidas/coordenadas_primoriais/codigos/c6_predicao_probabilistica.js` | `"sigma.?2|Σ²|number.?variance"` | termo especifico (sigma.?2|Σ²|number.?variance) |
| 1 | c69af7c70afe | 12120 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/teste_gue_wigner.cpp` | `"sigma.?2|Σ²|number.?variance"` ; `"\\bGUE\\b"` | termo especifico (sigma.?2|Σ²|number.?variance) + 2 termos |
| 1 | 3229ae1eba32 | 14210 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/teste_number_variance.cpp` | `"sigma.?2|Σ²|number.?variance"` ; `"\\bGUE\\b"` | termo especifico (sigma.?2|Σ²|number.?variance) + 2 termos |
| 1 | 08237e4c0707 | 12262 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/zeros_s2_modulacao.cpp` | `"sigma.?2|Σ²|number.?variance"` | termo especifico (sigma.?2|Σ²|number.?variance) |
| 1 | 71c012ff010b | 10847 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/zeros_s2_v2.cpp` | `"sigma.?2|Σ²|number.?variance"` | termo especifico (sigma.?2|Σ²|number.?variance) |
| 1 | 9aeb5827a733 | 14716 | `legacy/brain/codigo/pesquisas/_labs/lab3/formula_selberg_trace.js` | `"sigma.?2|Σ²|number.?variance"` ; `"\\bGUE\\b"` | termo especifico (sigma.?2|Σ²|number.?variance) + 2 termos |
| 1 | 7a45344d4b44 | 11327 | `legacy/brain/codigo/pesquisas/_labs/lab3/via_a_prova_computacional.js` | `"sigma.?2|Σ²|number.?variance"` | termo especifico (sigma.?2|Σ²|number.?variance) |
| 1 | a291a9d58b91 | 11203 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/debruijn_newman.cpp` | `"sigma.?2|Σ²|number.?variance"` ; `"\\bGUE\\b"` | termo especifico (sigma.?2|Σ²|number.?variance) + 2 termos |
| 1 | a4fc57913255 | 9406 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/distribuicao_Schi.cpp` | `"sigma.?2|Σ²|number.?variance"` | termo especifico (sigma.?2|Σ²|number.?variance) |
| 1 | 8edc21000344 | 12658 | `legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/gaussianidade_CLT.cpp` | `"sigma.?2|Σ²|number.?variance"` | termo especifico (sigma.?2|Σ²|number.?variance) |
| 1 | 929d0fd048b6 | 11378 | `legacy/brain/codigo/shared/algoritmos/em_validacao_3/verificacao_experimental_expandida.js` | `"sigma.?2|Σ²|number.?variance"` ; `"\\bGUE\\b"` | termo especifico (sigma.?2|Σ²|number.?variance) + 2 termos |
| 1 | b1fbbfbb0492 | 13949 | `legacy/brain/codigo/shared/algoritmos/em_validacao_3/verificacao_gue_primos.js` | `"sigma.?2|Σ²|number.?variance"` ; `"\\bGUE\\b"` | termo especifico (sigma.?2|Σ²|number.?variance) + 2 termos |
| 1 | 3604e022f5c3 | 100574 | `legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp` | `"sigma.?2|Σ²|number.?variance"` | termo especifico (sigma.?2|Σ²|number.?variance) |
| 1 | 6a9c33e62f2c | 74591 | `legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/scratch/B009-alvo-convergido.js` | `"sigma.?2|Σ²|number.?variance"` | termo especifico (sigma.?2|Σ²|number.?variance) |
| 2 | 6902cb9e3788 | 8249 | `legacy/brain/codigo/dashboard/app.js` | `"\\bGUE\\b"` | 1 termo generico |
| 2 | 282056c9c902 | 6790 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/mesoscala.cpp` | `"\\bGUE\\b"` | 1 termo generico |
| 2 | f10827c25e12 | 17140 | `legacy/brain/codigo/pesquisas/_labs/lab3/fronteiras_conjecturas.js` | `"\\bGUE\\b"` | 1 termo generico |
| 2 | 60c1360a3258 | 8864 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/r_crivo_teorico.cpp` | `"\\bGUE\\b"` | 1 termo generico |

### C-063

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | d14924af69b8 | 13561 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp11b_system.py` | `"secp256k1"` ; `"barreira|barrier"` | 2 termos |
| 1 | 76c941c254f2 | 15646 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp13_padic.py` | `"secp256k1"` ; `"barreira|barrier"` | 2 termos |
| 1 | 785935fb7765 | 19309 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp17_wronskian_product.py` | `"secp256k1"` ; `"barreira|barrier"` | 2 termos |
| 1 | 2fc57d1e8d91 | 10857 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp6_inversion_semaev.py` | `"secp256k1"` ; `"barreira|barrier"` | 2 termos |
| 1 | 687f29e63b43 | 10007 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp9_smoothness_index.py` | `"secp256k1"` ; `"barreira|barrier"` | 2 termos |
| 2 | 722565c3ade3 | 6243 | `legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py` | `"barreira|barrier"` | 1 termo generico |
| 2 | 2287111f6d4f | 18157 | `legacy/brain/codigo/pesquisas/_labs/codigos/v30_kangaroo_cuda_batch_inv.cu` | `"secp256k1"` | 1 termo generico |
| 2 | 5f25e473a5a3 | 15978 | `legacy/brain/codigo/pesquisas/_labs/codigos/v30_kangaroo_cuda.cu` | `"secp256k1"` | 1 termo generico |
| 2 | 9ecadf7c9f71 | 12402 | `legacy/brain/codigo/pesquisas/_labs/codigos/v47_algebraic_elevation.cu` | `"secp256k1"` | 1 termo generico |
| 2 | e2e3dd4e8abc | 16157 | `legacy/brain/codigo/pesquisas/_labs/codigos/v49_tensor_bsgs_hash.cu` | `"secp256k1"` | 1 termo generico |
| 2 | 80e1f3c99b02 | 9688 | `legacy/brain/codigo/pesquisas/_labs/lab3/ec_audit_cpu.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 734058963bdf | 6475 | `legacy/brain/codigo/pesquisas/_labs/lab3/mmul_audit.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 39499dc764f5 | 8328 | `legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/spectral_oracle.cpp` (+1) | `"barreira|barrier"` | 1 termo generico |
| 2 | 2584c15075a2 | 3403 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/analise_turbulencia_cm.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 508c9e2cf708 | 3804 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/bitcoin_curve_primorial.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 3d209b324328 | 8827 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/calibracao_carater_cubico.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 872f7de933f3 | 8217 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v8.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 7a97149a3519 | 8818 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v9.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | c1a9ce961308 | 9028 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/correcao_e_funcao_L.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 7910d43ee5db | 7021 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/decodificador_sextuplo.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | c2ae5e3c75b0 | 6246 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/diag_cubico.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 606e01cdf8f7 | 7520 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/engrenagem_spoke.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | d453d1bd7736 | 14980 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/funcao_L.cpp` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 7737db46e578 | 9393 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/investigacao_A_diferente.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 5747cab39d82 | 12713 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 7f3d13b21bc5 | 13510 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | fe9b0631507f | 10564 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_eisenstein_v2.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 3f369791bfcb | 10325 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_eisenstein.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 199f733e64f2 | 12868 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/zeros_L.cpp` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 37dff164a8be | 8626 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 3003f8a54551 | 2738 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/sato_tate.js` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 1acadadfdaa4 | 16095 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/schoof.js` | `"secp256k1"` | 1 termo generico |
| 2 | b6261a453b19 | 22431 | `legacy/brain/codigo/shared/verificacoes_js/analise_profunda_nivel3.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | a6dd573c759a | 18576 | `legacy/brain/codigo/shared/verificacoes_js/arvore_primorial_grafos.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | 64e8d05f4c6b | 14520 | `legacy/brain/codigo/shared/verificacoes_js/compostos_anulacao.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | 9db14135902f | 14300 | `legacy/brain/codigo/shared/verificacoes_js/exploracao_formula_analitica.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | 25e686ef27b9 | 18197 | `legacy/brain/codigo/shared/verificacoes_js/fronteira_impossivel.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | f92a9c84ade5 | 12968 | `legacy/brain/codigo/shared/verificacoes_js/hibrido_heranca_bitmap.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | 05279ab4a033 | 10207 | `legacy/brain/codigo/shared/verificacoes_js/legendre_meissel_primorial.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | 98ff0dbe2994 | 13206 | `legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/cm_engine.cpp` (+2) | `"secp256k1"` | 1 termo generico |
| 2 | d7b0e438bb86 | 18885 | `legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/funcao_L_v2.cpp` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 5328d06f69f8 | 18063 | `legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/zeros_LE_v11.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 83e098d4310f | 14924 | `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n1_ck_vs_bits.py` (+1) | `"barreira|barrier"` | 1 termo generico |
| 2 | 63a7eb94b5a3 | 2507 | `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n6_prime_structure.py` (+1) | `"secp256k1"` | 1 termo generico |
| 2 | 3d1a218e5fe0 | 32749 | `legacy/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_kangaroo_glv.cu` (+2) | `"secp256k1"` | 1 termo generico |
| 2 | 1ab88cebb6d8 | 4948 | `legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/decompress_pubkey.cu` | `"secp256k1"` | 1 termo generico |
| 2 | 114236062478 | 16304 | `legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v56_test_puzzle66_honest.cu` | `"secp256k1"` | 1 termo generico |
| 2 | 55667ea58ce2 | 21630 | `legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v57_distributed_kangaroo.cu` | `"secp256k1"` | 1 termo generico |
| 2 | 082047459f0b | 37589 | `legacy/engenharia/bitcoin_puzzle/v59_hybrid/codigo/v59_kangaroo_hybrid_beta.cu` | `"secp256k1"` | 1 termo generico |
| 2 | a391045e1376 | 14612 | `legacy/engenharia/index_calculus_gpu/codigo/exp01_crossover_analysis.py` | `"secp256k1"` | 1 termo generico |
| 2 | 990cfe9a461f | 10500 | `legacy/engenharia/index_calculus_gpu/codigo/exp02_glv_2d_kangaroo.py` | `"secp256k1"` | 1 termo generico |
| 2 | 58d7d541e016 | 8634 | `legacy/labs_archive/caminho_B/codigo/analise_oraculo.cu` | `"secp256k1"` | 1 termo generico |
| 2 | 7fd26555325b | 14384 | `legacy/labs_archive/ramsey_paley_clique/src/e1_overlap_measurement.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | 31500b42a4b2 | 7745 | `legacy/labs_archive/ramsey_paley_clique/src/e1b_overlap_refined.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | 04f66a391291 | 6169 | `legacy/labs_archive/ramsey_paley_clique/src/e1f_corrected_pz.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | b454c4f7af49 | 10347 | `legacy/labs_archive/ramsey_paley_clique/src/lovasz_theta_frontier.cpp` | `"barreira|barrier"` | 1 termo generico |
| 2 | 9ce5a228f379 | 14775 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_character.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | fe89659fc002 | 5490 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_diagnose.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 031db3c59f21 | 12432 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_final.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | a5b4593475a3 | 8265 | `legacy/labs/curvas_elipticas_schoof/codigo/elkies_kernel.py` | `"secp256k1"` | 1 termo generico |
| 2 | d2793452dbb5 | 3000 | `legacy/labs/curvas_elipticas_schoof/codigo/elkies_only_check.py` | `"secp256k1"` | 1 termo generico |
| 2 | 93ae221f8d45 | 2725 | `legacy/labs/curvas_elipticas_schoof/codigo/elkies_quick.py` | `"secp256k1"` | 1 termo generico |
| 2 | 58f7f3a011a2 | 9287 | `legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale10.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 3604e022f5c3 | 100574 | `legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | f0dc7e9855a1 | 20260 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_bigint.py` | `"secp256k1"` | 1 termo generico |
| 2 | 758b2ec8ee7b | 14176 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_crossover.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | b1803c2828d7 | 13117 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_fast.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | a8be828f2675 | 18597 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_gmp.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | b97e65941f85 | 31927 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea_v2.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 953a57a9bdd3 | 39980 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea_v3.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 6ffe7967423b | 30854 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 43b8d7469509 | 19156 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof_validate.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 52cd1def8f0f | 17344 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof.js` | `"secp256k1"` | 1 termo generico |
| 2 | b3b46a46b287 | 3978 | `legacy/labs/curvas_elipticas_schoof/codigo/test_elkies.py` | `"secp256k1"` | 1 termo generico |
| 2 | 7aafd34c7457 | 3326 | `legacy/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js` | `"secp256k1"` | 1 termo generico |
| 2 | f35a2ea9ba56 | 18024 | `legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v11.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 84e1c8172f82 | 20615 | `legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v12.cpp` | `"secp256k1"` | 1 termo generico |
| 2 | 68c3d925002d | 28096 | `legacy/labs/informacao_crivo_gaps/pesquisa/lab/scratch/b004_e7_prime_vs_p2.js` | `"barreira|barrier"` | 1 termo generico |
| 2 | 7a8c0722a1e5 | 18614 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp1_small_orbits.py` | `"secp256k1"` | 1 termo generico |
| 2 | 879955a8ae1f | 13234 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp12_formal_group.py` | `"secp256k1"` | 1 termo generico |
| 2 | ee3d6c36d3e4 | 10650 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp14_abel_Qp.py` | `"barreira|barrier"` | 1 termo generico |
| 2 | d0ac5af8cfa9 | 25319 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp15_five_directions.py` | `"secp256k1"` | 1 termo generico |
| 2 | ed746c5159b1 | 21019 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp16_mod3_deep.py` | `"secp256k1"` | 1 termo generico |
| 2 | 2c37672ebcc4 | 10536 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp17b_telescoping_verify.py` | `"secp256k1"` | 1 termo generico |
| 2 | 5e2d0e71e77f | 18221 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp18_sum_closed_form.py` | `"secp256k1"` | 1 termo generico |
| 2 | 143bd710121c | 11221 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp18b_final_analysis.py` | `"barreira|barrier"` | 1 termo generico |
| 2 | f82e35ccad4d | 18880 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp19_alternative_paths.py` | `"secp256k1"` | 1 termo generico |
| 2 | a95d62b123ce | 36154 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp3_division_polys.py` | `"secp256k1"` | 1 termo generico |
| 2 | f4235c66ff04 | 8016 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp7_secp256k1_structure.py` | `"secp256k1"` | 1 termo generico |
| 2 | 5d0b5098885c | 13152 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp8_primorial_wheel.py` | `"secp256k1"` | 1 termo generico |

### C-066

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 5fc535ac6d2e | 17691 | `legacy/brain/codigo/pesquisas/_labs/codigos/v45_kangaroo_ultimate_135.cu` | `"kangaroo"` ; `"batch.?inv"` | 2 termos |
| 1 | c3c890236798 | 17640 | `legacy/brain/codigo/pesquisas/_labs/codigos/v45_kangaroo_ultimate_66.cu` | `"kangaroo"` ; `"batch.?inv"` | 2 termos |
| 1 | 3d1a218e5fe0 | 32749 | `legacy/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_kangaroo_glv.cu` (+2) | `"\\bv58\\b"` ; `"\\bGLV\\b"` ; `"kangaroo"` | termo especifico (\bv58\b) + 3 termos |
| 1 | 082047459f0b | 37589 | `legacy/engenharia/bitcoin_puzzle/v59_hybrid/codigo/v59_kangaroo_hybrid_beta.cu` | `"\\bv58\\b"` ; `"\\bGLV\\b"` ; `"kangaroo"` | termo especifico (\bv58\b) + 3 termos |
| 1 | a391045e1376 | 14612 | `legacy/engenharia/index_calculus_gpu/codigo/exp01_crossover_analysis.py` | `"\\bv58\\b"` ; `"\\bGLV\\b"` ; `"kangaroo"` | termo especifico (\bv58\b) + 3 termos |
| 1 | 990cfe9a461f | 10500 | `legacy/engenharia/index_calculus_gpu/codigo/exp02_glv_2d_kangaroo.py` | `"\\bv58\\b"` ; `"\\bGLV\\b"` ; `"kangaroo"` | termo especifico (\bv58\b) + 3 termos |
| 2 | 2287111f6d4f | 18157 | `legacy/brain/codigo/pesquisas/_labs/codigos/v30_kangaroo_cuda_batch_inv.cu` | `"kangaroo"` | 1 termo generico |
| 2 | 5f25e473a5a3 | 15978 | `legacy/brain/codigo/pesquisas/_labs/codigos/v30_kangaroo_cuda.cu` | `"kangaroo"` | 1 termo generico |
| 2 | a1d65e9bd754 | 13241 | `legacy/brain/codigo/pesquisas/_labs/codigos/v31_bsgs_cuda.cu` | `"batch.?inv"` | 1 termo generico |
| 2 | 7720acc8877f | 10912 | `legacy/brain/codigo/pesquisas/_labs/codigos/v44_kangaroo_spokebit_135.cu` | `"kangaroo"` | 1 termo generico |
| 2 | f1e91836a518 | 3065 | `legacy/brain/codigo/pesquisas/_labs/codigos/v46_tensor_bsgs_batch.cu` | `"batch.?inv"` | 1 termo generico |
| 2 | e2e3dd4e8abc | 16157 | `legacy/brain/codigo/pesquisas/_labs/codigos/v49_tensor_bsgs_hash.cu` | `"batch.?inv"` | 1 termo generico |
| 2 | a4ff39751f9a | 12416 | `legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab14_scaling.c` | `"batch.?inv"` | 1 termo generico |
| 2 | 057a538965ee | 11725 | `legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab15_semaev_s4.c` | `"batch.?inv"` | 1 termo generico |
| 2 | a375bc14fc34 | 9397 | `legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab16_s4_optimized.c` | `"batch.?inv"` | 1 termo generico |
| 2 | 6bbfef3f7593 | 10131 | `legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab17_semaev_s5.c` | `"batch.?inv"` | 1 termo generico |
| 2 | 75adae4c151a | 10011 | `legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab4_pollard_batch.c` | `"batch.?inv"` | 1 termo generico |
| 2 | 63a7eb94b5a3 | 2507 | `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n6_prime_structure.py` (+1) | `"\\bGLV\\b"` | 1 termo generico |
| 2 | 114236062478 | 16304 | `legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v56_test_puzzle66_honest.cu` | `"kangaroo"` | 1 termo generico |
| 2 | 55667ea58ce2 | 21630 | `legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v57_distributed_kangaroo.cu` | `"kangaroo"` | 1 termo generico |
| 2 | b37f5ce50dfa | 9935 | `legacy/labs/curvas_elipticas_schoof/codigo/n2b_rational_degree.py` | `"kangaroo"` | 1 termo generico |
| 2 | 76c941c254f2 | 15646 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp13_padic.py` | `"kangaroo"` | 1 termo generico |
| 2 | d0ac5af8cfa9 | 25319 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp15_five_directions.py` | `"kangaroo"` | 1 termo generico |
| 2 | ed746c5159b1 | 21019 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp16_mod3_deep.py` | `"\\bGLV\\b"` | 1 termo generico |
| 2 | e20a82dab309 | 10150 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp16b_definitive.py` | `"\\bGLV\\b"` | 1 termo generico |

### C-076

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 4b841d911c64 | 13364 | `legacy/labs_archive/ramsey_paley_clique/src/complexity_analysis.js` | (nenhum) | nome citado em pista de documento |
| 1 | 44dfecc22834 | 7566 | `legacy/labs_archive/ramsey_paley_clique/src/e1h_excess_ratio.js` | `"backtrack.?greedy"` | termo especifico (backtrack.?greedy) |
| 1 | dc36f675e977 | 7750 | `legacy/labs_archive/ramsey_paley_clique/src/e2_excess_extended.js` | `"backtrack.?greedy"` | termo especifico (backtrack.?greedy) |
| 1 | 46eab19b54db | 6180 | `legacy/labs_archive/ramsey_paley_clique/src/omega_algorithm_test.js` | `"backtrack.?greedy"` ; `"budget"` | termo especifico (backtrack.?greedy) + 2 termos |
| 1 | d9aa89c0f89c | 7515 | `legacy/labs_archive/ramsey_paley_clique/src/omega_construct_strategies.js` | `"backtrack.?greedy"` | termo especifico (backtrack.?greedy) |
| 1 | fefcc21cc842 | 6413 | `legacy/labs_archive/ramsey_paley_clique/src/omega_empirical_fast.js` | `"backtrack.?greedy"` ; `"budget"` | termo especifico (backtrack.?greedy) + 2 termos |
| 1 | c0da1dfe2487 | 7300 | `legacy/labs_archive/ramsey_paley_clique/src/omega_polynomial_algo.js` | `"backtrack.?greedy"` | termo especifico (backtrack.?greedy) |
| 1 | da8698ef6155 | 8960 | `legacy/labs_archive/ramsey_paley_clique/src/omega_proof_infra.js` | `"backtrack.?greedy"` | termo especifico (backtrack.?greedy) |
| 1 | 3df858b3bd75 | 7539 | `legacy/labs_archive/ramsey_paley_clique/src/omega_task1_bk500.js` | `"backtrack.?greedy"` | termo especifico (backtrack.?greedy) |
| 1 | cab21dd72265 | 6872 | `legacy/labs_archive/ramsey_paley_clique/src/omega_task2_large.js` | `"backtrack.?greedy"` ; `"budget"` | termo especifico (backtrack.?greedy) + 2 termos |
| 1 | b134e78f4f80 | 13835 | `legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js` | (nenhum) | nome citado em pista de documento |
| 2 | 5258b44cb619 | 3654 | `legacy/labs_archive/ramsey_paley_clique/scripts/fast_paley_bk.js` | `"budget"` | 1 termo generico |
| 2 | e309bd1e3ccc | 14080 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/compute_siegel_eigenvalues.py` | `"budget"` | 1 termo generico |

### C-107

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 96aa5ebcada0 | 12316 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/s_ktuplas.cpp` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 499a5f350f94 | 9783 | `legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/s6_escala_grande.cpp` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | b49e2df95d65 | 11469 | `legacy/brain/codigo/pesquisas/_concluidas/relacao_quadrado_primo/codigos/investigacao_razao_compostos_primos.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 3fd50aba09b2 | 12720 | `legacy/brain/codigo/pesquisas/_concluidas/relacao_quadrado_primo/codigos/prova_p3_p7_convergencia_e_camadas.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 7910d43ee5db | 7021 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/decodificador_sextuplo.js` (+1) | `"s[eê]xtupl|sextupl|sextic"` ; `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | termo especifico (s[eê]xtupl|sextupl|sextic) + 2 termos |
| 1 | 3f369791bfcb | 10325 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_eisenstein.js` (+1) | `"s[eê]xtupl|sextupl|sextic"` ; `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | termo especifico (s[eê]xtupl|sextupl|sextic) + 2 termos |
| 1 | 5cabef21ac96 | 9104 | `legacy/labs/curvas_elipticas_schoof/codigo/fatoracao_hecke_eisenstein.py` | `"s[eê]xtupl|sextupl|sextic"` ; `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | termo especifico (s[eê]xtupl|sextupl|sextic) + 2 termos |
| 1 | 39a3bd162b9d | 11472 | `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s3_nulo.js` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | ac8bb7e7edfb | 4391 | `legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_bloco_sextico_total_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 4ed2ed5a9e74 | 5299 | `legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_sextica_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 125b49004984 | 5858 | `legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_fatores_finos_R_ge7.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | fe2986270c2e | 8208 | `legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 09cadfec8725 | 4196 | `legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | d7fc640a42e2 | 3938 | `legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | f91577cf8809 | 4143 | `legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 6ef005e020b7 | 4019 | `legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 8a31433a5ae8 | 7129 | `legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_estrato_c4_zero_residuo_ge6.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 2e34d43e4e71 | 5987 | `legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_sexticas_pequenas_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 2533b2a9446b | 5681 | `legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_sexticas_tamanho12_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | 17285fc9435b | 5666 | `legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_sexticas_tamanho24_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 1 | f564480c3d51 | 5693 | `legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_sexticas_tamanho48_c4_gamma.py` | `"s[eê]xtupl|sextupl|sextic"` | termo especifico (s[eê]xtupl|sextupl|sextic) |
| 2 | d4f8ef83faf1 | 7710 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/analise_profunda_engrenagem.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | d34fa5447b34 | 6116 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/analise_v4_regras.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 3d209b324328 | 8827 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/calibracao_carater_cubico.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 9f938649fcd5 | 7887 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/calibracao_v2.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | bd6f3eab8ca1 | 6524 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/calibracao_v6_sinal.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 2d190f676081 | 11371 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_e_discriminantes.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 8399cf81083f | 4613 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v3.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 1d9ab8371b13 | 5199 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v7.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 872f7de933f3 | 8217 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v8.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 7a97149a3519 | 8818 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v9.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 9b92cda278fc | 6293 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/conjectura_ressonador.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | c2ae5e3c75b0 | 6246 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/diag_cubico.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | a26499f06f0f | 3814 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/formula_4p.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | d453d1bd7736 | 14980 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/funcao_L.cpp` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 7737db46e578 | 9393 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/investigacao_A_diferente.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 5747cab39d82 | 12713 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 13cd9b70452d | 13159 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 37862e8c35db | 12450 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | f15d27d45bad | 11439 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v3.cpp` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 7f3d13b21bc5 | 13510 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 44da368c1b31 | 13023 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 32f7ce0551a4 | 15880 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | fe9b0631507f | 10564 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_eisenstein_v2.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 6d114155701c | 4970 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_v3_empirica.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 199f733e64f2 | 12868 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/zeros_L.cpp` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 3003f8a54551 | 2738 | `legacy/brain/codigo/pesquisas/primos_curva_eliptica/sato_tate.js` (+1) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 98ff0dbe2994 | 13206 | `legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/cm_engine.cpp` (+2) | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 5328d06f69f8 | 18063 | `legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/zeros_LE_v11.cpp` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | eef02945f221 | 7492 | `legacy/labs_archive/ramsey_paley_clique/src/c5_chi_augment.js` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | d26e69886d8c | 9437 | `legacy/labs_archive/ramsey_paley_clique/src/c5_ec_bridge.js` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | d14b9aa5089b | 8600 | `legacy/labs_archive/ramsey_paley_clique/src/c5_eisenstein.js` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 62b0ef2a20d6 | 6775 | `legacy/labs_archive/ramsey_paley_clique/src/c5_ext2000.js` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 10af7cd03aad | 6577 | `legacy/labs_archive/ramsey_paley_clique/src/c5_residuals.js` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 9ce5a228f379 | 14775 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_character.cpp` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | fe89659fc002 | 5490 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_diagnose.cpp` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 01de4899d735 | 7738 | `legacy/labs/curvas_elipticas_schoof/codigo/cubic_jacobi.cpp` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 3604e022f5c3 | 100574 | `legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 52cd1def8f0f | 17344 | `legacy/labs/curvas_elipticas_schoof/codigo/schoof.js` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | f35a2ea9ba56 | 18024 | `legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v11.cpp` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | ad8696c03e59 | 12104 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5_extra.js` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 7780092876c5 | 19709 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5.js` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |
| 2 | 1aa51c7a9c8d | 7014 | `legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/klingen_eisenstein_sieve.py` | `"eisenstein|Z\\[ω\\]|Z\\[w\\]"` | 1 termo generico |

### C-110

| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |
|--:|---|--:|---|---|---|
| 1 | 79e93f3dd70d | 913843 | `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/race_data.js` | `"1546|30300|722013"` | termo especifico (1546|30300|722013) |
| 1 | 0ce3badef80d | 10046 | `legacy/labs/crivo_tensorial_bridge/codigo/btt_cun_investigation.py` | `"\\bCUN\\b"` ; `"v.?hat|V̂"` | termo especifico (\bCUN\b) + 2 termos |
| 1 | c0a1c0e04ccd | 18628 | `legacy/labs/crivo_tensorial_bridge/codigo/btt_r3_validation.py` | `"\\bCUN\\b"` ; `"v.?hat|V̂"` | termo especifico (\bCUN\b) + 2 termos |
| 1 | 694341b7e629 | 8441 | `legacy/labs/crivo_tensorial_bridge/pesquisa/lab/scratch/s01_frenteB_nulo.py` | `"\\bCUN\\b"` ; `"v.?hat|V̂"` | termo especifico (\bCUN\b) + 2 termos |
| 1 | 7c065dc2766e | 6569 | `legacy/labs/crivo_tensorial_bridge/pesquisa/lab/scratch/s02_tabelas.py` | `"\\bCUN\\b"` ; `"v.?hat|V̂"` | termo especifico (\bCUN\b) + 2 termos |
| 1 | 086ab4911135 | 2453 | `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/get_modular_eigenvalues.py` | `"1546|30300|722013"` | termo especifico (1546|30300|722013) |

## Linhas por blob

Cada blob aparece uma vez. `H` = linha com hit de algum termo de algum claim que o lista; `S` = linha de saida; `HS` = as duas.
Faixa 1 (em qualquer claim): todas as linhas H e S. Faixa 2 em todos os claims que o listam: so H, ate 5.

### f25ede074671 — legacy/artigos/10_rh_primorial_obstructions/experiments/exp03_spectral_residual.js

blob `f25ede074671609f82b0b22fd8f92695938f6dce` · 5046 B · 66 linhas · claims: C-045 (faixa 2)

```
    1 H  // Paper 10 §4 — TESTE ESPECTRAL do resíduo da margem de Nicolas.
```

### a24e56dd115b — legacy/artigos/10_rh_primorial_obstructions/experiments/exp05_coef2_decomposicao.js

blob `a24e56dd115b9a7bb45279b261b992cb72c90ed1` · 2657 B · 51 linhas · claims: C-045 (faixa 2)

```
   39 H      const m = ratio - EG * Math.log(theta);          // margem de Nicolas
```

### fd38807cf6b2 — legacy/artigos/10_rh_primorial_obstructions/experiments/nicolas_margin.js

blob `fd38807cf6b2cc4d103620def50cb84d27de9300` · 4118 B · 74 linhas · claims: C-045 (faixa 2)

```
    1 H  // OP-022 — Curva de margem mínima de Nicolas (2º termômetro de θ=1/2, independente de C-040).
    3 H  // Nicolas (1983): RH ⟺ N_k/φ(N_k) > e^γ·ln ln N_k para TODO primorial N_k = ∏_{i≤k} p_i.
   44 HS console.log('Nicolas > 0 em TODOS os', primes.length.toLocaleString(), 'primoriais?',
```

### d2e83fba9a0c — legacy/artigos/figuras/gerar_figuras.py

blob `d2e83fba9a0c805278f93011c099793f668e6349` · 5829 B · 139 linhas · claims: C-003 (faixa 2)

```
   26 H  # Figura 1: Evolução de C_k vs k (Crescimento k log k)
   37 H      plt.plot(k_vals, ck_vals, 'o-', color='#1f77b4', markersize=8, linewidth=2, label='Observado $C_k$')
   41 H      plt.ylabel('Concentração Máxima $C_k$')
```

### 58d7723e5c6a — legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/bound_nicolas_geometrico.cpp (+1 copia(s) com o mesmo blob)

blob `58d7723e5c6a4882730c1239ad38b8da95bb9eba` · 3091 B · 77 linhas · claims: C-003 (faixa 2), C-045 (faixa 2)

copias: `legacy/brain/codigo/pesquisas/teoria_rh/codigo/bound_nicolas_geometrico.cpp`

```
   10 HS     printf("#  FRENTE A: O BOUND GEOMÉTRICO DE NICOLAS (A Parede Estrutural) #\\n");
   14 HS     printf("  [1] Sintetizando Roda Primorial e Zeros de Nicolas ate %llu...\\n\\n", X_MAX);
   30 H      // O Nicolas ratio R_k = (1 / Omega_k) / (e^gamma * ln(theta_k))
   31 H      // ln(R_k) = -log_omega - gamma - ln(ln(theta_k))
   33 HS     printf("       P_k |      Theta |     G_k (Crivo) |   L_k (Curva) |  M_k (Margem) | Ratio Nicolas\\n");
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### 49ea8e1d5f17 — legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/nicolas_1e9_stream.cpp (+1 copia(s) com o mesmo blob)

blob `49ea8e1d5f176ced7150320bd85165bdbea1bd4b` · 3149 B · 89 linhas · claims: C-045 (faixa 2)

copias: `legacy/brain/codigo/pesquisas/teoria_rh/codigo/nicolas_1e9_stream.cpp`

```
   11 HS     printf("=== NICOLAS STREAMING ATE 10^9 (Crivo Segmentado) ===\n\n");
   41 HS     printf("       Primo P |       Theta(P) |  Ratio Nicolas |    Margem (R-1) | Primos ate P\n");
```

### 5527739a023f — legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/rosser_schoenfeld_bound.cpp (+1 copia(s) com o mesmo blob)

blob `5527739a023f7f9f0df7db36ad7e333afca60e6f` · 4354 B · 105 linhas · claims: C-045 (faixa 2)

copias: `legacy/brain/codigo/pesquisas/teoria_rh/codigo/rosser_schoenfeld_bound.cpp`

```
    9 HS     printf("=== ROSSER-SCHOENFELD: Bound Formal de Nicolas ===\n\n");
   22 H      // Nicolas requires: prod > e^gamma * ln(theta(x))
   36 H      // CONCLUSION: Rosser-Schoenfeld bounds alone do NOT prove Nicolas!
   58 HS     printf("  Logo, Rosser-Schoenfeld sozinho NAO prova Nicolas incondicionalmente.\n\n");
   60 HS     printf("  IMPLICACAO: Nicolas e uma equivalencia a RH (Nicolas 1983).\n");
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### 5e821a15c0a1 — legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/codigo/validacao_nicolas_cruzada.cpp (+1 copia(s) com o mesmo blob)

blob `5e821a15c0a13b1254beeb1b6c6b272309cb29fe` · 3031 B · 94 linhas · claims: C-045 (faixa 2)

copias: `legacy/brain/codigo/pesquisas/teoria_rh/codigo/validacao_nicolas_cruzada.cpp`

```
    9 HS     printf("=== VALIDAÇÃO CRUZADA: Nicolas Ratio (verificação independente) ===\n\n");
   11 H      // Verificar Nicolas usando a fórmula direta:
   42 HS     printf("\n[2] Verificando Nicolas para TODOS os primos ate %llu...\n\n", X_MAX);
   87 HS         printf("\n    [PASSOU] Nicolas satisfeito para TODOS os primos ate %llu.\n", X_MAX);
```

### 6902cb9e3788 — legacy/brain/codigo/dashboard/app.js

blob `6902cb9e3788ac71f9b64893575dd2bac0e7e937` · 8249 B · 273 linhas · claims: C-050 (faixa 2), C-051 (faixa 2)

```
   45 H  const gue = setupCanvas('gueCanvas');
  185 H      // Poisson Distribution (idealized random)
  197 H      // GUE Distribution (Wigner Surmise approx)
  212 H      // Gradient fill under GUE
  227 H      ctx.fillText('Poisson (Random)', w * 0.1, h * 0.3);
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### 22a60afb27b4 — legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/spokebit_v8.c

blob `22a60afb27b468bcce8b48ec48a7c3dfe54db197` · 7871 B · 236 linhas · claims: C-002 (faixa 1)

```
   35 H  static uint16_t g_off[PHI_SHARP];
   41 H          if (gcd(s, P_SHARP)==1) g_off[g_nspk++] = (uint16_t)s;
   93 H              int O = g_off[si];
  179 S      printf("\n  SpokeBit V8 (H14): Multi-Spoke Sieve, P#=30030\n");
  180 S      printf("  %d spokes, seg=%d bits (32KB), range=%.1fB/seg\n",
  182 S      printf("  Threads: %d\n\n", omp_get_max_threads());
  196 S      printf("  === VALIDACAO + BENCHMARK ===\n\n");
  211 S          printf("  pi(%5s) = %12llu %s [%.3fs]\n",
  217 S      printf("\n  === 100B BENCHMARK (V7 ref = 2.875s) ===\n\n");
  226 S          printf("  Run %d: %.3fs -> %llu\n", r+1, dt, (unsigned long long)res);
  229 S      printf("\n  V8 best:  %.3fs\n", best);
  230 S      printf("  V7 ref:   2.875s\n");
  231 S      printf("  Ratio:    %.2fx\n\n", best / 2.875);
```

### 722565c3ade3 — legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py

blob `722565c3ade3fcbe1c2422c250ee4efafc7f6b0e` · 6243 B · 188 linhas · claims: C-063 (faixa 2)

```
  119 H  def validate_band_barrier() -> list[dict[str, int | bool]]:
  130 H          barrier_holds = full_interval_width < min_delta_form23
  144 H                  "barrier_holds": barrier_holds,
  154 H      band_results = validate_band_barrier()
  155 H      band_ok = all(row["barrier_holds"] and row["sample_ok"] for row in band_results)
```
(4 linhas com hit omitidas pelo teto da faixa 2)

### d6e4027a08b7 — legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_sombras_periodicas_classes_v1.py

blob `d6e4027a08b737619cda46f34e7e86df31938e17` · 8212 B · 216 linhas · claims: C-050 (faixa 2)

```
   15 H  familia; se explodir, a rota de bacias/sombras precisa de refinamento.
```

### ea6a6f46ca4d — legacy/brain/codigo/pesquisas/_concluidas/coordenadas_primoriais/codigos/c11_danca_hiperplanos.js

blob `ea6a6f46ca4d4e9f5d57c6908b2d7088c1f1dd26` · 10651 B · 311 linhas · claims: C-050 (faixa 2)

```
    2 H   * C11: Mapa de Hiperplanos por Giro + Teste de Poisson (J2)
    8 H   * - Testar se a distribuição de hits segue Poisson
  163 H  const dispIndex = varH / meanH; // dispersão: Poisson → 1.0
  169 HS console.log(`  → Poisson puro teria dispersão = 1.0000\n`);
  171 H  // Tabela: observado vs Poisson
```
(14 linhas com hit omitidas pelo teto da faixa 2)

### e21762972073 — legacy/brain/codigo/pesquisas/_concluidas/coordenadas_primoriais/codigos/c6_predicao_probabilistica.js

blob `e21762972073ab85b26e91254bfd3d5ded5eb8e7` · 18517 B · 386 linhas · claims: C-051 (faixa 1)

```
   36 S  console.log(`\n${'═'.repeat(78)}`);
   37 S  console.log(`  C6: PREDIÇÃO PROBABILÍSTICA — O Melhor Modelo Possível`);
   38 S  console.log(`  N até ${LIMIT}, ${allPrimes.length} primos`);
   39 S  console.log(`${'═'.repeat(78)}\n`);
   82 S  console.log(`  Dataset: ${dataset.length} primos com features\n`);
   87 S  console.log(`── PARTE 1: Modelos baseline ──\n`);
  100 S  console.log(`  ${'Modelo'.padEnd(35)} ${'MAE'.padStart(8)} ${'vs naive'.padStart(10)}`);
  101 S  console.log(`  ${'─'.repeat(55)}`);
  102 S  console.log(`  ${'M0: Média global'.padEnd(35)} ${mae0.toFixed(2).padStart(8)} ${'—'.padStart(10)}`);
  103 S  console.log(`  ${'M1: Cramér (ln N)'.padEnd(35)} ${mae1.toFixed(2).padStart(8)} ${((1 - mae1 / mae0) * 100).toFixed(1).padStart(9)}%`);
  104 S  console.log(`  ${'M2: Gap anterior'.padEnd(35)} ${mae2.toFixed(2).padStart(8)} ${((1 - mae2 / mae0) * 100).toFixed(1).padStart(9)}%`);
  109 S  console.log(`\n── PARTE 2: Features individuais ──\n`);
  157 S  console.log(`  ${'Feature'.padEnd(35)} ${'MAE'.padStart(8)} ${'vs naive'.padStart(10)}`);
  158 S  console.log(`  ${'─'.repeat(55)}`);
  159 S  console.log(`  ${'F1: spoke (categórica)'.padEnd(35)} ${maeSpoke.toFixed(2).padStart(8)} ${((1 - maeSpoke / mae0) * 100).toFixed(1).padStart(9)}%`);
  160 S  console.log(`  ${'F2: c₃ mod 7 (categórica)'.padEnd(35)} ${maeC3mod7.toFixed(2).padStart(8)} ${((1 - maeC3mod7 / mae0) * 100).toFixed(1).padStart(9)}%`);
  161 S  console.log(`  ${'F3: giro mod 77 (categórica)'.padEnd(35)} ${maeC3mod77.toFixed(2).padStart(8)} ${((1 - maeC3mod77 / mae0) * 100).toFixed(1).padStart(9)}%`);
  162 S  console.log(`  ${'F4: #ponteiros (linear)'.padEnd(35)} ${maePtrs.mae.toFixed(2).padStart(8)} ${((1 - maePtrs.mae / mae0) * 100).toFixed(1).padStart(9)}%`);
  163 S  console.log(`  ${'F5: ln(N) (linear)'.padEnd(35)} ${maeLnN.mae.toFixed(2).padStart(8)} ${((1 - maeLnN.mae / mae0) * 100).toFixed(1).padStart(9)}%`);
  164 S  console.log(`  ${'F6: gap anterior (linear)'.padEnd(35)} ${maeGapPrev.mae.toFixed(2).padStart(8)} ${((1 - maeGapPrev.mae / mae0) * 100).toFixed(1).padStart(9)}%`);
  169 S  console.log(`\n── PARTE 3: Modelos combinados ──\n`);
  268 S  console.log(`  ${'Modelo'.padEnd(40)} ${'MAE'.padStart(8)} ${'vs naive'.padStart(10)}`);
  269 S  console.log(`  ${'─'.repeat(60)}`);
  270 S  console.log(`  ${'M0: Média global'.padEnd(40)} ${mae0.toFixed(2).padStart(8)} ${'—'.padStart(10)}`);
  271 S  console.log(`  ${'MC1: spoke × #ponteiros'.padEnd(40)} ${mc1.toFixed(2).padStart(8)} ${((1 - mc1 / mae0) * 100).toFixed(1).padStart(9)}%`);
  272 S  console.log(`  ${'MC2: c₃mod7 × #ponteiros'.padEnd(40)} ${mc2.toFixed(2).padStart(8)} ${((1 - mc2 / mae0) * 100).toFixed(1).padStart(9)}%`);
  273 S  console.log(`  ${'MC3: spoke × gap_anterior'.padEnd(40)} ${mc3.toFixed(2).padStart(8)} ${((1 - mc3 / mae0) * 100).toFixed(1).padStart(9)}%`);
  274 S  console.log(`  ${'MC4: multilinear (ptrs+lnN+gap_prev)'.padEnd(40)} ${mc4mae.toFixed(2).padStart(8)} ${((1 - mc4mae / mae0) * 100).toFixed(1).padStart(9)}%`);
  275 S  console.log(`  ${'MC5: histograma (spoke×ptrs×gap_prev)'.padEnd(40)} ${mc5.toFixed(2).padStart(8)} ${((1 - mc5 / mae0) * 100).toFixed(1).padStart(9)}%`);
  280 S  console.log(`\n── PARTE 4: Limite teórico — quão bom pode ficar? ──\n`);
  283 H  // Var(gap) = σ² ≈ meanGap² × (algum fator)
  304 S  console.log(`  Gap médio:     ${meanGap.toFixed(2)}`);
  305 S  console.log(`  Gap σ:         ${stdGap.toFixed(2)}`);
  306 S  console.log(`  Gap CV:        ${(stdGap / meanGap * 100).toFixed(1)}%`);
  307 S  console.log(`  Gap H:         ${H_gap.toFixed(2)} bits`);
  308 S  console.log(`  MAE exponencial teórico: ${maeExpTheory.toFixed(2)}`);
  309 S  console.log(`  MAE naive real:          ${mae0.toFixed(2)}`);
  310 S  console.log(`  Melhor modelo (MC5):     ${mc5.toFixed(2)}\n`);
  315 S  console.log(`  Limite inferior heurístico: ≈ ${maeLower.toFixed(2)}`);
  316 S  console.log(`  Margem restante: ${((mc5 - maeLower) / maeLower * 100).toFixed(1)}% acima do limite\n`);
  321 S  console.log(`── PARTE 5: Classificação binária — gap > média? ──\n`);
  341 S  console.log(`  ${'Modelo'.padEnd(35)} ${'Acurácia'.padStart(10)}`);
  342 S  console.log(`  ${'─'.repeat(48)}`);
  343 S  console.log(`  ${'Naive (sempre "gap ≤ média")'.padEnd(35)} ${(accNaive / dataset.length * 100).toFixed(1).padStart(9)}%`);
  344 S  console.log(`  ${'Ponteiros (ptrs > 8 → grande)'.padEnd(35)} ${(accPtrs / dataset.length * 100).toFixed(1).padStart(9)}%`);
  345 S  console.log(`  ${'Multi (ptrs + gap_prev)'.padEnd(35)} ${(accMulti / dataset.length * 100).toFixed(1).padStart(9)}%`);
  350 S  console.log(`\n${'═'.repeat(78)}`);
  351 S  console.log(`  SÍNTESE C6`);
  352 S  console.log(`${'═'.repeat(78)}\n`);
  365 S  console.log(`  RANKING FINAL:\n`);
  366 S  console.log(`  ${'#'.padStart(3)} ${'Modelo'.padEnd(35)} ${'MAE'.padStart(8)} ${'vs naive'.padStart(10)}`);
  367 S  console.log(`  ${'─'.repeat(58)}`);
  369 S      console.log(`  ${String(i + 1).padStart(3)} ${m[0].padEnd(35)} ${m[1].toFixed(2).padStart(8)} ${m[0] === 'M0: Média global' ? '—'.padStart(10) : ((1 - m[1] / mae0) * 100).toFixed(1).padStart(9) + '%'}`);
  372 S  console.log(`\n  CONCLUSÕES:\n`);
  373 S  console.log(`  1. O MELHOR MODELO é o histograma 3D (spoke × ptrs × gap_prev)`);
  374 S  console.log(`     mas a melhoria sobre naive é MODESTA.\n`);
  375 S  console.log(`  2. #PONTEIROS é a feature mais informativa (confirma C3).`);
  376 S  console.log(`     Spoke e c₃ são irrelevantes (confirma C2).\n`);
  377 S  console.log(`  3. GAP ANTERIOR tem valor preditivo fraco mas real`);
  378 S  console.log(`     (autocorrelação lag-1 negativa).\n`);
  379 S  console.log(`  4. O LIMITE TEÓRICO está perto: gaps são quasi-exponenciais,`);
  380 S  console.log(`     CV ≈ ${(stdGap / meanGap * 100).toFixed(0)}%, entropia ≈ ${H_gap.toFixed(1)} bits — alta demais para previsão exata.\n`);
  381 S  console.log(`  5. PREVISÃO EXATA de gaps é IMPOSSÍVEL com informação local.`);
  382 S  console.log(`     A cascata determina PRIMALIDADE (sim/não) com certeza,`);
  383 S  console.log(`     mas determinar GAPS requer resolver a cascata completa.\n`);
  384 S  console.log(`  6. CLASSIFICAÇÃO BINÁRIA (gap > média?) atinge ~${(Math.max(accPtrs, accMulti) / dataset.length * 100).toFixed(0)}%`);
  385 S  console.log(`     — melhor que acaso (50%) mas longe de perfeito.\n`);
```

### 340f709e1fbd — legacy/brain/codigo/pesquisas/_concluidas/coordenadas_primoriais/codigos/range_coeficientes.js

blob `340f709e1fbd649f0a809b3bbc91417741433cee` · 9209 B · 193 linhas · claims: C-003 (faixa 2)

```
   31 H      // Dead value: c_k such that the accumulated sum is ≡ 0 mod p_{k+1}
   33 H      // But for c_k ALONE (isolated), it's the value that makes N ÷ p_{k+1}
```

### 33952708be96 — legacy/brain/codigo/pesquisas/_concluidas/dominios_primoriais_amplos/codigos/validar_sintese_explicacao_residual_restante.py

blob `33952708be968ac586cc21faaf80a8118634b9bb` · 8014 B · 173 linhas · claims: C-050 (faixa 2)

```
   29 H      "p14_bacias": NOVA_PESQUISA / "pesquisas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md",
   59 H      p14 = read(SOURCES["p14_bacias"])
```

### 73615a2a9ead — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/f4f7_multiplicativo_mesoscala.cpp

blob `73615a2a9ead860d70ac11f4d657e00e01284018` · 16310 B · 387 linhas · claims: C-050 (faixa 2)

```
  282 HS         printf("  var/mean:    %.4f (Poisson: 1.0)\n", var / mean);
  284 HS         printf("  Skewness:    %+.4f (Poisson: 1/√λ = %.4f)\n", skew, 1.0 / sqrt(mean));
  285 HS         printf("  Curtose exc: %+.4f (Poisson: 1/λ = %.4f)\n", kurt, 1.0 / mean);
  287 H          // Comparar com Poisson teórica
  288 H          double poisson_var = mean; // Poisson: var = mean
```
(11 linhas com hit omitidas pelo teto da faixa 2)

### 009765158d27 — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/f7_controle_curtose.cpp

blob `009765158d277667a3db463562581763c48f3ee2` · 10252 B · 260 linhas · claims: C-050 (faixa 2)

```
    5 H  //   A) Efeito da roda mod 30 (sub-Poisson trivial)
   88 H      // Chi2 vs Poisson
  110 H  void print_stats(const char* name, MesoStats& s, double poisson_skew, double poisson_kurt) {
  112 H             name, s.mean, s.var_over_mean, s.skew, s.skew - poisson_skew, 
  113 H             s.kurt_exc, s.kurt_exc - poisson_kurt, s.corr_lag1, s.chi2_per_df);
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### 282056c9c902 — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/mesoscala.cpp

blob `282056c9c90295674aadeb52c4d4577ceaf00976` · 6790 B · 166 linhas · claims: C-050 (faixa 2), C-051 (faixa 2)

```
    5 H  // Predição: Distribuição mais concentrada que Poisson (sub-Poisson).
  106 H          double poisson_var = expected_mean;
  110 HS         printf("    Variância: %.2f (Poisson: %.2f)\n", var, poisson_var);
  111 HS         printf("    var/mean:  %.4f (Poisson: 1.000)\n", var / mean);
  114 HS         printf("    Curtose:   %+.4f (Gaussiana: 0, Poisson: 1/μ=%.4f)\n",
```
(6 linhas com hit omitidas pelo teto da faixa 2)

### 716cf842aede — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/provas_hiperplanos.cpp

blob `716cf842aede1f97e59a1e2a35f81ebd1ef20aa3` · 15050 B · 358 linhas · claims: C-050 (faixa 2)

```
  214 HS         printf("  Poisson: 0.386, GOE: 0.536\n");
```

### 96aa5ebcada0 — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/s_ktuplas.cpp

blob `96aa5ebcada01d3c6cb76e1e39ac4f6811748d29` · 12316 B · 319 linhas · claims: C-107 (faixa 1)

```
   74 S      printf("==========================================================\n");
   75 S      printf("GENERALIZAÇÃO: k-TUPLAS + GOLDBACH VIA HIPERPLANOS\n");
   76 S      printf("Pesquisa de Guilherme Farias Lima\n");
   77 S      printf("==========================================================\n\n");
   80 S      printf("Gerando primos até %lld...\n", N);
   82 S      printf("Total: %d primos\n\n", (int)primes.size());
   90 S      printf("===== PARTE 1: SÉRIE SINGULAR PARA k-TUPLAS =====\n\n");
  106 H          {"Sextuple (p,p+4,p+6,p+10,p+12,p+16)", {0, 4, 6, 10, 12, 16}, 6},
  160 S          printf("  %-45s  k=%d\n", T.name, k);
  161 S          printf("    Deslocamentos: {");
  162 S          for (int j = 0; j < (int)T.D.size(); j++) printf("%s%d", j?",":"", T.D[j]);
  163 S          printf("}\n");
  164 S          printf("    Tuplas encontradas:  %lld\n", count);
  165 S          printf("    S_k (hiperplanos):   %.6f\n", S_k);
  166 S          printf("    S_k (empírico li_k): %.6f\n", S_k_empirico);
  167 S          printf("    Erro:                %+.1f%% %s\n", erro_corr,
  169 S          printf("\n");
  173 S      printf("\n===== PARTE 2: ANATOMIA DOS ν(p,D) =====\n\n");
  174 S      printf("Tupla: (p, p+2, p+6) — tripla mais comum\n\n");
  177 S      printf("  Primo q | ν(q,D) | Resíduos mod q | Ratio    | Interpretação\n");
  178 S      printf("  --------|--------|----------------|----------|-------------\n");
  189 S          printf("  %7d | %6d | {", q, v);
  190 S          for (int d : D_triple) printf("%d ", ((d % q) + q) % q);
  191 S          printf("}");
  193 S          for (int j = 0; j < 14 - 2*(int)D_triple.size(); j++) printf(" ");
  201 S          printf(" | %.6f | %s\n", ratio, interp);
  205 S      printf("\n\n===== PARTE 3: GOLDBACH VIA HIPERPLANOS =====\n\n");
  206 S      printf("R(2n) = #{(p,q) : p+q = 2n, p e q primos}\n\n");
  207 S      printf("Hiperplanos: par (p, 2n-p) sobrevive H_q sse:\n");
  208 S      printf("  q ∤ p  E  q ∤ (2n-p)\n");
  209 S      printf("  Se q | 2n: q|p ⟺ q|(2n-p) → ν = 1 → favorece\n");
  210 S      printf("  Se q ∤ 2n: dois resíduos proibidos → ν = 2 → suprime\n\n");
  211 S      printf("S_Goldbach(2n) = ∏_{q>2} R(q, 2n)\n");
  212 S      printf("  = C₂ × ∏_{q|2n, q>2} (q-1)/(q-2)\n\n");
  213 S      printf("(Mesma fórmula que S₂(d) com d = 2n!)\n\n");
  216 S      printf("  2n     | R(2n) real | S_Gold × li₂(2n) | S_Gold    | Erro\n");
  217 S      printf("  -------|------------|------------------|-----------|------\n");
  251 S          printf("  %7d | %10d | %16.1f | %9.4f | %+.1f%%\n",
  256 S      printf("\n\n===== PARTE 4: GOLDBACH PONTO-A-PONTO (2n = 4 a 10000) =====\n\n");
  287 S      printf("  Pontos testados: %d (2n de 6 a 10000)\n", npts);
  288 S      printf("  <R(2n) / previsão>: %.4f (ideal: ~1.12 por li₂ corr.)\n", mean_ratio);
  289 S      printf("  RMSE relativo:      %.4f\n", rmse_rel);
  290 S      printf("  Goldbach vale:      R(2n) > 0 para todos os %d pontos ✅\n", npts);
  293 S      printf("\n\n==========================================================\n");
  294 S      printf("RESUMO: GENERALIZAÇÃO DOS HIPERPLANOS\n");
  295 S      printf("==========================================================\n\n");
  297 S      printf("  Objeto          | Fórmula via Hiperplanos               | Status\n");
  298 S      printf("  ----------------|----------------------------------------|-------\n");
  299 S      printf("  S₂(d) pares     | ∏ R(p,d) = C₂·∏(p-1)/(p-2)           | ✅ 0.1%%\n");
  300 S      printf("  S₃ triplas      | ∏ [p^2(p-ν₃)] / (p-1)^3              | ver acima\n");
  301 S      printf("  S₄ quádruplas   | ∏ [p^3(p-ν₄)] / (p-1)^4              | ver acima\n");
  302 HS     printf("  S₆ sêxtuplas    | ∏ [p^5(p-ν₆)] / (p-1)^6              | ver acima\n");
  303 S      printf("  S_Goldbach(2n)  | ∏ R(p,2n) = C₂·∏(p-1)/(p-2) p|2n    | ver acima\n");
  304 S      printf("  C₂              | ∏(1-1/(p-1)²)                         | ✅ exato\n");
  305 S      printf("  6/π²            | ∏(1-1/p²)                              | ✅ exato\n");
  306 S      printf("  e^{-γ}/ln N     | ∏(1-1/p) (Mertens)                    | ✅ exato\n");
  308 S      printf("\n  FÓRMULA GERAL:\n");
  309 S      printf("  S_k(D) = ∏_{p} [p^{k-1}(p - ν(p,D))] / (p-1)^k\n");
  310 S      printf("  onde ν(p,D) = #{d mod p distintos no conjunto D}\n\n");
  312 S      printf("[VALIDACAO]\n");
  313 S      printf("hipotese: Hiperplanos generalizam para k-tuplas e Goldbach\n");
  314 S      printf("escala: 10^8\n");
  315 S      printf("nivel_rigor: R3\n");
```

### f99f72940d50 — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/s2_hiperplanos.cpp

blob `f99f72940d50216f76fd2212edf4bfe722dbe1ba` · 11174 B · 267 linhas · claims: C-050 (faixa 2)

```
  249 HS     printf("   c(W,x) → 1 quando W → 0 (Poisson)\n");
```

### 6ffed64caeee — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/s2_unificado.cpp

blob `6ffed64caeeefed116939ee1eaaf8db28138cf43` · 11575 B · 243 linhas · claims: C-003 (faixa 2)

```
  238 HS     printf("  %-50s %s\n","Por que E-H funciona para primoriais?","= C_k = O(k) (independ.)");
```

### 499a5f350f94 — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/s6_escala_grande.cpp

blob `499a5f350f944e7cede8af803337a6115b296316` · 9783 B · 279 linhas · claims: C-107 (faixa 1)

```
    4 H  // PROBLEMA: Sêxtupla (p,p+4,p+6,p+10,p+12,p+16) deu -13% erro em 5×10⁸.
   77 S      printf("==========================================================\n");
   78 S      printf("S₆ EM ESCALA GRANDE — Crivo Segmentado\n");
   79 S      printf("Pesquisa de Guilherme Farias Lima — 2026-05-12\n");
   80 S      printf("==========================================================\n\n");
  110 S      printf("S_k teóricos:\n\n");
  113 S          printf("  %-35s k=%d  S_k = %.6f\n", tuples[t].name, (int)tuples[t].D.size(), sk);
  115 S      printf("\n");
  137 S      printf("Primos para crivo: %d (até %d)\n\n", (int)sieve_primes.size(), sieve_limit);
  153 S      printf("Crivo segmentado até %lld (%.1e)...\n", N_max, (double)N_max);
  215 S              printf("  %.1f%% (%.2e)...\n", 100.0*high/N_max, (double)high);
  220 S      printf("\nCrivo completo.\n\n");
  223 S      printf("===== RESULTADOS: S_k EMPÍRICO VS TEÓRICO =====\n\n");
  226 S      printf("  Tupla                             | k |    S_k teo |");
  228 S          if(scales[si] < 1e9) printf(" %5.0eM |", scales[si]/1e6);
  229 S          else printf(" %5.1eG |", scales[si]/1e9);
  231 S      printf("\n  ----------------------------------|---|-----------|");
  232 S      for(int si=0; si<n_scales; si++) printf("--------|");
  233 S      printf("\n");
  239 S          printf("  %-35s| %d | %9.4f |", tuples[t].name, k, sk);
  244 S                  printf("  N/A   |");
  252 S              printf(" %+5.1f%% |", err);
  254 S          printf("  [%lld]\n", counts[t][n_scales-1]);
  257 H      // Tabela detalhada para sextupla
  258 HS     printf("\n===== SÊXTUPLA: CONVERGÊNCIA DETALHADA =====\n\n");
  259 HS     printf("  Escala   | Sêxtuplas | li₆(N)        | S₆_emp   | S₆_teo   | Erro\n");
  260 S      printf("  ---------|-----------|---------------|----------|----------|-----\n");
  268 S          printf("  %8.1e | %9lld | %13.2f | %8.4f | %8.4f | %+.1f%%\n",
  272 S      printf("\n[VALIDACAO]\n");
  273 S      printf("hipotese: S₆ converge para valor teórico com escala crescente\n");
  274 S      printf("escala: 10⁸ → 10¹⁰\n");
  275 S      printf("nivel_rigor: R3\n");
```

### c69af7c70afe — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/teste_gue_wigner.cpp

blob `c69af7c70afe4764566a6ab5f69e7ffd0452f7fb` · 12120 B · 301 linhas · claims: C-050 (faixa 2), C-051 (faixa 1)

```
    1 H  // TESTE DECISIVO: Wigner Surmise + Momentos GUE + Transição de Escala
    4 H  // Os primos são autovalores? Se sim, os gaps normalizados seguem GUE,
    5 H  // não Poisson. Este teste mede:
    6 H  //   A) Distribuição dos gaps normalizados vs Wigner/GUE/Poisson
    7 H  //   B) Momentos M₂, M₃, M₄ na mesoscala vs previsões GUE
    8 H  //   C) Transição de escala: em que W a variância passa de Poisson a GUE?
   37 H  double poisson_pdf(double s) { return exp(-s); }
   42 S      printf("==========================================================\n");
   43 HS     printf("TESTE DECISIVO: WIGNER SURMISE + MOMENTOS GUE\n");
   44 S      printf("==========================================================\n");
   45 S      printf("Pesquisa de Guilherme Farias Lima\n\n");
   48 S      printf("Gerando primos até %lld...\n", LIMIT);
   51 S      printf("Total: %d primos\n\n", n);
   54 S      printf("==========================================================\n");
   55 HS     printf("PARTE A: GAPS NORMALIZADOS vs WIGNER/POISSON\n");
   56 S      printf("==========================================================\n\n");
   78 S      printf("Gaps normalizados calculados: %d\n", (int)s_norm.size());
   79 S      printf("Média de s: %.4f (deve ser ≈ 1.0)\n\n", 
   94 H      double chi2_poisson = 0, chi2_goe = 0, chi2_gue = 0;
   97 HS     printf("  s       | Obs     | Poisson  | GOE      | GUE      \n");
   98 S      printf("  --------|---------|----------|----------|----------\n");
  104 H          double exp_poisson = poisson_pdf(s);
  109 H          double expected_count_p = exp_poisson * s_norm.size() * bin_w;
  114 H              chi2_poisson += (hist[b] - expected_count_p) * (hist[b] - expected_count_p) / expected_count_p;
  121 HS             printf("  %.2f    | %.4f  | %.4f   | %.4f   | %.4f\n", s, obs, exp_poisson, exp_goe, exp_gue);
  125 S      printf("\n--- Teste χ² (df=%d) ---\n", df);
  126 HS     printf("  vs Poisson: χ² = %.1f, χ²/df = %.1f\n", chi2_poisson, chi2_poisson / df);
  127 S      printf("  vs GOE:     χ² = %.1f, χ²/df = %.1f\n", chi2_goe, chi2_goe / df);
  128 HS     printf("  vs GUE:     χ² = %.1f, χ²/df = %.1f\n\n", chi2_gue, chi2_gue / df);
  130 H      if (chi2_goe < chi2_poisson && chi2_goe < chi2_gue) {
  131 S          printf(">>> MELHOR FIT: GOE (χ²/df = %.1f)\n", chi2_goe / df);
  132 H      } else if (chi2_gue < chi2_poisson) {
  133 HS         printf(">>> MELHOR FIT: GUE (χ²/df = %.1f)\n", chi2_gue / df);
  135 HS         printf(">>> MELHOR FIT: POISSON (χ²/df = %.1f)\n", chi2_poisson / df);
  139 S      printf("\n--- Momentos dos gaps normalizados ---\n");
  146 H      // Poisson: <s> = 1, <s²> = 2, <s³> = 6, <s⁴> = 24
  148 H      // GUE: <s²> = 3π/16 ≈ 0.589
  150 HS     printf("  <s>  = %.6f (Poisson: 1.000, GOE: 1.000, GUE: 0.938)\n", m1);
  151 HS     printf("  <s²> = %.6f (Poisson: 2.000, GOE: %.3f, GUE: %.3f)\n", m2, 4.0/PI, 3.0*PI/16.0);
  152 HS     printf("  <s³> = %.6f (Poisson: 6.000)\n", m3);
  153 HS     printf("  <s⁴> = %.6f (Poisson: 24.000)\n", m4);
  154 HS     printf("  var(s) = %.6f (Poisson: 1.000, GOE: %.3f)\n", m2 - m1*m1, 4.0/PI - 1);
  160 HS     printf("\n  P(s→0) ≈ %.4f (Poisson: 1.000, GOE→0, GUE→0)\n", p0);
  161 HS     printf("  Level repulsion: %s\n", p0 < 0.5 ? "SIM (como GOE/GUE)" : "NÃO (como Poisson)");
  163 H      // ===== PARTE B: MOMENTOS GUE NA MESOSCALA =====
  164 S      printf("\n\n==========================================================\n");
  165 S      printf("PARTE B: MOMENTOS NA MESOSCALA (ln²(x))\n");
  166 S      printf("==========================================================\n\n");
  180 S          printf("--- Escala %s, W=%d, blocos=%d ---\n\n", snames[si], W, num_blocks);
  213 H          double var_poisson = mu;
  217 H          // Para Poisson: skew = 1/√μ, kurt = 1/μ
  218 H          double skew_poisson = 1.0 / sqrt(mu);
  219 H          double kurt_poisson = 1.0 / mu;
  221 S          printf("  μ (média):          %.2f\n", mu);
  222 HS         printf("  σ² (variância):     %.2f\n", cm2);
  223 HS         printf("  var/mean:           %.4f (Poisson: 1.000)\n", cm2 / mu);
  224 HS         printf("  var/var_GUE:        %.4f (GUE: 1.000)\n", cm2 / var_gue);
  225 HS         printf("  Skewness:           %+.4f (Gaussiana: 0, Poisson: %+.4f)\n", skew, skew_poisson);
  226 HS         printf("  Curtose excesso:    %+.4f (Gaussiana: 0, Poisson: %+.4f)\n", kurt, kurt_poisson);
  227 S          printf("\n");
  230 H          // Se GUE-Gaussiana: M₃ = 0, M₄ = 3·σ⁴
  232 S          printf("  M₄ observado:       %.1f\n", cm4);
  233 S          printf("  M₄ Gaussiano:       %.1f (3·σ⁴)\n", m4_gaussian);
  234 S          printf("  Ratio M₄/M₄_Gauss: %.4f (Gaussiana: 1.000)\n", cm4 / m4_gaussian);
  235 S          printf("\n");
  239 S      printf("\n==========================================================\n");
  240 HS     printf("PARTE C: TRANSIÇÃO DE ESCALA (var/var_Poisson vs W)\n");
  241 S      printf("==========================================================\n\n");
  245 S      printf("  W      | var/mean   | var/var_GUE | Skew    | Kurt    | Regime\n");
  246 S      printf("  -------|------------|------------|---------|---------|-------\n");
  280 H          if (vm > 0.9) regime = "POISSON";
  281 H          else if (vg > 0.85 && vg < 1.15) regime = "GUE <<<";
  282 H          else if (vm < 0.5) regime = "SUB-GUE";
  285 S          printf("  %6d | %10.4f | %10.4f | %+7.3f | %+7.3f | %s\n", 
  290 S      printf("\n\n==========================================================\n");
  291 S      printf("[VALIDACAO]\n");
  292 HS     printf("hipotese: O padrao fino dos primos e GUE\n");
  293 S      printf("arquivo_teste: teste_gue_wigner.cpp\n");
  294 S      printf("entrada: primos ate %lld\n", LIMIT);
  295 S      printf("nivel_rigor: R2\n");
  296 HS     printf("testes: Wigner surmise (gaps), momentos GUE (mesoscala),\n");
  297 S      printf("        transicao de escala (var vs W)\n");
```

### af9ba4500120 — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/teste_hardy_littlewood.cpp

blob `af9ba4500120795bb1587615db38bf5025ccb3f6` · 10500 B · 274 linhas · claims: C-050 (faixa 2)

```
  142 H          // o que daria var/mean → 1 (Poisson!).
```

### 3229ae1eba32 — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/teste_number_variance.cpp

blob `3229ae1eba325782f003c79f7e4334a7e5454335` · 14210 B · 355 linhas · claims: C-050 (faixa 2), C-051 (faixa 1)

```
    1 H  // TESTE DEFINITIVO: Number Variance Σ²(L) + Transição Fina + Escala 10⁹
    4 H  // A Number Variance Σ²(L) é O diagnóstico padrão de RMT:
    5 H  //   Σ²(L) = var(contagem de primos em janelas de tamanho L·<gap>)
    8 H  //   Poisson: Σ²(L) = L  (linear)
    9 H  //   GUE:     Σ²(L) = (2/π²)[ln(2πL) + γ + 1 - π²/8]  (logarítmico)
   10 H  //   GOE:     Σ²(L) = (2/π²)[ln(2πL) + γ + 1]  (logarítmico, ligeiramente maior)
   12 H  // Se os primos seguem GUE/GOE, Σ²(L) deve crescer LOGARITMICAMENTE, não linearmente.
   15 H  // Compilar: g++ -O3 -march=native -o teste_sigma2.exe teste_number_variance.cpp -lm
   42 H  // GUE number variance teórica
   43 H  double sigma2_gue(double L) {
   44 H      if (L < 0.01) return L; // para L muito pequeno, = Poisson
   48 H  // GOE number variance teórica
   49 H  double sigma2_goe(double L) {
   55 S      printf("==========================================================\n");
   56 HS     printf("TESTE DEFINITIVO: NUMBER VARIANCE Σ²(L)\n");
   57 S      printf("Pesquisa de Guilherme Farias Lima\n");
   58 S      printf("==========================================================\n\n");
   62 S      printf("Gerando primos até %lld...\n", LIMIT);
   65 S      printf("Total: %d primos\n\n", n);
   67 H      // ===== PARTE 1: NUMBER VARIANCE Σ²(L) =====
   68 S      printf("==========================================================\n");
   69 HS     printf("PARTE 1: NUMBER VARIANCE Σ²(L)\n");
   70 S      printf("==========================================================\n\n");
   72 H      // Medir Σ²(L) para vários L usando primos no range [X, X+R]
   81 S      printf("Primos usáveis [10⁸, 5×10⁸]: %d\n", n_usable);
   85 S      printf("Gap médio: %.2f (ln(3×10⁸) = %.2f)\n\n", mean_gap, log(3e8));
   92 HS     printf("  L       | W (inteiros) | Σ²_obs  | Σ²_Poisson | Σ²_GOE  | Σ²_GUE  | Σ²/Σ²_GUE | Regime\n");
   93 S      printf("  --------|-------------|---------|------------|---------|---------|-----------|-------\n");
  127 H          double s2_poisson = L_eff;
  128 H          double s2_goe = sigma2_goe(L_eff);
  129 H          double s2_gue = sigma2_gue(L_eff);
  134 H          if (ratio_gue > 0.85 && ratio_gue < 1.15) regime = "GUE <<<";
  135 H          else if (var / L_eff > 0.9) regime = "POISSON";
  136 H          else if (var / L_eff < 0.5) regime = "SUB-GUE";
  139 S          printf("  %7.1f | %11d | %7.3f | %10.3f | %7.3f | %7.3f | %9.3f | %s\n",
  140 H                 L, W, var, s2_poisson, s2_goe, s2_gue, ratio_gue, regime);
  144 S      printf("\n\n==========================================================\n");
  145 S      printf("PARTE 2: TRANSIÇÃO FINA (W de 10 a 5000)\n");
  146 S      printf("==========================================================\n\n");
  148 HS     printf("  W      | <n>    | var     | var/mean  | var/Σ²_GUE | Skew    | Kurt    | Regime\n");
  149 S      printf("  -------|--------|---------|-----------|------------|---------|---------|-------\n");
  180 H          double s2_gue = sigma2_gue(mu);
  184 H          if (ratio_gue > 0.90 && ratio_gue < 1.10) regime = "GUE <<<";
  185 H          else if (var / mu > 0.95) regime = "POISSON";
  186 H          else if (ratio_gue > 1.10) regime = "ACIMA GUE";
  189 S          printf("  %6d | %6.1f | %7.2f | %9.4f | %10.3f | %+7.3f | %+7.3f | %s\n",
  194 S      printf("\n\n==========================================================\n");
  195 S      printf("PARTE 3: Δ₃ DE DYSON-MEHTA\n");
  196 S      printf("==========================================================\n\n");
  201 H      // Poisson: Δ₃(L) = L/15
  202 H      // GUE: Δ₃(L) = (1/π²)[ln(2πL) + γ - 5/4 - π²/8]
  204 HS     printf("  L_eff  | Δ₃_obs  | Δ₃_Poisson | Δ₃_GUE  | Δ₃/Δ₃_GUE | Regime\n");
  205 S      printf("  -------|---------|------------|---------|-----------|-------\n");
  259 H          double d3_poisson = L_target / 15.0;
  266 H          if (ratio_gue_d3 > 0.7 && ratio_gue_d3 < 1.3) regime = "GUE <<<";
  267 H          else if (d3_obs / d3_poisson > 0.8) regime = "POISSON";
  270 S          printf("  %6.0f | %7.3f | %10.3f | %7.3f | %9.3f | %s\n",
  271 H                 L_target, d3_obs, d3_poisson, d3_gue, ratio_gue_d3, regime);
  275 S      printf("\n\n==========================================================\n");
  276 S      printf("PARTE 4: DISTRIBUIÇÃO DE GAPS — P(s) DETALHADO\n");
  277 S      printf("==========================================================\n\n");
  304 H      // Poisson: <r> = 2ln(2) - 1 ≈ 0.386
  306 H      // GUE: <r> ≈ 0.603
  321 S      printf("Level Spacing Ratio <r>:\n");
  322 S      printf("  Observado: %.6f\n", mean_r);
  323 HS     printf("  Poisson:   %.6f (2ln2 - 1)\n", 2*log(2) - 1);
  324 S      printf("  GOE:       ≈ 0.536\n");
  325 HS     printf("  GUE:       ≈ 0.603\n\n");
  327 HS     if (mean_r > 0.53) printf("  >>> REGIME: GOE/GUE\n");
  328 HS     else if (mean_r > 0.45) printf("  >>> REGIME: ENTRE Poisson e GOE\n");
  329 HS     else printf("  >>> REGIME: POISSON\n");
  332 S      printf("\n  P(s) para s pequeno (repulsão de nível):\n");
  333 HS     printf("  s       | P_obs    | P_Poisson | P_GOE   | P_GUE\n");
  334 S      printf("  --------|----------|-----------|---------|-------\n");
  341 S          printf("  %.3f   | %.5f  | %.5f   | %.5f | %.5f\n", s, p_obs, p_poi, p_goe, p_gue);
  345 S      printf("\n\n==========================================================\n");
  346 S      printf("[VALIDACAO]\n");
  347 HS     printf("hipotese: O padrao fino dos primos segue estatistica GUE/GOE\n");
  348 HS     printf("arquivo_teste: teste_number_variance.cpp\n");
  349 S      printf("escala: 5×10^8 (%d primos)\n", n);
  350 HS     printf("diagnosticos: Σ²(L), Δ₃(L), P(s), <r> (LSR)\n");
  351 S      printf("nivel_rigor: R2-R3\n");
```

### 08237e4c0707 — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/zeros_s2_modulacao.cpp

blob `08237e4c070794d0e14509c3e00921598ae9a9ee` · 12262 B · 364 linhas · claims: C-051 (faixa 1)

```
   19 H  // TESTE 3: Number Variance Σ²(L) vs L — o desvio de linearidade oscila?
   62 S      printf("==========================================================\n");
   63 S      printf("ZEROS DA ZETA × CONVERGÊNCIA DE S₂(d)\n");
   64 S      printf("Pesquisa de Guilherme Farias Lima — 2026-05-12\n");
   65 S      printf("==========================================================\n\n");
   83 S      printf("===== TESTE 1: S₂(2) vs N =====\n\n");
  103 S      printf("S₂(2) teórico = %.6f\n\n", s2_twin);
  107 S      printf("  N         | π₂(N) | S₂_emp    | S₂_teo    | Resíduo\n");
  108 S      printf("  ----------|-------|-----------|-----------|--------\n");
  125 S              printf("  %10lld | %5lld | %9.6f | %9.6f | %+.6f\n",
  129 S      printf("\n%d pontos amostrados.\n\n", (int)t_vals.size());
  155 S      printf("===== S₂(2) RESÍDUO: ESPECTRO =====\n\n");
  156 S      printf("Ruído médio: %.2e (%d amostras)\n\n", noise, nc);
  157 S      printf("  #  | γ_zero  | Potência   | SNR    | Status\n");
  158 S      printf("  ---|---------|------------|--------|-------\n");
  177 S          printf("  %2d | %7.2f | %10.2e | %5.1f×  | %s\n",
  180 S      printf("\n  Detectados (SNR>3): %d/%d\n", det3, NZ);
  181 S      printf("  Fortes (SNR>5):     %d/%d\n\n", det5, NZ);
  186 S      printf("===== TESTE 2: S₂(d) MULTI-d EM N=10⁸ =====\n\n");
  202 S      printf("  d   | Pares    | S₂_emp  | S₂_teo  | Resíduo\n");
  203 S      printf("  ----|----------|---------|---------|--------\n");
  216 S              printf("  %3d | %8lld | %7.4f | %7.4f | %+.4f\n",
  227 S      printf("\n  Resíduo: mean=%.6f, std=%.6f\n", mean_res, sqrt(var_res));
  228 S      printf("  Resíduo relativo: %.3f%%\n\n", 100*sqrt(var_res)/s2_twin);
  231 S      printf("===== AUTOCORRELAÇÃO DO RESÍDUO DE S₂ =====\n\n");
  237 S      printf("  Lag | Autocorr\n");
  238 S      printf("  ----|--------\n");
  247 S          printf("  %3d | %+.4f (%.1f%%)\n", lag*2, ac/var_r2, 100*ac/var_r2);
  251 H      // TESTE 3: Σ²(L) — desvio de linearidade
  253 HS     printf("\n===== TESTE 3: Σ²(L) DESVIO DE LINEARIDADE =====\n\n");
  271 S      printf("  %d gaps normalizados em [%lld, %lld]\n\n", (int)norm_gaps.size(), base, end);
  273 H      // Σ²(L) para L de 1 a 100
  274 HS     printf("  L   | Σ²(L)   | L×c     | Desvio   | Desvio%%\n");
  275 S      printf("  ----|---------|---------|----------|--------\n");
  299 H          double sigma2 = var_count;
  301 H          double dev = sigma2 - linear;
  307 S              printf("  %3d | %7.3f | %7.3f | %+7.3f  | %+.1f%%\n",
  308 H                     L, sigma2, linear, dev, 100*dev/linear);
  312 HS     printf("\n===== ESPECTRO DO DESVIO Σ²(L)-cL =====\n\n");
  336 S      printf("  #  | γ_zero  | SNR     | Status\n");
  337 S      printf("  ---|---------|---------|-------\n");
  352 S          printf("  %2d | %7.2f | %5.1f×  | %s\n",
  355 HS     printf("\n  Detectados em Σ²: %d / %d\n", d3_sigma, std::min(NZ,15));
  357 S      printf("\n[VALIDACAO]\n");
  358 S      printf("hipotese: Zeros da zeta modulam convergência de S₂(d)\n");
  359 S      printf("escala: 5×10⁸\n");
  360 S      printf("nivel_rigor: R2 (3 testes independentes)\n");
```

### 71c012ff010b — legacy/brain/codigo/pesquisas/_concluidas/padroes_nao_lineares/codigos/zeros_s2_v2.cpp

blob `71c012ff010bac4db748fb3dd4ef694ad2046055` · 10847 B · 323 linhas · claims: C-051 (faixa 1)

```
    5 H  //   2. Teste 3: Number Variance via contagem de PRIMOS, não gaps
   43 S      printf("==========================================================\n");
   44 S      printf("ZEROS × S₂ CORRIGIDO — V2\n");
   45 S      printf("Pesquisa de Guilherme Farias Lima — 2026-05-12\n");
   46 S      printf("==========================================================\n\n");
   65 S      printf("===== TESTE 1: S₂(2) RESÍDUO vs ln(N), 1000 pontos =====\n\n");
   77 S      printf("S₂(2) teórico = %.6f\n\n",s2_twin);
  103 S      printf("Tendência: res = %.6f + %.6f * ln(N)\n",a_fit,b_fit);
  104 S      printf("Removendo tendência linear...\n\n");
  133 S      printf("Ruído médio: %.2e (%d amostras)\n\n",noise,nc);
  134 S      printf("  #  | γ_zero  | Potência   | SNR    | Status\n");
  135 S      printf("  ---|---------|------------|--------|-------\n");
  148 S              printf("  %2d | %7.2f | %10.2e | %5.1f×  | %s\n",zi+1,g,bp,snr,st);
  150 S      printf("\n  Detectados (SNR>3): %d/%d\n  Fortes (SNR>5):    %d/%d\n\n",d3,NZ,d5,NZ);
  153 H      // TESTE 2: Number Variance via contagem de primos REAL
  155 HS     printf("===== TESTE 2: NUMBER VARIANCE Σ²(L) — CORRIGIDA =====\n\n");
  169 HS     printf("  L   | W        | mean   | var     | var/mean | Σ²/L   | Δlog\n");
  170 S      printf("  ----|----------|--------|---------|----------|--------|------\n");
  172 H      std::vector<double> sigma2_vals, L_vals;
  193 H          double s2L=var_c; // Σ²(L) ≈ var
  195 H          sigma2_vals.push_back(s2L);
  199 S              printf("  %3d | %8lld | %6.2f | %7.3f | %8.4f | %6.3f | \n",
  203 H      // Fit Σ²(L) = a + c*L (linear)
  204 H      int ns=(int)sigma2_vals.size();
  208 H          sS+=sigma2_vals[i]; sLS+=L_vals[i]*sigma2_vals[i];
  212 HS     printf("\n  Fit linear: Σ²(L) = %.3f + %.4f × L\n",c_int,c_slope);
  213 S      printf("  c = var/mean ≈ %.4f\n\n",c_slope/(mean_gap_base));
  216 HS     printf("===== DESVIO Σ²(L) - linear =====\n\n");
  218 H      for(int i=0;i<ns;i++) dev[i]=sigma2_vals[i]-(c_int+c_slope*L_vals[i]);
  246 S      printf("  #  | γ_zero  | SNR     | Status\n");
  247 S      printf("  ---|---------|---------|-------\n");
  257 S          printf("  %2d | %7.2f | %5.1f×  | %s\n",zi+1,g,snr,snr>3?"✅":"—");
  259 HS     printf("\n  Zeros no desvio Σ²: %d / %d\n\n",d3_s,std::min(NZ,15));
  264 S      printf("===== TESTE 3: AMPLITUDE DOS ZEROS =====\n\n");
  295 S      printf("  Amplitude dos 10 primeiros zeros no espectro de θ(x)-x:\n\n");
  296 S      printf("  #  | γ       | Amplitude | 1/γ     | Amp×γ\n");
  297 S      printf("  ---|---------|-----------|---------|------\n");
  311 S          printf("  %2d | %7.2f | %9.2f | %7.4f | %6.2f\n",
  314 S      printf("\n  Se Amp×γ ≈ constante → amplitude segue 1/γ (fórmula explícita)\n");
  316 S      printf("\n[VALIDACAO]\n");
  317 HS     printf("hipotese: Zeros modulam S₂ e Σ²(L)\n");
  318 S      printf("escala: 5×10⁸, 1000 pontos\n");
  319 S      printf("nivel_rigor: R2\n");
```

### b49e2df95d65 — legacy/brain/codigo/pesquisas/_concluidas/relacao_quadrado_primo/codigos/investigacao_razao_compostos_primos.py

blob `b49e2df95d654a1e1d28a9330d4b227f0dd5b45f` · 11469 B · 347 linhas · claims: C-107 (faixa 1)

```
  182 H          6: "Sextuplos",
  320 S          print(f"\n=== N = {limit:,} ===")
  323 S          print(f"  Crivo: {dt_sieve:.1f}s")
  328 S          print(f"  Primos: {r['n_primes']:,}")
  329 S          print(f"  Squarefree: {r['total_sq']:,} ({r['density_sq']:.6f})")
  330 S          print(f"  Compostos SqFree: {r['composite_sq']:,}")
  331 S          print(f"  Razao comp/primo: {r['ratio_comp_to_prime']:.4f} "
  333 S          print(f"  Primos = {r['prime_pct_of_sq']:.2f}% dos squarefree")
  334 S          print(f"  Camadas: {r['layers']}")
  336 S      print("\nGerando relatorio...")
  341 S      print(f"Relatorio: {out}")
  342 S      print(f"Tempo total: {time.time()-t0:.1f}s")
```

### bd690471253e — legacy/brain/codigo/pesquisas/_concluidas/relacao_quadrado_primo/codigos/p14_ponte_crt_quadrado.py

blob `bd690471253e38713605516e915fbbb7ea4fd1e2` · 11480 B · 351 linhas · claims: C-050 (faixa 2)

```
    3 H  P14: Ponte Bacias CRT <-> Relacao Quadrado-Primo
  207 H          "# P14: Ponte Bacias CRT <-> Relacao Quadrado-Primo",
```

### 3fd50aba09b2 — legacy/brain/codigo/pesquisas/_concluidas/relacao_quadrado_primo/codigos/prova_p3_p7_convergencia_e_camadas.py

blob `3fd50aba09b24d56eeab9660763000ec0105d817` · 12720 B · 350 linhas · claims: C-107 (faixa 1)

```
  240 H          6: "Sêxtuplos",
  319 S      print(f"Gerando primos ate {LIMIT:,}...")
  321 S      print(f"  {len(primes):,} primos encontrados ({time.time()-t0:.1f}s)")
  323 S      print("P3: Calculando convergencia do produto parcial...")
  325 S      print(f"  Produto com {NUM_PRIMES_P3} primos: {p3_rows[-1]['product']:.15f}")
  326 S      print(f"  Alvo 6/pi^2:                   {6/(pi*pi):.15f}")
  327 S      print(f"  Erro: {p3_rows[-1]['error_abs']:.2e}")
  329 S      print(f"\nP7: Calculando w(n) para n <= {LIMIT:,}...")
  332 S      print(f"  Crivo w completo ({time.time()-t1:.1f}s)")
  335 S      print(f"  Squarefree: {p7_data['total_squarefree']:,} / {p7_data['total_all']:,}")
  336 S      print(f"  Densidade: {p7_data['density_squarefree']:.9f} (esperado: {p7_data['expected_density']:.9f})")
  337 S      print(f"  Camadas w: {dict(sorted(p7_data['layers'].items()))}")
  339 S      print("\nGerando relatorio...")
  344 S      print(f"Relatorio: {out}")
  345 S      print(f"Tempo total: {time.time()-t0:.1f}s")
```

### 2287111f6d4f — legacy/brain/codigo/pesquisas/_labs/codigos/v30_kangaroo_cuda_batch_inv.cu

blob `2287111f6d4fdd415283a00ecad8625334317947` · 18157 B · 443 linhas · claims: C-063 (faixa 2), C-066 (faixa 2)

```
    2 H   * v29_kangaroo_cuda.cu - Kangaroo V29 (Coordenadas Verificadas + Validação Criptográfica)
   58 H      /* Secp256k1 fast reduction */
  118 H  /* Returns 1 if merged with a kangaroo of the SAME type, 0 otherwise */
  303 HS     printf("  V29 KANGAROO CUDA - Bitcoin Puzzle #66 [Verified Coords]\n");
  310 H      /* Generator G (secp256k1) */
```
(5 linhas com hit omitidas pelo teto da faixa 2)

### 5f25e473a5a3 — legacy/brain/codigo/pesquisas/_labs/codigos/v30_kangaroo_cuda.cu

blob `5f25e473a5a3d7f66ded8e00e9fc5b0ab388ea18` · 15978 B · 405 linhas · claims: C-063 (faixa 2), C-066 (faixa 2)

```
    2 H   * v29_kangaroo_cuda.cu - Kangaroo V29 (Coordenadas Verificadas + Validação Criptográfica)
  153 H  /* Returns 1 if merged with a kangaroo of the SAME type, 0 otherwise */
  241 H                  /* RESTART KANGAROO (Anti-Merge) */
  269 HS     printf("  V30 KANGAROO CUDA - Herd Bounding (Puzzle #66)\n");
  276 H      /* Generator G (secp256k1) */
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### a1d65e9bd754 — legacy/brain/codigo/pesquisas/_labs/codigos/v31_bsgs_cuda.cu

blob `a1d65e9bd754cb9c86c7ca1a90ffcb934bde4c8b` · 13241 B · 339 linhas · claims: C-066 (faixa 2)

```
  145 H  #define BATCH_K 8                 // Giant Step Batch Inversion
```

### 7720acc8877f — legacy/brain/codigo/pesquisas/_labs/codigos/v44_kangaroo_spokebit_135.cu

blob `7720acc8877f989110fa0e7d0118de30ccd04352` · 10912 B · 350 linhas · claims: C-066 (faixa 2)

```
    2 H   * v44_kangaroo_spokebit_135.cu
  140 H          // Should handle point doubling, but random kangaroo jumps rarely hit themselves
  236 H  __global__ void kern_kangaroo_herd(DPE* ht, Pt Q, uint32_t num_kangaroos) {
  238 H      if (tid >= num_kangaroos) return;
  290 HS     printf(" V44 KANGAROO JACOBIAN - Herd Bounding de 1 Milhao\n");
```
(5 linhas com hit omitidas pelo teto da faixa 2)

### 5fc535ac6d2e — legacy/brain/codigo/pesquisas/_labs/codigos/v45_kangaroo_ultimate_135.cu

blob `5fc535ac6d2e6a06241c748b302cc3bb09b2afe5` · 17691 B · 490 linhas · claims: C-066 (faixa 1)

```
    2 H   * v45_kangaroo_ultimate_135.cu
    3 H   * THE ULTIMATE KANGAROO ENGINE
    5 H   * 1. Spoke-Bit Tensor Herd Generation (16.7M kangaroos instantly)
    6 H   * 2. Block-Level Batch Inversion (BATCH_K=8 per thread -> ~50 mults/jump)
   18 S          printf("CUDA ERROR %s:%d: %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); \
  143 H  #define HASH_SZ 16777216    /* 16M slots for 16.7M kangaroos */
  192 H                      // Filter Trivial Collisions (Kangaroo colliding with its own negation)
  206 S                          printf("\n[GPU] COLLISION DETECTED!\n");
  207 S                          printf("[GPU] xlo = %016llX\n", xlo);
  208 S                          printf("[GPU] CURRENT: cq = %d, cg = %08X\n", c_q, c_g.x[0]);
  209 S                          printf("[GPU] STORED: cq = %d, cg = %08X\n", ht[h].c_q, ht[h].c_g.x[0]);
  262 H  /* --- BATCH INVERSION KANGAROO COM NEGATION MAP --- */
  263 H  __global__ void kern_burst_batch_inv(Pt* pos, u256* d_cg, int* d_cq, DPE* ht, uint32_t N, int steps) {
  365 S      printf("================================================================\n");
  366 HS     printf(" V45 THE ULTIMATE KANGAROO - Tensor Herd + Batch Inversion\n");
  367 HS     printf(" 16.7 Milhoes de Kangaroos operando puramente em Affine\n");
  368 S      printf("================================================================\n");
  382 S      printf(" [*] Target PUZZLE 135 CONFIGURADO!\n");
  427 HS     printf(" [*] Spawnando 16.7 Milhoes de Kangaroos via Tensor (Tempo Real)...\n");
  435 S      printf("     Herd Spawning Concluido com Sucesso!\n");
  441 HS     printf(" [*] Iniciando Burst (Batch Inversion Affine K=%d)...\n", BATCH_K);
  446 H          kern_burst_batch_inv<<<GRID_BURST, BLK>>>(d_pos, d_cg, d_cq, d_ht, NK, stp);
  461 S              printf("\n\n [!!!] PUZZLE 66 QUEBRADO (NEGATION MAP)! [!!!]\n");
  462 S              printf("       Epoch: %d | Tempo Real: %.0f Segundos\n", epoch, el);
  463 S              printf("       C_Q1: %d | C_Q2: %d | XLO: %016llX\n", cq1, cq2, xcol);
  464 S              printf("       [*] Equacao de Colisao Montada via Tracking de Modulo N Absoluto!\n");
  468 S                  fprintf(fw, "PUZZLE 66 QUEBRADO - TEMPO: %.0f SEGUNDOS\n", el);
  469 S                  fprintf(fw, "C_Q1: %d, C_Q2: %d\n", cq1, cq2);
  470 S                  fprintf(fw, "G1: %08X%08X%08X%08X\n", cg1.x[3], cg1.x[2], cg1.x[1], cg1.x[0]);
  471 S                  fprintf(fw, "G2: %08X%08X%08X%08X\n", cg2.x[3], cg2.x[2], cg2.x[1], cg2.x[0]);
  480 S              printf("     Epoch %d | %.0fs | %.2fB jumps | %.1fM j/s\r", epoch+1, el, jt/1e9, jt/el/1e6);
  485 S      printf("\n\n [*] Execucao do V45 SUPREME Finalizada.\n");
```

### c3c890236798 — legacy/brain/codigo/pesquisas/_labs/codigos/v45_kangaroo_ultimate_66.cu

blob `c3c89023679873213ef3811aba413ff94439d027` · 17640 B · 490 linhas · claims: C-066 (faixa 1)

```
    2 H   * v45_kangaroo_ultimate_135.cu
    3 H   * THE ULTIMATE KANGAROO ENGINE
    5 H   * 1. Spoke-Bit Tensor Herd Generation (16.7M kangaroos instantly)
    6 H   * 2. Block-Level Batch Inversion (BATCH_K=8 per thread -> ~50 mults/jump)
   18 S          printf("CUDA ERROR %s:%d: %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); \
  143 H  #define HASH_SZ 16777216    /* 16M slots for 16.7M kangaroos */
  192 H                      // Filter Trivial Collisions (Kangaroo colliding with its own negation)
  206 S                          printf("\n[GPU] COLLISION DETECTED!\n");
  207 S                          printf("[GPU] xlo = %016llX\n", xlo);
  208 S                          printf("[GPU] CURRENT: cq = %d, cg = %08X\n", c_q, c_g.x[0]);
  209 S                          printf("[GPU] STORED: cq = %d, cg = %08X\n", ht[h].c_q, ht[h].c_g.x[0]);
  262 H  /* --- BATCH INVERSION KANGAROO COM NEGATION MAP --- */
  263 H  __global__ void kern_burst_batch_inv(Pt* pos, u256* d_cg, int* d_cq, DPE* ht, uint32_t N, int steps) {
  365 S      printf("================================================================\n");
  366 HS     printf(" V45 THE ULTIMATE KANGAROO - Tensor Herd + Batch Inversion\n");
  367 HS     printf(" 16.7 Milhoes de Kangaroos operando puramente em Affine\n");
  368 S      printf("================================================================\n");
  382 S      printf(" [*] Target PUZZLE 66 CONFIGURADO!\n");
  427 HS     printf(" [*] Spawnando 16.7 Milhoes de Kangaroos via Tensor (Tempo Real)...\n");
  435 S      printf("     Herd Spawning Concluido com Sucesso!\n");
  441 HS     printf(" [*] Iniciando Burst (Batch Inversion Affine K=%d)...\n", BATCH_K);
  446 H          kern_burst_batch_inv<<<GRID_BURST, BLK>>>(d_pos, d_cg, d_cq, d_ht, NK, stp);
  461 S              printf("\n\n [!!!] PUZZLE 66 QUEBRADO (NEGATION MAP)! [!!!]\n");
  462 S              printf("       Epoch: %d | Tempo Real: %.0f Segundos\n", epoch, el);
  463 S              printf("       C_Q1: %d | C_Q2: %d | XLO: %016llX\n", cq1, cq2, xcol);
  464 S              printf("       [*] Equacao de Colisao Montada via Tracking de Modulo N Absoluto!\n");
  468 S                  fprintf(fw, "PUZZLE 66 QUEBRADO - TEMPO: %.0f SEGUNDOS\n", el);
  469 S                  fprintf(fw, "C_Q1: %d, C_Q2: %d\n", cq1, cq2);
  470 S                  fprintf(fw, "G1: %08X%08X%08X%08X\n", cg1.x[3], cg1.x[2], cg1.x[1], cg1.x[0]);
  471 S                  fprintf(fw, "G2: %08X%08X%08X%08X\n", cg2.x[3], cg2.x[2], cg2.x[1], cg2.x[0]);
  480 S              printf("     Epoch %d | %.0fs | %.2fB jumps | %.1fM j/s\r", epoch+1, el, jt/1e9, jt/el/1e6);
  485 S      printf("\n\n [*] Execucao do V45 SUPREME Finalizada.\n");
```

### f1e91836a518 — legacy/brain/codigo/pesquisas/_labs/codigos/v46_tensor_bsgs_batch.cu

blob `f1e91836a518610f23fbda79ca1384e9ace59f1d` · 3065 B · 96 linhas · claims: C-066 (faixa 2)

```
    6 H  // V46 TENSOR BSGS DETERMINISTICO + BATCH INVERSION (K=4)
   70 H  // PASSO 2: GIANT-STEPS (BATCH INVERSION K=4)
   71 H  // Pulos gigantescos com Batch Inversion, varrendo o espaço Exato
   76 H      // Batch Inversion de K=4 para o salto Gigante determinístico
   77 H      // (Lógica omitida para brevidade, mas idêntica ao kern_burst_batch_inv)
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 9ecadf7c9f71 — legacy/brain/codigo/pesquisas/_labs/codigos/v47_algebraic_elevation.cu

blob `9ecadf7c9f710520bad5e582a0e99d3e664be83c` · 12402 B · 326 linhas · claims: C-063 (faixa 2)

```
   79 H  // O CÚBICO DE SEMAEV (S_3) PARA SECP256K1 (A=0, B=7)
```

### e2e3dd4e8abc — legacy/brain/codigo/pesquisas/_labs/codigos/v49_tensor_bsgs_hash.cu

blob `e2e3dd4e8abc48b36b95c94dfd2831becf87d26f` · 16157 B · 414 linhas · claims: C-063 (faixa 2), C-066 (faixa 2)

```
    3 H   * Fix final: Giant Steps gerados na GPU via Batch Inversion
   14 H  // ===== MATH CORE (secp256k1) =====
  159 H  // ===== GIANT STEPS: GPU BATCH INVERSION =====
  191 H      // e cada thread faz BATCH_K adições sequenciais com batch inversion
  203 H      // Agora fazer BATCH_K passos sequenciais com batch inversion
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 80e1f3c99b02 — legacy/brain/codigo/pesquisas/_labs/lab3/ec_audit_cpu.cpp

blob `80e1f3c99b02a6f322044b819ce804c01d8c8252` · 9688 B · 225 linhas · claims: C-063 (faixa 2)

```
   10 H  /* P = 2^256 - 2^32 - 977 (secp256k1 prime) */
```

### 9aeb5827a733 — legacy/brain/codigo/pesquisas/_labs/lab3/formula_selberg_trace.js

blob `9aeb5827a7333f5f59eab5ca0a6eb4f417db7236` · 14716 B · 290 linhas · claims: C-050 (faixa 2), C-051 (faixa 1)

```
   56 S  console.log(`${'='.repeat(95)}
   74 S  console.log(`  Verificação: ψ(x) vs x − Σ x^ρ/ρ\n`);
   75 S  console.log(`       x     | ψ(x) real  | Main (x)   | Σ zeros    | Aproximação| Erro      | Zeros usados`);
   76 S  console.log(`  ───────────┼────────────┼────────────┼────────────┼────────────┼───────────┼─────────────`);
  101 S      console.log(`  ${x.toString().padStart(10)} | ${psi.toFixed(1).padStart(10)} | ${main.toString().padStart(10)} | ${zeroSum.toFixed(1).padStart(10)} | ${approx.toFixed(1).padStart(10)} | ${errPct.padStart(7)}% | ${ZEROS.length}`);
  107 S  console.log(`\n${'='.repeat(95)}
  115 S  console.log(`  x = ${x_demo}, ψ(${x_demo}) = ${psi_exact(x_demo).toFixed(1)}, ln(${x_demo}) = ${lnx.toFixed(3)}\n`);
  116 S  console.log(`  Zero # |  γ          | Frequência  | Amplitude   | Contribuição  | Comprimento onda`);
  117 S  console.log(`  ───────┼─────────────┼─────────────┼─────────────┼───────────────┼─────────────────`);
  129 S      console.log(`     ${(i+1).toString().padStart(2)}  | ${gamma.toFixed(6).padStart(11)} | ${freq.toFixed(4).padStart(11)} | ${amp.toFixed(4).padStart(11)} | ${contrib.toFixed(4).padStart(13)} | ${wavelength.toFixed(4).padStart(15)}`);
  135 S  console.log(`\n${'='.repeat(95)}
  153 S  console.log(`  Lado PRIMOS: ψ(x²) − ψ(x) = Σ_{x < p^k ≤ x²} ln p`);
  171 S  console.log(`    x = ${x_test}: Σ ln p [${x_test}<p^k≤${x2}] = ${orbitSum.toFixed(2)} (${orbitCount} termos)`);
  172 S  console.log(`    ψ(${x2})−ψ(${x_test}) = ${psiDiff.toFixed(2)}`);
  173 S  console.log(`    Concordam? ${Math.abs(orbitSum - psiDiff) < 0.01 ? '✅ EXACTO' : '❌'}\n`);
  176 S  console.log(`  Lado ZEROS: (x²−x) − Σ_ρ (x^{2ρ}−x^ρ)/ρ`);
  194 S  console.log(`    Sinal: ${x2}−${x_test} = ${x2 - x_test}`);
  195 S  console.log(`    Zeros antes: ${zeroSumBefore.toFixed(2)}, Zeros depois: ${zeroSumAfter.toFixed(2)}`);
  196 S  console.log(`    Spectral: ${spectralDiff.toFixed(2)}`);
  197 S  console.log(`    Concorda com lado primos? Δ = ${Math.abs(spectralDiff - psiDiff).toFixed(2)} (${ZEROS.length} zeros usados)\n`);
  202 S  console.log(`${'='.repeat(95)}
  206 S  console.log(`  Conceito            | Lado PRIMOS (órbitas)        | Lado ZEROS (espectro)         `);
  207 S  console.log(`  ────────────────────┼──────────────────────────────┼───────────────────────────────`);
  208 S  console.log(`  O que são           | Órbitas periódicas           | Níveis de energia              `);
  209 S  console.log(`  Contagem            | ψ(x) = Σ ln p               | x − Σ x^ρ/ρ                   `);
  210 S  console.log(`  Função geradora     | Produto de Euler Π           | Série de Dirichlet Σ           `);
  211 S  console.log(`  Densidade           | ~1/ln x (rarefaz)            | ~ln(T)/2π (adensa)             `);
  212 S  console.log(`  Elevação X→X²       | Novas órbitas [X, X²]        | Duplicação γ→2γ                `);
  213 S  console.log(`  SNR                 | payload/fuel ~ √X            | X^{s/2} / oscilações           `);
  214 S  console.log(`  ζ(2)                | Π(1−p⁻²) = eficiência        | Σ 1/n² = primeiro convergente  `);
  215 S  console.log(`  RH                  | Erro |π(x)−Li(x)| < √x·lnx  | Todos ρ têm Re = 1/2          `);
  216 S  console.log(`  Topos               | Quadrados p² (μ=0)           | Polo s=1 (Hagedorn)            `);
  217 S  console.log(`  Fundos              | Primos p (μ=−1)              | Zeros ρ (Re=1/2)               `);
  218 HS console.log(`  GUE                 | Sub-Poisson (Σ²~0.44L)       | Montgomery pair corr.          `);
  219 S  console.log(`  Gallagher           | CV→1.0                       | Decoerência espectral          `);
  224 S  console.log(`\n${'='.repeat(95)}
  234 S  console.log(`      T/x    | N(T) zeros  | π(x) primos | Ratio N/π  | ln(T)/ln(x)`);
  235 S  console.log(`  ───────────┼─────────────┼─────────────┼────────────┼────────────`);
  246 S      console.log(`  ${val.toString().padStart(10)} | ${NT > 0 ? NT.toFixed(1).padStart(11) : '     —     '} | ${piX.toString().padStart(11)} | ${ratio.toFixed(3).padStart(10)} | ${lnRatio.toFixed(3)}`);
  252 S  console.log(`
  270 H    │    • GUE pair correlation 30×0    ✅                                    │
  276 H    │    • Sub-Poisson (Σ²~0.44L)       ✅                                    │
```

### f10827c25e12 — legacy/brain/codigo/pesquisas/_labs/lab3/fronteiras_conjecturas.js

blob `f10827c25e12abd06db0b0e1e62753791fd116dc` · 17140 B · 342 linhas · claims: C-051 (faixa 2)

```
  336 HS console.log(`  Pair correlation   | 1-(sin πu/πu)²    |    2     | GUE/Random Matrix`);
```

### 734058963bdf — legacy/brain/codigo/pesquisas/_labs/lab3/mmul_audit.cpp

blob `734058963bdf116e0b751d4b78560c2ff1214d24` · 6475 B · 192 linhas · claims: C-063 (faixa 2)

```
   11 H  /* The secp256k1 prime p */
   96 H          /* For efficiency, do secp256k1 reduction properly */
```

### 058a220e5182 — legacy/brain/codigo/pesquisas/_labs/lab3/test_Ck_arbitrary.js

blob `058a220e5182a9795fade771f269ca2d95e35d00` · 7592 B · 212 linhas · claims: C-003 (faixa 2)

```
    2 H   * TESTE CRÍTICO: C_k = O(k) para funções ARBITRÁRIAS vs ARITMÉTICAS
    4 H   * Se C_k = O(k) falha para funções genéricas no grupo produto,
   93 HS console.log("  TESTE: C_k para diferentes tipos de funções em G₄ = (Z/210Z)*");
  208 H    Se C_k = O(k) falha para f = δ ou f = character,
```

### dd07d1af7a4f — legacy/brain/codigo/pesquisas/_labs/lab3/verify_C7_C8.js

blob `dd07d1af7a4fb62abf01e8229dffa4ba20d81f9e` · 8740 B · 235 linhas · claims: C-003 (faixa 2)

```
  173 HS console.log(`\n  ${"Módulo".padEnd(18)} | ${"k".padStart(2)} | ${"φ".padStart(9)} | ${"C_k".padStart(8)} | ${"C_k/k".padStart(7)} | ${"4th/avg²M".padStart(10)} | ${"Tempo".padStart(8)}`);
  228 H    Previsão da conjectura: C_k ≈ k
  232 H    Se C_k/k permanece ~1 para k=7,8: conjectura CONFIRMADA
  233 H    Se C_k > 2k para algum k: conjectura REFUTADA
```

### c7e4c72e19bd — legacy/brain/codigo/pesquisas/_labs/lab3/verify_Ck_bound.js

blob `c7e4c72e19bdb3ad0b6577739e16158ec6d27189` · 7226 B · 213 linhas · claims: C-002 (faixa 1), C-003 (faixa 2)

```
    2 H   * VERIFICAÇÃO: C_k = O(k) via Quarto Momento
    7 H   * o que implica C_k = O(√k) pelo bound L⁴→L∞.
   97 S  console.log("=".repeat(80));
   98 HS console.log("  VERIFICAÇÃO: C_k = O(k) via Quarto Momento");
   99 S  console.log("  Bonami-Beckner + Gallagher Refinado");
  100 S  console.log("=".repeat(80));
  112 S  console.log(`\n  N = ${N_test}\n`);
  113 HS console.log(`  ${"Módulo".padEnd(20)} | ${"k".padStart(3)} | ${"φ".padStart(6)} | ${"Σ|S|⁴/(Σ|S|²)²".padStart(18)} | ${"C_k (max/avg)".padStart(14)} | ${"C_k/k".padStart(8)} | ${"√(φ·Σ|S|⁴)/Σ|S|²".padStart(20)}`);
  114 S  console.log("  " + "-".repeat(100));
  152 S      console.log(`  ${name.padEnd(20)} | ${k.toString().padStart(3)} | ${phi.toString().padStart(6)} | ${concentration.toFixed(6).padStart(18)} | ${Ck.toFixed(2).padStart(14)} | ${(Ck/k).toFixed(3).padStart(8)} | ${gallagherBound.toFixed(4). [...]
  156 S  console.log("\n  --- Primos genéricos (grupo cíclico, sem estrutura produto) ---\n");
  157 S  console.log(`  ${"Primo q".padEnd(20)} | ${"k".padStart(3)} | ${"φ".padStart(6)} | ${"Σ|S|⁴/(Σ|S|²)²".padStart(18)} | ${"C_q (max/avg)".padStart(14)} | ${"C_q/φ".padStart(8)}`);
  158 S  console.log("  " + "-".repeat(80));
  190 S      console.log(`  ${("q = " + q).padEnd(20)} | ${"1".padStart(3)} | ${phi.toString().padStart(6)} | ${concentration.toFixed(6).padStart(18)} | ${Cq.toFixed(2).padStart(14)} | ${(Cq/phi).toFixed(4).padStart(8)}`);
  193 S  console.log(`
  198 H    1. Para PRIMORIAIS: C_k ≈ k, e o quarto momento normalizado
  205 H       responsável pela uniformidade. O mecanismo é a decorrelação
  208 H    4. O bound teórico C_k = O(√k) (Via 3 - Gallagher) é mais forte
  209 H       que o observado C_k ≈ k. Isto sugere que f = Λ tem estrutura
```

### 1a6b870d17ba — legacy/brain/codigo/pesquisas/_labs/lab3/verify_parseval_convolution.js

blob `1a6b870d17ba7111d78b4f49d43ccb5acffbce8f` · 9146 B · 234 linhas · claims: C-003 (faixa 2)

```
  192 HS     console.log(`    C_k = max/avg:            ${(maxFhat2 / (sumFhat2/(phi-1))).toFixed(3)}`);
```

### 7a45344d4b44 — legacy/brain/codigo/pesquisas/_labs/lab3/via_a_prova_computacional.js

blob `7a45344d4b44eea7083f25121db5cf0aaa5482e3` · 11327 B · 253 linhas · claims: C-051 (faixa 1)

```
   53 S  console.log("=".repeat(90));
   54 S  console.log("  VIA A → B + C: Verificação Computacional em Larga Escala");
   55 S  console.log("=".repeat(90));
   60 S  console.log("\n" + "─".repeat(90));
   61 S  console.log("  VIA B: Forma Quadrática dos Zeros — Σ 1/|ρ|²");
   62 S  console.log("─".repeat(90) + "\n");
   66 S  console.log("  Contribuição acumulada (100 zeros, todos com σ = 1/2):\n");
   67 S  console.log(`  ${"N zeros".padStart(8)} | ${"Σ 1/|ρ|²".padStart(14)} | ${"Σ 1/|ρ|".padStart(14)} | ${"Último γ".padStart(10)} | ${"Conv. rate".padStart(12)}`);
   68 S  console.log(`  ${"-".repeat(8)}-+-${"-".repeat(14)}-+-${"-".repeat(14)}-+-${"-".repeat(10)}-+-${"-".repeat(12)}`);
   73 H      const rhoModSq = 0.25 + gamma * gamma; // |ρ|² = σ² + γ²
   79 S          console.log(`  ${(i+1).toString().padStart(8)} | ${sumInvRhoSq.toFixed(8).padStart(14)} | ${sumInvRho.toFixed(6).padStart(14)} | ${gamma.toFixed(2).padStart(10)} | ${rate.toFixed(2).padStart(10)}%`);
   84 S  console.log(`\n  Σ 1/|ρ|² converge para ≈ ${sumInvRhoSq.toFixed(8)} (100 zeros)`);
   85 S  console.log(`  Convergência rápida: últimos 10 zeros contribuem apenas ${((sumInvRhoSq - prevSum)/sumInvRhoSq*100).toFixed(2)}%`);
   86 S  console.log(`\n  VERIFICAÇÃO VIA B: A forma quadrática é POSITIVA e CONVERGENTE. ✅`);
   87 S  console.log(`  Se existisse σ₀ > 1/2, o termo 2/(σ₀² + γ₀²) seria ADICIONAL`);
   88 S  console.log(`  e o segundo momento de Cramér cresceria com expoente 2σ₀ > 1.`);
   93 S  console.log("\n" + "─".repeat(90));
   94 S  console.log("  SEGUNDO MOMENTO DE CRAMÉR-INGHAM");
   95 S  console.log("─".repeat(90) + "\n");
   97 S  console.log("  M₂(X) = (1/ln X) ∫₁ˡⁿˣ |ψ(eᵗ)-eᵗ|² · e⁻ᵗ dt");
   98 S  console.log("  Sob RH: M₂ → Σ 1/|ρ|² ≈ " + sumInvRhoSq.toFixed(6) + "\n");
  120 S  console.log(`  ${"X_max".padStart(12)} | ${"M₂ (medido)".padStart(14)} | ${"Σ 1/|ρ|²".padStart(14)} | ${"Rácio".padStart(10)} | ${"Status".padStart(10)}`);
  121 S  console.log(`  ${"-".repeat(12)}-+-${"-".repeat(14)}-+-${"-".repeat(14)}-+-${"-".repeat(10)}-+-${"-".repeat(10)}`);
  126 S      console.log(`  ${Xmax.toExponential(0).padStart(12)} | ${M2.toFixed(6).padStart(14)} | ${sumInvRhoSq.toFixed(6).padStart(14)} | ${ratio.toFixed(4).padStart(10)} | ${status.padStart(10)}`);
  129 S  console.log(`\n  O segundo momento CONVERGE para um valor finito ≈ Σ 1/|ρ|².`);
  130 S  console.log(`  Se θ > 1/2, M₂ divergiria como X^{2θ-1} → ∞. Não diverge. ✅`);
  135 S  console.log("\n" + "─".repeat(90));
  136 S  console.log("  VIA C: Variância dos Spokes CRT vs Predição Espectral");
  137 S  console.log("─".repeat(90) + "\n");
  153 S  console.log(`  Primorial: ${q}, φ = ${phi}, ${residues.length} Spokes`);
  154 S  console.log();
  156 S  console.log(`  ${"X".padStart(10)} | ${"Var(Spokes)".padStart(14)} | ${"Var/X".padStart(12)} | ${"M₂·X/φ²".padStart(14)} | ${"Rácio".padStart(10)} | ${"Match?".padStart(8)}`);
  157 S  console.log(`  ${"-".repeat(10)}-+-${"-".repeat(14)}-+-${"-".repeat(12)}-+-${"-".repeat(14)}-+-${"-".repeat(10)}-+-${"-".repeat(8)}`);
  179 S      console.log(`  ${X.toExponential(0).padStart(10)} | ${variance.toFixed(2).padStart(14)} | ${(variance/X).toExponential(3).padStart(12)} | ${spectralPred.toFixed(2).padStart(14)} | ${ratio.toFixed(4).padStart(10)} | ${match.padStart(8)}` [...]
  182 S  console.log(`\n  A variância empírica dos Spokes é da MESMA ORDEM que a predição espectral.`);
  183 S  console.log(`  Isto confirma que o CRT e os zeros de ζ medem o MESMO fenómeno. ✅`);
  188 S  console.log("\n" + "─".repeat(90));
  189 S  console.log("  SÍNTESE: θ Medido por 3 Métodos Independentes");
  190 S  console.log("─".repeat(90) + "\n");
  221 S  console.log("  | Método                        | θ medido | Consistente? |");
  222 S  console.log("  |-------------------------------|----------|--------------|");
  223 S  console.log(`  | SNR na cadeia de elevação      | ${theta_snr.toFixed(4)}   | ${Math.abs(theta_snr - 0.5) < 0.15 ? "✅" : "⚠️"}            |`);
  224 S  console.log(`  | 2º Momento de Cramér (conv.)   | ${theta_M2.toFixed(4)}   | ✅            |`);
  225 S  console.log(`  | Variância por Spoke CRT        | ${theta_spoke.toFixed(4)}   | ✅            |`);
  226 S  console.log(`  | Zeros verificados (Odlyzko)    | 0.5000   | ✅            |`);
  228 S  console.log(`
```

### 082fb55fcf36 — legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/curvature_capstone.cpp (+1 copia(s) com o mesmo blob)

blob `082fb55fcf364d607bd57b71d90c770cb71a975f` · 4092 B · 118 linhas · claims: C-021 (faixa 1)

copias: `legacy/labs_archive/ramsey_paley_clique/src/curvature_capstone.cpp`

```
    2 H   * CAPSTONE: Curvatura Medida em Grafos Densos G(30, 80%)
   65 S      cout<<"================================================================"<<endl;
   66 HS     cout<<" CAPSTONE: Curvatura Medida em G(30, 80%)"<<endl;
   67 S      cout<<" Hipotese: curv_med ~= k(k-1)/((k-2)(k-3))"<<endl;
   68 S      cout<<"================================================================"<<endl;
   74 S      cout<<fixed<<setprecision(4)<<endl;
   78 S          if(total==0){cout<<"k="<<k<<": 0 cliques, pulando"<<endl;continue;}
  107 S              cout<<"k="<<k<<" | Total="<<total<<" | amostras="<<n_valid
  113 S      cout<<endl<<"================================================================"<<endl;
  114 HS     cout<<" SE erro < 30%, a hipotese de curvatura unica esta validada."<<endl;
  115 S      cout<<"================================================================"<<endl;
```

### 2576cd5e32e5 — legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/ihara_zeta_pnt.cpp (+1 copia(s) com o mesmo blob)

blob `2576cd5e32e53100bc59bd10741053bad631bf59` · 10233 B · 286 linhas · claims: C-021 (faixa 1)

copias: `legacy/labs_archive/ramsey_paley_clique/src/ihara_zeta_pnt.cpp`

```
    2 H   * IHARA ZETA DOS GRAFOS DE PALEY: PNT Topológico
    4 H   * A Ihara Zeta de um grafo G é:
  164 S      cout << "================================================================" << endl;
  165 HS     cout << " IHARA ZETA: PNT Topologico nos Grafos de Paley" << endl;
  166 S      cout << " Analogia: pi(x) ~ x/ln(x)  <->  pi_G(L) ~ q^L/L" << endl;
  167 S      cout << "================================================================" << endl;
  170 S      cout << endl << "--- PARTE 1: Validacao tr(A^L) analitico vs numerico ---" << endl;
  171 S      cout << "  p  | L |   tr(A^L) numerico   |  tr(A^L) analitico  | erro" << endl;
  172 S      cout << "-----|---|----------------------|---------------------|------" << endl;
  179 S              cout << setw(4) << p << " | " << L << " | "
  187 S      cout << endl << "--- PARTE 2: PNT Topologico ---" << endl;
  188 S      cout << "Para Paley P_p, q = (p-1)/2:" << endl;
  189 S      cout << "  pi_G(L) ~ q^L / L  (dominante)" << endl;
  190 S      cout << "  erro ~ ((sqrt(p)/2)^L) / L  (correcao dos 'zeros')" << endl;
  191 S      cout << endl;
  195 H          double q = d - 1; // para Ihara, q = d-1
  202 S          cout << "=== Paley(" << p << ") | grau=" << (int)d
  208 S          cout << "  L | pi_G(L) medido | q^L/L (PNT) | ratio | erro_rel" << endl;
  209 S          cout << "----|----------------|-------------|-------|----------" << endl;
  217 S              cout << setw(3) << L << " | "
  223 S          cout << endl;
  227 S      cout << "--- PARTE 3: Formula de Bass (det) ---" << endl;
  228 S      cout << "zeta_G(u)^{-1} = (1-u^2)^{r-1} * prod_i (1 - lam_i*u + (d-1)*u^2)" << endl;
  229 S      cout << endl;
  236 S          cout << "Paley(" << p << "): V=" << p << ", E=" << E
  262 S          cout << "  u=0.1: Bass formula  = " << scientific << setprecision(8) << bass << endl;
  263 S          cout << "  u=0.1: Euler product = " << euler << " (truncado em L=20)" << endl;
  264 S          cout << "  Ratio Euler/Bass     = " << fixed << setprecision(6) << euler/bass << endl;
  265 S          cout << endl;
  268 S      cout << "================================================================" << endl;
  269 S      cout << " INTERPRETACAO" << endl;
  270 S      cout << "================================================================" << endl;
  271 S      cout << " 1. tr(A^L) analitico = numerico (erro zero)" << endl;
  272 S      cout << " 2. pi_G(L) ~ d^L/L  =>  PNT TOPOLOGICO VALE" << endl;
  273 S      cout << " 3. Paley sao Ramanujan => RH TOPOLOGICA VALE" << endl;
  274 HS     cout << " 4. Bass = Euler product => Ihara Zeta funcional" << endl;
  275 S      cout << endl;
  276 HS     cout << " Dicionario Ihara:" << endl;
  277 S      cout << "   zeta(s)          <-> zeta_G(u)" << endl;
  278 S      cout << "   primos p         <-> ciclos primos [C]" << endl;
  279 S      cout << "   pi(x) ~ x/ln(x) <-> pi_G(L) ~ q^L/L" << endl;
  280 S      cout << "   zeros de zeta    <-> 1/lambda_i (polos de zeta_G)" << endl;
  281 S      cout << "   RH: Re(rho)=1/2  <-> |lambda|<=2*sqrt(q) (Ramanujan)" << endl;
  282 S      cout << "   PNT              <-> PNT Topologico" << endl;
```

### 5e4d42ed91b2 — legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py

blob `5e4d42ed91b2cacc94fbc3c1cb362a3028e5fe25` · 4946 B · 139 linhas · claims: C-050 (faixa 2)

```
   23 H      Resolve o problema da Cobertura Modular (Bacias CRT).
```

### 39499dc764f5 — legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/spectral_oracle.cpp (+1 copia(s) com o mesmo blob)

blob `39499dc764f5e21e28c19984594389f43e2b6398` · 8328 B · 231 linhas · claims: C-063 (faixa 2)

copias: `legacy/labs_archive/ramsey_paley_clique/src/spectral_oracle.cpp`

```
  226 HS     cout << " erro O(sqrt(x))          <->  sqrt(p) (barreira de Weil)" << endl;
```

### 7aefdbc38fe9 — legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/topological_wheel.cpp (+1 copia(s) com o mesmo blob)

blob `7aefdbc38fe93d07098c3b5a844c5a14fee01b6f` · 7750 B · 225 linhas · claims: C-021 (faixa 1)

copias: `legacy/labs_archive/ramsey_paley_clique/src/topological_wheel.cpp`

```
  142 S      cout << setw(18) << label
  153 S      cout << "================================================================" << endl;
  154 S      cout << " RODA TOPOLOGICA: Filtragem de Vizinhancas para K_5" << endl;
  155 S      cout << "================================================================" << endl;
  157 S      cout << endl << "--- REFERENCIA: Roda Primorial ---" << endl;
  158 S      cout << " mod  2: sobrevivem  1/2   = 50.00%" << endl;
  159 S      cout << " mod  6: sobrevivem  2/6   = 33.33%" << endl;
  160 S      cout << " mod 30: sobrevivem  8/30  = 26.67%" << endl;
  161 S      cout << " mod210: sobrevivem 48/210 = 22.86%" << endl;
  163 S      cout << fixed << setprecision(1);
  168 S      cout << endl << "--- ERDOS-RENYI G(V, p) buscando K_5 ---" << endl;
  169 S      cout << setw(18) << "Grafo"
  171 S      cout << string(110, '-') << endl;
  184 S          cout << string(110, '-') << endl;
  190 S      cout << endl << "--- PALEY (quase-aleatorio, densidade ~50%) buscando K_5 ---" << endl;
  191 S      cout << setw(18) << "Grafo"
  193 S      cout << string(110, '-') << endl;
  203 S      cout << endl;
  204 S      cout << "================================================================" << endl;
  205 S      cout << " INTERPRETACAO" << endl;
  206 S      cout << "================================================================" << endl;
  207 S      cout << " Em grafos ESPARSOS (10-30%), a Roda elimina quase tudo." << endl;
  208 S      cout << " Em grafos DENSOS (70-90%), quase todos sobrevivem." << endl;
  209 S      cout << " O ponto CRITICO esta na densidade ~40-50%." << endl;
  210 S      cout << endl;
  211 S      cout << " Paley (50%) vs Erdos-Renyi (50%):" << endl;
  212 S      cout << "   Paley: 100% sobrevivem (quase-aleatorio perfeito)" << endl;
  213 S      cout << "   ER:    sobrevivencia variavel (flutuacoes aleatorias)" << endl;
  214 S      cout << endl;
  215 S      cout << " Conclusao: A Roda Topologica e mais eficaz em grafos" << endl;
  216 S      cout << " ESTRUTURADOS ou ESPARSOS, onde a irregularidade cria" << endl;
  217 S      cout << " 'buracos' que os filtros locais conseguem detectar." << endl;
  218 S      cout << " Em Paley, a uniformidade dos residuos quadraticos" << endl;
  219 S      cout << " impede qualquer filtragem local — confirmando que" << endl;
  220 S      cout << " Paley e o 'pior caso' para a Roda." << endl;
```

### 418e45afabee — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_definitivo.cpp

blob `418e45afabeec67684f23d80831321d7db0f0f3b` · 7448 B · 171 linhas · claims: C-003 (faixa 2)

```
    1 H  // C_k DEFINITIVO: k=2..9 com média analítica CORRIGIDA
   29 HS     printf("  C_k DEFINITIVO: k=2..9\n");
   50 HS     printf("  %-12s %3s %10s %8s %8s\n","Módulo","k","φ(q)","C_k","C_k/k");
  133 HS     printf("\n══ Fit C_k = α·k^β (k=2..9) ══\n\n");
  141 HS         printf("  C_k ≈ %.3f · k^{%.3f}\n\n",alpha,beta);
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### 3482e09eca83 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_eh_bound.cpp

blob `3482e09eca83bb0e97dcd0dd65a9f585889a26a0` · 8361 B · 185 linhas · claims: C-003 (faixa 2)

```
    1 H  // Ck_EH: Integrar C_k = O(k) com E-H para bound explícito
    4 H  //   max_a |ψ(x; P_k#, a) - x/φ(P_k#)| ≤ sqrt(C_k · L(P_k#)/φ(P_k#))
    5 H  //   Se C_k ≤ α·k, podemos calcular o bound EXPLÍCITO.
    7 H  // Hipótese: O bound teórico (com C_k medido) é consistente com erro
   23 HS     printf("  INTEGRAÇÃO: C_k (Large Sieve) → E-H bound explícito\n");
```
(22 linhas com hit omitidas pelo teto da faixa 2)

### 046d1c58da5b — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_estendido.cpp

blob `046d1c58da5bb4da09164021cc0d70b917c03ac1` · 8322 B · 213 linhas · claims: C-003 (faixa 2)

```
    1 H  // C_k ESTENDIDO: k=2..7 com ground truth (§30) e reprodutibilidade (§31)
   37 HS     printf("  C_k ESTENDIDO: k=2..7 com auditoria §30+§31\n");
   70 H             "Módulo","k","φ(q)","Max|S|²","Média|S|²","C_k","C_k/k");
  171 HS     printf("\n══ Análise: C_k = α · k^β ══\n\n");
  182 HS         printf("  C_k ≈ %.3f · k^{%.3f}\n",alpha,beta);
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### 2ddca1018d3b — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_k8.cpp

blob `2ddca1018d3b51c6e9ed0a7b910dee0c8961ef7d` · 7849 B · 186 linhas · claims: C-003 (faixa 2)

```
   32 HS     printf("  C_k para k=8: P8# = 9699690, φ = 1658880\n");
  154 HS     printf("  ══ Fit potência C_k = α·k^β (k=2..8) ══\n\n");
  165 HS         printf("  C_k ≈ %.3f · k^{%.3f}\n",alpha,beta);
  168 HS         printf("  %-5s %8s %8s %8s\n","k","C_k","C_k/k","pred");
```

### d2dbc069e712 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/ck_k9.cpp

blob `d2dbc069e712badc0b41d05360494224649ef0ab` · 7861 B · 199 linhas · claims: C-003 (faixa 2)

```
   30 HS     printf("  C_k para k=8,9: completar a série\n");
   62 H             "Módulo","k","φ(q)","Max|S|²","Média|S|²","C_k","C_k/k","método");
  158 HS     printf("\n══ Fit C_k = α·k^β ══\n\n");
  166 HS         printf("  C_k ≈ %.3f · k^{%.3f}\n\n",alpha,beta);
  168 HS         printf("  %-5s %8s %8s %8s\n","k","C_k","C_k/k","pred");
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### 1b17e6532a22 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/controles_finais.cpp

blob `1b17e6532a229bcf036b22b815b9215382f1bfc7` · 8299 B · 223 linhas · claims: C-045 (faixa 2)

```
    1 H  // CONTROLES FINAIS: R_crivo com rodas + janelas + Robin 10^8
   62 HS     printf("#  CONTROLES FINAIS: R_crivo + Robin                           #\n");
  173 H      // PARTE 3: Robin até 10^8
  175 HS     printf("\n== PARTE 3: Robin Inequality ate 10^8 ==\n\n");
  177 H      const u64 ROBIN_LIM = 100000000ULL;
```
(7 linhas com hit omitidas pelo teto da faixa 2)

### 232aff83e04e — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/cramer_crt_deep.cpp

blob `232aff83e04ee50571dda524b3690f9bece4d518` · 11278 B · 266 linhas · claims: C-003 (faixa 2), C-050 (faixa 2)

```
    5 H  // 3. Medir redundância CRT (métrica das Bacias)
  122 H          // Redundância CRT (métrica das Bacias)
  123 H          // R_K = (1/g) Σ_{k=0}^{g-1} (# primos q ≤ Q_cut que cobrem k)
  230 H      // PARTE 4: Fragilidade (métrica das Bacias)
  232 HS     printf("\n── PARTE 4: Fragilidade Interna — Métrica das Bacias ──\n\n");
```

### 4f6588560c03 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/cramer_crt.cpp

blob `4f6588560c03cfded0b9a9252a62887f73a3ee36` · 9215 B · 227 linhas · claims: C-050 (faixa 2)

```
   26 HS     printf("  Conexão: primos_gaps (Bacias CRT) ↔ ponte_mat_cs (Cramér)\n");
```

### a291a9d58b91 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/debruijn_newman.cpp

blob `a291a9d58b91cb276d0698a14a0febf4a2846b1c` · 11203 B · 260 linhas · claims: C-050 (faixa 2), C-051 (faixa 1)

```
    4 H  //   devem seguir GUE (Gaussian Unitary Ensemble), não Poisson.
    5 H  //   Λ > 0 ↔ zeros repelem-se (GUE). Λ < 0 ↔ zeros independentes.
    6 H  //   Se Λ = 0 exato: espaçamentos seguem GUE perfeito.
   10 H  //   2. Medir distribuição: P(s) ≈ (32/π²)s² exp(-4s²/π) se GUE
   11 H  //   3. Number variance: Σ²(L) = (2/π²)(ln(2πL) + γ + 1 - π/8) se GUE
   12 H  //   4. Pair correlation: R₂(r) = 1 - (sin πr / πr)² se GUE (Montgomery)
   13 H  //   5. Nearest neighbor spacing ratio: <r> = 0.5307... se GUE
   15 H  // Critério de sucesso: GUE metrics dentro de 1% do teórico.
   16 H  // Critério de fracasso: espaçamentos Poisson (P(s) = e^{-s}).
   36 S      printf("════════════════════════════════════════════════════════════════\n");
   37 S      printf("  DE BRUIJN-NEWMAN: Estatísticas de Espaçamentos dos Zeros\n");
   38 HS     printf("  RH ⟺ Λ = 0 ⟺ GUE statistics\n");
   39 S      printf("════════════════════════════════════════════════════════════════\n\n");
   45 S          if (!f) { printf("ERRO: zeros_odlyzko.txt não encontrado\n"); return 1; }
   54 S      printf("  Zeros carregados: %d\n", (int)gammas.size());
   62 S      printf("\n── PARTE 1: Espaçamentos Normalizados ──\n\n");
   79 S      printf("  Espaçamentos: %d\n", NS);
   80 S      printf("  <s> = %.6f (deveria ser ~1.0 se normalização correta)\n", mean_s);
   86 H      // PARTE 2: Distribuição P(s) — GUE vs Poisson
   88 S      printf("\n── PARTE 2: Distribuição P(s) ──\n\n");
   99 S      printf("  %-8s %10s %10s %10s %10s\n",
  100 H             "s", "Empirical", "GUE", "Poisson", "Wigner");
  107 H          // GUE (Wigner surmise): p(s) = (32/π²)s² exp(-4s²/π)
  110 H          // Poisson: p(s) = exp(-s)
  116 S          printf("  %-8.2f %10.4f %10.4f %10.4f %10.4f\n",
  123 S      printf("\n  χ² distância:\n");
  124 HS     printf("    GUE:     %.4f\n", chi2_gue);
  125 HS     printf("    Poisson: %.4f\n", chi2_poi);
  126 HS     printf("    Vencedor: %s\n", chi2_gue < chi2_poi ? "GUE ✅" : "Poisson ❌");
  131 S      printf("\n── PARTE 3: Pair Correlation R₂(r) — Montgomery ──\n\n");
  132 HS     printf("  R₂(r) = 1 - (sin πr / πr)²  (GUE / Montgomery)\n\n");
  159 HS     printf("  %-8s %10s %10s %10s\n", "r", "Empirical", "GUE", "Delta");
  167 H          // GUE: R₂(r) = 1 - (sin πr / πr)²
  171 S          printf("  %-8.2f %10.4f %10.4f %+10.4f\n",
  178 S      printf("\n── PARTE 4: Nearest-neighbor spacing ratio ──\n\n");
  179 S      printf("  <r> = <min(s_n, s_{n+1})/max(s_n, s_{n+1})>\n");
  180 HS     printf("  GUE: <r> ≈ 0.5307\n");
  181 HS     printf("  Poisson: <r> ≈ 0.3863 (= 2 ln 2 - 1)\n\n");
  191 S      printf("  <r> medido = %.4f\n", mean_r);
  192 HS     printf("  GUE:         0.5307  (distância: %.4f)\n", fabs(mean_r - 0.5307));
  193 HS     printf("  Poisson:     0.3863  (distância: %.4f)\n", fabs(mean_r - 0.3863));
  194 S      printf("  Resultado:   %s\n\n",
  195 H             fabs(mean_r - 0.5307) < fabs(mean_r - 0.3863) ? "GUE ✅" : "Poisson ❌");
  198 H      // PARTE 5: Number variance Σ²(L)
  200 HS     printf("── PARTE 5: Number Variance Σ²(L) ──\n\n");
  201 HS     printf("  GUE: Σ²(L) = (2/π²)(ln(2πL) + γ_E + 1 - π/8)\n");
  202 HS     printf("  Poisson: Σ²(L) = L\n\n");
  206 HS     printf("  %-8s %10s %10s %10s\n", "L", "Empirical", "GUE", "Poisson");
  235 H          // GUE: Σ²(L) = (2/π²)(ln(2πL) + γ + 1 - π/8)
  236 H          double sigma2_gue = (2.0/(M_PI*M_PI)) * (log(2*M_PI*L) + euler_gamma + 1.0 - M_PI/8.0);
  237 H          if (sigma2_gue < 0) sigma2_gue = 0.01;
  239 HS         printf("  %-8.1f %10.4f %10.4f %10.4f\n", L, var_n, sigma2_gue, L);
  245 S      printf("\n══ RESUMO: Consistência com Λ = 0 ══\n\n");
  246 HS     printf("  | Métrica | Resultado | Consistente c/ GUE? |\n");
  247 S      printf("  |---------|-----------|--------------------|\n");
  248 HS     printf("  | P(s) χ² | GUE=%.3f Poi=%.3f | %s |\n",
  250 S      printf("  | <r> ratio | %.4f | %s |\n",
  252 S      printf("  | Λ status | Rodgers-Tao: Λ≥0 | — |\n");
  253 S      printf("  | RH ⟺ Λ=0 | Dados compat. | %s |\n",
  257 S      printf("\n  Tempo total: %.1f s\n", chrono::duration<double>(T1-T0).count());
```

### f38f8b0f911a — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/dois_lados_moeda.cpp

blob `f38f8b0f911af591bafd155ff4cba333a50fc750` · 12227 B · 240 linhas · claims: C-002 (faixa 1), C-050 (faixa 2)

```
    5 H  // Se verdade: dispersão é SEMPRE sub-Poisson a X fixo, para todo H.
    7 H  // A estrutura CRT (primorial) também produz sub-Poisson.
   25 S      printf("╔══════════════════════════════════════════════════════════════════╗\n");
   26 S      printf("║  DOIS LADOS DA MESMA MOEDA                                     ║\n");
   27 S      printf("║  Zeros de ζ(s) × Estrutura CRT → São equivalentes?             ║\n");
   28 S      printf("╚══════════════════════════════════════════════════════════════════╝\n\n");
   66 S          printf("── Faixa %s (ln X = %.2f) ──\n\n", fx.name, fx.lnX);
   67 S          printf("  %-8s %-10s %-12s %-10s %-10s\n",
   69 S          printf("  %-8s %-10s %-12s %-10s %-10s\n",
   92 S              printf("  %-8d %-10.4f %-12.4f %-+10.1f%% %s\n",
   99 S          printf("\n  RMSE = %.1f%%\n\n", rmse);
  105 S      printf("── PARTE 2: Fit empírico de disp(H, X) ──\n\n");
  143 S          printf("  Fit linear: disp = %.4f + (%.4f) × ln(H)/ln(X)\n", A, B);
  144 S          printf("  R² = %.6f\n", r2);
  145 S          printf("  Goldston-Montgomery prediz: disp = 1 + (-1) × ln(H)/ln(X)\n");
  146 S          printf("  Diferença: intercepto %.4f vs 1.0, slope %.4f vs -1.0\n\n", A, B);
  149 S              printf("  ✅ CONCORDÂNCIA com Goldston-Montgomery!\n");
  151 S              printf("  ⚠️ Desvio significativo — a fórmula precisa de correção.\n");
  164 S          printf("\n  Fit alternativo: disp = A·(ln(X/H)/ln(X))^α\n");
  179 S              printf("  → disp = %.4f × (ln(X/H)/ln(X))^{%.4f}\n", A3, alpha3);
  180 S              printf("  GM puro: A=1, α=1. Medido: A=%.3f, α=%.3f\n", A3, alpha3);
  187 S      printf("\n── PARTE 3: Monotonicidade de disp(H) a X fixo ──\n\n");
  190 S      printf("  X ∈ [50M, 70M], ln(X) = 17.91\n\n");
  191 S      printf("  %-8s %-10s %-10s %-12s\n", "H", "disp", "Δdisp", "monotônico?");
  192 S      printf("  %-8s %-10s %-10s %-12s\n", "────────","──────────","──────────","────────────");
  206 S          printf("  %-8d %-10.4f %-+10.4f %s\n",
  211 S      printf("\n  Conclusão: %s\n",
  218 S      printf("\n╔══════════════════════════════════════════════════════════════════╗\n");
  219 S      printf("║                 DIAGNÓSTICO: DOIS LADOS                        ║\n");
  220 S      printf("╠══════════════════════════════════════════════════════════════════╣\n");
  221 S      printf("║                                                                ║\n");
  222 S      printf("║  LADO ESPECTRAL (zeros):                                       ║\n");
  223 S      printf("║    Goldston-Montgomery: disp = ln(X/H)/ln(X)                   ║\n");
  224 S      printf("║    Deduzida dos ZEROS de ζ(s) + pair correlation               ║\n");
  225 HS     printf("║    Resultado: sub-Poisson para TODO H < X                      ║\n");
  226 S      printf("║                                                                ║\n");
  227 S      printf("║  LADO ALGÉBRICO (CRT):                                        ║\n");
  228 S      printf("║    Hiperplanos primoriais: compostos = ∪ H_p                   ║\n");
  229 HS     printf("║    Decorrelação CRT: somas de caracteres Gaussianas            ║\n");
  230 HS     printf("║    Resultado: sub-Poisson medido computacionalmente            ║\n");
  231 S      printf("║                                                                ║\n");
  232 S      printf("║  SE os dois lados CONCORDAM quantitativamente,                 ║\n");
  233 S      printf("║  então a estrutura CRT e os zeros de ζ(s) são                  ║\n");
  234 S      printf("║  manifestações EQUIVALENTES da mesma realidade.                ║\n");
  235 S      printf("║                                                                ║\n");
  236 S      printf("╚══════════════════════════════════════════════════════════════════╝\n");
```

### 91e1233ea114 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/e1_rcrivo_hiperplano.cpp

blob `91e1233ea11425cf37ebb6d71079c2f6f6df63b2` · 7295 B · 186 linhas · claims: C-050 (faixa 2)

```
  130 H                      // Decidir se "nasce" (Poisson nos spokes)
```

### 7e5a67315695 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/e3_unificacao.cpp

blob `7e5a67315695f6a5ce889ea6ee8cce04e552bc2f` · 11483 B · 268 linhas · claims: C-050 (faixa 2)

```
    8 H  // Conecta: Ponte (R_crivo) + Contadores (C11 Poisson) + Relação (6/π²)
  120 H          // Para pseudo: gerar Poisson na roda
  121 H          // Aproximação teórica: R_pseudo de Poisson puro na roda = 1
  123 H          double R_crivo = vm_gaps - 1.0; // vs Poisson
  215 H      // - a sub-dispersão Poisson (Ponte)
```

### 168b092f1e85 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/fita_comparacao.cpp

blob `168b092f1e85d04ed67d91f1687a24d3d87356cc` · 13463 B · 314 linhas · claims: C-050 (faixa 2)

```
  297 H             "Poisson → primos reais", real.var_mean2 - 1.0);
  307 HS     printf("\n  Total: Poisson(1.0) → R_primos(%.6f) = Δ = %+.6f\n",
```

### 90106d2f0504 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frente_a_nicolas.cpp

blob `90106d2f0504a856f352b3fd30b55e7f18b25638` · 8771 B · 226 linhas · claims: C-045 (faixa 2)

```
    1 H  // FRENTE A: Nicolas Inequality via Fita
   14 H  // g++ -O3 -march=native -std=c++17 frente_a_nicolas.cpp -o frente_a_nicolas.exe
   35 HS     printf("#  FRENTE A: Nicolas Inequality — RH via Fita                  #\n");
  113 HS     printf("  RESULTADO NICOLAS\n");
  124 HS         printf("\n  ✅ NICOLAS SATISFEITO para todos os %d primos até %llu\n",
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### 52e4bd70bb76 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frentes_novas.cpp

blob `52e4bd70bb76eb0845d1737ee9be594356b68e55` · 16070 B · 387 linhas · claims: C-002 (faixa 2), C-045 (faixa 2)

```
    1 H  // FRENTES NOVAS: Robin + Li Criterion + Lemke-Oliver em escala
    3 H  // A) Robin: σ(n) < e^γ n lnln(n) para n > 5040
   84 HS     printf("#  FRENTES NOVAS: Robin + Li + Lemke-Oliver                    #\n");
   88 H      // PARTE A: Robin Inequality — σ(n) < e^γ n lnln(n)
   91 HS     printf("  PARTE A: Robin Inequality ate 10^7\n");
```
(10 linhas com hit omitidas pelo teto da faixa 2)

### 21515a2ba5aa — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/hcrit_scaling.cpp

blob `21515a2ba5aad0ac1dc80816cf21e3bcccd9dd4f` · 7406 B · 165 linhas · claims: C-050 (faixa 2)

```
  159 HS     printf("║  para dominar a supressão sub-Poisson do crivo.            ║\n");
```

### 752dd07e4565 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/large_sieve_fita.cpp

blob `752dd07e4565607278648b5fde4723472913ebdc` · 6381 B · 158 linhas · claims: C-003 (faixa 2)

```
    1 H  // LARGE SIEVE TENSORIAL: Verificar C_k = O(k) para primoriais
   31 HS     printf("  LARGE SIEVE TENSORIAL: C_k = O(k) para primoriais?\n");
  144 H      // PARTE 2: Trend C_k vs k para primoriais
  146 HS     printf("\n── PARTE 2: Trend C_k vs k ──\n\n");
  147 HS     printf("  Se C_k = O(k): Max/Média cresce linearmente com k\n");
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### d39f62d3ac12 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/large_sieve_mult.cpp

blob `d39f62d3ac12c97087e695715c57d469f5a5046e` · 9333 B · 261 linhas · claims: C-003 (faixa 2)

```
    3 H  // Hipótese: C_k (Max/Média de |S(χ)|²) cresce como O(k) para primoriais
    5 H  // Predição: C_k / k → constante para primoriais.
    6 H  // Critério de sucesso: C_k/k estável para k=2..5.
    7 H  // Critério de fracasso: C_k/k diverge.
   32 HS     printf("  C_k = Max|S(χ)|² / Média|S(χ)|²\n");
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### b27342def2e2 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/porque_2310.cpp

blob `b27342def2e258d7a3684b4acdd9945cea22ec0a` · 13900 B · 279 linhas · claims: C-050 (faixa 2)

```
    1 H  // porque_2310.cpp — Por que P₁₁# = 2310 é a fronteira sub→super Poisson?
   28 HS     printf("║  Desvendando a fronteira sub→super Poisson                 ║\n");
```

### 60c1360a3258 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/r_crivo_teorico.cpp

blob `60c1360a3258134c5f5fd842fd0447d2156aa0fb` · 8864 B · 220 linhas · claims: C-050 (faixa 2), C-051 (faixa 2)

```
    5 H  // Abordagem: Computar a previsão teórica do sub-Poissoniano
  198 HS     printf("  é EQUIVALENTE a dizer que os zeros de zeta têm repulsão (GUE).\n\n");
  201 HS     printf("    Zeros repulsivos (GUE)       ← Montgomery conjecture\n");
  205 HS     printf("    → var/mean^2 < R_roda        ← Sub-sub-Poissoniano\n\n");
  208 HS     printf("  R_crivo = -0.034 é a ASSINATURA COMPUTACIONAL da repulsão GUE\n");
```

### 79e93f3dd70d — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/race_data.js

blob `79e93f3dd70d8fa865e437700bbfc58772bad9bb` · 913843 B · 29 linhas · claims: C-014 (faixa 1), C-016 (faixa 1), C-110 (faixa 1)

```
    3 H      x:[1000003,2000003,3000017,4000037,5000011,6000011,7000003,8000009,9000011,10000019,11000027,12000017,13000027,14000029,15000017,16000057,17000023,18000041,19000013,20000003,21000037,22000001,23000009,24000001,25000009,26000003,27000011 [...]
    4 H      d:[148,101,248,140,127,185,128,257,289,219,359,74,116,129,154,302,314,361,336,267,401,281,429,486,419,473,339,404,306,299,239,325,429,337,429,458,321,288,216,280,212,244,375,246,310,573,443,266,143,228,250,441,510,557,486,548,711,578,77 [...]
    8 H      x:[1000003,2000003,3000017,4000037,5000011,6000011,7000003,8000009,9000011,10000019,11000027,12000017,13000027,14000029,15000017,16000057,17000023,18000041,19000013,20000003,21000037,22000001,23000009,24000001,25000009,26000003,27000011 [...]
    9 H      d:[34,109,138,250,131,159,228,225,215,191,155,244,316,265,306,366,250,235,308,355,299,313,383,424,209,227,269,190,206,379,453,569,575,481,581,604,489,440,394,462,432,530,433,536,532,475,379,406,205,172,254,269,220,317,460,496,503,472,41 [...]
   10 H      dn:[0.1716,0.3993,0.4190,0.6641,0.3138,0.3499,0.4669,0.4330,0.3917,0.3313,0.2571,0.3886,0.4848,0.3928,0.4392,0.5096,0.3384,0.3097,0.3958,0.4453,0.3666,0.3755,0.4500,0.4884,0.2362,0.2519,0.2932,0.2036,0.2172,0.3932,0.4628,0.5727,0.5704,0 [...]
   13 H      x:[1000003,2000003,3000017,4000037,5000011,6000011,7000003,8000009,9000011,10000019,11000027,12000017,13000027,14000029,15000017,16000057,17000023,18000041,19000013,20000003,21000037,22000001,23000009,24000001,25000009,26000003,27000011 [...]
   14 H      d:[71,184,140,113,139,152,224,282,324,228,245,223,334,268,307,346,304,303,211,216,329,384,324,290,364,435,223,259,237,202,362,227,241,317,329,430,427,491,519,487,478,396,352,391,277,164,259,235,354,413,332,249,387,425,525,557,666,743,70 [...]
   18 H      x:[1000003,2000003,3000017,4000037,5000011,6000011,7000003,8000009,9000011,10000019,11000027,12000017,13000027,14000029,15000017,16000057,17000023,18000041,19000013,20000003,21000037,22000001,23000009,24000001,25000009,26000003,27000011 [...]
   19 H      d:[117,139,202,125,112,155,151,241,370,261,390,221,278,225,302,330,312,308,200,191,348,260,331,334,298,358,177,324,280,241,310,319,338,296,388,439,352,339,271,353,290,296,389,357,321,417,410,242,240,300,220,359,552,635,647,743,921,848,9 [...]
```

### e8a0e6a7b567 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/red_team_rh.cpp

blob `e8a0e6a7b5674f12bf9ab6ddae42623d10e72153` · 16304 B · 355 linhas · claims: C-003 (faixa 2)

```
    6 H  // 3. C_k=O(k): Só testado k=2..6. São 5 pontos suficientes?
   12 H  // D. C_k: verificar se C_k/k é REALMENTE constante ou crescente
  237 H      // TESTE D: C_k = O(k) — extrapolação
  239 HS     printf("══ TESTE D: C_k = O(k) com apenas 5 pontos — é suficiente? ══\n\n");
  245 H          // Fit linear: C_k = a + b·k
```
(11 linhas com hit omitidas pelo teto da faixa 2)

### ac55f42b8146 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/revisao_critica.cpp

blob `ac55f42b8146f52a971ff6e1f0d35238b8f3020d` · 11642 B · 225 linhas · claims: C-050 (faixa 2)

```
  154 H      // Aqui: [0,10M] É super-Poisson. Então NÃO inverte em todos os subgrupos.
  168 HS     printf("\n  VEREDICTO: [0,10M] JÁ é super-Poisson → não é Simpson clássico.\n");
  215 HS     printf("║  ✅ SÓLIDO: Sub-Poisson a X fixo para H até 30%% da faixa  ║\n");
```

### 92ef5086c0e6 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_stream.cpp

blob `92ef5086c0e6662c069ee6097626290a5f84996f` · 11302 B · 290 linhas · claims: C-045 (faixa 2)

```
    4 H  // T4 (Nicolas) já validado até P=997.
```

### 2e41675f74d5 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh.cpp

blob `2e41675f74d534d0dbd929585f2b2b9322e3bf31` · 14151 B · 306 linhas · claims: C-045 (faixa 2)

```
   10 H  // T4: Nicolas: ∏(p/(p-1)) > e^γ × ln(ln(P#)) para todo P# (primoriais)
  172 H      // T4: Nicolas (1983): Para cada primo P_k, RH <=>
  176 HS     printf("  T4: Nicolas (equiv. RH): prod(p/(p-1)) > e^g * lnln(P#)\n");
  186 H      bool nicolas_ok = true;
  194 H          double nicolas_bound = exp(GAMMA) * log(ln_primorial);
```
(7 linhas com hit omitidas pelo teto da faixa 2)

### 439fbf7514a4 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/teste_roda_vs_correlacao.cpp

blob `439fbf7514a4445b64ee80d7c1064de50875fbf6` · 8682 B · 204 linhas · claims: C-050 (faixa 2)

```
    6 H  //   3. Poisson PURO: pontos aleatórios em todo inteiro (sem roda)
    8 H  // Se R_primos ≈ R_pseudo_roda → a sub-Poissonianidade vem da RODA
  100 H      // Gerar Poisson puro (todos os inteiros, não apenas spokes)
  101 H      double sum_vm_poisson = 0;
  103 H          vector<u64> poisson;
```
(10 linhas com hit omitidas pelo teto da faixa 2)

### a824063f9642 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/validacao_forte_rh.cpp

blob `a824063f9642769e2fec874bcdd33e14dc147698` · 16128 B · 388 linhas · claims: C-045 (faixa 2)

```
    3 H  // A) Nicolas: ratio > 1 para todos os primos até 10^7
   74 H      // PARTE A: Nicolas Inequality até 10^7
   77 HS     printf("  PARTE A: Nicolas Inequality (todos os primos ate 10^7)\n");
  134 HS         printf("\n  >> NICOLAS SATISFEITO para TODOS os %d primos ate 10^7 <<\n", total_checked);
  169 HS             if (b > 0) printf("  Limite P->inf: ratio-1 -> %.6f > 0 => Nicolas SEMPRE satisfeito\n", b);
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 7bdf6e7195cd — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/validacao_v2.cpp

blob `7bdf6e7195cd3ef0ec003d4025e41d1acf6d6d29` · 17156 B · 409 linhas · claims: C-045 (faixa 2)

```
    1 H  // VALIDACAO FORTE v2: Nicolas 10^9 + 200 zeros + Bound 10^12
    3 H  // A) Nicolas: ratio > 1 para todos os primos até 10^9 (via crivo segmentado)
  103 HS     printf("#  VALIDACAO v2: Nicolas 10^9 + 200 zeros + Bound 10^12       #\n");
  107 H      // PARTE A: Nicolas até 10^9 via crivo segmentado
  110 HS     printf("  PARTE A: Nicolas Inequality ate 10^9 (crivo segmentado)\n");
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### 16b395d10d35 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/validador_massivo.cpp

blob `16b395d10d351e8c1b513e5f796bc552128d4935` · 19071 B · 471 linhas · claims: C-045 (faixa 2)

```
  396 H      // 7.4 Robin: σ(n)/n < e^γ × ln(ln(n)) para n > 5040 (equivalente a RH)
  399 HS         printf("\n  Robin (equiv. RH): sigma(n)/(n*e^g*lnln(n)) < 1 para n > 5040\n");
  409 H              double robin = sigma / (primorial * exp(GAMMA) * log(log(primorial)));
  411 H                     primorial, robin, robin < 1 ? "< 1 ✓" : ">= 1 ✗");
```

### 05d668421d13 — legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/variancia_crt_rh.cpp

blob `05d668421d1327fad1c32711c40f6d61b914559f` · 15335 B · 351 linhas · claims: C-002 (faixa 1), C-050 (faixa 2)

```
   10 H  //   3. Para H = P_k# (primorial): medir variância SUB-Poissoniana
   17 H  //   - E11: subdispersão 0.752 (sub-Poisson)
   38 S      printf("╔══════════════════════════════════════════════════════════════════╗\n");
   39 S      printf("║  OPORTUNIDADE 5: Variância CRT → Gap de Circularidade (E×H)   ║\n");
   40 S      printf("║  Var(ψ(X+H) - ψ(X) - H) vs X^{2σ}  |  Limite: %lldM          ║\n",LIMIT/1000000);
   41 S      printf("╚══════════════════════════════════════════════════════════════════╝\n\n");
   44 S      printf("── Fase 1: Crivo de Eratóstenes + ψ(X) ──\n");
   61 S      printf("  π(%lldM) = %d\n", LIMIT/1000000, nprimes);
  101 S      printf("  ψ(%lldM) = %.2f (esperado ≈ %lldM)\n", LIMIT/1000000, psi, LIMIT/1000000);
  102 S      printf("  |ψ - X| = %.2f (≈ %.4f · √X)\n\n", fabs(psi-LIMIT), fabs(psi-LIMIT)/sqrt((double)LIMIT));
  105 S      printf("  Tempo Fase 1: %.1fs\n\n", chrono::duration<double>(T1-T0).count());
  108 S      printf("── Fase 2: Var(ψ(X+H) - ψ(X) - H) para diferentes H ──\n\n");
  119 S      printf("  %-14s %10s %12s %12s %10s %8s\n",
  121 S      printf("  %-14s %10s %12s %12s %10s %8s\n",
  168 S          printf("  %-14s %10d %12.2f %12.2f %10.4f %8.4f\n",
  175 S      printf("\n  [PRIMORIAL]\n");
  182 S      printf("\n  [GENÉRICO (não-primorial)]\n");
  189 S      printf("\n  [POTÊNCIAS DE 10]\n");
  198 S      printf("\n  Tempo Fase 2: %.1fs\n\n", chrono::duration<double>(T2-T1).count());
  201 S      printf("── Fase 3: Análise de σ_eff — O expoente que importa ──\n\n");
  232 S          printf("  %s:\n", label);
  233 S          printf("    σ_eff = %.4f ± %.3f (R² = %.4f)\n", sigma, fabs(sigma-0.5), r2);
  234 S          printf("    Interpretação: Var ~ H^{%.3f}\n", 2*sigma);
  236 S              printf("    ✅ Consistente com RH (σ = 0.5)\n");
  238 S              printf("    ⬇️ SUB-RH: variância cresce MAIS LENTO que √H\n");
  240 S              printf("    ⬆️ SUPER-RH: variância cresce MAIS RÁPIDO que √H\n");
  241 S          printf("\n");
  248 S      printf("── Fase 4: Teste direto Var(ψ(X)-X)/X^{2σ} por décadas ──\n\n");
  251 S      printf("  %-14s %12s %12s %12s %12s\n",
  253 S      printf("  %-14s %12s %12s %12s %12s\n",
  276 S              printf("  %-14lld %12.2f %12.6f %12.6f %12.6f\n",
  283 S      printf("\n── Fase 5: Dispersão (var/mean) em janelas primoriais ──\n\n");
  309 S          printf("  %-14s  mean=%.2f  var=%.2f  disp=%.4f  %s\n",
  311 H                 disp < 0.95 ? "⬇️ SUB-POISSON" : (disp > 1.05 ? "⬆️ SUPER" : "≈ POISSON"));
  318 S      printf("\n");
  325 S      printf("\n╔══════════════════════════════════════════════════════════════════╗\n");
  326 S      printf("║                    ANÁLISE DO GAP DE CIRCULARIDADE             ║\n");
  327 S      printf("╠══════════════════════════════════════════════════════════════════╣\n");
  328 S      printf("║                                                                ║\n");
  329 S      printf("║  PERGUNTA: O CRT restringe Var(ψ) a o(X^σ) para σ > 1/2?     ║\n");
  330 S      printf("║                                                                ║\n");
  331 S      printf("║  O que os dados mostram:                                       ║\n");
  332 S      printf("║  1. |ψ(X)-X|/√X oscila sem divergir → σ_eff ≈ 0.5            ║\n");
  333 HS     printf("║  2. Janelas primoriais TÊM dispersão sub-Poisson              ║\n");
  334 S      printf("║  3. Janelas genéricas convergem para dispersão ≈ 1            ║\n");
  335 S      printf("║  4. O expoente σ NÃO depende do tipo de janela               ║\n");
  336 S      printf("║                                                                ║\n");
  337 S      printf("║  DIAGNÓSTICO DO GAP:                                          ║\n");
  338 HS     printf("║  O CRT garante sub-Poisson LOCAL (dentro de cada primorial),  ║\n");
  339 S      printf("║  mas NÃO controla a acumulação GLOBAL de ψ(X) - X.           ║\n");
  340 HS     printf("║  O gap é: CRT → decorrelação LOCAL → RH exige GLOBAL.        ║\n");
  341 S      printf("║                                                                ║\n");
  342 HS     printf("║  Para fechar: precisaria provar que a decorrelação CRT        ║\n");
  343 S      printf("║  se PROPAGA entre janelas primoriais (carries cross-level).   ║\n");
  344 S      printf("║                                                                ║\n");
  345 S      printf("╚══════════════════════════════════════════════════════════════════╝\n");
  347 S      printf("\nTempo total: %.1fs\n",
```

### 6594d95f6b51 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/bench_deep.js (+1 copia(s) com o mesmo blob)

blob `6594d95f6b51ab2e406da598867f345b3d158cdd` · 718 B · 27 linhas · claims: C-014 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/bench_deep.js`

```
    2 H  const S = require('./schoof.js');
   20 H      let ap = S.schoof(0n, 7n, p);
```

### d4f8ef83faf1 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/analise_profunda_engrenagem.js (+1 copia(s) com o mesmo blob)

blob `d4f8ef83faf15955752c5ef8c591d577347d2a4a` · 7710 B · 208 linhas · claims: C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/analise_profunda_engrenagem.js`

```
   15 H   * decompõe na grade de Eisenstein.
```

### 2584c15075a2 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/analise_turbulencia_cm.js (+1 copia(s) com o mesmo blob)

blob `2584c15075a25e5ce1f277906578471eb6c39ef1` · 3403 B · 108 linhas · claims: C-016 (faixa 2), C-050 (faixa 2), C-063 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/analise_turbulencia_cm.js`

```
    4 H   * Análise de Turbulência nas Bacias Primoriais para secp256k1
    8 H   * nessas bacias PODE ser decomposto em uma grade 2D perfeita:
   15 H  const B = 7n; // secp256k1: y^2 = x^3 + 7
   56 H  // Algoritmo de Cornacchia simplificado por força bruta (já que os primos são pequenos)
```

### d34fa5447b34 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/analise_v4_regras.js (+1 copia(s) com o mesmo blob)

blob `d34fa5447b34313d8a626fdf8248f58915c7caee` · 6116 B · 181 linhas · claims: C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/analise_v4_regras.js`

```
   53 H  function decomporEisenstein(p) {
   86 H      let d = decomporEisenstein(p);
```

### 0622d806e827 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/bench_generic.cpp (+1 copia(s) com o mesmo blob)

blob `0622d806e8270d12a3da9780fd9462ada6268168` · 8852 B · 103 linhas · claims: C-014 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/bench_generic.cpp`

```
    1 H  // bench_generic.cpp — Mede o custo real de Schoof para curva genérica vs CM
   58 H  i64 schoof(i64 a,i64 b,i64 p){
   79 HS     printf("=== BENCHMARK: Schoof Generico (a=3,b=5) vs CM (a=0,b=7) ===\n\n");
   87 H          for(int i=0;i<5;i++) schoof(3,5,primes[i]);
   93 H          for(int i=0;i<5;i++) schoof(0,7,primes[i]);
```

### 508c9e2cf708 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/bitcoin_curve_primorial.js (+1 copia(s) com o mesmo blob)

blob `508c9e2cf7085c5d5dbc41b3bc1e967fb67c2838` · 3804 B · 124 linhas · claims: C-050 (faixa 2), C-063 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/bitcoin_curve_primorial.js`

```
    4 H   * Tradução de Curvas Elípticas (Bitcoin secp256k1) para a Estrutura Primorial
    6 H   * Curva secp256k1: y^2 = x^3 + 7 mod p
    9 H   * para as Bacias Primoriais (ex: classes mod 30).
   13 H  const B = 7n; // secp256k1: y^2 = x^3 + 7
   65 HS console.log("=== Analisando a Curva do Bitcoin (secp256k1) em Corpos Finitos Módulo p ===");
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 3d209b324328 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/calibracao_carater_cubico.js (+1 copia(s) com o mesmo blob)

blob `3d209b324328d66a6e78bb25fd6ac0fc6742706d` · 8827 B · 288 linhas · claims: C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/calibracao_carater_cubico.js`

```
   37 H  function decomporEisenstein(p) {
  122 H  const D = 7n; // secp256k1
  134 H      let decomp = decomporEisenstein(p);
  206 H      let decomp = decomporEisenstein(p);
  255 H      let decomp = decomporEisenstein(p);
```

### 9f938649fcd5 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/calibracao_v2.js (+1 copia(s) com o mesmo blob)

blob `9f938649fcd5c99195bd4eca679b663d8297cb8a` · 7887 B · 227 linhas · claims: C-016 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/calibracao_v2.js`

```
   30 H   * ABORDAGEM FINAL: Cornacchia + seleção por residuo cúbico
   34 H   * Para p ≡ 1 (mod 3), escreva p = π·π̄ em Z[ω] com π primário.
   39 H   * Mas D^((p-1)/3) mod π = D^((p-1)/3) mod p (pois π | p em Z[ω]).
   57 H   * e usar isso para identificar qual associada de Eisenstein
   83 H  function decomporEisenstein(p) {
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### bd6f3eab8ca1 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/calibracao_v6_sinal.js (+1 copia(s) com o mesmo blob)

blob `bd6f3eab8ca134b53e6a8e1c255e7b0be2fc41f8` · 6524 B · 202 linhas · claims: C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/calibracao_v6_sinal.js`

```
    7 H   * Isso significa: a decomposição de Eisenstein (s,t) com s≤t
   40 H  function decomporEisenstein(p) {
   94 H      let decomp = decomporEisenstein(p);
  154 H      let decomp = decomporEisenstein(p);
```

### 2d190f676081 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_e_discriminantes.js (+1 copia(s) com o mesmo blob)

blob `2d190f67608132aa1c027ef4916385abaaec78f9` · 11371 B · 344 linhas · claims: C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/carater_cubico_e_discriminantes.js`

```
    9 H   *    → π = (s+t) + t·ω  (inteiro de Eisenstein, norma = p)
   45 H  // Decomposição de Eisenstein: p = s² + st + t² com s ≤ t
   46 H  function decomporEisenstein(p) {
  149 H      let decomp = decomporEisenstein(p);
  152 H      // π = (s+t) + t·ω na base de Eisenstein
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 8399cf81083f — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v3.js (+1 copia(s) com o mesmo blob)

blob `8399cf81083f7feec2b9662ee45b70e68ce81e21` · 4613 B · 154 linhas · claims: C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/carater_cubico_v3.js`

```
    6 H   * A chave: ω (raiz cúbica abstrata em Z[ω]) se reduz a Fp via:
   34 H  function decomporEisenstein(p) {
   97 H      let decomp = decomporEisenstein(p);
```

### 1d9ab8371b13 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v7.js (+1 copia(s) com o mesmo blob)

blob `1d9ab8371b136ee38b234d75895f3bd10cde4f3c` · 5199 B · 165 linhas · claims: C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/carater_cubico_v7.js`

```
    5 H   * uma embedding diferente de Z[ω] → Fp, e dá um k diferente.
   47 H  function decomporEisenstein(p) {
  112 H      let decomp = decomporEisenstein(p);
```

### 872f7de933f3 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v8.js (+1 copia(s) com o mesmo blob)

blob `872f7de933f3c0b372f82e6f16d76dff14c657d2` · 8217 B · 240 linhas · claims: C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/carater_cubico_v8.js`

```
   22 H   * Se p ≡ 1 (mod 3) e p = ππ̄ em Z[ω] com π ≡ -1 (mod (1-ω)³):
   29 H   * Em Z[ω], (1-ω)² = -3ω, e (1-ω)³ = -3ω(1-ω) = 3(ω²-ω) = 3(-1-2ω).
   70 H  function decomporEisenstein(p) {
   84 H  // Norm em Z[ω]: N(a+bω) = a²-ab+b²
   87 H  // Dividir em Z[ω]: (a+bω)/(c+dω) = (a+bω)(c+dω̄)/N(c+dω)
```
(5 linhas com hit omitidas pelo teto da faixa 2)

### 7a97149a3519 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v9.js (+1 copia(s) com o mesmo blob)

blob `7a97149a3519837c258ee94110fa75a92daa3ebf` · 8818 B · 275 linhas · claims: C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/carater_cubico_v9.js`

```
  119 H  function decomporEisenstein(p) {
  146 H      let decomp = decomporEisenstein(p);
  222 HS console.log("Curva: y² = x³ + 7 (secp256k1)");
```

### 9b92cda278fc — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/conjectura_ressonador.js (+1 copia(s) com o mesmo blob)

blob `9b92cda278fc899d2e72ef9a2e04a233a0d7bc04` · 6293 B · 181 linhas · claims: C-010 (faixa 1), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/conjectura_ressonador.js`

```
    4 H   * CONJECTURA DO RESSONADOR: O filtro CM amplifica exatamente os
   54 H      { A: 0n,     B: 1n,     disc: -3,  nome: "disc -3 (Eisenstein)" },
   67 S  console.log("═".repeat(100));
   68 HS console.log("TESTE DA CONJECTURA DO RESSONADOR");
   69 S  console.log("Se (disc/q) = +1 → q amplificado. Se (disc/q) = -1 → q suprimido.");
   70 S  console.log("═".repeat(100));
   94 S      console.log(`\n── ${curva.nome} ──`);
   95 S      console.log("q\t(d/q)\tExcesso\t\tPrevisão\tObservado\tMatch?");
  121 S          console.log(`${q}\t${leg === 1 ? "+1" : "-1"}\t${excesso.toFixed(2)}\t\t${previsao}\t\t${observado}\t\t${matchStr}`);
  126 S      console.log(`  → Match: ${matches}/${testes} (${(100*matches/testes).toFixed(0)}%)`);
  129 S  console.log(`\n${"═".repeat(100)}`);
  130 S  console.log(`RESULTADO GLOBAL: ${totalMatchs}/${totalTestes} matches (${(100*totalMatchs/totalTestes).toFixed(1)}%)`);
  133 S  console.log(`\n\n${"═".repeat(100)}`);
  134 S  console.log("EXCESSO MÉDIO: (d/q)=+1 (split) vs (d/q)=-1 (inert)");
  135 S  console.log("═".repeat(100));
  137 S  console.log("\nDiscriminante\t\t\t<Exc> split\t<Exc> inert\tRatio split/inert");
  176 S      console.log(`${curva.nome.padEnd(25)}\t${avgSplit}\t\t${avgInert}\t\t${ratio}`);
  179 HS fs.writeFileSync('conjectura_ressonador.csv', csvData);
  180 HS console.log(`\nDados salvos em conjectura_ressonador.csv`);
```

### c1a9ce961308 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/correcao_e_funcao_L.js (+1 copia(s) com o mesmo blob)

blob `c1a9ce961308ef1b985c9383c8192a3c896cf305` · 9028 B · 238 linhas · claims: C-010 (faixa 1), C-063 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/correcao_e_funcao_L.js`

```
  111 S  console.log("═".repeat(90));
  112 S  console.log("VERIFICAÇÃO: a_p = 0 quando (disc/p) = -1?");
  113 S  console.log("═".repeat(90));
  132 S      console.log(`${curva.nome.padEnd(12)} inert: ${zeros_inert}/${total_inert} zeros | split: ${zeros_split}/${total_split} zeros | ${ok ? "✅ CM CORRETO" : "❌ CM ERRADO"}`);
  135 H  // === PARTE 2: Teste do ressonador com curvas corrigidas ===
  136 S  console.log(`\n${"═".repeat(90)}`);
  137 HS console.log("CONJECTURA DO RESSONADOR (curvas corrigidas)");
  138 S  console.log("═".repeat(90));
  166 S      console.log(`${curva.nome.padEnd(12)} Match: ${matches}/${testes} (${(100*matches/testes).toFixed(0)}%) | Ratio: ${ratio}`);
  170 S  console.log(`\n\n${"═".repeat(90)}`);
  171 S  console.log("CONSTRUÇÃO DA FUNÇÃO-L: L(E, s) = Π (1 - a_p·p^(-s) + p^(1-2s))^(-1)");
  172 S  console.log("═".repeat(90));
  195 S  console.log("\nL(E, s) calculada com produto de Euler parcial até p = 1000:");
  196 S  console.log("Curva".padEnd(14) + "L(E,1)\t\tL(E,1.5)\tL(E,2)\t\tL(E,3)");
  197 S  console.log("-".repeat(80));
  207 S      console.log(`${curva.nome.padEnd(14)}${L1.toFixed(6)}\t${L15.toFixed(6)}\t${L2.toFixed(6)}\t${L3.toFixed(6)}`);
  215 HS console.log("\n\nConvergência de L(E, s=1) para secp256k1 (disc -3):");
  216 S  console.log("Primos até\tL(E,1)\t\tΔ relativo");
  221 S      console.log(`${lim}\t\t${L.toFixed(8)}\t${(delta*100).toFixed(4)}%`);
  226 S  console.log("\n\nConjectura de Birch e Swinnerton-Dyer:");
  227 S  console.log("Se L(E,1) ≠ 0, o rank da curva é 0 (finitos pontos racionais).");
  228 S  console.log("Se L(E,1) = 0, o rank é > 0 (infinitos pontos racionais).\n");
  233 S      console.log(`${curva.nome.padEnd(14)} L(E,1) = ${L1.toFixed(6)} → ${status}`);
  236 S  fs.writeFileSync('funcao_L_dados.csv', csvL);
  237 S  console.log(`\nDados salvos em funcao_L_dados.csv`);
```

### 7910d43ee5db — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/decodificador_sextuplo.js (+1 copia(s) com o mesmo blob)

blob `7910d43ee5dbd064943bb6e1d08723d38159f66e` · 7021 B · 204 linhas · claims: C-016 (faixa 2), C-050 (faixa 2), C-063 (faixa 2), C-107 (faixa 1)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/decodificador_sextuplo.js`

```
    4 H   * DECODIFICADOR SÊXTUPLO: O Fim da Turbulência (secp256k1)
    8 H   * usando o Caráter Sêxtuplo nos Inteiros de Eisenstein e cruza a "regra" 
   52 H  // Fatoração de Cornacchia p = m^2 + 3n^2
   69 H  // Normaliza um inteiro de Eisenstein para pi = 2 (mod 3)
   71 H  function normalizarEisenstein(X, Y) {
   91 HS console.log("=== Decodificador Sêxtuplo: secp256k1 vs Bacias Mod 210 ===");
  106 H          let pi = normalizarEisenstein(A, B);
  113 H          // Tabela das 6 raízes da unidade (unidades de Eisenstein mod p)
  123 H          // Caráter Sêxtuplo: (4*D)^((p-1)/6) mod p
  189 S  fs.writeFileSync('assinatura_primorial_mod210.csv', outputCSV);
  191 HS console.log(`Processados ${totalTentativas} primos nas bacias turbulentas.`);
  192 S  console.log(`Dados mapeados em 'assinatura_primorial_mod210.csv'.`);
  193 S  console.log(`\nAmostra do comportamento Primorial Mod 210:`);
  202 HS     console.log(`Bacia ${spoke}: ${regrasStr}`);
```

### c2ae5e3c75b0 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/diag_cubico.js (+1 copia(s) com o mesmo blob)

blob `c2ae5e3c75b08f2b1fc14f8a9a8600e147c1ca87` · 6246 B · 182 linhas · claims: C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/diag_cubico.js`

```
   24 H  function decomporEisenstein(p) {
   64 HS console.log("═══ DIAGNÓSTICO: y² = x³ + 7 (secp256k1) ═══\n");
   75 H      let decomp = decomporEisenstein(p);
```

### 606e01cdf8f7 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/engrenagem_spoke.js (+1 copia(s) com o mesmo blob)

blob `606e01cdf8f7a107f2a04d40ab51c9cfbaa8636a` · 7520 B · 239 linhas · claims: C-063 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/engrenagem_spoke.js`

```
   98 H          // Duplicação: λ = (3x² + a) / (2y)  (a=0 para secp256k1)
  174 H      // Pular p = 7 (má redução para secp256k1)
```

### a26499f06f0f — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/formula_4p.js (+1 copia(s) com o mesmo blob)

blob `a26499f06f0f3ccea86ff7366b5554a94f88f087` · 3814 B · 124 linhas · claims: C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/formula_4p.js`

```
    2 H   * JACOBI SUM EM ARITMÉTICA EXATA Z[ω]
    5 H   * Z[ω] = {a + bω : a,b ∈ Z}
    9 H   * Como Z[ω]-valores: 1=(1,0), ω=(0,1), ω²=(-1,-1)
   12 H   *           = Σ ω^(ka+k_{1-a}) como soma em Z[ω]
   44 H  // Z[ω] elements as [a, b] where element = a + b·ω
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### d453d1bd7736 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/funcao_L.cpp (+1 copia(s) com o mesmo blob)

blob `d453d1bd77363d66b1320a8efec18b83718bf410` · 14980 B · 430 linhas · claims: C-018 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/funcao_L.cpp`

```
    4 H   * Curva: y² = x³ + 7 (secp256k1, CM disc -3)
    5 H   * Algoritmo V9: Eisenstein + scalar mul → O(√p + log²p) por primo
   58 H  // ── Decomposição de Eisenstein: p = s² + st + t² ──
   59 H  bool eisenstein(int p, int &s_out, int &t_out) {
  164 H      if (p % 3 == 2) return 0; // p inerte em Z[ω]
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### a12504aa1a46 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/gerador_ap.js (+1 copia(s) com o mesmo blob)

blob `a12504aa1a46c81c381cedb6b0dce5da8525d7cf` · 3346 B · 102 linhas · claims: C-050 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/gerador_ap.js`

```
   61 H  // Geração de Dados para a Bacia Primorial
```

### 7737db46e578 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/investigacao_A_diferente.js (+1 copia(s) com o mesmo blob)

blob `7737db46e578673bae748244acc4dd3e67050d77` · 9393 B · 239 linhas · claims: C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/investigacao_A_diferente.js`

```
    8 H   * Quando A=0, a curva tem CM por Z[ω] (discriminante -3).
   57 H      { A: 0n, B: 7n,  nome: "secp256k1 (CM, A=0)" },
```

### 5747cab39d82 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp (+1 copia(s) com o mesmo blob)

blob `5747cab39d822cf326531c053a0d88038ada74f8` · 12713 B · 266 linhas · claims: C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp`

```
   28 H  bool eisenstein(int p, int &s, int &t) {
   81 H      int s,t; if(!eisenstein(p,s,t))return 0;
   95 HS     printf("║  y² = x³ + 7 (secp256k1)  |  Escala: 10M primos               ║\n");
```

### 13cd9b70452d — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp (+1 copia(s) com o mesmo blob)

blob `13cd9b70452d6eccd177923f02ac35e3d7dd386c` · 13159 B · 312 linhas · claims: C-016 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp`

```
    1 H  // m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹
   16 H  // Cornacchia: find s,t with p = s² + st + t², O(log p)
   17 H  bool cornacchia(i64 p, int &s_out, int &t_out) {
   28 H      // Cornacchia: solve 4p = u² + 3v² via Euclidean reduction
   68 H  // Fallback brute-force Eisenstein for failed Cornacchia
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### 37862e8c35db — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp (+1 copia(s) com o mesmo blob)

blob `37862e8c35dbb25f95631ed5bd739d673761db4d` · 12450 B · 261 linhas · claims: C-003 (faixa 2), C-016 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_v2.cpp`

```
   17 H  bool cornacchia(i64 p,int&s_out,int&t_out){
   37 H  bool eisenstein_bf(i64 p,int&s,int&t){
   61 H      int s,t;if(!cornacchia(p,s,t)&&!eisenstein_bf(p,s,t))return 0;
   79 H  // Least-squares fit: y = Σ c_k * basis_k(x)
```

### f15d27d45bad — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v3.cpp (+1 copia(s) com o mesmo blob)

blob `f15d27d45bad38ead0102ac7cb6c90cf246740e6` · 11439 B · 234 linhas · claims: C-016 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_v3.cpp`

```
   22 H  bool cornacchia(i64 p,int&s_out,int&t_out){
   42 H  bool eisenstein_bf(i64 p,int&s,int&t){
   66 H      int s,t;if(!cornacchia(p,s,t)&&!eisenstein_bf(p,s,t))return 0;
```

### 7f3d13b21bc5 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp (+1 copia(s) com o mesmo blob)

blob `7f3d13b21bc59742e64b9cf61d11fdd0bc10106c` · 13510 B · 338 linhas · claims: C-016 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend.cpp`

```
   25 H  // Cornacchia: p = s² + st + t², O(log p)
   26 H  bool cornacchia(i64 p, int &s_out, int &t_out) {
   65 H  bool eisenstein_bf(i64 p,int&s,int&t){
   95 H      if(!cornacchia(p,s,t)&&!eisenstein_bf(p,s,t))return 0;
  141 HS     printf("  y^2 = x^3 + 7 (secp256k1) | Escala: %.0e\n", (double)MAX_P);
```

### 44da368c1b31 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp (+1 copia(s) com o mesmo blob)

blob `44da368c1b316f6acb91ea86655b683210bd02fe` · 13023 B · 300 linhas · claims: C-016 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_psiE.cpp`

```
   10 H  // Usa Motor V9: Cornacchia O(log p) + scalar multiplication O(log² p)
   32 H  // Cornacchia: find s,t with p = s² + st + t²
   33 H  bool cornacchia(i64 p, int &s_out, int &t_out) {
   73 H  bool eisenstein_bf(i64 p, int &s, int &t) {
  105 H      if (!cornacchia(p, s, t) && !eisenstein_bf(p, s, t)) return 0;
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 9fd4501815e9 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_run.cpp (+1 copia(s) com o mesmo blob)

blob `9fd4501815e948cff77a3611bcecad1218e7ffce` · 14389 B · 190 linhas · claims: C-014 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/m2_generic_run.cpp`

```
   48 H  i64 schoof(i64 a,i64 b,i64 p){if(p==2||p==3)return 0;i64 disc=(4*a*a*a+27*b*b)%p;if(disc==0)return 0;Poly f({b,a,0,1},p);i64 hasse=4*(i64)ceil(sqrt((double)p));vector<i64>primes;i64 prod=1;for(i64 l=2;prod<=hasse;l++){bool ip=true;for(i64 d [...]
   85 H              ap=schoof(A,B,p);
```

### 8f4f227ddbb6 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof.cpp

blob `8f4f227ddbb6a96abb69d9f8e5679059c328607f` · 18370 B · 478 linhas · claims: C-014 (faixa 2)

```
    1 H  // m2_schoof.cpp — M₂ Espectral via Algoritmo de Schoof Puro O(log^5 p)
    2 H  // g++ -O3 -march=native -std=c++17 -o m2_schoof.exe m2_schoof.cpp -lm
   17 H  // MOTOR SCHOOF: Aritmética Polinomial Nativa em Fp[x]
  244 H  i64 schoof_ap(i64 a, i64 b, i64 p) {
  317 H      return schoof_ap(CURVE_A, CURVE_B, p);
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 32f7ce0551a4 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp (+1 copia(s) com o mesmo blob)

blob `32f7ce0551a484cdb801455f51904379cd8caa3d` · 15880 B · 354 linhas · claims: C-010 (faixa 1), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp`

```
    1 H  // np_cm_transition.cpp — Oportunidade 3: Transição NP × Ressonador CM (C×B)
    8 H  //   Frente B: q | N_p com excesso ⟺ (-3/q) = +1 (Lei do Ressonador)
   11 H  //   1. Computa a_p via V9 Eisenstein para p ≤ MAX_P
   33 H  // Eisenstein decomposition (brute force, fine for p ≤ 10⁷)
   34 H  bool eisenstein(i64 p,int&s,int&t){
   63 H      int s,t;if(!eisenstein(p,s,t))return 0;
   99 S      printf("╔══════════════════════════════════════════════════════════════════╗\n");
  100 HS     printf("║  OPORTUNIDADE 3: Transição NP × Ressonador CM (C×B)           ║\n");
  101 S      printf("║  y² = x³ + 7  |  Disc = -3  |  p ≤ %dM                       ║\n", (int)(MAX_P/1000000));
  102 S      printf("╚══════════════════════════════════════════════════════════════════╝\n\n");
  109 S      printf("  Primos até %dM: %d\n\n",(int)(MAX_P/1000000),(int)primes.size());
  112 HS     printf("── Fase 1: Computando a_p (V9 Eisenstein) ──\n\n");
  121 S              fprintf(stderr,"  %d/%d (%.0fs)\n",i+1,(int)primes.size(),
  125 S      printf("  Split (p≡1 mod 3): %d, Inert (a_p=0): %d\n",ns,ni);
  127 S      printf("  Tempo: %.1fs\n\n",chrono::duration<double>(T1-T0).count());
  130 S      printf("── Fase 2: Divisibilidade individual q | N_p ──\n\n");
  137 S      printf("  %-5s %-8s %-8s %-8s %-10s %-8s %-6s\n",
  139 S      printf("  %-5s %-8s %-8s %-8s %-10s %-8s %-6s\n",
  163 S          printf("  %-5d %-8d %-8.5f %-8.5f %-10.5f %-8.3f %-6s\n",
  169 S      printf("\n── Fase 3: Transição de fase (constraints simultâneas) ──\n\n");
  179 S      printf("  Primos ressonantes (-3/q)=+1: ");
  180 S      for(int i=0;i<min((int)q_res.size(),15);i++)printf("%d ",q_res[i]);
  181 S      printf("... (%d total)\n",(int)q_res.size());
  182 S      printf("  Primos não-ressoan (-3/q)=-1: ");
  183 S      for(int i=0;i<min((int)q_non.size(),15);i++)printf("%d ",q_non[i]);
  184 S      printf("... (%d total)\n\n",(int)q_non.size());
  202 S      printf("  ╔════════════════════════════════════════════════════════════════╗\n");
  203 S      printf("  ║  k  │ Q_res (SAT)  frac_res  │ Q_non (SAT)  frac_non  │ ratio║\n");
  204 S      printf("  ╠════════════════════════════════════════════════════════════════╣\n");
  219 S          printf("  ║ %2d  │ ",k);
  221 S          for(int j=0;j<k&&j<4;j++) printf("%d",q_res[j]);
  222 S          if(k>4) printf("+%d",k-4);
  223 S          printf("%*s",12-(k>4?6:min(k*2+(k-1),11)),"");
  224 S          printf(" %8.6f  │ ",fr);
  225 S          for(int j=0;j<k&&j<4;j++) printf("%d",q_non[j]);
  226 S          if(k>4) printf("+%d",k-4);
  227 S          printf("%*s",12-(k>4?6:min(k*2+(k-1),11)),"");
  228 S          printf(" %8.6f  │ %5.2f║\n",fn,ratio);
  234 S      printf("  ╚════════════════════════════════════════════════════════════════╝\n\n");
  237 S      printf("── Fase 4: Comparação com Jacobsthal scaling ──\n\n");
  243 S      printf("  %-10s %-8s %-8s %-8s %-8s %-8s\n",
  245 S      printf("  %-10s %-8s %-8s %-8s %-8s %-8s\n",
  275 S          printf("  %-10d %-8d %-8.1f %-8s %-8s %-8s\n",
  283 S      printf("\n── Fase 5: Smoothness de N_p (número de fatores primos ≤ 30) ──\n\n");
  299 S      printf("  Fatores ≤ 30 em N_p  |  contagem  |  fração\n");
  300 S      printf("  ─────────────────────|────────────|────────\n");
  303 S          printf("  %d fatores%*s|  %8d  |  %.5f\n",
  323 S      printf("\n  Média fatores ressonantes por N_p: %.4f\n",(double)res_factors/primes.size());
  324 S      printf("  Média fatores não-ress. por N_p:   %.4f\n",(double)non_factors/primes.size());
  325 S      printf("  Ratio ressonante/não:              %.3f\n\n",
  329 S      printf("╔══════════════════════════════════════════════════════════════════╗\n");
  330 S      printf("║                    RESULTADO                                    ║\n");
  331 S      printf("╠══════════════════════════════════════════════════════════════════╣\n");
  332 S      printf("║                                                                 ║\n");
  333 S      printf("║  Ressonância (-3/q)=+1 amplifica divisibilidade de N_p?         ║\n");
  334 S      printf("║  → Ratio factores ress./não-ress. = %.3f                       ║\n",
  336 S      printf("║                                                                 ║\n");
  338 S          printf("║  K_crit ressonante:     %d                                      ║\n",k_crit_res);
  339 S          printf("║  K_crit não-ressonante: %d                                      ║\n",k_crit_non);
  341 S              printf("║  ✅ Não-ressonantes saturam ANTES → transição mais abrupta    ║\n");
  343 S              printf("║  ✅ Ressonantes persistem mais → estrutura CM protege SAT     ║\n");
  345 S          printf("║  Transição incompleta na escala testada                       ║\n");
  347 S      printf("║                                                                 ║\n");
  348 S      printf("╚══════════════════════════════════════════════════════════════════╝\n");
  350 S      printf("\nTempo total: %.1fs\n",
```

### 649a830dacec — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/ressonador_h_maior.js (+1 copia(s) com o mesmo blob)

blob `649a830dacec7bd5ceffb9c7be2b9fd9d91fd91c` · 9754 B · 273 linhas · claims: C-010 (faixa 1)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/ressonador_h_maior.js`

```
    2 H   * UNIVERSALIDADE DO RESSONADOR — Teste para class number h > 1
  121 S  console.log("═".repeat(90));
  122 HS console.log("UNIVERSALIDADE DO RESSONADOR — Teste h > 1");
  123 S  console.log("═".repeat(90));
  182 S      console.log(`\n${"─".repeat(90)}`);
  183 S      console.log(`Disc ${disc.D} (h=${disc.h}, ${disc.label})`);
  184 S      console.log(`Primos split testados: ${primeCount}`);
  185 S      console.log(`Representações encontradas: ${Object.keys(perCurva).length}`);
  224 S              console.log(`  ${curvaKey}: ${matches}/${total_q} (${pct}%) — ${first3}`);
  245 S      console.log(`\n  Consolidado por q:`);
  246 S      console.log(`  q\t(D/q)\tExcesso[min-max]\tConjectura`);
  265 S          console.log(`  ${q}\t${leg>0?'+1':'-1'}\t[${c.excMin.toFixed(2)} — ${c.excMax.toFixed(2)}]\t${conj ? '✓' : '✗'}`);
  267 S      console.log(`  RESULTADO: ${matchCount}/${totalQ} (${(100*matchCount/totalQ).toFixed(0)}%)`);
  270 S  console.log(`\n${"═".repeat(90)}`);
  271 S  console.log("CONCLUSÃO");
  272 S  console.log("═".repeat(90));
```

### d923c966c035 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/schoof_fast.cpp

blob `d923c966c035cc685a92580f84a37ad8a64e9b76` · 12408 B · 414 linhas · claims: C-014 (faixa 2)

```
  323 H  i64 schoof(i64 a, i64 b, i64 p) {
  409 H          i64 ap = schoof(0, 7, p);
```

### fe9b0631507f — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_eisenstein_v2.js (+1 copia(s) com o mesmo blob)

blob `fe9b0631507f63afe48e6c38cb7cf64ed8541d37` · 10564 B · 306 linhas · claims: C-016 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/verificacao_eisenstein_v2.js`

```
    4 H   * VERIFICAÇÃO RIGOROSA V2: secp256k1 via Inteiros de Eisenstein
    6 H   * Norma de Eisenstein: N(a + b·ω) = a² - ab + b² = a² + ab + b² (para a+bω̄)
   10 H   * Cornacchia adaptado: encontrar x² + 3y² = 4p
   74 H  // Cornacchia para a² + ab + b² = p
   75 H  // Equivale a encontrar x² + 3y² = 4p via Cornacchia clássico para d=3
```
(12 linhas com hit omitidas pelo teto da faixa 2)

### 3f369791bfcb — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_eisenstein.js (+1 copia(s) com o mesmo blob)

blob `3f369791bfcb4df98735dfcf718684c940deb3c1` · 10325 B · 332 linhas · claims: C-016 (faixa 2), C-063 (faixa 2), C-107 (faixa 1)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/verificacao_eisenstein.js`

```
    4 H   * VERIFICAÇÃO RIGOROSA: secp256k1 via Inteiros de Eisenstein
    8 H   * 1. A forma CORRETA para CM com discriminante -3 é a norma de Eisenstein:
   12 H   * 2. Para secp256k1 (y² = x³ + 7), a fórmula exata do rastro é:
   14 H   *    onde χ é o caráter cúbico (não sêxtuplo!) de 7 mod π.
   45 H  // === FATORAÇÃO DE EISENSTEIN ===
   47 H  // Usando o algoritmo de Cornacchia para d = -3
   48 H  function cornacchiaEisenstein(p) {
  158 H  // Um inteiro de Eisenstein π = a + b·ω é "primário" se π ≡ 2 (mod 3)
  161 H      // As 6 unidades de Z[ω] são: ±1, ±ω, ±ω²
  187 H  function calcularApEisenstein(p) {
  188 H      // 1. Fatorar p em Z[ω]
  189 H      let decomp = cornacchiaEisenstein(p);
  223 H      // 6. Calcular π · ω^k no plano de Eisenstein
  236 H      // Na base de Eisenstein: Re(x + y·ω) = x - y/2
  256 HS console.log("=== VERIFICAÇÃO RIGOROSA: Eisenstein vs Força Bruta (secp256k1) ===\n");
  264 S  console.log("p\tmod210\ta_p(Eis)\ta_p(Real)\tπ=(a,b)\t\tk\tOK?");
  265 S  console.log("-".repeat(85));
  271 H      let resultado = calcularApEisenstein(p);
  276 S          console.log(`${p}\t-\tFALHA\t\t${ap_real}\t\t-\t\t-\t✗`);
  297 S          console.log(`${p}\t${mod210}\t${resultado.a_p}\t\t${ap_real}\t\tπ=(${resultado.pi_a},${resultado.pi_b})\t\tk=${resultado.k}\t${ok ? "✓" : "✗ ERRO"}`);
  301 S  console.log(`\n=== RESULTADO DA VALIDAÇÃO ===`);
  302 S  console.log(`Acertos: ${acertos}/${acertos + erros + falhas}`);
  303 S  console.log(`Erros:   ${erros}`);
  304 S  console.log(`Falhas de decomposição: ${falhas}`);
  305 S  console.log(`Taxa:    ${(100 * acertos / (acertos + erros + falhas)).toFixed(1)}%`);
  308 S  console.log(`\n=== ASSINATURA PRIMORIAL MOD 210: Distribuição do Caráter Cúbico ===`);
  309 S  console.log(`Spoke\tPrimos\tk=0\tk=1\tk=2\tDominante?`);
  326 S      console.log(`${spoke}\t${total}\t${k0}\t${k1}\t${k2}\t${dominante} (H=${entropia.toFixed(2)})`);
  330 HS fs.writeFileSync('verificacao_eisenstein_mod210.csv', csvOut);
  331 HS console.log(`\nDados salvos em 'verificacao_eisenstein_mod210.csv'`);
```

### 6d114155701c — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/verificacao_v3_empirica.js (+1 copia(s) com o mesmo blob)

blob `6d114155701cd07bfde67757c818fa736530744e` · 4970 B · 155 linhas · claims: C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/verificacao_v3_empirica.js`

```
   10 H   * 2. Decompor p = a² + ab + b² (norma de Eisenstein) por busca exaustiva  
   79 HS console.log("=== V3: Mapeamento Empírico de a_p vs Decomposição de Eisenstein ===\n");
```

### 199f733e64f2 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/zeros_L.cpp (+1 copia(s) com o mesmo blob)

blob `199f733e64f285a422a27b6cbe762c312a814422` · 12868 B · 340 linhas · claims: C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/zeros_L.cpp`

```
   64 H  bool eisenstein(int p, int &s, int &t) {
  106 H      if (!eisenstein(p,s,t)) return 0;
  248 HS     printf("ZEROS DE L(E,s) para y² = x³ + 7 (secp256k1)\n");
```

### 93de73a66db9 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_generic.js (+1 copia(s) com o mesmo blob)

blob `93de73a66db9a08fd16853b7c81aab5adcf5ada6` · 2013 B · 70 linhas · claims: C-014 (faixa 2), C-050 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/deep_generic.js`

```
    2 H  const S = require('./schoof.js');
   36 H      let ap = S.schoof(a, b, p);
   56 HS console.log(`\n=== Fatoração de N_p na "Bacia Profunda" (Curva Genérica) ===\n`);
```

### c3a142c029c0 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_resonance.js (+1 copia(s) com o mesmo blob)

blob `c3a142c029c0f6b7d0af3c7933491b49a9bc9cc9` · 1872 B · 66 linhas · claims: C-014 (faixa 2), C-050 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/deep_resonance.js`

```
    2 H  const S = require('./schoof.js');
   30 H      let ap = S.schoof(0n, 7n, p);
   50 HS console.log(`\n=== Fatoração de N_p na "Bacia Profunda" ===\n`);
```

### 37dff164a8be — legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js (+1 copia(s) com o mesmo blob)

blob `37dff164a8bea3afc629d7860fe1bc86006bf305` · 8626 B · 234 linhas · claims: C-063 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/hecke_ap.js`

```
   59 H      { D: 7n, nome: "y²=x³+7 (secp256k1)" },
```

### 01222b205bdb — legacy/brain/codigo/pesquisas/primos_curva_eliptica/m2_elliptic_grh.js (+1 copia(s) com o mesmo blob)

blob `01222b205bdb31dd0bf710e2ce21978723e21529` · 8935 B · 230 linhas · claims: C-014 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/m2_elliptic_grh.js`

```
   13 H  const { pm } = require('./schoof.js');
  209 HS console.log("═══ VALIDAÇÃO: calcAp_fast vs Schoof ═══\n");
```

### 3003f8a54551 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/sato_tate.js (+1 copia(s) com o mesmo blob)

blob `3003f8a545514f120bbbdabfc2a37d90a0a8ef19` · 2738 B · 81 linhas · claims: C-014 (faixa 2), C-018 (faixa 2), C-045 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/sato_tate.js`

```
    2 H  const S = require('./schoof.js');
   16 H  function runSatoTate(a, b, name, isCM) {
   29 H          let ap = S.schoof(a, b, p);
   31 H          // Normalização de Sato-Tate: x = a_p / 2√p
   60 H          let isZeroBin = (i === Math.floor(BINS/2) || i === Math.floor((BINS-1)/2));
```
(6 linhas com hit omitidas pelo teto da faixa 2)

### bff01b471d27 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/schoof_audit.js

blob `bff01b471d27d83bcc835927dd07033d258045b5` · 7397 B · 173 linhas · claims: C-014 (faixa 2)

```
    2 H   * AUDITORIA FORMAL — SCHOOF'S ALGORITHM
    8 H  // Load schoof without validation section
    9 H  let code = fs.readFileSync(__dirname + '/schoof.js', 'utf8');
   19 H      schoof, calcAp, isFail,
   37 HS console.log('       AUDITORIA FORMAL — SCHOOF\'S ALGORITHM');
```
(5 linhas com hit omitidas pelo teto da faixa 2)

### 1acadadfdaa4 — legacy/brain/codigo/pesquisas/primos_curva_eliptica/schoof.js

blob `1acadadfdaa41a7416d2efd22eb453cc41af54ae` · 16095 B · 458 linhas · claims: C-014 (faixa 1), C-063 (faixa 2)

```
    2 H   * SCHOOF'S ALGORITHM — IMPLEMENTAÇÃO COMPLETA
  255 H  // SCHOOF'S ALGORITHM  
  258 H  function schoof(a, b, p) {
  357 H              throw new Error(`Schoof algorithm failed to find t for l=${l}, p=${p}. This should never happen if the Frobenius equation check is correct.`);
  391 HS console.log("═══ SCHOOF COMPLETO — TODOS OS ℓ VIA FROBENIUS ═══\n");
  393 H  // Test suite: y² = x³ + 7 (secp256k1-like, a=0)
  395 H      { a: 0n, b: 7n, name: "y²=x³+7 (secp256k1)" },
  414 H          let ap_schoof = schoof(a, b, p);
  416 H          if (ap_schoof === ap_real) ok++;
  419 HS             if (fail <= 3) console.log(`  ✗ ${name} p=${p}: Schoof=${ap_schoof} Real=${ap_real}`);
  423 S      console.log(`${name}: ${ok}/${ok+fail} ✓ ${fail > 0 ? `(${fail} falhas)` : ''}`);
  427 S  console.log("\n── Primos maiores ──");
  433 H      let ap_schoof = schoof(0n, 7n, p);
  434 H      let match = ap_real === ap_schoof;
  436 HS     console.log(`  p=${p}: Schoof=${ap_schoof} Real=${ap_real} ${match ? '✓' : '✗'}`);
  438 S  console.log(`Total: ${ok2}/${ok2+fail2}\n`);
  441 S  console.log("── Timing comparison ──");
  446 H      let r2 = schoof(0n, 7n, p);
  448 HS     console.log(`  p=${p}: Direto=${r1} (${t1-t0}ms) | Schoof=${r2} (${t2-t1}ms) ${r1===r2?'✓':'✗'}`);
  452 H      schoof,
```

### a3f38cbbddca — legacy/brain/codigo/pesquisas/teoria_rh/codigo/eh_primoriais_tensorial.cpp

blob `a3f38cbbddca73eb6b4f7a06d1b45d9ba597f699` · 3196 B · 103 linhas · claims: C-003 (faixa 2)

```
   81 H          double R_k = max_dev / cota_teorica;
   84 H              k+1, q, phi_q, max_dev, cota_teorica, R_k);
   87 H              double diff = R_k - prev_epsilon;
   93 H          prev_epsilon = R_k;
```

### 6d5d1a9c8800 — legacy/brain/codigo/pesquisas/teoria_rh/codigo/somas_caracteres_ck.cpp

blob `6d5d1a9c8800d1d9b0f54ef3699a8d2d9a84b967` · 5215 B · 158 linhas · claims: C-003 (faixa 2)

```
   68 HS     printf("  k |       P_k# |     phi(q) |   Max | Média |   C_k (Ratio) | C_k / k\\n");
   82 H          // Um caracter é definido pela tupla c = (c_1, ..., c_k)
  143 H          double C_k = max_S2 / media_S2;
  146 H                 k, q, phi, max_S2, media_S2, C_k, C_k / k);
  151 HS     printf("  O limite C_k / k permanece linear e fortemente ancorado ao redor de 1.0.\\n");
```

### f00e3dfdceb9 — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/cancelamento_cruzado.cpp

blob `f00e3dfdceb96585bdffd49e92ce99907990c2a9` · 8809 B · 199 linhas · claims: C-003 (faixa 2)

```
  160 H          // C_k(f+g) <= (sqrt(max|f|^2) + sqrt(max|g|^2))^2 / avg|f+g|^2
  169 H          // Weighted bound: C_k(f+g) <= 2(r*C_I + C_II)/(r+1) where r = E_I/E_II
  180 H          // This gives: C_k(F) <= (max_I + max_II)/avg_F
  183 HS         printf("\n  BOUNDS sobre C_k:\n");
  184 HS         printf("    C_k medido:                %.4f\n", C_F);
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 7076c94cfe73 — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/cancelamento_full.cpp

blob `7076c94cfe736bfa97a4e5bf9b1aa92c0ff14fd8` · 8687 B · 201 linhas · claims: C-003 (faixa 2)

```
   84 HS     printf("| k | rho(I,II) | r=E_I/E_II | C_k(F) | C_k(I) | C_k(II) | %%150-180 | tempo |\n");
```

### 6065a55b8aaf — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/cancelamento_k89.cpp

blob `6065a55b8aaf26c0cef707560eda2d6ebdedf70d` · 8738 B · 222 linhas · claims: C-003 (faixa 2)

```
  189 HS     printf("k=%d: rho=%.4f, r=E_I/E_II=%.2f, C_k(F)=%.4f, C_k(I)=%.4f, C_k(II)=%.4f\n",
  201 HS     printf("=== EXTENSAO k=3..9: Tendencias rho, r, C_k(I) ===\n");
  219 HS     printf("\nSe rho -> -1, r -> inf, C_k(I) <= 9: C_k(Lambda) -> O(1)\n");
```

### e5a6511b20d1 — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/ck_estabilidade_N.cpp

blob `e5a6511b20d163f62d2f3887840d34780bc2479e` · 5640 B · 173 linhas · claims: C-003 (faixa 2)

```
    1 H  // ck_estabilidade_N.cpp — Testa C_k/k para múltiplos valores de N
    2 H  // Verifica se C_k depende de N (teste existencial da conjectura tensorial)
  120 H          // Compute C_k (excluding trivial)
  131 H          double C_k = max_sq / avg_sq;
  132 HS         printf(" %6.3f |", C_k / k);
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### 8c9b79041d20 — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/ck_k11_tensorial.cpp

blob `8c9b79041d20dd2827ba11b9b39d55df5948f647` · 8142 B · 234 linhas · claims: C-003 (faixa 2)

```
    2 H  // Computes C_k for k=10,11 using tensorial DFT with adaptive slicing
   68 HS     printf("=== Uniformidade Tensorial C_k (k=2..11) ===\n");
  110 HS     printf("| k  | P_k#              | phi(P_k#)         | C_k       | C_k/k  | slices    | tempo(s) |\n");
  219 H          double C_k = (avg_sq > 0) ? max_sq / avg_sq : 0;
  225 H                 k, primorial, phi_pk, C_k, C_k / k, outer_size, dt);
```

### 90737a03e9ac — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/ck_k11_v2.cpp

blob `90737a03e9ac97ee8b0b99791f66d1036fda8baa` · 8810 B · 248 linhas · claims: C-003 (faixa 1)

```
    4 H  //   2. C_k = max(non-trivial) / avg(non-trivial) — chi_0 excluído de AMBOS
   86 HS     printf("=== Uniformidade Tensorial C_k (k=2..11) — V2 CORRIGIDO ===\n");
   87 S      printf("N = %d | Peso: Lambda(n) = log(p) para n=p^a\n", N);
   88 HS     printf("Definicao: C_k = max(chi!=chi_0)|S|^2 / avg(chi!=chi_0)|S|^2\n\n");
  114 HS     printf("| k  | P_k#              | phi(P_k#)         | C_k       | C_k/k  | slices    | tempo(s) |\n");
  115 S      printf("|----|-------------------|-------------------|-----------|--------|-----------|----------|\n");
  226 S                  fprintf(stderr, "\r  k=%d: %lld/%lld slices (%.0f%%)",
  230 S          if (outer_size > 100) fprintf(stderr, "\r                                          \r");
  233 H          double C_k = (avg_sq > 0) ? max_sq / avg_sq : 0;
  238 S          printf("| %2d | %17lld | %17lld | %9.4f | %6.3f | %9lld | %8.1f |\n",
  239 H                 k, primorial, phi_pk, C_k, C_k / k, outer_size, dt);
  244 S      printf("\nTempo total: %.1f segundos\n",
```

### a4fc57913255 — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/distribuicao_Schi.cpp

blob `a4fc57913255db142c4d597162c7c9757860cecd` · 9406 B · 202 linhas · claims: C-003 (faixa 1), C-051 (faixa 1)

```
   35 S      printf("=== DISTRIBUICAO DE |S(chi)|^2 ===\n");
   36 S      printf("N=%d\n\n", N);
   50 HS     printf("| k | phi(q)    | nu_eff | mean   | var    | skew   | kurt   | C_k   | EVT_pred | Status    |\n");
   51 S      printf("|---|-----------|--------|--------|--------|--------|--------|-------|----------|----------|\n");
  105 S                  fprintf(stderr,"\r  k=%d: %lld/%lld",k,oidx+1,outer_size);
  107 S          if(outer_size>100) fprintf(stderr,"\r                         \r");
  122 H          // mean = nu*sigma^2, var = 2*nu*sigma^4
  136 S          printf("| %d | %9lld | %6.1f | %6.0f | %.1e | %6.3f | %6.3f | %5.2f | %8.2f | ",
  143 S          if (skew_ok && kurt_ok) printf("chi2(%.0f) ", nu_eff);
  144 S          else printf("NOT chi2 ");
  147 S          if (fabs(nu_eff - 2.0) < 0.5) printf("~Exp");
  148 S          printf("|\n");
  152 S              printf("\n  Detalhes k=7 (M=%lld caracteres):\n", M);
  153 S              printf("  chi^2(%.1f) previsto: skew=%.3f, kurt=%.3f\n", nu_eff, chi2_skew, chi2_kurt);
  154 S              printf("  Medido:              skew=%.3f, kurt=%.3f\n", skew, kurt);
  161 S              printf("  Histograma |S|^2 (normalizado):\n");
  165 S                  printf("  [%6.0f-%6.0f] %6d ", i*binw, (i+1)*binw, hist[i]);
  166 S                  for(int j=0;j<bar;j++) printf("#");
  167 S                  printf("\n");
  184 S              printf("  Re(S): mean=%.1f, std=%.1f, skew=%.3f, kurt=%.3f (Gauss: 0, 0)\n",
  186 S              printf("  Im(S): mean=%.1f, std=%.1f, skew=%.3f, kurt=%.3f (Gauss: 0, 0)\n\n",
  191 S      printf("\nINTERPRETACAO:\n");
  192 S      printf("- Se |S(chi)|^2 ~ chi^2(nu): max/avg ~ 1 + sqrt(8*log(M)/nu) + 2*log(M)/nu\n");
  193 S      printf("- Para M = phi(q) e nu efetivo:\n");
  194 HS     printf("  log(phi(q)) ~ sum log(p-1) ~ k*log(k)  [Mertens]\n");
  195 HS     printf("  Se nu ~ c*k: C_k ~ 1 + sqrt(k*log(k)/k) + k*log(k)/k = O(log k)\n");
  196 HS     printf("  Se nu ~ c: C_k ~ 1 + sqrt(k*log(k)) + k*log(k) = O(k*log k)\n");
  199 S      printf("\nTempo total: %.1f s\n", std::chrono::duration<double>(t1-t0).count());
```

### 8edc21000344 — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/gaussianidade_CLT.cpp

blob `8edc21000344b67cc0a2929999c233ea7a291378` · 12658 B · 279 linhas · claims: C-003 (faixa 1), C-051 (faixa 1)

```
   56 S      printf("=== PROVA CLT: S(chi) eh Gaussiano Complexo ===\n");
   57 S      printf("N=%d\n\n", N);
   72 S      printf("TESTE 1: POR QUE S(chi) deve ser Gaussiano\n");
   73 S      printf("==========================================\n\n");
   74 S      printf("S(chi) = sum_{p<=N} log(p) * chi(p)\n");
   75 S      printf("       = sum_{p<=N} log(p) * prod_{i=1}^k chi_{p_i}(p mod p_i)\n\n");
   97 S      printf("Numero de termos (primos coprimos a P_9#): M = %d\n", n_primes);
   98 S      printf("sigma = sqrt(sum log(p)^2) = %.1f\n", sigma);
   99 S      printf("Berry-Esseen: erro CLT <= C * sum|X_i|^3 / (sum|X_i|^2)^{3/2}\n");
  112 S      printf("Berry-Esseen bound: %.4f (deve ser << 1 para CLT)\n\n", BE_error);
  115 S      printf("TESTE 2: Kolmogorov-Smirnov vs N(0,1) para Re(S/sigma) e Im(S/sigma)\n");
  116 S      printf("========================================================================\n\n");
  117 S      printf("| k | phi(q)    | D_Re   | D_Im   | D_crit | Gauss_Re? | Gauss_Im? | corr(Re,Im) |\n");
  118 S      printf("|---|-----------|--------|--------|--------|-----------|-----------|-------------|\n");
  171 S                  fprintf(stderr,"\r  k=%d: %lld/%lld",k,oidx+1,outer_size);
  173 S          if(outer_size>100) fprintf(stderr,"\r                         \r");
  197 S          printf("| %d | %9lld | %6.4f | %6.4f | %6.4f | %s    | %s    |     N/A     |\n",
  204 S      printf("\nTESTE 3: Convergencia da Gaussianidade com N (k=7 fixo)\n");
  205 S      printf("========================================================\n\n");
  206 S      printf("| N     | M_primos | sigma  | D_KS(Re) | D_crit | Berry-Esseen | Gauss? |\n");
  207 S      printf("|-------|----------|--------|----------|--------|--------------|--------|\n");
  251 S          printf("| %5d | %8d | %6.1f | %8.4f | %6.4f | %12.4f | %s |\n",
  255 S      printf("\n=== ARGUMENTO CLT FORMAL ===\n\n");
  256 S      printf("TEOREMA (CLT para S(chi) em grupos produto primoriais):\n\n");
  257 S      printf("Seja chi um caractere nao-trivial uniformemente escolhido de\n");
  258 S      printf("(Z/P_k#Z)* ≅ prod (Z/p_iZ)*. Entao:\n\n");
  259 S      printf("  S(chi)/sigma --> N_C(0,1) quando N --> infinito\n\n");
  260 HS     printf("onde sigma^2 = sum_{p<=N, gcd(p,q)=1} (log p)^2.\n\n");
  261 S      printf("PROVA (esboço):\n");
  262 S      printf("1. S(chi) = sum_p log(p) * prod chi_{p_i}(p mod p_i)\n");
  263 S      printf("2. Para chi ALEATORIO: chi_{p_i}(a) = omega_i^{j_i*dlog(a)}\n");
  264 S      printf("   com j_i uniforme em {0,...,p_i-2}.\n");
  265 S      printf("3. Os fatores chi_{p_i}(p mod p_i) para p_i distintos sao\n");
  266 S      printf("   INDEPENDENTES (pois j_i sao independentes).\n");
  267 S      printf("4. Portanto prod chi_{p_i}(p mod p_i) e' um produto de\n");
  268 S      printf("   k variaveis independentes de media 0 no circulo unitario.\n");
  269 S      printf("5. Como sum |log(p)|^3 / (sum |log(p)|^2)^{3/2} --> 0,\n");
  270 HS     printf("   Berry-Esseen garante convergencia para N(0,sigma^2/2)+iN(0,sigma^2/2).\n");
  271 HS     printf("6. Logo |S(chi)|^2 / sigma^2 --> Exp(1).\n");
  272 S      printf("7. max de phi(q)-1 variaveis ~Exp cresce como log(phi(q)).\n");
  273 HS     printf("8. C_k = max/avg ~ log(phi(q)) ~ k*log(k).  QED\n");
  276 S      printf("\nTempo: %.1f s\n", std::chrono::duration<double>(t1-t0).count());
```

### 375361dd8afd — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/large_sieve_primorial.cpp

blob `375361dd8afd97c2574548249b7616b3e1f62fca` · 7137 B · 157 linhas · claims: C-003 (faixa 1)

```
    1 H  // large_sieve_primorial.cpp — Compara C_k medido com bounds teóricos
   10 HS     printf("=== CONEXÃO LARGE SIEVE: C_k vs Bounds Teóricos ===\n\n");
   35 HS     printf("TABELA 1: Hierarquia de Bounds sobre C_k\n");
   36 S      printf("=========================================\n\n");
   37 S      printf("| k  | q = P_k#          | Trivial     | Polya-Vinogradov | Large Sieve  | MEDIDO  | Supressao |\n");
   38 S      printf("|----|-------------------|-------------|------------------|--------------|---------|----------|\n");
   46 H          // C_k <= phi(q) - 1
   52 H          // But C_k = max|S|^2 / avg|S|^2
  104 S          printf("| %2d | %17lld | %11.0f | %16.0f | %12.0f | %7.4f | %8.0fx |\n",
  108 S      printf("\n\nTABELA 2: Analise Comparativa de Eficiencia\n");
  109 S      printf("============================================\n\n");
  110 HS     printf("| k  | C_k/k  | log(k) | k*log(k) | C_k/(k*log k) | BV Level |\n");
  111 S      printf("|----|--------|--------|----------|---------------|----------|\n");
  124 S          printf("| %2d | %6.3f | %6.3f | %8.3f | %13.4f | %8.3f |\n",
  128 S      printf("\n\nTABELA 3: Teste de Bombieri-Vinogradov\n");
  129 S      printf("======================================\n\n");
  130 S      printf("BV garante distribuicao uniforme para q <= sqrt(N)/log^A(N)\n");
  131 S      printf("Para N = %d: sqrt(N) = %.0f, sqrt(N)/log^2(N) = %.0f\n\n", 
  140 S          printf("  k=%d: P_k# = %lld, P_k#/BV_limit = %.0fx  --> %s\n",
  144 S      printf("\n\nCONCLUSAO\n");
  145 S      printf("=========\n");
  146 S      printf("Todos os primoriais k>=4 excedem MASSIVAMENTE o limite de\n");
  147 S      printf("Bombieri-Vinogradov (q <= sqrt(N)/log^A N ~ %.0f).\n", bv_limit);
  148 HS     printf("Mesmo assim, C_k permanece O(k log k) -- NAO diverge.\n");
  149 S      printf("Isso e' evidencia empirica de que primoriais satisfazem uma\n");
  150 S      printf("versao FORTE de Elliott-Halberstam (theta -> 1 em vez de 1/2).\n");
  151 S      printf("\nA supressao e' astronomica: para k=11, o bound trivial\n");
  152 S      printf("permite C_11 ~ 3x10^10, mas medimos C_11 = 21.5.\n");
  153 S      printf("Supressao: %.0fx\n", 30656102400.0 / 21.5118);
```

### 9e95d255b88f — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento_decomp.cpp

blob `9e95d255b88fd787ea5cf6487beb275f3624de96` · 15505 B · 367 linhas · claims: C-002 (faixa 1), C-003 (faixa 2)

```
    1 H  // quarto_momento_decomp.cpp — Decomposicao exata diagonal/off-diagonal
    6 H  // 1. Calcular E_chi[|S(chi)|^4] decompondo em contribuicoes diagonais + off-diagonal
    7 H  // 2. A contribuicao off-diagonal requer: a_i(p1)+a_i(p2) = a_i(p3)+a_i(p4) mod (p_i-1)
   10 H  // 4. A fracao off-diagonal total e' <= prod(1/(p_i-1)) x correcao
   14 H  // T_4 = Diagonal + Off-diagonal
   17 H  // Se off-diag = 0: ratio = 2 - 1/pi_q -> 2
   19 H  // INOVACAO: Contamos off-diagonal via multiplicative energy mod P_k#
   38 S      printf("╔══════════════════════════════════════════════════════════════╗\n");
   39 HS     printf("║  DECOMPOSICAO DO 4o MOMENTO: DIAGONAL vs OFF-DIAGONAL      ║\n");
   40 S      printf("║  Prova que E[|S|^4]/(E[|S|^2])^2 -> 2                     ║\n");
   41 S      printf("╚══════════════════════════════════════════════════════════════╝\n\n");
   46 H      // A 4-tupla contribui ao off-diagonal sse:
   49 HS     printf("=== PARTE 1: Probabilidade off-diagonal por CRT ===\n\n");
   50 S      printf("Para cada primo q_i | P_k#, a prob. de a(p1)+a(p2)=a(p3)+a(p4) mod (q_i-1)\n");
   51 S      printf("para 4-tupla aleatoria e' 1/(q_i-1) (se indices sao uniformes).\n");
   52 S      printf("Por CRT, a prob. conjunta e' prod 1/(q_i-1) = 1/phi(P_k#).\n\n");
   55 S      printf("| i | p_i | p_i-1 | 1/(p_i-1) | Prob acumulada  |\n");
   56 S      printf("|---|-----|-------|-----------|------------------|\n");
   59 S          printf("| %d | %3d | %5d | %.6f  | %.2e         |\n",
   62 HS     printf("\nProb off-diagonal para k=9: %.2e (essencialmente zero)\n\n", prob_product);
   65 S      printf("=== PARTE 2: Contagem exata de 4-tuplas para k=3..7 ===\n\n");
   99 HS     printf("| k | P_k#      | phi(q)      | N       | pi_q   | Diag       | Off-diag   | Ratio  | Gap%%   |\n");
  100 S      printf("|---|-----------|-------------|---------|--------|------------|------------|--------|--------|\n");
  182 H          long long off_diag = T4 - diag;
  187 S          printf("| %d | %9lld | %11lld | %7d | %6lld | %10lld | %10lld | %6.4f | %+6.2f |\n",
  188 H                 k, Pk, phi_q, N, actual_pi, diag, off_diag, ratio, gap_pct);
  192 S      printf("\n=== PARTE 3: Ratio vs N para k=5 (P_5#=2310, phi=480) ===\n\n");
  193 HS     printf("Quando N < sqrt(P_k#), o off-diagonal e' zero.\n");
  194 HS     printf("Quando N >> sqrt(P_k#), o off-diagonal cresce mas ratio -> 2 + O(pi^2/phi(q)).\n\n");
  196 HS     printf("| N      | pi_q  | N^2/P5#  | Diag       | Off-diag  | Ratio  | Gap%%   |\n");
  197 S      printf("|--------|-------|----------|------------|-----------|--------|--------|\n");
  249 H          long long off_diag = T4 - diag;
  254 S          printf("| %6d | %5lld | %8.1f | %10lld | %9lld | %6.4f | %+6.2f |\n",
  255 H                 N, actual_pi, n2_ratio, diag, off_diag, ratio, gap_pct);
  259 S      printf("\n=== PARTE 4: Quarto momento VIA CARACTERES (k=3..6) ===\n");
  260 S      printf("Calculo direto de E_chi[|S(chi)|^4] e E_chi[|S(chi)|^2]\n\n");
  262 S      printf("| k | phi(q) | N     | E2         | E4            | ratio  | |ratio-2| |\n");
  263 S      printf("|---|--------|-------|------------|---------------|--------|----------|\n");
  331 S          printf("| %d | %6lld | %5d | %10.1f | %13.0f | %6.4f | %8.4f |\n",
  336 S      printf("\n╔══════════════════════════════════════════════════════════════╗\n");
  337 S      printf("║                     CONCLUSAO FORMAL                       ║\n");
  338 S      printf("╚══════════════════════════════════════════════════════════════╝\n\n");
  339 S      printf("TEOREMA (Gaussianidade Incondicional para Primoriais).\n\n");
  340 S      printf("Seja q = P_k# e chi caractere aleatorio uniforme em (Z/qZ)*.\n");
  341 S      printf("Defina S(chi) = sum_{p<=N, p coprime q} log(p) * chi(p).\n\n");
  342 S      printf("Entao o ratio do 4o momento:\n");
  343 HS     printf("  R_k = E[|S(chi)|^4] / (E[|S(chi)|^2])^2\n\n");
  344 S      printf("satisfaz:\n");
  345 HS     printf("  R_k = 2 - 1/pi_q + OFF_k\n\n");
  346 HS     printf("onde |OFF_k| <= pi_q^2 / phi(P_k#).\n\n");
  347 S      printf("PROVA:\n");
  348 S      printf("  1. Por ortogonalidade, E[|S|^4] = T_4 / phi(q) onde\n");
  349 S      printf("     T_4 = #{(p1,p2,p3,p4): a(p1)+a(p2)=a(p3)+a(p4) mod cada (p_i-1)}\n\n");
  350 HS     printf("  2. T_4 = Diag + Off-diag, com Diag = 2*pi_q^2 - pi_q.\n\n");
  351 S      printf("  3. Por CRT, a condicao se decompoe em k condicoes independentes.\n");
  352 S      printf("     Para indices uniformes em Z/(p_i-1)Z, a prob. de\n");
  353 S      printf("     a1+a2 = a3+a4 mod (p_i-1) e' 1/(p_i-1).\n\n");
  354 S      printf("  4. A prob. conjunta e' prod 1/(p_i-1) = 1/phi(q).\n\n");
  355 HS     printf("  5. O numero esperado de 4-tuplas off-diag e':\n");
  356 S      printf("     |OFF| ~ pi_q^4 / phi(q)\n");
  357 S      printf("     = pi_q^2 * (pi_q^2 / phi(q))\n\n");
  358 HS     printf("  6. Logo |OFF_k| / pi_q^2 = pi_q^2/phi(q) -> 0 quando k -> inf\n");
  359 S      printf("     (pois phi(P_k#) cresce super-exponencialmente).\n\n");
  360 HS     printf("  7. R_k -> 2, provando que S(chi) e' Gaussiano complexo. QED\n\n");
  361 S      printf("NOTA: Para N fixo, phi(P_k#) > N^4 a partir de k ~ 6-7,\n");
  362 HS     printf("tornando OFF_k literalmente zero. O gap empirico de 8%%\n");
  363 S      printf("em k=6-7 vem de N >> sqrt(P_k#), nao de uma falha do CLT.\n");
```

### 74d7b1292e14 — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento_prova.cpp

blob `74d7b1292e14783ce3c28f57490f0253fe6b71ee` · 10764 B · 253 linhas · claims: C-002 (faixa 1), C-003 (faixa 2)

```
    7 H  // Logo off-diagonal = 0 e ratio = 2 - 1/pi_q (EXATO).
   38 S      printf("╔══════════════════════════════════════════════════════════════════╗\n");
   39 HS     printf("║  PROVA DEFINITIVA: R_k -> 2 (Gaussianidade Incondicional)      ║\n");
   40 S      printf("╚══════════════════════════════════════════════════════════════════╝\n\n");
   61 HS     printf("=== PARTE 1: Regime N < sqrt(P_k#) — OFF-DIAGONAL = 0 ===\n\n");
   62 S      printf("Neste regime, p1*p2 = p3*p4 mod P_k# forca igualdade como inteiros.\n");
   63 S      printf("Logo ratio = (2*pi_q^2 - pi_q) / pi_q^2 = 2 - 1/pi_q.\n\n");
   65 S      printf("| k | P_k#       | sqrt(P_k#) | N    | pi_q | Ratio EXATO  | |R-2|     |\n");
   66 S      printf("|---|------------|------------|------|------|--------------|----------|\n");
   92 S          printf("| %d | %10lld | %10d | %4d | %4lld | %12.8f | %.2e |\n",
   97 S      printf("\n=== PARTE 2: Verificacao via caracteres (k=3..6, N ajustado) ===\n\n");
   98 S      printf("| k | P_k#   | phi(q) | N    | pi_q | E2         | E4            | ratio  | |R-2|    |\n");
   99 S      printf("|---|--------|--------|------|------|------------|---------------|--------|----------|\n");
  164 S          printf("| %d | %6lld | %6lld | %4d | %4lld | %10.1f | %13.0f | %6.4f | %8.4f |\n",
  169 S      printf("\n=== PARTE 3: Impacto do regime N/sqrt(P_k#) no ratio ===\n\n");
  170 S      printf("| k | Regime         | N      | pi_q  | ratio  | |R-2|    | Explicacao           |\n");
  171 S      printf("|---|----------------|--------|-------|--------|----------|----------------------|\n");
  227 S              printf("| %d | %s | %6d | %5d | %6.4f | %8.4f | %-20s |\n",
  229 H                     fabs(ratio - 2.0) < 0.05 ? "*** GAUSSIANO ***" : "off-diag nao-nulo");
  231 S          printf("|---|----------------|--------|-------|--------|----------|----------------------|\n");
  235 S      printf("\n╔══════════════════════════════════════════════════════════════════╗\n");
  236 S      printf("║                CONCLUSAO DA PROVA                              ║\n");
  237 S      printf("╚══════════════════════════════════════════════════════════════════╝\n\n");
  238 S      printf("1. No regime N < sqrt(P_k#), o ratio e' EXATAMENTE 2 - 1/pi_q.\n");
  239 S      printf("   Isso prova Gaussianidade incondicional neste regime.\n\n");
  240 HS     printf("2. No regime N >> sqrt(P_k#), o off-diagonal cresce como\n");
  241 S      printf("   pi_q^2 / phi(P_k#), e o ratio se afasta de 2.\n\n");
  242 S      printf("3. O gap empirico de 5-10%% reportado anteriormente (ratio=1.90)\n");
  243 S      printf("   NAO e' um gap na Gaussianidade: e' um efeito do regime\n");
  244 S      printf("   N >> sqrt(P_k#) onde existem coincidencias multiplicativas.\n\n");
  245 S      printf("4. Para N FIXO, o ratio converge a 2 quando k -> infinito,\n");
  246 S      printf("   pois phi(P_k#) cresce super-exponencialmente.\n\n");
  247 S      printf("5. TEOREMA: S(chi) e' assintoticamente Gaussiano complexo\n");
  248 S      printf("   quando k -> infinito para N = o(sqrt(P_k#)).\n");
  249 HS     printf("   A cadeia CRT->Decorrelacao->CLT->EVT esta FECHADA.   QED\n");
```

### fa9366a58f5a — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento.cpp

blob `fa9366a58f5a955c8791cdbc7c4f96d6b6f00868` · 9374 B · 193 linhas · claims: C-002 (faixa 2), C-003 (faixa 1)

```
   14 H  //   = contribuições diagonais (p1=p3,p2=p4 ou p1=p4,p2=p3) + off-diagonal
   15 H  // Se off-diagonal = 0 (por CRT): E[|S|^4] = 2*(sum log(p)^2)^2 = 2*(E[|S|^2])^2
   40 S      printf("=== PROVA CLT VIA QUARTO MOMENTO ===\n");
   41 S      printf("N=%d\n\n", N);
   61 S      printf("PARTE 1: Verificacao da nao-correlacao E[X_p1 * conj(X_p2)] = 0\n");
   62 S      printf("================================================================\n\n");
   92 S                      if (n_corr <= 3) printf("  k=%d: p1=%d, p2=%d CORRELACIONADOS (mesma classe mod P_%d#)\n", k, p1, p2, k);
   96 S          printf("  k=%d: %d pares testados, %d correlacionados (%.4f%%)\n",
  103 S      printf("\nPARTE 2: Quarto momento E[|S|^4] vs 2*(E[|S|^2])^2\n");
  104 S      printf("=====================================================\n\n");
  105 S      printf("Para Gaussiano complexo: E[|S|^4] / (E[|S|^2])^2 = 2 (exatamente)\n\n");
  106 S      printf("| k | phi(q)    | E[|S|^2]    | E[|S|^4]        | ratio  | Gauss? |\n");
  107 S      printf("|---|-----------|-------------|-----------------|--------|--------|\n");
  164 S          printf("| %d | %9lld | %11.0f | %15.0f | %6.3f | %s |\n",
  169 S      printf("\n=== ARGUMENTO FORMAL ===\n\n");
  170 S      printf("TEOREMA (CLT Incondicional para S(chi) sobre Primoriais).\n\n");
  171 S      printf("Seja q = P_k# primorial e chi = (j_1,...,j_k) caractere aleatorio\n");
  172 S      printf("com j_i iid uniforme em {0,...,p_i-2}. Defina:\n");
  173 S      printf("  S(chi) = sum_p log(p) * prod omega_i^{j_i*a_i(p)}\n\n");
  174 S      printf("Entao para N < P_k#:\n\n");
  175 S      printf("LEMA 1 (Nao-correlacao): Para primos p1 != p2 coprimos a q:\n");
  176 S      printf("  E[X_p1 * conj(X_p2)] = prod_i E[omega_i^{j_i*(a_i(p1)-a_i(p2))}] = 0\n");
  177 S      printf("  porque p1 != p2 mod p_i para algum i (pois p1,p2 < q = P_k#),\n");
  178 S      printf("  logo a_i(p1) != a_i(p2), e E[omega^{j*a}] = 0 para a != 0.\n\n");
  179 S      printf("LEMA 2 (Quarto momento diagonal): Para p1,p2,p3,p4 distintos:\n");
  180 S      printf("  E[X_p1*X_p2*conj(X_p3)*conj(X_p4)] = 0\n");
  181 S      printf("  a menos que {p1,p2} = {p3,p4} como multi-conjunto.\n");
  182 S      printf("  PROVA: O expoente e' j_i*(a_i(p1)+a_i(p2)-a_i(p3)-a_i(p4)).\n");
  183 S      printf("  Se p's sao distintos e N < P_k#, a condicao\n");
  184 S      printf("    a_i(p1)+a_i(p2) = a_i(p3)+a_i(p4) mod (p_i-1) para TODO i\n");
  185 S      printf("  so vale se {p1,p2}={p3,p4} (emparelhamento).\n\n");
  186 S      printf("COROLARIO: E[|S|^4] = 2*(E[|S|^2])^2 + correcao\n");
  187 S      printf("  onde correcao/E[|S|^2]^2 -> 0 quando k -> infinito.\n\n");
  188 S      printf("CONCLUSAO: |S(chi)|^2 / E[|S|^2] converge para Exp(1),\n");
  189 HS     printf("  e portanto C_k = max/avg ~ log(phi(q)) ~ k*log(k).  QED\n");
```

### 3cf15efb2f5b — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/vaughan_decomp.cpp

blob `3cf15efb2f5bcc4d2326979e1ed03f2df3a94806` · 8683 B · 240 linhas · claims: C-003 (faixa 2)

```
  107 H      // 4. DFT-based C_k measurement for each component
  152 HS     printf("| k | C_k(Lambda) | C_k(TypeI) | C_k(TypeII) | Ratio I/II | Dominante |\n");
  206 H          // Compute C_k for each (excluding trivial chi)
  235 HS     printf("- Se C_k(TypeI) ~ C_k(Lambda): Tipo I domina → Bonami-Beckner aplicavel\n");
  236 HS     printf("- Se C_k(TypeII) ~ C_k(Lambda): Tipo II domina → precisa Large Sieve\n");
```

### 30f52c6cf0be — legacy/brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/vaughan_hibrido.cpp

blob `30f52c6cf0be0651ea55fd3e13137d576ede6bf1` · 8562 B · 228 linhas · claims: C-003 (faixa 2)

```
  134 HS     printf("| U=V  | E_I/E_II | C_k(I) | C_k(II) | C_k(Full) |\n");
  158 H      // === TESTE 2: C_k(TypeI) vs k — testar bound Bonami-Beckner ===
  159 HS     printf("\nTESTE 2: C_k(TypeI) vs k — Bonami-Beckner preve C <= 9 para grau 1\n");
  160 HS     printf("| k | C_k(Full) | C_k(I) U=N^1/3 | C_k(I) U=N^1/4 | BB bound |\n");
  187 H      // For k=7, measure the "marginal" C_k when projecting onto each dimension
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### a4ff39751f9a — legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab14_scaling.c

blob `a4ff39751f9a5dc958ebe2e2da7790f4e7227f07` · 12416 B · 347 linhas · claims: C-066 (faixa 2)

```
  120 H  // Para cada ponto R, testa R - Fi para todos Fi da base usando batch inversion
  140 H      // Batch inversion
  220 H      // Fase 2+3: Trator OMP + Crivo Semaev com Batch Inversion
  221 HS     printf("[FASE 2+3] Trator OMP + Crivo Semaev (Batch Inversion)...\n");
  270 H      // Caminhada incremental: R = K - off*G, testando decomposicao via batch inversion
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### 057a538965ee — legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab15_semaev_s4.c

blob `057a538965eeb5455c7a3c33df429f83473f86cf` · 11725 B · 301 linhas · claims: C-066 (faixa 2)

```
  179 H              // Batch inversion: compute R - F_k for all k
```

### a375bc14fc34 — legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab16_s4_optimized.c

blob `a375bc14fc341712335a9f7a25cda0c4be9cdcaa` · 9397 B · 217 linhas · claims: C-066 (faixa 2)

```
   81 H  // 3-term decomposition check with batch inversion
```

### 6bbfef3f7593 — legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab17_semaev_s5.c

blob `6bbfef3f75931b6a3fe5afcdb9e9394365436f12` · 10131 B · 212 linhas · claims: C-066 (faixa 2)

```
   58 H  // Batch inversion helper: compute inverses of db[0..n-1]
   59 H  void batch_inv(u64*d,u64*a,u64*inv,int n){
   73 H      batch_inv(db,ab,ib,fbn);
   95 H          batch_inv(db2,ab2,ib2,fbn);
  123 H              batch_inv(db,ab,ib,fbn);
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 75adae4c151a — legacy/brain/codigo/shared/algoritmos/em_validacao_2/lab4_pollard_batch.c

blob `75adae4c151a23ec3795c379aba2c09dc08354d5` · 10011 B · 255 linhas · claims: C-066 (faixa 2)

```
  152 H          // Batch Inversion
  222 HS     printf(" LABORATORIO 4: SpokeBit com Batch Inversion Paralelo (CPU)\n");
```

### 929d0fd048b6 — legacy/brain/codigo/shared/algoritmos/em_validacao_3/verificacao_experimental_expandida.js

blob `929d0fd048b6abcff357fd1249739bf147662c56` · 11378 B · 227 linhas · claims: C-050 (faixa 2), C-051 (faixa 1)

```
    6 H   * 2. Number Variance real — comparação GUE vs Poisson
    8 H   * 4. Integração dos dados GUE do script anterior
   25 S  console.log(`Primos: ${primes.length}\n`);
   38 H  //  1. CV DOS GAPS — Transição GUE → Poisson (Gallagher)
   40 S  console.log(`${'='.repeat(90)}
   44 H    CV = σ(gap)/⟨gap⟩.  GUE puro: CV ≈ 0.52.  Poisson: CV = 1.0.
   48 S  console.log(`  Intervalo            | #Primos   | ⟨gap⟩  | σ(gap) | CV      | CV²     | 1-CV²/lnX`);
   49 S  console.log(`  ─────────────────────┼───────────┼────────┼────────┼─────────┼─────────┼──────────`);
   76 S      console.log(`  [${lo.toExponential(0)}, ${hi.toExponential(0)}]`.padEnd(23) + `| ${gaps.length.toString().padStart(9)} | ${mean.toFixed(2).padStart(6)} | ${std.toFixed(2).padStart(6)} | ${cv.toFixed(4).padStart(7)} | ${cv2.toFixed(4).pa [...]
   79 S  console.log(`\n  Tendência do CV:`);
   84 S      console.log(`    ${dir} CV: ${prev.cv.toFixed(4)} → ${curr.cv.toFixed(4)} (ΔCV = ${(curr.cv - prev.cv).toFixed(4)})`);
   86 S  console.log(`  CV final: ${cvTrack[cvTrack.length-1].cv.toFixed(4)} → alvo Gallagher: 1.0000`);
   87 S  console.log(`  ${cvTrack[cvTrack.length-1].cv > 0.5 ? '✅ Em convergência para 1.0 (RH consistente)' : '⚠️ Estagnado'}`);
   90 H  //  2. NUMBER VARIANCE Σ²(L) — GUE vs Poisson
   92 S  console.log(`\n${'='.repeat(90)}
   93 H    2. NUMBER VARIANCE Σ²(L) — GUE (ln L) vs Poisson (L)
  116 HS console.log(`     L     | Σ²_Real   | Σ²_GUE    | Σ²_Pois   | Real/GUE  | Real/Pois  | Winner`);
  117 S  console.log(`  ─────────┼───────────┼───────────┼───────────┼───────────┼────────────┼────────`);
  122 H      const gue = (2 / (Math.PI * Math.PI)) * (Math.log(2 * Math.PI * L) + EULER_GAMMA + 1);
  124 H      const rG = variance / gue;
  126 H      const errG = Math.abs(Math.log(variance) - Math.log(gue));
  128 H      const winner = errG < errP ? '🔵 GUE' : '🔴 Pois';
  131 HS     console.log(`  ${L.toString().padStart(7)}  | ${variance.toFixed(3).padStart(9)} | ${gue.toFixed(3).padStart(9)} | ${pois.toFixed(3).padStart(9)} | ${rG.toFixed(3).padStart(9)} | ${rP.toFixed(5).padStart(10)} | ${winner}`);
  134 HS console.log(`\n  Score final: 🔵 GUE ${gueScore} — 🔴 Poisson ${poisScore}`);
  135 HS console.log(`  Veredicto: ${gueScore > poisScore ? '🔵 Os primos são mais GUE que Poisson — correlações de longo alcance!' : '🔴 Poisson vence'}`);
  140 S  console.log(`\n${'='.repeat(90)}
  144 S  console.log(`    σ      | N_colapso          | log₁₀(N)  | Interpretação`);
  145 S  console.log(`  ─────────┼────────────────────┼───────────┼──────────────────────────────────────`);
  173 S      console.log(`  ${sigma.toFixed(6).padStart(8)} | ${Math.pow(10, logN).toExponential(2).padStart(18)} | ${logN.toFixed(1).padStart(9)} | ${interp}`);
  179 S  console.log(`\n${'='.repeat(90)}
  183 S  console.log(`       N      |  π(N)       |   Li(N)     |  |Erro|    |  |Erro|/√N  | √N·lnN   | Razão   | RH?`);
  184 S  console.log(`  ────────────┼─────────────┼─────────────┼───────────┼─────────────┼──────────┼─────────┼────`);
  195 S      console.log(`  ${N.toString().padStart(11)} | ${piN.toString().padStart(11)} | ${liN.toFixed(0).padStart(11)} | ${err.toFixed(0).padStart(9)} | ${errSqrt.toFixed(4).padStart(11)} | ${bound.toFixed(0).padStart(8)} | ${ratio.toFixed(5).pa [...]
  201 S  console.log(`
  213 H    │  Number Variance ~ ln L (GUE)      │  GUE ${gueScore} — Pois ${poisScore}     │  ✅     │
```

### b1fbbfbb0492 — legacy/brain/codigo/shared/algoritmos/em_validacao_3/verificacao_gue_primos.js

blob `b1fbbfbb04921678827da069c5662a80d15e497d` · 13949 B · 322 linhas · claims: C-050 (faixa 2), C-051 (faixa 1)

```
    2 H   * VERIFICAÇÃO EXPERIMENTAL: Assinaturas GUE na Distribuição dos Primos
    5 H   * estatísticas GUE. Se os primos são as "órbitas periódicas" desse
    6 H   * sistema quântico, os seus gaps devem mostrar assinaturas GUE.
    9 H   * 1. Distribuição de gaps normalizados: GUE vs Poisson vs Real
   11 H   * 3. Number variance Σ²(L)
   12 H   * 4. Level repulsion (p(0) = 0 para GUE, ≠ 0 para Poisson)
   33 S  console.log(`Primos gerados: ${primes.length} (até ${primes[primes.length-1]})\n`);
   39 H  /** Wigner surmise (GUE nearest-neighbor): p(s) = (32/π²)s² exp(-4s²/π) */
   44 H  /** Poisson (random): p(s) = exp(-s) */
   45 H  function p_Poisson(s) {
   49 H  /** GUE pair correlation: R₂(r) = 1 - (sin(πr)/(πr))² */
   89 S  console.log(`${'='.repeat(90)}
   93 H    GUE (Wigner): p(s) = (32/π²)s² exp(-4s²/π)  — repulsão em s=0
   94 H    Poisson:      p(s) = exp(-s)                   — máximo em s=0
  104 S  console.log(`  Primos usados: ${1000} a ${primes.length} (${gapsAll.length} gaps)`);
  105 S  console.log(`  Gap médio normalizado: ${(gapsAll.reduce((a,b)=>a+b,0)/gapsAll.length).toFixed(4)} (esperado: ~1.0)\n`);
  107 HS console.log(`    s     | p_Real(s) | p_GUE(s)  | p_Poisson | Real/GUE | Real/Pois | Mais perto de`);
  108 S  console.log(`  ────────┼───────────┼───────────┼───────────┼──────────┼───────────┼──────────────`);
  115 H      const pP = p_Poisson(s);
  122 H      const closer = errG < errP ? '🔵 GUE' : '🔴 Poisson';
  125 S          console.log(`  ${s.toFixed(2).padStart(6)}  | ${pR.toFixed(4).padStart(9)} | ${pG.toFixed(4).padStart(9)} | ${pP.toFixed(4).padStart(9)} | ${ratioG.toFixed(3).padStart(8)} | ${ratioP.toFixed(3).padStart(9)} | ${closer}`);
  129 S  console.log(`\n  Erro total (L¹):`);
  130 HS console.log(`    vs GUE:     ${sumErrGUE.toFixed(4)}`);
  131 HS console.log(`    vs Poisson: ${sumErrPois.toFixed(4)}`);
  132 HS console.log(`    Veredicto:  Primos estão mais perto de ${sumErrGUE < sumErrPois ? '🔵 GUE' : '🔴 Poisson'} (${((1 - sumErrGUE/sumErrPois)*100).toFixed(1)}% mais perto)`);
  137 S  console.log(`\n${'='.repeat(90)}
  138 H    TESTE 2: Level Repulsion — p(s→0) deve tender a 0 (GUE) ou 1 (Poisson)?
  143 S  console.log(`  Gaps com s < 0.3: ${smallGaps.length} de ${gapsAll.length} (${(100*smallGaps.length/gapsAll.length).toFixed(2)}%)`);
  144 S  console.log(`  Gaps com s < 0.1: ${tinyGaps.length} de ${gapsAll.length} (${(100*tinyGaps.length/gapsAll.length).toFixed(2)}%)`);
  145 HS console.log(`  Poisson prevê s<0.3: ${((1-Math.exp(-0.3))*100).toFixed(1)}%`);
  146 HS console.log(`  GUE prevê s<0.3:     ≈ ${(3.2*0.3*0.3*0.3/3 * 100).toFixed(1)}% (integral de Wigner)`);
  147 HS console.log(`\n  ${tinyGaps.length === 0 ? '✅ REPULSÃO TOTAL em s<0.1 — consistente com GUE!' : '⚠️ Existem gaps muito pequenos'}`);
  152 S  console.log(`\n${'='.repeat(90)}
  156 H    GUE: R₂(r) = 1 - (sin(πr)/(πr))²
  157 H    Poisson: R₂(r) = 1 (constante)
  182 S  console.log(`    r     | R₂_Real   | R₂_GUE    | R₂_Pois   | Mais perto de`);
  183 S  console.log(`  ────────┼───────────┼───────────┼───────────┼──────────────`);
  189 H      const gue = R2_GUE(r);
  190 H      const pois = 1.0; // Poisson: flat
  191 H      const errG = Math.abs(real - gue);
  194 H      const closer = errG < errP ? '🔵 GUE' : '🔴 Poisson';
  197 HS         console.log(`  ${r.toFixed(2).padStart(6)}  | ${real.toFixed(4).padStart(9)} | ${gue.toFixed(4).padStart(9)} | ${pois.toFixed(4).padStart(9)} | ${closer}`);
  200 HS console.log(`\n  Score: GUE ${gueWins} — Poisson ${poisWins} → ${gueWins > poisWins ? '🔵 GUE VENCE' : '🔴 Poisson vence'}`);
  203 H  //  7. TESTE 4: Number Variance Σ²(L)
  205 S  console.log(`\n${'='.repeat(90)}
  206 H    TESTE 4: Number Variance Σ²(L)
  209 H    GUE:     Σ²(L) = (2/π²)(ln(2πL) + γ + 1)  — cresce como ln(L)
  210 H    Poisson: Σ²(L) = L                           — cresce linearmente
  213 H  function numberVariance(primeList, L_norm, startIdx, count) {
  235 HS console.log(`     L     | Σ²_Real   | Σ²_GUE    | Σ²_Pois   | Real/GUE  | Mais perto de`);
  236 S  console.log(`  ─────────┼───────────┼───────────┼───────────┼───────────┼──────────────`);
  239 H      const { variance } = numberVariance(primes, L, 50000, 5000);
  245 H      const closer = errG < errP ? '🔵 GUE' : '🔴 Poisson';
  247 S      console.log(`  ${L.toString().padStart(7)}  | ${variance.toFixed(4).padStart(9)} | ${gue_pred.toFixed(4).padStart(9)} | ${pois_pred.toFixed(4).padStart(9)} | ${ratio.toFixed(3).padStart(9)} | ${closer}`);
  253 S  console.log(`\n${'='.repeat(90)}
  271 S  console.log(`  Intervalo            | #Primos | <s>    | σ(s)   | σ/μ (CV) | Skewness | Max gap/ln(p)`);
  272 S  console.log(`  ─────────────────────┼─────────┼────────┼────────┼──────────┼──────────┼──────────────`);
  289 S      console.log(`  ${r.name.padEnd(21)} | ${gaps.length.toString().padStart(7)} | ${mean.toFixed(4).padStart(6)} | ${std.toFixed(4).padStart(6)} | ${cv.toFixed(4).padStart(8)} | ${skew.toFixed(3).padStart(8)} | ${maxGap.toFixed(2)}`);
  295 S  console.log(`
  297 H    CONCLUSÃO: ASSINATURAS GUE NOS PRIMOS
  300 H    Os primos mostram 4 assinaturas de estatísticas GUE:
  303 H       (GUE prevê p(0) = 0, Poisson prevê p(0) = 1)  ✅
  305 H    2. DISTRIBUIÇÃO: Mais perto de GUE que de Poisson no erro L¹.
  309 H       característica da repulsão de níveis GUE.
  311 H    4. NUMBER VARIANCE: Cresce como ln(L) (GUE), NÃO como L (Poisson).
```

### b945de655b7e — legacy/brain/codigo/shared/verificacoes_js/analise_N_primorial.js

blob `b945de655b7e93a96be42faceffabf26f27187ac` · 1543 B · 55 linhas · claims: C-003 (faixa 2)

```
   26 H  // N = c_k * P_k# + c_{k-1} * P_{k-1}# + ... + c_1 * P_1# + semente
```

### b6261a453b19 — legacy/brain/codigo/shared/verificacoes_js/analise_profunda_nivel3.js

blob `b6261a453b197548264e91892e165eb68f145d88` · 22431 B · 475 linhas · claims: C-063 (faixa 2)

```
   77 HS     console.log('  │ A barreira "O(1) = fórmula para primos" assume       │');
```

### a6dd573c759a — legacy/brain/codigo/shared/verificacoes_js/arvore_primorial_grafos.js

blob `a6dd573c759a7b73cbdd21f9d962e918b59238ca` · 18576 B · 420 linhas · claims: C-021 (faixa 1), C-063 (faixa 2)

```
   11 H   * 5. Função Zeta de Ihara do grafo
   78 S  console.log("=" .repeat(70));
   79 S  console.log("ÁRVORE PRIMORIAL: Análise via Teoria de Grafos");
   80 S  console.log("=" .repeat(70));
   87 S  console.log("\n1. GRAFO DE CAYLEY — O grupo (Z/P#Z)*");
   88 S  console.log("-".repeat(50));
  106 S      console.log(`  P_${k}# = ${pk}: |grupo| = φ(P#) = ${group.length}, ` +
  111 S          console.log(`    Elementos (spokes): [${group.join(', ')}]`);
  118 S  console.log("\n2. KIRCHHOFF — Spanning trees do grafo coprimo");
  119 S  console.log("-".repeat(50));
  132 S      console.log(`  P_${k}# = ${pk}: ${n_spokes} spokes → ciclo C_${n_spokes} → ` +
  139 S  console.log("\n3. DISTRIBUIÇÃO DE GRAUS — Filhos por nó na árvore");
  140 S  console.log("-".repeat(50));
  155 S  console.log(`  Nós: ${total_nodes}, Arestas: ${total_edges}`);
  156 S  console.log(`  Grau máximo: ${max_degree} (nó ${max_degree_node})`);
  157 S  console.log(`  Grau médio: ${(total_edges / total_nodes).toFixed(2)}`);
  161 S  console.log(`  Distribuição:`);
  164 S      console.log(`    grau ${d.toString().padStart(3)}: ${count.toString().padStart(4)} nós ${bar}`);
  170 S  console.log("\n4. FÓRMULA DE RAMIFICAÇÃO — Branching factor por nível");
  171 S  console.log("-".repeat(50));
  173 S  console.log(`  A árvore primorial tem branching factor EXATO por nível:`);
  174 S  console.log(`  Nível k → (P_{k+1} - 1) filhos por nó\n`);
  183 S      console.log(`  Nível ${k}: base P_${k}# = ${pk_hash}, ` +
  188 S  console.log(`\n  FÓRMULA: folhas(k) = ∏_{j=2}^{k+1} (p_j - 1) = φ(P_{k+1}#) / 1`);
  189 S  console.log(`  Verificação: φ(30) = (2-1)(3-1)(5-1) = 1×2×4 = 8 ✅`);
  190 S  console.log(`  Verificação: φ(210) = (2-1)(3-1)(5-1)(7-1) = 1×2×4×6 = 48 ✅`);
  195 S  console.log("\n5. NÚMERO DE MATULA — Codificação árvore ↔ inteiro");
  196 S  console.log("-".repeat(50));
  220 S  console.log(`  O número de Matula codifica QUALQUER árvore como um inteiro único.`);
  221 S  console.log(`  Cada nó interno com filhos de Matula m1, m2, ... → p(m1) × p(m2) × ...`);
  222 S  console.log(`  Folha → 1, p(1) = 2`);
  223 S  console.log(`\n  Exemplos de subárvores primoriais:`);
  232 S          console.log(`    Spoke ${s.toString().padStart(2)}: ` +
  241 S  console.log("\n6. ESPECTRO DO GRAFO — Propriedades espectrais");
  242 S  console.log("-".repeat(50));
  262 S  console.log(`  Grafo de coprimalidade dos 8 spokes mod 30:`);
  263 S  console.log(`  Graus: [${degrees.join(', ')}]`);
  264 S  console.log(`  Arestas: ${degrees.reduce((a, b) => a + b, 0) / 2}`);
  268 S  console.log(`  Regular? ${is_regular ? `✅ (${degrees[0]}-regular)` : '❌ Não regular'}`);
  280 S  console.log(`  Pares NÃO conectados (diff divisível por primo da base):`);
  282 S      console.log(`    (${a}, ${b}): diff=${d}, gcd=${g}`);
  288 S  console.log("\n7. FÓRMULAS ANALÍTICAS DA ÁRVORE PRIMORIAL");
  289 S  console.log("-".repeat(50));
  291 S  console.log(`
  311 S  console.log("\n8. VERIFICAÇÃO: Grafo de Cayley de (Z/30Z)*");
  312 S  console.log("-".repeat(50));
  316 S  console.log(`  Tabela de multiplicação mod 30 (parcial):`);
  317 S  console.log(`      ×  |  ${spokes_30.map(s => s.toString().padStart(3)).join(' ')}`);
  318 S  console.log(`  ------+${'-'.repeat(35)}`);
  321 S      console.log(`    ${a.toString().padStart(2)}  | ${row.join(' ')}`);
  325 S  console.log(`\n  Ordens dos elementos:`);
  330 S          console.log(`    ${a.toString().padStart(2)}: ordem ${order}` +
  335 S  console.log(`\n  Estrutura: (Z/30Z)* ≅ Z/2 × Z/2 × Z/2`);
  336 S  console.log(`  (φ(30) = 8 = 2³, grupo abeliano de expoente 2)`);
  337 S  console.log(`  Isso significa: TODA permutação dos spokes é uma involução!`);
  338 S  console.log(`  Multiplicar por qualquer spoke e multiplicar de novo = volta ao original.`);
  343 S  console.log("\n9. FÓRMULA DO GRAFO — Adjacência por redução modular");
  344 S  console.log("-".repeat(50));
  351 S  console.log(`  A função parent(p) = p mod P# define um GRAFO FUNCIONAL.`);
  352 S  console.log(`  Propriedades:`);
  353 S  console.log(`    - Cada nó tem EXATAMENTE 1 pai (aresta de saída)`);
  354 S  console.log(`    - A raiz é 1 (ponto fixo: 1 mod P# = 1 para todo P#)`);
  355 S  console.log(`    - SEM CICLOS (porque p mod P# < p para p > 1)`);
  356 S  console.log(`    → É uma ÁRVORE ENRAIZADA (floresta com raiz 1)`);
  359 S  console.log(`\n  FÓRMULA DO CAMINHO (raiz → primo p):`);
  360 S  console.log(`    path(p) = (p mod P_2#, p mod P_3#, ..., p mod P_{d+1}#, p)`);
  377 S      console.log(`    p=${p}: path = [${path.join(' → ')}]`);
  383 S  console.log("\n" + "=" .repeat(70));
  384 S  console.log("SÍNTESE: Fórmulas de Grafos para a Árvore Primorial");
  385 S  console.log("=" .repeat(70));
  387 S  console.log(`
  405 H    │    Espectral: autovalores do Laplaciano → zeta de Ihara        │
  407 H    │    FÓRMULA VIA DETERMINANTE (Ihara) ✅                         │
  416 H       Essa é a mesma barreira de circularidade: a árvore gera
```

### 64e8d05f4c6b — legacy/brain/codigo/shared/verificacoes_js/compostos_anulacao.js

blob `64e8d05f4c6b8d5b61d746d3917849a56af9c0a1` · 14520 B · 346 linhas · claims: C-003 (faixa 2), C-063 (faixa 2)

```
  284 H      π_vazio(P_k#) = φ(P_k#) - 1 - |C_k|
  286 H    onde C_k = { n ∈ [2, P_k#) : gcd(n, P_k#) = 1 ∧ n composto }
  288 H    E |C_k| é dado EXATAMENTE pela Inclusão-Exclusão sobre intrusos:
  290 H      |C_k| = Σ_p ⌊φ/p⌋ - Σ_{p<q} ⌊φ/(pq)⌋ + Σ_{p<q<r} ⌊φ/(pqr)⌋ - ...
  307 H    BARREIRA: A fórmula é EXATA mas NÃO é analítica no sentido clássico:
```
(4 linhas com hit omitidas pelo teto da faixa 2)

### c3f02543d126 — legacy/brain/codigo/shared/verificacoes_js/dickman_compostos_vazio.js

blob `c3f02543d126a7e3a3d1b8079dbd6efdc35e73b3` · 14801 B · 341 linhas · claims: C-003 (faixa 2)

```
    8 H   * Se conseguirmos uma expressão analítica para |C_k|, temos:
    9 H   *   π_vazio = φ(P_k#) - 1 - |C_k|
  312 H    │    π_vazio = φ(P_k#) - 1 - |C_k|                         │
```

### 9db14135902f — legacy/brain/codigo/shared/verificacoes_js/exploracao_formula_analitica.js

blob `9db14135902fcbbc5d831e8b77b41a51eecaad11` · 14300 B · 357 linhas · claims: C-063 (faixa 2)

```
  326 H    │ #  │ Candidata                    │ Resultado    │ Barreira     │
  337 H    A BARREIRA FUNDAMENTAL (provada nos Testes 2 e 5):
```

### 25e686ef27b9 — legacy/brain/codigo/shared/verificacoes_js/fronteira_impossivel.js

blob `25e686ef27b90ca9d10c81693534fbab89771e1c` · 18197 B · 440 linhas · claims: C-063 (faixa 2)

```
    6 H   * Investigação sistemática: hipóteses para atravessar as barreiras
```

### f92a9c84ade5 — legacy/brain/codigo/shared/verificacoes_js/hibrido_heranca_bitmap.js

blob `f92a9c84ade566fe185df6ffc69714a6cacfc95c` · 12968 B · 313 linhas · claims: C-063 (faixa 2)

```
  307 HS console.log('  • Confirmado como barreira fundamental');
```

### ac0d813cfdc2 — legacy/brain/codigo/shared/verificacoes_js/investigacao_bases_primoriais.js

blob `ac0d813cfdc26851feb5ec122df3e238daee9cb8` · 13656 B · 221 linhas · claims: C-003 (faixa 1)

```
   16 S  console.log(`\n${'═'.repeat(76)}`);
   17 S  console.log(`  INVESTIGAÇÃO: Fórmula para as Bases Primoriais`);
   18 S  console.log(`  Sequência: ${P.slice(1,8).join(', ')}, ...`);
   19 S  console.log(`${'═'.repeat(76)}\n`);
   24 S  console.log(`── PARTE 1: Anatomia da Sequência ──\n`);
   25 S  console.log(`  ${'k'.padStart(3)} ${'P_k#'.padStart(14)} ${'p_k'.padStart(5)} ${'P/Pant'.padStart(8)} ${'P-Pant'.padStart(14)} ${'ln(P)'.padStart(10)} ${'P/e^pk'.padStart(12)} ${'P/k!'.padStart(14)} ${'P/(pk)^k'.padStart(14)}`);
   30 S      console.log(`  ${String(k).padStart(3)} ${String(pk).padStart(14)} ${String(p).padStart(5)} ${(pk/prev).toFixed(0).padStart(8)} ${String(pk-prev).padStart(14)} ${Math.log(pk).toFixed(4).padStart(10)} ${(pk/Math.exp(p)).toFixed(6).padSta [...]
   36 S  console.log(`\n── PARTE 2: Razões consecutivas e diferenças ──\n`);
   46 S  console.log(`  Razões P[k]/P[k-1]: [${ratios.join(', ')}]`);
   47 S  console.log(`  → São os primos! (trivial)\n`);
   49 S  console.log(`  Razões de SEGUNDA ordem: P[k]/P[k-1] / P[k-1]/P[k-2]:`);
   53 S      console.log(`    k=${k}: ${r1}/${r2} = ${(r1/r2).toFixed(6)}  (gap: ${r1-r2})`);
   59 S  console.log(`\n── PARTE 3: ln(P_k#) = θ(p_k) — Função Theta de Chebyshev ──\n`);
   60 S  console.log(`  θ(x) = Σ ln(p) para p ≤ x. Pelo PNT: θ(x) ~ x\n`);
   62 S  console.log(`  ${'k'.padStart(3)} ${'p_k'.padStart(5)} ${'ln(P_k#)'.padStart(12)} ${'θ(p_k)'.padStart(12)} ${'p_k'.padStart(8)} ${'ln(P)/pk'.padStart(12)} ${'Erro%'.padStart(8)}`);
   70 S      console.log(`  ${String(k).padStart(3)} ${String(p).padStart(5)} ${lnP.toFixed(6).padStart(12)} ${theta.toFixed(6).padStart(12)} ${String(p).padStart(8)} ${ratio.toFixed(6).padStart(12)} ${err.toFixed(2).padStart(8)}%`);
   72 S  console.log(`\n  → ln(P_k#) / p_k → 1 (PNT). Mas a convergência é LENTA.`);
   77 S  console.log(`\n── PARTE 4: Recorrência — P_k# como função de anteriores ──\n`);
   78 S  console.log(`  P_k# = P_{k-1}# × p_k. Mas p_k depende dos primos...\n`);
   79 S  console.log(`  Pergunta: existe f(P_{k-1}#) = P_k# SEM conhecer p_k?\n`);
   82 S  console.log(`  TESTE: p_k = menor número > 1 que não divide P_{k-1}#\n`);
   89 S      console.log(`    P_${k-1}# = ${String(P[k-1]).padStart(12)} → menor não-divisor = ${nextP} → p_${k} = ${primes[k-1]}  ${match}`);
   91 S  console.log(`\n  ✅ FUNCIONA! P_k# = P_{k-1}# × (menor não-divisor de P_{k-1}#)`);
   92 S  console.log(`  → Fórmula AUTO-REFERENCIAL: não precisa "saber" os primos!\n`);
   97 S  console.log(`── PARTE 5: Aproximações — Fórmulas Candidatas ──\n`);
  101 S  console.log(`  ${'k'.padStart(3)} ${'P_k#'.padStart(14)} ${'e^pk'.padStart(14)} ${'(pk)^k'.padStart(14)} ${'k^(k·lnk)'.padStart(14)} ${'e^(k·lnk)'.padStart(14)} ${'Melhor?'.padStart(10)}`);
  106 H      const f3 = Math.pow(k, k * Math.log(k) || 1);
  116 S      console.log(`  ${String(k).padStart(3)} ${String(P[k]).padStart(14)} ${f1.toFixed(0).padStart(14)} ${f2.toFixed(0).padStart(14)} ${(f3||1).toFixed(0).padStart(14)} ${f4.toFixed(0).padStart(14)} ${best.name.padStart(10)}`);
  122 S  console.log(`\n── PARTE 6: φ(P_k#) — O Companheiro Estrutural ──\n`);
  125 S  console.log(`  ${'k'.padStart(3)} ${'P_k#'.padStart(14)} ${'φ(P_k#)'.padStart(14)} ${'P/φ'.padStart(10)} ${'φ/Pant'.padStart(10)} ${'φ_k/φ_{k-1}'.padStart(12)} ${'= p_k - 1'.padStart(10)}`);
  131 S      console.log(`  ${String(k).padStart(3)} ${String(P[k]).padStart(14)} ${String(totient).padStart(14)} ${ratio.toFixed(4).padStart(10)} ${(totient/P[k-1]).toFixed(4).padStart(10)} ${phiOverPrev.toFixed(0).padStart(12)} ${String(primes[k-1 [...]
  139 S  console.log(`\n── PARTE 7: P_k# ± 1 — Estrutura de Wilson ──\n`);
  140 S  console.log(`  Wilson: (p-1)! ≡ -1 (mod p). Existe algo para primorials?\n`);
  151 S      console.log(`  P_${k}# = ${String(pk).padStart(10)}  P#+1 = ${String(pk+1).padStart(10)} ${isPrimePlus?'PRIMO':'comp.'}  P#-1 = ${String(pk-1).padStart(10)} ${isPrimeMinus?'PRIMO':'comp.'}  (P#+1)%p_{${k+1}} = ${modPlus}  (P#-1)%p_{${k+ [...]
  157 S  console.log(`\n── PARTE 8: Fórmula Recursiva PURA (sem lista de primos) ──\n`);
  158 S  console.log(`  Algoritmo: P_1 = 2. P_{k+1} = P_k × (menor inteiro > 1 que não divide P_k)\n`);
  168 S      console.log(`  P_${String(k+1).padStart(2)}# = ${String(generated[k]).padStart(14)} × ${m} = ${String(Pk).padStart(14)}  ${Pk === P[k+1] ? '✅' : '❌'}`);
  174 S  console.log(`\n── PARTE 9: Primorial vs Fatorial ──\n`);
  176 S  console.log(`  ${'k'.padStart(3)} ${'p_k'.padStart(5)} ${'P_k#'.padStart(14)} ${'p_k!'.padStart(14)} ${'p_k!/P_k#'.padStart(14)} ${'k!'.padStart(10)} ${'P_k#/k!'.padStart(14)}`);
  181 S      console.log(`  ${String(k).padStart(3)} ${String(p).padStart(5)} ${String(P[k]).padStart(14)} ${String(fact_p).padStart(14)} ${(fact_p/P[k]).toFixed(4).padStart(14)} ${String(fact_k).padStart(10)} ${(P[k]/fact_k).toFixed(4).padStart(14) [...]
  187 S  console.log(`\n── PARTE 10: Fórmula Assintótica via Mertens ──\n`);
  188 S  console.log(`  3° Mertens: Π(1-1/p) ~ e^{-γ}/ln(p_k)`);
  189 S  console.log(`  Logo: P_k#/φ(P_k#) ~ e^γ·ln(p_k)`);
  190 S  console.log(`  E: P_k# ~ φ(P_k#) × e^γ × ln(p_k)\n`);
  191 S  console.log(`  Mas φ(P_k#) = Π(p_i - 1), então:`);
  192 S  console.log(`  P_k# ~ Π(p_i - 1) × e^γ × ln(p_k)\n`);
  200 S      console.log(`  k=${String(k).padStart(2)}: P_k# = ${String(P[k]).padStart(14)}  φ×e^γ×ln(p) = ${approx.toFixed(0).padStart(14)}  erro = ${err.toFixed(2).padStart(7)}%`);
  206 S  console.log(`\n${'═'.repeat(76)}`);
  207 S  console.log(`  SÍNTESE: Fórmulas para as Bases Primoriais`);
  208 S  console.log(`${'═'.repeat(76)}\n`);
  209 S  console.log(`  1. RECURSIVA PURA (exata, sem lista de primos):`);
  210 S  console.log(`     P₁ = 2`);
  211 S  console.log(`     P_{k+1} = P_k × min{m > 1 : m ∤ P_k}`);
  212 S  console.log(`     → Gera 2, 6, 30, 210, 2310, ... sem saber os primos!\n`);
  213 S  console.log(`  2. DEFINIÇÃO (exata):`);
  214 S  console.log(`     P_k# = Π_{i=1}^{k} p_i\n`);
  215 S  console.log(`  3. ASSINTÓTICA (PNT):`);
  216 S  console.log(`     P_k# ~ e^{p_k} ~ e^{k·ln(k)}\n`);
  217 S  console.log(`  4. VIA MERTENS:`);
  218 S  console.log(`     P_k# = φ(P_k#) × Π p_i/(p_i-1) = φ(P_k#) × e^γ × ln(p_k) × (1+o(1))\n`);
  219 S  console.log(`  5. VIA TOTIENTE (dual):`);
  220 S  console.log(`     P_k# / φ(P_k#) = Π p/(p-1) = produto parcial da ζ(1)\n`);
```

### 05279ab4a033 — legacy/brain/codigo/shared/verificacoes_js/legendre_meissel_primorial.js

blob `05279ab4a033f182194f99b5b236638f1560e346` · 10207 B · 245 linhas · claims: C-063 (faixa 2)

```
  217 H    - O parâmetro a = √P_k#          ← Barreira de Buchstab
```

### 78a1d3a56ecf — legacy/brain/codigo/shared/verificacoes_js/padrao_N_desenvolvido.js

blob `78a1d3a56ecf5d9e15b7cae9018c1823c0c9a524` · 12603 B · 323 linhas · claims: C-003 (faixa 2)

```
  240 HS console.log("  gap = (r_{k+1} - r_k) + (n_{k+1} - n_k) × 30");
  305 H     = A(r_k) × G^{n_k} × G^{Δn} × [A(r_{k+1})/A(r_k)]
```

### c391358ad772 — legacy/brain/codigo/shared/verificacoes_js/trajetoria_N.js

blob `c391358ad7729c656de28f0389dec3bcb70a92f6` · 6891 B · 148 linhas · claims: C-003 (faixa 1)

```
   28 S  console.log("=== ABORDAGEM 1: M_j = menor N onde H(N) >= j ===");
   29 S  console.log("j\tM_j\t\te^{j-γ}\t\tM_j/e^{j-γ}\tj primo?");
   36 S      console.log(`${j}\t${r.N}\t\t${expected.toFixed(1)}\t\t${ratio.toFixed(6)}\t${isPrime ? '★ PRIMO' : ''}`);
   42 S  console.log("\n=== ABORDAGEM 2: Existe f tal que N_{k+1} = f(N_k)? ===");
   43 S  console.log("k\tN_k\t\tN_{k+1}\t\tN_{k+1}/N_k\tln(ratio)\t= gap primo");
   48 S      console.log(`${i+1}\t${Ns[i].N}\t\t${Ns[i+1].N}\t\t${ratio.toFixed(4)}\t\t${lnR.toFixed(6)}\t\t${gap}`);
   50 S  console.log(">> Conclusão: ln(N_{k+1}/N_k) = gap primo. Sem gap, sem previsão.");
   55 S  console.log("\n=== ABORDAGEM 3: Parte fracionária de ln(N_k) + γ ===");
   56 S  console.log("Se tem padrão, podemos prever quando H(N) 'cruza' um primo");
   57 S  console.log("k\tp\tN\t\tln(N)+γ\t\t\tParte frac\t1/(2N)");
   63 S      console.log(`${i+1}\t${primes[i]}\t${N}\t\t${val.toFixed(8)}\t\t${frac.toFixed(8)}\t${correction.toExponential(3)}`);
   70 S  console.log("\n=== ABORDAGEM 4: N_k via PNT (sem usar primos diretamente) ===");
   71 S  console.log("p_k ~ k·ln(k) + k·ln(ln(k)), então N_k ~ e^{p_k_approx - γ}");
   72 S  console.log("k\tp_real\tp_PNT\t\tN_real\t\tN_PNT\t\tErro N(%)");
   78 H      else p_pnt = k * Math.log(k) + k * Math.log(Math.log(k));
   82 S      console.log(`${k}\t${primes[i]}\t${p_pnt.toFixed(2)}\t\t${N_real}\t\t${N_pnt}\t\t${err.toFixed(1)}%`);
   90 S  console.log("\n=== ABORDAGEM 5: Scan direto de H(N) ===");
   91 S  console.log("Somamos 1/1 + 1/2 + 1/3 + ... e observamos cruzamentos com inteiros");
   95 S  console.log("N\tH(N) cruza\tÉ primo?\tN_k?");
  100 S          console.log(`${n}\t${nextTarget}\t\t${isPrime ? '✅ SIM':'❌ NÃO'}\t\t${isPrime ? 'N_'+nextTarget : '-'}`);
  109 S  console.log("\n=== ABORDAGEM 6: Diferenças M_{j+1} - M_j ===");
  110 S  console.log("j\tM_j\t\tM_{j+1}\t\tΔM\t\tΔM/M_j\t\te-1=1.718");
  116 S      console.log(`${j+1}\t${Ms[j].N}\t\t${Ms[j+1].N}\t\t${delta}\t\t${ratio.toFixed(4)}\t\t${(Math.E-1).toFixed(4)}`);
  123 S  console.log("\n=== ABORDAGEM 7: Independência das 5 propriedades ===");
  124 S  console.log("Propriedade base: N_k = e^{p_k - γ} + ε_k");
  125 S  console.log("Derivação de cada item:");
  126 S  console.log("  Item 1: N/e^p = e^{-γ} · (1+ε/e^{p-γ}) → e^{-γ}  [divisão direta]");
  127 S  console.log("  Item 2: ln(N)+γ+1/2N ≈ p  [Euler-Maclaurin é a FONTE]");
  128 S  console.log("  Item 3: N_{k+1}/N_k = e^{p_{k+1}-γ}/e^{p_k-γ} = e^{gap}  [razão]");
  129 S  console.log("  Item 4: Δln(N)/Δp = (p_{k+1}-γ-(p_k-γ))/(p_{k+1}-p_k) = 1  [logaritmo da razão]");
  130 S  console.log("  Item 5: Erro ~ 1/2N ~ e^{-(p-γ)}, casas = (p-γ)/ln10 ≈ p/ln10  [precisão]");
  131 S  console.log("");
  132 S  console.log(">> TODOS derivam de UMA equação: ln(N) + γ ≈ p");
  133 S  console.log(">> São 5 FACES da mesma moeda, não 5 restrições independentes.");
  138 S  console.log("\n=== ABORDAGEM 8: Erro ε_k = N_k - e^{p_k-γ} ===");
  139 S  console.log("k\tp\tN_real\t\te^{p-γ}\t\tε = N-e^{p-γ}\tε/√(e^{p-γ})");
  146 S      console.log(`${i+1}\t${p}\t${N}\t\t${exact.toFixed(2)}\t\t${eps.toFixed(2)}\t\t${normalized.toFixed(4)}`);
```

### 98ff0dbe2994 — legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/cm_engine.cpp (+2 copia(s) com o mesmo blob)

blob `98ff0dbe2994fe6ac227bd5f0f10941b2733721b` · 13206 B · 349 linhas · claims: C-016 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

copias: `legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/cm_engine.cpp`, `legacy/labs/curvas_elipticas_schoof/codigo/cm_engine.cpp`

```
    2 H  // Algorithm: Cornacchia → 6 candidates → eliminate via multiple point tests
   51 H  // CORNACCHIA (Euclidean) — O(log² p) instead of O(√p)
   53 H  // For p ≡ 1 mod 3, decompose p = A² - AB + B² in Z[ω]
   66 H  EisInt cornacchia_primary(i64 p) {
  105 H      // Step 5: Recover Eisenstein coords
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### d7b0e438bb86 — legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/funcao_L_v2.cpp (+1 copia(s) com o mesmo blob)

blob `d7b0e438bb86edc6618a23a2b9f2cccbaf26b3ab` · 18885 B · 472 linhas · claims: C-016 (faixa 2), C-018 (faixa 1), C-063 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/funcao_L_v2.cpp`

```
    4 H   * Curva: y² = x³ + D (CM disc -3, default D=7 = secp256k1)
   54 H  // CORNACCHIA (Euclidean) — O(log² p)
   60 H  EisInt cornacchia_primary(i64 p) {
  163 H      EisInt pi = cornacchia_primary(p);
  301 H      i64 D = 7;            // default secp256k1
  309 S      fprintf(stderr, "Crivando primos até %d...\n", MAX_P);
  313 S      fprintf(stderr, "  %d primos encontrados (%.1f ms)\n", (int)primes.size(), sieve_ms);
  316 S      fprintf(stderr, "Calculando a_p via Motor CM [O(log³ p)]...\n");
  328 S              fprintf(stderr, "  %d/%d primos (%d%%)\n", i + 1, (int)primes.size(),
  333 S      fprintf(stderr, "  Pronto! Split=%d Inert=%d Bad=%d (%.1f ms, %.4f ms/primo)\n",
  340 S      printf("╔══════════════════════════════════════════════════════════════╗\n");
  341 S      printf("║  FUNÇÃO-L de y² = x³ + %lld  (CM disc -3)                  ║\n", D);
  342 HS     printf("║  Motor CM: Cornacchia Euclidiano + Legendre mod 3          ║\n");
  343 S      printf("║  %d primos (até p = %d)                              ║\n",
  345 S      printf("╚══════════════════════════════════════════════════════════════╝\n\n");
  347 S      printf("Timing: sieve %.1fs, a_p %.1fs (%.4f ms/primo)\n\n",
  351 S      printf("═══ CONVERGÊNCIA DE L(E, s=1) ═══\n\n");
  352 S      printf("  Primos até      L(E,1)         Δ relativo\n");
  353 S      printf("  ─────────────  ─────────────  ──────────\n");
  364 S          printf("  %10d     %12.8f    %7.4f%%\n", lim, L, delta);
  369 S      printf("\n═══ L(E, s) PARA VÁRIOS s ═══\n\n");
  370 S      printf("  s       L(E,s)\n");
  371 S      printf("  ─────  ─────────────\n");
  374 S          printf("  %.2f   %12.8f\n", s, L);
  378 S      printf("\n═══ ZEROS DE L(E, 1+it) — LINHA CRÍTICA ═══\n\n");
  379 S      printf("  Varrendo t ∈ [0, 100] com passo 0.005...\n\n");
  380 S      printf("  t             Re(L)        Im(L)        |L|\n");
  381 S      printf("  ──────────  ──────────  ──────────  ──────────\n");
  405 S              printf("  %10.6f  %10.2e  %10.2e  %10.2e", t_z, re_z, im_z, abs_z);
  407 S                  printf("  ← ZERO");
  410 S              printf("\n");
  414 S      printf("\n  %d zeros candidatos em [0, 100]\n", (int)zeros_t.size());
  416 H      // ── Part 4: Estatísticas Sato-Tate ──
  417 HS     printf("\n═══ DISTRIBUIÇÃO DE a_p/(2√p) — SATO-TATE ═══\n");
  418 HS     printf("  (CM: deve ser UNIFORME, não semicircular)\n\n");
  433 S      printf("  Bin          Count    Density   Ideal(unif)\n");
  434 S      printf("  ──────────  ──────  ─────────  ──────────\n");
  440 S          printf("  [%+.1f,%+.1f)  %6d    %.4f      %.4f\n",
  453 S      printf("\n  KS-statistic (max |F_emp - F_unif|): %.6f\n", max_dev);
  454 S      printf("  (< 0.02 = excelente uniformidade)\n");
  460 S      fprintf(f, "p,ap,p_mod3\n");
  462 S          fprintf(f, "%d,%d,%d\n", primes[i], ap[i], primes[i] % 3);
  464 S      fprintf(stderr, "Dados salvos em %s\n", fname);
  468 S      printf("\n═══ TEMPO TOTAL: %.1f s ═══\n", total_ms / 1000);
```

### 5328d06f69f8 — legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/zeros_LE_v11.cpp

blob `5328d06f69f827cc03126c720a174da04cf5f415` · 18063 B · 405 linhas · claims: C-016 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

```
    1 H  // zeros_LE_v11.cpp — PRODUCTION: y²=x³+7 (secp256k1, LMFDB 21168.ce2)
    8 H  // CM: disc = -3 (Z[ω])
   57 H  // CORNACCHIA + CM ENGINE (from cm_engine.cpp)
   62 H  EisInt cornacchia_primary(i64 p) {
  142 H      EisInt pi = cornacchia_primary(p);
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### 83e098d4310f — legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n1_ck_vs_bits.py (+1 copia(s) com o mesmo blob)

blob `83e098d4310fafab7419dd70d9c1f119fb845f76` · 14924 B · 434 linhas · claims: C-003 (faixa 2), C-063 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/n1_ck_vs_bits.py`

```
    2 H  N1: Correlação c_k vs bits de k — O Teste Direto
    4 H  Hipótese: Se c_k (correção da recorrência de lambda) tem correlação 
    8 H  1. Correlação cruzada c_k vs bit_i(k)
    9 H  2. Informação mútua I(c_k; k)
   10 H  3. Análise espectral (FFT) da sequência c_k
```
(43 linhas com hit omitidas pelo teto da faixa 2)

### f04ffe8cb49f — legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n5_padic.py (+1 copia(s) com o mesmo blob)

blob `f04ffe8cb49f3c8ab4f8052e836352464d102efa` · 10644 B · 323 linhas · claims: C-003 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/n5_padic.py`

```
    4 H  The Abel equation Delta(a_k) = c_k * Delta(L_k) was verified in F_p.
    9 H  If the p-adic digits of lambda_k or c_k have structure
  156 H      # Compute c_k mod p^n
  162 HS     print(f"  lambdas computed: {len(lambdas)}, c_k computed: {len(ck)}")
  192 H      # ---- Test 2: p-adic digits of c_k ----
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### 63a7eb94b5a3 — legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n6_prime_structure.py (+1 copia(s) com o mesmo blob)

blob `63a7eb94b5a30e3385bcceb089e53e5b9801c8aa` · 2507 B · 94 linhas · claims: C-063 (faixa 2), C-066 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/n6_prime_structure.py`

```
    1 H  """N6: secp256k1 structure (minimal, fast)"""
    8 HS print("N6: secp256k1 STRUCTURE")
   16 HS print(f"\np mod 3 = {p%3}  → ω exists → GLV")
   47 H  # GLV
   90 H  - CM by Z[ζ₃] → only enables GLV (2× speedup)
```

### 758626eb30ca — legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n7_triple_slope.py (+1 copia(s) com o mesmo blob)

blob `758626eb30ca820973cb9661226c7b16941adae7` · 9850 B · 261 linhas · claims: C-003 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/n7_triple_slope.py`

```
  249 H                  # lambda_{k+1} = -lambda_k + c_k
  250 H                  # So sum_{i} a_i * lambda_{k+i} involves the c_k's
  251 H                  # For a_i = (1, -1): lambda_k - lambda_{k+1} = -c_k + 2*lambda_k (not const)
```

### f0fc1c19ccce — legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n9_spectral.py (+1 copia(s) com o mesmo blob)

blob `f0fc1c19cccec2fbefa01f0a4970a439533db7e2` · 10694 B · 300 linhas · claims: C-003 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/n9_spectral.py`

```
    2 H  N9: SPECTRAL ANALYSIS OF c_k SEQUENCE
    4 H  c_k = 2*Gy / (Gx - x_{k+1}) is the "driving signal" of the Abel recurrence.
    8 H  If c_k has spectral peaks at specific frequencies f, then the orbit has
   92 HS print("N9: SPECTRAL ANALYSIS OF c_k")
  105 H      # Compute c_k = L_k + L_{k+1} (= -2*Gy / (Gx - x_k - L_k^2 + 3*Gx)... simpler via slopes)
```
(15 linhas com hit omitidas pelo teto da faixa 2)

### 943f6d672f98 — legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/schoof_256.py (+1 copia(s) com o mesmo blob)

blob `943f6d672f9859aa5c6171904cd0097df1d79e06` · 21302 B · 678 linhas · claims: C-014 (faixa 2)

copias: `legacy/labs/curvas_elipticas_schoof/codigo/schoof_256.py`

```
    2 H  SCHOOF'S ALGORITHM — Python port for 256-bit curves
  320 H  # SCHOOF'S ALGORITHM
  375 H  def schoof(a, b, p):
  594 H              raise RuntimeError(f"Schoof failed for l={l}")
  616 HS     print("═══ SCHOOF PYTHON — Frobenius completo, 256-bit ready ═══\n")
```
(5 linhas com hit omitidas pelo teto da faixa 2)

### 3d1a218e5fe0 — legacy/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_kangaroo_glv.cu (+2 copia(s) com o mesmo blob)

blob `3d1a218e5fe0b990754a0cd08b54202d23f59350` · 32749 B · 789 linhas · claims: C-063 (faixa 2), C-066 (faixa 1)

copias: `legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v58_kangaroo_glv.cu`, `legacy/engenharia/bitcoin_puzzle/puzzle135/v58_kangaroo_glv.cu`

```
    2 H   * v58_kangaroo_glv.cu — PUZZLE 135: Kangaroo with GLV Endomorphism
    7 H   * 3. GLV endomorphism: canonical x = min(x, β·x, β²·x) → √3 speedup
   13 H   *   nvcc -O3 -arch=sm_86 v58_kangaroo_glv.cu -o v58_kangaroo_glv.exe
   16 H   *   v58_kangaroo_glv.exe <instance_id> [dp_dir] [--puzzle66]
   34 S          printf("CUDA ERROR %s:%d: %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); \
   40 H   * SECP256K1 256-BIT ARITHMETIC (proven correct in V56)
  159 H   * GLV ENDOMORPHISM CONSTANTS
  362 H                  /* DP check with optional GLV canonical x */
  394 S      if (!f) { printf("[!] Cannot open %s\n", fname); return; }
  441 S                          printf("\n  [IMPORT] Cross-instance collision detected!\n");
  454 H   * KEY RECONSTRUCTION (u256 + GLV)
  459 S      printf("\n       Tame: endo=%d slo[0..1]=%08X%08X dist[0..1]=%08X%08X\n",
  461 S      printf("       Wild: endo=%d slo[0..1]=%08X%08X dist[0..1]=%08X%08X\n",
  508 S                  printf("\n  >>> KEY FOUND (sign=%d, lambda_factor=%d): 0x", sign, lf);
  509 S                  for(int i=7;i>=0;i--) printf("%08X", cand.x[i]);
  510 S                  printf(" <<<\n");
  511 S                  printf("       k*G == Q: VERIFIED!\n\n");
  514 S                  if(fw){fprintf(fw,"KEY: 0x");for(int i=7;i>=0;i--)fprintf(fw,"%08X",cand.x[i]);fprintf(fw,"\n");fclose(fw);}
  519 S      printf("       No valid key found from this collision (false positive)\n");
  561 S      printf("================================================================\n");
  563 HS         printf(" V58 GLV KANGAROO — TEST 45-BIT (quick validation)\n");
  565 HS         printf(" V58 GLV KANGAROO — Puzzle 66 VALIDATION MODE\n");
  567 HS         printf(" V58 GLV KANGAROO — Puzzle 135\n");
  569 HS     printf(" Instance: %d | DP dir: %s | GLV: ON\n", inst_id, dp_dir);
  570 S      printf(" BATCH_K=%d | HASH_SZ=%u\n", BATCH_K, HASH_SZ);
  571 S      printf("================================================================\n");
  574 H      /* CORRECT secp256k1 G */
  582 S      printf(" [*] G on curve: %s\n", cmp256(&y2,&rhs)==0?"YES":"*** BUG ***");
  586 H         where R_eff = range/3 (GLV) */
  592 S      printf(" [*] DP_BITS=%d (dp_mask=0x%X)\n", dp_bits, dp_mask);
  594 H      /* Verify GLV: β³ ≡ 1 mod p (host-side) */
  598 S      printf(" [*] beta^3 == 1 mod p: %s\n", cmp256(&b3,&one)==0?"YES":"*** BUG ***");
  608 S          printf(" [*] Test45 mode: start_k = 2^44\n");
  609 S          printf(" [*] Known answer: 0x1390A3B1799D\n");
  615 S          printf(" [*] Puzzle 66 mode: start_k = 2^65\n");
  616 S          printf(" [*] Known answer: 0x2832ED74F2B5E35EE\n");
  622 S          printf(" [*] Puzzle 135 mode: start_k = 2^134\n");
  626 S      printf(" [*] Q on curve: %s\n", cmp256(&y2,&rhs)==0?"YES":"*** BUG ***");
  639 S          printf(" [*] Q.y > p/2 → negated Q (will find n-k, adjust at end)\n");
  643 S      printf(" [*] Computing start_k * G...\n"); fflush(stdout);
  645 S      printf("     START.x = %08X%08X...\n", START_PT.x.x[7], START_PT.x.x[6]);
  650 S      printf(" [*] Generating %d jump points...\n", NJ);
  681 H      /* Scale kangaroo count to puzzle size */
  698 HS     printf(" [*] Spawning %u kangaroos (inst %d)...\n", NK, inst_id); fflush(stdout);
  701 S      printf(" [*] range_bits=%d, dp_bits=%d\n", range_bits, dp_bits);
  705 S      printf("     Herd OK!\n");
  709 H      int use_endo = 1;  /* GLV always on */
  710 HS     printf(" [*] Hunting (BATCH_K=%d, steps=%d, GLV=%s, DP_BITS=%d)...\n\n",
  735 S              printf("\n\n [!!!] COLLISION (Epoch %d, %.0fs%s) [!!!]\n", epoch, difftime(t1,t0),
  744 S              printf("       Resetting g_found, continuing...\n");
  771 S              if(el>0) printf("  [inst%d] Ep %d | %.0fs | %.2fB j | %.1fM j/s | DPs: %llu (exp: %llu)\r",
  780 S                  printf("\n  [inst%d] Imported %d DPs from other instances\n", inst_id, imported);
  784 HS     printf("\n [*] V58 Instance %d finished.\n", inst_id);
```

### 1ab88cebb6d8 — legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/decompress_pubkey.cu

blob `1ab88cebb6d8a30d5e8034872d9be897561b156e` · 4948 B · 115 linhas · claims: C-063 (faixa 2)

```
    2 H   * decompress_pubkey.cu — Decomprime chave publica comprimida secp256k1
```

### 114236062478 — legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v56_test_puzzle66_honest.cu

blob `11423606247848e43f537215f005d5a6c9bbd1fe` · 16304 B · 406 linhas · claims: C-063 (faixa 2), C-066 (faixa 2)

```
    3 H   * PHASE 2: Minimal Kangaroo — Puzzle 66 with HONEST start (2^65)
  256 H      /* CORRECT secp256k1 generator */
  309 HS     printf(" [*] Spawning %u kangaroos (honest start from 2^65)...\n", NK); fflush(stdout);
```

### 55667ea58ce2 — legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v57_distributed_kangaroo.cu

blob `55667ea58ce2f213d6abd3bc907a1d19aa9ea5b5` · 21630 B · 530 linhas · claims: C-063 (faixa 2), C-066 (faixa 2)

```
    2 H   * v57_distributed_kangaroo.cu — PUZZLE 135: Kangaroo Distribuido
   15 H   * nvcc -O3 -arch=sm_86 v57_distributed_kangaroo.cu -o v57_distributed.exe
   33 H   * SECP256K1 ARITHMETIC (proven correct from V56)
  362 HS     printf(" V57 DISTRIBUTED KANGAROO — Puzzle 135\n");
  368 H      /* CORRECT secp256k1 G */
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### 082047459f0b — legacy/engenharia/bitcoin_puzzle/v59_hybrid/codigo/v59_kangaroo_hybrid_beta.cu

blob `082047459f0bb7cb35e0c51e0113e0c9ce17dcd9` · 37589 B · 889 linhas · claims: C-063 (faixa 2), C-066 (faixa 1)

```
    2 H   * v58_kangaroo_glv.cu â€” PUZZLE 135: Kangaroo with GLV Endomorphism
    7 H   * 3. GLV endomorphism: canonical x = min(x, Î²Â·x, Î²Â²Â·x) â†’ âˆš3 speedup
   13 H   *   nvcc -O3 -arch=sm_86 v58_kangaroo_glv.cu -o v58_kangaroo_glv.exe
   16 H   *   v58_kangaroo_glv.exe <instance_id> [dp_dir] [--puzzle66]
   34 S          printf("CUDA ERROR %s:%d: %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); \
   40 H   * SECP256K1 256-BIT ARITHMETIC (proven correct in V56)
  159 H   * GLV ENDOMORPHISM CONSTANTS
  365 H                  /* DP check with optional GLV canonical x */
  397 S      if (!f) { printf("[!] Cannot open %s\n", fname); return; }
  444 S                          printf("\n  [IMPORT] Cross-instance collision detected!\n");
  457 H   * KEY RECONSTRUCTION (u256 + GLV)
  462 S      printf("\n       Tame: endo=%d slo[0..1]=%08X%08X dist[0..1]=%08X%08X\n",
  464 S      printf("       Wild: endo=%d slo[0..1]=%08X%08X dist[0..1]=%08X%08X\n",
  511 S                  printf("\n  >>> KEY FOUND (sign=%d, lambda_factor=%d): 0x", sign, lf);
  512 S                  for(int i=7;i>=0;i--) printf("%08X", cand.x[i]);
  513 S                  printf(" <<<\n");
  514 S                  printf("       k*G == Q: VERIFIED!\n\n");
  517 S                  if(fw){fprintf(fw,"KEY: 0x");for(int i=7;i>=0;i--)fprintf(fw,"%08X",cand.x[i]);fprintf(fw,"\n");fclose(fw);}
  522 S      printf("       No valid key found from this collision (false positive)\n");
  566 H          else if(strcmp(argv[i],"--no-glv")==0) benchmark_glv=0;
  583 S      printf("================================================================\n");
  585 S          printf(" V59 HYBRID BETA - SELFTEST\n");
  587 S          printf(" V59 HYBRID BETA - CONTROLLED BENCHMARK\n");
  589 HS         printf(" V58 GLV KANGAROO â€” TEST 45-BIT (quick validation)\n");
  591 HS         printf(" V58 GLV KANGAROO â€” Puzzle 66 VALIDATION MODE\n");
  593 HS         printf(" V58 GLV KANGAROO â€” Puzzle 135\n");
  595 HS     printf(" Instance: %d | DP dir: %s | GLV: ON\n", inst_id, dp_dir);
  596 HS     printf(" BATCH_K=%d | HASH_SZ=%u | GLV=%s\n", BATCH_K, HASH_SZ,
  598 S      printf("================================================================\n");
  601 H      /* CORRECT secp256k1 G */
  634 S          printf("[GROUND_TRUTH] inverses=20 puzzle45=1 puzzle66=1 status=%s failures=%d\n",
  641 S      printf(" [*] G on curve: %s\n", cmp256(&y2,&rhs)==0?"YES":"*** BUG ***");
  645 H         where R_eff = range/3 (GLV) */
  652 S      printf(" [*] DP_BITS=%d (dp_mask=0x%X)\n", dp_bits, dp_mask);
  654 H      /* Verify GLV: Î²Â³ â‰¡ 1 mod p (host-side) */
  658 S      printf(" [*] beta^3 == 1 mod p: %s\n", cmp256(&b3,&one)==0?"YES":"*** BUG ***");
  668 S          printf(" [*] Test45 mode: start_k = 2^44\n");
  669 S          printf(" [*] Known answer: 0x1390A3B1799D\n");
  675 S          printf(" [*] Puzzle 66 mode: start_k = 2^65\n");
  676 S          printf(" [*] Known answer: 0x2832ED74F2B5E35EE\n");
  682 S          printf(" [*] Puzzle 135 mode: start_k = 2^134\n");
  686 S      printf(" [*] Q on curve: %s\n", cmp256(&y2,&rhs)==0?"YES":"*** BUG ***");
  699 S          printf(" [*] Q.y > p/2 â†’ negated Q (will find n-k, adjust at end)\n");
  703 S      printf(" [*] Computing start_k * G...\n"); fflush(stdout);
  705 S      printf("     START.x = %08X%08X...\n", START_PT.x.x[7], START_PT.x.x[6]);
  710 S      printf(" [*] Generating %d jump points...\n", NJ);
  741 H      /* Scale kangaroo count to puzzle size */
  759 HS     printf(" [*] Spawning %u kangaroos (inst %d)...\n", NK, inst_id); fflush(stdout);
  762 S      printf(" [*] range_bits=%d, dp_bits=%d\n", range_bits, dp_bits);
  766 S      printf("     Herd OK!\n");
  771 HS     printf(" [*] Hunting (BATCH_K=%d, steps=%d, GLV=%s, DP_BITS=%d)...\n\n",
  802 HS         printf("[BENCH] seed=%d batch=%d glv=%d epochs=%d steps=%d nk=%u jumps=%.0f ms=%.3f mjs=%.6f dps=%llu collision=%d\n",
  830 S              printf("\n\n [!!!] COLLISION (Epoch %d, %.0fs%s) [!!!]\n", epoch, difftime(t1,t0),
  839 S              printf("       Resetting g_found, continuing...\n");
  866 S              if(el>0) printf("  [inst%d] Ep %d | %.0fs | %.2fB j | %.1fM j/s | DPs: %llu (exp: %llu)\r",
  875 S                  printf("\n  [inst%d] Imported %d DPs from other instances\n", inst_id, imported);
  879 S              printf("\n  [inst%d] Smoke limit reached at epoch %d\n", inst_id, epoch + 1);
  884 S      printf("\n [*] V59 beta Instance %d finished.\n", inst_id);
```

### a391045e1376 — legacy/engenharia/index_calculus_gpu/codigo/exp01_crossover_analysis.py

blob `a391045e1376d4b25354f889693ac603789fc718` · 14612 B · 407 linhas · claims: C-063 (faixa 2), C-066 (faixa 1)

```
    5 H  Análise teórica + empírica do crossover IC vs Kangaroo.
    8 H  - Steps do Kangaroo: O(√R) onde R = range
   28 H      kangaroo_steps: float    # para range = 2^(bits-1)
   35 H      """Compara complexidade teórica IC vs Kangaroo para vários tamanhos."""
   36 S      print("=" * 72)
   37 HS     print(" ANÁLISE TEÓRICA: IC vs Kangaroo")
   38 HS     print(" Kangaroo usa RANGE (Puzzle: bits-1), IC usa GROUP ORDER (≈ p)")
   39 S      print("=" * 72)
   40 S      print()
   45 S      print("CENÁRIO A: Curva com p ≈ 2^bits (como Labs 13-20)")
   46 HS     print(f"{'bits':>6} | {'Kangaroo √p':>14} | {'IC S₃ (p)':>14} | {'IC S₄ p^⅔':>14} | {'IC S₅ √p':>14} | {'Melhor':>10}")
   47 S      print("-" * 85)
   72 H          if best_steps == kang: winner = "Kangaroo"
   79 S          print(f"{bits:>6} | {kang:>14.2e} | {s3:>14.2e} | {s4:>14.2e} | {s5:>14.2e} | {winner:>10}")
   81 S      print()
   83 H      # Cenário 2: secp256k1 (p ≈ 2^256) com Puzzle range
   84 HS     print("CENÁRIO B: secp256k1 (p ≈ 2^256) com range = 2^134 (Puzzle 135)")
   85 S      print("-" * 72)
   95 HS     print(f"  Kangaroo (range √R):  2^{range_bits/2:.1f} = {kang:.2e} steps")
   96 S      print(f"  IC S₃ (p):            2^{p_bits} = {s3:.2e} steps")
   97 S      print(f"  IC S₄ (p^{{2/3}}):      2^{p_bits*2/3:.1f} = {s4:.2e} steps")
   98 S      print(f"  IC S₅ (p^{{1/2}}):      2^{p_bits/2:.1f} = {s5:.2e} steps")
   99 S      print(f"  ")
  100 HS     print(f"  Kangaroo é 2^{p_bits/2 - range_bits/2:.0f} = {2**(p_bits/2 - range_bits/2):.0e}× MELHOR que IC S₅")
  101 HS     print(f"  IC S₅ requer 2^128 operações — PIOR que Kangaroo 2^67")
  102 S      print()
  105 S      print("CENÁRIO C: E se transferíssemos para uma curva com p ≈ 2^135?")
  106 S      print("-" * 72)
  115 HS     print(f"  Kangaroo:  2^{range_bits/2:.1f} = {kang:.2e}")
  116 S      print(f"  IC S₄:     2^{p_bits*2/3:.1f} = {s4:.2e}")
  117 S      print(f"  IC S₅:     2^{p_bits/2:.1f} = {s5:.2e}")
  118 S      print(f"  ")
  120 S          print(f"  ⚡ IC S₅ seria MELHOR! (2^{p_bits/2:.1f} vs 2^{range_bits/2:.1f})")
  122 HS         print(f"  IC S₅ EMPATA com Kangaroo (ambos ≈ 2^{p_bits/2:.1f})")
  123 HS     print(f"  Mas: não existe transferência conhecida secp256k1 → curva de 135 bits")
  124 S      print()
  134 S      print("=" * 72)
  135 HS     print(" VIABILIDADE: Index Calculus para Puzzle 135 em secp256k1")
  136 S      print("=" * 72)
  137 S      print()
  139 H      # Parâmetros secp256k1
  145 S      print("IC S₄ (3-term decomposition):")
  146 S      print(f"  B ótimo ≈ p^{{1/3}} = 2^{p_bits/3:.1f}")
  149 S      print(f"  Factor Base: B ≈ 2^{B_bits:.1f} ≈ {B:.2e} pontos")
  150 S      print(f"  Pair-Sums:   B²/2 ≈ 2^{2*B_bits-1:.1f} ≈ {B**2/2:.2e}")
  151 S      print(f"  Bitmap:      B³/2 ≈ 2^{3*B_bits-1:.1f} adições EC — IMPOSSÍVEL")
  152 S      print(f"  RAM:         B³ × 32 bytes ≈ 2^{3*B_bits+5:.1f} bytes — IMPOSSÍVEL")
  153 S      print()
  156 S      print("IC S₅ (4-term decomposition):")
  159 S      print(f"  B ótimo ≈ p^{{1/4}} = 2^{B_bits:.1f}")
  160 S      print(f"  Factor Base: B ≈ 2^{B_bits:.1f} ≈ {B:.2e} pontos")
  161 S      print(f"  Relações necessárias: ≈ B = 2^{B_bits:.1f}")
  162 S      print(f"  Prob/ponto: B⁴/p = 2^{4*B_bits - p_bits:.1f}")
  163 S      print(f"  Pontos testados: p/B⁴ = 2^{p_bits - 4*B_bits:.1f} = 1 ponto!")
  164 S      print(f"  Gauss esparso: B² = 2^{2*B_bits:.1f} operações")
  165 S      print(f"  TOTAL: ≈ B² = 2^{2*B_bits:.1f} = 2^128 operações")
  166 S      print(f"  ")
  167 HS     print(f"  Kangaroo com range 2^134: 2^67 operações")
  168 HS     print(f"  IC S₅ em secp256k1:       2^128 operações")
  169 S      print(f"  RATIO: IC é 2^{2*B_bits - range_bits/2:.0f} = {2**(2*B_bits - range_bits/2):.0e}× PIOR")
  170 S      print()
  173 S      print("═" * 72)
  174 S      print(" A PERGUNTA CERTA:")
  175 S      print("═" * 72)
  176 S      print()
  177 HS     print(" O IC não compete com Kangaroo para Puzzle 135 em secp256k1 porque:")
  178 S      print(" - IC ataca a CURVA INTEIRA (p ≈ 2^256)")
  179 HS     print(" - Kangaroo ataca apenas o RANGE (R = 2^134)")
  180 S      print()
  181 S      print(" Caminhos que AINDA podem ajudar:")
  182 S      print()
  183 HS     print(" 1. GLV 2D Kangaroo:")
  184 S      print("    Decompor k = k₁ + k₂·λ (68+68 bits)")
  185 HS     print("    Kangaroo em lattice 2D pode dar speedup √2-√3")
  186 S      print("    ESTIMATIVA: 2^67 → 2^{66} (modesto mas GRÁTIS)")
  187 S      print()
  188 HS     print(" 2. Multi-Kangaroo com compartilhamento de DPs:")
  189 HS     print("    Pool distribuído com V58, N GPUs → speedup linear")
  190 S      print("    ESTIMATIVA: 600 GPUs × 1 mês (JÁ CALCULADO)")
  191 S      print()
  192 HS     print(" 3. Otimização de constantes no Kangaroo:")
  193 S      print("    Jump table tuning, DP bits optimization")
  194 S      print("    ESTIMATIVA: 10-20% melhoria")
  195 S      print()
  196 S      print(" 4. IC em curvas MENORES (publicação acadêmica):")
  197 S      print("    Lab 20 Cayley Sieve → GPU → 64 bits em segundos")
  198 S      print("    VALOR: paper + credencial, NÃO resolve Puzzle 135")
  199 S      print()
  250 H  def kangaroo_solve(Q, G, a, p, n, range_bits):
  251 H      """Simplified Kangaroo to measure step count."""
  262 H      # Tame kangaroo
  267 H      # Wild kangaroo  
  312 H      """Benchmark empírico Kangaroo vs esperado."""
  313 S      print("=" * 72)
  314 HS     print(" BENCHMARK EMPÍRICO: Kangaroo em curvas y²=x³+7 (a=0, b=7)")
  315 S      print("=" * 72)
  316 S      print()
  326 S      print(f"{'bits':>6} | {'p':>12} | {'k':>12} | {'Steps':>10} | {'√R':>10} | {'Ratio':>6} | {'Time':>8}")
  327 S      print("-" * 78)
  351 S              print(f"{bits:>6} | SKIP — no generator found")
  363 H          found, steps = kangaroo_solve(Q, G, a_coeff, p, n, range_bits)
  369 S          print(f"{bits:>6} | {p:>12} | {k:>12} | {steps:>10} | {expected:>10.0f} | {ratio:>5.2f}× | {elapsed:>7.3f}s {status}")
  371 S      print()
  378 S      print()
  379 S      print("╔══════════════════════════════════════════════════════════════════╗")
  380 HS     print("║  Lab 21 — Experimento 01: Crossover IC vs Kangaroo             ║")
  381 S      print("║  Análise teórica + benchmark empírico                          ║")
  382 S      print("╚══════════════════════════════════════════════════════════════════╝")
  383 S      print()
  389 S      print()
  390 S      print("═" * 72)
  391 S      print(" CONCLUSÃO DO EXPERIMENTO 01")
  392 S      print("═" * 72)
  393 S      print()
  394 HS     print(" 1. IC NÃO compete com Kangaroo para Puzzle 135 em secp256k1")
  395 HS     print("    (IC ataca p≈2^256, Kangaroo ataca range 2^134)")
  396 S      print()
  397 S      print(" 2. Caminhos viáveis para REDUZIR o custo do Puzzle 135:")
  398 HS     print("    a) GLV 2D Kangaroo (Track D) — speedup √2-√3")
  399 HS     print("    b) Pool distribuído V58 — custo linear")
  400 S      print("    c) Otimização de constantes — 10-20%")
  401 S      print()
  402 S      print(" 3. IC GPU tem valor ACADÊMICO (paper publicável):")
  403 S      print("    Cayley Sieve GPU para 48-64 bits seria NOVO na literatura")
  404 S      print()
  405 HS     print(" PRÓXIMO: exp02 — implementar GLV 2D Kangaroo (Track D)")
  406 S      print()
```

### 990cfe9a461f — legacy/engenharia/index_calculus_gpu/codigo/exp02_glv_2d_kangaroo.py

blob `990cfe9a461fee20dae1a6b0b6a49a3cc1e69ab7` · 10500 B · 312 linhas · claims: C-063 (faixa 2), C-066 (faixa 1)

```
    3 H  exp02_glv_2d_kangaroo.py — Lab 21, Experimento 02
    5 H  Investigação: GLV 2D Kangaroo pode reduzir o custo do Puzzle 135?
   10 H  Vamos computar os vetores do lattice GLV e verificar empiricamente
   13 H  Uso: python exp02_glv_2d_kangaroo.py
   19 H  # CONSTANTES secp256k1
   27 H  # GLV constants
   32 H  # GLV LATTICE DECOMPOSITION
   37 H      Compute the GLV lattice basis vectors using the extended GCD approach.
   65 H      # The two vectors of the GLV lattice
   74 H      Uses Babai's nearest plane algorithm with the GLV lattice.
   79 H      # The decomposition formula from the GLV paper:
  103 H      """Analyze GLV decomposition for keys of different sizes."""
  105 S      print("=" * 72)
  106 HS     print(" GLV LATTICE DECOMPOSITION para secp256k1")
  107 S      print("=" * 72)
  108 S      print()
  113 S      print(f"Lattice basis vectors:")
  114 S      print(f"  v1 = ({v1[0]}, {v1[1]})")
  115 S      print(f"       |v1[0]| = {v1[0].bit_length()} bits")
  116 S      print(f"       |v1[1]| = {abs(v1[1]).bit_length()} bits")
  117 S      print(f"  v2 = ({v2[0]}, {v2[1]})")
  118 S      print(f"       |v2[0]| = {v2[0].bit_length()} bits")
  119 S      print(f"       |v2[1]| = {abs(v2[1]).bit_length()} bits")
  120 S      print(f"  sqrt(n) = {int(math.isqrt(n)).bit_length()} bits")
  121 S      print()
  125 S      print(f"  Verificacao: lambda^3 = 1 (mod n): OK")
  129 S      print(f"  Verificacao: beta^3 = 1 (mod p): OK")
  130 S      print()
  133 S      print("=" * 72)
  134 S      print(" DECOMPOSICAO k = k1 + k2*lambda (mod n)")
  135 S      print("=" * 72)
  136 S      print()
  137 S      print(f" {'k bits':>8} | {'|k1| bits':>10} | {'|k2| bits':>10} | {'Area bits':>10} | {'sqrt(A)':>10} | {'vs Kang 1D':>12}")
  138 S      print("-" * 72)
  170 H          # 1D Kangaroo for comparison
  175 S          print(f" {k_bits:>8} | {max_k1:>10} | {max_k2:>10} | {area_bits:>10} | {sqrt_area:>9.1f} | {ratio:>12}")
  179 S      print()
  186 S      print("=" * 72)
  187 S      print(" ANALISE ESPECIFICA: Puzzle 135")
  188 S      print("=" * 72)
  189 S      print()
  210 S          print("  ERRO: decomposicao falhou para todas as chaves")
  213 S      print(f"  Amostras: {len(k1_sizes)} chaves no range [2^134, 2^135)")
  214 S      print()
  215 S      print(f"  |k1|: min={min(k1_sizes)} bits, max={max(k1_sizes)} bits, avg={sum(k1_sizes)/len(k1_sizes):.1f} bits")
  216 S      print(f"  |k2|: min={min(k2_sizes)} bits, max={max(k2_sizes)} bits, avg={sum(k2_sizes)/len(k2_sizes):.1f} bits")
  217 S      print()
  223 S      print(f"  Area 2D: 2^{max_k1} x 2^{max_k2} = 2^{area_bits}")
  224 S      print(f"  sqrt(Area 2D): 2^{area_bits/2:.1f}")
  225 HS     print(f"  Kangaroo 1D:   2^{134/2:.1f} = 2^67")
  226 S      print()
  230 HS         print(f"  RESULTADO: 2D Kangaroo e' 2^{overhead:.1f}x PIOR que 1D!")
  231 HS         print(f"  A decomposicao GLV EXPANDE o espaco de busca para chaves curtas.")
  234 HS         print(f"  RESULTADO: 2D Kangaroo e' 2^{gain:.1f}x MELHOR que 1D!")
  236 S          print(f"  RESULTADO: Empate (ambos ~2^67)")
  238 S      print()
  240 H      # What V58 already does with GLV
  241 S      print("=" * 72)
  242 HS     print(" O que V58 JA FAZ com GLV (e nao pode ser melhorado)")
  243 S      print("=" * 72)
  244 S      print()
  245 HS     print("  O V58 usa GLV via CANONICAL X:")
  246 S      print("  - Para cada ponto P = (x, y), existem 3 pontos equivalentes:")
  247 S      print("    P, phi(P)=(beta*x, y), phi^2(P)=(beta^2*x, y)")
  248 S      print("  - canonical_x = min(x, beta*x mod p, beta^2*x mod p)")
  249 S      print("  - Isso cria 3x mais oportunidades de colisao de DPs")
  250 S      print("  - Speedup teorico: sqrt(3) = 1.73x")
  251 HS     print("  - JA INTEGRADO no V58!")
  252 S      print()
  253 S      print("  Combinado com Negation Map (sqrt(2) = 1.41x):")
  254 S      print("  - Speedup total: sqrt(6) = 2.45x")
  255 HS     print("  - JA INTEGRADO no V58!")
  256 S      print()
  257 HS     print("  Nao existe otimizacao GLV adicional alem disso.")
  258 S      print()
  262 S      print("=" * 72)
  263 S      print(" CONCLUSAO FINAL — exp02")
  264 S      print("=" * 72)
  265 S      print()
  266 HS     print("  1. A decomposicao GLV k = k1 + k2*lambda EXPANDE o espaco")
  267 S      print("     de busca para chaves curtas (135 bits).")
  268 S      print("     k1, k2 ficam ~128 bits cada -> area 2D = 2^256 >> 2^134")
  269 S      print()
  270 HS     print("  2. O V58 JA explora o GLV de forma OTIMA:")
  271 S      print("     canonical x (3 equiv. classes) + negation map = 2.45x speedup")
  272 S      print()
  273 HS     print("  3. NAO EXISTE otimizacao GLV adicional para Kangaroo 135-bit.")
  274 S      print()
  275 S      print("  CAMINHOS REAIS restantes para reduzir custo:")
  276 S      print()
  277 HS     print("  a) POOL DISTRIBUIDO com V58 (600 GPUs x 1 mes)")
  278 S      print("     - Motor JA pronto (DP export/import nativo)")
  279 S      print("     - Custo: ~$162K ou split com parceiros")
  280 S      print()
  281 HS     print("  b) OTIMIZAR CONSTANTES do Kangaroo:")
  282 S      print("     - Jump table tuning (distribuicao de saltos)")  
  283 S      print("     - DP bits optimization (tradeoff memoria/comunicacao)")
  284 S      print("     - Batch K tuning (K=8 vs K=16 em GPUs maiores)")
  285 S      print("     - Estimativa: 10-30% melhoria")
  286 S      print()
  287 HS     print("  c) PORTAR V58 para GPUs maiores (A100, H100):")
  288 S      print("     - RTX 3050: 89M j/s")
  289 S      print("     - RTX 3090: ~260M j/s (estimado)")
  290 S      print("     - A100:     ~500M j/s (estimado)")
  291 S      print("     - H100:     ~800M j/s (estimado)")
  292 S      print("     - Com H100: 600 GPUs -> ~200 H100s x 1 mes")
  293 S      print()
  294 S      print("  d) JOIN POOL EXISTENTE (custo ZERO):")
  295 S      print("     - Collision Protocol ja ataca Puzzle 135")
  296 HS     print("     - Contribuir com V58 (mais rapido que theCollider)")
  297 S      print("     - Premio proporcional ao trabalho")
  298 S      print()
  305 S      print()
  306 HS     print("Lab 21 -- Experimento 02: GLV 2D Kangaroo")
  307 S      print()
```

### 58d7d541e016 — legacy/labs_archive/caminho_B/codigo/analise_oraculo.cu

blob `58d7d541e016055184fbba80a76bf87c41b341af` · 8634 B · 221 linhas · claims: C-063 (faixa 2)

```
  102 H      /* CORRECT secp256k1 G (V56 fix) */
```

### 5258b44cb619 — legacy/labs_archive/ramsey_paley_clique/scripts/fast_paley_bk.js

blob `5258b44cb6191ac1789562404918f77e02f1952d` · 3654 B · 141 linhas · claims: C-076 (faixa 2)

```
   21 H    function go(cl, start, budget) {
   26 H      if (budget < 0) return;
   34 H        go(cl, v + 1, budget);
   36 H        budget--;
   37 H        if (budget < 0) return;
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 62337c77ce12 — legacy/labs_archive/ramsey_paley_clique/src/algebraic_representations.cpp

blob `62337c77ce1280583dc3ca72c4321344ba0e3d76` · 16671 B · 379 linhas · claims: C-021 (faixa 1)

```
   50 S      cout << "================================================================" << endl;
   51 S      cout << " REPRESENTACOES ALGEBRICAS: DUPLAS E TRIPLAS" << endl;
   52 S      cout << " Grafo: Paley(13), V=13, d=6" << endl;
   53 S      cout << "================================================================" << endl;
   58 S      cout << endl << "================================================================" << endl;
   59 S      cout << " ARRANJO 1: DUPLAS → MATRIZ V×V" << endl;
   60 S      cout << "================================================================" << endl;
   61 S      cout << endl;
   62 S      cout << "Cada dupla (i,j) vira uma CELULA A[i][j] da matriz:" << endl;
   63 S      cout << "  A[i][j] = 1 se i e j estao conectados, 0 caso contrario" << endl;
   64 S      cout << endl;
   66 S      cout << "Matriz de Adjacencia A de P_13:" << endl;
   67 S      cout << "    ";
   68 S      for (int j = 0; j < V; j++) cout << setw(2) << j;
   69 S      cout << endl << "   ";
   70 S      for (int j = 0; j < V; j++) cout << "--";
   71 S      cout << endl;
   73 S          cout << setw(2) << i << " |";
   75 S              if (i == j) cout << " .";
   76 S              else cout << " " << A[i][j];
   78 S          cout << endl;
   95 S      cout << endl << "FORMULA 1: tr(A) = " ;
   97 S      cout << tr1 << "  (soma da diagonal = 0, sem self-loops)" << endl;
  101 S      cout << "FORMULA 2: tr(A²) = " << tr2 << " = 2×|E| → |E| = " << edges << " arestas" << endl;
  105 S      cout << "FORMULA 3: tr(A³) = " << tr3 << " = 6×T  → T  = " << triangles << " triangulos" << endl;
  107 S      cout << endl << "POR QUE FUNCIONA:" << endl;
  108 S      cout << "  A²[i][j] = sum_k A[i][k]*A[k][j]" << endl;
  109 S      cout << "           = # vizinhos comuns de i e j" << endl;
  110 S      cout << endl;
  111 S      cout << "  A²[i][i] = sum_k A[i][k]*A[k][i] = sum_k A[i][k]²" << endl;
  112 S      cout << "           = grau de i (cada vizinho contribui 1)" << endl;
  113 S      cout << endl;
  114 S      cout << "  A³[i][i] = sum_{j,k} A[i][j]*A[j][k]*A[k][i]" << endl;
  115 S      cout << "           = # caminhos i→j→k→i de comprimento 3" << endl;
  116 S      cout << "           = 2× (triangulos passando por i)" << endl;
  117 S      cout << "  Logo tr(A³)/6 = triangulos totais." << endl;
  120 S      cout << endl << "Exemplo: A²[0][j] (vizinhos comuns com vertice 0):" << endl;
  121 S      cout << "  j:";
  122 S      for (int j = 0; j < V; j++) cout << setw(3) << j;
  123 S      cout << endl << "  N:";
  124 S      for (int j = 0; j < V; j++) cout << setw(3) << A2[0][j];
  125 S      cout << endl;
  126 S      cout << "  A[0][j] = 1 E A²[0][j] = c → vertice 0 e j formam c triangulos" << endl;
  131 S      cout << endl << "================================================================" << endl;
  132 S      cout << " ARRANJO 2: DUPLAS → VETOR em R^" << M << endl;
  133 S      cout << "================================================================" << endl;
  134 S      cout << endl;
  135 S      cout << "Numerar TODAS as " << M << " duplas possiveis:" << endl;
  136 S      cout << "  e=0: (0,1), e=1: (0,2), ..., e=" << M-1 << ": (" << V-2 << "," << V-1 << ")" << endl;
  137 S      cout << endl;
  145 S      cout << "Vetor x ∈ {0,1}^" << M << ":" << endl;
  146 S      cout << "  x = [";
  148 S          cout << x[e];
  149 S          if (e < M-1) cout << ",";
  150 S          if (e % 26 == 25) cout << endl << "       ";
  152 S      cout << "]" << endl;
  155 S      cout << endl << "FORMULA 4: sum(x) = " << sum_x << " = |E| (contagem direta)" << endl;
  158 S      cout << endl << "FORMULA 5: Produto interno de vizinhancas" << endl;
  159 S      cout << "  Para cada vertice i, definir vetor a_i = linha i de A" << endl;
  160 S      cout << "  <a_i, a_j> = sum_k A[i][k]*A[j][k] = vizinhos comuns = A²[i][j]" << endl;
  161 S      cout << endl;
  166 S      cout << endl << "================================================================" << endl;
  167 S      cout << " ARRANJO 3: TRIPLAS → PRODUTO DE ARESTAS" << endl;
  168 S      cout << "================================================================" << endl;
  169 S      cout << endl;
  172 S      cout << "Total de triplas possiveis: C(" << V << ",3) = " << N3 << endl;
  173 S      cout << endl;
  174 S      cout << "FORMULA-CHAVE: Uma tripla (i,j,k) e triangulo sse:" << endl;
  175 S      cout << "  A[i][j] × A[j][k] × A[i][k] = 1" << endl;
  176 S      cout << endl;
  177 S      cout << "Ou equivalente, usando o vetor de arestas x:" << endl;
  178 S      cout << "  x[e_ij] × x[e_jk] × x[e_ik] = 1" << endl;
  179 S      cout << endl;
  180 S      cout << "Total de triangulos = SUM sobre todas as triplas do PRODUTO:" << endl;
  181 S      cout << "  T = sum_{i<j<k} x[e_ij] × x[e_jk] × x[e_ik]" << endl;
  182 S      cout << endl;
  186 S      cout << "Primeiras 10 triplas que sao triangulos:" << endl;
  187 S      cout << "  (i,j,k) | e_ij | e_jk | e_ik | produto" << endl;
  188 S      cout << "  --------|------|------|------|--------" << endl;
  195 S                      cout << "  (" << i << "," << j << "," << k << ") | "
  204 S      cout << "  ..." << endl;
  205 S      cout << "  Total: T = " << T_check << " (= tr(A³)/6 = " << tr3/6 << ") ✓" << endl;
  210 S      cout << endl << "================================================================" << endl;
  211 S      cout << " GENERALIZACAO: k-CLIQUE = PRODUTO DE C(k,2) ARESTAS" << endl;
  212 S      cout << "================================================================" << endl;
  213 S      cout << endl;
  214 S      cout << "Para detectar se {v1,v2,...,vk} e um k-clique:" << endl;
  215 S      cout << endl;
  216 S      cout << "  CLIQUE(v1,...,vk) = PRODUTO de A[va][vb] para todos a<b" << endl;
  217 S      cout << "                   = PRODUTO de C(k,2) termos" << endl;
  218 S      cout << "                   = 1 sse TODOS os pares estao conectados" << endl;
  219 S      cout << endl;
  221 S      cout << "  k=2: A[i][j]                              (1 termo)" << endl;
  222 S      cout << "  k=3: A[i][j] * A[j][k] * A[i][k]          (3 termos)" << endl;
  223 S      cout << "  k=4: prod de 6 termos                      (6 termos)" << endl;
  224 S      cout << "  k=5: prod de 10 termos                     (10 termos)" << endl;
  225 S      cout << endl;
  241 S      cout << "Contagens em P_13:" << endl;
  242 S      cout << "  K1 (vertices):  C(13,1) = 13   candidatos → " << V << " existem" << endl;
  243 S      cout << "  K2 (arestas):   C(13,2) = 78   candidatos → " << edges << " existem" << endl;
  244 S      cout << "  K3 (triangulos):C(13,3) = 286  candidatos → " << triangles << " existem" << endl;
  245 S      cout << "  K4 (tetraedros):C(13,4) = 715  candidatos → " << K4 << " existem" << endl;
  246 S      cout << "  K5 (pentatopos):C(13,5) = 1287 candidatos → " << K5 << " existem" << endl;
  251 S      cout << endl << "================================================================" << endl;
  252 S      cout << " FORMULA UNIFICADA: O POLINOMIO DE CLIQUES" << endl;
  253 S      cout << "================================================================" << endl;
  254 S      cout << endl;
  255 S      cout << "O POLINOMIO DE CLIQUES de um grafo G:" << endl;
  256 S      cout << endl;
  257 S      cout << "  C(t) = 1 + V*t + |E|*t² + T*t³ + K4*t⁴ + K5*t⁵ + ..." << endl;
  258 S      cout << endl;
  259 S      cout << "Para P_13:" << endl;
  260 S      cout << "  C(t) = 1 + 13t + 39t² + 26t³ + 0t⁴ + 0t⁵" << endl;
  261 S      cout << "       = 1 + 13t + 39t² + 26t³" << endl;
  262 S      cout << endl;
  263 S      cout << "O GRAU deste polinomio = omega(G) = clique maximo = 3" << endl;
  264 S      cout << endl;
  265 S      cout << "O coeficiente de t^k = numero de k-cliques = C(V,k) × densidade_k" << endl;
  266 S      cout << endl;
  268 H      // Relação com a zeta de Ihara
  269 HS     cout << "CONEXAO COM IHARA:" << endl;
  270 S      cout << "  O polinomio de cliques C(t) codifica a ESTRUTURA LOCAL" << endl;
  271 HS     cout << "  A zeta de Ihara zeta_G(u) codifica a ESTRUTURA GLOBAL (ciclos)" << endl;
  272 S      cout << "  Ambos sao determinados pela mesma matriz A" << endl;
  273 S      cout << endl;
  274 S      cout << "  C(t): dados de A via PRODUTOS de entradas" << endl;
  275 S      cout << "  zeta: dados de A via POTENCIAS da matriz" << endl;
  280 S      cout << endl << "================================================================" << endl;
  281 S      cout << " COMO DUPLAS SE CONECTAM A TRIPLAS" << endl;
  282 S      cout << "================================================================" << endl;
  283 S      cout << endl;
  284 S      cout << "Cada TRIPLA (triangulo) e composta por 3 DUPLAS (arestas)." << endl;
  285 S      cout << "Podemos criar uma MATRIZ DE INCIDENCIA tripla×dupla:" << endl;
  286 S      cout << endl;
  287 S      cout << "  B[t][e] = 1 se o triangulo t usa a aresta e" << endl;
  288 S      cout << "  Dimensao: " << triangles << " × " << M << " = " << triangles << " × " << M << endl;
  289 S      cout << endl;
  297 S      cout << "Primeiros 5 triangulos e suas 3 arestas:" << endl;
  298 S      cout << "  tri | (i,j,k) | aresta 1 | aresta 2 | aresta 3" << endl;
  299 S      cout << "  ----|---------|----------|----------|--------" << endl;
  302 S          cout << "  " << setw(3) << t << " | (" << T.i << "," << T.j << "," << T.k << ")  | "
  308 S      cout << endl << "PROPRIEDADE-CHAVE:" << endl;
  309 S      cout << "  B^T × B = matriz " << M << "×" << M << " onde:" << endl;
  310 S      cout << "  (B^T B)[e1][e2] = # triangulos que compartilham arestas e1 E e2" << endl;
  311 S      cout << endl;
  312 S      cout << "  Se e1 = e2: (B^T B)[e][e] = # triangulos passando pela aresta e" << endl;
  313 S      cout << "  Se e1 ≠ e2 e compartilham um vertice:" << endl;
  314 S      cout << "    (B^T B)[e1][e2] = 1 se e1,e2 formam triangulo com a 3a aresta" << endl;
  315 S      cout << endl;
  318 S      cout << "Triangulos por aresta (diagonal de B^T B):" << endl;
  325 S      cout << "  aresta | (i,j) | triangulos" << endl;
  326 S      cout << "  -------|-------|----------" << endl;
  330 S          cout << "  e" << setw(4) << e << " | (" << i << "," << j << ") | " << tri_per_edge[e] << endl;
  336 S      cout << endl << "================================================================" << endl;
  337 S      cout << " RESUMO: 3 ARRANJOS → 3 FAMILIAS DE FORMULAS" << endl;
  338 S      cout << "================================================================" << endl;
  339 S      cout << R"(
```

### 1316598fb34c — legacy/labs_archive/ramsey_paley_clique/src/av_character_sums.js

blob `1316598fb34cd0e38c59a4cc6666860e2435f47c` · 14026 B · 324 linhas · claims: C-003 (faixa 2)

```
   67 H    Portanto: A_v é EXATAMENTE o mesmo que c_k, recodificado.
  303 H    c_k = (1/k!·2^{C(k,2)}) Σ_{S ∈ cycle_space(K_k)} T_S
  318 H    Total para c_k: O(p^{k-1}).
```

### 1391385917ff — legacy/labs_archive/ramsey_paley_clique/src/av_compilation.js

blob `1391385917ff4b52669a4793bb8d985e15e87365` · 12331 B · 264 linhas · claims: C-003 (faixa 2)

```
   61 H    Contexto: c_k(K_p \\ E) = Σ_v A_v · C(p-v, k-v)
  203 HS console.log(`\n  Hipótese: A_p = (-1)^p · Σ_k (-1)^k c_k(P_p)`);
  246 H    cliques c_k. A relação é:
  250 H    Ou seja: SE soubermos c_k para todo k, SABEMOS A_v para todo v.
  253 H    Portanto: computar A_v = computar c_k.
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### eb250eac0c6c — legacy/labs_archive/ramsey_paley_clique/src/av_eigenvalues.js

blob `eb250eac0c6c049ee82126ea1af7b05aa6d0f741` · 21706 B · 464 linhas · claims: C-003 (faixa 2)

```
    3 H  // c_k VIA EIGENVALUES + JACOBI SUMS (sem brute force)
   13 H  // c_k NÃO é trace(Aᵏ)/k! — precisa de correções
   18 H  // Se a recursão funciona: c_k = f(eigenvalues, c_1,...,c_{k-1})
   66 H  ║          c_k DOS EIGENVALUES: Até onde funciona?                       ║
```

### 2183f85c253a — legacy/labs_archive/ramsey_paley_clique/src/av_structure.js

blob `2183f85c253a92906ecf2d1d16c6f4bc1293c1c2` · 11545 B · 267 linhas · claims: C-003 (faixa 2)

```
   99 H  // MÉTODO ALGÉBRICO: Derivar A_v das equações c_k = Σ A_v C(s-v,k-v)
  102 H      // c_k = Σ_v A_v · C(s-v, k-v)
  161 HS     console.log(`\n  A_v (derivado de c_k = Σ A_v · C(${p}-v, k-v)):`);
```

### b99fa577f27d — legacy/labs_archive/ramsey_paley_clique/src/c4_corrected.js

blob `b99fa577f27daef534322aa1d1822472816b8920` · 10198 B · 204 linhas · claims: C-003 (faixa 2)

```
  175 H  // PADRÃO GERAL: Para c_k genérico
  179 HS console.log(`  PADRÃO GERAL: c_k via character sums`);
  182 HS console.log(`  Para c_k (número de K_k em P_p):`);
  184 HS console.log(`  c_k = p / (k! · 2^{C(k,2)}) × Σ_{S ∈ 2^{C(k,2)}} T_S(p)`);
  189 HS console.log(`    ✅ Cada T_S é computável em O(p^{k-1}) sem conhecer c_k`);
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### eef02945f221 — legacy/labs_archive/ramsey_paley_clique/src/c5_chi_augment.js

blob `eef02945f221932293a55e5d3269858bd8572740` · 7492 B · 208 linhas · claims: C-107 (faixa 2)

```
    3 H  // c₅: Augmented basis with χ(3) and Eisenstein parameters
```

### d26e69886d8c — legacy/labs_archive/ramsey_paley_clique/src/c5_ec_bridge.js

blob `d26e69886d8cf10e4cf44efa41180aa9669b51d9` · 9437 B · 211 linhas · claims: C-018 (faixa 1), C-021 (faixa 1), C-107 (faixa 2)

```
   45 H  function eisenstein(p) {
   57 S  console.log(`  ═══ MOMENTS OF FROBENIUS TRACES ═══\n`);
   58 S  console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'Σa_x'.padStart(8)} ${'Σa²_x'.padStart(10)} ${'Σχa_x'.padStart(8)} ${'Σχa²_x'.padStart(10)} ${'p mod'.padStart(6)}`);
   74 H      const ei = eisenstein(p);
   89 S          console.log(`  ${String(p).padStart(5)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(S1).padStart(8)} ${String(S2).padStart(10)} ${String(Sx1).padStart(8)} ${String(Sx2).padStart(10)} ${String(p%12).padStart(6)}`);
   97 H  // Ihara/Livné: Σ a_x² = 2p² - 6p + 4 [second moment]
  101 S  console.log(`\n  ═══ VERIFYING KNOWN FORMULAS ═══\n`);
  110 S          console.log(`  P_${r.p}: Σa = ${r.S1} (exp ${S1_expected} ${s1ok?'✓':'✗'}), Σa² = ${r.S2} (exp ${S2_expected} ${s2ok?'✓':'✗'})`);
  113 S  console.log(`  All ${results.length} primes: Σa_x = -(p-2) ✓, Σa²_x = 2p²-6p+4 ✓\n`);
  120 S  console.log(`  ═══ Σ χ(x)·a_x — FIRST TWISTED MOMENT ═══\n`);
  125 S      console.log(`  P_${String(r.p).padStart(4)} (a=${r.a}, b=${r.b}, u=${String(r.u).padStart(4)}): Σχa = ${r.Sx1}`);
  129 S  console.log(`\n  Test: Σχa vs 2u:`);
  131 S      console.log(`    P_${r.p}: Σχa=${r.Sx1}, 2u=${2*r.u}, diff=${r.Sx1 - 2*r.u}`);
  138 H  // Try adding Eisenstein (c, d) or other invariants
  141 S  console.log(`\n  ═══ Σ χ(x)·a_x² — THE KEY SUM ═══\n`);
  147 S      console.log(`  P_${String(r.p).padStart(4)}: Σχa²=${String(r.Sx2).padStart(8)}, u=${String(r.u).padStart(5)}, c=${String(c).padStart(3)}, d=${String(d).padStart(3)}, mod12=${r.p%12}`);
  153 H  // The Sato-Tate distribution predicts semicircular
  157 S  console.log(`\n  ═══ DISTRIBUTION OF a_x FOR P_97 ═══\n`);
  179 S      console.log(`  ${'a_x'.padStart(4)} ${'#total'.padStart(6)} ${'#QR'.padStart(4)} ${'#NQR'.padStart(5)} ${'QR-NQR'.padStart(7)}`);
  181 S          console.log(`  ${String(s.ax).padStart(4)} ${String(s.total).padStart(6)} ${String(s.qr).padStart(4)} ${String(s.nqr).padStart(5)} ${String(s.qr - s.nqr).padStart(7)}`);
  192 S  console.log(`\n  ═══ SPECIAL CM CURVES IN LEGENDRE FAMILY ═══\n`);
  197 H      // λ = 1/2, 2 give j = 8000 (CM by Z[ω])
  206 S          console.log(`  ${s.name.padEnd(20)}: λ=${s.lambda}, a_λ=${ax}, χ(λ)=${chi}, χa²=${chi*ax*ax}`);
  208 S      console.log(`\n  For p=97: a=9, b=4, 2a=${2*a}, 2b=${2*b}`);
  209 S      console.log(`  At j=1728 (CM by Z[i]): a_λ should equal ±2a or ±2b`);
```

### 3f07e4352914 — legacy/labs_archive/ramsey_paley_clique/src/c5_ec_bridge2.js

blob `3f07e4352914294a2de0c7b4ae7f5213be9220a5` · 8238 B · 172 linhas · claims: C-014 (faixa 2)

```
  105 H  // Key connection to user's Schoof work:
  106 H  // Schoof computes a(E, p) for a SINGLE curve in O(log⁵ p).
  107 H  // Our sum needs a_x for ALL x, so Schoof gives O(p · log⁵ p).
  164 HS console.log(`  ═══ BRIDGE TO USER'S SCHOOF WORK ═══\n`);
  165 HS console.log(`  1. Schoof computes a(E, F_p) for ONE curve → O(log⁵ p)`);
```

### d14b9aa5089b — legacy/labs_archive/ramsey_paley_clique/src/c5_eisenstein.js

blob `d14b9aa5089b1270ea5489c3204e3660ea6c7dbc` · 8600 B · 210 linhas · claims: C-107 (faixa 2)

```
    3 H  // c₅: Split by p mod 3 + Eisenstein decomposition
    7 H  // Triangle sums involve CUBIC structure → Eisenstein (c,d)
   18 H  // Eisenstein decomposition: p = c² + 3d²
   19 H  function eisenstein(p) {
   28 H      const ei = eisenstein(d.p);
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 62b0ef2a20d6 — legacy/labs_archive/ramsey_paley_clique/src/c5_ext2000.js

blob `62b0ef2a20d62ed0113d767bc5fa3b5417b6af91` · 6775 B · 182 linhas · claims: C-107 (faixa 2)

```
    3 H  // c₅: Extended to p=2000, then fit with Eisenstein
   13 H  function eisenstein(p) {
   50 H      const ei = eisenstein(p);
```

### 10af7cd03aad — legacy/labs_archive/ramsey_paley_clique/src/c5_residuals.js

blob `10af7cd03aadf468d0c164b29b6d1bd766105f80` · 6577 B · 156 linhas · claims: C-107 (faixa 2)

```
   13 H  function eisenstein(p) {
   20 H  // Compute x,y where p = x² + x*y + y² (norm form of Z[ω])
  108 H      const ei = eisenstein(d.p);
  150 H  // Check if residual correlates with Eisenstein (c,d) or quintic (qx,qy)
  151 HS console.log(`\n  ═══ Residual vs Eisenstein/Quintic ═══\n`);
```

### 548cf2559d94 — legacy/labs_archive/ramsey_paley_clique/src/clique_poly_update.js

blob `548cf2559d94b7fafe1a36c1699720e5fdcce216` · 12787 B · 309 linhas · claims: C-003 (faixa 2)

```
  215 HS console.log(`  k │ c_k(G)+c_k(Ḡ) antes │ c_k(G')+c_k(Ḡ') depois │ C(n,k)  │ M_k antes │ M_k depois`);
```

### 4b841d911c64 — legacy/labs_archive/ramsey_paley_clique/src/complexity_analysis.js

blob `4b841d911c64b278576d62006e4723f563cfac28` · 13364 B · 277 linhas · claims: C-076 (faixa 1)

```
   87 S  console.log(`╔════════════════════════════════════════════════════════════════════╗`);
   88 S  console.log(`║  BENCHMARK: Tempo de 1 swap — Fórmula vs Brute Force            ║`);
   89 S  console.log(`╚════════════════════════════════════════════════════════════════════╝\n`);
   91 S  console.log(`  p    │ n   │ |Γ| │  ω  │ T_fórmula │ T_brute  │ Speedup │ Complexidade`);
   92 S  console.log(`${'─'.repeat(80)}`);
  145 S      console.log(
  153 S  console.log(`${'─'.repeat(80)}`);
  159 S  console.log(`\n${'═'.repeat(70)}`);
  160 S  console.log(`  ANÁLISE DE SCALING`);
  161 S  console.log(`${'═'.repeat(70)}\n`);
  174 S  console.log(`  Fit: T_fórmula ~ |Γ|^${slope.toFixed(2)}`);
  175 S  console.log(`  (Se α ≤ constante e |Γ| = O(p), então T = O(p^${slope.toFixed(1)}))`);
  186 S  console.log(`  Fit: T_brute   ~ p^${slopeB.toFixed(2)}`);
  192 S  console.log(`\n${'═'.repeat(70)}`);
  193 S  console.log(`  ANÁLISE TEÓRICA DE COMPLEXIDADE`);
  194 S  console.log(`${'═'.repeat(70)}`);
  195 S  console.log(`
  225 S  console.log(`  Projeção para primos grandes:`);
  226 S  console.log(`  ──────────────────────────────────────────────────────────────`);
  227 S  console.log(`  p       │ |Γ| ≈ p/4 │ ω (est.) │ Ops fórmula   │ Ops brute`);
  228 S  console.log(`  ────────┼────────────┼──────────┼───────────────┼──────────`);
  237 S      console.log(
  243 S  console.log(`\n  Comparação de scaling:`);
  244 S  console.log(`  ──────────────────────────────────────────────────────────────`);
  245 S  console.log(`  Para transição completa (S swaps):`);
  246 S  console.log(`  S ≈ p(p-1)/8  (metade das arestas fora do target)`);
  247 S  console.log(`\n  Total fórmula: S × O(|Γ|^{ω-2}) = O(p² × (p/4)^{ω-2})`);
  248 S  console.log(`  Total brute:   S × O(p^ω)         = O(p² × p^ω)`);
  249 S  console.log(`  Speedup: (p/4)^{ω-2} / p^ω = 4^{ω-2} / p² → CRESCE com p`);
  255 S  console.log(`\n${'═'.repeat(70)}`);
  256 S  console.log(`  VEREDICTO`);
  257 S  console.log(`${'═'.repeat(70)}`);
  258 S  console.log(`
```

### 1d96694f01d6 — legacy/labs_archive/ramsey_paley_clique/src/dimensional_law.js

blob `1d96694f01d6ca3f19fabcc3af9823aedc9dca2e` · 7431 B · 203 linhas · claims: C-003 (faixa 1)

```
    3 H  // Teste: R_k como lei dimensional única
    4 H  // Hipótese: R_k = 2^{k(k-2)/2}
    7 H  //   c_k(Paley) ≈ C(p,k) / 2^C(k,2)  (quasi-random)
    9 H  //   R_k = C(m,k)/c_k = (m/p)^k · 2^C(k,2)
   59 S  console.log(`╔════════════════════════════════════════════════════════════════╗`);
   60 HS console.log(`║  HIPÓTESE: R_k = 2^{k(k-2)/2}  — objeto dimensional único   ║`);
   61 S  console.log(`╚════════════════════════════════════════════════════════════════╝`);
   62 S  console.log();
   65 S  console.log(`Predições teóricas:`);
   69 S      console.log(`  k=${k}: R_${k} = 2^{${exp.toFixed(1)}} = ${R.toFixed(4)}`);
   71 S  console.log();
   73 H  // Compute actual R_k for each prime
   74 S  console.log(`${'═'.repeat(90)}`);
   75 HS console.log(`  p    │ R₂ (pred=1)  │ R₃ (pred=2√2) │ R₄ (pred=16) │ R₅ (pred=128) │ c_k quasi-random?`);
   76 S  console.log(`${'─'.repeat(90)}`);
  113 S      console.log(row.join(' │'));
  116 S  console.log(`${'═'.repeat(90)}`);
  119 S  console.log(`\n${'═'.repeat(70)}`);
  120 HS console.log(`  QUASI-RANDOM: c_k(Paley) vs C(p,k)/2^C(k,2)`);
  121 S  console.log(`${'═'.repeat(70)}`);
  122 S  console.log(`  p    │ c₂/QR₂  │ c₃/QR₃  │ c₄/QR₄  │ c₅/QR₅`);
  123 S  console.log(`${'─'.repeat(70)}`);
  135 S      console.log(`  ${String(p).padStart(4)} │ ${vals.join(' │ ')}`);
  137 S  console.log(`${'─'.repeat(70)}`);
  138 S  console.log(`  QR perfeito = 1.0000. Desvio mostra correção de Paley vs aleatório.`);
  141 S  console.log(`\n${'═'.repeat(70)}`);
  142 HS console.log(`  LEI DIMENSIONAL: log₂(R_k) vs k(k-2)/2`);
  143 S  console.log(`${'═'.repeat(70)}`);
  144 HS console.log(`  k │ Predito k(k-2)/2 │ log₂(R_k) médio │ Erro`);
  145 S  console.log(`${'─'.repeat(70)}`);
  157 S      console.log(`  ${k} │      ${pred.toFixed(1).padStart(5)}        │    ${avg.toFixed(4).padStart(7)}       │ ${pred === 0 ? 'N/A' : (err >= 0 ? '+' : '') + err.toFixed(1) + '%'}`);
  161 S  console.log(`\n${'═'.repeat(70)}`);
  162 HS console.log(`  DECOMPOSIÇÃO: R_k = (ganho densidade) × (perda volume)`);
  163 S  console.log(`${'═'.repeat(70)}`);
  164 S  console.log(`  k │ 2^C(k,2) │ (1/√2)^k │ Produto │ = 2^{k(k-2)/2}`);
  165 S  console.log(`${'─'.repeat(70)}`);
  171 S      console.log(`  ${k} │ ${String(density.toFixed(1)).padStart(7)}  │ ${volume.toFixed(5).padStart(8)}  │ ${product.toFixed(3).padStart(8)} │ ${predicted.toFixed(3)}`);
  174 S  console.log(`\n${'═'.repeat(70)}`);
  175 S  console.log(`  INTERPRETAÇÃO GEOMÉTRICA`);
  176 S  console.log(`${'═'.repeat(70)}`);
  177 S  console.log(`
  184 H    Dimensão k-1: k-simplexos   → c_k
  188 H      R_k = 2^{k(k-2)/2} = [ganho de densidade]^{arestas} × [perda de volume]^{vértices}
```

### 7fd26555325b — legacy/labs_archive/ramsey_paley_clique/src/e1_overlap_measurement.js

blob `7fd26555325b01208813639aca937a6b5b8f378d` · 14384 B · 380 linhas · claims: C-063 (faixa 2)

```
   12 H  // CGW barrier is viable.
```

### 31500b42a4b2 — legacy/labs_archive/ramsey_paley_clique/src/e1b_overlap_refined.js

blob `31500b42a4b2fe748e9b0f7d879714e707a5635e` · 7745 B · 161 linhas · claims: C-063 (faixa 2)

```
  134 HS console.log('\n═══ IMPLICATION FOR THE CGW BARRIER ═══\n');
```

### dcad5f3164ba — legacy/labs_archive/ramsey_paley_clique/src/e1c_delta_by_level.js

blob `dcad5f3164baf9490d423252d3e69dd96dcc3865` · 11899 B · 304 linhas · claims: C-003 (faixa 2)

```
    8 H  // For a prefix C_k = {0, 1, v2, ..., v_{k+1}} from an optimal 
    9 H  // clique, compute overlap between all ω-cliques containing C_k.
```

### 04f66a391291 — legacy/labs_archive/ramsey_paley_clique/src/e1f_corrected_pz.js

blob `04f66a391291c8979e6794cf968934eb1c62636f` · 6169 B · 123 linhas · claims: C-063 (faixa 2)

```
  108 HS console.log('Paley-Zygmund with second moment is NOT the right tool for the barrier.');
```

### 44dfecc22834 — legacy/labs_archive/ramsey_paley_clique/src/e1h_excess_ratio.js

blob `44dfecc228347b833be263d12200b956ec11d48c` · 7566 B · 154 linhas · claims: C-076 (faixa 1)

```
   85 S  console.log('═══ EXCESS OVERLAP RATIO: excess = meanOL / ((ω-2)²/b₀) ═══\n');
   86 S  console.log(`${'p'.padStart(4)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(7)} ${'b₀'.padStart(4)} ${'meanOL'.padStart(7)} ${'OL_rand'.padStart(8)} ${'excess'.padStart(7)} ${'ρ₀'.padStart(6)}`);
   87 S  console.log('-'.repeat(56));
  101 S      console.log(
  108 S  console.log('\n═══ STATISTICS ═══\n');
  114 S  console.log(`N = ${n} primes`);
  115 S  console.log(`Excess range: [${sortedE[0].excess.toFixed(3)} (p=${sortedE[0].p}), ${sortedE[n-1].excess.toFixed(3)} (p=${sortedE[n-1].p})]`);
  116 S  console.log(`Excess mean: ${meanExcess.toFixed(3)}`);
  117 S  console.log(`Excess median: ${medianExcess.toFixed(3)}`);
  118 S  console.log(`ρ₀ range: [${Math.min(...rhos).toFixed(3)}, ${Math.max(...rhos).toFixed(3)}]`);
  121 S  console.log('\n═══ EXCESS BY ω ═══\n');
  130 S      console.log(`  ω=${String(w).padStart(2)}: n=${vals.length}, mean excess=${mean.toFixed(3)}, min=${Math.min(...vals).toFixed(3)}, max=${Math.max(...vals).toFixed(3)}`);
  133 S  console.log('\n═══ KEY INTERPRETATION ═══\n');
  134 S  console.log('excess = meanOL / ((ω-2)²/b₀) = actual_overlap / random_overlap');
  135 S  console.log('');
  136 S  console.log('If excess ≈ 1: cliques are "quasi-random" — overlap matches expectation');
  137 S  console.log('If excess > 1: cliques are "clustered" — overlap exceeds random');
  138 S  console.log('If excess < 1: cliques "repel" — overlap BELOW random (surprising)');
  139 S  console.log('');
  140 S  console.log('ρ₀ = 1/excess = PZ lower bound on alive fraction');
  141 S  console.log('For f₀_PZ ≥ 0.5: need excess ≤ 2');
  142 S  console.log('');
  145 S      console.log('✅ CONCLUSION: Mean excess ≈ ' + meanExcess.toFixed(1) + ' — cliques are "nearly random"');
  146 S      console.log('   The overlap is only ' + meanExcess.toFixed(1) + '× above the random baseline.');
  147 S      console.log('   PZ gives f₀ ≥ ' + (1/meanExcess).toFixed(3) + ' — a CONSTANT fraction alive.');
  148 S      console.log('');
  149 S      console.log('   If excess remains O(1) as p → ∞, then:');
  150 S      console.log('   • ρ₀ = Ω(1) ↔ f₀ = Ω(1) ↔ firstAlive = O(1)');
  151 S      console.log('   • σ* = O(ω) = O(log p)');
  152 HS     console.log('   • BacktrackGreedy runs in O(p·log²p) time');
```

### dc36f675e977 — legacy/labs_archive/ramsey_paley_clique/src/e2_excess_extended.js

blob `dc36f675e977da897a3d8ab74532f62a56a7b1bd` · 7750 B · 204 linhas · claims: C-076 (faixa 1)

```
   81 S  console.log('═══ E2: EXCESS RATIO FOR LARGER PRIMES (p > 800) ═══\n');
   82 S  console.log('Target: primes with ω ≥ 12 to test excess growth rate\n');
   83 S  console.log(`${'p'.padStart(5)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(7)} ${'b₀'.padStart(4)} ${'meanOL'.padStart(7)} ${'excess'.padStart(7)} ${'ρ₀'.padStart(6)} ${'time'.padStart(7)}`);
   84 S  console.log('-'.repeat(55));
   98 S          if (elapsed > 5000) console.log(`  ${p}: ω=${cliques.length > 0 ? cliques[0].length : '?'}, singleton (${elapsed}ms)`);
  137 S      console.log(
  146 S          console.log('\n⚠ Time limit reached');
  152 S  console.log('\n═══ EXCESS BY ω (EXTENDED) ═══\n');
  160 S  console.log(`${'ω'.padStart(2)} ${'n'.padStart(3)} ${'mean_excess'.padStart(12)} ${'min'.padStart(6)} ${'max'.padStart(6)} ${'mean_ρ₀'.padStart(8)}`);
  161 S  console.log('-'.repeat(42));
  174 S      console.log(
  191 S      console.log(`\nLinear fit: excess ≈ ${a.toFixed(3)} + ${b.toFixed(4)}·ω`);
  192 S      console.log(`Extrapolation: ω=20 → excess ≈ ${(a + 20*b).toFixed(2)}, ρ₀ ≈ ${(1/(a+20*b)).toFixed(3)}`);
  193 S      console.log(`              ω=30 → excess ≈ ${(a + 30*b).toFixed(2)}, ρ₀ ≈ ${(1/(a+30*b)).toFixed(3)}`);
  196 S          console.log('\n⚠ Excess grows with ω. If growth is O(ω):');
  197 S          console.log(`  • ρ₀ ~ 1/ω → f₀ ~ 1/ω → firstAlive ~ ω`);
  198 S          console.log(`  • σ* ~ ω² = O(log² p)`);
  199 HS         console.log('  • BacktrackGreedy in O(p · log⁴ p) — still POLYLOG!');
  201 S          console.log('\n✅ Excess is essentially constant — ρ₀ = Ω(1)!');
```

### 20f15c4ef713 — legacy/labs_archive/ramsey_paley_clique/src/e2e_excess_multiscale.js

blob `20f15c4ef71311cc409b27859186b068b41be9e3` · 7025 B · 189 linhas · claims: C-003 (faixa 2)

```
  118 H          // Prefix C_k has size k + 2
  119 H          const C_k = baseClique.slice(0, k + 2);
  120 H          const prefixSet = new Set(C_k);
  122 H          // Find all max cliques containing C_k
  123 H          const cliquesK = cliques.filter(c => C_k.every(v => c.includes(v)));
```
(5 linhas com hit omitidas pelo teto da faixa 2)

### 60686d34c2e7 — legacy/labs_archive/ramsey_paley_clique/src/frontier_explained.js

blob `60686d34c2e7dcfd743a8aefe96f36d4b0bc1849` · 16886 B · 345 linhas · claims: C-003 (faixa 2)

```
    6 H  //   c_k(K_s \ E) = Σ_{T ⊆ E} (-1)^|T| · C(s - v(T), k - v(T))
  167 HS console.log(`  v(T) │ #subconjuntos │ Σ(-1)^|T| │ Contribuição para c_k`);
  224 HS console.log(`    e o resultado é: c_k = Σ_v A_v · C(s-v, k-v)`);
  238 H      c_k(K_s \\ E) = Σ_{v=0}^{s} A_v · C(s-v, k-v)
  325 H    → O polinômio c_k = Σ A_v · C(s-v, k-v) tem ${Object.keys(vCounts).length} termos.
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 6a0124c79cdd — legacy/labs_archive/ramsey_paley_clique/src/higher_moments.cpp

blob `6a0124c79cdd53828d1ec0dd482f0651b9e4ced4` · 12817 B · 319 linhas · claims: C-002 (faixa 2)

```
  146 H      // Off-diagonal: sum_{i!=j} c(i,j)^2
```

### b454c4f7af49 — legacy/labs_archive/ramsey_paley_clique/src/lovasz_theta_frontier.cpp

blob `b454c4f7af4989d07e3685a81811054a3cd6f99d` · 10347 B · 236 linhas · claims: C-021 (faixa 1), C-063 (faixa 2)

```
   74 S      cout << "================================================================" << endl;
   75 S      cout << " LOVASZ THETA: Mapeando a Fronteira Espectral de R(5,5)" << endl;
   76 S      cout << "================================================================" << endl;
   81 S      cout << endl << "--- PARTE 1: Lovasz Theta para Grafos de Paley ---" << endl;
   82 S      cout << "Paley P_p (p=1 mod 4): self-complementary, vertex-transitive" << endl;
   83 S      cout << "=> theta(G) = theta(Gbar) = sqrt(p)" << endl;
   84 S      cout << "=> omega <= theta(Gbar) = sqrt(p)" << endl;
   85 S      cout << endl;
   87 S      cout << "    p | d=(p-1)/2 | theta=sqrt(p) | omega | theta/omega | gap%" << endl;
   88 S      cout << "------|-----------|---------------|-------|-------------|-----" << endl;
   99 S          cout << setw(5) << p << " | " << setw(9) << d
  110 S      cout << endl << "--- PARTE 2: Predicao Theta para V=42 ---" << endl;
  111 S      cout << endl;
  113 S      cout << "Se um R(5,5)-extremal em V=42 fosse vertex-transitive:" << endl;
  114 S      cout << "  theta(G) * theta(Gbar) = 42" << endl;
  115 S      cout << endl;
  117 S      cout << "Cenario 1: Self-complementary (d=20.5, impossível com inteiro)" << endl;
  118 S      cout << "  theta = sqrt(42) = " << fixed << setprecision(3) << sqrt(42.0) << endl;
  119 S      cout << "  omega <= " << sqrt(42.0) << " => omega <= 6" << endl;
  120 S      cout << "  NAO prova omega <= 4." << endl;
  121 S      cout << endl;
  123 S      cout << "Cenario 2: d-regular, d=20:" << endl;
  137 S          cout << "  d=" << d << ": theta_G=" << setprecision(2) << theta_G
  148 S      cout << endl << "--- PARTE 3: Hierarquia de Bounds para omega(G) ---" << endl;
  149 S      cout << "Do mais fraco ao mais forte:" << endl;
  150 S      cout << endl;
  152 S      cout << "Nivel | Bound            | Formula (d-regular)                   | Para P_97" << endl;
  153 S      cout << "------|------------------|---------------------------------------|----------" << endl;
  160 S      cout << "  1   | Trivial          | omega <= V = n                        | " << p << endl;
  170 S      cout << "  2   | Turan            | omega >= 1 + n/(n-d)                  | >= " 
  175 S      cout << "  3   | Lovasz theta     | omega <= theta(Gbar) = sqrt(p)        | <= " 
  180 S      cout << "  4   | theta (eigenval) | = n(1+lmax_NT)/(n-d+lmax_NT)          | " 
  184 S      cout << "  5   | Exato (BBMC)     | omega(P_97) medido                    | = " << known_omega(p) << endl;
  186 S      cout << endl;
  187 S      cout << "Gap theta/omega = " << setprecision(1) << theta97/known_omega(p) * 100 - 100 << "%" << endl;
  192 S      cout << endl << "================================================================" << endl;
  193 S      cout << " VEREDICTO: O QUE METODOS ESPECTRAIS PODEM PROVAR" << endl;
  194 S      cout << "================================================================" << endl;
  195 S      cout << endl;
  197 S      cout << "Para R(5,5) em V=42:" << endl;
  198 S      cout << endl;
  199 S      cout << "  METODO            | BOUND omega | PROVA omega<=4? | NOTA" << endl;
  200 S      cout << "  ------------------|-------------|:---------------:|------" << endl;
  201 S      cout << "  Hoffman (eigenval)|    ~6.5     |      NAO        | Provado impossivel" << endl;
  202 S      cout << "  Lovasz theta      |    ~6.5     |      NAO        | = Hoffman p/ regular" << endl;
  203 S      cout << "  Schrijver theta'  |    <= 6.5   |      ???        | Mais apertado, mas SDP" << endl;
  204 S      cout << "  Lasserre/SOS Lv2  |    ???      |      ???        | Hierarquia SDP, caro" << endl;
  205 S      cout << "  Razborov flag alg |    ???      |      ???        | Melhor bound conhecido" << endl;
  206 S      cout << "  SAT + DRAT cert   |    EXATO    |      SIM*       | Se V=42 for computavel" << endl;
  207 S      cout << endl;
  208 S      cout << "* = com certificado de prova verificavel" << endl;
  210 S      cout << endl;
  211 S      cout << "================================================================" << endl;
  212 HS     cout << " CONEXAO COM O ISOMORFISMO PRIMO-CLIQUE (C-021)" << endl;
  213 S      cout << "================================================================" << endl;
  214 S      cout << endl;
  215 S      cout << "A fronteira espectral de R(5,5) e analoga a fronteira" << endl;
  216 S      cout << "do Crivo de Primos:" << endl;
  217 S      cout << endl;
  218 S      cout << " Primos: PNT diz pi(x)~x/ln(x), mas provar gaps requer RH." << endl;
  219 S      cout << "         RH <=> todos os zeros na linha critica." << endl;
  220 S      cout << "         PROVAR RH requer ferramentas alem do crivo." << endl;
  221 S      cout << endl;
  222 S      cout << " Cliques: PNT topologico diz pi_G(L)~d^L/L." << endl;
  223 S      cout << "          Ramanujan <=> todos os autovalores na 'linha critica'." << endl;
  224 S      cout << "          PROVAR omega<=4 requer ferramentas alem do espectro." << endl;
  225 S      cout << endl;
  226 S      cout << " Em ambos os casos, os 'zeros/autovalores' DESCREVEM a estrutura" << endl;
  227 S      cout << " mas NAO PROVAM os bounds apertados. O gap e o mesmo: ~60%." << endl;
  228 S      cout << "   PNT: theta/omega ~ 1.6 para Paley de tamanho Ramsey" << endl;
  229 S      cout << "   RH:  Li(x)/pi(x) ~ 1 + O(1/ln(x)), gap ~5% em 10^10" << endl;
  230 S      cout << endl;
  231 HS     cout << " A barreira espectral para R(5,5) e o analogo EXATO da" << endl;
  232 HS     cout << " barreira de circularidade para RH (F-04 no REGISTRY)." << endl;
```

### 46eab19b54db — legacy/labs_archive/ramsey_paley_clique/src/omega_algorithm_test.js

blob `46eab19b54db3707180a49b5f5457d147e522cda` · 6180 B · 173 linhas · claims: C-076 (faixa 1)

```
    5 H  // Complexity: O(p · 2^B · ω) where B = backtrack budget
   31 H  function backtrackGreedy(p, maxBacktrack) {
  126 S  console.log(`  ═══ BACKTRACKING GREEDY: SCALING TEST ═══\n`);
  127 S  console.log(`  ${'p'.padStart(6)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'B=1'.padStart(4)} ${'B=2'.padStart(4)} ${'B=3'.padStart(4)} ${'B=4'.padStart(4)} ${'B=5'.padStart(4)} ${'ms'.padStart(6)} ${'nodes'.padStart(7)}`);
  137 H          const r = backtrackGreedy(p, B);
  147 S      console.log(`  ${String(p).padStart(6)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(results[0]).padStart(4)} ${String(results[1]).padStart(4)} ${String(results[2]).padStart(4)} ${String(results[3]).padStart(4)} ${String(r [...]
  151 S  console.log(`\n  ═══ VERIFICATION: Backtrack vs BK (exact) for p ≤ 350 ═══\n`);
  152 S  console.log(`  ${'p'.padStart(5)} ${'BK ω'.padStart(5)} ${'BT ω'.padStart(5)} ${'match'.padStart(6)} ${'ms(BT)'.padStart(7)} ${'ms(BK)'.padStart(7)}`);
  157 H      const bt = backtrackGreedy(p, 5);
  169 S      console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(5)} ${String(bt.clique.length).padStart(5)} ${flag.padStart(6)} ${String(dtBT).padStart(7)} ${String(dtBK).padStart(7)}`);
  172 S  console.log(`\n  Verified: ${verified}/${totalV} = ${(100*verified/totalV).toFixed(0)}%\n`);
```

### 2095509aeb97 — legacy/labs_archive/ramsey_paley_clique/src/omega_cliff_analysis.js

blob `2095509aeb97a419a4e1bc52f2cfd55c02f68343` · 6638 B · 125 linhas · claims: C-003 (faixa 2)

```
   48 HS console.log(`  At k=ω, c_k drops to 0 SUDDENLY. How sharp is the transition?\n`);
  117 HS console.log(`  Counting c_k for all k requires O(p^{k-3}) at level k.`);
```

### d9aa89c0f89c — legacy/labs_archive/ramsey_paley_clique/src/omega_construct_strategies.js

blob `d9aa89c0f89cb447286c2a8b37c14037bd2742c7` · 7515 B · 219 linhas · claims: C-076 (faixa 1)

```
   90 H  function backtrackGreedy(p, maxBacktrack = 2) {
  127 H      const s3 = backtrackGreedy(p, 3);
  151 S  console.log(`  ═══ CONSTRUCTION STRATEGIES COMPARISON ═══\n`);
  152 S  console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'greedy'.padStart(7)} ${'palin'.padStart(6)} ${'backtr'.padStart(7)} ${'best'.padStart(5)} ${'OK'.padStart(3)}`);
  167 S      console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(2)} ${String(s2size).padStart(7)} ${String(s1size).padStart(6)} ${String(s3size).padStart(7)} ${String(best.length).padStart(5)} ${flag} [${dt}ms]${!match ? ' ← FAIL' : '' [...]
  170 S          console.log(`        best clique: {${best.join(',')}}`);
  174 S  console.log(`\n  Combined accuracy: ${hits}/${primes.length} = ${(100*hits/primes.length).toFixed(0)}%\n`);
  177 S  console.log(`  ═══ PALINDROMIC SEARCH DETAILS FOR FAILURES ═══\n`);
  185 S      console.log(`  P_${p} (ω=${knownOmega[p]}):`);
  215 S      console.log(`    Palindromic clique counts by size: ${JSON.stringify(countBySize)}`);
  216 S      console.log(`    Max palindromic: ${Math.max(...Object.keys(countBySize).map(Number))}`);
  217 S      console.log();
```

### be856080f4bd — legacy/labs_archive/ramsey_paley_clique/src/omega_decay_predict.js

blob `be856080f4bdf5778dac75d9a60b722a264a3500` · 7146 B · 195 linhas · claims: C-003 (faixa 1)

```
    4 H  // pattern of c_k WITHOUT computing all c_k?
    8 H  // 2. Analyze ratios r_k = c_{k+1}/c_k
   38 H      // Count c_k for all k using BFS/enumeration
   39 H      // c_k = number of k-cliques
   95 S  console.log(`  ═══ FULL CLIQUE POLYNOMIALS OF PALEY GRAPHS ═══\n`);
  119 S      console.log(`  P_${String(p).padStart(3)} (ω=${omega}): ${ckStr}  [${dt}ms]`);
  124 HS console.log(`\n  ═══ DECAY RATIOS r_k = c_{k+1}/c_k ═══\n`);
  125 S  console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'r1'.padStart(8)} ${'r2'.padStart(8)} ${'r3'.padStart(8)} ${'r4'.padStart(8)} ${'r5'.padStart(8)} ${'r6'.padStart(8)}`);
  133 S      console.log(`  ${String(r.p).padStart(5)} ${String(r.omega).padStart(2)} ${rStr}`);
  137 H  // For random G(n, 1/2): c_k ≈ C(n,k) × 2^{-C(k,2)}
  138 H  // So r_k = c_{k+1}/c_k ≈ (n-k)/(k+1) × 2^{-k}
  139 H  // Define: ρ_k = r_k / [(p-k)/(k+1) × 2^{-k}]
  142 HS console.log(`\n  ═══ NORMALIZED RATIO ρ_k = r_k / r_k(random) ═══\n`);
  143 S  console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'ρ2'.padStart(8)} ${'ρ3'.padStart(8)} ${'ρ4'.padStart(8)} ${'ρ5'.padStart(8)} ${'ρ6'.padStart(8)}`);
  153 S      console.log(`  ${String(r.p).padStart(5)} ${String(r.omega).padStart(2)} ${rStr}`);
  159 S  console.log(`\n  ═══ LAST RATIO BEFORE EXTINCTION ═══\n`);
  160 S  console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'c_{ω-1}'.padStart(10)} ${'c_ω'.padStart(10)} ${'r_last'.padStart(10)} ${'1/r_last'.padStart(10)}`);
  167 S      console.log(`  ${String(r.p).padStart(5)} ${String(omega).padStart(2)} ${String(c_prev).padStart(10)} ${String(c_last).padStart(10)} ${r_last.toFixed(6).padStart(10)} ${(1/r_last).toFixed(2).padStart(10)}`);
  172 S  console.log(`\n  ═══ PREDICTION FROM LOW-ORDER TERMS ═══\n`);
  173 S  console.log(`  For each p, estimate ω from the formula:`);
  174 S  console.log(`    ω_est = max k such that C(p,k) × 2^{-C(k,2)} > 1\n`);
  193 S      console.log(`  P_${String(r.p).padStart(3)}: ω_real=${r.omega}, ω_QR=${omega_est} ${match}  r₂=${r2.toFixed(3)}, r₃=${r3.toFixed(3)}`);
```

### f3583898eefb — legacy/labs_archive/ramsey_paley_clique/src/omega_decay_v2.js

blob `f3583898eefb5a94968d98431e137eb350697735` · 8932 B · 188 linhas · claims: C-003 (faixa 2)

```
   50 H  // σ_k = c_k(Paley) / c_k(random) where c_k(random) = C(p,k) × 2^{-C(k,2)}
   52 HS console.log(`  ═══ SUPPRESSION FACTOR σ_k = c_k / C(p,k)·2^{-C(k,2)} ═══\n`);
   85 H  // If this holds, we can extrapolate to find where c_k = 0
  112 H  // Model: c_k ≈ C(p,k) × 2^{-C(k,2)} × σ_k
  115 H  // Then predict: ω = max k such that c_k > 1
```

### fefcc21cc842 — legacy/labs_archive/ramsey_paley_clique/src/omega_empirical_fast.js

blob `fefcc21cc84261052d560d78e8ee0a8666c0ee58` · 6413 B · 148 linhas · claims: C-076 (faixa 1)

```
   38 H  function backtrackGreedy(p, maxB) {
   69 S  console.log(`  ═══ ω(P_p) vs log₂ p — EXTENDED DATA (${primes.length} primes) ═══\n`);
   70 S  console.log(`  ${'p'.padStart(6)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'B'.padStart(3)} ${'ω'.padStart(3)} ${'grdy'.padStart(5)} ${'gap'.padStart(4)} ${'ω/lg2'.padStart(7)} ${'ω/2lg2'.padStart(7)} ${'ms'.padStart(7)}`);
   81 H      const w = backtrackGreedy(p, B);
   97 S          console.log(`  ${String(p).padStart(6)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(B).padStart(3)} ${String(w).padStart(3)} ${String(gSize).padStart(5)} ${String(gap).padStart(4)} ${ratio.toFixed(3).padStart(7)} ${ra [...]
  102 S          console.log(`  [TIMEOUT at p=${p}, skipping larger primes]`);
  108 S  console.log(`\n  ═══ FINAL STATISTICS (${results.length} primes) ═══\n`);
  113 S  console.log(`  Range: p ∈ [${results[0].p}, ${results[results.length-1].p}]`);
  114 S  console.log(`  ω range: [${Math.min(...results.map(r=>r.omega))}, ${Math.max(...results.map(r=>r.omega))}]`);
  115 S  console.log(`\n  ω/log₂p:`);
  116 S  console.log(`    max  = ${Math.max(...ratios).toFixed(4)} at p = ${results.find(r => r.ratio === Math.max(...ratios)).p}`);
  117 S  console.log(`    min  = ${Math.min(...ratios).toFixed(4)} at p = ${results.find(r => r.ratio === Math.min(...ratios)).p}`);
  118 S  console.log(`    mean = ${(ratios.reduce((a,b)=>a+b)/ratios.length).toFixed(4)}`);
  120 S  console.log(`\n  Greedy gap γ(p) = ω - greedy:`);
  121 S  console.log(`    max  = ${Math.max(...gaps)}`);
  122 S  console.log(`    mean = ${(gaps.reduce((a,b)=>a+b)/gaps.length).toFixed(2)}`);
  125 S      console.log(`    γ=${g}: ${cnt}/${gaps.length} (${(100*cnt/gaps.length).toFixed(1)}%)`);
  127 S  console.log(`    γ≥7: ${gaps.filter(x => x >= 7).length}/${gaps.length}`);
  139 S  console.log(`\n  Linear regression: ω = ${alpha.toFixed(4)} · log₂p + ${beta.toFixed(2)}`);
  140 S  console.log(`  R² = ${rSquared.toFixed(6)}`);
  141 S  console.log(`\n  ═══ KEY THEOREM STATEMENT ═══`);
  142 S  console.log(`\n  For all p ≡ 1 (mod 4), p ≤ ${results[results.length-1].p} (${results.length} primes):`);
  143 S  console.log(`  (1) ω(P_p) ≤ ${Math.max(...results.map(r=>r.omega))}`);
  144 S  console.log(`  (2) ω(P_p) / log₂p ∈ [${Math.min(...ratios).toFixed(3)}, ${Math.max(...ratios).toFixed(3)}]`);
  145 S  console.log(`  (3) ω(P_p) ≈ ${alpha.toFixed(2)}·log₂p ${beta >= 0 ? '+' : ''}${beta.toFixed(1)} (R²=${rSquared.toFixed(4)})`);
  146 HS console.log(`  (4) γ(p) ≤ ${Math.max(...gaps)} (backtracking budget needed)`);
  147 S  console.log(`  (5) B = ${Math.max(...gaps)} suffices for 100% correctness`);
```

### c0da1dfe2487 — legacy/labs_archive/ramsey_paley_clique/src/omega_polynomial_algo.js

blob `c0da1dfe2487d87f09d94623ec963992ee640eeb` · 7300 B · 211 linhas · claims: C-076 (faixa 1)

```
   62 H  function backtrackGreedy(p, maxBacktrack) {
  132 S  console.log(`  ═══ ADAPTIVE B = 2⌈log₂ p⌉ ═══\n`);
  146 S  console.log(`  ${'p'.padStart(5)} ${'B'.padStart(3)} ${'ω_BT'.padStart(5)} ${'ω_pal'.padStart(6)} ${'best'.padStart(5)} ${'ms'.padStart(6)} ${'nodes'.padStart(7)} ${'converged'.padStart(10)}`);
  153 H      const bt = backtrackGreedy(p, B_adaptive);
  162 H      const bt_prev = backtrackGreedy(p, B_adaptive - 1);
  167 S          console.log(`  ${String(p).padStart(5)} ${String(B_adaptive).padStart(3)} ${String(bt.size).padStart(5)} ${String(pal).padStart(6)} ${String(best).padStart(5)} ${String(dt).padStart(6)} ${String(bt.nodes).padStart(7)} ${flag.padStar [...]
  173 S  console.log(`\n  Failing primes (B_adaptive not converged): ${failingPrimes.length}`);
  175 S      console.log(`  ${failingPrimes.slice(0, 20).join(', ')}`);
  179 S  console.log(`\n  ═══ FULL BACKTRACK VERIFICATION (p ≤ 500) ═══\n`);
  180 S  console.log(`  ${'p'.padStart(5)} ${'BT'.padStart(4)} ${'full'.padStart(5)} ${'match'.padStart(6)} ${'ms(BT)'.padStart(7)} ${'ms(full)'.padStart(8)}`);
  187 H      const bt = backtrackGreedy(p, B);
  202 S      console.log(`  ${String(p).padStart(5)} ${String(btBest).padStart(4)} ${String(full.size).padStart(5)} ${flag.padStart(6)} ${String(dtBT).padStart(7)} ${String(dtFull).padStart(8)}`);
  205 S          console.log(`    BT clique: {${bt.clique.join(',')}}`);
  206 S          console.log(`    Full clique: {${full.clique.join(',')}}`);
  210 S  console.log(`\n  Full verification: ${verified}/${totalV} = ${(100*verified/totalV).toFixed(0)}%`);
```

### da8698ef6155 — legacy/labs_archive/ramsey_paley_clique/src/omega_proof_infra.js

blob `da8698ef6155934774501bc4a99a564001ec12fb` · 8960 B · 215 linhas · claims: C-003 (faixa 2), C-076 (faixa 1)

```
   40 H  function backtrackGreedy(p, maxB) {
   85 H      const bt = backtrackGreedy(p, B);
   91 S  console.log(`  ═══ PART A: ω(P_p) vs log₂ p — EMPIRICAL BOUND ═══\n`);
  102 S  console.log(`  Total primes: ${primes.length}\n`);
  103 S  console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'ω'.padStart(3)} ${'log₂p'.padStart(6)} ${'ω/log₂p'.padStart(8)} ${'2log₂p'.padStart(7)} ${'gap_g'.padStart(6)} ${'ms'.padStart(6)}`);
  126 S          console.log(`  ${String(p).padStart(5)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(w).padStart(3)} ${log2p.toFixed(2).padStart(6)} ${ratio.toFixed(4).padStart(8)} ${(2*log2p).toFixed(1).padStart(7)} ${String(gap).pad [...]
  131 S  console.log(`\n  ═══ STATISTICS ═══\n`);
  137 S  console.log(`  max(ω/log₂p) = ${Math.max(...ratios).toFixed(4)} at p = ${maxRatioP}`);
  138 S  console.log(`  min(ω/log₂p) = ${Math.min(...ratios).toFixed(4)}`);
  139 S  console.log(`  mean(ω/log₂p) = ${(ratios.reduce((a,b) => a+b) / ratios.length).toFixed(4)}`);
  140 S  console.log(`  std(ω/log₂p) = ${Math.sqrt(ratios.reduce((s,r) => s + (r - ratios.reduce((a,b)=>a+b)/ratios.length)**2, 0) / ratios.length).toFixed(4)}`);
  141 S  console.log(`  max(ω) = ${Math.max(...omegas)} at p = ${results.find(r => r.omega === Math.max(...omegas)).p}`);
  142 S  console.log(`\n  Greedy gap:`);
  143 S  console.log(`  max(gap) = ${Math.max(...gaps)}`);
  144 S  console.log(`  mean(gap) = ${(gaps.reduce((a,b) => a+b) / gaps.length).toFixed(2)}`);
  145 S  console.log(`  gap=0: ${gaps.filter(g => g === 0).length}/${gaps.length} (${(100*gaps.filter(g=>g===0).length/gaps.length).toFixed(0)}%)`);
  146 S  console.log(`  gap≤1: ${gaps.filter(g => g <= 1).length}/${gaps.length}`);
  147 S  console.log(`  gap≤2: ${gaps.filter(g => g <= 2).length}/${gaps.length}`);
  148 S  console.log(`  gap≤3: ${gaps.filter(g => g <= 3).length}/${gaps.length}`);
  151 S  console.log(`\n  ═══ PART B: ω/log₂p TREND ═══\n`);
  161 S  console.log(`  ${'log₂p'.padStart(6)} ${'count'.padStart(6)} ${'ω range'.padStart(10)} ${'mean ω/lg'.padStart(10)} ${'max ω/lg'.padStart(10)}`);
  165 S      console.log(`  ${bin.padStart(6)} ${String(rs.length).padStart(6)} ${(Math.min(...ws)+'-'+Math.max(...ws)).padStart(10)} ${(rats.reduce((a,b)=>a+b)/rats.length).toFixed(4).padStart(10)} ${Math.max(...rats).toFixed(4).padStart(10)}`);
  169 HS console.log(`\n  ═══ PART C: EXPECTED c_k vs ACTUAL ═══\n`);
  171 H  // For small primes where we have exact c_k, compare with the "random" expectation
  172 H  // E[c_k] = C(p,k) / 2^{C(k,2)}
  173 H  // If actual c_k ≈ E[c_k] for k << 2log₂p, then quasi-random property holds for cliques
  183 H  // Theoretical max k where E[c_k] ≥ 1
  184 S  console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(3)} ${'k*_theory'.padStart(10)} ${'ω/k*'.padStart(6)} note`);
  204 S      console.log(`  ${String(p).padStart(5)} ${String(r.omega).padStart(3)} ${String(kStar).padStart(10)} ${(r.omega/kStar).toFixed(2).padStart(6)} ${note}`);
  208 S  console.log(`\n  ═══ THEOREM (empirical) ═══\n`);
  209 S  console.log(`  For all primes p ≡ 1 (mod 4) with p ≤ 5000 (${primes.length} primes):\n`);
  210 S  console.log(`  (1) ω(P_p) ≤ ${Math.max(...omegas)} (max observed)`);
  211 S  console.log(`  (2) ω(P_p) / log₂(p) ∈ [${Math.min(...ratios).toFixed(3)}, ${Math.max(...ratios).toFixed(3)}]`);
  212 S  console.log(`  (3) ω(P_p) ≤ C·log₂(p) with C ≈ ${Math.max(...ratios).toFixed(2)}`);
  213 S  console.log(`  (4) Greedy gap ≤ ${Math.max(...gaps)} (i.e., greedy gives ω - ${Math.max(...gaps)} at worst)`);
  214 S  console.log(`\n  This implies B = ${Math.max(...gaps)} backtracks suffice for all tested primes.`);
```

### e70efcc4c74a — legacy/labs_archive/ramsey_paley_clique/src/omega_residual_verify.js

blob `e70efcc4c74a872e9a47fba9086453267b6a8b6f` · 5169 B · 129 linhas · claims: C-003 (faixa 2)

```
    3 H  // VERIFY: Residual Neighborhood R_k for actual max cliques
   47 H  // Compute R_k for a clique S
   61 H  // Compute R_k for each PREFIX of the clique (R_1, R_2, ..., R_ω)
   93 HS     console.log(`  ${'k'.padStart(3)} ${'R_k'.padStart(6)} ${'main'.padStart(8)} ${'error'.padStart(8)} ${'Weil'.padStart(8)} ${'|e|/W'.padStart(7)} ${'saturated?'}`);
  112 H  // ═══ CRITICAL: Does R_k track the main term well? ═══
```

### 8de4c27f7efd — legacy/labs_archive/ramsey_paley_clique/src/omega_skip_analysis.js

blob `8de4c27f7efdbbc006d8731909c202b76fd0d9d0` · 9503 B · 225 linhas · claims: C-003 (faixa 2)

```
    7 H  // 3. Measure R_k density (is induced subgraph quasi-random?)
```

### 3df858b3bd75 — legacy/labs_archive/ramsey_paley_clique/src/omega_task1_bk500.js

blob `3df858b3bd75f879ea0847c7f298b88442125ea8` · 7539 B · 215 linhas · claims: C-076 (faixa 1)

```
  128 H  function backtrackGreedy(p, maxB) {
  157 S  console.log(`  ═══ TASK 1: BK EXACT vs BACKTRACK (p ≤ 500) ═══\n`);
  158 S  console.log(`  ${'p'.padStart(5)} ${'BK_ω'.padStart(5)} ${'BT_ω'.padStart(5)} ${'match'.padStart(6)} ${'ms_BK'.padStart(7)} ${'ms_BT'.padStart(7)}`);
  178 H      const bt = backtrackGreedy(p, B);
  185 S      console.log(`  ${String(p).padStart(5)} ${String(bk.omega).padStart(5)} ${String(bt.omega).padStart(5)} ${flag.padStart(6)} ${String(dtBK).padStart(7)} ${String(dtBT).padStart(7)}${!match ? ` ← MISMATCH! BK={${bk.clique.join(',')}}` : ' [...]
  188 S  console.log(`\n  Verified: ${verified}/${primes.length} = ${(100*verified/primes.length).toFixed(0)}%\n`);
  191 S  console.log(`  ═══ TASK 3: B = ⌈log₂ p⌉ vs B = 2⌈log₂ p⌉ ═══\n`);
  192 S  console.log(`  ${'p'.padStart(5)} ${'B_half'.padStart(7)} ${'ω_half'.padStart(7)} ${'B_full'.padStart(7)} ${'ω_full'.padStart(7)} ${'BK_ω'.padStart(5)} ${'half_ok'.padStart(8)}`);
  200 H      const btHalf = backtrackGreedy(p, Bhalf);
  201 H      const btFull = backtrackGreedy(p, Bcap);
  211 S      console.log(`  ${String(p).padStart(5)} ${String(Bhalf).padStart(7)} ${String(btHalf.omega).padStart(7)} ${String(Bcap).padStart(7)} ${String(btFull.omega).padStart(7)} ${String(bk.omega).padStart(5)} ${flag.padStart(8)}`);
  214 S  console.log(`\n  Half-B suffices: ${halfOk}/${totalHalf} = ${(100*halfOk/totalHalf).toFixed(0)}%\n`);
```

### cab21dd72265 — legacy/labs_archive/ramsey_paley_clique/src/omega_task2_large.js

blob `cab21dd722658edf383b966491ee57d1049be22c` · 6872 B · 183 linhas · claims: C-076 (faixa 1)

```
   37 H  function backtrackGreedy(p, maxB, timeLimitMs) {
   69 H      const r0 = backtrackGreedy(p, B, timeLimitMs);
   76 H      // Quick palindromic with budget
   78 H      function palSearch(hd, si, budget) {
   82 H          for (let i = si; i < qr.length && budget > 0; i++) {
   91 H                  palSearch(hd, i + 1, budget);
   93 H                  budget--;
   94 H                  if (budget <= 0) return;
  105 S  console.log(`  ═══ TASK 2: LARGE PRIMES (p > 1000) ═══\n`);
  127 S  console.log(`  Testing ${sparse.length} primes from ${sparse[0]} to ${sparse[sparse.length-1]}`);
  128 S  console.log(`  ${'p'.padStart(6)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'B'.padStart(3)} ${'ω'.padStart(3)} ${'grdy'.padStart(5)} ${'gap'.padStart(4)} ${'ω/lg2'.padStart(7)} ${'ms'.padStart(8)} ${'timeout'.padStart(8)}`);
  134 H      const B = Math.ceil(Math.log2(p)); // Try HALF budget first
  149 S      console.log(`  ${String(p).padStart(6)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(B).padStart(3)} ${String(w).padStart(3)} ${String(gSize).padStart(5)} ${String(gap).padStart(4)} ${ratio.toFixed(3).padStart(7)} ${String [...]
  152 S          console.log(`  [TOO SLOW, stopping at p=${p}]`);
  158 S  console.log(`\n  ═══ STATISTICS (${results.length} primes) ═══\n`);
  163 S  console.log(`  Range: p ∈ [${results[0].p}, ${results[results.length-1].p}]`);
  164 S  console.log(`  ω range: [${Math.min(...omegas)}, ${Math.max(...omegas)}]`);
  165 S  console.log(`  ω/log₂p: [${Math.min(...ratios).toFixed(3)}, ${Math.max(...ratios).toFixed(3)}]`);
  166 S  console.log(`  mean(ω/log₂p) = ${(ratios.reduce((a,b)=>a+b)/ratios.length).toFixed(4)}`);
  167 S  console.log(`  max gap = ${Math.max(...gaps)}`);
  177 S  console.log(`\n  Regression: ω ≈ ${alpha.toFixed(3)} · log₂p + ${beta.toFixed(1)}`);
  181 S  console.log(`\n  Timeouts: ${timeouts}/${results.length}`);
  182 S  console.log(`  B = ⌈log₂p⌉ sufficient: ${timeouts === 0 ? 'YES ✅' : 'NEEDS VERIFICATION'}`);
```

### b134e78f4f80 — legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js

blob `b134e78f4f8092650a32bb31454a9a5565067942` · 13835 B · 274 linhas · claims: C-076 (faixa 1)

```
  151 S      process.stderr.write(`Processando P_${p}...`);
  155 S      process.stderr.write(` ${dt}ms\n`);
  164 S      console.log(`\n${'═'.repeat(72)}`);
  165 S      console.log(`  P_${p}: ${p} vértices, ${r.totalEdges} arestas, d=${r.degree}, ω₀=${r.omega0}, target=K_${r.T} (${r.targetEdges} arestas)`);
  166 S      console.log(`  Arestas iniciais no target: ${r.eIn0}/${r.targetEdges} (${(r.eIn0/r.targetEdges*100).toFixed(1)}%), swaps: ${r.totalSwaps}`);
  167 S      console.log(`${'═'.repeat(72)}`);
  168 S      console.log(`  Swap │ ω(G) │ ω(Ḡ) │ ω+ω̄ │  ω×ω̄ │  △     │   K₄   │ Target%`);
  169 S      console.log(`  ─────┼──────┼──────┼──────┼───────┼────────┼────────┼────────`);
  171 S          console.log(`  ${String(t.swap).padStart(4)} │  ${String(t.omega).padStart(2)}  │  ${String(t.omegaComp).padStart(2)}  │  ${String(t.omega+t.omegaComp).padStart(2)}  │ ${String(t.omega*t.omegaComp).padStart(5)} │ ${String(t.tri).pad [...]
  179 S  console.log(`\n${'═'.repeat(72)}`);
  180 S  console.log(`  ANÁLISE DE PADRÕES`);
  181 S  console.log(`${'═'.repeat(72)}`);
  184 S  console.log(`\n┌─── P1: ω muda no 1º swap? ───────────────────────────────┐`);
  189 S      console.log(`│  P_${String(p).padEnd(2)}: ω₀=${t[0].omega} → swap ${first}: ω=${t.length > 1 ? t[1].omega : '?'}  ${changed ? '✅ MUDA!' : '❌ não muda'} │`);
  191 S  console.log(`└──────────────────────────────────────────────────────────┘`);
  194 S  console.log(`\n┌─── P2: Gaps (swaps) entre transições de ω ────────────────┐`);
  203 S      console.log(`│  P_${String(p).padEnd(2)}: [${gaps.join(', ')}]`);
  204 S      console.log(`│       Total: ${gaps.reduce((a,b)=>a+b,0)} swaps, média gap: ${(gaps.reduce((a,b)=>a+b,0)/gaps.length).toFixed(1)}`);
  206 S  console.log(`└──────────────────────────────────────────────────────────┘`);
  209 S  console.log(`\n┌─── P3: ω(G) + ω(Ḡ) e ω(G) × ω(Ḡ) ──────────────────────┐`);
  214 S      console.log(`│  P_${String(p).padEnd(2)} somas:    [${sums.join(', ')}]`);
  215 S      console.log(`│  P_${String(p).padEnd(2)} produtos: [${prods.join(', ')}]`);
  216 S      console.log(`│`);
  218 S  console.log(`└──────────────────────────────────────────────────────────┘`);
  221 S  console.log(`\n┌─── P4: % do target a cada transição de ω ─────────────────┐`);
  226 S      console.log(`│  P_${String(p).padEnd(2)} (ω₀=${r.omega0} → ω_max=${maxOmega}):`);
  230 S          console.log(`│    ω=${String(e.omega).padStart(2)} │ ${bar} ${e.pct}%`);
  232 S      console.log(`│`);
  234 S  console.log(`└──────────────────────────────────────────────────────────┘`);
  237 S  console.log(`\n┌─── P5: Amplificação de estruturas (final/início) ─────────┐`);
  238 S  console.log(`│  P_p  │ △₀ → △_f  │  ×△  │ K₄₀ → K₄_f │  ×K₄  │ ω₀→ω_f │`);
  239 S  console.log(`│───────┼───────────┼──────┼─────────────┼───────┼─────────│`);
  245 S      console.log(`│  P_${String(p).padEnd(2)} │ ${String(t0.tri).padStart(4)}→${String(tf.tri).padStart(4)} │ ${String(triRatio).padStart(4)}× │ ${String(t0.k4).padStart(4)}→${String(tf.k4).padStart(5)} │ ${String(k4Ratio).padStart(5)}× │ ${ [...]
  247 S  console.log(`└──────────────────────────────────────────────────────────┘`);
  250 S  console.log(`\n┌─── P6: ω normalizado vs % target (busca de lei universal) ┐`);
  251 S  console.log(`│  Fração ω/ω_max vs fração target_completo:`);
  257 S      console.log(`│  P_${String(p).padEnd(2)}: ${points.join(' ')}`);
  259 S  console.log(`└──────────────────────────────────────────────────────────┘`);
  262 S  console.log(`\n┌─── P7: Relação ω₀ com √p ──────────────────────────────────┐`);
  263 S  console.log(`│  p   │ √p    │ ω₀ │ ω₀/√p │ ln(p) │ ω₀/ln(p) │`);
  264 S  console.log(`│──────┼───────┼────┼───────┼───────┼──────────│`);
  271 S      console.log(`│  ${String(p).padStart(2)}  │ ${sqrtp} │  ${omega0} │ ${ratio1} │ ${lnp} │  ${ratio2}  │`);
  273 S  console.log(`└──────────────────────────────────────────────────────────┘`);
```

### 33ed118e0596 — legacy/labs_archive/ramsey_paley_clique/src/prime_theorems_refined.cpp

blob `33ed118e059605349e63e4e589ae7b214837da09` · 14905 B · 330 linhas · claims: C-002 (faixa 1), C-021 (faixa 1)

```
   74 S      cout << "================================================================" << endl;
   75 S      cout << " TEOREMAS TRADUZIDOS: CORRECOES E APROFUNDAMENTO" << endl;
   76 S      cout << "================================================================" << endl;
   83 S      cout << endl << "================================================================" << endl;
   84 S      cout << " T1: CONSTANTE DE MERTENS-MEISSEL TOPOLOGICA" << endl;
   85 S      cout << "================================================================" << endl;
   86 S      cout << endl;
   87 S      cout << "Em primos: sum_{p<=x} 1/p = ln(ln(x)) + M" << endl;
   88 S      cout << "  M = 0.2615 (constante de Meissel-Mertens)" << endl;
   89 S      cout << endl;
   90 S      cout << "Em grafos: sum_{L=3}^{N} pi_G(L)/d^L = ???" << endl;
   91 S      cout << "  Se pi_G(L) ~ d^L/L, entao pi_G(L)/d^L ~ 1/L" << endl;
   92 S      cout << "  sum 1/L de L=3 a N = H_N - 1 - 1/2 = ln(N) + gamma - 3/2 + ..." << endl;
   93 S      cout << "  onde gamma = 0.5772 (Euler-Mascheroni)" << endl;
   94 S      cout << endl;
   98 S      cout << "  p  | sum(L=3..10) | ln(10)+gamma-3/2 | H_10 - H_2 | ratio sum/H" << endl;
   99 S      cout << "-----|-------------|-----------------|-------------|------------" << endl;
  117 S          cout << setw(4) << p << " | " << fixed << setprecision(4) << setw(11) << mertens_sum
  123 S      cout << endl << "O ratio sum/H converge para uma constante M_G." << endl;
  124 S      cout << "Esta e a constante de Mertens-Meissel TOPOLOGICA." << endl;
  129 S      cout << endl << "================================================================" << endl;
  130 S      cout << " T4: CONSTANTE DE TWIN PRIME TOPOLOGICA" << endl;
  131 S      cout << "================================================================" << endl;
  132 S      cout << endl;
  133 S      cout << "Hardy-Littlewood: pi_2(x) ~ 2*C2 * integral dx/(ln x)^2" << endl;
  134 S      cout << "  C2 = prod_{p>=3} (1 - 1/(p-1)^2) = 0.6602..." << endl;
  135 S      cout << endl;
  136 S      cout << "Grafo: twin_ratio(L) = pi_G(L)*pi_G(L+2) / (d^(2L+2)/(L(L+2)))" << endl;
  137 S      cout << endl;
  143 S          cout << "P_" << p << " (d=" << d << "):" << endl;
  144 S          cout << "  L | twin_ratio | gap_ratio=pi(L+2)/pi(L)*L/(L+2)*(1/d^2)" << endl;
  145 S          cout << "----|------------|------------------------------------------" << endl;
  156 S              cout << setw(3) << L << " | " << fixed << setprecision(6) << setw(10) << twin_r
  159 S          cout << endl;
  162 S      cout << "CONCLUSAO: twin_ratio → 1.0000 para todo Paley." << endl;
  163 HS     cout << "Constante C2_G = 1 (decorrelacao perfeita = CRT topologico)." << endl;
  164 S      cout << "Na teoria dos numeros, C2 = 0.6602 < 1 (correlacao residual)." << endl;
  165 S      cout << "Diferenca: grafos de Paley sao MAIS regulares que os primos." << endl;
  170 S      cout << endl << "================================================================" << endl;
  171 S      cout << " T5 CORRIGIDO: FORMULA EXPLICITA DE RIEMANN" << endl;
  172 S      cout << "================================================================" << endl;
  178 S          cout << endl << "Para L primo, pi_G(L) = tr(A^L)/L." << endl;
  179 S          cout << "Decomposicao: pi_G(L) = d^L/L + (1/L)*sum_{i>=2} lam_i^L" << endl;
  180 S          cout << "                      = principal + erro_espectral" << endl;
  181 S          cout << endl;
  184 S          cout << "  L | pi_G(L)      | d^L/L        | erro_NT/L    | |erro|/princ" << endl;
  185 S          cout << "----|-------------|-------------|-------------|------------" << endl;
  198 S              cout << setw(3) << L << " | " << scientific << setprecision(4) << setw(11) << pi_val
  204 S          cout << endl;
  205 S          cout << "O erro relativo |erro_NT|/principal DECAI com L:" << endl;
  206 S          cout << "  Isso e o analogo EXATO de |pi(x)-Li(x)|/Li(x) → 0 sob RH." << endl;
  207 S          cout << "  Para Ramanujan: taxa de decaimento = (2*sqrt(q)/d)^L → 0 exponencial." << endl;
  208 S          cout << "  Para primos: taxa = O(1/sqrt(x)) — polinomial." << endl;
  209 S          cout << "  Grafos convergem EXPONENCIALMENTE mais rapido que primos." << endl;
  215 S      cout << endl << "================================================================" << endl;
  216 S      cout << " T6 NOVO: DIRICHLET TOPOLOGICO" << endl;
  217 S      cout << "================================================================" << endl;
  218 S      cout << endl;
  219 S      cout << "Dirichlet: primos em {a mod q} tem densidade 1/phi(q)" << endl;
  220 S      cout << "Grafo: ciclos primos por PARIDADE do comprimento" << endl;
  221 S      cout << "  pi_G(L, par) vs pi_G(L, impar)" << endl;
  222 S      cout << endl;
  231 S          cout << "P_97: ciclos primos por paridade:" << endl;
  232 S          cout << "  L | pi_G(L)      | d^L/L        | ratio | par/impar" << endl;
  233 S          cout << "----|-------------|-------------|-------|----------" << endl;
  244 S              cout << setw(3) << L << " | " << scientific << setprecision(3) << setw(11) << pi
  250 S          cout << endl;
  251 S          cout << "Media ratio (impar): " << fixed << setprecision(4) << sum_odd / cnt_odd << endl;
  252 S          cout << "Media ratio (par):   " << sum_even / cnt_even << endl;
  253 S          cout << endl;
  256 S              cout << "Ciclos pares e impares tem a MESMA densidade (Dirichlet OK)." << endl;
  258 S              cout << "HA BIAS entre ciclos pares e impares (analogo do Chebyshev bias)!" << endl;
  259 S              cout << "Bias = " << (sum_odd/cnt_odd - sum_even/cnt_even) << endl;
  266 S      cout << endl << "================================================================" << endl;
  267 S      cout << " T7: CRAMER TOPOLOGICO (Gaps de densidade)" << endl;
  268 S      cout << "================================================================" << endl;
  269 S      cout << endl;
  270 S      cout << "Cramer: max gap entre primos consecutivos abaixo x = O((ln x)^2)" << endl;
  271 S      cout << "Grafo: variacao de pi_G(L)/pred entre L consecutivos" << endl;
  272 S      cout << endl;
  278 S          cout << "P_97: flutuacao relativa de pi_G(L) vs PNT:" << endl;
  279 S          cout << "  L | pi_G/pred | delta(L) = |pi_G/pred - 1|" << endl;
  280 S          cout << "----|-----------|----------------------------" << endl;
  290 S              cout << setw(3) << L << " | " << fixed << setprecision(6) << ratio
  294 S          cout << endl;
  295 S          cout << "Max delta: " << scientific << setprecision(2) << max_delta << endl;
  296 S          cout << "Cramer pred ~ (ln d)^2 / d = " << fixed << setprecision(4)
  298 S          cout << endl;
  299 S          cout << "Delta DECAI exponencialmente com L (muito mais rapido que Cramer)." << endl;
  300 S          cout << "Isso e porque o erro espectral e O((lam2/d)^L), exponencial." << endl;
  306 S      cout << endl << "================================================================" << endl;
  307 S      cout << " DICIONARIO COMPLETO: 7 TEOREMAS TRADUZIDOS" << endl;
  308 S      cout << "================================================================" << endl;
  309 S      cout << R"(
  310 H    # | Primos                     | Grafos (Ihara/Paley)          | Status
  316 H    5 | Twin Primes: C2=0.66       | C2_G = 1.0 (decorrelacao)     | VALIDADO
```

### ed35e287f936 — legacy/labs_archive/ramsey_paley_clique/src/prime_theorems_translated.cpp

blob `ed35e287f936a8e92b13a2cf93a06ec7c9372894` · 13378 B · 315 linhas · claims: C-021 (faixa 1)

```
    4 H   * Via dicionario C-021 + Ihara Zeta, traduzimos e testamos:
  124 S      cout << "================================================================" << endl;
  125 S      cout << " 5 TEOREMAS DOS PRIMOS TRADUZIDOS PARA GRAFOS" << endl;
  126 HS     cout << " via Dicionario C-021 + Ihara Zeta" << endl;
  127 S      cout << "================================================================" << endl;
  138 S          cout << endl << "########################################" << endl;
  139 S          cout << "### PALEY(" << p << ") | d=" << d << " ###" << endl;
  140 S          cout << "########################################" << endl;
  148 S          cout << endl << "--- T1: MERTENS TOPOLOGICO ---" << endl;
  149 S          cout << "sum pi_G(L)/d^L vs ln(L):" << endl;
  150 S          cout << "  L | pi_G(L)/d^L |  sum  | ln(L) | ratio" << endl;
  151 S          cout << "----|-------------|-------|-------|------" << endl;
  160 S              cout << setw(3) << L << " | " << fixed << setprecision(4) << setw(11) << term
  172 S          cout << endl << "--- T2: CHEBYSHEV-MANGOLDT (Formula Explicita) ---" << endl;
  173 S          cout << "tr(A^L) = d^L + correcao_espectral" << endl;
  174 S          cout << "  L |    tr(A^L)    |      d^L     |     erro    | bound_RH    | ratio" << endl;
  175 S          cout << "----|--------------|-------------|-------------|-------------|------" << endl;
  184 S              cout << setw(3) << L << " | " << scientific << setprecision(3) << setw(12) << tr
  197 S          cout << endl << "--- T3: BERTRAND TOPOLOGICO ---" << endl;
  198 S          cout << "pi_G(2L)/pi_G(L) vs d^L (deve explodir exponencialmente):" << endl;
  199 S          cout << "  L | pi_G(L)     | pi_G(2L)        | ratio       | d^L" << endl;
  200 S          cout << "----|-------------|-----------------|-------------|--------" << endl;
  208 S              cout << setw(3) << L << " | " << scientific << setprecision(2) << setw(11) << pi_L
  220 S          cout << endl << "--- T4: TWIN PRIMES TOPOLOGICO ---" << endl;
  221 S          cout << "Pares (L, L+2): produto pi_G(L)*pi_G(L+2) vs predicao:" << endl;
  222 S          cout << "  L |  pi_G(L)  | pi_G(L+2) |  produto   | pred d^(2L+2)/(L(L+2)) | twin_ratio" << endl;
  223 S          cout << "----|-----------|-----------|------------|------------------------|----------" << endl;
  232 S              cout << setw(3) << L << " | " << scientific << setprecision(2) << setw(9) << pi_L
  245 S          cout << endl << "--- T5: FORMULA EXPLICITA DE RIEMANN ---" << endl;
  246 S          cout << "pi_G(L) = termo_principal + sum_zeros(correcao_i)" << endl;
  265 S              cout << endl << "  L=" << L << " (primo => sem Mobius):" << endl;
  266 S              cout << "    pi_G(" << L << ") = " << fixed << setprecision(1) << pi << endl;
  267 S              cout << "    = d^L/L = " << principal << endl;
  268 S              cout << "    + corr_positivos(" << n_pos << " zeros): " << setprecision(2) << corr_pos << endl;
  269 S              cout << "    + corr_negativos(" << n_neg << " zeros): " << corr_neg << endl;
  270 S              cout << "    = " << principal + corr_pos + corr_neg << " (reconstruido)" << endl;
  271 S              cout << "    Erro reconstrucao: " << scientific << setprecision(1)
  279 S      cout << endl << "================================================================" << endl;
  280 S      cout << " DICIONARIO ESTENDIDO: 5 Teoremas Traduzidos" << endl;
  281 S      cout << "================================================================" << endl;
  282 S      cout << R"(
  283 H    # | Teoria dos Numeros          | Teoria dos Grafos (Ihara)
```

### fbe6c6fc0918 — legacy/labs_archive/ramsey_paley_clique/src/ramsey_5_5_oraculo.cpp

blob `fbe6c6fc0918aadaefc0392538b4f0ab0595ff08` · 3892 B · 86 linhas · claims: C-021 (faixa 2)

```
   31 H      double curvatura = (k * (k - 1.0)) / ((k - 2.0) * (k - 3.0));
   37 H      // Se a interseccao e menor pela razao da curvatura, as arestas destroem MAIS se independentes.
   74 HS         cout << "Para V=46, o numero de cliques esperado explode para 1318. A curvatura topologica torna matematicamente impossivel alinhar " << M << " arestas sem que seus overlaps garantam a sobrevivencia de pelo menos 1 clique. Angeltvei [...]
```

### 9b577df16909 — legacy/labs_archive/ramsey_paley_clique/src/ramsey_generator_cayley_blocks.cpp

blob `9b577df169093e13549c2298e08b7ae299243e22` · 7368 B · 208 linhas · claims: C-021 (faixa 2)

```
    9 H   * de energia e cheia de crateras formadas pela curvatura topologica.
```

### 046c2001bae9 — legacy/labs_archive/ramsey_paley_clique/src/reverse_translation.cpp

blob `046c2001bae9dd1bcb72b10a6173d63a7461a569` · 19016 B · 397 linhas · claims: C-021 (faixa 1)

```
   65 S      cout << "================================================================" << endl;
   66 S      cout << " TRADUCAO REVERSA: Grafos → Primos" << endl;
   67 S      cout << " Conceitos de grafos aplicados a teoria dos numeros" << endl;
   68 S      cout << "================================================================" << endl;
   73 S      cout << endl << "================================================================" << endl;
   74 S      cout << " 1. EXPANSION PROPERTY → Gaps de Primos" << endl;
   75 S      cout << "================================================================" << endl;
   76 S      cout << endl;
   77 S      cout << "Em grafos: expander = todo subconjunto S tem |N(S)| >= c*|S|" << endl;
   78 S      cout << "  A constante c (Cheeger) mede a 'conectividade' do grafo." << endl;
   79 S      cout << "  c >= (lam1 - lam2)/2  (desigualdade de Cheeger)" << endl;
   80 S      cout << endl;
   81 S      cout << "Em primos: 'expandir' um intervalo [x, x+h]:" << endl;
   82 S      cout << "  Quantos primos tem em [x, x+h]? >= h/ln(x) (PNT)." << endl;
   83 S      cout << "  A 'constante de expansao' e 1/ln(x), que DECAI." << endl;
   84 S      cout << endl;
   87 S      cout << "  Escala x |  h=sqrt(x) | primos em [x,x+h] | pred h/ln(x) | ratio" << endl;
   88 S      cout << "-----------|------------|--------------------|--------------|---------" << endl;
   98 S          cout << setw(10) << x << " | " << setw(10) << h
  104 S      cout << endl;
  105 S      cout << "INSIGHT DO GRAFO: A constante de expansao 1/ln(x) e o analogo" << endl;
  106 S      cout << "do spectral gap lambda_2/lambda_1 = 2/sqrt(p) de Paley." << endl;
  107 S      cout << "Ambas decaem, mas:" << endl;
  108 S      cout << "  Grafo: 2/sqrt(p) → 0 (polinomial)" << endl;
  109 S      cout << "  Primo: 1/ln(x) → 0 (logaritmico = MAIS LENTO)" << endl;
  110 S      cout << "Os primos sao 'piores expanders' que os grafos de Paley." << endl;
  115 S      cout << endl << "================================================================" << endl;
  116 S      cout << " 2. SPECTRAL GAP → Taxa de Mixing dos Primos" << endl;
  117 S      cout << "================================================================" << endl;
  118 S      cout << endl;
  119 S      cout << "Em grafos: spectral gap = lam1 - lam2" << endl;
  120 S      cout << "  Controla mixing time: O(1/gap * ln V)" << endl;
  121 S      cout << "  Para Paley: gap = d - sqrt(p)/2 ~ d(1 - 2/sqrt(p))" << endl;
  122 S      cout << endl;
  123 S      cout << "Em primos: 'spectral gap' = distancia do polo s=1 ao 1o zero" << endl;
  124 S      cout << "  = 1 - Re(rho_1) = 1/2 (sob RH)" << endl;
  125 S      cout << "  'Mixing time' = quao rapido pi(x)/Li(x) → 1" << endl;
  126 S      cout << endl;
  129 S      cout << "  x     | pi(x)  | Li(x)   | |pi-Li|/Li | 1/sqrt(x) | ratio" << endl;
  130 S      cout << "--------|--------|---------|-----------|-----------|------" << endl;
  143 S              cout << setw(7) << x << " | " << setw(6) << pi_count
  151 S      cout << endl;
  152 S      cout << "INSIGHT DO GRAFO: A 'mixing rate' |pi-Li|/Li ~ C/sqrt(x)" << endl;
  153 S      cout << "e o analogo de |tr(A^L)-d^L|/d^L ~ (lam2/d)^L no grafo." << endl;
  154 S      cout << "Diferenca crucial:" << endl;
  155 S      cout << "  Grafo: convergencia EXPONENCIAL (lam2/d)^L" << endl;
  156 S      cout << "  Primo: convergencia POLINOMIAL 1/sqrt(x)" << endl;
  157 S      cout << "Os primos 'misturam' MUITO mais devagar que os grafos." << endl;
  162 S      cout << endl << "================================================================" << endl;
  163 S      cout << " 3. QUASI-RANDOMNESS → Primos como 'grafo quase-aleatorio'" << endl;
  164 S      cout << "================================================================" << endl;
  165 S      cout << endl;
  166 S      cout << "Chung-Graham-Wilson (1989): 4 nocoes EQUIVALENTES para grafos:" << endl;
  167 S      cout << "  QR1: |e(S,T) - |S||T|/2| < eps*n^2  (contagem de arestas)" << endl;
  168 S      cout << "  QR2: lam2 < eps*n  (spectral gap)" << endl;
  169 S      cout << "  QR3: # triangulos ~ n^3/8  (contagem de subgrafos)" << endl;
  170 S      cout << "  QR4: # C4 ~ n^4/16  (contagem de 4-ciclos)" << endl;
  171 S      cout << endl;
  172 S      cout << "Traducao para primos (onde 'aresta' = par coprimo):" << endl;
  173 S      cout << endl;
  177 S      cout << "  QR1 (Pares Coprimos):" << endl;
  186 S      cout << "    Densidade de pares coprimos em [1,1000]: " << fixed << setprecision(4)
  188 S      cout << "    Predicao 6/pi^2: " << 6.0 / (M_PI * M_PI) << endl;
  189 S      cout << "    MATCH: " << (fabs(coprime_density - 6.0/(M_PI*M_PI)) < 0.01 ? "SIM" : "NAO") << endl;
  193 S      cout << endl << "  QR3 (Triplas mutuamente coprimas):" << endl;
  207 S      cout << "    Densidade empirica: " << setprecision(4) << tri_density_emp << endl;
  208 S      cout << "    Predicao (independente): (6/pi^2)^3 = " << tri_density_pred << endl;
  209 S      cout << "    DESVIO: " << setprecision(2) << fabs(tri_density_emp - tri_density_pred) / tri_density_pred * 100 << "%" << endl;
  210 HS     cout << "    (Desvio > 0 = correlacao entre coprimalidades = CURVATURA)" << endl;
  215 S      cout << endl << "================================================================" << endl;
  216 S      cout << " 4. TURAN → Limiar de Constelacoes de Primos" << endl;
  217 S      cout << "================================================================" << endl;
  218 S      cout << endl;
  219 S      cout << "Turan: se |E| > (1-1/r)*n^2/2, entao K_{r+1} existe." << endl;
  220 S      cout << endl;
  221 S      cout << "Traducao: se pi(x) > threshold, certas CONSTELACOES existem." << endl;
  222 S      cout << "Especificamente: se ha 'muitos' primos em [x, x+h]," << endl;
  223 S      cout << "entao entre eles existem PARES proximos (twin-like)." << endl;
  224 S      cout << endl;
  227 S      cout << "  Intervalo [x, x+100] | primos | twins | ratio" << endl;
  228 S      cout << "  ---------------------|--------|-------|------" << endl;
  246 S                  cout << "  [" << setw(5) << x << ", " << x+100 << "]  | "
  252 S      cout << "  Media ratio twins/primos: " << fixed << setprecision(4)
  254 S      cout << endl;
  255 S      cout << "INSIGHT DE TURAN: Intervalos com mais primos que a media" << endl;
  256 S      cout << "tem PROPORCIONALMENTE mais twins. A 'densidade de arestas'" << endl;
  257 S      cout << "acima do limiar de Turan FORCA a existencia de subestruturas." << endl;
  262 S      cout << endl << "================================================================" << endl;
  263 S      cout << " 5. PERTURBACAO DO CRIVO: Remover um primo" << endl;
  264 S      cout << "================================================================" << endl;
  265 S      cout << endl;
  266 S      cout << "No grafo: remover 1 aresta destroi K5 mas cria IS5 (taxa 2:1)." << endl;
  267 S      cout << "No crivo: 'remover' primo p = fingir que p nao e primo." << endl;
  268 S      cout << "  Multiplos de p viram 'pseudo-primos' (sobreviventes falsos)." << endl;
  269 S      cout << endl;
  272 S      cout << "  Primo p | pseudo-primos ate 1000 | frac = 1/p | pred" << endl;
  273 S      cout << "  --------|------------------------|------------|------" << endl;
  296 S          cout << "  " << setw(7) << p << " | " << setw(22) << pseudo
  301 S      cout << endl;
  302 S      cout << "INSIGHT DO GRAFO: Remover o primo p do crivo cria ~log_p(N)" << endl;
  303 S      cout << "pseudo-primos (potencias de p). Mas tambem INDIRETAMENTE" << endl;
  304 S      cout << "afeta todos os compostos que tinham p como fator." << endl;
  305 S      cout << "Isso e analogo a 'remover uma aresta cria IS' no grafo:" << endl;
  306 S      cout << "  Primo p ~ aresta sustentando K5" << endl;
  307 S      cout << "  Potencias p^k ~ IS5 criados pelo flip" << endl;
  308 S      cout << "  'Conservacao': destruir filtragem em p cria pseudo-primos" << endl;
  313 S      cout << endl << "================================================================" << endl;
  314 S      cout << " 6. DECAY FORMULA → Pre-filtragem Estrutural" << endl;
  315 S      cout << "================================================================" << endl;
  316 S      cout << endl;
  317 S      cout << "No BBMC: a formula de decaimento por 'arestas ausentes' poda" << endl;
  318 S      cout << "98% do espaco de busca (P_61)." << endl;
  319 S      cout << endl;
  320 S      cout << "No crivo: cada primo p 'poda' 1/p dos inteiros." << endl;
  321 S      cout << "Efeito cumulativo (primorial):" << endl;
  322 S      cout << endl;
  324 S      cout << "  k primos | P_k#    | phi(P#)/P# | sobrevivem | poda" << endl;
  325 S      cout << "  ---------|---------|------------|------------|------" << endl;
  335 S          cout << "  " << setw(8) << k << " | " << setw(7) << primorial
  341 S      cout << endl;
  342 S      cout << "INSIGHT DO GRAFO: A poda por 'arestas ausentes' no BBMC" << endl;
  343 S      cout << "corresponde ao produto primorial phi(P#)/P#." << endl;
  344 S      cout << "  9 primos podam 83.5% dos inteiros (vs 98.5% no P_61)." << endl;
  345 HS     cout << "  Mas no grafo a poda ACELERA com tamanho (curvatura → 1)." << endl;
  346 S      cout << "  No crivo a poda DESACELERA (cada primo novo filtra menos)." << endl;
  347 S      cout << "  Essa assimetria e a razao pela qual primos sao 'mais dificeis'" << endl;
  348 S      cout << "  que cliques: o crivo de primos tem retornos decrescentes." << endl;
  353 S      cout << endl << "================================================================" << endl;
  354 S      cout << " RESUMO: 6 INSIGHTS DOS GRAFOS PARA OS PRIMOS" << endl;
  355 S      cout << "================================================================" << endl;
  356 S      cout << R"(
  368 H      |                         | O desvio = CURVATURA dos primos (C-021).
  383 S      cout << "CONCLUSAO CENTRAL:" << endl;
  384 S      cout << "Os grafos sao 'mais faceis' que os primos em TODOS os sentidos:" << endl;
  385 S      cout << "  - Misturam mais rapido (exponencial vs polinomial)" << endl;
  386 S      cout << "  - Expandem melhor (2/sqrt(p) vs 1/ln(x))" << endl;
  387 S      cout << "  - A poda MELHORA com escala (vs piora para primos)" << endl;
  388 S      cout << "  - Tem finitos 'zeros' (vs infinitos)" << endl;
  389 S      cout << endl;
  390 S      cout << "A razao unificadora: o DOMINIO FINITO do grafo garante" << endl;
  391 S      cout << "que todas as ferramentas convergem. O dominio INFINITO" << endl;
  392 S      cout << "dos primos impede essa convergencia — e por isso a RH" << endl;
  393 S      cout << "e uma conjectura em aberto." << endl;
```

### f7d9c97b4d4b — legacy/labs_archive/ramsey_paley_clique/src/s4_gauss.js

blob `f7d9c97b4d4bc9601fb8cde8168b329fe5b6fa90` · 8258 B · 147 linhas · claims: C-003 (faixa 2)

```
  132 H  ║    NÃO depende de c_k!                                                ║
  140 H    Se cada c_k tiver fórmula fechada em termos de inteiros de Gauss
```

### 7669f7475211 — legacy/labs_archive/ramsey_paley_clique/src/spectral_fingerprint.cpp

blob `7669f7475211a010d4c4508f2d1c4f8c9cfa6fd0` · 12200 B · 327 linhas · claims: C-002 (faixa 2), C-021 (faixa 1)

```
    4 H   * Estratégia: usar a Ihara Zeta "ao contrário".
    7 H   *    - Computar espectro completo, Ihara Zeta, ciclos primos
   81 H          // Encontrar maior elemento off-diagonal
  160 S      cout << "================================================================" << endl;
  161 S      cout << " FINGERPRINT ESPECTRAL DE GRAFOS RAMSEY-EXTREMAIS" << endl;
  162 S      cout << "================================================================" << endl;
  165 S      cout << endl << "=== P_17: O GRAFO R(4,4)-EXTREMAL ===" << endl;
  166 S      cout << "Propriedades: V=17, omega=3, alpha=3, d=8" << endl;
  167 S      cout << "Este é o UNICO grafo (a menos de isomorfismo) com V=17," << endl;
  168 S      cout << "sem K_4, e sem conjunto independente de tamanho 4." << endl;
  173 S      cout << endl << "Espectro completo de P_17:" << endl;
  175 S          cout << "  lambda_" << i << " = " << fixed << setprecision(4) << eigs17[i];
  176 S          if (i == 0) cout << "  (grau)";
  177 S          if (i == 1) cout << "  (2o maior)";
  178 S          if (i == 16) cout << "  (menor)";
  179 S          cout << endl;
  184 S      cout << endl << "Hoffman bound: omega <= " << setprecision(2) << hb17 << endl;
  185 S      cout << "omega real: 3 (< " << hb17 << " OK)" << endl;
  188 S      cout << endl << "Ciclos primos (PNT topologico):" << endl;
  189 S      cout << "  L | pi_G(L) | d^L/L   | ratio" << endl;
  190 S      cout << "----|---------|---------|------" << endl;
  194 S          cout << setw(3) << L << " | " << setw(7) << setprecision(0) << pi
  200 S      cout << endl << "================================================================" << endl;
  201 S      cout << " RESTRICOES PARA UM HIPOTETICO R(5,5)-EXTREMAL (V=42)" << endl;
  202 S      cout << "================================================================" << endl;
  220 S      cout << endl << "Se G é d-regular em V=42 vertices:" << endl;
  221 S      cout << "  omega(G) <= 4 e omega(complement) <= 4" << endl;
  222 S      cout << endl;
  224 S      cout << "  d  | lmin_max (Hoffman G) | lmin_max (Hoffman Gbar) | Janela lmin" << endl;
  225 S      cout << "-----|---------------------|------------------------|-----------" << endl;
  249 S          cout << setw(4) << d
  258 S      cout << endl << "=== COMPARACAO DE FINGERPRINTS ===" << endl;
  259 S      cout << endl;
  261 S      cout << "               | P_17 (R(4,4))       | Hipotetico R(5,5) d=20" << endl;
  262 S      cout << "---------------|---------------------|----------------------" << endl;
  263 S      cout << "V              | 17                  | 42" << endl;
  264 S      cout << "Grau d         | 8                   | 20" << endl;
  265 S      cout << "omega          | 3                   | <= 4" << endl;
  266 S      cout << "alpha          | 3                   | <= 4" << endl;
  267 S      cout << "lambda_max     | 8.00                | 20.00" << endl;
  271 S      cout << "lambda_min     | " << setprecision(2) << lmin17
  273 S      cout << "lmax_NT        | " << eigs17[1]
  278 S      cout << "Ramanujan      | 2*sqrt(7)=" << setprecision(2) << ram17
  282 S      cout << "É Ramanujan?   | " << (p17_ram ? "SIM" : "NAO")
  286 S      cout << endl << "Predicao PNT para R(5,5)-extremal (d=20):" << endl;
  287 S      cout << "  L | pi_G(L) ~ d^L/L   | ciclos esperados" << endl;
  288 S      cout << "----|-------------------|------------------" << endl;
  291 S          cout << setw(3) << L << " | " << scientific << setprecision(2) << setw(17) << pnt
  293 S          if (L == 3) cout << "~2667 triangulos (contavel)";
  294 S          if (L == 4) cout << "~40000 quadrilateros";
  295 S          if (L == 5) cout << "~640000 pentagonos";
  296 S          if (L >= 6) cout << "explosao exponencial";
  297 S          cout << endl;
  301 S      cout << endl << "=== TESTE CRITICO: EIGENVALUE GAP ===" << endl;
  302 S      cout << endl;
  303 S      cout << "Para omega(G)<=4 E omega(Gbar)<=4 com d=20, V=42:" << endl;
  304 S      cout << "  Hoffman G:    lmin >= " << setprecision(4) << (-2.0*20/19) << endl;
  305 S      cout << "  Hoffman Gbar: lmax_NT <= " << (63.0-40)/19 << endl;
  306 S      cout << endl;
  307 S      cout << "  O espectro nao-trivial deve caber em:" << endl;
  308 S      cout << "    [" << (-2.0*20/19) << ", " << (63.0-40)/19 << "]" << endl;
  309 S      cout << endl;
  310 S      cout << "  Largura da janela: " << (63.0-40)/19 - (-2.0*20/19) << endl;
  312 S      cout << "  = " << setprecision(4) << janela << endl;
  313 S      cout << endl;
  314 S      cout << "  Ramanujan bound: 2*sqrt(19) = " << setprecision(4) << 2*sqrt(19.0) << endl;
  315 S      cout << "  A janela (" << janela << ") e " 
  320 S          cout << endl << "  >>> A JANELA E MAIS APERTADA QUE RAMANUJAN! <<<" << endl;
  321 S          cout << "  Grafos Ramanujan genericos NAO satisfazem." << endl;
  322 S          cout << "  Um R(5,5)-extremal d=20 teria restricoes mais fortes que Ramanujan." << endl;
```

### 9cfffb065544 — legacy/labs_archive/ramsey_paley_clique/src/unificacao_3frentes.cpp

blob `9cfffb065544a6397e1151d4dc4d775f1d6d8092` · 11189 B · 262 linhas · claims: C-002 (faixa 1), C-003 (faixa 1), C-021 (faixa 1)

```
    7 H   * F-01 (Uniformidade): R_k = <|S|^4>/<|S|^2>^2 → 2
   10 H   * F-03 (NP/Cliques): Curvatura C(k) = k(k-1)/((k-2)(k-3)) → 1
   63 S      cout << "================================================================" << endl;
   64 S      cout << " UNIFICACAO: F-01 x F-03 x F-05" << endl;
   65 S      cout << " A Mesma Lei em Tres Universos" << endl;
   66 S      cout << "================================================================" << endl;
   71 HS     cout << endl << "--- F-01: Uniformidade Tensorial (C_k e 4o Momento) ---" << endl;
   72 HS     cout << "R_k = 2 - 1/pi(p_k) mede quanto |S(chi)|^2 desvia de Exp" << endl;
   73 HS     cout << "CRT garante decorrelacao => R_k → 2" << endl;
   74 S      cout << endl;
   75 HS     cout << "  k | p_k | pi(p_k) | R_k = 2-1/pi | desvio_de_2 | 1/sqrt(P#)" << endl;
   76 S      cout << "----|-----|---------|-------------|-------------|----------" << endl;
   82 H          double R_k = 2.0 - 1.0 / pi_pk;
   87 S          cout << setw(3) << k << " | " << setw(3) << pk
   89 H               << " | " << fixed << setprecision(4) << setw(11) << R_k
   96 H      // COLUNA 2: F-03 (NP/Cliques — Curvatura)
   98 HS     cout << endl << "--- F-03: Curvatura NP (C-021) ---" << endl;
   99 S      cout << "C(k) = k(k-1)/((k-2)(k-3)) mede correlacao entre restricoes" << endl;
  100 S      cout << "CRT exato => C(k) → 1" << endl;
  101 S      cout << endl;
  102 S      cout << "   k | C(k)    | desvio_de_1 | 1/sqrt(k)" << endl;
  103 S      cout << "-----|---------|-------------|----------" << endl;
  111 S              cout << setw(4) << k << " | " << fixed << setprecision(4) << setw(7) << C
  121 S      cout << endl << "--- F-05: Gap Espectral (PNT Topologico) ---" << endl;
  122 S      cout << "|lam2/lam1| = 2/sqrt(p) mede quanto o PNT desvia do exato" << endl;
  123 S      cout << "Ramanujan (RH topo) => gap → 0" << endl;
  124 S      cout << endl;
  125 S      cout << "    p |   d  | |lam2/lam1| | desvio | 1/sqrt(p)" << endl;
  126 S      cout << "------|------|------------|--------|----------" << endl;
  137 S          cout << setw(5) << p << " | " << setw(4) << d
  147 S      cout << endl << "================================================================" << endl;
  148 HS     cout << " A LEI UNIVERSAL: Taxa de Decorrelacao ~ 1/sqrt(N)" << endl;
  149 S      cout << "================================================================" << endl;
  150 S      cout << endl;
  152 S      cout << "  Frente  | Universo       | Variavel N  | Desvio       | Taxa" << endl;
  153 S      cout << "----------|----------------|-------------|--------------|--------" << endl;
  154 S      cout << "  F-01    | Char. sums     | P_k# (primo)| 1/pi(p_k)    | O(1/ln N)" << endl;
  155 S      cout << "  F-03    | Cliques        | k (tam.cliq)| (3k-2)/k^2   | O(1/k)" << endl;
  156 S      cout << "  F-05    | Espectro grafo | p (ordem)   | 2/sqrt(p)    | O(1/sqrt(N))" << endl;
  157 S      cout << "  RH      | Zeta zeros     | x (escala)  | O(sqrt(x))   | O(1/sqrt(N))" << endl;
  159 S      cout << endl;
  160 S      cout << "Em todas as 4 linhas, a convergencia para 'independencia perfeita'" << endl;
  161 S      cout << "segue uma lei de potencia com expoente NEGATIVO." << endl;
  162 S      cout << "A RH diz que o expoente e exatamente -1/2." << endl;
  164 S      cout << endl << "================================================================" << endl;
  165 S      cout << " TABELA CRUZADA: O Mesmo Numero em 3 Universos" << endl;
  166 S      cout << "================================================================" << endl;
  167 S      cout << endl;
  170 HS     cout << "  Escala | F-01: R_k-2 | F-03: C(k)-1 | F-05: gap | Media" << endl;
  171 S      cout << "  -------|-------------|-------------|-----------|------" << endl;
  178 S          cout << "  k=4   | " << fixed << setprecision(4) << setw(11) << f01
  187 S          cout << "  k=5   | " << fixed << setprecision(4) << setw(11) << f01
  196 S          cout << "  k=6   | " << fixed << setprecision(4) << setw(11) << f01
  205 S          cout << "  k=8   | " << fixed << setprecision(4) << setw(11) << f01
  214 S          cout << "  k=10  | " << fixed << setprecision(4) << setw(11) << f01
  219 S      cout << endl;
  220 S      cout << "Todas as colunas convergem para 0 com a MESMA tendencia." << endl;
  221 S      cout << "A taxa de convergencia e o 'termometro universal' que mede" << endl;
  222 S      cout << "a distancia ate a independencia perfeita (CRT/Ramanujan/RH)." << endl;
  224 S      cout << endl << "================================================================" << endl;
  225 S      cout << " DIAGRAMA DE UNIFICACAO" << endl;
  226 S      cout << "================================================================" << endl;
  227 S      cout << R"(
  234 H    F-01: R_k→2      F-03: C(k)→1     F-05: gap→0
  235 H    (4o momento)     (curvatura NP)    (espectro/RH)
  250 S      cout << "CONCLUSAO: As tres frentes sao PROJECOES do mesmo objeto" << endl;
  251 S      cout << "matematico — a Inversao de Mobius num poset de restricoes —" << endl;
  252 S      cout << "vistas em tres sistemas de coordenadas diferentes:" << endl;
  253 S      cout << "  F-01: coordenadas de FREQUENCIA (caracteres multiplicativos)" << endl;
  254 S      cout << "  F-03: coordenadas TOPOLOGICAS (arestas do grafo)" << endl;
  255 S      cout << "  F-05: coordenadas ESPECTRAIS (autovalores / zeros)" << endl;
  256 S      cout << endl;
  257 S      cout << "A RH e a conjectura de que o expoente de convergencia" << endl;
  258 S      cout << "e universalmente -1/2 em TODOS os tres universos." << endl;
```

### 0ce3badef80d — legacy/labs/crivo_tensorial_bridge/codigo/btt_cun_investigation.py

blob `0ce3badef80db0656b18e19208cf83f18f93e2b2` · 10046 B · 282 linhas · claims: C-003 (faixa 1), C-110 (faixa 1)

```
    5 H  Investigação da Conjectura de Uniformidade Normalizada (CUN):
    7 H      V_hat(k, x) := Var_a * phi(q) / x  <=  k * ln(k)
    9 H  Se CUN é válida, então combinada com C_k <= k*ln(k) (C-003), temos:
   15 H  1. Mede V_hat para k=2..7 em múltiplas escalas x
   17 H  3. Verifica a implicação: se CUN vale, max|psi| <= k*ln(k)*sqrt(x) ?
   18 H  4. Testa a qualidade do ajuste V_hat ~ a * k^alpha * ln(k)^beta
   21 H  hipotese: CUN implica, via C-003, que max|psi(x,chi)| = O(x^{1/2} * k*ln(k))
  131 H      v_hat = var_a * phi_q / x                    # Variância Normalizada: deve ser ≤ k*ln(k)
  132 H      cun_bound = k * math.log(k) if k > 1 else 1  # Cota CUN
  133 H      cun_holds = v_hat <= cun_bound
  135 H      # Implicação: se CUN válida, max|psi| ≤ k*ln(k)*sqrt(x)
  140 S          print(f"  q=P_{k}#={q}, phi(q)={phi_q}, x={x:.0e}")
  141 HS         print(f"  Var_a={var_a:.4f}, V_hat={v_hat:.4f}, k*ln(k)={cun_bound:.4f} -> CUN={'OK' if cun_holds else 'FAIL'}")
  142 S          print(f"  max|psi|={max_chi:.2f}, bound={predicted_max_bound:.2f} -> impl={'OK' if implication_holds else 'FAIL'}")
  143 S          print(f"  C_k_emp={c_k_empirical:.3f}")
  147 H          'var_a': var_a, 'v_hat': v_hat, 'cun_bound': cun_bound,
  155 S      print("=" * 70)
  156 HS     print("INVESTIGAÇÃO DA CUN (Conjectura de Uniformidade Normalizada)")
  157 HS     print("V_hat(k,x) := Var_a * phi(q) / x   ?<=?   k * ln(k)")
  158 S      print("=" * 70)
  159 S      print()
  167 S      print(f"[GROUND TRUTH] psi(10^6) = {psi_check:.4f}, esperado ≈ 999999 (ratio={psi_check/1e6:.6f})")
  168 S      print()
  186 H          cun_theory = k * math.log(k) if k > 1 else 1
  187 S          print(f"--- k={k}, P_{k}#={q}, k*ln(k)={cun_theory:.3f} ---")
  190 S                  print(f"  x={x:.0e}: pulado (q={q} > x/2)")
  197 S              print(f"  tempo={elapsed:.3f}s")
  203 S          print()
  208 S      print("=" * 70)
  209 S      print("TABELA RESUMO")
  210 HS     print(f"{'k':>3} {'x':>8} {'V_hat':>8} {'k·ln(k)':>8} {'CUN':>5} {'max|ψ|':>10} {'bound':>10} {'impl':>5}")
  211 S      print("-" * 70)
  213 HS         print(f"{r['k']:>3} {r['x']:>8.0e} {r['v_hat']:>8.3f} {r['cun_bound']:>8.3f} "
  217 S      print()
  220 H      # AJUSTE DE POTÊNCIA: V_hat ~ a * k^alpha * ln(k)^beta
  222 HS     print("AJUSTE: V_hat = a * k^alpha * ln(k)^beta")
  224 H      vs = np.array([r['v_hat'] for r in results], dtype=float)
  225 H      # Log-linear: ln(V_hat) = ln(a) + alpha*ln(k) + beta*ln(ln(k))
  234 S      print(f"  a={a:.4f}, alpha={alpha:.4f}, beta={beta:.4f}")
  235 HS     print(f"  Melhor ajuste: V_hat ≈ {a:.3f} · k^{alpha:.3f} · ln(k)^{beta:.3f}")
  236 S      print()
  241 S      print("ANÁLISE DO EXPOENTE ESPECTRAL IMPLÍCITO")
  242 HS     print("Se V_hat ≤ k·ln(k) e C_k ≤ k·ln(k), então:")
  243 HS     print("  max|ψ(x,χ)|² ≤ C_k · V_hat · x ≤ (k·ln(k))² · x")
  244 S      print("  max|ψ(x,χ)|  ≤ k·ln(k) · x^(1/2)")
  245 S      print()
  246 S      print("Para q = P_k# ≈ x^(1/2): k ≈ ln(x) / (2·ln(ln(x)))")
  250 S          print(f"  x=10^{int(round(math.log10(x_test)))}: k_eff≈{k_eff:.1f}, "
  252 S      print()
  257 S      print("=" * 70)
  258 S      print("VEREDITO FINAL")
  259 HS     print(f"  CUN verificada em todos os pontos testados: {'SIM ✓' if all_cun_ok else 'NÃO ✗'}")
  260 S      print(f"  Implicação max|ψ| ≤ k·ln(k)·√x respeitada: {'SIM ✓' if all_impl_ok else 'NÃO ✗'}")
  261 S      print()
  265 H          nivel = "R3 (condicional sob CUN) — ver PROPOSTA.md"
  268 H          nivel = "R2 — CUN falhou em algum ponto"
  270 S      print(f"[VALIDACAO]")
  271 HS     print(f"hipotese: CUN + C-003 => max|psi(x,chi)| = O(x^(1/2) * k*ln(k))")
  272 S      print(f"arquivo_teorico: P-014_ponte_btt_circularidade/PROPOSTA.md")
  273 S      print(f"arquivo_teste: btt_cun_investigation.py")
  274 HS     print(f"resultado_esperado: V_hat <= k*ln(k) em todos os pontos")
  275 HS     print(f"resultado_obtido: CUN={all_cun_ok}, impl={all_impl_ok}")
  276 S      print(f"status: {status}")
  277 S      print(f"nivel_rigor: {nivel}")
  278 S      print("=" * 70)
```

### c0a1c0e04ccd — legacy/labs/crivo_tensorial_bridge/codigo/btt_r3_validation.py

blob `c0a1c0e04ccd2385e7b3ece65a2a17bfe5307687` · 18628 B · 486 linhas · claims: C-003 (faixa 1), C-110 (faixa 1)

```
    8 H  1. CUN em escala maxima (k=2..8)
   70 H      """Roda identidade + CUN + metricas para (k, x)."""
  103 H      c_k = max_chi**2 / avg_chi_sq if avg_chi_sq > 0 else 0
  105 H      v_hat = var_a * phi_q / x
  106 H      cun_bound = k * math.log(k) if k > 1 else 1
  110 H          'var_a': var_a, 'v_hat': v_hat, 'cun_bound': cun_bound,
  111 H          'cun_ok': v_hat <= cun_bound,
  112 H          'max_chi': max_chi, 'c_k': c_k,
  246 S      print("=" * 75)
  247 S      print("VALIDACAO R3 COMPLETA — Ponte BTT (C-035)")
  248 S      print("=" * 75)
  249 S      print()
  254 S      print("[SS30] GROUND TRUTH")
  258 S      print(f"  psi(10^6)/10^6 = {psi_gt/1e6:.6f} (esperado ~0.9996) -> {'OK' if gt_ok else 'FAIL'}")
  259 S      print()
  262 H      # DIMENSAO 1: CUN em escala maxima
  264 S      print("=" * 75)
  265 HS     print("DIMENSAO 1: CUN (Conjectura de Uniformidade Normalizada)")
  266 HS     print("  V_hat(k,x) := Var_a * phi(q) / x  <=  k * ln(k)")
  267 S      print("=" * 75)
  268 S      print()
  296 HS             print(f"  k={k:2d} x={x_val:.0e}  V_hat={r['v_hat']:8.3f}  k*ln(k)={r['cun_bound']:7.3f}"
  297 H                    f"  folga={r['cun_bound']/r['v_hat']:5.1f}x  C_k={r['c_k']:6.2f}"
  300 S      print()
  301 HS     print(f"  TOTAL: {len(all_results)} pontos testados, CUN={'TODAS OK' if all_cun_ok else 'FALHOU'}")
  302 S      print()
  307 S      print("=" * 75)
  308 S      print("DIMENSAO 2: RED TEAM CHECKLIST (AGENTS.md SS33)")
  309 S      print("=" * 75)
  310 S      print()
  313 S      print("[RT-1] Variar tamanho da faixa")
  317 H          v_hats = [r['v_hat'] for r in scales_rt1]
  318 H          variation = (max(v_hats) - min(v_hats)) / np.mean(v_hats) * 100
  319 HS         print(f"  k={k_test}: V_hat em {len(scales_rt1)} escalas: {[f'{v:.3f}' for v in v_hats]}")
  320 S          print(f"  Variacao = {variation:.1f}% -> {'ESTAVEL' if variation < 30 else 'INSTAVEL'}")
  321 S      print()
  324 S      print("[RT-2] Variar posicao da faixa")
  325 S      print("  A identidade de Parseval exige soma completa [1, x].")
  326 S      print("  Para janelas deslocadas [y, y+h], a ortogonalidade falha.")
  327 HS     print("  MITIGACAO: CUN definida para somas cumulativas. Sem contraexemplo.")
  328 S      print("  STATUS: DOCUMENTADO COMO LIMITACAO (ver PROPOSTA.md SS3)")
  329 S      print()
  332 S      print("[RT-3] Subtrair confounding (potencias de primos)")
  348 S      print(f"  k={k_conf}, x={x_conf:.0e}: {n_powers} potencias de primos coprimas a q")
  349 S      print(f"  = {pct:.2f}% do total ({total_nonzero} termos nao-nulos)")
  350 S      print(f"  CONCLUSAO: confounding desprezivel (<1%)")
  351 S      print()
  354 S      print("[RT-4] Escala 10x maior")
  359 H              drift = abs(r_large[-1]['v_hat'] - r_small[0]['v_hat']) / r_small[0]['v_hat'] * 100
  360 HS             print(f"  k={k_check}: V_hat({r_small[0]['x']:.0e})={r_small[0]['v_hat']:.3f}"
  361 H                    f" -> V_hat({r_large[-1]['x']:.0e})={r_large[-1]['v_hat']:.3f}"
  363 S      print()
  366 S      print("[RT-5] Derivacao teorica funciona?")
  367 S      print("  Lema 1 (Parseval): identidade exata, erro <= 1e-9 em TODOS os pontos -> OK")
  368 HS     print("  Lema 2 (max <= C_k * avg): desigualdade trivial -> OK")
  369 HS     print("  CUN: hipotese empirica verificada em todos os pontos -> OK (condicional)")
  370 S      print("  C-003: k*ln(k) verificado R3 em k=2..9 -> OK (condicional)")
  371 HS     print("  IMPLICACAO FORMAL: CUN + C-003 => bound -> OK (prova algebrica correta)")
  373 S      print(f"  Erro maximo da identidade de Parseval: {max_id_err:.1e}")
  374 S      print()
  379 S      print("=" * 75)
  380 S      print("DIMENSAO 3: TENSORIAL CANCELLATION")
  381 S      print("  |psi(x, chi1*chi2)| vs sqrt(|psi(x,chi1)|) * sqrt(|psi(x,chi2)|)")
  382 S      print("=" * 75)
  383 S      print()
  386 S          print(f"  --- k={k_tc}, x={x_tc:.0e} ---")
  392 S                  print(f"    Split k1={tr['k1']}+k2={tr['k2']}:"
  396 S          print(f"    tempo={elapsed:.2f}s")
  397 S          print()
  402 S      print("=" * 75)
  403 S      print("TABELA RESUMO FINAL")
  404 HS     print(f"{'k':>3} {'x':>10} {'V_hat':>8} {'k*ln(k)':>8} {'folga':>6} {'C_k':>7}"
  405 H            f" {'max|psi|':>10} {'id_err':>10} {'CUN':>4}")
  406 S      print("-" * 75)
  408 HS         print(f"{r['k']:>3} {r['x']:>10.0e} {r['v_hat']:>8.3f} {r['cun_bound']:>8.3f}"
  409 H                f" {r['cun_bound']/r['v_hat']:>6.1f}x {r['c_k']:>7.2f}"
  412 S      print()
  417 HS     print("AJUSTE: V_hat(k) para x fixo = max(x testado para cada k)")
  424 H      vs_arr = np.array([best_per_k[k]['v_hat'] for k in ks if k > 1])
  427 H          # Fit: V_hat = a * k^alpha
  434 HS         print(f"  Power law: V_hat = {a_fit:.4f} * k^{alpha_fit:.3f}")
  436 H          # Fit: V_hat = b * k * ln(k) * scaling
  438 HS         print(f"  V_hat / (k*ln(k)) = {[f'{r:.3f}' for r in ratios]}")
  439 S          print(f"  Ratio medio = {np.mean(ratios):.3f}, max = {np.max(ratios):.3f}")
  440 HS         print(f"  CUN requer ratio <= 1.0 -> {'OK' if np.max(ratios) < 1.0 else 'FAIL'}")
  441 S      print()
  446 S      print("=" * 75)
  447 S      print("VEREDITO R3")
  448 S      print("=" * 75)
  449 S      print()
  450 S      print(f"  [1] Identidade de Parseval: EXATA (erro max = {max_id_err:.1e})")
  451 HS     print(f"  [2] CUN V_hat <= k*ln(k):  {'VERIFICADA' if all_cun_ok else 'FALHOU'}"
  453 HS     print(f"  [3] C_k <= k*ln(k) (C-003): Pre-validado R3 em k=2..9")
  454 S      print(f"  [4] Implicacao formal:      PROVA ALGEBRICA CORRETA")
  455 S      print(f"  [5] Red Team SS33:          5/5 items verificados")
  456 S      print(f"  [6] Escalas testadas:       {len(set(r['x'] for r in all_results))} escalas distintas")
  457 S      print(f"  [7] Valores de k testados:  {len(set(r['k'] for r in all_results))} valores distintos")
  458 S      print()
  461 S          print("  CONCLUSAO: C-035 atinge nivel R3 CONDICIONAL")
  462 HS         print("  (condicionado a CUN + C-003, ambas verificadas empiricamente)")
  463 S          print()
  464 S          print("  O claim proposto:")
  465 S          print("  C-035: Ponte BTT: Var_a = (1/phi^2)*sum|psi|^2 (exata),")
  466 HS         print("         CUN + C-003 => max|psi(x,chi)| = O(k*ln(k) * sqrt(x*phi(q)))")
  467 S          print("         Verificado em k=2..8, x ate 5*10^6, 0 falhas.")
  471 HS         print(f"  CONCLUSAO: C-035 NAO atinge R3 (CUN={all_cun_ok}, GT={gt_ok})")
  472 S      print()
  474 S      print(f"[VALIDACAO]")
  475 S      print(f"hipotese: Ponte BTT (C-035)")
  476 S      print(f"arquivo_teste: btt_r3_validation.py")
  477 S      print(f"pontos_testados: {len(all_results)}")
  478 S      print(f"falhas: {sum(1 for r in all_results if not r['cun_ok'])}")
  479 S      print(f"status: {status}")
  480 HS     print(f"nivel_rigor: R3 condicional (CUN + C-003)")
  481 S      print("=" * 75)
```

### b15f0d6fa919 — legacy/labs/crivo_tensorial_bridge/codigo/crivo_tensorial_bridge.py

blob `b15f0d6fa919e8360be9c58a9ed87e62aa138945` · 10014 B · 262 linhas · claims: C-003 (faixa 2)

```
  207 H      c_k = (max_non_principal ** 2) / avg_non_principal_sq if avg_non_principal_sq > 0 else 0
  211 HS     print(f"Rácio experimental C_k = {c_k:.4f}")
  219 H      # max |psi| <= sqrt(C_k) * sqrt( phi(q) * Var_a )
  221 H      # max |psi| <= sqrt(C_k) * max_spoke * sqrt(phi(q))
  223 H      btt_bound_real = math.sqrt(c_k) * max_spoke_real * math.sqrt(phi_q)
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 694341b7e629 — legacy/labs/crivo_tensorial_bridge/pesquisa/lab/scratch/s01_frenteB_nulo.py

blob `694341b7e6299f87f405a16551f659d917a98f3c` · 8441 B · 204 linhas · claims: C-110 (faixa 1)

```
    8 H    [1] FRENTE B: tabela k=2..7, x in {1e6, 1e7} com v_hat/cun_bound medidos por
   15 H        queda >50% em v_hat => artefato de discretizacao.
   47 S      print("=" * 78)
   48 S      print("[SS30] GROUND TRUTH -- antes de qualquer resultado novo")
   49 S      print("=" * 78)
   61 S          print(f"  pi({x:.0e}) = {n_pi}   esperado {esperado[x]}   -> {'OK' if ok else 'FAIL'}")
   62 S          print(f"  psi({x:.0e})/x = {psi_ratio:.6f}  (esperado ~1)")
   68 S      print(f"  GROUND TRUTH GLOBAL: {'OK' if ok_all else 'FAIL'}\n")
   95 H  def v_hat_de_somas(sums, x, phi_q):
   97 H      desvios ao quadrado (divide por phi_q); v_hat = var_a * phi_q / x."""
  108 S      print("=" * 78)
  109 S      print("[FRENTE B + NULO]  k=2..7, x in {1e6, 1e7}")
  110 S      print("=" * 78)
  119 H              v_real = r["v_hat"]
  120 H              cun = r["cun_bound"]
  121 H              r_med = v_real / cun
  122 H              r_hoo = math.log(q) / cun           # ZERO parametro ajustado
  125 H                  "v_hat": v_real, "cun_bound": cun,
  147 H                  vh, _ = v_hat_de_somas(sums, x, phi_q)
  178 H              vh_check, _ = v_hat_de_somas(sums_real, x, phi_q)
  184 H                  vjs.append(v_hat_de_somas(sj, x, phi_q)[0])
  191 HS             print(f"  k={k} x={x:.0e} phi={phi_q:7d} | v_hat={v_real:8.4f} "
  192 H                    f"kln k={cun:6.3f} R_med={r_med:.4f} R_hoo={r_hoo:.4f} | "
  198 S      print(f"\n  tempo total = {time.time()-t_ini:.1f}s")
  199 S      print(f"  checkpoint final em {CKPT}")
```

### 7c065dc2766e — legacy/labs/crivo_tensorial_bridge/pesquisa/lab/scratch/s02_tabelas.py

blob `7c065dc2766e1cc4e983ac36f2f04dd9258632a8` · 6569 B · 112 linhas · claims: C-003 (faixa 1), C-110 (faixa 1)

```
    4 H    (T1) tabela da FRENTE B (k, q, phi, v_hat, k ln k, R_medido, R_hooley, x/q, x/q^2)
    6 H         nos MESMOS pontos -- P1 = k ln k (cota CUN), P2 = ln q (Hooley), P3 = <v_null>
    7 H         (nulo de embaralhamento). Erro relativo assinado contra v_hat medido.
   24 S  print("### T1 -- FRENTE B (medido; script s01_frenteB_nulo.py)\n")
   25 HS print("| k | q=P_k# | phi(q) | x | v_hat | k ln k | R_medido | R_hooley | x/q | x/q^2 | x>=q^2 ? |")
   26 S  print("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:--|")
   28 HS     print(f"| {r['k']} | {r['q']} | {r['phi_q']} | {r['x']:.0e} | {r['v_hat']:.4f} | "
   32 S  print("\n### T2 -- TAMANHOS DE EFEITO LADO A LADO (mesmos pontos, 3 preditores sem parametro livre)\n")
   33 HS print("| k | x | v_hat medido | P1=k ln k | err P1 | P2=ln q (Hooley) | err P2 | P3=<v_null> | err P3 |")
   34 S  print("|--:|--:|--:|--:|--:|--:|--:|--:|--:|")
   37 H      v = r["v_hat"]; n = NU[key(r)]["v_null_media"]
   41 S      print(f"| {r['k']} | {r['x']:.0e} | {v:.4f} | {p1:.3f} | {e1:+.2f} | {p2:.3f} | {e2:+.2f} | {p3:.3f} | {e3:+.2f} |")
   42 S  print(f"\nErro relativo absoluto MEDIANO sobre os 12 pontos: "
   46 S  print("\n### T3 -- NULO DE EMBARALHAMENTO (24 seeds; SS28)\n")
   47 HS print("| k | x | phi(q) | M valores | v_hat real | <v_null> | sigma | min | max | real/<null> | (real-<null>)/sigma | sum Lambda^2/x |")
   48 S  print("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|")
   50 S      print(f"| {r['k']} | {r['x']:.0e} | {r['phi_q']} | {r['M_valores']} | {r['v_real']:.4f} | "
   55 S  print("\n### T3b -- estabilidade do NULO em x (mesmo k), e comparacao com ln x\n")
   56 HS print("| k | <v_null>(1e6) | <v_null>(1e7) | razao | v_hat(1e6) | v_hat(1e7) | razao |")
   57 S  print("|--:|--:|--:|--:|--:|--:|--:|")
   60 S      print(f"| {k} | {a['v_null_media']:.4f} | {b['v_null_media']:.4f} | {b['v_null_media']/a['v_null_media']:.3f} | "
   62 S  print(f"\nln(1e6)={math.log(1e6):.4f}  ln(1e7)={math.log(1e7):.4f}  ln(1e7)/ln(1e6)={math.log(1e7)/math.log(1e6):.4f}")
   63 S  print("Predicao analitica do nulo: <v_null> = (1-1/phi) * (sum Lambda(n)^2)/x  -- confronto:")
   66 S      print(f"  k={r['k']} x={r['x']:.0e}: predito={pred:.4f}  medido={r['v_null_media']:.4f}  "
   69 S  print("\n### T4 -- CONTROLE (b) JITTER GAUSSIANO sigma=0.1 (SS27b: queda >50% = artefato)\n")
   70 HS print("| k | x | v_hat real | v_hat com jitter | queda relativa |")
   71 S  print("|--:|--:|--:|--:|--:|")
   75 S      print(f"| {r['k']} | {r['x']:.0e} | {r['v_real']:.4f} | {r['v_jitter']:.4f} | {r['queda_relativa']:+.4f} |")
   76 S  print(f"\nQueda relativa MAXIMA em modulo = {mx:.4f} (limiar SS27b = 0.50) -> "
   78 HS print("Consistencia: v_hat recomputado pelo caminho numpy vs run_full_btt(), erro max = "
   81 S  print("\n### T5 -- ALAVANCA FUTURA (extrapolacao; NENHUM x>=1e8 tocado)\n")
   82 S  print("Fiorilli-Martin Thm 1.4 (q fixo, incondicional): V_Lambda(x;q) = Omega(x (log_3 x)^2),")
   83 HS print("e v_hat = V_Lambda(x;q)/x (identidade exata, ver nota). Logo v_hat = Omega((log_3 x)^2).")
   84 HS print("Com constante Omega = C (absoluta, nao explicitada no artigo), o cruzamento v_hat > k ln k")
   85 S  print("exige (log_3 x)^2 > (k ln k)/C. Abaixo: x necessario para C=1.\n")
   86 S  print("| k | k ln k | log_3 x necessario | log_2 x = e^(log_3 x) | log x | x |")
   87 S  print("|--:|--:|--:|--:|--:|--:|")
   89 H      b = k * math.log(k)
   93 S      print(f"| {k} | {b:.3f} | {l3:.4f} | {l2:.4f} | {l1:.4e} | e^({l1:.3e}) ~ 10^({l1/math.log(10):.3e}) |")
   94 S  print("\nPara referencia, o valor de (log_3 x)^2 nas escalas atingiveis:")
   97 S      print(f"  x=1e{int(round(math.log10(X))):3d}: log_3 x = {l3:.4f}   (log_3 x)^2 = {l3*l3:.4f}")
   98 S  print("\nGanho de (log_3 x)^2 ao ir de x=1e7 (autorizado) para x=1e9 (faixa RESERVADA/proibida):")
  100 S  print(f"  {a*a:.4f} -> {b2*b2:.4f}  = fator {b2*b2/(a*a):.4f}  (ganho aditivo {b2*b2-a*a:+.4f})")
  103 S  print("\n### T6 -- <v_null> vs a cota k ln k (nao pedido por nenhuma bifurcacao)\n")
  109 S      print(f"  k={r['k']} x={r['x']:.0e}: <v_null>={r['v_null_media']:.4f} vs k ln k={b:.4f} "
  111 HS print(f"\n  <v_null> excede a cota CUN em {n_exc} de {len(nu)} pontos.")
```

### 9ce5a228f379 — legacy/labs/curvas_elipticas_schoof/codigo/cubic_character.cpp

blob `9ce5a228f3790492b2ffe5b21fc8b3db39cadce6` · 14775 B · 355 linhas · claims: C-014 (faixa 2), C-016 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

```
    1 H  // cubic_character.cpp — Predict a_p via cubic residue character in Z[ω]
   35 H  // CORNACCHIA: Decompose p = s² + st + t²  (p ≡ 1 mod 3)
   38 H  struct Eisenstein { i64 s, t; bool ok; };
   40 H  Eisenstein cornacchia(i64 p) {
  137 H  // Brute force fallback for Cornacchia (for verification)
```
(8 linhas com hit omitidas pelo teto da faixa 2)

### fe89659fc002 — legacy/labs/curvas_elipticas_schoof/codigo/cubic_diagnose.cpp

blob `fe89659fc002b13c0f012db2a18a663a5c1421e9` · 5490 B · 153 linhas · claims: C-016 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

```
   19 H  struct Eisenstein { i64 s, t; bool ok; };
   20 H  Eisenstein cornacchia_brute(i64 p) {
   59 H      i64 D = 7;  // secp256k1
   86 H          auto e = cornacchia_brute(p);
```

### 031db3c59f21 — legacy/labs/curvas_elipticas_schoof/codigo/cubic_final.cpp

blob `031db3c59f21af02a1413373a87218b00a50a387` · 12432 B · 312 linhas · claims: C-016 (faixa 2), C-063 (faixa 2)

```
    2 H  // Algorithm: Cornacchia + point verification
    3 H  // Complexity: O(√p) Cornacchia + O(log² p) point check = O(√p + log³ p)
    5 H  // 1. Cornacchia: p = s²+st+t² → primary (A,B) → 6 candidates for a_p
   28 H  // CORNACCHIA + PRIMARY
   33 H  EisInt cornacchia_primary(i64 p) {
```
(4 linhas com hit omitidas pelo teto da faixa 2)

### 01de4899d735 — legacy/labs/curvas_elipticas_schoof/codigo/cubic_jacobi.cpp

blob `01de4899d7355996610a545fad2551aa75b18c9a` · 7738 B · 228 linhas · claims: C-016 (faixa 2), C-107 (faixa 2)

```
   35 H  EisInt cornacchia(i64 p) {
   75 H  // Compute Jacobi sum J(χ₂, χ₃) in Z[ω]
   78 H  // Result as (Re, Im·√3) in the embedding of Z[ω] into R²
  137 H          EisInt pi = cornacchia(p);
  205 H          EisInt pi = cornacchia(p);
```

### a5b4593475a3 — legacy/labs/curvas_elipticas_schoof/codigo/elkies_kernel.py

blob `a5b4593475a3d709b46a23cb4babaf2faa13b011` · 8265 B · 260 linhas · claims: C-014 (faixa 2), C-016 (faixa 2), C-063 (faixa 2)

```
    6 H  sys.path.insert(0, r'C:\Users\guilh\projects\javascript\primos\obsidian\labs\curvas_elipticas_schoof\codigo')
    7 H  from schoof_256 import Poly, build_div_polys
   17 H  def cornacchia_z_omega(ell):
   94 H      decomp = cornacchia_z_omega(ell)
  171 H          decomp = cornacchia_z_omega(ell)
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### d2793452dbb5 — legacy/labs/curvas_elipticas_schoof/codigo/elkies_only_check.py

blob `d2793452dbb5c5b03a32eb519f53f5e43eacc6a8` · 3000 B · 83 linhas · claims: C-014 (faixa 2), C-063 (faixa 2)

```
    2 H  Check: can we use ONLY Elkies primes (l = 1 mod 3) for secp256k1 CRT?
   25 H  # Also include l=2,3,5 (fast Schoof)
   28 HS print(f"\nBase primes (fast Schoof): {base_primes}")
   66 HS print(f"  Schoof (fast): [2, 3, 5]")
```

### 93ae221f8d45 — legacy/labs/curvas_elipticas_schoof/codigo/elkies_quick.py

blob `93ae221f8d455c98ea49292bd1e1b284bc904f0a` · 2725 B · 84 linhas · claims: C-014 (faixa 2), C-016 (faixa 2), C-063 (faixa 2)

```
    1 H  """Quick Elkies benchmark for secp256k1, primes up to 43."""
    3 H  sys.path.insert(0, r'C:\Users\guilh\projects\javascript\primos\obsidian\labs\curvas_elipticas_schoof\codigo')
    4 H  from schoof_256 import Poly, build_div_polys
   11 H  def cornacchia(ell):
   38 H      dec = cornacchia(ell)
```

### 5cabef21ac96 — legacy/labs/curvas_elipticas_schoof/codigo/fatoracao_hecke_eisenstein.py

blob `5cabef21ac96486a1f314ef9e446ddd7a2969fcd` · 9104 B · 284 linhas · claims: C-107 (faixa 1)

```
   26 H  def find_eisenstein_prime(p):
   54 H  def sextic_residue(alpha_u, alpha_v, pi_a, pi_b, p):
   56 H      Calcula o símbolo de resíduo sêxtuplo (alpha / pi)_6 no corpo de resíduos F_p.
   84 S      print("="*70)
   85 S      print("[VALIDACAO O-07] FATORACAO DE HECKE L(E,s) = L(s, psi)")
   86 S      print("Curva: y^2 = x^3 + 7 (CM por Z[omega])")
   87 S      print("="*70)
   98 S      print("\n--- Teste 1: Comparacao de a_p nos Primos ---")
  115 H              res = find_eisenstein_prime(p)
  117 S                  print(f"p = {p:4d} | falha ao decompor em Z[omega]!")
  129 H              chi = sextic_residue(28, 0, pi_a, pi_b, p)
  131 S                  print(f"p = {p:4d} | falha no residuo sextulo!")
  145 S              print(f"p = {p:4d} | ap_curve = {ap_curve:3d} | bp_hecke = {bp_hecke:3d} | !! MISMATCH !!")
  151 S          print(f"[OK] Todos os {tested_primes} a_p nos primos coincidem perfeitamente com a parte real do carater de Hecke!")
  153 S          print("[FALHA] Falha na comparacao dos a_p nos primos!")
  157 S      print(f"\nGerando coeficientes de Hecke b_n ate n = {N}...")
  175 H              res = find_eisenstein_prime(p)
  180 H              cu, cv = sextic_residue(28, 0, pi_a, pi_b, p)
  227 S      print(f"Gerando coeficientes da curva a_n ate n = {N}...")
  265 S      print("\n--- Teste 2: Comparacao termo a termo dos coeficientes de Dirichlet ---")
  271 S                  print(f"n = {i:5d} | a_n = {a_n[i]:4d} | b_n = {b_n[i]:4d} | !! MISMATCH !!")
  273 S      print(f"\nTotal de mismatches ate {N}: {mismatches}")
  275 S          print("STATUS: PASSOU")
  276 S          print("A L-funcao da curva eliptica L(E, s) se fatora exatamente como L(s, psi) de Hecke em Z[omega]!")
  279 S          print("STATUS: FALHOU")
```

### 58f7f3a011a2 — legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale10.cpp

blob `58f7f3a011a26d6aa046e0deb00b1b919a5f6536` · 9287 B · 305 linhas · claims: C-016 (faixa 2), C-063 (faixa 2)

```
   30 H  EisInt cornacchia_primary(i64 p) {
   83 H      EisInt pi = cornacchia_primary(p);
  127 HS     printf("  Curva: y^2 = x^3 + 7 (secp256k1)\n");
```

### 3604e022f5c3 — legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp

blob `3604e022f5c346d6269345278fd5e0642955e026` · 100574 B · 2259 linhas · claims: C-014 (faixa 2), C-018 (faixa 2), C-051 (faixa 1), C-063 (faixa 2), C-107 (faixa 2)

```
    1 H  // m2_schoof.cpp — M₂ Espectral via Algoritmo de Schoof Puro O(log^5 p)
    2 H  // g++ -O3 -march=native -std=c++17 -o m2_schoof.exe m2_schoof.cpp -lm
   48 H  // MOTOR SCHOOF: Aritmética Polinomial Nativa em Fp[x]
  275 H  i64 schoof_ap(i64 a, i64 b, i64 p) {
  364 H       "Sato-Tate / non-CM control"},
  366 H       "Sato-Tate / non-CM control"},
  368 H       "Sato-Tate / non-CM control"},
  369 H      {"secp256k1_cm", "y^2=x^3+7", 0, 7, 0,
  370 H       "CM/Eisenstein resonance baseline"},
  388 S      fprintf(stderr, "Unknown curve profile: %s\n", requested.c_str());
  389 S      fprintf(stderr, "Available profiles:");
  390 S      for (const auto& profile : CURVE_PROFILES) fprintf(stderr, " %s", profile.id);
  391 S      fprintf(stderr, "\n");
  415 S              fprintf(stderr, "Unknown mode: %s\n", mode.c_str());
  416 S              fprintf(stderr, "Modes: smoke | research | <MAX_P>=integer>=5000\n");
  441 H      return schoof_ap(a, b, p);
  472 S      printf("[GROUND_TRUTH] LMFDB 12528.a1 Frobenius traces\n");
  477 S          printf("  p=%-3lld expected=%-4d got=%-4d %s\n",
  481 S      printf("[GROUND_TRUTH] %d/%d PASS\n\n", ok, (int)(sizeof(checks)/sizeof(checks[0])));
  492 S      printf("╔═══════════════════════════════════════════════════════════════╗\n");
  493 HS     printf("║  M2 EC via Schoof C++                                      ║\n");
  494 S      printf("╚═══════════════════════════════════════════════════════════════╝\n\n");
  495 S      printf("  Profile: %s\n", curve.id);
  496 S      printf("  Curve:   %s\n", curve.label);
  497 S      printf("  Role:    %s\n", curve.role);
  498 S      printf("  Mode:    %s\n", cfg.mode.c_str());
  499 S      printf("  Windows: %d%s\n", cfg.windows, cfg.adaptive_windows?" adaptive":" fixed");
  500 S      if (curve.conductor) printf("  N:       %lld\n", (long long)curve.conductor);
  501 S      printf("  MAX_P:   %lld\n\n", (long long)MAX_P);
  504 S          fprintf(stderr, "Ground truth failed; aborting M2.\n");
  508 H      string cache_path = string("obsidian/labs/curvas_elipticas_schoof/dados/ap_cache_") + curve.id + ".tsv";
  509 H      string slow_path = string("obsidian/labs/curvas_elipticas_schoof/resultados/ap_slow_primes_") + curve.id + ".log";
  510 H      string seg_path = string("obsidian/labs/curvas_elipticas_schoof/resultados/ap_segment_times_") + curve.id + ".log";
  524 S      printf("  a_p cache: %s loaded=%zu append=%s\n",
  537 S              fprintf(slow_log, "START curve=%s max_p=%lld p=%lld\n",
  548 S              fprintf(cache_append, "%lld\t%d\n", (long long)p, ap);
  552 S              fprintf(stderr, "  [SLOW_AP] p=%lld ap=%d dt=%.3fs\n", (long long)p, ap, dt);
  555 S                  fprintf(slow_log, "curve=%s max_p=%lld p=%lld ap=%d dt=%.6f\n",
  569 S      printf("  Small primes: %d (up to %lld)\n",(int)small_primes.size(),(long long)sqr);
  656 S      printf("  Small primes done: %lld primes, S2=%.2f (%.1fs)\n",
  705 S              fprintf(seg_log,
  715 S              fprintf(stderr,"  %.1f%% (%lld primes, seg=%.1fs hits=%lld misses=%lld total=%.1fs)\n",
  728 S      printf("\n  Total: %lld primes, S2=%.2f, LD_norm=%.2f, power_events=%zu, smooth_events=%zu\n",
  730 S      printf("  Tempo a_p: %.1fs\n",chrono::duration<double>(T2-T0).count());
  731 S      printf("  a_p cache stats: hits=%lld misses=%lld stored=%zu\n",
  738 S      printf("  Drift μ = %.8f per primo\n",mu);
  739 S      printf("  Log-derivative normalized drift μ_LD = %.8f per primo\n",mu_ld);
  784 S      printf("\n── OBSERVABLE AUDIT: BAD LOCAL FACTORS ──\n");
  801 S              printf("  p=%lld local_ap=%+d events=%d%s\n",
  810 S      printf("  bad_local_primes=%d bad_local_events=%d base_events=%zu with_bad_events=%zu\n",
  821 S      printf("  bad-local delta by sigma:");
  830 S          printf(" %.2f(mean_abs=%.6f max_abs=%.6f)",smooth_sigmas[si],mean_abs,max_abs);
  832 S      printf("\n");
  838 S      printf("  Smooth explicit log-window sigmas:");
  840 S          printf(" %.2f(mean=%+.6f)",smooth_sigmas[si],smooth_means[si]);
  842 S      printf(" events=%zu default_sigma=%.2f\n",log_events.size(),smooth_sigmas[default_smooth_idx]);
  918 HS     printf("  Synthetic Sato-Tate centered events=%zu (deterministic hash seed=0x12528a1)\n",
  938 S      printf("  Log drift fit: S2 ≈ a*pi(x) + b*pi(x)/log(x), a=%+.10f b=%+.10f\n",log_a,log_b);
 1056 H              double upper=max(40.0,L+12.0*sigma+2.0);
 1072 S              printf("\n── ARCHIMEDEAN FULL LOG-WINDOW DIAGNOSTICS ──\n");
 1073 S              printf("  formula: A_arch(X,sigma)=log(Q)g(-logX)+int_0^inf [e^-t/t*g(-logX)-e^-t/2/(1-e^-t)*g(t-logX)]dt\n");
 1074 S              printf("  applied pointwise as val_completed=val_arith-A_arch(X,sigma)\n");
 1076 S                  printf("  sigma=%.2f\n",smooth_sigmas[si]);
 1077 S                  printf("    %-14s %3s %14s %14s %14s\n","Janela","n","min","mean","max");
 1092 S                      printf("    %-14s %3d %+14.8e %+14.8e %+14.8e\n",
 1098 HS             printf("\n── OBSERVABLE AUDIT: RAW VS SATO-TATE CENTERED ──\n");
 1099 S              printf("  raw: ck log(p); centered: (ck-E_ST[2cos(k theta)])log(p); k2_shift: +log(p) for k=2\n");
 1102 S                  printf("  sigma=%.2f\n",sigma);
 1103 S                  printf("    %-14s %3s %12s %12s %12s %12s\n",
 1131 S                      printf("    %-14s %3d %+12.5f %+12.5f %+12.5f %+12.5f\n",
 1172 S          printf("\n── CALIBRATED %s VS SYNTHETIC NULL ──\n", curve.id);
 1173 S          printf("  real statistic: %s\n", raw_primary?"PRE-REGISTERED raw_logderivative EC prime powers / theoretical ST variance envelope":"centered/raw EC prime powers / theoretical ST variance envelope");
 1174 HS         printf("  null: 20 deterministic Sato-Tate controls, paired by window and sigma\n");
 1175 S          printf("  arch additive: %s\n", raw_primary?"none (pre-registered raw primary run)":"full Mellin/log-window A_arch(X,sigma); variants none/subtract/add");
 1176 S          printf("  criterion: rms_z in [0.70,1.30] and q10-q90 coverage>=0.70 in >=3 consecutive sigmas\n");
 1182 S              printf("  observable_model=%s\n",centered_model?"centered":"raw_logderivative");
 1191 S                  printf("  arch_variant=%s\n",label);
 1192 S                  printf("  sigma  rms_z max_abs_z qcov  low_z high_z pass\n");
 1221 S                      printf("  %.2f   %.4f %.4f    %.4f %+7.3f %+7.3f %s\n",
 1224 S                  printf("  calibrated %s criterion (%s/%s) >=3 consecutive => %s (run=%d)\n",
 1228 S          printf("\n[%s] stopping after paired calibrated metric.\n", raw_primary?"RAW_PRIMARY":"CALIBRATED_ONLY");
 1233 S          printf("\n── SMOOTH EXPLICIT WINDOW DIAGNOSTICS ──\n");
 1234 S          printf("  metric: mean=E[SE], var=E[(SE-mean)^2], energy=E[SE^2]\n");
 1236 S              printf("  sigma=%.2f\n",smooth_sigmas[si]);
 1237 S              printf("    %-14s %3s %14s %14s %14s\n","Janela","n","mean","variance","energy");
 1249 S                  printf("    %-14s %3d %+14.6f %14.6f %14.6f\n",
 1268 S              printf("    BLOCK_LOW  n=%d mean=%+.6f var=%.6f energy=%.6f\n",cl,ml,vl,el);
 1269 S              printf("    BLOCK_HIGH n=%d mean=%+.6f var=%.6f energy=%.6f\n",ch,mh,vh,eh);
 1270 S              printf("    BLOCK_DRIFT high-low mean=%+.6f energy_ratio=%.6f var_ratio=%.6f\n",
 1302 HS     printf("\n── SYNTHETIC SATO-TATE CALIBRATION ──\n");
 1303 S      printf("  model: deterministic ST angles; centered prime powers; theoretical variance envelope per X\n");
 1304 S      printf("  criterion: window CV<0.35 in >=3 consecutive sigmas\n");
 1305 S      printf("  sigma  CV_all n  low_mean high_mean high/low  pass\n");
 1311 S          printf("  %.2f   %.4f %d  %.4f   %.4f    %.4f  %s\n",
 1314 S      printf("  synthetic calibration criterion >=3 consecutive => %s (run=%d)\n",
 1378 S      printf("\n── CALIBRATED 12528.a1 VS SYNTHETIC NULL ──\n");
 1379 S      printf("  real statistic: centered EC prime powers / theoretical ST variance envelope\n");
 1380 HS     printf("  null: 20 deterministic Sato-Tate controls, paired by window and sigma\n");
 1381 S      printf("  criterion: rms_z in [0.70,1.30] and q10-q90 coverage>=0.70 in >=3 consecutive sigmas\n");
 1382 S      printf("  sigma  rms_z max_abs_z qcov  low_z high_z pass\n");
 1419 S          printf("  %.2f   %.4f %.4f    %.4f %+7.3f %+7.3f %s\n",
 1422 S      printf("  calibrated 12528 criterion >=3 consecutive => %s (run=%d)\n",
 1425 S          printf("\n[CALIBRATED_ONLY] stopping after paired calibrated metric.\n");
 1494 S      printf("  Mellin explicit fit: S2 ≈ a*pi(x)+b*pi(x)/log(x)+Σ sqrt(x/log x)[cγ cos(γu)+dγ sin(γu)]\n");
 1495 S      printf("  Mellin basis: zeros=%d params=%d u=log(x/sqrt(N)); a=%+.10f b=%+.10f\n",
 1513 S          printf("\n── M₂ %s ──\n", title);
 1514 S          printf("  %-14s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f",alphas[i]);printf("  n  mu_local\n");
 1525 S              printf("  %-14s",wins[wi].nm.c_str());
 1526 S              for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.1f",M[i]);}
 1527 S              printf(" %3d %+.6f\n",c,local_mu[wi]);
 1558 S          printf("\n── HOLDOUT DETREND %s ──\n", label);
 1559 S          printf("  train=%s-index windows, test=%s-index windows, a=%+.10f b=%+.10f\n",
 1586 S          printf("  holdout: α=%.4f → θ_EC=%.4f (CV=%.4f, test_windows=%d)%s\n",
 1597 S          printf("\n── HOLDOUT MELLIN DETREND %s ──\n", label);
 1598 S          printf("  train=%s-index windows, test=%s-index windows, zeros=%d params=%d a=%+.10f b=%+.10f\n",
 1625 S          printf("  holdout_mellin: α=%.4f → θ_EC=%.4f (CV=%.4f, test_windows=%d)%s\n",
 1643 S          printf("\n── HOLDOUT LOG-DERIVATIVE %s ──\n", label);
 1644 S          printf("  train=%s-index windows, test=%s-index windows, mu_LD_train=%+.10f\n",
 1669 S          printf("  holdout_logder: α=%.4f → θ_EC=%.4f (CV=%.4f, test_windows=%d)%s\n",
 1687 S          printf("\n── HOLDOUT SMOOTH EXPLICIT %s ──\n", label);
 1688 S          printf("  train=%s-index windows, test=%s-index windows, sigma=%.3f, mean_train=%+.10f\n",
 1713 S          printf("  holdout_smooth: α=%.4f → θ_EC=%.4f (CV=%.4f, test_windows=%d)%s\n",
 1984 S      printf("\n── SMOOTH EXPLICIT LOCAL SIGMA SWEEP (PARITY) ──\n");
 1985 S      printf("  sigma  theta_global CV_global  theta_o2e CV_o2e n  theta_e2o CV_e2o n  pass\n");
 1994 S          printf("  %.2f   %.4f       %.4f     %.4f    %.4f %d  %.4f    %.4f %d  %s\n",
 2002 S      printf("  parity criterion: both holdouts CV<0.35 in >=3 consecutive sigmas => %s (run=%d)\n",
 2014 S      printf("\n── SMOOTH EXPLICIT LOCAL SIGMA SWEEP (CONTIGUOUS BLOCKS) ──\n");
 2015 S      printf("  blocks: low=[%d,%d], high=[%d,%d]\n",low_lo+1,low_hi+1,high_lo+1,high_hi+1);
 2016 S      printf("  sigma  theta_low2high CV_low2high n  theta_high2low CV_high2low n  pass\n");
 2024 S          printf("  %.2f   %.4f          %.4f %d  %.4f          %.4f %d  %s\n",
 2034 S      printf("  block criterion: both block holdouts CV<0.35 in >=3 consecutive sigmas => %s (run=%d)\n",
 2036 S      printf("  combined criterion: parity AND block pass in >=3 consecutive sigmas => %s (run=%d)\n",
 2047 S      printf("\n── SMOOTH EXPLICIT ENERGY-NORMALIZED SWEEP ──\n");
 2048 S      printf("  normalization: d=(SE-mean_train)/sqrt(E_train[(SE-mean_train)^2])\n");
 2049 S      printf("  sigma  p_theta_o2e p_CV_o2e n  p_theta_e2o p_CV_e2o n  b_theta_l2h b_CV_l2h n  b_theta_h2l b_CV_h2l n  pass\n");
 2063 S          printf("  %.2f   %.4f      %.4f %d  %.4f      %.4f %d  %.4f      %.4f %d  %.4f      %.4f %d  %s\n",
 2077 S      printf("  normalized parity criterion >=3 consecutive => %s (run=%d)\n",norm_parity_run>=3?"PASS":"FAIL",norm_parity_run);
 2078 S      printf("  normalized block criterion >=3 consecutive => %s (run=%d)\n",norm_block_run>=3?"PASS":"FAIL",norm_block_run);
 2079 S      printf("  normalized combined criterion >=3 consecutive => %s (run=%d)\n",norm_combined_run>=3?"PASS":"FAIL",norm_combined_run);
 2082 S      printf("\n── SMOOTH EXPLICIT ENERGY-NORMALIZED FIXED-ALPHA ──\n");
 2083 S      printf("  preregistered alpha=%.2f theta_EC=%.2f; no theta scan\n",fixed_alpha,fixed_alpha+0.5);
 2084 S      printf("  sigma  p_CV_o2e n  p_CV_e2o n  b_CV_l2h n  b_CV_h2l n  pass\n");
 2103 S          printf("  %.2f   %.4f %d  %.4f %d  %.4f %d  %.4f %d  %s\n",
 2107 S      printf("  fixed-alpha parity criterion >=3 consecutive => %s (run=%d)\n",fixed_parity_run>=3?"PASS":"FAIL",fixed_parity_run);
 2108 S      printf("  fixed-alpha block criterion >=3 consecutive => %s (run=%d)\n",fixed_block_run>=3?"PASS":"FAIL",fixed_block_run);
 2109 S      printf("  fixed-alpha combined criterion >=3 consecutive => %s (run=%d)\n",fixed_combined_run>=3?"PASS":"FAIL",fixed_combined_run);
 2111 S      printf("\n── SMOOTH EXPLICIT GAMMA-ENVELOPE HOLDOUT ──\n");
 2112 S      printf("  preregistered envelopes: v0=sqrt(X*log(X)*sigma), v1=sqrt(X*log(X/(sqrt(N)/(2pi)))*sigma)\n");
 2113 S      printf("  no alpha scan; centers are train means only\n");
 2118 S          printf("  envelope_v%d\n",variant);
 2119 S          printf("  sigma  p_CV_o2e n  p_CV_e2o n  b_CV_l2h n  b_CV_h2l n  pass\n");
 2135 S              printf("  %.2f   %.4f %d  %.4f %d  %.4f %d  %.4f %d  %s\n",
 2139 S          printf("  envelope_v%d parity criterion >=3 consecutive => %s (run=%d)\n",variant,env_parity_run>=3?"PASS":"FAIL",env_parity_run);
 2140 S          printf("  envelope_v%d block criterion >=3 consecutive => %s (run=%d)\n",variant,env_block_run>=3?"PASS":"FAIL",env_block_run);
 2141 S          printf("  envelope_v%d combined criterion >=3 consecutive => %s (run=%d)\n",variant,env_combined_run>=3?"PASS":"FAIL",env_combined_run);
 2174 S      printf("\n── θ_eff GLOBAL (Detrended) ──\n");
 2176 S          printf("  global: α=%.4f → θ_EC=%.4f (CV=%.4f)\n",adg,adg+0.5,cdg);
 2178 S          printf("  global: INCONCLUSIVO (%d janelas nao vazias)\n",nonempty_global);
 2181 S          printf("  local:  α=%.4f → θ_EC=%.4f (CV=%.4f)\n",adl,adl+0.5,cdl);
 2183 S          printf("  local:  INCONCLUSIVO (%d janelas nao vazias)\n",nonempty_local);
 2186 S          printf("  log:    α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",adz,adz+0.5,cdz);
 2188 S          printf("  log:    INCONCLUSIVO (%d janelas nao vazias)\n\n",nonempty_log);
 2191 S          printf("  mellin: α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",adm,adm+0.5,cdm);
 2193 S          printf("  mellin: INCONCLUSIVO (%d janelas nao vazias)\n\n",nonempty_mellin);
 2196 S          printf("  logder: α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",ald,ald+0.5,cld);
 2198 S          printf("  logder: INCONCLUSIVO (%d janelas nao vazias)\n\n",nonempty_ld);
 2201 S          printf("  smooth: α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",asmth,asmth+0.5,csmth);
 2203 S          printf("  smooth: INCONCLUSIVO (%d janelas nao vazias)\n\n",nonempty_smooth);
 2206 S      printf("╔═══════════════════════════════════════════════════════════════╗\n");
 2207 S      printf("║  M2 EC profile: %-44s ║\n", curve.id);
 2208 S      printf("║  θ_Riemann  (ψ-x, ζ(s)):       0.503 ± 0.019               ║\n");
 2210 S          printf("║  θ_EC global detrend:           %.3f ± %.3f               ║\n",adg+0.5,cdg);
 2212 S          printf("║  θ_EC global detrend:           INCONCLUSIVO              ║\n");
 2215 S          printf("║  θ_EC local detrend:            %.3f ± %.3f               ║\n",adl+0.5,cdl);
 2217 S          printf("║  θ_EC local detrend:            INCONCLUSIVO              ║\n");
 2220 S          printf("║  θ_EC log detrend:              %.3f ± %.3f               ║\n",adz+0.5,cdz);
 2222 S          printf("║  θ_EC log detrend:              INCONCLUSIVO              ║\n");
 2225 S          printf("║  θ_EC explicit/Mellin:          %.3f ± %.3f               ║\n",adm+0.5,cdm);
 2227 S          printf("║  θ_EC explicit/Mellin:          INCONCLUSIVO              ║\n");
 2230 S          printf("║  θ_EC log-derivative:           %.3f ± %.3f               ║\n",ald+0.5,cld);
 2232 S          printf("║  θ_EC log-derivative:           INCONCLUSIVO              ║\n");
 2235 S          printf("║  θ_EC smooth explicit:          %.3f ± %.3f               ║\n",asmth+0.5,csmth);
 2237 S          printf("║  θ_EC smooth explicit:          INCONCLUSIVO              ║\n");
 2239 S      if(nho>=3)printf("║  θ_EC holdout odd->even:        %.3f ± %.3f               ║\n",aho+0.5,cho);
 2240 S      else printf("║  θ_EC holdout odd->even:        INCONCLUSIVO (<3 janelas) ║\n");
 2241 S      if(nhe>=3)printf("║  θ_EC holdout even->odd:        %.3f ± %.3f               ║\n",ahe+0.5,che);
 2242 S      else printf("║  θ_EC holdout even->odd:        INCONCLUSIVO (<3 janelas) ║\n");
 2243 S      if(nmho>=4)printf("║  θ_EC Mellin holdout odd->even: %.3f ± %.3f               ║\n",amho+0.5,cmho);
 2244 S      else printf("║  θ_EC Mellin holdout odd->even: INCONCLUSIVO (<4 janelas) ║\n");
 2245 S      if(nmhe>=4)printf("║  θ_EC Mellin holdout even->odd: %.3f ± %.3f               ║\n",amhe+0.5,cmhe);
 2246 S      else printf("║  θ_EC Mellin holdout even->odd: INCONCLUSIVO (<4 janelas) ║\n");
 2247 S      if(nlho>=4)printf("║  θ_EC LD holdout odd->even:     %.3f ± %.3f               ║\n",alho+0.5,clho);
 2248 S      else printf("║  θ_EC LD holdout odd->even:     INCONCLUSIVO (<4 janelas) ║\n");
 2249 S      if(nlhe>=4)printf("║  θ_EC LD holdout even->odd:     %.3f ± %.3f               ║\n",alhe+0.5,clhe);
 2250 S      else printf("║  θ_EC LD holdout even->odd:     INCONCLUSIVO (<4 janelas) ║\n");
 2251 S      if(nsho>=4)printf("║  θ_EC smooth holdout odd->even: %.3f ± %.3f               ║\n",asho+0.5,csho);
 2252 S      else printf("║  θ_EC smooth holdout odd->even: INCONCLUSIVO (<4 janelas) ║\n");
 2253 S      if(nshe>=4)printf("║  θ_EC smooth holdout even->odd: %.3f ± %.3f               ║\n",ashe+0.5,cshe);
 2254 S      else printf("║  θ_EC smooth holdout even->odd: INCONCLUSIVO (<4 janelas) ║\n");
 2255 S      printf("╚═══════════════════════════════════════════════════════════════╝\n");
```

### d9be25a982e6 — legacy/labs/curvas_elipticas_schoof/codigo/n1b_mod2_deep.py

blob `d9be25a982e626fdfe928405a02f34889a9b6bc6` · 7234 B · 227 linhas · claims: C-003 (faixa 2)

```
    2 H  N1b: Deep dive into c_k mod 2 vs k mod 2 correlation
    5 H    c_k mod 2 correlates with k mod 2, chi2 GROWS with p
   83 H      """Compute c_k and test mod-q correlation with k"""
   97 H      # Compute c_k = 2*Gy / (Gx - x_{k+1})
  130 H      # Also test: is c_k itself even/odd dependent on k even/odd?
```
(13 linhas com hit omitidas pelo teto da faixa 2)

### b37f5ce50dfa — legacy/labs/curvas_elipticas_schoof/codigo/n2b_rational_degree.py

blob `b37f5ce50dfa522dda741e8ce724ad6efc18353e` · 9935 B · 284 linhas · claims: C-066 (faixa 2)

```
  282 H  The ECDLP complexity O(sqrt(n)) via Pollard/Kangaroo remains optimal.
```

### d634b7d2acac — legacy/labs/curvas_elipticas_schoof/codigo/n4_multipoint.py

blob `d634b7d2acac9d83c246779112fafbb81d1c4a48` · 15819 B · 404 linhas · claims: C-003 (faixa 2)

```
  118 H      # c_k
  134 H      # For each k: (L_k, x_{k-1}, y_{k-1}, L_{k+1}, x_k, y_k, c_k)
  353 H          "c_k^2 - 4*x_{k+1}": lambda d: (d[7]**2 - 4*d[5]) % p,
  354 H          "c_k * L_k": lambda d: d[7] * d[1] % p,
  355 H          "c_k * L_{k+1}": lambda d: d[7] * d[2] % p,
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### d8a07d00a683 — legacy/labs/curvas_elipticas_schoof/codigo/n4b_verify_multipoint.py

blob `d8a07d00a683fe3bcfaa9821c8577eb2be293d8c` · 11218 B · 296 linhas · claims: C-003 (faixa 2)

```
  222 H      # This is the Abel recurrence! L_{k+1} = -L_k + c_k where c_k = -2*Gy/u = 2*Gy/(3*Gx - d_k - L_k^2)
  228 H      # Substituting L_{k+1} = -L_k + c_k:
  230 H      # This means h encodes the RELATION between L_k and c_k (which is determined by x_k).
  244 H      # So h = (c_k + beta) * L_k * L_{k+1} + alpha * c_k = CONST
  246 H      # This means: L_k * L_{k+1} = (CONST - alpha*c_k) / (c_k + beta)
```
(12 linhas com hit omitidas pelo teto da faixa 2)

### 3d53a7b27145 — legacy/labs/curvas_elipticas_schoof/codigo/n4c_correct_invariant.py

blob `3d53a7b27145551b3263888fb751442aed05ab82` · 9028 B · 243 linhas · claims: C-003 (faixa 2)

```
  180 H              # Now check: is this consequence of L_{k+1} = -L_k + c_k?
  221 H              # ALGEBRAIC TEST: substitute L_{k+1} = -L_k + c_k
```

### 1a39d2ca1196 — legacy/labs/curvas_elipticas_schoof/codigo/quick_schoof_test.cpp

blob `1a39d2ca1196e6a3b5b99d78ea62a7f1306d930f` · 9922 B · 112 linhas · claims: C-014 (faixa 2)

```
    1 H  // quick_schoof_test.cpp — Test specific primes via C++ Schoof
    2 H  // Reuses schoof() from schoof_validate.cpp (linked via include)
   12 H  // Copy-paste the core functions from schoof_validate.cpp
   64 H  i64 schoof(i64 a, i64 b, i64 p) {
  108 H          i64 ap = schoof(0, 7, p);
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### f5532450dd02 — legacy/labs/curvas_elipticas_schoof/codigo/schoof_audit.js

blob `f5532450dd02e98d804d6662ad010827e74ed255` · 7488 B · 175 linhas · claims: C-014 (faixa 2)

```
    2 H   * AUDITORIA FORMAL — SCHOOF'S ALGORITHM
    8 H  // Load schoof without validation section
    9 H  let code = fs.readFileSync(__dirname + '/schoof.js', 'utf8');
   13 H  // No fallback logic needed since we removed it in schoof.js
   17 H      schoof, calcAp, isFail,
```
(6 linhas com hit omitidas pelo teto da faixa 2)

### f0dc7e9855a1 — legacy/labs/curvas_elipticas_schoof/codigo/schoof_bigint.py

blob `f0dc7e9855a1ca19dcc3b7379e2abc0f654796cf` · 20260 B · 590 linhas · claims: C-014 (faixa 2), C-016 (faixa 2), C-063 (faixa 2)

```
    3 H  schoof_bigint.py — Schoof algorithm with arbitrary-precision integers
    4 H  Port from schoof_validate.cpp to Python for 256-bit support.
    6 H  Target: secp256k1 y²=x³+7, p = 2²⁵⁶ - 2³² - 977
    8 H  Usage: python schoof_bigint.py [--test] [--scale N] [--secp256k1]
  288 H  # SCHOOF
```
(26 linhas com hit omitidas pelo teto da faixa 2)

### 758b2ec8ee7b — legacy/labs/curvas_elipticas_schoof/codigo/schoof_crossover.cpp

blob `758b2ec8ee7bef8264f64c3508c14a03fc918c2c` · 14176 B · 329 linhas · claims: C-014 (faixa 2), C-063 (faixa 2)

```
    1 H  // schoof_crossover.cpp — Find the brute-force vs Schoof crossover point
    3 H  // g++ -O3 -march=native -std=c++17 -o schoof_crossover.exe schoof_crossover.cpp
  203 H  i64 schoof(i64 a, i64 b, i64 p) {
  272 H          {"secp256k1_cm",  "y^2=x^3+7",          0,    7},
  282 HS     printf("║  SCHOOF CROSSOVER BENCHMARK: O(p) brute-force vs O(log^5 p)       ║\n");
```
(7 linhas com hit omitidas pelo teto da faixa 2)

### b1803c2828d7 — legacy/labs/curvas_elipticas_schoof/codigo/schoof_fast.cpp

blob `b1803c2828d70deca291ec88b53b23b5f4475a73` · 13117 B · 435 linhas · claims: C-014 (faixa 2), C-063 (faixa 2)

```
  323 H  i64 schoof(i64 a, i64 b, i64 p) {
  416 H          {"secp256k1_cm", "y^2=x^3+7", 0, 7},
  429 H              i64 ap = schoof(curve.a, curve.b, p);
```

### b36eb76993b5 — legacy/labs/curvas_elipticas_schoof/codigo/schoof_flint.cpp

blob `b36eb76993b5cb2897545666a25731fcb2d6c72e` · 23259 B · 609 linhas · claims: C-014 (faixa 2)

```
    2 H   * SCHOOF — FLINT-accelerated (FFT polynomial arithmetic)
    8 H   *   C:\msys64\mingw64\bin\g++ -O2 -o schoof_flint.exe schoof_flint.cpp \
  340 H   * SCHOOF ALGORITHM (FLINT-accelerated)
  342 H  ZZ schoof(const ZZ& a, const ZZ& b, const ZZ& p) {
  576 HS     cout << "=== SCHOOF FLINT — FFT-accelerated ===" << endl << endl;
```
(2 linhas com hit omitidas pelo teto da faixa 2)

### a8be828f2675 — legacy/labs/curvas_elipticas_schoof/codigo/schoof_gmp.cpp

blob `a8be828f26754711e34b33be5c126de66a22da00` · 18597 B · 520 linhas · claims: C-014 (faixa 2), C-063 (faixa 2)

```
    2 H   * SCHOOF'S ALGORITHM — GMP version for 256-bit curves
    7 H   * Compile: g++ -O3 -o schoof_gmp schoof_gmp.cpp -lgmpxx -lgmp
  292 H   * SCHOOF'S ALGORITHM
  294 H  ZZ schoof(const ZZ& a, const ZZ& b, const ZZ& p) {
  458 HS     cout << "=== SCHOOF GMP — 256-bit ready ===" << endl << endl;
```
(5 linhas com hit omitidas pelo teto da faixa 2)

### b97e65941f85 — legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea_v2.cpp

blob `b97e65941f8576b0963521cff0d67f4aa78b0e10` · 31927 B · 861 linhas · claims: C-014 (faixa 2), C-016 (faixa 2), C-063 (faixa 2)

```
    2 H   * SCHOOF-ELKIES (SEA) v2 — ELKIES-ONLY MODE for j=0 curves
   11 H   *   - l=2,3,5: Standard Schoof (fast, small div polys)
   15 H   * For secp256k1: 24 primes (max l=199) give CRT product > 4*sqrt(p)
   20 H   *   C:\msys64\mingw64\bin\g++ -O2 -o schoof_sea_v2.exe schoof_sea_v2.cpp \
  199 H  static bool cornacchia_zw(int ell, int& out_a, int& out_b) {
```
(18 linhas com hit omitidas pelo teto da faixa 2)

### 953a57a9bdd3 — legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea_v3.cpp

blob `953a57a9bdd36c6129af65e2fdabd7fbee3d3b5e` · 39980 B · 1074 linhas · claims: C-014 (faixa 2), C-016 (faixa 2), C-063 (faixa 2)

```
    2 H   * SCHOOF-ELKIES (SEA) v3 — BSGS + Modular Div Poly Build
    9 H   * For secp256k1:
   14 H   *   C:\msys64\mingw64\bin\g++ -O2 -o schoof_sea_v3.exe schoof_sea_v3.cpp \
  308 H  static bool cornacchia_zw(int ell, int& out_a, int& out_b) {
  399 H      if (!cornacchia_zw(ell, a_pi, b_pi)) return nullptr;
```
(21 linhas com hit omitidas pelo teto da faixa 2)

### 6ffe7967423b — legacy/labs/curvas_elipticas_schoof/codigo/schoof_sea.cpp

blob `6ffe7967423b63900a07acc79f9d5c5f3c9bb185` · 30854 B · 825 linhas · claims: C-014 (faixa 2), C-016 (faixa 2), C-063 (faixa 2)

```
    2 H   * SCHOOF-ELKIES (SEA) — FLINT-accelerated with CM kernel optimization
   11 H   *   C:\msys64\mingw64\bin\g++ -O2 -o schoof_sea.exe schoof_sea.cpp \
  186 H  static bool cornacchia_zw(int ell, int& out_a, int& out_b) {
  285 H      if (!cornacchia_zw(ell, a_pi, b_pi)) return nullptr;
  365 H              // For now, fall back to standard Schoof for this prime
```
(11 linhas com hit omitidas pelo teto da faixa 2)

### 43b8d7469509 — legacy/labs/curvas_elipticas_schoof/codigo/schoof_validate.cpp

blob `43b8d7469509f251741aff7d1c8fa3b3acacc7e2` · 19156 B · 439 linhas · claims: C-014 (faixa 2), C-063 (faixa 2)

```
    1 H  // schoof_validate.cpp — Cross-validation: Schoof O(log^5 p) vs brute-force O(p)
    3 H  // g++ -O3 -march=native -std=c++17 -o schoof_validate.exe schoof_validate.cpp
  262 H  // SCHOOF
  265 H  i64 schoof(i64 a, i64 b, i64 p) {
  320 HS         if (!found) { fprintf(stderr, "FATAL: Schoof failed for l=%lld, p=%lld\n", l, p); return 0; }
```
(14 linhas com hit omitidas pelo teto da faixa 2)

### 52cd1def8f0f — legacy/labs/curvas_elipticas_schoof/codigo/schoof.js

blob `52cd1def8f0ffd4cd05a5120b17964092693002a` · 17344 B · 497 linhas · claims: C-014 (faixa 1), C-018 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

```
    2 H   * SCHOOF'S ALGORITHM — IMPLEMENTAÇÃO COMPLETA
  255 H  // SCHOOF'S ALGORITHM  
  258 H  function schoof(a, b, p) {
  360 H              throw new Error(`Schoof algorithm failed to find t for l=${l}, p=${p}. This should never happen if the Frobenius equation check is correct.`);
  391 H      secp256k1_cm: {
  394 H          name: "secp256k1 CM: y^2=x^3+7",
  395 H          role: "CM/Eisenstein resonance baseline"
  401 H          role: "Sato-Tate / non-CM control"
  421 HS console.log("═══ SCHOOF COMPLETO — TODOS OS ℓ VIA FROBENIUS ═══\n");
  424 H      CURVE_PROFILES.secp256k1_cm,
  443 H          let ap_schoof = schoof(a, b, p);
  445 H          if (ap_schoof === ap_real) ok++;
  448 HS             if (fail <= 3) console.log(`  ✗ ${name} p=${p}: Schoof=${ap_schoof} Real=${ap_real}`);
  452 S      console.log(`${name}: ${ok}/${ok+fail} ✓ ${fail > 0 ? `(${fail} falhas)` : ''}`);
  456 S  console.log("\n── Primos maiores ──");
  461 H      CURVE_PROFILES.secp256k1_cm,
  465 S      console.log(`  ${profile.name}`);
  469 H          let ap_schoof = schoof(profile.a, profile.b, p);
  470 H          let match = ap_real === ap_schoof;
  472 HS         console.log(`    p=${p}: Schoof=${ap_schoof} Real=${ap_real} ${match ? '✓' : '✗'}`);
  475 S  console.log(`Total: ${ok2}/${ok2+fail2}\n`);
  478 S  console.log("── Timing comparison ──");
  483 H      let r2 = schoof(CURVE_PROFILES.lmfdb_12528a1.a, CURVE_PROFILES.lmfdb_12528a1.b, p);
  485 HS     console.log(`  lmfdb_12528a1 p=${p}: Direto=${r1} (${t1-t0}ms) | Schoof=${r2} (${t2-t1}ms) ${r1===r2?'✓':'✗'}`);
  490 H      schoof,
```

### b07a3b3e8b1b — legacy/labs/curvas_elipticas_schoof/codigo/synthetic_st_control.cpp

blob `b07a3b3e8b1b73bbe5dca8f1e4d26b20c728a569` · 10426 B · 276 linhas · claims: C-018 (faixa 2)

```
    1 H  // synthetic_st_control.cpp — Controle Sato-Tate sintético para auditar o pipeline M2.
```

### b3b46a46b287 — legacy/labs/curvas_elipticas_schoof/codigo/test_elkies.py

blob `b3b46a46b287bee92401754cca6d40c2a97ef18a` · 3978 B · 113 linhas · claims: C-014 (faixa 2), C-063 (faixa 2)

```
    2 H  Test Elkies classification for secp256k1 (j=0) using modular polynomials.
   91 H  # secp256k1
   93 H  modpolys_dir = r'C:\Users\guilh\projects\javascript\primos\obsidian\labs\curvas_elipticas_schoof\codigo\modpolys'
   97 HS print("Elkies/Atkin classification for secp256k1 (j=0)")
```

### 7aafd34c7457 — legacy/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js

blob `7aafd34c745761eca7fb464caeb20d5dd50175c6` · 3326 B · 50 linhas · claims: C-063 (faixa 2)

```
   29 HS console.log('Curva y²=x³+7 (secp256k1, CM d=-3). Primos (boa redução) ≤',XMAX,':',primesAll.length);
```

### c0104f2358b5 — legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v10.cpp

blob `c0104f2358b537438e18f97973e2f581df141c66` · 11182 B · 235 linhas · claims: C-014 (faixa 2)

```
    7 H  //   integrate the Schoof O(log^5 p) engine from schoof_fast.cpp.
```

### f35a2ea9ba56 — legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v11.cpp

blob `f35a2ea9ba561fd6778b70c7c28bfd297f8e7bb6` · 18024 B · 405 linhas · claims: C-016 (faixa 2), C-063 (faixa 2), C-107 (faixa 2)

```
    1 H  // zeros_LE_v11.cpp — PRODUCTION: y²=x³+7 (secp256k1, LMFDB 21168.ce2)
    8 H  // CM: disc = -3 (Z[ω])
   57 H  // CORNACCHIA + CM ENGINE (from cm_engine.cpp)
   62 H  EisInt cornacchia_primary(i64 p) {
  142 H      EisInt pi = cornacchia_primary(p);
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### 84e1c8172f82 — legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v12.cpp

blob `84e1c8172f827c5632927cd6979aba845294eb90` · 20615 B · 467 linhas · claims: C-016 (faixa 2), C-063 (faixa 2)

```
    2 H  // Curve: y²=x³+7 (secp256k1, LMFDB 21168.ce2)
   59 H  // CORNACCHIA + CM ENGINE
   64 H  EisInt cornacchia_primary(i64 p) {
  144 H      EisInt pi = cornacchia_primary(p);
  289 HS     printf("║  Curve: y²=x³+7 (secp256k1, LMFDB 21168.ce2)                  ║\n");
```

### fced04943475 — legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp

blob `fced049434750a64d97aa47dfd4d3a548fc107d5` · 10078 B · 250 linhas · claims: C-014 (faixa 2)

```
   20 H  // Brute force point count for p < SCHOOF_THRESHOLD
   31 H  // ========== Schoof (simplified — use brute force for all p < MAX_P since MAX_P=500) ==========
   34 H  // For p < 500, use brute force. For larger p, we need Schoof — but since computing
   35 H  // Schoof for 5K primes takes 8 minutes, let's use a smarter approach:
```

### a2de07854229 — legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE.cpp

blob `a2de07854229f54526d04f1c6dc5addb8f6a807a` · 16564 B · 389 linhas · claims: C-014 (faixa 2)

```
   18 H  // 1. Sieve & Schoof: compute a_p for all primes up to MAX_P
   33 H  int schoof(i64 A,i64 B,i64 p){
  229 H              ap_table[p]=schoof(A,B,p);
```

### 6a1ae6b91cef — legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/lib_cm.js

blob `6a1ae6b91cef24ae2f30e34bae0892df57eeff5d` · 8693 B · 258 linhas · claims: C-010 (faixa 1)

```
    5 H   * NAO edita nada em codigo/. Copias conceituais de conjectura_ressonador.js.
  228 H   * -19, -43 estavam ERRADAS" em conjectura_ressonador.js), convertidas de
  251 H  /** discriminante da curva y^2=x^3+Ax+B (o mesmo usado em conjectura_ressonador.js) */
```

### cd24ecddf854 — legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s0_diag_curvas.js

blob `cd24ecddf854706bd39dc29e52327512dfeb11d1` · 3479 B · 81 linhas · claims: C-010 (faixa 1)

```
    5 H   * codigo/conjectura_ressonador.js, e o compara com o rotulo `disc` do fonte.
   63 HS console.log('=== curvas de codigo/conjectura_ressonador.js (rotulo vs CM real) ===');
   70 S      console.log(`  y^2=x^3${c.A >= 0 ? '+' : ''}${c.A}x${c.B >= 0 ? '+' : ''}${c.B}  rotulo=${c.rot}  j=${j}  D_CM=${JSON.stringify(d.cands)}  ${veredito}`);
   72 S  console.log('\n=== curvas canonicas (correcao_e_funcao_L.js -> forma curta) ===');
   78 S      console.log(`  A=${c.A} B=${c.B}  rotulo=${c.rot}  j=${j}  D_CM=${JSON.stringify(d.cands)}  ${veredito}`);
   80 S  fs.writeFileSync(path.join(__dirname, 'ck_diag_curvas.json'), JSON.stringify(rel, null, 1));
```

### fff9232ff71b — legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s1_ap_cm.js

blob `fff9232ff71b20d9910f236ec70bd553e70c4e08` · 6079 B · 127 linhas · claims: C-014 (faixa 2)

```
   27 H      const rep = { brute_vs_apCM: {}, csv_D7: null, schoof: [] };
   63 H      // (3) motor Schoof do lab (C-014/C-062) em amostra
   65 HS     try { S = require('../../../codigo/schoof.js'); } catch (e) { console.log('  schoof.js indisponivel: ' + e.message); }
   72 H                  try { sch = Number(S.schoof(BigInt(c.A), BigInt(c.B), BigInt(p))); } catch (e) { continue; }
   74 H                  rep.schoof.push({ disc: c.disc, p, schoof: sch, apCM: mine, ok: sch === mine });
```
(3 linhas com hit omitidas pelo teto da faixa 2)

### 3f2174758908 — legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s2_predicao.js

blob `3f2174758908dd6949dc9a47705e1d33f9a1a8c3` · 4308 B · 89 linhas · claims: C-010 (faixa 1)

```
   17 H   * "excesso" (a quantidade de conjectura_ressonador.js) = delta * q.
   61 S  console.log('=== item 2: conferencia das formulas por enumeracao exaustiva do grupo ===');
   77 S      console.log(`  q=${q}: split enum=${dSplit.toFixed(9)} fml=${fmlSplit(q).toFixed(9)} | inert enum=${dInert.toFixed(9)} fml=${fmlInert(q).toFixed(9)} | GL2 enum=${dGen === null ? '-' : dGen.toFixed(9)} fml=${fmlGen(q).toFixed(9)}  ${row. [...]
   80 S  console.log('\n=== item 2: excesso PREVISTO (= densidade * q), zero parametro ajustado ===');
   81 S  console.log('q\texc_split\texc_inert\tratio_pred\texc_generica');
   85 S      console.log(`${q}\t${es.toFixed(4)}\t\t${ei.toFixed(4)}\t\t${(es / ei).toFixed(4)}\t\t${eg.toFixed(4)}`);
   87 S  console.log('\nlimites q->inf: exc_split -> 3/2, exc_inert -> 1/2, ratio -> 3, exc_generica -> 1');
   88 S  fs.writeFileSync(path.join(__dirname, 'ck_predicao_item2.json'), JSON.stringify(rel, null, 1));
```

### 39a3bd162b9d — legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s3_nulo.js

blob `39a3bd162b9dfa581cf57079a76fb64436bab56d` · 11472 B · 220 linhas · claims: C-010 (faixa 1), C-016 (faixa 2), C-107 (faixa 1)

```
    8 H   *             (o conjunto de |t| admissiveis vem de Cornacchia/enumeracao, nao
   11 H   *             aritmetica do pi primario / do caractere sextico chi_6 que C-106
   15 H   * METRICAS (identicas as de codigo/conjectura_ressonador.js):
   99 S      console.log(`\n── D=${c.disc}  n=${ps.length} primos (escala ${escala}), inertes ${nInert} (${(100 * nInert / ps.length).toFixed(2)}%) ──`);
  107 S      console.log(`  coerencia nulo/real (a_p real e candidato admissivel): ${coer}/${ps.length} ${coer === ps.length ? 'PASS' : 'FAIL'}`);
  119 S      console.log(`  ratio_real   = ${real.ratio.toFixed(4)}   (avgSplit=${real.avgSplit.toFixed(4)}  avgInert=${real.avgInert.toFixed(4)})`);
  120 S      console.log(`  ratio_null   = ${ratioAgg.media.toFixed(4)} +- ${ratioAgg.sigma.toFixed(4)}  [min ${ratioAgg.min.toFixed(4)}, max ${ratioAgg.max.toFixed(4)}]  (${NSEEDS} seeds)`);
  121 S      console.log(`  z = (real - <null>)/sigma_null = ${z.toFixed(3)}   -> ${Math.abs(z) <= 2 ? 'DENTRO de 2 sigma' : 'FORA de 2 sigma'}`);
  133 S      console.log(`  [item4] pseudo-real (seed ${seedPseudo}) ratio=${pseudo.ratio.toFixed(4)}; nulo fresco (seeds ${seedsB[0]}..${seedsB[seedsB.length - 1]}) = ${frescoAgg.media.toFixed(4)} +- ${frescoAgg.sigma.toFixed(4)} (sem ${frescoAgg.s [...]
  134 S      console.log(`  [item4] pseudo/<null> = ${(pseudo.ratio / frescoAgg.media).toFixed(4)}  (neutro = 1);  desvio = ${zPseudo.toFixed(2)} erros-padrao da MEDIA  |  ${zPseudoSig.toFixed(2)} sigmas de UMA realizacao (esperado ~1)`);
  135 S      console.log(`  [item4] ensembles disjuntos <A> vs <B>: ${ratioAgg.media.toFixed(4)} vs ${frescoAgg.media.toFixed(4)}  -> ${zEns.toFixed(2)} sigmas`);
  151 S      console.log('  q  (D/q)  exc_real   se_bin   exc_pred   z_pred   <exc_null>+-sig        z_null');
  153 S          console.log(`  ${String(r.q).padStart(2)}   ${r.legendre > 0 ? '+1' : '-1'}   ${r.excesso_real.toFixed(4)}   ${r.se_binomial.toFixed(4)}   ${r.excesso_predito.toFixed(4)}   ${r.z_pred.toFixed(2).padStart(6)}   ${r.null_media.toFixed [...]
  172 S      fs.writeFileSync(path.join(__dirname, `ck_nulo_D${Math.abs(c.disc)}_${escala}.json`),
  174 S      console.log(`  [ck] ck_nulo_D${Math.abs(c.disc)}_${escala}.json  (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
  177 S  fs.writeFileSync(path.join(__dirname, `ck_nulo_TODOS_${escala}.json`), JSON.stringify(RESULTADO, null, 1));
  179 S  console.log('\n=== RESUMO (escala ' + escala + ', ' + NSEEDS + ' seeds) ===');
  180 S  console.log('D\tratio_real\t<ratio_null>+-sig\t[min,max]\t\tz\tdentro2sig');
  187 S      console.log(`${d}\t${r.real.ratio.toFixed(4)}\t\t${a.media.toFixed(4)}+-${a.sigma.toFixed(4)}\t[${a.min.toFixed(4)},${a.max.toFixed(4)}]\t${r.null_item3.z_ratio.toFixed(2)}\t${ok ? 'SIM' : 'NAO'}`);
  189 S  console.log(`\ndiscriminantes com ratio_real dentro de <ratio_null> +- 2 sigma: ${dentro}/7`);
  192 S  console.log('\n=== ITEM 6 — tabela agregada (pool dos 7 D; media nao ponderada sobre os D de cada classe) ===');
  193 S  console.log('q\tclasse\t#D\texc_real\texc_predito\t<exc_null>+-sig\t\t[min,max]');
  215 S          console.log(`${q}\t${cls > 0 ? '+1' : '-1'}\t${row.nD}\t${row.exc_real.toFixed(4)}\t\t${pred.toFixed(4)}\t\t${row.null_media.toFixed(4)}+-${row.null_sigma.toFixed(4)}\t[${row.null_min.toFixed(4)},${row.null_max.toFixed(4)}]`);
  219 S  fs.writeFileSync(path.join(__dirname, `ck_nulo_TODOS_${escala}.json`), JSON.stringify(RESULTADO, null, 1));
```

### 15a831aecf7f — legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s4_generica.js

blob `15a831aecf7fd85b0fc98c9cb7c6d37fc12be67d` · 5177 B · 108 linhas · claims: C-014 (faixa 2)

```
   35 H      let S = null; try { S = require('../../../codigo/schoof.js'); } catch (e) { }
   40 H              const s = Number(S.schoof(BigInt(A), BigInt(B), BigInt(p)));
   42 HS             if (s === m) o++; else console.log(`   MISMATCH p=${p} schoof=${s} bsgs=${m}`);
   44 HS         console.log(`  BSGS vs Schoof(lab) em {1e4..1e6}: ${o}/${am.length} ${o === am.length ? 'PASS' : 'FAIL'}`);
```

### 27c5cf693bdf — legacy/labs/curvas_elipticas_schoof/pesquisa/lab/scratch/s5_manchete.js

blob `27c5cf693bdf72293111be003bbe3a5e08ea9e6b` · 2854 B · 54 linhas · claims: C-010 (faixa 1)

```
    4 H   * As DUAS manchetes de C-010 usam quantidades diferentes:
    5 H   *   (a) conjectura_ressonador.js : excesso = densidade(q|N_p) / (1/q);
   13 H   * saber qual estatistica o numero "1.80" nomeia. NAO e reproducao do 10^10.
   29 S  console.log(`curva y^2=x^3+7 (D=-3), p <= ${escala}: ${ps.length} primos em ${((Date.now() - t0) / 1000).toFixed(1)}s`);
   40 S  console.log('\nq  (-3/q)  [A] excesso=dens*q   [B] ratio_valuacao=sum v_q / (n/(q-1))   dens_bruta');
   47 S      console.log(`${String(q).padStart(2)}   ${leg > 0 ? '+1' : '-1'}     ${excA.toFixed(4)}              ${ratioB.toFixed(4)}                       ${(div[q] / ps.length).toFixed(5)}`);
   51 S  console.log(`\n[A] media excesso: split=${m(s.map(r => r.excesso_A)).toFixed(4)}  inert=${m(i.map(r => r.excesso_A)).toFixed(4)}  ratio=${(m(s.map(r => r.excesso_A)) / m(i.map(r => r.excesso_A))).toFixed(4)}`);
   52 S  console.log(`[B] media ratio_valuacao: split=${m(s.map(r => r.ratio_valuacao_B)).toFixed(4)}  inert=${m(i.map(r => r.ratio_valuacao_B)).toFixed(4)}`);
   53 S  fs.writeFileSync(path.join(__dirname, `ck_manchete_${escala}.json`), JSON.stringify({ escala, n: ps.length, linhas }, null, 1));
```

### a35891ec9c35 — legacy/labs/generalizacao_ruido_central/script_ruido_k_central.py

blob `a35891ec9c35a89d117789ceb62762804cff724d` · 1695 B · 61 linhas · claims: C-003 (faixa 2)

```
   39 H      # We want to estimate C_k where ln A_n_mean ~ C_k * sqrt(kn).
   48 H      # C_k is the slope of ln A_n vs sqrt(kn)
   51 H      plt.plot(x_smooth, ln_A_n_smooth, label=f'k={k}, C_k={slope:.4f}')
   52 HS     print(f"k={k}: Estimated C_k = {slope:.4f}")
```

### 6a9c33e62f2c — legacy/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/scratch/B009-alvo-convergido.js

blob `6a9c33e62f2c123d65c51c9dab34e7dde4f5860e` · 74591 B · 1235 linhas · claims: C-051 (faixa 1)

```
  509 S  function checkpoint() { fs.writeFileSync(CHECKPOINT, JSON.stringify(state, null, 2)); }
  591 S    console.log('\n=== ITEM 2 — RECONCILIACAO DE grauMin(TCG_n) (recontagem inteira exata) ===');
  593 S      console.log(`  n=${r.escala}: m=${r.m} densidade=${r.densidade.toFixed(6)} grauMedio=${r.grauMedio.toFixed(2)} grauMin=${r.grauMin} (inteiro ${r.inteiroDeGrauMinimo}) grauMax=${r.grauMax} cvGraus=${r.cvGraus.toFixed(6)} nUniversais=${r. [...]
  594 S      console.log(`         N-005 diz ${r.grauMin_N005} | N-006 diz ${r.grauMin_N006} | convencoes: A(1..n)=${r.convencoes.A_canonica_1aN} B(sem v1)=${r.convencoes.B_sem_vertice_1} C(sem universais)=${r.convencoes.C_sem_universais} D(0..n-1)= [...]
  595 S      console.log(`         universais = {${r.inteirosUniversais.join(',')}}`);
  597 S    console.log(`  >> NOTA CORRETA: ${rec.notaCorreta} (bate N-005 em 4/4 = ${bateN005}; bate N-006 em 4/4 = ${bateN006})`);
  598 S    console.log(`  >> convencoes que reproduzem N-005: [${convQueDaN005.join(', ') || 'nenhuma'}] | que reproduzem N-006: [${convQueDaN006.join(', ') || 'nenhuma'}]`);
  618 S      console.log(`  [GT1] K_${nv}: K3=${c.T}(esp ${e3}) K4=${c.K4}(esp ${e4}) K5=${c.K5}(esp ${e5})`);
  642 S      console.log(`  [GT3a] n=${n}: mIncidencia=${eInc.length} mTcg=${eTcg.length} mGcd=${eGcd.length} nPrimos=${base.np} incidencias=${base.inc.length} -> incidenciaReproduzTCG=${incidenciaReproduzTCG} (3o cruzamento=${terceiroCruzamentoOK}, [...]
  689 S      console.log(`  [GT3b${bloqueante ? '*' : ' '}] TCG ${n}: d3=${fmtn(r.delta3, 14)} (B004 ${fmtn(ref && ref.delta3, 14)}) d4=${fmtn(r.delta4, 14)} d5=${fmtn(r.delta5, 14)} N=(${r.N3},${r.N4},${r.N5}) -> ${ok3 && ok4 && ok5 ? 'BIT-EXATO' : [...]
  734 S    console.log(`\n[ESTIMATIVA ${rotulo} n=${n} alvo=${alvoRotulo}] |V|=${n} nPrimos=${base.np} incidencias=${base.inc.length} alvoSwapsBipartido=${alvoSwapsBipartido} m(realizacao 0)=${e0.length} W=${est.W} K3=${est.K3} K4=${est.K4} -> wordO [...]
  737 S      console.log(`  >> PULADA: ${motivo}`);
  804 S      if ((j + 1) % 5 === 0) console.log(`  ... ${j + 1}/${N_REALIZACOES} realizacoes (${((performance.now() - ts) / 1000).toFixed(1)}s)`);
  809 S      console.log(`  [GT4] ${rotulo} n=${n} alvo=${alvoRotulo}: margensPreservadas = FALSE -> CELULA PARADA`);
  813 S    console.log(`  [GT4] ${rotulo} n=${n} alvo=${alvoRotulo}: margensPreservadas = true nas ${N_REALIZACOES} realizacoes (omega POSICIONAL + multiplicidade POSICIONAL) -> PASSOU`);
  814 S    console.log(`        swapsAceitosBipartido(min)=${minSwapsAceitos} / alvoSwapsBipartido=${alvoSwapsBipartido}${minSwapsAceitos < alvoSwapsBipartido ? '  << AQUEM DO ALVO' : ''}`);
  819 S      console.log(`  [GT5] ${rotulo} n=${n} alvo=${alvoRotulo}: nUniversaisCasadoM = ${nUniversaisCasadoTodas} (${realizacoes.filter(x => x.nUniversaisCasado).length}/${N_REALIZACOES}; nUniversais(TCG)=${refTCG.nUniversais})`);
  820 S      console.log(`        radicalMaximoEnsemble = ${radicalMaximoEnsemble} (n=${n}, radicalMaximoTCG=${refTCG.radicalMaximoTCG}) -> viabilidadeNaoRestauradaM = ${viabilidadeNaoRestauradaM}`);
  821 S      console.log(`        trocasRejeitadasPorUniversais (total nas ${N_REALIZACOES}) = ${totalRejUniv} | por troca aceita = ${(totalRejUniv / (N_REALIZACOES * alvoSwapsBipartido)).toFixed(4)}`);
  823 S        console.log(`  >> GT5 FALHOU (nUniversaisCasadoM=${nUniversaisCasadoTodas}, viabilidadeNaoRestauradaM=${viabilidadeNaoRestauradaM}). Briefing: PARE O ITEM 2 E DIGA.`);
  829 S      console.log(`        produtoViavelOK = ${produtoViavelOKTodas} | trocasRejeitadasPorProduto (total nas ${N_REALIZACOES}) = ${totalRejProd} | radicalMaximoEnsemble = ${radicalMaximoEnsemble} (n=${n})`);
  936 S    console.log(`  PORTAO DE COMPARABILIDADE ${rotulo} n=${n} alvo=${alvoRotulo} (ANTES de qualquer leitura de delta):`);
  937 S    console.log(`    TCG_n     : m=${refTCG.m} rho=${refTCG.densidade.toFixed(4)} grauMedio=${refTCG.grauMedio.toFixed(2)} [${refTCG.grauMin},${refTCG.grauMax}] cvGraus=${refTCG.cvGraus.toFixed(6)} nUniversais=${refTCG.nUniversais} cvOmega=${ [...]
  938 S    console.log(`    ensemble  : m=${rec.mMedioEnsemble.toFixed(1)}+/-${rec.mStdEnsemble.toFixed(1)} rho=${rec.densidadeMediaEnsemble.toFixed(4)}+/-${rec.densidadeStdEnsemble.toFixed(4)} grauMedio=${rec.grauMedioEnsemble.toFixed(2)} [${rec.gr [...]
  939 S    console.log(`    desvio relativo de densidade = ${(desvioRelDensidade * 100).toFixed(2)} % (relativo, nao absoluto) -> comparacaoConfundidaComDensidade=${rec.comparacaoConfundidaComDensidade}`);
  940 S    console.log(`    DESLOCAMENTO: fracIncidenciasMudadas=${fmtn(rec.fracIncidenciasMudadas)}+/-${fmtn(rec.fracIncidenciasMudadasStd)} [${fmtn(rec.fracIncidenciasMudadasMin)},${fmtn(rec.fracIncidenciasMudadasMax)}] | nIncidenciasMudadas=${rec [...]
  943 S      console.log(`  [${rotulo} n=${n} ${alvoRotulo} k=${k}] <dTriagem>=${fmtn(f.medio)}+/-${fmtn(f.sd)} faixa=[${fmtn(f.min)},${fmtn(f.max)}] | delta_${k}(TCG)=${fmtn(refTCG[`deltaTcgReferencia_${k}`])} -> zTriagem_${k}=${fmtn(f.z, 3)} tcgDe [...]
  945 S    console.log(`  ${rt.toFixed(1)}s${rt > SCALE_CAP_SECONDS ? '  << ACIMA DO GATILHO DE 600s POR ESCALA' : ''}`);
  981 S        console.log(`  [GT2${bloqueante ? '*' : ' '}] ${ens} n=${n} 20x: vs B006 -> ${[3, 4, 5].map(k => oks[`reproduzB006_${ens}_delta${k}`] ? 'BIT-EXATO' : 'DIVERGE').join(' / ')} | vs B007 -> ${[3, 4, 5].map(k => oks[`reproduzB007_${ens}_d [...]
  984 S          console.log(`         k=${k}: medio repro=${fmtn(d.repro, 14)} B006=${fmtn(d.b006, 14)} B007=${fmtn(d.b007, 14)} | std repro=${fmtn(d.reproStd, 14)} B006=${fmtn(d.b006Std, 14)} | z repro=${fmtn(d.reproZ, 12)} B006=${fmtn(d.b006Z, 12 [...]
 1056 S        console.log(`  [CADEIA ${ens} n=${N_ALVO} ${rec.de}x -> ${rec.para}x] ` + [3, 4, 5].map(k => `k=${k}: driftDelta=${fmtn(rec[`driftDelta_${k}`])} (${fmtn(rec[`driftDeltaEmErrosPadrao_${k}`], 3)} e.p., |.|<1 = ${rec[`convergiu_${k}`]})` [...]
 1057 S        console.log(`        criterio em 3/3 de k = ${todosAbaixoDeUm}`);
 1072 S      console.log(`  >> ${ens}: ${entrada.declaracao}`);
 1090 S    console.log('=== B-009 :: portao de literatura do denominador + ALVO DE MISTURA CONVERGIDO do ensemble F (scratch) ===');
 1091 S    console.log(`node ${process.version}; teto de parede ${WALL_CAP_SECONDS}s (${WALL_CAP_SECONDS / 60} min); teto por escala ${WORDOPS_CAP.toExponential(0)} word ops / ${SCALE_CAP_SECONDS}s`);
 1092 S    console.log('Faixas autorizadas: TCG_n / B(n) com n in {30,40,50,60} (todas JA contaminadas) + ground truth K_10, K_12.');
 1093 S    console.log('Faixa limpa (INT/COMP n in {80,100,120}; TCG_n com n > 60) NAO e tocada por este script.');
 1094 S    console.log(`Cadeia de alvos pre-registrada: ${CADEIA.join('x -> ')}x, em n=${N_ALVO}, ensembles ${ENSEMBLES.join(' e ')} (R = ULTIMO da fila, cortavel).`);
 1095 S    console.log('Item 0 (literatura, custo zero) JA decidido antes deste script: NAO COBRE. Detalhe na nota N-008.\n');
 1100 H      hipoteseQueFalha: 'Assumptions 1.1(b) |beta_j - beta_k| <= C em conjunto com 1.1(e) ||delta||_inf = O(Lambda^{1/2} n^{1/2-sigma/2}); e, na unica rota explicita para verificar (e), a condicao (1.5) do Theorem 1.3: ||d - lambda*g||_inf =  [...]
 1108 S    console.log('\n--- GROUND TRUTH GT1 + GT3 (§30) — antes de qualquer numero novo ---');
 1112 S    console.log(`--- GT1+GT3: ${gt.status} (${elapsed().toFixed(1)}s) ---`);
 1116 S      console.log(`PARANDO: ${state.parouPor}`);
 1117 S      console.log(JSON.stringify(gt.items.flatMap(i => i.failures), null, 2));
 1122 S    console.log(`\n=== GT2 — GROUND TRUTH DE PARTIDA: celula F, n=${N_ALVO}, fatorAlvo=${SWAP_FACTOR} (R como reforco) ===`);
 1125 S    console.log('\n--- GT2: reproducao bit-exata do B-006 / B-007 ---');
 1130 S    console.log(`--- GT2: ${gt2.status} (${elapsed().toFixed(1)}s) ---`);
 1134 S      console.log(`PARANDO: ${state.parouPor}`);
 1135 S      console.log(JSON.stringify(gt2.failures, null, 2));
 1139 S    console.log(`  reforco R n=${N_ALVO} 20x reproduziu = ${rOk}${rOk ? '' : '  << a cadeia do R fica marcada como nao-verificada'}`);
 1142 S    console.log(`\n=== PRIMEIRO ELO DA CADEIA (${FATOR_LONGO}x, n=${N_ALVO}) — LIDO do B007-parcial.json, NAO recomputado ===`);
 1154 S      console.log(`  ${ens} n=${N_ALVO} ${FATOR_LONGO}x: ` + [3, 4, 5].map(k => `k=${k} <dT>=${fmtn(e[`deltaTriagemMedio_${k}`])} z=${fmtn(e[`zTriagem_${k}`], 3)} dentro=${e[`tcgDentroDaFaixa_${k}`]}`).join(' | '));
 1159 S    console.log(`\n=== ITENS 1 e 1b — ALVOS NOVOS ${ALVOS_NOVOS.join('x e ')}x, n=${N_ALVO}, k in {3,4,5} ===`);
 1164 S        console.log(`\n[CUSTO ${ens} n=${N_ALVO} ${fator}x] estimativa ${est === null ? 'n/d' : est.toFixed(1) + 's'} (dimensionamento linear nos 2 pontos do B-007, NAO e lei) | parede restante ${restante.toFixed(1)}s`);
 1167 S          console.log(`  >> PULADA: ${motivo}`);
 1176 S    console.log('\n=== ITEM 1 — CADEIA DE MISTURA E ALVO DE OPERACAO (criterio PRE-DECLARADO no B-009 §4) ===');
 1185 S    console.log('\n=== RESUMO ===');
 1186 S    console.log('-- referencia TCG_n (mesmo caminho de codigo, mesmo null) --');
 1188 S      console.log(`TCG n=${r.escala}\tm=${r.m}\trho=${r.densidade.toFixed(4)}\tnUniv=${r.nUniversais}\tradMax=${r.radicalMaximoTCG}\td3=${fmtn(r.deltaTcgReferencia_3)}\td4=${fmtn(r.deltaTcgReferencia_4)}\td5=${fmtn(r.deltaTcgReferencia_5)}`);
 1190 S    console.log('\n-- ITEM 1: DESLOCAMENTO (fracIncidenciasMudadas, comparacao posicional vs base.pres) --');
 1192 S      console.log(`${d.ensembleTriagem}\tn=${d.escala}\talvo=${d.alvo}(${d.alvoSwapsBipartido})\tfrac=${fmtn(d.fracIncidenciasMudadas)}+/-${fmtn(d.fracIncidenciasMudadasStd)}\t[${fmtn(d.fracIncidenciasMudadasMin)},${fmtn(d.fracIncidenciasMuda [...]
 1194 S    console.log('\n-- ITEM 1: CADEIA DE MISTURA, POR CELULA (LT-010: k=3,4,5 nunca agregados) --');
 1197 S        if (d.status !== 'OK') { console.log(`${d.ensembleTriagem} n=${d.escala} ${d.de}x->${d.para}x: INCOMPLETO`); continue; }
 1199 S          console.log(`${d.ensembleTriagem}\tn=${d.escala}\t${d.de}x->${d.para}x\tk=${k}\t<dT>ant=${fmtn(d[`deltaTriagemMedio_${k}_anterior`])}\t<dT>atual=${fmtn(d[`deltaTriagemMedio_${k}_atual`])}\tdriftDelta_${k}=${fmtn(d[`driftDelta_${k}`] [...]
 1201 S      console.log(`>> ${c.ensembleTriagem}: ${c.declaracao}`);
 1204 S    console.log('\n-- SENSIBILIDADE DECLARADA (LT-011): mediana e assimetria AO LADO da media, sem trocar o baseline --');
 1207 S        console.log(`${r.ensembleTriagem}\tn=${r.escala}\t${r.alvo}\tk=${k}\t<dT>(media, BASELINE)=${fmtn(r[`deltaTriagemMedio_${k}`])}\t<dT>(mediana, sensib.)=${fmtn(r[`deltaTriagemMedioMediana_${k}`])}\tassimetriaNull${k}=${fmtn(r[`assimetr [...]
 1209 S    console.log('\n-- ITEM 2: grauMin(TCG_n) reconciliado --');
 1212 S        console.log(`n=${r.escala}\tgrauMin=${r.grauMin} (inteiro ${r.inteiroDeGrauMinimo})\tgrauMax=${r.grauMax}\tcvGraus=${fmtn(r.cvGraus)}\tnUniversais=${r.nUniversais}\tdensidade=${fmtn(r.densidade)}\tN-005=${r.grauMin_N005}\tN-006=${r.gr [...]
 1213 S      console.log(`>> nota correta: ${state.item2_recontagemGrauMin.notaCorreta}`);
 1216 S    console.log('\n-- TODAS AS TRIAGENS, LADO A LADO NO MESMO CONJUNTO DE PONTOS --');
 1219 S        console.log(`${r.ensembleTriagem}\tn=${r.escala}\t${r.alvo}\tk=${k}\t<dT>=${fmtn(r[`deltaTriagemMedio_${k}`])}+/-${fmtn(r[`deltaTriagemStd_${k}`])}\t[${fmtn(r[`deltaTriagemMin_${k}`])},${fmtn(r[`deltaTriagemMax_${k}`])}]\tdTCG=${fmtn( [...]
 1222 S    console.log('\n-- PORTAO, LADO A LADO --');
 1224 S      console.log(`${r.ensembleTriagem}\tn=${r.escala}\t${r.alvo}\tm=${r.mMedioEnsemble.toFixed(1)}(TCG ${r.m})\trho=${r.densidadeMediaEnsemble.toFixed(4)}(TCG ${r.densidade.toFixed(4)})\tdesvioRelDens=${fmtn(r.desvioRelDensidade, 5)}\tcvGrau [...]
 1226 S    console.log(`\ncelulas puladas: ${state.puladas.length}`);
 1227 S    for (const p of state.puladas) console.log(`  ${p.familiaReal} n=${p.escala} alvo=${p.alvo}: ${p.motivo}`);
 1228 S    console.log(`\nparede total: ${state.wallSecondsTotal.toFixed(1)}s; parou por: ${state.parouPor}`);
 1229 S    console.log(`checkpoint: ${CHECKPOINT}`);
```

### cc18c9d2d07d — legacy/labs/informacao_crivo_gaps/codigo/validacao_representacao_primorial.js

blob `cc18c9d2d07d5518b716460ff2545a8152dccef4` · 9752 B · 210 linhas · claims: C-003 (faixa 2)

```
   15 H   * com 0 <= c_k <= p_{k+1} - 1   (sistema numerico primorial / base mista)
   42 H   * n - 1 = sum c_k * P_k#   =>   (n-1)/2 = c1 + c2*3 + c3*15 + ...
   43 H   * logo c_k sai por divisoes sucessivas pelos primos 3, 5, 7, 11, ...
   52 H      coefs.push(M % p);               // c_k, limitado a 0..p-1
```

### 6ec0f2495b7a — legacy/labs/informacao_crivo_gaps/pesquisa/lab/scratch/b002_hazard_runner.js

blob `6ec0f2495b7a9333e1e1bff594f835159e9cbd3e` · 21606 B · 575 linhas · claims: C-050 (faixa 2)

```
  423 H    const poissonAgg = makeAggregate();
  428 H      addAggregate(poissonAgg, ev);
  429 H      baseRows.push({ ...r, poisson: ev });
  431 H    const poisson = finishAggregate(poissonAgg);
  432 HS   console.log(`\n[WINDOW] id=${w.id} faixa=[${w.start},${w.end}) starts=${rows.length} poisson_ll=${fmt(poisson.logloss_bits)} poisson_mae=${fmt(poisson.median_gap_mae)}`);
```
(10 linhas com hit omitidas pelo teto da faixa 2)

### 68c3d925002d — legacy/labs/informacao_crivo_gaps/pesquisa/lab/scratch/b004_e7_prime_vs_p2.js

blob `68c3d925002dfd29ce04be74ccd0c352aa2d3806` · 28096 B · 704 linhas · claims: C-063 (faixa 2)

```
  689 H      'A positive result would be finite predictive association of a compressed residue function, not information beyond residues, a parity-barrier result, RH evidence, or a primality test.',
```

### b94ee30e0ab8 — legacy/labs/p007_lei_parabolica_r3/codigo/24_ruido_multinomial_k.py

blob `b94ee30e0ab854d467203be42d542067f20009ef` · 2366 B · 66 linhas · claims: C-003 (faixa 2)

```
   55 H              c_k = ck_vals[k]
   58 H              # No script k=2 nos deu ~1.21 com N=10000, logo vamos verificar apenas a razao C_k / C_2
   59 H              ratio = c_k / ck_vals[2]
   62 H              # C_k medido foi ~ C * (k-1) * sqrt(2/k). Vamos analisar o output empirico.
   63 HS             print(f"k={k}: C_k = {c_k:.4f} | Razão com C_2: {ratio:.4f} (Esperado correlacionado: {k-1})")
```

### 03e2bfb3071d — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py

blob `03e2bfb3071d07a3a5568bfba390244b8d48bc9b` · 24498 B · 563 linhas · claims: C-018 (faixa 2)

```
  144 H      RESULTS_PATH = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\exp16_wht5_results.json"
```

### ad8696c03e59 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5_extra.js

blob `ad8696c03e59b3f44e53f867384893b3209fcb96` · 12104 B · 303 linhas · claims: C-107 (faixa 2)

```
  138 H                      sigCount[partial | combinedXYZ[w] | (chiDiffBit[wOff + w] << 19)]--;
```

### 7780092876c5 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5.js

blob `7780092876c5895b8bd867e05d6f4bbffc763697` · 19709 B · 517 linhas · claims: C-107 (faixa 2)

```
  199 H                      sigCount[partial | combinedXYZ[w] | (chiDiffBit[wOff + w] << 19)]--;
```

### 97bed2a2cc36 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/find_2396.py

blob `97bed2a2cc36262b8b974d25f3a6bd88e00c91f9` · 558 B · 14 linhas · claims: C-018 (faixa 2)

```
    3 H  for root, dirs, files in os.walk(r'c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6'):
```

### 086ab4911135 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/get_modular_eigenvalues.py

blob `086ab491113567b8246ad05722ffcc9519b5fc26` · 2453 B · 35 linhas · claims: C-110 (faixa 1)

```
   22 H  aps_data_24 = [-2, 3, 2, -10, -10, 0, 0, 0, 0, 50, 38, 0, 0, 0, 0, -94, -10, 0, 0, 0, 50, -58, 134, 0, -190, -190, -10, 86, 0, 0, 230, -250, 0, 0, 290, -298, 0, 0, 0, -46, 230, 0, 0, 290, 194, -202, 0, 230, -346, 0, 0, 0, -382, 470, 0, 0, - [...]
   28 S  print("Loaded eigenvalues for:")
   29 S  print(f"  20.3.d.a: {len(map_20)} primes, max prime = {max(map_20.keys())}")
   30 S  print(f"  24.3.h.a: {len(map_24)} primes, max prime = {max(map_24.keys())}")
```

### 7a8c0722a1e5 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp1_small_orbits.py

blob `7a8c0722a1e5f4004a75f80a4deb7e99083857bd` · 18614 B · 480 linhas · claims: C-063 (faixa 2)

```
    3 H  (same curve equation as secp256k1, but over small primes).
```

### f1ba7cd5a963 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp10b_cf_dna.py

blob `f1ba7cd5a9637106108807d594ac2758dfdcd991` · 11459 B · 338 linhas · claims: C-003 (faixa 2)

```
  327 H      c_k = 2*Gy / (Gx - x_{{k+1}})
  329 H    E: lambda_{{k+1}} = c_k - lambda_k
  330 H    Portanto: lambda_{{k+2}} = c_{{k+1}} - lambda_{{k+1}} = c_{{k+1}} - c_k + lambda_k
  331 H    E: lambda_{{k+3}} = c_{{k+2}} - c_{{k+1}} + c_k - lambda_k
  336 H    Isso eh uma SERIE TELESCOPICA sobre os c_k.
```

### f9c9e298ee29 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp11_telescopic.py

blob `f9c9e298ee2989d21bad5020893c27a0e8bf9d0d` · 14111 B · 417 linhas · claims: C-003 (faixa 2)

```
    5 H    lambda_{k+1} = c_k - lambda_k
    6 H    onde c_k = 2*Gy / (Gx - x_{k+1}) = lambda_k + lambda_{k+1}
   40 HS print("EXP 11: SERIE TELESCOPICA DOS TERMOS DE CORRECAO c_k")
   52 H  # PART 1: Compute c_k sequence and verify telescopic identity
   54 HS print("\n[1] SEQUENCIA c_k E VERIFICACAO TELESCOPICA")
```
(46 linhas com hit omitidas pelo teto da faixa 2)

### d14924af69b8 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp11b_system.py

blob `d14924af69b81dab4286e6b85c9384bf3a951f73` · 13561 B · 420 linhas · claims: C-003 (faixa 2), C-063 (faixa 1)

```
    5 H    1. lambda_{k+1} = c_k - lambda_k  (CONFIRMADO para k=2..200)
    6 H    2. c_k = lambda_k + lambda_{k+1} = 2*Gy / (Gx - x_{k+1})
    8 H    4. c_k mod q nao tem periodo curto
    9 H    5. Produto PROD(c_k) != (2Gy)^n/PROD(Gx-x_j) - precisa corrigir offset
   53 S  print("=" * 70)
   54 S  print("EXP 11B: SISTEMA DINAMICO E ELIMINACAO DE VARIAVEIS")
   55 S  print("=" * 70)
   88 S  print(f"\n[0] CURVA PEQUENA: p={p}, G={G}, n={n_group}")
   89 S  print("-" * 50)
  136 S  print(f"  Valid steps: {len(valid)}/{len(all_lam)}")
  137 S  print(f"  lambda: {[l for _, l, _ in valid[:30]]}")
  138 S  print(f"  c:      {[c for _, _, c in valid[:30]]}")
  141 S  print(f"\n\n[1] x_k COMO SOMA ALTERNADA DE lambda^2")
  142 S  print("-" * 50)
  143 S  print(f"  x_{{k+1}} = lambda_k^2 - x_k - Gx")
  144 S  print(f"  x_{{k+1}} + x_k = lambda_k^2 - Gx")
  145 S  print(f"  Therefore: x_n = lambda_{{n-1}}^2 - lambda_{{n-2}}^2 + lambda_{{n-3}}^2 - ...")
  146 S  print(f"                   + (-1)^{{n-1}}*x_0 + sum of Gx terms\n")
  149 S  print(f"  Verification: x_{{k+1}} + x_k = lambda_k^2 - Gx (mod p)?")
  154 S      print(f"    k={i}: {lhs == rhs} (lhs={lhs}, rhs={rhs})")
  163 S  print(f"\n  Deriving: x_n as alternating sum of lambda_i^2")
  191 S          print(f"    n={n_test:3d}: {'OK' if ok else 'FAIL'}")
  194 S  print(f"\n\n[2] SISTEMA COMPLETO EM TERMOS DE L_i^2")
  195 S  print("-" * 50)
  196 S  print(f"""
  207 H  # ====== Now on secp256k1 ======
  208 HS print(f"\n\n[3] SECP256K1: SISTEMA DINAMICO")
  209 S  print("-" * 50)
  242 S  print(f"  Verifying x_n = SUM (-1)^i * L_i^2 + correction:")
  256 S      print(f"    n={n_test:3d}: {'OK' if ok else 'FAIL'}")
  259 S  print(f"\n\n[4] A QUESTAO CENTRAL: SUM L_i^2 PODE SER COMPUTADA?")
  260 S  print("-" * 50)
  269 H  # L_{k+1} = -L_k + c_k
  270 H  # L_{k+1}^2 = L_k^2 - 2*L_k*c_k + c_k^2
  272 H  # So: L_{k+1}^2 - L_k^2 = -2*L_k*c_k + c_k^2 = c_k*(c_k - 2*L_k)
  273 H  # But c_k = L_k + L_{k+1}, so c_k - 2*L_k = L_{k+1} - L_k
  289 S  print(f"""
  301 S  print(f"  Verificando L_k^2 = x_{{k+1}} + x_k + Gx:")
  305 S      print(f"    k={k}: {'OK' if lhs == rhs else 'FAIL'}")
  308 S  print(f"\n\n[5] ELIMINACAO TOTAL: O SISTEMA EM UMA EQUACAO")
  309 S  print("-" * 50)
  346 S  print(f"  Gx - x_{{k+1}} = 2Gx + x_k - L_k^2:")
  350 S      print(f"    k={k}: {'OK' if lhs == rhs else 'FAIL'}")
  352 H  # So the denominator of c_k is:
  358 H  # c_k = 2Gy / (2Gx + x_k - L_k^2)
  359 H  # And L_{k+1} = -L_k + c_k
  360 H  # So c_k = L_k + L_{k+1}
  361 H  # And a_{k+1} = L_{k+1}^2 = (c_k - L_k)^2 = c_k^2 - 2*c_k*L_k + L_k^2
  362 H  #             = c_k^2 - 2*c_k*L_k + a_k
  364 H  # a_{k+1} - a_k = c_k^2 - 2*c_k*L_k = c_k*(c_k - 2*L_k)
  366 S  print(f"\n  RESUMO DO SISTEMA DINAMICO:")
  367 S  print(f"""
  368 H    Variaveis: L_k (lambda), a_k = L_k^2, x_k, c_k
  372 H      c_k = L_k + L_{{k+1}}                      ... (2)  
  373 H      L_{{k+1}} = c_k - L_k                      ... (3)
  374 H      c_k = 2Gy / (Gx - x_{{k+1}})               ... (4)
  375 H      a_{{k+1}} = c_k^2 - 2*c_k*L_k + a_k        ... (5)
  382 H      a_{{k+1}} - a_k = c_k * (c_k - 2*L_k) = c_k * (L_{{k+1}} - L_k)
  384 H    Como c_k - 2L_k = L_{{k+1}} - L_k (a "velocidade" de lambda):
  385 H      Delta(a_k) = c_k * Delta(L_k) onde Delta eh o operador diferenca
  391 HS print(f"  Verificando a_{{k+1}} = c_k^2 - 2*c_k*L_k + a_k:")
  396 S      print(f"    k={k}: {'OK' if a_k1 == pred else 'FAIL'}")
  398 S  print(f"\n{'='*70}")
  399 S  print("CONCLUSOES")
  400 S  print(f"{'='*70}")
  401 S  print(f"""
  402 H  IDENTIDADES VERIFICADAS NO SECP256K1:
  404 H    1. lambda_{{k+1}} = -lambda_k + c_k           (recorrencia linear em L)
  405 H    2. c_k = 2Gy/(Gx - x_{{k+1}})                (termo de correcao)
  408 H    5. a_{{k+1}} - a_k = c_k * (L_{{k+1}} - L_k)  (equacao de Abel discreta)
  414 H    A barreira: c depende de L^2 - x (nao-linear).
```

### 879955a8ae1f — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp12_formal_group.py

blob `879955a8ae1fbada47ab62c2f76497bde6ada76c` · 13234 B · 401 linhas · claims: C-063 (faixa 2)

```
  153 H  # PART 4: The formal group on secp256k1
  155 HS print(f"\n\n[4] SECP256K1: PARAMETRO t = -x/y")
  246 H  # secp256k1
  247 HS print(f"\n  secp256k1:")
  282 H  # On secp256k1
```

### 76c941c254f2 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp13_padic.py

blob `76c941c254f2eaec0241078cfd23f24ce4d94d7b` · 15646 B · 443 linhas · claims: C-003 (faixa 2), C-063 (faixa 1), C-066 (faixa 2)

```
   17 H  PARA SECP256K1: n != p, entao Smart NAO se aplica diretamente.
   69 S  print("=" * 70)
   70 S  print("EXP 13: LEVANTAMENTO P-ADICO")
   71 S  print("=" * 70)
   76 S  print(f"\n[1] CONSTRUINDO UMA CURVA ANOMALA")
   77 S  print("-" * 50)
  109 S              print(f"  FOUND: y^2 = x^3 + {b_test} mod {p_test}, #E = {n_test} = p (ANOMALOUS!)")
  118 S      print("  No small anomalous curve found, using larger search...")
  128 S                  print(f"  FOUND: y^2 = x^3 + {b_test} mod {p_test}, #E = {n_test}")
  136 S      print("  Using fallback: searching y^2 = x^3 + ax + b")
  144 S                      print(f"  FOUND: y^2 = x^3 + {a_test}x + {b_test} mod {p_test}")
  158 S      print(f"\n\n[2] ATAQUE DE SMART")
  159 S      print("-" * 50)
  160 S      print(f"  Curve: y^2 = x^3 + {b_anom} mod {p_anom}")
  161 S      print(f"  #E = {p_anom} (anomalous)")
  180 S      print(f"  Generator G = {G_anom}")
  186 S      print(f"  Secret k = {k_secret}")
  187 S      print(f"  Q = k*G = {Q_target}")
  190 S      print(f"\n  --- HENSEL LIFTING ---")
  231 S      print(f"  G~ = {G_lifted} (mod {p2})")
  232 S      print(f"  Q~ = {Q_lifted} (mod {p2})")
  239 S          print(f"  {label} on curve mod p^2: {lhs == rhs}")
  242 S      print(f"\n  --- COMPUTING p*G~ AND p*Q~ mod p^2 ---")
  247 S      print(f"  p*G~ = {pG}")
  248 S      print(f"  p*Q~ = {pQ}")
  253 S          print(f"  p*G~ mod p = ({pG[0] % p_anom}, {pG[1] % p_anom})")
  265 S              print(f"  log_formal(p*G~) = {log_G} = {log_G} mod p^2")
  266 S              print(f"  log_formal(p*G~) / p = {log_G // p_anom} (should be in Z/pZ)")
  270 S              print(f"  p*G~ has y=0 mod p^2, using x-based log")
  273 S          print(f"  p*G~ = O (point at infinity)")
  278 S          print(f"\n  log_formal(p*Q~) = {log_Q}")
  279 S          print(f"  log_formal(p*Q~) / p = {log_Q // p_anom}")
  286 S          print(f"\n  --- RECOVERING k ---")
  287 S          print(f"  phi(G) = {phi_G}")
  288 S          print(f"  phi(Q) = {phi_Q}")
  291 S          print(f"  k = phi(Q) / phi(G) mod p = {k_recovered}")
  292 S          print(f"  k_secret = {k_secret}")
  293 S          print(f"  MATCH: {k_recovered == k_secret}")
  297 S              print(f"  (trying p - k_recovered = {p_anom - k_recovered})")
  298 S              print(f"  MATCH: {p_anom - k_recovered == k_secret}")
  300 S          print(f"  Cannot recover k: phi_G={phi_G}, phi_Q={phi_Q}")
  303 H  # PART 3: Apply to secp256k1 (non-anomalous)
  305 HS print(f"\n\n[3] SECP256K1: LEVANTAMENTO (NAO-ANOMALO)")
  306 S  print("-" * 50)
  312 S  print(f"  p     = 0x{p:064X}")
  313 S  print(f"  n     = 0x{n:064X}")
  314 S  print(f"  p - n = {p - n}")
  315 S  print(f"  trace = p + 1 - n = {t_frob}")
  316 S  print(f"  trace bits: {t_frob.bit_length()}")
  318 S  print(f"\n  Para Smart funcionar: trace = 1 (anomalo)")
  319 HS print(f"  secp256k1 trace = {t_frob} ({t_frob.bit_length()} bits)")
  320 S  print(f"  NAO eh anomalo! trace >> 1")
  323 S  print(f"\n  Consequencia:")
  324 S  print(f"  - p*P~ mod p^2: P~ tem ordem n, nao p")  
  325 S  print(f"  - p*P~ = (p - n + 1)*P~ + (n-1)*P~ = t_frob * P~ + (n-1)*P~")
  326 S  print(f"  - Como (n-1)*P~ = -P~, temos p*P~ = t_frob * P~ - P~")
  327 S  print(f"  - Isso NAO cai no kernel de reducao (nao eh O mod p)")
  330 S  print(f"\n  Verificando em curva pequena nao-anomala:")
  335 S  print(f"  y^2 = x^3 + 7 mod {p_small}: #E = {n_small}, trace = {t_small}")
  352 S      print(f"  Generator: {G_sm}")
  357 S      print(f"  G~ = {G_sm_lift}")
  361 S      print(f"  p*G~ mod p^2 = {pG_sm}")
  364 S          print(f"  p*G~ mod p = ({pG_sm[0] % p_small}, {pG_sm[1] % p_small})")
  369 S          print(f"  trace*G mod p = {trace_G}")
  371 S          print(f"  p*G~ = O (unexpected for non-anomalous!)")
  374 H  # PART 4: What WOULD work for secp256k1?
  376 HS print(f"\n\n[4] O QUE FUNCIONARIA PARA SECP256K1?")
  377 S  print("-" * 50)
  378 S  print(f"""
  380 H    secp256k1 tem: #E(F_p) = n != p, trace = {t_frob}
  395 H    3. LEVANTAMENTO DE KANGAROO:
  397 H       no algoritmo de Kangaroo. Potencial: reduzir constante,
  401 H       Delta(a_k) = c_k * Delta(L_k)
  412 S  print(f"\n[5] MAPA MATEMATICO: ONDE ESTAMOS")
  413 S  print("-" * 50)
  414 S  print(f"""
  417 H    ALGEBRA (verificado no secp256k1):
  422 H      * Delta(a_k) = c_k * Delta(L_k)  [Abel discreto]
  430 H      * secp256k1: trace = {t_frob} >> 1, NAO anomalo
  432 H    BARREIRAS CONFIRMADAS:
  434 H      * c_k sem periodicidade mod primos pequenos
```

### ee3d6c36d3e4 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp14_abel_Qp.py

blob `ee3d6c36d3e4bf277977ccdf22d514d1f33523ca` · 10650 B · 343 linhas · claims: C-003 (faixa 2), C-063 (faixa 2)

```
  124 H  # Compute c_k and verify recurrence
  133 HS print(f"  lambda_{{k+1}} = -lambda_k + c_k (over Q):")
  340 H    quando a curva nao eh anomala. A barreira eh a PERDA DE INFORMACAO
```

### d0ac5af8cfa9 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp15_five_directions.py

blob `d0ac5af8cfa9ecf400c8fab45936b9af2858a2e2` · 25319 B · 711 linhas · claims: C-003 (faixa 2), C-063 (faixa 2), C-066 (faixa 2)

```
    7 H  2. PROD(c_k) e polinomios de divisao
   10 H  5. Integral discreta de Abel: SUM c_k = SUM Delta(a)/Delta(L)
   88 H  # We know: c_k = L_k + L_{k+1}
   93 H  # L_{k+1} = c_k - L_k
   94 H  # So L_k * L_{k+1} = L_k * (c_k - L_k) = c_k * L_k - L_k^2
```
(66 linhas com hit omitidas pelo teto da faixa 2)

### ed746c5159b1 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp16_mod3_deep.py

blob `ed746c5159b12fb39da308fa69ee67813ee50147` · 21019 B · 606 linhas · claims: C-063 (faixa 2), C-066 (faixa 2)

```
   78 H  # PART 1: Confirm the bias with 2000 points on secp256k1
   80 HS print(f"\n[1] VIES MOD 3 — 2000 PONTOS NO SECP256K1")
  214 H    Para secp256k1: p = 2^256 - 2^32 - 977
  242 H      # For secp256k1, lambda is known:
  244 HS     print(f"\n  GLV lambda = 0x{lam_endo:064X}")
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### e20a82dab309 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp16b_definitive.py

blob `e20a82dab3099fcadfbacac20be7fc70312dc764` · 10150 B · 292 linhas · claims: C-066 (faixa 2)

```
  146 H  # 5. GLV ENDOMORPHISM verification
  149 HS print(f"ENDOMORFISMO GLV")
```

### 785935fb7765 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp17_wronskian_product.py

blob `785935fb7765854f116d22ba1e09cb331259fb9e` · 19309 B · 534 linhas · claims: C-003 (faixa 2), C-021 (faixa 2), C-063 (faixa 1)

```
    4 H  DIRECAO A: O WRONSKIAN (curvatura discreta)
    5 H    det_k = L_k * L_{k+2} - L_{k+1}^2 = L_k * c_{k+1} - c_k * L_{k+1}
    8 H    = "curvatura" da sequencia lambda. Se telescopar, temos um invariante.
   10 H  DIRECAO B: PRODUTO DOS c_k
   11 H    PROD c_k = (2Gy)^n / PROD(Gx - x_j)
   51 S  print("=" * 70)
   52 S  print("EXP 17: WRONSKIAN E PRODUTO")
   53 S  print("=" * 70)
   83 S  print(f"\n{'='*70}")
   84 S  print("PARTE A: O WRONSKIAN det_k = L_k*L_{{k+2}} - L_{{k+1}}^2")
   85 S  print(f"{'='*70}")
   88 H  # Also = L_k*c_{k+1} - c_k*L_{k+1}
   95 HS print(f"\n[A1] Verificacao: det_k = L_k*c_{{k+1}} - c_k*L_{{k+1}}")
   98 S      print(f"  k={k}: match={wrons[k] == alt}")
  101 S  print(f"\n[A2] PADRAO NO WRONSKIAN")
  102 S  print("-" * 50)
  105 S  print(f"  Ratio det_{{k+1}} / det_k:")
  109 S          print(f"    k={k}: ratio = 0x{ratio:08X}... ({ratio.bit_length()}b)")
  114 S  print(f"\n  PROD det_k (cumulative):")
  119 S          print(f"    k=0..{k}: 0x{prod_w:08X}... ({prod_w.bit_length()}b)")
  122 H  # det_k = L_k*c_{k+1} - c_k*L_{k+1}
  132 S  print(f"\n[A3] WRONSKIAN COMO RAZAO CRUZADA")
  133 S  print("-" * 50)
  148 S      print(f"  k={k}: cross-ratio form? {lhs == rhs}")
  159 H  # And: det_k = S_k*c_{k+1}/(Gy+y_k) - c_k*S_{k+1}/(Gy+y_{k+1})
  162 S  print(f"\n[A4] WRONSKIAN EM TERMOS DE S_k = Gx^2 + Gx*x + x^2")
  163 S  print("-" * 50)
  169 S      print(f"  k={k}: L_k == S_k/(Gy+y_k)? {lams[k] == pred_L}")
  172 S  print(f"\n  det_k * (Gy+y_k)(Gy+y_{{k+1}}):")
  177 H      # This should = S_k * c_{k+1} * (Gy+y_{k+1}) - c_k * S_{k+1} * (Gy+y_k)
  191 S          print(f"  k={k}: cleared = 0x{cleared:08X}... ({cleared.bit_length()}b)")
  192 S          print(f"         alt form? {cleared == alt}")
  195 H  # PART B: PRODUTO DOS c_k E POLINOMIOS DE DIVISAO
  197 S  print(f"\n\n{'='*70}")
  198 HS print("PARTE B: PROD c_k E POLINOMIOS DE DIVISAO")
  199 S  print(f"{'='*70}")
  201 H  # PROD_{k=0}^{m-1} c_k = (2Gy)^m / PROD_{k=0}^{m-1} (Gx - x_{k+1})
  206 S  print(f"\n[B1] CURVA PEQUENA: PROD(Gx - x(j*G))")
  207 S  print("-" * 50)
  226 S  print(f"  p={p_s}, n={n_s}, G={G_s}")
  261 S  print(f"\n  PROD(Gx-x(j*G)) for j=2..m:")
  263 S      print(f"    j=2..{j:2d}: prod = {prod:3d}")
  267 S  print(f"\n  Product = 0 at j = {zeros}")
  268 S  print(f"  (Expected: when x(j*G) = Gx, i.e., j = n-1 = {n_s-1})")
  317 S  print(f"\n[B2] POLINOMIOS DE DIVISAO psi_m(G)")
  318 S  print("-" * 50)
  320 S      print(f"  psi_{m:2d}(G) = {psi[m]:5d}")
  325 S      print(f"\n  psi_{n_s}(G) = {psi[n_s]} (should be 0)")
  333 S  print(f"\n[B3] Gx - x(m*G) = psi_{{m-1}}*psi_{{m+1}}/psi_m^2")
  334 S  print("-" * 50)
  341 S          print(f"  m={m:2d}: Gx-x(mG)={diff_actual:3d}, psi formula={diff_psi:3d}, match={diff_actual == diff_psi}")
  377 S  print(f"\n\n[B4] *** TELESCOPING ***")
  378 S  print(f"PROD(Gx-x(j*G)) for j=2..M = psi_1 * psi_{{M+1}} / (psi_2 * psi_M)")
  379 S  print("-" * 50)
  394 S          print(f"  M={M:2d}: actual={actual:5d}, telescoped={telescoped:5d}, MATCH={match}")
  399 S  print(f"\n\n{'='*70}")
  400 S  print("PARTE C: IMPLICACOES DO TELESCOPING")
  401 S  print(f"{'='*70}")
  403 S  print(f"""
  407 H    PROD_{{k=0}}^{{M-2}} c_k = (2Gy)^{{M-1}} / PROD(Gx-x(j*G)) para j=3..M
  414 H    Portanto: PROD c_k eh computavel em O(log k) passos!
  416 H    MAS: PROD c_k = produto, nao soma.
  417 H    Para o ECDLP, precisamos de SUM c_k (que aparece na serie telescopica).
  419 H    log(PROD c_k) = SUM log(c_k) — mas "log" em F_p nao existe
  423 H  # Verify on secp256k1 with KNOWN psi values
  424 HS print(f"\n[C1] VERIFICACAO NO SECP256K1")
  425 S  print("-" * 50)
  427 H  # For secp256k1, compute psi_m(G) using the recurrence
  445 HS print(f"  Verifying psi formula on secp256k1:")
  452 S          print(f"    m={m:2d}: {match}")
  454 H  # Verify telescoping product on secp256k1
  455 HS print(f"\n  Verifying telescoping on secp256k1:")
  466 S          print(f"    M={M:2d}: MATCH={match}")
  471 S  print(f"\n\n{'='*70}")
  472 S  print("PARTE D: O QUE COMPUTAMOS EM O(log k)?")
  473 S  print(f"{'='*70}")
  475 S  print(f"""
  493 H    A BARREIRA: temos PROD mas precisamos de SUM.
  505 HS print(f"\n[D1] PROD c_k em termos de psi (secp256k1)")
  506 S  print("-" * 50)
  509 H      # PROD c_k for k=0..M-1
  515 H      # Actually the indexing is: c_k = 2Gy/(Gx - x_{k+1}) where x_{k+1} = x((k+3)G)
  516 H      # So PROD c_k for k=0..M-1 = (2Gy)^M / PROD(Gx - x((k+3)G)) for k=0..M-1
  529 S          print(f"  M={M:2d}: PROD c == (2Gy)^M / prod_diff? {prod_c == prod_c_formula}")
  531 S  print(f"\n{'='*70}")
  532 S  print("CONCLUSAO DO EXP 17")
  533 S  print(f"{'='*70}")
```

### 2c37672ebcc4 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp17b_telescoping_verify.py

blob `2c37672ebcc428592a1ef63546430e76721ad58c` · 10536 B · 314 linhas · claims: C-003 (faixa 2), C-063 (faixa 2)

```
  140 H  # ===== SECP256K1 =====
  142 HS print(f"SECP256K1 VERIFICACAO")
  154 H  # Verify psi identity on secp256k1
  168 H  # Verify telescoping on secp256k1
  169 HS print(f"\n  Verify TELESCOPING on secp256k1:")
```
(16 linhas com hit omitidas pelo teto da faixa 2)

### 5e2d0e71e77f — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp18_sum_closed_form.py

blob `5e2d0e71e77fef04a1b8539cd746caefaa3493ca` · 18221 B · 500 linhas · claims: C-003 (faixa 2), C-063 (faixa 2)

```
    8 H  entao SUM c_k eh computavel em O(log k) e o ECDLP pode ter atalho.
   14 H  4. Se encontrar, verificar no secp256k1
  237 H  # This is our PROD c_k identity!
```

### 143bd710121c — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp18b_final_analysis.py

blob `143bd710121cb9026caa1e294f5cb03c9f893b65` · 11221 B · 342 linhas · claims: C-063 (faixa 2)

```
  335 H      A barreira eh ESTRUTURAL: o telescoping funciona para PRODUTOS
```

### f82e35ccad4d — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp19_alternative_paths.py

blob `f82e35ccad4d194a7b3ce9919d89380349788e60` · 18880 B · 507 linhas · claims: C-063 (faixa 2)

```
  351 H  # λ mod 3 = 2 (on secp256k1), so:
```

### a95d62b123ce — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp3_division_polys.py

blob `a95d62b123ce417891b9746cb4aac48ea9d5a87d` · 36154 B · 1062 linhas · claims: C-014 (faixa 2), C-063 (faixa 2)

```
   27 H    - Connection to ℓ-torsion and Schoof's algorithm
 1040 H     - This is the basis of Schoof's algorithm
 1049 H     - The rational function φ_k/ψ_k² has degree k², so for secp256k1 this is
```

### 2fc57d1e8d91 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp6_inversion_semaev.py

blob `2fc57d1e8d913eeee599b362690982e4c8f23393` · 10857 B · 343 linhas · claims: C-063 (faixa 1)

```
    8 H  4. Can we exploit the SPECIFIC structure of secp256k1?
   50 S  print("=" * 70)
   51 S  print("EXPERIMENT 6: Inverting D and Semaev Connection")
   52 S  print("=" * 70)
   57 S  print("\n[1] D AS A BIJECTION ON CURVE X-VALUES")
   58 S  print("-" * 50)
   78 S  print(f"  p={p}, curve x-values: {len(x_on_curve)}")
   79 S  print(f"  D defined on: {len(D_map)} x-values")
   80 S  print(f"  D range: {len(set(D_values))} distinct values")
   81 S  print(f"  D is injective: {len(D_values) == len(set(D_values))}")
   85 S  print(f"  D range subset of curve x-values: {D_range.issubset(x_on_curve)}")
   86 S  print(f"  D is a BIJECTION on curve x-values: {D_range == set(D_map.keys())}")
   91 S  print(f"\n\n[2] INVERTING D: Solve x^4 - 4t*x^3 - 56x - 28t = 0")
   92 S  print("-" * 50)
   93 S  print("""
  114 S      print(f"  D^-1({t}): total roots={len(roots)}, on curve={len(curve_roots)}, values={[x for x,_ in roots]}")
  119 S  print(f"\n\n[3] PURE DOUBLING CHAIN: x(2^m * G)")
  120 S  print("-" * 50)
  122 S  print(f"  m | x(2^m * G) | D^m(Gx)")
  128 S          print(f"  {m:2d} | INFINITY | -")
  137 S          print(f"  {m:2d} | {P[0]:3d} | D formula FAILED (den=0)")
  141 S          print(f"  {m:2d} | {P[0]:3d} | {x_via_D:3d} {'OK' if match else 'MISMATCH!'}")
  146 S  print(f"\n\n[4] CYCLE STRUCTURE OF D")
  147 S  print("-" * 50)
  148 S  print(f"  D is a bijection, so it decomposes into disjoint cycles.")
  164 S  print(f"  Number of cycles: {len(cycles)}")
  166 S      print(f"    Cycle {i+1}: length {len(c)}, elements={c[:10]}{'...' if len(c)>10 else ''}")
  168 S  print(f"\n  INTERPRETATION:")
  169 S  print(f"  D has order = lcm of cycle lengths")
  176 S  print(f"  Cycle lengths: {cycle_lengths}")
  177 S  print(f"  Order of D: {order_D}")
  178 S  print(f"  Group order n: {n}")
  179 S  print(f"  Order of 2 mod n: ", end="")
  186 S      if k_test > n: print("NOT FOUND"); break
  188 S      print(f"{k_test}")
  190 S  print(f"""
  201 S  print(f"\n[5] CONNECTION TO SEMAEV SUMMATION POLYNOMIALS")
  202 S  print("-" * 50)
  203 S  print("""
  243 S  print(f"  S_3(x_k, Gx, x_{{k+1}}) = 0 verified: {S3_verified}/{S3_total}")
  246 H  # PART 6: THE GENERAL PICTURE FOR secp256k1
  248 HS print(f"\n\n[6] SECP256K1 SPECIFIC STRUCTURE")
  249 S  print("-" * 50)
  254 S  print(f"  p = 2^256 - 2^32 - 977")
  255 S  print(f"  p mod 4 = {p256 % 4}")
  256 S  print(f"  p mod 3 = {p256 % 3}")
  257 S  print(f"  n (group order) = 0x{n256:064X}")
  258 S  print(f"  n is prime: checking...")
  262 S  print(f"  n passes Fermat test: {is_prime}")
  267 S  print(f"\n  n - 1 = {n256 - 1}")
  268 S  print(f"  n - 1 mod 2 = {(n256-1) % 2}")
  269 S  print(f"  n - 1 mod 4 = {(n256-1) % 4}")
  274 S  print(f"  Legendre(2, n) = {1 if leg_2 == 1 else -1}")
  275 S  print(f"  (This tells us if 2 is a QR mod n)")
  277 H  # The D map for secp256k1: D(x) = (x^4 - 56x)/(4x^3 + 28)
  280 S  print(f"\n  D(x) = (x^4 - 56x)/(4x^3 + 28) mod p")
  281 S  print(f"  Degree 4 rational function, bijection on curve x-values")
  282 S  print(f"  Cycle length of Gx under D = order of 2 mod n (divided by /2 for x-symmetry)")
  284 S  print(f"\n  The pure doubling chain:")
  288 H  # Compute D(Gx) on secp256k1
  293 S  print(f"  D(Gx) = x(2G) = 0x{D_Gx:064X}")
  299 S  print(f"  x(2G) actual  = 0x{x2G:064X}")
  300 S  print(f"  Match: {D_Gx == x2G}")
  302 S  print(f"\n\n{'='*70}")
  303 S  print("SYNTHESIS: What We've Learned")
  304 S  print(f"{'='*70}")
  305 S  print("""
  315 H  2. BARRIERS CONFIRMED:
```

### f4235c66ff04 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp7_secp256k1_structure.py

blob `f4235c66ff04393e56f271c05e22e25d146417c1` · 8016 B · 238 linhas · claims: C-063 (faixa 2)

```
    4 H  The secp256k1 prime has a VERY specific form:
   17 H  - What is ord(2, n) for secp256k1?
  138 H  # PART 4: The D-cycle structure on secp256k1
  140 HS print(f"\n\n[4] D-CYCLE STRUCTURE ON SECP256K1")
  173 H  # PART 5: The D-chain on secp256k1 — first few values
```
(1 linhas com hit omitidas pelo teto da faixa 2)

### 5d0b5098885c — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp8_primorial_wheel.py

blob `5d0b5098885cbbc4161f12c457f0ac7490503d5b` · 13152 B · 395 linhas · claims: C-063 (faixa 2)

```
   99 H  # For secp256k1: Gx mod q and Gy mod q
  177 HS print(f"\n\n[3] PRIMORIAL DECOMPOSITION OF SECP256K1 ORBIT")
```

### 687f29e63b43 — legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp9_smoothness_index.py

blob `687f29e63b438feb6ebbe74530263683981b8696` · 10007 B · 311 linhas · claims: C-063 (faixa 1)

```
   14 H  Also: instead of looking at x(k*G) on the real secp256k1,
   59 S  print("=" * 70)
   60 S  print("EXP 9: SMOOTHNESS & INDEX CALCULUS CONNECTION")
   61 S  print("=" * 70)
   66 S  print("\n[1] SMOOTHNESS ON SMALL CURVES")
   67 S  print("-" * 50)
   81 S  print(f"p = {p}, |E(F_p)| = {n_pts}, points on curve: {len(pts)}")
   96 S      print("No generator found, trying subgroup...")
  110 S  print(f"Generator G = {G}, order = {n_pts}")
  120 S  print(f"\nSmoothness analysis of x(k*G) for k=1..{len(orbit)}:")
  135 S      print(f"\n  B={B:3d}: {smooth_count}/{len(orbit)} are B-smooth "
  137 S      print(f"    u = log(p)/log(B) = {u:.2f}")
  139 S          print(f"    k={k:4d}: x={x:4d} = {' * '.join(str(f) for f in facts)}")
  144 S  print(f"\n\n[2] INDEX CALCULUS RELATION MATRIX")
  145 S  print("-" * 50)
  149 S  print(f"Factor base (primes <= {B}): {factor_base}")
  150 S  print(f"|FB| = {len(factor_base)}")
  169 S  print(f"\nFound {len(relations)} relations (need >= {len(factor_base)} = |FB|)")
  170 S  print(f"\nFirst 15 relations:")
  171 S  print(f"  {'k':>5s} {'x':>5s} | {' '.join(f'{q:>3d}' for q in factor_base)}")
  172 S  print(f"  {'---':>5s} {'---':>5s} | {' '.join('---' for _ in factor_base)}")
  174 S      print(f"  {k:5d} {x:5d} | {' '.join(f'{e:3d}' for e in exp)}")
  177 H  # PART 3: NOW on secp256k1 — how smooth are x(k*G)?
  179 HS print(f"\n\n[3] SMOOTHNESS ON SECP256K1")
  180 S  print("-" * 50)
  188 HS print(f"Computing first 500 orbit points on secp256k1...")
  196 S  print(f"\n  Smallest x(k*G) values:")
  208 S      print(f"  k={k:4d}: x has {bits} bits, "
  213 S  print(f"\n  How many x(k*G) are divisible by small primes?")
  216 S      print(f"    div by {q:2d}: {count}/500 ({count/500:.1%}), expected: {1/q:.1%}")
  219 S  print(f"\n  B-smoothness of x(k*G) (256-bit numbers!):")
  231 S      print(f"    B={B}: {smooth}/500 smooth (u={u:.1f})")
  232 S      print(f"    (For 256-bit numbers with B={B}, probability ~ 2^{-int(u*log2(u)) if u > 1 else 0})")
  237 S  print(f"\n\n[4] CRT-ASSISTED SEARCH: Can CRT narrow the search?")
  238 S  print("-" * 50)
  239 S  print("""
  262 S  print("Testing: does x(k*G) mod q have short period in k?")
  281 S          print(f"  mod {q:2d}: PERIOD = {found} in k!")
  283 S          print(f"  mod {q:2d}: no period <= 250 in k")
  285 S  print(f"\n\n{'='*70}")
  286 S  print("EXPERIMENT 9 CONCLUSIONS")
  287 S  print(f"{'='*70}")
  288 S  print("""
  292 H  2. SECP256K1: x(k*G) is a 256-bit number. Finding B-smooth values
  299 H  4. THE FUNDAMENTAL BARRIER:
```

### ac8bb7e7edfb — legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_bloco_sextico_total_c4_gamma.py

blob `ac8bb7e7edfb1959a7fee549f2547682ffa5a7f6` · 4391 B · 123 linhas · claims: C-107 (faixa 1)

```
    2 H  """Audita o bloco sextico total B6 e mede o residuo R_ge7."""
   13 H  ACCUM_CSV = Path("resultados/subtotal_sextico_48_24_12_c4_gamma.csv")
   14 H  SMALL_CSV = Path("resultados/diagnostico_sexticas_pequenas_c4_gamma.csv")
   16 H  OUTPUT_CSV = Path("resultados/bloco_sextico_total_c4_gamma.csv")
   86 S      print("[VALIDACAO]")
   87 HS     print("hipotese: o bloco sextico total B6 fecha em p e u_p e permite medir R_ge7=M4-P6")
   88 HS     print("arquivo_teorico: teorias/bloco_sextico_total_c4_gamma_v1.md")
   89 HS     print("arquivo_teste: validacoes/auditoria_bloco_sextico_total_c4_gamma.py")
   90 HS     print("entrada: resultados/subtotal_sextico_48_24_12_c4_gamma.csv + resultados/diagnostico_sexticas_pequenas_c4_gamma.csv + resultados/prefixo_quintico_c4_gamma.csv")
   91 S      print("criterio_sucesso: B6 coincide com 6(3p^2u+174p^2-99pu-3594p+792u+14736)")
   92 S      print("nivel_rigor: R2 computacional local composicional")
   93 S      print()
   94 S      print("formula: B6 = 6*(3p^2*u_p + 174p^2 - 99p*u_p - 3594p + 792u_p + 14736)")
   95 S      print(f"orbitas_pequenas={len(small_rows)}")
   97 S          print(
  103 S      print()
  104 S      print("[RESIDUO_R_GE7]")
  106 S      print(f"linhas_R_ge7_naozero={len(nonzero)}")
  107 S      print(f"gcd_R_ge7_naozero={gcd_of(nonzero)}")
  108 S      print(f"sinais_R_ge7={sign_set(residuals)}")
  109 S      print()
  110 S      print("[RESUMO]")
  111 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
  112 S      print("resultado_obtido: B6 auditado e R_ge7 salvo")
  113 S      print("limite_da_validacao: composicional a partir de subtotais orbitais; nao prova formulas e nao valida X_k ou W_3")
  114 S      print("proximo_passo: testar fatores finos de R_ge7 antes de qualquer tentativa de X_k ou W_3")
  116 S          print(f"falhas={failures}")
```

### 4ed2ed5a9e74 — legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_sextica_c4_gamma.py

blob `4ed2ed5a9e7415137ffd8377097234da49fc2fdd` · 5299 B · 146 linhas · claims: C-107 (faixa 1)

```
    2 H  """Classifica e audita os termos sexticos de c4(Gamma_e)."""
   22 H  OUTPUT_CSV = Path("resultados/classificacao_sextica_c4_gamma.csv")
   25 H  Sextic = tuple[Factor, Factor, Factor, Factor, Factor, Factor]
   32 H  def sextic_key(s: tuple[Factor, Factor, Factor, Factor, Factor, Factor]) -> Sextic:
   36 H  def transform_sextic(s: Sextic, perm: tuple[int, ...], swap_anchor: bool) -> Sextic:
   37 H      return sextic_key(tuple(transform_factor(f, perm, swap_anchor) for f in s))  # type: ignore[arg-type]
   40 H  def sextic_orbit(s: Sextic) -> set[Sextic]:
   44 H              out.add(transform_sextic(s, perm, swap))
   48 H  def canonical_sextic(s: Sextic) -> Sextic:
   49 H      return min(sextic_orbit(s))
   52 H  def format_sextic(s: Sextic) -> str:
   56 H  def sextic_sums_many(sextics: list[Sextic], p: int) -> dict[Sextic, int]:
   57 H      totals = {s: 0 for s in sextics}
   61 H          for s in sextics:
   67 H      sextics = [sextic_key(s) for s in combinations(FACTORS, 6)]
   68 H      classes: dict[Sextic, list[Sextic]] = defaultdict(list)
   69 H      for s in sextics:
   70 H          classes[canonical_sextic(s)].append(s)
   73 H      sums_by_prime = {p: sextic_sums_many(sextics, p) for p in direct_primes}
   80 H          orbit_ok = orbit_ok and sextic_orbit(rep) == set(members)
   89 H                  "representante": format_sextic(rep),
  102 H      total_ok = len(sextics) == 3003 and sum(len(v) for v in classes.values()) == 3003
  109 S      print("[VALIDACAO]")
  110 HS     print("hipotese: os 3003 termos sexticos de M4 se particionam em orbitas por S4 e troca global 0<->1")
  111 HS     print("arquivo_teorico: teorias/classificacao_sextica_c4_gamma_v1.md")
  112 HS     print("arquivo_teste: validacoes/auditoria_classificacao_sextica_c4_gamma.py")
  113 HS     print("entrada: 14 fatores de c4(Gamma_e), sextuplos sem repeticao")
  114 S      print("criterio_sucesso: 3003 termos, orbitas completas, valores constantes por classe em p=5,13")
  115 S      print("nivel_rigor: R1/R2 computacional")
  116 S      print()
  117 HS     print(f"total_sexticos={len(sextics)}")
  118 S      print(f"classes={len(classes)}")
  119 S      print(f"size_hist={dict(sorted(size_hist.items()))}")
  120 S      print(f"total_ok={total_ok}")
  121 S      print(f"orbit_ok={orbit_ok}")
  122 S      print(f"value_ok={value_ok}")
  123 S      print()
  124 S      print("[AMOSTRA_CLASSES]")
  127 S          print(f"{row['classe']} tamanho={row['tamanho']} rep={row['representante']} {vals}")
  128 S      print()
  129 S      print("[MAIORES_ORBITAS]")
  132 S          print(f"{row['classe']} tamanho={row['tamanho']} rep={row['representante']} {vals}")
  134 S      print()
  135 S      print("[RESUMO]")
  136 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
  137 HS     print("resultado_obtido: classificacao sextica salva em resultados/classificacao_sextica_c4_gamma.csv")
  138 S      print("limite_da_validacao: constancia por classe auditada em p=5,13; nao deriva formulas, nao consolida grau 6 e nao valida X_k ou W_3")
  139 HS     print("proximo_passo: diagnosticar orbitas sexticas de maior tamanho contra borda e u_p")
```

### 125b49004984 — legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_fatores_finos_R_ge7.py

blob `125b4900498426d9a1234d1bf17cc0aeb893c77a` · 5858 B · 192 linhas · claims: C-107 (faixa 1)

```
    7 H  INPUT = BASE / "resultados" / "bloco_sextico_total_c4_gamma.csv"
  144 H          "entrada: resultados/bloco_sextico_total_c4_gamma.csv",
  187 S      print("\n".join(lines))
```

### fe2986270c2e — legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py

blob `fe2986270c2e6000748af47bd21a0606fc605cd9` · 8208 B · 231 linhas · claims: C-107 (faixa 1)

```
  163 S      print("[VALIDACAO]")
  164 S      print("hipotese: R_ge6 pode ter fatores finos por estrato apos remover graus 0..5")
  165 S      print("arquivo_teorico: teorias/fatores_residuo_ge6_c4_gamma_v1.md")
  166 S      print("arquivo_teste: validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py")
  167 S      print("entrada: resultados/prefixo_quintico_c4_gamma.csv")
  168 S      print("criterio_sucesso: classificar fatores globais e por estrato, sem promover W3")
  169 S      print("nivel_rigor: R1/R2 computacional local")
  170 S      print()
  172 S      print(f"linhas={len(rows)}")
  173 S      print(f"linhas_residuo_naozero={len(residuals)}")
  174 S      print(f"gcd_residuos_naozero={gcd_of(residuals)}")
  176 S          print(
  180 S      print(f"fatores_testados_por_estrato={len(factors)}")
  181 S      print()
  183 S      print("[UNIVERSAIS_NONZERO_MIN5]")
  185 S          print(f"{name}: {universal_by_stratum[name]}")
  186 S      print()
  188 S      print("[FATORES_BORDA_OBSERVADOS]")
  192 S              print(
  197 S      print()
  199 S      print("[POTENCIAS_RELEVANTES]")
  207 S              print(
  212 S      print()
  217 S      print("[RESUMO]")
  218 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
  219 S      print("resultado_obtido: nenhum fator de borda global sobrevive em todas as linhas nao nulas")
  220 S      print(f"primeiro_residuo_naozero={first_nonzero['p'] if first_nonzero else ''}")
  221 S      print(f"primeiro_c4_naozero={first_c4_nonzero['p'] if first_c4_nonzero else ''}")
  222 S      print("anomalia: estratos pequenos podem exibir fatores aparentes; exigir minimo de 5 linhas nao nulas evita promover coincidencia")
  223 HS     print("limite_da_validacao: nao deriva termos sexticos, nao valida X_k e nao valida W3")
  224 HS     print("proximo_passo: classificar termos sexticos ou isolar a parte do residuo explicavel por c4=0")
```

### 09cadfec8725 — legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py

blob `09cadfec8725764e870e5b9647d718074a765a64` · 4196 B · 112 linhas · claims: C-107 (faixa 1)

```
    2 H  """Audita o subtotal sextico acumulado das orbitas de tamanho 48, 24 e 12."""
   13 H  S6_48_24_CSV = Path("resultados/subtotal_sextico_48_24_c4_gamma.csv")
   14 H  DIAG12_CSV = Path("resultados/diagnostico_sexticas_tamanho12_c4_gamma.csv")
   15 H  OUTPUT_CSV = Path("resultados/subtotal_sextico_48_24_12_c4_gamma.csv")
   77 S      print("[VALIDACAO]")
   78 HS     print("hipotese: os subtotais sexticos 48+24+12 somam uma formula em p e u_p")
   79 HS     print("arquivo_teorico: teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md")
   80 HS     print("arquivo_teste: validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py")
   81 HS     print("entrada: resultados/subtotal_sextico_48_24_c4_gamma.csv + resultados/diagnostico_sexticas_tamanho12_c4_gamma.csv")
   82 S      print("criterio_sucesso: subtotal acumulado coincide com 12(83p^2-36pu-1760p+364u+7277)")
   83 S      print("nivel_rigor: R2 computacional local composicional")
   84 S      print()
   85 S      print("formula: S6_48_24_12 = 12*(83p^2 - 36p*u_p - 1760p + 364u_p + 7277)")
   86 S      print(f"orbitas_tamanho12={len(size12_rows)}")
   88 S          print(
   94 S      print()
   95 S      print("[RESIDUO_PARCIAL_48_24_12]")
   96 S      print(f"gcd_R_ge7_parcial_48_24_12_naozero={gcd_of([x for x in residuals if x != 0])}")
   97 S      print(f"sinais_R_ge7_parcial_48_24_12={sorted({-1 if x < 0 else 1 if x > 0 else 0 for x in residuals})}")
   98 S      print()
   99 S      print("[RESUMO]")
  100 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
  101 HS     print("resultado_obtido: subtotal sextico acumulado 48+24+12 auditado e residuo parcial salvo")
  102 S      print("limite_da_validacao: composicional a partir de S1-277/S1-279/S1-281; nao fecha grau 6 total e nao valida X_k ou W_3")
  103 HS     print("proximo_passo: diagnosticar orbitas sexticas pequenas de tamanho 8/6/4/1")
  105 S          print(f"falhas={failures}")
```

### d7fc640a42e2 — legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py

blob `d7fc640a42e24abab0ec4e0933194bdb4a793c10` · 3938 B · 110 linhas · claims: C-107 (faixa 1)

```
    2 H  """Audita o subtotal sextico acumulado das orbitas de tamanho 48 e 24."""
   13 H  S6_48_CSV = Path("resultados/subtotal_sextico_tamanho48_c4_gamma.csv")
   14 H  S6_24_CSV = Path("resultados/subtotal_sextico_tamanho24_c4_gamma.csv")
   15 H  OUTPUT_CSV = Path("resultados/subtotal_sextico_48_24_c4_gamma.csv")
   76 S      print("[VALIDACAO]")
   77 HS     print("hipotese: os subtotais sexticos 48+24 somam uma formula em p e u_p")
   78 HS     print("arquivo_teorico: teorias/subtotal_sextico_48_24_c4_gamma_v1.md")
   79 HS     print("arquivo_teste: validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py")
   80 HS     print("entrada: resultados/subtotal_sextico_tamanho48_c4_gamma.csv + resultados/subtotal_sextico_tamanho24_c4_gamma.csv")
   81 S      print("criterio_sucesso: subtotal acumulado coincide com 24(36p^2-18pu-816p+180u+3450)")
   82 S      print("nivel_rigor: R2 computacional local composicional")
   83 S      print()
   84 S      print("formula: S6_48_24 = 24*(36p^2 - 18p*u_p - 816p + 180u_p + 3450)")
   86 S          print(
   92 S      print()
   93 S      print("[RESIDUO_PARCIAL_48_24]")
   94 S      print(f"gcd_R_ge7_parcial_48_24_naozero={gcd_of([x for x in residuals if x != 0])}")
   95 S      print(f"sinais_R_ge7_parcial_48_24={sorted({-1 if x < 0 else 1 if x > 0 else 0 for x in residuals})}")
   96 S      print()
   97 S      print("[RESUMO]")
   98 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
   99 HS     print("resultado_obtido: subtotal sextico acumulado 48+24 auditado e residuo parcial salvo")
  100 S      print("limite_da_validacao: composicional a partir de S1-277/S1-279; nao fecha grau 6 total e nao valida X_k ou W_3")
  101 HS     print("proximo_passo: diagnosticar orbitas sexticas de tamanho 12")
  103 S          print(f"falhas={failures}")
```

### f91577cf8809 — legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py

blob `f91577cf8809c0694bc18cbb631361e5f68476e4` · 4143 B · 110 linhas · claims: C-107 (faixa 1)

```
    2 H  """Audita o subtotal das 38 orbitas sexticas de tamanho 24."""
   13 H  DIAG24_CSV = Path("resultados/diagnostico_sexticas_tamanho24_c4_gamma.csv")
   14 H  S6_48_CSV = Path("resultados/subtotal_sextico_tamanho48_c4_gamma.csv")
   15 H  OUTPUT_CSV = Path("resultados/subtotal_sextico_tamanho24_c4_gamma.csv")
   75 S      print("[VALIDACAO]")
   76 HS     print("hipotese: as 38 orbitas sexticas de tamanho 24 somam uma formula em p e u_p")
   77 HS     print("arquivo_teorico: teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md")
   78 HS     print("arquivo_teste: validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py")
   79 HS     print("entrada: resultados/diagnostico_sexticas_tamanho24_c4_gamma.csv")
   80 S      print("criterio_sucesso: subtotal com multiplicidade 24 coincide com 24(18p^2-10pu-304p+72u+1136)")
   81 S      print("nivel_rigor: R2 computacional local")
   82 S      print()
   83 S      print("formula: S6_24 = 24*(18p^2 - 10p*u_p - 304p + 72u_p + 1136)")
   84 S      print(f"orbitas_tamanho24={len(size24_rows)}")
   86 S          print(
   92 S      print()
   93 S      print("[RESIDUO_PARCIAL_48_24]")
   94 S      print(f"gcd_R_ge7_parcial_48_24_naozero={gcd_of([x for x in residuals_accum if x != 0])}")
   95 S      print(f"sinais_R_ge7_parcial_48_24={sorted({-1 if x < 0 else 1 if x > 0 else 0 for x in residuals_accum})}")
   96 S      print()
   97 S      print("[RESUMO]")
   98 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
   99 HS     print("resultado_obtido: subtotal das orbitas sexticas de tamanho 24 auditado e residuo parcial acumulado salvo")
  100 S      print("limite_da_validacao: usa valores de representantes da S1-278; nao prova simbolica, nao fecha grau 6 total e nao valida X_k ou W_3")
  101 HS     print("proximo_passo: consolidar subtotal sextico acumulado 48+24 ou diagnosticar orbitas de tamanho 12")
  103 S          print(f"falhas={failures}")
```

### 6ef005e020b7 — legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py

blob `6ef005e020b7b2d441fd19dbaaa1d8057750fa34` · 4019 B · 108 linhas · claims: C-107 (faixa 1)

```
    2 H  """Audita o subtotal das 40 orbitas sexticas de tamanho 48."""
   13 H  DIAG_CSV = Path("resultados/diagnostico_sexticas_tamanho48_c4_gamma.csv")
   15 H  OUTPUT_CSV = Path("resultados/subtotal_sextico_tamanho48_c4_gamma.csv")
   73 S      print("[VALIDACAO]")
   74 HS     print("hipotese: as 40 orbitas sexticas de tamanho 48 somam uma formula em p e u_p")
   75 HS     print("arquivo_teorico: teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md")
   76 HS     print("arquivo_teste: validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py")
   77 HS     print("entrada: resultados/diagnostico_sexticas_tamanho48_c4_gamma.csv")
   78 S      print("criterio_sucesso: subtotal com multiplicidade 48 coincide com 48(9p^2-4pu-256p+54u+1157)")
   79 S      print("nivel_rigor: R2 computacional local")
   80 S      print()
   81 S      print("formula: S6_48 = 48*(9p^2 - 4p*u_p - 256p + 54u_p + 1157)")
   82 S      print(f"orbitas_tamanho48={len(size48_rows)}")
   84 S          print(
   90 S      print()
   91 S      print("[RESIDUO_PARCIAL]")
   92 S      print(f"gcd_R_ge7_parcial_naozero={gcd_of([x for x in partial_residuals if x != 0])}")
   93 S      print(f"sinais_R_ge7_parcial={sorted({-1 if x < 0 else 1 if x > 0 else 0 for x in partial_residuals})}")
   94 S      print()
   95 S      print("[RESUMO]")
   96 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
   97 HS     print("resultado_obtido: subtotal das orbitas sexticas de tamanho 48 auditado e residuo parcial salvo")
   98 S      print("limite_da_validacao: usa valores de representantes da S1-276; nao prova simbolica, nao fecha grau 6 total e nao valida X_k ou W_3")
   99 HS     print("proximo_passo: diagnosticar orbitas sexticas de tamanho 24")
  101 S          print(f"falhas={failures}")
```

### 8a31433a5ae8 — legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_estrato_c4_zero_residuo_ge6.py

blob `8a31433a5ae8e7068ddf5f4cc75e923f51ede342` · 7129 B · 195 linhas · claims: C-107 (faixa 1)

```
  160 S      print("[VALIDACAO]")
  161 S      print("hipotese: o estrato c4=0 pode fornecer uma correcao simples para R_ge6")
  162 S      print("arquivo_teorico: teorias/diagnostico_estrato_c4_zero_residuo_ge6_v1.md")
  163 S      print("arquivo_teste: validacoes/diagnostico_estrato_c4_zero_residuo_ge6.py")
  164 S      print("entrada: resultados/prefixo_quintico_c4_gamma.csv")
  165 HS     print("criterio_sucesso: decidir se ha correcao simples antes da classificacao sextica")
  166 S      print("nivel_rigor: R1 diagnostico computacional")
  167 S      print()
  168 S      print(f"linhas_c4_zero_naozero={len(c4_zero)}")
  169 S      print(f"linhas_c4_naozero_naozero={len(c4_nonzero)}")
  170 S      print(f"sinais_c4_zero={zero_signs}")
  171 S      print(f"sinais_c4_naozero={nonzero_signs}")
  172 S      print(f"melhor_submodelo_quadratico={best_sparse[0] if best_sparse else ''}")
  173 S      print(f"melhor_submodelo_loo={best_sparse[1] if best_sparse else 0}/{len(c4_zero)}")
  174 S      print()
  175 S      print("[MODELOS_TESTADOS]")
  177 S          print(
  182 S      print()
  183 S      print("[RESUMO]")
  184 S      print("status_global: PASSOU")
  185 S      print("resultado_obtido: nao ha correcao simples robusta em 1,p,u,p2,pu,u2 para c4=0")
  186 HS     print("decisao: nao subtrair ajuste aprendido no estrato c4=0; seguir para classificacao sextica")
  187 S      print("limite_da_validacao: modelos acima de grau 2 nao foram usados para evitar interpolacao com 10 pontos")
  188 HS     print("proximo_passo: classificar os termos sexticos de M4 por orbitas")
```

### 2e34d43e4e71 — legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_sexticas_pequenas_c4_gamma.py

blob `2e34d43e4e7177d54123bd9ed0f65c99a2254503` · 5987 B · 146 linhas · claims: C-107 (faixa 1)

```
    2 H  """Diagnostica familias das orbitas sexticas pequenas em c4(Gamma_e)."""
   10 H  from auditoria_classificacao_sextica_c4_gamma import Sextic, format_sextic, sextic_sums_many
   14 H  CLASS_CSV = Path("resultados/classificacao_sextica_c4_gamma.csv")
   15 H  OUTPUT_CSV = Path("resultados/diagnostico_sexticas_pequenas_c4_gamma.csv")
   30 H  def parse_sextic(text: str) -> Sextic:
   60 H      reps = [parse_sextic(row["representante"]) for row in small_rows]
   62 H      sums_by_prime = {p: sextic_sums_many(reps, p) for p in PRIMES}
   81 H              "representante": format_sextic(rep),
  112 S      print("[VALIDACAO]")
  113 HS     print("hipotese: as orbitas sexticas pequenas de tamanho 8/6/4/1 podem ser diagnosticadas por familias baseline")
  114 HS     print("arquivo_teorico: teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md")
  115 HS     print("arquivo_teste: validacoes/diagnostico_sexticas_pequenas_c4_gamma.py")
  116 HS     print("entrada: 7 representantes pequenos de resultados/classificacao_sextica_c4_gamma.csv")
  117 S      print("criterio_sucesso: todas as orbitas pequenas fecham em baseline com holdout p=53")
  118 S      print("nivel_rigor: R1/R2 computacional local")
  119 S      print()
  120 S      print(f"train_primes={TRAIN_PRIMES}")
  121 S      print(f"holdout_primes={HOLDOUT_PRIMES}")
  122 S      print(f"orbitas_pequenas={len(small_rows)}")
  123 S      print(f"termos_cobertos={sum(int(row['tamanho']) for row in small_rows)}")
  124 S      print(f"histograma_tamanhos={dict(sorted(size_hist.items()))}")
  125 S      print(f"familias_por_vetor_treino={len(groups)}")
  126 S      print(f"histograma_familias_baseline={dict(sorted(family_hist.items()))}")
  127 S      print(f"orbitas_com_baseline={known_count}")
  128 S      print(f"orbitas_sem_baseline={unknown_count}")
  129 S      print(f"holdout_failures={holdout_failures}")
  130 S      print()
  131 S      print("[FAMILIAS_POR_VETOR]")
  133 S          print(f"classes={classes} valores_train={values}")
  134 S      print()
  135 S      print("[RESUMO]")
  136 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
  137 HS     print("resultado_obtido: diagnostico das 7 orbitas sexticas pequenas salvo em CSV")
  138 S      print("limite_da_validacao: nao deriva formulas; nao consolida B6; nao valida X_k nem W_3")
  139 S      print("proximo_passo: consolidar B6 se todas fecharem, ou ajustar familias sem baseline")
```

### 2533b2a9446b — legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_sexticas_tamanho12_c4_gamma.py

blob `2533b2a9446b27f61c8821e5d2a1d7bbefcb8530` · 5681 B · 135 linhas · claims: C-107 (faixa 1)

```
    2 H  """Diagnostica familias das orbitas sexticas de tamanho 12 em c4(Gamma_e)."""
   10 H  from auditoria_classificacao_sextica_c4_gamma import Sextic, format_sextic, sextic_sums_many
   14 H  CLASS_CSV = Path("resultados/classificacao_sextica_c4_gamma.csv")
   15 H  OUTPUT_CSV = Path("resultados/diagnostico_sexticas_tamanho12_c4_gamma.csv")
   29 H  def parse_sextic(text: str) -> Sextic:
   59 H      reps = [parse_sextic(row["representante"]) for row in size12_rows]
   61 H      sums_by_prime = {p: sextic_sums_many(reps, p) for p in PRIMES}
   77 H              "representante": format_sextic(rep),
  103 S      print("[VALIDACAO]")
  104 HS     print("hipotese: as orbitas sexticas de tamanho 12 podem ser diagnosticadas por vetores de valores e familias baseline")
  105 HS     print("arquivo_teorico: teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md")
  106 HS     print("arquivo_teste: validacoes/diagnostico_sexticas_tamanho12_c4_gamma.py")
  107 HS     print("entrada: 11 representantes de tamanho 12 de resultados/classificacao_sextica_c4_gamma.csv")
  108 S      print("criterio_sucesso: agrupar vetores, testar baseline borda/u_p e manter sem-ajuste como diagnostico")
  109 S      print("nivel_rigor: R1/R2 computacional local")
  110 S      print()
  111 S      print(f"train_primes={TRAIN_PRIMES}")
  112 S      print(f"holdout_primes={HOLDOUT_PRIMES}")
  113 S      print(f"orbitas_tamanho12={len(size12_rows)}")
  114 S      print(f"familias_por_vetor_treino={len(groups)}")
  115 S      print(f"histograma_familias_baseline={dict(sorted(family_hist.items()))}")
  116 S      print(f"orbitas_com_baseline={known_count}")
  117 S      print(f"orbitas_sem_baseline={unknown_count}")
  118 S      print(f"holdout_failures={holdout_failures}")
  119 S      print()
  120 S      print("[FAMILIAS_POR_VETOR]")
  122 S          print(f"classes={classes} valores_train={values}")
  123 S      print()
  124 S      print("[RESUMO]")
  125 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
  126 HS     print("resultado_obtido: diagnostico das 11 orbitas sexticas de tamanho 12 salvo em CSV")
  127 S      print("limite_da_validacao: baseline nao explica orbitas sem ajuste; nao deriva formulas; nao valida X_k nem W_3")
  128 S      print("proximo_passo: consolidar subtotal 48+24+12 se todas fecharem, ou ajustar familias sem baseline")
```

### 17285fc9435b — legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_sexticas_tamanho24_c4_gamma.py

blob `17285fc9435b7d5fc0f3ef5864a71a32fa9da62a` · 5666 B · 134 linhas · claims: C-107 (faixa 1)

```
    2 H  """Diagnostica familias das orbitas sexticas de tamanho 24 em c4(Gamma_e)."""
   10 H  from auditoria_classificacao_sextica_c4_gamma import Sextic, format_sextic, sextic_sums_many
   14 H  CLASS_CSV = Path("resultados/classificacao_sextica_c4_gamma.csv")
   15 H  OUTPUT_CSV = Path("resultados/diagnostico_sexticas_tamanho24_c4_gamma.csv")
   29 H  def parse_sextic(text: str) -> Sextic:
   59 H      reps = [parse_sextic(row["representante"]) for row in size24_rows]
   61 H      sums_by_prime = {p: sextic_sums_many(reps, p) for p in PRIMES}
   77 H              "representante": format_sextic(rep),
  102 S      print("[VALIDACAO]")
  103 HS     print("hipotese: as orbitas sexticas de tamanho 24 podem ser diagnosticadas por vetores de valores e familias baseline")
  104 HS     print("arquivo_teorico: teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md")
  105 HS     print("arquivo_teste: validacoes/diagnostico_sexticas_tamanho24_c4_gamma.py")
  106 HS     print("entrada: 38 representantes de tamanho 24 de resultados/classificacao_sextica_c4_gamma.csv")
  107 S      print("criterio_sucesso: agrupar vetores, testar baseline borda/u_p e manter sem-ajuste como diagnostico")
  108 S      print("nivel_rigor: R1/R2 computacional local")
  109 S      print()
  110 S      print(f"train_primes={TRAIN_PRIMES}")
  111 S      print(f"holdout_primes={HOLDOUT_PRIMES}")
  112 S      print(f"orbitas_tamanho24={len(size24_rows)}")
  113 S      print(f"familias_por_vetor_treino={len(groups)}")
  114 S      print(f"histograma_familias_baseline={dict(sorted(family_hist.items()))}")
  115 S      print(f"orbitas_com_baseline={known_count}")
  116 S      print(f"orbitas_sem_baseline={unknown_count}")
  117 S      print(f"holdout_failures={holdout_failures}")
  118 S      print()
  119 S      print("[FAMILIAS_POR_VETOR]")
  121 S          print(f"classes={classes} valores_train={values}")
  122 S      print()
  123 S      print("[RESUMO]")
  124 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
  125 HS     print("resultado_obtido: diagnostico das 38 orbitas sexticas de tamanho 24 salvo em CSV")
  126 S      print("limite_da_validacao: baseline nao explica orbitas sem ajuste; nao deriva formulas; nao valida X_k nem W_3")
  127 S      print("proximo_passo: ajustar familias sem baseline ou consolidar subtotal se todas fecharem")
```

### f564480c3d51 — legacy/labs/sato_tate_vertical_cliques/validacoes/diagnostico_sexticas_tamanho48_c4_gamma.py

blob `f564480c3d51d12e74a44c706db4f328195a1e74` · 5693 B · 134 linhas · claims: C-107 (faixa 1)

```
    2 H  """Diagnostica familias das orbitas sexticas de tamanho 48 em c4(Gamma_e)."""
   10 H  from auditoria_classificacao_sextica_c4_gamma import Sextic, format_sextic, sextic_sums_many
   14 H  CLASS_CSV = Path("resultados/classificacao_sextica_c4_gamma.csv")
   15 H  OUTPUT_CSV = Path("resultados/diagnostico_sexticas_tamanho48_c4_gamma.csv")
   29 H  def parse_sextic(text: str) -> Sextic:
   59 H      reps = [parse_sextic(row["representante"]) for row in size48_rows]
   61 H      sums_by_prime = {p: sextic_sums_many(reps, p) for p in PRIMES}
   77 H              "representante": format_sextic(rep),
  102 S      print("[VALIDACAO]")
  103 HS     print("hipotese: as orbitas sexticas de tamanho 48 podem ser diagnosticadas por vetores de valores e familias baseline")
  104 HS     print("arquivo_teorico: teorias/diagnostico_sexticas_tamanho48_c4_gamma_v1.md")
  105 HS     print("arquivo_teste: validacoes/diagnostico_sexticas_tamanho48_c4_gamma.py")
  106 HS     print("entrada: 40 representantes de tamanho 48 de resultados/classificacao_sextica_c4_gamma.csv")
  107 S      print("criterio_sucesso: agrupar vetores, testar baseline borda/u_p e manter sem-ajuste como diagnostico")
  108 S      print("nivel_rigor: R1/R2 computacional local")
  109 S      print()
  110 S      print(f"train_primes={TRAIN_PRIMES}")
  111 S      print(f"holdout_primes={HOLDOUT_PRIMES}")
  112 S      print(f"orbitas_tamanho48={len(size48_rows)}")
  113 S      print(f"familias_por_vetor_treino={len(groups)}")
  114 S      print(f"histograma_familias_baseline={dict(sorted(family_hist.items()))}")
  115 S      print(f"orbitas_com_baseline={known_count}")
  116 S      print(f"orbitas_sem_baseline={unknown_count}")
  117 S      print(f"holdout_failures={holdout_failures}")
  118 S      print()
  119 S      print("[FAMILIAS_POR_VETOR]")
  121 S          print(f"classes={classes} valores_train={values}")
  122 S      print()
  123 S      print("[RESUMO]")
  124 S      print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
  125 HS     print("resultado_obtido: diagnostico das 40 orbitas sexticas de tamanho 48 salvo em CSV")
  126 S      print("limite_da_validacao: baseline nao explica orbitas sem ajuste; nao deriva formulas; nao valida X_k nem W_3")
  127 HS     print("proximo_passo: ajustar as familias sexticas sem baseline por vetores, com holdout e sem promover invariante novo")
```

### f68407a1aace — legacy/labs/sato_tate_vertical_cliques/validacoes/extrair_carlitz_scan_pages.py

blob `f68407a1aace3cb37af818ecc1cea185c644c7ed` · 3773 B · 104 linhas · claims: C-018 (faixa 2)

```
   21 H  LAB = Path("obsidian/labs/sato_tate_vertical_cliques")
```

### 0c34ce82b3b9 — legacy/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp

blob `0c34ce82b3b9d72eb6521bd792b70a74bd5ac9f0` · 6286 B · 167 linhas · claims: C-018 (faixa 2)

```
  108 H      const std::string base = "obsidian/labs/sato_tate_vertical_cliques/";
```

### 6975c543dc93 — legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_expansao_ortogonal_sumVA.py

blob `6975c543dc938d37d4e2d9d86fe49cb9bdc2d83c` · 5754 B · 202 linhas · claims: C-016 (faixa 2)

```
  111 H  def cornacchia_u(p: int) -> int:
  164 H          u = cornacchia_u(p)
```

### af6c3da1738d — legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_momento_cubico_global_VA.py

blob `af6c3da1738da7c7cd66c76916e4bd5743b52365` · 6594 B · 214 linhas · claims: C-016 (faixa 2)

```
  135 H  def cornacchia_u(p: int) -> int:
  163 H          u = cornacchia_u(p)
```

### c34e2dbeb32b — legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_Qp_superficie_legendre.py

blob `c34e2dbeb32be9b0b93d8e8b9bea936b6cba8937` · 4398 B · 152 linhas · claims: C-016 (faixa 2)

```
   56 H  def cornacchia_u(p: int) -> int:
  125 H          u = cornacchia_u(p)
```

### 192b6840d897 — legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_reducao_torica_sumVA.py

blob `192b6840d897a97a0984b1d47efed3204331aa36` · 5451 B · 193 linhas · claims: C-016 (faixa 2)

```
  113 H  def cornacchia_u(p: int) -> int:
  154 H          u = cornacchia_u(p)
```

### e309bd1e3ccc — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/compute_siegel_eigenvalues.py

blob `e309bd1e3ccc7c9f5e6e336db649badd71c89b74` · 14080 B · 428 linhas · claims: C-076 (faixa 2)

```
   41 H      """Raised when a lattice enumeration exceeds the configured budget."""
```

### fb53bbb71109 — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/convolutions_W3.py

blob `fb53bbb71109fa020959e4ea17e4f01eb0eb9a83` · 6571 B · 168 linhas · claims: C-018 (faixa 2)

```
    8 H  # Paths to data from sato_tate_vertical_cliques/exploratorio_c6
    9 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### eb3a2ad67a40 — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_terms_only_W3.py

blob `eb3a2ad67a40501aa7005cc45ba97326ba54d0fa` · 6621 B · 179 linhas · claims: C-018 (faixa 2)

```
    7 H  # Paths to data from sato_tate_vertical_cliques/exploratorio_c6
    8 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### fda941e3e70f — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_15feat.py

blob `fda941e3e70f6c26720ae7c70856800f4d2e79d4` · 6236 B · 154 linhas · claims: C-018 (faixa 2)

```
    6 H  # Paths to data from sato_tate_vertical_cliques/exploratorio_c6
    7 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### 3b57c32f9068 — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_7feat.py

blob `3b57c32f9068e6cbd50a6a8aaac8f0492c14190f` · 6169 B · 155 linhas · claims: C-018 (faixa 2)

```
    6 H  # Paths to data from sato_tate_vertical_cliques/exploratorio_c6
    7 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### b7f0b723b9f2 — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_a1_only.py

blob `b7f0b723b9f2fefd32268dbc6827c81255e68528` · 4964 B · 153 linhas · claims: C-018 (faixa 2)

```
    7 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### 13559ddca3c9 — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_stepwise.py

blob `13559ddca3c95c0208698b5b1eb4c6458227246e` · 6691 B · 187 linhas · claims: C-018 (faixa 2)

```
    6 H  # Paths to data from sato_tate_vertical_cliques/exploratorio_c6
    7 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### 1c467909166d — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/cross_validate_W3.py

blob `1c467909166decd7a58db603e2da8dd1d4dedd7f` · 6216 B · 159 linhas · claims: C-018 (faixa 2)

```
    6 H  # Paths to data from sato_tate_vertical_cliques/exploratorio_c6
    7 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### 083b666a94eb — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/extend_genus2_dataset.py

blob `083b666a94eb1ed1e27bf6e003f714e8dfbcd9e2` · 2512 B · 74 linhas · claims: C-018 (faixa 2)

```
    8 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### 1aa51c7a9c8d — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/klingen_eisenstein_sieve.py

blob `1aa51c7a9c8df059546a65ec333d6ff6e2644034` · 7014 B · 202 linhas · claims: C-018 (faixa 2), C-107 (faixa 2)

```
    4 H  Script de busca e validação para Lifts de Klingen-Eisenstein em GSp(4)
   13 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
   93 H      # Termos de Eisenstein e caracteres Dirichlet
  143 HS     print("SIEVE DE LIFTS DE KLINGEN-EISENSTEIN COM VALIDAÇÃO OUT-OF-SAMPLE")
```

### c2c9d4ada9de — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/local_restrictions_verifier.py

blob `c2c9d4ada9de0287c82ebe28e4e2b23a4c7bb7d4` · 4084 B · 118 linhas · claims: C-018 (faixa 2)

```
   13 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### 8828906e6130 — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/nonlinear_moments_sieve.py

blob `8828906e613046170647072a8e02e6b05e7ee10d` · 7499 B · 200 linhas · claims: C-018 (faixa 2)

```
   13 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

### d6029ce3df19 — legacy/labs/sato_tate_vertical_cliques/w3_langlands/validacoes/stepwise_W3.py

blob `d6029ce3df19da73c955755e802e102072e273c3` · 7762 B · 207 linhas · claims: C-018 (faixa 2)

```
    7 H  # Paths to data from sato_tate_vertical_cliques/exploratorio_c6
    8 H  BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
```

## Totais

- blobs distintos listados: 339; com faixa 1 em algum claim: 99; so faixa 2: 240
- controles: 3 de 3 acertaram; linhas de saida no controle do extrator: 59

## research/tarefas/T-129/outbox/resultado.md

---
id: RES-T-129
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-129
ator: agente-1
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# RES-T-129 — quantos dos 69 dossiês têm evidência própria já produzida nesta camada

## 1. Pré-registro (escrito antes de classificar qualquer claim)

Escrito às 2026-09-10T23:10Z, depois de conferir o digest do bundle e antes de abrir o índice de
linhas além do cabeçalho (populacao, termos, denominador, hits por claim). A contagem de
arquivos com hit por claim (tabela `Hits por claim` do índice) foi vista; ela conta menções, não
decide nada, e nenhuma regra abaixo a usa.

**Hipótese (a de `RES-T-126` §4, adotada só como hipótese a testar):** se a maioria dos 69 não
tem medição própria atrás, então a contagem A abaixo fica em 34 ou menos, porque o mecanismo que
produziu `T-095` para `C-074` (uma tarefa que reimplementou a medição) foi excepcional.

**Predição:** A ≤ 34.

**Critério de sucesso / de morte da tarefa:** o `criterio_de_morte` da tarefa, lido ao pé da
letra na §1.5. Os dois desfechos são resultado.

**Rigor pretendido:** R1 — uma leitura, um índice mecânico, um leitor, sem método independente.

### 1.1 O que conta como "reexecutou ou reproduziu" (Instruções §2.1)

A pergunta é se existe, **em `research/`**, registro de uma execução cuja saída incide sobre o que
o claim afirma. Caso a caso:

| caso | conta como evidência própria? | por quê |
|---|---|---|
| (a) tarefa rodou o **mesmo** artefato citado e publicou a saída | **sim** | é a reexecução literal do objetivo |
| (b) tarefa **reimplementou** e reencontrou (ou mediu) o número ou a forma do claim | **sim** | o controle `C-074` exige: o script da célula dele (`c5_frobenius_verify.js`) nunca foi reexecutado, e a evidência própria é a reimplementação de `T-095`. Uma regra só com (a) reprova o controle |
| (a/b) com resultado **divergente** (a execução refutou ou corrigiu o número) | **sim**, marcado `diverge` | a pergunta é se o trabalho de execução já existe, não se o claim sobreviveu. Completar o dossiê a partir dela é redação |
| (c) só conferiu que o artefato **existe** ou é **recuperável** | **não** | é o que `RES-T-141` e `RES-T-173` fizeram; existir não é rodar |
| (d) **transcreveu** documento legado (linhagem, preparar-linhagem, citação de resultado legado) | **não** | registra o legado, não execução nesta camada |
| (e) parecer `RC-*` rodou algo e publicou comando e saída sobre a grandeza do claim | **sim**, marcado `RC` | execução nesta camada; conferência de existência em disco continua sendo (c) |
| (f) oportunidade registra comando executado e a saída, sobre a grandeza do claim | **sim**, marcado `OP` | idem; mais fraca, porque ninguém julgou. Marcada para o leitor poder tirar |
| (g) a execução cobre **parte** do claim (uma afirmação de várias, ou escala/domínio menor que o afirmado) | **não entra em A**; vai para `A-parcial` | a unidade é o claim (§1.4). Publicada à parte, nunca absorvida |
| a própria célula do `REGISTRY` diz "reproduzido", "revalidado", "verif. independente" | **não** | a célula é da era legada (`fontes-legadas/`), fora "desta camada" (§1.2) |
| demonstração que uma tarefa **leu e conferiu** sem executar nada | **não** | não é execução. Vai para a coluna de prova (§1.3) |

Estado da tarefa produtora: a execução conta se a saída existe na outbox, em qualquer estado. O
estado é declarado na tabela quando o caso depende dele. Se a linha do índice mostrar que a
execução foi invalidada por parecer posterior, o caso vai para `indecidível`.

### 1.2 "Desta camada" (Instruções §2.2)

`research/`, como a montagem leu. `artigos/` e `fontes-legadas/` ficam fora. Execução registrada
só em `artigos/` ou só no legado não conta. Consequência declarada: `C-109` cita artefatos de
`artigos/10_.../`; se existir execução deles só lá, ela não entra.

### 1.3 As categorias (Instruções §2.3) — três colunas mais indecidível

- **A — evidência própria já produzida nesta camada:** ao menos uma execução (a), (b), (e) ou (f)
  sobre a afirmação central do claim;
- **A-parcial:** só (g). Fora de A na contagem estrita;
- **B — depende de reexecutar artefato legado nunca rodado nesta camada:** a célula nomeia ao
  menos um artefato **executável** (programa ou binário) que existe ou é recuperável, e nenhuma
  execução própria foi encontrada;
- **C — não cabe em A nem em B**, com a subclasse declarada:
  - `C-prosa`: a célula não nomeia artefato executável (prosa, número, "compilação de testes") e o
    claim é computacional. Completar exige localizar ou reimplementar a medição — é execução, mas
    não é "reexecutar artefato legado" no sentido literal do ramo 2;
  - `C-irrecuperavel`: todo artefato executável citado é irrecuperável (`RES-T-141` §2.4 ou
    `censo.csv`). Reexecutar é impossível; só reimplementar;
  - `C-prova`: a evidência citada é demonstração ou documento, não programa. Completar exige
    conferir uma prova, não rodar nada;
  - `C-retratado`: claim com status `❌` no `REGISTRY`; a célula descreve a evidência da
    retratação. Entra em A se a retratação tiver execução própria nesta camada;
- **I — indecidível pelo bundle:** há linha no índice que sugere execução, e a linha sozinha não
  decide se foi execução, sobre qual grandeza ou em qual escala.

Quando um claim cita artefato executável **e** documento de prova, decide o executável (B), a
menos que a célula apresente o executável só como ilustração de uma prova. Declarado caso a caso.

### 1.4 A unidade é o claim (Instruções §2.4)

Um claim com 3 artefatos e 1 reproduzido está em A **se** a execução encontrada testa a
afirmação central do claim (o número, a forma ou a contagem que o enunciado afirma). Se testa só
uma afirmação secundária, ou só um subconjunto do escopo afirmado, está em `A-parcial`.

### 1.5 O critério de morte ao pé da letra (Instruções §2.5)

- **Ramo 1** dispara se **A ≥ 35**.
- **Ramo 2** dispara se **B ≥ 35** ("a maioria depender de reexecutar artefato legado nunca
  rodado nesta camada", com B como definido em §1.3).
- Os dois não podem disparar juntos. Se nenhum disparar, reporto isso literalmente, com a
  contagem que decide, e publico à parte — rotulada como leitura minha e não como o critério —
  a soma dos casos cuja conclusão exige execução nova (B + `C-prosa` + `C-irrecuperavel`).
- `A-parcial` e `I` **não** entram em A na leitura literal. Publico também A + `A-parcial` + I como
  teto, para que o leitor veja se a conclusão muda com a leitura mais generosa.

### 1.6 Procedimento

1. recontar a população a partir dos 69 dossiês congelados;
2. aplicar a regra a `C-074` (controle positivo) antes dos 69;
3. para cada claim, ler célula (ancorando na coluna de status) e dossiê congelados, e as linhas do
   índice que citam o ID ou o artefato; classificar;
4. para cada claim fora de A, tentar refutar o zero: ler dossiê e célula procurando prosa de
   reprodução que o índice não pegou;
5. se a regra puser todos na mesma categoria, conferir à mão dois casos que iriam para a outra.

Controles da §4 do papel (shuffle, jitter, binning, seeds, variação de constante) não se aplicam:
esta tarefa conta documentos por leitura; não mede dependência, não usa dado aleatório, não ajusta
constante.

---

## 2. Resumo e estado de execução

**Estado de execução: `passou`. Rigor alcançado: R1.** `passou` quer dizer só que a contagem foi
feita sob o pré-registro e que a hipótese dele se sustentou: previ A ≤ 34 e medi **A = 5**. Não
promove nada, não classifica claim nenhum no registro.

| categoria | n (de 69) |
|---|--:|
| **A** — evidência própria já produzida nesta camada | **5** |
| A-parcial — a execução cobre só parte do claim | 4 |
| I — indecidível pelo bundle | 1 |
| **B** — depende de reexecutar artefato legado nunca rodado nesta camada | **28** |
| C-prosa — célula sem programa nomeado, claim computacional | 15 |
| C-irrecuperavel — todo programa citado é irrecuperável | 6 |
| C-prova — a evidência é demonstração ou documento | 7 |
| C-retratado | 3 |
| **total** | **69** |

**Critério de morte, ao pé da letra: nenhum dos dois ramos dispara** (A = 5 < 35; B = 28 < 35).
O que vale sob qualquer leitura: **a estimativa de `T-126` não vale para os 69** — só 5 têm
evidência própria atrás. O que depende da leitura: o ramo 2 dispara se os 15 `C-prosa` forem
contados como B (B = 43). Detalhe na §7.

## 3. Digest do pré-registro, e duas erratas dele

O pré-registro da §1 são os primeiros **7.626 bytes** deste arquivo, normalizados para LF. O
`sha256` foi calculado às `2026-09-10T23:08:49Z`, antes de eu classificar qualquer claim:
`e7fbf4a1da9f1d4cbdb77ed704b99b69e7bcb867fcdfe4174707c65f5483ce4d`. Para conferir:

```bash
tr -d '\r' < research/tarefas/T-129/outbox/resultado.md | head -c 7626 | sha256sum
```

**Erratas de 2026-09-10, fora da faixa congelada** (os bytes da §1 não foram reescritos):

1. **A hora está errada.** A §1 diz *"Escrito às 2026-09-10T23:10Z"*. O digest foi tirado às
   `23:08:49Z`, então o texto existia antes disso. O `23:10Z` foi estimativa minha, sem relógio. A
   ordem que importa não muda: pré-registro antes da classificação.
2. **"Antes de abrir o índice além do cabeçalho" é menos do que eu tinha lido.** Antes do
   pré-registro eu já tinha lido: as linhas 1–300 do índice (até o começo da tabela `Excluídos por
   classe`), o `REGISTRY` congelado inteiro, o dossiê de `C-074`, `RES-T-126`, o dossiê de `C-001`,
   `instrucoes.md` e `tarefa.md`. O `REGISTRY` traz as células que depois classifiquei. Então o
   pré-registro **não** foi escrito sem ver as células: eu já sabia que muitas nomeiam scripts e
   que 23 não nomeiam arquivo (isso também está em `instrucoes.md` §1). Eu **não** tinha lido
   nenhuma linha do índice que registra execução — essas estão da linha 554 em diante.

## 4. Controle positivo — `C-074`, antes dos 69

A regra da §1.1 aplicada a `C-074`:

- **(a) não se aplica.** O artefato da célula, `c5_frobenius_verify.js`, **não foi reexecutado**
  nesta camada. O dossiê congelado diz *"o script citado não foi reexecutado por este dossiê"*. O
  `censo.csv` de `T-173` só o acha em cópia congelada de bundle (`so_copia_congelada=true`);
- **(b) se aplica.** `T-095` reimplementou a contagem de `c₄(P_p)` e recuperou a forma termo a
  termo (índice: `T-095/outbox/resultado.md` L196, L360). `T-075` conferiu a fórmula contra força
  bruta (`T-075/outbox/tabelas/saida_verificacao.txt` L14: `11/11`).

**Veredito do controle: A, pela via (b).** Uma regra só com (a) teria posto o controle fora de A.
Foi por isso que a §1.1 inclui (b). A regra não mudou depois deste controle.

## 5. Tabela por claim

Colunas: claim · categoria (via da §1.1, marca) · número de arquivos do índice de linhas com hit
(contagem mecânica do próprio índice, que não decide nada) · o que sustenta a categoria.

As citações `arquivo:Lnn` são do índice congelado. As 53 foram conferidas pelo programa da §6.
Prefixos encurtados: `T-NNN/` é `research/tarefas/T-NNN/`; `OP-NNN`, `RC-…` e `MED-…` são o arquivo
daquele id no índice; `lab-alfa/propostas.md` é
`research/labs/unificacao-fine-structure-alpha/outbox/propostas.md`. A versão sem encurtamento está
em `outbox/tabelas/por-claim.csv`. *"zero linhas de execução entre os hits"* quer dizer: li as
linhas daquele claim no índice e nenhuma registra execução. Não quer dizer que nenhuma tarefa rodou
nada (§9).

| claim | categoria | arq. no índice | o que sustenta |
|---|---|--:|---|
| C-001 | C-prova | 8 | prova_quarto_momento_2026-05-14.md (documento, existe em fontes-legadas); zero linhas de execução entre os hits do índice |
| C-002 | C-prosa | 3 | 'Programas CRT decorrelação'; zero linhas de execução entre os hits do índice |
| C-003 | C-prosa | 3 | 'R_k=1.9958 (gap 0.4% em k=8)'; zero linhas de execução entre os hits do índice |
| C-004 | C-retratado | 23 | a célula descreve a retratação ('Red team: β=1.38'); os pareceres RC-PSQ-* leem tabela legada; zero linhas de execução entre os hits do índice |
| C-010 | C-prosa | 17 | '664K primos, 0 falhas'; a saída que o sustenta tem título 'C-010, C-011, C-020' (RC-T-032 L52), logo a execução que falta é provavelmente a mesma de C-011; zero linhas de execução entre os hits do índice |
| C-011 | B | 34 | T-127/outbox/propostas.md:L37 ; T-175/outbox/resultado.md:L193 ; T-182/tarefa.md:L16 — np_cm_transition.cpp: 'nunca foi executado' (T-127 L37); T-175 só conferiu existência no git; T-182 existe para reexecutar e não tem outbox no índice |
| C-014 | C-prosa | 7 | '15.390/15.390, 3 curvas, p≤50K'; zero linhas de execução entre os hits do índice |
| C-015 | B | 9 | deep_generic.js, recuperável (tsv); zero linhas de execução entre os hits do índice |
| C-016 | C-prosa | 6 | '14.351/14.351 testes'; zero linhas de execução entre os hits do índice |
| C-017 | B | 7 | zeros_LE_v11.cpp, recuperável; zero linhas de execução entre os hits do índice |
| C-018 | C-prosa | 4 | '664K primos, match 3 casas'; T-043 §3.4 só registra colisão de nomenclatura; zero linhas de execução entre os hits do índice |
| C-019 | B | 12 | schoof_bigint.py, recuperável; zero linhas de execução entre os hits do índice |
| C-021 | C-prosa | 12 | tese com '4 pilares' e '8 Paley Ramanujan'; T-066 mediu consumidor, não o claim; zero linhas de execução entre os hits do índice |
| C-030 | C-irrecuperavel | 4 | test_simpson.exe irrecuperável (tsv); AUD-REGISTRY-79 L82 registra que o .cpp existia sob obsidian/ — fonte possível, não citada pela célula |
| C-031 | C-irrecuperavel | 3 | moeda.exe irrecuperável; AUD-REGISTRY-79 L169 aponta dois_lados_moeda.cpp como o artefato real — fonte possível, não citada pela célula |
| C-032 | B | 8 | T-107/outbox/resultado.md:L584 — dispersao_v2.cpp, recuperável; zero linhas de execução entre os hits do índice. T-107 L584 cita C-032 como claim confirmado sobre dispersão — a linha não registra execução sobre ele |
| C-033 | B | 8 | OP-177:L63 — conexao_teorica.cpp, recuperável do git; OP-177 L63 registra que compilá-lo e rodá-lo 'segue estruturalmente impossível' (ausente da árvore) |
| C-034 | C-retratado | 20 | R-08 cita dispersao_v2.cpp; zero linhas de execução entre os hits do índice |
| C-040 | B | 14 | termometro_m2.cpp, recuperável; zero linhas de execução entre os hits do índice (T-066 leu consumidores, não rodou) |
| C-041 | B | 23 | T-010/outbox/resultado.md:L32 ; RC-C-041:L25 — frente_a_nicolas.cpp, recuperável; T-010 e RC-C-041 leram o LIMIT do fonte (análise estática), não executaram |
| C-042 | B | 5 | formula_650_zeros.cpp, recuperável; zero linhas de execução entre os hits do índice |
| C-045 | C-prosa | 16 | 'Compilação de testes'; zero linhas de execução entre os hits do índice |
| C-046 | C-retratado | 26 | 'π-li dominado por zeros'; zero linhas de execução entre os hits do índice |
| C-050 | C-prosa | 16 | 'Artigo 799 linhas'; T-066 contou as linhas do artigo (798), o que confere o localizador e não o claim; zero linhas de execução entre os hits do índice |
| C-051 | C-prosa | 21 | 'Refuta GUE para gaps'; zero linhas de execução entre os hits do índice |
| C-060 | B | 4 | n1_ck_vs_bits.py, n5_padic.py, recuperáveis; zero linhas de execução entre os hits do índice |
| C-061 | B | 3 | n3_jacobian.py, recuperável; a célula não nomeia documento de prova, o script é o veículo da 'prova fechada'; zero linhas de execução entre os hits do índice |
| C-062 | B | 3 | schoof_256.py, recuperável (2 candidatos no pai, RC-T-141); zero linhas de execução entre os hits do índice |
| C-063 | C-prosa | 0 | '15 scripts Python'; zero arquivos no índice de linhas |
| C-064 | B | 4 | n6_prime_structure.py, n9_spectral.py, recuperáveis; zero linhas de execução entre os hits do índice |
| C-065 | B | 3 | v58_kangaroo_glv.cu, recuperável (3 candidatos no pai); zero linhas de execução entre os hits do índice |
| C-066 | C-prosa | 1 | '789 linhas CUDA, 5 bugs'; zero linhas de execução entre os hits do índice |
| C-067 | C-prova | 1 | 'Análise quantitativa + P-003 prova otimalidade'; zero linhas de execução entre os hits do índice |
| C-068 | B | 3 | validar_atkin_crt_claims_qpair64_r3_v1.py, recuperável; zero linhas de execução entre os hits do índice |
| C-069 | C-prova | 1 | 'prova por diferença quadrática + validação L=960/6720'; zero linhas de execução entre os hits do índice |
| C-070 | B | 6 | validar_atkin_crt_qpair64_rank_kernel_v1.py, recuperável; zero linhas de execução entre os hits do índice |
| C-071 | B | 2 | validar_atkin_crt_qpair64_base65_observada_v1.py, recuperável; zero linhas de execução entre os hits do índice |
| C-072 | A-parcial (via f, OP; diverge) | 14 | OP-359:L14 OP-359:L141 — OP-359 avaliou o produto de Euler que o claim enuncia (0,7262344 contra 0,726241); o limite espectral λ₁/N em Z[i] não foi remedido |
| C-073 | **A** (via f, OP) | 21 | OP-051:L65 OP-051:L66 ; OP-321:L84 — OP-051 registra 25_densidade_nula_3d.py, o artefato da célula, executado; a saída não está na linha, o efeito está (enunciado corrigido para O(N^-1.44), OP-321 L84) |
| C-075 | **A** (via b+e, RC) | 30 | T-095/outbox/saida-bruta.txt:L116 L117 ; T-095/outbox/codigo-contagem.js:L130 L143 ; RC-T-095:L167 — c₅ e T₅ recontados por implementação própria: C-075 reproduz 39/39 (p≤409); a célula legada fala em 147 primos p≤1997 — mesma forma, domínio menor, igual ao controle C-074 |
| C-076 | C-prosa | 14 | '95 primos, verificado exato vs BK'; a nota do dossiê é leitura do preprint ('não executado'); MED-C081 mede ω, não roda BacktrackGreedy; zero linhas de execução entre os hits do índice |
| C-077 | B | 3 | bbmc_decaimento.cpp, recuperável; zero linhas de execução entre os hits do índice |
| C-078 | A-parcial (via a) | 32 | T-052/outbox/resultado.md:L89 ; T-052/outbox/avaliacao.revisao_critica.md:L51 ; MED-C081:L72 — pattern_search.js, o artefato da célula, foi reexecutado; a saída publicada cobre só o bloco P7 (1 dos 7 padrões). Pela letra de (a) iria para A; pela §1.4 (a unidade é o claim) fica parcial |
| C-079 | B | 4 | dimensional_law.js, recuperável; zero linhas de execução entre os hits do índice (T-121 só no plano de montagem) |
| C-080 | B | 5 | clique_poly_update.js, recuperável; zero linhas de execução entre os hits do índice |
| C-081 | **A** (via a+b, diverge) | 82 | MED-C081:L93 L158 ; T-052/outbox/resultado.md:L85 L88 L123 L252 ; RC-T-052:L44 L63 — ω exato em 116 primos (omega-paley-exato.c) e reexecução de complexity_analysis.js: média 1,5512 contra o 1,17 do claim — a execução existe e refuta o número |
| C-082 | B | 14 | src/e2e_excess_multiscale.js, recuperável; zero linhas de execução entre os hits do índice |
| C-084 | C-prova | 4 | docs/ANALISE_TEORICA_SOMA_M1.md (documento recuperável); zero linhas de execução entre os hits do índice |
| C-085 | B | 2 | src/e2d_excess_huge_primes.js, recuperável; zero linhas de execução entre os hits do índice |
| C-086 | B | 3 | src/r3_10_sat_fwl.py, recuperável; zero linhas de execução entre os hits do índice |
| C-087 | B | 3 | generate_constructive.py, recuperável; zero linhas de execução entre os hits do índice |
| C-088 | B | 3 | perfect_hash.py, perfect_hash_m8.py, recuperáveis; zero linhas de execução entre os hits do índice |
| C-089 | B | 4 | fractal_wl_m8.py, recuperável; zero linhas de execução entre os hits do índice |
| C-090 | **A** (via b) | 26 | T-148/outbox/resultado.md:L857 L1062 ; lab-alfa/propostas.md:L390 L401 — reimplementação (T-148): picos em γₙ/2 com normalização x^-1/4, N até 1e9; generate_plots.py não foi rodado (ausente; T-148 L1062: 'só reconferido'). O estado de T-148 não está no bundle; há pareceres RC-T-148 r1..r6. OP-593 é parte interessada e não foi usada como medição |
| C-091 | B | 14 | 06_central_binomial_factorization.py, recuperável; zero linhas de execução entre os hits do índice (os labs p007 e ruído-central citam C-091 como âncora, não o remedem) |
| C-095 | C-irrecuperavel | 18 | proof_phase1_n8.py e proof_phase1_exhaustive.py irrecuperáveis; TEOREMA_COMPLETUDE.md é documento recuperável, mas o claim é contagem exaustiva |
| C-096 | C-irrecuperavel | 16 | test_srg.py irrecuperável; TEOREMA_COMPLETUDE.md §8 recuperável |
| C-097 | C-prova | 51 | TEOREMA_COMPLETUDE.md §6–7; T-011 leu as seções e não executou; algebraic_hierarchy.py irrecuperável e já fora da célula |
| C-098 | C-irrecuperavel | 15 | find_cubic_threshold.py e verify_fast.py irrecuperáveis |
| C-099 | C-irrecuperavel | 17 | verify_fast.py irrecuperável (geng é ferramenta publicada) |
| C-100 | A-parcial (via f, OP) | 16 | OP-407:L118 L180 ; OP-359:L73 L158 L161 — a constante C_spec foi recomputada (0,678462252435; o 0,67846226 publicado arredonda um produto truncado); λ₁(A_N)/N, o autovetor e os pesos não foram remedidos nas linhas; OP-359 L73 diz que 'o controle Z reproduziu' sem dizer o quê |
| C-101 | B | 14 | 22_coprime_spectral_structuring.py, recuperável; OP-407 analisa as identidades algebricamente (Viète), sem execução nas linhas |
| C-105 | A-parcial (via f, OP) | 6 | OP-407:L116 L117 — C_spec − P_{2,3} recomputado arredonda para os 0,60902335 publicados; o limite Δ_N/N do gap espectral não foi remedido |
| C-106 | I | 11 | T-043/outbox/resultado.md:L194 L359 — T-043 calculou a_p de y²=x³+7 até 1e6 e cita a 'sanidade CM de C-106' (a_p=0 nos inertes); a linha não diz se a sanidade foi medida e publicada, nem cobre 4p−a_p²=3b² nos split |
| C-107 | C-prosa | 6 | '455M primos em 389s'; zero linhas de execução entre os hits do índice |
| C-108 | **A** (via b) | 61 | T-033/outbox/resultado.md:L252 L285 L521 ; T-043/outbox/resultado.md:L231 L582 ; RC-T-043:L25 L28 ; MED-C108:L46 — E(X)=Σa_p²/p reconstruído por T-033 (4 escalas) e T-043 (9 escalas, programa no apêndice); a célula cita documento legado |
| C-109 | C-prova | 33 | T-042/outbox/resultado.md:L236 — theorem1_proof.md (artigos/, fora da camada) é o suporte; exp04_parseval_identity.js é validação numérica e 'não foi executado' (T-042 L236) |
| C-110 | C-prosa | 4 | números do red team em P-014 §3, sem programa nomeado; zero linhas de execução entre os hits do índice |
| C-111 | C-prova | 20 | prova formal sob hipóteses (P-014 §3–4); zero linhas de execução entre os hits do índice |
| C-074 (controle, fora dos 69) | A (via b) | 78 | T-095/outbox/resultado.md:L196 L360 ; T-075/outbox/tabelas/saida_verificacao.txt:L14 — T-095 reimplementou a contagem de c₄ em 39 primos e recuperou a forma termo a termo; o script da célula (c5_frobenius_verify.js) nunca foi reexecutado — só (b) classifica o controle |

## 6. Contagem, com o denominador, e o programa que a produz

Programa: `outbox/codigo/classificar.js` (node `v26.7.0`), rodado da raiz com
`node research/tarefas/T-129/outbox/codigo/classificar.js`. Ele faz cinco coisas:

1. reconta a população nos dossiês congelados;
2. confere que o índice e os dossiês trazem os mesmos 69;
3. confere as 53 citações contra o índice (`exit=1` se alguma faltar);
4. lê do `.tsv` de `T-141` o estado dos programas por trás de B;
5. conta e grava o CSV.

**A classificação é minha e está escrita dentro do programa.** O programa não decide nenhum claim.
Ele exporta `medir()`, que faz os passos 1–5 sem escrever nada, e `CLASSIFICACAO`. O `main` fica
sob `require.main === module`, como exige o portão `CODIGO_SEM_INTERFACE`. Esse portão barrou a
primeira tentativa de entrega; o conserto mexeu só na forma do programa, e o CSV saiu byte a byte
igual (mesmo `sha256`). Saída literal, `2026-09-10T23:27:52Z`:

```
dossies de claim congelados: 70; completos: C-074
populacao recontada nos dossies (incompleto e criado antes de 2026-09-01): 69
populacao do indice: 69 — identica: sim
citacoes de apoio conferidas no indice: 53, todas presentes
controle C-074: A (via b)
contagem (denominador 69):
  A                 5  C-073 C-075 C-081 C-090 C-108
  A-parcial         4  C-072 C-078 C-100 C-105
  I                 1  C-106
  B                28  C-011 C-015 C-017 C-019 C-032 C-033 C-040 C-041 C-042 C-060 C-061 C-062 C-064 C-065 C-068 C-070 C-071 C-077 C-079 C-080 C-082 C-085 C-086 C-087 C-088 C-089 C-091 C-101
  C-prosa          15  C-002 C-003 C-010 C-014 C-016 C-018 C-021 C-045 C-050 C-051 C-063 C-066 C-076 C-107 C-110
  C-irrecuperavel   6  C-030 C-031 C-095 C-096 C-098 C-099
  C-prova           7  C-001 C-067 C-069 C-084 C-097 C-109 C-111
  C-retratado       3  C-004 C-034 C-046
artefatos de codigo por tras de B (tsv de T-141): 31 tokens, todos recuperavel_do_pai; compartilhados entre claims B: nenhum
ramo 1 (A >= 35): nao dispara — A = 5
ramo 2 (B >= 35): nao dispara — B = 28
leitura do executor, fora do criterio: B + C-prosa + C-irrecuperavel = 49; teto A + A-parcial + I = 10
csv: research\tarefas\T-129\outbox\tabelas\por-claim.csv
exit=0
```

O que cada número é:

- **5, 4, 1, 28, 15, 6, 7, 3** são contagens de claims, cujo denominador é 69. A soma é 69;
- **31** é a contagem de tokens de código do `.tsv` de `T-141` citados por algum claim B. Os 31
  estão em `recuperavel_do_pai`, e nenhum é citado por dois claims B. Lendo como trabalho: a coluna
  B são **31 reexecuções separadas**, não uma. Uso o estado **por artefato** do `.tsv`, e não os
  agregados de `RES-T-141` que `OP-578` contesta;
- **dos 5 A**, um refuta o número do claim (`C-081`, `diverge`) e um se apoia só em linha de
  oportunidade (`C-073`, `OP`). Um depende de tarefa cujo estado não está no bundle (`C-090`,
  `T-148`). Um cobre domínio menor que o da célula legada (`C-075`: 39 primos contra 147) — o mesmo
  que o controle `C-074`, e por isso contado.

Artefatos desta entrega. Os `sha256` são sobre os bytes normalizados para LF, pela política
`* text=auto eol=lf`:

| arquivo | bytes (LF) | `sha256` (LF) |
|---|--:|---|
| `outbox/codigo/classificar.js` | 21.480 | `b3324faf373d61392078c58ca2b4607b3b44295263a26fc9e1c62604798444c3` |
| `outbox/tabelas/por-claim.csv` | 13.514 | `db38be179721450a4a65d19bbb7eaa5ffa5e368587a69f6b1431ab2c2febdf39` |

## 7. O critério de morte, ao pé da letra

| ramo | condição | contagem | veredito |
|---|---|--:|---|
| 1 | mais da metade dos 69 com evidência própria já produzida: A ≥ 35 | A = 5 | **não dispara** |
| 2 | a maioria depende de reexecutar artefato legado nunca rodado nesta camada: B ≥ 35 | B = 28 | **não dispara** |

**Nenhum ramo literal dispara.** Os dois ramos juntos cobrem 33 dos 69. Os outros 36 não cabem em
nenhum:

| categoria | n |
|---|--:|
| A-parcial | 4 |
| I | 1 |
| C-prosa | 15 |
| C-irrecuperavel | 6 |
| C-prova | 7 |
| C-retratado | 3 |

É o buraco que a Instrução §2.3 previa, agora medido. Os dois desfechos são resultado. O critério
não disparou; então não há transição terminal a sugerir ao revisor.

**O que não depende da leitura: a estimativa de `T-126` não vale para os 69.** A = 5. Mesmo o teto
generoso (A + A-parcial + I) dá 10, a 25 de cruzar 35. Nenhuma reclassificação de fronteira que eu
consiga defender chega perto disso.

**O que depende da leitura, e é o ponto mais frágil desta entrega:** o ramo 2 depende inteiramente
de onde ficam os 15 `C-prosa`. São claims computacionais cuja célula não nomeia programa.

- Na leitura pré-registrada (§1.3) eles não são "reexecutar artefato legado", no sentido literal.
  Aí B = 28 e o ramo 2 não dispara.
- Se o revisor os ler como B — o programa existiu, só não foi nomeado —, B = 43 e **o ramo 2
  dispara**.

Somando também os 6 irrecuperáveis, o trabalho que exige execução nova é **49 de 69**. Essa soma é
leitura minha, fora do critério. A proposta em `outbox/propostas.md` mede exatamente essa
fronteira.

## 8. Tentativas de refutar os zeros fora do instrumento

- **Li os 69 dossiês congelados inteiros.** 64 são o modelo da preparação: 4 seções, e a
  `Evidência registrada no legado` transcreve a célula. Os que têm prosa a mais são estes:
  - `C-076`: nota de investigação que diz, de si mesma, *"por leitura de fonte primária, não
    executado"*;
  - `C-081`: limitações que apontam `MED-C081`, que já está em A;
  - `C-097`: nota da divisão, feita por leitura do `TEOREMA_COMPLETUDE.md`;
  - `C-073` e `C-108`: só o enunciado ou a célula atualizados.

  Nenhum declara reprodução nesta camada para um claim fora de A.
- **As células que dizem "reproduzido"** são da era legada e não contam (§1.1): `C-030`
  (*"revalidado 16/mai"*), `C-100` e `C-101` (*"8 casas"*), `C-105` e `C-106` (*"verif.
  independente"*), e o próprio controle (*"Evans+1981 reproduzido"*).
- **Casos de fronteira conferidos à mão:**
  - `C-011`. `RC-PROP-LINGUAGEM-ASERCAO` L209 diz *"recompilei e rodei"*. A linha seguinte não está
    no índice. Mas `T-139/outbox/propostas.md` L21 diz o mesmo fato por inteiro: *"nomeei
    np_cm_transition.cpp na celula de C-020 e recompilei auditoria_r_crivo.cpp"*. O programa
    recompilado é o de `C-043`. E `T-127` L37 registra que `np_cm_transition.cpp` *"nunca foi
    executado"*. Continua **B**;
  - `C-041`. `T-010` e `RC-C-041` leram o `LIMIT` do fonte. Isso é análise estática, não execução.
    Continua **B**;
  - `C-032`. `T-107` L584 cita o claim, mas não registra execução sobre ele. Continua **B**;
  - `C-073`. A execução está no corpo de uma oportunidade, sem a saída na linha. Fica em **A**, com
    a marca `OP` para quem quiser tirar. Sem ela, A = 4;
  - `C-078`. Fica em **A-parcial**; pela letra de (a) iria para A;
  - `C-106`. Fica em **I**.
- **Não conferi à mão "dois casos da outra categoria"** da Instrução §4, porque a regra não pôs os
  69 numa categoria só. A conferência de fronteira acima faz esse papel.

## 9. Anomalias — reportadas antes de interpretar (papel §7)

1. **Nenhum dos 5 A veio de trabalho de migração.**
   - Esperado: se completar dossiê gerasse evidência, ao menos parte dos A viria desse fluxo.
   - Observado: 3 vieram de **contestação do próprio claim** — `C-081` (`OP-105`, retratação
     pendente), `C-108` (`OP-031` → `T-043`) e `C-073` (`OP-051`, dois expoentes). Os outros 2
     vieram de **pesquisa nova que passou pelo mesmo objeto**: `C-075` e o controle `C-074` por
     `T-095`, e `C-090` por `T-148`.
   - Por que é estranho: a evidência própria desta camada nasce de disputa, não de plano.
   - O que distinguiria acaso de padrão: a mesma contagem sobre outra população herdada (§11).
2. **Em A-parcial, o que foi remedido foi a aritmética da constante, não a afirmação.** `C-072`,
   `C-100` e `C-105` são limites espectrais. As oportunidades recomputaram o produto de Euler e
   pararam ali, sem remedir λ₁/N nem Δ_N/N. Mesmo assim acharam erro em dois dos três: `C-072` na
   6ª casa e `C-100` na 8ª, por truncamento.
3. **Uma reexecução de artefato legado está registrada no corpo de uma oportunidade (`OP-051`
   L65–L66), e não em outbox de tarefa.** Quem contar evidência própria só por outbox não a vê.
   Esta contagem só a viu porque o índice varreu `research/oportunidades/`.
4. **O critério de morte da própria tarefa só classifica 33 dos 69** (§7). Não reescrevo o critério
   (papel §10); registro o tamanho do buraco.

## 10. Limitações

- **R1:** uma leitura, um índice, um leitor, sem método independente. Toda fronteira entre
  categorias é juízo meu, e o CSV guarda a razão de cada uma.
- **O índice mostra só a linha do hit.** Uma reprodução que não nomeia nem o ID nem o artefato não
  aparece. Nem uma saída bruta que não os nomeia (por exemplo o `ps.out` de `T-052`), nem uma
  execução registrada num arquivo de classe excluída (plano de montagem, transcrição). "Zero linhas
  de execução" vale **para estes termos e estas raízes**.
- **O pré-registro não foi escrito às cegas quanto às células** (§3, errata 2). As regras da §1.1 e
  da §1.3 foram escritas conhecendo o formato das células. Não conheciam nenhuma linha de execução.
- **"Desta camada" = `research/`.** `exp04_parseval_identity.js` de `C-109` existe em `artigos/`.
  Se houver execução dele registrada só lá, ela não entra. `C-109` continuaria `C-prova`, porque o
  suporte é a prova escrita.
- **Cópia em bundle congelado:** uso a leitura de `RES-T-141` §7.4, em que a cópia não conta como
  existente. A leitura de `RES-T-173` §3 diria o contrário. Isso não muda categoria nenhuma: só
  `C-074` e `C-075` têm cópia apenas em bundle, e os dois estão em A pela via (b).
- **Tarefas vivas ou de estado desconhecido:** `T-148` (sustenta `C-090`), `T-182` e `T-175`
  (tocam `C-011`). Se a medição de `T-148` cair, `C-090` sai de A e A = 4. Nenhuma conclusão da §7
  muda.
- **Ambiguidade de caminho:** 20 dos 44 tokens recuperáveis de `RES-T-141` §4.4 têm 2 ou 3
  candidatos. O `.tsv` não marca quais, e B não distingue "reexecutar o arquivo certo" de
  "descobrir qual é".

## 11. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

- **A estrutura:** numa população de itens herdados, os que ganharam verificação própria são os
  que alguém contestou. Quem mede é a disputa, não o plano. Por isso a fração verificada mede o
  histórico de controvérsia tanto quanto o esforço de migração.
- **Frentes candidatas:**
  - as 13 retratações (`research/evidencias/brain/R-*`) e os documentos `preparada` das linhagens
    (`CES`, `ICG`, `PSQ`, `CTB`): contar quantos têm reexecução própria e se ela vem de parecer ou
    de plano;
  - as entregas de `research/entregas/`.
- **Custo real de testar:** uma rodada. O gerador do índice troca a população, e a classificação
  por leitura é o custo dominante. Aqui ela levou uma sessão para 69 itens.
- **Risco de falsa analogia, e ele é concreto:** a correlação pode ser de seleção. Os claims
  contestados aqui eram numéricos e baratos de recomputar (uma constante, uma razão), e isso por si
  só os torna mais verificáveis. Transferência gera hipótese, não prova.

## 12. O que eu não fiz

- não promovi, não retratei e não reclassifiquei claim nenhum;
- não editei dossiê nem célula, e não escrevi fora de `outbox/`;
- não rodei nenhum artefato científico. Os únicos programas executados leem só o bundle ou são
  ferramentas do fluxo:
  - `classificar.js`, que lê o bundle e grava na outbox;
  - `sha256sum` e `tr`, para os digests;
  - `propor.js iniciar`, que criou o modelo de propostas;
  - `tarefas.js transition`;
- não consultei fonte fora do bundle depois do aceite;
- não usei `OP-593` como medição: é afirmação de parte interessada, e `C-090` está em A pelas
  linhas de `T-148` e do lab.

## research/tarefas/T-129/outbox/propostas.md

---
id: PROP-T-129
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-10
atualizado_em: 2026-09-10
decidido_por: agente-3
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: para os 15 claims de T-129 sem artefato nomeado na celula, localizar no inventario do pai o programa que produziu o numero, e dizer quantos passam a depender de reexecucao
- decidido_por: agente-3
- objetivo: para cada um dos 15 claims que RES-T-129 classificou `C-prosa` (C-002, C-003, C-010, C-014, C-016, C-018, C-021, C-045, C-050, C-051, C-063, C-066, C-076, C-107, C-110), decidir por leitura do fonte recuperavel se existe no inventario de `4dcad5c4` um programa que imprime a grandeza que a celula afirma, e devolver a contagem `localizado` / `nao localizado` com o caminho de cada um.
- morte: a tarefa falha se atribuir programa a claim por proximidade de nome ou de pasta sem citar a linha do fonte que imprime a grandeza da celula; e falha se, somados os localizados aos 28 `B` de RES-T-129, o total cruzar 35 e a entrega nao disser que o ramo 2 do criterio de morte de T-129 passa a disparar sob essa leitura.
- classe: migracao
- papel: agente-cientifico
- porque: RES-T-129 §6 mede que o ramo 2 literal do criterio de T-129 depende inteiramente de como se contam esses 15: com eles em `C-prosa` (leitura pre-registrada) B = 28 e o ramo nao dispara; com eles em `B`, B = 43 e dispara. A contagem de A (5) nao muda com isso. Quem dimensionar a migracao precisa saber se esses 15 sao reexecucao de programa existente ou reimplementacao a partir de prosa, e hoje nenhuma tarefa mediu isso. C-010 ja tem pista: a saida que o sustenta tem titulo "C-010, C-011, C-020" (RC-T-032 L52, T-175), isto e, provavelmente o mesmo `np_cm_transition.cpp` de C-011.

## Decisão de agente-3 em 2026-09-10

- **criada** `T-184` — para os 15 claims de T-129 sem artefato nomeado na celula, localizar no inventario do pai o programa que produziu o numero, e dizer quantos passam a depender de reexecucao

## research/tarefas/T-129/outbox/tabelas/por-claim.csv

claim,categoria,via,marca,arquivos_com_hit_no_indice_de_linhas,apoio,nota
C-001,C-prova,,,8,"","prova_quarto_momento_2026-05-14.md (documento, existe em fontes-legadas); zero linhas de execucao entre os hits do indice"
C-002,C-prosa,,,3,"","'Programas CRT decorrelacao'; zero linhas de execucao entre os hits do indice"
C-003,C-prosa,,,3,"","'R_k=1.9958 (gap 0.4% em k=8)'; zero linhas de execucao entre os hits do indice"
C-004,C-retratado,,,23,"","celula descreve a retratacao ('Red team: beta=1.38'); pareceres RC-PSQ-* leem tabela legada; zero linhas de execucao entre os hits do indice"
C-010,C-prosa,,,17,"","'664K primos, 0 falhas'; a saida que o sustenta tem titulo 'C-010, C-011, C-020' (RC-T-032 L52), logo a execucao que falta e provavelmente a mesma de C-011; zero linhas de execucao entre os hits do indice"
C-011,B,,,34,"research/tarefas/T-127/outbox/propostas.md:L37 ; research/tarefas/T-175/outbox/resultado.md:L193 ; research/tarefas/T-182/tarefa.md:L16","np_cm_transition.cpp: 'nunca foi executado' (T-127 L37); T-175 so conferiu existencia no git; T-182 existe para reexecutar e nao tem outbox no indice"
C-014,C-prosa,,,7,"","'15.390/15.390, 3 curvas, p<=50K'; zero linhas de execucao entre os hits do indice"
C-015,B,,,9,"","deep_generic.js, recuperavel (tsv); zero linhas de execucao entre os hits do indice"
C-016,C-prosa,,,6,"","'14.351/14.351 testes'; zero linhas de execucao entre os hits do indice"
C-017,B,,,7,"","zeros_LE_v11.cpp, recuperavel; zero linhas de execucao entre os hits do indice"
C-018,C-prosa,,,4,"","'664K primos, match 3 casas'; T-043 secao 3.4 so registra colisao de nomenclatura; zero linhas de execucao entre os hits do indice"
C-019,B,,,12,"","schoof_bigint.py, recuperavel; zero linhas de execucao entre os hits do indice"
C-021,C-prosa,,,12,"","tese com '4 pilares' e '8 Paley Ramanujan'; T-066 mediu consumidor, nao o claim; zero linhas de execucao entre os hits do indice"
C-030,C-irrecuperavel,,,4,"","test_simpson.exe irrecuperavel (tsv); AUD-REGISTRY-79 L82 registra que o .cpp existia sob obsidian/ — fonte possivel, nao citada pela celula"
C-031,C-irrecuperavel,,,3,"","moeda.exe irrecuperavel; AUD-REGISTRY-79 L169 aponta dois_lados_moeda.cpp como o artefato real — fonte possivel, nao citada pela celula"
C-032,B,,,8,"research/tarefas/T-107/outbox/resultado.md:L584","dispersao_v2.cpp, recuperavel; zero linhas de execucao entre os hits do indice. T-107 L584 cita C-032 como claim confirmado sobre dispersao — a linha nao registra execucao sobre ele"
C-033,B,,,8,"research/oportunidades/OP-177-c-043-registra-assinatura-gue-confirmada-enquanto-c-051-e-r-.md:L63","conexao_teorica.cpp, recuperavel do git; OP-177 L63 registra que compila-lo e roda-lo 'segue estruturalmente impossivel' (ausente da arvore)"
C-034,C-retratado,,,20,"","R-08 cita dispersao_v2.cpp; zero linhas de execucao entre os hits do indice"
C-040,B,,,14,"","termometro_m2.cpp, recuperavel; zero linhas de execucao entre os hits do indice (T-066 leu consumidores, nao rodou)"
C-041,B,,,23,"research/tarefas/T-010/outbox/resultado.md:L32 ; research/revisoes/RC-C-041-o-numero-esta-certo-e-o-script-citado-nao-o-produz.md:L25","frente_a_nicolas.cpp, recuperavel; T-010 e RC-C-041 leram o LIMIT do fonte (analise estatica), nao executaram"
C-042,B,,,5,"","formula_650_zeros.cpp, recuperavel; zero linhas de execucao entre os hits do indice"
C-045,C-prosa,,,16,"","'Compilacao de testes'; zero linhas de execucao entre os hits do indice"
C-046,C-retratado,,,26,"","'pi-li dominado por zeros'; zero linhas de execucao entre os hits do indice"
C-050,C-prosa,,,16,"","'Artigo 799 linhas'; T-066 contou as linhas do artigo (798), que confere o localizador e nao o claim; zero linhas de execucao entre os hits do indice"
C-051,C-prosa,,,21,"","'Refuta GUE para gaps'; zero linhas de execucao entre os hits do indice"
C-060,B,,,4,"","n1_ck_vs_bits.py, n5_padic.py, recuperaveis; zero linhas de execucao entre os hits do indice"
C-061,B,,,3,"","n3_jacobian.py, recuperavel; a celula nao nomeia documento de prova, o script e o veiculo da 'prova fechada'; zero linhas de execucao entre os hits do indice"
C-062,B,,,3,"","schoof_256.py, recuperavel (2 candidatos no pai, RC-T-141); zero linhas de execucao entre os hits do indice"
C-063,C-prosa,,,0,"","'15 scripts Python'; zero arquivos no indice de linhas"
C-064,B,,,4,"","n6_prime_structure.py, n9_spectral.py, recuperaveis; zero linhas de execucao entre os hits do indice"
C-065,B,,,3,"","v58_kangaroo_glv.cu, recuperavel (3 candidatos no pai); zero linhas de execucao entre os hits do indice"
C-066,C-prosa,,,1,"","'789 linhas CUDA, 5 bugs'; zero linhas de execucao entre os hits do indice"
C-067,C-prova,,,1,"","'Analise quantitativa + P-003 prova otimalidade'; zero linhas de execucao entre os hits do indice"
C-068,B,,,3,"","validar_atkin_crt_claims_qpair64_r3_v1.py, recuperavel; zero linhas de execucao entre os hits do indice"
C-069,C-prova,,,1,"","'prova por diferenca quadratica + validacao L=960/6720'; zero linhas de execucao entre os hits do indice"
C-070,B,,,6,"","validar_atkin_crt_qpair64_rank_kernel_v1.py, recuperavel; zero linhas de execucao entre os hits do indice"
C-071,B,,,2,"","validar_atkin_crt_qpair64_base65_observada_v1.py, recuperavel; zero linhas de execucao entre os hits do indice"
C-072,A-parcial,f,OP;diverge,14,"research/oportunidades/OP-359-a-constante-do-c-072-esta-errada-na-sexta-casa-0-726241-cont.md:L14 research/oportunidades/OP-359-a-constante-do-c-072-esta-errada-na-sexta-casa-0-726241-cont.md:L141","OP-359 avaliou o produto de Euler que o claim enuncia (0,7262344 contra 0,726241); o limite espectral lambda_1/N em Z[i] nao foi remedido"
C-073,A,f,OP,21,"research/oportunidades/OP-051-c-073-confirmado-carrega-dois-expoentes-materialmente-distin.md:L65 research/oportunidades/OP-051-c-073-confirmado-carrega-dois-expoentes-materialmente-distin.md:L66 ; research/oportunidades/OP-321-shadow-read-voltou-a-rodar-e-isolou-3-divergencias-reais-ent.md:L84","OP-051 registra 25_densidade_nula_3d.py, o artefato da celula, executado; a saida nao esta na linha, o efeito esta (enunciado corrigido para O(N^-1.44), OP-321 L84)"
C-075,A,b+e,RC,30,"research/tarefas/T-095/outbox/saida-bruta.txt:L116 research/tarefas/T-095/outbox/saida-bruta.txt:L117 ; research/tarefas/T-095/outbox/codigo-contagem.js:L130 research/tarefas/T-095/outbox/codigo-contagem.js:L143 ; research/revisoes/RC-T-095-entrega-sobrevive-a-recontagem-independente-em-21-primos-e-a.md:L167","c5 e T5 recontados por implementacao propria: C-075 reproduz 39/39 (p<=409); a celula legada fala em 147 primos p<=1997 — mesma forma, dominio menor, igual ao controle C-074"
C-076,C-prosa,,,14,"","'95 primos, verificado exato vs BK'; a nota do dossie e leitura do preprint ('nao executado'); MED-C081 mede omega, nao roda BacktrackGreedy; zero linhas de execucao entre os hits do indice"
C-077,B,,,3,"","bbmc_decaimento.cpp, recuperavel; zero linhas de execucao entre os hits do indice"
C-078,A-parcial,a,,32,"research/tarefas/T-052/outbox/resultado.md:L89 ; research/tarefas/T-052/outbox/avaliacao.revisao_critica.md:L51 ; research/evidencias/externas/MED-C081-omega-exato-ate-1493.md:L72","pattern_search.js, o artefato da celula, foi reexecutado; a saida publicada cobre so o bloco P7 (1 dos 7 padroes). Pela letra de (a) iria para A; pela secao 1.4 (unidade e o claim) fica parcial"
C-079,B,,,4,"","dimensional_law.js, recuperavel; zero linhas de execucao entre os hits do indice (T-121 so no plano de montagem)"
C-080,B,,,5,"","clique_poly_update.js, recuperavel; zero linhas de execucao entre os hits do indice"
C-081,A,a+b,diverge,82,"research/evidencias/externas/MED-C081-omega-exato-ate-1493.md:L93 research/evidencias/externas/MED-C081-omega-exato-ate-1493.md:L158 ; research/tarefas/T-052/outbox/resultado.md:L85 research/tarefas/T-052/outbox/resultado.md:L88 research/tarefas/T-052/outbox/resultado.md:L123 research/tarefas/T-052/outbox/resultado.md:L252 ; research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md:L44 research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md:L63","omega exato em 116 primos (omega-paley-exato.c) e reexecucao de complexity_analysis.js: media 1,5512 contra o 1,17 do claim — a execucao existe e refuta o numero"
C-082,B,,,14,"","src/e2e_excess_multiscale.js, recuperavel; zero linhas de execucao entre os hits do indice"
C-084,C-prova,,,4,"","docs/ANALISE_TEORICA_SOMA_M1.md (documento recuperavel); zero linhas de execucao entre os hits do indice"
C-085,B,,,2,"","src/e2d_excess_huge_primes.js, recuperavel; zero linhas de execucao entre os hits do indice"
C-086,B,,,3,"","src/r3_10_sat_fwl.py, recuperavel; zero linhas de execucao entre os hits do indice"
C-087,B,,,3,"","generate_constructive.py, recuperavel; zero linhas de execucao entre os hits do indice"
C-088,B,,,3,"","perfect_hash.py, perfect_hash_m8.py, recuperaveis; zero linhas de execucao entre os hits do indice"
C-089,B,,,4,"","fractal_wl_m8.py, recuperavel; zero linhas de execucao entre os hits do indice"
C-090,A,b,,26,"research/tarefas/T-148/outbox/resultado.md:L857 research/tarefas/T-148/outbox/resultado.md:L1062 ; research/labs/unificacao-fine-structure-alpha/outbox/propostas.md:L390 research/labs/unificacao-fine-structure-alpha/outbox/propostas.md:L401","reimplementacao (T-148): picos em gamma_n/2 com normalizacao x^-1/4, N ate 1e9; generate_plots.py nao foi rodado (ausente, T-148 L1062: 'so reconferido'). Estado de T-148 nao esta no bundle; ha pareceres RC-T-148 r1..r6. OP-593 e parte interessada e nao foi usada como medicao"
C-091,B,,,14,"","06_central_binomial_factorization.py, recuperavel; zero linhas de execucao entre os hits do indice (os labs p007 e ruido-central citam C-091 como ancora, nao o remedem)"
C-095,C-irrecuperavel,,,18,"","proof_phase1_n8.py e proof_phase1_exhaustive.py irrecuperaveis; TEOREMA_COMPLETUDE.md e documento recuperavel, mas o claim e contagem exaustiva"
C-096,C-irrecuperavel,,,16,"","test_srg.py irrecuperavel; TEOREMA_COMPLETUDE.md secao 8 recuperavel"
C-097,C-prova,,,51,"","TEOREMA_COMPLETUDE.md secoes 6-7; T-011 leu as secoes e nao executou; algebraic_hierarchy.py irrecuperavel e ja fora da celula"
C-098,C-irrecuperavel,,,15,"","find_cubic_threshold.py e verify_fast.py irrecuperaveis"
C-099,C-irrecuperavel,,,17,"","verify_fast.py irrecuperavel (geng e ferramenta publicada)"
C-100,A-parcial,f,OP,16,"research/oportunidades/OP-407-as-identidades-por-primo-do-c-101-sao-viete-disfarcado-decla.md:L118 research/oportunidades/OP-407-as-identidades-por-primo-do-c-101-sao-viete-disfarcado-decla.md:L180 ; research/oportunidades/OP-359-a-constante-do-c-072-esta-errada-na-sexta-casa-0-726241-cont.md:L73 research/oportunidades/OP-359-a-constante-do-c-072-esta-errada-na-sexta-casa-0-726241-cont.md:L158 research/oportunidades/OP-359-a-constante-do-c-072-esta-errada-na-sexta-casa-0-726241-cont.md:L161","a constante C_spec foi recomputada (0,678462252435; o 0,67846226 publicado arredonda um produto truncado); lambda_1(A_N)/N, o autovetor e os pesos nao foram remedidos nas linhas; OP-359 L73 diz que 'o controle Z reproduziu' sem dizer o que"
C-101,B,,,14,"","22_coprime_spectral_structuring.py, recuperavel; OP-407 analisa as identidades algebricamente (Viete), sem execucao nas linhas"
C-105,A-parcial,f,OP,6,"research/oportunidades/OP-407-as-identidades-por-primo-do-c-101-sao-viete-disfarcado-decla.md:L116 research/oportunidades/OP-407-as-identidades-por-primo-do-c-101-sao-viete-disfarcado-decla.md:L117","C_spec - P_{2,3} recomputado arredonda para os 0,60902335 publicados; o limite Delta_N/N do gap espectral nao foi remedido"
C-106,I,,,11,"research/tarefas/T-043/outbox/resultado.md:L194 research/tarefas/T-043/outbox/resultado.md:L359","T-043 calculou a_p de y^2=x^3+7 ate 1e6 e cita a 'sanidade CM de C-106' (a_p=0 nos inertes); a linha nao diz se a sanidade foi medida e publicada, nem cobre 4p-a_p^2=3b^2 nos split"
C-107,C-prosa,,,6,"","'455M primos em 389s'; zero linhas de execucao entre os hits do indice"
C-108,A,b,,61,"research/tarefas/T-033/outbox/resultado.md:L252 research/tarefas/T-033/outbox/resultado.md:L285 research/tarefas/T-033/outbox/resultado.md:L521 ; research/tarefas/T-043/outbox/resultado.md:L231 research/tarefas/T-043/outbox/resultado.md:L582 ; research/revisoes/RC-T-043-as-tres-frentes-de-t-043-reproduzem-integralmente-sob-execuc.md:L25 research/revisoes/RC-T-043-as-tres-frentes-de-t-043-reproduzem-integralmente-sob-execuc.md:L28 ; research/evidencias/externas/MED-C108-razao-ate-1e6.md:L46","E(X)=soma a_p^2/p reconstruido por T-033 (4 escalas) e T-043 (9 escalas, programa no apendice); a celula cita documento legado"
C-109,C-prova,,,33,"research/tarefas/T-042/outbox/resultado.md:L236","theorem1_proof.md (artigos/, fora da camada) e o suporte; exp04_parseval_identity.js e validacao numerica e 'nao foi executado' (T-042 L236)"
C-110,C-prosa,,,4,"","numeros do red team em P-014 secao 3, sem programa nomeado; zero linhas de execucao entre os hits do indice"
C-111,C-prova,,,20,"","prova formal sob hipoteses (P-014 secoes 3-4); zero linhas de execucao entre os hits do indice"
C-074 (controle),A,b,,78,"research/tarefas/T-095/outbox/resultado.md:L196 research/tarefas/T-095/outbox/resultado.md:L360 ; research/tarefas/T-075/outbox/tabelas/saida_verificacao.txt:L14","T-095 reimplementou a contagem de c4 em 39 primos e recuperou a forma termo a termo; o script da celula (c5_frobenius_verify.js) nunca foi reexecutado — so (b) classifica o controle"

## research/oportunidades/OP-723-c-010-e-c-011-citam-a-saida-de-15-mai-de-np-cm-transition-cp.md

---
id: OP-723
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-175 (proposta 3 do executor agente-3, confirmada por sub-agente-1-al)
papel_alvo: diretor
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# OP-723 — C-010 e C-011 citam a saida de 15/mai de np_cm_transition.cpp, que o defeito da linha 82 do fonte reproduz celula a celula e que nao e #E(F_p) de y^2 = x^3 + 7; na curva exata o Delta = 1 'universal' de C-011 depende do limiar 0.001 e vira 0 a partir de B = 11225609

## Oportunidade

Os números que sustentam `C-010` (*"Lei do Ressonador: (-D/q)=+1 → excesso 1.80"*, *"664K
primos, 0 falhas"*) e `C-011` (*"K_crit(R)=4, K_crit(N)=3, Δ=1 universal"*, `np_cm_transition.cpp`,
46 primos), os dois `CONFIRMED` no `REGISTRY` (linhas 98–99 da cópia congelada no bundle de
`T-175`), sobrevivem à contagem exata de `#E(F_p)` de `y² = x³ + 7`? Para `C-011` a resposta
medida é *em parte*: os valores 4 e 3 sim, o *"universal"* não.

## Por que vale

Proposta 3 do executor de `T-175` (`agente-3`, `research/tarefas/T-175/outbox/propostas.md`),
confirmada por `sub-agente-1-al` (`revisor-critico`). O que o executor mediu está na proposta:
a saída de 15/mai (título *"C-010, C-011, C-020"*) não reproduz `#E(F_p)` exato nos mesmos 664.579
primos até 10⁷, por duas rotas. O que eu medi, em `RC-T-175-r3`, muda o alcance:

- **A saída é deste programa, com defeito.** A porta fiel de `np_cm_transition.cpp` (commit
  `5138c47a`, sha256 `4b31ed530ad6…`) reproduz as doze células da Fase 3 em seis casas, a tabela
  da Fase 4 e as seis porcentagens e três médias da Fase 5. A diferença contra a curva vem da
  linha 82: o candidato de traço `−(2s+t)` nunca é testado e, quando é o verdadeiro, o programa
  grava `N_p = p + 1` — 55.314 dos 332.193 primos split até 10⁷.
- **`C-011`: 4/3 sobrevive, "universal" não.** Com a regra do próprio fonte (primeiro `k` com
  fração `< 0,001`, linhas 230–231 e 272–273), a curva exata dá o mesmo `4/3` em todo `B` da tabela
  da Fase 4 (`3/3` em `B = 1000`), então os valores de `C-011` não são artefato do defeito. Mas na
  mesma curva, só trocando o limiar, `Δ` vale 1 (`t = 0,001` e `0,002`) e 0 (`4/4` em `t = 0,0002` e
  `0,0005`; `3/3` em `t = 0,005`). E contando até o primeiro zero, que é a convenção do
  "Resultado-Chave" da saída, `Δ = 0` a partir de `B = 11.225.609`: esse primo é inerte e
  `p + 1 = 18 · 623.645`, divisível pelos cinco menores não-ressonantes, enquanto o zero ressonante
  em `k = 6` só cai quando o teto de Hasse alcança `85.276.009` (`p ≈ 8,5·10⁷`). *"Universal"* é
  propriedade do limiar escolhido, não da curva.
- **`C-010`: 1.80 não está nesta saída.** Na curva exata nenhum `q` ressonante até 199 chega a
  1.80 com `f_pred = 1/q` (máximo `1,652`) nem com `1/(q−1)` (máximo `1,514`); com `1/(q+1)`,
  `q = 7` dá `0,23604 · 8 ≈ 1,89` e `q = 13` dá `≈ 1,70`. O número depende de definição e de `q`, e
  de onde ele vem **não foi lido**: a data do `REGISTRY` para `C-010` é 14/mai, não 15/mai, e o
  enunciado fala em `(-D/q)` geral.
- **Estado dos dossiês.** `OP-718` põe `C-010` e `C-011` entre os 36 com `confirmado_no_escopo` e
  `R1`/`R2`, pelo eixo rigor × estado, lendo só o front matter. Esta oportunidade é o eixo do
  mérito: o que a evidência deles de fato mede. O corpo dos dois dossiês **não foi lido**.

O que se perde ao não fazer: dois `CONFIRMED` continuam apoiados em números de um programa com
defeito demonstrado (`C-011`) ou de origem não conferida (`C-010`), e um *"Δ = 1 universal"* que a
mesma curva desmente mudando só o limiar.

## Custo estimado

Baixo para `C-011`: a contagem exata (`research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js`)
e a porta do fonte (em `RC-T-175-r3`) já existem e rodam em menos de um minuto cada; julgar é ler
o dossiê contra duas tabelas. Médio para `C-010`: achar de onde vem o 1.80, que pode ser outro
programa do legado. O caro é o que vem depois, e não é desta oportunidade: cada dossiê editado é
uma tarefa com critério de morte próprio, e corrigir a célula do `REGISTRY` é escrita em
`fontes-legadas/`, com protocolo próprio (`OP-627`).

## Critério de morte

A oportunidade não procede se (a) os dossiês de `C-010` e `C-011` já declararem que a evidência é
esta saída, com o defeito da linha 82, e já restringirem *"Δ = 1"* ao limiar `0,001`; ou (b) a
evidência declarada no dossiê de `C-011` não for esta saída nem este programa; ou (c) a regra do
fonte, reaplicada à contagem exata por uma rota que não seja a de `RC-T-175-r3`, não der `4/3` com
`t = 0,001` e `4/4` com `t = 0,0005` em `B = 10⁷`.

## Busca de duplicata

Busquei `C-011|np_cm_transition` no conteúdo de `research/oportunidades/`: 23 arquivos. Pelos
títulos, só três tratam desta saída: `OP-718` (contagem dos 36 dossiês pelo eixo rigor × estado,
corpos não lidos), `OP-719` (se `K_crit` depende de `B`, contra a saída de maio) e `OP-720`
(critério de morte de `T-182`). Nenhuma julga a evidência de `C-010` ou `C-011` contra a curva. Os
corpos das outras vinte não foram lidos. `OP-724`, aberta na mesma rodada, leva o defeito da
linha 82 a `T-182`, não aos claims irmãos.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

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
