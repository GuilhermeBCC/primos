---
id: bundle:25461751-69ff-4171-8791-c0b1c8fb6c79:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:25461751-69ff-4171-8791-c0b1c8fb6c79
---

# Contexto — T-270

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

## research/objetivos/OBJETIVOS.md

---
id: research.objetivos.v1
tipo_documento: investigacao.objetivo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# Objetivos de pesquisa

> Superficie viva do texto dos objetivos (`research/governanca/FONTES-E-ESCRITA.md` secao 9). O bloco entre os marcadores e de
> autoria exclusiva do Guilherme: so ele altera texto e status. Agentes so acrescentam notas datadas em `## Notas datadas`.
> Inicializado como copia verbatim das linhas 46 a 84 de `fontes-t225/git/brain-README.md` (sha256 do arquivo 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139).

<!-- inicio-texto-do-dono -->
## Estado Atual dos Objetivos de Pesquisa

Abaixo, os resultados sintetizados de cada um dos 6 macro-objetivos de engenharia e modelagem da pesquisa.

### Objetivo 1: Geração Determinística de Primos
**Status: ✅ ALCANÇADO**
Construção de crivos de altíssima performance utilizando a estrutura algébrica da Roda Primorial.
* **Resultados:** Arquiteturas como `SpokeBitElevationFracV3` rivalizam competitivamente com o estado da arte (`primesieve`), superando a referência ouro em escalas massivas (como 2T e 5T) pela mitigação da latência de cache. O algoritmo de fusão Cayley atinge $0.71\times$ do tempo do *primesieve* em domínio best-of-5.
* **Prova de Código:** [SpokeBitElevationFracV3.c](codigo/spokebit/SpokeBitElevationFracV3.c) | [v11_fusion_cayley.c](codigo/cayley/v11_fusion_cayley.c)

### Objetivo 2: Verificação de Primalidade O(1)
**Status: ✅ ALCANÇADO (Com Limites de Memória)**
Modelagem computacional de formulações estáticas. Determina se um número é primo via tabelas O(1) ancoradas no Teorema Chinês do Resto.
* **Resultados e Limitações:** O motor atinge latência microscópica (`1.7 ns`), com *speedup* de 247× sobre Miller-Rabin. **Contudo**, a abordagem é estritamente vinculada à memória: a pré-computação do bitmap exige espaço exponencial relativo à densidade da roda primorial usada. É perfeito para segmentos de pesquisa ultradensa, mas impraticável como teste universal de primalidade para inteiros de tamanho criptográfico arbitrário.
* **Prova de Código:** [crt_primality_extensive.c](codigo/crt_primality_extensive.c)

### Objetivo 3: Fatoração Híbrida de Semiprimos
**Status: ✅ ALCANÇADO (Eficaz em Chaves Específicas)**
Fatoração via Método Geométrico de Fermat ($N = A^2 - B^2$) restrito a grupos de inversão de Cayley.
* **Resultados e Limitações:** A topologia restritiva da matriz primorial aniquila **~98%** do espaço de busca em matrizes vulneráveis. Motores *Torus* aniquilaram chaves RSA fracas de 39 dígitos em milissegundos. **Contudo**, o ataque baseia-se fortemente na vizinhança topológica da raiz quadrada. Para chaves modernas geradas corretamente (onde P e Q habitam domínios distantes e caóticos), a redução para sub-exponencial não é suficiente para quebrar chaves de 2048-bits sem clusters hiper-massivos.
* **Prova de Código:** [fatorador_crt_omp.c](codigo/fatorador_crt_omp.c) | [v32_rsa_cuda.cu](codigo/v32_rsa_cuda.cu)

### Objetivo 4: Topologia Aplicada ao ECDLP (Bitcoin Puzzle)
**Status: 🟡 EM EXPANSÃO (Gargalo Escalável no 135-bits)**
Aceleração de colisão em curvas secp256k1 usando hiperplanos tensores primoriais.
* **Resultados e Limitações:** Concluímos quebras reais nos Puzzles 45 (7s) e 66 (4 min). **A realidade sobre o 135-bits:** O motor V56 Kangaroo está em validação técnica e consegue atingir mais de 20 milhões de saltos/s. Porém, a escala de 135-bits é computacionalmente colossal. Uma única GPU RTX 3050 não é estatisticamente viável para encontrar a chave sem a orquestração de um *grid/cluster* massivo distribuído. O que temos é um *blueprint* determinístico, mas requer hardware exponencial.
* **Prova de Código:** [v45_kangaroo_ultimate_135.cu](codigo/v45_kangaroo_ultimate_135.cu) | [v47_algebraic_elevation.cu](codigo/v47_algebraic_elevation.cu)

### Objetivo 5: Teoria Termodinâmica e Entropia dos Primos
**Status: 🟢 MADURO (Modelo Empírico, Não Causal)**
Formalização de análogos termodinâmicos aplicados à distribuição sequencial de números primos.
* **Resultados e Limitações:** Comprovamos a diminuição harmônica da Entropia de Shannon e mapeamos um comportamento que mimetiza o resfriamento de gases (Primon Gas de Julia-Spector) aliada à Lei de Bekenstein. **Entretanto**, este modelo é estritamente heurístico-físico. Ele descreve o *comportamento analítico* com extrema precisão, mas não constitui uma derivação aritmética ou topológica estrita para a formação mecânica dos primos.
* **Documentação Teórica:** `objetivos/obj_5_fisica_termodinamica/`

### Objetivo 6: Hipótese de Riemann (RH) — Framework Primorial Dilation
**Status: 🟢 EM FOCO PRINCIPAL (Teorema Condicional)**
Modelo de ponte geométrica abordando o limite de erro do agrupamento analítico.
* **Resultados e Limitações:** Foi validado matematicamente que a Roda Primorial possui rigidez elástica que impede um "Falso Zero" na reta não-crítica ($\sigma > 1/2$), pois a perturbação $O(x^\sigma)$ violaria as fronteiras rígidas do CRT. **A honestidade acadêmica exige afirmar:** Isto é um framework **condicional**. Prova a coerência com a Hipótese de Riemann baseada na identidade de Gallagher e variância tensorial, mas falta a união da prova em álgebra estrita requerida pela academia rigorosa para resolver o Problema do Milénio formalmente.
* **Documentação Teórica:** `objetivos/obj_6_riemann_hypothesis/` e preprint `paper_primorial_dilation.md`
<!-- fim-texto-do-dono -->

## Notas datadas

### Nota 1 - alvo: Objetivo 6, "Falso Zero" e "framework condicional" (linha 83 da copia em fontes-t225/git/brain-README.md)

<!-- inicio-nota T-228 / OP-878 -->
> **Nota datada - 2026-10-09 (T-228; origem OP-878; base RES-T-225 e RC-T-225; superficie criada por T-237, OP-889).** O release
> publico `openai/math` (commit `fd4aeeb2`, familia 003, manuscrito *The Quasi-Riemann Hypothesis:
> A Zero-Free Half-Plane ℜs > 7/8*) declara provar, sem hipotese condicional, que ζ(s) e toda
> L-funcao de Dirichlet nao tem zero em ℜs > 7/8 (Teorema 1.1: *"has no zero in ℜs > 7/8."*
> [LIDO - excerto de 003a: §1-§2 + referencias + janelas, l.102]). Estado de verificacao
> declarado em 2026-10-09: os dois enunciados-alvo (ζ e Dirichlet, 7/8) constam de `main_results`
> do catalogo Lean do release; o catalogo declara `review: status: unchecked` e nao declara
> `sorry_count` para elas (nao declarado incompleto nao e o mesmo que declarado sem `sorry`); o Lean
> nao foi compilado nem verificado por este projeto; nenhuma revisao externa declarada. O manuscrito nao afirma a Hipotese de Riemann (l.109).
> Para este texto: a exclusao de um "Falso Zero" com σ > 1/2, apresentada como framework condicional,
> passa a ter, na sub-faixa σ > 7/8, declaracao incondicional de fonte externa.
> Esta nota nao retrata nem enfraquece nenhuma implicacao condicional deste texto (RC-T-225 A2:
> superado so na sub-faixa σ > 7/8; a faixa 1/2 < σ ≤ 7/8 fica exatamente como esta). Tudo acima
> e condicional a correcao do manuscrito, que o projeto nao julgou. Registro historico: o texto
> do dono acima desta nota nao foi alterado.
<!-- fim-nota T-228 / OP-878 -->

## fontes-t270/README.md

# fontes-t270 — fontes externas congeladas na etapa 0 de T-270

Criado na etapa 0 de `T-270` (ator `cientifico-T270-s1`, 2026-10-26) pelo mesmo caminho de `fontes-t225/`
(porta "nascido no repositorio" de `montar-contexto.js`). Nada aqui e conhecimento do projeto: e copia
de fonte externa ou extrato mecanico dela. Atualiza o registro de `fontes-t225/` (commit `fd4aeeb2`).

## openai-math/

