---
id: bundle:a5fe97ae-0ff1-429a-a890-956253c5eeee:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a5fe97ae-0ff1-429a-a890-956253c5eeee
---

# Contexto — T-229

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

## research/tarefas/T-229/fontes-externas/portao-t229.md

---
id: T229-PORTAO-PRECEDENCIA
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
gerado_por: agente-cientifico
ator: cientifico-T229-s1
tarefa_id: T-229
---

# T-229 — saidas do portao de precedencia e da varredura do texto integral de 003a (etapa 0)

Gerado na etapa 0 de `T-229` por `cientifico-T229-s1`, 2026-10-09, HEAD `7cbb573f`, Node v26.7.0,
raiz do repositorio como cwd. Este arquivo e a "saida do portao de precedencia congelada no bundle"
que o `criterio_de_morte` da tarefa nomeia. Os tres scripts auxiliares (`raizes.js`,
`rodar-portao.js`, `varrer-003a.js`) rodaram do scratchpad da sessao e estao transcritos
integralmente na secao 5; nao executam nada alem de `portao-precedencia.js` e `busca-literal.js`.

## 1. Denominador (raizes)

`raizes.js` desce a partir de oito raizes (`fontes-legadas/brain`, `fontes-legadas/labs`,
`research/evidencias`, `research/labs`, `research/linhagens`, `research/oportunidades`,
`research/revisoes`, `artigos`) e emite um `--em` por diretorio cujos arquivos decodificam
todos como UTF-8, descendo ate o arquivo quando nao. Resultado: 106 entradas `--em`,
**4418 arquivos varridos**, **82 arquivos ignorados por nao
decodificarem UTF-8** (PDF/PNG; lista abaixo). `research/tarefas/` (copias congeladas em bundles e
outboxes), `research/projecoes/` (vista gerada) e `research/avaliacoes/` ficaram FORA das raizes
de proposito: nao sao superficie de afirmacao do projeto; o `grep -r -l -i -E` da etapa 0 achou
nelas so copias das mesmas fontes.

