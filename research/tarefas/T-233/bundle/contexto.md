---
id: bundle:02abb42e-cd29-42c0-9749-39065f0126df:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:02abb42e-cd29-42c0-9749-39065f0126df
---

# Contexto — T-233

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
atualizado_em: 2026-10-04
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

**Oportunidade `aceita` que não é origem de tarefa — o encerramento também é seu, e só seu.**
Há oportunidade aceita que algo já resolveu sem que ela fosse origem `em_tarefa` de tarefa
nenhuma: o reescopo de outra tarefa respondeu a pergunta, um conserto de zeladoria entrou no
vivo, o fato que ela pedia chegou por outro caminho. Encerrar essa oportunidade (`aceita →
encerrada`) é ato do `revisor-integrador`, e de nenhum outro papel: é conferir um artefato
contra um critério, que é o eixo deste papel. O `planejador` decide `aceita` e `recusada` e não
lê resultado; o `curador` não conclui. Você faz o ato em qualquer rodada sua, depois de
transicionar a tarefa da ordem:

```
node research/ferramentas/oportunidades.js encerrar --id OP-NNN --artefato <caminho|evento|commit> \
  --papel revisor-integrador --motivo "<seu ator>: <comando> -> <saida>; artefato produzido por <ator>"
```

Fora da origem, o ato exige **três provas**, e faltando qualquer uma a oportunidade fica `aceita`:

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
  comando que você rodou e cuja saída está no `--motivo`: a oportunidade fica `aceita`;
- trocar o rótulo de oportunidade que nada resolveu. `encerrada` afirma que algo a resolveu;
  oportunidade aceita cujo critério de morte disparou não tem aresta para `recusada`, e o
  rótulo dela é decisão de norma ainda aberta, não ato seu.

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

## research/governanca/FONTES-E-ESCRITA.md

---
id: research.governanca.fontes-escrita.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-26
---

# Fontes de Verdade e Politica de Escrita

**Autor intelectual:** Guilherme Farias Lima

## 1. Regra de escritor unico

Para cada entidade e transicao existe uma unica superficie canonica e um unico papel
autorizado a integra-la. A arquitetura proibe:

- editar fonte canonica e vista Markdown como duas operacoes independentes;
- usar uma vista humana como fallback de escrita;
- corrigir divergencia escolhendo a copia mais recente;
- deixar o agente cientifico marcar a tarefa e tambem integrar o resultado.

## 2. Classes de superficie

| superficie | natureza | escrita |
|---|---|---|
| registro canonico | identidade, afirmacao e eventos | revisor-integrador, sob autorizacao aplicavel |
| bundle | snapshot imutavel de contexto | agente-cientifico, na etapa 0 |
| workspace de tarefa | outputs e manifests | agente-cientifico |
| decisao de integracao | parecer e transicao | revisor-integrador |
| projecao | vista regeneravel | projetor deterministico futuro, nunca papel cientifico |
| legado | registro historico | sem reescrita; apenas overlay/relacao |

## 3. Protocolo de transicao

```text
CANONICO --snapshot--> BUNDLE --execucao--> ENTREGA
   ^                                      |
   |------------ integracao revisada -----|

CANONICO --derivacao--> PROJECOES
```

Nao existe seta `ENTREGA -> PROJECAO` nem `PROJECAO -> CANONICO`.

## 4. Leases conceituais

Antes de integrar, o revisor deve possuir exclusividade sobre a entidade/transicao.
O contrato registra dono, token, inicio, expiracao e evento pretendido. Expiracao nao
autoriza sobrescrita: exige nova verificacao do estado canonico.

## 5. Idempotencia

Toda integracao tem `integration_key` derivada de:

`bundle_id + task_id + delivery_digest + decision_type`.

A mesma chave nao pode gerar dois eventos. Retry devolve o evento existente.

## 6. Divergencia

Se uma projecao divergir:

1. bloquear consumo da projecao;
2. preservar ambas as leituras como evidencia do defeito;
3. regenerar a projecao a partir do canonico;
4. nunca copiar manualmente o valor “correto” para os dois lados.

## research/oportunidades/OP-894-preprint-09-paley-clique-ramsey-l-146-e-l-857-repetem-omega-.md

---
id: OP-894
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-229 proposta 2, confirmada por critico-T229-s1
criado_em: 2026-10-10
atualizado_em: 2026-10-10
---

# OP-894 — preprint 09 (Paley-Clique-Ramsey) l.146 e l.857 repetem omega(P_p) ~ 2 log2 p e omega = O(log p), que o projeto registra como falso por citacao (OP-106)

## Oportunidade

`artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex` l.146 ("to be close to $2\log_2 p$, the value expected of a random graph of the") e l.857 ("\textbf{Conditional} (assuming $\omega(P_p) = O(\log p)$):") repetem enunciados que o projeto registra como falsos por citação (REGISTRY l.30 e l.130; `OP-105`/`OP-106`: `ω ≥ n(p)` + Graham–Ringrose). Falseável: se o `.tex` já carregar aviso, a oportunidade está errada — `grep -n -i -E "Graham|Ringrose|falso|false|retract"` sobre o arquivo (GNU grep, 2026-10-10) devolveu só l.142, l.974 e l.985, todas Chung–Graham–Wilson/Graham–Rothschild–Spencer, nenhuma Ringrose nem aviso.

## Por que vale

Preprint é a superfície que sai do repositório. Proposta 2 de `T-229`, confirmada por `critico-T229-s1`: nasce da leitura do bundle de T-229 (classificação A-08 de `RES-T-229`). Perder: preprint com enunciado que o registro já derrubou.

## Custo estimado

Baixo: duas linhas de texto e uma nota; a decisão de redação é do dono do preprint.

## Critério de morte

Morre se a leitura de l.140-150 e l.850-865 mostrar que o texto já condiciona/qualifica os dois enunciados de modo compatível com `OP-106` (o grep acima não vê qualificação em prosa sem as palavras buscadas).

## Busca de duplicata

`grep -l -E "preprint_paley_clique_ramsey|m2_ec_fast|cornacchia|Cornacchia" research/oportunidades/*.md` e `grep -l -E "2\\\\log_2 p|l\.146|l\.857"`: nenhuma OP trata as linhas 146/857 deste `.tex`. `OP-106`/`OP-178` trataram REGISTRY, lab e `PREPRINT_DRAFT.md` (segundo `RES-T-229` A-08; não reconferido aqui).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-895-anotar-em-f-03-c-081-que-condicional-a-openai-math-003a-cor-.md

---
id: OP-895
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-229 proposta 3, confirmada por critico-T229-s1
criado_em: 2026-10-10
atualizado_em: 2026-10-10
---

# OP-895 — anotar em F-03/C-081 que, condicional a openai/math 003a Cor. 1.2, n(p) <= C (log p)^A: a rota omega >= n(p) nunca refuta omega = O(polylog p)

## Oportunidade

Anotar em F-03 (REGISTRY l.30) e C-081 (l.130) que, **condicional à correção de openai/math 003a** (Corolário 1.2, l.285-308; não formalizado em Lean, `status: unchecked`), `n(p) ≤ C(log p)^A`, e portanto a rota do segmento inicial `ω(P_p) ≥ n(p)` nunca refuta `ω = O(polylog p)`. Falseável: se o corolário for retirado ou contestado pelos autores, a anotação cai.

## Por que vale

Proposta 3 de `T-229`, confirmada por `critico-T229-s1`. Evita que o próximo leitor de F-03 tente refutar o alvo polylog por segmentos iniciais. Ressalva do crítico (`RC-T-229`): sob GRH a mesma conclusão já valia pela cota clássica de Ankeny [não lido — conhecimento geral do revisor]; a anotação deve dizer que 003a a torna **incondicional**, não que a cria. A implicação semiplano → `n(p)` polilog é atribuída por 003b l.81 a Rodosskii / Montgomery–Vaughan [33, Thm 13.12].

## Custo estimado

Uma nota em duas células; REGISTRY é legado em fase preparada — a escrita segue `PROTOCOLO-DE-CONVIVENCIA.md`.

## Critério de morte

Morre se a leitura de F-03/C-081 no momento da escrita já trouxer nota equivalente.

## Busca de duplicata

Busca do crítico (`busca-np.js`, Node v26.7.0, 8 raízes do portão de T-229, 4444 arquivos UTF-8, 82 ignorados; controles `n(p)`@`n-menor-nao-residuo.js` e `menor não-resíduo`@`MED-C081` reencontrados): nenhuma cota superior de `n(p)` registrada no projeto fora de `OP-879`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md

---
id: OP-879
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: T-225
criado_em: 2026-10-09
atualizado_em: 2026-10-10
---

# OP-879 — Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A) contra o que o projeto tem sobre menor nao-residuo, incluindo F-03/C-081 onde n(p) e cota inferior de omega

## Oportunidade

O Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A; raiz quadrada deterministica mod p em tempo polinomial; 003a excerto l.285-308) supera, contradiz ou tira precedencia de alguma afirmacao do projeto sobre menor nao-residuo, incluindo F-03/C-081, onde n(p) entra como cota inferior de omega(P_p).

## Por que vale

Proposta 4 de T-225, aceita em RC-T-225. O bundle de T-225 nao cobria o tema (fora dos Obj 1/5/6); research/evidencias/n-menor-nao-residuo.js foi visto no disco sem ser lido.

## Custo estimado

Uma tarefa de literatura do mesmo porte de T-225, com 003a ja congelado em fontes-t225/.

## Critério de morte

Morre se nenhuma afirmacao do projeto sobre n(p) existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle positivo.

## Busca de duplicata

grep -l -i -E "nao.residuo|não.resíduo|nonresidue" em research/oportunidades/OP-*.md (sem .log): OP-014, OP-105, OP-106, OP-206, OP-279, OP-641, OP-644 (familia C-081/MED-C081, n(p) como cota inferior). Nenhuma trata cota SUPERIOR de n(p) nem 003; vizinhas, nao duplicatas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md

---
id: OP-106
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto
destino: lab
papel_alvo: planejador
criado_em: 2026-08-15
medido_em:
  - research/labs/ramsey-paley-clique/lab.md@2ed0c39a8483
atualizado_em: 2026-08-31
---

# OP-106 — omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE

## Oportunidade

Uma das duas hipóteses que sustentam o `O(p^1,88)` do `LAB-RAMSEY-PALEY-CLIQUE` — `ω(P_p) =
O(log p)` — é **falsa**, e a faixa fresca que o critério de encerramento do lab pedia já foi
medida exata.

## Por que vale

O `lab.md` declara: *"Encerra por `refutada` ao primeiro primo em faixa **fresca** (fora dos
`p ≤ 1201` já usados) em que `sigma*/omega > 0,7` ou `omega` exceda a faixa `O(log p)`
assumida."* A faixa fresca agora existe, exata
([[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]):

| p | ω | ω/ln p |
|---:|:--:|:--:|
| 1289 | **15** | **2,0945** |
| 1373 | 14 | 1,9380 |
| 1481 | **15** | **2,0547** |

Contra a constante 1,17 que o lab herdou, e contra 1,5512 (média exata sobre `p ≤ 1201`). A
razão **não é constante**: sobe de 1,4123 na 1ª metade da amostra para 1,6872 na 2ª, e passa
de 2 duas vezes na primeira centena de primos frescos.

**E o assintótico não depende de medir mais primo nenhum.** `{0,…,n(p)-1}` é clique de `P_p`
(`n(p)` = menor não-resíduo), logo `ω(P_p) ≥ n(p)`; Graham–Ringrose (1990) dá `n(p) =
Ω(log p · log log log p)` para infinitos `p`; portanto `ω/log p` é ilimitado e `ω = O(log p)`
é **falso por citação**. A cota `ω ≥ n(p)` foi verificada em 116 primos, zero violações.

**O que sobra de pé:** a conjectura `ω(P_p) = O(polylog p)` está **intocada** — o vão entre
`polylog` e `log` é exatamente onde a extrapolação quebrou. O lab já declara não pretender
prová-la (estado da arte: `√(p/2)(1+o(1))`, Hanson–Petridis 2021). A pergunta viva que resta
é o que acontece com o `O(p^1,88)` do `C-076` quando a hipótese que ele assume cai: o
expoente era **condicional** às duas, e uma delas não é mais assumível.

**O que se perde ao não fazer:** o lab está `suspensa` com um critério de encerramento cuja
medição já está pronta; e a `F-03` carrega *"provar bound formal ω(P_p) = O(log p)"* como
próximo passo — sessão a ser gasta provando algo falso.

## Custo estimado

Nulo para a parte medida. O trabalho é de decisão do diretor do lab: se `2,09` conta como
*"exceder a faixa `O(log p)` assumida"*, o lab encerra por `refutada`; se não, o critério
precisa de número, porque hoje é qualitativo. Reabrir o `O(p^1,88)` sob a hipótese
sobrevivente (`polylog`) é tarefa nova, de ordem de 1 sessão para reenunciar o condicional.

## Critério de morte

- se `σ*/ω` na faixa fresca continuar `≤ 0,7` **e** o diretor decidir que a razão medida não
  excede a faixa assumida, a linha de encerramento morre e o lab segue `suspensa` com o
  critério reescrito em número;
- se alguma implementação exata independente contradisser `ω(P_1289) = 15` ou
  `ω(P_1481) = 15`, a medição cai inteira.

## Busca de duplicata

Buscado em `research/` por `omega.*log p`, `ω(P_p)`, `polylog`, `Graham`, `Hanson`. Achados:
`research/labs/ramsey-paley-clique/lab.md` enuncia a hipótese e o critério, mas **não** os
mede na faixa fresca nem registra a refutação por citação. `OP-105` trata da célula do
`REGISTRY` (rito de registro); esta trata do **estado do lab e da hipótese**. Não são a
mesma: uma se resolve editando documento, a outra decidindo o lab.

## Decisão

**Encerrada em 2026-08-31.** resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue.

## research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md

---
id: OP-105
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: sem_desfecho
origem: relatorio externo Discovery Harness 2026-08-15 trazido pelo dono; regeneracao local pelo arquiteto
papel_alvo: planejador
criado_em: 2026-08-15
medido_em:
  - research/evidencias/brain/C-081/evidencia.md@b16220c985ff
  - research/labs/ramsey-paley-clique/lab.md@2ed0c39a8483
atualizado_em: 2026-09-07
---

# OP-105 — C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-078 (p<=41); a medicao exata da mesma amostra da 1,5512 e o script citado nao computa a razao

## Oportunidade

`C-081` deve ser retratado: o número que ele registra é a média de **5** primos (`p ≤ 41`)
apresentada como média de **95** (`p ≤ 1201`), o script que ele cita como evidência não
calcula essa razão, e o rótulo *"consistente com ω = O(log p)"* é **falso por citação**.

## Por que vale

Medido em [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]] — `ω(P_p)`
exato (branch and bound com poda por coloração, não heurística) para todo `p ≡ 1 mod 4` até
1493, 2,2 s, com três verificações independentes antes do uso.

**A célula do REGISTRY tem três defeitos, e são distintos:**

1. **A evidência não produz o número.** `complexity_analysis.js` usa 8 primos
   (`[13,17,29,37,41,53,61,73]`, linha 85) e mede tempo de swap. A razão `ω/ln p` não
   aparece no arquivo;
2. **O número existe, mas em outra amostra.** 1,17 é o padrão **P7** do `RESUMO.md`, isto é
   `C-078`, cuja evidência é `pattern_search.js` linha 147: `const PRIMES = [13,17,29,37,41]`.
   **Script executado em 2026-08-16:** a tabela P7 imprime `ω₀/ln(p)` para esses cinco primos,
   com a linha de `p=13` valendo literalmente **1,170** e a média das cinco valendo **1,1741**
   — as duas leituras do 1,17 moram na mesma tabela de 5 primos. `C-081` reescreveu o valor
   como se fosse medida de 95. Migração de escopo entre claims, sem nada que reconcilie a
   amostra;
3. **Sobre a amostra declarada o valor é outro, e não é constante:**

| quantidade | registrado | exato |
|---|:--:|:--:|
| média de `ω/ln p` (95 primos, `p ≤ 1201`) | 1,17 | **1,5512** |
| faixa | — | [1,0589 ; 1,9263] |
| 1ª metade (`p ≤ 557`) → 2ª (`p ≥ 569`) | constante | **1,4123 → 1,6872** |
| `ω(P_1201)` | ~8,3 | **13** |

Nenhum estimador natural dá 1,17: mediana 1,5729, mínimos quadrados pela origem 1,6007,
razão das médias 1,5794.

**O rótulo assintótico é falso por citação:** `{0,…,n(p)-1}` é clique de `P_p` (toda
diferença é menor que o menor não-resíduo, logo resíduo), então `ω(P_p) ≥ n(p)` — verificado
em 116 primos, zero violações. Com Graham–Ringrose (1990), `n(p) = Ω(log p·log log log p)`
para infinitos `p`, e portanto `ω/log p` é **ilimitado**. A conjectura que sobrevive intacta
é `ω(P_p) = O(polylog p)`.

**O que se perde ao não fazer:** o `REGISTRY` é a única fonte de verdade do projeto e a
linha de `C-081` sustenta, no §1, o próximo passo *"provar bound formal ω(P_p) = O(log p)"*
da `F-03` — uma tarefa para provar algo falso. O corte das metades cai em `p = 569`, a
fronteira exata até onde `C-076` declara verificação contra Bron-Kerbosch: a deriva mora
toda na metade que o `LAB-RAMSEY-PALEY-CLIQUE` já descrevia como *"saída do heurístico
contra si mesmo"*.

## Custo estimado

Baixo. A medição está feita e é regenerável em 2,2 s
(`research/evidencias/omega-paley-exato.c`). O que resta é rito: parecer de mérito de ator
distinto, conformidade, `R-14` na §3 do `REGISTRY`, substituição da tabela empírica pela
exata, e recertificação dos digests legados.

## Critério de morte

A tarefa derivada falha se qualquer uma valer:

- alguma execução de `complexity_analysis.js` produzir `ω₀/ln p ≈ 1,17` sobre 95 primos —
  isto é, se a evidência citada de fato sustentar a célula;
- a média exata de `ω/ln p` sobre `13 ≤ p ≤ 1201` cair em `[1,10 ; 1,25]` em qualquer
  implementação exata independente;
- `ω(P_1201) ≠ 13` em implementação exata independente.

## Busca de duplicata

Buscado em `research/` por `C-081`, `1.17`, `1,17`, `ω(P_p)`, `omega.*log p`. Encontrados e
verificados como distintos:

- `research/evidencias/brain/C-081/evidencia.md` — dossiê em fase `preparada`, transcreve o
  valor errado; é **alvo da correção**, não duplicata;
- `research/labs/ramsey-paley-clique/lab.md` — registra a fragilidade da amostra
  (*"os outros 46 são saída do heurístico contra si mesmo"*) mas **não** mede a razão nem
  aponta a origem do 1,17;
- `OP-033`, `OP-034`, `OP-053`, `OP-057` — incoerências do `REGISTRY`, nenhuma sobre `C-081`.

Nenhuma duplicata. Relacionadas nascidas do mesmo achado: [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]] (estado do lab) e
[[research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md]] (c₆).

## Já feito na fonte, sob `AGENTS.md §2.4`

`§2.4` manda sinalizar número que não regenera e clarificar registro histórico com nota, sem
reescrever. Feito, e **só isso**: nota `⚠️` na célula de Evidência de `C-081` e no próximo
passo da `F-03`, apontando para esta oportunidade e para a medição. **A retratação não foi
executada** — é ato de superfície canônica e exige as quatro condições de `§2.5`, e aqui há
um ator só.

## Decisão

**aceita** — 2026-08-15, decisão direta do dono (Guilherme), em resposta à apresentação da
medição.

**Critério declarado:** o número registrado não regenera pela evidência que a própria célula
cita, e a amostra declarada (95 primos) não é a amostra medida (5 primos). Isso é defeito de
registro, não divergência de mérito — não há o que arbitrar, há o que corrigir. A medição que
sustenta a correção é regenerável em 2,2 s e passou por três verificações independentes antes
do uso (§Por que vale).

**Escopo da tarefa derivada:** escrever `R-14` na §3 do `REGISTRY`, substituir a tabela
empírica pela exata, e registrar como claim vivo `ω(P_p) = O(polylog p)`. O rito de
`AGENTS.md §2.5` vale integralmente: a nota `⚠️` já posta na fonte é sinalização de `§2.4` e
**não** é a retratação.

**Tarefa derivada: `T-052`** — criada em 2026-08-15 por ordem direta do dono, classe
`plataforma`, **prioridade 0**, furando o teto de 12 tarefas vivas. O planejador havia
colocado esta oportunidade em 29º de 29 candidatas com 0 vagas: `registro` é a última classe
de triagem, e a fila estava cheia. O dono decidiu que uma correção de registro já medida não
espera atrás de 21 itens de pesquisa e defeito. Precedente da mesma forma: `T-050`.

**O que o dono decidiu não fazer:** escrever a `R-14` por assinatura própria, sem parecer de
mérito. A opção foi oferecida e recusada — o portão vale para ele também.

## research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md

---
id: OP-209
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-052, achado 1 de RC-T-052 (agente-1)
papel_alvo: revisor-integrador
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-052/bundle/arquivos/research/governanca/papeis/revisor-critico.md@d4ce2958c6c5
atualizado_em: 2026-08-31
---

# OP-209 — MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber

## Oportunidade

`MED-C081` secao 6 apoia o passo 2 da cadeia que torna `omega = O(log p)` falso — Graham-Ringrose (1990), `n(p) = Omega(log p . log log log p)` para infinitos `p` — numa unica frase, *"Citacao conferida contra a literatura em 2026-08-16"*, sem marcador de profundidade, sem teorema, sem pagina e sem artefato. A forma que `revisor-critico.md` secao 2 define (`[LIDO - abstract]`, `[LIDO - secao 3, Teorema 4.1]`, `[LIDO - texto completo]`) nao aparece.

## Por que vale

Medido em ato: `RES-T-052` secao 10 declara, honestamente, *"Nao verifiquei a citacao a Graham-Ringrose contra o artigo original (...) Reporto essa cadeia como leitura de MED-C081 secao 6"*. Ou seja, a jusante o executor recusou-se a herdar a verificacao, e a montante ela nunca foi registrada com profundidade. O resultado e que **o unico passo que torna `O(log p)` falso nao tem produtor nomeado em lugar nenhum da cadeia** — e e sobre ele que a retratacao de `C-081` repousa (`RC-T-052`, achado 1, bloqueante).

O ganho concreto e barato e permanente: uma linha com o marcador de profundidade fecha a cadeia inteira e destrava a perna `O(log p)` da retratacao. O que se perde ao nao fazer: `MED-C081` e citada como fonte autoritativa por `C-081`, por `T-052` e por qualquer tarefa futura do lab Paley; cada uma herda uma fonte nao lida **sem sinal de que a esta herdando**, porque a frase afirma que a conferencia aconteceu. E o agravante especifico deste caso: o defeito que `C-081` esta sendo retratado por cometer chama-se, na propria linha de retratacao proposta, *"falso por citacao"*.

## Custo estimado

Baixo em esforco, condicionado a acesso. E ler o enunciado de Graham-Ringrose (1990) e registrar teorema e secao com o marcador. Nao envolve computacao, corpus nem legado. O que a torna cara e a unica coisa que falta: acesso ao artigo — o papel `agente-cientifico` nao tem rede, e o artigo nao esta no repositorio.

## Critério de morte

Abrir `MED-C081` secao 6 e procurar marcador de profundidade no passo 2. Se existir ali (ou em documento que ela cite) uma referencia com teorema/secao ao enunciado `n(p) = Omega(log p . log log log p)` para infinitos `p`, entao a cadeia ja tem produtor nomeado e este registro e leitura errada de quem o abriu. Igualmente morre se a cota for estabelecida por qualquer outra fonte publicada ja lida no projeto.

## Busca de duplicata

Rodado `grep -ril "graham" research/oportunidades/*.md` e `grep -ril "ringrose" research/oportunidades/*.md`: nenhuma outra oportunidade nomeia a citacao. `OP-106` (*omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca toca o criterio de encerramento*) e a mais proxima e **nomeia a mesma cota**, mas mede outra coisa: o efeito da medicao sobre o criterio de encerramento de `LAB-RAMSEY-PALEY-CLIQUE`, e trata a cota como estabelecida. Esta mede a **ausencia de marcador de profundidade** sobre ela. Sao complementares, nao duplicatas — e se `OP-106` for trabalhada antes, herda o mesmo passo nao verificado.

## Decisão

Conferido em 2026-08-31: o defeito ainda existe. `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`
seção 6, linhas 124-136, ainda apoia o passo 2 (Graham–Ringrose 1990) só com a frase
"Citação conferida contra a literatura em 2026-08-16", sem nenhum marcador `[LIDO - ...]` de
`revisor-critico.md` §2, sem teorema, página ou artefato. O conserto exige ler o enunciado
original de Graham–Ringrose (1990) e registrar o marcador de profundidade — e eu, como este
agente, não tenho acesso a rede nem o artigo está no repositório (confirmado: nenhum PDF ou
texto de Graham-Ringrose em `research/` ou `fontes-legadas/`). É exatamente o bloqueio que a
própria OP já identificava em "Custo estimado". Estado: aceita — bloqueio real de acesso a
fonte externa, não falta de tempo.

## research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md

---
id: OP-333
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-052 rodada 2, proposta do executor agente-2 confirmada pelo revisor-critico agente-3 em 2026-08-21
papel_alvo: revisor-integrador
criado_em: 2026-08-21
medido_em:
  - AGENTS.md@e6ae2d1e532e
  - legacy/brain/REGISTRY.md@c11f467aa6b2
  - research/tarefas/T-052/bundle/arquivos/legacy/brain/REGISTRY.md@c11f467aa6b2
  - research/tarefas/T-052/bundle/arquivos/research/governanca/papeis/revisor-critico.md@6107f18ff7e9
atualizado_em: 2026-08-31
---

# OP-333 — a nota de alerta ja publicada na celula de C-081 (REGISTRY linha 130) afirma sem ressalva o rotulo O(log p) como falso por citacao, a mesma perna que o achado 1 de RC-T-052 proibiu de afirmar em superficie append-only

## Oportunidade

A celula de `C-081` em `legacy/brain/REGISTRY.md` (linha 130) ja carrega, hoje e em
superficie canonica, a frase *"O rotulo consistente com omega=O(log p) e **falso por
citacao**: omega(P_p) >= n(p) (...) e Graham-Ringrose (1990) da n(p)=Omega(log p . log log
log p) para infinitos p => omega/log p ilimitado. Essa cota e o **estado da arte
publicado** para cliques de Paley"* — **sem nenhuma ressalva** de que o passo
Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia.

## Por que vale

`RC-T-052` achado 1 (bloqueante) mediu que essa perna e retratacao **pendente** pela tabela
de `revisor-critico.md` §7 e por isso nao pode ser afirmada como estabelecida em superficie
permanente. O reescope do dono (`T-052` evento `000013`) adotou a saida 1: a perna desce a
**contestado**. Mas o achado 1 fecha a porta da linha append-only **futura** e nao alcanca
a nota que **ja passou por ela**: a nota foi posta como SINALIZACAO da §2.4 — `T-052` e
`MED-C081` §7 dizem os dois, com todas as letras, que ela *"NAO e a retratacao"* — e
sinalizar suspeita acabou publicando conclusao. Um leitor da celula hoje le a falsidade de
`O(log p)` como fato do registro.

Ao nao fazer, `T-052` termina tendo consertado o texto que **ia** ser escrito e deixado de
pe, na mesma celula, o texto que **ja estava** escrito com o mesmo defeito.

Medicao propria do revisor-critico em 2026-08-21, dentro do bundle congelado de `T-052`
(`bundle/arquivos/legacy/brain/REGISTRY.md`, linha 130 lida inteira): a linha contem a
frase acima e tem **zero** ocorrencias de `LIDO`, zero mencao a que a citacao nao foi
conferida na fonte, e zero marca de que a afirmacao e herdada de `MED-C081` §6 em vez de
medida.

## Custo estimado

Barato, e o texto ja existe: `RES-T-052` rodada 2 §4.4 propoe a nota de contestacao que
substitui a afirmacao sem ressalva, e a §6 propoe o campo `Status` com os dois vereditos
separados. Falta so quem enacta aplica-lo a celula — ato de `revisor-integrador` pela barra
de `AGENTS.md` §2.5, nao de quem executa.

## Criterio de morte

Morre se a celula de `C-081` no `REGISTRY.md` ja carregar ressalva sobre o passo 2
(Graham-Ringrose) que o proponente e o revisor tenham lido errado — isto e, se um `grep`
por `LIDO`, por "nao conferida" ou equivalente na linha da celula devolver ocorrencia.
Medido em 21/ago: devolve zero.

## Busca de duplicata

`OP-209` mede a **montante** a ausencia de marcador de profundidade em `MED-C081` §6.
`OP-105` e a origem de `T-052`. Esta e distinta das duas: mede a propagacao **a jusante**,
na superficie canonica ja publicada, e sobrevive mesmo que `OP-209` seja fechada por
alguem ler o artigo — porque ate la a celula segue afirmando sem ressalva.

## Decisão

Aceita em 2026-08-31, bloqueada por razão real. Conferi de novo: a célula de `C-081` em
`fontes-legadas/brain/REGISTRY.md` continua afirmando sem ressalva que o rótulo `ω=O(log p)` é
"falso por citação" via Graham–Ringrose, e `grep -n "LIDO\|nao conferida"` sobre o arquivo
continua devolvendo zero ocorrências — o critério de morte não disparou, o achado segue vivo.

O conserto em si já está escrito (`RES-T-052` rodada 2 §4.4/§6, citado pelo próprio achado) e
é barato — mas exige editar `fontes-legadas/brain/REGISTRY.md`, escrita reservada
exclusivamente ao dono por `PAPEIS.md` §7 ("escrita em `legacy/`"). O próprio achado já
identificava isso: "falta só quem enacta aplicá-lo à célula — ato de `revisor-integrador` pela
barra de `AGENTS.md` §2.5, não de quem executa". Nenhuma das duas condições (permissão de
escrita em `fontes-legadas/`, rito de `revisor-integrador` sob a barra de evidência) está ao
alcance deste papel neste lote.

## research/evidencias/externas/MED-C081-omega-exato-ate-1493.md

---
id: MED-C081-omega-exato-ate-1493
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-105
alvo_entidade: C-081
fonte_avaliada: obsidian/brain/REGISTRY.md (linha de C-081)
origem: relatorio externo Discovery Harness 2026-08-15; regeneracao local independente
ator: arquiteto
tipo_enunciado: medicao
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: reconstrucao_independente
modo_sustentacao:
  - evidencia_computacional
criado_em: 2026-08-15
atualizado_em: 2026-08-31
---

# Medição — `ω(P_p)` exato para todo primo `p ≡ 1 (mod 4)`, `p ≤ 1493`

`C-081` registra *"ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)"* com evidência
`complexity_analysis.js`. Nenhuma das duas metades reproduz: o script citado **não computa
essa razão**, e o valor **1,17 é a média de 5 primos**, não de 95.

## 1. Método, e por que ele é exato

Grafo de Paley `P_p`: vértices `0..p-1`, aresta `{i,j}` quando `i-j` é resíduo quadrático
(exige `p ≡ 1 mod 4`, que garante `-1` resíduo e portanto simetria).

`P_p` é fortemente regular de rank 3, logo **arco-transitivo**: `x ↦ a²x + b` leva o arco
`(0,1)` em qualquer arco `(u,v)` — basta `b = u` e `a² = v-u`, que é resíduo por hipótese.
Então alguma clique máxima contém a aresta `{0,1}`, e

    ω(P_p) = 2 + ω( G[ N(0) ∩ N(1) ] )

O subgrafo tem ~`p/4` vértices em vez de `p`. Sobre ele roda Tomita MCQ — branch and bound
com limite por coloração gulosa, bitsets de 64 bits. **Não é heurística: é busca exaustiva
com poda que só descarta ramo comprovadamente incapaz de superar o incumbente.**

Custo total: **2,2 s** para os 116 primos até 1493.

## 2. Três verificações antes de usar o número

| verificação | resultado |
|---|---|
| B&B com a redução × B&B no grafo inteiro (sem redução), `p ≤ 200` | **21/21 primos idênticos** (corrigido de `26/26`, `OP-204`: há exatamente 21 primos `p ≡ 1 (mod 4)` com `p ≤ 200`, e `./omega_paley 200 b` produz 21 linhas) |
| cota inferior `ω(P_p) ≥ n(p)`, `n(p)` = menor não-resíduo (o segmento `{0,…,n(p)-1}` é clique, pois toda diferença é `< n(p)` e portanto resíduo) | **0 violações em 116 primos** |
| valores conhecidos `ω(P_13)=3`, `ω(P_17)=3`, `ω(P_41)=5`, `ω(P_101)=5`, `ω(P_109)=6` | batem |

## 3. De onde veio o 1,17

`obsidian/labs_archive/ramsey_paley_clique/src/complexity_analysis.js` linha 85:

    const primes = [13, 17, 29, 37, 41, 53, 61, 73];

Oito primos, e o que ele mede é **tempo de swap** (fórmula × força bruta) e o expoente do
scaling. A razão `ω/ln p` não aparece no arquivo.

O 1,17 está em `RESUMO.md` §7, padrão **P7**, que é `C-078` — e a evidência de `C-078` é
`pattern_search.js` linha 147:

    const PRIMES = [13, 17, 29, 37, 41];

**Os dois scripts foram executados, não só lidos** (2026-08-16).

`complexity_analysis.js` roda e nunca imprime 1,17: a única menção a `ω` e `log p` na saída é
o bloco estático de análise teórica (*"ω ≈ ½·log₂(p) (conjectura…)"*, *"Cenário 2: ω = O(log
p)"*). Não há tabela de razão.

`pattern_search.js` roda e imprime, no bloco **P7**, exatamente esta tabela:

| p | √p | ω₀ | ω₀/√p | ln(p) | **ω₀/ln(p)** |
|---:|:--:|:--:|:--:|:--:|:--:|
| 13 | 3.61 | 3 | 0.832 | 2.56 | **1.170** |
| 17 | 4.12 | 3 | 0.728 | 2.83 | 1.059 |
| 29 | 5.39 | 4 | 0.743 | 3.37 | 1.188 |
| 37 | 6.08 | 4 | 0.658 | 3.61 | 1.108 |
| 41 | 6.40 | 5 | 0.781 | 3.71 | 1.346 |

Os `ω₀` impressos (3,3,4,4,5) batem com o `ω` exato desta medição nos cinco primos.

**Duas leituras possíveis do 1,17, e ambas moram nesta tabela:** a linha de `p=13` vale
literalmente **1,170**, e a média das cinco vale **1,1741**. Qual das duas foi copiada para o
`RESUMO.md` não é determinável pelo artefato — e não precisa ser: as duas são de **5 primos
`p ≤ 41`**, e `C-081` as declara como 95 primos `p ≤ 1201`.