Fonte: `https://github.com/openai/math`, commit `7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a`
(merge do PR #3, 2026-10-26T21:18:03Z). O sha completo veio de `git ls-remote https://github.com/openai/math`
(HEAD e `refs/heads/main` = esse sha, 2026-10-26). Os downloads foram feitos por
`curl -sSfL https://raw.githubusercontent.com/openai/math/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/<caminho>`
num diretorio vazio do scratchpad. Nenhum arquivo baixado foi executado.

| arquivo local | origem em openai/math @ 7ef5c0cc5ca4 | tratamento |
|---|---|---|
| `README-openai-math.md` | `README.md` | copia integral (4417 B) |
| `history.md` | `history.md` | copia integral (3888 B) |
| `LICENSE` | `LICENSE` | copia integral (11357 B); texto padrao Apache-2.0 |
| `lean-docs/378.md`, `lean-docs/032.md` | `lean/docs/378.md`, `lean/docs/032.md` | copia integral |
| `CONTENTS-familias-032-079-378.txt` | `CONTENTS.md` | extrato por `fontes-t225/scripts/familias.js` |
| `formalization-extrato-032-378.yaml` | `lean/formalization.yaml` | extrato por `scripts/extrato-lean.js` |
| `excertos/378.excerto.txt` | `preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf` | excerto por intervalos de linhas, `scripts/excerto-trechos.js` |
| `comparacao/seis-familias.txt` | `CONTENTS.md`, `lean/formalization.yaml` | conferencia das familias 003/007/011/012/021/026 |
| `comparacao/arvore-fd4aeeb2-7ef5c0cc.txt` | `git diff --name-status` entre os dois commits | conferencia por nome de caminho |
| `../varreduras/` | (nao e fonte externa) | tres varreduras de presenca sobre o projeto (`busca-literal.js`), com comandos, denominador e leitura em `varreduras/COMANDOS.md` |

`CONTENTS.md` integral (640943 B), `lean/formalization.yaml` integral (81913 B) e o PDF da familia 378
(887884 B, 67 paginas) **nao** estao aqui; seus `sha256` estao em `openai-math/SHA256SUMS-downloads.txt`.
Texto integral do PDF nao e congelado (mesma ressalva de `OP-897` para `fontes-t225/openai-math/integral/`):
so o excerto.

**Licenca.** O `LICENSE` do repositorio no commit `7ef5c0cc5ca4` e o texto padrao da Apache License 2.0
(`git hash-object LICENSE` = `261eeb9e9f8b2b4b0d119366dda99c6fd7d35c64`, o mesmo `sha` que
`https://api.github.com/repos/openai/math/contents/` devolve para `LICENSE`), e o bloco `project` de
`lean/formalization.yaml` diz `license: "Apache-2.0"`. Isto e declaracao no nivel do repositorio; nao se
conferiu a licenca de cada manuscrito. Por isso a ressalva de `OP-897` e mantida aqui: so metadados,
extratos e excertos curtos, e a decisao de redistribuir texto integral continua sendo do dono.

**Lido e nao lido** (`AGENTS.md` 2.11). Familia 378: `[LIDO — abstract; §1 a §1.1.6; Teorema 1.1; Corolarios 1.2-1.4; Apendice C.1-C.2 com a prova do Corolario 1.4]`. Secoes 2-6 (tecnica) e Apendices A, B, D **nao lidas**: nenhuma afirmacao sobre elas. O excerto cobre so os trechos listados em `excertos/378.excerto.txt` (marcas `[... linhas omitidas a-b ...]`, numeros de linha do `pdftotext -layout -enc UTF-8` 4.00). A leitura e do texto do artigo, nao de verificacao da prova: o `history.md` congelado diz que um grupo independente (Impagliazzo, Paturi, Williams) ainda vai examina-la.

## Regenerar

```
git ls-remote https://github.com/openai/math
# baixar CONTENTS.md README.md history.md LICENSE lean/formalization.yaml lean/docs/378.md lean/docs/032.md
# e o PDF de preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/ do commit fixo; conferir com
sha256sum -c openai-math/SHA256SUMS-downloads.txt   # (nomes locais; os do PDF e README do preprint estao com rotulo)
node fontes-t225/scripts/familias.js <CONTENTS.md> 032 079 378
node fontes-t270/scripts/extrato-lean.js <formalization.yaml> ComparatorChallenges/SubexponentialSAT.json ComparatorChallenges/HodgeConjectureCMAbelianVarieties/main.json
pdftotext -layout -enc UTF-8 paper.pdf t378.txt
node fontes-t270/scripts/excerto-trechos.js t378.txt 1-13 72-92 134-146 172-180 261-272 308-323 413-416 3624-3640
```

Os dois scripts de `scripts/` sao codigo auxiliar de extracao, nao conhecimento. `sha256` dos arquivos deste
diretorio: `SHA256SUMS-repo.txt`.

## fontes-t270/openai-math/README-openai-math.md

# Readme

This repository contains mathematical manuscripts and supporting proof artifacts produced by an unnamed internal OpenAI model. 

As part of model development, we evaluate our models on open research problems. We expanded these evaluations after performance on our existing mathematical evaluations saturated. Some outputs build upon earlier results produced by the models.

This collection includes results at different stages of verification. Not all have accompanying Lean formalizations. We will continue to update this repository with Lean formalizations as we obtain them. 

Some of the unformalized results could have issues. We will endeavor to fix any such issues quickly.
We are also exploring community-hosted repositories for these materials. 

In our view, these manuscripts are best understood as a form of raw research data, rather than polished academic papers. We defer to the math community completely on matters of credit, precedence, and concurrent work.

## Navigating the collection

The current catalogue contains 721 manuscripts organized into 373 families. A family groups related papers, which may include a principal result, companion arguments, consequences, or alternative proofs. Each family is classified by mathematical discipline.

- Start with the [overview](overview.pdf) for descriptions of the families.
- Use the [manuscript map](CONTENTS.md) to find individual papers and their supporting materials.
- The [`preprints/`](preprints/) directory contains PDFs, source files, and manuscript-specific citation and build instructions.
- The [Lean library](lean/README.md) and [formalization catalogue](lean/formalization.yaml) describe the available formal proofs, their associated papers, and verification configurations. See the [Comparator instructions](lean/ComparatorChallenges/README.md) for additional checking instructions. The repository has ~42% top-line results formalized.
- Updates to the repo are described in the [history](history.md).

### Reasoning summaries

We are also releasing abridged summaries of the model's reasoning, covering the following results:

| Family | Subject |
|---|---|
| 007 | [Ordinary two-point correlations of multiplicative functions](reasoning_traces/ordinary-two-point-correlations.pdf) |
| 017 | [The irrationality exponent of π](reasoning_traces/irrationality-exponent-of-pi.pdf) |
| 087 | [Symmetric and general Mahler conjectures](reasoning_traces/symmetric-and-general-mahler-conjectures.pdf) |
| 102 | [Ordinary NP-hardness at the basic semidefinite threshold](reasoning_traces/basic-semidefinite-threshold-np-hardness.pdf) |
| 159 | [Quasipolynomial bounds for arithmetic progressions](reasoning_traces/quasipolynomial-arithmetic-progressions.pdf) |
| 197 | [Kaplansky's direct-finiteness conjecture in characteristic two](reasoning_traces/kaplansky-direct-finiteness-characteristic-two.pdf) |
| 221 | [The Mézard–Parisi formula for diluted spin glasses](reasoning_traces/mezard-parisi-formula.pdf) |
| 271 | [Spontaneous magnetization in the quantum Heisenberg ferromagnet](reasoning_traces/spontaneous-magnetization-quantum-heisenberg-ferromagnet.pdf) |
| 287 | [Isomorphism of free group factors](reasoning_traces/free-group-factor-isomorphism.pdf) |
| 362 | [The three-dimensional relativistic Vlasov–Maxwell system](reasoning_traces/relativistic-vlasov-maxwell.pdf) |


## How the results were produced

The vast majority of results were obtained with the same procedure using an unreleased internal OpenAI model. On average, each result used three hours of ChatGPT Pro thinking compute with that model. Over the course of the evaluation, the model was posed approximately 4,000 problems. Aggregating the output into result families and manuscripts and requiring an appropriate level of significance led to the catalog outlined above.

Exceptions to this fixed procedure include work on a zero-free region for the Riemann zeta function and proof of the Hodge Conjecture for CM abelian varieties. Additionally, the writeup for the Re(s) > 11/12 zero-free region for the Riemann zeta function was human edited for readability. 


## Versions and citations

We will preserve the public release history of this collection. Corrections and revisions will be recorded as new versions, with previously released versions remaining accessible. 

To cite the individual manuscript, use the BibTeX block in its directory.

## fontes-t270/openai-math/history.md

# History

For any withdrawn papers, their README files explain the gap and link to the retracted manuscript. For any updated papers, previously published editions remain accessible through the version notes in their README.

## October 26, 2026

**New Results Added**

We have added two new manuscripts with accompanying Lean formalizations:

- *Local smoothing for the Euclidean wave equation.* The proof uses an auxiliary partial differential equation to establish Sogge's local smoothing for waves in every spatial dimension at least two. It also yields the Kakeya maximal and dimension conjectures and Stein’s spherical restriction estimates throughout the interior of the conjectured range. We are releasing the model output directly, as we did in our October 6 release.
- *The Exponential Time Hypothesis is False.* The paper gives a deterministic algorithm that exactly counts satisfying assignments of fixed-width CNF formulas in subexponential time and polynomial space. The case of 3-SAT refutes the Exponential Time Hypothesis. An independent working group of computer scientists led by Russell Impagliazzo, Ramamohan Paturi, and Ryan Williams will examine and explain the proof. At the group’s request, we are making the materials public immediately so others can examine them as well.

**Formalization Additions and Improvements**

- *The rational Hodge conjecture for CM abelian varieties.* A Lean formalization was added.
- Some Comparator configurations were fixed, and some Lean formalizations were improved. 

**Auxiliary Files Included**

- *The maximum number of mutually unbiased bases in dimension six.* We restored the C++ source and saved numerical records for the computation that excludes a fourth mutually unbiased basis. A Python checker verifies the consistency and coverage of the saved records.


## October 7, 2026

**Withdrawals**

In “Algebraicity of Weil classes on split abelian eightfolds” a sign error invalidates a stabilization-trace cancellation argument and the construction used by two dependent papers. As a result, we have withdrawn the following three manuscripts:

- Algebraicity of Weil classes on split abelian eightfolds
- Algebraicity of Kuga–Satake Correspondences for K3 Surfaces
- The rational Hodge conjecture for products of K3 surfaces

The withdrawn papers now carry notices explaining the gap and linking to the archived manuscripts.

**Fixes**

We have revised 14 other manuscripts with proof repairs, corrected statements, clearer hypotheses and dependencies, and one correction to an obsolete citation. The changes include:

- Lipschitz heights and Ashkin–Teller currents (4 manuscripts): repaired crossing, boundary-attachment, conditioning and convergence arguments, including additional work on the real-Lipschitz interface proof.
- Kähler minimal model programs and abundance (6 manuscripts): expanded positivity and contraction arguments and clarified which results are used as inputs, with their required hypotheses.
- Taming and hypersymplectic deformation (2 manuscripts): corrected the cone-equality claim in Taming implies compatibility, added a strict-inclusion example, and removed an unnecessary cone-comparison dependency from the hypersymplectic paper.
- Incompressible Box Transport and Finite Computation: revised the torus-projection and common-clock estimates.
- Exact Birch–Swinnerton-Dyer Formula from Low Selmer Corank: removed an obsolete introductory citation to a removed supporting manuscript.

Also, as a consequence of these fixes we updated 13 additional manuscripts to cite the revised editions of companion papers. These changes update references and version dates.

**Additional Formalizations**

We have added an additional 6 formalizations and 5 other additions covering supporting results. This brings the total percentage of top-line results formalized to 300 / 719 = ~42%.

## fontes-t270/openai-math/LICENSE

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

## fontes-t270/openai-math/CONTENTS-familias-032-079-378.txt

===== 032
**032. The rational Hodge conjecture for CM abelian varieties.** Proves the rational Hodge conjecture for every complex CM abelian variety, in every dimension and codimension. Through Milne's theorems, this also gives the Tate conjecture for all abelian varieties over finite fields and the Hodge standard conjecture for abelian varieties in every characteristic. ([Lean](lean/docs/032.md))
&emsp;[The rational Hodge conjecture for CM abelian varieties](preprints/The-rational-Hodge-conjecture-for-CM-abelian-varieties-October-6-2026/paper.pdf)
We prove the rational Hodge conjecture for complex abelian varieties with complex multiplication: every rational Hodge class on such a variety is a rational linear combination of algebraic cycle classes. As consequences, we obtain the generalized Hodge conjecture for CM abelian varieties, the Tate conjecture for abelian varieties over finite fields, and the Hodge standard conjecture for abelian varieties in arbitrary characteristic.
&emsp;[Algebraic Kuga–Satake correspondences and Hodge conjectures on a K3 quadratic locus](preprints/Algebraic-Kuga-Satake-correspondences-and-Hodge-conjectures-on-a-K3-quadratic-locus-September-30-2026/paper.pdf)
We prove the rational Hodge and generalized Hodge conjectures in every cohomological degree of every self-power of a projective complex K3 surface whose transcendental quadratic space, with its cup-product form, admits a rational isometric embedding in $`\mathbb U_{\mathbb Q}^{\oplus2}\perp\langle-1\rangle^4`$. This includes every ample <i>P</i>-polarized K3 surface, including all Picard jumps, for $`P=\mathbb U\oplus D_8(-1)\oplus D_4(-1)`$. On this locus we construct algebraic correspondences inducing every prescribed standard even-Clifford Kuga–Satake tensor. More generally, for any projective complex K3 surface, algebraicity of one exact standard even-Clifford Kuga–Satake tensor implies both conjectures for every self-power.
&emsp;[Weil classes and Hodge classes on abelian powers](preprints/Weil-classes-and-Hodge-classes-on-abelian-powers-October-6-2026/paper.pdf)
We prove the rational Hodge conjecture in every codimension on every self-power of a complex abelian sixfold with an imaginary-quadratic action and a compatible polarization whose rational homological Hermitian form is hyperbolic of signature $`(3,3)`$. We also prove it in every codimension on every self-power of a complex abelian variety of dimension at most five admitting an imaginary-quadratic action. Both results include nonsimple varieties and special periods with additional endomorphisms. The proof uses the companion theorem on the rational Hodge conjecture for CM abelian varieties.
&emsp;[Abelian covers, Gale correspondences, and the Hodge conjecture for powers](preprints/Abelian-covers-Gale-correspondences-and-the-Hodge-conjecture-for-powers-October-6-2026/paper.pdf)
We prove the rational Hodge conjecture on every self-power of the Jacobian at each tensor Hodge-generic point of the full marked variation of a connected abelian cover of curves. This holds in every base genus and for every compatible branching pattern. For any CM abelian variety, the conclusion also holds for every self-power of its product with the Jacobian, on the same Hodge-generic locus. We also prove the conjecture on every self-power of a very general member of the full smooth labelled family of diagonal complete intersections cut out by at most two equations of a common degree, in every dimension and every degree at least two.
&emsp;[A Conditional Reduction for Algebraic Kuga–Satake Correspondences](preprints/A-Conditional-Reduction-for-Algebraic-Kuga-Satake-Correspondences-September-10-2026/paper.pdf)
For a polarized K3 surface whose primitive cohomology has full orthogonal Hodge group, one algebraic correspondence inducing a nonzero map from that cohomology to the second cohomology of an abelian variety suffices to recover the prescribed full Kuga–Satake correspondence. We give an equivalent condition using holomorphic one-forms on a generically finite surface cover. If this input holds very generally in a polarized component, the prescribed correspondence is algebraic throughout that component, for every choice of standard data on the transcendental part. The existence of the initial correspondence remains a hypothesis.
===== 079
**079. Local smoothing for the Euclidean wave equation.** Proves Sogge’s local smoothing conjecture in every spatial dimension $`n\ge2`$, with arbitrarily small loss above the sharp Sobolev threshold. The wave estimate yields the Bochner–Riesz conjecture and, for $`2\le p\lt\infty`$, maximal bounds for these means and sharp bounds for Stein’s square function. It also gives Fourier restriction throughout the interior of the conjectured range for the sphere, compact paraboloid, and truncated cone, and local smoothing for the Schrödinger equation. The Kakeya and Nikodym maximal conjectures follow. In particular, every Euclidean Kakeya set has full Hausdorff dimension. ([Lean](lean/docs/079.md))
&emsp;[Local smoothing for the Euclidean wave equation](preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf)
We prove Sogge’s local smoothing conjecture for the Euclidean wave equation in every spatial dimension at least two. We deduce the Bochner–Riesz conjecture, maximal estimates for these means, and sharp bounds for Stein’s square function. We obtain Fourier restriction estimates for the sphere, the compact paraboloid, and the truncated cone throughout the interior of the conjectured range, as well as local smoothing for the Schrödinger equation. We also prove the Kakeya and Nikodym maximal conjectures. In particular, every Euclidean Kakeya set has full Hausdorff dimension.
&emsp;[Critical local smoothing for the three-dimensional wave equation](preprints/Critical-local-smoothing-for-the-three-dimensional-wave-equation-September-24-2026/paper.pdf)
We prove the critical <i>L</i><sup>3</sup> local smoothing estimate for the wave equation in three spatial dimensions, with every positive Sobolev loss. This resolves Sogge's Euclidean local smoothing conjecture in dimension three.
===== 378
**378. Disproof of the Exponential Time Hypothesis.** For every fixed $`k\ge2`$, a deterministic algorithm counts the satisfying assignments of a $`k`$-CNF with $`n`$ variables and $`m`$ clauses in time $`(n+m)^{O_k(1)}2^{n/(\log n)^{1/2+o(1)}}`$. This yields superlinear circuit lower bounds for a language in $`\mathsf{E}^{\mathsf{NP}}`$ on infinitely many input lengths. ([Lean](lean/docs/378.md))
&emsp;[The Exponential Time Hypothesis is False](preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf)
We give a deterministic algorithm for exactly counting the satisfying assignments of an arbitrary $`k`$-CNF formula. For every fixed $`k\ge2`$, on a formula with $`n`$ variables and $`m`$ clauses, our algorithm uses space polynomial in $`n`$ and $`m`$ and runs in time $`(n+m)^{O_k(1)}2^{n/(\log n)^{1/2+o(1)}}`$. Our algorithm refutes the Exponential Time Hypothesis (ETH), which postulates that deciding 3-SAT on $`n`$ variables requires $`2^{\Omega(n)}`$ time in the worst case.

## fontes-t270/openai-math/formalization-extrato-032-378.yaml

status:
  scope: "Partial progress."
  # Entries use source-qualified declaration names and the files containing them.

    - comparator_config: ComparatorChallenges/HodgeConjectureCMAbelianVarieties/main.json
      declaration: HodgeCM.hodge_conjecture_for_cm_abelian_varieties
      file: ComparatorChallenges/HodgeConjectureCMAbelianVarieties/Solution.lean

    - comparator_config: ComparatorChallenges/SubexponentialSAT.json
      declaration: OAI.Algorithms.SubexponentialSAT.SqrtLogSpace.exact_count_and_sat
      file: OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/Final.lean

review:
  status: unchecked

## fontes-t270/openai-math/lean-docs/378.md

# The Exponential Time Hypothesis is False

The following describes the scope of the Lean formalization related to the following accompanying paper(s):

- [The Exponential Time Hypothesis is False](../../preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf)

## Scope

For fixed $k\ge2$, Lean proves that a deterministic machine exactly counts satisfying assignments of a canonically encoded $k$-CNF on $n$ variables in time $(L+1)^{O_k(1)}2^{O_k(n(\log\log n)^2/\sqrt{\log n})}$, where $L$ is the encoding's bit length. At every step, the machine has visited at most $(L+1)^{O_k(1)}$ tape cells in total.

For $m$ clauses, the October 25 manuscript gives the sharper time bound $(n+m)^{O_k(1)}2^{O_k(n\log\log n/\sqrt{\log n})}$. When $m\le Dn$ for fixed $D>0$, this improves to $(n+m)^{O_{k,D}(1)}2^{O_{k,D}(n/\sqrt{\log n})}$.

## Comparator links

| Result | Comparator statement |
| --- | --- |
| Exact counting and SAT on canonical inputs in subexponential time and polynomial space | [SubexponentialSAT.lean](../ComparatorChallenges/SubexponentialSAT.lean) |

## fontes-t270/openai-math/lean-docs/032.md

# The rational Hodge conjecture for CM abelian varieties

The following describes the scope of the Lean formalization related to the following accompanying paper(s):

- [The rational Hodge conjecture for CM abelian varieties](../../preprints/The-rational-Hodge-conjecture-for-CM-abelian-varieties-October-6-2026/paper.pdf)

## Scope

The formalization proves that every rational Hodge class on a complex CM abelian variety is algebraic. For a smooth integral projective group scheme $X$ over $\mathbb C$ with the stated complex-multiplication data and every $p\ge0$, each rational Hodge class of degree $2p$ is a rational linear combination of cycle classes of codimension-$p$ algebraic subvarieties. The result applies in every dimension and codimension.

The complex-multiplication hypothesis is expressed on geometric rational $H^1$: it is a finite direct sum of rank-one vector spaces over CM number fields, and their diagonal action preserves the holomorphic Hodge filtration under the rational-to-de Rham comparison. The fields may differ among the summands.

The paper's consequences for the Tate conjecture over finite fields and the Hodge standard conjecture in arbitrary characteristic are outside this selected statement.

We thank the contributors to [HodgeConjecture](https://github.com/Paul-Lez/HodgeConjecture) (which itself adapts [sphere-six-complex](https://github.com/deancureton/sphere-six-complex) and [mathlib4](https://github.com/leanprover-community/mathlib4)) for their Lean statement of the Hodge conjecture, which was used for the Comparator challenge.

## Comparator links

| Result | Comparator statement |
| --- | --- |
| Rational Hodge classes on CM abelian varieties are algebraic | [Challenge.lean](../ComparatorChallenges/HodgeConjectureCMAbelianVarieties/Challenge.lean) |

## fontes-t270/openai-math/excertos/378.excerto.txt

THE EXPONENTIAL TIME HYPOTHESIS IS FALSE
OPENAI
Abstract. We give a deterministic algorithm for exactly counting the satisfying assignments of
an arbitrary k-CNF formula. For every fixed k ⩾ 2, on a formula with n variables and m clauses,
our algorithm uses space and runs in time m)Ok (1) 2 n/(log n) 1 +o(1) . Our algorithm
2
polyk(n, m) (n +
refutes the Exponential Time Hypothesis (ETH), which postulates that deciding 3-SAT on n variables
[... linhas omitidas 14-71 do texto integral ...]
2 OPENAI
Theorem 1.1. For each fixed k ⩾ 2, there exists a deterministic algorithm that, given a k-CNF F
on n ⩾ 20 declared variables with m clauses, computes #F as defined in (1.1) in
√
(n + m)Ok(1)2Ok(n log log n/ log n)
bit operations and (n + m)Ok(1) bits of space. For each fixed D > 0, its running time on inputs with
m ⩽ Dn is √
(n + m)Ok,D(1)2Ok,D(n/ log n).
The rational interpolation argument in Section 6.4 gives the weaker exponent Ok(ρ(n)), where
n(log log n)2 n
ρ(n) = √ = .
log n 1 +o(1)
[... linhas omitidas 93-133 do texto integral ...]
probability. □
Note that runtime bounds of the form 2o(n) do not transfer under general polynomial-time
reductions (2no(1) would be needed for this), so our result does not imply that general NP problems
admit subexponential time algorithms. However we do obtain subexponential time algorithms for
counting graph colorings and perfect matchings.
Corollary 1.3. On simple graphs with v vertices and e edges, the number of independent sets and,
for each fixed q ⩾ 2, the number of proper q-colorings can be computed deterministically in 2o(v) time
and polyq(v, e) space. The number of perfect matchings can be computed deterministically in 2o(v+e)
time and poly(v, e) space.
THE EXPONENTIAL TIME HYPOTHESIS IS FALSE 3
[... linhas omitidas 147-171 do texto integral ...]
decidable in deterministic time 2O(n) with an NP oracle.
Corollary 1.4. Let CL(n) be the minimum number of noninput gates in a circuit computing L on
{0, 1}n, allowing arbitrary Boolean gates of fan-in at most two and unrestricted fan-out. There exist
a language L ∈ ENP and a constant c > 0 such that
CL(n) > c n log n for infinitely many n. (1.2)
[... linhas omitidas 181-260 do texto integral ...]
Theorem 1.1 refutes ETH, SETH, Gap-ETH, and NSETH. Indeed, testing whether the exact count
is positive or zero decides both satisfiability and unsatisfiability in deterministic 2o(n)(n+m)Ok(1) time
for every fixed k; deciding satisfiability also solves the Gap-ETH promise problem. The deterministic
algorithm also refutes the bounded-error randomized versions of ETH [DHM+14, Section 1] and
SETH [CDL+16, Definition 2.1], and of Gap-ETH. It does not conflict with unconditional exponential
lower bounds for restricted proof systems such as regular resolution [BI13]. In 2016, Ryan Williams
refuted the Merlin–Arthur version of SETH (MA-SETH) by giving a protocol that certifies k-CNF
unsatisfiability in 2n/2 poly(n, m) time [Wil16, Theorem 3.3].
[... linhas omitidas 273-307 do texto integral ...]
Our refutation of ETH and SETH removes one basis for the hardness claims above. Some
of the same lower bounds follow from weaker hypotheses that may still hold. For example, the
lower bounds for longest common subsequence and regular-expression matching follow from the
Orthogonal Vectors Conjecture (OVC) [BK15, BI16]. OVC asserts that for every fixed ε > 0, no
O(N 2−ε poly(d))-time algorithm can decide whether two sets of N Boolean vectors of dimension
d contain an orthogonal pair, one vector from each set. The reduction from SAT to Orthogonal
Vectors shows that SETH implies OVC [Wil05, VW19]. The lower bounds for Fréchet distance,
graph diameter approximation, and the treewidth dependence of Independent Set and Dominating
Set also follow from the hypothesis that unrestricted CNF-SAT admits no 2(1−δ)n poly(n, m)-time
algorithm for any constant δ > 0 [Bri14, RV13, LMS18]. Theorem 1.1 gives a running-time guarantee
for each fixed clause width k, while this hypothesis allows the width to grow with n.
To obtain a faster algorithm for a target problem from our SAT algorithm, we need a reduction in
the other direction, from that problem to fixed-width SAT, that controls the number of variables.
Set Splitting with sets of size at most k has such a reduction [CDL+16, Observation 3.6]: use one
Boolean variable per element to specify its side of the split. For each set, one clause requires at least
[... linhas omitidas 324-412 do texto integral ...]
Theorem 1.1 invites a renewed search for algorithms for problems whose known hardness results
relied on ETH or SETH. The examples in Section 1.1.3 suggest both immediate consequences and
problems for which new algorithmic ideas are needed.
[... linhas omitidas 417-3623 do texto integral ...]
Appendix C. Additional Consequences of Refuting ETH
Theorem 1.1 gives a circuit lower bound and subexponential-time algorithms for inverting Boolean
maps with constant output locality. The fixed-density case gives the quantitative circuit lower bound
in Corollary 1.4. Both circuit arguments use only the decision version of our 3-SAT algorithm. Exact
preimage counting uses its full counting guarantee.
C.1. Circuit lower bounds for ENP. For the qualitative bound below, write SIZE(O(n)) for the
languages having nonuniform circuits with O(n) bounded-fan-in AND, OR, and NOT gates.
Corollary C.1. We have
ENP ⊈ SIZE(O(n)).
Proof. Williams proved that if ETH is false, then ENP does not have linear-size circuits [Wil13,
Theorem 6.1]. Apply this implication to the deterministic subexponential-time 3-SAT algorithm

## fontes-t270/openai-math/SHA256SUMS-downloads.txt

080badcb677fb80be0e695c21a8ec88bcb3a46dd3e3078ca10061e6b289be175 *CONTENTS.md
6cb7f0e387b67c051227c6ba27aca87ee82d9dd2530b6452b86b8681a2e2743a *README.md
ac688a38eb9afdb1f3c339c1df251cdb1aa7d8f18067b3ce5d668a96d690f5fb *history.md
c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4 *LICENSE
b8e7072ab9ac195a290110d78c3a3497608ce76ac5b67d307685f38408299b39 *lean/formalization.yaml
a2f7b390d6308997350b903be02c40a1227ebd2b9376982da528574500531f79 *lean/docs/378.md
14165b08face95c3497cb67370cc01705bd887ef87c53c1a692e0463b2e171e2 *lean/docs/032.md
5b1612dc2eebb2cad5b4cbe62d1fed2982f01ab1908c26f70010a651487e8123 *378-paper.pdf
a40b8829123b44bd9cfb589e5afa856b0018dc8cb36de36fa79e4315a03fe506 *378-preprint-README.md
e7e673b570e2c0d12c10a560300997acb756bcb8e0bdd959c7d30f30f27af57c *378-paper.layout.txt (pdftotext -layout -enc UTF-8, nao congelado)

## fontes-t270/openai-math/comparacao/seis-familias.txt

# conferencia: familias 003, 007, 011, 012, 021, 026 de openai/math, fd4aeeb2 -> 7ef5c0cc (T-270, cientifico-T270-s1, 2026-10-26)

## A. extrato de CONTENTS.md (nivel do texto)
comando: node fontes-t225/scripts/familias.js <CONTENTS.md de 7ef5c0cc5ca4> 003 007 011 012 021 026 | sha256sum
novo : 62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd  (7743 bytes)
antigo: 62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd  (7743 bytes)  (fontes-t225/openai-math/CONTENTS-familias.txt, extraido de fd4aeeb2)
cmp: IDENTICOS
sha256 do CONTENTS.md integral de 7ef5c0cc5ca4: 080badcb677fb80be0e695c21a8ec88bcb3a46dd3e3078ca10061e6b289be175

## B. extrato de lean/formalization.yaml (as 10 configs usadas por T-225)
comando: node fontes-t225/scripts/formaliz.js <formalization.yaml> QuasiRiemannHypothesis DirichletSevenEighths HeckeSevenEighths SiegelZeros OrdinaryElliott OrdinaryTwoPointCorrelations JointDickman Jacobsthal JacobsthalImproved PrimeGaps | sha256sum
novo : 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c
antigo: 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c  (fontes-t225/openai-math/formalization-extrato.yaml)

## C. hunks de CONTENTS.md entre os dois commits e posicao das familias (controle positivo)
comando: git diff -U0 fd4aeeb2ee4f 7ef5c0cc5ca4 -- CONTENTS.md | grep -E '^@@'   (clone --filter=blob:none --no-checkout, GNU grep 3.0, git 2.47.1.windows.2)
@@ -3 +3 @@
@@ -755 +755 @@ We prove Uchida's conjec
@@ -1963 +1963,10 @@ We prove the three-
@@ -9139,0 +9149,16 @@ We prove a unifor
linha inicial de cada familia em CONTENTS.md novo (awk sobre '^**NNN. '): 003=66 007=166 011=266 012=300 021=570 026=650 | 032=755 079=1963 378=9154; proxima familia apos 026 = 027 em 666
leitura: hunks em 3 (contagem 721/373), 755 (032), 1963 (079), 9149-9164 (378 nova); nenhum em 66-181, 266-315, 570-585, 650-665. Os hunks em 755, 1963 e 9149 reencontram 032, 079 e 378: o instrumento enxerga mudanca de familia.

## fontes-t270/openai-math/comparacao/arvore-fd4aeeb2-7ef5c0cc.txt

# conferencia: diff de arvore openai/math fd4aeeb2 -> 7ef5c0cc (T-270, cientifico-T270-s1, 2026-10-26)

motor: git 2.47.1.windows.2; GNU grep 3.0. Clone sem blobs: git clone --filter=blob:none --no-checkout https://github.com/openai/math ; HEAD = 7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a
comando: git diff --name-status fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb 7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a > diff.txt
denominador: 40615 caminhos alterados ( 40569 A 46 M ); sem D (nenhum caminho removido). Comparar so por nome de caminho: o conteudo de arquivos fora de CONTENTS/formalization nao foi lido.

## busca dos caminhos das seis familias (003, 007, 011, 012, 021, 026)
comando: grep -E -c '<padrao>' diff.txt
padrao: Quasi-Riemann|Landau-Siegel|Ordinary-two-point|Weighted-Dilation|Poisson-Dirichlet|Prime-Predecessors|joint-Dickman|Jacobsthal|large-prime-gaps|lean/docs/(003|007|011|012|021|026)\.|ComparatorChallenges/(QuasiRiemannHypothesis|DirichletSevenEighths|HeckeSevenEighths|SiegelZeros|OrdinaryElliott|OrdinaryTwoPointCorrelations|JointDickman|Jacobsthal|JacobsthalImproved|PrimeGaps)\.
resultado: 0 caminhos
controle positivo, mesma varredura (diff.txt, mesmo grep): 'Exponential-Time-Hypothesis' = 6; 'Local-smoothing' = 25; 'lean/docs/(032|079|378)\.md' = 3

## diretorios de preprints tocados (grep 'preprints/' diff.txt | cut -d/ -f2 | sort -u)
- Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026 (25 caminhos)
- The-Exponential-Time-Hypothesis-is-False-October-25-2026 (6 caminhos)
- The-maximum-number-of-mutually-unbiased-bases-in-dimension-six-September-24-2026 (310 caminhos)

## caminhos modificados (M) fora de lean/OAI e lean/ComparatorChallenges (grep '^M' diff.txt | grep -v -E 'lean/(OAI|ComparatorChallenges)/')
M	CONTENTS.md
M	README.md
M	history.md
M	lean/OAI.lean
M	lean/docs/027.md
M	lean/docs/066.md
M	lean/docs/195.md
M	lean/docs/237.md
M	lean/docs/301.md
M	lean/formalization.yaml
M	lean/lakefile.lean
M	overview.pdf
M	overview.tex
M	preprints/The-maximum-number-of-mutually-unbiased-bases-in-dimension-six-September-24-2026/README.md

## lean/docs tocados (grep 'lean/docs/' diff.txt)
M	lean/docs/027.md
A	lean/docs/032.md
M	lean/docs/066.md
A	lean/docs/079.md
M	lean/docs/195.md
M	lean/docs/237.md
M	lean/docs/301.md
A	lean/docs/378.md

## fontes Lean das seis familias (diretorios dos 'file:' de fontes-t225/openai-math/formalization-extrato.yaml: DirichletL, Jacobsthal, SiegelZeros)
comando: grep -E -c 'lean/OAI/NumberTheory/(DirichletL|Jacobsthal|SiegelZeros)/' diff.txt  -> 0
controle positivo (existencia no commit antigo, mesma raiz): git ls-tree -r --name-only fd4aeeb2ee4f -- lean/OAI/NumberTheory | grep -E -c 'lean/OAI/NumberTheory/(DirichletL|Jacobsthal|SiegelZeros)/' -> 4051
controle positivo (a varredura enxerga adicao em lean/OAI/NumberTheory): grep -c '^A.*lean/OAI/NumberTheory/PadicHodge/' diff.txt -> 4921
leitura: nenhum arquivo Lean das fontes das seis familias mudou por nome de caminho; as 5784 adicoes em lean/OAI/NumberTheory sao de outras subpastas (PadicHodge 4921, ArithmeticGroups 612, ...) e pertencem a familia 032 (Hodge CM) so por inferencia do nome - nao lido.

## fontes-t270/varreduras/COMANDOS.md

# varreduras de presenca no projeto (T-270, cientifico-T270-s1, 2026-10-26)

Motor: `rg-harness` (ripgrep 14.1.1, embutido no executavel do Claude Code; `busca-literal.js motor`), com reconferencia JavaScript das linhas devolvidas (`linhas_divergentes` = 0 nas tres). Nunca `grep -i -F`.
Cada `.json` abaixo e a saida integral do comando, como `busca-literal.js` a devolve. Os `hits` carregam arquivo, linha e trecho.

**Denominador (igual nas tres):** 2156 arquivos legiveis varridos nas 7 raizes; 82 ilegiveis nao varridos (36 `.pdf` e 46 `.png`, contados por extensao sobre `arquivos_ilegiveis`). **Nao varrido:** `research/tarefas/`, `research/oportunidades/`, `research/governanca/`, `research/revisoes/`, `research/contexto/`, `research/avaliacoes/`, `research/entregas/`, `research/projecoes/`, `research/rodadas/`, `research/zeladoria/`, `research/migracao/`, `research/testes/`, `lib/`, `public/`, `test/`, codigo C/CUDA do projeto e os PDF/PNG ilegiveis. O resultado vale so para as 7 raizes e para as grafias listadas.

**Controle positivo.** `busca-literal.js` so emite o campo `controle_positivo` quando o total de hits e zero; nas tres houve hits e o campo e `null`. O instrumento estava lendo: na varredura 1, os termos de controle `muralha` e `NP-hard` foram reencontrados nos arquivos varridos, e `muralha` aparece em `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md` (l.35 e l.143), arquivo do controle declarado; as varreduras 2 e 3 reencontraram outros termos do mesmo comando (`abelian`, `lower bound`) nas mesmas raizes. Um termo com zero hit convive, na mesma execucao, com termos que acharam hits.

## varredura-1-eth-sat.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo '\bETH\b' --termo 'SETH' --termo 'Exponential Time Hypothesis' --termo 'tempo exponencial' --termo '#SAT' --termo '\bk-SAT\b' --termo '\b3-SAT\b' --termo '\bSAT\b' --termo 'NP-hard' --termo 'NP-dif' --termo 'NP-complet' --termo 'muralha' --termo 'subexponencial' --termo 'sub-exponencial' --em research/linhagens --em research/evidencias --em research/labs --em research/objetivos --em artigos --em fontes-legadas --em fontes-t225/git --max-hits 5000 --controle "muralha::research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md" --controle "NP-hard::research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md"
```

arquivos varridos: 2156; ilegiveis: 82; total de hits: 147. Hits e arquivos distintos por termo (zero = termo sem hit nesta varredura):

| termo (regex) | hits | arquivos |
|---|--:|--:|
| `\bETH\b` | 0 | 0 |
| `SETH` | 1 | 1 |
| `Exponential Time Hypothesis` | 0 | 0 |
| `tempo exponencial` | 3 | 3 |
| `#SAT` | 0 | 0 |
| `\bk-SAT\b` | 4 | 3 |
| `\b3-SAT\b` | 1 | 1 |
| `\bSAT\b` | 100 | 28 |
| `NP-hard` | 6 | 3 |
| `NP-dif` | 6 | 4 |
| `NP-complet` | 2 | 2 |
| `muralha` | 4 | 3 |
| `subexponencial` | 0 | 0 |
| `sub-exponencial` | 20 | 13 |

## varredura-2-hodge-kakeya.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo 'Hodge' --termo 'abelian' --termo 'abeliana' --termo 'Kakeya' --termo 'Bochner' --termo 'local smoothing' --termo 'Tate conjecture' --em research/linhagens --em research/evidencias --em research/labs --em research/objetivos --em artigos --em fontes-legadas --em fontes-t225/git --max-hits 5000
```

arquivos varridos: 2156; ilegiveis: 82; total de hits: 82. Hits e arquivos distintos por termo (zero = termo sem hit nesta varredura):

| termo (regex) | hits | arquivos |
|---|--:|--:|
| `Hodge` | 0 | 0 |
| `abelian` | 50 | 27 |
| `abeliana` | 24 | 15 |
| `Kakeya` | 0 | 0 |
| `Bochner` | 0 | 0 |
| `local smoothing` | 0 | 0 |
| `Tate conjecture` | 8 | 5 |

## varredura-3-pnp-circuit.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo 'P *(=|≠|!=|vs\.?|versus) *NP' --termo 'NP *(≠|!=) *P' --termo 'time hypothesis' --termo 'lower bound' --termo 'cota inferior' --termo 'circuit' --termo 'circuito' --em research/linhagens --em research/evidencias --em research/labs --em research/objetivos --em artigos --em fontes-legadas --em fontes-t225/git --max-hits 5000
```

arquivos varridos: 2156; ilegiveis: 82; total de hits: 106. Hits e arquivos distintos por termo (zero = termo sem hit nesta varredura):

| termo (regex) | hits | arquivos |
|---|--:|--:|
| `P *(=|≠|!=|vs\.?|versus) *NP` | 2 | 2 |
| `NP *(≠|!=) *P` | 0 | 0 |
| `time hypothesis` | 0 | 0 |
| `lower bound` | 40 | 14 |
| `cota inferior` | 5 | 4 |
| `circuit` | 35 | 12 |
| `circuito` | 24 | 8 |

## Leitura (juizo do executor, nao saida de comando)

- `ETH` (palavra inteira, sem caixa) e `Exponential Time Hypothesis`: zero hits nas 7 raizes. O unico hit de `SETH` e em `svmult.cls` (classe LaTeX de terceiros dentro de `artigos/_outros-do-legado/labs/sato_tate_vertical_cliques/`), nao e a hipotese.
- `Hodge`, `Kakeya`, `Bochner` e `local smoothing`: zero hits. Os hits de `Tate conjecture` sao de `Sato-Tate conjecture` (a regex e sem caixa e casa o sufixo); os de `abelian` sao grupos abelianos ou superficies abelianas na ponte Langlands, nao a conjectura de Hodge.
- Zero nestas raizes nao e ausencia no projeto inteiro: ver o nao varrido acima.

## fontes-t270/varreduras/varredura-1-eth-sat.json

{
  "motor": "rg-harness",
  "motor_versao": "ripgrep 14.1.1 (rev eecfd55deb)",
  "motor_porque": "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar",
  "semantica_matcher": "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
  "paridade_bidirecional_aferida": false,
  "consultas": [
    "\\bETH\\b",
    "SETH",
    "Exponential Time Hypothesis",
    "tempo exponencial",
    "#SAT",
    "\\bk-SAT\\b",
    "\\b3-SAT\\b",
    "\\bSAT\\b",
    "NP-hard",
    "NP-dif",
    "NP-complet",
    "muralha",
    "subexponencial",
    "sub-exponencial"
  ],
  "modo": "regex",
  "ignorar_caso": true,
  "raizes": [
    "research/linhagens",
    "research/evidencias",
    "research/labs",
    "research/objetivos",
    "artigos",
    "fontes-legadas",
    "fontes-t225/git"
  ],
  "arquivos_declarados": [],
  "arquivos_varridos": 2156,
  "arquivos_ilegiveis": [
    "artigos/06_tensorial_uniformity/en/main.pdf",
    "artigos/07_selberg_duplication/preprint_selberg_duplication.pdf",
    "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.pdf",
    "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/artigo/preprint_cm_resonance.pdf",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.pdf",
    "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/artigo2_fita_laboratorio.pdf",
    "artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/nota_autocorrelacao_hl.pdf",
    "artigos/figuras/fig1_ck_growth.pdf",
    "artigos/figuras/fig1_ck_growth.png",
    "artigos/figuras/fig2_rho_theorem.pdf",
    "artigos/figuras/fig2_rho_theorem.png",
    "artigos/figuras/fig3_angular_dist.pdf",
    "artigos/figuras/fig3_angular_dist.png",
    "artigos/figuras/fig4_m2_thermometer.pdf",
    "artigos/figuras/fig4_m2_thermometer.png",
    "artigos/puzzle135_dossie/dossie_puzzle135.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2022_peisert_complete_subgraphs_arxiv2205.03928.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2023_cliques_orders_three_four_paley_type_arxiv2301.07021.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2020_moments_trace_frobenius_arithmetic_progressions_arxiv2010.15325.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_number_solutions_particular_equation_finite_field.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formula_3_6_crop.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6_700dpi.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2021_hypergeometric_functions_modular_forms_arxiv2101.06303.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_hypergeometric_functions_finite_fields.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p83_corollary_3_14.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p84_theorem_3_15.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p90_theorem_4_9.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p97_theorem_4_37.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-09.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-10.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_06.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_07.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_08.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_09.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_06.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_07.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_08.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_09.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_10.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_11.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kunisky_yu_2023_sos_lower_bound_paley_clique.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_06.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_07.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/yip_2020_clique_number_paley_prime_power_arxiv2004.01175.pdf"
  ],
  "linhas_divergentes": 0,
  "lotes_do_motor": 6,
  "hits": [
    {
      "termo": "\\b3-SAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 27,
      "trecho": "The computational difficulty of constraint satisfaction problems (CSPs) varies dramatically across instances. The phenomenon of \\textit{critical hardness} --- the sharp increase in solver effort near the satisfiability threshold --- has been extensively documented in random ensembles, most notably Random 3-SAT at the critical clause-to-variable ratio $\\alpha_c \\approx 4.267$ \\cite{MSL92,MZKST99,CKT91}."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 27,
      "trecho": "The computational difficulty of constraint satisfaction problems (CSPs) varies dramatically across instances. The phenomenon of \\textit{critical hardness} --- the sharp increase in solver effort near the satisfiability threshold --- has been extensively documented in random ensembles, most notably Random 3-SAT at the critical clause-to-variable ratio $\\alpha_c \\approx 4.267$ \\cite{MSL92,MZKST99,CKT91}."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 48,
      "trecho": "We utilized Google's CP-SAT solver (from OR-Tools) to evaluate the satisfiability of the Modular Covering Problem. For each prime bound $B$ ($n = \\pi(B)$), we monotonically increased $K$, recording the solver status (SAT, UNSAT, or TIMEOUT), wall-clock time, and number of search branches explored. We emphasize that the branch counts reported throughout this paper are properties of the \\textit{solver's search heuristic}, not measures of the problem's intrinsic computational complexity; different solvers or variable orderings would produce different counts."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 89,
      "trecho": "of the same folder says 4~h. So the two limits seem to belong to two different CP-SAT models, but which of them"
    },
    {
      "termo": "\\bk-SAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 126,
      "trecho": "Near $K_{crit}$, the CP-SAT solver exhibits a dramatic increase in search branches. For $B=47$ ($n=15$), the number of branches grows from $\\sim$4,000 at $K=85$ to $\\sim$112,000 at $K=99$ ($K_{crit}$), and the UNSAT proof at $K=100$ requires $\\sim$1,350,000 branches (Figure~\\ref{fig:branches}). This solver effort explosion is qualitatively analogous to the critical slowdown observed in Random K-SAT \\cite{MZKST99}, though we caution that the comparison is structural rather than formal: the parameters $n$ and $K$ in our system do not correspond directly to the variables and clauses of K-SAT."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 126,
      "trecho": "Near $K_{crit}$, the CP-SAT solver exhibits a dramatic increase in search branches. For $B=47$ ($n=15$), the number of branches grows from $\\sim$4,000 at $K=85$ to $\\sim$112,000 at $K=99$ ($K_{crit}$), and the UNSAT proof at $K=100$ requires $\\sim$1,350,000 branches (Figure~\\ref{fig:branches}). This solver effort explosion is qualitatively analogous to the critical slowdown observed in Random K-SAT \\cite{MZKST99}, though we caution that the comparison is structural rather than formal: the parameters $n$ and $K$ in our system do not correspond directly to the variables and clauses of K-SAT."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 131,
      "trecho": "\\caption{Solver search branches (log scale) as a function of $K$ for $B=43$ and $B=47$. The UNSAT proof (cross markers) requires substantially more branches than the hardest SAT instance. Note: branch counts are solver-dependent and reflect heuristic effort, not intrinsic problem complexity.}"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 211,
      "trecho": "The structurally informative metric is the \\textbf{fragility} $F = \\#\\{t : C(t) = 1\\}/K$, the fraction of singly-covered (``vulnerable'') positions. However, we note that $F$ depends on \\textit{which} valid covering is examined; since $\\mathcal{N}(K_{crit}) \\ge 2$, different solutions may have different fragility profiles. The values reported below are for the specific solution returned by the CP-SAT solver and should not be interpreted as structural invariants."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 213,
      "trecho": "For $B = 47$ ($K_{crit} = 99$), the solver-reported fragility fluctuates between 32\\% and 41\\% as $K$ traverses the SAT regime, while the mean redundancy tracks $S_{47} \\approx 1.66$ to within $\\pm 0.03$. At $K_{crit} + 1$, the solver's search tree explodes by $\\sim$27$\\times$ in its exhaustive proof of UNSAT."
    },
    {
      "termo": "\\bk-SAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 216,
      "trecho": "The study of phase transitions in combinatorial optimization originates with Cheeseman, Kanefsky, and Taylor \\cite{CKT91} and was systematized for Random K-SAT by Mitchell, Selman, and Levesque \\cite{MSL92}. The statistical mechanics perspective was developed by Monasson et al.\\ \\cite{MZKST99}. We note that our system differs structurally from Random K-SAT: the constraints are deterministic and periodic, and the control parameter $K$ (interval length) does not correspond directly to the clause-to-variable ratio of K-SAT."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 216,
      "trecho": "The study of phase transitions in combinatorial optimization originates with Cheeseman, Kanefsky, and Taylor \\cite{CKT91} and was systematized for Random K-SAT by Mitchell, Selman, and Levesque \\cite{MSL92}. The statistical mechanics perspective was developed by Monasson et al.\\ \\cite{MZKST99}. We note that our system differs structurally from Random K-SAT: the constraints are deterministic and periodic, and the control parameter $K$ (interval length) does not correspond directly to the clause-to-variable ratio of K-SAT."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 269,
      "trecho": "All scripts (Python and C) used for SAT solving, exact enumeration, and figure generation are available in the companion repository.\\footnote{Repository URL to be provided upon acceptance.}"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 273,
      "trecho": "\\bibitem{MSL92} D.~Mitchell, B.~Selman, H.~Levesque. Hard and easy distributions of SAT problems. \\textit{Proc.\\ AAAI}, pp.~459--465, 1992."
    },
    {
      "termo": "NP-complet",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_isomorfismo_5v/PREPRINT.md",
      "linha": 25,
      "trecho": "The graph isomorphism problem — determining whether two graphs are structurally identical — occupies a unique position in computational complexity, lying between P and NP-complete without being known to belong to either class. Babai's breakthrough [1] placed it in quasi-polynomial time, yet practical algorithms and invariants remain essential for applications in chemistry, network analysis, and machine learning."
    },
    {
      "termo": "NP-complet",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_isomorfismo_5v/preprint.tex",
      "linha": 110,
      "trecho": "computational complexity, lying between~P and NP-complete without"
    },
    {
      "termo": "SETH",
      "arquivo": "artigos/_outros-do-legado/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/paper_source/svmult.cls",
      "linha": 1635,
      "trecho": "\\def\\reversethmheadings{\\def\\@spbegintheorem##1##2##3##4{\\trivlist"
    },
    {
      "termo": "NP-hard",
      "arquivo": "artigos/_outros-do-legado/labs/survey_3_faces_crt/survey_3_faces_crt.tex",
      "linha": 25,
      "trecho": "We present a unified theoretical framework that bounds the structure, selection, and computability of prime numbers under the governance of the Chinese Remainder Theorem (CRT). By conceptualizing the CRT as a structural generator rather than a mere algebraic tool, we demonstrate that prime distribution breaks down into three isomorphic manifestations: (1) Additive Uniformity, scaling as $C_k \\sim k \\log k$; (2) Geometric Resonance, wherein Complex Multiplication (CM) filters candidates via Legendre symbols $(d/q)=+1$ and violates Sato-Tate distributions; and (3) Computational Complexity, mapping the transition of the combinatorial state space from Polynomial to NP-Hard regimes dictated by basin attractors $K \\sim 0.43 \\cdot \\pi^2$. This survey maps the mathematical bridges between continuous additive distributions, geometric selection sieves, and discrete complexity transitions, supported by high-performance computational sieving."
    },
    {
      "termo": "NP-hard",
      "arquivo": "artigos/_outros-do-legado/labs/survey_3_faces_crt/survey_3_faces_crt.tex",
      "linha": 76,
      "trecho": "\\begin{theorem}[NP-Hard Transition]"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/_outros-do-legado/labs/survey_3_faces_crt/survey_3_faces_crt.tex",
      "linha": 77,
      "trecho": "The phase transition from Polynomial navigation (P) to NP-Hard Boolean Satisfiability (SAT) for enumerating $\\Omega_{CM}^*$ occurs exactly when the constraint entropy crosses the critical threshold $K_{crit} \\approx 3$. For deeply constrained spaces, the expected time complexity is:"
    },
    {
      "termo": "NP-hard",
      "arquivo": "artigos/_outros-do-legado/labs/survey_3_faces_crt/survey_3_faces_crt.tex",
      "linha": 77,
      "trecho": "The phase transition from Polynomial navigation (P) to NP-Hard Boolean Satisfiability (SAT) for enumerating $\\Omega_{CM}^*$ occurs exactly when the constraint entropy crosses the critical threshold $K_{crit} \\approx 3$. For deeply constrained spaces, the expected time complexity is:"
    },
    {
      "termo": "NP-hard",
      "arquivo": "artigos/_outros-do-legado/labs/survey_3_faces_crt/survey_3_faces_crt.tex",
      "linha": 87,
      "trecho": "\\item \\textbf{NP-Hard Basin Search:} The V56 CUDA Kangaroo solvers for the 135-bit ECDLP puzzle, proving the exponential bounds dictated by the entropy $K$ in Face C."
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "artigos/03_primorial_cryptanalysis/pt/main.tex",
      "linha": 32,
      "trecho": "\\title{Fatoração Híbrida Primorial: Redução Sub-Exponencial dos Espaços de Chave RSA e ECDLP}"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "artigos/03_primorial_cryptanalysis/pt/main.tex",
      "linha": 97,
      "trecho": "A redução do fator de ramificação converte algoritmos tipicamente enjaulados num perfil de tempo exponencial para um horizonte sub-exponencial muito mais brando, providenciando uma heurística de ataque que não pode ser mitigada aumentando o tamanho da chave, visto que a base primorial $P_k\\#$ pode escalar taticamente em conjunto com o alvo."
    },
    {
      "termo": "tempo exponencial",
      "arquivo": "artigos/03_primorial_cryptanalysis/pt/main.tex",
      "linha": 97,
      "trecho": "A redução do fator de ramificação converte algoritmos tipicamente enjaulados num perfil de tempo exponencial para um horizonte sub-exponencial muito mais brando, providenciando uma heurística de ataque que não pode ser mitigada aumentando o tamanho da chave, visto que a base primorial $P_k\\#$ pode escalar taticamente em conjunto com o alvo."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 268,
      "trecho": "\\section{Experiment~9: CP-SAT Solver and Formal Frontier ($B{=}97$)}"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 271,
      "trecho": "To distinguish heuristic limitations from true combinatorial impossibility, a CP-SAT solver (Google OR-Tools, 8~threads) was applied to the covering problem for $B{=}97$. The model uses $\\sum_{p \\le 97} p = 1060$ Boolean variables with one-hot constraints per prime and coverage constraints per position. Symmetry breaking fixes $\\phi_2 = 0$."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 278,
      "trecho": "200 & 0.4\\,s & SAT \\\\"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 279,
      "trecho": "250 & 62\\,s & SAT \\\\"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 280,
      "trecho": "251 & 70\\,s & SAT \\\\"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 281,
      "trecho": "255 & 9\\,s & SAT \\\\"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 282,
      "trecho": "256 & 670\\,s & SAT \\\\"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 283,
      "trecho": "257 & 713\\,s & SAT \\\\"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 319,
      "trecho": "Our CP-SAT solver independently confirmed this: coverings exist for $K \\le 257$ (SAT), while $K{=}258$ entered timeout after 4~hours---consistent with $j(P_{25}\\#) = 258$ implying no covering of length~258 exists. The annealing heuristic's operational boundary at $K{\\approx}250$ thus underestimates the true combinatorial limit by approximately 7~positions."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 354,
      "trecho": "\\item \\textbf{Experimental evidence, not formal proof.} The annealing-based transitions (e.g., the operational boundary near $K{\\approx}250$ for $B{=}97$) are heuristic. The CP-SAT solver proved $K_{\\mathrm{crit}}(97) \\ge 257$, but the case $K{=}258$ remains open."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 376,
      "trecho": "The CP-SAT solver independently confirmed coverings up to $K{=}257$ for $B{=}97$, consistent with the known Jacobsthal value $h(25) = 258$~\\cite{Hagedorn2009}. The case $K{=}258$ remains open within the computational budget of this study."
    },
    {
      "termo": "muralha",
      "arquivo": "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/dados/resultado_bound_nicolas.md",
      "linha": 33,
      "trecho": "**A Parede:** O rácio $R_k$ decai monotonamente, mas ele não consegue cruzar o limite de $1.0$ porque a \"Massa dos Termos Quadráticos\" ($1/2p^2$) somada à \"Deficiência Termodinâmica de Chebyshev\" atua como um travão inquebrável. O Crivo CRT não permite limites contínuos perfeitos, e essa fricção da \"pixelização\" $\\frac{1}{2p^2}$ é a muralha intransponível de Nicolas!"
    },
    {
      "termo": "NP-dif",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md",
      "linha": 26,
      "trecho": "Quando a curvatura $= 1$ (restrições independentes via CRT), o problema é polinomial. Quando $> 1$ (correlação geométrica), é NP-Difícil. A convergência para 1 prova que os dois crivos são o mesmo objeto em escalas diferentes."
    },
    {
      "termo": "NP-dif",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md",
      "linha": 91,
      "trecho": "1. **Origem da NP-dificuldade = curvatura.** Curvatura = 1 → P (CRT). Curvatura > 1 → NP-Difícil."
    },
    {
      "termo": "muralha",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 22,
      "trecho": "| 1 | **K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅ |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 23,
      "trecho": "| 2 | **K_crit(97) ≥ 257** — confirmado por CP-SAT (vs 250 do annealing) | SAT solver ✅ |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 24,
      "trecho": "| 3 | **Transição abrupta**: K=257 SAT (713s) → K=258 TIMEOUT (4h) | Reproduzível ✅ |"
    },
    {
      "termo": "\\bk-SAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 34,
      "trecho": "1. **Substituição do Randomness**: usar primos como gerador pseudo-aleatório natural (vs Random K-SAT)"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 34,
      "trecho": "1. **Substituição do Randomness**: usar primos como gerador pseudo-aleatório natural (vs Random K-SAT)"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 60,
      "trecho": "- `codigo/` — scripts Python (ortools CP-SAT, annealing)"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md",
      "linha": 2,
      "trecho": "> Documento base para a Lei do Ressonador e Transição de Fase SAT/UNSAT."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md",
      "linha": 11,
      "trecho": "> **A Lei do Ressonador governa a transição SAT→UNSAT na divisibilidade de #E(F_p).**"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md",
      "linha": 12,
      "trecho": "> Primos **ressonantes** ((-3/q)=+1) mantêm SAT por **1 constraint a mais** que não-ressonantes."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 594,
      "trecho": "## 14. Experimento 10 — Solver CP-SAT e Fronteira Formal para B=97"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 596,
      "trecho": "Após a correção dos bugs de indexação, foi executado um experimento auxiliar com solver CP-SAT para distinguir limite heurístico de limite combinatório real. O caso analisado foi B=97, correspondente aos 25 primos até 97, variando K próximo à fronteira operacional observada pelo annealing."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 602,
      "trecho": "| 255 | SAT     |   9 s |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 603,
      "trecho": "| 256 | SAT     | 670 s |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 604,
      "trecho": "| 257 | SAT     | 713 s |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 653,
      "trecho": "Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal. Os resultados são experimentais e dependem da heurística, do limite de iterações e da função de energia. Para provar impossibilidade de cobertura para certos ((B,K)), seria necessário utilizar métodos formais, como busca exaustiva com poda, SAT/ILP ou certificados combinatórios."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 687,
      "trecho": "4. Implementar um solver SAT/ILP para verificar satisfatibilidade de casos como (B=97, K=260), distinguindo falha heurística de impossibilidade real."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 17,
      "trecho": "| 3 | **K_crit(97) ≥ 257** (CP-SAT confirma SAT; K=258 TIMEOUT 4h) | Solver ✅ |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 52,
      "trecho": "| 5 | **Prova UNSAT para K=258** (B=97) — via SAT/ILP com certificado | 🥈 | difícil |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 66,
      "trecho": "| complexidade_np_bacias_crt | Compartilha a escala quadrática K_crit e o solver CP-SAT |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 75,
      "trecho": "- `codigo/` — scripts de annealing, CP-SAT, validação"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md",
      "linha": 1,
      "trecho": "# Proposta P-008: Teorema da Densidade Nula Multidimensional e Decaimento Sub-Exponencial"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md",
      "linha": 20,
      "trecho": "A taxa de decaimento não é puramente exponencial de taxa fixa, mas sim sub-exponencial rápida. Para escalas estendidas $N \\le 120$, a taxa local $\\lambda_N = - \\frac{\\ln(d(N)/d(20))}{N-20}$ cai de $0.0530$ ($N=40$) para $0.0264$ ($N=120$), o que refuta a exponencialidade pura. A curva ajusta-se a uma lei de potência de alta ordem do tipo:"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md",
      "linha": 26,
      "trecho": "2. Demonstração empírica da divergência de $\\lambda_N$ que comprova o caráter sub-exponencial do decaimento."
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md",
      "linha": 34,
      "trecho": "- **Refutação do Modelo Exponencial Simples:** A auditoria expandida até $N=120$ revelou que a taxa exponencial $\\lambda$ cai pela metade entre $N=40$ e $N=120$, o que obrigou a suavização do claim original de \"taxa puramente exponencial\" para \"decaimento rápido sub-exponencial governado por lei de potência $O(N^{-1.44})$\"."
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md",
      "linha": 121,
      "trecho": "| [P-008 PROPOSTA.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/propostas/P-008_densidade_nula_multidimensional/PROPOSTA.md) | Decaimento sub-exponencial trinomial — escala estendida a $N=120$ nesta sessão |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 116,
      "trecho": "| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As \"3 frentes unificadas\" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo \"governa\" afirma causalidade que evidência de correlação não autoriza | 15/mai |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 135,
      "trecho": "| C-086 | SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL | ✅ | `src/r3_10_sat_fwl.py` | 30/mai |"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 205,
      "trecho": "| C-073 | Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.44})$: $41.6\\% \\to 1.53\\%$ em 12 escalas monotônicas | ✅ | `25_densidade_nula_3d.py`, 302.621 elementos em N=120 | 26/mai |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/ROADMAP.md",
      "linha": 68,
      "trecho": "| OP-016 | Teorema de Ramsey e Grafos de Paley (Clique Máximo) | C | ✅ CONCLUÍDA — Repulsão R3, multiscale validada, SAT+FWL finalizado, arquivado | 30/mai |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/ROADMAP.md",
      "linha": 80,
      "trecho": "| OP-008 | Completar NP/SAT com B>97 | C | 🔄 Migrado para OP-015 | 15/mai |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md",
      "linha": 7,
      "trecho": "pode ser transcrita como um **Sistema de Equações Simultâneas** sobre a base bi-radix no corpo de Galois de dois elementos ($\\text{GF}(2)$). Isso permite enquadrar o problema em termos de álgebra linear booleana e solvers de satisfiabilidade (SAT)."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md",
      "linha": 78,
      "trecho": "2. **Resolução via SAT Solvers:**"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md",
      "linha": 79,
      "trecho": "Como a lógica de circuitos XOR, AND e OR é completamente representável em Forma Normal Conjuntiva (CNF), a equação pode ser codificada em formato DIMACS CNF. SAT solvers modernos (utilizando CDCL - *Conflict-Driven Clause Learning*) conseguem resolver esse tipo de estrutura triangular forçada rapidamente por propagação de unit-clauses e aprendizagem de conflitos, deduzindo bits das folhas para a raiz e eliminando ramos inconsistentes de forma dedutiva em vez de computacional."
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "fontes-legadas/brain/shared/teorias/licoes_gnfs_matrioska.md",
      "linha": 3,
      "trecho": "O **GNFS (General Number Field Sieve)** é o atual detentor do recorde mundial para fatoração RSA. Enquanto nossos métodos Diofantinos clássicos operam em tempo exponencial $O(\\sqrt{N})$, o GNFS quebrou essa barreira atingindo complexidade sub-exponencial."
    },
    {
      "termo": "tempo exponencial",
      "arquivo": "fontes-legadas/brain/shared/teorias/licoes_gnfs_matrioska.md",
      "linha": 3,
      "trecho": "O **GNFS (General Number Field Sieve)** é o atual detentor do recorde mundial para fatoração RSA. Enquanto nossos métodos Diofantinos clássicos operam em tempo exponencial $O(\\sqrt{N})$, o GNFS quebrou essa barreira atingindo complexidade sub-exponencial."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md",
      "linha": 9,
      "trecho": "> **A Lei do Ressonador governa a transição SAT→UNSAT na divisibilidade de #E(F_p).**"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md",
      "linha": 10,
      "trecho": "> Primos **ressonantes** ((-3/q)=+1) mantêm SAT por **1 constraint a mais** que não-ressonantes."
    },
    {
      "termo": "NP-hard",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md",
      "linha": 94,
      "trecho": "- Enumeração de cliques é NP-hard em geral; viável apenas para n pequeno"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md",
      "linha": 56,
      "trecho": "*A transição SAT→UNSAT de partições primoriais governada por CM.*"
    },
    {
      "termo": "NP-dif",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md",
      "linha": 60,
      "trecho": "* A NP-dificuldade de encontrar o Clique Máximo (C-021) emerge geometricamente quando as restrições locais (adélicas) introduzem curvatura não-nula, impedindo o alinhamento perfeito do CRT."
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "fontes-t225/git/brain-README.md",
      "linha": 65,
      "trecho": "* **Resultados e Limitações:** A topologia restritiva da matriz primorial aniquila **~98%** do espaço de busca em matrizes vulneráveis. Motores *Torus* aniquilaram chaves RSA fracas de 39 dígitos em milissegundos. **Contudo**, o ataque baseia-se fortemente na vizinhança topológica da raiz quadrada. Para chaves modernas geradas corretamente (onde P e Q habitam domínios distantes e caóticos), a redução para sub-exponencial não é suficiente para quebrar chaves de 2048-bits sem clusters hiper-massivos."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "fontes-t225/git/brain-README.md",
      "linha": 148,
      "trecho": "| **C** | **Transição de Fase NP**: Delimitação de barreiras SAT→UNSAT em cascatas CRT. | `codigo/analise_z2.py`<br>`codigo/orquestrador_transicao_fase.py` |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/evidencias/brain/C-020/evidencia.md",
      "linha": 28,
      "trecho": "> Transição NP×CM: Lei Ressonador governa SAT→UNSAT"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/evidencias/brain/C-020/evidencia.md",
      "linha": 40,
      "trecho": "`brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As \"3 frentes unificadas\" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo \"governa\" afirma causalidade que evidência de correlação não autoriza"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/evidencias/brain/C-020/evidencia.md",
      "linha": 74,
      "trecho": "afirma dela (\"governa SAT→UNSAT\"); e o apoio vem da conta exata, não da saída."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/evidencias/brain/C-020/evidencia.md",
      "linha": 75,
      "trecho": "- *Registrado pela saída, não apoiado: a transição SAT→UNSAT.* A saída dá `K_crit` dos"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/evidencias/brain/C-020/evidencia.md",
      "linha": 148,
      "trecho": "célula do legado cita, *\"Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)\"*"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/evidencias/brain/C-073/evidencia.md",
      "linha": 28,
      "trecho": "> Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.44})$: $41.6\\% \\to 1.53\\%$ em 12 escalas monotônicas"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/evidencias/brain/C-086/evidencia.md",
      "linha": 28,
      "trecho": "> SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md",
      "linha": 40,
      "trecho": "> **A Lei do Ressonador governa a transição SAT→UNSAT na divisibilidade de #E(F_p).**"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md",
      "linha": 41,
      "trecho": "> Primos **ressonantes** ((-3/q)=+1) mantêm SAT por **1 constraint a mais** que não-ressonantes."
    },
    {
      "termo": "NP-hard",
      "arquivo": "research/linhagens/ipr/IPR-h5-indexacao-combinadic-cliques.md",
      "linha": 125,
      "trecho": "- Enumeração de cliques é NP-hard em geral; viável apenas para n pequeno"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/lgb/LGB-impacto-gaitsgory-completo.md",
      "linha": 87,
      "trecho": "*A transição SAT→UNSAT de partições primoriais governada por CM.*"
    },
    {
      "termo": "NP-dif",
      "arquivo": "research/linhagens/lgb/LGB-impacto-gaitsgory-completo.md",
      "linha": 91,
      "trecho": "* A NP-dificuldade de encontrar o Clique Máximo (C-021) emerge geometricamente quando as restrições locais (adélicas) introduzem curvatura não-nula, impedindo o alinhamento perfeito do CRT."
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/linhagens/prp/PRP-propostas-arquivadas-p-008-densidade-nula-multidimensional-proposta.md",
      "linha": 32,
      "trecho": "# Proposta P-008: Teorema da Densidade Nula Multidimensional e Decaimento Sub-Exponencial"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/linhagens/prp/PRP-propostas-arquivadas-p-008-densidade-nula-multidimensional-proposta.md",
      "linha": 51,
      "trecho": "A taxa de decaimento não é puramente exponencial de taxa fixa, mas sim sub-exponencial rápida. Para escalas estendidas $N \\le 120$, a taxa local $\\lambda_N = - \\frac{\\ln(d(N)/d(20))}{N-20}$ cai de $0.0530$ ($N=40$) para $0.0264$ ($N=120$), o que refuta a exponencialidade pura. A curva ajusta-se a uma lei de potência de alta ordem do tipo:"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/linhagens/prp/PRP-propostas-arquivadas-p-008-densidade-nula-multidimensional-proposta.md",
      "linha": 57,
      "trecho": "2. Demonstração empírica da divergência de $\\lambda_N$ que comprova o caráter sub-exponencial do decaimento."
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/linhagens/prp/PRP-propostas-arquivadas-p-008-densidade-nula-multidimensional-proposta.md",
      "linha": 65,
      "trecho": "- **Refutação do Modelo Exponencial Simples:** A auditoria expandida até $N=120$ revelou que a taxa exponencial $\\lambda$ cai pela metade entre $N=40$ e $N=120$, o que obrigou a suavização do claim original de \"taxa puramente exponencial\" para \"decaimento rápido sub-exponencial governado por lei de potência $O(N^{-1.44})$\"."
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/linhagens/prp/PRP-propostas-arquivadas-p-009-hecke-eisenstein-m2-scale10-proposta.md",
      "linha": 152,
      "trecho": "| [P-008 PROPOSTA.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/propostas/P-008_densidade_nula_multidimensional/PROPOSTA.md) | Decaimento sub-exponencial trinomial — escala estendida a $N=120$ nesta sessão |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-10-12 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232); aplicado por integrador-T232-s2 | extensao | l.604-613, 653, 669, 687 do original tratam K_crit(97)=257 como hipotese plausivel com prova de UNSAT para K=258 pendente; Ziller 2019 Tab. 2 (l.544 do integral) e Ziller-Morack 2017 Tab. 1 (l.1323), pre-prints arXiv lidos por extrato, publicam j(P_25)=258, logo K_crit(97)=257 pela ponte K_crit(B)=j(P_pi(B))-1 (definicao de Bacias §2; codigo do CP-SAT nao auditado); nota datada registra a perda de precedencia da hipotese e dos itens de trabalho futuro, sem retratar K_crit(97)>=257 nem afirmar certificado de UNSAT do lab; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | ea5cd7a112a1 |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 44,
      "trecho": ">   tabela do draft da Frente C (l.68) e do relato do lab (K = 257 SAT, K = 258 TIMEOUT: Bacias l.604-605)."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 45,
      "trecho": "> - **O que perde precedência.** Tratar como aberta a questão do valor: a l.613 (*\"A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258\"*) trata como hipótese o valor que a tabela publica; a l.669 (*\"Comparação com literatura. É necessário comparar os resultados com valores conhecidos da função de Jacobsthal\"*) tem, para K_crit(97), a resposta em Ziller Tab. 2 e Ziller–Morack Tab. 1; a l.687 (*\"Implementar um solver SAT/ILP para verificar satisfatibilidade de casos como (B=97, K=260)\"*) pede o que a tabela já dá, pois com K_crit(97) = 257 não existe cobertura de comprimento 258 nem 260 (uma cobertura de K posições restringe-se a uma de 257). A l.653 (*\"Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal.\"*) continua exata e não é tocada."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 48,
      "trecho": ">   afirma que o obteve. O código do CP-SAT não foi auditado; o relato é **compatível** com a tabela, não a"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 661,
      "trecho": "## 14. Experimento 10 — Solver CP-SAT e Fronteira Formal para B=97"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 663,
      "trecho": "Após a correção dos bugs de indexação, foi executado um experimento auxiliar com solver CP-SAT para distinguir limite heurístico de limite combinatório real. O caso analisado foi B=97, correspondente aos 25 primos até 97, variando K próximo à fronteira operacional observada pelo annealing."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 669,
      "trecho": "| 255 | SAT     |   9 s |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 670,
      "trecho": "| 256 | SAT     | 670 s |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 671,
      "trecho": "| 257 | SAT     | 713 s |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 720,
      "trecho": "Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal. Os resultados são experimentais e dependem da heurística, do limite de iterações e da função de energia. Para provar impossibilidade de cobertura para certos ((B,K)), seria necessário utilizar métodos formais, como busca exaustiva com poda, SAT/ILP ou certificados combinatórios."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 754,
      "trecho": "4. Implementar um solver SAT/ILP para verificar satisfatibilidade de casos como (B=97, K=260), distinguindo falha heurística de impossibilidade real."
    },
    {
      "termo": "NP-dif",
      "arquivo": "research/linhagens/psq/PSQ-c-021-isomorfismo-crivo-clique.md",
      "linha": 57,
      "trecho": "Quando a curvatura $= 1$ (restrições independentes via CRT), o problema é polinomial. Quando $> 1$ (correlação geométrica), é NP-Difícil. A convergência para 1 prova que os dois crivos são o mesmo objeto em escalas diferentes."
    },
    {
      "termo": "NP-dif",
      "arquivo": "research/linhagens/psq/PSQ-c-021-isomorfismo-crivo-clique.md",
      "linha": 122,
      "trecho": "1. **Origem da NP-dificuldade = curvatura.** Curvatura = 1 → P (CRT). Curvatura > 1 → NP-Difícil."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-10-12 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232); aplicado por integrador-T232-s2 | extensao | l.23, 24, 45, 48, 53 do original tratam K_crit(97)=257 como relato do solver com prova de UNSAT para K=258 pendente; Ziller 2019 Tab. 2 e Ziller-Morack 2017 Tab. 1 (pre-prints arXiv, extratos) publicam j(P_25)=258, logo K_crit(97)=257 (ponte de Bacias §2; CP-SAT nao auditado); nota datada registra a perda de precedencia dos itens e do bloqueador da l.53 para o valor, sem retratar nada; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | 657f120af658 |"
    },
    {
      "termo": "muralha",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 35,
      "trecho": "> - **O que o original afirma.** Linha 22: `**K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅`;"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 89,
      "trecho": ">   tabela do draft da Frente C (l.68) e do relato do lab (K = 257 SAT, K = 258 TIMEOUT: Bacias l.604-605)."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 90,
      "trecho": "> - **O que perde precedência.** Tratar como aberta a questão do valor: os itens *\"Prova formal de UNSAT para K=258\"* (l.45) e *\"Comparar com literatura de Jacobsthal, sistemas de cobertura existentes\"* (l.48), e o bloqueador *\"K=258 TIMEOUT não prova UNSAT — precisa de solver mais potente ou certificado\"* (l.53), no que dizem respeito ao valor de K_crit(97): o solver mais potente ou o certificado não são necessários para conhecer o valor, que é o da tabela. A l.23 (*\"K_crit(97) ≥ 257 — confirmado por CP-SAT\"*) e a l.24 (*\"K=257 SAT (713s) → K=258 TIMEOUT (4h)\"*) continuam verdadeiras como relato do lab. Sobre a l.22 e a l.37, ver a nota de T-227, acima."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 93,
      "trecho": ">   afirma que o obteve. O código do CP-SAT não foi auditado; o relato é **compatível** com a tabela, não a"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 105,
      "trecho": "> - **O que não está registrado.** Nenhum log, CSV ou saída de nenhuma das duas corridas existe na árvore do commit `4dcad5c4` (0 caminhos candidatos em 13512 no commit varrido por esta tarefa; `RC-T-241` relata o mesmo sobre toda a história do git, `git log --all --name-only`, não repetido aqui). Ligar 1200 s ao orquestrador é inferência por constante de código; ligar 4 h ao Experimento 10 é por relato em texto. **Não está registrado** que o K = 258 da tabela do draft seja a corrida de 1200 s e não a de 4 h, nem o contrário; os textos da própria Frente C divergem (draft 1200 s; `RESUMO.md` l.24, 4 h). A l.24 (*\"K=257 SAT (713s) → K=258 TIMEOUT (4h)\"*) é a linha da Frente C que contradiz a legenda do draft da mesma frente (1200 s) sem que nenhuma das duas diga qual corrida é; os 713 s e as 4 h são os do Experimento 10 do lab"
    },
    {
      "termo": "muralha",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 143,
      "trecho": "| 1 | **K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅ |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 144,
      "trecho": "| 2 | **K_crit(97) ≥ 257** — confirmado por CP-SAT (vs 250 do annealing) | SAT solver ✅ |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 145,
      "trecho": "| 3 | **Transição abrupta**: K=257 SAT (713s) → K=258 TIMEOUT (4h) | Reproduzível ✅ |"
    },
    {
      "termo": "\\bk-SAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 155,
      "trecho": "1. **Substituição do Randomness**: usar primos como gerador pseudo-aleatório natural (vs Random K-SAT)"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 155,
      "trecho": "1. **Substituição do Randomness**: usar primos como gerador pseudo-aleatório natural (vs Random K-SAT)"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 181,
      "trecho": "- `codigo/` — scripts Python (ortools CP-SAT, annealing)"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-10-12 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232); aplicado por integrador-T232-s2 | extensao | l.17, 52, 53, 59, 60 do original tratam K_crit(97)=257 como ja medido pelo solver com UNSAT de K=258 e comparacao com Jacobsthal exatos pendentes; Ziller 2019 Tab. 2 e Ziller-Morack 2017 Tab. 1 (pre-prints arXiv, extratos) publicam j(P_25)=258, logo K_crit(97)=257 (ponte de Bacias §2; CP-SAT nao auditado); nota datada registra a perda de precedencia dos itens e do bloqueador da l.59 para esse ponto, sem retratar nada; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | 49e1aeb40c56 |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 36,
      "trecho": ">   frente *\"Compartilha a escala quadrática K_crit e o solver CP-SAT\"* com `complexidade_np_bacias_crt`,"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 66,
      "trecho": ">   tabela do draft da Frente C (l.68) e do relato do lab (K = 257 SAT, K = 258 TIMEOUT: Bacias l.604-605)."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 70,
      "trecho": ">   afirma que o obteve. O código do CP-SAT não foi auditado; o relato é **compatível** com a tabela, não a"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 115,
      "trecho": "| 3 | **K_crit(97) ≥ 257** (CP-SAT confirma SAT; K=258 TIMEOUT 4h) | Solver ✅ |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 150,
      "trecho": "| 5 | **Prova UNSAT para K=258** (B=97) — via SAT/ILP com certificado | 🥈 | difícil |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 164,
      "trecho": "| complexidade_np_bacias_crt | Compartilha a escala quadrática K_crit e o solver CP-SAT |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 173,
      "trecho": "- `codigo/` — scripts de annealing, CP-SAT, validação"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-resultados-np-cm-transition-2026-05-15.md",
      "linha": 33,
      "trecho": "> Documento base para a Lei do Ressonador e Transição de Fase SAT/UNSAT."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-resultados-np-cm-transition-2026-05-15.md",
      "linha": 42,
      "trecho": "> **A Lei do Ressonador governa a transição SAT→UNSAT na divisibilidade de #E(F_p).**"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/psq/PSQ-resultados-np-cm-transition-2026-05-15.md",
      "linha": 43,
      "trecho": "> Primos **ressonantes** ((-3/q)=+1) mantêm SAT por **1 constraint a mais** que não-ressonantes."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/shd/SHD-fatoracao-sistema-booleano-gf2.md",
      "linha": 38,
      "trecho": "pode ser transcrita como um **Sistema de Equações Simultâneas** sobre a base bi-radix no corpo de Galois de dois elementos ($\\text{GF}(2)$). Isso permite enquadrar o problema em termos de álgebra linear booleana e solvers de satisfiabilidade (SAT)."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/shd/SHD-fatoracao-sistema-booleano-gf2.md",
      "linha": 109,
      "trecho": "2. **Resolução via SAT Solvers:**"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/shd/SHD-fatoracao-sistema-booleano-gf2.md",
      "linha": 110,
      "trecho": "Como a lógica de circuitos XOR, AND e OR é completamente representável em Forma Normal Conjuntiva (CNF), a equação pode ser codificada em formato DIMACS CNF. SAT solvers modernos (utilizando CDCL - *Conflict-Driven Clause Learning*) conseguem resolver esse tipo de estrutura triangular forçada rapidamente por propagação de unit-clauses e aprendizagem de conflitos, deduzindo bits das folhas para a raiz e eliminando ramos inconsistentes de forma dedutiva em vez de computacional."
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/linhagens/shd/SHD-licoes-gnfs-matrioska.md",
      "linha": 34,
      "trecho": "O **GNFS (General Number Field Sieve)** é o atual detentor do recorde mundial para fatoração RSA. Enquanto nossos métodos Diofantinos clássicos operam em tempo exponencial $O(\\sqrt{N})$, o GNFS quebrou essa barreira atingindo complexidade sub-exponencial."
    },
    {
      "termo": "tempo exponencial",
      "arquivo": "research/linhagens/shd/SHD-licoes-gnfs-matrioska.md",
      "linha": 34,
      "trecho": "O **GNFS (General Number Field Sieve)** é o atual detentor do recorde mundial para fatoração RSA. Enquanto nossos métodos Diofantinos clássicos operam em tempo exponencial $O(\\sqrt{N})$, o GNFS quebrou essa barreira atingindo complexidade sub-exponencial."
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md",
      "linha": 142,
      "trecho": "| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | 3 frentes unificadas | 15/mai |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md",
      "linha": 161,
      "trecho": "| C-086 | SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL | ✅ | `src/r3_10_sat_fwl.py` | 30/mai |"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md",
      "linha": 230,
      "trecho": "| C-073 | Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.5})$: $41.6\\% \\to 1.5\\%$ em 12 escalas monotônicas | ✅ | `25_densidade_nula_3d.py`, 302.621 elementos em N=120 | 26/mai |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 169,
      "trecho": "| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As \"3 frentes unificadas\" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo \"governa\" afirma causalidade que evidência de correlação não autoriza | 15/mai |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 188,
      "trecho": "| C-086 | SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL | ✅ | `src/r3_10_sat_fwl.py` | 30/mai |"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 258,
      "trecho": "| C-073 | Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.44})$: $41.6\\% \\to 1.53\\%$ em 12 escalas monotônicas | ✅ | `25_densidade_nula_3d.py`, 302.621 elementos em N=120 | 26/mai |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
      "linha": 105,
      "trecho": "| OP-016 | Teorema de Ramsey e Grafos de Paley (Clique Máximo) | C | ✅ CONCLUÍDA — Repulsão R3, multiscale validada, SAT+FWL finalizado, arquivado | 30/mai |"
    },
    {
      "termo": "\\bSAT\\b",
      "arquivo": "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
      "linha": 117,
      "trecho": "| OP-008 | Completar NP/SAT com B>97 | C | 🔄 Migrado para OP-015 | 15/mai |"
    },
    {
      "termo": "sub-exponencial",
      "arquivo": "research/objetivos/OBJETIVOS.md",
      "linha": 36,
      "trecho": "* **Resultados e Limitações:** A topologia restritiva da matriz primorial aniquila **~98%** do espaço de busca em matrizes vulneráveis. Motores *Torus* aniquilaram chaves RSA fracas de 39 dígitos em milissegundos. **Contudo**, o ataque baseia-se fortemente na vizinhança topológica da raiz quadrada. Para chaves modernas geradas corretamente (onde P e Q habitam domínios distantes e caóticos), a redução para sub-exponencial não é suficiente para quebrar chaves de 2048-bits sem clusters hiper-massivos."
    }
  ],
  "total_hits": 147,
  "controle_positivo": null,
  "conclusao": "147 ocorrencia(s) para as consultas declaradas em 2156 arquivo(s)"
}

## fontes-t270/varreduras/varredura-2-hodge-kakeya.json

{
  "motor": "rg-harness",
  "motor_versao": "ripgrep 14.1.1 (rev eecfd55deb)",
  "motor_porque": "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar",
  "semantica_matcher": "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
  "paridade_bidirecional_aferida": false,
  "consultas": [
    "Hodge",
    "abelian",
    "abeliana",
    "Kakeya",
    "Bochner",
    "local smoothing",
    "Tate conjecture"
  ],
  "modo": "regex",
  "ignorar_caso": true,
  "raizes": [
    "research/linhagens",
    "research/evidencias",
    "research/labs",
    "research/objetivos",
    "artigos",
    "fontes-legadas",
    "fontes-t225/git"
  ],
  "arquivos_declarados": [],
  "arquivos_varridos": 2156,
  "arquivos_ilegiveis": [
    "artigos/06_tensorial_uniformity/en/main.pdf",
    "artigos/07_selberg_duplication/preprint_selberg_duplication.pdf",
    "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.pdf",
    "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/artigo/preprint_cm_resonance.pdf",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.pdf",
    "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/artigo2_fita_laboratorio.pdf",
    "artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/nota_autocorrelacao_hl.pdf",
    "artigos/figuras/fig1_ck_growth.pdf",
    "artigos/figuras/fig1_ck_growth.png",
    "artigos/figuras/fig2_rho_theorem.pdf",
    "artigos/figuras/fig2_rho_theorem.png",
    "artigos/figuras/fig3_angular_dist.pdf",
    "artigos/figuras/fig3_angular_dist.png",
    "artigos/figuras/fig4_m2_thermometer.pdf",
    "artigos/figuras/fig4_m2_thermometer.png",
    "artigos/puzzle135_dossie/dossie_puzzle135.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2022_peisert_complete_subgraphs_arxiv2205.03928.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2023_cliques_orders_three_four_paley_type_arxiv2301.07021.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2020_moments_trace_frobenius_arithmetic_progressions_arxiv2010.15325.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_number_solutions_particular_equation_finite_field.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formula_3_6_crop.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6_700dpi.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2021_hypergeometric_functions_modular_forms_arxiv2101.06303.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_hypergeometric_functions_finite_fields.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p83_corollary_3_14.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p84_theorem_3_15.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p90_theorem_4_9.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p97_theorem_4_37.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-09.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-10.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_06.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_07.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_08.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_09.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_06.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_07.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_08.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_09.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_10.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_11.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kunisky_yu_2023_sos_lower_bound_paley_clique.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_06.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_07.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/yip_2020_clique_number_paley_prime_power_arxiv2004.01175.pdf"
  ],
  "linhas_divergentes": 0,
  "lotes_do_motor": 6,
  "hits": [
    {
      "termo": "Tate conjecture",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/primos_curva_eliptica/PREPRINT_CM_RESONANCE.tex",
      "linha": 36,
      "trecho": "For curves \\textbf{without} CM, the Sato-Tate conjecture (now a theorem of Barnet-Lamb, Geraghty, Harris, and Taylor) states that the normalized angles $\\theta_p = \\arccos(a_p / 2\\sqrt{p})$ are equidistributed with respect to the measure $\\frac{2}{\\pi}\\sin^2\\theta\\, d\\theta$."
    },
    {
      "termo": "Tate conjecture",
      "arquivo": "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_CM_RESONANCE.tex",
      "linha": 36,
      "trecho": "For curves \\textbf{without} CM, the Sato-Tate conjecture (now a theorem of Barnet-Lamb, Geraghty, Harris, and Taylor) states that the normalized angles $\\theta_p = \\arccos(a_p / 2\\sqrt{p})$ are equidistributed with respect to the measure $\\frac{2}{\\pi}\\sin^2\\theta\\, d\\theta$."
    },
    {
      "termo": "abelian",
      "arquivo": "artigos/06_tensorial_uniformity/en/main.tex",
      "linha": 36,
      "trecho": "This is an isomorphism of finite abelian groups, with $|G_k| = \\phi(P_k\\#) = \\prod_{i=1}^k(p_i - 1)$."
    },
    {
      "termo": "abelian",
      "arquivo": "artigos/06_tensorial_uniformity/en/main.tex",
      "linha": 198,
      "trecho": "Let $G = G_1 \\times \\cdots \\times G_k$ be a finite abelian group and $f: G \\to \\mathbb{C}$. Define the degree-$d$ component:"
    },
    {
      "termo": "abelian",
      "arquivo": "artigos/10_rh_primorial_obstructions/theorem1_proof.md",
      "linha": 62,
      "trecho": "Ou seja, $(c_\\chi)_\\chi$ é a transformada de Fourier de $E_q$ no grupo abeliano finito $(\\mathbb Z/q\\mathbb Z)^{*}$."
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/prova_Ck_Ok.md",
      "linha": 24,
      "trecho": "O grupo $G_k = \\prod_{i=1}^k G_i$ com $G_i = (\\mathbb{Z}/p_i\\mathbb{Z})^*$ é um grupo abeliano finito produto. Os caracteres $\\hat{G}_k$ decompõem-se como:"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/prova_Ck_Ok.md",
      "linha": 44,
      "trecho": "**Teorema (Bonami, 1970; Beckner, 1975; generalização para grupos finitos).** Seja $G = G_1 \\times \\cdots \\times G_k$ um grupo abeliano finito produto. Para $f: G \\to \\mathbb{C}$ e $q \\geq 2$:"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_large_sieve_tensorial.md",
      "linha": 14,
      "trecho": "Este é um isomorfismo de grupos abelianos finitos. $|G_k| = \\phi(P_k\\#) = \\prod(p_i - 1)$."
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md",
      "linha": 61,
      "trecho": "**Prova:** A transformada de Fourier discreta no grupo abeliano finito $(\\mathbb{Z}/q\\mathbb{Z})^*$ é uma bijeção unitária. A identidade de Plancherel aplicada à função $f(a) = \\psi(x;q,a) - \\psi(x)/\\varphi(q)$ (que tem média zero) dá exatamente esta relação. Verificada numericamente com erro $\\le 10^{-9}$ para $k=2..8$. $\\square$"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 30,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 30,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 245,
      "trecho": "| 3 | **Derivar c₆: formas modulares peso 3 / superfícies abelianas** | **F-09** | **~2–3 sessões** | **Não** |"
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 245,
      "trecho": "| 3 | **Derivar c₆: formas modulares peso 3 / superfícies abelianas** | **F-09** | **~2–3 sessões** | **Não** |"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/brain/ROADMAP.md",
      "linha": 69,
      "trecho": "| OP-018 | Derivar c₆(P_p) via formas modulares peso 3 / superfícies abelianas | F-09 | ⚠️ **REABERTA em 26/jul — o \"✅ CONCLUÍDA\" de 31/mai estava errado.** Texto anterior: *\"Verificado exato via Hecke peso-3 20.3.d.a e ₃F₂ hipergeométrica\"*. As outras duas fontes discordam e nenhuma foi contestada: o **REGISTRY** diz \"c₆ **aberta**\" em 4 lugares e **não tem nenhum claim `C-NNN` para c₆**; o lab **`STV`** mantém `c₆/W₃` **BLOQUEADA** atrás dos gates de `preparacao_c6_w3_bloqueada.md`, e seu scheduler registra que a infraestrutura ₃F₂ \"não avalia ₃F₂ nem prova modularidade\". Some-se **R-13**: a fórmula vizinha (`c₅(Γ)/c₇`) foi retratada por erro semântico após sobreviver a 5 predições cegas com erro zero. **A blindagem do §41 funcionou — c₆ nunca entrou no REGISTRY.** Movida de volta para §1 como OP-018R | 31/mai → 26/jul |"
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/brain/ROADMAP.md",
      "linha": 69,
      "trecho": "| OP-018 | Derivar c₆(P_p) via formas modulares peso 3 / superfícies abelianas | F-09 | ⚠️ **REABERTA em 26/jul — o \"✅ CONCLUÍDA\" de 31/mai estava errado.** Texto anterior: *\"Verificado exato via Hecke peso-3 20.3.d.a e ₃F₂ hipergeométrica\"*. As outras duas fontes discordam e nenhuma foi contestada: o **REGISTRY** diz \"c₆ **aberta**\" em 4 lugares e **não tem nenhum claim `C-NNN` para c₆**; o lab **`STV`** mantém `c₆/W₃` **BLOQUEADA** atrás dos gates de `preparacao_c6_w3_bloqueada.md`, e seu scheduler registra que a infraestrutura ₃F₂ \"não avalia ₃F₂ nem prova modularidade\". Some-se **R-13**: a fórmula vizinha (`c₅(Γ)/c₇`) foi retratada por erro semântico após sobreviver a 5 predições cegas com erro zero. **A blindagem do §41 funcionou — c₆ nunca entrou no REGISTRY.** Movida de volta para §1 como OP-018R | 31/mai → 26/jul |"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md",
      "linha": 65,
      "trecho": "C[\"c₆: GL(2) × GL(2) ou GSp(4)?<br/>W₃ = ???<br/>(superfície abeliana, peso 2+?)\"]"
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md",
      "linha": 65,
      "trecho": "C[\"c₆: GL(2) × GL(2) ou GSp(4)?<br/>W₃ = ???<br/>(superfície abeliana, peso 2+?)\"]"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md",
      "linha": 74,
      "trecho": "- c₆ → **GSp(4)** ou **GL(2) × GL(2)**: representação 4-dimensional (superfície abeliana)"
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md",
      "linha": 74,
      "trecho": "- c₆ → **GSp(4)** ou **GL(2) × GL(2)**: representação 4-dimensional (superfície abeliana)"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md",
      "linha": 84,
      "trecho": "Essa curva genus-2 tem **Jacobiana J(C)** que é uma **superfície abeliana**. O Jacobiano tem DOIS eigenvalues de Frobenius (α₁, α₂), e:"
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md",
      "linha": 84,
      "trecho": "Essa curva genus-2 tem **Jacobiana J(C)** que é uma **superfície abeliana**. O Jacobiano tem DOIS eigenvalues de Frobenius (α₁, α₂), e:"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md",
      "linha": 137,
      "trecho": "3. **Framework GSp(4)**: Se W₃ envolve a₂, isso coloca c₆ na representação automorfa de **GSp(4)** — exatamente o que a correspondência de Langlands prediz para superfícies abelianas."
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md",
      "linha": 137,
      "trecho": "3. **Framework GSp(4)**: Se W₃ envolve a₂, isso coloca c₆ na representação automorfa de **GSp(4)** — exatamente o que a correspondência de Langlands prediz para superfícies abelianas."
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md",
      "linha": 39,
      "trecho": "* **$c_6$ (GSp(4) ou GL(2) × GL(2) / Peso 3)**: A prova de Gaitsgory garante que a equivalência vale para todos os grupos redutivos. Para $c_6$, a complexidade escala para superfícies abelianas (Jacobianas de curvas de genus-2). O invariante misterioso $W_3(p)$ encontrado no lab é provavelmente governado pelo **segundo coeficiente de Frobenius** $a_2$ do polinômio característico de curvas de genus-2:"
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md",
      "linha": 39,
      "trecho": "* **$c_6$ (GSp(4) ou GL(2) × GL(2) / Peso 3)**: A prova de Gaitsgory garante que a equivalência vale para todos os grupos redutivos. Para $c_6$, a complexidade escala para superfícies abelianas (Jacobianas de curvas de genus-2). O invariante misterioso $W_3(p)$ encontrado no lab é provavelmente governado pelo **segundo coeficiente de Frobenius** $a_2$ do polinômio característico de curvas de genus-2:"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md",
      "linha": 65,
      "trecho": "* **$k=4$ (4-cliques)**: Somas de Jacobi associadas à decomposição $p = a^2+b^2$ (peso 1). Representa representações abelianas (GL(1) × GL(1))."
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md",
      "linha": 65,
      "trecho": "* **$k=4$ (4-cliques)**: Somas de Jacobi associadas à decomposição $p = a^2+b^2$ (peso 1). Representa representações abelianas (GL(1) × GL(1))."
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md",
      "linha": 1,
      "trecho": "# Clique Modularity in Paley Graphs: Abelian Surfaces and Weight-3 Newforms"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md",
      "linha": 10,
      "trecho": "> This report summarizes our investigation into the conjecture that the count of 6-cliques ($c_6$) in Paley graphs $P_p$ depends on abelian surfaces, corresponding to weight-3 modular newforms."
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md",
      "linha": 27,
      "trecho": "where $a_x$ is the trace of Frobenius of the Legendre elliptic curve $E_x : Y^2 = z(z-1)(z-x)$. Since elliptic curves are 1-dimensional abelian varieties (genus 1), the modularity of $c_5(P_p)$ is governed by **weight-2 modular forms**."
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md",
      "linha": 52,
      "trecho": "## 3. The Role of Abelian Surfaces (Genus-2 Jacobian family)"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md",
      "linha": 58,
      "trecho": "The Jacobian of a genus-2 curve is an **abelian surface** (2-dimensional abelian variety). The modular subsets of $c_4(\\Gamma)$ represent weighted sums of these genus-2 traces $t_{x,y,z}$ twisted by vertex characters, establishing a direct link between $c_6(P_p)$ and abelian surfaces."
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt",
      "linha": 179,
      "trecho": "[6] W. C. Waterhouse, Abelian varieties over ﬁnite ﬁelds , Ann. Sci. École"
    },
    {
      "termo": "Tate conjecture",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 165,
      "trecho": "thegeneralized Sato-Tate conjecture(GST). Our aim is to generalize both"
    },
    {
      "termo": "Tate conjecture",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 1340,
      "trecho": "inal Sato-Tate conjecture. For details on these distributions, we refer the"
    },
    {
      "termo": "Tate conjecture",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 1361,
      "trecho": "the generalized Sato-Tate conjecture, see [7] for details. This enables us to"
    },
    {
      "termo": "Tate conjecture",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/INDEX.md",
      "linha": 20,
      "trecho": "| `bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf` | Kathrin Bringmann, Ben Kane, Sudhir Pujahari, \"Odd moments for the trace of Frobenius and the Sato-Tate conjecture in arithmetic progressions\", arXiv:2112.08205 | Controle externo para momentos de tracos em progressoes aritmeticas; relevante para a anomalia mod 7. |"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 421,
      "trecho": "given by the action on the points of ℓ-primary torsion of E has an Abelian image"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 425,
      "trecho": "as large as possible, and thus, non-Abelian and even not solvable whic h prevents to"
    },
    {
      "termo": "Tate conjecture",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 678,
      "trecho": "The result in the case B is just the Sato–Tate conjecture stated a round 1960 and"
    },
    {
      "termo": "Tate conjecture",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 728,
      "trecho": "from some cases of the Generalised Sato-Tate conjecture (GST, see [ VST]).\\n\\n--- PAGE 13 ---\\nQUADRATIC RESIDUE PATTERNS, ALGEBRAIC CUR VES AND A K3 SURF A CE 13"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1432,
      "trecho": "of the Abelian surface which is the quotient of E1 × E1 by the subgroup of order"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1468,
      "trecho": "[Se] J.-P. Serre , Abelian ℓ-adic representations and elliptic curves , Research Notes in Mathe-"
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-001_genus2_a2_governs_W3.md",
      "linha": 25,
      "trecho": "Se a contagem de 6-cliques $c_6(P_p)$ em grafos de Paley recruta a próxima camada de complexidade aritmética da correspondência de Langlands, então o invariante limitado $W_3(p)$ é uma função dos eigenvalues do Jacobiano da curva de genus-2 $C_{x,y,z}: Y^2 = w(w-1)(x-w)(y-w)(z-w)$ somados sobre triplas de vértices $(x, y, z)$, porque a correspondência para superfícies abelianas (genus-2) associa representações do grupo dual de Langlands $^L G \\simeq GSp(4, \\mathbb{C})$ cujos coeficientes quadráticos $a_2$ do polinômio de Frobenius capturam o comportamento não-linear não-explicado por curvas elípticas (GL(2))."
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-001_genus2_a2_governs_W3.md",
      "linha": 25,
      "trecho": "Se a contagem de 6-cliques $c_6(P_p)$ em grafos de Paley recruta a próxima camada de complexidade aritmética da correspondência de Langlands, então o invariante limitado $W_3(p)$ é uma função dos eigenvalues do Jacobiano da curva de genus-2 $C_{x,y,z}: Y^2 = w(w-1)(x-w)(y-w)(z-w)$ somados sobre triplas de vértices $(x, y, z)$, porque a correspondência para superfícies abelianas (genus-2) associa representações do grupo dual de Langlands $^L G \\simeq GSp(4, \\mathbb{C})$ cujos coeficientes quadráticos $a_2$ do polinômio de Frobenius capturam o comportamento não-linear não-explicado por curvas elípticas (GL(2))."
    },
    {
      "termo": "abelian",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md",
      "linha": 47,
      "trecho": "$W_3(p)$ é um invariante aritmético real e bem-definido de peso 3. Contudo, ele não pode ser decodificado como a L-function de uma única curva genus-2 ou de uma única forma modular de Siegel de nível baixo. Ele é uma soma espectral sobre o moduli de superfícies abelianas, exigindo o conhecimento da base completa de Hecke do espaço de formas modulares de Siegel associado (que possui dimensão maior que 1 e ramificação complexa)."
    },
    {
      "termo": "abeliana",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md",
      "linha": 47,
      "trecho": "$W_3(p)$ é um invariante aritmético real e bem-definido de peso 3. Contudo, ele não pode ser decodificado como a L-function de uma única curva genus-2 ou de uma única forma modular de Siegel de nível baixo. Ele é uma soma espectral sobre o moduli de superfícies abelianas, exigindo o conhecimento da base completa de Hecke do espaço de formas modulares de Siegel associado (que possui dimensão maior que 1 e ramificação complexa)."
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/lgb/LGB-gaitsgory-conexao.md",
      "linha": 96,
      "trecho": "C[\"c₆: GL(2) × GL(2) ou GSp(4)?<br/>W₃ = ???<br/>(superfície abeliana, peso 2+?)\"]"
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/lgb/LGB-gaitsgory-conexao.md",
      "linha": 96,
      "trecho": "C[\"c₆: GL(2) × GL(2) ou GSp(4)?<br/>W₃ = ???<br/>(superfície abeliana, peso 2+?)\"]"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/lgb/LGB-gaitsgory-conexao.md",
      "linha": 105,
      "trecho": "- c₆ → **GSp(4)** ou **GL(2) × GL(2)**: representação 4-dimensional (superfície abeliana)"
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/lgb/LGB-gaitsgory-conexao.md",
      "linha": 105,
      "trecho": "- c₆ → **GSp(4)** ou **GL(2) × GL(2)**: representação 4-dimensional (superfície abeliana)"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/lgb/LGB-gaitsgory-conexao.md",
      "linha": 115,
      "trecho": "Essa curva genus-2 tem **Jacobiana J(C)** que é uma **superfície abeliana**. O Jacobiano tem DOIS eigenvalues de Frobenius (α₁, α₂), e:"
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/lgb/LGB-gaitsgory-conexao.md",
      "linha": 115,
      "trecho": "Essa curva genus-2 tem **Jacobiana J(C)** que é uma **superfície abeliana**. O Jacobiano tem DOIS eigenvalues de Frobenius (α₁, α₂), e:"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/lgb/LGB-gaitsgory-conexao.md",
      "linha": 168,
      "trecho": "3. **Framework GSp(4)**: Se W₃ envolve a₂, isso coloca c₆ na representação automorfa de **GSp(4)** — exatamente o que a correspondência de Langlands prediz para superfícies abelianas."
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/lgb/LGB-gaitsgory-conexao.md",
      "linha": 168,
      "trecho": "3. **Framework GSp(4)**: Se W₃ envolve a₂, isso coloca c₆ na representação automorfa de **GSp(4)** — exatamente o que a correspondência de Langlands prediz para superfícies abelianas."
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/lgb/LGB-impacto-gaitsgory-completo.md",
      "linha": 70,
      "trecho": "* **$c_6$ (GSp(4) ou GL(2) × GL(2) / Peso 3)**: A prova de Gaitsgory garante que a equivalência vale para todos os grupos redutivos. Para $c_6$, a complexidade escala para superfícies abelianas (Jacobianas de curvas de genus-2). O invariante misterioso $W_3(p)$ encontrado no lab é provavelmente governado pelo **segundo coeficiente de Frobenius** $a_2$ do polinômio característico de curvas de genus-2:"
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/lgb/LGB-impacto-gaitsgory-completo.md",
      "linha": 70,
      "trecho": "* **$c_6$ (GSp(4) ou GL(2) × GL(2) / Peso 3)**: A prova de Gaitsgory garante que a equivalência vale para todos os grupos redutivos. Para $c_6$, a complexidade escala para superfícies abelianas (Jacobianas de curvas de genus-2). O invariante misterioso $W_3(p)$ encontrado no lab é provavelmente governado pelo **segundo coeficiente de Frobenius** $a_2$ do polinômio característico de curvas de genus-2:"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/lgb/LGB-langlands-rosetta-stone.md",
      "linha": 96,
      "trecho": "* **$k=4$ (4-cliques)**: Somas de Jacobi associadas à decomposição $p = a^2+b^2$ (peso 1). Representa representações abelianas (GL(1) × GL(1))."
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/lgb/LGB-langlands-rosetta-stone.md",
      "linha": 96,
      "trecho": "* **$k=4$ (4-cliques)**: Somas de Jacobi associadas à decomposição $p = a^2+b^2$ (peso 1). Representa representações abelianas (GL(1) × GL(1))."
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/prp/PRP-propostas-arquivadas-p-014-ponte-btt-circularidade-proposta.md",
      "linha": 92,
      "trecho": "**Prova:** A transformada de Fourier discreta no grupo abeliano finito $(\\mathbb{Z}/q\\mathbb{Z})^*$ é uma bijeção unitária. A identidade de Plancherel aplicada à função $f(a) = \\psi(x;q,a) - \\psi(x)/\\varphi(q)$ (que tem média zero) dá exatamente esta relação. Verificada numericamente com erro $\\le 10^{-9}$ para $k=2..8$. $\\square$"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/psq/PSQ-prova-ck-ok.md",
      "linha": 55,
      "trecho": "O grupo $G_k = \\prod_{i=1}^k G_i$ com $G_i = (\\mathbb{Z}/p_i\\mathbb{Z})^*$ é um grupo abeliano finito produto. Os caracteres $\\hat{G}_k$ decompõem-se como:"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/psq/PSQ-prova-ck-ok.md",
      "linha": 75,
      "trecho": "**Teorema (Bonami, 1970; Beckner, 1975; generalização para grupos finitos).** Seja $G = G_1 \\times \\cdots \\times G_k$ um grupo abeliano finito produto. Para $f: G \\to \\mathbb{C}$ e $q \\geq 2$:"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/psq/PSQ-rh-large-sieve-tensorial.md",
      "linha": 45,
      "trecho": "Este é um isomorfismo de grupos abelianos finitos. $|G_k| = \\phi(P_k\\#) = \\prod(p_i - 1)$."
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md",
      "linha": 56,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; provar bound formal ω(P_p) = O(log p)"
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md",
      "linha": 56,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; provar bound formal ω(P_p) = O(log p)"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md",
      "linha": 270,
      "trecho": "| 3 | **Derivar c₆: formas modulares peso 3 / superfícies abelianas** | **F-09** | **~2–3 sessões** | **Não** |"
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md",
      "linha": 270,
      "trecho": "| 3 | **Derivar c₆: formas modulares peso 3 / superfícies abelianas** | **F-09** | **~2–3 sessões** | **Não** |"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 83,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 83,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 298,
      "trecho": "| 3 | **Derivar c₆: formas modulares peso 3 / superfícies abelianas** | **F-09** | **~2–3 sessões** | **Não** |"
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 298,
      "trecho": "| 3 | **Derivar c₆: formas modulares peso 3 / superfícies abelianas** | **F-09** | **~2–3 sessões** | **Não** |"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
      "linha": 106,
      "trecho": "| OP-018 | Derivar c₆(P_p) via formas modulares peso 3 / superfícies abelianas | F-09 | ⚠️ **REABERTA em 26/jul — o \"✅ CONCLUÍDA\" de 31/mai estava errado.** Texto anterior: *\"Verificado exato via Hecke peso-3 20.3.d.a e ₃F₂ hipergeométrica\"*. As outras duas fontes discordam e nenhuma foi contestada: o **REGISTRY** diz \"c₆ **aberta**\" em 4 lugares e **não tem nenhum claim `C-NNN` para c₆**; o lab **`STV`** mantém `c₆/W₃` **BLOQUEADA** atrás dos gates de `preparacao_c6_w3_bloqueada.md`, e seu scheduler registra que a infraestrutura ₃F₂ \"não avalia ₃F₂ nem prova modularidade\". Some-se **R-13**: a fórmula vizinha (`c₅(Γ)/c₇`) foi retratada por erro semântico após sobreviver a 5 predições cegas com erro zero. **A blindagem do §41 funcionou — c₆ nunca entrou no REGISTRY.** Movida de volta para §1 como OP-018R | 31/mai → 26/jul |"
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
      "linha": 106,
      "trecho": "| OP-018 | Derivar c₆(P_p) via formas modulares peso 3 / superfícies abelianas | F-09 | ⚠️ **REABERTA em 26/jul — o \"✅ CONCLUÍDA\" de 31/mai estava errado.** Texto anterior: *\"Verificado exato via Hecke peso-3 20.3.d.a e ₃F₂ hipergeométrica\"*. As outras duas fontes discordam e nenhuma foi contestada: o **REGISTRY** diz \"c₆ **aberta**\" em 4 lugares e **não tem nenhum claim `C-NNN` para c₆**; o lab **`STV`** mantém `c₆/W₃` **BLOQUEADA** atrás dos gates de `preparacao_c6_w3_bloqueada.md`, e seu scheduler registra que a infraestrutura ₃F₂ \"não avalia ₃F₂ nem prova modularidade\". Some-se **R-13**: a fórmula vizinha (`c₅(Γ)/c₇`) foi retratada por erro semântico após sobreviver a 5 predições cegas com erro zero. **A blindagem do §41 funcionou — c₆ nunca entrou no REGISTRY.** Movida de volta para §1 como OP-018R | 31/mai → 26/jul |"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/stv/STV-c6-paley-modular-report.md",
      "linha": 32,
      "trecho": "# Clique Modularity in Paley Graphs: Abelian Surfaces and Weight-3 Newforms"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/stv/STV-c6-paley-modular-report.md",
      "linha": 41,
      "trecho": "> This report summarizes our investigation into the conjecture that the count of 6-cliques ($c_6$) in Paley graphs $P_p$ depends on abelian surfaces, corresponding to weight-3 modular newforms."
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/stv/STV-c6-paley-modular-report.md",
      "linha": 58,
      "trecho": "where $a_x$ is the trace of Frobenius of the Legendre elliptic curve $E_x : Y^2 = z(z-1)(z-x)$. Since elliptic curves are 1-dimensional abelian varieties (genus 1), the modularity of $c_5(P_p)$ is governed by **weight-2 modular forms**."
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/stv/STV-c6-paley-modular-report.md",
      "linha": 83,
      "trecho": "## 3. The Role of Abelian Surfaces (Genus-2 Jacobian family)"
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/stv/STV-c6-paley-modular-report.md",
      "linha": 89,
      "trecho": "The Jacobian of a genus-2 curve is an **abelian surface** (2-dimensional abelian variety). The modular subsets of $c_4(\\Gamma)$ represent weighted sums of these genus-2 traces $t_{x,y,z}$ twisted by vertex characters, establishing a direct link between $c_6(P_p)$ and abelian surfaces."
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/stv/STV-h-001-genus2-a2-governs-w3.md",
      "linha": 56,
      "trecho": "Se a contagem de 6-cliques $c_6(P_p)$ em grafos de Paley recruta a próxima camada de complexidade aritmética da correspondência de Langlands, então o invariante limitado $W_3(p)$ é uma função dos eigenvalues do Jacobiano da curva de genus-2 $C_{x,y,z}: Y^2 = w(w-1)(x-w)(y-w)(z-w)$ somados sobre triplas de vértices $(x, y, z)$, porque a correspondência para superfícies abelianas (genus-2) associa representações do grupo dual de Langlands $^L G \\simeq GSp(4, \\mathbb{C})$ cujos coeficientes quadráticos $a_2$ do polinômio de Frobenius capturam o comportamento não-linear não-explicado por curvas elípticas (GL(2))."
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/stv/STV-h-001-genus2-a2-governs-w3.md",
      "linha": 56,
      "trecho": "Se a contagem de 6-cliques $c_6(P_p)$ em grafos de Paley recruta a próxima camada de complexidade aritmética da correspondência de Langlands, então o invariante limitado $W_3(p)$ é uma função dos eigenvalues do Jacobiano da curva de genus-2 $C_{x,y,z}: Y^2 = w(w-1)(x-w)(y-w)(z-w)$ somados sobre triplas de vértices $(x, y, z)$, porque a correspondência para superfícies abelianas (genus-2) associa representações do grupo dual de Langlands $^L G \\simeq GSp(4, \\mathbb{C})$ cujos coeficientes quadráticos $a_2$ do polinômio de Frobenius capturam o comportamento não-linear não-explicado por curvas elípticas (GL(2))."
    },
    {
      "termo": "abelian",
      "arquivo": "research/linhagens/stv/STV-h-002-genus2-a1-sum-governs-w3.md",
      "linha": 78,
      "trecho": "$W_3(p)$ é um invariante aritmético real e bem-definido de peso 3. Contudo, ele não pode ser decodificado como a L-function de uma única curva genus-2 ou de uma única forma modular de Siegel de nível baixo. Ele é uma soma espectral sobre o moduli de superfícies abelianas, exigindo o conhecimento da base completa de Hecke do espaço de formas modulares de Siegel associado (que possui dimensão maior que 1 e ramificação complexa)."
    },
    {
      "termo": "abeliana",
      "arquivo": "research/linhagens/stv/STV-h-002-genus2-a1-sum-governs-w3.md",
      "linha": 78,
      "trecho": "$W_3(p)$ é um invariante aritmético real e bem-definido de peso 3. Contudo, ele não pode ser decodificado como a L-function de uma única curva genus-2 ou de uma única forma modular de Siegel de nível baixo. Ele é uma soma espectral sobre o moduli de superfícies abelianas, exigindo o conhecimento da base completa de Hecke do espaço de formas modulares de Siegel associado (que possui dimensão maior que 1 e ramificação complexa)."
    }
  ],
  "total_hits": 82,
  "controle_positivo": null,
  "conclusao": "82 ocorrencia(s) para as consultas declaradas em 2156 arquivo(s)"
}

## fontes-t270/varreduras/varredura-3-pnp-circuit.json

{
  "motor": "rg-harness",
  "motor_versao": "ripgrep 14.1.1 (rev eecfd55deb)",
  "motor_porque": "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar",
  "semantica_matcher": "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
  "paridade_bidirecional_aferida": false,
  "consultas": [
    "P *(=|≠|!=|vs\\.?|versus) *NP",
    "NP *(≠|!=) *P",
    "time hypothesis",
    "lower bound",
    "cota inferior",
    "circuit",
    "circuito"
  ],
  "modo": "regex",
  "ignorar_caso": true,
  "raizes": [
    "research/linhagens",
    "research/evidencias",
    "research/labs",
    "research/objetivos",
    "artigos",
    "fontes-legadas",
    "fontes-t225/git"
  ],
  "arquivos_declarados": [],
  "arquivos_varridos": 2156,
  "arquivos_ilegiveis": [
    "artigos/06_tensorial_uniformity/en/main.pdf",
    "artigos/07_selberg_duplication/preprint_selberg_duplication.pdf",
    "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.pdf",
    "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/artigo/preprint_cm_resonance.pdf",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.pdf",
    "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/artigo2_fita_laboratorio.pdf",
    "artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/nota_autocorrelacao_hl.pdf",
    "artigos/figuras/fig1_ck_growth.pdf",
    "artigos/figuras/fig1_ck_growth.png",
    "artigos/figuras/fig2_rho_theorem.pdf",
    "artigos/figuras/fig2_rho_theorem.png",
    "artigos/figuras/fig3_angular_dist.pdf",
    "artigos/figuras/fig3_angular_dist.png",
    "artigos/figuras/fig4_m2_thermometer.pdf",
    "artigos/figuras/fig4_m2_thermometer.png",
    "artigos/puzzle135_dossie/dossie_puzzle135.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2022_peisert_complete_subgraphs_arxiv2205.03928.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2023_cliques_orders_three_four_paley_type_arxiv2301.07021.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2020_moments_trace_frobenius_arithmetic_progressions_arxiv2010.15325.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_number_solutions_particular_equation_finite_field.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formula_3_6_crop.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6_700dpi.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2021_hypergeometric_functions_modular_forms_arxiv2101.06303.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_hypergeometric_functions_finite_fields.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p83_corollary_3_14.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p84_theorem_3_15.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p90_theorem_4_9.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p97_theorem_4_37.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-09.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-10.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_06.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_07.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_08.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_09.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_06.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_07.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_08.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_09.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_10.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_11.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kunisky_yu_2023_sos_lower_bound_paley_clique.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_01.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_02.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_03.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_04.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_05.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_06.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_07.png",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/yip_2020_clique_number_paley_prime_power_arxiv2004.01175.pdf"
  ],
  "linhas_divergentes": 0,
  "lotes_do_motor": 6,
  "hits": [
    {
      "termo": "lower bound",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 218,
      "trecho": "Jacobsthal's function and covering systems have been studied since Erd\\H{o}s \\cite{Erdos50}. The quadratic upper bound $j(P_n\\#) = O(n^2)$ was proved by Iwaniec \\cite{Iwaniec78}. Computational evaluations of $j(P_n\\#)$ for small primorials are tabulated in the OEIS \\cite{OEIS_A048670}; larger values have been computed by Hajdu and Saradha \\cite{HajduSaradha12}. The state-of-the-art lower bounds on maximal prime gaps (which are related to Jacobsthal's function for smooth moduli) were established by Ford, Green, Konyagin, Maynard, and Tao \\cite{FGKMT18}."
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_isomorfismo_5v/PREPRINT.md",
      "linha": 406,
      "trecho": "8. Cai, J., Fürer, M., & Immerman, N. (1992). An optimal lower bound on the number of variables for graph identification. *Combinatorica*, 12(4), 389–410."
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_isomorfismo_5v/preprint.tex",
      "linha": 864,
      "trecho": "\\newblock An optimal lower bound on the number of variables for"
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 17,
      "trecho": "3. **Ramsey bounds**: As applications, we obtain $R(18,18) > 5981$, $R(20,20) > 5981$, and $R(22,22) > 5273$ via certified cliques in Paley graphs. In particular, $R(18,18) > 5981$ improves previous constructive bounds by a factor of $14.3\\times$ over the Erdős probabilistic lower bound."
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 39,
      "trecho": "The lower bound follows from the greedy algorithm combined with the Weil bound [GS71], while the upper bound is due to Hanson and Petridis [HP21], improving the classical $\\sqrt{p}$ bound. The **Paley Clique Conjecture** asserts that $\\omega(P_p) = O(\\log p)$, matching the behavior of $G(p,1/2)$ where $\\omega \\approx 2\\log_2 p$."
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 45,
      "trecho": "By the self-complementarity of $P_p$ ($\\overline{P_p} \\cong P_p$), we have $\\alpha(P_p) = \\omega(P_p)$. The Ramsey number $R(k,k)$ satisfies $R(k,k) > p$ whenever $\\omega(P_p) < k$. This provides **constructive** lower bounds for diagonal Ramsey numbers, as opposed to the probabilistic bounds of Erdős [Erd47]."
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 180,
      "trecho": "**Comparison with Erdős bound**: The probabilistic lower bound gives $R(k,k) > (1+o(1)) k \\sqrt{2} / (2e) \\cdot 2^{k/2}$. For $k=18$: $R(18,18) > 418$ (Erdős) vs $R(18,18) > 5981$ (our result, $14.3\\times$ improvement). For $k=22$: $R(22,22) > 1456$ (Erdős) vs $R(22,22) > 5273$ (our result, $3.6\\times$ improvement). $\\square$"
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 332,
      "trecho": "### 6.4 Martingale: Reproduces Greedy Lower Bound"
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 389,
      "trecho": "- [GR90] Graham, S.W., Ringrose, C.J. (1990). Lower bounds for least quadratic non-residues. *Analytic Number Theory (Allerton Park, 1989)*, 269–309."
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/06_tensorial_uniformity/en/main.tex",
      "linha": 245,
      "trecho": "This entropy lower bound prevents concentration in any single Fourier mode. However, this argument applies to the \\emph{uniform} distribution on coprimes, not to $\\Lambda$ directly. Formalizing the connection requires showing that $\\Lambda$ is sufficiently ``close'' to uniform in a suitable sense (see Section~\\ref{sec:counter})."
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "linha": 138,
      "trecho": "provides constructive lower bounds for diagonal Ramsey numbers."
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "linha": 154,
      "trecho": "registry reports no violation on 116 primes), together with the Graham--Ringrose lower bound"
    },
    {
      "termo": "lower bound",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "linha": 804,
      "trecho": "for Ramsey number lower bounds.  By definition, if $\\omega(P_p) = k-1$"
    },
    {
      "termo": "circuit",
      "arquivo": "artigos/extras/quantum_primorial_sieve.tex",
      "linha": 18,
      "trecho": "\\title{The Quantum Primorial Sieve:\\\\CRT Decomposition as a Natural Quantum Circuit}"
    },
    {
      "termo": "circuit",
      "arquivo": "artigos/extras/quantum_primorial_sieve.tex",
      "linha": 26,
      "trecho": "We show that the Sieve of Eratosthenes over primorial moduli $P_k\\# = \\prod_{i=1}^k p_i$ admits a natural formulation as a quantum circuit on qudits. The Chinese Remainder Theorem provides the tensor product decomposition of the Hilbert space $\\mathcal{H}_{P_k\\#} = \\bigotimes_{i=1}^k \\mathcal{H}_{p_i}$, where each prime $p_i$ defines a qudit of dimension $p_i$. The sieve is a factorizable projector $\\Pi = \\bigotimes(I - |0\\rangle\\langle 0|)$, the Quantum Fourier Transform factorizes as $\\mathrm{QFT} = \\bigotimes \\mathrm{QFT}_{p_i}$ with exponential speedup, and the Quadratic Elevation $n \\mapsto n^2$ corresponds to a diagonal squaring gate that implements Selberg's spectral doubling. We verify numerically that the post-sieve state has maximal entanglement entropy, providing heuristic motivation for the Tensorial Uniformity Conjecture \\cite{henrique2026uniformity} ($C_k = O(k)$) via the Maassen--Uffink relation. However, since the uniformity applies to the \\emph{uniform} distribution on coprimes rather than to the von Mangoldt function $\\Lambda$, the connection remains heuristic (see \\cite{henrique2026uniformity} for the full analysis)."
    },
    {
      "termo": "circuit",
      "arquivo": "artigos/extras/quantum_primorial_sieve.tex",
      "linha": 126,
      "trecho": "\\section{The Complete Circuit}"
    },
    {
      "termo": "circuit",
      "arquivo": "artigos/extras/quantum_primorial_sieve.tex",
      "linha": 128,
      "trecho": "The quantum primorial sieve circuit consists of:"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md",
      "linha": 308,
      "trecho": "# Parte VII — O Circuito Completo"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md",
      "linha": 308,
      "trecho": "# Parte VII — O Circuito Completo"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
      "linha": 256,
      "trecho": "### 8. De Bruijn-Newman, Termodinâmica, Topologia, Química e Circuito Quântico"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
      "linha": 256,
      "trecho": "### 8. De Bruijn-Newman, Termodinâmica, Topologia, Química e Circuito Quântico"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
      "linha": 263,
      "trecho": "- `resultado_circuito_quantico.md`"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
      "linha": 263,
      "trecho": "- `resultado_circuito_quantico.md`"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
      "linha": 276,
      "trecho": "- A linha de circuito quântico interpreta a decomposição CRT como produto"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
      "linha": 276,
      "trecho": "- A linha de circuito quântico interpreta a decomposição CRT como produto"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
      "linha": 314,
      "trecho": "| `circuito_quantico_primorial.cpp` | Entropia/estrutura tensorial CRT |"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md",
      "linha": 314,
      "trecho": "| `circuito_quantico_primorial.cpp` | Entropia/estrutura tensorial CRT |"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/LOG_PESQUISA.md",
      "linha": 22,
      "trecho": "| 9 | `rh_quantum_primorial_circuit.md` | 🔴 Precisa infra | Simulador quântico |"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/LOG_PESQUISA.md",
      "linha": 427,
      "trecho": "C_7 = 8.21 é um LOWER BOUND do máximo real (pode ser maior)."
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 1,
      "trecho": "# O Circuito Quântico Primorial"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 1,
      "trecho": "# O Circuito Quântico Primorial"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 8,
      "trecho": "Demonstramos que o Crivo de Eratóstenes sobre módulos primoriais admite uma formulação natural como **circuito quântico** sobre qudits. O Teorema do Resto Chinês fornece a decomposição tensorial do espaço de Hilbert, o crivo é um projector factorizável, a QFT factoriza exponencialmente, e a Elevação Quadrática corresponde a uma porta de quadratura diagonal. A Uniformidade Tensorial ($C_k = O(k)$) emerge como consequência do **entanglement máximo** pós-crivo."
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 8,
      "trecho": "Demonstramos que o Crivo de Eratóstenes sobre módulos primoriais admite uma formulação natural como **circuito quântico** sobre qudits. O Teorema do Resto Chinês fornece a decomposição tensorial do espaço de Hilbert, o crivo é um projector factorizável, a QFT factoriza exponencialmente, e a Elevação Quadrática corresponde a uma porta de quadratura diagonal. A Uniformidade Tensorial ($C_k = O(k)$) emerge como consequência do **entanglement máximo** pós-crivo."
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 206,
      "trecho": "## 7. Circuito Completo: O Algoritmo Quântico do Crivo"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 206,
      "trecho": "## 7. Circuito Completo: O Algoritmo Quântico do Crivo"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 208,
      "trecho": "O circuito quântico completo para determinar a primalidade no regime $[1, P_k\\#]$ consiste em:"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 208,
      "trecho": "O circuito quântico completo para determinar a primalidade no regime $[1, P_k\\#]$ consiste em:"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 230,
      "trecho": "O algoritmo de Shor para factorização usa a QFT sobre $\\mathbb{Z}/N\\mathbb{Z}$ para encontrar o período da função $a^x \\bmod N$. O circuito primorial tem uma relação dual:"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 230,
      "trecho": "O algoritmo de Shor para factorização usa a QFT sobre $\\mathbb{Z}/N\\mathbb{Z}$ para encontrar o período da função $a^x \\bmod N$. O circuito primorial tem uma relação dual:"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 246,
      "trecho": "- [quantum_primorial_sieve.js](em_validacao_3/quantum_primorial_sieve.js) — Simulação clássica completa do circuito"
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md",
      "linha": 246,
      "trecho": "- [quantum_primorial_sieve.js](em_validacao_3/quantum_primorial_sieve.js) — Simulação clássica completa do circuito"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/brain/ROADMAP.md",
      "linha": 32,
      "trecho": "| OP-033 | Pipeline c₆ → lower bound de R(6,6) | doc planejamento 13/jul | F-09, F-03 | 26/jul | 🔒 **BLOQUEADA — não avaliar antes de OP-021.** Depende de c₆ em forma fechada, que o lab `STV` mantém bloqueada atrás de gates. Registrada para não se perder: se e quando c₆ for desbloqueada, usar a fórmula para computar o menor p com 6-clique em Paley e comparar com o bound tabelado. Morte: se só reproduz o conhecido, o valor é expositivo (survey), não resultado novo |"
    },
    {
      "termo": "circuit",
      "arquivo": "fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md",
      "linha": 79,
      "trecho": "Como a lógica de circuitos XOR, AND e OR é completamente representável em Forma Normal Conjuntiva (CNF), a equação pode ser codificada em formato DIMACS CNF. SAT solvers modernos (utilizando CDCL - *Conflict-Driven Clause Learning*) conseguem resolver esse tipo de estrutura triangular forçada rapidamente por propagação de unit-clauses e aprendizagem de conflitos, deduzindo bits das folhas para a raiz e eliminando ramos inconsistentes de forma dedutiva em vez de computacional."
    },
    {
      "termo": "circuito",
      "arquivo": "fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md",
      "linha": 79,
      "trecho": "Como a lógica de circuitos XOR, AND e OR é completamente representável em Forma Normal Conjuntiva (CNF), a equação pode ser codificada em formato DIMACS CNF. SAT solvers modernos (utilizando CDCL - *Conflict-Driven Clause Learning*) conseguem resolver esse tipo de estrutura triangular forçada rapidamente por propagação de unit-clauses e aprendizagem de conflitos, deduzindo bits das folhas para a raiz e eliminando ramos inconsistentes de forma dedutiva em vez de computacional."
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 14,
      "trecho": "of K4(Gk(q)) (resp. K3(Gk(q))) yield lower bounds for the multicolor diagonal Ramsey"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 15,
      "trecho": "numbers Rk(4) = R(4, 4, · · · , 4) (resp. Rk(3)). We state explicitly these lower bounds for"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 56,
      "trecho": "lower bound for the two-color diagonal Ramsey number R(4, 4), we show that zero values"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 57,
      "trecho": "for K4(Gk(q)) yield lower bounds for the multicolor diagonal Ramsey num bers Rk(4) ="
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 58,
      "trecho": "R(4, 4, · · ·, 4). We also provide a general formula K3(Gk(q)) and give lower bounds for"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 60,
      "trecho": "explicitly these lower bounds for small k and compare to other known bounds."
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 209,
      "trecho": "powers. It is easy to see that K4(G(17)) = 0 and so we reconﬁrm the lower bound for"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 235,
      "trecho": "matches the best known lower bound. However, this is no longe r the case when k = 4."
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 295,
      "trecho": "which leads to the following corresponding lower bounds for multicolor Ramsey numbers."
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 2161,
      "trecho": "7. Lower bounds for the multicolor Ramsey numbers"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 2381,
      "trecho": "[13] R. Hill, R.W. Irving, On Group Partitions Associated with Lower Bounds for Symmet ric Ramsey"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 2410,
      "trecho": "[29] X. Xiaodong, X. Zheng, G. Exoo, S. P. Radziszowski, Constructive lower bounds on classical multi-"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/INDEX.md",
      "linha": 17,
      "trecho": "| `kunisky_yu_2023_sos_lower_bound_paley_clique.pdf` | Dmitriy Kunisky, Xifan Yu, \"A Degree 4 Sum-Of-Squares Lower Bound for the Clique Number of the Paley Graph\", CCC 2023 | Ponte com complexidade/SoS/pseudorandomness; usar como adjacencia para detectar se invariantes de baixo grau capturam ou falham em capturar camadas verticais. |"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
      "linha": 1279,
      "trecho": "the upper and lower bound for the number of induced Petersen g raph Γ."
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
      "linha": 1348,
      "trecho": "Schwartz inequality, which leads to the lower bound for numb er of induced K4 in"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
      "linha": 1349,
      "trecho": "SRG. In the case of a srg(76, 30, 8, 14), this lower bound is greater than zero. This"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
      "linha": 1680,
      "trecho": "t = 4 , the Proposition 4.2 gives for these X and Y the lower bound of the number"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
      "linha": 1689,
      "trecho": "gave a lower bound of induced K3,3 for even values of t and an upper bound for the"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
      "linha": 1690,
      "trecho": "odd values of t. The lower bounds are all negative and therefore they do not g ive"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
      "linha": 1709,
      "trecho": "last column, where the lower bound is negative."
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
      "linha": 1736,
      "trecho": "our algorithm equals 266 266 000 and the lower bound is 0. The bounds obtained"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
      "linha": 1740,
      "trecho": "of length 4. Even values of t give the lower bound and odd values the upper bound"
    },
    {
      "termo": "lower bound",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.txt",
      "linha": 522,
      "trecho": "We will try to ﬁnd a lower bound on t0; this will yield the result that Γ"
    },
    {
      "termo": "cota inferior",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "linha": 61,
      "trecho": "- **Consequência para a rota.** Se o corolário vale, a cota inferior `ω(P_p) ≥ n(p)` nunca"
    },
    {
      "termo": "cota inferior",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 49,
      "trecho": "| cota inferior `ω(P_p) ≥ n(p)`, `n(p)` = menor não-resíduo (o segmento `{0,…,n(p)-1}` é clique, pois toda diferença é `< n(p)` e portanto resíduo) | **0 violações em 116 primos** |"
    },
    {
      "termo": "cota inferior",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 173,
      "trecho": "`n(p)` = menor não-resíduo quadrático, a cota inferior da §6."
    },
    {
      "termo": "cota inferior",
      "arquivo": "research/evidencias/n-menor-nao-residuo.js",
      "linha": 14,
      "trecho": "// omega(P_p) >= n(p) — a cota inferior usada em MED-C081 secao 2 e secao 6."
    },
    {
      "termo": "P *(=|≠|!=|vs\\.?|versus) *NP",
      "arquivo": "research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py",
      "linha": 72,
      "trecho": "esp = np.abs(np.fft.rfft(g, n=PAD)); del g"
    },
    {
      "termo": "P *(=|≠|!=|vs\\.?|versus) *NP",
      "arquivo": "research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py",
      "linha": 63,
      "trecho": "esp = np.abs(np.fft.rfft(g, n=PAD))"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md",
      "linha": 353,
      "trecho": "# Parte VII — O Circuito Completo"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md",
      "linha": 353,
      "trecho": "# Parte VII — O Circuito Completo"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md",
      "linha": 287,
      "trecho": "### 8. De Bruijn-Newman, Termodinâmica, Topologia, Química e Circuito Quântico"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md",
      "linha": 287,
      "trecho": "### 8. De Bruijn-Newman, Termodinâmica, Topologia, Química e Circuito Quântico"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md",
      "linha": 294,
      "trecho": "- `resultado_circuito_quantico.md`"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md",
      "linha": 294,
      "trecho": "- `resultado_circuito_quantico.md`"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md",
      "linha": 307,
      "trecho": "- A linha de circuito quântico interpreta a decomposição CRT como produto"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md",
      "linha": 307,
      "trecho": "- A linha de circuito quântico interpreta a decomposição CRT como produto"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md",
      "linha": 345,
      "trecho": "| `circuito_quantico_primorial.cpp` | Entropia/estrutura tensorial CRT |"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-compilado-resultados-teoria-rh-2026-05-15.md",
      "linha": 345,
      "trecho": "| `circuito_quantico_primorial.cpp` | Entropia/estrutura tensorial CRT |"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-log-pesquisa.md",
      "linha": 53,
      "trecho": "| 9 | `rh_quantum_primorial_circuit.md` | 🔴 Precisa infra | Simulador quântico |"
    },
    {
      "termo": "lower bound",
      "arquivo": "research/linhagens/psq/PSQ-log-pesquisa.md",
      "linha": 458,
      "trecho": "C_7 = 8.21 é um LOWER BOUND do máximo real (pode ser maior)."
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.log.md",
      "linha": 2,
      "trecho": "id: research.historico.linhagens-psq-psq-rh-quantum-primorial-circuit"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.log.md",
      "linha": 6,
      "trecho": "alvo: research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.log.md",
      "linha": 11,
      "trecho": "# Histórico — PSQ-rh-quantum-primorial-circuit.md"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 2,
      "trecho": "id: PSQ-rh-quantum-primorial-circuit"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 15,
      "trecho": "> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md`"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 32,
      "trecho": "# O Circuito Quântico Primorial"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 32,
      "trecho": "# O Circuito Quântico Primorial"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 39,
      "trecho": "Demonstramos que o Crivo de Eratóstenes sobre módulos primoriais admite uma formulação natural como **circuito quântico** sobre qudits. O Teorema do Resto Chinês fornece a decomposição tensorial do espaço de Hilbert, o crivo é um projector factorizável, a QFT factoriza exponencialmente, e a Elevação Quadrática corresponde a uma porta de quadratura diagonal. A Uniformidade Tensorial ($C_k = O(k)$) emerge como consequência do **entanglement máximo** pós-crivo."
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 39,
      "trecho": "Demonstramos que o Crivo de Eratóstenes sobre módulos primoriais admite uma formulação natural como **circuito quântico** sobre qudits. O Teorema do Resto Chinês fornece a decomposição tensorial do espaço de Hilbert, o crivo é um projector factorizável, a QFT factoriza exponencialmente, e a Elevação Quadrática corresponde a uma porta de quadratura diagonal. A Uniformidade Tensorial ($C_k = O(k)$) emerge como consequência do **entanglement máximo** pós-crivo."
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 237,
      "trecho": "## 7. Circuito Completo: O Algoritmo Quântico do Crivo"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 237,
      "trecho": "## 7. Circuito Completo: O Algoritmo Quântico do Crivo"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 239,
      "trecho": "O circuito quântico completo para determinar a primalidade no regime $[1, P_k\\#]$ consiste em:"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 239,
      "trecho": "O circuito quântico completo para determinar a primalidade no regime $[1, P_k\\#]$ consiste em:"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 261,
      "trecho": "O algoritmo de Shor para factorização usa a QFT sobre $\\mathbb{Z}/N\\mathbb{Z}$ para encontrar o período da função $a^x \\bmod N$. O circuito primorial tem uma relação dual:"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 261,
      "trecho": "O algoritmo de Shor para factorização usa a QFT sobre $\\mathbb{Z}/N\\mathbb{Z}$ para encontrar o período da função $a^x \\bmod N$. O circuito primorial tem uma relação dual:"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 277,
      "trecho": "- [quantum_primorial_sieve.js](em_validacao_3/quantum_primorial_sieve.js) — Simulação clássica completa do circuito"
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/psq/PSQ-rh-quantum-primorial-circuit.md",
      "linha": 277,
      "trecho": "- [quantum_primorial_sieve.js](em_validacao_3/quantum_primorial_sieve.js) — Simulação clássica completa do circuito"
    },
    {
      "termo": "circuit",
      "arquivo": "research/linhagens/shd/SHD-fatoracao-sistema-booleano-gf2.md",
      "linha": 110,
      "trecho": "Como a lógica de circuitos XOR, AND e OR é completamente representável em Forma Normal Conjuntiva (CNF), a equação pode ser codificada em formato DIMACS CNF. SAT solvers modernos (utilizando CDCL - *Conflict-Driven Clause Learning*) conseguem resolver esse tipo de estrutura triangular forçada rapidamente por propagação de unit-clauses e aprendizagem de conflitos, deduzindo bits das folhas para a raiz e eliminando ramos inconsistentes de forma dedutiva em vez de computacional."
    },
    {
      "termo": "circuito",
      "arquivo": "research/linhagens/shd/SHD-fatoracao-sistema-booleano-gf2.md",
      "linha": 110,
      "trecho": "Como a lógica de circuitos XOR, AND e OR é completamente representável em Forma Normal Conjuntiva (CNF), a equação pode ser codificada em formato DIMACS CNF. SAT solvers modernos (utilizando CDCL - *Conflict-Driven Clause Learning*) conseguem resolver esse tipo de estrutura triangular forçada rapidamente por propagação de unit-clauses e aprendizagem de conflitos, deduzindo bits das folhas para a raiz e eliminando ramos inconsistentes de forma dedutiva em vez de computacional."
    },
    {
      "termo": "cota inferior",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 40,
      "trecho": "> l.285-288]), a cota inferior `ω(P_p) ≥ n(p)` citada nas duas passagens nunca passa de"
    },
    {
      "termo": "lower bound",
      "arquivo": "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
      "linha": 69,
      "trecho": "| OP-033 | Pipeline c₆ → lower bound de R(6,6) | doc planejamento 13/jul | F-09, F-03 | 26/jul | 🔒 **BLOQUEADA — não avaliar antes de OP-021.** Depende de c₆ em forma fechada, que o lab `STV` mantém bloqueada atrás de gates. Registrada para não se perder: se e quando c₆ for desbloqueada, usar a fórmula para computar o menor p com 6-clique em Paley e comparar com o bound tabelado. Morte: se só reproduz o conhecido, o valor é expositivo (survey), não resultado novo |"
    }
  ],
  "total_hits": 106,
  "controle_positivo": null,
  "conclusao": "106 ocorrencia(s) para as consultas declaradas em 2156 arquivo(s)"
}

## fontes-t225/openai-math/CONTENTS-familias.txt

===== 003
**003. The quasi-Riemann hypothesis.** Proves that every Dirichlet <i>L</i>-function, including $`\zeta(s)`$, is zero-free in $`\Re s\gt 7/8`$, resolving the quasi-Riemann hypothesis. The same half-plane is zero-free for every finite-order Hecke <i>L</i>-function over $`\mathbb Q(\sqrt{-3})`$. A companion gives a different proof of the zero-free half-plane $`\Re s\gt 11/12`$. ([Lean](lean/docs/003.md))
&emsp;[The Quasi-Riemann Hypothesis: A Zero-Free Half-Plane $`\Re s\gt 7/8`$ ](preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf)
We prove that all finite-order Hecke <i>L</i>-functions over $`\mathbb Q(\sqrt{-3})`$ and all Dirichlet <i>L</i>-functions are zero-free in the half-plane $`\Re s\gt 7/8`$, with the principal pole at <i>s</i> = 1 allowed. In particular, the Riemann zeta function is zero-free in this half-plane, proving the quasi-Riemann hypothesis.
&emsp;[The Quasi-Riemann Hypothesis (alternate 11/12 proof)](preprints/The-Quasi-Riemann-Hypothesis-October-5-2026/paper2.pdf)
We establish the quasi-Riemann hypothesis by proving that every Dirichlet <i>L</i>-function, including Riemann's zeta function, has no zeros in the half-plane $`\mathop{\mathrm{Re}}\nolimits s\gt 11/12`$. More generally, we prove the same zero-free half-plane for every finite-order Hecke <i>L</i>-function over $`K=\mathbb Q(\sqrt{-3})`$. In particular, this rules out the existence of Landau–Siegel zeros.
&emsp;[Uniform exclusion of Landau–Siegel zeros](preprints/Uniform-exclusion-of-Landau-Siegel-zeros-October-1-2026/paper.pdf)
We prove the uniform exclusion of Landau–Siegel zeros. There is an absolute constant <i>c</i> &gt; 0 such that every real zero $`\beta\in(0,1)`$ of every primitive nonprincipal real Dirichlet <i>L</i>-function of conductor <i>q</i> ≥ 3 satisfies $`(1-\beta)\log q\ge c`$.
===== 007
**007. Ordinary two-point correlations and the corrected Elliott conjecture.** Proves the ordinary two-point Chowla conjecture, with a bound $`O(X/(\log X)^c)`$ for Liouville correlation sums along fixed nonproportional affine forms, where <i>c</i> &gt; 0 is absolute. More generally, proves the binary corrected Elliott conjecture for complex multiplicative functions bounded by one when one factor is uniformly nonpretentious against each fixed Dirichlet character times $`n^{it}`$ for $`|t|\le X`$. ([Lean](lean/docs/007.md))
&emsp;[Ordinary two-point correlations of multiplicative functions](preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/final.pdf)
We prove the ordinary two-point Chowla conjecture. For every fixed pair of nonproportional affine forms, the Liouville correlation has a power-of-logarithm saving at every cutoff, with an absolute exponent. We also prove the binary corrected Elliott conjecture for ordinary averages of complex multiplicative functions of modulus at most one, under uniform nonpretentiousness of at least one original factor. This qualitative conclusion holds in fixed residue classes and for fixed nonproportional affine forms.
===== 011
**011. Prime-factor statistics of $`p-1`$.** Proves that the normalized ordered logarithms of the prime factors of $`p-1`$, counted with multiplicity, converge jointly to the Poisson–Dirichlet law $`\mathrm{PD}(1)`$ as <i>p</i> ranges uniformly over primes up to <i>x</i> and $`x\to\infty`$. This resolves the Ford–Konyagin–Luca conjecture. It also proves that infinitely many integers <i>n</i> have more than $`n^{1-\varepsilon}`$ totient preimages, for every <i>ε</i> &gt; 0.
&emsp;[Weighted dilation graphs, smooth shifted primes and totient fibers](preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/paper.pdf)
We prove Erdős's conjecture on the largest fibers of Euler's totient function: for every <i>ε</i> &gt; 0, infinitely many positive integers <i>n</i> have more than $`n^{1-\varepsilon }`$ preimages. We also show that, for every fixed <i>δ</i> &gt; 0, there are at least $`x^{1-o(1)}`$ primes <i>p</i> in $`2x\lt p\le5x`$ whose predecessors have no prime factor exceeding <i>x</i><sup><i>δ</i></sup>.
&emsp;[The Poisson-Dirichlet law for prime predecessors](preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026/paper.pdf)
For a prime <i>p</i> chosen uniformly from $`3\le p\le x`$, list the prime factors of $`p-1`$ in decreasing order, with multiplicity. As $`x\to\infty`$, their logarithms, divided by $`\log(p-1)`$, converge in every finite joint distribution to the Poisson–Dirichlet distribution with parameter one. This proves the conjecture of Ford, Konyagin and Luca.
&emsp;[Prime Predecessors with an Even Number of Prime Factors](preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/paper.pdf)
We prove that there are infinitely many primes <i>p</i> for which $`p-1`$ is squarefree and has an even number of prime factors. Equivalently, there are infinitely many primes <i>p</i> with $`\mu(p-1)=1`$.
===== 012
**012. Independent largest prime factors of consecutive integers.** Resolves the Erdős–Pomerance joint Dickman conjecture: the logarithmic sizes of the largest prime factors of <i>n</i> and $`n+1`$ are asymptotically independent in ordinary natural density. In particular, the integers satisfying $`P^+(n)\lt P^+(n+1)`$ have density 1/2. ([Lean](lean/docs/012.md))
&emsp;[The joint Dickman law for consecutive integers](preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf)
Let $`P^+(n)`$ denote the largest prime factor of <i>n</i>. We prove that $`\log P^+(n)/\log n`$ and $`\log P^+(n+1)/\log n`$ are asymptotically independent in ordinary natural density, with Dickman marginals. This resolves the Erdős–Pomerance joint Dickman conjecture positively and implies that the ordering $`P^+(n)\lt P^+(n+1)`$ has natural density 1/2.
===== 021
**021. A quadratic bound for Jacobsthal’s function.** Answers Jacobsthal's quadratic-bound question: every interval of $`Ck^2`$ consecutive integers contains an integer coprime to any prescribed positive integer with at most <i>k</i> distinct prime divisors, for an absolute constant <i>C</i>. The bound is uniform over prime sets and interval positions and removes the classical logarithmic loss. ([Lean](lean/docs/021.md))
&emsp;[A quadratic bound for Jacobsthal's function](preprints/A-quadratic-bound-for-Jacobsthals-function-September-25-2026/paper.pdf)
Let $`h(k)`$ be the least integer such that every interval of $`h(k)`$ consecutive integers contains an integer coprime to any prescribed positive integer having at most <i>k</i> distinct prime divisors. We prove $`h(k)\ll k^2/(\log\log(3k))^2`$, giving an affirmative answer to Jacobsthal's quadratic-bound question.
===== 026
**026. Positive lower density of large prime gaps.** For every fixed <i>C</i> &gt; 0, a positive proportion of consecutive prime gaps exceed $`C\log p_n`$, throughout every sufficiently large initial segment of the primes. The proportion may depend on <i>C</i>. Consequently, the indices where $`p_n/n`$ increases have positive lower density, answering Erdős and Prachar. ([Lean](lean/docs/026.md))
&emsp;[Positive lower density of large prime gaps](preprints/Positive-lower-density-of-large-prime-gaps-September-25-2026/main.pdf)
For every fixed <i>C</i> &gt; 0, we prove that a positive proportion of consecutive prime gaps exceed $`C\log p`$, where <i>p</i> is the smaller prime. The proportion is bounded below for every sufficiently large initial segment of the prime sequence, with a constant depending on <i>C</i>. It follows that the indices at which $`p_n/n`$ increases have positive lower asymptotic density, answering a question of Erdős and Prachar.

## fontes-t225/openai-math/formalization-extrato.yaml

status:
  scope: "Partial progress."
  # Entries use source-qualified declaration names and the files containing them.

    - comparator_config: ComparatorChallenges/DirichletSevenEighths.json
      declaration: OAI.DirichletCharacter.LFunction_ne_zero_of_seven_eighths_lt_re
      file: OAI/NumberTheory/DirichletL/Nonvanishing.lean

    - comparator_config: ComparatorChallenges/HeckeSevenEighths.json
      declaration: OAI.SevenEighths.HeckeFamily.LFunction_ne_zero_of_seven_eighths_lt_re
      file: OAI/NumberTheory/DirichletL/Hecke/Nonvanishing.lean

    - comparator_config: ComparatorChallenges/Jacobsthal.json
      declaration: OAI.Erdos970.Erdos970Final.erdos_970_quadratic
      file: OAI/NumberTheory/Jacobsthal/Conclusions/QuadraticBound.lean

    - comparator_config: ComparatorChallenges/QuasiRiemannHypothesis.json
      declaration: OAI.riemannZeta_ne_zero_of_seven_eighths_lt_re
      file: OAI/NumberTheory/DirichletL/Nonvanishing.lean

    - comparator_config: ComparatorChallenges/SiegelZeros.json
      declaration: OAI.SiegelZeros.WeightedTorusJets.exists_absolute_real_zero_gap
      file: OAI/NumberTheory/SiegelZeros/Conclusions/Theorem.lean

review:
  status: unchecked

## fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md

# Complexidade NP / Bacias CRT — Resumo & Próximos Passos

> **Frente C** | **Status:** Fases 1-4 COMPLETAS, draft LaTeX PRONTO

---

## Estado Atual

Todas as 4 fases concluídas com resultados sólidos:

| Fase | Objetivo | Status |
|:----:|----------|:------:|
| 1 | Coleta de dados do pico de dificuldade (Critical Hardness) | ✅ |
| 2 | Análise da "Constante de Colapso" | ✅ |
| 3 | Conexão com Fragilidade e Entropia | ✅ |
| 4 | Preprint acadêmico (CS.CC + Física Estatística) | ✅ |

## Resultados Confirmados

| # | Descoberta | Verificação |
|---|------------|:-----------:|
| 1 | **K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅ |
| 2 | **K_crit(97) ≥ 257** — confirmado por CP-SAT (vs 250 do annealing) | SAT solver ✅ |
| 3 | **Transição abrupta**: K=257 SAT (713s) → K=258 TIMEOUT (4h) | Reproduzível ✅ |
| 4 | **E_R ≈ 0** no ponto crítico — sem excesso de redundância | Scripts ✅ |
| 5 | **Escada causal U < B < A < C < D** — 5 grupos separados | 50 seeds ✅ |
| 6 | **Basin-Driven Annealing (D)**: gap mediano 716 (762.5% amplificação) | 50 seeds ✅ |
| 7 | **D2 > D > D3** em gap mediano — energia ponderada vence | 50 seeds ✅ |
| 8 | **Efeito Elástico**: min F_K ⇏ max A_c (robustez ≠ elasticidade) | Confirmado ✅ |
| 9 | **Simetria de grupo** no ponto crítico: Z₂ × Z₃ × Z₂ para n=9 | Contagem exata ✅ |

## Inovações

1. **Substituição do Randomness**: usar primos como gerador pseudo-aleatório natural (vs Random K-SAT)
2. **3 propriedades ortogonais**: viabilidade central, robustez interna, elasticidade lateral
3. **Basin-Driven Annealing**: otimização explícita de margens laterais (D > C > A > B > U)
4. **Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)

## Próximos Passos

| # | Ação | Prioridade | Esforço |
|:-:|------|:----------:|:-------:|
| 1 | **Revisão final do draft LaTeX** (`draft_artigo_fase1.tex`, 19KB) | 🥇 | 1 sessão |
| 2 | **Submeter ao arXiv** — cs.CC + math-ph | 🥇 | 30 min |
| 3 | **Prova formal de UNSAT para K=258** (B=97) — certificado de impossibilidade | 🥈 | difícil |
| 4 | **Escalar B**: rodar Grupo D para B=500, B=1000 e mapear K_crit(B) | 🥈 | 1 sessão |
| 5 | **Gráficos de publicação**: K_crit vs π(B), fragilidade vs gap, Λ vs A_c | 🥈 | 1 sessão |
| 6 | **Comparar com literatura** de Jacobsthal, sistemas de cobertura existentes | 🥉 | pesquisa |

## Bloqueadores

- Draft LaTeX pronto e rico (19KB) — falta revisão final + figuras
- K=258 TIMEOUT não prova UNSAT — precisa de solver mais potente ou certificado

## Arquivos-chave
- `ROADMAP_PROXIMOS_PASSOS.md` — roadmap completo (4 fases)
- `Bacias Compostas Induzidas por CRT.md` — artigo-documento principal (36KB, 799 linhas)
- `draft_artigo_fase1.tex` — draft LaTeX para submissão
- `LOG_PESQUISA.md` — registro de tentativas
- `codigo/` — scripts Python (ortools CP-SAT, annealing)

## fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md

# CLAIM C-021: Isomorfismo Crivo de Primos ↔ Crivo de Cliques

> **Status:** ✅ Validado computacionalmente (3 pilares independentes, erro zero)
> **Fronteira:** F-03 (NP × Bacias CRT)
> **Data:** 19/mai/2026
> **Origem:** Laboratório OP-016 — Ramsey, Paley e Clique Máximo
> **Código:** `labs/ramsey_paley_clique/src/`

---

## Enunciado

O Crivo de Eratóstenes e o problema do Clique Máximo **são instâncias do mesmo problema de filtragem combinatória** (Inversão de Möbius num poset de restrições), separados unicamente por um fator de **curvatura geométrica**:

$$\text{Curvatura}(k) = \frac{k(k-1)}{(k-2)(k-3)}$$

| $k$ | Curvatura | Desvio de 1.0 |
|-----|-----------|---------------|
| 4   | 6.000     | 5.000         |
| 5   | 3.333     | 2.333         |
| 10  | 1.607     | 0.607         |
| 20  | 1.242     | 0.242         |
| 100 | 1.041     | 0.041         |
| ∞   | **1.000** | **0.000**     |

Quando a curvatura $= 1$ (restrições independentes via CRT), o problema é polinomial. Quando $> 1$ (correlação geométrica), é NP-Difícil. A convergência para 1 prova que os dois crivos são o mesmo objeto em escalas diferentes.

---

## Dicionário de Tradução (8 pares validados)

| Crivo de Primos | Crivo de Cliques |
|---|---|
| $\zeta(s) = \prod_p (1 - p^{-s})^{-1}$ | $\det(I - zA)$ (polinômio característico) |
| Zeros $\rho$ de $\zeta(s)$ | Autovalores $\lambda_i$ de $A$ |
| Polo em $s = 1$ | $\lambda_{\max} = d$ (grau) |
| Primeiro zero ($t \approx 14.13$) | $\lambda_{\min}$ (oscilação dominante) |
| $\text{Li}(x)$ | Hoffman bound: $V \cdot \frac{-\lambda_{\min}}{-\lambda_{\min} + \lambda_{\max}}$ |
| $\pi(x)$ | $\omega(G)$ (clique máximo) |
| $\psi(x) = x - \sum x^\rho/\rho$ | $\text{tr}(A^k) = \sum \lambda_i^k$ |
| $\phi(P\#)/P\#$ | Taxa da Roda Topológica |

---

## Pilar 1 — Oráculo Espectral (`spectral_oracle.cpp`)

Autovalores da adjacência de Paley = zeros de zeta topológicos.

| $p$ | $\lambda_{\max}$ | $\lambda_{\min}$ | Hoffman | $\omega$ | $\sqrt{p}$ |
|-----|-------------------|-------------------|---------|----------|------------|
| 13  | 6.00 | -2.30 | 3.61 | 3 | 3.61 |
| 29  | 14.00 | -3.19 | 5.39 | 4 | 5.39 |
| 61  | 30.00 | -4.41 | 7.81 | 5 | 7.81 |
| 97  | 48.00 | -5.42 | 9.85 | 6 | 9.85 |

Fórmula Explícita: $\text{tr}(A^3)/6$ = triângulos brutos, **erro zero em 12 instâncias**.

---

## Pilar 2 — Roda Topológica (`topological_wheel.cpp`)

Filtragem por vizinhança local em Erdős-Rényi G(100, $p$), buscando $K_5$:

| Densidade | N1 (conn≥3) | N2 (tri≥1) | N3 (K4≥1) |
|-----------|-------------|------------|-----------|
| 10%       | 6.7%        | 5.5%       | **0.0%**  |
| 20%       | 75.5%       | 66.4%      | **9.2%**  |
| 30%       | 99.5%       | 98.7%      | **72.3%** |
| 50% (Paley) | 100%     | 100%       | **100%** (pior caso) |

Cascata análoga à Roda Primorial: mod 2 (50%) → mod 6 (33%) → mod 30 (27%).

---

## Pilar 3 — Curvatura Medida (`curvature_capstone.cpp`)

Em G(30, 80%):

| $k$ | Curvatura medida | Curvatura teórica (upper bound) |
|-----|------------------|----------------------------------|
| 4   | 2.96             | 6.00                             |
| 5   | 1.63             | 3.33                             |
| 6   | 1.29             | 2.50                             |

Curvatura estritamente > 1 em todos os $k$ ✓. Monótona decrescente ✓. Fórmula teórica é upper bound (matching puro) ✓.

---

## Consequências

1. **Origem da NP-dificuldade = curvatura.** Curvatura = 1 → P (CRT). Curvatura > 1 → NP-Difícil.
2. **Paley é o pior caso** para filtros locais (quase-aleatoriedade impede filtragem pela Roda).
3. **Motor Primorial de 3 Engrenagens** é portável para grafos (poda de 80-98.5% validada em $P_{17}$–$P_{61}$).
4. Conecta F-03 (NP × CRT) com F-05 (Teoria RH) via o dicionário zeros↔autovalores.
5. **PNT Topológico** confirmado: a distribuição de ciclos primos nos Grafos de Paley obedece ao mesmo teorema que governa os primos nos inteiros.

---

## Pilar 4 — Ihara Zeta e PNT Topológico (`ihara_zeta_pnt.cpp`)

A Ihara Zeta de um grafo $G$ é:
$$\zeta_G(u) = \prod_{[C] \text{ primo}} (1 - u^{|C|})^{-1}$$

Mesma forma de produto de Euler que $\zeta(s) = \prod_p (1 - p^{-s})^{-1}$.

### PNT Topológico: $\pi_G(L) \sim d^L / L$

Medido em Paley($97$), grau $d=48$:

| $L$ | $\pi_G(L)$ medido | $d^L/L$ (PNT) | Ratio | Erro relativo |
|-----|--------------------:|---------------:|------:|--------------:|
| 3   | 35.696 | 36.864 | 0.9683 | 3.17% |
| 5   | 50.931.984 | 50.960.794 | 0.9994 | 0.06% |
| 7   | 83.866.186.032 | 83.866.906.039 | 1.0000 | 0.0009% |
| 10  | 6.492.506.305.058.040 | 6.492.506.210.854.502 | 1.0000 | **0.0000015%** |

Convergência exponencial para 1.0, com erro controlado pelos autovalores não-triviais — exatamente como os zeros de $\zeta(s)$ controlam o erro do PNT clássico.

### RH Topológica (Condição de Ramanujan)

Todos os Grafos de Paley testados satisfazem $|\lambda_{\text{NT}}| \le 2\sqrt{q}$:

| $p$ | $|\lambda_{\text{NT}}|$ | Bound $2\sqrt{q}$ | RH |
|-----|:-----------------------:|:------------------:|:--:|
| 13  | 2.30 | 4.47 | ✅ |
| 29  | 3.19 | 7.21 | ✅ |
| 53  | 4.14 | 10.00 | ✅ |
| 73  | 4.77 | 11.83 | ✅ |
| 97  | 5.42 | 13.71 | ✅ |

**A RH do grafo vale em todos os casos** → o PNT Topológico tem erro exponencialmente pequeno.

### Dicionário Ihara (extensão do dicionário principal)

| Teoria dos Números | Teoria dos Grafos (Ihara) |
|---|---|
| $\zeta(s)$ | $\zeta_G(u)$ |
| Primos $p$ | Ciclos primos $[C]$ do grafo |
| $\pi(x) \sim x / \ln x$ | $\pi_G(L) \sim d^L / L$ |
| Zeros $\rho$ de $\zeta$ | Polos $1/\lambda_i$ de $\zeta_G$ |
| RH: $\text{Re}(\rho) = 1/2$ | Ramanujan: $|\lambda| \le 2\sqrt{q}$ |
| PNT | PNT Topológico |

---

## Código de Validação

Localização: `brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/`

| Arquivo | Papel |
|---------|-------|
| `spectral_oracle.cpp` | Pilar 1: autovalores → Hoffman bound |
| `topological_wheel.cpp` | Pilar 2: Roda Topológica (ER + Paley) |
| `curvature_capstone.cpp` | Pilar 3: medição empírica de curvatura |
| `ihara_zeta_pnt.cpp` | Pilar 4: Ihara Zeta, PNT Topológico, Ramanujan |

Código original do laboratório: `labs/ramsey_paley_clique/src/` (inclui também `isomorfismo_binomio.cpp`, `bbmc_decaimento.cpp` e 17 outros programas)

## artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex

\documentclass[11pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{graphicx}
\usepackage{hyperref}
\usepackage{booktabs}
\usepackage{geometry}
\geometry{margin=1in}

\newtheorem{conjecture}{Conjecture}
\newtheorem{observation}{Observation}
\newtheorem{proposition}{Proposition}

\title{\textbf{Algebraic Degeneracy at the Jacobsthal Boundary:\\Solution Counting and Symmetry in Extremal Modular Coverings}}
\author{Guilherme Farias Lima \\ Independent Researcher}
\date{May 2026}

\begin{document}

\maketitle

\begin{abstract}
Given the first $n$ primes, a \textit{modular covering} of length $K$ is an assignment of phases $\phi_{p_i} \in \{0, \dots, p_i-1\}$ such that every integer in $[0, K-1]$ is congruent to some $\phi_{p_i}$ modulo $p_i$. The maximum achievable $K$ is governed by Jacobsthal's function $j(P_n\#)$. We perform exact enumeration of the solution set $\mathcal{S}(K)$ for all primorials up to $P_{10}\# = 29\#$ (phase space $> 6.4 \times 10^9$). Our main finding is that at the critical boundary $K_{crit} = j(P_n\#) - 1$, the number of valid coverings collapses to a small residual degeneracy --- exactly $\mathcal{N} = 2$ for four of five tested cases ($n = 6, 7, 8, 10$). The two extremal solutions differ only in the phases of the two largest primes, related by a CRT-consistent translation with shifts $(\Delta_{n-1}, \Delta_n) = (p_{n-1}-2, 2)$. For $n = 9$, the degeneracy increases to $\mathcal{N} = 12$, decomposing as $\mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_2$. We conjecture that this $\mathbb{Z}_2$ symmetry is the fundamental algebraic invariant of the Jacobsthal boundary, and that hierarchical prime locking --- small primes lose all freedom while large primes retain residual degrees of freedom --- is universal. Supporting context includes: validation of $K_{crit}$ against OEIS A048670 for all primorials up to $97\#$, confirmation of the quadratic scaling $K_{crit} = O(n^2)$ consistent with Iwaniec's theorem, and analysis of solver effort near the transition.
\end{abstract}

\section{Introduction}
The computational difficulty of constraint satisfaction problems (CSPs) varies dramatically across instances. The phenomenon of \textit{critical hardness} --- the sharp increase in solver effort near the satisfiability threshold --- has been extensively documented in random ensembles, most notably Random 3-SAT at the critical clause-to-variable ratio $\alpha_c \approx 4.267$ \cite{MSL92,MZKST99,CKT91}.

A natural but under-explored question is whether \textit{deterministic} systems --- those governed by rigid mathematical laws rather than stochastic constraint generation --- exhibit analogous phase transitions. In this paper, we study the Modular Covering Problem over primorial moduli, where the arithmetic of prime numbers provides a fully deterministic constraint structure via the Chinese Remainder Theorem (CRT). The satisfiability boundary of this problem coincides with Jacobsthal's function $j(P_n\#)$, a classical object of analytic number theory \cite{Erdos50,Iwaniec78}.

Our central contribution is not the phase transition itself (which follows from the definition of Jacobsthal's function) but rather the \textbf{algebraic structure of the solution set at the critical boundary}. Through exact enumeration of the full phase space $\prod_{p \le B} p$ (reaching $6.5 \times 10^9$ for $B = 29$), we discover that the extremal coverings exhibit a clean symmetry structure dominated by a $\mathbb{Z}_2$ factor, with a hierarchical locking phenomenon where small primes are rigidly constrained while large primes retain residual freedom. These findings connect the combinatorics of extremal covering systems with the algebraic geometry of the Jacobsthal boundary.

\section{The Modular Covering Problem}
Given the set of the first $n$ primes $\mathcal{P}_n = \{p_1, p_2, \dots, p_n\}$ and a target interval size $K$, the \textbf{Modular Covering Problem} asks:

\begin{quote}
Does there exist a set of phases $\phi_{p_i} \in \{0, \dots, p_i - 1\}$ such that every integer $t \in [0, K-1]$ satisfies $t \equiv \phi_{p_i} \pmod{p_i}$ for at least one $i$?
\end{quote}

Each prime $p_i$ contributes a periodic ``shadow'' of period $p_i$ covering positions congruent to $\phi_{p_i}$. The question is whether these shadows can be arranged to cover an entire interval of length $K$.

The satisfiability boundary is governed by \textbf{Jacobsthal's function} $j(m)$, defined as the smallest integer $j$ such that every sequence of $j$ consecutive integers contains at least one coprime to $m$. Equivalently, $j(m) - 1$ is the length of the longest run of consecutive integers all sharing a common factor with $m$. For the primorial $P_n\# = \prod_{i=1}^{n} p_i$, a covering of length $K$ exists if and only if $K < j(P_n\#)$, giving:
\[
K_{crit}(n) = j(P_n\#) - 1.
\]

\section{Experimental Setup and Validation}
We utilized Google's CP-SAT solver (from OR-Tools) to evaluate the satisfiability of the Modular Covering Problem. For each prime bound $B$ ($n = \pi(B)$), we monotonically increased $K$, recording the solver status (SAT, UNSAT, or TIMEOUT), wall-clock time, and number of search branches explored. We emphasize that the branch counts reported throughout this paper are properties of the \textit{solver's search heuristic}, not measures of the problem's intrinsic computational complexity; different solvers or variable orderings would produce different counts.

\subsection{Validation Against OEIS A048670}
All empirically determined values of $K_{crit}$ were cross-validated against the OEIS sequence A048670 \cite{OEIS_A048670}, which tabulates $j(P_n\#)$. The agreement is exact for all 10 tested instances (Table~\ref{tab:validation}).

\begin{table}[h]
\centering
\begin{tabular}{cccccc}
\toprule
$n$ & $B$ & $K_{crit}$ (solver) & $j(P_n\#)$ (OEIS) & Status at $K_{crit}+1$ & Match \\
\midrule
6  & 13 & 21  & 22  & UNSAT   & \checkmark \\
7  & 17 & 25  & 26  & UNSAT   & \checkmark \\
8  & 19 & 33  & 34  & UNSAT   & \checkmark \\
9  & 23 & 39  & 40  & UNSAT   & \checkmark \\
10 & 29 & 45  & 46  & UNSAT   & \checkmark \\
11 & 31 & 57  & 58  & UNSAT   & \checkmark \\
14 & 43 & 89  & 90  & UNSAT   & \checkmark \\
15 & 47 & 99  & 100 & UNSAT   & \checkmark \\
20 & 71 & 173 & 174 & UNSAT   & \checkmark \\
25 & 97 & 257 & 258 & TIMEOUT$^*$ & \checkmark \\
\bottomrule
\end{tabular}
\caption{Cross-validation of $K_{crit}$ against Jacobsthal's function (OEIS A048670). $^*$For $B=97$, the solver timed out at 1200s for $K=258$ rather than proving UNSAT; the value $j(97\#) = 258$ is cited from the OEIS and not independently confirmed by our solver.}
\label{tab:validation}
\end{table}
% --- nota datada T-241 / OP-904 (2026-10-12); acrescimo, nada acima foi alterado ---
\noindent\emph{Dated note (2026-10-12; T-241, from OP-904). Internal project note, not author text.}
The caption of Table~\ref{tab:validation} says the solver timed out at 1200~s for $K=258$. The lab texts say
4~h: Bacias CRT, Experiment~10 (line 605 of the source); \texttt{RESUMO.md} of this same folder (line 24); and the
Frente~G article (Experiment~9, $K=258$ and $K=260$ ``$>$4~h''; Bacias ``Experiment~10'' and the article's
``Experiment~9'' are the same experiment). Reading the project records
[\texttt{research/tarefas/T-241/outbox/codigo/verifica-t241.js}, sections C--E; code recovered with
\texttt{git show 4dcad5c4}]: (i) the 1200~s is \emph{inferred} to be \texttt{timeout\_sec=1200} (line 97) of
\texttt{orquestrador\_transicao\_fase.py}, the Frente~C script that records status, wall time and branches (the method
paragraph, line 48, describes those three); it stops at the first TIMEOUT, its model uses integer phase variables
with \texttt{OnlyEnforceIf} and does not fix $\phi_2$. (ii) The 4~h is reported for the lab experiment, whose model
(8 threads, one-hot Boolean variables, $\phi_2$ fixed to $0$) is described only in the Frente~G article (line 271);
it is \emph{inferred} to resemble \texttt{solver\_bs\_multi.py} by formulation, not by use, since that script targets
$B=101..109$ with 300~s; no surviving script carries 4~h. (iii) Rival explanation, not excluded: the caption took
1200~s from the orquestrador constant for a $K=258$ that actually came from the 4~h run; \texttt{RESUMO.md} line 24
of the same folder says 4~h. So the two limits seem to belong to two different CP-SAT models, but which of them
produced the $K=258$ TIMEOUT of this table is \emph{not recorded} anywhere found: no log, CSV or output of either run
exists in the git tree of commit \texttt{4dcad5c4} (0 candidate paths; the reviewer reports the same over the whole git
history); the attribution rests on a code constant and on text, not on a run record. The Frente~C texts also
disagree with each other (this caption: 1200~s; \texttt{RESUMO.md} line 24: 4~h). Suggested for the author to decide
(not applied): state in the caption the limit and the model of the run actually reported, or cite both runs.
\par
% --- fim da nota datada T-241 ---

\subsection{Quadratic Scaling}
The ratio $K_{crit}/n^2$ is bounded and decreasing from 0.583 to 0.411 over the range $n = 6$ to $n = 25$ (Figure~\ref{fig:quadratic}), confirming the quadratic upper bound $K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem \cite{Iwaniec78}. The ratio has not stabilized to a constant; it continues to decay slowly, consistent with a refined asymptotic $j(P_n\#) \sim c \cdot n^2 / g(n)$ where $g(n)$ grows slowly (conjecturally logarithmically). Determining the precise form of $g(n)$ remains an open problem.
% --- dated note T-232 / OP-883 (2026-10-11); addition only, nothing above was changed ---
% (b) "decreasing": the ratio K_crit/n^2 of Table tab:validation (lines 59-68 of this file) is not
%     monotone. It rises from n=7 (0.5102) to n=8 (0.5156) and from n=10 (0.4500) to n=11 (0.4711)
%     [research/tarefas/T-232/outbox/codigo/verifica-t232.js, section C]. The endpoints quoted in the
%     sentence above are right (0.5833 at n=6, 0.4112 at n=25). The same ten (B, K_crit, j) triples
%     coincide with the published series (h(k)-1 for k=6..54, T-226): there the ratio rises in 13 of
%     48 steps; maximum 0.5833 (k=6), minimum 0.2939 (k=54). So "decreasing" holds as a trend, not stepwise.
% (a) "consistent with Iwaniec's theorem" (also in the abstract, line 23, and in line 178): the sources
%     read by this project attribute to Iwaniec a bound with a logarithmic factor, not a plain O(n^2);
%     see the note after the Related Work paragraph. A finite table (n <= 25) cannot confirm an
%     asymptotic bound either way; "confirming" is the author's reading, not a measurement.
% --- end of dated note ---
% --- nota datada T-244 / OP-903 (2026-10-13); acrescimo, nada acima foi alterado ---
\noindent\emph{Dated note (2026-10-13; T-244, from OP-903; internal note, not the author's text).}
The sentence above, ``confirming the quadratic upper bound $K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem'' (also in the abstract), appeals to \cite{Iwaniec78}. The body of that paper was read by this project after the earlier dated notes in this file [read: Iwaniec 1978, full text, OCR layer, pages 227--229 by OCR only; Iwaniec 1971, pages 1--3 and 28--30 by image, pages 4--27 not read]. What it proves carries a logarithmic factor: $C(r) \ll r^2 \log^2 r$ for $r$ arbitrarily chosen primes (Corollary, 1978) and $C_0(r) \ll r^2 \log^2 r$ for the first $r$ primes (Theorem~2, 1971). With $h(k) = j(p_1 \cdots p_k)$ this reads $h(k) \ll k^2 \log^2 k$ (the translation is the project's, not the papers'). The phrase ``the body of Iwaniec 1978 and 1971 was NOT read'' in the source comment after the Related Work paragraph is therefore obsolete; the phrase ``none of the lines read attributes a plain $O(n^2)$ to Iwaniec'' also holds for the pages now read. A finite table with $n \le 25$ is compatible with $n^2 \log^2 n$ as with $n^2$, so it does not discriminate between them; details in the T-244 dated note after the Related Work paragraph.
\par
% --- fim da nota datada T-244 ---

\begin{figure}[htbp]
\centering
\includegraphics[width=0.85\textwidth]{codigo/figures/fig3_quadratic_scaling.png}
\caption{The ratio $K_{crit}/n^2$ as a function of $n = \pi(B)$, confirming $O(n^2)$ scaling with a slowly decaying coefficient.}
\label{fig:quadratic}
\end{figure}

\subsection{Solver Effort Near the Boundary}
Near $K_{crit}$, the CP-SAT solver exhibits a dramatic increase in search branches. For $B=47$ ($n=15$), the number of branches grows from $\sim$4,000 at $K=85$ to $\sim$112,000 at $K=99$ ($K_{crit}$), and the UNSAT proof at $K=100$ requires $\sim$1,350,000 branches (Figure~\ref{fig:branches}). This solver effort explosion is qualitatively analogous to the critical slowdown observed in Random K-SAT \cite{MZKST99}, though we caution that the comparison is structural rather than formal: the parameters $n$ and $K$ in our system do not correspond directly to the variables and clauses of K-SAT.

\begin{figure}[htbp]
\centering
\includegraphics[width=0.85\textwidth]{codigo/figures/fig1_branches_explosion.png}
\caption{Solver search branches (log scale) as a function of $K$ for $B=43$ and $B=47$. The UNSAT proof (cross markers) requires substantially more branches than the hardest SAT instance. Note: branch counts are solver-dependent and reflect heuristic effort, not intrinsic problem complexity.}
\label{fig:branches}
\end{figure}

\section{Main Result: Algebraic Degeneracy of the Jacobsthal Boundary}
We now present our central contribution. Rather than studying the solver's behavior, we ask a structural question: \textbf{how many valid coverings exist at the critical boundary?}

\subsection{Exact Enumeration Method}
For each primorial $P_n\#$, the phase space has size $\prod_{i=1}^n p_i$. We enumerate all phase configurations achieving complete coverage of $[0, K-1]$ via recursive bitmask search with pruning. Positions $[0, K-1]$ are encoded as a $K$-bit integer; for each prime $p$ and phase $\phi \in \{0, \dots, p-1\}$, we precompute the coverage bitmask. The search recurses over primes (largest first) with early termination when the union of remaining masks cannot cover the missing bits. For $B = 29$ ($\prod p_i \approx 6.47 \times 10^9$), the enumeration completes in $\sim$60 seconds using C with \texttt{-O3} optimization.

\subsection{Solution Count Collapse}
Table~\ref{tab:degeneracy} and Figure~\ref{fig:collapse} present the exact solution counts.

\begin{figure}[htbp]
\centering
\includegraphics[width=0.85\textwidth]{codigo/figures/fig2_solution_collapse.png}
\caption{Monotone collapse of the solution count $\mathcal{N}(K)$ as $K \to K_{crit}$. All curves converge to $\mathcal{N} = 2$ at the boundary (dashed line), except $B=23$ which converges to $\mathcal{N} = 12$.}
\label{fig:collapse}
\end{figure}

\begin{table}[h]
\centering
\begin{tabular}{ccccccc}
\toprule
$n$ & $B$ & $|\text{Phase Space}|$ & $\mathcal{N}(K_{crit}-2)$ & $\mathcal{N}(K_{crit}-1)$ & $\mathcal{N}(K_{crit})$ & $\mathcal{N}(K_{crit}+1)$ \\
\midrule
6  & 13 & 30,030          & 6     & 4   & \textbf{2}  & 0 \\
7  & 17 & 510,510         & 26    & 4   & \textbf{2}  & 0 \\
8  & 19 & 9,699,690       & 8     & 4   & \textbf{2}  & 0 \\
9  & 23 & 223,092,870     & 38    & 24  & \textbf{12} & 0 \\
10 & 29 & 6,469,693,230   & 32    & 4   & \textbf{2}  & 0 \\
\bottomrule
\end{tabular}
\caption{Exact solution counts near the Jacobsthal boundary. The number of valid coverings collapses monotonically to a small residual degeneracy at $K_{crit}$, then to zero.}
\label{tab:degeneracy}
\end{table}

\begin{observation}
For all five primorials tested, $\mathcal{N}(K_{crit})$ is even. This is consistent with (and partially explained by) the $\mathbb{Z}_2$ symmetry described below.
\end{observation}

\subsection{The Dominant $\mathbb{Z}_2$ Symmetry}
For $n \in \{6, 7, 8, 10\}$, exactly $\mathcal{N}(K_{crit}) = 2$. Exhaustive extraction of the two solutions reveals a precise structure:

\begin{enumerate}
\item The two solutions share \textit{identical} phases for all primes $p \le p_{n-2}$.
\item They differ only in the phases of the two largest primes $p_{n-1}$ and $p_n$.
\item The transformation connecting them shifts $\phi_{p_{n-1}}$ by $p_{n-1} - 2$ and $\phi_{p_n}$ by $2$, with all other phases invariant.
\end{enumerate}

This CRT-consistent translation is an involution (applying it twice returns to the original configuration modulo each prime), generating a $\mathbb{Z}_2$ action on the solution set.

\begin{conjecture}[Dominant $\mathbb{Z}_2$ Degeneracy]
\label{conj:z2}
For all but finitely many $n$, the extremal covering at $K_{crit}(n) = j(P_n\#) - 1$ satisfies $\mathcal{N}(K_{crit}) = 2$, with the two solutions related by the CRT-consistent translation $(\Delta_{n-1}, \Delta_n) = (p_{n-1}-2, \; 2)$.
\end{conjecture}

We verified this conjecture computationally for $n \in \{6, 7, 8, 10\}$ and identified $n = 9$ as a counterexample to the strict $\mathcal{N}=2$ claim but not to the underlying $\mathbb{Z}_2$ factor.

\subsection{The Anomalous Case $n = 9$ ($B = 23$)}
For $n = 9$, the degeneracy increases to $\mathcal{N} = 12$. Exhaustive extraction of all 12 solutions reveals a clean algebraic decomposition. The smallest primes ($p = 2, 3$) are universally fixed. The intermediate primes ($p = 5, 7, 11, 13$) admit exactly two joint configurations. The three largest primes ($p = 17, 19, 23$) admit $3 \times 2$ joint configurations within each intermediate mode. The symmetry group decomposes as:
\begin{equation}
\text{Sym}(K_{crit}, n{=}9) \cong \mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_2,
\end{equation}
yielding $|G| = 12$. Crucially, the $\mathbb{Z}_2$ factor from the two largest primes persists within this richer structure. The return to $\mathcal{N} = 2$ at $n = 10$ shows that the additional factors at $n = 9$ are a localized anomaly, not a monotone trend.

\subsection{Hierarchical Prime Locking}
Across all five cases, a universal hierarchy emerges:

\begin{observation}[Hierarchical Locking]
At the Jacobsthal boundary, the small primes are rigidly locked with zero residual freedom, while the largest primes retain the only combinatorial degrees of freedom.
\end{observation}

The ``locking frontier'' advances with $n$: as more primes are included, the smallest primes are the first to lose all phase freedom, and the degrees of freedom concentrate in the tail of the prime sequence.

\section{Covering Density at the Boundary}
For a valid covering with phases $\{\phi_p\}$, define the \textit{coverage vector} $C(t) = \sum_{p} \mathbf{1}_{t \equiv \phi_p \pmod{p}}$ for $t \in [0, K-1]$, and the mean redundancy $R_K = \frac{1}{K}\sum_{t} C(t)$.

For any phase assignment, $R_K = \frac{1}{K} \sum_p \lfloor K/p \rfloor$, which converges to $\sum_{p \le B} 1/p$ as $K \to \infty$ independently of the phases chosen. Thus the mean covering density is \textit{asymptotically determined} by the prime harmonic sum $S_B = \sum_{p \le B} 1/p$ and carries no information about the difficulty of the covering problem.

The structurally informative metric is the \textbf{fragility} $F = \#\{t : C(t) = 1\}/K$, the fraction of singly-covered (``vulnerable'') positions. However, we note that $F$ depends on \textit{which} valid covering is examined; since $\mathcal{N}(K_{crit}) \ge 2$, different solutions may have different fragility profiles. The values reported below are for the specific solution returned by the CP-SAT solver and should not be interpreted as structural invariants.

For $B = 47$ ($K_{crit} = 99$), the solver-reported fragility fluctuates between 32\% and 41\% as $K$ traverses the SAT regime, while the mean redundancy tracks $S_{47} \approx 1.66$ to within $\pm 0.03$. At $K_{crit} + 1$, the solver's search tree explodes by $\sim$27$\times$ in its exhaustive proof of UNSAT.

\section{Related Work}
The study of phase transitions in combinatorial optimization originates with Cheeseman, Kanefsky, and Taylor \cite{CKT91} and was systematized for Random K-SAT by Mitchell, Selman, and Levesque \cite{MSL92}. The statistical mechanics perspective was developed by Monasson et al.\ \cite{MZKST99}. We note that our system differs structurally from Random K-SAT: the constraints are deterministic and periodic, and the control parameter $K$ (interval length) does not correspond directly to the clause-to-variable ratio of K-SAT.

Jacobsthal's function and covering systems have been studied since Erd\H{o}s \cite{Erdos50}. The quadratic upper bound $j(P_n\#) = O(n^2)$ was proved by Iwaniec \cite{Iwaniec78}. Computational evaluations of $j(P_n\#)$ for small primorials are tabulated in the OEIS \cite{OEIS_A048670}; larger values have been computed by Hajdu and Saradha \cite{HajduSaradha12}. The state-of-the-art lower bounds on maximal prime gaps (which are related to Jacobsthal's function for smooth moduli) were established by Ford, Green, Konyagin, Maynard, and Tao \cite{FGKMT18}.
% --- dated note T-232 / OP-883 (2026-10-11); addition only, nothing above was changed ---
% Quotations below are ASCII transliterations of PDF text (exponents restored by reading); the exact lines are in the bundle.
% "The quadratic upper bound j(P_n#) = O(n^2) was proved by Iwaniec": third-party sources, read as
% excerpts/extracts (the body of Iwaniec 1978 and 1971 was NOT read), attribute to Iwaniec a bound with a log factor:
%  - openai/math 021a [read: excerpt], lines 77-79 and 84-85: Iwaniec's work on the error term in the linear
%    sieve (Acta Arith. 19, 1971, ref. [14]) gives order k^2 log^2 k for the first k primes; his shifted-sieve
%    argument (Demonstratio Math. 11, 1978, ref. [15], the bibitem Iwaniec78 here) establishes
%    h(k) << k^2 log^2 k for arbitrary prime sets. Line 87: its Theorem 1.1 "reaches the quadratic scale asked for by"
%    Jacobsthal. Declared verification: a Lean formalization of the statement is described in lean-docs/021.md (line 9);
%    catalogue review status "unchecked" [reported by RES-T-227, not re-read here].
%  - Costello-Watts, arXiv:1208.5342v2 [read: extract], lines 21-30: Jacobsthal asked whether h(k) <= C k^2;
%    "Iwaniec's proof [4] that h(k) <= C (k log k)^2 ... gives our closest approach" ([4] = Demonstratio 1978).
%  - Hajdu-Saradha preprint [read: extract], lines 63-66: "Iwaniec [5] showed h(r) << r^2 log r" ([5] = Acta Arith. 19,
%    1971, a different paper), with h(r) = j(p_1 ... p_r).
% The three sources agree on "quadratic times a logarithmic factor" and disagree on the power of the log.
% None of the lines read attributes a plain O(n^2) to Iwaniec. This note does not claim that no quadratic bound
% was published before 021a (lean-docs/021.md line 9 mentions "the earlier quadratic bound" without saying whose).
% Bibitem Iwaniec78 (title, journal, volume, pages 225-231, year 1978) matches refs [4] (Costello-Watts) and [15] (021a).
% Adjacent, not part of OP-883: the row n=25 (K_crit=257, j=258) also appears in Ziller 2019, Table 2 (arXiv:1903.11973v2)
% [read: extract] -- see the note for OP-886; the caption statement "not independently confirmed by our solver" stays true.
% Also adjacent: the caption (line 71) says the solver timed out at 1200 s for K=258; the lab text (Bacias CRT, line 605) says 4 h.
% Suggested rewording for the author to decide (NOT applied): attribute to Iwaniec a bound of order n^2 times a power of log n
% (as reported by the sources above) and cite the unrestricted O(n^2) question as Jacobsthal's.
% --- end of dated note ---
% --- nota datada T-244 / OP-903 (2026-10-13); acrescimo, nada acima foi alterado ---
\noindent\emph{Dated note (2026-10-13; T-244, from OP-903; internal note, not the author's text).}
The sentence ``The quadratic upper bound $j(P_n\#) = O(n^2)$ was proved by Iwaniec \cite{Iwaniec78}'' is not supported by the body of that paper, nor by the 1971 paper it builds on [read: Iwaniec 1978, full text, OCR layer, pages 227--229 by OCR only, pages 225, 226, 230 and 231 also by image; Iwaniec 1971, pages 1--3 and 28--30 by image, pages 4--27 not read]. In the papers' notation, $C(r)$ is the maximal length of a run of consecutive integers each divisible by one of $r$ primes chosen arbitrarily, and $C_0(r)$ is the same for the first $r$ primes. (i)~1978, Corollary: $C(r) \ll r^2 \log^2 r$; the Theorem behind it says that every interval of length $c\,(1-1/q_1)^{-1} \cdots (1-1/q_r)^{-1} r^2 \log r$ contains at least $r^2$ integers coprime to $q_1 \cdots q_r$, with $c$ an absolute constant that is not given a value. (ii)~1978, introduction: the paper says that by the sieve method ``the exponent 2 cannot be reduced'' and presents $C(r) \ll r^2$ as Jacobsthal's question, not as its own result; it also records, for the first $r$ primes, $C_0(r) \ll r^2 \log^2 r$ as proved in its reference~[3], and an added-in-proof estimate $C(r) \ll r^2 \log^4 r$ by Vaughan derived from it. (iii)~1971, Theorem~2: $C_0(r) \ll r^2 \log^2 r$, and the paper says that the results of its earlier reference imply only $C_0(r) < r^2 \exp(\log r)^{13/14}$. In the pages read there is no bound without the logarithm, and the 1978 description of the 1971 result has none either (an absence claim that holds for these pages only). The product $\prod (1-1/q_i)^{-1}$ is of order $\log r$ when the $q_i$ are the first $r$ primes (Mertens), which brings the 1978 Theorem back to $r^2 \log^2 r$; this step is the project's, it is not written in the paper.
\par
\noindent The third-party sources quoted in the source comment of that paragraph split on the power of the logarithm, and the pages read settle it (for Iwaniec 1971, 6 of about 30 pages were read): the \texttt{openai/math} manuscript 021a and Costello--Watts reproduce $\log^2$, Hajdu--Saradha write $r^2 \log r$ and attribute it to the 1971 paper, whose pages read do not write it (the $\log r$ is in the 1978 Theorem, multiplied by the product above). Hypothesis about the origin of that $\log r$, not tested: the 1978 Theorem cited without its product under the 1971 reference.
\par
\noindent This does not decide whether $j(P_n\#) = O(n^2)$ is true. The project records another source, not verified by it (OP-877; \texttt{openai/math} 021a, Lean review status ``unchecked''), that claims $h(k) \le C\,k^2/(\log\log 3k)^2$. Correcting the attribution to Iwaniec therefore does not leave $O(n^2)$ without any support: it removes only this citation as its proof. Suggested for the author to decide (NOT applied): attribute to Iwaniec a bound of order $n^2 \log^2 n$ and present $O(n^2)$ as Jacobsthal's question.
\par
% --- fim da nota datada T-244 ---

To our knowledge, the present work is the first to perform \textit{exact enumeration} of the solution set at the Jacobsthal boundary and to characterize its algebraic symmetry structure. The dominant $\mathbb{Z}_2$ degeneracy and the hierarchical prime locking phenomenon do not appear in the existing literature on covering systems or Jacobsthal's function.

\section{Conclusion}
We have established two principal results through exact computation:

\begin{enumerate}
\item \textbf{Solution count collapse.} The number of valid coverings $\mathcal{N}(K)$ decreases monotonically as $K \to K_{crit}$, collapsing to a small residual degeneracy ($\mathcal{N} \in \{2, 12\}$) at the Jacobsthal boundary before vanishing entirely at $K_{crit} + 1$ (Table~\ref{tab:degeneracy}).

\item \textbf{Algebraic symmetry structure.} The extremal solutions are related by a CRT-consistent $\mathbb{Z}_2$ translation in the phases of the two largest primes ($\Delta = (p_{n-1}-2, 2)$), with all smaller primes rigidly locked. For $n = 9$, additional factors yield $\mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_2$.
\end{enumerate}

These findings are supported by: validation of $K_{crit}$ against OEIS A048670 for all primorials up to $97\#$ (10/10 match), and confirmation of the quadratic scaling $K_{crit} = O(n^2)$.

\textbf{Open problems.} (i) Prove or disprove Conjecture~\ref{conj:z2}. Even the weaker statement $\mathcal{N}(K_{crit}) \ge 2$ for all $n$ would be of interest. (ii) Determine whether additional anomalous cases (beyond $n=9$) exist. (iii) Extend exact enumeration to $n = 11$ ($B = 31$, phase space $\approx 2 \times 10^{11}$), which would require algorithmic improvements or parallel computation. (iv) Establish whether the hierarchical locking is universal or whether, for sufficiently large $n$, the locked primes can vary.

\subsection*{Data and Code Availability}
All scripts (Python and C) used for SAT solving, exact enumeration, and figure generation are available in the companion repository.\footnote{Repository URL to be provided upon acceptance.}

\begin{thebibliography}{99}
\bibitem{CKT91} P.~Cheeseman, B.~Kanefsky, W.M.~Taylor. Where the really hard problems are. \textit{Proc.\ IJCAI}, pp.~331--337, 1991.
\bibitem{MSL92} D.~Mitchell, B.~Selman, H.~Levesque. Hard and easy distributions of SAT problems. \textit{Proc.\ AAAI}, pp.~459--465, 1992.
\bibitem{MZKST99} R.~Monasson, R.~Zecchina, S.~Kirkpatrick, B.~Selman, L.~Troyansky. Determining computational complexity from characteristic `phase transitions'. \textit{Nature}, 400:133--137, 1999.
\bibitem{Erdos50} P.~Erd\H{o}s. On integers of the form $2^k + p$ and some related problems. \textit{Summa Brasil.\ Math.}, 2:113--123, 1950.
\bibitem{Iwaniec78} H.~Iwaniec. On the problem of Jacobsthal. \textit{Demonstratio Math.}, 11:225--231, 1978.
\bibitem{HajduSaradha12} L.~Hajdu, N.~Saradha. On a problem of Pillai and its generalizations. \textit{Acta Arith.}, 154:293--312, 2012.
\bibitem{FGKMT18} K.~Ford, B.~Green, S.~Konyagin, J.~Maynard, T.~Tao. Long gaps between primes. \textit{J.\ Amer.\ Math.\ Soc.}, 31:65--105, 2018.
\bibitem{OEIS_A048670} OEIS Foundation. Sequence A048670: Jacobsthal function at primorials. \url{https://oeis.org/A048670}.
\bibitem{BaciasCompostasCRT} G.~Farias~Lima. Bacias Compostas Induzidas por CRT: Otimiza\c{c}\~{a}o de Coberturas Modulares e Amplifica\c{c}\~{a}o Experimental de Prime Gaps. Technical report, 2026. Available at: \url{https://github.com/[repo]}.
\end{thebibliography}

\end{document}

## artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex

\documentclass[11pt,a4paper]{article}

\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{booktabs}
\usepackage{hyperref}
\usepackage[margin=2.5cm]{geometry}
\usepackage{enumitem}
% \usepackage{microtype} % disabled due to font expansion issue

\newtheorem{definition}{Definition}
\newtheorem{proposition}{Proposition}
\newtheorem{remark}{Remark}

\title{CRT-Induced Composite Basins:\\Modular Covering Optimization and\\Experimental Prime Gap Amplification}

\author{Guilherme}

\date{May 2026}

\begin{document}

\maketitle

\begin{abstract}
We present an experimental study on the construction of composite intervals via optimization of residual phases modulo small primes. Rather than enumerating integers or searching for primes directly, the method operates in a finite phase space associated with primes $p \le B$. Each prime defines a periodic residue class covering positions within a target window. The goal is to find a phase configuration covering all offsets $t \in [0, K{-}1]$, guaranteeing via the Chinese Remainder Theorem the existence of an integer $X$ such that $X, X{+}1, \ldots, X{+}K{-}1$ are all composite.

We introduce the experimental notion of a \emph{composite basin}: a real composite region, often larger than the target window, induced by local modular coverage. We define metrics including the Composite Amplification Factor~($A_c$), mean redundancy~($R_K$), internal fragility~($F$), and the Lateral Elasticity Coefficient~($\Lambda$). Experiments with different energy functions show that complete window coverage induces positive amplification relative to random phases, while optimizing internal robustness can compress the lateral basin. A Basin-Driven Annealing variant, explicitly optimizing lateral margins under the central coverage constraint, produced substantially larger real gaps.

The results indicate that the phenomenon is not explained solely by the numerical scale of CRT solutions nor by chance, but by the combinatorial geometry of modular coverings. The study proposes an experimental taxonomy distinguishing viability, internal robustness, and lateral elasticity, suggesting a new computational approach to investigate composite intervals, the Jacobsthal function, and modular covering systems.
\end{abstract}

%----------------------------------------------------------------------
\section{Introduction}
\label{sec:intro}

The distribution of prime numbers can be investigated from multiple perspectives: analytic, probabilistic, computational, and combinatorial. From an algorithmic standpoint, modern sieves---segmented sieves with modular wheels and cache optimizations---are extremely efficient for enumerating primes in intervals. However, the construction of long composite intervals does not necessarily require enumerating all integers up to a certain scale. One can instead exploit the modular structure of composites.

The starting point of this work is the following observation: each prime $p$ casts a periodic ``shadow'' over the integers, covering all numbers belonging to a specific residue class modulo~$p$. If we appropriately choose the phases of these shadows for a set of small primes, it is possible to cover an entire window of offsets. Once such a local covering is found, the Chinese Remainder Theorem allows us to construct a global integer~$X$ realizing exactly that modular configuration.

Thus, the problem shifts from \emph{finding primes or composites by direct enumeration} to \emph{finding residual phases that cover a finite window of offsets}.

This paper presents an experimental investigation of this problem. The focus is not on competing with traditional sieves in prime enumeration, but on studying the computational geometry of composite coverage: how modular phases can be organized to produce certified composite intervals and, in certain cases, real gaps much larger than the originally optimized window.

%----------------------------------------------------------------------
\section{Mathematical Formulation}
\label{sec:formulation}

Let $\mathcal{P}_B$ be the set of primes up to a bound~$B$:
\begin{equation}
\mathcal{P}_B = \{p \text{ prime}: p \le B\}.
\end{equation}

For each prime $p \in \mathcal{P}_B$, we choose a residual phase $\phi_p \in \{0,1,\ldots,p{-}1\}$. We interpret $\phi_p$ as the position within the window where prime~$p$ covers offsets congruent to~$\phi_p$:
\begin{equation}
t \equiv \phi_p \pmod{p}.
\end{equation}

We define the coverage function:
\begin{equation}
C(t) = \sum_{p \le B} \mathbf{1}_{t \equiv \phi_p \pmod{p}}.
\end{equation}

The target window of size~$K$ is completely covered when $C(t) \ge 1$ for all $t \in \{0,1,\ldots,K{-}1\}$.

When this condition is satisfied, we construct an integer~$X$ via CRT by imposing $X + \phi_p \equiv 0 \pmod{p}$, equivalently $X \equiv -\phi_p \pmod{p}$. Since the primes are pairwise coprime, the system has a solution modulo
\begin{equation}
M_B = \prod_{p \le B} p.
\end{equation}

If $C(t) \ge 1$ for all $t \in [0,K{-}1]$, then for each~$t$ there exists at least one prime $p \le B$ such that $p \mid (X+t)$. Since $X+t > p$, it follows that $X+t$ is composite. Thus, we obtain a certified composite interval $X, X{+}1, \ldots, X{+}K{-}1$.

%----------------------------------------------------------------------
\section{Experimental Metrics}
\label{sec:metrics}

\begin{definition}[Central Holes]
$H_K = \#\{t \in [0,K{-}1] : C(t) = 0\}$. The minimum objective is $H_K = 0$.
\end{definition}

\begin{definition}[Mean Redundancy]
$R_K = \frac{1}{K}\sum_{t=0}^{K-1} C(t)$. The natural expected density is $S_B = \sum_{p \le B} 1/p$. The redundancy excess is $E_R = R_K - S_B$.
\end{definition}

\begin{definition}[Internal Fragility]
For solutions with $H_K = 0$: $F = \#\{t : C(t) = 1\}/K$. Lower~$F$ indicates more robust central coverage.
\end{definition}

\begin{definition}[Real Gap and Amplification]
Given the constructed~$X$, let $p_{\mathrm{left}} < X$ and $p_{\mathrm{right}} > X+K{-}1$ be the nearest primes. The real gap is $G_{\mathrm{real}} = p_{\mathrm{right}} - p_{\mathrm{left}}$, with $C_{\mathrm{real}} = G_{\mathrm{real}} - 1$ consecutive composites. The Composite Amplification Factor is
\begin{equation}
A_c = \frac{C_{\mathrm{real}} - K}{K}.
\end{equation}
\end{definition}

\begin{definition}[Lateral Elasticity Coefficient]
$\Lambda = (C_{\mathrm{real}} - K)/(K \cdot R_K)$. This measures lateral composites per unit of internal redundancy.
\end{definition}

%----------------------------------------------------------------------
\section{Experimental Groups}
\label{sec:groups}

Four experimental groups were tested:

\begin{itemize}[nosep]
\item \textbf{Group~B (Random Phases):} Phases $\phi_p$ are chosen uniformly at random. Baseline control.
\item \textbf{Group~C (First Valid Solution):} Simulated annealing runs until $H_K = 0$, then stops.
\item \textbf{Group~A (Internal Robustness):} After achieving $H_K = 0$, continues optimizing to reduce fragility~$F$.
\item \textbf{Group~D (Basin-Driven Annealing):} Maintains $H_K = 0$ as hard constraint while minimizing lateral holes in a symmetric margin around the window.
\end{itemize}

%----------------------------------------------------------------------
\section{Experiment~1: CRT Construction ($B{=}97$, $K{=}200$)}
\label{sec:exp1}

Using the 25 primes up to~97, the algorithm found a phase configuration covering all 200 offsets. CRT produced
\[
X = 647559050644057054394311475600479842.
\]
Independent audit confirmed all integers $X, X{+}1, \ldots, X{+}199$ are composite. Expansion to adjacent primes yielded $G_{\mathrm{real}} = 420$, with $A_c = 109.5\%$. The target window of 200~composites was embedded in a real composite block of 419~consecutive composites.

%----------------------------------------------------------------------
\section{Experiment~2: Critical Regime ($B{=}97$)}
\label{sec:exp2}

A capacity curve for $B{=}97$ revealed an abrupt operational transition:

\begin{center}
\begin{tabular}{rr}
\toprule
$K$ & Success Rate \\
\midrule
200 & 100.0\% \\
210 & 100.0\% \\
220 & 100.0\% \\
230 & 100.0\% \\
240 & 100.0\% \\
250 & 95.0\% \\
260 & 0.0\% \\
\bottomrule
\end{tabular}
\end{center}

With a 5-million-iteration limit per attempt, the method exhibits a sharp operational transition between $K{=}250$ and $K{=}260$. We estimate $K_{\mathrm{crit}}(97) \approx 250$. In valid solutions for $K{=}200$, $R_K \approx 1.80 \approx S_B$, so $E_R \approx 0$: the annealing merely rearranges the naturally available modular density.

%----------------------------------------------------------------------
\section{Experiment~3: A/B/C Control ($B{=}97$, $K{=}200$)}
\label{sec:exp3}

Group~B (random phases) produced gaps smaller than~$K$ ($A_c < 0$), while Groups~A and~C (conditioned on complete coverage) produced $A_c > 0$. In this regime, $A \approx C \gg B$. The equality $A \approx C$ suggests that, in the critical regime, the first valid covering already consumes nearly all available combinatorial freedom.

%----------------------------------------------------------------------
\section{Experiment~4: Supercritical Regime ($B{=}307$, $K{=}200$)}
\label{sec:exp4}

With $B{=}307$ (63~primes), the system enters the supercritical regime. Group~A reduced internal fragility but frequently reduced the real gap compared to Group~C. We call this the \textbf{Elastic Effect of Redundancy}: increasing internal robustness can compress lateral coverage:
\begin{equation}
\min F_K \not\Rightarrow \max A_c.
\end{equation}

Group~D (Basin-Driven) produced dramatically larger gaps. For example, Seed~7 yielded $G_{\mathrm{real}} = 1726$ ($A_c = 762.5\%$), with $\Lambda_D \gg \Lambda_A, \Lambda_C$.

\subsection{Statistical Aggregation (50 Seeds)}

After correcting an indexing bug and performing independent cross-validation, the aggregated results for $B{=}307$, $K{=}200$ over 50~seeds are:

\begin{center}
\begin{tabular}{lrrrrr}
\toprule
Group & Median Gap & Median $A_c$ & Median $\Lambda$ & Mean $F$ & Mean Lat.\ Holes \\
\midrule
B & 541 & 170.0\% & 0.84 & 30.2\% & N/A \\
C & 670 & 234.5\% & 1.15 & 40.8\% & 85.0 \\
A & 567 & 183.0\% & 0.89 & 32.8\% & 65.3 \\
D & 716 & 257.5\% & 1.26 & 43.1\% & 28.2 \\
\bottomrule
\end{tabular}
\end{center}

The aggregation confirms $D > C > A > B$ in median gap.

%----------------------------------------------------------------------
\section{Experiment~5: Uniform Random Integer Control (Group~U)}
\label{sec:exp5}

To separate the effect of numerical scale from modular structure, Group~U was introduced: purely random integers with digit count comparable to the CRT solutions (${\sim}123$~digits). The observed median gap ladder is:

\begin{center}
\begin{tabular}{llr}
\toprule
Group & Interpretation & Median Gap \\
\midrule
U & Pure random integer & 487 \\
B & Random CRT phases & 541 \\
A & Internal robustness & 567 \\
C & First valid covering & 670 \\
D & Basin-Driven Annealing & 716 \\
\bottomrule
\end{tabular}
\end{center}

This establishes the causal ladder $U < B < A < C < D$. The modular geometry appears in layers: random scale, CRT structure, internal robustness, valid covering, and lateral optimization. The lateral energy function produces the largest observed statistical shift.

%----------------------------------------------------------------------
\section{Experiment~6: Variable Margin and Effective Basin Radius}
\label{sec:exp6}

The lateral margin~$M$ used in Group~D's energy function was varied ($M = 100, 200, 400, 800, 1600$) with 30~seeds each:

\begin{center}
\begin{tabular}{rrrrr}
\toprule
$M$ & Median Gap & Max Gap & Median $\Lambda$ & Median Lat.\ Holes \\
\midrule
100 & 645 & 2182 & 1.10 & 11 \\
200 & 666 & 1894 & 1.14 & 29 \\
400 & 585 & 1566 & 0.95 & 63 \\
800 & 651 & 1674 & 1.13 & 134 \\
1600 & 734 & 1596 & 1.31 & 280 \\
\bottomrule
\end{tabular}
\end{center}

No clear optimal margin was found. Medians between $M{=}100$ and $M{=}800$ remain close (585--666), while $M{=}1600$ achieves the highest median (734). With only 30~seeds per configuration, the differences between margins may reflect sampling variance rather than a genuine optimum. The hypothesis of an effective basin radius $M^*(B,K)$ remains open; resolving it requires ${\ge}100$~seeds per configuration with confidence intervals and significance tests between distributions. This experiment is therefore reported as \textbf{inconclusive}: it shows that large margins do not collapse the search, but does not identify a preferred scale.

%----------------------------------------------------------------------
\section{Experiment~7: Energy Ablation (D vs.\ D2)}
\label{sec:exp7}

A variant D2 was tested using proximity-weighted lateral energy $w(d) = 1/(1{+}d)$, where $d$ is the distance from the lateral hole to the nearest window border:

\begin{center}
\begin{tabular}{lrrr}
\toprule
Group & Median Gap & Mean Gap & Max Gap \\
\midrule
D  & 716 & 823.6 & 1894 \\
D2 & 777 & 821.1 & 2014 \\
\bottomrule
\end{tabular}
\end{center}

D2 improved the median gap by ${\approx}8.5\%$ but did not dominate D universally: D won 28 of 50 seeds while D2 won 22. The mean gap remained virtually identical ($823.6$ vs.\ $821.1$). The proximity weighting improves the typical case by concentrating energy on the most destructive lateral holes, but does not constitute a uniformly superior strategy. The correct conclusion is that D2 \emph{shifts the median upward} without dominating the full distribution.

%----------------------------------------------------------------------
\section{Experiment~8: D, D2, and D3 Confrontation}
\label{sec:exp8}

A third variant D3 was introduced, maximizing $d_{\min}$ (distance of the nearest lateral hole to the window border):

\begin{center}
\begin{tabular}{lrrrr}
\toprule
Group & Median Gap & Mean Gap & Max Gap & Wins \\
\midrule
D  & 716 & 823.6 & 1894 & 19 \\
D2 & 777 & 821.1 & 2014 & 16 \\
D3 & 636 & 732.8 & 1900 & 15 \\
\bottomrule
\end{tabular}
\end{center}

D3 performed worst despite pushing the nearest hole to distances of 160--180~positions. This constitutes a \textbf{negative ablation result}: the minimax strategy $\max d_{\min}$ concentrates the optimization budget on the single worst lateral hole, sacrificing global basin coverage. Moreover, the nearest modular hole may be composite by factors $> B$, so removing it from the coverage map has no effect on the real gap. In median gap, the ranking is $D2 > D > D3$, but the seed-by-seed wins are closely distributed ($19/16/15$), confirming that no single lateral metric dominates. The conclusion is that $d_{\min}$ alone is not a good proxy for real prime gap maximization; the lateral basin geometry is inherently multivariate.

%----------------------------------------------------------------------
\section{Experiment~9: CP-SAT Solver and Formal Frontier ($B{=}97$)}
\label{sec:exp9}

To distinguish heuristic limitations from true combinatorial impossibility, a CP-SAT solver (Google OR-Tools, 8~threads) was applied to the covering problem for $B{=}97$. The model uses $\sum_{p \le 97} p = 1060$ Boolean variables with one-hot constraints per prime and coverage constraints per position. Symmetry breaking fixes $\phi_2 = 0$.

\begin{center}
\begin{tabular}{rrl}
\toprule
$K$ & Time & Status \\
\midrule
200 & 0.4\,s & SAT \\
250 & 62\,s & SAT \\
251 & 70\,s & SAT \\
255 & 9\,s & SAT \\
256 & 670\,s & SAT \\
257 & 713\,s & SAT \\
258 & $>$\,4\,h & TIMEOUT \\
260 & $>$\,4\,h & TIMEOUT \\
\bottomrule
\end{tabular}
\end{center}

The solver proved the existence of valid coverings up to $K{=}257$, raising the confirmed frontier well beyond the annealing's operational limit of $K{\approx}250$. For $K{=}258$, neither a solution nor a proof of infeasibility was obtained within 4~hours. A timeout does not constitute a proof of unsatisfiability.

The formal conclusion is therefore:
\[
K_{\mathrm{crit}}(97) \ge 257, \quad \text{with } K{=}258 \text{ open in this experiment.}
\]
Resolving $K{=}258$ requires either longer solver time, a more efficient formulation (e.g., additional symmetry breaking or clause learning), or extraction of an UNSAT certificate. The sharp computational transition from 713\,s to timeout is consistent with proximity to the combinatorial boundary, but is not itself proof.

%----------------------------------------------------------------------
\section{Discussion}
\label{sec:discussion}

The experiments reveal four distinct regimes:

\begin{enumerate}[nosep]
\item \textbf{Random:} Random phases do not guarantee window coverage and typically produce $A_c < 0$.
\item \textbf{Critical Conditioned} ($B{=}97$): Complete coverage is already a strong condition. Group~C strongly exceeds Group~B, but Group~A does not exceed Group~C.
\item \textbf{Internal Robustness:} Reducing fragility is achievable but does not maximize the real gap. The Elastic Effect compresses lateral extension.
\item \textbf{Lateral Elasticity:} Explicitly optimizing lateral margins (Group~D) produces substantially larger composite basins, experimentally separating viability, robustness, and elasticity.
\end{enumerate}

%----------------------------------------------------------------------
\section{Relation to the Jacobsthal Function}
\label{sec:jacobsthal}

The problem is directly related to the Jacobsthal function $j(n)$, defined as the smallest positive integer~$m$ such that every block of~$m$ consecutive integers contains at least one coprime to~$n$. Equivalently, $j(n) - 1$ is the length of the longest coprime-free block modulo~$n$.

For the 25th primorial $P_{25}\# = \prod_{p \le 97} p$, the value $h(25) = j(P_{25}\#) = 258$ is known~\cite{Hagedorn2009} (OEIS~A048670). This means the longest block of consecutive integers sharing a factor with~$P_{25}\#$ has length exactly~257.

Our CP-SAT solver independently confirmed this: coverings exist for $K \le 257$ (SAT), while $K{=}258$ entered timeout after 4~hours---consistent with $j(P_{25}\#) = 258$ implying no covering of length~258 exists. The annealing heuristic's operational boundary at $K{\approx}250$ thus underestimates the true combinatorial limit by approximately 7~positions.

This connection validates the experimental framework: the covering problem formulated in Section~\ref{sec:formulation} is computationally equivalent to the Jacobsthal function for primorial moduli, and the solver's results are consistent with known exact values.

%----------------------------------------------------------------------
\section{Reproducibility, Audit Trail, and Post-Correction Protocol}
\label{sec:reproducibility}

During the experimental campaign, a post-hoc audit detected an indexing error in the C++ optimizer. The error affected the conversion of internal phases to array positions: the original code used \texttt{(M - phase) \% p}, which produces incorrect results in C++ when \texttt{phase > M} (C++ truncates toward zero for negative operands). The corrected formula is \texttt{(phase + M) \% p}.

This bug had two consequences: (1)~some reported coverages were invalid, and (2)~the metrics $A_c$, $\Lambda$, and fragility were computed on incorrect coverage maps. Specifically, the pre-correction data had suggested $A < U$ (Group~A worse than pure random), which was an artifact of the bug; after correction, the ordering became $U < B < A < C < D$.

The following corrective measures were applied:
\begin{enumerate}[nosep]
\item The phase-to-index mapping was corrected to \texttt{(phase + M) \% p}.
\item An internal verification step was added: before emitting \texttt{SUCCESS}, the optimizer recalculates coverage from \texttt{best\_phases} and confirms $H_K = 0$.
\item All experiments (Groups~A, B, C, D, U, margin sweep, D2/D3 ablation) were re-executed from scratch with the corrected code.
\item An independent cross-validation suite (Python, using SymPy for CRT and primality) was run on all results.
\end{enumerate}

The cross-validation confirmed:
\begin{itemize}[nosep]
\item $H_K = 0$ for all Groups~A, C, D across all 200 rows;
\item Metrics $A_c$, $R_K$, $\Lambda$ are consistent between C++ output and Python recalculation;
\item Real gaps verified by primality testing of both endpoints (12 sampled rows);
\item Complete divisibility certification for 200 consecutive integers ($X$ through $X{+}199$).
\end{itemize}

All tables and conclusions in this paper reflect the post-correction data. No pre-correction results are reported.

%----------------------------------------------------------------------
\section{Limitations}
\label{sec:limitations}

\begin{enumerate}[nosep]
\item \textbf{Experimental evidence, not formal proof.} The annealing-based transitions (e.g., the operational boundary near $K{\approx}250$ for $B{=}97$) are heuristic. The CP-SAT solver proved $K_{\mathrm{crit}}(97) \ge 257$, but the case $K{=}258$ remains open.
\item \textbf{Energy function dependence.} Different energy functions produce different basin geometries.
\item \textbf{Primality verification.} Expansion to adjacent primes depends on primality tests. For larger-scale publishable results, independent validation or primality certificates are recommended.
\item \textbf{Finite sampling.} Experiments use a finite number of seeds. Results should be reported with median, mean, percentiles, and dispersion.
\item \textbf{Literature comparison.} Results should be compared with known Jacobsthal function values and existing methods for prime gap construction~\cite{Hagedorn2009,Ford2018}.
\end{enumerate}

%----------------------------------------------------------------------
\section{Conclusion}
\label{sec:conclusion}

This paper presented an experimental investigation of composite interval construction via modular phase optimization and CRT. The approach shifts the problem from integer enumeration to search in a finite residual phase space.

The results show that complete coverage of a window~$K$ induces composite amplification relative to random phases. In the critical regime ($B{=}97$, $K{=}200$), the first valid covering is sufficient for moderate amplification. In the supercritical regime ($B{=}307$, $K{=}200$), solution geometry diversifies: optimizing internal fragility can compress the lateral basin, while explicitly optimizing margins produces much larger real gaps.

The principal experimental contribution is the separation of three distinct properties:
\[
\text{central viability}, \quad \text{internal robustness}, \quad \text{lateral elasticity}.
\]

The causal ladder $U < B < A < C < D$ was established and validated through independent cross-checking after correction of an indexing bug in the C++ optimizer. Energy ablation experiments showed that proximity-weighted lateral energy (D2) improves the median gap over uniform counting~(D), but does not dominate the full distribution. The minimax strategy~(D3) constitutes a negative result: maximizing the distance to the nearest lateral hole does not improve real prime gaps. These findings confirm that the lateral basin geometry is inherently multivariate, and no single scalar metric suffices as an optimization target.

The CP-SAT solver independently confirmed coverings up to $K{=}257$ for $B{=}97$, consistent with the known Jacobsthal value $h(25) = 258$~\cite{Hagedorn2009}. The case $K{=}258$ remains open within the computational budget of this study.

This decomposition suggests that composite intervals can be studied as basins induced by modular covering systems, and that different energy functions allow shaping these basins. The work opens a path toward systematic analysis of the relationship between primorials, the Jacobsthal function, modular coverage, and computational construction of prime gaps.

%----------------------------------------------------------------------
\begin{thebibliography}{9}

\bibitem{Hagedorn2009}
T.\,R.~Hagedorn,
\textit{Computation of Jacobsthal's function $h(n)$ for $n < 50$},
Mathematics of Computation, \textbf{78}(266), 1073--1087, 2009.

\bibitem{Ford2018}
K.~Ford, B.~Green, S.~Konyagin, J.~Maynard, T.~Tao,
\textit{Long gaps between primes},
Journal of the AMS, \textbf{31}(1), 65--105, 2018.

\bibitem{Westzynthius1931}
E.~Westzynthius,
\textit{{\"U}ber die Verteilung der Zahlen, die zu den $n$ ersten Primzahlen teilerfremd sind},
Commentationes Physico-Mathematicae, Helsingfors, \textbf{5}(25), 1--37, 1931.

\bibitem{Rankin1938}
R.\,A.~Rankin,
\textit{The difference between consecutive prime numbers},
J.\ London Math.\ Soc., \textbf{13}, 242--247, 1938.

\bibitem{Iwaniec1978}
H.~Iwaniec,
\textit{On the problem of Jacobsthal},
Demonstratio Mathematica, \textbf{11}(1), 225--231, 1978.

\bibitem{Maier1985}
H.~Maier,
\textit{Primes in short intervals},
Michigan Math.\ J., \textbf{32}(2), 221--225, 1985.

\bibitem{Granville1995}
A.~Granville,
\textit{Harald Cram\'er and the distribution of prime numbers},
Scand.\ Actuarial J., \textbf{1995}(1), 12--28, 1995.

\end{thebibliography}

\end{document}

## fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md

# C-050, C-051: Bacias Compostas CRT-Induzidas: Um Estudo Experimental de Cobertura Modular, Amplificação de Gaps e Otimização no Espaço de Fases

## Resumo

Este artigo apresenta um estudo experimental sobre a construção de intervalos compostos por meio de otimização de fases residuais módulo pequenos primos. Em vez de enumerar inteiros ou buscar primos diretamente, o método trabalha em um espaço de fases finito associado aos primos (p \le B). Cada primo define uma classe residual periódica que cobre posições de uma janela-alvo. O objetivo inicial é encontrar uma configuração de fases capaz de cobrir todos os deslocamentos (t \in [0,K-1]), garantindo, via Teorema Chinês dos Restos, a existência de um inteiro (X) tal que (X, X+1, \dots, X+K-1) sejam todos compostos.

A partir desse mecanismo, introduzimos a noção experimental de **bacia composta**: uma região composta real, frequentemente maior que a janela-alvo, induzida por uma cobertura modular local. Definimos métricas para quantificar esse fenômeno, incluindo o Fator de Amplificação Composta (A_c), a redundância média (R_K), o excesso de redundância (E_R), a fragilidade interna (F) e o Coeficiente de Elasticidade Lateral (\Lambda). Experimentos com diferentes funções de energia mostram que a cobertura completa da janela induz amplificação positiva em relação a fases aleatórias, enquanto a otimização de robustez interna pode comprimir a bacia lateral. Por fim, uma variante Basin-Driven Annealing, que otimiza explicitamente as margens laterais sob a restrição de cobertura central, produziu gaps reais substancialmente maiores.

Os resultados indicam que o fenômeno não é explicado apenas pela escala numérica do CRT nem pelo acaso, mas pela geometria combinatória das coberturas modulares. O estudo propõe uma taxonomia experimental entre viabilidade, robustez interna e elasticidade lateral, sugerindo uma nova abordagem computacional para investigar intervalos compostos, função de Jacobsthal e sistemas de cobertura modular.

---

## 1. Introdução

A distribuição dos números primos pode ser investigada sob múltiplas perspectivas: analítica, probabilística, computacional e combinatória. Do ponto de vista algorítmico, crivos modernos, como crivos segmentados com rodas modulares e otimizações de cache, são extremamente eficientes para enumerar primos em intervalos. Entretanto, a construção de intervalos compostos longos não exige necessariamente enumerar todos os inteiros até uma determinada escala. Pode-se, em vez disso, explorar a estrutura modular dos compostos.

O ponto de partida deste trabalho é a seguinte observação: cada primo (p) projeta uma “sombra” periódica sobre os inteiros, cobrindo todos os números pertencentes a uma classe residual específica módulo (p). Se escolhermos adequadamente as fases dessas sombras para um conjunto de primos pequenos, é possível cobrir uma janela inteira de deslocamentos. Uma vez encontrada essa cobertura local, o Teorema Chinês dos Restos permite construir um inteiro global (X) que realiza exatamente aquela configuração modular.

Assim, o problema deixa de ser:

> encontrar primos ou compostos por enumeração direta;

para se tornar:

> encontrar fases residuais que cubram uma janela finita de deslocamentos.

Este artigo apresenta uma investigação experimental desse problema. O foco não é competir com crivos tradicionais na enumeração de primos, mas estudar a geometria computacional da cobertura composta: como fases modulares podem ser organizadas para produzir intervalos compostos certificados e, em certos casos, gaps reais muito maiores que a janela inicialmente otimizada.

---

## 2. Formulação Matemática

Seja (\mathcal{P}\_B) o conjunto dos primos até um limite (B):

[
\mathcal{P}_B = {p \text{ primo}: p \le B}.
]

Para cada primo (p \in \mathcal{P}\_B), escolhemos uma fase residual (\phi_p), com:

[
\phi_p \in {0,1,\dots,p-1}.
]

Interpretamos (\phi_p) como a posição dentro da janela onde o primo (p) cobre os deslocamentos congruentes a (\phi_p):

[
t \equiv \phi_p \pmod p.
]

Definimos a função de cobertura:

[
C(t) = \sum_{p \le B} \mathbf{1}_{t \equiv \phi_p \pmod p}.
]

A janela-alvo de tamanho (K) está completamente coberta quando:

[
C(t) \ge 1, \quad \forall t \in {0,1,\dots,K-1}.
]

Quando essa condição é satisfeita, podemos construir um inteiro (X) via Teorema Chinês dos Restos impondo:

[
X + \phi_p \equiv 0 \pmod p,
]

ou equivalentemente:

[
X \equiv -\phi_p \pmod p.
]

Como os primos são coprimos entre si, o sistema possui solução módulo:

[
M_B = \prod_{p \le B} p.
]

Se (C(t) \ge 1) para todo (t \in [0,K-1]), então para cada (t) existe pelo menos um primo (p \le B) tal que:

[
p \mid X+t.
]

Desde que (X+t > p), segue que (X+t) é composto. Assim, obtemos um intervalo composto certificado:

[
X, X+1, \dots, X+K-1.
]

---

## 3. Métricas Experimentais

Para estudar a geometria das coberturas modulares, usamos as seguintes métricas.

### 3.1 Buracos Centrais

Definimos o número de buracos centrais como:

[
H_K = #{t \in [0,K-1] : C(t)=0}.
]

O objetivo mínimo do algoritmo é atingir:

[
H_K = 0.
]

### 3.2 Redundância Média

A redundância média dentro da janela é:

[
R_K = \frac{1}{K}\sum_{t=0}^{K-1} C(t).
]

Ela mede quantas coberturas, em média, cada posição recebe.

A densidade natural esperada das coberturas é:

[
S_B = \sum_{p \le B} \frac{1}{p}.
]

Definimos o excesso de redundância:

[
E_R = R_K - S_B.
]

Quando (E_R \approx 0), a configuração apenas reorganiza a densidade modular natural disponível. Quando (E_R > 0), há concentração local acima da expectativa média.

### 3.3 Fragilidade Interna

Inicialmente, fragilidade foi definida como a fração das posições com cobertura unitária. Entretanto, em configurações com buracos, essa métrica pode ser enganosa. A versão ajustada desconta posições descobertas:

[
F = \frac{#{t \in [0,K-1] : C(t)=1}}{#{t \in [0,K-1] : C(t) \ge 1}}.
]

Para soluções válidas, onde (H_K=0), isso se reduz a:

[
F = \frac{#{t : C(t)=1}}{K}.
]

Quanto menor (F), mais robusta é a cobertura central.

### 3.4 Gap Real e Compostos Consecutivos

Após construir (X), buscamos os primos adjacentes:

[
p_{\text{left}} < X,
]

[
p_{\text{right}} > X+K-1.
]

O gap real é:

[
G_{\text{real}} = p_{\text{right}} - p_{\text{left}}.
]

O número de compostos consecutivos dentro desse gap é:

[
C_{\text{real}} = G_{\text{real}} - 1.
]

### 3.5 Fator de Amplificação Composta

Definimos o Fator de Amplificação Composta como:

[
A_c = \frac{C_{\text{real}} - K}{K}.
]

Como (C*{\text{real}} = G*{\text{real}} - 1), também podemos escrever:

[
A_c = \frac{G_{\text{real}} - 1 - K}{K}.
]

Valores de (A_c > 0) indicam que o intervalo composto real é maior que a janela-alvo. Valores de (A_c < 0), comuns em fases aleatórias, indicam que o ponto CRT não caiu dentro de uma região composta tão longa quanto (K).

### 3.6 Coeficiente de Elasticidade Lateral

Para medir o rendimento lateral por unidade de cobertura interna, definimos:

[
\Lambda = \frac{C_{\text{real}} - K}{K R_K}.
]

A métrica (\Lambda) mede quantos compostos excedentes laterais são obtidos por unidade de redundância interna. Ela diferencia soluções densas porém curtas de soluções lateralmente elásticas.

---

## 4. Algoritmos Experimentais

Foram testados quatro grupos experimentais.

### 4.1 Grupo B — Fases Aleatórias

No Grupo B, as fases (\phi_p) são escolhidas aleatoriamente. O objetivo é medir o comportamento de um ponto CRT aleatório associado ao mesmo conjunto de primos.

Esse grupo serve como baseline para responder:

> gaps grandes aparecem naturalmente por acaso no módulo primorial, ou são induzidos pela cobertura modular?

### 4.2 Grupo C — Primeira Solução Válida

No Grupo C, o algoritmo executa uma busca por annealing até encontrar uma configuração com:

[
H_K = 0.
]

Assim que a primeira cobertura válida é encontrada, o processo para. O Grupo C mede a amplificação espontânea causada apenas pela restrição de cobrir toda a janela.

### 4.3 Grupo A — Otimização de Robustez Interna

No Grupo A, após atingir (H_K=0), o algoritmo continua otimizando a robustez interna, reduzindo a fragilidade (F) ou aumentando a redundância dentro da janela.

Esse grupo testa se tornar a janela central mais densa e menos frágil aumenta o gap real.

### 4.4 Grupo D — Basin-Driven Annealing

No Grupo D, a cobertura central é mantida como restrição rígida:

[
H_K = 0.
]

Depois disso, o algoritmo otimiza as margens laterais, minimizando buracos fora da janela central em uma região simétrica ao redor de ([0,K-1]). O objetivo deixa de ser apenas robustecer a janela; passa a ser estender a bacia composta.

Esse grupo testa a hipótese de que a amplificação lateral pode ser maximizada diretamente pela função de energia.

---

## 5. Experimento 1 — Construção CRT com (B=97), (K=200)

O primeiro experimento usou os 25 primos até 97 para cobrir uma janela de tamanho:

[
K=200.
]

O algoritmo encontrou uma configuração de fases capaz de cobrir todos os deslocamentos da janela. O Teorema Chinês dos Restos produziu o inteiro:

[
X = 647559050644057054394311475600479842.
]

O módulo primorial correspondente foi:

[
M = 2305567963945518424753102147331756070.
]

A auditoria independente confirmou que todos os inteiros:

[
X, X+1, \dots, X+199
]

são compostos, cada um possuindo pelo menos um primo fiador (p \le 97).

A expansão para encontrar os primos adjacentes produziu:

[
p_{\text{left}} = X - 163,
]

[
p_{\text{right}} = X + 257.
]

Assim:

[
G_{\text{real}} = 420,
]

com:

[
C_{\text{real}} = 419
]

compostos consecutivos.

O fator de amplificação foi:

[
A_c = \frac{419 - 200}{200} = 1.095 = 109.5%.
]

Esse experimento demonstrou que uma janela local certificada por CRT pode estar contida em um bloco composto real significativamente maior.

---

## 6. Experimento 2 — Regime Crítico para (B=97)

A curva de capacidade para (B=97) revelou uma transição abrupta:

| (B) | (K) | Taxa de sucesso |
| --: | --: | --------------: |
|  97 | 200 |          100.0% |
|  97 | 210 |          100.0% |
|  97 | 220 |          100.0% |
|  97 | 230 |          100.0% |
|  97 | 240 |          100.0% |
|  97 | 250 |           95.0% |
|  97 | 260 |            0.0% |

Com limite de 5 milhões de iterações por tentativa, o método apresenta uma transição operacional abrupta entre (K=250) e (K=260). Assim, estimamos experimentalmente:

[
K_{\text{crit}}(97) \approx 250.
]

Para (B=97), observou-se:

[
S_B = \sum_{p \le 97}\frac{1}{p} \approx 1.8028.
]

Nas soluções válidas para (K=200), a redundância média ficou próxima de:

[
R_K \approx 1.80,
]

com:

[
E_R = R_K - S_B \approx 0.
]

Isso indica que, nesse regime, o annealing não cria excesso de redundância local. Ele apenas reorganiza a densidade natural disponível. A cobertura é possível até certo ponto, mas a rigidez periódica das classes residuais leva ao colapso quando (K) ultrapassa a capacidade prática da heurística.

---

## 7. Experimento 3 — Controle A/B/C em (B=97, K=200)

O primeiro controle comparou fases aleatórias com soluções condicionadas à cobertura completa.

Exemplos observados:

| Grupo | Seed | Gap |  (A_c) | (R_K) | Fragilidade |
| ----- | ---: | --: | -----: | ----: | ----------: |
| A     |    1 | 288 |  43.5% |  1.80 |       55.5% |
| B     |    1 |  66 | -67.5% |  1.80 |       31.5% |
| C     |    1 | 288 |  43.5% |  1.80 |       55.5% |
| A     |    3 | 230 |  14.5% |  1.82 |       54.0% |
| B     |    3 |  38 | -81.5% |  1.80 |       29.0% |
| C     |    3 | 230 |  14.5% |  1.82 |       54.0% |

O Grupo B, com fases aleatórias, produziu gaps menores que (K), resultando em (A_c < 0). Já os grupos A e C, condicionados à cobertura completa, produziram (A_c > 0).

Neste regime, observou-se:

[
A \approx C \gg B.
]

A igualdade entre A e C sugere que, no regime crítico (B=97), uma vez encontrada uma cobertura completa, há pouca folga modular restante para otimização adicional de robustez interna.

---

## 8. Experimento 4 — Regime Supercrítico com (B=307, K=200)

Para (B=307), o número de primos disponíveis aumenta para 62. Com (K=200), o sistema entra em regime supercrítico, com muito mais graus de liberdade.

Os experimentos mostraram que fases aleatórias continuam instáveis, frequentemente produzindo gaps pequenos. Porém, soluções condicionadas à cobertura total passaram a cair rotineiramente em bacias compostas amplificadas, com gaps reais variando de centenas a milhares.

### 8.1 Efeito Elástico da Redundância

Comparando o Grupo A, que otimiza robustez interna, com o Grupo C, que para na primeira solução válida, observou-se um fenômeno inesperado: reduzir fragilidade interna pode diminuir o gap real.

Exemplos:

| Grupo | Seed |  Gap |  (A_c) | (R_K) | Fragilidade |
| ----- | ---: | ---: | -----: | ----: | ----------: |
| C     |    1 |  690 | 244.5% |  2.02 |       45.0% |
| A     |    1 |  558 | 178.5% |  2.06 |       33.5% |
| C     |    2 |  960 | 379.5% |  2.06 |       38.0% |
| A     |    2 |  906 | 352.5% |  2.04 |       33.5% |
| C     |   46 | 1428 | 613.5% |  2.04 |       41.0% |
| A     |   46 | 1184 | 491.5% |  2.04 |       31.0% |

O Grupo A reduziu a fragilidade interna, mas frequentemente reduziu também o gap real. Chamamos esse fenômeno de **Efeito Elástico da Redundância**: aumentar a robustez interna pode comprimir a cobertura lateral, produzindo uma bacia composta mais densa, porém menos extensa.

Formalmente, o experimento mostra que:

[
\min F_K \not\Rightarrow \max A_c.
]

Cobertura completa, robustez interna e elasticidade lateral são propriedades relacionadas, mas distintas.

---

## 9. Experimento 5 — Basin-Driven Annealing e Explosão Lateral

O Grupo D foi introduzido para otimizar explicitamente as margens laterais, mantendo a restrição central (H_K=0). Os resultados mostram aumento substancial em (A_c), (\Lambda) e gap real.

Exemplos:

| Grupo | Seed |  Gap |  (A_c) | (\Lambda) | Fragilidade | Buracos laterais |
| ----- | ---: | ---: | -----: | --------: | ----------: | ---------------: |
| C     |    7 |  384 |  91.5% |      0.46 |       35.6% |               77 |
| A     |    7 |  292 |  45.5% |      0.23 |       30.9% |               64 |
| D     |    7 | 1726 | 762.5% |      3.79 |       33.7% |               27 |
| C     |   10 |  280 |  39.5% |      0.19 |       33.7% |               92 |
| A     |   10 |  294 |  46.5% |      0.23 |       30.1% |               65 |
| D     |   10 |  688 | 243.5% |      1.22 |       34.8% |               27 |
| C     |   20 |  270 |  34.5% |      0.17 |       26.5% |               97 |
| A     |   20 |  450 | 124.5% |      0.62 |       31.5% |               67 |
| D     |   20 | 1076 | 437.5% |      2.18 |       31.7% |               29 |
| C     |   21 |  274 |  36.5% |      0.18 |       36.0% |               81 |
| A     |   21 |  414 | 106.5% |      0.53 |       28.8% |               67 |
| D     |   21 | 1066 | 432.5% |      2.15 |       39.1% |               28 |

Na Seed 7, o Grupo D produziu:

[
G_{\text{real}} = 1726,
]

com:

[
C_{\text{real}} = 1725.
]

Logo:

[
A_c = \frac{1725 - 200}{200} = 7.625 = 762.5%.
]

A expansão bruta foi:

[
\frac{1725}{200} = 8.625.
]

Isso significa que a janela-alvo de 200 compostos foi inserida em um bloco composto real 8,625 vezes maior.

A métrica lateral também separou fortemente o Grupo D:

[
\Lambda_D \gg \Lambda_A, \Lambda_C.
]

Esse resultado indica que a otimização explícita das margens é capaz de modular a geometria da bacia composta, produzindo intervalos compostos muito maiores que os obtidos por cobertura mínima ou robustez interna.

---

### 9.1 Agregação Estatística em 50 Seeds

Para reduzir o efeito de caudas pesadas em gaps entre primos, os resultados foram agregados por mediana para gap, fator de amplificação e coeficiente de elasticidade lateral. A configuração foi B=307, K=200, com 50 seeds por grupo.

| Grupo | Gap mediano | Ac mediano | Lambda mediano | Fragilidade média | Buracos laterais médios |
| ----- | ----------: | ---------: | -------------: | ----------------: | ----------------------: |
| B     |       541.0 |     170.0% |           0.84 |             30.2% |                     N/A |
| C     |       670.0 |     234.5% |           1.15 |             40.8% |                    85.0 |
| A     |       567.0 |     183.0% |           0.89 |             32.8% |                    65.3 |
| D     |       716.0 |     257.5% |           1.26 |             43.1% |                    28.2 |

A agregação confirma a separação entre os objetivos de energia. Após correção de indexação e validação cruzada independente, a agregação confirma uma escada causal mais limpa: U < B < A < C < D. O Grupo A melhora em relação ao acaso absoluto e ao CRT aleatório, mas permanece abaixo do Grupo C. Assim, o **Efeito Elástico da Redundância** continua presente, porém em forma refinada: otimizar robustez interna melhora a cobertura em relação aos controles aleatórios, mas comprime a bacia quando comparado à primeira cobertura válida.

O Grupo D, por outro lado, reduziu drasticamente os buracos laterais médios, de 85.0 no Grupo C para 28.2, e elevou o gap mediano para 716. Assim, o resultado agregado confirma D > C > A > B > U em gap mediano, com D também apresentando o maior Lambda mediano.

O Grupo B apresentou comportamento mais sutil no regime supercrítico. Fases aleatórias em B=307 podem cair em gaps naturais relativamente grandes, elevando a mediana de gap acima do acaso absoluto. Ainda assim, os grupos condicionados à cobertura central superam os controles aleatórios, e o Basin-Driven Annealing produz a melhor geometria de bacia composta.

A conclusão refinada é que, no regime supercrítico, a estrutura CRT já melhora a linha de base aleatória, a cobertura central válida melhora ainda mais, e a otimização lateral do Grupo D produz o maior deslocamento estatístico observado.

---

## 10. Experimento 6 — Controle U: Inteiro Aleatório Puro

Para separar o efeito da escala numérica do efeito da estrutura CRT, foi introduzido um novo controle: o Grupo U. Nesse grupo, escolhem-se inteiros puramente aleatórios com número de dígitos comparável ao das soluções CRT geradas no regime supercrítico. Em seguida, mede-se o prime gap real contendo o inteiro sorteado.

Esse controle responde à pergunta: gaps grandes aparecem simplesmente porque estamos em uma escala numérica alta, ou porque a cobertura modular otimizada altera a geometria local dos compostos?

Para B=307 e K=200, a escada de gaps medianos observada foi:

| Grupo | Interpretação                  | Gap mediano |
| ----- | ------------------------------ | ----------: |
| U     | acaso absoluto, inteiro puro   |       487.0 |
| B     | acaso modular, CRT aleatório   |       541.0 |
| A     | rolha densa, robustez interna  |       567.0 |
| C     | primeira bacia válida          |       670.0 |
| D     | Basin-Driven, expansão lateral |       716.0 |

O resultado refinou a causalidade. O Grupo U mostrou que inteiros aleatórios nessa escala já pertencem naturalmente a gaps de centenas de unidades. Entretanto, após correção do bug de indexação e validação cruzada, os grupos estruturados formam uma escada consistente: o CRT aleatório supera o acaso absoluto, a robustez interna supera o CRT aleatório, a primeira cobertura válida supera a robustez interna, e o Basin-Driven Annealing permanece no topo.

O Grupo D permanece separado da linha de base natural. Enquanto U e B ficam em 487 e 541, respectivamente, o Grupo D eleva o gap mediano para 716. Isso indica que a otimização lateral não apenas encontra gaps compatíveis com a escala numérica, mas desloca a distribuição para gaps maiores.

O Grupo A também ganha nova interpretação: ao otimizar fragilidade interna, ele melhora em relação aos controles aleatórios, mas fica abaixo do Grupo C. Isso reforça uma versão mais precisa do Efeito Elástico da Redundância: a concentração interna ajuda a produzir uma bacia válida, mas pode comprimir sua extensão lateral em comparação com a primeira cobertura válida.

A conclusão causal atualizada em gap mediano para o regime B=307, K=200 é: U < B < A < C < D.

Assim, o achado central é que a geometria modular aparece em camadas: escala aleatória, estrutura CRT, robustez interna, cobertura válida e otimização lateral. A função de energia orientada à expansão lateral produz o maior deslocamento estatístico observado.

---

## 11. Experimento 7 — Margem Variável e Raio Efetivo da Bacia

Após a correção do bug de indexação, o experimento de margem variável foi reexecutado para investigar se o Basin-Driven Annealing possui uma escala lateral ótima. A configuração foi mantida em B=307 e K=200, com 30 seeds e margens M = 100, 200, 400, 800 e 1600.

| Margem M | Gap mediano | Gap máximo | Ac mediano | Lambda mediano | Buracos medianos nas margens |
| -------: | ----------: | ---------: | ---------: | -------------: | ---------------------------: |
|      100 |         645 |       2182 |       222% |           1.10 |                           11 |
|      200 |         666 |       1894 |       233% |           1.14 |                           29 |
|      400 |         585 |       1566 |       192% |           0.95 |                           63 |
|      800 |         651 |       1674 |       225% |           1.13 |                          134 |
|     1600 |         734 |       1596 |       267% |           1.31 |                          280 |

Com a indexação corrigida, a hipótese anterior de um ótimo claro em M=400 desaparece. As medianas entre M=100 e M=800 ficam relativamente próximas, variando entre 585 e 666, enquanto M=1600 apresenta a maior mediana observada, 734. Ao mesmo tempo, o número absoluto de buracos laterais cresce naturalmente com M, pois a região externa avaliada é maior.

A interpretação corrigida é que ainda não há evidência suficiente para afirmar um raio ótimo de bacia em B=307, K=200. A diferença entre as medianas pode refletir tanto um efeito real quanto variância amostral, especialmente com apenas 30 seeds. O resultado mais seguro é que margens muito amplas não colapsam necessariamente a busca; ao contrário, M=1600 obteve a melhor mediana nesta amostra, sugerindo que uma paisagem lateral mais ampla pode oferecer ao annealing mais oportunidades de encontrar configurações favoráveis.

Portanto, a conclusão atual deve ser conservadora: o raio efetivo da bacia permanece uma hipótese experimental em aberto. Para inferir M_ótimo(B,K), é necessário repetir o experimento com mais seeds, idealmente 100 ou mais por configuração, e reportar intervalos de confiança, dispersão e testes de significância entre as distribuições.

---

## 12. Experimento 8 — Ablação da Energia Lateral: D versus D2

Após a correção da indexação, foi testada uma variação do Basin-Driven Annealing denominada D2. Enquanto o Grupo D penaliza buracos laterais de forma uniforme, o D2 usa uma energia lateral ponderada por proximidade:

w(d) = 1 / (1 + d),

onde d representa a distância do buraco lateral até a borda da janela central. A motivação é que buracos próximos da janela são mais destrutivos para o gap real do que buracos distantes.

A comparação foi feita com B=307, K=200, em 50 seeds.

| Grupo | Gap mediano | Gap médio | Gap máximo |
| ----- | ----------: | --------: | ---------: |
| D     |       716.0 |     823.6 |       1894 |
| D2    |       777.0 |     821.1 |       2014 |

O D2 apresentou gap mediano maior, 777 contra 716, uma melhora de aproximadamente 8.5%. O gap médio permaneceu praticamente inalterado, e o gap máximo subiu levemente de 1894 para 2014. No placar par-a-par por seed, D venceu em 28 seeds e D2 venceu em 22.

A interpretação é que a ponderação por proximidade melhora o caso típico ao concentrar energia nos buracos laterais mais relevantes, isto é, aqueles próximos da borda da janela central. Entretanto, como buracos distantes ficam menos penalizados, o D2 não domina o D em todas as seeds nem melhora claramente a média. O resultado sugere que a energia ponderada é uma alternativa promissora, mas não uma substituição definitiva da energia lateral uniforme.

Esse experimento reforça uma conclusão importante: maximizar o gap real não depende apenas de reduzir o número total de buracos laterais, mas também de sua distribuição espacial. Buracos próximos têm impacto desproporcional, enquanto buracos distantes podem ser toleráveis se os primos adjacentes reais ainda ficarem além deles ou se forem compostos por fatores fora de p <= B.

---

## 13. Experimento 9 — Confronto D, D2 e D3

Após os testes com energia uniforme D e energia ponderada por proximidade D2, foi introduzida uma terceira variante, D3, baseada na maximização de d_min, isto é, a distância do buraco lateral mais próximo da borda da janela central. A motivação era testar uma estratégia minimax: afastar o primeiro buraco lateral o máximo possível.

A comparação foi feita com B=307, K=200, em 50 seeds.

| Grupo | Gap mediano | Gap médio | Gap máximo | Gap mínimo |
| ----- | ----------: | --------: | ---------: | ---------: |
| D     |       716.0 |     823.6 |       1894 |        250 |
| D2    |       777.0 |     821.1 |       2014 |        270 |
| D3    |       636.0 |     732.8 |       1900 |        272 |

No placar seed-a-seed, os resultados foram:

| Grupo | Vitórias |
| ----- | -------: |
| D     |       19 |
| D2    |       16 |
| D3    |       15 |

Apesar de D3 frequentemente conseguir empurrar o buraco lateral mais próximo para distâncias da ordem de 160 a 180 posições da borda, isso não se traduziu em gaps reais maiores. D3 ficou em último lugar tanto em gap mediano quanto em gap médio.

A interpretação é que maximizar d_min é uma estratégia excessivamente local e minimax. Ela concentra o orçamento de otimização no pior buraco lateral observado, mas pode sacrificar a cobertura global da bacia. Além disso, o buraco lateral mais próximo no mapa modular não necessariamente corresponde a uma posição prima real; ele pode ser composto por fatores maiores que B. Nesse caso, empurrá-lo para longe não aumenta o gap real.

O ranking experimental das energias laterais, nesta configuração, foi:

D2 > D > D3

em termos de gap mediano. A energia D2, com ponderação suave w(d)=1/(1+d), apresentou o melhor compromisso: leva em conta a proximidade dos buracos sem se tornar refém de um único pior caso. A energia uniforme D permanece competitiva e vence mais seeds individualmente, mas D2 melhora o caso típico. Já D3 constitui um resultado negativo útil: a distância do primeiro buraco, isoladamente, não é um bom proxy para maximizar prime gaps reais.

Esse experimento reforça a conclusão de que a geometria lateral da bacia é multivariada. Nem o número total de buracos, nem a distância do buraco mais próximo, isoladamente, explicam completamente o gap real. Funções de energia mais promissoras devem combinar proximidade, distribuição espacial, densidade de buracos e talvez validação probabilística da primalidade dos buracos restantes.

---

## 14. Experimento 10 — Solver CP-SAT e Fronteira Formal para B=97

Após a correção dos bugs de indexação, foi executado um experimento auxiliar com solver CP-SAT para distinguir limite heurístico de limite combinatório real. O caso analisado foi B=97, correspondente aos 25 primos até 97, variando K próximo à fronteira operacional observada pelo annealing.

Resultados:

|   K | Status  | Tempo |
| --: | ------- | ----: |
| 255 | SAT     |   9 s |
| 256 | SAT     | 670 s |
| 257 | SAT     | 713 s |
| 258 | TIMEOUT |   4 h |

O resultado mostra que existem coberturas modulares válidas pelo menos até K=257. Portanto, a fronteira operacional do annealing, anteriormente observada perto de K=250, estava abaixo do limite real confirmado pelo solver. A diferença estimada é de aproximadamente 7 posições.

A transição entre K=257 e K=258 é abrupta do ponto de vista computacional. O salto de cerca de 12 minutos para timeout em 4 horas sugere que K=258 pode estar próximo da fronteira combinatória real, embora o timeout não prove insatisfatibilidade. Assim, a conclusão formal permitida é:

K_crit(97) >= 257.

A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258, seja por aumento de tempo, melhoria de formulação, extração de certificado ou uso de outro solver.

Esse experimento é importante porque conecta a heurística ao problema formal de cobertura. O annealing encontra soluções próximas da fronteira, mas o solver demonstra que ainda existe margem combinatória além da barreira operacional heurística.

---

## 15. Discussão

Os experimentos indicam quatro regimes distintos.

### 10.1 Aleatório

Fases aleatórias não garantem cobertura da janela e frequentemente produzem (A_c < 0). Isso mostra que a escala numérica do CRT não explica, por si só, a amplificação observada.

### 10.2 Crítico Condicionado

No regime (B=97, K=200), a cobertura completa já é uma condição forte. O Grupo C supera fortemente o Grupo B, mas o Grupo A não supera o Grupo C. Isso sugere que, no regime crítico, a primeira cobertura válida já consome quase toda a liberdade combinatória disponível.

### 10.3 Robustez Interna

O Grupo A mostrou que reduzir fragilidade interna é possível, mas isso não maximiza o gap real. A robustez interna pode comprimir a cobertura lateral, reduzindo a elasticidade da bacia.

### 10.4 Elasticidade Lateral

O Grupo D demonstrou que otimizar explicitamente as margens laterais, mantendo a cobertura central, produz bacias compostas substancialmente maiores. Isso separa experimentalmente os conceitos de viabilidade, robustez e elasticidade.

---

## 11. Relação com a Função de Jacobsthal e Sistemas de Cobertura

O problema estudado está diretamente relacionado à função de Jacobsthal. Dado um inteiro (n), a função de Jacobsthal mede, em uma de suas formulações, o menor comprimento necessário para garantir a presença de um inteiro coprimo a (n) em qualquer bloco de inteiros consecutivos.

No nosso caso, tomando:

[
n = M_B = \prod_{p \le B} p,
]

um intervalo onde todos os inteiros têm fator comum com (M_B) corresponde a uma sequência sem coprimos ao primorial. Assim, a busca por fases que cobrem uma janela está relacionada à construção experimental de longos blocos sem coprimos ao primorial.

Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal. Os resultados são experimentais e dependem da heurística, do limite de iterações e da função de energia. Para provar impossibilidade de cobertura para certos ((B,K)), seria necessário utilizar métodos formais, como busca exaustiva com poda, SAT/ILP ou certificados combinatórios.

---

## 12. Limitações

Este estudo possui limitações importantes.

1. **Evidência experimental, não prova formal.** As transições observadas, como (K\_{\text{crit}}(97) \approx 250), são operacionais sob uma heurística e limite de iterações, não impossibilidades matemáticas demonstradas.

2. **Dependência da função de energia.** Diferentes funções de energia produzem diferentes geometrias de bacia. Isso é parte do resultado, mas também exige padronização cuidadosa.

3. **Verificação de primalidade.** A expansão para encontrar primos adjacentes depende de testes de primalidade. Para resultados publicáveis de maior escala, recomenda-se validação independente ou certificados de primalidade.

4. **Amostragem finita.** Os experimentos usam número finito de seeds. Resultados agregados devem ser reportados com mediana, média, percentis e dispersão, não apenas máximos.

5. **Comparação com literatura.** É necessário comparar os resultados com valores conhecidos da função de Jacobsthal, sistemas de cobertura e métodos existentes para construção de prime gaps.

---

## 13. Próximos Passos

Os próximos passos recomendados são:

1. Gerar tabelas agregadas por grupo com média, mediana, máximo, percentis e desvio padrão para (G\_{\text{real}}), (A_c), (\Lambda), fragilidade e buracos laterais.

2. Construir gráficos:
   - buracos laterais versus gap real;
   - fragilidade versus gap real;
   - (\Lambda) versus (A_c);
   - (K*{\text{crit}}(B)) versus (B), (\pi(B)) e (\sum*{p\le B}1/p).

3. Rodar o Grupo D para múltiplos pares ((B,K)), especialmente nas regiões crítica e supercrítica.

4. Implementar um solver SAT/ILP para verificar satisfatibilidade de casos como (B=97, K=260), distinguindo falha heurística de impossibilidade real.

5. Emitir certificados completos contendo:
   - lista de fases (\phi_p);
   - congruências CRT;
   - valor de (X);
   - mapa (t \to p) para a janela central;
   - primos adjacentes;
   - validação independente por divisibilidade e primalidade.

---

## 14. Conclusão

Este artigo apresentou uma investigação experimental sobre a construção de intervalos compostos via otimização de fases modulares e Teorema Chinês dos Restos. A abordagem desloca o problema da enumeração de inteiros para a busca em um espaço finito de fases residuais.

Os resultados mostram que a cobertura completa de uma janela (K) induz amplificação composta em relação a fases aleatórias. Em regime crítico, como (B=97, K=200), a primeira cobertura válida já é suficiente para produzir amplificação moderada, enquanto a otimização adicional de robustez interna oferece pouco ganho. Em regime supercrítico, como (B=307, K=200), a geometria das soluções se diversifica: otimizar fragilidade interna pode comprimir a bacia lateral, enquanto otimizar explicitamente as margens produz gaps reais muito maiores.

A principal contribuição experimental é a separação entre três propriedades distintas:

[
\text{viabilidade central},
]

[
\text{robustez interna},
]

[
\text{elasticidade lateral}.
]

Essa decomposição sugere que intervalos compostos podem ser estudados como bacias induzidas por sistemas de cobertura modular, e que diferentes funções de energia permitem modular a forma dessas bacias. O trabalho abre caminho para uma análise mais sistemática da relação entre primoriais, Jacobsthal, cobertura modular e construção computacional de gaps entre primos.

---

## Apêndice A — Definições Resumidas

[
C(t) = \sum_{p \le B} \mathbf{1}_{t \equiv \phi_p \pmod p}
]

[
H_K = #{t \in [0,K-1] : C(t)=0}
]

[
R_K = \frac{1}{K}\sum_{t=0}^{K-1}C(t)
]

[
S_B = \sum_{p \le B}\frac{1}{p}
]

[
E_R = R_K - S_B
]

[
F = \frac{#{t : C(t)=1}}{#{t : C(t)\ge 1}}
]

[
G_{\text{real}} = p_{\text{right}} - p_{\text{left}}
]

[
C_{\text{real}} = G_{\text{real}} - 1
]

[
A_c = \frac{C_{\text{real}} - K}{K}
]

[
\Lambda = \frac{C_{\text{real}} - K}{K R_K}
]

---

## Apêndice B — Protocolo Experimental Recomendado

Para cada configuração ((B,K)):

1. Gerar (N) seeds independentes.
2. Executar os grupos B, C, A e D.
3. Para cada execução, salvar:
   - grupo;
   - seed;
   - status;
   - tempo;
   - iterações;
   - fases (\phi_p);
   - (X);
   - (H_K);
   - (R_K);
   - (E_R);
   - fragilidade;
   - buracos laterais;
   - primos adjacentes;
   - gap real;
   - (A_c);
   - (\Lambda).

4. Reportar estatísticas agregadas, especialmente mediana, percentil 90 e máximo.
5. Validar resultados extremos com uma segunda implementação independente.

---

## Título Alternativo

**Bacias Compostas Induzidas por CRT: Otimização de Coberturas Modulares e Amplificação Experimental de Prime Gaps**

## fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md

# C-010, C-011, C-020: Transição NP × Ressonador CM (C×B)
> Documento base para a Lei do Ressonador e Transição de Fase SAT/UNSAT.

## Resultados — 15/mai/2026

---

## Resultado Principal

> [!IMPORTANT]
> **A Lei do Ressonador governa a transição SAT→UNSAT na divisibilidade de #E(F_p).**
> Primos **ressonantes** ((-3/q)=+1) mantêm SAT por **1 constraint a mais** que não-ressonantes.

## Fase 2: Divisibilidade Individual

O excesso $f(q) / f_{\text{pred}}(q)$ se divide em dois clusters nítidos:

| Tipo | (-3/q) | Excesso médio | Exemplos (q) |
|------|:------:|:-------------:|------|
| **RESSONANTE** | +1 | **1.40 ± 0.02** | 7, 13, 19, 31, 37, 43, 61, 73, 97, ... |
| **NÃO-RESSONANTE** | -1 | **0.60 ± 0.02** | 5, 11, 17, 23, 29, 41, 47, 53, 59, ... |

- **100% de concordância** com a Lei do Ressonador (B5) em 46 primos testados
- Nenhum primo classificado erroneamente
- Excesso ressonante ≈ 1/(q-1), não-ressonante ≈ 1/(q+1) — exatamente como previsto pela Lei

### Formulação Precisa

$$\text{frac}(q | N_p) \approx \begin{cases} \frac{1}{q-1} & \text{se } \left(\frac{-3}{q}\right) = +1 \quad \text{(ressonante)} \\ \frac{1}{q+1} & \text{se } \left(\frac{-3}{q}\right) = -1 \quad \text{(não-ressonante)} \end{cases}$$

## Fase 3: Transição de Fase (Constraints Simultâneas)

### Tabela de Transição

| k constraints | frac_RESS (q₁·...·qₖ | N_p) | frac_NON | Ratio R/N |
|:---:|:---:|:---:|:---:|
| 1 | 0.2246 | 0.1629 | **1.38** |
| 2 | 0.0283 | 0.0147 | **1.93** |
| 3 | 0.00257 | 0.00088 | **2.92** |
| 4 | 0.000147 | 0.000041 | **3.63** |
| 5 | 0.000011 | **0** (UNSAT) | **∞** |
| 6+ | 0 (UNSAT) | 0 (UNSAT) | — |

### Resultado-Chave

- **K_crit(ressonante) = 5**: Precisa de 5 primos ressonantes simultâneos para saturar
- **K_crit(não-ressonante) = 4**: Apenas 4 primos não-ressonantes bastam
- **Diferença = 1**: A ressonância CM "protege" a factorabilidade de N_p por exatamente 1 nível

### O Ratio R/N Cresce Geometricamente!

```
k=1: 1.38
k=2: 1.93  (×1.40)
k=3: 2.92  (×1.51)
k=4: 3.63  (×1.24)
```

Cada constraint adicional **amplifica** a vantagem dos ressonantes. Isso sugere que as divisibilidades ressonantes são **correlacionadas positivamente** (a divisibilidade por q₁ prediz a de q₂), enquanto as não-ressonantes são quase independentes.

## Fase 4: Scaling com B

| B | π(B) | K_crit(R) | K_crit(N) | Δ |
|:---:|:---:|:---:|:---:|:---:|
| 1000 | 168 | 3 | 3 | 0 |
| 5000+ | ≥669 | **4** | **3** | **1** |
| 10M | 664K | **4** | **3** | **1** |

A transição é **robusta**: para todo B ≥ 5000, K_crit(R) = 4, K_crit(N) = 3. A diferença Δ = 1 é **universal** na escala testada.

> [!NOTE]
> Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000, muito maior que nosso k=3-4.
> A razão: o Jacobsthal conta residues mod P_k#, enquanto nós contamos **fatores primos de N_p**.
> São medidas de complexidade diferentes — uma é aditiva (coberturas), outra é multiplicativa (factorizações).

## Fase 5: Smoothness de N_p

| Fatores ≤ 30 | Fração |
|:---:|:---:|
| 0 | 6.8% |
| 1 | 19.3% |
| 2 | **37.4%** (moda) |
| 3 | 26.1% |
| 4 | 8.6% |
| 5+ | 1.8% |

- **Média fatores ressonantes por N_p**: 0.417
- **Média fatores não-ressonantes por N_p**: 0.312
- **Ratio**: **1.338** (os N_p "preferem" ser divisíveis por primos ressonantes)

## Conexão com as 3 Faces do CRT

```
UNIFORMIDADE (A)          RESSONÂNCIA (B)           COMPLEXIDADE (C)
S(χ) decorrelaciona    →  (-3/q)=+1 amplifica    →  K_crit depende de (-3/q)
                           divisibilidade              
                                                   
RESULTADO NOVO:           RESULTADO NOVO:           RESULTADO NOVO:
                          Excesso = 1.40 (R)       K_crit(R) = 4
                          Excesso = 0.60 (N)       K_crit(N) = 3
                                                   Δ = 1 (universal)
```

> [!IMPORTANT]
> **Este é o primeiro resultado que conecta TRÊS frentes num único experimento:**
> A Lei do Ressonador (B) → governa → a Transição de Fase (C) na factorizabilidade de N_p.

## Dados Técnicos

- **Curva**: y² = x³ + 7 (secp256k1), discriminante -3
- **Escala**: 664,579 primos até 10⁷ (332K split, 332K inert)
- **Primos ressonantes testados**: 21 (q ≤ 199 com (-3/q)=+1)
- **Primos não-ressonantes testados**: 23 (q ≤ 199 com (-3/q)=-1)
- **Programa Base**: [[np_cm_transition.cpp]] (15s de execução)
- **Zero falhas** na classificação ressonante/não-ressonante

## research/evidencias/brain/C-020/evidencia.md

---
id: EVD-A-BRAIN-C-020
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-10-10
alvo: "[[research/evidencias/brain/C-020/evidencia.md#^A-BRAIN-C-020]]"
tipo_enunciado: hipotese_experimental
estado_epistemico: apoiado_parcialmente
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-020
legado_status: CONFIRMED
legado_claim_sha256: 55eb8e86b56336a369f05c93b8b9f8d171e6a476d824e730f8017b1e4cd4f475
legado_evidencia_sha256: 3ecd8cbfd018e6c557c27b3d780e85222d98bb2448d03a77512167c543f55008
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[fontes-legadas/brain/REGISTRY.md]]'
---

# Dossiê preparado — C-020

> [!afirmacao] A-BRAIN-C-020 — hipotese_experimental
> Transição NP×CM: Lei Ressonador governa SAT→UNSAT
> Evidência: [[research/evidencias/brain/C-020/evidencia.md]]
^A-BRAIN-C-020

## Estado legado

- Status: CONFIRMED
- Escopo: F-03
- Data: 15/mai

## Evidência registrada no legado

`brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As "3 frentes unificadas" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo "governa" afirma causalidade que evidência de correlação não autoriza

## Classificação nesta fase

Em 2026-09-10, por `T-175`, `estado_epistemico` passou de `confirmado_no_escopo` para
`apoiado_parcialmente`. `tipo_enunciado` (`hipotese_experimental`) e `rigor` (`R2`) ficaram
como estavam. O `CONFIRMED` do legado não foi tocado e continua em `legado_status` e na seção
*Estado legado*: isto classifica o dossiê preparado, não retrata nem promove o claim.

**Por que `confirmado_no_escopo` não se sustenta aqui.** Para `hipotese_experimental` ele exige
`R3` ou `R4` (`research/schemas/documento.schema.md`, condicionais normativas), e nada nesta fase
reproduziu a evidência. O programa `np_cm_transition.cpp` saiu da árvore de trabalho na
remoção de `legacy/` (commit `329f324e`, 2026-08-26) e não tem cópia em `fontes-legadas/`, mas
continua no histórico git e é recuperável por
`git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`
(há uma segunda cópia em `legacy/labs/curvas_elipticas_schoof/codigo/` no mesmo commit). O que
existe fora do histórico é a saída datada de 15/mai, que nenhuma tarefa reexecutou
(`research/entregas/T-009-c-020.md`; `RC-T-032`, que conferiu a existência do fonte e declarou
não o ter executado). `T-182` foi criada para recuperá-lo e reexecutá-lo.

**Por que parcialmente.**

- *Apoia uma parte: o sinal da assimetria, e não pela saída.* A saída registra, para
  `y² = x³ + 7` e 664.579 primos até 10⁷, excesso de divisibilidade `1.40 ± 0.02` para `q` com
  `(-3/q) = +1` contra `0.60 ± 0.02` para `(-3/q) = -1` (Fase 2). Os valores não são os da
  curva: `#E(F_p)` exato nos mesmos 664.579 primos dá excesso médio `1.485` (dp `0.020` entre
  os 21 `q`) e `0.513` (dp `0.018` entre os 23 `q`) com `f_pred = 1/(q−1)`, ou `1.522` e
  `0.529` com `f_pred = 1/q`; e nenhum `q ≤ 199` tem as frações `0.2246` e `0.1629` da linha
  `k = 1` da Fase 3 (as mais próximas são `0.2360` em `q = 7` e `0.1456` em `q = 5`), teste que
  não depende de supor quais `q` o programa usou (`RC-T-175-r2` achado 1). O que se sustenta é
  o **sinal**: ressonantes dividem `N_p` mais que não-ressonantes, como a estrutura CM prevê —
  em primo split um `q` não-ressonante é inerte em `Z[ω]` e só divide `N_p` junto com `q²` (zero
  exceções para os 23 `q` não-ressonantes ímpares até 199, nos 332.193 primos split até 10⁷).
  É a assimetria por primo, o **sujeito** do enunciado (a Lei do Ressonador), não o que ele
  afirma dela ("governa SAT→UNSAT"); e o apoio vem da conta exata, não da saída.
- *Registrado pela saída, não apoiado: a transição SAT→UNSAT.* A saída dá `K_crit` dos
  ressonantes maior que o dos não-ressonantes por 1, e os zeros que definem esse `K_crit` não
  são lei nem amostra: são aritmética desta curva nesta escala. Supondo que `q₁…qₖ` são os `k`
  menores primos de cada classe, como as listas de exemplo da saída sugerem (ela não diz): o
  zero em `k = 6` é forçado pelo limite de Hasse, porque os produtos `85.276.009` e
  `25.569.445` passam do teto `N_p ≤ p + 1 + 2√p ≈ 10.006.317` para `p ≤ 10⁷`; e o zero em
  `k = 5` não-ressonante é exato: em primo split um `q` não-ressonante só divide `N_p` com
  `q²`, o que para `k ≥ 4` passa do teto de Hasse (`21.505² = 462.465.025`); sobram os inertes,
  com `N_p = p + 1` e `p ≡ −1 (mod 623.645)`, e os dois candidatos até 10⁷ são compostos
  (`3.741.869 = 727 · 5.147`, `7.483.739 = 19 · 307 · 1.283`). Pela mesma conta, `k = 4`
  não-ressonante tem exatamente 25 primos na curva, onde a saída dá `0.000041`, isto é, `≈ 27`
  (`RC-T-175-r2` achado 2).
- *Não apoia o verbo nem a unificação.* "Governa" afirma causalidade que correlação não
  autoriza (`RC-C-020` achado 3, de pé). A própria saída diz que o `K_crit` que ela mede e o de
  Jacobsthal (`≈ 0.43·π(B)²`, a Frente C) "são medidas de complexidade diferentes". E `OP-305`
  mediu 0 ocorrências de "Ressonador" e de "C-020" na pasta de pesquisa da Frente C.
- *A saída não é consistente com a curva que declara, nem consigo mesma.*
  - Com a curva: nas nove células não-nulas da Fase 3, supondo os `k` menores `q` de cada
    classe, os valores diferem dos de `#E(F_p)` exato (os cinco ressonantes de 5 % a 22 % abaixo,
    os quatro não-ressonantes de 9 % a 17 % acima), e só o padrão de zeros bate, `K_crit` `5/4`
    inclusive. Nenhum denominador único concilia as duas contas: as razões saída/curva vão de
    `0,78` a `1,17`. Ou o programa não calcula `#E(F_p)` desta curva, ou mede outra coisa sobre
    outro conjunto sem dizer (`RC-T-175-r2` achado 1).
  - No número da transição: o "Resultado-Chave" dá `K_crit(R) = 5` e `K_crit(N) = 4`; a tabela
    de scaling dá `4` e `3` para B = 10M, que é a mesma escala dos Dados Técnicos. A própria
    tabela da Fase 3 dá os dois pares: `5/4` contando até o primeiro zero, `4/3` com qualquer
    limiar de fração `t` em `0,000041 < t ≤ 0,000147`. É diferença de definição, legível na
    saída congelada (`RC-T-175-r2` achado 3); o que a saída não diz é qual limiar a Fase 4 usou.
  - Na fórmula da Fase 2: a "Formulação Precisa" dá `frac(q | N_p) ≈ 1/(q−1)` para ressonante,
    que em `q = 7` vale `1/6 ≈ 0,1667`, e a linha `k = 1` da Fase 3 dá `0.2246` (razão `1,35`);
    no não-ressonante `q = 5`, `1/(q+1) = 0,1667` contra `0.1629`, que bate. A mesma fórmula
    também não produz os dois clusters planos: em `q = 191` (não-ressonante) e `q = 193`
    (ressonante) ela dá o mesmo valor, `1/192`, então excessos `0.60` e `1.40` exigiriam que
    `f_pred` mudasse por um fator `2,33` entre os dois vizinhos.
  - Não é inconsistência de contagem: os "46 primos testados" são `π(199) = 46`, e
    `21 + 23 = 44` são os ímpares diferentes de 3; sobram `2` e `3`. O `3` a regra não
    classifica (`(-3/3) = 0`, ramifica); o `2` fica fora do símbolo de Legendre e, pelo de
    Kronecker, `(-3/2) = −1`, mas a própria saída não o conta entre os 23 não-ressonantes. O
    defeito é afirmar "100% de concordância em 46 primos" contando dois que ela mesma não
    classifica.

  O que só o fonte decide é o que o programa calculou — `#E(F_p)` desta curva com algum
  defeito, ou outra grandeza —, qual limiar a Fase 4 usou e de onde vem a Formulação Precisa.
  O teste é reler ou reexecutar `np_cm_transition.cpp` e comparar com a conta exata, não com a
  saída de maio.

Os números deste bloco que não são leitura direta da saída vêm de
`research/tarefas/T-175/outbox/codigo/medir-rc-t-175.js` (saída em
`research/tarefas/T-175/outbox/tabelas/medir-rc-t-175.txt`). Os da curva exata vêm do script
publicado em `RC-T-175-r2`, reexecutado em `T-175` com saída byte-idêntica à do parecer, e de
`research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js` (saída em
`research/tarefas/T-175/outbox/tabelas/conferir-rc-t-175-r2.txt`), que calcula `#E(F_p)` por
rota independente da do parecer (símbolo de resto sêxtico, sem ordem de ponto) e confere
contra força bruta em todos os 9.589 primos `7 < p ≤ 10⁵`.

**Por que não `em_teste` nem `nao_testado`.** Quando esta classificação foi feita, nenhuma
tarefa executava o programa: `em_teste` afirmaria um teste em curso que não existia. Quando
`T-182` estiver executando, a pergunta pode ser refeita. `nao_testado` é o menor conserto 2 de
`RC-C-020`, escrito quando a evidência era a frase "3 frentes unificadas"; depois que o achado 1
nomeou a saída, há medição declarada, só que não reproduzida. A tarefa não admite esse valor, e
a escolha fica exposta ao `revisor-critico`.

**O que esta classificação não afirma.** O `R2` não foi reavaliado: é saída única, de uma
configuração (uma curva), sem controle nem modelo nulo, e nunca reproduzida neste projeto.
Subir o rigor exige reproduzir o programa, e o fonte teria de voltar à árvore de trabalho por
rota própria. A conta exata de `#E(F_p)` não é essa reprodução: ela não executa o programa,
confere a saída contra a curva e sustenta o sinal por conta própria, e por isso não sobe o
rigor do que a saída registra.

## Nota datada 2026-10-09 — a escala da Frente C citada nesta célula (T-227)

`T-227`, origem `OP-877`, parecer `RC-T-227`. Não toca o claim C-020 (a Lei do Ressonador), nem
`estado_epistemico`, `rigor` ou `legado_status`: só diz como ler o componente da Frente C que a
célula do legado cita, *"Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)"*
(`REGISTRY.md:116`, repetido acima em *Evidência registrada no legado*).

- **É ajuste em faixa finita.** Os dados da Frente C foram coletados *"para os limites até B=97"*
  (`LOG_PESQUISA.md` l.5, só no histórico git, `329f324e^`); a origem exata do 0,43 não foi
  reconstruída. Os pares `(n = π(B), K_crit)` que estão no bundle congelado de T-227 são os 10 da
  tabela `tab:validation` do draft
  (`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`,
  l.59-68), com B de 13 a 97: a razão `K_crit/π(B)²` vai de 0,5833 a 0,4112, não é monótona, e o
  ajuste por mínimos quadrados `K = c·n²` dá `c = 0,4246`. O draft diz que a razão *"has not
  stabilized to a constant"* (l.76). Nem a célula nem os dois RESUMO que carregam o 0,43 declaram
  essa faixa.
- **Fora da faixa, o ajuste não vale.** A saída que esta célula cita aplica a fórmula em B = 5000:
  *"K_crit ≈ 0.43·π(B)² daria ~192K para B=5000"* (`resultados_np_cm_transition_2026-05-15.md:72`;
  `0,43 · 669² = 192.451`, com `π(5000) = 669`). É extrapolação para B cerca de 52 vezes maior que o maior B medido (5000/97 = 51,5), e a
  mesma saída diz que as duas grandezas *"São medidas de complexidade diferentes"* (l.74).
- **openai/math 021, se correto.** [LIDO — excerto: §1–§2 + referências + janelas de 021a]. Lean
  comparator cobre o enunciado (`lean-docs/021.md` l.9); catálogo `review: status: unchecked`.
  Teorema 1.1: `h(k) ≤ C·k²/(log log 3k)²`. Como `K_crit = j(P_k) − 1 ≤ h(k) − 1`, o 0,43 como lei
  assintótica é contradito (`K_crit/π(B)² → 0`); como cota superior de ordem π(B)², a escala
  quadrática é confirmada (`RC-T-225` A4). Quanto à "validação analítica" que os RESUMO atribuem a
  Iwaniec 1978: o corpo de Iwaniec 1978 não foi lido; 021a atribui a ele `h(k) ≪ k² log² k`
  (l.84-85), não cota quadrática. Esta nota não afirma ausência de cota quadrática anterior a 021:
  `lean-docs/021.md` l.9 menciona *"The earlier quadratic bound"*, sem dizer de que trabalho.

Números: `research/tarefas/T-227/outbox/codigo/verifica-t227.js` (saída em
`research/tarefas/T-227/outbox/tabelas/verifica-t227.txt`).

## Nota datada 2026-10-13 — o corpo de Iwaniec foi lido; errata da nota de T-227 (T-244)

`T-244`, origem `OP-903`, base `RES-T-240` e `RC-T-240`, parecer desta nota `RC-T-244`. Não toca o claim C-020 nem `estado_epistemico`, `rigor` ou `legado_status`. A frase "o corpo de Iwaniec 1978 não foi lido" da nota de `T-227` desta página fica obsoleta: o corpo foi lido `[LIDO — 1978 texto completo, camada OCR, pp. 227-229 só por OCR; 1971 imagens, pp. 1-3 e 28-30, pp. 4-27 não lidas]` e prova `C(r) ≪ r² log² r` para primos arbitrários (1978) e `C₀(r) ≪ r² log² r` para os primeiros (1971), isto é, `h(k) ≪ k² log² k` com `h(k) = j(p₁⋯p_k)` (tradução de `T-240`). A atribuição de 021a fica confirmada; nenhuma cota `r²` sem log aparece nas páginas lidas (afirmação de ausência limitada a elas). O resto da nota de `T-227` não muda, e `OP-877`/021a (`k²/(log log 3k)²`) continua não verificada. Números e trechos: `research/tarefas/T-244/outbox/codigo/verifica-t244.js`.

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[fontes-legadas/brain/REGISTRY.md]]. SHA-256 do arquivo: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.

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

## fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md

# Fatoração como Sistema de Equações Booleanas (Colapso Algébrico)

A Fatoração Primorial — especificamente o modelo do semiprimo $N$ na Base-30 expresso como:

$$M = 30ab + O_q a + O_p b$$

pode ser transcrita como um **Sistema de Equações Simultâneas** sobre a base bi-radix no corpo de Galois de dois elementos ($\text{GF}(2)$). Isso permite enquadrar o problema em termos de álgebra linear booleana e solvers de satisfiabilidade (SAT).

---

## 1. A Desconstrução dos Termos para Binário

Convertendo os coeficientes da Base-30 para representação binária pura:

$$a = \sum_{i=0}^{k} a_i 2^i \quad \text{onde } a_i \in \{0, 1\}$$

$$b = \sum_{j=0}^{k} b_j 2^j \quad \text{onde } b_j \in \{0, 1\}$$

O alvo $M$ é uma matriz constante de bits conhecidos:

$$M = [M_0, M_1, M_2, \dots, M_K]$$

Para cada termo da nossa equação, analisamos a contribuição bit a bit, representando a adição como $\oplus$ (XOR) e a multiplicação como $\land$ (AND).

### O Termo Linear $(O_q \cdot a + O_p \cdot b)$

Como a roda primorial mod 30 pula múltiplos de 2, 3 e 5, os offsets $O_p, O_q$ são estritamente **ímpares** ($O_p, O_q \equiv 1 \bmod 2$). Portanto, o bit menos significativo (LSB) de ambos os offsets é 1.

Para qualquer bit de índice $k$, esta parcela contribui na equação de forma linear:

$$\text{Termo}_k = (a_k \oplus b_k) \oplus \text{carries\_secundarios}(a_{<k}, b_{<k})$$

### O Termo de Explosão Não-Linear $(30ab)$

O primorial 30 em binário é $11110_2$. Ele atua como um multiplicador que desloca e replica (via bit-shift) o sub-produto não-linear $a \cdot b$:

$$30 \cdot (a \cdot b) = (2^4 + 2^3 + 2^2 + 2^1) \cdot (a \cdot b)$$

Seja $P = a \cdot b$. A coordenada $P_k$ é formada pela convolução AND:

$$P_k = \bigoplus_{i+j=k} (a_i \land b_j)$$

Ao multiplicar por 30, o resultado contribui para os bits de $M$ assim:
- No bit 0: Contribuição é **$0$** (pois 30 é par, não afeta o bit 0).
- No bit 1: Contribui com $P_0$ ($a_0 \land b_0$).
- No bit 2: Contribui com $P_1 \oplus P_0$.
- No bit 3: Contribui com $P_2 \oplus P_1 \oplus P_0$.

---

## 2. A Malha do Sistema Linear de Fatoração

Se chamarmos $C_k$ de função de Carry (vai-um) que herda as contagens do bit anterior, a fatoração se resume ao seguinte sistema exato sobre $\text{GF}(2)$:

**Ao Nível do Bit 0:**

$$M_0 = a_0 \oplus b_0 \quad (\text{100% Linear})$$

**Ao Nível do Bit 1:**

$$M_1 = a_1 \oplus b_1 \oplus (a_0 \land b_0) \oplus C_1$$

*(Onde $C_1$ provém dos shifts constantes de $O_p$ e $O_q$. Se $O_p = 7 = 0111_2$, seus bits superiores vazam aqui).*

**Ao Nível do Bit 2:**

$$M_2 = a_2 \oplus b_2 \oplus (a_1 \land b_0 \oplus a_0 \land b_1) \oplus (a_0 \land b_0) \oplus C_2$$

---

## 3. Estratégias de Resolução

A fatoração bit a bit revela que a árvore de decisões do Lifting 2-ádico é a resolução iterativa dessa malha. Para colapsar essa malha algebricamente sem busca iterativa, duas abordagens principais são viáveis:

1. **Linearização e Bases de Gröbner (Algoritmo XL):**
   Linearizar os termos cruzados tratando cada produto não-linear $a_i b_j$ como uma nova variável independente $V_{ij}$. Isso converte o sistema quadrático booleano em um macro-sistema linear $AX = Z$, resolvível via Eliminação Gaussiana em tempo polinomial $O(v^3)$, cruzando as dependências de volta via restrições de consistência ($V_{ij} = a_i \land b_j$).

2. **Resolução via SAT Solvers:**
   Como a lógica de circuitos XOR, AND e OR é completamente representável em Forma Normal Conjuntiva (CNF), a equação pode ser codificada em formato DIMACS CNF. SAT solvers modernos (utilizando CDCL - *Conflict-Driven Clause Learning*) conseguem resolver esse tipo de estrutura triangular forçada rapidamente por propagação de unit-clauses e aprendizagem de conflitos, deduzindo bits das folhas para a raiz e eliminando ramos inconsistentes de forma dedutiva em vez de computacional.

## fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md

# 🧬 Impacto de Langlands Geométrico (Gaitsgory et al.) na Pesquisa

> ℹ️ As menções a `W₃` aqui são conceituais. A pesquisa de `W₃` (hipóteses,
> validações, refutações) vive em
> [`../sato_tate_vertical_cliques/w3_langlands/`](../sato_tate_vertical_cliques/w3_langlands/);
> o veredito está em [`../sato_tate_vertical_cliques/DOSSIE_C6.md`](../sato_tate_vertical_cliques/DOSSIE_C6.md).

Este documento apresenta uma análise profunda do impacto direto da prova da **Conjectura de Langlands Geométrica** (estabelecida por Dennis Gaitsgory e 8 colaboradores em 2024) sobre a nossa pesquisa de Teoria dos Números, Grafos de Paley e Criptografia.

---

## 1. A Ponte de Rosetta e a Decategorificação

A prova de Gaitsgory estabelece uma equivalência categórica categórica e não-ramificada:
$$\text{D-mod}(\text{Bun}_G) \simeq \text{QCoh}(\text{LocSys}_{^LG})$$

No contexto da nossa pesquisa, a correspondência de Langlands funciona como a **Pedra de Rosetta** de três colunas:

| Coluna | Domínio | Nossa Pesquisa |
|--------|---------|----------------|
| **1. Aritmética** | Corpos de números ($\mathbb{Q}$, extensões) | Primos $p \equiv 1 \pmod 4$, Inteiros Gaussianos $\mathbb{Z}[i]$ |
| **2. Corpos de Funções** | Curvas algébricas sobre $\mathbb{F}_q$ | Grafos de Paley $P_p$ sobre $\mathbb{F}_p$ |
| **3. Geometria** | Curvas sobre $\mathbb{C}$ | Framework categórico abstrato de D-módulos e feixes (Gaitsgory) |

> [!NOTE]
> **A Nossa Força**: Enquanto Gaitsgory e seus colaboradores provaram a equivalência abstrata no nível categórico (Coluna 3), a nossa pesquisa fornece **fórmulas numéricas explícitas e decategorificadas** nas Colunas 1 e 2. Nossos resultados são realizações aritméticas tangíveis da correspondência.

---

## 2. Análise Detalhada por Fronteira

### F-09: Álgebra Aritmética de Cliques (Ramsey) — 🟢 EM FOCO
*Esta é a fronteira mais impactada. A contagem de $k$-cliques em grafos de Paley ($c_k$) é uma manifestação direta da escada de complexidade de Langlands.*

* **Impacto Direto**:
  * **$c_2, c_3$ (GL(1))**: Envolvem apenas álgebra elementar e somas de caracteres simples.
  * **$c_4$ (GL(1) × GL(1) / Peso 1)**: Determinado por somas de Jacobi (C-074) ligadas à decomposição $p = a^2 + b^2$, que reflete representações de Galois unidimensionais.
  * **$c_5$ (GL(2) / Peso 2)**: A fórmula de $c_5$ (C-075) envolve o termo $T_5$, que é o segundo momento torcido dos traços de Frobenius $a_x$ das curvas de Legendre $E_x: Y^2 = z(z-1)(z-x)$. Na linguagem de Langlands, os $a_x$ são os traços da representação de Galois bidimensional associada ao feixe de Hecke (*Hecke eigensheaves*) para GL(2).
  * **$c_6$ (GSp(4) ou GL(2) × GL(2) / Peso 3)**: A prova de Gaitsgory garante que a equivalência vale para todos os grupos redutivos. Para $c_6$, a complexidade escala para superfícies abelianas (Jacobianas de curvas de genus-2). O invariante misterioso $W_3(p)$ encontrado no lab é provavelmente governado pelo **segundo coeficiente de Frobenius** $a_2$ do polinômio característico de curvas de genus-2:
    $$L(C, T) = 1 - a_1 T + a_2 T^2 - a_1 p T^3 + p^2 T^4$$
* **Ação Recomendada**: Testar se $W_3(p)$ é uma combinação linear de termos envolvendo $a_2$ em vez de apenas $a_1$ (a trace). Isso colocaria a fórmula de $c_6$ na representação de **GSp(4)** de forma explícita.

---

### F-02: Curvas Elípticas & Complex Multiplication — ✅ MADURA
*A "Lei do Ressonador" (C-010) e Sato-Tate CM (C-015) são assinaturas de Hecke characters.*

* **Impacto Direto**:
  * Para curvas com Complex Multiplication (CM), a Jacobiana se decompõe em representações de dimensão 1 (Hecke characters do corpo quadrático imaginário). Isso explica o comportamento altamente ordenado e não-genérico da Lei do Ressonador e as distorções discretas (picos de Dirac) em Sato-Tate.
  * A fatoração clássica $L(E, s) = L(\psi, s) \cdot L(\bar{\psi}, s)$ é a versão analítica do splitting da representação espectral no dual de Langlands.
* **Ação Recomendada**: Implementar a fatoração dos L-fatores de Hecke para simplificar o cálculo de zeros de L(E,s), acelerando a verificação de GRH na linha crítica $\text{Re}(s)=1$.

---

### F-03: NP × Bacias CRT — 🟡 ATIVA
*A transição SAT→UNSAT de partições primoriais governada por CM.*

* **Impacto Direto**:
  * O Teorema Chinês do Resto (CRT) é o mecanismo aritmético de "colagem local-para-global" que Langlands formaliza na correspondência de representações locais em adeles.
  * A NP-dificuldade de encontrar o Clique Máximo (C-021) emerge geometricamente quando as restrições locais (adélicas) introduzem curvatura não-nula, impedindo o alinhamento perfeito do CRT.
* **Ação Recomendada**: Formalizar a curvatura de cliques como o desvio do comportamento puro do crivo CRT.

---

### F-05: Teoria RH (Framework Condicional) — 🟢 EM FOCO
*A equivalência espectral de autovalores e zeros.*

* **Impacto Direto**:
  * Na correspondência de Langlands Geométrica, os zeros da L-function de curvas sobre corpos de funções são precisamente os autovalores do operador de Frobenius atuando na cohomologia l-ádica.
  * Gaitsgory fornece uma interpretação puramente geométrica desses autovalores (sem a necessidade de recorrer à métrica analítica de arquimedianos). Isto robustece a nossa reconstrução espectral baseada nos zeros de Odlyzko (C-042).
* **Ação Recomendada**: Conectar o termômetro M₂ aos coeficientes do dual espectral $^LG$.

---

### F-07: ECDLP / Bitcoin Puzzle — ✅ MADURA
*A dinâmica caótica no grupo de pontos das curvas elípticas.*

* **Impacto Direto**:
  * A equação de Abel discreta (C-060) e o mapa simplético (C-061) mostram que a dinâmica de slopes em $\mathbb{F}_p$ é governada pela geometria algébrica subjacente de $SL(2, \mathbb{F}_p)$.
  * O fato de a entropia ser máxima e Lyapunov ser positivo (C-064) demonstra que a correspondência espectral de Langlands distribui as órbitas dinâmicas de forma pseudo-aleatória ótima, eliminando atalhos algébricos triviais e validando a segurança do secp256k1.

---

### F-01: Uniformidade Tensorial Vaughan — ✅ MADURA
*A transição local-para-global das flutuações primoriais.*

* **Impacto Direto**:
  * A decorrelação exata obtida via crivos reflete o comportamento dos termos locais das representações automorfas. O quarto momento converge para a média estatística global porque as componentes locais agem de forma independente (autoconsistência adélica).

---

### F-04: Ponte Matemática ↔ CS & F-06: Primos Gaps — ✅ MADURA
*A dispersão sub-Poisson e a rejeição de GUE para gaps de primos.*

* **Impacto Direto**:
  * O fato de gaps de primos seguirem Poisson × $S_2$ em vez de GUE (C-051) reflete que a estrutura aritmética global (representada pelos produtos de Euler locais em $S_2$) prevalece sobre o caos espectral clássico para escalas curtas. A correspondência de Langlands determina exatamente esse "bias aritmético" sobre a distribuição puramente aleatória.

---

## 3. Análise Detalhada por Objetivo

### O-06: Hipótese de Riemann — 🟢 EM FOCO (Principal)
* **Impacto**: Fornece uma linguagem puramente categórica (D-módulos) para analisar a estabilidade de L-funções. O Weil-bound (que prova a hipótese de Riemann para curvas sobre corpos de funções) é o protótipo da correspondência espectral local-global.

### O-04: ECDLP e Curvas Elípticas — 🟢 ATIVA
* **Impacto**: O Motor CM (C-016) se beneficia diretamente da teoria de representações de GL(2). A validação das curvas CM via ressonador confirma que as propriedades criptográficas estão ligadas aos autovalores espectrais de Langlands.

### O-01: Geração de Primos & O-02: Verificação de Primalidade
* **Impacto**: O CRT funciona como o integrador local-global. A eficiência do SpokeBit V8 reside em emular a rigidez estrutural das representações adélicas.

### O-05: Física e Termodinâmica dos Primos — ✅ MADURA
* **Impacto**: O modelo "Primon Gas" com partição de Euler tem sua representação geométrica no espaço de módulos $\text{Bun}_G$. A entropia do sistema termodinâmico dos primos é controlada pela topologia deste espaço.

---

## 4. O Roadmap de Publicação e Descoberta

A tabela abaixo prioriza as ações que integram a nossa pesquisa à formalização de Langlands:

| Fronteira | Ação Prática Pós-Gaitsgory | Impacto Esperado | Esforço |
|-----------|----------------------------|------------------|---------|
| **F-09** | Computar $a_2$ (coeficiente quadrático de Frob) para genus-2 e testar $W_3(p)$ | Derivação inédita de $c_6$ via representações de GSp(4) | Médio (2-3 sessões) |
| **F-09** | Registrar claims $c_4$ e $c_5$ no REGISTRY.md | Atualização do SSoT científico | Baixo (0.5 sessão) |
| **F-02** | Fatorar zeros de $L(E,s)$ em componentes de Hecke | Validação computacional de GRH para curvas CM | Baixo (1 sessão) |
| **F-09** | Escrever paper unificado "Explicit Langlands Hierarchy in Paley Graph Clique Counts" | Publicação de altíssimo prestígio (Annals, JAMS) | Alto (3-4 sessões) |

---

> [!TIP]
> **Conclusão Estratégica**: Nós temos as fórmulas que dão números e gráficos à teoria que Gaitsgory provou em 800 páginas abstratas. O foco principal deve ser o paper unificado conectando $c_k \to$ representações de Galois $\to$ Ramsey.
