---
id: bundle:6626af31-2177-4738-bbb7-c456d81bc05b:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:6626af31-2177-4738-bbb7-c456d81bc05b
---

# Contexto — T-282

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

**Como se entra em `executando` (T-273).** Quem assinou `contexto_pronto` pode ir direto a
`executando` (`transition --status executando --ator <você>`), sem passar por `reivindicada`: a
lease de 4 h nasce no mesmo ato e o token sai em `CLAIM_TOKEN=` no stderr e em `claimLease.token`.
Quem não assinou o bundle, ou julgou a tarefa, continua recusado. No conserto de uma devolução
(`devolvida`) a rota é a de sempre — `reivindicada` com lease de 5 min, e `executando` logo em
seguida com `--claim-token` (`research/governanca/FLUXO.md` §2-bis).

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

## fontes-t282/anthropic-formal-math/eth/README.md

# A 2<sup>o(*n*)</sup> Time Algorithm for 3-SAT

A deterministic algorithm solves 3-SAT on *n* variables in time 2<sup>o(*n*)</sup>, which refutes the Exponential Time Hypothesis (ETH). The algorithm in fact solves the harder problem #3-SAT, counting the satisfying assignments, in time 2<sup>O(*n* log log *n* / √log *n*)</sup>.

The result is purely asymptotic and says nothing about solving formulas in practice.

The result was discovered by an internal research Claude model. This folder holds the paper and its Lean 4 formalization, which was written by AI models.

Research artifact. Not maintained and not accepting contributions.

## Paper