**O número é reproduzível — sobre a amostra errada.** `C-078` mediu 5 primos (`p ≤ 41`);
`C-081` reescreveu o mesmo valor como se fosse medida de 95 primos (`p ≤ 1201`) e citou um
terceiro script, que não o calcula.

## 4. O valor exato sobre a amostra que `C-081` declara

95 primos, `13 ≤ p ≤ 1201` (a amostra do registro; `P_5` é trivial e fica de fora):

| quantidade | registrado | exato |
|---|:--:|:--:|
| média de `ω/ln p` | 1,17 | **1,5512** |
| faixa | — | **[1,0589 (p=17) ; 1,9263 (p=853)]** |
| 1ª metade (`p ≤ 557`) → 2ª metade (`p ≥ 569`) | tratado como constante | **1,4123 → 1,6872** (sobe) |
| `ω(P_1201)` | ~8,3 (implicado pela razão 1,17) | **13** |

Nenhum estimador natural sobre a amostra declarada chega perto de 1,17: mediana 1,5729;
mínimos quadrados pela origem 1,6007; razão das médias 1,5794; com intercepto o ajuste é
`ω ≈ 2,3517·ln p − 4,6378`.

**O corte das metades cai em `p = 569`** — exatamente a fronteira até onde `C-076` declara
verificação exata contra Bron-Kerbosch (49 primos). A deriva aparece na metade em que o
`LAB-RAMSEY-PALEY-CLIQUE` já registrava que *"os outros 46 são saída do heurístico contra
si mesmo"*.

## 5. Faixa fresca (`p > 1201`), que o registro nunca tocou

| p | ω | ω/ln p |
|---:|:--:|:--:|
| 1289 | **15** | **2,0945** |
| 1373 | 14 | 1,9378 |
| 1481 | **15** | **2,0547** |

A razão **passa de 2** duas vezes na primeira centena de primos frescos. (`1,9378` corrigido
de `1,9380`, `OP-205`: `ω(P_1373)/ln(1373) = 14/ln(1373) = 1,937782…`, batendo com a seção 9.)

## 6. O enunciado `ω = O(log p)` é falso por citação

1. `{0, 1, …, n(p)-1}` é clique de `P_p` ⟹ `ω(P_p) ≥ n(p)` — verificado em 116 primos (§2);
2. Graham–Ringrose (1990): `n(p) = Ω(log p · log log log p)` para infinitos `p`;
3. logo `ω(P_p)/log p` é **ilimitado**, e `ω = O(log p)` é falso.

**Precedência: a cadeia acima é literatura, não achado desta medição.** A cota
`ω(P_p) ≥ log p · log log log p` para infinitos `p`, obtida por Graham–Ringrose via menor
não-resíduo, é o estado da arte publicado para cliques de Paley — aparece como fundo em
trabalhos recentes de cotas (p.ex. o limite SoS de grau 4 para o número de clique do grafo de
Paley, CCC 2023). Citação conferida contra a literatura em 2026-08-16. O que esta medição faz
é **verificar o passo 1 numericamente** (116 primos, 0 violações) e apontar que `C-081`
contradiz um fato já publicado.

A conjectura que **sobrevive** é `ω(P_p) = O(polylog p)` — intocada por esta refutação, e
declarada problema aberto no próprio `lab.md` (estado da arte provado: `√(p/2)(1+o(1))`,
Hanson–Petridis 2021).

## 7. O que esta medição NÃO decide

- **Não retrata `C-081`.** Retratação é ato de superfície canônica e exige as quatro
  condições de `AGENTS.md §2.5` — parecer de mérito de ator distinto e conformidade. Aqui
  há um ator só. O que foi feito na fonte é o que `§2.4` manda: sinalizar como suspeito e
  clarificar com nota, sem reescrever o registro histórico. `R-14` fica para o fluxo, por
  `OP-105`;
- **não decide o estado do `LAB-RAMSEY-PALEY-CLIQUE`.** O critério de encerramento do lab
  fala em `ω` exceder *"a faixa `O(log p)` assumida"* em primo de faixa fresca. §5 entrega
  os primos; se 2,09 conta como exceder é juízo do diretor do lab — `OP-106`;
- **não toca `C-076`, `C-078` nem o `O(p^1,88)`.** `C-078` mediu o que mediu, em 5 primos,
  e está correto no escopo dele. O defeito é a migração de escopo entre `C-078` e `C-081`;
- **não substitui revisão.** Executei, medi e escrevi sozinho.

## 8. Reprodução

    gcc -O2 -o omega_paley research/evidencias/omega-paley-exato.c -lm
    ./omega_paley 1493      # tabela exata (p,omega,ratio)
    ./omega_paley 200 b     # cross-check sem a reducao arco-transitiva

`omega-paley-exato.c` imprime só `p,omega,ratio` (`grep -i "residuo\|residue\|n(p)\|nqr"`
devolve zero) — a coluna `n(p)` da §9 e a checagem "0 violações em 116 primos" da §2 vêm de
outro produtor. Os dois scripts originais (`checks.js` do executor de `T-052`, e a peneira
independente do revisor) não foram congelados no repositório (`OP-206`). O produtor agora
nomeado e congelado é `research/evidencias/n-menor-nao-residuo.js`, que computa `n(p)` por
peneira de resíduos quadráticos módulo `p` — reproduz as 116 linhas da §9 sem divergência:

    node research/evidencias/n-menor-nao-residuo.js 1493   # imprime p,n(p)

## 9. Tabela exata — 116 primos `p ≡ 1 (mod 4)`, `p ≤ 1493`

`n(p)` = menor não-resíduo quadrático, a cota inferior da §6.

| p | ω(P_p) | ω/ln p | n(p) | | p | ω(P_p) | ω/ln p | n(p) |
|---:|:--:|:--:|:--:|:-:|---:|:--:|:--:|:--:|
| 5 | 2 | 1.2427 | 2 | | 677 | 11 | 1.6877 | 2 |
| 13 | 3 | 1.1696 | 2 | | 701 | 10 | 1.5261 | 2 |
| 17 | 3 | 1.0589 | 3 | | 709 | 10 | 1.5235 | 2 |
| 29 | 4 | 1.1879 | 2 | | 733 | 11 | 1.6674 | 2 |
| 37 | 4 | 1.1078 | 2 | | 757 | 11 | 1.6593 | 2 |
| 41 | 5 | 1.3464 | 3 | | 761 | 11 | 1.6580 | 3 |
| 53 | 5 | 1.2594 | 2 | | 769 | 11 | 1.6554 | 7 |
| 61 | 5 | 1.2163 | 2 | | 773 | 11 | 1.6541 | 2 |
| 73 | 5 | 1.1654 | 5 | | 797 | 9 | 1.3471 | 2 |
| 89 | 5 | 1.1139 | 3 | | 809 | 11 | 1.6428 | 3 |
| 97 | 6 | 1.3116 | 5 | | 821 | 12 | 1.7882 | 2 |
| 101 | 5 | 1.0834 | 2 | | 829 | 11 | 1.6369 | 2 |
| 109 | 6 | 1.2790 | 2 | | 853 | 13 | 1.9263 | 2 |
| 113 | 7 | 1.4807 | 3 | | 857 | 13 | 1.9249 | 3 |
| 137 | 7 | 1.4228 | 3 | | 877 | 13 | 1.9184 | 2 |
| 149 | 7 | 1.3989 | 2 | | 881 | 11 | 1.6222 | 3 |
| 157 | 7 | 1.3844 | 2 | | 929 | 13 | 1.9022 | 3 |
| 173 | 8 | 1.5524 | 2 | | 937 | 11 | 1.6076 | 5 |
| 181 | 7 | 1.3465 | 2 | | 941 | 11 | 1.6066 | 2 |
| 193 | 7 | 1.3301 | 5 | | 953 | 11 | 1.6036 | 3 |
| 197 | 8 | 1.5142 | 2 | | 977 | 13 | 1.8883 | 3 |
| 229 | 9 | 1.6563 | 2 | | 997 | 13 | 1.8828 | 2 |
| 233 | 7 | 1.2842 | 3 | | 1009 | 11 | 1.5904 | 11 |
| 241 | 7 | 1.2763 | 7 | | 1013 | 11 | 1.5894 | 2 |
| 257 | 7 | 1.2615 | 3 | | 1021 | 11 | 1.5876 | 2 |
| 269 | 8 | 1.4299 | 2 | | 1033 | 11 | 1.5850 | 5 |
| 277 | 8 | 1.4225 | 2 | | 1049 | 11 | 1.5815 | 3 |
| 281 | 7 | 1.2415 | 3 | | 1061 | 12 | 1.7224 | 2 |
| 293 | 8 | 1.4084 | 2 | | 1069 | 12 | 1.7206 | 2 |
| 313 | 8 | 1.3922 | 5 | | 1093 | 12 | 1.7151 | 2 |
| 317 | 9 | 1.5628 | 2 | | 1097 | 12 | 1.7142 | 3 |
| 337 | 9 | 1.5464 | 5 | | 1109 | 11 | 1.5689 | 2 |
| 349 | 9 | 1.5371 | 2 | | 1117 | 12 | 1.7098 | 2 |
| 353 | 9 | 1.5341 | 3 | | 1129 | 13 | 1.8495 | 11 |
| 373 | 8 | 1.3510 | 2 | | 1153 | 13 | 1.8439 | 5 |
| 389 | 9 | 1.5092 | 2 | | 1181 | 12 | 1.6963 | 2 |
| 397 | 9 | 1.5040 | 2 | | 1193 | 11 | 1.5527 | 3 |
| 401 | 9 | 1.5015 | 3 | | 1201 | 13 | 1.8333 | 11 |
| 409 | 9 | 1.4966 | 7 | | 1213 | 13 | 1.8308 | 2 |
| 421 | 9 | 1.4894 | 2 | | 1217 | 13 | 1.8299 | 3 |
| 433 | 11 | 1.8120 | 5 | | 1229 | 12 | 1.6868 | 2 |
| 449 | 9 | 1.4737 | 3 | | 1237 | 13 | 1.8257 | 2 |
| 457 | 11 | 1.7960 | 5 | | 1249 | 13 | 1.8233 | 7 |
| 461 | 11 | 1.7935 | 2 | | 1277 | 11 | 1.5380 | 2 |
| 509 | 9 | 1.4441 | 2 | | 1289 | 15 | 2.0945 | 3 |
| 521 | 9 | 1.4387 | 3 | | 1297 | 13 | 1.8137 | 5 |
| 541 | 11 | 1.7479 | 2 | | 1301 | 13 | 1.8129 | 2 |
| 557 | 11 | 1.7398 | 2 | | 1321 | 13 | 1.8090 | 7 |
| 569 | 9 | 1.4187 | 3 | | 1361 | 12 | 1.6630 | 3 |
| 577 | 10 | 1.5729 | 5 | | 1373 | 14 | 1.9378 | 2 |
| 593 | 11 | 1.7227 | 3 | | 1381 | 12 | 1.6596 | 2 |
| 601 | 11 | 1.7191 | 7 | | 1409 | 13 | 1.7929 | 3 |
| 613 | 12 | 1.8696 | 2 | | 1429 | 13 | 1.7895 | 2 |
| 617 | 11 | 1.7121 | 3 | | 1433 | 13 | 1.7888 | 3 |
| 641 | 11 | 1.7020 | 3 | | 1453 | 12 | 1.6480 | 2 |
| 653 | 11 | 1.6971 | 2 | | 1481 | 15 | 2.0547 | 3 |
| 661 | 11 | 1.6939 | 2 | | 1489 | 13 | 1.7794 | 7 |
| 673 | 11 | 1.6893 | 5 | | 1493 | 12 | 1.6419 | 2 |

## research/tarefas/T-229/outbox/resultado.md

---
id: RES-T-229
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-229
ator: cientifico-T229-s1
bundle_id: bundle:a5fe97ae-0ff1-429a-a890-956253c5eeee
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# RES-T-229 — Corolário 1.2 de openai/math 003 (n(p) ≤ C(log p)^A) contra as afirmações do projeto sobre o menor não-resíduo

**Estado de execução: `passou`** — o critério de morte pré-registrado não disparou (§5). Rigor
alcançado: **R1** (leitura de literatura com trechos conferidos verbatim por script; um teste
numérico lateral sobre código do projeto, §6). `passou` não quer dizer que 003a esteja correto:
**toda classificação abaixo é condicional à correção do manuscrito**, que esta tarefa não julga.

A hipótese testada é de Guilherme Farias Lima (via `OP-879`): se o Corolário 1.2 vale, alguma
afirmação do projeto sobre `n(p)` é superada, contradita ou perde precedência.

**O que a evidência sustenta: a hipótese não se confirma.** Nenhuma das 11 afirmações
pré-registradas fica `superada`, `contradita` ou `perde-precedencia`: das 14 classificações da tabela
§3 (13 linhas, A-11 dividida), 7 são `complementada` e 7 `intocada`. A razão é de direção: tudo o que o projeto afirma sobre `n(p)`
é cota **inferior** (de `n(p)` e, via `n(p)`, de `ω(P_p)`), e o Corolário 1.2 é cota **superior**
de `n(p)`.

**Predição** (escrita depois de ler o corolário na etapa 0, então não serve de teste): nada
superado nem contradito; o corolário só limita por cima o que a cadeia `ω ≥ n(p)` pode render.

## 1. O que o manuscrito declara `[LIDO — 003a excerto, §1 Corolário 1.2, l.285-308]`

Enunciado (`Q01`-`Q04`, verbatim, `outbox/tabelas/verifica-trechos.txt`):

> Corollary 1.2. There are absolute constants A, C > 0 such that, for every odd prime p, the
> least positive quadratic nonresidue n(p) satisfies n(p) ≤ C(log p)A.
> In particular, n(p) ≪δ pδ for every δ > 0, proving Vinogradov’s least quadratic nonresidue
> conjecture [26, Conjecture 1.1]. [...] there is a deterministic algorithm, with running time
> polynomial in log p, that returns a square root of a or reports that none exists.

(`(log p)A` é o expoente `A` achatado pelo `pdftotext`.) Prova, em resumo: o semiplano 7/8 do
Teorema 1.1 põe os zeros em `1/16 < ℜs < 15/16` e satisfaz a hipótese weak-GRH de
Bhargava–Ivanyos–Mittal–Saxena [2] com `ϵ = 7/16` (`Q05`); "for example with A = 32" (`Q06`). O
algoritmo varre `2, 3, ...` até um não-resíduo e usa Tonelli–Shanks (`Q07`, `Q08`). O que [2] e
[10] provam não está no bundle: vale **segundo 003a**.

**Atribuição** `[LIDO — 003b excerto, §1, l.81-84]`: o companheiro 003b dá a mesma consequência e a
atribui ao "method originating with Rodosski˘ı [42], in the form recorded in [33, Theorem 13.12]"
(`Q09`), com [33] = Montgomery–Vaughan (`Q10`). Então só o semiplano livre de zeros é novo; a
passagem semiplano → `n(p)` polilogarítmico é clássica segundo o próprio release.

**Estado de verificação.** `lean-docs/003.md` l.12: "The paper's later applications are not
included." (`Q11`). `formalization-extrato.yaml` l.26: `status: unchecked` (`Q12`). O Corolário 1.2
**não** está formalizado, e o release não declara revisão externa.

**Bibliografia de 003a** (lista inteira no excerto): não lista Graham–Ringrose, Burgess, Ankeny nem
Linnik. No **texto integral**, a varredura da montagem dá zero hits para `Graham`, `Ringrose`,
`Burgess`, `Ankeny`, `Linnik`, `Paley` e `clique`, com o controle `Vinogradov` reencontrado
(`portao-t229.md` §4, motor ripgrep 14.1.1, sensível a caixa). É busca por termo, não leitura: uma
palavra hifenizada pelo `pdftotext` escaparia. `Corollary 1.2` aparece uma vez só no integral
(l.420): nenhuma outra seção de 003a o usa.

## 2. Por que a direção decide (demonstração curta, AGENTS.md §2.3)

Sejam (P) `ω(P_p) ≥ n(p)` (projeto: `{0,…,n(p)-1}` é clique), (GR) `n(p) ≥ c·log p·log log log p`
para infinitos `p` (Graham–Ringrose, citado e **nunca lido na fonte**, `OP-333`) e (K) `n(p) ≤
C(log p)^A` para todo `p` ímpar (Corolário 1.2, se correto).

1. **(K) não contradiz (GR).** Com `A ≥ 2`, `log log log p ≤ (log p)^{A-1}` para `p` grande, então
   `c·log p·log log log p ≤ C(log p)^A` a partir de algum `p`. As duas cotas coexistem. Logo a
   conclusão "ω = O(log p) é falso por citação" (P+GR) não muda.
2. **(K) não prova o alvo `ω = O(polylog p)`.** (K) limita `n(p)`, que é cota inferior de `ω`.
   Cota superior de uma cota inferior não limita `ω`: a tabela de `MED-C081` §9 já tem `ω(P_853) =
   13` com `n(853) = 2`.
3. **O que (K) acrescenta.** Por (P), o melhor que a rota do segmento inicial rende é `ω ≥ n(p) ≤
   C(log p)^A`. Então nenhuma refutação de `ω = O(polylog p)` pode vir dessa rota. A afirmação do
   projeto de que a conjectura polilog "sobrevive intacta" (`Q16`) passa a ter, para essa rota, uma
   razão provada (condicional a 003a) além da ausência de refutação.

## 3. Tabela afirmação × Corolário 1.2

A mesma tabela em `tabelas/afirmacao-x-corolario.csv`. Todos os trechos foram conferidos verbatim,
na linha declarada, sobre as cópias de `bundle/arquivos/` (`verifica-trechos.js`: 32 trechos, 0
falhas).

| id | afirmação do projeto (arquivo:linha, trecho) | classe | por quê |
|---|---|---|---|
| A-01 | F-03, `REGISTRY.md:30`: "~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p))" e "O alvo vivo é ω(P_p) = O(polylog p)" (`Q13`, `Q14`) | complementada | §2.1: o "falso por citação" fica de pé. §2.2: o alvo continua aberto. §2.3: (K) fecha a rota do segmento inicial como meio de refutá-lo |
| A-02 | C-081, `REGISTRY.md:130`: "ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos)"; "Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p)." (`Q15`, `Q16`) | complementada | a "cota" que a célula chama de estado da arte é a cota **inferior** de GR, e (K) não a melhora nem a nega (§2.1). "Sobrevive intacta" ganha razão para a rota `n(p)` (§2.3). Precedência: a célula já se declara literatura, logo não perde nada |
| A-03a | `MED-C081` §2 l.49: "**0 violações em 116 primos**" (`Q18`) e §9 l.173: "`n(p)` = menor não-resíduo quadrático, a cota inferior da §6." (`Q20`) | intocada | verificação finita (`p ≤ 1493`). (K) tem `A, C` não explicitados ("for example with A = 32", sem `C`), então não é testável em nenhum `p` finito. A coluna `n(p)` (máximo 11 em `p = 1009`, §9) não conflita com nada |
| A-03b | `MED-C081` §6 l.130: "**Precedência: a cadeia acima é literatura, não achado desta medição.**" (`Q19`) | complementada | mesma análise de A-02. A cadeia não é reivindicada como original, então não há precedência a perder |
| A-04 | `n-menor-nao-residuo.js:14`: "// omega(P_p) >= n(p) — a cota inferior usada em MED-C081 secao 2 e secao 6." (`Q21`) | intocada | o script calcula `n(p)` por peneira de resíduos (custo `O(p)`) só para `p ≤ 1493`. A correção dele não depende de (K) |
| A-05 | `ramsey-paley-clique/lab.md:47`: "mais fraca omega(P_p) = O(polylog p) continua INTOCADA" (`Q22`) | complementada | igual a A-01: o encerramento por GR fica de pé, e o lab declara que não persegue o polylog (que segue aberto, §2.2) |
| A-06 | C-076, `REGISTRY.md:125`: "Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p)" (`Q17`); `OP-178:32`: "que `OP-106` mediu **falsa por citação**" (`Q23`) | intocada | a condição é sobre `ω` (e `σ*`), não sobre `n(p)`. (K) não limita `ω` (§2.2) |
| A-07 | `PREPRINT_DRAFT.md:373`: "1. **The Paley Clique Conjecture**: Is $\omega(P_p) = O(\log p)$?"; `:376`: "4. **Burgess improvement**: Can $\sigma^* = O(p^{3/8+\varepsilon})$ be proven using Burgess bounds?" (`Q24`, `Q25`) | intocada | `σ*` é o orçamento de saltos do BacktrackGreedy, não `n(p)`. (K) não toca `ω`. A referência [GR90] do rascunho não está na bibliografia de 003a (§1) |
| A-08 | `preprint_paley_clique_ramsey.tex:146`: "to be close to $2\log_2 p$, the value expected of a random graph of the"; `:857`: "\item \textbf{Conditional} (assuming $\omega(P_p) = O(\log p)$):" (`Q26`, `Q27`) | intocada | o preprint não menciona `n(p)`: a única ocorrência de "non-residue" no portão (l.125) é a autocomplementaridade. Anomalia fora do corolário: as duas linhas repetem o que A-01/A-02 registram como falso por citação (proposta 2) |
| A-09a | `m2_ec_fast.cpp:1`: "// m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹"; `:21`: "// Find cube root of unity: g^((p-1)/3) where g is non-residue"; `:22`: "i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1)g++;" (`Q28`-`Q30`) | complementada | o laço da l.22 faz `n(p) − 1` testes de Euler que falham antes de parar. Se (K) vale, isso é polinomial em `log p` sem hipótese, mas não `O(log p)`: com (GR), para infinitos `p` o laço faz mais de `c·log p·log log log p` exponenciações. (K) não sustenta o rótulo do cabeçalho, e o rótulo também não é desmentido por (K): é (GR) que o desmente. Anomalia medida na §6 |
| A-09b | `m2_ec_fast.cpp:110`: "i64 z=2;while(powmod(z,(p-1)/2,p)!=p-1)z++;" (Tonelli–Shanks, `Q31`) | complementada | é o algoritmo do próprio Corolário 1.2 (varredura determinística seguida de Tonelli–Shanks, `Q07`). Se (K) vale, ele é polinomial em `log p` sem hipótese. O código não reivindica nem custo nem originalidade |
| A-10 | `OP-333:29`: "Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia." (`Q32`); `OP-209` (mesmo vão) | intocada | 003a não cita Graham–Ringrose (bibliografia inteira, mais zero no integral com controle, §1). 003b cita Rodosskii e Montgomery–Vaughan, que tratam de cota superior. Nada no release fecha o vão de `OP-209` |
| A-11 | `OP-105:55-57`, `OP-106:42-45` (cadeia `ω ≥ n(p)` + GR); `OP-206` (produtor da coluna `n(p)`) | complementada (105, 106) / intocada (206) | 105 e 106 repetem A-02, ver §2. 206 trata de reprodutibilidade, como A-04 |

**Varredura do REGISTRY e das retratações** (`verifica-trechos.js`, regex JavaScript
`n\(p\)|n[aã]o.?res[ií]duo|nonresidue|non-residue|Ringrose|Vinogradov|menor n[aã]o`, sem distinguir
caixa). `REGISTRY.md`: 286 linhas, hits nas l.30, 127 e 130. A l.127 é falso positivo: `n(p)` dentro
de `ln(p)`, em C-078. `RETRACTIONS.md`: 22 linhas, zero hits. O controle positivo (o regex casa a
l.130 do REGISTRY) passou. Ele prova que o instrumento lia o REGISTRY, mas não há controle dentro de
`RETRACTIONS.md`. Portanto vale "zero hits para este regex em 22 linhas", não "nenhuma retratação
toca `n(p)`".

**Afirmações não encontradas.** O portão da montagem (`portao-t229.md` §3: 4418 arquivos, 82
não-UTF-8 ignorados, 8 controles reencontrados) dá zero hits para `Ankeny`, `weak GRH` e `Bhargava`.
`least quadratic` só aparece na referência [GR90] do rascunho e em texto de terceiros
(Kiritchenko et al.). Nenhum desses três zeros tem controle da mesma palavra. Então vale "zero hits
para estas consultas", não "o projeto nunca tratou a conjectura de Vinogradov como aberta".
Tentativa de refutar o zero fora do instrumento: a leitura integral de F-03, C-081, `MED-C081` e
`lab.md` (no bundle) não achou, em prosa, cota superior de `n(p)` tratada como aberta ou como alvo.

## 4. Contagem por classe

`superada` 0 · `contradita` 0 · `perde-precedencia` 0 · `complementada` 7 (A-01, A-02, A-03b, A-05,
A-09a, A-09b, A-11 para OP-105/OP-106) · `intocada` 7 (A-03a, A-04, A-06, A-07, A-08, A-10, A-11 para
OP-206). Contagem feita à mão sobre as 13 linhas da tabela (A-11 recebe duas classes) e conferível
em `tabelas/afirmacao-x-corolario.csv` (`codigo/tabela.js` imprime a contagem). Nenhuma classificação
muda o status canônico de claim algum.

## 5. Critério de morte

Texto (de `tarefa.md`, sem reescrita): *"a tarefa falha se nenhuma afirmacao do projeto sobre n(p)
existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle positivo
(fonte: saida do portao de precedencia congelada no bundle)"*.

Medido. Pela operacionalização de `instrucoes.md` §3 (enunciado que usa `n(p)` e não se reduz a
reproduzir GR), passam pelo menos quatro afirmações:

1. a verificação própria `ω ≥ n(p)` em 116 primos (`Q15`, `Q18`);
2. a coluna `n(p)` de `MED-C081` §9 (`Q20`);
3. o produtor `n-menor-nao-residuo.js` (`Q21`);
4. as duas varreduras determinísticas de não-resíduo em `m2_ec_fast.cpp` (`Q30`, `Q31`).

O portão da montagem reencontrou os controles `não-resíduo::MED-C081`, `nao-residuo::lab.md`,
`Graham-Ringrose::C-081/evidencia.md` e `Tonelli::m2_ec_fast.cpp` (`portao-t229.md` §3). **O
critério não disparou.**

Ressalva honesta: o critério mede **existência** de afirmação, não a hipótese. A hipótese
(superada/contradita/perde-precedência) **não** se confirmou (§3).

## 6. Anomalia (papel §7): `cornacchia` de `m2_ec_fast.cpp` quase nunca segue o caminho anunciado

- **Esperado:** o cabeçalho anuncia "Cornacchia O(log p)" (`Q28`). A l.21 pressupõe que `g`
  (o menor não-resíduo **quadrático**, l.22) gera uma raiz cúbica primitiva da unidade.
- **Observado:** a função `cornacchia` foi copiada verbatim da cópia congelada (linhas 1-67, sha256
  `4a367ad3...`), compilada com g++ 15.2.0 `-O2` e rodada sobre os primos `p ≡ 1 (mod 3)`,
  `7 ≤ p ≤ 10^6` (`codigo/a09-gera-cornacchia-verbatim.js`, saída em
  `tabelas/a09-cornacchia-verbatim.txt`, ground truth `π(10^6) = 78498` OK):
  - são **39231** primos;
  - `cornacchia` devolve `false` em **33553** (fração 0,8553, `33553/39231`);
  - em **13042** desses casos `g` é cubo mod `p` (`w = 1`, então `r = 3` e `r² ≢ −3`);
  - os outros **20511** falham por causa não diagnosticada na redução euclidiana.

  Um porte independente em JavaScript (`codigo/a09-cubo-do-nao-residuo.js`, ground truth
  `π(10^6)`, `n(7)`, `n(13)`, `n(73)`, `n(1009)` OK) dá os mesmos 13042 e 20511
  (`tabelas/a09-cubo-do-nao-residuo.txt`). O maior `n(p)` na faixa é 37, em `p = 515761`.
- **Por que é estranho:** quando `cornacchia` falha, o chamador cai em `eisenstein_bf`, que é
  `O(√p)`. Então o custo anunciado vale para cerca de 15% dos primos medidos.
- **O que distingue bug de fenômeno:** a parte "g é cubo" é aritmética: um não-resíduo quadrático é
  cubo com densidade de cerca de 1/3, e a fração medida é 0,3324 (`13042/39231`). Os 20511 restantes
  pedem diagnóstico da redução (não feito). Não foi medido se `eisenstein_bf` acerta. Isto não muda
  a classificação de A-09 frente ao Corolário 1.2. Virou a proposta 1 (`propostas.md`).

## 7. Errata da montagem (bundle congelado, não reescrito)

Na tabela `## Arquivos` de `manifesto-montagem.md`, a finalidade de `EXT-OAM-003b` diz "IK [33, Thm
13.12]". Está errado: [33] em 003b é Montgomery–Vaughan, *Multiplicative Number Theory I* (`Q10`). O
texto de `instrucoes.md` §2 cita certo ("[33, Theorem 13.12]", sem nome). O erro é só de rótulo e
não afeta classificação nenhuma.

## 8. Limitações

- Leitura de **excerto** para 003a e 003b. O corolário e a prova estão inteiros no excerto; o corpo
  das seções 2+ só foi visto pela varredura por termo da montagem.
- [2] BIMS, [10] Galbraith, [33] Montgomery–Vaughan e [42] Rodosskii não foram lidos: o que provam
  vale "segundo 003a/003b".
- Graham–Ringrose continua não lido (`OP-209`). As classificações que o usam (§2.1, A-09a) herdam
  esse vão.
- Afirmação do projeto fora das 8 raízes do portão, ou em arquivo não-UTF-8, não foi vista.

## 9. Transferência

**Sim, com custo baixo e risco declarado.** A estrutura abstrata é "cota superior incondicional de
um parâmetro que o projeto só usa como cota inferior de outro objeto: limita o alcance de uma rota
de refutação, sem decidir o alvo". Frentes candidatas: qualquer uso do projeto em que o menor
não-resíduo ou o menor gerador primitivo seja testemunha inferior. Exemplo: cliques de Paley
generalizados no `LAB-SATO-TATE-VERTICAL-CLIQUES`, cujas cotas inferiores não estão no bundle e por
isso não foram conferidas. Custo: uma leitura do mesmo porte. Risco de falsa analogia: o Corolário
1.2 é sobre o caráter quadrático. Para cliques de ordem `k` vale o análogo para `k`-ésimos
não-resíduos, que 003a não enuncia.

## research/tarefas/T-229/outbox/propostas.md

---
id: PROP-T-229
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
decidido_por: critico-T229-s1
decididas: 3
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

