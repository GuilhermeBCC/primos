---
id: bundle:e0ddd11d-9fbd-411b-8d05-54b093a744d4:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e0ddd11d-9fbd-411b-8d05-54b093a744d4
---

# Contexto — T-231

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

## research/oportunidades/OP-881-fontes-t225-na-raiz-50-arquivos-de-fonte-externa-sem-cabecal.md

---
id: OP-881
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-225 (conformidade, integrador-T225-s1)
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# OP-881 — fontes-t225/ na raiz: 50 arquivos de fonte externa sem cabecalho, sidecar nem historico, fora das raizes que o validador varre

## Oportunidade

O diretório `fontes-t225/`, criado na raiz pelo executor de T-225 na etapa 0 para dar caminho às fontes externas do release openai/math (porta "fonte nascida no repositorio" de `montar-contexto.js`), tem 50 arquivos e nenhum cabeçalho: 0 de 9 `.md` com front matter, 0 sidecars `.meta.md`, 0 blocos `research-meta` nos 3 `.js`, 0 `.log.md` (contagem por script node no scratchpad do integrador-T225-s1, varredura recursiva de `fontes-t225/`). Isso viola AGENTS.md §2.6 (todo arquivo carrega cabeçalho) e §2.8 (todo `X.md` tem `X.log.md`), e o portão não acusa: `npm run research:preflight` deu `PASSOU: 7558 documentos` com o diretório presente, porque `validar.js` só varre as raízes `research|obsidian|legacy|fontes-legadas` (`validar.js:506`; `validateCodeHeaders` parte de `research/`, l.459).

## Por que vale

- O precedente do projeto para fonte externa é entidade permanente sob `research/evidencias/externas/` com cabeçalho e histórico (`PREC-C093-item7-xylouris-2007.md`, que encerrou OP-265). `fontes-t225/` é uma segunda convenção, criada por um ator, sem norma em `FONTES-E-ESCRITA.md` §2 (que não lista superfície de escrita fora de bundle, workspace de tarefa, registro, decisão, projeção e legado).
- O bundle de T-225 está íntegro (84 linhas de arquivo de `prova-contexto.md` conferem `frozen_sha256` e o vivo bate o `raw_sha256`; script `verif-bundle.js` do integrador). O defeito não está na entrega, está na superfície viva: os textos integrais (`fontes-t225/openai-math/integral/`, ~3 MB, fora do bundle por teto) só existem ali, e o parecer RC-T-225 os usou para a pergunta 10. Se alguém apagar o diretório por ele ser "lixo sem cabeçalho", a conferência da pergunta 10 deixa de ser refazível sem novo download.
- A porta "nascida no repositório" aceita qualquer arquivo fora das raízes proibidas e do ledger; o próximo executor com fonte externa repete o padrão em `fontes-tNNN/`, também invisível ao portão.
- Não fazer: diretórios de fonte externa sem procedência legível pelo portão acumulam na raiz, e o validador continua dizendo PASSOU sobre eles.

## Custo estimado

Pequeno para os cabeçalhos (sidecar `.meta.md` por arquivo de dado, front matter + `.log.md` nos `.md`, `research-meta` nos 3 scripts). Mais caro decidir o lugar: mover para `research/evidencias/externas/` muda caminhos que o bundle congelado de T-225 cita (o bundle não muda; a regeneração de `como-regenerar.md` sim), e decidir se a porta "nascida no repositório" deve exigir cabeçalho é mudança de ferramenta do fluxo (rito de tarefa, DEC-012 permitindo).

## Critério de morte

A tarefa derivada falha se, depois dela, a mesma contagem (arquivos sob `fontes-t225/` ou no destino escolhido sem front matter/sidecar/research-meta, e `.md` sem `.log.md`) der mais que zero, ou se um arquivo sem cabeçalho plantado de controle sob o destino não fizer `npm run research:preflight` falhar.

## Busca de duplicata

`ls research/oportunidades | grep -v log.md | grep -i -E "extern|download|pdf|fora-de-research|nascid"`: OP-148, OP-265 (encerrada por PREC-C093), OP-266, OP-354, OP-611, OP-711 (recusada, corpo vazio), OP-791 (`nascidoNoRepositorio` compara prefixo sem normalizar), OP-815. Nenhuma trata de diretório de fonte externa na raiz sem cabeçalho. OP-791 é vizinha (mesma porta da ferramenta), defeito diferente.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-881-fontes-t225-na-raiz-50-arquivos-de-fonte-externa-sem-cabecal.log.md

---
id: research.historico.oportunidades-op-881-fontes-t225-na-raiz-50-arquivos-de-fonte-externa-sem-cabecal
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-881-fontes-t225-na-raiz-50-arquivos-de-fonte-externa-sem-cabecal.md
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# Histórico — OP-881-fontes-t225-na-raiz-50-arquivos-de-fonte-externa-sem-cabecal.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-09 | sistema | T-225 (conformidade, integrador-T225-s1) | criacao | achado em T-225 (conformidade, integrador-T225-s1): fontes-t225/ na raiz: 50 arquivos de fonte externa sem cabecalho, sidecar nem historico, fora das raizes que o validador varre | 7c856ead0c70 |
| 2 | 2026-10-09 | revisor-integrador | T-225 | correcao | corpo preenchido por integrador-T225-s1 na conformidade de T-225: contagem de cabecalhos em fontes-t225/ (0 de 50), preflight PASSOU com o diretorio presente, precedente PREC-C093, criterio de morte e busca de duplicata | 062cf90e6afa |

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
const { bloqueios, bloqueiosDoAlvo } = require("./revisao-critica");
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
    // OP-755 (T-192): arquivo append-only nao tem canal de correcao. Evento de tarefa
    // (research/tarefas/*/eventos/**) e historico `.log.md` nao se reescrevem, entao um wikilink
    // quebrado gravado ali deixava o preflight vermelho para sempre — medido em 2026-09-23:
    // 5 erros, todos o texto literal de exemplo da sintaxe, sem crase, em T-179/eventos/000004,
    // OP-755.log.md (2), Z-076.log.md e Z-077.log.md. So a RESOLUCAO de wikilink e pulada; a
    // varredura de block ID duplicado acima continua valendo para eles. Custo declarado: o unico
    // wikilink real medido em `.log.md` (OP-001-120-causas-raiz.log.md) deixa de ser conferido.
    if (label.endsWith(".log.md") || /^research\/tarefas\/[^/]+\/eventos\//.test(label)) continue;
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
    const pareceres = bloqueiosDoAlvo(abertos, record.entidade);
    if (!pareceres.length) continue;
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

  // Par 6 — o enum de `estado` de OPORTUNIDADE no schema contra OPPORTUNITY_STATES (a copia
  // de codigo que valida cada arquivo, em `validateOpportunity`) e contra STATES de
  // `oportunidades.js` (a lista que a CLI usa para criar e mutar oportunidades). Os Pares 1-5
  // ja cobriam estado de tarefa, papeis e classe; nenhum cobria estado de OPORTUNIDADE, e foi
  // exatamente essa ausencia que deixou `DEC-006` secao 4 contar "4 pontos" enquanto o
  // inventario de `T-170` achava dezoito superficies, sem nada acusar a divergencia (`T-171`).
  const schemaOportunidade = ler("research/schemas/oportunidade.schema.md");
  if (schemaOportunidade) {
    const enumEstado = enumeracaoDe(schemaOportunidade, "estado:");
    if (enumEstado) {
      const { STATES: estadosCodigoOportunidades } = require("./oportunidades.js");
      const naNorma = new Set(enumEstado);
      const todos = new Set([...naNorma, ...OPPORTUNITY_STATES, ...estadosCodigoOportunidades]);
      for (const estado of todos) {
        const emNorma = naNorma.has(estado);
        const emValidar = OPPORTUNITY_STATES.has(estado);
        const emOportunidades = estadosCodigoOportunidades.has(estado);
        if (emNorma && emValidar && emOportunidades) continue;
        const ausenteDe = [];
        if (!emNorma) ausenteDe.push("schema (research/schemas/oportunidade.schema.md)");
        if (!emValidar) ausenteDe.push("OPPORTUNITY_STATES (validar.js)");
        if (!emOportunidades) ausenteDe.push("STATES (oportunidades.js)");
        issues.push(`estado de oportunidade '${estado}' ausente de: ${ausenteDe.join(", ")}`);
      }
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

## research/ferramentas/metadata.js

// research-meta
// id: research.ferramentas.metadata
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-04
"use strict";

const fs = require("node:fs");
const path = require("node:path");

class MetadataError extends Error {
  constructor(source, message, line = null) {
    super(`${source}${line ? `:${line}` : ""}: ${message}`);
    this.name = "MetadataError";
    this.source = source;
    this.line = line;
  }
}

function stripComment(value) {
  let quote = null;
  for (let index = 0; index < value.length; index += 1) {
    const character = value[index];
    if ((character === '"' || character === "'") && value[index - 1] !== "\\") {
      quote = quote === character ? null : quote || character;
    }
    if (character === "#" && quote === null && (index === 0 || /\s/.test(value[index - 1]))) {
      return value.slice(0, index).trimEnd();
    }
  }
  return value;
}

function splitInlineList(value) {
  const items = [];
  let current = "";
  let quote = null;
  for (const character of value) {
    if ((character === '"' || character === "'") && !current.endsWith("\\")) {
      quote = quote === character ? null : quote || character;
      current += character;
    } else if (character === "," && quote === null) {
      items.push(current.trim());
      current = "";
    } else {
      current += character;
    }
  }
  if (current.trim() || value.trim()) items.push(current.trim());
  return items;
}

function parseScalar(rawValue) {
  const value = stripComment(rawValue.trim());
  if (value === "") return "";
  if (value === "null" || value === "~") return null;
  if (value === "true") return true;
  if (value === "false") return false;
  if (/^-?\d+(?:\.\d+)?$/.test(value)) return Number(value);
  if (value.startsWith("[") && value.endsWith("]")) {
    const content = value.slice(1, -1).trim();
    return content ? splitInlineList(content).map(parseScalar) : [];
  }
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).replace(/\\([\\"'])/g, "$1");
  }
  return value;
}

function nextContainer(lines, currentIndex, indent) {
  for (let index = currentIndex + 1; index < lines.length; index += 1) {
    if (!lines[index].trim() || lines[index].trimStart().startsWith("#")) continue;
    const nextIndent = lines[index].match(/^\s*/)[0].length;
    if (nextIndent <= indent) return {};
    return lines[index].trimStart().startsWith("- ") ? [] : {};
  }
  return {};
}

function parseYamlSubset(content, source = "front matter") {
  const root = {};
  const stack = [{ indent: -1, value: root }];
  const lines = content.split(/\r?\n/);

  for (let index = 0; index < lines.length; index += 1) {
    const rawLine = lines[index];
    if (!rawLine.trim() || rawLine.trimStart().startsWith("#")) continue;
    if (/\t/.test(rawLine.match(/^\s*/)[0])) {
      throw new MetadataError(source, "tabs nao sao permitidos no YAML", index + 1);
    }
    const indent = rawLine.match(/^ */)[0].length;
    const text = rawLine.trim();
    while (stack.length > 1 && indent <= stack.at(-1).indent) stack.pop();
    const parent = stack.at(-1).value;

    if (text.startsWith("- ")) {
      if (!Array.isArray(parent)) {
        throw new MetadataError(source, "item de lista fora de uma lista", index + 1);
      }
      parent.push(parseScalar(text.slice(2)));
      continue;
    }

    const match = text.match(/^([A-Za-z_][A-Za-z0-9_-]*):(?:\s*(.*))?$/);
    if (!match || Array.isArray(parent)) {
      throw new MetadataError(source, `linha YAML nao suportada: '${text}'`, index + 1);
    }
    const [, key, rawValue = ""] = match;
    if (Object.hasOwn(parent, key)) {
      throw new MetadataError(source, `chave duplicada '${key}'`, index + 1);
    }
    if (rawValue.trim() === "") {
      const container = nextContainer(lines, index, indent);
      parent[key] = container;
      stack.push({ indent, value: container });
    } else {
      parent[key] = parseScalar(rawValue);
    }
  }
  return root;
}

// Cabecalho de CODIGO. `research/schemas/cabecalho.schema.md` manda todo arquivo carregar
// cabecalho, e diz que em codigo ele vem como bloco `research-meta` em comentario. Nenhuma
// ferramenta lia esse bloco: `parseMarkdown` so entendia front matter `---`, entao
// `parseMarkdownFile` devolvia `metadata: null` para as 21 ferramentas de
// `research/ferramentas/`. A consequencia nao era cosmetica — `montar-contexto.js` resolve
// fonte normativa comparando `metadata.id` com a entidade pedida, e com `null` a rota morria:
// nenhuma ferramenta do fluxo podia ser congelada em bundle, e T-047, T-048 e T-057
// bloquearam por isso (OP-141). O impasse era circular: a tarefa que consertaria a montagem
// precisava da montagem para congelar o proprio codigo-fonte.
//
// Aceita preambulo obrigatorio da linguagem antes do bloco (shebang, e a declaracao de
// encoding do PEP 263 em Python), e para na primeira linha de comentario que nao e
// `chave: valor`.
//
// A parada era, ate 2026-08-19, "na primeira linha que nao e comentario" — e isso engolia a
// prosa comentada que vem DEPOIS do cabecalho. Os dois unicos `.c` de `research/evidencias/`
// documentam o comando de compilacao logo abaixo dos campos, entao essa prosa chegava a
// `parseYamlSubset`, que LANCA; e `montar-contexto.js` chama `parseMarkdownFile` sem
// `try/catch`, entao a excecao abortava o build inteiro em vez de virar referencia nao
// resolvida. T-052 bloqueou por isto (OP-197). Esta e a saida (a) da oportunidade — fechar o
// bloco no parser, e nao editar os `.c`: editar moveria o `sha256` de dois artefatos
// `evidencia.codigo` que `MED-C081` e `MED-C093` citam como produtores dos numeros, e o
// passo de montagem nao tem autoridade para editar artefato cientifico (`agente-cientifico.md` §0.6).
//
// O prefixo de comentario deixou de ser `//` fixo em 2026-09-04 (Z-049). O schema §3 sempre
// disse "aceita o comentario nativo da linguagem (`//`, `#`)"; o parser lia so `//`, entao
// todo `.py` de `research/` que cumpre o schema devolvia `metadata.id` nulo e
// `researchFrameworkSource` de `montar-contexto.js` o classificava como
// `propriedade nao resolvida`. Medido em 2026-09-04 sobre os quatro `.py` do acervo que
// carregam o bloco (`research/evidencias/gate-tautologia-rotas-16-20.py`,
// `research/evidencias/op172-poder-faixa-barata-vs-cara.py` e os dois geradores de
// `research/labs/unificacao-fine-structure-alpha/codigo/`): os quatro davam `null`. A
// montagem de `T-148` so ficou executavel porque transcreveu os bytes dos dois geradores
// verbatim no anexo das instrucoes. Era a mesma familia de `OP-141` e `OP-197`, com um
// terceiro caractere de comentario, e o alcance nao era uma tarefa so: nenhuma tarefa cujo
// objeto fosse codigo Python de `research/` podia ser montada pela porta normal.
//
// O prefixo e CAPTURADO e cobrado por retrovisor nas linhas seguintes: bloco aberto com `//`
// nao aceita continuacao `#`, e vice-versa. Sem isso, um `.js` com prosa `#` logo abaixo do
// cabecalho voltaria a alimentar `parseYamlSubset` — exatamente o defeito que `OP-197`
// fechou.
//
// O preambulo aceito antes do marcador e so o que a LINGUAGEM obriga a vir primeiro: o
// shebang, e a declaracao de encoding do PEP 263, que em Python tem de estar na linha 1 ou 2.
// Os dois geradores do lab abrem com `# -*- coding: utf-8 -*-`. Comentario livre antes do
// bloco continua recusado, porque o schema §3 manda o bloco comecar na primeira linha util.
const RX_RESEARCH_META = /^(?:#![^\n]*\r?\n)?(?:#[^\n]*coding[:=][ \t]*[-_.A-Za-z0-9]+[^\n]*\r?\n)?(\/\/|#) research-meta\r?\n((?:\1[ \t]*[A-Za-z_][\w.-]*[ \t]*:[^\n]*\r?\n)*)/;

function parseResearchMeta(normalized, source) {
  const match = normalized.match(RX_RESEARCH_META);
  if (!match) return null;
  const prefixo = match[1];
  const corpo = match[2]
    .split(/\r?\n/)
    .filter((l) => l.startsWith(prefixo))
    .map((l) => l.slice(prefixo.length).replace(/^ /, ""))
    .join("\n");
  if (!corpo.trim()) return null;
  return {
    metadata: parseYamlSubset(corpo, source),
    body: normalized.slice(match[0].length),
    frontMatter: corpo,
  };
}

function parseMarkdown(content, source = "documento") {
  const normalized = content.replace(/^\uFEFF/, "");
  if (!normalized.startsWith("---\n") && !normalized.startsWith("---\r\n")) {
    return parseResearchMeta(normalized, source) || { metadata: null, body: normalized, frontMatter: null };
  }
  const match = normalized.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new MetadataError(source, "front matter nao foi fechado");
  return {
    metadata: parseYamlSubset(match[1], source),
    body: normalized.slice(match[0].length),
    frontMatter: match[1],
  };
}

function parseMarkdownFile(filePath) {
  const resolved = path.resolve(filePath);
  return parseMarkdown(fs.readFileSync(resolved, "utf8"), resolved);
}

function listMarkdownFiles(root, options = {}) {
  const excluded = new Set(options.exclude || []);
  const result = [];
  if (!fs.existsSync(root)) return result;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (excluded.has(entry.name)) continue;
    const target = path.join(root, entry.name);
    if (entry.isDirectory()) result.push(...listMarkdownFiles(target, options));
    else if (entry.isFile() && entry.name.endsWith(".md")) result.push(target);
  }
  return result;
}

// Data civil no fuso do projeto (-03:00), nao em UTC.
// `new Date().toISOString().slice(0, 10)` da o dia ERRADO das 21h as 24h locais: as 23h58
// de 11/ago em -03:00 ja e 12/ago em UTC, e os documentos passam a se datar um dia a
// frente do resto do acervo. Instante (lease, evento de tarefa) continua em UTC com Z —
// instante nao tem fuso; data civil tem.
const FUSO_MINUTOS = -180;

function dataLocal(agora = new Date()) {
  return new Date(agora.getTime() + FUSO_MINUTOS * 60_000).toISOString().slice(0, 10);
}

function agoraLocal(agora = new Date()) {
  return `${dataLocal(agora)}T${new Date(agora.getTime() + FUSO_MINUTOS * 60_000).toISOString().slice(11, 19)}-03:00`;
}

module.exports = {
  MetadataError,
  agoraLocal,
  dataLocal,
  listMarkdownFiles,
  parseMarkdown,
  parseMarkdownFile,
  parseScalar,
  parseYamlSubset,
};

## research/ferramentas/historico.js

// research-meta
// id: research.ferramentas.historico
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-11
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");

const HISTORY_SUFFIX = ".log.md";
const CHANGE_TYPES = new Set([
  "criacao", "correcao", "extensao", "reclassificacao", "retratacao", "consolidacao", "migracao", "remocao",
]);
const EXCLUDED_DIRS = ["projecoes", "bundle", "lease", "outbox"];
const MIN_REASON = 20;

function projectRoot() {
  return path.resolve(__dirname, "..", "..");
}

function shortDigest(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex").slice(0, 12);
}

function relative(filePath, root) {
  return path.relative(root || projectRoot(), filePath).replace(/\\/g, "/");
}

function historyPathFor(target) {
  if (target.endsWith(HISTORY_SUFFIX)) throw new Error("historico de historico nao existe");
  if (!target.endsWith(".md")) throw new Error(`alvo deve ser .md: ${relative(target)}`);
  return `${target.slice(0, -3)}${HISTORY_SUFFIX}`;
}

function slugFor(target, root) {
  return relative(target, root).replace(/^research\//, "").replace(/\.md$/, "").replace(/[^A-Za-z0-9]+/g, "-").toLowerCase();
}

function readEntries(historyPath) {
  if (!fs.existsSync(historyPath)) return [];
  const { body } = parseMarkdownFile(historyPath);
  const rows = [];
  for (const line of body.split(/\r?\n/)) {
    const text = line.trim();
    if (!text.startsWith("|") || !text.endsWith("|")) continue;
    // `escapeCell` grava `|` para barra vertical dentro de celula, e partir em `|` cru
    // quebrava a linha em 9 celulas em vez de 7 — a linha deixava de ser contada, e a
    // numeracao append-only REINICIAVA, gravando um numero ja usado (OP-078). Partir so em
    // barra nao escapada, e desescapar depois.
    const cells = text.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, "|"));
    if (cells.length === 7 && /^\d+$/.test(cells[0])) rows.push(cells);
  }
  return rows;
}

function escapeCell(value) {
  return String(value).replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}

// `data` nao tinha padrao: so a CLI aplicava `dataLocal()`, e todo chamador programatico
// que a omitisse gravava a string literal `undefined` na coluna de data de um ledger
// APPEND-ONLY — e `retrospectiva.js` exige `\d{4}-\d{2}-\d{2}`, entao a entrada some da
// medicao do fluxo. Medido em 2026-08-15: 48 arquivos de historico ja carregam `undefined`
// (OP-069, OP-084). O padrao vive aqui, e nao no chamador, porque errar em silencio era
// exatamente o modo de falha.
function createHistory(target, { motivo, papel, origem, data = dataLocal(), root }) {
  const historyPath = historyPathFor(target);
  if (fs.existsSync(historyPath)) throw new Error(`historico ja existe: ${relative(historyPath)}`);
  const content = [
    "---",
    `id: research.historico.${slugFor(target, root)}`,
    "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `alvo: ${relative(target, root)}`,
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# Histórico — ${path.basename(target)}`,
    "",
    "Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.",
    "",
    "## Entradas",
    "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|",
    `| 1 | ${data} | ${escapeCell(papel)} | ${escapeCell(origem)} | criacao | ${escapeCell(motivo)} | ${shortDigest(target)} |`,
    "",
  ].join("\n");
  fs.writeFileSync(historyPath, content, "utf8");
  return historyPath;
}

function appendHistory(target, { motivo, papel, origem, tipo, data = dataLocal() }) {
  const historyPath = historyPathFor(target);
  if (!fs.existsSync(historyPath)) throw new Error(`historico ausente: ${relative(historyPath)} — use 'criar'`);
  const entries = readEntries(historyPath);
  const next = entries.length + 1;
  const line = `| ${next} | ${data} | ${escapeCell(papel)} | ${escapeCell(origem)} | ${tipo} | ${escapeCell(motivo)} | ${shortDigest(target)} |`;
  const current = fs.readFileSync(historyPath, "utf8").replace(/\s*$/, "");
  fs.writeFileSync(historyPath, `${current}\n${line}\n`, "utf8");
  return { historyPath, numero: next };
}

function documentsMissingHistory() {
  const root = path.join(projectRoot(), "research");
  return listMarkdownFiles(root, { exclude: EXCLUDED_DIRS })
    .filter((file) => !file.endsWith(HISTORY_SUFFIX))
    .filter((file) => !fs.existsSync(historyPathFor(file)));
}

function driftedDocuments() {
  const root = path.join(projectRoot(), "research");
  const drifted = [];
  for (const file of listMarkdownFiles(root, { exclude: EXCLUDED_DIRS })) {
    if (!file.endsWith(HISTORY_SUFFIX)) continue;
    const target = `${file.slice(0, -HISTORY_SUFFIX.length)}.md`;
    if (!fs.existsSync(target)) continue;
    const entries = readEntries(file);
    const last = entries.at(-1);
    if (last && /^[0-9a-f]{12}$/.test(last[6]) && last[6] !== shortDigest(target)) {
      drifted.push({ target: relative(target), registrado: last[6], atual: shortDigest(target) });
    }
  }
  return drifted;
}

function parseArgs(argv) {
  const options = {};
  const positional = [];
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index].startsWith("--")) {
      const key = argv[index].slice(2);
      const value = argv[index + 1] && !argv[index + 1].startsWith("--") ? argv[(index += 1)] : "true";
      options[key] = value;
    } else positional.push(argv[index]);
  }
  return { options, positional };
}

function requireReason(motivo) {
  if (!motivo || motivo === "true") throw new Error("--motivo e obrigatorio");
  if (motivo.length < MIN_REASON) {
    throw new Error(`--motivo precisa de ao menos ${MIN_REASON} caracteres e deve dizer a CAUSA, nao o ato`);
  }
  return motivo;
}

