---
id: bundle:9fe930ed-7cd3-45e9-a703-4e9922a51645:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9fe930ed-7cd3-45e9-a703-4e9922a51645
---

# Contexto — T-136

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
atualizado_em: 2026-09-09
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
atualizado_em: 2026-09-09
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

## research/ferramentas/propriedade.js

// research-meta
// id: research.ferramentas.propriedade
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-08-31
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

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
    if (Boolean(record.origem_legada) !== Boolean(record.hash_legado)) {
      issues.push(`${prefix}: origem_legada e hash_legado devem ser declarados juntos`);
    }
    if (record.origem_legada && record.hash_legado) {
      try {
        const legacy = resolveInside(projectRoot, record.origem_legada.replace(/`/g, ""));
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

## research/ferramentas/validar.js

// research-meta
// id: research.ferramentas.validar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-07
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { parseOwnershipFile, validateOwnership } = require("./propriedade");
const { findRetiredDatabaseArtifacts } = require("./artefatos-aposentados");
const { bloqueios } = require("./revisao-critica");
const { readEntries: readHistoryEntries } = require("./historico");
// T-176 — a catraca do nivel 3 do esquema de quorum graduado de `DEC-010`. Ate esta linha
// existir, `grep -n "AGENTS" research/ferramentas/validar.js` devolvia 3 ocorrencias, TODAS
// em comentario, e `grep -c "escalada-ao-dono\|DEC-009"` devolvia 0: nao havia guarda nenhuma
// contra afrouxar `AGENTS.md` 2.5, a lista fechada de `escalada-ao-dono.md` 1 ou `DEC-009` 5.
const { conferirCatraca } = require("./catraca-normativa");

const DOCUMENT_TYPES = new Set([
  ...["norma", "constituicao", "protocolo", "papel", "template", "decisao"].map((v) => `governanca.${v}`),
  ...["tarefa", "briefing", "fila", "estado", "roadmap", "log", "diario", "manifesto_contexto", "evento", "lease", "historico_arquivo"].map((v) => `operacao.${v}`),
  ...["pergunta", "objetivo", "hipoteses", "conjectura", "tese_argumentativa", "proposta", "pre_registro", "plano_estudo", "oportunidade", "lab", "proposta_trabalho", "execucao"].map((v) => `investigacao.${v}`),
  ...["definicoes", "modelo_teorico", "derivacao", "rascunho_demonstracao", "prova", "contraexemplo", "obstrucao_no_go"].map((v) => `formal.${v}`),
  ...["protocolo", "relatorio", "registro_execucao"].map((v) => `estudo.${v}`),
  ...["dossie", "dataset", "dados_entrada", "codigo", "workflow", "ambiente", "saida_bruta", "resultado_processado", "figura_tabela", "fonte_primaria", "fonte_secundaria"].map((v) => `evidencia.${v}`),
  ...["relatorio_validacao", "red_team", "revisao_adversarial", "revisao_critica", "retrospectiva", "parecer", "auditoria", "veredito", "reproducao_independente", "correcao", "retratacao"].map((v) => `avaliacao.${v}`),
  ...["nota_tecnica", "revisao_narrativa", "revisao_sistematica", "estado_da_arte", "meta_analise", "relatorio_final"].map((v) => `sintese.${v}`),
  ...["preprint", "artigo", "tese_academica", "dissertacao", "suplemento", "apresentacao", "poster"].map((v) => `publicacao.${v}`),
]);

const STATEMENT_TYPES = new Set([
  "definicao", "notacao", "escopo", "premissa", "metodo", "pergunta", "intuicao",
  "hipotese_experimental", "conjectura_matematica", "predicao", "tese_argumentativa",
  "axioma", "lema", "proposicao_demonstrada", "teorema", "corolario", "identidade",
  "equivalencia", "limite", "afirmacao_condicional", "contraexemplo", "no_go", "observacao",
  "medicao", "estimativa", "resultado_computacional", "resultado_experimental",
  "resultado_estatistico", "resultado_benchmark", "resultado_negativo",
  "reproducao_resultado_conhecido", "interpretacao", "limitacao", "afirmacao_precedencia",
  "afirmacao_originalidade", "veredito", "correcao", "retratacao",
]);

const ALLOWED = {
  estado_documental: new Set(["rascunho", "em_revisao", "ativo", "final", "substituido", "arquivado"]),
  estado_epistemico: new Set(["nao_testado", "em_teste", "apoiado", "apoiado_parcialmente", "confirmado_no_escopo", "inconclusivo", "contestado", "refutado", "retratado", "superado"]),
  estado_prova: new Set(["nao_iniciada", "rascunho", "incompleta", "completa", "verificada_independentemente", "invalidada"]),
  estado_execucao: new Set(["nao_executado", "executando", "passou", "falhou", "inconclusivo", "erro"]),
  originalidade: new Set(["nao_avaliada", "conhecida", "reconstrucao_independente", "adjacente", "candidata_original", "originalidade_aprovada"]),
  estado_publicacao: new Set(["interno", "rascunho", "preprint_pronto", "nao_submeter", "submetido", "publicado", "retirado"]),
  rigor: new Set(["R0", "R1", "R2", "R3", "R4"]),
  fase_estudo: new Set(["planejamento", "exploratorio", "confirmatorio", "reproducao", "replicacao", "sintese"]),
  desenho_estudo: new Set(["experimento", "observacional", "simulacao", "benchmark", "estudo_de_caso", "prova_de_conceito", "verificacao_exaustiva", "analise_formal", "revisao_literatura", "meta_analise"]),
  forca_refutacao: new Set(["D1", "D2", "D3"]),
};

const RELATIONS = new Set([
  "define", "depende_de", "deriva_de", "apoia", "apoia_parcialmente", "refuta",
  "demonstra", "reproduz", "replica", "valida", "contradiz", "corrige", "retrata",
  "substitui", "cita", "gera",
]);

const SUPPORT_MODES = new Set([
  "definicional", "referencia_primaria", "referencia_secundaria", "argumento_teorico",
  "evidencia_computacional", "evidencia_experimental", "evidencia_observacional",
  "evidencia_estatistica", "demonstracao_formal", "contraexemplo", "hibrida",
  "nao_aplicavel",
]);

function flattenValues(value, key = "", output = []) {
  if (Array.isArray(value)) value.forEach((item) => flattenValues(item, key, output));
  else if (value && typeof value === "object") {
    for (const [childKey, childValue] of Object.entries(value)) flattenValues(childValue, childKey, output);
  } else output.push({ key, value });
  return output;
}

// Conteudo em `research/linhagens/` e copia VERBATIM do legado: carrega os wikilinks e
// block IDs escritos na convencao do Obsidian, e NAO carrega campo epistemologico algum,
// porque a preparacao transcreve e nao atribui. Exigir aqui que os links resolvam obrigaria
// a reescrever o corpo, e exigir rigor/estado obrigaria o migrador a inventar classificacao
// — as duas coisas que a migracao proibe.
//
// A isencao e limitada pela FASE, nao pelo caminho: vale enquanto a entidade esta em
// `preparada`/`validada`, quando o legado ainda e autoritativo. Ao passar para `migrada` a
// entidade sai da isencao e as regras plenas voltam a valer — que e justamente o que
// distingue transferir autoridade de apenas copiar. Documento sob `linhagens/` que nao
// esteja no manifesto nao e isento: sem registro de fase, nao ha o que isentar.
const FASES_ISENTAS = new Set(["preparada", "validada"]);

// Le do manifesto DO PROJETO VALIDADO — nunca do projeto real quando a validacao roda
// sobre uma raiz temporaria, senao um teste herdaria as isencoes de producao.
function caminhosIsentos(projectRoot) {
  const isentos = new Set();
  const manifesto = path.join(projectRoot, "research", "migracao", "propriedade.md");
  if (!fs.existsSync(manifesto)) return isentos;
  try {
    for (const record of parseOwnershipFile(manifesto).records) {
      if (!record.destino || !FASES_ISENTAS.has(record.fase)) continue;
      isentos.add(record.destino.replace(/`/g, "").replace(/\\/g, "/").trim());
    }
  } catch { /* manifesto invalido e reportado por validateOwnership */ }
  return isentos;
}

function migradoVerbatim(file, isentos) {
  if (!isentos) return false;
  const normalizado = path.resolve(file).replace(/\\/g, "/");
  const marcador = "/research/linhagens/";
  if (!normalizado.includes(marcador)) return false;
  return isentos.has(normalizado.slice(normalizado.indexOf(marcador) + 1));
}

function validateMetadata(metadata, file, issues, isentos) {
  const label = path.relative(process.cwd(), file).replace(/\\/g, "/");
  for (const required of ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"]) {
    if (!metadata[required]) issues.push(`${label}: campo obrigatorio ausente: ${required}`);
  }
  for (const dateField of ["criado_em", "atualizado_em"]) {
    if (metadata[dateField] !== undefined && !/^\d{4}-\d{2}-\d{2}([T ].+)?$/.test(String(metadata[dateField]))) {
      issues.push(`${label}: ${dateField} deve ser ISO-8601 '${metadata[dateField]}'`);
    }
  }
  if (metadata.tipo_documento && !DOCUMENT_TYPES.has(metadata.tipo_documento)) {
    issues.push(`${label}: tipo_documento desconhecido '${metadata.tipo_documento}'`);
  }
  if (metadata.tipo_enunciado && !STATEMENT_TYPES.has(metadata.tipo_enunciado)) {
    issues.push(`${label}: tipo_enunciado desconhecido '${metadata.tipo_enunciado}'`);
  }
  for (const [field, values] of Object.entries(ALLOWED)) {
    if (metadata[field] !== undefined && !values.has(String(metadata[field]))) {
      issues.push(`${label}: ${field} invalido '${metadata[field]}'`);
    }
  }
  const supportModes = Array.isArray(metadata.modo_sustentacao)
    ? metadata.modo_sustentacao
    : metadata.modo_sustentacao === undefined ? [] : [metadata.modo_sustentacao];
  for (const mode of supportModes) {
    if (!SUPPORT_MODES.has(String(mode))) issues.push(`${label}: modo_sustentacao invalido '${mode}'`);
  }
  if (metadata.relacoes !== undefined) {
    if (!metadata.relacoes || Array.isArray(metadata.relacoes) || typeof metadata.relacoes !== "object") {
      issues.push(`${label}: relacoes deve ser um mapa de relacao para alvos`);
    } else {
      for (const relation of Object.keys(metadata.relacoes)) {
        if (!RELATIONS.has(relation)) issues.push(`${label}: relacao desconhecida '${relation}'`);
      }
    }
  }
  const flattened = flattenValues(metadata);
  for (const forbidden of ["fato_cientifico", "descoberta"]) {
    if (flattened.some((entry) => entry.key === forbidden)) {
      issues.push(`${label}: '${forbidden}' e classificacao derivada e nao pode ser declarada`);
    }
  }
  const relationValues = flattened
    .filter((entry) => entry.key === "demonstra")
    .map((entry) => String(entry.value));
  if (
    relationValues.length &&
    (String(metadata.tipo_documento || "").startsWith("estudo.") || metadata.desenho_estudo === "benchmark")
  ) {
    issues.push(`${label}: estudo/benchmark nao pode usar a relacao 'demonstra'`);
  }
  if (
    metadata.tipo_enunciado === "hipotese_experimental" &&
    metadata.estado_epistemico === "confirmado_no_escopo" &&
    !new Set(["R3", "R4"]).has(metadata.rigor)
  ) {
    issues.push(`${label}: hipotese confirmada no escopo exige R3 ou R4`);
  }
  if (
    metadata.tipo_enunciado === "conjectura_matematica" &&
    metadata.estado_epistemico === "confirmado_no_escopo" &&
    metadata.estado_prova !== "verificada_independentemente"
  ) {
    issues.push(`${label}: conjectura nao vira confirmada sem prova independente`);
  }
  if (metadata.tipo_documento === "formal.prova" && !migradoVerbatim(file, isentos) && !new Set(["completa", "verificada_independentemente"]).has(metadata.estado_prova)) {
    issues.push(`${label}: formal.prova exige estado_prova completa ou verificada_independentemente`);
  }
  if (metadata.tipo_documento === "formal.prova" && /(?:^|[_-])beta(?:[_\.-]|$)/i.test(path.basename(file))) {
    issues.push(`${label}: 'prova beta' e proibida; use formal.rascunho_demonstracao`);
  }
  if (metadata.tipo_documento === "formal.rascunho_demonstracao" && new Set(["completa", "verificada_independentemente"]).has(metadata.estado_prova)) {
    issues.push(`${label}: demonstracao completa deve ser reclassificada como formal.prova`);
  }
  // Parecer de merito e o unico documento que pode BLOQUEAR promocao, entao seus campos
  // de controle sao obrigatorios: sem alvo nao ha o que bloquear, e sem estado/severidade
  // o bloqueio nao tem como ser levantado.
  if (metadata.tipo_documento === "avaliacao.revisao_critica" && !migradoVerbatim(file, isentos)) {
    for (const required of ["alvo_entidade", "severidade", "estado"]) {
      if (!metadata[required]) issues.push(`${label}: revisao_critica sem campo obrigatorio ${required}`);
    }
    if (metadata.severidade && !new Set(["bloqueante", "maior", "menor"]).has(String(metadata.severidade))) {
      issues.push(`${label}: severidade invalida '${metadata.severidade}'`);
    }
    if (metadata.estado && !new Set(["aberta", "resolvida", "retirada"]).has(String(metadata.estado))) {
      issues.push(`${label}: estado de parecer invalido '${metadata.estado}'`);
    }
  }
  // Lab e pesquisa EM ABERTO, e os dois campos abaixo sao o que impede que ele vire
  // deposito: sem objeto nao se sabe o que se investiga, e sem criterio de encerramento o
  // lab nunca fecha. Encerrar exige `desfecho`, porque "resolvida" e "abandonada" contam a
  // mesma coisa no indice e significam coisas opostas para quem for reabrir.
  if (metadata.tipo_documento === "investigacao.lab" && !migradoVerbatim(file, isentos)) {
    if (!new Set(["aberta", "em_curso", "suspensa", "encerrada"]).has(String(metadata.estado_lab))) {
      issues.push(`${label}: estado_lab invalido '${metadata.estado_lab}'`);
    }
    if (metadata.estado_lab === "encerrada" && !new Set(["resolvida", "refutada", "abandonada", "superada", "absorvida"]).has(String(metadata.desfecho))) {
      issues.push(`${label}: lab encerrado exige desfecho (resolvida|refutada|abandonada|superada|absorvida)`);
    }
  }
  // Execucao do motor de grafo de solucao. As duas guardas medem o que o motor NAO mede.
  //
  // `gatilho` fechado, e o vocabulario tem quatro valores porque o quinto candidato —
  // "nomear a fronteira" — nao existe: o proponente e deterministico e so oferece passo que
  // um metodo declarado sustenta, entao nunca gera obstaculo. Medido em 2026-08-26: duas
  // corridas terminaram em `frontier_exhausted` com ZERO obstaculos. Aceitar o gatilho aqui
  // seria deixar um documento prometer `blocking_frontier` que nunca vem.
  //
  // `par_de_controle` obrigatorio porque a MODELAGEM decide o veredito e o auditor
  // independente nao pega: trocar uma string da entrada virou `no_verified_path` em
  // `plan_found` com 4 passos citados, e o auditor aprovou as duas. A guarda e piso — obriga
  // a RESPONDER sobre o controle (`HX-NNNN` ou `pendente`), nao prova que ele exista.
  if (metadata.tipo_documento === "investigacao.execucao" && !migradoVerbatim(file, isentos)) {
    if (!new Set(["encerrar", "auditar_cadeia", "antes_de_gastar", "controle"]).has(String(metadata.gatilho))) {
      issues.push(`${label}: gatilho invalido '${metadata.gatilho}' (encerrar|auditar_cadeia|antes_de_gastar|controle)`);
    }
    // `par_de_controle:` sem valor NAO chega aqui como string vazia: `parseYamlSubset` abre um
    // container e devolve `{}`, cujo `String()` e 'object Object' e passaria por preenchido.
    // Exigir escalar nao-vazio e o que fecha a chave escrita e deixada em branco.
    const par = metadata.par_de_controle;
    if (par === undefined || par === null || typeof par === "object" || String(par).trim() === "") {
      issues.push(`${label}: execucao sem par_de_controle; uma redacao so nao separa o veredito da modelagem`);
    }
  }
  // Dossie canonico exige os eixos completos; copia em fase preparada/validada nao os tem
  // ainda (ver `migradoVerbatim`). Passam a ser exigidos quando um revisor classificar.
  if (metadata.tipo_documento === "evidencia.dossie" && !migradoVerbatim(file, isentos)) {
    for (const required of ["alvo", "tipo_enunciado", "estado_epistemico", "rigor", "originalidade", "modo_sustentacao"]) {
      if (metadata[required] === undefined || metadata[required] === "") {
        issues.push(`${label}: dossie sem campo obrigatorio ${required}`);
      }
    }
  }
}

const HISTORY_SUFFIX = ".log.md";
const HISTORY_CHANGE_TYPES = new Set([
  "criacao", "correcao", "extensao", "reclassificacao", "retratacao", "consolidacao", "migracao", "remocao",
]);
const OPPORTUNITY_TYPES = new Set(["pesquisa", "defeito", "registro"]);
// `sem_desfecho` (DEC-006, instalado por T-170): a tarefa derivada terminou e nada resolveu a
// oportunidade. Fica na ordem entre `em_tarefa`, de onde vem, e as duas que fecham o item.
const OPPORTUNITY_STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]);

function shortDigest(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex").slice(0, 12);
}

// Antes lia a tabela com um `split("|")` proprio, sem respeitar o escape `\|` que
// `historico.js` grava para barra vertical dentro de celula (o mesmo defeito que OP-078
// corrigiu em `historico.js:readEntries`, mas so la — este arquivo tinha copia propria e
// desatualizada do parser, e voltou a acusar "mudou fora do protocolo" em qualquer entrada
// cujo motivo ou origem contivesse `|`, mesmo escapado corretamente). Reusar `readEntries`
// elimina a segunda copia em vez de corrigi-la de novo no mesmo lugar.
function parseHistoryEntries(file) {
  return readHistoryEntries(file).map((cells) => ({
    numero: Number(cells[0]), data: cells[1], papel: cells[2], origem: cells[3],
    tipo_mudanca: cells[4], motivo: cells[5], digest: cells[6],
  }));
}

function sectionBody(body, title) {
  const pattern = new RegExp(`^##\\s+${title}\\s*$([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, "m");
  const match = body.match(pattern);
  return match ? match[1].trim() : null;
}

// Data do conserto de Z-065 mais um dia: 9 encerramentos legitimos foram gravados em 2026-09-07
// antes de `--artefato` existir, e a guarda abaixo nao pode reprovar quem nao tinha como saber.
const ENCERRADA_ARTEFATO_DESDE = "2026-09-08";

function validateOpportunity(metadata, body, file, projectRoot, issues) {
  const label = path.relative(projectRoot, file).replace(/\\/g, "/");
  const named = path.basename(file, ".md").match(/^(OP-\d+)-.+$/);
  if (!named) {
    issues.push(`${label}: oportunidade deve se chamar OP-NNN-<slug>.md`);
  } else if (String(metadata.id) !== named[1]) {
    issues.push(`${label}: id '${metadata.id}' nao casa com o nome do arquivo '${named[1]}'`);
  }
  if (!OPPORTUNITY_TYPES.has(String(metadata.tipo))) {
    issues.push(`${label}: tipo de oportunidade invalido '${metadata.tipo}'`);
  }
  if (!OPPORTUNITY_STATES.has(String(metadata.estado))) {
    issues.push(`${label}: estado de oportunidade invalido '${metadata.estado}'`);
  }
  if (!metadata.origem) issues.push(`${label}: oportunidade sem 'origem'`);
  if (metadata.destino !== undefined && !new Set(["tarefa", "lab"]).has(String(metadata.destino))) {
    issues.push(`${label}: destino invalido '${metadata.destino}' (tarefa|lab)`);
  }
  if (metadata.estado === "recusada" && (sectionBody(body, "Decis[aã]o") || "").length < 20) {
    issues.push(`${label}: estado 'recusada' exige motivo escrito em '## Decisao'`);
  }
  // Simetrico ao par que ja existia: `recusada` aponta o motivo, `encerrada` aponta o artefato
  // que a resolveu (schema linha 47), e `sem_desfecho` aponta a TAREFA que terminou sem
  // resolver. Sem essa exigencia o rotulo seria uma afirmacao sem referente — que e o mesmo
  // defeito de `em_tarefa` sem tarefa, medido em 25 documentos por T-167.
  //
  // A EXIGENCIA E O RASTRO DO ATO, e nao "um T-NNN em qualquer lugar". A primeira versao desta
  // guarda (T-170, rodada 1) testava `/\bT-\d{2,}\b/` contra o corpo inteiro ou o historico
  // inteiro, e `RC-T-170` achado 3 acusou que isso quase nao cobra nada. Medido por
  // `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js` em
  // 2026-09-07T19:04:32-03:00:
  //   {"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9","passariam_guarda_nova":0}
  // — quase todo o acervo passava por acidente, porque quase toda oportunidade cita alguma tarefa
  // em algum lugar. Guarda que o acervo satisfaz sem saber nao impede afirmacao sem referente,
  // que era o unico servico dela.
  //
  // O que a guarda cobra agora e a linha que `oportunidades.js sem-desfecho` escreve no mesmo
  // ato em que grava o estado: `origem` do ato e `motivo` nomeando a tarefa. Isso e coerente com
  // a norma (a entrada e ATO COM RASTRO, nunca edicao a mao) e nao pune ninguem que use o
  // comando. O `passariam_guarda_nova` da saida acima e lido pelo MESMO parser de tabela que esta
  // guarda usa, e nenhum documento esta no estado hoje: a guarda nao reprova acervo nenhum — so
  // reprova o documento posto em `sem_desfecho` a mao, que e o ato que a norma proibe.
  if (metadata.estado === "sem_desfecho") {
    const historia = `${file.slice(0, -3)}${HISTORY_SUFFIX}`;
    const entradas = fs.existsSync(historia) ? parseHistoryEntries(historia) : [];
    const rastro = entradas.some((e) => /sem-desfecho/.test(String(e.origem || "")) && /\bT-\d{2,}\b/.test(String(e.motivo || "")));
    if (!rastro) {
      issues.push(`${label}: estado 'sem_desfecho' exige o rastro do ato que o escreveu — entrada no '${HISTORY_SUFFIX}' companheiro com origem 'oportunidades.js sem-desfecho' e a tarefa (T-NNN) que terminou sem resolver no motivo`);
    }
  }
  // Z-065. A METADE QUE FALTAVA do comentario acima: `recusada` virou codigo em `:297` e
  // `sem_desfecho` logo acima, mas para `encerrada` nao havia verificacao nenhuma, e do outro
  // lado `oportunidades.js encerrar` nao pedia artefato. Medido em 2026-09-07 varrendo o front
  // matter de `research/oportunidades/`: 398 documentos em `encerrada`, 180 com entrada de
  // historico do ato, 218 sem nenhuma.
  //
  // POR QUE ESTA GUARDA E DATADA, e a de `sem_desfecho` nao e. Aquela pode cobrar sem data
  // porque nenhum documento estava no estado: ela reprova acervo zero por construcao. Esta, no
  // molde exato, reprovaria os 218 — o oposto do servico, e o mesmo acidente que ja obrigou a
  // refazer a versao anterior daquela guarda. Entao ela cobra o rastro SO do ato de encerramento
  // posterior ao corte, que e mudanca de codigo e nao de norma: a retroatividade dos 218 e
  // decisao de escopo que ninguem tomou, e fabrica-la aqui seria decidir por baixo.
  //
  // O corte e `2026-09-08`, um dia depois do conserto, porque 9 encerramentos legitimos foram
  // gravados em 2026-09-07 antes dele. Conferido depois de escrita: a guarda acusa 0 dos 398.
  //
  // BURACO DECLARADO: documento posto em `encerrada` A MAO depois do corte nao tem ato nenhum,
  // logo nao e alcancado — indistinguivel dos 218 pelo unico sinal disponivel. Fecha-lo exige
  // decidir o retroativo, que e o que esta guarda evita decidir.
  if (metadata.estado === "encerrada") {
    const historia = `${file.slice(0, -3)}${HISTORY_SUFFIX}`;
    const entradas = fs.existsSync(historia) ? parseHistoryEntries(historia) : [];
    const atos = entradas.filter((e) => /oportunidades\.js encerrar/.test(String(e.origem || "")));
    const posteriores = atos.filter((e) => String(e.data || "") >= ENCERRADA_ARTEFATO_DESDE);
    if (posteriores.length && !posteriores.some((e) => /\bartefato:\s*\S/.test(String(e.motivo || "")))) {
      issues.push(`${label}: estado 'encerrada' exige o artefato que a resolveu (oportunidade.schema.md:47) — o ato de encerramento em ${posteriores[posteriores.length - 1].data} nao o nomeia. Use 'oportunidades.js encerrar --artefato <o que resolveu>', que grava 'artefato: ...' no motivo da entrada do '${HISTORY_SUFFIX}' companheiro`);
    }
  }
  if (metadata.tipo === "pesquisa" && sectionBody(body, "Crit[eé]rio de morte") === null) {
    issues.push(`${label}: tipo 'pesquisa' exige a secao '## Criterio de morte'`);
  }
}

// Isento quem ja tem historia por construcao: evento e imutavel, e `tarefa.md` e
// `manifesto-montagem.md` sao projecao do fluxo de eventos, gerados pelas ferramentas.
// Exigir `.log.md` deles seria a escrituracao dupla que a arquitetura proibe.
function exemptFromHistory(file) {
  const normalized = file.replace(/\\/g, "/");
  return /\/eventos\//.test(normalized) || ["tarefa.md", "manifesto-montagem.md"].includes(path.basename(normalized));
}

// Um escritor publica `X.md` e `X.log.md` em duas operacoes sincronas, mas nenhum sistema de
// arquivos oferece rename atomico de DOIS nomes. Um preflight concorrente pode listar entre
// as duas escritas (OP-353). A espera e curta, limitada e exclusiva para essa ausencia
// transitoria; qualquer companheiro que nao apareca em 100 ms continua sendo erro real.
function historyExistsAfterBriefRetry(target, attempts = 5, intervalMs = 20) {
  const history = `${target.slice(0, -3)}${HISTORY_SUFFIX}`;
  for (let attempt = 0; attempt <= attempts; attempt += 1) {
    if (fs.existsSync(history)) return true;
    if (attempt < attempts) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, intervalMs);
  }
  return false;
}

function validateHistories(files, projectRoot, issues, warnings) {
  const documented = new Set();
  const label = (file) => path.relative(projectRoot, file).replace(/\\/g, "/");

  for (const file of files.filter((candidate) => candidate.endsWith(HISTORY_SUFFIX))) {
    const target = `${file.slice(0, -HISTORY_SUFFIX.length)}.md`;
    if (!fs.existsSync(target)) {
      issues.push(`${label(file)}: historico orfao, alvo inexistente`);
      continue;
    }
    documented.add(path.resolve(target));
    let parsed;
    try { parsed = parseMarkdownFile(file); } catch { continue; }
    const metadata = parsed.metadata || {};
    if (!metadata.alvo) {
      issues.push(`${label(file)}: campo obrigatorio ausente: alvo`);
    } else if (path.resolve(projectRoot, String(metadata.alvo)) !== path.resolve(target)) {
      issues.push(`${label(file)}: 'alvo' declarado nao casa com o arquivo documentado`);
    }
    const rows = parseHistoryEntries(file);
    if (!rows.length) {
      issues.push(`${label(file)}: historico sem entradas`);
      continue;
    }
    rows.forEach((row, index) => {
      if (row.numero !== index + 1) {
        issues.push(`${label(file)}: numeracao fora de sequencia na entrada ${row.numero} (esperado ${index + 1})`);
      }
      if (!HISTORY_CHANGE_TYPES.has(row.tipo_mudanca)) {
        issues.push(`${label(file)}: tipo_mudanca invalido '${row.tipo_mudanca}' na entrada ${row.numero}`);
      }
      if (row.motivo.length < 20) {
        issues.push(`${label(file)}: motivo insuficiente na entrada ${row.numero} — descreva a causa, nao o ato`);
      }
    });
    if (rows[0].tipo_mudanca !== "criacao") {
      issues.push(`${label(file)}: a primeira entrada deve ser 'criacao'`);
    }
    const last = rows.at(-1);
    if (/^[0-9a-f]{12}$/.test(last.digest) && shortDigest(target) !== last.digest) {
      warnings.push(`${label(target)}: mudou fora do protocolo — digest nao bate com a ultima entrada do historico`);
    }
  }

  for (const file of files.filter((candidate) => !candidate.endsWith(HISTORY_SUFFIX))) {
    if (exemptFromHistory(file)) continue;
    if (!documented.has(path.resolve(file)) && !historyExistsAfterBriefRetry(file)) {
      issues.push(`${label(file)}: sem historico companheiro '${path.basename(file, ".md")}${HISTORY_SUFFIX}'`);
    }
  }
}

const CODE_EXTENSIONS = new Set([".js", ".py", ".c", ".cpp", ".cu", ".wgsl"]);

function listCodeFiles(root, excluded = new Set()) {
  const result = [];
  if (!fs.existsSync(root)) return result;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (excluded.has(entry.name) || entry.name.startsWith(".")) continue;
    const target = path.join(root, entry.name);
    if (entry.isDirectory()) result.push(...listCodeFiles(target, excluded));
    else if (entry.isFile() && CODE_EXTENSIONS.has(path.extname(entry.name))) result.push(target);
  }
  return result;
}

// research/schemas/cabecalho.schema.md: o vocabulario e um so; muda o portador.
function validateCodeHeaders(projectRoot, issues) {
  const root = path.join(projectRoot, "research");
  // "harness" entra pelo mesmo motivo de "bundle": e copia congelada de fonte externa.
  // Acrescentar cabecalho research-meta ali mudaria os bytes, e os bytes de
  // solution_graph.py/independent_audit.py/atom_flow.py SAO o engine_sha256 -- mudar um
  // deles suspende todo veredito ja registrado em research/execucoes/.
  const excluded = new Set(["projecoes", "bundle", "lease", "outbox", "node_modules", "harness"]);
  for (const file of listCodeFiles(root, excluded)) {
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    const head = fs.readFileSync(file, "utf8").split(/\r?\n/).slice(0, 12);
    const start = head.findIndex((line) => /^\s*(?:\/\/|#)\s*research-meta\s*$/.test(line));
    if (start === -1) {
      issues.push(`${label}: sem bloco de cabecalho 'research-meta'`);
      continue;
    }
    const declared = new Map();
    for (const line of head.slice(start + 1)) {
      const match = line.match(/^\s*(?:\/\/|#)\s*([a-z_]+):\s*(.+?)\s*$/);
      if (!match) break;
      declared.set(match[1], match[2]);
    }
    for (const required of ["id", "tipo_documento", "estado_documental", "autoria", "criado_em", "atualizado_em"]) {
      if (!declared.has(required)) issues.push(`${label}: cabecalho sem campo obrigatorio '${required}'`);
    }
    const type = declared.get("tipo_documento");
    if (type && !DOCUMENT_TYPES.has(type)) issues.push(`${label}: tipo_documento desconhecido '${type}'`);
    const state = declared.get("estado_documental");
    if (state && !ALLOWED.estado_documental.has(state)) issues.push(`${label}: estado_documental invalido '${state}'`);
  }
}

function normalizeWikiTarget(file, rawTarget, projectRoot) {
  const target = rawTarget.trim().replace(/\\/g, "/");
  if (!target) return file;
  // `obsidian` continua na lista de proposito: o rename de 2026-08-18 (commit 425706c) moveu a
  // fonte legada para `legacy/`, mas os bundles congelados em research/tarefas/*/bundle/arquivos/
  // guardam copias sob o caminho antigo, e registro historico datado nao se reescreve
  // (AGENTS.md 2.4). Sem `legacy` aqui, 70 wikilinks ja corrigidos continuavam sem resolver.
  // OP-170.
  //
  // `fontes-legadas/` entrou em 2026-08-26: e a copia byte a byte das 547 origens DECLARADAS no
  // manifesto de propriedade, feita para que `legacy/` possa ser apagada sem que a regra de
  // `propriedade.js` (a origem tem de existir e bater o hash) perca o objeto que confere. Sem
  // ela nesta lista, wikilink para a nova raiz resolvia relativo ao arquivo que o cita e nunca
  // fechava — o caveat que `AGENTS.md` declarava como limitacao conhecida.
  //
  // Os quatro prefixos sao raizes de projeto; qualquer outro resolve relativo ao arquivo.
  const base = /^(?:research|obsidian|legacy|fontes-legadas)\//.test(target) ? projectRoot : path.dirname(file);
  let resolved = path.resolve(base, target);
  if (!path.extname(resolved)) resolved += ".md";
  const relative = path.relative(projectRoot, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return null;
  return resolved;
}


function validateLinksAndBlocks(files, projectRoot, issues, isentos) {
  const blockOwners = new Map();
  const parsedFiles = new Map();
  for (const file of files.filter((f) => !migradoVerbatim(f, isentos))) {
    let parsed;
    try { parsed = parseMarkdownFile(file); } catch { continue; }
    parsedFiles.set(path.resolve(file), parsed);
    for (const match of parsed.body.matchAll(/^\^([A-Za-z0-9][A-Za-z0-9-]*)\s*$/gm)) {
      const id = match[1];
      if (blockOwners.has(id)) issues.push(`${path.relative(projectRoot, file)}: block ID ^${id} duplicado com ${path.relative(projectRoot, blockOwners.get(id))}`);
      else blockOwners.set(id, file);
    }
  }
  for (const [file, parsed] of parsedFiles) {
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    const bodyWithCodeMasked = maskMarkdownCode(parsed.body);
    for (const match of bodyWithCodeMasked.matchAll(/\[\[([^\]|#]+)?(?:#(\^[^\]|]+|[^\]|]+))?(?:\|[^\]]+)?\]\]/g)) {
      const [, rawTarget = "", anchor = ""] = match;
      const target = normalizeWikiTarget(file, rawTarget, projectRoot);
      if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
        issues.push(`${label}: Wikilink nao resolvido '${match[0]}'`);
        continue;
      }
      if (anchor.startsWith("^")) {
        const targetParsed = parsedFiles.get(path.resolve(target)) || (() => { try { return parseMarkdownFile(target); } catch { return null; } })();
        if (!targetParsed || !new RegExp(`^\\^${anchor.slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").test(targetParsed.body)) {
          issues.push(`${label}: block ID nao resolvido em '${match[0]}'`);
        }
      }
    }
  }
}

// Wikilink dentro de codigo e exemplo literal, nao uma referencia declarada pelo documento.
// Mascara sem remover quebras de linha para que futuras mensagens possam conservar posicao.
function maskMarkdownCode(body) {
  const lines = body.split(/(?<=\n)/);
  let fence = null;
  const masked = lines.map((line) => {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fence) {
      const closes = marker && marker[1][0] === fence.char && marker[1].length >= fence.length;
      if (closes) fence = null;
      return line.replace(/[^\r\n]/g, " ");
    }
    if (marker) {
      fence = { char: marker[1][0], length: marker[1].length };
      return line.replace(/[^\r\n]/g, " ");
    }
    if (/^(?: {4}|\t)/.test(line)) return line.replace(/[^\r\n]/g, " ");
    return line.replace(/(`+)([\s\S]*?)\1/g, (literal) => literal.replace(/[^\r\n]/g, " "));
  });
  return masked.join("");
}

function validateAssertionBlocks(body, file, issues) {
  const label = path.relative(process.cwd(), file).replace(/\\/g, "/");
  const regex = />\s*\[!afirmacao\]\s+(A-[A-Z0-9-]+)/g;
  for (const match of body.matchAll(regex)) {
    const id = match[1];
    const excerpt = body.slice(match.index, match.index + 1400);
    if (!new RegExp(`\\^${id}(?![A-Z0-9-])`).test(excerpt)) {
      issues.push(`${label}: afirmacao ${id} sem block ID correspondente`);
    }
    if (!/\[\[research\/evidencias\/[\s\S]+?\/evidencia\.md(?:#[^\]]+)?\]\]/.test(excerpt)) {
      issues.push(`${label}: afirmacao ${id} sem dossie canonico em research/evidencias`);
    }
  }
}

// A porta. `C-043` acumulou uma auditoria que o contradizia enquanto seguia marcado como
// confirmado — porque nada ligava o parecer ao estado do claim. Aqui a ligacao e mecanica:
// enquanto houver parecer aberto e bloqueante contra a entidade, ela nao passa de
// `validada`. Levantar o bloqueio exige fechar o parecer, nao contorna-lo.
function validateCriticalReviews(projectRoot, issues) {
  const manifesto = path.join(projectRoot, "research", "migracao", "propriedade.md");
  if (!fs.existsSync(manifesto)) return;
  let registros;
  try { registros = parseOwnershipFile(manifesto).records; } catch { return; }
  const abertos = bloqueios(projectRoot);
  if (!abertos.size) return;
  for (const record of registros) {
    if (record.fase !== "migrada") continue;
    const pareceres = abertos.get(record.entidade);
    if (!pareceres) continue;
    issues.push(`research/migracao/propriedade.md:${record.line}: ${record.entidade} em fase ${record.fase} com parecer bloqueante aberto: ${pareceres.map((p) => p.arquivo).join(", ")}`);
  }
}


// Comparador norma <-> codigo. Compara ENUMERACOES, nunca listas de campo obrigatorio, e a
// restricao e o que torna isto util em vez de ruidoso: campo obrigatorio tem excecao legada
// documentada — 20 das 34 tarefas nasceram antes de `classe`, `prioridade` e
// `criterio_de_morte` existirem, e preenche-los dispara BUNDLE_NOT_READY. Um comparador de
// campos produziria ~60 achados que ninguem pode consertar, e preflight com achado inconsertavel
// vira preflight que ninguem le.
//
// Enumeracao e outra coisa: tem fonte unica no codigo, e divergir dela e defeito da norma. A
// propria `taxonomia/estados.md` ja declara isso — "a lista autoritativa e STATES/NEXT em
// tarefas.js; divergir dela e defeito desta secao".
//
// Nasceu da medicao de 7 divergencias norma<->codigo numa sessao so, todas achadas por leitura
// humana porque nada as comparava.
function enumeracaoDe(texto, marcador) {
  const linha = texto.split(/\r?\n/).find((l) => l.includes(marcador));
  if (!linha) return null;
  const m = linha.match(/<([^>]+)>/);
  return m ? m[1].split("|").map((v) => v.trim()).filter(Boolean) : null;
}

// `classe_defeito` e validada quando PRESENTE, nunca exigida de documento ja escrito. Exigir
// retroativamente daria 18 erros de preflight sobre documentos que ninguem tem autoridade para
// reclassificar — e preflight vermelho por defeito inconsertavel e preflight que ninguem le.
function validateDefectClass(projectRoot, issues) {
  const dir = path.join(projectRoot, "research", "oportunidades");
  if (!fs.existsSync(dir)) return;
  const { CLASSES_DEFEITO } = require("./oportunidades.js");
  for (const nome of fs.readdirSync(dir)) {
    if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(path.join(dir, nome)).metadata || {}; } catch { continue; }
    const classe = meta.classe_defeito;
    if (classe && !CLASSES_DEFEITO.has(String(classe))) {
      issues.push(`research/oportunidades/${nome}: classe_defeito invalida '${classe}'`);
    }
  }
}

function validateOpportunityReservations(projectRoot, issues) {
  const dir = path.join(projectRoot, "research", "oportunidades");
  if (!fs.existsSync(dir)) return;
  const ledger = path.join(dir, "RESERVAS.jsonl");
  const reservados = new Set();
  if (fs.existsSync(ledger)) {
    const linhas = fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < linhas.length; i += 1) {
      try {
        const entrada = JSON.parse(linhas[i]);
        if (entrada.id) reservados.add(String(entrada.id));
      } catch {
        issues.push(`research/oportunidades/RESERVAS.jsonl:${i + 1}: reserva JSON invalida`);
      }
    }
  }
  for (const nome of fs.readdirSync(dir)) {
    if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
    let meta;
    try { meta = parseMarkdownFile(path.join(dir, nome)).metadata || {}; } catch { continue; }
    if (meta.tipo_documento !== "investigacao.oportunidade") continue;
    const id = String(meta.id || "");
    if (/^OP-\d+$/.test(id) && !reservados.has(id)) {
      issues.push(`research/oportunidades/${nome}: ${id} ausente de RESERVAS.jsonl; oportunidade escrita fora da reserva canonica`);
    }
  }
}

function validateNormVsCode(projectRoot, issues) {
  const ler = (rel) => {
    const p = path.join(projectRoot, rel);
    return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
  };

  // Par 1 — estados.md contra STATES uniao TERMINAL. Comparar so contra STATES daria 3 falsos
  // positivos permanentes (os terminais), que foi o erro da primeira especificacao deste par.
  const estados = ler("research/taxonomia/estados.md");
  const tarefasJs = ler("research/ferramentas/tarefas.js");
  if (estados && tarefasJs) {
    const naNorma = new Set((estados.match(/^`criada[\s\S]*?`/m) || [""])[0]
      .replace(/`/g, "").split("|").map((v) => v.trim()).filter(Boolean));
    const emStates = new Set([
      ...(tarefasJs.match(/const STATES = \[([\s\S]*?)\]/) || ["", ""])[1].match(/"([a-z_]+)"/g) || [],
      ...(tarefasJs.match(/const TERMINAL = new Set\(\[([\s\S]*?)\]\)/) || ["", ""])[1].match(/"([a-z_]+)"/g) || [],
    ].map((v) => v.replace(/"/g, "")));
    if (naNorma.size && emStates.size) {
      const soNorma = [...naNorma].filter((v) => !emStates.has(v));
      const soCodigo = [...emStates].filter((v) => !naNorma.has(v));
      if (soNorma.length) issues.push(`research/taxonomia/estados.md: estado listado na norma e ausente de STATES/TERMINAL: ${soNorma.join(", ")}`);
      if (soCodigo.length) issues.push(`research/taxonomia/estados.md: estado vivo em tarefas.js e ausente da norma: ${soCodigo.join(", ")}`);
    }
  }

  // Papeis: a listagem de arquivos e a fonte. PAPEIS.md e o schema sao projecoes dela.
  const dirPapeis = path.join(projectRoot, "research", "governanca", "papeis");
  const listarPapeis = (dir) => (fs.existsSync(dir)
    ? new Set(fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.endsWith(".log.md")).map((f) => f.slice(0, -3)))
    : new Set());
  const papeisReais = listarPapeis(dirPapeis);
  // `papeis/aposentados/` e o cemiterio, e existe por causa de `montador-contexto`: o papel
  // foi absorvido pela etapa 0 de `agente-cientifico` em 2026-08-25, mas 30 tarefas
  // TERMINAIS ja tinham gravado `papel: montador-contexto` na propria `tarefa.md`. Reescrever
  // esses arquivos falsificaria registro datado (`AGENTS.md` §2.4); apagar o papel faria o
  // Par 5 gritar 30 vezes por historia que esta certa. Papel aposentado nao entra nos pares
  // 2 e 3 -- nao pode ser declarado em PAPEIS.md nem no enum do schema, e nenhuma tarefa
  // NOVA pode nascer com ele --, mas continua reconhecido pelo Par 5.
  const papeisAposentados = listarPapeis(path.join(dirPapeis, "aposentados"));

  // Par 2 — PAPEIS.md contra os arquivos de papel.
  const papeisMd = ler("research/governanca/PAPEIS.md");
  if (papeisMd && papeisReais.size) {
    const declarados = new Set([...papeisMd.matchAll(/^## \d+\. .*— `([a-z-]+)`$/gm)].map((m) => m[1]));
    const soNorma = [...declarados].filter((p) => !papeisReais.has(p));
    const soArquivo = [...papeisReais].filter((p) => !declarados.has(p));
    if (soNorma.length) issues.push(`research/governanca/PAPEIS.md: papel declarado sem arquivo em governanca/papeis/: ${soNorma.join(", ")}`);
    if (soArquivo.length) issues.push(`research/governanca/PAPEIS.md: papel com arquivo e nao declarado na norma: ${soArquivo.join(", ")}`);
  }

  // Par 3 — o enum de `papel` do schema de tarefa contra os papeis que existem. Este e o par
  // que substituiu "schema contra renderTask": aquele comparava listas de campo, achava zero, e
  // gritaria pelos 20 legados. Este acha divergencia real — o schema declarava 3 de 7 papeis
  // enquanto `papel: diretor` ja rodava em producao.
  const schemaTarefa = ler("research/schemas/tarefa.schema.md");
  if (schemaTarefa && papeisReais.size) {
    const enumPapel = enumeracaoDe(schemaTarefa, "papel:");
    if (enumPapel) {
      const faltando = [...papeisReais].filter((p) => !enumPapel.includes(p));
      const sobrando = enumPapel.filter((p) => !papeisReais.has(p));
      if (faltando.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'papel' nao inclui papel existente: ${faltando.join(", ")}`);
      if (sobrando.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'papel' cita papel inexistente: ${sobrando.join(", ")}`);
    }
  }

  // Par 4 — o enum de `classe` do schema contra CLASSES em tarefas.js.
  if (schemaTarefa && tarefasJs) {
    const enumClasse = enumeracaoDe(schemaTarefa, "classe:");
    const noCodigo = (tarefasJs.match(/const CLASSES = new Set\(\[([\s\S]*?)\]\)/) || ["", ""])[1].match(/"([a-z]+)"/g);
    if (enumClasse && noCodigo) {
      const codigo = noCodigo.map((v) => v.replace(/"/g, ""));
      const dif = [...enumClasse.filter((v) => !codigo.includes(v)), ...codigo.filter((v) => !enumClasse.includes(v))];
      if (dif.length) issues.push(`research/schemas/tarefa.schema.md: enum de 'classe' diverge de CLASSES em tarefas.js: ${dif.join(", ")}`);
    }
  }

  // Par 5 — o valor de `papel` usado nas tarefas vivas contra os papeis que existem. Pega
  // producao, nao so documento: e o que teria mostrado `papel: diretor` fora do enum.
  const raizTarefas = path.join(projectRoot, "research", "tarefas");
  if (fs.existsSync(raizTarefas) && papeisReais.size) {
    for (const dir of fs.readdirSync(raizTarefas).filter((d) => /^T-\d+$/.test(d))) {
      const arquivo = path.join(raizTarefas, dir, "tarefa.md");
      if (!fs.existsSync(arquivo)) continue;
      const papel = (fs.readFileSync(arquivo, "utf8").match(/^papel: (.+)$/m) || [])[1];
      if (papel && !papeisReais.has(papel.trim()) && !papeisAposentados.has(papel.trim())) issues.push(`research/tarefas/${dir}/tarefa.md: papel '${papel.trim()}' nao tem arquivo em governanca/papeis/`);
    }
  }
}

function validateResearch(projectRoot) {
  const root = path.join(projectRoot, "research");
  const issues = [];
  const warnings = [];
  const ids = new Map();
  const files = listMarkdownFiles(root, { exclude: ["projecoes", "bundle", "lease", "outbox"] });
  const isentos = caminhosIsentos(projectRoot);
  for (const file of files) {
    let parsed;
    try {
      parsed = parseMarkdownFile(file);
    } catch (error) {
      issues.push(error.message);
      continue;
    }
    const label = path.relative(projectRoot, file).replace(/\\/g, "/");
    if (!parsed.metadata) {
      issues.push(`${label}: documento sem front matter`);
      continue;
    }
    validateMetadata(parsed.metadata, file, issues, isentos);
    validateAssertionBlocks(parsed.body, file, issues);
    if (parsed.metadata.tipo_documento === "investigacao.oportunidade") {
      validateOpportunity(parsed.metadata, parsed.body, file, projectRoot, issues);
    }
    if (parsed.metadata.id) {
      if (ids.has(parsed.metadata.id)) issues.push(`${label}: id duplicado com ${ids.get(parsed.metadata.id)}`);
      else ids.set(parsed.metadata.id, label);
    }
  }
  validateLinksAndBlocks(files, projectRoot, issues, isentos);
  validateHistories(files, projectRoot, issues, warnings);
  validateCodeHeaders(projectRoot, issues);
  validateCriticalReviews(projectRoot, issues);
  validateNormVsCode(projectRoot, issues);
  conferirCatraca(projectRoot, issues);
  validateDefectClass(projectRoot, issues);
  validateOpportunityReservations(projectRoot, issues);
  const ownershipPath = path.join(root, "migracao", "propriedade.md");
  if (!fs.existsSync(ownershipPath)) issues.push("research/migracao/propriedade.md: ausente");
  else {
    try {
      validateOwnership(parseOwnershipFile(ownershipPath), projectRoot, { warnings });
    } catch (error) {
      issues.push(...(error.issues || [error.message]));
    }
  }
  const retiredArtifacts = findRetiredDatabaseArtifacts(projectRoot);
  if (retiredArtifacts.length) issues.push(`artefatos SQLite aposentados reapareceram: ${retiredArtifacts.join(", ")}`);
  const packagePath = path.join(projectRoot, "package.json");
  if (fs.existsSync(packagePath) && /better-sqlite3|research:reindex|rebuild_db|sync_registry/.test(fs.readFileSync(packagePath, "utf8"))) {
    issues.push("package.json: dependencia ou comando SQLite aposentado reapareceu");
  }
  return { ok: issues.length === 0, issues, warnings, files: files.length, ids: ids.size };
}

if (require.main === module) {
  const projectRoot = path.resolve(__dirname, "..", "..");
  const result = validateResearch(projectRoot);
  result.warnings.forEach((warning) => console.warn(`[AVISO] ${warning}`));
  if (!result.ok) {
    console.error(`[RESEARCH] FALHOU (${result.issues.length} erro(s))`);
    result.issues.forEach((issue) => console.error(`- ${issue}`));
    process.exitCode = 1;
  } else {
    const suffix = result.warnings.length ? `, ${result.warnings.length} aviso(s)` : "";
    console.log(`[RESEARCH] PASSOU: ${result.files} documentos, ${result.ids} IDs${suffix}`);
  }
}

// `normalizeWikiTarget` foi exportada em 2026-08-26 para o painel de leitura. O comportamento
// nao muda; o que muda e que a lista de raizes de projeto (`research|obsidian|legacy|
// fontes-legadas`) passa a ter UM dono. Copia-la para `painel/servidor.js` repetiria o defeito
// que `lib/legado.js:13-15` documenta — raiz do legado escrita a mao em dois lugares, o rename
// de 425706c mudou um so, e `brain.js` leu o grafo de diretorio inexistente por tres dias
// (OP-317). Wikilink que resolve no portao e nao resolve no painel seria a mesma divergencia.
module.exports = { ALLOWED, validateNormVsCode, validateOpportunityReservations, DOCUMENT_TYPES, RELATIONS, STATEMENT_TYPES, SUPPORT_MODES, historyExistsAfterBriefRetry, normalizeWikiTarget, validateResearch };

## research/ferramentas/migrar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.migrar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-11
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { agoraLocal, dataLocal, parseMarkdownFile } = require("./metadata");
const { parseOwnershipFile, ownershipByEntity, sha256File, validateOwnership } = require("./propriedade");
const { caminhoLegado, relativoLegado } = require("../../lib/legado");
const { appendHistory } = require("./historico");
const { bloqueios } = require("./revisao-critica");
const { createHistory } = require("./historico");
const { STATEMENT_TYPES, SUPPORT_MODES } = require("./validar");

const EPISTEMIC = { CONFIRMED: "confirmado_no_escopo", PARTIAL: "apoiado_parcialmente", RETRACTED: "retratado" };
const ORIGINALITY = new Set(["nao_avaliada", "conhecida", "reconstrucao_independente", "adjacente", "candidata_original", "originalidade_aprovada"]);
const RIGOR = new Set(["R0", "R1", "R2", "R3", "R4"]);
// `legado` nao e promovivel: entidade que nunca foi preparada nao tem dossie para receber
// autoridade. `migrada` tampouco: promover o que ja esta promovido esconderia erro de quem
// chamou em vez de reporta-lo.
const PROMOVIVEIS = new Set(["preparada", "validada"]);

function migrationError(code, message) { const error = new Error(message); error.code = code; return error; }
function hashText(text) { return crypto.createHash("sha256").update(text, "utf8").digest("hex"); }
function atomicWrite(file, content) { const temporary = `${file}.tmp-${crypto.randomUUID()}`; fs.writeFileSync(temporary, content, { encoding: "utf8", flag: "wx", mode: 0o600 }); fs.renameSync(temporary, file); }

// `registryRel` entra por parametro, e nao por constante, porque o dossie GRAVA o caminho:
// ele vira texto no ledger e no wikilink, e um literal aqui congela a raiz do legado dentro
// de todo dossie preparado depois de um rename. Foi assim que `obsidian/` sobreviveu ao
// commit 425706c em tres ferramentas (`OP-317`).
function renderDossier(claim, options, registryHash, registryRel) {
  const assertionId = `A-BRAIN-${claim.id}`;
  const modes = options.supportModes.map((mode) => `  - ${mode}`).join("\n");
  return [
    "---",
    `id: EVD-${assertionId}`,
    "tipo_documento: evidencia.dossie",
    "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${options.at || dataLocal()}`,
    `atualizado_em: ${options.at || dataLocal()}`,
    `alvo: "[[research/evidencias/brain/${claim.id}/evidencia.md#^${assertionId}]]"`,
    `tipo_enunciado: ${options.statementType}`,
    `estado_epistemico: ${EPISTEMIC[claim.status]}`,
    `rigor: ${options.rigor}`,
    `originalidade: ${options.originality}`,
    "modo_sustentacao:", modes,
    `legado_id: ${claim.id}`,
    `legado_status: ${claim.status}`,
    `legado_claim_sha256: ${hashText(claim.claim)}`,
    `legado_evidencia_sha256: ${hashText(claim.evidence)}`,
    `legado_registry_sha256: ${registryHash}`,
    "relacoes:",
    "  cita:",
    `    - '[[${registryRel}]]'`,
    "---", "", `# Dossiê preparado — ${claim.id}`, "",
    `> [!afirmacao] ${assertionId} — ${options.statementType}`,
    `> ${claim.claim}`,
    `> Evidência: [[research/evidencias/brain/${claim.id}/evidencia.md]]`,
    `^${assertionId}`, "",
    "## Estado legado", "", `- Status: ${claim.status}`, `- Escopo: ${claim.scope}`, `- Data: ${claim.date}`, "",
    "## Evidência registrada no legado", "", claim.evidence, "",
    "## Limitações", "", "Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.", "",
    "## Proveniência e reprodução", "", `Fonte: [[${registryRel}]]. SHA-256 do arquivo: \`${registryHash}\`.`, "",
  ].join("\n");
}

function insertOwnershipRecord(content, row) {
  const marker = "\n## Regras da tabela";
  const index = content.indexOf(marker);
  if (index < 0) throw migrationError("INVALID_OWNERSHIP", "Secao de regras ausente no manifesto de propriedade.");
  return `${content.slice(0, index).trimEnd()}\n${row}\n${content.slice(index)}`;
}

// Toda escrita em `propriedade.md` tem entrada no `.log.md` companheiro, e nao so a de
// `promote`. Medido em `Z-072`: `prepare-claim` gravou 5 linhas em 2026-09-06 (commit
// cbb821fd) sem historico, e `validar.js` passou a avisar "mudou fora do protocolo" desde
// entao. Chamado FORA do `try` que desfaz o dossie: la dentro, uma falha de historico
// apagaria o dossie e deixaria a linha orfa no manifesto. Mesmo contrato de `promote`:
// a escrita nao e desfeita, e a falha nao e silenciosa.
function registrarHistoricoDoManifesto(ownershipPath, entrada) {
  try {
    appendHistory(ownershipPath, { tipo: "migracao", ...entrada });
    return { gravado: true };
  } catch (erro) {
    process.stderr.write(`[HISTORICO_NAO_GRAVADO] ${entrada.origem}: linha gravada em propriedade.md, mas appendHistory falhou: ${erro.message}. A escrita NAO foi desfeita; validar.js reporta a deriva.\n`);
    return { gravado: false, erro: erro.message };
  }
}

function prepareClaim(options) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const claimId = String(options.claimId || "");
  if (!/^C-\d{3,}$/.test(claimId)) throw migrationError("INVALID_CLAIM", "claimId invalido.");
  if (!STATEMENT_TYPES.has(options.statementType)) throw migrationError("INVALID_CLASSIFICATION", "tipo_enunciado deve ser fornecido e ser canonico.");
  if (!RIGOR.has(options.rigor) || !ORIGINALITY.has(options.originality)) throw migrationError("INVALID_CLASSIFICATION", "rigor/originalidade invalidos.");
  const supportModes = Array.isArray(options.supportModes) ? options.supportModes : [];
  if (!supportModes.length || supportModes.some((mode) => !SUPPORT_MODES.has(mode))) throw migrationError("INVALID_CLASSIFICATION", "modo_sustentacao deve usar valores canonicos.");
  const registryPath = caminhoLegado(projectRoot, "brain", "REGISTRY.md"), registry = parseRegistryFile(registryPath);
  const registryRel = relativoLegado(projectRoot, "brain", "REGISTRY.md");
  const claim = registry.claims.find((item) => item.id === claimId);
  if (!claim) throw migrationError("CLAIM_NOT_FOUND", `${claimId} nao existe no REGISTRY.`);
  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md"), manifest = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot);
  if (ownershipByEntity(manifest).has(claimId)) throw migrationError("OWNERSHIP_EXISTS", `${claimId} ja consta no manifesto.`);
  const relative = `research/evidencias/brain/${claimId}/evidencia.md`, destination = path.join(projectRoot, ...relative.split("/"));
  if (fs.existsSync(destination)) throw migrationError("DESTINATION_EXISTS", `${relative} ja existe.`);
  const registryHash = sha256File(registryPath), dossier = renderDossier(claim, { ...options, supportModes }, registryHash, registryRel);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  try {
    fs.writeFileSync(destination, dossier, { encoding: "utf8", flag: "wx", mode: 0o600 });
    // Gerador tem de produzir artefato conforme: documento sem historico companheiro
    // reprova na validacao, e a norma nao pode valer para todos menos para a ferramenta.
    createHistory(destination, {
      motivo: `dossie preparado a partir do claim legado ${claimId}, com classificacao explicita nos eixos canonicos`,
      papel: "revisor-integrador",
      origem: `migracao/prepare-claim ${claimId}`,
      data: dataLocal(),
      root: projectRoot,
    });
    const row = `| ${claimId} | obsidian | ${relative} | preparada | ${registryRel} | ${registryHash} | ${agoraLocal()} |`;
    atomicWrite(ownershipPath, insertOwnershipRecord(fs.readFileSync(ownershipPath, "utf8"), row));
  } catch (error) {
    fs.rmSync(destination, { force: true });
    try { fs.rmdirSync(path.dirname(destination)); } catch {}
    throw error;
  }
  const historico = registrarHistoricoDoManifesto(ownershipPath, {
    motivo: `${claimId} registrado na fase preparada com destino ${relative}, a partir do claim legado e com classificacao explicita nos eixos canonicos`,
    papel: "revisor-integrador",
    origem: `migrar.js prepare-claim ${claimId}`,
  });
  return { ...comparePreparedClaim({ projectRoot, claimId }), historico };
}

// Retratacao e um claim: "X e falso" e afirmacao sobre o mundo, com autoria, data,
// evidencia e a possibilidade de estar errada. O projeto ja foi mordido duas vezes por
// retratacao mal fundamentada, e por isso a classe e binaria e o artefato e exigido em
// codigo, nao por disciplina.
const RETRACTION_CLASSES = new Set(["confirmada", "pendente"]);
const RETRACTION_EPISTEMIC = { confirmada: "confirmado_no_escopo", pendente: "apoiado_parcialmente" };

function renderRetraction(retraction, options, alvos, registryHash, registryRel) {
  const modes = options.supportModes.map((mode) => `  - ${mode}`).join("\n");
  const relacoes = alvos.length
    ? ["relacoes:", "  retrata:", ...alvos.map((id) => `    - '[[${registryRel}]] ${id}'`)]
    : [];
  return [
    "---",
    `id: RET-${retraction.id}`,
    "tipo_documento: avaliacao.retratacao",
    "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${options.at}`,
    `atualizado_em: ${options.at}`,
    "tipo_enunciado: retratacao",
    `estado_epistemico: ${RETRACTION_EPISTEMIC[options.classe]}`,
    `rigor: ${options.rigor}`,
    "originalidade: nao_avaliada",
    "modo_sustentacao:", modes,
    `legado_id: ${retraction.id}`,
    `legado_classe: ${options.classe}`,
    `legado_claim_sha256: ${hashText(retraction.claim)}`,
    `legado_motivo_sha256: ${hashText(retraction.reason)}`,
    `legado_evidencia_sha256: ${hashText(retraction.evidence)}`,
    `legado_registry_sha256: ${registryHash}`,
    ...relacoes,
    "---",
    "",
    `# Retratação preparada — ${retraction.id}`,
    "",
    `> **Classe: ${options.classe.toUpperCase()}.** Confirmada derruba o claim para retratado;`,
    "> pendente apenas o **suspende** como contestado. Retratação fraca não derruba resultado —",
    "> foi por isso que uma retratação de 1 seed derrubou um resultado válido em 2026-05-11.",
    "",
    "## Enunciado retratado",
    "",
    retraction.claim,
    "",
    "## Motivo declarado no legado",
    "",
    retraction.reason || "*(o registro não declara motivo)*",
    "",
    "## Evidência declarada no legado",
    "",
    retraction.evidence && retraction.evidence !== "—" ? retraction.evidence : "*(o registro não declara evidência)*",
    "",
    "## Artefato que sustenta a classe",
    "",
    options.artefato || "*(classe pendente: não há artefato regenerável)*",
    "",
    "## Claims atingidos",
    "",
    alvos.length ? alvos.map((id) => `- ${id}`).join("\n") : "*(nenhum claim do registro aponta para esta retratação)*",
    "",
    `> Data declarada no legado: ${retraction.date || "não declarada"}.`,
    "",
  ].join("\n");
}

function prepareRetraction(options) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const retractionId = String(options.retractionId || "");
  if (!/^R-\d{2,}$/.test(retractionId)) throw migrationError("INVALID_RETRACTION", "retractionId invalido.");
  if (!RETRACTION_CLASSES.has(options.classe)) throw migrationError("INVALID_CLASSIFICATION", "classe deve ser confirmada ou pendente.");
  if (!RIGOR.has(options.rigor)) throw migrationError("INVALID_CLASSIFICATION", "rigor invalido.");
  const supportModes = Array.isArray(options.supportModes) ? options.supportModes : [];
  if (!supportModes.length || supportModes.some((mode) => !SUPPORT_MODES.has(mode))) {
    throw migrationError("INVALID_CLASSIFICATION", "modo_sustentacao deve usar valores canonicos.");
  }
  // Piso do Artigo 46.2, em codigo: confirmada exige artefato regeneravel, prova formal
  // completa ou fonte publicada. Sem isso a classe correta e pendente.
  if (options.classe === "confirmada" && !String(options.artefato || "").trim()) {
    throw migrationError("RETRACTION_FLOOR", "classe confirmada exige --artefato: script+comando+saida, prova completa ou fonte publicada.");
  }

  const registryPath = caminhoLegado(projectRoot, "brain", "REGISTRY.md");
  const registryRel = relativoLegado(projectRoot, "brain", "REGISTRY.md");
  const registry = parseRegistryFile(registryPath);
  const retraction = (registry.retractions || []).find((item) => item.id === retractionId);
  if (!retraction) throw migrationError("RETRACTION_NOT_FOUND", `${retractionId} nao existe no REGISTRY.`);
  // A ligacao retratacao -> claim vem do proprio registro, nao do operador.
  const alvos = registry.claims.filter((c) => c.retraction === retractionId).map((c) => c.id);

  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md");
  const manifest = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot);
  if (ownershipByEntity(manifest).has(retractionId)) throw migrationError("OWNERSHIP_EXISTS", `${retractionId} ja consta no manifesto.`);

  const relative = `research/evidencias/brain/${retractionId}/retratacao.md`;
  const destination = path.join(projectRoot, ...relative.split("/"));
  if (fs.existsSync(destination)) throw migrationError("DESTINATION_EXISTS", `${relative} ja existe.`);

  const registryHash = sha256File(registryPath);
  const at = options.at || dataLocal();
  const conteudo = renderRetraction(retraction, { ...options, supportModes, at }, alvos, registryHash, registryRel);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  try {
    fs.writeFileSync(destination, conteudo, { encoding: "utf8", flag: "wx", mode: 0o600 });
    createHistory(destination, {
      motivo: `retratacao ${retractionId} preparada com classe ${options.classe} declarada pelo revisor e artefato conferido`,
      papel: "revisor-integrador",
      origem: `migracao/prepare-retraction ${retractionId}`,
      data: at,
      root: projectRoot,
    });
    const row = `| ${retractionId} | obsidian | ${relative} | preparada | ${registryRel} | ${registryHash} | ${agoraLocal()} |`;
    atomicWrite(ownershipPath, insertOwnershipRecord(fs.readFileSync(ownershipPath, "utf8"), row));
  } catch (error) {
    fs.rmSync(destination, { force: true });
    try { fs.rmdirSync(path.dirname(destination)); } catch { /* diretorio nao vazio */ }
    throw error;
  }
  const historico = registrarHistoricoDoManifesto(ownershipPath, {
    motivo: `${retractionId} registrada na fase preparada com destino ${relative}, classe ${options.classe} declarada pelo revisor`,
    papel: "revisor-integrador",
    origem: `migrar.js prepare-retraction ${retractionId}`,
    data: at,
  });
  return { ok: true, retractionId, classe: options.classe, phase: "preparada", destination: relative, claimsAtingidos: alvos, historico };
}

// PROMOVER — o ato central da migracao, e o unico que nao tinha ferramenta.
//
// Medido em ato por `T-126` (2026-08-31): `migrar.js` tinha `prepare-claim`,
// `prepare-retraction` e `compare-claim`, e NADA que mudasse a coluna `Fase`. As tres rotas
// que escrevem em `propriedade.md` — duas aqui e uma em `preparar-linhagem.js` — sao todas de
// INSERCAO e todas gravam `preparada`. Promover so seria possivel editando o ledger canonico a
// mao: sem portao, sem registro proprio, e sem nada que impedisse promover um dossie divergente.
//
// AS DUAS COLUNAS ANDAM JUNTAS, e nao e detalhe de formatacao. `propriedade.js` valida que fase
// `migrada` exige `origem_atual: research` (`researchOwned` / `expectedOrigin`); mudar so a fase
// derruba o validador na linha seguinte. Promover e transferir AUTORIDADE, e sao as duas celulas
// juntas que declaram isso.
//
// QUATRO PORTOES, cada um pelo erro que impede:
//   1. fase de origem — promover o que ja e `migrada`, ou o que ainda e `legado`, nao e promover;
//   2. `compare-claim` ok — promover dossie que diverge do legado transfere autoridade para uma
//      copia que ja nao bate. Foi o portao que `T-126` mais usou: la o `ok: true` provou que
//      completar as sete secoes nao reescreveu a transcricao;
//   3. sem parecer bloqueante aberto — `validar.js` ja recusa isso DEPOIS
//      (`validateCriticalReviews`), e este portao existe para nao chegar la com o ledger escrito;
//   4. destino existe em disco — `validateOwnership` exige, e falhar aqui e mais barato.
//
// E A GUARDA DEPOIS. Ao entrar em `migrada` a entidade sai de `FASES_ISENTAS` de `validar.js` e
// as regras plenas voltam a valer. Por isso a escrita e conferida e DESFEITA se o validador
// reprovar: promover nao pode deixar o repositorio invalido, e descobrir isso no proximo
// preflight seria tarde.
function promoteEntity(options) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const entityId = String(options.entityId || "").trim();
  if (!entityId) throw migrationError("INVALID_ARGUMENT", "--entidade obrigatorio.");
  const ator = String(options.ator || "").trim();
  if (!ator) throw migrationError("INVALID_ARGUMENT", "--ator obrigatorio: promover e transferir autoridade, e o fluxo confere quem foi.");
  const motivo = String(options.motivo || "").trim();
  if (motivo.length < 30) throw migrationError("INVALID_ARGUMENT", "--motivo obrigatorio, minimo 30 caracteres: diga a CAUSA da promocao, nao o ato.");

  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md");
  const record = ownershipByEntity(parseOwnershipFile(ownershipPath)).get(entityId);
  if (!record) throw migrationError("OWNERSHIP_MISSING", entityId + " nao consta no manifesto.");

  if (!PROMOVIVEIS.has(record.fase)) {
    throw migrationError("FASE_NAO_PROMOVIVEL", entityId + " esta em '" + record.fase + "'; so " + [...PROMOVIVEIS].join(" ou ") + " sao promoviveis.");
  }
  const destino = String(record.destino || "").replace(/`/g, "").trim();
  if (!destino || !fs.existsSync(path.resolve(projectRoot, destino))) {
    throw migrationError("DESTINO_AUSENTE", entityId + " declara destino '" + destino + "' que nao existe em disco.");
  }
  const travas = bloqueios(projectRoot).get(entityId) || [];
  if (travas.length) {
    throw migrationError("PARECER_BLOQUEANTE_ABERTO", entityId + " tem parecer bloqueante aberto: " + travas.map((t) => t.arquivo).join(", ") + ". Resolva o parecer antes de transferir autoridade.");
  }
  // Portao 2 vale so para claim: retratacao nao tem `compare-claim`. O retorno DIZ que nao se
  // aplicou em vez de devolver `null`: `propriedade.md` tem 70 linhas `C-`, 13 `R-` e dezenas
  // fora dos dois (`STV-`, `IPR-`, `CCL-`, `MER-`, `ICG-`), e todas passavam com `comparacao:
  // null` — o mesmo valor de "comparou e nao havia issue", indistinguivel de "nem comparou"
  // para quem le o JSON. `aplicavel` esta nas duas pontas para o consumidor ler um campo so.
  let comparacao = { aplicavel: false, motivo: "portao 2 vale so para C-NNN" };
  if (/^C-[0-9]+$/.test(entityId)) {
    comparacao = { aplicavel: true, ...comparePreparedClaim({ projectRoot, claimId: entityId }) };
    if (!comparacao.ok) {
      throw migrationError("DOSSIE_DIVERGE", entityId + " diverge do legado e nao pode ser promovido: " + comparacao.issues.join("; ") + ".");
    }
  }

  if (options.seco) return { ok: true, entidade: entityId, de: record.fase, para: "migrada", destino, seco: true, comparacao };

  const antes = fs.readFileSync(ownershipPath, "utf8");
  const linhas = antes.split(/\r?\n/);
  const indice = record.line - 1;
  // Reescrita por CELULA na linha exata, nunca por regex global: e o padrao que
  // `recertificar.js` ja usa, e existe porque trocar "preparada" em todo lugar atingiria
  // qualquer outra linha que por acaso carregasse o mesmo valor.
  const celulas = String(linhas[indice] || "").split("|");
  const posFase = celulas.findIndex((c) => c.trim() === record.fase);
  const posOrigem = celulas.findIndex((c) => c.trim() === record.origem_atual);
  if (posFase < 0 || posOrigem < 0) {
    throw migrationError("LINHA_INESPERADA", "linha " + record.line + " de propriedade.md nao contem as celulas declaradas de " + entityId + "; nada foi escrito.");
  }
  celulas[posFase] = celulas[posFase].replace(record.fase, "migrada");
  celulas[posOrigem] = celulas[posOrigem].replace(record.origem_atual, "research");
  celulas[celulas.length - 2] = " " + agoraLocal() + " ";
  linhas[indice] = celulas.join("|");
  atomicWrite(ownershipPath, linhas.join("\n"));

  try {
    const { validateResearch } = require("./validar.js");
    const r = validateResearch(projectRoot);
    if (!r.ok) throw new Error(r.issues.slice(0, 5).join("; "));
  } catch (erro) {
    atomicWrite(ownershipPath, antes);
    throw migrationError("PROMOCAO_INVALIDA", entityId + " promovido deixaria o repositorio invalido e a escrita foi DESFEITA: " + erro.message);
  }

  // NAO desfazer a promocao por historico ausente e deliberado (`validar.js` reporta o par
  // faltante depois). Ser SILENCIOSO sobre isso nao era: o `catch` vazio devolvia um `ok: true`
  // identico ao do caminho feliz, sem campo no retorno nem aviso em `stderr`, e quem chamasse
  // `promote` nao tinha como saber que o historico nao foi gravado.
  const resultado = { ok: true, entidade: entityId, de: record.fase, para: "migrada", destino, linha: record.line, comparacao, historico: { gravado: true } };
  try {
    appendHistory(ownershipPath, {
      motivo: entityId + ": " + record.fase + " -> migrada, autoridade transferida para " + destino + ". " + motivo,
      tipo: "extensao", papel: ator, origem: "migrar.js promote " + entityId,
    });
  } catch (erro) {
    resultado.historico = { gravado: false, erro: erro.message };
    process.stderr.write("[HISTORICO_NAO_GRAVADO] " + entityId + " foi promovido, mas appendHistory falhou: " + erro.message + ". A promocao NAO foi desfeita; validar.js reporta o par faltante.\n");
  }

  return resultado;
}

function comparePreparedClaim(options) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", "..")), claimId = String(options.claimId || "");
  const registryPath = caminhoLegado(projectRoot, "brain", "REGISTRY.md"), registry = parseRegistryFile(registryPath), claim = registry.claims.find((item) => item.id === claimId);
  if (!claim) throw migrationError("CLAIM_NOT_FOUND", `${claimId} nao existe no REGISTRY.`);
  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md"), manifest = parseOwnershipFile(ownershipPath), record = ownershipByEntity(manifest).get(claimId);
  if (!record) throw migrationError("OWNERSHIP_MISSING", `${claimId} nao consta no manifesto.`);
  const destination = path.join(projectRoot, ...String(record.destino).split("/")), metadata = parseMarkdownFile(destination).metadata || {}, issues = [];
  if (record.fase !== "preparada" && record.fase !== "validada") issues.push(`fase ${record.fase} nao e comparavel como equivalente em shadow read`);
  if (metadata.legado_id !== claim.id) issues.push("ID legado diverge");
  if (metadata.legado_status !== claim.status) issues.push("status legado diverge");
  if (metadata.legado_claim_sha256 !== hashText(claim.claim)) issues.push("enunciado legado diverge");
  if (metadata.legado_evidencia_sha256 !== hashText(claim.evidence)) issues.push("evidencia legada diverge");
  if (metadata.legado_registry_sha256 !== sha256File(registryPath)) issues.push("arquivo REGISTRY mudou desde a preparacao");
  return { ok: issues.length === 0, claimId, phase: record.fase, destination: record.destino, issues };
}

function flags(argv) { const [command, ...rest] = argv, values = {}; for (let index = 0; index < rest.length; index += 2) { if (!rest[index]?.startsWith("--") || rest[index + 1] === undefined) throw migrationError("INVALID_ARGUMENT", "Flags invalidas."); values[rest[index].slice(2)] = rest[index + 1]; } return { command, values }; }
function main(argv = process.argv.slice(2)) { const { command, values } = flags(argv); let result; if (command === "prepare-claim") result = prepareClaim({ projectRoot: values.root, claimId: values.claim, statementType: values["tipo-enunciado"], rigor: values.rigor, originality: values.originalidade, supportModes: String(values.modos || "").split(",").filter(Boolean) }); else if (command === "prepare-retraction") result = prepareRetraction({ projectRoot: values.root, retractionId: values.retratacao, classe: values.classe, rigor: values.rigor, artefato: values.artefato, at: values.data, supportModes: String(values.modos || "").split(",").filter(Boolean) }); else if (command === "compare-claim") result = comparePreparedClaim({ projectRoot: values.root, claimId: values.claim }); else if (command === "promote") result = promoteEntity({ projectRoot: values.root, entityId: values.entidade, ator: values.ator, motivo: values.motivo, seco: values.seco === "true" }); else throw migrationError("INVALID_ARGUMENT", "Uso: migrar.js prepare-claim|prepare-retraction|compare-claim|promote. Para promover: promote --entidade C-074 --ator <voce> --motivo <causa> [--seco true]"); process.stdout.write(`${JSON.stringify(result, null, 2)}\n`); }

module.exports = { comparePreparedClaim, prepareClaim, prepareRetraction, promoteEntity };
if (require.main === module) { try { main(); } catch (error) { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; } }

## research/ferramentas/recertificar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.recertificar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-14
// atualizado_em: 2026-08-14
"use strict";

// Recertificacao de procedencia apos edicao no legado.
//
// O `hash_legado` de `propriedade.md` certifica o ARQUIVO INTEIRO. Medido em 2026-08-14:
// 84 entidades declaram `obsidian/brain/REGISTRY.md` como origem legada — 83 delas na fase
// `preparada`, onde divergencia de digest e ERRO e nao aviso. Editar uma virgula na linha
// 101 derruba as 84, inclusive claims que nada tem com aquela linha.
//
// O dono decidiu manter a granularidade do arquivo e regravar as celulas a cada edicao
// (2026-08-14), em vez de trocar o hash para a linha transcrita. Esta ferramenta e o que
// torna essa decisao barata: sem ela, cada edicao no REGISTRY seria 84 celulas na mao, e
// edicao cara e edicao que nao acontece — as quatro oportunidades de REGISTRY estavam
// paradas exatamente por isso.
//
// O que ela NAO faz, de proposito: nao decide se a edicao estava certa, e nao recertifica
// entidade cuja origem nao foi tocada. Recertificar e afirmar "olhei o arquivo hoje e e
// este"; afirmar isso sobre arquivo que ninguem mexeu seria carimbo.
//
// SEGUNDA SUPERFICIE, acrescentada em 2026-08-21. O digest do arquivo legado nao vive so em
// `propriedade.md`: cada dossie preparado grava `legado_registry_sha256` no proprio front
// matter, e `migrar.js compare-claim` — o shadow read — compara os dois. Ate hoje esta
// ferramenta regravava so o ledger, entao toda edicao no `REGISTRY` deixava 83 dossies
// declarando um digest velho.
//
// Isso passou despercebido por um motivo simples: `migrar.js` estava quebrado desde o rename
// de `obsidian/` para `legacy/` (`OP-317`), entao ninguem rodava o shadow read e ninguem via
// a divergencia. Consertado o caminho, as 83 apareceram de uma vez — todas falsas, e uma
// verdadeira embaixo delas (`C-108`, cujo `legado_evidencia_sha256` diverge por conta
// propria). Recertificar as duas superficies no mesmo ato existe para que o shadow read volte
// a significar "o dossie diverge do legado" em vez de "alguem editou o legado".

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseOwnershipFile } = require("./propriedade.js");
const { appendHistory } = require("./historico.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OWNERSHIP = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");

const sha256 = (arquivo) => crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex");
const rel = (abs) => path.relative(PROJECT_ROOT, abs).split(path.sep).join("/");

// Quais entidades declaram esta origem, e o que o digest delas diz hoje.
function afetadas(origemRel) {
  const alvo = String(origemRel).split(path.sep).join("/");
  const abs = path.join(PROJECT_ROOT, alvo);
  if (!fs.existsSync(abs)) throw new Error(`origem nao existe: ${alvo}`);
  const agora = sha256(abs);
  const { records } = parseOwnershipFile(OWNERSHIP);
  const linhas = records.filter((r) => String(r.origem_legada || "").split(path.sep).join("/") === alvo);
  return {
    digestAgora: agora,
    total: linhas.length,
    divergentes: linhas.filter((r) => String(r.hash_legado || "") !== agora),
    dossies: dossiesDivergentes(linhas, agora),
    porFase: linhas.reduce((acc, r) => ({ ...acc, [r.fase]: (acc[r.fase] || 0) + 1 }), {}),
  };
}

// Os dossies destas entidades que ainda carimbam um digest velho do arquivo legado.
//
// Le `destino` do ledger em vez de adivinhar o caminho: entidade sem destino (fase `legado`)
// nao tem dossie, e destino declarado que nao existe em disco e problema de outra guarda — a
// de `validateOwnership`, que ja falha por isso. Aqui, ausencia so significa "nada a regravar".
function dossiesDivergentes(linhas, agora) {
  const achados = [];
  for (const registro of linhas) {
    const destino = String(registro.destino || "").replace(/`/g, "").trim();
    if (!destino) continue;
    const abs = path.join(PROJECT_ROOT, ...destino.split("/"));
    if (!fs.existsSync(abs)) continue;
    const texto = fs.readFileSync(abs, "utf8");
    const casado = texto.match(/^legado_registry_sha256:\s*([0-9a-f]{64})\s*$/m);
    if (!casado || casado[1] === agora) continue;
    achados.push({ entidade: registro.entidade, destino, abs, digestVelho: casado[1] });
  }
  return achados;
}

// A reescrita e por CELULA, na linha exata, e nao por regex global: `hash_legado` e uma
// coluna, e trocar o digest em todo lugar onde ele aparece atingiria tambem entidade de
// outra origem que por acaso tenha o mesmo valor herdado.
function recertificar(origemRel, { motivo, ator, seco = false }) {
  if (!ator) throw new Error("--ator obrigatorio: recertificar e afirmar que alguem olhou");
  if (!motivo) throw new Error("--motivo obrigatorio: diga o que mudou no legado");
  const r = afetadas(origemRel);
  if (!r.total) throw new Error(`nenhuma entidade declara ${origemRel} como origem legada`);
  if (!r.divergentes.length && !r.dossies.length) {
    return { ...r, regravadas: 0, dossies_regravados: 0, mensagem: "nada a fazer: ledger e dossies ja declaram o digest de hoje" };
  }
  if (seco) return { ...r, regravadas: 0, dossies_regravados: 0, mensagem: "simulacao: nada foi escrito" };

  if (r.divergentes.length) {
    const linhas = fs.readFileSync(OWNERSHIP, "utf8").split(/\r?\n/);
    for (const registro of r.divergentes) {
      const i = registro.line - 1;
      const antes = linhas[i];
      if (!antes || !antes.includes(registro.hash_legado)) {
        throw new Error(`linha ${registro.line} (${registro.entidade}) nao contem o hash declarado — nada foi escrito`);
      }
      linhas[i] = antes.replace(registro.hash_legado, r.digestAgora);
    }
    fs.writeFileSync(OWNERSHIP, linhas.join("\n"), "utf8");

    appendHistory(OWNERSHIP, {
      motivo: `recertificacao de ${r.divergentes.length} entidade(s) apos edicao em ${origemRel}: ${motivo}`,
      tipo: "correcao",
      papel: ator,
      origem: `recertificar.js ${origemRel}`,
    });
  }

  // Cada dossie e documento proprio sob `research/`, entao cada um paga a sua entrada de
  // historico. Sao muitas de uma vez, e e o preco de a regra de pareamento nao ter excecao
  // por volume: o `.log.md` responde POR QUE o arquivo mudou, e "o legado foi editado" e
  // exatamente a resposta que alguem vai procurar daqui a meses.
  for (const dossie of r.dossies) {
    const texto = fs.readFileSync(dossie.abs, "utf8");
    fs.writeFileSync(dossie.abs, texto.replace(dossie.digestVelho, r.digestAgora), "utf8");
    appendHistory(dossie.abs, {
      motivo: `legado_registry_sha256 carimbava digest anterior de ${origemRel}; recertificado no mesmo ato do ledger: ${motivo}`,
      tipo: "correcao",
      papel: ator,
      origem: `recertificar.js ${origemRel}`,
    });
  }

  return { ...r, regravadas: r.divergentes.length, dossies_regravados: r.dossies.length };
}

function main(argv) {
  const opts = {};
  const posicional = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith("--")) opts[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
    else posicional.push(argv[i]);
  }
  const origem = posicional[0];
  if (!origem) {
    console.log("uso: recertificar.js <caminho/da/origem.md> --motivo \"<o que mudou>\" --ator <voce> [--seco]");
    console.log("  regrava hash_legado no ledger e legado_registry_sha256 nos dossies das entidades");
    console.log("  que declaram essa origem e cujo digest divergiu.");
    console.log("  --seco mostra o alcance sem escrever nada.");
    return 1;
  }
  const r = recertificar(origem, {
    motivo: opts.motivo !== "true" ? opts.motivo : null,
    ator: opts.ator !== "true" ? opts.ator : null,
    seco: opts.seco === "true",
  });
  console.log(`${origem}`);
  console.log(`  digest de hoje : ${r.digestAgora.slice(0, 16)}…`);
  console.log(`  entidades      : ${r.total} (${Object.entries(r.porFase).map(([f, n]) => `${f} ${n}`).join(", ")})`);
  console.log(`  divergentes    : ${r.divergentes.length} no ledger, ${r.dossies.length} dossie(s)`);
  console.log(`  regravadas     : ${r.regravadas} no ledger, ${r.dossies_regravados} dossie(s)`);
  if (r.mensagem) console.log(`  ${r.mensagem}`);
  return 0;
}

module.exports = { afetadas, recertificar };
if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { process.stderr.write(`[ERRO] ${error.message}\n`); process.exitCode = 1; }
}

## research/ferramentas/evidencia.js

// research-meta
// id: research.ferramentas.evidencia
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-25
// atualizado_em: 2026-09-07
"use strict";

// Aferição de evidência: uma oportunidade é uma MEDIÇÃO, e medição só vale enquanto o que
// foi medido não se mexeu.
//
// O defeito que originou este módulo (`OP-412`, medido em 2026-08-25): nada ligava a OP aos
// arquivos que ela mediu. O conteúdo envelhecia, o documento continuava `aberta`, e a fila
// carregava afirmações que já não eram verdade. Medido sobre as 243 abertas com o histórico
// do git: 90 de 219 (41%) tinham tido pelo menos um arquivo citado alterado DEPOIS de a OP
// nascer, e a proporção subia com a idade — 23% nas de 0-2 dias, 42% nas de 3-7, 47% nas de
// 8-14. A `OP-404` foi o caso que estourou na mão: afirmava que a aresta
// `em_conformidade -> bloqueada` não existia; `OP-354` a criara no dia anterior.
//
// O idioma já existia no repositório e não foi inventado aqui: `propriedade.md` certifica o
// arquivo legado por `hash_legado`, e `recertificar.js` regrava quando ele se move. Este
// módulo é o mesmo contrato aplicado à oportunidade — e a frase que `recertificar.js` usa
// vale igual: recertificar é afirmar "olhei o arquivo hoje e é este".
//
// O que este módulo NÃO faz, de propósito:
//
// - não decide se a OP continua CERTA. Digest movido não quer dizer afirmação falsa; quer
//   dizer afirmação NÃO CONFERIDA. Quem conferiu foi quem escreveu, e o que ele leu mudou;
// - não inventa `estado` de aferição. `aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada`
//   são os seis canônicos (o sexto veio de `DEC-006`, por T-170, e é da MÁQUINA DE
//   OPORTUNIDADES, não desta aferição), e um estado guardado aqui envelheceria exatamente como
//   o conteúdo que ele pretende vigiar. A aferição é CALCULADA na hora, contra o disco, toda
//   vez. A frase anterior dizia "não inventa um sexto estado" e contava cinco: era verdadeira
//   sobre a lista de 2026-08 e virou falsa quando a lista cresceu — o argumento nunca dependeu
//   do número, e agora não depende mais dele por escrito;
// - não exige `medido_em` de quem já existe. Retroativo obrigatório já mordeu este
//   repositório duas vezes — `OP-019` (16 de 18 labs receberam texto vazio, a métrica passou
//   a contar o vazio, e virou a `T-034` que segue sem executor) e `OP-028`, que descartou o
//   campo novo justamente pelo custo da migração. Ausência de `medido_em` significa
//   "não aferível por declaração", não "aprovada".

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const TAMANHO_DIGEST = 12;

// Separador `@` e não `:` porque caminho de Windows carrega `:` na letra do drive, e o
// front matter guarda caminho relativo ao raiz do projeto justamente para não carregar.
const SEPARADOR = "@";
const AUSENTE = "ausente";

function digestDe(caminhoRelativo) {
  const absoluto = path.resolve(PROJECT_ROOT, caminhoRelativo);
  // Fora do projeto não é evidência deste repositório: recusar em vez de digerir.
  const raiz = PROJECT_ROOT + path.sep;
  if (absoluto !== PROJECT_ROOT && !absoluto.startsWith(raiz)) return null;
  try {
    return crypto.createHash("sha256").update(fs.readFileSync(absoluto)).digest("hex").slice(0, TAMANHO_DIGEST);
  } catch {
    return null;
  }
}

// Aceita `caminho@digest` e também `caminho` pelado — declarar o arquivo sem digest é
// dizer "a medição depende disto e eu não anotei o que li". Isso é aferível como AUSENTE
// de baseline, não como intacto: contar digest que ninguém gravou como "confere" seria o
// carimbo que este módulo existe para não dar.
function lerDeclaracao(metadata) {
  const bruto = metadata && metadata.medido_em;
  if (!bruto) return [];
  const itens = Array.isArray(bruto) ? bruto : [bruto];
  return itens
    .map((item) => String(item).trim())
    .filter(Boolean)
    .map((item) => {
      const corte = item.lastIndexOf(SEPARADOR);
      if (corte <= 0) return { caminho: item, gravado: null };
      return { caminho: item.slice(0, corte), gravado: item.slice(corte + 1) };
    });
}

function formatarDeclaracao(caminho, digest) {
  return `${caminho}${SEPARADOR}${digest || AUSENTE}`;
}

// O veredito, calculado contra o disco de agora:
//
//   intacto   — digest gravado bate com o de hoje. A medição continua de pé;
//   movido    — o arquivo mudou desde que a OP foi escrita. A afirmação não foi conferida
//               contra o que está lá agora;
//   sumido    — o arquivo não existe mais. Caso extremo de movido, separado porque o
//               conserto é outro: reapontar ou encerrar, não reler;
//   sem_base  — declarado sem digest, ou gravado como `ausente`. Não dá para aferir.
function aferir(metadata) {
  const declarados = lerDeclaracao(metadata);
  const intactos = [];
  const movidos = [];
  const sumidos = [];
  const semBase = [];
  for (const { caminho, gravado } of declarados) {
    const agora = digestDe(caminho);
    if (!gravado || gravado === AUSENTE) { semBase.push({ caminho, agora }); continue; }
    if (agora === null) { sumidos.push({ caminho, gravado }); continue; }
    if (agora === gravado) intactos.push({ caminho, digest: agora });
    else movidos.push({ caminho, gravado, agora });
  }
  return {
    declarou: declarados.length > 0,
    intactos,
    movidos,
    sumidos,
    semBase,
    // `desatualizada` é a pergunta que a fila faz. Sem declaração ela é `false`: não
    // sabemos que envelheceu, e afirmar que envelheceu seria inventar o que não medimos.
    desatualizada: movidos.length > 0 || sumidos.length > 0,
  };
}

// Uma linha por OP, do jeito que a fila e o triador precisam ler.
function resumo(veredito) {
  if (!veredito.declarou) return "sem `medido_em` — não aferível por declaração";
  if (veredito.sumidos.length) {
    return `evidência SUMIU: ${veredito.sumidos.map((x) => x.caminho).join(", ")}`;
  }
  if (veredito.movidos.length) {
    return `evidência MOVIDA desde a medição: ${veredito.movidos.map((x) => x.caminho).join(", ")}`;
  }
  if (veredito.semBase.length) {
    return `${veredito.semBase.length} arquivo(s) declarados sem digest — sem base de comparação`;
  }
  return `evidência intacta (${veredito.intactos.length} arquivo(s))`;
}

module.exports = { AUSENTE, PROJECT_ROOT, aferir, digestDe, formatarDeclaracao, lerDeclaracao, resumo };

## research/ferramentas/montar-contexto.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.montar-contexto
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-08-31
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { TextDecoder } = require("node:util");
const { dataLocal, parseMarkdownFile } = require("./metadata.js");
const { resolverPapel } = require("./papeis.js");
const { ownershipByEntity, parseOwnershipFile, validateOwnership } = require("./propriedade.js");
const { resolveWithin, taskContractDigest } = require("./tarefas.js");
const { RAIZES: RAIZES_LEGADAS } = require("../../lib/legado.js");

const DEFAULT_MAX_BYTES = 1_000_000;
const CORE_ENTITIES = ["SRC-BRAIN-REGISTRY", "SRC-BRAIN-STATE", "SRC-BRAIN-RETRACTIONS"];
const NORMATIVE_PATHS = [
  "research/MANIFESTO.md",
  "research/taxonomia/documentos.md",
  "research/taxonomia/enunciados.md",
  "research/taxonomia/estados.md",
  "research/taxonomia/relacoes.md",
  "research/taxonomia/aliases-legado.md",
  "research/schemas/documento.schema.md",
  "research/schemas/evidencia.schema.md",
  "research/schemas/estudo.schema.md",
  "research/schemas/tarefa.schema.md",
  "research/schemas/evento.schema.md",
  "research/governanca/protocolos/isolamento-aplicacao.md",
  "research/governanca/protocolos/ciclo-tarefa.md",
];
const decoders = {
  "utf-8": new TextDecoder("utf-8", { fatal: true }),
  "utf-16le": new TextDecoder("utf-16le", { fatal: true }),
  "utf-16be": new TextDecoder("utf-16be", { fatal: true }),
};
function bundleError(code, message) { const error = new Error(message); error.code = code; return error; }
function sha256(value) { return crypto.createHash("sha256").update(value).digest("hex"); }
// OP-153: congelar o fonte de um produtor nao estabelece QUE VERSAO produziu os numeros de um
// documento base — so que o fonte hoje diz X. Gravar (ultimo commit, data) por arquivo permite
// a quem le o bundle comparar contra a data do documento base e notar a lacuna, sem que o
// montador precise adivinhar qual entidade e "documento base" (isso continua julgamento
// humano). `execFileSync` (nao `execSync`) para nao passar por cmd.exe no Windows (OP-403: a
// mesma classe de bug — string de shell interpretada — corrompeu acento circunflexo ali).
// Best-effort e nunca lanca: arquivo fora do git (ex.: bundle temporario, worktree parcial) ou
// git ausente do PATH resulta em provenance vazia, nao em bundle quebrado.
function gitProvenance(projectRoot, actualPath) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%h\t%ad", "--date=short", "--", actualPath], { cwd: projectRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (!out) return { commit: "", data: "" };
    const [commit, data] = out.split("\t");
    return { commit: commit || "", data: data || "" };
  } catch { return { commit: "", data: "" }; }
}
function stripTicks(value) { return String(value || "").replace(/`/g, "").trim().replace(/\\/g, "/"); }
function validRelative(value, label) {
  const relative = stripTicks(value);
  if (!relative || path.isAbsolute(relative) || relative.includes("\0") || relative.split("/").some((part) => !part || part === "..") || /[*?\[\]]/.test(relative)) throw bundleError("INVALID_PATH", `${label} invalido: ${value}`);
  return relative;
}
function validOutboxPolicy(value, label) {
  const policy = stripTicks(value);
  if (!policy.includes("*")) return validRelative(policy, label);
  // Padrao e uma capacidade maior que caminho concreto. Aceitamos somente um basename
  // tipado (`diretorio/*.ext`): nao ha `**`, wildcard de diretorio, extensao livre nem
  // subarvore implicita. O caminho efetivo ainda passa por `validRelative` antes do match.
  if (path.isAbsolute(policy) || policy.includes("\0") || /[?\[\]]/.test(policy)
    || policy.split("/").some((part) => !part || part === "..")
    || !/^(?:[a-z0-9][a-z0-9_-]*\/)+\*\.[a-z0-9][a-z0-9_-]*$/i.test(policy)) {
    throw bundleError("INVALID_PATH", `${label} invalido: ${value}`);
  }
  return policy;
}
function splitRow(line) {
  const cells = []; let current = "";
  for (let index = 1; index < line.length - 1; index += 1) {
    if (line[index] === "|" && line[index - 1] !== "\\") { cells.push(current.trim().replace(/\\\|/g, "|")); current = ""; }
    else current += line[index];
  }
  cells.push(current.trim().replace(/\\\|/g, "|")); return cells;
}
function normalize(value) { return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, "_"); }
function table(body, heading) {
  const section = body.split(/^## /m).find((part) => normalize(part.split(/\r?\n/, 1)[0]) === normalize(heading));
  if (!section) return [];
  const lines = section.split(/\r?\n/).filter((line) => line.trim().startsWith("|") && line.trim().endsWith("|"));
  if (lines.length < 2) return [];
  const headers = splitRow(lines[0].trim()).map(normalize); const records = [];
  for (const line of lines.slice(1)) {
    const cells = splitRow(line.trim()); if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    if (cells.length === headers.length) records.push(Object.fromEntries(headers.map((key, index) => [key, cells[index]])));
  }
  return records;
}
// A flag `m` estava aqui e truncava a secao na PRIMEIRA quebra de linha: sob `m` o `$` casa fim
// de LINHA, nao fim de texto, entao a quantificacao preguicosa `[\s\S]*?` parava ali. O
// `instrucoes.md` que o bundle entrega ao executor saia cortado.
//
// Medido em T-033: 1760 bytes entregues contra 5336 corretos — o executor recebeu 33% do
// briefing e ninguem percebeu, porque tarefa criada pelo planejador tem instrucao de UMA linha
// (`planejar.criar` faz `.join(" ")`) e nela o truncamento e invisivel. So aparece quando o
// manifesto estendido e escrito a mao, que foi o que a rodada 4 fez.
//
// Sem `m`, `$` volta a significar fim de texto; o `^` inicial vira `(?:^|\n)` para continuar
// ancorando no comeco de linha.
function section(body, heading) {
  const match = body.match(new RegExp(`(?:^|\\n)## ${heading}\\r?\\n\\r?\\n([\\s\\S]*?)(?:\\r?\\n## |$)`, "i"));
  return match?.[1].trim() || "";
}
function textFile(file, label) {
  const stat = fs.lstatSync(file); if (!stat.isFile() || stat.isSymbolicLink()) throw bundleError("INVALID_PATH", `${label} deve ser arquivo regular.`);
  const rawContent = fs.readFileSync(file);
  const encoding = rawContent[0] === 0xff && rawContent[1] === 0xfe
    ? "utf-16le"
    : rawContent[0] === 0xfe && rawContent[1] === 0xff ? "utf-16be" : "utf-8";
  let text;
  try { text = decoders[encoding].decode(rawContent); } catch { throw bundleError("INVALID_TEXT", `${label} nao e UTF-8 nem UTF-16 com BOM.`); }
  let content = encoding === "utf-8" ? rawContent : Buffer.from(text, "utf8");
  // OP-437: saida textual de programa nasce em CRLF no Windows, mas `.gitattributes`
  // entrega LF no checkout. Canonicalizar somente a classe medida evita pino transitorio
  // sem mudar a semantica de normas, fontes cientificas, binarios ou caminhos `-text`.
  const named = stripTicks(label);
  if (/^research\/tarefas\/T-\d+\/outbox\/.+\.(?:txt|csv|tsv|json)$/i.test(named)) {
    text = text.replace(/\r\n/g, "\n");
    content = Buffer.from(text, "utf8");
  }
  const rawSha256 = sha256(rawContent), frozenSha256 = sha256(content);
  // Para fonte legada transcodificada, o manifesto e o ledger continuam ancorados nos bytes
  // originais. Para saida textual de outbox normalizada por OP-437, a identidade versionada e
  // a forma LF congelada. A prova publica ambos e nao deixa o leitor escolher silenciosamente.
  const normalizedOutbox = /^research\/tarefas\/T-\d+\/outbox\/.+\.(?:txt|csv|tsv|json)$/i.test(named);
  return {
    content, text, bytes: content.length, sha256: normalizedOutbox ? frozenSha256 : rawSha256,
    rawBytes: rawContent.length, rawSha256, frozenSha256, encoding,
  };
}
function mdFront(fields, title, body = "") {
  return ["---", ...Object.entries(fields).map(([key, value]) => `${key}: ${value === null ? "null" : value}`), "---", "", `# ${title}`, "", body.trim(), ""].join("\n");
}
function write(file, content) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, content, { encoding: Buffer.isBuffer(content) ? undefined : "utf8", mode: 0o600 }); }

function parseAssemblyManifest(file) {
  const parsed = parseMarkdownFile(file), meta = parsed.metadata;
  if (!meta || meta.tipo_documento !== "operacao.manifesto_contexto" || !meta.tarefa_id || !meta.papel || !meta.tarefa_sha256) throw bundleError("INVALID_MANIFEST", "Manifesto de montagem sem campos obrigatorios.");
  const files = table(parsed.body, "Arquivos");
  const exclusions = table(parsed.body, "Exclusoes");
  // OP-175: um caminho na tabela de Arquivos ENTRA no bundle (resolveSources itera spec.files
  // sem consultar Exclusoes); a mesma linha tambem aparecer em Exclusoes com motivo "mantido
  // fora" afirma o oposto do que a montagem faz. Medido 4 vezes no acervo (T-049, T-063, T-086,
  // T-091): em TODAS, o arquivo dito "excluido" estava, de fato, em `bundle/arquivos/`. As duas
  // tabelas do mesmo `operacao.manifesto_contexto` tem de ser disjuntas por caminho — falha
  // fechada aqui, na leitura do manifesto, antes de qualquer resolucao de fonte.
  const arquivosPorCaminho = new Set(files.map((item) => stripTicks(item.caminho)));
  const contradicoes = exclusions.map((item) => stripTicks(item.caminho)).filter((caminho) => arquivosPorCaminho.has(caminho));
  if (contradicoes.length) throw bundleError("INVALID_MANIFEST", `Manifesto contradiz a si mesmo: ${contradicoes.join(", ")} aparece em Arquivos (entra no bundle) e em Exclusoes (declarado fora) ao mesmo tempo.`);
  const unresolved = table(parsed.body, "Referencias nao resolvidas");
  const crossReferences = table(parsed.body, "Registro que ja mediu estas entidades");
  const instructions = section(parsed.body, "Instrucoes");
  if (!instructions) throw bundleError("INVALID_MANIFEST", "Secao Instrucoes vazia.");
  const outbox = Array.isArray(meta.outbox) ? meta.outbox.map((item, index) => validRelative(item, `outbox[${index}]`)) : [];
  if (!outbox.length) throw bundleError("INVALID_OUTBOX", "Outbox deve declarar ao menos uma entrega.");
  // Ausente em manifesto antigo, e ausencia vira lista vazia: bundle montado antes desta
  // chave continua legivel, com a allowlist toda obrigatoria como era.
  const outboxOpcional = Array.isArray(meta.outbox_opcional)
    ? meta.outbox_opcional.map((item, index) => validOutboxPolicy(item, `outbox_opcional[${index}]`))
    : [];
  return { parsed, meta, files, exclusions, unresolved, crossReferences, instructions, outbox, outboxOpcional };
}

function authoritativePath(record) {
  return record.origem_atual === "research" ? stripTicks(record.destino) : stripTicks(record.origem_legada);
}

function researchFrameworkSource(projectRoot, entity, requested) {
  if (!requested.startsWith("research/")) return null;
  // Outbox nunca usa a porta documental, mesmo quando o `.md` possui id. A vigencia dela
  // depende do estado da tarefa produtora e e decidida pela porta unica logo abaixo.
  if (/^research\/tarefas\/T-\d{3}\/outbox\//.test(requested)) return null;
  const file = resolveWithin(projectRoot, requested, "fonte normativa");
  if (!fs.existsSync(file)) return null;
  const metadata = parseMarkdownFile(file).metadata;
  if (!metadata?.id || String(metadata.id) !== String(entity)) return null;
  return { origin: "research", file };
}

// Artefato de uma outbox concluida tem identidade pelo caminho e imutabilidade pelo estado
// terminal da tarefa que o produziu. Exigir front matter em `.py`/`.csv` apagava justamente
// a parte regeneravel de uma entrega; aceitar tarefa viva congelaria material ainda mutavel.
function artefatoOutboxConcluida(projectRoot, requested) {
  const match = requested.match(/^research\/tarefas\/(T-\d{3})\/outbox\/(.+)$/);
  if (!match) return null;
  const file = resolveWithin(projectRoot, requested, "artefato de outbox");
  const taskPath = resolveWithin(projectRoot, `research/tarefas/${match[1]}/tarefa.md`, "tarefa produtora");
  if (!fs.existsSync(file) || !fs.existsSync(taskPath)) return null;
  const task = parseMarkdownFile(taskPath).metadata;
  if (task?.tarefa_id !== match[1] || !task?.estado_operacional) return null;
  const producerState = String(task.estado_operacional);
  return { origin: "research", file, producerState, mutable: !["concluida", "cancelada"].includes(producerState) };
}

// Entidade ausente de `propriedade.md` permanece LEGADA — e isso e resolucao, nao falha.
// `research/governanca/papeis/agente-cientifico.md` §0.1 sempre disse isso; o codigo e que
// tratava a ausencia como referencia irresoluvel e bloqueava a montagem inteira. Medido em
// T-032, decidido pelo dono em OP-025 a favor da norma.
//
// O conservadorismo antigo nao comprava nada: `propriedade.md` e ledger de MIGRACAO, nao lista
// de permissao. Ausencia significa que a entidade nunca comecou a migrar, logo `obsidian/` e
// autoritativo COM CERTEZA — nao ha o dual-write contra o qual o bloqueio protegeria. E a
// integridade do bundle nao vem daqui: vem do digest conferido em `resolveSources`.
//
// A guarda que a decisao acrescentou, e que nenhuma das duas opcoes originais tinha: ausencia
// so resolve para `obsidian/`. Caminho fora de la reivindica autoridade do lado `research/`
// sem registro algum, e ai a irresolucao esta certa.
// `legacy/` entrou em 2026-08-18: o commit 425706c renomeou obsidian/ -> legacy/ (3695
// arquivos, rename puro). Os dois prefixos valem — bundles congelados guardam copias sob o
// caminho antigo e registro historico datado nao se reescreve (AGENTS.md 2.4). OP-170.
// `fontes-legadas/` entrou em 2026-08-26 e guarda SO as 547 origens declaradas no manifesto,
// nao a arvore inteira: um manifesto que peca caminho legado nao declarado nao o encontra la,
// e a irresolucao esta certa. A raiz existe para que `legacy/` possa ser apagada sem que a
// regra de `propriedade.js` perca o objeto que ela confere.
function partesLegadas(relative) {
  const normalized = validRelative(relative, "caminho legado");
  const [root, ...tail] = normalized.split("/");
  return RAIZES_LEGADAS.includes(root) && tail.length ? { root, tail: tail.join("/") } : null;
}

function caminhosLegadosEquivalentes(left, right) {
  const a = partesLegadas(left), b = partesLegadas(right);
  return Boolean(a && b && a.tail === b.tail);
}

// Resolve um caminho histórico sem reescrevê-lo. O caminho pedido continua sendo o endereço
// congelado dentro do bundle; `actualPath` registra de onde os bytes vieram hoje. O sha256 da
// linha do manifesto continua sendo a âncora e rejeita qualquer raiz com conteúdo divergente.
function resolverAliasLegado(projectRoot, requested) {
  const parts = partesLegadas(requested);
  if (!parts) return null;
  for (const root of [parts.root, ...RAIZES_LEGADAS.filter((item) => item !== parts.root)]) {
    const actualPath = `${root}/${parts.tail}`;
    const file = resolveWithin(projectRoot, actualPath, "fonte legada");
    if (fs.existsSync(file)) return { file, actualPath };
  }
  return { file: resolveWithin(projectRoot, requested, "fonte legada"), actualPath: requested };
}

function caminhosLegadosCitados(text) {
  return String(text || "").match(/\b(?:legacy|obsidian|fontes-legadas)\/(?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_.-]+\.[A-Za-z0-9]+\b/g) || [];
}

// OP-534/OP-538/OP-542: `tarefa.md` nomeia fontes em prosa sob o rotulo `ENTRADAS POR
// CAMINHO:`, e ate aqui nada comparava essa lista com o que a montagem de fato congelou —
// tres tarefas (T-131, T-133, T-135) tiveram `prova-contexto.md` declarando `Exclusoes` e
// `Referencias nao resolvidas` VAZIAS enquanto omitiam entradas que a propria tarefa nomeou.
// A tabela de exclusoes so registra o que foi excluido POR DECISAO; o que nunca entrou por
// nao ter sido comparado ficava mudo. Extrai o paragrafo do rotulo ate a proxima linha em
// maiusculas terminada em ':' (o padrao que toda `tarefa.md` observada usa para os demais
// rotulos: 'O QUE NAO FAZER:', 'CRITERIO DE ACEITACAO:' etc.) ou o fim do texto.
function paragrafoEntradasPorCaminho(taskText) {
  const match = String(taskText || "").match(/ENTRADAS POR CAMINHO:([\s\S]*?)(?:\n[A-ZÀ-Ý][A-ZÀ-Ý ]{2,}:|$)/);
  return match ? match[1] : "";
}

// So o token entre crases QUE PARECE CAMINHO conta: a mesma frase costuma backtick-quotar
// nome de funcao para dizer "procure por isto dentro do arquivo" (`buildGraph`,
// `applyResearchOwnership`), e funcao nao e fonte a congelar. Caminho tem barra, ou e um
// documento raiz em maiusculas na convencao do projeto (`AGENTS.md`, `ROADMAP.md`).
function pareceCaminho(token) {
  return /\//.test(token) || /^[A-Z][A-Z0-9_]*\.[a-z0-9]+$/.test(token);
}

function entradasPorCaminhoDaTarefa(taskText) {
  const paragrafo = paragrafoEntradasPorCaminho(taskText);
  const tokens = [...paragrafo.matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
  return [...new Set(tokens.filter(pareceCaminho))];
}

// Casamento deliberadamente frouxo pra FORA (prefixo de diretorio, `*` como coringa simples),
// e estrito pra DENTRO: um caminho so conta como coberto se aparecer em Fontes incorporadas,
// Exclusoes ou Referencias nao resolvidas — nunca por adivinhar que "deve ter sido por algum
// motivo razoavel". O objetivo nao e decidir o que congelar; e parar de publicar completude
// que a montagem nao mediu (OP-542).
function entradaCoberta(entrada, sources) {
  const alvo = stripTicks(entrada);
  const diretorio = alvo.endsWith("/");
  const regexCoringa = alvo.includes("*")
    ? new RegExp(`^${alvo.split("*").map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*")}$`)
    : null;
  const bate = (candidato) => {
    const valor = stripTicks(candidato || "");
    if (!valor) return false;
    if (diretorio) return valor === alvo || valor.startsWith(alvo);
    if (regexCoringa) return regexCoringa.test(valor.split("/").pop()) || regexCoringa.test(valor);
    return valor === alvo || valor.endsWith(`/${alvo}`);
  };
  return (
    sources.resolved.some((item) => bate(item.path) || bate(item.actualPath)) ||
    sources.exclusions.some((item) => bate(item.caminho)) ||
    sources.unresolved.some((item) => bate(item.referencia))
  );
}

function entradasNaoCongeladas(taskText, sources) {
  return entradasPorCaminhoDaTarefa(taskText)
    .filter((entrada) => !entradaCoberta(entrada, sources))
    .map((caminho) => ({ caminho, motivo: "nomeado em ENTRADAS POR CAMINHO da tarefa.md; ausente de Fontes incorporadas, Exclusoes e Referencias nao resolvidas" }));
}

function equivalenciasLegadasDoBundle(projectRoot, contents, resolved) {
  const requested = new Set([
    ...resolved.filter((item) => item.actualPath !== item.path).map((item) => item.path),
    ...contents.flatMap(caminhosLegadosCitados),
  ]);
  const aliases = [];
  for (const historicalPath of requested) {
    const resolution = resolverAliasLegado(projectRoot, historicalPath);
    if (!resolution || resolution.actualPath === historicalPath || !fs.existsSync(resolution.file)) continue;
    aliases.push({ historicalPath, actualPath: resolution.actualPath, sha256: sha256(fs.readFileSync(resolution.file)) });
  }
  return aliases.sort((a, b) => a.historicalPath.localeCompare(b.historicalPath));
}

function entidadeLegada(projectRoot, requested) {
  const resolution = resolverAliasLegado(projectRoot, requested);
  if (!resolution || !fs.existsSync(resolution.file)) return null;
  // O rotulo nomeia o LADO (legado), nao o diretorio, e por isso continua `obsidian` para as
  // tres raizes. Trocar por `fontes-legadas` desligaria em silencio a guarda de deriva de
  // hash de `resolveSources`, que compara `origin === "obsidian"` contra `hash_legado`.
  return { origin: "obsidian", ...resolution };
}

function resolveSources(spec, projectRoot, ownership) {
  const records = ownershipByEntity(ownership); const resolved = []; const unresolved = [...spec.unresolved]; const exclusions = [...spec.exclusions];
  const seen = new Set(), hashMismatches = [];
  for (const item of spec.files) {
    const entity = item.entidade?.trim(), requested = validRelative(item.caminho, "arquivo de contexto");
    if (!entity || !/^[0-9a-f]{64}$/.test(item.sha256 || "") || seen.has(requested)) throw bundleError("INVALID_MANIFEST", `Linha de arquivo invalida: ${requested}`);
    seen.add(requested); const owner = records.get(entity);
    const framework = owner ? null : researchFrameworkSource(projectRoot, entity, requested);
    const outboxCandidate = owner || framework ? null : artefatoOutboxConcluida(projectRoot, requested);
    const declaredState = String(item.origem_estado || "").trim();
    if (outboxCandidate?.mutable && declaredState !== outboxCandidate.producerState) {
      unresolved.push({ referencia: entity, motivo: `outbox mutavel em ${outboxCandidate.producerState}; declare origem_estado=${outboxCandidate.producerState} na linha do arquivo para congelar conscientemente` });
      exclusions.push({ caminho: requested, motivo: declaredState ? `origem_estado diverge: declarado ${declaredState}, atual ${outboxCandidate.producerState}` : `origem_estado ausente; atual ${outboxCandidate.producerState}` });
      continue;
    }
    const outboxArtifact = outboxCandidate;
    const legada = owner || framework || outboxArtifact ? null : entidadeLegada(projectRoot, requested);
    if (!owner && !framework && !outboxArtifact && !legada) {
      // Ausencia do manifesto NAO e mais motivo de irresolucao — ver `entidadeLegada`. O que
      // sobra aqui e ausencia com caminho que reivindica o lado `research/` sem registro.
      unresolved.push({ referencia: entity, motivo: `entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/: ${requested}` });
      exclusions.push({ caminho: requested, motivo: "propriedade nao resolvida" });
      continue;
    }
    const origin = framework?.origin || outboxArtifact?.origin || legada?.origin || owner.origem_atual;
    const authoritative = framework || outboxArtifact || legada ? requested : authoritativePath(owner);
    if (!authoritative) { unresolved.push({ referencia: entity, motivo: `origem ${origin} sem caminho autoritativo` }); exclusions.push({ caminho: requested, motivo: "caminho autoritativo ausente" }); continue; }
    if (requested !== authoritative && !caminhosLegadosEquivalentes(requested, authoritative)) throw bundleError("OWNERSHIP_MISMATCH", `${entity}: solicitado ${requested}, mas ${origin} possui ${authoritative}.`);
    const alias = resolverAliasLegado(projectRoot, requested);
    const file = alias?.file || resolveWithin(projectRoot, requested, "fonte");
    const actualPath = alias?.actualPath || requested;
    if (!fs.existsSync(file)) { unresolved.push({ referencia: entity, motivo: `arquivo ausente: ${requested}` }); exclusions.push({ caminho: requested, motivo: "arquivo ausente" }); continue; }
    const source = textFile(file, requested);
    let divergiu = false;
    if (source.sha256 !== item.sha256) {
      hashMismatches.push({ caminho: requested, tipo: "manifesto", esperado: item.sha256, atual: source.sha256 });
      divergiu = true;
    }
    // O `hash_legado` da fase `legado` e um marco de quando o snapshot foi tomado, nao um
    // invariante vivo: a entidade ainda pertence ao repositorio antigo e muda por rotina.
    // A integridade do bundle ja esta garantida pela comparacao com `item.sha256` acima.
    if (origin === "obsidian" && owner?.hash_legado && owner.fase !== "legado" && owner.hash_legado !== source.sha256) {
      hashMismatches.push({ caminho: requested, tipo: "marco-legado", esperado: owner.hash_legado, atual: source.sha256 });
      divergiu = true;
    }
    if (divergiu) continue;
    const provenance = gitProvenance(projectRoot, actualPath);
    resolved.push({ entity, path: requested, actualPath, origin, purpose: item.finalidade || "contexto", producerState: outboxArtifact?.producerState || null, ultimoCommit: provenance.commit, dataUltimoCommit: provenance.data, ...source });
  }
  if (hashMismatches.length) {
    const error = bundleError("HASH_MISMATCH", [
      `${hashMismatches.length} divergencia(s) de hash nas fontes:`,
      ...hashMismatches.map((item) => `- ${item.caminho} [${item.tipo}] esperado=${item.esperado} atual=${item.atual}`),
      "Revise o conjunto e, se a deriva for legitima, rode montar-contexto.js refresh --manifest <manifesto> --project-root <raiz>; o comando preserva instrucoes, exclusoes e linhas manuais.",
    ].join("\n"));
    error.mismatches = hashMismatches;
    throw error;
  }
  return { resolved, unresolved, exclusions };
}

function escapeRegex(value) { return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

function refreshManifest(options) {
  const manifestPath = path.resolve(options.manifestPath || "");
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  if (!options.manifestPath || !fs.existsSync(manifestPath)) throw bundleError("INVALID_PATH", "Manifesto ausente para refresh.");
  const spec = parseAssemblyManifest(manifestPath);
  let content = fs.readFileSync(manifestPath, "utf8");
  const changes = [];
  for (const item of spec.files) {
    const requested = validRelative(item.caminho, "arquivo de contexto");
    const source = textFile(resolveWithin(projectRoot, requested, "fonte para refresh"), requested);
    if (source.sha256 === item.sha256) continue;
    const row = new RegExp(`^(\\|\\s*[^|]+\\|\\s*${escapeRegex(requested)}\\s*\\|\\s*)${item.sha256}(\\s*\\|.*\\|\\s*)$`, "m");
    if (!row.test(content)) throw bundleError("INVALID_MANIFEST", `Linha de ${requested} nao pode ser atualizada sem reformatar o manifesto.`);
    content = content.replace(row, `$1${source.sha256}$2`);
    changes.push({ caminho: requested, anterior: item.sha256, atual: source.sha256 });
  }
  if (changes.length) fs.writeFileSync(manifestPath, content, { encoding: "utf8", mode: 0o600 });
  return { manifest: manifestPath, changes };
}

function linkedPaths(text) {
  const links = [];
  for (const match of text.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g)) {
    const target = stripTicks(match[1]);
    // `legacy` entrou aqui em 2026-08-21: o rename de 425706c passou por `RAIZES_LEGADAS`
    // (linha acima) e NAO por este extrator, entao link para `legacy/...` dentro de uma fonte
    // nao era seguido e a referencia sumia do bundle em silencio. Os tres prefixos valem:
    // `obsidian/` continua porque documento congelado ainda o cita (`AGENTS.md` §2.4).
    if (/^(?:research|obsidian|legacy)\//.test(target)) links.push(path.extname(target) ? target : `${target}.md`);
  }
  return links;
}

// Dependencia relativa de codigo e parte do artefato executavel. Congelar `labs.js` sem
// `./historico`, `./metadata` e `./tarefas` preserva texto, nao uma ferramenta carregavel
// (OP-394). Apenas requires estaticos e relativos entram: builtins/pacotes continuam sendo
// ambiente, e require dinamico fica visivel como limitacao em vez de ser adivinhado.
function requireRelativos(projectRoot, sourcePath, text) {
  const project = path.resolve(projectRoot), base = path.dirname(path.resolve(project, sourcePath));
  const encontrados = [], resolver = (especificador, extensoes, indice) => {
    const raw = path.resolve(base, especificador);
    const candidatos = [raw, ...extensoes.map((ext) => `${raw}${ext}`), path.join(raw, indice)];
    const absoluto = candidatos.find((candidate) => fs.existsSync(candidate) && fs.lstatSync(candidate).isFile());
    if (!absoluto) return;
    const relativo = path.relative(project, absoluto).split(path.sep).join("/");
    if (!relativo || relativo.startsWith("../") || path.isAbsolute(relativo)) return;
    encontrados.push(relativo);
  };
  if (/\.[cm]?js$/i.test(sourcePath)) {
    for (const match of text.matchAll(/\brequire\s*\(\s*["'](\.[^"']*)["']\s*\)/g)) resolver(match[1], [".js", ".cjs", ".mjs"], "index.js");
    for (const match of text.matchAll(/\b(?:import|export)\s+(?:[\s\S]*?\s+from\s+)?["'](\.[^"']*)["']/g)) resolver(match[1], [".js", ".cjs", ".mjs"], "index.js");
  } else if (/\.py$/i.test(sourcePath)) {
    const moduloLocal = (nome) => {
      const pontos = nome.match(/^\.+/)?.[0].length || 0;
      const limpo = nome.slice(pontos).replace(/\./g, "/");
      const raiz = pontos ? path.resolve(base, ...Array(Math.max(0, pontos - 1)).fill("..")) : base;
      resolver(path.relative(base, path.join(raiz, limpo || "__init__")), [".py"], "__init__.py");
    };
    for (const match of text.matchAll(/^\s*from\s+([.A-Za-z_]\w*(?:\.\w+)*)\s+import\s+/gm)) moduloLocal(match[1]);
    for (const match of text.matchAll(/^\s*import\s+([A-Za-z_]\w*(?:\.\w+)*)/gm)) moduloLocal(match[1]);
  }
  return [...new Set(encontrados)];
}

function validarFechoDependencias(spec, sources, projectRoot) {
  const declaradas = new Set(spec.files.map((item) => validRelative(item.caminho, "arquivo de contexto")));
  const excluidas = new Set(spec.exclusions.map((item) => stripTicks(item.caminho)));
  const faltantes = [];
  for (const source of sources.resolved) {
    for (const dependency of requireRelativos(projectRoot, source.path, source.text)) {
      if (!declaradas.has(dependency) && !excluidas.has(dependency)) faltantes.push({ referencia: dependency, motivo: `dependencia estatica de ${source.path} ausente de Arquivos e Exclusoes` });
    }
  }
  if (faltantes.length) {
    const error = bundleError("CONTEXT_UNRESOLVED", `O manifesto omite ${faltantes.length} dependencia(s) estatica(s) de codigo.`);
    error.unresolved = faltantes;
    throw error;
  }
}

// A allowlist da outbox significava DUAS coisas ao mesmo tempo: o que o executor pode
// escrever (`validateOutboxWrite`) e o que tem de existir para entregar
// (`validateDeliveryReady`, em `tarefas.js`). Para `resultado.md` as duas coincidem; para
// `propostas.md` nao — o papel `agente-cientifico` manda propor ali, mas quem nao tem o
// que propor nao pode ser barrado na entrega.
//
// Sem a distincao o executor tinha de escolher entre a allowlist e o papel. Em T-033 ele
// escolheu a allowlist e registrou as tres propostas DENTRO do resultado: `propor.js`
// ficou vazio, a porta PROPOSTAS_PENDENTES nunca disparou, e as propostas viraram texto
// que ninguem era obrigado a decidir. Zero das 41 outboxes do repositorio tem
// `propostas.md`, que e o canal desenhado para forcar essa decisao.
// AGENTS.md secao 2.10, entregue em TODO bundle. Ela nao mora nos sete documentos de papel
// por dois motivos medidos em 2026-08-15:
//
// 1. `DESPERTAR.md` secao 3 manda o agente do fluxo NAO ler `AGENTS.md` — o papel e
//    autossuficiente por construcao, entao regra que more so la nao alcanca quem executa;
// 2. copiar o texto nos sete papeis criaria sete copias que divergem na primeira edicao,
//    que e a mesma classe que custou `historico.js` x `validar.js` e `lerAllowlist`.
//
// Fica em `mountContext` e nao em `planContext` porque manifesto escrito A MAO tambem vira
// bundle: ali a secao `## Instrucoes` e copiada verbatim, e a regra nao entraria. Este e o
// unico ponto por onde `instrucoes.md` e escrita.
const REGRA_AFIRMACAO = "Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.";
const REGRA_CRITERIO_MORTE = "Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.";
const REGRA_TRANSFERENCIA = "Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.";

const MARCA_OPCIONAL = " (opcional)";

// Saidas que o PAPEL autoriza alem do resultado, lidas do proprio documento do papel e
// nao de uma tabela aqui. O papel e a unica norma do agente; uma lista paralela no codigo
// divergiria dele na primeira edicao — que e exatamente o defeito que `validateNormVsCode`
// existe para pegar em outras cinco enumeracoes.
function saidasDoPapel(projectRoot, rolePath) {
  const abs = path.join(projectRoot, rolePath);
  if (!fs.existsSync(abs)) return [];
  const achadas = new Set();
  for (const m of fs.readFileSync(abs, "utf8").matchAll(/`outbox\/([^`\r\n]+)`/g)) {
    try { achadas.add(validOutboxPolicy(m[1], "saida declarada pelo papel")); } catch { /* mencao em prosa, nao politica */ }
  }
  achadas.delete("resultado.md");
  return [...achadas].sort();
}

// Ferramenta nomeada pelo proprio papel faz parte do mundo necessario para cumpri-lo. A
// lista nasce do documento normativo, nao de uma tabela paralela por papel; o fechamento de
// `require()` abaixo traz as dependencias. OP-213 mediu o diretor obrigado a produzir
// propostas sem receber `propor.js`, que define o formato autorizado.
function ferramentasDoPapel(projectRoot, rolePath) {
  const abs = path.join(projectRoot, rolePath);
  if (!fs.existsSync(abs)) return [];
  return [...new Set([...fs.readFileSync(abs, "utf8").matchAll(/`(research\/ferramentas\/[a-z0-9-]+\.js)`/g)].map((m) => m[1]))].sort();
}

// `preparar-linhagem.js` grava, por documento preparado em `linhagens/<pfx>/<ID>.md`, um
// SEGUNDO arquivo — o `.log.md` que `historico-de-arquivo.md` exige — por `fs` direto,
// sem consultar `validateOutboxWrite`. A allowlist enumerava so o primeiro; `validate-outbox`
// negava o segundo, e nada barrava a escrita real porque ela nunca passa por esta funcao
// (OP-070, medido em T-035: `validate-outbox` aceitava `GEA-01-...md` e negava
// `GEA-01-....log.md` do mesmo documento). Derivado aqui, e nao exigido de quem monta: e
// efeito colateral automatico da ferramenta, nao escolha humana — por isso opcional
// (`outbox_opcional`), e nao obrigatoria, exatamente como `outbox_opcional` foi desenhada em
// OP-036 para o que "pode existir" sem barrar a entrega de quem nao o produziu.
function companheirosDeLog(outbox) {
  return outbox
    .filter((item) => /^linhagens\/[^/]+\/[^/]+\.md$/.test(item))
    .map((item) => `${item.slice(0, -3)}.log.md`);
}

// Parser unico da allowlist gravada em `outbox/MANIFESTO.md`. Exportado porque `tarefas.js`
// le a mesma lista com a pergunta oposta — nao "pode escrever?" e sim "tem de existir?" —,
// e dois parsers da mesma linha divergem.
function lerAllowlist(body) {
  return body.split(/\r?\n/).map((line) => line.match(/^- (.+)$/)?.[1]).filter(Boolean)
    .map((item) => (item.endsWith(MARCA_OPCIONAL)
      ? { nome: item.slice(0, -MARCA_OPCIONAL.length).trim(), obrigatoria: false }
      : { nome: item.trim(), obrigatoria: true }));
}

const marcar = (obrigatorias, opcionais) => [
  ...obrigatorias.map((n) => `- ${n}`),
  ...opcionais.map((n) => `- ${n}${MARCA_OPCIONAL}`),
].join("\n");

function renderAssemblyManifest({ taskId, role, taskHash, taskContractHash, outbox, outboxOpcional = [], files, exclusions, unresolved, instructions, cruzamento = [] }) {
  return [
    "---",
    `id: montagem:${taskId}:${crypto.randomUUID()}`,
    "tipo_documento: operacao.manifesto_contexto",
    "estado_documental: em_revisao",
    // Datas passaram a ser obrigatorias no schema depois que este gerador foi escrito, e
    // ele seguiu emitindo manifesto sem elas — o validador so pegou quando um bundle real
    // foi montado. Artefato gerado tambem obedece ao schema.
    `criado_em: ${dataLocal()}`,
    `atualizado_em: ${dataLocal()}`,
    "autoria: Guilherme Farias Lima",
    `gerado_por: ${role}`,
    `tarefa_id: ${taskId}`,
    `papel: ${role}`,
    `tarefa_sha256: ${taskHash}`,
    `tarefa_contrato_sha256: ${taskContractHash}`,
    `outbox: [${outbox.join(", ")}]`,
    // Chave separada, e nao um sufixo dentro de `outbox`: cada item de `outbox` passa por
    // `validRelative`, que recusa espaco e parenteses. A marca vive so no MANIFESTO.md.
    `outbox_opcional: [${outboxOpcional.join(", ")}]`,
    "---", "", `# Plano automático de contexto — ${taskId}`, "",
    "## Instrucoes", "", instructions, "",
    "## Arquivos", "", tableMd(["entidade", "caminho", "sha256", "finalidade", "origem_estado"], files), "",
    "## Exclusoes", "", tableMd(["caminho", "motivo"], exclusions), "",
    "## Referencias nao resolvidas", "", tableMd(["referencia", "motivo"], unresolved), "",
    // Listado, NAO incluido: quem monta decide o que entra. Incluir automaticamente custaria
    // um terco do teto de bundle; listar custa bytes desprezveis. Omitir custou OP-027.
    ...(cruzamento.length ? [
      "## Registro que ja mediu estas entidades", "",
      "> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao",
      "> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).",
      "",
      tableMd(["caminho", "entidades", "via", "titulo"], cruzamento), "",
    ] : []),
  ].join("\n");
}


// Cruzamento do registro consigo mesmo. Quando a tarefa nomeia uma entidade, quem monta precisa
// saber que documentos JA a mediram — senao o executor remede pior, e foi o que aconteceu em
// T-032: o bundle omitiu `research/entregas/T-009-c-020.md`, cujo titulo e "o artefato de C-020
// existe, e o claim nao o cita", e o executor concluiu que o artefato nao existia (OP-027).
//
// FORMA HIBRIDA, e ela vem de duas medicoes que se corrigem:
//
//   por campo `alvo_entidade`   preciso, mas existe em 6 documentos no repositorio inteiro —
//                               e T-009-c-020.md NAO tem o campo. A regra que OP-027 propos
//                               teria perdido exatamente a entrega cuja omissao custou a rodada;
//   por co-mencao livre         pega tudo, e custa caro: 139 KB so para C-020, ~300-400 KB para
//                               as tres entidades de T-032, contra teto de bundle de 1 MB que ja
//                               matou T-001 (OP-016, 1.051.945 B).
//
// O hibrido cobra o preco do primeiro e alcanca o que importa do segundo: campo `alvo_entidade`
// MAIS mencao no titulo H1 de avaliacao ou entrega. Titulo e onde o documento diz de que trata;
// mencao no corpo e ruido.
//
// E o resultado vai para o MANIFESTO como referencia, nunca para dentro do bundle: listar custa
// bytes desprezveis, incluir custaria um terco do teto.
const TIPOS_CRUZAVEIS = /^(avaliacao|investigacao)\./;

function cruzarRegistro(projectRoot, entidades) {
  if (!entidades || !entidades.length) return [];
  const alvos = new Set(entidades.map((e) => String(e).trim()).filter(Boolean));
  const achados = [];
  const raizes = ["research/revisoes", "research/entregas", "research/evidencias/externas", "research/oportunidades"];

  for (const raiz of raizes) {
    const dir = path.join(projectRoot, raiz);
    if (!fs.existsSync(dir)) continue;
    for (const nome of fs.readdirSync(dir)) {
      if (!nome.endsWith(".md") || nome.endsWith(".log.md")) continue;
      const arquivo = path.join(dir, nome);
      let parsed;
      try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
      const meta = parsed.metadata || {};
      const rel = `${raiz}/${nome}`;

      // (a) campo declarado — preciso e barato.
      const porCampo = [...alvos].filter((e) => String(meta.alvo_entidade || "").includes(e));

      // (b) titulo H1 — pega quem nunca teve o campo. O titulo e onde o documento declara de
      // que trata; buscar no corpo inteiro devolveria a projecao, a fila e a retrospectiva.
      const h1 = (parsed.body.match(/^# (.+)$/m) || [])[1] || "";
      const porTitulo = [...alvos].filter((e) => new RegExp(`\\b${e}\\b`).test(h1));

      // (c) nome do arquivo. Medido: `T-011-c-097.md` — uma das seis omissoes que a OP-027
      // nomeia — nao tem o campo E o H1 nao cita a entidade (*"a barreira espectral e
      // resultado proprio"*). Os dois primeiros sinais a perdiam, e ela e entrega de parecer
      // sobre C-097. Quem batiza `T-011-c-097.md` esta declarando o alvo no nome, e o nome
      // e tao deliberado quanto o campo — so nao e legivel por schema.
      const base = nome.slice(0, -3).toLowerCase();
      const porNome = [...alvos].filter((e) => new RegExp(`(^|[^a-z0-9])${e.toLowerCase()}([^a-z0-9]|$)`).test(base));

      const casadas = [...new Set([...porCampo, ...porTitulo, ...porNome])];
      if (!casadas.length) continue;
      if (!TIPOS_CRUZAVEIS.test(String(meta.tipo_documento || "")) && !porCampo.length) continue;
      achados.push({
        caminho: rel,
        entidades: casadas.join(", "),
        via: porCampo.length ? "alvo_entidade" : (porTitulo.length ? "titulo" : "nome do arquivo"),
        titulo: h1.slice(0, 90),
      });
    }
  }
  return achados.sort((a, b) => a.caminho.localeCompare(b.caminho));
}

// OP-483: a entidade pedida pelo chamador nao e todo o escopo que o plano acaba
// congelando. Wikilinks e dependencias podem trazer artefatos de tarefas terminais depois
// que a fila comeca a andar. O caminho da outbox carrega a identidade da produtora mesmo
// quando o artefato nao tem front matter; inclui-la no cruzamento faz o parecer sobrevivente
// aparecer como AVISO na prova, preservando a decisao de OP-196 de nao promove-lo a fonte.
function entidadesDoCruzamento(entidades, files) {
  const escopo = new Set((entidades || []).map((item) => String(item).trim()).filter(Boolean));
  for (const item of files || []) {
    const match = String(item.caminho || item.path || "").match(/^research\/tarefas\/(T-\d{3})\/outbox\//);
    if (match) escopo.add(match[1]);
  }
  return [...escopo];
}

// O plano sabia quanto ia gastar e nao dizia. `mountContext` so descobre o estouro DEPOIS,
// com `CONTEXT_TOO_LARGE`, quando o manifesto ja esta no disco e quem monta ja escolheu as
// fontes — e quando nao estoura, ninguem ve o quanto faltou. Medido em `T-116`: o bundle
// fechou com 999.249 de 1.000.000 B, **751 B de folga**, e nada na saida de `plan` dizia isso.
//
// A repartição sai por `finalidade`, e o rateio NAO e opinativo: as quatro linhas de
// `sobrecusto_fixo` sao exatamente as quatro parcelas que `mountContext` soma fora de
// `sources` (`task` + papel congelado + manifesto + instrucoes), e `por_finalidade` cobre o
// resto. Soma das duas == `total_bytes`, e a igualdade e o que torna o numero auditavel.
//
// `nao_escolhido_bytes` e a resposta da pergunta que originou isto: o que o executor recebeu
// sem ter pedido. A definicao e por SUBTRACAO — tudo menos `fonte cientifica autoritativa` e
// menos a propria `tarefa` — e nao por lista de finalidades normativas, porque a lista
// vazaria. Medido no plano de `T-116`: `perfil normativo e papel` da 66.629 B, mas os
// Wikilinks transitivos da norma arrastam outros 296.114 B, dos quais 199.411 B saem de um
// unico `agente-cientifico.md`. Somar so a finalidade normativa mais o sobrecusto fixo
// reportaria 9,5% do teto quando a medida por subtracao da 39,1% do MESMO teto — a mesma
// cegueira que este campo existe para acabar. (Sao 89,9% do bundle, outro denominador.)
//
// A repartição fica em `por_finalidade` de qualquer jeito, entao quem discordar do corte
// refaz a conta com os numeros na mao — o que nao pode acontecer e o agregado nao existir.
function orcamentoDoPlano({ limite, taskBytes, rolePath, rendered, instructions, files, bytesPorCaminho }) {
  const porFinalidade = {};
  for (const file of files) porFinalidade[file.finalidade] = (porFinalidade[file.finalidade] || 0) + (bytesPorCaminho.get(file.caminho) || 0);
  const sobrecusto = {
    tarefa: taskBytes,
    papel_congelado: bytesPorCaminho.get(rolePath) || 0,
    manifesto_de_montagem: Buffer.byteLength(rendered),
    instrucoes: Buffer.byteLength(instructions),
  };
  const fontes = Object.values(porFinalidade).reduce((sum, value) => sum + value, 0);
  const fixo = Object.values(sobrecusto).reduce((sum, value) => sum + value, 0);
  const total = fontes + fixo;
  const naoEscolhido = total - (porFinalidade["fonte cientifica autoritativa"] || 0) - taskBytes;
  const pct = (valor) => Number(((100 * valor) / limite).toFixed(1));
  return {
    limite_bytes: limite,
    total_bytes: total,
    folga_bytes: limite - total,
    usado_pct: pct(total),
    nao_escolhido_bytes: naoEscolhido,
    nao_escolhido_pct: pct(naoEscolhido),
    por_finalidade: porFinalidade,
    sobrecusto_fixo: sobrecusto,
  };
}

function planContext(options) {
  const taskDir = path.resolve(options.taskDir || "");
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const ownershipPath = path.resolve(options.ownershipPath || path.join(projectRoot, "research", "migracao", "propriedade.md"));
  const output = path.resolve(options.output || path.join(taskDir, "manifesto-montagem.md"));
  if (!options.taskDir || output !== path.join(taskDir, "manifesto-montagem.md")) throw bundleError("INVALID_PATH", "O plano deve ser <tarefa>/manifesto-montagem.md.");
  const taskPath = path.join(taskDir, "tarefa.md"), task = textFile(taskPath, "tarefa.md"), taskParsed = parseMarkdownFile(taskPath);
  const taskId = String(taskParsed.metadata?.tarefa_id || ""), role = String(options.role || taskParsed.metadata?.papel || "");
  if (!taskId || !role) throw bundleError("INVALID_TASK", "tarefa_id e papel sao obrigatorios.");
  const ownership = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot), records = ownershipByEntity(ownership);
  const byPath = new Map(ownership.records.map((record) => [authoritativePath(record), record]));
  const requestedEntities = [...new Set([...(options.includeCore === false ? [] : CORE_ENTITIES), ...(options.entities || [])])];
  const queue = [];
  const unresolved = [], exclusions = [], files = [], seen = new Set();
  // Paralelo a `files` porque a tabela do manifesto nao carrega bytes e `parseAssemblyManifest`
  // le colunas por posicao: acrescentar uma quebraria o round-trip. O tamanho ja foi lido em
  // `textFile`; guardar aqui custa um Map e evita reler o disco para fechar o orcamento.
  const bytesPorCaminho = new Map();
  for (const entity of requestedEntities) {
    const record = records.get(entity);
    // Ausencia do manifesto e RESOLUCAO, nao falha: a entidade permanece legada, e para claim
    // legado o portador autoritativo — o `brain/REGISTRY.md` da raiz legada — ja entra no bundle como
    // entidade-nucleo. Pedir `--entities C-020` nao acrescenta arquivo nenhum; o enunciado ja
    // esta congelado ali. Antes disto, a ausencia bloqueava a montagem inteira e nenhuma tarefa
    // que tocasse claim fora do manifesto podia ser montada — medido em T-032, decidido em
    // OP-025 a favor do §0.1 do papel `agente-cientifico`.
    //
    // Fica registrado em `exclusions`, e nao em silencio: o executor precisa saber que aquela
    // entidade veio pelo nucleo e nao por arquivo proprio, senao le a ausencia de linha na
    // tabela de arquivos como esquecimento da montagem.
    if (!record) {
      if (options.includeCore === false) {
        unresolved.push({ referencia: entity, motivo: "entidade ausente do manifesto e nucleo legado excluido da montagem" });
        continue;
      }
      exclusions.push({ caminho: entity, motivo: "entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo)" });
      continue;
    }
    const sourcePath = authoritativePath(record);
    if (!sourcePath) { unresolved.push({ referencia: entity, motivo: "entidade sem caminho autoritativo" }); continue; }
    queue.push({ entity, path: sourcePath, purpose: "fonte cientifica autoritativa" });
  }
  const liveRole = resolverPapel(role);
  const rolePath = `research/governanca/papeis/${liveRole}.md`;
  for (const sourcePath of [...NORMATIVE_PATHS, rolePath, ...ferramentasDoPapel(projectRoot, rolePath)]) {
    const absolute = resolveWithin(projectRoot, sourcePath, "norma");
    if (!fs.existsSync(absolute)) { exclusions.push({ caminho: sourcePath, motivo: "norma ou papel ausente" }); continue; }
    const metadata = parseMarkdownFile(absolute).metadata;
    if (!metadata?.id) { exclusions.push({ caminho: sourcePath, motivo: "norma sem ID" }); continue; }
    queue.push({ entity: String(metadata.id), path: sourcePath, purpose: "perfil normativo e papel" });
  }
  while (queue.length) {
    const item = queue.shift();
    if (seen.has(item.path)) continue;
    seen.add(item.path);
    const absolute = resolveWithin(projectRoot, item.path, "fonte de contexto");
    if (!fs.existsSync(absolute)) { exclusions.push({ caminho: item.path, motivo: "arquivo ausente" }); continue; }
    const source = textFile(absolute, item.path);
    files.push({ entidade: item.entity, caminho: item.path, sha256: source.sha256, finalidade: item.purpose, origem_estado: item.originState || "" });
    bytesPorCaminho.set(item.path, source.bytes);
    for (const dependency of requireRelativos(projectRoot, item.path, source.text)) {
      if (seen.has(dependency)) continue;
      const dependencyAbsolute = resolveWithin(projectRoot, dependency, "dependencia de codigo");
      const metadata = parseMarkdownFile(dependencyAbsolute).metadata;
      const artifact = artefatoOutboxConcluida(projectRoot, dependency);
      if (!metadata?.id && !partesLegadas(dependency) && !artifact) {
        unresolved.push({ referencia: dependency, motivo: `require relativo de ${item.path} sem research-meta` });
        continue;
      }
      queue.push({ entity: String(metadata?.id || `artefato:${dependency}`), path: dependency, purpose: `dependencia estatica de ${item.path}`, originState: artifact?.mutable ? artifact.producerState : "" });
    }
    for (const linked of linkedPaths(source.text)) {
      if (seen.has(linked)) continue;
      const linkedAbsolute = resolveWithin(projectRoot, linked, "Wikilink");
      if (!fs.existsSync(linkedAbsolute)) { unresolved.push({ referencia: linked, motivo: "Wikilink sem arquivo" }); continue; }
      const record = byPath.get(linked);
      const artifact = artefatoOutboxConcluida(projectRoot, linked);
      if (artifact) {
        const metadata = parseMarkdownFile(linkedAbsolute).metadata;
        queue.push({ entity: String(metadata?.id || `artefato:${linked}`), path: linked, purpose: `Wikilink de ${item.path}`, originState: artifact.mutable ? artifact.producerState : "" });
      } else if (record) queue.push({ entity: record.entidade, path: linked, purpose: `Wikilink de ${item.path}` });
      else {
        const metadata = linked.startsWith("research/") ? parseMarkdownFile(linkedAbsolute).metadata : null;
        if (metadata?.id) queue.push({ entity: String(metadata.id), path: linked, purpose: `Wikilink normativo de ${item.path}` });
        else unresolved.push({ referencia: linked, motivo: "Wikilink sem propriedade registrada" });
      }
    }
  }
  // So agora `files` contem tambem artefatos descobertos por Wikilink/require. Cruzar antes
  // deste ponto era exatamente a janela em que um resultado terminal entrava sem o parecer
  // aberto contra a tarefa produtora sequer ser nomeado ao executor (OP-483).
  const cruzamento = cruzarRegistro(projectRoot, entidadesDoCruzamento(options.entities || [], files));
  const taskInstructions = section(taskParsed.body, "Instrucoes") || section(taskParsed.body, "Instruções");
  const instructions = [taskInstructions, "Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria."].filter(Boolean).join("\n\n");
  const outbox = (options.outbox || ["resultado.md"]).map((item, index) => validRelative(item, `outbox[${index}]`));
  const outboxOpcional = [...new Set([...saidasDoPapel(projectRoot, rolePath), ...companheirosDeLog(outbox)])]
    .filter((nome) => !outbox.includes(nome));
  if (unresolved.length && options.allowUnresolved !== true) {
    const error = bundleError("CONTEXT_UNRESOLVED", `O contexto automatico possui ${unresolved.length} referencia(s) nao resolvida(s).`);
    error.unresolved = unresolved;
    throw error;
  }
  const rendered = renderAssemblyManifest({ taskId, role, taskHash: task.sha256, taskContractHash: taskContractDigest(task.content), outbox, outboxOpcional, files, exclusions, unresolved, instructions, cruzamento });
  fs.writeFileSync(output, rendered, { encoding: "utf8", flag: options.overwrite ? "w" : "wx", mode: 0o600 });
  return { output, taskId, role, files: files.length, orcamento: orcamentoDoPlano({ limite: Number(options.maxBytes ?? DEFAULT_MAX_BYTES), taskBytes: task.bytes, rolePath, rendered, instructions, files, bytesPorCaminho }), exclusions, unresolvedReferences: unresolved };
}

function tableMd(headers, rows) {
  const escape = (value) => String(value ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
  return [`| ${headers.join(" | ")} |`, `|${headers.map(() => "---").join("|")}|`, ...rows.map((row) => `| ${headers.map((header) => escape(row[header])).join(" | ")} |`)].join("\n");
}

function mountContext(options) {
  const taskDir = path.resolve(options.taskDir || ""), projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const manifestPath = path.resolve(options.manifestPath || ""), ownershipPath = path.resolve(options.ownershipPath || path.join(projectRoot, "research", "migracao", "propriedade.md"));
  const output = path.resolve(options.output || path.join(taskDir, "bundle")); const maxBytes = Number(options.maxBytes ?? DEFAULT_MAX_BYTES);
  if (!options.taskDir || !options.manifestPath || !Number.isInteger(maxBytes) || maxBytes <= 0) throw bundleError("INVALID_ARGUMENT", "taskDir, manifestPath e maxBytes valido sao obrigatorios.");
  if (output !== path.join(taskDir, "bundle")) throw bundleError("INVALID_PATH", "Bundle deve ser publicado em <tarefa>/bundle.");
  const task = textFile(path.join(taskDir, "tarefa.md"), "tarefa.md"), taskMeta = parseMarkdownFile(path.join(taskDir, "tarefa.md")).metadata;
  const spec = parseAssemblyManifest(manifestPath);
  if (taskMeta.tarefa_id !== spec.meta.tarefa_id || taskMeta.papel !== spec.meta.papel) throw bundleError("HASH_MISMATCH", "Tarefa/papel divergem do manifesto.");
  const liveContractHash = taskContractDigest(task.content);
  if (spec.meta.tarefa_contrato_sha256) {
    if (spec.meta.tarefa_contrato_sha256 !== liveContractHash) throw bundleError("HASH_MISMATCH", "Contrato da tarefa diverge do manifesto.");
  } else if (task.sha256 !== spec.meta.tarefa_sha256) {
    // Manifestos anteriores ao pin de contrato guardam apenas o hash da fotografia. Se a
    // máquina mudou estado_operacional/atualizado_em depois do plano, a fotografia congelada
    // no bundle prova qual arquivo gerou aquele hash e permite comparar o contrato, sem
    // afrouxar objetivo, instruções, papel ou critério de morte (OP-486, portão 1).
    const snapshotPath = path.join(taskDir, "bundle", "tarefa.md");
    if (!fs.existsSync(snapshotPath)) throw bundleError("HASH_MISMATCH", "Tarefa/hash divergem do manifesto e a fotografia antiga do bundle nao existe.");
    const snapshot = textFile(snapshotPath, "fotografia da tarefa no bundle");
    if (snapshot.sha256 !== spec.meta.tarefa_sha256 || taskContractDigest(snapshot.content) !== liveContractHash) {
      throw bundleError("HASH_MISMATCH", "Tarefa/hash divergem do manifesto e o contrato da fotografia antiga nao coincide com a tarefa viva.");
    }
  }
  const ownership = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot);
  const sources = resolveSources(spec, projectRoot, ownership);
  validarFechoDependencias(spec, sources, projectRoot);
  const manifestSource = textFile(manifestPath, "manifesto de montagem"), ownershipSource = textFile(ownershipPath, "manifesto de propriedade");
  const liveRole = resolverPapel(spec.meta.papel), rolePath = `research/governanca/papeis/${liveRole}.md`;
  const roleSource = textFile(resolveWithin(projectRoot, rolePath, "papel integral"), rolePath);
  // `ownershipSource` sai da soma de `totalBytes` porque ele e lido para VALIDAR, nao para
  // entregar: nenhuma linha copia `ownershipSource` para o bundle — so `sources.resolved` vai
  // para `arquivos/`. O que ele produz e o `sha256` do hash-pin em `prova-contexto.md`.
  //
  // ATENCAO, e a justificativa original errava exatamente aqui: isso NAO quer dizer que
  // `propriedade.md` fique fora do bundle. Ele pode ser — e frequentemente e — FONTE
  // SELECIONADA pelo plano, e ai entra por `sources` como qualquer outra. Medido no bundle real
  // de T-042 em 2026-08-16: `research.migracao.propriedade.v1` esta na tabela de Arquivos do
  // manifesto de montagem, o arquivo esta em `bundle/arquivos/research/migracao/propriedade.md`,
  // e ocupa 181.935 dos 387.742 bytes de `arquivos/` — 47% de tudo que o bundle entrega.
  //
  // Logo o que foi removido era CONTAGEM DUPLA, e nao contagem legitima: quando `propriedade.md`
  // e fonte, ele somava uma vez por `sources` e outra por `ownershipSource`. Quando NAO e fonte,
  // ele de fato nao e entregue, e nao contar tambem esta certo. Os dois casos fecham — mas pelo
  // motivo da contagem dupla, nao pelo motivo declarado antes.
  //
  // A distincao importa para quem ler isto depois: acreditar que `propriedade.md` nunca chega ao
  // bundle levaria a concluir que o executor nunca o ve, e ele ve.
  //
  // Medido em 2026-08-15 (OP-095): `propriedade.md` estava em 181.935 B (18,2% do teto de
  // 1.000.000 B) — acima dos 168.024 B que a propria OP-095 tinha medido horas antes, prova de
  // que o arquivo cresce por rotina e nao pelo lote de nenhuma tarefa especifica.
  const totalBytes = task.bytes + roleSource.bytes + manifestSource.bytes + Buffer.byteLength(spec.instructions) + sources.resolved.reduce((sum, item) => sum + item.bytes, 0);
  if (totalBytes > maxBytes) throw bundleError("CONTEXT_TOO_LARGE", `Contexto exige ${totalBytes} bytes, acima de ${maxBytes}; nenhum conteudo foi truncado.`);
  const bundleId = `bundle:${crypto.randomUUID()}`, assembledAt = new Date().toISOString();
  const contextBody = sources.resolved.map((item) => `## ${item.path}\n\n${item.text.trimEnd()}`).join("\n\n");
  const contextMd = mdFront({ id: `${bundleId}:contexto`, tipo_documento: "operacao.manifesto_contexto", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId }, `Contexto — ${taskMeta.tarefa_id}`, contextBody || "Nenhuma fonte resolvida foi incorporada.");
  const aliasesLegados = equivalenciasLegadasDoBundle(
    projectRoot,
    [task.text, roleSource.text, manifestSource.text, spec.instructions, ...sources.resolved.map((item) => item.text)],
    sources.resolved,
  );
  const equivalenciasLegadas = aliasesLegados.length
    ? ["## Equivalencias de caminhos legados", "", ...aliasesLegados.map((item) => `- \`${item.historicalPath}\` -> \`${item.actualPath}\` (sha256 \`${item.sha256}\`)`)].join("\n")
    : "";
  // OP-534/OP-538/OP-542: comparacao MECANICA entre `ENTRADAS POR CAMINHO` de `tarefa.md` e o
  // que a montagem de fato congelou. Nao bloqueia — decidir o que congelar continua sendo do
  // plano, nao desta comparacao — so torna nao-silenciosa a omissao que a tabela de Exclusoes
  // (que so registra exclusao POR DECISAO) deixava passar como "nada de fora".
  const naoCongeladas = entradasNaoCongeladas(task.text, sources);
  const proofBody = [
    // `ultimo_commit`/`data_ultimo_commit` (OP-153): proveniencia do FONTE congelado, nao do
    // documento base que o cita. Congelar o fonte atual so estabelece "o arquivo hoje faz X";
    // se a data aqui for POSTERIOR a data do documento base do claim, isso e sinal de alarme —
    // o numero publicado pode ter saido de uma versao anterior do arquivo, nao desta. A
    // comparacao com a data do documento base fica para quem le a prova (o montador nao
    // adivinha qual entidade e "documento base"); vazio quando o arquivo nao esta rastreado
    // pelo git (best-effort, `gitProvenance` nunca lanca).
    "## Fontes incorporadas", "", tableMd(["entidade", "path", "resolved_path", "origin", "origin_state", "manifest_sha256", "encoding", "raw_sha256", "raw_bytes", "frozen_sha256", "frozen_bytes", "ultimo_commit", "data_ultimo_commit"], sources.resolved.map((item) => ({ entidade: item.entity, path: item.path, resolved_path: item.actualPath, origin: item.origin, origin_state: item.producerState || "", manifest_sha256: item.sha256, encoding: item.encoding, raw_sha256: item.rawSha256, raw_bytes: item.rawBytes, frozen_sha256: item.frozenSha256, frozen_bytes: item.bytes, ultimo_commit: item.ultimoCommit || "", data_ultimo_commit: item.dataUltimoCommit || "" }))), "",
    "## Contabilidade do teto", "", tableMd(["componente", "bytes"], [
      { componente: "tarefa.md", bytes: task.bytes },
      { componente: "papel congelado", bytes: roleSource.bytes },
      { componente: "manifesto de montagem", bytes: manifestSource.bytes },
      { componente: "instrucoes", bytes: Buffer.byteLength(spec.instructions) },
      { componente: "fontes congeladas", bytes: sources.resolved.reduce((sum, item) => sum + item.bytes, 0) },
      { componente: "totalBytes comparado ao teto", bytes: totalBytes },
    ]), "",
    "## Exclusoes", "", tableMd(["caminho", "motivo"], sources.exclusions), "",
    "## Referencias nao resolvidas", "", tableMd(["referencia", "motivo"], sources.unresolved), "",
    ...(naoCongeladas.length ? [
      "## Entradas nomeadas na tarefa e nao congeladas", "",
      "> Comparacao mecanica contra `ENTRADAS POR CAMINHO` de `tarefa.md` (OP-534/OP-538/OP-542): presenca aqui nao e falha da montagem, e ausencia de decisao registrada — quem ler a prova de contexto decide se a omissao muda a conclusao.", "",
      tableMd(["caminho", "motivo"], naoCongeladas), "",
    ] : []),
    ...(spec.crossReferences.length ? [
      "## Registro que ja mediu estas entidades", "",
      "> Aviso de precedentes localizados pelo cruzamento do registro; presença aqui não é apoio nem veredito.", "",
      tableMd(["caminho", "entidades", "via", "titulo"], spec.crossReferences), "",
    ] : []),
    `Total comparado ao teto (\`totalBytes\`): ${totalBytes}. Limite: ${maxBytes}.`,
  ].join("\n");
  const proofMd = mdFront({ id: `${bundleId}:prova-contexto`, tipo_documento: "avaliacao.auditoria", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId, tarefa_sha256: task.sha256, tarefa_contrato_sha256: taskContractDigest(task.content), manifesto_propriedade_sha256: ownershipSource.sha256, contexto_sha256: sha256(contextMd) }, "Prova de contexto", proofBody);
  const roleMd = mdFront({ id: `${bundleId}:papel`, tipo_documento: "governanca.papel", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId, papel: spec.meta.papel, fonte_papel: rolePath, fonte_papel_sha256: roleSource.sha256 }, "Papel", `Papel autorizado: **${spec.meta.papel}**.\n\nFonte congelada integralmente de \`${rolePath}\`:\n\n${roleSource.text.trimEnd()}`);
  const instructionsMd = mdFront({ id: `${bundleId}:instrucoes`, tipo_documento: "operacao.briefing", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId }, "Instrucoes", `${spec.instructions}\n\n${equivalenciasLegadas}\n\n${REGRA_AFIRMACAO}\n\n${REGRA_CRITERIO_MORTE}\n\n${REGRA_TRANSFERENCIA}`);
  const manifestMd = mdFront({ id: bundleId, tipo_documento: "operacao.manifesto_contexto", estado_documental: "final", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId, assembled_at: assembledAt, tarefa_id: taskMeta.tarefa_id, papel: spec.meta.papel, limite_bytes: maxBytes }, "Manifesto do bundle", `## Componentes\n\n- tarefa.md\n- papel.md\n- instrucoes.md\n- contexto.md\n- prova-contexto.md\n- manifesto.md\n- arquivos/\n- outbox/\n\n## Outbox permitida\n\n${marcar(spec.outbox, spec.outboxOpcional || [])}`);
  // OP-179: este manifesto mora DENTRO do bundle, mas descreve a outbox irma do bundle.
  // Sem nomear o destino, o executor de T-055 escreveu em bundle/outbox/ e a validacao leu
  // a outbox real como vazia. A copia congelada e somente leitura; a entrega fica na pasta
  // da tarefa, que e exatamente o destino retornado por validateOutboxWrite.
  const outboxManifest = mdFront(
    { id: `${bundleId}:outbox`, tipo_documento: "operacao.manifesto_contexto", estado_documental: "ativo", autoria: "Guilherme Farias Lima", gerado_por: spec.meta.papel, bundle_id: bundleId },
    "Outbox permitida",
    `> Grave cada saida em \`<pasta-da-tarefa>/outbox/<caminho-listado>\`. Esta pasta \`bundle/outbox/\` e uma copia congelada somente para leitura; escrever nela nao entrega o artefato.\n\n${marcar(spec.outbox, spec.outboxOpcional || [])}`,
  );
  const temporary = `${output}.tmp-${crypto.randomUUID()}`; fs.mkdirSync(temporary);
  try {
    write(path.join(temporary, "tarefa.md"), task.content); write(path.join(temporary, "papel.md"), roleMd); write(path.join(temporary, "instrucoes.md"), instructionsMd); write(path.join(temporary, "contexto.md"), contextMd); write(path.join(temporary, "prova-contexto.md"), proofMd); write(path.join(temporary, "manifesto.md"), manifestMd);
    fs.mkdirSync(path.join(temporary, "arquivos")); fs.mkdirSync(path.join(temporary, "outbox")); write(path.join(temporary, "outbox", "MANIFESTO.md"), outboxManifest);
    for (const source of sources.resolved) write(resolveWithin(path.join(temporary, "arquivos"), source.path, "destino congelado"), source.content);
    if (fs.existsSync(output)) { if (fs.readdirSync(output).length) throw bundleError("OUTPUT_EXISTS", "Diretorio bundle nao esta vazio."); fs.rmdirSync(output); }
    fs.renameSync(temporary, output);
  } catch (error) { fs.rmSync(temporary, { recursive: true, force: true }); throw error; }
  return { output, bundleId, totalBytes, sources: sources.resolved.map((item) => ({ entity: item.entity, path: item.path, origin: item.origin, sha256: item.sha256, frozenSha256: item.frozenSha256, encoding: item.encoding })), exclusions: sources.exclusions, unresolvedReferences: sources.unresolved, outbox: spec.outbox };
}

function validateOutboxWrite(bundlePath, relative) {
  const allowed = lerAllowlist(parseMarkdownFile(path.join(path.resolve(bundlePath), "outbox", "MANIFESTO.md")).body);
  const normalized = validRelative(relative, "saida");
  const matches = (policy) => {
    if (!policy.includes("*")) return policy === normalized;
    const escaped = policy.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace("*", "[^/]+");
    return new RegExp(`^${escaped}$`, "i").test(normalized);
  };
  if (!allowed.some((a) => matches(a.nome))) throw bundleError("OUTBOX_DENIED", `Saida nao autorizada: ${normalized}`);
  return resolveWithin(path.join(path.dirname(path.resolve(bundlePath)), "outbox"), normalized, "saida");
}
function parseFlags(argv) { const [command, ...rest] = argv, flags = {}; for (let i = 0; i < rest.length; i += 2) { if (!rest[i]?.startsWith("--") || rest[i + 1] === undefined) throw bundleError("INVALID_ARGUMENT", "Flags invalidas."); flags[rest[i].slice(2)] = rest[i + 1]; } return { command, flags }; }
function main(argv = process.argv.slice(2)) { const { command, flags } = parseFlags(argv); let result; const common = { taskDir: flags["task-dir"], projectRoot: flags["project-root"], ownershipPath: flags.ownership, entities: flags.entities ? flags.entities.split(",").filter(Boolean) : [], outbox: flags.outbox ? flags.outbox.split(",").filter(Boolean) : undefined, maxBytes: flags["max-bytes"] ? Number(flags["max-bytes"]) : undefined }; if (command === "plan") result = planContext({ ...common, output: flags.output }); else if (command === "assemble") { const plan = planContext(common); const bundle = mountContext({ taskDir: common.taskDir, projectRoot: common.projectRoot, manifestPath: plan.output, ownershipPath: common.ownershipPath, maxBytes: flags["max-bytes"] ? Number(flags["max-bytes"]) : undefined }); result = { plan, bundle }; } else if (command === "build") result = mountContext({ taskDir: flags["task-dir"], projectRoot: flags["project-root"], manifestPath: flags.manifest, ownershipPath: flags.ownership, output: flags.output, maxBytes: flags["max-bytes"] ? Number(flags["max-bytes"]) : undefined }); else if (command === "refresh") result = refreshManifest({ manifestPath: flags.manifest, projectRoot: flags["project-root"] }); else if (command === "validate-outbox") result = { path: validateOutboxWrite(flags.bundle, flags.path) }; else throw bundleError("INVALID_ARGUMENT", "Uso: montar-contexto.js plan|assemble|build|refresh|validate-outbox."); process.stdout.write(`${JSON.stringify(result, null, 2)}\n`); }

module.exports = { artefatoOutboxConcluida, CORE_ENTITIES, cruzarRegistro, DEFAULT_MAX_BYTES, entidadesDoCruzamento, entradasNaoCongeladas, entradasPorCaminhoDaTarefa, ferramentasDoPapel, lerAllowlist, mountContext, planContext, refreshManifest, requireRelativos, saidasDoPapel, sha256, textFileForTest: textFile, validarFechoDependencias, validateOutboxWrite };
if (require.main === module) { try { main(); } catch (error) { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; } }

## research/testes/nucleo.test.js

// research-meta
// id: research.testes.nucleo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-04
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { parseMarkdown, parseMarkdownFile, parseYamlSubset } = require("../ferramentas/metadata");
const { OwnershipError, parseOwnership, validateOwnership } = require("../ferramentas/propriedade");
const { caminhoLegado } = require("../../lib/legado");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { buildGraph, renderHtml, renderIndex, validateRetractionLedger } = require("../ferramentas/projetar");
const { validateOpportunityReservations, validateResearch } = require("../ferramentas/validar");
const { assertNoRetiredDatabaseArtifacts, findRetiredDatabaseArtifacts } = require("../ferramentas/artefatos-aposentados");
const { comparePreparedClaim, prepareClaim } = require("../ferramentas/migrar");
const { createHistory } = require("../ferramentas/historico");
const { escopoDe } = require("../ferramentas/projetar-espinha");
const { dataLocal } = require("../ferramentas/metadata");
const { writeQueue } = require("../ferramentas/oportunidades");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

test("OP-134: a escrita da fila materializa a projecao no mesmo caminho reutilizavel pela criacao", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-op134-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const output = path.join(root, "fila-oportunidades.md");
  assert.equal(writeQueue(output), output);
  const fila = fs.readFileSync(output, "utf8");
  assert.match(fila, /# Fila de oportunidades/);
  assert.match(fila, /Total: \d+\./);
});

test("parser de front matter separa eixos e listas", () => {
  const parsed = parseMarkdown([
    "---",
    "id: EVD-A-001",
    "tipo_documento: evidencia.dossie",
    "rigor: R3",
    "modo_sustentacao:",
    "  - evidencia_computacional",
    "  - referencia_primaria",
    "relacoes:",
    "  apoia:",
    "    - '[[arquivo#^A-001]]'",
    "---",
    "corpo",
  ].join("\n"));
  assert.equal(parsed.metadata.id, "EVD-A-001");
  assert.deepEqual(parsed.metadata.modo_sustentacao, [
    "evidencia_computacional",
    "referencia_primaria",
  ]);
  assert.deepEqual(parsed.metadata.relacoes.apoia, ["[[arquivo#^A-001]]"]);
  assert.equal(parsed.body, "corpo");
});

// Z-049: o bloco `research-meta` em codigo era lido so na forma `//`, e o schema de cabecalho
// §3 sempre aceitou tambem `#`. Efeito medido em 2026-09-04: os quatro `.py` de `research/`
// que cumprem o schema devolviam `metadata.id` nulo, e com isso `researchFrameworkSource` de
// `montar-contexto.js` os recusava como `propriedade nao resolvida` — nenhuma tarefa cujo
// objeto fosse Python de `research/` podia ser montada pela porta normal.
//
// O teste aponta para os arquivos REAIS, e nao para literais fabricados aqui: um literal
// afirmaria que o parser aceita a forma que eu escrevi, e o que precisa ficar de pe e que ele
// aceita a forma que o acervo usa.
test("Z-049: cabecalho research-meta e lido com o comentario nativo da linguagem, e nao so com //", () => {
  const pythonComCabecalho = [
    "research/evidencias/gate-tautologia-rotas-16-20.py",
    "research/evidencias/op172-poder-faixa-barata-vs-cara.py",
    "research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py",
    "research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py",
  ];
  for (const rel of pythonComCabecalho) {
    const alvo = path.join(PROJECT_ROOT, rel);
    if (!fs.existsSync(alvo)) continue;
    const lido = parseMarkdownFile(alvo);
    assert(lido.metadata?.id, `${rel} carrega bloco '# research-meta' e tem de resolver metadata.id`);
    assert.equal(lido.metadata.tipo_documento, "evidencia.codigo", `${rel}: o bloco inteiro tem de ser lido, nao so a primeira chave`);
  }
  // O `.js` continua valendo, inclusive com shebang antes do bloco.
  assert.equal(parseMarkdownFile(path.join(PROJECT_ROOT, "research/ferramentas/metadata.js")).metadata.id, "research.ferramentas.metadata");
  assert.equal(parseMarkdown("#!/usr/bin/env node\n// research-meta\n// id: X\nresto\n").metadata.id, "X");
  assert.equal(parseMarkdown("#!/usr/bin/env python3\n# research-meta\n# id: Y\nresto\n").metadata.id, "Y");
  assert.equal(parseMarkdown("# -*- coding: utf-8 -*-\n# research-meta\n# id: Z\nresto\n").metadata.id, "Z");

  // As duas guardas que o conserto NAO pode derrubar. A primeira e OP-197: a prosa comentada
  // que vem depois dos campos para o bloco em vez de chegar a `parseYamlSubset`, que lanca.
  const comProsa = parseMarkdown("# research-meta\n# id: W\n# compilar com gcc -O2\ncorpo\n");
  assert.equal(comProsa.metadata.id, "W");
  assert.equal(comProsa.body, "# compilar com gcc -O2\ncorpo\n");
  // A segunda: prefixo capturado, entao bloco aberto com `//` nao aceita continuacao `#`.
  const misturado = parseMarkdown("// research-meta\n// id: V\n# tipo_documento: evidencia.codigo\ncorpo\n");
  assert.equal(misturado.metadata.id, "V");
  assert.equal(misturado.metadata.tipo_documento, undefined, "linha com outro prefixo de comentario nao entra no bloco");
  // E comentario livre antes do marcador continua recusado: o schema §3 manda o bloco comecar
  // na primeira linha util, e so o preambulo obrigatorio da linguagem o precede.
  assert.equal(parseMarkdown("# nota qualquer\n# research-meta\n# id: U\ncorpo\n").metadata, null);
});

test("manifesto impede duas origens e detecta hash legado alterado", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-owner-"));
  try {
    fs.mkdirSync(path.join(root, "obsidian"));
    fs.mkdirSync(path.join(root, "research", "evidencias"), { recursive: true });
    fs.writeFileSync(path.join(root, "obsidian", "C-001.md"), "legado");
    const manifest = parseOwnership([
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|",
      "| C-001 | research | research/evidencias/C-001.md | preparada | obsidian/C-001.md | incorreto | 2026-08-04 |",
    ].join("\n"));
    assert.throws(() => validateOwnership(manifest, root), OwnershipError);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("projecao viva representa o REGISTRY completo", () => {
  const graph = buildGraph({ projectRoot: PROJECT_ROOT });
  // Contra o REGISTRY, e nao contra um numero escrito aqui. O teste se chama "representa o
  // REGISTRY completo": o que ele tem de afirmar e que a projecao nao PERDE claim, e um
  // literal afirma outra coisa — que o REGISTRY nao cresceu. Ele quebrou em 21/ago ao nascer
  // `C-112` da divisao de `C-097`, que e evento normal de pesquisa e nao regressao. O piso
  // continua porque parser quebrado devolvendo zero passaria numa igualdade consigo mesmo.
  const registry = parseRegistryFile(caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md"));
  assert(registry.claims.length >= 79, "REGISTRY nao deveria encolher abaixo do medido em 2026-08-21");
  // Desde 2026-08-31 a lista e a UNIAO de `research/evidencias/brain/` com o REGISTRY, entao
  // a igualdade simples deixou de ser o enunciado certo: ela vale so ENQUANTO nao existir
  // dossie sem linha no legado. O que o teste passa a afirmar e a relacao, que continua
  // verdadeira nos dois regimes — e afirmar a relacao e o que impede a projecao de encolher
  // em silencio no dia em que os conjuntos divergirem.
  assert.equal(graph.claims.length, registry.claims.length + graph.reconciliacao.so_research.length);
  assert.equal(graph.reconciliacao.ambos + graph.reconciliacao.so_legado.length, registry.claims.length);
  assert.equal(graph.meta.stats.claims_so_legado, graph.reconciliacao.so_legado.length);
  for (const id of graph.reconciliacao.so_legado) {
    assert.equal(graph.claims.find((c) => c.id === id).presente_em, "so_legado", `${id} tem de sair marcado como so_legado`);
  }
  assert.match(renderIndex(graph), /## Reconciliacao das duas camadas/, "a distancia entre as camadas tem de ser PUBLICADA, nao so calculada");
  assert.equal(graph.retractions.length, registry.retractions.length);
  assert.equal(graph.retractions.length, 13);
  assert.equal(graph.claims.find((claim) => claim.id === "C-046").status, "retracted");
  assert(graph.frontiers.length >= 9);
  assert(graph.frontiers.find((frontier) => frontier.id === "F-05").claims.includes("C-044"));
  assert.deepEqual(buildGraph({ projectRoot: PROJECT_ROOT }), graph);
  assert.match(graph.meta.source_digest, /^[0-9a-f]{64}$/);
  assert.match(renderIndex(graph), /GERADO AUTOMATICAMENTE/);
  assert.match(renderHtml(graph), /nao e fonte cientifica/);
});

// O criterio de encerramento so podia ser exercido no regime de hoje (`so_legado > 0`), e por
// isso o defeito passou: lendo `claims_so_legado` sozinho, a projecao publicava "as duas
// camadas enumeram o mesmo conjunto" DUAS LINHAS abaixo da lista de claims que so existem em
// uma delas, no regime `so_legado == 0` com `so_research > 0`. O mecanismo escrito para tornar
// esse dia visivel era o que mentia nele. O teste percorre os quatro regimes, e nao so o vivo.
test("criterio de encerramento nao declara coincidencia enquanto qualquer camada divergir", () => {
  const grafo = (so_legado, so_research, entidades_migradas) => ({
    claims: [], retractions: [], objectives: [], frontiers: [], external_sources: [], connections: [],
    reconciliacao: {
      ambos: 70,
      so_legado: Array.from({ length: so_legado }, (_, i) => `C-${i}`),
      so_research: Array.from({ length: so_research }, (_, i) => `R-${i}`),
      divergencias_de_id: [],
    },
    meta: { stats: {
      claims_confirmed: 0, claims_partial: 0, claims_retracted: 0, claims_contested: 0,
      claims_registry_contradiction: 0, claims_with_external_neighbours: 0, retractions_total: 0,
      claims_em_ambos: 70, claims_so_legado: so_legado, claims_so_research: so_research,
      entidades_total: 630, entidades_migradas,
    } },
  });
  const COINCIDE = /As duas camadas enumeram o mesmo conjunto/;
  assert.doesNotMatch(renderIndex(grafo(10, 0, 0)), COINCIDE, "so_legado>0 diverge");
  assert.doesNotMatch(renderIndex(grafo(0, 3, 0)), COINCIDE, "so_research>0 diverge: era este o regime que mentia");
  assert.doesNotMatch(renderIndex(grafo(4, 3, 0)), COINCIDE, "as duas divergem");
  assert.match(renderIndex(grafo(0, 0, 12)), COINCIDE, "sem divergencia, a coincidencia de enumeracao e verdadeira");
  // A segunda metade publica a CONDICAO restante, nao o estado parcial como se bastasse.
  assert.match(renderIndex(grafo(0, 0, 12)), /pode cair quando as 618 entidades restantes alcancarem a fase `migrada`/);
  assert.match(renderIndex(grafo(0, 0, 629)), /pode cair quando a entidade restante alcancar a fase `migrada`/);
  assert.doesNotMatch(renderIndex(grafo(0, 0, 629)), /pode cair quando 629 das 630 entidades/);
  assert.match(renderIndex(grafo(0, 0, 630)), /todas as entidades estao em/);
  assert.match(renderIndex(grafo(10, 0, 0)), /nenhuma das 630 entidades do manifesto alcancou a fase `migrada`/);
});

// `AGENTS.md` §2.4 e "Todo numero cita sua fonte"; a regra de que o legado segue autoritativo
// enquanto a fase nao for `migrada` esta em `AGENTS.md`:254, sob "## 4. Onde esta a norma". A
// projecao citou o endereco errado na superficie mais lida do projeto — o teste ancora o certo.
test("a projecao cita a norma de autoridade no endereco que existe", () => {
  const agents = fs.readFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), "utf8").split("\n");
  assert.match(agents[65], /^### 2\.4 Todo n[uú]mero cita sua fonte/, "§2.4 e sobre fonte de numero, nao sobre autoridade do legado");
  // 2026-09-09 (T-176): 252 -> 254. O commit `08d73f8e` acrescentou 2 linhas a `AGENTS.md`
  // 2.5 em 2026-09-08 e a ancora por NUMERO DE LINHA saiu do lugar — `npm test` estava
  // vermelho por deriva, nao por regressao. Fica registrado porque e o defeito que a catraca
  // de `research/ferramentas/catraca-normativa.js` evita: ancora por TEXTO reprova remocao e
  // tolera adicao; ancora por linha faz o contrario.
  assert.match(agents[253], /continua autoritativo enquanto a entidade estiver em/, "a norma de autoridade tem de estar em AGENTS.md:254");
  const index = renderIndex(buildGraph({ projectRoot: PROJECT_ROOT }));
  assert.doesNotMatch(index, /AGENTS\.md` §2\.4/, "a projecao nao pode enderecar a autoridade do legado em §2.4");
  assert.match(index, /AGENTS\.md`:254/);
});

test("ledger de retratacoes divergente bloqueia a projecao", () => {
  assert.throws(() => validateRetractionLedger([{ id: "R-01" }, { id: "R-02" }], "R-01 | data | claim | motivo\nR-03 | data | claim | motivo"), (error) => error.code === "RETRACTION_LEDGER_DIVERGED");
});

test("validador rejeita classificacoes derivadas declaradas", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-schema-"));
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "research", "migracao", "propriedade.md"),
      [
        "---",
        "id: MIG-PROPRIEDADE",
        "tipo_documento: governanca.protocolo",
        "estado_documental: ativo",
        "autoria: Guilherme Farias Lima",
        "---",
        "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
        "|---|---|---|---|---|---|---|",
      ].join("\n"),
    );
    fs.writeFileSync(
      path.join(root, "research", "invalido.md"),
      [
        "---",
        "id: DOC-INVALIDO",
        "tipo_documento: estudo.relatorio",
        "estado_documental: final",
        "autoria: Guilherme Farias Lima",
        "fato_cientifico: true",
        "---",
      ].join("\n"),
    );
    const result = validateResearch(root);
    assert.equal(result.ok, false);
    assert(result.issues.some((issue) => issue.includes("classificacao derivada")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("isencao da linhagem vale na fase preparada e cai na fase migrada", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-linhagem-"));
  const destino = "research/linhagens/tst/TST-prova.md";
  const manifesto = (fase) => [
    "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|",
    // origem_atual segue a fase: o legado so deixa de ser autoritativo em `migrada`
    `| TST-PROVA | ${fase === "migrada" ? "research" : "obsidian"} | ${destino} | ${fase} | | | 2026-08-11 |`,
  ].join("\n");
  const provaSemEstado = [
    "---", "id: TST-PROVA", "tipo_documento: formal.prova", "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    // wikilink na convencao do Obsidian: nome nu, que so resolve por busca no cofre legado
    "corpo verbatim citando [[um-arquivo-que-nao-existe-aqui]]",
  ].join("\n");
  const caminhoManifesto = path.join(root, "research", "migracao", "propriedade.md");
  const falhas = (fase) => {
    fs.writeFileSync(caminhoManifesto, manifesto(fase));
    return validateResearch(root).issues.filter((issue) => issue.includes("TST-prova"));
  };
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "linhagens", "tst"), { recursive: true });
    fs.writeFileSync(path.join(root, destino), provaSemEstado);
    createHistory(path.join(root, destino), {
      motivo: "fixture de linhagem preparada, criada pelo proprio caso de teste",
      papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-11", root,
    });

    // Copia fiel: o legado ainda e autoritativo, e a preparacao transcreve sem atribuir.
    assert.deepEqual(falhas("preparada"), []);
    assert.deepEqual(falhas("validada"), []);

    // Autoridade transferida: as regras plenas voltam, e o documento nao as cumpre.
    const aposMigrar = falhas("migrada");
    assert(aposMigrar.some((issue) => issue.includes("formal.prova exige estado_prova")));
    assert(aposMigrar.some((issue) => issue.includes("um-arquivo-que-nao-existe-aqui")));

    // Fora do manifesto nao ha fase — logo nao ha isencao, mesmo estando sob linhagens/.
    fs.writeFileSync(caminhoManifesto, manifesto("preparada").replace(/^\| TST-PROVA .*$/m, ""));
    assert(validateResearch(root).issues.some((issue) => issue.includes("formal.prova exige estado_prova")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("projecao da espinha falha alto quando o dossie nao declara escopo", () => {
  const corpo = (linhas) => linhas.join(String.fromCharCode(10));
  const comEscopo = { relativo: "d.md", body: corpo(["## Estado legado", "", "- Status: CONFIRMED", "- Escopo: F-09", ""]) };
  assert.equal(escopoDe(comEscopo), "F-09");
  // Sem escopo o claim sairia da fronteira sem deixar rastro. Perder claim em silencio e
  // pior que a projecao nao rodar, entao o leitor tem de estourar.
  const semEscopo = { relativo: "d.md", body: corpo(["## Estado legado", "", "- Status: CONFIRMED", ""]) };
  assert.throws(() => escopoDe(semEscopo), /sem 'Escopo'/);
});

test("data civil usa o fuso do projeto, nao UTC", () => {
  // 12/ago 02:58Z ainda e 11/ago em -03:00. Carimbar UTC datava os documentos um dia a
  // frente do resto do acervo por tres horas todo dia — e isso chegou a acontecer.
  assert.equal(dataLocal(new Date("2026-08-12T02:58:59Z")), "2026-08-11");
  assert.equal(dataLocal(new Date("2026-08-12T03:00:01Z")), "2026-08-12");
});

test("parecer bloqueante aberto impede a entidade de chegar a migrada", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-parecer-"));
  const linha = (fase) => `| C-999 | ${fase === "migrada" ? "research" : "obsidian"} | research/evidencias/C-999.md | ${fase} | | | 2026-08-11 |`;
  const manifesto = (fase) => [
    "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|", linha(fase),
  ].join(String.fromCharCode(10));
  const parecer = (estado, severidade) => [
    "---", "id: RC-C-999", "tipo_documento: avaliacao.revisao_critica", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "alvo_entidade: C-999", `severidade: ${severidade}`, `estado: ${estado}`,
    "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "", "# RC-C-999", "",
  ].join(String.fromCharCode(10));
  const dossie = [
    "---", "id: EVD-C-999", "tipo_documento: evidencia.dossie", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11",
    "alvo: C-999", "tipo_enunciado: medicao", "estado_epistemico: apoiado", "rigor: R2",
    "originalidade: nao_avaliada", "modo_sustentacao:", "  - evidencia_computacional", "---", "", "corpo", "",
  ].join(String.fromCharCode(10));

  const bloqueada = (fase, estado, severidade) => {
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), manifesto(fase));
    fs.writeFileSync(path.join(root, "research", "revisoes", "RC-C-999-x.md"), parecer(estado, severidade));
    return validateResearch(root).issues.some((issue) => issue.includes("parecer bloqueante aberto"));
  };

  try {
    for (const dir of ["migracao", "revisoes", "evidencias"]) fs.mkdirSync(path.join(root, "research", dir), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "evidencias", "C-999.md"), dossie);
    for (const [nome, arquivo] of [["C-999", "evidencias/C-999.md"], ["RC-C-999-x", "revisoes/RC-C-999-x.md"]]) {
      fs.writeFileSync(path.join(root, "research", `${arquivo.slice(0, -3)}.log.md`), "");
    }

    // Em `validada` o legado ainda manda, e o parecer nao impede nada: ele existe para
    // barrar a transferencia de autoridade, nao a copia.
    assert.equal(bloqueada("validada", "aberta", "bloqueante"), false);

    // Em `migrada` o parecer aberto e bloqueante fecha a porta.
    assert.equal(bloqueada("migrada", "aberta", "bloqueante"), true);

    // Fechar o parecer levanta o bloqueio; rebaixar a severidade tambem — `maior` e
    // registro, nao porta.
    assert.equal(bloqueada("migrada", "resolvida", "bloqueante"), false);
    assert.equal(bloqueada("migrada", "aberta", "maior"), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("parser YAML recusa chaves duplicadas", () => {
  assert.throws(() => parseYamlSubset("id: A\nid: B", "fixture"), /chave duplicada/);
});

test("OP-411: oportunidade escrita a mao sem reserva falha no preflight", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-op411-"));
  try {
    const dir = path.join(root, "research", "oportunidades");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "RESERVAS.jsonl"), `${JSON.stringify({ numero: 1, id: "OP-001", reservado_em: "2026-08-25T00:00:00Z" })}\n`);
    fs.writeFileSync(path.join(dir, "OP-001-reservada.md"), "---\nid: OP-001\ntipo_documento: investigacao.oportunidade\n---\n");
    fs.writeFileSync(path.join(dir, "OP-002-manual.md"), "---\nid: OP-002\ntipo_documento: investigacao.oportunidade\n---\n");
    const issues = [];
    validateOpportunityReservations(root, issues);
    assert.equal(issues.some((issue) => issue.includes("OP-001")), false);
    assert.equal(issues.filter((issue) => issue.includes("OP-002 ausente de RESERVAS.jsonl")).length, 1);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("brain.db e arquivos auxiliares bloqueiam startup e preflight", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-retired-db-"));
  try {
    const directory = path.join(root, "qualquer", "lugar");
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, "brain.db-wal"), "aposentado");
    assert.deepEqual(findRetiredDatabaseArtifacts(root), ["qualquer/lugar/brain.db-wal"]);
    assert.throws(() => assertNoRetiredDatabaseArtifacts(root), (error) => error.code === "RETIRED_BRAIN_DATABASE_PRESENT");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("promover transfere as DUAS colunas e recusa nos quatro portoes", () => {
  // `migrar.js promote` nasceu em 2026-08-31 porque nao existia rota nenhuma para a fase
  // `migrada`: as tres escritas em `propriedade.md` eram todas de insercao e todas gravavam
  // `preparada`. O que este teste protege nao e o caminho feliz — e as RECUSAS, porque um
  // comando de promocao sem portao e pior que promover a mao: parece conferido.
  const { promoteEntity } = require("../ferramentas/migrar.js");
  const { createHistory } = require("../ferramentas/historico.js");
  const crypto = require("node:crypto");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-promote-"));

  // Origem legada REAL: `validateOwnership` confere que o arquivo existe e que o hash
  // registrado bate com o conteudo, entao um placeholder de hash fixo nao sobrevive a
  // `validateResearch` rodando de verdade (OP-530: antes o retorno era descartado e isso
  // nunca era testado).
  fs.mkdirSync(path.join(root, "fontes-legadas"), { recursive: true });
  fs.writeFileSync(path.join(root, "fontes-legadas", "x.md"), "conteudo legado de teste\n", "utf8");
  const hashLegado = crypto.createHash("sha256").update(fs.readFileSync(path.join(root, "fontes-legadas", "x.md"))).digest("hex");

  const linha = (ent, origem, fase, destino) =>
    `| ${ent} | ${origem} | ${destino} | ${fase} | fontes-legadas/x.md | ${hashLegado} | 2026-08-31T00:00:00Z |`;
  const manifesto = (linhas) => [
    "---", "id: propriedade:test", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|", ...linhas, "", "## Regras da tabela", "", "Teste.", "",
  ].join(String.fromCharCode(10));
  const propriedadePath = path.join(root, "research", "migracao", "propriedade.md");
  let propriedadeHistoriada = false;
  const escrever = (linhas) => {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.writeFileSync(propriedadePath, manifesto(linhas), "utf8");
    // Companheiro de historico criado uma vez so: digest desatualizado depois de reescritas
    // subsequentes e apenas WARNING em `validar.js` (nao derruba `ok`), o que importa para
    // `validateResearch` e o par existir.
    if (!propriedadeHistoriada) {
      createHistory(propriedadePath, { motivo: "manifesto de teste para exercitar as guardas de promocao", papel: "arquiteto", origem: "nucleo.test.js", root });
      propriedadeHistoriada = true;
    }
  };
  // `historia: false` cria o dossie SEM historico companheiro: usado no teste da guarda de
  // pos-escrita (PROMOCAO_INVALIDA) para induzir uma reprovacao real do validador depois que
  // a entidade sai de `FASES_ISENTAS`.
  const dossie = (ent, { historia = true } = {}) => {
    const dir = path.join(root, "research", "evidencias", "brain", ent);
    fs.mkdirSync(dir, { recursive: true });
    const alvo = path.join(dir, "evidencia.md");
    fs.writeFileSync(alvo, [
      "---", "id: EVD-" + ent, "tipo_documento: evidencia.saida_bruta", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---",
      "", "# EVD-" + ent, "",
    ].join(String.fromCharCode(10)), "utf8");
    if (historia && !fs.existsSync(alvo.slice(0, -3) + ".log.md")) {
      createHistory(alvo, { motivo: "dossie de teste para exercitar as guardas de promocao", papel: "arquiteto", origem: "nucleo.test.js", root });
    }
    return `research/evidencias/brain/${ent}/evidencia.md`;
  };
  const argsOk = { projectRoot: root, ator: "arquiteto", motivo: "causa declarada com mais de trinta caracteres para passar na guarda" };

  try {
    // --- portao: entidade fora do manifesto
    escrever([linha("TST-001", "obsidian", "preparada", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-404" }), (e) => e.code === "OWNERSHIP_MISSING");

    // --- portao 1: fase nao promovivel (ja migrada, e tambem `legado`)
    escrever([linha("TST-001", "research", "migrada", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "FASE_NAO_PROMOVIVEL");
    escrever([linha("TST-001", "obsidian", "legado", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "FASE_NAO_PROMOVIVEL");

    // --- portao 4: destino declarado que nao existe em disco
    escrever([linha("TST-002", "obsidian", "preparada", "research/evidencias/brain/TST-002/evidencia.md")]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-002" }), (e) => e.code === "DESTINO_AUSENTE");

    // --- guardas de chamada: promover sem dizer quem, ou sem dizer por que
    escrever([linha("TST-001", "obsidian", "preparada", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ projectRoot: root, entityId: "TST-001", motivo: argsOk.motivo }), (e) => e.code === "INVALID_ARGUMENT");
    assert.throws(() => promoteEntity({ projectRoot: root, entityId: "TST-001", ator: "arquiteto", motivo: "curto" }), (e) => e.code === "INVALID_ARGUMENT");

    // --- portao 3: parecer bloqueante aberto contra a entidade
    const revisoes = path.join(root, "research", "revisoes");
    fs.mkdirSync(revisoes, { recursive: true });
    const rcPath = path.join(revisoes, "RC-TST-001-teste.md");
    fs.writeFileSync(rcPath, [
      "---", "id: RC-TST-001", "tipo_documento: avaliacao.revisao_critica", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "alvo_entidade: TST-001", "severidade: bloqueante", "estado: aberta",
      "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "", "# RC-TST-001", "",
    ].join(String.fromCharCode(10)), "utf8");
    createHistory(rcPath, { motivo: "parecer de teste para exercitar o portao 3 de promocao", papel: "arquiteto", origem: "nucleo.test.js", root });
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "PARECER_BLOQUEANTE_ABERTO");

    // --- caminho feliz, com o parecer resolvido: AS DUAS colunas mudam juntas
    fs.writeFileSync(path.join(revisoes, "RC-TST-001-teste.md"),
      fs.readFileSync(path.join(revisoes, "RC-TST-001-teste.md"), "utf8").replace("estado: aberta", "estado: resolvida"), "utf8");
    const seco = promoteEntity({ ...argsOk, entityId: "TST-001", seco: true });
    assert.equal(seco.seco, true);
    assert.match(fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8"), /preparada/,
      "--seco nao pode escrever: simulacao que grava e pior que nenhuma");

    const feito = promoteEntity({ ...argsOk, entityId: "TST-001" });
    assert.equal(feito.de, "preparada");
    assert.equal(feito.para, "migrada");
    const depois = fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8");
    const alvo = depois.split(String.fromCharCode(10)).find((l) => l.includes("TST-001"));
    assert.match(alvo, /\| migrada \|/, "a fase tem de virar migrada");
    assert.match(alvo, /\| research \|/, "origem_atual tem de virar research junto: propriedade.js exige o par");
    assert.doesNotMatch(alvo, /obsidian/, "deixar origem_atual em obsidian com fase migrada derruba o validador");

    // --- guarda POS-escrita (OP-530): promocao que o validador reprova tem de ser DESFEITA.
    // TST-003 sai de `preparada` promovivel, mas o dossie nao tem historico companheiro —
    // ao sair de `FASES_ISENTAS` isso vira reprovacao real de `validateResearch`. Antes do
    // conserto de OP-530 o retorno de `validateResearch` era descartado e este cenario
    // gravava `migrada` mesmo com o repositorio invalido.
    escrever([
      linha("TST-001", "research", "migrada", "research/evidencias/brain/TST-001/evidencia.md"),
      linha("TST-003", "obsidian", "preparada", dossie("TST-003", { historia: false })),
    ]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-003" }), (e) => e.code === "PROMOCAO_INVALIDA");
    const posGuarda = fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8");
    const linhaTst003 = posGuarda.split(String.fromCharCode(10)).find((l) => l.includes("TST-003"));
    assert.match(linhaTst003, /\| preparada \|/, "reprovado pelo validador, TST-003 tem de VOLTAR a preparada");
    assert.match(linhaTst003, /\| obsidian \|/, "a escrita desfeita tem de restaurar origem_atual tambem");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// PORTAO 2 (`DOSSIE_DIVERGE`), a cobertura que faltava — OP-579, achado 2 de RC-T-128.
//
// O portao vive atras de `if (/^C-[0-9]+$/.test(entityId))`, e o caso acima so usa `TST-NNN`:
// nenhuma daquelas entidades casa com o padrao, entao `comparePreparedClaim` nunca era chamada
// de dentro de `promoteEntity` em teste — nem no vermelho nem no verde. Ate 2026-08-31 quem
// exercitava a recusa era uma execucao ad-hoc contra `C-073` em producao; o dossie de `C-073`
// foi consertado em 03/set e com ele desapareceu o unico caso que a demonstrava.
//
// Por isso este bloco atravessa o portao NAS DUAS DIRECOES. So a recusa nao bastaria: um portao
// que recusa tudo tambem passa num teste que so mede recusa, e o caso convergente e o que prova
// que `comparacao.aplicavel` chega a `true` e que o verde passa POR DENTRO da comparacao.
test("portao 2 de promote: dossie que diverge do legado e recusado, e o convergente atravessa", () => {
  const { promoteEntity } = require("../ferramentas/migrar.js");
  const semear = (root) => {
    fs.mkdirSync(path.join(root, "obsidian", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    // Mesma fixture do caso de preparacao logo abaixo: a COPIA vem da raiz legada real, e o
    // destino fica em `obsidian/` para exercitar que a ferramenta resolve as duas raizes.
    fs.copyFileSync(caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md"), path.join(root, "obsidian", "brain", "REGISTRY.md"));
    const ownership = path.join(root, "research", "migracao", "propriedade.md");
    fs.writeFileSync(ownership, [
      "---", "id: propriedade:test", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-05", "atualizado_em: 2026-08-05", "---", "",
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|", "", "## Regras da tabela", "", "Teste.", "",
    ].join(String.fromCharCode(10)), "utf8");
    createHistory(ownership, { motivo: "fixture de teste do manifesto de propriedade, criada pelo proprio caso", papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-05", root });
    // `prepareClaim` e quem grava os tres digests legados no dossie: sao eles que
    // `comparePreparedClaim` confere. Escrever a linha a mao pularia o objeto do teste.
    assert.equal(prepareClaim({ projectRoot: root, claimId: "C-046", statementType: "resultado_computacional", rigor: "R1", originality: "nao_avaliada", supportModes: ["evidencia_computacional"] }).ok, true);
    return ownership;
  };
  const argsOk = { ator: "arquiteto", motivo: "causa declarada com mais de trinta caracteres para passar na guarda" };

  // --- recusa: o REGISTRY deriva DEPOIS da preparacao, e `legado_registry_sha256` para de bater
  const rootRuim = fs.mkdtempSync(path.join(os.tmpdir(), "promote-portao2-ruim-"));
  try {
    const ownership = semear(rootRuim);
    fs.appendFileSync(path.join(rootRuim, "obsidian", "brain", "REGISTRY.md"), String.fromCharCode(10));
    const antes = fs.readFileSync(ownership, "utf8");
    assert.throws(() => promoteEntity({ ...argsOk, projectRoot: rootRuim, entityId: "C-046" }), (e) => e.code === "DOSSIE_DIVERGE" && /REGISTRY mudou/.test(e.message));
    assert.equal(fs.readFileSync(ownership, "utf8"), antes,
      "o portao 2 recusa ANTES de escrever: o ledger tem de sair byte a byte identico");
  } finally {
    fs.rmSync(rootRuim, { recursive: true, force: true });
  }

  // --- convergente: o portao e atravessado, e `aplicavel` prova que ele foi de fato consultado
  const rootBom = fs.mkdtempSync(path.join(os.tmpdir(), "promote-portao2-bom-"));
  try {
    const ownership = semear(rootBom);
    const feito = promoteEntity({ ...argsOk, projectRoot: rootBom, entityId: "C-046" });
    assert.equal(feito.comparacao.aplicavel, true, "C-046 casa com ^C-[0-9]+$: o portao 2 TEM de ter sido consultado");
    assert.equal(feito.comparacao.ok, true);
    assert.deepEqual(feito.comparacao.issues, []);
    const linha = fs.readFileSync(ownership, "utf8").split(String.fromCharCode(10)).find((l) => l.includes("C-046"));
    assert.match(linha, /\| migrada \|/);
    assert.match(linha, /\| research \|/);
  } finally {
    fs.rmSync(rootBom, { recursive: true, force: true });
  }
});

test("preparacao de claim exige classificacao e compara shadow read sem mudar autoridade", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-migration-"));
  try {
    fs.mkdirSync(path.join(root, "obsidian", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    // A COPIA vem da raiz legada real (`legacy/` hoje); o DESTINO fica em `obsidian/` de
    // proposito, porque o sandbox existe para exercitar que a ferramenta resolve as duas
    // raizes. Literal na origem foi o que quebrou este teste entre 18 e 21/ago (`OP-317`).
    fs.copyFileSync(caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md"), path.join(root, "obsidian", "brain", "REGISTRY.md"));
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), [
      "---", "id: propriedade:test", "tipo_documento: governanca.protocolo", "estado_documental: ativo", "autoria: Guilherme Farias Lima",
      "criado_em: 2026-08-05", "atualizado_em: 2026-08-05", "---", "",
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|", "", "## Regras da tabela", "", "Teste.", "",
    ].join("\n"));
    createHistory(path.join(root, "research", "migracao", "propriedade.md"), {
      motivo: "fixture de teste do manifesto de propriedade, criada pelo proprio caso de teste",
      papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-05", root,
    });
    const prepared = prepareClaim({ projectRoot: root, claimId: "C-046", statementType: "resultado_computacional", rigor: "R1", originality: "nao_avaliada", supportModes: ["evidencia_computacional"] });
    assert.equal(prepared.ok, true);
    assert.equal(validateResearch(root).ok, true);
    const ownership = fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8");
    assert.match(ownership, /\| C-046 \| obsidian \| research\/evidencias\/brain\/C-046\/evidencia\.md \| preparada \|/);
    fs.appendFileSync(path.join(root, "obsidian", "brain", "REGISTRY.md"), "\n");
    const diverged = comparePreparedClaim({ projectRoot: root, claimId: "C-046" });
    assert.equal(diverged.ok, false);
    assert(diverged.issues.some((issue) => issue.includes("REGISTRY mudou")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// A quarta raiz. `fontes-legadas/` guarda as 547 origens declaradas no manifesto, e existe para
// que `legacy/` possa ser apagada sem que a regra de `propriedade.js` (a origem tem de existir e
// bater o hash) perca o objeto que confere. Ate 2026-08-26 `normalizeWikiTarget` conhecia so
// `research/`, `obsidian/` e `legacy/`, entao wikilink para a raiz nova resolvia relativo ao
// arquivo que o cita e nunca fechava — `AGENTS.md` declarava isso como limitacao conhecida.
test("wikilink para fontes-legadas resolve como raiz de projeto", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-fontes-"));
  try {
    fs.mkdirSync(path.join(root, "fontes-legadas", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "evidencias"), { recursive: true });
    fs.writeFileSync(path.join(root, "fontes-legadas", "brain", "REGISTRY.md"), "origem preservada");

    const doc = (corpo) => [
      "---", "id: C-777", "tipo_documento: evidencia.dossie", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-26", "atualizado_em: 2026-08-26",
      "---", "", "# C-777 — dossie de teste", "", corpo, "",
    ].join("\n");
    const alvo = path.join(root, "research", "evidencias", "C-777.md");
    const log = alvo.replace(/[.]md$/, ".log.md");
    const historico = [
      "# Historico", "", "## Entradas", "",
      "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
      "|--:|------|-------|--------|--------------|--------|---------------|", "",
    ].join("\n");

    // a raiz nova resolve, e o wikilink nao vira erro
    fs.writeFileSync(alvo, doc("Origem em [[fontes-legadas/brain/REGISTRY.md]]."));
    fs.writeFileSync(log, historico);
    const bom = validateResearch(root);
    assert.equal(bom.issues.filter((i) => /Wikilink nao resolvido/.test(i)).length, 0,
      "wikilink para a quarta raiz tem de resolver: " + JSON.stringify(bom.issues));

    // e o portao continua acusando alvo que nao existe de verdade, sob a mesma raiz
    fs.writeFileSync(alvo, doc("Origem em [[fontes-legadas/brain/NAO-EXISTE.md]]."));
    const ruim = validateResearch(root);
    assert.equal(ruim.issues.filter((i) => /Wikilink nao resolvido/.test(i)).length, 1,
      "a raiz nova nao pode virar passe livre");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("OP-120 e OP-465: wikilink em codigo literal nao e resolvido", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-literal-"));
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), [
      "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-28", "atualizado_em: 2026-08-28", "---", "",
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|", "",
    ].join("\n"));
    const doc = path.join(root, "research", "literal.md");
    fs.writeFileSync(doc, [
      "---", "id: DOC-LITERAL", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-28", "atualizado_em: 2026-08-28", "---", "",
      "Inline: `[[nao-existe-inline]]`.", "", "```text", "[[nao-existe-fence]]", "```", "",
      "    [[nao-existe-indentado]]", "", "Referencia real: [[nao-existe-prosa]].", "",
    ].join("\n"));
    const issues = validateResearch(root).issues.filter((issue) => issue.includes("Wikilink nao resolvido"));
    assert.deepEqual(issues.map((issue) => issue.match(/\[\[.*?\]\]/)[0]), ["[[nao-existe-prosa]]"]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// A armadilha de sequenciamento, medida por revisao adversarial em 2026-08-26: `relativoLegado`
// devolvia `legacy/...` enquanto a pasta existisse, e `migrar.js` grava esse valor em
// `origem_legada` no manifesto. Um `prepare-claim` rodado ANTES da exclusao plantava linha que
// `propriedade.js` reprovaria no dia seguinte, derrubando o preflight inteiro.
test("caminho GRAVADO aponta para a raiz duravel; caminho LIDO aponta para a raiz viva", () => {
  const { caminhoLegado, raizDuravel, raizLegada, relativoLegado } = require("../../lib/legado");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "legado-duravel-"));
  try {
    // as duas raizes coexistem, que e o estado do repositorio hoje
    fs.mkdirSync(path.join(root, "legacy", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "fontes-legadas", "brain"), { recursive: true });
    fs.writeFileSync(path.join(root, "legacy", "brain", "REGISTRY.md"), "conteudo");
    fs.writeFileSync(path.join(root, "fontes-legadas", "brain", "REGISTRY.md"), "conteudo");
    // este so existe do lado que vai sumir: nao ha copia declarada
    fs.writeFileSync(path.join(root, "legacy", "brain", "SO-NO-LEGADO.md"), "conteudo");

    // a raiz viva continua sendo `legacy` — a leitura de hoje nao muda
    assert.equal(raizLegada(root), "legacy");
    assert.match(caminhoLegado(root, "brain", "REGISTRY.md").split(path.sep).join("/"), /\/legacy\/brain\/REGISTRY[.]md$/);

    // o que se GRAVA aponta para a copia que sobrevive
    assert.equal(relativoLegado(root, "brain", "REGISTRY.md"), "fontes-legadas/brain/REGISTRY.md");
    assert.equal(raizDuravel(root, "brain", "REGISTRY.md"), "fontes-legadas");

    // sem copia declarada, gravar `fontes-legadas` seria mentira: aponta para onde ele mora
    assert.equal(relativoLegado(root, "brain", "SO-NO-LEGADO.md"), "legacy/brain/SO-NO-LEGADO.md");

    // e depois da exclusao os dois convergem, sem ninguem reescrever nada
    fs.rmSync(path.join(root, "legacy"), { recursive: true, force: true });
    assert.equal(raizLegada(root), "fontes-legadas");
    assert.equal(relativoLegado(root, "brain", "REGISTRY.md"), "fontes-legadas/brain/REGISTRY.md");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

## research/migracao/propriedade.log.md

---
id: research.historico.migracao-propriedade
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/migracao/propriedade.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — propriedade.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | 2db70a51d7bc |
| 2 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | correcao | hash em fase legado era tratado como invariante vivo e derrubava o preflight a cada escrita legitima no ROADMAP | f261c2360c60 |
| 3 | 2026-08-05 | arquiteto | piloto de migracao da linhagem CTB, 05/ago | migracao | cinco entidades da linhagem crivo_tensorial_bridge registradas na fase preparada, com destino e digest da origem | 5d5d5c3e3a7b |
| 4 | 2026-08-05 | arquiteto | piloto de migracao CTB, 05/ago | migracao | cinco entidades da linhagem CTB passam de preparada para validada apos auditoria de fidelidade AUD-MIG-2026-08-05-002 | 99d6e0738c4f |
| 5 | 2026-08-05 | arquiteto | piloto de migracao IPR, 05/ago | migracao | 28 entidades da linhagem inevitabilidade registradas e promovidas a validada apos auditoria AUD-MIG-2026-08-05-003 | 29cec0584172 |
| 6 | 2026-08-05 | arquiteto | piloto de migracao MER, 05/ago | migracao | 7 entidades da linhagem mertens registradas e promovidas a validada apos auditoria AUD-MIG-2026-08-05-004 | 2baaf31199c6 |
| 7 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | d866a3325b58 |
| 8 | 2026-08-10 | arquiteto | migracao da espinha, 10/ago | migracao | 23 claims do lote 1 registrados na fase preparada pelo prepare-claim, com classificacao revisada adversarialmente | d866a3325b58 |
| 9 | 2026-08-11 | arquiteto | migracao da espinha, 11/ago | migracao | 24 claims do lote 2 registrados na fase preparada apos revisao adversarial que corrigiu quatro atribuicoes | c8cb9340cf1a |
| 10 | 2026-08-11 | arquiteto | migracao da espinha, 11/ago | migracao | 23 claims do lote 3 registrados na fase preparada; espinha elegivel fechada em 70 de 79 | 8f7c46bb8fab |
| 11 | 2026-08-11 | arquiteto | fase 1 do plano do brain, 11/ago | migracao | 13 retratacoes registradas na fase preparada, com classe transcrita da triagem do Artigo 46.6 | 36f8355bd3d5 |
| 12 | 2026-08-11 | arquiteto | fase 2 do plano do brain | correcao | registra 334 entidades das linhagens PSQ, SHD, PRP e CCL na fase preparada, geradas por preparar-linhagem.js com corpo verbatim | 29824bb3000f |
| 13 | 2026-08-11 | arquiteto | fase 2 do plano do brain | correcao | transicao de 334 entidades de PSQ, SHD, PRP e CCL para validada, fundamentada na AUDITORIA-FASE-2: 334/334 verbatim, 334/334 digest, zero campo epistemologico atribuido | 31eef0040d1a |
| 14 | 2026-08-12 | arquiteto | OP-026 | correcao | renormalizacao de fim de linha em 12/ago: o digest anterior foi gravado quando o arquivo carregava CRLF herdado da origem legada, e o repositorio passou a guardar LF por .gitattributes; conteudo inalterado, so os bytes de quebra de linha | d2a3867f4140 |
| 15 | 2026-08-14 | arquiteto | rodadas automaticas de 13-14/ago | extensao | as rotinas integraram as linhagens CES, ICG e LGB pelo segundo ato de preparar-linhagem.js e acrescentaram as linhas de propriedade correspondentes, sem que o ato registrasse o historico | f0ffdb56739b |
| 16 | 2026-08-14 | revisor-integrador | T-024, preparar-linhagem.js aplicar por agente-1 | migracao | linhagem KUM integrada na fase 'preparada' por ato 2 do revisor-integrador (T-024): 2 entidades, KUM-01-TOPOLOGIA-P-ADICA-KUMMER e KUM-LOG-PESQUISA, com proveniencia reverificada contra o legado vivo antes de mover | f0ffdb56739b |
| 17 | 2026-08-14 | arquiteto | preparar-linhagem.js aplicar (T-021, T-022, T-023) | criacao | integracao de 24 entidades das linhagens CES, ICG e LGB na fase preparada | e29371097107 |
| 18 | undefined | arquiteto | recertificar.js obsidian/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em obsidian/brain/REGISTRY.md: cabecalho corrigido: Retracoes 9->13 (a secao 3 lista R-01..R-13 e o rodape ja dizia 13), Claims 77+->79, data 30/mai->20/jul (ultima alteracao real, por git) | 6da1173dcb46 |
| 19 | undefined | arquiteto | recertificar.js obsidian/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em obsidian/brain/REGISTRY.md: C-012 recebeu a convencao de retratacao (riscado, X, R-09): estava marcado confirmado enquanto o resumo do mesmo arquivo e a R-09 o declaravam retratado | b079eb2df8ba |
| 20 | undefined | agente-3 | preparar-linhagem.js aplicar --outbox research/tarefas/T-035/outbox | criacao | integracao de 1 entidade(s) na fase preparada: GEA-01-HIPOTESE-ESPECTRAL-ANEIS | 09b3b9ca7dae |
| 21 | undefined | agente-3 | preparar-linhagem.js aplicar --outbox research/tarefas/T-036/outbox | criacao | integracao de 1 entidade(s) na fase preparada: GRC-01-MODELO-RUIDO-K-CENTRAL | 5fca8b6a5d60 |
| 22 | undefined | agente-3 | preparar-linhagem.js aplicar --outbox research/tarefas/T-037/outbox | criacao | integracao de 4 entidade(s) na fase preparada: STV-PROVA-COMPOSICAO-J-2U-V1, STV-PROVA-FIBRAS-DISCRIMINANTE-AB-V1, STV-PROVA-MONOMIOS-T5-G1-G2-V1, STV-PROVA-MONOMIOS-T5-G3-V1 | aa5f84af16cc |
| 23 | undefined | agente-3 | preparar-linhagem.js aplicar --outbox research/tarefas/T-039/outbox | criacao | integracao de 70 entidade(s) na fase preparada: STV-NORMALIZACAO-C5-RED-TEAM, STV-METRICA-MOD7-T5-RESIDUAL, STV-ANOMALIA-MOD7-RED-TEAM, STV-RED-TEAM-CADEIA-SUMV-QP-J, STV-NORMALIZACAO-S512-C3-GAMMA-RED-TEAM, STV-GAMMA-SRG-RED-TEAM, STV-CANCELAMENTOS-RESIDUAIS-T5-LINEAR-RED-TEAM, STV-IDENTIDADES-RESIDUAIS-SRG-RED-TEAM, STV-PROVA-LOCAL-R5-R4-RED-TEAM, STV-PROVA-R5-R4-LEGENDRE-RED-TEAM, STV-ORBITAS-S3-UV-PAR-GRANDE-RED-TEAM, STV-ORBITAS-ANHARMONICAS-UV-PAR-GRANDE-RED-TEAM, STV-DECOMPOSICAO-NUCLEOS-X-PAR-GRANDE-RED-TEAM, STV-PROVA-SOMAS-DUPLAS-KERNEL-X-RED-TEAM, STV-METRICA-NAO-T5-ANOMALIA-MOD7-V1, STV-MAPA-COMPLEMENTO-512-MASKS-V1-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V2-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V3-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V4-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V5-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V6-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V7-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V8-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V9-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V10-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V11-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-V12-BETA, STV-MAPA-COMPLEMENTO-512-MASKS-FINAL-V1, STV-MAPA-RRRRR-VS-K5-V1-BETA, STV-MAPA-ESTRATOS-NAO-GLOBAIS-S1-309-V1, STV-REFINO-ORBITAS-RISCO-COMPLEMENTO-V1-BETA, STV-REFINO-ORBITAS-TRIANGULO-BORDAS-V1-BETA, STV-REFINO-L0-ASSINATURAS-21-31-V1-BETA, STV-REFINO-L0-ASSINATURA-41-V1-BETA, STV-REFINO-ASSINATURA-32-V1-BETA, STV-REFINO-ASSINATURA-22-V1-BETA, STV-REFINO-ASSINATURA-30-V1-BETA, STV-REFINO-ASSINATURA-11-V1-BETA, STV-REFINO-ASSINATURA-12-V1-BETA, STV-REFINO-ASSINATURA-51-V1-BETA, STV-REFINO-BORDAS-PURAS-20-40-V1-BETA, STV-REFINO-EXTREMOS-10-50-V1-BETA, STV-REFINO-SALDO-V12-11-MASKS-V1-BETA, STV-FORMULAS-QUADRATICAS-ANCORADAS-C4-GAMMA-V1, STV-FORMULAS-QUADRATICAS-INTERNAS-C4-GAMMA-V1, STV-FORMULAS-CUBICAS-TAMANHO48-C4-GAMMA-V1, STV-FORMULAS-CUBICAS-TAMANHO12-C4-GAMMA-V1, STV-FORMULAS-CUBICAS-TAMANHO24-C4-GAMMA-V1, STV-FORMULAS-QUARTICAS-TAMANHO24-C4-GAMMA-V1, STV-FORMULAS-QUARTICAS-TAMANHO48-C4-GAMMA-V1, STV-FORMULAS-QUARTICAS-TAMANHO12-C4-GAMMA-V1, STV-FORMULAS-QUINTICAS-TAMANHO24-C4-GAMMA-V1, STV-FORMULAS-QUINTICAS-TAMANHO12-C4-GAMMA-V1, STV-SUBTOTAL-CUBICO-FECHADO-C4-GAMMA-V1, STV-SUBTOTAL-QUARTICO-48-24-C4-GAMMA-V1, STV-SUBTOTAL-QUINTICO-TAMANHO48-C4-GAMMA-V1, STV-SUBTOTAL-QUINTICO-48-24-C4-GAMMA-V1, STV-SUBTOTAL-QUINTICO-48-24-12-C4-GAMMA-V1, STV-SUBTOTAL-SEXTICO-TAMANHO48-C4-GAMMA-V1, STV-SUBTOTAL-SEXTICO-TAMANHO24-C4-GAMMA-V1, STV-SUBTOTAL-SEXTICO-48-24-C4-GAMMA-V1, STV-SUBTOTAL-SEXTICO-48-24-12-C4-GAMMA-V1, STV-CLASSIFICACAO-CLASSES-SUPORTE-T5-LINEAR-V1-BETA, STV-CLASSIFICACAO-QUADRATICA-C4-GAMMA-V1, STV-CLASSIFICACAO-CUBICA-C4-GAMMA-V1, STV-CLASSIFICACAO-QUARTICA-C4-GAMMA-V1, STV-CLASSIFICACAO-QUINTICA-C4-GAMMA-V1, STV-CLASSIFICACAO-SEXTICA-C4-GAMMA-V1, STV-CLASSIFICACAO-SETIMA-C4-GAMMA-V1, STV-CLASSIFICACAO-EXCECOES-AGREGADOS-E7-V1 | 09d585272acb |
| 24 | undefined | arquiteto | recertificar.js obsidian/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em obsidian/brain/REGISTRY.md: C-073: expoente O(N^-1.5) trocado por O(N^-1.44) e densidade final 1.5% por 1.53%, medidos rodando o proprio script que a linha cita (alpha ~ 1.4359) | a8377e4cbfea |
| 25 | undefined | arquiteto | recertificar.js obsidian/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em obsidian/brain/REGISTRY.md: C-108: suporte trocado de 'razao ~1.09 constante em 4 escalas' para E(X) -> pi(X), medido em 9 escalas ate X=1e6 | 4070d3142037 |
| 26 | undefined | agente-3 | preparar-linhagem.js aplicar --outbox research/tarefas/T-041/outbox | criacao | integracao de 45 entidade(s) na fase preparada: STV-DOSSIE-C6, STV-STATUS-GLOBAL-POS-512, STV-SCHEDULER-PESQUISA, STV-PLANEJAMENTO-EXTRACAO-MAXIMA, STV-AUDITORIA-TAUTOLOGIA-C6-RESULTADO, STV-C6-PALEY-MODULAR-REPORT, STV-AUDITORIA-ACESSO-DICKSON-1935-T-D, STV-AUDITORIA-CAMERON-GOETHALS-SEIDEL-1978-SUBCONSTITU, STV-AUDITORIA-EVANS-PULHAM-SHEEHAN-1981, STV-AUDITORIA-PRECEDENCIA-FINAL-K5-C3-T5-PLANO, STV-AUDITORIA-SELBERG-DIXON-LEMA-J, STV-BUSCA-CAMADA-ESTRUTURAL-REGULARIDADE-SRG-2026-07-2, STV-BUSCA-CITACOES-EPS-CICLOTOMICAS-2026-07-23, STV-BUSCA-DICKSON-1935-CICLOTOMIA-ORDEM5, STV-BUSCA-EXTERNA-PRECEDENCIA-K5-C3-2026-07-23, STV-BUSCA-FORMULA-K4-G2Q-2026-07-27, STV-BUSCA-INTERSECOES-ORDEM4-PALEY-2026-07-23, STV-BUSCA-K4-G2Q-FOUR-CLIQUES-2026-07-27, STV-BUSCA-PAIRWISE-SQUARE-DIFFERENCES-2026-07-23, STV-BUSCA-TERMOS-SEM-NOTACAO-K4-G2Q-2026-07-28, STV-CONSOLIDACAO-PRECEDENCIA-K5-C3-T5-2026-07-28, STV-FICHAMENTO-BUCHAEV-TSFASMAN-2026-QR-LENGTH-4-5, STV-FICHAMENTO-ESTADO-DA-ARTE, STV-FICHAMENTO-EVANS-PULHAM-SHEEHAN-1981-K4, STV-FICHAMENTO-KOVACIKOVA-2018-INDUCED-SUBGRAPHS-SRG, STV-PRECEDENCIA-C5-T5, STV-TRANSCRICAO-CARLITZ-1956-EQUACAO-DIAGONAL, STV-TRANSCRICAO-DICKSON-1935-COMPOSITE-E20, STV-TRANSCRICAO-KATRE-RAJWADE-1985-ORDEM5, STV-TRANSCRICAO-KATRE-RAJWADE-1987-JACOBSTHAL-ORDEM4, STV-TRANSCRICAO-PARNAMI-AGRAWAL-RAJWADE-1982-AIJ-JACOB, STV-VARREDURA-CITACOES-ABLMP-K4-G2Q-2026-07-28, STV-H-001-GENUS2-A2-GOVERNS-W3, STV-H-002-GENUS2-A1-SUM-GOVERNS-W3, STV-AVANCOS, STV-DIARIO, STV-DIRECOES, STV-ESTADO-HISTORICO, STV-ESTADO, STV-FILA, STV-TEMPLATE-PROPOSTA, STV-B-001, STV-TEMPLATE-BRIEFING, STV-N-001, STV-TEMPLATE-NOTA | ab2a2ce97b45 |
| 27 | 2026-08-15 | arquiteto | recertificar.js obsidian/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em obsidian/brain/REGISTRY.md: nota de suspeicao em C-081 (OP-105) e no proximo passo O(log p) da F-03 | 4fc5da0b4eae |
| 28 | 2026-08-16 | arquiteto | recertificar.js obsidian/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em obsidian/brain/REGISTRY.md: nota de C-081 precisada: proveniencia executada e precedencia da cota atribuida a literatura | 8fc260d3ab68 |
| 29 | 2026-08-18 | agente-2 | preparar-linhagem.js aplicar --outbox research/tarefas/T-051/outbox | criacao | integracao de 22 entidade(s) na fase preparada: STV-AUDITORIA-AGREGADOS-CORRIGIDOS-TRIVIAIS-V1, STV-AUDITORIA-BETA-FRONTEIRA-DEGENERADA-3F2-U-V1, STV-AUDITORIA-BETA-ROTA-DIXON-GREENE-V1, STV-AUDITORIA-CANCELAMENTO-GRAU7-GRAU8-MULTI-PRIMOS-V1, STV-AUDITORIA-CANCELAMENTO-GRAU8-CAUDA-P41-V1, STV-AUDITORIA-CONGRUENCIA-CONTAGENS-PADROES-E7-E8-V1, STV-AUDITORIA-CONSTANCIA-ORBITAL-P41-SEM-BASELINE-GRAU, STV-AUDITORIA-FALHA-P41-SEM-BASELINE-GRAU7-V1, STV-AUDITORIA-PROMOCAO-S512-C3-K5-V1, STV-AUDITORIA-SPLIT-IRRED-SELBERG-J-V1, STV-AUDITORIA-VETOR-DOMINANTE-SEM-BASELINE-GRAU7-V1, STV-AUDITORIA-VETORES-RECORRENTES-SEM-BASELINE-GRAU7-V, STV-DIAGNOSTICO-NUCLEOS-RESIDUAIS-GRAU34-V1-BETA, STV-DIAGNOSTICO-QUINTICAS-TAMANHO48-C4-GAMMA-V1, STV-DIAGNOSTICO-SETIMAS-TAMANHO12-C4-GAMMA-V1, STV-DIAGNOSTICO-SETIMAS-TAMANHO24-C4-GAMMA-V1, STV-DIAGNOSTICO-SETIMAS-TAMANHO48-C4-GAMMA-V1, STV-DIAGNOSTICO-SETIMAS-TAMANHO8-C4-GAMMA-V1, STV-DIAGNOSTICO-SEXTICAS-PEQUENAS-C4-GAMMA-V1, STV-DIAGNOSTICO-SEXTICAS-TAMANHO12-C4-GAMMA-V1, STV-DIAGNOSTICO-SEXTICAS-TAMANHO24-C4-GAMMA-V1, STV-DIAGNOSTICO-TRACO-CUBICO-REPRESENTANTE-LEGENDRE-V1 | ab22c98b3c48 |
| 30 | 2026-08-18 | arquiteto | manual | correcao | rename obsidian/ -> legacy/ (commit 425706c) sem atualizacao de referencias: caminho reescrito com destino conferido arquivo a arquivo, 0 sem destino. Conteudo inalterado, so o prefixo. OP-170 | 4e115eae6c17 |
| 31 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em legacy/brain/REGISTRY.md: as celulas Evidencia de C-020 e o enunciado de C-043 foram reescritos para fechar o achado 1 de RC-C-020 (evidencia era a frase '3 frentes unificadas', sem artefato, com o .cpp e a saida existindo em disco desde maio) e o achado 1 de RC-C-043 (o -0.034 era o limite do ajuste de 10 pontos, +0.034148, com o sinal invertido); nenhuma outra linha do REGISTRY foi tocada | 36d1dc379fbd |
| 32 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em legacy/brain/REGISTRY.md: C-097 foi dividido em C-097 (equivalencia) e C-112 (barreira espectral, no_go) pelo achado 1 de RC-C-097, depois que o passo 1 do menor conserto mediu a barreira como resultado proprio e nao corolario; o REGISTRY mudou por essa divisao e pelas duas linhas ja recertificadas nesta mesma rodada | 130ccb3ac16d |
| 33 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, a pedido do dono, 2026-08-25 | migracao | as quatro entidades SRC-BRAIN estavam em fase legado com a coluna Destino vazia, isto e, com o conteudo existindo apenas dentro de legacy/: transcritas verbatim para research/linhagens/src/ e movidas para preparada, que e o passo 2 do protocolo de migracao de entidade e nao atribui nenhum campo epistemologico | 76dd26b050df |
| 34 | 2026-08-26 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | migracao | a coluna Origem legada apontava para dentro de legacy/ e propriedade.js exige que o arquivo apontado exista e bata com o hash_legado em toda fase, o que tornava a pasta inexcluivel para sempre e independente de fase: as 547 origens distintas foram copiadas byte a byte para fontes-legadas/ na raiz, com o sha256 de cada copia reconferido no disco contra o hash registrado, e as 630 linhas re-apontadas para la; a regra nao foi afrouxada, os bytes que ela confere e que mudaram de lugar | cb3b4fc9c5a5 |
| 35 | 2026-08-31 | arquiteto | OP-417 | correcao | OP-417: o ledger enumerava duas fases sem requisitos e zero entidades as usavam; removidas para que somente migrada autorize research como origem atual | 8b564d421c1e |
| 36 | 2026-08-31 | executor | OP-210, conserto real em 2026-08-31 | correcao | OP-210: declarado o limite do baseline git (91101954, 14/jul/2026) para artefatos legado datados antes disso, confirmado nos dois .js de ramsey_paley_clique citados por C-076/C-078/C-081 | 3aa7ad8aa3ff |
| 37 | 2026-09-11 | zelador | Z-072, agente-2 | correcao | migrar.js prepare-claim gravava propriedade.md sem appendHistory: o commit cbb821fd (2026-09-06, carimbos 11:14:57-58) inseriu 5 linhas preparada (C-043, C-092, C-093, C-094, C-112) sem entrada, e o digest divergia da #36 desde entao. Conferido: cbb821fd^ tem digest 3aa7ad8aa3ff, igual a #36, e o diff ate HEAD sao exatamente essas 5 linhas. Nenhuma celula alterada agora; so o registro que faltava. A ferramenta passou a chamar appendHistory em prepare-claim e prepare-retraction | 00803c02c067 |

## research/oportunidades/OP-026-45-hashes-do-legado-certificam-bytes-que-o-git-nunca-armazen.md

---
id: OP-026
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: encerrada
origem: merge para main em 12/ago, que reexpos a arvore de trabalho
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-026 — 45 hashes do legado certificam bytes que o git nunca armazenou

## Oportunidade

`research/migracao/propriedade.md` carrega **461** hashes de origem legada. Medido em
12/ago, arquivo por arquivo, contra as tres formas possiveis:

| forma | batem |
|---|--:|
| conteudo em **LF** | **416** |
| conteudo em **CRLF** | 42 |
| nenhuma das duas | 3 |

E o teste decisivo: **os blobs do git batem exatamente os mesmos 416.** Os 45 restantes
foram gravados contra bytes que **o repositorio nunca armazenou** — um estado transitorio
da arvore de trabalho, de antes do versionamento (o primeiro commit e de 14/jul; os
hashes sao de 05 a 11/ago, mas os arquivos legados datam de maio).

**Nenhuma configuracao de fim de linha reproduz os 461.** Com `eol=lf` batem 416 e falham
45; com `eol=crlf` batem 42 e falham 419. Nao e escolha de politica: e um estado que nao
existe mais em lugar nenhum.

Ate 12/ago isso era **latente**: a arvore de trabalho ainda continha o estado misto
original porque nunca tinha sido reescrita por um checkout. O merge para `main` reescreveu
tudo e tornou o defeito visivel. **Qualquer pessoa que clonasse o repositorio teria visto
os 45 na primeira execucao do preflight.**

## Por que vale

Sao os hashes que **certificam** a origem legada de 374 entidades — a base sobre a qual a
fase `preparada` afirma ter transcrito verbatim. Um hash que nao se reproduz nao certifica
nada: nao da para distinguir *"o arquivo mudou"* de *"o hash foi gravado contra outra
coisa"*.

E o custo operacional e imediato: **o preflight esta vermelho**, e ele roda a cada rodada
do fluxo. Enquanto durar, todo agente vai ler 44 erros que nao sao dele e a `§6` do
`DESPERTAR.md` manda registrar e nao consertar o que nao e da rodada — ou seja, o ruido
se repete indefinidamente.

## Custo estimado

Baixo em execucao, e a decisao e que pesa. Duas saidas, e a escolha e do dono porque mexe
em registro de procedencia:

- **(a) regravar os 45** a partir do conteudo que o git de fato guarda, com anotacao dizendo
  que o valor anterior certificava um estado nao reproduzivel. Restaura a verificabilidade
  e mantem a promessa do campo; o custo e admitir por escrito que 45 certificacoes valiam
  menos do que pareciam;
- **(b) marcar os 45 como nao verificaveis**, deixando o hash antigo intacto e acrescentando
  coluna ou nota de estado. Preserva o registro historico ao pe da letra; o custo e o
  preflight seguir vermelho, ou ganhar uma excecao — e excecao em validador e o comeco de
  validador que ninguem le.

Os **3 que nao batem em nenhuma forma** sao caso proprio dentro de qualquer das duas: nao
e questao de fim de linha, o conteudo mudou de verdade ou o hash foi mal gravado.

## Critério de morte

A medicao ja esta feita e e reproduzivel: para cada linha com `hash_legado`, comparar o
sha256 do arquivo em LF, em CRLF, e do blob (`git show HEAD:<caminho>`).

Se a releitura mostrar que os 45 batem sob **alguma** forma que eu nao testei — normalizacao
unicode, BOM, whitespace final —, entao existe politica que reproduz os 461, a tarefa falha
pelo proprio criterio, e o conserto e de configuracao e nao de registro.

## Busca de duplicata

O aviso de `propriedade.md:26` que aparecia antes do merge e outro: aquele e da fase
`legado`, onde o hash e marco de snapshot e nao invariante vivo, e o validador o trata como
aviso de proposito. Estes 45 sao erro, em fases `preparada` e `validada`. Busquei `hash`,
`CRLF` e `propriedade` em `research/oportunidades/*.md`: nenhuma ocorrencia.

## Decisão

**Decidida pelo dono em 2026-08-12: saida (a), com os 3 separados.**

Os **42** de artefato de fim de linha foram regravados sem ressalva. Os **3** que nao eram
artefato ficaram nomeados um a um em `research/migracao/propriedade.md`, secao *Regravacao de
2026-08-12*:

- `SRC-BRAIN-ROADMAP` — mudou de verdade, 4 commits desde o baseline; fase `legado`, onde o
  hash e marco de snapshot e nao invariante vivo. Era o unico aviso que o preflight ja dava
  antes do merge;
- `PSQ-DESCOBERTA-PISO-PI2-2026-05-15` e `SHD-SPOKE-BIT-ORIGINAL` — o valor anterior nao
  correspondia a **nenhuma** das 8 formas testadas (LF, CRLF, com e sem BOM, NFC, NFD, o
  destino preparado, o destino sem cabecalho), e os arquivos so aparecem no commit inicial e
  nunca mudaram. **Os hashes foram gravados errados na origem** — certificacao falsa desde o
  dia em que foi escrita.

Do outro lado, 45 documentos de `research/linhagens/` tinham o mesmo defeito espelhado: foram
preparados carregando CRLF herdado da origem, e seus `.log.md` registraram esse digest. Como
`.log.md` e append-only, a correcao entrou como **entrada nova** em cada um, nunca por
reescrita.

Estado final: **461 de 461 hashes legados batem**, preflight sem aviso algum, 37/37 testes.

O que isto NAO conserta, e esta escrito no proprio manifesto: hash regravado certifica o
conteudo de hoje, nao prova que o conteudo de maio era esse. Para os dois ultimos, regravar
torna o registro verdadeiro daqui para a frente sem recuperar o que se perdeu.

## research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md

---
id: OP-414
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: decisao do dono, 2026-08-25: o alvo e excluir legacy/, nao remendar as referencias
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-27
---

# OP-414 — o alvo declarado passa a ser EXCLUIR legacy/, e a distancia medida ate poder excluir e 0 de 630 entidades em migrada, 2.777 arquivos nao-.md fora de qualquer inventario, e 19 consumidores vivos alem do server.js que serve o app inteiro de dentro do legado

## Oportunidade

`legacy/` pode deixar de existir no repositorio sem que nenhuma autoridade se perca — e hoje
nao pode. Este registro declara o alvo e mede a distancia ate ele. Ele **nao** propoe apagar
agora, e **nao** substitui [[research/migracao/PLANO-BRAIN.md]]: declara o destino que aquele
plano nao declara.

O que muda de direcao: ate aqui todo achado sobre o legado propunha **fazer as referencias
funcionarem** (`OP-170`, `OP-186`, `OP-262`, `OP-279`, `OP-317`, e as duas direcoes de custo
de `OP-233`). O alvo agora e o oposto — **sair** do legado, nao remendar o caminho ate ele.
Quem for escrever tarefa a partir de qualquer OP sobre `obsidian/` precisa saber disso antes
de escolher o conserto.

## Por que vale

Enquanto as duas arvores forem autoritativas ao mesmo tempo, o repositorio esta no dual-write
que [[research/MANIFESTO.md]] e [[research/governanca/PROTOCOLO-DE-CONVIVENCIA.md]] proibem —
e a proibicao nao e teorica: `research/migracao/pendencias.md` fecha dizendo, em texto,
*"`obsidian/` continua autoritativo"*.

E o passivo **cresce**. A medicao de 2026-08-25 registrada em `OP-233` mostrou oito
oportunidades **ja abertas** ganhando citacao ao prefixo morto dentro de uma hora, com o total
de abertas parado: cada rodada que registra achado sobre o legado reescreve o endereco que
depois vai precisar ser desfeito.

Ordem de grandeza do que esta parado do outro lado: `legacy/` tem **4.043 arquivos** e **1,2 GB**.

## Custo estimado

Alto, e a decomposicao importa mais que o total: sao quatro frentes independentes, e tres delas
ja tem dono documental. Nao e trabalho de uma sessao.

**Frente 1 — autoridade.** `research/migracao/propriedade.md` registra **630 entidades**:
374 `validada`, 252 `preparada`, 4 `legado`, e **0 `migrada`**. `validada` certifica que a
copia e fiel; so `migrada` transfere autoridade
([[research/governanca/protocolos/migracao-entidade.md]] §"O que cada fase exige"). A barra por
entidade e a de `DEC-004` §3 com a condicao 3 substituida por `DEC-005`: artefato regenerivel,
nenhum parecer bloqueante aberto, um parecer de merito do `revisor-critico`, e conformidade do
`revisor-integrador`. Hoje ha **9 entidades bloqueadas** — `node research/ferramentas/revisao-critica.js bloqueios`.

**Frente 2 — inventario.** O inventario de migracao cobre so os `.md`: **1.266** dos 4.043
arquivos. Os outros **2.777** nunca foram inventariados — 758 `.py`, 430 `.js`, 411 `.txt`,
321 `.cpp`, 123 `.json`, 101 `.csv`, 49 `.c`, 36 `.pdf`, 32 `.tex`. E o codigo que produziu os
numeros dos claims. Ja registrado por `OP-073`, que continua valendo por si.

**Frente 3 — consumidores dentro de `research/`.** Sete ferramentas leem `legacy/`
(`montar-contexto.js`, `validar.js`, `planejar.js`, `propor.js`, `recertificar.js`,
`auditar-escala.js`, `projetar-espinha.js`) e dez normas vivas apontam para la, incluindo
`DESPERTAR.md`, `PAPEIS.md` e quatro arquivos de papel.

**Frente 4 — consumidores fora de `research/`.** `server.js` serve o aplicativo **inteiro** de
dentro do legado: `caminhoLegado()` de `lib/legado.js` resolve a raiz e as rotas entregam
`index.html` e o resto de dentro dela. Tambem `brain.js` e `test/brain-file-backend.test.js`.
Esta frente ja estava nomeada em `PLANO-BRAIN.md` §Fase 4, item 15 — *"enquanto o frontend ler
`obsidian/brain/`, marcar algo como `migrada` cria o dual-write que a arquitetura proibe. Isso
e trabalho de engenharia que ninguem comecou"*. Continua sem comecar.

A ordem recomendada ja existe e nao e deste registro reescrever: `PLANO-BRAIN.md` §8.

## Critério de morte

Duas medicoes, e qualquer uma derruba este registro na forma em que ele esta escrito.

1. **A frente 4 e menor do que este texto afirma.** Num worktree descartavel, mover `legacy/`
   para fora da arvore e rodar `npm run research:preflight` e `npm test`. Se ambos passarem,
   as frentes 3 e 4 nao sao bloqueio de exclusao e sim de leitura sob demanda, e o programa
   encolhe. Medicao barata — **executada em 2026-08-25**, resultado na secao seguinte.
2. **A frente 1 nao e por entidade.** Se o `revisor-integrador` estabelecer que a autoridade
   pode ser transferida em **bloco** — um congelamento unico do legado por digest mais
   projecao — em vez de entidade a entidade pela fase `migrada`, entao as 630 entidades deixam
   de ser caminho critico e o custo cai de anos para semanas. **Investigado em 2026-08-25** —
   ver secao propria: o bloco esta proibido pela §4 do `PROTOCOLO-DE-CONVIVENCIA`, e a
   pergunta que sobrou nao e essa.

**O que este registro NAO pode virar:** tarefa que apague qualquer coisa. Nenhuma tarefa
derivada daqui exclui arquivo antes de as quatro frentes fecharem, e a exclusao em si e ato do
dono.

## Resultado do critério de morte 1 — executado em 2026-08-25

Par de controle num clone local descartavel (`git clone --local`), mesma arvore, duas
execucoes. A unica diferenca entre elas e a presenca de `legacy/`.

| execucao | `npm run research:preflight` | `npm test` |
|---|---|---|
| **com `legacy/`** (controle) | PASSOU, saida 0 | saida 0 — 129 testes, 129 `pass`, 0 `fail` |
| **sem `legacy/`** | FALHOU, saida 1, **700 erros** | saida 1 — 102 testes, 90 `pass`, **12 `fail`** |

Os 700 erros, por familia:

| familia | quantos | onde |
|---|--:|---|
| `origem legada nao existe` | 630 | `research/migracao/propriedade.md` — uma por entidade |
| `Wikilink nao resolvido` apontando para `legacy/brain/REGISTRY.md` | 70 | `research/evidencias/brain/C-*/evidencia.md` |

**E o mesmo 700 de `OP-170`.** Aquela oportunidade mediu, quando o rename `obsidian/` ->
`legacy/` entrou fora do rito, exatamente as mesmas duas familias com os mesmos numeros — 630
e 70. Renomear o legado e apagar o legado produzem o **mesmo conjunto de falhas**: o validador
tem 700 dependencias duras da arvore legada, e o nome dela nao importa. Isso reduz a frente 3
a uma lista fechada e contavel, o que e uma boa noticia — mas nao a elimina.

**Nos testes, 27 testes nao falham: eles somem.** De 129 para 102, porque tres dos sete
arquivos que o `npm test` executa moram dentro do legado —
`legacy/labs/_governanca/tests/lease-lock.test.js`, `ledger-operacional.test.js` e
`template_contract.test.js`. Os 12 `fail` restantes vem de `test/registry-parser.test.js`,
que invoca `legacy/scripts/validate_registry.js` como subprocesso. Ha ainda 13 scripts
`legado:*` em `package.json` apontando para dentro de `legacy/`.

**Ruido controlado.** As 172 linhas `mudou fora do protocolo — digest nao bate` aparecem nas
**duas** execucoes: sao artefato do checkout novo do clone (fim de linha), o mesmo efeito que
`OP-026` descreveu em 12/ago. Nao entram na conta dos 700.

**Veredito: o criterio de morte 1 NAO foi atingido.** As frentes 3 e 4 sao bloqueio real de
exclusao, e nao leitura sob demanda. O programa nao encolhe por aqui. O criterio de morte 2
foi investigado logo em seguida, na secao abaixo.

## Investigação do critério de morte 2 — 2026-08-25

O criterio 2 foi escrito como *"transferencia em bloco: um congelamento unico do legado por
digest"*. Levantadas as normas, ele **nao pode existir nessa forma** — e existe uma forma
vizinha que a norma ja autoriza.

**1. O bloco esta proibido, e por texto explicito.**
[[research/governanca/PROTOCOLO-DE-CONVIVENCIA.md]] §4: *"A unidade de corte e uma
linhagem/tarefa fechada, **nunca o repositorio inteiro**."* Nao e questao aberta; e norma
vigente. O criterio 2, como escrito, esta morto.

**2. Mas a unidade que a norma nomeia nao e a entidade — e a linhagem.** As 630 entidades de
`research/migracao/propriedade.md` ja estao distribuidas em 14 linhagens mais 87 registros
fora de qualquer linhagem:

| linhagem | entidades | fase |
|---|--:|---|
| `ccl` | 197 | `validada` |
| `stv` | 141 | `preparada` |
| `psq` | 90 | `validada` |
| (fora de linhagem) | 87 | 83 `preparada`, 4 `legado` |
| `shd` | 35 | `validada` |
| `ipr` | 28 | `validada` |
| `ces` | 13 | `preparada` |
| `prp` | 12 | `validada` |
| `icg` | 8 | `preparada` |
| `mer` | 7 | `validada` |
| `ctb` | 5 | `validada` |
| `lgb` | 3 | `preparada` |
| `kum` | 2 | `preparada` |
| `gea`, `grc` | 1 cada | `preparada` |

**3. Nenhuma linhagem mistura fase.** Cada uma das 14 esta inteiramente numa unica fase. Isso
nao foi declarado em lugar nenhum — e o que a tabela mostra quando se agrupa por destino. Sete
linhagens concentram **as 374 `validada`**: `ccl` 197, `psq` 90, `shd` 35, `ipr` 28, `prp` 12,
`mer` 7, `ctb` 5. Na pratica, a linhagem **ja e** a unidade de trabalho.

**4. A contradicao que ninguem reconciliou.**
[[research/governanca/protocolos/migracao-entidade.md]] chama-se "Migracao de uma entidade" e
manda no passo 6 *"mudar em uma unica alteracao para `migrada`"*; `DEC-004` §3 fala em parecer
bloqueante *"contra a entidade"*. Os dois escrevem a barra **por entidade**.
`PROTOCOLO-DE-CONVIVENCIA` §4 fixa a unidade de corte **por linhagem**. Nenhum documento
reconcilia os dois, e a diferenca entre as duas leituras e o tamanho da frente 1: **630 atos
ou 15**.

**5. A fase orfa.** `legado_projetado` aparece na enumeracao em
`PROTOCOLO-DE-CONVIVENCIA.md:36`, `propriedade.md:16` e `:683`, e
`papeis/montador-contexto.md:26`, e **quatro ferramentas** ja a tratam como
`research/`-autoritativa — `projetar.js:77` e `:200`, `propriedade.js:107`, `validar.js:457`.
A tabela "O que cada fase exige" de `migracao-entidade.md` tem tres linhas — `preparada`,
`validada`, `migrada` — e `legado_projetado` **nao esta nela**. Nenhuma norma diz o que ela
exige nem quem a concede, e **zero entidades** estao nela. E uma porta construida, ligada aos
consumidores, e sem fechadura escrita. O passo 7 do mesmo protocolo — *"gerar o legado somente
como projecao, entao encerrar consumidores antigos"* — descreve o que ela provavelmente
deveria significar, mas descrever nao e definir barra.

**As tres perguntas para o `revisor-integrador`**, nesta ordem:

1. A barra de `DEC-004` §3 com a emenda de `DEC-005` aplica-se **por entidade** ou **por
   linhagem fechada**? Se por linhagem, a frente 1 cai de 630 atos para 15.
2. O que a fase `legado_projetado` exige, e quem a concede? Ela ja transfere autoridade em
   quatro ferramentas sem barra escrita em norma nenhuma. **Esta pergunta saiu daqui e virou
   `OP-417`**, com objeto proprio e criterio de morte proprio — quem responder, responde la;
   este registro so consome a resposta.
3. Quais das sete linhagens `validada` (`ccl`, `psq`, `shd`, `ipr`, `prp`, `mer`, `ctb` — 374
   entidades) satisfazem os sete requisitos de `PROTOCOLO-DE-CONVIVENCIA` §4 como linhagem
   fechada, e quais podem cortar hoje?

**O que esta investigacao NAO estabelece.** Nenhuma das tres respostas. Levantar norma nao e
decidir, e a decisao nao e deste papel. O que mudou e que a pergunta deixou de ser *"da para
fazer em bloco?"* — que a §4 ja respondeu com nao — e passou a ser *"a unidade e a entidade ou
a linhagem?"*, que ninguem tinha perguntado e que vale um fator de 42 no custo da frente 1.

> **Esta secao esta ERRADA no ponto central, e a correcao esta na secao seguinte.** Nao ha
> contradicao entre as duas normas: elas falam de eixos diferentes. O "fator de 42" nao
> existe. O texto fica como foi escrito, e a correcao vem como registro novo.

## Correção de 2026-08-25 — o erro de categoria da seção anterior

A secao acima afirma que `migracao-entidade.md`/`DEC-004` e `PROTOCOLO-DE-CONVIVENCIA` §4 se
contradizem sobre a unidade da barra, e que reconcilia-los valeria um fator de 42 no custo.
**As duas afirmacoes sao falsas**, e a segunda so existia por causa da primeira.

**As normas nao se contradizem: falam de eixos diferentes.**

- `PROTOCOLO-DE-CONVIVENCIA.md:26` abre a secao **"2. Um fluxo por entidade"**, e a linha 28
  diz: *"Uma entidade migra integralmente para o fluxo novo ou permanece no legado."* O
  proprio protocolo ja nomeia a unidade de **autoridade**, e ela e a entidade.
- `PROTOCOLO-DE-CONVIVENCIA.md:52` diz que *"a unidade de **corte** e uma linhagem/tarefa
  fechada"*, e os sete requisitos das linhas 54-60 sao **todos operacionais**: nenhuma tarefa
  em execucao, legado congelado, bundle gerado, aliases resolvidos, escritor canonico nomeado,
  rollback definido, projecoes marcadas. Nenhum deles menciona `tipo_enunciado`, `rigor`,
  parecer de merito ou artefato regenerivel — o vocabulario inteiro da barra de promocao esta
  ausente da secao.

Corte responde *"o encanamento desta fatia pode parar de depender do legado?"*. A barra
responde *"este documento pode ser fonte de autoridade?"*. A secao anterior tratou as duas
como a mesma variavel. Isso e erro de categoria, e a "contradicao que ninguem reconciliou" nao
existia — nao ha dois textos sobre o mesmo objeto discordando.

**A leitura corrigida.** A unidade de **julgamento** e a entidade, sempre: `migracao-entidade.md:49`
exige *"classificacao canonica atribuida por revisor, com a evidencia de **cada** atribuicao"*, e
"cada" nao sobrevive a leitura coletiva. A unidade de **artefato** — quantos documentos de
parecer se escreve — pode ser a linhagem, porque o sistema ja aceita essa forma: `alvoCobre` e
`partirId` em `revisao-critica.js:60-78` fazem um parecer de faixa (`T-008..T-015`) contar para
todas as tarefas que ele nomeia. **Mas a faixa so casa IDs terminados em digito com prefixo
comum**, e boa parte dos IDs de linhagem nao e assim — `IPR-COMPILADO-LITERATURA`,
`CTB-ANALISE-CUN`, `CCL-ONDE-ESTA-O-PADRAO`. Para esses, o mecanismo de lote nao alcanca hoje.

**Lote no documento, nunca lote no julgamento.** `AUDITORIA-FASE-2.md` e o precedente exato, e
prova o lado certo: um documento, um ator, 334 entidades — e a verificacao contada **linha a
linha** na tabela das linhas 22-29. Um artefato, 334 julgamentos. Nao um julgamento cobrindo
334.

**O custo real da frente 1**, entao: **374 julgamentos**, possivelmente empacotados em 7
documentos de parecer mais 7 atos de conformidade. Nao 14. O ganho do lote e de escrita e de
rito, nao de leitura.

**Achado colateral, e ele reforca a `OP-417`.** `validar.js:445-462` (`validateCriticalReviews`)
so barra `migrada` quando ha **parecer bloqueante aberto** — a condicao 2. Ele nao confere que
o parecer de merito exista, nem que a conformidade exista, nem o artefato regenerivel. Ou seja:
uma promocao a `migrada` sem C1, C3 e C4 **passaria no portao hoje**. Era exatamente a previsao
declarada no criterio de morte de `OP-417`, e aqui ela ganha uma segunda confirmacao por outro
caminho.

**Procedencia desta correcao, e o limite dela.** A leitura acima foi produzida a pedido do dono
em 2026-08-25, por dois leitores independentes postos em oposicao — um no papel de
`revisor-integrador` e um instruido a refutar —, e os dois convergiram no ponto central. Mas
**nenhum dos dois e ator registrado deste fluxo**: nao tem lease, nao consta de evento, e o que
produziram nao esta em `research/revisoes/`. Portanto esta correcao **nao e** a condicao 3 nem
a condicao 4 de `DEC-004` §3, e nao conta como parecer para entidade nenhuma. Ela corrige um
erro de leitura desta oportunidade, e nada mais. Quem for enactar refaz o ato dentro do fluxo.

## Execução de 2026-08-25 — o que foi liberado, o que foi preservado, e a única parede que restou

A pedido do dono, a frente de liberação foi executada. Medição por par de controle em clone
descartável, com `legacy/` removido: **700 erros antes, 631 depois**.

### O que foi preservado (o conteúdo que a exclusão perderia)

Quatro entidades do manifesto estavam em fase `legado` **com a coluna `Destino` vazia** — isto
é, o conteúdo existia apenas dentro de `legacy/` e apagar a pasta o perderia. Transcritas
verbatim para `research/linhagens/src/`, com digest no cabeçalho, e movidas para `preparada`
(passo 2 do protocolo; nenhum campo epistemológico atribuído):

| entidade | origem | bytes |
|---|---|--:|
| `SRC-BRAIN-REGISTRY` | `legacy/brain/REGISTRY.md` | 35.690 |
| `SRC-BRAIN-RETRACTIONS` | `legacy/brain/.research/RETRACTIONS.md` | 2.593 |
| `SRC-BRAIN-ROADMAP` | `legacy/brain/ROADMAP.md` | 119.992 |
| `SRC-BRAIN-STATE` | `legacy/brain/.research/STATE.md` | 3.326 |

**Mais um instantâneo que não estava em lugar nenhum.** 69 dos 70 dossiês de
`research/evidencias/brain/` declaram como fonte da sua evidência o `REGISTRY.md` no digest
`036c032f…`. Essa versão **não existe na árvore de trabalho** — o arquivo vivo tem digest
`c11f467a…`. Ela sobrevivia apenas como blob do commit `01301a2` (2026-07-20). Recuperada e
preservada como `SRC-BRAIN-REGISTRY-036C032F`, com o digest reconferido byte a byte.

Ou seja: **69 pinos de evidência já estavam quebrados com o `legacy/` presente**, e ninguém
tinha medido isso.

### O que foi liberado

Os 73 dossiês de evidência foram re-apontados, cada um para a versão que ele próprio fixa pelo
digest — 69 para o instantâneo `036c032f`, 1 para a versão atual, 3 sem digest declarado para a
atual. Histórico registrado em cada um. **Os 70 erros de wikilink caíram para zero.**

### A parede: `propriedade.js:139-142`

```js
if (record.origem_legada && record.hash_legado) {
  const legacy = resolveInside(projectRoot, record.origem_legada);
  if (!fs.existsSync(legacy)) issues.push(`${prefix}: origem legada nao existe`);
```

**A regra não olha a fase.** Ela dispara sempre que `origem_legada` está declarada, e as 630
linhas do manifesto a declaram. Consequência que ninguém tinha escrito: **carimbar as entidades
como `migrada` não libera nada** — os 630 erros apareceriam do mesmo jeito. Não existe caminho
por fase que torne `legacy/` apagável.

E isso é uma divergência entre norma e código, não uma decisão de projeto:

- `PROTOCOLO-DE-CONVIVENCIA` §2 e `migracao-entidade.md` passos 6 e 7 dizem que a partir de
  `migrada` o legado deixa de ser autoritativo e passa a ser **projeção**, com os consumidores
  antigos encerrados;
- `propriedade.md` §"Regras da tabela" diz que o `Hash legado` existe para governar a migração e
  detectar deriva **durante** ela;
- o código exige o arquivo em **toda** fase, inclusive depois que a norma já o declarou não
  autoritativo.

**O conserto é de uma linha**, e a evidência para autorizá-lo já está medida: as 630 origens
foram conferidas nesta rodada e **630/630 hashes batem** contra o registrado — o corpus legado
está íntegro e integralmente representado em `research/` (543 dossiês contêm o original verbatim,
83 são dossiês de evidência derivados, e as 4 fontes-núcleo acima foram preservadas agora).

Mexer em `propriedade.js` muda o que o portão exige, e por isso não foi feito nesta rodada.

### Resíduo do lado da aplicação, medido

| item | situação |
|---|---|
| `npm test` | 3 dos 7 arquivos de teste **moram dentro** de `legacy/labs/_governanca/tests/` |
| `package.json` | 13 scripts `legado:*` apontam para dentro de `legacy/` |
| `server.js` | serve o app inteiro de `legacy/` via `caminhoLegado()` de `lib/legado.js`; a rota pública `/brain/` depende disso |

**Dois desses três itens não são bloqueio, e vale registrar por quê.** Os 3 testes exercitam
`lease-lock.js` e `ledger-operacional.js`, que foram procurados na árvore inteira e existem
**apenas** dentro de `legacy/labs/_governanca/ferramentas/`. Os 13 scripts `legado:*` invocam
código na mesma condição. Ou seja: código e teste morrem juntos, e não há nada a migrar — o
custo é uma edição de `package.json` no dia da exclusão, não um trabalho de portabilidade.
Retirá-los agora seria reduzir a cobertura de código que ainda existe.

O `server.js` é o único consumidor de verdade: ele serve o aplicativo inteiro de dentro do
legado, e a rota pública `/brain/` depende disso. Esse exige decisão sobre o que passa a ser
servido.

### O `server.js`, medido: o visualizador morre junto com o vault

Três rotas leem o legado, e foram rastreadas até o fim:

| rota | serve |
|---|---|
| `/brain`, `/brain/` | `legacy/index.html` — 37 KB |
| `/brain/*` | qualquer arquivo sob `legacy/` |
| `/notas/*` | `legacy/brain/` — 1.293 arquivos |
| `/api/brain/*` | `brain.js`, com `BRAIN_DIR = caminhoLegado(__dirname, "brain")` |

**O único chamador dessas rotas em todo o repositório é o próprio `server.js`.** Varredura por
`/brain` e `/notas/` fora de `legacy/` e de `node_modules/` não devolve nenhum arquivo em
`public/`, `frontend/` ou qualquer outro lugar. E `legacy/index.html` é um visualizador
autocontido — `<title>Segundo Cérebro — Laboratório de Pesquisa</title>` —, enquanto o
aplicativo atual tem a própria entrada em `public/index.html`.

Ou seja: a dependência da aplicação não é uma integração, é **um visualizador do vault antigo**.
Ele deixa de ter o que mostrar quando o vault sai, e nada no app vivo quebra junto. A decisão
que parecia produto é, medida, remoção de três rotas mais uma constante em `brain.js`.

### A aplicação foi liberada nesta rodada

As três rotas saíram de `server.js`, com o motivo e a medição registrados no próprio arquivo.
`obsidianDir` e o `require` de `lib/legado` saíram junto: **`server.js` não lê mais nada da
árvore legada** — a única ocorrência da palavra é o comentário que explica a remoção.

Em `brain.js`, `AUTHORITATIVE_FILES` e `MIGRATION_TASK` anunciavam ao cliente caminhos sob
`legacy/brain/`. Passaram a apontar para as cópias preservadas em `research/linhagens/src/` e
para esta oportunidade. `BRAIN_DIR` ficou de propósito: `scanMarkdown` já guarda com
`existsSync`, então com a pasta ausente o backend devolve lista vazia em vez de quebrar — é a
última linha a sair, no dia da exclusão.

Verificado depois da mudança, com o legado ainda presente: `npm test` **144/144**,
`research:preflight` **PASSOU com 3.942 documentos**.

E o par de controle, com `legacy/` removido:

| medição | antes | agora |
|---|--:|--:|
| erros do validador | 700 | **630** |
| famílias de erro | 2 | **1** |

Os 630 restantes são **uma única família, de uma única regra**. Não há mais nada disperso.

### Os 630: resolvidos sem afrouxar a regra

A primeira leitura concluiu que só uma mudança em `propriedade.js:142` liberaria os 630, e que
carimbar `migrada` não liberaria nada. A segunda parte segue verdadeira. A primeira estava
errada, e o caminho certo não exigia tocar na regra.

A regra pede duas coisas: que a `origem_legada` **exista** e que o `sha256` dela **bata** com o
`hash_legado`. Nada nela exige que o arquivo esteja dentro de `legacy/`. Então as 547 origens
distintas foram copiadas **byte a byte** para `fontes-legadas/` na raiz do projeto, com o
`sha256` de cada cópia reconferido no disco contra o registrado, e as 630 linhas do manifesto
re-apontadas para lá.

**A verificação não foi enfraquecida — os bytes que ela confere mudaram de lugar.** Mesmo
digest, mesma comparação, mesmo erro se alguém alterar um caractere.

Custo: 4,01 MB, contra os 1,2 GB de `legacy/`.

A pasta ficou fora de `research/` de propósito: `validar.js` varre `research/` e exigiria front
matter de cada arquivo, o que quebraria cópias verbatim. `resolveInside` aceita qualquer caminho
dentro do projeto, então a raiz serve.

### O último elo: `lib/legado.js`

`caminhoLegado()` resolvia `legacy/` ou `obsidian/`. Como `fontes-legadas/` espelha a mesma
estrutura de caminho, bastou acrescentá-la à lista **em último lugar**: enquanto `legacy/`
existir ela vence a busca e nada muda; quando sair, os caminhos declarados continuam
resolvendo contra a cópia preservada.

A ordem não pode ser invertida — `fontes-legadas/` guarda apenas as origens declaradas, não a
árvore inteira, e promovê-la cedo encolheria silenciosamente o que varreduras recursivas veem.

### Medição final: `legacy/` pode ser excluída

Árvore de trabalho completa, com `legacy/` removida:

| portão | resultado |
|---|---|
| `research/ferramentas/validar.js` | **PASSOU — 3.951 documentos, 3.951 IDs, zero erros** |
| `npm test` | **105 testes, 105 passam, 0 falham** |
| `brain.js` + `buildGraph` | carregam e produzem 80 claims, 13 retratações, 9 fronteiras |
| `server.js` | carrega |

Com `legacy/` presente, no repositório real: `npm test` **146/146** e preflight **PASSOU**.
Nenhuma regressão.

Os 700 erros do começo desta rodada estão em **zero**.

### O que ainda pertence ao dia da exclusão

Os 13 scripts `legado:*` do `package.json` apontam para código que sai junto e falharão se
alguém os invocar depois. Não bloqueiam a exclusão nem o portão — são uma limpeza, não uma
dependência. O `test/run.js` já declara e pula os 5 arquivos de teste cujo objeto vive lá.

## Revisão adversarial de 2026-08-26, e os quatro bloqueantes que ela achou

A conclusão "pode apagar" foi submetida a uma revisão com mandato de derrubá-la. Ela derrubou
**duas das quatro cláusulas** da tese, e as outras duas resistiram a ataque direto.

**O que resistiu.** A revisão não usou amostra: conferiu as 630 linhas e as 547 origens, e
achou **zero bytes diferentes** e **630/630 hashes batendo**. Foi atrás da suspeita óbvia — que
os hashes tivessem sido reescritos para casar com a cópia — e conferiu no diff do commit que
**apenas a coluna de caminho mudou**. O validador passa com e sem a pasta.

**O que caiu, e era erro de leitura registrado aqui.** Esta oportunidade afirmava que os 13
scripts `legado:*` eram "limpeza, não dependência". Errado: `AGENTS.md` os anuncia como família
de comandos, `legado:preflight` é uma cadeia inteira, e os caminhos são **literais** em
`package.json` — não passam por `lib/legado.js`, então o fallback nunca os alcançou.

### Os quatro bloqueantes, e o que foi feito

**1. Os 13 comandos `legado:*`.** Passaram a rodar por `lib/legado-cmd.js`. Com a pasta
presente, executam o alvo e devolvem o código de saída dele, sem interferir. Sem ela, explicam
o que aconteceu e onde o conteúdo sobreviveu, e saem com 2 — em vez de `MODULE_NOT_FOUND`.

**2. `auditar-escala.js` dava veredito errado em silêncio.** Medido: com a árvore completa, os
80 claims saem `{nao_verificavel:78, nao_alcanca:1, alcanca:1}`; sem ela, `{nao_verificavel:80}`
— e o processo terminava com **código 0 nas duas vezes**. Ganhou guarda explícita.

A guarda **não** é `existsSync` da raiz: sem `legacy/`, `raizLegada` cai para
`fontes-legadas/`, que existe, e uma checagem por existência passaria batido varrendo 548
arquivos no lugar de 4.043. O que decide é se a raiz resolvida é a árvore **completa**. Sem
ela, sai com 2; com `--sem-legado`, roda e avisa que todo `nao_verificavel` significa
`nao procurado`, não `procurado e não achado`.

**3. Os dois JSON de Mertens, 51,6 MB fora do git.** A revisão os apontou como perda
permanente. Conferido antes de aceitar: a exclusão é **decisão anterior do próprio projeto**,
escrita no `.gitignore` do lab — *"dado gerado regenerável não é conhecimento"*. E o que
sustenta a decisão continua de pé: os relatórios de análise estão rastreados, os 8 scripts
geradores estão 8/8 rastreados, `pesquisa-exportar-sequencia.js` não usa `Math.random`, semente
nem `Date.now`, e sua única dependência (`lib/pesquisa.js`) mora na **raiz**, não no legado.
Perda aceita e registrada em `fontes-legadas/README.md`.

**4. `CUDACyclone`, gitlink sem `.gitmodules`.** A URL do upstream vivia apenas dentro de
`.git/` e sairia junto. Registrada em `fontes-legadas/README.md`: upstream, commit fixado
`ac5a0e97`, data, e o comando de recuperação — com o limite dito em voz alta, que isso depende
do upstream continuar no ar.

### Medição depois dos quatro consertos

| | com `legacy/` | sem `legacy/` |
|---|---|---|
| `validar.js` | PASSOU, 4.108 documentos | **PASSOU, 4.108 documentos** |
| `npm test` | 156 / 156 | **114 / 114** |
| `npm run legado:registry` | executa, saída normal | mensagem explicativa, exit 2 |
| `auditar-escala.js` | exit 0, veredito inalterado | **exit 2**, recusa dar veredito |

### `AGENTS.md` — atualizado com autorização explícita do dono

`AGENTS.md` está na lista exclusiva de `escalada-ao-dono.md` §1. A mudança foi feita em
2026-08-26 **com autorização explícita do dono**, pedida e concedida em conversa; sem ela, o
arquivo teria ficado intocado.

Três passagens mudaram, e nenhuma inventa norma nova — todas passam a descrever o que já é
verdade no disco:

- **a linha dos comandos `legado:*`** deixou de dizer apenas "em descontinuação" e passa a
  dizer que as ferramentas vivem **dentro** de `legacy/` e saem junto, mais o comportamento
  novo: executam normal enquanto a pasta existe, explicam a própria ausência e saem com `2`
  depois;
- **a passagem sobre autoridade** deixou de dizer que `legacy/` é autoritativo e passa a dizer
  que o **conteúdo legado** é, registrando onde ele está: as 547 origens declaradas em
  `fontes-legadas/`, byte a byte, conferidas pelo mesmo portão. Também registra o número que
  faltava — as 630 entidades estão em `legado`, `preparada` ou `validada`, e **nenhuma chegou a
  `migrada`**;
- **a orientação de caminho** passou a explicar a ordem de `lib/legado.js` (`legacy/`,
  `obsidian/`, `fontes-legadas/`) e por que ela é deliberada, e a distinguir origem declarada
  de acervo geral.

E carrega a ressalva medida, em vez de escondê-la: **um wikilink para `fontes-legadas/`
reprova no portão hoje**, porque `validar.js` e `montar-contexto.js` só conhecem três prefixos.
Até isso ser consertado, a norma manda citar a pasta em código ou prosa, nunca em wikilink.
Sem esse aviso, a própria norma mandaria o agente fazer o que o portão barra.

### Não bloqueantes que a revisão levantou e seguem abertos

- `validar.js:402`, `montar-contexto.js:168` e `:235` não reconhecem o prefixo
  `fontes-legadas/`. Provado por experimento: um wikilink para lá **reprova no portão**. Um
  agente que siga a norma e escreva o caminho novo é barrado;
- `test/brain-file-backend.test.js` (8 testes) e `test/registry-parser.test.js` (7) testam
  código **vivo** (`brain.js`, `lib/registry-parser.js`), não apenas do legado. Estão
  declarados como dependentes em `test/run.js` e deixam de rodar após a exclusão;
- 682 caminhos legados citados por 415 documentos vivos ficam sem cópia na árvore. Mitigação
  medida pela revisão: 3.146 dos 3.495 não preservados estão rastreados, e numa amostra de 200
  o blob de `HEAD` bate byte a byte em 200/200. É custo de arqueologia, não perda;
- `.claude/settings.json` tem regras `deny`/`ask` protegendo arquivos dentro de `legacy/`, que
  viram regras vazias. **Este item e o `Z-001` da fila de zeladoria**, promovido para ca porque
  o conserto so pode acontecer no ato da exclusao — enquanto a pasta existe a protecao e real.
  A citacao existe para que `promovida` tenha destino verificavel: sem ela o item saiu da fila
  e o achado passou a depender desta linha nunca ser editada. Uma revisao adversarial mediu o
  vazamento: zero arquivos de `research/oportunidades/` citavam `Z-001`.


## Dois não-bloqueantes fechados em 2026-08-26

### As ferramentas passaram a conhecer `fontes-legadas/`

`validar.js` e `montar-contexto.js` reconheciam só `research/`, `obsidian/` e `legacy/` como
raízes de projeto. Consequência medida: wikilink para a quarta raiz resolvia relativo ao
arquivo que o cita e nunca fechava — o `AGENTS.md` declarava isso como limitação conhecida, e
a passagem foi corrigida no mesmo ato.

Forjaria conferida: o teste novo em `nucleo.test.js` **falha** com a regex antiga (14/15) e
passa com a nova (15/15). Ele afirma as duas metades — que a raiz resolve, e que alvo
inexistente sob ela continua reprovando, para a raiz nova não virar passe livre.

Em `montar-contexto.js` o rótulo `origin` continua `obsidian` para as três raízes legadas, e
isso é deliberado: ele nomeia o **lado**, não o diretório, e `resolveSources` compara
`origin === "obsidian"` contra `hash_legado` para detectar deriva. Trocar o rótulo desligaria
essa guarda em silêncio.

### Os 15 testes de código vivo deixam de morrer com a pasta

`test/brain-file-backend.test.js` (8) e `test/registry-parser.test.js` (7) estavam declarados
em `DEPENDEM_DO_LEGADO` e sairiam junto com `legacy/`. Eles exercitam `brain.js` e
`lib/registry-parser.js` — **código vivo** —, e estavam ali só porque liam entradas legadas.

Medido, entrada por entrada:

| entrada | em `legacy/` | em `fontes-legadas/` | desfecho |
|---|---|---|---|
| `brain/REGISTRY.md` | sim | **sim** | `caminhoLegado` acha; testes seguem rodando |
| `data/` | não (gitignorado) | não | o teste já tratava ausência como a forma FORTE da garantia |
| `scripts/validate_registry.js` | sim | não | 1 teste se pula sozinho, com motivo |
| `index.html` | sim | não | 1 teste se pula sozinho, com motivo |

**13 dos 15 sobrevivem.** Os 2 que não sobrevivem têm alvo legado de verdade: uma CLI que é
segunda implementação da validação que `lib/registry-parser.js` já faz, e o visualizador
autocontido do vault — que nunca integrou o app, e cujas rotas já saíram do `server.js`. Os
dois usam `skip` com motivo em vez de remoção: enquanto o legado existir a garantia continua
sendo exercitada, e quem rodar sem ele lê por que o teste não rodou.

Verificado numa cópia da árvore **sem** `legacy/`: `161 testes, 159 pass, 0 fail, 2 skipped`.
Com a pasta presente: `188/188, 0 skipped`.

**Erro cometido e corrigido no caminho:** a primeira versão tirou os dois arquivos de
`DEPENDEM_DO_LEGADO` sem os pôr em `ARQUIVOS`, e eles simplesmente pararam de rodar — 188
viraram 173. O oposto do que a mudança pretendia, e invisível se ninguém contasse os testes.


## Revisão adversarial dupla e checklist de exclusão — 2026-08-26

Dois revisores independentes, com lentes separadas e mandato de **provar que é perigoso**
apagar. Os dois concluíram que é seguro, e cada um trouxe achado que o outro não viu.

### O que a revisão confirmou por medição

| medição | resultado |
|---|---|
| hashes do manifesto conferidos (todos, não amostra) | **630 / 630** |
| `origem_legada` apontando para `fontes-legadas/` | **630 / 630**, zero para `legacy/` |
| `fontes-legadas/X` == `legacy/X` (caminho + sha256) | **631 / 631** |
| blob de `HEAD` == disco, em todos os rastreados | **3.694 / 3.694** |
| bundles que ficam impossíveis de re-verificar | **0** |
| citações vivas que viram ponteiro para o nada | **1** (um `.exe`) |
| caminhos legados **já** quebrados hoje, antes de qualquer exclusão | 182 |
| perda permanente (nem cópia, nem git) | **349 arquivos, 955 MB — 0 de conhecimento** |

O melhor ataque do revisor de conteúdo foi o mais fino: o repositório tem `core.autocrlf=true`
**e** `.gitattributes` com `eol=lf`, que é a condição exata em que o blob difere do disco e
`git show` devolveria bytes diferentes. Testou os 3.694. Nenhum diferiu.

`propriedade.js` foi verificado como **não-vácuo**: o revisor corrompeu um `hash_legado` em
memória e a validação levantou `origem legada mudou depois do hash registrado`. Não está
passando por lista vazia nem por caminho não resolvido.

### Duas falhas silenciosas, e uma delas não estava catalogada

**`brain.js` servia lista PARCIAL como 200.** `BRAIN_DIR` cai para `fontes-legadas/brain`, que
**existe** — logo o `existsSync` de `scanMarkdown` nunca dispara. 338 `.md` contra 535:
`/claims/C-001/doc` ia de 11 para 9 documentos, `/system-docs/README.md` de 200 para 404. O
comentário que este repositório carregava afirmava o oposto — que a pasta ausente produzia
*lista vazia*. Era falso, e lista parcial é pior que lista vazia, porque quem consome não tem
como saber que falta algo.

A queda foi mantida (tirá-la mataria a rota do REGISTRY, a única com teste) e passou a
**falar**: `avisarAcervoParcial()` emite, uma vez por processo, qual raiz respondeu e por quê.
Atenuante medido: nenhum consumidor interno chama `/api/brain/*` — só os testes.

**`.claude/agents/explorador.md` mandava ler 4 caminhos que iam morrer.** Nenhum portão lê
`.claude/agents/`, então nada avisaria. O caminho mais caro era
`legacy/brain/.research/RETRACTIONS.md`, citado na instrução *"verifique sempre o status de um
claim antes de reportá-lo como fato"* — um agente que não acha o arquivo tipicamente segue sem
ele, e reporta claim **retratado** como fato. Exatamente o que a instrução existe para impedir.

Os três de `brain/` foram trocados pelas cópias verbatim de `research/linhagens/src/`, com
digest conferido (`c11f467a…`, `1abcb23d…`, `662e222b…`). `legacy/README.md` **não tem cópia** —
o `README.md` de `fontes-legadas/` é outro documento —, e o item passou a apontar `AGENTS.md`.
O item 3 agora manda **parar** se o arquivo não abrir.

### A armadilha de sequenciamento, removida em vez de anotada

`relativoLegado` devolvia `legacy/brain/REGISTRY.md` enquanto a pasta existisse, e `migrar.js`
grava esse valor em `origem_legada`. Qualquer `prepare-claim` rodado **antes** da exclusão
plantaria linha que `propriedade.js` reprovaria no dia seguinte, derrubando o preflight.

A recomendação da revisão era "não rode `migrar.js prepare-*` até apagar". Lembrete não é
guarda: `raizDuravel()` passa a preferir `fontes-legadas/` **para o arquivo específico que tem
cópia**, e caminho sem cópia continua apontando a raiz viva, que é a verdade sobre onde ele
mora. O que se **lê** não mudou; o que se **grava** passou a sobreviver à exclusão.

### Reversibilidade: um buraco real

`CUDACyclone` é repositório aninhado registrado como gitlink **sem `.gitmodules`**, e o commit
`ac5a0e97` **não está no object store** — `git checkout HEAD -- legacy/` recria pasta vazia. E
o repositório **não tem remote nenhum**, então 3.027 arquivos passariam a existir só dentro de
um `.git` sem espelho.

Preservado antes de qualquer exclusão, fora do repositório, em `../primos-backups/`:

- `cudacyclone-ac5a0e97.bundle` — `git bundle verify`: *"records a complete history"*; mais a
  árvore crua. Os **14** arquivos de conteúdo (a contagem de 42 da revisão incluía o `.git`
  interno do repositório aninhado);
- `primos-completo-2026-08-26.bundle` (94 MB) — `--all`, verificado, *"complete history"*;
- `git fsck --full`: **0 erros**, 20 objetos soltos (normais).

Backup em disco vizinho não é backup: precisa sair desta máquina.

### Estado após os cinco itens

| | com `legacy/` | sem `legacy/` |
|---|---|---|
| `research:preflight` | `PASSOU: 4158 documentos` | **idêntico** |
| `npm test` | **192 / 192**, 0 skip | 165 / **163 pass**, 0 fail, 2 skip |
| manifesto | 630 registros, 0 warnings | **idêntico** |
| despertar dos 3 agentes | ordem normal | ordem normal |

**Falta um item, e é deliberado.** As 6 regras `deny`/`ask` de `.claude/settings.json` (`Z-001`)
**não** foram retiradas: enquanto a pasta existe elas são proteção de verdade, e removê-las
hoje abriria o buraco que elas fecham. Saem no mesmo ato da exclusão, não antes.

**A pasta não foi apagada.** A exclusão é ato do dono.

## Busca de duplicata

Buscado na fila por `excluir legacy`, `apagar legacy`, `remover legacy`, `deletar legacy`,
`excluir o legado` e `dual-write`. **Nenhuma oportunidade propoe a exclusao** — este e o
primeiro registro do alvo. Vizinhas, e nenhuma e esta:

- **`OP-233`** (aberta) — mede o residuo do rename `obsidian/` -> `legacy/` e propoe duas
  direcoes de conserto, ambas no sentido de fazer a referencia funcionar. Complementar, nao
  duplicata: `OP-233` mede o dano, este declara o destino. Quem executar `OP-233` precisa ler
  este antes de escolher entre as duas direcoes dela;
- **`OP-073`** (aberta) — o inventario de migracao cobre so `.md`. E a frente 2 acima, e
  continua valendo por si; este registro nao a absorve;
- **`OP-170`, `OP-186`, `OP-262`, `OP-279`, `OP-317`, `OP-165`** (encerradas) — todas
  consertaram referencia ao prefixo morto. Direcao oposta a esta, e por isso nao servem de
  precedente para o que vier daqui;
- **`PLANO-BRAIN.md`** — nao e oportunidade, e e a peca mais proxima: cobre as fases 0 a 4 e
  ja nomeia a frente 4 como trabalho nao comecado. Este registro nao o substitui.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-573-fontes-legadas-tem-704-arquivos-e-547-origens-declaradas-157.md

---
id: OP-573
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-141
papel_alvo: revisor-critico
criado_em: 2026-09-02
atualizado_em: 2026-09-03
---

# OP-573 — fontes-legadas/ tem 704 arquivos e 547 origens declaradas: 157 nao declarados, e o README afirma ser copia das 547

## Oportunidade

A primeira linha do `fontes-legadas/README.md` descreve a pasta como copias byte a byte das 547 origens distintas, e a pasta tem 704 arquivos: 157 deles nao sao origem declarada em `research/migracao/propriedade.md`. Corrigir o README para descrever os 704 elimina uma fronteira que o texto afirma e a medicao nao sustenta.

## Por que vale

Proposta pelo executor de `T-141` e reproduzida de forma independente por `agente-3` na revisao
de merito, cruzando `research/migracao/propriedade.md` com o inventario congelado
`T-141/fontes/arvore-hoje.txt`. Todos os numeros abaixo bateram nas duas medicoes.

| medida | valor |
|---|--:|
| linhas de dados em `propriedade.md` | 630 |
| ...com `Origem legada` preenchida | 630 |
| **origens distintas** | **547** |
| ...com extensao `.md` | **547 (todas)** |
| ...que apontam para codigo | **0** |
| declaradas **ausentes do disco** | **0** |
| arquivos presentes em `fontes-legadas/` | **704** |
| **presentes e nao declarados** | **157** |

Os 157 por extensao: `md` 69 · `png` 42 · `pdf` 23 · `txt` 16 · `cpp` 3 · `html` 2 · `js` 1 ·
`py` 1.

**O portao continua integro** e isto nao e regressao: as 547 declaradas estao 547/547 no disco, e
`propriedade.js` nao tem o que reclamar. O defeito e de registro, nao de codigo — o README
descreve 547 de 704.

Por que passou a importar agora: `T-141` precisou do fato para dimensionar a opcao (a) do destino
dos artefatos de codigo. O argumento de recusar `fontes-legadas/` como destino se apoia em "pasta
so de declarados", e a medicao mostra que ela ja nao e isso na pratica — inclusive 5 arquivos de
codigo (`m2_ec_detrended.cpp`, `m2_ec_fast.cpp`, `m2_ec_psiE.cpp`, `hecke_ap.js`,
`auditoria_classificacao_quadratica_c4_gamma.py`), todos com equivalente sob `legacy/` no commit
pai, nenhum declarado no manifesto e nenhum citado por claim.

Ao nao fazer, a proxima decisao de arquitetura sobre onde recuperar codigo invoca uma fronteira
que a medicao nao sustenta.

## Custo estimado

Baixo para a correcao textual: reescrever a primeira linha e a §3 do `fontes-legadas/README.md` para separar "547 origens declaradas" de "704 arquivos presentes", com a tabela de extensoes dos 157. Medio se a decisao for a outra saida — declarar os 157 no manifesto —, porque ai depende de `T-136` (portao de `hash_legado`) e cria 157 linhas novas sob regra em decisao paralela.

## Critério de morte

Recontar apos o conserto: se a descricao do README continuar a nomear um numero que nao e nem 547-como-declaradas nem 704-como-presentes, ou se a contagem de nao declarados mudar sem que nenhum arquivo tenha entrado ou saido da pasta, a tarefa derivada FALHA — a medicao nao era estavel e o texto novo herda o mesmo defeito do antigo.

## Busca de duplicata

Buscado em `research/oportunidades/` por `fontes-legadas`, `propriedade`, `manifesto` e `declarad`. `OP-414` (que criou `fontes-legadas/` desfazendo a amarracao das 630 linhas) e antecedente, nao duplicata: ela trata da amarracao do manifesto a arvore viva, esta trata da descricao da pasta divergir do conteudo. Nenhuma aberta mede o delta 704-547.

## Decisão

**aceita, 2026-09-03.** Reconferido no disco: `find fontes-legadas -type f | wc -l` = 704, e a
primeira linha de `fontes-legadas/README.md` afirma "Cópias byte a byte das 547 origens
distintas" — a divergencia 704-vs-547 procede.

O conserto proposto (reescrever a primeira linha e a §3 do README para separar "547 origens
declaradas" de "704 arquivos presentes") altera um arquivo dentro de `fontes-legadas/`, raiz
de origem declarada que so o dono edita fora do fluxo formal de propriedade (mesma barreira de
`OP-572`: fase `legado`/`preparada`/`validada` e autoritativa ali, e `propriedade.md` amarra
`hash_legado`). A saida alternativa que a propria OP cita — declarar os 157 arquivos no
manifesto — depende de `T-136` (portao de `hash_legado`) e cria decisao paralela de escopo.
Nenhuma das duas saidas cabe a um executor de rotina; nao apliquei edicao.

## research/oportunidades/OP-574-o-registry-nao-declara-sha256-de-artefato-nenhum-e-o-ramo-a-.md

---
id: OP-574
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-141
papel_alvo: revisor-critico
criado_em: 2026-09-02
atualizado_em: 2026-09-03
---

# OP-574 — o REGISTRY nao declara sha256 de artefato nenhum e o ramo (a) do criterio de morte de T-141 nao podia disparar

## Oportunidade

Nenhuma celula `Evidencia` do `REGISTRY` fixa os bytes do artefato que cita, e por isso qualquer criterio de morte escrito contra "o digest que o registro declarava" nao pode disparar. Passar a exigir `sha256` no ato de toda recuperacao de artefato da a essas verificacoes uma ancora que hoje nao existe.

## Por que vale

Proposta pelo executor de `T-141` e reconferida de forma independente por `agente-3` sobre o
`REGISTRY.md` congelado no bundle:

- ocorrencias de `sha256` ou `md5` no arquivo inteiro: **0**;
- sequencias hexadecimais de 40 a 64 caracteres: **0**.

O efeito nao e hipotetico, ja aconteceu e esta medido. O ramo (a) do criterio de morte de `T-141`
dizia: *"se algum arquivo recuperado nao bater com o digest que o registro declarava para ele, a
tarefa FALHA"*. Nao existe digest declarado. O ramo foi escrito supondo uma ancora inexistente, e
a protecao que ele pretendia dar nunca existiu — a tarefa passou pelo ramo sem que nada fosse
medido ali.

Isto se compoe com dois outros fatos da mesma medicao, e e por isso que vale como objeto proprio
e nao como nota de rodape:

- **43 artefatos de codigo citados por claim sao recuperaveis** do commit
  `4dcad5c430476578a5aa6779f8776a7ff8592e62` e nenhum tem digest declarado, entao recuperar nao
  tem contra o que ser conferido;
- **20 dos 44 tokens recuperaveis resolvem para 2 ou 3 caminhos distintos** naquele commit.
  Digest resolveria a pergunta que o caminho sozinho nao resolve: dois candidatos com o mesmo
  `sha256` sao o mesmo artefato e a ambiguidade e nominal; com digests diferentes, a escolha
  importa e precisa ser registrada.

Contraste que mostra a cura existindo no mesmo repositorio: `propriedade.md` cita por caminho
completo **e** `hash_legado`, e por isso as 547 origens estao 547/547 presentes e conferiveis. E a
mesma classe de registro com a doenca curada.

Ao nao fazer, criterios de morte continuam sendo escritos contra uma ancora inexistente e passam
sem medir nada.

## Custo estimado

Baixo por artefato no ato da recuperacao: calcular e publicar o `sha256` dos bytes obtidos do blob nomeado, na propria celula. Alto se for retroativo para os 80 claims — 53 artefatos de codigo, 8 deles irrecuperaveis por esse commit e portanto sem bytes a digerir. O caminho barato e exigir o digest so no ato de cada recuperacao futura, nunca reconstruir o passado.

## Critério de morte

Escolher um artefato citado, recuperar do commit nomeado, publicar o digest na celula, e reexecutar a recuperacao a partir da celula. Se os bytes obtidos na segunda vez nao baterem com o digest publicado, a tarefa derivada FALHA — o digest nao ancorou nada. Morre tambem se for medido que os candidatos ambiguos tem `sha256` identico entre si em todos os 20 casos: ai a ambiguidade era nominal, a ancora nao era necessaria para resolve-la, e sobra so o uso de conferencia de recuperacao.

## Busca de duplicata

Buscado em `research/oportunidades/` por `sha256`, `digest`, `hash` e `REGISTRY`. `OP-563` (nenhuma transicao confere o `sha256` que a outbox publica) e objeto vizinho mas diferente: ela mede o portao de transicao do fluxo, esta mede a ausencia de digest no registro cientifico legado. `OP-572` e `OP-573` nascem da mesma revisao e sao objetos distintos.

## Decisão

**aceita, 2026-09-03.** Reconferido: `grep -ci "sha256\|md5" fontes-legadas/brain/REGISTRY.md`
= 0 e nenhuma sequencia hex de 40-64 caracteres aparece no arquivo — a ausencia de digest
procede, e o ramo (a) do criterio de morte de `T-141` de fato nao tinha ancora contra a qual
disparar.

O proprio "Custo estimado" da OP descarta o caminho retroativo ("nunca reconstruir o
passado") e pede so exigir `sha256` "no ato de cada recuperacao futura". Isso nao e um
arquivo ou script com bug para eu editar hoje: e uma norma de processo para toda recuperacao
de artefato citado pelo `REGISTRY` daqui em diante, e nao existe hoje uma ferramenta
reutilizavel de "recuperar artefato do REGISTRY" para eu instrumentar (`lib/registry-parser.js`
so localiza celulas na tabela, nao busca bytes de commit). Fixar essa exigencia como regra
vale para todo executor futuro, o que e mudanca de norma — territorio de
`research/governanca/` (papel `agente-cientifico`, protocolo de recuperacao), fora do alcance
de um executor de rotina. Proposta de texto para o dono aplicar, se aceitar: acrescentar a
`agente-cientifico.md`, na secao que trata de citar artefato do `REGISTRY`, a frase "ao
recuperar um artefato citado por caminho no REGISTRY a partir de um commit nomeado, publique o
sha256 dos bytes obtidos junto da celula ou do achado que os usa; nao reconstrua digest para
citacoes historicas ja fechadas". Nenhuma edicao foi aplicada a `REGISTRY.md` nem a
governanca.

## research/oportunidades/OP-576-a-exclusao-de-legacy-levou-1504-dos-1509-arquivos-de-codigo-.md

---
id: OP-576
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-089 (etapa 0 de agente-cientifico, montagem parada em 2026-09-03)
papel_alvo: diretor
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# OP-576 — a exclusao de legacy/ levou 1504 dos 1509 arquivos de codigo e nada comparou o conjunto contra o codigo que tarefas VIVAS executam: m2_ec_logdetrend.cpp, nomeado no objetivo confirmado de T-089, nao existe mais na raiz legada, e RETRACTIONS.md R-09/R-10 citam m2_generic_run.cpp, tambem ausente

## Oportunidade

A conclusao "arqueologia, nao perda" de `fontes-legadas/README.md` e **falsa para codigo**: a
exclusao de `legacy/` no commit `329f324` (2026-08-26, alvo de `OP-414`) preservou as **547
origens declaradas** em `research/migracao/propriedade.md`, e as 547 sao **todas `.md`** e
**zero apontam para codigo** (medido em `OP-573`). Logo nenhum arquivo de codigo foi preservado
por declaracao: os 5 que sobraram sao exatamente os nao-declarados que `OP-573` conta por
acaso de copia.

A frase falseavel: **existe ao menos uma tarefa viva, com contrato confirmado, cuja execucao
exige um arquivo de codigo que a exclusao removeu** — e nesse caso a exclusao nao e
arqueologia, e interrupcao de trabalho em curso.

Ela ja esta falsificada duas vezes, medido hoje:

1. **`T-089`** (`estado_operacional: montando_contexto`, `prioridade: 3`) tem por objetivo,
   restaurado byte a byte da proposta congelada pelo `arquiteto` em `OP-452` tres dias atras,
   *"rodar `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` a 10⁹..."*. `m2_ec_fast.cpp` esta em
   `fontes-legadas/`; `m2_ec_logdetrend.cpp` **nao existe**, nem por caminho nem por hash;
2. **`RETRACTIONS.md`** — entidade-nucleo congelada em **todo** bundle deste projeto — cita,
   nas linhas `:14` e `:15`, `m2_generic_run.cpp` como a evidencia de `R-09` e `R-10`. Esse
   arquivo tambem nao existe mais no disco.

## Por que vale

**A medicao, exaustiva e nos dois lados.** Comparacao de `git ls-tree -r 329f324e^ legacy/`
contra a arvore de `fontes-legadas/` hoje, por extensao de codigo (`.cpp .js .py .sh .h`):

| medida | valor |
|---|--:|
| arquivos de codigo em `legacy/` antes da exclusao | **1509** |
| arquivos de codigo em `fontes-legadas/` hoje | **5** |
| **removidos** | **1504 (99,7%)** |
| origens declaradas em `propriedade.md` que apontam para codigo | **0** (`OP-573`) |

Os 5 sobreviventes: `m2_ec_detrended.cpp`, `m2_ec_fast.cpp`, `m2_ec_psiE.cpp`,
`hecke_ap.js`, `auditoria_classificacao_quadratica_c4_gamma.py` — os mesmos `cpp 3 · js 1 ·
py 1` que `OP-573` mede como **presentes e nao declarados**. Nenhum sobreviveu por decisao;
sobreviveram por nao terem sido apagados.

No diretorio que `T-089` precisa,
`brain/codigo/pesquisas/primos_curva_eliptica/codigo/`, 42 de 45 arquivos sairam. Entre eles
`m2_ec_logdetrend.cpp` (`sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`,
blob `7f3d13b`), `m2_ec_logdetrend_v2.cpp`, `m2_ec_logdetrend_v3.cpp`, `m2_generic_run.cpp`,
`m2_schoof.cpp` e `zeros_L.cpp`.

**Por que a auditoria da exclusao nao pegou isto.** A mensagem de `329f324` publica tres
conferencias — 630/630 hashes do manifesto, 630/630 re-apontamentos, 631/631 igualdade
`fontes-legadas/X == legacy/X` — e as tres varrem o **conjunto declarado**. Nenhuma comparou
o declarado contra o **exigido por trabalho vivo**. `OP-484` mediu exatamente essa lacuna de
um lado (as 65 origens pedidas na `outbox` aberta de `T-040`) e foi encerrada; este e o outro
lado da mesma lacuna, e o que o distingue e o eixo: la eram origens `.md` pedidas por uma
integracao pendente, aqui e **codigo executavel nomeado no objetivo de tarefas na fila**.
`OP-467` chegou a levantar a duvida certa e a limitou de proposito: registrou que a conclusao
"arqueologia, nao perda" *"vale para codigo validado e dado regeneravel"* e **nao foi testada
contra texto em redacao**. Ninguem a testou contra **codigo que ainda vai rodar**, que e o
caso aqui.

**O que se perde ao nao fazer.** `T-089` nao e executavel por ninguem, em nenhuma rodada, ate
isto ser decidido: a etapa 0 do `agente-cientifico` resolve entidade nao registrada **so** para
a raiz legada, e o arquivo nao esta la. Citar a copia congelada em
`research/tarefas/T-087/bundle/arquivos/legacy/...` seria reivindicar autoridade do lado
`research/` sem registro — o defeito exato que `OP-025` fechou. `T-104` (`bloqueada`) nomeia o
mesmo arquivo e herda o mesmo impedimento assim que a causa dela cair. E a cada bundle futuro,
`RETRACTIONS.md` continua congelado apontando para uma evidencia que nao existe: uma retratacao
cuja prova sumiu e uma retratacao que ninguem pode reconferir.

## Custo estimado

**Baixo para restaurar, medio para decidir.** Os bytes nao se perderam — estao no git
(`git show 329f324e^:legacy/<caminho>`) e, para os m2_ec, tambem em bundles congelados de
`T-087`/`T-090`/`T-093`/`T-096`/`T-097`/`T-104`, com `sha256` conferido nesta medicao. Restaurar
os arquivos que o trabalho vivo nomeia e uma copia mais linhas de declaracao.

O que custa e a **decisao de escopo**, e ela e do `diretor`: (a) restaurar so o que tarefa
viva nomeia — barato, e volta a bater na proxima tarefa que nomear outro arquivo; (b)
restaurar o codigo citado por entidade-nucleo (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) —
escopo fechado e verificavel por varredura de citacao; (c) declarar codigo como classe de
origem em `propriedade.md` e restaurar os 1504 — resolve de vez e reabre 1,2 GB de discussao
que `OP-414` fechou de proposito. Nao ha opcao gratuita, e escolher entre elas nao e ato de
quem monta bundle.

## Criterio de morte

Morre se, para cada arquivo de codigo nomeado no `objetivo` ou no `criterio_de_morte` de uma
tarefa em estado nao-terminal, o caminho existir hoje sob `fontes-legadas/` com o `sha256` que
o bundle congelado da tarefa produtora registra — porque entao a raiz legada ja cobre o
trabalho vivo, `m2_ec_logdetrend.cpp` seria erro de leitura desta medicao, e nao ha lacuna a
fechar.

## Busca de duplicata

Buscado, e o que cada um cobre:

- `grep -l 'm2_ec_logdetrend' research/oportunidades/*.md`, descontados os `.log.md` ->
  **19** acertos alem deste: `OP-156`, `OP-198`, `OP-199`, `OP-200`, `OP-293`, `OP-304`,
  `OP-313`, `OP-318`, `OP-319`, `OP-324`, `OP-330`, `OP-332`, `OP-340`, `OP-341`, `OP-345`,
  `OP-365`, `OP-369`, `OP-389`, `OP-431`. **Todos** sao sobre o *conteudo* do programa (teto
  de grade em `find_theta`, bloco `verdict`, separacao `4e-4`, secao aurea, tempo de corrida)
  ou sobre o contrato das tarefas que o usam. Varridos os 19 por
  `grep -inE 'm2_ec_logdetrend[^ ]* (nao existe|ausente|sumiu|foi removid)'` -> **0 acertos**:
  **nenhum** menciona que o arquivo saiu do disco;
- titulos por `legad|migra|sumi|ausent|perd|copiad|declarad` -> `OP-467`, `OP-484`, `OP-573`,
  `OP-414`, `OP-363`, `OP-417`. Os tres primeiros sao os vizinhos reais e estao delimitados
  acima: `OP-467` (`encerrada`) trata de `legacy/artigos/`, texto em redacao, e exclui codigo
  do seu escopo por declaracao expressa; `OP-484` (`encerrada`) trata das 65 origens `.md` de
  `T-040`; `OP-573` (`aberta`) conta os 157 nao-declarados **presentes** — a direcao oposta
  desta, e e dela que vem o `0 origens declaradas apontam para codigo` reusado aqui;
- `find fontes-legadas -name 'm2_ec_logdetrend*'` -> 0; por `sha256` sobre os 704 arquivos de
  `fontes-legadas/` -> 0 acertos para `bcedb551...`.

- **busca por TAREFA, que a primeira passagem desta montagem nao fez e que corrige o
  resultado acima.** `T-141` (`prioridade: 0`, `devolvida`) — *"medir e decidir o destino dos
  artefatos de codigo que sairam com legacy e que dezenas de claims citam como evidencia"* —
  **cobre a mesma exclusao e o mesmo tipo de arquivo**, e nao foi encontrada varrendo so
  `research/oportunidades/`. Este achado **nao a substitui** e nao deve gerar tarefa
  concorrente.

**O que sobra de nao coberto, e e por isso que este registro existe.** `T-141` mede e decide
pelo eixo *claim*: quantos artefatos o `REGISTRY` cita como evidencia, quantos existem,
quantos sao recuperaveis, e o que passa a estar escrito nas celulas `Evidencia` se a decisao
for nao recuperar (os tres criterios de morte dela sao todos sobre celulas do `REGISTRY`).
O eixo desta medicao e outro: **codigo nomeado no `objetivo` ou no `criterio_de_morte` de uma
tarefa em estado nao-terminal**, que nao e citacao de claim e nao aparece no `REGISTRY`.
`m2_ec_logdetrend.cpp` nao e evidencia de claim nenhum — e o programa que `T-089` tem de
**executar**. Uma decisao que restaure exatamente o que os claims citam deixa `T-089` e
`T-104` bloqueadas do mesmo jeito. Se o `diretor` preferir, o desfecho barato e **ampliar o
escopo de `T-141` para incluir este segundo eixo**, em vez de abrir tarefa nova.

**Correcao de numero que este achado devolve a `T-141`.** As instrucoes de `T-141`
(escritas em 2026-09-01, no bloco *"O QUE JA ESTA MEDIDO, e nao precisa ser remedido"*)
afirmam que `fontes-legadas/` *"tem **1** arquivo de codigo"*. Medido hoje:

```
find fontes-legadas -type f | grep -E '\.(cpp|js|py|sh|h|c|hpp|ts)$'
```

-> **5**: `m2_ec_detrended.cpp`, `m2_ec_fast.cpp`, `m2_ec_psiE.cpp`, `hecke_ap.js`,
`auditoria_classificacao_quadratica_c4_gamma.py`. O `1` esta desatualizado e a propria
`OP-573` — aberta em 2026-09-02 **a partir de `T-141`**, um dia depois daquelas instrucoes —
ja publica a decomposicao que da 5 (`cpp 3 · js 1 · py 1` entre os 157 nao declarados). Como
`T-141` marca esse bloco como *nao precisa ser remedido*, quem a retomar herda o `1` sem
motivo para reconferir. **`m2_ec_fast.cpp` esta entre os 4 que o `1` nao conta**, e e
justamente o arquivo cuja presenca torna `T-089` meio-executavel em vez de inteiramente
impossivel — o numero errado apaga a assimetria que define este caso.

Nenhuma duplicata, e uma sobreposicao declarada com `T-141`. Este e o unico registro que mede
o eixo **codigo executado por tarefa viva**, e traz a correcao de `1` para `5` acima.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/revisoes/RC-T-131-os-tres-ramos-do-criterio-de-morte-nao-dispararam-e-os-numer.md

---
id: RC-T-131
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-131
ator: agente-2
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RC-T-131 — os tres ramos do criterio de morte nao dispararam e os numeros reproduzem, mas a instrucao 5 nao foi executada e o criterio de encerramento publicado esta errado no regime so_legado=0 com so_research>0

## Contrato e execução

**O que a entrega promete:** que a troca cega foi recusada; que `projetar.js` passou a enumerar
pela UNIÃO de `research/evidencias/brain/` com `registry.claims`; que a projeção publica a
reconciliação com números e a lista dos 10; que a autoridade por fase não mudou; e que os três
ramos do critério de morte não dispararam — `Estado de execução: passou`.

**O que eu medi, e reproduz:**

```
$ node -e "const g=require('./research/ferramentas/projetar.js').buildGraph(); console.log(g.claims.length, JSON.stringify(g.reconciliacao))"
80 {"total":80,"no_registry":80,"com_dossie":70,"ambos":70,
    "so_legado":["C-012","C-013","C-020","C-083","C-112","C-043","C-044","C-092","C-093","C-094"],
    "so_research":[],"divergencias_de_id":[]}
```

Os 10 IDs são exatamente os 10 do `criterio_de_morte`. `npm test`: 243 testes, 241 passando,
**0 falhando**, 2 skipped. `validar.js`: `PASSOU: 4561 documentos, 4561 IDs`.
`git diff ee4820d6..d14ff8ee -- research/ferramentas/projetar.js | grep applyResearchOwnership`
devolve **uma** linha, e é um comentário — a função não foi tocada.

**A lacuna:** a `tarefa.md` tem cinco instruções numeradas e um critério de aceitação. As
instruções 1, 2 e 3 foram executadas e eu as verifiquei. A instrução 4 foi executada
**parcialmente** — o critério de encerramento publicado não é o que a instrução 4 enuncia
(Achado 2). A instrução 5 **não foi executada**: `projetar-espinha.js` não aparece nenhuma vez
na entrega, e o defeito que a instrução 5 nomeia por antecipação — *"duas enumeracoes
divergentes sobre a mesma pasta seriam defeito novo"* — está hoje na árvore (Achado 1). O
critério de aceitação pedia `index.md` **antes e depois**; a entrega mostra só o depois.

A conclusão central sobrevive: os três ramos não dispararam, e eu os medi um a um sem usar os
números da entrega. O que não sobrevive é o escopo declarado — `passou` afirma um contrato de
cinco instruções, e uma delas não foi executada.

## Achados

### Achado 1 — `maior` — a instrução 5 não foi executada, e as duas enumerações divergentes que ela nomeava existem

`projetar-espinha.js:lerEspinha()` e `projetar.js:enumerarClaims()` enumeram a **mesma** pasta
(`research/evidencias/brain/*/evidencia.md`) por **regras diferentes**, medido lendo os dois:

| | `projetar-espinha.js` | `projetar.js` (novo) |
|---|---|---|
| filtra por fase | sim — `FASES_NA_CAMADA = {preparada, validada, migrada}`, lendo `propriedade.md` | **não** — não consulta `propriedade.md` |
| chave do claim | `metadata.legado_id` apenas | `meta.legado_id` ou o nome do diretório |
| dossiê ilegível | `throw` alto (`escopoDe` falha se faltar `Escopo`) | `catch {}` silencioso, e o dossiê **conta** |

Hoje as duas concordam em 70, e eu confirmei por que:

```
$ node <script>   # parseOwnershipFile sobre research/migracao/propriedade.md
registros evidencia.md em propriedade.md: 70 {"preparada":70}
fora da camada: []
no disco com evidencia.md: 70
no disco SEM linha em propriedade.md: []
```

Todos os 70 estão em `preparada` e todos estão declarados, então os dois filtros coincidem por
acidente do estado atual, não por desenho. A divergência é **latente**, e o número que sustenta
a entrega inteira (`com_dossie: 70`) sai da regra mais frouxa das duas, sem nada comparando-as.

**Isto é agravado pelo bundle, e é a pergunta 10 do papel.** `bundle/prova-contexto.md` declara
a tabela de **Exclusões vazia** e a de **Referências não resolvidas vazia** — ou seja, afirma
que nada ficou de fora. Mas das cinco `ENTRADAS POR CAMINHO` que a `tarefa.md` nomeia, quatro
não estão entre as 36 fontes congeladas: `research/ferramentas/projetar.js`,
`research/ferramentas/projetar-espinha.js`, `research/evidencias/brain/` e
`research/testes/nucleo.test.js`. Só `research/migracao/propriedade.md` está. A exclusão
silenciosa de `projetar-espinha.js` é exatamente o caso que a pergunta 10 chama de grave: é
**fonte que mede a mesma coisa por outro caminho**. Não classifico como `bloqueante` porque
verifiquei de forma independente que os números da entrega estão certos — o executor editou os
arquivos reais, não trabalhou cego. Mas a tabela de exclusões vazia é o mecanismo pelo qual a
instrução 5 caiu sem que ninguém percebesse.

**Menor conserto:** uma frase na entrega dizendo qual das duas regras é a certa e por quê, ou —
se a resposta for "as duas, cada uma para o seu fim" — um comentário em cada uma apontando para
a outra. Não peço reescrita de código: pedir experimento novo como condição de parecer não é
meu papel.

### Achado 2 — `maior` — o critério de encerramento publicado está preso a `so_legado`, e no regime `so_legado=0` com `so_research>0` o `index.md` se contradiz três linhas depois de si mesmo

A instrução 4 pede publicar que a leitura do legado pode cair *"quando os dois conjuntos
coincidirem E todas as entidades estiverem em `migrada`"*. O código implementa
`graph.meta.stats.claims_so_legado ? <falta> : <coincidem>` — o ternário testa **um** lado do
conjunto, não a coincidência. Reproduzido, sem tocar no repositório, mutando só o objeto:

```
$ node -e "const p=require('./research/ferramentas/projetar.js'); const g=p.buildGraph();
  g.reconciliacao.so_legado=[]; g.meta.stats.claims_so_legado=0;
  g.reconciliacao.so_research=['C-900','C-901']; g.meta.stats.claims_so_research=2;
  console.log(p.renderIndex(g))"

- so no legado, ainda sem dossie em `research/`: **0**
- so em `research/`, sem linha no `REGISTRY`: **2** — C-900, C-901

> **As duas camadas enumeram o mesmo conjunto.** Falta so a fase: a leitura do legado
> pode cair quando todas as entidades estiverem em `migrada`.
```

A projeção afirma que os conjuntos coincidem imediatamente abaixo da linha que lista dois
claims que só existem em um deles, e declara a condição do lado do legado **satisfeita** quando
ela não está. O regime não é hipotético para esta entrega: é o que a própria `resultado.md` §2
chama de achado — *"o dia em que deixar de ser zero é achado"*. O mecanismo escrito para tornar
esse dia visível é o que passa a mentir nele.

**Menor conserto:** trocar a condição do ternário de `claims_so_legado` para
`claims_so_legado + claims_so_research`. Uma linha.

### Achado 3 — `menor` — `AGENTS.md` §2.4 não é a norma citada, e a citação errada já foi publicada no `index.md` e no comentário de `projetar.js`

A entrega §3, o comentário novo em `projetar.js` e o texto agora renderizado em
`research/projecoes/index.md` citam `AGENTS.md` §2.4 como a norma de que o legado permanece
autoritativo enquanto a fase for `preparada`. Conferido no corpo:

```
$ grep -nE "^### 2\.[0-9]+" AGENTS.md
66:### 2.4 Todo número cita sua fonte
$ grep -n "autoritativo" AGENTS.md
252:conteúdo legado que o manifesto declara continua autoritativo enquanto a entidade estiver em
```

A linha 252 está em **`## 4. Onde está a norma`**, não em §2.4. A regra existe e a entrega a
enunciou corretamente — só o endereço está errado. A `tarefa.md` já trazia a mesma citação no
ramo (b) do critério de morte, então o erro foi herdado, não inventado; mas foi propagado para
a superfície mais lida do projeto em vez de conferido.

**Menor conserto:** trocar `AGENTS.md §2.4` por `AGENTS.md §4` nos três lugares (entrega,
comentário de `projetar.js`, string de `renderIndex`), e uma nota no `.log.md` da `tarefa.md`.

### Achado 4 — `menor` — o critério de aceitação pedia a saída de `npm test` e de `validar.js`, e a entrega dá dois números sem comando

A entrega registra *"`npm test` 238 passando, 0 falhando"* e *"`validar.js` passa com 4524
documentos"* dentro de uma célula de tabela. Hoje eu medi **241 passando** e **4561 documentos**.
A diferença é deriva legítima, e eu a rastreei antes de chamá-la de defeito:

```
$ git diff d14ff8ee..HEAD --stat -- research/testes/
 research/testes/operacao.test.js | 137 ++++++++++++++++--
```

132 linhas de teste entraram **depois** da entrega (18:44), o que explica +3 testes. Não é
afirmação falsa. É que, sem o comando e sem o commit ao lado do número, não havia como
distinguir deriva de erro sem eu ir ao `git log` — e `AGENTS.md` §2.10 pede exatamente esse par.

**Menor conserto:** colar a linha final de cada comando, com o SHA em que rodou.

## Explicação rival

**A explicação mais barata para todos os números da entrega é que a lista de claims não mudou
nada.** Como `so_research` é 0, a união é elemento a elemento idêntica a `registry.claims`: as
80 saem do mesmo `registry.claims.map(...)` de antes, e o que a projeção ganhou de observável é
o campo `presente_em` mais uma seção de texto. Nada na saída medida hoje distingue *"enumera
pela união"* de *"enumera do REGISTRY e rotula cada linha"*.

**Ela foi excluída, e não pela palavra do código.** O comportamento que separa as duas hipóteses
mora inteiro no ramo `so_research > 0`, que nenhum teste exercita. Eu o exercitei: criei
`research/evidencias/brain/C-999/evidencia.md` com `legado_id: C-999` (sem linha no `REGISTRY`),
rodei, e removi em seguida (`git status` limpo depois).

```
claims: 81 | so_research: ["C-999"]
- so em `research/`, sem linha no `REGISTRY`: **1** — C-999
```

O ramo funciona: não explode, o total sobe para 81 e o ID é nomeado na seção. A união é real,
não decorativa. A rival cai — mas só depois desse teste, não antes, e a entrega não o traz.

Observação que fica: nesse regime o claim `C-999` aparece **apenas** na linha de reconciliação;
com `frontier: null` ele não entra em fronteira nenhuma do `index.md`. É coerente com o propósito
declarado (nomear a divergência), e por isso não é achado.

## O que não caiu

- **Os três ramos do critério de morte, medidos por mim, um a um.** (a) a projeção publica 80 =
  80 do `REGISTRY` e nomeia os 10; (b) `applyResearchOwnership` está literalmente intocada no
  diff — a única ocorrência é um comentário — e a sobreposição segue só em `migrada`; (c)
  `npm test` 0 falhando e `validar.js` `PASSOU`.
- **A recusa da troca cega está certa, e é a melhor decisão da entrega.** Cumprir a instrução 1
  ao pé da letra teria disparado o ramo (a) do próprio critério de morte. O executor mediu antes
  de codar e recusou; isso é o comportamento pedido, não desobediência.
- **O teste não foi afrouxado no eixo que carrega peso.** O antigo
  `graph.claims.length === registry.claims.length` comparava a lista **pós-pipeline** contra um
  `parseRegistryFile` independente. O substituto
  `graph.claims.length === registry.claims.length + so_research.length` faz o mesmo: como
  `reconciliacao` é calculada **antes** de `applyResearchOwnership` / `applyOpenObjections` /
  `applyRegistryContradictions`, se qualquer uma delas derrubar um claim a igualdade quebra.
  Tentei derrubar esta parte e não consegui. Duas das cinco asserções novas
  (`ambos + so_legado.length === registry.claims.length` e
  `stats.claims_so_legado === so_legado.length`) são verdadeiras por construção e não podem
  falhar — são inofensivas, mas não são evidência de nada. A que tem conteúdo próprio é a
  `assert.match(renderIndex(graph), /## Reconciliacao das duas camadas/)`: exige que a distância
  seja **publicada**, não só calculada.
- **Não há truncamento silencioso do lado de `research/`.** `research/evidencias/brain/` tem 83
  diretórios e só 70 têm `evidencia.md`; `enumerarClaims` pula os outros 13 sem dizer nada. Fui
  atrás de quais são: `R-01` a `R-13`, os dossiês de **retratação**, que não são claims e cuja
  contagem (13) bate com `retractions_total`. O pulo está correto.
- **A honestidade da §6.** A entrega declara que isto **não** solta `fontes-legadas/` e nomeia os
  dois itens que restam. Conferi o segundo: 630 linhas em `propriedade.md`, 256 `preparada` e
  374 `validada`, **nenhuma** `migrada`. Está certo, e é o oposto de inflar o próprio resultado.

## Oportunidades

- **OP-532** (`registro`, de T-131) — a projeção publica o par que libera a leitura do legado
  (10 dossiês, 70 promoções) e nada no fluxo observa esse par periodicamente. Encaminhada da
  proposta 1 do executor.
- **OP-533** (`registro`, de T-131) — `presente_em` e `graph.reconciliacao` existem no
  `graph.json` e nenhum consumidor os lê: `grep -rn presente_em` fora de `research/tarefas/`
  devolve `projetar.js` e `nucleo.test.js`, e mais nada — `public/index.html` e a API de
  `brain.js` não citam o campo. Encaminhada da proposta 3, e verificada antes de aceitar.
- **T-136** criada da proposta 2 — decidir o portão de `hash_legado`. Aceita porque nasce do
  resultado (a §6 mediu que este é o item que de fato prende) e traz critério de morte binário
  nos dois desfechos.
- **OP-534** (`defeito`, classe `divergencia-nao-comparada`, papel-alvo `agente-cientifico`) — `prova-contexto.md` declarou a tabela de
  exclusões **vazia** enquanto o bundle omitia quatro das cinco `ENTRADAS POR CAMINHO` da
  `tarefa.md`. Uma tabela de exclusões que só lista o que o montador escolheu excluir
  explicitamente — e não o que a tarefa pediu por caminho e não entrou — não sustenta a
  pergunta 10 do papel de crítico, que é o controle que substituiu a separação
  montador × executor em 2026-08-25.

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

## research/tarefas/T-131/outbox/resultado.md

---
id: RES-T-131
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-131
ator: agente-1
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# RES-T-131 — `projetar.js` enumera pela união e publica a distância entre as camadas

**Estado de execução: `passou`.** Os três ramos do critério de morte foram medidos e nenhum
disparou. **Reentrega** após devolução por defeito formal (evento `000010`, ator `agente-3`).

> **Esta reentrega não rejulga mérito.** O parecer `RC-T-131` (severidade `maior`, não
> bloqueante) segue como está. O que muda aqui é a forma da entrega, mais os dois defeitos de
> conteúdo que a devolução mandou levar junto.

---

## 0. O que a devolução cobrou, e onde está a resposta

| cobrança do evento `000010` | onde |
|---|---|
| FALTA 1 — `index.md` **antes e depois** | §2 |
| FALTA 2 — saída de `npm test` e de `validar.js`, com comando | §5 |
| defeito (i) — critério de encerramento mente no regime `so_legado=0, so_research>0` | §3 |
| defeito (ii) — `AGENTS.md` §2.4 é endereço errado da norma de autoridade | §4 |
| ATENDIDAS — reconciliação com números e lista dos 10; autoridade não mudou | §2, §6 |

**Sobre o texto sugerido pela devolução:** medi de novo antes de aplicar, como §9.1 manda. Os
dois defeitos reproduzem exatamente como descritos, com uma diferença que registro em §4: o
endereço `AGENTS.md` §2.4 vem do próprio `tarefa.md`/`instrucoes.md` (bundle congelado, item 3
das instruções), não foi inventado pela execução. Corrigi na projeção; o bundle não se
reescreve.

**Números da devolução que não reproduzem, e a razão é a que ela mesma dá.** A devolução mediu
`npm test` 242 passando de 244 e `validar.js` 4665 documentos; eu meço agora 245 de 247 e 4667.
O baseline sem os meus dois testes é 243 de 245 (§5). Os documentos crescem a cada rodada do
próprio fluxo — eventos, oportunidades, logs. **Por isso o número sem o comando ao lado não se
distingue de erro, que é exatamente o que a devolução reprovou.** Todos os números abaixo saem
com o comando que os produziu.

---

## 1. A troca cega foi recusada, e essa é a decisão da entrega

A tarefa pedia enumerar de `research/`. **Medido antes de codar:** o `REGISTRY` tem **80**
claims e `research/evidencias/brain/` tem **70** dossiês. Trocar a fonte publicaria 70 e sumiria
com **10** — `C-012`, `C-013`, `C-020`, `C-043`, `C-044`, `C-083`, `C-092`, `C-093`, `C-094` e
`C-112` — sem nenhum sinal para o leitor.

Projeção que encolhe sem se declarar é **pior** que projeção legada, porque parece completa. É o
ramo (a) do critério de morte, e ele existia justamente para impedir que eu fizesse o que foi
pedido literalmente.

**O que foi feito no lugar:** a lista passa a ser a **união** das duas camadas, cada claim
carrega `presente_em` (`ambos` | `so_legado` | `so_research`), e a projeção **publica a
distância**.

---

## 2. `index.md` antes e depois

**Comandos.** O commit que mudou `projetar.js` por `T-131` é `d14ff8ee`; o pai por extenso é
`8e2e963856ec3829a61acff4579a0f5ea817aa5c`. O SHA do pai foi obtido por
`git rev-list -1 --skip=1 d14ff8ee` e usado por extenso — **sem `^`** —, por `agente-cientifico`
§6.5.

```
git show 8e2e963856ec3829a61acff4579a0f5ea817aa5c:research/projecoes/index.md
node research/ferramentas/projetar.js
```

**Digests, `sha256` com `CRLF → LF`** (política `* text=auto eol=lf` de `.gitattributes`):

| versão | linhas | `sha256` (LF) |
|---|---|---|
| ANTES (`8e2e963856ec...:research/projecoes/index.md`) | 130 | `0b7a58ec4cce2f1a9a4e3ac8007d1463134a2ffa3923395b5a5ff5f6733ee552` |
| DEPOIS (disco, após este conserto) | 152 | `b6e8dd6dbff15baaad1b0b4f50376aa0376cf1a1db5e7569cf4d49666d4c1527` |

Comando dos digests:
`git show <sha>:research/projecoes/index.md | tr -d '\r' | sha256sum` e
`tr -d '\r' < research/projecoes/index.md | sha256sum`.

### ANTES — `git show 8e2e963856ec...:research/projecoes/index.md`, linhas 12–21

```
- Claims: 80
- Confirmados: 72
- Parciais: 4
- Retratados: 4
- Retratacoes registradas: 13
- **Contestados** (parecer critico bloqueante aberto): 0
- **Contradicao no REGISTRY** (prosa diz retratado, tabela diz outra coisa): 1
- **Com vizinhanca externa registrada**: 3

> `VIZINHANCA EXTERNA` aponta trabalho publicado FORA deste projeto que incide sobre o
```

`grep -c 'Reconcilia'` nessa versão devolve **0**: a seção não existia.

### DEPOIS — `research/projecoes/index.md`, linhas 18–42

```
- **Contradicao no REGISTRY** (prosa diz retratado, tabela diz outra coisa): 1
- **Com vizinhanca externa registrada**: 3

## Reconciliacao das duas camadas

> A lista acima e a UNIAO de `research/evidencias/brain/` com a tabela do `REGISTRY`, e nao
> uma nem outra. Ate 2026-08-31 ela saia so do legado; enumerar so de `research/` teria
> publicado menos claims sem dizer quais faltavam, que e pior — projecao que encolhe sem se
> declarar parece completa.

> **Isto nao e autoridade.** Enquanto a fase for `preparada`, o CONTEUDO do claim continua
> vindo do legado (`AGENTS.md`:252, sob "## 4. Onde esta a norma"; a tabela por entidade e
> `research/migracao/propriedade.md`). O que esta secao mede e quem esta na lista, nao de onde
> vem o texto de quem esta nela.

- nas duas camadas: **70**
- so no legado, ainda sem dossie em `research/`: **10** — C-012, C-013, C-020, C-083, C-112, C-043, C-044, C-092, C-093, C-094
- so em `research/`, sem linha no `REGISTRY`: **0**

> **Quando a leitura do legado pode cair:** quando as duas listas acima ficarem vazias
> E todas as entidades estiverem em fase `migrada`. As duas condicoes, nao uma. Hoje
> falta dossie em `research/` para 10 claim(s), e nenhuma das 630 entidades do manifesto alcancou a fase `migrada`
> — a promocao tem comando proprio desde 2026-08-31 (`migrar.js promote`) e e ato do
> revisor-integrador, nao desta projecao.
```

### O que o antes/depois mostra, e que só aparece com os dois lado a lado

**`- Claims: 80` é idêntico nas duas versões.** A contagem visível não mudou — o que mudou é
**de onde a lista sai** (união, não só o `REGISTRY`) e o fato de a distância entre as camadas
passar a ser **publicada**. Sem o "antes", a seção nova pareceria ter corrigido uma contagem
errada; ela não corrigiu contagem nenhuma. **Isso é o ramo (a) não disparando:** os 80 continuam
80 justamente porque a troca cega foi recusada.

---

## 3. Defeito (i) — o critério de encerramento mentia no regime que ele existia para tornar visível

**Reproduzido, não aceito por sugestão.** Antes do conserto, o ramo em `renderIndex` era
condicionado a `graph.meta.stats.claims_so_legado` **sozinho**. No regime `so_legado == 0` com
`so_research > 0` ele caía no ramo `else` e publicava *"As duas camadas enumeram o mesmo
conjunto"* **duas linhas abaixo** da linha que lista os claims que só existem em uma delas.

**Controle positivo:** o mesmo script, apontado para o `projetar.js` de `bfe85ba6` (antes do
conserto), tem de **falhar** — e falha exatamente no regime nomeado, e só nele.

```
git show bfe85ba6:research/ferramentas/projetar.js > research/ferramentas/projetar-antes-T131.tmp.js
node research/tarefas/T-131/outbox/codigo/regime-so-research.js research/ferramentas/projetar-antes-T131.tmp.js
rm -f research/ferramentas/projetar-antes-T131.tmp.js
```

Saída (código de saída `1`):

```
PASSOU  so_legado=10 so_research=0  (regime de hoje)
FALHOU  so_legado=0  so_research=3  (o regime que mentia)
        publica "As duas camadas enumeram o mesmo conjunto": true (esperado false)
        linha: > **As duas camadas enumeram o mesmo conjunto.** Falta so a fase: a leitura do legado
PASSOU  so_legado=4  so_research=3  (as duas divergem)
PASSOU  so_legado=0  so_research=0  fase incompleta
PASSOU  so_legado=0  so_research=0  fase completa

4/5 regimes corretos, 1 falhando
```

**Depois do conserto**, `node research/tarefas/T-131/outbox/codigo/regime-so-research.js`
(sem argumento, mede o `projetar.js` vivo), código de saída `0`:

```
PASSOU  so_legado=10 so_research=0  (regime de hoje)
PASSOU  so_legado=0  so_research=3  (o regime que mentia)
PASSOU  so_legado=4  so_research=3  (as duas divergem)
PASSOU  so_legado=0  so_research=0  fase incompleta
PASSOU  so_legado=0  so_research=0  fase completa

5/5 regimes corretos, 0 falhando
```

**O conserto:** o gatilho passou a ser `claims_so_legado + claims_so_research`, e o texto nomeia
**qual** das duas divergências está aberta (`descreveDivergencia`), em vez de assumir que é
sempre falta de dossiê. O script está em `outbox/codigo/regime-so-research.js` (§9.6 autoriza
`outbox/codigo/*.js`), e o regime foi ancorado em `research/testes/nucleo.test.js` para não
regredir — ver §5.

### Um terceiro enunciado da mesma classe, achado ao consertar (§7: anomalia não se silencia)

A **segunda metade** do mesmo critério dizia, em prosa fixa, *"a fase `migrada` ainda nao foi
alcancada por nenhuma entidade"*. Isso é literal, não medido: no dia da primeira promoção a
linha passaria a mentir do mesmo jeito, e no mesmo parágrafo que eu estava certificando.

**Declaro que ampliei o conserto para incluí-la**, porque é o bloco que a devolução mandou
consertar e deixar uma mentira conhecida ali dentro seria pior. `buildGraph` passou a publicar
`entidades_total` e `entidades_migradas`, contados de `research/migracao/propriedade.md`, e o
texto sai de `descreveMigracao`. **Hoje isso rende "nenhuma das 630 entidades do manifesto
alcancou a fase `migrada`"** — o mesmo fato de antes, agora contado. As 630 batem com
`AGENTS.md`:253 (*"as 630 estão nessas três fases, nenhuma chegou a `migrada`"*).

Isto **não** toca a autoridade: `applyResearchOwnership` segue intocado (§6). Contar em que fase
a entidade está é diferente de mudar de onde vem o conteúdo dela.

---

## 4. Defeito (ii) — `AGENTS.md` §2.4 é o endereço errado

**Conferido no corpo, não aceito por sugestão:**

```
grep -n '^### 2\.\|^## ' AGENTS.md
```

- `AGENTS.md`:66 → `### 2.4 Todo número cita sua fonte`;
- `AGENTS.md`:238 → `## 4. Onde está a norma`;
- `AGENTS.md`:251–255 → *"`legacy/` foi excluída em 2026-08-26 … O conteúdo legado que o
  manifesto declara continua autoritativo enquanto a entidade estiver em fase `legado`,
  `preparada` ou `validada` — as 630 estão nessas três fases, nenhuma chegou a `migrada`"*.

`grep -n '2\.4' research/ferramentas/projetar.js` achava o endereço errado em **duas**
ocorrências: `:245` (comentário) e `:432` (texto renderizado, que ia parar em `index.md`). As
duas foram corrigidas para `AGENTS.md`:252, sob `## 4. Onde está a norma`, mais o ponteiro para
`research/migracao/propriedade.md`, que é a tabela por entidade.

**Registro a procedência do erro, e ela não é da execução:** `AGENTS.md` §2.4 aparece como
endereço da norma de autoridade no item 3 do próprio `instrucoes.md` e do `tarefa.md`
(*"`applyResearchOwnership` ja faz isso e a regra e de `AGENTS.md` §2.4"*). A execução propagou
o endereço do bundle. **Não reescrevo o bundle congelado** — §9.1 é explícito, faixa autenticada
por `sha256` não se reescreve depois do resultado. Corrigi onde a projeção publica, que é a
superfície lida, e declaro aqui a origem para quem for consertar o texto da tarefa.

---

## 5. `npm test` e `validar.js` — as saídas, com os comandos

### `npm test`

```
npm test
```

Cauda da saída:

```
ℹ tests 247
ℹ suites 0
ℹ pass 245
ℹ fail 0
ℹ cancelled 0
ℹ skipped 2
ℹ todo 0
ℹ duration_ms 37736.5638
```

Os 2 `skipped` são declarados no próprio output e não são falha:
`frontend nao contem escrita nem segunda fonte estatica do grafo` e
`CLI retorna codigo diferente de zero para Registry invalido`, ambos com a justificativa
*"sai com a pasta"* (`legacy/`).

**Baseline, para o delta não ser afirmado sem medida.** Restaurei o `nucleo.test.js` de
`bfe85ba6` sobre o `projetar.js` já consertado e rodei de novo:

```
git show bfe85ba6:research/testes/nucleo.test.js > research/testes/nucleo.test.js
npm test
```

```
ℹ tests 245
ℹ pass 243
ℹ fail 0
ℹ skipped 2
```

**Delta = +2 testes, +2 passando, 0 falhando** — exatamente os dois que acrescentei
(`git diff --numstat bfe85ba6 HEAD -- research/testes/nucleo.test.js` → `44	0`, isto é 44
inserções e 0 remoções, nenhum teste existente afrouxado ou removido; o repositório tem hook de
autocommit, então o diff é contra `bfe85ba6` e não contra a árvore de trabalho). O `nucleo.test.js` foi restaurado ao meu conserto antes
da medição final acima.

Os dois testes novos, em `research/testes/nucleo.test.js`:

1. `criterio de encerramento nao declara coincidencia enquanto qualquer camada divergir` —
   percorre os quatro regimes, e não só o vivo. Foi por só o regime vivo ser exercível que o
   defeito (i) passou;
2. `a projecao cita a norma de autoridade no endereco que existe` — ancora `AGENTS.md`:66 como
   §2.4 e `AGENTS.md`:252 como a norma de autoridade, e recusa `AGENTS.md` §2.4 em `index.md`.

### `validar.js`

```
node research/ferramentas/validar.js
```

Saída completa (código de saída `0`):

```
[RESEARCH] PASSOU: 4667 documentos, 4667 IDs
```

### `projetar.js`

```
node research/ferramentas/projetar.js
```

```
[PROJECAO] PASSOU: 80 claims, 13 retratacoes
[PROJECAO] 3 claim(s) com vizinhanca externa registrada — selo neutro, nao e apoio nem contestacao.
[PROJECAO] AVISO: 1 claim(s) com contradicao no REGISTRY — a projecao marca, nao resolve: resolver e revisao cientifica sobre o registro canonico.
```

`sha256` (LF) de `research/ferramentas/projetar.js` após o conserto:
`32c39e5c820a159e04e6e4ccb68193de9cd093c3b25b700826bbed7482d43b13`
(`tr -d '\r' < research/ferramentas/projetar.js | sha256sum`).

---

## 6. Autoridade não mudou, e a entrega afirma isso explicitamente

`applyResearchOwnership` continua sobrepondo campos **apenas** em fase `migrada`
(`research/ferramentas/projetar.js`:77 — `if (!ownership || ownership.fase !== "migrada") return claim;`,
linha inalterada por esta tarefa e por este conserto). Enquanto a fase for `preparada`, o
conteúdo do claim segue vindo do legado, por `AGENTS.md`:252 — **não** por §2.4, ver §4.

**Enumerar é dizer quem está na lista; autoridade é dizer de onde vem o conteúdo de quem está
nela.** As duas se parecem e são coisas diferentes — o ramo (b) do critério de morte existia
para essa confusão, e não disparou.

O que o conserto acrescentou ao lado da autoridade — `entidades_total` e `entidades_migradas` —
é **leitura** do manifesto para uma frase de texto, não caminho de conteúdo: nenhum campo de
claim passa a vir de outro lugar por causa dele.

---

## 7. Veredito, ramo por ramo

| ramo | veredito | como foi medido |
|---|---|---|
| **(a) TRUNCAMENTO SILENCIOSO** | **NÃO DISPAROU.** A projeção publica 80 claims e nomeia os 10 que só existem no legado | `node research/ferramentas/projetar.js` → `80 claims`; `index.md` §Reconciliacao lista os 10 (§2) |
| **(b) AUTORIDADE TROCADA** | **NÃO DISPAROU.** `applyResearchOwnership` intocado; sobreposição só em `migrada` | `projetar.js`:77, linha inalterada (§6) |
| **(c) REGRESSÃO** | **NÃO DISPAROU.** `npm test` 245/247, 0 falhando; `validar.js` PASSOU com 4667 documentos; `projetar.js` regenera com 80 claims e 13 retratações | comandos e saídas em §5 |

---

## 8. O teste mudou de enunciado, e não foi afrouxado

`"projecao viva representa o REGISTRY completo"` afirmava `graph.claims.length ===
registry.claims.length`. Com a união, essa igualdade vale **só enquanto** não houver dossiê sem
linha no legado — ela viraria falsa exatamente no caso que a mudança existe para tornar visível.

Passou a afirmar a **relação**, que é verdadeira nos dois regimes:

- `claims.length === registry.claims.length + so_research.length`
- `ambos + so_legado.length === registry.claims.length`
- cada ID em `so_legado` sai marcado `presente_em: "so_legado"`
- `renderIndex` contém a seção de reconciliação — a distância tem de ser **publicada**, não só
  calculada

O piso `>= 79` do REGISTRY continua, pela razão que o comentário dele já declarava. Este
conserto **não** mexeu nesse teste: `git diff --numstat bfe85ba6 HEAD -- research/testes/nucleo.test.js`
devolve `44	0` — 44 inserções e 0 remoções (§5).

---

## 9. Oportunidades que a ordem roteou para esta rodada

- **`OP-534`** — *o bundle omite 4 das 5 `ENTRADAS POR CAMINHO`*. **Confirmo, e ela alcança
  este conserto:** `find research/tarefas/T-131/bundle/arquivos -type f` devolve 37 arquivos, e
  `projetar.js`, `projetar-espinha.js`, `research/evidencias/brain/` e `nucleo.test.js` **não
  estão entre eles**. Toda a §3, a §4, a §5 e a §6 foram medidas na cópia viva, pela mesma razão
  que a devolução declarou ao medi-las: o objeto da tarefa não está no bundle. **Declaro o
  conflito em vez de omiti-lo** (papel §0.5) — é defeito da montagem, já registrado, e não o
  conserto sozinho na outbox. A oportunidade fica aberta;
- **`OP-533`** — *`presente_em` e `graph.reconciliacao` existem no `graph.json` e nenhum
  consumidor os lê*. **Li; o arquivo é um registro sem corpo preenchido** (seções
  `## Oportunidade`, `## Por que vale`, `## Critério de morte` vazias). Não a resolvo aqui:
  o `CRITERIO DE ACEITACAO` de `T-131` não pede consumidor, e fazer `public/index.html` e a API
  de `brain.js` lerem o campo é trabalho de outra tarefa, com critério de morte próprio. Fica
  aberta;
- as outras 10 da ordem (`OP-236`, `OP-237`, `OP-247`, `OP-250`, `OP-252`, `OP-257`, `OP-259`,
  `OP-260`, `OP-266`, `OP-271`) chegaram por `papel_alvo declarado`, são sobre labs e bundles de
  `T-053`/`T-059`/`T-075`/`T-076`/`T-077`/`T-079`, e nenhuma toca `projetar.js` nem a projeção.
  Nada a fazer nesta rodada;
- `oportunidades_omitidas`: 81 de 93 ficaram fora do teto de 12. Registro que **não** as li —
  `node research/ferramentas/oportunidades.js listar --papel-alvo agente-cientifico --estado aberta`
  lista o resto.

---

## 10. O que isto NÃO resolve

**Não solta `fontes-legadas/`.** Este era o item 2 de três, e os outros dois seguem de pé:

1. faltam **10 dossiês** (`T-127` prepara 8; `C-012` e `C-013` ficam fora por contradição viva
   registrada em `OP-020`);
2. **630 linhas** de `propriedade.md` declaram `origem_legada` em `fontes-legadas/` com
   `hash_legado`, e `propriedade.js` exige o arquivo vivo e batendo **em toda fase, inclusive
   depois de `migrada`**. Nenhuma migração solta um byte dali. É decisão de norma, não conserto.

E não promove nada: as 70 entidades seguem em `preparada`, e promover é ato do
revisor-integrador com comando próprio (`migrar.js promote`, de `T-128`).

**Instrução 5 continua não executada**, como o parecer `RC-T-131` já registrou: não comparei
`projetar-espinha.js` com `enumerarClaims` para achar reuso, e as duas enumerações sobre
`research/evidencias/brain/` seguem separadas. Não a executo nesta rodada porque a devolução é
por **defeito formal** e o escopo dela são os dois defeitos nomeados mais a evidência faltante;
executar a instrução 5 agora seria trabalho novo sob uma devolução de forma. Fica para quem
julgar o mérito decidir se pede tarefa derivada.

---

## 11. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

**Estrutura abstrata:** *um mecanismo escrito para tornar um estado futuro visível é testado
apenas no estado presente, e por isso mente exatamente no dia para o qual foi escrito.* O ramo
`else` do critério de encerramento só era alcançável no regime que ainda não existe — então
nenhuma execução real jamais o exercitou, e ele saiu errado sem que nada apitasse.

**Frentes candidatas, todas neste repositório:**

- os ramos de `validar.js` e `propriedade.js` que só disparam em fase `migrada` — nenhuma
  entidade chegou lá, logo nenhum deles jamais rodou contra dado real;
- `migrar.js promote` (escrito por `T-128`), cujo caminho de sucesso nunca foi exercido por
  uma promoção de verdade;
- toda prosa gerada que afirma um estado global em literal em vez de contá-lo — a mesma classe
  do terceiro enunciado da §3.

**Custo real de testar:** baixo e conhecido — é o que fiz aqui: injetar o estado futuro num
grafo sintético e afirmar sobre o texto publicado. Os dois testes da §5 custaram 44 linhas.

**Risco de falsa analogia:** o padrão vale para **texto derivado de estado**, onde a saída é
inspecionável barato. Não se transfere para ramos cujo estado futuro exige migrar dados de
verdade: ali o teste sintético prova que o ramo renderiza, não que o dado real o alcança da
forma suposta. Confundir os dois compraria confiança sem medição — que é o defeito consertado
aqui, com outro nome.

## research/tarefas/T-131/outbox/propostas.md

---
id: PROP-T-131
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
decidido_por: agente-2
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: a projecao agora publica quando o legado pode cair, e ninguem le esse numero periodicamente
- decidido_por: agente-2
- objetivo: index.md passou a declarar as duas condicoes que liberam a leitura do REGISTRY — zero claims so no legado e todas as entidades em migrada — mas nada no fluxo observa esse par nem avisa quando ele fecha; hoje sao 10 e 70, e quem descobrir que zerou vai ser quem por acaso reler a projecao.
- morte: nao se aplica, e registro.
- porque: T-131 escreveu o criterio de encerramento dentro da propria projecao para o progresso ficar visivel, e visivel nao e o mesmo que observado. A retrospectiva ja tem o habito de medir distancia e agora tem a secao Encerrados, que compara contador com contador — os dois numeros cabem la. Tipo: registro.

### tarefa: decidir o que fazer com o portao de hash_legado, que e o unico bloqueio real para excluir fontes-legadas
- decidido_por: agente-2
- objetivo: 630 linhas de propriedade.md declaram origem_legada em fontes-legadas/ com hash_legado, e propriedade.js exige o arquivo existir e bater em TODA fase, inclusive depois de migrada; decidir se a coluna deixa de apontar para pasta viva, se a regra passa a valer so ate a fase migrada, ou se a pasta fica para sempre.
- morte: se a decisao for que a pasta fica, a tarefa entrega isso escrito e encerra — resultado legitimo, e melhor que a expectativa tacita de que migrar um dia a dispensa; se a decisao mudar a regra, a tarefa falha se a mudanca deixar qualquer proveniencia sem conferencia, porque afrouxar o portao para excluir a pasta seria trocar integridade por espaco em disco.
- porque: T-131 fechou o item 2 dos tres que a investigacao anterior mediu, e mediu de novo que este e o item que de fato prende: migrar as 70 entidades nao solta um byte de fontes-legadas. Enquanto isso nao for decidido, todo trabalho de migracao e feito sob a expectativa de um desfecho que a regra atual nao permite. E decisao de norma e por isso o papel_alvo e o dono. Tipo: registro.

### oportunidade: presente_em e um campo novo do grafo e nenhum consumidor o le ainda
- decidido_por: agente-2
- objetivo: cada claim de graph.json passou a carregar presente_em (ambos, so_legado, so_research) e a reconciliacao esta em graph.reconciliacao, mas so index.md os exibe; o index.html e a API de brain.js seguem sem mostrar de qual camada cada claim veio.
- morte: nao se aplica, e registro.
- porque: o campo existe para que a distancia entre as camadas seja legivel em qualquer superficie, e hoje ela e legivel em uma so. Quem ler o grafo pela API continua sem saber que 10 claims nao tem equivalente em research/. Tipo: defeito, classe divergencia-nao-comparada.

## Decisão de agente-2 em 2026-08-31

- **criada** `T-136` — decidir o que fazer com o portao de hash_legado, que e o unico bloqueio real para excluir fontes-legadas
- **encaminhada** 1 (a projecao agora publica quando o legado pode cair, e ninguem le esse numero periodicamente): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 3 (presente_em e um campo novo do grafo e nenhum consumidor o le ainda): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **aviso** 2 (decidir o que fazer com o portao de hash_legado, que e o unico bloqueio real para excluir fontes-legadas): sem '- classe:'; sera gravada a classe default 'pesquisa'

## research/tarefas/T-128/outbox/resultado.md

---
id: RES-T-128
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-128
ator: agente-1
criado_em: 2026-08-31
atualizado_em: 2026-09-09
---

# RES-T-128 — `migrar.js promote`, os quatro portões, e a cobertura que faltava no portão 2

**Estado de execução: `passou`. Rigor alcançado: R2** (medição reproduzível, com controle
positivo e negativo, sem promover entidade de produção).

Esta é a **segunda volta** de `T-128`. A primeira entregou o comando e foi devolvida por
`RC-T-128`, bloqueante. O achado 1 (`OP-530`, guarda pós-escrita que era código morto) foi
consertado e encerrado; o achado 2 (`OP-579`) sobreviveu e **é o objeto desta volta**: o portão
2 tinha cobertura zero em teste. Esta entrega mede o portão 2 nas duas direções e prova a
cobertura por mutação.

---

## 0. O que mudou nesta volta, e só isso

| arquivo | mudança | sha256 (LF; `.gitattributes` declara `text=auto eol=lf`) |
|---|---|---|
| `research/testes/nucleo.test.js` | **+63 linhas**: um bloco de teste novo | `0fd9dd9c395b34ad69e66eb9edff00628575541fc63482b6be856c0ab6ec7ae7` |
| `research/ferramentas/migrar.js` | **nenhuma** — intocado nesta volta | `9e299a42999e54af094385bd9022a329cf68d33d9ed324ae1c8441da853cce44` |

`git diff --stat` sobre a superfície de código desta rodada: `1 file changed, 63 insertions(+)`.
Nenhum dos dois arquivos contém CRLF (contagem medida: 0), então o digest bruto e o normalizado
coincidem.

---

## 1. Ramo (a) do critério de morte — DUPLICATA: **não disparou**

Refeito nesta volta, e o denominador é declarado: **47** arquivos `.js` sob
`research/ferramentas/` (`find research/ferramentas -name "*.js" -type f | wc -l`).

Desses, **10** mencionam `propriedade.md` e apenas **3** escrevem nele. O critério não foi
"tem uma escrita no arquivo", e sim uma chamada de escrita cujo alvo é a *variável do caminho do
ledger* — `atomicWrite|writeFileSync|appendHistory` aplicado a `OWNERSHIP` / `ownershipPath`:

| arquivo | o que faz com a coluna `Fase` |
|---|---|
| `research/ferramentas/migrar.js` | `prepare-claim` e `prepare-retraction` **inserem** linha nova com `preparada`; `promote` é o único que **atualiza** para `migrada` |
| `research/ferramentas/preparar-linhagem.js` | insere com `preparada` **fixa no literal** (`linhaPropriedade`) |
| `research/ferramentas/recertificar.js` | reescreve **só** a célula `hash_legado`; não toca `Fase` |

Os outros 7 que mencionam `propriedade.md` (`evidencia.js`, `montar-contexto.js`,
`projetar-espinha.js`, `projetar.js`, `propriedade.js`, `tarefas.js`, `validar.js`) apenas leem
ou validam. `grep` por `migrada` em `research/ferramentas/*.js` devolve **escrita** somente em
`migrar.js`; em `projetar.js` e `projetar-espinha.js` as ocorrências são leitura de fase.

**Não há rota duplicada, e o ramo (a) não disparou.** O denominador acima é sobre
`research/ferramentas/`, que é onde a `tarefa.md` mandou procurar — não é afirmação sobre o
repositório inteiro.

---

## 2. Ramo (b) — PORTÃO FROUXO: **não disparou**, e agora com a prova que faltava

O critério exige *um teste que TENTA cada um dos três e espera recusa*. Estado por portão
**depois** desta volta:

| # | portão | erro | recusa exercitada por teste | onde |
|--:|---|---|---|---|
| 1 | fase é `preparada` ou `validada` | `FASE_NAO_PROMOVIVEL` | **sim** — tenta com `migrada` e com `legado` | `nucleo.test.js`, bloco antigo |
| 2 | `compare-claim` devolve `ok` | `DOSSIE_DIVERGE` | **sim — novo nesta volta** | `nucleo.test.js`, bloco novo |
| 3 | nenhum parecer bloqueante aberto | `PARECER_BLOQUEANTE_ABERTO` | **sim** | `nucleo.test.js`, bloco antigo |
| 4 | `Destino` existe em disco | `DESTINO_AUSENTE` | **sim** | `nucleo.test.js`, bloco antigo |

Mais a guarda pós-escrita (`PROMOCAO_INVALIDA`, o conserto de `OP-530`) e as duas guardas de
chamada (`--ator` ausente; `--motivo` com menos de 30 caracteres), todas já cobertas.

### 2.1 Por que o portão 2 estava descoberto

`promoteEntity` põe o portão 2 atrás de `if (/^C-[0-9]+$/.test(entityId))`. Todas as entidades
do bloco antigo são `TST-001`, `TST-002`, `TST-003` e `TST-404`, e **nenhuma casa com esse
padrão**: `comparePreparedClaim` nunca era chamada de dentro de `promoteEntity` em teste — nem
no caminho de recusa nem no caminho feliz.

### 2.2 O teste novo, e por que ele atravessa nas duas direções

Só a recusa não bastaria: **um portão que recusasse tudo também passaria num teste que só mede
recusa.** Por isso o bloco tem os dois lados, sobre a mesma fixture — `obsidian/brain/REGISTRY.md`
copiado da raiz legada real, `propriedade.md` semeado com histórico companheiro, e `prepareClaim`
gravando os três digests legados que a comparação confere (escrever a linha do ledger à mão
pularia justamente o objeto do teste):

- **recusa** — o `REGISTRY` deriva *depois* da preparação (um byte acrescentado), então
  `legado_registry_sha256` para de bater. Medido: `DOSSIE_DIVERGE`, mensagem
  *arquivo REGISTRY mudou desde a preparacao*. O teste também assere que o ledger sai **byte a
  byte idêntico**: o portão recusa **antes** de escrever;
- **convergente** — sem deriva, `promote` atravessa e devolve `comparacao.aplicavel: true`,
  `comparacao.ok: true`, `issues: []`, e a linha vira `| migrada |` mais `| research |`.

O campo `aplicavel` é o que torna o verde verificável: sem ele, `comparacao: null` seria
indistinguível entre *comparou e passou* e *nem comparou* — que era exatamente o estado anterior.

### 2.3 A prova de que a cobertura é real: mutação

`OP-579` pré-registrou o próprio critério de morte: *se, com os dois casos escritos, remover o
portão 2 inteiro de `migrar.js` continuar deixando `npm test` verde, o diagnóstico está errado*.
Medido removendo as 6 linhas do portão em `migrar.js`, com o arquivo restaurado em seguida por
`git checkout --` e o digest conferido de volta:

| cenário | `research/testes/nucleo.test.js` |
|---|---|
| portão 2 presente, com o teste novo | **22 pass, 0 fail** |
| portão 2 **removido**, com o teste novo | **21 pass, 1 fail** — o teste novo mata o mutante |
| portão 2 **removido**, teste novo excluído por `--test-skip-pattern` — *isto é a suíte de antes* | **21 pass, 0 fail** — cega |

A terceira linha confirma o diagnóstico de `OP-579`; a segunda o fecha. `OP-579` também previa a
hipótese alternativa (*se `comparePreparedClaim` passar a ser chamada incondicionalmente, este
achado morre sozinho*) — não é o caso: o `if` continua lá, e o que mudou foi a cobertura, não o
portão.

---

## 3. Ramo (c) — REGRESSÃO: **não disparou**

### `npm test` (`node test/run.js`, 8 arquivos, `nucleo.test.js` incluído)

```
tests 340   pass 338   fail 0   skipped 2   duration_ms 90883.1175
```

Os 2 pulados são pulos declarados pela própria suíte, não falhas.

### `node research/ferramentas/validar.js` — **falha, e a falha não é minha**

```
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

**A medição que separa pré-existente de regressão** é o que fecha o ramo (c): com a minha mudança
**revertida** (`git checkout -- research/testes/nucleo.test.js`), `validar.js` devolve o **mesmo**
erro, no mesmo arquivo, com a mesma contagem de 1. A mudança foi restaurada em seguida e
`git diff --stat` volta a `63 insertions(+)`.

O arquivo que falha, `research/evidencias/brain/C-020/evidencia.md`, está **fora** da minha
superfície de escrita, que é um único arquivo de teste. O critério (c) diz *se passarem a falhar
por causa desta mudança*; a medição mostra que não.

O achado já tem rota própria: a ordem desta rodada o trouxe como `OP-627` — *preparar `C-020`
colide com `RC-C-020` achado 2: `estado_epistemico` é derivado do símbolo do `REGISTRY` e não
aceita flag, então `hipotese_experimental` + `confirmado_no_escopo` + rigor abaixo de R3 não tem
entrada honesta*. **Não abri oportunidade nova**, para não duplicar, e não consertei, porque
`DESPERTAR.md` §6 manda não consertar o que não é meu nesta rodada.

`validar.js` também emitiu 3 avisos de digest fora do protocolo
(`research/migracao/propriedade.md`, `OP-698`, `RC-T-159-r3`). Aviso não derruba `ok`, e nenhum
dos três arquivos é meu.

---

## 4. Ambiente da medição

O único número de tempo publicado aqui é o `duration_ms` de `npm test`, e ele é **informativo**,
nunca portão — nenhuma condição de aprovação desta entrega depende de tempo. Estado da máquina no
instante da corrida (`Get-CimInstance`): carga de CPU **15%**, memória livre **8.633 MB** de
**24.280 MB**, **12** núcleos. Esta máquina roda agendas autônomas concorrentes — durante esta
rodada havia outros atores escrevendo em `T-135` e `T-180` —, então **parede de uma sessão não é
denominador** (`OP-440`), e este número não serve de base de custo para outra tarefa.

---

## 5. O que o comando deliberadamente NÃO faz

Reafirmado por leitura do código nesta volta, sem mudança de comportamento:

- **não promove em lote.** Uma entidade por chamada, com `--motivo` próprio de no mínimo 30
  caracteres. Promoção em massa esconderia qual foi conferida;
- **não atribui classificação.** `rigor`, `estado_epistemico` e `originalidade` não são tocados:
  transferir autoridade não é reclassificar;
- **não escreve em `fontes-legadas/`**, e o `hash_legado` continua exigindo a origem viva mesmo
  depois de `migrada`;
- **não desfaz a promoção quando só o histórico falha.** Grava `historico.gravado: false` no
  retorno e avisa em `stderr`; desfazer ato canônico correto por causa de log ausente trocaria um
  defeito por outro;
- **não decide.** Recusa o que não pode passar e escreve o que pode. Quem decide **se** uma
  entidade deve ser promovida é o `revisor-integrador`;
- **e nesta volta nenhuma entidade de produção foi promovida.** Toda medição rodou em raiz
  temporária (`fs.mkdtempSync`), removida no `finally`.

---

## 6. Anomalias e limitações — nada silenciado

1. **`migrar.js` ficou mutado no disco vivo por cerca de 40 segundos** durante a medição da §2.3,
   e esta máquina tem agendas concorrentes. O arquivo foi restaurado por `git checkout --` e o
   digest conferido de volta em
   `9e299a42999e54af094385bd9022a329cf68d33d9ed324ae1c8441da853cce44`. Se outro ator tivesse
   chamado `promote` naquela janela, teria promovido sem o portão 2. Não há evidência de que
   ocorreu — nenhuma linha de `propriedade.md` mudou de fase —, mas a janela existiu e fica
   declarada. Mutar uma cópia isolada teria evitado o risco, e é o que eu faria de novo;
2. **o portão 2 vale só para `C-NNN`.** `propriedade.md` também tem linhas `R-`, `STV-`, `IPR-`,
   `CCL-`, `MER-` e `ICG-`, e para todas elas `comparacao.aplicavel` é `false`: promovem sem
   comparação de shadow read. Isso é desenho declarado no código (retratação não tem
   `compare-claim`), não defeito — mas significa que a proteção do portão 2 **não** cobre a maior
   parte das famílias de entidade, e o teste novo não muda isso;
3. **`bloqueios()` indexa parecer por igualdade exata de alvo** e ignora alvo em faixa
   (`OP-580`, roteada como objeto próprio no evento 000010 desta tarefa). O portão 3 herda esse
   ponto cego. Não é objeto desta tarefa e não foi tocado;
4. **`validar.js` falha por `C-020`** — §3, `OP-627`, pré-existente e medido como tal;
5. **achado da montagem que não conseguiu canal.** `validarFechoDependencias` de
   `montar-contexto.js` exige que toda dependência estática de código congelado esteja em
   `Arquivos` **ou** em `Exclusões`, mas `researchFrameworkSource` só resolve caminho que comece
   por `research/`. A consequência é estrutural: `lib/legado.js` e `lib/registry-parser.js` —
   dependências diretas de `migrar.js`, e é `parseRegistryFile` que o **portão 2 compara** — não
   podem entrar em bundle nenhum e caem obrigatoriamente em `Exclusões`. Quem executar uma tarefa
   sobre o portão 2 nunca vê o parser de que ele depende. Tentei registrar pelo canal do papel
   (§9.5) e ele recusou: `node research/ferramentas/propor.js iniciar --task-dir
   research/tarefas/T-128` devolve `ja existe: ...outbox/propostas.md`, porque o arquivo desta
   pasta já foi decidido por `agente-3` em 2026-08-31 e a ferramenta não reabre. Registro aqui
   para não silenciar; criar a oportunidade é ato de outro ator.

---

## 7. Veredito, ramo por ramo

| ramo | veredito | medição que sustenta |
|---|---|---|
| **(a) DUPLICATA** | **não disparou** | 47 `.js` varridos, 3 escritores do ledger, 1 único que grava `migrada` |
| **(b) PORTÃO FROUXO** | **não disparou** | 4 de 4 portões com recusa exercitada por teste; portão 2 provado por mutação — 1 fail com o mutante, 0 fail sem o teste novo |
| **(c) REGRESSÃO** | **não disparou** | `npm test` 338 pass / 0 fail; `validar.js` falha idêntica com e sem a mudança |

`passou` aqui significa **apenas** que a execução satisfez o critério pré-registrado. Não é claim
promovido, não é mérito julgado, e o comando continua sem jamais ter promovido uma entidade real.

---

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura é: *um portão condicionado a um predicado de identidade
(`if (/^C-[0-9]+$/...)`) fica invisível a uma suíte cujas fixtures usam um vocabulário de
identidade diferente (`TST-NNN`) — e o verde da suíte passa a ser consequência do próprio ponto
cego, não evidência contra ele.*

Frentes candidatas nomeadas, todas dentro do que este bundle já contém:

- `validar.js` — `FASES_ISENTAS` e `validateCriticalReviews` são condicionados a valor de fase e
  a igualdade de alvo; `OP-580` já é uma instância desta mesma classe, com predicado de alvo
  exato contra alvo em faixa;
- `projetar.js` e `projetar-espinha.js` — ramos guardados por `fase === "migrada"` que, até hoje,
  **nenhuma entidade real jamais exerceu**, porque nenhuma esteve em `migrada`.

**Custo real de testar:** baixo, e medido aqui — o bloco desta volta custou 63 linhas e cerca de
250 ms, reusando fixture que já existia. **Risco de falsa analogia:** moderado. A receita só vale
onde o predicado guarda um portão *e* as fixtures compartilham um vocabulário estreito; onde o
ramo é inalcançável por razão de domínio, e não por escolha de fixture, escrever o teste não mede
nada, e o certo é declarar o ramo inalcançável. Transferência gera hipótese, não prova.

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

## research/ferramentas/preparar-linhagem.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.preparar-linhagem
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-31
"use strict";

// Prepara uma linhagem legada para a fase `preparada`, conforme
// research/governanca/protocolos/migracao-entidade.md.
//
// Invariantes que esta ferramenta existe para garantir — e que a mao humana erra:
//   1. o corpo do destino e o original VERBATIM; nada e reescrito;
//   2. nenhum campo epistemologico e atribuido no front matter;
//   3. o que o legado declara sobre si e TRANSCRITO como citacao literal;
//   4. origem, digest e data ficam registrados no proprio documento.
//
// DOIS ATOS, e a separacao e o que OP-017 comprou. Ate 12/ago esta ferramenta escrevia direto
// em research/linhagens/ e em propriedade.md — superficie canonica — e NENHUM dos papeis do
// fluxo tem autoridade para isso: `agente-cientifico` so escreve na propria outbox, e a
// restricao e enforcada em montar-contexto.js#validateOutboxWrite. Seis tarefas de migracao
// ficaram inexecutaveis por isso: quem as aceitasse violaria o proprio papel.
//
//   preparar   executor, dentro da tarefa. Com --destino e --propriedade apontando para a
//              outbox, nada sai dela. Produz os documentos e as LINHAS de propriedade.
//   aplicar    revisor-integrador, unico papel que toca superficie canonica. Reverifica a
//              proveniencia contra o legado ANTES de mover — se o digest que o documento
//              declara nao bate com a origem hoje, a integracao para.
//
// A reverificacao e o que torna o segundo ato mais que um `mv`: e a condicao 1 da lista do
// integrador (proveniencia e hashes) aplicada a um lote que ele nao produziu.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { dataLocal } = require("./metadata");
const { appendHistory, createHistory } = require("./historico");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OWNERSHIP = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");

// Linhas que declaram estado no legado. Casam o rotulo; o valor vai verbatim.
const PADROES_DECLARACAO = [
  // `status_global:` e `status_final:` sao o mesmo rotulo com sufixo, e o padrao exigia
  // que os dois-pontos viessem colados em `status` (OP-092).
  /^\s*[*_>#\s-]*\**\s*status(?:_[a-z]+)?\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*n[íi]vel de rigor\s*\**\s*[:：]/i,
  // Forma de chave usada dentro de blocos cercados por documentos do lote STV.
  // Sem ela, `status_global:` da linha seguinte era transcrito, mas `nivel_rigor:`
  // era descartado apesar de estar na mesma cerca (OP-158).
  /^\s*[*_>#\s-]*\**\s*n[íi]vel_rigor\s*\**\s*[:：]/i,
  // `Nível:` seco, sem "de Rigor". `B-005` declara `Nível: R1 — verificacao numerica de
  // teoremas conhecidos` e `N-002` declara `**Nível:** R1 exploratorio`; o padrao acima
  // exige as palavras "de rigor" entre o rotulo e os dois-pontos e perdia os dois.
  /^\s*[*_>#\s-]*\**\s*n[íi]vel\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*rigor\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*validade\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*classe de refuta[cç][aã]o\s*\**\s*[:：]/i,
];

// Declaracao escrita como CABECALHO, com o valor na linha seguinte — `## Status` e nao
// `Status:`. Os padroes acima exigem dois-pontos e perdiam essas, e o documento preparado
// passava a afirmar "o original declara: nada sobre status ou rigor" sobre original que
// declarava (OP-039). Transcrever de menos e pior que nao transcrever: afirma ausencia.
const PADROES_CABECALHO = [
  /^\s{0,3}#{1,6}\s*\**\s*status\s*\**\s*$/i,
  /^\s{0,3}#{1,6}\s*\**\s*(n[íi]vel de )?rigor\s*\**\s*$/i,
  /^\s{0,3}#{1,6}\s*\**\s*validade\s*\**\s*$/i,
  /^\s{0,3}#{1,6}\s*\**\s*classe de refuta[cç][aã]o\s*\**\s*$/i,
];

const sha256 = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const rel = (abs) => path.relative(PROJECT_ROOT, abs).replace(/\\/g, "/");

// Transcricao: cita literalmente o que o original declara. Nao interpreta.
// Uma declaracao pode vir no MEIO da linha, separada por barras: o legado escreve
// `> **Claim C-019** | Data: 22/mai/2026 | Status: ✅ Validado`, e um padrao ancorado no
// inicio perde o `Status:` que esta depois da segunda barra. A linha inteira vem primeiro
// para que o caso comum siga sendo o caso comum.
// Alem da barra, o travessao separa declaracao do resto do titulo: o legado escreve
// `# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU` na LINHA 1, e
// nenhuma das duas rotas alcancava — a de cabecalho exige que o cabecalho contenha so o
// rotulo, e a de segmento so quebrava em `|` (OP-092).
const SEPARADORES = /[|—–]/;
function segmentos(linha) {
  return SEPARADORES.test(linha) ? [linha, ...linha.split(SEPARADORES)] : [linha];
}

// O veredito costuma vir em negrito, com prosa de continuacao na MESMA linha:
// `**INCONCLUSIVO por orcamento computacional; R1.** Nenhuma afirmacao sobre a`. Levar a
// linha toda transcreveria meia frase cortada e o proprio `**` junto; o vao em negrito e
// a declaracao, e a prosa depois dele e comentario.
function valorDeclarado(linha) {
  const negrito = linha.match(/^\s*\*\*(.+?)\*\*/);
  if (negrito) return negrito[1].trim();
  return linha.replace(/^[\s*_>-]+/, "").replace(/\s+$/, "");
}

// O negrito que envolve o ROTULO nao e conteudo: `**Nível:**` e `**Status**:` deixam um
// `**` orfao colado nos dois-pontos quando so a decoracao da esquerda e removida. Estas
// duas formas sao tratadas pelo comeco da linha de proposito — negrito no VALOR
// (`Status: **VALIDADO**`) e conteudo do original, e sai verbatim.
function limparRotulo(trecho) {
  return trecho
    .replace(/^(\s*)\*\*([^*]*?[:：])\*\*/, "$1$2")
    .replace(/^(\s*)\*\*([^*]*?)\*\*(\s*[:：])/, "$1$2$3");
}

// Rotulo casado sem sobra na propria linha: o valor pode estar no bloco cercado
// logo abaixo (```...```), nao numa linha de prosa — o legado escreve `Status:`
// sozinho, uma linha em branco, e o valor dentro da cerca. Sem isto o achado citava
// so o rotulo, como `auditoria_promocao_s512_c3_k5_v1.md` (`Status:` vazio, perdendo
// `status: PASSOU`) e `c10_assinatura_hiperplanos_2026-05-10.md` (perdendo
// `C10_ASSINATURA_HIPERPLANOS_OK`) — medido em 46/402 preparados canonicos (OP-079).
function valorEmCerca(linhas, apartirDe) {
  let j = apartirDe;
  while (j < linhas.length && !linhas[j].trim()) j += 1;
  if (j >= linhas.length || !/^\s*```/.test(linhas[j])) return null;
  const conteudo = [];
  for (j += 1; j < linhas.length && !/^\s*```/.test(linhas[j]); j += 1) conteudo.push(linhas[j]);
  const texto = conteudo.join(" ").trim();
  return texto || null;
}

function transcrever(conteudo) {
  const achados = [];
  // A VARREDURA de rotulos para em 80 linhas (custo de escanear o documento inteiro
  // por declaracao). Mas o valor de um rotulo achado perto da borda pode estar numa
  // linha alem dela — em `auditoria_promocao_s512_c3_k5_v1.md` o rotulo `Status:` e a
  // linha 78 e o valor esta na cerca que fecha na 82; cortar o LOOKAHEAD no mesmo
  // teto da varredura reproduzia o defeito de OP-079 so nesta borda. `linhas` fica
  // capado para a varredura; `todas` alimenta os lookaheads de janela e cerca.
  const todas = conteudo.split(/\r?\n/);
  const linhas = todas.slice(0, 80);
  for (const [i, linha] of linhas.entries()) {
    // Cabecalho: o rotulo esta nesta linha e o valor na proxima nao vazia.
    if (PADROES_CABECALHO.some((p) => p.test(linha))) {
      const janela = todas.slice(i + 1, i + 4);
      const inicio = janela.findIndex((l) => l.trim());
      if (inicio !== -1) {
        // Acumula as linhas nao-vazias ate a proxima linha em branco (ou o fim da
        // janela de 3 linhas): o legado quebra o paragrafo por LARGURA, nao por
        // sentido, e `find()` levava so a primeira linha fisica, cortando a
        // continuacao sem marca de elisao — em `prova_composicao_j_2u_v1` a frase
        // perdida era "Promovido a R3 como identidade global." (OP-075).
        const paragrafo = [];
        for (let j = inicio; j < janela.length && janela[j].trim(); j += 1) paragrafo.push(janela[j].trim());
        const valor = paragrafo.join(" ");
        const rotulo = linha.replace(/^[\s#*_-]+/, "").replace(/[\s*_]+$/, "");
        const par = `${rotulo}: ${valorDeclarado(valor)}`;
        if (!achados.includes(par)) achados.push(par);
      }
      // O caso medido por OP-158 tem cinco declarações legítimas: os quatro rótulos
      // já transcritos e `nivel_rigor:` dentro da cerca. Parar em quatro fazia o
      // novo rótulo expulsar o status cercado posterior, regredindo OP-079.
      if (achados.length >= 5) break;
      continue;
    }
    for (const trecho of segmentos(linha)) {
      if (!PADROES_DECLARACAO.some((p) => p.test(trecho))) continue;
      let limpa = limparRotulo(trecho).replace(/^[\s*_>#-]+/, "").replace(/\s+$/, "");
      if (/[:：]\s*$/.test(limpa)) {
        const cerca = valorEmCerca(todas, i + 1);
        if (cerca) limpa = `${limpa} ${cerca}`;
      }
      if (limpa && !achados.includes(limpa)) achados.push(limpa);
      break; // uma declaracao por linha: o segmento vence a linha inteira
    }
    if (achados.length >= 5) break;
  }
  return achados;
}

const slugificar = (texto) => texto.normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Corte silencioso fazia o ID parecer completo e podia apagar justamente o sufixo que
// distingue versao ou estado (`v1`, `beta`). Preservamos o teto, mas todo corte passa a
// carregar uma marca visivel e um digest do slug INTEIRO. `idsUnicos` ainda e a guarda
// final contra a remota colisao do prefixo de digest.
function slugLimitado(texto, tamanho) {
  const inteiro = slugificar(texto);
  if (inteiro.length <= tamanho) return inteiro;
  const marca = `-e-${crypto.createHash("sha256").update(inteiro).digest("hex").slice(0, 10)}`;
  const prefixo = inteiro.slice(0, tamanho - marca.length).replace(/-+$/g, "");
  return `${prefixo}${marca}`;
}

// O ID preserva o ID local quando existe (a norma exige: IDs locais recebem apenas
// namespace qualificador). Quando nao existe, deriva do basename — que NAO e unico:
// quatro `RESUMO.md` em frentes diferentes colidem. Por isso `idsUnicos` abaixo
// reprocessa os colididos a partir do caminho, antes de qualquer escrita.
function idPara(prefixo, caminhoRel) {
  const base = path.basename(caminhoRel, ".md");
  const local = base.match(/^((?:[A-Z]{1,3}-)?(?:N|B|PP|P|exp)[-_]?\d+[a-z]?)/i);
  if (local) return `${prefixo}-${local[1].replace(/_/g, "-")}`;
  return `${prefixo}-${slugLimitado(base, 50)}`;
}

// Desambigua pelo caminho relativo a raiz comum da linhagem, e falha se ainda colidir —
// nunca grava com ID duplicado, e nunca grava nada se algum ID for irresoluvel.
function idsUnicos(prefixo, caminhos) {
  const segmentos = caminhos.map((c) => c.split("/").slice(0, -1));
  let comum = 0;
  while (segmentos.every((s) => s[comum] && s[comum] === segmentos[0][comum])) comum += 1;

  const ids = new Map();
  const contagem = {};
  for (const c of caminhos) {
    const id = idPara(prefixo, c);
    contagem[id] = (contagem[id] || 0) + 1;
    ids.set(c, id);
  }
  for (const [c, id] of ids) {
    if (contagem[id] === 1) continue;
    const rel = c.split("/").slice(comum).join("/").replace(/\.md$/, "");
    ids.set(c, `${prefixo}-${slugLimitado(rel, 70)}`);
  }
  const vistos = new Map();
  for (const [c, id] of ids) {
    if (vistos.has(id)) throw new Error(`ID duplicado irresoluvel '${id}': ${vistos.get(id)} e ${c}`);
    vistos.set(id, c);
  }
  return ids;
}

// O campo `motivo` do inventario as vezes carrega INSTRUCAO DE RECORTE — "apenas a secao
// 'O que NAO fazer' deve migrar" — e nenhuma ferramenta do fluxo recorta: a preparacao
// grava o arquivo inteiro por invariante (`dest.endsWith(conteudo)`), e essa invariante e
// o que torna a transcricao verificavel. Recortar aqui seria trocar transcricao por
// edicao, que e exatamente o que a fase `preparada` proibe.
//
// O que se perdia era a INTENCAO: `KUM-log-pesquisa.md` saiu com os 2575 bytes integrais e
// nada no preparado dizia que 3 licoes eram o alvo e o resto andaime de um rito
// descontinuado. Quem classificasse na fase `migrada` leria o documento inteiro sem saber.
// Agora a intencao viaja junto, como transcricao e nao como acao — mesma regra que vale
// para status e rigor.
//
// Medido no inventario inteiro antes de escrever isto: **1 linha em 1218** pede recorte
// (`crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md`). E classe e nao caso — reaparece em
// qualquer lote onde o classificador escreva recorte —, mas a incidencia justifica
// carregar a intencao, nao construir um motor de corte.
const RX_RECORTE = /\b(apenas|somente|s[óo])\s+(a|as|o|os)?\s*(se[cç][aã]o|li[cç][oõ]es|parte|trecho|item|primeira|ultima)/i;
const pedeRecorte = (motivo) => RX_RECORTE.test(String(motivo || ""));

function normalizarLastroNaoMarkdown(valor) {
  if (valor === undefined) return [];
  if (!Array.isArray(valor)) throw new Error("lastro_nao_markdown deve ser lista");
  return valor.map((item, i) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error(`lastro_nao_markdown[${i}] deve ser objeto`);
    const caminho = String(item.caminho_historico || "").trim();
    const estado = String(item.estado || "").trim();
    const funcao = String(item.funcao || "").trim();
    if (!caminho || !estado || !funcao) throw new Error(`lastro_nao_markdown[${i}] exige caminho_historico, estado e funcao`);
    if (!new Set(["preservado", "nao_preservado"]).has(estado)) throw new Error(`lastro_nao_markdown[${i}].estado invalido: ${estado}`);
    return { caminho, estado, funcao };
  });
}

function prepararUm(prefixo, origemRel, tipoDocumento, destDir, data, idResolvido, papel, motivo, lastroNaoMarkdown) {
  const origemAbs = path.join(PROJECT_ROOT, origemRel);
  const conteudo = fs.readFileSync(origemAbs, "utf8");
  const digest = sha256(origemAbs);
  const id = idResolvido || idPara(prefixo, origemRel);
  const destAbs = path.join(destDir, `${id}.md`);
  const declaracoes = transcrever(conteudo);
  const lastros = normalizarLastroNaoMarkdown(lastroNaoMarkdown);

  const cabecalho = [
    "---",
    `id: ${id}`,
    `tipo_documento: ${tipoDocumento}`,
    "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    "> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase",
    "> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou",
    "> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,",
    "> não atribui (`research/governanca/protocolos/migracao-entidade.md`).",
    ">",
    // `criado_em`/`atualizado_em` no front matter datam ESTE artefato preparado — a data
    // do ato de migracao —, nao a origem legada. Sem isto, uma origem sem front matter
    // (ex.: `01_hipotese_espectral_aneis.md`, que abre direto em `# Hipotese...`) fica
    // carimbada com a data de hoje e a ordem cronologica se inverte: quem le so o
    // preparado le uma pergunta datada de agosto que na verdade foi respondida em maio
    // (C-072). Testado tambem contra origem COM `criado_em` proprio no front matter: a
    // ferramenta sobrescreve nos dois casos — o defeito e mais largo do que "so origem
    // sem front matter" media a principio (OP-071). Preservar a data original exigiria
    // um campo novo (`preparado_em`) e decidir o passivo ja integrado; a saida barata e
    // esta linha, que nao inventa campo nem mexe no que ja foi migrado.
    "> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).",
    `> - **origem legada:** \`${origemRel}\``,
    `> - **digest da origem:** \`${digest.slice(0, 16)}…\``,
    declaracoes.length
      ? `> - **o original declara:** ${declaracoes.map((d) => `*"${d}"*`).join(" · ")}`
      // A negativa dizia *"o original declara: nada sobre status ou rigor"* — afirmacao
      // sobre o DOCUMENTO feita a partir de uma lista de padroes. Toda vez que o legado
      // declarava numa forma nao prevista, o preparado mentia com a assinatura da
      // ferramenta: aconteceu com cabecalho Markdown (OP-039), com rotulo depois de barra
      // e com veredito em negrito (OP-042/045/049), com rotulo apos travessao no titulo
      // (OP-092) e com rigor declarado em prosa (OP-080). Cada conserto anterior
      // acrescentou um padrao e deixou a mentira de pe para o proximo formato.
      //
      // Agora a linha relata a VARREDURA, que e o que a ferramenta de fato sabe. Nao
      // fecha OP-080 — prosa continua sem ser reconhecida —, mas transforma uma asercao
      // falsa numa verdadeira, e passa a decisao a quem classifica na fase `migrada`.
      : "> - **nenhum rotulo de status ou rigor reconhecido** nas 80 primeiras linhas. Isto e sobre a varredura, nao sobre o original: ele pode declarar em prosa ou em forma nao prevista, e a leitura cabe a fase `migrada`.",
    ...(pedeRecorte(motivo)
      ? [`> - **o inventario pediu recorte, e a preparacao NAO recorta:** *"${String(motivo).trim()}"* — o corpo abaixo e o original inteiro, e a selecao e trabalho da fase \`migrada\`.`]
      : []),
    ...(lastros.length
      ? lastros.map((item) => `> - **lastro não-Markdown declarado pelo inventário:** caminho histórico \`${item.caminho}\`; estado \`${item.estado}\`; função: ${item.funcao}`)
      : ["> - **lastro não-Markdown não aferido pelo inventário** — esta ausência de lista não significa que o documento não dependa de programa, dado ou saída fora do Markdown."]),
    "",
    "---",
    "",
  ].join("\n");

  fs.writeFileSync(destAbs, cabecalho + conteudo, "utf8");
  if (!fs.readFileSync(destAbs, "utf8").endsWith(conteudo)) {
    throw new Error(`corpo nao preservado verbatim em ${id}`);
  }
  createHistory(destAbs, {
    motivo: `migrado do legado na fase preparada; corpo verbatim, sem atribuir rigor nem estado epistemologico`,
    // O papel deixou de ser fixo em "arquiteto": quando isto roda dentro de uma tarefa, quem
    // prepara e o executor dela, e o historico tem de dizer quem foi de verdade.
    papel: papel || "arquiteto",
    origem: `preparacao da linhagem ${prefixo}`,
    data,
    root: PROJECT_ROOT,
  });
  return { id, entidade: `${prefixo}-${id.slice(prefixo.length + 1)}`.toUpperCase(), origemRel, destRel: rel(destAbs), digest, declaracoes, lastros };
}

const linhaPropriedade = (r, data, destRel) =>
  `| ${r.entidade} | obsidian | ${destRel || r.destRel} | preparada | ${r.origemRel} | ${r.digest} | ${data}T00:00:00-03:00 |`;

// Splice na tabela canonica. So o integrador chega aqui.
function registrarPropriedade(linhasNovas) {
  const conteudo = fs.readFileSync(OWNERSHIP, "utf8");
  const linhas = conteudo.split(/\r?\n/);
  let ultima = -1;
  for (let i = 0; i < linhas.length; i += 1) {
    if (/^\|\s*[A-Z]/.test(linhas[i]) && linhas[i].split("|").length === 9) ultima = i;
  }
  if (ultima === -1) throw new Error("tabela de propriedade nao localizada");
  linhas.splice(ultima + 1, 0, ...linhasNovas);
  fs.writeFileSync(OWNERSHIP, linhas.join("\n"), "utf8");
}

// Arquivo que o executor deixa na outbox: as linhas de propriedade que a integracao vai
// aplicar, e o destino canonico pretendido de cada documento. Nao e a tabela: e o pedido.
const PENDENTE = "propriedade-pendente.md";

function escreverPendente(arquivo, registros, data, prefixo) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  fs.writeFileSync(arquivo, [
    "---",
    `id: PROP-PENDENTE-${prefixo}`,
    "tipo_documento: operacao.manifesto_contexto",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `prefixo: ${prefixo}`,
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# Propriedade pendente — linhagem ${prefixo}`,
    "",
    "> Escrito pelo executor na `outbox/`. **Não é a tabela canônica**: é o pedido de",
    "> integração. Quem aplica é o `revisor-integrador`, com",
    "> `preparar-linhagem.js aplicar`, que reverifica cada digest contra o legado antes de",
    "> mover qualquer coisa.",
    "",
    "| entidade | destino_canonico | linha |",
    "|---|---|---|",
    ...registros.map((r) => `| ${r.entidade} | ${r.destinoCanonico} | ${linhaPropriedade(r, data, r.destinoCanonico).replace(/\|/g, "¦")} |`),
    "",
  ].join("\n"), "utf8");
}

function lerPendente(arquivo) {
  const texto = fs.readFileSync(arquivo, "utf8");
  const registros = [];
  for (const linha of texto.split(/\r?\n/)) {
    const m = linha.match(/^\|\s*([A-Z][^|]*?)\s*\|\s*([^|]+?)\s*\|\s*(¦[^|]*¦)\s*\|$/);
    if (m) registros.push({ entidade: m[1].trim(), destinoCanonico: m[2].trim(), linha: m[3].replace(/¦/g, "|").trim() });
  }
  if (!registros.length) throw new Error(`${rel(arquivo)} nao declara nenhuma entidade a integrar`);
  return registros;
}

// O ato do integrador. Reverifica ANTES de mover: o documento preparado declara o digest da
// origem, e a origem e lida de novo agora. Se divergirem, o legado mudou depois da preparacao
// e integrar seria registrar proveniencia falsa.
function aplicar({ outbox, ator }) {
  if (!ator) throw new Error("--ator obrigatorio: aplicar e ato de revisor-integrador, e o registro diz quem foi");
  const outAbs = path.resolve(outbox);
  const pendente = path.join(outAbs, PENDENTE);
  if (!fs.existsSync(pendente)) throw new Error(`sem ${PENDENTE} em ${rel(outAbs)}: nada declarado para integrar`);
  const registros = lerPendente(pendente);

  const movimentos = [];
  for (const r of registros) {
    const destino = path.resolve(PROJECT_ROOT, r.destinoCanonico);
    const raizLinhagens = path.join(PROJECT_ROOT, "research", "linhagens");
    if (!destino.startsWith(`${raizLinhagens}${path.sep}`)) {
      throw new Error(`${r.entidade}: destino fora de research/linhagens/ (${r.destinoCanonico}) — recusado`);
    }
    if (fs.existsSync(destino)) throw new Error(`${r.entidade}: destino ja existe (${r.destinoCanonico}) — nada foi movido`);
    const origemNaOutbox = path.join(outAbs, "linhagens", path.basename(path.dirname(destino)), path.basename(destino));
    if (!fs.existsSync(origemNaOutbox)) throw new Error(`${r.entidade}: declarado no pendente e ausente da outbox (${rel(origemNaOutbox)})`);

    // Reverificacao de proveniencia: o preparado declara origem e digest; conferimos contra
    // o legado como ele esta AGORA.
    const corpo = fs.readFileSync(origemNaOutbox, "utf8");
    const origemDecl = (corpo.match(/^> - \*\*origem legada:\*\* `(.+?)`$/m) || [])[1];
    const digestDecl = (corpo.match(/^> - \*\*digest da origem:\*\* `([0-9a-f]+)…`$/m) || [])[1];
    // O digest COMPLETO vem da linha de propriedade do pendente, nao do documento preparado:
    // o cabecalho do documento so carrega 16 hex (`digest.slice(0, 16)`), e comparar 64 bits com
    // `startsWith` era reverificacao de fachada — 2^-64 de colisao e melhor que nada, mas os 256
    // bits ja estavam ali, parseados por esta mesma ferramenta, e nunca eram olhados (OP-040).
    const digestPleno = (r.linha.match(/\b([0-9a-f]{64})\b/) || [])[1];
    if (!origemDecl || !digestDecl) throw new Error(`${r.entidade}: documento preparado nao declara origem e digest — nao integravel`);
    const origemAbs = path.join(PROJECT_ROOT, origemDecl);
    if (!fs.existsSync(origemAbs)) throw new Error(`${r.entidade}: origem legada declarada nao existe (${origemDecl})`);
    const digestAgora = sha256(origemAbs);
    if (!digestPleno) {
      throw new Error(`${r.entidade}: a linha de propriedade do pendente nao carrega digest de 64 hex — sem ele a reverificacao seria so o prefixo de 16, e prefixo nao certifica.`);
    }
    if (digestAgora !== digestPleno) {
      throw new Error(`${r.entidade}: PROVENIENCIA DIVERGE. O pendente declara ${digestPleno.slice(0, 16)}… e a origem ${origemDecl} hoje tem ${digestAgora.slice(0, 16)}…. O legado mudou depois da preparacao; integrar registraria proveniencia falsa.`);
    }
    if (!digestPleno.startsWith(digestDecl)) {
      throw new Error(`${r.entidade}: o documento preparado declara ${digestDecl}… e o pendente declara ${digestPleno.slice(0, 16)}…. As duas metades do pedido de integracao discordam entre si.`);
    }
    movimentos.push({ ...r, destino, origemNaOutbox });
  }

  // So depois de TUDO conferido e que alguma coisa se move. Estado parcial na superficie
  // canonica e pior que integracao nenhuma.
  for (const m of movimentos) {
    fs.mkdirSync(path.dirname(m.destino), { recursive: true });
    fs.copyFileSync(m.origemNaOutbox, m.destino);
    // O `.log.md` nasceu na outbox e `createHistory` derivou `alvo` e `id` DAQUELE caminho —
    // que deixa de existir quando a tarefa fecha. Copiar sem reescrever deixaria o historico
    // integrado apontando para um caminho transitorio, e `validateHistories` compara `alvo`
    // com o arquivo ao lado (OP-047).
    const logOrigem = `${m.origemNaOutbox.slice(0, -3)}.log.md`;
    if (fs.existsSync(logOrigem)) {
      const destinoLog = `${m.destino.slice(0, -3)}.log.md`;
      const relDestino = rel(m.destino);
      const slug = path.basename(m.destino, ".md").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const texto = fs.readFileSync(logOrigem, "utf8")
        .replace(/^alvo: .*$/m, `alvo: ${relDestino}`)
        .replace(/^id: .*$/m, `id: research.historico.${slug}`);
      fs.mkdirSync(path.dirname(destinoLog), { recursive: true });
      fs.writeFileSync(destinoLog, texto, "utf8");
    }
  }
  registrarPropriedade(movimentos.map((m) => m.linha));

  // `propriedade.md` tem historico proprio, e `validar.js` compara o digest do arquivo com
  // a ultima entrada dele. Escrever a tabela sem registrar deixava o aviso *"mudou fora do
  // protocolo"* atras de cada integracao — e ele foi fechado a mao uma vez, o que e pior
  // que nao fechar: some o sintoma e a causa fica. Quem move a linha registra o movimento.
  appendHistory(OWNERSHIP, {
    motivo: `integracao de ${movimentos.length} entidade(s) na fase preparada: ${movimentos.map((m) => m.entidade).join(", ")}`,
    tipo: "criacao",
    papel: ator,
    origem: `preparar-linhagem.js aplicar --outbox ${rel(outAbs)}`,
  });

  return { integradas: movimentos.length, entidades: movimentos.map((m) => m.entidade), ator };
}

function main(argv) {
  const opts = {};
  const comando = argv[0] && !argv[0].startsWith("--") ? argv[0] : "preparar";
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith("--")) opts[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }

  if (comando === "aplicar") {
    if (!opts.outbox) {
      console.log("uso: preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <voce>");
      console.log("  ato do revisor-integrador: reverifica proveniencia e move para research/linhagens/.");
      return 1;
    }
    const r = aplicar({ outbox: opts.outbox, ator: opts.ator !== "true" ? opts.ator : null });
    console.log(`${r.integradas} entidade(s) integradas por ${r.ator}: ${r.entidades.join(", ")}`);
    console.log("propriedade.md atualizado na fase 'preparada'");
    return 0;
  }

  if (!opts.prefixo || !opts.lista) {
    console.log("uso: preparar-linhagem.js --prefixo IPR --lista <arquivo.jsonl> [--data 2026-08-05]");
    console.log("                          [--destino <dir>] [--ator <voce>]");
    console.log("  a lista e JSON Lines com {caminho, tipo_documento, migrar}; so `migrar: sim` e preparado.");
    console.log("");
    console.log("  DENTRO de uma tarefa, passe --destino <tarefa>/outbox/linhagens: nenhum papel do");
    console.log("  fluxo pode escrever fora da propria outbox. A integracao e o segundo ato:");
    console.log("    preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <integrador>");
    return 1;
  }
  const data = opts.data && opts.data !== "true" ? opts.data : dataLocal();
  const prefixo = opts.prefixo.toUpperCase();
  const papel = opts.ator && opts.ator !== "true" ? opts.ator : null;
  // Sem --destino, escreve na superficie canonica: e o caminho do dono/arquiteto, que existe
  // desde antes do fluxo de tarefas e continua valido. Com --destino, escreve onde mandarem —
  // e dentro de tarefa isso e a outbox, que e o unico lugar onde o executor pode escrever.
  const dirCanonico = path.join(PROJECT_ROOT, "research", "linhagens", prefixo.toLowerCase());
  const destDir = opts.destino && opts.destino !== "true"
    ? path.resolve(opts.destino, prefixo.toLowerCase())
    : dirCanonico;
  const redirecionado = destDir !== dirCanonico;
  fs.mkdirSync(destDir, { recursive: true });

  const itens = fs.readFileSync(path.resolve(opts.lista), "utf8").split(/\r?\n/).filter(Boolean)
    .map((l) => JSON.parse(l)).filter((o) => o.migrar === "sim");

  // Lista multi-populacao prepara documento de lab alheio sob um unico prefixo, em silencio.
  // A ferramenta filtrava so por `migrar === "sim"` e nunca olhava de onde o item vinha (OP-048).
  const populacoes = [...new Set(itens.map((i) => String(i.caminho).split("/").slice(0, 3).join("/")))];
  if (populacoes.length > 1 && opts["aceitar-multi-populacao"] !== "true") {
    throw new Error(`--lista abrange ${populacoes.length} populacoes distintas (${populacoes.join(", ")}). Preparar tudo sob o prefixo ${prefixo} misturaria labs. Fatie a lista, ou passe --aceitar-multi-populacao true se a mistura for deliberada.`);
  }

  const mapaIds = idsUnicos(prefixo, itens.map((i) => i.caminho));
  // Falha antes de gravar qualquer coisa: uma corrida anterior deixou 4 arquivos
  // orfaos ao morrer no meio, e estado parcial e pior que nenhum.
  for (const [, id] of mapaIds) {
    if (fs.existsSync(path.join(destDir, `${id}.md`))) {
      throw new Error(`destino ja existe: ${id}.md — nada foi gravado`);
    }
  }
  const registros = [];
  for (const item of itens) {
    const r = prepararUm(prefixo, item.caminho, item.tipo_documento, destDir, data, mapaIds.get(item.caminho), papel, item.motivo, item.lastro_nao_markdown);
    // O destino canonico e sempre o mesmo, tenha a escrita ido para a outbox ou nao. E o que
    // a integracao usa depois, e o que impede o pendente de apontar para qualquer lugar.
    r.destinoCanonico = `research/linhagens/${prefixo.toLowerCase()}/${r.id}.md`;
    registros.push(r);
  }

  if (redirecionado) {
    const pendente = path.join(path.resolve(opts.destino, ".."), PENDENTE);
    escreverPendente(pendente, registros, data, prefixo);
    console.log(`${registros.length} documentos preparados em ${rel(destDir)} (outbox)`);
    console.log(`${registros.filter((r) => r.declaracoes.length).length} com declaracao de estado transcrita`);
    console.log(`pedido de integracao em ${rel(pendente)} — propriedade.md NAO foi tocado`);
    console.log(`o integrador aplica com: node research/ferramentas/preparar-linhagem.js aplicar --outbox ${rel(path.resolve(opts.destino, ".."))} --ator <ele>`);
    return 0;
  }

  registrarPropriedade(registros.map((r) => linhaPropriedade(r, data)));
  console.log(`${registros.length} documentos preparados em research/linhagens/${prefixo.toLowerCase()}/`);
  console.log(`${registros.filter((r) => r.declaracoes.length).length} com declaracao de estado transcrita`);
  console.log(`${registros.length} entidades registradas em propriedade.md como 'preparada'`);
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { console.error(`[LINHAGEM] ${error.message}`); process.exitCode = 1; }
}

module.exports = { PENDENTE, aplicar, escreverPendente, idPara, idsUnicos, lerPendente, prepararUm, transcrever };