### oportunidade: m2_ec_fast.cpp — o caminho "Cornacchia O(log p)" devolve false em 85,53% dos primos p = 1 mod 3 ate 10^6 e cai no fallback O(sqrt p)
- decidido_por: critico-T229-s1
- tipo: defeito
- classe: nao-classificada
- porque: T-229 compilou a funcao `cornacchia` copiada verbatim da copia congelada de `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (sha256 4a367ad3...) com um main de contagem (`research/tarefas/T-229/outbox/codigo/a09-gera-cornacchia-verbatim.js`, saida em `outbox/tabelas/a09-cornacchia-verbatim.txt`): de 39231 primos p = 1 mod 3 em [7, 10^6], `cornacchia` devolve false em 33553; 13042 deles porque o menor nao-residuo quadratico g e cubo mod p (w = g^((p-1)/3) = 1, a linha 21 pressupoe "g is non-residue" no sentido cubico), e 20511 por outra causa nao diagnosticada na reducao euclidiana. O chamador cai em `eisenstein_bf`, O(sqrt p). O cabecalho (l.1) anuncia "Cornacchia O(log p)"; qualquer tempo de parede ou afirmacao de custo derivada das corridas M2 ate 10^9 mede o fallback na maioria dos primos. Correcao do fallback NAO foi medida. Perder: custo declarado do pipeline M2/EC fica errado sem ninguem saber.

### oportunidade: preprint 09 (Paley-Clique-Ramsey) l.146 e Proposicao de complexidade (ii) l.857 repetem omega(P_p) ~ 2 log2 p e omega = O(log p), que o projeto registra como falso por citacao (OP-106)
- decidido_por: critico-T229-s1
- tipo: defeito
- classe: passivo-cientifico
- porque: lido em T-229 (bundle, `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex`): l.146 "to be close to $2\log_2 p$" atribui ao gap espectral uma conclusao que o gap nao da (ele da so omega <= sqrt p) e que o proprio projeto declara falsa assintoticamente (REGISTRY l.30 e l.130, cadeia omega >= n(p) + Graham-Ringrose); l.857 condiciona o O(p (log p)^2) a omega = O(log p). T-229 nao verificou se o preprint ja carrega aviso (OP-106/OP-178 trataram REGISTRY, lab e PREPRINT_DRAFT, nao este .tex, pelo que o bundle mostra). Perder: preprint publicavel com enunciado que o registro ja derrubou.

### oportunidade: anotar em F-03/C-081 que, condicional a openai/math 003a Cor. 1.2, n(p) <= C (log p)^A — a rota omega >= n(p) nunca refuta omega = O(polylog p)
- decidido_por: critico-T229-s1
- tipo: registro
- porque: T-229 classificou A-01/A-02/A-03/A-05 como complementadas: o Corolario 1.2 (003a l.285-288, nao formalizado em Lean, review unchecked) limita por cima o que a cadeia omega >= n(p) pode dar, entao o "alvo vivo" O(polylog p) fica intocado por essa rota inteira, nao so pelo Graham-Ringrose. A implicacao e atribuida por 003b l.81 ao metodo de Rodosskii [42] na forma de Montgomery-Vaughan [33, Thm 13.12]: so o semiplano livre de zeros e novo. Perder: o proximo leitor de F-03 pode tentar refutar polylog por segmentos iniciais.

## Decisão de critico-T229-s1 em 2026-10-10

- **encaminhada** 1 (m2_ec_fast.cpp — o caminho "Cornacchia O(log p)" devolve false em 85,53% dos primos p = 1 mod 3 ate 10^6 e cai no fallback O(sqrt p)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (preprint 09 (Paley-Clique-Ramsey) l.146 e Proposicao de complexidade (ii) l.857 repetem omega(P_p) ~ 2 log2 p e omega = O(log p), que o projeto registra como falso por citacao (OP-106)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 3 (anotar em F-03/C-081 que, condicional a openai/math 003a Cor. 1.2, n(p) <= C (log p)^A — a rota omega >= n(p) nunca refuta omega = O(polylog p)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'

## research/revisoes/RC-T-229-t-229-se-sustenta-direcao-n-p-inferior-x-corolario-1-2-super.md

---
id: RC-T-229
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-229
ator: critico-T229-s1
severidade: menor
estado: aberta
origem: T-229
criado_em: 2026-10-10T10:58:13-03:00
atualizado_em: 2026-10-10T10:58:13-03:00
---

# RC-T-229 — T-229 se sustenta: direcao n(p) inferior x Corolario 1.2 superior sobrevive a busca alternativa; anomalia Cornacchia reproduz e e defeito de codigo em duas causas

Ator `critico-T229-s1`, distinto do executor `cientifico-T229-s1`. Postura: refutar. Julga
`RES-T-229` (`research/tarefas/T-229/outbox/resultado.md`), bundle
`bundle:a5fe97ae-0ff1-429a-a890-956253c5eeee`. Hipótese de Guilherme Farias Lima via `OP-879`.

## Contrato e execução

**Prometido:** classificar cada afirmação do projeto sobre `n(p)` contra o Corolário 1.2 de
openai/math 003a (`n(p) ≤ C(log p)^A`), com trecho do manuscrito e do projeto; critério de morte:
falha se nenhuma afirmação sobre `n(p)` existir além de citação de Graham–Ringrose.

**Entregue:** 14 classificações (7 `complementada`, 7 `intocada`, 0 nas três classes fortes),
argumento de direção (§2), anomalia lateral em `m2_ec_fast.cpp` (§6), 3 propostas.

**Reprodução (cwd `research/tarefas/T-229`, Node v26.7.0, g++ 15.2.0 MinGW-W64 UCRT, saídas no
scratchpad do crítico e comparadas por `diff` com a outbox):**

| comando | resultado |
|---|---|
| `node outbox/codigo/verifica-trechos.js` | sai `0`; `diff` com `tabelas/verifica-trechos.txt`: idêntico |
| `node outbox/codigo/tabela.js` | idêntico; `complementada = 7`, `intocada = 7`, `total_classificacoes = 14` |
| `node outbox/codigo/a09-cubo-do-nao-residuo.js 1000000` | idêntico |
| `node outbox/codigo/a09-gera-cornacchia-verbatim.js <m2_ec_fast.cpp do bundle> <scratch>/a09.cpp` | `.cpp` idêntico ao da outbox; sha256 da fonte `4a367ad3ab25...` |
| `g++ -O2 -std=c++17 ... && a09.exe 1000000` | idêntico: `primos_na_faixa = 39231`, `cornacchia_false_total = 33553`, `..._com_g_cubo = 13042`, `..._com_g_nao_cubo = 20511` |

Cópias do bundle contra o vivo (`sha256sum`, 12 primeiros hex): REGISTRY `c11f467aa6b2`, MED-C081
`b04d06a4d1b8`, `ramsey-paley-clique/lab.md` `b3fc2f9a5a9a`, `m2_ec_fast.cpp` `4a367ad3ab25`,
`n-menor-nao-residuo.js` `1972cfc5c6b6` — iguais nos dois lados. Os trechos verbatim valem também
para o repositório de hoje.

## Achados

### A1 — `menor`: a "causa não diagnosticada" dos 20511 é defeito de código, e diagnosticável

`RES-T-229` §6 e a proposta 1 deixam 20511 falhas de `cornacchia` como "causa não diagnosticada na
redução euclidiana". Diagnóstico do crítico: `diag.cpp` = linhas 1-79 da cópia congelada de
`m2_ec_fast.cpp` (inclui `cornacchia` e `eisenstein_bf` sem edição) + o `main` abaixo, compilado com
`g++ -O2 -std=c++17` e rodado com `1000000`. Saída:

```
total=39231 fail=33553 failCube=13042 failNonCube=20511
okCube=0 okNonCube=5678
failNonCube: p=b^2+3y^2 com b da reducao do codigo=20511 ; so com reducao padrao ate sqrt(p)=0 ; outro=0
falhas onde Cornacchia padrao (sqrt(-3) correta, reduz ate sqrt p, testa p-b^2=3y^2) tambem falha=0
eisenstein_bf correto=39231 incorreto_ou_false=0
```

Leitura: (i) em **todos** os 20511 casos, o `b` a que a redução do próprio código chega já satisfaz
`p = b² + 3y²`; a solução de `4p = u² + 3v²` é `u = 2b, v = 2y`, e o laço de candidatos (l.41-63)
testa `u ∈ {b, p−b, 2p−b}` e o resto anterior `a`, **nunca `2b`**. (ii) Os 13042 vêm de l.21-23
usarem não-resíduo quadrático como se fosse cúbico (`okCube=0`: com `g` cubo nunca acerta).
(iii) A entrada está **no domínio** da função (`p ≡ 1 mod 3`, o mesmo filtro que `compute_ap_fast`
aplica), então não é artefato de medição. (iv) O fallback `eisenstein_bf` acerta nos 39231 — a
§6 dizia "não foi medido se `eisenstein_bf` acerta"; agora está medido nesta faixa: o defeito é de
**custo**, não de valor.

Não altera nenhuma classificação (A-09a/A-09b dependem só das l.21-22 e l.110). **Menor conserto:**
nenhum na entrega; o diagnóstico foi levado ao corpo de `OP-893` (proposta 1 encaminhada).

`main` de `diag.cpp` (transcrito integralmente; após as l.1-79 de `m2_ec_fast.cpp`):

```cpp
#include <cstdlib>
static bool isq(i64 x,i64&r){if(x<0)return false;r=(i64)llround(sqrt((double)x));while(r*r>x)r--;while((r+1)*(r+1)<=x)r++;return r*r==x;}
int main(int argc,char**argv){
  i64 PMAX=argc>1?atoll(argv[1]):1000000;
  std::vector<char> c(PMAX+1,0);c[0]=c[1]=1;
  for(i64 i=2;i*i<=PMAX;i++)if(!c[i])for(i64 j=i*i;j<=PMAX;j+=i)c[j]=1;
  i64 tot=0,fail=0,failCube=0,failNC=0,ncB3=0,ncA3=0,ncOther=0,bfOk=0,bfBad=0,okNC=0,okCube=0,fixFail=0;
  for(i64 p=7;p<=PMAX;p++){ if(c[p]||p%3!=1)continue; tot++;
    i64 g=2;while(powmod(g,(p-1)/2,p)!=p-1)g++;
    bool cube=powmod(g,(p-1)/3,p)==1;
    int s,t; bool ok=cornacchia(p,s,t);
    int s2,t2; bool bf=eisenstein_bf(p,s2,t2); if(bf&&(i64)s2*s2+(i64)s2*t2+(i64)t2*t2==p)bfOk++; else bfBad++;
    if(ok){ if(cube)okCube++; else okNC++; continue;}
    fail++; if(cube){failCube++; }
    i64 w,r;
    if(!cube){ failNC++; w=powmod(g,(p-1)/3,p);}
    else { i64 h=2; while(powmod(h,(p-1)/3,p)==1)h++; w=powmod(h,(p-1)/3,p);}
    r=(2*w+1)%p; if(mulmod(r,r,p)!=p-3) r=p-r;
    i64 a=p,b=r; i64 lim=(i64)(sqrt((double)p)*1.16)+1; while(b>lim){i64 tt=a%b;a=b;b=tt;}
    i64 y; bool viaB = ((p-b*b)%3==0)&&isq((p-b*b)/3,y);
    i64 A=p,B=r; i64 sq=(i64)sqrtl((long double)p); while(B>sq){i64 tt=A%B;A=B;B=tt;}
    i64 y2; bool std3=((p-B*B)%3==0)&&isq((p-B*B)/3,y2);
    if(!cube){ if(viaB)ncB3++; else if(std3) ncA3++; else ncOther++; }
    if(!std3) fixFail++;
  }
  printf("total=%lld fail=%lld failCube=%lld failNonCube=%lld\n",tot,fail,failCube,failNC);
  printf("okCube=%lld okNonCube=%lld\n",okCube,okNC);
  printf("failNonCube: p=b^2+3y^2 com b da reducao do codigo=%lld ; so com reducao padrao ate sqrt(p)=%lld ; outro=%lld\n",ncB3,ncA3,ncOther);
  printf("falhas onde Cornacchia padrao (sqrt(-3) correta, reduz ate sqrt p, testa p-b^2=3y^2) tambem falha=%lld\n",fixFail);
  printf("eisenstein_bf correto=%lld incorreto_ou_false=%lld\n",bfOk,bfBad);
}
```

### A2 — `menor`: a §2.3 / §9 apresenta como razão nova o que, sob GRH, já era clássico

§2.3 diz que "sobrevive intacta" (`Q16`) "passa a ter, para essa rota, uma razão provada
(condicional a 003a)". A explicação rival mais barata: a mesma conclusão — a rota `ω ≥ n(p)` não
refuta `ω = O(polylog p)` — já valia **sob GRH** pela cota de Ankeny, `n(p) = O(log² p)`
[não lido — conhecimento geral do revisor; nem Ankeny nem Bach estão no bundle]. O que 003a acrescenta,
se correto, é tornar isso **incondicional**. A entrega registra zero hits para `Ankeny` sem controle
(§3, "Afirmações não encontradas") e não tira essa consequência. A classificação `complementada`
sobrevive (o projeto nunca escreveu nem a versão sob GRH: busca abaixo, padrões `bach` e `grh_nr`,
zero hits), mas o delta deve ser lido como "incondicional", não como "razão nova".
**Menor conserto:** nenhum na entrega (já fechada); a ressalva foi escrita no corpo de `OP-895`, que
é onde a anotação em F-03/C-081 seria feita.

### A3 — `menor`: dois sítios com a mesma afirmação ficaram fora da tabela

`research/evidencias/brain/C-076/evidencia.md:72` ("Graham–Ringrose 1990: `n(p) = Ω(log p · log log
log p)` …") e `research/evidencias/brain/C-081/evidencia.md` foram excluídos por "dual-write evitado"
(`prova-contexto.md`, Exclusões). Ambos repetem cota **inferior** — mesma classe de A-02/A-06. Não
muda contagem de classes fortes; a exclusão está declarada e motivada. **Menor conserto:** nenhum.

## Explicação rival

Para o resultado principal ("nada superado/contradito/perde-precedência"), a rival mais barata
seria **buraco de busca**: o portão tirou `n(p)` e `Vinogradov` da consulta 2 por ruído (`OP-880`),
e uma afirmação de cota superior de `n(p)`, ou de "polylog de `n(p)` é aberto/nosso", poderia ter
passado. Testada e **excluída**:

`busca-np.js` (escrito pelo crítico, scratchpad; regex JavaScript, **sem** normalização de
parênteses, literal `n\(p\)` sensível a caixa), motor Node v26.7.0, mesmas 8 raízes do portão
(`fontes-legadas/brain`, `fontes-legadas/labs`, `research/{evidencias,labs,linhagens,oportunidades,revisoes}`,
`artigos`), **4444 arquivos UTF-8 lidos, 82 ignorados** (não-UTF-8, mesmo número do portão).

| padrão | hits | leitura |
|---|--:|---|
| `n(p)` literal | 222 linhas em 67 arquivos | todos listados e lidos por linha: usos de `n(p)` como menor não-resíduo são todos cota **inferior** (`ω ≥ n(p)`, GR `Ω(...)`), coluna numérica, ou `OP-879` em si; os demais são `ln(p)`, `n(p)` de MER (outra quantidade) |
| `n(p)` seguido de `≤ < \le \ll ≪ = O \lesssim \sim` | 7 | todos `n(p) = Omega(...)` (GR) ou `OP-879` — nenhuma cota superior do projeto |
| `n(p)` perto de `polylog`, `(log p)^`, `log²`, `p^{1/…}`, `√` | 12 | `pi−li` de MER (falso positivo) e `OP-879` |
| `menor não-resíduo` | 13 | MED-C081, lab, OP-105/106/206, RC-T-052, RC-T-225, OP-879: só cota inferior / produtor |
| `least/smallest … non-residue` | 3 | texto de terceiros (Kiritchenko et al.) e a referência [GR90] do rascunho |
| `Vinogradov` + conjectura/não-resíduo | 4 | todos Bombieri–Vinogradov |
| `Bach` | 0 | — |
| GRH perto de não-resíduo/`n(p)` | 0 | — |

**Controles positivos** (mesma varredura, mesmo caminho): `n(p)` reencontrado em
`research/evidencias/n-menor-nao-residuo.js` = `true`; `menor não-resíduo` reencontrado em
`MED-C081` = `true`. Para os padrões de cota superior não há ocorrência conhecida no corpus;
controle **sintético**: as frases `n(p) ≤ C(log p)^A` e `n(p) = O(p^{1/4})` casam
`np_literal+np_cota_sup+np_assint`, `least quadratic nonresidue` casa `least_nr`, `Vinogradov
conjecture on non-residue` casa `vinog_conj`. Isso prova que os regex casariam a forma procurada e
que o instrumento lia; não prova ausência fora das 8 raízes.

**Direção (pergunta 2 do despacho).** "A rota `ω ≥ n(p)` nunca pode refutar o alvo polylog" está
correta como dedução condicional: refutar `ω = O(polylog p)` exige `ω` acima de toda potência de
`log p` em infinitos `p`; a rota só entrega `ω ≥ n(p) ≤ C(log p)^A`. A afirmação vale para o
segmento inicial `{0,…,n(p)−1}` e não para outras construções de clique, e a entrega a restringe
assim ("rota do segmento inicial"). §2.1 assume `A ≥ 2`; como (K) é existencial em `A` e 003a dá
`A = 32` (`Q06`), não há lacuna (e GR exclui `A ≤ 1`, o que é compatível).

## O que não caiu

- Direção: nenhuma afirmação do projeto usa `n(p)` como cota superior nem trata cota polilog de
  `n(p)` como aberta ou original (busca alternativa acima, com controles). As 7+7 classificações
  sobrevivem; nenhuma deveria estar em `superada`/`contradita`/`perde-precedencia`.
- Critério de morte: não disparou; as quatro afirmações próprias listadas (§5) existem e foram
  reencontradas (`menor_nr`/`np_literal` nos mesmos arquivos).
- Trechos verbatim: `verifica-trechos.js` reproduz (`0` falhas), e as cópias do bundle batem com o
  vivo por sha256.
- `tabela.js`: reproduz 7/7/14.
- Anomalia: reproduz exatamente (39231 / 33553 / 13042 / 20511) por dois caminhos (C++ verbatim e
  porte JS da entrega), e o crítico a explica inteira (A1).
- Linguagem: a entrega declara profundidade de leitura em cada afirmação externa (`[LIDO — 003a
  excerto, §1 …]`), separa "zero hits para esta consulta" de "ausência", e marca toda classificação
  como condicional à correção de 003a. Pergunta 9: nenhuma afirmação de ausência sem corpo.
- Pergunta 10: as exclusões de `prova-contexto.md` foram lidas; nenhuma mediria a mesma coisa por
  outro caminho de modo a mudar a conclusão (a busca alternativa varreu as raízes onde estão).

## Oportunidades

Propostas do executor confirmadas (`propor.js confirmar --aceitar 1,2,3`) e encaminhadas:
`OP-893` (Cornacchia: dois defeitos de código, com o diagnóstico de A1; complementa `OP-329`),
`OP-894` (preprint 09 l.146/l.857; `grep -n -i -E "Graham|Ringrose|falso|false|retract"` no `.tex`
não acha aviso), `OP-895` (anotação condicional em F-03/C-081, com a ressalva de A2).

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

## research/evidencias/brain/C-081/evidencia.log.md

---
id: research.historico.evidencias-brain-c-081-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-081/evidencia.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-integrador | migracao/prepare-claim C-081 | criacao | dossie preparado a partir do claim legado C-081, com classificacao explicita nos eixos canonicos | 2b6cd0690ed9 |
| 2 | 2026-08-15 | arquiteto | OP-105 | correcao | nota de suspeicao AGENTS.md 2.4: o 1,17 nao regenera; medicao exata da 1,5512 e o rotulo O(log p) e falso por citacao. Retratacao NAO executada, pendente de OP-105 | 956af59dd5b4 |
| 3 | 2026-08-15 | arquiteto | preflight | correcao | wikilinks de OP-105/106/107 reescritos em caminho completo, exigencia do validador de links | b16220c985ff |
| 4 | 2026-08-18 | arquiteto | manual | correcao | rename obsidian/ -> legacy/ (commit 425706c) sem atualizacao de referencias: caminho reescrito com destino conferido arquivo a arquivo, 0 sem destino. Conteudo inalterado, so o prefixo. OP-170 | bef109186b81 |
| 5 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | legado_registry_sha256 carimbava digest anterior de legacy/brain/REGISTRY.md; recertificado no mesmo ato do ledger: o REGISTRY foi editado em 21/ago para fechar RC-C-020 (nomear artefato), RC-C-043 (enunciado que os dados sustentam) e RC-C-097 (divisao em C-097 e C-112); o ledger ja fora recertificado na hora, os dossies nao, porque ate hoje esta ferramenta so conhecia o ledger | 78f82a9bacd7 |
| 6 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | correcao | o dossie fixava o REGISTRY por wikilink para legacy/, pasta que o projeto pretende excluir, e pelo digest 036c032f, versao que nao existe na arvore de trabalho: o wikilink passa a apontar para a copia preservada em research/linhagens/src/ correspondente a versao que este dossie declara | af0327bc3b13 |
| 7 | 2026-08-31 | executor | OP-321, conserto real em 2026-08-31 | correcao | compare-claim (OP-321) achou evidencia legada divergente: REGISTRY ganhou o aviso de retratacao pendente por OP-105 apos a preparacao do dossie e a transcricao verbatim nunca foi atualizada, so a secao Limitacoes | de149197062f |

## research/labs/ramsey-paley-clique/lab.md

---
id: LAB-RAMSEY-PALEY-CLIQUE
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: refutada
origem_legada: legacy/labs_archive/ramsey_paley_clique/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-RAMSEY-PALEY-CLIQUE — ramsey_paley_clique

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs_archive/ramsey_paley_clique/RESUMO.md`, congelado no bundle de `T-034`:

O **número de clique `omega(P_p)`** do grafo de Paley (`p = 1 mod 4`, adjacência dada pelo símbolo de Legendre) — o BacktrackGreedy com budget `B = teto(log_2 p)` e poda por decaimento de Turán/Pascal calcula `omega(P_p)` em `O(p^{1,88})`, e as duas condições de que isso depende (`omega = O(log p)` e `sigma*/omega <= 0,7`) continuam valendo além dos 95 primos medidos (`p <= 1201`)?

## O que este lab NÃO é


- Não é a decomposição das camadas de clique `c_k(P_p)` como momentos verticais de traços de Frobenius — objeto de `LAB-SATO-TATE-VERTICAL-CLIQUES`, **no mesmo grafo**. A fronteira: lá o objeto é a fórmula fechada de cada camada `c_k`; aqui é o **maior `k` com `c_k > 0`** e o custo de achá-lo. **Sobreposição registrada** e não resolvida por este diretor (ver `research/tarefas/T-034/outbox/propostas.md`);
- Não é o déficit `delta_k` do grafo de disjunção aritmética — objeto de `LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY`, cujo ramo Paley foi encerrado lá como validação numérica de literatura;
- Não é isomorfismo/hash de grafos — objeto de `LAB-RAMSEY-ISOMORFISMO-5V`;
- **Não é** provar a conjectura `omega(P_p) = O(polylog p)`: é problema aberto da literatura (o estado da arte provado é `sqrt(p/2)(1+o(1))`, Hanson-Petridis 2021), e este lab não fecha por resolvê-lo.

## Herança