function main(argv) {
  const [command, ...rest] = argv;
  const { options, positional } = parseArgs(rest);
  const data = options.data && options.data !== "true" ? options.data : dataLocal();
  const papel = options.papel && options.papel !== "true" ? options.papel : "arquiteto";
  const origem = options.origem && options.origem !== "true" ? options.origem : "manual";

  if (command === "criar" || command === "registrar") {
    const target = path.resolve(projectRoot(), positional[0] || "");
    if (!fs.existsSync(target)) throw new Error(`alvo inexistente: ${positional[0]}`);
    const motivo = requireReason(options.motivo);
    if (command === "criar") {
      console.log(`criado: ${relative(createHistory(target, { motivo, papel, origem, data }))}`);
    } else {
      const tipo = options.tipo && options.tipo !== "true" ? options.tipo : "correcao";
      if (!CHANGE_TYPES.has(tipo)) throw new Error(`tipo_mudanca invalido '${tipo}'`);
      const { historyPath, numero } = appendHistory(target, { motivo, papel, origem, tipo, data });
      console.log(`entrada ${numero} em ${relative(historyPath)}`);
    }
    return 0;
  }

  if (command === "pendentes") {
    const missing = documentsMissingHistory();
    missing.forEach((file) => console.log(relative(file)));
    console.log(`${missing.length} documento(s) sem historico`);
    return missing.length ? 1 : 0;
  }

  if (command === "deriva") {
    const drifted = driftedDocuments();
    drifted.forEach((item) => console.log(`${item.target}: registrado ${item.registrado}, atual ${item.atual}`));
    console.log(`${drifted.length} arquivo(s) mudaram fora do protocolo`);
    return drifted.length ? 1 : 0;
  }

  console.log("uso: historico.js <criar|registrar|pendentes|deriva> [alvo] --motivo <causa> [--tipo] [--papel] [--origem]");
  return 1;
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`[HISTORICO] ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { appendHistory, createHistory, documentsMissingHistory, driftedDocuments, historyPathFor, readEntries };

## research/testes/nucleo.test.js

// research-meta
// id: research.testes.nucleo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-23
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

// T-186: `propriedade.js` exige `origem_legada` e `hash_legado` em toda fase. Fixture que monta
// manifesto de propriedade para exercitar OUTRA regra grava uma origem legada real e declara o
// hash dela — senao o manifesto da fixture reprova no portao e o teste so passa porque filtra
// as issues por texto (medido em RES-T-186, sonda-fixtures-nucleo.js).
const ORIGEM_FIXTURE = "fontes-legadas/fixture-origem.md";
function origemLegadaDeFixture(root) {
  const alvo = path.join(root, ...ORIGEM_FIXTURE.split("/"));
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, "origem legada de fixture\n", "utf8");
  const hash = require("node:crypto").createHash("sha256").update(fs.readFileSync(alvo)).digest("hex");
  return { origem: ORIGEM_FIXTURE, hash };
}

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

test("T-186: origem_legada e hash_legado sao obrigatorios em toda fase", () => {
  // RES-T-136 secao 2.2: o portao so exigia paridade, entao uma linha em qualquer fase podia
  // largar as DUAS colunas e a proveniencia deixava de ser conferida sem mudar norma nenhuma.
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-t186-"));
  try {
    fs.mkdirSync(path.join(root, "research"), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "alvo.md"), "destino\n");
    const { origem, hash } = origemLegadaDeFixture(root);
    const fases = [["legado", "obsidian", ""], ["preparada", "obsidian", "research/alvo.md"],
      ["validada", "obsidian", "research/alvo.md"], ["migrada", "research", "research/alvo.md"]];
    const manifesto = (fase, origemAtual, destino, o, h) => parseOwnership([
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|",
      `| X-1 | ${origemAtual} | ${destino} | ${fase} | ${o} | ${h} | 2026-09-23 |`,
    ].join("\n"));
    for (const [fase, origemAtual, destino] of fases) {
      // controle positivo: com as duas colunas, e a origem batendo, a linha passa
      assert.doesNotThrow(() => validateOwnership(manifesto(fase, origemAtual, destino, origem, hash), root), fase);
      for (const [o, h] of [["", ""], [origem, ""], ["", hash]]) {
        assert.throws(() => validateOwnership(manifesto(fase, origemAtual, destino, o, h), root),
          (error) => error instanceof OwnershipError && error.issues.some((i) => i.includes("obrigatorios em toda fase")),
          `${fase} com origem='${o}' hash='${h ? "..." : ""}' tinha de reprovar`);
      }
    }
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
// enquanto a fase nao for `migrada` esta em `AGENTS.md`, sob "## 4. Onde esta a norma". A
// projecao citou o endereco errado na superficie mais lida do projeto — o teste ancora o certo.
test("a projecao cita a norma de autoridade no endereco que existe", () => {
  const agents = fs.readFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), "utf8").split("\n");
  // Historico da ancora: 252 -> 254 em 2026-09-09 (T-176), quando `08d73f8e` acrescentou 2
  // linhas a 2.5; e de novo em 2026-10-08 (Z-096), quando a norma desceu de linha e
  // `agents[253]` passou a ler a linha de `npm run legado:*`. Duas derivas, nenhuma regressao.
  // A ancora agora e por TEXTO, como a catraca de `catraca-normativa.js` faz: reprova remocao
  // e tolera adicao. O numero que a projecao publica e conferido contra a linha MEDIDA.
  const linha24 = agents.findIndex((l) => /^### 2\.4 Todo n[uú]mero cita sua fonte/.test(l));
  const secao4 = agents.findIndex((l) => /^## 4\. Onde est[aá] a norma/.test(l));
  const secao5 = agents.findIndex((l, i) => i > secao4 && /^## /.test(l));
  const norma = agents.findIndex((l) => /continua autoritativo enquanto a entidade estiver em/.test(l));
  assert.ok(linha24 >= 0, "§2.4 (fonte de numero) tem de existir em AGENTS.md");
  assert.ok(secao4 >= 0, "a secao 4 tem de existir em AGENTS.md");
  assert.ok(norma > secao4 && (secao5 < 0 || norma < secao5), "a norma de autoridade tem de estar sob a secao 4, nao em §2.4");
  const index = renderIndex(buildGraph({ projectRoot: PROJECT_ROOT }));
  assert.doesNotMatch(index, /AGENTS\.md` §2\.4/, "a projecao nao pode enderecar a autoridade do legado em §2.4");
  assert.match(index, new RegExp(`AGENTS\\.md\`:${norma + 1}\\b`), `a projecao tem de citar AGENTS.md:${norma + 1}`);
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
  const legado = origemLegadaDeFixture(root);
  const manifesto = (fase) => [
    "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|",
    // origem_atual segue a fase: o legado so deixa de ser autoritativo em `migrada`
    `| TST-PROVA | ${fase === "migrada" ? "research" : "obsidian"} | ${destino} | ${fase} | ${legado.origem} | ${legado.hash} | 2026-08-11 |`,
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
  const legado = origemLegadaDeFixture(root);
  const linha = (fase) => `| C-999 | ${fase === "migrada" ? "research" : "obsidian"} | research/evidencias/C-999.md | ${fase} | ${legado.origem} | ${legado.hash} | 2026-08-11 |`;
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

    // OP-580: a faixa precisa bloquear tanto a promocao quanto o backstop.
    const parecerExato = fs.readFileSync(rcPath, "utf8");
    fs.writeFileSync(rcPath, parecerExato.replace("alvo_entidade: TST-001", "alvo_entidade: TST-000..TST-002"));
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "PARECER_BLOQUEANTE_ABERTO");
    escrever([linha("TST-001", "research", "migrada", dossie("TST-001"))]);
    assert(validateResearch(root).issues.some((i) => i.includes("TST-001 em fase migrada com parecer bloqueante aberto")));
    for (const alvoFora of ["TST-002..TST-003", "C-000..C-002"]) {
      fs.writeFileSync(rcPath, parecerExato.replace("alvo_entidade: TST-001", "alvo_entidade: " + alvoFora));
      assert(!validateResearch(root).issues.some((i) => i.includes("TST-001 em fase migrada com parecer bloqueante aberto")));
    }
    escrever([linha("TST-001", "obsidian", "preparada", dossie("TST-001"))]);
    fs.writeFileSync(rcPath, parecerExato.replace("alvo_entidade: TST-001", "alvo_entidade: TST-000..TST-002"));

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
    // OP-628: ok sozinho nao acusa deriva de historico, que e aviso.
    const validation = validateResearch(root);
    assert.equal(validation.ok, true);
    assert.deepEqual(validation.warnings, []);
    const { readEntries } = require("../ferramentas/historico");
    const entries = readEntries(path.join(root, "research", "migracao", "propriedade.log.md"));
    assert.equal(entries.length, 2);
    assert.equal(entries.at(-1)[3], "migrar.js prepare-claim C-046");
    assert.equal(entries.at(-1)[6], require("node:crypto").createHash("sha256")
      .update(fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md")))
      .digest("hex").slice(0, 12));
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

// OP-755 (T-192): evento de tarefa e historico `.log.md` sao append-only. Um wikilink quebrado
// ali nao tem canal de correcao — reescrever o arquivo e proibido —, e em 2026-09-23 isso deixou
// o preflight vermelho para sempre com 5 falso-positivos. A isencao vale so para esses dois
// portadores: o mesmo link quebrado em documento comum continua acusado.
test("OP-755: wikilink quebrado em evento de tarefa e em .log.md nao e acusado; em .md comum e", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-append-only-"));
  try {
    const cabecalho = (id, tipo) => [
      "---", `id: ${id}`, `tipo_documento: ${tipo}`, "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-09-23", "atualizado_em: 2026-09-23", "---", "",
    ];
    const escrever = (rel, linhas) => {
      const alvo = path.join(root, ...rel.split("/"));
      fs.mkdirSync(path.dirname(alvo), { recursive: true });
      fs.writeFileSync(alvo, linhas.join("\n"));
    };
    escrever("research/comum.md", [...cabecalho("DOC-COMUM", "governanca.protocolo"),
      "Link real: [[nao-existe-comum]].", ""]);
    escrever("research/tarefas/T-999/eventos/000001-tarefa-criada.md", [...cabecalho("EV-999-1", "operacao.evento"),
      "Motivo cita [[nao-existe-evento]] sem crase.", ""]);
    escrever("research/oportunidades/OP-999-teste.log.md", [...cabecalho("HIST-OP-999", "governanca.historico"),
      "Motivo cita [[nao-existe-log]] sem crase.", ""]);
    const acusados = validateResearch(root).issues
      .filter((issue) => issue.includes("Wikilink nao resolvido"))
      .map((issue) => issue.match(/\[\[.*?\]\]/)[0])
      .sort();
    assert.deepEqual(acusados, ["[[nao-existe-comum]]"],
      "so o documento comum pode ser acusado: " + JSON.stringify(acusados));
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

## test/run.js

#!/usr/bin/env node
// Runner da suite. Existe por um motivo so: a lista de arquivos de teste incluia tres que
// moram DENTRO de `legacy/labs/_governanca/tests/`, e `node --test` nao carrega arquivo que
// nao existe — entao apagar a pasta legada quebrava `npm test` por ausencia de arquivo, nao
// por regressao. Registrado em `OP-414`.
//
// A regra aqui e estreita de proposito: so pula arquivo que NAO EXISTE, e diz em voz alta
// quais pulou. Teste que existe e falha continua reprovando. Silenciar falha seria trocar um
// portao por um enfeite.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..");

const ARQUIVOS = [
  "research/testes/nucleo.test.js",
  "research/testes/operacao.test.js",
  "research/testes/zeladoria.test.js",
  "research/testes/planejar.test.js",
  "research/testes/painel.test.js",
  "research/testes/rag-piloto.test.js",
  "research/testes/busca-literal.test.js",
  "research/testes/portao-precedencia-comparadores.test.js",
  "research/testes/corpus-semantico.test.js",
  "research/testes/catraca-normativa.test.js",
  "research/testes/frente-cientifica.test.js",
  // Codigo VIVO, e por isso rodam sempre. Estiveram em DEPENDEM_DO_LEGADO ate 2026-08-26 so
  // porque liam entradas de `legacy/`; as entradas que importam foram preservadas em
  // `fontes-legadas/`, e o unico teste sem substituto se pula sozinho dizendo por que.
  "test/brain-file-backend.test.js",
  "test/registry-parser.test.js",
];

// Arquivos cujo OBJETO de teste vive dentro de `legacy/`. Enquanto a pasta existir eles rodam
// normalmente e reprovam como qualquer outro; quando ela sair, saem junto, porque nao sobra o
// que exercitar. A lista e explicita para que a dependencia fique declarada em vez de virar
// falha misteriosa no dia da exclusao.
//
// - os tres de `_governanca/tests` moram dentro da pasta e testam `lease-lock.js` e
//   `ledger-operacional.js`, que so existem la, entao nao sobra o que exercitar.
//
// `brain-file-backend` e `registry-parser` SAIRAM desta lista em 2026-08-26. Os 15 testes
// exercitam codigo VIVO (`brain.js`, `lib/registry-parser.js`) e nao o legado; estavam aqui
// so porque liam entradas de `legacy/`. Medido: `brain/REGISTRY.md` foi preservado em
// `fontes-legadas/` e `caminhoLegado` o encontra; `legacy/data/` nunca existe num clone limpo
// e o teste ja tratava a ausencia como a forma FORTE da garantia. Sobra um unico teste preso
// a uma CLI legada, e ele se pula sozinho dizendo por que.
//
// Deixa-los aqui custava 15 testes de codigo vivo no dia da exclusao — que e exatamente o
// tipo de perda silenciosa que o programa de exclusao existe para nao cometer.
const DEPENDEM_DO_LEGADO = [
  "legacy/labs/_governanca/tests/lease-lock.test.js",
  "legacy/labs/_governanca/tests/ledger-operacional.test.js",
  "legacy/labs/_governanca/tests/template_contract.test.js",
];

const legadoPresente = fs.existsSync(path.join(RAIZ, "legacy"));
const candidatos = legadoPresente ? [...ARQUIVOS, ...DEPENDEM_DO_LEGADO] : ARQUIVOS;

const presentes = candidatos.filter((rel) => fs.existsSync(path.join(RAIZ, rel)));
const ausentes = candidatos.filter((rel) => !presentes.includes(rel));

if (!legadoPresente) {
  console.log(`[suite] \`legacy/\` ausente: ${DEPENDEM_DO_LEGADO.length} arquivo(s) cujo objeto de teste vive la nao foram executados:`);
  for (const rel of DEPENDEM_DO_LEGADO) console.log(`  - ${rel}`);
}

if (ausentes.length) {
  console.log(`[suite] ${ausentes.length} arquivo(s) de teste ausente(s), pulados:`);
  for (const rel of ausentes) console.log(`  - ${rel}`);
}

if (!presentes.length) {
  console.error("[suite] nenhum arquivo de teste encontrado");
  process.exit(1);
}

// A SUITE NAO PUBLICA ESTADO. Medido em 2026-08-26, por reproducao dupla: `zeladoria.js`
// resolvia o destino da projecao por constante de modulo e escrevia em
// `research/projecoes/fila-zeladoria.md` seja qual for a raiz — entao a fixture de teste `Z-001`
// era publicada por cima da fila real a cada `npm test`, e o autocommit deste repositorio ja
// absorveu mudanca acidental como rotina duas vezes (`OP-113`, `OP-170`). Projecao divergente e
// DEFEITO pelo `MANIFESTO.md` §4.
//
// O conserto ficou em `zeladoria.js` (F11). Este portao e outra coisa: ele nao sabe nada sobre
// zeladoria, e por isso o PROXIMO vazamento — de qualquer ferramenta que escreva aqui — nasce
// vermelho em vez de silencioso. Selo de conteudo, nao de mtime: reescrever o mesmo byte nao e
// vazamento, e mtime muda sem que nada mude.
const PROJECOES = path.join(RAIZ, "research", "projecoes");

function selarProjecoes() {
  const selo = new Map();
  if (!fs.existsSync(PROJECOES)) return selo;
  for (const nome of fs.readdirSync(PROJECOES).sort()) {
    const arquivo = path.join(PROJECOES, nome);
    if (!fs.statSync(arquivo).isFile()) continue;
    selo.set(nome, crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex"));
  }
  return selo;
}

const seloAntes = selarProjecoes();
const r = spawnSync(process.execPath, ["--test", ...presentes], { cwd: RAIZ, stdio: "inherit" });
const seloDepois = selarProjecoes();

const mexidas = [...new Set([...seloAntes.keys(), ...seloDepois.keys()])]
  .filter((nome) => seloAntes.get(nome) !== seloDepois.get(nome)).sort();

if (mexidas.length) {
  console.error(`[suite] ${mexidas.length} projecao(oes) mudaram DURANTE a suite. Teste nao publica estado do repositorio:`);
  for (const nome of mexidas) {
    const como = !seloAntes.has(nome) ? "criada" : (!seloDepois.has(nome) ? "apagada" : "reescrita");
    console.error(`  - research/projecoes/${nome}  (${como})`);
  }
  console.error("[suite] leia o diff antes de mexer em codigo. Duas causas possiveis, e so uma e defeito:");
  console.error("[suite]   1. a ferramenta resolve o destino por constante e ignora a raiz que recebeu — e o defeito F11");
  console.error("[suite]      de `research/ferramentas/zeladoria.js`; conserte igual, e nos testes passe `--saida` para a raiz descartavel.");
  console.error("[suite]   2. outro agente regenerou a projecao de verdade enquanto a suite rodava — falso positivo, nao mude nada.");
  console.error("[suite] restaure com: git checkout -- research/projecoes/");
  process.exit(1);
}

process.exit(r.status === null ? 1 : r.status);

## package.json

{
  "name": "primos",
  "version": "1.0.0",
  "private": true,
  "description": "Tabela e grafico da acumulacao da coluna total_inf para numeros primos.",
  "scripts": {
    "test": "node test/run.js",
    "research:validate": "node research/ferramentas/validar.js",
    "research:preflight": "npm run research:validate",
    "research:task": "node research/ferramentas/tarefas.js",
    "research:despertar": "node research/ferramentas/despertar.js",
    "research:planejar": "node research/ferramentas/planejar.js",
    "research:labs": "node research/ferramentas/labs.js",
    "research:propor": "node research/ferramentas/propor.js",
    "research:retrospectiva": "node research/ferramentas/retrospectiva.js",
    "research:fila": "node research/ferramentas/tarefas.js list --root research/tarefas",
    "research:revisao": "node research/ferramentas/revisao-critica.js",
    "research:buscar": "node research/ferramentas/busca-literal.js",
    "research:corpus:index": "node research/ferramentas/indexar-corpus.js",
    "research:corpus:buscar": "node research/ferramentas/buscar-corpus.js",
    "research:corpus:hibrido": "node research/ferramentas/hibrido.js",
    "research:context": "node research/ferramentas/montar-contexto.js",
    "research:context:e2e": "node research/ferramentas/benchmark-contexto-ponta-a-ponta.js",
    "research:historico": "node research/ferramentas/historico.js",
    "research:oportunidade": "node research/ferramentas/oportunidades.js",
    "research:zeladoria": "node research/ferramentas/zeladoria.js",
    "research:painel": "node research/ferramentas/painel/servidor.js",
    "research:project": "node research/ferramentas/projetar.js",
    "research:rag": "node research/ferramentas/rag-piloto.js",
    "research:rag:auto": "node research/ferramentas/rag-orquestrador-local.js",
    "research:rag:benchmark": "node research/ferramentas/benchmark-rag-piloto.js",
    "research:rag:index": "node research/ferramentas/rag-piloto.js indexar",
    "research:rag:stress": "node research/ferramentas/benchmark-rag-complexo.js",
    "research:search:benchmark": "node research/ferramentas/benchmark-busca-contexto.js",
    "research:migrate": "node research/ferramentas/migrar.js",
    "legado:registry": "node lib/legado-cmd.js legacy/scripts/validate_registry.js",
    "legado:audit": "node lib/legado-cmd.js legacy/scripts/audit.js",
    "legado:operacao": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-ledgers.js",
    "legado:verificar": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-loop.js",
    "legado:contradicoes": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/detectar-contradicoes.js",
    "legado:preflight": "npm run legado:registry && npm run legado:operacao && npm run legado:audit && npm run legado:verificar && npm run legado:contradicoes",
    "legado:mertens-export": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-exportar-sequencia.js",
    "legado:mertens-analyze": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-analisar-sequencia.js",
    "legado:mertens-cycle": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ciclo.js",
    "legado:mertens-second-order": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ajustar-segunda-ordem.js",
    "legado:mertens-veredito": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-veredito.js",
    "legado:mertens-oraculo": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-oraculo-exato.js",
    "legado:mertens-nulos": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-gerar-nulos.js",
    "legado:mertens-confirmar": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-confirmar-preditor.js",
    "start": "node server.js",
    "table": "node gerar-tabela.js"
  }
}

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

## research/governanca/FLUXO.md

---
id: research.governanca.fluxo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-09-08
---

# Fluxo Documental de Ponta a Ponta

**Autor intelectual:** Guilherme Farias Lima

## 0. Origem do trabalho

O passo 1 recebe um objetivo. Esta seção diz de onde ele vem — a ponta que `DEC-004` criou ao
tirar o dono do gate, e que até 2026-08-12 não estava escrita aqui.

Não há papel de *scheduler*. O agente acorda sem papel e pede uma ordem:

```
npm run research:despertar -- --ator <ele> --reservar
```

`research/ferramentas/despertar.js` percorre as condições **nesta ordem** e despacha a
primeira atendida. A ordem não é arbitrária: fechar o que já foi pago vem antes de abrir
frente nova, porque entrega parada é estoque em processo.

As linhas 1 a 6 e 9 a 12 são o array `PRIORIDADE` de `despertar.js`, na ordem exata; a 7 e a 8 são
avaliadas dentro do mesmo laço, imediatamente antes de `contexto_pronto`, nesta ordem. A 0 e a escalada por
esgotamento não estão no array: a primeira retorna antes do laço, a segunda de dentro dele.

> **Conferido por script em 2026-09-01 (`Z-042`), e não por leitura.** A revisão adversarial da
> faixa 7 mediu que esta tabela publicava `10 criada` e `11 contexto_pendente` com o array
> dizendo o inverso — herdado, mas reafirmado como conferido pelo commit que renumerou as linhas.
> Quem mexer aqui compara com `node -p` sobre `PRIORIDADE`. Ela
estava incompleta até 2026-08-26: faltavam `devolvida` — que é a **primeira** —,
`executando` e `reivindicada`, e a norma punha `contexto_pronto` em #4 quando no código ele
é #7. Norma que erra a ordem de atendimento não descreve a fila, descreve outra.

| # | condição | papel |
|--:|---|---|
| 0 | há item `aberta` na fila de zeladoria | `zelador` — **acima de todas**, e a exceção é deliberada; ver §4 de [[research/governanca/DESPERTAR.md]] |
| 1 | `devolvida` | o papel escrito na tarefa: consertar defeito formal é do executor |
| 2 | `resultado_entregue` | `revisor-critico` |
| 3 | `em_conformidade` | `revisor-integrador` |
| 4 | `em_revisao` | `revisor-critico` |
| 5 | `executando` | o papel escrito na tarefa — execução abandonada, lease expirada; readquira e retome |
| 6 | `reivindicada` | o papel escrito na tarefa — lease expirada sem transição registrada (pode ser abandono ou execução em curso ainda não escrita na outbox, `OP-376`); confira antes de readquirir |
| 7 | parecer de mérito `bloqueante` `aberta` **travando tarefa viva em `bloqueada`** | `revisor-critico` — fechar por `resolver` ou `retirar`; ver abaixo |
| 8 | tarefa `bloqueada` cuja **causa já caiu** | `diretor` — reabrir, cancelar ou decompor; ver abaixo por que ela fica aqui |
| 9 | `contexto_pronto` | o papel escrito na tarefa (`agente-cientifico`) |
| 10 | `montando_contexto` | o mesmo papel, e **só o dono vigente**: quem entrou na faixa ou quem registrou a reentrada após 4 h de posse expirada |
| 11 | `contexto_pendente` | o mesmo papel escrito na tarefa: montar é a etapa 0 dele |
| 12 | `criada` | idem |
| 13 | tarefa `bloqueada` cuja causa **ainda não caiu** | `diretor` |
| 14 | falha que o lab ainda não absorveu | `diretor` — registrar técnica descartada |
| 15 | lab aberto sem tarefa viva | `diretor` — formular objeto e traçar plano |
| 16 | oportunidade com `destino: lab` | `curador` |
| 17 | vaga na fila e oportunidade elegível | `planejador` |
| — | as guardas de separação provam que não sobrou ator elegível | `diretor` — gerar o subator vinculado. **Não é um degrau**: dispara de dentro do laço, na faixa em que a tarefa está, e por isso pode vir antes de qualquer linha de 5 a 11. Ordens servidas sem transição são telemetria, não prova de bloqueio |
| — | nada atende | pare: fila vazia é estado legítimo |

**Piloto de frente científica (`DEC-008`, decidido pelo dono em 2026-09-08).** Enquanto existir
`research/governanca/piloto-frente-admitida.md` e a tarefa de plataforma que implementa
`DEC-008` estiver integrada, a etapa elegível da frente nele declarada, tarefa e lab, é servida **antes da
linha 0 e de todas as demais**, ao ator que acordou, com as mesmas guardas de separação e lease;
se não houver etapa elegível para ele, a recusa é registrada no `tentativas.jsonl` da tarefa e a
escada acima vale sem alteração. A tabela descreve o que `despertar.js` percorre hoje, e hoje ele
não percorre a frente; por isso ela ainda não ganha linha. Quando a tarefa de plataforma for
integrada, o dono acrescenta a linha antes da 0, fora do array como a 0 e as linhas "—", e a
conferência por script continua valendo para as linhas do array. Até lá, a escada acima vale
sem exceção. Cotas, fim e o que a decisão não faz estão em
[[research/governanca/DEC-008-piloto-de-frente-cientifica.md]].

### Por que parecer que trava tem degrau próprio, e por que ele fica em 7

Decidido pelo dono em 2026-09-02, executando `OP-566`. Medido no dia: **18 tarefas em
`bloqueada`, 14 delas presas por parecer de mérito `bloqueante` ainda `aberta`** — e **nenhum**
degrau da escada servia um parecer aberto. Os dois degraus de crítico que existiam
(`resultado_entregue` e `em_revisao`) são sobre **entrega esperando julgamento**; nenhum era sobre
**julgamento esperando fechamento**. O ato existia em `revisao-critica.js` (`resolver`, `retirar`)
e não existia para quem o executaria: o arquivo do papel não o mencionava.

**O recorte é o ponto: só parecer que trava tarefa viva.** São 14, não os 103 abertos. Dos outros
89, **58 apontam para tarefa já terminal** e **24 são varredura do legado de um único dia** — não
travam nada, e servi-los faria deste degrau um mutirão que come a escada por semanas. Passivo sem
bloqueio continua no relatório da retrospectiva, que é onde ele mora.

**A posição.** Depois dos quatro degraus de julgamento e das duas retomadas de lease, porque
julgamento **novo** tem precedência sobre fechamento de julgamento **velho**. E imediatamente
antes da faixa de bloqueio caído, porque os dois formam uma cadeia: fechar o parecer faz a causa
cair, e a faixa seguinte reabre a tarefa. **O crítico não reabre nada** — a ordem diz isso.

**A separação, e a autorização explícita.** Quem **executou** a entrega julgada não fecha o parecer
contra o próprio trabalho: é barrado, com a recusa nomeada. **O autor do parecer PODE fechá-lo, e
esta norma autoriza isso explicitamente** — retirar a própria crítica não é aprovar o próprio
trabalho, é o contrário: remove a própria alavanca. `resolver` e `retirar` gravam ator e motivo no
disco, e a auditoria lê os dois.

**O freio.** Servido a `ATORES_ANTES_DE_ESCALAR` atores distintos sem que o parecer feche, ele sai
do degrau e a escada segue — mesmo mecanismo da faixa de bloqueio caído. Sem ele, 14 itens sem
dono efetivo entupiriam a fila exatamente como o degrau 13 entupia.

**O que medir para saber se foi decorativo:** o número de pareceres `aberta` tem de cair em 7 dias.
É o ramo (e) do critério de morte de `OP-566`.

### Por que bloqueio caído tem faixa própria, e por que ela fica em 8

Decidido pelo dono em 2026-09-01 (`Z-041`). **Causa caída** exige as três, e nenhuma sozinha
basta:

1. a oportunidade do último bloqueio está `encerrada` ou `recusada`;
2. nenhuma causa anterior daquela tarefa continua viva — a mesma definição que `tarefas.js` usa
   no portão `BLOQUEIO_AINDA_ABERTO`, para a ordem não prometer o que a transição nega;
3. **nenhum parecer de mérito `bloqueante` segue `aberta`** contra a tarefa.

A terceira é uma parede independente da oportunidade, e foi medida: das **5** bloqueadas que
passavam nas duas primeiras condições em 2026-09-01, **as 5** tinham parecer bloqueante aberto
(`T-100`, `T-126`, `T-128`, `T-135`, `T-138`) — e das 16 bloqueadas, 14 têm. Nelas o ato que falta não é do diretor — é um `revisor-critico` fechar o
parecer com `revisao-critica.js resolver` ou `retirar`. Servi-las como "reabrir custa uma
transição" mandaria a tarefa refazer montagem e execução para reencontrar o mesmo parecer.

**Atenção ao motivo, porque o óbvio está errado:** a porta seguinte **não** recusa. `NEXT` permite
`bloqueada → contexto_pendente` e o portão `BLOQUEIO_AINDA_ABERTO` olha só oportunidades. Quem
recusa é `PARECER_BLOQUEANTE_ABERTO`, **quatro degraus depois**, em `em_conformidade`. A condição
existe contra desperdício de ciclo, não contra recusa imediata. Que essas 14 não tenham dono na
escada é achado à parte, medido em `OP-566`.

Estas duas eram uma condição só, o antigo degrau 12, e a medição de 2026-09-01 mostrou o que
isso custava: **23 tarefas** nas faixas de estado (10 `contexto_pendente`, 9 `criada`, 2
`contexto_pronto`, 2 `em_conformidade`) e, atrás delas, **16 em `bloqueada`** com mediana de
espera de **141 h**. O degrau não foi alcançado nenhuma vez desde 2026-08-31, e das **75**
saídas de `bloqueada` em toda a história **66** vieram de sessões que escolhem a tarefa direto,
fora desta escada. Uma condição que só é atendida por fora não descreve a fila.

A posição não é arbitrária, e é o núcleo da regra:

- **abaixo de 9 ela não existe.** O estoque de montagem (9 a 12) tem dezenas de tarefas; qualquer
  posição depois dele reproduz exatamente o defeito que a faixa corrige;
- **acima de 5 ela custa caro.** Os degraus 1 a 4 fecham trabalho a um passo do fim, com mediana
  de 1,5 h, e 5 e 6 retomam execução abandonada. Reabrir não é urgente por item — está parado há
  dias —, é só barato;
- **entre os dois, é onde a tarefa reaberta cai.** Ela volta para `contexto_pendente`, isto é,
  para a faixa 11; reabrir antes de montar mantém a fila de montagem completa quando alguém a
  atende.

**A faixa cede depois de duas tentativas.** A ordem de bloqueio não muda estado nem toma lease, e
por isso nada nela expira: servida à frente do estoque de montagem, uma pasta que ninguém
transiciona seria servida a **todos** os atores, em **todas** as rodadas — medido em 8 rodadas
seguidas, todas na mesma pasta, com 23 tarefas famintas atrás. Então a faixa usa a telemetria que
`registrarTentativa` já grava: depois de `ATORES_ANTES_DE_ESCALAR` atores distintos receberem a
pasta sem que ela ande, ela sai desta faixa (com a recusa nomeada) e continua servível no degrau
13, onde o ato é decidir. A fome fica limitada a duas rodadas por pasta.

O ato aqui é **uma transição**: `tarefas.js` já não barra a saída quando a causa caiu. Por isso é
faixa separada do 13, onde a causa continua viva e o ato é decidir — decompor, reescopar, ou
sair por cima com `--superar-bloqueio`.

Os dois filtros valem nas duas faixas, e vivem num lugar só (`bloqueadasElegiveis`): quem
produziu o bloqueio não decide o próprio reescopo, e tarefa congelada por `OP-378` não é servida.

Antes de despachar, o seletor descarta candidatas e registra o motivo em `recusadas`: lease
viva de outro ator, `SEPARACAO_VIOLADA` e `QUORUM_INSUFICIENTE`.

**Uma rodada, uma ordem.** Encadear parece eficiente e destrói a separação de atores, porque
o mesmo agente acaba sendo os três. O contrato completo está em
[[research/governanca/DESPERTAR.md]].

O dono não aparece nesta escada de propósito: por `DEC-004` ele é fonte e veto, não gate. O
que ele cria entra na frente, sem passar pelas cinco perguntas do planejador.

## 1. Montagem

Etapa 0 do papel que vai executar, desde 2026-08-25 — era o papel `montador-contexto`, e a
sequencia nao perdeu passo, so perdeu um handoff (`PAPEIS.md` §8).

1. receber objetivo e identidade da tarefa;
2. resolver namespace e estado canonico;
3. selecionar normas e fontes minimas;
4. registrar conflitos;
5. definir allowlists e contrato de output;
6. congelar digests;
7. emitir bundle e handoff.

## 2. Aceite cientifico

O agente cientifico verifica:

- bundle integro;
- tarefa unica e executavel;
- criterio de morte presente quando aplicavel;
- inputs acessiveis;
- outputs permitidos;
- ausencia de conflito bloqueante.

Se falhar, rejeita antes de tocar dados ou consumir tentativa cientifica.

## 3. Execucao

1. criar run record;
2. executar ground truth;
3. executar protocolo sem respecificar;
4. persistir checkpoints e raw outputs;
5. produzir evidencia e relatorio;
6. classificar anomalias e limitacoes;
7. fechar manifest;
8. entregar ao revisor.

## 3-ter. Quando a ordem nao pode ser cumprida

Limite real — corpus acima do teto de contexto, entrada inexistente, autoridade que o papel
nao tem — nao produz artefato parcial. Produz, nesta ordem: **oportunidade registrada** com a
medicao, e **`bloqueada`** citando-a. Sem a oportunidade a medicao morre dentro da pasta, e
quem for decompor recomeca do zero — foi o que aconteceu com `T-001`, e e por isso que
`BLOQUEIO_SEM_ACHADO` e porta e nao aviso.

A tarefa sai da fila de execucao e vira trabalho do `diretor`. Saidas do bloqueio:
`contexto_pendente` (reescopada) ou `cancelada` (decomposta, as filhas a substituem).

## 3-bis. Revisao critica

Antes da revisao de conformidade, a entrega passa pelo `revisor-critico`, que julga
**merito**: cadeia enunciado-evidencia-conclusao, existencia e adequacao do nulo,
confundidores, criterio de morte aplicado como escrito, e se a linguagem cabe no rigor
declarado. Ele constroi a explicacao rival mais barata e relata o que sobreviveu.

Saida: `avaliacao.revisao_critica` com severidade por achado. Achado `bloqueante` impede
integracao e nao pode ser rebaixado pelo integrador. Protocolo em
[[research/governanca/protocolos/revisao-critica.md]].

## 4. Revisao

O revisor verifica, nesta ordem:

1. proveniencia e hashes;
2. schema;
3. contrato e escopo;
4. ground truth;
5. consistencia entre output e relatorio;
6. controles/red team;
7. linguagem epistemica;
8. originalidade quando pertinente;
9. autorizacao de integracao.

## 5. Integracao

Decisoes validas:

- `accept_delivery`;
- `reject_formal`;
- `reject_operational`;
- `record_scientific_failure`;
- `return_for_formal_fix`.

`escalate_to_owner` deixou de existir (`DEC-004`): o que antes escalaria vira `falhou` com
motivo escrito, mais oportunidade registrada.

Aceite gera exatamente um evento canonico. Projecoes sao atualizadas apenas por
derivacao posterior.

## 6. Pos-condicao

Deve ser possivel responder sem prosa inferida:

- qual bundle governou a execucao;
- qual codigo e input produziram cada output;
- qual evidencia suporta/refuta cada afirmacao;
- quem revisou;
- qual transicao foi integrada;
- quais projecoes derivam dela.

## research/evidencias/externas/PREC-C093-item7-xylouris-2007.md

---
id: PREC-C093-item7-xylouris-2007
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-119
alvo_entidade: C-093
escopo_do_alvo: item 7 de C-093, e dentro dele as duas metades do enunciado. Esta entidade nao se pronuncia sobre C-093 como claim, nem sobre os itens 1-6, nem sobre a Rota 22
fonte_avaliada: arXiv:0709.4676 (Xylouris, 2007), Teorema 2 — PDF sha256 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495
origem: T-079; procedencia decidida em T-059; fonte externa congelada em XYL-0709-4676-extrato (T-079)
ator: agente-3
tipo_enunciado: afirmacao_precedencia
estado_epistemico: apoiado
rigor: R1
originalidade: conhecida
originalidade_objeto: a metade assintotica do item 7 de C-093 (lim Omega(C(2n,n))/pi(n) = 2ln2). O campo NAO classifica esta entidade, NAO classifica C-093 como claim e NAO classifica os itens 1-6
modo_sustentacao:
  - referencia_primaria
  - referencia_secundaria
  - argumento_teorico
  - evidencia_computacional
relacoes:
  cita:
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-054/outbox/resultado.md
    - research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md
    - research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md
  deriva_de:
    - research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Procedência — o item 7 de `C-093` é teorema conhecido nas suas duas metades

Esta entidade é o **par de procedência** de `research/evidencias/externas/MED-C093-omega-central-2ln2.md`.
Aquela decidiu o **valor** do item 7 (`2·ln2`, e não `3/2`) e deixou a procedência
explicitamente em aberto. Verbatim, `MED-C093-omega-central-2ln2.md` §6:

> **Não decidido aqui:** se o valor `2ln2` é achado do projeto ou literatura conhecida. A
> grandeza `Ω(C(2n,n))` é estudada; a atribuição do item 7 precisa da mesma varredura de
> precedência que `OP-105`/`OP-106` fizeram para `C-081`. Fica para a tarefa derivada.

Esta entidade registra o que a tarefa derivada encontrou. Ela **transcreve** uma decisão já
tomada em `T-059`; não a redecide.

## 1. O enunciado-alvo

`P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` linha 62, verbatim
(`research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md:62`):

>   7. **Soma de Valorações Centrais:** A soma de valorações acumuladas no centro escala exatamente como $2\ln 2 \cdot \pi(n)$ no limite.

O item 7 **não é um enunciado, são dois**, e a separação é de `T-054` §6.1, não desta
entidade.

| metade do item 7 | procedência | onde foi decidida |
|---|---|---|
| a identidade exata `Ω(C(2n,n)) = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)` | **conhecida** — Legendre aplicado duas vezes | `T-054` §6.1 |
| a assintótica `lim Ω(C(2n,n))/π(n) = 2ln2` | **conhecida** — Xylouris (2007) Teorema 2, mais a ponte `ω → Ω` | `T-059` §2 e §3 |

### 1.1 A metade identidade — `T-054` §6.1

Verbatim, `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-054/outbox/resultado.md:308`:

> - **(a) a identidade exata** `Ω(C(2n,n)) = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)`. Isto é
>   **Legendre aplicado duas vezes** — a própria Rota 22 §3.1 e a Rota 24 linha 200 assim a
>   derivam, e o `REGISTRY` linha 208 já rotula os itens 3–4 como "Legendre [conhecidos]". A
>   identidade do item 7 é o **mesmo teorema conhecido** dos itens 3–4, num ponto particular
>   (`k = n`). Ela não é candidata a originalidade, e isso eu decido pelo bundle;

E, logo abaixo (`:313`), o que ficou aberto e que esta entidade fecha:

> - **(b) a assintótica** `lim = 2ln2`. **Esta**, e só esta, é o que resta como candidata.

## 2. A metade assintótica — a fonte, e a cadeia de custódia dela

### 2.1 A fonte, citável sem este bundle

| campo | valor |
|---|---|
| artigo | Triantafyllos Xylouris, *Binomial Coefficients and the Distribution of the Primes* |
| identificador | arXiv:0709.4676 [math.NT], v1 |
| submetido em | 28 de setembro de 2007 |
| URL baixada | `https://arxiv.org/pdf/0709.4676` |
| data do download | 2026-08-20 (`curl -sS -A "Mozilla/5.0"`, HTTP 200) |
| bytes do PDF | 184.671 |
| **sha256 do PDF** | `7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495` |
| extração | `pdftotext -raw -enc UTF-8` (poppler) |
| bytes do texto extraído | 26.649 |
| licença declarada pelo arXiv | `assumed-1991-2003` |

Comandos que produziram a cadeia, verbatim do extrato:

    curl -sS -A "Mozilla/5.0" -o xyl.pdf https://arxiv.org/pdf/0709.4676
    sha256sum xyl.pdf
    pdftotext -raw -enc UTF-8 xyl.pdf xyl.txt

**Estes seis campos são o ponto.** Quem ler esta entidade fora de `research/tarefas/T-079/`
baixa a mesma URL, computa o mesmo digest, roda a mesma extração e reencontra os trechos da
§2.2 pelos números de linha. Nenhum passo depende do bundle. Essa reprodutibilidade é o que
`OP-265` mediu como ausente em `T-059`, e é a razão de esta seção existir.

**O PDF integral não está no repositório, e isso é decisão de licença, não descuido.**
`assumed-1991-2003` autoriza o arXiv a distribuir e não autoriza terceiro a redistribuir;
copiar os 26.649 caracteres do texto extraído seria redistribuição integral. O PDF está
declarado na tabela de Exclusões do manifesto de montagem de `T-079`, com o motivo e com o
sha256 acima.

### 2.2 O que a fonte diz, verbatim

Os blocos abaixo são copiados de
`research/tarefas/T-079/bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md`
§3, que por sua vez os copiou mecanicamente de `xyl.txt` com o número de linha da extração à
esquerda. Os artefatos do `pdftotext -raw` — fórmula quebrada em várias linhas, `Erd¨`
seguido de `os` na linha seguinte, ligadura `ﬃ` — são do extrator e estão preservados:
reflow é reescrita, e reescrita não é verbatim.

**O enunciado do Teorema 2 — linhas 465-478 da extração:**

```
 465| Theorem 2 (Erd¨
 466| os, [Erd79]) Let m, n ∈ N, n ≥ m. We have:
 467| (10) ω
 468| nk
 469| mk
 470| = log
 471| nn
 472| mm(n − m)n−m
 473| k
 474| log k
 475| + o
 476| k
 477| log k
 478| for k −→ ∞.
```

Com `n = 2`, `m = 1` o coeficiente é `log(2²/(1¹·1¹)) = 2 log 2`, e `C(2k,k)` é o binomial
central.

**O caso `m=1, n=2` é nomeado pelo próprio artigo, com a constante escrita por extenso —
linhas 451-464:**

```
 451| Before we proceed with the proof, note the interesting fact that it is com-
 452| paratively diﬃcult to show that ω((2n)!) = 2n
 453| log 2n
 454| + o( n
 455| log n
 456| ) (Prime Number
 457| Theorem), but much easier to show e.g. ω((2n)!
 458| n!n!
 459| ) = 2 log 2 n
 460| log n
 461| + o( n
 462| log n
 463| ) (The-
 464| orem 2).
```

**O artigo escreve a demonstração — linhas 445-450:**

```
 445| A proof for this fact can be easily obtained if one looks at Erd¨
 446| os’ proof for a
 447| weaker statement given in [Erd73, p. 53]. Since Erd¨
 448| os didn’t explicitly write
 449| down a proof for (9), we do it (we formulate the Theorem just for the case in
 450| which we are interested).
```

**A função do enunciado é `ω` — primos distintos, definida no resumo, linhas 9-11:**

```
   9| Let ω(l) =
  10| p|l
  11| 1 and m, n ∈ N, n ≥ m. We calculate a formula
```

**As duas referências de Erdős, na seção de referências — linhas 1580-1589:**

```
1580| [Erd73] Erd¨
1581| os P., ¨
1582| Uber die Anzahl der Primfaktoren von n
1583| k
1584| , Arch. Math. 24,
1585| 1973, pp. 53-54
1586| [Erd79] Erd¨
1587| os P., Some unconventional problems in number theory, Acta Math.
1588| Acad. Sc. Hung., t. 33, 1979, p. 71-80 (the theorem referred to in the text is on page
1589| 77 bottom)
```

**O que isto estabelece:** existe documento público datado de 28/set/2007 que **enuncia** a
assintótica e **escreve a demonstração** dela. Para a pergunta de procedência — *é publicado
ou é candidato a originalidade?* — isso é suficiente: precedência exige um enunciado público
anterior, não exige alcançar o ancestral mais fundo.

## 3. A ponte `ω → Ω`, e por que ela é necessária

**Sem esta seção a citação da §2 não alcança o item 7, e ler "coberto por Xylouris" sozinho
seria erro de leitura.** O Teorema 2 é enunciado para `ω`, que conta primos **distintos** (o
próprio resumo o define assim, linha 9 da extração). O item 7 fala de `Ω`, que conta primos
**com multiplicidade**. São grandezas diferentes, e fechar a lacuna entre elas é trabalho de
`T-059` §3 — não do artigo, e não desta entidade.

A ponte, na forma que fecha a lacuna:

    Ω(C(2n,n)) − ω(C(2n,n)) = O(√n / log n)

### 3.1 De onde ela sai

Por Kummer (1852), `v_p(C(2n,n))` é o número de carries ao somar `n + n` na base `p`. Daí o
lema, verbatim de
`research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md:134`:

> **Lema.** `p^{v_p(C(2n,n))} ≤ 2n` para todo primo `p`. Em particular,
> `v_p ≥ 2 ⟹ p² ≤ 2n ⟹ p ≤ √(2n)`.

A diferença é exatamente a soma dos excessos de valoração (mesmo arquivo, `:144`):

    Ω(C(2n,n)) − ω(C(2n,n)) = Σ_{p ≤ 2n, v_p ≥ 1} (v_p − 1)

Pelo Lema todo termo não nulo tem `p ≤ √(2n)`; majorando `v_p ≤ log_p(2n)` e usando
`Σ_{p ≤ x} 1/ln p ~ x/ln²x` (TNP com somação parcial) sai a cota, e daí (mesmo arquivo,
`:155`):

> **Portanto `Ω − ω = O(√n/log n) = o(n/log n)`**, e mais fortemente
> `(Ω − ω)/π(n) = O(1/√n) → 0`.

Como `Ω ≥ ω` sempre e a diferença é `o(n/log n)`, os dois enunciados são **equivalentes
nesta precisão**: não sobra lacuna técnica entre a citação e o item 7. Somando ao Teorema 2 e
usando `π(n) = n/log n + O(n/log²n)`, o resultado é `lim Ω(C(2n,n))/π(n) = 2 ln 2`, que é
literalmente o item 7.

### 3.2 A ponte foi medida, não só derivada

`T-059` §3.3 mediu os dois lados em seis pontos até `n = 10⁸`, com programa que confere
tabela conhecida **antes** de imprimir medição (`π(10⁶)`, `π(10⁷)`, `π(10⁸)` contra valor
tabelado; OEIS A023816 nos 16 primeiros termos) e que aborta com `rc=1` se qualquer
verificação falhar ou se Legendre e Kummer divergirem em qualquer primo.

| `n` | `Ω(C(2n,n))` | `ω(C(2n,n))` | `Ω − ω` | `π(n)` | `(Ω−ω)/π(n)` |
|---:|---:|---:|---:|---:|---:|
| 10³ | 217 | 208 | 9 | 168 | 5,357·10⁻² |
| 10⁴ | 1 563 | 1 539 | 24 | 1 229 | 1,953·10⁻² |
| 10⁵ | 12 271 | 12 223 | 48 | 9 592 | 5,004·10⁻³ |
| 10⁶ | 101 545 | 101 456 | 89 | 78 498 | 1,134·10⁻³ |
| 10⁷ | 867 823 | 867 587 | 236 | 664 579 | 3,551·10⁻⁴ |
| 10⁸ | 7 579 835 | 7 579 254 | 581 | 5 761 455 | 1,008·10⁻⁴ |

Fonte de todos os números: `omega_vs_bigomega.c`, comando
`gcc -O2 -o omega_vs_bigomega omega_vs_bigomega.c -lm && ./omega_vs_bigomega 100000000`,
1,284 s, registrado em `T-059` §3.3 e §10. `Ω`, `ω`, `Ω − ω` e `π(n)` são **contagens
absolutas**; `(Ω−ω)/π(n)` é **razão adimensional**, recomputável das outras colunas com os
mesmos algarismos. A coluna `Ω` reproduz exatamente os seis valores da tabela §3 de
`MED-C093-omega-central-2ln2.md`, por programa diferente.

`(Ω−ω)/π(n)` cai **2,7 ordens de magnitude** no intervalo medido. A ponte é folgada por um
fator `√n`: o erro que ela introduz é de ordem `√n/log n` e o termo principal é de ordem
`n/log n`.

## 4. A atribuição a Erdős — o que se pode afirmar hoje

**A forma correta da anotação, e ela anda sempre junto da atribuição:**

> **atribuído a Erdős ([Erd79]) por Xylouris (2007); fonte primária não verificada**

O que está estabelecido é **precedência** — documento público de 2007 com enunciado e
demonstração escrita. O que **não** está estabelecido é **autoria**. A cadeia tem três elos e
só o terceiro foi lido:

| elo | documento | lido? |
|---|---|---|
| 1 | Erdős, *Über die Anzahl der Primfaktoren von (n k)*, Arch. Math. **24** (1973), 53–54 | **não** |
| 2 | Erdős, *Some unconventional problems in number theory*, Acta Math. Acad. Sci. Hungar. **33** (1979), 71–80, teorema na p. 77 | **não** |
| 3 | Xylouris, arXiv:0709.4676 (2007), Teorema 2 | **sim** — pelo montador de `T-079`, congelado no extrato com sha256 |

**Ninguém nesta cadeia leu os artigos de Erdős** — nem `T-059`, nem o montador de `T-079`,
nem o executor desta tarefa. O que existe é a citação de terceiro nomeada que a §2.2
congela.

**`T-080` foi criada exatamente para fechar esta pergunta:** obter e ler as duas fontes
primárias de Erdős, ou registrar o negativo com rastro. Esta entidade é o que se pode
afirmar **hoje**; ela não fecha a questão de autoria, e "teorema de Erdős" liso — com ou sem
ano — não é leitura autorizada por ela.

## 5. O portão de precedência interno

Rodado em 2026-08-20 na raiz do repositório pelo montador de `T-079`, sobre os três
livros-razão, com regex de distância cobrindo `2 ln 2` em qualquer grafia, `1,386`,
`Xylouris`, `0709.4676` e `Erdos` com as três acentuações. Saída completa, duas linhas:

    legacy/brain/REGISTRY.md:208:2·ln2
    legacy/brain/REGISTRY.md:210:Erdős

| livro-razão | ocorrências |
|---|--:|
| `legacy/brain/REGISTRY.md` | 2 (linhas 208 e 210) |
| `legacy/brain/.research/RETRACTIONS.md` | 0 |
| `legacy/brain/.research/STATE.md` | 0 |

A linha 208 é a linha do próprio `C-093`. A linha 210 é `C-100` (limite espectral da
coprimalidade) e cita "Erdős 1962" sobre grafo de coprimalidade: **outro objeto**, sem
relação com o item 7.

**A busca por lista de grafias foi deliberadamente não usada.** `OP-074`, `OP-093`, `OP-149`
e `OP-253` mediram, cada uma, a mesma falha: lista literal de termos não alcança a grafia
real (`2·ln2`, com ponto médio U+00B7). Em `T-059` a lista de 17 grafias leu **zero** onde a
regex de distância lê 1.

O portão existe para tarefa que afirma **novidade**, e esta afirma o contrário. É reportado
por completude, não porque decida algo aqui.

## 6. O que esta entidade NÃO faz

**Ela não move `C-093`.** `C-093` é 🟡 antes desta entidade e é 🟡 depois dela. Escrever uma
entidade sobre um claim não promove, não rebaixa e não reclassifica o claim. Esta entidade
**não** afirma que `C-093` deva mudar de estado e **não** propõe que mude. A barra de
promoção é `AGENTS.md` §2.5 e quem a atravessa é o `revisor-integrador`.

**O que ela diz é sobre o item 7, não sobre o claim.** `C-093` agrega sete itens.
`REGISTRY.md` linha 208, verbatim
(`research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md:208`), já registra a
auditoria P-012 e a ação que dela decorre:

> **Auditoria P-012 (atribuição):** itens 1–2 = **Teorema de Kummer (1852)**, 3–4 = Legendre [conhecidos]; só 5–7 candidatos a originalidade real (ex.: 7 ~ 2·ln2·π(n)). Citar `[Teorema conhecido]` no preprint

O item 7 deixa de estar entre os candidatos daquela lista. **Anotar `[Teorema conhecido]` no
preprint é proposta, não ato**, e não é ato desta entidade.

**Ela não diz nada sobre os itens 5 e 6.** Eles continuam onde a auditoria P-012 os deixou.
Também não diz nada sobre a Rota 22, cuja metade assintótica (`lim = 3/2`) já foi medida como
falsa em `MED-C093-omega-central-2ln2.md`.

**Ela não é o valor.** O valor `2·ln2` é de `MED-C093-omega-central-2ln2.md`; esta é a
procedência. Nenhum número do item 7 muda aqui.

## 7. Classificação — a justificativa de cada eixo

Os eixos abaixo são leitura do executor, com os vocabulários de
`research/taxonomia/enunciados.md`, `estados.md` e `relacoes.md` como única fonte de valores.

| campo | valor | por quê |
|---|---|---|
| `tipo_enunciado` | `afirmacao_precedencia` | `enunciados.md`: *"afirmação verificável sobre anterioridade"*. É literalmente o que a entidade afirma, e a verificabilidade é a §2.1 |
| `estado_epistemico` | `apoiado` | há fonte pública hasheada (§2.1) mais ponte derivada e medida (§3), e **nenhuma medição feita nesta tarefa** — ela é documental. Ver a divergência declarada abaixo |
| `rigor` | `R1` | `estados.md`: *"teste exploratório com ground truth quando aplicável"*. O ground truth aplicável a uma afirmação de procedência é a reprodutibilidade da fonte (URL + sha256 + números de linha), e ela está na §2.1. Não é `R2` porque nenhuma segunda fonte independente corrobora a atribuição; não é `R3` porque nada foi reproduzido em escopo por caminho independente **dentro desta tarefa** |
| `originalidade` | `conhecida` | as duas metades do item 7 têm enunciado público anterior: Legendre (§1.1) e Xylouris 2007 (§2.2). `originalidade_aprovada` é **proibido** — `estados.md`, verbatim: *"Somente decisão humana autorizada após busca de precedência pode registrar `originalidade_aprovada`. Busca sem resultado não prova originalidade."* — e seria de todo modo a direção contrária |

O campo `originalidade_objeto` do front matter existe porque o vocabulário não diz se
`originalidade` classifica o **documento** ou o **enunciado de que ele trata**. Aqui é o
segundo, e o campo diz isso por escrito para que nenhum leitor futuro precise adivinhar.
Registrei a ambiguidade em `outbox/propostas.md`.

`modo_sustentacao`, decomposto item a item como `relacoes.md` exige:

- `referencia_primaria` — para a **precedência**, Xylouris (2007) é a fonte primária: é o
  documento que enuncia e demonstra, não quem relata que alguém enunciou;
- `referencia_secundaria` — para a **autoria**, o mesmo artigo é fonte secundária: ele
  *relata* a atribuição a Erdős citando `[Erd79]`, e é por isso que a §4 não pode ir além da
  ressalva;
- `argumento_teorico` — a ponte da §3.1, que é derivação (Kummer + TNP com somação parcial),
  não demonstração formal. `relacoes.md` reserva `demonstracao_formal` a prova formal, e esta
  não é;
- `evidencia_computacional` — a medição de seis pontos da §3.2.

**Divergência declarada, porque suprimi-la seria pior que registrá-la.** Um revisor pode
sustentar `confirmado_no_escopo` em vez de `apoiado`, restringindo o escopo à metade `ω`:
para *ela* a fonte hasheada estabelece existência, data, enunciado e demonstração escrita, e
o escopo seria explícito. Escolhi o valor mais conservador porque o enunciado desta entidade
é sobre o **item 7 inteiro**, que só é alcançado pela ponte da §3 — derivada e medida, não
demonstrada formalmente — e porque `estado_epistemico` não deve subir num documento que não
mediu nada. A decisão é do `revisor-critico`, não minha.

## 8. Limitações

1. **A autoria não está verificada.** Elos [Erd73] e [Erd79] não foram lidos por ninguém
   nesta cadeia. Está estabelecida a **precedência**, não a **autoria**. `T-080` existe para
   isso;
2. **Xylouris (2007) é preprint arXiv v1.** Nenhuma verificação de publicação em periódico
   revisado por pares foi feita. Para precedência isso basta; para citar como "publicado em
   X", não;
3. **Ninguém nesta cadeia leu os artigos de Erdős** — nem `T-059`, nem o montador de `T-079`,
   nem o executor desta tarefa. É o item 1 dito do lado das pessoas, e está repetido de
   propósito;
4. **O portão de precedência interno mede símbolo, não forma** (`OP-179`, `OP-247`). A
   varredura da §5 **não** prova que nenhum documento do repositório enuncia esta assintótica
   com outra notação;
5. **O executor desta tarefa não rodou o `pdftotext` nem baixou o PDF.** O papel proíbe rede.
   Os blocos da §2.2 chegam como cópia do extrato congelado; o que sustenta a cadeia é o
   sha256 do PDF, reproduzível por terceiro, não uma leitura minha do artigo;
6. **A ponte da §3.1 usa `Σ_{p≤x} 1/ln p ~ x/ln²x`**, que é TNP com somação parcial, não
   demonstrada em `T-059`. A §3.2 confere numericamente a **conclusão** em seis pontos, não o
   passo intermediário;
7. **A medição da §3.2 vai a `n = 10⁸`.** Nada aqui afirma comportamento além dessa escala:
   a conclusão assintótica vem do Teorema 2 mais a ponte, e a medição é conferência, não
   prova;
8. **Esta entidade não reabre o mérito de `T-059`.** Ela transcreve. Se a leitura de `T-059`
   estiver errada, esta entidade herda o erro — e o eixo que a apanharia é o parecer de
   mérito sobre `T-059`, não este documento.

## 9. Proveniência e reprodução

**Da fonte externa** (independe deste repositório):

    curl -sS -A "Mozilla/5.0" -o xyl.pdf https://arxiv.org/pdf/0709.4676
    sha256sum xyl.pdf      # 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495
    pdftotext -raw -enc UTF-8 xyl.pdf xyl.txt

Os blocos da §2.2 estão em `xyl.txt` nas linhas citadas. O PDF tem 184.671 bytes e o texto
extraído 26.649.

**Da cadeia interna** — os documentos que esta entidade transcreve, todos com sha256 em
`research/tarefas/T-079/bundle/prova-contexto.md`:

| documento | papel nesta entidade |
|---|---|
| `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md` | a fonte congelada; §2.1 e §2.2 |
| `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-059/outbox/resultado.md` | a decisão de procedência; §2, §3, §4 |
| `research/tarefas/T-079/bundle/arquivos/research/tarefas/T-054/outbox/resultado.md` | a metade identidade; §1.1 |
| `research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md` | linha 208, o item 7 e a ação P-012; §6 |
| `research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` | linha 62, o item 7 como escrito; §1 |

**Conferência de integridade rodada pelo executor** antes de escrever, na raiz do
repositório, comparando os 47 registros da tabela de `bundle/prova-contexto.md` contra os
arquivos de `bundle/arquivos/` (sha256 e bytes):

    node -e "<sha256 de cada linha da tabela x arquivo correspondente>"
    # 47 linhas; 46 arquivos conferem em sha256 E bytes; 0 divergentes
    # 1 linha sem arquivo: o registro de Exclusoes do PDF integral, que por licenca nao entra

**A medição da §3.2** é de `T-059`, não desta tarefa:
`gcc -O2 -o omega_vs_bigomega omega_vs_bigomega.c -lm && ./omega_vs_bigomega 100000000`,
1,284 s, MinGW-W64 gcc 15.2.0 (x86_64-ucrt-posix-seh), `-O2`, single-thread, Windows 11.

## research/tarefas/T-226/fontes-externas/ZIL-1903-11973v2-extrato.md

---
id: ZIL-1903-11973v2-extrato
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
gerado_por: agente-cientifico
ator: cientifico-T226-s1
tarefa_id: T-226
fonte_url: https://arxiv.org/pdf/1903.11973v2
fonte_referencia: "Mario Ziller, New computational results on a conjecture of Jacobsthal, arXiv:1903.11973v2 [math.NT], 29 Mar 2019 (preprint; e a ref. [29] de openai/math 021a)"
obtido_em: 2026-10-09
fonte_sha256_pdf: 4846a6ecff9faabab92a958f9b74502e83a98fd335b7ecea97a4677267b9b987
fonte_bytes_pdf: 147796
extracao: pdftotext -layout -enc UTF-8 (pdftotext 4.00, /mingw64/bin/pdftotext)
extracao_sha256_texto_integral: 5600c4b2ec19e61d4216cc687a5eb87ebf94e1ca2059c5565d2af26bfbfa9ebe
extracao_bytes_texto_integral: 31972
extracao_linhas_texto_integral: 709
tipo_enunciado: afirmacao_precedencia
modo_sustentacao:
  - referencia_primaria
---
# ZIL-1903-11973v2-extrato — extrato congelado

**Este documento e FONTE, nao conclusao.** Foi gerado na etapa 0 de `T-226` pelo script
`research/tarefas/T-226/fontes-externas/extrato226.js` (copia mecanica de blocos de linhas do
texto extraido, com o numero da linha a esquerda; sem reflow nem correcao; `<FF>` marca
quebra de pagina). Nao decide nada sobre K_crit(97): isso e da etapa 1.

## 1. Procedencia

| campo | valor |
|---|---|
| referencia | Mario Ziller, New computational results on a conjecture of Jacobsthal, arXiv:1903.11973v2 [math.NT], 29 Mar 2019 (preprint; e a ref. [29] de openai/math 021a) |
| URL baixada | `https://arxiv.org/pdf/1903.11973v2` |
| download | 2026-10-09, `curl -sSL -A "Mozilla/5.0"`, HTTP 200 |
| sha256 do PDF | `4846a6ecff9faabab92a958f9b74502e83a98fd335b7ecea97a4677267b9b987` (147796 bytes) |
| extracao | `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00) |
| sha256 do texto integral | `5600c4b2ec19e61d4216cc687a5eb87ebf94e1ca2059c5565d2af26bfbfa9ebe` (31972 bytes, 709 linhas) |
| licenca | arXiv nonexclusive-distrib/1.0 (http://arxiv.org/licenses/nonexclusive-distrib/1.0/) |

## 2. Por que so blocos

A licenca nao concede redistribuicao a terceiros; o texto integral e o PDF ficam FORA do
repositorio (declarados em `Exclusoes` do manifesto de montagem de `T-226`), com o sha256
acima para quem quiser refazer: baixar a URL, conferir o digest do PDF, extrair com o mesmo
comando, conferir o digest do texto e reencontrar os blocos pelos numeros de linha.

## 3. Profundidade de leitura

Na montagem o texto integral (709 linhas) foi lido e varrido. No bundle so entram os blocos
da secao 4 e a varredura da secao 5. Afirmacao da etapa 1 sobre o que esta fonte NAO contem
so pode apoiar-se na secao 5 (motor, denominador e controle positivo) — nunca nos blocos.

## 4. Blocos, verbatim

### Linhas 1-16 — titulo e resumo

```
  1| arXiv:1903.11973v2 [math.NT] 29 Mar 2019         New computational results
  2|                                                on a conjecture of Jacobsthal
  3| 
  4|                                                                          Mario Ziller
  5| 
  6|                                                     Jacobsthal’s conjecture has been disproved by counterexample a few
  7|                                                  years ago. We continue to verify this conjecture on a larger scale. For
  8|                                                  this purpose, we implemented an extension of the Greedy Permutation
  9|                                                  Algorithm and computed the maximum Jacobsthal function for the
 10|                                                  product of k primes up to k = 43.
 11| 
 12|                                                     We have found various new counterexamples. Their pattern seems to
 13|                                                  imply that the conjecture of Jacobsthal only applies to several small k.
 14|                                                  Our results raise further questions for discussion.
 15| 
 16|                                                     In addition to this paper, we provide exhaustive information about all
```

### Linhas 36-80 — definicoes 1.1 (j), 1.2 (h(k) = j(pk#)), 1.3 (H(k))

```
 36| 
 37|                                                                                 dP(n) = |{p ∈ P | p/n}|.
 38| 
 39|                                                                                                   1
 40| <FF>Jacobsthal’s conjecture
 41| 
 42| The Jacobsthal function j(n), n ∈ N is deﬁned to be the smallest m ∈ N, such that
 43| every sequence of m consecutive integers contains at least one element coprime to n
 44| [4, 1].
 45| 
 46| Deﬁnition 1.1. Jacobsthal function.
 47| For n ∈ N, the Jacobsthal function j(n) is deﬁned as
 48| 
 49|                  j(n) = min {m ∈ N | ∀ a ∈ Z ∃ x ∈ {1, . . . , m} : a + x ⊥ n}.
 50| 
 51|    The entire Jacobsthal function is therefore determined by its values for products
 52| of distinct primes [4]. In his subsequent elaborations [4, 5, 6, 7, 8], Jacobsthal derived
 53| explicit formulae for the calculation of function values for squarefree n containing
 54| up to seven distinct prime factors, and bounds on the function for up to ten distinct
 55| prime factors.
 56| 
 57|    There are two derived functions related to sqarefree numbers. The particular
 58| 
 59| case of primorial numbers is the ﬁrst step when investigating squarefree numbers.
 60| The Jacobsthal function applied to primorial numbers h(k) is therefore deﬁned as
 61| the smallest m ∈ N, such that every sequence of m consecutive integers contains an
 62| integer coprime to the product of the ﬁrst k primes.
 63| 
 64| Deﬁnition 1.2. Primorial Jacobsthal function.
 65| For k ∈ N, the primorial Jacobsthal function h(k) is deﬁned as
 66| 
 67|                    h(k) = j(pk#).
 68| 
 69|    The more general case considers the product of k arbitrary but different primes.
 70| 
 71| Here, we initially ask for the maximum of the Jacobsthal function applied to any
 72| natural number with k prime factors. The reduction to squarefree numbers is
 73| sufﬁcient again.
 74| 
 75| Deﬁnition 1.3. Maximum Jacobsthal function.
 76| 
 77| Let n, k ∈ N. Then H(k) is the maximum of the Jacobsthal function for products of k
 78| 
 79| different primes.
 80| 
```

### Linhas 492-592 — secao 3: resultados e Tabela 2 (k, pk, qk, h(k), H(k), Omega(k), ncov) para 20 <= k <= 43

```
492| plist=[p2, . . . , pk, . . . , qk]
493| i=1                                                  ⊲ Starting prime array index
494|                                                  ⊲ Frequency table of remainders
495| ftab=empty_table
496|                                                                            ⊲ Recursion
497| extended_greedy_permutation(arr,i,ftab)
498| 
499|                                 10
500| <FF>3 Results
501| 
502| The Extended Greedy Permutation Algorithm 1 was successfully applied to the
503| computation of Ω(k) for 20 ≤ k ≤ 43. The outcome was used to calculate the
504| corresponding H(k)-values as depicted in ﬁgure 1. Ω(44) < 320 was veriﬁed for the
505| assessment of H(43) as well. As an additional result, we received all existing balanced
506| coverings of length Ω(k) in that range and provide this data in ancillary ﬁles.
507| 
508| 3.1 Summarised results
509| 
510| In accord with Hajdu and Saradha [3], we can conﬁrm Jacobsthal’s conjecture 1.4
511| H(k) = h(k) for 20 ≤ k ≤ 23 whereas H(24) > h(24). Thus, we ascertained k = 24 to
512| be the smallest counterexample. In our further calculations we found that H(k) = h(k)
513| holds for k = 25, 26, 28, 29, 31, 32 only. In all other cases, Jacobsthal’s conjecture was
514| violated. Moreover, the difference H(k) − h(k) seems to grow on average.
515| 
516|    Table 2 summarises the ﬁndings including
517|     • the index k for k = 20, . . . , 43,
518|     • the kth prime pk,
519|     • the maximum processed prime qk according to proposition 2.8,
520|     • the primorial Jacobsthal function h(k) according to deﬁnition 1.2,
521|     • the maximum Jacobsthal function H(k) according to deﬁnition 1.3,
522|     • the function Ω(k) according to deﬁnition 2.3, and
523|     • the number ncov of balanced coverings containing at least one prime > pk.
524| Violations of Jacobsthal’s conjecture are highlighted.
525| 
526|    We emphasise that ncov counts only balanced coverings of the sequences of length
527| Ω(k) containing at least one prime πi > pk.
528| 
529|   In case of H(k) = h(k), there are always coverings with πi ≤ pk for i = 2, . . . , k
530| which were completely provided in [12]. Additional coverings counted by ncov could
531| be found for k = 21, 22, 26, 29 only, and none for k = 20, 23, 25, 28, 31, 32.
532| 
533|   In case of H(k) > h(k), other balanced coverings cannot exist. At least one prime
534| πi > pk must be included by deﬁnition.
535| 
536|                                                        11
537| <FF>k  pk  qk h(k) H(k) Ω(k) ncov
538| 
539| 20 71 73 174 174                        86  0
540| 21 73 83 190 190
541| 22 79 89 200 200                        94  48
542| 23 83 97 216 216
543| 24 89 107 234 236                       99 180
544| 25 97 113 258 258
545| 26 101 127 264 264  107                     0
546| 27 103 131 282 284
547| 28 107 139 300 300  117                     12
548| 29 109 149 312 312
549| 30 113 151 330 332  128                     0
550| 31 127 163 354 354
551| 32 131 173 378 378  131 320
552| 33 137 181 388 390
553| 34 139 193 414 420  141 216
554| 35 149 199 432 438
555| 36 151 211 450 462  149                     0
556| 37 157 229 476 482
557| 38 163 241 492 500  155 2074
558| 39 167 241 510 520
559| 40 173 257 538 544  165                     48
560| 41 179 271 550 566
561| 42 181 283 574 588  176                     0
562| 43 191 293 600 610
563|                     188                     0
564| 
565|                     194                     14
566| 
567|                     209                     4
568| 
569|                     218                     8
570| 
571|                     230                     2
572| 
573|                     240                     4
574| 
575|                     249                     2
576| 
577|                     259 116
578| 
579|                     271                     4
580| 
581|                     282                     4
582| 
583|                     293                     4
584| 
585|                     304                     2
586| 
587|        Table 2: Computational results.
588| 
589| 3.2 Ancillary data
590| 
591| In addition to this paper, we provide three ancillary ﬁles each of which presents the
592| exhaustive results of our calculations in a speciﬁc format. These ﬁles include all ncov
```

### Linhas 676-709 — referencias [2], [3], [12]

```
676|       matics of Computation 78 (2009), no. 266, 1073–1087.
677| 
678|  [3] L. Hajdu and N. Saradha, Disproof of a conjecture of Jacobsthal, Mathematics of
679|       Computation 81 (2012), no. 280, 2461–2471.
680| 
681|  [4] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
682|       I, D.K.N.V.S. Forhandlinger 33 (1960), no. 24, 117–124.
683| 
684|  [5] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
685|       II, D.K.N.V.S. Forhandlinger 33 (1960), no. 25, 125–131.
686| 
687|  [6] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
688|       III, D.K.N.V.S. Forhandlinger 33 (1960), no. 26, 132–139.
689| 
690|  [7] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
691|       IV, D.K.N.V.S. Forhandlinger 34 (1961), no. 1, 1–7.
692| 
693|  [8] Ernst Jacobsthal, Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
694|       V, D.K.N.V.S. Forhandlinger 34 (1961), no. 24, 110–115.
695| 
696|  [9] Hans-Joachim Kanold, Über Primzahlen in arithmetischen Folgen. II, Mathematische
697|       Annalen 157 (1965), no. 5, 358–362.
698| 
699| [10] Hans-Joachim Kanold, Über eine zahlentheoretische Funktion von Jacobsthal, Mathe-
700|       matische Annalen 170 (1967), no. 4, 314–326.
701| 
702| [11] Idris Mercer, Dirichlet’s theorem and Jacobsthal’s function, arXiv:1708.05415
703|       [math.NT] (2017).
704| 
705| [12] Mario Ziller and John F. Morack, Algorithmic concepts for the computation of Jacob-
706|       sthal’s function, arXiv:1611.03310 [math.NT] (2016).
707| 
708|                                                        14
709| <FF>
```

## 5. Varredura de presenca no texto integral (montagem)

Motor: `RegExp` do Node v26.7.0, teste por linha, sem flag `i`. Denominador: as
709 linhas do texto integral (sha256 acima; 1 arquivo, decodificado como UTF-8). A ultima
linha da tabela e o controle positivo: termo que sabidamente esta neste texto.

| regex | consulta | linhas com hit | numeros das linhas |
|---|---|--:|---|
| `(^\|[^0-9.])258([^0-9]\|$)` | 258 como numero isolado | 1 | 544 |
| `(^\|[^0-9.])257([^0-9]\|$)` | 257 como numero isolado | 1 | 559 |
| `^\s*25\s+97(\s\|$)` | linha de tabela iniciada por 25 seguido de 97 | 1 | 544 |
| `[hHj]\s*\(\s*(25\|P\s*25\|P25\|p25#\|p_?25)\s*\)` | h(25) / H(25) / j(P25) / j(p25#) | 0 | - |
| `(^\|[^0-9.])234([^0-9]\|$)` | 234 (h(24) da Tabela 2) | 1 | 543 |

## research/tarefas/T-226/fontes-externas/ZIL-1903-11973v2-extrato.log.md

---
id: research.historico.tarefas-t-226-fontes-externas-zil-1903-11973v2-extrato
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/tarefas/T-226/fontes-externas/ZIL-1903-11973v2-extrato.md
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# Histórico — ZIL-1903-11973v2-extrato.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-09 | agente-cientifico | T-226 (etapa 0, cientifico-T226-s1) | criacao | T-226 precisa do corpo das fontes sobre j(P_k) para decidir K_crit(97) contra a literatura, e a etapa 1 nao tem rede; a fonte fica dentro da pasta da tarefa (precedente T-079/T-080) e nao num diretorio novo na raiz, que foi o defeito OP-881 | 5898a5a9cbcb |

## research/tarefas/T-225/outbox/como-regenerar.md

---
id: T-225.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-225
ator: cientifico-T225-s1
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# Como regenerar T-225

Os comandos rodam na raiz do repositório, com Node (medido com `v26.7.0`), sem rede.

## 1. Fontes externas (etapa 0; exige rede)

Proveniência e regra de excerto: `fontes-t225/README.md`.

1. Baixar de `https://raw.githubusercontent.com/openai/math/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/<caminho>`
   os PDFs da tabela do README, o `CONTENTS.md`, o `README.md`, o `lean/formalization.yaml`, os
   `lean/docs/NNN.md` e os `lean/ComparatorChallenges/*.lean`. Use um diretório vazio e não
   execute nada do que for baixado.
2. Conferir os downloads contra `fontes-t225/openai-math/SHA256SUMS-downloads.txt` com
   `sha256sum -c`.
3. Extrair o texto com `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00).
4. Gerar os extratos:
   - excertos: `SECFIM=3 node fontes-t225/scripts/excerto.js <txt>`;
   - famílias: `node fontes-t225/scripts/familias.js`;
   - Lean: `node fontes-t225/scripts/formaliz.js`.

   Os argumentos estão no README. Conferir o resultado com `fontes-t225/SHA256SUMS-repo.txt`.

## 2. Bundle

O bundle `bundle:efdcf614-e4a6-4a33-96ba-8ae0425bf73e` foi montado assim:

```
node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-225 --project-root . --manifest research/tarefas/T-225/manifesto-montagem.md
```

O build congelou 84 fontes, com `totalBytes` 948195 (`prova-contexto.md`). O comando só se refaz
com o diretório `bundle/` vazio.

## 3. Etapa 1 (sem rede, só o bundle)

```
node research/tarefas/T-225/outbox/codigo/verifica-trechos.js > research/tarefas/T-225/outbox/tabelas/verifica-trechos.txt
node research/tarefas/T-225/outbox/codigo/tabela.js > research/tarefas/T-225/outbox/tabelas/tabela-contagem.txt
```

- **`verifica-trechos.js`** confere os 46 trechos citados, verbatim. Também roda os dois
  controles. Saída esperada: `trechos: 46; ausentes: 0`. Sai com código 2 se um controle falhar.
- **`tabela.js`** regera `tabelas/familia-x-afirmacao.csv`, com 138 células, e a contagem por
  classe. Saída esperada: `{"superada":5,"intocada":123,"complementada":7,"contradita":3}`.

A classificação de cada célula é juízo do executor. Ela está escrita em `tabela.js`; o script
não a calcula.

## 4. Varreduras de presença sobre as 28 fontes do projeto no bundle

Defina `B=research/tarefas/T-225/bundle/arquivos` e use as mesmas cinco raízes nos dois comandos:

```
--em $B/fontes-legadas --em $B/artigos --em $B/research/evidencias --em $B/research/labs --em $B/fontes-t225/git
```

**`tabelas/portao-bundle-1.json`**

```
node research/ferramentas/portao-precedencia.js buscar \
  --termo "λ(n)" --termo Liouville --termo Chowla --termo Möbius --termo "μ(n)" --termo "M(x)" \
  --termo Elliott --termo Poisson-Dirichlet --termo Dickman --termo "maior fator" \
  --termo "largest prime factor" --termo p-1 --termo Ford --termo Maynard --termo "C log p" \
  --termo "positive proportion" --termo "proporção positiva" --termo Vinogradov \
  --termo não-resíduo --termo nonresidue \
  <cinco raízes> \
  --controle "Ford::$B/fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md" \
  --controle "Möbius::$B/fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md" \
  --controle "Vinogradov::$B/fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md" \
  --max-hits 400
```

**`tabelas/portao-bundle-2.json`**

```
node research/ferramentas/portao-precedencia.js buscar \
  --termo Poisson-Dirichlet --termo Dickman --termo "maior fator primo" \
  --termo "largest prime factor" --termo Erdős-Pomerance --termo Konyagin --termo totiente \
  --termo "PD(1)" --termo smooth --termo suave --termo Chowla --termo Liouville \
  --termo zero-free --termo "livre de zeros" --termo 7/8 --termo Siegel \
  <cinco raízes> \
  --controle "Poisson::$B/fontes-legadas/brain/REGISTRY.md" \
  --controle "entropia::$B/fontes-t225/git/brain-README.md" \
  --controle "Mertens::$B/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md" \
  --controle "Jacobsthal::$B/fontes-legadas/brain/REGISTRY.md" \
  --max-hits 400
```

As consultas da montagem (405 arquivos) estão em `fontes-t225/portao/COMANDOS.md`.

## research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md

---
id: RC-T-225
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-225
ator: critico-T225-s1
severidade: maior
estado: resolvida
origem: T-225
criado_em: 2026-10-09T10:55:54-03:00
atualizado_em: 2026-10-09T11:07:00-03:00
---

# RC-T-225 — T-225 passou se sustenta so pela celula O6-a superada na faixa sigma maior que 7/8; as 3 contradicoes do Obj 1 nao contam (frentes C e G fora dos objetivos)

## Contrato e execução

**Prometido** (`tarefa.md`, critério de morte): ler o corpo das seis famílias e classificar
afirmações canônicas do projeto sob os objetivos 1, 5 e 6. A tarefa falha se nenhuma ficar
superada, contradita ou perde-precedencia, ou se mais de duas famílias ficarem sem corpo lido.
As classes e a regra de empate estão pré-registradas em `bundle/instrucoes.md` §4.

**Entregue** (`RES-T-225`): 5 células superadas (Obj 6) e 3 contraditas (Obj 1\*), com 0 de 6
famílias sem corpo lido. Estado `passou`, rigor R1. O próprio §6 avisa que a conclusão depende
de duas leituras: superada só na faixa σ > 7/8, e a atribuição contestável ao Obj 1.

**Lacuna.** A contagem que sustenta `passou` é menor que a declarada. Das 8 células, as 3 do
Obj 1\* não contam (A1). Das 5 do Obj 6, só **O6-a** é afirmação canônica no sentido de
`tarefa.md` (A2). O `passou` sobrevive, mas apoiado numa única célula, e essa célula é
superada **na faixa**, não na afirmação inteira.

## Achados

### A1 — `maior` — a atribuição de O1-b…O1-h ao Obj 1 não se sustenta pelo texto do projeto

O `brain-README.md` congelado (`bundle/arquivos/fontes-t225/git/brain-README.md`) diz, na l.142,
que as frentes são *"áreas de vanguarda não consolidadas em objetivos fixos"*. A Frente C (NP,
SAT→UNSAT, l.148) e a Frente G (gaps, l.153) não citam nenhum objetivo. A Frente H (l.154) é a
única que se declara *"Extensão prática do Objetivo 6"*. O Objetivo 1 (l.50-54) trata só de
desempenho de crivo. No `REGISTRY.md` congelado, F-03 (l.26) e F-06 (l.54) são entradas
separadas de O-01 (l.74). Os números de linha vêm de `grep -n -E` sobre esses dois arquivos.

A única base da atribuição é `OP-876`, que não é texto do projeto e cujo próprio título mapeia
por lab. Pela regra de `instrucoes.md` §3, uma afirmação que não se deixa atribuir a nenhum dos
três objetivos é registrada e **não conta** para o critério.

**Efeito.** As 3 contraditas (O1-b, O1-e, O1-f) e as 4 complementadas O1-\* saem da contagem do
critério. Elas continuam válidas como achado de literatura sobre as frentes C e G. O executor já
tinha declarado a atribuição contestável e mostrado que o critério não depende dela (§4). Por
isso este achado não derruba `passou`. Ele derruba a frase "8 células nessas classes" (§6, ramo 1).

**Menor conserto.** Reclassificar a coluna `objetivo` dessas linhas como "frente C/G, sem
objetivo (registrada, não conta)", e reescrever o ramo 1 com a contagem que sobra.

### A2 — `maior` — o critério se apoia numa única célula, superada só na faixa σ > 7/8

**A classe superada em O6-a se sustenta, mas pelo empate, não pela leitura direta.** O texto do
objetivo (`brain-README.md:83`) trata como *condicional* a exclusão de zeros com σ > 1/2. Já
`003a:102` (excerto, Teorema 1.1, conferido verbatim) declara incondicional a exclusão em
σ > 7/8. Pela definição de superada (instruções §4: o manuscrito *"declara provar algo que a
afirmação do projeto trata como aberto, conjectural"*), "algo" alcança a sub-faixa. Pela de
complementada (*"não muda o status da afirmação"*), o status da implicação condicional sobre
σ > 1/2 fica igual, e o próprio executor escreve *"A implicação condicional continua de pé"*. O
trecho sustenta as duas leituras, e a regra de empate pré-registrada manda ficar com a mais
conservadora para o projeto, que é **superada**. Então a classe não cai. Mas ela só vale com o
escopo "na faixa σ > 7/8" colado a ela, como já está no CSV.

**Só O6-a é afirmação canônica.** `tarefa.md` define o objeto como *"afirmacao canonica do
projeto (claim C-NNN, retratacao ou texto de objetivo)"*. O6-b (preprint), O6-c e O6-f
(artigos) e O6-i (item de "Próximos Passos" de um RESUMO) não são nenhum dos três. A lista das
instruções §3 os incluiu antes da leitura, então não houve redefinição depois de ver o
resultado. Mesmo assim, a contagem "5 superadas canônicas" é maior do que a definição da
tarefa permite.

**A conclusão está mais forte que a evidência.** O enunciado da hipótese diz que a afirmação
*"deixa de estar de pé"*. O que a evidência sustenta é mais fraco: se 003a estiver correto, a
parte σ > 7/8 da conclusão do Obj 6 deixa de depender do framework CRT. Nenhuma afirmação do
Obj 6 fica falsa, e a própria entrega diz isso (§8). `passou` é estado de execução sob o
critério formal, e não confirma a hipótese no sentido forte.

**Menor conserto.** No topo de `resultado.md` e no §6, trocar "ao menos uma afirmação deixa de
estar de pé" por "uma afirmação canônica (texto do Obj 6) fica superada na sub-faixa σ > 7/8;
nenhuma fica falsa". Marcar O6-b, O6-c, O6-f e O6-i como "fora da definição de canônica de
`tarefa.md`, listadas pelas instruções".

### A3 — `menor` — a "leitura estrita dupla" do §6 está mal descrita

O §6 afirma que, com as duas leituras estritas juntas, o critério dispararia. Isso não decorre
assim. A célula O6-i é superada pela **segunda** cláusula da definição: o manuscrito *"declara
cota estritamente melhor que a que a afirmação apresenta como estado da arte"*. O item 7 de
`teoria_rh/RESUMO.md:62` tem Vinogradov–Korobov como a barra a vencer, e `003a:93` mostra que
as regiões clássicas *"approach the line ℜs = 1"*. Essa cláusula não depende de o manuscrito
cobrir a afirmação inteira, então a leitura estrita da faixa não rebaixa O6-i.

O que faria o critério disparar é um **terceiro** recorte: estrito na faixa, sem o Obj 1\* **e**
restrito à definição de canônica de `tarefa.md`, que tira O6-i da contagem. Esse terceiro
recorte não está pré-registrado e contraria a regra de empate (ver A2).

**Menor conserto.** Reescrever a ressalva do §6 com os três recortes, dizendo qual deles
dispara e por que nenhum está pré-registrado.

### A4 — `menor` — "contradita" (O1-e, O1-f) omite a leitura em que 021a confirma

Há uma leitura rival de *"escala quadrática … validado analiticamente"*: "K_crit tem cota
superior de ordem π(B)²". Nessa leitura, 021a **confirma** a afirmação. O manuscrito se
apresenta como *"an affirmative answer"* à pergunta de Jacobsthal h(k) ≪ k² (`021a.excerto:61`;
integral l.116-119).

A leitura assintótica do executor ("K_crit ~ 0,43·k²") é a mais literal por causa do "≈" com
constante. Nessa leitura a contradição procede: K_crit = j(P_k) − 1 ≤ h(k) − 1, e o cociente
k²/(log log 3k)² sobre k² vai a zero. O escopo "só como lei assintótica" já está declarado. A
classe fica, mas a nota precisa dizer que, sob a leitura de cota superior, 021a sustenta a
"escala quadrática".

Há também um ponto que a entrega toca de leve: segundo 021a (excerto l.79; integral l.137),
Iwaniec deu ordem k² log² k para os k primeiros primos. Então a "validação analítica" do projeto
nunca foi sustentada pela fonte que ele próprio cita, nem antes de 021a. Pelo achado A1, isso
fica fora do critério. A proposta 2 cobre o rebaixamento.

**Menor conserto.** Uma frase na nota de O1-e e O1-f.

### A5 — `menor` — o critério de morte da proposta 1 tem um ramo errado

A proposta diz que *"se j(P_25) − 1 != 257, o K_crit(97) >= 257 do CP-SAT fica em conflito"*. Só
há conflito se j(P_25) − 1 < 257. Se o valor publicado for maior, o CP-SAT, que deu TIMEOUT em
258, apenas não chegou lá. O critério é de quem propôs, e não o reescrevo. A proposta foi
aceita mesmo assim (ver Oportunidades), e o defeito fica registrado aqui para quem a executar.

## Explicação rival

A explicação mais barata para `passou` é esta: o critério pré-registrado é largo, a ponto de
"superada" alcançar uma sub-faixa de uma afirmação condicional. Com essa largura, qualquer
avanço parcial publicado sobre a região livre de zeros "superaria" o texto do Obj 6. Isso vale
até para Vinogradov–Korobov, que já existia e já excluía zeros numa região vizinha de σ = 1 sem
o framework do projeto.

Essa rival **não está excluída**. Ela é o motivo de A2 ser `maior` e não `menor`. Ela não chega
a `bloqueante` por três razões: a regra de empate foi escrita antes da leitura; a diferença
entre região que encosta em σ = 1 e semiplano fixo é real (`003a:93` contra `003a:102`); e a
entrega declara o escopo em cada célula. O resultado de mérito que fica é "texto do Obj 6
superado na sub-faixa", e não "afirmação do Obj 6 derrubada".

**O critério de morte NÃO disparou** no juízo deste revisor. A célula O6-a (texto de objetivo,
canônica por `tarefa.md`) é superada pela regra de empate pré-registrada. O ramo 2 também não
dispara: 0 de 6 famílias ficaram sem corpo lido, na definição de "corpo lido" fixada nas
instruções §5.

## O que não caiu

- **Trechos verbatim.**
  - `node research/tarefas/T-225/outbox/codigo/verifica-trechos.js` deu `trechos: 46; ausentes: 0`.
    Controle negativo n=0 e controle positivo `Jacobsthal` n=13 em 021a.
  - Conferi também com um script próprio (node v26.7.0, `String.prototype.includes` por linha,
    no scratchpad). Os 9 trechos amostrados estavam todos presentes: 003a:102, 003a:93,
    021a:87, 007a:77, `README-openai-math.md:9`, `teoria_rh/RESUMO.md:62`,
    `conexao_cramer_crt.md:38`, `Bacias…:613`, e o enunciado de `lean-docs/021.md:9`, este lido
    na tela. Um trecho fabricado deu 0.
- **As exclusões e os excertos não mudam nenhuma célula intocada** (pergunta 10). Comparei os
  8 textos integrais de `fontes-t225/openai-math/integral/` (003a, 003b, 007a, 011a, 011b, 011c,
  012a, 021a) com as faixas omitidas que cada excerto declara.
  - Varredura: 31 expressões regulares, com motor node v26.7.0 e `RegExp.test` por linha.
    Entre elas: Möbius, `M(x)`, Nicolas, Robin, Bombieri, Elliott, Halberstam, Poisson, GUE,
    Montgomery, `ψ(x)`, primorial, Ziller, 257/258, totient, GRH e Lindelöf.
  - Controles positivos: `jacobsthal` com 13 linhas em 021a (bate com o do executor) e
    `mertens` com 14 em 012a.
  - Resultados:
    - `M(x)`: 0 linhas nos 8 textos.
    - `257`/`258`: 0 linhas.
    - `ψ(x)` em 003a: 6 linhas, todas em faixa omitida. Inspecionadas uma a uma, são caracteres
      aditivos (l.814-817 e l.8341-8363), não a função de Chebyshev.
    - Möbius em 003a: 19 linhas omitidas, vistas por `grep -n`, todas internas à prova.
    - Os blocos de 021a sobre o caso primorial e Ziller (integral l.130-185) estão inteiros
      dentro do excerto, com 0 linhas omitidas.
  - `003b` (11/12) é estritamente mais fraco que 7/8 e não muda nada. `011a` (fibras do
    totiente) não tem linha sobre entropia ou termodinâmica além da citação de Tao (l.124).
  - **Limite:** é varredura por termo, não leitura integral. Um enunciado sem nenhum desses
    termos escaparia.
- **Leitura dos Obj 5/6 e famílias 007, 011, 012.** Nada que encontrei move qualquer uma para
  fora de intocada. A ausência de PD(1), Dickman, Liouville e Chowla no projeto está declarada
  com o limite correto (§5): os controles provam leitura, e não a grafia dos ausentes.
- **Pergunta 9.** Toda ausência sobre manuscrito está declarada sobre o excerto (§2 e §5), e
  "revisão externa: nenhuma" está limitada ao release.
- **O6-i superada** (cláusula 2), **O1-c, O1-d, O1-g e O1-h complementadas**, o estado de
  verificação por família (§2) e as duas divergências de Lean (§7) ficam de pé. O §7 já declara
  que as divergências não são decidíveis no bundle.

## Oportunidades

Confirmação das propostas do executor (`propor.js confirmar`):

| # | proposta | decisão | motivo |
|--:|---|---|---|
| 1 | tarefa: conferir K_crit(97) contra j(P_k) publicado | aceita | tem critério de morte, é pesquisa e nasce de O1-d. Ramo defeituoso registrado em A5 |
| 2 | registro: rebaixar "0,43·π(B)², validado analiticamente" | aceita | nasce de O1-e e O1-f. Quem registrar deve incluir a leitura de cota superior (A4) |
| 3 | registro: anotar a faixa σ > 7/8 e a troca do termo VK nos textos do Obj 6 | aceita | nasce de O6-a e O6-i |
| 4 | pesquisa: Corolário 1.2 de 003 contra o menor não-resíduo | aceita | nasce da leitura de 003a. F-03/C-081 usa n(p) como cota inferior de ω, e uma cota superior polilog de n(p) é material relevante, fora dos Obj 1/5/6 |
| 5 | defeito: `portao-precedencia.js` descarta o comparador | aceita | defeito concreto e reproduzível na montagem. Registrar não é criar plataforma (DEC-012) |

## research/tarefas/T-230/outbox/resultado.md

---
id: RES-T-230
tipo_documento: evidencia.resultado_experimental
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-230
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# T-230 — `portao-precedencia.js` preserva comparadores na consulta efetiva (candidato, OP-880)

Executor: `cientifico-T230-s1`. Bundle `bundle:1865c241-8a0b-4d8d-8318-168985aa5aa3`. Toda a
ideia e o codigo pertencem a Guilherme Farias Lima; este documento organiza, implementa e mede.

## 0. Pre-registro, escrito com a tarefa em `executando`, ANTES de qualquer medicao

### Regra do candidato, fixada antes de medir

Desenho escolhido: **preservar** (nao avisar). Comparador vira token proprio na consulta
efetiva e na linha, porque as duas passam pela mesma `normalizar`; com a fronteira de token de
`T-214` (l.69/l.74 do congelado) isso basta para `sigma > 1/2` nao casar `sigma = 1/2`.

1. Tokens canonicos: `>`, `<`, `=`, `≥`, `≤`, `≠`.
2. Grafias equivalentes, canonizadas ANTES do NFKD (l.25), porque `≠` (U+2260) decompoe em `=`
   + U+0338 e a remocao de marcas o transformaria em `=`:
   - `≥`, `⩾`, `>=`, `\geq`, `\ge`, `\geqslant`, `&ge;` -> `≥`;
   - `≤`, `⩽`, `<=`, `\leq`, `\le`, `\leqslant`, `&le;` -> `≤`;
   - `≠`, `!=`, `=/=`, `\neq`, `\ne`, `&ne;` -> `≠`;
   - `\gt`, `&gt;` -> `>`; `\lt`, `&lt;` -> `<`; `==` -> `=`.
   Comando LaTeX so casa como comando inteiro (`\le` nao pega `\left`).
3. Setas nao sao comparadores e continuam descartadas: `<=>`, `<->`, `==>`, `=>`, `-->`, `->`,
   `|->`, `<==`, `<--`, `\Rightarrow`, `\to` etc. ja saem como palavra pela l.24 (fora do
   escopo). `<-` NAO e tratado como seta (ambiguo com `x<-1`).
4. Ultima etapa: o filtro de l.28 passa a manter `<>=≤≥≠` e separa cada comparador por espaco.
5. Nada mais muda: `GREGAS` (OP-826, aberta) intacto; LaTeX colado (l.24) intacto; fronteira de
   token intacta; interface e CLI identicos.

### Hipotese, predicao, criterios

- **Hipotese:** se `normalizar` mantiver os comparadores como tokens canonicos, entao
  `buscar("sigma > 1/2")` publica efetiva com `>` e deixa de casar linha que so tem
  `sigma = 1/2`, porque a fronteira de token exige a sequencia `sigma > 1 2` na linha.
- **Predicao:** (P1) efetiva de `σ > 1/2` e de `\sigma > 1/2` = `sigma > 1 2`; (P2) linha
  plantada `$\sigma = 1/2$` da 0 hits e `$\sigma>1/2$` da 1; (P3) os 3 testes existentes da
  ferramenta em `operacao.test.js` passam, e o conjunto de falhas do arquivo inteiro e igual
  com congelado e com candidato; (P4) teste novo reprova contra o congelado e passa contra o
  candidato; (P5) na consulta 2 de T-225 refeita, so os termos com comparador mudam, e todo
  hit que sobra para `σ > 1/2` tem `>` (ou grafia equivalente) entre `σ` e `1/2` na linha crua;
  (P6) na varredura ampla de `fontes-legadas/` com os 46 termos de T-216, todo hit perdido tem,
  na linha crua, comparador entre os tokens do termo; nenhum hit ganho.
- **Criterio de sucesso:** P1, P2, P3, P4 verdadeiras.
- **Criterio de morte (da tarefa, sem alteracao):** falha se a efetiva de `sigma > 1/2` ainda
  descartar o comparador e a linha plantada com `sigma = 1/2` ainda casar, ou se algum teste
  existente da ferramenta passar a falhar. **Acrescido na montagem (item 7):** falha se algum
  hit de termo SEM comparador sumir sem comparador na linha crua entre os tokens do termo.
- **Rigor pretendido:** R1 (teste automatizado + medicao comparativa sobre o corpus do dia).

## 0-bis. Devolucao RC-T-230 / OP-896 (2026-10-10): pre-registro do conserto, ANTES de medir

O parecer `RC-T-230` (`critico-T230-s1`, bloqueante) mostrou que a primeira entrega
(`portao-precedencia.js` sha256 `91eb894b`) fazia termo SEM comparador perder verdadeiros
positivos: o comparador virava token tambem na linha casada contra consulta sem comparador.
Reproduzido aqui antes de editar (`medir-t230.js lista` com a versao `91eb894b` lida por
`git show e6b16236:research/tarefas/T-230/outbox/codigo/portao-precedencia.js`, sha256
conferido): `sigma 1/2` 34 -> 2, `theta 1/2` 23 -> 0, `Re(s) 1/2` 4 -> 0, `k 4` 20 -> 6,
`geq` 53 -> 0 sobre as 405 raizes da consulta 2 de T-225 (tabela da secao 6). O congelado da
34 e nao os 32 do parecer: o corpus vivo mudou entre as medicoes (`git log --since` mostra
commits de 2026-10-10 em `research/linhagens/psq/`, `artigos/` e `research/evidencias/brain/`).

**Regra do conserto (fixada antes de medir):**

1. Casamento assimetrico. A consulta e normalizada com comparadores; se a forma resultante nao
   tem token comparador, a consulta INTEIRA (efetiva publicada e linha) usa
   `normalizarSemComparador`, que e o corpo byte a byte de `normalizar` da versao congelada
   (conferido pelo extrator canonico, `comparar-declaracao-t230.js`). So consulta com
   comparador e casada contra a linha com comparadores.
2. Cada consulta publica o campo novo `casamento: "com_comparador" | "sem_comparador"`.
3. Achado 2 sai pela mesma regra: `geq` digitado e consulta sem comparador, entao casa a
   palavra `geq` que a normalizacao antiga produz para `\geq`.
4. Achado 3: a instrucao de aplicacao confere sha256 do candidato, do teste e de `test/run.js`
   imediatamente antes de cada escrita.

**Predicao e criterio (acrescidos):** (Q1) para todo termo sem comparador, hits do candidato
== hits do congelado, nao so contidos, porque o caminho e o mesmo codigo — medido sobre os 46
termos de T-216 em `fontes-legadas/` e sobre 20 termos com comparador implicito
(`tabelas/termos-comparador-implicito.txt`) nas raizes da consulta 2 e em `fontes-legadas/`;
(Q2) `σ > 1/2` continua sem casar `σ = 1/2`; (Q3) `operacao.test.js` 197/197; (Q4) teste
novo passa no candidato e reprova no congelado. **Morte (OP-896, sem alteracao):** falha se
`buscar("sigma 1/2")` sobre as raizes da consulta 2 der menos hits que o congelado, se
`σ > 1/2` voltar a casar `σ = 1/2`, ou se algum teste de `operacao.test.js` falhar.

## 1. Candidato e instrucao de aplicacao (para o `revisor-integrador`, depois do parecer)

Versao vigente: a da devolucao (2026-10-10). Arquivos na outbox (sha256 com LF,
`tr -d '\r' < f | sha256sum`; nenhum `.js` tem CR, `grep -c $'\r'` = 0):

| arquivo | sha256 (LF) | papel |
|---|---|---|
| `codigo/portao-precedencia.js` | `8d698fbdbe3b0f4e47207b3fc3df99f09a0483f8fc767395684e57713b69d0dd` | ferramenta corrigida, arquivo inteiro |
| `codigo/portao-precedencia-comparadores.test.js` | `6e5afca96e5fc77c7d61fff624bc63b9d4f392c6dfef42b36b397b8e41d59df4` | teste novo, 5 testes |
| `tabelas/instalacao-diff.txt` | `9d749f1c5f685958169f322f2d39f62a14930fa20c75e680864658cab618c6f1` | `diff -u` congelado -> candidato (118 linhas, `wc -l`) |

Aplicacao exata. Cada `sha256sum` abaixo e conferido IMEDIATAMENTE antes da escrita que ele
protege; qualquer divergencia = parar, nao aplicar:

1. `sha256sum research/ferramentas/portao-precedencia.js` ==
   `ad1fba36b2cd49288b45b2764438c67e48adcff4e86a213c110bb3fd4e176dc9` (vivo = congelado).
2. `sha256sum research/tarefas/T-230/outbox/codigo/portao-precedencia.js` ==
   `8d698fbdbe3b0f4e47207b3fc3df99f09a0483f8fc767395684e57713b69d0dd`; entao
   `cp research/tarefas/T-230/outbox/codigo/portao-precedencia.js research/ferramentas/portao-precedencia.js`.
3. `sha256sum research/tarefas/T-230/outbox/codigo/portao-precedencia-comparadores.test.js` ==
   `6e5afca96e5fc77c7d61fff624bc63b9d4f392c6dfef42b36b397b8e41d59df4`; entao
   `cp research/tarefas/T-230/outbox/codigo/portao-precedencia-comparadores.test.js research/testes/portao-precedencia-comparadores.test.js`
   (o `require("../ferramentas/portao-precedencia.js")` resolve no destino; os testes ficam em
   `registrar()`, chamado sob `require.main === module`, que e o caso de `node --test`).
4. `sha256sum test/run.js` ==
   `255aa2396cd1c7063a2e1b74fe51d4a19bccc5f592a10a0fd8d6cc0d675921f7`; entao, na lista
   `ARQUIVOS`, inserir depois da linha 26 (`"research/testes/busca-literal.test.js",`) a linha
   `  "research/testes/portao-precedencia-comparadores.test.js",`.
5. Conferir: `node --test research/testes/portao-precedencia-comparadores.test.js` (5/5; medido
   numa arvore temporaria com o mesmo layout) e `node research/testes/operacao.test.js`
   (197/197 medido pelo gancho), depois `npm test`.
6. Historico: se o portao exigir entrada de historico para os arquivos instalados (nao conferido,
   fora do bundle), motivo: "OP-880 + OP-896 / T-230: comparador preservado na consulta com
   comparador; consulta sem comparador casa como antes (casamento assimetrico)".

Mudanca, lida do diff: (a) bloco antes de l.21 canoniza comparadores LaTeX (`\geq`, `\le`,
`\neq`, `\ngeq`...; comando inteiro, `(?![A-Za-z])`), entidades HTML e protege os negados
unicode atraves do NFKD; depois do NFKD descarta setas, canoniza `>=`, `<=`, `!=`, `==`,
`⩾`, `⩽` e separa cada comparador; o filtro final mantem `<>=≤≥≠≮≯≰≱`. (b) OP-896:
`normalizarSemComparador` (corpo da `normalizar` congelada), `temComparador`, `consultaDe`
e `casaLinha`; `buscar` e os controles escolhem a normalizacao da linha pela consulta.
Exporta tambem `consultaDe`, `normalizarSemComparador`, `temComparador`. CLI, `GREGAS`,
l.24 e fronteira de token inalterados.

## 2. Resultados contra o pre-registro (primeira entrega, 2026-10-09; P5/P6 superados pela secao 6)

Ambiente: Node `v26.7.0` (`node --version`), raiz do repositorio, 2026-10-09 ~23:00-23:20Z.

**P1 — verdadeira.** Efetiva publicada pelo candidato: `σ > 1/2` -> `sigma > 1 2`,
`\sigma > 1/2` -> `sigma > 1 2`; congelado: `sigma 1 2` para as duas
(`tabelas/regressao-consulta2.json`, campo `consultas`, gerado por
`node codigo/medir-t230.js consulta2 ...`). O congelado reproduz a evidencia: 116 hits no total
e 32 por termo de sigma, iguais a `t225-portao2.json` (116, `node -e` sobre o JSON congelado).

**P2 — verdadeira.** Teste novo, caso plantado: `$\sigma = 1/2$` e `RH: σ = 1/2` dao 0 hits e
o controle positivo nesse arquivo lanca `controle positivo nao reapareceu`; as 3 linhas com `>`
casam (`tabelas/teste-novo-contra-candidato.txt`).

**P3 — verdadeira.** `research/testes/operacao.test.js` inteiro, rodado por
`node --test-reporter=tap codigo/gancho-portao.js <versao> research/testes/operacao.test.js`:
congelado 197 tests / 197 pass / 0 fail, exit 0, 59 s; candidato 197 / 197 / 0, exit 0, 59 s
(`tabelas/operacao-test-congelado.txt`, `tabelas/operacao-test-candidato.txt`; o gancho imprime
o sha256 da versao carregada na primeira linha de cada log; corrida refeita depois que
`tarefas.js` recusou a primeira entrega por `CODIGO_SEM_INTERFACE` no gancho, que era preload
sem guarda `require.main`, e o teste novo passou a registrar os testes em `registrar()` sob a mesma guarda, exportado, pela mesma recusa; a primeira corrida, com o gancho antigo, deu os mesmos 197/197 nas
duas versoes). Os tres testes da ferramenta
(`OP-253`, `OP-804/T-214`, `OP-824/T-216`) dao `ok` nas duas; `diff` dos nomes e veredictos
das duas listas TAP: vazio. Tempos sao parede de uma sessao, maquina compartilhada com
`T-226..T-229` (informativo, nao criterio).

**P4 — verdadeira.** Teste novo contra o congelado: 4 tests, 1 pass, 3 fail, exit 1 (o que
passa e o das setas, que o congelado ja descartava); contra o candidato: 4/4, exit 0
(`tabelas/teste-novo-contra-congelado.txt`, `tabelas/teste-novo-contra-candidato.txt`).
Simulacao da instalacao (scratchpad, fora do repositorio): candidato em
`research/ferramentas/` e teste em `research/testes/` de uma arvore temporaria,
`node --test research/testes/portao-precedencia-comparadores.test.js` -> tests 4, pass 4,
fail 0, exit 0 (o `require` relativo e a guarda `require.main` funcionam no destino).

**P5 — verdadeira, com uma perda fora dos termos de comparador que o desenho explica.**
Consulta 2 de T-225 refeita sobre o corpus vivo (405 arquivos nas duas versoes): 116 -> 96
hits, 0 ganhos, 20 perdidos (`tabelas/regressao-consulta2.txt`). Por termo: `σ > 1/2` 32 -> 23,
`\sigma > 1/2` 32 -> 23, `7/8` 16 -> 14, demais iguais. Oraculo cru independente de
`normalizar` (`node codigo/conferir-cru-t230.js`, regex sobre a linha crua: `σ`/`\sigma`,
comparador, `1/2` ou `\frac{1}{2}`): dos 46 hits que sobram para os dois termos de sigma, 46
tem `>` cru; dos 18 perdidos, 0 tem `>` cru e os 18 tem so `=`
(`tabelas/conferencia-cru-consulta2.json`). Entre os perdidos estao `rh_termometro_espectral.md:36`
(o caso da OP-880), `:92`, `:118`, e os espelhos em `research/linhagens/psq/`. As 2 perdas de
`7/8` sao `C_7 = 8.21` em dois `LOG_PESQUISA` — classe mecanica "atravessa comparador".

**P6 — verdadeira.** Varredura ampla de `fontes-legadas/` (632 arquivos .md/.txt/.tex UTF-8,
0 nao UTF-8), 46 termos de T-216: 14885 -> 14838 hits, 0 ganhos, 47 perdidos, todos na classe
mecanica "atravessa comparador", 0 "NAO EXPLICADA" (`tabelas/regressao-varredura.json`,
`.txt`). Termos afetados: `1/2` 946 -> 906, `MAX_P` 11 -> 8, `a_p` 314 -> 311, `S_r` 17 -> 16.
Nenhum termo da lista tem comparador, entao a efetiva de todos e identica nas duas versoes.

**Criterio de morte:** nao disparou em nenhum dos tres ramos (efetiva preserva o comparador e a
linha `sigma = 1/2` nao casa; nenhum teste existente falha; nenhuma perda nao explicada).

## 3. Anomalias e limites

- **A1 (achado, nao pedido).** As perdas "atravessa comparador" sao, pela leitura das 49
  linhas listadas (47 da varredura + 2 de `7/8`), falsos positivos do congelado que o candidato
  remove: `P₁ = 2` casava `1/2`, `K_max = p_{next}` casava `MAX_P`, `a* = p - 1` casava `a_p`,
  `C_7 = 8.21` casava `7/8`, `S =R3` casava `S_r`. [juizo: classificacao por leitura de cada
  trecho em `tabelas/regressao-varredura.txt`; a classe mecanica so prova que o comparador
  separa os tokens, nao que o hit era espurio.] E a mesma anatomia de OP-804 (casamento que
  atravessa fronteira de sentido), agora pelo lado do comparador.
- **A2.** A mudanca altera a consulta efetiva publicada para qualquer termo com comparador, e a
  recall de termo sem comparador cuja sequencia de tokens so existia atravessando um comparador
  (49 hits nos dois corpora medidos). Provas de precedencia gravadas com o congelado nao se
  recontam sozinhas — mesma ressalva de T-214/T-216.
- **A3.** `<` de comentario HTML (`<!--`) e de tag (`<br>`) vira token `<` na linha. Nao muda
  casamento de termo sem comparador (o token e separado por espaco); medido indiretamente: 0
  ganhos e 0 perdas "NAO EXPLICADA" na varredura.
- **A4.** `<-` nao e tratado como seta (ambiguo com `x<-1`); `\not=`/`\not<` nao sao cobertos
  (`\not` vira palavra `not`, e `=` segue token). `≈`, `~`, `∼`, `≡`, `∈`, `⊂` continuam
  descartados: fora do escopo da OP-880, que nomeia `>`, `<`, `>=`, `<=`, `=`.
- **A5.** OP-826 (grego colado ao vizinho) continua aberta e intocada: `GREGAS` igual ao vivo.
- **A6.** O teste de `operacao.test.js` rodou na arvore viva via gancho de resolucao (nao numa
  copia): so o `require` da ferramenta foi redirecionado; o vivo
  (`ad1fba36...`) e `operacao.test.js` (`e1fb7624...`) continuam com o mesmo sha256 depois das
  corridas (`sha256sum`, 2026-10-09). `npm test` inteiro NAO foi rodado: `operacao.test.js` e o
  unico arquivo de `research/testes`, `test` e `package.json` que importa a ferramenta (grep da
  montagem, item 5); o teste novo entra em `npm test` so depois da linha em `test/run.js`.

## 4. Classificacao

Estado de execucao: **passou** (P1-P4 satisfeitas na primeira entrega; na devolucao, Q1-Q4 satisfeitas e o criterio de morte de OP-896 nao disparou, secao 6). Rigor R1:
teste automatizado mais medicao comparativa no corpus do dia. `passou` nao instala nada e nao
promove nada: o candidato so vale apos parecer do `revisor-critico` e aplicacao pelo
`revisor-integrador`.

**A estrutura abstrata se aplica a outra frente?** Sim. Estrutura: normalizador que apaga
simbolos semanticamente decisivos e depois casa por igualdade de tokens produz falso positivo
"por atravessamento" (OP-804, OP-824, OP-826, OP-880 sao o mesmo genero). Frente candidata:
`busca-literal.js` e `buscar-corpus.js` se tiverem normalizacao propria (nao lido — fora do
bundle). Custo: um teste de propriedade "termo com simbolo X nao casa linha com simbolo Y" por
ferramenta. Risco de falsa analogia: busca-literal e literal por desenho e pode nao normalizar.
Hipotese, nao prova.

## 6. Resultados da devolucao (2026-10-10), contra 0-bis

Ambiente: Node `v26.7.0`, raiz do repositorio, 2026-10-10 ~14:00-14:20Z. Bundle reaproveitado
(`bundle:1865c241-...`, contrato inalterado).

**Q1 — verdadeira.** Recall congelado x candidato x primeira entrega (`91eb894b`), termos sem
comparador, contagem de hits (`medir-t230.js lista` nas 405 raizes da consulta 2 e
`medir-t230.js varredura` nos 632 arquivos de `fontes-legadas/`; colunas de
`tabelas/recall-implicito-consulta2.json`, `tabelas/recall-implicito-fontes-legadas.json`,
`tabelas/recall-implicito-consulta2-candidato-v1.json`):

| termo | consulta 2: congelado | 1a entrega | candidato | fontes-legadas: congelado | candidato |
|---|---|---|---|---|---|
| `sigma 1/2` | 34 | 2 | 34 | 18 | 18 |
| `theta 1/2` | 23 | 0 | 23 | 21 | 21 |
| `Theta 1/2` | 23 | 0 | 23 | 21 | 21 |
| `Re(s) 1/2` | 4 | 0 | 4 | 6 | 6 |
| `Re(rho) 1/2` | 14 | 0 | 14 | 5 | 5 |
| `k 4` | 20 | 6 | 20 | 656 | 656 |
| `omega 1` | 5 | 2 | 5 | 110 | 110 |
| `p 3` | 59 | 55 | 59 | 437 | 437 |
| `\|S\| 2` | 221 | 124 | 221 | 441 | 441 |
| `sigma 1` | 59 | 26 | 59 | 71 | 71 |
| `x 1` | 142 | 135 | 142 | 534 | 534 |
| `n 2` | 64 | 58 | 64 | 276 | 276 |
| `Lambda 0` | 17 | 0 | 17 | 29 | 29 |
| `CV 0.90` | 2 | 0 | 2 | 1 | 1 |
| `N 1` | 59 | 41 | 59 | 345 | 345 |
| `alpha 1/2` | 0 | 0 | 0 | 0 | 0 |
| `geq` | 53 | 0 | 53 | 76 | 76 |
| `leq` | 203 | 0 | 203 | 216 | 216 |
| `sigma geq 1/2` | 0 | 0 | 0 | 0 | 0 |
| `sigma leq 1/2` | 2 | 0 | 2 | 1 | 1 |

Totais: consulta 2, 1004 -> 1004 (1a entrega 449), 0 perdidos, 0 ganhos; `fontes-legadas/`,
3264 -> 3264, 0 perdidos, 0 ganhos. Os 20 termos dao `casamento: "sem_comparador"`
(`consultaDe`). 46 termos de T-216 em `fontes-legadas/`: 14885 -> 14885, 0 perdidos, 0
ganhos (`tabelas/regressao-varredura.json`): os 47 falsos positivos antigos voltam, como o
parecer previu — erro do lado seguro, igual ao vivo.

**Q2 — verdadeira.** Consulta 2 de T-225 refeita hoje: 158 -> 138, 0 ganhos; mudam so
`σ > 1/2` 34 -> 24 e `\sigma > 1/2` 34 -> 24; `7/8` 38 -> 38 (as 2 perdas da 1a entrega
sumiram, termo sem comparador) (`tabelas/regressao-consulta2.json`). Oraculo cru
(`conferir-cru-t230.js`): 48/48 hits que sobram tem `>` cru, 20/20 perdidos so `=`
(`tabelas/conferencia-cru-consulta2.json`). O total do congelado mudou de 116 (ontem) para
158 por deriva do corpus vivo, nao da ferramenta (mesma versao congelada `ad1fba36`).

**Q3 — verdadeira.** `operacao.test.js` pelo gancho: congelado 197/197, exit 0, 100 s;
candidato 197/197, exit 0, 97 s; diff de veredictos vazio (`tabelas/operacao-test-*.txt`;
tempos informativos, maquina compartilhada).

**Q4 — verdadeira.** Teste novo (5 testes): congelado 1 pass / 4 fail, exit 1; candidato 5/5,
exit 0 (`tabelas/teste-novo-contra-*.txt`); layout instalado simulado no scratchpad:
`node --test` 5/5, exit 0. Declaracao: no teste OP-896 eu tinha escrito `sigma 1/2` = 3 na
linha plantada; o candidato deu 2, porque a linha `$\sigma \geq 1/2$` normaliza sem
comparador para `sigma geq 1 2` (comportamento congelado, que e o requisito). Corrigi a
expectativa para 2 depois de ver o resultado, e o caso esta coberto por `sigma geq 1/2` = 1 no
mesmo teste. O requisito duro (igual ao congelado) nao dependeu dessa expectativa.

**Criterio de morte (OP-896):** nao disparou — `sigma 1/2` 34 = congelado; `σ > 1/2` nao
casa `σ = 1/2`; 197/197.

**Limite novo (A7).** Consulta mista nao existe: termo com comparador exige TODOS os
comparadores na linha (`σ > 1/2` nao acha `\sigma \geq 1/2`, e vice-versa; `>` e `≥` sao
tokens distintos). Quem quiser os dois lados busca sem comparador. `geq` digitado como palavra
casa `\geq`, mas `sigma geq 1/2` nao casa `σ ≥ 1/2` unicode (tambem nao casava no
congelado).

## 5. Digests da outbox (sha256 com LF, estado da devolucao de 2026-10-10)

| arquivo | sha256 |
|---|---|
| `codigo/comparar-declaracao-t230.js` | `0c68d5f5d2c9779c244f080663327904ea38d85ae8da26c5a3bc8e09f2af6bb0` |
| `codigo/conferir-cru-t230.js` | `85bf02650670d21073746ea02cb1b29bb3ec71b5cb7e5ba96302b7bcee472418` |
| `codigo/gancho-portao.js` | `5f66882b5fa2ae481c748dd3d38f9b37fc7bae884d64bd3d2b03658325c7d813` |
| `codigo/medir-t230.js` | `5cc28a49435772554949581c58918f9c1c8d354a55471ba1fd53ed27e6b4d602` |
| `codigo/portao-precedencia-comparadores.test.js` | `6e5afca96e5fc77c7d61fff624bc63b9d4f392c6dfef42b36b397b8e41d59df4` |
| `codigo/portao-precedencia.js` | `8d698fbdbe3b0f4e47207b3fc3df99f09a0483f8fc767395684e57713b69d0dd` |
| `codigo/resumir-varredura-t230.js` | `2bef0ae14f57feeb37379bd77814b77f9d9a240f66fabe30db58a5aa1966d6e9` |
| `tabelas/conferencia-cru-consulta2.json` | `3065f0c8f8cda0903136b70b2a0c3eb284423675e0dd1a261ee881d25c119643` |
| `tabelas/instalacao-diff.txt` | `9d749f1c5f685958169f322f2d39f62a14930fa20c75e680864658cab618c6f1` |
| `tabelas/operacao-test-candidato.txt` | `c99b4adc65b052450cc5e37d53eb09bba7ca3fa3fc9ed02756045be1b9fe1ffa` |
| `tabelas/operacao-test-congelado.txt` | `f8dc6d5c610b72ca4e1d0ac3e62332b62d6b2b3c606c35ccbe2753813eee860b` |
| `tabelas/recall-implicito-consulta2-candidato-v1.json` | `c5126a8e0120fc19d4fd35b6c27bb3911c879652704e1a52d7711d7bd54a5771` |
| `tabelas/recall-implicito-consulta2.json` | `8952d27371d155b2499efbe21002ac7c6751a3e38e61271957b542514ea44eac` |
| `tabelas/recall-implicito-consulta2.txt` | `f5b59f9ac7f2431b1d10999cccac9bf9c98b5051a0ce0851f1ba25cbf1025f56` |
| `tabelas/recall-implicito-fontes-legadas.json` | `0bd05177c61f7183e546a41c98c0ebaf57184f365dcbdc61eb09d4fa21740134` |
| `tabelas/recall-implicito-fontes-legadas.txt` | `a883252dd93bb11b0fd23b8119a0611619119c9202239bbd7e5b54f4756b1a44` |
| `tabelas/regressao-consulta2.json` | `bb2d462d548254eddd641825787314fcf576b35e4db7bedb3adc025f580a4a0f` |
| `tabelas/regressao-consulta2.txt` | `03d88ab868c6cb7b1613089801467491565da45788bab21594faa91e2a372d2c` |
| `tabelas/regressao-varredura.json` | `60a1cb1b6d869a16e14707f667dc9998e3389e490c8ed44b4ed0e5e8a4c4777a` |
| `tabelas/regressao-varredura.txt` | `e0d3981ed91c88d04c003a679eac28e6135421cd466e80629450fd775859e361` |
| `tabelas/termos-comparador-implicito.txt` | `623ee5db33cf6bf499258bcb2da21c9f051eacc3c04c325367e2a7c44f825528` |
| `tabelas/teste-novo-contra-candidato.txt` | `492651866b57fdbe703e71419c61fbde3e593b257a02e458160976389e854803` |
| `tabelas/teste-novo-contra-congelado.txt` | `817dd96160e922b5a5ef4fdd39265a7ba3ceb91e977cc7ad2558e1048d8007f4` |

Comandos de regeneracao (raiz do repositorio; `V` = `research/tarefas/T-230/bundle/arquivos/research/ferramentas/portao-precedencia.js`, `N` = `research/tarefas/T-230/outbox/codigo/portao-precedencia.js`, `C` = `research/tarefas/T-230/outbox/codigo`):

    node $C/medir-t230.js consulta2 $V $N research/tarefas/T-230/bundle/arquivos/fontes-t225/portao/raizes-consultas-2-e-3.txt <saida.json>
    node $C/medir-t230.js varredura $V $N research/tarefas/T-230/bundle/arquivos/research/tarefas/T-216/outbox/tabelas/termos-varredura.txt <saida.json>
    node $C/medir-t230.js lista $V $N research/tarefas/T-230/outbox/tabelas/termos-comparador-implicito.txt <saida.json> research/tarefas/T-230/bundle/arquivos/fontes-t225/portao/raizes-consultas-2-e-3.txt
    node $C/medir-t230.js varredura $V $N research/tarefas/T-230/outbox/tabelas/termos-comparador-implicito.txt <saida.json>
    node $C/comparar-declaracao-t230.js research/tarefas/T-230/bundle/arquivos/research/ferramentas/extrair-declaracao-js.js $V $N
    node $C/conferir-cru-t230.js <regressao-consulta2.json> <saida.json>
    node $C/resumir-varredura-t230.js <regressao-*.json> <saida.txt>
    node --test-reporter=tap $C/gancho-portao.js $V $C/portao-precedencia-comparadores.test.js
    node --test-reporter=tap $C/gancho-portao.js $N research/testes/operacao.test.js

## research/tarefas/T-225/outbox/codigo/verifica-trechos.js

// research-meta
// id: T-225.verifica-trechos
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T225-s1)
// criado_em: 2026-10-09
// finalidade: conferir que cada trecho citado na tabela de T-225 existe VERBATIM (substring exata,
//   sem normalizacao) no arquivo congelado do bundle, e publicar a linha. Inclui controle negativo
//   (trecho fabricado tem de dar zero) e controle positivo (o mesmo instrumento acha um trecho
//   sabidamente presente). Nao usa grep.
// uso: node research/tarefas/T-225/outbox/codigo/verifica-trechos.js [raiz-do-bundle]
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");

const raiz = process.argv[2] || path.join(__dirname, "..", "..", "bundle", "arquivos");
const X = "fontes-t225/openai-math/excertos/";
const FL = "fontes-legadas/brain/pesquisas/";

// [id, arquivo relativo a bundle/arquivos, trecho exato]
const TRECHOS = [
  ["M003-a", X + "003a.excerto.txt", "has no zero in ℜs > 7/8."],
  ["M003-b", X + "003a.excerto.txt", "The same holds for every Dirichlet L-function, including ζ(s)."],
  ["M003-c", X + "003a.excerto.txt", "The theorem does not establish the Riemann hypothesis or its generalized versions"],
  ["M003-d", X + "003a.excerto.txt", "Classical zero-free regions for Hecke L-functions approach the line ℜs = 1 as the conductor"],
  ["M003-e", X + "003a.excerto.txt", "proving Vinogradov’s least quadratic nonresidue"],
  ["M003c-a", X + "003c.integral-colapsado.txt", "There is an absolute constant c > 0 such that every real zero β ∈ (0, 1) of every"],
  ["M007-a", X + "007a.excerto.txt", "this resolves the ordinary two-point Chowla"],
  ["M011-a", X + "011b.excerto.txt", "Theorem 1.1 resolves positively the conjecture of Ford, Konyagin and Luca"],
  ["M011c-a", X + "011c.excerto.txt", "There are infinitely many primes p such that p − 1 is squarefree and Ω(p − 1) is"], // Ω aqui e U+2126 (OHM SIGN), como sai do pdftotext,
  ["M012-a", X + "012a.excerto.txt", "Theorem 1.1 (Joint Dickman law). For every fixed a, b ∈ (0, 1),"],
  ["M021-a", X + "021a.excerto.txt", "Iwaniec’s work on"],
  ["M021-b", X + "021a.excerto.txt", "established h(k) ≪ k2 log2 k for arbitrary prime sets"],
  ["M021-c", X + "021a.excerto.txt", "Theorem 1.1 improves this bound and, in particular, reaches the quadratic scale asked for by"],
  ["M021-d", X + "021a.excerto.txt", "j(P24) = 234 < 236 = h(24)"],
  ["M021-e", X + "021a.excerto.txt", "Ziller computed the"],
  ["M021-f", X + "021a.excerto.txt", "maximum over arbitrary prime sets through 43 prime factors"],
  ["M021-g", X + "021a.excerto.txt", "Primorials nevertheless give the strongest lower bounds relevant to the order of h(k)."],
  ["M021-h", "fontes-t225/openai-math/lean-docs/021.md", "$h(k)\\le Ck^2/(\\log\\log(3k))^2$"],
  ["M026-a", X + "026a.integral-colapsado.txt", "#{1 ≤ n ≤ N : pn+1 − pn > C log pn} ≥ c(C)N."],
  ["M026-b", X + "026a.integral-colapsado.txt", "Gallagher derived Poisson statistics"],
  ["LEAN-rev", "fontes-t225/openai-math/formalization-extrato.yaml", "status: unchecked"],
  ["LEAN-scope", "fontes-t225/openai-math/formalization-extrato.yaml", "scope: \"Partial progress.\""],
  ["OAM-issues", "fontes-t225/openai-math/README-openai-math.md", "Some of the unformalized results could have issues."],
  ["P-O6-a", "fontes-t225/git/brain-README.md", "impede um \"Falso Zero\" na reta não-crítica ($\\sigma > 1/2$)"],
  ["P-O6-a2", "fontes-t225/git/brain-README.md", "Isto é um framework **condicional**"],
  ["P-O6-b", "artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md", "é geometricamente proibida pela estrutura matricial do Teorema do Resto Chinês (CRT)."],
  ["P-O6-c", FL + "teoria_rh/artigo_final_primorial_dilation.md", "é satisfeita $\\forall N$ **se e só se** $\\sigma \\leq 1/2$."],
  ["P-O6-f", "artigos/05_riemann_geometric_constraint/en/main.tex", "no non-trivial zero $\\rho_0$ can exist with $\\text{Re}(\\rho_0) > 1/2$."],
  ["P-O6-i", FL + "teoria_rh/RESUMO.md", "provar que CRT/IE restringe variância mais que Vinogradov-Korobov"],
  ["P-O6-i2", FL + "ponte_mat_cs/resultados/analise_gap_circularidade_completa_2026-05-15.md", "Pode a estrutura CRT/primorial provar que Var(ψ(X)) = o(X^σ) para σ > 1/2?"],
  ["P-O6-d", "artigos/coordenadas_primoriais/en/preprint_v1.0.tex", "\\subsection{Equivalence: Riemann Hypothesis and Tensorial Entropy Conservation}"],
  ["P-O6-g", FL + "ponte_mat_cs/17_fatos.md", "Os dados mostram que isso NÃO acontece até 10¹⁰."],
  ["P-O6-h", FL + "teoria_rh/uniformidade_elliott_halberstam.md", "Este é um resultado de tipo Bombieri-Vinogradov para módulos primoriais"],
  ["P-O1-b", "fontes-legadas/brain/REGISTRY.md", "Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)"],
  ["P-O1-b2", FL + "primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md", "Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000"],
  ["P-O1-c", FL + "primos_gaps/conexao_cramer_crt.md", "| Amplificação A_c | gap_real / Jacobsthal ≈ 12.5× |"],
  ["P-O1-d", FL + "primos_gaps/Bacias Compostas Induzidas por CRT.md", "A hipótese K_crit(97) = 257 permanece plausível"],
  ["P-O1-d2", FL + "primos_gaps/Bacias Compostas Induzidas por CRT.md", "Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal."],
  ["P-O1-e", FL + "complexidade_np_bacias_crt/RESUMO.md", "| 1 | **K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅ |"],
  ["P-O1-e2", FL + "complexidade_np_bacias_crt/RESUMO.md", "**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"],
  ["P-O1-f", FL + "primos_gaps/RESUMO.md", "| 8 | **Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅ |"],
  ["P-O1-g", "fontes-legadas/brain/REGISTRY.md", "| C-050 | Bacias compostas seguem Poisson × S₂ |"],
  ["P-O5-a", "fontes-t225/git/brain-README.md", "Ele descreve o *comportamento analítico* com extrema precisão"],
  ["P-O5-b", "fontes-legadas/brain/REGISTRY.md", "| C-044 | 4 Leis Termodinâmicas Primorial |"],
  ["P-O6-e", "fontes-legadas/brain/REGISTRY.md", "| C-111 | **Redução condicional BTT (R3, condicional).**"],
  ["P-MER", "research/labs/mertens-oscilacao-segunda-ordem/lab.md", "A **oscilação `O(p) = restante(p).ln(p) - e^{-gamma}`**"],
];
const CONTROLE_NEGATIVO = ["NEG", X + "021a.excerto.txt", "h(k) ≪ k2 log2 k for the first k primes only, as proved by Tao in 2019"];
const CONTROLE_POSITIVO = ["POS", X + "021a.excerto.txt", "Jacobsthal"];

function procurar([id, rel, trecho]) {
  const arq = path.join(raiz, rel);
  const texto = fs.readFileSync(arq, "utf8");
  const linhas = texto.split(/\r?\n/);
  const achadas = [];
  linhas.forEach((l, i) => { if (l.includes(trecho)) achadas.push(i + 1); });
  return { id, arquivo: rel, ocorrencias: achadas.length, linhas: achadas.slice(0, 5), bytes_arquivo: Buffer.byteLength(texto) };
}

function main() {
  let falhas = 0;
  console.log(`raiz: ${raiz}`);
  console.log(`motor: node ${process.version}, String.prototype.includes, por linha, sem normalizacao`);
  for (const t of TRECHOS) {
    const r = procurar(t);
    if (r.ocorrencias === 0) falhas++;
    console.log(`${r.ocorrencias > 0 ? "OK  " : "FALTA"} ${r.id} ${r.arquivo} linhas=${r.linhas.join(",")} (n=${r.ocorrencias})`);
  }
  const neg = procurar(CONTROLE_NEGATIVO);
  const pos = procurar(CONTROLE_POSITIVO);
  console.log(`controle negativo (trecho fabricado): n=${neg.ocorrencias} (esperado 0)`);
  console.log(`controle positivo (Jacobsthal em 021a): n=${pos.ocorrencias} (esperado > 0)`);
  if (neg.ocorrencias !== 0 || pos.ocorrencias === 0) { console.log("CONTROLES FALHARAM: nenhum resultado vale"); process.exit(2); }
  console.log(`trechos: ${TRECHOS.length}; ausentes: ${falhas}`);
  process.exit(falhas ? 1 : 0);
}

module.exports = { TRECHOS, procurar, main };

if (require.main === module) main();

## research/tarefas/T-226/outbox/codigo/verifica-trechos.js

// research-meta
// id: T-226.verifica-trechos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T226-s1)
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
// finalidade: confere, por busca de substring exata (String.prototype.indexOf, sensivel a caixa), que cada trecho
//   citado em resultado.md existe verbatim no arquivo congelado do bundle, e imprime a linha. Controles negativos
//   (trechos plausiveis e falsos) tem de dar zero; se um controle negativo for achado, sai com 2.
// uso: node research/tarefas/T-226/outbox/codigo/verifica-trechos.js
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");
const A = path.join(__dirname, "..", "..", "bundle", "arquivos");
const FX = "research/tarefas/T-226/fontes-externas/";
const BAC = "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md";

const TRECHOS = [
  ["T1", FX + "ZIL-1903-11973v2-extrato.md", "544| 25 97 113 258 258"],
  ["T2", FX + "ZIL-1903-11973v2-extrato.md", "h(k) = j(pk#)."],
  ["T3", FX + "ZIL-1903-11973v2-extrato.md", "holds for k = 25, 26, 28, 29, 31, 32 only."],
  ["T4", FX + "ZIL-1903-11973v2-extrato.md", "the primorial Jacobsthal function h(k) according to deﬁnition 1.2,"],
  ["T5", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "the exact values of h(r) for r < 50."],
  ["T6", FX + "ZIM-1611-03310v2-extrato.md", "1323| 25 97 258 128 4"],
  ["T7", FX + "ZIM-1611-03310v2-extrato.md", "In other words, (j(n) − 1) is the greatest length"],
  ["T8", FX + "ZIM-1611-03310v2-extrato.md", "utive integers which are not coprime to n."],
  ["T9", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "236 = H(24) > h(24) = 234."],
  ["T10", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "of r-maximal integers for 1 ≤ r ≤ 24"],
  ["T11", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "Recently, Hagedorn [2] has computed"],
  ["T12", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "h(r) ≪ r2 log r."],
  ["T13", FX + "COW-1208-5342v2-extrato.md", "are known only for k ≤ 49, with the computation of h(49) by Hagedorn taking 3 months on"],
  ["T14", FX + "COW-1208-5342v2-extrato.md", "h(k) ≤ C (k log k)2"],
  ["T15", FX + "COW-1208-5342v2-extrato.md", "we have h(49) = 742"],
  ["T16", FX + "COW-1208-5342v2-extrato.md", "h(k) ≤ C k2"],
  ["T17", "fontes-t225/openai-math/excertos/021a.excerto.txt", "Saradha proved equality for k ≤ 23, but found"],
  ["T18", "fontes-t225/openai-math/excertos/021a.excerto.txt", "Ziller computed the"],
  ["T19", BAC, "K_crit(97) >= 257."],
  ["T20", BAC, "A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258"],
  ["T21", BAC, "| 258 | TIMEOUT |   4 h |"],
  ["T22", BAC, "C(t) \\ge 1, \\quad \\forall t \\in {0,1,\\dots,K-1}."],
  ["T23", BAC, "X \\equiv -\\phi_p \\pmod p."],
  ["T24", BAC, "Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal."],
  ["T25", "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md", "**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅"],
  ["T26", "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md", "Falta comparação formal com valores conhecidos de Jacobsthal"],
  ["T27", "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md", "**K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅"],
  ["T28", "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md", "K_crit empiricamente alinhado com Iwaniec (1978)"],
  ["T29", "fontes-legadas/brain/REGISTRY.md", "Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)"],
  ["T30", "research/tarefas/T-225/outbox/resultado.md", "os valores para k = 25 = π(97) não estão no excerto"],
];
const NEGATIVOS = [
  ["N1", FX + "ZIL-1903-11973v2-extrato.md", "25 97 113 257 257"],
  ["N2", FX + "ZIM-1611-03310v2-extrato.md", "25 97 257 128 4"],
  ["N3", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "H(25) = h(25)"],
  ["N4", BAC, "K_crit(97) = 258"],
];
const cache = new Map();
const ler = (f) => { if (!cache.has(f)) cache.set(f, fs.readFileSync(path.join(A, f), "utf8")); return cache.get(f); };
function achar(f, t) {
  const s = ler(f); const hits = []; let i = s.indexOf(t);
  while (i >= 0) { hits.push(s.slice(0, i).split("\n").length); i = s.indexOf(t, i + 1); }
  return hits;
}
function main() {
let ausentes = 0, negAchados = 0;
for (const [id, f, t] of TRECHOS) {
  const h = achar(f, t); if (!h.length) ausentes++;
  console.log(`${id}\t${h.length ? "OK" : "AUSENTE"}\t${f}:${h.join(",") || "-"}\t${JSON.stringify(t)}`);
}
for (const [id, f, t] of NEGATIVOS) {
  const h = achar(f, t); if (h.length) negAchados++;
  console.log(`${id}\t${h.length ? "NEGATIVO-ACHADO" : "neg-ok"}\t${f}:${h.join(",") || "-"}\t${JSON.stringify(t)}`);
}
console.log(`trechos: ${TRECHOS.length}; ausentes: ${ausentes}; controles negativos achados: ${negAchados}/${NEGATIVOS.length}`);
process.exitCode = negAchados ? 2 : ausentes ? 1 : 0;
  return { ausentes, negAchados };
}

module.exports = { TRECHOS, NEGATIVOS, achar, main };

if (require.main === module) main();

## research/tarefas/T-227/outbox/codigo/verifica-t227.js

// research-meta
// id: T-227.codigo.verifica-t227
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// T-227 (OP-877). Le SOMENTE research/tarefas/T-227/bundle/arquivos/ e faz quatro coisas:
//   A. ground truth do crivo usado em C (pi(10^6), pi(10^7), pi(97), pi(5000));
//   B. confere verbatim, por linha, todo trecho que resultado.md e nota-datada.md citam;
//   C. varre os textos por qualificador de faixa finita perto de cada linha com 0.43, com
//      controles positivos nomeados (a mesma rotina tem de reencontrar um qualificador conhecido);
//   D. recalcula as razoes K_crit/n^2 da tabela congelada do draft (n = 6..25) e as contas que a
//      nota publica.
// Uso: node verifica-t227.js [raiz-do-bundle]   (padrao: ../../bundle/arquivos relativo a este arquivo)
// Sai com codigo 1 se qualquer conferencia falhar.
"use strict";
const fs = require("fs");
const path = require("path");

function crivo(n) {
  const c = new Uint8Array(n + 1); c[0] = c[1] = 1;
  for (let i = 2; i * i <= n; i++) if (!c[i]) for (let j = i * i; j <= n; j += i) c[j] = 1;
  return c;
}
function pi(n, c) { let k = 0; for (let i = 2; i <= n; i++) if (!c[i]) k++; return k; }

function main(raizArg) {
const raiz = path.resolve(raizArg || path.join(__dirname, "..", "..", "bundle", "arquivos"));
let falhas = 0;
const linhas = (rel) => fs.readFileSync(path.join(raiz, rel), "utf8").replace(/\r\n/g, "\n").split("\n");
const out = (s) => process.stdout.write(s + "\n");

// ---------- A. ground truth ----------
const C7 = crivo(1e7);
const gt = [[1e6, 78498], [1e7, 664579]];
out("## A. ground truth");
for (const [x, esperado] of gt) {
  const v = pi(x, C7); const ok = v === esperado; if (!ok) falhas++;
  out(`pi(${x}) = ${v} (tabela ${esperado}) ${ok ? "OK" : "FALHOU"}`);
}
const pi97 = pi(97, C7), pi5000 = pi(5000, C7);
out(`pi(97) = ${pi97}; pi(5000) = ${pi5000}`);

// ---------- B. trechos verbatim ----------
const R = {
  rc: "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
  rg: "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
  reg: "fontes-legadas/brain/REGISTRY.md",
  npcm: "fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md",
  road: "fontes-legadas/brain/ROADMAP.md",
  draft: "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
  a021: "fontes-t225/openai-math/excertos/021a.excerto.txt",
  lean021: "fontes-t225/openai-math/lean-docs/021.md",
  yaml: "fontes-t225/openai-math/formalization-extrato.yaml",
  evd: "research/evidencias/brain/C-020/evidencia.md",
  rct: "research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md",
  bacias: "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
};
const trechos = [
  [R.rc, 22, "**K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅"],
  [R.rc, 23, "**K_crit(97) ≥ 257** — confirmado por CP-SAT (vs 250 do annealing)"],
  [R.rc, 37, "**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"],
  [R.rc, 46, "**Escalar B**: rodar Grupo D para B=500, B=1000 e mapear K_crit(B)"],
  [R.rc, 48, "**Comparar com literatura** de Jacobsthal, sistemas de cobertura existentes"],
  [R.rg, 22, "**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅"],
  [R.rg, 59, "Falta comparação formal com valores conhecidos de Jacobsthal"],
  [R.rg, 66, "Compartilha a escala quadrática K_crit e o solver CP-SAT"],
  [R.reg, 116, "Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)"],
  [R.npcm, 69, "A diferença Δ = 1 é **universal** na escala testada."],
  [R.npcm, 72, "Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000, muito maior que nosso k=3-4."],
  [R.npcm, 74, "São medidas de complexidade diferentes"],
  [R.road, 152, "K~0.43·π²"],
  [R.draft, 23, "at the critical boundary $K_{crit} = j(P_n\\#) - 1$"],
  [R.draft, 76, "The ratio $K_{crit}/n^2$ is bounded and decreasing from 0.583 to 0.411 over the range $n = 6$ to $n = 25$"],
  [R.draft, 76, "confirming the quadratic upper bound $K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem \\cite{Iwaniec78}. The ratio has not stabilized to a constant"],
  [R.draft, 178, "The quadratic upper bound $j(P_n\\#) = O(n^2)$ was proved by Iwaniec \\cite{Iwaniec78}."],
  [R.draft, 203, "\\bibitem{Iwaniec78} H.~Iwaniec. On the problem of Jacobsthal. \\textit{Demonstratio Math.}, 11:225--231, 1978."],
  [R.a021, 10, "We prove h(k) ≪ k2/(log log(3k))2, giving an affirmative answer to"],
  [R.a021, 61, "the following bound, which gives an affirmative answer and a further iterated-logarithmic"],
  [R.a021, 69, "In particular the theorem gives a uniform quadratic bound"],
  [R.a021, 77, "Iwaniec’s work on"],
  [R.a021, 78, "the error term in the linear sieve gave an estimate of order k2 log2 k when the prime divisors"],
  [R.a021, 84, "Iwaniec’s shifted-sieve argument removed two logarithmic factors and"],
  [R.a021, 85, "established h(k) ≪ k2 log2 k for arbitrary prime sets [15, Theorem and Corollary, p. 226]."],
  [R.a021, 87, "Theorem 1.1 improves this bound and, in particular, reaches the quadratic scale asked for by"],
  [R.a021, 730, "[15] Henryk Iwaniec. On the problem of Jacobsthal. Demonstratio Mathematica, 11(1):225–"],
  [R.lean021, 9, "The formalization proves the paper's strengthened Jacobsthal bound $h(k)\\le Ck^2/(\\log\\log(3k))^2$ for one absolute $C>0$ and every $k\\ge1$."],
  [R.lean021, 9, "the optimal order of growth is not determined."],
  [R.yaml, 2, "scope: \"Partial progress.\""],
  [R.yaml, 26, "status: unchecked"],
  [R.rct, 106, "superior de ordem π(B)²\". Nessa leitura, 021a **confirma** a afirmação."],
  [R.bacias, 611, "K_crit(97) >= 257."],
  // reentrega apos RC-T-227 (2026-10-10)
  [R.rc, 46, "B=500, B=1000"],
  [R.draft, 68, "25 & 97 & 257 & 258 & TIMEOUT$^*$"],
  [R.draft, 71, "the value $j(97\\#) = 258$ is cited from the OEIS and not independently confirmed by our solver."],
  [R.lean021, 9, "The earlier quadratic bound is also retained as a separate statement"],
  [R.a021, 87, "reaches the quadratic scale asked for by"],
];
out("\n## B. trechos verbatim (arquivo:linha contem o trecho, byte a byte apos CRLF->LF)");
for (const [rel, n, t] of trechos) {
  const L = linhas(rel); const ok = (L[n - 1] || "").includes(t); if (!ok) falhas++;
  out(`${ok ? "OK    " : "FALHOU"} ${rel}:${n} ${JSON.stringify(t).slice(0, 90)}`);
}

// ---------- C. qualificador de faixa finita ----------
// Pergunta do criterio de morte: o texto que carrega 0.43 declara a escala como ajuste em faixa
// finita (B <= 97), sem pretensao assintotica? A rotina procura qualificadores de faixa em uma
// janela de +-W linhas em torno de cada linha com 0.43 e no arquivo inteiro, e mostra cada hit.
const QUAL = [
  ["B<=97 / B=97 / ate B=97", /B\s*(≤|<=|=)\s*97|até\s+B\s*=\s*97|B\s*\\le\s*97/],
  ["faixa / range / intervalo", /faixa|\brange\b|intervalo/i],
  ["finito / finite", /finit[oa]|\bfinite\b/i],
  ["ajuste / fit / ajustad", /ajust|\bfit\b|\bfitted\b/i],
  ["escala testada / tested", /escala testada|\btested\b|testad[oa]s?\b/i],
  ["n = 6..25", /n\s*=\s*6\b.*n\s*=\s*25\b/],
];
const W = 3;
const alvos = [
  ["proprio", R.rc], ["proprio", R.rg], ["proprio", R.reg], ["proprio", R.evd],
  ["vizinho", R.npcm], ["vizinho", R.road], ["vizinho", R.draft],
];
out(`\n## C. qualificadores de faixa (janela +-${W} linhas em torno de cada linha com 0.43, e arquivo inteiro)`);
for (const [classe, rel] of alvos) {
  const L = linhas(rel);
  const com043 = L.map((s, i) => (/0[.,]43/.test(s) && /K|π|pi/.test(s) ? i : -1)).filter((i) => i >= 0);
  out(`### [${classe}] ${rel} (${L.length} linhas; linhas com 0.43 em contexto K: ${com043.map((i) => i + 1).join(", ") || "nenhuma"})`);
  for (const [nome, re] of QUAL) {
    const arquivo = L.map((s, i) => (re.test(s) ? i + 1 : 0)).filter(Boolean);
    const janela = arquivo.filter((n) => com043.some((i) => Math.abs(n - 1 - i) <= W));
    out(`  ${nome}: arquivo=${arquivo.length} [${arquivo.slice(0, 12).join(",")}${arquivo.length > 12 ? ",..." : ""}] janela=${janela.length} [${janela.join(",")}]`);
  }
}
// Controles positivos: a mesma rotina (mesmos regex, mesma leitura de arquivo) tem de reencontrar
// qualificadores que se sabe estarem nos textos.
const controles = [
  ["escala testada / tested", R.npcm, 69],
  ["faixa / range / intervalo", R.draft, 76],
  ["n = 6..25", R.draft, 76],
  ["escala testada / tested", R.evd, 0], // 0 = qualquer linha do arquivo
];
out("\n### controles positivos");
for (const [nome, rel, n] of controles) {
  const re = QUAL.find(([k]) => k === nome)[1]; const L = linhas(rel);
  const ok = n ? re.test(L[n - 1]) : L.some((s) => re.test(s)); if (!ok) falhas++;
  out(`${ok ? "OK    " : "FALHOU"} ${nome} reencontrado em ${rel}${n ? ":" + n : " (arquivo)"}`);
}

// ---------- D. contas ----------
out("\n## D. contas");
const D = linhas(R.draft);
const ini = D.findIndex((s) => s.includes("\\label{tab:validation}")) ;
const tab = [];
for (let i = 0; i < D.length; i++) {
  const m = D[i].match(/^(\d+)\s*&\s*(\d+)\s*&\s*(\d+)\s*&\s*(\d+)\s*&/);
  if (m && i < ini) tab.push({ linha: i + 1, n: +m[1], B: +m[2], K: +m[3], j: +m[4] });
}
out(`tabela tab:validation do draft: ${tab.length} linhas (esperado 10)`); if (tab.length !== 10) falhas++;
let mono = true, num = 0, den = 0;
for (let i = 0; i < tab.length; i++) {
  const t = tab[i]; const r = t.K / (t.n * t.n);
  const nPi = pi(t.B, C7); if (nPi !== t.n) { falhas++; out(`FALHOU pi(${t.B}) = ${nPi} != n = ${t.n}`); }
  if (t.j !== t.K + 1) { falhas++; out(`FALHOU j != K+1 na linha ${t.linha}`); }
  if (i && r > tab[i - 1].K / (tab[i - 1].n ** 2)) mono = false;
  num += t.K * t.n * t.n; den += t.n ** 4;
  out(`  draft:${t.linha} n=${t.n} B=${t.B} K_crit=${t.K} razao K_crit/n^2=${r.toFixed(4)}`);
}
out(`razao monotona decrescente em n? ${mono ? "sim" : "NAO"} (o draft:76 diz "decreasing")`);
out(`minimos quadrados K = c*n^2 sobre as 10 linhas: c = ${(num / den).toFixed(4)}`);
const r25 = 257 / (pi97 * pi97);
out(`B=97: pi(97)^2 = ${pi97 * pi97}; 0.43*pi(97)^2 = ${(0.43 * pi97 * pi97).toFixed(2)}; K_crit(97)>=257 da razao 257/625 = ${r25.toFixed(4)}`);
out(`B=5000: pi(5000) = ${pi5000}; 0.43*pi(5000)^2 = ${(0.43 * pi5000 * pi5000).toFixed(0)} (resultados_np_cm:72 diz "~192K"); 5000/97 = ${(5000 / 97).toFixed(1)}`);
out(`faixa das razoes no draft: [${Math.min(...tab.map((t) => t.K / t.n ** 2)).toFixed(4)}, ${Math.max(...tab.map((t) => t.K / t.n ** 2)).toFixed(4)}]`);

// ---------- E. refutacao do censo da montagem: todas as grafias de .43 no bundle ----------
out("\n## E. varredura do bundle inteiro: linhas com [.,]43 (qualquer digito antes) e contexto K_crit/K~/pi");
const todos = [];
(function anda(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) anda(p); else todos.push(p); } })(raiz);
let ilegiveis = 0, hitsE = 0;
for (const p of todos) {
  let s; try { s = fs.readFileSync(p, "utf8"); } catch { ilegiveis++; continue; }
  if (s.includes("�")) { ilegiveis++; continue; }
  s.replace(/\r\n/g, "\n").split("\n").forEach((l, i) => {
    if (/[.,]43(?![0-9])/.test(l) && /K_?\{?crit|K~|K\s*≈|π\(B\)|pi\(B\)|\\pi\(B\)/.test(l)) {
      hitsE++; out(`  ${path.relative(raiz, p).split(path.sep).join("/")}:${i + 1}`);
    }
  });
}
out(`arquivos varridos: ${todos.length}; ilegiveis (U+FFFD ou erro): ${ilegiveis}; linhas: ${hitsE}`);
const ctrlE = linhas(R.rg)[21];
const okE = /[.,]43(?![0-9])/.test(ctrlE) && /π\(B\)/.test(ctrlE); if (!okE) falhas++;
out(`controle positivo E (primos_gaps/RESUMO.md:22 casa os dois padroes): ${okE ? "OK" : "FALHOU"}`);

out(`\nmotor: node ${process.version}`);
out(`FALHAS: ${falhas}`);
return falhas;
}

module.exports = { crivo, pi, main };

if (require.main === module) process.exit(main(process.argv[2]) ? 1 : 0);

## research/tarefas/T-228/outbox/codigo/verifica-trechos.js

// research-meta
// id: T-228.verifica-trechos
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T228-s1)
// criado_em: 2026-10-09
// finalidade: (1) conferir que cada trecho citado em resultado.md de T-228 existe VERBATIM
//   (substring exata, sem normalizacao) no arquivo congelado do bundle, publicando arquivo e linha;
//   (2) aplicar ao bundle as varreduras do criterio de morte (termos de retirada/refutacao no
//   extrato do CONTENTS e no README do release; 'sorry'/'incomplete'/'partial' no status do catalogo).
//   Controle negativo: trecho fabricado tem de dar zero. Controle positivo: termo sabidamente
//   presente tem de reaparecer pelo mesmo caminho. Nao usa grep.
// uso: node research/tarefas/T-228/outbox/codigo/verifica-trechos.js [raiz-do-bundle/arquivos]
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");

function main() {

const raiz = process.argv[2] || path.join(__dirname, "..", "..", "bundle", "arquivos");
const OAM = "fontes-t225/openai-math/";
const TAB = "research/tarefas/T-228/outbox/tabelas/";

// [id, arquivo relativo a bundle/arquivos, trecho exato]
const TRECHOS = [
  ["M-102", OAM + "excertos/003a.excerto.txt", "has no zero in ℜs > 7/8."],
  ["M-102b", OAM + "excertos/003a.excerto.txt", "The same holds for every Dirichlet L-function, including ζ(s)."],
  ["M-093", OAM + "excertos/003a.excerto.txt", "Classical zero-free regions for Hecke L-functions approach the line ℜs = 1 as the conductor"],
  ["M-109", OAM + "excertos/003a.excerto.txt", "The theorem does not establish the Riemann hypothesis or its generalized versions"],
  ["C-003", OAM + "CONTENTS-familias.txt", "is zero-free in $`\\Re s\\gt 7/8`$, resolving the quasi-Riemann hypothesis."],
  ["R-ver", OAM + "README-openai-math.md", "This collection includes results at different stages of verification."],
  ["R-iss", OAM + "README-openai-math.md", "Some of the unformalized results could have issues."],
  ["L-gives", OAM + "lean-docs/003.md", "The formalization gives $\\theta=7/8$ for the Riemann zeta function and every Dirichlet $L$-function"],
  ["L-apps", OAM + "lean-docs/003.md", "The paper's later applications are not included."],
  ["L-cmp-z", OAM + "lean-docs/003.md", "| Riemann zeta $7/8$ bound | [QuasiRiemannHypothesis.lean](../ComparatorChallenges/QuasiRiemannHypothesis.lean) |"],
  ["L-cmp-d", OAM + "lean-docs/003.md", "| Dirichlet $L$-function $7/8$ bound | [DirichletSevenEighths.lean](../ComparatorChallenges/DirichletSevenEighths.lean) |"],
  ["Q-stmt", OAM + "comparator/QuasiRiemannHypothesis.lean", "{s : ℂ} (hs : (7 / 8 : ℝ) < s.re) : riemannZeta s ≠ 0 := by"],
  ["D-stmt", OAM + "comparator/DirichletSevenEighths.lean", "theorem LFunction_ne_zero_of_seven_eighths_lt_re"],
  ["F-scope", TAB + "oam-formalization-status-2026-10-09.txt", "  970|   scope: \"Partial progress.\""],
  ["F-qrh", TAB + "oam-formalization-status-2026-10-09.txt", " 1522|       declaration: OAI.riemannZeta_ne_zero_of_seven_eighths_lt_re"],
  ["F-dir", TAB + "oam-formalization-status-2026-10-09.txt", " 1182|       declaration: OAI.DirichletCharacter.LFunction_ne_zero_of_seven_eighths_lt_re"],
  ["F-rev", TAB + "oam-formalization-status-2026-10-09.txt", " 1778|   status: unchecked"],
  ["F-sorry", TAB + "oam-formalization-status-2026-10-09.txt", "linhas com 'sorry': 0"],
  ["S-scope", TAB + "oam-schema-v04-status-review.txt", "\"description\": \"describe the scope of the project\""],
  ["S-sorry", TAB + "oam-schema-v04-status-review.txt", "excluding deliberate placeholders in Comparator challenge modules"],
  ["S-rev", TAB + "oam-schema-v04-status-review.txt", "unchecked | agent-reviewed | self-assessed | peer-reviewed | author-verified | other/freeform"],
  ["K-main", TAB + "oam-comparator-readme-2026-10-09.txt", "lake env comparator ComparatorChallenges/QuasiRiemannHypothesis.json"],
  ["K-supp", TAB + "oam-comparator-readme-2026-10-09.txt", "These setups verify supporting results, not the corresponding papers’ main"],
  ["O-main", TAB + "oam-conferencia-2026-10-09.txt", "main == commit de T-225: SIM"],
  ["O-iguais", TAB + "oam-conferencia-2026-10-09.txt", "comparados: 9; iguais: 9; diferentes: 0"],
  ["A1-a", "fontes-t225/git/brain-README.md", "impede um \"Falso Zero\" na reta não-crítica ($\\sigma > 1/2$)"],
  ["A1-b", "fontes-t225/git/brain-README.md", "Isto é um framework **condicional**."],
  ["A2", "artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md", "é geometricamente proibida pela estrutura matricial do Teorema do Resto Chinês (CRT)."],
  ["A3", "fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md", "é satisfeita $\\forall N$ **se e só se** $\\sigma \\leq 1/2$."],
  ["A4-thm", "artigos/05_riemann_geometric_constraint/en/main.tex", "\\begin{thm}[Geometric Contradiction --- Conditional on $C_k = O(k)$]"],
  ["A4", "artigos/05_riemann_geometric_constraint/en/main.tex", "no non-trivial zero $\\rho_0$ can exist with $\\text{Re}(\\rho_0) > 1/2$."],
  ["A5", "fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md", "provar que CRT/IE restringe variância mais que Vinogradov-Korobov"],
  ["RC-A2", "research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md", "superada **na faixa**, não na afirmação inteira."],
  ["RC-rival", "research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md", "superado na sub-faixa\", e não \"afirmação do Obj 6 derrubada\"."],
  ["OP-878", "research/oportunidades/OP-878-anotar-nos-textos-do-obj-6-que-a-faixa-sigma-7-8-e-declarada.md", "Uma sessao de anotacao; nao e retratacao."],
];

const cache = {};
const ler = (rel) => (cache[rel] ??= fs.readFileSync(path.join(raiz, rel), "utf8").split(/\r?\n/));
const achar = (rel, s) => ler(rel).map((l, i) => (l.includes(s) ? i + 1 : 0)).filter(Boolean);

const out = [];
let ausentes = 0;
for (const [id, rel, s] of TRECHOS) {
  const ls = achar(rel, s);
  if (!ls.length) ausentes++;
  out.push(`${ls.length ? "OK " : "AUSENTE"} ${id} ${rel}:${ls.join(",") || "-"}`);
}
// Linhas estruturais que fixam o ponto de insercao das notas nos arquivos-alvo (igualdade exata)
const P2 = "artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md";
const P4 = "artigos/05_riemann_geometric_constraint/en/main.tex";
for (const [rel, n, esperado] of [[P2, 15, ""], [P2, 16, "---"], [P4, 100, "\\end{thm}"], [P4, 101, "\\begin{proof}"]]) {
  const real = ler(rel)[n - 1];
  if (real !== esperado) ausentes++;
  out.push(`${real === esperado ? "OK " : "DIFERE"} estrutura ${rel}:${n} == ${JSON.stringify(esperado)}`);
}
TRECHOS.push(["A2-abs", P2, "Estabelecemos um Teorema Condicional"]);
{ const ls = achar(P2, "Estabelecemos um Teorema Condicional"); if (!ls.length) ausentes++; out.push(`${ls.length ? "OK " : "AUSENTE"} A2-abs ${P2}:${ls.join(",") || "-"}`); }
const neg = achar(OAM + "excertos/003a.excerto.txt", "has no zero in ℜs > 3/4.").length;
const pos = achar(OAM + "excertos/003a.excerto.txt", "7/8").length;
out.push(`trechos: ${TRECHOS.length}; ausentes: ${ausentes}`);
out.push(`controle negativo (trecho fabricado 'has no zero in ℜs > 3/4.' em 003a): ${neg}`);
out.push(`controle positivo ('7/8' em 003a, linhas): ${pos}`);

// Varreduras do criterio de morte (RegExp.test por linha, sem distincao de caixa)
const RE_RET = /retract|withdraw|errat|refut|incorrect|flaw/i;
const varrer = (rel, re) => ler(rel).map((l, i) => (re.test(l) ? i + 1 : 0)).filter(Boolean);
for (const rel of [OAM + "CONTENTS-familias.txt", OAM + "README-openai-math.md", OAM + "lean-docs/003.md"]) {
  out.push(`varredura retirada/refutacao /${RE_RET.source}/i em ${rel} (${ler(rel).length} linhas): ${JSON.stringify(varrer(rel, RE_RET))}`);
}
out.push(`controle positivo da mesma varredura: /quasi-riemann/i em CONTENTS-familias -> ${JSON.stringify(varrer(OAM + "CONTENTS-familias.txt", /quasi-riemann/i))}`);
const RE_INC = /sorry|incomplete|partial/i;
for (const rel of [OAM + "lean-docs/003.md", OAM + "formalization-extrato.yaml"]) {
  out.push(`varredura /${RE_INC.source}/i em ${rel} (${ler(rel).length} linhas): ${JSON.stringify(varrer(rel, RE_INC))}`);
}
out.push(`controle positivo: /sorry/i em comparator/QuasiRiemannHypothesis.lean -> ${JSON.stringify(varrer(OAM + "comparator/QuasiRiemannHypothesis.lean", /sorry/i))}`);
out.push(`motor: node ${process.version}, String.prototype.includes e RegExp.test por linha`);
console.log(out.join("\n"));
process.exit(ausentes || neg !== 0 || pos === 0 ? 2 : 0);
}

module.exports = { main };

if (require.main === module) main();

## research/tarefas/T-228/outbox/codigo/conferir-oam.js

// research-meta
// id: T-228.conferir-oam
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T228-s1)
// criado_em: 2026-10-09
// finalidade: etapa 0 de T-228. Le os downloads de openai/math feitos em 2026-10-09 (diretorio do
//   scratchpad, fora do repositorio; nada baixado e executado), calcula sha256, compara com o
//   SHA256SUMS-downloads.txt congelado por T-225 e grava em outbox/tabelas/ os extratos que o
//   bundle de T-228 congela: conferencia, status do catalogo Lean, README do Comparator e trecho
//   status/review do schema formalization.yaml v0.4. Nao usa rede nem grep.
// uso: node research/tarefas/T-228/outbox/codigo/conferir-oam.js <dir-dos-downloads>
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function main() {

const dir = process.argv[2];
if (!dir) { console.error("uso: conferir-oam.js <dir-dos-downloads>"); process.exit(2); }
const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const OUT = path.join(__dirname, "..", "tabelas");
const T225 = path.join(RAIZ, "fontes-t225", "openai-math", "SHA256SUMS-downloads.txt");

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const ler = (n) => fs.readFileSync(path.join(dir, n));
const linhas = (b) => b.toString("utf8").replace(/\r\n/g, "\n").split("\n");
const numerar = (ls, a, b) => ls.slice(a - 1, b).map((l, i) => `${String(a + i).padStart(5)}| ${l}`).join("\n");

// sha256 congelado por T-225 (nome no SHA256SUMS -> sha)
const ref = {};
for (const l of fs.readFileSync(T225, "utf8").split(/\r?\n/)) {
  const m = l.match(/^([0-9a-f]{64}) \*(.+)$/);
  if (m) ref[m[2]] = m[1];
}

// [arquivo baixado, caminho em openai/math@main, nome correspondente no SHA256SUMS de T-225]
const ALVOS = [
  ["CONTENTS.md", "CONTENTS.md", "CONTENTS.md"],
  ["README.md", "README.md", "README-openai-math.md"],
  ["lean_formalization.yaml", "lean/formalization.yaml", "formalization.yaml"],
  ["lean_docs_003.md", "lean/docs/003.md", "lean-003.md"],
  ["lean_ComparatorChallenges_QuasiRiemannHypothesis.lean", "lean/ComparatorChallenges/QuasiRiemannHypothesis.lean", "comparator/QuasiRiemannHypothesis.lean"],
  ["lean_ComparatorChallenges_DirichletSevenEighths.lean", "lean/ComparatorChallenges/DirichletSevenEighths.lean", "comparator/DirichletSevenEighths.lean"],
  ["003a.pdf", "preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf", "003a.pdf"],
  ["003b.pdf", "preprints/The-Quasi-Riemann-Hypothesis-October-5-2026/paper2.pdf", "003b.pdf"],
  ["003c.pdf", "preprints/Uniform-exclusion-of-Landau-Siegel-zeros-October-1-2026/paper.pdf", "003c.pdf"],
  ["lean_ComparatorChallenges_README.md", "lean/ComparatorChallenges/README.md", null],
  ["lean_README.md", "lean/README.md", null],
];

const commit = JSON.parse(ler("commit-main.json").toString("utf8"));
const out = [];
out.push("# T-228 etapa 0 — conferencia de openai/math em 2026-10-09 (gerado por outbox/codigo/conferir-oam.js)");
out.push(`commit de main (api.github.com/repos/openai/math/commits/main): ${commit.sha} ${commit.commit.committer.date}`);
out.push(`commit fixado por T-225 (fontes-t225/README.md): fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`);
out.push(`main == commit de T-225: ${commit.sha === "fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb" ? "SIM" : "NAO"}`);
out.push("downloads de raw.githubusercontent.com/openai/math/main/<caminho>; sha256 dos bytes brutos");
out.push("");
out.push("arquivo | sha256 hoje | sha256 congelado em T-225 | igual");
let iguais = 0, comparados = 0;
for (const [f, p, r] of ALVOS) {
  const h = sha(ler(f));
  const hr = r ? ref[r] : null;
  if (hr) { comparados++; if (hr === h) iguais++; }
  out.push(`${p} | ${h} | ${hr || "(nao baixado por T-225)"} | ${hr ? (hr === h ? "SIM" : "NAO") : "-"}`);
}
out.push("");
out.push(`comparados: ${comparados}; iguais: ${iguais}; diferentes: ${comparados - iguais}`);
fs.writeFileSync(path.join(OUT, "oam-conferencia-2026-10-09.txt"), out.join("\n") + "\n");

// status do catalogo Lean (arquivo integral de hoje, com numeros de linha)
const y = linhas(ler("lean_formalization.yaml"));
const idx = (re) => y.findIndex((l) => re.test(l)) + 1;
const iStatus = idx(/^status:\s*$/);
const iReview = idx(/^review:\s*$/);
const entrada = (decl) => {
  const i = y.findIndex((l) => l.includes(`declaration: ${decl}`)) + 1;
  return i ? numerar(y, i - 1, i + 1) : "(declaracao nao encontrada)";
};
const contar = (re) => y.filter((l) => re.test(l)).length;
const s = [];
s.push("# T-228 etapa 0 — lean/formalization.yaml de openai/math@main, 2026-10-09 (gerado por outbox/codigo/conferir-oam.js)");
s.push(`sha256 do arquivo integral: ${sha(ler("lean_formalization.yaml"))}; linhas: ${y.length}`);
s.push("");
s.push("## bloco status (nivel do arquivo inteiro, nao por resultado)");
s.push(numerar(y, iStatus, iStatus + 3));
s.push("");
s.push("## entradas main_results das duas declaracoes do criterio de morte");
s.push(entrada("OAI.riemannZeta_ne_zero_of_seven_eighths_lt_re"));
s.push(entrada("OAI.DirichletCharacter.LFunction_ne_zero_of_seven_eighths_lt_re"));
s.push("");
s.push("## bloco review");
s.push(numerar(y, iReview, iReview + 1));
s.push("");
s.push("## contagens por linha (RegExp.test, sem distincao de caixa; motor: node " + process.version + ")");
s.push(`linhas com 'sorry': ${contar(/sorry/i)}`);
s.push(`linhas com 'incomplete' ou 'partial': ${contar(/incomplete|partial/i)}`);
s.push(`linhas com 'scope:': ${contar(/scope:/i)}`);
s.push(`controle positivo — linhas com 'comparator_config:': ${contar(/comparator_config:/i)}`);
s.push(`controle positivo — linhas com 'declaration:': ${contar(/declaration:/i)}`);
fs.writeFileSync(path.join(OUT, "oam-formalization-status-2026-10-09.txt"), s.join("\n") + "\n");

// README do Comparator (integral) e trecho status/review do schema v0.4
const cr = ler("lean_ComparatorChallenges_README.md");
fs.writeFileSync(path.join(OUT, "oam-comparator-readme-2026-10-09.txt"),
  "# copia integral de openai/math@main lean/ComparatorChallenges/README.md, 2026-10-09; sha256 " + sha(cr) + "\n\n" + cr.toString("utf8"));
const sc = linhas(ler("v0.4.schema.json"));
const iS = sc.findIndex((l) => /^\s{4}"status": \{/.test(l)) + 1;
const iR = sc.findIndex((l) => /^\s{4}"review": \{/.test(l)) + 1;
fs.writeFileSync(path.join(OUT, "oam-schema-v04-status-review.txt"),
  "# trecho de mathlib-initiative/formalization.yaml@main schema/v0.4.schema.json (commit 99c678e569c7c4c0772db297c5ddd5e4c9b6322e), 2026-10-09; sha256 do arquivo integral " +
  sha(ler("v0.4.schema.json")) + "\n# linhas " + iS + "-" + (iR + 19) + " (blocos status, fidelity e review)\n\n" + numerar(sc, iS, iR + 19) + "\n");

console.log(`main=${commit.sha}; comparados ${comparados}, iguais ${iguais}; status em l.${iStatus}, review em l.${iReview}`);
}

module.exports = { main };

if (require.main === module) main();

## research/tarefas/T-229/outbox/codigo/verifica-trechos.js

// research-meta
// id: research.tarefas.t-229.verifica-trechos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// T-229: confere que cada trecho citado em resultado.md existe VERBATIM (substring exata, sem
// normalizar caixa nem espaco) na linha declarada da copia congelada em bundle/arquivos/, e varre
// REGISTRY.md e RETRACTIONS.md do bundle por n(p) / nao-residuo com controle positivo.
// Uso (cwd = research/tarefas/T-229): node outbox/codigo/verifica-trechos.js
const fs = require("fs"); const path = require("path"); const crypto = require("crypto");
const B = "bundle/arquivos/";
const T = [
  ["Q01", "fontes-t225/openai-math/excertos/003a.excerto.txt", 285, "Corollary 1.2. There are absolute constants A, C > 0 such that, for every odd prime p, the"],
  ["Q02", "fontes-t225/openai-math/excertos/003a.excerto.txt", 286, "least positive quadratic nonresidue n(p) satisfies"],
  ["Q03", "fontes-t225/openai-math/excertos/003a.excerto.txt", 288, "n(p) ≤ C(log p)A."],
  ["Q04", "fontes-t225/openai-math/excertos/003a.excerto.txt", 290, "In particular, n(p) ≪δ pδ for every δ > 0, proving Vinogradov’s least quadratic nonresidue"],
  ["Q05", "fontes-t225/openai-math/excertos/003a.excerto.txt", 297, "This supplies the weak-GRH hypothesis of Bhargava, Ivanyos, Mittal, and"],
  ["Q06", "fontes-t225/openai-math/excertos/003a.excerto.txt", 299, "nonresidue gives the asserted inequality, for example with A = 32; no optimization is needed"],
  ["Q07", "fontes-t225/openai-math/excertos/003a.excerto.txt", 303, "scan 2, 3, . . . until a quadratic nonresidue is found, testing each candidate by its Legendre symbol."],
  ["Q08", "fontes-t225/openai-math/excertos/003a.excerto.txt", 304, "The bound just proved makes this a polynomial-time deterministic search; its stopping rule does"],
  ["Q09", "fontes-t225/openai-math/excertos/003b.excerto.txt", 81, "method originating with Rodosski˘ı [42], in the form recorded in [33, Theorem 13.12], the least"],
  ["Q10", "fontes-t225/openai-math/excertos/003b.excerto.txt", 813, "[33] H. L. Montgomery and R. C. Vaughan, Multiplicative Number Theory I: Classical Theory,"],
  ["Q11", "fontes-t225/openai-math/lean-docs/003.md", 12, "The paper's later applications are not included."],
  ["Q12", "fontes-t225/openai-math/formalization-extrato.yaml", 26, "status: unchecked"],
  ["Q13", "fontes-legadas/brain/REGISTRY.md", 30, "~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p))"],
  ["Q14", "fontes-legadas/brain/REGISTRY.md", 30, "O alvo vivo é ω(P_p) = O(polylog p)"],
  ["Q15", "fontes-legadas/brain/REGISTRY.md", 130, "ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos)"],
  ["Q16", "fontes-legadas/brain/REGISTRY.md", 130, "Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p)."],
  ["Q17", "fontes-legadas/brain/REGISTRY.md", 125, "Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p)"],
  ["Q18", "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md", 49, "**0 violações em 116 primos**"],
  ["Q19", "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md", 130, "**Precedência: a cadeia acima é literatura, não achado desta medição.**"],
  ["Q20", "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md", 173, "`n(p)` = menor não-resíduo quadrático, a cota inferior da §6."],
  ["Q21", "research/evidencias/n-menor-nao-residuo.js", 14, "// omega(P_p) >= n(p) — a cota inferior usada em MED-C081 secao 2 e secao 6."],
  ["Q22", "research/labs/ramsey-paley-clique/lab.md", 47, "mais fraca omega(P_p) = O(polylog p) continua INTOCADA"],
  ["Q23", "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md", 32, "que `OP-106` mediu **falsa por citação**"],
  ["Q24", "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md", 373, "1. **The Paley Clique Conjecture**: Is $\\omega(P_p) = O(\\log p)$?"],
  ["Q25", "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md", 376, "4. **Burgess improvement**: Can $\\sigma^* = O(p^{3/8+\\varepsilon})$ be proven using Burgess bounds?"],
  ["Q26", "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex", 146, "to be close to $2\\log_2 p$, the value expected of a random graph of the"],
  ["Q27", "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex", 857, "\\item \\textbf{Conditional} (assuming $\\omega(P_p) = O(\\log p)$):"],
  ["Q28", "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp", 1, "// m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹"],
  ["Q29", "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp", 21, "// Find cube root of unity: g^((p-1)/3) where g is non-residue"],
  ["Q30", "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp", 22, "i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1)g++;"],
  ["Q31", "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp", 110, "i64 z=2;while(powmod(z,(p-1)/2,p)!=p-1)z++;"],
  ["Q32", "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md", 29, "Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia."],
];
function main() {
  let falhas = 0;
  const shaVisto = {};
  for (const [id, arq, linha, trecho] of T) {
    const buf = fs.readFileSync(path.join(B, arq));
    shaVisto[arq] = crypto.createHash("sha256").update(buf).digest("hex");
    const linhas = buf.toString("utf8").split("\n");
    const ok = (linhas[linha - 1] || "").includes(trecho);
    const onde = linhas.map((l, i) => (l.includes(trecho) ? i + 1 : 0)).filter(Boolean);
    if (!ok) falhas++;
    console.log(`${id}\t${ok ? "OK" : "FALHOU"}\t${arq}:${linha}\tocorrencias_no_arquivo=${onde.join(",") || "0"}`);
  }
  console.log(`\ntrechos=${T.length} falhas=${falhas}`);
  console.log("\nsha256 (bytes brutos) das copias do bundle lidas:");
  for (const [a, s] of Object.entries(shaVisto)) console.log(`${s}  ${a}`);

  // Varredura de REGISTRY.md e RETRACTIONS.md (bundle) por afirmacoes sobre n(p).
  // Motor: JS RegExp nesta funcao; denominador: linhas de cada arquivo; controle positivo: o padrao
  // tem de casar REGISTRY l.130 (Q15), que sabidamente contem n(p).
  const re = /n\(p\)|n[aã]o.?res[ií]duo|nonresidue|non-residue|Ringrose|Vinogradov|menor n[aã]o/i;
  for (const arq of ["fontes-legadas/brain/REGISTRY.md", "fontes-legadas/brain/.research/RETRACTIONS.md"]) {
    const linhas = fs.readFileSync(path.join(B, arq), "utf8").split("\n");
    const hits = linhas.map((l, i) => (re.test(l) ? i + 1 : 0)).filter(Boolean);
    console.log(`\nvarredura ${arq}: ${linhas.length} linhas, regex ${re}, linhas com hit = [${hits.join(",")}]`);
  }
  const ctrl = fs.readFileSync(path.join(B, "fontes-legadas/brain/REGISTRY.md"), "utf8").split("\n")[129];
  console.log(`controle positivo (REGISTRY l.130 casa o regex): ${re.test(ctrl) ? "PASSOU" : "FALHOU"}`);
  process.exitCode = falhas ? 1 : 0;

}

module.exports = { T, main };

if (require.main === module) main();

## research/tarefas/T-230/outbox/codigo/medir-t230.js

#!/usr/bin/env node
// research-meta
// id: T-230-medir-regressao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// Regressao de T-230 (OP-880): roda a versao congelada e a candidata de portao-precedencia.js
// sobre a MESMA entrada, no mesmo processo, e lista todo hit que some ou aparece.
//   node medir-t230.js consulta2 <congelado.js> <candidato.js> <raizes.txt> <saida.json>
//   node medir-t230.js varredura <congelado.js> <candidato.js> <termos.txt> <saida.json>
//   node medir-t230.js lista <congelado.js> <candidato.js> <termos.txt> <saida.json> <raizes.txt>
// consulta2: termos da consulta 2 de T-225 (fontes-t225/portao/COMANDOS.md), raizes do arquivo.
// varredura: universo = todo .md/.txt/.tex UTF-8 estrito de fontes-legadas/ (regra de
// T-216/outbox/codigo/varredura.js), termos do arquivo (um por linha).
// Raiz do projeto: 5 niveis acima deste arquivo (research/tarefas/T-230/outbox/codigo).
// Classificacao de hit perdido (pre-registrada no item 7 da montagem): "atravessa comparador"
// se, apagando os tokens de comparador da linha normalizada pelo candidato, o termo volta a
// casar por fronteira de token; senao "NAO EXPLICADA".
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { TextDecoder } = require("node:util");

const ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const TERMOS_CONSULTA2 = ["Jacobsthal", "zero-free", "zero livre", "livre de zeros", "7/8", "Chowla", "Liouville", "Poisson-Dirichlet", "Dickman", "Pomerance", "Landau-Siegel", "σ > 1/2", "\\sigma > 1/2", "quasi-Riemann", "Vinogradov", "Korobov"];
const COMPARADOR = /^[<>=≤≥≠≮≯≰≱]$/;
// Pos-OP-896: classe do termo pela consulta publicada pelo candidato (campo `casamento`, quando existe).

function universoLegado(root = ROOT) {
  const arquivos = [], naoUtf8 = [];
  (function visitar(rel) {
    const abs = path.join(root, rel), st = fs.lstatSync(abs);
    if (st.isSymbolicLink()) return;
    if (st.isDirectory()) { for (const n of fs.readdirSync(abs).sort()) visitar(path.posix.join(rel, n)); return; }
    if (!st.isFile() || !/\.(md|txt|tex)$/i.test(rel)) return;
    try { new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(abs)); arquivos.push(rel); } catch { naoUtf8.push(rel); }
  })("fontes-legadas");
  return { arquivos, naoUtf8 };
}

const chave = (h) => `${h.termo}\u0000${h.arquivo}\u0000${h.linha}`;
const porTermo = (termos, hits) => { const o = Object.fromEntries(termos.map((t) => [t, 0])); for (const h of hits) o[h.termo] += 1; return o; };

function comparar(congelado, candidato, termos, raizes, root = ROOT) {
  const A = require(path.resolve(congelado)), B = require(path.resolve(candidato));
  const ra = A.buscar({ termos, raizes, maxHits: Infinity, projectRoot: root });
  const rb = B.buscar({ termos, raizes, maxHits: Infinity, projectRoot: root });
  const ka = new Map(ra.hits.map((h) => [chave(h), h])), kb = new Map(rb.hits.map((h) => [chave(h), h]));
  const efetivaB = Object.fromEntries(rb.consultas.map((q) => [q.original, q.efetiva]));
  const perdidos = [...ka.entries()].filter(([k]) => !kb.has(k)).map(([, h]) => {
    const linhaB = B.normalizar(h.trecho);
    const semComparador = linhaB.split(" ").filter((t) => !COMPARADOR.test(t)).join(" ");
    const termoTemComparador = efetivaB[h.termo].split(" ").some((t) => COMPARADOR.test(t));
    const classe = termoTemComparador ? "termo com comparador" : (` ${semComparador} `.includes(` ${efetivaB[h.termo]} `) ? "atravessa comparador" : "NAO EXPLICADA");
    return { ...h, classe, linha_normalizada_candidato: linhaB };
  });
  const ganhos = [...kb.entries()].filter(([k]) => !ka.has(k)).map(([, h]) => h);
  const sobram = rb.hits.filter((h) => efetivaB[h.termo].split(" ").some((t) => COMPARADOR.test(t)));
  return {
    raiz: root, termos, arquivos_varridos: { congelado: ra.arquivos_varridos, candidato: rb.arquivos_varridos },
    consultas: termos.map((t, i) => ({ original: t, efetiva_congelado: ra.consultas[i].efetiva, efetiva_candidato: rb.consultas[i].efetiva })),
    total_hits: { congelado: ra.total_hits, candidato: rb.total_hits },
    por_termo: { congelado: porTermo(termos, ra.hits), candidato: porTermo(termos, rb.hits) },
    perdidos_por_classe: perdidos.reduce((o, h) => ({ ...o, [h.classe]: (o[h.classe] || 0) + 1 }), {}),
    perdidos, ganhos, hits_candidato_de_termo_com_comparador: sobram,
  };
}

function main(argv = process.argv.slice(2)) {
  const [modo, congelado, candidato, lista, saida] = argv;
  let r;
  if (modo === "consulta2") {
    const raizes = [...fs.readFileSync(lista, "utf8").matchAll(/--em\s+(\S+)/g)].map((m) => m[1]);
    r = { modo, raizes, ...comparar(congelado, candidato, TERMOS_CONSULTA2, raizes) };
  } else if (modo === "lista") {
    // RC-T-230 achado 1: termos (um por linha em <lista>) sobre as raizes da consulta 2 de T-225;
    // o 6o argumento e o arquivo de raizes.
    const termos = fs.readFileSync(lista, "utf8").split(/\r?\n/).filter((l) => l.length);
    const raizes = [...fs.readFileSync(argv[5], "utf8").matchAll(/--em\s+(\S+)/g)].map((m) => m[1]);
    r = { modo, raizes, ...comparar(congelado, candidato, termos, raizes) };
  } else if (modo === "varredura") {
    const termos = fs.readFileSync(lista, "utf8").split(/\r?\n/).filter((l) => l.length);
    const { arquivos, naoUtf8 } = universoLegado();
    r = { modo, nao_utf8: naoUtf8, ...comparar(congelado, candidato, termos, arquivos) };
  } else throw new Error("uso: medir-t230.js consulta2|varredura|lista <congelado> <candidato> <lista> <saida.json>");
  fs.writeFileSync(saida, `${JSON.stringify(r, null, 1)}\n`);
  process.stdout.write(`${modo}: arquivos ${r.arquivos_varridos.congelado}/${r.arquivos_varridos.candidato}, hits ${r.total_hits.congelado} -> ${r.total_hits.candidato}, perdidos ${r.perdidos.length} ${JSON.stringify(r.perdidos_por_classe)}, ganhos ${r.ganhos.length}\n`);
  return r;
}

if (require.main === module) main();

module.exports = { comparar, universoLegado, main, TERMOS_CONSULTA2 };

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

## fontes-t225/SHA256SUMS-repo.txt

86acd6533b5d129e0549cd84ecde65e48f54d044966f6e81b9cd6938f255a6fa *excertos/003a.excerto.txt
a6c32ea22ff0323457dd24e95dcab00e55606156b2d1c0ff22e841f045a88e8e *excertos/003b.excerto.txt
0dd508b676d21a493608621b22469195ed4262326ec0b14ec3a00ee09ee932f2 *excertos/003c.integral-colapsado.txt
53b407ae4ef5465e1137770751e8d06558a7bdacfffe7fd2fb2c3737eb3b6111 *excertos/007a.excerto.txt
e1e13786e18f4341d11819ad440bf2780e4cb25f7b2769d25d3f71a7df6fffeb *excertos/011a.excerto.txt
cf5be711405619a6d08831a72945c70ceef0b6145ce4e903d6a6f8fbd8a40be9 *excertos/011b.excerto.txt
c39d823de9899b64c34f510fae6f4eff0c54296c97aa17419e10c5a9d1da5cd3 *excertos/011c.excerto.txt
a492a0307a7bbb728ce4ea24d6297eafc60b0362dfcc2141ae2983aad69f0cd7 *excertos/012a.excerto.txt
291e9a1193047b5a11bd2db7298a2e4939e7eed8cda1fb9e03f99a3ac3c4e586 *excertos/021a.excerto.txt
5348becebd4f62a3ac895baa996dcd858a8f509d85d9f5909587934c9fe7c7f2 *excertos/026a.integral-colapsado.txt
50b57907e2cb82713e0903841a8d70128bd24fc90244531a02cf02b00066745c *integral/003a.layout.txt
932d7186623d5e9caab652853ae3de57c3be8619431649aa5459efa3e0a6fd19 *integral/003b.layout.txt
f20fe26419e26b2ed6a10c6dbf2801ad83b07b08ee26e472d18225532453fe6a *integral/003c.layout.txt
428073efa07b2c33681b203d44c01f741434a076924957078ee8a0a490fb60ae *integral/007a.layout.txt
652ea7854a721706a6d2ef698b0cd9610734e642da42a6be5f1845828d3f89f9 *integral/011a.layout.txt
5282eb6e868787fab8f27c83028395ee0ce0183195cb6e5a2b5c3251d65efc9b *integral/011b.layout.txt
de4eaa73779c2ac70b3360e39692d0a2217f535a8c860492f2e34857bfc80a71 *integral/011c.layout.txt
ffdf7ee0041a4a1f8fce48f85318be59eeb720e278c82e0a764bc7957635a326 *integral/012a.layout.txt
c441498080c88af78049d1962bb5835f3ed55c006b6681c57858cb02e375969e *integral/021a.layout.txt
f0c9d3261b6847216f72626edce09b6e1baf93e3656a9424833a3f40ffe63dfe *integral/026a.layout.txt
41e52ed718260e6feb1db218f8e97287e703cb63c6f16e6c36f5563e6e2395ce *lean-docs/003.md
0ad2938aa412b0521890c05327e30567c815e781a9381b8c5ede9bf0553d3397 *lean-docs/007.md
8d35d76e45f9ce263f96f9b8f5560330ca73f3eba93a08d7c6060dfed1758bcb *lean-docs/012.md
506a0d11753aa56926eb456406fcf975c17c0e604c3248c2500485825860f7a6 *lean-docs/021.md
f75ae21800250eb70265e6e2e77a59f6d54513b9494b9ad7488de2d3574b3959 *lean-docs/026.md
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
62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd *CONTENTS-familias.txt
5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd *README-openai-math.md
43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c *formalization-extrato.yaml

## fontes-t225/git/brain-README.md

# Projeto de Pesquisa: Teoria Analítica e Computacional dos Números Primos
*(Laboratório de Matemática Computacional — Maio 2026)*

## Resumo Executivo
Este repositório documenta um esforço de pesquisa independente, sistemático e de larga escala focado na interface entre Teoria dos Números, Criptografia e Física Computacional. O projeto estabelece a formulação rigorosa da **Geometria Primorial**, traduzindo propriedades teóricas de hiperespaços (como o Teorema Chinês do Resto e Matrizes de Cayley) em arquiteturas de computação de altíssimo desempenho. 

Atualmente, a pesquisa bifurca-se em **6 objetivos centrais**, mantendo **8 frentes ativas de investigação teórica**. O projeto acumula mais de 100 experimentações empíricas em linguagens nativas de alto desempenho e rotinas massivamente paralelizáveis. A integridade científica é governada por um rígido protocolo de avaliação "Red Team", que filtra rigorosamente artefatos probabilísticos.

---

## Estrutura do Diretório (Atualizada)

```text
obsidian/brain/
├── README.md                      ← Este documento
├── REGISTRY.md                    ← ⭐ Single Source of Truth (Claims, Fronteiras, Retratações)
├── descobertas/PESQUISA.md               ← Documento mestre de descobertas das frentes ativas
├── ROADMAP.md                     ← Roadmap de desenvolvimento a longo prazo
├── catalogo_tecnicas.md           ← Fundamentos de técnicas teóricas e hardware
├── codigo/                        ← Código-fonte referenciado e validado (507 arquivos)
├── concluidas/                    ← Pesquisas encerradas (Coord. Primoriais, Motor Binário, etc.)
├── descobertas/                   ← Descobertas catalogadas
├── fronteiras/                    ← Frentes de pesquisa ativas (F-01..F-14)
├── objetivos/                     ← Projetos estruturais consolidados (Obj 1 a 6)
│   ├── obj_1_geracao_primos/      ← Crivos determinísticos de altíssimo desempenho
│   ├── obj_2_verificacao_primalidade/ ← Algoritmos preditivos CRT O(1)
│   ├── obj_3_fatoracao_semiprimos/← Fatoradores híbridos CPU/GPU
│   ├── obj_4_ecdlp_curvas/        ← Criptoanálise em secp256k1 e Puzzle 135
│   ├── obj_5_fisica_termodinamica/← Correlação primos ↔ física fundamental
│   └── obj_6_riemann_hypothesis/  ← Framework formal da Primorial Dilation (RH)
├── pesquisas/                     ← Frentes ativas de validação experimental e laboratórios
│   ├── complexidade_np_bacias_crt/
│   ├── ponte_mat_cs/              
│   ├── primos_curva_eliptica/     
│   ├── primos_gaps/               
│   ├── teoria_rh/                 
│   └── uniformidade_tensorial_vaughan/
└── shared/                        ← Bibliotecas comuns, teorias fundacionais e referências
    ├── teorias/                   ← 39 documentos canônicos (Evergreen)
    ├── algoritmos/                ← Algoritmos validados
    └── referencias/               ← Literatura externa (papers, bibliografias)
```

---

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

---

## 🏆 Benchmarks e Recordes Computacionais

*(Hardware de Referência: CPU Intel i5-13420H 12-threads, NVIDIA RTX 3050. Testes realizados em ambiente otimizado OMP C/C++ usando `best-of-5`).*

### 1. Geração de Primos (Domínios de 5 a 15 Terabytes)
Comparativo absoluto de extração primorial (Obj 1) contra o estado da arte (`primesieve` 12.4 compilado de fonte com as mesmas flags `-O3 -march=native -mavx2 -fopenmp`).

**A Fronteira de 5T ($5 \times 10^{12}$):**
| Algoritmo                              | Melhor Tempo | **vs Primesieve**          |
| -------------------------------------- | ------------ | -------------------------- |
| 🥇 **WaveBitCayleyFusion**             | **191.480s** | **0.72× 🏆🏆 (REI DO 5T)** |
| **SpokeBitElevationFrac (Monolítico)** | 198.009s     | **0.74× 🏆 (ESMAGA PS)**   |
| **SpokeBitElevationFracV3 (Janela)**   | 252.833s     | **0.95× 🏆 (VENCE PS)**    |
| Primesieve (Referência)                | 267.124s     | 1.00×                      |

**A Barreira dos 10T ($10 \times 10^{12}$) — Onde o Primesieve Vence:**
*Demonstração de resiliência suprema do estado da arte na gestão de memória.*
| Algoritmo                              | Melhor Tempo | **vs Primesieve**  |
| -------------------------------------- | ------------ | ------------------ |
| 🥇 **Primesieve (Referência)**         | **430.736s** | **1.00× (VENCEU)** |
| **WaveBitCayleyFusion**                | 438.843s     | 1.02×              |
| **SpokeBitElevationFrac (Monolítico)** | 452.413s     | 1.05×              |
| **SpokeBitElevationFracV3 (Janela)**   | 472.431s     | 1.10×              |

> **O Retorno do Rei:** Honrando o Protocolo Red Team, assumimos que na barreira dos 10 Terabytes o motor industrial do `primesieve` retoma a liderança absoluta. Enquanto as nossas arquiteturas Cayley e SpokeBit começam a ser severamente penalizadas pelo gargalo do barramento de RAM/L3 na movimentação de matrizes colossais em memória, o *primesieve* escala de forma assombrosa mantendo uma coesão térmica inquebrável, fechando a prova em formidáveis 430 segundos.

**O Crossover Híbrido Extremo (10T vs 15T):**
*A inversão de eficiência onde a roda gigante (510510) aniquila a roda clássica em 15T.*
| Algoritmo                     | Roda Primorial | 10T ($10 \times 10^{12}$) | 15T ($15 \times 10^{12}$) |
| ----------------------------- | -------------- | ------------------------- | ------------------------- |
| 🥇 **WaveBitCayleyFusion**    | 30030          | **550.43s**               | 740.29s                   |
| 🥇 **WaveBitCayleyFusion V2** | 510510         | 579.60s                   | **698.65s (Vencedor)**    |

### 2. Criptoanálise ECDLP (Bitcoin Puzzles)
Quebras documentadas dos desafios reais de secp256k1 (Obj 4) baseadas nas arquiteturas do *Aetheris Kangaroo* (V30–V49).

| Puzzle    | Motor                 | Arquitetura / Pipeline                  | Tempo Real        | Velocidade / Situação    |
| --------- | --------------------- | --------------------------------------- | ----------------- | ------------------------ |
| **45-bit**| **V45** Kangaroo      | Tensor GPU / Batch Inversion            | **7s**            | 21.0M j/s (🔑 Recuperada)|
| **45-bit**| **V47** Elev. Cúbica  | Peneira Algébrica CRT O(N/P) GPU        | **30s**           | 11.6B eq/s (🔑 Full)     |
| **66-bit**| **V30** Kangaroo      | Kangaroo Batch_Inv (K=64)               | **245s** (~4 min) | 🥇 Vencedor Absoluto     |

### 3. Fatoração de Semi-Primos (RSA)
Ataques focados no Método de Fermat usando geometria primorial, superando o motor clássico *YAFU* em alvos enviesados (Obj 3). Alvo de **39 dígitos** e 100M iterações.

| Motor                           | Base Primorial       | Tempo Puro Execução | Aceleração vs YAFU |
| ------------------------------- | -------------------- | ------------------- | ------------------ |
| **YAFU (Estado da Arte)**       | —                    | 0.044s              | 1×                 |
| **Torus V32 (Ataque GPU)**      | **$P_7\#$ (510510)** | **0.004s**          | **11× Superior**   |
| **CRT Paralelo OMP (CPU Zero-Mem)** | **$P_9\#$ (3.2B)**   | **0.023s**          | **1.9× Superior**  |

---

## Resumo das Pesquisas Ativas (Frentes A-H)
As áreas de vanguarda não consolidadas em objetivos fixos decorrem na pasta `pesquisas/`, cobrindo as seguintes frentes em 2026:

| Frente | Tema e Foco Analítico | Código Relevante |
|:------:|-----------------------|------------------|
| **A** | **Uniformidade Tensorial ($C_k = O(k \log k)$)**: Cadeia fechada da identidade algébrica usando Vaughan, Large Sieve e modelos Gaussianos. | `codigo/large_sieve_primorial.cpp`<br>`codigo/quarto_momento_prova.cpp` |
| **B** | **Curvas Elípticas CM**: Lei universal do Ressonador. Artigo formal em redação. | `codigo/np_cm_transition.cpp`<br>`codigo/funcao_L.cpp`<br>`codigo/schoof.js` |
| **C** | **Transição de Fase NP**: Delimitação de barreiras SAT→UNSAT em cascatas CRT. | `codigo/analise_z2.py`<br>`codigo/orquestrador_transicao_fase.py` |
| **D** | **Bitcoin Puzzle 135**: Desenvolvimento intenso de pipelines criptográficos massivos (V56). | `codigo/v45_kangaroo_ultimate_135.cu`<br>`codigo/v43_puzzle135_spokebit_blocks.cu` |
| **E** | **Coordenadas Primoriais**: Framework mestre com 58 resultados empíricos que sustenta os motores das Frentes A e C. | `codigo/crt_generator_v3.c`<br>`codigo/cramer_crt.cpp` |
| **F** | **Ponte Matemática ↔ Ciência da Computação**: Auditoria das relações Riemannianas baseada no uso de zeros explícitos e avaliação estrita de dualidades. | `codigo/termometro_m2.cpp`<br>`codigo/red_team_rh.cpp` |
| **F+H**| **Duplicação de Selberg e Zeros GUE**: Exploração do termômetro de flutuação e distribuição em escada quântica. | `codigo/weil_w0_v4.cpp`<br>`codigo/duplicacao_final.cpp` |
| **G** | **Motor Binário & Primos Gaps**: Escalonamento de bacias no processamento analítico com uso de limites elásticos da modularidade. | `codigo/ressonador_gaps.cpp`<br>`codigo/solver_bs_multi.py` |
| **H** | **Teoria RH Avançada**: Extensão prática do Objetivo 6 abordando limites termodinâmicos e de dispersão sob o "gap de circularidade". | `codigo/validacao_forte_rh.cpp`<br>`codigo/sonda_rh_ultra.cpp` |

> **Consultar `descobertas/PESQUISA.md` para visualizar as métricas cruzadas, deduções pontuais e erratas de falseabilidade ("Red Team") destas frentes de investigação.**

---

## Referências e Bibliografia Acadêmica de Suporte

A validade da modelagem desta pesquisa assenta nos limiares estabelecidos pela literatura fundamental em Teoria Analítica dos Números e correlações modernas com a Física. Documentação complementar pode ser encontrada em: [`shared/referencias/referencias.md`](shared/referencias/referencias.md).

* **Hardy, G. H. & Wright, E. M.** — *An Introduction to the Theory of Numbers*. (Limites de Mertens, Função de Euler $\varphi$).
* **Bober, J., Goldmakher, L., Granville, A., & Koukoulopoulos, D. (2018)**. *The distribution of the maximum of character sums*. JEMS. (Referência principal para Frente A — Caudas Duplamente Exponenciais).
* **Lamzouri, Y. (2023)**. *Extreme values of L(1, $\chi$)*. Math. Ann. (TCL para somas de caracteres e termodinâmica extrema do $C_k$).
* **Harper, A. J. (2020)**. *Better than squareroot cancellation for random multiplicative functions*. (Fundamento para a supressão $O(k \log k)$ da Frente A).
* **Kowalski, E. & Sawin, W. (2016)**. *Kloosterman paths and the shape of exponential sums*. (Independência Gaussiana Re/Im na Equação do Large Sieve).
* **Julia, B. (1990)** / **Spector, D. (1990)**. *Statistical mechanics of number theory* (Gás de Primon). Corrobora o postulado do Horizonte de Eventos da Frente F.

---

## 📄 Acervo de Preprints e Artigos (LaTeX / MD)

Os artigos e preprints vivem em `obsidian/artigos/` (fora do brain, pois são **consumidores** do conhecimento, não produtores). Consulte o índice completo em [`../artigos/INDEX.md`](../artigos/INDEX.md).

### Referentes aos Objetivos Principais
* **[01] Verificação de Primalidade O(1):** `../artigos/01_primality_verification/`
* **[02] Crivos SpokeBit (Geração Massiva):** `../artigos/02_spokebit_cascade/`
* **[03] Criptoanálise Primorial (RSA/ECDLP):** `../artigos/03_primorial_cryptanalysis/`
* **[04] Termodinâmica do Gás de Primon:** `../artigos/04_primon_thermodynamics/`
* **[05] Restrição Geométrica (Hipótese de Riemann):** `../artigos/05_riemann_geometric_constraint/`

### Referentes às Frentes Ativas (2026)
* **Frente A (Uniformidade Tensorial):** `../artigos/06_tensorial_uniformity/`
* **Frente B (Curvas CM e Ressonador):** `../artigos/extras/` + `pesquisas/primos_curva_eliptica/`
* **Frente C (Complexidade NP / Bacias CRT):** `../artigos/extras/bacias_compostas_crt/`
* **Frente E (Coordenadas Primoriais):** `../artigos/coordenadas_primoriais/`
* **Frente F+H (Duplicação Selberg):** `../artigos/07_selberg_duplication/`
* **Frente G (Piso de Dispersão / Gaps):** `../artigos/08_piso_dispersao/` *(RETRATADO)*

---

## Integridade Científica: O Protocolo "Red Team" e as Retratações Formais
O processo de formulação desta pesquisa obedece a um rigor interno absoluto onde as heurísticas empíricas devem sobreviver a testes adversariais rigorosos. Nós publicamos abertamente os métodos que falharam sob estresse estatístico para evitar viés de confirmação (*cherry-picking*). 

A taxa de sobrevivência dos modelos criados é de apenas **23%** (8 postulados validados de 35 testados).

### ⚠️ Retratações e Erratas (Ciência Verdadeira)
| # | Afirmação Original (Teoria Inicial) | Retratação / Correção Bruta |
|---|-------------------------------------|-----------------------------|
| 1 | "$\delta > 0$ é viés de seleção" | $\delta_{\text{seleção}}$ é exatamente $0$. O suposto viés era apenas um erro na função `floor()` acoplado com paridade ímpar. |
| 2 | "Conjectura: $\delta \to 0 \implies$ Modelo de Cramér" | Afirmação incorreta. $\delta \to 0$ é um passo trivial decorrente do limite matemático base; não implica a randomização de Cramér. |
| 3 | "CLT $\implies$ Limite Cota $\implies$ Hipótese de Riemann" | Tese refutada. O ruído $\pi(x) - \text{li}(x)$ é primariamente dominado pelas ressonâncias dos zeros, e não derivado estritamente do CLT (Teorema Central do Limite). |
| 4 | "$C_k = O(k)$ como afirmação forte tensorial" | Correção: O ruído crescia via $\beta = 1.38 \implies O(k^{1.4})$. O verdadeiro comportamento é mais brando e instável: oscila como $O(k \log k)$. |
| 5 | "Coordenadas Multiplicativas aceleram Independência em 67×" | **99.8% do efeito** era falso positivo (artefato crasso de discretização das funções). |
| 6 | "Aceleração obteve 5.38M primos filtrados nos primeiros $10^{12}$" | Contagem inválida devido a sobreposição CRT local. O valor correto e revisado foi **3.62M**. |
| 7 | "Os Gaps dos Primos obedecem distribuição estrita do tipo GUE" | O termo global $\Sigma^2(L)$ cresce de forma linear e não logarítmica (violando GUE). Mistura de ruído de Poisson com o fator $S_2$. |

Este modelo documentacional garante que apenas o código funcional, verificável e replicável transacione da teoria abstrata para a engenharia algorítmica documentada neste `README.md`.

*(Laboratório de Matemática Computacional mantido e revisado por Guilherme Farias Lima, Maio de 2026).*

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

## fontes-t225/openai-math/lean-docs/007.md

# Ordinary two-point correlations and the corrected Elliott conjecture

The following describes the scope of the Lean formalization related to the following accompanying paper(s):

- [Ordinary two-point correlations of multiplicative functions](../../preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/final.pdf)

## Scope

The formalization proves ordinary two-point cancellation for multiplicative functions. For the Liouville function on every fixed pair of nonproportional affine forms, the correlation sum up to $X$ is $O(X/(\log X)^c)$ for an absolute $c>0$, with the implied constant depending on the forms.

For two one-bounded multiplicative functions, if at least one is uniformly nonpretentious against all Dirichlet-character twists with frequency $|t|\le N$, then their shifted and nonproportional affine correlation sums divided by $N$ tend to zero. These are ordinary averages, with no logarithmic averaging.

## Comparator links

| Result | Comparator statement |
| --- | --- |
| Ordinary Elliott cancellation under uniform nonpretentiousness | [OrdinaryElliott.lean](../ComparatorChallenges/OrdinaryElliott.lean) |
| Ordinary Liouville and multiplicative two-point correlations | [OrdinaryTwoPointCorrelations.lean](../ComparatorChallenges/OrdinaryTwoPointCorrelations.lean) |

## fontes-t225/openai-math/lean-docs/012.md

# Independent largest prime factors of consecutive integers

The following describes the scope of the Lean formalization related to the following accompanying paper(s):

- [The joint Dickman law for consecutive integers](../../preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf)

## Scope

Let $P^+(n)$ be the largest prime factor of $n$. The formalization proves the joint Dickman law in ordinary natural density: for every $0<a,b<1$, the density of integers satisfying $P^+(n)\le n^a$ and $P^+(n+1)\le n^b$ tends to $\rho(1/a)\rho(1/b)$, where $\rho$ is the Dickman function.

It also proves that each of the orderings $P^+(n)<P^+(n+1)$ and $P^+(n+1)<P^+(n)$ has natural density $1/2$.

## Comparator links

| Result | Comparator statement |
| --- | --- |
| Joint Dickman law and equal ordering densities for consecutive integers | [JointDickman.lean](../ComparatorChallenges/JointDickman.lean) |

## fontes-t225/openai-math/lean-docs/021.md

# A quadratic bound for Jacobsthal’s function

The following describes the scope of the Lean formalization related to the following accompanying paper(s):

- [A quadratic bound for Jacobsthal's function](../../preprints/A-quadratic-bound-for-Jacobsthals-function-September-25-2026/paper.pdf)

## Scope

Let $h(k)$ be the least interval length that guarantees an integer coprime to any prescribed positive modulus with at most $k$ distinct prime factors. The formalization proves the paper's strengthened Jacobsthal bound $h(k)\le Ck^2/(\log\log(3k))^2$ for one absolute $C>0$ and every $k\ge1$. Intervals may begin at any signed integer. The earlier quadratic bound is also retained as a separate statement; the optimal order of growth is not determined.

## Comparator links

| Result | Comparator statement |
| --- | --- |
| Quadratic Jacobsthal bound | [Jacobsthal.lean](../ComparatorChallenges/Jacobsthal.lean) |
| Jacobsthal bound with an iterated-logarithm saving | [JacobsthalImproved.lean](../ComparatorChallenges/JacobsthalImproved.lean) |

## fontes-t225/openai-math/lean-docs/026.md

# Positive lower density of large prime gaps

The following describes the scope of the Lean formalization related to the following accompanying paper(s):

- [Positive lower density of large prime gaps](../../preprints/Positive-lower-density-of-large-prime-gaps-September-25-2026/main.pdf)

## Scope

The formalized supplement proves that the indices $n$ for which $p_n/n<p_{n+1}/(n+1)$ have positive lower asymptotic density, where $p_n$ is the $n$th prime. Thus the normalized prime sequence has a positive-density set of increases. This is the prime-ratio corollary associated with the paper's theorem on a positive lower density of large prime gaps.

## Comparator links

| Result | Comparator statement |
| --- | --- |
| Positive lower density of prime-ratio increases | [PrimeGaps.lean](../ComparatorChallenges/PrimeGaps.lean) |

## fontes-t225/openai-math/comparator/DirichletSevenEighths.lean

import Mathlib

namespace OAI

namespace DirichletCharacter
open scoped _root_.DirichletCharacter

theorem LFunction_ne_zero_of_seven_eighths_lt_re
    {q : ℕ} [NeZero q] (χ : DirichletCharacter ℂ q) {s : ℂ}
    (hs : (7 / 8 : ℝ) < s.re) (hpole : ¬ (χ = 1 ∧ s = 1)) :
    _root_.DirichletCharacter.LFunction χ s ≠ 0 := by
  sorry

end DirichletCharacter

end OAI

## fontes-t225/openai-math/comparator/HeckeSevenEighths.lean

import Mathlib

namespace OAI

noncomputable section
open Filter Asymptotics Set MeasureTheory
open scoped Topology BigOperators

namespace SevenEighths.ThetaProduct

theorem rapid_product_sub (f g : ℝ → ℂ) (a b : ℂ)
    (hf : ∀ r : ℝ, (fun x => f x - a) =O[atTop] (fun x : ℝ => x ^ r))
    (hg : ∀ r : ℝ, (fun x => g x - b) =O[atTop] (fun x : ℝ => x ^ r))
    (r : ℝ) :
    (fun x => f x * g x - a * b) =O[atTop] (fun x : ℝ => x ^ r) := by
  have hg0 : g =O[atTop] (fun _ : ℝ => (1 : ℝ)) := by
    have hc : (fun _ : ℝ => b) =O[atTop] (fun x : ℝ => x ^ (0 : ℝ)) := by
      simpa using (isBigO_const_one ℝ b (atTop : Filter ℝ))
    have h := (hg 0).add hc
    simpa using h
  have h₁ := (hf r).mul hg0
  have h₂ := (hg r).const_mul_left a
  have hid : (fun x => f x * g x - a * b) =
      fun x => (f x - a) * g x + a * (g x - b) := by
    funext x
    ring
  rw [hid]
  have h₁' : (fun x => (f x - a) * g x) =O[atTop] (fun x : ℝ => x ^ r) := by
    simpa using h₁
  exact h₁'.add h₂

def product (P Q : WeakFEPair ℂ)
    (hPf : ContinuousOn P.f (Ioi 0)) (hPg : ContinuousOn P.g (Ioi 0))
    (hQf : ContinuousOn Q.f (Ioi 0)) (hQg : ContinuousOn Q.g (Ioi 0)) :
    WeakFEPair ℂ where
  f := fun x => P.f x * Q.f x
  g := fun x => P.g x * Q.g x
  k := P.k + Q.k
  ε := P.ε * Q.ε
  f₀ := P.f₀ * Q.f₀
  g₀ := P.g₀ * Q.g₀
  hf_int := (hPf.mul hQf).locallyIntegrableOn measurableSet_Ioi
  hg_int := (hPg.mul hQg).locallyIntegrableOn measurableSet_Ioi
  hk := add_pos P.hk Q.hk
  hε := mul_ne_zero P.hε Q.hε
  h_feq x hx := by
    rw [P.h_feq x hx, Q.h_feq x hx, Real.rpow_add hx]
    simp only [smul_eq_mul, Complex.ofReal_mul]
    ring
  hf_top := rapid_product_sub P.f Q.f P.f₀ Q.f₀ P.hf_top Q.hf_top
  hg_top := rapid_product_sub P.g Q.g P.g₀ Q.g₀ P.hg_top Q.hg_top

theorem rapid_rescale (f : ℝ → ℂ) (a : ℂ)
    (hf : ∀ r : ℝ, (fun x => f x - a) =O[atTop] (fun x : ℝ => x ^ r))
    {u : ℝ} (hu : 0 < u) (r : ℝ) :
    (fun x => f (u * x) - a) =O[atTop] (fun x : ℝ => x ^ r) := by
  have ht : Tendsto (fun x : ℝ => u * x) atTop atTop :=
    (tendsto_const_mul_atTop_of_pos hu).2 tendsto_id
  have h := (hf r).comp_tendsto ht
  have heq : (fun x : ℝ => (u * x) ^ r) =ᶠ[atTop]
      (fun x : ℝ => u ^ r * x ^ r) := by
    filter_upwards [eventually_ge_atTop (0 : ℝ)] with x hx
    exact Real.mul_rpow hu.le hx
  exact h.trans (heq.isBigO.trans ((isBigO_refl (fun x : ℝ => x ^ r) atTop).const_mul_left _))

def rescale (P : WeakFEPair ℂ)
    (hPf : ContinuousOn P.f (Ioi 0)) (hPg : ContinuousOn P.g (Ioi 0))
    (u : ℝ) (hu : 0 < u) : WeakFEPair ℂ where
  f := fun x => P.f (u * x)
  g := fun x => P.g (u⁻¹ * x)
  k := P.k
  ε := P.ε * (u ^ (-P.k) : ℝ)
  f₀ := P.f₀
  g₀ := P.g₀
  hf_int := (hPf.comp (by fun_prop) (fun x hx => mul_pos hu hx)).locallyIntegrableOn
    measurableSet_Ioi
  hg_int := (hPg.comp (by fun_prop) (fun x hx => mul_pos (inv_pos.mpr hu) hx)).locallyIntegrableOn
    measurableSet_Ioi
  hk := P.hk
  hε := mul_ne_zero P.hε (Complex.ofReal_ne_zero.mpr (Real.rpow_pos_of_pos hu _).ne')
  h_feq x hx := by
    have heq : u * (1 / x) = 1 / (u⁻¹ * x) := by field_simp
    rw [heq, P.h_feq _ (mul_pos (inv_pos.mpr hu) hx),
      Real.mul_rpow (inv_pos.mpr hu).le hx.le, Real.inv_rpow hu.le,
      ← Real.rpow_neg hu.le]
    simp only [smul_eq_mul, Complex.ofReal_mul]
    ring
  hf_top := rapid_rescale P.f P.f₀ P.hf_top hu
  hg_top := rapid_rescale P.g P.g₀ P.hg_top (inv_pos.mpr hu)

def shiftedPair (a b : UnitAddCircle) : WeakFEPair ℂ :=
  product (HurwitzZeta.hurwitzEvenFEPair a) (HurwitzZeta.hurwitzEvenFEPair b)
    (Complex.continuous_ofReal.comp_continuousOn (HurwitzZeta.continuousOn_evenKernel a))
    (Complex.continuous_ofReal.comp_continuousOn (HurwitzZeta.continuousOn_cosKernel a))
    (Complex.continuous_ofReal.comp_continuousOn (HurwitzZeta.continuousOn_evenKernel b))
    (Complex.continuous_ofReal.comp_continuousOn (HurwitzZeta.continuousOn_cosKernel b))

@[simp] theorem shiftedPair_k (a b : UnitAddCircle) : (shiftedPair a b).k = 1 := by
  norm_num [shiftedPair, product, HurwitzZeta.hurwitzEvenFEPair]

@[simp] theorem shiftedPair_f (a b : UnitAddCircle) (t : ℝ) :
    (shiftedPair a b).f t =
      (HurwitzZeta.evenKernel a t : ℂ) * (HurwitzZeta.evenKernel b t : ℂ) := rfl

theorem shiftedPair_differentiableAt (a b : UnitAddCircle) {s : ℂ}
    (hs₀ : s ≠ 0) (hs₁ : s ≠ 1) :
    DifferentiableAt ℂ (shiftedPair a b).Λ s := by
  exact (shiftedPair a b).differentiableAt_Λ (Or.inl hs₀)
    (Or.inl (by simpa using hs₁))

def scaledEvenPair (a : UnitAddCircle) (u : ℝ) (hu : 0 < u) : WeakFEPair ℂ :=
  rescale (HurwitzZeta.hurwitzEvenFEPair a)
    (Complex.continuous_ofReal.comp_continuousOn (HurwitzZeta.continuousOn_evenKernel a))
    (Complex.continuous_ofReal.comp_continuousOn (HurwitzZeta.continuousOn_cosKernel a)) u hu

theorem scaledEvenPair_f_continuous (a : UnitAddCircle) (u : ℝ) (hu : 0 < u) :
    ContinuousOn (scaledEvenPair a u hu).f (Ioi 0) :=
  (Complex.continuous_ofReal.comp_continuousOn
    (HurwitzZeta.continuousOn_evenKernel a)).comp (by fun_prop)
      (fun x hx => mul_pos hu hx)

theorem scaledEvenPair_g_continuous (a : UnitAddCircle) (u : ℝ) (hu : 0 < u) :
    ContinuousOn (scaledEvenPair a u hu).g (Ioi 0) :=
  (Complex.continuous_ofReal.comp_continuousOn
    (HurwitzZeta.continuousOn_cosKernel a)).comp (by fun_prop)
      (fun x hx => mul_pos (inv_pos.mpr hu) hx)

def rectangularPair (a b : UnitAddCircle) (u v : ℝ) (hu : 0 < u) (hv : 0 < v) :
    WeakFEPair ℂ :=
  product (scaledEvenPair a u hu) (scaledEvenPair b v hv)
    (scaledEvenPair_f_continuous a u hu) (scaledEvenPair_g_continuous a u hu)
    (scaledEvenPair_f_continuous b v hv) (scaledEvenPair_g_continuous b v hv)

@[simp] theorem rectangularPair_k (a b : UnitAddCircle) (u v : ℝ)
    (hu : 0 < u) (hv : 0 < v) : (rectangularPair a b u v hu hv).k = 1 := by
  norm_num [rectangularPair, scaledEvenPair, rescale, product, HurwitzZeta.hurwitzEvenFEPair]

end SevenEighths.ThetaProduct

namespace SevenEighths.EisensteinTheta
open ThetaProduct

def xShift (a b L : ℝ) (e : Fin 2) : ℝ := (2 * a - b - L * e) / (2 * L)
def yShift (b L : ℝ) (e : Fin 2) : ℝ := (b + L * e) / (2 * L)

def parityPair (a b L : ℝ) (hL : 0 < L) (e : Fin 2) : WeakFEPair ℂ :=
  rectangularPair (xShift a b L e) (yShift b L e) (L ^ 2) (3 * L ^ 2)
    (sq_pos_of_pos hL) (mul_pos (by norm_num) (sq_pos_of_pos hL))

end SevenEighths.EisensteinTheta

namespace SevenEighths.HeckeTheta
open EisensteinTheta

theorem locallyIntegrableOn_sum {ι : Type*} (s : Finset ι)
    (f : ι → ℝ → ℂ) (hf : ∀ i ∈ s, LocallyIntegrableOn (f i) (Ioi 0)) :
    LocallyIntegrableOn (∑ i ∈ s, f i) (Ioi 0) := by
  exact Finset.sum_induction f (fun g => LocallyIntegrableOn g (Ioi 0))
    (fun _ _ => LocallyIntegrableOn.add) (locallyIntegrableOn_const 0) hf

def finitePair {ι : Type*} [Fintype ι] (P : ι → WeakFEPair ℂ)
    (hk : ∀ i, (P i).k = 1) (w : ι → ℂ) : WeakFEPair ℂ where
  f := ∑ i, w i • (P i).f
  g := ∑ i, (w i * (P i).ε) • (P i).g
  k := 1
  ε := 1
  f₀ := ∑ i, w i * (P i).f₀
  g₀ := ∑ i, w i * (P i).ε * (P i).g₀
  hf_int := locallyIntegrableOn_sum Finset.univ _
    (fun i _ => (P i).hf_int.smul (w i))
  hg_int := locallyIntegrableOn_sum Finset.univ _
    (fun i _ => (P i).hg_int.smul (w i * (P i).ε))
  hk := by norm_num
  hε := one_ne_zero
  h_feq x hx := by
    simp only [Finset.sum_apply, Pi.smul_apply, smul_eq_mul, one_mul]
    rw [Finset.mul_sum]
    apply Finset.sum_congr rfl
    intro i _
    rw [(P i).h_feq x hx, hk i]
    simp only [smul_eq_mul]
    ring
  hf_top r := by
    have h := Asymptotics.IsBigO.fun_sum (s := Finset.univ)
      (fun i _ => ((P i).hf_top r).const_mul_left (w i))
    simpa only [Finset.sum_apply, Pi.smul_apply, smul_eq_mul, ← Finset.sum_sub_distrib,
      mul_sub] using h
  hg_top r := by
    have h := Asymptotics.IsBigO.fun_sum (s := Finset.univ)
      (fun i _ => ((P i).hg_top r).const_mul_left (w i * (P i).ε))
    simpa only [Finset.sum_apply, Pi.smul_apply, smul_eq_mul, ← Finset.sum_sub_distrib,
      mul_sub] using h

def pair {N : ℕ} [NeZero N] (w : Fin N × Fin N → ℂ) : WeakFEPair ℂ :=
  finitePair (fun p : (Fin N × Fin N) × Fin 2 =>
    parityPair p.1.1 p.1.2 N (Nat.cast_pos.mpr (NeZero.pos N)) p.2)
    (fun _ => ThetaProduct.rectangularPair_k ..) (fun p => w p.1)

def completed {N : ℕ} [NeZero N] (w : Fin N × Fin N → ℂ) : ℂ → ℂ := (pair w).Λ

def latticeL {N : ℕ} [NeZero N] (w : Fin N × Fin N → ℂ) (s : ℂ) : ℂ :=
  (Real.pi : ℂ) ^ s * (Complex.Gamma s)⁻¹ * completed w s

end SevenEighths.HeckeTheta

namespace SevenEighths.HeckeFamily

abbrev K := CyclotomicField 3 ℚ
abbrev O := NumberField.RingOfIntegers K

instance : IsCyclotomicExtension {3} ℚ K := CyclotomicField.isCyclotomicExtension 3 ℚ

def omega : O := (IsCyclotomicExtension.zeta_spec 3 ℚ K).toInteger

def coordinateElement (x y : ℤ) : O := (x : O) + (y : O) * omega

structure Character where
  modulus : Ideal O
  modulus_ne_bot : modulus ≠ ⊥
  residue : MulChar (O ⧸ modulus) ℂ
  unit_trivial : ∀ u : Oˣ, residue (Ideal.Quotient.mk modulus (u : O)) = 1
  period : ℕ
  period_pos : 0 < period
  period_mem : (period : O) ∈ modulus

instance (χ : Character) : NeZero χ.period := ⟨Nat.ne_of_gt χ.period_pos⟩

def elementCoeff (χ : Character) (z : O) : ℂ := χ.residue (Ideal.Quotient.mk χ.modulus z)

def coefficients (χ : Character) (a : Fin χ.period × Fin χ.period) : ℂ :=
  elementCoeff χ (coordinateElement a.1 a.2)

def continuedLattice (χ : Character) : ℂ → ℂ := HeckeTheta.latticeL (coefficients χ)

def LFunction (χ : Character) (s : ℂ) : ℂ := continuedLattice χ s / 6

theorem LFunction_ne_zero_of_seven_eighths_lt_re
    (χ : Character) {s : ℂ} (hs : (7 / 8 : ℝ) < s.re)
    (hpole : ¬ (χ.residue = 1 ∧ s = 1)) : LFunction χ s ≠ 0 := by sorry

end SevenEighths.HeckeFamily

end

end OAI

## fontes-t225/openai-math/comparator/Jacobsthal.lean

import Mathlib

namespace OAI

namespace Erdos970

namespace NumberTheoryLean.Targets

open Filter
open scoped Topology

def IsJacobsthalBound (k m : ℕ) : Prop :=
  ∀ n : ℕ, 0 < n → n.primeFactors.card ≤ k →
    ∀ a : ℤ, ∃ i : ℕ, i < m ∧ (a + i).natAbs.Coprime n

def JacobsthalQuadratic : Prop :=
  ∃ C : ℝ, 0 < C ∧ ∀ k : ℕ, 0 < k →
    ∃ m : ℕ, IsJacobsthalBound k m ∧ (m : ℝ) ≤ C * (k : ℝ) ^ 2

end NumberTheoryLean.Targets

namespace Erdos970Final

theorem erdos_970_quadratic : NumberTheoryLean.Targets.JacobsthalQuadratic := by
  sorry

end Erdos970Final

end Erdos970

end OAI

## fontes-t225/openai-math/comparator/JacobsthalImproved.lean

import Mathlib

namespace OAI

namespace Erdos970

namespace NumberTheoryLean.Targets

def IsJacobsthalBound (k m : ℕ) : Prop :=
  ∀ n : ℕ, 0 < n → n.primeFactors.card ≤ k →
    ∀ a : ℤ, ∃ i : ℕ, i < m ∧ (a + i).natAbs.Coprime n

def JacobsthalIteratedLog : Prop :=
  ∃ C : ℝ, 0 < C ∧ ∀ k : ℕ, 0 < k →
    ∃ m : ℕ, IsJacobsthalBound k m ∧
      (m : ℝ) ≤ C * (k : ℝ) ^ 2 / (Real.log (Real.log (3 * (k : ℝ)))) ^ 2

end NumberTheoryLean.Targets

namespace Erdos970Final

theorem erdos_970_iterated_log : NumberTheoryLean.Targets.JacobsthalIteratedLog := by
  sorry

end Erdos970Final

end Erdos970

end OAI

## fontes-t225/openai-math/comparator/JointDickman.lean

import Mathlib

namespace OAI

/-! # The joint Dickman law for consecutive integers -/

namespace Erdos970.NumberTheoryLean.DelayConstruction

noncomputable def kernel (f : ℝ → ℝ) (t : ℝ) : ℝ := f (t - 1) / max 1 t

noncomputable def stepApprox (σ : ℝ) : ℕ → ℝ → ℝ
  | 0 => fun _ => 1
  | n + 1 => fun u => 1 + σ * ∫ t in (1 : ℝ)..max 1 u, kernel (stepApprox σ n) t

noncomputable def delay (σ u : ℝ) : ℝ := stepApprox σ ⌈u⌉₊ u

end Erdos970.NumberTheoryLean.DelayConstruction

namespace Erdos970.NumberTheoryLean.Dickman

/-- The continuous delay-equation construction of the Dickman function. -/
noncomputable def rho : ℝ → ℝ := DelayConstruction.delay (-1)

end Erdos970.NumberTheoryLean.Dickman

namespace JointDickman

noncomputable def empiricalCount (P : ℕ → Prop) (N : ℕ) : ℕ := by
  classical
  exact ((Finset.Icc 2 N).filter P).card

/-- Ordinary natural density over `2 ≤ n ≤ X`, normalized by the real endpoint. -/
noncomputable def realDensity (P : ℕ → Prop) (X : ℝ) : ℝ :=
  (empiricalCount P ⌊X⌋₊ : ℝ) / X

end JointDickman

namespace JointDickmanPaper

open Filter JointDickman
open scoped Topology

/-- Theorem 1: ordinary natural density, with both thresholds based at `n`. -/
theorem joint_law (a b : ℝ) (ha : 0 < a) (ha1 : a < 1) (hb : 0 < b) (hb1 : b < 1) :
    Tendsto (realDensity (fun n =>
      (n.maxPrimeFac : ℝ) ≤ (n : ℝ) ^ a ∧ ((n + 1).maxPrimeFac : ℝ) ≤ (n : ℝ) ^ b))
      atTop (𝓝 (Erdos970.NumberTheoryLean.Dickman.rho (1 / a) *
        Erdos970.NumberTheoryLean.Dickman.rho (1 / b))) := by
  sorry

/-- Corollary 2: the increasing strict ordering has natural density one half. -/
theorem increasing_order :
    Tendsto (realDensity (fun n => n.maxPrimeFac < (n + 1).maxPrimeFac))
      atTop (𝓝 (1 / 2)) := by
  sorry

/-- The reverse strict ordering also has natural density one half. -/
theorem decreasing_order :
    Tendsto (realDensity (fun n => (n + 1).maxPrimeFac < n.maxPrimeFac))
      atTop (𝓝 (1 / 2)) := by
  sorry

end JointDickmanPaper

end OAI

## fontes-t225/openai-math/comparator/OrdinaryElliott.lean

import Mathlib

namespace OAI

noncomputable section
open scoped BigOperators
open Filter

namespace OrdinaryCorrelations

def OneBounded (f : ℕ → ℂ) : Prop := ∀ n, ‖f n‖ ≤ 1

def Multiplicative (f : ℕ → ℂ) : Prop :=
  ∀ m n : ℕ, 0 < m → 0 < n → m.Coprime n → f (m * n) = f m * f n

def distanceSq (f : ℕ → ℂ) {q : ℕ} (χ : DirichletCharacter ℂ q)
    (t X : ℝ) : ℝ :=
  ∑ p ∈ (Finset.Icc 2 ⌊X⌋₊).filter Nat.Prime,
    (1 - (f p * star (χ (p : ZMod q) *
      Complex.exp ((t * Real.log (p : ℝ) : ℝ) * Complex.I))).re) / (p : ℝ)

def distance (f : ℕ → ℂ) {q : ℕ} (χ : DirichletCharacter ℂ q)
    (t X : ℝ) : ℝ := Real.sqrt (distanceSq f χ t X)

def UniformlyNonpretentious (f : ℕ → ℂ) : Prop :=
  ∀ (q : ℕ), 0 < q → ∀ χ : DirichletCharacter ℂ q,
    Tendsto (fun N : ℕ => sInf ((fun t : ℝ => distance f χ t (N : ℝ)) ''
      Set.Icc (-(N : ℝ)) (N : ℝ))) atTop atTop

def shiftAverage (f₁ f₂ : ℕ → ℂ) (h₁ h₂ N : ℕ) : ℂ :=
  (N : ℂ)⁻¹ * ∑ n ∈ Finset.Icc 1 N, f₁ (n + h₁) * f₂ (n + h₂)

theorem binary_corrected_elliott
    (f₁ f₂ : ℕ → ℂ) (hf₁ : OneBounded f₁) (hf₂ : OneBounded f₂)
    (hm₁ : Multiplicative f₁) (hm₂ : Multiplicative f₂)
    (hNP : UniformlyNonpretentious f₁ ∨ UniformlyNonpretentious f₂)
    (h₁ h₂ : ℕ) (hne : h₁ ≠ h₂) :
    Tendsto (shiftAverage f₁ f₂ h₁ h₂) atTop (nhds 0) := by
  sorry

end OrdinaryCorrelations
end

end OAI

## fontes-t225/openai-math/comparator/OrdinaryTwoPointCorrelations.lean

import Mathlib

namespace OAI

noncomputable section
open scoped BigOperators ComplexConjugate
open Filter

namespace TwoPointCorrelations

def liouville (n : ℕ) : ℂ := ArithmeticFunction.liouville n

def correlationSum (f g : ℕ → ℂ) (h₁ h₂ N : ℕ) : ℂ :=
  ∑ n ∈ Finset.Icc 1 N, f (n + h₁) * g (n + h₂)

def affineSum (f g : ℕ → ℂ) (a₁ a₂ b₁ b₂ N : ℕ) : ℂ :=
  ∑ n ∈ Finset.Icc 1 N, f (a₁ * n + b₁) * g (a₂ * n + b₂)

def Multiplicative (f : ℕ → ℂ) : Prop :=
  ∀ m n : ℕ, 0 < m → 0 < n → m.Coprime n → f (m * n) = f m * f n

def OneBounded (f : ℕ → ℂ) : Prop := ∀ n : ℕ, 0 < n → ‖f n‖ ≤ 1

def primesUpTo (N : ℕ) : Finset ℕ := (Finset.range (N + 1)).filter Nat.Prime

def squaredDistance (f g : ℕ → ℂ) (N : ℕ) : ℝ :=
  ∑ p ∈ primesUpTo N, (1 - (f p * conj (g p)).re) / (p : ℝ)

def characterTwist {q : ℕ} (χ : DirichletCharacter ℂ q)
    (t : ℝ) (n : ℕ) : ℂ :=
  χ (n : ZMod q) * Complex.exp (((t * Real.log (n : ℝ) : ℝ) : ℂ) * Complex.I)

def UniformlyNonpretentious (f : ℕ → ℂ) : Prop :=
  ∀ (q : ℕ), 0 < q → ∀ (χ : DirichletCharacter ℂ q) (K : ℝ),
    ∀ᶠ N : ℕ in atTop, ∀ t : ℝ, |t| ≤ (N : ℝ) →
      K ≤ squaredDistance f (characterTwist χ t) N

end TwoPointCorrelations

namespace OrdinaryTwoPointCorrelations
open TwoPointCorrelations

theorem liouville_log_saving :
    ∃ c : ℝ, 0 < c ∧ ∀ a₁ a₂ b₁ b₂ : ℕ,
      0 < a₁ → 0 < a₂ → a₁ * b₂ ≠ a₂ * b₁ →
      ∃ C : ℝ, 0 < C ∧ ∀ X : ℝ, 3 ≤ X →
        ‖affineSum liouville liouville a₁ a₂ b₁ b₂ ⌊X⌋₊‖ ≤
          C * X / Real.rpow (Real.log X) c := by
  sorry

theorem binary_corrected_elliott :
    ∀ f₁ f₂ : ℕ → ℂ, Multiplicative f₁ → Multiplicative f₂ →
      OneBounded f₁ → OneBounded f₂ →
      (UniformlyNonpretentious f₁ ∨ UniformlyNonpretentious f₂) →
      ∀ h₁ h₂ : ℕ, h₁ ≠ h₂ →
        Tendsto (fun N : ℕ => correlationSum f₁ f₂ h₁ h₂ N / (N : ℂ)) atTop (nhds 0) := by
  sorry

theorem affine_corrected_elliott :
    ∀ f₁ f₂ : ℕ → ℂ, Multiplicative f₁ → Multiplicative f₂ →
      OneBounded f₁ → OneBounded f₂ →
      (UniformlyNonpretentious f₁ ∨ UniformlyNonpretentious f₂) →
      ∀ a₁ a₂ b₁ b₂ : ℕ, 0 < a₁ → 0 < a₂ → a₁ * b₂ ≠ a₂ * b₁ →
        Tendsto (fun N : ℕ => affineSum f₁ f₂ a₁ a₂ b₁ b₂ N / (N : ℂ)) atTop (nhds 0) := by
  sorry

end OrdinaryTwoPointCorrelations

end

end OAI

## fontes-t225/openai-math/comparator/PrimeGaps.lean

import Mathlib

namespace OAI

namespace LargePrimeGaps

noncomputable def prime (n : ℕ) : ℕ := Nat.nth Nat.Prime (n - 1)

noncomputable def largeGapIndices (C : ℝ) (N : ℕ) : Finset ℕ := by
  classical
  exact (Finset.Icc 1 N).filter fun n =>
    C * Real.log (prime n : ℝ) < (prime (n + 1) : ℝ) - (prime n : ℝ)

end LargePrimeGaps

noncomputable section

namespace Problem344

def primeAt (n : ℕ) : ℕ :=
  Nat.nth Nat.Prime (n - 1)

def initialCount (A : Set ℕ) (N : ℕ) : ℕ := by
  classical
  exact ((Finset.Icc 1 N).filter (fun n => n ∈ A)).card

def lowerAsymptoticDensity (A : Set ℕ) : ℝ :=
  sSup {d : ℝ | ∃ N0 : ℕ, ∀ N : ℕ, N0 ≤ N →
    d ≤ (initialCount A N : ℝ) / (N : ℝ)}

def ratioIncreaseIndices : Set ℕ :=
  {n | 1 ≤ n ∧
    (primeAt n : ℝ) / (n : ℝ) <
      (primeAt (n + 1) : ℝ) / ((n + 1 : ℕ) : ℝ)}

theorem large_gaps_and_ratio_density :
    (∀ C : ℝ, 0 < C →
      ∃ c : ℝ, 0 < c ∧ ∃ N₀ : ℕ, ∀ N : ℕ, N₀ ≤ N →
        c * (N : ℝ) ≤ ((LargePrimeGaps.largeGapIndices C N).card : ℝ)) ∧
    0 < lowerAsymptoticDensity ratioIncreaseIndices := by
  sorry

end Problem344

end

end OAI

## fontes-t225/openai-math/comparator/QuasiRiemannHypothesis.lean

import Mathlib

namespace OAI

theorem riemannZeta_ne_zero_of_seven_eighths_lt_re
    {s : ℂ} (hs : (7 / 8 : ℝ) < s.re) : riemannZeta s ≠ 0 := by
  sorry

end OAI

## fontes-t225/openai-math/comparator/SiegelZeros.lean

import Mathlib

namespace OAI

namespace SiegelZeros
namespace WeightedTorusJets

theorem exists_absolute_real_zero_gap :
    ∃ c : ℝ, 0 < c ∧
      ∀ (q : ℕ) [NeZero q], 3 ≤ q →
      ∀ χ : DirichletCharacter ℂ q,
        χ.IsPrimitive → χ ≠ 1 → (∀ a : ZMod q, (χ a).im = 0) →
        ∀ β : ℝ, 0 < β → β < 1 → χ.LFunction (β : ℂ) = 0 →
          c ≤ (1 - β) * Real.log (q : ℝ) := by
  sorry

end WeightedTorusJets

theorem WeightedTorusJets.dirichletRealZeroBound_proof :
    ∃ c : ℝ, 0 < c ∧ ∀ (q : ℕ) [NeZero q], 3 ≤ q →
      ∀ χ : DirichletCharacter ℂ q,
        χ.IsPrimitive → χ ≠ 1 → (∀ a : ZMod q, (χ a).im = 0) →
        ∀ β : ℝ,
          (0 < β ∧ β < 1 ∧ DirichletCharacter.LFunction χ (β : ℂ) = 0) →
            c ≤ (1 - β) * Real.log (q : ℝ) := by
  sorry

end SiegelZeros

end OAI

## fontes-t225/portao/COMANDOS.md

# Comandos do portao de precedencia (etapa 0 de T-225, 2026-10-09)

Motor: `node research/ferramentas/portao-precedencia.js buscar` (Node v26.7.0), raiz do repositorio.
Todas as saidas sao o stdout integral do comando (JSON).

## Consulta 1 -> t225-portao1.json (3 arquivos)

    --termo Jacobsthal --termo "zero-free" --termo "zero livre" --termo "7/8" --termo Chowla --termo Liouville
    --termo "Poisson-Dirichlet" --termo Dickman --termo "Erdős-Pomerance" --termo "Cramér" --termo "quasi"
    --termo "σ > 1/2" --termo "Mertens" --termo "Landau-Siegel" --termo "Siegel" --termo "livre de zeros"
    --em fontes-legadas/brain/REGISTRY.md --em fontes-legadas/brain/.research/RETRACTIONS.md --em fontes-legadas/brain/.research/STATE.md
    --controle "Jacobsthal::fontes-legadas/brain/REGISTRY.md" --controle "C-109::fontes-legadas/brain/REGISTRY.md" --max-hits 400

## Consulta 2 -> t225-portao2.json (405 arquivos; raizes em raizes-consultas-2-e-3.txt)

    --termo Jacobsthal --termo "zero-free" --termo "zero livre" --termo "livre de zeros" --termo "7/8" --termo Chowla
    --termo Liouville --termo "Poisson-Dirichlet" --termo Dickman --termo Pomerance --termo "Landau-Siegel"
    --termo "σ > 1/2" --termo "\sigma > 1/2" --termo "quasi-Riemann" --termo Vinogradov --termo Korobov <raizes>
    --controle "Jacobsthal::fontes-legadas/brain/REGISTRY.md" --controle "Mertens::research/labs/mertens-oscilacao-segunda-ordem/lab.md"
    --controle "σ > 1/2::fontes-t225/git/brain-README.md" --controle "\sigma > 1/2::fontes-t225/git/brain-README.md" --max-hits 400

Tentativa anterior com `--controle "Liouville::research/labs/mertens-oscilacao-segunda-ordem/lab.md"` saiu com
`[PORTAO_PRECEDENCIA:CONTROLE_FALHOU]`: `Liouville` nao esta naquele arquivo; o controle foi trocado por `Mertens`.
Consequencia: o zero de `Liouville` na consulta 2 nao tem controle positivo da MESMA palavra; o controle prova que o
instrumento lia aquele arquivo, nao que `Liouville` seria achado.

## Consulta 3 -> t225-portao3.json (405 arquivos, mesmas raizes; nao entra no bundle por tamanho)

    --termo Poisson --termo "maior fator primo" --termo "largest prime factor" --termo "Erdős" --termo "Erdos"
    --termo "Cramér" --termo "Cramer" --termo "Mertens" --termo "Liouville" --termo "λ(n)" --termo "μ(n)"
    --termo "Möbius" --termo "M(x)" --termo "Ford" --termo "Maynard" --termo "gap máximo" --termo "maior gap" --termo "log p"
    <raizes> --controle "Mertens::research/labs/mertens-oscilacao-segunda-ordem/lab.md"
    --controle "Cramér::fontes-legadas/brain/REGISTRY.md" --controle "Ford::research/linhagens/psq/PSQ-primos-gaps-resumo.md" --max-hits 3000

Contagem por termo (consulta 3, 496 hits): log p 42, Mertens 137, Cramér 69, Cramer 69, Möbius 20, Poisson 92,
M(x) 16, Erdős 7, Erdos 7, λ(n) 18, μ(n) 4, Maynard 6, Ford 4, gap máximo 5; zero hits para
"maior fator primo", "largest prime factor", "Liouville", "maior gap".

## fontes-t225/portao/raizes-consultas-2-e-3.txt

--em research/linhagens/psq --em research/evidencias/brain --em research/labs/mertens-oscilacao-segunda-ordem --em research/labs/informacao-crivo-gaps --em fontes-legadas/brain/pesquisas/teoria_rh --em fontes-legadas/labs/mertens_oscilacao_segunda_ordem --em fontes-legadas/labs/informacao_crivo_gaps --em artigos/coordenadas_primoriais/en/preprint_v1.0.tex --em artigos/05_riemann_geometric_constraint/en/main.tex --em artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md --em artigos/10_rh_primorial_obstructions/README.md --em artigos/10_rh_primorial_obstructions/literatura_17.md --em fontes-t225/git/brain-README.md --em fontes-legadas/brain/REGISTRY.md --em fontes-legadas/brain/.research/RETRACTIONS.md

## fontes-t225/scripts/excerto.js

// Regra mecanica de excerto (T-225 etapa 0). Uso: node excerto.js <txt-layout> [--dry]
const fs=require("fs");
const file=process.argv[2]; const dry=process.argv.includes("--dry");
const raw=fs.readFileSync(file,"utf8").replace(/\r\n/g,"\n");
const L=raw.split("\n").map(l=>l.replace(/ {2,}/g," ").replace(/\s+$/,"")); // espacos colapsados
const n=L.length;
const isHead=(re)=>L.findIndex(l=>re.test(l));
// (A) cabecalho: linha 1 ate o primeiro "Contents"/"1 Introduction" (abstract)
let introStart=-1; for(let i=0;i<n;i++){ if(/^\s*1\.?\s+Introduction$/.test(L[i])){introStart=i;break;} }
let sec2=-1; if(introStart>=0) for(let i=introStart+1;i<n;i++){ if(new RegExp("^\\s*"+(process.env.SECFIM||"2")+"\\.?\\s+[A-Z]").test(L[i]) && /[a-z]$/.test(L[i]) && /^\s*\d\.?\s+[A-Z][^.]*[a-z]$/.test(L[i]) && !/\d$/.test(L[i])){sec2=i;break;} }
let refStart=-1; for(let i=n-1;i>0;i--){ if(/^\s*(References|REFERENCES|Bibliography)$/.test(L[i])){refStart=i;break;} }
if(refStart<0){ const j=L.findIndex(l=>/^\s*\[1\]\s/.test(l)); if(j>0) refStart=Math.max(0,j-1); }
const keep=new Array(n).fill(false); const why=new Array(n).fill("");
const mark=(a,b,t)=>{for(let i=Math.max(0,a);i<Math.min(n,b);i++){keep[i]=true; if(!why[i])why[i]=t;}};
const absEnd = introStart>=0? introStart : 40;
mark(0, Math.min(absEnd, 40), "A-abstract");          // ate 40 linhas iniciais (titulo+abstract)
if(introStart>=0) mark(introStart, sec2>0?sec2:introStart+400, "B-secao1");
if(refStart>=0) mark(refStart, n, "C-referencias");
const KW=/jacobsthal|primorial|cram[eé]r|riemann hypothesis|zero-free|zero free|vinogradov|korobov|mertens|liouville|chowla|poisson.dirichlet|dickman|pomerance|entrop|\blean\b|formali[sz]|referee|peer.review|acknowledg/i;
let hits=0; for(let i=0;i<n;i++){ if(KW.test(L[i]) && !(i>=refStart && refStart>=0)){ hits++; mark(i-6,i+7,"D-janela"); } }
let out=[]; let prev=-2;
for(let i=0;i<n;i++){ if(!keep[i]) continue; if(i!==prev+1 && i>0) out.push(`[... linhas omitidas ${prev+2}-${i} do texto integral ...]`); out.push(L[i]); prev=i; }
if(prev<n-1) out.push(`[... linhas omitidas ${prev+2}-${n} do texto integral ...]`);
const txt=out.join("\n")+"\n";
console.error(JSON.stringify({file,n,introStart:introStart+1,sec2:sec2+1,refStart:refStart+1,hits,bytes:Buffer.byteLength(txt),kept:keep.filter(Boolean).length}));
if(!dry) process.stdout.write(txt);

## fontes-t225/scripts/familias.js

const fs=require("fs");const t=fs.readFileSync(process.argv[2],"utf8");
const fams=process.argv.slice(3);
const lines=t.split("\n");let cur=null;const out={};
for(const l of lines){const m=l.match(/^\*\*(\d{3})\. /);if(m){cur=m[1];out[cur]=[];}
 if(cur&&fams.includes(cur))out[cur].push(l);}
for(const f of fams){console.log("=====",f);console.log(out[f].filter(x=>x.trim()&&!/^<\/?t/.test(x.trim())).join("\n"));}

## fontes-t225/scripts/formaliz.js

const fs=require("fs");const t=fs.readFileSync(process.argv[2],"utf8").replace(/\r\n/g,"\n");const names=process.argv.slice(3);
const L=t.split("\n");const out=[];
const si=L.findIndex(l=>/^status:/.test(l));out.push(...L.slice(si,si+3));
for(let i=si;i<L.length;i++){const m=L[i].match(/comparator_config: ComparatorChallenges\/(\w+)\.json/);if(m&&names.includes(m[1])){let j=i;const blk=[L[i]];while(++j<L.length&&L[j].trim()&&!/^\s*- comparator_config/.test(L[j]))blk.push(L[j]);out.push("",...blk);}}
const ri=L.findIndex(l=>/^review:/.test(l));out.push("",...L.slice(ri,ri+2));
console.log(out.join("\n"));