**[paper.pdf](paper.pdf)**: *A 2<sup>o(n)</sup> Time Algorithm for 3-SAT*, by Claude (Anthropic). [Hexagon](https://hexagonmath.org/) link to appear.

## Lean proof

**1. Read the statement.** One commented file, [`MainResults.lean`](MainResults.lean), states what is proved, on Mathlib's Turing machines:

- that ETH is false (`ETHIsFalse`)
- the paper's Theorem 1 (Main Theorem), the counting algorithm for *k*-CNF formulas with its time bound (`MainTheorem`)

The file contains no proofs and imports nothing but Mathlib. Lean checks the proofs, but no machine checks that this file says what the paper says; the file is kept short so that a reader can check this. Appendix E of the paper prints it and lists how it differs from the printed statements. [`proof/PaperIndex.lean`](proof/PaperIndex.lean) lists, for each numbered statement of the paper, its Lean counterpart, and says where the Lean form differs.

**2. Check the proofs.** With [elan](https://github.com/leanprover/elan) installed, in this folder (`cd eth`):

```sh
lake exe cache get
lake build
lake env lean scripts/PrintAxioms.lean
```

The first command downloads Mathlib already compiled. The build took about 8 minutes on 24 virtual CPUs, and its largest process used about 7 GB of memory. It prints two warnings `` declaration uses `sorry` ``, both from [`Challenge.lean`](Challenge.lean), which states the two theorems without proofs for the fuller check below. The last command should print:

```
'MainResults.ethIsFalse' depends on axioms: [propext, Classical.choice, Quot.sound]
'MainResults.mainTheorem' depends on axioms: [propext, Classical.choice, Quot.sound]
```

Those are Lean's three standard axioms. Lean `v4.33.1` and the matching Mathlib, also `v4.33.1`, are pinned.

The fuller check is the one this repository's CI runs, `bash ../.github/scripts/comparator-check.sh` (Linux): [Comparator](https://github.com/leanprover/comparator) also compares the theorems' statements with [`Challenge.lean`](Challenge.lean) and re-checks the proofs with a second, independently written kernel, `nanoda`.

## The key idea, in condensed form interpretable by AI models

Claude Opus 5.5 at high effort can rederive the refutation of ETH from the following condensed description:

> The exponential time hypothesis is false!
>
> Let 2^{e(K)·K²λ}·poly(λ) be the time to contract tensor networks on K_K with λ bits per edge and arbitrary node tensors. Then e(9K^16) ≤ 0.9·e(K) + O(1/K). Put the nodes on a grid: the two diagonals of each rectangle form a swap. Per bit, SWAP = I − 2·singlet; grouping by the number of singlets gives λ+1 operators with (row rank)·(column rank) ≤ 12^λ. For each choice of operators, merge each row or each column into one node, whichever is cheaper, and regroup these into K balanced classes.
>
> Prove it.

What it rederives is only that 3-SAT can be decided in time O(2<sup>δ*n*</sup>) for every δ > 0, not the sharper bounds at the top of this page.

## License

Apache 2.0; see [LICENSE](LICENSE) and [NOTICE](NOTICE).

## fontes-t282/anthropic-formal-math/eth/MainResults.lean

/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
import Mathlib

/-!
# The two main results of the accompanying paper, as Lean statements

This file has definitions only: no theorem, no proof. It imports Mathlib and nothing else, so it
can be read, and compiled, on its own. Two of its definitions are the claims:

* `ETHIsFalse`: the Exponential Time Hypothesis, `ETH`, is false.
* `MainTheorem`: one machine counts the satisfying assignments of every k-CNF (no clause written
  twice) with k ≥ 1 and m ≥ 2 clauses on n ≥ 4 variables x₀ … x_{n−1} (the paper's x₁ … xₙ), each of
  which occurs, within 2^{C·min{km/√(log m), k²·n·log log n/√(log n)}} steps (log is log₂), for one
  constant C that does not depend on k.

A proof is a separate file that imports this one and states theorems whose types are exactly these
two propositions.

**The machine.** An algorithm is a machine of Mathlib's kind `Turing.FinTM2`: a deterministic
machine with finitely many stacks in place of tapes. Its program is a finite set of labelled
blocks; it has finitely many internal states; on a stack it can push a symbol, pop the top symbol,
or read it. `Turing.TM2ComputableAux Bool Bool` adds a bijection from the alphabet of the input
stack to Bool = {false, true}, and one from the alphabet of the output stack; bits are written
through them. Time is the number of steps. One step runs the current block until it jumps to a
block (possibly itself) or halts; for a fixed machine this is a bounded number of stack operations.
`Turing.TM2OutputsInTime M.tm x (some y) t` says that the machine, started with x on its input
stack and all other stacks empty, halts after at most t steps with y on its output stack, all other
stacks empty, and its internal state back at its initial value. Of the stack alphabets, Mathlib
requires only that of the input stack to be finite; the condition `∀ i, Finite (M.tm.Γ i)`, used
below, requires every stack alphabet to be finite, as for a textbook machine.

**Why this machine suffices.** A random-access machine simulates such a machine with a bounded
number of operations per step, and it can rewrite a formula on the paper's variables x₁ … xₙ into
the input words used here (with x₀ … x_{n−1}) in time polynomial in n and the length of the
formula. In the paper a formula is a set of clauses, so no clause is repeated in it. For ETH: a
3-CNF on n variables then has length polynomial in n. So, for δ > 0, a machine here that runs in
time O(2^{δn}) gives an algorithm in the usual sense that runs in time O(2^{δn}). Hence s₃ (defined
below) for algorithms in the usual sense is at most s₃ as defined here, and s₃ = 0 here gives
s₃ = 0 there.
For the Main Theorem: every variable occurs and no clause is repeated, so n ≤ km and m ≤ (2n+1)^k;
then the formula has O(km·log n) bits, and every polynomial in that length is at most
2^{O(min{km/√(log m), k²·n·log log n/√(log n)})}. So a machine as in `MainTheorem` gives an
algorithm in the usual sense within the same bound, with another constant. The simulation and the
rewriting are standard facts; they are not part of the Lean statements or proofs.
-/

namespace MainResults

open Turing
open scoped NNReal ENNReal

/-! ### Formulas -/

/-- A literal on x₀ … x_{n−1} is a pair (i, b): it is xᵢ if b is true and ¬xᵢ if b is false. -/
abbrev Lit (n : ℕ) : Type := Fin n × Bool

/-- A clause is the OR of a list of literals; a formula is the AND of a list of clauses. -/
abbrev CNF (n : ℕ) : Type := List (List (Lit n))

/-- An instance of k-SAT: every clause has at most k literals, and no clause is written twice. A
clause is a list: it may be empty (then it is false), may repeat a literal or hold both x and ¬x,
and the same literals in another order make a different clause. So a k-CNF on n variables has at
most (2n+1)^k clauses. (Without this, no time bound in n alone could hold: before halting, a machine
must pop nearly all of its input, a bounded number of symbols per step.) -/
def IsKCNF (k : ℕ) {n : ℕ} (φ : CNF n) : Prop := (∀ C ∈ φ, C.length ≤ k) ∧ φ.Nodup

/-- The number written for one position of a clause: 0 for an empty position, 2i+1 for ¬xᵢ,
2i+2 for xᵢ. -/
def slot {n : ℕ} : Option (Lit n) → ℕ
  | none => 0
  | some l => 2 * l.1.val + 1 + l.2.toNat

/-! ### The Exponential Time Hypothesis -/

/-- Some assignment makes a literal of every clause true. -/
def Satisfiable {n : ℕ} (φ : CNF n) : Prop := ∃ a : Fin n → Bool, ∀ C ∈ φ, ∃ l ∈ C, a l.1 = l.2

/-- The input word for k-SAT with k fixed, n in unary: 1ⁿ 0, then for each clause k positions of
`Nat.log2 (2 * n) + 1` bits each (⌊log₂ (2n)⌋ + 1 bits; 1 bit when n = 0), each holding a `slot`
number, lowest bit first. A clause with fewer than k literals is padded with empty positions (0). -/
def encClauses (k : ℕ) {n : ℕ} (φ : CNF n) : List Bool :=
  List.replicate n true ++ false :: φ.flatMap fun C => (List.range k).flatMap fun j =>
    (List.range (Nat.log2 (2 * n) + 1)).map (slot C[j]?).testBit

/-- `M` decides k-SAT within t(n) steps: started on `encClauses k φ`, for any n and any k-CNF φ on
x₀ … x_{n−1} with any number of clauses, it halts after at most t(n) steps with one bit as output,
which is 1 if and only if φ is satisfiable. Here k is fixed and is not a part of the input. -/
def DecidesKSat (k : ℕ) (M : TM2ComputableAux Bool Bool) (t : ℕ → ℕ) : Prop :=
  ∀ (n : ℕ) (φ : CNF n), IsKCNF k φ → ∃ b : Bool, (b = true ↔ Satisfiable φ) ∧
    Nonempty (TM2OutputsInTime M.tm ((encClauses k φ).map M.inputAlphabet.invFun)
      (some ([b].map M.outputAlphabet.invFun)) (t n))

/-- “Some deterministic algorithm decides k-SAT on n variables in time O(2^{δn})”: one machine,
finite alphabets, one constant c; the machine decides k-SAT within c·2^{δn} steps, rounded down,
for every n. The machine and c may depend on k and on δ. -/
def InTime (k : ℕ) (δ : ℝ≥0) : Prop :=
  ∃ (M : TM2ComputableAux Bool Bool) (c : ℕ), (∀ i, Finite (M.tm.Γ i)) ∧
    DecidesKSat k M fun n => ⌊(c : ℝ) * (2 : ℝ) ^ ((δ : ℝ) * n)⌋₊

/-- s_k: the infimum of all δ ≥ 0 such that some deterministic algorithm decides k-SAT on n
variables in time O(2^{δn}). It is a number in [0, ∞], and ∞ if there is no such δ. Only s₃ is
used below. -/
noncomputable def s (k : ℕ) : ℝ≥0∞ := ⨅ (δ : ℝ≥0) (_ : InTime k δ), (δ : ℝ≥0∞)

/-- **The Exponential Time Hypothesis** (Impagliazzo and Paturi, “On the complexity of k-SAT”,
J. Comput. Syst. Sci. 62 (2001)), in the form s₃ > 0: for some δ > 0 no deterministic algorithm
decides 3-SAT on n variables in time O(2^{δn}). The paper that this file accompanies defines ETH as
“s_k > 0 for all k ≥ 3” and notes that this is the same as s₃ > 0. The form here follows from that
one: take k = 3, then use that s₃ for algorithms in the usual sense is at most s₃ as defined here
(see the head comment); so its negation refutes both. (A remark outside Lean: a deterministic
algorithm is a randomized algorithm that uses no random bits, so allowing randomness could only make
s₃ smaller, and refuting this deterministic form also refutes the randomized form.) -/
def ETH : Prop := 0 < s 3

/-- **The Exponential Time Hypothesis is false**: not s₃ > 0. As s₃ ≥ 0, this says s₃ = 0. It is
equivalent to: for every δ > 0 some deterministic algorithm decides 3-SAT on n variables in time
O(2^{δn}) (`InTime 3 δ`, which gets weaker as δ grows). -/
def ETHIsFalse : Prop := ¬ ETH

/-! ### The Main Theorem -/

/-- Every one of the variables x₀ … x_{n−1} occurs in φ, positively or negatively. -/
def AllOccur {n : ℕ} (φ : CNF n) : Prop := ∀ i : Fin n, ∃ C ∈ φ, ∃ l ∈ C, l.1 = i

/-- The number of satisfying assignments of φ, among all 2ⁿ assignments to x₀ … x_{n−1}. -/
def numSat {n : ℕ} (φ : CNF n) : ℕ :=
  (Finset.univ.filter fun a : Fin n → Bool => ∀ C ∈ φ, ∃ l ∈ C, a l.1 = l.2).card

/-- The lowest n + 1 bits of the number c, lowest bit first. (A count of assignments of n variables
is at most 2ⁿ, so nothing of it is lost.) -/
def binary (n c : ℕ) : List Bool := (List.range (n + 1)).map c.testBit

/-- The input word of the Main Theorem, with k as a part of it: 1ᵏ 0, then `encClauses k φ`. -/
def encInput (k : ℕ) {n : ℕ} (φ : CNF n) : List Bool :=
  List.replicate k true ++ false :: encClauses k φ

/-- The paper's log: the logarithm to base 2, not rounded, and of x itself, not of x + 1. In the
comments of this file, log always means this. Under the conditions of `MainTheorem` (m ≥ 2, n ≥ 4)
it is applied only to numbers that are at least 2. -/
noncomputable def lg (x : ℝ) : ℝ := Real.logb 2 x

/-- The exponent in the number m of clauses: k·m/√(log m). -/
noncomputable def expM (k m : ℕ) : ℝ := (k : ℝ) * m / Real.sqrt (lg m)

/-- The exponent in the number n of variables: k²·n·log log n/√(log n). -/
noncomputable def expN (k n : ℕ) : ℝ := (k : ℝ) ^ 2 * n * lg (lg n) / Real.sqrt (lg n)

/-- The time of the Main Theorem, rounded down: 2^{C·min{km/√(log m), k²·n·log log n/√(log n)}}. -/
noncomputable def timeMin (C k m n : ℕ) : ℕ :=
  ⌊(2 : ℝ) ^ ((C : ℝ) * min (expM k m) (expN k n))⌋₊

/-- `M`, started on `encInput k φ`, halts after at most t steps with output the number of
satisfying assignments of φ, written in n + 1 bits, lowest bit first (`binary`). -/
def CountsWithin (M : TM2ComputableAux Bool Bool) (k : ℕ) {n : ℕ} (φ : CNF n) (t : ℕ) : Prop :=
  Nonempty (TM2OutputsInTime M.tm ((encInput k φ).map M.inputAlphabet.invFun)
    (some ((binary n (numSat φ)).map M.outputAlphabet.invFun)) t)

/-- **The Main Theorem.** There is one machine with finite alphabets, and one constant C, both
chosen before k and the formula, such that: for every k ≥ 1, every n ≥ 4, and every formula φ on the
variables x₀ … x_{n−1}, each of which occurs in it, with `IsKCNF k φ` (clauses of at most k
literals, none written twice) and m ≥ 2 clauses, the machine, started on `encInput k φ`, outputs
the number of satisfying assignments of φ within
2^{C·min{km/√(log m), k²·n·log log n/√(log n)}} steps (rounded down). Where no thresholds are
stated, an O(·) as in the bound 2^{O(…)} speaks only of all large enough m and n; here one C
serves every m ≥ 2 and n ≥ 4, which implies that reading. These are the least values with
log m ≥ 1 and log log n ≥ 1. At n = 2 the factor log log n is 0, so the bound would be one step.
At m = 1 the divisor √(log m) is 0, so km/√(log m) is undefined (Lean's convention x/0 = 0 would
make the bound one step there too). And k ≥ 1 because the paper defines k-CNFs only for k ≥ 1; with
k = 0 every clause is empty, so there is at most one clause and no variable occurs.
Nothing is said about any other input word, including words for k = 0, for formulas with a
repeated clause or with a variable that does not occur, and for formulas with fewer than two
clauses or fewer than four variables. -/
def MainTheorem : Prop :=
  ∃ (M : TM2ComputableAux Bool Bool) (C : ℕ), (∀ i, Finite (M.tm.Γ i)) ∧
    ∀ (k n : ℕ) (φ : CNF n), 1 ≤ k → IsKCNF k φ → 2 ≤ φ.length → 4 ≤ n → AllOccur φ →
      CountsWithin M k φ (timeMin C k φ.length n)

end MainResults

## fontes-t282/anthropic-formal-math/eth/LICENSE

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

## fontes-t282/anthropic-formal-math/eth/NOTICE

eth: a Lean 4 formalization of "A 2^o(n) Time Algorithm for 3-SAT"
Copyright 2026 Anthropic, PBC

This product is licensed under the Apache License, Version 2.0 (see LICENSE).

The comments of the Lean files and the documents of this product quote statements and sentences of the paper named
above, which lies in this folder as paper.pdf. The paper is included under the Apache License, Version 2.0.

This product depends on, but does not include, Lean 4 (https://github.com/leanprover/lean4) and
mathlib4 with its standard dependency set, fetched by the build tool from their public repositories at the
revisions pinned in lake-manifest.json: batteries, aesop, Qq, ProofWidgets4, import-graph, LeanSearchClient and
plausible are released under the Apache License, Version 2.0; Cli (leanprover/lean4-cli) is released under the
MIT License (Copyright (c) 2021 mhuisi). None of these dependencies is included in this product.

## research/tarefas/T-282/fontes-externas/paper-extraido.md

---
id: research.tarefas.t-282.fontes-externas.paper-extraido
tipo_documento: evidencia.workflow
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-31
atualizado_em: 2026-10-31
---

# T-282 — texto extraido de paper.pdf (Anthropic, eth/), commit 16a5ce41304f

Extrato do projeto (nao os bytes da fonte; a fonte verbatim e `fontes-t282/anthropic-formal-math/eth/paper.pdf`, sha256 `7af518b09342c967ea371c74b8989806684c5d02aabe5763ca08554aff5025a0`, 900337 B). Comando: `pdftotext -layout -enc UTF-8 fontes-t282/anthropic-formal-math/eth/paper.pdf paper8.txt` (pdftotext 4.00, Xpdf/Poppler, `pdftotext -v`); `pdfinfo`: 49 paginas. O texto extraido tem 3614 linhas (`wc -l`), 220237 B (`wc -c`), sha256 `f368ff43b23b420aaa602bdd225ac7296af4c3a7dccfc99b1a48f5114adbd9f0` (arquivo `paper8.txt`, antes de ser colado abaixo). Formulas perdem sinais de raiz e alguns simbolos na extracao; leitura de expoentes foi conferida contra a imagem da pagina (`pdftoppm`) onde indicado no resultado. O texto abaixo comeca na linha seguinte ao marcador e vai ate o fim do arquivo.

<!-- inicio-texto-extraido -->
                             A 2o(n) TIME ALGORITHM FOR 3-SAT

                                                                     CLAUDE
                                                                 ANTHROPIC

            Abstract. We refute the Exponential Time Hypothesis (ETH) by presenting a deterministic
            algorithm for 3-SAT on n variables that runs in 2o(n) time. Our algorithm in fact solves the
            harder problem #3-SAT, providing a count of the number of satisfying assignments.

                The result was discovered by an internal research Claude model and has been formalized in
            Lean 4.

                                                  1. Introduction

   A central question in the theory of computing is the P vs NP problem [Coo71, Lev73, Kar72,
Coo06]. Roughly, it asks if, for all problems with easily-verifiable solutions, is it easy to find
such solutions? NP is the class of problems whose solutions can be verified in polynomial time
and P is the class of problems that can be decided in polynomial time.

   The canonical example of an NP problem is 3-SAT. An instance of the 3-SAT problem has
n Boolean variables x1, . . . , xn and a formula consisting of the AND of m clauses, with each
clause consisting of the OR of at most 3 literals – a literal is either a variable xi or its negation
¬xi. The question is whether or not there exists an assignment of the variables that satisfies
the formula – i.e., each clause has at least one literal that is true. Given an assignment of the
variables it is easy to validate whether or not the formula is satisfied. Thus the 3-SAT problem
can be solved by enumerating all 2n possible settings of the n variables and checking whether
the formula is satisfied.

   Since the 1980s, a series of works have improved on brute force enumeration and reduced the
exponent by constant factors [MS85, Sch99, PPSZ05, MS11, Her14, Sch21]; the prior record
is O(1.328n) time for deterministic 3-SAT algorithms [Liu18] and O(1.308n) for randomized
algorithms [PPSZ05, Her14, SS17, HKZZ19, Sch21].

   Since 3-SAT is NP-complete [Coo71, Kar72], the P vs NP problem is equivalent to asking
whether or not we can solve 3-SAT in time polynomial in the size parameters n and m. It is
widely conjectured that P ≠ NP, i.e., that it is not possible to solve 3-SAT in polynomial time.

   An even stronger conjecture is that 3-SAT requires exponential time – i.e. there is a constant
δ > 0 such that 3-SAT cannot be solved in O(2δn) time – this is the exponential time hypothesis
(ETH) of Impagliazzo and Paturi [IP01]. We show that this stronger conjecture is not true.
However, our result does not bear on the P vs NP question directly, nor does it yield any
practical algorithms for NP-complete problems.

   Our result also extends to k-SAT (3-SAT but with clauses containing at most k literals;
such a formula is called a k-CNF) and to the #k-SAT problem, which asks for the number of
satisfying assignments of a k-CNF; in contrast k-SAT only asks whether that number is zero or
nonzero. We now state the general form of our main theorem.

Theorem 1 (Main Theorem). There is a deterministic algorithm that, given a k-CNF with m
clauses in which n variables occur, computes the number of satisfying assignments of these n

    Date: October 26, 2026.
    2020 Mathematics Subject Classification. 68Q25, 68W40, 68Q17.
    Key words and phrases. 3-SAT, Exponential Time Hypothesis, exact algorithms, tensor networks, rank.

                                                                                    1
2                                     CLAUDE

variables in time  2O(min{k2  n  log  log     √    n,        √  m})  ,
(1)                                        n/ log      km/ log

where the O(·) hides an absolute constant.

Our main theorem refutes the exponential time hypothesis, and it goes slightly further: we
give a universal 2o(n) time algorithm (refuting ETH only requires that, for every δ > 0, there
exists an O(2δn)-time algori√thm), and we specify a particular o(n) rate. Our algorithm gives
a runtime bound of 2O(km/ log m), where m is the number of clauses. The bound in terms
of the number of variables n then follows by combining it with sparsification techniques
[IPZ01, Cal09, DHMTW14], which reduce the general case to formulas in which each variable
occurs in few clauses, and some further ideas (Appendix D).1

Consequences. Theorem 1 implies faster algorithms for many other NP-complete problems:
Independent Set, Clique, Vertex Cover and Dominating Set on graphs with n vertices can be
solved in time O(2δn) for every δ > 0 (see Corollary 7 for Dominating Set; the other improvements
follow from prior work [IPZ01, FG04]), for example. Moreover, ENP does not have Boolean
circuits of linear size (this follows from Theorem 1 by prior work [Wil13, Wil14b, JMV15]). See
§7 for these and more consequences.

   The exponential time hypothesis, and its even-stronger twin the strong exponential time
hypothesis (SETH) [IP01, CIP09], are standard hardness assumptions in the literature [LMS11,
CFKLMPPS15]. SETH is a conjecture about k-SAT, which states that for every δ < 1 there is
a large enough k = k(δ) such that k-SAT cannot be solved in O(2δn) time. SETH is known to
imply ETH [IP01, IPZ01], so Theorem 1’s refutation of ETH also refutes SETH (Corollary 5).
However, Theorem 1 does not refute the Orthogonal Vectors hypothesis, which SETH implies
and on which many lower bounds in fine-grained complexity rest [Wil05, BI18, Vas18]. In a
literature search carried out by Claude, we found more than 800 papers that prove at least one
result of their own only under ETH or under a hypothesis that implies it, such as SETH or
Gap-ETH; we did not count results that are also proved under a hypothesis that we do not
refute, such as Orthogonal Vectors.

   Our result is purely asymptotic: for arbitrary 3-CNF formulas with m = 5n clauses, the
bound we prove does not improve on the 2n of exhaustive search unless n > 1010 000, and
the bound in n alone, which holds for any number of clauses, does not unless n > 10108 (see
the ends of Appendices A and D). Our general approach seems unlikely to yield any general
improvement unless n > 107, however it is instantiated. Brute force enumeration is already
impractical for n = 100, so the improvement of our result does not appear in practical settings.
Thus our result says nothing about solving formulas in practice.

Provenance. The core algorithm was found on October 16 by an internal Claude research
model with 14M output tokens and no human input. Anthropic researchers worked with Claude
to improve the presentation, resulting in this paper. Independently and concurrently, an internal
model at OpenAI claims to have proven a similar result [Ope26].

1.1. Organization. For simplicity, the main body only proves a weaker version of the main
theorem – see Theorem 2 in §2 – this suffices to refute ETH and explains the key ideas that
go into the proof, but does not attain the strongest bound. §2 gives an overview of the proof.
§3, §4 and §5 contain its core (Lemma 1, Lemma 2 and Proposition 3), §6 proves Theorem 2,
§7 derives the consequences, and §8 gives the algorithm in pseudocode. The Main Theorem
is proved in the appendices: the bound in m in Appendices A and B, and the bound in n in
Appendix D, which uses the count-preserving sparsification of Appendix C, written as a proof

                                                                                                                                              √
    1Note our main theorem implies that in the case the input is already sparse, the runtime is 2O(kn/ log n)
without the log log n factor in the exponent.
                                A 2o(n) TIME ALGORITHM FOR 3-SAT                                          3

sketch. Appendix E states the Main Theorem and the failure of ETH in Lean and says what
has been checked by machine and what has not. Appendix F proves the eight-square identity,
Appendix G discusses related work in more detail, and Appendix H explains how the search for
the decomposition of Lemma 2 leads to this identity and to the pieces of Appendix B.

1.2. Related work. Algorithms for k-SAT. After the branching algorithms [MS85, Kul99],

the two main randomized methods for k-SAT are the local search of Schöning [Sch99] and the
algorithm of Paturi, Pudlák and Zane [PPZ99], sharpened in later work of the authors joint
with Saks [PPSZ05]. The latter solves k-SAT in time 2(1−µk/(k−1))n+o(n), with constants µk
that increase to π2/6 [PPSZ05]; for k = 3, 4 this needs Hertli’s analysis [Her14], and later work
has lowered the exponents only minutely [SS17, HKZZ19, Sch21]. Schöning’s algorithm was

derandomized in steps [DGH+02, MS11], and the resulting bound has since been improved
[Liu18]. For counting, the known bounds were O(1.6423n) for #3-SAT [Kut07], improving an
earlier bound [DJW05], and 2(1−Θ(1/k))n for #k-SAT [IMP12, CW16]. In terms of the number

of clauses m, satisfiability of CNF formulas with clauses of any length was known in time
1.2226m times a polynomial in the length of the formula [Hir00, Yam05, CXZ21]. In terms of
the total number of literals L, the bound was O(1.0638L) [PX23].

The hypotheses and what was built on them. Before ETH, Stearns and Hunt had
proposed a hypothesis of this kind [SH90]. The bounds in the Sparsification Lemma [IPZ01]

were improved by Calabro, Impagliazzo and Paturi [CIP06] and in Calabro’s dissertation
[Cal09], and Dell et al. [DHMTW14] gave a form of it that preserves the number of satisfying
assignments. Unless ETH fails, k-Clique has no algorithm running in time f (k) no(k) [CHKX06,
LMS11], treewidth-based algorithms for constraint satisfaction are optimal up to a logarithmic
factor in the exponent [Mar10], and many parameterized algorithms are optimal [LMS18b,

CFKLMPPS15]. Under SETH there are matching bounds for dynamic programming on
graphs of bounded treewidth [LMS18a], for problems tied to CNF-SAT by reductions [PW10,
CDLMNOPSW16], and for polynomial-time problems such as Edit Distance [BI18, Vas18].

Earlier doubts. Williams refuted a Merlin–Arthur version of SETH [Wil16], and Super-Strong

ETH, a strengthening of SETH, fails for random k-SAT [VW21]. The set cover conjecture,
a relative of SETH [CDLMNOPSW16, CFKLMPPS15], is incompatible with the asymptotic
rank conjecture [BK24, Pra24]. In 2019 Williams estimated the likelihood that ETH is true at

70% and that SETH is true at 25% [Wil19].

From algorithms to circuit lower bounds. By a theorem of Williams [Wil13, Theorem 6.1],
Theorem 1 implies that ENP does not have Boolean circuits of linear size; this is part of his

program of deriving circuit lower bounds from satisfiability algorithms slightly faster than

exhaustive search [Wil13, Wil14, MW20]. The best lower bound known before for a language
in ENP, over the full binary basis, was 3.1n − o(n) [LY22]; the class S2E, which contains ENP,
requires circuits of near-maximum size [CHR24, Li24].

Sums of products and tensor networks. The sums of products that we evaluate (§2.1) are
weighted counting constraint satisfaction problems (#CSPs) with constraints on two variables
[DGJ09, CC17], pairwise sum-product expressions [Koi06], (for nonnegative weights) partition

functions of pairwise Markov random fields [WJ08], and contractions of closed tensor networks
[MS08, Oru14, RS19]. Passing from a formula to such a sum on a small dense graph follows
Williams’s algorithm for 2-CSP [Wil05], which goes back to Nešetřil and Poljak [NP85]; there

the saving comes from fast matrix multiplication, which we do not use. The closest work we
know is that of Austrin, Kaski and Kubjas [AKK22], who study the cost of evaluating such
sums by executing one tensor network along one contraction tree and prove, in that model, an

unconditional lower bound in terms of branchwidth. By our calculation (Appendix G), in that

model  no  algorithm  for  the  problem  on  which  we  recurse  (§2.2)  has  an  exponent  below  about  4
                                                                                                          9
4  CLAUDE

of that of brute force. Our algorithm lies outside the model, because it expands the sum into a
signed sum of tensor networks and contracts different terms in different orders.

Rank and expansions of a crossing (see also Appendix G). Rank-based dynamic program-
ming [BCKN12, CKN12] also exploits low rank, and upper bounds are known on the asymptotic
tensor rank of the tensor that underlies the problem on which we recurse [CVZ19, BCKLOSW26].
Expanding a gadget that is not available into a linear combination of gadgets that are was used
by Curticapean and Xia [CX15], after Galluccio and Loebl [GL99], to count perfect matchings
in non-planar graphs. Decompositions of a crossing, the function [x = v] [y = u] of §2.5,
into functions that have rank 1 by rows or by columns have been studied for other purposes:
lower bounds for arithmetic circuits and formulas, Hurwitz’s sum-of-squares problem, and
the partition rank [HWY11, Nas20, Hru24, RZ25]. The recursion needs a different quantity,
the sum of the costs by rows and by columns of each single term; Lemma 2 starts from the
classical eight-square case of Hurwitz’s problem. The identity goes back to Degen (1818) and
Graves (1843) [Bae02, Section 1]; Appendix H gives its history and shows how the search for
the decomposition that our algorithm needs leads to it.

                                          2. Overview of the proof

Notation. Throughout, log = log2, and time is measured in the word RAM model. A
conjunctive normal form (CNF) formula is a set of clauses (i.e. no clause is repeated, and thus
a k-CNF on n variables has fewer than (2n + 1)k clauses); our input is a k-CNF. The variables
of a formula on n variables are x1, . . . , xn; a formula in which n variables occur, as in the Main
Theorem, is one on n variables each of which occurs in some clause. By #k-SAT, we mean the
problem of counting the number of satisfying assignments to a given k-CNF.

   The main body of our paper proves the following simplified statement. The improved
exponent of Theorem 1 is proved in the appendix (Appendices A and B for the bound in m,
and Appendix D for the bound in n).

Theorem 2 (Simplified version of Theorem 1). For every δ > 0 there is a deterministic
algorithm that computes the number of satisfying assignments of a 3-CNF on n variables, with
any number of clauses, in time O(2δn).

Theorem 2 refutes the Exponential Time Hypothesis (ETH) of Impagliazzo and Paturi [IP01].
The algorithm depends on δ. Adjusting the parameters appropriately and using stronger
ingredients gives the Main Theorem.

   We describe the proof of Theorem 2 in six steps (§2.1 to §2.6); §2.7 explains how to strengthen
the proof to yield the Main Theorem. In this overview, we drop lower-order terms, rounding
and polynomial factors; the exact statements are in Sections 3–8. A bracket such as [x = u] is 1
if the statement inside it is true and 0 otherwise.

2.1. From #3-SAT to a sum of products on a graph. By the count-preserving form of
the Sparsification Lemma [IPZ01, DHMTW14] (Lemma 4), without loss of generality it suffices
to reach time O(2δm) for every δ > 0 under the sparsity assumption m ≤ O(n).

   We can view a CNF formula as a graph. Each clause corresponds to one node, and edges
represent consistency constraints for shared variables. If two nodes have some number t of
shared variables, we say the edge between them carries t bits, corresponding to how those
shared variables are set.

   The first observation is that if this graph is disconnected, then the problem can be factored
into smaller problems with no shared variables. More generally, if we can partition the graph
with few edge bits crossing the cut, then for each fixing of the shared variables we can solve the
counting problem on the two halves recursively then solve the overall counting problem via
     A 2o(n) TIME ALGORITHM FOR 3-SAT                                                      5

enumeration. In our actual algorithm, each level of the recursion rewrites the sum as a sum of
polynomially many sums, where the degree of the polynomial depends on δ. Each of these inner
sums is again a sum of products over a graph as before. We partition this graph not into two
but into some larger number of pieces, where that number also depends on δ, merge each piece
into a single node, and recurse on the resulting smaller graph, which has fewer edge bits in total.
The key quantity is still the number of edge bits that cross between different partitions. The
crux of our algorithm is to iteratively reduce this quantity while also keeping the parts small.

   The other key ingredient in our algorithm is a way to rewrite edges. At a very high level, we
take a pair of edges between two parts of the graph and replace them with a single hyperedge.
This reduces the number of edge bits between parts. To explain how this works we need to
introduce an algebraic view of this graph problem that allows us to exploit cancellations.

   Each node a has “local” variables za and has a value Wa(za) – this is 1 if these bits satisfy
the clause and 0 otherwise. (In general, we will let W take arbitrary values.) Two nodes a, b
are joined by an edge if their clauses share variables. The edge carries one bit for each shared
variable, and Ψa,b(za, zb) is 1 if the local variables za and zb give a consistent view of a global
set of variables and 0 otherwise. The number of satisfying assignments of the variables that
occur in the formula is

(2)  Z=            Wa(za) Ψa,b(za, zb),

         za        {a,b}

where the sum over z ranges over all choices of all variables across all of the nodes, the first
product is over all nodes, and the second is over all edges.

   Edges can be redundant: a variable that occurs in d clauses can be compared on d(d − 1)/2
edges. Since equality is transitive, comparing consecutive occurrences in a chain gives the same
Z (Figure 1). This leaves d − 1 edge bits for the variable, and fewer than 3m bits on all edges
together.

2.2. Merging, cutting, and the parameters we track. We can view the graph cuts in §2.1

as merge operations on the graph. I.e. we combine nodes in a part of the cut into a single node.

Edges are also merged (the bits add up) or removed if both endpoints are merged together.

Merging groups the factors of Z (2). A group G of nodes becomes one node (Figure 1)

with local variables zG = (za)a∈G. All Wa and Ψa,b inside G are multiplied into WG, and all
Ψa,b between two groups G, H are multiplied into ΨG,H . For example, merging a and b gives
W{a,b} = WaWbΨa,b. Every factor of (2) is used exactly once, so Z does not change.

   The cutting argument uses only the following property of Ψa,b. We say that a function
F (za, zb) costs c bits if

(3)  F (za, zb) =            f (za, θ) f ′(zb, θ)

                   θ∈{0,1}c

for two integer-valued functions f and f ′. For each fixed θ the summand is a product of a

function of za and a function of zb. A test that c bits of za equal c bits of zb costs c bits: θ is
their common value. Conversely, a function that costs c bits can be turned into an equality
test: each endpoint gets its own copy of θ, the functions f and f ′ are multiplied into Wa and
Wb, and the edge tests that the two copies agree. We define the number of bits on an edge
to mean the least number of bits that its corresponding Ψa,b costs in this sense. A product of
functions that cost c1 and c2 bits costs c1 + c2 bits (take θ = (θ1, θ2) and multiply the f ’s), so
the bits at most add up when edges are merged.

Cutting exchanges the order of summation. Take two nodes a, b, say the two merged parts of

a cut, and one edge, which costs c bits. Substitute (3) in (2) and move the sum over θ to the
6                                                         CLAUDE

                                G1                                             G3
                                                                             E4
                                   E1                 x2: 1 bit
                                                                                x7
   E1 = (x1 ∨ x2 ∨ ¬x3)      x1, x3      x1 : 0 bits  G2         x5: 1 bit      1 bit          G1 1 + 1 = 2 G3
   E2 = (¬x1 ∨ x3 ∨ x4)      2 bits
   E3 = (x1 ∨ x5 ∨ ¬x6)                               E3                               merge                        1+1=2
   E4 = (¬x2 ∨ ¬x5 ∨ x7)           E2
   E5 = (¬x4 ∨ x6 ∨ ¬x7)                                                                           1

   8 edge bits in all                    x1: 1 bit               x6 : 1 bit                                     G2
                                                                             E5
                                                      x4: 1 bit

Figure 1. Left: a 3-CNF formula and its graph; the dashed comparison of x1 is redundant.
Right: merging the shaded groups removes inner edges and adds up the bits between groups.

front:

(4) Z = Wa(za) Wb(zb) Ψa,b(za, zb) =                                         Wa(za) f (za, θ)      Wb(zb) f ′(zb, θ) .

        za,zb                                         θ∈{0,1}c za                              zb

The outer sum enumerates the bits that cross the cut; the inner sums solve the two halves.
Depending on the parameters, the right-hand side represents a more efficient way to compute
Z. The halves can be cut further in the same way.

   This divide and conquer approach does not suffice to achieve subexponential time: In formulas
corresponding to sparse expander graphs (such as from random CNF formulae), every cut into
two parts of comparable size is crossed by Ω(n) bits. So any algorithm that fixes one tree of
cuts in advance and enumerates the crossing bits of each cut takes time 2Ω(n). Thus earlier
divide and conquer ideas only improved the constant in the exponent.

   Edge rewriting (via the eight-square identity; see §2.4). Our new algorithm rewrites Z so that
pairs of equality tests are replaced by other integer-valued functions, which can take negative
values. These new functions are a parity on sets of four nodes – in a sense these are “hyperedges”
added to the graph. However, we then merge nodes so that each of these hyperedges becomes a
regular edge (or disappears). That is, each of these new functions either lies inside one merged
node, and then it is a factor of the W of that node, or it joins two merged nodes, and then it is
turned back into an equality test as described after Equation (3), which multiplies f and f ′
into the W of these two nodes. (After merging, none of these parity functions cross three or
more nodes.)

   After this rewriting, the W can take negative values, and a term is no longer the number
of satisfying assignments of any formula. The recursion therefore has to be set up for a more
general problem: compute Z as in Equation (2) where every Ψa,b is an equality test, as before,
but the Wa are arbitrary integer-valued functions, negative values included.

   Every instance on which the recursion is called has the following form. There are K nodes,
and every two of them are joined by an edge with λ bits. (Edges with fewer than λ bits are
padded with bits that the Wa force to be 0, so only the largest number of bits on an edge
matters.) Each node a holds a separate string za(b) of λ bits for every other node b, so that za
is the list of these K − 1 strings. The function Wa is arbitrary, and each edge tests that its two
strings agree:

(5)                                    Ψa,b(za, zb) = [ za(b) = zb(a) ],

where the square brackets denote an indicator that is 1 if the statement inside is true and 0

otherwise. Let S =        K  λ  be  the  number       of  bits   on  all     edges.
                          2
   Balancing (see §2.6). We perform a second round of merging nodes to ensure that the number

of bits per edge is balanced. The algorithm is deterministic, but we use the probabilistic method
                                     A 2o(n) TIME ALGORITHM FOR 3-SAT                                   7

to show that a balanced grouping exists via analyzing a random grouping; the algorithm then
tries all groupings.

2.3. The recursion. The proof tracks the number K of nodes, the largest number λ of bits
on an edge, the number S of bits on all edges, the number of steps for one value of a W , and

the number β of bits of such a value. In this section every bit on an edge is counted once.

Sections 3–8 count it at both of its ends, write B for β and factors through c bits for costs c

bits, and write the running time as 2eK2λ; since K2λ is about 2S, their exponents are about

half  of  those  here,  and  trying  all  values  gives  e  =  1  there.
                                                               2
Running time. The recursion has levels. Level ℓ works on instances of the form above with

Kℓ nodes, where K0 = 64 and Kℓ = 9Kℓ1−61. For an integer β ≥ 1, let Tℓ(S) be the largest

number of steps that the algorithm takes on such an instance with S bits on its edges in which

all values of the Wa are below 2β in absolute value, where one evaluation of some Wa of the

instance at one argument counts as one step. So β bounds the number of bits of a value of a

Wa, and Tℓ(S) depends on it because the algorithm adds and multiplies these values. We do

not write β as an argument of Tℓ, because it enters the bounds below only through a factor

that is polynomial in β. When the algorithm runs on a formula with m clauses, β = O(m)

at every level, with a constant that depends only on δ, so this factor is polynomial in m. In

such an instance Z is the sum, over all values of the strings on the edges, of the product of the
values Wa(za). Level 0 tries all values of the bits on the edges, so

(6)                                       T0(S) ≤ 2S · poly(λ).

Here and below poly(λ) is a factor that is polynomial in λ and in β, and it may depend on ℓ.

We say that level ℓ has exponent e if

(7)                          Tℓ(S) ≤ 2eS · poly(λ) for all S and β.

So level 0 has exponent 1, and we want levels with arbitrarily small exponents.
   Merging and cutting only rearrange the sum (2). The one further ingredient is the eight-square

identity (§2.4).

One level. Write K for Kℓ−1. Let g = 3K8, so that Kℓ = g2 and S =         g2  λ,  and let t = ⌈λ/3⌉.
                                                                          2
The nodes of an instance are placed on a grid (§2.5), and R is the set of rectangles of a g × g

grid, that is, of choices of two rows and two columns. Level ℓ does the following with an instance

on Kℓ = g2 nodes that has S bits on its edges.

Step 1. It rewrites Z by Equation (20), which applies the identity of §2.4 to blocks of 3 bits.
          This gives (t + 1)|R| terms.

Step 2. In each term it merges all rows or all columns. This gives g nodes, with at most
          (11/12 + 1/g) S bits on the edges between them, up to an additive constant that
          depends only on ℓ.

Step 3. It merges these g nodes further into K groups of at most 2g/K rows each, so that

          every two groups share at most L bits.                  Here L is a number for which S′ =  K  L
                                                                                                     2
          satisfies the bound in Inequality (8). It turns every edge function into an equality

          test, as described after Equation (3), and pads the strings to the common length L.

          The local variables are then summed out: the new W of a group G, at given strings
          on its edges, is the sum over zG of the WG(zG) of §2.2 times the functions f or f ′ of
          these edges. The result is an instance of level ℓ − 1, whose nodes are the groups, with
          S′ bits on its edges.

Step 4. It calls level ℓ − 1 on this instance, adds the results over all terms, and divides by
          2t|R|.

Steps 1 and 2 are grid and merge (§2.5), and Step 3 is balancing (§2.6). Table 1 shows what

one level does to each parameter.
8                                                    CLAUDE

                             before                  after grid and merge after balancing

   number of nodes           Kℓ = g2 = 9Kℓ1−6 1      g = 3Kℓ8−1                        Kℓ−1
   bits on an edge
   bits on all edges         λ                       from  2  g2  λ  to   about  g2λ   L = S′/    K
   number of instances                                     3                                      2
                                      Kℓ                                                     K
                             S=        2  λ          at   most  (  11  +  1  )S        S′ =  2    L  ≤  (  11  +  2  )S
                                                                   12     g                                12     K
                                                     (t + 1)|R| = λO(g4)
                             1                                                         the same

   steps for one value of a W 1                      about g                           25S/K times a polynomial

   bits of a value of a W    β                       gβ                                β′ ≤ Kℓ2β + 5S/K + O(1)

Table 1. One level of the recursion.            Here K = Kℓ−1, g = 3K8, t = ⌈λ/3⌉ and |R| =                          g   2.
                                                                                                                     2
Additive constants that depend only on ℓ are left out, and the steps for one value of a W are

counted in evaluations of the Wa of the given instance. The corresponding bounds, in the

terms of Sections 3–8, are in the proofs of Proposition 3 (middle column) and Lemma 1 (right
column); for the last row those proofs have other bounds, gβ + g2λ + 1 and about g3β + g4λ,

which are also linear in λ and β.

    The resulting recurrence is

(8)      Tℓ(S) ≤ (t + 1)g4/4 · 2 5S/Kℓ−1 · poly(λ) · Tℓ−1(S′),                   S′ ≤      11     2        S,
                                                                                               +
                                                                                           12 Kℓ−1

where the bound on S′ holds up to an additive constant that depends only on ℓ, and Tℓ−1(S′)
is taken with β′, the number of bits of the values of the W of the groups, in the place of β.

The factor (t + 1)g4/4 bounds the number (t + 1)|R| of recursive calls, one for each term, since

|R| = g(g − 1)/2 2 < g4/4 = Kℓ2/4. It is polynomial in λ, because t ≤ λ and its degree g4/4
depends only on ℓ. The factor 25S/Kℓ−1 bounds, up to a polynomial factor, the time for one

evaluation of the W of a group; §2.6 explains it.

    The solution, by induction on ℓ. The claim is that Tℓ(S) ≤ 2eℓS · pℓ(λ, β) for a polynomial

pℓ, so that level ℓ has exponent eℓ, where

(9)                          e0 = 1,         eℓ =    11 2                        5
                                                         +             eℓ−1  +          .
                                                     12 Kℓ−1                     Kℓ−1

For ℓ = 0 this is Inequality (6). For ℓ ≥ 1, put the claim for ℓ − 1 into Inequality (8) and use
the bound on S′:

(10)     Tℓ(S) ≤ (t + 1)g4/4 · poly(λ) · pℓ−1(L, β′) · 2 5S/Kℓ−1 + eℓ−1 (11/12+2/Kℓ−1) S .

The exponent is eℓS. The factors in front are polynomial in λ and β, because Kℓ is a constant

and L, the number of bits on an edge of the subproblem, is at most a constant times λ, and

β′ is at most Kℓ2β + 5S/Kℓ−1 + O(1), which is linear in λ and β. The core of the proof is

Proposition 3, the exact statement of one level. In the units of Sections 3–8 its recurrence is

e′  =  (ρ + 2/K) e +    2/K  with  ρ  =  11  ;  its  2/K  becomes    about       4/K  here,  which   (9)   bounds        by
                                         12
5/Kℓ−1.

   The exponents go to 0. The first one is e1 = 11/12 + 7/64 ≈ 1.03. This is larger than e0 = 1,
because K0 = 64 is small. From level 2 on the exponents decrease: there Kℓ−1 ≥ K1 = 9 · 296,

and Kℓ grows doubly exponentially while eℓ shrinks only geometrically. So the terms 2/Kℓ−1

and 5/Kℓ−1 change eℓ by a negligible amount, and

(11)                                                       11 ℓ
                                                eℓ ≤ 1.12 12 .

Each level reduces the number of nodes, from 9K16 to K, and the induction needs this. Step 2,

which reduces the number of bits, takes g2 nodes to g, and Step 3 takes these to K = Kℓ−1, so

that the claim for level ℓ − 1 applies to the result.
                        A 2o(n) TIME ALGORITHM FOR 3-SAT                                          9

   Formulas. For a formula with m clauses there is no grid at the top: we merge the clauses
into 3Kℓ8 clusters and balance. This gives a level-ℓ instance with at most about 3m bits on
its edges and with β ≤ 3m, since a value of a W counts settings of the variables of at most
m clauses, and hence time 23eℓm+O(m/Kℓ) times a polynomial in m (Lemma 1 and §6). Since

eℓ → 0 and Kℓ → ∞, a constant ℓ, depending only on δ, gives time O(2δm).

2.4. The eight-square identity.

Lemma (Eight-square identity [CS03, AM99]). There is a function σ : {0, 1}3 × {0, 1}3 →
{−1, 1} such that for all x, y, u, v ∈ {0, 1}3, with ⊕ the bitwise exclusive or,

(12)  2 [x = v] [y = u] = [x ⊕ y ⊕ u ⊕ v = 0] σ(x, y) σ(v, u) + σ(x, u) σ(v, y) .

Proof. Let σ(p, q) = (−1)ϕ(p,q) with ϕ(p, q) = k≤k′ pkqk′ + q1p2p3 + p1q2p3 + p1p2q3. Equa-
tion (12) is a statement about 12 bits, and it can be checked at all 4096 settings. (§4 and

Appendix F prove it by hand.)                                                                     ■

   The identity is two centuries old: Degen found it in 1818, and Graves found it again in

1843 by showing that the norm of the octonions is multiplicative [Bae02, Section 1]. In its
classical form it writes (a21 + · · · + a82)(b12 + · · · + b82) as a sum of eight squares of sums of terms
±aibj [CS03, Chapter 6, §6.10]; §4 and Appendix F derive Equation (12) from it. From now
on σ is the function from this proof. It is not symmetric in its two arguments, so their order

matters. Multiply out the right side of Equation (12), and let R(x, y, u, v) be the term with

σ(x, y) σ(v, u) and C(x, y, u, v) the term with σ(x, u) σ(v, y). Figure 2 shows the two terms;

§2.5 calls them the row choice and the column choice.

2.5. Grid and merge. The grid. Take an instance of level ℓ ≥ 1. Let g = 3Kℓ8−1, so that it
has Kℓ = g2 nodes, and place the nodes on a g × g grid. Partition the edges into side edges

and diagonals. A side edge joins two nodes in the same row or in the same column, and every

other edge is a diagonal. The two rows and the two columns of a diagonal meet in four nodes,

the corners of a rectangle r, with top left a, top right a′, bottom left b and bottom right b′.

The diagonals of r are {a, b′} and {a′, b}, and every diagonal belongs to exactly one rectangle.

Let R be the set of rectangles, so that |R| =  g  2.  Then
                                               2

(13)  Z=                Wa(za)              Ψa,b(za, zb)       Ψa,b′ (za, zb′ ) Ψa′,b(za′ , zb).

                  z  a          side edges                r∈R

                                {a,b}

The placement is arbitrary. The grid is chosen by the algorithm and is not given by the instance.
Its only use is to define two partitions of the nodes into g parts, the rows and the columns. A
diagonal joins two different rows and two different columns. A side edge joins two different
rows or two different columns, but not both. Since all edges have λ bits, every placement gives
the same counts: the side edges are a 2/(g + 1) fraction of all edges. Figure 3 shows a rectangle.

   The case λ = 3. Suppose first that λ = 3. For a rectangle r, write

(14)  x = za(b′), y = za′(b), u = zb(a′), v = zb′(a).

These are not the whole za, za′, zb, zb′. Each is the one string of 3 bits that a corner holds for its
diagonal partner. By Equation (5), the two diagonals of r contribute the factor [x = v] [y = u]
to Equation (13). Identity (12) rewrites this factor times 2. Put it into every rectangle of
10                                                        CLAUDE

      2 × two diagonals                                   row choice                      column choice

    x = za(b′)         y = za′ (b)               x        σ(x, y)       y             x                  y

                3  3                       =                                  + σ(x, u)                  σ(v, y)

    u = zb(a′)         v = zb′ (a)               u        σ(v, u)       v             u                  v
                   merge rows
                                                          merge rows                             merge rows

                   x, y                                   x, y                               x, y
                       x, y: 6 bits                                                              x, y: 6 bits
                                                              x ⊕ y: 3 bits
                   u, v                                   u, v                               u, v

Figure 2. Equation (12) for one rectangle, and what it costs after the rows are merged. The
corners a, a′, b, b′ hold x, y, u, v, as in Equation (14). The thick lines that meet in a dot are the

hyperedge [x ⊕ y ⊕ u ⊕ v = 0]. When the columns are merged instead, the row choice costs 6

bits and the column choice costs 3.

      x                     y                 1                            3          G1     L           G2

                                     merge                                    merge

                                     rows     2                            4  groups

                                                                                          L      L

      u                     v                             56                                 G3

Figure 3. Left: the g × g grid for g = 6; the corners of a rectangle hold the copies x, v and y, u
of the strings on its two diagonals. Middle: the g merged rows; the widths show their unequal
edge bits. Right: K = 3 merged groups, padded to exactly L bits on every edge.

Equation (13):

      2|R|Z =                        Wa(za)               Ψa,b(za, zb)

                         z     a              side edges

(15)                                          {a,b}

                                              · [x ⊕ y ⊕ u ⊕ v = 0] σ(x, y) σ(v, u) + σ(x, u) σ(v, y) ,

                                              r∈R

where x, y, u, v are those of r. Expand the last product. This writes 2|R|Z as a sum of 2|R|
terms, each of the form

(16)                   Wa(za)                    Ψa,b(za, zb) [x ⊕ y ⊕ u ⊕ v = 0] σ1(r) σ2(r),

                   za                side edges                 r∈R

                                     {a,b}

where σ1(r) σ2(r) is either σ(x, y) σ(v, u) or σ(x, u) σ(v, y). In the first case the two diagonals of
r have been replaced by two row edges, {a, a′} and {b, b′}, and a hyperedge on all four corners.
Call this a row choice for r. The factor of r is then the R(x, y, u, v) of §2.4. In the second case
they have been replaced by two column edges, {a, b} and {a′, b′}, and the same hyperedge. Call
this a column choice. The factor of r is then C(x, y, u, v). Figure 2 shows both. The algorithm
computes each term on its own, adds the results, and divides by 2|R|.

   Merging. Look at any term like Expression (16). If it has at least as many row choices as
column choices, merge all rows: each row of the grid becomes one node. Otherwise merge all
columns. Say that the rows are merged, and take a rectangle r. Then x and y are part of the z
                               A 2o(n) TIME ALGORITHM FOR 3-SAT                                               11

of its upper row, and u and v are part of the z of its lower row. We say that r costs c bits if
its factor in the product, as a function of the z of these two rows, costs c bits in the sense of
Equation (3).

       • Before the rewriting, r costs 6 bits, 3 for each diagonal.
       • With a row choice, r costs 3 bits. The hyperedge tests that x ⊕ y = u ⊕ v, so the two

          rows only have to agree on this one string of 3 bits. Summing over its value θ gives

(17) [x ⊕ y ⊕ u ⊕ v = 0] σ(x, y) σ(v, u) =                   [x ⊕ y = θ] σ(x, y) · [u ⊕ v = θ] σ(v, u) .

                                                   θ∈{0,1}3           f                       f′

        This has the form of Equation (3) with c = 3: f depends only on θ and the z of the
        upper row, and f ′ only on θ and the z of the lower row.
      • With a column choice, r costs 6 bits. Its factor depends on only 6 bits of the z of the
        upper row, namely x and y. Summing over their values θ = (θ1, θ2) gives

      [x ⊕ y ⊕ u ⊕ v = 0] σ(x, u) σ(v, y)

(18)                        =            [x = θ1] [y = θ2] · [θ1 ⊕ θ2 ⊕ u ⊕ v = 0] σ(θ1, u) σ(v, θ2),

                               θ∈{0,1}6            f                               f′

        which has the form of Equation (3) with c = 6.

So no rectangle costs more than 6 bits after the merge, and at least half of them cost only 3.

This reduces 6 |R| bits to at most 4.5 |R| bits. The factor of a rectangle is no longer an equality

test, but it is turned back into one as described after Equation (3): each of the two rows gets

its own copy of θ, the function f of Equation (17) or (18) is multiplied into the W of the upper

row and f ′ into the W of the lower row, and the edge between the rows tests that the two

copies agree. The Ψa,b of the side edges inside a row become factors of the W of that row. The
side edges inside columns still run between rows with all their bits, but they are only a 1/g

fraction of the bits between rows. So for large g the merged rows share about 3/4 of the bits

that they shared before. Since g is a constant, an instance with λ = 3 has constant size, so this

case only illustrates the drop from 6 |R| to at most 4.5 |R| bits. The next part handles general

λ > 3.

General λ > 3. In the algorithm λ is not a constant. The number K of nodes depends only

on δ, while a formula with m clauses can have close to 3m bits on its edges. These bits are

spread over  K  edges,  so  λ  can  be  as  large  as  about  3m/  K     ,  which  grows  in  proportion  to  m.
             2                                                     2
Let t = ⌈λ/3⌉, append zeros to the strings so that they have 3t bits, and divide each string into

t blocks of 3 bits, x = (x1, . . . , xt). Two strings are equal exactly if all their blocks are equal, so
Equation (12) can be used on each block:

(19) 2t [x = v] [y = u] = [xj ⊕ yj ⊕ uj ⊕ vj = 0] σ(xj, yj) σ(vj, uj) + σ(xj, uj) σ(vj, yj) .

                                               j≤t

Expanding this product gives 2t terms for each rectangle, one for each way of making a row
choice or a column choice in every block, and 2t|R| terms for the whole grid. A block costs
3 bits one way and 6 bits the other, as before. So for each term, merging rows or columns,
whichever has more blocks with its choice, and turning the edge functions back into equality
tests gives an instance with about 3/4 of the bits on its edges.

   The number of terms. The final algorithm does not use this expansion, because its number
of terms is exponential in λ. The diagonals carry about 6t |R| bits, which is almost all of S, so
2t|R| is about 2S/6. An algorithm that computes each term separately, as in the case λ = 3,
therefore takes time at least about 2S/6, whatever it does for a single term. This is too slow: we
want time 2eS for arbitrarily small e. The final algorithm uses the following expansion instead,
whose number of terms is polynomial in λ.
12                                                          CLAUDE

    Grouping the terms. For each rectangle and each i ∈ {0, . . . , t}, add up all the terms of

Equation (19) with exactly i column choices, and call the sum Ai. Then

(20)                                  2t [x = v] [y = u] = A0 + A1 + · · · + At.

Putting this into every rectangle and expanding gives (t + 1)|R| terms, one for each way of

picking one Ai for every rectangle. This is polynomial in λ, because g is a constant.

   How many bits Ai costs. The terms inside one Ai differ in which blocks have the column
choice, and they have different strings θ in Equation (3). For t = 2 and merged rows, the term

with a row choice in block 1 and a column choice in block 2 has θ = (x1 ⊕ y1, x2, y2), and the

term with the choices exchanged has θ = (x1, y1, x2 ⊕ y2). Each has 9 bits. So the first term
is θ f1f1′ and the second is θ f2f2′ , where f1 and f2 depend on θ and the z of the upper
row, and f1′ and f2′ on θ and the z of the lower row. Their sum A1 = θ(f1f1′ + f2f2′ ) does
not have the form of Equation (3), which requires a single product of a function of the upper

row and a function of the lower row. But A1 = ω∈{1,2} θ fωfω′ does have this form, with the

string (ω, θ) of 1 + 9 bits in the place of θ. In general the extra part of the string ranges over

the    t     sets of i blocks that have the column choice, one set for each term of Ai. This takes
       i
          t                                                                                                  2
⌈log2     i  ⌉  bits,  which  is  at  most  t   for  every  i.  In  the  example    it  is  1  bit  because  1  = 2. We use

t bits for every i: one bit for each block, which says whether the block has the column choice.

The number i is not part of the string: the algorithm computes each of the (t + 1)|R| terms

separately, and i is fixed within a term. Since i is fixed, θ has the same number of bits in every

term of Ai, namely 3(t − i) + 6i with rows merged and 6(t − i) + 3i with columns merged. So

Ai costs at most

(21) t + 3(t − i) + 6i bits with rows merged, t + 6(t − i) + 3i bits with columns merged.

It never costs more than 6t bits, since θ = (x, y) always works for rows, and θ = (x, u) for

columns. The two numbers in Expression (21) add up to 11t, whatever i is, against 6t + 6t = 12t

for the two diagonals. For each block, rows plus columns, the count was 3 + 6 = 9 against 12,

and now it is 3 + 6 + 1 + 1 = 11 against 12. For each term, the algorithm merges all rows or all

columns, whichever gives the smaller number of bits on the edges of the merged instance. The

two totals add up to at most 11t |R| for the rectangles, so the smaller one is at most 5.5 t |R|,

against 6t |R| before. This is the factor 11/12. The exact statement is Lemma 2.
   The two expansions side by side. Suppose that a merged instance with S′ bits on its edges

is solved in time 2eS′, and let s0 be the number of bits on the side edges between the merged

parts. The running times with the expansion of Equation (19) and with that of Equation (20)

are then at most about

(22)                   2 t|R| · 2 e (4.5 t|R|+s0)           and          (t + 1)|R| · 2 e (5.5 t|R|+s0).

In each product the first factor is the number of terms, and the second is the time for one term.

For e = 1 the two products agree, up to the factor (t + 1)|R|. For e < 1 the second product is

the smaller one as soon as (1 − e) t > log2(t + 1).
   The middle column of Table 1. Two rows are joined by g side edges and by g(g−1)/2 rectangles,

so they share gλ bits plus what is counted for these rectangles, which by Expression (21) and

the sentence after it         is between    4t and 6t bits each.         In all, two        rgowg2 sλsh<arSe/bg ebtwites;enwi32tgh2tλheanadt
about g2λ bits. The           side edges    between the merged           parts carry

most 5.5 t |R| bits of the rectangles this gives the bound of Step 2, up to an additive constant

that depends only on ℓ. The W of a row is a product of the Wa of its g nodes and of functions
that are computed in polynomial time, so one value takes g evaluations.

2.6. Balancing. The running time (7) is set by the largest number of bits on an edge. After

grid  and       merge  the  edges     are  not  uniform:    they    carry  from  2  g2λ     to  about  g2λ   bits,  and  Step  2
                                                                                 3
                                    A 2o(n) TIME ALGORITHM FOR 3-SAT                                                 13

bounds   only     their  average,  by  about     11  g2λ.  Padding   every  string   to   the   length  of  the  longest
                                                 12
one would cancel the saving.

   So we first merge the g nodes into K groups (Figure 3). An edge between two groups
combines about (g/K)2 old edges, so its number of bits is close to the average. Lemma 1 finds

a grouping in which every group has at most 2g/K nodes and every two groups share at most

L bits, where      K  L  exceeds   the    number     of  bits  on  the  edges  between    the   g  nodes    by   at  most
                   2
about S/K. In a random grouping, Chebyshev’s inequality and a union bound show that both

properties hold with positive probability. This argument is what requires g to be as large as
3K8. Randomness appears only in this analysis: the algorithm is deterministic and tries all Kg

groupings, a constant number.
   The factor 25S/Kℓ−1 multiplies Tℓ−1 and is not added to it, for the following reason. A step

of the recursive call can be an evaluation of the W of a group G at one argument. By Steps 2

and 3, this value is a sum with one summand for each setting of zG, the strings za(b) of all

nodes a in G, and each summand is a product of values of the Wa of the given instance and of

functions that are computed in polynomial time. For a rectangle whose two rows (or columns,

if the columns were merged) both lie in G, the factor Ai is not written as a sum over θ. It is
evaluated directly, as the coefficient of τ i in j≤t(Rj + τ Cj), where Rj and Cj are the two

summands of Equation (19) for block j, the row choice and the column choice. A group has at
most (2g/K) · g nodes, and each of them has fewer than g2 strings of λ bits, so zG has fewer
than 2g4λ/K < 5S/K bits. The work outside the recursive calls is polynomial for each call, so

there is no further additive term.

   Where the bits inside a merged part enter. Merging removes no bits. The bits on the edges
inside a group enter the running time only through the factor 25S/Kℓ−1, and the bits on the

edges between groups enter only through Tℓ−1(S′). The exponent 5S/Kℓ−1 bounds the number
of bits of zG for a single group G. It is a maximum over the groups and not a sum, because

each evaluation concerns a single group. This gives the right column of Table 1, and the term

5/Kℓ−1 in (9) that is not multiplied by eℓ−1.
   Appendix A balances with Hoeffding’s inequality in place of Chebyshev’s (Lemma 8), so that

g exceeds K only by a factor polylogarithmic in K; this is one of four changes behind the Main

Theorem (§2.7).

2.7. The stronger bounds. For Theorem 2 it is enough that e → 0 along some sequence

of constants K. For the bound in m of the Main Theorem, three things change. First, K

grows with the input, up to a small power of m, so no cost may be hidden in a constant that

depends on K (Appendix A). What matters then is how fast e falls as K grows. Above, ℓ

levels   give  e  =  Θ(ρℓ),  where     ρ  =  11  ,  and    log K  =  Θ(16ℓ),   that  is,  e  =  Θ((log K)−α)         with
                                             12
      1
α  =  4  log(1/ρ)  ≈  0.03.  Second,      with  the  better    balancing  of   Appendix      A  one  level  squares  K,

up to a polylogarithmic factor, so log K = Θ(2ℓ)               and α =    log(1/ρ) ≈ 0√.125. Third, Appendix B
replaces the functions Ai of Lemma 2 by O(λ2)                  functions  with ρ = 1/ 2, built from operators

on a polynomial ring; the numbers of bits that they cost are logarithms of sums of partit√ion
                                                                               21b,ytwhahticihs,aen=intΘe(g1e/r√wlohgasK2)Θ, (anwd)
numbers, estimated by the Hardy–Ramanujan formula [HR18],
partitions. Together with the better balancing this gives α =

a k-CNF is solved in time 2O(ekm). So neither the better balancing nor the new functions are

the main change: each alone would give α ≈ 0.125.

   For the bound in n, a fourth change is needed. Sparsification has to be applied with a

parameter ε that tends to 0; in Calabro’s form [Cal09] it then leaves formulas in which a

variable may occur in ∆ = (k/ε)O(k) clauses, too many for the graph above, whose number of

bits on the edges grows with m. Appendix D uses a graph whose nodes hold variables instead

of clauses. The condition that no clause is violated is expanded by inclusion–exclusion over
14                                CLAUDE

sets of violated clauses, cut off at about n/ log ∆ clauses, and the nodes need to agree only

on which clauses are in the set; assignments that violate more clauses are eliminated by O(n)
sparse parity checks. This gives O(kn log ∆) bits on the edges. For k ≤ (log n)1/4 we have
log ∆ = O(k log log n), which gives the factors k2 and log log n in the bound in n, and for larger

k that bound is so large that trying all assignments is within it; we do not know whether the

factor log log n can be removed.

                             3. Networks

   Conventions. log = log2. [x = u] is 1 if the statement x = u is true and 0 otherwise. For a
positive integer K, [K] = {1, . . . , K}; ⊕ is addition of bits modulo 2; {0, 1}0 consists of the
empty string. Time is counted in operations: operations on words, which need only be long
enough to hold an address, and table queries (Definition 3). For a formula, n is the number of
variables and m the number of clauses; a 3-CNF is a set of clauses (§6), so m = O(n3), and a
bound stated in n alone holds for every m.

Definition 1. Let X , X ′ be finite sets and c ≥ 0 an integer. A function F : X × X ′ → Z factors
through c bits if there are functions f : X × {0, 1}c → Z and f ′ : X ′ × {0, 1}c → Z, called a

factorization of F , with

(23)  F (z, z′) =            f (z, θ) f ′(z′, θ) for all z ∈ X , z′ ∈ X ′.

                   θ∈{0,1}c

Equivalently, the matrix F (first index z, second index z′) is the product f · (f ′)⊤ of two integer
matrices (second index θ) with inner dimension 2c; in particular its rank is at most 2c. Two

observations:
(a) If F1, F2 on X × X ′ factor through c1, c2 bits, then the pointwise product F1F2 factors
through c1 + c2 bits: take θ = (θ1, θ2) and multiply the functions.
(b) For any π : X → {0, 1}c and π′ : X ′ → {0, 1}c, the function [π(z) = π′(z′)] =

   θ∈{0,1}c[π(z) = θ][π′(z′) = θ] factors through c bits.

Definition 2. Let P, B, τ ≥ 1 be integers. A network on J with parameters P, B, τ consists of

a finite set J of nodes; for each node a, a finite set Sa of settings and a function Wa : Sa → Z;
and for each unordered pair {a, b} of distinct nodes, a function Ψa,b : Sa × Sb → Z (with
Ψb,a(zb, za) = Ψa,b(za, zb)), an integer ca,b = cb,a ≥ 0, and a factorization (fa,b, fb,a) of Ψa,b
through ca,b bits. The settings of each node a are encoded as bit strings of one fixed length
Pa ≤ P (we identify Sa with a subset of {0, 1}Pa, so |Sa| ≤ 2P ), and: (i) b∈J\{a} ca,b ≤ P for
every a ∈ J; (ii) all values of all Wa, Ψa,b, fa,b are below 2B in absolute value; (iii) an algorithm
receives P, B and the numbers Pa, ca,b as input, and can decide membership in Sa and compute
any value of Wa, Ψa,b, fa,b with at most τ operations.

We write za for a setting of node a, and we say that a and b share ca,b bits. The value of the
network is

(24)  Z=                          Wa(za)                         Ψa,b(za, zb),

                   z∈ a∈J Sa a∈J                        {a,b}⊆J

where the sum is over all choices z = (za)a∈J of one setting za ∈ Sa for each node a, and the
second product is over all unordered pairs of distinct nodes. The number U = 2 {a,b}⊆J ca,b,
the total of the network, counts every shared bit from both of its ends. As a sum over ordered

pairs, U = (a,b)∈J2: a≠ b ca,b, so U ≤ |J | P by (i).

Definition 3. Let K ≥ 2 and λ, B ≥ 1 be integers. The (K, λ)-clique with tables W1, . . . , WK is
the following network on [K]. A setting zw of node w is a (K−1)-tuple of strings zw(w′) ∈ {0, 1}λ,
                                  A 2o(n) TIME ALGORITHM FOR 3-SAT                                               15

one for each w′ ∈ [K] \ {w}, and Sw = ({0, 1}λ)K−1 is the set of all such tuples. For w ̸= w′
and θ ∈ {0, 1}λ,

(25) cw,w′ = λ,            Ψw,w′ (zw, zw′ ) = [zw(w′) = zw′ (w)],              fw,w′ (zw, θ) = [zw(w′) = θ].

The Ww : Sw → Z are arbitrary functions with |Ww| < 2B. A setting zw is encoded by
concatenating its K − 1 strings zw(w′), so Pw = P = (K − 1)λ. The tables are not written out:

an algorithm queries them by naming w and zw ∈ Sw, and receives Ww(zw) at the cost of one

operation.

The pairs {w, w′} of distinct nodes are the edges of the clique, and zw(w′) and zw′(w) are
the two copies of the string on the edge {w, w′}, held at w and at w′; the factor Ψw,w′ of

the edge checks that they agree. So only the terms in which the two copies on every edge
agree contribute, and the value is the sum, over all choices of one string in {0, 1}λ per edge, of

  w∈[K] Ww evaluated at the strings on the edges at w. Here τ may be taken to be a constant
multiple of Kλ.

Definition 4. For an integer K ≥ 2 and a real e ≥ 0, the pair (K, e) is achievable if there are

an algorithm and a constant C, both depending only on K and e, such that for all integers
λ, B ≥ 1 and all tables with |Ww| < 2B the algorithm, given λ, B and query access, outputs
the value of the (K, λ)-clique within C 2eK2λ(B + λ)C operations.

If (K, e) is achievable, so is (K, e1) for every e1 ≥ e. Define e∗ as the infimum of all e such

that (K, e) is achievable for infinitely many K. Trying all 2λK(K−1)/2 choices of one string per

edge  shows  that  (K,  1  )  is  achievable  for  every  K,  so  e∗  ≤  1  .  From  now  on,  poly(·)  denotes  a
                        2                                                2
polynomial whose degree and coefficients depend only on K and e.

Lemma 1. Let (K, e) be achievable and g = 3K8. There is a constant C1 = C1(K, e) such
that the value of every network on [g] with parameters P, B, τ and total U is computed within
C1 2 e(U+gP/K)+2gP/K (P + B)C1 τ operations.

Proof (Figure 3, middle and right). A grouping is a function χ : [g] → [K]; its groups are
the sets Gγ = χ−1(γ), γ ∈ [K]. For γ ̸= γ′ let Yγ,γ′ = Yγ′,γ be the sum of ca,b over all
a ∈ Gγ and b ∈ Gγ′. Call χ good if (G1) every group has at most 2g/K nodes, and (G2)
Yγ,γ′ ≤ (U + gP/K)/K2 for all γ ̸= γ′.

   A good grouping exists. Note: we use the probabilistic method here just to show existence,

but the eventual algorithm finds the good grouping via brute force search, deterministically

(see line 10 of Algorithm 1 in §8). Choose χ(a) ∈ [K] independently and uniformly for
each node a. Each ordered pair (a, b) contributes with probability 1/K2, so EYγ,γ′ = U/K2.
The indicators of two ordered pairs have covariance 0 if the pairs are disjoint and at most

1 otherwise, and by (i) the ordered pairs that meet a fixed pair have c-values summing to
at most 4P . Hence Var Yγ,γ′ ≤ (a,b)∈[g]2: a̸=b ca,b · 4P = 4P U ≤ 4gP 2, and by Chebyshev
Pr(Yγ,γ′ > U/K2 + gP/K3) ≤ 4K6/g = 4/(3K2). By a union bound over the fewer than K2/2
pairs of groups, some pair violates this bound with probability less than 2/3. A group has

mean size g/K and variance at most g/K, so it exceeds 2g/K with probability at most K/g;
by a union bound over the K groups, some group does so with probability at most K2/g < 1/3.

By a union bound over these two events, the grouping fails to be good with probability less

than 1, so a good grouping exists.
   The algorithm. Being good depends only on the numbers ca,b. Go through all Kg groupings

(a constant) and fix the first good one. Let L = max{1, ⌊(U + gP/K)/K2⌋}, so that Yγ,γ′ ≤ L.

We define a (K, L)-clique whose nodes are the groups. By Definition 3 only its tables Wγ
need to be defined. For each pair of groups {γ, γ′} choose an order of the pairs {a, b} with

a ∈ Gγ, b ∈ Gγ′ (any order will do). In this order, the pair {a, b} is assigned a block of ca,b
16                               CLAUDE

consecutive positions of {1, . . . , L}; the L − Yγ,γ′ positions after the last block hold the appended

bits. An argument of Wγ is a function Θ : [K] \ {γ} → {0, 1}L. For a ∈ Gγ and b ∈/ Gγ let
θa,b ∈ {0, 1}ca,b consist of the bits of Θ(χ(b)) in the block of {a, b}. Put

          Wγ(Θ) = [all appended bits are 0]     Wa(za)                       Ψa,b(za, zb)

(26)                             (za)a∈Gγ a∈Gγ             {a,b}⊆Gγ

                                                fa,b(za, θa,b).

                                             a∈Gγ , b∈/Gγ

Here each za ranges over Sa. The value of this clique is by definition a sum over the settings
of its nodes γ. The two copies of the string on an edge {γ, γ′} must agree, and both Wγ and

Wγ′ read θa,b from the same block of this string, so θa,b = θb,a; the appended bits must be 0.

Together with the sums inside the tables, this is a sum over all z ∈ a∈[g] Sa and over one
string θa,b ∈ {0, 1}ca,b per pair {a, b} of nodes in different groups. Each θa,b occurs only in fa,b

and fb,a, and θa,b∈{0,1}ca,b fa,b(za, θa,b) fb,a(zb, θa,b) = Ψa,b(za, zb), so the value equals Z.

   Cost. The sum defining Wγ(Θ) has at most (2P )2g/K = 22gP/K terms, each a product of at
most g2 values. So |Wγ| < 2B′ with B′ = ⌈2gP/K⌉ + g2B, and one entry costs 22gP/K poly(P +
B) τ operations. Run the algorithm for (K, e) with L, B′ in the roles of λ, B; this is legitimate
because Definition 4 covers all integer tables. Answer each of its at most C 2eK2L(B′ + L)C
queries by computing the entry. Since K2L ≤ K2 + U + gP/K and L ≤ 2gP , the bound

follows.                                                                                   ■

          4. Two crossing equalities as a sum of ⌈λ/3⌉ + 1 cheaper functions

    Here x, y, u, v ∈ {0, 1}λ are strings, and x, y, u, v, p, q, k ∈ {0, 1}3 are blocks of three bits, on

which ⊕ acts bit by bit. A function of (x, y, u, v), or of four blocks (x, y, u, v), factors through

c bits row-wise if it does so as a function of (x, y) and (u, v), and column-wise if it does so as

a function of (x, u) and (y, v) (Definition 1); §2.5 says “with rows merged” and “with columns

merged”. The product [x = v][y = u] is called a crossing: each of its two equalities joins a

string of (x, y) to one of (u, v), and a string of (x, u) to one of (y, v), so both splits separate

the two strings of each equality. The starting point is a classical identity, the eight-square

identity. For blocks p = (p1, p2, p3) and q = (q1, q2, q3) define the sign

(27)      σ(p, q) = (−1)ϕ(p,q),  ϕ(p, q) = 1≤i≤j≤3 piqj + q1p2p3 + p1q2p3 + p1p2q3.

Eight-square identity (Degen 1818, Graves 1843). For all blocks p, q, p′, q′ with p ⊕ q = p′ ⊕ q′
and q ̸= q′,

(28)                             σ(p, q) σ(p′, q′) + σ(p, q′) σ(p′, q) = 0.

Equivalently, for real variables ap, bq, where p, q, k range over the blocks,

(29)      p a2p                  q b2q = k p,q: p⊕q=k σ(p, q) apbq 2.

Only (28) is used below; Appendix F proves it by a short computation modulo 2 and shows
that the two forms are equivalent. The classical identity writes (a21 + · · · + a82)(b12 + · · · + b82)
as a sum of eight squares, each the square of a sum of eight terms ±aibj; Conway and Smith
print it in full [CS03, Chapter 6, §6.10]. It says that the norm of the octonions is multiplicative

[CS03, §§6.3–6.4]. The second form above is this statement for an orthonormal basis (ep) of the
octonions with epeq = σ(p, q) ep⊕q; that the octonions have such a basis is due to Albuquerque
and Majid [AM99, Propositions 3.7 and 4.4] (the arXiv version misprints the last term of ϕ).

For the history see Baez [Bae02, Section 1].
                                A 2o(n) TIME ALGORITHM FOR 3-SAT                                   17

Let ψk(p, q) = [p ⊕ q = k] σ(p, q), and for blocks x, y, u, v let

(30) R(x, y, u, v) =            ψk(x, y) ψk(v, u),  C(x, y, u, v) =            ψk(x, u) ψk(v, y).

                      k∈{0,1}3                                       k∈{0,1}3

So R factors through 3 bits row-wise, C factors through 3 bits column-wise, both have values
in {−1, 0, 1}, and

(31)                               R + C = 2 [x = v][y = u].

Indeed, R = [x ⊕ y = v ⊕ u] σ(x, y) σ(v, u) and C = [x ⊕ u = v ⊕ y] σ(x, u) σ(v, y), and both

brackets say x ⊕ y ⊕ u ⊕ v = 000. If this fails, all three functions in (31) are 0. If it holds and
y = u, then x = v and R = C = σ(x, y)2 = 1. If it holds and y ≠ u, then R + C = 0 by (28)
with (p, q, p′, q′) = (x, y, v, u).

Definition 5. Let t = ⌈λ/3⌉. Append 3t − λ zeros to each of x, y, u, v and cut the results
into blocks xs, ys, us, vs ∈ {0, 1}3, s ∈ [t]. For a formal variable T , the functions A0, . . . , At :
({0, 1}λ)4 → Z are the coefficients in

(32)  t    R(xs, ys, us, vs) + T   · C(xs, ys, us, vs)      =  t    Ai(x,  y,  u,  v)  T  i.
      s=1                                                      i=0

Let criow = min{2λ, 4t + 3i} and cicol = min{2λ, 7t − 3i}.

Lemma 2. For every λ ≥ 1 and i ∈ {0, . . . , t}:
(a) A0 + · · · + At = 2t[x = v][y = u], and Ai has integer values with |Ai| ≤ 2t, computable in

time poly(λ).
(b) As a function of (x, y) and (u, v), Ai factors through criow bits; as a function of (x, u) and
(y, v), through cicol bits. The functions of both factorizations have values at most 2t in absolute
value, computable in time poly(λ).
(c) criow ≤ 2λ, cciol ≤ 2λ, and cirow + cicol ≤ 4ρλ + 8, where ρ = 11/12.

Proof. (a) Set T = 1 and use (31); the appended zeros agree. The t factors are polynomials in

T of degree at most 1 with coefficients in {−1, 0, 1}, so multiplying them out one at a time

takes time poly(λ), and |Ai| ≤  t  ≤ 2t.
                                i
(b) Every function F : {0, 1}c × X ′ → Z factors through c bits, by F (z, z′) = θ∈{0,1}c[z =
θ] F (θ, z′). So Ai factors through 2λ bits, and R and C through 6 bits, both row-wise and

column-wise. Now Ai is the sum, over the sets Q ⊆ [t] with |Q| = i, of the product that takes

C at the blocks s ∈ Q and R at the others. By (30) and observation (a) after Definition 1, this

product has a row-wise factorization (fQ, fQ′ ) through 3(t − i) + 6i bits, whose index θ′ lists the
indices of the blocks s = 1, . . . , t in this order, with values in {−1, 0, 1}. Let θ = (Q, θ′), where

a set Q ⊆ [t] is written as a string of t bits, and put f (·, θ) = fQ(·, θ′) and f ′(·, θ) = fQ′ (·, θ′)
if |Q| = i, and f (·, θ) = f ′(·, θ) = 0 otherwise. This is a row-wise factorization of Ai through
t + 3(t − i) + 6i = 4t + 3i bits. Column-wise the roles of R and C are exchanged, which gives

t + 6(t − i) + 3i = 7t − 3i bits. Whenever one of these numbers exceeds 2λ, use the factorization

through 2λ bits instead.

(c) The first two bounds hold by definition. Moreover cirow + cicol ≤ (4t + 3i) + (7t − 3i) = 11t,

and t ≤ (λ + 2)/3, so 11t ≤ 11λ/3 + 8 = 4ρλ + 8.                                                   ■

   Each block costs 3 + 6 bits in the two directions together, plus 1 + 1 bits to name Q: 11
bits, against 6 + 6 without (31). The four-square identity, on blocks of two bits, would give
2 + 4 + 1 + 1 = 4 + 4, no saving.
18                                            CLAUDE

                             5. One level of the recursion

    Let ρ = 11/12, as in Lemma 2(c), and for a given λ let t = ⌈λ/3⌉, as in Definition 5.

Proposition 3. If (K, e) is achievable and g = 3K8, then (g2, e′) is achievable for e′ =
(ρ + 2/K)e + 2/K. Hence e∗ = 0.

Proof. Take a (g2, λ)-clique with value Z and put N = g4λ; the goal is cost 2e′N poly(B + λ).
Identify the nodes with grid points (a, j) ∈ [g]2 (row a, column j). A rectangle q is a choice of two
rows a < a′ and two columns j < j′, adjacent or not; its corners are (a, j), (a, j′), (a′, j), (a′, j′),
its diagonals are the edges {(a, j), (a′, j′)} and {(a, j′), (a′, j)}, and its four strings are (Figure 3,

left)

(33) xq = z(a,j)((a′, j′)), yq = z(a,j′)((a′, j)), uq = z(a′,j)((a, j′)), vq = z(a′,j′)((a, j)).

So [xq = vq][yq = uq] is the product of the clique’s factors Ψ on the two diagonals of q. Every
edge whose endpoints differ in both row and column is a diagonal of exactly one rectangle,

the one given by the rows and columns of its endpoints; call the other edges (inside a row or

inside a column) straight. The set R of rectangles has        g  2  ≤  g4/4  elements.  Multiply  Z  by
                                                              2
2t|R|, apply Lemma 2(a) to every rectangle, and expand:

                                    2t|R|Z =             Zι,

(34)                                           ι:R→{0,...,t}

      Zι =             Ww (zw )     [zw(w′) = zw′ (w)] Aι(q)(xq, yq, uq, vq).

                 z  w        {w,w′} straight                     q∈R

Here z = (zw)w∈[g]2 ranges over all choices of one setting zw ∈ Sw for each grid point w, and
the first product is over all w ∈ [g]2.

    Two networks for each ι. Fix ι. The row network has node set [g], the rows. A setting of

row a is the tuple (z(a,j))j∈[g] of the settings of its g grid points; Sa is the set of these tuples,
encoded by concatenation in g(g2 − 1)λ ≤ P bits, where P = g3λ. Wa is the product of the g

table entries of row a and of the factors of the straight edges inside row a. Ψa,a′ is the product
of the factors of the g straight edges between rows a and a′ and of Aι(q)(xq, yq, uq, vq) over

the g(g − 1)/2 rectangles q with these two rows. Each factor in (34) is used exactly once, so
the value is Zι. Since xq, yq belong to row a and uq, vq to row a′, observations (a), (b) after

Definition 1 and the first factorization in Lemma 2(b) show that Ψa,a′ factors through

(35)  ca,a′ = gλ + q with rows a,a′ cιr(oqw) ≤ gλ + g(g − 1)λ = g2λ bits.

The column network is defined in the same way with rows and columns exchanged. There xq, uq
and yq, vq are separated, so the second factorization applies, and (35) holds with ccol in place
of crow. Both networks satisfy Definition 2 with P = g3λ (so gP = N ), with B1 = gB + g2λ + 1
in the role of B, and with τ = poly(B + λ): indeed a′∈[g]\{a} ca,a′ ≤ g3λ, |Wa| < 2gB, and

Ψa,a′ and the functions of its factorization are products of indicators and of g(g − 1)/2 numbers

of absolute value at most 2t ≤ 2λ.

   The smaller total. Let Urow, Ucol be the totals U of the two networks. By (35), and because
U counts ordered pairs, Urow = g2(g − 1)λ + 2 q∈R cιr(oqw) and Ucol = g2(g − 1)λ + 2 q∈R cιc(oql).
By Lemma 2(c), cirow + cicol ≤ 11λ/3 + 8. Hence

(36)  min(Urow, Ucol)  ≤  1  (Urow  + Ucol) ≤  N  + |R|  11λ/3 + 8     ≤N    ρ  +  1  + 2g4.
                          2                    g                                   g

Without Lemma 2 each rectangle would contribute 4λ to each total, and both totals would be
g3(g − 1)λ ≈ N . Rows or columns are chosen once per ι, for the whole grid; nothing is chosen

rectangle by rectangle.
                                 A 2o(n) TIME ALGORITHM FOR 3-SAT                            19

    Cost. Apply Lemma 1 to the network with the smaller total. By (36), gP = N and 1/g ≤ 1/K,

its exponent satisfies e(U + N/K) + 2N/K ≤ N (ρ + 2/K)e + 2/K + 2eg4 = e′N + 2eg4, and

the other factors are poly(B + λ). There are (t + 1)|R| ≤ (B + λ)g4/4 functions ι. This is a

polynomial in B + λ because g depends only on K, and Definition 4 allows such a factor; 22eg4

is a constant. Adding the Zι and dividing by 2t|R| gives Z. So (g2, e′) is achievable.
   e∗ = 0. Let e > e∗; then (K, e) is achievable for infinitely many K. Let e′′ > ρe. For all

large K we have (ρ + 2/K)e + 2/K ≤ e′′, so (9K16, e′′) is achievable for infinitely many K, and

therefore e∗ ≤ e′′. Letting e′′ → ρe and e → e∗ gives e∗ ≤ ρe∗. Since 0 ≤ e∗   ≤  1  and  ρ  < 1,
e∗ = 0. That is, for every η > 0, (K, η) is achievable for infinitely many K.     2            ■

                                            6. Proof of Theorem 2

   A literal is a variable (positive literal) or its negation (negative literal), a clause is a nonempty
set of literals, and a 3-CNF is a finite set of clauses with at most 3 literals each.

Lemma 4 (Sparsification Lemma; Impagliazzo, Paturi and Zane [IPZ01, Corollary 1, p. 523],
in the form of Dell et al. [DHMTW14, Lemma A.1 with condition (1′)], for clauses of at most
3 literals). For every ε > 0 there is a constant M (ε) ≥ 1 such that for every 3-CNF φ on n
variables one can compute deterministically, in time 2εn times a polynomial in n, at most 2εn
3-CNFs on the same variables, each with at most M (ε) · n clauses, such that an assignment
satisfies φ if and only if it satisfies at least one of them, and no two of them share a satisfying
assignment.

That no two of the formulas share a satisfying assignment is what condition (1′) of Dell et al.
adds; they sketch its proof, and Appendix C sketches the analogous change in the algorithm of
Calabro [Cal09].

Proof of Theorem 2. Constants and reduction. We may assume δ ≤ 1. Let M = M (δ/3) and

δ′  = δ/(3M ) ≤  1  .  Since e∗  = 0 < δ′/12 and achievability is monotone in e (Definition 4),
                 3
(K, δ′/12) is achievable for infinitely many K. Fix such a K ≥ 72/δ′ and put g = 3K8; all these

constants depend on δ only. By Lemma 4 with ε = δ/3, the number of satisfying assignments

of the given formula is the sum of those of the formulas of the lemma, so it suffices to compute

the number of satisfying assignments of a 3-CNF Φ on n variables with m ≤ M n clauses, in
time O(2δ′m) plus a polynomial in n. If m = 0 the number is 2n; let m ≥ 1.

    Clusters, occurrences, equality tests (Figure 1; there each clause is drawn as its own node,

each bit on a solid line between two clauses is an equality test, and the shaded sets, labeled

G1, G2, G3, are three clusters). Divide the clauses of Φ into g clusters, numbered by a ∈ [g], of
at most m¯ = ⌈m/g⌉ clauses each; clusters may be empty. An occurrence is a pair o = (E, ω) of

a clause E ∈ Φ and a literal ω ∈ E, that is, one position of one clause. It is an occurrence of

the variable of ω, whether ω is positive or negative, and it lies in the cluster of E. For each

variable, list all its occurrences in Φ, across all clusters, in some order o1, . . . , od (any order will

do); the pairs {o1, o2}, {o2, o3}, . . . , {od−1, od} of consecutive occurrences are the equality tests,
or tests, of this variable. An occurrence lies in at most two tests. The total number of tests is

the number of occurrences minus the number of variables that occur, hence at most 3m − 1.

The network of Φ is the following network on [g] with P = 6m¯ and B = 1.

• A setting za of node a is a bit string with one bit za[o] for each occurrence o in cluster a,
  and Sa is the set of all these bit strings. Their length is at most 3m¯ ≤ P .2 The bit za[o] is a

    proposed value of the variable of which o is an occurrence, not of the literal: call o = (E, ω)

    true if ω is positive and za[o] = 1, or ω is negative and za[o] = 0.

    2P is taken as large as 6m¯ because b̸=a ca,b can reach 6m¯ .
20                                           CLAUDE

• Wa : Sa → {0, 1} is 1 exactly if every clause of cluster a has a true occurrence and
  za[o] = za[o′] for every test {o, o′} with both occurrences in cluster a.

• For a ≠ b, ca,b is the number of tests with one occurrence in cluster a and the other in
  cluster b. Choose an order of these tests, and let za|b ∈ {0, 1}ca,b list the bits of za at

    their occurrences in cluster a; likewise zb|a. Put Ψa,b(za, zb) = [za|b = zb|a], factorized by
    fa,b(za, θ) = [za|b = θ] and fb,a(zb, θ) = [zb|a = θ], θ ∈ {0, 1}ca,b .

Definition 2 holds: b≠ a ca,b ≤ 2 · 3m¯ = P , all values are 0 or 1, and τ is polynomial in m, after
a preparation in time polynomial in n. Every term of the value Z is 0 or 1. Each test is checked

exactly once, by a Wa or a Ψa,b, so a term is 1 exactly if all occurrences of each variable carry

the same bit and every clause has a true occurrence. Hence Z is the number of assignments of
the variables occurring in Φ that satisfy Φ, and Φ has Z · 2n′ satisfying assignments, where n′

of the n variables do not occur in Φ.

    Cost. U counts each test between two clusters twice, so U ≤ 2(3m − 1) < 6m; and

gP = 6g⌈m/g⌉ ≤ 6(m + g). With e = δ′/12, K ≥ 72 and 1/K ≤ δ′/72, the exponent in

Lemma 1 is

(37)             eU  +  e  gP  +  2gP  <  1  δ′m  +   1   δ′(m  +  g)  +  1  δ′(m  +  g)
                           K       K      2          144                  6

                                       =  97   δ′m   +  25   δ′g  ≤    3  δ′m  +   δ′g.
                                          144           144            4

The remaining factor C1 2δ′g(P + B)C1τ is polynomial in m, hence O(2δ′m/4). So, with the
preparation, Z is computed in time O(2δ′m) plus a polynomial in n, and δ′m ≤ δ′M n = δn/3.

Lemma 4 yields at most 2δn/3 such formulas, in time 2δn/3 times a polynomial in n, and
multiplying by 2n′ and adding up takes time polynomial in n for each of them, so the total

time is O(2δn).                                                                           ■

                                                 7. Consequences

Definition 6 (sk, s∞ and ETH [IP01, p. 368]; SETH [CIP09, p. 77]). For an integer k ≥ 1,
a k-CNF is a finite set of clauses with at most k literals each, and k-SAT is the problem of
deciding whether a given k-CNF is satisfiable. Let sk be the infimum of all δ ≥ 0 such that some
deterministic algorithm decides k-SAT on n variables in time O(2δn), and let s∞ = supk≥3 sk.
The Exponential Time Hypothesis (ETH) is the statement that sk > 0 for all k ≥ 3. The Strong
Exponential Time Hypothesis (SETH) is the statement s∞ = 1.

   Trying all assignments gives sk ≤ 1, so s∞ ≤ 1. A k-CNF is also a (k + 1)-CNF, so sk ≤ sk+1.
Hence s∞ = limk→∞ sk, and ETH is the same as s3 > 0. Impagliazzo and Paturi [IP01, p. 374]
pose s∞ = 1 as an open problem, and Calabro, Impagliazzo and Paturi [CIP09] give it its name.
Impagliazzo and Paturi [IP01] do not say whether the algorithms in the definition of sk are
deterministic or randomized, and Calabro, Impagliazzo and Paturi [CIP09] allow randomized
ones. A deterministic algorithm is a randomized algorithm that uses no random bits, so allowing
randomness can only make sk smaller, and Corollary 5 holds under each of these conventions.

Corollary 5. sk = 0 for every k ≥ 3. Hence s∞ = 0, and both ETH and SETH are false.

Proof. A 3-CNF is satisfiable if and only if its number of satisfying assignments is positive,
so Theorem 2 gives s3 = 0, which is the negation of ETH; for this, the proof of Theorem 2
needs Lemma 4 only in the form of Impagliazzo, Paturi and Zane [IPZ01, Corollary 1, p. 523],
without the condition that no two of the formulas share a satisfying assignment: without it
the sum may count an assignment more than once, but it is still positive exactly if the given
formula is satisfiable. By a theorem of Impagliazzo, Paturi and Zane [IPZ01, Theorem 3, p. 525],
which rests on their Sparsification Lemma, s3 = 0 implies sk = 0 for every k ≥ 3; the reduction
(sparsify, then split every long clause into clauses of 3 literals with new variables) uses no
A 2o(n) TIME ALGORITHM FOR 3-SAT                                               21

randomness (Calabro, Impagliazzo and Paturi [CIP06, Lemma 1] state the Sparsification Lemma

with a deterministic algorithm). In terms of the numbers sk this is stated by Impagliazzo and
Paturi [IP01, Theorem 1, p. 368]: the statements “For all k ≥ 3, sk > 0”, “For some k, sk > 0”

and “s3 > 0” are equivalent. Hence s∞ = limk sk = 0 ≠ 1. Put differently: s∞ = 1 gives sk > 0

for some k, hence s3 > 0; so SETH implies ETH, and refuting ETH refutes SETH.  ■

The nondeterministic variant NSETH [CGIMPS16], which says that for every ε > 0 there is a

k such that the tautologies among the k-DNF formulas on n variables are not recognized in
nondeterministic time 2(1−ε)n, is false as well: a k-DNF is a tautology exactly if its negation, a

k-CNF, is unsatisfiable, and a deterministic algorithm is in particular a nondeterministic one.

Circuit lower bounds. By a theorem of Williams [Wil13, Theorem 6.1], if ETH is false
then ENP, the class of languages decided in time 2O(n) with an oracle for NP, does not have

linear-size circuits (see also Williams [Wil14b, Theorem 5.8] and Jahanjou, Miles and Viola
[JMV15, Corollary 2, item (1), with Corollary 3, item (1′)]). So, by Corollary 5, there is a
language in ENP that is not decided by (non-uniform) Boolean circuits of size O(n).

Corollary 6. For every k ≥ 3 and δ > 0 there is a deterministic algorithm that computes the
number of satisfying assignments of a k-CNF on n variables in time O(2δn). For k = 3 this

says that the counting version #ETH of ETH [DHMTW14, p. 21:5] is false.

Proof. For k = 3 this is Theorem 2. By the work of Dell et al. [DHMTW14, Lemma A.1 with

condition (1′), and the proof of Theorem 1.1, pp. 21:24–21:25] this case suffices. First, their form

of the Sparsification Lemma, which Lemma 4 states for k = 3, turns a k-CNF on n variables,

for any ε > 0, into at most 2εn k-CNFs on the same variables, each with O(n) clauses, no two

of which share a satisfying assignment, so that their numbers of satisfying assignments add up.

Second, each of these is turned into a 3-CNF with O(n) clauses and O(n) variables and the

same number of satisfying assignments, by the standard width reduction, which introduces a

constant number of new variables for each clause. The number is preserved if each new variable

is forced, by three clauses of at most 3 literals, to equal the disjunction of the two literals that

it replaces in a long clause; Dell et al. [DHMTW14] do not spell this out. The constants in

O(n) depend on k and ε, so choosing ε = δ/3 first and then applying Theorem 2 with a small

enough value in place of δ gives time O(2δn).                                  ■

Corollary 7. For all δ > 0 and k ≥ 3 there are deterministic algorithms that, given a graph
on n vertices, with any number of edges, and an integer s, compute in time O(2δn) the number
of its independent sets of size s, and likewise of its cliques, vertex covers and dominating sets
of size s and of its proper colorings with k colors. In particular, they decide Independent Set,
Clique, Vertex Cover, Dominating Set and k-Coloring, since subsets of independent sets and of
cliques, and supersets of vertex covers and of dominating sets, are again such sets.

Proof. For deciding Independent Set, Clique, Vertex Cover and k-Coloring, the corollary follows
from prior work: these problems, with the number n of vertices as the parameter, reduce to
3-SAT by subexponential reduction families [IPZ01, Theorems 3 to 5, pp. 525–526], which carry
over Theorem 2’s time O(2δn) for every δ > 0 (see also Flum and Grohe [FG04, Corollary 7.1]).
These results cover neither Dominating Set nor the counts, for which we argue as follows.

   Let the variable xv say whether the vertex v is in the set S. As in the work of Impagliazzo,
Paturi and Zane [IPZ01, proof of Theorem 5], a circuit with O(n) gates of two inputs tests
whether |S| = s; a new variable for each gate, clauses of at most 3 literals that force it to
equal the value of the gate, and a clause that makes the output true give a 3-CNF Γ with O(n)
variables and O(n) clauses. Each S of size s extends to exactly one satisfying assignment of Γ,
and no other S to any. Add the clause {¬xu, ¬xv} for each edge uv; Corollary 6 then counts
the independent sets of size s. The cliques of size s are the independent sets of size s of the
22                                        CLAUDE

complement graph, and the vertex covers of size s are the complements of the independent sets

of size n − s. The proper colorings correspond one to one to the satisfying assignments of a

k-CNF on kn variables, which says that each vertex has exactly one color and that the ends of

each edge have different colors. For dominating sets add to Γ, for each vertex v, the clause

that consists of xv and of xu for all neighbors u of v, and, for an integer w ≥ 3, shorten these

clauses as Calabro, Impagliazzo and Paturi do [CIP06, §3]: while a clause has more than w

literals, pick w of them and branch, either deleting its other literals or setting the w literals to

false. Each satisfying assignment survives in exactly one branch. A path to a leaf takes the

first branch at most n times and the second, which sets w more of the variables xv, at most
n/w times, so there are 2O(n log w/w) leaves, each a w-CNF on the variables not yet set. Choose

w so large that the number of leaves is at most 2δn/2, apply Corollary 6 to each leaf, and add

up. All these formulas have O(n) variables, so Corollary 6, applied with a small enough value

in place of δ, gives time O(2δn).                                                             ■

                              8. The algorithm in pseudocode

    The proofs go from small K to large K; Algorithm 1 runs the other way. For ℓ ≥ 0 let

(38)   K0 = 64,  e0  =  1  ,  gℓ = 3Kℓ8,  Kℓ+1 = gℓ2 = 9Kℓ16,   eℓ+1 = (ρ + 2/Kℓ) eℓ + 2/Kℓ.
                        2

By brute force and Proposition 3, (Kℓ, eℓ) is achievable for every ℓ, and eℓ → 0, because ρ < 1
and Kℓ → ∞.

   The number of nodes drops from Kℓ to Kℓ−1 ≈ Kℓ1/16 per level, so the depth of the recursion
is ℓ: a constant for fixed δ. From one level to the next the total K2λ shrinks by a factor of

Algorithm 1. Counting the satisfying assignments of a 3-CNF. The numbers Kℓ, gℓ, eℓ are defined in
(38). For Theorem 2, ε = δ/3, δ′ is as in §6, and ℓ is the first level with Kℓ ≥ 72/δ′ and eℓ ≤ δ′/12. The

algorithm of Theorem A has the same structure; it differs in the choice of ε and ℓ, in the numbers Kℓ, gℓ,
which are those of (40) (but 3Kℓ8 clusters in line 8), in the groupings and the number L (Lemma 8) and,
for other pieces, in lines 16 and 19; for the decision statement, Theorem A(d), whose list of formulas is

Calabro’s [Cal09], the value returned in line 4 is positive exactly if φ is satisfiable; see Appendix A.

    1 procedure #Sat(φ) ▷ φ is a 3-CNF on n variables

    2 for each Φ in the list that Lemma 4 computes from φ and ε do

    3  NΦ ← 2n′ · Count(Φ) ▷ n′ of the n variables do not occur in Φ

    4  return Φ NΦ ▷ the number of satisfying assignments of φ

    5 procedure Count(Φ) ▷ Φ is a 3-CNF with m clauses; §6

    6 if m = 0 then return 1

    7 choose the level ℓ ▷ see above

    8 return Network(ℓ, the network of Φ on gℓ clusters)

    9 procedure Network(ℓ, a network on gℓ nodes) ▷ returns its value; Lemma 1, K = Kℓ

10 try all groupings into Kℓ groups until one is good ▷ good: (G1) and (G2) in the proof of Lemma 1

11 let L and the tables Wγ be as in the proof of Lemma 1 ▷ not stored; computed when queried

12 return Clique(ℓ, L, (Wγ)γ)
13 procedure Clique(ℓ, λ, the tables (Ww)w of a (Kℓ, λ)-clique) ▷ its value; Proposition 3, K = Kℓ−1
14 if ℓ = 0 then return the sum of w∈[K0] Ww over all choices of one string per edge (brute

             force)

15 put the Kℓ = g2 nodes on a g × g grid, where g = gℓ−1; sum ← 0
16 for each function ι : R → {0, . . . , ⌈λ/3⌉} do ▷ R is the set of rectangles

17     form the row network and the column network of ι ▷ g nodes each; both have the value Zι

18     sum ← sum + Network(ℓ − 1, the one of the two with the smaller total U )

19     return sum / 2⌈λ/3⌉|R| ▷ by (34)
                                    A 2o(n) TIME ALGORITHM FOR 3-SAT                                                  23

about    ρ  or  more,  and   brute  force  at  the  bottom      costs  about     2K02λ/2;  this  is  where  eℓ  ≈  1  ρℓ
                                                                                                                   2
                                                      1  ρℓ            0.56 ρℓ;
comes    from   (precisely,  unrolling  (38)   gives  2      ≤  eℓ  ≤            the  excess  comes  from   the    two

terms 2/Kℓ in (38)). A table passed to Clique is not an array but a procedure: a query to Wγ

is answered by evaluating the sum in Lemma 1, which in turn queries the tables one level up.

                                               References

[AGHP92]        N. Alon, O. Goldreich, J. Håstad, R. Peralta. Simple constructions of almost k-wise inde-

                pendent random variables. Random Structures & Algorithms 3(3):289–304, 1992.

[AKK22]         P. Austrin, P. Kaski, K. Kubjas. Tensor network complexity of multilinear maps. Theory of

                Computing 18(16):1–54, 2022. Conference version: ITCS 2019. arXiv:1712.09630.

[AM99]          H. Albuquerque, S. Majid. Quasialgebra structure of the octonions. Journal of Algebra

                220(1):188–224, 1999. doi:10.1006/jabr.1998.7850. arXiv:math/9802116 (numbering cited

                from this version).

[Bae02]         J. C. Baez. The octonions. Bulletin of the American Mathematical Society 39(2):145–205,

                2002. Erratum: 42:213, 2005. arXiv:math/0105155.

[BCKLOSW26] C. Brand, R. Curticapean, P. Kaski, B. Li, I. Orzel, T. Seppelt, J. Wang. Beyond bilinear

                complexity: what works and what breaks with many modes? In CCC 2026, LIPIcs 383,

                pages 11:1–11:23. doi:10.4230/LIPIcs.CCC.2026.11. arXiv:2602.11975.

[BCKN12]        H. L. Bodlaender, M. Cygan, S. Kratsch, J. Nederlof. Solving weighted and counting variants

                of connectivity problems parameterized by treewidth deterministically in single exponential

                time. arXiv:1211.1505, 2012.

[BI18]          A. Backurs, P. Indyk. Edit distance cannot be computed in strongly subquadratic

                time (unless SETH is false). SIAM Journal on Computing 47(3):1087–1097, 2018.

                doi:10.1137/15M1053128. Conference version: STOC 2015. arXiv:1412.0348.

[BK24]          A. Björklund, P. Kaski. The asymptotic rank conjecture and the set cover conjecture are not

                both true. In STOC 2024, pages 859–870. doi:10.1145/3618260.3649656. arXiv:2310.11926.

[Cal09]         C. Calabro. The Exponential Complexity of Satisfiability Problems. Ph.D. dissertation,

                University of California, San Diego, 2009.

[CC17]          J.-Y. Cai, X. Chen. Complexity of counting CSP with complex weights. Journal of the ACM

                64(3), Article 19, 2017. doi:10.1145/2822891. arXiv:1111.2384.

[CDLMNOPSW16] M. Cygan, H. Dell, D. Lokshtanov, D. Marx, J. Nederlof, Y. Okamoto, R. Paturi, S. Saurabh,

                M. Wahlström. On problems as hard as CNF-SAT. ACM Transactions on Algorithms 12(3),

                Article 41, 2016. doi:10.1145/2925416. Conference version: CCC 2012. arXiv:1112.2275.

[CFKLMPPS15] M. Cygan, F. V. Fomin, Ł. Kowalik, D. Lokshtanov, D. Marx, M. Pilipczuk, M. Pilipczuk,

                S. Saurabh. Parameterized Algorithms. Springer, 2015. doi:10.1007/978-3-319-21275-3.

[CGIMPS16]      M. L. Carmosino, J. Gao, R. Impagliazzo, I. Mihajlin, R. Paturi, S. Schneider. Nonde-

                terministic extensions of the Strong Exponential Time Hypothesis and consequences for

                non-reducibility. In ITCS 2016, pages 261–270. doi:10.1145/2840728.2840746. ECCC TR15-

                148.

[CHKX06]        J. Chen, X. Huang, I. A. Kanj, G. Xia. Strong computational lower bounds via param-

                eterized complexity. Journal of Computer and System Sciences 72(8):1346–1367, 2006.

                doi:10.1016/j.jcss.2006.04.007. Conference version: STOC 2004.

[CHR24]         L. Chen, S. Hirahara, H. Ren. Symmetric exponential time requires near-maximum circuit

                size. In STOC 2024, pages 1990–1999. arXiv:2309.12912.

[CIP06]         C. Calabro, R. Impagliazzo, R. Paturi. A duality between clause width and clause density

                for SAT. In CCC 2006, pages 252–260.

[CIP09]         C. Calabro, R. Impagliazzo, R. Paturi. The complexity of satisfiability of small depth circuits.

                In Parameterized and Exact Computation (IWPEC 2009), Lecture Notes in Computer Science

                5917, pages 75–85. Springer, 2009. doi:10.1007/978-3-642-11269-0_6.

[CKN12]         M. Cygan, S. Kratsch, J. Nederlof. Fast Hamiltonicity checking via bases of perfect matchings.

                arXiv:1211.1506, 2012.

[Coo06]         S. Cook. The P versus NP problem. In J. Carlson, A. Jaffe, A. Wiles (eds.), The Millennium

                Prize Problems. Clay Mathematics Institute and American Mathematical Society, 2006.

[Coo71]         S. A. Cook. The complexity of theorem-proving procedures. In STOC 1971, pages 151–158.

                doi:10.1145/800157.805047.

[CS03]          J. H. Conway, D. A. Smith. On Quaternions and Octonions: Their Geometry, Arithmetic,

                and Symmetry. A K Peters, 2003.
24                                                        CLAUDE
[CVZ19]
           M. Christandl, P. Vrana, J. Zuiddam. Asymptotic tensor rank of graph tensors: beyond
[CW16]     matrix multiplication. computational complexity 28(1):57–111, 2019. doi:10.1007/s00037-018-
           0172-8. arXiv:1609.07476.
[CX15]     T. M. Chan, R. Williams. Deterministic APSP, Orthogonal Vectors, and more: quickly
[CXZ21]    derandomizing Razborov–Smolensky. In SODA 2016, pages 1246–1255. Journal version:
[DGH+02]   ACM Transactions on Algorithms 17(1), Article 2, 2020. doi:10.1145/3402926.
           R. Curticapean, M. Xia. Parameterizing the permanent: genus, apices, minors, evaluation
[DGJ09]    mod 2k. In FOCS 2015. arXiv:1511.02321.
[DHMTW14]  H. Chu, M. Xiao, Z. Zhang. An improved upper bound for SAT. In AAAI 2021, pages
           3707–3714. doi:10.1609/aaai.v35i5.16487.
[DJW05]    E. Dantsin, A. Goerdt, E. A. Hirsch, R. Kannan, J. Kleinberg, C. Papadimitriou, P. Raghavan,
[FG04]     U. Schöning. A deterministic (2 − 2/(k + 1))n algorithm for k-SAT based on local search.
[Fre02]    Theoretical Computer Science 289(1):69–83, 2002.
[GL99]     M. Dyer, L. A. Goldberg, M. Jerrum. The complexity of weighted Boolean #CSP. SIAM
[Her14]    Journal on Computing 38(5):1970–1986, 2009. doi:10.1137/070690201. arXiv:0704.3683.
           H. Dell, T. Husfeldt, D. Marx, N. Taslaman, M. Wahlén. Exponential time complexity of
[Hir00]    the permanent and the Tutte polynomial. ACM Transactions on Algorithms 10(4), Article
[HKZZ19]   21, 2014. doi:10.1145/2635812. arXiv:1206.1775.
[Hoe63]    V. Dahllöf, P. Jonsson, M. Wahlström. Counting models for 2SAT and 3SAT formulae.
[HR18]     Theoretical Computer Science 332(1–3):265–291, 2005. doi:10.1016/j.tcs.2004.10.037.
[Hru24]    J. Flum, M. Grohe. Parameterized complexity and subexponential time. Bulletin of the
           EATCS 84:71–100, 2004.
[Hru24b]   E. Frenkel. Vertex algebras and algebraic curves. Séminaire Bourbaki 1999/2000, exposé 875.
[Hur98]    Astérisque 276:299–339, 2002. arXiv:math/0007054 (numbering cited from this version).
           A. Galluccio, M. Loebl. On the theory of Pfaffian orientations. I. Perfect matchings and
[HWY11]    permanents. Electronic Journal of Combinatorics 6, #R6, 1999.
           T. Hertli. 3-SAT faster and simpler—Unique-SAT bounds for PPSZ hold in general.
[IMP12]    SIAM Journal on Computing 43(2):718–729, 2014. Conference version: FOCS 2011.
[IP01]     arXiv:1103.2165.
[IPZ01]    E. A. Hirsch. New worst-case upper bounds for SAT. Journal of Automated Reasoning
[JMV15]    24(4):397–420, 2000. doi:10.1023/A:1006340920104.
           T. D. Hansen, H. Kaplan, O. Zamir, U. Zwick. Faster k-SAT algorithms using biased-PPSZ.
           In STOC 2019, pages 578–589. doi:10.1145/3313276.3316359.
           W. Hoeffding. Probability inequalities for sums of bounded random variables. Journal of the
           American Statistical Association 58(301):13–30, 1963.
           G. H. Hardy, S. Ramanujan. Asymptotic formulae in combinatory analysis. Proceedings of
           the London Mathematical Society (2) 17:75–115, 1918.
           P. Hrubeš. A subquadratic upper bound on sum-of-squares composition formulas. In
           CCC 2024, LIPIcs 300, pages 12:1–12:11. doi:10.4230/LIPIcs.CCC.2024.12. ECCC TR24-026,
           revision 1 (numbering cited from this version).
           P. Hrubeš. A subquadratic upper bound on Hurwitz’s problem and related non-commutative
           polynomials. ECCC TR24-099, 2024.
           A. Hurwitz. Über die Composition der quadratischen Formen von beliebig vielen Vari-
           abeln. Nachrichten von der Königlichen Gesellschaft der Wissenschaften zu Göttingen,
           Mathematisch-Physikalische Klasse, pages 309–316, 1898.
           P. Hrubeš, A. Wigderson, A. Yehudayoff. Non-commutative circuits and the sum-of-
           squares problem. Journal of the American Mathematical Society 24(3):871–898, 2011.
           doi:10.1090/S0894-0347-2011-00694-2. Conference version: STOC 2010, pages 667–676.
           ECCC TR10-021 (numbering cited from this version).
           R. Impagliazzo, W. Matthews, R. Paturi. A satisfiability algorithm for AC0. In SODA 2012,
           pages 961–972. arXiv:1107.3127.
           R. Impagliazzo, R. Paturi. On the complexity of k-SAT. Journal of Computer and System
           Sciences 62(2):367–375, 2001. doi:10.1006/jcss.2000.1727.
           R. Impagliazzo, R. Paturi, F. Zane. Which problems have strongly exponential complexity?
           Journal of Computer and System Sciences 63(4):512–530, 2001. doi:10.1006/jcss.2001.1774.
           H. Jahanjou, E. Miles, E. Viola. Local reductions. In ICALP 2015, pages 749–760.
           arXiv:1311.3171 (numbering cited from this version).
          A 2o(n) TIME ALGORITHM FOR 3-SAT  25

[Kar72]   R. M. Karp. Reducibility among combinatorial problems. In R. E. Miller, J. W. Thatcher
          (eds.), Complexity of Computer Computations, pages 85–103. Plenum Press, 1972.
[Koi06]   doi:10.1007/978-1-4684-2001-2_9.
[Kul99]   M. Koivisto. Optimal 2-constraint satisfaction via sum-product algorithms. Information
[Kut07]   Processing Letters 98(1):24–28, 2006. doi:10.1016/j.ipl.2005.11.013.
[Lev73]   O. Kullmann. New methods for 3-SAT decision and worst-case analysis. Theoretical Computer
[Li24]    Science 223(1–2):1–72, 1999.
[Liu18]   K. Kutzkov. New upper bound for the #3-SAT problem. Information Processing Letters
          105(1):1–5, 2007. doi:10.1016/j.ipl.2007.06.017.
[LMS11]   L. A. Levin. Universal sequential search problems. Problemy Peredachi Informatsii 9(3):115–
[LMS18a]  116, 1973 (in Russian).
          Z. Li. Symmetric exponential time requires near-maximum circuit size: simplified, truly
[LMS18b]  uniform. In STOC 2024, pages 2000–2007. doi:10.1145/3618260.3649615. arXiv:2310.17762.
          S. Liu. Chain, generalization of covering code, and deterministic algorithm for k-
[LY22]    SAT. In ICALP 2018, LIPIcs 107, pages 88:1–88:13. doi:10.4230/LIPIcs.ICALP.2018.88.
[Mar10]   arXiv:1804.07901.
[Mat20]   D. Lokshtanov, D. Marx, S. Saurabh. Lower bounds based on the Exponential Time
[MN99]    Hypothesis. Bulletin of the EATCS 105:41–71, 2011.
          D. Lokshtanov, D. Marx, S. Saurabh. Known algorithms on graphs of bounded
[MS08]    treewidth are probably optimal. ACM Transactions on Algorithms 14(2), Article 13, 2018.
[MS11]    doi:10.1145/3170442. Conference version: SODA 2011. arXiv:1007.5450.
[MS85]    D. Lokshtanov, D. Marx, S. Saurabh. Slightly superexponential parameterized problems.
[MU21]    SIAM Journal on Computing 47(3):675–702, 2018. doi:10.1137/16M1104834. Conference
          version: SODA 2011. arXiv:1902.08723.
[MW20]    J. Li, T. Yang. 3.1n − o(n) circuit lower bounds for explicit functions. In STOC 2022, pages
          1180–1193. doi:10.1145/3519935.3519976.
[Nas20]   D. Marx. Can you beat treewidth? Theory of Computing 6(5):85–112, 2010.
[NN93]    The mathlib Community. The Lean mathematical library. In CPP 2020, pages 367–381.
[NP85]    doi:10.1145/3372885.3373824. arXiv:1910.09336.
[Ope26]   A. Matsuo, K. Nagatomo. Axioms for a Vertex Algebra and the Locality of Quantum Fields.
          MSJ Memoirs 4. Mathematical Society of Japan, 1999. arXiv:hep-th/9706118 (numbering
[Oru14]   cited from this version).
          I. L. Markov, Y. Shi. Simulating quantum computation by contracting tensor networks.
[PPSZ05]  SIAM Journal on Computing 38(3):963–981, 2008. arXiv:quant-ph/0511069.
          R. A. Moser, D. Scheder. A full derandomization of Schöning’s k-SAT algorithm. In STOC
          2011, pages 245–252. arXiv:1008.4067.
          B. Monien, E. Speckenmeyer. Solving satisfiability in less than 2n steps. Discrete Applied
          Mathematics 10(3):287–295, 1985. doi:10.1016/0166-218X(85)90050-2.
          L. de Moura, S. Ullrich. The Lean 4 theorem prover and programming language. In CADE
          28, Lecture Notes in Computer Science 12699, pages 625–635, 2021. doi:10.1007/978-3-030-
          79876-5_37.
          C. D. Murray, R. R. Williams. Circuit lower bounds for nondeterministic quasi-polytime from
          a new easy witness lemma. SIAM Journal on Computing 49(5):STOC18-300–STOC18-322,
          2020. doi:10.1137/18M1195887.
          E. Naslund. The partition rank of a tensor and k-right corners in Fqn. Journal of Combinatorial
          Theory, Series A 174:105190, 2020. arXiv:1701.04475 (numbering cited from v3).
          J. Naor, M. Naor. Small-bias probability spaces: efficient constructions and applications.
          SIAM Journal on Computing 22(4):838–856, 1993.
          J. Nešetřil, S. Poljak. On the complexity of the subgraph problem. Commentationes Mathe-
          maticae Universitatis Carolinae 26(2):415–419, 1985.
          OpenAI. The Exponential Time Hypothesis is false. Preprint, October 26, 2026.

          https://github.com/openai/math/blob/main/preprints/
          The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf.
          R. Orús. A practical introduction to tensor networks: matrix product states and projected
          entangled pair states. Annals of Physics 349:117–158, 2014. doi:10.1016/j.aop.2014.06.013.
          arXiv:1306.2164.
          R. Paturi, P. Pudlák, M. E. Saks, F. Zane. An improved exponential-time algorithm for
          k-SAT. Journal of the ACM 52(3):337–364, 2005. Conference version: FOCS 1998.
26        CLAUDE

[PPZ99]   R. Paturi, P. Pudlák, F. Zane. Satisfiability coding lemma. Chicago Journal of Theoretical
[Pra24]   Computer Science, Volume 1999, Article 11. Conference version: FOCS 1997, pages 566–574.
[PW10]    K. Pratt. A stronger connection between the asymptotic rank conjecture and the set cover
[PX23]    conjecture. In STOC 2024, pages 871–874. doi:10.1145/3618260.3649620. arXiv:2311.02774.
[RS19]    M. Pătraşcu, R. Williams. On the possibility of faster SAT algorithms. In SODA 2010, pages
[RZ25]    1065–1075. doi:10.1137/1.9781611973075.86.
[Sch21]   J. Peng, M. Xiao. Further improvements for SAT in terms of formula length. Information
[Sch99]   and Computation 294, Article 105085, 2023. doi:10.1016/j.ic.2023.105085. arXiv:2105.06131.
          E. Robeva, A. Seigal. Duality of graphical models and tensor networks. Information and
[SH90]    Inference 8(2):273–288, 2019. doi:10.1093/imaiai/iay009. arXiv:1710.01437.
[SS17]    B. Rossman, D. Zhu. Multiquadratic sum-of-squares lower bounds imply VNC1 ≠ VNP.
[Sta12]   arXiv:2512.01227, 2025.
[Vad12]   D. Scheder. PPSZ is better than you think. In FOCS 2021, pages 205–216. Journal version,
[Vas18]   without the case k = 3: TheoretiCS 3, Article 5, 2024. arXiv:2207.11071.
          U. Schöning. A probabilistic algorithm for k-SAT and constraint satisfaction prob-
[VW21]    lems. In FOCS 1999, pages 410–414. Journal version: Algorithmica 32(4):615–623, 2002.
[Wil05]   doi:10.1007/s00453-001-0094-7.
[Wil13]   R. E. Stearns, H. B. Hunt III. Power indices and easier hard problems. Mathematical Systems
          Theory 23(4):209–225, 1990. doi:10.1007/BF02090776.
[Wil14]   D. Scheder, J. P. Steinberger. PPSZ for general k-SAT—making Hertli’s analysis simpler
[Wil14b]  and 3-SAT faster. In CCC 2017, LIPIcs 79, pages 9:1–9:15. doi:10.4230/LIPIcs.CCC.2017.9.
[Wil16]   R. P. Stanley. Enumerative Combinatorics, Volume 1. Second edition. Cambridge University
          Press, 2012.
[Wil19]   S. P. Vadhan. Pseudorandomness. Foundations and Trends in Theoretical Computer Science
          7(1–3):1–336, 2012.
[WJ08]    V. Vassilevska Williams. On some fine-grained questions in algorithms and complexity. In
          Proceedings of the International Congress of Mathematicians (ICM 2018), pages 3447–3487.
[Yam05]   World Scientific, 2018. doi:10.1142/9789813272880_0188.
          N. Vyas, R. Williams. On Super Strong ETH. Journal of Artificial Intelligence Research
          70:473–495, 2021. doi:10.1613/jair.1.11859. Conference version: SAT 2019.
          R. Williams. A new algorithm for optimal 2-constraint satisfaction and its implications.
          Theoretical Computer Science 348(2–3):357–365, 2005. doi:10.1016/j.tcs.2005.09.023.
          R. Williams. Improving exhaustive search implies superpolynomial lower bounds. SIAM
          Journal on Computing 42(3):1218–1244, 2013. doi:10.1137/10080703X. Conference version:
          STOC 2010.
          R. Williams. Nonuniform ACC circuit lower bounds. Journal of the ACM 61(1), Article 2,
          2014. doi:10.1145/2559903. Conference version: CCC 2011.
          R. Williams. Algorithms for circuits and circuits for algorithms. In CCC 2014, pages 248–261.
          doi:10.1109/CCC.2014.33.
          R. R. Williams. Strong ETH breaks with Merlin and Arthur: short non-interactive proofs of
          batch evaluation. In CCC 2016, LIPIcs 50, pages 2:1–2:17. doi:10.4230/LIPIcs.CCC.2016.2.
          arXiv:1601.04743.
          R. R. Williams. Some estimated likelihoods for computational complexity. In Computing
          and Software Science: State of the Art and Perspectives, Lecture Notes in Computer Science
          10000, pages 9–26. Springer, 2019. doi:10.1007/978-3-319-91908-9_2.
          M. J. Wainwright, M. I. Jordan. Graphical models, exponential families, and vari-
          ational inference. Foundations and Trends in Machine Learning 1(1–2):1–305, 2008.
          doi:10.1561/2200000001.
          M. Yamamoto. An improved O(1.234m)-time deterministic algorithm for SAT. In ISAAC
          2005, Lecture Notes in Computer Science 3827, pages 644–653. Springer, 2005.

                  Appendix A. The running time as a function of m and n

   Here the number K of nodes grows with the input, so no factor may be hidden in a constant
that depends on K. Theorem A turns any decomposition of the crossing into pieces, with the
three properties that Proposition 3 uses, into a bound for cliques (part (b) of Theorem A).
From the proofs of Lemma 1 and Proposition 3 we take over constructions and identities only;
all costs are counted again, because poly(·) there hides constants that depend on K and e. In
                                    A 2o(n) TIME ALGORITHM FOR 3-SAT                                         27

this appendix ln is the natural logarithm, C1 is an absolute constant, and C0, C2, C3, C4, C5
depend only on the constant c of the following definition. The numbers Kℓ, gℓ, eℓ of (40) are
not those of (38), and ρ, which is 11/12 in the main text, is a parameter here.

Definition  7.  Let  1  ≤  ρ  <  1  be  real  and   c  ≥  1  an  integer.  Pieces  with  parameters  (ρ, c)  consist,
                     2
for every λ ≥ 1, of an integer d ≥ 1, a finite set I of integers and functions Ai : ({0, 1}λ)4 → Z,

i ∈ I, such that:

(a) i∈I Ai = d [x = v][y = u];
(b) Ai factors through cirow bits as a function of (x, y) and (u, v), and through cicol bits as a
function of (x, u) and (y, v), where criow + cicol ≤ 4ρλ + c log(2λ);
(c) |I| ≤ (2λ)c; the number d, the elements of I and all values of the Ai and of the functions
of these factorizations are below 2(2λ)c in absolute value; and one algorithm computes each of
them, and I, cirow, cciol, from λ, i and the arguments within 2cλ operations.

By Lemma 2, the functions A0, . . . , At of Definition 5 are pieces with parameters (11/12, c), with
I = {0, . . . , t}, d = 2t and the numbers cirow, cciol defined there, for which cirow + cicol ≤ 11λ/3 + 8.
This holds for every integer c ≥ 8 such that 2cλ exceeds the polynomial running times in

Lemma 2 for all λ ≥ 1. We may and do assume cirow, cicol ≤ 2λ: any F : {0, 1}2λ × X ′ → Z
factors through 2λ bits, as F (z, z′) = θ∈{0,1}2λ[z = θ] F (θ, z′), and a longer factorization is
replaced by this one (and c by c + 2, which pays for computing criow or cciol first).

Lemma 8. Let K, g ≥ 2 be integers and 0 < ζ ≤ 1. Take a network on [g] with parameters
P, B, τ and total U , and assume that (i) g = 3K8 and ζ = 1/(2K), or (ii) K divides g, ca,b ≤
P/g for all a ≠ b, and 2ζ2g ≥ K ln(2gK). Put L = ⌈(U +2ζgP )/K2⌉ and B′ = ⌈2gP/K⌉+g2B.
If an algorithm outputs the value of every (K, L)-clique with |Ww| < 2B′ within T operations,
then the value of the network is computed within Kg + T · 22gP/K τ g(P + B) C1 operations,

by one procedure, the same for all K, g, ζ and all networks, which calls that algorithm.

Proof. Groupings χ, their groups Gγ and the numbers Yγ,γ′ are as in the proof of Lemma 1.
Some grouping has at most 2g/K nodes in every group and Yγ,γ′ ≤ L for all γ ̸= γ′. In case (i)

this is shown in that proof, which uses nothing about cliques at this point. In case (ii), let χ be

uniformly random among the groupings in which every group has exactly g/K nodes; then each

Gγ is a uniformly random set of g/K nodes. By Hoeffding’s inequality for sampling without
replacement [Hoe63, Theorem 2 and Section 6], the sum S of a uniformly random set of j entries
of a list of numbers in [0, R] satisfies Pr(S ≥ ES + ζjR) ≤ exp(−2jζ2), which for j = g/K is

at most 1/(2gK). Let ca,a = 0 and ca = b∈[g] ca,b ≤ P , so that U = a∈[g] ca. Apply the
inequality, for each γ, to a∈Gγ ca, with R = P and expectation U/K; and, for each node a
and each γ′, to b∈Gγ′ ca,b, with R = P/g and expectation ca/K. These are (g + 1)K < 2gK
events, so for some χ none of them occurs. For this χ we have a∈Gγ ca < (U + ζgP )/K and

  b∈Gγ′ ca,b < (ca + ζP )/K for all γ, γ′ and a. Summing the second bound over the g/K nodes
a ∈ Gγ, where γ ≠ γ′, and inserting the first gives

(39)                                    1                    g ζP U + 2ζgP
                              Yγ,γ′ < K             ca + K · K < K2 .
                                              a∈Gγ

The algorithm is that of Lemma 1: find the first such grouping among all Kg, define the

(K, L)-clique with the tables Wγ, whose value is that of the network, run the given algorithm

on it, and answer each query by computing the entry. That construction works for all g and K,
and uses only these two properties of the grouping. As shown there, |Wγ| < 2B′, and an entry
is a sum of at most 22gP/K terms, each a product of at most g2 values. Testing a grouping,

finding the blocks in an argument Θ, which has fewer than KL bits, and the arithmetic for one
28                                                         CLAUDE

term, on integers of at most B′ bits, take time polynomial in g(P + B), because K ≤ g in both

cases and L ≤ gP + 1.                                                                                                         ■

Theorem A. Suppose that there are pieces with parameters (ρ, c), and let α′ = log(1/ρ). Let

x0 ≥ 18 be an integer with 2x0 ≥ c + 5, and for ℓ ≥ 0 let

(40)                K0 = 2x0 ,           ζℓ = 2−ℓ−5,             gℓ = 23ℓ+x0 Kℓ,           Kℓ+1 = gℓ2,

                                     e0  =  1  ,     eℓ+1 = (ρ + 3ζℓ) eℓ + 3/Kℓ.
                                            2

(a)  log Kℓ      =  (3x0  + 6)2ℓ  − 6ℓ − 2x0 − 6,        so  Kℓ  <  Kℓ+1   ≤  Kℓ10;  and      1  ρℓ  ≤  eℓ  ≤   0.85 ρℓ,  where
                                                                                              2
ρℓ ≤ (3x0 + 6)/ log Kℓ α′.

(b) One deterministic algorithm, given ℓ ≥ 0, λ, B ≥ 1 and query access to tables with |Ww| < 2B,

outputs the value of the (Kℓ, λ)-clique within 2eℓKℓ2λ Kℓ(λ + B) C0Kℓ2 operations.

(c) One deterministic algorithm counts the satisfying assignments of a k-CNF with m ≥ 2

clauses in which n variables occur, as assignments of these n variables, in time 2O(km/(log m)α′),

where the O depends on ρ and c but not on k. For fixed k and n ≥ 4 variables the time is
2O(n log log n/(log n)α′), provided that a number between 0.85 ρℓ and ρℓ √can be computed from ℓ in
time polynomial in Kℓ, as is the case for ρ = 11/12 and for ρ = 1/ 2.
(d) One deterministic algorithm decides 3-SAT on n ≥ 2 variables in time 2O(n/(log n)α′/10).

Proof. (a) The numbers xℓ = log Kℓ satisfy xℓ+1 = 2xℓ + 6ℓ + 2x0, which gives the formula
                                                                                                                      1
by induction.       Since xℓ ≥ 2ℓx0 ≥ max{ℓ, x0}, we get xℓ+1 ≤ 10xℓ.                            Clearly eℓ ≥         2  ρℓ.  By

ρ≥    1  ,  the  numbers  yℓ  = eℓρ−ℓ    satisfy     yℓ+1    ≤ (1 + 2−ℓ−2)yℓ + 6 · 2ℓ/Kℓ,            and    Kℓ  ≥ 218(ℓ+1).   So
      2
                 j≥0 2−j−2     1         j≥0 6 · 2j−18(j+1) ≤ e1/2 · 0.51 < 0.85. Finally ρℓ = (2ℓ)−α′ and
yℓ ≤ exp                       2  +

2ℓ ≥ xℓ/(3x0 + 6).

   (b) By induction on ℓ, with C0 = 2(c + C4 + 1) + C5 for the constants C4, C5 that occur
below; they depend only on c. For ℓ = 0, brute force sums 2λK0(K0−1)/2 ≤ 2e0K02λ terms, each

at a cost of at most (K0(λ + B))C5. For the step from ℓ to ℓ + 1 write K, e, g, ζ for Kℓ, eℓ, gℓ, ζℓ.
Take a (g2, λ)-clique with |Ww| < 2B, and put N = g4λ and Ξ = g2(λ + B). Follow the proof

of Proposition 3, with this g, with the Ai, i ∈ I, in place of A0, . . . , At and with d in place
of 2t, up to (36); this part of that proof works for every g ≥ 2. Thus d|R|Z = ι Zι over the
|I||R| ≤ Ξcg4/4 functions ι : R → I, and each Zι is the value of the row network and of the
column network. In (35) we have cιr(oqw) ≤ 2λ as before, so again P = g3λ, gP = N , and moreover

ca,a′ ≤ g2λ = P/g. By Definition 7(c), Definition 2 holds with B1 = gB + g2(2λ)c in the role of

B and with τ = 2cλΞC2. By Definition 7(b), (36) becomes

(41)        U    =  min(Urow, Ucol)      ≤  N     + |R|  4ρλ + c log(2λ)      ≤N     ρ  +  1     +   c  g4  log(2λ).
                                            g                                              g         4

Case (ii) of Lemma 8 applies to the network with the smaller total (with B1 in the role of B):
K divides g and 2ζ2g = 2ℓ+x0−9K, while 2gK ≤ g2 = Kℓ+1 gives ln(2gK) ≤ 0.7 log Kℓ+1 ≤
1.4 (3x0 + 6) 2ℓ, and 1.4 (3x0 + 6) ≤ 2x0−9 for x0 ≥ 18. Also 1/g ≤ ζ, since ζg = 22ℓ+x0−5K. So
the lemma’s L satisfies

(42)                      K2L  ≤  U  +   2ζ N     +  K2  ≤   (ρ  +  3ζ )N  +  c  g4  log(2λ)  +  K2.
                                                                              4

Crude bounds give L ≤ N + 1, B′ ≤ N + g2B1, g(P + B1) ≤ Ξc+4 and K(L + B′) ≤ Ξc+5. By

the induction hypothesis and e ≤ 1, the lemma’s T may be taken as

(43)                T = 2eK2L K(L + B′) C0K2 ≤ 2e(ρ+3ζ)N Ξcg4/4+K2+(c+5)C0K2 .

(The number L depends on ι; the bound holds for every ι.) The set I and the numbers
d, cirow, cciol are computed once. All integers that occur have a number of bits polynomial in
                                         A 2o(n) TIME ALGORITHM FOR 3-SAT                                                           29

Ξ, so each of the following takes at most ΞC3 operations: finding the numbers ca,a′ and the
totals of both networks for one ι; adding one Zι; computing d|R| and dividing by it. A sum
of numbers that are at least 2 is at most their product, Kg ≤ Ξg, (2|I| + 2) 2cλ ≤ Ξc+1τ , and

cλ ≤ N/K. So the total number of operations is at most

(44) |I||R| Kg + T 22N/K τ Ξ(c+4)C1 + 2 ΞC3 + (2|I| + 2) 2cλ + ΞC3

                                    ≤ Ξcg4/4+g+C4 T 22N/K+cλ ≤ 2eℓ+1N Ξcg4/2+g+K2+C4+(c+5)C0K2 .

Since  (c  + 5)K2      ≤   2x0 K2  ≤  g4/2,  the  exponent    of   Ξ  is   at  most     (c + C4  + 1)g4    +  1  C0g4  ≤   C0g4     =
                                                                                                              2
C0Kℓ2+1 by the choice of C0. The algorithm uses ℓ, the pieces, the totals Urow, Ucol and the

constant c (through x0 and B1), but neither ρ nor eℓ.

    (c) Define the network of a k-CNF as in §6. A cluster now has at most k⌈m/g⌉ occurrences,

each in at most two tests, and there are at most km−1 tests. So P = 2k⌈m/g⌉, B = 1, U < 2km,

gP ≤ 2k(m + g), and τ is polynomial in km after a preparation that lists the occurrences and

the tests. The preparation takes time polynomial in km, because the variables are named

x1, . . . , xn (§2), so that the formula has length O(km log n), and n ≤ km; the term O(log(km))
below covers it. Let m ≥ K09 (for smaller m, try all assignments), let K = Kℓ, e = eℓ for the
largest ℓ with Kℓ ≤ m1/9, and g = 3K8 ≤ m. By (a), K ≥ m1/90 and e = O((log m)−α′). By
case (i) of Lemma 8, with T from (b), the logarithm of the number of operations is at most

(45) eK2L + C0K2 log K(L + B′) + g log K + 2gP/K + O(log(km))
                                                          ≤ 2ekm + O km/K + K8 log K + K2 log(km) ,

and every term after 2ekm is O(km1−1/90). The second statement follows from Theorem D(a),

whose conditions n ≥ K017 and k ≤ (log n)1/4 hold for all but finitely many n when k is
fixed; for the finitely many other n the algorithm tries all assignments, and a formula with

k ≤ 2 is read as a 3-CNF. Its hypothesis holds by (a) and (b), with the larger of C0 and 10:
       1         2−ℓ−1
eℓ  ≥  2  ρℓ  ≥           ≥  1/ log Kℓ,  and   a  number      between      0.85 ρℓ      and  ρℓ  lies  in  [eℓ, 2eℓ].

    (d) We use a form of Lemma 4 in which the formulas may share satisfying assignments, but

which is otherwise stronger [Cal09, Theorem 5.15; outlined in CIP06, §6]: one deterministic

algorithm takes ε ∈ (0, 1] as an input, runs in time 2εn times a polynomial in n that does
not depend on ε, and achieves M (ε) = O(ε−9). Each formula that it produces has m ≤
M (ε) n clauses. The function m/(log m)α′ increases with m ≥ 3, because ln 3 > 1 ≥ α′, and

log(M (ε)n) ≥ log n because M (ε) ≥ 1. So by (c) each formula (one with fewer than 3 clauses is

decided at once; in the others the variables that occur are first renamed to fit the convention of

§2, in time polynomial in m log n) takes time 2O(M(ε)n/(log n)α′), and the total time is 2εn times

a polynomial in n times 2O(M(ε)n/(log n)α′ ). With M (ε) = O(ε−9), the choice ε = (log n)−α′/10

makes both exponents O(n/(log n)α′/10). This gives (d).                                                                             ■

With   the     pieces  of  Lemma    2,  α′  =  log(12/11)     =    0.125 . . .;  with   those    of  Appendix    B,    α′  =  1  .  In
                                                                                                                              2
                                                    1
Appendix       C,  α   denotes  this  last  value,  2  .  If  the  constant      c  of  the  pieces  is  not  known    explicitly,

the theorem only says that such algorithms exist.

    The bound is purely asymptotic. For a k-CNF with m = rn clauses the main term 2eℓkm of

the exponent is below n, the exponent of trying                       all  as√signments,     only      if eℓ <   1/(2kr). Since
                                                                      =    1/ 2 means        2ℓ >      (kr)2.    The algorithm
eℓ  ≥  1  ρℓ,  this   requires  ρℓ  <   1/(kr),   which       for  ρ
       2
uses the largest ℓ with Kℓ ≤ m1/9, so log m ≥ 9 log Kℓ, and log Kℓ ≥ 60 · 2ℓ − 6ℓ − 42 by

Theorem A(a), because x0 ≥ 18. For k = 3 and r = 1 this gives ℓ ≥ 4 and log m > 8000; for
r = 5 it gives ℓ ≥ 8 and log m > 1.3 · 105. For smaller m the bound proved here is no better

than that of trying all assignments, so it says nothing about inputs of any realistic size.
30                                                 CLAUDE

                                                                                   √
                                    Appendix B. Pieces with ρ = 1/ 2

                                                                    √
Theorem B. There are pieces with parameters (1/ 2, c), for an absolute constant c.

With    Theorem  A   this  gives    the  exponent  log(1/ρ)  =   1  of     log m,  that   is,  the  bound  in  m  of
                                                                 2
the Main Theorem. The pieces are matrix entries of operators on a polynomial ring, and the

number of shared bits of a piece is the logarithm of a number of partitions.

The ring and its operators. For integers k and j ≥ 0 let                   k     = k(k − 1) · · · (k − j + 1)/j!,
                                                                           j

and   k  = 0 for j < 0; Pascal’s rule and Vandermonde’s identity                            k  k′   =  k+k′    hold
      j                                                                                j i−j   j         i
for all integers k, k′. A partition µ of E is a multiset of positive integers, its parts, with sum

|µ| = E. We list the parts as µ1, µ2, . . . in some order; sums and products over i run over this

list, so equal parts are distinguished. Let multk(µ) be the number of parts equal to k, and
zµ = k kmultk(µ) multk(µ)!. Let p(E) be the number of partitions of E, with p(0) = 1 and
p(E) = 0 for E < 0. Adding√a part 1 shows p(E) ≤ p(E + 1), and by the asymptotic formula
p(E) ∼ exp(π 2E/3)/(4E 3) of Hardy and Ramanujan [HR18, (1.41)] there is a constant

CHR such that, with cHR = π 2/3/ ln 2,                                              √
            √                                                    log p(E) ≤ cHR E + CHR (E ≥ 0).

(46) cHR E − log E − CHR ≤ log p(E) (E ≥ 1),

Let V = Q[t1, t2, . . . ], with the basis of monomials tµ = i tµi; [tµ]f is the coefficient of tµ in f .
Let VE be the span of the tµ with |µ| = E, the polynomials of weight E; so dim VE = p(E),
V0 = Q, and VE = 0 for E < 0. For k ≥ 1 let ∇−kf = tkf and ∇kf = k ∂f /∂tk; so ∇k maps
VE to VE−k for every k ̸= 0. For a monomial a = tµ and r ∈ Z define the linear map

(47)           a[r] =                    −ki − 1     ·           ∇ki ·           ∇ki : V → V,
                                          µi − 1
                           i ki=−r i                    i: ki<0         i: ki>0

summed over all choices of one nonzero integer ki for each part µi with the given sum, and
extend it linearly to all a ∈ V . In each term the differentiations are applied first. On f ∈ VE a
term vanishes if its positive ki add up to more than E, so only finitely many terms are nonzero.
Clearly:

(O1) a[r] maps VE to VE+r, so a[r]f = 0 if f ∈ VE and E + r < 0; it maps integer polynomials

to integer polynomials if a is one; and 1[r] = [r = 0] Id.

(O2) Sorting the terms by the integer chosen for one part n: if a = tna′ with a monomial a′,

then a[r] =    l≥n   l−1   ∇−l a′[r − l] +    k≥1    −k−1  a′[r + k] ∇k.
                     n−1                              n−1

(O3) If b ∈ Vh, then a[−h] b ∈ V0 is a number, and only terms with all ki positive contribute to

it: if some ki is negative, the positive ones add up to more than h.                           h′+h
                                                                                                  i
    Now let h ≥ 1, b ∈ Vh, and a =       h     a¯h′  with  a¯h′  ∈  Vh′ .  Put   a⟨i⟩  =  h′           a¯h′ and, for
                                         h′=0

s ∈ Z,

                                         2h

(48)                       Qs(a, b) = (−1)i a⟨i⟩[s − h + i] b[h − s − i].

                                         i=0

Lemma 9. On VE, for every E ≥ 0: (a) Qs(a, b) does not change if the two factors are exchanged
in all products of (48) at once; (b) Qs(a, b) = 0 for |s| > E + h; (c) |s|≤E+h Qs(a, b) =
(a[−h] b) · Id.

Proof. All three claims are linear in a and b, so let a = tµ with |µ| = h′ ≤ h and b = tν; then

a⟨i⟩ =   H  a  with  H  =  h′ + h.
         i
    Series. Let L = Q[ω1, ω1−1, ω2, ω2−1], let L+ be the ring of formal series j≥j0 qj(ω1) ω2j with
qj ∈ Q[ω1, ω1−1], and L− the same with ω1 and ω2 exchanged. Both contain L and are closed
                                 A 2o(n) TIME ALGORITHM FOR 3-SAT                                                      31

under termwise differentiation, which satisfies the product rule, and ω1 − ω2 has the inverse
ε+ = j≥0 ω1−j−1ω2j in L+ and ε− = − j≥0 ω2−j−1ω1j in L−. Differentiating (ω1 − ω2) ε± = 1
gives ∂ω1ε± = −ε2± and ∂ω2ε± = ε±2 . So for j, n ≥ 1 there is a number Γj,n, the same for both
signs, with

(49)                                     1      ∂ωj1−1∂ωn2−1  ε2±  =  Γj,n  ε±j+n.
                                 (j−1)! (n−1)!

Generating functions. For n ≥ 1 put Jn+(ω1) =                               l≥1  l−1   ∇−l ω1l−n   and        Jn−(ω1)  =
                                                                                 n−1
      −k−1                                               r a[r] ω1r−h′ =
k≥1    n−1  ∇k    ω1−k−n.   By (47), Y (a, ω1) :=                                   S i∈S Jµ+i (ω1) i∈/S Jµ−i (ω1),

summed over all sets S of parts of µ. Take further variables xn, x′n (n ≥ 1), write xµ = i xµi
and µ! = k multk(µ)!, and put A± = n xnJn±(ω1), B± = n x′nJn±(ω2). Exponentials of
these are formal power series in the xn, x′n, and an equation between products of them means:

apply both sides to a polynomial, and take the coefficient of a monomial in the tk and of
a monomial in the xn, xn′ . In all products below, eA+ stands to the left of eA−, and eB+ to
the left of eB−. If moreover eB− does not stand to the left of eA+, the result lies in L+: the
differentiations from B− are then applied before all multiplications, so their indices add up to

at most the weight of the polynomial; a power of ω2 then leaves finitely many choices for the
multiplications from B+; and the weights bound the rest. Likewise it lies in L− if eA− does

not stand to the left of eB+. Expanding the exponentials gives eA+eA− = µ xµ Y (tµ, ω1)/µ!,

and likewise eB+eB− = ν x′ν Y (tν, ω2)/ν!. Now B+ is multiplication by k Bktk with
               k−1                                                                     −k−1    ω1−k−j .
Bk =    n xn′  n−1  ω2k−n,  and  A−   =         k Ak∇k with Ak =                 j xj   j−1              By Taylor’s

formula eA− is the ring homomorphism that maps every tk to tk + kAk, applied to the coefficient
of each power of ω2. It maps k Bktk to k Bktk + κ, so eA−eB+ = eκ eB+eA− in L+, with

(50)    κ=        k AkBk =       xj xn′       k    −k−1  k−1  ω1−k−j ω2k−n       =          xj x′n Γj,n ε+j+n,
                                                    j−1  n−1

               k            j,n          k≥1                                           j,n

because the sum over k is the left side of (49) for ε2+ = ∂ω2ε+ = k k ω1−k−1ω2k−1. In the
same way eB− eA+ = eκ′ eA+ eB− in L−, with κ′ = j,n xj x′nΓj,nε−j+n, because ε−2 = −∂ω1 ε− =

  k k ω2−k−1ω1k−1. Multiplications commute with each other, and so do differentiations; and
these identities may be used inside a product of four factors, because the sums over the

monomials in between are finite. So, with N = eA+eB+eA−eB−,

(51)        eA+ eA− eB+ eB− = eκ N in L+,                eB+ eB− eA+ eA− = eκ′ N in L−.

One Laurent polynomial. Fix partitions σ, σ′ of E and write ⟨X⟩ = [tσ]X tσ′. Only the

∇k with |k| ≤ E contribute to ⟨N ⟩, so the coefficient nµ′′,ν′′ of xµ′′x′ν′′ in ⟨N ⟩ lies in L; and

n∅,∅ = [σ = σ′]. The coefficient of xµ′ x′ν′ in eκ is Γµ′,ν′ ε+|µ′|+|ν′| for a number Γµ′,ν′ , and in
eκ′ it is Γµ′,ν′ ε−|µ′|+|ν′|. Let f+ = ⟨Y (a, ω1)Y (b, ω2)⟩ ∈ L+ and f− = ⟨Y (b, ω2)Y (a, ω1)⟩ ∈ L−.
Comparing the coefficients of xµx′ν in (51) gives f± = µ! ν! Γµ′,ν′ ε|±µ′|+|ν′| nµ′′,ν′′ , summed

over all pairs of partitions µ′, µ′′ with union µ and ν′, ν′′ with union ν. Therefore (ω1 − ω2)H f+
and (ω1 − ω2)H f− are the same element F = µ! ν! Γµ′,ν′ (ω1 − ω2)H−|µ′|−|ν′|nµ′′,ν′′ of L, and
F (1, 1) = µ! ν! Γµ,ν [σ = σ′].

Reading off. By (O1), f+ = r⟨a[r] b[−r]⟩ ω1r−h′ω2−r−h, with no terms for r > E, and
f− = r⟨b[−r] a[r]⟩ ω1r−h′ω2−r−h, with no terms for r < −E. Multiplying by (ω1 − ω2)H =
i(−1)i  H   ω1H −i ω2i                   s Fs ω1sω2−s, where Fs =                i(−1)i     H
        i               shows that F  =                                                     i  ⟨a[s − h + i] b[h − s −

i]⟩ = ⟨Qs(a, b)⟩, and also Fs =  i(−1)i         H  ⟨b[h − s − i] a[s − h + i]⟩.        This    is  (a).  For  s  >  E+h
                                                i

all terms of the first sum vanish, and for s < −E − h all terms of the second; this is (b). And

s⟨Qs(a, b)⟩ = F (1, 1) = µ! ν! Γµ,ν[σ = σ′].
32                                                        CLAUDE

    The constant. The number Γµ,ν does not depend on E. For E = 0 we have ⟨N ⟩ = 1, so f+ =
µ! ν! Γµ,ν ε+H , in which ω20 has the coefficient µ! ν! Γµ,ν ω1−H . In f+ = r⟨a[r] b[−r]⟩ω1r−h′ω2−r−h it
has the coefficient a[−h] (b[h] 1) ω1−H , and b[h] 1 = b: in (47) only terms with all ki = −li negative
               li−1
act on 1, and  νi−1    = 0 for li < νi, so            i li = h forces li = νi. Hence µ! ν! Γµ,ν = a[−h] b, which

proves (c).                                                                                                                     ■

Lemma 10. Let yn =                   n    n  tj ,  and  for     a  partition  µ    of  h  let   aµ  =    i(−1)µi−1yµi and
                                     j=1  j

bµ = (h!/zµ) tµ. Then aµ[−h] bν = h! [µ = ν] for all partitions µ, ν of h.

Here h!/zµ is an integer, the number of permutations of [h] whose cycle lengths are the parts of
µ [Sta12, Proposition 1.3.2].

Proof. Let ϑn(k) =           n       n     −k−1    .  Multiplying  out        i yµi and using (47) and (O3) for each
                                            j−1
                             j=1 n−j

monomial gives, for b ∈ Vh,

(52)                            i yµi [−h] b =                             ϑµi (ki) · ∇ki b.

                                                        i ki=h, ki≥1 i                    i

By Vandermonde’s identity ϑn(k) =                     n−k−1  ,  which  is  0  for  1   ≤  k  <  n   and  (−1)n−1    for  k   =  n.
                                                        n−1
So a nonzero term has ki ≥ µi for all i, hence ki = µi, because both add up to h. Therefore

aµ[−h] b = i ∇µib. For b = tν this is 0 if multk(µ) > multk(ν) for some k; otherwise µ = ν,

because |µ| = |ν|, and it is zµ.                                                                                                ■

Proof of Theorem B. Given λ ≥ 1, let h ≥ 2 be the least integer with p(h) ≥ 2λ, and let
µ(x) be the partition of h with number x ∈ {0, 1}λ (read as an integer, counting from 0) in the
lexicographic list of the partitions of h, written as nonincreasing sequences. Let d = h! and
I = {−2h, . . . , 2h}. The pieces are

(53)                   As(x, y, u, v) = [tµ(u)] Qs aµ(x), bµ(v) tµ(y) (s ∈ I).

Here aµ(x) is a combination of monomials of weight at most h, as (48) requires. By Lemma 9(b),
(c) with E = h and Lemma 10, s As = h! [x = v] · [tµ(u)]tµ(y) = h! [x = v][y = u].

   Factorizations. Write a = aµ(x), b = bµ(v). In (48), b[h − s − i] tµ(y) lies in V2h−s−i; with the
factors exchanged, a⟨i⟩[s − h + i] tµ(y) lies in Vs+i. Expanding these polynomials in monomials
tσ gives

(54)                     2h             (−1)i [tσ]a⟨i⟩[s − h + i] tµ(y) · [tµ(u)]b[h − s − i] tσ
(55)
              As =

                     i=0 |σ|=s+i

                    2h                     (−1)i [tµ(u)]a⟨i⟩[s − h + i] tσ · [tσ]b[h − s − i] tµ(y).

               =

                     i=0 |σ|=2h−s−i

All factors are integers by (O1). In (54) the first factor depends on (x, y) and the second on

(u, v); in (55), on (x, u) and on (y, v). The numbers of terms are Rsrow =                               2h   p(s   +    i)  and
                                                                                                         i=0
Rscol =  2h
         i=0  p(2h  −  s     −  i),  both  at  least  1.  Number       the  pairs  (i, σ)    of  each    sum  from  0,   read   θ

as an integer, put the sign (−1)i into the first function, and let both functions be 0 if θ is not

the number of a pair. This gives factorizations (Definition 1) through csrow = ⌈log Rsrow⌉ and
cscol = ⌈log Rscol⌉ bits.
                                                                              √
(Rh5sr6=oN)wuO≤m(bλ(e22rhc)srs,+owoa1fn+)dbpic(ttsc2shoh.le+≤nSsic2n)H√caRen2√dpcH(hRhRsc≤√−ol hc≤1H)+R(<22√hlho2+gλ−1(, 2)1(hp4(+6+2)hc1gH−)iRv+se)≤.s2CBcλHHyRR+(4+O6h)2(−lao≤ng1d22<√√λ)22.λhλ+A++slsoOp+g(hi√lsog+2nh2oCλ−n)Hd.sRec.≤reH2a√esinn2chge,,
A 2o(n) TIME ALGORITHM FOR 3-SAT                         33

   Sizes and operations. List the partitions of 0, 1, 2, . . . u√ntil h is found, and then up to 4h.
Their number ∆ is at most (4h + 1) p(4h), so log ∆ ≤ 2cHR h + O(log 2λ) = O(λ) by (46), and
all partitions in (54) and (55) are among them. The list gives I, d, the numbers csrow, cscol, the

partition µ(x), and the pair (i, σ) with a given number θ. For a monomial a of weight at most
h, its table consists of the integers [tσ′]a[|σ′| − |σ|] tσ for all listed σ′, σ; the table of 1 is [σ′ = σ].
Since ∇ktσ = k multk(σ) tσ/tk, and the coefficient of tσ′ in tlf is that of tσ′/tl in f , by (O2)
each entry of the table of tna′ is a sum of at most 8h entries of the table of a′, multiplied by
integers of absolute value at most 4h · 25h. A monomial of weight at most h has at most h
factors. So all entries of all tables are at most (32h2 25h)h ≤ 212h2 in absolute value, and the

tables, of which there are at most ∆, are computed with ∆O(1) operations. Each factor in (54)

and (55) is a combination of entries with the coefficients of a⟨i⟩ or b. The coefficients of aµ are

found by multiplying in one yµi at a time and collecting equal monomials after each step, of

which there are never more than ∆. The absolute values of the coefficients add up to at most

22h i 2µi = 23h for a⟨i⟩, and to at most h! for b. And As is a sum of at most ∆ products of two
factors. Hence all these numbers are 2O(h2) = 2O(λ4)
with ∆O(1) = 2O(λ) operations. So Definition 7 holds  in absolute v√alue, and each is computed
                                                      with ρ = 1/ 2 if c is large enough. ■

Appendix C. Counting satisfying assignments as a function of n (proof sketch)

   Theorem A(d) only decides, because the formulas produced by the sparsification in its
proof may share satisfying assignments. Dell et al. [DHMTW14, Appendix A] change the
sparsification algorithm so that they share none (Lemma 4). Their Lemma A.1 gives no explicit
bound on the number of clauses, so we make the analogous change in the algorithm of Calabro
[Cal09, Figure 5.1 and Theorem 5.15], which the proof of Theorem A(d) uses.

Theorem C. One deterministic algorithm computes the number of satisfying assignments of a
3-CNF on n ≥ 2 variables in time 2O(n/(log n)α/10).

Proof sketch. First delete every clause that contains a variable together with its negation; this

does not change the satisfying assignments. Given a 3-CNF ψ and ε ∈ (0, 1], the algorithm of

Calabro [Cal09, Figure 5.1] deletes every clause that properly contains another clause, which

does not change the satisfying assignments either, and then either outputs ψ, or selects a

nonempty set H of literals and a set F ⊆ ψ of clauses that properly contain H and calls

itself on ψ ∪ {H} and on ψ ∪ Q, where Q = {E \ H : E ∈ F }. We carry along a set N of

clauses with one literal each, empty at the start, which the algorithm never reads: the first

call receives N , the second N ∪ {{¬ω} : ω ∈ H}, where ¬ω is the negation of the literal ω;

and where the algorithm outputs ψ we output ψ ∪ N . An assignment of the n variables that

satisfies ψ ∪ N satisfies ψ ∪ {H} ∪ N if it makes some literal of H true; otherwise it satisfies

ψ ∪ Q ∪ N ∪ {{¬ω} : ω ∈ H}, because each E ∈ F has a true literal, which lies in E \ H. No

assignment satisfies both, since the second contains {¬ω} for every ω ∈ H and the first contains

the clause H. Conversely, each of the two contains ψ ∪ N , so an assignment that satisfies either

of them satisfies ψ ∪ N . By induction over the recursion, each satisfying assignment of the input

satisfies exactly one output, and no other assignment satisfies any. Since no choice depends on

N , the tree of recursive calls and the formula ψ at each leaf are those of Calabro’s algorithm

[Cal09]: there are at most 2εn outputs, produced in time 2εn times a polynomial in n that does

not depend on ε, and each has at most (M (ε) + 2)n clauses, as there are only 2n clauses with

one literal. If an output Φ has m ≥ 2 clauses, Theorem A(c), applied after the v variables that

occur in Φ have been renamed to x1, . . . , xv, computes the number Z of §6, and Φ has Z · 2n−v
satisfying assignments; with no clause it has 2n, and with one clause of j literals (2j − 1)2n−j.

Sum over the outputs. The time is bounded as in the proof of Theorem A(d), with M (ε) + 2 in

place of M (ε), and ε = (log n)−α/10 gives the theorem.  ■
34                                           CLAUDE

Dell et al. [DHMTW14] add the clauses {¬ω} to ψ itself, where the next reduction deletes the

other clauses that contain ¬ω, so the recursion tree can change; keeping them in N leaves

Calabro’s analysis [Cal09] untouched. For clauses of 3 literals, a bound in Calabro’s proof
[Cal09, (5.4), in the proof of Theorem 5.15] gives M (ε) = O(ε−2 log2(1/ε)), and with it the
time becomes 2O(n(log log n)2/3/(log n)α/3).

      Appendix D. Counting satisfying assignments: the bound in n

   In Theorems A(d) and C the exponent of log n is only a tenth of the exponent of log m in
Theorem A(c), because the total U of the network of §6 grows with the number of clauses,
and sparsification with a small ε leaves O(ε−9n) clauses. Here a different network has U =
O(kn log ∆) when every variable occurs in at most ∆ clauses, so the number of clauses left by
sparsification enters only through log ∆ = O(k log(k/ε)).

Theorem D. (a) For a constant C0 ≥ 1 and all integers ℓ ≥ 0 let Kℓ ≥ 2 be integers and
eℓ reals with Kℓ < Kℓ+1 ≤ KℓC0 and (log Kℓ)−C0 ≤ eℓ ≤ 1. Suppose that Kℓ and a number in
[eℓ, 2eℓ] can be computed from ℓ in time polynomial in Kℓ, and that one deterministic algorithm,
given ℓ ≥ 0, λ, B ≥ 1 and query access to tables with |Ww| < 2B, outputs the value of the

(Kℓ, λ)-clique within

(57)  2eℓKℓ2λ · Kℓ(λ + B) C0Kℓ2 operations.

Then one deterministic algorithm computes, for all integers n and k with n ≥ K017 and
3 ≤ k ≤ (log n)1/4, the number of satisfying assignments of a k-CNF on n variables in

time 2O(k2en log(k/e)), where e = eℓ for the largest ℓ with Kℓ ≤ n1/17. In particular, if eℓ =
O((log Kℓ)−α′ ) for a constant α′ > 0, the time is 2O(k2n log log n/(log n)α′ ).

(b) The pairs (Kℓ, eℓ) of (40), for the pieces of Appendix B, satisfy this hypothesis, and

eℓ = Θ((log Kℓ)−1/2). So there are a deterministic algorithm and an absolute constant C

such that, for all integers k  ≥  1 and n    ≥ 4, the  algorithm        co√mputes     the  number  of  satisfying
assignments of a k-CNF on      n  variables  in time   2Ck2n log log    n/ log n.

The constants in the O in (a) depend only on those of the hypothesis, not on k.

Part (b) gives the bound in n of the Main Theorem. The bound (57) is that of Definition 4
with C made explicit, for one algorithm; that each pair is achievable is not enough, because
K grows with n. Step 5 of the proof below takes from Appendix C, which is a proof sketch,
the change to the sparsification algorithm and the argument that every satisfying assignment
satisfies exactly one output; the other steps are proved in full.

Corollary 11. There are an absolute constant C and a deterministic algorithm that, given

a k-CNF, for any k ≥ 1, with m ≥ 2 clauses in which n ≥ 4 variables occur, computes the

number of its satisfying assignments, as assignments of these n variables, in time at most

(58)  min                                     √   2  C  ·k2n  log  log     √    n  .
                                                                        n/ log
                                  2 C·km/ log m,

Proof. Run the algorithm of Theorem A(c), with the pieces of Appendix B, and the algorithm of

Theorem D(b) in alternation, one operation of each at a time, and output the result of the one

that stops first. Both compute the s√ame number. This mult√iplies the number of operations of
the faster one by a constant; as km/ log m and n log log n/ log n are at least 2, this constant

goes into C. Computing the two exponents up to a factor 2 and running only the algorithm

with the smaller one gives the same bound.                                                             ■

This is the Main Theorem, with the ranges of k, m and n made explicit. For a formula on
N ≥ n variables of which n occur, renaming these to x1, . . . , xn takes time polynomial in the
                                      A 2o(n) TIME ALGORITHM FOR 3-SAT                                                            35

length of the formula, and the number of satisfying assignments of all N variables is 2N−n
times the number computed here.

Idea. Let V (ξ) be the set of clauses that the assignment ξ violates; we want the number

of ξ with V (ξ) = ∅. Inclusion–exclusion writes [V (ξ) = ∅] as the sum of (−1)|Π| over all sets

Π ⊆ V (ξ) of marked clauses. If the nodes of a network hold the variables, they then have to

share only the marks, at about log ∆ bits each. We cut inclusion–exclusion off at n¯ ≈ n/ log ∆

marks, which cost O(n) bits. This changes nothing for the ξ with |V (ξ)| ≤ n¯. The ξ with

|V (ξ)| > n¯ are killed by parities: r = O(n) sparse sets Λj of clauses (checks) such that each
                                                                                                                         q        q
such V (ξ) meets some Λj in an odd number of clauses. In the expansion [q even] =                                        i=0  σi  i

the coefficient σi is ±2i−1 for i ≥ 1, so modulo 2n+1 all terms with more than n + r marks in

all checks together can be dropped; the O(n) marks that remain cost O(log ∆) bits each. The

checks are found one at a time, by exhaustive search in an explicit family of polynomial size in

which every set V of more than n¯ clauses has odd intersection with at least a quarter of the

members. The integer X =                ξ∈{0,1}n      |V (ξ)|   [all  parities    so  far  are  even],      which     a  network  of
                                                       n¯+1
                                                      3      2O(n)
the   same  kind   computes,  stays     below      (  4  )r         after   r  checks,   and    X  =     0  certifies    the  checks.

Setting and parameters. In Steps 1–4, 3 ≤ k ≤ (log n)1/4, and Φ is a k-CNF with

m ≥ 1 clauses on n variables in which every variable occurs in at most ∆ clauses, where
2 ≤ ∆ ≤ (log n)4kC0 for the constant C0 of Theorem D(a); so m ≤ ∆n. Assignments ξ ∈ {0, 1}n

are assignments of all n variables; ξ violates a clause if it makes all its literals false, and

V (ξ) ⊆ Φ is the set of clauses that ξ violates. For integers t ≥ 0, 0 ≤ µ ≤ µ′ and µ′ ≥ 1,

(59)                                    log  t     ≤ µ′ max{1, log(3t/µ′)},
                                             µ

since  t    ≤ (3t/µ′)µ′ if µ′ ≤ t, and          t     ≤ 2t ≤ 2µ′ otherwise. Let n ≥ 2 log(2∆), let n¯ ≥ 2 be
       µ                                        µ

the power of two with n/(2 log(2∆)) < n¯ ≤ n/ log(2∆), and, if m > n¯, let

(60)        β =n+      log    m    + 1,         r¯ = min{j ≥ 0 : 3j2β < 4j},                       M = r¯ + β − 1,
                             n¯+1

               s¯ = 16m/n¯, p = 16/(15n¯), t¯ = min{c ≥ 0 : 2c ≥ m(1 + p)r¯}.

Here 2β−1 will bound X, r¯ the number of checks, M the number of their marks, and s¯ the size of a

check; p will bound the fraction of the candidate checks that contain a given clause, and t¯+ 2 the

number of chosen checks that contain it. Since m/n¯ < 2∆ log(2∆), we have s¯ < 32∆ log(2∆) and

3m/(n¯ + 1) < 6∆ log(2∆) ≤ (2∆)3, so by (59) β ≤ n + 3(n¯ + 1) log(2∆) + 2 ≤ 4n + 3 log(2∆) + 2;

and   r¯ ≤  2.41β  +1  because     2.41 log  4  > 1.         The  constants     in  O(·)   and  o(·)     below    do     not  depend
                                             3
on k. As log ∆ ≤ 4kC0 log log n ≤ 4C0(log n)1/4 log log n, there is an n0 that depends only on

C0 such that for n ≥ n0, which we assume from now on, ∆ ≤ n1/(40C0), n ≥ 2 log(2∆) and

(61)                                         r¯ ≤ 10n, M ≤ 14n.

Then   pr¯  <  22 log(2∆),   and   with  log(1     +     p)  ≤  3  p  also  t¯ ≤  log m    +  33 log(2∆)       +  1.
                                                                2
Step 1: parity checks, and a cut-off modulo a power of 2. A check is a set of clauses of Φ.

For a list Λ = (Λ1, . . . , Λr) of checks, which may overlap or repeat, let Vj(ξ) = Λj ∩ V (ξ), let
η(ξ) be the sum of (−1)|Π| over the sets Π ⊆ V (ξ) with |Π| ≤ n¯, and

                                   r                                                                        r

(62) F (Λ) =                 η(ξ) [ |Vj(ξ)| even ],                   X(Λ) =                    |V (ξ)|        [ |Vj(ξ)| even ].
                                                                                                 n¯+1

                   ξ∈{0,1}n        j=1                                            ξ∈{0,1}n               j=1

(63)           If X(Λ) = 0, then F (Λ) is the number of satisfying assignments of Φ.

Indeed, the terms of X(Λ) are nonnegative; so for every ξ with |V (ξ)| > n¯ the product over j
is 0, and it does not matter that η(ξ) is then an uncontrolled integer. If 1 ≤ |V (ξ)| ≤ n¯, then
36                                                                  CLAUDE

η(ξ) runs over all subsets of V (ξ) and is 0. If V (ξ) = ∅, all factors are 1. If m ≤ n¯, the empty

list has X = 0, and Step 2 is skipped.

    Let  σ0  =    1  and  σi  =   (−1)i2i−1        for    i  ≥  1;  then    [q  even]      =  1  (1  +   (1   −    2)q )  =      q      σi     q  for all
                                                                                              2                                  i=0           i

integers q ≥ 0.

Lemma 12 (Cut-off). Let Λ be a list of r checks, φ : {0, 1}n → Z a function, and ν ≥ 1 and
M ′ ≥ ν − 1 + r integers. Then

                                  r                                                                       r

(64)                      φ(ξ) [ |Vj(ξ)| even ] ≡                           φ(ξ)                              σ|Πj |      (mod 2ν),

             ξ∈{0,1}n           j=1                              ξ∈{0,1}n           (Π1,...,Πr) j=1

where the inner sum is over the tuples with Πj ⊆ Vj(ξ) for all j and                                                r     |Πj |  ≤     M ′.
                                                                                                                    j=1

Proof.   Without the last         condition the two             sides  are equal,       since       |Vj (ξ)|     counts   the sets Πj ⊆ Vj(ξ)
of size  i. The term of a         tuple is ±φ(ξ)2y              with                                    i       1, 0} ≥
                                                                                   r                                            r
                                                                       y=          j=1  max{|Πj| −                              j=1  |Πj |     −  r,  and

y ≥ ν for an omitted tuple.                                                                                                                              ■

In  Lemma       12,   for  a    list  of  r    ≤  r¯  checks,       take    M′   =  M,      and      (φ, ν)        =   (  |V |   , β)   or     (φ, ν)    =
                                                                                                                          n¯+1

(η, n + 1), and write φ(ξ) as a sum over sets Π0 ⊆ V (ξ):

                                                                                r

                     X(Λ) ≡                                                        σ|Πj |                    (mod 2β),
                                                                                                             (mod 2n+1),
(65)                              ξ∈{0,1}n (Π0,...,Πr): |Π0|=n¯+1 j=1

                                                                                        r

                      F (Λ) ≡                                          (−1)|Π0| σ|Πj|

                                  ξ∈{0,1}n (Π0,...,Πr): |Π0|≤n¯                     j=1

where the tuples have Π0 ⊆ V (ξ), Πj ⊆ Vj(ξ) for 1 ≤ j ≤ r, and |Π1| + · · · + |Πr| ≤ M .
                                                                                            m
The   residues       determine        the    numbers:         0  ≤     X (Λ)    ≤   2n     n¯+1     ≤ 2β−1, and 0 ≤ F (Λ) ≤ 2n if

X(Λ) = 0.

    Step 2: finding the checks. Let m > n¯.

Lemma 13 (Family of checks). Let v be a power of two with 2 ≤ v ≤ m. In time polynomial

in m one can list sets Γu ⊆ Φ, u ∈ Ω, with |Ω| < (32m)4, such that (a) |Γu| ≤ 16m/v for all
                                                                       16
u ∈ Ω;   (b)  every       clause  lies    in   Γu  for    at  most     15v  |Ω|    indices      u;   (c)  for      every  set    V   ⊆Φ           of  more

than  v  clauses,     |Γu ∩ V |       is  odd  for    at  least     1  |Ω|  indices     u.
                                                                    4

Proof. We subsample pairwise independently at rate 2/v and then take a small-bias parity. Let
F = GF(2s) with 16m ≤ 2s < 32m (an irreducible polynomial of degree s is found by search),

with elements written as s-bit strings, and let ⟨·, ·⟩ be the inner product of such strings modulo

2. Give the clauses E ∈ Φ distinct elements ϑE ∈ F and distinct numbers ι(E) ∈ {0, . . . , m − 1}.
For u = (u1, u2, u3, u4) ∈ F4 let Γu consist of the clauses E such that the first log v − 1 bits of

u1ϑE +u2 are 0 (event HE) and ⟨u3ι(E), u4⟩ = 1, where u30 = 1 also for u3 = 0. Let u be uniformly
distributed in F4. For distinct ϑ, ϑ′ ∈ F the pair (u1ϑ + u2, u1ϑ′ + u2) is uniformly distributed
in F2 [Vad12, §3.5], so the events HE have probability 2/v and are pairwise independent. Hence

for |V | > v the number Y of E ∈ V with HE has a mean y > 2 and variance at most y, and
                                                                 > 0) ≥ (EY )2/E(Y 2)                ≥ y2/(y2 + y)                   2
by  the  Cauchy–Schwarz               inequality      Pr(Y                                                                       >   3  .  For        every

nonempty set V ′ of clauses,                   E∈V ′ ⟨u3ι(E), u4⟩      is   odd    with    probability          at    least  1   (1  −     m−1    )   ≥  15  :
                                                                                                                             2              2s           32
the sum is ⟨w, u4⟩ modulo 2 with w = E∈V ′ u3ι(E), a nonzero polynomial of degree at most
                                                                                                                                            1
m−1      in  u3,  so  w   =  0  for   at  most     m−1        values   of   u3,    and     for   w   ≠  0   the   probability         is   2  .  This   is

the powering construction of small-bias sample spaces [AGHP92] (see also [NN93]). As (u3, u4)
                                                                                                             2     15     5
is  independent       of  (u1, u2),       |Γu  ∩V|    is  odd    with      probability        at  least      3  ·  32  =  16  .  A   clause       lies   in
                                                A 2o(n) TIME ALGORITHM FOR 3-SAT                                                              37

Γu  with  probability         at  most       1  ,  so  |Γu|  >   16m/v      with   probability        at  most     1   .  Let   Ω  be    the  set
                                             v                                                                     16
                                         15  |F|4,                                                              5         1        1
of  the  other  u;  then      |Ω| ≥      16            which     gives  (b),   and      (c)  holds    because   16     −  16   =   4  .       ■

Take v = n¯ in Lemma 13; then part (a) says |Γu| ≤ s¯, and the bound in part (b) is p|Ω|. For a
list Λ of r ≤ r¯ checks let load(E) be the number of its checks that contain the clause E, let
(Λ, Γ) be Λ with the check Γ appended, and

(66)                              Υ(Λ) =           4   r  X (Λ)      +  (1  +  p)r¯−r   2−t¯       2load(E).
                                                   3      2β−1

                                                                                              E∈Φ

Algorithm: start with the empty list; while X(Λ) > 0, replace Λ by the list (Λ, Γu), u ∈ Ω, with

the smallest Υ; then output F (Λ). Every list that is reached has Υ(Λ) ≤ 2. For the empty list
both terms are at most 1, by X ≤ 2β−1 and the choice of t¯. If Λ is reached and X(Λ) > 0: a

nonzero term ξ of X(Λ) has |V (ξ)| > n¯, and appending Γu multiplies it by [ |Γu ∩ V (ξ)| even ],
                                                                                              3
so  by   part  (c)  the   average        of  X(Λ, Γu)        over    u  ∈   Ω  is  at  most   4  X  (Λ);  by   part    (b)    the  average    of

2[E∈Γu] is at most 1 + p. So the average of Υ(Λ, Γu) is at most Υ(Λ), and so is the minimum.
                       3
Hence    X (Λ)  ≤   (  4  )r  2β  ,  which      for    r  =  r¯  is  below     1:  the  loop  ends    after    at  most     r¯  rounds   with

X(Λ) = 0, and the output is right by (63). Also 2load(E)−t¯ ≤ 2 for every clause E. So every list

whose X or F is needed (a reached list, possibly with one more Γu) has

(67)           r ≤ r¯ checks, |Λj| ≤ s¯ for all j, load(E) ≤ t¯+ 2 for all E ∈ Φ,

and there are at most r¯(32m)4 + 2 such lists. The number Υ is a rational with polynomially

many bits, so the comparisons are exact.

   Step 3: a network with two kinds of marks. We compute the right sides of (65) for a list
with (67). Let 2 ≤ g ≤ n (in Step 4, g = 3K8). Distribute the variables over the nodes a ∈ [g],

at most ⌈n/g⌉ to each, and give check j the home h(j) ∈ [g] with h(j) ≡ j (mod g). Objects

are the clauses (kind 0) and the incidences (E, j) with E ∈ Λj (kind 1); there are I ≤ rs¯
incidences. A clause touches the nodes that hold its variables; (E, j) touches these nodes and

h(j). If an object touches a1 < · · · < at, its owner is a1 and its tests are the pairs {ai, ai+1},
1 ≤ i < t; an object of kind κ ∈ {0, 1} has at most k − 1 + κ tests. A setting za has a value
bit for each variable at a and a mark bit for each object that touches a. Let Wa(za) = 0 if a
marked object has a true literal at a; otherwise Wa(za) = j: h(j)=a σqj , where qj is the number
of marked incidences of check j, times, for F only, (−1)q, where q is the number of marked

clauses owned by a. Let Ψa,b(za, zb) = 1 if za and zb give the same mark to every object with
the test {a, b}, and 0 otherwise. In a nonzero term the marks of an object agree at all nodes

that it touches, because its tests form a path. So the term is given by ξ and the sets Π0 and Πj
of the clauses E for which E, respectively (E, j), is marked; all literals of a marked clause are

false, so Π0 ⊆ V (ξ) and Πj ⊆ Vj(ξ); and h(j) sees |Πj|. Hence the nonzero terms are the tuples

(ξ, Π0, . . . , Πr), each once, with the values in (65).

    Profiles. A profile consists of integers µa,κ ≥ 0 and µa,b,κ = µb,a,κ ≥ 0 for a ̸= b in [g] and

κ ∈ {0, 1}. Its network has Sa restricted to the settings in which exactly µa,κ objects of kind κ

owned by a, and for each b ≠ a exactly µa,b,κ of the ta,b,κ objects of kind κ with the test {a, b},

are marked. Every nonzero term belongs to exactly one profile, which has a∈[g] µa,0 = |Π0|,
                    r
    a∈[g] µa,1 =    j=1       |Πj    |,  µa,b,κ    ≤   ta,b,κ    and        {a,b}⊆[g] µa,b,κ ≤ (k − 1 + κ) a∈[g] µa,κ. Call

a profile with the last two properties admissible if a∈[g] µa,0 = n¯ + 1 (for F : ≤ n¯) and

    a∈[g] µa,1 ≤ M . Each right side of (65) is the sum of the values of the networks of the

admissible profiles, of which there are at most (I + m + 1)2(g2+g).

    The total. Within a profile, replace the string of the marks of the ta,b,κ objects, in a fixed

order, by its position in the list of all strings of this length with µa,b,κ ones. By observation (b)

after Definition 1, Ψa,b factors through ca,b =                             κ∈{0,1}⌈log       ta,b,κ  ⌉ bits.  A product of binomial
                                                                                              µa,b,κ
38              CLAUDE

coefficients is at most the binomial coefficient of the sums, so      {a,b}⊆[g] log  ta,b,κ  ≤ log  Tκ  ,
                                                                                     µa,b,κ         µκ

where µκ = {a,b}⊆[g] µa,b,κ and Tκ = {a,b}⊆[g] ta,b,κ is the number of tests of the objects of
kind κ, so T0 ≤ (k − 1)m and T1 ≤ krs¯. By (59) with µ′ = (k − 1)(n¯ + 1), kind 0 costs at most
(k − 1)(n¯ + 1) · 3 log(2∆) ≤ 3(k − 1)(n + log(2∆)) bits; this is why n¯ ≈ n/ log ∆. With µ′ = kM

and 3T1/µ′ ≤ 3s¯ (as r ≤ M ), kind 1 costs at most kM log(3s¯) bits. Adding two roundings per

pair, by (61) the total U = 2 {a,b}⊆[g] ca,b satisfies

(68)  U ≤ 6k n + log(2∆) + 28kn log 96∆ log(2∆) + 2g2 = O(kn log ∆) + 2g2.

   The parameters. At most ∆⌈n/g⌉ clauses have a variable at a; each gives za one mark of
kind 0 and load(E) ≤ t¯+ 2 marks of kind 1; the checks with home a give at most ⌈r¯/g⌉s¯ more.

So za has at most P0 = ⌈n/g⌉(1 + ∆(t¯+ 3)) + ⌈r¯/g⌉s¯ bits. An object has at most two tests at
             t
a, and ⌈log  µ  ⌉ ≤ t, so condition (i) of Definition 2 holds with P  = ⌈2P0⌉, and

(69)  gP ≤ 2(n + g) 1 + ∆(t¯+ 3) + 2(10n + g)s¯ + g = O n∆(log ∆ + log n) .

This is what the second term of Υ is for: otherwise one clause could lie in all checks, and P ≥ r

is more than the term 2gP/K in (70) below can bear. A marked incidence that touches a is

owned by a or has a test at a, so a setting of an admissible profile has at most (k + 1)M of them;
as |σi| ≤ 2i, condition (ii) holds with B = (k + 1)M + 1. Counting marks, multiplying powers of
2 and finding the position of a string among those with as many ones take τ = nO(1) operations,

as condition (iii) requires. If m ≤ n¯, the list is empty and there are only clauses: then F (Λ)

equals the right side of (65), every test costs at most one bit, so U ≤ 2(k − 1)n¯ ≤ 2kn, and

P = 2⌈n/g⌉(1 + ∆) and B = 1 will do.
   Step 4: cost. Assume the hypothesis of Theorem D(a). Let n ≥ max{K017, n0}, let K = Kℓ

and e = eℓ for the largest ℓ with Kℓ ≤ n1/17, and let g = 3K8. Then KC0 ≥ Kℓ+1 > n1/17,
so n1/(17C0) < K ≤ n1/17 and e ≥ (log n)−C0 ; moreover g2 ≤ 9n16/17 and g ≤ n, and K and a

number in [e, 2e] are found in time polynomial in n. Take a network on [g] with parameters
P, B, τ and total U , and let L = ⌈(U + gP/K)/K2⌉ and B′ = ⌈2gP/K⌉ + g2B. By case (i) of
Lemma 8, with T taken from (57) for L, B′ in the roles of λ, B, and by K2L ≤ U + gP/K + K2,

its value is computed with a number of operations whose logarithm is at most

(70) e (U + gP/K + K2) + 2gP/K + C0K2 log K(L + B′) + g log K + O log(gP Bτ ) .

For the networks of Step 3, B grows with n; this is legitimate because (57) covers all integer tables.
The numbers L ≤ gP + 1 and B′ are polynomial in n, so the third term of (70) is O(K2 log n)
and the last is O(log n); by (69) and ∆ ≤ n1/(40C0), gP/K = O(n1−1/(17C0)+1/(40C0) log n); and
eg2, eK2, g log K and K2 log n are O(n16/17 log n). All these are o(en). So by (68) one network
costs 2O(ekn log ∆) operations. There are 2O(n16/17 log n) profiles per sum and polynomially many

sums; the values of the networks are computed as exact integers, and only their sums are
reduced modulo 2β or 2n+1. Hence the number of satisfying assignments of Φ is computed in
time 2O(ekn log ∆).

   Step 5: sparsification. The change made in Appendix C to Calabro’s sparsification algorithm

[Cal09, Figure 5.1] uses nothing about clauses of 3 literals. Applied to a k-CNF on n variables
and ε ∈ (0, 1], the changed algorithm produces at most 2εn outputs in time 2εnnO(k) with

an absolute constant in the O: its tree of recursive calls, which is that of the unchanged
algorithm, is a full binary tree with at most 2εn leaves [Cal09, Lemma 5.13], so it has fewer
than 2εn+1 nodes; the formula ψ at a node, without N , has no more clauses than the input
[Cal09, Lemma 5.3], that is, fewer than (2n + 1)k ≤ n2k; and the work at a node (the reduction,
the choice of H among the at most 2k subsets of each clause, and carrying N , which has at
most 2n clauses) is polynomial in n, 2k and the number of clauses, with an absolute exponent,
so at most nO(k), as 2k ≤ nk. Each satisfying assignment of the input satisfies exactly one
                                            A 2o(n) TIME ALGORITHM FOR 3-SAT                                                                                                                          39

output, and no other assignment satisfies any. Each output is ψ ∪ N , where ψ is an output

of the unchanged algorithm, in which every literal occurs at most 2 + 4α(32α)k−2 times,

where α = 2(k − 1)2ε−1 log(32(k − 1)2/ε) [Cal09, (5.4), from which Theorem 5.15, item 3(a),

is derived], and every literal occurs at most once in N . With x = 32(k − 1)2/ε we have

32α     =  2x log x  ≤  2x3/2      ≤       (8k/ε)3,     so  2  +   4α(32α)k−2  =    2  +  1  (32α)k−1   ≤   (8k/ε)3k,  and                                                                            a
                                                                                          8
literal occurs at most (8k/ε)3k times in ψ. So every variable occurs in at most 2(8k/ε)3k + 2

clauses of each output. The algorithm takes for k the largest number of literals in a clause

of its input, or 3 if that is larger; the bound increases with k. Take ε ≤ 1 between e and 2e,
for the e of Step 4. An output without clauses counts 2n. Every other output is a formula Φ

as above, with ∆ the larger of 2 and the largest number of its clauses in which one variable

occurs; so log ∆ ≤ 3k log(8k/e) + 2 = O(k log(k/e)). As e ≥ (log n)−C0 and k ≤ (log n)1/4, this

is  at  most  3k  3  + (C0    +    1    )  log  log  n  + 2, which is at most 4kC0 log log n for large n, because
                                   4
C0 ≥ 1. Run Steps 2–4 on each of the at most 22en outputs and add the results. The time is
22en nO(k) 2O(ekn log ∆) = 2O(k2en log(k/e)), because k log n ≤ en for large n. Here n is large if it

exceeds a bound that depends only on the constants of the hypothesis. For the finitely many

smaller n ≥ K017, and the k ≤ (log n)1/4 that go with them, trying all assignments is within the
bound. If eℓ = O((log Kℓ)−α′), then e = O((log n)−α′) because log K > (log n)/(17C0), and
                        1
log(k/e)   ≤  (C0    +  4  )  log  log  n.  This proves Theorem D(a).                                       √
                                            By Theorem B, Theorem A                                      1/ 2
    Step 6: the pairs of (40).                                                    applies    with  ρ  =        and     α′                                                                         =   1  .
                                                                                                                                                                                                      2
That its pairs satisfy the hypothesis of Theorem D(a) is checked in the proof of Theorem A(c).

By   Theorem      A(a)     and     its     proof,    1  ρℓ  ≤  eℓ  ≤  0.85 ρℓ  and  x02ℓ     ≤  log Kℓ   ≤  (3x0 + 6)2ℓ,                                                                              so
                                                     2
eℓ = Θ((log Kℓ)−1/2). Here the constants of the hypothesis are absolute, because the constant

c of Theorem B is.          So f√or n ≥ K017 and 3 ≤ k ≤ (log n)1/4                    the algorithm of     Theorem D(a)
takes time 2O(k2n log      log n/ log n) with an absolute constant. As                 in Step 5, k is the  largest number

of literals in a clause, or 3 if that is larger, which multiplies k2 by at most 9. In the other

cases, that is, if n < K017 or this k exceeds (log n)1/4, the algorithm tries all assignments;
as there are fewer than (2n + 1)k ≤ n2k clauses,√this takes time 2nnO√(k), reading the input
ikannlcodlguidnf end≤<. kK2Itn017lios,gtwhloeigtnhnin/n√lotlgholegongb;no/uif√nkdlo:>g nlo(gl≥ongnn/≤)√1/1n47,/ltohgleoKng n0k.2≤Tnhloinsgllpoorggolvnoeg/s√nT/lohgelonorge≥nmnfDolro(bgn)l.og≥n  4,  so
                                                                                                                                                                                                  ≥   n;
                                                                                                                                                                                                      ■

    Remarks. The algorithm is deterministic and exact: probabilities occur only in the proofs

of Lemmas 1, 8 and 13, as fractions of finite sets that the algorithm searches. Time is

counted in operations, as in §3. Of the two factors k, one comes from the up to k tests

of a  mark    na)n1d/4/th√eloogthloegr  from    log ∆ = O(k log(k/e)).         The bound in (b) is          2o(n) as long as
k=    o (log                            n . In  (a) the bound (log n)1/4       on k is a convenient         choice: with the

bound on ∆ in the Setting replaced by ∆ ≤ n1/(40C0), the proof works as long as k log(k/e) is

at most a small enough multiple, depending on C0, of log n. This proof needs some restriction:
for k near log n and e near (log n)−C0 with C0 > 2, the number ∆ is no longer no(1), while
k2e log(k/e) < 1, so that exhaustive search does not give the bound either. Only log ∆ enters,
so any form of the Sparsification Lemma with 2O(εn) outputs, found in time 2O(εn)nO(k), in

which the number of occurrences is polynomial in 1/ε and no two outputs share a satisfying

assignment gives the same bound for fixed k. The factor log ∆ = O(k log(k/e)) is paid in (68):

up to 14n marks are placed among up to r¯s¯ = O(n∆ log ∆) incidences, and the shared strings

say which.

    This bound, too, is purely asymptotic. For k = 3 the main term 28ekn log(96∆ log(2∆)) of

the exponent, from (68), is below n only if 84 e log(96∆ log(2∆)) < 1. For an arbitrary formula,
Step 5 bounds ∆ by 2 2 + 4α(32α)k−2 + 2, with the α defined there, which for k = 3 and
40                                                      CLAUDE

ε ≤ 2e is at least 4096 e−2 log2(64/e); with this value the condition requires e < 2.1 · 10−4. Since

e  =  eℓ  ≥  1  ·  2−ℓ/2,  this  means  ℓ  ≥  23,  and  log n  ≥  17 log Kℓ  with  log Kℓ                ≥  60  ·  2ℓ  −  6ℓ  −  42,  as
             2
at the end of Appendix A, gives log n > 8.5 · 109. In particular, the bound proved here is no

better than that of trying all assignments unless n > 10108.

                                 Appendix E. The main results in Lean

    This appendix states two results of this paper in the language of the proof assistant Lean 4

[MU21], on top of its mathematical library Mathlib [Mat20]: that the Exponential Time
Hypothesis is false, which Theorem 2 implies, and Theorem 1, the Main Theorem; what differs
from the printed statements is listed below. The listing is a complete Lean file, with its

own comments, and exactly the file that was checked. It imports only Mathlib and contains

definitions only, no proofs. Two of its definitions are the claims:

(a) ETHIsFalse: s3 = 0, where s3 is the infimum of all δ ≥ 0 such that some deterministic

machine, in Mathlib’s multi-stack model of Turing machines and with finite stack alphabets,

decides 3-SAT on n variables within c · 2δn steps, for some c and all n.

(b) MainTheorem: there exist one such machine and one constant C, both chosen before k and

the formula, such that for every k ≥ 1, every n ≥ 4 and every k-CNF on variables x0, . . . , xn−1,

each of which occurs,            with m√≥     2m,ckl2anulsoegslo,gtnh/e√lmoganc}hsitneepsc.omputes  the  number        of  satisfying
assignments within 2C
                                 min{km/ log

What has been checked. Both propositions have been proved in Lean 4 (version 4.33.1)
over Mathlib (commit 0df444a360eaa60ab8c11dca51a86af692955474), with time measured
in steps of Mathlib’s deterministic multi-stack Turing machine. The first is derived from the
second, by an argument that applies to every machine with the bound of the second. Apart
from Mathlib, every result the proofs use is proved in the development, and they rest on no

axiom beyond Lean’s three standard ones (propext, Classical.choice, Quot.sound). They
are accepted by Lean’s kernel, by Lean’s replay checker leanchecker, module by module, and,
through Comparator, by the independently implemented kernel nanoda; leanchecker has also
checked again, starting from an empty environment, every declaration on which they depend,
Mathlib’s included, on an earlier copy of the development whose Lean files have the same code,
token for token, and differ from the published ones only in comments and white space. All 1,050

Lean modules of the development have been built together from nothing, on Mathlib fetched
compiled. Whether the two definitions say what they are meant to say, that the Exponential
Time Hypothesis is false and the Main Theorem, no machine can check; that is for the reader

of the listing to judge. The Lean development was written by AI models and reviewed by other
instances of the same models; at the time of writing no person is known to have checked it; its
constant is not explicit.

   The full Lean proof, with instructions for building and checking it, is at https://github.
com/anthropics/formal-math/tree/main/eth; the listing is its file MainResults.lean.

/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
import Mathlib

/-!
# The two main results of the accompanying paper, as Lean statements

This file has definitions only: no theorem, no proof. It imports Mathlib and nothing else, so it
can be read, and compiled, on its own. Two of its definitions are the claims:
A 2o(n) TIME ALGORITHM FOR 3-SAT                                                                            41

* `ETHIsFalse`: the Exponential Time Hypothesis, `ETH`, is false.
* `MainTheorem`: one machine counts the satisfying assignments of every k-CNF (no clause written

   twice) with k ≥ 1 and m ≥ 2 clauses on n ≥ 4 variables x₀ … x_{n−1} (the paper's x₁ … xₙ), each of
   which occurs, within 2^{C · min{km/√(log m), k² · n · log log n/√(log n)}} steps (log is log₂), for one
   constant C that does not depend on k.

A proof is a separate file that imports this one and states theorems whose types are exactly these
two propositions.

**The machine.** An algorithm is a machine of Mathlib's kind `Turing.FinTM2`: a deterministic
machine with finitely many stacks in place of tapes. Its program is a finite set of labelled
blocks; it has finitely many internal states; on a stack it can push a symbol, pop the top symbol,
or read it. `Turing.TM2ComputableAux Bool Bool` adds a bijection from the alphabet of the input
stack to Bool = {false, true}, and one from the alphabet of the output stack; bits are written
through them. Time is the number of steps. One step runs the current block until it jumps to a
block (possibly itself) or halts; for a fixed machine this is a bounded number of stack operations.
`Turing.TM2OutputsInTime M.tm x (some y) t` says that the machine, started with x on its input
stack and all other stacks empty, halts after at most t steps with y on its output stack, all other
stacks empty, and its internal state back at its initial value. Of the stack alphabets, Mathlib
requires only that of the input stack to be finite; the condition `∀ i, Finite (M.tm.Γ i)`, used
below, requires every stack alphabet to be finite, as for a textbook machine.

**Why this machine suffices.** A random-access machine simulates such a machine with a bounded
number of operations per step, and it can rewrite a formula on the paper's variables x₁ … xₙ into
the input words used here (with x₀ … x_{n−1}) in time polynomial in n and the length of the
formula. In the paper a formula is a set of clauses, so no clause is repeated in it. For ETH: a
3-CNF on n variables then has length polynomial in n. So, for δ > 0, a machine here that runs in
time O(2^{δn}) gives an algorithm in the usual sense that runs in time O(2^{δn}). Hence s₃ (defined
below) for algorithms in the usual sense is at most s₃ as defined here, and s₃ = 0 here gives
s₃ = 0 there.
For the Main Theorem: every variable occurs and no clause is repeated, so n ≤ km and m ≤ (2n+1)^k;
then the formula has O(km · log n) bits, and every polynomial in that length is at most
2^{O(min{km/√(log m), k² · n · log log n/√(log n)})}. So a machine as in `MainTheorem` gives an
algorithm in the usual sense within the same bound, with another constant. The simulation and the
rewriting are standard facts; they are not part of the Lean statements or proofs.
-/

namespace MainResults

open Turing
open scoped NNReal ENNReal

/-! ### Formulas -/

/-- A literal on x₀ … x_{n−1} is a pair (i, b): it is xᵢ if b is true and ¬xᵢ if b is false. -/
abbrev Lit (n : ℕ) : Type := Fin n × Bool

/-- A clause is the OR of a list of literals; a formula is the AND of a list of clauses. -/
abbrev CNF (n : ℕ) : Type := List (List (Lit n))

/-- An instance of k-SAT: every clause has at most k literals, and no clause is written twice. A
clause is a list: it may be empty (then it is false), may repeat a literal or hold both x and ¬x,
and the same literals in another order make a different clause. So a k-CNF on n variables has at
most (2n+1)^k clauses. (Without this, no time bound in n alone could hold: before halting, a machine
must pop nearly all of its input, a bounded number of symbols per step.) -/
def IsKCNF (k : ℕ) {n : ℕ} (φ : CNF n) : Prop := (∀ C ∈ φ, C.length ≤ k) ∧ φ.Nodup

/-- The number written for one position of a clause: 0 for an empty position, 2i+1 for ¬xᵢ ,
2i+2 for xᵢ . -/
def slot {n : ℕ} : Option (Lit n) → ℕ

   | none => 0
   | some l => 2 * l.1.val + 1 + l.2.toNat

/-! ### The Exponential Time Hypothesis -/
42  CLAUDE

/-- Some assignment makes a literal of every clause true. -/
def Satisfiable {n : ℕ} (φ : CNF n) : Prop := ∃ a : Fin n → Bool, ∀ C ∈ φ, ∃ l ∈ C, a l.1 = l.2

/-- The input word for k-SAT with k fixed, n in unary: 1ⁿ 0, then for each clause k positions of
`Nat.log2 (2 * n) + 1` bits each (⌊log₂ (2n)⌋ + 1 bits; 1 bit when n = 0), each holding a `slot`
number, lowest bit first. A clause with fewer than k literals is padded with empty positions (0). -/
def encClauses (k : ℕ) {n : ℕ} (φ : CNF n) : List Bool :=

   List.replicate n true ++ false :: φ.flatMap fun C => (List.range k).flatMap fun j =>
      (List.range (Nat.log2 (2 * n) + 1)).map (slot C[j]?).testBit

/-- `M` decides k-SAT within t(n) steps: started on `encClauses k φ`, for any n and any k-CNF φ on
x₀ … x_{n−1} with any number of clauses, it halts after at most t(n) steps with one bit as output,
which is 1 if and only if φ is satisfiable. Here k is fixed and is not a part of the input. -/
def DecidesKSat (k : ℕ) (M : TM2ComputableAux Bool Bool) (t : ℕ → ℕ) : Prop :=

   ∀ (n : ℕ) (φ : CNF n), IsKCNF k φ → ∃ b : Bool, (b = true ↔ Satisfiable φ) ∧
      Nonempty (TM2OutputsInTime M.tm ((encClauses k φ).map M.inputAlphabet.invFun)
         (some ([b].map M.outputAlphabet.invFun)) (t n))

/-- “Some deterministic algorithm decides k-SAT on n variables in time O(2^{δn})”: one machine,
finite alphabets, one constant c; the machine decides k-SAT within c · 2^{δn} steps, rounded down,
for every n. The machine and c may depend on k and on δ. -/
def InTime (k : ℕ) (δ : ℝ≥0) : Prop :=

   ∃ (M : TM2ComputableAux Bool Bool) (c : ℕ), (∀ i, Finite (M.tm.Γ i)) ∧
      DecidesKSat k M fun n => ⌊(c : ℝ) * (2 : ℝ) ^ ((δ : ℝ) * n)⌋₊

/-- s_k: the infimum of all δ ≥ 0 such that some deterministic algorithm decides k-SAT on n
variables in time O(2^{δn}). It is a number in [0, ∞], and ∞ if there is no such δ. Only s₃ is
used below. -/
noncomputable def s (k : ℕ) : ℝ≥0∞ := ⨅ (δ : ℝ≥0) (_ : InTime k δ), (δ : ℝ≥0∞)

/-- **The Exponential Time Hypothesis** (Impagliazzo and Paturi, “On the complexity of k-SAT”,
J. Comput. Syst. Sci. 62 (2001)), in the form s₃ > 0: for some δ > 0 no deterministic algorithm
decides 3-SAT on n variables in time O(2^{δn}). The paper that this file accompanies defines ETH as
“s_k > 0 for all k ≥ 3” and notes that this is the same as s₃ > 0. The form here follows from that
one: take k = 3, then use that s₃ for algorithms in the usual sense is at most s₃ as defined here
(see the head comment); so its negation refutes both. (A remark outside Lean: a deterministic
algorithm is a randomized algorithm that uses no random bits, so allowing randomness could only make
s₃ smaller, and refuting this deterministic form also refutes the randomized form.) -/
def ETH : Prop := 0 < s 3

/-- **The Exponential Time Hypothesis is false**: not s₃ > 0. As s₃ ≥ 0, this says s₃ = 0. It is
equivalent to: for every δ > 0 some deterministic algorithm decides 3-SAT on n variables in time
O(2^{δn}) (`InTime 3 δ`, which gets weaker as δ grows). -/
def ETHIsFalse : Prop := ¬ ETH

/-! ### The Main Theorem -/

/-- Every one of the variables x₀ … x_{n−1} occurs in φ, positively or negatively. -/
def AllOccur {n : ℕ} (φ : CNF n) : Prop := ∀ i : Fin n, ∃ C ∈ φ, ∃ l ∈ C, l.1 = i

/-- The number of satisfying assignments of φ, among all 2ⁿ assignments to x₀ … x_{n−1}. -/
def numSat {n : ℕ} (φ : CNF n) : ℕ :=

   (Finset.univ.filter fun a : Fin n → Bool => ∀ C ∈ φ, ∃ l ∈ C, a l.1 = l.2).card

/-- The lowest n + 1 bits of the number c, lowest bit first. (A count of assignments of n variables
is at most 2ⁿ, so nothing of it is lost.) -/
def binary (n c : ℕ) : List Bool := (List.range (n + 1)).map c.testBit

/-- The input word of the Main Theorem, with k as a part of it: 1ᵏ 0, then `encClauses k φ`. -/
def encInput (k : ℕ) {n : ℕ} (φ : CNF n) : List Bool :=

   List.replicate k true ++ false :: encClauses k φ

/-- The paper's log: the logarithm to base 2, not rounded, and of x itself, not of x + 1. In the
comments of this file, log always means this. Under the conditions of `MainTheorem` (m ≥ 2, n ≥ 4)
it is applied only to numbers that are at least 2. -/
A 2o(n) TIME ALGORITHM FOR 3-SAT                                                                           43

noncomputable def lg (x : ℝ) : ℝ := Real.logb 2 x

/-- The exponent in the number m of clauses: k · m/√(log m). -/
noncomputable def expM (k m : ℕ) : ℝ := (k : ℝ) * m / Real.sqrt (lg m)

/-- The exponent in the number n of variables: k² · n · log log n/√(log n). -/
noncomputable def expN (k n : ℕ) : ℝ := (k : ℝ) ^ 2 * n * lg (lg n) / Real.sqrt (lg n)

/-- The time of the Main Theorem, rounded down: 2^{C · min{km/√(log m), k² · n · log log n/√(log n)}}. -/
noncomputable def timeMin (C k m n : ℕ) : ℕ :=

   ⌊(2 : ℝ) ^ ((C : ℝ) * min (expM k m) (expN k n))⌋₊

/-- `M`, started on `encInput k φ`, halts after at most t steps with output the number of
satisfying assignments of φ, written in n + 1 bits, lowest bit first (`binary`). -/
def CountsWithin (M : TM2ComputableAux Bool Bool) (k : ℕ) {n : ℕ} (φ : CNF n) (t : ℕ) : Prop :=

   Nonempty (TM2OutputsInTime M.tm ((encInput k φ).map M.inputAlphabet.invFun)
      (some ((binary n (numSat φ)).map M.outputAlphabet.invFun)) t)

/-- **The Main Theorem.** There is one machine with finite alphabets, and one constant C, both
chosen before k and the formula, such that: for every k ≥ 1, every n ≥ 4, and every formula φ on the
variables x₀ … x_{n−1}, each of which occurs in it, with `IsKCNF k φ` (clauses of at most k
literals, none written twice) and m ≥ 2 clauses, the machine, started on `encInput k φ`, outputs
the number of satisfying assignments of φ within
2^{C · min{km/√(log m), k² · n · log log n/√(log n)}} steps (rounded down). Where no thresholds are
stated, an O( · ) as in the bound 2^{O(…)} speaks only of all large enough m and n; here one C
serves every m ≥ 2 and n ≥ 4, which implies that reading. These are the least values with
log m ≥ 1 and log log n ≥ 1. At n = 2 the factor log log n is 0, so the bound would be one step.
At m = 1 the divisor √(log m) is 0, so km/√(log m) is undefined (Lean's convention x/0 = 0 would
make the bound one step there too). And k ≥ 1 because the paper defines k-CNFs only for k ≥ 1; with
k = 0 every clause is empty, so there is at most one clause and no variable occurs.
Nothing is said about any other input word, including words for k = 0, for formulas with a
repeated clause or with a variable that does not occur, and for formulas with fewer than two
clauses or fewer than four variables. -/
def MainTheorem : Prop :=

   ∃ (M : TM2ComputableAux Bool Bool) (C : ℕ), (∀ i, Finite (M.tm.Γ i)) ∧
      ∀ (k n : ℕ) (φ : CNF n), 1 ≤ k → IsKCNF k φ → 2 ≤ φ.length → 4 ≤ n → AllOccur φ →
         CountsWithin M k φ (timeMin C k φ.length n)

end MainResults

How to read it. The comments of the listing explain each definition and Mathlib’s machine.
Three remarks on notation: φ.length is the number m of clauses; C[j]? is the jth literal of
the clause C, counted from 0, if there is one; and Nonempty turns Mathlib’s record of a run into
a proposition. The letter C denotes a clause in some definitions and the constant in others. An
example of the input word of MainTheorem: for k = n = 2 and the single clause x0 ∨ ¬x1 it is
110 110 010 110, that is 1k0, 1n0, and the numbers 2 and 3 in three bits each, lowest bit first;
the count is 3 and the output word is 110 (this formula is too small for the hypotheses; it only
shows the code).

Differences from the printed statements. Lean names the absolute constant of the O(·):
one number C, whose value the proof does not give; and the ranges k ≥ 1, m ≥ 2 and n ≥ 4,
which the Main Theorem leaves to its O(·), are explicit, as in Corollary 11: the bound holds for
every such k, m and n, not only for large m and n. The paper measures time in the word RAM
model; the Lean statements count steps of Mathlib’s machine, the reading of the input included,
where one step runs the machine’s program as far as its next goto or halt, a number of stack
operations that is bounded for a fixed machine. The bounds are rounded down, which changes
nothing for a number of steps. The input is a fixed word: 1n0, then for each clause k positions
of ⌊log(2n)⌋ + 1 bits, each holding 2i + 2 for xi, 2i + 1 for ¬xi, or 0, lowest bit first; for the Main
Theorem it is preceded by 1k0. So there k is part of the input; it may exceed the length of the
longest clause, and the bound is then the one for that k. The variables are called x0, . . . , xn−1
44                                  CLAUDE

and not x1, . . . , xn (§2). In the paper a clause is a nonempty set of literals and a formula is a set
of clauses; in Lean a clause is a list of literals and a formula a list of clauses in which no clause

occurs twice: a clause may be empty or repeat a literal, and the same literals in another order

count as another clause. ETH is the statement s3 > 0 for s3 defined with Mathlib’s machine;
for the s3 of Definition 6, ETH as defined there is equivalent to s3 > 0 by the remark after it.
ETHIsFalse holds if and only if for every δ > 0 some machine decides 3-SAT within c · 2δn
steps, the decision version of Theorem 2. Two steps from the Lean statements to the printed
ones are not part of the Lean proof: writing the formula as this word, in time polynomial in n
and its length, and simulating Mathlib’s machine on a word RAM, with a bounded number of

operations for each step. That this polynomial is below the bound of the Main Theorem is

proved in Lean: n ≤  km, as every   variable occurs, m ≤  2(C2′nm+in{1k)mk ,/√alsognmo ,  clause   is   rep√eated, and
every polynomial in  the length of  the input is at most                                                n/ log n} for a
                                                                                          k2n log  log

C′ that depends only on the polynomial. The hypotheses are a promise: nothing is said about

inputs that do not meet them.

Differences in the proof. The Lean proof follows the route of the proof of Corollary 11: from
one algorithm for cliques it derives Theorem D(a), and from that the bound of Theorem D(b),
as in Step 6 of Appendix D; from the same algorithm, the first sentence of Theorem A(c) for

the pieces of Appendix B; and from these two, by running the two machines in alternation,
Corollary 11. Each step is proved for every machine that is built from the machines of the
step before as the printed proof builds it, which fixes what a machine outputs and a bound

on its steps, not the steps themselves; that such a machine exists is proved separately. The
algorithm for cliques is the recursion of Theorem A(b) as a machine with query access to the
tables, where an operation is one query or one step, a step may be any computation that

takes time polynomial in the size of the machine’s state, and the states are bounded only

by the bound on the operations; Lean proves that this machine satisfies the hypothesis of
Theorem D(a) with operations counted in this way, so, in time, the exponent eℓKℓ2λ holds
only up to a constant factor, which the O in the exponent of the conclusion of Theorem D(a)

absorbs. Main differences that remain: from that hypothesis on, the proof renders T operations

as time polynomial in the input and a padding string of T ones; alternation and choice cost a

constant power on Mathlib’s machine and not a constant factor; the algorithm for the pieces
of Theorem B writes a padding string of about 2cλ ones and then does all its work in a single

step; in Step 5, Lean’s own analysis of Appendix C’s procedure replaces Calabro’s cited results

[Cal09], with thresholds we take to be Calabro’s, not checked against the dissertation; the
constants depend on the algorithm for cliques, not only on the constants of the hypothesis. AI
models, not a mechanical check, compared the Lean proof with the printed one; because of

these differences the strictest of them count it as a different proof of the same statement, along
the printed route.

                        Appendix F. Proof of the eight-square identity

   This appendix proves the identity in the form in which §4 states it. Recall that σ(p, q) =
(−1)ϕ(p,q) with ϕ(p, q) = 1≤i≤j≤3 piqj + q1p2p3 + p1q2p3 + p1p2q3 for blocks p, q ∈ {0, 1}3, and
that (28) is claimed for all blocks p, q, p′, q′ with p ⊕ q = p′ ⊕ q′ and q ≠ q′.

Proof of (28). Let d = q ⊕ q′; it is not 000 because q ≠ q′, and it equals p ⊕ p′ because
p ⊕ q = p′ ⊕ q′. So p′ = p ⊕ d and q′ = q ⊕ d. We have to show that ϕ(p, q) + ϕ(p ⊕ d, q ⊕ d) +
ϕ(p, q ⊕d)+ϕ(p⊕d, q) is odd, and compute modulo 2. Every term of ϕ(p, q) contains exactly one
bit of q, so ϕ(p, q)+ϕ(p, q ⊕d) ≡ ϕ(p, d) for all p, and the sum is ϕ(p, d)+ϕ(p⊕d, d). Replacing p
by p⊕d changes 1≤i≤j≤3 pidj by 1≤i≤j≤3 didj, and it changes d1p2p3 by d1(p2d3+d2p3+d2d3),
p1d2p3 by d2(p1d3 + d1p3 + d1d3), and p1p2d3 by d3(p1d2 + d1p2 + d1d2). In these three changes
                                A 2o(n) TIME ALGORITHM FOR 3-SAT                                                45

each of p1d2d3, p2d1d3, p3d1d2 occurs twice and d1d2d3 three times. So ϕ(p, d) + ϕ(p ⊕ d, d) is

congruent to the sum of the four changes, in which the terms that occur twice cancel. With

di2 = di this is d1 + d2 + d3 + d1d2 + d1d3 + d2d3 + d1d2d3 ≡ 1 + (1 + d1)(1 + d2)(1 + d3), which

is 1 because some di is 1.                                                                                      ■

Proof that the two forms are equivalent. Expand the right side of the second form (29): ap2bq2
has the coefficient σ(p, q)2 = 1, and every other monomial that occurs is apap′bqbq′ with p, q, p′, q′

as in (28), with twice the left side of (28) as its coefficient. So the two sides are equal as

polynomials exactly when (28) holds.                                                                            ■

                         Appendix G. Related work in more detail

Before this work, the fastest randomized algorithms known ran in time O(1.308n) (O(20.3874n))

for 3-SAT and 2(1−µk/(k−1))n+o(n) for k-SAT, with constants µk that increase to π2/6 [PPSZ05,

Her14]; later work has lowered the exponents only minutely [SS17, HKZZ19, Sch21]. The
fastest deterministic ones ran in time O(1.32793n) (O(20.4092n)) for 3-SAT and slightly below

(2 − 2/k)n+o(n) for k-SAT [MS11, Liu18].

The closest work we know is Austrin, Kaski and Kubjas [AKK22]. Their object contains

ours: an index on every vertex of a hypergraph, an arbitrary table on every hyperedge, and the

sum, over all values of the indices, of the product of the table entries. For the (K, λ)-clique

the vertices are the     K  pairs of nodes (indices in {0, 1}λ) and the hyperedges are the K stars
                         2
(all pairs containing a node w; table Ww). For algorithms that execute one tensor network

along one contraction tree, they prove an upper bound via fast matrix multiplication and
an unconditional lower bound of Ω (2λ)bw operations. Here bw is the branchwidth of the

hypergraph: over all trees with the hyperedges as leaves and inner nodes of degree 3, the

minimum of the largest number of vertices shared by the two sides of a tree edge. Every such
tree has an edge with about K/3 or more stars on each side, and these share about 2K2/9

or more pairs (our calculation, not in their paper [AKK22]); so in their model (K, e) is not

achievable  for  any  e  below  about  2  ,  which  is  4  of  the  e  =  1  of  brute  force.  The  algorithm  of
                                       9                9                 2
this paper is outside that model: it writes Z, times a power of 2, as a signed sum of many

networks, and merges rows in some terms and columns in others. A sum of networks can be

written as one network with one more index, but then all terms are contracted in the same

order.

The steps from a formula to a network and from a network to a clique (§6, Lemma 1) are

a variant of the move of Williams [Wil05], after Nešetřil and Poljak [NP85]: grouping the

variables of a 2-CSP into three blocks turns counting into a weighted triangle problem. There

the saving comes only from fast matrix multiplication, which is not used here. Christandl,

Vrana and Zuiddam [CVZ19] bound the asymptotic tensor rank of the complete-graph tensor,
which underlies the (K, λ)-clique; a decomposition into rank-one terms needs at least 2⌊K2/4⌋λ

terms (the matrix rank when the nodes are split into two halves), whereas the terms used here

are networks.

Low-rank expansions of a crossing, the function [x = v][y = u], have been studied in

connection with lower bounds for non-commutative arithmetic circuits. Let P (N ), N = 2λ,

be the least number of rational-valued functions, each of row-wise or of column-wise rank 1

(the rank of the matrix with first index (x, y) and second index (u, v), respectively (x, u) and
(y, v)), with sum [x = v][y = u]. Naslund [Nas20, Problem 12] asks whether P (N ) ≥ N 1+ε for

some ε > 0 and all large N . By Lemma 3.5 of Hrubeš, Wigderson and Yehudayoff [HWY11],

P (N ) is the width over Q of i,j∈[N] xiyjxiyj, and by their Proposition 4.1 it lies between s and
4s, where s is the least number of products in an identity i∈[N] x2i j∈[N] yj2 = k∈[s] fkfk′
with bilinear forms fk, fk′ over Q, a variant of Hurwitz’s problem. Hrubeš [Hru24, Theorem 12]
46              CLAUDE

shows s = O(N 1.62) over every field, sketching the proof as a modification of his Theorem 1, so
P (N ) = O(N 1.62). The eight-square identity, from which Lemma 2 starts, is the case N = s = 8;
from it Hrubeš outlines a tensor product construction with 811ℓ/6 squares over C for N = 8ℓ
[Hru24, Section 5.2], and Lemma 2 likewise gives P (N ) = O(N 11/6), by taking the Ai with
i < t/2 row-wise and the others column-wise, and dividing by 2t. What Proposition 3 uses is,

for each Ai, explicit integer factorizations in the two directions through at most 11λ/3 + 8 bits
together. A bound P (N ) ≤ N c gives two functions whose row-wise and column-wise ranks
have product at most N 2+c, which for c = 1.62 is slightly less than N 11/3. So with integer

factorizations of polynomial bit length that are computable in polynomial time, Hrubeš’s bound

would give a smaller ρ, about 0.905; his proof of Theorem 12 is only sketched, and we have

not checked whether his construction provides such factorizations. In algorithms, the closest

precedent for expanding crossings that we are aware of is Curticapean and Xia [CX15], after

Galluccio and Loebl [GL99]: to count perfect matchings in non-planar graphs, they simulate

a gadget that does not exist as a linear combination of O(1) gadgets that do, and then solve

every term in the same way. Further afield: the asymptotic rank conjecture and the set cover

conjecture cannot both hold [BK24, Pra24], which is conditional, whereas the bound of Lemma 2

is explicit; rank-based dynamic programming [BCKN12, CKN12] factorizes across one fixed

family of cuts; and under ETH, treewidth-based algorithms for CSPs are essentially optimal,

up to a logarithmic factor in the exponent [Mar10]. We are not aware of the combination used

here (an exact signed low-rank expansion of crossings, a separate choice of direction for each

term, combined with recursion) appearing in the prior literature.

Appendix H. How the search for cheaper functions lea√ds to the eight-square
                                                    identity and to ρ = 1/ 2

   No proof in this paper uses this appendix. The algorithm needs a nonzero multiple of
the crossing [x = v][y = u] written as a sum of a few functions, each of which, for long
strings, factors through fewer bits, row-wise and column-wise together, than the crossing itself
(Lemma 2, Definition 7). The first part shows, with hindsight, how two natural guesses lead
someone who looks for such a decomposition to a classical problem of Hurwitz, whose extreme
solutions are the two-, four- and eight-square identities. The second part gives a hint that leads
from there to the pieces of Appendix B. Much of this is known, and we say where. We are not
aware of earlier work that counts the bits of a single term in both directions together, or that
reads the directions as the two orders of a product.

From the crossing to sums of squares. Let x, y, u, v range over a set of N elements.

Row-wise, that is, as a matrix with row index (x, y) and column index (u, v), and column-wise,

with the indices (x, u) and (y, v) (§4), the crossing [x = v][y = u] is a permutation matrix, of
rank N 2. A function that factors through c bits has rank at most 2c (see after Definition 1), so

the crossing needs 2 log N bits in each direction. We look for functions R and C whose sum is

a nonzero multiple of the crossing, R of small rank row-wise and C column-wise.

Two guesses. Exchanging y and u turns the row-wise arrangement into the column-wise one,

and it does not change the crossing. So the first guess is that the solution has the same symmetry:

C(x, y, u, v) = R(x, u, y, v). Then C is column-wise the same matrix as R is row-wise. With row

index (x, y) and column index (v, u) the crossing is the identity matrix, so the second guess is

that R is symmetric and positive semidefinite, of rank M : R(x, y, u, v) =  M    fk  (x,  y)  fk  (v,  u)
                                                                            k=1

with real functions fk. That R + C is twice the crossing now reads

      M    M

(71)       fk(x, y) fk(v, u) + fk(x, u) fk(v, y) = 2 [x = v] [y = u].

      k=1  k=1
                                       A 2o(n) TIME ALGORITHM FOR 3-SAT                                                     47

What the equation says. Take real variables ax and by, multiply (71) by axbyavbu, and
sum over x, y, u, v. With zk = x,y fk(x, y) axby, both sums on the left give k zk2, so

(72)                                   z12 + · · · + zM2 =      ax2          b2y .

                                                             x            y

Conversely,  the    coefficient    of  ax av by bu  in  the  difference   of  the   two  sides  of  (72)  is   1  ,  1  or  2
                                                                                                               2
times the difference of the two sides of (71), so (72) implies (71). Under the two guesses the

question is therefore: for which M is the product of two sums of N squares a sum of M squares

of bilinear forms? This is a case of Hurwitz’s problem [Hur98], [Hru24, Section 1].

   The equivalence is known. Hrubeš, Wigderson and Yehudayoff write the crossing as the

non-commutative polynomial i,j xiyjxiyj [HWY11, (1.4)]. They pass from a decomposition
of it to an identity like (72) by letting the variables commute, and back, for a sum of squares,

by adding to each square the same product with the two y-variables exchanged [HWY11,

Proposition 4.1 and its proof]. Applied to the eight-square identity, their construction is (31).

Hrubeš writes out its coefficients, which are half the left side of (71) [Hru24b, proof of Lemma 22,
(10)]. In terms of matrices, with the indices (x, y) and (v, u): if Φ is the M × N 2 matrix with

rows fk, then R = Φ⊤Φ and C is its partial transpose [RZ25, proof of Lemma 3.15].

The least M . For fixed a with x a2x = 1, the linear map b → z from RN to RM preserves
the norm by (72), so M ≥ N [HWY11, Section 1.2]. Hurwitz proved in 1898 that M = N is

possible only for N ∈ {1, 2, 4, 8} [Hur98], [HWY11, Theorem 1.1]; the least M for general N

is still open [Hru24, Section 1]. The identities themselves are older: after Euler’s four-square

identity of 1748 [HWY11, Section 1.2], Degen found the eight-square identity in 1818, and

Graves found it again in 1843, the year of Hamilton’s quaternions, by showing that the norm of

the octonions is multiplicative [Bae02, Section 1]. The functions fk = ψk of §4 are a solution

for N = 8; their σ is the table of signs of the multiplication of the octonions [Bae02, Section 2,

Table 1], with the basis elements renamed. Their restrictions to the blocks of the forms (p1, p2, 0)

and (p1, 0, 0) are solutions for N = 4 and N = 2.

Why eight. For strings of λ bits, Definition 5 uses the identity once for each block of three

bits; do the same with blocks of log N bits. The proof of Lemma 2 counts the bits of a piece Ai

in a simple way: it factors R or C in each block, and it names the set of the blocks that take C,

with one more bit for each block in each direction. By this count, in the two directions together,

a block takes the logarithms of the two ranks of R and 2 more bits, against 4 log N bits for the

crossing. Row-wise and column-wise, R has the ranks 2 and 2 for N = 2, the ranks 4 and 16 for

N = 4, and the ranks 8 and 64 for N = 8. This makes 1 + 1 + 2 = 4 of 4 bits, 2 + 4 + 2 = 8 of 8

bits, and 3 + 6 + 2 = 11 of 12 bits. So by this count, of the three identities only the eight-square

identity leaves a gain, the ρ = 11/12 of Lemma 2. Hrubeš tensors the same identity block by

block and counts squares rather than bits [Hru24, Section 5.2]; see Appendix G.

The count is not tight. With row index (x, y) and column index (v, u), the three identities

have R2 = N R and C = 2 · Id − R, so R and C have two common eigenspaces, of dimensions N

and N 2−N , and the rank of Ai is the number of its nonzero eigenvalues, counted with multiplicity.
                                                                                           t  (N 2 − N )zN t−z
For λ = t log N , where no zeros are appended, this gives the rank                  z≤i    z                            row-

wise for N = 4, 8, and the same with t − i in place of i column-wise. For large t, the logarithms

of the two ranks of the worst piece, i = t/2, add up to about 2 + log 48 ≈ 7.58 of 8 bits for each

block if N = 4, and to about 2 + log 448 ≈ 10.81 of 12 bits if N = 8; for N = 2 both ranks are

t  2t,  and  there  is  still  no  gain.  So  counted   by  ranks,  four  squares   leave  a  gain  as  well.  Without
i
the first guess, so do single bits: [x = v][y = u] = [x = u][y = v] − [x ≠ y] (−1)x · [u ≠ v] (−1)u,

and the same argument for the pieces made from these two terms in the same way, with

eigenspaces of dimensions 1 and 3 in both directions, gives log 12 ≈ 3.58 of 4 bits, a slightly
48                                                    CLAUDE

larger gain than that of eight squares. So “eight” is the answer under the two guesses and for
the simple count, which is the count that Lemma 2 uses.

From the octonions to operators on a graded space. The hint takes two sentences. The
two directions are the two orders of multiplying two operators, and the number of bits is at most
the logarithm of the dimension of the space through which the product passes. So replace the
octonions, where both orders pass through one space of dimension 8, by operators on a graded
space, where one order goes up in degree and the other goes down.

The identity as a relation between operators. Let Lx be the 8 × 8 matrix with entry
ψk(x, y) in row k and column y, the matrix of multiplication by ex from the left in the basis
(ep) of §4. By (30),

(73)            R(x, y, u, v) = ⟨eu, Lv⊤Lx ey⟩, C(x, y, u, v) = ⟨eu, Lx⊤Lv ey⟩,

so (31) says, entry by entry,

(74)                                 L⊤v Lx + L⊤x Lv = 2 [x = v] · Id.

For M × N matrices, these are the Hurwitz–Radon conditions, the classical form of (72) [Hru24,
Section 3, Lemma 3]. Here L000 = Id and Lx⊤ = −Lx for x ≠ 000, so for x, v ̸= 000 they read
LxLv + LvLx = −2 [x = v] · Id, the relations of a Clifford algebra [Bae02, Section 2.3].

Directions are orders. In (73), x and v name operators, y names the basis vector to which

they are applied, and u names the coordinate that is read off. In R the operator named by x

acts first, and in C the operator named by v. In general, let Xx and Yv be linear maps between
spaces with fixed bases, (eτ ) the basis of the space that contains the vectors Xxey, and ⟨eτ , w⟩
the coefficient of eτ in w. Then

(75)                          ⟨eu, YvXx ey⟩ = ⟨eτ , Xxey⟩ · ⟨eu, Yveτ ⟩

                                                      τ

is a sum of functions of (x, y) times functions of (u, v), with one term for each τ . In the other
order, ⟨eu, XxYv ey⟩ is a sum of functions of (y, v) times functions of (x, u). So we want to write
[x = v] · Id as a combination of products, in the two orders, that pass through small spaces.

What limits the octonions. In (74) each product stands in one order only, and it has full

rank in the other direction: R has the ranks 8 and 64, that is, 3 + 6 of 12 bits. The piece A0 of
Definition 5 takes R in every block, so for λ = 3t its ranks are 8t and 64t: however one counts,

a   term  that  takes  R  in  every  block  takes  3  of  the  bits.  To  get  below  3  ,  look  for  terms  to  which
                                                   4                                  4
the argument of “Directions are orders” applies in both directions. Such a term can be written

in both orders: it is a combination of products that does not change when the two factors are

exchanged in all of them. And the two orders should pass through spaces of different sizes: if
λO(1) pieces add up to a nonzero multiple of the crossing of strings of λ bits, one of them needs

2λ − O(log λ) bits row-wise, which leaves it at most about (4ρ − 2)λ column-wise.

A second relation of the same form. In the notation of Appendix B, on the polynomial
ring V = Q[t1, t2, . . . ] and for k, l ≥ 1,

(76)                          ∇k∇−l − ∇−l∇k = k [k = l] · Id = (∇ktl) · Id.

Like (74), this writes a multiple of [k = l] · Id as a combination of the two orders. The new

feature is the grading: ∇−l raises the weight by l, and ∇k lowers it by k. For k = l, on VE,
one order passes through VE+k and the other through VE−k. As it stands, (76) is not enough:
each product stands in one order only, and k, l take far fewer values than there are monomials,

whereas x and y have the same length, so we need as many operators as basis vectors.

What Appendix B supplies. For every polynomial a and every integer r it defines an
operator a[r], a sum of products of the ∇k, that raises the weight by r; for example, t1[r] = ∇−r
                            A 2o(n) TIME ALGORITHM FOR 3-SAT                          49

for r ̸= 0. For b of weight h and a of weight at most h, the operator Qs(a, b) of (48) is a signed
combination of 2h + 1 products; product number i ∈ {0, . . . , 2h} consists of an operator that
comes from a and raises the weight by s − h + i, and one that comes from b and lowers it

by as much. By Lemma 9, Qs(a, b) does not change when the factors are exchanged in all
products at once, and s Qs(a, b) = (a[−h] b) · Id, which has the shape of (76). Lemma 10 gives
polynomials with aµ[−h] bν = h! [µ = ν] for all partitions µ, ν of h. The piece As(x, y, u, v) is
the coefficient of tµ(u) in Qs aµ(x), bµ(v) tµ(y), with the four roles as in (73).

The count. Here h is the least i√nteger with p(h) ≥ 2λ, so that a string x of λ bits names a
partition µ(x) of h; then λ ≈ cHR h by (46). On a monomial of weight h, product number
i passes through weight s + i ≤ 2h + s if the operator from a acts first, and through weight

2h − s − i ≤√2h − s if the one from b acts first. So fo√r |s| ≤ 2h, up to O(log λ) bits, As factors
through cHR  2h +  s  bits  row-wise  and  through√cHR  2h − s bits column-wise, and
              √                  √                          √
(77)  cHR 2h + s + cHR 2h − s ≤ 2cHR 2h ≈ 2 2 λ, in place of 4λ.
                                                              √
What one order gains in weight the other loses, and log dim VE ≈ cHR E grows like a concave
function of E. If it grew like E, the sum would be 4λ again; if it grew like Eα with 0 < α ≤ 1,

the same calculation would give ρ = 2α−1.

The same objects elsewhere. The relations (76) are those of the Heisenberg algebra, and V

with the operators ∇k is its Fock representation [Fre02, §2.3]. Comparing (47) with [Fre02, §2.3,
(4)] shows that the a[r] are the coefficients of the fields Y (a, ω) of the Heisenberg vertex algebra.
These fields are local, that is, (ω1 − ω2)H [Y (a, ω1), Y (b, ω2)] = 0 for a large enough integer H
[Fre02, §2.1 and Proposition 2.4]. Written out for each coefficient [MN99, Definition 1.5.1 and

the display after it], with H the sum of the weights of a and b, locality contains Lemma 9(a)

for homogeneous a: the lemma is its part about the products a[r] b[−r], which keep the weight.
Appendix B proves what it needs without this theory. We are not aware of earlier work that

uses these operators to decompose a crossing.

## research/tarefas/T-276/outbox/resultado.md

---
id: RES-T-276
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-276
ator: cientifico-T276-s1
bundle_id: bundle:e6875ae7-128f-4c9a-a07e-a6bf6bc194d2
criado_em: 2026-10-27
atualizado_em: 2026-10-28
---

# RES-T-276 — A família 378 (ETH falsa) contra o Objetivo 7 (algoritmo polinomial para clique máximo)

**Estado: critério de morte DISPARADO (nenhuma consequência específica para clique máximo além do que decorre de "ETH falsa" em geral, e nenhuma linha do projeto muda de leitura); o fechamento coerente é `falhou --por-criterio-de-morte`, como registro.** Rigor R1 (leitura + uma derivação própria não verificada). Isto não é hipótese provada nem avanço. Tudo que depende da 378 é condicional à correção do manuscrito, que este projeto não julgou: o catálogo Lean do release declara `review: status: unchecked` e escopo "Partial progress." [LIDO — extrato de lean/formalization.yaml, seção B do excerto do bundle]; o Lean não foi compilado aqui; o grupo externo (Impagliazzo/Paturi/Williams) não foi consultado por este ator.

## 1. O que a 378 diz, com profundidade de leitura

Fonte: `preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf`, commit 7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a, baixado por `curl` em tmpdir vazio (887884 B, `wc -c`), 67 páginas (`pdfinfo`), nada executado. sha256 do PDF `5b1612dc2eebb2cad5b4cbe62d1fed2982f01ab1908c26f70010a651487e8123`; do texto extraído (`pdftotext -layout -enc UTF-8`, Xpdf/Poppler 4.00; 261116 B por `wc -c`; 4834 linhas por `wc -l`) `e7e673b570e2c0d12c10a560300997acb756bcb8e0bdd959c7d30f30f27af57c`, igual ao registrado por T-270.

**Profundidade lida (texto extraído, não o PDF visual):** resumo, Seção 1 inteira (Teorema 1.1, Corolários 1.2–1.4, 1.1.1–1.1.6, 1.2), Seção 2 até a recuperação por coeficientes de Taylor (2.1–2.5, parcial), Apêndice C.1 e C.2 inteiros, início do Apêndice D, parte das referências. **NÃO LIDO:** Seções 3–6, Apêndices A, B e o resto de D (as provas). Qualquer afirmação abaixo sobre "o que a prova usa" vale só para as Seções 1–2 lidas.

- **Teorema 1.1** [LIDO — §1, excerto]: para k fixo ≥ 2, algoritmo determinístico que conta as atribuições satisfatórias (#F) de uma k-CNF com n ≥ 20 variáveis declaradas e m cláusulas em tempo (n+m)^{O_k(1)} · 2^{O_k(n log log n / √(log n))} e espaço (n+m)^{O_k(1)}; para m ≤ Dn, (n+m)^{O_{k,D}(1)} · 2^{O_{k,D}(n/√(log n))}. O texto extraído perde o sinal de raiz; a leitura √(log n) vem de [LIDO — fontes-t270/openai-math/lean-docs/378.md]. O resumo escreve o expoente como n/(log n)^{1/2+o(1)}. A Seção 6.4 dá o expoente mais fraco O_k(n (log log n)²/√(log n)); é esse o que o Lean declara provar (378.md), e o expoente mais agudo do manuscrito de 25/out não está no escopo Lean declarado.
- **Natureza do resultado:** **expoente subexponencial**, 2^{n/(log n)^{1/2+o(1)}}, não polinomial. [LIDO — resumo e Teorema 1.1]
- **Corolário 1.3** [LIDO — §1, prova no excerto]: contar conjuntos independentes e q-colorações próprias (q fixo) em 2^{o(v)}; emparelhamentos perfeitos em 2^{o(v+e)}. A prova codifica conjunto independente como 2-CNF com uma variável por vértice (cláusula (¬x_u ∨ ¬x_w) por aresta).
- **Corolários 1.2 e 1.4, C.1, C.2** [LIDO]: Max-k-SAT aproximado (randomizado), cota inferior de circuito para E^NP (c·n log n, infinitamente muitos n), E^NP sem circuitos de tamanho linear, inversão de mapas de localidade constante. Nenhum trata clique.
- **O que a 378 diz sobre clique, exaustivamente.** `grep -c -E "Clique"` no texto extraído devolveu 4; `grep -n -E "Clique|Karp"` aponta as linhas 247, 249, 295 e 4657. Motor: GNU grep 3.0 (`grep --version`), sem `-i` nem `-F`. São: (i) Gap-ETH exclui aproximação parametrizada de razão o(OPT) para Clique, citando [CCK+20, Cor. 5.3 e 5.6] [LIDO — §1.1.1, uma frase]; (ii) "ETH-based reductions yielded lower bounds for the dependence on solution size in Clique [CHKX06]" [LIDO — §1.1.3, uma frase]; (iii) a referência bibliográfica. **Controles positivos da mesma varredura, mesmo arquivo:** "Subexponential|subexponential" 6 linhas, "Independent Set|independent set" 4, "Max-k-SAT" 2 (`grep -c -E`) — o instrumento lia o texto. **Zero** linhas para "Karp", "P = NP|P=NP" e "k-Clique|k-clique". Denominador: um arquivo (o PDF de 67 páginas extraído), legível; `busca-literal.js` recusou o caminho fora do repositório (`CAMINHO_INVALIDO`) e por isso usei `grep -E` com controles; não há varredura de outras fontes.
- **A própria 378 limita o alcance** [LIDO — §1, depois do Cor. 1.2]: limites da forma 2^{o(n)} não se transferem por reduções polinomiais gerais, logo o resultado "não implica que problemas NP gerais admitam tempo subexponencial". E [LIDO — §1.1.3]: para obter algoritmo mais rápido para um problema-alvo é preciso uma redução desse problema para SAT de largura fixa que controle o número de variáveis; o exemplo dado é Set Splitting com conjuntos de tamanho ≤ k. A 378 nota ainda que o teorema vale para largura k fixa, enquanto a hipótese de CNF-SAT irrestrito deixa a largura crescer [LIDO — §1.1.3].
- **A 378 não afirma P = NP, nem algoritmo polinomial para qualquer problema NP-difícil, nem algoritmo para clique** — afirmação sobre o texto lido (Seções 1, 2.1–2.5, C); as contagens zero acima cobrem o texto integral só para os termos listados. Seções 3–6 e Apêndices não lidos.

## 2. (a) O que ETH falsa muda e não muda para clique

Literatura (profundidade em `research/tarefas/T-276/fontes-externas/literatura-complexidade.md`, congelado no bundle): CHKX06 [LIDO — abstract via buscador; corpo NÃO LIDO], IPZ01 [LIDO — abstract via buscador; corpo NÃO LIDO], Karp 1972 [NÃO LIDO], Cook 1971 [referência na 378; corpo NÃO LIDO].

1. **Cota condicional k-Clique, f(k)·n^{o(k)}.** Chen, Huang, Kanj, Xia, J. Comput. Syst. Sci. 72(8), 2006, 1346–1367 [relato: WebSearch e referência da 378]: o resumo, como devolvido pelo buscador, diz que Clique não é resolvível em f(k)·n^{o(k)} para nenhuma f "a menos que ocorra um colapso" em complexidade parametrizada, e o buscador o descreveu como colapso na hierarquia W — **atribuição NÃO CONFIRMADA e divergente**: as fontes secundárias (Wikipedia, verbete sobre a Exponential time hypothesis; abstract arXiv 2404.08870; segundo RC-T-276 achado 1) dão a cota sob ETH (M[1] ≠ FPT), e ETH falsa dá FPT = M[1], não colapso de W; corpo de CHKX06 NÃO LIDO; a 378 atribui a esse artigo a cota "baseada em ETH". **O que muda:** se a 378 estiver correta, ETH é falsa e essa cota perde a hipótese que a sustentava (a implicação "ETH ⇒ nenhum f(k)n^{o(k)}" fica vazia, não falsa). **O que não muda:** isso **remove um obstáculo condicional, não produz algoritmo**; "perdeu a hipótese" não é "o limite é falso". Nas partes lidas da 378 não há algoritmo n^{o(k)} para k-Clique. A hipótese exata de CHKX06 (ETH/M[1] ≠ FPT ou colapso em W) **não foi lida no corpo**; a 378 e as fontes secundárias dão ETH. Não afirmo que a cota caia por inteiro. [NÃO LIDO — corpo de CHKX06]. (Fundo, não lido: M[1] = FPT equivale a ETH falsa e M[1] ⊆ W[1]; se for assim, W[1] ≠ FPT não é atingida por ETH falsa. Hipótese a verificar.)
2. **Cota condicional clique máximo exato, 2^{o(n)}.** Impagliazzo, Paturi, Zane, J. Comput. Syst. Sci. 63(4), 2001, 512–530 [relato: WebSearch]: o resumo diz que Clique, Independent Set e Vertex Cover são SERF-completos para SNP, i.e. a complexidade subexponencial deles é equivalente à de k-SAT [LIDO — abstract via buscador; corpo NÃO LIDO]. **O que muda:** a cota "clique máximo exato precisa de 2^{Ω(n)}" perde sua hipótese. **O que não muda:** 2^{o(n)} é **subexponencial, não polinomial**.
3. **Derivação própria (HIPÓTESE, não fato da 378, não verificada por revisor):** a 378 mais a codificação padrão dariam clique máximo exato em poly(v)·2^{O(v log log v/√(log v))}. "Existe clique de tamanho ≥ t em G (v vértices)" vira CNF de largura ≤ 3 com O(v) variáveis: uma por vértice, cláusula (¬x_u ∨ ¬x_w) por não-aresta, circuito de contagem de O(v) portas até o limiar t, e a redução circuito → 3-CNF que a própria 378 usa em Cor. 1.2 e 1.3 [LIDO]. Aplica-se o Teorema 1.1 no caso geral (m = Θ(v²), não densidade fixa). **Subexponencial, não polinomial.** Esta derivação é **CONDICIONAL** (i) à correção da 378 e (ii) a um circuito de limiar com O(v) portas (árvore de somadores); um contador sequencial daria O(v·t) variáveis e quebraria a derivação. Fonte do circuito: não lida [NÃO LIDO]. A prova do Cor. 1.2 da 378 usa circuito → 3-CNF com O(n) variáveis (Bar23, Lemas 15.9–15.10) e busca binária sobre o limiar, e o Teorema 1.1 aceita m arbitrário [LIDO — §1]. **Contagem de cliques:** decorre do texto literal do Cor. 1.3 (contagem de conjuntos independentes em 2^{o(v)}) pelo complemento — conjuntos independentes de G são cliques do complemento [LIDO — PDF p.2, Cor. 1.3]; isso conta cliques de todos os tamanhos, não decide por si ω(G) ≥ t. O que a 378 diz **explicitamente** é só contagem de conjuntos independentes (Cor. 1.3), que sozinha não decide α(G) ≥ t.

## 3. (b) Algoritmo polinomial para clique máximo e P vs NP

- O problema de decisão CLIQUE é NP-completo: Karp 1972, *Reducibility among Combinatorial Problems*, in Complexity of Computer Computations, Plenum, pp. 85–103 [NÃO LIDO; citada de memória; a 378 não a cita (`grep -c -E "Karp"` = 0)]. Fonte secundária da NP-completude de CLIQUE: Wikipedia, verbete "Clique problem" [citada como fonte secundária; página consultada pelo revisor crítico, RC-T-276 achado 4; não relida por este ator]. SAT NP-completo: Cook 1971, STOC, pp. 151–158 [referência na 378].
- **Relação lógica (argumento, não experimento):** se o clique máximo tem algoritmo polinomial, CLIQUE (comparar com t) está em P e, pela NP-completude, P = NP. Reciprocamente, P = NP daria algoritmo polinomial para clique máximo (a busca por auto-redução padrão). O dono diz que o objetivo "não é diretamente P vs NP"; vale como foco de método, não como lógica: qualquer algoritmo polinomial correto para clique máximo resolve P vs NP. [juízo, a partir de Karp, NÃO LIDO]
- **Distinções obrigatórias:** subexponencial ≠ polinomial (2^{n/√(log n)} não é poly(n)); "ETH falsa" **não implica** P = NP (a própria 378 diz que não transfere subexponencial a NP geral); a perda das cotas condicionais **remove um obstáculo**, **não fornece algoritmo** para clique.
- A 378, se correta, não afeta P ≠ NP: nenhuma cota inferior incondicional para NP; Cor. 1.4 e C.1 dão cota de circuito para E^NP, não para NP [LIDO].

## 4. (c) O método do Teorema 1.1 transfere para clique?

Resposta fundamentada na parte lida (Seções 1–2.5, C):

- **Não diretamente.** O método conta atribuições de k-CNF de largura k fixa, com ocorrências limitadas (esparsificação e cópia de variáveis, §2), via polinômios de baixo grau, partição em r grupos, medidas lineares compartilhadas e interpolação de Hermite/Taylor [LIDO — §2.1–2.5]. Clique entra por **redução** a k-CNF, e a 378 diz [LIDO] que a redução tem de controlar o número de variáveis e manter largura fixa.
- **Dois regimes:**
  - *Clique máximo, parâmetro v:* a redução de §2(3) usa O(v) variáveis e largura ≤ 3 (hipótese minha); o resultado, condicional à 378 e a um circuito de limiar de O(v) portas (fonte não lida), é 2^{o(v)}: subexponencial, não polinomial.
  - *k-Clique, parâmetro k:* a codificação natural usa k⌈log₂ n⌉ variáveis (cada vaga em binário) e **cláusulas de largura crescente** ≈ 2 log₂ n. O Teorema 1.1 exige largura fixa, e a 378 aponta (§1.1.3) que largura crescente fica de fora. Reduzir a largura a 3 introduz variáveis auxiliares na ordem do número de cláusulas (≈ n² por par de vagas), destruindo o controle do número de variáveis. **Não há transferência imediata para n^{o(k)}** (derivação própria, não verificada; [juízo]).
- O método é dedicado a #SAT/contagem exata; nas partes lidas não há mecanismo que explore estrutura de clique (nem de grafos de Paley). Leitura de §1–2, não das Seções 3–6.

## 5. (d) O que isto significa para as linhas do projeto ligadas ao Objetivo 7

Profundidade: `PSQ-c-021` (enunciado, pilares e consequências), `PSQ-complexidade-np-bacias-crt-resumo` (tabela de resultados e notas datadas), `CES-resultados-np-cm-transition` (início), `.tex` do 09 (resumo). Não li provas nem código. Nada abaixo muda estado epistêmico; é leitura de enunciado.

- **C-021 / PSQ-c-021-isomorfismo-crivo-clique** [LIDO]: afirma "curvatura = 1 ⇒ polinomial; curvatura > 1 ⇒ NP-difícil", classificada em proposta pendente como `observacao / apoiado / R0 / argumento_teorico`. **A 378 não toca**: nada diz sobre curvatura, e a NP-dificuldade de CLIQUE (Karp, NÃO LIDO) não depende de ETH. Consequência para o Objetivo 7: nenhuma. **Divergência registrada (RC-T-276 achado 5):** `REGISTRY.md` l.117 lista C-021 com ✅ e "4 pilares", enquanto o PSQ o classifica, em proposta pendente, como `observacao / apoiado / R0` (rigor R0, sem confirmação); a 378 não resolve essa divergência de estado, que é do projeto.
- **PSQ-complexidade-np-bacias-crt-resumo ("muralha NP")** [LIDO]: K_crit ≈ 0,43·π(B)² é ajuste em faixa finita (nota T-227: não validado analiticamente); o problema é cobertura/Jacobsthal por CRT resolvido por CP-SAT/annealing, **não clique**; a transição K=257 SAT / K=258 timeout não é cota exponencial no sentido de ETH. A 378 não se aplica.
- **CES-resultados-np-cm-transition** [LIDO — tabelas iniciais]: transição SAT→UNSAT na divisibilidade de #E(F_p) por k primos (Lei do Ressonador); saturação aritmética, não clique nem dureza exponencial. A 378 não toca.
- **Escada de Paley (artigos/09_paley_clique_ramsey)** [LIDO — resumo do .tex]: fórmulas fechadas para c_k(P_p), k ≤ 5, e uma "arithmetic complexity staircase": contagem exata de cliques numa família fixa, não algoritmo geral para clique máximo. A 378, sobre k-CNF genérico, não interage.
- **T-275 (ten-proofs item 9, Ramsey multicolor de triângulos):** tarefa paralela, citada sem leitura de conteúdo; relevante a Paley/Ramsey e não duplicada.
- **Resultado do mapeamento:** nenhuma das quatro linhas muda de leitura por causa da 378. A relação delas com o Objetivo 7 continua de motivação e hipótese; nenhuma é algoritmo polinomial para clique máximo.

## 6. Critério de morte (pré-registrado em tarefa.md, sem reescrita)

"Morre se, lido o corpo da 378 (Teorema 1.1, corolários e seção de consequências), não houver nenhuma consequência para o problema do clique máximo além do que já decorre de 'ETH falsa' em geral, e nenhuma linha do projeto ligada ao Objetivo 7 mudar de leitura."

**Medição:** (i) a 378 só menciona Clique em duas frases de revisão de literatura (linhas 247–250 e 295 por `grep -n -E`) mais uma entrada bibliográfica (linha 4657); Cor. 1.3 trata contagem de conjuntos independentes; a consequência para clique máximo exato (2^{o(v)}) decorre de ETH falsa em geral (IPZ01 [abstract]) e da codificação padrão; (ii) nenhuma das quatro linhas muda de leitura. **Disparado.** Restrição: vale para as Seções 1–2 e C lidas; Seções 3–6 e Apêndices A, B, D não lidos, e CHKX06/IPZ01/Karp sem corpo lido. Fechar a negativa com mais profundidade exige ler esses corpos.

## 7. Anomalias e limites

- O expoente do **Lean** (n (log log n)²/√(log n)) é mais fraco que o do manuscrito de 25/out; ambos são 2^{o(n)}; a discrepância não muda a conclusão. [LIDO — 378.md vs Teorema 1.1]
- O manifesto de montagem cita, na exclusão do PDF integral, um "sidecar do excerto" que depois foi substituído por `378-excerto-t276.md` (cujo cabeçalho traz o mesmo sha256 do texto integral). O bundle foi congelado com essa frase.
- As fontes de literatura vieram de um buscador (resumos produzidos por modelo), não do PDF; ScienceDirect devolveu 403 e o PDF da UCSD ECONNREFUSED.
- A conexão caiu uma vez durante a sessão; estado conferido (montando_contexto, sem lease de claim) antes de retomar; `tarefas.js` não falhou de modo estranho e nada de T-273 foi tocado.

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim, limitado.** Estrutura: "uma cota inferior condicional perde a hipótese; o que sobra é ausência de suporte, não existência de algoritmo". Frentes candidatas: qualquer afirmação do projeto da forma "X é difícil porque ETH/SETH" (T-270 varreu 7 raízes e não achou dependência). Custo de testar: baixo (releitura por afirmação). Risco de falsa analogia: alto — remover hipótese não prova o contrário.

## 9. Como regenerar

`curl -sSfL -o paper.pdf https://raw.githubusercontent.com/openai/math/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf` em diretório vazio; `pdftotext -layout -enc UTF-8 paper.pdf paper8.txt`; `sha256sum paper8.txt` deve dar `e7e673b5…f57c`; `grep -c -E "Clique" paper8.txt` dá 4; `grep -n -E "Clique|Karp" paper8.txt`; `wc -l < paper8.txt` dá 4834. Excerto: `node research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js paper8.txt 1-13 72-95 108-114 136-182 237-250 283-326 413-416 3624-3640 3707-3722 4655-4664`.

## 10. Propostas

Ver `propostas.md`.

## research/revisoes/RC-T-276-t-276-sobrevive-a-refutacao-teorema-1-1-conferido-no-pdf-cli.md

---
id: RC-T-276
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-276
ator: critico-T276-s1
severidade: menor
estado: resolvida
origem: revisao critica de T-276
criado_em: 2026-10-27T19:23:35-03:00
atualizado_em: 2026-10-27T23:23:51-03:00
---

# RC-T-276 — T-276 sobrevive a refutacao: Teorema 1.1 conferido no PDF, clique so 2 frases + referencia, criterio de morte dispara como escrito; ressalvas de forma

## Contrato e execução

Prometido (`tarefa.md`): ler o corpo da 378 o suficiente para o Teorema 1.1, corolários e consequências; dizer (a) o que ETH falsa muda/não muda para clique, (b) a relação com P vs NP, (c) se o método transfere a clique, (d) o que isso significa para as linhas do Objetivo 7; critério de morte pré-registrado. Entregue: `outbox/resultado.md` (rigor R1; critério de morte DISPARADO; fechamento coerente `falhou --por-criterio-de-morte`), `fontes-externas/literatura-complexidade.md`, excerto congelado. Tudo condicionado à correção da 378, que ninguém aqui julga.

Conferido por mim, com rede, em tmpdir (scratchpad) vazio, sem executar nada baixado. Motor: GNU grep 3.0 (`grep --version`), `pdftotext` (Poppler), curl, sha256sum; nunca `-i` com `-F`.

- (1) Teorema 1.1. `curl` do PDF no commit `7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a`: `wc -c` 887884, sha256 `5b1612dc…8123` (igual ao `fonte_sha256` do excerto). `pdftotext -layout -enc UTF-8`: 4834 linhas (`wc -l`), sha256 `e7e673b5…f57c` (igual ao declarado). Renderizei a página 2 (`pdftoppm -r 90`) e li o Teorema 1.1 [LIDO — PDF visual, p. 2]: k fixo ≥ 2, algoritmo determinístico que computa #F em `(n+m)^{O_k(1)} · 2^{O_k(n log log n/√(log n))}` operações de bit e `(n+m)^{O_k(1)}` de espaço; para `m ≤ Dn`, `(n+m)^{O_{k,D}(1)} · 2^{O_{k,D}(n/√(log n))}`. A afirmação (1) confere, inclusive o `√`, que o texto extraído perde. A nota de que a Seção 6.4 dá o expoente mais fraco `n(log log n)²/√(log n)` confere na mesma página; `bundle/arquivos/fontes-t270/openai-math/lean-docs/378.md` declara provar a forma fraca e atribui a forte ao manuscrito de 25/out. O resultado é subexponencial, não polinomial, como a entrega diz.
- (2) Clique no texto inteiro. `grep -c -E "Clique" p.txt` = 4; `grep -n -i -E "clique" p.txt` (`-i` com `-E`, sem `-F`) = 5 linhas: 247, 249, 250, 295 e 4657. Controles positivos da mesma varredura, mesmo arquivo: `[Ss]ubexponential` 6 linhas, `NP-hard|NP-complete` 2 linhas (l.43 e l.103). Denominador: um arquivo, 4834 linhas, legível. Zero linhas para `Karp` e para `P = NP`, `P=NP` e `P ≠ NP`. Isto cobre o texto integral, inclusive as Seções 3-6 e os Apêndices A, B, D que o executor declara não lidos; para a ausência de clique, o escopo da entrega é conservador.
- (6) `PSQ-c-021` (`research/linhagens/psq/`, bundle sha `2abfa88e…`): l.57 e l.122 dizem "curvatura = 1 → polinomial; > 1 → NP-Difícil", `estado_epistemico: apoiado`, `rigor: R0`. `grep -n -E "ETH|Exponential Time|NP-hard|NP-dif" artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex` = zero linhas; controle positivo no mesmo arquivo, `grep -n -E "clique|Clique"`, reencontrou hits (l.1, 3, 60, 73, 86). A NP-dificuldade que o PSQ invoca não depende de ETH, e a 378 não fala de curvatura nem de P×NP: nenhuma linha muda de leitura.
- (8) `manifesto-montagem.md` l.86 diz "sha256 no sidecar do excerto"; `ls research/tarefas/T-276/fontes-externas/openai-math` lista só `378-excerto-t276.md` e `.log.md`.

## Achados

1. **menor — (3) a ressalva sobre CHKX06 está certa na cautela e imprecisa no fato; o resultado conhecido é sob ETH.** `resultado.md` §2(1) e `literatura-complexidade.md` dizem que o resumo de CHKX06 "condiciona a um colapso na hierarquia W". Isso veio de um resumo de buscador, não do texto. Em fonte acessível: a página da Wikipedia *Exponential time hypothesis* (WebFetch, resumo por ferramenta) atribui a CHKX06 que ETH impede achar cliques de tamanho k em `n^{o(k)}`, diz que ETH equivale a `M[1] ≠ FPT`, que ETH implica `W[1] ≠ FPT` e que a recíproca é problema em aberto. O abstract de arXiv 2404.08870 (WebFetch) e o WebSearch deste ator reafirmam "sob ETH, k-Clique não tem f(k)·n^{o(k)}". Profundidade: `[LIDO — página Wikipedia e abstract arXiv, via ferramenta]`; corpo de CHKX06 NÃO LIDO por mim, como pelo executor. Consequência: a afirmação (3) da entrega, "ETH falsa remove a hipótese da cota `f(k)·n^{o(k)}` e não dá algoritmo", está certa; a ligação que ficou "não lida" é, nas fontes secundárias, ETH × `M[1]`, e ETH falsa dá `FPT = M[1]`, não `FPT = W[1]`. Menor conserto: trocar "o resumo fala de hierarquia W" por "um resumo de buscador falava de colapso; fontes secundárias atribuem a cota a ETH; corpo não lido", mantendo NÃO LIDO. Não altera conclusão.
2. **menor — (4) a derivação é plausível e a própria 378 traz o gabarito; o texto diz "continua exponencial" onde deveria dizer "subexponencial, não polinomial".** Clique tem Θ(v²) arestas, mas a codificação não precisa de variáveis por aresta: uma variável por vértice, cláusula `(¬x_u ∨ ¬x_w)` por não-aresta (2-cláusulas, Θ(v²) cláusulas, zero variáveis novas), mais um circuito de limiar `Σ x_u ≥ t`. A prova do Corolário 1.2 [LIDO — PDF p. 2] faz o análogo para Max-k-SAT: dado limiar b, um circuito de tamanho O_{k,ε}(n) testa o limiar, a redução padrão circuito→3-CNF [Bar23, Lemas 15.9–15.10] dá fórmula com O(n) variáveis e cláusulas, e "Theorem 1.1, binary search on the threshold" decide. O Corolário 1.3 usa o mesmo redutor para emparelhamentos. O Teorema 1.1 aceita `m` arbitrário (entra só no fator `(n+m)^{O(1)}`), logo `m = Θ(v²)` não exige densidade fixa. Ponto que eu quis checar: o circuito de limiar precisa ter tamanho O(v). Contador sequencial para t arbitrário dá O(v·t) = O(v²) variáveis e quebraria a derivação; árvore de somadores dá O(v) portas [juízo de conhecimento de fundo, NÃO LIDO em fonte, não executado]. Com árvore de somadores o resultado é decisão de "clique ≥ t" em `poly(v)·2^{O(v log log v/√(log v))}`, cota subexponencial para clique máximo exato, coerente com a SERF-completude de IPZ01 (abstract). Defeito: `resultado.md` §2(3) escreve "Continua exponencial"; é `2^{o(v)}`, que a própria entrega chama de subexponencial em §3. Também falta dizer que, pelo Corolário 1.3 e pelo complemento, a contagem de todos os cliques (qualquer tamanho) em `2^{o(v)}` decorre do texto literal da 378 [LIDO — PDF p. 2] (conjuntos independentes de G = cliques do complemento); isso não decide α(G) ≥ t, como a entrega observa. Menor conserto: "Continua exponencial" → "é subexponencial, não polinomial"; uma linha com a contagem via complemento; manter "hipótese" para a decisão por limiar. Não altera a conclusão.
3. **menor — "três frases" no §6 contradiz a contagem do §1.** §1 de `resultado.md` lista (i) Gap-ETH/Clique, (ii) CHKX06 e (iii) a referência bibliográfica; o §6 e o contrato dizem "três frases". Medido: duas frases (l.247-250 e l.295) e uma entrada de bibliografia (l.4657). Menor conserto: "duas frases e uma entrada bibliográfica".
4. **menor — (5) "polinomial para clique máximo ⇔ P = NP" está correto; a marcação de profundidade é honesta e suficiente.** O argumento fecha sozinho: algoritmo polinomial para clique máximo decide CLIQUE (comparar com t), NP-completo; recíproca: P = NP põe CLIQUE em P, e busca binária em t dá o tamanho do clique máximo em tempo polinomial. Fonte acessível: Wikipedia *Clique problem* (WebFetch, resumo por ferramenta): a decisão é NP-completa (um dos 21 de Karp) e achar o máximo é NP-difícil; `[LIDO — página Wikipedia, via ferramenta]`. Karp 1972 não lido por mim nem pelo executor, e a entrega o declara. Rotular como juízo com Karp não lido é aceitável: é fato padrão, não avanço. Menor conserto: citar a página como fonte secundária no registro de literatura.
5. **menor — (6) a entrega omite que o REGISTRY legado classifica C-021 diferente do PSQ.** `fontes-legadas/brain/REGISTRY.md` l.117 lista C-021 como confirmado (`✅`, "4 pilares… 19/mai") com a fórmula de curvatura `k(k-1)/((k-2)(k-3))`; o PSQ diz `apoiado / R0 / argumento_teorico`. `resultado.md` §5 cita só o PSQ. "A 378 não toca" vale para os dois, mas o mapeamento é mais fiel dizendo que a divergência existe e que esta tarefa não a move. Menor conserto: uma linha. Não altera conclusão. (Não julgo se C-021 está certo.)
6. **menor — (8) o manifesto congelado aponta para um sidecar inexistente; a regenerabilidade está intacta.** A frase de `manifesto-montagem.md` l.86 não se reescreve (bundle congelado). O dado prometido, o sha256 do texto integral, está no corpo do próprio excerto ("texto integral com sha256 e7e673b5…") e reproduzi-o a partir do PDF no commit. PDF, texto extraído e comandos de `resultado.md` §9 reconstroem tudo sem o sidecar; `resultado.md` §7 já declara a anomalia. Basta o integrador saber que o ponteiro está velho.

Nenhum achado bloqueante. Perguntas 9 e 10 do papel: (9) toda afirmação de ausência da entrega tem escopo declarado; a mais forte, "a 378 trata clique só em literatura", reproduz sobre o texto integral (acima, com controle positivo e denominador); as sobre CHKX06/IPZ01/Karp estão como NÃO LIDO. (10) `bundle/prova-contexto.md`: referências não resolvidas vazia; exclusões são T-275 (paralela), artigos/linhagens fora do recorte, PDF integral, família 032 e PDFs de CHKX06/IPZ01/Karp. Para cada uma, a conclusão sobreviveria a ela estar dentro: o PDF integral eu li e a ausência de clique reproduz; as linhas do Objetivo 7 foram listadas pelo próprio `tarefa.md`; CHKX06/IPZ01/Karp estão NÃO LIDO e o que sustentariam (cotas condicionais, NP-completude) não muda o critério.

## Explicação rival

A mais barata para "o critério disparou": o executor leu só as Seções 1-2 e C, e a 378 poderia ter consequência para clique nas Seções 3-6. Excluída: o `grep` sobre o texto integral extraído (4834 linhas) acha clique só em literatura (l.247-250, 295, 4657), zero `Karp`, zero `P = NP`; e a Seção 1.1.3 [LIDO — PDF] diz que é preciso reduzir ao SAT de largura fixa controlando variáveis. Segunda rival: "a consequência subexponencial para clique máximo é específica e inverte o critério". Ela é derivável da 378 (Achado 2), mas decorre igualmente de "ETH falsa" em geral via IPZ01 (SERF-completude de Clique, abstract), que é a cláusula do critério; o disparo vale como escrito.

## O que não caiu

(1) Teorema 1.1 e a forma `m ≤ Dn` conferem contra o PDF no commit citado (sha256 do PDF e do texto reproduzidos). (2) clique no texto inteiro: 4 linhas por `-c`, 5 por `-i -E`, só literatura. (3) "ETH falsa remove hipótese, não dá algoritmo; k-Clique `n^{o(k)}` segue aberto" sobrevive; só a atribuição a W está mal (Achado 1). (4) a derivação por limiar é plausível e tem gabarito no Corolário 1.2 da 378. (5) equivalência com P = NP correta. (6) nenhuma linha do projeto muda de leitura (`PSQ-c-021`, `artigos/09`). (7) o critério de morte dispara como escrito, nas duas cláusulas. Não rebaixo nem reinterpreto: recomendo ao integrador, como em T-270, `falhou --por-criterio-de-morte` a partir de `em_conformidade`; o registro (`resultado.md` e `fontes-externas/`) permanece como entrega. (8) regenerabilidade intacta.

**Propostas (`outbox/propostas.md`):**
1. Ler o corpo de CHKX06 e IPZ01 — **recusar.** A pergunta já tem resposta em fonte secundária (cota sob ETH, `M[1] ≠ FPT`; Achado 1) e nenhuma resposta, em qualquer direção, muda o mapeamento do Objetivo 7 nem o fechamento de T-276; o critério de morte é de acesso a PDF, não de uma medição que decida algo. Reabrir se uma tarefa futura precisar citar teorema numerado de CHKX06.
2. Ler Seções 3-6 e Apêndices A, B, D da 378 — **recusar.** A pergunta sobre largura fixa é de uma rota subexponencial, e o Objetivo 7 pede polinomial; o texto integral já mostra clique ausente fora da literatura. É tema do executor, não pedido pelo resultado.
3. Registrar que o Objetivo 7 equivale logicamente a P = NP — **aceitar** como `registro`; o corpo cita o argumento lógico e a Wikipedia como fonte secundária, e diz que não corrige o texto do dono nem muda a barra de evidência. Origem: Achado 4.

## Oportunidades

A proposta 3, encaminhada por `oportunidades.js criar --tipo registro` (corpo preenchido, `--papel-alvo revisor-integrador`, sem tocar `OBJETIVOS.md`: nota datada ali é do integrador, por `tarefa.md`). Nenhuma outra.

## research/objetivos/OBJETIVOS.md

---
id: research.objetivos.v1
tipo_documento: investigacao.objetivo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-27
---

# Objetivos de pesquisa

> Superficie viva do texto dos objetivos (`research/governanca/FONTES-E-ESCRITA.md` secao 9). O bloco entre os marcadores e de
> autoria exclusiva do Guilherme: so ele altera texto e status. Agentes so acrescentam notas datadas em `## Notas datadas`.
> Inicializado como copia verbatim das linhas 46 a 84 de `fontes-t225/git/brain-README.md` (sha256 do arquivo 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139).

<!-- inicio-texto-do-dono -->
## Estado Atual dos Objetivos de Pesquisa

Abaixo, os resultados sintetizados de cada um dos 7 macro-objetivos de engenharia e modelagem da pesquisa.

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

### Objetivo 7: Algoritmo polinomial para o problema do clique máximo
**Status: não declarado pelo dono**
Registrado em 2026-10-27 por decisão do dono, no chat, com as palavras: *"objetivo não é diretamente P vs NP mas um algoritmo polinomial para o problema do clique maximo, pode registrar como 7"*.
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

### Nota 2 - alvo: Objetivo 7, "Algoritmo polinomial para o problema do clique máximo"

<!-- inicio-nota T-276 / OP-952 -->
> **Nota datada - 2026-10-27 (T-276, `falhou` por critério de morte; registro OP-952; base RES-T-276 e RC-T-276).**
> (1) Equivalência: o problema de decisão CLIQUE é NP-completo (Karp 1972, não lido; página Wikipedia
> *Clique problem*, fonte secundária, lida por ferramenta). Logo um algoritmo polinomial para o clique
> máximo implica P = NP, e P = NP daria tal algoritmo por busca binária no tamanho. É argumento lógico,
> juízo e não experimento; o texto do dono acima não foi alterado. (2) O que T-276 apurou: a 378
> (`openai/math`, ETH falsa) conta #k-SAT em tempo subexponencial; se estiver correta, a codificação
> padrão com circuito de limiar de O(v) portas daria clique máximo em 2^{o(v)}, que é subexponencial
> e **não polinomial**. Essa derivação é condicional à correção da 378 e ao circuito de limiar (fonte
> não lida), e nenhum revisor externo a verificou. A 378 não contém algoritmo para clique, nenhuma linha
> do projeto ligada ao Objetivo 7 mudou de leitura, e a rota ficou como registro R1. Esta nota não retrata
> nem enfraquece o objetivo.
<!-- fim-nota T-276 / OP-952 -->

## research/oportunidades/OP-962-anthropic-publicou-refutacao-independente-de-eth-anthropics-.md

---
id: OP-962
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: em_tarefa
origem: dono (chat 2026-10-29) + busca do arquiteto
papel_alvo: planejador
criado_em: 2026-10-29
atualizado_em: 2026-10-31
---

# OP-962 — Anthropic publicou refutacao independente de ETH (anthropics/formal-math@16a5ce41 eth/): #k-CNF em 2^O(n loglog n/sqrt(log n)), Lean com 2 kernels; complementa a 378 da OpenAI e a Nota 2 do Objetivo 7

## Oportunidade

Uma tarefa le a fonte primaria da Anthropic (README e `MainResults.lean` em https://github.com/anthropics/formal-math/tree/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth, Apache-2.0; paper.pdf na mesma pasta) e diz, por afirmacao, se ela confirma, amplia ou contradiz o que T-276 registrou a partir da 378 da OpenAI. [LIDO - README completo, por curl em 2026-10-29]: o README declara 3-SAT em 2^o(n), contagem #3-SAT em 2^O(n log log n / sqrt(log n)), `MainTheorem` como algoritmo de contagem para k-CNF, prova Lean que depende so de propext, Classical.choice e Quot.sound, e checagem por Comparator com um segundo kernel (`nanoda`); diz tambem que nenhuma maquina confere se `MainResults.lean` diz o que o paper diz (Apendice E lista as diferencas). [LIDO - fonte secundaria, cellcog.ai, nao o paper]: o paper diria que o resultado implica O(2^(dn)) para todo d>0 para Clique, Independent Set, Vertex Cover e Dominating Set, e refuta SETH; isso NAO foi lido no paper.

## Por que vale

Para o Objetivo 7 (clique maximo polinomial), a Nota 2 de `research/objetivos/OBJETIVOS.md` deriva clique em 2^{o(v)} condicional a 378 e a um circuito de limiar nao lido. Se o paper da Anthropic declara a implicacao para Clique direto, a derivacao deixa de depender do circuito nao lido e ganha segunda fonte independente. Continua subexponencial e nao polinomial: nao muda o status do Objetivo 7. Dois grupos chegando ao mesmo resultado independentemente nao e verificacao: Williams, Impagliazzo e Paturi organizam revisao externa, ainda sem resultado (fonte secundaria).

## Custo estimado

Uma tarefa de leitura: copiar verbatim para `fontes-tNNN/` (README, MainResults.lean, LICENSE, NOTICE, paper.pdf), ler o paper na secao da implicacao para Clique e o Apendice E. Compilar o Lean e opcional e caro (README: cerca de 8 min em 24 vCPUs e 7 GB).

## Critério de morte

Morre se o paper (corpo lido, nao abstract) nao enunciar implicacao para Clique e se `MainTheorem` nao cobrir k-CNF com k>3 no Lean; nesse caso nada muda na Nota 2.

REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim). Razao, pela pergunta 1 do papel: o original e uma conjuncao (sem implicacao para Clique E sem cobertura de k>3), e a propria oportunidade registra [LIDO - README completo, por curl em 2026-10-29, relato do arquiteto em "Oportunidade"] que o README declara `MainTheorem` como algoritmo de contagem para k-CNF; se isso for verdade o segundo termo e falso e a conjuncao nunca dispara, isto e, a tarefa nasceria sem morte possivel no dominio declarado. PRE-REGISTRO: a tarefa FALHA (resultado valido: "nada muda na Nota 2") se o corpo do paper, lido nas secoes que enunciam consequencias para problemas de grafo e no Apendice E, NAO enunciar a implicacao para Clique (ou para Independent Set, Vertex Cover ou Dominating Set com a reducao explicita para Clique) como teorema, corolario ou proposicao numerada, com a reducao e o expoente declarados. Cobertura de k>3 no Lean e medida descritiva do resultado, nao gatilho. Se o corpo do `paper.pdf` nao puder ser lido (PDF nao extraivel, download falho, copia que nao confere com o sha256 do sidecar), a tarefa NAO conta isso como morte nem conclui nada sobre ausencia: entrega o que leu, declara a profundidade por afirmacao (`[LIDO - ...]`, AGENTS.md 2.11) e registra o vao de literatura pelo protocolo de oportunidades. Reforco: afirmacao de ausencia ("o paper nao trata Clique") so vale com o corpo lido e com motor, denominador e controle positivo (AGENTS.md 2.10); abstract nao sustenta nenhuma.

## Busca de duplicata

`grep -rl "formal-math" research` e `grep -rl "anthropics/" research/oportunidades`: rodar na triagem; o arquiteto nao conferiu com controle positivo.

Planejador-OP962-964-s1, 2026-10-31. Motor: `node research/ferramentas/busca-literal.js buscar --termo "formal-math" --termo "anthropics/" --termo "16a5ce41" --termo "OP-962" --em research/oportunidades --em research/objetivos --em research/zeladoria --ignorar-caso` (motor `rg-harness`, ripgrep 14.1.1; paridade bidirecional nao aferida), sem `grep -i -F`. Denominador: 2144 arquivos varridos, 0 ilegiveis. Controle positivo: "OP-962" reencontrada em `OP-962`, `OP-963`, `OP-964` e `RESERVAS.jsonl`. Achados: "formal-math", "anthropics/" e "16a5ce41" casam so em `OP-962` (11 hits antes desta edicao, 15 depois, que acrescentou estes termos ao proprio texto; o conjunto de arquivos com hit e o mesmo nas duas medidas); nenhuma outra OP, nota de objetivo ou item de zeladoria cita a fonte. Segunda varredura sobre os `tarefa.md` de `research/tarefas/T-*` (281 arquivos, 0 ilegiveis, via `--arquivo`): "formal-math", "anthropics/", "16a5ce41", "OP-962" e "OP-952" com 0 hits; controle positivo na mesma consulta: "ETH" reencontrado em `T-270` e `T-276` (4 hits cada). Vizinha lida: OP-952 (registro, `encerrada`), origem de T-276 e da Nota 2; nao e duplicata, e a base da comparacao. Nenhuma duplicata.

## Decisão

**Aceita pelo planejador em 2026-10-31 por `planejador-OP962-964-s1`.** Encaminhada para `T-282`.


**aceita** — planejador-OP962-964-s1, 2026-10-31, por ordem do dono no chat ("pode seguir com OP-963, OP-964 e OP-962"). Criterio: pesquisa com artefato produzivel (a fonte tem commit fixado `16a5ce41304fcdaea4e0be7c132e1c361dc26da5`, licenca Apache-2.0 e o arquiteto a leu por `curl` em 2026-10-29, relato da propria OP), criterio de morte reformulado e mensuravel, nao duplicata (acima), cabe num ciclo (copia verbatim, sidecars, leitura do corpo em duas partes, comparacao com RES-T-276). Motivo: a Nota 2 do Objetivo 7 diz que a derivacao para clique depende de um circuito de limiar nao lido e da correcao da 378; uma segunda fonte que enuncie a implicacao para Clique no corpo mudaria o que a nota pode dizer, e uma que nao a enuncie fecha a rota com a leitura que RES-T-276 nao teve sobre esta fonte. Limites declarados: a OP nao afirma que as duas fontes sao independentes no sentido de verificacao (ela mesma diz que nao); a tarefa so relata o que o paper diz sobre sua relacao com a 378 e nao aufere independencia. Compilar o Lean fica fora do contrato. Mudanca em `research/objetivos/OBJETIVOS.md`: so nota datada proposta na outbox e aplicada pelo `revisor-integrador` depois de parecer de merito (`FONTES-E-ESCRITA.md` secao 9), nunca no bloco do dono.

## research/tarefas/T-276/fontes-externas/openai-math/378-excerto-t276.md

---
id: research.tarefas.t-276.fontes-externas.openai-math.378-excerto
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
fonte_url: "https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf"
fonte_sha256: "5b1612dc2eebb2cad5b4cbe62d1fed2982f01ab1908c26f70010a651487e8123"
fonte_commit: "7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a"
---

# Excerto da familia 378 (openai/math, commit 7ef5c0cc) para T-276

Extrato do projeto, nao copia verbatim do PDF. Geracao: curl do PDF (tmpdir vazio), `pdftotext -layout -enc UTF-8` (Xpdf/Poppler 4.00), texto integral com sha256 e7e673b570e2c0d12c10a560300997acb756bcb8e0bdd959c7d30f30f27af57c (igual ao de T-270); `node research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js <texto.txt> 1-13 72-95 108-114 136-182 237-250 283-326 413-416 3624-3640 3707-3722 4655-4664` (espacos colapsados, linhas vazias removidas; intervalos omitidos marcados). Licenca: Apache-2.0 no nivel do repositorio; por manuscrito nao conferida (OP-897); excerto curto. Escolha dos intervalos: juizo do executor. Numeros de linha abaixo = linhas do texto integral extraido.

## A. Excerto do manuscrito

```text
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
(log n) 2
Appendix D proves both bounds in Theorem 1.1 by tensor contraction.
[... linhas omitidas 96-107 do texto integral ...]
Corollary 1.2. For every fixed k ⩾ 2 and ε > 0, there exists a randomized algorithm that, given a
k-CNF F on n ⩾ 20 variables with m clauses, finds an assignment satisfying at least OPT(F ) − εm
clauses with probability 1 − 2−Ω(n), in
(n + m)Ok,ε(1)2Ok,ε(ρ(n))
time and (n + m)Ok,ε(1) space.
[... linhas omitidas 115-135 do texto integral ...]
Note that runtime bounds of the form 2o(n) do not transfer under general polynomial-time
reductions (2no(1) would be needed for this), so our result does not imply that general NP problems
admit subexponential time algorithms. However we do obtain subexponential time algorithms for
counting graph colorings and perfect matchings.
Corollary 1.3. On simple graphs with v vertices and e edges, the number of independent sets and,
for each fixed q ⩾ 2, the number of proper q-colorings can be computed deterministically in 2o(v) time
and polyq(v, e) space. The number of perfect matchings can be computed deterministically in 2o(v+e)
time and poly(v, e) space.
THE EXPONENTIAL TIME HYPOTHESIS IS FALSE 3
Proof. For G = (V, E), introduce a Boolean variable xu for each u ∈ V . Satisfying assignments of
(¬xu ∨ ¬xw)
{u,w}∈E
correspond bijectively to the independent sets {u ∈ V : xu = 1}. For proper q-colorings, use one
Boolean variable per vertex and color, require exactly one color at each vertex, and forbid equal
colors at adjacent vertices. This gives a counting-preserving q-CNF encoding with qv variables and
Oq(v + e) clauses.
For perfect matchings, use one Boolean variable per edge and a linear-size circuit checking that
exactly one selected edge meets each vertex. The standard circuit-to-3-CNF reduction [Bar23,
Lemmas 15.9–15.10] gives O(v + e) variables and clauses. The gate variables have unique values
once the edge bits are fixed, so this encoding also preserves the count. Theorem 1.1 gives the stated
time and space bounds. □
The fixed-density case of Theorem 1.1 gives a circuit lower bound for ENP, the class of languages
decidable in deterministic time 2O(n) with an NP oracle.
Corollary 1.4. Let CL(n) be the minimum number of noninput gates in a circuit computing L on
{0, 1}n, allowing arbitrary Boolean gates of fan-in at most two and unrestricted fan-out. There exist
a language L ∈ ENP and a constant c > 0 such that
CL(n) > c n log n for infinitely many n. (1.2)
Appendix C.1 proves the corollary. Appendix C.2 gives algorithms for inversion and exact preimage
counting of Boolean maps with constant output locality.
[... linhas omitidas 183-236 do texto integral ...]
The Gap Exponential Time Hypothesis (Gap-ETH) strengthens ETH by postulating constants
δ, γ > 0 for which no O(2γn)-time algorithm can distinguish a satisfiable 3-CNF from one in which
every assignment violates at least a δ fraction of the clauses, even when m = O(n) [Din16, MR17].
The randomized version rules out an algorithm with the same running time that distinguishes
the two cases with probability at least 2/3 on every promised input [CCK+20, Conjecture 2.5].
It has been used to prove hardness of approximating Label Cover [Din16] and dense constraint
satisfaction problems [MR17]. It also rules out nontrivial fixed-parameter approximations for Clique
and Dominating Set. For Clique, the excluded ratios are o(OPT), where OPT is the maximum
clique size [CCK+20, Corollaries 5.3 and 5.6].
[... linhas omitidas 251-282 do texto integral ...]
The counting Exponential Time Hypothesis (#ETH) asserted that exactly counting the satisfying
assignments of a 3-CNF requires 2Ω(n) deterministic time [DHM+14, Section 1]. Under #ETH,
Curticapean [Cur18] rules out deterministic 2o(v)-time algorithms for counting perfect matchings
even in unweighted bipartite graphs with v vertices and O(v) edges. The perfect-matching algorithm
THE EXPONENTIAL TIME HYPOTHESIS IS FALSE 5
in Corollary 1.3 applies in particular to these graphs. Our algorithm (Theorem 1.1) solves #3-SAT
deterministically in 2o(n) poly(n, m) time and therefore refutes #ETH.
1.1.3. Implications for fine-grained complexity. ETH and SETH became standard assumptions for
parameterized and fine-grained complexity [IPZ01, VW19]. ETH-based reductions yielded lower
bounds for the dependence on solution size in Clique [CHKX06], and on treewidth in constraint
satisfaction and partitioned subgraph isomorphism [Mar10]. SETH supported sharp exponential
bounds for Hitting Set and Set Splitting [CDL+16], and for Independent Set and Dominating Set
parameterized by treewidth [LMS18]. It also gave bounds on possible speedups of pseudopolynomial
algorithms for Subset Sum and Bicriteria Path [ABHS19].
For problems in P, SETH was used to rule out polynomial-factor speedups over quadratic running
times for edit distance [BI18], longest common subsequence and dynamic time warping [BK15],
Fréchet distance [Bri14], and regular-expression matching [BI16]. Other applications concerned
approximating graph diameter [RV13] and maintaining reachability counts or the size of the largest
strongly connected component under graph updates [AW14]. Together these results made SETH a
common basis for explaining the apparent optimality of algorithms across quite different problems.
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
one of its variables to be true, and a second requires at least one to be false. The resulting k-CNF
has one variable per universe element, so for fixed k Theorem 1.1 gives subexponential time in the
universe size, up to a polynomial input-size factor.
[... linhas omitidas 327-412 do texto integral ...]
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
[... linhas omitidas 3641-3706 do texto integral ...]
C.2. Inverting Boolean maps with constant output locality. Fix a constant d. Consider a
Boolean map G : {0, 1}n → {0, 1}m whose ith output bit has the form
G(⃗x)i = gi(⃗x|Si), Si ⊆ [n], |Si| ⩽ d.
The input description of G lists the sets Si and the truth tables of the Boolean functions gi. Thus
each output inspects only constantly many input bits, although the sets Si may overlap arbitrarily.
Given a target ⃗b ∈ {0, 1}m, inversion asks for any ⃗x with G(⃗x) = ⃗b.
Corollary C.2. For every fixed d and n ⩾ 20, the number |G−1(⃗b)| can be computed exactly, and a
preimage can be found whenever one exists, in deterministic time
(n + m)Od(1)2Od(ρ(n))
and space (n + m)Od(1).
[... linhas omitidas 3723-4654 do texto integral ...]
[CCK+20] Parinya Chalermsook, Marek Cygan, Guy Kortsarz, Bundit Laekhanukit, Pasin Manurangsi, Danupon
Nanongkai, and Luca Trevisan. From Gap-Exponential Time Hypothesis to Fixed Parameter Tractable
Inapproximability: Clique, Dominating Set, and More. SIAM Journal on Computing 49(4), 2020, 772–810.
Conference version in FOCS 2017. 4
[CW21] Timothy M. Chan and R. Ryan Williams. Deterministic APSP, Orthogonal Vectors, and More: Quickly
Derandomizing Razborov–Smolensky. ACM Transactions on Algorithms 17(1), Article 2, 2021, 1–14.
Authors’ manuscript, Theorems 1.6 and 2.5. 4, 36
[CHKX06] Jianer Chen, Xiuzhen Huang, Iyad A. Kanj, and Ge Xia. Strong Computational Lower Bounds via
Parameterized Complexity. Journal of Computer and System Sciences 72(8), 2006, 1346–1367. 5
[CLWYY25] Zongchen Chen, Aditya Lonkar, Chunyang Wang, Kuan Yang, and Yitong Yin. Counting Random
```

## B. Estado de verificacao declarado (extrato de lean/formalization.yaml, T-270, sha256 0fc47b12...3a6da, extrato do catalogo Lean)

```yaml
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
```

## research/tarefas/T-276/fontes-externas/literatura-complexidade.md

---
id: research.tarefas.t-276.fontes-externas.literatura-complexidade
tipo_documento: evidencia.workflow
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# T-276 — literatura de complexidade consultada na etapa 0 (profundidade declarada)

Registro do que foi efetivamente consultado em 2026-10-27 (ator `cientifico-T276-s1`), por AGENTS.md 2.11. **Nada aqui e leitura de corpo de artigo.** Fonte que nao foi aberta aparece como `NAO LIDO`.

| fonte publicada | como foi consultada | profundidade | o que o registro permite afirmar |
|---|---|---|---|
| Chen, Huang, Kanj, Xia. *Strong Computational Lower Bounds via Parameterized Complexity*. J. Comput. Syst. Sci. 72(8), 2006, 1346-1367. DOI 10.1016/j.jcss.2006.04.007 | (1) referencia completa e a frase "ETH-based reductions yielded lower bounds for the dependence on solution size in Clique [CHKX06]" no corpo da 378 (excerto congelado, §1.1.3); (2) resumo devolvido por WebSearch (modo standard) em 2026-10-27; acesso direto ao ScienceDirect devolveu HTTP 403 | `[LIDO - abstract, via buscador]` para (2); `[LIDO - 378 §1.1.3, uma frase]` para (1); corpo do artigo NAO LIDO | o resumo (como devolvido pelo buscador) diz que Clique nao e resolvivel em f(k) n^{o(k)} para nenhuma f "a menos que ocorra um colapso" em complexidade parametrizada; o buscador descreveu-o como colapso na hierarquia W, **atribuicao NAO CONFIRMADA e divergente**: a 378 e fontes secundarias (Wikipedia ETH; abstract arXiv 2404.08870, segundo RC-T-276 achado 1) atribuem a cota a ETH (M[1] != FPT). Corpo de CHKX06 NAO LIDO A ligacao exata entre a hipotese do resumo e ETH NAO foi lida no corpo |
| Impagliazzo, Paturi, Zane. *Which Problems Have Strongly Exponential Complexity?* J. Comput. Syst. Sci. 63(4), 2001, 512-530 (FOCS 1998) | resumo devolvido por WebSearch (modo standard), 2026-10-27; fetch do PDF em cseweb.ucsd.edu devolveu ECONNREFUSED; PDF em khoury.northeastern.edu listado pela busca, nao aberto | `[LIDO - abstract, via buscador]`; corpo NAO LIDO | o resumo diz que Clique, Independent Set, Vertex Cover (e k-SAT, k-Colorability, k-Set Cover) sao SERF-completos para a classe SNP; define reducao que preserva complexidade subexponencial. A definicao de ETH e o lema de esparsificacao: a 378 os cita (referencias [IP01], [IPZ01]), o corpo de IPZ01 NAO foi lido |
| Karp, R. M. *Reducibility among Combinatorial Problems*. In Complexity of Computer Computations (Miller, Thatcher, eds.), Plenum, 1972, pp. 85-103 | **NAO LIDO.** Citada de memoria como referencia bibliografica; nao aberta nesta sessao; a 378 nao a cita | NAO LIDO | nada alem da referencia. Para a NP-dificuldade do problema de decisao CLIQUE usa-se esta citacao como ponteiro, nao como afirmacao verificada |
| Cook, S. A. *The Complexity of Theorem-Proving Procedures*. STOC 1971, 151-158 | citada na 378 (§1, excerto) | `[LIDO - 378 §1, referencia]`; corpo NAO LIDO | so que a 378 a cita para k-SAT NP-completo (k >= 3) |
| Chalermsook et al. *From Gap-ETH to FPT-Inapproximability: Clique, Dominating Set, and More*. SIAM J. Comput. 49(4), 2020 (FOCS 2017) | citada na 378 (§1.1.1 e referencias) | `[LIDO - 378 §1.1.1, uma frase]`; corpo NAO LIDO | a 378 diz que Gap-ETH exclui razoes de aproximacao parametrizada nao triviais para Clique (razoes o(OPT)) |

Comandos: `curl` + `pdftotext -layout -enc UTF-8` sobre o PDF da 378 (ver sidecar do excerto); WebSearch standard para os dois resumos. Estes resumos passaram por um resumidor automatico (WebSearch), nao sao transcricao verbatim; por isso a coluna de profundidade diz "via buscador".

Errata de 2026-10-27 (devolucao evento 000009): a descricao 'colapso na hierarquia W' acima veio de resumo de buscador e nao esta confirmada. Fonte secundaria da NP-completude de CLIQUE: Wikipedia, verbete 'Clique problem' (consultado pelo revisor critico, RC-T-276 achado 4).