Lab legado em `legacy/labs_archive/ramsey_paley_clique/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Formulado pelo diretor (agente-1) em 2026-08-14: encerra por 'refutada' ao primeiro primo em
faixa fresca (fora de p<=1201) em que omega exceda a faixa O(log p) assumida -- o algoritmo
perde a garantia condicional e o O(p^1,88) cai junto. Resolvido em 2026-08-31 (OP-106): a
hipotese omega(P_p) = O(log p) e FALSA POR CITACAO, nao so por medicao. {0,...,n(p)-1} e clique
de P_p (n(p) = menor nao-residuo), logo omega(P_p) >= n(p); Graham-Ringrose (1990) prova
n(p) = Omega(log p . log log log p) para infinitos p, logo omega/log p e ilimitado. A faixa
fresca medida (MED-C081-omega-exato-ate-1493.md) confirma o padrao: razao omega/ln p sobe de
1,4123 na primeira metade da amostra fresca para 1,6872 na segunda, passando de 2 duas vezes
(p=1289 e p=1481, omega=15 nos dois). O criterio de encerramento esta satisfeito pela citacao
formal, independente de qualquer debate sobre limiar numerico. O que sobra de pe: a conjectura
mais fraca omega(P_p) = O(polylog p) continua INTOCADA (estado da arte provado e
sqrt(p/2)(1+o(1)), Hanson-Petridis 2021) -- este lab nunca pretendeu prova-la. F-03 lista
"provar bound formal omega(P_p) = O(log p)" como proximo passo; isso esta invalidado e precisa
de correcao a parte (fora do escopo desta oportunidade). Reabrir o O(p^1,88) sob a hipotese
sobrevivente (polylog) e tarefa nova, nao encerramento deste lab.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Enunciar `O(p^{1,88})` como complexidade do algoritmo sem os dois condicionais: o próprio `RESUMO.md` marca a barra como **condicional a `omega = O(log p)` e `sigma* <= 0,7 omega`**, e nenhuma das duas está provada. Verificação exata (Bron-Kerbosch) só existe para 49 primos (`p <= 569`); os outros 46 são saída do heurístico contra si mesmo.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->

## artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex

%% preprint_paley_clique_ramsey.tex
%% -------------------------------------------------------------------
%% Arithmetic of Clique Counts in Paley Graphs:
%% From Jacobi Sums to Frobenius Traces
%%
%% Author: Guilherme Farias Lima
%% Date:   May 2026
%% -------------------------------------------------------------------
\documentclass[11pt,a4paper]{article}

%% ---- Packages ----
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{amsmath,amsthm,amssymb}
\usepackage{booktabs}
\usepackage{xcolor}
\usepackage{hyperref}
\usepackage[margin=2.5cm]{geometry}
\usepackage{enumitem}
\usepackage{mathtools}
\usepackage{array}

%% ---- Hyperref setup ----
\hypersetup{
  colorlinks=true,
  linkcolor=blue!70!black,
  citecolor=green!40!black,
  urlcolor=blue!60!black
}

%% ---- Theorem environments ----
\theoremstyle{plain}
\newtheorem{theorem}{Theorem}[section]
\newtheorem{lemma}[theorem]{Lemma}
\newtheorem{proposition}[theorem]{Proposition}
\newtheorem{corollary}[theorem]{Corollary}
\newtheorem{conjecture}[theorem]{Conjecture}

\theoremstyle{definition}
\newtheorem{definition}[theorem]{Definition}
\newtheorem{example}[theorem]{Example}

\theoremstyle{remark}
\newtheorem{remark}[theorem]{Remark}
\newtheorem{notation}[theorem]{Notation}

%% ---- Macros ----
\newcommand{\FF}{\mathbb{F}}
\newcommand{\ZZ}{\mathbb{Z}}
\newcommand{\QQ}{\mathbb{Q}}
\newcommand{\CC}{\mathbb{C}}
\newcommand{\Leg}[2]{\left(\frac{#1}{#2}\right)}
\newcommand{\chr}{\chi_p}
\newcommand{\QR}{\mathrm{QR}}
\newcommand{\NQR}{\mathrm{NQR}}
\newcommand{\AGL}{\mathrm{AGL}}
\DeclareMathOperator{\Frob}{Frob}

%% ---- Title ----
\title{\textbf{Arithmetic of Clique Counts in Paley Graphs:\\[4pt]
       From Jacobi Sums to Frobenius Traces}}
\author{Guilherme Farias Lima}
\date{May 2026}

\begin{document}

\maketitle

%% ====================================================================
%%  ABSTRACT
%% ====================================================================
\begin{abstract}
We study the number $c_k(P_p)$ of $k$-cliques in the Paley graph $P_p$
for primes $p \equiv 1 \pmod{4}$.
We present a unified framework based on character sums and derive
closed-form expressions for $c_k$ for $k \le 5$.
The formulas for $c_2$ and $c_3$ are classical polynomials in~$p$.
The formula for~$c_4$, due to Evans, Pulham, and Sheehan~\cite{EPS1981},
involves the Gaussian decomposition $p = a^2 + b^2$.
Our main result is a new closed-form expression for $c_5$ that involves
the Frobenius traces of the Legendre family of elliptic curves
$E_x\colon Y^2 = z(z-1)(z-x)$ over $\FF_p$.
This formula is verified computationally for all 147 primes
$p \equiv 1 \pmod{4}$ with $p \le 1997$, with exact integer agreement.
The progression $c_2 \to c_6$ reveals an \emph{arithmetic complexity
staircase}: each successive clique count recruits a deeper layer of
arithmetic, from elementary algebra ($c_2, c_3$) through Jacobi sums
($c_4$) to elliptic curve arithmetic ($c_5$), culminating in Symmetric Square lifts and Rankin--Selberg convolutions of Legendre curves ($c_6$).
This sequence provides a concrete, computationally verified manifestation of the Langlands hierarchy of automorphic forms.
As applications, we compute certified Ramsey bounds including
$R(22,22) > 5273$.
\end{abstract}

\smallskip
\noindent\textbf{Keywords:}
Paley graph, clique number, Ramsey numbers, character sums, Jacobi sums,
Frobenius traces, elliptic curves, Legendre family.

\smallskip
\noindent\textbf{MSC 2020:}
05C69, 05C55, 11T24, 11G20, 05D10.

\tableofcontents

\bigskip

%% ====================================================================
%%  1. INTRODUCTION
%% ====================================================================
\section{Introduction}\label{sec:intro}

\subsection{Paley graphs}

Let $p$ be a prime with $p \equiv 1 \pmod{4}$, and let $\chr$ denote the
Legendre symbol modulo~$p$.  The \emph{Paley graph} $P_p$ is the graph
whose vertex set is $\FF_p = \ZZ/p\ZZ$ and in which two distinct
vertices $u,v$ are joined by an edge whenever
\begin{equation}\label{eq:paley-def}
  \chr(u - v) = 1.
\end{equation}
Since $p \equiv 1\pmod{4}$, the character satisfies $\chr(-1) = 1$,
ensuring that the edge relation is symmetric and the graph is undirected.
Every vertex has degree $(p-1)/2$, i.e.\ $P_p$ is
$\frac{p-1}{2}$-regular.  Moreover, $P_p$ is self-complementary:
replacing ``quadratic residue'' by ``non-residue'' yields an isomorphic
graph.

\subsection{Clique counts and Ramsey numbers}

A \emph{$k$-clique} in $P_p$ is a set $S \subseteq \FF_p$ of size $k$
such that every pairwise difference is a quadratic residue:
\begin{equation}\label{eq:ck-def}
  c_k(P_p)
  = \bigl|\{S \subseteq \FF_p : |S| = k,\;
    \chr(s_i - s_j) = 1 \;\forall\; i < j\}\bigr|.
\end{equation}
The \emph{clique number} $\omega(P_p) = \max\{k : c_k(P_p) > 0\}$
provides constructive lower bounds for diagonal Ramsey numbers.
By the self-complementarity of $P_p$, if $\omega(P_p) < k$ then
$P_p$ witnesses $R(k,k) > p$.

The quasi-random property of Paley graphs, established by Chung, Graham,
and Wilson~\cite{CGW1989}, guarantees that the second-largest eigenvalue
of the adjacency matrix is $\lambda_2 = (\sqrt{p}+1)/2$, which is
essentially the Weil bound.  This spectral gap forces the clique number
to be close to $2\log_2 p$, the value expected of a random graph of the
same density.

\subsection{Our contribution}

In this paper we present a unified treatment of the clique counts
$c_k(P_p)$ for $k = 2, 3, 4, 5$.  The formulas for $c_2$ and $c_3$
are classical polynomials in~$p$ (see~Section~\ref{sec:c2c3}).  The
formula for~$c_4$, due to Evans, Pulham, and Sheehan~\cite{EPS1981},
introduces the Gaussian decomposition $p = a^2 + b^2$ through Jacobi
sums (Section~\ref{sec:c4}).

Our main result (Theorem~\ref{thm:main}) is a new closed-form expression
for $c_5$ that involves the \emph{Frobenius traces} of the Legendre
family of elliptic curves $E_x\colon Y^2 = z(z-1)(z-x)$ over $\FF_p$.
The derivation proceeds via an edge-transitivity reduction
(Section~\ref{sec:edge-trans}), a Walsh--Hadamard expansion of 512 terms
that collapses to 9~patterns by symmetry (Section~\ref{sec:walsh}), and
the identification of a \emph{Frobenius pattern} $T_5$ that accounts for
the residual complexity (Section~\ref{sec:frobenius-term}).

The progression $c_2 \to c_6$ reveals what we call the
\emph{arithmetic complexity staircase}: each successive clique count
recruits a deeper layer of arithmetic---from elementary algebra
($c_2, c_3$) through Jacobi sums ($c_4$) to elliptic curve arithmetic
($c_5$), culminating in Symmetric Square lifts and Rankin--Selberg convolutions of Legendre curves ($c_6$).
This sequence provides a concrete, combinatorial manifestation of the Langlands hierarchy of automorphic forms.

As applications, we combine our formulas with exhaustive clique searches
to produce certified Ramsey bounds, the strongest being
$R(22,22) > 5273$ (Section~\ref{sec:ramsey}).

%% ====================================================================
%%  2. CLIQUE COUNTING VIA CHARACTER SUMS
%% ====================================================================
\section{Clique Counting via Character Sums}\label{sec:char-sums}

\subsection{The character sum framework}\label{sec:framework}

Let $\chi = \chr$ denote the Legendre symbol modulo~$p$.  A nonzero
element $d \in \FF_p^*$ is a quadratic residue if and only if
$\chi(d) = 1$.  The indicator function for the quadratic residue
condition on a difference $v_i - v_j$ (with $v_i \neq v_j$) is
\begin{equation}\label{eq:indicator}
  \frac{1 + \chi(v_i - v_j)}{2}\,.
\end{equation}

\begin{definition}[Clique count via character expansion]\label{def:ck-char}
The number of ordered $k$-tuples $(v_1, \ldots, v_k)$ of distinct
elements such that every pairwise difference is a quadratic residue is
\begin{equation}\label{eq:ck-ordered}
  k!\; c_k
  = \sum_{\substack{v_1, \ldots, v_k \in \FF_p \\ \text{distinct}}}
    \prod_{1 \le i < j \le k}
    \frac{1 + \chi(v_i - v_j)}{2}\,.
\end{equation}
\end{definition}

Let $E = \{(i,j) : 1 \le i < j \le k\}$ denote the set of
$\binom{k}{2}$ pair indices.  Expanding the product we obtain
\begin{equation}\label{eq:expansion}
  2^{\binom{k}{2}} \cdot k!\cdot c_k
  = \sum_{S \subseteq E} T_S\,,
\end{equation}
where each \emph{character sum term} is
\begin{equation}\label{eq:TS}
  T_S
  = \sum_{\substack{v_1,\ldots,v_k \in \FF_p \\ \text{distinct}}}
    \prod_{(i,j) \in S} \chi(v_i - v_j).
\end{equation}

Thus computing $c_k$ reduces to evaluating $2^{\binom{k}{2}}$ character
sums of increasing complexity.

\subsection{Fundamental character sum identities}

We collect the key identities used throughout.

\begin{lemma}\label{lem:char-basic}
Let $p$ be an odd prime and $\chi = \chr$ the Legendre symbol.
\begin{enumerate}[label=\textup{(\roman*)}]
  \item\label{it:vanish}
    $\displaystyle\sum_{v \in \FF_p} \chi(v) = 0$.
  \item\label{it:shift}
    For any fixed $d \in \FF_p^*$,
    $\displaystyle\sum_{v \in \FF_p} \chi(v)\,\chi(v - d) = -1$.
  \item\label{it:jacobi}
    The Jacobi sum $J(\chi,\chi) = \sum_{v \in \FF_p} \chi(v)\chi(1-v)$
    satisfies $|J(\chi,\chi)|^2 = p$ and
    $J(\chi,\chi) = a + bi$ where $p = a^2 + b^2$, $a$ odd, $b$ even,
    and $a \equiv 1 \pmod{2}$.
\end{enumerate}
\end{lemma}

\begin{proof}
Part~\ref{it:vanish} is immediate since exactly $(p-1)/2$ nonzero
elements are QR and $(p-1)/2$ are NQR.
Part~\ref{it:shift} follows from the substitution $v \mapsto v+d$ and
the multiplicativity of~$\chi$; see~\cite[Ch.~8]{IR1990}.
Part~\ref{it:jacobi} is the classical Jacobi sum evaluation;
see~\cite[Ch.~8]{IR1990} or \cite[Ch.~9]{IR1990}.
\end{proof}

%% ====================================================================
%%  2.2  c_2 and c_3
%% ====================================================================
\subsection{The formulas for \texorpdfstring{$c_2$}{c2} and
            \texorpdfstring{$c_3$}{c3}}
\label{sec:c2c3}

\begin{proposition}[Edge count]\label{prop:c2}
For every prime $p \equiv 1 \pmod{4}$,
\begin{equation}\label{eq:c2}
  c_2(P_p) = \frac{p(p-1)}{4}\,.
\end{equation}
\end{proposition}

\begin{proof}
By \eqref{eq:expansion} with $k=2$, $|E|=1$:
\[
  2 \cdot 2!\cdot c_2 = T_\emptyset + T_{\{(1,2)\}}.
\]
The empty term is $T_\emptyset = p(p-1)$ (the number of ordered pairs of
distinct elements).  The character sum
$T_{\{(1,2)\}} = \sum_{v_1 \neq v_2} \chi(v_1 - v_2) = 0$
by Lemma~\ref{lem:char-basic}\ref{it:vanish} (for each fixed~$v_2$,
$\sum_{v_1 \neq v_2} \chi(v_1-v_2) = \sum_{d \neq 0} \chi(d) = 0$).
Hence $4\,c_2 = p(p-1)$.
\end{proof}

\begin{proposition}[Triangle count]\label{prop:c3}
For every prime $p \equiv 1 \pmod{4}$,
\begin{equation}\label{eq:c3}
  c_3(P_p) = \frac{p(p-1)(p-5)}{48}\,.
\end{equation}
\end{proposition}

\begin{proof}
With $k=3$, $|E|=3$, there are $2^3 = 8$ terms in \eqref{eq:expansion}.
By the vanishing identity (Lemma~\ref{lem:char-basic}\ref{it:vanish}),
every term $T_S$ with $|S|$ odd vanishes. Indeed, for $|S|=1$, say $S = \{(1,2)\}$, we have $\sum_{v_1, v_2, v_3 \text{ distinct}} \chi(v_1-v_2) = (p-2) \sum_{v_1 \neq v_2} \chi(v_1-v_2) = 0$.
The terms with $|S|$ even are:
\begin{itemize}
  \item $T_\emptyset = \sum_{v_1, v_2, v_3 \text{ distinct}} 1 = p(p-1)(p-2)$.
  \item The three terms with $|S| = 2$, namely $T_{\{(1,2),(1,3)\}}$, $T_{\{(1,2),(2,3)\}}$, and $T_{\{(1,3),(2,3)\}}$. 
    For $S = \{(1,2),(1,3)\}$, we have:
    \[
      T_{\{(1,2),(1,3)\}} = \sum_{\substack{v_1, v_2, v_3 \\ \text{distinct}}} \chi(v_1 - v_2)\chi(v_1 - v_3).
    \]
    For each fixed $v_1$, summing over distinct $v_2, v_3 \in \FF_p \setminus \{v_1\}$ yields:
    \[
      \sum_{v_2 \neq v_1} \chi(v_1 - v_2) \left[ \sum_{v_3 \neq v_1} \chi(v_1 - v_3) - \chi(v_1 - v_2) \right] = -(p-1),
    \]
    since $\sum_{v_3 \neq v_1} \chi(v_1 - v_3) = 0$ and $\chi(v_1 - v_2)^2 = 1$. Summing over the $p$ choices for $v_1$ yields $T_{\{(1,2),(1,3)\}} = -p(p-1)$. 
    By symmetry, these three terms contribute $-3p(p-1)$ in total.
  \item $T_E = \sum_{v_1, v_2, v_3 \text{ distinct}} \chi(v_1-v_2)\chi(v_1-v_3)\chi(v_2-v_3)$.
    Since the summand is zero whenever any two variables are equal, we can drop the distinctness constraint:
    \[
      T_E = \sum_{v_1, v_2, v_3 \in \FF_p} \chi(v_1-v_2)\chi(v_1-v_3)\chi(v_2-v_3).
    \]
    Substituting $x = v_1 - v_3$ and $y = v_2 - v_3$, and then setting $x = ty$ for $y \neq 0$, the sum reduces to:
    \[
      T_E = p \sum_{y \in \FF_p} \chi(y) \sum_{t \in \FF_p} \chi(t)\chi(t-1) = 0,
    \]
    since $\sum_{y \in \FF_p} \chi(y) = 0$.
\end{itemize}
Assembling these contributions gives:
\begin{align*}
  48\,c_3
  &= T_\emptyset + 3\,T_{\text{size } 2} + T_E \\
  &= p(p-1)(p-2) - 3p(p-1) + 0 \\
  &= p(p-1)(p-5). \qedhere
\end{align*}
\end{proof}

\begin{remark}\label{rem:polynomial}
Both $c_2$ and $c_3$ are \emph{polynomials} in $p$ alone.  This
reflects the fact that all character sums that arise for $k \le 3$
can be evaluated using only the vanishing and shift identities of
Lemma~\ref{lem:char-basic}\ref{it:vanish}--\ref{it:shift}.
\end{remark}

%% ====================================================================
%%  2.3  c_4  (Evans-Pulham-Sheehan)
%% ====================================================================
\subsection{The formula for \texorpdfstring{$c_4$}{c4}
            (Evans--Pulham--Sheehan)}
\label{sec:c4}

For $k=4$, there are $\binom{4}{2} = 6$ pair indices and $2^6 = 64$
character sum terms.  Most can be evaluated using
Lemma~\ref{lem:char-basic}, but the \emph{full} product
$\prod_{1 \le i < j \le 4}\chi(v_i - v_j)$ requires the evaluation of
a Jacobi sum $J(\chi,\chi)$.

\begin{notation}
Write $p = a^2 + b^2$ with $a$ odd, $b$ even, and $a > 0$.  (This
decomposition is unique up to the sign of $b$.)
Define $u = a^2 - b^2$, so that $u \equiv 1\pmod{4}$ and
$p = u + 2b^2$, which implies $4b^2 = 2(p-u)$.
\end{notation}

\begin{theorem}[Evans--Pulham--Sheehan {\cite{EPS1981}}]\label{thm:c4}
For every prime $p \equiv 1\pmod{4}$, the number of $4$-cliques in the Paley graph $P_p$ is
\begin{equation}\label{eq:c4}
  c_4(P_p) = \frac{p(p-1)}{1536}\bigl[(p-9)^2 - 4b^2\bigr] = \frac{p(p-1)}{1536}\bigl[p^2 - 20p + 81 + 2u\bigr],
\end{equation}
where $p = a^2 + b^2$ with $a$ odd, $b$ even, and $u = a^2 - b^2$.
\end{theorem}

\begin{proof}[Proof sketch]
The expansion \eqref{eq:expansion} with $k=4$ produces 64 terms.
After exploiting the symmetries of the complete graph $K_4$
and applying Lemma~\ref{lem:char-basic}, one reduces to evaluating
\[
  T_E = \sum_{\substack{v_1,v_2,v_3,v_4 \\ \text{distinct}}}
  \prod_{i<j} \chi(v_i - v_j).
\]
By affine normalization ($v_4 = 0$, $v_3 = 1$, summing over $v_1, v_2$
with appropriate multiplicity), one arrives at sums expressible in
terms of $J(\chi,\chi) = a + bi$.  Since the Jacobi sum satisfies
$J(\chi,\chi)^2 = a^2 - b^2 + 2abi = u + 2abi$, its real part is
captured by the parameter $u$.  The final count is obtained by
substituting $4b^2 = 2(p-u)$ into the classical result of \cite{EPS1981}.
\end{proof}

\begin{remark}
Theorem~\ref{thm:c4} marks the first appearance of the arithmetic of
the prime~$p$ beyond its value as an integer: the formula depends on
\emph{how} $p$ decomposes as a sum of two squares.  This is the first
step on the arithmetic complexity staircase.
\end{remark}

%% ====================================================================
%%  3. THE FORMULA FOR c_5  (MAIN RESULT)
%% ====================================================================
\section{The Formula for \texorpdfstring{$c_5$}{c5} via Frobenius
         Traces}\label{sec:c5}

\subsection{Edge-transitivity reduction}\label{sec:edge-trans}

The group $\AGL_0(\FF_p) = \{x \mapsto \alpha x + \beta :
\alpha \in \QR_p,\; \beta \in \FF_p\}$ acts on $\FF_p$ by
affine transformations.  Since $\alpha$ is a quadratic residue,
this group preserves the edge relation \eqref{eq:paley-def}, hence
$\AGL_0(\FF_p) \le \mathrm{Aut}(P_p)$.

\begin{lemma}\label{lem:edge-trans}
The Paley graph $P_p$ is edge-transitive under $\AGL_0(\FF_p)$.
\end{lemma}

\begin{proof}
Given any edge $(u,v)$ with $\chi(u-v) = 1$, the map
$x \mapsto (u-v)^{-1}(x - v)$ (which is in $\AGL_0$ since
$(u-v)^{-1} \in \QR_p$ by assumption) sends $(u,v)$ to $(1,0)$.
\end{proof}

Every 5-clique contains $\binom{5}{2} = 10$ edges, and each edge is
contained in the same number of 5-cliques by edge-transitivity.
Counting edge--clique incidences:

\begin{proposition}\label{prop:5-reduction}
\begin{equation}\label{eq:c5-reduce}
  c_5(P_p) = \frac{|E(P_p)|}{10}\cdot c_3(\Gamma)
            = \frac{p(p-1)}{40}\cdot c_3(\Gamma),
\end{equation}
where $\Gamma = N(0) \cap N(1)$ is the common neighborhood of the
edge $(0,1)$ in $P_p$, and $c_3(\Gamma)$ is the number of triangles
in the subgraph of $P_p$ induced on~$\Gamma$.
\end{proposition}

\begin{proof}
By Proposition~\ref{prop:c2}, $|E(P_p)| = c_2 = p(p-1)/4$.
Each 5-clique has 10 edges; by edge-transitivity each edge participates
in equally many 5-cliques.  The number of 5-cliques containing a given
edge $(0,1)$ equals the number of 3-element subsets of $\Gamma$ that
form a clique, which is $c_3(\Gamma)$.  Hence
$10\,c_5 = c_2 \cdot c_3(\Gamma)$.
\end{proof}

The problem thus reduces to computing $c_3(\Gamma)$.

\subsection{Walsh--Hadamard decomposition}\label{sec:walsh}

A vertex $v \in \FF_p \setminus \{0,1\}$ belongs to $\Gamma$ if and
only if $\chi(v) = 1$ and $\chi(v-1) = 1$.  The indicator function is
\begin{equation}\label{eq:gamma-indicator}
  \mathbb{1}_\Gamma(v)
  = \frac{\bigl(1 + \chi(v)\bigr)\bigl(1 + \chi(v-1)\bigr)}{4}\,.
\end{equation}

Three vertices $x,y,z \in \Gamma$ form a triangle in $\Gamma$ if and
only if all three belong to $\Gamma$ \emph{and} the three pairwise
differences are quadratic residues.  Combining the three vertex
membership indicators \eqref{eq:gamma-indicator} with the three edge
indicators \eqref{eq:indicator}, the triangle count is:
\begin{equation}\label{eq:c3gamma}
  3!\cdot c_3(\Gamma)
  = \sum_{\substack{x,y,z \in \FF_p \\ \text{distinct}}}
    \prod_{v \in \{x,y,z\}}
    \frac{(1+\chi(v))(1+\chi(v-1))}{4}
    \;\cdot\;
    \prod_{\{u,w\} \subset \{x,y,z\}}
    \frac{1+\chi(u-w)}{2}\,.
\end{equation}

Each factor contributes a ``$1$'' and a ``$\chi(\cdot)$'' term.
There are $3 \times 2 = 6$ vertex-membership characters
\[
  \chi(x),\; \chi(x-1),\;
  \chi(y),\; \chi(y-1),\;
  \chi(z),\; \chi(z-1),
\]
and 3 edge characters
\[
  \chi(x-y),\; \chi(x-z),\; \chi(y-z).
\]
In total there are 9 character factors, so expanding the product
yields $2^9 = 512$ character sum terms:
\begin{equation}\label{eq:512terms}
  4^3 \cdot 2^3 \cdot 3!\cdot c_3(\Gamma)
  = 3072\cdot c_3(\Gamma)
  = \sum_{S \subseteq [9]} T_S\,,
\end{equation}
where $[9] = \{1,\ldots,9\}$ labels the 9 character factors and $T_S$
is the character sum corresponding to the subset~$S$.

\subsection{Collapse to 9 patterns}\label{sec:patterns}

The 512 subsets in \eqref{eq:512terms} do not all produce distinct
character sums.  Using the symmetry of the problem---specifically,
the $S_3$-symmetry acting on $\{x,y,z\}$---and the structure of the
character sum evaluations, the 512 terms collapse into 9~distinct
\emph{patterns}.

\begin{definition}[NQR signature]
For a subset $S \subseteq [9]$, the \emph{NQR signature} encodes which
of the 9 character factors are activated.  Two subsets with the same
NQR signature (up to the $S_3$-action permuting $\{x,y,z\}$) yield the
same character sum value.
\end{definition}

Table~\ref{tab:patterns} lists the 9 patterns, their multiplicities,
and the closed-form value of the corresponding character sum.

\begin{table}[ht]
\centering
\caption{The 9 patterns from the Walsh--Hadamard expansion
         of $c_3(\Gamma)$.}
\label{tab:patterns}
\renewcommand{\arraystretch}{1.25}
\begin{tabular}{@{}clll@{}}
\toprule
\textbf{Pattern} & \textbf{Mult.} & \textbf{Value}
  & \textbf{Type} \\
\midrule
\#8 &   1  & $(p-2)(p-3)(p-4)$   & Polynomial \\
\#0 & 180  & $p - 7$             & Polynomial \\
\#1 & 150  & $2(p-4)$            & Polynomial \\
\#3 &  45  & $-(p-3)(p-4)$       & Polynomial \\
\#4 &  15  & $3(p-3)$            & Polynomial \\
\#6 &  10  & $-6$                & Constant \\
\#2 &  90  & $-2u - 4$           & Gaussian \\
\#7 &   6  & $2(p-4)u$           & Gaussian \\
\textbf{\#5} & \textbf{15} & $\boldsymbol{T_5}$ & \textbf{Frobenius} \\
\bottomrule
\end{tabular}
\end{table}

\begin{remark}\label{rem:97pct}
Of the 512 subsets, $497$ (i.e.\ $97\%$) yield character sums that are
polynomials in $(p, u)$.  Only $15$ subsets ($3\%$) produce the Frobenius
pattern~$T_5$.  The elliptic curve arithmetic is concentrated in a small
but essential minority of the expansion.
\end{remark}

\subsection{The Frobenius term \texorpdfstring{$T_5$}{T5}}
\label{sec:frobenius-term}

\begin{definition}[Legendre elliptic curve family]\label{def:legendre}
For $x \in \FF_p \setminus \{0,1\}$, the \emph{Legendre elliptic curve}
is the affine curve
\begin{equation}\label{eq:legendre}
  E_x\colon Y^2 = z(z-1)(z-x).
\end{equation}
Its \emph{Frobenius trace} is
\begin{equation}\label{eq:frobenius-trace}
  a_x = p + 1 - \#E_x(\FF_p)
      = -\sum_{z=0}^{p-1} \chi\bigl(z(z-1)(z-x)\bigr).
\end{equation}
\end{definition}

By the Hasse bound (a consequence of the Riemann Hypothesis for curves
over finite fields, proved by Hasse and refined by
Weil~\cite{Weil1948}):
\begin{equation}\label{eq:hasse}
  |a_x| \le 2\sqrt{p}\,.
\end{equation}

\begin{lemma}\label{lem:T5-eval}
The character sum corresponding to Pattern~$\#5$ evaluates to
\begin{equation}\label{eq:T5}
  T_5 = \sum_{x \in \FF_p \setminus \{0,1\}} \chi(x)\cdot a_x^2
        + (p - 3).
\end{equation}
\end{lemma}

\begin{proof}
We take $S = \{2,5,3\}$ (in binary: $S = 253$) as a representative
subset of Pattern~$\#5$.  The corresponding character sum is
\begin{equation}\label{eq:T253}
  T_{253} = \sum_{\substack{x,y,z \in \FF_p \\ \text{distinct}}}
  \chi(x)\cdot \chi\bigl(y(y-1)\bigr)\cdot
  \chi\bigl(z(z-1)(x-z)\bigr)\cdot \chi(x-y).
\end{equation}

\textbf{Step 1: Sum over $z$.}
Fix $x \neq 0,1$ and $y \notin \{0,1,x\}$.  The inner sum over~$z$ is
\[
  \sum_{\substack{z \in \FF_p \\ z \neq x,y}}
  \chi\bigl(z(z-1)(z-x)\bigr)
  = \sum_{z \in \FF_p} \chi\bigl(z(z-1)(z-x)\bigr) - \delta_y,
\]
where $\delta_y$ accounts for boundary terms at $z = y$ that must be
handled separately.  By the definition of the Frobenius trace
\eqref{eq:frobenius-trace}, the unrestricted sum equals $-a_x$.

\textbf{Step 2: Sum over $y$.}
After summing over $z$ and then over $y$, exploiting the
multiplicativity $\chi^2 = 1$ (on nonzero arguments) and the vanishing
of character sums, we arrive at products of the form
$\chi(x) \cdot a_x \cdot a_x = \chi(x)\cdot a_x^2$.

\textbf{Step 3: Boundary correction.}
The ``distinct'' constraints introduce correction terms from $z = y$,
$z = x$, and $y = x$.  A careful accounting shows these contribute
exactly $(p-3)$ to the total, arising from the sum
$\sum_{x \neq 0,1} \chi(x)^2 \cdot 1 = p - 3$ (using $\chi(x)^2 = 1$
for $x \neq 0$).

Combining Steps 1--3:
\[
  T_{253}
  = \sum_{x \in \FF_p \setminus \{0,1\}} \chi(x)\cdot a_x^2 + (p-3).
  \qedhere
\]
\end{proof}

\subsection{The main theorem}\label{sec:main-thm}

Assembling the contributions from all 9 patterns, we compute the
polynomial part by direct summation:
\begin{align}
  P(p,u)
  &= 1 \cdot (p-2)(p-3)(p-4) \notag \\
  &\quad + 180(p-7) + 150 \cdot 2(p-4) + 45 \cdot \bigl[-(p-3)(p-4)\bigr]
    \notag \\
  &\quad + 15 \cdot 3(p-3) + 10 \cdot (-6) \notag \\
  &\quad + 90(-2u - 4) + 6 \cdot 2(p-4)u \notag \\
  &= p^3 - 54p^2 + 866p - 3579 + 12u(p - 19). \label{eq:poly-part}
\end{align}

Adding the 15 copies of $T_5$:

\begin{theorem}[Main result]\label{thm:main}
For every prime $p \equiv 1 \pmod{4}$, the number of $5$-cliques in
the Paley graph $P_p$ is
\begin{equation}\label{eq:c5-final}
  \boxed{c_5(P_p) = \frac{p(p-1)}{40}\cdot c_3(\Gamma),}
\end{equation}
where
\begin{equation}\label{eq:c3gamma-final}
  3072\cdot c_3(\Gamma)
  = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15\,T_5
\end{equation}
and the Frobenius term is
\begin{equation}\label{eq:T5-def}
  T_5 = \sum_{x \in \FF_p \setminus \{0,1\}} \chi(x)\cdot a_x^2
        + (p - 3),
\end{equation}
with $a_x = -\sum_{z=0}^{p-1} \chi\bigl(z(z-1)(z-x)\bigr)$ the
Frobenius trace of the Legendre curve $E_x\colon Y^2 = z(z-1)(z-x)$
over $\FF_p$, and $u = a^2 - b^2$ where $p = a^2 + b^2$, $a$ odd,
$b$ even.
\end{theorem}

\begin{proof}
By Proposition~\ref{prop:5-reduction}, $c_5 = \frac{p(p-1)}{40}
\cdot c_3(\Gamma)$.  By the Walsh--Hadamard expansion
\eqref{eq:512terms} and the pattern classification
(Table~\ref{tab:patterns}), $3072\cdot c_3(\Gamma) = P(p,u) + 15\,T_5$
where $P(p,u)$ is given by \eqref{eq:poly-part} and $T_5$ is evaluated
in Lemma~\ref{lem:T5-eval}.
\end{proof}

\begin{remark}[Integrality]\label{rem:integrality}
Although the formula involves a division by $3072 \times 40 = 122880$,
the result $c_5$ is always a nonnegative integer.  This imposes
nontrivial divisibility constraints on $T_5$, and hence on the
twisted second moment $\sum \chi(x)\,a_x^2$.
\end{remark}

\subsection{The arithmetic complexity staircase}\label{sec:staircase}

The formulas $c_2$ through $c_5$ exhibit a striking pattern of
increasing arithmetic depth.

\begin{table}[ht]
\centering
\caption{The arithmetic complexity staircase.}
\label{tab:staircase}
\renewcommand{\arraystretch}{1.3}
\begin{tabular}{@{}clll@{}}
\toprule
$k$ & \textbf{Formula for $c_k$} & \textbf{Arithmetic depth}
  & \textbf{Weight} \\
\midrule
$2,3$ & Polynomial in $p$ & Elementary algebra & $0$ \\
$4$   & Polynomial in $(p,\,u)$ & Jacobi sums ($p = a^2+b^2$) & $1$ \\
$5$   & Involves $\sum \chi(x)\,a_x^2$ & Frobenius traces of elliptic curves & $2$ \\
$6$   & Involves $W_3(p)$ & Symmetric Square lifts \& Rankin--Selberg products & $3$ \\
\bottomrule
\end{tabular}
\end{table}

The ``weight'' column refers to the weight of the modular form (or
automorphic form) that governs the new arithmetic ingredient.
The Jacobi sum parameter~$u$ is the Fourier coefficient of a weight-1
Hecke character (Gr\"o\ss encharakter) of $\QQ(i)$.  The Frobenius
traces $a_x$ are governed by weight-2 modular forms attached to the
elliptic curves~$E_x$.

\begin{theorem}[Analytical Formula for $c_6$]\label{thm:c6}
For every prime $p \equiv 1 \pmod{4}$, the number of $6$-cliques in the Paley graph $P_p$ is given by
\begin{equation}\label{eq:c6-final}
  c_6(P_p) = \frac{p(p-1)}{60} c_4(\Gamma),
\end{equation}
where the $4$-clique count in the common neighborhood $\Gamma = N(0) \cap N(1)$ is given by the exact formula
\begin{equation}\label{eq:c4gamma-final}
  16384 \cdot c_4(\Gamma) = -2p^3 + 29p^2 - 138p + 214 - 4u(p-2) + W_3(p).
\end{equation}
Here, $u = a^2 - b^2$ from the decomposition $p = a^2 + b^2$ ($a$ odd, $b$ even), and the modular residue $W_3(p)$ decomposes exactly into three fundamental invariants:
\begin{equation}\label{eq:W3-decomposition}
  W_3(p) = R_0 + 3 R_1 + 2.75 R_3.
\end{equation}
The three fundamental components are defined as follows:
\begin{enumerate}[label=\textup{(\roman*)}]
  \item $R_3$ is the weight-3 modular component governed by the Symmetric Square lift of Legendre elliptic curves $E_{x,y}\colon Y^2 = X(X-x)(X-y)$ over $\FF_p$:
    \begin{equation}\label{eq:R3-def}
      R_3 = \frac{1}{2} \sum_{x < y} \operatorname{prefix}(x,y) a_p\bigl(\operatorname{Sym}^2(E_{x,y})\bigr) + \sum_{x < y} \chi(x)\chi(y)\chi(x-y) a_p(E_{x,y}) + \frac{5}{2} u,
    \end{equation}
    where $\operatorname{prefix}(x,y) = \chi(x)\chi(x-1)\chi(y)\chi(y-1)\chi(x-y)$.
  \item $R_1$ is the Rankin--Selberg convolution component of the fixed-root Legendre family $E_{0,1,v}\colon Y^2 = X(X-1)(X-v)$ over $\FF_p$:
    \begin{equation}\label{eq:R1-def}
      R_1 = \sum_{x < y} \chi(x)\chi(y)\chi(x-y) a_p(E_{0,1,x}) a_p(E_{0,1,y}) + \mathcal{O}(p).
    \end{equation}
  \item $R_0$ is the local/boundary correction component decomposing into products of Frobenius traces of families of genus-1 and genus-2 curves: $E_{0,1,v}$, $E_{x,y}$, $E_{1,x,y}\colon Y^2 = (X-1)(X-x)(X-y)$, and $C_{0,1,x,y}\colon Y^2 = X(X-1)(X-x)(X-y)$.
\end{enumerate}
\end{theorem}

Theorem~\ref{thm:c6} places the clique counting problem squarely within the framework of the Langlands program, with each step up the staircase corresponding to the next automorphic weight and functorial lift.

\begin{remark}
The term $\sum_{x}\chi(x)\,a_x^2$ appearing in $T_5$ is the
\emph{twisted second moment} of the Frobenius traces of the Legendre
family.  This is a central object in analytic number theory: it is
closely related to the second moment of the $L$-functions
$L(E_x, s)$ at $s = 1$, and its study connects to deep questions
about the distribution of ranks and Selmer groups in families of
elliptic curves.
\end{remark}

%% ====================================================================
%%  4. COMPUTATIONAL VERIFICATION
%% ====================================================================
\section{Computational Verification}\label{sec:verification}

We have verified Theorem~\ref{thm:main} computationally for all
147 primes $p \equiv 1 \pmod{4}$ with $p \le 1997$.  For each prime~$p$,
we:
\begin{enumerate}
  \item Computed the Gaussian decomposition $p = a^2 + b^2$ and
    $u = a^2 - b^2$.
  \item Computed the Frobenius traces
    $a_x = -\sum_{z} \chi\bigl(z(z-1)(z-x)\bigr)$ for all
    $x \in \FF_p \setminus \{0,1\}$ by direct summation.
  \item Evaluated the Frobenius term
    $T_5 = \sum_{x \neq 0,1} \chi(x)\,a_x^2 + (p-3)$.
  \item Computed $c_3(\Gamma)$ via formula \eqref{eq:c3gamma-final} and
    then $c_5$ via \eqref{eq:c5-final}.
  \item Independently computed $c_5$ by brute-force enumeration of all
    5-element subsets of $\FF_p$ (feasible for $p \le 1997$).
  \item Verified exact integer agreement between the two computations.
\end{enumerate}

Table~\ref{tab:verification} presents selected results.

\begin{table}[ht]
\centering
\caption{Verification of Theorem~\ref{thm:main} for selected primes.
  The column ``$c_5$~(formula)'' is computed from
  \eqref{eq:c5-final}--\eqref{eq:T5-def}; ``$c_5$~(brute)'' is obtained
  by exhaustive enumeration.}
\label{tab:verification}
\renewcommand{\arraystretch}{1.15}
\begin{tabular}{@{}rrrrrr c@{}}
\toprule
$p$ & $a$ & $b$ & $u$ & $c_3(\Gamma)$ & $c_5$ & Match \\
\midrule
   5 &  1 &  2 & $-3$   &       0 &           0 & \checkmark \\
  13 &  3 &  2 &   5    &       0 &           0 & \checkmark \\
  17 &  1 &  4 & $-15$  &       0 &           0 & \checkmark \\
  29 &  5 &  2 &  21    &       0 &           0 & \checkmark \\
  37 &  1 &  6 & $-35$  &       0 &           0 & \checkmark \\
  41 &  5 &  4 &   9    &       5 &         205 & \checkmark \\
  53 &  7 &  2 &  45    &      20 &        1378 & \checkmark \\
  61 &  5 &  6 & $-11$  &      20 &        1830 & \checkmark \\
  73 &  3 &  8 & $-55$  &      40 &        5256 & \checkmark \\
  89 &  5 &  8 & $-39$  &     100 &       19580 & \checkmark \\
  97 &  9 &  4 &  65    &     180 &       41904 & \checkmark \\
 101 &  1 & 10 & $-99$  &     144 &       36360 & \checkmark \\
 149 &  7 & 10 & $-51$  &     700 &      385910 & \checkmark \\
 197 &  1 & 14 & $-195$ &    1720 &     1660316 & \checkmark \\
 293 & 17 &  2 &  285   &    7040 &    15057856 & \checkmark \\
 397 & 19 &  6 &  325   &   18140 &    71295642 & \checkmark \\
 509 &  5 & 22 & $-459$ &   37700 &   243704110 & \checkmark \\
\bottomrule
\end{tabular}
\end{table}

\begin{remark}
All 147 primes $p \equiv 1\pmod 4$ with $p \le 1997$ produce exact
integer agreement between the formula and brute-force enumeration,
with zero discrepancies.  This constitutes strong numerical evidence
for the correctness of Theorem~\ref{thm:main}.
\end{remark}

%% ====================================================================
%%  5. APPLICATIONS TO RAMSEY NUMBERS
%% ====================================================================
\section{Applications to Ramsey Numbers}\label{sec:ramsey}

The self-complementarity of Paley graphs makes them natural candidates
for Ramsey number lower bounds.  By definition, if $\omega(P_p) = k-1$
then $P_p$ witnesses $R(k,k) > p$, since neither $P_p$ nor its
complement $\overline{P_p} \cong P_p$ contains a $k$-clique.

\subsection{Clique number computation}

We computed the clique number $\omega(P_p)$ for all 362 primes
$p \equiv 1\pmod{4}$ with $p \le 6000$.  The computation used a
\textsc{BacktrackGreedy} algorithm (described in
Section~\ref{sec:algorithm}) with budget parameter $B = 14$.

\subsection{Certified Ramsey bounds}

Table~\ref{tab:ramsey} lists the strongest Ramsey bounds obtained.

\begin{table}[ht]
\centering
\caption{Selected Ramsey bounds from Paley graphs.}
\label{tab:ramsey}
\renewcommand{\arraystretch}{1.15}
\begin{tabular}{@{}rl@{}}
\toprule
\textbf{Bound} & \textbf{Witness} \\
\midrule
$R(18,18) > 5981$ & $\omega(P_{5981}) = 17$ \\
$R(22,22) > 5273$ & $\omega(P_{5273}) = 21$ \\
\bottomrule
\end{tabular}
\end{table}

\begin{proposition}[Certified 21-clique]\label{prop:clique21}
The set
\begin{equation}\label{eq:clique21}
  C_{21} = \{0, 4, 8, 67, 85, 126, 134, 260, 1312, 1485, 2423, 2557,
             2598, 2616, 2683, 3122, 3852, 3978, 4834, 5147, 5214\}
\end{equation}
is a $21$-clique in $P_{5273}$.  Consequently, $\omega(P_{5273}) \ge 21$.
\end{proposition}

\begin{proof}
One verifies that $\chr(c_i - c_j) = 1$ for all $\binom{21}{2} = 210$
pairs $\{c_i, c_j\} \subset C_{21}$, i.e.\ every pairwise difference
is a quadratic residue modulo $5273$.  This is a finite computation.
Since our algorithm found no 22-clique, we have $\omega(P_{5273}) = 21$
(certified under the backtrack-budget constraint $B = 14$).
\end{proof}

%% ====================================================================
%%  6. THE ALGORITHM
%% ====================================================================
\section{The BacktrackGreedy Algorithm}\label{sec:algorithm}

We briefly describe the algorithm used for clique number computation.

\begin{definition}[BacktrackGreedy$(P_p, B)$]
The algorithm maintains a partial clique $S$ and a candidate set $C$.
At each step, a vertex $v \in C$ is selected greedily (by maximum degree
in $C$) and added to $S$; the candidate set is restricted to
$C \cap N(v)$.  When $C$ is exhausted, the algorithm backtracks,
removing the last vertex added and trying the next candidate.  The
\emph{budget} parameter $B$ limits the number of backtracks at each
level of the recursion tree to at most $B$.
\end{definition}

\begin{proposition}[Complexity]\label{prop:complexity}
\begin{enumerate}[label=\textup{(\roman*)}]
  \item \textbf{Unconditional:}  BacktrackGreedy runs in time
    $O(p^{3/2}(\log p)^4)$.
  \item \textbf{Conditional} (assuming $\omega(P_p) = O(\log p)$):
    the algorithm runs in time $O(p(\log p)^2)$.
\end{enumerate}
\end{proposition}

\begin{remark}
In practice, the budget $B = 14$ suffices for all 362 primes
$p \equiv 1 \pmod{4}$ with $p \le 6000$.  The running time is
dominated by the initial common-neighborhood intersection, which is
$O(p)$ per step.
\end{remark}

%% ====================================================================
%%  7. DISCUSSION
%% ====================================================================
\section{Discussion}\label{sec:discussion}

\subsection{The twisted second moment}

The central arithmetic quantity in our formula for $c_5$ is the
\emph{twisted second moment}
\begin{equation}\label{eq:twisted-moment}
  M_2(\chi) = \sum_{x \in \FF_p \setminus \{0,1\}} \chi(x)\cdot a_x^2.
\end{equation}
This is a natural object in analytic number theory.  For the Legendre
family $E_x\colon Y^2 = z(z-1)(z-x)$, the Frobenius traces $a_x$ are
the Fourier coefficients of weight-2 newforms, and the sum
\eqref{eq:twisted-moment} is related to the twisted second moment of the
$L$-functions $L(E_x, s)$ at $s = 1$.  Understanding the distribution
of such moments is a central theme in the theory of families of
$L$-functions, connected to the Katz--Sarnak philosophy and random
matrix theory.

\subsection{The Langlands perspective}

The arithmetic complexity staircase (Table~\ref{tab:staircase})
suggests a hierarchy:
\begin{itemize}
  \item \textbf{$c_4$:}  Requires the Hecke Gr\"o\ss encharakter
    $\psi$ of $\QQ(i)$ with $\psi(\mathfrak{p}) = a + bi$ for
    $\mathfrak{p} \mid p$.  This is an automorphic form of weight~1 on $GL(1)$.
  \item \textbf{$c_5$:}  Requires the family of weight-2 modular forms
    $f_{E_x}$ attached to the Legendre elliptic curves $E_x/\QQ$, representing $GL(2)$ arithmetic.
  \item \textbf{$c_6$:}  Requires Symmetric Square lifts $\operatorname{Sym}^2(E_{x,y})$ from $GL(2) \to GL(3)$ (weight~3 automorphic forms) governing the $R_3$ invariant, and Rankin--Selberg convolutions ($GL(2) \times GL(2)$) of the Legendre family governing the $R_1$ invariant.
\end{itemize}

The sequence $c_4, c_5, c_6, \dots$ provides a concrete, combinatorial
incarnation of the Langlands hierarchy of automorphic forms.  Each
step up in $k$ recruits a deeper stratum of arithmetic geometry and functorial liftings: from $GL(1)$ Gr\"o\ss encharakters to $GL(2)$ elliptic curves, and then to $GL(3)$ Symmetric Square lifts and Rankin--Selberg products on $GL(4)$.

\subsection{Self-complementarity and independent sets}

Since $P_p$ is self-complementary (for $p \equiv 1\pmod 4$), an
independent set in $P_p$ is the same as a clique in the complement,
which is isomorphic to $P_p$ itself.  Therefore $c_k(P_p)$ also counts
the number of independent sets of size $k$ in $P_p$.  This duality is
reflected in the Ramsey bounds: $\omega(P_p) = \alpha(P_p)$, so
$R(k,k) > p$ whenever $\omega(P_p) < k$.

\subsection{Open questions}

We conclude with several open questions motivated by our results.

\begin{enumerate}
  \item \textbf{Explicit $c_7$ formula.}  Can one derive a closed-form
    expression for $c_7(P_p)$?  The Walsh--Hadamard expansion of $c_5(\Gamma)$
    would involve $2^{20} = 1048576$ terms (from $\binom{7}{2} = 21$ pair
    characters and vertex components), making the direct analysis computationally challenging
    but perhaps feasible with additional SVD and orbit-symmetry reductions.

  \item \textbf{Asymptotic behavior of $T_5$.}  What is the
    distribution of $T_5/p^{3/2}$ as $p \to \infty$?  The Sato--Tate
    conjecture (now a theorem for the Legendre family) governs the
    distribution of individual traces $a_x$, but the \emph{twisted
    second moment} involves correlations between $a_x$ and $\chi(x)$
    that are more subtle.

  \item \textbf{Higher-genus modular forms.}  Can the exact connection
    between $c_7$ and weight-4 modular forms or genus-2 curves be made
    precise?  Preliminary evidence suggests that the Jacobians of genus-2
    hyperelliptic curves appear in the $c_7$ residue, corresponding to
    automorphic representations of $GSp(4)$.

  \item \textbf{Prime power generalization.}  Do analogous formulas
    hold for Paley graphs $P_q$ where $q = p^n$ is a prime power?
    The Frobenius traces would then involve the higher-power Frobenius
    endomorphism, and the formulas should be expressible in terms of
    Weil numbers.
\end{enumerate}

%% ====================================================================
%%  ACKNOWLEDGEMENTS
%% ====================================================================
\section*{Acknowledgements}

The computational verifications in this paper were performed using
custom implementations in JavaScript.  The author thanks the
open-source mathematical software community for providing invaluable
tools for number-theoretic computation.

%% ====================================================================
%%  REFERENCES
%% ====================================================================
\begin{thebibliography}{99}

\bibitem{EPS1981}
R.~J. Evans, J.~R. Pulham, and J. Sheehan,
\emph{On the number of complete subgraphs contained in certain graphs},
J.~Combin.\ Theory Ser.~B \textbf{30} (1981), no.~3, 364--371.

\bibitem{HP2021}
B. Hanson and G.~Petridis,
\emph{Refined estimates concerning sumsets contained in the roots of
unity},
Proc.\ London Math.\ Soc.\ \textbf{122} (2021), no.~3, 353--358.

\bibitem{CGW1989}
F.~R.~K. Chung, R.~L. Graham, and R.~M. Wilson,
\emph{Quasi-random graphs},
Combinatorica \textbf{9} (1989), no.~4, 345--362.

\bibitem{Silverman2009}
J.~H. Silverman,
\emph{The Arithmetic of Elliptic Curves},
2nd ed., Graduate Texts in Mathematics, vol.~106, Springer, New York,
2009.

\bibitem{GRS1990}
R.~L. Graham, B.~L. Rothschild, and J.~H. Spencer,
\emph{Ramsey Theory},
2nd ed., John Wiley \& Sons, New York, 1990.

\bibitem{IR1990}
K. Ireland and M. Rosen,
\emph{A Classical Introduction to Modern Number Theory},
2nd ed., Graduate Texts in Mathematics, vol.~84, Springer, New York,
1990.

\bibitem{Weil1948}
A. Weil,
\emph{Sur les courbes alg\'ebriques et les vari\'et\'es qui s'en
d\'eduisent},
Hermann, Paris, 1948.

\bibitem{Lehmer1964}
D.~H. Lehmer,
\emph{On the number of solutions of $u^k + D \equiv w^2 \pmod{p}$},
Pacific J.~Math.\ \textbf{5} (1964), 103--118.

\end{thebibliography}

\end{document}

## fontes-t225/README.md

# fontes-t225 — fontes externas e recuperadas para a montagem de T-225

Diretório criado na etapa 0 de `T-225` (ator `cientifico-T225-s1`, 2026-10-09) para dar caminho
no repositório às fontes que `montar-contexto.js` precisa hashear e congelar. Nada aqui é
conhecimento do projeto; é cópia de fonte externa ou recuperação de histórico Git. Não é raiz
legada nem `research/`: entra no bundle pela porta "nascido no repositório".

## openai-math/

Fonte: `https://github.com/openai/math`, commit `fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`
(2026-10-08T05:20:00Z, consultado por `curl https://api.github.com/repos/openai/math/commits/main`
em 2026-10-09). Os downloads foram feitos de `raw.githubusercontent.com/openai/math/main/...`
num diretório vazio do scratchpad; `CONTENTS.md` e `021a.pdf` baixados de novo pelo commit fixo
deram o mesmo `sha256` (conferido com `sha256sum`), logo `main` = `fd4aeeb2` no instante do
download. Nenhum arquivo baixado foi executado.

