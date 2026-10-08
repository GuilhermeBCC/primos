---
id: bundle:772c174b-0895-46d8-9c04-e43b301a37ca:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:772c174b-0895-46d8-9c04-e43b301a37ca
---

# Contexto — T-224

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
// atualizado_em: 2026-09-05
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
  if (!corpus.length) throw erro("CORPUS_VAZIO", `nenhum arquivo sob ${JSON.stringify([...raizes, ...arquivos])}`);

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

## fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md

# Status Global Pos-Fechamento 512

Autor intelectual da frente: Guilherme Farias Lima.

Data: 2026-07-26.

## Status Executivo

A frente tem uma cadeia local fechada para:

```txt
S_512 -> c_3(Gamma) -> K_5(P_p)
```

no escopo:

```txt
p == 1 mod 4.
```

O resultado normalizado atual e:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p),
```

```txt
c_3(Gamma)=S_512/3072,
```

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

## Fechado Localmente

### Mapa bruto `512`

Status: R3 local de contabilidade global.

Evidencia:

```txt
teorias/mapa_complemento_512_masks_final_v1.md
validacoes/auditoria_mapa_complemento_512_final.py
resultados/auditoria_mapa_complemento_512_final.txt
```

Auditoria:

```txt
total_masks=512
total_unique=512
unresolved_total=0
partition_ok=True
status_global: PASSOU
```

### Classe vertical `01ef`

Status: fechada localmente como componente `T5`.

Resultado:

```txt
C_01ef = p(p-1)T5/512.
```

Evidencia:

```txt
teorias/prova_sublema_01ef_t5_v1.md
resultados/validacao_classe_vertical_01ef.txt
resultados/validacao_reducao_afim_01ef_t5.txt
resultados/auditoria_normalizacao_externa_01ef.txt
resultados/validacao_bordas_diagonais_01ef_t5.txt
```

### Par residual pequeno

Status: R3 local.

Resultado:

```txt
00b7 + 03ff = 0.
```

Mecanismo:

```txt
R5=(p-4)R4.
```

Evidencia:

```txt
teorias/prova_r5_r4_via_legendre_lambda_v1.md
resultados/auditoria_fechamento_r5_r4_par_residual.txt
```

### Par residual grande

Status: R3 local.

Resultado:

```txt
00bb + 00ff = 0.
```

Mecanismo:

```txt
6 nucleos zero + 8A_x - 8A_x = 0.
```

Evidencia:

```txt
teorias/prova_fechamento_par_residual_grande_v1.md
resultados/auditoria_fechamento_par_residual_grande.txt
```

## Normalizado Localmente

Status: R3 local de normalizacao/composicao.

Resultado:

```txt
c_3(Gamma)=S_512/3072,
K_5(P_p)=p(p-1)S_512/122880.
```

Evidencia:

```txt
teorias/normalizacao_global_s512_c3_gamma_k5_v1.md
validacoes/auditoria_normalizacao_global_s512_k5.py
resultados/auditoria_normalizacao_global_s512_k5.txt
teorias/normalizacao_global_s512_c3_gamma_k5_v2.md
validacoes/auditoria_normalizacao_global_s512_k5_v2.py
resultados/auditoria_normalizacao_global_s512_k5_v2.txt
```

Auditoria:

```txt
status_global: PASSOU
alternativa_S512_div_512_como_c3_refutada: 11
alternativa_K5_fator20_refutada: 11
alternativa_soma_ordenada_como_c3_refutada: 11
bases_PASSOU=3/3
decisao: R3 local para normalizacao/composicao; precedencia historica permanece aberta
```

## Pendente

### Precedencia historica

Status: aberta.

Conclusao permitida:

```txt
Nao foi encontrado precedente direto no corpus local auditado.
```

Conclusao proibida:

```txt
Formula original.
```

Motivo: ausencia de precedente encontrado nao prova originalidade. Ainda ha
fontes primarias com OCR/transcricao incompleta.

Arquivos relevantes:

```txt
referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md
validacoes/auditoria_plano_precedencia_final_k5_c3_t5.py
resultados/auditoria_plano_precedencia_final_k5_c3_t5.txt
referencias/PRECEDENCIA_C5_T5.md
referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md
referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md
referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md
referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md
validacoes/auditoria_transcricao_katre_rajwade_1985_ordem5.py
resultados/auditoria_transcricao_katre_rajwade_1985_ordem5.txt
referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md
validacoes/auditoria_busca_dickson_1935_cicotomia_ordem5.py
resultados/auditoria_busca_dickson_1935_cicotomia_ordem5.txt
referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md
validacoes/auditoria_transcricao_dickson_1935_composite_e20.py
resultados/auditoria_transcricao_dickson_1935_composite_e20.txt
referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md
validacoes/auditoria_acesso_dickson_1935_t_d.py
resultados/auditoria_acesso_dickson_1935_t_d.txt
teorias/red_team_base_ciclotomica_ordem20_s512_v1_beta.md
validacoes/auditoria_s512_base_ciclotomica_ordem20.py
resultados/auditoria_s512_base_ciclotomica_ordem20.txt
teorias/auditoria_promocao_s512_c3_k5_v1.md
validacoes/auditoria_promocao_s512_c3_k5.py
resultados/auditoria_promocao_s512_c3_k5.txt
referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md
validacoes/auditoria_k4_g2q_equivalencia_k5.py
resultados/auditoria_k4_g2q_equivalencia_k5.txt
referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md
validacoes/auditoria_busca_formula_k4_g2q.py
resultados/auditoria_busca_formula_k4_g2q.txt
referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md
validacoes/auditoria_varredura_citacoes_ablmp_k4_g2q.py
resultados/auditoria_varredura_citacoes_ablmp_k4_g2q.txt
referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md
validacoes/auditoria_busca_termos_sem_notacao_k4_g2q.py
resultados/auditoria_busca_termos_sem_notacao_k4_g2q.txt
referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md
validacoes/auditoria_consolidacao_precedencia_k5_c3_t5.py
resultados/auditoria_consolidacao_precedencia_k5_c3_t5.txt
red_team/metrica_nao_t5_anomalia_mod7_v1.md
validacoes/auditoria_metrica_nao_t5_anomalia_mod7.py
resultados/auditoria_metrica_nao_t5_anomalia_mod7.txt
teorias/gates_c6_w3_v1.md
validacoes/auditoria_gates_c6_w3.py
resultados/auditoria_gates_c6_w3.txt
referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
```

Proxima acao tecnica:

```txt
Buscar por `K_4(G_2(q))` e `four cliques in quadratic-residue induced
subgraph`, pois isso pode ser equivalente historico a uma normalizacao global
de `K_5(P_p)`.
```

Nota: Katre-Rajwade 1985 foi classificado como adjacencia ciclotomica/Jacobi,
nao como precedente direto. A ordem `5` da fonte e ordem multiplicativa de
classes de quinta potencia, enquanto `K_5` no lab e tamanho de clique.

Nota adicional: Dickson 1935 foi localizado como fonte primaria para ciclotomia
quintica, mas ainda sem transcricao local. Isso e precedencia parcial de
linguagem/metodo, nao precedencia direta de `K_5/c_3(Gamma)`.

Nota sobre ordem composta: `Cyclotomy When e Is Composite` foi transcrito
parcialmente no caso `e=20`. A fonte mostra adjacencia real entre ordens `4` e
`5`, mas ainda nao fornece formula direta para `K_5/c_3(Gamma)`.

Nota de acesso: os artigos principais `T` e `D` de Dickson 1935 foram
confirmados por metadados, mas o texto integral nao esta no lab. A auditoria
nao permite concluir nem precedente direto nem ausencia global.

Nota computacional: a rota linear gerador-invariante por orbitas de `A_ij` de
ordem `20` foi refutada neste modelo para `T5` e `S_512`. Isso enfraquece uma
equivalencia linear simples com ciclotomia de ordem composta, mas nao substitui
a leitura textual de Dickson.

Nota estrutural: Atanasov-Budden-Huyck-Wage foi localizado como precedencia
para a equivalencia `K_5(P_q)=q/5 K_4(G_2(q))`, onde `G_2(q)` e o subgrafo de
Paley induzido nos quadrados nao nulos. A auditoria local confirmou
`K_4(G_2(p))=(p-1)S_512/24576` para 15 primos. Ainda nao foi localizada formula
fechada externa para `K_4(G_2(q))`.

Nota de busca negativa: a leitura seletiva de Atanasov-Budden-Lambert-Murphy-
Penland confirmou que a enumeracao explicita da fonte vai ate `K_3(G_2(q))`,
equivalente a `K_4(G(q))`. Isso nao e a formula necessaria para `K_4(G_2(q))`,
equivalente a `K_5(G(q))`. Proxima busca: citacoes e fontes derivadas.

Nota de notacao: a varredura de citacoes encontrou uma colisao critica. Em
ABLMP, `G_2(q)` e o subgrafo induzido nos quadrados nao nulos; em
Dawsey-McCarthy/Gallo-Videla, `Γ(2,q)` ou `G_2(q)` pode denotar o grafo de Paley
completo em `F_q`. Formulas externas para `K_4(Γ(2,q))` nao sao formulas para
`K_4(G_2(q))` no sentido ABLMP.

Nota de busca textual: a busca com termos sem notacao ambigua (`4-cliques in
the subgraph induced by nonzero squares`, `induced subgraph on quadratic
residues`) tambem nao localizou formula fechada externa para `K_4(G_2(q))`
induzido. Conclusao atual permitida: sem precedente direto encontrado no corpus
auditado. Conclusao proibida: ausencia historica global ou originalidade
provada.

Nota consolidada: a etapa automatica de precedencia foi consolidada como R2
documental. Resultado: precedencia estrutural encontrada para
`K_5(P_q)=q/5 K_4(G_2(q))`; formula fechada direta para `S_512/c_3/T5/K_5` nao
foi encontrada no corpus auditado; originalidade nao esta provada. Proximo passo
tecnico sugerido: sair da busca web repetitiva e definir uma metrica nao-`T5`
para a anomalia mod 7, ou preparar os gates de `c_6/W_3`.

Nota mod 7: S1-234 concluiu que nenhuma metrica nao-`T5` admissivel esta
disponivel no estado atual. `S_512`, `c_3(Gamma)`, `K_5(P_p)` e `K_4(G_2(p))`
sao reparametrizacoes de `T5` apos controlar `p,u`; as metricas simples de
irregularidade de `Gamma` seguem inconclusivas. Decisao operacional: abandonar
a anomalia mod 7 como motivacao ativa ate surgir metrica independente com
predicao testavel.

Nota c6/W3: os gates operacionais foram consolidados e auditados. A frente
continua bloqueada para claims positivos de `W_3`; o unico proximo passo
permitido e combinatorio: provar/auditar a incidencia
`K_6(P_p)=p(p-1)c_4(Gamma_e)/60` ou contar diretamente casos pequenos para
validar esse fator.

Nota incidencia K6: S1-236 provou e auditou a normalizacao
`K_6(P_p)=p(p-1)c_4(Gamma_e)/60` por dupla contagem de incidencias
`(aresta,K_6)`. A auditoria direta passou em 10 primos, com contagem direta de
`K_6` em 9 casos e caso nao nulo `p=97` (`K6=10864`, `c4(Gamma_e)=70`). O fator
alternativo `/30` foi refutado no caso nao nulo. Isso nao valida `W_3`.

Nota Xk c6/W3: S1-237 criou e auditou um contrato de entrada para indices
`X_k`. Resultado: `PASSOU`, `termos_admitidos=0`. Isso significa que a
infraestrutura de orbitas continua disponivel, mas nenhum candidato antigo de
`exploratorio_c6` foi admitido como mapa valido de `c_6/W_3`; qualquer termo
futuro deve nascer de `c_4(Gamma_e)` com mudanca de variaveis, bordas e
normalizacao documentadas.

Nota tabela c4/K6: S1-238 gerou tabela bruta de `c_4(Gamma_e)` e `K_6` por
incidencia `/60` para 38 primos `p == 1 mod 4` ate `401`. Resultado:
`PASSOU`, 11 contagens diretas de `K_6` conferidas, uma delas nao nula
(`p=97`). A primeira linha com `c4(Gamma_e)>0` ocorre em `p=97`; a faixa
inicial de zeros foi registrada como anomalia de escala finita, nao como
motivacao modular.

Nota primeiro termo c4: S1-239 isolou o termo constante da expansao de
`c_4(Gamma_e)`. Na escala inteira `M4=24*2^14*c4(Gamma_e)`, o termo constante e
`C0=(p-2)(p-3)(p-4)(p-5)`, isto e, o tamanho do dominio ordenado `D4` apos
remover `0,1` e diagonais. Resultado `PASSOU`. Isso fixa bordas/dominio, mas
nao e termo aritmetico e nao valida `W_3`.

Nota termos lineares c4: S1-240 fechou os 14 termos lineares de `M4`.
Resultado `PASSOU`: os 8 termos ancorados `chi(x_i)` e `chi(x_i-1)` valem
`-(p-3)(p-4)(p-5)` cada; os 6 termos internos `chi(x_i-x_j)` valem
`2(p-4)(p-5)` cada. A soma linear total e
`-4(p-4)(p-5)(2p-9)`. Isso ainda e combinatorio/borda; `W_3` segue bloqueado.

Nota classificacao quadratica c4: S1-241 classificou os 91 termos quadraticos
de `M4` em 7 classes de incidencia sob `S4` e troca global `0<->1`: Q1, Q2,
Q3, Q4, Q5, Q6, Q7, com multiplicidades `4,12,12,24,24,12,3`. A auditoria
confirmou que as orbitas preservam a classe e que os valores sao constantes
por classe em `p=5,13,17,29`. Resultado `PASSOU`. A etapa classifica os termos,
mas ainda nao deriva formulas fechadas e nao valida `W_3`.

Nota formulas Q1/Q2/Q3: S1-242 derivou e auditou as tres classes quadraticas
apenas ancoradas. Resultado `PASSOU` em 7 primos `p == 1 mod 4` ate `53`:
`Q1=Q2=-(p-3)(p-4)(p-5)` e `Q3=2(p-4)(p-5)`. O controle de diagonal mostrou
que nao remover `x1=x2` daria valores errados para Q2/Q3. Isso fecha apenas o
subbloco ancorado; `Q4/Q5/Q6/Q7` e `W_3` permanecem sem validacao positiva.

Nota formulas Q4/Q5/Q6/Q7: S1-243 derivou e auditou as quatro classes
quadraticas com arestas internas. Resultado `PASSOU` em 7 primos `p == 1 mod 4`
ate `53`: `Q4=Q6=-(p-3)(p-4)(p-5)` e `Q5=Q7=2(p-4)(p-5)`. Junto com S1-242,
todo o grau 2 de `M4` colapsa em dois polinomios:
`Q1=Q2=Q4=Q6` e `Q3=Q5=Q7`. Isso sugere que a camada quadratica ainda e
combinatoria/polinomial; nao ha validacao positiva de `W_3`.

Nota bloco quadratico total c4: S1-244 consolidou as multiplicidades das sete
classes quadraticas e auditou a soma direta dos 91 pares. Resultado `PASSOU` em
7 primos `p == 1 mod 4` ate `53`:
`B2=(p-4)(p-5)(234-52p)`. As multiplicidades efetivas sao `52` no polinomio
negativo `-(p-3)(p-4)(p-5)` e `39` no polinomio positivo `2(p-4)(p-5)`. Isso
fecha o grau 2 como camada polinomial; graus `>=3` e `W_3` seguem sem validacao
positiva.

Nota prefixo polinomial c4: S1-245 comparou `C0+L_total+B2` com a tabela bruta
S1-238. Resultado `PASSOU`: `P2=(p-4)(p-5)(p^2-65p+276)` e a tabela residual
`R_ge3=M4-P2` foi salva em `resultados/prefixo_polinomial_c4_gamma.csv`.
Anomalia operacional: `R_ge3` nao e sempre divisivel por `(p-4)(p-5)` e muda de
sinal na tabela. Isso mostra que o saldo de graus `>=3` tem bordas/diagonais
menos triviais; ainda nao ha validacao positiva de `W_3`.

Nota fatores do residuo ge3: S1-246 testou divisibilidades simples de
`R_ge3`. Resultado `PASSOU`: nenhum fator de borda `p-a` ou par `(p-a)(p-b)`
passou em todas as 37 linhas com residuo nao nulo. A unica normalizacao
constante detectada no conjunto foi `gcd=48` (`2^4*3`). Isso indica que nao ha
fator de borda simples a remover antes da proxima etapa; `W_3` segue sem
validacao positiva.

Nota classificacao quartica c4: S1-255 particionou os `binom(14,4)=1001`
termos quarticos de `M4` em 40 orbitas sob `S4` e troca global `0<->1`.
Resultado `PASSOU`: histograma de tamanhos `{2:1, 3:1, 6:2, 8:3, 12:6,
24:17, 48:10}`; valores constantes por orbita foram auditados em `p=5,13,17`.
A classificacao foi salva em `resultados/classificacao_quartica_c4_gamma.csv`.
Ainda nao ha formulas fechadas para grau 4 e `W_3` segue sem validacao
positiva.

Nota quarticas tamanho 48: S1-256 fechou as 10 orbitas quarticas de tamanho
48, cobrindo 480 dos 1001 termos de grau 4. Resultado `PASSOU`: 3 orbitas
valem `(p-5)(p-7)`, 5 orbitas valem `2(p-4)(p-5)` e 2 orbitas valem
`-6(p-5)`. O subtotal agregado corrigido e `48(p-5)(13p-73)`. A auditoria testou
constancia orbital em `p=5,13,17` e formulas/subtotal em
`p=5,13,17,29,37,41,53`. Ainda nao ha consolidacao do grau 4 total e `W_3`
segue sem validacao positiva.

Nota quarticas tamanho 24: S1-257 fechou as 17 orbitas quarticas de tamanho
24, cobrindo mais 408 termos. Resultado `PASSOU`: 7 orbitas valem
`(p-5)(p-7)`, 6 orbitas valem `2(p-4)(p-5)`, 3 orbitas valem `-6(p-5)` e uma
orbita isolada vale `-(p-3)(p-4)(p-5)`. O subtotal e
`-24(p-5)(p^2-26p+127)`. Junto com S1-256, 888/1001 termos quarticos estao
fechados como polinomios de borda. Ainda nao ha consolidacao do grau 4 total e
`W_3` segue sem validacao positiva.

Nota subtotal quartico 48+24: S1-258 consolidou as 27 orbitas fechadas em
S1-256/S1-257. Resultado `PASSOU`: cobertura `888/1001` termos e subtotal
`-24(p-5)(p^2-52p+273)`. A auditoria capturou e corrigiu um erro algebrico no
registro anterior de `S4_48`: a forma correta e `48(p-5)(13p-73)`, nao
`48(13p^2-158p+485)`. Ainda restam 13 orbitas quarticas e `W_3` segue sem
validacao positiva.

Nota quarticas tamanho 12: S1-259 fechou as 6 orbitas quarticas de tamanho 12,
cobrindo mais 72 termos. Resultado `PASSOU`: `S4_12=72(p-7)(p-5)` e a
cobertura acumulada `48+24+12` chegou a `960/1001` termos, com subtotal
`-24(p-49)(p-6)(p-5)`. Ainda restam 7 orbitas quarticas pequenas, totalizando
41 termos, e `W_3` segue sem validacao positiva.

Nota bloco quartico total: S1-260 fechou as 7 orbitas quarticas pequenas
restantes e consolidou todos os `1001/1001` termos de grau 4. Resultado
`PASSOU`: `B4=-33(p-5)(p^2-43p+224)`. As orbitas pequenas foram auditadas por
constancia em `p=5,13,17`; representantes e bloco total passaram em
`p=5,13,17,29,37,41`. Assim, os graus `0..4` de `M4` estao polinomiais; `W_3`
segue sem validacao positiva e qualquer residuo aritmetico deve ser procurado
em grau `>=5`.

Nota prefixo quartico c4: S1-261 comparou
`P4=C0+L_total+B2+B3+B4` com a tabela bruta S1-238. Resultado `PASSOU`: o novo
residuo `R_ge5=M4-P4` foi salvo em `resultados/prefixo_quartico_c4_gamma.csv`.
O gcd nao nulo caiu para `24`; `R_ge5` nao e universalmente divisivel por `48`,
por `p-5` nem por `(p-4)(p-5)`, e ainda muda de sinal. Isso impede impor uma
normalizacao de borda antes de testar fatores finos. `W_3` segue sem validacao
positiva.

Nota fatores do residuo ge5: S1-262 testou fatores finos de `R_ge5`. Resultado
`PASSOU`: gcd global, por sinal e por `c4=0/naozero` e sempre `24`; os unicos
fatores constantes universais testados sao `2`, `4`, `8`, `3` e `24`.
Nenhum fator de borda `p-a` nem par `(p-a)(p-b)` passa nas 37 linhas nao nulas.
Logo nao ha normalizacao de borda segura antes da classificacao de grau 5.
`W_3` segue sem validacao positiva.

Nota classificacao quintica c4: S1-263 particionou os `binom(14,5)=2002`
termos quinticos de `M4` em 68 orbitas sob `S4` e troca global `0<->1`.
Resultado `PASSOU`: histograma `{4:2, 6:3, 8:1, 12:4, 24:36, 48:22}` e
constancia por classe auditada em `p=5,13`. A classificacao foi salva em
`resultados/classificacao_quintica_c4_gamma.csv`. Ainda nao ha formulas de
grau 5 e `W_3` segue sem validacao positiva.

Nota classificacao cubica c4: S1-247 particionou os `binom(14,3)=364` termos
cubicos de `M4` em 18 orbitas sob `S4` e troca global `0<->1`. Resultado
`PASSOU`: multiplicidades `4:2, 8:1, 12:7, 24:5, 48:3`; valores constantes por
orbita foram auditados em `p=5,13,17`. A classificacao foi salva em
`resultados/classificacao_cubica_c4_gamma.csv`. Ainda nao ha formulas fechadas
para grau 3 e `W_3` segue sem validacao positiva.

Nota de rigor: a auditoria de promocao decidiu nao tratar a cadeia normalizada
como R3 homogenea antes da nota `v2`. A nota `v2` foi criada e validada, entao
o status operacional agora e: `S_512` bruto R3 local, incidencia `/40` R3
local, normalizacao/composicao final R3 local. A precedencia historica continua
aberta e separada.

### Incidencia `/40`

Status: fechada localmente por dupla contagem.

Resultado:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Evidencia:

```txt
teorias/prova_incidencia_k5_fator_40_v1.md
validacoes/auditoria_incidencia_k5_fator_40.py
resultados/auditoria_incidencia_k5_fator_40.txt
```

Motivo: a prova conta incidencias `(aresta,K_5)` de dois modos. O red team
mostrou que `/20` dobra os casos nao nulos.

### Incidencia `/60`

Status: fechada localmente por dupla contagem.

Resultado:

```txt
K_6(P_p)=p(p-1)c_4(Gamma_e)/60.
```

Evidencia:

```txt
teorias/prova_incidencia_k6_fator_60_v1.md
validacoes/auditoria_incidencia_k6_fator_60.py
resultados/auditoria_incidencia_k6_fator_60.txt
```

Motivo: a prova conta incidencias `(aresta,K_6)` de dois modos. A auditoria
confirmou a igualdade em primos pequenos e incluiu contagem direta nao nula em
`p=97`.

## Bloqueado

### `c_6/W_3`

Status: bloqueado.

Motivo: o material `exploratorio_c6/` contem historico de sobreajuste e
retracoes. Nenhum valor de la deve ser usado como evidencia positiva sem
revalidacao propria.

Gates obrigatorios:

```txt
teorias/preparacao_c6_w3_bloqueada.md
SCHEDULER_PESQUISA.md - GATE DE TAUTOLOGIA
```

Antes de qualquer regressao/LLL/busca orbital:

1. Rodar detector de tautologia.
2. Separar campos polinomiais puros.
3. Auditar contra contagem bruta independente.
4. Mapear termos hipergeometricos para indices `X_k`.
5. Fixar normalizacao de `K_6` antes de comparar com `W_3`.

## Riscos Atuais

1. **Precedencia:** fontes primarias ainda nao estao totalmente auditadas.
2. **Normalizacao combinatoria para cliques maiores:** `/40` esta fechado para
   `K_5` e `/60` esta fechado para `K_6`; fatores para `K_7+` ainda nao estao
   definidos.
3. **Escopo:** resultados valem no lab para `p == 1 mod 4`.
4. **Dependencias:** se `J(p)=2u_p` for rebaixado, varios blocos com `u_p`
   devem ser reavaliados.
5. **Artefatos antigos:** alguns resultados `.txt` contem bytes nulos
   intercalados; scripts documentais devem normalizar leitura.

## Proxima Acao Recomendada

Derivar formulas das orbitas quarticas de maior impacto antes de qualquer
`X_k`, orbitas hipergeometricas e formas modulares. A normalizacao `/60`, a
tabela bruta de S1-238, o termo constante de S1-239, o bloco linear de S1-240,
a classificacao quadratica de S1-241, as formulas Q1..Q7 de S1-242/243, o
bloco `B2` de S1-244, a tabela residual de S1-245, o diagnostico de fatores
S1-246 e o fechamento cubico S1-247..S1-252 agora podem ser usados como gates
combinatorios. S1-253 isolou `R_ge4=M4-(C0+L+B2+B3)`; o novo residuo tem gcd
`48`, muda de sinal e ainda nao tem fator universal `(p-4)(p-5)`. S1-254
confirmou que nenhum fator de borda `p-a` ou par `(p-a)(p-b)` divide todos os
residuos nao nulos; S1-255 reduziu os 1001 termos quarticos a 40 orbitas;
S1-256 fechou as 10 orbitas de tamanho 48 como polinomios de borda; S1-257
fechou as 17 orbitas de tamanho 24; S1-258 consolidou a cobertura quartica de
888/1001 termos e corrigiu a algebra de `S4_48`; S1-259 elevou a cobertura para
960/1001 termos; S1-260 fechou o grau 4 total como
`B4=-33(p-5)(p^2-43p+224)`; S1-261 isolou `R_ge5` com gcd `24` e sem fator de
borda universal; S1-262 confirmou que nao ha fator fino de borda em `R_ge5`.
S1-263 classificou os `binom(14,5)=2002` termos quinticos em 68 orbitas.
S1-264 diagnosticou as 22 orbitas quinticas de tamanho 48: 12 fecham em
familias de borda (`(p-5)(p-7)` e `-6(p-5)`) com subtotal parcial
`288(p-5)(p-13)`. S1-265 ajustou as 10 remanescentes: 8 orbitas seguem
`2u_p-4p+26` e 2 orbitas seguem `-2(p-5)(u_p+2)`, com `p=53` como holdout.
S1-266 consolidou esse bloco como
`S5_48=96(3p^2-74p+319-2u_p(p-9))`, auditado por soma direta dos
representantes em `p=13,17,29,37,41,53`. S1-267 fechou experimentalmente as
36 orbitas quinticas de tamanho 24 por borda e `u_p`, com
`S5_24=96(4p^2-pu_p-71p+11u_p+273)`. S1-268 consolidou
`S5_48_24=96(7p^2-145p+592-3p u_p+29u_p)`, cobrindo `1920/2002` termos
quinticos. S1-269 fechou as 4 orbitas quinticas de tamanho 12 por borda e
`u_p`, com `S5_12=24(p^2-14p+4u_p+57)`. S1-270 passou com
`S5_48_24_12=24(29p^2-12p u_p-594p+120u_p+2425)`, cobrindo `1968/2002`
termos, por soma direta em `p=13,17,29,37,41` e composicao de subtotais
auditados para `p=53` por limite de tempo. S1-271 fechou as 6 orbitas pequenas
finais e consolidou o bloco quintico total:
`B5=12(p^2u_p+58p^2-33p u_p-1198p+264u_p+4912)`. Nenhum termo `T5` foi
necessario no grau 5. S1-272 comparou o prefixo
`P5=C0+L+B2+B3+B4+B5` contra `M4` bruto e isolou `R_ge6`: gcd nao nulo `24`,
divisibilidade por `24` verdadeira, divisibilidade por `48`, `p-5` e
`(p-4)(p-5)` falsa. O primeiro residual nao zero ocorre em `p=13`, enquanto o
primeiro `c4` nao zero da tabela e `p=97`, o que marca uma anomalia de borda a
ser explicada antes de qualquer claim de `W_3`. S1-273 testou fatores finos de
`R_ge6`: gcd global/por sinal/por `c4=0/naozero` igual a `24`, exceto o
subestrato pequeno `c4=0` negativo com gcd `72`; nenhum fator de borda `p-a` ou
par `(p-a)(p-b)` sobreviveu em estratos robustos. O proximo passo e separar a
parte de `R_ge6` explicavel pelo estrato `c4=0` antes de classificar termos
sexticos. S1-274 testou essa rota e decidiu contra uma subtracao ajustada:
modelos constante, linear e quadratico em `1,p,u_p,p^2,pu_p,u_p^2` falharam em
holdout `0/10` no estrato `c4=0`. S1-275 classificou os
`binom(14,6)=3003` termos sexticos por orbitas sob `S4` e troca global
`0<->1`: foram `96` orbitas com histograma
`{1:1,4:1,6:3,8:2,12:11,24:38,48:40}`, e a constancia por classe passou em
`p=5,13`. S1-276 diagnosticou as 40 orbitas sexticas de tamanho `48`: todas
encaixaram em familias baseline com holdout `p=53` (`9` orbitas
`(p-5)(p-7)`, `14` orbitas `-6(p-5)`, `13` orbitas `2u_p-4p+26`, `2` orbitas
`-2(p-5)(u_p+2)`, `2` orbitas `4u_p-2p+22`). Nao apareceu familia nova nesse
bloco. S1-277 consolidou esse subtotal como
`S6_48=48(9p^2-4p u_p-256p+54u_p+1157)`, auditado em
`p=13,17,29,37,41,53`. O residuo parcial `R_ge7_parcial=R_ge6-S6_48` ainda
tem gcd `24` e sinais mistos, entao o bloco de tamanho `48` remove parte do
residuo mas nao isola estrutura nova. S1-278 diagnosticou as 38 orbitas
sexticas de tamanho `24`: todas fecharam em familias baseline com holdout
`p=53` (`12` orbitas `(p-5)(p-7)`, `12` orbitas `-6(p-5)`, `3` orbitas
`2(p-4)(p-5)`, `1` orbita `2u_p-4p+26`, `5` orbitas
`-2(p-5)(u_p+2)`, `5` orbitas `4u_p-2p+22`). S1-279 consolidou
`S6_24=24(18p^2-10p u_p-304p+72u_p+1136)`, auditado em
`p=13,17,29,37,41,53`. O residuo acumulado apos `S6_48+S6_24` ainda tem gcd
`24` e sinais mistos. S1-280 consolidou o subtotal acumulado `48+24`; a
formula inicialmente planejada com constante `+4600` falhou por diferenca
constante `-27600`, e a auditoria corrigiu para
`S6_48_24=24(36p^2-18p u_p-816p+180u_p+3450)`, que passou em
`p=13,17,29,37,41,53`. S1-281 diagnosticou as 11 orbitas sexticas de tamanho
`12`: todas fecharam em baseline com holdout `p=53` (`3` orbitas
`(p-5)(p-7)`, `4` orbitas `-6(p-5)`, `1` orbita `2(p-4)(p-5)`, `2` orbitas
`3(p-3)(p-5)`, `1` orbita `4u_p-2p+22`). S1-282 consolidou
`S6_48_24_12=12(83p^2-36p u_p-1760p+364u_p+7277)`, auditado em
`p=13,17,29,37,41,53`, cobrindo `2964/3003` termos sexticos. O residuo parcial
apos esses blocos ainda tem gcd `24` e sinais mistos. S1-283 diagnosticou as
7 orbitas sexticas pequenas (`39` termos): todas fecharam em baseline com
holdout `p=53` (`1` orbita `-6(p-5)`, `1` orbita `2(p-4)(p-5)`, `2` orbitas
`2u_p(p-4)(p-5)`, `2` orbitas `3(p-3)(p-5)`, `1` orbita `4u_p-2p+22`). O
S1-284 consolidou o bloco sextico total:
`B6=6(3p^2u_p+174p^2-99p u_p-3594p+792u_p+14736)`, auditado em
`p=13,17,29,37,41,53`. O novo residuo `R_ge7=M4-P6` ficou nao nulo nas 6
linhas auditadas, com gcd `96` e sinais mistos. S1-285 testou fatores finos:
o fator de borda `p-5` divide todos os residuos da amostra, nenhum par
`(p-a)(p-b)` sobrevive no range `[-20,80]`, e `gcd(R_ge7/(p-5))=8`. Os
aliases `p-33,p-49,p-77` sao tratados como frageis ate ampliacao. O proximo
passo e reparametrizar `R_ge7/(p-5)`; `W_3` continua sem validacao positiva.
S1-286 executou essa reparametrizacao: `R_ge7/(p-5)` tem gcd `8`, mas
`E7=R_ge7/(8(p-5))` tem gcd `1`; `(p-5)^2` falha; a base
`[1,p,u,p^2,pu]` falha em `6/6` leave-one-out; a quadratica total em
`[1,p,u,p^2,pu,u^2]` e apenas interpolacao de seis pontos. A conclusao e
`borda parcial`, nao formula subtraivel. O proximo passo e classificar grau
`7` por orbitas; `W_3` continua sem validacao positiva.
S1-287 classificou os `3432` termos de grau `7` em `108` orbitas sob `S4` e
troca global `0<->1`, com histograma `{8:6,12:18,24:36,48:48}`; as orbitas
foram completas e constantes em `p=5,13`. Em `p=13`, `108/108` classes foram
divisiveis por `p-5`, mas isso fica como diagnostico local. Proximo passo:
diagnosticar as orbitas setimas de tamanho `48`; `W_3` continua bloqueado.
S1-288 diagnosticou as `48` orbitas setimas de tamanho `48`: `34` encaixaram
em baseline conservador com holdout `p=53`, `14` ficaram
`SEM_AJUSTE_BASELINE`, e `40/48` falharam divisibilidade por `p-5` quando
testadas em todos os seis primos. Portanto, a leitura orbital forte do fator
`p-5` foi refutada nesse bloco; o fator fica como cancelamento agregado, nao
como fator universal por orbita. Proximo passo: tamanho `24`; `W_3` continua
bloqueado.
S1-289 diagnosticou as `36` orbitas setimas de tamanho `24`: `24` encaixaram
em baseline conservador com holdout `p=53`, `12` ficaram
`SEM_AJUSTE_BASELINE`, e `23/36` falharam divisibilidade por `p-5` em todos
os seis primos. Isso reforca que `p-5` nao e fator orbital geral nas camadas
grandes. Proximo passo: tamanho `12`; `W_3` continua bloqueado.
S1-290 diagnosticou as `18` orbitas setimas de tamanho `12`: `12` encaixaram
em baseline conservador com holdout `p=53`, `6` ficaram
`SEM_AJUSTE_BASELINE`, e `12/18` falharam divisibilidade por `p-5` em todos
os seis primos. O padrao confirma baseline parcial e fator `p-5` nao orbital
geral. Proximo passo: tamanho `8`; `W_3` continua bloqueado.
S1-291 diagnosticou as `6` orbitas setimas de tamanho `8`: `3` encaixaram
em baseline conservador com holdout `p=53`, `3` ficaram
`SEM_AJUSTE_BASELINE`, e `3/6` falharam divisibilidade por `p-5` em todos os
seis primos. Todos os tamanhos setimos agora foram diagnosticados; proximo
passo: consolidar por tamanhos antes de qualquer subtotal. `W_3` continua
bloqueado.
S1-292 consolidou os quatro diagnosticos setimos: `108` orbitas totais,
`73` com baseline, `35` `SEM_AJUSTE_BASELINE`, `78` falhas de `p-5`, e `5`
vetores sem-baseline recorrentes. O vetor dominante
`(-48,312,-912,2112,-600)` aparece em `11` classes e em todos os tamanhos.
Proximo passo: auditar esses vetores recorrentes antes de qualquer subtotal
setimo. `W_3` continua bloqueado.
S1-293 auditou o vetor dominante `(-48,312,-912,2112,-600)`: ele aparece em
`11` classes, com distribuicao `{48:1,24:3,12:4,8:3}` e peso orbital total
`192`. O valor individual falha `p-5` em `p=41`, mas a contribuicao ponderada
por tamanho orbital e divisivel por `p-5` nos seis primos auditados. O ajuste
LOO dos valores ponderados normalizados falhou em `6/6`, entao nao ha formula
promovida. Proximo passo: auditar os demais vetores recorrentes sem baseline.
`W_3` continua bloqueado.
S1-294 auditou todos os `5` vetores recorrentes `SEM_AJUSTE_BASELINE` do grau
`7`: o total sem-baseline e `35` classes, peso orbital total `1056`, e a
restauracao ponderada de `p-5` nao e geral. Apenas `2/5` vetores fecham em
todos os seis primos; `3/5` falham em `p=41`, e o agregado ponderado
sem-baseline tambem falha em `p=41` com residuo `24 mod 36`. Proximo passo:
isolar a falha `p=41` e testar cancelamento com baseline antes de subtotal
setimo. `W_3` continua bloqueado.
S1-295 isolou a falha `p=41`: as `73` orbitas baseline somadas tem residuo
`0 mod 36`, as `35` sem-baseline tem residuo `24 mod 36`, e o total das `108`
orbitas setimas tambem falha com residuo `24 mod 36`. Portanto nao ha
complemento baseline no diagnostico atual. Proximo passo: red team do dado
`p=41`, recomputando diretamente as classes responsaveis antes de qualquer
subtotal setimo. `W_3` continua bloqueado.
S1-296 fez red team direto de `p=41` nos `35` representantes sem-baseline:
sanity Legendre passou, nao houve divergencia contra CSVs, os tamanhos
orbitais dos representantes bateram, e o residuo ponderado `8448 mod 36 = 24`
foi reproduzido. Logo a falha nao e erro simples de CSV. Proximo passo:
auditar constancia por membros orbitais em `p=41`; se passar, testar
cancelamento com grau `8+`. `W_3` continua bloqueado.
S1-297 auditou constancia orbital em `p=41`: os `1056` membros das `35`
orbitas sem-baseline foram avaliados por padroes de sinais, sem divergencias
de tamanho, CSV ou valor por membro. O residuo `8448 mod 36 = 24` foi
reproduzido. Portanto a falha nao e erro de constancia orbital; o proximo passo
e testar se grau `8+` cancela o residuo setimo. `W_3` continua bloqueado.
S1-298 mediu diretamente os graus em `p=41`: `grau7=-147648` tem residuo
`24 mod 36`, `grau8=-129192` tem residuo `12 mod 36`, e `grau7+grau8` fecha
modulo `36`. A cauda `8..14` tambem tem residuo `12`, entao
`grau7+cauda8_14` fecha. Isso apoia a leitura local de corte por grau, mas nao
prova padrao geral. Proximo passo: repetir em `p=13,17,29,37,41,53`.
`W_3` continua bloqueado.
S1-299 repetiu a decomposicao por grau em `p=13,17,29,37,41,53`: `grau7+grau8`
fecha modulo `p-5` em todos os seis primos, assim como `grau7+cauda8_14` e a
soma de todos os graus positivos. Apenas `p=41` apresentou residuos
individuais nao nulos (`grau7=24`, `grau8=12` modulo `36`). Proximo passo:
buscar explicacao elementar por graus/complementos antes de qualquer formula.
`W_3` continua bloqueado.
S1-300 expressou `e_7+e_8` por padroes elementares `(zeros, negativos)`: o
fechamento modulo `p-5` foi reproduzido nos seis primos sem usar CSVs ou
orbitas. Em `p=13,17,29` o fechamento ocorre padrao a padrao; em
`p=37,41,53` depende de cancelamento entre padroes. Proximo passo: provar ou
refutar a congruencia das contagens de padroes. `W_3` continua bloqueado.
S1-301 testou explicacoes simples para os cancelamentos entre padroes: a soma
residual zero foi reproduzida, mas involucoes simples globais sao
insuficientes. `p=41` fecha por `n -> 15-n`; `p=37` e `p=53` exigem
agrupamentos pequenos nao canonicos. Proximo passo: ampliar a amostra de
primos antes de tentar prova de congruencia das contagens. `W_3` continua
bloqueado.
S1-302 ampliou a amostra para o primeiro primo maior planejado e encontrou um
contraexemplo experimental: em `p=61`, com sanity `D4` aprovado, `e7_res=40`,
`e8_res=0` e `e7+e8_res=40 mod 56`. Portanto o fechamento uniforme de
`e7+e8` modulo `p-5`, inferido dos seis primos iniciais, nao pode ser usado
como fato. Proximo passo: contra-auditar `p=61` por caminho independente antes
de interpretar a falha ou testar `73/89`. `W_3` continua bloqueado.
S1-303 contra-auditou `p=61` por soma direta dos coeficientes elementares:
`d4_count=10923024`, `d4_ok=True`, `direct_pattern_match=True` e
`previous_csv_mismatches=[]`. O contraexemplo foi confirmado:
`grau7_res=40`, `grau8_res=0`, `e7+e8_res=40 mod 56`. Tambem foi observado
que a soma de todos os graus positivos fecha `0 mod 56`, enquanto
`e7+cauda8_14` nao fecha (`24 mod 56`). Portanto o problema e o recorte por
grau, nao a massa total. Proximo passo: classificar excecoes e agregados
corretos em `73/89` incrementalmente. `W_3` continua bloqueado.
S1-304 mediu `p=73` e `p=89`: o recorte `e7+e8` falhou de novo
(`40 mod 68` e `60 mod 84`), mas a soma positiva total fechou em ambos
(`all_positive_res=0`). Com S1-303, o agregado sobrevivente nos primos maiores
e `sum_{d>=1} e_d`, nao `e7+e8`. Proximo passo: testar a identidade elementar
`sum_{d>=1} e_d=prod_i(1+s_i)-1` por estratos de zeros/negativos. `W_3`
continua bloqueado.
S1-305 explicou esse agregado sobrevivente como tautologico na faixa testada:
em `p=61,73,89`, todos os padroes tem `zeros=0` e `negs>0`, entao
`prod_i(1+s_i)-1=-1` ponto a ponto e
`sum_{d>=1}e_d=-|D4|=-(p-2)(p-3)(p-4)(p-5)`. Portanto o fechamento da soma
positiva total tambem nao e sinal modular nesses primos; e efeito de dominio
enquanto `c4(Gamma_e)=0`. Proximo passo: testar `p=97`, primeira escala com
`c4(Gamma_e)>0`, usando contagem/incidencia ja existente. `W_3` continua
bloqueado.
S1-306 testou `p=97`, primeira escala com `c4(Gamma_e)>0`: `c4=70`,
`N_all_positive=24*c4=1680`, `|D4|=76405080`, e
`2^14*N_all_positive-|D4|` tem residuo `8 mod 92`. Logo o produto global
falha quando ha tuplas all-positive. Conclusao operacional: `e7+e8` falha em
primos maiores e `sum_{d>=1}e_d` so fechava por faixa vazia. Proximo passo:
pivotar e definir novo criterio estrutural que sobreviva a `p=97`. `W_3`
continua bloqueado.
S1-307 consolidou o pivot em `teorias/pivot_e7_produto_global_pos_p97_v1.md`.
Novo gate operacional: qualquer agregado futuro deve ser testado em
`p=61,73,89,97` e declarar dependencia de `|D4|` e `c4(Gamma_e)`. `e7+e8`
fica refutado nos holdouts maiores; `sum_{d>=1}e_d` fica classificado como
tautologico em `c4=0` e falso em `p=97`. Proximo passo: auditar apenas
agregados corrigidos por partes triviais, sem `X_k/W_3`.
S1-308 auditou as correcoes globais obvias em
`teorias/auditoria_agregados_corrigidos_triviais_v1.md`. Resultado: PIVOT.
`sum_positive+|D4|` falha em `p=97` com residuo `8`; remover tambem a massa
all-positive zera por identidade; remover so a massa all-positive resta
`-|D4|`, divisivel por construcao. Nenhum candidato global corrigido produz
residuo nao trivial. A fila passa para estratos/graus nao globais (S1-309);
`X_k/W_3` continuam bloqueados.
S1-310 gerou a tabela granular `p=97` em
`resultados/granular_p97_estratos_sinais.csv`: `d4_ok=True`, `pattern_count=15`,
`N_all_positive=1680`, `grau7_res=68`, `grau8_res=48`, `e7+e8_res=24`,
`sum_positive_res=8` e `produto_formula_res=8`. Com isso, S1-309 foi
reexecutada no gate completo `61/73/89/97`: os cinco agrupamentos simples por
`(zeros,negs)` falham em `29/29` linhas. Proximo passo: testar graus/caudas
no gate completo (S1-311), ainda sem `X_k/W_3`.

## fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md

# N-001. Validacao numerica de C-075: a cadeia `S_512 -> c_3(Gamma) -> K_5(P_p)` deste lab e a MESMA formula

Briefing de origem: B-001 (`B-001-normalizacao-v2-precedente-c075.md`)
Executada em: 2026-07-27
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

## Sumario

A verificacao formal termo a termo (tarefa 1) e a checagem numerica cruzada
(tarefa 2) foram executadas. **Nao houve divergencia de sinal, constante ou
termo.** As duas formulacoes sao a mesma expressao, com notacao propria de cada
lado. Classificacao recomendada: **validacao numerica de C-075**, nunca
descoberta.

---

## Ground truth primeiro (AGENTS.md §30)

Antes de reusar qualquer resultado do lado C-075, o script de referencia foi
**re-executado nesta sessao**:

- Script: `obsidian/labs_archive/ramsey_paley_clique/src/c5_final_verify.js`
- Saida: `Results: 147/147 PASS, 0 FAIL`, `Status: ALL VERIFIED`, `Time: 23.5s`
- Faixa: 147 primos do `c5_data_2000.json`, `p=5` ate `p=1997`
- Quantidade exata verificada: **contagem de primos aprovados** (147 de 147),
  criterio `|c3_formula - c3_direto| < 0.5` por primo, i.e. concordancia
  inteira exata em `c_3(Gamma)`.

Confirma o registro do `REGISTRY.md` (C-075, fronteira F-09, confirmado
24/mai/2026). Ground truth valido, reuso autorizado.

**Ressalva de rastreabilidade (§43), registrada por honestidade:** no
`c5_final_verify.js` o criterio de aprovacao compara **apenas** `c3_formula`
contra `d.c3`; a variavel `c5_formula` e calculada na linha 48 mas **nao entra
no teste**. Logo o "147/147" e estritamente concordancia em `c_3(Gamma)`, nao
em `c_5`. O passo `c_5 = p(p-1)/40 · c_3(Gamma)` e que fecha a cadeia esta
validado **independentemente neste lab** por dupla contagem de incidencias
(`validacoes/auditoria_incidencia_k5_fator_40.py`, com contagem direta de `K_5`
em `p in {29,37,41,53}`). Isso nao e uma divergencia entre as formulas — e uma
observacao sobre a cobertura de cada script. Os dois lados juntos cobrem a
cadeia inteira.

---

## Faixas de dados tocadas (contaminadas)

- **Leitura, sem calculo novo:** `c5_data_2000.json` (147 primos, `p=5..1997`),
  `resultados/auditoria_normalizacao_global_s512_k5.txt`,
  `resultados/auditoria_incidencia_k5_fator_40.txt`.
- **Avaliacao da formula fechada (autorizada pelo briefing, `p<=200`):** os
  **15 primos `p == 1 mod 4` ja tabelados neste lab**, exatamente
  `13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
  Todos `<= 200`.
- **Nenhuma contagem nova de cliques ou de tracos de Frobenius em escala nova.**
  O unico calculo executado foi a avaliacao da formula fechada (incluindo `T5`,
  que e parte da formula) nesses 15 primos ja contaminados.
- **Nao tocado:** `c_6`, `W_3`, `c_7`, `exploratorio_c6/`.

---

## Tarefa 1 — Verificacao formal da identidade algebrica

### Lado A — C-075 (`REGISTRY.md`, F-09, confirmado 24/mai/2026)

```txt
c_5(P_p)       = p(p-1)/40 * c_3(Gamma)
3072*c_3(Gamma) = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15*T5
T5              = sum_x chi(x)*a_x^2 + (p-3)
a_x             = traco de Frobenius de E_x: Y^2 = z(z-1)(z-x)
u               = a^2 - b^2,  p = a^2 + b^2  (Gauss)
```

### Lado B — este lab (`teorias/normalizacao_global_s512_c3_gamma_k5_v1.md`)

```txt
S_512(p)   = p^3 - 54p^2 + 866p - 3579 + 12*u_p*p - 228*u_p + 15*T5(p)
c_3(Gamma) = S_512/3072
K_5(P_p)   = p(p-1)*S_512/122880
```

### Comparacao termo a termo

| # | Termo | Lado A (C-075) | Lado B (STV) | Veredito |
| --- | --- | --- | --- | --- |
| 1 | cubico | `p^3` | `p^3` | identico |
| 2 | quadratico | `-54p^2` | `-54p^2` | identico |
| 3 | linear | `+866p` | `+866p` | identico |
| 4 | constante | `-3579` | `-3579` | identico |
| 5 | termo em `u` | `+12u(p-19)` | `+12*u_p*p - 228*u_p` | identico (`12u(p-19) = 12up - 228u`, pois `12*19 = 228`) |
| 6 | termo em `T5` | `+15*T5` | `+15*T5(p)` | identico |
| 7 | normalizador de `c_3` | `3072*c_3(Gamma) = (...)` | `c_3(Gamma) = S_512/3072` | identico (mesma equacao reordenada; `S_512` do lado B **e** o lado direito de A) |
| 8 | incidencia para 5-cliques | `c_5 = p(p-1)/40 * c_3(Gamma)` | `K_5 = p(p-1)*c_3(Gamma)/40` | identico |
| 9 | forma composta | `c_5 = p(p-1)*S_512/122880` (apos substituir) | `K_5 = p(p-1)*S_512/122880` | identico (`40*3072 = 122880`) |
| 10 | definicao de `T5` | `sum_x chi(x)*a_x^2 + (p-3)` | `sum_{v=2}^{p-1} chi[v]*a_v^2 + p - 3` | identico, **incluindo o limite inferior `x>=2`** e o termo `+(p-3)` |
| 11 | traco `a_x` | `-Sum_z chi(z(z-1)(z-x))` | `-sum_t chi(t(t-1)(t-v))` | identico (so renomeia `z->t`, `x->v`) |
| 12 | `u` | `a^2-b^2`, `p=a^2+b^2` | `u_for_prime`: retorna `impar^2 - par^2` | identico (mesma convencao: o quadrado impar menos o par) |

Confronto feito contra o **codigo**, nao so contra a prosa:

- Lado A, `c5_final_verify.js`: `pureP(p) = (p-2)(p-3)(p-4) + 180(p-7) +
  300(p-4) - 45(p-3)(p-4) + 45(p-3) - 60 - 360`. Expandindo:
  `p^3` ; `p^2: -9-45 = -54` ; `p: 26+180+300+315+45 = 866` ;
  `const: -24-1260-1200-540-135-420 = -3579`. Ou seja
  `pureP(p) = p^3 - 54p^2 + 866p - 3579`, exatamente o prefixo do lado B.
  A identidade `pureP(p) == p^3-54p^2+866p-3579` tambem foi checada
  numericamente nos 15 primos (erro maximo absoluto `0`).
- Lado A, `computeT5`: laco `for (x = 2; x < p; x++)`, acumula
  `chi(x)*a_x*a_x`, retorna `weightedSum + (p - 3)`.
- Lado B, `validacoes/auditoria_mapa_complemento_512_v2.py`, `t5_value`:
  `sum(chi[v]*av[v]*av[v] for v in range(2, p)) + p - 3`; `a_values`:
  `-sum(chi[(t*(t-1)*(t-v)) % p] for t in range(p))`.
- Lado B, `validacoes/auditoria_mapa_complemento_512_final.py`,
  `formula_total(p,u,t5) = p**3 - 54*p*p + 866*p - 3579 + 12*u*p - 228*u + 15*t5`.

### Veredito da tarefa 1

**IDENTICAS.** Nenhuma diferenca de sinal, constante, termo ou limite de
somatorio. A cadeia `S_512 -> c_3(Gamma) -> K_5(P_p)` deste lab e a formula de
C-075 escrita com outra notacao: `S_512` e simplesmente o nome que este lab da
ao lado direito de `3072*c_3(Gamma)`, e `122880` e o nome que este lab da a
`40*3072`. Nao houve necessidade de acionar a parada da cautela 4 do briefing.

---

## Tarefa 2 — Checagem numerica cruzada

Script de scratch: `pesquisa/lab/scratch/B001_cross_check_c075_vs_stv.js`.
Ele **nao reconta cliques**: reimplementa a formula fechada de C-075 (usando
`pureP` na forma **fatorada original**, para nao depender da expansao feita a
mao acima) e compara contra numeros ja tabelados dos dois lados.

Primos comparados: **15** (`13,17,29,37,41,53,61,73,89,97,101,109,113,137,149`).
O `c5_data_2000.json` tem 16 primos `<=149`; o extra e `p=5`, que nao consta da
lista deste lab e foi deixado de fora da comparacao.

| Quantidade comparada | Fonte A | Fonte B | Erro maximo absoluto |
| --- | --- | --- | --- |
| `u` | formula C-075 (`uForPrime`) | coluna `u` de `auditoria_normalizacao_global_s512_k5.txt` | **0** |
| `T5` | `computeT5` de C-075 | coluna `T5` do mesmo `.txt` | **0** |
| `S_512` | `pureP(p) + 12u(p-19) + 15*T5` (forma fatorada) | coluna `S512` do mesmo `.txt` | **0** |
| `pureP` fatorado vs expandido | `c5_final_verify.js` | `p^3-54p^2+866p-3579` | **0** |
| `c_3(Gamma)` | `S_512/3072` via C-075 | coluna `c3` do `.txt` **e** campo `c3` de `c5_data_2000.json` (contado direto) | **0** |
| `c_5` / `K_5` | `p(p-1)/40 * c_3` via C-075 | coluna `K5` do `.txt`, `K5_40` de `auditoria_incidencia_k5_fator_40.txt`, e `p(p-1)S_512/122880` | **0** |

Todos os erros sao **diferencas absolutas inteiras**, nao relativas; todos
exatamente zero. `primos_com_divergencia: 0`. Status do script:
`CONCORDANCIA INTEIRA EXATA`.

Concordancia adicional digna de nota: os campos `u` e `c3` do
`c5_data_2000.json` (lab arquivado, mai/2026) coincidem **item a item** com as
colunas `u` e `c3` da tabela deste lab (jul/2026) nos 15 primos — inclusive os
quatro primos com `c_3(Gamma)=0` (`13,17,29,37`) e os valores
`41->5, 53->20, 61->20, 73->40, 89->100, 97->180, 101->144, 109->220,
113->275, 137->585, 149->700`. Os dois labs contaram o mesmo objeto e obtiveram
os mesmos inteiros, por caminhos independentes.

---

## O que parece estrutura

- A identidade e **exata e algebrica**, nao aproximada: os dois lados sao a
  mesma expressao apos renomear simbolos. Nao ha aqui nenhuma medicao de
  dependencia estatistica, entao os controles do §27 (shuffle, jitter,
  sensibilidade a binning) nao se aplicam — e nada surgiu durante a execucao
  que os exigisse.
- A concordancia numerica exata em 15 primos e **consequencia** da identidade
  formal, nao evidencia independente dela. O valor probatorio real da tarefa 2
  e servir de **teste de sanidade contra erro de transcricao** entre as duas
  notacoes — e ele passou.
- Os dois lados se complementam em cobertura: C-075 valida `c_3(Gamma)` ate
  `p<=1997` (147 primos); este lab valida o fator de incidencia `/40` por dupla
  contagem com `K_5` direto em `p in {29,37,41,53}`.

## O que parece ruido ou transiente

- Nada. Nao houve residuo, discrepancia, nem caso de borda. Os quatro primos
  com `S_512 = 0` (`13,17,29,37`) sao degenerados por `c_3(Gamma)=0` e
  concordam trivialmente dos dois lados; a concordancia nao-trivial vem dos 11
  primos com `c_3(Gamma) > 0`.
- O gate de tautologia (§44) **nao foi reaberto** para esta cadeia, conforme
  cautela 3 do briefing: C-075 ja e R3 confirmado no REGISTRY desde
  24/mai/2026. O gate segue integralmente valido para `c_6`/`W_3`/`c_7`, que
  esta nota nao toca.

---

## Classificacao recomendada

> **Validacao numerica de C-075 (`REGISTRY.md`, fronteira F-09, confirmado
> 24/mai/2026).** A composicao `S_512 -> c_3(Gamma) -> K_5(P_p)` deste lab e a
> **MESMA formula** de C-075, com notacao propria (`S_512` para
> `3072*c_3(Gamma)`; `122880` para `40*3072`).

Enquadramento **proibido** para esta cadeia: "resultado inedito", "R3 local
inedito", "formula original", "sem precedente direto localizado", "descoberta".
O precedente e C-075, interno ao proprio projeto (Artigo 5.3; AGENTS.md §17).

O trabalho computacional deste lab **permanece correto e integralmente valido**
— a normalizacao `/3072`, o fator de incidencia `/40` e a refutacao das
alternativas `/512`, `/20` e "soma ordenada como triangulos" seguem de pe. O
que muda e exclusivamente a **linguagem de originalidade**.

---

## Correcao de linguagem sugerida (NAO aplicada — edicao e do diretor)

`README.md` e `LOG_PESQUISA.md` sao protegidos (AGENTS.md §11 e §45). As frases
abaixo estao **listadas**, nao editadas.

### `README.md`

| Linha | Frase atual (trecho) | Correcao sugerida |
| --- | --- | --- |
| 47 | tabela, coluna "Precedencia localizada" da linha `c_3(Gamma)` / `K_5(P_p)` por aresta: *"Nenhum precedente direto localizado ate esta rodada; EPS/Wage/Atanasov param em `K_4` ou em triangulos no subgrafo dos quadrados"* | *"Precedente interno: claim **C-075** do `REGISTRY.md` (fronteira F-09, `labs_archive/ramsey_paley_clique/`, confirmado 24/mai/2026) — mesma formula. Na literatura externa, EPS/Wage/Atanasov param em `K_4` ou em triangulos no subgrafo dos quadrados."* Sugere-se tambem trocar o "Status interno" de *"manter como beta ate derivacao formal publicavel"* por *"validacao numerica de C-075; derivacao formal segue pendente"*. |
| 66 | *"Limite de linguagem: a ausencia de precedente direto encontrado nao prova originalidade. A formulacao deve permanecer como 'formula do lab validada computacionalmente e sem precedente direto localizado' ate haver derivacao formal e revisao bibliografica mais ampla."* | Substituir a formulacao obrigatoria: *"Limite de linguagem: esta cadeia **tem** precedente direto — C-075 no `REGISTRY.md` interno, confirmado em 24/mai/2026. A formulacao obrigatoria e 'validacao numerica de C-075, com notacao propria do lab'. A ausencia de precedente **externo** localizado segue sem provar originalidade e nao pode ser invocada para esta cadeia."* |
| 104 | *"Ate 23 Jul 2026, a busca registrada em `referencias/PRECEDENCIA_C5_T5.md` nao localizou formula direta para `K_5(P_p)` por aresta ou `c_3(Gamma)`."* | *"A busca registrada em `referencias/PRECEDENCIA_C5_T5.md` cobriu apenas literatura **externa** e nao localizou formula direta ate 23 Jul 2026; ela **nao** verificou o `REGISTRY.md` interno. Em 27 Jul 2026 constatou-se que o claim **C-075** (F-09, confirmado 24/mai/2026) ja contem exatamente esta formula."* |

### `LOG_PESQUISA.md`

| Linha | Frase atual (trecho) | Correcao sugerida |
| --- | --- | --- |
| 39 | tabela da camada `c₅`, ultima coluna: *"sem precedente direto localizado; EPS/Wage/Atanasov param em `K₄`"* | *"precedente interno **C-075** (REGISTRY, F-09, 24/mai/2026) — mesma formula; EPS/Wage/Atanasov (externos) param em `K₄`"*. Sugere-se tambem revisar o status 🟡 **beta**, ja que o conteudo esta confirmado como C-075. |
| 89-94 | item 6 do "o que NAO fazer": *"A busca de `K₅(P_p)`/`c₃(Γ)` nao achou precedente direto **no corpus local e em uma rodada de busca externa**... A formulacao obrigatoria continua sendo 'formula do lab validada computacionalmente e sem precedente direto localizado'."* | Este item **contradiz** o item 9 (linhas 106-123), ja corrigido. Sugere-se manter a regra geral (§17) mas remover `K₅(P_p)`/`c₃(Γ)` como exemplo dela e redirecionar: *"...(para `c₅`/`S_512`/`K₅` especificamente, ver item 9: ha precedente interno C-075 e a formulacao obrigatoria e 'validacao numerica de C-075')."* A lista de fontes sem OCR (PAR 1982, KR 1985/1987, Carlitz 1956) segue valida como ressalva bibliografica externa. |

Observacao: o item **9** do `LOG_PESQUISA.md` (linhas 106-123) **ja registra**
a correcao e o custo, e nao precisa de alteracao — esta nota o corrobora
numericamente. A inconsistencia remanescente esta entre o item 6 e o item 9, e
entre a tabela da linha 39 e o item 9.

---

## Recomendacao

**Manter como nota informativa, sem proposta nova de pesquisa** (nao propor
`STV-P-001`).

Justificativa: nao ha pergunta de pesquisa aberta aqui. A identidade e exata,
o precedente e interno e ja confirmado ha 2 meses, e a concordancia numerica e
zero-erro. Uma proposta `STV-P-001` so faria sentido para a **derivacao formal**
da cadeia (que continua pendente dos dois lados, e e um objeto diferente do que
este briefing pediu) — decisao que cabe ao diretor, nao a esta exploracao.

O que esta nota entrega para acao do diretor:

1. A confirmacao formal e numerica de que os dois objetos sao o mesmo.
2. A lista de 5 trechos (3 no `README.md`, 2 no `LOG_PESQUISA.md`) que precisam
   de correcao de linguagem de originalidade.
3. A observacao de cobertura entre `c5_final_verify.js` (valida `c_3`, `p<=1997`)
   e `auditoria_incidencia_k5_fator_40.py` (valida o fator `/40`), caso o
   diretor queira registrar a cadeia completa em algum lugar unico.

Nenhuma promocao foi feita em `hipoteses.md`, `avancos.md` ou
`propostas/fila.md`; nenhum veredito foi emitido.

## Desfecho

**ACEITA e ARQUIVADA em 2026-07-29 pelo diretor — nao virou proposta.**

Motivo: nao ha pergunta de pesquisa aberta nesta cadeia. A recomendacao da nota
foi seguida integralmente. Classificacao homologada: **validacao numerica de
C-075** (Artigo 5.3), nunca descoberta. Abrir `STV-P-001` gastaria uma
confirmacao para revalidar um claim ja R3 confirmado (`AGENTS.md` §1: claim
CONFIRMADO nao se re-pesquisa).

Acoes tomadas a partir desta nota, todas no ciclo de 29/jul:

| entrega da nota | destino |
|---|---|
| identidade formal + concordancia numerica | homologadas; linha `c₅`/`S_512`/`K₅` **encerrada** como objeto de pesquisa do loop |
| ressalva §43 (cobertura de `c5_final_verify.js`) | `LOG_PESQUISA.md` item **10** (com custo real) e `_governanca/LICOES-TRANSFERIVEIS.md` **LT-014**; nota nova na `OP-035` (o catalogo de oraculos precisa de coluna "quantidade asserida") |
| contradicao item 6 × item 9 × linha 39 | **corrigida** no `LOG_PESQUISA.md` (arquivo do diretor) |
| 3 trechos do `README.md` | **NAO aplicados** — §11 exige autorizacao explicita do dono. Escalados em `pesquisa/estado.md`, prontos para aplicar |
| derivacao formal da cadeia (apontada como pendente dos dois lados) | registrada como oportunidade **`OP-039`** no `ROADMAP.md`; quem decide se vale e o curador, nao o diretor |

Nada promovido em `hipoteses.md` / `avancos.md`; nenhum veredito emitido; nada
inserido no `brain/` (§41). `c₆`/`W₃`/`c₇` nao tocados.

## fontes-legadas/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md

# Preparacao c6/W3 - Bloqueada por Gates

> ⛔ **c₆/W₃ — veredito consolidado em [`DOSSIE_C6.md`](../DOSSIE_C6.md).**
> A "fórmula exata" de `W₃` via ₃F₂ / newform de peso 3 é **sobreajuste** (34 features
> para 34 primos). Já foi declarada "R3 confirmada" por cinco agentes de IA — todas
> erradas. **Leia o dossiê antes de usar qualquer número deste arquivo.**


Autor intelectual da frente: Guilherme Farias Lima.

Status: preparacao operacional, nao validacao.

## Atualizacao 2026-07-19 - fusao do lab c6_paley_modular

O lab `obsidian/labs/c6_paley_modular/` foi absorvido como subarvore
`exploratorio_c6/` deste lab. **Isso nao altera este bloqueio.**

O material agora fisicamente presente em `exploratorio_c6/` e exploratorio
(R1-R2, regressao/LOOCV) e inclui retratacoes explicitas: `invH*u`,
`P1_sq`, `tw_quad` e `T1^2/p` foram identificados como espurios ao passar
de 56 para 82 primos; e o lab `langlands_geometric_bridge` (H-002)
registra que as "formulas exatas" de `W_3` por `3F2` e por newforms de
peso 3 obtidas la eram sobreajuste.

Consequencia operacional: os gates abaixo continuam valendo integralmente.
A proximidade fisica dos dados **aumenta** o risco de promocao acidental,
entao vale uma regra adicional:

- Nenhum valor, coeficiente ou "invariante" de `exploratorio_c6/` pode ser
  usado como evidencia positiva na raiz do lab sem revalidacao propria sob
  o protocolo R0-R4.
- Ao reusar qualquer serie de la, aplicar primeiro o controle de forma CM
  registrado em 2026-07-18: regredir contra `{1, p, p^2, u, u^2, alpha(p)}`
  (alpha = coeficiente da newform CM 16.3.c.a) antes de comparar com
  qualquer candidata nao-CM como 20.3.d.a.

## Motivo do bloqueio

A preparacao de `c_6/W_3` so deve avancar apos:

1. red team da normalizacao de `c_5`;
2. busca adicional de precedencia para `c_3(Gamma)/T_5`;
3. execucao do protocolo `red_team/anomalia_mod7_red_team.md`, se a anomalia mod 7 for usada como motivacao.

Atualizacao 2026-06-08: o red team mod 7 na metrica `T_5` foi executado e falhou. Portanto `T_5` nao deve ser usado como evidencia positiva para motivar `c_6/W_3`.

Atualizacao 2026-06-08: a infraestrutura de orbitas `3F2` passou em `k=2..8` contra a tabela de McCarthy-Springfield (`resultados/validacao_orbitas_3f2.txt`). Isso desbloqueia apenas compressao de termos ja mapeados para `X_k`; nao desbloqueia, por si so, a hipotese modular de `W_3(p)`.

## Entrada minima quando desbloquear

1. Formula estabilizada de `K_5`.
2. Expansao por caracteres de `c_3(Gamma)` derivada simbolicamente.
3. Lista de primos e resultados `T_5`.
4. Definicao do residuo esperado para `c_6`.
5. Definicao de quais termos sao polinomiais, Gaussianos, hipergeometricos e modulares.
6. Se houver uso de anomalia mod 7, uma metrica diferente de `T_5` deve ser definida e testada; a metrica `T_5` falhou.
7. Mapa explicito dos termos hipergeometricos internos para indices `X_k`, se a compressao por orbitas for usada.

## Hipotese futura

Se `K_6(P_p)` for reduzido por incidencia a 4-cliques em uma estrutura condicionada, entao o residuo nao polinomial deve envolver somas de genero 2 ou termos `3F2`/formas modulares, possivelmente comprimiveis por orbitas do tipo McCarthy-Springfield.

## Teste minimo futuro

1. Fixar uma estrutura comum por transitividade.
2. Contar `c_4` na estrutura condicionada por metodo direto para primos pequenos.
3. Expandir por caracteres.
4. Separar termos conhecidos.
5. Apenas depois comparar com `W_3(p)` ou formas modulares.

## Proibido nesta fase

- Declarar `W_3(p)` confirmado.
- Criar preprint.
- Atualizar README/compilados.
- Usar anomalia mod 7 como evidencia sem red team executado.

## fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt

\n\n--- PAGE 1 ---\narXiv:2006.14716v1  [math.NT]  25 Jun 2020
GENERALIZED P ALEY GRAPHS AND THEIR COMPLETE
SUBGRAPHS OF ORDERS THREE AND FOUR
MADELINE LOCUS DA WSEY, DERMOT McCARTHY
Abstract. Let k ≥ 2 be an integer. Let q be a prime power such that q ≡ 1 (mod k) if
q is even, or, q ≡ 1 (mod 2 k) if q is odd. The generalized Paley graph of order q, Gk(q),
is the graph with vertex set Fq where ab is an edge if and only if a − b is a k-th power
residue. We provide a formula, in terms of ﬁnite ﬁeld hyperge ometric functions, for the
number of complete subgraphs of order four contained in Gk(q), K4(Gk(q)), which holds
for all k. This generalizes the results of Evans, Pulham and Sheehan o n the original
(k=2) Paley graph. We also provide a formula, in terms of Jacobi sums, for the number
of complete subgraphs of order three contained in Gk(q), K3(Gk(q)). In both cases we
give explicit determinations of these formulae for small k. We show that zero values
of K4(Gk(q)) (resp. K3(Gk(q))) yield lower bounds for the multicolor diagonal Ramsey
numbers Rk(4) = R(4, 4, · · · , 4) (resp. Rk(3)). We state explicitly these lower bounds for
small k and compare to known bounds. We also examine the relationshi p between both
K4(Gk(q)) and K3(Gk(q)), when q is prime, and Fourier coeﬃcients of modular forms.
1. Introduction
It is well known that the two-color diagonal Ramsey number R(4, 4) equals 18. This was
ﬁrst proved by Greenwood and Gleason [12] in 1955. They exhib ited a self-complementary
graph of order 17 which does not contain a complete subgraph o f order four, thus showing
17 < R(4, 4), and then combined this with elementary upper bounds. The graph they
describe is one in the family of graphs which are now known as P aley graphs. Let Fq
denote the ﬁnite ﬁeld with q elements and let S be its subset of non-zero squares. For
q ≡ 1 (mod 4) a prime power, the Paley graph of order q, G(q), is the graph with vertex
set Fq where ab is an edge if and only if a − b ∈ S. The Paley graphs are connected, self
complementary and strongly regular with parameters ( q, q− 1
2 , q− 5
4 , q− 1
4 ). Please see [14] for
more information on their main properties and for a nice expo sition of their history since
Paley’s original paper [25] in 1933.
Let Km(G) denote the number of complete subgraphs of order m contained in a graph G.
While the work of Greenwood and Gleason tells us that K4(G(17)) = 0 and K4(G(q))> 0
for q >17; Evans, Pulham and Sheehan [5] provide a simple closed for mula for K4(G(p))
for all primes p ≡ 1 (mod 4). Write p =x2 +y2 for integers x and y, with y even. Then
K4(G(p)) = p(p − 1)((p − 9)2 − 4y2)
29 ·3 . (1.1)
2020 Mathematics Subject Classiﬁcation. Primary: 05C30, 11T24; Secondary: 05C55, 11F11.
The second author was supported by a grant from the Simons Fou ndation (#353329, Dermot
McCarthy).
1\n\n--- PAGE 2 ---\n2 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
In 2009, Lim and Praeger [16] introduced generalized Paley graphs . Let k ≥ 2 be an
integer. Let q be a prime power such that q ≡ 1 (mod k) if q is even, or, q ≡ 1 (mod 2k)
ifq is odd. Let Sk be the subgroup of the multiplicative group F∗
q of order q− 1
k containing
the k-th power residues, i.e., if ω is a primitive element of Fq, then Sk = ⟨ω k⟩. Then the
generalized Paley graph of order q, Gk(q), is the graph with vertex set Fq where ab is an
edge if and only if a − b ∈ Sk. We note, due to the conditions imposed on q, that − 1 ∈ Sk
soGk(q) is a well-deﬁned undirected graph. Gk(q) is connected if and only if Sk generates
Fq under addition. When k = 2 we recover the original Paley graph.
The main purpose of this paper is to provide a general formula for K4(Gk(q)), thus
extending the results of Evans, Pulham and Sheehan to genera lized Paley graphs and
to prime powers. In the same way that a zero value for K4(G(q)) means q is a strict
lower bound for the two-color diagonal Ramsey number R(4, 4), we show that zero values
for K4(Gk(q)) yield lower bounds for the multicolor diagonal Ramsey num bers Rk(4) =
R(4, 4, · · ·, 4). We also provide a general formula K3(Gk(q)) and give lower bounds for
the multicolor diagonal Ramsey numbers Rk(3) = R(3, 3, · · ·, 3). In both cases, we state
explicitly these lower bounds for small k and compare to other known bounds.
2. Statement of Results
We present our results in two parts, the ﬁrst relating to comp lete subgraphs of order
four and then those relating to complete subgraphs of order t hree.
2.1. Complete Subgraphs of Order F our. Many of our results in this section will be
stated in terms of Greene’s ﬁnite ﬁeld hypergeometric funct ion [10, 11]. Let ˆF∗
q denote
the group of multiplicative characters of F∗
q. We extend the domain of χ ∈ ˆF∗
q to Fq, by
deﬁningχ (0) := 0 (including the trivial character ε) and denote
χ as the inverse of χ . We
letϕ ∈ ˆF∗
q be the character of order two. For characters A andB of F∗
q we deﬁne the usual
Jacobi sum J(A,B ) := ∑
a∈ FqA(a)B(1 − a) and deﬁne the symbol
(A
B
)
:= B(− 1)
q J(A, B).
For characters A0,A 1,...,A n and B1,...,B n of F∗
q and λ ∈ Fq, deﬁne the ﬁnite ﬁeld
hypergeometric function
n+1Fn
(
A0, A 1, ..., A n
B1, ..., B n
⏐
⏐
⏐λ
)
q
:= q
q − 1
∑
χ
(A0χ
χ
)( A1χ
B1χ
)
· · ·
(Anχ
Bnχ
)
χ (λ),
where the sum is over all multiplicative characters χ of F∗
q. Let k ≥ 2 be an integer,
let q ≡ 1 (mod k) be a prime power and let χ k ∈ ˆF∗
q be a character of order k. For
⃗t = (t1,t 2,t 3,t 4,t 5) ∈ (Zk)5 we deﬁne
3F2
(⃗t
⏐
⏐λ
)
q,k := 3F2
( χ t1
k, χ t2
k, χ t3
k
χ t4
k, χ t5
k
⏐
⏐
⏐λ
)
q
.
In our ﬁrst result, we show that K4(Gk(q)) can be written quite simply in terms of 3F2
ﬁnite ﬁeld hypergeometric functions.\n\n--- PAGE 3 ---\nGENERALIZED PALEY GRAPHS 3
Theorem 2.1. Letk ≥ 2 be an integer. Let q be a prime power such that q ≡ 1 (mod k)
if q is even, or, q ≡ 1 (mod 2k) if q is odd. Then
K4(Gk(q)) = q3(q − 1)
24 ·k6
∑
⃗t∈ (Zk)5
3F2
(⃗t
⏐
⏐ 1
)
q,k .
Many of the summands in Theorem 2.1 can be simpliﬁed using kno wn reduction formulae
for ﬁnite ﬁeld hypergeometric functions. Splitting oﬀ thes e terms yields our second result.
Theorem 2.2. Letk ≥ 2 be an integer. Let q be a prime power such that q ≡ 1 (mod k)
if q is even, or, q ≡ 1 (mod 2k) if q is odd. Then
K4(Gk(q)) = q(q − 1)
24 ·k6
[
10 Rk(q)2 + 5
(
q − 2k2 + 1
)
Rk(q) − 15 Sk(q) +q2
− 5
(
2k2 − 3k + 2
)
q + 15k3 − 10k2 + 1 +q2 ∑
⃗t∈ Xk
3F2
(⃗t
⏐
⏐ 1
)
q,k
]
,
whereXk := {(t1,t 2,t 3,t 4,t 5) ∈ (Zk)5 |t1,t 2,t 3 ̸= 0,t 4,t 5 ; t1 +t2 +t3 ̸=t4 +t5},
Rk(q) :=
k− 1∑
s,t =1
s+t̸≡ 0 (k)
J
(
χ s
k,χ t
k
)
and Sk(q) :=
k− 1∑
s,t,v =1
s+t,v +t,v − s̸≡ 0 (k)
J
(
χ s
k,χ t
k
)
J (
χ ks,χ v
k).
This looks quite messy, which is the price we pay for a formula which holds for all k, but for
a given k it tidies up somewhat. Many of the summands that still remain in Theorem 2.2
are equal and we can establish an equivalence relation on the setXk to reduce the number
of hypergeometric terms to equivalence class representati ves. We discuss this process in
Section 6. In particular, for small k, the formula reduces to relatively few terms, as we
see in the following results.
Corollary 2.3 (k = 2). Let q = pr ≡ 1 (mod 4) for a prime p. Write q = x2 +y2 for
integersx and y, such that y is even, and p ∤x when p ≡ 1 (mod 4) . Then
K4(G(q)) = q(q − 1)((q − 9)2 − 4y2)
29 ·3 .
Note that y = 0 if (and only if ) p ≡ 3 (mod 4) .
An inductive algorithm for ﬁnding x andy, when p ≡ 1 (mod 4), is described in [19, Prop
3.2]. Corollary 2.3 extends the result of Evans, Pulham and S heehan, (1.1) above, to prime
powers. It is easy to see that K4(G(17)) = 0 and so we reconﬁrm the lower bound for
R(4, 4) of Greenwood and Gleason.
Corollary 2.4. 18 ≤ R(4, 4).
Corollary 2.5 (k = 3). Let q =pr for a prime p, such that q ≡ 1 (mod 3) if q is even,
or,q ≡ 1 (mod 6) ifq is odd. Let χ 3 ∈ ˆF∗
q be a character of order 3. When p ≡ 1 (mod 3) ,\n\n--- PAGE 4 ---\n4 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
write 4q =c2 + 3d2 for integers c andd, such that c ≡ 1 (mod 3) , d ≡ 0 (mod 3) and p ∤c.
When p ≡ 2 (mod 3) , let c = − 2(−p)
r
2 . Then
K4(G3(q)) = q(q − 1)
23 ·37 .
[
q2 + 5q(c− 11) + 10c2 − 85c+ 316+ 12q23F2
(
χ 3, χ 3, χ 3
ε, ε
⏐
⏐
⏐ 1
)
q
]
.
Corollary 2.6. 128 ≤ R(4, 4, 4).
It is known that 128 ≤ R(4, 4, 4) ≤ 230 [13, 28]. So again the (generalized) Paley graph
matches the best known lower bound. However, this is no longe r the case when k = 4.
Corollary 2.7 (k = 4). Let q = pr ≡ 1 (mod 8) for a prime p. Let ϕ,χ 4 ∈ ˆF∗
q be
characters of order 2 and 4 respectively. Write q =x2 +y2 for integers x and y, such that
x ≡ 1 (mod 4) , and p ∤x when p ≡ 1 (mod 4) . Write q =u2 + 2v2 for integers u and v,
such that u ≡ 3 (mod 4) , and p ∤u when p ≡ 1, 3 (mod 8) . Then
K4(G4(q)) = q(q − 1)
215 ·3 .
[
q2 − 2q(15x + 101) + 304x2 + (930 − 40u)x + 801 + 120u2
+ 12q23F2
(
χ 4, χ 4, χ 4
ε, ε
⏐
⏐
⏐ 1
)
q
+ 30q23F2
(
χ 4, ϕ, ϕ
ε, ε
⏐
⏐
⏐ 1
)
q
]
.
Corollary 2.8. 458 ≤ R(4, 4, 4, 4).
This falls short of the best known bound of 634 ≤ R(4, 4, 4, 4) [29]. We discuss the
relationship between the generalized Paley graphs and mult icolor Ramsey numbers in
Section 7. When q = p is prime, the values of the three hypergeometric functions i n
Corollaries 2.5 & 2.7 correspond to p-th Fourier coeﬃcients of certain non-CM modular
forms. We discuss these relationships in Section 8.
2.2. Complete Subgraphs of Order Three. We ﬁrst provide a simple formula for
K3(Gk(q)) in terms of Jacobi sums.
Theorem 2.9. Letk ≥ 2 be an integer. Let q be a prime power such that q ≡ 1 (mod k)
if q is even, or, q ≡ 1 (mod 2k) if q is odd. Then
K3(Gk(q)) = q(q − 1)
6k3 (Rk(q) +q − 3k + 1),
where Rk(q) is as deﬁned in Theorem 2.2.
For small k, Theorem 2.9 simpliﬁes to simple closed formulae.
Corollary 2.10 (k = 2). Letq =pr ≡ 1 (mod 4) for a prime p. Then
K3(G(q)) = q(q − 1)(q − 5)
24 ·3 .
Corollary 2.11 (k = 3). Letq =pr for a prime p, such that q ≡ 1 (mod 3) if q is even,
or, q ≡ 1 (mod 6) if q is odd. When p ≡ 1 (mod 3) , write 4q = c2 + 3d2 for integers\n\n--- PAGE 5 ---\nGENERALIZED PALEY GRAPHS 5
c and d, such that c ≡ 1 (mod 3) , d ≡ 0 (mod 3) and p ∤c. When p ≡ 2 (mod 3) , let
c = − 2(−p)
r
2 . Then
K3(G3(q)) = q(q − 1)(q +c − 8)
2 ·34 .
Corollary 2.12 (k = 4). Let q =pr ≡ 1 (mod 8) for a prime p. Write q = x2 +y2 for
integersx and y, such that x ≡ 1 (mod 4) , and p ∤x when p ≡ 1 (mod 4) . Then
K3(G4(q)) = q(q − 1)(q − 6x − 11)
27 ·3 .
It is easy to see from Corollaries 2.10-2.12 that K3(G(5)) = K3(G3(16)) = K3(G4(41)) = 0
which leads to the following corresponding lower bounds for multicolor Ramsey numbers.
Corollary 2.13. 6 ≤ R(3, 3), 17 ≤ R(3, 3, 3), and 42 ≤ R(3, 3, 3, 3).
It is known that R(3, 3) = 6 and R(3, 3, 3) = 17 [12]. However, the bound for R(3, 3, 3, 3)
implied by the Paley graph falls short of the best known bound of 51 ≤ R(3, 3, 3, 3) ≤ 62
[4, 7]. As mentioned in Section 2.1, we will discuss the relat ionship between the generalized
Paley graphs and multicolor Ramsey numbers in Section 7. Als o, when q is prime, c and
x in Corollaries 2.11 and 2.12 can be related to the Fourier coe ﬃcients of certain modular
forms. We discuss these relationships in Section 8.
3. Preliminaries
3.1. Jacobi Sums. We ﬁrst recall some well-known properties of Jacobi sums. Fo r further
details see [3], noting that we have adjusted results therei n to take into account ε(0) = 0.
Proposition 3.1. For non-trivial χ ∈ ˆF∗
q we have
(a) J(ε,ε ) = q − 2;
(b) J(ε,χ ) = − 1; and
(c) J(χ,
χ ) = −χ (− 1).
Proposition 3.2. Forχ,ψ ∈ ˆF∗
q, J(χ,ψ ) = χ (− 1)J(χ,
χψ ).
Proposition 3.3. For non-trivial χ,ψ ∈ ˆF∗
q with χψ non-trivial, J(χ,ψ )J(
χ, ψ ) = q.
Recall, if we let k ≥ 2 be an integer, q ≡ 1 (mod k) be a prime power and χ k ∈ ˆF∗
q be a
character of order k, then for b ∈ F∗
q, we have the orthogonal relation [3, p11]
1
k
k− 1∑
t=0
χ t
k(b) =
{
1 if b is a k-th power,
0 if b is not a k-th power. (3.1)
We now develop some preliminary results which will be used in later sections. As a
straightforward consequence of Propositions 3.1 and 3.3 we see that
k− 1∑
s,t =1
J(χ s
k,χ t
k)J(
χ ks, χ kt) = (k − 1) [(k − 2)q + 1]. (3.2)\n\n--- PAGE 6 ---\n6 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
We deﬁne the quantities
J0(q,k ) :=
k− 1∑
s,t =0
J(χ s
k,χ t
k) and JJ0(q,k ) :=
k− 1∑
s,t,v =0
J(χ s
k,χ t
k)J(
χ ks,χ v
k)
which appear often in our reckonings. Using Propositions 3. 1 & 3.2 and (3.2) it is a
straightforward exercise to show that
J0(q,k ) = Rk(q) +q − 3k + 1 (3.3)
and
JJ0(q,k ) = Sk(q) − 4 Rk(q) +q2 +k(k − 5)q +k2 + 6k − 3, (3.4)
where Rk(q) and Sk(q) are as deﬁned in Theorem 2.2.
Lemma 3.4. Let q = pr for a prime p, such that q ≡ 1 (mod 3) if q is even, or, q ≡ 1
(mod 6) if q is odd. Let χ 3 ∈ ˆF∗
q be a character of order 3. When p ≡ 1 (mod 3) , write
4q = c2 + 3d2 for integers c and d, such that c ≡ 1 (mod 3) , d ≡ 0 (mod 3) and p ∤c.
When p ≡ 2 (mod 3) , let c = − 2(−p)
r
2 . Then
J(χ 3,χ 3) +J(χ 3, χ 3) = c.
Proof. When p ≡ 1 (mod 3), [26, Prop 1] tells us that
J(χ 3,χ 3) +J(χ 3, χ 3) =
(c
2 + d
2
√
− 3
)
+
(c
2 − d
2
√
− 3
)
=c.
Now consider the case when p ≡ 2 (mod 3). Note r is even in this case. Let ω = − 1+√ − 3
2 .
From [3, Ch 2] we have
(1) J(χ 3,χ 3) ∈ Z[ω ];
(2) J(χ 3,χ 3)J(χ 3, χ 3) = q; and
(3) J(χ 3,χ 3) ≡ − 1 (mod (1 − ω )2).
Noting (1) and the fact that p is inert in Z[ω ], as p ≡ 2 (mod 3), by (2) we must have
(J(χ 3,χ 3)) = (J(χ 3, χ 3)) = (p
r
2 ) as ideals. Now ( p
r
2 ) = ( − (−p)
r
2 ) and
− (−p)
r
2 ≡ − 1 (mod 3)
≡ − 1 (mod (1 − ω )2)
as 3 = (1 − ω )2(1 + ω ). Then by [26, Lem 5], J(χ 3,χ 3) = J(χ 3, χ 3) = − (−p)
r
2 and so
J(χ 3,χ 3) +J(χ 3, χ 3) = − 2(−p)
r
2 =c. □
Lemma 3.5 ([27]). Letq =pr ≡ 1 (mod 4) for a prime p. Write q =x2 +y2 for integers
x and y, such that x ≡ 1 (mod 4) , and p ∤x when p ≡ 1 (mod 4) . Then
(1) J(χ 4,χ 4) +J(χ 4, χ 4) = − 2x; and
(2) J(χ 4,χ 4)2 +J(χ 4, χ 4)2 = 2x2 − 2y2 = 4x2 − 2q = 2q − 4y2.
Proof. Let q =x2 +y2 for integers x and y, such that x ≡ 1 (mod 4) and y is even, and
p ∤x when p ≡ 1 (mod 4). Then [27, Props 1 & 2] tells us that, when p ≡ 1 (mod 4), x
is uniquely determined, and y up to sign; when p ≡ 3 (mod 4) that x = ( −p)
r
2,y = 0 is
the only solution; and J(χ 4,χ 4) = −x ± iy. The results follow as J(χ 4, χ 4) is the complex
conjugate of J(χ 4,χ 4). □\n\n--- PAGE 7 ---\nGENERALIZED PALEY GRAPHS 7
Lemma 3.6. Let q = pr ≡ 1 (mod 8) for a prime p. Write q = x2 +y2 for integers x
and y, such that x ≡ 1 (mod 4) , and p ∤x when p ≡ 1 (mod 4) . Write q = u2 + 2v2 for
integersu and v, such that u ≡ 3 (mod 4) , and p ∤u when p ≡ 1, 3 (mod 8) . Then
(1) J(χ 8,χ 8) = J(χ 3
8,χ 3
8) = χ 8(− 4)J(χ 8,χ 3
8);
(2) Re(J(χ 8,χ 8)) = χ 8(4)u;
(3) J(χ 8,χ 2
8) = χ 8(− 4)J(χ 4,χ 4); and
(4) Re(J(χ 8,χ 2
8)) = −χ 8(− 4)x.
Proof. (1) This follows from [3, Thm 2.1.6]. (2) The opening argumen ts of the proof of [3,
Thm 3.3.1] also apply over Fq, so J(χ 8,χ 8) = χ 8(4)(u +v√
− 2) for integers u and v, such
thatq =u2 + 2v2 and u ≡ 3 (mod 4), and χ 8(4) = ± 1. Similar arguments to those in the
proof of [27, Props 1 & 2] can then be applied to tell us that whe np is inert in Z[√ − 2], i.e.
when p ≡ 5, 7 (mod 8), u = ±p
r
2,v = 0 is the only solution; and when p splits in Z[√ − 2],
i.e. when p ≡ 1, 3 (mod 8), p ∤u and this uniquely determines u, and v up to sign. (3)
This is proved in [3, Thm 3.3.3]. (4) This follows from (3) and Lemma 3.5. □
3.2. Properties of Finite Field Hypergeometric F unctions. As we have seen in
Section 2, our most general results are expressed in terms of the ﬁnite ﬁeld hypergeometric
functions of Greene [10, 11]. These functions have very nice expressions as character sums
[11, Def 3.5 (after change of variable), Cor 3.14]. For chara cters A,B,C,D,E of F∗
q,
q 2F1
(
A, B
C
⏐
⏐
⏐λ
)
q
=
∑
b∈ Fq
A
C(b)BC (1 − b)A(b − λ) (3.5)
and
q2 3F2
(
A, B, C
D, E
⏐
⏐
⏐λ
)
q
=
∑
a,b ∈ Fq
A
E(a)CE (1 − a)B(b)BD(b − 1)A(a − λb) (3.6)
Much of our work in this paper relies on being able to simplify expressions involving these
functions. We will use the following reduction formulae [11 , Thms 3.15 & 4.35] in our
proof of Theorem 2.2. For characters A,B,C,D,E of F∗
q,
3F2
(
ε, B, C
D, E
⏐
⏐
⏐ 1
)
q
= − 1
q 2F1
(
BD, C D
ED
⏐
⏐
⏐ 1
)
q
+
(B
D
)( C
E
)
; (3.7)
3F2
(
A, ε, C
D E
⏐
⏐
⏐ 1
)
q
=A(− 1)
(D
A
)
2F1
(
A
D, C D
ED
⏐
⏐
⏐ 1
)
q
− D(− 1)
q
(C
E
)
; (3.8)
3F2
(
A, B, C
A, E
⏐
⏐
⏐ 1
)
q
=
(B
A
)
2F1
(
B, C
E
⏐
⏐
⏐ 1
)
q
−
A(− 1)
q
(CA
EA
)
; (3.9)
3F2
(
A, B, C
B, E
⏐
⏐
⏐ 1
)
q
= − 1
q 2F1
(
A, C
E
⏐
⏐
⏐ 1
)
q
+
(A
B
B
)( CB
EB
)
; (3.10)
3F2
(
A, B, C
D, B
⏐
⏐
⏐ 1
)
q
=
(C
D
BD
)
2F1
(
A, C
D
⏐
⏐
⏐ 1
)
q
− BD(− 1)
q
(AB
B
)
; and (3.11)\n\n--- PAGE 8 ---\n8 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
3F2
( A, B, C
D, ABC D
⏐
⏐
⏐ 1
)
q
=BC (− 1)
( C
D
A
)( B
DC
)
− BD(− 1)
q
(DB
A
)
. (3.12)
It is easy to see from their deﬁnition that the value of ﬁnite ﬁ eld hypergeometric functions
is invariant under permuting columns of parameters, i.e,
3F2
(
A, B, C
D, E
⏐
⏐
⏐ 1
)
q
= 3F2
(
A, C, B
E, D
⏐
⏐
⏐ 1
)
q
, (3.13)
so the reduction formulae (3.8)-(3.11) can each be applied t o two diﬀerent parameter
structures. The 2F1(·|1)’s appearing in (3.7)-(3.11) can also be reduced using [11 , Theorem
4.9]
2F1
(
A, B
C
⏐
⏐
⏐ 1
)
q
=A(− 1)
(B
AC
)
. (3.14)
Another important feature of ﬁnite ﬁeld hypergeometric fun ctions is transformation
formulae relating the values of functions with diﬀerent para meters (analogous to those for
classical hypergeometric series). Of interest to us are the following 3F2(·|1) transformations
which can be found in [11] but are stated more succinctly in [1 0, Thms 5.14, 5.18 & 5.20].
3F2
(
A, B, C
D, E
⏐
⏐
⏐ 1
)
q
= 3F2
(
B
D, A D, C D
D, E D
⏐
⏐
⏐ 1
)
q
; (3.15)
3F2
(
A, B, C
D, E
⏐
⏐
⏐ 1
)
q
=ABCDE (− 1) 3F2
(
A, A
D, A E
AB, A C
⏐
⏐
⏐ 1
)
q
; (3.16)
3F2
(
A, B, C
D, E
⏐
⏐
⏐ 1
)
q
=ABCDE (− 1) 3F2
(
B
D, B, B E
BA, B C
⏐
⏐
⏐ 1
)
q
; (3.17)
3F2
(
A, B, C
D, E
⏐
⏐
⏐ 1
)
q
=AE(− 1) 3F2
(
A, B,
CE
ABD, E
⏐
⏐
⏐ 1
)
q
; (3.18)
3F2
(
A, B, C
D, E
⏐
⏐
⏐ 1
)
q
=AD(− 1) 3F2
(
A, D
B, C
D, AC E
⏐
⏐
⏐ 1
)
q
; (3.19)
3F2
(
A, B, C
D, E
⏐
⏐
⏐ 1
)
q
=B(− 1) 3F2
(
AD, B, C
D, BC E
⏐
⏐
⏐ 1
)
q
; and (3.20)
3F2
(
A, B, C
D, E
⏐
⏐
⏐ 1
)
q
=AB(− 1) 3F2
(
AD, BD, C
D, ABDE
⏐
⏐
⏐ 1
)
q
. (3.21)
4. A pair of subgraphs of Gk(q) and Proofs of Theorems 2.1 and 2.9
In this section we deﬁne two subgraphs of the generalized Pal ey graph Gk(q) and relate
the number of complete subgraphs of a given order for each gra ph, which we use to prove
Theorems 2.1 and 2.9. For a graph G we denote its vertex set by V (G) and its edge
set by E(G), so the order of G is #V (G) and the size of G is #E(G). For a given
vertex a of G we denote the degree of a in G by deg G(a). It is easy to see from its\n\n--- PAGE 9 ---\nGENERALIZED PALEY GRAPHS 9
deﬁnition that # V (Gk(q)) = q, deg Gk(q)(a) = q− 1
k for all vertices a, and, consequently,
#E(Gk(q)) = q(q− 1)
2k .
Let Hk(q) be the induced subgraph of Gk(q) whose vertex set is Sk, the set of k-th
power residues of Fq. Therefore, # V (Hk(q)) = |Sk|= q− 1
k . Now
ab ∈ E(Hk(q)) ⇐ ⇒ χ k(a) = χ k(b) = χ k(a − b) = 1.
So, for a ∈ V (Hk(q)), using (3.1), we get that
degHk(q)(a) = 1
k2
∑
b∈ F∗
q\{ a}
k− 1∑
s=0
χ s
k(b)
k− 1∑
t=0
χ t
k(a − b)
= 1
k2
k− 1∑
s,t =0
χ s+t
k (a)J(χ s
k,χ t
k)
= 1
k2 J0(q,k )
= 1
k2 (Rk(q) +q − 3k + 1) (by (3.3)) .
This is independent of a so
#E(Hk(q)) = 1
2 ·#V (Hk(q)) ·degHk(q)(a)
= q − 1
2k3 J0(q,k )
= q − 1
2k3 (Rk(q) +q − 3k + 1).
LetH 1
k (q) be the induced subgraph of Hk(q) whose vertex set is the set of neighbors of
1 in Hk(q). Therefore
#V (H 1
k (q)) = deg Hk(q)(1) = 1
k2 J0(q,k ) = 1
k2 (Rk(q) +q − 3k + 1),
and
ab ∈ E(H 1
k (q)) ⇐ ⇒ χ k(a) = χ k(b) = χ k(1 − a) = χ k(1 − b) = χ k(a − b) = 1.
Again using (3.1), and noting that χ k(− 1) = 1, we get that for a ∈ V (H 1
k (q)),
degH 1
k (q)(a) = 1
k3
∑
b∈ F∗
q \{ 1,a }
k− 1∑
t1=0
χ t1
k (b)
k− 1∑
t2=0
χ t2
k (1 − b)
k− 1∑
t3=0
χ t3
k (a − b)
= 1k3
k− 1∑
t1,t 2,t 3=0
∑
b∈ F∗
q \{ 1,a }
χ t1− t3
k (b)χ t3− t2
k (1 − b)χ − t1
k (a − b)
= 1k3
k− 1∑
t1,t 2,t 3=0
q 2F1
(
χ t1
k, χ t2
k
χ t3
k
⏐
⏐
⏐a
)
q
, (using (3.5)),\n\n--- PAGE 10 ---\n10 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
where we have used a change of variables to get the second line . Finally, we get that
#E(H 1
k (q)) = 1
2
∑
a∈ V (H 1
k (q))
degH 1
k (q)(a)
= 1
2k3
∑
a∈ Fq
χ k(a)=χ k(1− a)=1
k− 1∑
t1,t 2,t 3=0
∑
b∈ F∗
q \{ 1,a }
χ t1
k (b)χ t2
k (1 − b)χ t3
k (a − b)
= 12k5
k− 1∑
t1,t 2,t 3,t 4,t 5=0
∑
a,b ∈ F∗
q \{ 1}
a̸=b
χ t1
k (b)χ t2
k (1 − b)χ t3
k (a − b)χ t4
k (a)χ t5
k (1 − a)
= 1
2k5
k− 1∑
t1,t 2,t 3,t 4,t 5=0
∑
a,b ∈ Fq
χ t1− t5
k (a)χ t5− t3
k (1 − a)χ t2
k (b)χ t4− t2
k (1 − b)χ − t1
k (a − b)
= 1
2k5
k− 1∑
t1,t 2,t 3,t 4,t 5=0
q23F2
( χ t1
k, χ t2
k, χ t3
k
χ t4
k, χ t5
k
⏐
⏐
⏐ 1
)
q
, (using (3.6)).
So we have proved the following proposition.
Proposition 4.1. Let k ≥ 2 be an integer. Let q be a prime power such that q ≡ 1
(mod k) if q is even, or, q ≡ 1 (mod 2k) if q is odd. Let Hk(q) be the induced subgraph of
the generalized Paley graph Gk(q) whose vertex set is the set of k-th power residues of Fq.
Let H 1
k (q) be the induced subgraph of Hk(q) whose vertex set is the set of neighbors of 1
in Hk(q). Then
(a) #V (Hk(q)) = q− 1
k ;
(b) Fora ∈ V (Hk(q)), degHk(q)(a) = 1
k2 J0(q,k ) = 1
k2 (Rk(q) +q − 3k + 1);
(c) #E(Hk(q)) = q− 1
2k3 J0(q,k ) = q− 1
2k3 (Rk(q) +q − 3k + 1);
(d) #V (H 1
k (q)) = 1
k2 J0(q,k ) = 1
k2 (Rk(q) +q − 3k + 1);
(e) Fora ∈ V (H 1
k (q)), degH 1
k(q)(a) = 1
k3
k− 1∑
t1,t 2,t 3=0
q 2F1
(
χ t1
k, χ t2
k
χ t3
k
⏐
⏐
⏐a
)
q
; and
(f ) #E(H 1
k (q)) = 1
2k5
k− 1∑
t1,t 2,t 3,t 4,t 5=0
q23F2
( χ t1
k, χ t2
k, χ t3
k
χ t4
k, χ t5
k
⏐
⏐
⏐ 1
)
q
.
Next we relate the number of complete subgraphs of a certain o rder of Gk(q) to those
of Hk(q) and H 1
k (q).
Lemma 4.2. Letk,q,G k(q),H k(q) andH 1
k (q) be deﬁned as in Proposition 4.1. Then, for
n a positive integer,
(a) Kn+1(Gk(q)) = q
n+1 Kn(Hk(q)); and\n\n--- PAGE 11 ---\nGENERALIZED PALEY GRAPHS 11
(b) Kn+1(Hk(q)) = q− 1
k(n+1) Kn(H 1
k (q)).
So for n ≥ 2
(c) Kn+1(Gk(q)) = q(q − 1)
kn(n + 1) Kn− 1(H 1
k (q)).
Proof. Let a complete subgraph of order m be represented by the m-tuple of its vertices.
(a) Let SG,a be the set of complete subgraphs of Gk(q) of order n + 1 containing the vertex
a. Let SH be the set of complete subgraphs of Hk(q) of order n. Now
(0,a 1,a 2, · · ·,a n) ∈ S G, 0 ⇐ ⇒ χ k(ai) = χ k(ai − aj) = 1 for all 1 ≤ i<j ≤ n
⇐ ⇒ (a1,a 2, · · ·,a n) ∈ S H
So |SG, 0|= |SH|. For a ∈ V (Gk(q)), the map fa(λ) = λ +a is an automorphism of Gk(q),
so |SG,a |= |SG, 0|= |SH | for all a ∈ V (Gk(q)). Then
Kn+1(Gk(q)) = 1
n + 1
∑
a∈ V (Gk(q))
|SG,a |= q
n + 1 |SH|,
as required.
(b) Let SH,a be the set of complete subgraphs of Hk(q) of order n + 1 containing the vertex
a. Let SH 1 be the set of complete subgraphs of H 1
k (q) of order n. Now
(1,a 1,a 2, · · ·,a n) ∈ S H, 1 ⇐ ⇒ χ k(ai) = χ k(ai − 1) = χ k(ai − aj) = 1 for all 1 ≤ i<j ≤ n
⇐ ⇒ (a1,a 2, · · ·,a n) ∈ S H 1
So |SH, 1|= |SH 1|. For a ∈ V (Hk(q)), the map fa(λ) = aλ is an automorphism of Hk(q),
so |SH,a |= |SH, 1|= |SH 1| for all a ∈ V (Hk(q)). Then
Kn+1(Hk(q)) = 1
n + 1
∑
a∈ V (Hk(q))
|SH,a |= #V (Hk(q))
n + 1 |SH 1|,
as required.
(c) Follows immediately from combining (a) and (b). □
Takingn = 3 in Lemma 4.2 (c) yields Corollary 4.3.
Corollary 4.3. Letk ≥ 2 be an integer. Let q be a prime power such that q ≡ 1 (mod k)
if q is even, or, q ≡ 1 (mod 2k) if q is odd. Then
K4(Gk(q)) = q(q − 1)
12k #E(H 1
k (q)).
Combining Corollary 4.3 and Proposition 4.1 (f) proves Theo rem 2.1.
Takingn = 2 in Lemma 4.2 (a) yields Corollary 4.4.
Corollary 4.4. Letk ≥ 2 be an integer. Let q be a prime power such that q ≡ 1 (mod k)
if q is even, or, q ≡ 1 (mod 2k) if q is odd. Then
K3(Gk(q)) = q
3 #E(Hk(q)).
Combining Corollary 4.4 and Proposition 4.1 (c) proves Theo rem 2.9.\n\n--- PAGE 12 ---\n12 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
5. Proof of Theorem 2.2
We start with Theorem 2.1 and consider
q2 ∑
⃗t∈ (Zk)5
3F2
(⃗t
⏐
⏐ 1
)
q,k . (5.1)
Many of the summands in (5.1) can be simpliﬁed using the reduc tion formulae (3.7)-
(3.12) described in Section 3.2. There are ten distinct case s which we will deal with in
turn. Case 1 ( t1 = 0):
We start with the terms which have t1 = 0. These terms can be
reduced using (3.7) as follows.
q2
k− 1∑
t2,t 3,t 4,t 5=0
3F2
( ε, χ t2
k, χ t3
k
χ t4
k, χ t5
k
⏐
⏐
⏐ 1
)
q
=q2
k− 1∑
t2,t 3,t 4,t 5=0

 − 1
q 2F1
(
χ t2− t4
k , χ t3− t4
k
χ t5− t4
k
⏐
⏐
⏐ 1
)
q
+
(χ t2
k
χ t4
k
)( χ t3
k
χ t5
k
) 

=
k− 1∑
t2,t 3,t 4,t 5=0

 −q 2F1
(
χ t2− t4
k , χ t3− t4
k
χ t5− t4
k
⏐
⏐
⏐ 1
)
q
+J(χ t2
k,
χ kt4 )J(χ t3
k, χ kt5)


= −q
k− 1∑
t2,t 3,t 4,t 5=0
2F1
(
χ t2
k, χ t3
k
χ t5
k
⏐
⏐
⏐ 1
)
q
+ J0(q,k )2
= −qk
k− 1∑
t2,t 3,t 5=0
( χ t3
k
χ t5− t2
k
)
+ J0(q,k )2 (using (3.14))
= −k
k− 1∑
t2,t 3,t 5=0
J(χ t3
k,χ t2− t5
k ) + J0(q,k )2
= −k
k− 1∑
t2,t 3,t 5=0
J(χ t3
k,χ t2
k ) + J0(q,k )2
= J0(q,k )2 − k2 J0(q,k ),
where we have used the fact that χ k(− 1) = 1 in many of the steps.
Case 2 (t2 = 0):
Next we reduce the terms which have t2 = 0 using (3.8), excluding the
t1 = 0 terms which have already been accounted for.
q2
k− 1∑
t1,t 3,t 4,t 5=0
t1̸=0
3F2
( χ t1
k, ε, χ t3
k
χ t4
k, χ t5
k
⏐
⏐
⏐ 1
)
q\n\n--- PAGE 13 ---\nGENERALIZED PALEY GRAPHS 13
=q2
k− 1∑
t1,t 3,t 4,t 5=0
t1̸=0


(χ t4
k
χ t1
k
)
2F1
(
χ t1− t4
k , χ t3− t4
k
χ t5− t4
k
⏐
⏐
⏐ 1
)
q
− 1
q
(χ t3
k
χ t5
k
) 

=
k− 1∑
t1,t 3,t 4,t 5=0
t1̸=0
[
J(χ t4
k,
χ kt1 )J(χ t3− t4
k ,χ t1− t5
k ) − J(χ t3
k, χ kt5 )
]
(using (3.14))
=
k− 1∑
t1,t 4=0
t1̸=0
J(χ t4
k, χ kt1)
k− 1∑
t3,t 5=0
J(χ t3− t4
k ,χ t1− t5
k ) − k(k − 1) J0(q,k )
=
k− 1∑
t1,t 4=0
t1̸=0
J(χ t4
k, χ kt1)
k− 1∑
t3,t 5=0
J(χ t3
k,χ t5
k ) − k(k − 1) J0(q,k )
= J0(q,k )2 − J0(q,k )
k− 1∑
t=0
J(χ t
k,ε ) − k(k − 1) J0(q,k )
= J0(q,k )2 − ((k − 1)2 +q − 2) J0(q,k ) (using Prop 3.1) . (5.2)
Case 3 (t3 = 0):
Next we reduce the terms which have t3 = 0 using (3.8) and (3.13),
excluding the t1,t 2 = 0 terms which have already been accounted for.
q2
k− 1∑
t1,t 2,t 4,t 5=0
t1,t 2̸=0
3F2
( χ t1
k, χ t2
k, ε
χ t4
k, χ t5
k
⏐
⏐
⏐ 1
)
q
=q2
k− 1∑
t1,t 2,t 4,t 5=0
t1,t 2̸=0
3F2
( χ t1
k, ε, χ t2
k
χ t5
k, χ t4
k
⏐
⏐
⏐ 1
)
q
=q2
k− 1∑
t1,t 2,t 4,t 5=0
t1̸=0
3F2
( χ t1
k, ε, χ t2
k
χ t5
k, χ t4
k
⏐
⏐
⏐ 1
)
q
− q2
k− 1∑
t1,t 4,t 5=0
t1̸=0
3F2
( χ t1
k, ε, ε
χ t5
k, χ t4
k
⏐
⏐
⏐ 1
)
q
= J0(q,k )2 − ((k − 1)2 +q − 2) J0(q,k ) − q2
k− 1∑
t1,t 4,t 5=0
t1̸=0
3F2
( χ t1
k, ε, ε
χ t5
k, χ t4
k
⏐
⏐
⏐ 1
)
q
(5.3)
using the previous case (5.2). Now, using (3.8),
q2
k− 1∑
t1,t 4,t 5=0
t1̸=0
3F2
( χ t1
k, ε, ε
χ t5
k, χ t4
k
⏐
⏐
⏐ 1
)
q\n\n--- PAGE 14 ---\n14 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
=q2
k− 1∑
t1,t 4,t 5=0
t1̸=0
[ (χ t5
k
χ t1
k
)
2F1
(
χ t1− t5
k , χ kt5
χ t4− t5
k
⏐
⏐
⏐ 1
)
q
− 1
q
( ε
χ t4
k
) ]
=
k− 1∑
t1,t 4,t 5=0
t1̸=0
[
J(χ t5
k, χ kt1)J(χ k t5,χ t1− t4
k ) − J(ε, χ k t4)
]
(using (3.14))
=
k− 1∑
t1,t 4,t 5=0
t1̸=0
J(χ t5
k, χ kt1 )J(χ kt5,χ t4
k ) − k(k − 1)(q − k − 1) (using Prop 3.1)
= JJ0(q,k ) −
k− 1∑
t4,t 5=0
J(χ t5
k,ε )J(χ k t5,χ t4
k ) − k(k − 1)(q − k − 1)
= JJ0(q,k ) +
k− 1∑
t4,t 5=0
t5̸=0
J(χ kt5,χ t4
k ) − (q − 2)(q − k − 1) − k(k − 1)(q − k − 1)
= JJ0(q,k ) + J0(q,k ) − (q − k − 1)(q +k2 − k − 1). (5.4)
So, combining (5.3) and (5.4) we get
q2
k− 1∑
t1,t 2,t 4,t 5=0
t1,t 2̸=0
3F2
( χ t1
k, χ t2
k, ε
χ t4
k, χ t5
k
⏐
⏐
⏐ 1
)
q
= J0(q,k )2 − ((k − 1)2 +q − 1) J0(q,k ) − JJ0(q,k ) + (q − k − 1)(q +k2 − k − 1).
We proceed in this fashion until we have evaluated all terms i n (5.1) that can be reduced
using (3.7)-(3.12). Like the ﬁrst three cases, which we have described above, these evalu-
ations are straightforward and use only basic properties of hypergeometric functions and
Jacobi sums from Sections 3.1 and 3.2. However, the evaluati ons do become more tedious
as we proceed, as we have to exclude successively more cases w hich have already been ac-
counted for, so we omit the details for reasons of brevity. Th e remaining cases summarize
as follows.
Case 4 (t1 =t4):
q2
k− 1∑
t1,t 2,t 3,t 5=0
t1,t 2,t 3̸=0
3F2
( χ t1
k, χ t2
k, χ t3
k
χ t1
k, χ t5
k
⏐
⏐
⏐ 1
)
q
= J0(q,k )2 − (2q + (k − 1)2 − 4k) J0(q,k ) + (q − k − 1)(q − 3k + 1).\n\n--- PAGE 15 ---\nGENERALIZED PALEY GRAPHS 15
Case 5 (t1 =t5):
q2
k− 1∑
t1,t 2,t 3,t 4=0
t1,t 2,t 3̸=0
t1̸=t4
3F2
( χ t1
k, χ t2
k, χ t3
k
χ t4
k, χ t1
k
⏐
⏐
⏐ 1
)
q
= J0(q,k )2 − (2q +k2 − 6k + 4) J0(q,k ) − JJ0(q,k ) + 2q2 + (k2 − 8k + 2)q − k3 + 5k2 − 2.
Case 6 (t2 =t4):
q2
k− 1∑
t1,t 2,t 3,t 5=0
t1,t 2,t 3̸=0
t1̸=t2,t 5
3F2
( χ t1
k, χ t2
k, χ t3
k
χ t2
k, χ t5
k
⏐
⏐
⏐ 1
)
q
= J0(q,k )2− (q+k2− 6k+7) J0(q,k )− 2 JJ0(q,k )+2q2+(2k2− 10k+4)q− 2k3+8k2− 4k− 2.
Case 7 (t3 =t5):
q2
k− 1∑
t1,t 2,t 3,t 4=0
t1,t 2,t 3̸=0
t1̸=t3,t 4
t2̸=t4
3F2
( χ t1
k, χ t2
k, χ t3
k
χ t4
k, χ t3
k
⏐
⏐
⏐ 1
)
q
= J0(q,k )2− (2q+k2− 8k+10) J0(q,k )− 2 JJ0(q,k )+3q2+(2k2− 15k+8)q− 2k3+14k2− 15k+1.
Case 8 (t2 =t5):
q2
k− 1∑
t1,t 2,t 3,t 4=0
t1,t 2,t 3̸=0
t1̸=t2,t 4
t2̸=t3,t 4
3F2
( χ t1
k, χ t2
k, χ t3
k
χ t4
k, χ t2
k
⏐
⏐
⏐ 1
)
q
= J0(q,k )2− (2q+k2− 8k+12) J0(q,k )− 3 JJ0(q,k )+4q2+(3k2− 20k+10)q− 3k3+19k2− 20k+2.
Case 9 (t3 =t4):
q2
k− 1∑
t1,t 2,t 3,t 5=0
t1,t 2,t 3̸=0
t1,t 2̸=t3,t 5
t3̸=t5
3F2
( χ t1
k, χ t2
k, χ t3
k
χ t3
k, χ t5
k
⏐
⏐
⏐ 1
)
q
= J0(q,k )2− (2q+k2− 10k+18) J0(q,k )− 3 JJ0(q,k )+4q2+(3k2− 22k+16)q− 3k3+25k2− 40k+8.\n\n--- PAGE 16 ---\n16 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
Case 10 (t1 +t2 +t3 =t4 +t5):
q2
k− 1∑
t1,t 2,t 3,t 4=0
t1,t 2,t 3̸=0
t4̸=t1,t 2,t 3
t4̸=t1+t2,t 1+t3,t 2+t3
3F2
( χ t1
k, χ t2
k, χ t3
k
χ t4
k, χ t1+t2+t3− t4
k
⏐
⏐
⏐ 1
)
q
= J0(q,k )2− (2q+k2− 12k+24) J0(q,k )− 3 JJ0(q,k )+4q2+(3k2− 24k+22)q− 3k3+31k2− 60k+14.
The total of these ten reducible cases is
q2 ∑
⃗t∈ (Zk)5\ Xk
3F2
(⃗t
⏐
⏐ 1
)
q,k = 10 J0(q,k )2 − 5(3q + 2k2 − 12k + 15) J0(q,k ) − 15 JJ0(q,k )
+ 21q2 + 5(3k2 − 21k + 12)q − 15k3 + 105k2 − 135k + 21.
Applying (3.3) and (3.4) yields
q2 ∑
⃗t∈ (Zk)5\ Xk
3F2
(⃗t
⏐
⏐ 1
)
q,k = 10 Rk(q)2 + 5 Rk(q)
(
q − 2k2 + 1
)
− 15 Sk(q)
+q2 − 5
(
2k2 − 3k + 2
)
q + 15k3 − 10k2 + 1.
which completes the proof of Theorem 2.2.
6. Orbits of Xk and Proofs of Corollaries 2.3, 2.5, 2.7 and 2.10-2.12
Now that we have established Theorem 2.2 we want to evaluate K4(Gk(q)) for speciﬁc
k. A major part of this is evaluating the hypergeometric terms in
q2 ∑
⃗t∈ Xk
3F2
(⃗t
⏐
⏐ 1
)
q,k , (6.1)
whereXk := {(t1,t 2,t 3,t 4,t 5) ∈ (Zk)5 |t1,t 2,t 3 ̸= 0,t 4,t 5 ; t1 +t2 +t3 ̸=t4 +t5}. We ﬁrst
note that
|Xk|=
k− 1∑
t1,t 2,t 3=1
k− 1∑
t4,t 5=0
t4,t 5̸=t1,t 2,t 3
t4+t5̸=t1+t2+t3
1 = (k − 1)(k4 − 9k3 + 36k2 − 69k + 51). (6.2)
Evaluating the sum in (6.2) is quite a straightforward count ing exercise although it does
take some eﬀort to unwind all the conditions. Table 1 below giv es the values of |Xk| for
small k. As you can see, even for small k, there are too many terms in (6.1) to yield
a compact formula for K4(Gk(q)), if we have to evaluate them all individually. Luckily,
many of the hypergeometric function summands in (6.1) are eq ual via the transformation
formulae (3.15)-(3.21).\n\n--- PAGE 17 ---\nGENERALIZED PALEY GRAPHS 17
k |Xk|
2 1
3 12
4 93
5 424
6 1425
Table 1. Order of Xk
To each of the transformations (3.15)-(3.21) we can associa te a map on Xk. For example,
applying (3.15) we get that
3F2
( χ t1
k, χ t2
k, χ t3
k
χ t4
k, χ t5
k
⏐
⏐
⏐ 1
)
q
= 3F2
( χ t2− t4
k , χ t1− t4
k , χ t3− t4
k
χ − t4
k , χ t5− t4
k
⏐
⏐
⏐ 1
)
q
.
This induces a map T1 :Xk → Xk given by
T1(t1,t 2,t 3,t 4,t 5) = (t2 − t4,t 1 − t4,t 3 − t4, −t4,t 5 − t4),
where the addition in each component takes place in Z5. Similarly, to the transformations
(3.16)-(3.21) we can associate the maps
T2(t1,t 2,t 3,t 4,t 5) = (t1,t 1 − t4,t 1 − t5,t 1 − t2,t 1 − t3);
T3(t1,t 2,t 3,t 4,t 5) = (t2 − t4,t 2,t 2 − t5,t 2 − t1,t 2 − t3);
T4(t1,t 2,t 3,t 4,t 5) = (t1,t 2,t 5 − t3,t 1 +t2 − t4,t 5);
T5(t1,t 2,t 3,t 4,t 5) = (t1,t 4 − t2,t 3,t 4,t 1 +t3 − t5);
T6(t1,t 2,t 3,t 4,t 5) = (t4 − t1,t 2,t 3,t 4,t 2 +t3 − t5); and
T7(t1,t 2,t 3,t 4,t 5) = (t4 − t1,t 4 − t2,t 3,t 4,t 4 +t5 − t1 − t2)
respectively. We form the group generated by T1,T 2, · · ·,T 7, with operation composition
of functions, and call it Tk. We ﬁnd that
Tk = ⟨T1,T 2,T 3,T 4,T 5,T 6,T 7⟩
= {T0,T i,T j ◦Tℓ,T 4 ◦T1,T 6 ◦T2,T 5 ◦T3,T 1 ◦T4 ◦T1|1 ≤ i ≤ 7, 1 ≤ j ≤ 3, 4 ≤ ℓ ≤ 7},
where T0 is the identity map, is a group of order 24 isomorphic to the pe rmutation group
S4. Tk acts on Xk. Furthermore, the value of 3F2
(⃗t
⏐
⏐ 1
)
q,k is constant for all ⃗t in each
orbit. Therefore, we can reduce the evaluation of (6.1) to or bit representatives.
We can calculate explicitly the number of orbits for a given k, Nk. For T ∈ Tk, let
XT := {⃗t ∈ Xk |T (⃗t ) = ⃗t }. Then, by Burnside’s theorem, the number of orbits is given
by
Nk = 1
24
∑
T ∈ Tk
|XT |.
We can evaluate each |XT | directly. For example,
T1(t1,t 2,t 3,t 4,t 5) = (t1,t 2,t 3,t 4,t 5) ⇐ ⇒ t1 =t2,t 4 = 0,\n\n--- PAGE 18 ---\n18 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
so
XT1 = {⃗t ∈ Xk |t1 =t2,t 4 = 0}.
Then
|XT1 |=
k− 1∑
t1,t 3=1
k− 1∑
t5=0
t5̸=t1,t 3, 2t1+t3
1
=
k− 1∑
t1,t 3=1
k− 1∑
t5=0
t5̸=2t1+t3
1 −
k− 1∑
t1,t 3=1
t1̸=− t3
1 −
k− 1∑
t1,t 3=1
t3̸=t1
2t1̸=0
1
= (k − 1)3 − (k − 1)(k − 2) − (k − 2)
{
(k − 1) if k odd,
(k − 2) if k even,
=
{
k3 − 5k2 + 9k − 5 if k odd,
k3 − 5k2 + 10k − 7 if k even.
The other cases are similar. In summary
|XT1|= |XT7 |= |XT1◦T7|=
{
k3 − 5k2 + 9k − 5 if k odd,
k3 − 5k2 + 10k − 7 if k even,
|XT2|= |XT3|= |XT4|= |XT5|= |XT6 |= |XT1◦T4◦T1|
=
{
(k − 1)(k − 3)2 if k odd,
(k − 1)(k − 3)2 + 6(k − 2) if k even,
|XT1◦T4|= |XT1◦T5|= |XT1◦T6|= |XT2◦T7|= |XT3◦T7|= |XT4◦T1|
=





0 if k odd,
(k − 1) if k ≡ 2 (mod 4),
(k − 3) if k ≡ 0 (mod 4),
|XT2◦T4|= |XT2◦T5|= |XT2◦T6|= |XT3◦T4|= |XT3◦T5|= |XT3◦T6|= |XT6◦T2|= |XT5◦T3|
=
{
k − 1 if 3 ∤k,
3(k − 3) if 3 |k,\n\n--- PAGE 19 ---\nGENERALIZED PALEY GRAPHS 19
and, of course, |XT0| = |Xk| = (k − 1)(k4 − 9k3 + 36k2 − 69k + 51). So, the number of
orbits, by Burnside’s theorem, is
Nk = 1
24










k5 − 10k4 + 54k3 − 162k2 + 245k − 128 +



















0 if k ≡ 1, 5, 7, 11 (mod 12),
16k − 64 if k ≡ 3, 9 (mod 12),
45k − 84 if k ≡ 2, 10 (mod 12),
45k − 96 if k ≡ 4, 8 (mod 12),
61k − 148 if k ≡ 6 (mod 12),
61k − 160 if k ≡ 0 (mod 12).










.
Table 2 below gives the number of orbits for small k. So, for small k, the number of
k |Xk| Nk
2 1 1
3 12 1
4 93 11
5 424 28
6 1425 92
Table 2. Number of Orbits
hypergeometric terms that need evaluating has been reduced to more manageable levels.
We also note that, and we will see some evidence of this later i n the proof of Corollary
2.7, there are other transformations which can be applied on an ad-hoc basis to reduce
these numbers even further. We now prove Corollaries 2.3, 2. 5 and 2.7.
Proof of Corollary 2.3. We apply Theorem 2.2 with k = 2. Now R2(q) = S2(q) = 0
as there are no indices that satisfy the conditions of the sum in each case. Also, ⃗t =
(1, 1, 1, 0, 0) is the only element of X2. Therefore
K4(G2(q)) = q(q − 1)
29 ·3
[
q2 − 20q + 81 +q23F2
(
ϕ, ϕ, ϕ
ε, ε
⏐
⏐
⏐ 1
)
q
]
. (6.3)
Combining [11, Thm 4.37] and Proposition 3.2 we get that
q23F2
(
ϕ, ϕ, ϕ
ε, ε
⏐
⏐
⏐ 1
)
q
=q2
[( χ 4
ϕ
)( χ 4
χ 4
)
+
(χ 4
ϕ
)( χ 4
χ 4
)]
=J(χ 4,χ 4)2 +J(χ 4, χ 4)2,
where χ 4 is a character of order four of F∗
q. So, by Lemma 3.5(2),
q23F2
(
ϕ, ϕ, ϕ
ε, ε
⏐
⏐
⏐ 1
)
q
= 2x2 − 2y2 = 4x2 − 2q = 2q − 4y2, (6.4)
which is generalization of [24, Thm 4] to prime powers. Subst ituting (6.4) into (6.3) yields
the result. □\n\n--- PAGE 20 ---\n20 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
Proof of Corollary 2.5. We apply Theorem 2.2 with k = 3. Note S3(q) = 0 as there are no
indices that satisfy the conditions of the sum. Also, X3 contains only one orbit of order
12 with representative ⃗t = (1, 1, 2, 0, 0). Therefore
K4(G3(q)) = q(q − 1)
23 ·37
[
10 R3(q)2 + 5 (q − 17) R3(q) +q2
− 55q + 316 + 12q2 3F2
(
χ 3, χ 3, χ 3
ε, ε
⏐
⏐
⏐ 1
)
q
]
. (6.5)
Now R3(q) = J(χ 3,χ 3) +J(
χ 3, χ 3) = c by Lemma 3.4. Substituting into (6.5) yields the
result. □
Proof of Corollary 2.7. Using Proposition 3.2 and Lemma 3.5(1) we get that
R4(q) = 3(J(χ 4,χ 4) +J(χ 4, χ 4)) = − 6x. (6.6)
Using Propositions 3.2 & 3.3 and Lemma 3.5(2) we have
S4(q) = 4q +J(χ 4,χ 4)2 +J(χ 4, χ 4)2 = 4x2 + 2q. (6.7)
X4 contains eleven orbits with representatives (1 , 1, 1, 0, 0)6, (3, 3, 3, 0, 0)6, (1, 3, 3, 2, 0)4,
(3, 1, 1, 2, 0)4, (2, 1, 3, 0, 0)12, (1, 3, 2, 0, 0)6, (2, 3, 1, 0, 0)12, (1, 2, 2, 0, 0)24, (2, 2, 1, 0, 0)6, (1, 1, 3, 0, 0)12,
and (2, 2, 2, 0, 0)1, where the superscripts represent the order of the orbit. So me of the
corresponding hypergeometric functions are equal and some can be reduced. In particular,
by deﬁnition,
3F2
(
ϕ, χ 4, χ 4
ε, ε
⏐
⏐
⏐ 1
)
q
= 3F2
(
χ 4,
χ 4, ϕ
ε, ε
⏐
⏐
⏐ 1
)
q
= 3F2
(
ϕ,
χ 4, χ 4
ε, ε
⏐
⏐
⏐ 1
)
q
, (6.8)
and
3F2
(
χ 4, ϕ, ϕ,
ε, ε
⏐
⏐
⏐ 1
)
q
= 3F2
(
ϕ, ϕ, χ 4
ε, ε
⏐
⏐
⏐ 1
)
q
. (6.9)
By [11, Thm 4.37], Proposition 3.2 and Lemma 3.6
q23F2
(
χ 4, χ 4, χ 4
ε, ε
⏐
⏐
⏐ 1
)
q
+q23F2
(
χ 4, χ 4, χ 4
ε, ε
⏐
⏐
⏐ 1
)
q
=q2
[( χ 8
χ 2
8
)( χ 8
χ 3
8
)
+
(χ 5
8
χ 2
8
)( χ 5
8
χ 7
8
)
+
(χ 7
8
χ 6
8
)( χ 7
8
χ 5
8
)
+
(χ 3
8
χ 6
8
)( χ 3
8
χ 8
)]
=χ 8(− 1)
[
J(χ 8,χ 8)J(χ 8,χ 2
8) +J(χ 5
8,χ 5
8)J(χ 8,χ 2
8)
+J(χ 7
8,χ 7
8)J(χ 7
8,χ 6
8) +J(χ 3
8,χ 3
8)J(χ 7
8,χ 6
8)
]
= 2χ 8(− 1)Re
[
J(χ 8,χ 8)J(χ 8,χ 2
8) +J(χ 3
8,χ 3
8)J(χ 7
8,χ 6
8)
]
= 4χ 8(− 1)Re(J(χ 8,χ 8))Re(J(χ 8,χ 2
8))
= − 4ux. (6.10)
Similarly
q23F2
(
χ 4,
χ 4, χ 4
ϕ, ε
⏐
⏐
⏐ 1
)
q
+q23F2
(
χ 4, χ 4, χ 4
ϕ, ε
⏐
⏐
⏐ 1
)
q
= − 4ux. (6.11)\n\n--- PAGE 21 ---\nGENERALIZED PALEY GRAPHS 21
By [11, Thm 4.38(ii)], Proposition 3.2 and Lemma 3.6
q23F2
(
ϕ, χ 4, χ 4
ε, ε
⏐
⏐
⏐ 1
)
q
=q2
[( χ 8
χ 4
8
)( χ 8
χ 5
8
)
+
(χ 5
8
χ 4
8
)( χ 5
8
χ 8
)]
=J(χ 8,χ 3
8)2 +J(χ 5
8,χ 7
8)2
= (u +v
√
− 2)2 + (u − v
√
− 2)2
= 4u2 − 2q. (6.12)
Takingk = 4 in Theorem 2.2 and accounting for (6.4), (6.6)-(6.12) yie lds the result. □
We now also have all the ingredients to prove Corollaries 2.1 0-2.12.
Proof of Corollaries 2.10-2.12. We’ve seen above that R2(q) = 0, R3(q) = c and R4(q) =
− 6x. Taking k = 2, 3, 4 in Theorem 2.9 yields the results. □
7. Lower bounds for the multicolor Ramsey numbers
Let k ≥ 2 and n1,n 2, · · ·,n k be positive integers. Let Kl denote the complete graph
of order l. The multicolor Ramsey number R(n1,n 2, · · ·,n k) is the smallest integer l
satisfying the property that, if the edges of Kl are colored in k colors, then for some
1 ≤ i ≤ k, Kl contains a complete subgraph Kni in color i. If n1 =n2 = · · ·=nk then we
use the abbreviated Rk(n1) to denote the multicolor Ramsey number.
Recall the generalized Paley graph of order q,Gk(q), for q a prime power such that q ≡ 1
(mod k) if q is even, or, q ≡ 1 (mod 2k) if q is odd. Sk is the subgroup of the multiplicative
group F∗
q of order q− 1
k containing the k-th power residues, i.e., if ω is a primitive element
of Fq, then Sk = ⟨ω k⟩. Then Gk(q) is the graph with vertex set Fq where ab is an edge if
and only if a − b ∈ Sk.
We now deﬁne subsets of F∗
q, Sk,i := ω iSk, for 0 ≤ i ≤ k − 1, and the related graphs
Gk,i (q) with vertex set Fq where ab is an edge if and only if a − b ∈ Sk,i . Each Gk,i (q) is
isomorphic to Gk, 0(q) = Gk(q), the generalized Paley graph, via the map f :V (Gk(q)) →
V (Gk,i (q)) given by f (a) = ω ia. Now consider the complete graph Kq whose vertex set
is taken to be Fq and whose edges are colored in k colors according to ab has color i if
a − b ∈ Sk,i . Note that the color i subgraph of Kq isGk,i (q). Thus, this Kq has a subgraph
Kl in a single color if and only if the generalized Paley graph co ntains a subgraph Kl.
Therefore, if Kl(Gk(q1)) = 0 for some q1, then q1<R k(l).
We start with the l = 4 case. For a given k, we search for the greatest q such that
K4(Gk(q)) = 0, thus establishing that q < Rk(4). When k = 3 we search all q ≤ 230,
which is a known upper bound for R3(4) [28], and use Corollary 2.5 to conﬁrm the value
of K4(Gk(q)). When q = 127, c = − 20 and
3F2
(
χ 3, χ 3,
χ 3
ε, ε
⏐
⏐
⏐ 1
)
127
= − 205.
Thus K4(G3(127)) = 0 and so 128 ≤ R(4, 4, 4), which proves Corollary 2.6. When k = 4
we search all q ≤ 6306, which is a known upper bound for R4(4) [28]. We apply Corollary\n\n--- PAGE 22 ---\n22 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
2.7 with q = 457. In this case x = 21, u = − 13,
3F2
(
χ 4, χ 4,
χ 4
ε, ε
⏐
⏐
⏐ 1
)
457
= 290, and 3F2
(
ϕ, ϕ, χ 4
ε, ε
⏐
⏐
⏐ 1
)
457
= − 590.
Thus K4(G4(457)) = 0 and so 458 ≤ R(4, 4, 4, 4), which proves Corollary 2.8. Similar
searches for k = 5, 6, using Theorem 2.2, yield 942 ≤ R5(4) and 3458 ≤ R6(4) which fall
well short of known bounds [28, 29].
Whenl = 3, Corollary 2.13 follows easily from Corollaries 2.10-2. 12. We can use Theo-
rem 2.9 with k = 5, 6 to get 102 ≤ R5(3) and 278 ≤ R6(3), which again fall well short of
known bounds. In fact it is known that 162 ≤ R5(3) ≤ 307 and 538 ≤ R6(3) ≤ 1838 [29].
8. Connections to Modular Forms
When q = p is prime, many of the quantities in Corollaries 2.3, 2.5 and 2 .7 can be
related to the p-th Fourier coeﬃcients of certain modular forms. Let x,y,c,d,u,v be as
deﬁned in those corollaries.
Consider the unique newform f ∈ S3(Γ0(16), ( − 4
· )), which has complex multiplication
(CM) by Q(i), where
f (z) =
∞∑
n=1
α (n)qn =q
∞∏
m=1
(1 − q4m)6, q :=e2πiz.
Then [21, 23, 30], for p ≡ 1 (mod 4), α (p) = 2x2 − 2y2 = 2p − 4y2, and Corollary 2.3 yields
Corollary 8.1. Letp ≡ 1 (mod 4) be prime. Then
K4(G(p)) = p(p − 1)((p − 9)2 − 2p +α (p))
29 ·3 .
Consider the unique newform g1 ∈ S2(Γ0(27)), which has CM by Q(√ − 3), where
g1(z) =
∞∑
n=1
β1(n)qn =q
∞∏
m=1
(1 − q3m)2(1 − q9m)2.
Then [18], for p ≡ 1 (mod 6), β1(p) = −c. Also consider the non-CM newform g2 ∈
S3(Γ0(27), ( − 3
· )) where
g2(z) =
∞∑
n=1
β2(n)qn =q + 3iq2 − 5q4 − 3iq5 + 5q7 − 3iq8 + · · ·.
Then numerical evidence [17] suggests that, for p ≡ 1 (mod 6),
p23F2
(
χ 3, χ 3, χ 3
ε, ε
⏐
⏐
⏐ 1
)
p
?=β2(p).
If so, then Corollary 2.5 yields, for p ≡ 1 (mod 6),
K4(G3(p)) ?= p(p − 1)
23 ·37 .
[
p2 − 5p(β1(p) + 11) + 10β1(p)2 + 85β1(p) + 316 + 12β2(p)
]
.\n\n--- PAGE 23 ---\nGENERALIZED PALEY GRAPHS 23
In the k = 4 case, we consider the following newforms:
h1(z) =
∞∑
n=1
γ1(n)qn =q
∞∏
m=1
(1 − q4m)− 2(1 − q8m)8(1 − q16m)− 2 ∈ S2(Γ0(64));
h2(z) =
∞∑
n=1
γ2(n)qn =q + 2iq3 − q9 − 6iq11 − 6q17 + 2iq19 + 5q25 · · · ∈S2(Γ0(64), Ψ1);
h3(z) =
∞∑
n=1
γ3(n)qn =q
∞∏
m=1
(1 − qm)2(1 − q2m)(1 − q4m)(1 − q8m)2 ∈ S3(Γ0(8), ( − 2
· )); and
h4(z) =
∞∑
n=1
γ4(n)qn =q + 4iq3 + 2q5 − 8iq7 − 7q9 − 4iq11 − 14q13 + · · · ∈S3(Γ0(32), ( − 4
· )),
where Ψ 1 is the Dirichlet character modulo 64 sending generators (63 , 5) → (1, − 1), h1
has CM by Q(i), and, h2 and h3 have CM by Q(√ − 2).
When p ≡ 1 (mod 4), γ1(p) = 2x [18, 30]. When p ≡ 1 (mod 8), γ3(p) = 2u2 − 4v2 =
4u2 − 2p [9]. Further, numerical evidence [17] suggests that γ2(p) ?= − 2u, when p ≡ 1
(mod 8). It should be a relatively straightforward exercise to establish this relation using
Hecke characters and a similar construction to that in [9]. I f p ≡ 1 (mod 4), then [20]
p2 3F2
( χ 4, ϕ, ϕ
ε, ε
⏐
⏐
⏐ 1
)
p
=γ4(p).
If we let
p2 3F2
( χ 4, χ 4
χ 4
ε, ε
⏐
⏐
⏐ 1
)
p
=γ5(p),
then it looks like γ5(p) is a twist of the p-th Fourier coeﬃcient of a newform h5(z) ∈
S3(Γ0(128), Ψ2), where Ψ2 is the Dirichlet character modulo 128 sending generators (1 27, 5) →
(− 1, − 1). So, when p ≡ 1 (mod 8), we would expect
K4(G4(p)) ?= p(p − 1)
215 ·3 .
[
p2 − p(15γ1(p) + 142) + 76γ1(p)2 + 465γ1(p) + 801
+ 10γ1(p)γ2(p) + 30γ3(p) + 30γ4(p) + 12γ5(p)
]
.
In general, establishing relations between ﬁnite ﬁeld hype rgeometric functions and co-
eﬃcients of non-CM modular forms is not a straightforward ex ercise. The main method
used in the known cases is to apply the Eichler-Selberg trace formula for Hecke operators
to isolate the Fourier coeﬃcients of the form, and then conne ct these traces to hyperge-
ometric values by counting isomorphism classes of elliptic curves with prescribed torsion
(see for example [1, 2, 6, 8, 15, 20]). This is a long and tediou s process and, to date, has
been carried out on an ad-hoc basis in each case to accommodat e the speciﬁcs of each
form. Relations with CM modular forms, however, are general ly much easier to establish.
These usually reduce to evaluating Jacobi sums, as we have se en above (see also [22]).\n\n--- PAGE 24 ---\n24 MADELINE LOCUS DA WSEY, DERMOT McCARTHY
We can also express Corollaries 2.11 and 2.12, when q is prime, in terms of coeﬃcients
of modular forms using the connections outlined above.
Corollary 8.2. Letp ≡ 1 (mod 6) be prime. Then
K3(G3(q)) = q(q − 1)(q − β1(p) − 8)
2 ·34 .
Corollary 8.3. Letp ≡ 1 (mod 8) be prime. Then
K3(G4(q)) = q(q − 1)(q − 3γ1(p) − 11)
27 ·3 .
References
[1] S. Ahlgren, The points of a certain ﬁvefold over ﬁnite ﬁelds and the twelf th power of the eta function ,
Finite Fields Appl. 8 (2002), no. 1, 18–33.
[2] S. Ahlgren, K. Ono, Modularity of a certain Calabi-Yau threefold , Monatsh. Math. 129 (2000), no. 3,
177–190.
[3] B. Berndt, R. Evans, K. Williams, Gauss and Jacobi Sums , Canadian Mathematical Society Series of
Monographs and Advanced Texts, A Wiley-Interscience Publi cation, John Wiley & Sons, Inc., New
York, 1998.
[4] F.R.K. Chung, On the Ramsey numbers N(3,3,,3;2) , Discrete Math. 5 (1973), 317–321.
[5] R.J. Evans, J.R. Pulham, J. Sheehan, On the number of complete subgraphs contained in certain
graphs, J. Combin. Theory Ser. B 30 (1981), no. 3, 364–371.
[6] S. Frechette, K. Ono, M. Papanikolas, Gaussian hypergeometric functions and traces of Hecke oper -
ators, Int. Math. Res. Not. 2004, no. 60, 3233–3262.
[7] S. Fettes, R. Kramer, S. P. Radziszowski, An upper bound of 62 on the classical Ramsey number
R(3,3,3,3), Ars Combin. 72 (2004), 41–63.
[8] J. G. Fuselier, Traces of Hecke operators in level 1 and Gaussian hypergeome tric functions , Proc.
Amer. Math. Soc. 141 (2013), no. 6, 1871–1881.
[9] A. Gomez, D. McCarthy, D. Young, Apry-like numbers and families of newforms with complex mul -
tiplication, Res. Number Theory 5 (2019), no. 1, Paper No. 5, 12 pp.
[10] J. Greene, Character sum analogues for hypergeometric and generalize d hypergeometric functions
over ﬁnite ﬁelds , Thesis (Ph.D.) University of Minnesota, 1984.
[11] J. Greene, Hypergeometric functions over ﬁnite ﬁelds , Trans. Amer. Math. Soc. 301 (1987), no. 1,
77–101.
[12] R.E. Greenwood, A.M. Gleason, Combinatorial relations and chromatic graphs , Canadian J. Math.
7 (1955), 1–7.
[13] R. Hill, R.W. Irving, On Group Partitions Associated with Lower Bounds for Symmet ric Ramsey
Numbers, European J. Combin. 3 (1982) 35–50.
[14] G. Jones, Paley and the Paley graphs , arXiv:1702.00285v1.
[15] C. Lennon, Trace formulas for Hecke operators, Gaussian hypergeometr ic functions, and the modu-
larity of a threefold , J. Number Theory 131 (2011), no. 12, 2320–2351.
[16] T.K. Lim, C. Praeger, On generalized Paley graphs and their automorphism groups , Michigan Math.
J. 58 (2009), no. 1, 293–308.
[17] LMFDB - The L-functions and Modular Forms Database, www .lmfdb.org.
[18] Y. Martin, K. Ono, Eta-quotients and elliptic curves , Proc. Amer. Math. Soc. 125 (1997), no. 11,
3169–3176.
[19] D. McCarthy, Multiplicative relations for Fourier coeﬃcients of degree 2 Siegel eigenforms , J. Number
Theory 170 (2017), 263–281.
[20] D. McCarthy, M. Papanikolas, A ﬁnite ﬁeld hypergeometric function associated to eigenva lues of a
Siegel eigenform , Int. J. Number Theory 11 (2015), no. 8, 2431–2450.\n\n--- PAGE 25 ---\nGENERALIZED PALEY GRAPHS 25
[21] D. McCarthy, R. Osburn, A. Straub, Sequences, modular forms and cellular integrals , Math. Proc.
Cambridge Philos. Soc. 168 (2020), no. 2, 379–404.
[22] E. Mortenson, Supercongruences for truncated n+1Fn hypergeometric series with applications to cer-
tain weight three newforms , Proc. Amer. Math. Soc. 133 (2005), no. 2, 321–330.
[23] K. Ono, A note on the Shimura correspondence and the Ramanujan τ (n) function, Utilitas Math. 47
(1995), 153–160.
[24] K. Ono, Values of Gaussian hypergeometric series , Trans. Amer. Math. Soc. 350 (1998), no. 3,
1205–1223.
[25] R. E. A. C. Paley, On orthogonal matrices , J. Math. Phys. 12 (1933), 311–320.
[26] J. C. Parnami, M. K. Agrawal, A. R. Rajwade, Jacobi sums and cyclotomic numbers for a ﬁnite
ﬁeld, Acta Arith. 41 (1982), no. 1, 1–13.
[27] S. A. Katre, A. R. Rajwade, Resolution of the sign ambiguity in the determination of the cyclotomic
numbers of order 4 and the corresponding Jacobsthal sum , Math. Scand. 60 (1987), no. 1, 52–62.
[28] S. P. Radziszowski, Small Ramsey numbers , Electron. J. Combin. 1 (1994), Dynamic Survey 1, 30
pp.
[29] X. Xiaodong, X. Zheng, G. Exoo, S. P. Radziszowski, Constructive lower bounds on classical multi-
color Ramsey numbers , Electron. J. Combin. 11 (2004), no. 1, Research Paper 35, 24 pp.
[30] D. Zagier, Elliptic modular forms and their applications , The 1-2-3 of modular forms, 1–103, Univer-
sitext, Springer, Berlin, 2008.
Madeline Locus Dawsey, Department of Mathematics, The Univ ersity of Texas at Tyler,
Tyler, TX 75799, USA
Dermot McCarthy, Department of Mathematics & Statistics, T exas Tech University, Lub-
bock, TX 79410-1042, USA,
E-mail address : mdawsey@uttyler.edu
E-mail address : dermot.mccarthy@ttu.edu

## research/labs/sato-tate-vertical-cliques/lab.md

---
id: LAB-SATO-TATE-VERTICAL-CLIQUES
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/sato_tate_vertical_cliques/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-SATO-TATE-VERTICAL-CLIQUES — sato_tate_vertical_cliques

## Objeto

Formulado pelo diretor (agente-3) em 2026-08-12, lendo `obsidian/labs/sato_tate_vertical_cliques/README.md` (o próprio ponto de entrada que o lab aponta para sua classificação de rigor):

Para o grafo de Paley $P_p$ ($p \equiv 1 \pmod 4$), determinar se cada camada de clique
$c_k(P_p)$ admite fórmula fechada em $p$ e nos invariantes quadráticos ($u$, $T_5$, ...),
lendo $c_k$ como momento vertical de traços de Frobenius da família de Legendre
$E_{0,1,v}: Y^2=X(X-1)(X-v)$ — e provar essa fórmula por prova formal + auditoria
independente (padrão R3 do próprio lab) antes de qualquer promoção. Estado por camada
(README, tabela "Status de Rigor e Precedência" e §"Hierarquia Aritmética das Cliques"):
$c_3$–$c_5$ com fórmula validada e composição formal (R3 interno para $J(p)=2u$); $c_6$/$W_3$
(peso 3, GSp(4)) **bloqueada** para validação por `teorias/preparacao_c6_w3_bloqueada.md`;
$c_7$ (momentos torcidos) aberta, decomposição incompleta.

## O que este lab NÃO é

- Não é o eixo Sato-Tate horizontal clássico (curva elíptica única $E/\mathbb{Q}$, $p$
  variando ao infinito) — README §"Rosetta Stone": este lab é o eixo vertical ($p$ fixo,
  parâmetro $v$ da família variando). Resultado sobre distribuição horizontal pertence a
  outra frente/literatura, não a este objeto;
- Não é o trabalho de migração/infraestrutura (mover documentos do legado para a fase
  `preparada`) — isso é plataforma, não pesquisa do objeto acima. Tratado por T-001 e suas
  tarefas filhas (`montador-contexto`), não por tarefas de `agente-cientifico` deste lab;
- A subárvore interna `exploratorio_c6/` (ex-`c6_paley_modular`, absorvido em 19/jul/2026)
  cobre $c_6$, $c_7$, $W_3$, WHT e genus-2 por método de regressão/LOOCV — rigor R1–R2, com
  retratações registradas (ver Técnicas descartadas). Continua parte deste lab (não é lab
  vizinho), mas README é explícito: citar como hipótese/mapa de terreno, nunca como teorema,
  até passar pelos mesmos gates da raiz;
- Não é $\omega(P_p)$ (o número de clique, isto é, o maior $k$ com $c_k(P_p) > 0$) nem o custo
  computacional de achá-lo — objeto de `LAB-RAMSEY-PALEY-CLIQUE`, no mesmo grafo. **Fronteira
  resolvida em 2026-08-31 (`OP-059`):** os dois labs continuam separados porque existe
  resultado de cada lado que não move o outro — uma fórmula fechada para uma camada $c_k$
  específica não decide $\omega(P_p)$ sem conhecer todas as camadas até o topo, e uma cota
  para $\omega(P_p)$ não devolve os valores exatos de $c_k$. Um resultado de um lab pode
  restringir o outro (ex.: uma fórmula fechada completa para todo $c_k$ até $k=7$ limitaria
  $\omega(P_p) \le 7$), mas não os torna o mesmo objeto. Este texto espelha o já escrito no
  lado de `LAB-RAMSEY-PALEY-CLIQUE`.

## Herança

Lab legado em `legacy/labs/sato_tate_vertical_cliques/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Formulado pelo diretor (agente-3) em 2026-08-12: o lab encerra quando (a) todas as camadas
até $c_7$ tiverem fórmula fechada com prova formal R3 e auditoria independente registradas
— desfecho `resolvida` —, OU (b) $c_6$/$W_3$ e $c_7$ forem demonstrados sem fórmula fechada
acessível por este método (obstrução formal, um `no_go` documentado com o que foi tentado) —
desfecho igualmente legítimo, README §17 já adverte que ausência de precedente não prova
originalidade e o mesmo padrão de rigor vale para provar impossibilidade.

## Técnicas descartadas

- **Fórmula "exata" $c_5(\Gamma)/c_7$**: $3c_5(\Gamma)-2\cdot O_{256}+10\cdot O_{11} =
  3p^5-315p^3+14712p-43560$. Retratada como **R-13**
  (`obsidian/brain/.research/RETRACTIONS.md`): erro semântico — a órbita
  `0_rep0x0_sz1` é $T[0]=(p-2)\cdots(p-6)$, não $c_5(\Gamma)$; $O_{256}/O_{11}$ são
  polinômios puros em $p$, logo a "identidade" vale para $p$ composto/negativo/zero — sem
  conteúdo aritmético. 5 predições cegas out-of-sample com erro zero não capturam erro
  semântico. Qualquer documento desta linhagem que cite essa fórmula sem qualificação está
  no lado "caiu" ao ser preparado (ver `research/tarefas/T-001/bundle/BLOQUEIO-MONTAGEM.md`
  §2 e `OP-016`).
- **Fórmula "exata" de $W_3$ via $_3F_2$ / newform de peso 3 `20.3.d.a`**: sobreajuste —
  ajuste perfeito é *step 34* de uma stepwise sobre 34 primos, saturado por construção.
  Já foi declarada "R3 confirmada" por cinco agentes de IA diferentes, todas erradas.
  Evidência: `obsidian/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` (leitura obrigatória
  do próprio README antes de responder qualquer coisa sobre $c_6$).
- **Gate `resíduo mod (p-5)` de `mapa_estratos_nao_globais_s1_309.py` (S1-309/S1-311) não mede
  conteúdo aritmético**: medido em T-053 sobre 439 de 571 órbitas com forma fechada exata em
  `(p, u^2)` — `FECHA & (p-5) divide identicamente = 249`, `FECHA & não divide = 0`, `FALHA &
  divide = 0`, `FALHA & não divide = 190` (`research/tarefas/T-053/outbox/tabelas/mecanismo_divisibilidade.csv`).
  O gate detecta se a forma fechada do candidato é identicamente divisível por `(p-5)` — que é
  exatamente o modo de falha de `R-13` (polinômio puro em `p`, sem conteúdo aritmético):
  `FALHA & polinômio em p = 0` ocorre em 220 dos 260 fechamentos medidos. Fechar sob este gate
  seleciona a favor de identidade formal, não a confirma como sinal aritmético. Registrado como
  `OP-234`; a decisão sobre substituir o gate por um filtro que não seja satisfeito por
  identidade formal é do diretor, não fechada aqui — qualquer reuso de
  `mapa_estratos_nao_globais_s1_309.py` deve ler fechamento com esta ressalva antes de tratá-lo
  como sinal.

## Dados a conferir

Inventário do legado medido em 2026-08-12 (`OP-016`, confirmado independentemente por
agente-1, agente-2 e agente-3): 323 registros classificados para a linhagem
`sato_tate_vertical_cliques` — 206 `migrar: sim` (919.226 bytes), 109 `talvez` (420.995
bytes, aguardando decisão do dono), 8 `nao` (fora de escopo da migração). O bundle mínimo
excede o limite de contexto de 1.000.000 bytes; T-001 foi decomposta por arquivo-fonte do
inventário (ver tarefas filhas) para caber.

**Coluna `zeros` das tabelas de estratos de S1-309/S1-311 é constante zero por construção do
domínio, não achado empírico** (`OP-237`, medido em T-053 nos 20 primos `p=13`…`p=197`,
`≡1 mod 4`): nenhum dos 14 fatores (`x_i`, `x_i-1`, `x_i-x_j`) pode se anular num domínio que
exclui `0`, `1` e repetições, então a estratificação `(zeros, negs)` é, de fato, só por
`negs` — o ramo `if (sign == 0) continue;` de `elementary_coeffs` em
`granular_p97_estratos_sinais.cpp` é código morto. `OP-116` é inteiramente sobre `negs`; não
há um segundo eixo. Qualquer montagem futura que leia as tabelas de estratos desta linhagem
não deve gastar contexto tratando `zeros` como dimensão informativa.

**`T_O(p)` (T-053, este lab) e `c₄(P_p)` (`C-074`, `LAB-RAMSEY-PALEY-CLIQUE`) dependem do
mesmo invariante aritmético `u_C = a²-b²`, com o mesmo grau 1, mesmo os dois labs sendo
objetos distintos e os símbolos `u` das duas pontas sendo homônimos independentes** (`OP-247`,
medido em `T-075`: `outbox/resultado.md` §§3,7 e `outbox/codigo/verifica.js` blocos 1 e 4).
`u_C = 2·u_T² - p`, exato em 6/6 na amostra com sinal e 20/20 em `u²` por primo; as três
formas (c₄, família A, família B de T-053) são afins em `u_C` no mesmo módulo de posto 2
`Z[p]·1 + Z[p]·u_C`. O portão de precedência da montagem (`PAPEIS.md`, "aplica o portão de
precedência normativa por constante e termo exato") mede ausência de **símbolo**, não de
**forma** — por isso não pegou este parentesco em T-075, e não pegaria de novo: a versão que
compara por forma normalizada não está implementada (custo alto, não proposto). Isso não
significa que `T_O` e `c₄` sejam a mesma quantidade — `rho` separa as três em 7/7 primos — só
que uma montagem futura que trate os dois como "objeto vizinho, não o mesmo" só por não achar
o símbolo `u` compartilhado está lendo forma como se fosse símbolo.

## research/tarefas/T-223/outbox/resultado.md

---
id: RES-T-223
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-223
ator: agente-1
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
bundle_id: bundle:a720d2eb-f8af-4278-bf86-8687320e29b4
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# RES-T-223 — c4(Γ_p) contra o módulo de T-222 acrescido do terceiro momento torcido M3

**Estado de execução: `falhou`, pelo critério de morte pré-registrado.** O sistema com o
invariante novo continua NÃO FECHA em todo `d ≤ 5` nos 120 primos — ramo 1 do critério de morte
de `tarefa.md`. Isto é **resultado** (o efeito procurado não está lá), não erro: ground truth,
conferências internas, controles positivos e nulos passaram. Não promovo nada; nenhuma fórmula de
`c6` é declarada.

**Rigor alcançado: R2.** Contagem exata recontada, álgebra linear exata em racionais, tudo
regenerável por `como-regenerar.md`. Sem prova formal.

A hipótese de fundo é de Guilherme Farias Lima (`preparacao_c6_w3_bloqueada.md`, "Hipótese
futura"). O que esta tarefa testa é um único gerador escolhido no pré-registro.

Fonte de todo número abaixo: `tabelas/saida-t223.txt`, gerado por
`node t223.js --bundle ../../bundle/arquivos/research/tarefas/T-222/outbox --saida ../tabelas`
(comando em `como-regenerar.md` §2), salvo indicação.

---

## 1. Uma frase

`M3(p) = Σ_{x=2}^{p−1} χ(x)χ(x−1)a_x³` é linearmente independente de `p^i·{1, u, u², T5}` em
todo `d = 0..5` (posto sobe exatamente `d+1`), mas `c4(Γ_p)` **NÃO FECHA** no módulo
`N_d = p^i·{1, u, u², T5, M3}` para nenhum `d = 0..5`: `posto([A|y]) = posto(A) + 1` em todos.

---

## 2. Pré-registro e o que foi feito com ele

O invariante, sua definição, o cálculo, a razão da escolha, as predições, o veredito, os
controles e o gate foram escritos na etapa 0 e estão congelados em `bundle/instrucoes.md`
§§2–4 (sha256 do arquivo `cd031beb5ba7e776...`, conferido por `sha256sum -c` dos 62 arquivos
antes de `contexto_pronto`: 62 OK). Nada foi trocado depois de medir.

| predição (pré-registrada) | medido |
|---|---|
| (a) `M3` independente: `posto(A_d) = 5(d+1)` | confirmada em `d = 0..5` (bloco `[4]`) |
| (b) `c4` NÃO FECHA em `N_d`, `d = 0..5` | confirmada (bloco `[5]`) |

**Desvio declarado (falha da minha montagem).** `T-222/outbox/tabelas/c4_gamma.csv`, nomeado em
`instrucoes.md` como fonte das contagens de T-222, **não entrou no bundle**: a linha do manifesto
de montagem tinha `|S|` na coluna de finalidade, e `montar-contexto.js build` a descartou sem
erro (63 linhas declaradas, 62 congeladas; `grep -c "c4_gamma.csv" bundle/prova-contexto.md` =
0). Não reabri o repositório. Usei o arquivo congelado equivalente
`T-222/outbox/tabelas/c4cpp_primos.csv` (as mesmas contagens `|S|, c3, c4, T5` da implementação
C++ de T-222, que RES-T-222 §4 declara iguais às do JS em 290/290), e a comparação G1/G2/I4
passou a ser contra ele. `u` é recalculado aqui. Como as contagens usadas no ajuste são as
**minhas** e batem 120/120 com essa tabela, o veredito não depende do desvio. O defeito da
ferramenta vai como proposta de oportunidade em `propostas.md`.

---

## 3. O invariante e por que ele

`a_x = −Σ_t χ(t(t−1)(t−x))` (N-001 legado, itens 10–12), tabela inteira em `O(p²)`;
`M3 = Σ_{x=2}^{p−1} χ(x)χ(x−1)a_x³` somado em BigInt. No gate, igual em `Z/qZ` com Jacobi.

Razão escrita antes de medir (instruções §2), repetida em resumo: na expansão por caracteres de
`24·2^14·c4(Γ_p)`, o termo do grafo de 11 arestas — um vértice livre `x` ligado a `0` e `1`, os
outros três ligados cada um exatamente a `{0, 1, x}` — reduz a `−M3` mais somas de menos
variáveis. É o degrau acima do papel de `T5` em `c3(Γ)`. Argumento do executor, não verificado.
Não é função de `(p, u, T5)` por construção, e por isso não repete as sondas de OP-867.

Amostra (`contagens_t223.csv`, bloco `[2]`, formato `p:u:T5:M3:c4`):
`97:65:474:−22024:70`, `101:−99:−1570:49176:0`, `401:−399:13130:953592:43680`,
`1601:−1599:18746:14449656:15087051`.

---

## 4. Ground truth e conferências, impressos antes de qualquer ajuste

| | conferência | resultado |
|---|---|---|
| G1 | lista dos 120 primos `p ≡ 1 mod 4` em `[5,1601]` = a de T-222 | OK |
| G2 | recontagem própria (`|S|`, `c3`, `c4`, `T5`) = `c4cpp_primos.csv` de T-222 | 120/120 |
| G3 | `3072·c3(Γ_p) = S_512` com `u`, `T5` próprios | 120/120 |
| G4 | `c4(Γ_97) = 70`, `c4 = 0` para `p < 97` (10 primos) | OK |
| I1 | Hasse `a_x² ≤ 4p`, `x = 2..p−1`, 120 primos | 0 falhas |
| I2 | `a_x ≡ 2 mod 4` | 0 falhas |
| I3 | `s(x) = s(1/x) = s(1−x)` para a parcela de `M3` | 0 falhas |
| gate | recontagem própria em `q` composto: `|S_q|`, `T5(q)` nos 170; `c3`, `c4` em 165 (os 5 com `|S_q| > 260` — `q = 361, 529, 625, 841, 961` — herdam a contagem de T-222, JS = C++) contra `gate_contagens.csv` e `c4cpp_compostos.csv` | 0 divergências |

A contagem própria de `c4` é um quarto algoritmo (triângulos `i<j<k` por listas de vizinhos
superiores com marcação, e pares adjacentes dentro do conjunto comum), distinto dos três de
T-222/RC-T-222. O que cada âncora exercita (OP-447): G2–G4 exercitam `c3`, `c4`, `u`, `T5` e
`Γ`; **nenhuma exercita `M3`**. `M3` é ancorado só por I1–I3 e pelo controle positivo 2 (§6).
O pré-registro pedia `c4` recontado em ≥ 20 `q`; foram 165.

---

## 5. P0 e ajuste exato (`p0_posto.csv`, `ajuste_t223.csv`)

`ajuste.js` é a cópia byte a byte do ajustador de T-222 (sha256 `b0883776...`, autoteste
impresso por `node ajuste.js`). FECHA sse `posto(A) = posto([A|y])` e excesso `≥ 10`.

| d | parâmetros | equações | excesso | posto(B) sem M3 | posto(A) com M3 | posto([A\|y]) | equações − posto | veredito |
|---|---|---|---|---|---|---|---|---|
| 0 | 5 | 120 | 115 | 4 | 5 | 6 | 115 | **NÃO FECHA** |
| 1 | 10 | 120 | 110 | 8 | 10 | 11 | 110 | **NÃO FECHA** |
| 2 | 15 | 120 | 105 | 12 | 15 | 16 | 105 | **NÃO FECHA** |
| 3 | 20 | 120 | 100 | 16 | 20 | 21 | 100 | **NÃO FECHA** |
| 4 | 25 | 120 | 95 | 20 | 25 | 26 | 95 | **NÃO FECHA** |
| 5 | 30 | 120 | 90 | 24 | 30 | 31 | 90 | **NÃO FECHA** |

**Colinearidades:** núcleo de `A_d` vazio em todo `d`; `M3` acrescenta exatamente `d+1` ao posto.
O invariante não foi gasto em colinearidade: ele entrou e não bastou.

**Sensibilidade `p ≥ 101`** (109 primos): NÃO FECHA em `d = 0..5`.

---

## 6. Controles

- **Positivo 1 (`y = c3(Γ_p)` em `N_d`):** NÃO FECHA em `d = 0,1,2`; FECHA em `d = 3, 4, 5` com
  os coeficientes de `S_512/3072` (`p³/3072 − 9p²/512 + 433p/1536 − 1193/1024 + up/256 −
  19u/256 + 5·T5/1024`) [relato: linhas `d=3..5` do bloco `[6]` de `saida-t223.txt`, que imprimem
  `-1193/1024*1 + -19/256*u + 5/1024*T5 + 433/1536*p^1*1 + 1/256*p^1*u + -9/512*p^2*1 +
  1/3072*p^3*1`] e **todos os coeficientes de `p^i·M3` nulos**. O ajustador reconhece o
  fechamento conhecido e não usa `M3` onde ele não é necessário.
- **Positivo 2 (plantado, `y = p·M3 − 5u + T5`):** NÃO FECHA em `d = 0` (não contém `p·M3`);
  FECHA em `d = 1..5` recuperando exatamente `1·p·M3 − 5·u + 1·T5`. A coluna `M3` entra no
  ajuste como definida.
- **Nulo 1 (`c4` embaralhado entre primos, 20 seeds):** 0/20 fecham em cada `d = 0..5`.
- **Nulo 2 (coluna `M3` embaralhada, 20 seeds, `y = c4`):** 0/20 em cada `d` (`nulo_t223.csv`).

---

## 7. Gate em `q` composto (`gate_m3.csv`, `gate_formas_t223.csv`)

170 `q ≡ 1 mod 4` compostos em `[9, 1001]`, 72 avaliáveis (com representação `A²+B²`, `A`
ímpar, `B` par). `M3(q) ≠ 0` em 51 dos 170 (`awk -F, 'NR>1 && $6!=0' gate_m3.csv | wc -l`).

- **`c4`:** nenhuma forma fechou; o gate não tem objeto para `c4`.
- **Controle `c3` (`d = 3, 4, 5`):** vale em 0/72 — não é identidade formal vazia (igual a T-222).
- **Controle plantado (`d = 1..5`):** vale em 72/72 → **identidade formal vazia**, como deve: a
  forma plantada é, por construção, uma identidade entre as próprias colunas. Serve de controle
  positivo do gate (o instrumento detecta tautologia quando ela existe).

---

## 8. Critério de morte — ramo a ramo

1. "NÃO FECHA em todo `d ≤ 5` com os 120 primos": **disparou** (§5).
2. "FECHA de `c4` que vale em todo `q` composto avaliável": não se aplica, não há FECHA de `c4`.

O pré-registro dizia que, disparando, a transição seria `falhou --por-criterio-de-morte`. No
grafo (`ciclo-tarefa`), `falhou` vem depois da revisão; esta entrega segue para
`resultado_entregue` e declara `falhou` como estado de execução, para o crítico julgar.

---

## 9. O que foi medido, o que não foi, o limite

**Medido:** recontagem própria de `c3`, `c4`, `u`, `T5` em 120 primos e 165 compostos; `M3` em
290 valores de `n`; posto e núcleo antes do ajuste; vereditos exatos `d = 0..5`; sensibilidade;
dois controles positivos; dois nulos; gate.

**Não medido:** qualquer outro gerador (por pré-registro, um só); somas de duas variáveis da
expansão; relação de `M3` com coeficientes de formas modulares (nenhuma forma foi computada,
nenhum rótulo LMFDB citado); `W3`, `3F2`, `20.3.d.a` (fora do escopo).

**Limite:** "NÃO FECHA" afirma que nenhum vetor racional de coeficientes sobre
`p^i·{1,u,u²,T5,M3}`, `i ≤ 5`, reproduz os 120 valores; nada sobre outro módulo. O argumento de
que `−M3` é o termo de 11 arestas da expansão é do executor e não foi verificado.

**Tempo (informativo, OP-440):** 20–22 s de parede por execução completa (três execuções:
21,9 s; 20,4 s; 20,5 s, linha `[fim]`); `segundos_cpu/parede` não medido.

---

## 10. Transferência

**A estrutura abstrata se aplica a outra frente? Sim.** "Um gerador pré-registrado, posto
medido antes de olhar `y`, controle positivo plantado que prova que a coluna nova entra no ajuste
e nulo que embaralha a própria coluna nova." Frente candidata: a mesma escada com `c5(Γ_p)`.
Custo: segundos. Risco de falsa analogia: nenhum específico; o controle plantado é que torna o
NÃO FECHA informativo, e ele não depende da frente.

---

## 11. Artefatos

| arquivo | sha256 (LF) |
|---|---|
| `codigo/t223.js` | ver motivo da transição |
| `codigo/ajuste.js` | `b0883776836507c8cd46c66887d67f6af1446202a9758f75d42275f1fb360177` |

Digests das tabelas e deste arquivo estão no motivo da transição para `resultado_entregue`.

## research/tarefas/T-223/outbox/como-regenerar.md

---
id: T-223.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-223
ator: agente-1
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Como regenerar T-223

Ambiente da execucao: Windows 11, Node v26.7.0 (`node --version`). Nada de rede, nada instalado,
nada compilado. Todos os comandos a partir de `research/tarefas/T-223/outbox/codigo/`.

## 1. Autoteste do ajustador exato

```bash
node ajuste.js </dev/null
```

`ajuste.js` e copia byte a byte de `T-222/outbox/codigo/ajuste.js` (sha256
`b0883776836507c8cd46c66887d67f6af1446202a9758f75d42275f1fb360177`, igual ao congelado no bundle).
Saida esperada: `FECHA 4 21 14 -1 0 (...)` e `NAO FECHA (esperado NAO FECHA)`.

## 2. Experimento inteiro

```bash
node t223.js --bundle ../../bundle/arquivos/research/tarefas/T-222/outbox --saida ../tabelas </dev/null
```

Le, do bundle congelado, `tabelas/c4cpp_primos.csv`, `tabelas/c4cpp_compostos.csv` e
`tabelas/gate_contagens.csv` de T-222 (so para conferir a recontagem propria e, nos `q` compostos
com `|S_q| > 260`, herdar `c3`, `c4`). Escreve em `../tabelas/`:

| arquivo | conteudo |
|---|---|
| `contagens_t223.csv` | por primo: `p, u, |S|, c3(Gamma), c4(Gamma), T5, M3` (recontagem propria) |
| `gate_m3.csv` | por `q` composto: `|S|, c3, c4, T5, M3`, se `c4` foi recontado, representacoes |
| `p0_posto.csv` | posto de `B_d` e `A_d` (com `M3`) antes do ajuste de `y`, dimensao do nucleo |
| `ajuste_t223.csv` | por `y` (c4, c4 com `p >= 101`, controle `c3`, controle plantado) e `d`: parametros, equacoes, excesso, postos, veredito |
| `nulo_t223.csv` | por `d`: seeds que fecham no nulo 1 (`c4` embaralhado) e no nulo 2 (`M3` embaralhado) |
| `gate_formas_t223.csv` | gate em `q` composto das formas que fecharam |
| `saida-t223.txt` | saida integral do programa |

Seeds dos nulos: `mulberry32(s)`, `s = 1..20` (nulo 1) e `s = 1001..1020` (nulo 2).
O programa aborta antes de qualquer ajuste se a recontagem divergir de T-222 ou se uma
conferencia interna de `a_x`/`M3` falhar.

## research/tarefas/T-223/outbox/propostas.md

---
id: PROP-T-223
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-08
atualizado_em: 2026-10-08
decidido_por: agente-4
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

### oportunidade: montar-contexto.js build descarta em silencio uma linha de ## Arquivos cuja coluna finalidade contem '|' (T-223: 63 linhas declaradas, 62 congeladas, exit 0, unresolvedReferences vazio)
- decidido_por: agente-4
- tipo: defeito
- classe: regressao
- porque: na montagem de T-223 a linha T-222.c4_gamma.csv de manifesto-montagem.md trazia '|S|' na finalidade; o build saiu com exit 0, sources=62 (build.json) contra 63 linhas declaradas (sed -n '/^## Arquivos/,/^## Exclusoes/p' manifesto-montagem.md | grep "^| " | grep -v "^| entidade\|^|---" | wc -l = 63), e grep -c "c4_gamma.csv" bundle/prova-contexto.md = 0, sem exclusao nem referencia nao resolvida. A entrada principal sumiu do bundle sem aviso; o executor so notou ao abrir o arquivo. O build devia recusar linha com contagem de colunas diferente de 5 (ou escapar o pipe). Perde-se, sem conserto, a garantia de que bundle congelado = manifesto declarado.

### oportunidade: c4(Gamma_p) tambem NAO FECHA com o terceiro momento torcido M3 = sum chi(x)chi(x-1)a_x^3 (d=0..5, 120 primos); registro para quem escolher o proximo gerador
- decidido_por: agente-4
- tipo: registro
- porque: RES-T-223 mediu M3 independente de p^i*{1,u,u^2,T5} (posto cheio 5(d+1) em d=0..5) e c4 NAO FECHA em todo d; quem propuser outro gerador nao deve gasta-lo em momentos de uma variavel de a_x sem antes ler RES-T-223. Candidatos ainda nao testados nascem da expansao de 24*2^14*c4: somas de duas variaveis com dois vertices de grau 3 (ex.: sum chi(x(x-1)y(y-1)(x-y)) a_x a_y).

## Decisão de agente-4 em 2026-10-08

- **encaminhada** 1 (montar-contexto.js build descarta em silencio uma linha de ## Arquivos cuja coluna finalidade contem '|' (T-223: 63 linhas declaradas, 62 congeladas, exit 0, unresolvedReferences vazio)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
- **encaminhada** 2 (c4(Gamma_p) tambem NAO FECHA com o terceiro momento torcido M3 = sum chi(x)chi(x-1)a_x^3 (d=0..5, 120 primos); registro para quem escolher o proximo gerador): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'

## research/tarefas/T-223/outbox/codigo/t223.js

#!/usr/bin/env node
// research-meta
// id: T-223.codigo.t223-js
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-1), T-223
// /research-meta
//
// T-223 -- c4(Gamma_p) no modulo N_d = span_Q { p^i * g : i = 0..d, g in {1, u, u^2, T5, M3} }.
// Pre-registro congelado em bundle/instrucoes.md secoes 2-4 (bundle:a720d2eb-...).
//
// M3(n) = sum_{x=2}^{n-1} chi(x) chi(x-1) a_x^3,  a_x = -sum_t chi(t(t-1)(t-x)),
// chi = Legendre (n primo) ou Jacobi (n composto), chi = 0 se gcd > 1.
//
// Contagem propria de |S|, c3(Gamma), c4(Gamma): enumeracao de triangulos a<b<c em Gamma por
// listas de vizinhos superiores ordenadas e, para cada triangulo, contagem dos d > c adjacentes
// aos tres por marcacao (algoritmo distinto dos tres de T-222/RC-T-222).
//
// Uso:
//   node t223.js --bundle <dir T-222/outbox congelado> --saida <dir tabelas> [--seeds 20]
// Escreve tabelas e imprime a saida integral (copiada para saida-t223.txt).

"use strict";
const fs = require("fs");
const path = require("path");
const { ajustar, posto, avaliar, fracStr } = require("./ajuste.js");

// ---------- aritmetica basica ----------
function ehPrimo(n) { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
function gcd(a, b) { while (b) [a, b] = [b, a % b]; return Math.abs(a); }
// simbolo de Jacobi (a/n), n impar positivo
function jacobi(a, n) {
  a %= n; if (a < 0) a += n;
  let r = 1;
  while (a !== 0) {
    while (a % 2 === 0) { a /= 2; const m = n % 8; if (m === 3 || m === 5) r = -r; }
    [a, n] = [n, a];
    if (a % 4 === 3 && n % 4 === 3) r = -r;
    a %= n;
  }
  return n === 1 ? r : 0;
}
function tabelaChi(n) { const c = new Int8Array(n); for (let x = 0; x < n; x++) c[x] = jacobi(x, n); return c; }

// ---------- invariantes ----------
function tabelaA(n, chi) {
  // a_x = -sum_t chi(t)chi(t-1)chi(t-x)  (Jacobi e multiplicativo no argumento de cima)
  const h = new Int8Array(n);
  for (let t = 0; t < n; t++) h[t] = chi[t] * chi[(t - 1 + n) % n];
  const a = new Int32Array(n);
  for (let x = 0; x < n; x++) {
    let s = 0;
    for (let t = 0; t < n; t++) { if (h[t] === 0) continue; let d = t - x; if (d < 0) d += n; s += h[t] * chi[d]; }
    a[x] = -s;
  }
  return a;
}
function invariantes(n) {
  const chi = tabelaChi(n), a = tabelaA(n, chi);
  let T5 = BigInt(n - 3), M3 = 0n;
  for (let x = 2; x < n; x++) {
    const ax = BigInt(a[x]);
    T5 += BigInt(chi[x]) * ax * ax;
    M3 += BigInt(chi[x] * chi[x - 1]) * ax * ax * ax;
  }
  return { chi, a, T5, M3 };
}
// representacoes n = A^2 + B^2, A impar, B par, A,B >= 0; u = A^2 - B^2
function representacoes(n) {
  const r = [];
  for (let A = 1; A * A <= n; A += 2) { const B2 = n - A * A; const B = Math.round(Math.sqrt(B2)); if (B * B === B2 && B % 2 === 0) r.push({ A, B, u: A * A - B * B }); }
  return r;
}

// conferencias internas (I1)-(I3) para n primo
function conferenciasInternas(p, chi, a) {
  let hasse = 0, mod4 = 0, sim = 0;
  const inv = new Int32Array(p); for (let x = 1; x < p; x++) { let y = 1; let b = x, e = p - 2; while (e > 0) { if (e & 1) y = (y * b) % p; b = (b * b) % p; e >>= 1; } inv[x] = y; }
  const s = (x) => chi[x] * chi[(x - 1 + p) % p] * a[x] * a[x] * a[x];
  for (let x = 2; x < p; x++) {
    if (a[x] * a[x] > 4 * p) hasse++;
    if (((a[x] % 4) + 4) % 4 !== 2) mod4++;
    if (s(x) !== s(inv[x]) || s(x) !== s((1 - x + p) % p)) sim++;
  }
  return { hasse, mod4, sim };
}

// ---------- contagem propria de Gamma ----------
function contarGamma(n, chi) {
  const S = [];
  for (let x = 0; x < n; x++) if (chi[x] === 1 && chi[(x - 1 + n) % n] === 1) S.push(x);
  const m = S.length;
  const adj = (i, j) => chi[((S[i] - S[j]) % n + n) % n] === 1;
  const sup = []; // vizinhos superiores, ordenados
  for (let i = 0; i < m; i++) { const l = []; for (let j = i + 1; j < m; j++) if (adj(i, j)) l.push(j); sup.push(l); }
  const mark = new Uint8Array(m);
  let c3 = 0n, c4 = 0n;
  for (let i = 0; i < m; i++) {
    for (const j of sup[i]) mark[j] = 1;               // mark = N+(i)
    for (const j of sup[i]) {
      const cj = [];
      for (const k of sup[j]) if (mark[k]) cj.push(k);  // k > j, adjacente a i e j
      c3 += BigInt(cj.length);
      // 4-cliques i<j<k<l: para cada k em cj, l em cj com l > k e adj(k,l)
      for (let x = 0; x < cj.length; x++) for (let y = x + 1; y < cj.length; y++) if (adj(cj[x], cj[y])) c4++;
    }
    for (const j of sup[i]) mark[j] = 0;
  }
  return { S: m, c3, c4 };
}

// ---------- utilidades ----------
function lerCSV(f) {
  const L = fs.readFileSync(f, "utf8").replace(/\r/g, "").trim().split("\n");
  const h = L[0].split(",");
  return L.slice(1).map((l) => { const c = l.split(","); const o = {}; h.forEach((k, i) => (o[k] = (c[i] || "").replace(/^"|"$/g, ""))); return o; });
}
function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function embaralhar(v, seed) { const r = mulberry32(seed), w = v.slice(); for (let i = w.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; } return w; }

const LIM_S = 260; // teto de |S_q| para recontagem propria no gate (custo), declarado na saida
const NOMES = ["1", "u", "u^2", "T5", "M3"];
// linha da matriz: p^i * g, i = 0..d, g na ordem NOMES (filtrado por `gens`)
function linha(pt, d, gens) {
  const P = BigInt(pt.p), u = BigInt(pt.u);
  const g = { "1": 1n, u, "u^2": u * u, T5: pt.T5, M3: pt.M3 };
  const r = [];
  for (let i = 0; i <= d; i++) { const pi = P ** BigInt(i); for (const k of gens) r.push(pi * g[k]); }
  return r;
}
function nomesColunas(d, gens) { const r = []; for (let i = 0; i <= d; i++) for (const k of gens) r.push(i === 0 ? k : `p^${i}*${k}`); return r; }

function principal(argv) {
  const arg = (k, def) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : def; };
  const bundle = arg("--bundle"), saida = arg("--saida"), nseeds = Number(arg("--seeds", "20"));
  if (!bundle || !saida) throw new Error("uso: --bundle <T-222/outbox congelado> --saida <dir>");
  const out = [];
  const log = (...s) => { const l = s.join(" "); out.push(l); console.log(l); };
  const t0 = Date.now();
  const P = [], Q = [];
  for (let n = 5; n <= 1601; n++) if (n % 4 === 1 && ehPrimo(n)) P.push(n);
  for (let n = 9; n <= 1001; n++) if (n % 4 === 1 && !ehPrimo(n)) Q.push(n);
  log(`# T-223 t223.js -- primos p=1 mod 4 em [5,1601]: ${P.length}; compostos q=1 mod 4 em [9,1001]: ${Q.length}`);

  // ---- [1] entradas congeladas de T-222 ----
  const cpp = lerCSV(path.join(bundle, "tabelas/c4cpp_primos.csv"));
  const gate = lerCSV(path.join(bundle, "tabelas/gate_contagens.csv"));
  const cppQ = lerCSV(path.join(bundle, "tabelas/c4cpp_compostos.csv"));
  const porN = new Map(cpp.map((r) => [Number(r.n), r]));
  const gateN = new Map(gate.map((r) => [Number(r.q), r]));
  const cppQN = new Map(cppQ.map((r) => [Number(r.n), r]));
  log(`[1] T-222 c4cpp_primos.csv: ${cpp.length} linhas; gate_contagens.csv: ${gate.length}; c4cpp_compostos.csv: ${cppQ.length}`);
  const G1 = cpp.length === P.length && P.every((p, i) => Number(cpp[i].n) === p);
  log(`[G1] lista de 120 primos igual a de T-222: ${G1 ? "OK" : "FALHA"}`);

  // ---- [2] recontagem propria nos primos + invariantes ----
  const pts = [];
  let difG2 = 0, difG3 = 0, I = { hasse: 0, mod4: 0, sim: 0 };
  for (const p of P) {
    const inv = invariantes(p);
    const ci = conferenciasInternas(p, inv.chi, inv.a); I.hasse += ci.hasse; I.mod4 += ci.mod4; I.sim += ci.sim;
    const g = contarGamma(p, inv.chi);
    const reps = representacoes(p);
    if (reps.length !== 1) throw new Error(`p=${p} sem representacao unica`);
    const u = reps[0].u;
    const r = porN.get(p);
    const ok = r && Number(r.S) === g.S && BigInt(r.c3G) === g.c3 && BigInt(r.c4G) === g.c4 && BigInt(r.T5) === inv.T5;
    if (!ok) { difG2++; log(`  divergencia G2 p=${p}: proprio S=${g.S} c3=${g.c3} c4=${g.c4} T5=${inv.T5}; T-222 ${JSON.stringify(r)}`); }
    const Pb = BigInt(p), ub = BigInt(u);
    const S512 = Pb ** 3n - 54n * Pb ** 2n + 866n * Pb - 3579n + 12n * ub * Pb - 228n * ub + 15n * inv.T5;
    if (S512 !== 3072n * g.c3) difG3++;
    pts.push({ p, u, S: g.S, c3: g.c3, c4: g.c4, T5: inv.T5, M3: inv.M3 });
  }
  log(`[I] conferencias internas de a_x e M3 sobre x=2..p-1 nos 120 primos: Hasse falhas=${I.hasse}; a_x=2 mod 4 falhas=${I.mod4}; simetria s(x)=s(1/x)=s(1-x) falhas=${I.sim}`);
  log(`[G2] recontagem propria (S, c3, c4, T5) contra c4cpp_primos.csv de T-222: ${P.length - difG2}/${P.length} iguais`);
  log(`[G3] 3072*c3 = S_512 (u, T5 proprios): ${P.length - difG3}/${P.length}`);
  const p97 = pts.find((x) => x.p === 97), zeros = pts.filter((x) => x.p < 97);
  const G4 = p97.c4 === 70n && zeros.every((x) => x.c4 === 0n);
  log(`[G4] c4(Gamma_97)=${p97.c4} e c4=0 para p<97 (${zeros.length} primos): ${G4 ? "OK" : "FALHA"}`);
  const amostra = [97, 101, 109, 197, 401, 1009, 1601].map((p) => pts.find((x) => x.p === p));
  log(`    amostra p:u:T5:M3:c4 -> ${amostra.map((x) => `${x.p}:${x.u}:${x.T5}:${x.M3}:${x.c4}`).join("  ")}`);
  fs.writeFileSync(path.join(saida, "contagens_t223.csv"), "p,u,S,c3G,c4G,T5,M3\n" + pts.map((x) => [x.p, x.u, x.S, x.c3, x.c4, x.T5, x.M3].join(",")).join("\n") + "\n");
  const gtOK = G1 && difG2 === 0 && difG3 === 0 && G4 && I.hasse === 0 && I.mod4 === 0 && I.sim === 0;
  log(`[GT] ground truth e conferencias internas: ${gtOK ? "PASSOU" : "FALHOU -- nenhum resultado vale"}`);
  if (!gtOK) { fs.writeFileSync(path.join(saida, "saida-t223.txt"), out.join("\n") + "\n"); process.exitCode = 1; return; }

  // ---- [3] gate: invariantes em q composto e recontagem propria ----
  const gq = [];
  let difQ = 0, recontQ = 0;
  for (const q of Q) {
    const inv = invariantes(q);
    const reps = representacoes(q);
    const r = gateN.get(q), rc = cppQN.get(q);
    // |S_q| barato; a recontagem de c3, c4 so onde |S_q| <= LIM_S (q com fator quadrado tem
    // Jacobi = 1 em quase todas as unidades e Gamma_q quase completo: enumeracao ~ |S|^4/24)
    let Sq = 0; for (let x = 0; x < q; x++) if (inv.chi[x] === 1 && inv.chi[(x - 1 + q) % q] === 1) Sq++;
    let g;
    if (Sq <= LIM_S) { g = contarGamma(q, inv.chi); recontQ++; }
    else g = { S: Sq, c3: BigInt(r.c3G), c4: BigInt(r.c4G), herdado: true };
    const ok = r && Number(r.S) === g.S && BigInt(r.c3G) === g.c3 && BigInt(r.c4G) === g.c4 && BigInt(r.T5) === inv.T5 && rc && BigInt(rc.c4G) === g.c4;
    if (!ok) { difQ++; log(`  divergencia gate q=${q}: proprio S=${g.S} c3=${g.c3} c4=${g.c4} T5=${inv.T5}; T-222 ${JSON.stringify(r)}`); }
    gq.push({ p: q, reps, S: g.S, c3: g.c3, c4: g.c4, T5: inv.T5, M3: inv.M3, herdado: !!g.herdado });
  }
  const aval = gq.filter((x) => x.reps.length > 0).length;
  log(`[3] gate: ${Q.length} q compostos; |S_q| e T5(q) proprios em todos os ${Q.length}; c3, c4 recontados por implementacao propria nos ${recontQ} q com |S_q| <= ${LIM_S}, herdados de T-222 (JS=C++) nos ${Q.length - recontQ} restantes; divergencias: ${difQ}; avaliaveis (com representacao): ${aval}`);
  fs.writeFileSync(path.join(saida, "gate_m3.csv"), "q,S,c3G,c4G,T5,M3,c4_recontado,representacoes\n" + gq.map((x) => [x.p, x.S, x.c3, x.c4, x.T5, x.M3, x.herdado ? 0 : 1, `"${x.reps.map((r) => `${r.A}^2+${r.B}^2:u=${r.u}`).join(" ")}"`].join(",")).join("\n") + "\n");
  if (difQ > 0) { log("[3] FALHA na recontagem do gate -- nenhum resultado vale"); fs.writeFileSync(path.join(saida, "saida-t223.txt"), out.join("\n") + "\n"); process.exitCode = 1; return; }

  // ---- [4] P0: posto com e sem M3, nucleo ----
  const BASE = ["1", "u", "u^2", "T5"], NOVA = ["1", "u", "u^2", "T5", "M3"];
  log(`[4] P0 -- posto de B_d = p^i*{1,u,u^2,T5} e de A_d = p^i*{1,u,u^2,T5,M3}, 120 primos, ANTES de ajustar y`);
  const linhasP0 = [];
  for (let d = 0; d <= 5; d++) {
    const B = pts.map((x) => linha(x, d, BASE)), A = pts.map((x) => linha(x, d, NOVA));
    const rB = posto(B), rA = posto(A);
    const kern = ajustar(A, pts.map(() => 0n)).nucleo;
    const nomes = nomesColunas(d, NOVA);
    const kstr = kern.map((v) => v.map((f, j) => (f.n === 0n ? null : `${fracStr(f)}*${nomes[j]}`)).filter(Boolean).join(" + ")).join(" ; ");
    log(`    d=${d}: posto(B)=${rB} (esperado ${4 * (d + 1)}), posto(A)=${rA} (cheio=${5 * (d + 1)}), acrescimo=${rA - rB} de ${d + 1}; nucleo(A): ${kern.length ? kstr : "vazio"}`);
    linhasP0.push([d, rB, rA, rA - rB, kern.length].join(","));
  }
  fs.writeFileSync(path.join(saida, "p0_posto.csv"), "d,postoB,postoA,acrescimo,dim_nucleoA\n" + linhasP0.join("\n") + "\n");

  // ---- [5] ajuste de c4 em N_d, controles positivos, sensibilidade ----
  const linhasAj = [];
  const rodar = (rotulo, conj, ycol, gens, d) => {
    const A = conj.map((x) => linha(x, d, gens)), y = conj.map(ycol);
    const r = ajustar(A, y);
    linhasAj.push([rotulo, d, r.parametros, r.equacoes, r.excesso, r.postoA, r.postoAug, r.excessoSobrePosto, r.veredito].join(","));
    return r;
  };
  const fechou = [];
  log(`[5] ajuste exato de y = c4(Gamma_p) em N_d (120 primos)`);
  for (let d = 0; d <= 5; d++) {
    const r = rodar("c4", pts, (x) => x.c4, NOVA, d);
    log(`    d=${d}: parametros=${r.parametros} equacoes=${r.equacoes} excesso=${r.excesso} posto(A)=${r.postoA} posto([A|y])=${r.postoAug} equacoes-posto=${r.excessoSobrePosto} -> ${r.veredito}`);
    if (r.veredito === "FECHA") fechou.push({ rotulo: "c4", d, gens: NOVA, sol: r.solucao, y: (x) => x.c4 });
  }
  const p101 = pts.filter((x) => x.p >= 101);
  log(`[5s] sensibilidade so p>=101 (${p101.length} primos): ` + [0, 1, 2, 3, 4, 5].map((d) => `d=${d}:${rodar("c4_p>=101", p101, (x) => x.c4, NOVA, d).veredito}`).join(" "));
  log(`[6] controle positivo 1: y = c3(Gamma_p) em N_d`);
  for (let d = 0; d <= 5; d++) {
    const r = rodar("controle_c3", pts, (x) => x.c3, NOVA, d);
    let extra = "";
    if (r.veredito === "FECHA") {
      const nomes = nomesColunas(d, NOVA);
      extra = " coef: " + r.solucao.map((f, j) => (f.n === 0n ? null : `${fracStr(f)}*${nomes[j]}`)).filter(Boolean).join(" + ");
      const m3nulos = r.solucao.every((f, j) => !nomes[j].endsWith("M3") || f.n === 0n);
      extra += ` | coeficientes de p^i*M3 todos nulos: ${m3nulos}`;
      fechou.push({ rotulo: "controle_c3", d, gens: NOVA, sol: r.solucao, y: (x) => x.c3 });
    }
    log(`    d=${d}: posto(A)=${r.postoA} posto([A|y])=${r.postoAug} excesso=${r.excesso} -> ${r.veredito}${extra}`);
  }
  log(`    esperado em d=3: p^3/3072 - 9p^2/512 + 433p/1536 - 1193/1024 + up/256 - 19u/256 + 5*T5/1024 (S_512/3072)`);
  log(`[7] controle positivo 2: y_plant = p*M3 - 5u + T5`);
  const plant = (x) => BigInt(x.p) * x.M3 - 5n * BigInt(x.u) + x.T5;
  for (let d = 0; d <= 5; d++) {
    const r = rodar("controle_plantado", pts, plant, NOVA, d);
    let extra = "";
    if (r.veredito === "FECHA") { const nomes = nomesColunas(d, NOVA); extra = " coef: " + r.solucao.map((f, j) => (f.n === 0n ? null : `${fracStr(f)}*${nomes[j]}`)).filter(Boolean).join(" + "); fechou.push({ rotulo: "controle_plantado", d, gens: NOVA, sol: r.solucao, y: plant }); }
    log(`    d=${d}: -> ${r.veredito}${extra}`);
  }
  fs.writeFileSync(path.join(saida, "ajuste_t223.csv"), "y,d,parametros,equacoes,excesso,postoA,postoAug,equacoes_menos_posto,veredito\n" + linhasAj.join("\n") + "\n");

  // ---- [8] nulos ----
  const linhasNulo = [];
  log(`[8] controle nulo 1 (c4 embaralhado entre primos) e nulo 2 (coluna M3 embaralhada), ${nseeds} seeds`);
  for (let d = 0; d <= 5; d++) {
    let f1 = 0, f2 = 0;
    for (let s = 1; s <= nseeds; s++) {
      const yb = embaralhar(pts.map((x) => x.c4), s);
      const A = pts.map((x) => linha(x, d, NOVA));
      if (ajustar(A, yb).veredito === "FECHA") f1++;
      const m3b = embaralhar(pts.map((x) => x.M3), 1000 + s);
      const pts2 = pts.map((x, i) => ({ ...x, M3: m3b[i] }));
      if (ajustar(pts2.map((x) => linha(x, d, NOVA)), pts.map((x) => x.c4)).veredito === "FECHA") f2++;
    }
    log(`    d=${d}: nulo1 fecham ${f1}/${nseeds}; nulo2 fecham ${f2}/${nseeds}`);
    linhasNulo.push([d, nseeds, f1, f2].join(","));
  }
  fs.writeFileSync(path.join(saida, "nulo_t223.csv"), "d,seeds,nulo1_c4_embaralhado_fecham,nulo2_M3_embaralhado_fecham\n" + linhasNulo.join("\n") + "\n");

  // ---- [9] gate das formas que fecharam ----
  log(`[9] gate em q composto para as formas que FECHARAM (${fechou.length})`);
  const linhasGate = [];
  for (const f of fechou) {
    let vale = 0, av = 0; const falhas = [];
    for (const x of gq) {
      if (x.reps.length === 0) continue; av++;
      const alvo = f.y({ ...x, u: x.reps[0].u });
      const okAlguma = x.reps.some((rp) => { const v = avaliar(f.sol, linha({ ...x, u: rp.u }, f.d, f.gens)); return v.d === 1n && v.n === (f.rotulo === "controle_plantado" ? f.y({ ...x, u: rp.u }) : alvo); });
      if (okAlguma) vale++; else if (falhas.length < 5) falhas.push(x.p);
    }
    const veredito = av >= 5 && vale === av ? "IDENTIDADE FORMAL VAZIA" : "nao e identidade formal";
    log(`    ${f.rotulo} d=${f.d}: vale em ${vale}/${av} q avaliaveis; primeiras falhas ${falhas.join(",")} -> ${veredito}`);
    linhasGate.push([f.rotulo, f.d, av, vale, `"${falhas.join(" ")}"`, veredito].join(","));
  }
  if (!fechou.some((f) => f.rotulo === "c4")) log(`    c4: nenhuma forma fechou em d=0..5; nao ha forma de c4 a avaliar no gate`);
  fs.writeFileSync(path.join(saida, "gate_formas_t223.csv"), "forma,d,avaliaveis,vale,primeiras_falhas,veredito\n" + linhasGate.join("\n") + "\n");
  log(`[fim] parede ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  fs.writeFileSync(path.join(saida, "saida-t223.txt"), out.join("\n") + "\n");
}

module.exports = { jacobi, tabelaChi, tabelaA, invariantes, representacoes, contarGamma, conferenciasInternas, linha, principal };

if (require.main === module) principal(process.argv.slice(2));

## research/tarefas/T-223/outbox/codigo/ajuste.js

#!/usr/bin/env node
// research-meta
// id: T-222.codigo.ajuste-js
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-4), T-222
// /research-meta
//
// T-222 -- algebra linear EXATA sobre Q (BigInt), sem ponto flutuante.
// Eliminacao de Gauss-Jordan livre de fracoes: cada linha e mantida inteira e dividida pelo
// mdc de suas entradas apos cada passo. Posto exato, consistencia de A x = y, solucao
// particular (variaveis livres = 0) como racionais, e base do nucleo de A (colinearidades).
//
// Veredito (bundle/instrucoes.md secao 3):
//   FECHA          sse posto(A) = posto([A|y]) e excesso = equacoes - parametros >= 10
//   NAO FECHA      sse posto([A|y]) > posto(A)
//   INDETERMINADO  consistente com excesso < 10

"use strict";

function babs(a) { return a < 0n ? -a : a; }
function bgcd(a, b) { a = babs(a); b = babs(b); while (b) { [a, b] = [b, a % b]; } return a; }

function normalizarLinha(r) {
  let g = 0n;
  for (const v of r) { if (v !== 0n) { g = bgcd(g, v); if (g === 1n) break; } }
  if (g > 1n) for (let i = 0; i < r.length; i++) r[i] /= g;
}

// reduz M (array de linhas BigInt) in-place ate forma escalonada reduzida (pivos nao unitarios)
// considerando so as primeiras `ncols` colunas para escolher pivo. Devolve lista de colunas-pivo.
function reduzir(M, ncols) {
  const piv = [];
  let r = 0;
  for (let c = 0; c < ncols && r < M.length; c++) {
    let k = -1;
    for (let i = r; i < M.length; i++) if (M[i][c] !== 0n) { k = i; break; }
    if (k < 0) continue;
    [M[r], M[k]] = [M[k], M[r]];
    const pr = M[r];
    for (let i = 0; i < M.length; i++) {
      if (i === r || M[i][c] === 0n) continue;
      const f = M[i][c], p = pr[c];
      const row = M[i];
      for (let j = 0; j < row.length; j++) row[j] = row[j] * p - pr[j] * f;
      normalizarLinha(row);
    }
    normalizarLinha(pr);
    piv.push(c);
    r++;
  }
  return piv;
}

function posto(A) {
  const M = A.map((r) => r.slice());
  return reduzir(M, M[0] ? M[0].length : 0).length;
}

// fracao reduzida
function frac(n, d) {
  if (d < 0n) { n = -n; d = -d; }
  const g = bgcd(n, d) || 1n;
  return { n: n / g, d: d / g };
}
function fracStr(f) { return f.d === 1n ? `${f.n}` : `${f.n}/${f.d}`; }

// ajusta y em A (linhas = equacoes). Devolve posto, consistencia, solucao particular, nucleo.
function ajustar(A, y) {
  const neq = A.length, npar = A[0].length;
  const Aug = A.map((r, i) => r.concat([y[i]]));
  const piv = reduzir(Aug, npar + 1);
  const postoAug = piv.length;
  const pivA = piv.filter((c) => c < npar);
  const postoA = pivA.length;
  const consistente = postoAug === postoA;
  let solucao = null;
  if (consistente) {
    solucao = new Array(npar).fill(null).map(() => frac(0n, 1n));
    pivA.forEach((c, idx) => { solucao[c] = frac(Aug[idx][npar], Aug[idx][c]); });
  }
  // nucleo de A: para cada coluna livre f, x_f = 1, x_c = -R[idx][f]/R[idx][c]
  const M = A.map((r) => r.slice());
  const pv = reduzir(M, npar);
  const livres = [];
  for (let c = 0; c < npar; c++) if (!pv.includes(c)) livres.push(c);
  const nucleo = livres.map((f) => {
    const v = new Array(npar).fill(null).map(() => frac(0n, 1n));
    v[f] = frac(1n, 1n);
    pv.forEach((c, idx) => { v[c] = frac(-M[idx][f], M[idx][c]); });
    return v;
  });
  const excesso = neq - npar;
  let veredito;
  if (!consistente) veredito = "NAO FECHA";
  else if (excesso >= 10) veredito = "FECHA";
  else veredito = "INDETERMINADO";
  return { equacoes: neq, parametros: npar, excesso, excessoSobrePosto: neq - postoA, postoA,
    postoAug, consistente, veredito, solucao, nucleo, livres };
}

// avalia sum_j x_j * col_j como fracao
function avaliar(solucao, linha) {
  let n = 0n, d = 1n;
  for (let j = 0; j < solucao.length; j++) {
    const s = solucao[j]; if (s.n === 0n) continue;
    n = n * s.d + s.n * linha[j] * d; d = d * s.d;
    const g = bgcd(n, d) || 1n; n /= g; d /= g;
  }
  return frac(n, d);
}

module.exports = { ajustar, posto, avaliar, frac, fracStr, reduzir };

if (require.main === module) {
  // autoteste: y = 21 + 14x - x^2 sobre x = 1..15, base {1,x,x^2,x^3} -> FECHA (excesso 11)
  const A = [], y = [];
  for (let x = 1n; x <= 15n; x++) { A.push([1n, x, x * x, x * x * x]); y.push(21n + 14n * x - x * x); }
  const r = ajustar(A, y);
  console.log(r.veredito, r.postoA, r.solucao.map(fracStr).join(" "), "(esperado FECHA 4 21 14 -1 0)");
  const y2 = y.slice(); y2[5] += 1n;
  console.log(ajustar(A, y2).veredito, "(esperado NAO FECHA)");
}

## research/tarefas/T-223/outbox/tabelas/contagens_t223.csv

p,u,S,c3G,c4G,T5,M3
5,-3,0,0,0,-2,24
13,5,2,0,0,-26,-616
17,-15,3,0,0,-54,1272
29,21,6,0,0,-202,408
37,-35,8,0,0,158,4120
41,9,9,5,0,194,-1800
53,45,12,20,0,238,-10728
61,-11,14,20,0,-554,1432
73,-55,17,40,0,-158,29432
89,-39,21,100,0,-718,-2568
97,65,23,180,70,474,-22024
101,-99,24,144,0,-1570,49176
109,-91,26,220,70,1990,20888
113,-15,27,275,105,938,-30984
137,105,33,585,420,-1630,-73992
149,-51,36,700,420,-306,93720
157,85,38,900,700,-3146,-112232
173,165,42,1320,1470,2822,-73320
181,-19,44,1404,1310,2414,89624
193,-95,47,1660,1470,-2886,3064
197,-195,48,1720,1470,-1090,61464
229,221,56,3240,4900,1630,-255976
233,105,57,3320,4620,898,-41736
241,209,59,3760,5600,-4822,-84232
257,-255,63,4195,5355,-774,167928
269,69,66,5220,8820,2790,-162408
277,-115,68,5540,8890,1870,46616
281,-231,69,5660,8400,-3342,565752
293,285,72,7040,13770,-5218,-534504
313,25,77,8365,16520,-2158,-322568
317,-75,78,8640,17430,7382,114072
337,-175,83,10355,21035,3338,-55048
349,-299,86,11440,23870,6518,416152
353,225,87,12575,30975,11226,-368136
373,-275,92,14140,31290,-6354,816664
389,189,96,16840,44100,-8834,-595944
397,325,98,18140,49840,-9882,-588392
401,-399,99,17744,43680,13130,953592
409,-391,101,18845,46760,-910,131576
421,29,104,21360,60130,4638,26648
433,145,107,23440,68460,-9494,80632
449,-351,111,25460,72030,442,244728
457,425,113,28245,92960,-1566,-474376
461,261,114,28684,92106,-10586,-242280
509,-459,126,37700,124530,12950,1453464
521,-279,129,40809,139020,-10974,546552
541,341,134,47244,182756,-202,-1201768
557,165,138,51200,198030,-20858,737688
569,-231,141,53905,206640,-7022,1491960
577,-575,143,55475,206465,-23238,973816
593,465,147,62975,272895,13834,-2410248
601,-551,149,63260,253400,5938,1168888
613,-35,152,68480,293090,2526,-309224
617,105,153,70280,308700,19202,529656
641,609,159,80140,377370,-6278,-2191368
653,-315,162,82580,371280,6758,1766808
661,589,164,87940,425250,-11058,-1524200
673,385,167,92540,453810,21274,50680
677,-675,168,91360,414960,-8930,2666520
701,-651,174,101980,485850,4694,2749848
709,-259,176,106560,522970,-24642,1058840
733,725,182,121000,660590,3318,-353896
757,-595,188,129620,679000,-2898,1048088
761,-39,189,133309,721056,-14766,-495624
769,481,191,139300,788130,7674,-1259528
773,-195,192,139360,758730,-27394,-767976
797,-555,198,151980,838530,-38858,424344
809,-759,201,158805,891240,14274,2418936
821,429,204,169980,1030050,23534,-907752
829,629,206,175540,1077510,-12074,-2943592
853,205,212,190140,1181320,-2418,-596456
857,825,213,195105,1258320,37682,-1679880
877,805,218,209060,1375570,12998,-32360
881,369,219,210195,1351575,-49494,104184
929,129,231,246500,1670970,-8166,685560
937,-215,233,252120,1715820,55106,-968456
941,741,234,258524,1815450,-16378,-1234536
953,-615,237,263905,1797600,20498,3513336
977,945,243,290360,2125620,-50038,-2361096
997,925,248,309080,2322950,28510,-5648360
1009,-559,251,314600,2278780,-3030,1181432
1013,45,252,321060,2392740,52654,-397800
1021,-779,254,325184,2362836,-39274,6440344
1033,-1015,257,336200,2459940,-27614,7307000
1049,-999,261,352780,2641380,18930,479736
1061,861,264,372784,2971416,-5986,-5603304
1069,-731,266,375120,2895900,50310,4504
1093,1085,272,408800,3373560,-22210,-4071400
1097,585,273,411520,3377220,34658,-1084680
1109,141,276,423420,3474660,28046,1949208
1117,-235,278,430900,3514560,-29066,4235672
1129,329,281,447525,3739680,-53246,-3289864
1153,1025,287,480655,4196955,40570,-4474888
1181,-1131,294,507040,4319700,32182,5124504
1193,-855,297,524080,4534740,-6078,-997128
1201,49,299,539295,4801475,36586,-4680968
1213,245,302,556940,5045040,69718,-3103336
1217,705,303,564095,5143425,-52806,-7171080
1229,1221,306,583720,5435850,-24666,-2669160
1237,-1075,308,584260,5219410,-46578,4322840
1249,-799,311,603635,5513655,58714,7571960
1277,-1035,318,644560,5985840,15254,697752
1289,1161,321,673880,6573540,-41694,-8761608
1297,-1295,323,674520,6334860,-7990,3814648
1301,-51,324,687380,6642930,41294,4849176
1321,-1271,329,713385,6827380,-48702,8923384
1361,561,339,791224,8076096,-36854,360696
1373,1365,342,817400,8565390,80246,-9295464
1381,-931,344,819400,8304100,27870,4438040
1409,-159,351,875420,9186870,44666,450552
1429,-371,356,911940,9637810,-85554,-5904872
1433,1305,357,929340,10121580,-13966,-9934344
1453,-1435,362,953420,10093580,-82426,8837528
1481,969,369,1025280,11533200,96994,-11179272
1489,689,371,1039840,11672920,-41334,-5400328
1493,-1395,372,1036700,11356800,35086,14937624
1549,901,386,1173280,13749610,-44570,-5853800
1553,-495,387,1173875,13529475,-92470,-1651464
1597,-715,398,1277000,15149190,-11818,10382744
1601,-1599,399,1281439,15087051,18746,14449656

## research/tarefas/T-223/outbox/tabelas/gate_m3.csv

q,S,c3G,c4G,T5,M3,c4_recontado,representacoes
9,3,0,0,24,0,1,"3^2+0^2:u=9"
21,2,0,0,-14,0,1,""
25,15,125,0,2422,-15000,1,"3^2+4^2:u=-7 5^2+0^2:u=25"
33,3,0,0,62,0,1,""
45,0,0,0,-48,0,1,"3^2+6^2:u=-27"
49,35,3430,12005,34836,-768320,1,"7^2+0^2:u=49"
57,5,0,0,-10,0,1,""
65,9,5,0,166,14784,1,"1^2+8^2:u=-63 7^2+4^2:u=33"
69,6,0,0,98,0,1,""
77,12,20,0,-950,0,1,""
81,27,0,0,19032,0,1,"9^2+0^2:u=81"
85,12,20,0,282,-30528,1,"7^2+6^2:u=13 9^2+2^2:u=77"
93,8,0,0,218,0,1,""
105,3,0,0,194,0,1,""
117,6,0,0,-840,0,1,"9^2+6^2:u=45"
121,99,111804,1844766,864784,-67465728,1,"11^2+0^2:u=121"
125,0,0,0,-47378,9375000,1,"5^2+10^2:u=-75 11^2+2^2:u=117"
129,11,0,0,30,0,1,""
133,22,140,70,2082,0,1,""
141,12,0,0,-438,0,1,""
145,21,45,0,822,-9792,1,"1^2+12^2:u=-143 9^2+8^2:u=17"
153,9,0,0,-1668,0,1,"3^2+12^2:u=-135"
161,27,230,105,-866,0,1,""
165,6,0,0,62,0,1,""
169,143,362505,9425130,2662254,-314171000,1,"5^2+12^2:u=-119 13^2+0^2:u=169"
177,15,0,0,782,0,1,""
185,27,145,0,-194,-98880,1,"11^2+8^2:u=57 13^2+4^2:u=153"
189,18,0,0,-22494,0,1,""
201,17,0,0,-58,0,1,""
205,30,144,0,-270,43200,1,"3^2+14^2:u=-187 13^2+6^2:u=133"
209,39,880,840,-1874,0,1,""
213,18,0,0,-590,0,1,""
217,37,560,280,-3786,0,1,""
221,42,1080,1050,2562,783552,1,"5^2+14^2:u=-171 11^2+10^2:u=21"
225,45,0,0,69072,0,1,"9^2+12^2:u=-63 15^2+0^2:u=225"
237,20,0,0,810,0,1,""
245,0,0,0,-109028,18439680,1,"7^2+14^2:u=-147"
249,21,0,0,-74,0,1,""
253,48,1660,1890,1338,0,1,""
261,18,0,0,-5880,0,1,"15^2+6^2:u=189"
265,39,265,0,-306,257472,1,"3^2+16^2:u=-247 11^2+12^2:u=-23"
273,13,0,0,1354,0,1,""
285,12,0,0,470,0,1,""
289,255,2235415,114006165,15484906,-3437724360,1,"15^2+8^2:u=161 17^2+0^2:u=289"
297,27,0,0,24270,0,1,""
301,52,1560,1260,3242,0,1,""
305,45,509,0,2134,-34368,1,"7^2+16^2:u=-207 17^2+4^2:u=273"
309,26,0,0,1170,0,1,""
321,27,0,0,990,0,1,""
325,30,0,0,-91778,-9240000,1,"1^2+18^2:u=-323 15^2+10^2:u=125 17^2+6^2:u=253"
329,57,2100,2100,18150,0,1,""
333,24,0,0,3696,0,1,"3^2+18^2:u=-315"
341,66,4288,6846,4594,0,1,""
345,15,0,0,242,0,1,""
357,18,0,0,2430,0,1,""
361,323,4664120,310163980,31728648,-9074511872,0,"19^2+0^2:u=361"
365,54,920,0,1042,-706368,1,"13^2+14^2:u=-27 19^2+2^2:u=357"
369,27,0,0,4596,0,1,"15^2+12^2:u=81"
377,75,6805,13560,8318,251328,1,"11^2+16^2:u=-135 19^2+4^2:u=345"
381,32,0,0,-1158,0,1,""
385,33,60,0,3450,0,1,""
393,33,0,0,2950,0,1,""
405,0,0,0,-59376,0,1,"9^2+18^2:u=-243"
413,72,3920,3570,-18470,0,1,""
417,35,0,0,958,0,1,""
425,45,0,0,-175678,19080000,1,"5^2+20^2:u=-375 13^2+16^2:u=-87 19^2+8^2:u=297"
429,24,0,0,-730,0,1,""
437,90,11980,27510,-1646,0,1,""
441,105,0,0,961818,0,1,"21^2+0^2:u=441"
445,66,1560,0,2850,61632,1,"11^2+18^2:u=-203 21^2+2^2:u=437"
453,38,0,0,-1054,0,1,""
465,21,0,0,74,0,1,""
469,82,5900,7000,8370,0,1,""
473,93,11820,24780,-2666,0,1,""
477,36,0,0,5568,0,1,"21^2+6^2:u=405"
481,97,13765,29540,-3898,2537920,1,"9^2+20^2:u=-319 15^2+16^2:u=-31"
485,72,1740,0,-662,528576,1,"1^2+22^2:u=-483 17^2+14^2:u=93"
489,41,0,0,-2714,0,1,""
493,102,16640,39060,15698,-518976,1,"3^2+22^2:u=-475 13^2+18^2:u=-155"
497,87,7090,9345,25262,0,1,""
501,42,0,0,594,0,1,""
505,75,2385,0,5502,-1180224,1,"19^2+12^2:u=217 21^2+8^2:u=377"
513,45,0,0,-45498,0,1,""
517,102,15480,34230,-18462,0,1,""
525,30,0,0,-81078,0,1,""
529,483,16182110,1674848385,107335684,-47013288000,0,"23^2+0^2:u=529"
533,108,19720,50940,-4966,-1108800,1,"7^2+22^2:u=-435 23^2+2^2:u=525"
537,45,0,0,-2730,0,1,""
545,81,2885,0,-5114,-501312,1,"17^2+16^2:u=33 23^2+4^2:u=513"
549,42,0,0,-15960,0,1,"15^2+18^2:u=-99"
553,97,9540,12180,-17338,0,1,""
561,33,0,0,-1654,0,1,""
565,84,3000,0,-1926,743616,1,"9^2+22^2:u=-403 23^2+6^2:u=493"
573,48,0,0,1338,0,1,""
581,102,11200,16170,10466,0,1,""
585,27,0,0,3408,0,1,"3^2+24^2:u=-567 21^2+12^2:u=297"
589,124,31820,101500,-7542,0,1,""
597,50,0,0,306,0,1,""
605,0,0,0,-2632600,1619177472,1,"11^2+22^2:u=-363"
609,33,0,0,7642,0,1,""
621,54,0,0,24594,0,1,""
625,375,1953125,0,40875622,-5859375000,0,"7^2+24^2:u=-527 15^2+20^2:u=-175 25^2+0^2:u=625"
629,132,39780,148050,-7750,-5240640,1,"23^2+10^2:u=429 25^2+2^2:u=621"
633,53,0,0,3894,0,1,""
637,70,0,0,-1261116,-473285120,1,"21^2+14^2:u=245"
645,30,0,0,926,0,1,""
649,129,31540,91980,20742,0,1,""
657,51,0,0,-5484,0,1,"9^2+24^2:u=-495"
665,63,400,0,-5198,0,1,""
669,56,0,0,-486,0,1,""
681,57,0,0,294,0,1,""
685,102,4920,0,5970,1775808,1,"3^2+26^2:u=-667 19^2+18^2:u=37"
689,141,44405,154980,-5930,-6608448,1,"17^2+20^2:u=-111 25^2+8^2:u=561"
693,36,0,0,-26940,0,1,""
697,147,52040,188160,-9826,2289600,1,"11^2+24^2:u=-455 21^2+16^2:u=185"
705,33,0,0,2426,0,1,""
713,153,61300,248220,4966,0,1,""
717,60,0,0,-1142,0,1,""
721,127,21210,35385,-26098,0,1,""
725,90,0,0,-595378,6120000,1,"7^2+26^2:u=-627 23^2+14^2:u=333 25^2+10^2:u=525"
729,243,0,0,14290584,0,1,"27^2+0^2:u=729"
737,147,46360,149100,-7682,0,1,""
741,46,0,0,2942,0,1,""
745,111,6905,0,2094,-2249280,1,"13^2+24^2:u=-407 27^2+4^2:u=713"
749,132,23820,41580,-20118,0,1,""
753,63,0,0,2638,0,1,""
765,36,0,0,6180,0,1,"21^2+18^2:u=117 27^2+6^2:u=693"
777,43,0,0,-3102,0,1,""
781,156,55268,185766,-25590,0,1,""
785,117,7565,0,10678,2693568,1,"1^2+28^2:u=-783 23^2+16^2:u=273"
789,66,0,0,7922,0,1,""
793,163,67205,258580,22174,882112,1,"3^2+28^2:u=-775 27^2+8^2:u=665"
801,63,0,0,-20892,0,1,"15^2+24^2:u=-351"
805,78,840,0,3870,0,1,""
813,68,0,0,-8086,0,1,""
817,175,90560,410620,6798,0,1,""
825,45,0,0,87222,0,1,""
833,105,0,0,-2413400,977303040,1,"7^2+28^2:u=-735"
837,72,0,0,94794,0,1,""
841,783,71337825,12412781550,462315358,-335641613112,0,"21^2+20^2:u=41 29^2+0^2:u=841"
845,0,0,0,-8067218,7540104000,1,"13^2+26^2:u=-507 19^2+22^2:u=-123 29^2+2^2:u=837"
849,71,0,0,-6610,0,1,""
861,48,0,0,-4010,0,1,""
865,129,9765,0,-7098,1759680,1,"9^2+28^2:u=-703 17^2+24^2:u=-287"
869,174,76920,294420,19906,0,1,""
873,69,0,0,11148,0,1,"27^2+12^2:u=585"
885,42,0,0,-946,0,1,""
889,157,40200,86520,48470,0,1,""
893,192,119980,599760,37114,0,1,""
897,57,0,0,-262,0,1,""
901,192,114260,515130,-11766,13646016,1,"1^2+30^2:u=-899 15^2+26^2:u=-451"
905,135,12025,0,-5810,-2150976,1,"11^2+28^2:u=-663 29^2+8^2:u=777"
909,72,0,0,-44112,0,1,"3^2+30^2:u=-891"
913,183,89240,351960,-9618,0,1,""
917,162,43540,89460,-78478,0,1,""
921,77,0,0,214,0,1,""
925,120,0,0,328822,61800000,1,"5^2+30^2:u=-875 21^2+22^2:u=-43 27^2+14^2:u=533"
933,78,0,0,4674,0,1,""
945,27,0,0,68658,0,1,""
949,196,115700,515550,8890,18130112,1,"7^2+30^2:u=-851 25^2+18^2:u=301"
957,60,0,0,-6538,0,1,""
961,899,108856314,21934547271,701575164,-587920856768,0,"31^2+0^2:u=961"
965,144,14940,0,10186,-73536,1,"17^2+26^2:u=-387 31^2+2^2:u=957"
969,63,0,0,5186,0,1,""
973,172,52360,118580,-15926,0,1,""
981,78,0,0,51864,0,1,"9^2+30^2:u=-819"
985,147,16305,0,4830,-1475136,1,"27^2+16^2:u=473 29^2+12^2:u=697"
989,216,174960,1000650,-2150,0,1,""
993,83,0,0,1790,0,1,""
1001,123,9100,6720,36802,0,1,""

## research/tarefas/T-223/outbox/tabelas/ajuste_t223.csv

y,d,parametros,equacoes,excesso,postoA,postoAug,equacoes_menos_posto,veredito
c4,0,5,120,115,5,6,115,NAO FECHA
c4,1,10,120,110,10,11,110,NAO FECHA
c4,2,15,120,105,15,16,105,NAO FECHA
c4,3,20,120,100,20,21,100,NAO FECHA
c4,4,25,120,95,25,26,95,NAO FECHA
c4,5,30,120,90,30,31,90,NAO FECHA
c4_p>=101,0,5,109,104,5,6,104,NAO FECHA
c4_p>=101,1,10,109,99,10,11,99,NAO FECHA
c4_p>=101,2,15,109,94,15,16,94,NAO FECHA
c4_p>=101,3,20,109,89,20,21,89,NAO FECHA
c4_p>=101,4,25,109,84,25,26,84,NAO FECHA
c4_p>=101,5,30,109,79,30,31,79,NAO FECHA
controle_c3,0,5,120,115,5,6,115,NAO FECHA
controle_c3,1,10,120,110,10,11,110,NAO FECHA
controle_c3,2,15,120,105,15,16,105,NAO FECHA
controle_c3,3,20,120,100,20,20,100,FECHA
controle_c3,4,25,120,95,25,25,95,FECHA
controle_c3,5,30,120,90,30,30,90,FECHA
controle_plantado,0,5,120,115,5,6,115,NAO FECHA
controle_plantado,1,10,120,110,10,10,110,FECHA
controle_plantado,2,15,120,105,15,15,105,FECHA
controle_plantado,3,20,120,100,20,20,100,FECHA
controle_plantado,4,25,120,95,25,25,95,FECHA
controle_plantado,5,30,120,90,30,30,90,FECHA

## research/tarefas/T-223/outbox/tabelas/p0_posto.csv

d,postoB,postoA,acrescimo,dim_nucleoA
0,4,5,1,0
1,8,10,2,0
2,12,15,3,0
3,16,20,4,0
4,20,25,5,0
5,24,30,6,0

## research/tarefas/T-223/outbox/tabelas/nulo_t223.csv

d,seeds,nulo1_c4_embaralhado_fecham,nulo2_M3_embaralhado_fecham
0,20,0,0
1,20,0,0
2,20,0,0
3,20,0,0
4,20,0,0
5,20,0,0

## research/tarefas/T-223/outbox/tabelas/gate_formas_t223.csv

forma,d,avaliaveis,vale,primeiras_falhas,veredito
controle_c3,3,72,0,"9 25 45 49 65",nao e identidade formal
controle_c3,4,72,0,"9 25 45 49 65",nao e identidade formal
controle_c3,5,72,0,"9 25 45 49 65",nao e identidade formal
controle_plantado,1,72,72,"",IDENTIDADE FORMAL VAZIA
controle_plantado,2,72,72,"",IDENTIDADE FORMAL VAZIA
controle_plantado,3,72,72,"",IDENTIDADE FORMAL VAZIA
controle_plantado,4,72,72,"",IDENTIDADE FORMAL VAZIA
controle_plantado,5,72,72,"",IDENTIDADE FORMAL VAZIA

## research/tarefas/T-223/outbox/tabelas/saida-t223.txt

# T-223 t223.js -- primos p=1 mod 4 em [5,1601]: 120; compostos q=1 mod 4 em [9,1001]: 170
[1] T-222 c4cpp_primos.csv: 120 linhas; gate_contagens.csv: 170; c4cpp_compostos.csv: 170
[G1] lista de 120 primos igual a de T-222: OK
[I] conferencias internas de a_x e M3 sobre x=2..p-1 nos 120 primos: Hasse falhas=0; a_x=2 mod 4 falhas=0; simetria s(x)=s(1/x)=s(1-x) falhas=0
[G2] recontagem propria (S, c3, c4, T5) contra c4cpp_primos.csv de T-222: 120/120 iguais
[G3] 3072*c3 = S_512 (u, T5 proprios): 120/120
[G4] c4(Gamma_97)=70 e c4=0 para p<97 (10 primos): OK
    amostra p:u:T5:M3:c4 -> 97:65:474:-22024:70  101:-99:-1570:49176:0  109:-91:1990:20888:70  197:-195:-1090:61464:1470  401:-399:13130:953592:43680  1009:-559:-3030:1181432:2278780  1601:-1599:18746:14449656:15087051
[GT] ground truth e conferencias internas: PASSOU
[3] gate: 170 q compostos; |S_q| e T5(q) proprios em todos os 170; c3, c4 recontados por implementacao propria nos 165 q com |S_q| <= 260, herdados de T-222 (JS=C++) nos 5 restantes; divergencias: 0; avaliaveis (com representacao): 72
[4] P0 -- posto de B_d = p^i*{1,u,u^2,T5} e de A_d = p^i*{1,u,u^2,T5,M3}, 120 primos, ANTES de ajustar y
    d=0: posto(B)=4 (esperado 4), posto(A)=5 (cheio=5), acrescimo=1 de 1; nucleo(A): vazio
    d=1: posto(B)=8 (esperado 8), posto(A)=10 (cheio=10), acrescimo=2 de 2; nucleo(A): vazio
    d=2: posto(B)=12 (esperado 12), posto(A)=15 (cheio=15), acrescimo=3 de 3; nucleo(A): vazio
    d=3: posto(B)=16 (esperado 16), posto(A)=20 (cheio=20), acrescimo=4 de 4; nucleo(A): vazio
    d=4: posto(B)=20 (esperado 20), posto(A)=25 (cheio=25), acrescimo=5 de 5; nucleo(A): vazio
    d=5: posto(B)=24 (esperado 24), posto(A)=30 (cheio=30), acrescimo=6 de 6; nucleo(A): vazio
[5] ajuste exato de y = c4(Gamma_p) em N_d (120 primos)
    d=0: parametros=5 equacoes=120 excesso=115 posto(A)=5 posto([A|y])=6 equacoes-posto=115 -> NAO FECHA
    d=1: parametros=10 equacoes=120 excesso=110 posto(A)=10 posto([A|y])=11 equacoes-posto=110 -> NAO FECHA
    d=2: parametros=15 equacoes=120 excesso=105 posto(A)=15 posto([A|y])=16 equacoes-posto=105 -> NAO FECHA
    d=3: parametros=20 equacoes=120 excesso=100 posto(A)=20 posto([A|y])=21 equacoes-posto=100 -> NAO FECHA
    d=4: parametros=25 equacoes=120 excesso=95 posto(A)=25 posto([A|y])=26 equacoes-posto=95 -> NAO FECHA
    d=5: parametros=30 equacoes=120 excesso=90 posto(A)=30 posto([A|y])=31 equacoes-posto=90 -> NAO FECHA
[5s] sensibilidade so p>=101 (109 primos): d=0:NAO FECHA d=1:NAO FECHA d=2:NAO FECHA d=3:NAO FECHA d=4:NAO FECHA d=5:NAO FECHA
[6] controle positivo 1: y = c3(Gamma_p) em N_d
    d=0: posto(A)=5 posto([A|y])=6 excesso=115 -> NAO FECHA
    d=1: posto(A)=10 posto([A|y])=11 excesso=110 -> NAO FECHA
    d=2: posto(A)=15 posto([A|y])=16 excesso=105 -> NAO FECHA
    d=3: posto(A)=20 posto([A|y])=20 excesso=100 -> FECHA coef: -1193/1024*1 + -19/256*u + 5/1024*T5 + 433/1536*p^1*1 + 1/256*p^1*u + -9/512*p^2*1 + 1/3072*p^3*1 | coeficientes de p^i*M3 todos nulos: true
    d=4: posto(A)=25 posto([A|y])=25 excesso=95 -> FECHA coef: -1193/1024*1 + -19/256*u + 5/1024*T5 + 433/1536*p^1*1 + 1/256*p^1*u + -9/512*p^2*1 + 1/3072*p^3*1 | coeficientes de p^i*M3 todos nulos: true
    d=5: posto(A)=30 posto([A|y])=30 excesso=90 -> FECHA coef: -1193/1024*1 + -19/256*u + 5/1024*T5 + 433/1536*p^1*1 + 1/256*p^1*u + -9/512*p^2*1 + 1/3072*p^3*1 | coeficientes de p^i*M3 todos nulos: true
    esperado em d=3: p^3/3072 - 9p^2/512 + 433p/1536 - 1193/1024 + up/256 - 19u/256 + 5*T5/1024 (S_512/3072)
[7] controle positivo 2: y_plant = p*M3 - 5u + T5
    d=0: -> NAO FECHA
    d=1: -> FECHA coef: -5*u + 1*T5 + 1*p^1*M3
    d=2: -> FECHA coef: -5*u + 1*T5 + 1*p^1*M3
    d=3: -> FECHA coef: -5*u + 1*T5 + 1*p^1*M3
    d=4: -> FECHA coef: -5*u + 1*T5 + 1*p^1*M3
    d=5: -> FECHA coef: -5*u + 1*T5 + 1*p^1*M3
[8] controle nulo 1 (c4 embaralhado entre primos) e nulo 2 (coluna M3 embaralhada), 20 seeds
    d=0: nulo1 fecham 0/20; nulo2 fecham 0/20
    d=1: nulo1 fecham 0/20; nulo2 fecham 0/20
    d=2: nulo1 fecham 0/20; nulo2 fecham 0/20
    d=3: nulo1 fecham 0/20; nulo2 fecham 0/20
    d=4: nulo1 fecham 0/20; nulo2 fecham 0/20
    d=5: nulo1 fecham 0/20; nulo2 fecham 0/20
[9] gate em q composto para as formas que FECHARAM (8)
    controle_c3 d=3: vale em 0/72 q avaliaveis; primeiras falhas 9,25,45,49,65 -> nao e identidade formal
    controle_c3 d=4: vale em 0/72 q avaliaveis; primeiras falhas 9,25,45,49,65 -> nao e identidade formal
    controle_c3 d=5: vale em 0/72 q avaliaveis; primeiras falhas 9,25,45,49,65 -> nao e identidade formal
    controle_plantado d=1: vale em 72/72 q avaliaveis; primeiras falhas  -> IDENTIDADE FORMAL VAZIA
    controle_plantado d=2: vale em 72/72 q avaliaveis; primeiras falhas  -> IDENTIDADE FORMAL VAZIA
    controle_plantado d=3: vale em 72/72 q avaliaveis; primeiras falhas  -> IDENTIDADE FORMAL VAZIA
    controle_plantado d=4: vale em 72/72 q avaliaveis; primeiras falhas  -> IDENTIDADE FORMAL VAZIA
    controle_plantado d=5: vale em 72/72 q avaliaveis; primeiras falhas  -> IDENTIDADE FORMAL VAZIA
    c4: nenhuma forma fechou em d=0..5; nao ha forma de c4 a avaliar no gate
[fim] parede 20.5 s

## research/tarefas/T-222/outbox/resultado.md

---
id: RES-T-222
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-222
ator: agente-4
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
bundle_id: bundle:f72e6a16-05eb-41b6-a843-8f7842c962f1
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# RES-T-222 — c4(Γ_p) na vizinhança comum de uma aresta de Paley: contagem, fator 60 e módulo M_d

**Estado de execução: `passou`.** Só no sentido do papel §8: a execução satisfez o que foi
pré-registrado e nenhum ramo do critério de morte disparou. Não é hipótese provada nem claim
confirmado. Não promovo nada; a fórmula de `c6` **não** é declarada como resultado.

**Rigor alcançado: R2.** Contagem exata por duas implementações, álgebra linear exata em
racionais, tudo regenerável pelos comandos de `como-regenerar.md`. Sem prova formal.

A hipótese de fundo é de Guilherme Farias Lima (`preparacao_c6_w3_bloqueada.md`, "Hipótese
futura" e "Teste mínimo futuro"). Esta entrega executa os passos 1–2 daquele teste e o filtro
de módulo pedido pela tarefa.

---

## 1. Uma frase

Nos 120 primos `p ≡ 1 mod 4` com `5 ≤ p ≤ 1601`, as duas implementações de `c4(Γ_p)` concordam
em todo `p`; a identidade `60·c6(P_p) = p(p−1)·c4(Γ_p)` confere contra contagem global direta
de 6-cliques em 81 de 81 primos (`p ≤ 1009`); `α(p) = 2u_p` exatamente, logo `α` é colinear com
`u`; e `c4(Γ_p)` **NÃO FECHA** em `M_d` para nenhum `d = 0,1,2,3` — nem na extensão declarada
`d = 4, 5`, que já alcança o termo `p^4`.

Fonte de cada número desta seção: `tabelas/saida-executar.txt`, gerado por
`node codigo/executar.js ...` (comando exato em `como-regenerar.md` §4).

---

## 2. Pré-registro

O pré-registro (definições, hipótese, predições, veredito, controles, ground truth, gate) foi
escrito na etapa 0 e está **congelado por digest** em `bundle/instrucoes.md` §§2–5 (bundle
`bundle:f72e6a16-05eb-41b6-a843-8f7842c962f1`, conferido por `sha256sum -c` antes de
`contexto_pronto`: 47 de 47 arquivos OK). Nada dele foi alterado depois de medir. As predições
do executor, escritas lá antes de rodar, e o desfecho:

| predição (pré-registrada) | medido |
|---|---|
| (a) `α(p) = 2u_p` em todo primo; posto de `M_d` = `4(d+1)` | confirmada: núcleo `α − 2u = 0` em cada `p^i`; posto `4, 8, 12, 16, 20, 24` para `d = 0..5` |
| (b) `d = 0..3` NÃO FECHA, por grau | NÃO FECHA nos quatro; **mas** a extensão `d = 4, 5` também não fecha, então "grau insuficiente" não explica sozinho (§6) |
| (c) fator 60 confere em todo `p` conferido | 81/81 |

---

## 3. Definições usadas (iguais às do bundle, repetidas para leitura)

`χ` = Legendre mod `p` (Jacobi no gate). `P_p`: `x ~ y` sse `χ(x−y) = 1`. `Γ_p` = induzido por
`S_p = {x : χ(x) = χ(x−1) = 1}`. `u_p = A² − B²`, `p = A² + B²`, `A` ímpar, `B` par. `a_x =
−Σ_t χ(t(t−1)(t−x))`, `T5(p) = Σ_{x=2}^{p−1} χ(x)a_x² + (p−3)` (N-001 legado, itens 10–12).
`M_d` = colunas `p^i·g`, `i = 0..d`, `g ∈ {1, u, u², T5, α}`.

### 3.1 `α(p)`: derivação, conferências, e o que não foi lido

**A LMFDB não foi lida: `16.3.c.a` [NÃO LIDO]** (sem rede; AGENTS.md §2.11). O que entra no
ajuste é a forma CM de peso 3, nível 16, caractere `χ_{−4}`, CM por `Q(i)`, por duas rotas:

- **rota H** (caractere de Hecke `ψ((π)) = π²`, condutor `(2)`, nível `4·4 = 16`): para
  `p ≡ 1 mod 4`, `π = A + Bi` com `A` ímpar, `B` par, `α(p) = π² + π̄² = 2(A² − B²)`; para
  `p ≡ 3 mod 4`, `α(p) = 0`;
- **rota E**: coeficiente de `q^n` em `η(4z)^6 = q∏_{m≥1}(1 − q^{4m})^6`, em inteiros exatos.

Conferências impressas por `executar.js` (bloco `[0]` de `tabelas/saida-executar.txt`):

| conferência | resultado |
|---|---|
| H = E em todo primo ímpar `≤ 1601` | 251 de 251, 0 divergências |
| `a(n) = 0` para `n ≡ 3 mod 4`, `n ≤ 1601` | 400 ok, 0 falhas |
| `a(mn) = a(m)a(n)`, `gcd(m,n) = 1`, `m,n ≤ 200`, `mn ≤ 1601` | 4119 ok, 0 falhas |
| Hecke `a(p²) = a(p)² − χ_{−4}(p)p²`, `p` ímpar `≤ 40` | 11 ok, 0 falhas |
| Ramanujan `|a(p)| ≤ 2p` | 251 ok, 0 falhas |

**Limite declarado:** que `η(4z)^6` seja **a** forma rotulada `16.3.c.a` na LMFDB não foi
conferido. Pela definição da rota H, `α(p) = 2u_p` em todo `p ≡ 1 mod 4` **por construção**
(mesma decomposição `p = A² + B²`, `A` ímpar); a rota E confirma isso de forma independente em
120 de 120 primos da faixa (coluna `alpha_E` = `2·u` em `tabelas/c4_gamma.csv`). O
`STATUS_GLOBAL_POS_512.md` congelado já registrava `J(p) = 2u_p` como dependência (§ Riscos,
item 4); o controle CM, nesta base, é redundante com `u`.

---

## 4. Contagem de `c4(Γ_p)` — duas implementações

- **JS** (`codigo/c4gamma.js`): bitsets de vizinhos superiores, interseção recursiva.
- **C++** (`codigo/c4gamma.cpp`): matriz densa; para cada vértice `v`, triângulos dentro de
  `N(v)` por laço triplo; `c4 = Σ_v tri(v)/4`. Recomputa também `|S|`, `c3(Γ)` e `T5`.

**Concordância: 290 de 290 valores de `n`** (120 primos + 170 compostos do gate), em `|S|`,
`c3`, `c4`, `T5` e nas divisibilidades por 4 e 3 do C++ (bloco `[2]`). Tabela completa:
`tabelas/c4_gamma.csv` (colunas `c4G_js`, `c4G_cpp`). Amostra (extraída de
`tabelas/c4_gamma.csv` por `awk`):

| p | \|S\| | c3(Γ) | c4(Γ) JS | c4(Γ) C++ | T5 | u | α |
|---|---|---|---|---|---|---|---|
| 97 | 23 | 180 | 70 | 70 | 474 | 65 | 130 |
| 101 | 24 | 144 | 0 | 0 | −1570 | −99 | −198 |
| 109 | 26 | 220 | 70 | 70 | 1990 | −91 | −182 |
| 197 | 48 | 1720 | 1470 | 1470 | −1090 | −195 | −390 |
| 401 | 99 | 17744 | 43680 | 43680 | 13130 | −399 | −798 |
| 1009 | 251 | 314600 | 2278780 | 2278780 | −3030 | −559 | −1118 |
| 1601 | 399 | 1281439 | 15087051 | 15087051 | 18746 | −1599 | −3198 |

### 4.1 Ground truth (bloco `[3]`), impresso antes de qualquer ajuste

| | conferência | resultado |
|---|---|---|
| G1 | `\|S_p\| = (p−5)/4` | 120/120 |
| G1 | `c3(P_p) = p(p−1)(p−5)/48`, contado globalmente por `c6direto.cpp` | 81/81 |
| G2 | `3072·c3(Γ_p) = S_512` com `u`, `T5` desta tarefa | 120/120 |
| G3 | `c4(Γ_p) = 0` para `p < 97` (10 primos) e `c4(Γ_97) = 70` (STATUS, S1-272/S1-306) | OK |
| G4 | `c6(P_p)` global desta tarefa = `c6_M0 = c6_M1 = c6_M2` de T-095 | 39/39 primos comuns |

O que cada âncora exercita (OP-447): G2 exercita `u`, `T5` e a construção de `Γ`, **não** `c4`.
`c4` é ancorado por G3 (um valor não nulo, `p = 97`), pela concordância das duas implementações
e, sobretudo, pela identidade do fator 60 (§5), que o liga a uma contagem global que não passa
por `Γ`.

---

## 5. Identidade do fator 60

`c6direto.cpp` enumera **todo** 6-clique de `P_p` com `v1 < … < v6` por bitsets, sem usar
transitividade nem `Γ`. Comparação exata `60·c6 = p(p−1)·c4(Γ_p)` (bloco `[4]`):

**confere em 81 de 81 primos, `p = 5 … 1009`; 70 deles com `c6 > 0`.** Nenhuma falha, então o
ramo (3) do critério de morte não dispara e o fator 60 pode ser usado como **identidade
conferida nesta faixa** — continua não provado aqui; a justificativa é a conta de incidência
(`p(p−1)/4` arestas, 15 arestas por 6-clique, transitividade de arestas de `P_p`), que é
argumento, não teste. Tabela: `tabelas/fator60.csv`. A faixa parou em `1009` por custo
(`c6` cresce como `p^6`; soma da coluna `segundos` = 771,51 s, por `awk` sobre
`tabelas/c6direto.csv`); acima disso `c4` só tem as duas implementações, não o fator 60.

---

## 6. Ajuste exato em `M_d` (bloco `[5]`, `tabelas/ajuste.csv`)

Eliminação de Gauss-Jordan livre de frações em BigInt (`codigo/ajuste.js`, autoteste impresso
por `node ajuste.js`). FECHA sse `posto(A) = posto([A|y])` e `excesso ≥ 10`; sem limiar de
resíduo. Conjunto: os 120 primos.

| d | parâmetros | equações | excesso | posto(A) | posto([A\|y]) | equações − posto | veredito |
|---|---|---|---|---|---|---|---|
| 0 | 5 | 120 | 115 | 4 | 5 | 116 | **NÃO FECHA** |
| 1 | 10 | 120 | 110 | 8 | 9 | 112 | **NÃO FECHA** |
| 2 | 15 | 120 | 105 | 12 | 13 | 108 | **NÃO FECHA** |
| 3 | 20 | 120 | 100 | 16 | 17 | 104 | **NÃO FECHA** |
| 4 (extensão) | 25 | 120 | 95 | 20 | 21 | 100 | NÃO FECHA |
| 5 (extensão) | 30 | 120 | 90 | 24 | 25 | 96 | NÃO FECHA |

**Colinearidades** (núcleo de `A`, medido pelo mesmo código): exatamente uma por potência,
`p^i·α − 2·p^i·u = 0`, `i = 0..d`. Nenhuma outra: `{1, u, u², T5}` vezes `p^i` tem posto cheio
`4(d+1)` em todo `d` medido.

**Sensibilidade só com `p ≥ 101`** (109 primos): NÃO FECHA em todo `d = 0..5`, mesmos postos.

**Controle positivo do ajustador** (`y = c3(Γ_p)`): NÃO FECHA em `d = 0,1,2`; **FECHA em
`d = 3`** (excesso 100) com coeficientes **iguais** aos de `S_512/3072`
(`p³/3072 − 9p²/512 + 433p/1536 − 1193/1024 + up/256 − 19u/256 + 5·T5/1024`, impressos pelo
programa). O instrumento reconhece o fechamento que já se sabe existir.

**Controle nulo** (`c4` embaralhado entre primos, 20 seeds): 0 de 20 fecham em cada `d = 0..5`
(`tabelas/nulo.csv`).

**Leitura.** `posto([A|y]) = posto(A) + 1` em todo `d`: `c4(Γ_p)` não é combinação racional
de `p^i·{1, u, u², T5}` (com ou sem `α`, que nada acrescenta) para `i ≤ 5`. Como `d = 4, 5` já
contêm `p^4` e `p^5`, o que falta **não é grau**: é pelo menos um gerador aritmético fora desse
conjunto. Isso é compatível com a "Hipótese futura" de Guilherme (resíduo envolvendo somas de
gênero 2 ou termos `3F2`/modulares), mas **não a testa**: a tarefa proíbe comparar com `3F2`,
`W3` e `20.3.d.a`, e nada disso foi feito.

---

## 7. Gate de tautologia em `q` composto (bloco `[7]`)

170 valores `q ≡ 1 mod 4` compostos em `[9, 1001]`, `Z/qZ` com Jacobi. Computados por `q`:
`|S_q|`, `c3(Γ_q)`, `c4(Γ_q)` (duas implementações, concordam nos 170), `T5(q)`, `α(q)` pela rota
E e todas as representações `q = A² + B²` (`tabelas/gate_contagens.csv`). 72 dos 170 têm
representação (são avaliáveis); 51 têm `c4(Γ_q) > 0` (contagens por `awk` sobre
`gate_contagens.csv`).

- **`c4`: nenhuma forma fechou em `d = 0..5`, então não há forma de `c4` a avaliar.** O gate
  rodou e publica as contagens; ele não tem objeto.
- **Controle `c3` (a forma `S_512/3072` que fechou em `d = 3`):** avaliada nos 72 `q`
  avaliáveis, vale em **0** (`tabelas/gate_formas.csv`; primeiras falhas `q = 9, 25, 45, 49,
  65`). Neste gate a fórmula de `c3(Γ)` não é identidade formal vazia — informativo, não
  pedido.

---

## 8. Critério de morte — ramo a ramo

1. Implementações discordam: **não** (290/290).
2. FECHA com excesso `< 10` ou sem gate: **não há FECHA** para `c4`; o único FECHA (controle
   `c3`) tem excesso 100 e passou pelo gate.
3. Fator 60 falha em `p` conferido: **não** (81/81).
4. Valor de `exploratorio_c6/` como entrada: **não**. A árvore está em Exclusões do bundle e
   nenhum arquivo dela foi lido nesta tarefa; as únicas entradas numéricas externas são as de
   ground truth (STATUS, N-001, CSV de T-095), nenhuma usada no ajuste.

---

## 9. O que foi medido, o que não foi, e o limite

**Medido:** `c4(Γ_p)` exato em 120 primos e 170 compostos, por duas implementações; `c6(P_p)`
global em 81 primos; identidade do fator 60 nesses 81; `α` por duas rotas e cinco conferências;
posto e colinearidades de `M_d`; vereditos exatos em `d = 0..5`, sensibilidade, controle
positivo, controle nulo; gate.

**Não medido:** a identificação de `η(4z)^6` com o rótulo LMFDB `16.3.c.a` (não lido); fator
60 acima de `p = 1009`; qualquer gerador além de `{1, u, u², T5, α}`; qualquer comparação com
`3F2`, `W3`, `20.3.d.a` (proibida); prova do fator 60.

**Limite do que se afirma:** "NÃO FECHA" é sobre **este** módulo e **esta** faixa — afirma que
nenhum vetor racional de coeficientes reproduz os 120 valores; não afirma nada sobre outro
módulo. O fator 60 está conferido em 81 primos, não provado.

**Tempo e máquina (informativo, OP-440):** `executar.js` levou 12,4 s de parede (bloco final de
`saida-executar.txt`); `c6direto` 771,51 s somados (coluna `segundos`), um único processo. No
meio da execução, `Get-CimInstance Win32_Processor` deu carga média 23 % em 12 processadores
lógicos e 9,7 GB livres; `segundos_cpu/segundos_parede` não foi medido.

---

## 10. Transferência

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.** Estrutura: "contagem de
`k`-cliques condicionada a uma aresta, conferida por incidência e transitividade contra contagem
global, depois testada por pertencimento exato a um módulo fixado, com controle positivo na
camada de baixo e posto/núcleo publicados antes do veredito". Frentes candidatas: a mesma
escada com `c5(Γ_p)` (passo para `c7`), e grafos de Paley generalizados de ordem `q = r^e`. Custo
real: a contagem é barata (`c4` em 120 primos em segundos); o caro é a conferência global, que
cresce como `p^k`. Risco de falsa analogia: fora de `P_p` a transitividade de arestas pode faltar,
e aí o fator de incidência deixa de ser constante — conferir antes de usar.

---

## 11. Artefatos

| arquivo | sha256 (LF) |
|---|---|
| `codigo/c4gamma.js` | `5c12c23092de62410373309c0b011212867292deb4d291d4a4b6e5363b5a6990` |
| `codigo/c4gamma.cpp` | `880250988baa5c9e043682ac9860561ebbf76519534081a80d1446eda194c5de` |
| `codigo/c6direto.cpp` | `e9d7e541d5f3b44ef6e48c758668f221d1f265a1df49511f6625cc856c8b2ffa` |
| `codigo/ajuste.js` | `b0883776836507c8cd46c66887d67f6af1446202a9758f75d42275f1fb360177` |
| `codigo/executar.js` | `3b49f7b5a28a23fa25cc36e3cab89de09847355cd04ed59ecefcafca04958064` |

Digests por `sha256sum` sobre os arquivos como gravados (LF). Tabelas em `tabelas/`; seus
digests estão no motivo da transição para `resultado_entregue`.

## research/tarefas/T-222/outbox/tabelas/c4cpp_primos.csv

n,S,c3G,c4G,T5,div4,div3
5,0,0,0,-2,1,1
13,2,0,0,-26,1,1
17,3,0,0,-54,1,1
29,6,0,0,-202,1,1
37,8,0,0,158,1,1
41,9,5,0,194,1,1
53,12,20,0,238,1,1
61,14,20,0,-554,1,1
73,17,40,0,-158,1,1
89,21,100,0,-718,1,1
97,23,180,70,474,1,1
101,24,144,0,-1570,1,1
109,26,220,70,1990,1,1
113,27,275,105,938,1,1
137,33,585,420,-1630,1,1
149,36,700,420,-306,1,1
157,38,900,700,-3146,1,1
173,42,1320,1470,2822,1,1
181,44,1404,1310,2414,1,1
193,47,1660,1470,-2886,1,1
197,48,1720,1470,-1090,1,1
229,56,3240,4900,1630,1,1
233,57,3320,4620,898,1,1
241,59,3760,5600,-4822,1,1
257,63,4195,5355,-774,1,1
269,66,5220,8820,2790,1,1
277,68,5540,8890,1870,1,1
281,69,5660,8400,-3342,1,1
293,72,7040,13770,-5218,1,1
313,77,8365,16520,-2158,1,1
317,78,8640,17430,7382,1,1
337,83,10355,21035,3338,1,1
349,86,11440,23870,6518,1,1
353,87,12575,30975,11226,1,1
373,92,14140,31290,-6354,1,1
389,96,16840,44100,-8834,1,1
397,98,18140,49840,-9882,1,1
401,99,17744,43680,13130,1,1
409,101,18845,46760,-910,1,1
421,104,21360,60130,4638,1,1
433,107,23440,68460,-9494,1,1
449,111,25460,72030,442,1,1
457,113,28245,92960,-1566,1,1
461,114,28684,92106,-10586,1,1
509,126,37700,124530,12950,1,1
521,129,40809,139020,-10974,1,1
541,134,47244,182756,-202,1,1
557,138,51200,198030,-20858,1,1
569,141,53905,206640,-7022,1,1
577,143,55475,206465,-23238,1,1
593,147,62975,272895,13834,1,1
601,149,63260,253400,5938,1,1
613,152,68480,293090,2526,1,1
617,153,70280,308700,19202,1,1
641,159,80140,377370,-6278,1,1
653,162,82580,371280,6758,1,1
661,164,87940,425250,-11058,1,1
673,167,92540,453810,21274,1,1
677,168,91360,414960,-8930,1,1
701,174,101980,485850,4694,1,1
709,176,106560,522970,-24642,1,1
733,182,121000,660590,3318,1,1
757,188,129620,679000,-2898,1,1
761,189,133309,721056,-14766,1,1
769,191,139300,788130,7674,1,1
773,192,139360,758730,-27394,1,1
797,198,151980,838530,-38858,1,1
809,201,158805,891240,14274,1,1
821,204,169980,1030050,23534,1,1
829,206,175540,1077510,-12074,1,1
853,212,190140,1181320,-2418,1,1
857,213,195105,1258320,37682,1,1
877,218,209060,1375570,12998,1,1
881,219,210195,1351575,-49494,1,1
929,231,246500,1670970,-8166,1,1
937,233,252120,1715820,55106,1,1
941,234,258524,1815450,-16378,1,1
953,237,263905,1797600,20498,1,1
977,243,290360,2125620,-50038,1,1
997,248,309080,2322950,28510,1,1
1009,251,314600,2278780,-3030,1,1
1013,252,321060,2392740,52654,1,1
1021,254,325184,2362836,-39274,1,1
1033,257,336200,2459940,-27614,1,1
1049,261,352780,2641380,18930,1,1
1061,264,372784,2971416,-5986,1,1
1069,266,375120,2895900,50310,1,1
1093,272,408800,3373560,-22210,1,1
1097,273,411520,3377220,34658,1,1
1109,276,423420,3474660,28046,1,1
1117,278,430900,3514560,-29066,1,1
1129,281,447525,3739680,-53246,1,1
1153,287,480655,4196955,40570,1,1
1181,294,507040,4319700,32182,1,1
1193,297,524080,4534740,-6078,1,1
1201,299,539295,4801475,36586,1,1
1213,302,556940,5045040,69718,1,1
1217,303,564095,5143425,-52806,1,1
1229,306,583720,5435850,-24666,1,1
1237,308,584260,5219410,-46578,1,1
1249,311,603635,5513655,58714,1,1
1277,318,644560,5985840,15254,1,1
1289,321,673880,6573540,-41694,1,1
1297,323,674520,6334860,-7990,1,1
1301,324,687380,6642930,41294,1,1
1321,329,713385,6827380,-48702,1,1
1361,339,791224,8076096,-36854,1,1
1373,342,817400,8565390,80246,1,1
1381,344,819400,8304100,27870,1,1
1409,351,875420,9186870,44666,1,1
1429,356,911940,9637810,-85554,1,1
1433,357,929340,10121580,-13966,1,1
1453,362,953420,10093580,-82426,1,1
1481,369,1025280,11533200,96994,1,1
1489,371,1039840,11672920,-41334,1,1
1493,372,1036700,11356800,35086,1,1
1549,386,1173280,13749610,-44570,1,1
1553,387,1173875,13529475,-92470,1,1
1597,398,1277000,15149190,-11818,1,1
1601,399,1281439,15087051,18746,1,1

## research/tarefas/T-222/outbox/tabelas/c4cpp_compostos.csv

n,S,c3G,c4G,T5,div4,div3
9,3,0,0,24,1,1
21,2,0,0,-14,1,1
25,15,125,0,2422,1,1
33,3,0,0,62,1,1
45,0,0,0,-48,1,1
49,35,3430,12005,34836,1,1
57,5,0,0,-10,1,1
65,9,5,0,166,1,1
69,6,0,0,98,1,1
77,12,20,0,-950,1,1
81,27,0,0,19032,1,1
85,12,20,0,282,1,1
93,8,0,0,218,1,1
105,3,0,0,194,1,1
117,6,0,0,-840,1,1
121,99,111804,1844766,864784,1,1
125,0,0,0,-47378,1,1
129,11,0,0,30,1,1
133,22,140,70,2082,1,1
141,12,0,0,-438,1,1
145,21,45,0,822,1,1
153,9,0,0,-1668,1,1
161,27,230,105,-866,1,1
165,6,0,0,62,1,1
169,143,362505,9425130,2662254,1,1
177,15,0,0,782,1,1
185,27,145,0,-194,1,1
189,18,0,0,-22494,1,1
201,17,0,0,-58,1,1
205,30,144,0,-270,1,1
209,39,880,840,-1874,1,1
213,18,0,0,-590,1,1
217,37,560,280,-3786,1,1
221,42,1080,1050,2562,1,1
225,45,0,0,69072,1,1
237,20,0,0,810,1,1
245,0,0,0,-109028,1,1
249,21,0,0,-74,1,1
253,48,1660,1890,1338,1,1
261,18,0,0,-5880,1,1
265,39,265,0,-306,1,1
273,13,0,0,1354,1,1
285,12,0,0,470,1,1
289,255,2235415,114006165,15484906,1,1
297,27,0,0,24270,1,1
301,52,1560,1260,3242,1,1
305,45,509,0,2134,1,1
309,26,0,0,1170,1,1
321,27,0,0,990,1,1
325,30,0,0,-91778,1,1
329,57,2100,2100,18150,1,1
333,24,0,0,3696,1,1
341,66,4288,6846,4594,1,1
345,15,0,0,242,1,1
357,18,0,0,2430,1,1
361,323,4664120,310163980,31728648,1,1
365,54,920,0,1042,1,1
369,27,0,0,4596,1,1
377,75,6805,13560,8318,1,1
381,32,0,0,-1158,1,1
385,33,60,0,3450,1,1
393,33,0,0,2950,1,1
405,0,0,0,-59376,1,1
413,72,3920,3570,-18470,1,1
417,35,0,0,958,1,1
425,45,0,0,-175678,1,1
429,24,0,0,-730,1,1
437,90,11980,27510,-1646,1,1
441,105,0,0,961818,1,1
445,66,1560,0,2850,1,1
453,38,0,0,-1054,1,1
465,21,0,0,74,1,1
469,82,5900,7000,8370,1,1
473,93,11820,24780,-2666,1,1
477,36,0,0,5568,1,1
481,97,13765,29540,-3898,1,1
485,72,1740,0,-662,1,1
489,41,0,0,-2714,1,1
493,102,16640,39060,15698,1,1
497,87,7090,9345,25262,1,1
501,42,0,0,594,1,1
505,75,2385,0,5502,1,1
513,45,0,0,-45498,1,1
517,102,15480,34230,-18462,1,1
525,30,0,0,-81078,1,1
529,483,16182110,1674848385,107335684,1,1
533,108,19720,50940,-4966,1,1
537,45,0,0,-2730,1,1
545,81,2885,0,-5114,1,1
549,42,0,0,-15960,1,1
553,97,9540,12180,-17338,1,1
561,33,0,0,-1654,1,1
565,84,3000,0,-1926,1,1
573,48,0,0,1338,1,1
581,102,11200,16170,10466,1,1
585,27,0,0,3408,1,1
589,124,31820,101500,-7542,1,1
597,50,0,0,306,1,1
605,0,0,0,-2632600,1,1
609,33,0,0,7642,1,1
621,54,0,0,24594,1,1
625,375,1953125,0,40875622,1,1
629,132,39780,148050,-7750,1,1
633,53,0,0,3894,1,1
637,70,0,0,-1261116,1,1
645,30,0,0,926,1,1
649,129,31540,91980,20742,1,1
657,51,0,0,-5484,1,1
665,63,400,0,-5198,1,1
669,56,0,0,-486,1,1
681,57,0,0,294,1,1
685,102,4920,0,5970,1,1
689,141,44405,154980,-5930,1,1
693,36,0,0,-26940,1,1
697,147,52040,188160,-9826,1,1
705,33,0,0,2426,1,1
713,153,61300,248220,4966,1,1
717,60,0,0,-1142,1,1
721,127,21210,35385,-26098,1,1
725,90,0,0,-595378,1,1
729,243,0,0,14290584,1,1
737,147,46360,149100,-7682,1,1
741,46,0,0,2942,1,1
745,111,6905,0,2094,1,1
749,132,23820,41580,-20118,1,1
753,63,0,0,2638,1,1
765,36,0,0,6180,1,1
777,43,0,0,-3102,1,1
781,156,55268,185766,-25590,1,1
785,117,7565,0,10678,1,1
789,66,0,0,7922,1,1
793,163,67205,258580,22174,1,1
801,63,0,0,-20892,1,1
805,78,840,0,3870,1,1
813,68,0,0,-8086,1,1
817,175,90560,410620,6798,1,1
825,45,0,0,87222,1,1
833,105,0,0,-2413400,1,1
837,72,0,0,94794,1,1
841,783,71337825,12412781550,462315358,1,1
845,0,0,0,-8067218,1,1
849,71,0,0,-6610,1,1
861,48,0,0,-4010,1,1
865,129,9765,0,-7098,1,1
869,174,76920,294420,19906,1,1
873,69,0,0,11148,1,1
885,42,0,0,-946,1,1
889,157,40200,86520,48470,1,1
893,192,119980,599760,37114,1,1
897,57,0,0,-262,1,1
901,192,114260,515130,-11766,1,1
905,135,12025,0,-5810,1,1
909,72,0,0,-44112,1,1
913,183,89240,351960,-9618,1,1
917,162,43540,89460,-78478,1,1
921,77,0,0,214,1,1
925,120,0,0,328822,1,1
933,78,0,0,4674,1,1
945,27,0,0,68658,1,1
949,196,115700,515550,8890,1,1
957,60,0,0,-6538,1,1
961,899,108856314,21934547271,701575164,1,1
965,144,14940,0,10186,1,1
969,63,0,0,5186,1,1
973,172,52360,118580,-15926,1,1
981,78,0,0,51864,1,1
985,147,16305,0,4830,1,1
989,216,174960,1000650,-2150,1,1
993,83,0,0,1790,1,1
1001,123,9100,6720,36802,1,1

## research/tarefas/T-222/outbox/tabelas/gate_contagens.csv

q,S,c3G,c4G,T5,alpha_E,representacoes
9,3,0,0,24,9,"3^2+0^2:u=9"
21,2,0,0,-14,0,""
25,15,125,0,2422,11,"3^2+4^2:u=-7 5^2+0^2:u=25"
33,3,0,0,62,0,""
45,0,0,0,-48,-54,"3^2+6^2:u=-27"
49,35,3430,12005,34836,49,"7^2+0^2:u=49"
57,5,0,0,-10,0,""
65,9,5,0,166,-60,"1^2+8^2:u=-63 7^2+4^2:u=33"
69,6,0,0,98,0,""
77,12,20,0,-950,0,""
81,27,0,0,19032,81,"9^2+0^2:u=81"
85,12,20,0,282,180,"7^2+6^2:u=13 9^2+2^2:u=77"
93,8,0,0,218,0,""
105,3,0,0,194,0,""
117,6,0,0,-840,90,"9^2+6^2:u=45"
121,99,111804,1844766,864784,121,"11^2+0^2:u=121"
125,0,0,0,-47378,84,"5^2+10^2:u=-75 11^2+2^2:u=117"
129,11,0,0,30,0,""
133,22,140,70,2082,0,""
141,12,0,0,-438,0,""
145,21,45,0,822,-252,"1^2+12^2:u=-143 9^2+8^2:u=17"
153,9,0,0,-1668,-270,"3^2+12^2:u=-135"
161,27,230,105,-866,0,""
165,6,0,0,62,0,""
169,143,362505,9425130,2662254,-69,"5^2+12^2:u=-119 13^2+0^2:u=169"
177,15,0,0,782,0,""
185,27,145,0,-194,420,"11^2+8^2:u=57 13^2+4^2:u=153"
189,18,0,0,-22494,0,""
201,17,0,0,-58,0,""
205,30,144,0,-270,-108,"3^2+14^2:u=-187 13^2+6^2:u=133"
209,39,880,840,-1874,0,""
213,18,0,0,-590,0,""
217,37,560,280,-3786,0,""
221,42,1080,1050,2562,-300,"5^2+14^2:u=-171 11^2+10^2:u=21"
225,45,0,0,69072,99,"9^2+12^2:u=-63 15^2+0^2:u=225"
237,20,0,0,810,0,""
245,0,0,0,-109028,-294,"7^2+14^2:u=-147"
249,21,0,0,-74,0,""
253,48,1660,1890,1338,0,""
261,18,0,0,-5880,378,"15^2+6^2:u=189"
265,39,265,0,-306,-540,"3^2+16^2:u=-247 11^2+12^2:u=-23"
273,13,0,0,1354,0,""
285,12,0,0,470,0,""
289,255,2235415,114006165,15484906,611,"15^2+8^2:u=161 17^2+0^2:u=289"
297,27,0,0,24270,0,""
301,52,1560,1260,3242,0,""
305,45,509,0,2134,132,"7^2+16^2:u=-207 17^2+4^2:u=273"
309,26,0,0,1170,0,""
321,27,0,0,990,0,""
325,30,0,0,-91778,110,"1^2+18^2:u=-323 15^2+10^2:u=125 17^2+6^2:u=253"
329,57,2100,2100,18150,0,""
333,24,0,0,3696,-630,"3^2+18^2:u=-315"
341,66,4288,6846,4594,0,""
345,15,0,0,242,0,""
357,18,0,0,2430,0,""
361,323,4664120,310163980,31728648,361,"19^2+0^2:u=361"
365,54,920,0,1042,660,"13^2+14^2:u=-27 19^2+2^2:u=357"
369,27,0,0,4596,162,"15^2+12^2:u=81"
377,75,6805,13560,8318,420,"11^2+16^2:u=-135 19^2+4^2:u=345"
381,32,0,0,-1158,0,""
385,33,60,0,3450,0,""
393,33,0,0,2950,0,""
405,0,0,0,-59376,-486,"9^2+18^2:u=-243"
413,72,3920,3570,-18470,0,""
417,35,0,0,958,0,""
425,45,0,0,-175678,-330,"5^2+20^2:u=-375 13^2+16^2:u=-87 19^2+8^2:u=297"
429,24,0,0,-730,0,""
437,90,11980,27510,-1646,0,""
441,105,0,0,961818,441,"21^2+0^2:u=441"
445,66,1560,0,2850,468,"11^2+18^2:u=-203 21^2+2^2:u=437"
453,38,0,0,-1054,0,""
465,21,0,0,74,0,""
469,82,5900,7000,8370,0,""
473,93,11820,24780,-2666,0,""
477,36,0,0,5568,810,"21^2+6^2:u=405"
481,97,13765,29540,-3898,-700,"9^2+20^2:u=-319 15^2+16^2:u=-31"
485,72,1740,0,-662,-780,"1^2+22^2:u=-483 17^2+14^2:u=93"
489,41,0,0,-2714,0,""
493,102,16640,39060,15698,-1260,"3^2+22^2:u=-475 13^2+18^2:u=-155"
497,87,7090,9345,25262,0,""
501,42,0,0,594,0,""
505,75,2385,0,5502,1188,"19^2+12^2:u=217 21^2+8^2:u=377"
513,45,0,0,-45498,0,""
517,102,15480,34230,-18462,0,""
525,30,0,0,-81078,0,""
529,483,16182110,1674848385,107335684,529,"23^2+0^2:u=529"
533,108,19720,50940,-4966,180,"7^2+22^2:u=-435 23^2+2^2:u=525"
537,45,0,0,-2730,0,""
545,81,2885,0,-5114,1092,"17^2+16^2:u=33 23^2+4^2:u=513"
549,42,0,0,-15960,-198,"15^2+18^2:u=-99"
553,97,9540,12180,-17338,0,""
561,33,0,0,-1654,0,""
565,84,3000,0,-1926,180,"9^2+22^2:u=-403 23^2+6^2:u=493"
573,48,0,0,1338,0,""
581,102,11200,16170,10466,0,""
585,27,0,0,3408,-540,"3^2+24^2:u=-567 21^2+12^2:u=297"
589,124,31820,101500,-7542,0,""
597,50,0,0,306,0,""
605,0,0,0,-2632600,-726,"11^2+22^2:u=-363"
609,33,0,0,7642,0,""
621,54,0,0,24594,0,""
625,375,1953125,0,40875622,-779,"7^2+24^2:u=-527 15^2+20^2:u=-175 25^2+0^2:u=625"
629,132,39780,148050,-7750,2100,"23^2+10^2:u=429 25^2+2^2:u=621"
633,53,0,0,3894,0,""
637,70,0,0,-1261116,490,"21^2+14^2:u=245"
645,30,0,0,926,0,""
649,129,31540,91980,20742,0,""
657,51,0,0,-5484,-990,"9^2+24^2:u=-495"
665,63,400,0,-5198,0,""
669,56,0,0,-486,0,""
681,57,0,0,294,0,""
685,102,4920,0,5970,-1260,"3^2+26^2:u=-667 19^2+18^2:u=37"
689,141,44405,154980,-5930,900,"17^2+20^2:u=-111 25^2+8^2:u=561"
693,36,0,0,-26940,0,""
697,147,52040,188160,-9826,-540,"11^2+24^2:u=-455 21^2+16^2:u=185"
705,33,0,0,2426,0,""
713,153,61300,248220,4966,0,""
717,60,0,0,-1142,0,""
721,127,21210,35385,-26098,0,""
725,90,0,0,-595378,462,"7^2+26^2:u=-627 23^2+14^2:u=333 25^2+10^2:u=525"
729,243,0,0,14290584,729,"27^2+0^2:u=729"
737,147,46360,149100,-7682,0,""
741,46,0,0,2942,0,""
745,111,6905,0,2094,612,"13^2+24^2:u=-407 27^2+4^2:u=713"
749,132,23820,41580,-20118,0,""
753,63,0,0,2638,0,""
765,36,0,0,6180,1620,"21^2+18^2:u=117 27^2+6^2:u=693"
777,43,0,0,-3102,0,""
781,156,55268,185766,-25590,0,""
785,117,7565,0,10678,-1020,"1^2+28^2:u=-783 23^2+16^2:u=273"
789,66,0,0,7922,0,""
793,163,67205,258580,22174,-220,"3^2+28^2:u=-775 27^2+8^2:u=665"
801,63,0,0,-20892,-702,"15^2+24^2:u=-351"
805,78,840,0,3870,0,""
813,68,0,0,-8086,0,""
817,175,90560,410620,6798,0,""
825,45,0,0,87222,0,""
833,105,0,0,-2413400,-1470,"7^2+28^2:u=-735"
837,72,0,0,94794,0,""
841,783,71337825,12412781550,462315358,923,"21^2+20^2:u=41 29^2+0^2:u=841"
845,0,0,0,-8067218,414,"13^2+26^2:u=-507 19^2+22^2:u=-123 29^2+2^2:u=837"
849,71,0,0,-6610,0,""
861,48,0,0,-4010,0,""
865,129,9765,0,-7098,-1980,"9^2+28^2:u=-703 17^2+24^2:u=-287"
869,174,76920,294420,19906,0,""
873,69,0,0,11148,1170,"27^2+12^2:u=585"
885,42,0,0,-946,0,""
889,157,40200,86520,48470,0,""
893,192,119980,599760,37114,0,""
897,57,0,0,-262,0,""
901,192,114260,515130,-11766,-2700,"1^2+30^2:u=-899 15^2+26^2:u=-451"
905,135,12025,0,-5810,228,"11^2+28^2:u=-663 29^2+8^2:u=777"
909,72,0,0,-44112,-1782,"3^2+30^2:u=-891"
913,183,89240,351960,-9618,0,""
917,162,43540,89460,-78478,0,""
921,77,0,0,214,0,""
925,120,0,0,328822,-770,"5^2+30^2:u=-875 21^2+22^2:u=-43 27^2+14^2:u=533"
933,78,0,0,4674,0,""
945,27,0,0,68658,0,""
949,196,115700,515550,8890,-1100,"7^2+30^2:u=-851 25^2+18^2:u=301"
957,60,0,0,-6538,0,""
961,899,108856314,21934547271,701575164,961,"31^2+0^2:u=961"
965,144,14940,0,10186,1140,"17^2+26^2:u=-387 31^2+2^2:u=957"
969,63,0,0,5186,0,""
973,172,52360,118580,-15926,0,""
981,78,0,0,51864,-1638,"9^2+30^2:u=-819"
985,147,16305,0,4830,2340,"27^2+16^2:u=473 29^2+12^2:u=697"
989,216,174960,1000650,-2150,0,""
993,83,0,0,1790,0,""
1001,123,9100,6720,36802,0,""

## research/tarefas/T-222/outbox/tabelas/c4_gamma.csv

n,primo,S,c3G_js,c3G_cpp,c4G_js,c4G_cpp,T5_js,T5_cpp,u,alpha_H,alpha_E,concorda
5,1,0,0,0,0,0,-2,-2,-3,-6,-6,1
13,1,2,0,0,0,0,-26,-26,5,10,10,1
17,1,3,0,0,0,0,-54,-54,-15,-30,-30,1
29,1,6,0,0,0,0,-202,-202,21,42,42,1
37,1,8,0,0,0,0,158,158,-35,-70,-70,1
41,1,9,5,5,0,0,194,194,9,18,18,1
53,1,12,20,20,0,0,238,238,45,90,90,1
61,1,14,20,20,0,0,-554,-554,-11,-22,-22,1
73,1,17,40,40,0,0,-158,-158,-55,-110,-110,1
89,1,21,100,100,0,0,-718,-718,-39,-78,-78,1
97,1,23,180,180,70,70,474,474,65,130,130,1
101,1,24,144,144,0,0,-1570,-1570,-99,-198,-198,1
109,1,26,220,220,70,70,1990,1990,-91,-182,-182,1
113,1,27,275,275,105,105,938,938,-15,-30,-30,1
137,1,33,585,585,420,420,-1630,-1630,105,210,210,1
149,1,36,700,700,420,420,-306,-306,-51,-102,-102,1
157,1,38,900,900,700,700,-3146,-3146,85,170,170,1
173,1,42,1320,1320,1470,1470,2822,2822,165,330,330,1
181,1,44,1404,1404,1310,1310,2414,2414,-19,-38,-38,1
193,1,47,1660,1660,1470,1470,-2886,-2886,-95,-190,-190,1
197,1,48,1720,1720,1470,1470,-1090,-1090,-195,-390,-390,1
229,1,56,3240,3240,4900,4900,1630,1630,221,442,442,1
233,1,57,3320,3320,4620,4620,898,898,105,210,210,1
241,1,59,3760,3760,5600,5600,-4822,-4822,209,418,418,1
257,1,63,4195,4195,5355,5355,-774,-774,-255,-510,-510,1
269,1,66,5220,5220,8820,8820,2790,2790,69,138,138,1
277,1,68,5540,5540,8890,8890,1870,1870,-115,-230,-230,1
281,1,69,5660,5660,8400,8400,-3342,-3342,-231,-462,-462,1
293,1,72,7040,7040,13770,13770,-5218,-5218,285,570,570,1
313,1,77,8365,8365,16520,16520,-2158,-2158,25,50,50,1
317,1,78,8640,8640,17430,17430,7382,7382,-75,-150,-150,1
337,1,83,10355,10355,21035,21035,3338,3338,-175,-350,-350,1
349,1,86,11440,11440,23870,23870,6518,6518,-299,-598,-598,1
353,1,87,12575,12575,30975,30975,11226,11226,225,450,450,1
373,1,92,14140,14140,31290,31290,-6354,-6354,-275,-550,-550,1
389,1,96,16840,16840,44100,44100,-8834,-8834,189,378,378,1
397,1,98,18140,18140,49840,49840,-9882,-9882,325,650,650,1
401,1,99,17744,17744,43680,43680,13130,13130,-399,-798,-798,1
409,1,101,18845,18845,46760,46760,-910,-910,-391,-782,-782,1
421,1,104,21360,21360,60130,60130,4638,4638,29,58,58,1
433,1,107,23440,23440,68460,68460,-9494,-9494,145,290,290,1
449,1,111,25460,25460,72030,72030,442,442,-351,-702,-702,1
457,1,113,28245,28245,92960,92960,-1566,-1566,425,850,850,1
461,1,114,28684,28684,92106,92106,-10586,-10586,261,522,522,1
509,1,126,37700,37700,124530,124530,12950,12950,-459,-918,-918,1
521,1,129,40809,40809,139020,139020,-10974,-10974,-279,-558,-558,1
541,1,134,47244,47244,182756,182756,-202,-202,341,682,682,1
557,1,138,51200,51200,198030,198030,-20858,-20858,165,330,330,1
569,1,141,53905,53905,206640,206640,-7022,-7022,-231,-462,-462,1
577,1,143,55475,55475,206465,206465,-23238,-23238,-575,-1150,-1150,1
593,1,147,62975,62975,272895,272895,13834,13834,465,930,930,1
601,1,149,63260,63260,253400,253400,5938,5938,-551,-1102,-1102,1
613,1,152,68480,68480,293090,293090,2526,2526,-35,-70,-70,1
617,1,153,70280,70280,308700,308700,19202,19202,105,210,210,1
641,1,159,80140,80140,377370,377370,-6278,-6278,609,1218,1218,1
653,1,162,82580,82580,371280,371280,6758,6758,-315,-630,-630,1
661,1,164,87940,87940,425250,425250,-11058,-11058,589,1178,1178,1
673,1,167,92540,92540,453810,453810,21274,21274,385,770,770,1
677,1,168,91360,91360,414960,414960,-8930,-8930,-675,-1350,-1350,1
701,1,174,101980,101980,485850,485850,4694,4694,-651,-1302,-1302,1
709,1,176,106560,106560,522970,522970,-24642,-24642,-259,-518,-518,1
733,1,182,121000,121000,660590,660590,3318,3318,725,1450,1450,1
757,1,188,129620,129620,679000,679000,-2898,-2898,-595,-1190,-1190,1
761,1,189,133309,133309,721056,721056,-14766,-14766,-39,-78,-78,1
769,1,191,139300,139300,788130,788130,7674,7674,481,962,962,1
773,1,192,139360,139360,758730,758730,-27394,-27394,-195,-390,-390,1
797,1,198,151980,151980,838530,838530,-38858,-38858,-555,-1110,-1110,1
809,1,201,158805,158805,891240,891240,14274,14274,-759,-1518,-1518,1
821,1,204,169980,169980,1030050,1030050,23534,23534,429,858,858,1
829,1,206,175540,175540,1077510,1077510,-12074,-12074,629,1258,1258,1
853,1,212,190140,190140,1181320,1181320,-2418,-2418,205,410,410,1
857,1,213,195105,195105,1258320,1258320,37682,37682,825,1650,1650,1
877,1,218,209060,209060,1375570,1375570,12998,12998,805,1610,1610,1
881,1,219,210195,210195,1351575,1351575,-49494,-49494,369,738,738,1
929,1,231,246500,246500,1670970,1670970,-8166,-8166,129,258,258,1
937,1,233,252120,252120,1715820,1715820,55106,55106,-215,-430,-430,1
941,1,234,258524,258524,1815450,1815450,-16378,-16378,741,1482,1482,1
953,1,237,263905,263905,1797600,1797600,20498,20498,-615,-1230,-1230,1
977,1,243,290360,290360,2125620,2125620,-50038,-50038,945,1890,1890,1
997,1,248,309080,309080,2322950,2322950,28510,28510,925,1850,1850,1
1009,1,251,314600,314600,2278780,2278780,-3030,-3030,-559,-1118,-1118,1
1013,1,252,321060,321060,2392740,2392740,52654,52654,45,90,90,1
1021,1,254,325184,325184,2362836,2362836,-39274,-39274,-779,-1558,-1558,1
1033,1,257,336200,336200,2459940,2459940,-27614,-27614,-1015,-2030,-2030,1
1049,1,261,352780,352780,2641380,2641380,18930,18930,-999,-1998,-1998,1
1061,1,264,372784,372784,2971416,2971416,-5986,-5986,861,1722,1722,1
1069,1,266,375120,375120,2895900,2895900,50310,50310,-731,-1462,-1462,1
1093,1,272,408800,408800,3373560,3373560,-22210,-22210,1085,2170,2170,1
1097,1,273,411520,411520,3377220,3377220,34658,34658,585,1170,1170,1
1109,1,276,423420,423420,3474660,3474660,28046,28046,141,282,282,1
1117,1,278,430900,430900,3514560,3514560,-29066,-29066,-235,-470,-470,1
1129,1,281,447525,447525,3739680,3739680,-53246,-53246,329,658,658,1
1153,1,287,480655,480655,4196955,4196955,40570,40570,1025,2050,2050,1
1181,1,294,507040,507040,4319700,4319700,32182,32182,-1131,-2262,-2262,1
1193,1,297,524080,524080,4534740,4534740,-6078,-6078,-855,-1710,-1710,1
1201,1,299,539295,539295,4801475,4801475,36586,36586,49,98,98,1
1213,1,302,556940,556940,5045040,5045040,69718,69718,245,490,490,1
1217,1,303,564095,564095,5143425,5143425,-52806,-52806,705,1410,1410,1
1229,1,306,583720,583720,5435850,5435850,-24666,-24666,1221,2442,2442,1
1237,1,308,584260,584260,5219410,5219410,-46578,-46578,-1075,-2150,-2150,1
1249,1,311,603635,603635,5513655,5513655,58714,58714,-799,-1598,-1598,1
1277,1,318,644560,644560,5985840,5985840,15254,15254,-1035,-2070,-2070,1
1289,1,321,673880,673880,6573540,6573540,-41694,-41694,1161,2322,2322,1
1297,1,323,674520,674520,6334860,6334860,-7990,-7990,-1295,-2590,-2590,1
1301,1,324,687380,687380,6642930,6642930,41294,41294,-51,-102,-102,1
1321,1,329,713385,713385,6827380,6827380,-48702,-48702,-1271,-2542,-2542,1
1361,1,339,791224,791224,8076096,8076096,-36854,-36854,561,1122,1122,1
1373,1,342,817400,817400,8565390,8565390,80246,80246,1365,2730,2730,1
1381,1,344,819400,819400,8304100,8304100,27870,27870,-931,-1862,-1862,1
1409,1,351,875420,875420,9186870,9186870,44666,44666,-159,-318,-318,1
1429,1,356,911940,911940,9637810,9637810,-85554,-85554,-371,-742,-742,1
1433,1,357,929340,929340,10121580,10121580,-13966,-13966,1305,2610,2610,1
1453,1,362,953420,953420,10093580,10093580,-82426,-82426,-1435,-2870,-2870,1
1481,1,369,1025280,1025280,11533200,11533200,96994,96994,969,1938,1938,1
1489,1,371,1039840,1039840,11672920,11672920,-41334,-41334,689,1378,1378,1
1493,1,372,1036700,1036700,11356800,11356800,35086,35086,-1395,-2790,-2790,1
1549,1,386,1173280,1173280,13749610,13749610,-44570,-44570,901,1802,1802,1
1553,1,387,1173875,1173875,13529475,13529475,-92470,-92470,-495,-990,-990,1
1597,1,398,1277000,1277000,15149190,15149190,-11818,-11818,-715,-1430,-1430,1
1601,1,399,1281439,1281439,15087051,15087051,18746,18746,-1599,-3198,-3198,1
9,0,3,0,0,0,0,24,24,,,9,1
21,0,2,0,0,0,0,-14,-14,,,0,1
25,0,15,125,125,0,0,2422,2422,,,11,1
33,0,3,0,0,0,0,62,62,,,0,1
45,0,0,0,0,0,0,-48,-48,,,-54,1
49,0,35,3430,3430,12005,12005,34836,34836,,,49,1
57,0,5,0,0,0,0,-10,-10,,,0,1
65,0,9,5,5,0,0,166,166,,,-60,1
69,0,6,0,0,0,0,98,98,,,0,1
77,0,12,20,20,0,0,-950,-950,,,0,1
81,0,27,0,0,0,0,19032,19032,,,81,1
85,0,12,20,20,0,0,282,282,,,180,1
93,0,8,0,0,0,0,218,218,,,0,1
105,0,3,0,0,0,0,194,194,,,0,1
117,0,6,0,0,0,0,-840,-840,,,90,1
121,0,99,111804,111804,1844766,1844766,864784,864784,,,121,1
125,0,0,0,0,0,0,-47378,-47378,,,84,1
129,0,11,0,0,0,0,30,30,,,0,1
133,0,22,140,140,70,70,2082,2082,,,0,1
141,0,12,0,0,0,0,-438,-438,,,0,1
145,0,21,45,45,0,0,822,822,,,-252,1
153,0,9,0,0,0,0,-1668,-1668,,,-270,1
161,0,27,230,230,105,105,-866,-866,,,0,1
165,0,6,0,0,0,0,62,62,,,0,1
169,0,143,362505,362505,9425130,9425130,2662254,2662254,,,-69,1
177,0,15,0,0,0,0,782,782,,,0,1
185,0,27,145,145,0,0,-194,-194,,,420,1
189,0,18,0,0,0,0,-22494,-22494,,,0,1
201,0,17,0,0,0,0,-58,-58,,,0,1
205,0,30,144,144,0,0,-270,-270,,,-108,1
209,0,39,880,880,840,840,-1874,-1874,,,0,1
213,0,18,0,0,0,0,-590,-590,,,0,1
217,0,37,560,560,280,280,-3786,-3786,,,0,1
221,0,42,1080,1080,1050,1050,2562,2562,,,-300,1
225,0,45,0,0,0,0,69072,69072,,,99,1
237,0,20,0,0,0,0,810,810,,,0,1
245,0,0,0,0,0,0,-109028,-109028,,,-294,1
249,0,21,0,0,0,0,-74,-74,,,0,1
253,0,48,1660,1660,1890,1890,1338,1338,,,0,1
261,0,18,0,0,0,0,-5880,-5880,,,378,1
265,0,39,265,265,0,0,-306,-306,,,-540,1
273,0,13,0,0,0,0,1354,1354,,,0,1
285,0,12,0,0,0,0,470,470,,,0,1
289,0,255,2235415,2235415,114006165,114006165,15484906,15484906,,,611,1
297,0,27,0,0,0,0,24270,24270,,,0,1
301,0,52,1560,1560,1260,1260,3242,3242,,,0,1
305,0,45,509,509,0,0,2134,2134,,,132,1
309,0,26,0,0,0,0,1170,1170,,,0,1
321,0,27,0,0,0,0,990,990,,,0,1
325,0,30,0,0,0,0,-91778,-91778,,,110,1
329,0,57,2100,2100,2100,2100,18150,18150,,,0,1
333,0,24,0,0,0,0,3696,3696,,,-630,1
341,0,66,4288,4288,6846,6846,4594,4594,,,0,1
345,0,15,0,0,0,0,242,242,,,0,1
357,0,18,0,0,0,0,2430,2430,,,0,1
361,0,323,4664120,4664120,310163980,310163980,31728648,31728648,,,361,1
365,0,54,920,920,0,0,1042,1042,,,660,1
369,0,27,0,0,0,0,4596,4596,,,162,1
377,0,75,6805,6805,13560,13560,8318,8318,,,420,1
381,0,32,0,0,0,0,-1158,-1158,,,0,1
385,0,33,60,60,0,0,3450,3450,,,0,1
393,0,33,0,0,0,0,2950,2950,,,0,1
405,0,0,0,0,0,0,-59376,-59376,,,-486,1
413,0,72,3920,3920,3570,3570,-18470,-18470,,,0,1
417,0,35,0,0,0,0,958,958,,,0,1
425,0,45,0,0,0,0,-175678,-175678,,,-330,1
429,0,24,0,0,0,0,-730,-730,,,0,1
437,0,90,11980,11980,27510,27510,-1646,-1646,,,0,1
441,0,105,0,0,0,0,961818,961818,,,441,1
445,0,66,1560,1560,0,0,2850,2850,,,468,1
453,0,38,0,0,0,0,-1054,-1054,,,0,1
465,0,21,0,0,0,0,74,74,,,0,1
469,0,82,5900,5900,7000,7000,8370,8370,,,0,1
473,0,93,11820,11820,24780,24780,-2666,-2666,,,0,1
477,0,36,0,0,0,0,5568,5568,,,810,1
481,0,97,13765,13765,29540,29540,-3898,-3898,,,-700,1
485,0,72,1740,1740,0,0,-662,-662,,,-780,1
489,0,41,0,0,0,0,-2714,-2714,,,0,1
493,0,102,16640,16640,39060,39060,15698,15698,,,-1260,1
497,0,87,7090,7090,9345,9345,25262,25262,,,0,1
501,0,42,0,0,0,0,594,594,,,0,1
505,0,75,2385,2385,0,0,5502,5502,,,1188,1
513,0,45,0,0,0,0,-45498,-45498,,,0,1
517,0,102,15480,15480,34230,34230,-18462,-18462,,,0,1
525,0,30,0,0,0,0,-81078,-81078,,,0,1
529,0,483,16182110,16182110,1674848385,1674848385,107335684,107335684,,,529,1
533,0,108,19720,19720,50940,50940,-4966,-4966,,,180,1
537,0,45,0,0,0,0,-2730,-2730,,,0,1
545,0,81,2885,2885,0,0,-5114,-5114,,,1092,1
549,0,42,0,0,0,0,-15960,-15960,,,-198,1
553,0,97,9540,9540,12180,12180,-17338,-17338,,,0,1
561,0,33,0,0,0,0,-1654,-1654,,,0,1
565,0,84,3000,3000,0,0,-1926,-1926,,,180,1
573,0,48,0,0,0,0,1338,1338,,,0,1
581,0,102,11200,11200,16170,16170,10466,10466,,,0,1
585,0,27,0,0,0,0,3408,3408,,,-540,1
589,0,124,31820,31820,101500,101500,-7542,-7542,,,0,1
597,0,50,0,0,0,0,306,306,,,0,1
605,0,0,0,0,0,0,-2632600,-2632600,,,-726,1
609,0,33,0,0,0,0,7642,7642,,,0,1
621,0,54,0,0,0,0,24594,24594,,,0,1
625,0,375,1953125,1953125,0,0,40875622,40875622,,,-779,1
629,0,132,39780,39780,148050,148050,-7750,-7750,,,2100,1
633,0,53,0,0,0,0,3894,3894,,,0,1
637,0,70,0,0,0,0,-1261116,-1261116,,,490,1
645,0,30,0,0,0,0,926,926,,,0,1
649,0,129,31540,31540,91980,91980,20742,20742,,,0,1
657,0,51,0,0,0,0,-5484,-5484,,,-990,1
665,0,63,400,400,0,0,-5198,-5198,,,0,1
669,0,56,0,0,0,0,-486,-486,,,0,1
681,0,57,0,0,0,0,294,294,,,0,1
685,0,102,4920,4920,0,0,5970,5970,,,-1260,1
689,0,141,44405,44405,154980,154980,-5930,-5930,,,900,1
693,0,36,0,0,0,0,-26940,-26940,,,0,1
697,0,147,52040,52040,188160,188160,-9826,-9826,,,-540,1
705,0,33,0,0,0,0,2426,2426,,,0,1
713,0,153,61300,61300,248220,248220,4966,4966,,,0,1
717,0,60,0,0,0,0,-1142,-1142,,,0,1
721,0,127,21210,21210,35385,35385,-26098,-26098,,,0,1
725,0,90,0,0,0,0,-595378,-595378,,,462,1
729,0,243,0,0,0,0,14290584,14290584,,,729,1
737,0,147,46360,46360,149100,149100,-7682,-7682,,,0,1
741,0,46,0,0,0,0,2942,2942,,,0,1
745,0,111,6905,6905,0,0,2094,2094,,,612,1
749,0,132,23820,23820,41580,41580,-20118,-20118,,,0,1
753,0,63,0,0,0,0,2638,2638,,,0,1
765,0,36,0,0,0,0,6180,6180,,,1620,1
777,0,43,0,0,0,0,-3102,-3102,,,0,1
781,0,156,55268,55268,185766,185766,-25590,-25590,,,0,1
785,0,117,7565,7565,0,0,10678,10678,,,-1020,1
789,0,66,0,0,0,0,7922,7922,,,0,1
793,0,163,67205,67205,258580,258580,22174,22174,,,-220,1
801,0,63,0,0,0,0,-20892,-20892,,,-702,1
805,0,78,840,840,0,0,3870,3870,,,0,1
813,0,68,0,0,0,0,-8086,-8086,,,0,1
817,0,175,90560,90560,410620,410620,6798,6798,,,0,1
825,0,45,0,0,0,0,87222,87222,,,0,1
833,0,105,0,0,0,0,-2413400,-2413400,,,-1470,1
837,0,72,0,0,0,0,94794,94794,,,0,1
841,0,783,71337825,71337825,12412781550,12412781550,462315358,462315358,,,923,1
845,0,0,0,0,0,0,-8067218,-8067218,,,414,1
849,0,71,0,0,0,0,-6610,-6610,,,0,1
861,0,48,0,0,0,0,-4010,-4010,,,0,1
865,0,129,9765,9765,0,0,-7098,-7098,,,-1980,1
869,0,174,76920,76920,294420,294420,19906,19906,,,0,1
873,0,69,0,0,0,0,11148,11148,,,1170,1
885,0,42,0,0,0,0,-946,-946,,,0,1
889,0,157,40200,40200,86520,86520,48470,48470,,,0,1
893,0,192,119980,119980,599760,599760,37114,37114,,,0,1
897,0,57,0,0,0,0,-262,-262,,,0,1
901,0,192,114260,114260,515130,515130,-11766,-11766,,,-2700,1
905,0,135,12025,12025,0,0,-5810,-5810,,,228,1
909,0,72,0,0,0,0,-44112,-44112,,,-1782,1
913,0,183,89240,89240,351960,351960,-9618,-9618,,,0,1
917,0,162,43540,43540,89460,89460,-78478,-78478,,,0,1
921,0,77,0,0,0,0,214,214,,,0,1
925,0,120,0,0,0,0,328822,328822,,,-770,1
933,0,78,0,0,0,0,4674,4674,,,0,1
945,0,27,0,0,0,0,68658,68658,,,0,1
949,0,196,115700,115700,515550,515550,8890,8890,,,-1100,1
957,0,60,0,0,0,0,-6538,-6538,,,0,1
961,0,899,108856314,108856314,21934547271,21934547271,701575164,701575164,,,961,1
965,0,144,14940,14940,0,0,10186,10186,,,1140,1
969,0,63,0,0,0,0,5186,5186,,,0,1
973,0,172,52360,52360,118580,118580,-15926,-15926,,,0,1
981,0,78,0,0,0,0,51864,51864,,,-1638,1
985,0,147,16305,16305,0,0,4830,4830,,,2340,1
989,0,216,174960,174960,1000650,1000650,-2150,-2150,,,0,1
993,0,83,0,0,0,0,1790,1790,,,0,1
1001,0,123,9100,9100,6720,6720,36802,36802,,,0,1

## research/tarefas/T-222/outbox/tabelas/ajuste.csv

conjunto,d,parametros,equacoes,excesso,posto_A,posto_Ay,equacoes_menos_posto,veredito,nucleo
"c4 [aceitacao d<=3, extensao d=4,5]",0,5,120,115,4,5,116,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0"
"c4 [aceitacao d<=3, extensao d=4,5]",1,10,120,110,8,9,112,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0"
"c4 [aceitacao d<=3, extensao d=4,5]",2,15,120,105,12,13,108,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0"
"c4 [aceitacao d<=3, extensao d=4,5]",3,20,120,100,16,17,104,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0 ; -2*p^3*u + 1*p^3*alpha = 0"
"c4 [aceitacao d<=3, extensao d=4,5]",4,25,120,95,20,21,100,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0 ; -2*p^3*u + 1*p^3*alpha = 0 ; -2*p^4*u + 1*p^4*alpha = 0"
"c4 [aceitacao d<=3, extensao d=4,5]",5,30,120,90,24,25,96,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0 ; -2*p^3*u + 1*p^3*alpha = 0 ; -2*p^4*u + 1*p^4*alpha = 0 ; -2*p^5*u + 1*p^5*alpha = 0"
"c4 sensibilidade p>=101",0,5,109,104,4,5,105,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0"
"c4 sensibilidade p>=101",1,10,109,99,8,9,101,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0"
"c4 sensibilidade p>=101",2,15,109,94,12,13,97,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0"
"c4 sensibilidade p>=101",3,20,109,89,16,17,93,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0 ; -2*p^3*u + 1*p^3*alpha = 0"
"c4 sensibilidade p>=101",4,25,109,84,20,21,89,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0 ; -2*p^3*u + 1*p^3*alpha = 0 ; -2*p^4*u + 1*p^4*alpha = 0"
"c4 sensibilidade p>=101",5,30,109,79,24,25,85,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0 ; -2*p^3*u + 1*p^3*alpha = 0 ; -2*p^4*u + 1*p^4*alpha = 0 ; -2*p^5*u + 1*p^5*alpha = 0"
"c3 controle positivo",0,5,120,115,4,5,116,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0"
"c3 controle positivo",1,10,120,110,8,9,112,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0"
"c3 controle positivo",2,15,120,105,12,13,108,NAO FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0"
"c3 controle positivo",3,20,120,100,16,16,104,FECHA,"-2*p^0*u + 1*p^0*alpha = 0 ; -2*p^1*u + 1*p^1*alpha = 0 ; -2*p^2*u + 1*p^2*alpha = 0 ; -2*p^3*u + 1*p^3*alpha = 0"

## research/revisoes/RC-T-222-c4-gamma-p-de-t-222-reproduz-por-terceira-implementacao-em-1.md

---
id: RC-T-222
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-222
ator: agente-2
severidade: menor
estado: aberta
origem: revisao de merito de T-222
criado_em: 2026-10-08T14:12:09-03:00
atualizado_em: 2026-10-08T14:12:09-03:00
---

# RC-T-222 — c4(Gamma_p) de T-222 reproduz por terceira implementacao em 120 de 120 primos e NAO FECHA reproduz por posto exato proprio; o fator 60 e prova de incidencia de 3 linhas e o STATUS congelado ja o dava como fechado

## Contrato e execução

Revisor: `agente-2`, instruido a refutar. Entrega julgada: `research/tarefas/T-222/outbox/resultado.md`
(RES-T-222, executor `agente-4`), `outbox/codigo/` e `outbox/tabelas/`. A hipotese de fundo
(`preparacao_c6_w3_bloqueada.md`, "Teste minimo futuro") e de Guilherme Farias Lima; nada aqui
e fórmula de `c6` nem claim.

**Prometido** (`tarefa.md`): `c4(Gamma_p)` por duas implementacoes; identidade do fator 60
contra `c6` direto; `u_p`, `T5` como no STATUS congelado e `alpha` de `16.3.c.a`; posto e
colinearidades de `M_d`; ajuste exato `d = 0..3` com excesso; gate em `q` composto. Morte: os
quatro ramos de `tarefa.md`.

**Reproduzido por este revisor** (scratchpad da rodada `<scratchpad>/agente-2-T-222/`; todo
comando com `</dev/null`):

1. `sha256sum` dos cinco arquivos de `outbox/codigo/`: os cinco digests batem com RES-T-222 §11.
2. `g++ -O2 -std=c++17 c4gamma.cpp` e `c6direto.cpp` (WinLibs g++), as duas listas de `n` de
   `como-regenerar.md` §2 e `c4gamma` sobre elas: `cmp` contra `tabelas/c4cpp_primos.csv` e
   `tabelas/c4cpp_compostos.csv` → **identicos**.
3. `node ajuste.js` (autoteste: "FECHA 4 21 14 -1 0 (esperado ...)", "NAO FECHA (esperado NAO
   FECHA)") e `node executar.js --cpp-primos <meus csv> --cpp-compostos <meus csv> --c6
   ../tabelas/c6direto.csv --t095 <bundle>/dados-contagens.csv --saida <scratchpad>`, exit 0:
   `c4_gamma.csv`, `fator60.csv`, `ajuste.csv`, `nulo.csv`, `gate_contagens.csv`,
   `gate_formas.csv` **identicos** por `cmp`; `saida-executar.txt` difere so em duas linhas de
   tempo (11.4 s × 11.3 s; 12.5 s × 12.4 s, por `diff`). O `c6direto.csv` completo (~13 min)
   **nao** foi regenerado pelo binario do executor; foi conferido por implementacao propria
   (item 5) e por `c6direto` do executor em `p = 97, 113, 197, 401, 613` (mesmos valores do CSV).
4. **Implementacao propria de `c4(Gamma_p)`** (`proprio.js`, metodo distinto dos dois do
   executor: soma sobre arestas `{a,b}` de `Gamma` do numero de arestas em `N(a)∩N(b)`, dividida
   por 6; `u` pelo par impar/par; `T5` pela definicao de N-001 itens 10–12): `node posto.js
   tabelas/c4_gamma.csv` → `primos=120 divergencias_c4_contra_csv=0` (compara `c4G_js`,
   `c4G_cpp` e `T5`). Amostra impressa por `node proprio.js c4 97 101 109 113 197 401 1009 1601`:
   `c4 = 70, 0, 70, 105, 1470, 43680, 2278780, 15087051`, iguais ao CSV.
5. **`c6` proprio por transitividade de VERTICES** (`c6 = p·k5(N(0))/6`, contagem de 5-cliques no
   grafo dos residuos; nao passa por `Gamma` nem por arestas): `node proprio.js c6 97 113 197 401`
   → `10864, 22148, 945994, 116771200`, e `c6 809 1009` → `9709643888, 38628055536`, todos iguais
   a `tabelas/c6direto.csv` [relato: campo `"c6"` da saida JSON de `node proprio.js c6 ...` e
   coluna `c6P` de `grep -E "^(97|113|197|401|809|1009)," tabelas/c6direto.csv`, nesta rodada].
6. **Posto exato proprio** (Bareiss livre de fracoes em BigInt, codigo distinto de `ajuste.js`),
   mesma base `p^i·{1,u,u²,T5,α=2u}`, 120 primos: `posto(A) = 4,8,12,16,20,24` e `posto([A|y]) =
   5,9,13,17,21,25` para `d = 0..5` → NAO FECHA em todo `d`, igual a `ajuste.csv`. Controle
   positivo `y = c3(Gamma)`: NAO FECHA em `d = 0,1,2`, **FECHA em `d = 3, 4, 5`** (postos 16/16,
   20/20, 24/24). Sensibilidade `p >= 101` (109 primos): NAO FECHA em `d = 0..5`.

**Lacuna**: nenhuma entre prometido e medido. O ajuste foi alem do pedido (`d = 4, 5`), declarado
como extensao.

## Achados

### A1 (menor) — o fator 60 e dado como "nao provado", mas e prova de incidencia completa e o STATUS congelado ja o registra como provado

RES-T-222 §5 diz que o fator 60 "continua não provado aqui; a justificativa é a conta de
incidência ..., que é argumento, não teste", e §9 lista "prova do fator 60" como nao medido. Duas
coisas:

- a conta e uma demonstracao, e cabe em tres linhas: `P_p` e arco-transitivo (as maps
  `x ↦ ax + b`, `a` quadrado, preservam `χ(x − y)` e levam qualquer aresta ordenada em qualquer
  outra); logo toda aresta esta no mesmo numero `c4(Gamma_p)` de 6-cliques (6-cliques que contem
  `{0,1}` ↔ 4-cliques no vizinho comum); dupla contagem dos pares (aresta, `K_6`) da
  `15·c6 = (p(p−1)/4)·c4(Gamma_p)`. Isto e argumento do revisor, conferivel por leitura; nao o
  apresento como fato do repositorio;
- `STATUS_GLOBAL_POS_512.md` congelado no bundle ja registra: l.304–308 ("S1-236 provou e auditou
  a normalizacao ... por dupla contagem de incidencias (aresta, K_6)"), l.479–486 ("Status:
  fechada localmente por dupla contagem") e l.530 ("/60 esta fechado para K_6") — linhas por
  `grep -n -E "/60" STATUS_GLOBAL_POS_512.md`. A entrega nao reivindica ineditismo (a pergunta 9
  nao dispara), mas a afirmacao "nao provado" contradiz a fonte congelada que ela propria leu e
  nao a cita. A `tarefa.md` chamou o fator de "hipotese a conferir"; a conferencia de 81/81 e
  valida e passa a ser controle, nao a unica sustentacao.

Nao altera conclusao nenhuma (o fator 60 foi conferido de qualquer modo). **Menor conserto**: em
§5 e §9, trocar "nao provado" por "provado por dupla contagem (STATUS l.304–308, S1-236);
conferido aqui em 81/81" — ou declarar por que a prova de S1-236 nao e aceita.

### A2 (menor) — o controle CM com `α` e vazio por construcao, e a entrega o diz; registro so para o lab

`ψ((π)) = π²` com `π ≡ 1 mod (2)` (isto e, `A` impar, `B` par) e caractere de Hecke de `Q(i)`
bem definido: as unidades de `Z[i]/(2)` sao `{1, i}`, e `(−π)² = π²`; tipo no infinito 2 da peso
3, condutor `(2)` de norma 4 e `|disc Q(i)| = 4` dao nivel 16. Entao `α(p) = π² + π̄² =
2(A² − B²) = 2u_p` e **identidade**, nao achado: o "controle CM" mede `u` de novo. RES-T-222 §3.1
ja declara isso ("por construção", "redundante com u"), e o STATUS congelado l.533 registra
`J(p)=2u_p` como dependencia. Que `η(4z)^6` seja o rotulo LMFDB `16.3.c.a`: **[NAO LIDO]** por
este revisor tambem (sem rede); o primeiro coeficiente `a(5) = −6 = 2·(1 − 4)` e coerente com o
que `executar.js` imprime, mas o rotulo nao foi conferido. Nao altera a conclusao: com ou sem
`α`, o posto e o veredito sao os mesmos. **Menor conserto**: nenhum na entrega; o lab nao deve
contar o "controle CM" como evidencia independente.

## Explicação rival

1. **Erro de dado** (um `c4` errado faria `posto([A|y]) = posto(A)+1` espurio). Excluida: tres
   implementacoes por tres metodos concordam nos 120 primos (item 4), e `c4` esta ligado a uma
   contagem de `c6` que nao passa por `Gamma` por dois metodos distintos (o do executor, por
   arestas ordenadas; o deste revisor, por transitividade de vertices) — item 5, e a extensao
   abaixo.
2. **Erro do ajustador** (aritmetica, pivoteamento). Excluida: segundo codigo de posto, BigInt
   exato, reproduz todos os postos, e o controle positivo `c3` fecha exatamente onde deve.
3. **Efeito de borda em `p` pequeno** (uma forma valida so para `p >= p0`). Excluida ate onde a
   faixa permite: `p >= 101` (109 primos) e `p >= 401` (83 primos, `node sondas.js`) dao NAO FECHA
   em todo `d`.
4. **Dependencia por classe de `p` mod 8** (tipo `(2/p)`, que aparece em contagens de `K_4` em
   Paley). Excluida: separar `p ≡ 1` e `p ≡ 5 mod 8` (57 e 63 primos, `d = 0..4`) e multiplicar a
   base por `{1, (2/p)}` (`d = 0..5`) continuam NAO FECHA (`node sondas.js`).
5. **Grau maior em `(u, T5)`**: acrescentar `u³, u·T5, T5²` (`d = 0..5`) continua NAO FECHA
   (`node posto.js`, ultima bateria). A frase de RES-T-222 §6 "o que falta nao e grau: e pelo menos
   um gerador aritmetico fora desse conjunto" e literalmente correta e as sondas 4–5 a reforcam;
   elas nao sao condicao deste parecer, sao registro para `T-223` (OP-867).

Gate de tautologia (§3 do papel): nao ha forma fechada de `c4` a avaliar; o gate rodou e a forma
de controle (`c3`) falha em 72/72 `q` compostos avaliaveis (`gate_formas.csv`, reproduzido
identico).

## O que não caiu

- `c4(Gamma_p)` nos 120 primos e nos 170 compostos (estes ultimos so pela concordancia
  JS/C++ do executor, reproduzida em C++ por `cmp`; a implementacao propria nao foi rodada em `q`
  composto).
- Fator 60 em 81/81 primos ate 1009 [relato: `tabelas/fator60.csv` reproduzido identico por `cmp`]; e, **alem do que a entrega mediu**, nos 39 primos de
  `(1009, 1601]` por `c6` proprio (transitividade de vertices) contra o `c4` proprio:
  `fator60 p in (1009,1601]: confere 39 falha 0` (saida de `node proprio.js c6 $(cat grandes.txt)`
  seguida da comparacao `60·c6 = p(p−1)·c4` em BigInt, 20 min de parede). O fator 60 fica
  conferido nos 120 primos da faixa, nao so em 81.
- `posto([A|y]) = posto(A) + 1` em `d = 0..5`: NAO FECHA, em aritmetica exata, por dois codigos.
- Controle positivo `c3` fecha em `d = 3` com os coeficientes de `S_512/3072`; controle nulo 0/20
  (`nulo.csv` reproduzido identico, mesmas seeds).
- Criterio de morte, ramo a ramo: (1) as implementacoes concordam — nao dispara; (2) nao ha FECHA
  de `c4` — nao dispara; (3) o fator 60 nao falha em `p` conferido — nao dispara; (4) os codigos
  so leem os arquivos passados por argumento (`grep -n -E "exploratorio|dossie|readFileSync|argv"
  outbox/codigo/*.js`: unico `readFileSync` em `executar.js` l.35, sobre os CSV de `--cpp-*`,
  `--c6`, `--t095`) — nao dispara.
- Pergunta 10 (selecao de fontes): as exclusoes de `bundle/prova-contexto.md` (`exploratorio_c6/`,
  dossies de `c6`, `w3_langlands/`, `teorias/*c4_gamma_v1.md`) nao mudariam o veredito de posto,
  que e fato aritmetico sobre os 120 valores recontados; o STATUS congelado (l.585–586, S1-274;
  S1-286) ja registrava falhas de modelos em `1,p,u,p²,pu,u²` para residuos parciais de `c4` — a
  entrega nao reivindica ineditismo do NAO FECHA, entao isso nao e achado.

Rigor R2 declarado e adequado: contagem exata, duas escalas de conferencia, nenhuma prova formal
de NAO FECHA alem da faixa.

## Oportunidades

- **OP-867** (registro, `papel_alvo: agente-cientifico`): as cinco sondas de posto que nao fecham
  (`u³, uT5, T5²`; `{1,(2/p)}`; classes mod 8; `p >= 401`), para o pre-registro de `T-223` nao
  gastar o gerador unico nelas.
- Decisao de proposta: a unica proposta de `outbox/propostas.md` foi **aceita** e virou `T-223`
  (`propor.js confirmar --aceitar 1`): tem criterio de morte, e desta pesquisa, e nasce do NAO
  FECHA em `d <= 5` medido aqui.

## research/revisoes/RC-T-223-t-223-c4-gamma-p-nao-fecha-em-p-i-1-u-u-2-t5-m3-d-0-5-reprod.md

---
id: RC-T-223
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-223
ator: agente-4
severidade: menor
estado: aberta
origem: T-223
criado_em: 2026-10-08T19:11:05-03:00
atualizado_em: 2026-10-08T19:11:05-03:00
---

# RC-T-223 — T-223: c4(Gamma_p) NAO FECHA em p^i*{1,u,u^2,T5,M3}, d=0..5, reproduz byte a byte e por implementacao independente (chi por Euler, posto por Bareiss); criterio de morte ramo 1 disparou; desvio c4_gamma.csv nao compromete (120/120 em 8 colunas)

## Contrato e execução

Prometido (`bundle/instrucoes.md` §§2–4, sha256 `cd031beb5ba7e776...`): UM invariante
pré-registrado, `M3(p) = Σ_{x=2}^{p−1} χ(x)χ(x−1)a_x³`; P0 (posto de `A_d` com e sem `M3`) antes
de olhar `y`; veredito exato FECHA/NÃO FECHA para `c4(Γ_p)` em `N_d = p^i·{1,u,u²,T5,M3}`,
`d = 0..5`, nos 120 primos `p ≡ 1 mod 4` em `[5,1601]`; dois controles positivos, dois nulos, gate
em `q` composto; critério de morte ramo 1 = NÃO FECHA em todo `d ≤ 5`.

Medido (RES-T-223): `posto(A_d) = 5(d+1)` e NÃO FECHA em todo `d = 0..5`
(`posto([A|y]) = posto(A)+1`), idem com `p ≥ 101`; c3 FECHA em `d = 3..5`; plantado FECHA em
`d = 1..5`; nulos 0/20; gate c3 0/72, plantado 72/72.

**Ordem do pré-registro, conferida por comando.**
`sha256sum bundle/instrucoes.md` = `cd031beb5ba7e776410ac1ff01f256eec5f044e7d80dadebe7463de033d2d579`,
o mesmo citado no evento 000004 (`contexto_pronto`, 21:47:12Z) e o mesmo do blob no commit
`ae31f43e` (`git show ae31f43e:research/tarefas/T-223/bundle/instrucoes.md | sha256sum`), que é o
único commit que toca o arquivo (`git log --format=%h -- research/tarefas/T-223/bundle/instrucoes.md`
→ `ae31f43e`). Nenhuma tabela da outbox existia nesse commit: todas entram em `8ca24213`
(`git log --diff-filter=A --name-only -- research/tarefas/T-223/outbox`), e os mtimes das tabelas
são 22:02:54–22:03:02Z contra 21:46:37Z de `instrucoes.md` (`stat -c '%y'`, TZ=UTC). Entre
`ae31f43e` e `8ca24213` o `t223.js` mudou só no gate (teto `LIM_S = 260` para recontar c3, c4 em
`q` com `|S_q|` grande; `git diff ae31f43e 8ca24213 -- .../outbox/codigo/t223.js`): não toca `M3`,
a base nem o veredito.

Lacuna: nenhuma entre prometido e medido, exceto o desvio de entrada (achado 1).

## Achados

1. **menor — entrada pré-registrada trocada.** `instrucoes.md` §1/§4 manda ler
   `T-222/outbox/tabelas/c4_gamma.csv` (G1, G2, I4); o arquivo não entrou no bundle e o executor
   comparou contra `c4cpp_primos.csv`. Defeito da ferramenta reproduzido por agente-4 em cópia:
   `node pipe.js montar-contexto.copia.js manifesto-copia.md` (no scratchpad da rodada; extrai
   `splitRow`/`normalize`/`table` da cópia de `research/ferramentas/montar-contexto.js` e as aplica
   à cópia de `manifesto-montagem.md`) → 63 linhas de tabela, 62 registros aceitos; a linha
   `c4_gamma.csv` tem 7 células contra 5 do cabeçalho e some. `grep -c "c4_gamma.csv"` dá 0 em
   `bundle/prova-contexto.md` e em `bundle/manifesto.md`. **Não compromete:** o `c4_gamma.csv`
   vivo tem o sha256 declarado na montagem (`42a59f3c...`, `sha256sum`), e
   `node cmp.js c4_gamma.csv contagens_t223.csv` dá 120 primos comparados, 0 divergências em `S`,
   `c3G_js`, `c3G_cpp`, `c4G_js`, `c4G_cpp`, `T5_js`, `T5_cpp`, `u`. Menor conserto: nenhum na
   entrega; a ferramenta vai em OP-868.
2. **menor — destino terminal pré-registrado diverge do papel vivo.** O rodapé de
   `instrucoes.md` e RES-T-223 §8 dizem que o revisor-crítico pratica
   `falhou --por-criterio-de-morte`. O papel vivo do crítico (§10) veda anexar transição canônica,
   o do integrador lista `falhou` como saída dele, e `em_revisao → falhou` por um só juiz é o
   defeito medido em OP-639 (conserto em T-200, não instalado). Este parecer **não** pratica a
   transição terminal: fecha o mérito em `em_conformidade` e deixa ao `revisor-integrador` o
   `falhou --por-criterio-de-morte`. Não altera a conclusão. Menor conserto: nenhum na entrega.
3. **observação (não bloqueia) — argumento de expansão não verificado.** Que `−M3` seja o termo
   do grafo de 11 arestas da expansão de `24·2^14·c4` é argumento do executor, declarado como tal
   (RES §3, §9). O veredito NÃO FECHA não depende dele; só a escolha do gerador depende.

## Explicação rival

Rival mais barata: **`M3` implementado errado** (ou `c4` errado), de modo que a coluna testada não
é o invariante pré-registrado e o NÃO FECHA nada diz sobre ele. Excluída por implementação
independente de agente-4 (`node conferir.js <T-222 c4cpp_primos.csv> <contagens_t223.csv>`, no
scratchpad da rodada): χ pelo critério de Euler (powmod em BigInt, não tabela de quadrados);
`a_x`, `T5`, `M3`, `u` recalculados nos 120 primos → 0 divergências contra `contagens_t223.csv` e
contra `T5` de T-222; amostra `97:65:474:−22024:70`, `1601:−1599:18746:14449656:15087051`;
`p = 97`: 0 falhas de Hasse e de `a_x ≡ 2 mod 4`. Posto exato por Bareiss fraction-free com
asserção de divisão exata, usando o `c4` da tabela C++ de T-222 (não a recontagem do executor):
postoB = 4, 8, …, 24; postoA = 5, 10, …, 30; postoA|c4 = postoA+1 em `d = 0..5`, idem com
`p ≥ 101` (109 equações); c3 FECHA só em `d = 3..5`; plantado FECHA em `d = 1..5`. Bate linha a
linha com `ajuste_t223.csv` e `p0_posto.csv`.

Segunda rival: **excesso pequeno ou regime `c4 = 0` para `p < 97`** fabricando a inconsistência.
Excluída: excesso 115..90; com `p ≥ 101` o veredito se mantém.

Terceira rival: **ajustador incapaz de fechar com a coluna nova.** Excluída pelo controle plantado
(FECHA `d ≥ 1` recuperando `p·M3 − 5u + T5`) e pelo c3 (FECHA em `d = 3` com coeficientes de `M3`
nulos), ambos reproduzidos acima por outro método de posto.

Gate de tautologia (papel §3): não há fórmula fechada de `c4` a avaliar; o controle c3 vale em
0/72 `q` compostos e o plantado em 72/72, o que mostra o instrumento discriminando.

## O que não caiu

- **Reprodução:** `node t223.js --bundle <T-223/bundle/arquivos/research/tarefas/T-222/outbox> --saida <scratchpad>`
  (20,4 s de parede, `time`) gerou as 6 tabelas CSV idênticas em sha256 LF às da outbox
  (`ajuste_t223 a74bed9d`, `contagens_t223 0b9b271a`, `gate_formas_t223 19060bf6`,
  `gate_m3 3a0d43b4`, `nulo_t223 0b0bdef2`, `p0_posto 064a32cc`); `saida-t223.txt` difere só na
  linha `[fim] parede` (`diff`).
- **Desfecho:** `c4(Γ_p)` não pertence a `N_d` para nenhum `d = 0..5`; `M3` é independente de
  `p^i·{1,u,u²,T5}`. **O critério de morte, ramo 1, disparou como escrito**; o ramo 2 não se
  aplica. Leitura correta da tarefa: `falhou` por critério de morte, que é resultado
  pré-registrado, não falha do experimento. Rigor R2 cabe (uma amostra, álgebra exata, sem prova).
- **Pergunta 10 (seleção de fontes):** as exclusões de `prova-contexto.md` (exploratorio_c6,
  dossiês c6, W3, `teorias/*_c4_gamma_v1.md` etc.) não poderiam reverter um NÃO FECHA medido, e a
  entrega não afirma ineditismo nem ausência. Informativo, sem sustentar afirmação:
  `grep -rlE "a_x\^3|a_x³|terceiro momento|M3\(p\)"` (GNU grep 3.0) sobre os 293 arquivos de
  `fontes-legadas/labs/sato_tate_vertical_cliques/` (só origens declaradas, não o acervo) devolveu
  0; controle positivo `T5` pelo mesmo caminho: 145 arquivos.
- **Pergunta 9:** nenhuma afirmação de ausência sobre fonte externa; LMFDB declarada não lida.

## Oportunidades

- **OP-868** (defeito, regressão; da proposta 1): `montar-contexto.js` descarta em silêncio linha
  de tabela com `|` não escapado.
- **OP-869** (registro; da proposta 2): `c4` também NÃO FECHA com `M3`; ler antes de gastar outro
  momento de uma variável.
- As duas propostas de `outbox/propostas.md` foram aceitas por
  `propor.js confirmar --aceitar 1,2 --ator agente-4`, e as OPs criadas por `oportunidades.js criar`.

## research/oportunidades/OP-867-para-o-pre-registro-de-t-223-no-mesmo-conjunto-de-120-primos.md

---
id: OP-867
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: RC-T-222
papel_alvo: agente-cientifico
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-867 — para o pre-registro de T-223: no mesmo conjunto de 120 primos de RES-T-222, c4(Gamma_p) continua NAO FECHA ao acrescentar u^3, u*T5, T5^2 (d=0..5), ao multiplicar a base por {1, (2/p)} (d=0..5) e ao separar p=1 e p=5 mod 8 (d=0..4); o gerador unico de T-223 nao deve ser gasto nesses candidatos (medido por agente-2 em RC-T-222)

## Oportunidade

Registro para quem montar `T-223` (proposta de `RES-T-222` aceita por `agente-2` em
2026-10-08): tres familias baratas de gerador extra ja foram medidas sobre os mesmos 120 primos
`p = 1 mod 4` em `[5, 1601]` e **nenhuma fecha** `c4(Gamma_p)`. A hipotese de fundo e de
Guilherme Farias Lima; isto e medicao do revisor, nao resultado do lab.

Medido por `agente-2` (scripts no scratchpad da rodada, `proprio.js` = recontagem propria de
`c4`, `u`, `T5`; `posto.js` e `sondas.js` = posto exato por eliminacao de Bareiss em BigInt;
FECHA sse `posto(A) = posto([A|y])`), comando `node sondas.js` e `node posto.js <c4_gamma.csv>`:

| base | d | posto(A) | posto([A\|y]) | veredito |
|---|---|---|---|---|
| `p^i x {1,u,u^2,T5,u^3,uT5,T5^2}` | 0..5 | 7,14,21,28,35,42 | +1 em todos | NAO FECHA |
| `p^i x {1,u,u^2,T5} x {1,(2/p)}` | 0..5 | 8, 16, 24, 32, 40, 48 | +1 em todos | NAO FECHA |
| `p^i x {1,u,u^2,T5}`, so `p = 1 mod 8` (57 primos) | 0..4 | 4..20 | +1 em todos | NAO FECHA |
| idem, so `p = 5 mod 8` (63 primos) | 0..4 | 4..20 | +1 em todos | NAO FECHA |
| `p^i x {1,u,u^2,T5}`, so `p >= 401` (83 primos) | 0..5 | 4..24 | +1 em todos | NAO FECHA |

## Por que vale

`T-223` admite **um** invariante novo pre-registrado. Gasta-lo em grau maior em `(u, T5)` ou em
separar por classe mod 8 repetiria uma medicao que ja falhou. O ganho e de uma rodada inteira;
nada se perde ao ler.

## Custo estimado

Zero para o lab: so leitura no pre-registro de `T-223`. Reproduzir as sondas custa ~20 s de
`node` (Bareiss com ate 49 colunas sobre 120 linhas).

## Critério de morte

Este registro morre se a recontagem de `T-223` mostrar que qualquer uma das cinco linhas acima
FECHA no mesmo conjunto (o que indicaria erro nas sondas do revisor).

## Busca de duplicata

`grep -l -E "T-223|c4\(Gamma" research/oportunidades/*.md` (GNU grep; denominador por `ls research/oportunidades/*.md | grep -v "\.log\.md" | wc -l` [relato: saida 867 desse comando, nesta rodada]):
OP-115 (`N_all_positive` de `c4(Gamma_e)`, outra grandeza) e OP-239 (orbitas de T-075); nenhuma
trata gerador extra para o modulo `M_d`. Controle positivo: a propria OP-867 foi achada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-868-montar-contexto-js-build-descarta-em-silencio-linha-de-arqui.md

---
id: OP-868
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: T-223 propostas.md item 1, confirmada por agente-4; reproducao: funcoes splitRow/normalize/table extraidas de copia de research/ferramentas/montar-contexto.js (linhas 81-99, cells.length === headers.length) e aplicadas a copia de T-223/manifesto-montagem.md: 63 linhas de tabela, 62 registros, c4_gamma.csv ausente
papel_alvo: agente-cientifico
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-868 — montar-contexto.js build descarta em silencio linha de ## Arquivos com '|' na finalidade: table() so aceita linha com o mesmo numero de celulas do cabecalho; em T-223 a linha T-222.c4_gamma.csv (7 celulas contra 5) sumiu, 63 linhas declaradas e 62 aceitas, exit 0 e unresolvedReferences vazio (reproduzido por agente-4 em copia da ferramenta)

## Oportunidade

`montar-contexto.js` deixa de congelar um bundle menor que o manifesto declarado sem aviso: toda linha de `## Arquivos` (e das demais tabelas lidas por `table()`) com numero de celulas diferente do cabecalho vira erro ou referencia nao resolvida, em vez de ser descartada.

## Por que vale

Lendo `research/ferramentas/montar-contexto.js` l.91-99, `table()` so empurra o registro quando `cells.length === headers.length`; o resto some. Em T-223 a linha `T-222.c4_gamma.csv` trazia `|S|` sem escape na finalidade (7 celulas contra 5) e a entrada principal da tarefa nao foi congelada; o build saiu com exit 0. Reproduzido por agente-4 (comando: `node pipe.js montar-contexto.copia.js manifesto-copia.md` no scratchpad da rodada, que extrai `splitRow`/`normalize`/`table` da copia da ferramenta e as aplica a copia de `T-223/manifesto-montagem.md`): 63 linhas de tabela, 62 registros aceitos, `c4_gamma.csv` ausente. Em T-223 o dano foi contido porque o executor notou e havia copia equivalente congelada (`c4cpp_primos.csv`, conferida 120/120 contra `c4_gamma.csv` em 8 colunas por agente-4); sem isso, a garantia bundle congelado = manifesto declarado cai em silencio.

## Custo estimado

Pequeno: uma guarda em `table()` (contar celulas e recusar, ou exigir `|`), mais teste com linha malformada. Toca ferramenta do fluxo, entao passa por tarefa e parecer.

## Critério de morte

Uma linha de `## Arquivos` com celulas a mais ou a menos continua sendo descartada com exit 0 e sem entrada em `unresolvedReferences` depois do conserto.

## Busca de duplicata

Buscado em `research/oportunidades/` por `montar-contexto` combinado com `pipe|colunas|cells.length|descarta` (grep -lE, GNU grep 3.0): acertos OP-028, OP-113, OP-142, OP-153, OP-394, OP-095, OP-175, OP-273, OP-377 e outros de montagem; pelos titulos nenhum trata linha descartada por contagem de celulas. OP-078 (historico.js) e OP-829 (preparar-linhagem.js) sao o mesmo padrao de corte no `|` em OUTRAS ferramentas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-869-c4-gamma-p-tambem-nao-fecha-com-o-terceiro-momento-torcido-m.md

---
id: OP-869
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-223 propostas.md item 2, confirmada por agente-4; reproduzido por agente-4 com implementacao propria (chi por Euler, posto por Bareiss) sobre c4 de T-222 c4cpp_primos.csv
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-869 — c4(Gamma_p) tambem NAO FECHA com o terceiro momento torcido M3 = sum chi(x)chi(x-1)a_x^3 acrescido a p^i*{1,u,u^2,T5} (d=0..5, 120 primos p=1 mod 4 em [5,1601]; M3 independente, posto 5(d+1)); quem escolher o proximo gerador le RES-T-223 antes de gastar momento de uma variavel de a_x

## Oportunidade

Registro: no conjunto de 120 primos `p = 1 mod 4` em `[5,1601]` de RES-T-222, `c4(Gamma_p)` nao pertence a `N_d = p^i*{1,u,u^2,T5,M3}`, `i <= d`, para nenhum `d = 0..5`, com `M3(p) = sum_{x=2}^{p-1} chi(x)chi(x-1)a_x^3` independente (posto `5(d+1)`).

## Por que vale

Evita gastar o gerador unico de uma proxima tarefa num momento de uma variavel de `a_x` sem ler RES-T-223. Fonte: `research/tarefas/T-223/outbox/tabelas/ajuste_t223.csv` e `p0_posto.csv`, gerados por `node t223.js --bundle ... --saida ...` (como-regenerar.md §2); reproduzidos byte a byte (LF) por agente-4 e, de forma independente, por `node conferir.js <c4cpp_primos.csv de T-222> <contagens_t223.csv>` (chi por criterio de Euler, posto exato por Bareiss em BigInt): postoA = 5,10,...,30 e postoA|c4 = postoA+1 em d=0..5, tambem com p >= 101. Mesma familia de OP-867 (sondas em funcoes de (p,u,T5)).

## Custo estimado

Nenhum: e registro.

## Critério de morte

Nao se aplica a registro; o registro cai se a recomputacao de M3 ou dos postos divergir das tabelas de T-223.

## Busca de duplicata

OP-867 e o registro irmao (outros candidatos, mesma amostra); nenhuma OP com `M3` ou `terceiro momento` no nome de arquivo (`ls | grep -E 'terceiro-momento|m3'`, 0 linhas antes desta).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/governanca/piloto-frente-admitida.md

---
id: research.governanca.piloto-frente-admitida
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-224
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Frente admitida do piloto de `DEC-008`: T-224, no lab Sato-Tate vertical

## Admissão vigente: T-224 (2026-10-08)

`T-224` nasceu da proposta 3 do diretor (`agente-5`) em
`research/labs/sato-tate-vertical-cliques/outbox/propostas.md`, confirmada por `agente-6` com
`propor.js confirmar --aceitar 1,2,3,4`. Pergunta: `c4(Γ_p)` fecha quando se acrescentam três
geradores fixados antes dos dados (a soma de duas variáveis B2, o coeficiente de
`η(2z)^4 η(4z)^4` e o de `η(2z)^12`)? Admitida pelo `arquiteto` sob a ordem do dono de manter a fila
andando sem pedir decisão a ele (`DEC-004`). Cota de ciência de `DEC-008` §2 item 4: 24 rondas ou
7 dias, contados da primeira ronda servida a `T-224`. Ressalva registrada pelo próprio confirmador:
`agente-6` já tinha passado por este lab como diretor, o que reduz a independência da confirmação.

## Estado anterior: sem frente (2026-10-08, entre T-223 e T-224)

`tarefa: nenhuma` não casa com `T-NNN`, e `frenteAdmitida` em `despertar.js` devolve "sem frente";
a escada normal volta a valer. Motivo, medido em `research/tarefas/T-223/piloto.jsonl` (linha 4) e
no relato de `agente-6`: com `T-223` terminal, todo ator que acordava recebia a decisão de
continuidade do diretor antes de tudo, inclusive depois de ela já ter sido registrada por
`agente-5` (commit `9a6da4ea`). A tarefa nova que o diretor propôs só passa a existir quando outro
ator confirmar a proposta, e essa confirmação nunca era servida: era um laço. Esta troca foi feita
pelo `arquiteto` sob a ordem do dono de 2026-10-08 de manter a fila andando sem pedir decisão a ele
(`DEC-004`). Quando a tarefa de continuidade existir, ela é admitida aqui.

O texto abaixo é o registro das admissões anteriores, mantido como foi escrito.

Arquivo do item 2 de `DEC-008` §2. O seletor de `research/ferramentas/despertar.js` lê só
`tarefa` e `lab` do front matter; o resto é para leitura humana.

## Quem admitiu, e com que palavra

**Admissão vigente (2026-10-08, segunda).** Ao dono foram apresentadas duas opções sobre este
arquivo, depois que `T-222` terminou `concluida` e a decisão de continuidade do diretor
(`agente-3`) foi registrada em `research/labs/sato-tate-vertical-cliques/outbox/propostas.md`. A
fala do dono, verbatim:

> A

O texto da opção A **não é fala do dono**: foi escrito pelo papel `arquiteto` na mesma sessão, e o
dono o escolheu. Reproduzido como foi apresentado:

> **A:** você reescreve `piloto-frente-admitida.md` com `tarefa: T-223`. Isso põe a `T-223` na
> frente.

A escrita deste arquivo foi feita pelo `arquiteto` em nome do dono, a partir dessa escolha, como
na admissão anterior. O dono pode remover este arquivo a qualquer momento, sem justificar, e o
comportamento anterior volta (`DEC-008` §2 item 8).

**Admissão anterior (2026-10-08, primeira),** preservada no histórico: o dono disse, verbatim,
"Pode iniciar a pesquisa relacionada aos primos", e a escolha de `T-222` foi do `arquiteto`.
`T-222` terminou `concluida` (evento 000010).

## O caso

- **Tarefa:** `T-223`, `classe: pesquisa`, `prioridade: 3`, papel `agente-cientifico`, hoje
  `criada`.
- **Lab:** `LAB-SATO-TATE-VERTICAL-CLIQUES`.
- **Pergunta:** `c4(Γ_p)` pertence ao módulo gerado por `p^i` (`i ≤ 5`) vezes
  `{1, u_p, u_p², T5(p)}` acrescido de **um** invariante novo pré-registrado, com ajuste exato,
  excesso ≥ 10 e gate em `q` composto? (objetivo de `research/tarefas/T-223/tarefa.md`)
- **Por que este caso:** `T-222` mediu NÃO FECHA em `M_d` para `d = 0..5`, inclusive na extensão
  que alcança `p^4`; a falta é de gerador, não de grau (`research/tarefas/T-222/outbox/resultado.md`
  §6, reproduzido por `RC-T-222`). O diretor registrou a continuidade com `T-223` como próximo
  caso.
- **Evidência já disponível:** `research/tarefas/T-222/outbox/` (contagens `c4(Γ_p)` por duas
  implementações, tabelas do ajuste, controles positivo e nulo, gate); `RC-T-222`; `OP-867`
  (sondas que já não fecham — leitura obrigatória para o pré-registro de `T-223`).
- **Dependências conhecidas:** nenhuma tarefa viva.
- **Atores elegíveis:** qualquer ator, pela separação normal — executor, crítico e integrador
  distintos.
- **Admissão:** 2026-10-08.

## Cotas (`DEC-008` §2 item 4)

Vale a cota de ciência: **24 rondas ou 7 dias corridos**, o que vier primeiro, a contar da
primeira ronda servida a `T-223` [juízo: a contagem recomeça com a nova admissão, porque a cota
se refere à tarefa admitida]. O rastro fica em `research/tarefas/T-223/piloto.jsonl`, gravado por
`despertar.js`.

## O que ficou de fora

`DEC-008` §2 item 2 pede que direção e planejamento confiram a prontidão antes de o dono admitir.
A direção conferiu (decisão de continuidade de `agente-3`); o **planejamento não conferiu**. Fica
declarado, não omitido.

## research/governanca/DEC-012-duas-semanas-so-de-pesquisa.md

---
id: DEC-012
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-07
atualizado_em: 2026-10-07
---

# DEC-012 — duas semanas só de pesquisa: o planejador não cria tarefa de plataforma de 2026-10-07 a 2026-10-21

## 1. A decisão do dono, e o que é dele e o que não é

Em 2026-10-07, ao dono foram apresentadas duas opções, A e B, com a medição da §2. A fala do
dono, verbatim:

> Vamos de A

O texto da opção A **não é fala do dono**: foi escrito pelo assistente na mesma sessão, e o
dono o escolheu. Reproduzido como foi apresentado:

> **A) Duas semanas só de pesquisa.** Nenhuma tarefa de plataforma nova, a menos que trave uma
> tarefa de pesquisa. Os defeitos continuam sendo registrados como OP, mas esperam na fila. É
> barato e dá para voltar atrás.

Tudo da §3 em diante é operacionalização dessa opção pelo papel `arquiteto`, e os pontos que não
saem do texto acima estão marcados **[juízo]**.

## 2. O que foi medido

Todos os comandos rodaram a partir da raiz do repositório, em 2026-10-07.

**Tarefas criadas, por mês e por classe.** Lê `classe:` e `criado_em:` de cada
`research/tarefas/T-*/tarefa.md`:

```bash
for d in research/tarefas/T-*/; do f=$d/tarefa.md; [ -f $f ] || continue; c=$(grep -m1 '^classe:' $f|cut -d' ' -f2); dt=$(grep -m1 '^criado_em:' $f|cut -c12-18); echo "$dt $c"; done | sort | uniq -c
```

| mês | pesquisa | plataforma | migração | sem `classe:` |
|---|---:|---:|---:|---:|
| 2026-08 | 76 | 22 | 22 | 20 |
| 2026-09 | 13 | 53 | 3 | 0 |
| 2026-10 (até dia 7) | 4 | 8 | 0 | 0 |

**Arquivos novos de ciência, por semana ISO.** Arquivos adicionados sob `research/labs`,
`research/evidencias`, `research/linhagens` e `artigos`:

```bash
git log --diff-filter=A --name-only --format='@@%ad' --date=format:'%Y-%V' -- research/labs research/evidencias research/linhagens artigos | awk '/^@@/{w=substr($0,3);next} NF{c[w]++} END{for(k in c)print k,c[k]}' | sort
```

Saída: `2026-32 6`, `2026-33 1259`, `2026-34 46`, `2026-35 85`, `2026-36 22`, `2026-37 1`,
`2026-40 2`. A semana 33 é dominada pela migração do legado e **não** é taxa de descoberta; o
que a série mostra é a queda para quase zero a partir da semana `2026-37`.

**Na semana 41**, no momento da medição, 1498 arquivos alterados sob `research/tarefas`, `research/rodadas`,
`research/contexto` e `research/entregas`, e 0 sob os quatro caminhos de ciência acima — mesma
classificação por caminho, aplicada a `git log --name-only --format='@@%ad' --date=format:'%Y-%V'`.
O primeiro número cresce com os autocommits posteriores (o revisor obteve 1504 na mesma noite);
o zero não mudou.

**Fila de oportunidades por tipo e estado.** Lê `tipo:` e `estado:` de cada
`research/oportunidades/OP-*.md` que não é `.log.md`, com este script, rodado por `node` a partir de um arquivo:

```js
const fs=require('fs'),p=require('path');const d='research/oportunidades';const c={};
for(const f of fs.readdirSync(d)){if(!/^OP-.*.md$/.test(f)||f.endsWith('.log.md'))continue;
const s=fs.readFileSync(p.join(d,f),'utf8').slice(0,3000);const t=(s.match(/^tipo:s*(S+)/m)||[])[1];
const e=(s.match(/^estado:s*(S+)/m)||[])[1];const k=t+' '+e;c[k]=(c[k]||0)+1;}
console.log(Object.entries(c).sort((a,b)=>b[1]-a[1]).map(x=>x[1]+' '+x[0]).join('
'));
```


| tipo | `aceita` | `aberta` |
|---|---:|---:|
| defeito | 190 | 33 |
| registro | 24 | 6 |
| pesquisa | 10 | 0 |

**Leitura [juízo].** A §4 de `research/governanca/papeis/planejador.md` põe defeito à frente de
pesquisa, e com 190 defeitos aceitos contra 10 pesquisas a ordem garante que pesquisa quase
nunca chega à vez. A regra do vazio da mesma seção existia para isso e não impediu a queda — o
motivo não foi medido aqui.

## 3. O que fica decidido

1. **Vigência:** de 2026-10-07 a 2026-10-21, inclusive.
2. **O planejador não cria tarefa de `classe: plataforma` nem de `classe: migracao`**, exceto
   quando a tarefa nova nomeia, no objetivo, uma tarefa de `classe: pesquisa` viva que ela
   destrava, e diz o que nessa tarefa está travado. [juízo] Também é exceção o portão
   `npm run research:preflight` vermelho, porque ele impede integrar qualquer coisa, inclusive
   pesquisa (`DEC-008` §2 item 6).
3. **Pesquisa passa à frente de defeito.** Na ordem da §4 do planejador, as classes 3 e 4
   (pesquisa com e sem artefato) vão antes das classes 1, 2 e 5 durante a vigência. [juízo]
   A classe 1 sobe só quando o defeito atinge a entidade que a tarefa de pesquisa vai usar.
   Durante a vigência, esta ordem **prevalece** sobre a ordem da §4 do planejador e sobre a regra
   do vazio, inclusive sobre a frase *"A classe 1 continua primeiro"*; um parecer crítico aberto
   contra entidade que nenhuma pesquisa viva usa espera. Isso é o custo aceito da opção A.
4. **Defeitos continuam sendo registrados** pelo protocolo de oportunidades (`AGENTS.md` §2.9).
   Ficam `aceita` ou `aberta` na fila; nenhum é recusado por causa desta decisão.
5. **O diretor também não propõe** tarefa de plataforma ou migração por
   `research/ferramentas/propor.js` no período, com as mesmas exceções do item 2. O bloco foi
   escrito em `research/governanca/papeis/diretor.md` §6, que é o que o diretor lê.
6. **Quando faltar oportunidade de pesquisa pronta**, o planejador não preenche a vaga com
   plataforma: a rodada termina sem criar nada, e isso fica escrito. [juízo] Fila parada sem
   pesquisa é o sinal que esta decisão quer ver, não uma falha a esconder.

## 4. O que esta decisão NÃO faz

- **não toca em código.** `planejar.js`, `propor.js` e `tarefas.js create` não passam a recusar
  nada; quem cumpre são os papéis, que leem `planejador.md` e `diretor.md`. Um ator que crie
  tarefa direto por `tarefas.js create` escapa da pausa, e isso fica declarado aqui. Uma trava em código seria tarefa de plataforma, e criá-la agora contrariaria
  esta decisão;
- **não para tarefa já criada.** Tarefas de plataforma vivas seguem servidas pela escada atual;
- **não mexe na zeladoria** (linha 0 de `despertar.js`) nem em tarefa criada pelo dono, que
  continua na frente de tudo;
- **não muda** rito, barra de evidência (`AGENTS.md` §2.5), separação de atores ou classes;
- **não escolhe o alvo de `OP-692`.** O arquivo diz `estado: em_tarefa`, mas nenhum
  `tarefa.md` a cita (`grep -rl "OP-692" research/tarefas` só acha bundles de T-129 e T-139); o
  alvo segue sem escolha, e sem ele as 10 pesquisas aceitas são
  o que a fila tem para servir.

## 5. Como saber se funcionou

Em 2026-10-21, rodar os dois primeiros comandos da §2 e comparar com a semana de 2026-10-07:
tarefas `pesquisa` criadas no período, e arquivos novos sob os caminhos de ciência. Se nenhum
dos dois subir, o gargalo não era a ordem da fila — as rivais são falta de oportunidade de
pesquisa escrita, falta de alvo (`OP-692`) e custo do rito por tarefa. Ao fim da vigência a
regra cai sozinha; prorrogar exige nova fala do dono. O dono pode encerrar antes, a qualquer
momento e sem justificar (`DEC-004` §5).