Ignorados (nao-UTF-8): `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2022_peisert_complete_subgraphs_arxiv2205.03928.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bhowmik_barman_2023_cliques_orders_three_four_paley_type_arxiv2301.07021.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2020_moments_trace_frobenius_arithmetic_progressions_arxiv2010.15325.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/bringmann_kane_pujahari_2021_odd_moments_trace_frobenius_arxiv2112.08205.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_number_solutions_particular_equation_finite_field.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_01.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_02.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_03.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_04.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_scan_pages/carlitz_1956_page_05.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formula_3_6_crop.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_p7_formula_3_6_700dpi.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2021_hypergeometric_functions_modular_forms_arxiv2101.06303.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_hypergeometric_functions_finite_fields.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p83_corollary_3_14.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p84_theorem_3_15.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p90_theorem_4_9.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_p97_theorem_4_37.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-09.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_theorems_3_15_3_20-10.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_01.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_02.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_03.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_04.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_05.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_06.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_07.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_08.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_scan_pages/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus_page_09.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_04.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_05.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_06.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_07.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_08.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_09.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_10.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_11.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kunisky_yu_2023_sos_lower_bound_paley_clique.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_01.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_02.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_03.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_04.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_05.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_06.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_07.png`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf`, `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/yip_2020_clique_number_paley_prime_power_arxiv2004.01175.pdf`, `artigos/06_tensorial_uniformity/en/main.pdf`, `artigos/07_selberg_duplication/preprint_selberg_duplication.pdf`, `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.pdf`, `artigos/_outros-do-legado/labs/curvas_elipticas_schoof/artigo/preprint_cm_resonance.pdf`, `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf`, `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.pdf`, `artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/artigo2_fita_laboratorio.pdf`, `artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/nota_autocorrelacao_hl.pdf`, `artigos/figuras/fig1_ck_growth.pdf`, `artigos/figuras/fig1_ck_growth.png`, `artigos/figuras/fig2_rho_theorem.pdf`, `artigos/figuras/fig2_rho_theorem.png`, `artigos/figuras/fig3_angular_dist.pdf`, `artigos/figuras/fig3_angular_dist.png`, `artigos/figuras/fig4_m2_thermometer.pdf`, `artigos/figuras/fig4_m2_thermometer.png`, `artigos/puzzle135_dossie/dossie_puzzle135.pdf`.

Consequencia: o PDF `kunisky_yu_2023_sos_lower_bound_paley_clique.pdf` e os demais PDFs de
`fontes-legadas/labs/sato_tate_vertical_cliques/referencias/` nao foram lidos pelo portao.

## 2. Consulta 1 (exploratoria; so contagens)

Termos (`JSON.stringify`): `["não-resíduo","nao-residuo","nao residuo","não resíduo","nonresidue","non-residue","n(p)","Graham–Ringrose","Graham-Ringrose","Ringrose","Burgess","Ankeny","least quadratic","Tonelli","Vinogradov"]`.
Controles: `["não-resíduo::research/evidencias/externas/MED-C081-omega-exato-ate-1493.md","nao-residuo::research/labs/ramsey-paley-clique/lab.md","non-residue::artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex","nonresidue::fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt","Graham–Ringrose::fontes-legadas/brain/REGISTRY.md","n(p)::research/evidencias/n-menor-nao-residuo.js","Tonelli::research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md"]`.

Resumo (gerado de `portao1.json`, 423112 bytes, fora do bundle por ruido):

```json
{"arquivos_varridos":4418,"total_hits":1102,"por_termo":{"n(p)":728,"Vinogradov":53,"non-residue":7,"Burgess":2,"Ringrose":56,"least quadratic":3,"Graham–Ringrose":55,"Graham-Ringrose":55,"Tonelli":3,"não-resíduo":32,"nao-residuo":32,"nao residuo":32,"não resíduo":32,"nonresidue":12},"controles":[{"termo":"não-resíduo","arquivo":"research/evidencias/externas/MED-C081-omega-exato-ate-1493.md","passou":true},{"termo":"nao-residuo","arquivo":"research/labs/ramsey-paley-clique/lab.md","passou":true},{"termo":"non-residue","arquivo":"artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex","passou":true},{"termo":"nonresidue","arquivo":"fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt","passou":true},{"termo":"Graham–Ringrose","arquivo":"fontes-legadas/brain/REGISTRY.md","passou":true},{"termo":"n(p)","arquivo":"research/evidencias/n-menor-nao-residuo.js","passou":true},{"termo":"Tonelli","arquivo":"research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md","passou":true}],"consultas_efetivas":[["não-resíduo","nao residuo"],["nao-residuo","nao residuo"],["nao residuo","nao residuo"],["não resíduo","nao residuo"],["nonresidue","nonresidue"],["non-residue","non residue"],["n(p)","n p"],["Graham–Ringrose","graham ringrose"],["Graham-Ringrose","graham ringrose"],["Ringrose","ringrose"],["Burgess","burgess"],["Ankeny","ankeny"],["least quadratic","least quadratic"],["Tonelli","tonelli"],["Vinogradov","vinogradov"]],"arquivos_com_hit_np":245}
```

**Ruido declarado (OP-880, mesma familia):** o portao normaliza `n(p)` para `n p` (parenteses
descartados), entao os 728 hits de `n(p)` casam qualquer `n` seguido de `p` (ex.: `$N = p` em
`artigos/03_primorial_cryptanalysis`). O termo foi retirado da consulta 2. `Vinogradov` (53 hits)
casa so Bombieri-Vinogradov e Vinogradov-Korobov nos arquivos lidos na triagem (listados na consulta
1: teoria_rh, uniformidade_tensorial_vaughan, artigos/06, paper_primorial_dilation, AUD-ZETA23,
OP-024, OP-849, OP-878); retirado da consulta 2. O portao tambem descarta comparadores (`≤`, `>`)
na normalizacao (OP-880): nenhuma consulta desta tarefa depende de desigualdade.

## 3. Consulta 2 (congelada; a que o criterio de morte cita)

Termos (`JSON.stringify`): `["não-resíduo","nonresidue","non-residue","Graham–Ringrose","Ringrose","Burgess","Ankeny","Linnik","least quadratic","Tonelli","weak GRH","Bhargava"]`.
Controles: `["não-resíduo::research/evidencias/externas/MED-C081-omega-exato-ate-1493.md","nao-residuo::research/labs/ramsey-paley-clique/lab.md","non-residue::artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex","nonresidue::fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt","Graham–Ringrose::fontes-legadas/brain/REGISTRY.md","Graham-Ringrose::research/evidencias/brain/C-081/evidencia.md","Burgess::artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md","Tonelli::fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp"]`.
Comando: `node rodar-portao.js raizes.json portao2.json termos2.json controles2.json` (secao 5), que chama
`node research/ferramentas/portao-precedencia.js buscar --termo ... --em <106 entradas> --controle ... --max-hits 5000`.

Leitura: zero hits para `Ankeny`, `weak GRH` e `Bhargava` NESTAS consultas e NESTAS raizes; nenhum
dos tres tem controle positivo da mesma palavra (nao ocorrem em arquivo conhecido do corpus); os
oito controles provam que o instrumento lia, nao que os tres termos seriam achados.

Saida integral (stdout do portao, JSON):

```json
{
  "consultas": [
    {
      "original": "não-resíduo",
      "efetiva": "nao residuo",
      "code_points": [
        "U+006E",
        "U+00E3",
        "U+006F",
        "U+002D",
        "U+0072",
        "U+0065",
        "U+0073",
        "U+00ED",
        "U+0064",
        "U+0075",
        "U+006F"
      ]
    },
    {
      "original": "nonresidue",
      "efetiva": "nonresidue",
      "code_points": [
        "U+006E",
        "U+006F",
        "U+006E",
        "U+0072",
        "U+0065",
        "U+0073",
        "U+0069",
        "U+0064",
        "U+0075",
        "U+0065"
      ]
    },
    {
      "original": "non-residue",
      "efetiva": "non residue",
      "code_points": [
        "U+006E",
        "U+006F",
        "U+006E",
        "U+002D",
        "U+0072",
        "U+0065",
        "U+0073",
        "U+0069",
        "U+0064",
        "U+0075",
        "U+0065"
      ]
    },
    {
      "original": "Graham–Ringrose",
      "efetiva": "graham ringrose",
      "code_points": [
        "U+0047",
        "U+0072",
        "U+0061",
        "U+0068",
        "U+0061",
        "U+006D",
        "U+2013",
        "U+0052",
        "U+0069",
        "U+006E",
        "U+0067",
        "U+0072",
        "U+006F",
        "U+0073",
        "U+0065"
      ]
    },
    {
      "original": "Ringrose",
      "efetiva": "ringrose",
      "code_points": [
        "U+0052",
        "U+0069",
        "U+006E",
        "U+0067",
        "U+0072",
        "U+006F",
        "U+0073",
        "U+0065"
      ]
    },
    {
      "original": "Burgess",
      "efetiva": "burgess",
      "code_points": [
        "U+0042",
        "U+0075",
        "U+0072",
        "U+0067",
        "U+0065",
        "U+0073",
        "U+0073"
      ]
    },
    {
      "original": "Ankeny",
      "efetiva": "ankeny",
      "code_points": [
        "U+0041",
        "U+006E",
        "U+006B",
        "U+0065",
        "U+006E",
        "U+0079"
      ]
    },
    {
      "original": "Linnik",
      "efetiva": "linnik",
      "code_points": [
        "U+004C",
        "U+0069",
        "U+006E",
        "U+006E",
        "U+0069",
        "U+006B"
      ]
    },
    {
      "original": "least quadratic",
      "efetiva": "least quadratic",
      "code_points": [
        "U+006C",
        "U+0065",
        "U+0061",
        "U+0073",
        "U+0074",
        "U+0020",
        "U+0071",
        "U+0075",
        "U+0061",
        "U+0064",
        "U+0072",
        "U+0061",
        "U+0074",
        "U+0069",
        "U+0063"
      ]
    },
    {
      "original": "Tonelli",
      "efetiva": "tonelli",
      "code_points": [
        "U+0054",
        "U+006F",
        "U+006E",
        "U+0065",
        "U+006C",
        "U+006C",
        "U+0069"
      ]
    },
    {
      "original": "weak GRH",
      "efetiva": "weak grh",
      "code_points": [
        "U+0077",
        "U+0065",
        "U+0061",
        "U+006B",
        "U+0020",
        "U+0047",
        "U+0052",
        "U+0048"
      ]
    },
    {
      "original": "Bhargava",
      "efetiva": "bhargava",
      "code_points": [
        "U+0042",
        "U+0068",
        "U+0061",
        "U+0072",
        "U+0067",
        "U+0061",
        "U+0076",
        "U+0061"
      ]
    }
  ],
  "raizes": [
    "fontes-legadas/brain",
    "fontes-legadas/labs/crivagem_kummer_altas_dimensoes",
    "fontes-legadas/labs/crivo_tensorial_bridge",
    "fontes-legadas/labs/curvas_elipticas_schoof",
    "fontes-legadas/labs/generalizacao_espectral_algebrica",
    "fontes-legadas/labs/generalizacao_ruido_central",
    "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey",
    "fontes-legadas/labs/informacao_crivo_gaps",
    "fontes-legadas/labs/langlands_geometric_bridge",
    "fontes-legadas/labs/mertens_oscilacao_segunda_ordem",
    "fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/PLANEJAMENTO_EXTRACAO_MAXIMA.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6",
    "fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa",
    "fontes-legadas/labs/sato_tate_vertical_cliques/red_team",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/INDEX.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/cameron_goethals_seidel_1978_st_andrews_metadata.html",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/carlitz_1956_number_solutions_particular_equation_finite_field.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_publications_ucsd_2026-07-23.html",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/greene_1987_hypergeometric_functions_finite_fields.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.txt",
    "fontes-legadas/labs/sato_tate_vertical_cliques/teorias",
    "fontes-legadas/labs/sato_tate_vertical_cliques/validacoes",
    "fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands",
    "research/evidencias",
    "research/labs",
    "research/linhagens",
    "research/oportunidades",
    "research/revisoes",
    "artigos/01_primality_verification",
    "artigos/02_spokebit_cascade",
    "artigos/03_primorial_cryptanalysis",
    "artigos/04_primon_thermodynamics",
    "artigos/05_riemann_geometric_constraint",
    "artigos/06_tensorial_uniformity/README.md",
    "artigos/06_tensorial_uniformity/en/main.tex",
    "artigos/07_selberg_duplication/preprint_selberg_duplication.tex",
    "artigos/08_piso_dispersao",
    "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
    "artigos/10_rh_primorial_obstructions",
    "artigos/INDEX.md",
    "artigos/README.md",
    "artigos/_outros-do-legado/brain",
    "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_CM_RESONANCE.tex",
    "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md",
    "artigos/_outros-do-legado/labs/curvas_elipticas_schoof/artigo/preprint_cm_resonance.tex",
    "artigos/_outros-do-legado/labs/sato_tate_vertical_cliques",
    "artigos/_outros-do-legado/labs/survey_3_faces_crt",
    "artigos/_outros-do-legado/labs_archive/ramsey_isomorfismo_5v",
    "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf.txt",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex",
    "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex",
    "artigos/coordenadas_primoriais",
    "artigos/extras/bacias_compostas_crt",
    "artigos/extras/quantum_primorial_sieve.tex",
    "artigos/extras/revisao_documentos_teoricos/ESTRATEGIA_PUBLICACAO_REVISTA.md",
    "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/artigo2_fita_laboratorio.tex",
    "artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/dados",
    "artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/nota_autocorrelacao_hl.tex",
    "artigos/extras/spectral_thermometer.tex",
    "artigos/figuras/gerar_figuras.py",
    "artigos/puzzle135_dossie/dossie_puzzle135.tex",
    "artigos/referencias_base.bib"
  ],
  "arquivos_varridos": 4418,
  "controles": [
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "passou": true
    },
    {
      "termo": "nao-residuo",
      "arquivo": "research/labs/ramsey-paley-clique/lab.md",
      "passou": true
    },
    {
      "termo": "non-residue",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "passou": true
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "passou": true
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "passou": true
    },
    {
      "termo": "Graham-Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "passou": true
    },
    {
      "termo": "Burgess",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "passou": true
    },
    {
      "termo": "Tonelli",
      "arquivo": "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp",
      "passou": true
    }
  ],
  "hits": [
    {
      "termo": "non-residue",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "linha": 125,
      "trecho": "replacing ``quadratic residue'' by ``non-residue'' yields an isomorphic"
    },
    {
      "termo": "Linnik",
      "arquivo": "artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md",
      "linha": 208,
      "trecho": "**Análise do gap e Método de Dispersão:** A Condição (P4) não é provável incondicionalmente com a tecnologia analítica actual. Aplicando a Identidade de Vaughan e o Método de Dispersão de Linnik-Iwaniec ao módulo individual $P_k\\#$, o obstáculo recai sobre as somas trilineares (Tipo III). Usando a decomposição via CRT para somas de Kloosterman ($S(a,b; P_k\\#) = \\prod S(a_i,b_i; p_i)$) e o bound de Weil, o power saving teórico alcançável é $\\delta_{\\text{teórico}} = 1/(2(k+1))$. Para $P_4\\# = 210$, isto dá um bound individual incondicional de $\\mathcal{O}(N^{0.9})$, que é um *power saving* real sobre Siegel-Walfisz, mas insuficiente para os $N^{0.5+\\varepsilon}$ exigidos."
    },
    {
      "termo": "Burgess",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 376,
      "trecho": "4. **Burgess improvement**: Can $\\sigma^* = O(p^{3/8+\\varepsilon})$ be proven using Burgess bounds?"
    },
    {
      "termo": "Burgess",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 384,
      "trecho": "- [Bur63] Burgess, D.A. (1963). On character sums and L-series, II. *Proc. London Math. Soc.* 13, 524–536."
    },
    {
      "termo": "Ringrose",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 389,
      "trecho": "- [GR90] Graham, S.W., Ringrose, C.J. (1990). Lower bounds for least quadratic non-residues. *Analytic Number Theory (Allerton Park, 1989)*, 269–309."
    },
    {
      "termo": "least quadratic",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 389,
      "trecho": "- [GR90] Graham, S.W., Ringrose, C.J. (1990). Lower bounds for least quadratic non-residues. *Analytic Number Theory (Allerton Park, 1989)*, 269–309."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 30,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 30,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 130,
      "trecho": "| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 130,
      "trecho": "| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp",
      "linha": 21,
      "trecho": "// Find cube root of unity: g^((p-1)/3) where g is non-residue"
    },
    {
      "termo": "Tonelli",
      "arquivo": "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp",
      "linha": 108,
      "trecho": "else{// Tonelli-Shanks"
    },
    {
      "termo": "Linnik",
      "arquivo": "fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md",
      "linha": 19,
      "trecho": "- **Status:** PROMISSOR — precisa do \"método de dispersão\" de Linnik"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "fontes-legadas/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md",
      "linha": 399,
      "trecho": "nao residuo aritmetico da escolha de `π` primario / `χ₆`. As duas ressalvas que a nota manda"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 89,
      "trecho": "- A definicao de `n_p(Gamma)` conta configuracoes modulo translacao e permutacao, impondo condicoes de residuo/não-residuo em todas as diferencas. Para `Gamma = K_ell`, isso coincide com a contagem de `ell`-cliques de Paley dividida por `p`."
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 184,
      "trecho": "convenience of the reader. Choose a fixed quadratic residue and nonresidue"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 707,
      "trecho": "twist if2is a quadratic nonresidue modulop. Thus, if2is a quadratic"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 708,
      "trecho": "nonresidue modulop, that is, ifp≡3or5 (mod8), thena C = 0. Following"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 6,
      "trecho": "nonresidues. We do not consider 0 to be a quadratic residue or nonresidue, even though it"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 10,
      "trecho": "a is a quadratic nonresidue in F×"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 11,
      "trecho": "p , is a + 1 more or less likely to be a quadratic nonresidue?"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 22,
      "trecho": "(a = 4, 5, 6, 16), 5 pairs have a as a quadratic residue and a + 1 as a quadratic nonresidue"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 23,
      "trecho": "(a = 1, 7, 9, 11, 17), 4 pairs havea as a quadratic nonresidue anda+1 as a quadratic residue"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 29,
      "trecho": "quadratic residue and a + 1 is a quadratic nonresidue 25 times, a is a quadratic nonresidue"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 35,
      "trecho": "nonresidue, the following table says the frequency of the quadratic residue patterns among"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 25,
      "trecho": "least quadratic non-residue modulo p? Another possibility is, e.g., to ask about the"
    },
    {
      "termo": "least quadratic",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 25,
      "trecho": "least quadratic non-residue modulo p? Another possibility is, e.g., to ask about the"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 182,
      "trecho": "where s is any non-residue. This is closely related to the so-called “Gauss’ La st"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 433,
      "trecho": "since − 1 is a non-residue in Fp, the curve E2 is a (non-trivial) quadratic twist of E1\\n\\n--- PAGE 8 ---\\n8 V. KIRITCHENKO, M. TSF ASMAN, S. VL ˘ADUT ¸ , AND I. ZAKHAREVICH"
    },
    {
      "termo": "nonresidue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 949,
      "trecho": "require that ri − rj be a quadratic nonresidue if vi and vj are not connected by an"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1350,
      "trecho": "p denotes a quadratic non-residue."
    },
    {
      "termo": "Linnik",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1458,
      "trecho": "[GL] A.O. Gelfond, Yu.V. Linnik , Elementary Methods in the Analytic Theory of Numbers"
    },
    {
      "termo": "non-residue",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1463,
      "trecho": "[MT] K. McGown and E. Trevi ˜no, The least quadratic non-residue , preprint 2019"
    },
    {
      "termo": "least quadratic",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1463,
      "trecho": "[MT] K. McGown and E. Trevi ˜no, The least quadratic non-residue , preprint 2019"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/brain/C-076/evidencia.md",
      "linha": 72,
      "trecho": "por citação (Graham–Ringrose 1990: `n(p) = Ω(log p · log log log p)` para infinitos `p`, logo"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/brain/C-076/evidencia.md",
      "linha": 72,
      "trecho": "por citação (Graham–Ringrose 1990: `n(p) = Ω(log p · log log log p)` para infinitos `p`, logo"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "linha": 40,
      "trecho": "`complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c`"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "linha": 40,
      "trecho": "`complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c`"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "linha": 46,
      "trecho": "⚠️ **O número transcrito não regenera.** `complexity_analysis.js` usa 8 primos e mede tempo de swap, não a razão `ω₀/ln p`; o 1.17 é a média exata dos **5** primos de `pattern_search.js` (evidência de C-078), valor 1.1741. Sobre a amostra declarada (95 primos, p≤1201) a medição exata dá **1.5512**, com deriva 1.4123 → 1.6872 e ω(P₁₂₀₁)=13. O rótulo `ω = O(log p)` é falso por citação (Graham–Ringrose, via ω ≥ n(p)). Fonte: [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]. **Retratação não executada** — pendente do rito de `AGENTS.md §2.5` por [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]]."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/brain/C-081/evidencia.md",
      "linha": 46,
      "trecho": "⚠️ **O número transcrito não regenera.** `complexity_analysis.js` usa 8 primos e mede tempo de swap, não a razão `ω₀/ln p`; o 1.17 é a média exata dos **5** primos de `pattern_search.js` (evidência de C-078), valor 1.1741. Sobre a amostra declarada (95 primos, p≤1201) a medição exata dá **1.5512**, com deriva 1.4123 → 1.6872 e ω(P₁₂₀₁)=13. O rótulo `ω = O(log p)` é falso por citação (Graham–Ringrose, via ω ≥ n(p)). Fonte: [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]. **Retratação não executada** — pendente do rito de `AGENTS.md §2.5` por [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]]."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.log.md",
      "linha": 20,
      "trecho": "| 2 | 2026-08-16 | arquiteto | pergunta de validacao do dono | extensao | os dois scripts legados foram EXECUTADOS, nao so lidos: complexity_analysis.js nunca imprime 1,17 e pattern_search.js imprime a tabela P7 com linha p=13 = 1.170 e media 1.1741; precedencia da cadeia Graham-Ringrose conferida contra a literatura | f7548561ac22 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.log.md",
      "linha": 20,
      "trecho": "| 2 | 2026-08-16 | arquiteto | pergunta de validacao do dono | extensao | os dois scripts legados foram EXECUTADOS, nao so lidos: complexity_analysis.js nunca imprime 1,17 e pattern_search.js imprime a tabela P7 com linha p=13 = 1.170 e media 1.1741; precedencia da cadeia Graham-Ringrose conferida contra a literatura | f7548561ac22 |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 49,
      "trecho": "| cota inferior `ω(P_p) ≥ n(p)`, `n(p)` = menor não-resíduo (o segmento `{0,…,n(p)-1}` é clique, pois toda diferença é `< n(p)` e portanto resíduo) | **0 violações em 116 primos** |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 127,
      "trecho": "2. Graham–Ringrose (1990): `n(p) = Ω(log p · log log log p)` para infinitos `p`;"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 127,
      "trecho": "2. Graham–Ringrose (1990): `n(p) = Ω(log p · log log log p)` para infinitos `p`;"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 131,
      "trecho": "`ω(P_p) ≥ log p · log log log p` para infinitos `p`, obtida por Graham–Ringrose via menor"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 131,
      "trecho": "`ω(P_p) ≥ log p · log log log p` para infinitos `p`, obtida por Graham–Ringrose via menor"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 132,
      "trecho": "não-resíduo, é o estado da arte publicado para cliques de Paley — aparece como fundo em"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 166,
      "trecho": "nomeado e congelado é `research/evidencias/n-menor-nao-residuo.js`, que computa `n(p)` por"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 169,
      "trecho": "node research/evidencias/n-menor-nao-residuo.js 1493   # imprime p,n(p)"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md",
      "linha": 173,
      "trecho": "`n(p)` = menor não-resíduo quadrático, a cota inferior da §6."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/n-menor-nao-residuo.js",
      "linha": 2,
      "trecho": "// id: research.evidencias.n-menor-nao-residuo"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/n-menor-nao-residuo.js",
      "linha": 9,
      "trecho": "// n-menor-nao-residuo.js — produtor da coluna n(p) de MED-C081 secao 9 (OP-206)"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/evidencias/n-menor-nao-residuo.js",
      "linha": 23,
      "trecho": "// Uso: node n-menor-nao-residuo.js <p_max>"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/labs/ramsey-paley-clique/lab.md",
      "linha": 41,
      "trecho": "de P_p (n(p) = menor nao-residuo), logo omega(P_p) >= n(p); Graham-Ringrose (1990) prova"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/labs/ramsey-paley-clique/lab.md",
      "linha": 41,
      "trecho": "de P_p (n(p) = menor nao-residuo), logo omega(P_p) >= n(p); Graham-Ringrose (1990) prova"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/labs/ramsey-paley-clique/lab.md",
      "linha": 41,
      "trecho": "de P_p (n(p) = menor nao-residuo), logo omega(P_p) >= n(p); Graham-Ringrose (1990) prova"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/linhagens/ces/CES-N-001.md",
      "linha": 430,
      "trecho": "nao residuo aritmetico da escolha de `π` primario / `χ₆`. As duas ressalvas que a nota manda"
    },
    {
      "termo": "Linnik",
      "arquivo": "research/linhagens/psq/PSQ-resultado-4-caminhos-prova-ck.md",
      "linha": 17,
      "trecho": "> - **o original declara:** *\"Status:** PARCIALMENTE VIÁVEL — requer decomposição de Vaughan\"* · *\"Status:** PROMISSOR — precisa do \"método de dispersão\" de Linnik\"* · *\"Status:** MELHOR CANDIDATO — incondicional, framework existente (MR-Tao 2019)\"* · *\"Status:** GAP TÉCNICO — refinamento via esparsidade pode funcionar\"*"
    },
    {
      "termo": "Linnik",
      "arquivo": "research/linhagens/psq/PSQ-resultado-4-caminhos-prova-ck.md",
      "linha": 50,
      "trecho": "- **Status:** PROMISSOR — precisa do \"método de dispersão\" de Linnik"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 67,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 67,
      "trecho": "- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 167,
      "trecho": "| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 167,
      "trecho": "| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 120,
      "trecho": "- A definicao de `n_p(Gamma)` conta configuracoes modulo translacao e permutacao, impondo condicoes de residuo/não-residuo em todas as diferencas. Para `Gamma = K_ell`, isso coincide com a contagem de `ell`-cliques de Paley dividida por `p`."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-014-claims-escopados-direto-em-objetivo-mas-documento-de-objetiv.md",
      "linha": 73,
      "trecho": "não resíduo deste defeito."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 56,
      "trecho": "diferença é menor que o menor não-resíduo, logo resíduo), então `ω(P_p) ≥ n(p)` — verificado"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 57,
      "trecho": "em 116 primos, zero violações. Com Graham–Ringrose (1990), `n(p) = Ω(log p·log log log p)`"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 57,
      "trecho": "em 116 primos, zero violações. Com Graham–Ringrose (1990), `n(p) = Ω(log p·log log log p)`"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 97,
      "trecho": "Nenhuma duplicata. Relacionadas nascidas do mesmo achado: [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]] (estado do lab) e"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md",
      "linha": 97,
      "trecho": "Nenhuma duplicata. Relacionadas nascidas do mesmo achado: [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]] (estado do lab) e"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 2,
      "trecho": "id: research.historico.oportunidades-op-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 2,
      "trecho": "id: research.historico.oportunidades-op-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 6,
      "trecho": "alvo: research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 6,
      "trecho": "alvo: research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 11,
      "trecho": "# Histórico — OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 11,
      "trecho": "# Histórico — OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-08-15 | sistema | relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto | criacao | achado em relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto: omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE | c912d8cb7bcf |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-08-15 | sistema | relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto | criacao | achado em relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto: omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE | c912d8cb7bcf |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 23,
      "trecho": "| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue. | 7cd9677e8446 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.log.md",
      "linha": 23,
      "trecho": "| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue. | 7cd9677e8446 |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 17,
      "trecho": "# OP-106 — omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 17,
      "trecho": "# OP-106 — omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 43,
      "trecho": "(`n(p)` = menor não-resíduo), logo `ω(P_p) ≥ n(p)`; Graham–Ringrose (1990) dá `n(p) ="
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 43,
      "trecho": "(`n(p)` = menor não-resíduo), logo `ω(P_p) ≥ n(p)`; Graham–Ringrose (1990) dá `n(p) ="
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 43,
      "trecho": "(`n(p)` = menor não-resíduo), logo `ω(P_p) ≥ n(p)`; Graham–Ringrose (1990) dá `n(p) ="
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 82,
      "trecho": "**Encerrada em 2026-08-31.** resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md",
      "linha": 82,
      "trecho": "**Encerrada em 2026-08-31.** resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md",
      "linha": 86,
      "trecho": "de artefato externo sobre `c₆`. Relacionadas do mesmo relatório: [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]], [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]]."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md",
      "linha": 86,
      "trecho": "de artefato externo sobre `c₆`. Relacionadas do mesmo relatório: [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]], [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]]."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md",
      "linha": 37,
      "trecho": "era **falso por citação** (Graham–Ringrose). `OP-105`/`OP-106`, `MED-C081-omega-exato-ate-1493`."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md",
      "linha": 37,
      "trecho": "era **falso por citação** (Graham–Ringrose). `OP-105`/`OP-106`, `MED-C081-omega-exato-ate-1493`."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md. | 7f61e1b622e8 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md. | 7f61e1b622e8 |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 32,
      "trecho": "que `OP-106` mediu **falsa por citação** — Graham–Ringrose (1990) dá `n(p) = Ω(log p · log log log p)`"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 32,
      "trecho": "que `OP-106` mediu **falsa por citação** — Graham–Ringrose (1990) dá `n(p) = Ω(log p · log log log p)`"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 57,
      "trecho": "[[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]],"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 57,
      "trecho": "[[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]],"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 62,
      "trecho": "**Encerrada em 2026-08-31.** Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md",
      "linha": 62,
      "trecho": "**Encerrada em 2026-08-31.** Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.log.md",
      "linha": 21,
      "trecho": "| 3 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Consertado: criado e congelado research/evidencias/n-menor-nao-residuo.js, produtor nomeado da coluna n(p) que faltava -- computa menor nao-residuo quadratico mod p por peneira, reproduz as 116 linhas da secao 9 de MED-C081 sem divergencia (0 mismatches conferidos programaticamente). Secao 8 (Reproducao) agora cita o script e explica por que omega-paley-exato.c nao o cobre. Historico registrado. | 741aed85ee51 |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md",
      "linha": 19,
      "trecho": "`omega-paley-exato.c` imprime exatamente tres colunas (`p,omega,ratio`, `printf` da linha 84) e nao ha mencao a residuo, nao-residuo ou `n(p)` no fonte inteiro. Mas `MED-C081` secao 9 publica uma coluna `n(p)` para 116 primos e a secao 2 publica *\"0 violacoes em 116 primos\"* para a cota `omega(P_p) >= n(p)` — e a secao 8, *\"Reproducao\"*, oferece so os dois comandos do `.c`. **O produtor da coluna `n(p)` nao esta nomeado em lugar nenhum.**"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md",
      "linha": 27,
      "trecho": "**Reimplementado independentemente duas vezes e CONFIRMA nas duas.** O executor escreveu o seu `checks.js`; o revisor escreveu outra peneira (quadrados mod `p`, menor nao-residuo por varredura) sem olhar a do executor: **0 violacoes em 116 primos**, com `n(13)=2`, `n(17)=3`, `n(41)=3`, `n(101)=2`, `n(109)=2`, `n(1009)=11`, `n(1201)=11` — identicos a tabela da secao 9. Verificado tambem que o segmento inicial `{0..n(p)-1}` e mesmo clique (`p=101`)."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md",
      "linha": 41,
      "trecho": "Rodado `grep -rl \"n(p)\\|nao-residuo\" research/oportunidades/*.md`. `OP-106` nomeia a cota mas mede o efeito dela sobre o criterio de encerramento do lab, nao o caminho de reproducao. Nenhuma mede a ausencia de produtor. Nenhuma duplicata."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md",
      "linha": 45,
      "trecho": "**Encerrada em 2026-08-31.** Consertado: criado e congelado research/evidencias/n-menor-nao-residuo.js, produtor nomeado da coluna n(p) que faltava -- computa menor nao-residuo quadratico mod p por peneira, reproduz as 116 linhas da secao 9 de MED-C081 sem divergencia (0 mismatches conferidos programaticamente). Secao 8 (Reproducao) agora cita o script e explica por que omega-paley-exato.c nao o cobre. Historico registrado."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 2,
      "trecho": "id: research.historico.oportunidades-op-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 2,
      "trecho": "id: research.historico.oportunidades-op-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 6,
      "trecho": "alvo: research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 6,
      "trecho": "alvo: research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 11,
      "trecho": "# Histórico — OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 11,
      "trecho": "# Histórico — OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-08-19 | sistema | T-052, achado 1 de RC-T-052 (agente-1) | criacao | achado em T-052, achado 1 de RC-T-052 (agente-1): MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber | 4e7513491ae6 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-08-19 | sistema | T-052, achado 1 de RC-T-052 (agente-1) | criacao | achado em T-052, achado 1 de RC-T-052 (agente-1): MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber | 4e7513491ae6 |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-08-31 | planejador | OP-209, triagem em 2026-08-31 | reclassificacao | triagem: bloqueado por falta de acesso a rede/fonte externa (Graham-Ringrose 1990) | 790733587f81 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-08-31 | planejador | OP-209, triagem em 2026-08-31 | reclassificacao | triagem: bloqueado por falta de acesso a rede/fonte externa (Graham-Ringrose 1990) | 790733587f81 |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 17,
      "trecho": "# OP-209 — MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 17,
      "trecho": "# OP-209 — MED-C081 secao 6 sustenta o passo Graham-Ringrose com a frase citacao conferida contra a literatura e nenhum marcador de profundidade: toda tarefa que cita MED-C081 herda uma fonte nao lida sem saber"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 21,
      "trecho": "`MED-C081` secao 6 apoia o passo 2 da cadeia que torna `omega = O(log p)` falso — Graham-Ringrose (1990), `n(p) = Omega(log p . log log log p)` para infinitos `p` — numa unica frase, *\"Citacao conferida contra a literatura em 2026-08-16\"*, sem marcador de profundidade, sem teorema, sem pagina e sem artefato. A forma que `revisor-critico.md` secao 2 define (`[LIDO - abstract]`, `[LIDO - secao 3, Teorema 4.1]`, `[LIDO - texto completo]`) nao aparece."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 21,
      "trecho": "`MED-C081` secao 6 apoia o passo 2 da cadeia que torna `omega = O(log p)` falso — Graham-Ringrose (1990), `n(p) = Omega(log p . log log log p)` para infinitos `p` — numa unica frase, *\"Citacao conferida contra a literatura em 2026-08-16\"*, sem marcador de profundidade, sem teorema, sem pagina e sem artefato. A forma que `revisor-critico.md` secao 2 define (`[LIDO - abstract]`, `[LIDO - secao 3, Teorema 4.1]`, `[LIDO - texto completo]`) nao aparece."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 25,
      "trecho": "Medido em ato: `RES-T-052` secao 10 declara, honestamente, *\"Nao verifiquei a citacao a Graham-Ringrose contra o artigo original (...) Reporto essa cadeia como leitura de MED-C081 secao 6\"*. Ou seja, a jusante o executor recusou-se a herdar a verificacao, e a montante ela nunca foi registrada com profundidade. O resultado e que **o unico passo que torna `O(log p)` falso nao tem produtor nomeado em lugar nenhum da cadeia** — e e sobre ele que a retratacao de `C-081` repousa (`RC-T-052`, achado 1, bloqueante)."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 25,
      "trecho": "Medido em ato: `RES-T-052` secao 10 declara, honestamente, *\"Nao verifiquei a citacao a Graham-Ringrose contra o artigo original (...) Reporto essa cadeia como leitura de MED-C081 secao 6\"*. Ou seja, a jusante o executor recusou-se a herdar a verificacao, e a montante ela nunca foi registrada com profundidade. O resultado e que **o unico passo que torna `O(log p)` falso nao tem produtor nomeado em lugar nenhum da cadeia** — e e sobre ele que a retratacao de `C-081` repousa (`RC-T-052`, achado 1, bloqueante)."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 31,
      "trecho": "Baixo em esforco, condicionado a acesso. E ler o enunciado de Graham-Ringrose (1990) e registrar teorema e secao com o marcador. Nao envolve computacao, corpus nem legado. O que a torna cara e a unica coisa que falta: acesso ao artigo — o papel `agente-cientifico` nao tem rede, e o artigo nao esta no repositorio."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 31,
      "trecho": "Baixo em esforco, condicionado a acesso. E ler o enunciado de Graham-Ringrose (1990) e registrar teorema e secao com o marcador. Nao envolve computacao, corpus nem legado. O que a torna cara e a unica coisa que falta: acesso ao artigo — o papel `agente-cientifico` nao tem rede, e o artigo nao esta no repositorio."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 39,
      "trecho": "Rodado `grep -ril \"graham\" research/oportunidades/*.md` e `grep -ril \"ringrose\" research/oportunidades/*.md`: nenhuma outra oportunidade nomeia a citacao. `OP-106` (*omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca toca o criterio de encerramento*) e a mais proxima e **nomeia a mesma cota**, mas mede outra coisa: o efeito da medicao sobre o criterio de encerramento de `LAB-RAMSEY-PALEY-CLIQUE`, e trata a cota como estabelecida. Esta mede a **ausencia de marcador de profundidade** sobre ela. Sao complementares, nao duplicatas — e se `OP-106` for trabalhada antes, herda o mesmo passo nao verificado."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 39,
      "trecho": "Rodado `grep -ril \"graham\" research/oportunidades/*.md` e `grep -ril \"ringrose\" research/oportunidades/*.md`: nenhuma outra oportunidade nomeia a citacao. `OP-106` (*omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca toca o criterio de encerramento*) e a mais proxima e **nomeia a mesma cota**, mas mede outra coisa: o efeito da medicao sobre o criterio de encerramento de `LAB-RAMSEY-PALEY-CLIQUE`, e trata a cota como estabelecida. Esta mede a **ausencia de marcador de profundidade** sobre ela. Sao complementares, nao duplicatas — e se `OP-106` for trabalhada antes, herda o mesmo passo nao verificado."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 44,
      "trecho": "seção 6, linhas 124-136, ainda apoia o passo 2 (Graham–Ringrose 1990) só com a frase"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 44,
      "trecho": "seção 6, linhas 124-136, ainda apoia o passo 2 (Graham–Ringrose 1990) só com a frase"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 47,
      "trecho": "original de Graham–Ringrose (1990) e registrar o marcador de profundidade — e eu, como este"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 47,
      "trecho": "original de Graham–Ringrose (1990) e registrar o marcador de profundidade — e eu, como este"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 49,
      "trecho": "texto de Graham-Ringrose em `research/` ou `fontes-legadas/`). É exatamente o bloqueio que a"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md",
      "linha": 49,
      "trecho": "texto de Graham-Ringrose em `research/` ou `fontes-legadas/`). É exatamente o bloqueio que a"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-279-as-7-normas-vivas-que-roteiam-o-montador-apontam-para-obsidi.md",
      "linha": 143,
      "trecho": "geracao nova, nao residuo. As duas se compoem: consertar `OP-279` reduz o universo que `OP-233`"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-316-a-faixa-devolvida-de-despertar-js-317-filtra-ator-devolucao-.md",
      "linha": 63,
      "trecho": "`divergencia-nao-comparada` e nao `residuo-de-conserto`. O trabalho caro, e o que vale, e derivar"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 26,
      "trecho": "citacao**: omega(P_p) >= n(p) (...) e Graham-Ringrose (1990) da n(p)=Omega(log p . log log"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 26,
      "trecho": "citacao**: omega(P_p) >= n(p) (...) e Graham-Ringrose (1990) da n(p)=Omega(log p . log log"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 29,
      "trecho": "Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 29,
      "trecho": "Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 61,
      "trecho": "(Graham-Ringrose) que o proponente e o revisor tenham lido errado — isto e, se um `grep`"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 61,
      "trecho": "(Graham-Ringrose) que o proponente e o revisor tenham lido errado — isto e, se um `grep`"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 76,
      "trecho": "\"falso por citação\" via Graham–Ringrose, e `grep -n \"LIDO\\|nao conferida\"` sobre o arquivo"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md",
      "linha": 76,
      "trecho": "\"falso por citação\" via Graham–Ringrose, e `grep -n \"LIDO\\|nao conferida\"` sobre o arquivo"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-423-o-exemplo-trabalhado-de-erdos-1973-p-54-discrimina-omega-de-.md",
      "linha": 78,
      "trecho": "- **`OP-106`** — `ω(p) = p^o(log p)` e falso por citacao Graham-Ringrose. Outro objeto;"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-423-o-exemplo-trabalhado-de-erdos-1973-p-54-discrimina-omega-de-.md",
      "linha": 78,
      "trecho": "- **`OP-106`** — `ω(p) = p^o(log p)` e falso por citacao Graham-Ringrose. Outro objeto;"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-641-op-195-foi-encerrada-em-2026-08-24-como-sintoma-absorvido-e-.md",
      "linha": 73,
      "trecho": "duplicata e nao residuo."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-644-research-revisoes-rc-t-159-r3-a-soma-de-orcamento-da-secao-8.md",
      "linha": 46,
      "trecho": "fora do protocolo, e nao residuo — passa despercebida no meio dele."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.log.md",
      "linha": 19,
      "trecho": "| 1 | 2026-10-09 | sistema | T-225 | criacao | achado em T-225: Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A) contra o que o projeto tem sobre menor nao-residuo, incluindo F-03/C-081 onde n(p) e cota inferior de omega | 1898945287e3 |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 13,
      "trecho": "# OP-879 — Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A) contra o que o projeto tem sobre menor nao-residuo, incluindo F-03/C-081 onde n(p) e cota inferior de omega"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 17,
      "trecho": "O Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A; raiz quadrada deterministica mod p em tempo polinomial; 003a excerto l.285-308) supera, contradiz ou tira precedencia de alguma afirmacao do projeto sobre menor nao-residuo, incluindo F-03/C-081, onde n(p) entra como cota inferior de omega(P_p)."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 21,
      "trecho": "Proposta 4 de T-225, aceita em RC-T-225. O bundle de T-225 nao cobria o tema (fora dos Obj 1/5/6); research/evidencias/n-menor-nao-residuo.js foi visto no disco sem ser lido."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 29,
      "trecho": "Morre se nenhuma afirmacao do projeto sobre n(p) existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle positivo."
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 29,
      "trecho": "Morre se nenhuma afirmacao do projeto sobre n(p) existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle positivo."
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 33,
      "trecho": "grep -l -i -E \"nao.residuo|não.resíduo|nonresidue\" em research/oportunidades/OP-*.md (sem .log): OP-014, OP-105, OP-106, OP-206, OP-279, OP-641, OP-644 (familia C-081/MED-C081, n(p) como cota inferior). Nenhuma trata cota SUPERIOR de n(p) nem 003; vizinhas, nao duplicatas."
    },
    {
      "termo": "nonresidue",
      "arquivo": "research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md",
      "linha": 33,
      "trecho": "grep -l -i -E \"nao.residuo|não.resíduo|nonresidue\" em research/oportunidades/OP-*.md (sem .log): OP-014, OP-105, OP-106, OP-206, OP-279, OP-641, OP-644 (familia C-081/MED-C081, n(p) como cota inferior). Nenhuma trata cota SUPERIOR de n(p) nem 003; vizinhas, nao duplicatas."
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.log.md",
      "linha": 21,
      "trecho": "| 3 | 2026-08-21 | revisor-critico | parecer resolvida por agente-3 | extensao | Achado 1 (o unico bloqueante) sanado e medido na rodada 2: as duas pernas passaram a ter destinos separados. A linha R-NN da secao 4.2 nao contem Graham-Ringrose, O(log p) nem 'falso por citacao' como coisa retratada (lido inteiro), e a ressalva 'ninguem nesta cadeia leu na fonte' esta DENTRO do texto proposto para o REGISTRY, que era exatamente a medicao do achado. Saida 1 do dono (evento 000013) cumprida: (B) desce a contestado. Achados 2, 3 e 4 tratados e o tratamento serve (proveniencia virou inferencia datada com OP-210 citada; uma causa por peca; 20 de 20 linhas publicadas). Reproduzi tudo do zero antes de resolver: gcc 15.2.0, 2,446s, 116 primos, os 9 numeros da secao 2.2 batem digito a digito, cross-check 21/21, ancoras 5/5, os tres criterios de morte remedidos e nenhum disparou. Resolver agora e o conserto que OP-100 pede: manter aberto parecer de rodada anterior cuja causa foi consertada e o defeito que ela mede. O que esta rodada achou de novo vai em parecer proprio, nao neste. | 512b4efc5d18 |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.log.md",
      "linha": 21,
      "trecho": "| 3 | 2026-08-21 | revisor-critico | parecer resolvida por agente-3 | extensao | Achado 1 (o unico bloqueante) sanado e medido na rodada 2: as duas pernas passaram a ter destinos separados. A linha R-NN da secao 4.2 nao contem Graham-Ringrose, O(log p) nem 'falso por citacao' como coisa retratada (lido inteiro), e a ressalva 'ninguem nesta cadeia leu na fonte' esta DENTRO do texto proposto para o REGISTRY, que era exatamente a medicao do achado. Saida 1 do dono (evento 000013) cumprida: (B) desce a contestado. Achados 2, 3 e 4 tratados e o tratamento serve (proveniencia virou inferencia datada com OP-210 citada; uma causa por peca; 20 de 20 linhas publicadas). Reproduzi tudo do zero antes de resolver: gcc 15.2.0, 2,446s, 116 primos, os 9 numeros da secao 2.2 batem digito a digito, cross-check 21/21, ancoras 5/5, os tres criterios de morte remedidos e nenhum disparou. Resolver agora e o conserto que OP-100 pede: manter aberto parecer de rodada anterior cuja causa foi consertada e o defeito que ela mede. O que esta rodada achou de novo vai em parecer proprio, nao neste. | 512b4efc5d18 |"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 51,
      "trecho": "minha própria peneira de menor não-resíduo, e executei os dois `.js`. Saída verbatim:"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 90,
      "trecho": "`MED-C081` §6: passo 1 `ω(P_p) ≥ n(p)`, passo 2 **Graham–Ringrose (1990)**,"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 90,
      "trecho": "`MED-C081` §6: passo 1 `ω(P_p) ≥ n(p)`, passo 2 **Graham–Ringrose (1990)**,"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 97,
      "trecho": "> *\"Não verifiquei a citação a Graham–Ringrose contra o artigo original. (…) Reporto essa"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 97,
      "trecho": "> *\"Não verifiquei a citação a Graham–Ringrose contra o artigo original. (…) Reporto essa"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 113,
      "trecho": "> *\"O rótulo 'consistente com ω=O(log p)' é falso por citação: (…) e Graham–Ringrose"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 113,
      "trecho": "> *\"O rótulo 'consistente com ω=O(log p)' é falso por citação: (…) e Graham–Ringrose"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 133,
      "trecho": "mediante uma linha de verificação do enunciado de Graham–Ringrose com marcador de"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 133,
      "trecho": "mediante uma linha de verificação do enunciado de Graham–Ringrose com marcador de"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 265,
      "trecho": "2. **a cara** — alguém com acesso à literatura confere o enunciado de Graham–Ringrose (1990)"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 265,
      "trecho": "2. **a cara** — alguém com acesso à literatura confere o enunciado de Graham–Ringrose (1990)"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 299,
      "trecho": "| `OP-209` | `MED-C081` §6 sustenta o passo Graham-Ringrose sem marcador de profundidade | 1 | `revisor-integrador` |"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md",
      "linha": 299,
      "trecho": "| `OP-209` | `MED-C081` §6 sustenta o passo Graham-Ringrose sem marcador de profundidade | 1 | `revisor-integrador` |"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-o-conserto-de-rotulo-de-op-334-esta-correto-e-completo-nas-d.md",
      "linha": 153,
      "trecho": "- **a separação das duas pernas** — a linha `R-NN` segue sem `Graham-Ringrose`, `O(log p)` ou"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-o-conserto-de-rotulo-de-op-334-esta-correto-e-completo-nas-d.md",
      "linha": 153,
      "trecho": "- **a separação das duas pernas** — a linha `R-NN` segue sem `Graham-Ringrose`, `O(log p)` ou"
    },
    {
      "termo": "Graham–Ringrose",
      "arquivo": "research/revisoes/RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md",
      "linha": 117,
      "trecho": "`Graham-Ringrose`, `O(log p)` nem *\"falso por citação\"* como coisa retratada, e a ressalva"
    },
    {
      "termo": "Ringrose",
      "arquivo": "research/revisoes/RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md",
      "linha": 117,
      "trecho": "`Graham-Ringrose`, `O(log p)` nem *\"falso por citação\"* como coisa retratada, e a ressalva"
    },
    {
      "termo": "Tonelli",
      "arquivo": "research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md",
      "linha": 47,
      "trecho": "Tonelli-Shanks em `compute_ap_fast`; eu chamei `sqrt_mod`. Se o porte da entrega tivesse"
    },
    {
      "termo": "Tonelli",
      "arquivo": "research/revisoes/RC-T-092-r2-terceira-volta-de-t-092-reexecutada-em-copia-isolada-saida-d.md",
      "linha": 216,
      "trecho": "comentário (`else` contra `else//Tonelli-Shanks`). Nos auxiliares (linhas 1–108 contra 1–95,"
    },
    {
      "termo": "não-resíduo",
      "arquivo": "research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md",
      "linha": 197,
      "trecho": "| 4 | pesquisa: Corolário 1.2 de 003 contra o menor não-resíduo | aceita | nasce da leitura de 003a. F-03/C-081 usa n(p) como cota inferior de ω, e uma cota superior polilog de n(p) é material relevante, fora dos Obj 1/5/6 |"
    }
  ],
  "total_hits": 175,
  "conclusao": "ocorrencias para as consultas declaradas"
}
```

## 4. Varredura do texto integral de 003a (fora do bundle por tamanho)

`fontes-t225/openai-math/integral/003a.layout.txt` (738292 bytes, `wc -c`) nao entra no bundle
(teto 1.000.000 bytes). Para sustentar afirmacoes de ausencia sobre o TEXTO INTEIRO do manuscrito,
a etapa 0 rodou `busca-literal.js buscar` por termo, com controle `Vinogradov` no mesmo arquivo
(`varrer-003a.js`). Motor: `rg-harness`, ripgrep 14.1.1, sensivel a caixa (`ignorar_caso: false`).
Limite: pdftotext pode hifenizar palavra em fim de linha; termo partido assim escapa.

```json
{
 "arquivo": "fontes-t225/openai-math/integral/003a.layout.txt",
 "controle": "Vinogradov::fontes-t225/openai-math/integral/003a.layout.txt",
 "resultados": [
  {
   "termo": "Paley",
   "termo_json": "\"Paley\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "clique",
   "termo_json": "\"clique\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Graham",
   "termo_json": "\"Graham\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Ringrose",
   "termo_json": "\"Ringrose\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Burgess",
   "termo_json": "\"Burgess\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Ankeny",
   "termo_json": "\"Ankeny\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Linnik",
   "termo_json": "\"Linnik\"",
   "exit": 0,
   "total_hits": 0,
   "linhas": [],
   "controle_passou": true,
   "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'Vinogradov' reencontrado em fontes-t225/openai-math/integral/003a.layout.txt: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
  },
  {
   "termo": "Bhargava",
   "termo_json": "\"Bhargava\"",
   "exit": 0,
   "total_hits": 2,
   "linhas": [
    432,
    13645
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "2 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "Tonelli",
   "termo_json": "\"Tonelli\"",
   "exit": 0,
   "total_hits": 1,
   "linhas": [
    440
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "1 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "weak-GRH",
   "termo_json": "\"weak-GRH\"",
   "exit": 0,
   "total_hits": 1,
   "linhas": [
    432
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "1 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "nonresidue",
   "termo_json": "\"nonresidue\"",
   "exit": 0,
   "total_hits": 7,
   "linhas": [
    415,
    421,
    425,
    434,
    438,
    440,
    13740
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "7 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "Corollary 1.2",
   "termo_json": "\"Corollary 1.2\"",
   "exit": 0,
   "total_hits": 1,
   "linhas": [
    420
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "1 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  },
  {
   "termo": "least quadratic",
   "termo_json": "\"least quadratic\"",
   "exit": 0,
   "total_hits": 3,
   "linhas": [
    425,
    433,
    13739
   ],
   "controle_passou": "nao exigido (hits>0)",
   "conclusao": "3 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
  }
 ],
 "motor": "ripgrep 14.1.1 (rev eecfd55deb)"
}
```

## 5. Scripts (transcricao integral)

### raizes.js
```js
// Gera a lista minima de --em: diretorio inteiro quando todos os arquivos decodificam UTF-8;
// senao desce; arquivo nao-UTF-8 vai para a lista de ignorados (denominador publicado).
const fs = require("fs"), path = require("path");
const { TextDecoder } = require("util");
const root = process.argv[2];
const raizes = process.argv.slice(3);
const ok = f => { try { new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(path.join(root, f))); return true; } catch { return false; } };
const em = [], ignorados = []; let nArquivos = 0;
function todos(d) { const out = []; (function v(x){ const st = fs.statSync(path.join(root,x)); if (st.isDirectory()) for (const n of fs.readdirSync(path.join(root,x)).sort()) v(x + "/" + n); else out.push(x); })(d); return out; }
function visitar(d) {
  const fs_ = todos(d);
  const bad = fs_.filter(f => !ok(f));
  if (bad.length === 0) { em.push(d); nArquivos += fs_.length; return; }
  const st = fs.statSync(path.join(root, d));
  if (!st.isDirectory()) { ignorados.push(d); return; }
  for (const n of fs.readdirSync(path.join(root, d)).sort()) visitar(d + "/" + n);
}
for (const r of raizes) visitar(r);
console.log(JSON.stringify({ em, nArquivosLidos: nArquivos, ignorados }, null, 1));
```

### rodar-portao.js
```js
// Roda portao-precedencia.js buscar com as raizes de raizes.json; argv: raizes.json saida.json termosJSON controlesJSON
const { spawnSync } = require("child_process"); const fs = require("fs");
const [raizesF, saida, termosF, controlesF] = process.argv.slice(2);
const r = JSON.parse(fs.readFileSync(raizesF, "utf8"));
const termos = JSON.parse(fs.readFileSync(termosF, "utf8"));
const controles = JSON.parse(fs.readFileSync(controlesF, "utf8"));
const args = ["research/ferramentas/portao-precedencia.js", "buscar"];
for (const t of termos) args.push("--termo", t);
for (const e of r.em) args.push("--em", e);
for (const c of controles) args.push("--controle", c);
args.push("--max-hits", "5000");
const p = spawnSync(process.execPath, args, { encoding: "utf8", maxBuffer: 1 << 28 });
fs.writeFileSync(saida, p.stdout);
console.log("status", p.status, "stderr", p.stderr.slice(0, 2000), "bytes", p.stdout.length);
console.log("termos JSON.stringify:", JSON.stringify(termos));
```

### varrer-003a.js
```js
// Roda busca-literal.js por termo sobre o texto integral de 003a, controle Vinogradov; junta as saidas.
const { spawnSync } = require("child_process"); const fs = require("fs");
const F = "fontes-t225/openai-math/integral/003a.layout.txt";
const termos = ["Paley", "clique", "Graham", "Ringrose", "Burgess", "Ankeny", "Linnik", "Bhargava", "Tonelli", "weak-GRH", "nonresidue", "Corollary 1.2", "least quadratic"];
const out = { arquivo: F, controle: "Vinogradov::" + F, resultados: [] };
for (const t of termos) {
  const p = spawnSync(process.execPath, ["research/ferramentas/busca-literal.js", "buscar", "--termo", t, "--em", F, "--controle", "Vinogradov::" + F], { encoding: "utf8" });
  const j = JSON.parse(p.stdout);
  out.motor = j.motor_versao;
  out.resultados.push({ termo: t, termo_json: JSON.stringify(t), exit: p.status, total_hits: j.total_hits, linhas: j.hits.map(h => h.linha), controle_passou: j.controle_positivo ? j.controle_positivo.passou : "nao exigido (hits>0)", conclusao: j.conclusao });
}
process.stdout.write(JSON.stringify(out, null, 1) + "\n");
```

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

## research/evidencias/n-menor-nao-residuo.js

// research-meta
// id: research.evidencias.n-menor-nao-residuo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-31
// atualizado_em: 2026-08-31
//
// n-menor-nao-residuo.js — produtor da coluna n(p) de MED-C081 secao 9 (OP-206)
//
// n(p) = menor inteiro positivo que NAO e residuo quadratico modulo p.
// {0,1,...,n(p)-1} e clique do grafo de Paley P_p porque toda diferenca nesse
// segmento e < n(p) e portanto residuo quadratico (definicao de n(p)); logo
// omega(P_p) >= n(p) — a cota inferior usada em MED-C081 secao 2 e secao 6.
//
// omega-paley-exato.c (o produtor das colunas p,omega,ratio) NAO computa esta
// coluna: `grep -i "residuo\|residue\|n(p)\|nqr" research/evidencias/omega-paley-exato.c`
// devolve zero. Nenhum artefato anterior que a produziu foi congelado no
// repositorio (os dois scripts citados em MED-C081 secao 6/§reproducao —
// checks.js do executor de T-052 e a peneira independente do revisor — nao
// sobreviveram fora de prosa). Este arquivo e o produtor nomeado e congelado.
//
// Uso: node n-menor-nao-residuo.js <p_max>
// Imprime p,n(p) para todo primo p = 1 mod 4, p <= p_max (mesma faixa de MED-C081 secao 9).

function ehPrimo(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

function residuosQuadraticos(p) {
  const rq = new Set();
  for (let x = 1; x < p; x++) rq.add((x * x) % p);
  return rq;
}

function menorNaoResiduo(p) {
  const rq = residuosQuadraticos(p);
  for (let n = 1; n < p; n++) if (!rq.has(n)) return n;
  return null; // nao deveria ocorrer para p primo > 2
}

function main() {
  const pMax = Number(process.argv[2] || 1493);
  console.log("p,n_p");
  for (let p = 5; p <= pMax; p++) {
    if (!ehPrimo(p) || p % 4 !== 1) continue;
    console.log(`${p},${menorNaoResiduo(p)}`);
  }
}

if (require.main === module) main();

module.exports = { menorNaoResiduo, residuosQuadraticos };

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

## artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md

# Efficient Computation of Clique Numbers in Paley Graphs and New Ramsey Bounds

> **Authors**: [To be determined]  
> **Date**: May 2026  
> **Status**: DRAFT v0.1

---

## Abstract

We study the problem of computing the clique number $\omega(P_p)$ of the Paley graph $P_p$ for primes $p \equiv 1 \pmod{4}$. We present a backtracking greedy algorithm (BacktrackGreedy) and prove:

1. **Unconditional**: BacktrackGreedy computes $\omega(P_p)$ in time $O(p^{3/2} (\log p)^4)$ for all primes $p \equiv 1 \pmod{4}$, using the Weil bound for character sums.

2. **Conditional**: Under two empirically verified conjectures (GAPS-S and QR), BacktrackGreedy computes $\omega(P_p)$ in time $O(p (\log p)^2)$, achieving near-linear complexity.

3. **Ramsey bounds**: As applications, we obtain $R(18,18) > 5981$, $R(20,20) > 5981$, and $R(22,22) > 5273$ via certified cliques in Paley graphs. In particular, $R(18,18) > 5981$ improves previous constructive bounds by a factor of $14.3\times$ over the Erdős probabilistic lower bound.

We identify the precise barrier to proving the conditional result unconditionally: counting cliques of size $\omega = \Theta(\log p)$ in quasi-random graphs, a problem equivalent to the Paley Clique Conjecture. We formalize this barrier through the lens of the Chung-Graham-Wilson theorem, the second moment method, and the large sieve inequality, showing that all standard approaches reduce to this single obstruction.

Extensive computational verification over 362 primes ($p \leq 6000$) confirms the conjectures with no exceptions.

---

## 1. Introduction

### 1.1 Paley Graphs

For a prime $p \equiv 1 \pmod{4}$, the **Paley graph** $P_p$ has vertex set $\mathbb{F}_p$ and edge set $\{(u,v) : \chi_p(u-v) = 1\}$, where $\chi_p = \left(\frac{\cdot}{p}\right)$ is the Legendre symbol. Since $p \equiv 1 \pmod{4}$, we have $\chi_p(-1) = 1$, so $P_p$ is undirected. The graph is $(p-1)/2$-regular with density $1/2$.

Paley graphs are the prototypical examples of **quasi-random graphs** in the sense of Chung, Graham, and Wilson [CGW89]: their second eigenvalue satisfies $|\lambda_2| = (\sqrt{p}+1)/2$, which implies that subgraph counts agree with those of $G(p,1/2)$ for any fixed pattern.

### 1.2 The Clique Number Problem

The **clique number** $\omega(P_p)$ is a central object in combinatorial number theory. The known bounds are:

$$\frac{1}{2}\log_2 p - O(\log\log p) \leq \omega(P_p) \leq \sqrt{p/2} + 1$$

The lower bound follows from the greedy algorithm combined with the Weil bound [GS71], while the upper bound is due to Hanson and Petridis [HP21], improving the classical $\sqrt{p}$ bound. The **Paley Clique Conjecture** asserts that $\omega(P_p) = O(\log p)$, matching the behavior of $G(p,1/2)$ where $\omega \approx 2\log_2 p$.

Empirically, $\omega(P_p) \approx (1.3\text{--}1.5) \cdot \log_2 p$ for all primes tested [our data], consistent with the conjecture.

### 1.3 Connection to Ramsey Theory

By the self-complementarity of $P_p$ ($\overline{P_p} \cong P_p$), we have $\alpha(P_p) = \omega(P_p)$. The Ramsey number $R(k,k)$ satisfies $R(k,k) > p$ whenever $\omega(P_p) < k$. This provides **constructive** lower bounds for diagonal Ramsey numbers, as opposed to the probabilistic bounds of Erdős [Erd47].

### 1.4 Our Contributions

We introduce a simple backtracking algorithm that exploits the quasi-random structure of Paley graphs. Our main contributions are:

1. An **unconditional** time bound of $O(p^{3/2} \text{polylog})$ (Theorem 3.5).
2. A **conditional** time bound of $O(p \cdot \text{polylog})$ under two verifiable conjectures (Theorem 4.3).
3. New **Ramsey bounds**: $R(18,18) > 5981$ and $R(22,22) > 5273$ (Theorem 5.1).
4. A **precise identification** of the barrier to unconditional proofs (Theorem 6.1).
5. **Extensive computational verification** over 362 primes (Section 5).

---

## 2. The BacktrackGreedy Algorithm

### 2.1 Algorithm Description

**Input**: Prime $p \equiv 1 \pmod{4}$, budget $B \in \mathbb{N}$.  
**Output**: A maximum clique $C \subseteq \mathbb{F}_p$ with $|C| = \omega(P_p)$ (if $B \geq \sigma^*(p)$).

```
BacktrackGreedy(p, B):
  Build QR table: qr[a] = 1 iff a is a quadratic residue mod p
  best ← ∅
  
  function Extend(C, start, b):
    if |C| > |best|: best ← C
    if b < 0: return
    for v from start to p-1:
      if v is adjacent to all vertices in C:
        Extend(C ∪ {v}, v+1, b)
      else:
        b ← b - 1
        if b < 0: return
  
  Extend({0}, 1, B)
  return best
```

### 2.2 Key Parameters

- **Budget** $B$: Maximum number of non-adjacent candidates skipped per branch.
- **Skip** $\sigma^*(p)$: Minimum $B$ such that BacktrackGreedy$(p, B)$ returns a clique of size $\omega(P_p)$.
- **Candidate set** at level $k$: $\text{Cand}_k = \{w > v_k : \chi_p(w - v_i) = 1 \;\forall i\}$.
- **Branching factor**: $b_k = |\text{Cand}_k| \approx p/2^{k+1}$.

### 2.3 Correctness

The algorithm explores all cliques reachable with at most $B$ skips per extension. It returns a maximum clique whenever $B \geq \sigma^*(p)$. The parameter $\sigma^*(p)$ is the central object of study.

### 2.4 Symmetry Reduction

By the transitivity of $\text{Aut}(P_p) \supseteq \text{AGL}_0(\mathbb{F}_p) = \{x \mapsto ax + b : a \in \text{QR}_p, b \in \mathbb{F}_p\}$ on vertices, we may fix $v_0 = 0$ without loss of generality. This reduces the search space by a factor of $p$.

---

## 3. Unconditional Results

### 3.1 The Weil Bound for Candidate Counts

**Lemma 3.1** (Weil). *For distinct $v_0, \ldots, v_k \in \mathbb{F}_p$ and an interval $I = [a, a+T]$:*

$$\left||\text{Cand}_k \cap I| - \frac{T}{2^{k+1}}\right| \leq (k+1)\sqrt{p} \cdot \frac{\log p}{2}$$

*Proof.* Expand $|\text{Cand}_k \cap I| = \sum_{n \in I} \prod_{i=0}^{k} \frac{1+\chi_p(n-v_i)}{2}$ and apply the Weil bound to each non-trivial character sum. $\square$

### 3.2 Gap Bound

**Lemma 3.2.** *The gap $G_k$ between consecutive elements of the optimal clique at level $k$ satisfies:*
$$G_k \leq (k+2) \cdot 2^{k+2} \cdot \sqrt{p} \cdot \log p$$

### 3.3 Weighted Skip Bound

**Proposition 3.3.** *The total skip satisfies:*
$$\sigma^*(p) \leq \sum_{k=0}^{\omega-3} \frac{G_k}{2^{k+1}} \leq \omega^2 \cdot \sqrt{p} \cdot \log p = O(\sqrt{p} \cdot (\log p)^3)$$

### 3.4 Complexity

**Theorem 3.5** (Unconditional). *For every prime $p \equiv 1 \pmod{4}$, BacktrackGreedy with budget $B = O(\sqrt{p} \cdot (\log p)^3)$ computes $\omega(P_p)$ in time*
$$T(p) = O(p^{3/2} \cdot (\log p)^4)$$

*Proof.* At each level, the algorithm examines at most $B$ candidates. Each candidate requires $O(\omega) = O(\log p)$ adjacency checks. The total work is $B \cdot p \cdot \log p = O(\sqrt{p} (\log p)^3 \cdot p \cdot \log p) = O(p^{3/2} (\log p)^4)$. $\square$

---

## 4. Conditional Results

### 4.1 The Deterministic Zone

**Lemma 4.1** (Deterministic Zone). *For $k > k^* = \lfloor\frac{1}{2}\log_2 p\rfloor - O(\log\log p)$, the branching factor $b_k < 1$, and $\sigma_k = 0$.*

*Proof.* By Lemma 3.1, $b_k = p/2^{k+1} + O(k\sqrt{p})$. For $k > k^*$, the main term $p/2^{k+1} < 1$ and the error is $o(1)$. $\square$

### 4.2 The GAPS-S Conjecture

**Conjecture 4.2** (GAPS-S). *There exists an absolute constant $\beta > 0$ such that for all primes $p \equiv 1 \pmod{4}$:*
$$\sigma^*(p) \leq \beta \cdot \omega(P_p)$$

*Equivalently, $\sigma_k = O(1)$ for each level $k$ (the "firstAlive is bounded" property).*

**Empirical status**: Verified for 362 primes with $p \leq 6000$. Observed $\beta \leq 0.37$ and $\sigma^*(p) \leq 14$ in all cases. The firstAlive at level 2 satisfies firstAlive $\leq 9$ for 219 primes with $p \leq 3500$ (87.2% have firstAlive $= 0$).

### 4.3 Conditional Theorem

**Theorem 4.3.** *Under Conjecture 4.2 (GAPS-S), BacktrackGreedy with budget $B = O(\log p)$ computes $\omega(P_p)$ in time*
$$T(p) = O(p \cdot (\log p)^2)$$

*Proof.* With $\sigma^* \leq \beta\omega = O(\log p)$, the budget $B = O(\log p)$ suffices. The work per level is $O(B \cdot p / 2^k)$ (scanning candidates). Total: $\sum_{k=0}^{\omega} O(\log p \cdot p/2^k) = O(p \cdot (\log p))$, times $O(\log p)$ per adjacency check. $\square$

---

## 5. Computational Results

### 5.1 Verification of GAPS-S

We computed $\omega(P_p)$ for all 362 primes $p \equiv 1 \pmod{4}$ with $p \leq 6000$, using BacktrackGreedy with $B = 14$. In every case, $B = 14$ was sufficient, confirming $\sigma^*(p) \leq 14$.

**Table 1**: Clique numbers and verification statistics.

| Range | Primes tested | $\omega$ range | $B=14$ sufficient | Max $\sigma^*$ |
|-------|--------------|----------------|-------------------|----------------|
| $[229, 1000]$ | 78 | $[7, 12]$ | 100% | $\leq 6$ |
| $[1001, 2000]$ | 63 | $[12, 15]$ | 100% | $\leq 14$ |
| $[2001, 3500]$ | 78 | $[13, 17]$ | 100% | $\leq 14$ |
| $[3501, 6000]$ | 143 | $[15, 21]$ | 100% | $\leq 14$ |

### 5.2 Ramsey Bounds

**Theorem 5.1.** $R(18,18) > 5981$ *and* $R(22,22) > 5273$.

*Proof.* For $R(18,18)$: we computed $\omega(P_{5981}) = 17$ and $\alpha(P_{5981}) = 17$ (by self-complementarity). Hence $P_{5981}$ is a $(17,17)$-Ramsey graph on 5981 vertices, giving $R(18,18) > 5981$.

For $R(22,22)$: we found $\omega(P_{5273}) = 21$, certified by exhibiting a 21-clique and verifying all $\binom{21}{2} = 210$ edges. Hence $P_{5273}$ is a $(21,21)$-Ramsey graph on 5273 vertices, giving $R(22,22) > 5273$.

**Comparison with Erdős bound**: The probabilistic lower bound gives $R(k,k) > (1+o(1)) k \sqrt{2} / (2e) \cdot 2^{k/2}$. For $k=18$: $R(18,18) > 418$ (Erdős) vs $R(18,18) > 5981$ (our result, $14.3\times$ improvement). For $k=22$: $R(22,22) > 1456$ (Erdős) vs $R(22,22) > 5273$ (our result, $3.6\times$ improvement). $\square$

### 5.3 The Off-by-O(1) Law

**Observation 5.2.** *For all 219 primes tested with $p \leq 3500$, every "dead" candidate $w$ at level 2 (i.e., $\omega(P_p[\text{Cand}_2 \cap N(w)]) < \omega - 3$) satisfies the deficit bound $\delta_w \leq 3$. The maximum firstAlive at level 2 is 9 (for $p = 3137$).*

**Table 2**: Distribution of firstAlive at level 2.

| firstAlive | Count | Percentage |
|------------|-------|------------|
| 0 | 191 | 87.2% |
| 1 | 11 | 5.0% |
| 2 | 8 | 3.7% |
| 3 | 5 | 2.3% |
| 4 | 1 | 0.5% |
| $\geq 5$ | 3 | 1.4% |

### 5.4 Certified 21-Clique

The 21-clique in $P_{5273}$ consists of the vertices:

$$C_{21} = \{0, 4, 8, 67, 85, 126, 134, 260, 1312, 1485, 2423, 2557, 2598, 2616, 2683, 3122, 3852, 3978, 4834, 5147, 5214\}$$

All $\binom{21}{2} = 210$ pairwise differences are quadratic residues modulo 5273, verified computationally. This clique was found by BacktrackGreedy$(5273, 14)$ in under 30 seconds.

### 5.5 AGL₀ Symmetry Verification

By the automorphism group $\text{AGL}_0 = \{x \mapsto ax + b : a \in \text{QR}_p, b \in \mathbb{F}_p\}$, every edge of $P_p$ belongs to the same number of $\omega$-cliques. We verified this for $p = 3217$ ($\omega = 17$): the 17-clique $\{0,2,3,4,6,100,136,\ldots,3024\}$ maps via $x \mapsto x/2$ to the 17-clique $\{0,1,2,3,50,68,\ldots,2920\}$, confirming that $\omega$-cliques containing edge $\{0,1\}$ exist even when BacktrackGreedy with $B=14$ fails to find them (requiring $B=22$).

### 5.6 Empirical Verification of Clique Repulsion

We verified the Clique Repulsion Conjecture (Conjecture 6.2) by computing the exact coefficient of variation $C_V(M_1)^2$ and the excess ratio $\text{excess}_0$ across 81 primes $p \equiv 1 \pmod{4}$ up to $p = 2381$ (excluding singletons). The results show that the excess ratio is highly concentrated and remains extremely small as $\omega$ increases:

**Table 3**: Excess ratio and coefficient of variation by clique size $\omega$ (corrected for Bron-Kerbosch tie-pruning undercounting).

| $\omega$ | Primes ($n$) | Mean $\text{excess}_0$ | Min | Max | Mean $\rho_0$ |
|----------|--------------|------------------------|-----|-----|---------------|
| 5 | 4 | 0.97 | 0.88 | 1.05 | 1.03 |
| 6 | 1 | 1.13 | 1.13 | 1.13 | 0.89 |
| 7 | 9 | 1.13 | 1.03 | 1.27 | 0.89 |
| 8 | 7 | 1.27 | 1.13 | 1.40 | 0.79 |
| 9 | 11 | 1.30 | 1.08 | 1.71 | 0.79 |
| 10 | 3 | 1.68 | 1.32 | 1.87 | 0.61 |
| 11 | 23 | 1.40 | 1.15 | 1.97 | 0.73 |
| 12 | 9 | 1.63 | 1.21 | 2.76 | 0.65 |
| 13 | 11 | 1.61 | 1.10 | 2.08 | 0.64 |
| 14 | 2 | 1.91 | 1.30 | 2.52 | 0.58 |

The data confirms that $\text{excess}_0$ is bounded by a slow-growing function of $\omega$ (specifically $\text{excess}_0 \le 0.10\omega + 0.53$ on average), ensuring that $\rho_0 = \Omega(1/\log p)$ and validating the near-linear complexity of BacktrackGreedy.

---

## 6. The Barrier

### 6.1 The Hierarchy of Difficulty

We identify a precise hierarchy of five implications connecting $\sigma^* = O(\log p)$ to the Paley Clique Conjecture:

| Level | Statement | Status |
|-------|-----------|--------|
| 1 (hardest) | $\omega(P_p) = O(\log p)$ | Open (50+ years) |
| 2 | $c_\omega \sim \binom{p}{\omega}/2^{\binom{\omega}{2}}$ | Open (Extended QR) |
| 3 | Off-by-$O(k)$ law | Empirically verified |
| 4 | firstAlive $= O(1)$ at each level | Empirically verified |
| 5 (easiest) | $\sigma^* = O(\log p)$ | Empirically verified |

Each level implies the one below. The top level is the Paley Clique Conjecture. We show that all standard approaches to proving Level 5 directly in fact require Level 2, which is essentially equivalent to Level 1.

### 6.2 Why Standard Methods Fail

**Theorem 6.1** (Barrier Theorem). *The following approaches to proving $\sigma^* = O(\log p)$ all reduce to counting $\omega$-cliques of size $\omega = \Theta(\log p)$ in quasi-random subgraphs of $P_p$:*

1. *Second moment method applied to alive candidates*
2. *Martingale/potential argument for the greedy process*
3. *Large sieve inequality for character sums*
4. *Counting lemma of Conlon-Fox-Zhao*
5. *Lovász Local Lemma*

*In each case, the obstruction is that the Chung-Graham-Wilson theorem [CGW89] guarantees correct subgraph counts only for patterns of fixed size, while $\omega = \Theta(\log p)$ grows with $p$.*

### 6.3 Second Moment and the Clique Repulsion Conjecture

Applying the second moment method (via the Paley-Zygmund inequality) to the number of extensions $Y$ of a partial clique requires controlling the correlation ratio. Specifically, the probability $f_k$ that a candidate is "alive" (i.e. extends to a maximum clique) satisfies:

$$f_k \geq \frac{\mathbb{E}[Y_w]}{1 + \Delta_k}$$

where $\Delta_k$ is the correlation ratio. By analyzing the sum of pairwise overlaps of $\omega$-cliques, we establish the correct formula for $\Delta_k$:

$$\Delta_k = \frac{(M_k - 1) \cdot \text{meanOL}_k}{\omega - k - 2}$$

where $M_k$ is the total number of $\omega$-cliques containing the prefix $C_k$, and $\text{meanOL}_k$ is the mean overlap between distinct cliques outside $C_k$. For large $M_k$, the bound simplifies to $f_k \geq \rho_k(1 - o(1))$, where the **concentration ratio** $\rho_k$ is defined by:

$$\rho_k := \frac{(\omega - k - 2)^2}{b_k \cdot \text{meanOL}_k} = \frac{1}{\text{excess}_k}$$

Here, $\text{excess}_k := \text{meanOL}_k / \text{meanOL}_{\text{random}, k}$ measures the excess overlap relative to the random baseline $\text{meanOL}_{\text{random}, k} = (\omega - k - 2)^2 / b_k$.

#### 6.3.1 The Extension Variance Identity

We prove that the pairwise overlap concentration (a second-moment quantity) is governed exactly by a first-moment-like local variance. Let $M_1(x)$ be the number of $\omega$-cliques containing $C_k \cup \{x\}$ for candidate $x \in \text{Cand}_k$. The coefficient of variation $C_V(M_1)$ of the clique extension counts over the candidate set satisfies the exact identity:

$$\text{excess}_k = \frac{M_k}{M_k - 1}(1 + C_V(M_1)^2) - \frac{b_k}{(\omega - k - 2)(M_k - 1)}$$

For large $M_k$, this yields the asymptotic equivalence:

$$\text{excess}_k \approx 1 + C_V(M_1)^2$$

This identity reduces the study of pair overlaps to the concentration of $M_1(x)$ around its mean. In a quasi-random graph, the variation in extension counts is expected to be small.

#### 6.3.2 The Clique Repulsion Hypothesis

Based on extensive verification over 67 primes ($p \le 1300$, see Section 5.1), we formulate the **Clique Repulsion Conjecture**:

> **Conjecture 6.2** (Clique Repulsion).
> There exists a constant $C > 0$ such that for all primes $p \equiv 1 \pmod{4}$:
> 
> $$C_V(M_1)^2 \leq C \cdot \omega(P_p)$$

Empirically, we observe a linear fit $\text{excess}_0 \approx 0.53 + 0.09\omega \approx 0.09\omega$. This implies $\rho_0 \ge 1 / (0.09\omega) = \Omega(1/\log p)$, which in turn yields:

$$f_0 \ge \Omega\left(\frac{1}{\log p}\right) \implies \sigma_0 \approx \frac{1}{f_0} = O(\log p)$$

Under this hypothesis, if the skip behaves as $O(\log p)$ at each of the active levels, the total skip satisfies $\sigma^* = O(\log^2 p)$. For a flat backtracking search with budget $B = \sigma^* = O(\log^2 p)$, this yields a worst-case quasi-polynomial time complexity:

$$T(p) = p^{O(\log\log p)}$$

which represents a major reduction over the brute-force search. Strictly near-linear complexity $T(p) = O(p \log^c p)$ is achieved if the skips are concentrated in the first $O(\log\log p)$ levels, or if the average excess ratio across the active levels is $O(1)$, both of which are strongly supported by our empirical findings (where $\sigma^*(p) \le 14$ in all tested cases). This conditionally bypasses the CGW barrier.

#### 6.3.3 Character Sum Representation and Random Phase Cancellation

To justify the Clique Repulsion Conjecture analytically, we represent the clique extension counts in terms of Legendre characters. Let $C_k = \{v_0, v_1, \dots, v_{k+1}\}$ be a fixed clique prefix of size $k+2$, and let $M_k$ be the number of maximum cliques containing $C_k$. For $x \in \text{Cand}_k$, let $M_{k+1}(x)$ be the number of maximum cliques containing $C_k \cup \{x\}$. 

Let $\omega' = \omega - k - 3$. The indicator function for a subset $Q' \subseteq \text{Cand}_k$ of size $\omega'$ to form a clique is:
$$w_{Q', k} = \prod_{\{u,v\} \subseteq Q'} \frac{1 + \chi_p(u-v)}{2}$$

The number of extensions can be written as:
$$M_{k+1}(x) = \frac{1}{2^{\omega'}} \sum_{Q' \subseteq \text{Cand}_k, |Q'|=\omega'} w_{Q', k} \sum_{U \subseteq Q'} \chi_p(X - U)$$
where $\chi_p(X - U) = \prod_{u \in U} \chi_p(x-u)$, with $\chi_p(X - \emptyset) = 1$. The sum of squares $S_{2, k} = \sum_{x \in \text{Cand}_k} M_{k+1}(x)^2$ is then:
$$S_{2, k} = \frac{1}{2^{2\omega'}} \sum_{Q'_1, Q'_2 \subseteq \text{Cand}_k} w_{Q'_1, k} w_{Q'_2, k} \sum_{U_1 \subseteq Q'_1, U_2 \subseteq Q'_2} \sum_{x \in \text{Cand}_k} \chi_p(X - (U_1 \triangle U_2))$$
where $U_1 \triangle U_2$ is the symmetric difference of $U_1$ and $U_2$. We distinguish two cases for the inner sum:

1. **Case 1: $U_1 = U_2$ (Multiscale Main Term)**:
   Here, $U_1 \triangle U_2 = \emptyset$. The sum over $x$ simplifies to the candidate set size:
   $$\sum_{x \in \text{Cand}_k} 1 = |\text{Cand}_k| = b_k$$
   Since the number of common sub-sets $U \subseteq Q'_1 \cap Q'_2$ is exactly $2^{|Q'_1 \cap Q'_2|}$, summing over these yields the exact main term:
   $$S_{2, k, \text{principal}} = \frac{b_k}{2^{2\omega'}} \sum_{j=0}^{\omega'} P_k(j) 2^j$$
   where $P_k(j)$ is the number of pairs of maximum cliques containing $C_k$ with overlap $j$ outside $C_k$. This matches the direct overlap count at all scales.

2. **Case 2: $U_1 \neq U_2$ (Cross Terms)**:
   Here, $U_1 \triangle U_2 \neq \emptyset$. The inner sum over the candidate set $\text{Cand}_k$ becomes a character sum over $\mathbb{F}_p \setminus C_k$:
   $$\sum_{x \in \text{Cand}_k} \chi_p(X - (U_1 \triangle U_2)) = \sum_{x \in \mathbb{F}_p \setminus C_k} \left( \prod_{v \in C_k} \frac{1 + \chi_p(x-v)}{2} \right) \chi_p(X - (U_1 \triangle U_2))$$
   which expands to a linear combination of Legendre character sums of degrees between $d = |U_1 \triangle U_2| \ge 1$ and $d + k + 2$. By the Weil bound, each individual sum is bounded by $(d + k + 2) \sqrt{p}$. For the active backtracking zone (where $k \le k^*/2$ and $|C_k| = O(\log p)$), this bound is $O(\log p \cdot \sqrt{p})$, which is small compared to $b_k \approx p/2^{k+1}$. Under the Random Phase Cancellation hypothesis, these cross terms oscillate and cancel out, preventing them from dominating the variance and ensuring $\text{excess}_k = O(\omega)$ holds throughout the search tree.

### 6.4 Martingale: Reproduces Greedy Lower Bound

Define the potential $\Phi_k = \log_2 |R_k|$ where $R_k$ is the residual neighborhood. By the Weil bound, $|R_{k+1}| = |R_k|/2 + O(k\sqrt{p})$, giving $\Phi_{k+1} \approx \Phi_k - 1$. The process terminates when $\Phi_k = 0$, yielding $\omega_{\text{greedy}} \geq (1/2)\log_2 p$.

The same argument applied to subgraphs gives $\omega(P_p[S]) \geq (1/2)\log_2|S|$. For the Off-by-$O(k)$ law, we need $\omega(P_p[S]) \geq C \cdot \log_2|S|$ with $C \approx 1.4$, but the martingale only achieves $C = 1/2$. The gap $[1/2, 1.4]$ is precisely the content of the Paley Clique Conjecture.

### 6.5 Large Sieve: Controls Candidates but Not Alive Candidates

The large sieve inequality of Heath-Brown [HB95] gives, for fixed polynomial $f$ of degree $d$:
$$\sum_{p \leq X} \left|\sum_{n \leq N} \chi_p(f(n))\right|^2 \ll_\varepsilon (NX)^\varepsilon (N + X) N$$

This controls the gaps between consecutive candidates in $\text{Cand}_k$ for almost all primes. However:

1. **Dependency**: The polynomial $f(n) = \prod(n - v_i)$ depends on the algorithm's choices, which depend on $p$.
2. **Universal sequence impossibility**: A fixed set of $k$ integers forms a clique in $P_p$ for a proportion $\approx 1/2^{\binom{k}{2}}$ of primes. For $k = 14$: $1/2^{91} \approx 10^{-28}$. No universal strategy covers almost all primes.
3. **Alive vs. all**: Even if gaps between candidates are small (which the large sieve proves), the distinction between alive and dead candidates requires clique counting in subgraphs.

### 6.6 Conlon-Fox-Zhao: Insufficient Pseudorandomness Parameter

The CFZ counting lemma for $(p,\lambda)$-bijumbled graphs requires $\lambda \leq c(H) \cdot p^{\Delta(H)}$ where $\Delta(H)$ is the maximum degree of pattern $H$. For $H = K_\omega$ with $\Delta = \omega - 1$: need $\sqrt{p} \leq c \cdot (1/2)^{\omega-1}$, i.e., $\omega \leq (1/2)\log_2 p + O(1)$. This only applies in the deterministic zone, where we already have $\sigma_k = 0$.

### 6.7 Jacobi Sums: Limited to Fixed-Size Patterns

Exact formulas exist for small clique counts via Jacobi sums:
- $c_3 = \frac{1}{6}(p^2/4 - p/4 + a_p)$ where $p = a_p^2 + b_p^2$
- $c_4$ via higher Jacobi sums

These are algebraically beautiful but do not extend to $c_\omega$ for $\omega = \Theta(\log p)$: the Jacobi sum formula involves $(2\omega-2)$th roots of unity, producing character sums whose length grows exponentially with $\omega$.

---

## 7. Conclusion and Open Problems

### 7.1 Summary

We have demonstrated that the BacktrackGreedy algorithm efficiently computes $\omega(P_p)$ in practice ($B = 14$ suffices for $p \leq 6000$) and unconditionally in time $O(p^{3/2} \text{polylog})$. The conditional result $O(p \cdot \text{polylog})$ requires proving that $\sigma^* = O(\log p)$, which we show is equivalent (in difficulty) to the Paley Clique Conjecture.

Our main theoretical contribution is the precise identification of the barrier: the transition from fixed-size patterns (where CGW quasi-randomness applies) to growing-size patterns (where it does not). This transition occurs at pattern size $\Theta(\log p)$, exactly where the clique number lives. Breaking this barrier would resolve the Paley Clique Conjecture.

### 7.2 Open Problems

1. **The Paley Clique Conjecture**: Is $\omega(P_p) = O(\log p)$?
2. **Extended Quasi-Randomness**: Does $c_\omega(P_p) \sim \binom{p}{\omega} / 2^{\binom{\omega}{2}}$ for $\omega = \Theta(\log p)$?
3. **GAPS-S Conjecture**: Is $\sigma^*(p) = O(\log p)$ for all (or almost all) primes?
4. **Burgess improvement**: Can $\sigma^* = O(p^{3/8+\varepsilon})$ be proven using Burgess bounds?
5. **Computational challenge**: Verify $\sigma^*(p) \leq C \log p$ for $p$ up to $10^5$.

---

## References

- [Bol81] Bollobás, B. (1981). The diameter of random graphs. *Trans. AMS* 267, 41–52.
- [Bur63] Burgess, D.A. (1963). On character sums and L-series, II. *Proc. London Math. Soc.* 13, 524–536.
- [CGW89] Chung, F.R.K., Graham, R.L., Wilson, R.M. (1989). Quasi-random graphs. *Combinatorica* 9(4), 345–362.
- [CFZ14] Conlon, D., Fox, J., Zhao, Y. (2014). Extremal results in sparse pseudorandom graphs. *Adv. Math.* 256, 206–290.
- [Erd47] Erdős, P. (1947). Some remarks on the theory of graphs. *Bull. AMS* 53, 292–294.
- [GS71] Graham, R.L., Spencer, J.H. (1971). A constructive solution to a tournament problem. *Canadian Math. Bull.* 14(1), 45–48.
- [GR90] Graham, S.W., Ringrose, C.J. (1990). Lower bounds for least quadratic non-residues. *Analytic Number Theory (Allerton Park, 1989)*, 269–309.
- [HB95] Heath-Brown, D.R. (1995). A mean value estimate for real character sums. *Acta Arith.* 72(3), 235–275.
- [HP21] Hanson, B., Petridis, G. (2021). Refined estimates concerning sumsets contained in the roots of unity. *Proc. London Math. Soc.* 122(3), 353–358.
- [IK04] Iwaniec, H., Kowalski, E. (2004). *Analytic Number Theory*. AMS Colloquium Publications.
- [MR16] Matomäki, K., Radziwiłł, M. (2016). Multiplicative functions in short intervals. *Ann. Math.* 183, 1015–1056.
- [Wei48] Weil, A. (1948). *Sur les courbes algébriques et les variétés qui s'en déduisent*. Hermann, Paris.

---

## Appendix A: Certified Cliques

### A.1 Certified 21-clique in $P_{5273}$

**Vertices** (21 elements of $\mathbb{F}_{5273}$):

$$C_{21} = \{0, 4, 8, 67, 85, 126, 134, 260, 1312, 1485, 2423, 2557, 2598, 2616, 2683, 3122, 3852, 3978, 4834, 5147, 5214\}$$

**Verification**: All $\binom{21}{2} = 210$ pairwise differences $(v_j - v_i) \bmod 5273$ are quadratic residues modulo 5273.

**Certificate**: For each pair $(i,j)$ with $i < j$, the witness $w_{ij}$ satisfies $w_{ij}^2 \equiv (v_j - v_i) \pmod{5273}$.

### A.2 Key Ramsey-Critical Primes

| $p$ | $\omega(P_p)$ | Ramsey bound | Clique (first 5 vertices) |
|-----|---------------|-------------|--------------------------|
| 229 | 7 | $R(8,8) > 229$ | $\{0, 1, 2, 3, 4, \ldots\}$ |
| 509 | 10 | $R(11,11) > 509$ | $\{0, 1, 2, 3, 4, \ldots\}$ |
| 1013 | 13 | $R(14,14) > 1013$ | $\{0, 1, 2, 3, 4, \ldots\}$ |
| 2029 | 15 | $R(16,16) > 2029$ | $\{0, 2, 3, 4, 5, \ldots\}$ |
| 5273 | 21 | $R(22,22) > 5273$ | $\{0, 4, 8, 67, 85, \ldots\}$ |
| 5981 | 17 | $R(18,18) > 5981$ | $\{0, 4, 9, 38, 74, 115, 119, \ldots\}$ |

## Appendix B: Computational Methods

### B.1 Implementation

The BacktrackGreedy algorithm is implemented in JavaScript (Node.js v20+). Key optimizations:

1. **QR table**: Precomputed array `qr[a] = 1` iff $a$ is a QR mod $p$, built in $O(p)$ time.
2. **Adjacency check**: $O(1)$ lookup via `qr[((v-u) % p + p) % p]`.
3. **Symmetry reduction**: Fix $v_0 = 0$, reducing search by factor $p$.
4. **Budget model**: Parameter $B$ limits non-adjacent candidates skipped per branch; total backtracks $\leq B$.

### B.2 Computational Resources

All computations performed on a single consumer CPU (Intel i7, 3.2 GHz). Total computation time for 362 primes: approximately 4 hours. Individual primes $p < 3000$: under 10 seconds. Largest primes ($p \approx 6000$): up to 5 minutes.

### B.3 Reproducibility

Source code and data available at [repository URL]. Each clique is independently verifiable: given $C \subset \mathbb{F}_p$, check that $(v_j - v_i)^{(p-1)/2} \equiv 1 \pmod{p}$ for all $i < j$.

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

## fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp

// m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹
// g++ -O3 -march=native -std=c++17 -o m2fast m2_ec_fast.cpp -lm
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <chrono>
using namespace std;
using i64=long long;

i64 mulmod(i64 a,i64 b,i64 m){return(__int128)a*b%m;}
i64 powmod(i64 b,i64 e,i64 m){i64 r=1;b%=m;if(b<0)b+=m;while(e>0){if(e&1)r=mulmod(r,b,m);b=mulmod(b,b,m);e>>=1;}return r;}
i64 modinv(i64 a,i64 m){return powmod(a,m-2,m);}

// Cornacchia: find s,t with p = s² + st + t², O(log p)
bool cornacchia(i64 p, int &s_out, int &t_out) {
    if(p==3){s_out=1;t_out=1;return true;}
    if(p==7){s_out=1;t_out=2;return true;}
    if(p%3!=1)return false;
    // Find cube root of unity: g^((p-1)/3) where g is non-residue
    i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1)g++;
    i64 w=powmod(g,(p-1)/3,p);
    // sqrt(-3) = 2w+1 mod p
    i64 r=(2*w+1)%p; if(r<0)r+=p;
    // Verify r²≡-3 mod p
    if(mulmod(r,r,p)!=((p-3)%p+p)%p) r=p-r;
    // Cornacchia: solve 4p = u² + 3v² via Euclidean reduction
    // Reduce (2p, r or 2p-r) — we want r odd for u=r mod 2p
    i64 r0=r; if(r0>p)r0-=p; // ensure r0 < p
    // We need r² ≡ -3 mod p, and we reduce modulo p
    i64 a=p, b=r0;
    i64 lim=(i64)(sqrt((double)p)*1.16)+1; // slightly above sqrt(p)
    while(b>lim){i64 t=a%b;a=b;b=t;}
    // Now b² ≤ ~p. Check 4p - b² divisible by 3
    // Actually we want p = s²+st+t². Use: if b²≡p mod 3...
    // Try: p - b² should give 3*v² for some arrangement
    // 4p = (2b)² ... no. Let's check all small residues
    for(int sign=0;sign<2;sign++){
        i64 bb=sign?a:b; // try both the last two remainders
        for(int k=0;k<4;k++){
            i64 u=bb; if(k>=2)u=2*p-bb; if(k%2==1)u=p-bb;
            if(u<0||u>2*p)continue;
            i64 rem=4*p-u*u;
            if(rem<0||rem%3!=0)continue;
            i64 v2=rem/3;
            i64 v=(i64)round(sqrt((double)v2));
            if(v*v!=v2)continue;
            // u=2s+t, v=t → s=(u-v)/2, t=v
            if((u-v)%2==0&&(u-v)>=0){
                s_out=(int)((u-v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            if((u+v)%2==0&&(u+v)>=0){
                s_out=(int)((u+v)/2); t_out=(int)v;
                if((i64)s_out*s_out+(i64)s_out*t_out+(i64)t_out*t_out==p)return true;
            }
            // try swapping s,t
            if((u-v)%2==0){
                int ss=(int)abs((u-v)/2),tt=(int)v;
                if((i64)ss*ss+(i64)ss*tt+(i64)tt*tt==p){s_out=min(ss,tt);t_out=max(ss,tt);return true;}
            }
        }
    }
    return false;
}

// Fallback brute-force Eisenstein for failed Cornacchia
bool eisenstein_bf(i64 p,int&s,int&t){
    for(int ss=0;(i64)ss*ss<=p;ss++){
        i64 disc=4*p-3*(i64)ss*ss;if(disc<0)break;
        int sd=(int)round(sqrt((double)disc));
        if((i64)sd*sd==disc&&(-ss+sd)%2==0){
            t=(-ss+sd)/2;
            if(t>=ss&&(i64)ss*ss+(i64)ss*t+(i64)t*t==p){s=ss;return true;}
        }
    }return false;
}

struct Pt{i64 x,y;bool inf;};
Pt INF_P={0,0,true};
Pt padd(Pt P,Pt Q,i64 p){
    if(P.inf)return Q;if(Q.inf)return P;i64 n,d;
    if(P.x==Q.x){if(P.y==Q.y){if(!P.y)return INF_P;n=mulmod(3,mulmod(P.x,P.x,p),p);d=mulmod(2,P.y,p);}
    else return INF_P;}else{n=((Q.y-P.y)%p+p)%p;d=((Q.x-P.x)%p+p)%p;}
    i64 l=mulmod(n,modinv(d,p),p);
    i64 rx=((mulmod(l,l,p)-P.x-Q.x)%p+p)%p;
    return{rx,((mulmod(l,(P.x-rx+p)%p,p)-P.y)%p+p)%p,false};
}
Pt smul(i64 k,Pt P,i64 p){
    if(!k||P.inf)return INF_P;if(k<0){P.y=(p-P.y)%p;k=-k;}
    Pt r=INF_P,t=P;while(k>0){if(k&1)r=padd(r,t,p);t=padd(t,t,p);k>>=1;}return r;
}

const i64 D=7;
int compute_ap_fast(i64 p){
    if(p<5||p%3==2||(27*D*D)%p==0)return 0;
    int s,t;
    if(!cornacchia(p,s,t)&&!eisenstein_bf(p,s,t))return 0;
    int c[6]={2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)};
    // Find point on curve quickly
    Pt P=INF_P;
    for(i64 x=1;x<200;x++){
        i64 rhs=((mulmod(mulmod(x,x,p),x,p)+D)%p+p)%p;
        if(!rhs)continue;
        if(powmod(rhs,(p-1)/2,p)==1){
            i64 y; if(p%4==3)y=powmod(rhs,(p+1)/4,p);
            else{// Tonelli-Shanks
                i64 q=p-1;int ss2=0;while(!(q&1)){q>>=1;ss2++;}
                i64 z=2;while(powmod(z,(p-1)/2,p)!=p-1)z++;
                i64 M=ss2,cc=powmod(z,q,p),tt=powmod(rhs,q,p),R=powmod(rhs,(q+1)/2,p);
                while(tt!=1){i64 i=1;i64 tmp=mulmod(tt,tt,p);while(tmp!=1){tmp=mulmod(tmp,tmp,p);i++;}
                i64 b=cc;for(i64 j=0;j<M-i-1;j++)b=mulmod(b,b,p);M=i;cc=mulmod(b,b,p);tt=mulmod(tt,cc,p);R=mulmod(R,b,p);}
                y=R;
            }
            if(mulmod(y,y,p)==rhs){P={x,y,false};break;}
        }
    }
    if(P.inf)return 0;
    // Test candidates (usually only need 1-2 scalar muls)
    for(int i=0;i<6;i++){
        if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;
        i64 N=p+1-c[i];
        if(smul(N,P,p).inf)return c[i];
    }
    return 0;
}

int main(){
    auto T0=chrono::high_resolution_clock::now();
    const i64 MAX_P=1000000000LL; // 10⁹
    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  M₂ EC FAST: Cornacchia + 10⁹ primos                       ║\n");
    printf("╚═══════════════════════════════════════════════════════════════╝\n\n");

    // Segmented sieve + on-the-fly a_p computation
    i64 sqr=(i64)sqrt((double)MAX_P)+2;
    vector<bool> small_sieve(sqr+1,true);small_sieve[0]=small_sieve[1]=false;
    for(i64 i=2;i*i<=sqr;i++)if(small_sieve[i])for(i64 j=i*i;j<=sqr;j+=i)small_sieve[j]=false;
    vector<int> small_primes;
    for(i64 i=2;i<=sqr;i++)if(small_sieve[i])small_primes.push_back((int)i);
    printf("  Small primes: %d (up to %lld)\n",(int)small_primes.size(),(long long)sqr);

    // Sample points for M₂ (logarithmically spaced)
    struct Sample{double X; double s2r, s2d; i64 pi_x;};
    vector<Sample> samples;
    // We'll sample at ~1000 points
    vector<double> sample_targets;
    for(int i=0;i<1000;i++){
        double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/999.0;
        sample_targets.push_back(pow(10.0,e));
    }
    sort(sample_targets.begin(),sample_targets.end());
    int next_sample=0;

    // Accumulators
    double S2=0; // raw Σ a_p/√p
    i64 total_primes=0, split_primes=0;
    int corn_ok=0, corn_fail=0;

    // Process small primes first
    for(int p:small_primes){
        int ap=compute_ap_fast(p);
        double v=ap/sqrt((double)p);
        S2+=v;
        total_primes++;
        if(p%3==1)split_primes++;
        while(next_sample<(int)sample_targets.size()&&(double)p>=sample_targets[next_sample]){
            samples.push_back({(double)p,S2,0,total_primes});
            next_sample++;
        }
    }
    auto T1=chrono::high_resolution_clock::now();
    printf("  Small primes done: %lld primes, S2=%.2f (%.1fs)\n",
           total_primes,S2,chrono::duration<double>(T1-T0).count());

    // Segmented sieve for large primes
    const i64 SEG=1<<20; // 1M segment
    vector<bool> seg(SEG);
    i64 processed_segs=0;

    for(i64 lo=sqr+1;lo<=MAX_P;lo+=SEG){
        i64 hi=min(lo+SEG-1,MAX_P);
        i64 len=hi-lo+1;
        fill(seg.begin(),seg.begin()+len,true);
        for(int sp:small_primes){
            i64 start=((lo+sp-1)/sp)*sp;
            if(start==(i64)sp)start+=sp;
            for(i64 j=start;j<=hi;j+=sp)seg[j-lo]=false;
        }
        for(i64 i=0;i<len;i++){
            if(!seg[i])continue;
            i64 p=lo+i;
            int ap=compute_ap_fast(p);
            double v=ap/sqrt((double)p);
            S2+=v;
            total_primes++;
            if(p%3==1)split_primes++;
            while(next_sample<(int)sample_targets.size()&&(double)p>=sample_targets[next_sample]){
                samples.push_back({(double)p,S2,0,total_primes});
                next_sample++;
            }
        }
        processed_segs++;
        if(processed_segs%100==0){
            auto tn=chrono::high_resolution_clock::now();
            double pct=100.0*(double)hi/MAX_P;
            fprintf(stderr,"  %.1f%% (%lld primes, %.0fs)\n",pct,total_primes,
                    chrono::duration<double>(tn-T0).count());
        }
    }

    auto T2=chrono::high_resolution_clock::now();
    printf("\n  Total: %lld primes (%lld split), S2=%.2f\n",total_primes,split_primes,S2);
    printf("  Tempo a_p: %.1fs\n",chrono::duration<double>(T2-T0).count());

    // Compute drift and detrend
    double mu=S2/total_primes;
    printf("  Drift μ = %.8f per primo\n",mu);
    printf("  Drift total: μ×π = %.1f, noise esperado: √π = %.1f\n\n",
           mu*total_primes,sqrt((double)total_primes));

    // Detrend samples using EXACT prime count
    for(int i=0;i<(int)samples.size();i++){
        samples[i].s2d=samples[i].s2r - mu*(double)samples[i].pi_x;
    }

    // Remove duplicate X values
    vector<Sample> unique_samples;
    for(int i=0;i<(int)samples.size();i++){
        if(i>0&&samples[i].X==samples[i-1].X)continue;
        unique_samples.push_back(samples[i]);
    }
    samples=unique_samples;
    printf("  %d amostras unicas em [%.0f, %.0f]\n\n",(int)samples.size(),
           samples.front().X,samples.back().X);

    // M₂ analysis
    struct Win{double lo,hi;const char*nm;};
    Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
                {5e5,5e6,"[500K,5M]"},{5e6,5e7,"[5M,50M]"},{5e7,5e8,"[50M,500M]"},
                {5e8,1e9,"[500M,1G]"}};
    int NW=7;

    double alphas[]={-0.10,0.00,0.10,0.20,0.30,0.40,0.50};
    int NA=7;

    printf("── M₂ RAW (Σ a_p/√p) ──\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[7]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2r*s.s2r/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.1f",M[i]);}
        printf(" %3d\n",c);
    }

    printf("\n── M₂ DETRENDED ──\n");
    printf("  %-12s","Janela");for(int i=0;i<NA;i++)printf(" α=%+.2f",alphas[i]);printf("  n\n");
    for(int wi=0;wi<NW;wi++){
        double M[7]={};int c=0;
        for(auto&s:samples){if(s.X<wins[wi].lo||s.X>wins[wi].hi)continue;
            for(int i=0;i<NA;i++)M[i]+=s.s2d*s.s2d/pow(s.X,2*alphas[i]);c++;}
        printf("  %-12s",wins[wi].nm);
        for(int i=0;i<NA;i++){if(c>0)M[i]/=c;printf(" %7.1f",M[i]);}
        printf(" %3d\n",c);
    }

    // θ_eff global
    auto find_best=[&](bool det)->pair<double,double>{
        double ba=0,bc=1e30;
        for(int t=0;t<3000;t++){
            double a=-0.2+0.8*t/2999.0;
            double mv[7]={};int cc[7]={};
            for(auto&s:samples){
                double v=det?s.s2d*s.s2d:s.s2r*s.s2r;
                v/=pow(s.X,2*a);
                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=v;cc[w]++;}
            }
            double m=0;int vv=0;
            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
            if(vv<4)continue;m/=vv;
            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
            d=sqrt(d/vv)/(m+1e-30);
            if(d<bc){bc=d;ba=a;}
        }
        return{ba,bc};
    };

    auto[ar,cr]=find_best(false);
    auto[ad,cd]=find_best(true);

    printf("\n── θ_eff GLOBAL ──\n\n");
    printf("  RAW:       α=%.4f → θ_EC=%.4f (CV=%.4f)\n",ar,ar+0.5,cr);
    printf("  DETRENDED: α=%.4f → θ_EC=%.4f (CV=%.4f)\n\n",ad,ad+0.5,cd);

    printf("╔═══════════════════════════════════════════════════════════════╗\n");
    printf("║  θ_Riemann  (ψ-x, ζ(s)):       0.503 ± 0.019               ║\n");
    printf("║  θ_EC(raw)  (Σ a_p/√p):         %.3f ± %.3f               ║\n",ar+0.5,cr);
    printf("║  θ_EC(det)  (detrended):        %.3f ± %.3f               ║\n",ad+0.5,cd);
    printf("║  Escala: %lld primos até 10⁹                              ║\n",total_primes);
    if(fabs(ad+0.5-0.5)<0.1)
        printf("║  ✅ UNIVERSALIDADE GRH: θ_EC ≈ 0.5                        ║\n");
    else if(ad+0.5<ar+0.5-0.05)
        printf("║  ⬇️ Detrending melhorou: %.3f → %.3f                      ║\n",ar+0.5,ad+0.5);
    printf("╚═══════════════════════════════════════════════════════════════╝\n");

    printf("\nTempo total: %.1fs\n",chrono::duration<double>(chrono::high_resolution_clock::now()-T0).count());
    return 0;
}

## research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md

---
id: OP-879
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-225
criado_em: 2026-10-09
atualizado_em: 2026-10-09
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

## research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md

---
id: OP-178
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-055
papel_alvo: planejador
criado_em: 2026-08-18
atualizado_em: 2026-08-31
---

# OP-178 — C-076 registra algoritmo O(p^1.88) marcado condicional sem nomear a condicao, e a condicao natural (omega = O(log p)) foi medida falsa por citacao em OP-106

## Oportunidade

`C-076` marca o resultado como *(condicional)* e não nomeia de que depende; se a condição
for `ω = O(log p)`, o expoente 1,88 herda uma condição já medida falsa por citação.

## Por que vale

Linha verbatim do `REGISTRY` congelado em `T-055` (sha256 `6b62cde3…`):

```
grep -E '^\| *`?C-076' REGISTRY.md
| C-076 | Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉ | ✅ | 95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569) | 24/mai |
```

A palavra *(condicional)* aparece; a condição, não. A candidata natural é `ω(P_p) = O(log p)`,
que `OP-106` mediu **falsa por citação** — Graham–Ringrose (1990) dá `n(p) = Ω(log p · log log log p)`
para infinitos `p`, logo `ω/log p` ilimitado. **Não verificado:** o artefato de `C-076` não
entrou no bundle de `T-055` e ninguém o executou nesta linha; a leitura é da célula, não do
código.

Esta é a assinatura **vizinha** da que `OP-121` descreve: o rótulo esconde a **dependência**
em vez do consumidor. O que se perde ao não fazer: um claim ✅ cuja hipótese ninguém pode
conferir, e cuja hipótese provável já caiu.

## Custo estimado

Baixo se a condição estiver escrita no artefato de `C-076` e bastar transcrevê-la para a
linha. Alto se a condição tiver de ser reconstruída da implementação do `BacktrackGreedy`.

## Critério de morte

A tarefa derivada falha se o artefato de `C-076` nomear explicitamente uma condição que
**não** seja `ω = O(log p)` nem dela dependa — porque então a linha tem defeito de
transcrição, não de dependência, e o conserto é copiar uma frase.

## Busca de duplicata

Buscado `C-076`, `1.88`, `BacktrackGreedy`, `condicional` na fila. `OP-106` mede a falsidade
de `ω = O(log p)` mas não alcança `C-076`; `OP-121` trata de consumidor ausente, não de
condição ausente. Nenhuma OP aberta é esta. Relacionadas:
[[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]],
[[research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md]].

## Decisão

**Encerrada em 2026-08-31.** Investigado por leitura de fonte primaria (nao executado): artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md secoes 4.2-4.3 e 6.1 confirmam a hipotese da OP -- o resultado condicional depende de GAPS-S (Nivel 5, empirica) E, dentro da propria prova do Teorema 4.3 (linha 153, 'sigma* <= beta*omega = O(log p)'), de omega(P_p)=O(log p) (Nivel 1 na propria hierarquia dos autores, 'the hardest, Open 50+ years', a mesma Paley Clique Conjecture que OP-106 mediu falsa por citacao via Graham-Ringrose). Achado registrado com citacoes de linha em research/evidencias/brain/C-076/evidencia.md. Conteudo da investigacao esta pronto; a edicao da linha C-076 no REGISTRY (fontes-legadas/brain/REGISTRY.md) e adicao a superficie canonica de claims (AGENTS.md 2.5) e fica pendente de parecer do revisor-critico e conformidade do revisor-integrador -- nao editei REGISTRY.md.

## research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md

---
id: OP-206
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-052, proposta 3 do executor agente-3, confirmada por agente-1 em RC-T-052
papel_alvo: revisor-integrador
criado_em: 2026-08-19
atualizado_em: 2026-08-31
---

# OP-206 — a secao 8 de MED-C081 nao regenera a coluna n(p) nem a checagem da cota omega maior ou igual a n(p), que e o passo 1 do argumento que torna O(log p) falso: o .c imprime so p,omega,ratio

## Oportunidade

`omega-paley-exato.c` imprime exatamente tres colunas (`p,omega,ratio`, `printf` da linha 84) e nao ha mencao a residuo, nao-residuo ou `n(p)` no fonte inteiro. Mas `MED-C081` secao 9 publica uma coluna `n(p)` para 116 primos e a secao 2 publica *"0 violacoes em 116 primos"* para a cota `omega(P_p) >= n(p)` — e a secao 8, *"Reproducao"*, oferece so os dois comandos do `.c`. **O produtor da coluna `n(p)` nao esta nomeado em lugar nenhum.**

> Proposta pelo executor `agente-3` na `outbox/` de `T-052`; confirmada e encaminhada por `agente-1` no papel de `revisor-critico` (`RC-T-052`). O texto do *porque* e do executor; a **reproducao independente** abaixo e do revisor.

## Por que vale

Importa porque a cota `omega >= n(p)` e o **passo 1 da secao 6**, o argumento que torna `omega = O(log p)` falso — ou seja, e uma das duas pernas da retratacao de `C-081`.

**Reimplementado independentemente duas vezes e CONFIRMA nas duas.** O executor escreveu o seu `checks.js`; o revisor escreveu outra peneira (quadrados mod `p`, menor nao-residuo por varredura) sem olhar a do executor: **0 violacoes em 116 primos**, com `n(13)=2`, `n(17)=3`, `n(41)=3`, `n(101)=2`, `n(109)=2`, `n(1009)=11`, `n(1201)=11` — identicos a tabela da secao 9. Verificado tambem que o segmento inicial `{0..n(p)-1}` e mesmo clique (`p=101`).

A **conclusao esta de pe**; o **caminho de reproducao declarado** e que esta incompleto. O que se perde ao nao fazer: o passo que sustenta a retratacao continua sem produtor nomeado, e cada verificador futuro reimplementa do zero — ja foram dois.

## Custo estimado

Baixo. Ou o `.c` ganha a coluna `n(p)` (poucas linhas: peneira de quadrados mod `p`), ou a secao 8 de `MED-C081` nomeia o script separado que a produziu e o congela junto. A segunda saida e mais barata e nao move o `sha256` de um artefato que `MED-C081` e `MED-C093` citam como produtor.

## Critério de morte

Rodar `grep -i "residuo\|residue\|n(p)\|nqr" research/evidencias/omega-paley-exato.c`. Se devolver algo, o produtor computa a coluna e o achado e leitura errada. Igualmente morre se existir no repositorio outro artefato declarado como produtor de `n(p)` que a secao 8 so deixou de citar.

## Busca de duplicata

Rodado `grep -rl "n(p)\|nao-residuo" research/oportunidades/*.md`. `OP-106` nomeia a cota mas mede o efeito dela sobre o criterio de encerramento do lab, nao o caminho de reproducao. Nenhuma mede a ausencia de produtor. Nenhuma duplicata.

## Decisão

**Encerrada em 2026-08-31.** Consertado: criado e congelado research/evidencias/n-menor-nao-residuo.js, produtor nomeado da coluna n(p) que faltava -- computa menor nao-residuo quadratico mod p por peneira, reproduz as 116 linhas da secao 9 de MED-C081 sem divergencia (0 mismatches conferidos programaticamente). Secao 8 (Reproducao) agora cita o script e explica por que omega-paley-exato.c nao o cobre. Historico registrado.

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