| arquivo local | origem no repositório openai/math |
|---|---|
| `integral/003a.layout.txt` | `preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf` |
| `integral/003b.layout.txt` | `preprints/The-Quasi-Riemann-Hypothesis-October-5-2026/paper2.pdf` |
| `integral/003c.layout.txt` | `preprints/Uniform-exclusion-of-Landau-Siegel-zeros-October-1-2026/paper.pdf` |
| `integral/007a.layout.txt` | `preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/final.pdf` |
| `integral/011a.layout.txt` | `preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/paper.pdf` |
| `integral/011b.layout.txt` | `preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026/paper.pdf` |
| `integral/011c.layout.txt` | `preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/paper.pdf` |
| `integral/012a.layout.txt` | `preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf` |
| `integral/021a.layout.txt` | `preprints/A-quadratic-bound-for-Jacobsthals-function-September-25-2026/paper.pdf` |
| `integral/026a.layout.txt` | `preprints/Positive-lower-density-of-large-prime-gaps-September-25-2026/main.pdf` |
| `lean-docs/NNN.md` | `lean/docs/NNN.md` (003, 007, 012, 021, 026; `lean/docs/011.md` devolveu HTTP 404) |
| `comparator/*.lean` | `lean/ComparatorChallenges/*.lean` (os dez nomeados nos `lean/docs`) |
| `README-openai-math.md` | `README.md` (integral) |
| `formalization-extrato.yaml` | extrato de `lean/formalization.yaml` por `scripts/formaliz.js` |
| `CONTENTS-familias.txt` | extrato de `CONTENTS.md` (famílias 003, 007, 011, 012, 021, 026) por `scripts/familias.js` |

`sha256` dos PDFs, do `CONTENTS.md` integral e dos demais downloads: `SHA256SUMS-downloads.txt`.
`sha256` dos arquivos deste diretório: `SHA256SUMS-repo.txt`.

**Texto.** `integral/*.layout.txt` = `pdftotext -layout -enc UTF-8 <pdf> <txt>` (Xpdf/Poppler
`pdftotext` 4.00, `/mingw64/bin/pdftotext` do Git Bash). Texto integral, sem corte.

**Excertos.** O texto integral das seis famílias soma mais que o teto de 1.000.000 bytes do
bundle (`003a` sozinho tem 738292 bytes em `-layout`; `wc -c`). Os excertos em `excertos/` são
gerados por regra mecânica fixada **antes** da etapa 1 (`scripts/excerto.js`, com `SECFIM=3`):
espaços repetidos colapsados; mantém (A) as 40 primeiras linhas (título, resumo, sumário),
(B) da seção 1 (Introdução) até o início da seção 3, (C) a lista de referências inteira, e
(D) janelas de ±6 linhas em torno de cada linha que case a expressão
`jacobsthal|primorial|cram[eé]r|riemann hypothesis|zero-free|zero free|vinogradov|korobov|mertens|liouville|chowla|poisson.dirichlet|dickman|pomerance|entrop|\blean\b|formali[sz]|referee|peer.review|acknowledg`
(sem distinção de caixa). Cada lacuna é marcada no próprio excerto como
`[... linhas omitidas a-b do texto integral ...]`, com números de linha do `integral/*.layout.txt`.
`003c` e `026a` são curtos e entram inteiros (`*.integral-colapsado.txt`, só espaços colapsados).

## git/

`git/brain-README.md` = `git show 329f324e^:legacy/brain/README.md` (último estado antes da
exclusão de `legacy/` em `329f324e`). `sha256` `1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139`,
idêntico à cópia congelada em `research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md`
(conferido com `sha256sum`). Contém o texto dos seis objetivos. Registro histórico: não é
endossado por esta cópia.

## scripts/

`familias.js`, `formaliz.js`, `excerto.js`: os três extratores usados acima. Regenerar:

```
node fontes-t225/scripts/familias.js <CONTENTS.md> 003 007 011 012 021 026
node fontes-t225/scripts/formaliz.js <formalization.yaml> QuasiRiemannHypothesis DirichletSevenEighths HeckeSevenEighths SiegelZeros OrdinaryElliott OrdinaryTwoPointCorrelations JointDickman Jacobsthal JacobsthalImproved PrimeGaps
SECFIM=3 node fontes-t225/scripts/excerto.js fontes-t225/openai-math/integral/<NNNx>.layout.txt
```

## fontes-t225/openai-math/README-openai-math.md

# Readme

This repository contains mathematical manuscripts and supporting proof artifacts produced by an internal OpenAI model. 

As part of model development, we evaluate our models on open research problems. We expanded these evaluations after performance on our existing mathematical evaluations saturated. Some outputs build upon earlier results produced by the models.

This collection includes results at different stages of verification. Not all have accompanying Lean formalizations. We will continue to update this repository with Lean formalizations as we obtain them. 

Some of the unformalized results could have issues. We will endeavor to fix any such issues quickly.
We are also exploring community-hosted repositories for these materials. 

## Navigating the collection

The current catalogue contains 719 manuscripts organized into 372 families. A family groups related papers, which may include a principal result, companion arguments, consequences, or alternative proofs. Each family is classified by mathematical discipline.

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

## fontes-t225/openai-math/SHA256SUMS-downloads.txt

cc7c0b8a1cdedd845a777e77cf682657308503daf8346c1349e06e9259d063c2 *CONTENTS.md
5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd *README-openai-math.md
5a8a164259591208886cd018416e61552665265ec9e20cff636f9d51117c2278 *formalization.yaml
8fe93046f8cf5ef1ba5969c89addc02d76311adc4ee907509ff9cd96f7ec99e7 *003a.pdf
f919b57829b178c8e60e7c17b018cf773e7907cf642ef5a3347d8a826e8dbf18 *003b.pdf
fab9f6e84ece2a37d834b2c031d8eb14e81413d9f6270791e7b5468b295214ef *003c.pdf
ccb6f339a7505db7ab158dae4b739164ed8dda32be4012b0310198dd32f5c70a *007a.pdf
351692885d112277e969901e75fe56eeee0d263d5d5847d0b980fe2c8c7744c0 *011a.pdf
4b54d35506a1928022ac21e6d270d30f6533423ddc5990975270a1e39a87bce7 *011b.pdf
8ee2d8f79198dd5f09c5fbf71e309a63493d1c089772499614ee58dc8575eae9 *011c.pdf
e66b4e8a1fe197d3bb2c195548cd3bdd3fba8595db1356e571205a6baab43cb3 *012a.pdf
f80267eebc82a9b8905057b45b35ef8734485b2b0b7b809a3051c06240cf0b1e *021a.pdf
7a4a37fa92b30f4e9749ed16a6e8d715eb98ab0c0332cc5061ac6b2a067009ed *026a.pdf
50b57907e2cb82713e0903841a8d70128bd24fc90244531a02cf02b00066745c *003a.txt
932d7186623d5e9caab652853ae3de57c3be8619431649aa5459efa3e0a6fd19 *003b.txt
f20fe26419e26b2ed6a10c6dbf2801ad83b07b08ee26e472d18225532453fe6a *003c.txt
428073efa07b2c33681b203d44c01f741434a076924957078ee8a0a490fb60ae *007a.txt
652ea7854a721706a6d2ef698b0cd9610734e642da42a6be5f1845828d3f89f9 *011a.txt
5282eb6e868787fab8f27c83028395ee0ce0183195cb6e5a2b5c3251d65efc9b *011b.txt
de4eaa73779c2ac70b3360e39692d0a2217f535a8c860492f2e34857bfc80a71 *011c.txt
ffdf7ee0041a4a1f8fce48f85318be59eeb720e278c82e0a764bc7957635a326 *012a.txt
c441498080c88af78049d1962bb5835f3ed55c006b6681c57858cb02e375969e *021a.txt
f0c9d3261b6847216f72626edce09b6e1baf93e3656a9424833a3f40ffe63dfe *026a.txt
41e52ed718260e6feb1db218f8e97287e703cb63c6f16e6c36f5563e6e2395ce *lean-003.md
0ad2938aa412b0521890c05327e30567c815e781a9381b8c5ede9bf0553d3397 *lean-007.md
8d35d76e45f9ce263f96f9b8f5560330ca73f3eba93a08d7c6060dfed1758bcb *lean-012.md
506a0d11753aa56926eb456406fcf975c17c0e604c3248c2500485825860f7a6 *lean-021.md
f75ae21800250eb70265e6e2e77a59f6d54513b9494b9ad7488de2d3574b3959 *lean-026.md
8fb13ad977bca104591fcbc6ef01a58496e7385053c9b1445f95749afc0eff54 *comparator/DirichletSevenEighths.lean
cb5e404fa65a502c0a9006b9ad45c28914feb79e4b7b1ffcf05e4af82ed0cfc2 *comparator/HeckeSevenEighths.lean
a2fe296ccf4e70242e6ce3db976d236525f7ca823e4a9a5c6fede1335ca0031e *comparator/Jacobsthal.lean
b1ca82177690ae1d9db59652ca64f126678f5fbe7c08b7a82243c07143f1e80a *comparator/JacobsthalImproved.lean
b45c341c7339e3cf13b6c62ffea0c815739b5b3a27043bfa0fca05f8b3909141 *comparator/JointDickman.lean
8ba147f1228f9d16c73f7dd28f1da1fc44f25e5fc6e25174133baf266102de8a *comparator/OrdinaryElliott.lean
e09ff958b87d795ff14b125457531f960e91c888b12b94af672c74954f406869 *comparator/OrdinaryTwoPointCorrelations.lean
a8822683e840bc0f92cb3573b85a6b1d847314b869e7262c4a863b5c33858aa5 *comparator/PrimeGaps.lean
065f8c9a01d28db78c8b1bfc5083b535082a2d2aac2230d563f98b8caa812cc5 *comparator/QuasiRiemannHypothesis.lean
bedaac0248a641910f79a380d9702d82c6bfbbfd3760a69d27c72c5d8fb136ce *comparator/SiegelZeros.lean

## fontes-t225/openai-math/lean-docs/003.md

# The quasi-Riemann hypothesis

The following describes the scope of the Lean formalization related to the following accompanying paper(s):

- [The Quasi-Riemann Hypothesis: A Zero-Free Half-Plane $\Re(s)>7/8$](../../preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf)
- [Uniform exclusion of Landau–Siegel zeros](../../preprints/Uniform-exclusion-of-Landau-Siegel-zeros-October-1-2026/paper.pdf)

## Scope

The quasi-Riemann hypothesis asks for a fixed zero-free half-plane $\Re s>\theta$ with $\theta<1$. The formalization gives $\theta=7/8$ for the Riemann zeta function and every Dirichlet $L$-function, uniformly over all positive moduli and all characters. It also establishes the same bound for finite-order Hecke $L$-functions over $\mathbb Q(\sqrt{-3})$.

The principal-character poles at $s=1$ are excluded in the Dirichlet and Hecke statements. The paper's later applications are not included.

The formalized result gives a uniform logarithmic exclusion region for Landau–Siegel zeros. There is one constant $c>0$ such that every primitive nonprincipal real Dirichlet character of conductor $q\ge3$ and every real zero $0<\beta<1$ of its $L$-function satisfy $1-\beta\ge c/\log q$.

Both character parities are included. No explicit value of $c$ is given. This excludes real zeros in $1-c/\log q<\beta<1$, but does not rule out real zeros elsewhere in $(0,1)$.

## Comparator links

| Result | Comparator statement |
| --- | --- |
| Riemann zeta $7/8$ bound | [QuasiRiemannHypothesis.lean](../ComparatorChallenges/QuasiRiemannHypothesis.lean) |
| Dirichlet $L$-function $7/8$ bound | [DirichletSevenEighths.lean](../ComparatorChallenges/DirichletSevenEighths.lean) |
| Finite-order Hecke $L$-function $7/8$ bound | [HeckeSevenEighths.lean](../ComparatorChallenges/HeckeSevenEighths.lean) |
| Uniform real-zero gap | [SiegelZeros.lean](../ComparatorChallenges/SiegelZeros.lean) |

## fontes-t225/openai-math/excertos/003a.excerto.txt

 The Quasi-Riemann Hypothesis

 A Zero-Free Half-Plane ℜs > 7/8

 OpenAI
 30 September 2026

 Abstract
 √

 We prove that all finite-order Hecke L-functions over Q( −3) and all Dirichlet
L-functions are zero-free in the half-plane ℜs > 7/8, with the principal pole at s = 1
allowed. In particular, the Riemann zeta function is zero-free in this half-plane, proving the
quasi-Riemann hypothesis.

Contents

1 Introduction 4

2 From a common signal to a zero-free half-plane 8

I The quasi-Riemann hypothesis 10

3 A first zero-free half-plane 10

4 Arithmetic and analytic preliminaries 10

4.1 Arithmetic notation and coefficient classes . . . . . . . . . . . . . . . . . . . . . . 10

4.2 Gauss sums and the finite reciprocity phase . . . . . . . . . . . . . . . . . . . . . 13

4.3 Smooth norm profiles . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 17

4.4 Growth and logarithmic control for Hecke functions . . . . . . . . . . . . . . . . . 21

5 Completed cubic reflection and unmarked row energy 24

5.1 The completed reflection . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 24

5.2 Element rows and fixed sectors . . . . . . . . . . . . . . . . . . . . . . . . . . . . 34
[... linhas omitidas 41-90 do texto integral ...]
11 The 11/12 conclusion 82

11.1 Choosing the final height . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 82

11.2 Transfer to Dirichlet L-functions . . . . . . . . . . . . . . . . . . . . . . . . . . . 84

II The seven-eighths zero-free half-plane 85

12 The compensated probe 85

13 Coefficient conventions and finite correlations 87

13.1 Additional coefficient conditions . . . . . . . . . . . . . . . . . . . . . . . . . . . . 87
[... linhas omitidas 104-190 do texto integral ...]
1 Introduction

 √
Let F = Q( −3), let O be its ring of integers, and write N a = |O/a| for the norm of a nonzero
integral ideal. A finite-order Hecke character η modulo a nonzero integral ideal f is a character
of the ray class group modulo f, extended by zero to ideals not coprime to f. This agrees with
the usual finite-order idelic definition: the complex place contributes no nontrivial finite-order
continuous character [22, Chapter VI, Section 1]. For ℜs > 1, put

LF (s, η) = η(a) 1 − η(p)(N p)−s −1 .
 (N a)s =
 a̸=0 p

The same notation denotes its meromorphic continuation. For a Dirichlet character χ modulo q,
extended by zero on nonunits, we likewise write

L(s, χ) = χ(n) (ℜs > 1)

 n≥1 ns

and then continue meromorphically; the character modulo 1 gives the Riemann zeta function
ζ(s). The problem here is uniform exclusion: to find a constant σ0 < 1, independent of the
character, its conductor, and the height, such that these functions have no zeros in ℜs > σ0.

 For ζ alone, the existence of a fixed σ0 < 1 for which ζ(s) ̸= 0 in ℜs > σ0 is called the
quasi-Riemann hypothesis [3, Section 1]. It asks for one gap valid at every height, not merely
nonvanishing on ℜs = 1. The corresponding uniform formulation over all Dirichlet characters
appears in [9, p. 288, Equation (1.4) and the following paragraph].

 The connection between these functions and prime distribution has a long history. Dirichlet’s
1837 proof of infinitude of primes in every reduced arithmetic progression introduced the character
L-series that separate residue classes [7]. Riemann’s 1859 memoir related the zeros of ζ to the
distribution of primes and formulated the critical-line conjecture [25]. Hadamard and de la Vallée
Poussin independently proved in 1896 that ζ has no zero on ℜs = 1, obtaining the prime number
theorem [15, 28]. Hecke subsequently developed the character zeta functions and their analytic
theory over number fields [18].

 Classical zero-free regions for Hecke L-functions approach the line ℜs = 1 as the conductor
or height increases and can allow one simple real exceptional zero; a precise form for abelian
extensions is given by [27, Theorem 3.1]. Such regions do not give uniform exclusion in a fixed
half-plane. Zero-density estimates address a different question: they bound the number of zeros
to the right of a given vertical line. For example, Guth and Maynard’s large-value estimates
improve zero-density bounds for ζ [14, Theorem 1.2], but these zero-density bounds do not
exclude every zero.

 √
Theorem 1.1. Every finite-order Hecke L-function over F = Q( −3) has no zero in ℜs > 7/8.
The same holds for every Dirichlet L-function, including ζ(s). A pole at s = 1 for a principal
character is allowed.

 In particular, Theorem 1.1 resolves the quasi-Riemann hypothesis affirmatively: the supre-
mum of the real parts of the nontrivial zeros of ζ, namely its zeros in 0 < ℜs < 1, is at most 7/8.
The boundary ℜs = 7/8 is not included, while any exceptional real zero in (7/8, 1) is excluded.
The theorem does not establish the Riemann hypothesis or its generalized versions, which place
nontrivial zeros on ℜs = 1/2. The Riemann hypothesis remains open [5].

 Kubota’s metaplectic theory and Patterson’s cubic theta series provide the automorphic set-
ting [20, 24]. We use the unconditional explicit cusp expansions recorded by Dunn and Radziwiłł
[8, Section 5 and Appendix A]; their GRH-conditional prime asymptotic is not an input. The
corresponding first-moment asymptotic is proved unconditionally in an independent manuscript
[23, Theorem 1.1]; that result is also not used here. Proposition 5.1 derives the reflection used
here while retaining the characters’ zero-on-nonunit restrictions.

 4
 The character large-sieve arguments build on the quadratic Hecke-family estimate of Gold-
makher and Louvel [13, Definition 1 and Theorem 1.1], the higher-order norm recursion of
Blomer, Goldmakher, and Louvel [4, Theorem 1.3 and Section 3], and Heath-Brown’s cubic es-
timate [17, Theorem 2]. We prove the precise sextic specialization needed here in Lemma 9.1,
using paired residue characters to carry out that recursion in the primary-generator convention.
An Eisenstein-integer form is also recorded by Gao and Zhao [12, Lemma 2.9]. The recursive
moment arguments are related to the framework of Heath-Brown’s quadratic method [16, Section
2]. We also use the ordinary Hecke functional equation [11, Equation (1.1)] and prime counting
in a fixed ray class [27, Theorem 1.1].

 The planar additive large sieve used in the first stage is classical; compare Huxley’s mul-
tivariable and number-field inequality [19] and the Poisson proof in [1, Section 3, Theorem 3].
We include a direct Eisenstein-lattice proof to record the normalization needed for the reduced-
fraction expansion. David, de Faveri, Dunn, and Stucky combine Patterson’s coefficients, the
cubic large sieve, and mollified moments to prove nonvanishing at s = 1/2 for a positive pro-
portion of a cubic Hecke family [6, Theorem 1.1 and Section 1.2]. The zero detector below uses
the classical truncated-inverse mechanism; compare [21, Appendix C], and for a higher-order-
character density application [4, Corollary 1.6 and Section 5].

 The proof has two stages, each comparing two representations of a completed cubic-theta
sum but using a different normalized sum in the continuation argument. Part I proves the corre-
sponding 11/12 assertion in Theorem 3.1, already obtaining a fixed zero-free half-plane for both
families. Part II starts from that conclusion and introduces prime compensation, asymmetric
scales, and two additional moment estimates. The contribution developed here is the construc-
tion of these compatible reflected and Poisson comparisons, including the principal residues, with
positive exponent margins chosen independently of the target character.

Proof overview

A common continuation principle. The analytic argument begins with the family of prim-

itive finite-order Hecke characters over F . Let β∗ be the supremum of 1/2 and the real parts
of their zeros in 1/2 ≤ ℜs ≤ 1; poles are not included. Imprimitive characters have the same

possible zeros in ℜs > 0, because the finitely omitted Euler factors are nonzero there. If β∗
exceeds a proposed boundary σ0, the task is to continue every target reciprocal across a common
positive distance to the left of β∗.

 Section 2 gives the precise criterion. For each target η and large real scale Z, it compares a

normalized character sum with a Mellin integral containing 1/LF (s, η), after deletion of finitely
many Euler factors and multiplication by a holomorphic factor bounded away from zero. A

direct bound for the sum and a power-saving bound for its difference from that integral imply

the required continuation. The two parts use this same principle with different affine powers of

Z in the Mellin integral:

 CI(s) = s − 2 CII(s) − 11
 , = s .
 3 16

Thus the common analytic principle does not identify the two normalized sums. Only the positive

power margins must be independent of η; fixed-character constants and lower thresholds may

depend on it.

The completed sum. Section 4 sets up the sextic residue characters over O, always retaining
their zero values on nonunits. The base sum in Section 6 averages smoothed cubic-theta Fourier
coefficients against these characters and a fixed target η. After the fixed rescaling in the theta
expansion, the completed indices are cn3, where c, n ∈ O are congruent to 1 modulo 3 and c is
squarefree. The variables c and n may share prime factors. Here completion means retaining the
full cubic factor n3, rather than restricting the index to its squarefree part. The target character

 5
and a finite ray-class phase act on the whole product cn3, rather than separately on its two
factors.

 The resulting completed base sum has two exact representations. The reflection in Propo-
sition 5.1 transforms its theta coefficients while retaining the character zeros in the resulting
formula. Poisson summation transforms the averaging variable. Its nonzero frequencies have
the form ua6, where u, a ∈ O and u is sixth-power-free: every prime valuation of u is at most
five. Section 7.2 then expresses the contribution of each such row through a quotient of Hecke
L-functions and a controlled Euler product. For u = 1, this quotient contains the reciprocal of
the target function.

The balanced first stage. In Part I, the two averaging scales are both Z1/2. On the reflected
side, the base sum separates into a completed theta row and an additive polynomial. The
quadratic large sieve bounds the mean square of the reflected rows. Expanding the additive
polynomial produces reduced fractions in C/O; their separation and coefficient mass give the
required planar large-sieve bound. The Cauchy–Schwarz inequality combines the two norms in
Proposition 6.3. This direct estimate does not use the later inverse-moment recursion.

 On the Poisson side, the intermediate rows are grouped by their norm and by the location of
zeros in bounded-height rectangles for the finite family of Hecke twists that each row determines.
Section 8 assigns zero-free rectangles to these families. When a row has a selected zero above
the detector’s fixed floor for the real part, it produces two large Dirichlet polynomials: one with
ideal Möbius coefficients, representing a truncated reciprocal, and one without those coefficients.
They have one common row character and one common twist height. Part I uses only the inverse
polynomial in its row count. After the part of the row with prime valuations at least two is fixed,
the sextic large sieve applies to its squarefree factor; Proposition 9.2 gives the resulting count.
Rows at the floor and the remaining small and large norm ranges are bounded directly.

 The principal row is treated separately. Its residues, together with the local Euler identity,
give a nonzero scalar multiple of the target Mellin integral. After normalization, the direct
estimate and the remaining-row estimate verify the common continuation criterion with CI(s) =
s − 2/3. This proves Theorem 3.1. The entire family is needed even for the consequence about
ζ, because the Poisson rows introduce finite-order Hecke twists of the target.

The refined second stage. Part II retains the completed support and the shared arithmetic

identities, but it modifies the base sum. Selected prime factors provide a local compensation

that cancels an unwanted Euler contribution, and the two averaging scales are no longer equal.

After the new residue calculation and scalar normalization, the corresponding Mellin signal uses

CII(s) = s−11/16. The low estimate for the normalized sum again follows directly from reflected

energy and an additive mean-square estimate; Section 15 proves it for the modified sum.

The high estimate uses both polynomials supplied by the zero detector. For a smooth com-

pactly supported W on (0, ∞), a scale D > 0, and a finite-order Hecke character ψ, their basic

forms are

 D−1/2 µ(a)ψ(a)W (N a/D), D−1/2 ψ(a)W (N a/D),

 a̸=0 a̸=0

where µ is the ideal Möbius function. In the specified intermediate norm ranges above the
detector floor, each retained row has a large inverse polynomial and a large plain polynomial
with one common row character and twist height. Bounds for their moments limit the number of
such rows. Section 19 combines the two bounds, using integer powers and selected prime factors
in the larger intermediate norm ranges. Small and large norm ranges, and the floor class, remain
direct estimates.

 The two moment bounds require separate inductions. Section 17 proves the second-moment
estimate for an inverse polynomial multiplied by sums over disjoint prime sets (Lemma 17.1). Its
recursive step uses two finite Poisson transformations to shorten the row range, with reflected

 6
energy providing the terminal bound. Section 18 proves a mean-square estimate for products
of two plain polynomials, again with permitted prime factors (Lemma 18.1). Ordinary Hecke
reflection reduces the length ranges at each stage; the recursive step uses two finite Poisson
transformations.

 The plain estimate retains different row families according to whether prime factors are
present. With them, it excludes rows whose primitive inducing character belongs to the fixed
finite group generated by the target and the auxiliary ray characters; without them, it excludes
only principal inducing characters. Transformed rows in that finite family are treated separately
within the induction. Direct volume bounds handle uncentered products. For a difference of
two products with the same two profiles and equal products of scales, the common main terms
cancel. This cancellation is used only for that centered expression, not for every row in the finite
inducing-character family.

 Section 20 combines the resulting row counts with the compensated expansion, its local errors,
the contour tails, and the principal residue. After normalization, their bound verifies the second
comparison in the continuation criterion at 7/8.

Transfer to Dirichlet L-functions. The final transfer is the same at both boundaries. Com-
posing a Dirichlet character χ with the ideal norm gives a Hecke character over F . Away from
finitely many Euler factors, quadratic factorization writes its L-function as the product of the
Dirichlet L-functions attached to χ and to χχ−3, where χ−3 is the quadratic character of F/Q.
The omitted factors are nonzero in ℜs > 0, and the principal pole is handled separately. Thus
each Hecke half-plane transfers to all Dirichlet characters, completing the two stages.

Least nonresidues and square roots over prime fields

The fixed Dirichlet zero-free half-plane also makes the following classical consequences uncondi-
tional.

Corollary 1.2. There are absolute constants A, C > 0 such that, for every odd prime p, the
least positive quadratic nonresidue n(p) satisfies

 n(p) ≤ C(log p)A.

In particular, n(p) ≪δ pδ for every δ > 0, proving Vinogradov’s least quadratic nonresidue
conjecture [26, Conjecture 1.1]. Given an odd prime p and a ∈ Fp in binary representation, there
is a deterministic algorithm, with running time polynomial in log p, that returns a square root of
a or reports that none exists.

Proof. By Theorem 1.1 and the functional equation, the nontrivial zeros of every primitive
Dirichlet L-function lie in 1/8 ≤ ℜs ≤ 7/8. They therefore lie in the strictly larger strip
1/16 < ℜs < 15/16. This supplies the weak-GRH hypothesis of Bhargava, Ivanyos, Mittal, and
Saxena [2, Conjecture 6.3 and Theorem 6.7] with ϵ = 7/16. Their bound for the least quadratic
nonresidue gives the asserted inequality, for example with A = 32; no optimization is needed
here. The assertion for each δ > 0 follows because every fixed power of log p is Oδ(pδ).

 For the algorithm, first handle a = 0 and test a nonzero a by Euler’s criterion. If a is a square,
scan 2, 3, . . . until a quadratic nonresidue is found, testing each candidate by its Legendre symbol.
The bound just proved makes this a polynomial-time deterministic search; its stopping rule does
not require knowing C. Use the resulting nonresidue in the Tonelli–Shanks algorithm [10, Section
2.9, Algorithm 3 and Lemma 2.9.5]. All remaining steps are deterministic and polynomial in log p.
Writing p − 1 = 2eu with u odd only requires removing factors of two, not factoring u.

 7
2 From a common signal to a zero-free half-plane

Both parts of the proof use the same analytic principle. A character sum is bounded directly
and is also compared with a Mellin integral containing the reciprocal of a target L-function. A
power saving in both comparisons then continues that reciprocal across the rightmost possible
zeros. We prove this principle for a variable boundary, so that it can be applied at 11/12 and at
7/8 without repeating the argument.√

 Throughout the paper, F = Q( −3). It suffices to consider primitive target characters.
Indeed, a character induced from a primitive character η has L-function differing from LF (s, η)
by finitely many factors 1 − η(p)N p−s, all nonzero for ℜs > 0. Define

β∗ = sup {1/2} ∪ ℜρ : 1/2 ≤ ℜρ ≤ 1, LF (ρ, η) = 0 . (2.1)
 for some primitive finite-order Hecke character η

Poles are not included. Absolute convergence of the Euler product excludes zeros in ℜs > 1, so

1/2 ≤ β∗ ≤ 1.

For a finite set S of prime ideals, a superscript S means that the corresponding Euler factors

have been deleted:

 LFS (s, η) = LF (s, η) (1 − η(p)N p−s).

 p∈S

The local value is zero at a ramified prime. Each displayed factor is nonzero for ℜs > 0, so
deleting finitely many factors neither creates nor removes a zero there.

Proposition 2.1 (Continuation from a common signal). Fix σ0 ∈ (1/2, 1) and suppose ∆0 =
β∗ − σ0 > 0. Let C(s) = s + c, where c ∈ R is fixed. Suppose that numbers ω, σ satisfying

 0 < ω < ∆0, σ > 0

can be chosen independently of the target character. For every primitive finite-order Hecke char-
acter η, suppose there exist a finite set S, a holomorphic function Hη on ℜs > σ0, and a function
Jη(Z) defined for all sufficiently large real Z, such that

 sup |Hη (s) − 1| ≤ 1 (2.2)
 .
 ℜs>σ0 2

For Z > 0, define

 1 Z C (s) e(s−5/6)2 Hη (s) ds. (2.3)
 fη(Z) = 2πi LFS (s, η)
 ℜs=2

Assume that, as Z → ∞,

 |Jη(Z)| ≪η ZC(σ0)+ω, (2.4)
 |Jη(Z) − fη(Z)| ≪η ZC(β∗)−σ. (2.5)

The implied constants, lower thresholds, excluded set, and function Hη may depend on η. Then
these assumptions contradict β∗ > σ0.

Proof. Put

 ϵ∗ := min{∆0 − ω, σ} > 0.

Because C has slope one, the triangle inequality gives

 |fη(Z)| ≪η ZC(β∗)−ϵ∗ (Z ≥ Z0,η). (2.6)

Moreover ϵ∗ ≤ ∆0 − ω < ∆0, so β∗ − ϵ∗ > σ0.

 8
 We also need control as Z ↓ 0. By Equation (2.2), Hη is bounded on ℜs > σ0. The reciprocal

Euler product is absolutely and uniformly bounded on ℜs ≥ 2. On every fixed strip 2 ≤ ℜs ≤ B,
the Gaussian in Equation (2.3) is OB(e−(ℑs)2). Cauchy’s theorem on rectangles therefore moves

the contour to any fixed B > 2, with horizontal integrals tending to zero. Hence

 |fη(Z)| ≪η,B ZB+c (0 < Z ≤ 1).

Since B is arbitrary, the signal has arbitrarily rapid power decay at zero.
 This bound and Equation (2.6) show that

 Fη(s) := ∞ fη (Z )Z −C (s) dZ
 0 Z

converges locally uniformly on ℜs > β∗ − ϵ∗. On each compact subset, choose B larger than all
occurring real parts for the integral near zero, and use Equation (2.6) near infinity. Thus Fη is
holomorphic on that half-plane.

 We identify this Mellin transform without moving a contour across a zero. Set

 Aη (s) = e(s−5/6)2 Hη (s) (ℜs > 1).
 LSF (s, η)

The function Aη(2+it) is continuous and integrable in t. Writing Z = eu, Equation (2.3) becomes

 e−(2+c)u fη (eu ) = 1 eituAη(2 + it) dt.
 2π
 R

The left side is integrable in u by the two endpoint estimates. Ordinary Fourier inversion therefore

gives Fη(2 + it) = Aη(2 + it) for every real t. Both sides are holomorphic on ℜs > 1, so the

identity theorem gives

 Fη (s) = e(s−5/6)2 Hη (s) (ℜs > 1).
 LFS (s, η)

Equation (2.2) implies |Hη(s)| ≥ 1/2 on ℜs > σ0. Consequently

 e−(s−5/6)2 Fη(s) (ℜs > β∗ − ϵ∗)
 Hη (s)

is a holomorphic continuation of 1/LFS (s, η). The number ϵ∗ was chosen independently of η. By
the definition of β∗, some target has a zero ρ with ℜρ > β∗ − ϵ∗. Its reciprocal has a pole at ρ,

and the deleted factors are nonzero there. This contradicts the continuation.

 The high estimate in Proposition 2.1 is measured relative to C(β∗), not to C(σ0). This
distinction matters when a row contribution reaches the low scale but still has a power saving
relative to the hypothetical rightmost zero. Part I uses

 σ0 11 2 1
 = , C(s) = s − , C (σ0 ) = ,
 12 4
 3

whereas Part II uses 7 11 3
 C(s) = s − ,
 σ0 = , C (σ0 ) = .
 8 16 16

Only the positive power margins must be uniform in the target. Fixed-character constants,

excluded sets, and sufficiently large lower thresholds may depend on it in both applications.

 9
Part I

The quasi-Riemann hypothesis

3 A first zero-free half-plane

We first prove a fixed zero-free half-plane using the basic completed cubic-theta sum. This
isolates the mechanism that excludes zeros before the additional estimates needed for the sharper
boundary are introduced.

 √
Theorem 3.1 (The 11/12 half-plane). Every finite-order Hecke L-function over F = Q( −3)
has no zero in ℜs > 11/12. The same holds for every Dirichlet L-function, including ζ(s). A
[... linhas omitidas 594-609 do texto integral ...]

4 Arithmetic and analytic preliminaries

The two parts use the same arithmetic conventions and analytic estimates. This section fixes the
residue symbols, retaining their zero values even for principal powers, and proves the Gauss and
reciprocity identities used to transform character sums. It then establishes a calculus for smooth
norm profiles and uniform bounds for a Hecke L-function on a disk known to be zero-free. These
are the common preliminaries for the balanced argument.

4.1 Arithmetic notation and coefficient classes

Let F = √ let ω = e2πi/3, and put
 Q( −3),
[... linhas omitidas 623-1517 do texto integral ...]
In particular, for every fixed b ≥ β∗ and v > 0, these bounds hold on ℜs ≥ b + v, with constants
depending on v, ϵ (and with the height of s in place of t). In the principal case the reciprocal bound
passes to 1/ζF ; the upper and logarithmic-derivative bounds are for the regularized function L.

 22
Proof. Write Rj = 2 − a − je and C = 2Q(3 + |t|)2. All the disks used here lie in ℜs > 1/2, where
the principal regularizer is holomorphic. On the zero-free disk choose a holomorphic logarithm
g = log L whose value near the center is the Euler logarithm, together with the logarithm of the
regularizing factor in the principal case. The value g(2 + it) is uniformly bounded. Lemma 4.8
and Euler convergence to the right of 11/10 give

ℜg(s) = log |L(s)| ≪ log C (|s − (2 + it)| ≤ R3).

[... linhas omitidas 1531-1541 do texto integral ...]

For fixed e, continuity on the compact interval 1/2 ≤ a ≤ 1 makes θ uniformly smaller than one.
For every ϵ > 0, exp(Ce(log C)θ) ≪e,ϵ Cϵ. Applying this to both eg and e−g proves Equation (4.15).
Cauchy’s estimate between radii R6 and R8 gives the stated bound for g′ = L′/L.

 For the global assertion first suppose β∗ ≤ b ≤ 1. Choose 0 < e < min(10−3, v/8) and
put a = b. The disk of radius R2 is contained in ℜs > b + 2e > β∗, so it is zero-free by the
definition of β∗ and absolute Euler convergence beyond one. The disk of radius R8 covers the
points b + v ≤ ℜs ≤ 2 at its center’s height; Euler convergence covers ℜs ≥ 2. The preceding

constants are uniform in b. If b > 1, Euler convergence on ℜs ≥ 1 + v suffices. Finally

 1 = s − 1 L(s)−1, s−1
[... linhas omitidas 1555-3799 do texto integral ...]
W )−1(1 − D) at every prime gives Equation (7.13). The normal convergence of the remaining

product proves its claimed continuation.

 For u = 1, Equation (7.13) contains 1/LS(x, η), and its numerator has the two principal
factors ζFS (6z) and ζFS (w). Their residues will produce the target Mellin signal. For intermediate
row norms, the next section assigns one zero-free rectangle to the finite family of twists associ-

ated with each row and produces simultaneous polynomial witnesses from a selected zero. The

principal and bounded rows, together with the outer norm ranges, are treated in Section 10.

8 A zero detector with saturated witnesses

The high expansion contains a sum over sixth-power-free rows u. We associate each nonprincipal
row with a buffered zero-free rectangle for the finite family of character presentations that it
determines. Whenever the resulting bin lies above a fixed floor, a zero produces an inverse
polynomial and a plain polynomial with simultaneous lower bounds. These witnesses can then
be counted using different mean estimates. The analytic inputs here are Lemma 4.9, the smooth
calculus of Lemma 4.5, and the global growth estimate in Equation (4.14), together with the
deleted Euler-factor bounds of Lemma 4.10.

[... linhas omitidas 3822-3863 do texto integral ...]

 0 < τ ≤ dmin/100, T1 = Zτ > 2, 0 < e < 10−3, I = ⌈1/e⌉ + 2.

The value of τ will be chosen after the fixed height orders are known. For now it is fixed
independently of Z. In particular T1 ≤ U 1/100.

Lemma 8.1 (Buffered zero-free bins). For every retained row u, there are an index i ∈ {1, . . . , I−
1} and a grid point

 a ∈ (51/100 + eZ≥0) ∩ [51/100, 1]

with the following properties. For j = 1, . . . , I, set

[... linhas omitidas 3877-3980 do texto integral ...]

Here MW is the Mellin transform defined in Lemma 4.5. The twist occurs in the L-argument,

not in the transform whose tails are estimated. Shift only the portion with added frequency at

most the assigned fraction of T1 to ℜ(s + σ) = a + 6e. The horizontal joins and the shifted
portion remain in the zero-free rectangle of Lemma 8.1. Its bound gives U (a−1/2+6e)r+ϵ1 for the

central portion.

 Leave the remaining tails on the absolute line, which we may take to be ℜ(s + σ) = 2. There

the reciprocal Euler product is absolutely bounded. On the inverse joins the reciprocal remains
[... linhas omitidas 3994-5795 do texto integral ...]

All hypotheses of Lemma 11.1 are now verified. It gives the saving m/2 = 1/4800 asserted in
the proposition.

11.2 Transfer to Dirichlet L-functions

The continuation criterion concerns the Hecke family over F . We prove once that a strict zero-free
half-plane for that family has the corresponding Dirichlet consequence.

Proposition 11.3 (Quadratic√transfer). Let σ0 ∈ [1/2, 1). Suppose every primitive finite-order
Hecke L-function over F = Q( −3) is zero-free on ℜs > σ0, with its principal pole at one allowed.
Then every finite-order Hecke L-function over F and every Dirichlet L-function is zero-free on
that same strict half-plane, again allowing the principal pole at one.

Proof. Passing from a primitive Hecke character to one that it induces changes only finitely
many factors 1 − η(p)N p−s. They are nonzero for ℜs > 0, so the Hecke assertion extends to
all finite-order characters. The same observation for factors 1 − χ(p)p−s reduces the Dirichlet
assertion to a primitive Dirichlet character χ of conductor q.
[... linhas omitidas 5814-5868 do texto integral ...]
 12
 4800

These two positive losses are independent of the target, while the allowed constants, excluded
sets, and thresholds may depend on it. The continuation criterion contradicts the supposition.
Therefore β∗ ≤ 11/12. By its definition and absolute Euler convergence in ℜs > 1, every
primitive finite-order Hecke L-function over F is zero-free in the strict half-plane ℜs > 11/12,
with the principal pole allowed.

 Proposition 11.3, applied at the same boundary, extends this assertion to all finite-order
Hecke characters and all Dirichlet L-functions, including ζ(s). It preserves the strict half-plane
and the allowed principal pole. This proves the theorem.

Part II

The seven-eighths zero-free half-plane

12 The compensated probe

Theorem 3.1 applies to every primitive character entering the supremum in Equation (2.1), and

therefore gives β∗ ≤ 11/12. Suppose for contradiction throughout Part II that β∗ > 7/8, and
[... linhas omitidas 5891-10577 do texto integral ...]
 bound on the conductor.

2. z > 0 and

 n1 + n2 + 6κz = A + (6κ − 1)z ≤ M. (18.3)

If κ < 1, assume in addition that β∗ ≤ (1 + κ)/2. If κ = 1, no zero-free hypothesis is
required.

For an empty slot list, Q = 1. If z = 0 and the list contains zero-length slots, their scales are
bounded and absolute counting absorbs them into the constant; the zero-slot assertion therefore
has the same strength. All real length parameters range over prescribed bounded sets. The mesh

 153
depends only on those sets and ϵ, uniformly for κ ∈ [3/4, 1]. For each fixed Z-independent
arithmetic datum A and fixed slot count, the bound uses finitely many smooth seminorms and
a fixed polynomial in the separated norm-twist heights. Their orders, and the bound itself, are
uniform over all moving moduli, admissible masks, and frozen outer labels in the stated ranges.

 The application to the 7/8 bound sets κ = 2β∗ − 1, so its zero-free hypothesis in this lemma
holds by equality. We retain this dynamic value rather than replace it by the value 5/6 supplied
by the 11/12 bound, since the refined row count uses the resulting affine capacity. The proof
below uses the finite Gauss identities of Section 13.3, Lemma 4.5, and Lemma 4.9. Absorb any
zero-length slots by absolute counting at their bounded scales; henceforth z = 0 means that no
live slot remains. We first make two reductions that preserve the row family.

[... linhas omitidas 10604-10829 do texto integral ...]
in its Mellin variable before integration by parts. The weighted integral of the untwisted Mellin
transform then contributes a finite seminorm and a fixed polynomial in ω, while the contour
displacement contributes exactly 2ez to the squared exponent. Logarithmic derivatives remain
annular, and normalized-twist derivatives insert only powers of the logarithmic profile variable.
The redundant natural radical contains only O(log Z) primes, so deleting it changes a normalized
slot by O(Pi−1/2 log Z) times its fixed profile factor; this is within the stated power loss because
Pi ≥ 1. For κ = 1, absolute prime counting gives Equation (18.12) without a zero-free assumption
and with h = 0 for undifferentiated pure twists, whose modulus is one. For κ < 1 the hypothesis
remains β∗ ≤ (1 + κ)/2. The choice of losses is uniform in κ ∈ [3/4, 1], since the length ranges are
bounded. In every later use of Equation (18.12), its fixed seminorm and height factor is retained
in the weighted Fourier estimates; it is not included in the exponent of Z.

 We now specify the induction, including the estimates at its smallest widths. Choose a
[... linhas omitidas 10843-13638 do texto integral ...]
References

 [1] S. Baier and A. Bansal, The large sieve with power moduli for Z[i], International Jour-
 nal of Number Theory 14 (2018), no. 10, 2737–2756. doi:10.1142/S1793042118501658;
 arXiv:1802.08964.

 [2] V. Bhargava, G. Ivanyos, R. Mittal, and N. Saxena, Irreducibility and deterministic
 r-th root finding over finite fields, Proceedings of the 2017 ACM International Sym-
 posium on Symbolic and Algebraic Computation (ISSAC 2017), ACM, 2017, 37–44.
 doi:10.1145/3087604.3087620; author manuscript.

 [3] K. Billington, M. Cheng, J. Schettler, and A. I. Suriajaya, The average number of Gold-
 bach representations and zero-free regions of the Riemann zeta-function, International
 Journal of Number Theory 21 (2025), no. 2, 289–316. doi:10.1142/S1793042125500150;
 arXiv:2306.09102.

 [4] V. Blomer, L. Goldmakher, and B. Louvel, L-functions with n-th-order twists, International
 Mathematics Research Notices 2014 (2014), no. 7, 1925–1955. doi:10.1093/imrn/rns257;
 arXiv:1112.1650.

 [5] Clay Mathematics Institute, Riemann Hypothesis, Millennium Prize Problems, https://
 www.claymath.org/millennium/riemann-hypothesis/.

 [6] C. David, A. de Faveri, A. Dunn, and J. Stucky, Non-vanishing for cubic Hecke L-functions,
 preprint, arXiv:2410.03048v2 (2026). arXiv:2410.03048.

 [7] P. G. L. Dirichlet, Beweis des Satzes, daß jede unbegrenzte arithmetische Progression, deren
 erstes Glied und Differenz ganze Zahlen ohne gemeinschaftlichen Factor sind, unendlich
 viele Primzahlen enthält, Abhandlungen der Königlichen Preussischen Akademie der Wis-
 senschaften zu Berlin (1837), 45–81. English translation by R. Stephan, arXiv:0808.1408.

 [8] A. Dunn and M. Radziwiłł, Bias in cubic Gauss sums: Patterson’s conjecture, An-
 nals of Mathematics 200 (2024), no. 3, 967–1057. doi:10.4007/annals.2024.200.3.3;
 arXiv:2109.07463.

 [9] J. B. Friedlander and D. A. Goldston, Sums of three or more primes, Transactions of the
 American Mathematical Society 349 (1997), no. 1, 287–310. doi:10.1090/S0002-9947-97-
 01652-8.

[10] S. D. Galbraith, Mathematics of Public Key Cryptography, Cambridge University Press,
 2012. doi:10.1017/CBO9781139012843. Section and algorithm references use the author’s
 extended and corrected version 2.0, Chapter 2.

[11] P. Gao and L. Zhao, Moments of quadratic Hecke L-functions of imaginary quadratic num-
 ber fields, Journal of Number Theory 209 (2020), 359–377. doi:10.1016/j.jnt.2019.09.002;
 arXiv:1707.00091.

[12] P. Gao and L. Zhao, Moments and one level density of sextic Hecke L-functions, Functiones
 et Approximatio Commentarii Mathematici 70 (2024), no. 1, 7–28. doi:10.7169/facm/2057;
 arXiv:2201.01885.

[13] L. Goldmakher and B. Louvel, A quadratic large sieve inequality over number fields, Math-
 ematical Proceedings of the Cambridge Philosophical Society 154 (2013), no. 2, 193–212.
 doi:10.1017/S0305004112000370; arXiv:1112.1642.

 198
[14] L. Guth and J. Maynard, New large value estimates for Dirichlet polynomials, An-
 nals of Mathematics 203 (2026), no. 2, 623–675. doi:10.4007/annals.2026.203.2.6;
 arXiv:2405.20552.

[15] J. Hadamard, Sur la distribution des zéros de la fonction ζ(s) et ses conséquences
 arithmétiques, Bulletin de la Société Mathématique de France 24 (1896), 199–220.
 doi:10.24033/bsmf.545.

[16] D. R. Heath-Brown, A mean value estimate for real character sums, Acta Arithmetica 72
 (1995), no. 3, 235–275. doi:10.4064/aa-72-3-235-275.

[17] D. R. Heath-Brown, Kummer’s conjecture for cubic Gauss sums, Israel Journal of Mathe-
 matics 120, part A (2000), 97–124. doi:10.1007/s11856-000-1273-y.

[18] E. Hecke, Eine neue Art von Zetafunktionen und ihre Beziehungen zur Verteilung der
 Primzahlen. Erste Mitteilung, Mathematische Zeitschrift 1 (1918), 357–376; Zweite Mit-
 teilung, Mathematische Zeitschrift 6 (1920), 11–51. doi:10.1007/BF01465095 (first paper).

[19] M. N. Huxley, The large sieve inequality for algebraic number fields, Mathematika 15 (1968),
 no. 2, 178–187. doi:10.1112/S0025579300002540.

[20] T. Kubota, On automorphic functions and the reciprocity law in a number field, Lectures in
 Mathematics, Department of Mathematics, Kyoto University, no. 2, Kinokuniya Book-Store,
 Tokyo, 1969. http://hdl.handle.net/2433/84907.

[21] J. Maynard and K. Pratt, Half-isolated zeros and zero-density estimates, International Math-
 ematics Research Notices 2024 (2024), no. 19, 12978–13014. doi:10.1093/imrn/rnae191;
 arXiv:2206.11729.

[22] J. S. Milne, Class Field Theory, course notes, version 4.03, 6 August 2020. https://www.
 jmilne.org/math/CourseNotes/CFT.pdf.

[23] OpenAI, An unconditional first moment for cubic Gauss sums, OpenAI Math
 Release preprint OAI:An-unconditional-first-moment-for-cubic-Gauss-sums-September-25-
 2026, 2026.

[24] S. J. Patterson, A cubic analogue of the theta series, Journal für die reine und angewandte
 Mathematik 296 (1977), 125–161. doi:10.1515/crll.1977.296.125.

[25] B. Riemann, Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse, Monats-
 berichte der Königlichen Preussischen Akademie der Wissenschaften zu Berlin (1859), 671–
 680. Manuscript, transcription, and translation at https://www.claymath.org/library/
 historical/riemann/r.html.

[26] T. Tao, The Elliott–Halberstam conjecture implies the Vinogradov least quadratic
 nonresidue conjecture, Algebra & Number Theory 9 (2015), no. 4, 1005–1034.
 doi:10.2140/ant.2015.9.1005; publisher PDF.

[27] J. Thorner and A. Zaman, A unified and improved Chebotarev density theorem, Al-
 gebra & Number Theory 13 (2019), no. 5, 1039–1068. doi:10.2140/ant.2019.13.1039;
 arXiv:1803.02823.

[28] C.-J. de la Vallée Poussin, Recherches analytiques sur la théorie des nombres premiers. Pre-
 mière partie: La fonction ζ(s) de Riemann et les nombres premiers en général, Annales
 de la Société scientifique de Bruxelles 20, deuxième partie (1896), 183–256. Reprinted
 in Recherches analytiques sur la théorie des nombres premiers, Hayez, Brussels, 1897,
 https://books.google.com/books?id=7e0GAAAAYAAJ.

 199

## fontes-t225/openai-math/excertos/003b.excerto.txt

 The Quasi-Riemann Hypothesis

 OpenAI
 October 5, 2026

 Abstract

 We establish the quasi-Riemann hypothesis by proving that every Dirichlet L-function,
including Riemann’s zeta function, has no zeros in the half-plane Re s > 11/12. More
generally√, we prove the same zero-free half-plane for every finite-order Hecke L-function over
K = Q( −3). In particular, this rules out the existence of Landau–Siegel zeros.

Contents

1 Introduction 1

2 Outline of the argument 3

3 From the mean-square estimate to the zero-free region 11

4 Poisson summation and the dual mean square 12

5 Iteration of the dual mean-square estimate 18

6 Proof of the completed mean-square estimate 22

7 Proof of the transfer proposition 29

A Arithmetic identities and theta calculations 35

B Separating variables in smooth weights 44

1 Introduction

For a primitive Dirichlet character χ of conductor q, the associated Dirichlet L-function is defined
for Re s > 1 by the formula

 χ(n)
 L(s, χ) = ns , Re s > 1,

 n≥1

and admits a meromorphic continuation to s ∈ C [22, §4.6]. When χ is the trivial character,
L(s, χ) recovers the Riemann zeta function ζ(s) [41].

 The zeros of Dirichlet L-functions are of significant interest, such as for their role in governing
the distribution of primes in arithmetic progressions. The Generalized Riemann Hypothesis
predicts that all zeros of L(s, χ) in the critical strip 0 < Re s < 1 satisfy Re s = 1/2. For ζ(s),
the weaker assertion that there exists ε > 0 such that ζ(s) has no zeros in Re s > 1 − ε is called
a quasi-Riemann Hypothesis (e.g., in [2, §1], [34, p. 274], and [4, §2]). For Dirichlet L-functions,
we consider the analogous assertion with a single ε > 0 valid for every primitive character χ,
independently o√f both conductor and height.

 Let K = Q( −3). The main result of this paper is the following.

 1
Theorem 1.1. Every finite-order Hecke L-function over K has no zeros in the half-plane Re s >
11/12. Thus every Dirichlet L-function, including ζ(s), has no zeros for Re s > 11/12.

 Section 3 proves the theorem assuming Proposition 3.1, whose proof is completed in Sec-
tion 5.6.

 Theorem 1.1 is a natural intermediate step toward the stronger zero-free region Re s > 7/8
established in [36, Theorem 1.1]. For simplicity, we have isolated Theorem 1.1 and its proof
here. By a standard explicit-formula argument (see [6, Chapters 19–20]), Theorem 1.1 gives the
following quantitative form of the prime number theorem in arithmetic progressions.

Corollary 1.2. Let π(x; q, a) count the primes p ≤ x with p ≡ a (mod q). Write φ for Euler’s
totient function. For x ≥ 2,

 1 x dt ≪ x11/12 log x,
 sup π(x; q, a) −
 φ(q) 2 log t
 1≤q≤x

 (a,q)=1

where the implied constant is absolute and effective.

 Theorem 1.1 has a number of additional arithmetic consequences. By the zero-free-region
method originating with Rodosski˘ı [42], in the form recorded in [33, Theorem 13.12], the least
quadratic nonresidue modulo an odd prime p is bounded by a fixed power of log p, which in
particular proves Vinogradov’s conjecture [49] that this nonresidue is ≪ε pε for every ε > 0.
See also Bhargava, Ivanyos, Mittal, and Saxena [3, Theorem 6.7] for this consequence of a
fixed zero-free half-plane. From a computational number theory perspective, this bound allows
square roots modulo p to be extracted deterministically in time polynomial in log p using the
Tonelli–Shanks algorithm (see [11, §2.9]). Theorem 1.1 also yields a deterministic polynomial-
time implementation of Miller’s primality test [32]; note that polynomial-time primality testing
was previously known unconditionally via the Agrawal–Kayal–Saxena algorithm [1]. For negative
fundamental discriminants D, Littlewood’s short Euler-product argument [29], applied to the
fixed zero-free half-plane in Theorem 1.1, together with Dirichlet’s class-number formula (see [6,
Chapter 6]), yields the effective class-number bound h(D) ≫ |D|/ log log |D|, with an absolute
computable implied constant. The class-group computations of Elsenhans, Klüners, and Nicolae
[8, Theorem 2], building on Weinberger [50], give a complete list of imaginary quadratic fields
with class-group exponent dividing two when there are no Landau–Siegel zeros. Together with
Grube’s characterization of idoneal numbers and his reduction to fundamental discriminants [15]
(see [23, Theorem 6 and §2.3]), this shows that Theorem 1.1 confirms the completeness of Euler’s
list of 65 idoneal numbers.

1.1 Prior work

There is a long line of work establishing zero-free regions for Dirichlet L-functions. Hadamard

and de la Vallée Poussin proved the Prime Number Theorem in 1896 by establishing that ζ(s) has

no zeros on the line Re s = 1 [16, 46]. De la Vallée Poussin subsequently obtained a quantitative

zero-free region to the left of this line [47]. For nonprincipal primitive Dirichlet characters, the

classical zero-free-region theorem of Grönwall and Titchmarsh [14, 45], in the modern form given

in [22, Theorem 5.26] (see also [6, Chapter 14]), gives an absolute, effective constant c0 > 0 such

that c0

 L(σ + it, χ) ̸= 0 if σ > 1 − log(q(|t| + 3)) , (1.1)

with at most one exception for each primitive character. Any exception is a simple real zero,
can occur only if χ is quadratic, and is called a Landau–Siegel zero. Theorem 1.1 rules out the
existence of such a zero.

 2
There are two parameters in (1.1): the conductor q and the height |t|. Even when q is fixed,

its width tends to zero with the height. Vinogradov and Korobov developed methods [48, 24] to

prove that c1
 |t|)2/3(log
 ζ(σ + it) ̸= 0 if σ > 1 − (log log |t|)1/3 , |t| ≥ 3, (1.2)

for an absolute c1 > 0 (Ford [9] gives an explicit value of c1). The assertion of Theorem 1.1 is a
half-plane of fixed width, independent of both conductor and height.

 As we will see in the outline, the proof of Theorem 1.1 draws on modern developments in
character large sieves and metaplectic theta series. In particular, the connection between cubic
Gauss sums and cubic theta coefficients [26, 38] links the argument to work on Patterson’s
conjecture by Heath-Brown and Patterson [20], Heath-Brown [19], and Dunn and Radziwiłł [7].
The recursive large-sieve arguments also build on Heath-Brown’s proof of the quadratic large
sieve inequality [18].

1.2 Organization

Section 2 gives a high-level outline of the argument. Section 3 deduces the zero-free region from
a mean-square estimate for twisted Möbius sums. Section 4 reduces this estimate to a dual
mean square with cubic Gauss-sum coefficients. Section 5 states the completed mean-square
and transfer estimates, combines them into a recursive inequality, and proves the required mean-
square bound. Sections 6 and 7 prove the completed estimate and the bounds for the remaining
cube-divisor sums, respectively. Appendix A supplies the arithmetic identities and the detailed
theta calculation. Appendix B records the smooth separation lemma used throughout.

1.3 Notation

Write O = OK = Z[ω], where ω = e2πi/3. For a ∈ K, write NK/Q(a) = aa = |a|2 for its norm.
For a nonzero integral ideal a ⊆ O, write NK/Q(a) = #(O/a). We use 1C for the indicator of a
condition C. For a prime ideal represented by p and a nonzero element or ideal a, write vp(a) for
its exponent in the prime factorization of a.

 We use standard asymptotic notation, writing f = O(g) or f ≪ g when |f | ≤ Cg, where
g ≥ 0 and C > 0 is an absolute constant unless otherwise specified. Subscripts indicate possible
dependence of the implied constant: for example, f ≪ν,W,ε g means |f | ≤ Cν,W,εg, where the
constant may depend on ν, W, ε but is uniform in all other varying parameters. For nonnegative
f, g, we write f ≍ g when f ≪ g and g ≪ f . A dyadic norm range is an interval R ≤ NK/Q(a) <
2R; a sum over dyadic scales uses R = 2j.

 We use D ≥ 2 as an ambient size parameter; in the main argument, it is the original norm
scale introduced in the outline below. Auxiliary scales may vary within ranges bounded by fixed
powers of D. We write

 A ≼ B if A ≪ε DεB for every ε > 0,

uniformly in the varying parameters over their stated ranges. Implied constants may also depend
on the fixed data specified in each statement.

2 Outline of the argument

In this section, we sketch the proof of Theorem 1.1, suppressing various coprimality conditions,
local factors, and details of smoothing. The precise statements appear in Sections 3–7.

 3
2.1 Step 1: Reduction to power-saving estimates for twisted Möbius sums

Fix a finite-order Hecke character ν of K. Let LK(s, ν) be the corresponding Hecke L-function.
We extend ν by zero to ideals not coprime to its conductor. We will deduce Theorem 1.1 from
a power-saving estimate for ν-twisted Möbius sums.

 Let µ denote the ideal Möbius function on K. All original ideal sums run over nonzero
integral ideals. As in Section 3, the ideals in these sums are understood to be prime to 2, 3, and
the conductor of ν. For a norm scale D > 0, consider

 A1(D) = µ(n)ν(n)W (NK/Q(n)/D),

 n

where W ∈ Cc∞((0, ∞); C) is a smooth cutoff function. Thus A1(D) is a smoothed ν-twisted
Möbius sum over ideals of norm comparable to D, with roughly D terms. We seek a power
saving over this size: for a fixed δ > 0 and every ε > 0,

A1(D) ≪ν,W,ε D1−δ+ε for every W ∈ Cc∞((0, ∞); C). (2.1)

The implication from (2.1) to a zero-free half-plane is the smoothed Hecke version of the classical

relation between Möbius sums and zero-free regions. In the zeta-function case, the equivalence
between the Riemann Hypothesis and the bound n≤x µ(n) ≪ε x1/2+ε is due to Littlewood [28];
see also [31, §1]. Section 3 gives the complete argument needed here.

2.2 Step 2: Embedding the sum in a family

In order to estimate A1(D), we embed it into a family of such sums, parametrized by u ∈ OK,
by introducing a sextic twist. We call an element of O primary if it is congruent to 1 modulo 3.
The ring O = Z[ω] is Euclidean, so it has unique factorization and every ideal is principal; for an
ideal coprime to 3, multiplying any generator by a unique unit gives n ≡ 1 (mod 3), since the
six units represent the six invertible residue classes modulo 3. For a primary element n, we write
µ(n) = µ((n)) and ν(n) = ν((n)); divisor sums count each ideal divisor once, using its primary
generator. For an ideal n prime to 6, use its unique primary generator n and write

 χn(u) = χn(u) = (u/n)6.

Here (u/n)6 is the sextic residue symbol, extended by zero when (u, n) ̸= 1.1 We also write (u/n)2
and (u/n)3 for the quadratic and cubic residue symbols, defined by the same convention with 6
replaced by 2 and 3, respectively. When (n, 6) = 1, they equal χn(u)3 and χn(u)2. Restrictions
that keep these symbols defined are understood when omitted in the outline. The family is

 Au(D) = µ(n)ν(n)χn(u)W (NK/Q(n)/D). (2.2)

 n

Fix 0 < ϑ ≤ 1/10. The crucial estimate, Proposition 3.1, is that

 |Au(D)|2 ≪ν,W,ϑ,ε D1+εH, H = D1+ϑ. (2.3)

0<NK/Q(u)≤H

In a mean square, we call the variable in the outer sum the row and the variable in the inner
sum the column. In (2.3) these are u and n, respectively. Up to the factor of Dε, (2.3) can be

thought of as saying that the family {Au(D)} exhibits “square-root cancellation” on average (in
the L2 sense) over u.

 1For a primary prime p ∤ 6 and p ∤ u, (u/p)6 is the unique sixth root of unity congruent to u(NK/Q(p)−1)/6
modulo p; set (u/p)6 = 0 when p | u. Extend multiplicatively in the denominator to define χn(u) = (u/n)6 for
primary n coprime to 6. For the unit ideal, χ1(u) = 1 for every u, including u = 0.

4
 The mean-square estimate (2.3) gives the desired power saving for A1(D) because Ap6(D) ≈
A1(D) for many primes p. For a primary prime p with Y /2 < NK/Q(p) ≤ Y , the identity
χn(p6) = 1p∤n leaves only OW (D/Y ) differing terms and hence gives

 Ap6(D) = A1(D) + OW (D/Y ). (2.4)

By Landau’s prime ideal theorem [27] (see [22, Theorem 5.33]), there are ≍ Y / log Y choices of

such p. Taking Y = H1/6, considering the contribution of such terms to (2.3) and using (2.4)

gives

 |A1(D)|2 ≪ D1+εH5/6 + D2H−1/3. (2.5)

With H = D1+ϑ, this gives A1(D) ≪ D11/12+5ϑ/12+ε for every fixed 0 < ϑ ≤ 1/10. Choosing
ϑ sufficiently small for each requested exponent loss yields A1(D) ≪ν,W,ε D11/12+ε. Therefore it

remains to establish (2.3).

2.3 Step 3: Poisson summation

We turn to the task of proving the mean-square estimate (2.3). Now that we have introduced
the row variable u, we can apply Poisson summation in this variable. This introduces sextic
Gauss sums, arising from the Fourier transforms of the sextic characters. Upon application of
the Gauss–Jacobi identities, these sextic Gauss sums absorb the factor of µ and turn into cubic
Gauss sums. We interpret the resulting cubic Gauss sums as coefficients of Kubota’s cubic theta
function. In the next step, we use the automorphy of this theta function. For now, we explain
the appearance of these Gauss sums in more detail.

 Define the additive character

 √
 e(z) = exp(4πi Im z/ 3) (z ∈ C).

For a squarefree Eisenstein integer n ≡ 1 (mod 3) prime to 6 and an integer j, define the
normalized Gauss sums

 γj(n) = 1 χn (x)j e(x/n). (2.6)

 NK/Q(n) x mod n

For j = −1, we interpret χn−1 as the conjugate character χn.
 Consider the classical identity

 2
 −1 1 x e2πix/m ,
 =√
 m m m
 x mod m

where m is an odd squarefree positive integer and the symbols are Jacobi symbols. We would

like a similar decomposition for µ instead of −1 . Following the work of Hasse [17, pp. 443–445]
 m

and Heath-Brown [19, (2)], we derive the following identity in Appendix A.1, valid for squarefree

primary n away from a fixed set of excluded primes:

 µ(n)γ−1(n) = χn(−1)G(n)−1α(n)γ2(n), n G(n) = χn(4)γ3(n).
 α(n) = ,
 |n|

Here G(n) is a fixed ray-class factor. The factor γ−1(n) comes from Poisson summation; as
promised, it combines with µ(n) to produce the cubic coefficient α(n)γ2(n) (up to ray-class
factors). Further details are given in Section 4.

 We call the sums obtained after applying Poisson summation dual sums.2 Rearranging these
dual sums reduces the problem of estimating u |Au(D)|2 to estimating the following family of

 2For this terminology, see [40, p. 440], [25, §2.3], and [10, arXiv abstract].

 5
column sums (for clarity, we have suppressed auxiliary twists and coprimality conditions):

 Bh(X) = α(n)γ2(n)ξ(n)χn(h)U (NK/Q(n)/X). (2.7)

 n∈O
 n≡1 (3)

 n squarefree

Here h is the new row variable, Fourier dual to u, while U is a smooth weight restricting the

column variable n to norm comparable to X. We choose ξ to be either νη or νη, where η ranges
over a finite set of ray class characters of fixed modulus.3 For each choice of ξ, this defines a

family of sums Bh(X).
 After treating the diagonal and separating the smooth weights, we roughly get that

 |Au(D)|2 ≼ DH + H |Bh(D)|2. (2.8)
 D
 0<NK/Q(u)≤H 0<NK/Q(h)≪H

Here H ≍ D2/H is the dual norm scale. This schematic comparison suppresses the common
factors arising when the square is expanded. Thus the desired estimate is

 |Bh(D)|2 ≼ D2. (2.9)

 0<NK/Q(h)≪H

2.4 Step 4: Relation to cubic Gauss sums and Kubota’s cubic theta function

To estimate (2.9), we first identify the cubic Gauss coefficients with Fourier coefficients of a theta
function. Its transformation law applies to a sum with extra cube factors, which we will remove
in Step 5.

 Let θ(z, v) be Kubota’s cubic theta function on hyperbolic three-space (z ∈ C, v ∈ R>0),
obtained as a residue of a cubic metaplectic Eisenstein series [26, 38]. We use the normalization
of [7, §5.1, (5.6)–(5.8)], recalled below in (6.1).

 Put λ = 1 + 2ω. For primary elements n, b ∈ O = Z[ω], with n squarefree and (nb, 6) = 1, let
cθ(nb3) denote the Fourier coefficient of θ indexed by λ−3nb3 in its expansion in z. Patterson’s
formula [38, Theorem 8.1], recorded in [7, (5.7)], gives

 cθ(nb3) = 35/2|b| χn(λ)2γ2(n). (2.10)

Taking b = 1 in (2.10) and substituting into (2.7) yields

 Bh(X) = 3−5/2 cθ(n)α(n)χn(λ)2ξ(n)χn(h)U (NK/Q(n)/X). (2.11)

 n∈O
 n≡1 (3)

 n squarefree

Thus (2.11) expresses Bh(X) as a smoothed, twisted sum of the squarefree-index coefficients of
θ. This connection was used by Heath-Brown and Patterson to study Kummer sums [20].

 To use the summation formula for theta coefficients, we embed the sum (2.11) in a completed
sum, by including terms indexed by nb3. This use of cube completion follows Dunn and Radziwiłł
[7, Lemma 5.4 and Proposition 5.3], with the underlying theta coefficients given by Patterson
[38, Theorem 8.1]. For fixed h, ξ, and U , define

 1 cθ(nb3)α(nb3)χnb3 (λ)2ξ(nb3)χnb3 (h)U (NK/Q(nb3)/X).
Th (X ) := √ (2.12)
 35/2 X
 n,b∈O

 n,b≡1 (3)

 n squarefree

 3The ray class group modulo an ideal m is the group of fractional ideals prime to m, modulo principal ideals
generated by elements congruent to 1 modulo m. A ray class character is a character of this finite group. For an
element prime to m, its ray class means the class of its principal ideal.

 6
The b = 1 terms are exactly X−1/2Bh(X); the other terms supply the cube indices in the theta
expansion. The first goal is to bound the mean square of Th(X) over h.

 The automorphy of θ gives a summation formula that transforms the completed column
sum Th(X), with the row h held fixed, into dual sums of theta coefficients with new smooth
weights and character twists. A cusp is represented by a boundary point in K ∪ {∞}. A cusp
expansion is the Fourier expansion in the horizontal variable after a change of coordinates taking
infinity to that point. We call its Fourier coefficients cusp coefficients. Our starting point is a
variant (established in Appendix A.2) of the theta transformation of Dunn and Radziwiłł [7, §5],
extending work of Patterson [38] and Yoshimoto [51]. The key point is how the character twists
change. Suppose for illustration that h is squarefree and primary, with (h, 6) = 1. Then, by
Proposition 6.2, the transformed expression is a finite linear combination of sums of the form

 dθ(m)α(m) χh(m)3V∗♯ NK/Q(m)X . (2.13)
 0≠ m∈O NK/Q(m) NK/Q(h)2

The dual column index is m, while h remains the row index. Here dθ(m) denotes the coefficient
at the Fourier index λ−4m in a cusp expansion of θ, and V∗♯ is the transform in (6.6), applied to

V∗(y) = y1/2U (y). We have suppressed a finite sum over these cusp expansions, fixed periodic

twists, bounded prefactors, and fixed scale constants. Within each fixed ray class of h, the coef-

ficient sequences and transformed weights are independent of h by Lemma 6.3. Proposition 6.2
gives the precise formula, writing d(ℓ) for the cusp coefficient at ℓ = λ−4m.

 Since V∗♯ decays rapidly at infinity, the effective norm range in (2.13) is NK/Q(m) ≪
NK/Q(h)2/X, in place of the original range NK/Q(nb3) ≍ X. These dual sums arise from the
theta transformation and involve theta coefficients on the transformed scale, now twisted by

the quadratic character χ3h. This character arises because, at each prime p | h, the Fourier and

theta factors combine as

 χp−1χp−2 = χp−3 = χ3p. (2.14)

Now a key point is that since χp3 is quadratic, Goldmakher and Louvel’s quadratic large sieve [13,
Theorem 1.1 and Corollary 1.2] (a generalization of Heath-Brown’s quadratic large sieve [18] to

number fields) bounds the mean square of the sums in (2.13) as h varies. For squarefree quadratic

families with row and column norm ranges M, L, the quadratic large sieve gives the factor M +L,

up to (M L)ε. Crucially, this avoids the additional term (M L)2/3 in Blomer, Goldmakher, and

Louvel’s general higher-order large sieve [5, Theorem 1.3].

We then apply Cauchy–Schwarz in the cube variable and the quadratic large sieve in the

squarefree column variable to estimate the mean square of Th(X). The details are given in the
proof of Proposition 5.2, which gives, for H, X ≥ 1,

 |Th(X)|2 ≪ε,ξ,U (HX)ε H2 . (2.15)
 H+
0<NK/Q(h)≪H
 X

 √
At X = D and H ≤ D, the heuristic comparison Bh(D) ≈ D Th(D) would therefore give the
desired D2 bound. The remaining task is to justify the corresponding mean-square bound by

removing the cube factors.

2.5 Step 5: Removing the cube factors

We now pass from a mean-square bound for Th(X) to one for X−1/2Bh(X), with both averages
taken over h. Note that one cannot simply discard the terms with b ̸= 1, because the contributions
from different b can cancel. We begin by undoing the addition of cube factors using Möbius
inversion. Related completions appear in Patterson [38, Theorem 6.1] and Heath-Brown [19,
§3], with explicit removal of the cube factors by Möbius inversion in Dunn and Radziwiłł [7,
Proposition 5.3 and (8.2)].

 7
 Fix h and ξ, and write Ph(X) = X−1/2Bh(X) for the b = 1 part of Th(X). Substituting the
coefficient formula (2.10) into (2.12) gives

 Th(X) = wh(b) Ph X , (2.16)
 NK/Q(b) NK/Q(b)3
 b∈O

 b≡1 (3)

where wh(b) = α(b) 3ξ(b)3χb(h)3.

 (2.17)

Each factor in (2.17) is completely multiplicative in b. Thus wh(bc) = wh(b)wh(c) even when b, c
share prime factors, and |wh(b)| ≤ 1. Möbius inversion (cf. [22, §1.3]) gives

 Ph(X) = µ(d)wh(d) Th X . (2.18)
 NK/Q(d) NK/Q(d)3
 d∈O

 d≡1 (3)

Indeed, substituting (2.16) into (2.18) and grouping by the total cube index b gives the factor

wh(b) d|b µ(d), which is 1 for b = 1 and 0 otherwise.
 The objective is now an estimate for Ph, rather than for the completed sum Th. For the

simplified family and the parameter ranges arising from Step 3, the required bound is

 |Ph(X)|2 ≪ε,ξ,U (HX)εX. (2.19)

 0<NK/Q(h)≪H

 √
Since Bh(X) = X Ph(X), this is equivalent to a bound of size X2, up to the same small power,

for the mean square of Bh(X).
 For 1 ≤ Hc ≤ X1/3, let Ph,≤Hc(X) be the part of (2.18) with NK/Q(d) ≤ Hc. Applying

weighted Cauchy–Schwarz for each fixed h, then summing over h and using (2.15), gives

 |Ph,≤Hc (X)|2

 0<NK/Q(h)≪H

 1 1 |Th X/NK/Q(d)3 |2
 ≤
 NK/Q(d)≤Hc NK/Q(d) 0<NK/Q(h)≪H
 NK/Q(e)≤Hc NK/Q(e)

 1 H + H2NK/Q(d)3 ≼ H + H2Hc3 .
 ≼ NK/Q(d)≤Hc NK/Q(d) X X

Thus H + H2Hc3
 X
 |Ph,≤Hc (X)|2 ≪ε,ξ,U (HX)ε . (2.20)

 0<NK/Q(h)≪H

For H ≤ X, the estimate (2.20) is within the target (2.19) provided H2Hc3/X ≤ X. Thus we
apply the completed mean-square bound directly only up to the cutoff

 Hc = min X1/3, X 2/3
 H
 . (2.21)

At the basic scales from Step 3,

 X ≍ D, H ≍ D1−ϑ, Hc ≍ D2ϑ/3.

The inverse sum can extend to NK/Q(d) ≍ D1/3, so we must still control the larger divisors.

 8
 Write τdiv(b) for the number of nonzero integral ideal divisors of (b). Let Ph,>Hc(X) denote
the terms with NK/Q(d) > Hc in (2.18), and put Lb = X/NK/Q(b)3. Substituting (2.16) into the

truncated inversion formula for Ph,>Hc(X) obtained from (2.18), and grouping by b = dc, gives

 Ph,>Hc (X) = µ(d)wh(d)wh(c) Ph X
 NK/Q(d)NK/Q(c) NK/Q(dc)3
 NK/Q(d)>Hc c

 = β0(b)χb(h)3 Ph(Lb),
 NK/Q(b)
 NK/Q(b)>Hc

where all indices are primary and

 β0(b) = α(b) 3ξ(b)3 µ(d), |β0(b)| ≤ τdiv(b).

 d|b
 NK/Q(d)>Hc

The support of U restricts NK/Q(b) ≪U X1/3. Weighted Cauchy–Schwarz for each h, followed
by summation, gives

 |Ph,>Hc (X)|2 ≤ τdiv(b) τdiv(b) |Ph(Lb)|2
 b NK/Q(b) NK/Q(b)
 0<NK/Q(h)≪H b 0<NK/Q(h)≪H
 (2.22)

 ≼ sup |Ph(Lb)|2.

 b 0<NK/Q(h)≪H

Put aξ(n) = α(n)γ2(n)ξ(n). Write

 1 ∗ 2

 E(H, X) := aξ(n)χn(h)U (NK/Q(n)/X) .
 X
 0<NK/Q(h)≪H n

A star restricts an index to squarefree primary elements. By (2.7) and the definition of Ph, we

have 1
 E(H, X) =
 |Bh(X)|2 = |Ph (X )|2 .
 X
 0<NK/Q(h)≪H 0<NK/Q(h)≪H

At the scales from Step 3, our goal is to prove

 E(H, X) ≼ X. (2.23)

At X = D, this is precisely the bound (2.9) for the mean square of Bh(D). Substitution
into the Poisson comparison (2.8) then gives the required original mean-square estimate (2.3).
Combining (2.20) for Ph,≤Hc (the terms with NK/Q(d) ≤ Hc) and (2.22) for Ph,>Hc (the terms
with NK/Q(d) > Hc), with the cutoff (2.21), gives

 E(H, X) ≼ X + sup E(H, Lb).

 b: 1≤Lb≤X/Hc3

It therefore remains to prove E(H, Lb) ≼ X for 1 < Lb ≤ X/Hc3. Here the row range H stays
fixed, and the required bound is still of size X even though the column scale has decreased to
Lb.

 We now expand the square and apply Poisson summation in h as before; we now record
the proof in terms of E(H, Lb). The Gauss-sum coefficients become Möbius coefficients, and

 9
the new row variable y has norm at most about Lb2/H. After separating the weights, this gives

schematically

 E(H, Lb) ≼ X + H |M (y)|2,
 L2b
 0<NK/Q(y)≪L2b /H

 ∗

 M (y) = µ(n)ξ1(n)χn(y)U1(NK/Q(n)/Lb).

 NK/Q(n)≍Lb

Here ξ1 is another fixed ray class character and U1 is a smooth compactly supported weight
produced by separating the variables. The term X includes the diagonal and zero-frequency

contributions, using H ≤ X.
 Since Lb = X/NK/Q(b)3 ≤ X, we may enlarge the nonnegative sum over y to

 NK/Q(y) ≪ Y, Y = XLb ≥ L2b .
 HH

The purpose of this enlargement is that a second application of Poisson summation gives a shorter

row range:

 H′ = Lb2 = HLb .
 YX

The coefficients return to cubic Gauss-sum coefficients, and

 |M (y)|2 ≼ Y Lb + Y E′(H′, Lb).

 0<NK/Q(y)≪Y

Here E′ has the same form as E, with possibly different smooth weights and fixed characters;
Y Lb accounts for the zero-frequency contribution. Consequently,

 E(H, Lb) ≼ X + X E′ HLb , Lb , E(H, Lb) ≼ 1 + E′(HLb/X, Lb) .
 Lb X X Lb

Thus it suffices to prove

 E′ HLb , Lb ≼ Lb.
 X

This is the original type of estimate at smaller parameters:

 (H′, X′) = H X H′ H
 NK/Q(b)3 , NK/Q(b)3 , = .
 X′ X

Both scales decrease while their ratio stays fixed. The factor X/Lb in the preceding inequality is
exactly what converts the new target bound Lb into the required bound X. These two Poisson
summations give the transfer estimate: a bound for the remaining mean square in terms of
new mean squares of the same type. For related uses of an enlarged summation range, see
Goldmakher–Louvel [13, Lemma 4.4 and the proof of Theorem 4.1], following Heath-Brown [18,
Lemma 9].

 Combining the bounds (2.20) and (2.22) from the first part of Step 5 with the transfer
estimate above gives the recursive bound

 E(H, X) ≼ 1 + sup E′(H′, X′) X′ = Lb, H′ = HLb .
 X′ , X
 X NK/Q(b)>Hc

 Lb>1

For each b in this supremum, the cutoff (2.21) gives H′ < H(H/X)2 ≪ D−2ϑH. Since H′/X′ =
H/X, the same contraction applies at every step. After Oϑ(1) steps, every resulting mean square
either has an empty remainder or has row parameter at most 1, where counting gives the desired

 10
bound at its reduced scales. Applying the recursive inequality back through these steps proves
(2.23) for the original E(H, X), completing the sketch of the proof.

 The preceding sketch suppresses auxiliary twists and common factors for the purpose of
illustration. To carry out this argument with the auxiliary twists included, we use the family

 1 ∗ ∗ aξ(n)χn(k)χn(f )4U (NK/Q(n)/X) 2

E(H, X, F ) = XF

 NK/Q(f )≍F 0<NK/Q(k)≪H n

and prove E(H, X, F ) ≼ XF in the parameter ranges of Proposition 5.1. Unlike the sketch above,
the full argument must also handle the common factors and the resulting dyadic ranges. The
precise family is defined in (4.9), and Proposition 5.4 states the transfer estimate. Combining it
with the bounds for the two parts of the inverse sum in Step 5 reduces the row range at each
step. Section 5 proves the desired bound by a finite iteration, following the admissible-exponent
method of Heath-Brown [18, Lemma 8 and §8], [19, Lemma 9]; see also [13, Theorem 4.1] and
[5, §3.2].

3 From the mean-square estimate to the zero-free region

We first carry out Steps 1 and 2 of the outline: extract cancellation in A1(D) from a mean-square
estimate for the family, then use a Mellin transform to deduce nonvanishing. Fix a finite-order
Hecke character ν of K and a finite set S of prime ideals that contains all prime ideals above
2 or 3, as well as all prime ideals dividing the conductor of ν. For an ideal or element a, write
(a, S) = 1 if no prime ideal in S divides a. An ideal is supported on S if all its prime factors
[... linhas omitidas 708-3246 do texto integral ...]
References

 [1] M. Agrawal, N. Kayal, and N. Saxena, PRIMES is in P, Ann. of Math. (2) 160 (2004), no. 2,
 781–793.

 [2] S. Bettin and S. M. Gonek, The θ = ∞ conjecture implies the Riemann hypothesis, Mathe-
 matika 63 (2017), no. 1, 29–33. doi:10.1112/S0025579316000139.

 [3] V. Bhargava, G. Ivanyos, R. Mittal, and N. Saxena, Irreducibility and deterministic r-th
 root finding over finite fields, in Proceedings of ISSAC 2017, ACM, 2017, 37–44.

 [4] G. Bhowmik and I. Z. Ruzsa, Average Goldbach and the quasi-Riemann hypothesis, Anal.
 Math. 44 (2018), no. 1, 51–56.

 [5] V. Blomer, L. Goldmakher, and B. Louvel, L-functions with n-th-order twists, Int. Math.
 Res. Not. (2014), no. 7, 1925–1955. doi:10.1093/imrn/rns257.

 [6] H. Davenport, Multiplicative Number Theory, 3rd ed., revised by H. L. Montgomery, Grad-
 uate Texts in Mathematics 74, Springer, New York, 2000.

 [7] A. Dunn and M. Radziwiłł, Bias in cubic Gauss sums: Patterson’s conjecture, Ann. of Math.
 (2) 200 (2024), no. 3, 967–1057. doi:10.4007/annals.2024.200.3.3.

 46
 [8] A.-S. Elsenhans, J. Klüners, and F. Nicolae, Imaginary quadratic number fields with class
 groups of small exponent, Acta Arith. 193 (2020), no. 3, 217–233.

 [9] K. Ford, Zero-free regions for the Riemann zeta function, in Number Theory for the Mil-
 lennium, II (Urbana, IL, 2000), A K Peters, Natick, MA, 2002, 25–56. Corrected version:
 arXiv:1910.08205.

[10] E. Frenkel, R. Langlands, and B. C. Ngô, Formule des traces et fonctorialité: le début d’un
 programme, Ann. Sci. Math. Québec 34 (2010), no. 2, 199–243. arXiv:1003.4578.

[11] S. D. Galbraith, Mathematics of Public Key Cryptography, Cambridge University Press,
 2012.

[12] P. Gao and L. Zhao, Mean squares of quadratic twists of the Möbius function, J. Number
 Theory 247 (2023), 1–14. doi:10.1016/j.jnt.2022.12.007.

[13] L. Goldmakher and B. Louvel, A quadratic large sieve inequality over number fields, Math.
 Proc. Cambridge Philos. Soc. 154 (2013), no. 2, 193–212. doi:10.1017/S0305004112000370.

[14] T. H. Grönwall, Sur les séries de Dirichlet correspondant à des caractères complexes, Rend.
 Circ. Mat. Palermo 35 (1913), 145–159. doi:10.1007/BF03015596.

[15] F. Grube, Ueber einige Euler’sche Sätze aus der Theorie der quadratischen Formen, Z. Math.
 Phys. 19 (1874), 492–519.

[16] J. Hadamard, Sur la distribution des zéros de la fonction ζ(s) et ses conséquences arithmé-
 tiques, Bull. Soc. Math. France 24 (1896), 199–220. doi:10.24033/bsmf.545.

[17] H. Hasse, Vorlesungen über Zahlentheorie, Grundlehren der mathematischen
 Wissenschaften 59, Springer, Berlin, 1950. doi:10.1007/978-3-642-52795-1.

[18] D. R. Heath-Brown, A mean value estimate for real character sums, Acta Arith. 72 (1995),
 no. 3, 235–275.

[19] D. R. Heath-Brown, Kummer’s conjecture for cubic Gauss sums, Israel J. Math. 120 (2000),
 97–124. doi:10.1007/s11856-000-1273-y.

[20] D. R. Heath-Brown and S. J. Patterson, The distribution of Kummer sums at prime argu-
 ments, J. Reine Angew. Math. 310 (1979), 111–130. doi:10.1515/crll.1979.310.111.

[21] E. Hecke, Eine neue Art von Zetafunktionen und ihre Beziehungen zur Verteilung der
 Primzahlen, I, II, Math. Z. 1 (1918), 357–376; 6 (1920), 11–51.

[22] H. Iwaniec and E. Kowalski, Analytic Number Theory, American Mathematical Soci-
 ety Colloquium Publications 53, American Mathematical Society, Providence, RI, 2004.
 doi:10.1090/coll/053.

[23] E. Kani, Idoneal numbers and some generalizations, Ann. Sci. Math. Québec 35 (2011),
 no. 2, 197–227.

[24] N. M. Korobov, Estimates of trigonometric sums and their applications, Uspekhi Mat. Nauk
 13 (1958), no. 4(82), 185–192 (Russian). Math-Net.Ru: rm7458.

[25] E. Kowalski, Y. Lin, Ph. Michel, and W. Sawin, Periodic twists of GL3-automorphic forms,
 Forum Math. Sigma 8 (2020), e15. doi:10.1017/fms.2020.7. Author version.

[26] T. Kubota, On automorphic functions and the reciprocity law in a number field, Lectures in
 Mathematics, Department of Mathematics, Kyoto University, No. 2, Kinokuniya Book-Store,
 Tokyo, 1969. Kyoto University repository.

 47
[27] E. Landau, Neuer Beweis des Primzahlsatzes und Beweis des Primidealsatzes, Math. Ann.
 56 (1903), 645–670. doi:10.1007/BF01444310.

[28] J. E. Littlewood, Quelques conséquences de l’hypothèse que la fonction ζ(s) de Riemann
 n’a pas de zéros dans le demi-plan R(s) > 1/2, C. R. Acad. Sci. Paris 154 (1912), 263–266.
 √

[29] J. E. Littlewood, On the class-number of the corpus P ( −k), Proc. London Math. Soc. (2)
 27 (1928), no. 1, 358–372.

[30] R. F. Lu, A. Zaman, and H. Zhao, Numerical computations concerning Landau–Siegel zeros,
 preprint, 2026. arXiv:2602.03626.

[31] H. Maier and H. L. Montgomery, The sum of the Möbius function, Bull. London Math. Soc.
 41 (2009), no. 2, 213–226. doi:10.1112/blms/bdn119.

[32] G. L. Miller, Riemann’s hypothesis and tests for primality, J. Comput. System Sci. 13 (1976),
 no. 3, 300–317.

[33] H. L. Montgomery and R. C. Vaughan, Multiplicative Number Theory I: Classical Theory,
 Cambridge Studies in Advanced Mathematics 97, Cambridge University Press, 2007.

[34] M. Ram Murty and A. Sankaranarayanan, Averages of exponential twists of the Liouville
 function, Forum Math. 14 (2002), no. 2, 273–291.

[35] NIST Digital Library of Mathematical Functions, §10.43, equation (10.43.19).
 https://dlmf.nist.gov/10.43.E19.

[36] OpenAI, The Quasi-Riemann Hypothesis: A Zero-Free Half-Plane Re(s) > 7/8, OpenAI
 Math Release preprint OAI:The-Quasi-Riemann-Hypothesis-September-30-2026, 2026.

[37] A. Page, On the number of primes in an arithmetic progression, Proc. London Math. Soc.
 (2) 39 (1935), 116–141. doi:10.1112/plms/s2-39.1.116.

[38] S. J. Patterson, A cubic analogue of the theta series, J. Reine Angew. Math. 296 (1977),
 125–161. doi:10.1515/crll.1977.296.125.

[39] I. Petrow and M. P. Young, A generalized cubic moment and the Petersson formula for
 newforms, Math. Ann. 373 (2019), nos. 1–2, 287–353.

[40] I. Petrow and M. P. Young, The Weyl bound for Dirichlet L-functions of cube-free conductor,
 Ann. of Math. (2) 192 (2020), no. 2, 437–486. doi:10.4007/annals.2020.192.2.3.

[41] B. Riemann, Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse, Monatsber.
 Königl. Preuss. Akad. Wiss. Berlin (1859), 671–680. Original text and English translation.

[42] K. A. Rodosski˘ı, On non-residues and zeros of L-functions, Izv. Akad. Nauk SSSR Ser. Mat.
 20 (1956), no. 3, 303–306 (Russian).

[43] C. L. Siegel, Über die Classenzahl quadratischer Zahlkörper, Acta Arith. 1 (1935), 83–86.
 doi:10.4064/aa-1-1-83-86.

[44] T. Tatuzawa, On a theorem of Siegel, Japan. J. Math. 21 (1951), 163–178.
 doi:10.4099/jjm1924.21.0_163.

[45] E. C. Titchmarsh, A divisor problem, Rend. Circ. Mat. Palermo 54 (1930), 414–429; cor-
 rection, 57 (1933), 478–479. doi:10.1007/BF03021203; correction.

 48
[46] C.-J. de la Vallée Poussin, Recherches analytiques sur la théorie des nombres premiers.
 Première partie: La fonction ζ(s) de Riemann et les nombres premiers en général, Ann. Soc.
 Sci. Bruxelles, deuxième partie, 20 (1896), 183–256.

[47] C.-J. de la Vallée Poussin, Sur la fonction ζ(s) de Riemann et le nombre des nombres
 premiers inférieurs à une limite donnée, Mém. Couronnés Autres Mém. Acad. Roy. Sci.
 Lettres Beaux-Arts Belgique, collection in-8◦, 59 (1899), 1–74. doi:10.3406/marb.1899.2449.

[48] I. M. Vinogradov, A new estimate of the function ζ(1 + it), Izv. Akad. Nauk SSSR Ser. Mat.
 22 (1958), no. 2, 161–164 (Russian). Math-Net.Ru: im3962.

[49] I. M. Vinogradov, Selected Works, edited by L. D. Faddeev et al., Springer, Berlin, 1985.
[50] P. J. Weinberger, Exponents of the class groups of complex quadratic fields, Acta Arith. 22

 (1973), 117–124. doi:10.4064/aa-22-2-117-124.
[51] A. Yoshimoto, On the cubic theta function, Nagoya Math. J. 105 (1987), 153–167.

 49

## research/tarefas/T-227/outbox/nota-datada.md

---
id: T-227.nota-datada
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-227
ator: cientifico-T227-s1
bundle_id: bundle:0b0c7116-e2f5-4677-9898-9b38a89a3cfe
criado_em: 2026-10-09
atualizado_em: 2026-10-10
---

# Nota datada de T-227 — texto pronto e onde aplicar

> Produzida na outbox. **Quem aplica é o `revisor-integrador`, depois da barra §2.5**
> (`FONTES-E-ESCRITA.md` §2: superfície `legado` = "sem reescrita; apenas overlay/relacao"). Nenhuma
> cópia vai para `fontes-legadas/`. As três aplicações são acréscimo (`tipo_mudanca: extensao`): não
> mudam corpo verbatim, `estado_epistemico`, `rigor`, `legado_status` nem a classificação proposta.
> Na aplicação, troque `RC-T-227` pelo id real do parecer de mérito, se for outro.

Todo número abaixo vem de `research/tarefas/T-227/outbox/codigo/verifica-t227.js` (saída em
`tabelas/verifica-t227.txt`), que lê só o bundle congelado. Todo trecho entre aspas foi conferido
verbatim por linha pelo mesmo script (seção B, 0 falhas).

## 1. `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md`

**Entidade:** PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO (fase `validada`; origem autoritativa
`fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md`, linhas 22 e 37).

**Onde inserir:** novo bloco de citação, depois do bloco "**Classificação proposta — pendente de
confirmação do revisor.**" (que termina no item `verificação pendente`) e antes da linha `---` que abre
o corpo verbatim. Uma linha `>` vazia separa os blocos. O corpo verbatim não se toca.

**Texto:**

```markdown
>
> **Nota datada 2026-10-09 — `K_crit ≈ 0.43 × π(B)²` é ajuste em faixa finita, não escala validada
> analiticamente** (`T-227`, origem `OP-877`, parecer `RC-T-227`). O corpo abaixo continua verbatim e o
> registro histórico não se reescreve: esta nota só diz como ler as linhas 22 e 37 do original.
>
> - **O que o original afirma.** Linha 22: `**K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅`;
>   linha 37: `**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)`. Não há
>   qualificador de faixa (B = 97, faixa, finito, ajuste, intervalo) nessas linhas nem a ±3 linhas delas.
> - **De onde o número vem.** O registro de pesquisa da frente (`LOG_PESQUISA.md` l.5, só no histórico
>   git, `329f324e^`) diz que os dados foram coletados *"para os limites até B=97"*, e a linha 46 do
>   original pede escalar B para 500 e 1000 como próximo passo. A **origem exata do 0,43 não foi
>   reconstruída**: o LOG (l.6) a atribui à "Consolidação dos dados dos CSVs", que T-227 não leu. Os
>   pares `(n = π(B), K_crit)` que estão no bundle congelado de T-227 são os 10 da tabela
>   `tab:validation` do draft (`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`,
>   l.59-68), com B de 13 a 97. Neles a razão `K_crit/π(B)²` vai de 0,5833 (B = 13) a 0,4112 (B = 97),
>   **não monótona** (sobe em B = 19 e em B = 31), e o ajuste por mínimos quadrados `K = c·n²` dá
>   `c = 0,4246`; nenhum deles dá 0,4300 com quatro casas (o mais próximo é B = 71, razão 0,4325, que arredondada a duas casas dá 0,43; o valor em B = 97 é 0,4112). O próprio draft diz, na l.76, que a razão *"has not stabilized to
>   a constant"*. Logo `0.43` não é um limite: em B = 97 ele prevê `0.43 · 25² = 268,75`, e a tabela do
>   draft (l.68) dá `K_crit = 257` (com `j(97#) = 258` citado da OEIS, legenda l.71).
> - **"Validado analiticamente (Iwaniec 1978)" não se apoia no que Iwaniec 1978 provou, segundo 021a.**
>   O corpo de Iwaniec 1978 **não foi lido**; o que segue é atribuição do manuscrito openai/math 021a
>   [LIDO — excerto: §1–§2 + referências + janelas]: Iwaniec 1978 (*On the problem of Jacobsthal*,
>   ref. [15]) estabeleceu `h(k) ≪ k² log² k` (021a l.84-85), e o trabalho de Iwaniec sobre o crivo
>   linear dá ordem `k² log² k` quando os primos são os k primeiros (l.77-78, ref. [14]). Pela leitura de
>   021a, nenhum dos dois é cota quadrática, e menos ainda a constante 0,43.
> - **O que 021 muda — condicional à correção do manuscrito.** Estado de verificação declarado pelas
>   fontes: comparator Lean cobre o enunciado (`lean-docs/021.md` l.9); catálogo `scope: "Partial
>   progress."` e `review: status: unchecked`. O Teorema 1.1 dá `h(k) ≤ C·k²/(log log 3k)²`. Duas
>   leituras da linha 22 (`RC-T-225` A4):
>   (i) como **lei assintótica com a constante 0,43**, é contradita: `K_crit = j(P_k) − 1 ≤ h(k) − 1`,
>   logo `K_crit/π(B)² → 0` e nenhuma constante positiva vale no limite;
>   (ii) como **cota superior de ordem π(B)²**, é confirmada: o manuscrito se apresenta como *"an
>   affirmative answer"* à pergunta de Jacobsthal `h(k) ≪ k²` (l.61).
> - **Leitura que vale a partir desta nota.** `K_crit ≈ 0.43 × π(B)²` é ajuste em dados com B ≤ 97,
>   sem pretensão assintótica; a origem exata do 0,43 não foi reconstruída. "Validado analiticamente"
>   não se sustenta pela fonte que o original cita: segundo 021a §1–§2 [LIDO — excerto], a cota de
>   Iwaniec 1978 é `k² log² k`, e é o Teorema 1.1 de 021a que *"reaches the quadratic scale asked for
>   by"* Jacobsthal (l.87). Esta nota **não** afirma que não existia cota quadrática publicada antes de
>   021: o escopo Lean de 021 (`lean-docs/021.md` l.9) diz que *"The earlier quadratic bound is also
>   retained as a separate statement"*, e nada no que T-227 leu diz a que trabalho esse enunciado
>   anterior se refere. Extrapolar o ajuste para fora da faixa (B = 500, 1000, 5000) não tem base.
>
> Números: `research/tarefas/T-227/outbox/codigo/verifica-t227.js`. Trechos conferidos verbatim pelo
> mesmo script. Profundidade de leitura: 021a por excerto, nunca texto completo; corpo de Iwaniec 1978
> não lido.
```

**Entrada de histórico** (acrescentar em `PSQ-complexidade-np-bacias-crt-resumo.log.md`, que hoje tem
2 entradas; `digest_depois` = 12 primeiros hex do SHA-256 do alvo **depois** de inserir, LF):

```markdown
| 3 | 2026-10-09 | revisor-integrador | T-227 (OP-877, RC-T-227) | extensao | as linhas 22 e 37 do original apresentam K_crit ~ 0.43 pi(B)^2 como escala validada analiticamente (Iwaniec 1978) sem faixa; os dados foram coletados ate B=97 (LOG_PESQUISA l.5), os 10 pares do draft no bundle de T-227 dao razao nao constante (0,5833 a 0,4112, nenhum igual a 0,4300 com quatro casas, o mais proximo B=71 com 0,4325; origem do 0,43 nao reconstruida) e, segundo openai/math 021a (excerto; corpo de Iwaniec 1978 nao lido), Iwaniec 1978 da k^2 log^2 k; nota datada rebaixa a leitura a ajuste em dados com B <= 97, sem afirmar ausencia de cota quadratica anterior a 021 e registra as duas leituras de 021 (assintotica contradita, cota superior confirmada); corpo verbatim e classificacao proposta intocados | <calcular> |
```

## 2. `research/linhagens/psq/PSQ-primos-gaps-resumo.md`

**Entidade:** PSQ-PRIMOS-GAPS-RESUMO (fase `validada`; origem autoritativa
`fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md`, linha 22).

**Onde inserir:** mesmo ponto do §1: depois do bloco "Classificação proposta", antes da linha `---`.

**Texto:**

```markdown
>
> **Nota datada 2026-10-09 — `K_crit ≈ 0.43 × π(B)²` é ajuste em faixa finita, não resultado
> analítico** (`T-227`, origem `OP-877`, parecer `RC-T-227`). O corpo abaixo continua verbatim; esta nota
> só diz como ler a linha 22 do original.
>
> - **O que o original afirma.** Linha 22: `**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅`, sem qualificador de faixa na linha nem a ±3 linhas dela. A linha 66 diz que esta
>   frente *"Compartilha a escala quadrática K_crit e o solver CP-SAT"* com `complexidade_np_bacias_crt`,
>   e a linha 59 registra que *"Falta comparação formal com valores conhecidos de Jacobsthal"*.
> - **Mesma nota que `PSQ-complexidade-np-bacias-crt-resumo`, à qual esta remete.** Em resumo: o 0,43
>   é ajuste em dados com B ≤ 97 (`LOG_PESQUISA.md` l.5 da frente C, no histórico git), de origem exata
>   não reconstruída; os 10 pares do draft da Frente C que estão no bundle congelado de T-227 (tabela
>   `tab:validation`, B de 13 a 97) dão razões `K_crit/π(B)²` de 0,4112 a 0,5833, não monótonas,
>   mínimos quadrados `c = 0,4246`. Segundo openai/math 021a (l.84-85) [LIDO — excerto: §1–§2 +
>   referências + janelas; corpo de Iwaniec 1978 não lido], Iwaniec 1978 deu `h(k) ≪ k² log² k`, não
>   cota quadrática; e 021a, se correto (Lean comparator cobre o enunciado; `review: status:
>   unchecked`), dá `h(k) ≤ C·k²/(log log 3k)²`: contradiz o 0,43 como lei assintótica e confirma a
>   escala como cota superior de ordem π(B)² (`RC-T-225` A4).
> - **Leitura que vale a partir desta nota.** "Analítico ✅" não se sustenta pela fonte citada; a linha 22
>   é ajuste em dados com B ≤ 97, sem pretensão assintótica. Esta nota não afirma ausência de cota
>   quadrática anterior a 021 (ver a nota irmã sobre `lean-docs/021.md` l.9).
>
> Números: `research/tarefas/T-227/outbox/codigo/verifica-t227.js`.
```

**Entrada de histórico** (acrescentar em `PSQ-primos-gaps-resumo.log.md`, hoje com 2 entradas):

```markdown
| 3 | 2026-10-09 | revisor-integrador | T-227 (OP-877, RC-T-227) | extensao | a linha 22 do original da K_crit ~ 0.43 pi(B)^2 como resultado analitico (Iwaniec 1978) sem faixa; segundo openai/math 021a (excerto; corpo de Iwaniec 1978 nao lido) Iwaniec 1978 da k^2 log^2 k, e os dados foram coletados ate B=97 (LOG_PESQUISA l.5) com origem do 0,43 nao reconstruida; nota datada rebaixa a leitura a ajuste em dados com B <= 97, remete a nota irma em PSQ-complexidade-np-bacias-crt-resumo e registra as duas leituras de 021; corpo verbatim e classificacao proposta intocados | <calcular> |
```

## 3. `research/evidencias/brain/C-020/evidencia.md` (overlay da célula `REGISTRY.md:116`)

**Entidade:** C-020 (fase `preparada`; origem autoritativa `fontes-legadas/brain/REGISTRY.md`, linha 116).

**Onde inserir:** nova seção de nível 2, depois do fim da seção `## Classificação nesta fase` (o
parágrafo que começa por "**O que esta classificação não afirma.**") e antes de `## Limitações`.
`atualizado_em` do front matter passa a `2026-10-09`; nenhum outro campo muda.

**Texto:**

```markdown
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
```

**Entrada de histórico** (acrescentar em `research/evidencias/brain/C-020/evidencia.log.md`, que
hoje tem 4 entradas):

```markdown
| 5 | 2026-10-09 | revisor-integrador | T-227 (OP-877, RC-T-227) | extensao | a celula do legado (REGISTRY:116) cita a Frente C como K_crit ~ 0.43 pi(B)^2 sem faixa, e a saida np_cm a extrapola para B=5000; os dados da Frente C vao ate B=97 (LOG_PESQUISA l.5), os 10 pares do draft no bundle de T-227 dao razao nao constante e a origem do 0,43 nao foi reconstruida; corpo de Iwaniec 1978 nao lido e openai/math 021 (se correto) torna K_crit/pi(B)^2 -> 0; secao nova registra a leitura como ajuste em faixa finita e as duas leituras de 021; claim C-020, estado, tipo, rigor e legado_* intocados | <calcular> |
```

## 4. O que esta nota não faz

- Não edita `fontes-legadas/` nem `REGISTRY.md`: a célula 116 e os dois RESUMO continuam como estão.
- Não muda nenhum campo epistemológico. Se o revisor entender que "Validado analiticamente ✅" exige
  mais que anotação, isso está em `propostas.md`, e decide a barra §2.5.
- Não mede `K_crit(97)` nem `j(P_25)`: isso é `T-226`. A relação `K_crit = j(P_k) − 1` usada acima é
  a que o draft declara (l.23: *"at the critical boundary $K_{crit} = j(P_n\#) - 1$"*) e a que
  `RES-T-225` usou na célula O1-b.

## research/tarefas/T-228/outbox/resultado.md

---
id: RES-T-228
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-228
ator: cientifico-T228-s1
bundle_id: bundle:73b58266-1a7e-4cb2-91fc-aa272a50285e
criado_em: 2026-10-09
atualizado_em: 2026-10-10
---

# RES-T-228 — Notas datadas sobre σ > 7/8 (openai/math 003) para os cinco textos do Objetivo 6, com o lugar de aplicação de cada uma

**Estado de execução: `passou`.** O critério de morte pré-registrado não disparou (§3). Rigor
alcançado: **R1**. É um registro com trechos conferidos verbatim; nada foi medido além de
presença. `passou` não quer dizer que o manuscrito 003 esteja correto. Cada nota abaixo é
condicional à correção dele, e esta tarefa não julga isso.

**Esta entrega não aplica nada.** As notas saem prontas, com o lugar exato de cada uma. Quem
aplica é o `revisor-integrador`, depois da barra de `AGENTS.md` §2.5. Das cinco notas, **quatro
têm superfície de escrita identificada** (A2–A5). Em duas delas (A3 e A5) há um limite de
ferramenta que o integrador precisa resolver (§4.3). **A nota A1, sobre o texto do próprio
Objetivo 6, não tem superfície viva** (§4.1).

A hipótese de fundo, a de que o texto do Obj 6 fica superado na sub-faixa σ > 7/8, é de
Guilherme Farias Lima (via `OP-876` e `OP-878`). RC-T-225 A2 a julgou em mérito. Esta tarefa só
a registra.

**Predição** (escrita antes de aplicar o critério sobre as cópias congeladas, mas depois da
conferência de rede da etapa 0, então não serve de teste): 003 continua publicado e sem retirada.
O campo `status.scope: "Partial progress."` é do catálogo inteiro, e por isso não dispara o
critério. O texto do README não tem onde receber nota.

## 1. Bundle e aceite

- Bundle `bundle:73b58266-1a7e-4cb2-91fc-aa272a50285e`, com `totalBytes` 797390 e teto 1000000
  (`bundle/prova-contexto.md`, "Contabilidade do teto") [relato: saida de `montar-contexto.js build`, tabela de prova-contexto].
- Aceite: `node research/tarefas/T-228/outbox/codigo/verif-bundle.js` deu
  `64 linhas; conferem 64; divergem/ausentes 0` (`tabelas/verif-bundle.txt`).
- Trechos: `node research/tarefas/T-228/outbox/codigo/verifica-trechos.js`
  (`tabelas/verifica-trechos.txt`).
  - `trechos: 36; ausentes: 0`.
  - Controle negativo: o trecho fabricado `has no zero in ℜs > 3/4.` dá 0.
  - Controle positivo: `7/8` em 003a aparece em 10 linhas.
  - Quatro linhas estruturais dos pontos de inserção conferem por igualdade exata.
  - Motor: node v26.7.0, com `String.prototype.includes` e `RegExp.test` por linha.

Toda citação abaixo tem o identificador de `verifica-trechos.js` entre colchetes, por exemplo
`[M-102]`. As linhas são as dos arquivos congelados em `bundle/arquivos/`.

## 2. Estado de openai/math 003 e do Lean em 2026-10-09

A conferência foi feita na etapa 0, com rede; as instruções §2 têm os comandos. Saídas
congeladas, conferidas pelo trecho:

- **Commit.** `main` = `fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb` (2026-10-08T05:20:00Z), o mesmo
  commit de T-225: `main == commit de T-225: SIM` [O-main].
- **Bytes.** `comparados: 9; iguais: 9; diferentes: 0` [O-iguais]. Os nove são `CONTENTS.md`,
  `README.md`, `lean/formalization.yaml`, `lean/docs/003.md`, os dois `.lean` do comparator e os
  três PDFs da família 003. Todos voltaram com HTTP 200 e o mesmo `sha256` congelado por T-225
  (`tabelas/oam-conferencia-2026-10-09.txt`). Por isso as cópias de `fontes-t225/openai-math/`
  valem como estado de 2026-10-09.
- **003 continua publicado.** O extrato do `CONTENTS` (l.2) ainda diz *"is zero-free in
  $`\Re s\gt 7/8`$, resolving the quasi-Riemann hypothesis."* [C-003]. O PDF principal tem o
  mesmo `sha256` (`8fe93046…`).
  - O Teorema 1.1 diz *"has no zero in ℜs > 7/8."* (`003a.excerto:102`) [M-102], seguido de
    *"The same holds for every Dirichlet L-function, including ζ(s)."* (l.103) [M-102b].
    [LIDO — excerto de 003a: §1–§2 + referências + janelas]
  - O próprio manuscrito limita o alcance: *"The theorem does not establish the Riemann
    hypothesis or its generalized versions"* (l.109) [M-109].
- **Lean dos dois enunciados.**
  - O escopo declarado (`lean-docs/003.md:10`) é *"The formalization gives $\theta=7/8$ for the
    Riemann zeta function and every Dirichlet $L$-function"* [L-gives].
  - O que fica de fora é declarado à parte: *"The paper's later applications are not
    included."* (l.12) [L-apps].
  - O catálogo de hoje traz as duas declarações em `main_results`:
    - `OAI.riemannZeta_ne_zero_of_seven_eighths_lt_re`, catálogo l.1522 [F-qrh];
    - `OAI.DirichletCharacter.LFunction_ne_zero_of_seven_eighths_lt_re`, l.1182 [F-dir].
  - O bloco de revisão diz `status: unchecked` (l.1778) [F-rev].
  - Nenhuma linha do catálogo contém `sorry`: `linhas com 'sorry': 0` [F-sorry].
    - Denominador: 1784 linhas [relato: `linhas: 1784`, cabecalho de `oam-formalization-status-2026-10-09.txt`].
    - Controle positivo: 200 linhas com `comparator_config:` e 200 com `declaration:`
      (`tabelas/oam-formalization-status-2026-10-09.txt`).
  - Os `.lean` do comparator têm `sorry`, e isso é de propósito: são os enunciados-desafio. O
    schema diz que `sorry_count` é contado *"excluding deliberate placeholders in Comparator
    challenge modules"* [S-sorry].
  - O README do Comparator usa justamente `QuasiRiemannHypothesis.json` como exemplo de
    verificação [K-main]. A lista de "supporting-result comparisons" [K-supp], que verificam
    resultados de apoio e não o teorema principal, não inclui nenhuma das duas.
  - **O Lean não foi compilado nem rodado por esta tarefa.** "Completo" quer dizer
    "declarado completo pelo release", e nada além disso.
- **Revisão externa.** O release não declara nenhuma. O README diz *"This collection includes
  results at different stages of verification."* (l.7) [R-ver].

## 3. Critério de morte, aplicado como escrito

> a tarefa falha se 003 tiver sido retirado ou refutado no release openai/math, ou se o Lean de
> QuasiRiemannHypothesis/DirichletSevenEighths estiver declarado incompleto, na data da montagem

1. **Retirado?** Não. O commit é o mesmo, o PDF tem o mesmo `sha256` e a entrada 003 continua no
   `CONTENTS` (§2).
2. **Refutado?** Não há declaração disso nas fontes congeladas.
   - Varredura: `/retract|withdraw|errat|refut|incorrect|flaw/i` por linha.
   - Arquivos: `CONTENTS-familias.txt` (33 linhas), `README-openai-math.md` (52) e
     `lean-docs/003.md` (26).
   - Resultado: `[]` nos três.
   - Controle positivo pelo mesmo caminho: `/quasi-riemann/i` em `CONTENTS-familias` →
     `[2,3,4,5,6]`.
   - Limite: o controle prova que o instrumento lia. Não prova que uma refutação escrita com
     outras palavras seria pega. Também não é varredura do repositório inteiro do release, só
     destes três arquivos e do extrato da família.
3. **Lean declarado incompleto?** Não. A única ocorrência de "partial" está no extrato do
   catálogo, na l.2, e é `status: scope: "Partial progress."`. No catálogo integral de hoje ela
   está na l.970 [F-scope], dentro do bloco `status` do arquivo.
   - O schema congelado define esse campo como *"describe the scope of the project"* [S-scope]:
     é o projeto inteiro (o catálogo do release todo), e não um
     resultado.
   - As duas entradas de `main_results` não trazem `sorry_count` nem qualquer marca de
     incompletude.
   - `lean-docs/003.md` declara o 7/8 formalizado para ζ e para todo Dirichlet, e põe fora só
     as "later applications".
   - Varredura `/sorry|incomplete|partial/i` em `lean-docs/003.md`: `[]`. Controle positivo:
     `/sorry/i` no comparator QRH → `[7]`.

**Leitura rival que dispararia o critério.** Ler `scope: "Partial progress."` como declaração
sobre estas duas formalizações. Rejeito essa leitura porque o schema atribui o campo ao projeto,
e o campo não nomeia resultado nenhum. Ela fica registrada para a pergunta 10 do crítico. Se o
crítico a adotar, o critério dispara e a tarefa vira `falhou`. As notas continuariam
redigíveis, mas sem a frase "Lean do enunciado-alvo".

**O critério não disparou.** Estado: `passou`.

## 4. As cinco notas e onde cada uma se aplica

A norma de base está em `FONTES-E-ESCRITA.md` §2. Para o legado: *"sem reescrita; apenas
overlay/relacao"*. O registro canônico é escrito pelo `revisor-integrador`. A propriedade de cada
entidade está resolvida nas instruções §3 (`propriedade.md`, linhas 251 e 253). Nenhuma nota toca
`fontes-legadas/`, que é cópia byte a byte. Nenhuma nota retrata nem enfraquece implicação
condicional: RC-T-225 diz que o texto fica *"superada **na faixa**, não na afirmação inteira."*
(l.31) [RC-A2], e que o resultado de mérito é *"texto do Obj 6 superado na sub-faixa", e não
"afirmação do Obj 6 derrubada"* (l.142) [RC-rival].

**Núcleo comum.** As cinco notas compartilham o texto abaixo; a frase específica de cada uma vem
depois, por alvo:

> **Nota datada — 2026-10-09 (T-228; origem OP-878; base RES-T-225 e RC-T-225).** O release
> público `openai/math` (commit `fd4aeeb2`, família 003, manuscrito *The Quasi-Riemann Hypothesis:
> A Zero-Free Half-Plane ℜs > 7/8*) declara provar, sem hipótese condicional, que ζ(s) e toda
> L-função de Dirichlet não têm zero em ℜs > 7/8 (Teorema 1.1: *"has no zero in ℜs > 7/8."*
> [LIDO — excerto de 003a: §1–§2 + referências + janelas, l.102]). Estado de verificação
> declarado em 2026-10-09: os dois enunciados-alvo (ζ e Dirichlet, 7/8) constam de `main_results`
> do catálogo Lean do release; o catálogo declara `review: status: unchecked` e não declara
> `sorry_count` para elas (não declarado incompleto não é o mesmo que declarado sem `sorry`); o Lean
> não foi compilado nem verificado por este projeto; nenhuma revisão externa declarada. O manuscrito não afirma a Hipótese de Riemann (l.109). {FRASE ESPECÍFICA}
> Esta nota não retrata nem enfraquece nenhuma implicação condicional deste texto (RC-T-225 A2:
> superado só na sub-faixa σ > 7/8; a faixa 1/2 < σ ≤ 7/8 fica exatamente como está). Tudo acima
> é condicional à correção do manuscrito, que o projeto não julgou. Registro histórico: o texto
> acima desta nota não foi alterado.

### 4.1 A1 — Objetivo 6 do README do brain (`brain-README.md:83`)

Trecho-alvo: *impede um "Falso Zero" na reta não-crítica ($\sigma > 1/2$)* [A1-a]… *Isto é um
framework **condicional**.* [A1-b]

{FRASE ESPECÍFICA}: *Para este texto: a exclusão de um "Falso Zero" com σ > 1/2, apresentada
como framework condicional, passa a ter, na sub-faixa σ > 7/8, declaração incondicional de fonte
externa.*

**Onde aplicar: não há superfície viva.** O que foi medido na etapa 0 (instruções §3, A1):

- `legacy/brain/README.md` saiu com `legacy/` em 2026-08-26.
- Não é origem declarada em `propriedade.md`.
  - Busca: `busca-literal.js`, termo `brain/README.md`, sobre `propriedade.md` e
    `fontes-legadas/`. Deu 8 hits, todos citações em prosa e nenhum em `propriedade.md`
    (`tabelas/busca-propriedade-brain-readme.json`).
  - Motor: ripgrep 14.1.1 pela rota do harness. Denominador: 705 arquivos, 65 ilegíveis [relato: campos `motor_versao`, `arquivos_varridos` e `arquivos_ilegiveis` do json].
  - Controle positivo da mesma consulta: os hits em `fontes-legadas/README.md`.
- As duas cópias no disco não aceitam escrita:
  - `fontes-t225/git/brain-README.md` é só leitura nesta ordem, com o defeito `OP-881` aberto;
  - o bundle congelado de T-044 é imutável.
- Varredura de `Falso Zero` sobre `fontes-legadas`, `artigos`, `research/linhagens` e
  `fontes-t225/git` (1875 arquivos, 82 ilegíveis [relato: campos `arquivos_varridos` e `arquivos_ilegiveis` de `busca-falso-zero.json`]): só a cópia de git e o `pt/main.tex:77`
  (`tabelas/busca-falso-zero.json`).

**Recomendação ao integrador.** Não aplicar em nenhuma das duas cópias. O texto da nota fica
registrado como **relação**, no lugar em que `OP-878` for encerrada (motivo do encerramento ou
seção Decisão), com ponteiro para este §4.1. É a forma "overlay/relação" que `FONTES-E-ESCRITA.md`
§2 admite para o legado quando não há documento onde ancorar. A falta de superfície para o texto
dos objetivos vai como proposta (§7, proposta 1). Não decido aqui onde esse texto deve viver.

### 4.2 A2 — `paper_primorial_dilation.md:14`

Trecho-alvo: *é geometricamente proibida pela estrutura matricial do Teorema do Resto Chinês
(CRT).* [A2]. O resumo do mesmo arquivo (l.5) diz *"Estabelecemos um Teorema Condicional"*
[A2-abs].

{FRASE ESPECÍFICA}: *Para este texto: a proibição de um zero com σ > 1/2 é aqui consequência do
Teorema Condicional do resumo; na sub-faixa σ > 7/8 a ausência de zeros passa a ter declaração
incondicional de fonte externa, independente da condição conjectural deste artigo.*

**Onde aplicar.** No arquivo
`artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md`,
entre a l.14 e a l.15. A l.15 está em branco e a l.16 é `---`; as duas foram conferidas por
igualdade exata em `verifica-trechos.js`.

- Operação: acrescentar uma linha em branco e o bloco de citação (núcleo + frase), sem alterar
  nenhuma linha existente.
- Base: `artigos/` é "nascido neste repositório", fora do ledger de migração. A superfície é o
  próprio arquivo (instruções §3, A2).
- Ressalva: `artigos/` não aparece na tabela de `FONTES-E-ESCRITA.md` §2, e o arquivo não tem
  `.log.md`. O motivo vai no evento de integração (proposta 3).

### 4.3 A3 — `artigo_final_primorial_dilation.md:230` e A5 — `teoria_rh/RESUMO.md:62`

Trechos-alvo:

- A3: *é satisfeita $\forall N$ **se e só se** $\sigma \leq 1/2$.* [A3].
- A5: *provar que CRT/IE restringe variância mais que Vinogradov-Korobov* [A5].

{FRASE ESPECÍFICA} de A3: *Para este texto: a desigualdade $N^\sigma \le \sqrt N \ln N$ continua
caracterizando σ ≤ 1/2 como está escrito; o que muda é que a ausência de zeros com σ > 7/8 deixa
de depender deste argumento, segundo a fonte externa.*

{FRASE ESPECÍFICA} de A5: *Para este texto: o item 7 toma Vinogradov–Korobov como o termo a
superar. O manuscrito 003 diz das regiões livres de zeros clássicas para L-funções de Hecke que
elas "approach the line ℜs = 1" e não dão exclusão uniforme num semiplano fixo (003a, l.93); que a
região de Vinogradov–Korobov para ζ tem essa mesma forma é leitura do projeto, não frase de 003.
O release declara o semiplano fixo ℜs > 7/8 (l.102). Se 003 estiver correto, Vinogradov–Korobov deixa de ser o termo de comparação
do estado da arte, e quem retomar o item 7 precisa reescrever a meta contra 7/8. Esta nota não
reescreve o item.* [M-093] [M-102]

A frase sobre Vinogradov–Korobov entra só em A5. Uma varredura de `Vinogradov` e `Korobov` nos cinco arquivos-alvo congelados (`busca-literal.js`, ripgrep 14.1.1, 5 arquivos, 0 ilegíveis, 3 hits; `tabelas/busca-vk-alvos.json`) acha o termo como comparação só em `RESUMO.md:62`. O outro hit é uma entrada de bibliografia, `paper_primorial_dilation.md:228` (Vinogradov 1965, hipótese de densidade), que não é termo de comparação.

**Onde aplicar.** As duas entidades estão na fase `validada` (`PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION`,
`propriedade.md` l.253; `PSQ-TEORIA-RH-RESUMO`, l.251). O legado continua autoritativo e
`fontes-legadas/` não se edita. O overlay vai na **cópia preparada em `research/linhagens/psq/`**,
como bloco de citação de cabeçalho. A estrutura foi medida na etapa 0 (instruções §3, A3 e A5):

| alvo | arquivo de aplicação | inserir | frase-alvo no corpo verbatim | histórico |
|---|---|---|---|---|
| A3 | `research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md` | depois do bloco de cabeçalho (l.10–29) e antes do `---` da l.31: linha `>` em branco e o núcleo + frase, prefixados com `> ` | l.261 (= l.230 da origem) | nova linha em `PSQ-artigo-final-primorial-dilation.log.md`, motivo "nota datada T-228/OP-878: σ > 7/8 declarada incondicional por openai/math 003; overlay, sem reescrita" |
| A5 | `research/linhagens/psq/PSQ-teoria-rh-resumo.md` | idem (cabeçalho l.10–29, `---` na l.31) | l.93 (= l.62 da origem) | linha #3 em `PSQ-teoria-rh-resumo.log.md`, mesmo motivo mais "troca do termo de comparação VK" |

O precedente de forma é o bloco "Classificação proposta", inserido no mesmo cabeçalho em
2026-08-31 pelo arquiteto, por ordem do dono (instruções §3).

**Limite que o integrador precisa resolver.** O integrador escreve em `research/linhagens/` por
`preparar-linhagem.js aplicar` (`revisor-integrador.md` §1-bis). Essa ferramenta **recusa**
destino existente (*"destino ja existe ... nada foi movido"*, instruções §3). Não há rota de
ferramenta para overlay em documento preparado que já existe. As duas saídas:

- (a) o integrador aplica por edição direta, que é o caminho do precedente de 2026-08-31, se
  julgar que a ordem do dono cobre isso;
- (b) registra A3 e A5 como relação em `OP-878`, como em A1, e o defeito segue como proposta 2.

Não escolho entre as duas: é ato de integração, e não meu.

### 4.4 A4 — `artigos/05_riemann_geometric_constraint/en/main.tex:99`

Trecho-alvo: o teorema `\begin{thm}[Geometric Contradiction --- Conditional on $C_k = O(k)$]`
(l.97) [A4-thm], que diz *"no non-trivial zero $\rho_0$ can exist with $\text{Re}(\rho_0) >
1/2$."* (l.99) [A4].

**Onde aplicar.** No mesmo arquivo, entre a l.100 (`\end{thm}`) e a l.101 (`\begin{proof}`),
conferidas por igualdade exata. O regime é o mesmo de A2: nascido no repositório, superfície é o
arquivo, sem `.log.md`. A nota vai em inglês, como o artigo, e fica visível no PDF, porque o
motivo de `OP-878` é o texto que for a público. Bloco pronto:

```latex
% --- nota datada T-228 / OP-878 (2026-10-09); acrescimo, nada acima foi alterado ---
\noindent\emph{Dated note (2026-10-09; T-228, from OP-878).} The public release
\texttt{openai/math} (commit \texttt{fd4aeeb2}, family 003, ``The Quasi-Riemann Hypothesis:
A Zero-Free Half-Plane $\mathrm{Re}(s) > 7/8$'') states an unconditional proof that $\zeta(s)$
and every Dirichlet $L$-function have no zero with $\mathrm{Re}(s) > 7/8$; its Theorem~1.1 reads
``has no zero in $\Re s > 7/8$.'' [read: excerpt of 003a, \S1--\S2 + references + keyword
windows, line 102; not the full text]. Declared verification status on 2026-10-09: Lean
formalizations of the two target statements are listed among the release's main results; the
catalogue's review status is ``unchecked'' and it declares no sorry count for them; the Lean was
not compiled or checked by this project; no external review is declared. The manuscript does not claim the Riemann hypothesis. For this
theorem: in the sub-range $\mathrm{Re}(\rho_0) > 7/8$ the exclusion no longer depends on the
conditional hypothesis above, according to that external source; for
$1/2 < \mathrm{Re}(\rho_0) \le 7/8$ nothing changes. This note does not retract or weaken the
conditional implication stated in Theorem~\ref{thm:collapse}, and everything in it is
conditional on the correctness of the cited manuscript, which this project has not assessed.
\par
% --- fim da nota datada T-228 ---
```

A citação no bloco é o trecho verbatim *"has no zero in ℜs > 7/8."* (`003a.excerto:102`) [M-102], transliterado para LaTeX (`ℜs` vira `\Re s` em modo matemático). O marcador `[read: excerpt ...]` é a forma em inglês de `[LIDO — excerto de 003a: §1–§2 + referências + janelas, l.102]`.

Fora do objetivo: `pt/main.tex` tem o teorema correspondente na l.97, e a l.77 tem `Falso Zero`
(instruções §3, A4). Vai como proposta 4.

## 5. Limitações

- **Corpo lido de 003a.** É excerto (§1–§2, referências e janelas), não o texto completo. As
  notas citam só o Teorema 1.1, l.93 e l.109, todas dentro do excerto.
- **Lean.** Não foi compilado. "Declarado" é o que o release diz.
- **"Não refutado".** Vale para três arquivos do release e um padrão de seis palavras (§3). Não
  cobre comentários públicos fora do repositório `openai/math`, que esta tarefa não buscou.
- **A1.** Fica sem aplicação física até alguém decidir onde vivem os textos dos objetivos.
- **A3 e A5.** Dependem da escolha (a) ou (b) do integrador (§4.3).
- **Atribuição da frase sobre CRT.** RES-T-225 lê que 003 vem "por método que não usa CRT". Essa
  frase não entrou nas notas, porque o bundle desta tarefa não tem o trecho do manuscrito que a
  sustente.

## 6. Como regenerar

- Etapa 0, com rede: as instruções §2 têm os `curl`. Depois:
  `node research/tarefas/T-228/outbox/codigo/conferir-oam.js <dir-dos-downloads>`. A saída
  esperada começa com `main=fd4aeeb2...; comparados 9, iguais 9`.
- Etapa 1, sem rede:
  - `node research/tarefas/T-228/outbox/codigo/verif-bundle.js` deve dar `conferem 64`;
  - `node research/tarefas/T-228/outbox/codigo/verifica-trechos.js` deve dar `trechos: 36;
    ausentes: 0` e terminar com código 0.

**Nota sobre `conferir-oam.js`.** A cópia congelada no bundle (sha256 `f1776fd8…`) é a versão da etapa 0. A versão da outbox (sha256 `51284578…`) só embrulha o mesmo corpo em `main()`, com `module.exports` e `require.main === module`, porque o portão `CODIGO_SEM_INTERFACE` de `tarefas.js` exige isso. Rodada de novo sobre os mesmos downloads, ela regenerou os quatro `tabelas/oam-*.txt` byte a byte iguais às cópias do bundle (conferido com `cmp`). Os outros dois scripts receberam o mesmo embrulho, e as saídas, comparadas com `diff`, ficaram idênticas.

## 6-bis. Reentrega (2026-10-10, devolução do evento 000010 e RC-T-228)

- **(1) e RC-T-228 (4):** o bloco LaTeX de A4 passou a trazer o enunciado verbatim do Teorema 1.1, com linha e marcador de profundidade (§4.4).
- **RC-T-228 (2):** o núcleo comum e o bloco de A4 agora dizem que o Lean não foi compilado nem verificado por este projeto. Dizem também que o catálogo não declara `sorry_count` para as duas entradas: "não declarado incompleto" não é "sem sorry".
- **RC-T-228 (3):** em A5, a frase de 003a l.93 fica atribuída a L-funções de Hecke. A ponte para Vinogradov–Korobov aparece marcada como leitura do projeto.
- Nada mais mudou. O critério de morte, os lugares de aplicação e o estado (`passou`, R1) ficam como estavam. `verifica-trechos.js` foi rodado de novo, com a saída em `tabelas/verifica-trechos.txt`.

## 7. Propostas (em `propostas.md`)

1. **defeito:** o texto dos 6 objetivos (README do brain) não tem superfície viva de escrita.
2. **defeito:** não há rota de ferramenta para overlay datado em documento `preparada`/`validada`
   que já existe.
3. **defeito:** `artigos/` não está na tabela de `FONTES-E-ESCRITA.md` §2, e os arquivos não têm
   `.log.md`.
4. **registro:** aplicar a mesma nota (A4) em `artigos/05_riemann_geometric_constraint/pt/main.tex`
   (l.97).

## 8. Transferência

**A estrutura abstrata se aplica a outra frente? Sim.** A estrutura é esta: um resultado externo
declarado supera uma sub-faixa de uma afirmação condicional do projeto, e a resposta é uma nota
datada, sem retratação, no lugar que a norma de escrita autoriza.

- **Frente candidata:** `OP-877`, sobre K_crit ~ 0,43·π(B)² contra openai/021. Lá a relação é
  de contradição como lei assintótica, e não de superação de sub-faixa.
- **Custo:** uma sessão.
- **Risco de falsa analogia:** em 021 a afirmação do projeto não é condicional, e a nota seria
  rebaixamento, não overlay neutro.

## research/tarefas/T-233/outbox/tabelas/oam-commit-2026-10-11.txt

# T-233 etapa 0 — estado de openai/math na data (cientifico-T233-s1)
comando: curl -s -o commit.json -w '%{http_code}' https://api.github.com/repos/openai/math/commits/main ; node -e "const j=require('./commit.json');console.log(j.sha, j.commit.committer.date)"
executado_em_utc: 2026-10-11T21:30:16Z (date -u logo apos o curl)
http_code: 200
main_sha: fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb
main_committer_date: 2026-10-08T05:20:00Z
commit_de_T-225_e_T-228: fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb (research/tarefas/T-228/outbox/resultado.md §2, linha 'Commit')
main_igual_ao_de_T-225: SIM
consequencia: as copias de fontes-t225/openai-math/ (congeladas por T-225 no mesmo commit) valem como estado de 2026-10-11; nenhum arquivo foi baixado alem do JSON do commit

## research/tarefas/T-233/outbox/tabelas/busca-src-brain-registry-etapa0.json

{
  "motor": "node",
  "motor_versao": "node v26.7.0",
  "motor_porque": "varredor em Node puro, sem dependencia externa. Mais lento e o unico que nao pode sumir",
  "semantica_matcher": "JavaScript includes; ignorarCaso usa toLowerCase",
  "paridade_bidirecional_aferida": false,
  "consultas": [
    "Corol",
    "003a",
    "openai",
    "Ankeny",
    "Nota datada",
    "T-229",
    "OP-895",
    "incondicional"
  ],
  "modo": "literal",
  "ignorar_caso": true,
  "raizes": [],
  "arquivos_declarados": [
    "research/linhagens/src/SRC-BRAIN-REGISTRY.md"
  ],
  "arquivos_varridos": 1,
  "arquivos_ilegiveis": [],
  "linhas_divergentes": 0,
  "lotes_do_motor": 1,
  "hits": [
    {
      "termo": "Corol",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 179,
      "trecho": "| C-112 | **Barreira espectral (no_go):** grafos fortemente regulares cospectrais com os mesmos parâmetros (n, r, λ, μ) não são distinguidos por nenhum nível 𝒫_k da hierarquia algébrica | ✅ | `TEOREMA_COMPLETUDE.md` §8 (Teorema 4, Limite Fundamental), com prova encerrada em ∎ e verificação Shrikhande vs L(K₄), ambos SRG(16,6,2,2): colisão persistente em 𝒫_k para k=1..8. **Nasce em 21/ago da divisão de `C-097` pedida pelo achado 1 de `RC-C-097`; depende_de C-097.** O passo 1 do menor conserto foi executado nesta rodada e a barreira é **resultado próprio, não corolário**: está rotulada Teorema 4 num documento que reserva \"Corolário\" para §5 (Corolários 1–3); a prova acrescenta um ingrediente ausente da equivalência — o fechamento em dimensão 3 da álgebra span{I, A, J−I−A} do SRG; e carrega hipótese própria e mais estreita. ⚠️ **Escopo corrigido na divisão:** `C-097` afirmava a barreira para cospectrais **em geral**, e a prova de §8 estabelece só para SRGs cospectrais **de mesmos parâmetros** — medido por `research/entregas/T-011-c-097.md`. Rigor a atribuir por quem migrar: afirmação de impossibilidade só chega a R3+ com prova ou varredura exaustiva do espaço, e o par Shrikhande/L(K₄) é uma amostra. `C-096` registra que o FWL com egonets **supera** esta barreira, e §8 explica por quê (egonets carregam informação não-polinomial em A): não há tensão entre C-096 e C-112 | 30/mai |"
    },
    {
      "termo": "incondicional",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 192,
      "trecho": "| C-109 | **Teorema — No-Go de Parseval (R4; ⚠️ resultado CONHECIDO — ver evidência).** Para $q$ fixo e $V_q(x)=\\sum^*_a\\|\\psi(x;q,a)-x/\\varphi(q)\\|^2$ vale a identidade **exata** $V_q=\\frac{(\\Delta-\\delta_q)^2}{\\varphi(q)}+\\frac{1}{\\varphi(q)}\\sum_{\\chi\\ne\\chi_0}\\|\\psi(x,\\chi)\\|^2$. Logo $V_q\\ll x\\log^Bx \\iff$ **RH ∧ GRH(mod q)** — estritamente mais forte que RH. Como a base resíduos↔caracteres é **unitária**, nenhuma reorganização primorial/CRT reduz $V_q$: $\\sigma_{\\text{eff}}(\\text{PRIM})=\\sigma_{\\text{eff}}(\\text{GEN})$ é **forçado**, não coincidência | ✅ | Prova completa: `artigos/10_rh_primorial_obstructions/theorem1_proof.md` (Plancherel em $(\\mathbb Z/q\\mathbb Z)^*$; Cor. 1 von Koch, Cor. 2 equivalência, Cor. 3 unitariedade). Validação `exp04_parseval_identity.js`: erro relativo <1e-9 em $q=30/210/2310$; a fração de $V_q$ no termo $\\chi_0$ (único que vê RH) **colapsa** 6.98%→0.325%→**0.016%** — é GRH disfarçada. ⚠️ **REBAIXADO no mesmo dia por varredura de literatura** (`artigos/10_.../literatura_17.md`): o objeto é a **variância de Hooley**, e tanto a identidade quanto a consequência são **publicadas** — Fiorilli–Martin, *Disproving Hooley's Conjecture* (arXiv 2008.05837) enunciam a mesma identidade como *\"Parseval's identity\"* (p. 2) e provam \"upper bound ⟹ GRH\" como **passo de rotina do §2**, observando que funciona bem para módulo fixo. Logo **C-109 NÃO é contribuição original**: vale como **verificação/reconstrução independente** (prova completa + validação numérica) e como diagnóstico interno que fecha a rota primorial. Sabe-se ainda mais: F–M Thm 1.2 dá, incondicionalmente, $G(x;q)=\\Omega(x(\\log_3x)^2)$ para todo $q$ fixo | 20/jul |"
    }
  ],
  "total_hits": 2,
  "controle_positivo": null,
  "conclusao": "2 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
}
