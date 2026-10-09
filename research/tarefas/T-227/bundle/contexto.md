---
id: bundle:0b0c7116-e2f5-4677-9898-9b38a89a3cfe:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:0b0c7116-e2f5-4677-9898-9b38a89a3cfe
---

# Contexto — T-227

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

## fontes-legadas/brain/ROADMAP.md

# ROADMAP — Registro de Oportunidades de Pesquisa
> **SSoT de oportunidades** | Atualizado automaticamente pelo agente de IA
> 
> **REGRA DO AGENTE:** Ao detectar uma oportunidade durante qualquer sessão de pesquisa,
> adicione-a na seção §1 (Pendentes) com o próximo ID disponível.
> Use o formato exato da tabela abaixo. NÃO edite seções §2 ou §3 sem aprovação do pesquisador.

---

## §1. Oportunidades Pendentes (Aguardando Análise)

| ID | Oportunidade | Origem | Frentes | Data | Notas |
|:--:|-------------|:------:|:-------:|:----:|-------|
| OP-038 | **Número de clique do grafo de coprimalidade sobre os COMPOSTOS de um intervalo de Bertrand:** `ω(COMP[n,2n]) = π(√(2n))`? | IPR / nota `N-003`, item 3 (achado lateral do `B-004`; ninguém pediu) | F-09, F-03, F-06 | 29/jul | **Registro, não julgamento** (o curador decide se vale). Objeto: `COMP[n,2n]` = grafo cujos vértices são os **compostos** de `[n,2n]` e cujas arestas são pares coprimos. A `N-003` mediu `ω = 4` **exatamente** em `n ∈ {30,40,50,60}` (via `N₅ = 0` e `N₄ > 0` nas 4 escalas, contador por bitset conferido contra força bruta por `gcd`). **Cota superior por argumento elementar:** todo composto de `[n,2n]` tem fator primo `≤ √(2n)`; um conjunto de compostos dois a dois coprimos consome primos-mínimos **distintos**; logo `ω ≤ π(√(2n))`. Em `n ≤ 60`, `√(2n) ≤ 10,95` ⟹ `π = 4` — **bate com o medido**. A oportunidade é a **igualdade**: a cota é atingida para todo `n`? O primeiro ponto de transição é `n = 61` (`√122 = 11,045` ⟹ `π = 5`) e a construção existe (`{64, 111, 115, 119, 121}` = `{2⁶, 3·37, 5·23, 7·17, 11²}`, todos em `[61,122]`, dois a dois coprimos), o que sugere que sim — mas **um ponto não é teorema**, e a atingibilidade para `n` grande depende de existir, para cada primo `p ≤ √(2n)`, um composto em `[n,2n]` de primo-mínimo `p` e coprimo aos demais escolhidos. **Critério de morte, explícito e barato:** falsa se `ω(COMP[n,2n]) < π(√(2n))` em qualquer `n` varrido; o teste é uma varredura direta de `n` até ~10³, custo de segundos. **Teto de recompensa (Artigo 5):** provavelmente **conhecido ou folclórico** — a linha de conjuntos coprimos em intervalos tem literatura (Erdős 1961/62; Pomerance–Selfridge, *Mathematika* 27 (1980) 69–83; Daykin–Baines, *Mathematika* 10 (1963) 132–136, todos lidos em fonte primária no levantamento `L-002` do `IPR`), mas ali a pergunta é de **emparelhamento no grafo bipartido**, não de número de clique do grafo induzido — busca por "clique"/"independen" nesses textos deu **zero** ocorrências. Antes de investir, exigir busca de precedência que inclua o `REGISTRY` interno (LT-008); o `REGISTRY.md` hoje tem **zero** ocorrências de `Kneser`, `exclus`, `regular` e `sequência de graus`, e as 4 de `coprimalidade` são todas de **espectro** (`C-100`/`C-101`). **Primeiro ponto já despachado, e é só um ponto:** o item 5 do briefing `IPR/B-005` (29/jul) mede `COMP[61,122]` com a predição pré-registrada `N₅ > 0`, e **proíbe explicitamente extrapolar**. Se bater, confirma a transição prevista; se não bater, a igualdade morre no primeiro teste. **Fronteira com lab inscrito:** o objeto nasceu dentro do `IPR`, mas **não é a linha dele** (o `IPR` estuda a razão `δ_k`, não `ω`) — decidir se isto vira item de fila do `IPR`, lab novo, ou nota de rodapé é do curador. 🟡 **01/ago (curadoria): MANTIDA PENDENTE COM NOTA — falha o critério 2 (poder discriminante POR CONSTRUÇÃO) e o teto do Artigo 5 precisa ser reescrito PARA BAIXO antes de qualquer gasto.** Primeira avaliação desta OP (registrada em 29/jul, depois da curadoria daquele dia). **O que mudou desde o registro:** o primeiro ponto voltou e **confirmou** — `IPR/N-004` §5 (item 5 do `B-005`) mede `N₅(COMP[61,122]) = 336 > 0` e `maiorKComN_kPositivo = 5`, `predicaoBateu = true`, com o construtor por fatoração conferido contra força bruta por `gcd` (462 arestas pelos dois caminhos). A própria nota **proíbe extrapolar** ("é um ponto, medido uma vez, e não forma série com nada"), então a pergunta continua de pé. **Critério 3 — checado, com IDs:** o `REGISTRY.md` **não tem nenhum claim sobre número de clique de grafo de coprimalidade** — as entradas de coprimalidade são todas de **espectro** (`C-100`, λ₁/N → 0,67846226; `C-101`; `C-105`, Δ_N/N → 0,60902335) e todos os claims de clique são de **Paley** (`C-021`, `C-074`, `C-075`, `C-080`, `C-083`), objeto distinto; "Bertrand" tem **zero** ocorrências no REGISTRY. Nenhuma das 13 retratações (`R-01`…`R-13`) toca coprimalidade, número de clique ou intervalos de Bertrand — **não se apoia em nada retratado**. Critérios **1** (morte explícita e barata), **4** (é matemática, não motor — §45.2 não se aplica) e **5** (varredura de segundos, ferramenta trivial) **passam**. **Por que o critério 2 não passa, e é o ponto todo:** sendo identidade determinística, `LT-001`/`LT-002` não se aplicam na forma estatística — mas a patologia **se transpõe e morde aqui**. Metade do enunciado (`ω ≤ π(√(2n))`) já está **provada dentro da própria OP** por argumento de três linhas: carrega informação **zero**. A outra metade (atingibilidade) só é achado se **não** for forçada por Bertrand — e há uma rota elementar candidata que precisa ser fechada **antes** de criar lab: (i) para `p ∈ (√n, √(2n)]`, tome `p²`, que está em `[n,2n]` por construção e tem primo-mínimo `p`; (ii) para `p ≤ √n`, o **postulado de Bertrand** dá um primo `m_p ∈ (n/p, 2n/p]`, e `m_p > n/p ≥ p`, logo `p·m_p ∈ (n,2n]` é composto de primo-mínimo `p`. Falta só escolher os `m_p` distintos entre si e distintos dos `p` usados em (i) — sistema de representantes distintos, e cada intervalo contém ~`(n/p)/log n` primos, folga larga para Hall a partir de `n` moderado. **Se essa rota fecha, a igualdade é exercício elementar** — pior que "conhecido ou folclórico": derivável do zero em meia página — e a OP se descarta sozinha, sobrando como resíduo apenas o `n₀` a partir do qual vale e a lista finita de exceções. **O que destrava, exatamente:** conferir essa rota **em papel** (custo: aritmética, zero computação); se ela **não** fechar, a hipótese passa a ser o obstáculo que ela expõe — *para quais `n` a condição de Hall falha* —, e aí sim há enunciado com conteúdo e critério de morte próprio. Enquanto não for conferida, criar lab é gastar ciclo para redescobrir Bertrand. **Critério 6 reescrito:** o teto declarado no registro ("provavelmente conhecido ou folclórico") era **generoso**; leia-se **"exercício elementar até prova em contrário"**. **Fronteira com lab inscrito:** o `IPR` já contaminou `n ∈ {30,40,50,60,61}` desta família; como a afirmação é determinística, contaminação não a afeta — mas o construtor e o contador por bitset vivem dentro do `IPR`, cuja linha `δ_k` está sob **teto de 3 ciclos desde 30/jul**, e decidir se a linha `ω` vira item de fila dele ou lab novo continua sendo do dono |

| OP-042 | **Vão bibliográfico: não há caracterização publicada de irredutibilidade de switch-chain sob restrição de PADRÃO DE LINHA** (só há resultado para zeros estruturais e para limites de célula positivos) | IPR / nota `N-006` (30/jul), levantamento `L-005` (a) | F-09, F-03 | 30/jul | **Registro, não julgamento** (o curador decide se vale). A `N-006` precisava saber se as cadeias `F`/`M` (que restringem QUAIS conjuntos de primos um vértice pode carregar, não valores de célula) são irredutíveis. Achou, em fonte primária: Ryser (1957) cobre margens fixas **sem** restrição; Rapallo–Yoshida (2009, arXiv:0905.4841) cobre limites de célula **positivos**; Godard (arXiv:2007.15043) mostra que zeros estruturais **em geral quebram** a cadeia, salvo estrutura monotônica; Aoki–Takemura (2005)/Rapallo (2006) tratam zeros estruturais parcialmente. **Nenhum cobre restrição de padrão de linha** (um vértice pode carregar `{2,3}` mas não `{29,23}`) — ausência registrada (§17), não confirmada como vão real da área (pode estar em vocabulário não buscado: *amostragem por importância sequencial*, Chen–Diaconis–Holmes–Liu, não verificada). **Consequência já aplicada no `IPR`:** a palavra "ensemble" nas notas `N-005`/`N-006` foi declarada maior que o medido — as cadeias amostram uma componente alcançável a partir de `B(n)`, não o conjunto restrito, e isso está registrado como limitação de método permanente da linha (`LOG_PESQUISA.md` item 17). **Critério de morte:** se um levantamento mais amplo achar o resultado (ex.: em *switch Markov chains* ou *sequential importance sampling* para tabelas de contingência com restrição de padrão de linha), a OP se descarta sozinha. **Teto de recompensa (Artigo 5):** provavelmente é vão real e estreito (a pergunta é de nicho), não achado central do projeto — valor é metodológico, não descoberta. **Fronteira com lab inscrito:** o objeto nasceu no `IPR`, mas a rota é teoria de cadeias de Markov combinatórias, não o `δ_k` que o lab estuda; decidir se vale investigação isolada é do curador |
| OP-045 | **O Artigo 3.2 da constituição dos labs pede um percentil que o §28 do `AGENTS.md` não consegue resolver — e nenhum lab do loop pode satisfazê-lo como está.** O 3.2 exige a estatística real **além do percentil 99** da distribuição nula, em ≥2 nulos distintos. O §28 fixa o piso de amostragem em **≥20 seeds/realizações**, e é isso que todos os labs usam. Com `M = 20` realizações **não existe p99 empírico**: a resolução para em ~p95 (`1 − 1/M`). O critério e o orçamento de amostragem vivem em documentos diferentes e ninguém os comparou. | IPR / pré-parecer `PP-001` (defeito D3), via o diretor do loop, 02/ago | ALL (todo lab inscrito que use nula por ensemble) | 2026-08-02 | **Registro, não julgamento — e explicitamente NÃO é pedido de alteração da constituição** (Artigo 7.5 não disparou): o conserto cabe **dentro** das regras vigentes e o `PP-001` nomeia os dois caminhos: (a) **declarar a rota paramétrica ANTES**, justificada pela assimetria medida do ensemble (no `IPR` ela é pequena: [−0,325; +0,020], `N-006` §6), ou (b) **subir para ≥100 realizações** por célula nas medições que forem entrar em confirmação. **Custo de descobrir tarde:** o `IPR` produziu quatro notas de `zTriagem_k` com 20 realizações sem que ninguém notasse que o portão de promoção estava fora de alcance por construção; o defeito só apareceu quando um revisor em contexto limpo leu o Artigo 3.2 e a definição de `deltaTriagemStd_k/√20` lado a lado. **Escopo real:** afeta `IPR`, `STV` (red teams contra shuffle), `MER` (percentis de vantagem contra réplicas) e os quatro labs do grupo 3 que usarem seeds sintéticos. **O que falta para decidir:** medir, em 1–2 labs, o custo de subir de 20 para 100 realizações (no `IPR` o gargalo são as contagens de clique, então é ~5×) e comparar com o custo de justificar a rota paramétrica caso a caso. Ver `_governanca/LICOES-TRANSFERIVEIS.md` `LT-017`, face (2). 🔴 **02/ago (curadoria): ESCALADA AO DONO — destino (d). Permanece em §1; não vira lab, não é encaminhável, e eu não posso consertá-la.** Primeira avaliação desta OP (registrada hoje mesmo, pelo diretor). **O fato foi CONFERIDO nas duas fontes primárias, não aceito de segunda mão:** `_governanca/constituicao.md`, Artigo 3, item 2 — *"estatistica real alem do percentil 99 da distribuicao nula, em pelo menos 2 modelos nulos distintos"*; `AGENTS.md` §28 item 1 — *"Usar no mínimo **20 seeds/realizações** independentes"*. Com `M = 20`, o percentil empírico mais extremo resolvível é `1 − 1/M` = **p95**. **O portão de promoção está fora de alcance por construção para todo lab que amostre com o piso do §28** — e o §28 é piso de reprodutibilidade, nunca licença para asserir p99 (`LT-017`, face 2). **Avaliação contra os 6 critérios, um a um:** **(1) FALHA** — não há hipótese sobre a natureza; o enunciado é sobre dois documentos do próprio projeto, e o "critério de morte" já foi executado ao ler os dois: o defeito **existe**, não há o que testar. **(2) não se aplica** — a OP não propõe estatística nenhuma; registro isto explicitamente para ninguém ler como critério afrouxado. **(3) PASSA** — `REGISTRY.md` tem **zero** ocorrências de `percentil`, `seeds`, `realizaç`, `p99` e `amostragem`: nenhum claim `C-NNN` versa sobre orçamento de amostragem, logo não se re-pesquisa nada confirmado; e nenhuma das 13 retratações (`R-01`…`R-13`) toca o tema — `R-04` (`C_k`), `R-07` (GUE) e `R-08` (`disp_min`) são sobre o **conteúdo** de resultados, não sobre o portão que os promove. Não é (3b): o objeto não é de nenhum lab — é de **todos**. **(4) FALHA, e é o critério que decide o destino** — não é pesquisa **nem** engenharia (§45.2 não se aplica: não há motor, performance nem GPU). É **norma**: vive na constituição e no `AGENTS.md`, os dois documentos que eu tenho proibição expressa de editar. Um lab para isto seria um lab sobre o regulamento do próprio loop. **(5) FALHA parcial** — o que a OP diz faltar (*"medir, em 1–2 labs, o custo de subir de 20 para 100 realizações"*) só é mensurável **dentro** dos labs, que eu não toco; no `IPR` o próprio registro estima ~5× sobre as contagens de clique. **(6) declarado** — não há teto de descoberta: nenhum desfecho produz resultado sobre primos. O retorno é **desbloquear o portão de promoção**, que hoje nenhum lab alcança. **Por que (d) e não (b):** manter pendente com nota seria pedir a alguém que formule melhor — mas a OP já está completamente formulada e os dois caminhos já estão nomeados pelo `PP-001`. O que falta é uma **escolha entre eles**, e ela é de quem paga a conta. **Por que (d) e não (c):** o defeito é real e verificado em fonte primária; descartar seria apagar o único achado que explica por que quatro notas de `zTriagem_k` do `IPR` nasceram fora de alcance do Artigo 3.2 sem ninguém notar. **Por que (d) e não (e):** encaminhar exige um lab dono do objeto, e o objeto aqui é o **regulamento comum** — encaminhar a um lab qualquer transferiria a um lab a decisão de como todos os outros promovem. **O QUE O DONO PRECISA DECIDIR (dois itens, independentes):** **(i)** qual das duas rotas do `PP-001` vale como padrão — **(a)** rota paramétrica declarada **antes** da medição, justificada pela assimetria medida do ensemble (no `IPR`: [−0,325; +0,020], `N-006` §6), ou **(b)** piso de amostragem elevado a **≥100 realizações** nas células que forem entrar em confirmação (custo ~5× no `IPR`; não medido nos demais); nada impede que a resposta seja *"(b) por padrão, (a) quando a assimetria medida a justificar"*. **(ii)** onde a escolha é escrita, já que os dois números vivem em documentos diferentes e foi essa separação que escondeu o defeito: o piso do §28 é do `AGENTS.md`, o percentil é do Artigo 3.2 da constituição, e **eu não edito nenhum dos dois**. Enquanto (i) e (ii) não forem respondidos, todo lab que amostre com 20 realizações produz medida honesta e **impromovível**, e nenhum saberá disso ao medir. |

| OP-015 | Transição NP × CM com B>97 (primos maiores) | REGISTRY | C | 15/mai | Enumerador C otimizado existe |
| OP-017 | Transformada qpair64 para geração Atkin/CRT | Objetivo 1 | O-01 | 26/mai | C-068..C-071 R3; 32 lanes compactos validados (`storage_ratio=0.391` em 10⁷), mas checks/hits=1.0; próximo: cache/masks periódicas |
| OP-018R | **Derivar c₆(P_p) — REABERTA** (era OP-018, fechada por engano em 31/mai) | correção 26/jul | F-09 | 26/jul | 📕 **Veredito e evidência consolidados em `labs/sato_tate_vertical_cliques/DOSSIE_C6.md` — leia antes de qualquer avaliação.** 🔒 **Bloqueada pelos gates do lab `STV`** (`teorias/preparacao_c6_w3_bloqueada.md`) — não é fila, é pré-condição. Estado real conferido nas 3 fontes: REGISTRY diz "c₆ **aberta**" e **não tem claim `C-NNN`**; o lab diz **BLOQUEADA**; só o ROADMAP dizia concluída, e estava errado. O gate de tautologia (§44 / Art. 3.4) é obrigatório antes de qualquer promoção — a fórmula vizinha `c₅(Γ)/c₇` foi retratada em **R-13** depois de sobreviver a 5 predições cegas com erro zero. Ver também `_governanca/DIRECOES-TRANSVERSAIS.md` **T-001**: o gate §44 **não roda** em fórmula com ingrediente aritmético (`u`, `T₅`), que é exatamente esta classe |
| OP-021 | **Reconciliação conservadora ROADMAP × REGISTRY × labs** | doc planejamento 13/jul | ALL | 26/jul | ✅ **Parte principal FEITA em 26/jul:** o `OP-018` foi corrigido e reaberto como `OP-018R`; confirmado que o REGISTRY **não precisava de mudança** — nunca teve claim de c₆, a blindagem do §41 funcionou. **Resta:** `STATE.md` datado de 17/mai (ainda lista "arXiv: submeter Selberg + CM Resonance", sendo que Selberg foi retratado em R-11); e OP-006/OP-007 arquivadas em §3 como "📝 PENDENTE submissão" — ver OP-022. ⚠️ **Cautela permanente.** O §3 marca OP-018 (c₆) "✅ CONCLUÍDA — verificado exato", mas o lab `STV` mantém `c₆/W₃` **BLOQUEADA** atrás dos gates de `preparacao_c6_w3_bloqueada.md`, e a fórmula vizinha foi **retratada em R-13** — cuja entrada registra que *"nunca entrou no REGISTRY (blindagem §41 funcionou)"*. **A reconciliação deve corrigir o ROADMAP, NÃO promover c₆ ao REGISTRY** — o inverso desfaria uma blindagem que deu certo. Inclui: §2 ausente neste arquivo; OP-006/007 arquivadas em §3 como "pendente submissão"; STATE.md (17/mai) desatualizado |
| OP-023 | Artigo 2 — "Laboratório Computacional da RH" (colheita independente do crux) | doc planejamento 13/jul | O-06, F-05 | 26/jul | Publicável **agora**, sem depender do gap de circularidade: Nicolas + Robin + ψ(x) + fórmula explícita + o resultado negativo do CLT. Evidência computacional honesta; não promete prova (§16) |
| OP-024 | Crux não-circular: variância CRT separa σ=0.5 de σ=0.6 **sem** os zeros | doc planejamento 13/jul | O-06, F-05 | 26/jul | 🔴 Maior risco e maior retorno do projeto. Teste mínimo (discrimina, não prova): sequência sintética com "falso zero" plantado em σ=0.6 vs sequência RH-compatível; a variância CRT detecta? **≥20 seeds (§28) e os 3 controles (§27) obrigatórios.** Morte: se a separação **precisa** dos zeros para existir (como C-046, retratado por R-03), o gap é irredutível por este caminho — recuar para o framework condicional publicável | 🟡 **26/jul (curadoria): MANTIDA PENDENTE — falta esclarecer o regime de `q` antes de criar lab.** O REGISTRY já **fechou por teorema** a rota de variância CRT/primorial *sobre resíduos com `q` FIXO* (C-109, 20/jul; Hooley-style $V_q$): "nenhuma reorganização primorial/CRT reduz $V_q$"; F-04 (`brain/REGISTRY.md`) diz "RESOLVIDA POR TEOREMA... nenhum próximo passo na rota de variância". Esta OP foi registrada em 13/jul — **antes** de C-109 — e nunca foi reconciliada com esse fechamento. Mas o enunciado de C-109 é explicitamente "$q$ fixo, $x\to\infty$", enquanto o framework deste projeto tipicamente usa $q=P_k\#$ **crescente** (CRT-diamond: C-003, C-111) — regime assintótico distinto que pode escapar da hipótese do teorema. Não decido essa distinção técnica sozinho (fora do escopo de curadoria). **Antes de prosseguir, esclarecer:** a construção sintética planejada usa `q` fixo (aí é a MESMA rota já fechada por C-109 → descartar) ou `q` crescente com `x` (aí pode ser rota distinta → prosseguir, mas ver nota de C-111: "por C-109 a hipótese CUN carrega peso de GRH — não é rota não-circular para RH", que sugere que mesmo o regime crescente pode ter o mesmo destino) **01/ago (CTB, briefing `B-001`) — o esclarecimento de regime que esta nota pediu está DESPACHADO, sem alterar o status desta OP.** O lab `CTB` foi ativado e seu 1º briefing audita exatamente o ponto pendente: o quantificador em `x` da CUN no regime `q = P_k#` **crescente**. Achado que motivou o despacho, registrado como **`OP-044`**: o documento que sustenta a validade assintótica da CUN funda-se na **conjectura de Hooley**, enquanto a evidência de `C-109` cita Fiorilli–Martin, ***Disproving* Hooley's Conjecture**, com um Ω incondicional para `q` fixo. Se valer com a mesma normalização, o regime crescente **não escapa** — cai pelo enunciado, confirmando a suspeita que a nota de 26/jul já levantava ao citar a ressalva de `C-111`. **Leitura ainda de segunda mão**; a fonte primária é a Frente A de `B-001` e não voltou. Mantida PENDENTE — a decisão continua sendo do curador. |
| OP-025 | Promover C-091 e C-093 de 🟡 para R3 via Proposta | doc planejamento 13/jul | F-08 | 26/jul | Os dois mais estruturados dos cinco 🟡 de F-08: fatoração bipartida $\binom{2n}{n}=A_nB_n$ (C-091) e 7 teoremas de carries mod p² (C-093). Candidatos naturais à próxima Proposta (§41) |
| OP-026 | Preprint "ECDLP como sistema hamiltoniano discreto" | doc planejamento 13/jul | O-04, F-07 | 26/jul | Valor teórico independente do Puzzle 135. C-060 (Abel discreta) e C-061 (mapa simplético det J=1) são R3 e originais. **Teste:** as 10 barreiras (C-063) são corolário da conservação simplética? Sucesso: ≥7 das 10 derivam → preprint. Morte: se independentes, publicar só a reformulação |
| OP-027 | Espectro de elevação X→X² vs GUE, com os 3 controles do §27 | doc planejamento 13/jul | O-05, O-06 | 26/jul | Elo Berry-Keating (H=xp) ↔ dilatação discreta. Comparar estatística de espaçamento com os 100K zeros de Odlyzko (C-042). ⚠️ **É exatamente a classe de resultado que gerou R-07 (GUE falso)** — se o sinal colapsa sob shuffle/jitter, é artefato da marginal: registrar e não promover. **Não prometer o operador de Hilbert-Pólya** (§16) |
| OP-028 | Σ²(L) ajustado ao modelo Poisson × S₂ sem parâmetro livre | doc planejamento 13/jul | F-06, F-04 | 26/jul | Consolidação, não frente nova. Integra pair correlation S₂(d) (C-033) com as bacias compostas (C-050/C-051). Sucesso: resíduo sem tendência (§35) → modelo fechado, publicável como "estatística de gaps não é GUE" |
| OP-030 | Formalizar a 4ª face do diamante CRT: **RIGIDEZ** | doc planejamento 13/jul | O-06, F-01, F-03 | 26/jul | O §6 deste arquivo desenha 3 faces (Uniformidade · Ressonância · Complexidade). A tese do documento de planejamento é que há uma **quarta**, a mais profunda: a rigidez que controlaria a variância de ψ(X) — e que `OFF_k=0` (C-002) é o mesmo objeto nas quatro. **Conjectura estrutural R0, não resultado.** Ver também `labs/_governanca/DIRECOES-TRANSVERSAIS.md` T-004, que propõe um teste fraco e barato pelo lado combinatório (`IPR`) |
| OP-031 | Caracterizar a densidade de chaves RSA vulneráveis ao Torus V32 | doc planejamento 13/jul | O-03 | 26/jul | **Resultado defensivo**, não ataque: "que fração do espaço de chaves cai na vizinhança primorial atacável?". Varrer 10⁴ semiprimos com \|p−q\| controlado, medir a fronteira de sucesso, ajustar densidade em função de \|p−q\|/√N e alinhamento mod-30. Sucesso: curva reprodutível em 2+ escalas (§31), derivada dos portais mod-30 — não selecionada por proximidade (§32) |
| OP-032 | A escada c_k de Paley é uma torre de Galois disfarçada? | doc planejamento 13/jul (R0-1) | F-09, F-03 | 26/jul | ⚪ Especulação R0. Se cada c_k exige ingrediente de "peso k−2" (Jacobi=0, Frobenius=2, Hecke peso-3 para c₆), a sequência pode ser filtração de uma representação de Galois única. **Teste barato:** os condutores das formas (`20.3.d.a` para c₆) formam padrão? Se dividem um só nível, é torre. Risco de já ser conhecido: médio (Langlands geométrico vive nessa vizinhança) |
| OP-033 | Pipeline c₆ → lower bound de R(6,6) | doc planejamento 13/jul | F-09, F-03 | 26/jul | 🔒 **BLOQUEADA — não avaliar antes de OP-021.** Depende de c₆ em forma fechada, que o lab `STV` mantém bloqueada atrás de gates. Registrada para não se perder: se e quando c₆ for desbloqueada, usar a fórmula para computar o menor p com 6-clique em Paley e comparar com o bound tabelado. Morte: se só reproduz o conhecido, o valor é expositivo (survey), não resultado novo |
| OP-034 | Duas frentes redescobriram a mesma fórmula sem saber uma da outra — auditar se há mais duplicação silenciosa entre labs e o `REGISTRY` | STV / portão do brain, ciclo do diretor (`pesquisa/estado.md`, seção "Achado do portão do brain") | F-09 | 27/jul | O lab `sato_tate_vertical_cliques` (STV) tratava sua cadeia `S_512 → c₃(Γ) → K₅(P_p)` como "🟡 beta, sem precedente direto localizado" (dezenas de itens de fila, `S1-146`–`S1-227`, ~2 meses). Ela é **algebricamente idêntica** ao claim **C-075** do `REGISTRY` (F-09, `labs_archive/ramsey_paley_clique/`), confirmado ✅ em 24/mai/2026 — mesmas constantes (3072, 40, 122880, −3579, 866, −54, 12, 19, 15), mesma construção via traço de Frobenius de `E_x: Y²=z(z-1)(z-x)`, 147/147 primos verificados em ambos os lados. A causa: a busca de precedência do STV verificou só literatura **externa**, nunca o `REGISTRY` interno do próprio projeto. **Não invalida o trabalho computacional** (ambos os lados estão corretos) — só a linguagem de originalidade. Correção já iniciada no ciclo que registrou isto (briefing `STV/B-001`, redirecionando o item 1 da fila para "validação numérica de C-075", Artigo 5.3). **O que falta e é a oportunidade real:** não há garantia de que este seja o único caso — o projeto tem múltiplos labs ativos e arquivados (`IPR`, `MER`, `STV`, mais o acervo em `labs_archive/`) que raramente se cruzam. Um levantamento único, comparando fórmulas fechadas/claims centrais dos labs ativos contra o `REGISTRY` completo (não só grep pontual por tema), poderia achar duplicações semelhantes antes que consumam mais ciclos. Morte: se a checagem sistemática não achar mais nenhum caso, a lição vira só a correção pontual do STV, sem virar tarefa recorrente. **[+27/jul, evidência nova — segundo caso do mesmo padrão, em outro lab]** o briefing `IPR/B-001` (26/jul) fez o portão do brain, localizou a fronteira **F-09**, concluiu "F-09 trabalha fórmula fechada `c_k(p)`, pergunta estruturalmente diferente" e **descartou** — sem notar que **`C-074`** (✅ 23/mai, fórmula fechada `c₄(P_p)` via Somas de Jacobi, 147 primos) entregava de graça o oráculo de ground truth para a contagem `N_4(Paley)` que o próprio briefing ia mandar computar do zero. Pego no ciclo seguinte (27/jul) e incorporado ao `IPR/B-002`. Diferença em relação ao caso STV: aqui não houve duplicação de trabalho (a razão `δ_4` é objeto distinto), mas **subutilização** — o REGISTRY foi lido e mesmo assim o ativo não foi usado. Sugere que o levantamento desta OP procure as duas coisas: claim duplicado *e* claim confirmado que um lab poderia estar usando e não usa. **[+29/jul, terceira evidência — o achado não se propaga nem DENTRO do lab que o fez]** a nota `STV/N-001` (29/jul) confirmou a identidade com C-075 termo a termo (12 termos, 0 divergências; erro absoluto **0** em 15 primos; `c5_final_verify.js` re-executado, 147/147). Mas, no mesmo intervalo, a trilha T1 do `SCHEDULER_PESQUISA.md` do próprio `STV` rodou `S1-229`–`S1-233` (27–28/jul) procurando precedência **externa** para `K₄(G₂(q))`/`K₅` e fechou em `referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md` com *"originalidade não provada"* — documento que **não cita C-075**, embora o precedente interno estivesse registrado em `pesquisa/estado.md` desde 27/jul. Ou seja: o furo não é só "labs não leem o REGISTRY"; é também que **um achado registrado num artefato do loop não alcança o fluxo próprio do mesmo lab**, porque os dois fluxos não compartilham superfície de status. Amplia o escopo do levantamento desta OP: além de comparar labs × REGISTRY, verificar se cada lab com **fluxo duplo** (loop + scheduler próprio — hoje só o `STV`) propaga achados de um para o outro. Correção pontual já aplicada no `STV/LOG_PESQUISA.md` (itens 6, 10 e 11). **[+30/jul — DECISÃO DO DONO sobre o escopo, delegada: a investigação VALE, mas como VARREDURA ÚNICA E LIMITADA, e NÃO vira lab.]** Entregável definido: tabela curta *objeto central de cada lab ativo × claim `C-NNN` correspondente, ou "nenhum"*, obtida por `grep` de **constantes e termos técnicos exatos** contra o `REGISTRY.md` inteiro (`LT-008`), **não por tema**. Custo: leitura, zero computação. **Critério de descarte declarado antes de rodar:** se não achar nenhum caso novo, a lição fica sendo a correção pontual do `STV` e esta OP **fecha** — não vira tarefa recorrente. **Por que não vira lab:** não é pesquisa, é higiene de acervo, e criar lab violaria o critério 4 do curador ("é pesquisa e não engenharia"). **O QUANDO continua sendo do curador.** Em 30/jul também foram aplicadas as 3 correções de linguagem no `README.md` do `STV` (autorização explícita do dono), fechando o lado (a) |
| OP-035 | Catálogo de **oráculos de ground truth** já confirmados no `REGISTRY`, indexado por quantidade computável | IPR / briefing `B-002` (portão do brain do ciclo do diretor, 27/jul) | F-09, F-03, ALL | 27/jul | O `AGENTS.md` §30 exige que todo programa novo comece verificando ground truth tabelado, mas cada lab hoje descobre sozinho **o que** pode servir de tabela — e às vezes não descobre. Caso concreto que originou o registro: o `IPR` ia contar `K₄` em grafos de Paley por força bruta, sem oráculo independente, enquanto **`C-074`** (✅ 23/mai, `c₄(P_p)` fechada via Somas de Jacobi, `c₄ = p·full_sum/1536`, 147 primos, `labs_archive/ramsey_paley_clique/src/c4_corrected.js`) dá o valor exato de graça. O mesmo vale para `C-075` (`c₅`), a fórmula `T = q(q−1)(q−5)/48` (`c₃`) e `C-100`/`C-101` (espectro do grafo de coprimalidade, `λ₁/N → 0.67846226`, energia `6/π²`). **Entregável:** uma tabela curta — *quantidade computável → claim `C-NNN` → script/arquivo que a produz → faixa verificada* — cobrindo o que os labs ativos realmente computam (contagens de clique em Paley, espectro de coprimalidade, contagens de primos). **Custo:** baixo; é leitura do REGISTRY + os artefatos citados, sem computação nova. **Por que vale:** ground truth barato é o controle mais eficaz do projeto (§30) e o único que pega erro de implementação antes de virar resultado. **Morte:** se ao percorrer o REGISTRY sobrarem menos de ~5 quantidades reutilizáveis, o catálogo não se justifica — vira uma nota de rodapé no `AGENTS.md` §30 e pronto. **Relação com OP-034:** mesma raiz (o REGISTRY não é consultado como ativo), lados opostos — a OP-034 procura duplicação a evitar; esta procura ativo a reusar. **[+29/jul, requisito novo de desenho — a tabela precisa de uma coluna a mais]** ao reusar `c5_final_verify.js` (C-075) como ground truth, a nota `STV/N-001` constatou que o script **calcula** `c5_formula` (linha 48) mas o critério de aprovação compara **apenas** `c3_formula` contra `d.c3`: o `147/147 PASS, p≤1997` é concordância em **`c₃(Γ)` e só nela**, e o elo `c₅ = p(p−1)/40·c₃(Γ)` está verificado noutro artefato, por dupla contagem de incidências, em **4 primos** (`p ∈ {29,37,41,53}`). Logo o catálogo desta OP precisa separar **"quantidade asserida"** de "script" e de "faixa verificada" — citar a manchete `N/N PASS` como cobertura do que o script calcula superestimaria o elo mais frágil por um fator de ~37 neste caso. Um catálogo de oráculos que propaga manchetes é pior que nenhum, porque parece autoritativo. Generalizado em `labs/_governanca/LICOES-TRANSFERIVEIS.md` `LT-014` |
| OP-037 | **Vão declarado da literatura:** não há assintótica de contagem de subgrafos para grafos aleatórios uniformes cuja sequência de graus se afasta de `λn` por `Θ(n)` — exatamente onde vivem os grafos aritméticos do projeto | IPR / nota `N-002`, item 2 (levantamento `L-001`, fontes primárias em PDF) | F-09, F-03, F-05 | 28/jul | **Registro, não julgamento** (o curador decide se vale). O levantamento `L-001` do lab `IPR` fechou os dois lados do ramo Paley por teorema — numerador via quasialeatoriedade (Chung–Graham–Wilson, *Quasi-random graphs*, Combinatorica 9 (1989) 345–362, propriedade `P1(l)`, reproduzida como Teorema 2.6 do survey Krivelevich–Sudakov `arXiv:math/0503745`; Teorema 4.10 de Alon dá o limiar `q ≫ 4^{k−2}`) e denominador via **Greenhill–Isaev–McKay**, *Subgraph counts for dense random graphs with specified degrees*, **CPC 30 (2021) 460–497** (`arXiv:1801.09813`). Mas o resultado de GIM cobre só a faixa `d_j = λn + O(n^{1/2+ε})`. **O grafo de coprimalidade está fora dela por uma ordem inteira:** os graus seguem `≈ N·φ(i)/i` e `φ(i)/i` varia de ~0,3 a 1, ou seja desvio `Θ(n)`, não `O(n^{1/2+ε})`. **Consequência já observada:** é *por isso* que o ramo Paley do `IPR` virou validação numérica da literatura enquanto o ramo TCG continua aberto — a assimetria não é preferência do lab, é onde a literatura termina. **A oportunidade:** a faixa de graus fortemente heterogênea é onde vivem quase todos os grafos aritméticos deste projeto (coprimalidade `C-100`/`C-101`, e qualquer construção com hubs primos), e ela não tem `E[N_k]` assintótico conhecido. Duas leituras possíveis, e **não decido qual**: (a) o vão é real e o projeto poderia atacá-lo — teórico, alto risco, alto retorno; (b) o vão é aparente e existe literatura fora do vocabulário buscado (grafos com sequência de graus power-law / inomogêneos, Bollobás–Janson–Riordan). **Primeiro passo barato, e ele já está despachado:** o item 2 do briefing `IPR/B-004` (28/jul) encomenda exatamente essa busca, com fonte primária verificada; a resposta entra na nota `N-003`. **Se (b) for o caso, esta OP se descarta sozinha** — e o custo terá sido uma busca bibliográfica. **Não duplica OP-036** (descartada em 28/jul), que era sobre taxa de convergência quasialeatória **no lado Paley**, já respondida; esta é sobre o **denominador no lado heterogêneo**, que a `L-001` explicitamente deixou em aberto. 🟡 **29/jul (curadoria): MANTIDA PENDENTE COM NOTA — falta o critério 1 (hipótese com critério de morte), e a fronteira do critério 3 com o `IPR` está indefinida.** O primeiro passo barato **já voltou, e não deu a leitura (b)**: a nota `N-003` do `IPR` (28/jul, item 2 → levantamento `L-002`, PDFs primários extraídos e lidos) confirma o vão. Greenhill–Isaev–McKay, condição (1.2) lida verbatim (`‖Δ‖_∞ ≤ n^{1/2+ε}`), **sem** extensão, problema em aberto ou ressalva sobre faixa larga dentro do artigo; e o atalho canônico está **provado não servir** — Squartini–de Mol–den Hollander–Garlaschelli, PRL 115, 268701 (2015): grafos com número de arestas dado são ensemble-equivalentes, com **sequência de graus** dada **não são**. O vão fica **mais estreito e melhor definido** do que esta OP registrou: falta assintótica **microcanônica** para graus `Θ(n)`-heterogêneos (o lado canônico o β-model já cobre e não fecha a pergunta, porque o `δ_k` é contra o microcanônico). A violação virou **medida**, não argumento: `(grauMax−grauMedio)/n` = 0,351 / 0,364 / 0,362 / 0,372 em n=30/40/50/60, **não decrescente**, contra o `≤ n^{−1/2+ε}` = 0,183 / 0,158 / 0,141 / 0,129 que (1.2) exigiria. **O que falta para virar lab, explicitamente:** (i) **critério 1** — a OP enuncia um vão bibliográfico, não uma hipótese; destrava escrevendo um candidato explícito a `E[N_k]` microcanônico (ou ao fator de correção sobre o canônico) com critério de morte numérico, p.ex. *"falso se o candidato errar `⟨N_k(swap)⟩` medido por mais de X % em k=3,4,5 nas escalas já contaminadas `n∈{30,40,50,60}`, com verificação no holdout `n∈{80,100,120}`"*; (ii) **critério 3 — fronteira com lab inscrito**: o objeto (TCG, `δ_k`, null de swap, holdout limpo) é do `IPR`, que não posso tocar; decidir se isto é item de fila do `IPR` ou lab novo é do dono; (iii) **critério 5** — a rota teórica (enumeração assintótica microcanônica à la Isaev–McKay) exige maquinaria analítica que o projeto não tem instalada; a rota numérica está instalada, mas dentro do `IPR`. **Critério 6 (teto, Artigo 5):** pelo lado numérico o teto é conjectura com evidência, nunca teorema; pelo lado teórico é problema aberto da área com especialistas ativos — alto risco e alto retorno, e **não** é validação de literatura, porque a ausência foi verificada em fonte primária. **Não descartada, ao contrário da OP-036:** a pergunta central desta OP não foi respondida — foi confirmada e afiada. **[+30/jul, ciclo 8 do diretor `IPR` — reusada corretamente uma vez, quase reaberta por engano na sequência.]** A nota `N-006` (`IPR/B-007`) citou o mesmo par. (numerador `N_k(TCG_n)` = Tóth 2002; denominador = Greenhill-Isaev-McKay) e tratou o denominador como "não conferido" antes de despachar novo item bibliográfico — o diretor corrigiu ao processar a nota: esta OP **já fechou** essa pergunta com medida exata (`‖Δ‖_∞/n` = 0,351–0,372, não decrescente, contra o teto 0,183–0,129 da condição 1.2), e o briefing seguinte (`B-008`) foi reescrito para verificar **apenas** a extensão mais recente não examinada aqui (arXiv:2510.24276), não o paper-base. Registrado porque quase houve reabertura de pergunta já respondida — o mesmo risco que esta OP existe para vigiar em sentido inverso (labs não lendo o que já sabem). **[+01/ago, `IPR/N-007` — o vão CONTINUA, agora com dois artigos que o excluem por mecanismos diferentes, e apareceu um terceiro candidato ainda não examinado.]** A verificação encomendada pelo `B-008` está feita e o resultado é **NÃO COBRE**: Larkin–McKay–Tian, *"Subgraphs in random graphs with specified degrees and forbidden edges"*, **arXiv:2510.24276v1** (28/out/2025), lido em fonte primária (HTML oficial do arXiv; §1, §2.1, §3, §4, §5, §8 e referências — §6/§7 de prova não lidas e isso está declarado na nota). **Duas correções factuais que a nota trouxe e que esta OP incorpora:** (i) esse artigo **não é extensão** do arXiv:1801.09813 — o paper de 2021 **não consta da lista de referências** dele; o que ele estende é a linhagem esparsa/de switchings (*"extends the results of Gao and Ohapkin (2023) and McKay (1981, 2010)"*), logo a pergunta "essa extensão relaxa a condição (1.2)?" era mal-posta; (ii) os próprios autores declaram a exclusão do regime denso por escrito, §2.1: *"Their results cover dense degree sequences which our theorems do not cover, while our results allow some vertex degrees to differ substantially from the average degree"* — e o `TCG_n` é denso (densidade 0,6220–0,6368 nas 4 escalas, `N-006` §5.1). O artigo também **não** fornece a razão `N_k(real)/⟨N_k(null)⟩`: seu objeto é `P(X ⊆ G)`/`P(Y ∩ G = ∅)` para `G` sorteado, isto é, só o denominador, e nem na forma de contagem esperada de `K_k`. **Terceiro candidato, registrado e NÃO examinado:** Isaev–McKay, *"Asymptotic enumeration of graph factors by cumulant expansion"*, **arXiv:2508.18731** (26/ago/2025), referência [4] do artigo acima, citada em §2.1 como *"provided a formula for the number of factors with given degrees in a specified dense graph, allowing a very wide degree variation"*; abstract verbatim: *"Let `G` be a dense graph with good expansion properties and not too close to being bipartite … The average degree can be any power of `n` and the variation in degrees can be very large."* **Isto é exatamente a conjunção que os outros dois excluem** — denso **e** variação grande de graus —, e portanto é o candidato mais forte já visto para **fechar este vão**. Ninguém leu o enunciado do teorema; a `N-007` registrou a citação e parou, corretamente. **Quem decide o que fazer com ele:** o diretor do `IPR` optou, em 01/ago, por **não** gastar um quarto ciclo bibliográfico e por embutir a questão como pergunta obrigatória ao revisor do pré-parecer `T-009` (*"o esboço é devolvível só por declarar um teto que depende de uma referência que ele mesmo nomeia e não leu?"*) — se o parecer disser que é fatal, a leitura do teorema vira o passo 3 do plano do dono, e ela **fecha a linha ou a libera**. **Consequência para esta OP:** enquanto o arXiv:2508.18731 não for lido, o enunciado honesto do vão é *"sem cobertura publicada **conhecida**, com um candidato forte não verificado"* — **não** "sem cobertura publicada" **[+02/ago — o pré-parecer respondeu, e a resposta é SIM: fatal para o desenho da proposta.]** O `PP-001` (lab `IPR`, 01/ago) concluiu que o esboço de `IPR-P-002` é **devolvível só por isto** — *"o item (7) faz uma afirmação positiva cujo valor-verdade o próprio autor declarou desconhecido, no mesmo arquivo"* — e que **não há conserto menor** que ler o enunciado do teorema: ou o teto é o denominador, ou o teto é zero. O diretor do `IPR` despachou a leitura como **item 0 do briefing `B-009`** em 02/ago, com condição de aborto declarada: **se arXiv:2508.18731 cobrir, a linha `δ_k` é arquivada** e esta OP passa a ter resposta (o vão deixa de existir). Se não cobrir, o vão fica registrado com **três** artigos que o excluem por mecanismos diferentes, o que é evidência bem mais forte do que com dois. **Nenhum dos dois desfechos deixa a OP como está.** **[+03/ago, `IPR/N-008` — terceiro candidato NÃO COBRE; o vão permanece, mas a linha experimental foi encerrada.]** A leitura do enunciado de `arXiv:2508.18731` retornou **NÃO COBRE** o regime do `TCG_n`, portanto o vão microcanônico desta OP continua matematicamente aberto e agora está excluído por três artigos com hipóteses distintas. Isso não reabre a agenda do IPR: `pesquisa/lab/scratch/B009-alvo-convergido.js` gera a quantidade booleana `tcgDentroDaFaixa_k(F)`, e a `N-008` registra `true` para cada célula `k=3,4,5` no alvo de mistura convergido. Logo o resíduo que sustentaria a linha `δ_k` não discrimina o objeto; o lab arquivou a linha como negativo limpo, sem proposta ou promoção. A OP fica pendente como pergunta teórica, não como experimento do IPR. ⚪ **05/ago (curadoria, varredura): POSSE DO OBJETO EXTINTA — registro de estado, não decisão.** A nota de 29/jul mantinha esta OP pendente por três motivos, e o **(ii)** era *"critério 3 — fronteira com lab inscrito: o objeto (TCG, `δ_k`, null de swap, holdout limpo) é do `IPR`, que não posso tocar"*. Esse motivo **caiu**: pelo `NUCLEO.md` §5 (evento 1), o `IPR` arquivou a linha `δ_k` em 03/ago (`LABS-INSCRITOS.md`; `pesquisa/estado.md`: *"Fase atual: sem linha científica ativa"*). Logo o critério 3 está resolvido e esta OP é **elegível a (a)**. **O que NÃO caiu, e é o que ainda a segura:** o motivo **(i)** — o critério **1** continua falhando, porque a OP enuncia um **vão bibliográfico**, não uma hipótese; destrava escrevendo um candidato explícito a `E[N_k]` microcanônico (ou ao fator de correção sobre o canônico) com critério de morte numérico. Isso é **formulação**, não informação: nenhuma sonda pode ir buscá-lo. **Nada decidido hoje sobre esta OP** (uma decisão por despertar). |
| OP-043 | **A decomposição de `c₄(Γ_e)` foi inteiramente derivada e testada no regime onde o alvo é ZERO — e os 27 primos onde ele não é já estão em disco, sem nunca terem sido usados** | STV / ciclo ocioso do diretor 01/ago (`pesquisa/direcoes.md`, `D-003`) | F-09, F-03 | 01/ago | **Registro, não julgamento** (o curador decide se vale). **O fato, com fonte regenerável (§43).** A trilha `S1-245`–`S1-296` do `SCHEDULER_PESQUISA.md` do `STV` decompõe `M4` (numerador de `c₄(Γ_e)`) em blocos fechados `B2`…`B6` por grau, ajustando cada órbita contra uma biblioteca fixa de famílias baseline. Treino **e** holdout usam `p ∈ {13,17,29,37,41,53}` (`teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md`, seção "Predição"; mesmo conjunto em `S1-265`, `S1-276`, `S1-278`, `S1-281`, `S1-283`, `S1-288`–`S1-292`). Em `resultados/tabela_bruta_c4_gamma_k6.csv` (38 linhas, `p` de 5 a 401) a coluna `c4_gamma_edge_01` vale **0 em 11 primos** — `{5,13,17,29,37,41,53,61,73,89,101}` — e é não-nula nos outros **27** (`p=97` é o primeiro, `c₄=70`); `validacoes/auditoria_prefixo_quintico_c4_gamma.py` define `m4 = SCALE_M4·c4` com `SCALE_M4 = 24·2¹⁴ = 393216`, logo `M4 = 0` exatamente onde `c₄ = 0`. **Os seis primos de treino+holdout da derivação orbital inteira caem todos dentro do conjunto degenerado.** **O que NÃO é, para não superestimar:** as auditorias de prefixo (`S1-253`, `S1-261`, `S1-272`) rodam sobre as 38 linhas (`linhas=38` em `resultados/auditoria_prefixo_quintico_c4_gamma.txt`), então o resíduo **agregado** já é avaliado fora do regime degenerado — o vão é no nível **orbital**, onde as famílias foram escolhidas. Também não é alegação de erro: os valores por órbita são não-nulos mesmo com soma zero, logo os ajustes são genuinamente restringidos. É **cobertura**, não sinal. **A oportunidade:** quando o grau 7 fechar (`R_ge7 → 0`), existe um teste out-of-sample **decisivo e quase gratuito** — o prefixo fechado `P_total(p,u_p)` reproduz `M4 = 393216·c4_gamma_edge_01` exatamente, em inteiros, nos 27 primos `p = 97…401`? Nenhum participou da escolha de família de nenhuma órbita, e o custo é avaliação polinomial sobre 38 linhas de CSV, **zero enumeração orbital**. É o único teste hoje disponível que separa *"identidade"* de *"ajuste em 6 pontos onde o alvo é zero"*. **Risco de ser vacuamente forte, declarado antes:** boa parte dos blocos fecha por soma de órbitas derivadas, não por regressão (`S1-250`, `S1-260`, `S1-271`); acertar em `p≥97` seria então consequência da álgebra. Quem executar tem de separar órbita a órbita **o derivado** do **ajustado contra a biblioteca** — as `35` `SEM_AJUSTE_BASELINE` do grau 7 (`S1-292`) são o marcador honesto disso. **Critério de morte, explícito:** encerrada se (a) o grau 7 não fechar — o subtotal está adiado pela própria fila do scheduler até explicar a anomalia de `p=41` (resíduo `24 mod 36`, `S1-295`) —, ou (b) a separação derivado × ajustado mostrar que nenhum bloco depende de escolha de família, caso em que o teste não é evidência sobre `c₄(Γ_e)`. **Teto de recompensa (Artigo 5):** **validação/higiene de método**, nunca resultado novo — o objeto vizinho `c₄(P_p)` já é o claim `C-074` (23/mai) e a camada `c₃`/`c₄` é conhecida (Dawsey–McCarthy, EPS 1981). ⚠️ **Cautela §44 / `LT-003`:** `P_total` contém `u_p`, ingrediente aritmético, logo **não** avaliável em `p` composto/negativo/zero — mesmo vão que a `D-001` do `STV` e o `T-001` de `DIRECOES-TRANSVERSAIS.md` propõem fechar; foi essa classe de erro que custou a retratação do `c₇` (R-13), no mesmo lab. Aplicam-se também `LT-007` (features vs pontos) e `LT-014` (o `PASSOU` cobre só o que entra na asserção). **Governança — o motivo de estar aqui e não num briefing:** pela regra de convivência do `STV` (`LABS-INSCRITOS.md`) o diretor do loop **não inventa agenda** para este lab, e a "Fila atual priorizada" hoje está no red team de `p=41` (`S1-296`, READY). O loop **não pode** despachar isto agora; o momento natural é quando o item 3 daquela fila fechar. **Não duplica `OP-039`** (lá o objeto é `c₅`/`C-075` e a oportunidade é compor uma **prova**; aqui é `c₄(Γ_e)` e a oportunidade é **validar cobertura**) **nem `OP-018R`/`OP-033`** (`c₆`/`W₃`, bloqueadas atrás dos gates — nada aqui os toca) — **[+04/ago, ciclo do diretor — o critério de morte (a) disparou na letra, e o scheduler chegou sozinho ao princípio desta OP.]** Entre 01/ago e 04/ago o `SCHEDULER_PESQUISA.md` do `STV` avançou de `S1-296` para `S1-311` (15 tarefas) e **o grau 7 não fechou**; a rota morreu em três etapas, todas com fonte regenerável: (i) `S1-298`/`S1-299` estabeleceram `grau7+grau8 ≡ 0 (mod p−5)` nos **mesmos** seis primos `{13,17,29,37,41,53}` (`validacoes/auditoria_cancelamento_grau7_grau8_multi_primos.py`), com `p=41` o único de resíduos individuais não nulos (`g7=24`, `g8=12`); (ii) `S1-302` estendeu para `p=61` e **refutou o fechamento uniforme** (`e7_res=40`, `e8_res=0`, `e7+e8_res=40 mod 56`, com `d4_ok=True`), e a contra-auditoria P0 `S1-303` **confirmou o contraexemplo** (`direct_pattern_match=True`, `previous_csv_mismatches=[]`); `S1-304` reproduziu a falha em `p=73` (`40 mod 68`) e `p=89` (`60 mod 84`); (iii) o agregado sobrevivente `sum_{d≥1} e_d` foi mostrado **tautológico** em `S1-305` (`validacoes/explicacao_soma_positiva_produto_sinais.py`): em `p=61,73,89` **todos** os padrões têm `zeros=0` e `negs>0`, logo `prod_i(1+s_i)−1 = −1` ponto a ponto e a soma é `−|D4|` — divisível por `p−5` por construção de escala finita, **não** por sinal modular. **E o ponto que mais importa para esta OP:** `S1-306` testou o produto global em **`p=97`, o primeiro primo com `c₄(Γ_e) > 0`** (`c4=70`, `N_all_positive=1680`) e ele **falha**: `2^14·N_all_positive − |D4|` tem resíduo `8 mod 92`. `S1-307` fixou então um **novo gate** que é, sem citá-la, o princípio desta OP — *todo agregado candidato deve sobreviver a `p=61,73,89,97` e declarar dependência de `\|D4\|`/`c₄(Γ_e)`*. `S1-308` está `PIVOT` (nenhum agregado corrigido não-trivial), `S1-309` reprovou cinco agrupamentos por `(zeros,negs)` em `29/29` linhas e `S1-311` está `READY`. **Consequência para o julgamento do curador:** o teste desta OP **continua não executado e ficou mais distante**, porque o pré-requisito (`R_ge7 → 0`) não chegou — o critério de morte (a) registrado em 01/ago está satisfeito ao pé da letra, e a leitura conservadora é **fechar esta OP** ou reescrevê-la sem o pré-requisito. O que **não** morre é a observação de cobertura, e ela ficou mais forte: `p=61,73,89` **também** são degenerados (`c₄=0`), logo a refutação de (ii) ocorreu **ainda dentro** do estrato degenerado, e o único ponto não-degenerado já tocado (`p=97`) **também** reprovou. Os `26` primos restantes com `c₄≠0` seguem em disco, intocados por qualquer ajuste orbital. Generalizado em `_governanca/LICOES-TRANSFERIVEIS.md` `LT-021`; ver também `OP-052` |
| OP-044 | **A validade assintótica da CUN está fundada numa conjectura que o próprio projeto registra como REFUTADA.** `labs/crivo_tensorial_bridge/analise_asintotica_cun.md` §5 deriva `lim R(k) = 1` da **conjectura de Hooley** (`G(x;q) ~ x log q`), e conclui que a CUN vale assintoticamente. Mas o campo de evidência de **C-109** cita como sua própria fonte Fiorilli–Martin, ***Disproving* Hooley's Conjecture** (`arXiv:2008.05837`), da qual registra um `G(x;q) = Ω(x (log₃ x)²)` **incondicional para todo `q` fixo**. Se a normalização for a mesma, `V̂(k,x) = G/x` é **ilimitada em `x`** com `k` fixo — e então a CUN, enunciada *"para todo `x >= q²`"*, é **falsa para todo `k >= 2`**, por teorema publicado, e a hipótese de **C-111** precisa ser reescrita como cota **num intervalo** de `x`, nunca uniforme | CTB / briefing `B-001` (portão do brain, ciclo 1) | F-03, F-04, O-06 | 01/ago | ⚠️ **Registro, não julgamento — a leitura de Fiorilli–Martin é de SEGUNDA MÃO** (via o campo de evidência de `C-109`); a fonte primária é a Frente A de `B-001` e ainda não voltou. *Precedente que obriga a cautela:* um levantamento deste projeto já atribuiu a dois artigos um mecanismo que nenhum continha, por copiar resumo automático — dois ciclos para retratar. **Consequência se confirmar:** não é só do lab. `C-111` está ✅ no REGISTRY com a hipótese CUN enunciada sem restrição de intervalo, e o paper 10 (`artigos/10_rh_primorial_obstructions/`) consome essa cadeia. **Consequência se NÃO confirmar:** a §5 continua de pé e o limite de `R(k)` passa a depender do ajuste que a auditoria de 01/jun já declarou INCONCLUSIVO (3 parâmetros / 6 pontos; leave-one-out move `L` entre 0,799 e 1,147 — **atravessa 1,0**). **Nos dois ramos há trabalho.** Não duplica `OP-024` (lá o objeto é o crux não-circular σ=0.5 vs σ=0.6; aqui é o quantificador em `x` do enunciado da CUN), mas **responde** a pergunta de regime que a nota de curadoria de `OP-024` deixou em aberto em 26/jul |
| OP-048 | **O script que produz a manchete de `C-010` rotula 3 das suas 8 curvas com o discriminante errado — e a correção já existe DENTRO do lab, num arquivo vizinho, sem nunca ter sido aplicada.** Quanto da manchete "8 discriminantes" é o que ela diz ser? | `SCH` / nota `N-001`, item 1 (defeito de fonte achado ao auditar a quantidade asserida, `LT-014`) | F-02 | 02/ago | **Registro, não julgamento** (o curador decide se vale). Medido em `s0_diag_curvas.js` por j-invariante + determinação empírica do disc CM via `4p − a_p² = \|D\|b²` em até 40 primos ordinários: em `codigo/conjectura_ressonador.js` (linhas 53-62), `A=−120,B=506` está rotulada `−11` mas é **`−27`** (`j = −12288000`, corpo `Q(√−3)`); `A=−595,B=5586` está rotulada `−19` mas é **`−28`** (`j = 16581375`, corpo `Q(√−7)`); `A=−7370,B=243528` está rotulada `−43` e **não é curva CM nenhuma** (`j = 846473940.03…`) — é erro de transcrição: a curva canônica de `−67` é `y²+y = x³−7370x+243528` e o `+y` se perdeu na conversão para forma curta. As outras 5 linhas (`−3,−4,−7,−8,−12`) conferem. **O agravante é o mecanismo, não o erro:** `codigo/correcao_e_funcao_L.js`, linhas 6-17, **já documenta exatamente isso** (*"as curvas para disc −11, −19, −43 estavam ERRADAS"*) e dá a lista canônica — a correção foi registrada num arquivo e o script que gera o número citado nunca foi tocado. **A pergunta de pesquisa:** rodar o pipeline nas curvas de disc **−27** e **−28** (ordens não-maximais / condutor > 1) e na não-CM responde quanto a manchete agregada sobre "8 discriminantes" está contaminada, e se ordens não-maximais obedecem a mesma lei `(D/q)` que as 7 maximais obedecem. ⚠️ **Isto NÃO contesta `C-010`:** a `N-001` refez tudo nas **7 curvas canônicas de classe 1** (`j` conferido contra os valores tabelados) e a separação split/inerte se confirma nelas, `ratio ∈ [2.58, 2.94]`. O que está em questão é a **cobertura declarada** da manchete (`LT-014`), não a validade do claim. Re-rotular `C-010` é Artigo 7.2/7.6 — escalada ao dono. **Custo:** baixo; o motor já existe e `D ∈ {−27,−28}` está **fora** da faixa que o `B-001` autorizou, por isso a `N-001` registrou a necessidade e **não rodou** |
| OP-047 | **Limiar de classificação constante contra um valor neutro que depende do parâmetro: `AMP/SUP/NEU` tem falso positivo estrutural em `q` pequeno.** | `SCH` / nota `N-001`, seção "Achado não previsto" (efeito lateral; ninguém pediu) | F-02 | 02/ago | **Registro, não julgamento** (o curador decide se vale). `codigo/conjectura_ressonador.js`, linha 111, classifica com limiar **fixo**: `excesso > 1.2 ⟹ "AMP"`, `< 0.8 ⟹ "SUP"`, senão `"NEU"`. Mas o item 2 da `N-001` deriva, por contagem exata de classes de conjugação em `GL₂(F_q)`, que o valor neutro — o de uma curva **sem CM** — **não é 1 e depende de `q`**: `excesso₀(q) = q(q³−2q)/((q²−1)(q²−q))`, valendo **1.198** em `q=5` e caindo para **1.021** em `q=47`. Em `q=5` o limiar de "amplificação" está a **0.002** do valor neutro. Medida que fecha o argumento: a curva **sem CM** `y²=x³+3x+5` dá `excesso = 1.2064 ± 0.0076` em `q=5` (`s4_generica.js`, `p ≤ 10⁶`, 78 495 primos) — ou seja, cai em **`"AMP"`** por flutuação amostral, sem ter CM nenhuma. **Consequência:** toda leitura qualitativa `AMP/SUP/NEU` desse script em `q` pequeno é não-informativa, e o conserto é uma linha — comparar contra `excesso₀(q)` em vez de contra `1.2`/`0.8`, ou reportar `z` binomial contra o neutro. **Estrutura abstrata (transferível, e é por isso que está aqui):** um limiar constante só é honesto se o valor neutro da estatística for constante; quando ele é função de um parâmetro varrido, o limiar codifica um viés que varia ao longo da varredura. Generalizado em `_governanca/LICOES-TRANSFERIVEIS.md`. **Custo:** trivial de verificar; já verificado. O que falta é decidir se algum número já publicado do projeto depende dessa rotulagem |
| OP-049 | **`C-109` cita o teorema errado, e `C-111` está condicionado a uma hipótese hoje conhecidamente FALSA como quantificada.** Duas correções no `REGISTRY.md` que só o dono aprova (§41 / Artigo 7.6) | `CTB` / nota `N-001` (leitura de fonte primária, Frente A do `B-001`), via o diretor do loop | F-03, F-04, O-06 | 2026-08-03 | **Registro, não julgamento** (o curador decide se vale; a **edição** é do dono). Fecha a pergunta que `OP-044` deixou aberta — lá a leitura de Fiorilli–Martin era **de segunda mão** e a OP advertia explicitamente isso; agora foi lida em **fonte primária** (PDF de `arXiv:2008.05837`, 20 páginas, extração arquivada em `labs/crivo_tensorial_bridge/pesquisa/lab/scratch/fm_2008.05837_extracao.txt`). A precaução era justificada: **a primeira tentativa, via HTML derivado (`ar5iv`), atribuía ao Theorem 1.2 um conteúdo que o PDF desmente, e foi descartada.** **(1) Erro de atribuição.** O campo de evidência de `C-109` afirma *"F–M Thm 1.2 dá, incondicionalmente, `G(x;q)=Ω(x(log₃x)²)` para todo `q` fixo"*. Esse enunciado é o **Theorem 1.4** (p. 2, eq. (8)); o **Theorem 1.2** tem `q` **amarrado a `x`** por `q ≍ h(x_q)` e não fala sobre `q` fixo. A confusão provavelmente vem de o segundo ramo do Thm 1.2 exibir o mesmo fator `(log q + log₃x_q)²`. **A conclusão de `C-109` NÃO muda** — o Thm 1.4 é incondicional (a prova, p. 17, bifurca em `GRH(χ)` falsa/verdadeira e os dois ramos entregam) e dá o mesmo `Ω`. É citação errada, não claim errado. **(2) Consequência material, e essa não é cosmética.** A definição operacional deste lab satisfaz `v̂(k,x) = var_a·φ(q)/x = V_Λ(x;q)/x` como **identidade exata** — verificada célula a célula contra a definição literal de F–M (peso `Λ`, soma restrita a `(a,q)=1`, média empírica subtraída) **e** pelas duas rotas independentes que o próprio código checa (resíduos e caracteres, `identity_err ≤ 1e-9` nos 12 pontos). O Thm 1.4 enuncia o `Ω` para `V_Λ` **explicitamente**. Logo `v̂(k,·)` é **ilimitada em `x`** para `q = P_k#` fixo, e **nenhuma** cota `v̂ ≤ C(k)` com quantificador universal em `x ≥ q²` é sustentável, **para nenhum `k ≥ 2`** — nem `k ln k`, nem `(k ln k)²`. A hipótese CUN de `C-111` precisa virar cota **num intervalo** `x ∈ [q², X₀(k)]`, ou cota **em média sobre `log x`** (que é a forma com suporte: o próprio Hooley provou a versão integrada sob GRH). `C-111` continua **correto como implicação**; o que está errado é a hipótese ficar sem intervalo. **Nada foi editado no `brain/`.** Registrado também em `labs/crivo_tensorial_bridge/pesquisa/estado.md`, "Pendências de escalada ao usuário", como `P-ESC-001`. **O que o dono precisa decidir:** (i) corrigir a citação em `C-109` (Thm 1.2 → Thm 1.4); (ii) reescrever a hipótese de `C-111` com intervalo explícito, ou anotá-la como condicional a hipótese falsa-como-enunciada. **Alcance:** o paper 10 (`artigos/10_rh_primorial_obstructions/`) consome essa cadeia 🔴 **04/ago (curadoria): ESCALADA AO DONO — destino (d). Permanece em §1; não vira lab, não é encaminhável, e eu não posso executá-la.** Primeira avaliação desta OP (registrada ontem pelo `CTB`, via o diretor). **Os dois fatos foram CONFERIDOS em fonte primária por mim, não aceitos de segunda mão** — li a extração arquivada do PDF de `arXiv:2008.05837` (`labs/crivo_tensorial_bridge/pesquisa/lab/scratch/fm_2008.05837_extracao.txt`) e o `REGISTRY.md` lado a lado. **(1) A troca de teorema é real.** O `Theorem 1.2` (p. 2) enuncia `q ≍ h(x_q)`, com o módulo **amarrado a `x`** pela condição (4), e conclui sobre uma proporção positiva de módulos `q` com valores `x_q` associados — **em nenhum ponto sobre `q` fixo**. O `Theorem 1.4` (p. 2) começa literalmente com *"Let `q ≥ 3` be **fixed**"* e entrega `G(x;q) = Ω(x(log log log x)²)` na eq. (8), seguido de *"The same oscillation results hold with `ψ(x,χ)` and `V_Λ(x;q)` in place of `θ(x,χ)` and `G(x;q)`"* — portanto o `Ω` vale para `V_Λ` **explicitamente**, que é o objeto que este projeto usa. O campo de evidência de `C-109` (`REGISTRY.md`, linha 154) diz *"F–M Thm 1.2 dá, incondicionalmente, `G(x;q)=Ω(x(log₃x)²)` para todo `q` fixo"*. **É citação errada; a conclusão de `C-109` não muda**, porque o `1.4` é incondicional (a prova, p. 17, bifurca em `GRH(χ)` falsa/verdadeira e os dois ramos entregam). **(2) A consequência sobre `C-111` também se sustenta.** `C-111` está ✅ com a hipótese CUN escrita como `V̂ ≤ k ln k` para `q = P_k#` e **`x ≥ q²`**, quantificador universal em `x` e sem intervalo. Sendo `v̂(k,x) = var_a·φ(q)/x = V_Λ(x;q)/x` identidade exata (o lab a verifica por duas rotas independentes, `identity_err ≤ 1e-9` em 12 pontos), o `Thm 1.4` com `q` fixo dá `v̂ = Ω((log₃x)²)`, isto é **ilimitada em `x`** — logo nenhuma cota `v̂ ≤ C(k)` universal em `x` é sustentável, para nenhum `k ≥ 2`. **Avaliação contra os 6 critérios, um a um:** **(1) FALHA** — não há hipótese sobre a natureza nem o que testar: o "critério de morte" já foi executado ao abrir o PDF e o `REGISTRY`; os dois fatos **são**, não são conjectura. **(2) não se aplica** — a OP não propõe estatística nenhuma; registro explicitamente para ninguém ler como critério afrouxado. **(3) PASSA** — não re-pesquisa claim confirmado (audita a **citação** de `C-109` e o **quantificador** da hipótese de `C-111`; o conteúdo dos dois segue de pé) e não se apoia em retratado: nenhuma das 13 retratações toca variância de Hooley, Parseval ou CUN — `R-03` é sobre `CLT → π−li` (`C-046`) e `R-04` retratou `C_k = O(k)` **forte**, sendo que `C-111` usa justamente a versão pós-retratação `C_k ≤ k ln k` (`C-003`). **Não é (3b):** o objeto não é do `CTB` nem de lab nenhum — são duas linhas do `REGISTRY.md`, que é do `brain`. **(4) FALHA, e é o critério que decide o destino** — não é pesquisa nem engenharia (§45.2 não se aplica). É **correção do registro consolidado**, Artigo 7.2/7.6 e §41: só o dono edita o `REGISTRY.md`, e eu tenho proibição expressa. **(5) não se aplica** — não falta dado nem ferramenta; o trabalho de apuração está **feito** e arquivado. **(6) declarado** — teto de recompensa **zero em descoberta**: nenhum desfecho produz resultado novo sobre primos. O retorno é que `C-111` deixe de estar ✅ condicionado a hipótese hoje sabidamente falsa como quantificada, e que a cadeia consumida pelo paper 10 pare de herdar isso. **Por que (d) e não (b):** a OP já está completamente formulada e os dois consertos já estão nomeados; o que falta é uma **edição no santuário**, não formulação. **Por que (d) e não (c):** os dois fatos são verdadeiros e verificados em fonte primária — descartar apagaria a única apuração que explica por que a CUN foi enunciada sem intervalo. **Por que (d) e não (e):** encaminhar exige lab dono do objeto; aqui o objeto é o `REGISTRY.md`, e nenhum lab o edita. **O QUE O DONO PRECISA DECIDIR (dois itens, independentes):** **(i)** corrigir a citação no campo de evidência de `C-109` — trocar `Thm 1.2` por `Thm 1.4` (a frase citada é a eq. (8), p. 2); é correção cosmética e o claim segue ✅ intacto; **(ii)** reescrever a hipótese CUN de `C-111` com **intervalo explícito** (`x ∈ [q², X₀(k)]`) ou como **cota em média sobre `log x`** — que é a forma com suporte, já que o próprio Hooley provou a versão integrada sob GRH —, ou então anotá-la como condicional a hipótese falsa-como-enunciada. `C-111` continua **correto como implicação**; o defeito é a hipótese ficar sem intervalo. **Efeito colateral registrado:** isto **fecha a pergunta de `OP-044`**, que advertia estar lendo Fiorilli–Martin de segunda mão — a leitura primária voltou e confirmou. `OP-044` não foi decidida hoje (uma decisão por despertar) e é candidata natural do próximo. **Nada foi editado no `brain/` além desta célula do `ROADMAP.md`, e nada foi escrito dentro do `CTB`** ⛔ **04/ago, mesma data — CORREÇÃO DE ESCOPO pelo dono, anotada e não reescrita (§43).** A avaliação acima **extrapolou meu papel na parte prescritiva**. Curador de oportunidades avalia se uma OP vira lab; **não altera nem propõe alterações ao `REGISTRY.md`** — nem redigindo a edição, nem enumerando "o que o dono precisa decidir" item a item. O bloco "O QUE O DONO PRECISA DECIDIR" acima é, na prática, uma proposta de redação para dois claims, e isso não me cabe: quem propõe correção de claim é o lab que a apurou, pela via da Proposta (§41 / Artigo 7.6), e quem decide é o dono. **O que permanece válido desta linha:** os fatos, que **não são meus** — foram apurados e registrados pelo `CTB` em `pesquisa/lab/notas/N-001-*` e escalados como `P-ESC-001`; e a **conferência** que fiz em fonte primária, que é trabalho de curadoria legítimo (verificar se a OP se apoia em coisa morta ou mal-lida, critério 3). **O que é o veredito curatorial correto, e é só isto:** `OP-049` **não é candidata a lab** — falha o critério 4 (não é pesquisa nem engenharia; é correção do registro consolidado) e o critério 1 (não há hipótese a testar). Ela não pertence à minha fila de decisão e sai dela; o encaminhamento próprio é o canal de Proposta do `CTB` ao dono, que já existe e já foi acionado. **Nenhuma edição foi feita no `REGISTRY.md` em nenhum momento** |
| OP-050 | **A cota da CUN está ABAIXO do que uma atribuição sem estrutura entrega, para todo `x ≳ e·q` — logo ela não é cota folgada: é a afirmação de que os primos batem o acaso** | `CTB` / nota `N-001`, seção "Achado não previsto" item 1 (efeito lateral; nenhuma bifurcação do briefing perguntava isso) | F-03, F-04 | 2026-08-03 | **Registro, não julgamento** (o curador decide se vale). O nulo de embaralhamento uniforme do multiconjunto `Λ` **excede a cota `k ln k`** em **11 dos 12 pontos** medidos (24 seeds por célula): `k=7, x=10⁷` dá `⟨v̂_null⟩ = 15.1156 ± 0.0557` contra `k ln k = 13.6214`; `k=6, x=10⁷` dá `15.1471 ± 0.2385` contra `10.7506`. **Não é anomalia — é aritmética, e a própria nota já continha os dois ingredientes sem juntá-los.** A forma fechada do nulo é `⟨v̂_null⟩ = (1−1/φ(q))·(Σ_{n≤x,(n,q)=1}Λ(n)²)/x`, verificada contra as 24 seeds a **0.01–0.28 σ** para `k ≥ 4`, e ela vale `≈ ln x − 1` (medido: `ln x − 1.01` em `10⁶`, `ln x − 1.00` em `10⁷`); a cota vale `k ln k ≈ ln(P_k#)` a menos de 5 partes em 100 para `k ≥ 4`. O cruzamento cai então em `ln x − 1 ≈ ln q`, isto é **`x ≈ e·q`** — e o **único** ponto que não excede é `k=7, x=10⁶`, exatamente o único com `x < e·q` (`e·q = 1.39·10⁶`). Previsão de **zero parâmetro**, confirmada em 12/12. **Por que isto é oportunidade e não curiosidade:** inverte a leitura da CUN. Uma cota que o acaso viola na maior parte da tabela não é generosa — ela **afirma** que o objeto real bate uma atribuição estruturalmente cega, por uma margem que **cresce com `x`** (o nulo cresce como `ln x`; o real, no intervalo medido, fica entre `0.92` e `1.13` entre `10⁶` e `10⁷`). Mensurável e mensurado: `v̂_real/⟨v̂_null⟩` vai de **0.0038** (`k=2, x=10⁷`) a **0.5714** (`k=7, x=10⁶`), crescendo monotonicamente em `k` nas duas escalas. **Generalização proposta, e é ela que transfere:** *antes* de tratar uma cota conjecturada como cota, meça o que um nulo sem estrutura entrega na mesma normalização — se o nulo a viola, a cota é uma afirmação sobre estrutura, e o desenho experimental correto é o de detecção de sinal, não o de verificação de desigualdade. Registrado como parte de `LT-019` em `labs/_governanca/LICOES-TRANSFERIVEIS.md`. **Ressalva honesta, da própria nota:** em `k = 2,3` o nulo tem `φ(q) = 2, 8` e é dispersíssimo (`σ` de 5.9 a 8.4), com separação dentro de 2σ — **não** se alega separação ali; a leitura vale de `k ≥ 4` (`−3.43 σ`) em diante. **Custo:** zero — os números já estão em `pesquisa/lab/scratch/ckpt_T001.json`, chave `nulo`, campo `v_null_media` |
| OP-051 | **O bloqueio do Artigo 6.4 tem um furo: uma nota SEM o cabeçalho `## Desfecho` nunca dispara o ERRO — é contada como "não aberta"** | `CTB` / ciclo 2 do diretor (achado ao fechar a `N-001`; ninguém pediu) | ALL (todo lab inscrito) | 2026-08-03 | **Registro, não julgamento** (o curador decide se vale; a correção é em ferramenta de governança). **O fato, lido no fonte** (`labs/_governanca/ferramentas/verificar-loop.js`, linhas 147-201): o casamento é `/^##\s+Desfecho/i`. Quando o cabeçalho não casa, o laço de auditoria emite **aviso** e faz `continue` (linha 159-160) — nunca chega ao teste de vencimento que gera `err()`. Pior, o contador independente de `abertas` (linhas 190-199) faz `if (k === -1) return false`, isto é, **trata a ausência do cabeçalho como "nota fechada"**. Resultado: uma nota sem o cabeçalho é simultaneamente reportada como "sem seção Desfecho" e contada em "0 abertas", e **jamais** bloqueia o preflight, por mais ciclos que passem. O bloqueio do 6.4 depende, portanto, de o executor ter escrito o cabeçalho **exatamente** na forma esperada — e o Artigo 6.4 existe justamente porque ninguém fecha nota espontaneamente. **Como apareceu:** a `N-001` do `CTB` usou `## 12. Desfecho` (numerada, como as outras 11 seções dela). Preenchi o desfecho e o preflight continuou dizendo "sem seção Desfecho" **e** "0 abertas" na mesma execução — a contradição na própria saída é o que denunciou o furo. **Escopo medido, e é estreito hoje:** varri as 16 notas dos labs inscritos; **15 usam `## Desfecho`** e só a do `CTB` estava numerada. Já normalizei essa. Ou seja, **não há dívida acumulada** — o risco é prospectivo. **Duas correções possíveis, ambas de uma linha e nenhuma delas minha para fazer** (é ferramenta de governança, e o Artigo 7.5 não disparou porque não é a constituição): (a) tornar o padrão tolerante a numeração — `/^##\s+(\d+\.\s*)?Desfecho/i`; e/ou (b) **promover a ausência do cabeçalho de aviso a erro**, que é a leitura conservadora — hoje a nota que mais precisa do 6.4 (a que nem seguiu o template) é exatamente a que escapa dele. **Custo real:** zero neste ciclo, porque a única nota afetada foi fechada no mesmo ciclo em que o furo apareceu. O custo **evitado** é o modo de falha silencioso: uma nota com cabeçalho fora do padrão pode envelhecer indefinidamente enquanto o preflight informa "0 abertas". É o mesmo padrão do `OP-045` — dois números que vivem em documentos/funções diferentes e ninguém os compara. ✅ **03/ago — CORRIGIDA, por instrução explícita do dono no chat** (o registro acima dizia que a correção não era do diretor; o dono mandou fazer). Aplicadas **as duas** correções, em `verificar-loop.js`: (a) o padrão passou a tolerar numeração — `/^##\s+(?:\d+\s*[.)\-]\s*)?Desfecho\b/i`, que casa `## Desfecho`, `## 12. Desfecho`, `## 12) Desfecho` e `## 12 - Desfecho`; (b) **ausência da seção passou a contar como ABERTA** e a entrar no mesmo relógio (aviso em `validade`, ERRO em `2·validade`) — deliberadamente **não** vira erro imediato, porque uma nota recém-entregue sem a seção ainda não venceu e bloquear por isso trocaria um furo por um falso bloqueio. As duas leituras (laço de auditoria e contador `abertas`) estavam **duplicadas em dois lugares**, que foi como divergiram; agora há uma função única, `estadoDesfecho`, usada pelos dois. **Testado, e não só pelo preflight:** 8 casos unitários contra a lógica **extraída do fonte real** (não uma cópia) — incluindo guarda de regressão que confirma que o padrão antigo falhava em `## 12. Desfecho` e o novo não; e um teste ponta a ponta com fixture temporária numa nota sem a seção e 7 notas posteriores, que produziu `Artigo 6.4 VIOLADO … (sem a secao "## Desfecho")` e **fez o preflight FALHAR** — o bloqueio que antes nunca disparava. Fixture removida. **Defeito irmão, corrigido no mesmo arquivo e na mesma sessão** (mesma classe — casamento de string frágil em campo escrito por agente; o curador que separe em OP própria se achar melhor): o matcher de `- status:` exigia `em execucao` **sem acento**, e um executor escreveu `- status: em execução`. Resultado: `status de tarefa nao reconhecido`, preflight vermelho e **os dez labs travados por um cedilha** — rejeitando justamente a grafia correta em português. Corrigido normalizando diacríticos antes de casar (`NFD` + remoção de `̀-ͯ`), o que também aceita `concluída`. **Nada foi afrouxado:** `em execucao` **sem** o ` desde <ISO>` continua inválido, e deve continuar — o watchdog de 6 h do executor precisa do timestamp para ter contra o que comparar. Testado com 10 casos contra o matcher extraído do fonte real, incluindo os dois negativos que importam (`em execução` sem timestamp ⟹ inválido; status inventado ⟹ inválido) |
| OP-052 | **O gate de tautologia do §44 não alcança fórmula com ingrediente aritmético — mas existe um substituto de UMA COLUNA, e ele acabou de matar sozinho uma rota de nove tarefas** | `STV` / ciclo do diretor 04/ago (`pesquisa/direcoes.md`, observação de 04/ago), a partir de `SCHEDULER_PESQUISA.md` `S1-305`/`S1-306` | ALL (todo lab inscrito) | 2026-08-04 | **Registro, não julgamento** (o curador decide se vale; a correção seria em `AGENTS.md` §44, que é do dono). **O vão, já conhecido e nunca fechado:** o §44 manda avaliar a fórmula em `p` **não-primo** e matá-la se continuar valendo. Isso só funciona para polinômio puro. As fórmulas centrais vivas do `STV` contêm `u_p` e `T₅`, **indefinidos** em `p` composto/negativo/zero — o gate, como escrito, **não tem onde pisar** exatamente na classe onde o lab já perdeu um R3 (`c₇`, R-13). Registrado como `D-001` em `labs/sato_tate_vertical_cliques/pesquisa/direcoes.md` e como `T-001` em `DIRECOES-TRANSVERSAIS.md`; a saída proposta lá é **randomizar o ingrediente aritmético** e ver se o ajuste desaba. **O que é novo aqui:** o `S1-305` do próprio `STV` fechou um caso desta classe **sem** randomizar nada e **sem** sair do domínio, por um teste que custa **uma coluna impressa**. O agregado `sum_{d≥1} e_d` fechava `≡ 0 (mod p−5)` em `p=61,73,89` e isso estava sendo lido como sinal modular. `validacoes/explicacao_soma_positiva_produto_sinais.py` imprimiu a distribuição do **ingrediente** de que o agregado é feito — o par `(zeros, negs)` de cada padrão — e o achado foi que ele é **constante no conjunto medido**: todo padrão tem `zeros=0` e `negs>0`. Com isso `prod_i(1+s_i) − 1 = −1` **ponto a ponto**, a soma vira `−|D4|` por álgebra, e a divisibilidade por `p−5` é consequência de escala finita, **não** de aritmética. O `S1-306` fechou a porta pelo outro lado: em `p=97` (primeiro primo com `c₄(Γ_e)>0`, `c4=70`, `N_all_positive=1680`) o mesmo agregado **falha**, resíduo `8 mod 92`. **A oportunidade, e é de método, não de resultado:** promover isto a um **§44.b — gate de constância de estrato**, aplicável precisamente onde o §44 atual não alcança. Enunciado candidato: *antes de ler qualquer regularidade, imprima a distribuição das quantidades de que ela depende **sobre o conjunto medido**; se alguma for constante (ou o alvo for identicamente zero), a regularidade é consequência dessa constância e não do objeto.* Ele é **complementar**, não substituto: o §44 atual pega polinômio puro avaliando fora do domínio; este pega identidade induzida por degenerescência **dentro** do domínio, que é onde os labs medem. **Custo real medido (§43):** as nove tarefas `S1-300`–`S1-308` do `STV` foram gastas explicando, estendendo e depois desmontando o fechamento `e7+e8`/`sum_{d≥1}e_d`; `S1-308` está marcada `PIVOT` e `S1-309` reprovou cinco agrupamentos em `29/29` linhas. A coluna que decidiu a questão já era computável na primeira delas. **Frentes candidatas onde o §44 atual também não pisa:** `STV` (`u_p`, `T₅`, `P_total`), `PLP` (a "lei" é fórmula fechada por construção), `GRC` (`C_k`), `SCH` (contagens exatas de classes de conjugação, onde o análogo é *o parâmetro varia na varredura?* — ver `LT-018`). **Risco declarado antes:** um gate de constância mal calibrado **reprova coisa boa** — uma quantidade pode ser legitimamente constante no conjunto medido sem que a regularidade seja vazia; o que o gate produz é **obrigação de declarar**, não veredito automático. **Não duplica** `OP-047` (lá o defeito é o **limiar** lido contra um neutro variável; aqui é o **ingrediente** constante tornando o fechamento identidade) nem `OP-045`/`OP-051` (ferramentas de governança do loop, não o §44). Generalizado em `_governanca/LICOES-TRANSFERIVEIS.md` `LT-021` |
| OP-040 | **O déficit de exclusão pura tem baseline CALCULÁVEL a partir de literatura publicada — as duas metades existem e ninguém as compôs.** Daria ao projeto um valor *predito* de `δ_k` para grafos de disjunção exatamente regulares, contra o qual julgar se o déficit de um grafo aritmético é anômalo ou típico | IPR / nota `N-004` (29/jul), itens 3–4 + levantamento `L-003` perguntas (a) e (d) | F-09, F-03, F-05 | 29/jul | **Registro, não julgamento** (o curador decide se vale). **As duas metades, e as duas estão publicadas.** *Numerador:* `N_k(K(P,r)) = P!/((P−rk)!·(r!)^k·k!)` é **identidade combinatória elementar** (número de famílias de `k` `r`-conjuntos dois a dois disjuntos em `[P]`), conferida **exatamente** contra contador por bitset em **21/21** células na `N-004` (GT3-iii, `formulaMatchingOK = true`); para `r = 2` é o coeficiente do polinômio de emparelhamentos de `K_P`, que é um **polinômio de Hermite** (Godsil, *Combinatorica* 1 (1981) 257–262 — **ficha conferida, PDF não aberto**, autenticação). *Denominador:* `K(P,r)` é **exatamente regular** (`cvGraus = 0` medido exato em 7/7 escalas), logo `‖Δ‖_∞ = 0` e a condição (1.2) de **Greenhill–Isaev–McKay**, *Subgraph counts for dense random graphs with specified degrees*, **CPC 30 (2021) 460–497** (`arXiv:1801.09813`) está satisfeita **nas duas metades** — a de graus com folga máxima e a de densidade, porque `λ` = 0,29–0,69 é constante longe de 0 e 1 (verificado verbatim na fonte primária, `L-003` pergunta d). **A oportunidade é a composição:** `δ_k(K(P,r)) = N_k/⟨N_k(null grau-preservado)⟩` teria **forma fechada assintótica**, e nenhum dos dois lados precisa de trabalho de campo novo. **Por que isso vale mais que um número:** hoje o projeto não tem **nenhuma** referência para "quanto déficit a exclusão dura produz por si só". A `N-004` mediu `δ₃` = 0,868–0,933 e `δ₅` = 0,112–0,345 em Kneser e foi **obrigada a proibir** a comparação de magnitude com o `TCG_n` (`δ₄ ≈ 0,84`), porque sem baseline não há como saber se a diferença é do mecanismo ou da dureza da exclusão. Um baseline calculado converteria essa proibição em comparação legítima — e é exatamente o que falta para decidir se algum grafo aritmético do projeto é anômalo. **Critério de morte, explícito e barato:** encerrada se a assintótica de GIM, avaliada nas escalas já contaminadas (`\|V\|` = 36, 45, 55, 66 para `r=2`; 120, 165, 220 para `r=3`), errar `⟨N_k(swap)⟩` **medido** (valores em `N-004` §3.2 e §4.2, ex.: `⟨N₃(null)⟩` = 1451,50 ± 10,79 em `K(9,2)`; 96 606,50 ± 121,33 em `K(12,3)`) por mais de ~10 % em k=3,4,5 — nesse caso o teorema é assintótico e **não serve nessas escalas**, que é a ressalva de escala que a própria `L-003` registrou (item 4: *"'dentro da faixa' é afirmação sobre o regime, não garantia de que a assintótica já valha nesses tamanhos"*). O teste é aritmética de planilha sobre números já medidos, **sem computação nova**. **Teto de recompensa (Artigo 5), conservador:** é **composição de resultados publicados**, nunca resultado novo — declarar como tal (Art. 5.3). O valor é **instrumental** (uma régua), não descoberta. **Componente menor, com teto ainda mais baixo:** a `L-003` pergunta (c) registrou que a família "coprimalidade sobre livres de quadrados com exatamente `r` fatores primos, dentre `P` primos fixos" **é** `K(P,r)` (identificação elementar: `v` ↔ conjunto dos seus primos, `gcd = 1` ⟺ disjuntos), e **zero fontes** nomeiam essa ponte — **ausência, não originalidade** (§17/LT-008). Se algum ciclo a usar, apresentar como observação elementar e **repetir a busca**. **Não duplica `OP-037`, é o LADO OPOSTO dela:** a `OP-037` registra o **vão** onde GIM **não** se aplica (graus `Θ(n)`-heterogêneos, onde vive o `TCG_n`, `‖Δ‖_∞/n` = 0,351–0,372 não decrescente); esta registra o lado onde GIM **se aplica com folga** e portanto **fecha**. As duas juntas dizem exatamente onde a literatura termina. **Não duplica `OP-035`** (catálogo de oráculos de ground truth: lá se cataloga o que já existe tabelado; aqui se **deriva** um valor que não existe tabelado). **Fronteira com lab inscrito:** o objeto (`K(P,r)`, o null de swap, as escalas contaminadas) nasceu no `IPR`, mas a rota é **analítica** — avaliar uma assintótica publicada — e o `IPR` é lab numérico; decidir se isto é item de fila do `IPR`, lab novo, ou nota de rodapé é do curador. 🔵 **01/ago (curadoria): ENCAMINHADA AO `IPR` — destino (e), regra criada hoje por autorização do dono.** Critérios 1 (morte explícita e barata: encerrada se a assintótica de Greenhill–Isaev–McKay errar `⟨N_k(swap)⟩` **já medido** por mais de ~10 % em k=3,4,5), 4, 5 (aritmética de planilha sobre números que já estão na `N-004` §3.2/§4.2 — **zero computação nova**) e 6 (teto declarado: composição de resultados publicados, valor **instrumental**, nunca descoberta) **passam**. Critério 2: **não se aplica na forma estatística** — o entregável **é a régua do nulo**, não uma estatística medida contra ele; registro isto explicitamente para que ninguém o leia como critério afrouxado. O **critério 3 falha só pela posse do objeto** (`K(P,r)`, o null de swap, as escalas contaminadas `|V|` = 36/45/55/66 e 120/165/220 são do `IPR`). **O que o lab precisa decidir:** se gasta um dos 3 ciclos do teto de 30/jul avaliando a assintótica nessas escalas. **Argumento a favor, e é forte:** custo ~zero, e o resultado converte a **proibição** de comparação de magnitude que a `N-004` foi obrigada a impor (`δ₃` = 0,868–0,933 e `δ₅` = 0,112–0,345 em Kneser vs `δ₄` ≈ 0,84 no `TCG_n`) em comparação **legítima**. É a régua que falta para o projeto dizer se algum grafo aritmético seu é anômalo ou típico ⚪ **05/ago (curadoria, Passo 1c): DEVOLVIDA DE §4 PARA §1 POR POSSE EXTINTA** (`NUCLEO.md` §5, evento 1 — *o lab dono arquiva a linha*). **Não é recusa:** o `IPR` nunca recusou esta linha por escrito, e o contrato de duas recusas continua intacto e não foi acionado. O que ocorreu é diferente, e é o que a regra de 04/ago passou a reconhecer: **deixou de haver dono**. **Evento e fonte, os dois verificáveis:** (i) `_governanca/LABS-INSCRITOS.md`, linha do `IPR` — *"linha `δ_k` arquivada em 03/ago pelo desfecho C pré-registrado da `N-008` (negativo limpo, sem promoção)"*; (ii) `labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/estado.md` — *"Fase atual: **sem linha científica ativa**; passe de consolidação obrigatório"* e *"A linha H5/`δ_k` foi **ARQUIVADA em 2026-08-03 como GANHO**, pelo desfecho C pré-registrado do `B-009`"*. Extinta a posse, o **critério 3 está documentadamente resolvido** para OP-040, e os destinos (a), (c) e (d) voltam à mesa. O encaminhamento de 01/ago **não foi revertido por erro** — ele estava correto quando foi feito; o que mudou foi o mundo, em 03/ago. 🟣 **05/ago (curadoria): SONDA ENCOMENDADA — destino (f). Permanece em §1, agora com dono livre. É a DECISÃO DO DIA.** **Por que (f) e não (a), embora o critério 3 tenha acabado de cair:** a avaliação de 01/ago registrou o critério 2 como *"não se aplica na forma estatística"*, e a regra reformada de 04/ago fecha exatamente essa saída — *afirmação determinista não escapa, só muda de forma: pergunte que fração do enunciado já é consequência elementar de algo conhecido*. Aplicada aqui, a resposta é desconfortável e decisiva: o **numerador** `N_k(K(P,r)) = P!/((P−rk)!·(r!)^k·k!)` é identidade combinatória elementar, já conferida exata em **21/21** células (`N-004`, `formulaMatchingOK = true`) — informação **zero**; e o **denominador** é um teorema **publicado** (Greenhill–Isaev–McKay, CPC 30 (2021) 460–497, `arXiv:1801.09813`) cujas hipóteses esta própria OP já verificou satisfeitas em fonte primária (`cvGraus = 0` exato em 7/7 escalas ⟹ `‖Δ‖_∞ = 0`; `λ` = 0,29–0,69, constante e longe de 0 e 1). **Logo o enunciado inteiro é composição de duas coisas já sabidas — e a única quantidade genuinamente desconhecida é se a assintótica, que é assintótica, já vale nas escalas finitas onde as medidas existem.** Essa é pergunta de **roteamento**, binária, e é exatamente o critério de morte que a própria OP pré-registrou em 29/jul. **Por que (f) e não (b):** o que falta **não é formulação** — a OP está formulada desde o registro, com o teste, os números-alvo e a tolerância escritos. Falta **informação**, e informação barata: aritmética de planilha sobre números que já estão em disco, sem computação nova. Anotar "precisa amadurecer" aqui seria repetir o modo de falha que a reforma de 04/ago diagnosticou. **Sonda:** `_governanca/sondas/S-001-assintotica-gim-em-kneser.md`, dirigida ao **executor** pela `MESA` (`M-001`). **Pergunta única:** *a assintótica de GIM, avaliada em `K(P,r)` nas escalas já contaminadas, reproduz `⟨N_k(swap)⟩` medido na `N-004` dentro de ±10 % para `k = 3,4,5`?* **Como o resultado decide esta OP, declarado ANTES de encomendar:** **erra > 10 %** ⟹ o critério de morte pré-registrado dispara e a OP vai a **(c) descartar** — o teorema é assintótico e não serve nessas escalas, que é a ressalva que o próprio `L-003` item 4 registrou; **fica dentro de ±10 %** ⟹ o critério 2 está resolvido *por medida*, a régua é construível, e a OP volta à fila para **(a)** ou **(e)** no despertar seguinte. **Nos dois ramos a OP sai deste limbo.** ⚠️ **A sonda não promove nada** (`NUCLEO.md` §3): o número que ela produzir **não** é claim, não entra no `REGISTRY`, não vira `avancos.md` — ele responde *"esta OP merece lab?"* e nada além. **Não toca faixa limpa:** só `K(P,r)` nas escalas já medidas pela `N-004` (`|V|` = 36/45/55/66 e 120/165/220); o holdout `n ∈ {80,100,120}` do `TCG_n` é **outro objeto** e permanece intacto. |
| OP-041 | **A 2ª ordem da heurística de Erdős–Kac não tem enunciado publicado localizado — e o projeto já tem o objeto, o instrumento e a primeira medida** | IPR / nota `N-005` (29/jul), item 1 + levantamento `L-004` pergunta (d) | F-09, F-03, F-05 | 29/jul | **Registro, não julgamento** (o curador decide se vale). **A 1ª ordem é literatura desde 1940 e isso agora está verificado em fonte:** a heurística de Kac — os eventos "`p | N`" para primos distintos são assintoticamente **independentes**, com desvio dado pelo TCL (`ω(N)` normal de média e variância `log log n`) — é o **teorema de Erdős–Kac** (`Erdős, P.; Kac, M., Amer. J. Math. 62 (1940) 738–742`; artigo original **ficha conferida, não lido** — JSTOR sem acesso; fonte adjacente **lida** em abstract primário: `Granville–Soundararajan, "Sieving and the Erdős-Kac theorem", arXiv:math/0606039`). Ela cobre exatamente `\|A_p ∩ A_q\| = ⌊n/pq⌋ ≈ (n/p)(n/q)/n`, a interseção esperada sob sorteio com margens fixas. **A oportunidade é o que ela NÃO cobre:** contagem de **subgrafos** (`K_3`/`K_4`/`K_5`) do grafo de disjunção de `{1..n}` contra um sistema de conjuntos aleatório com **as duas margens exatas** (`ω(i)` por linha, `⌊n/p⌋` por coluna). A busca do `L-004` (c) por *random set system with given margins*, *divisor graph*, *fixed margins null model subgraph counts* e correlatos **não achou afirmação publicada** de que a divisibilidade em `{1..n}` seja, ou não seja, indistinguível desse ensemble em contagem de subgrafos — **ausência registrada (§17), não originalidade** (LT-008). **A primeira medida já existe e é do lab:** `N-005` item 1 — o `TCG_n` fica **fora** da faixa de 20 realizações do ensemble de mesmas margens em **12/12** células (`n ∈ {30,40,50,60}` × k=3,4,5), `zTriagem_k` = **+2,159 a +4,295**, sinal positivo em 12/12, com déficit **MENOR** que o do ensemble (direção que ninguém previu). Ground truth 5/5, reprodução bit-exata do ciclo anterior, 396,4 s. **Teto de recompensa (Artigo 5), e ele é apertado, declarado antes de qualquer gasto:** a 1ª ordem é Erdős–Kac (nada dela é achado) e o **método** é padrão — swap bipartido de margens fixas, com irredutibilidade pelo teorema do intercâmbio de **Ryser (1957)** (`Canad. J. Math. 9, 371–377`; ficha conferida, enunciado lido verbatim em fonte primária HTML que o cita). Sobra **só o resíduo de 2ª ordem e a atribuição dele** — e mesmo isso pode ser literatura fora do vocabulário buscado: **modelo de Kubilius**, momentos conjuntos de funções aditivas, distribuição conjunta de `ω` em intervalos. **Primeiro passo barato, e ele já está despachado:** item 3 (c) do briefing `IPR/B-007`, que encomenda exatamente essa busca com fonte primária; a resposta entra na nota `N-006` como `L-005`. **Se a busca achar o enunciado, esta OP se descarta sozinha** — e o custo terá sido bibliográfico. ⚠️ **Cautela de leitura, e é a mais importante:** o resíduo do item 1 **desaparece** contra o ensemble um degrau acima (`F` = mesmas margens **+** `∏ primos ≤ n`), onde o `TCG_n` cai **dentro** da faixa em 12/12 (`\|z\|` = 0,826–1,539). A leitura obrigatória fixada pelo briefing é *"o resíduo é a **viabilidade de produto** — restrição de tamanho, **não** estrutura multiplicativa fina"*, e **é proibido chamá-lo de "aritmética" sem qualificador**. Some-se que a atribuição dentro dessa frase **não está medida** (o `F` restaura quatro invariantes ao mesmo tempo — `LT-016`) e que a cadeia restrita pode estar **sub-misturada** ou amostrando uma componente desconexa (Ryser cobre margens fixas **sem** restrição). **Portanto esta OP está registrada com o resíduo em disputa, não com ele estabelecido** — o `B-007` pode reduzi-lo ou explicá-lo, e nesse caso a OP muda de conteúdo ou morre. **Critério de morte, explícito:** encerrada se (a) o `L-005` achar enunciado publicado de 2ª ordem que cubra contagem de subgrafos sob margens fixas, **ou** (b) o `B-007` mostrar que o "fora da faixa" do item 1 é artefato de sub-mistura / de irredutibilidade quebrada, **ou** (c) o degrau intermediário mostrar que o resíduo é recuperação de estrutura de graus e não conteúdo multiplicativo. **Não duplica `OP-037`** (aquela é sobre o **denominador** — falta assintótica microcanônica de `⟨N_k⟩` para graus `Θ(n)`-heterogêneos) **nem `OP-040`** (baseline de exclusão pura via Kneser, no lado onde Greenhill–Isaev–McKay **se aplica**): esta é sobre o **numerador**, a divisibilidade em `{1..n}` comparada a um sistema de conjuntos genérico de mesmas margens. As três juntas dizem onde a literatura termina em cada peça do `δ_k`. **Fronteira com lab inscrito:** o objeto (`TCG_n`, `B(n)`, o null de swap, as escalas contaminadas, o holdout intacto) é do `IPR`, lab inscrito; decidir se isto é item de fila do `IPR`, lab novo ou nota de rodapé é do curador. **[+30/jul, ciclo 8 do diretor `IPR` — nova medida, pergunta central ainda aberta.]** `IPR/N-006` (`B-007`) construiu o ensemble intermediário `M` (casa `nUniversais` + densidade, sem viabilidade de produto): fica **fora** da faixa em 10/12 células (`z` = +1,57 a +2,86), com ordenação estrita `z(R) > z(M) > z(F)` em 12/12 — mas o `cvGraus` do `M` cobre só metade do caminho até o do `F`, então a atribuição de 2ª ordem que esta OP registra continua **parcial**, não fechada. Critério de morte (b) desta OP (sub-mistura/irredutibilidade quebrada) **parcialmente tocado**: o levantamento `L-005` da mesma nota achou que a restrição de padrão de linha do `F`/`M` não tem garantia de irredutibilidade publicada (nem zeros estruturais nem limites de célula cobrem essa classe) — limitação de método registrada, não motivo de fechar a OP. 🔵 **01/ago (curadoria): ENCAMINHADA AO `IPR` — destino (e), regra criada hoje por autorização do dono.** Critérios 1 (três mortes explícitas, (a)/(b)/(c)), 4, 5 e 6 (teto apertado e declarado **antes** do gasto: a 1ª ordem é Erdős–Kac 1940, o método é swap bipartido padrão com irredutibilidade por Ryser 1957 — sobra só o resíduo de 2ª ordem e a atribuição dele) **passam**. O **critério 3 falha só pela posse do objeto** (`TCG_n`, `B(n)`, null de swap, escalas contaminadas e holdout intacto — todos do `IPR`). **Estado real, e ele importa para a decisão:** o resíduo está **em disputa, não estabelecido**. A `N-006` (30/jul) mediu o degrau `M` fora da faixa em 10/12 células com ordenação estrita `z(R) > z(M) > z(F)` em 12/12 — mas o `cvGraus` do `M` cobre só **metade** do caminho até o do `F`, então a atribuição de 2ª ordem segue **parcial**. E o critério de morte (b) foi **parcialmente tocado**: o `L-005` achou que a restrição de padrão de linha do `F`/`M` não tem irredutibilidade publicada (é a `OP-042`), o que é limitação de método registrada, não motivo de fechar. **O que o lab precisa decidir:** se o degrau que falta — casar o `cvGraus` sem casar viabilidade de produto — cabe nos 3 ciclos do teto de 30/jul, ou se a linha `δ_k` é arquivada **com este resíduo nomeado e explicitamente não fechado**, que é desfecho honesto e melhor que arquivá-la em silêncio ⚪ **05/ago (curadoria, Passo 1c): DEVOLVIDA DE §4 PARA §1 POR POSSE EXTINTA** (`NUCLEO.md` §5, evento 1 — *o lab dono arquiva a linha*). **Não é recusa:** o `IPR` nunca recusou esta linha por escrito, e o contrato de duas recusas continua intacto e não foi acionado. O que ocorreu é diferente, e é o que a regra de 04/ago passou a reconhecer: **deixou de haver dono**. **Evento e fonte, os dois verificáveis:** (i) `_governanca/LABS-INSCRITOS.md`, linha do `IPR` — *"linha `δ_k` arquivada em 03/ago pelo desfecho C pré-registrado da `N-008` (negativo limpo, sem promoção)"*; (ii) `labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/estado.md` — *"Fase atual: **sem linha científica ativa**; passe de consolidação obrigatório"* e *"A linha H5/`δ_k` foi **ARQUIVADA em 2026-08-03 como GANHO**, pelo desfecho C pré-registrado do `B-009`"*. Extinta a posse, o **critério 3 está documentadamente resolvido** para OP-041, e os destinos (a), (c) e (d) voltam à mesa. O encaminhamento de 01/ago **não foi revertido por erro** — ele estava correto quando foi feito; o que mudou foi o mundo, em 03/ago. |

---

## §2. Oportunidades Em Andamento

> Seção criada em 26/jul — **ela não existia neste arquivo**, embora o protocolo
> do agente e o curador (`labs-curador-oportunidades`) movam linhas de §1 para cá
> ao promover uma OP a lab. A ausência foi detectada na extração do documento de
> planejamento de 13/jul.

| ID | Oportunidade | Frentes | Lab | Data |
|:--:|-------------|:-------:|:---:|:----:|

---

## §3. Oportunidades Fechadas (Concluídas ou Descartadas)

| ID | Oportunidade | Frentes | Resultado | Data |
|:--:|-------------|:-------:|:---------:|:----:|
| OP-029 | Fatoração de Hecke `L(E,s) = L(ψ,s)` para curvas CM — **duas cláusulas:** (1) a fatoração em si; (2) se ela vale, a Lei do Ressonador (`C-010`) vira corolário de Hecke? | F-02 | ✅ **FECHADA em 03/ago/2026 (curadoria) — as DUAS cláusulas estão materialmente entregues; mantê-la em §1 seria manter na fila trabalho que re-pesquisaria claim CONFIRMADO (critério 3a).** **Cláusula 1 (a fatoração) — entregue e já no REGISTRY:** `C-106` (✅ 16/jul) verifica a assinatura de Hecke/Eisenstein para `y²=x³+7` (secp256k1, `d=−3`, `Z[ω]`) em `p≤3000` — inertes **221/221**, split **206/206**, 0 violações — e o `REGISTRY.md` marca, na linha "Próximos passos" de `F-02`, `~~Hecke L-factorization~~ ✅ avançado`. A própria entrada declara **teorema clássico** (Deuring; Ireland–Rosen cap. 18): a reivindicação é de verificação computacional, nunca de descoberta. ⚠️ **Ressalva de cobertura (`LT-014`) — fecha JUNTO com a OP e não morre com ela:** o `221/221 + 206/206` cobre **uma** curva (`d=−3`), `p≤3000`, ao nível dos **fatores de Euler** (`a_p`) — **não** os 33 zeros de `C-017` (✅ 21/mai) nem os demais discriminantes CM. Quem citar esta OP como fechada precisa dizer **em que faixa**. **Cláusula 2 (`C-010` é corolário de Hecke?) — fechada AFIRMATIVAMENTE pelo lab `SCH`, e a fonte primária foi conferida:** a nota `N-001` (`B-001`, **arquivada em 02/ago**, seção "Desfecho", item 4) construiu o nulo que preserva toda a lei de decomposição CM (classe inerte/split, `a_p=0` nos inertes, vínculo de norma `4p = a_p² + \|D\|b²`) e randomiza **só** a escolha aritmética do `π` primário / `χ₆` — e ele **devolve o excesso inteiro**: `ratio_real` dentro de `⟨ratio_null⟩ ± 2σ` em **7/7** discriminantes (`p ≤ 10⁶`, 30 seeds, maior desvio `0.62σ`; `1.69σ` em `10⁵`), contra os `≥2` que o critério de morte pré-registrado exigia. Além disso o valor absoluto é **predito com zero parâmetro ajustado** a partir da imagem de Galois no normalizador de Cartan — `excesso₊ = q(3q−4)/(2(q−1)²)`, `excesso₋ = q(q+2)/(2(q²−1))` —, batendo em **87/87** pares `(D,q)` com `\|z_bin\| ≤ 1.12`. As duas pré-condições de leitura **passaram**: zero calibrado com seeds disjuntos (`LT-012`; `pseudo/⟨null⟩ ∈ [0.9961, 1.0040]`) e célula de controle **construída** sem CM (`LT-013`; `y²=x³+3x+5` em `[0.968, 1.050]` contra `[2.58, 2.94]` nas CM). **Leitura: validação numérica da literatura (Artigo 5.3), não descoberta.** ⚠️ **Isto NÃO promove, NÃO rebaixa e NÃO re-rotula `C-010`**, que segue ✅ CONFIRMADO exatamente como está: o que foi medido é a **atribuição** do excesso (`LT-015`), não a existência dele. Re-rotular claim é Artigo 7.2/7.6 — **decisão do dono** —, e nada aqui o faz. **Resíduos vivos que NÃO morrem com esta linha** (é por isso que fechá-la não perde informação): **`OP-048`** — 3 das 8 curvas de `codigo/conjectura_ressonador.js` estão rotuladas com o discriminante errado (`−11` é `−27`, `−19` é `−28`, `−43` não é curva CM nenhuma), logo a manchete "8 discriminantes" está contaminada — e **`OP-047`** — limiar `AMP/SUP/NEU` constante contra um neutro `excesso₀(q)` que **varia com `q`**. As duas continuam em §1, registradas pelo `SCH/N-001` e por `LT-003`/`LT-018`. **Fechada por (c) DESCARTAR/encerrar, não por (e):** o objeto é do `SCH`, lab inscrito, mas não sobra pergunta a encaminhar — o lab já a respondeu e arquivou a linha. A OP não foi descartada por falta de mérito: ela foi **respondida**. | 03/ago |
| OP-036 | Quanto de um contraste "real vs aleatório" em grafos de Paley é **taxa de convergência quasialeatória**, e não estrutura do objeto? | F-09, F-03 | 🚫 **DESCARTADA em 28/jul (curadoria) — respondida dentro do lab `IPR` no mesmo dia em que foi registrada; um lab novo duplicaria trabalho de lab inscrito (critério 3).** O item 2 do briefing `IPR/B-003` já estava despachado quando a OP entrou em §1, e a resposta veio na nota `N-002` (28/jul), com fonte primária lida em PDF (registro em `labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/direcoes.md`, entrada **L-001**): **(a)** `δ_k(P_q) → 1` para todo `k` fixo é **corolário conhecido** — lista de equivalências de Chung–Graham–Wilson (*Quasi-random graphs*, Combinatorica 9 (1989) 345–362), propriedade `P1(l)`, reproduzida como Teorema 2.6 do survey Krivelevich–Sudakov (*Pseudo-random graphs*, 2006; `arXiv:math/0503745`), mais o **Teorema 4.10** (Alon) para `(n,d,λ)`-grafos, que em `P_q` com `H=K_k` dá o limiar `q ≫ 4^{k−2}`; **(b)** o **denominador também tem assintótica conhecida** — Greenhill–Isaev–McKay, *Subgraph counts for dense random graphs with specified degrees*, CPC 30 (2021) 460–497 (`arXiv:1801.09813`) — e `P_q` cai exatamente na faixa `d_j = λn + O(n^{1/2+ε})` com `λ = 1/2`. As duas pontas têm forma fechada e **"a pergunta deixa de ser numérica"**, exatamente como a própria OP previu. **Teto de recompensa (Artigo 5):** validação numérica da literatura (Art. 5.3), nunca descoberta. O qualificador de ordem que a OP queria ver escrito **já está escrito em três lugares**: `LT-010`, `N-002` §8.1 (déficit Paley em k=5 lido como efeito de tamanho finito no regime pré-assintótico, `q=101..197` a 1,6–3,1× do limiar) e `L-001`. **Não descartada por falta de mérito** — a `N-002` mediu o que a OP queria saber: o contraste TCG-vs-Paley cai de 436× (k=3) para 4,6× (k=4) e **1,9× (k=5)**, e **se inverte** em `q=101` (0,79×, Paley com déficit maior que o TCG). **Resíduo que NÃO morre aqui:** a *taxa* explícita em `k` não foi achada na literatura (só o **limiar** `q ≫ 4^{k−2}`) e a constante de Greenhill–Isaev–McKay não foi extraída — mas isso é item de fila do `IPR`, dono do objeto e lab inscrito, **não** lab novo. Ver também `N-002` §10: a literatura derruba o teto do ramo **Paley** e **não toca** o ramo TCG (graus fora da faixa de GIM por `Θ(n)`). | 28/jul |
| OP-022 | Fechar o ciclo de publicação: 3 preprints prontos sem submissão | F-01, F-02, F-09 | 🚫 **FORA DO PIPELINE DE PESQUISA** (decisão do dono, 26/jul) — publicação não é oportunidade de pesquisa e não entra no loop. Os preprints vivem em `obsidian/artigos/` (já existem `06_tensorial_uniformity`, `07_selberg_duplication`, entre outros). Submissão é ato do dono; nenhum agente a executa nem a cobra. Registrado o encerramento para não voltar como OP nova | 26/jul |
| OP-016 | Teorema de Ramsey e Grafos de Paley (Clique Máximo) | C | ✅ CONCLUÍDA — Repulsão R3, multiscale validada, SAT+FWL finalizado, arquivado | 30/mai |
| OP-018 | Derivar c₆(P_p) via formas modulares peso 3 / superfícies abelianas | F-09 | ⚠️ **REABERTA em 26/jul — o "✅ CONCLUÍDA" de 31/mai estava errado.** Texto anterior: *"Verificado exato via Hecke peso-3 20.3.d.a e ₃F₂ hipergeométrica"*. As outras duas fontes discordam e nenhuma foi contestada: o **REGISTRY** diz "c₆ **aberta**" em 4 lugares e **não tem nenhum claim `C-NNN` para c₆**; o lab **`STV`** mantém `c₆/W₃` **BLOQUEADA** atrás dos gates de `preparacao_c6_w3_bloqueada.md`, e seu scheduler registra que a infraestrutura ₃F₂ "não avalia ₃F₂ nem prova modularidade". Some-se **R-13**: a fórmula vizinha (`c₅(Γ)/c₇`) foi retratada por erro semântico após sobreviver a 5 predições cegas com erro zero. **A blindagem do §41 funcionou — c₆ nunca entrou no REGISTRY.** Movida de volta para §1 como OP-018R | 31/mai → 26/jul |
| OP-019 | Paper unificado Paley-Clique-Ramsey (c₂→c₅ + isomorfismo + algoritmo O(p^1.88)) | F-03, F-09 | ⚠️ **PARCIAL — corrigida em 26/jul pelo detector de contradições.** Texto anterior: *"✅ CONCLUÍDA — LaTeX preprint revisado e compilado com sucesso com provas de c₃/c₄ e **c₆**"*. O preprint pode ter sido compilado, mas **não há prova de c₆**: o REGISTRY não tem claim, o lab  mantém a camada BLOQUEADA e a "fórmula exata" é sobreajuste (ver ). Mesmo erro do OP-018, num segundo lugar. **Antes de submeter, remover a alegação sobre c₆** | 31/mai → 26/jul |
| OP-020 | Investigação teórica da Ponte BTT para o Gap de Circularidade | E×H | ✅ CONCLUÍDA — Validado BTT via FFT e Peneira de Eratóstenes até k=8 na escala 5·10⁶ | 31/mai |
| OP-001 | Fechar 4º Momento via Hiperplanos (A×E→H) | A×E | ✅ FECHADO — R_k = 2 - 1/π_q, gap 0.4% | 14/mai |
| OP-002 | Zeros de L(E,s) × Termômetro M₂ (B×F) | B×F | ❌ RETRATADO — M₂ não transfere de ζ(s) para L(E,s) (R-09, R-10) | 17/mai |
| OP-011 | M₂ EC: detrend logarítmico + escala 10¹⁰ → θ → 0.5 | B×F | ❌ RETRATADO — abordagem M₂ EC abandonada (R-09, R-10) | 17/mai |
| OP-003 | Transição NP × Ressonador CM (C×B) | C×B | ✅ VALIDADO — K_crit(R)=4, K_crit(N)=3, Δ=1 | 15/mai |
| OP-004 | ~~Duplicação Selberg como Paper (F+H)~~ | F+H | ❌ DESCARTADO (R-11) — identidade trivial de Fourier | 15/mai |
| OP-005 | Variância CRT → Gap de Circularidade (E×H) | E×H | ⚠️ PARCIAL — disp_min RETRATADO (R-08), pair corr 99.8% OK | 16/mai |
| OP-006 | Submeter preprint Uniformidade Tensorial | A | 📝 PENDENTE submissão | 15/mai |
| OP-007 | Submeter preprint CM Resonance | B | 📝 PENDENTE submissão | 15/mai |
| OP-008 | Completar NP/SAT com B>97 | C | 🔄 Migrado para OP-015 | 15/mai |
| OP-009 | ~~Paper Selberg Duplication final~~ | F+H | ❌ DESCARTADO (R-11) — identidade trivial de Fourier, não publicável isoladamente | 15/mai |
| OP-010 | Puzzle 135 — V56 CUDA | D | 🟡 EM ESPERA — depende de validação | 15/mai |
| OP-014 | Schoof ℓ≥3: Frobenius no anel quociente puro | B | ✅ FECHADO — fallback era curvas singulares, não bug Frobenius. JS+C++ 100% | 18/mai |

---

---

## §4. Oportunidades Encaminhadas a Lab Inscrito (aguardando o lab)

> **Seção criada em 01/ago/2026, por autorização explícita do dono**, para tapar um buraco no
> ciclo de vida da OP: uma oportunidade **madura e não-duplicada** cujo OBJETO pertence a um lab
> já inscrito não tinha destino nenhum. O curador não cria lab sobre objeto de lab ativo (forkaria
> o núcleo dele) e não toca em lab — logo a OP ficava em §1 **para sempre**, sendo re-anotada a
> cada despertar. Isso não é cautela, é impasse: em 01/ago, **4 das 5** OPs registradas desde
> 29/jul estavam exatamente nesse estado.
>
> **Contrato desta seção — leia antes de mover linha para cá:**
>
> 1. Só entra OP que **passa nos critérios 1, 2, 4, 5 e 6** e cujo **único** motivo de falha no
>    critério 3 é a posse do objeto por lab inscrito. OP que duplica claim, depende de claim
>    retratado ou é engenharia **não** vem para cá — vai para §3, como sempre.
> 2. O curador escreve na coluna `Notas`, com data, **o lab destino** e **o que aquele lab precisa
>    decidir**. Ele **não** escreve nada dentro do lab.
> 3. O **diretor** consome esta seção no seu Passo 4, quando o lab destino está *sem trabalho em
>    andamento*: pode **aceitar** (vira briefing; a linha passa a §2 com o caminho do lab) ou
>    **recusar por escrito** na coluna `Notas`, com motivo e data. **Recusar é legítimo** — a
>    agenda é do lab, não do curador.
> 4. **Duas recusas devolvem a OP a §1**, com os dois motivos registrados. A partir daí o critério 3
>    está documentadamente resolvido ("o lab dono não a quer") e o curador volta a ter (a), (c) e (d)
>    disponíveis. **Este item é o que impede esta seção de virar um segundo cemitério** — sem ele, o
>    impasse só teria mudado de endereço.
> 5. **Exceção `STV`:** a agenda daquele lab é do `SCHEDULER_PESQUISA.md`, não do diretor
>    (`_governanca/LABS-INSCRITOS.md`, "regra de convivência"). Linha encaminhada ao `STV` é
>    recomendação **ao dono**; o diretor **não** a converte em briefing por conta própria.
> 6. **[+05/ago] O item 4 não é o único caminho de volta.** `NUCLEO.md` §5 (04/ago) estabelece que
>    a posse do objeto é **contingente** e também se extingue quando o lab dono **arquiva a linha**,
>    **é encerrado**, **sai de `LABS-INSCRITOS.md`**, ou passa **90 dias** sem tocar o objeto.
>    Extinta a posse, a OP volta a §1 do mesmo modo — anotando o **evento** e a **fonte**. Não
>    confundir com recusa: recusa é o lab dizendo *"não quero"*; extinção é **não haver mais dono**.
>    Aplicado pela primeira vez em 05/ago a `OP-040` e `OP-041` (linha `δ_k` do `IPR`, arquivada em
>    03/ago). Sem este item, o contrato lido isoladamente ainda diria que só duas recusas devolvem —
>    e foi essa leitura que manteve as duas presas aqui sobre um dono que já tinha largado o objeto.
>
> **Por que o número é §4 e não §1b:** `detectar-contradicoes.js` identifica seção pela regex
> `/^##\s*§(\d)\./` — **um dígito só**. Um cabeçalho `§1b` **não casa**, e as OPs abaixo dele
> seriam silenciosamente contadas como §1, sem erro e sem aviso. O número aqui é **ID de parser**,
> não posição no ciclo de vida. **Não renumere §2 nem §3**: há referências a elas no `AGENTS.md`,
> nos prompts do curador e do diretor, e neste arquivo.

| ID | Oportunidade | Origem | Frentes | Data | Notas |
|:--:|-------------|:------:|:-------:|:----:|-------|
| OP-039 | **`C-075` é um claim confirmado sem derivação: as duas metades da prova existem, em labs diferentes, e ninguém as compôs** | STV / nota `N-001` (29/jul), seção "Recomendação" | F-09, F-03 | 29/jul | **Registro, não julgamento** (o curador decide se vale). O claim **C-075** — `3072·c₃(Γ) = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15·T₅` e `c₅(P_p) = p(p−1)/40·c₃(Γ)` — está ✅ confirmado desde 24/mai/2026 **por concordância numérica**, não por demonstração: `c5_final_verify.js` compara fórmula contra contagem direta em 147 primos (`p≤1997`). Não há, nos dois lados, derivação fechada do polinômio a partir de somas de caracteres. **O que já existe, e é o motivo do registro:** (a) o `STV` **provou combinatorialmente** o fator de incidência `/40` por dupla contagem `(aresta, K₅)` — `S1-220`, `teorias/prova_incidencia_k5_fator_40_v1.md` —, refutando `/20`; (b) o `STV` tem a **maquinaria de decomposição termo a termo** rodando *hoje* no objeto vizinho `c₄(Γ_e)` (`S1-239`–`S1-247`: termo constante, lineares ancorados, 7 classes quadráticas fechadas, 18 órbitas cúbicas classificadas), que é exatamente a técnica que faltaria aplicar um grau abaixo; (c) o lado C-075 tem a faixa numérica larga. **A oportunidade é a composição**, não trabalho novo de campo. **Critério de morte, explícito:** falsa/encerrada se a decomposição por classes de incidência não fechar o bloco em `T₅` — isto é, se sobrar resíduo que não seja combinação de `1`, `u` e `T₅` com coeficientes inteiros constantes em `p` — verificável nos 15 primos já contaminados do lab antes de qualquer varredura nova. **Teto de recompensa (Artigo 5), e ele é conservador:** o *valor* já é conhecido (C-075) e a *fórmula* pode ser clássica — a busca externa do `STV` foi **negativa mas incompleta** (`S1-222`–`S1-233`; quatro fontes primárias seguem sem OCR: Parnami–Agrawal–Rajwade 1982, Katre–Rajwade 1985/1987, Carlitz 1956; e `S1-226` já **refutou** a rota linear por constantes ciclotômicas de ordem 20). Logo o teto é **"rota de prova"**, nunca "resultado novo" — o mesmo enquadramento que o lab já usa para `J(p)=2u`. **Não confundir com `OP-033`** (c₆ → R(6,6), bloqueada) nem com `OP-032`: aqui o objeto é `c₅`, fora dos gates de `c₆`/`W₃`. ⚠️ **Cautela §44:** é fórmula fechada com ingrediente aritmético (`u`, `T₅`), portanto **não** avaliável fora do domínio — cai no vão conhecido registrado em `labs/_governanca/DIRECOES-TRANSVERSAIS.md` `T-001`; o gate de tautologia teria de ser satisfeito por outro meio, e é o principal risco de desenho desta OP. 🔵 **01/ago (curadoria): ENCAMINHADA AO `STV` — destino (e), regra criada hoje por autorização do dono.** Critérios 1 (morte explícita: encerrada se a decomposição por classes de incidência não fechar o bloco em `T₅`, verificável nos 15 primos já contaminados), 2 (não é contraste estatístico — é rota de prova, e o risco relevante está nomeado abaixo), 4 e 5 **passam**; o 6 está declarado e é conservador ("rota de prova", nunca resultado novo). O **critério 3 falha por uma razão só**: o objeto (`c₅`, `c₃(Γ)`, a prova de incidência `/40` de `S1-220`, a maquinaria de decomposição termo a termo rodando em `c₄(Γ_e)` em `S1-239`–`S1-247`) é do `STV`, lab inscrito. **Não é rejeição** — é a OP mais madura da fila em desenho de prova, e criar lab para ela forkaria o núcleo de um lab ativo. ⚠️ **Exceção `STV` (contrato da §4, item 5):** a agenda daquele lab é do `SCHEDULER_PESQUISA.md`, não do diretor — esta linha é recomendação **ao dono**, para entrar ou não na "Fila atual" do scheduler, e **não** autoriza o diretor a converter em briefing. **O que precisa ser decidido:** se a decomposição que já roda em `c₄(Γ_e)` desce um grau para derivar `C-075`. **Risco de desenho que vai junto, e é o principal:** o gate §44 **não roda** em fórmula com ingrediente aritmético (`u`, `T₅`) — vão registrado em `_governanca/DIRECOES-TRANSVERSAIS.md` `T-001`. Satisfazer o gate por outro meio é **pré-condição**, não detalhe de execução |
| OP-046 | **`C-001` (`R_k → 2` no regime subcrítico) pode ser vacuamente verdadeiro: no regime onde está provado, o enunciado não distingue primos de inteiros quaisquer — e existe um falsificador de uma tarde que decide isso** | Auditoria de `brain/concluidas/coordenadas_primoriais/` a pedido do dono (02/ago), sessão interativa | F-01, F-04 | 02/ago | ⚠️ **Registrada diretamente em §4 por instrução do dono numa sessão interativa, sem passar pelo ciclo do curador.** O direito de recusa do diretor (item 3 do contrato) continua íntegro. **O que é.** `C-001` está ✅ com escopo declarado `N < √(P_k#)` (regime subcrítico). O 4º momento fecha ali porque, sendo `p₁p₂ < P_k#`, a congruência `p₁p₂ ≡ p₃p₄ (mod P_k#)` força igualdade **como inteiros**, e a fatoração única dá `{p₁,p₂} = {p₃,p₄}`. **A observação é que esse argumento não usa primalidade em lugar nenhum** — é injetividade do CRT mais unicidade de fatoração, e a mesma conta parece valer para qualquer conjunto de inteiros distintos abaixo de `√q`. Se for esse o caso, `R_k → 2` mede a topologia do CRT, **não** os primos, e a cadeia `CRT→Gaussiano→Exp→C_k~k log k` (`C-003`) herda o problema no elo de origem. **Falsificador, e é barato:** rodar `ck_k11_v2.cpp` (ou `distribuicao_Schi.cpp`) substituindo os primos por inteiros aleatórios coprimos a `P_k#`, mesma cardinalidade, mesmo regime, ≥20 seeds (§28). **Se `R_k → 2` igual**, `C-001` é vacuamente verdadeiro no regime provado e o escopo precisa ser reescrito — não retratado, **reescopado**: continua correto, deixa de ser evidência sobre primos. **Se `R_k` divergir**, há conteúdo aritmético real e o claim sai fortalecido, com o controle que hoje falta. Os dois desfechos são ganho. **Segunda metade, no mesmo objeto:** o preprint órfão de coordenadas primoriais (`artigos/coordenadas_primoriais/`) declara o bound supercrítico `\|OFF_k\| ≤ π_q²/φ(P_k#)`, que é a **contagem esperada pelo modelo aleatório** de soluções de `p₁p₂ ≡ p₃p₄ (mod q)` — prová-la é provar equidistribuição de produtos de dois primos módulo `q`, que é peso de GRH. O regime supercrítico é onde mora toda a dificuldade e é exatamente o que não está coberto. 🔵 **ENCAMINHADA AO `CTB`** — destino (e). O critério 3 falha **só pela posse do objeto**: `C_k`, somas de caracteres, Parseval e a cadeia BTT são do `crivo_tensorial_bridge`, lab inscrito (grupo 2); criar lab para isto forkaria o núcleo dele. Critérios 1 (morte explícita: se `R_k` divergir do controle, encerra), 4, 5 (custo de uma tarde sobre código que já existe) e 6 (teto declarado: é **auditoria de escopo de claim próprio**, nunca resultado novo — o desfecho máximo é reescopar `C-001` e ganhar um controle) **passam**. Critério 2: o contraste é contra um nulo explícito (inteiros coprimos de mesma cardinalidade), como o §27 exige. **O que o lab precisa decidir:** se gasta um ciclo auditando o elo de origem da própria cadeia que ele usa. **Argumento a favor:** o `CTB` já tem o resultado negativo maduro (`C-109`) e a §3.1 do paper 10; se `C-001` for vacuamente verdadeiro no regime provado, isso pertence ao mesmo mapa de obstruções e o fortalece. **Contra:** `C-001`–`C-003` são a base declarada "MADURA — pronta para publicação" da F-01, e mexer nelas atrasa o LaTeX final. ⛔ **Não confundir com `R-04`** (aquilo retratou o bound linear forte `C_k = O(k)`; isto é sobre o **regime de validade** de `C-001`, que segue ✅) **nem com o `C_k` do `GRC`** (ruído de Kummer no multinomial k-central — objeto diferente, mesmo nome) |

---

## §6. A Grande Visão

```
                    ┌─────────────────────────────────┐
                    │    TEORIA UNIFICADA PRIMORIAL    │
                    │  "O CRT governa tudo:            │
                    │   uniformidade, ressonância,     │
                    │   complexidade."                 │
                    └────────────────┬────────────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              ▼                     ▼                     ▼
    ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
    │   UNIFORMIDADE   │  │   RESSONÂNCIA    │  │  COMPLEXIDADE    │
    │ C_k ~ k log k    │  │ (d/q)=+1 filtra │  │ K~0.43·π²       │
    │ A + E + F + H    │  │ B                │  │ C + G            │
    └──────────────────┘  └──────────────────┘  └──────────────────┘
              │                     │                     │
              └─────────────────────┼─────────────────────┘
                                    ▼
                         Três faces do mesmo diamante.
```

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

## fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md

# Primos Gaps / Bacias Compostas — Resumo & Próximos Passos

> **Frente G** | **Status:** ARTIGO COMPLETO (799 linhas), 10 experimentos, 5 grupos

---

## Estado Atual

Artigo-documento maduro com 14 seções, 10 experimentos controlados e 5 grupos experimentais (U, B, C, A, D). Resultados corrigidos após bug de indexação.

## Resultados Confirmados

| # | Descoberta | Verificação |
|---|------------|:-----------:|
| 1 | **Gap real 1726 compostos** consecutivos (Seed 7, D, B=307) → A_c = 762.5% | Primalidade ✅ |
| 2 | **Escada causal U < B < A < C < D** — separação estatística em 50 seeds | 50 seeds ✅ |
| 3 | **K_crit(97) ≥ 257** (CP-SAT confirma SAT; K=258 TIMEOUT 4h) | Solver ✅ |
| 4 | **E_R ≈ 0** no ponto crítico — annealing reorganiza, não concentra | Scripts ✅ |
| 5 | **Efeito Elástico**: min F_K ⇏ max A_c | 50 seeds ✅ |
| 6 | **D2 > D > D3**: energia ponderada w(d)=1/(1+d) vence | 50 seeds ✅ |
| 7 | **D3 (minimax d_min) resultado NEGATIVO**: distância do 1º buraco não maximiza gap | 50 seeds ✅ |
| 8 | **Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅ |
| 9 | **Cobertura mod 18**: fórmula limpa para slots cobertos | Script ✅ |

## Métricas Definidas (6 novas)

| Métrica | Fórmula | Uso |
|---------|---------|-----|
| C(t) | Σ 𝟙[t≡φ_p mod p] | Cobertura por posição |
| H_K | #{t: C(t)=0} | Buracos centrais |
| R_K | (1/K)Σ C(t) | Redundância média |
| F | #{C(t)=1}/#{C(t)≥1} | Fragilidade interna |
| A_c | (C_real - K)/K | Amplificação composta |
| Λ | (C_real - K)/(K·R_K) | Elasticidade lateral |

## Inovações

1. **Basin-Driven Annealing**: otimização explícita de margens laterais (grupo D)
2. **3 propriedades ortogonais**: viabilidade, robustez, elasticidade — experimentalmente separadas
3. **Controle U**: inteiro aleatório puro → separa efeito de escala do efeito CRT
4. **Ablação D/D2/D3**: 3 funções de energia comparadas sistematicamente
5. **Protocolo experimental completo**: grupo + seed + fases + X + gaps + validação

## Próximos Passos

| # | Ação | Prioridade | Esforço |
|:-:|------|:----------:|:-------:|
| 1 | **Tabelas agregadas finais**: média, mediana, percentis, σ para G_real, A_c, Λ, F | 🥇 | 1 sessão |
| 2 | **Gráficos de publicação**: buracos vs gap, fragilidade vs gap, K_crit(B) vs B | 🥇 | 1 sessão |
| 3 | **Rodar Grupo D para múltiplos (B,K)**: B=500,1000 nos regimes crítico e supercrítico | 🥈 | 2 sessões |
| 4 | **Certificados completos**: lista de fases + CRT + X + mapa t→p + primos adjacentes | 🥈 | 1 sessão |
| 5 | **Prova UNSAT para K=258** (B=97) — via SAT/ILP com certificado | 🥈 | difícil |
| 6 | **Comparar com literatura**: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin | 🥉 | pesquisa |
| 7 | **Submeter ao arXiv** (math.NT + cs.CC) — artigo já tem 799 linhas | 🥉 | LaTeX + revisão |

## Bloqueadores

- Artigo em markdown (36KB) — precisa conversão para LaTeX
- Falta comparação formal com valores conhecidos de Jacobsthal
- K=258 TIMEOUT não prova UNSAT

## Conexão com Outras Pesquisas

| Pesquisa | Conexão |
|----------|---------|
| complexidade_np_bacias_crt | Compartilha a escala quadrática K_crit e o solver CP-SAT |
| coordenadas_primoriais | Gaps explicados por ponteiros no odômetro (C3) |
| ponte_mat_cs | Autocorrelação negativa dos gaps (lag-1 = -0.029) |
| teoria_rh | Se var/mean² → constante, consistente com RH (Montgomery 1973) |

## Arquivos-chave
- `Bacias Compostas Induzidas por CRT.md` — artigo principal (799 linhas, 36KB)
- `18_cobertura_modular.md` — fórmula de cobertura mod 18
- `conexao_cramer_crt.md` — conexão Cramér↔CRT
- `codigo/` — scripts de annealing, CP-SAT, validação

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

## research/evidencias/brain/C-020/evidencia.md

---
id: EVD-A-BRAIN-C-020
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-09-10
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

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[fontes-legadas/brain/REGISTRY.md]]. SHA-256 do arquivo: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.

## research/evidencias/brain/C-020/evidencia.log.md

---
id: research.historico.evidencias-brain-c-020-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-020/evidencia.md
criado_em: 2026-09-06
atualizado_em: 2026-09-10
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06 | revisor-integrador | migracao/prepare-claim C-020 | criacao | dossie preparado a partir do claim legado C-020, com classificacao explicita nos eixos canonicos | f35422230ce8 |
| 2 | 2026-09-10 | agente-cientifico | T-175 | reclassificacao | hipotese_experimental com confirmado_no_escopo exige R3 ou R4, e a evidencia (uma saida de 15/mai nunca reexecutada, com o fonte fora do repositorio desde 329f324e) nao passa de R2; estado_epistemico rebaixado a apoiado_parcialmente, tipo_enunciado e rigor mantidos, campos legado_* e secao Estado legado intocados; nova secao Classificacao nesta fase diz o que a saida apoia e o que nao apoia | 499e873550e2 |
| 3 | 2026-09-10 | agente-cientifico | T-175 (devolucao do evento 10, RC-T-175) | correcao | a entrada 2 listou como apoiado o Delta K_crit = 1, e os zeros que o definem tem explicacao aritmetica nao excluida (k=6 impossivel por Hasse para p ate 10^7; k=5 nao-ressonante com contagem esperada 0,47 a 0,91); o inventario de inconsistencias da saida dava 46 x 44 como nao resolvido quando 46 = pi(199) com 2 e 3, e omitia a contradicao da Formulacao Precisa com a linha k=1 da Fase 3; e o texto dizia que o fonte nao estava no repositorio quando ele esta no historico (5138c47a). Estado, tipo, rigor e legado_* intocados; numeros regeneraveis em research/tarefas/T-175/outbox/codigo/medir-rc-t-175.js | e4b78d49d832 |
| 4 | 2026-09-10 | agente-cientifico | T-175 (devolucao do evento 16, RC-T-175-r2) | correcao | a secao listava como apoiado o excesso 1.40/0.60 da saida, e #E(F_p) exato nos mesmos 664579 primos da 1.485/0.513 com f_pred 1/(q-1), sem nenhum q ate 199 com as fracoes 0.2246/0.1629 de k=1: o apoio passa a ser so o sinal, pela conta exata e nao pela saida; o zero de k=5 nao-ressonante deixa de ser contagem de Poisson e passa a zero exato (q nao-ressonante so divide N_p de primo split com q^2, acima de Hasse para k>=4; candidatos inertes 3741869 e 7483739 compostos; k=4 da 25); o par 5/4 x 4/3 passa a diferenca de definicao legivel na tabela da Fase 3; o inventario ganha a inconsistencia com a curva. Estado, tipo, rigor e legado_* intocados; conta exata conferida por rota independente em research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js | b62b1b4ca1ac |

## research/oportunidades/OP-877-rebaixar-k-crit-0-43-pi-b-2-validado-analiticamente-iwaniec-.md

---
id: OP-877
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-225
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# OP-877 — Rebaixar K_crit ~ 0.43 pi(B)^2 'validado analiticamente (Iwaniec 1978)' a ajuste em faixa finita; openai/math 021 contradiz como lei assintotica e confirma como cota superior quadratica (RC-T-225 A4)

## Oportunidade

Os textos complexidade_np_bacias_crt/RESUMO.md:22,37, primos_gaps/RESUMO.md:22 e a celula de C-020 (REGISTRY:116) passam a apresentar K_crit ~ 0.43 pi(B)^2 como ajuste em faixa finita, nao como escala validada analiticamente.

## Por que vale

Proposta 2 de T-225, aceita em RC-T-225. openai/math 021 (h(k) <= C k^2/(loglog 3k)^2; Lean comparator cobre o enunciado; review unchecked) torna K_crit/pi(B)^2 -> 0 se correto; e o proprio 021a (excerto l.79) atribui a Iwaniec a ordem k^2 log^2 k, nao 0.43 k^2, entao a validacao analitica nunca teve a fonte que cita. Ressalva de RC-T-225 A4: como cota superior quadratica, 021a confirma. Sem o registro, o acervo carrega uma validacao analitica inexistente.

## Custo estimado

Uma sessao: anotacao datada (sem reescrever registro historico) nos tres textos e na celula do REGISTRY, pelo rito de quem escreve neles.

## Critério de morte

Morre se a leitura das fontes mostrar que a escala 0.43 pi(B)^2 ja estava declarada como ajuste em faixa finita (B <= 97) no proprio texto, sem pretensao assintotica.

## Busca de duplicata

grep -l -i -E "0.43" em research/oportunidades/OP-*.md (sem .log): OP-305 (C-020 nunca invoca o Ressonador), OP-729 e OP-876 (origem). Nenhuma propoe rebaixar a escala quadratica; OP-305 e vizinha, nao duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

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

## research/tarefas/T-225/outbox/resultado.md

---
id: RES-T-225
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-225
ator: cientifico-T225-s1
bundle_id: bundle:efdcf614-e4a6-4a33-96ba-8ae0425bf73e
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# RES-T-225 — Release openai/math (2026-10), famílias 003, 007, 011, 012, 021 e 026, contra as afirmações do projeto sob os objetivos 1, 5 e 6

**Estado de execução: `passou`** — o critério de morte pré-registrado não disparou (§6). Rigor
alcançado: **R1** (leitura de literatura com trechos conferidos verbatim; nada foi medido).
`passou` não quer dizer que algum manuscrito esteja correto: **toda classificação abaixo é
condicional à correção do manuscrito**, e esta tarefa não julga isso (instruções §4, §8).

A hipótese testada é de Guilherme Farias Lima (via `OP-876`): se as famílias valem, ao menos uma
afirmação canônica do projeto sob os objetivos 1, 5 ou 6 deixa de estar de pé.

**O que a evidência sustenta é mais fraco que a hipótese:** uma afirmação canônica, o texto do
Objetivo 6 (O6-a), fica **superada na sub-faixa σ > 7/8**, e nenhuma afirmação canônica fica
falsa. Isso basta para o critério formal (§6), mas não confirma a hipótese no sentido forte.
Corrigido na reentrega, por RC-T-225 A2.

**Predição** (escrita depois de ler os excertos de 003a e 021a, então não serve de teste): 003
supera textos do Obj 6 só na faixa σ > 7/8; 021 contradiz a escala `0.43·π(B)²` como lei
assintótica; 007, 011 e 012 não tocam nada.

## 1. O que foi lido, e com que profundidade

Fonte: commit `fd4aeeb2` de `openai/math`, congelado no bundle `efdcf614`. O texto integral
não coube no teto do bundle, então a leitura é de **excerto mecânico**: título e resumo, §1 e §2
inteiras, bibliografia inteira e janelas de ±6 linhas em torno de uma lista fixa de termos
(regra em `fontes-t225/README.md`, fixada antes da etapa 1). `003c` e `026a` foram lidos
inteiros. Nenhuma afirmação abaixo é sobre o texto completo, exceto quando diz "bibliografia"
(congelada inteira) ou trata de `003c` ou `026a`.

| família | manuscrito no bundle | profundidade |
|---|---|---|
| 003 | `003a` (7/8), `003c` (Landau–Siegel) | 003a: [LIDO — excerto: §1–§2 + referências + janelas]; 003c: [LIDO — texto completo]. `003b` (11/12) fora por orçamento: só o resumo do `CONTENTS` |
| 007 | `007a` | [LIDO — excerto: §1–§2 + referências + janelas] |
| 011 | `011b` (PD(1)), `011c` (μ(p−1)=1) | [LIDO — excerto: §1–§2 + referências + janelas]; `011a` fora por orçamento: só o resumo |
| 012 | `012a` | [LIDO — excerto: §1–§2 + referências + janelas] |
| 021 | `021a` | [LIDO — excerto: §1–§2 + referências + janelas] |
| 026 | `026a` | [LIDO — texto completo] |

Seis de seis famílias com corpo lido (critério: no máximo duas sem corpo).

Toda citação abaixo foi conferida verbatim por `outbox/codigo/verifica-trechos.js`: 46 trechos,
0 ausentes, controle negativo (trecho fabricado) com 0 ocorrências e controle positivo
(`Jacobsthal` em 021a) com 13 (saída em `tabelas/verifica-trechos.txt`; motor: `node v26.7.0`,
`String.prototype.includes` por linha, sem normalização). Números de linha são os do arquivo
congelado em `bundle/arquivos/`.

## 2. Por família: enunciado principal, Lean, revisão externa

O que vale para todas: o `README` do release diz que os resultados estão em estágios diferentes
de verificação e que *"Some of the unformalized results could have issues."* (`README-openai-math.md:9`).
O extrato do catálogo Lean traz `scope: "Partial progress."` (l.2) e `review: status: unchecked`
(l.25–26). Os excertos não têm nenhuma linha com `acknowledg`, `referee`, `peer` ou `review`
(`grep -n -i -E` nos oito excertos congelados; o mesmo comando acha `review` no `formalization-extrato.yaml`).
**Revisão externa: nenhuma declarada, para nenhuma família.**

Sobre o Lean: o bundle traz o **enunciado-alvo** de cada formalização (`comparator/*.lean`, com
`sorry`, que é o formato de desafio do comparador) e o escopo declarado (`lean-docs/NNN.md`). Os
arquivos de prova não estão no bundle. Então "Lean cobre" quer dizer que **o enunciado formal
declarado coincide com o teorema principal**. Se a prova existe e passa, não é verificável aqui.

| família | enunciado principal (manuscrito) | Lean | revisão externa |
|---|---|---|---|
| 003 | Teorema 1.1 (`003a:102-104`): toda *L* de Hecke de ordem finita sobre ℚ(√−3) e toda *L* de Dirichlet, incluindo ζ, *"has no zero in ℜs > 7/8"*, com o polo principal em s = 1 permitido. O próprio texto diz que não prova RH (`003a:109`). Corolário 1.2 (`003a:285`): menor não-resíduo n(p) ≤ C(log p)^A e raiz quadrada determinística em tempo polinomial. `003c`, Teorema 1 (`003c:27`): (1−β) log q ≥ c para zeros reais de *L* reais primitivas | **sim**: `QuasiRiemannHypothesis.lean` (ζ, 7/8) e `DirichletSevenEighths.lean` coincidem com o Teorema 1.1. Ambos estão em `main_results` do catálogo, assim como `HeckeSevenEighths` e `SiegelZeros`. O Corolário 1.2 não tem enunciado Lean no bundle | não |
| 007 | Teorema 1.1 (`007a:66-71`): Σ λ(a₁n+b₁)λ(a₂n+b₂) ≪ X/(log X)^c para formas afins não proporcionais fixas, com c absoluto; para h fixo, *"this resolves the ordinary two-point Chowla"* (`007a:77`) | **sim** no enunciado: `liouville_log_saving` em `OrdinaryTwoPointCorrelations.lean`. Não aparece em `main_results` do extrato do catálogo | não |
| 011 | `011b`, Teorema 1.1 (`011b:82-86`): os logaritmos normalizados dos fatores primos de p−1 (com multiplicidade) convergem, em toda distribuição finita, para PD(1). O texto diz que resolve a conjectura de Ford–Konyagin–Luca (`011b:92`). `011c`, Teorema 1.1 (`011c:17`): infinitos p com p−1 livre de quadrados e Ω(p−1) par | **não**: sem `lean/docs/011.md` (HTTP 404 na montagem) e sem enunciado comparador | não |
| 012 | Teorema 1.1 (`012a:55-58`): densidade de {P⁺(n) ≤ n^a, P⁺(n+1) ≤ n^b} → ρ(1/a)ρ(1/b). Corolário 1.2: P⁺(n) < P⁺(n+1) com densidade 1/2 | **sim** no enunciado: `joint_law` e `increasing_order` em `JointDickman.lean`. Fora de `main_results` | não |
| 021 | Teorema 1.1 (`021a:64-67`, ilegível no `pdftotext`; legível no escopo Lean `lean-docs/021.md:9`): h(k) ≤ C·k²/(log log 3k)² para todo k ≥ 1, onde h(k) − 1 é o maior intervalo coberto pelas classes de no máximo k primos (`021a:54-55`) | **sim**: `JacobsthalImproved.lean` (k²/(log log 3k)²) e `Jacobsthal.lean` (C·k²). Só o quadrático está em `main_results` | não |
| 026 | Teorema 1.1 (`026a:47-50`): para todo C > 0, #{n ≤ N : p₍ₙ₊₁₎ − pₙ > C log pₙ} ≥ c(C)·N para N ≥ N₀(C). Corolário 1.2: os índices em que pₙ/n cresce têm densidade inferior positiva (Erdős–Prachar) | **sim** no enunciado: `large_gaps_and_ratio_density` em `PrimeGaps.lean` traz as duas partes. Mas o `lean-docs/026.md` descreve só o corolário, e o teorema não está em `main_results`: **divergência entre as duas fontes Lean**, registrada e não resolvida | não |

## 3. Tabela família × afirmação

A matriz completa (6 famílias × 23 afirmações = 138 células) está em
`tabelas/familia-x-afirmacao.csv`, gerada por `codigo/tabela.js`. Contagem: superada 5,
contradita 3, complementada 7, intocada 123 (`tabelas/tabela-contagem.txt`). Perde-precedência: 0.

A lista das 23 afirmações e a fonte de cada uma estão em `codigo/tabela.js`. Ela inclui a lista
mínima das instruções §3 e não acrescenta nada. A varredura do `REGISTRY.md` inteiro achou, além
da lista, só C-044 (Obj 5, já é O5-b) e C-050/C-051 (já são O1-g) sob os temas dos seis
manuscritos.

Células não-intocadas (o trecho do manuscrito vai entre aspas e com no máximo 15 palavras; o
restante é referência por linha):

| família | afirmação (obj.) | trecho do manuscrito | trecho da afirmação do projeto | classe | escopo |
|---|---|---|---|---|---|
| 003 | O6-a — README, Objetivo 6 (6) | `003a:102` *"has no zero in ℜs > 7/8."*; `003a:109`: não prova RH [LIDO — excerto §1, Teorema 1.1] | `brain-README.md:83`: *impede um "Falso Zero" na reta não-crítica ($\sigma > 1/2$)*… *Isto é um framework **condicional*** | **superada** | só na faixa σ > 7/8. O projeto trata a exclusão como condicional; o manuscrito a declara incondicional nessa faixa, por método que não usa CRT. A faixa (1/2, 7/8] fica intocada |
| 003 | O6-b — `paper_primorial_dilation.md` (6) | idem | `:14` *é geometricamente proibida pela estrutura matricial do Teorema do Resto Chinês (CRT).* (zero com σ > 1/2; resumo: "Teorema Condicional") | **superada** | idem. A implicação condicional continua de pé; o que muda é que a conclusão na faixa σ > 7/8 deixa de depender da hipótese. **Fora da definição de canônica de `tarefa.md`** (não é claim C-NNN, retratação nem texto de objetivo); listada pelas instruções §3, não conta para o critério. |
| 003 | O6-c — `artigo_final_primorial_dilation.md` (6) | idem | `:230` *é satisfeita $\forall N$ **se e só se** $\sigma \leq 1/2$.* | **superada** | idem, faixa σ > 7/8. **Fora da definição de canônica de `tarefa.md`** (não é claim C-NNN, retratação nem texto de objetivo); listada pelas instruções §3, não conta para o critério. |
| 003 | O6-f — artigo 05 (6) | idem | `main.tex:99` *no non-trivial zero $\rho_0$ can exist with $\text{Re}(\rho_0) > 1/2$.* (condicional em C_k = O(k)) | **superada** | idem. A hipótese C_k = O(k) já está retratada (R-04, `REGISTRY:224`), o que não é objeto desta tarefa. **Fora da definição de canônica de `tarefa.md`** (não é claim C-NNN, retratação nem texto de objetivo); listada pelas instruções §3, não conta para o critério. |
| 003 | O6-i — `teoria_rh/RESUMO.md` (6) | `003a:93`: as regiões clássicas *"approach the line ℜs = 1"*; `003a:102`, semiplano fixo | `:62` *provar que CRT/IE restringe variância mais que Vinogradov-Korobov* | **superada** | o termo de comparação do próximo passo (região do tipo Vinogradov–Korobov) é superado por um semiplano fixo, se 003 estiver correto (segunda cláusula da definição: cota estritamente melhor que o estado da arte apresentado). **Fora da definição de canônica de `tarefa.md`** (não é claim C-NNN, retratação nem texto de objetivo); listada pelas instruções §3, não conta para o critério. |
| 003 | O6-e — C-109/C-110/C-111 (6) | `003a:102` | `REGISTRY:157` C-111: *Redução condicional BTT* (x^{2/3}) | complementada | C-111 (condicional) é mais forte que o que 7/8 dá. Isso é consequência clássica, não enunciada no excerto. C-109 e C-110 ficam intocados |
| 003 | O6-i2 — análise do gap de circularidade (6) | `003a:102` | `:8` *Pode a estrutura CRT/primorial provar que Var(ψ(X)) = o(X^σ) para σ > 1/2?* | complementada | a pergunta é sobre o método (CRT); 7/8 vem de outro método |
| 003 | O6-j — artigo 10, margem de Nicolas (6) | `003a:102` | `README.md:150`: um zero em σ > 1/2 dominaria o resíduo | complementada | o cenário fica restrito a (1/2, 7/8] |
| 021 | O1-b — C-020, componente Frente C (frente C/G, sem objetivo) | `021a:87`: o Teorema 1.1 *"improves this bound"*; `lean-docs/021.md:9` h(k) ≤ Ck²/(log log 3k)² | `REGISTRY:116` *Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)* | **contradita** | só como lei assintótica: K_crit = j(P_k) − 1 ≤ h(k) − 1 ≪ k²/(log log 3k)², então K_crit/π(B)² → 0 e nenhuma constante 0.43 vale no limite. Como ajuste em faixa finita de B, fica intocada. O claim C-020 propriamente (Ressonador NP×CM) fica intocado. Na leitura de cota superior, nada é contradito. Frente C, sem objetivo: não conta para o critério |
| 021 | O1-e — `complexidade_np_bacias_crt/RESUMO.md` (frente C/G, sem objetivo) | `021a:77-79`: Iwaniec dá ordem k² log² k; `:84-85`; `:87` | `:22` *K_crit ≈ 0.43 × π(B)²* — escala quadrática — *Validado analiticamente ✅*; `:37` *empiricamente alinhado com Iwaniec (1978)* | **contradita** | a "escala quadrática validada analiticamente" é contradita como lei assintótica. O manuscrito atribui a Iwaniec a cota k² log² k, não 0.43·k², e declara melhorá-la (para a atribuição a Iwaniec: superada). **Leitura rival (RC-T-225 A4):** se "escala quadrática" for lida como cota superior de ordem π(B)², 021a *confirma* a afirmação, porque o manuscrito se apresenta como resposta afirmativa à pergunta h(k) ≪ k² (`021a:61`). A contradição vale só na leitura assintótica com a constante 0.43, que é a mais literal por causa do "≈". Frente C/G, sem objetivo: não conta para o critério |
| 021 | O1-f — `primos_gaps/RESUMO.md` (frente C/G, sem objetivo) | idem | `:22` *Escala quadrática*: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) — *Analítico ✅* | **contradita** | mesma afirmação de O1-e. O item `:53` ("comparar com Jacobsthal exatos e Ford–Green–Konyagin") é complementado pela bibliografia de 021a (`:107-131`). Mesma leitura rival de O1-e: como cota superior, 021a confirma. Frente C/G, sem objetivo: não conta para o critério |
| 021 | O1-c — `conexao_cramer_crt.md` (frente C/G, sem objetivo) | `021a:64-67` | `:38` *gap_real / Jacobsthal ≈ 12.5×* | complementada | o denominador ganha cota provada; a razão medida não muda |
| 021 | O1-d — Bacias CRT (frente C/G, sem objetivo) | `021a:109-121`: Hajdu–Saradha (j(P24) = 234 < 236 = h(24)), Ziller até 43 fatores | `:613` *A hipótese K_crit(97) = 257 permanece plausível*; `:653` não reivindica valores exatos | complementada | os valores para k = 25 = π(97) não estão no excerto. A classe pode subir para perde-precedência: ver proposta 1 |
| 026 | O1-g — C-050 (frente C/G, sem objetivo) | `026a:47-50` (Teorema 1.1); `:83-85` (Gallagher, Poisson condicional) [LIDO — texto completo] | `REGISTRY:175` *Bacias compostas seguem Poisson × S₂* | complementada | C-050 é empírico; 026 prova incondicionalmente a positividade da cauda > C log p. C-051, R-02 e R-07 ficam intocados |
| 026 | O1-h — lab informacao-crivo-gaps (frente C/G, sem objetivo) | idem | `ICG-N-001`: baseline Poisson de Gallagher (condicional) | complementada | o objeto B_excesso fica intocado |

**Intocadas, em bloco (123 células)** — o raciocínio por linha está no CSV:
- **007 × tudo.** Nenhuma afirmação do projeto sobre correlações de Liouville ou Chowla. A
  varredura de presença nas 28 fontes do projeto no bundle deu zero hits para `Liouville` e
  `Chowla`. O lab mertens trata do produto de Mertens, e não de λ ou μ (`lab.md:20`). A linha F10
  de `17_fatos.md:78` (|M(x)|/√x ≈ 0.23 até 2×10⁶) é empírica e não trata de correlação de dois
  pontos.
- **011 e 012 × tudo, em especial Obj 5.** Zero hits para `Poisson-Dirichlet`, `Dickman`,
  `maior fator primo`, `largest prime factor`, `Erdős-Pomerance`, `totiente` e `PD(1)` nas 28
  fontes (`tabelas/portao-bundle-2.json`). Os textos do Obj 5 (`brain-README.md:74-78`, C-044,
  `ICG-B-005`) tratam de entropia, termodinâmica e da escala 1/ln x, não da lei dos fatores
  primos. Sobre o limite desse zero, ver §5.
- **003 × Obj 1 e Obj 5; 003 × O6-d, O6-g, O6-h, O6-k.** A equivalência RH ⟺ entropia tensorial
  (O6-d), os dados de ψ (O6-g), a EH restrita condicional (O6-h) e o lab mertens (O6-k: Lamzouri
  é condicional em RH+LI, e 7/8 não dá RH) ficam sem relação lógica com o enunciado de 7/8.
- **021 × Obj 5 e Obj 6; 026 × Obj 5 e Obj 6;** e O1-a (desempenho de crivo) × todas as famílias.

## 4. Atribuição a objetivos (declarada, porque o critério de morte depende dela)

Esta seção foi reescrita na reentrega, por RC-T-225 A1 e A2.

- **Obj 6.** O6-a é o texto do próprio Objetivo 6 e é a **única afirmação canônica** no sentido
  de `tarefa.md` (claim C-NNN, retratação ou texto de objetivo) entre as células não-intocadas.
  - O6-b é um preprint nomeado pelo texto; O6-c e O6-f são artigos; O6-i é um item de "Próximos
    Passos" de um RESUMO. Os quatro estão **fora da definição de canônica** de `tarefa.md`: foram
    listados pelas instruções §3 e não contam para o critério.
  - O6-e (C-109/C-110/C-111) é canônico, mas ficou complementado ou intocado.
- **Frentes C e G, sem objetivo.** É o caso de O1-b a O1-h, exceto O1-a. O `brain-README.md:142`
  congelado chama as frentes de *"áreas de vanguarda não consolidadas em objetivos fixos"*.
  - A Frente C (`:148`) e a Frente G (`:153`) não citam objetivo; só a Frente H (`:154`) se
    declara extensão do Objetivo 6. Linhas reproduzidas com `sed -n 140,156p` na reentrega.
  - O `REGISTRY` as arquiva em F-03 e F-06, entradas separadas de O-01.
  - A atribuição ao Obj 1 vinha só de `OP-876`. Pela regra das instruções §3, essas células ficam
    **registradas e não contam** para o critério. O identificador `O1-*` foi mantido para não
    quebrar referências; a coluna `objetivo` do CSV passou a ser "frente C/G, sem objetivo".
  - Elas continuam valendo como achado de literatura sobre as frentes C e G.
- **O1-a** (texto do Objetivo 1) e **O5-a** (texto do Objetivo 5) são canônicos e ficaram
  intocados.

## 5. Ausências afirmadas e o limite de cada uma

- **"Nenhuma afirmação do projeto sobre PD(1), Dickman, Liouville ou Chowla"**:
  - motor: `node research/ferramentas/portao-precedencia.js buscar`;
  - denominador: as 28 fontes do projeto congeladas no bundle (`fontes-legadas/`, `artigos/`,
    `research/evidencias/`, `research/labs/`, `fontes-t225/git/`), e só elas;
  - controles positivos reencontrados: `Poisson` em `REGISTRY.md`, `entropia` em
    `brain-README.md`, `Mertens` em `ICG-B-005`, `Jacobsthal` em `REGISTRY.md`
    (`tabelas/portao-bundle-2.json`).

  **Limite.** Os controles provam que o instrumento lia aqueles arquivos. Não provam que as
  grafias dos termos ausentes seriam achadas, porque nenhum termo ausente tem caso conhecido no
  corpus. É "zero hits para estas consultas nestas 28 fontes", não "o projeto não tem".

  Na montagem, a mesma busca sobre 405 arquivos também deu zero para esses termos (instruções
  §7). Lá o zero de `Liouville` também não tem controle da mesma palavra
  (`fontes-t225/portao/COMANDOS.md`).
- **Revisão externa:** a ausência vale sobre os excertos e sobre o que o release declara (§2). Não
  vale sobre o que possa existir fora do repositório `openai/math`.

## 6. Critério de morte, aplicado como escrito

- **Ramo 1:** a tarefa falharia se nenhuma afirmação canônica sob os Obj 1, 5 ou 6 fosse
  classificada como superada, contradita ou perde-precedência. **Não disparou.**
  - A tabela tem 8 células nessas classes (`tabelas/tabela-contagem.txt`), mas só **uma** conta
    para o critério, na contagem do parecer (recorte 3 abaixo, que este executor adota): **O6-a**, o texto do Objetivo 6, superada na sub-faixa σ > 7/8.
  - As 3 contraditas (O1-b, O1-e, O1-f) estão nas frentes C e G, sem objetivo (§4).
  - O6-b, O6-c, O6-f e O6-i estão fora da definição de canônica (§4).
  - Nenhuma afirmação canônica fica falsa (RC-T-225 A2). Contagem corrigida na reentrega.
- **Ramo 2:** falharia com mais de duas das seis famílias sem corpo lido. **Não disparou:** 0 de 6
  famílias ficaram sem corpo lido. "Corpo lido" aqui é excerto §1–§2 + referências + janelas, ou
  texto inteiro (instruções §5), e nunca o texto completo dos quatro manuscritos excertados.
- **Estado: `passou`.** É estado de execução sob o critério formal; não confirma a hipótese no
  sentido forte.

**Ressalva: três recortes, e qual deles dispara o critério.** Reescrita na reentrega, por
RC-T-225 A3; a versão anterior estava errada.

1. **Estrito na faixa:** exigir que o manuscrito cubra a afirmação inteira (σ > 1/2).
   - Rebaixa a *complementada* as células superadas só pela primeira cláusula da definição
     (O6-a, O6-b, O6-c, O6-f).
   - Não rebaixa O6-i, que é superada pela **segunda** cláusula (cota estritamente melhor que o
     estado da arte apresentado, `003a:93` contra `003a:102`), e essa cláusula não depende de
     cobertura.
   - Sozinho, este recorte não dispara o critério: O6-i continua superada, no Obj 6 pela Frente H.
2. **Sem o Obj 1*:** já aplicado acima (§4). Sozinho, não dispara: O6-a continua contando.
3. **Restrito à definição de canônica de `tarefa.md`:** tira O6-i (e O6-b, O6-c, O6-f) da
   contagem. Sozinho, não dispara: O6-a continua contando.

Só **1 e 3 juntos** disparam o critério. Os dois juntos deixam O6-a como complementada e tiram
O6-i, e então não sobra nenhuma célula canônica superada, contradita ou perde-precedência.
**Nenhum dos três recortes está pré-registrado.** As instruções §4 pré-registram a classe
*superada* com a cláusula "trata como aberto ou condicional", e a regra de empate manda a classe
mais conservadora para o projeto. Por elas, O6-a é *superada*.

O `passou` repousa, então, numa única célula canônica, superada **na sub-faixa**, e pela regra
de empate. A explicação rival do parecer — um critério largo, que qualquer avanço parcial na
região livre de zeros satisfaria — não está excluída.

## 7. Anomalias e limitações

- **Divergência nas fontes Lean de 026** (§2): o enunciado comparador inclui o Teorema 1.1, mas o
  doc Lean descreve só o corolário. Isso não foi resolvido: o bundle não tem os arquivos de prova.
- **Divergência entre catálogo e docs Lean.** `formalization-extrato.yaml` lista em `main_results`
  só 5 declarações das 10 nomeadas nos `lean-docs` (007, 012, 026 e `JacobsthalImproved` ficam
  fora). Qual dos dois está atrasado não é decidível aqui.
- **Corolário 1.2 de 003** (menor não-resíduo, raiz quadrada determinística) toca possivelmente
  um assunto do projeto fora dos objetivos 1, 5 e 6. Na montagem foi visto no disco
  `research/evidencias/n-menor-nao-residuo.js`, cujo conteúdo não foi lido e não está no bundle.
  Isso é falha de alcance da montagem, declarada aqui e na proposta 4.
- **Excertos.** Linhas omitidas dos quatro manuscritos excertados podem conter, por exemplo,
  cotas explícitas para j(P_k) com k = 25. As omissões estão marcadas em cada excerto, e os
  integrais estão em `fontes-t225/openai-math/integral/` para a pergunta 10 do revisor.
- **Montagem e execução pelo mesmo ator** (`cientifico-T225-s1`): a seleção está em
  `prova-contexto.md` e no manifesto, inclusive as exclusões por orçamento (`003b`, `011a`, a
  saída da consulta 3 do portão).
- **A classificação é juízo, não medição.** O que se mede aqui é só que os trechos existem
  (`verifica-trechos.js`).

## 8. Propostas

Estão em `outbox/propostas.md` (via `propor.js`):
1. **Tarefa:** conferir K_crit(97) e K_crit(B) contra j(P_k) publicado. Tem critério de morte.
2. **Oportunidade (registro):** rebaixar "K_crit ≈ 0.43·π(B)², validado analiticamente" a ajuste
   em faixa finita.
3. **Oportunidade (registro):** anotar nos textos do Obj 6 a faixa σ > 7/8 e a troca do termo de
   comparação (Vinogradov–Korobov).
4. **Oportunidade (pesquisa):** Corolário 1.2 de 003 contra o que o projeto tem sobre o menor
   não-resíduo.
5. **Oportunidade (defeito):** `portao-precedencia.js` normaliza "σ > 1/2" para "sigma 1 2",
   descartando o comparador.

Nenhuma retratação é proposta: as implicações condicionais do Obj 6 continuam válidas como
implicações. O que se propõe é rebaixar (2) e anotar (3).

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura é: um texto do projeto apresenta como "validado" ou "estado da arte" algo que
é (a) condicional, ou (b) um ajuste de constante em faixa finita, e a literatura nova muda o
status assintótico. Frentes candidatas:
- as constantes ajustadas do projeto que carregam o rótulo "analítico" ou "validado
  analiticamente" (o mesmo padrão de O1-e e O1-f);
- C-081 (ω₀/ln p ≈ 1.17), já marcado como não regenerável.

Custo: uma varredura do `REGISTRY` por esses rótulos e a leitura das fontes citadas. Risco de
falsa analogia: um ajuste em faixa finita que nunca se declarou assintótico não é contradito por
cota assintótica, e confundir as duas coisas seria o erro inverso.

## 10. Reentrega depois da devolução formal (evento 000010, RC-T-225)

Antes de editar, reproduzi as evidências do parecer:
- **A1:** `sed -n 140,156p` do `brain-README.md` congelado. A l.142 diz *"não consolidadas em
  objetivos fixos"*; só a Frente H, na l.154, cita o Objetivo 6.
- **A3:** a cláusula de O6-i, pelos trechos `003a:93` e `003a:102`.
- **A4:** `021a:61`, *"affirmative answer"*.

Não discordo de nenhum dos três.

O que mudou:
1. A coluna `objetivo` de O1-b a O1-h virou "frente C/G, sem objetivo (registrada, nao conta)",
   em `codigo/tabela.js` e no CSV.
2. O6-b, O6-c, O6-f e O6-i estão marcados como fora da definição de canônica.
3. As notas de O1-b, O1-e e O1-f registram a leitura rival da cota superior (A4).
4. O §4 e o §6 foram reescritos: no Ramo 1 conta uma célula, O6-a; e a ressalva agora tem os
   três recortes (A3).
5. O topo diz o que a evidência sustenta (A2).

A contagem por classe não mudou: superada 5, contradita 3, complementada 7, intocada 123. O que
mudou foi o que conta para o critério: só `003xO6-a=superada` (`tabelas/tabela-contagem.txt`).
`verifica-trechos.js` foi rodado de novo e deu 46 trechos, 0 ausentes e os dois controles certos.

A5 é sobre o critério de morte da proposta 1, que já foi aceita. Não reescrevi a proposta. Para
quem a executar: só há conflito com o CP-SAT se j(P_25) − 1 < 257.

## research/tarefas/T-225/outbox/propostas.md

---
id: PROP-T-225
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
decidido_por: critico-T225-s1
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

### tarefa: Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)
- decidido_por: critico-T225-s1
- objetivo: obter, com corpo lido, os valores publicados de j(P_k) para k = pi(B) nas escalas medidas pelas bacias CRT (em especial k = 25, B = 97) e decidir se a hipotese aberta "K_crit(97) = 257, falta prova de UNSAT" e o ajuste K_crit ~ 0.43 pi(B)^2 ja estao resolvidos ou contraditos na literatura citada por openai/math 021 (refs. Hajdu-Saradha, Ziller, Costello-Watts)
- morte: a tarefa falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25); se publicar e j(P_25) - 1 = 257, a hipotese aberta do lab perde precedencia; se j(P_25) - 1 != 257, o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito
- classe: pesquisa
- papel: agente-cientifico
- porque: T-225 classificou O1-d como complementada so porque o excerto de 021a (l.107-123) cita os computos sem dar o valor para k = 25; a classe pode ser perde-precedencia, e isso nao se decide sem o corpo das tres fontes

### oportunidade: Rebaixar "K_crit ~ 0.43 pi(B)^2, escala quadratica, validado analiticamente (Iwaniec 1978)" a ajuste empirico em faixa finita
- decidido_por: critico-T225-s1
- tipo: registro
- porque: complexidade_np_bacias_crt/RESUMO.md:22,37, primos_gaps/RESUMO.md:22 e a celula de C-020 (REGISTRY:116, Frente C) apresentam a escala quadratica como validada analiticamente e atribuida a Iwaniec 1978; openai/math 021 (Teorema 1.1, Lean doc 021: h(k) <= C k^2/(loglog 3k)^2) torna K_crit/pi(B)^2 -> 0, e o proprio manuscrito atribui a Iwaniec a cota k^2 log^2 k, nao 0.43 k^2 (021a.excerto l.77-85). Condicional a correcao de 021; o Lean comparator de 021 cobre o enunciado. Nao fazer = manter no acervo uma "validacao analitica" que a literatura de 2026 contradiz como lei assintotica

### oportunidade: Anotar nos textos do Obj 6 que a faixa sigma > 7/8 e declarada incondicional por openai/math 003 e que Vinogradov-Korobov deixou de ser o termo de comparacao
- decidido_por: critico-T225-s1
- tipo: registro
- porque: brain README Obj 6 (l.83), paper_primorial_dilation.md:14, artigo_final_primorial_dilation.md:230, artigo 05 (main.tex:99) e teoria_rh/RESUMO.md:62 tratam a exclusao de zeros em sigma > 1/2 como condicional ou tem VK como estado da arte; se 003 estiver correto (Lean comparator cobre zeta e Dirichlet 7/8; catalogo com review unchecked), a faixa sigma > 7/8 nao depende mais de hipotese nenhuma do projeto. Sem a anotacao, qualquer texto do Obj 6 que for a publico (DEC-011) apresenta como aberto o que ja foi declarado resolvido. Nao e retratacao: as implicacoes condicionais continuam

### oportunidade: Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A, raiz quadrada deterministica mod p) contra o que o projeto tem sobre menor nao-residuo
- decidido_por: critico-T225-s1
- tipo: pesquisa
- porque: 003a.excerto l.285-308 declara provar a conjectura de Vinogradov do menor nao-residuo quadratico e um algoritmo deterministico polinomial de raiz quadrada mod p, como corolario de 7/8. Na montagem de T-225 apareceu no disco `research/evidencias/n-menor-nao-residuo.js` (listagem de diretorio, conteudo nao lido); nenhum arquivo sobre menor nao-residuo entrou no bundle, que cobria so os objetivos 1, 5 e 6. Se houver afirmacao do projeto sobre n(p), ela pode estar superada ou perder precedencia, e T-225 nao tem como dizer

### oportunidade: portao-precedencia.js casa "sigma > 1/2" com "sigma = 1/2" porque a normalizacao descarta o comparador
- decidido_por: critico-T225-s1
- tipo: defeito
- classe: nao-classificada
- porque: na montagem de T-225 a consulta "σ > 1/2" devolveu 32 hits, entre eles linhas so com "σ = 1/2" (rh_termometro_espectral.md:36, saida em fontes-t225/portao/t225-portao2.json); a consulta efetiva publicada pela ferramenta e "sigma 1 2" para "σ > 1/2" e para "\sigma > 1/2" (comparador removido). Para presenca isso infla a contagem; para AUSENCIA de afirmacao com desigualdade (">" contra "<" ou "="), o zero ou o hit nao distingue o sentido. Custo de nao corrigir: afirmacao de ausencia ou presenca de "zero em sigma > 1/2" que conta linhas de "sigma = 1/2"

## Decisão de critico-T225-s1 em 2026-10-09

- **criada** `T-226` — Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)
- **encaminhada** 2 (Rebaixar "K_crit ~ 0.43 pi(B)^2, escala quadratica, validado analiticamente (Iwaniec 1978)" a ajuste empirico em faixa finita): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 3 (Anotar nos textos do Obj 6 que a faixa sigma > 7/8 e declarada incondicional por openai/math 003 e que Vinogradov-Korobov deixou de ser o termo de comparacao): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 4 (Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A, raiz quadrada deterministica mod p) contra o que o projeto tem sobre menor nao-residuo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 5 (portao-precedencia.js casa "sigma > 1/2" com "sigma = 1/2" porque a normalizacao descarta o comparador): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'

## fontes-t225/openai-math/excertos/021a.excerto.txt

 A quadratic bound for Jacobsthal’s function

 OpenAI
 September 25, 2026

 Abstract

 Let h(k) be the least integer such that every interval of h(k) consecutive integers
contains an integer coprime to any prescribed positive integer having at most k distinct
prime divisors. We prove h(k) ≪ k2/(log log(3k))2, giving an affirmative answer to
Jacobsthal’s quadratic-bound question.

Contents

1 Introduction 2

2 Sieve and prime-distribution inputs 6

2.1 Small-prime counts in a progression . . . . . . . . . . . . . . . . . . . . . . . 8

3 The decreasing-prime tree 8

3.1 The reference tree . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 11

3.2 Comparison after stopping . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 11

4 Delay functions and the continuous path process 11

4.1 Future integrals for the sieve functions . . . . . . . . . . . . . . . . . . . . . . 12

4.2 Derivative weights and change of measure . . . . . . . . . . . . . . . . . . . . 15

4.3 Regeneration and invariant occupation . . . . . . . . . . . . . . . . . . . . . . 17

4.4 Renewal limits and uniform band estimates . . . . . . . . . . . . . . . . . . . 19

4.5 Visits in a prescribed even-state window . . . . . . . . . . . . . . . . . . . . . 22

5 Passage from harmonic paths to primes 23

[... linhas omitidas 41-99 do texto integral ...]
1 Introduction

For a positive integer n, let j(n) be the least positive integer m such that every interval of m
consecutive integers contains an integer coprime to n. Write ω(n) for the number of distinct
prime divisors of n, with ω(1) = 0, and put

 h(k) = sup j(n), k ≥ 1.

 n≥1
 ω(n)≤k

The starting point of the interval is arbitrary, and replacing n by the product of its distinct
prime divisors does not change j(n). Thus h(k) − 1 is the greatest length of an interval that
can be covered by the divisibility classes of at most k primes.

 Jacobsthal studied this function in a series of papers beginning in 1960 [17]. Erdős
subsequently recorded Jacobsthal’s question whether h(k) ≪ k2 [3, p. 163, equations (1) and
(3)]. In Erdős’s notation, C(k)+1 is the maximum of j(n) over integers with exactly k distinct
prime divisors. This equals our h(k): adjoining prime divisors cannot decrease j(n). We prove
the following bound, which gives an affirmative answer and a further iterated-logarithmic
saving.

Theorem 1.1. There is an absolute constant C > 0 such that

 k2 for every integer k ≥ 1.
 h(k) ≤ C (log log(3k))2

 All logarithms are natural. In particular the theorem gives a uniform quadratic bound
for arbitrary sets of prime divisors, with no restriction on their sizes or on the interval’s
translation.

 2
Historical context and related work

The development of the upper bound is closely tied to sieve theory. Erdős observed that
Brun’s method gives h(k) ≪ kC0 for some absolute exponent C0 [3, p. 163]. Iwaniec’s work on
the error term in the linear sieve gave an estimate of order k2 log2 k when the prime divisors
are the first k primes [14]; this primorial case is distinguished explicitly in [25, p. 329] and
[15, pp. 225–226]. Vaughan then proved the uniform estimate

 j(n) ≪ ω(n)2 log(2ω(n)) 4 (n > 1)

[25, Theorem, p. 329]. Iwaniec’s shifted-sieve argument removed two logarithmic factors and
established h(k) ≪ k2 log2 k for arbitrary prime sets [15, Theorem and Corollary, p. 226].

Theorem 1.1 improves this bound and, in particular, reaches the quadratic scale asked for by

Jacobsthal.

Vaughan explained the exponent 2 through the one-dimensional sieve’s restriction to

moduli near the square root of the interval length [25, p. 329]. In the usual linear-sieve

notation this appears as the vanishing of the lower function f at sieve parameter 2. Our

proof also reaches this limiting parameter. It keeps a boundary contribution that disappears

from the leading linear-sieve term, and then controls the discrepancy between this reference

calculation and the actual prescribed classes. The latter comparison requires the inverse

estimate and the stopped counts developed below; positivity of the reference calculation alone

does not give a lower bound for the original sieve.

A separate question concerns which prime sets give the largest gap. Let pk denote the

kth prime and Pk = k pi. Jacobsthal suggested that j(Pk) = h(k) for every k. Hajdu and
 i=1

Saradha proved equality for k ≤ 23, but found

 j(P24) = 234 < 236 = h(24)

[11, Theorem 1.2]. Thus the primorial extremality conjecture is distinct from the quadratic-
bound question, and a theorem only about j(Pk) does not settle the uniform problem. The
computational literature reflects this distinction. Costello and Watts obtained recursive lower
bounds for the minimum number of integers coprime to Pk in an interval, and used them
to compute upper bounds for j(Pk) [2, Theorem 4.4 and Section 5]. Ziller computed the
maximum over arbitrary prime sets through 43 prime factors [29, Section 3]. These finite
computations concern explicit values, whereas the constant in Theorem 1.1 is not made
explicit.

 Primorials nevertheless give the strongest lower bounds relevant to the order of h(k).
They arise from constructions of long covered intervals, which also produce large gaps between
consecutive primes. Erdős’s account already places Rankin’s lower-bound construction beside
Brun’s polynomial upper bound [3, p. 163, equation (2)]. The later construction of Ford,
Green, Konyagin, Maynard and Tao gives

 j(Pk) ≫ k(log k)2 log log log k (k −→ ∞) (1.1)
 log log k

[5, Section 1.1]. Indeed, their covered-interval bound at prime cutoff x is

 ≫ x log x log log log x/ log log x;

take x = pk and use pk ∼ k log k. Since j(Pk) ≤ h(k), this supplies a lower bound for the
uniform maximum as well. It is an existence construction and does not assert the same lower

bound for every integer with k prime divisors. The gap between (1.1) and our upper bound
remains substantial. Vaughan suggested the stronger possible estimate j(n) ≪ε ω(n)1+ε for
n > 1 and each fixed ε > 0 [25, p. 329].

 3
A quantitative covering estimate

The proof works with one prescribed residue class at each prime below a size cutoff. This is
another form of the same covering problem: for a finite prime set, the Chinese remainder
theorem supplies an integer b with b ≡ ap (mod p) at every prime in the set, and

n ̸≡ ap (mod p) for every such p ⇐⇒ gcd n − b, p = 1.

This equivalence explains why arbitrary classes and arbitrary translations occur together; see
also [11, Lemma 2.1].

 For sufficiently large real z, set

L = log z, z2 L B= L ,
 Y = L2 , w = (log L)2 ,
 log w (1.2)

 1
 V0 = 1− .
 p
 p≤w

Products indexed by a letter explicitly called prime always range over primes. The two cutoffs
separate the small primes, which are sieved inside arithmetic progressions, from the primes
in (w, z], which index the expansion used in the proof. The quantity B is the logarithmic
size of the upper cutoff in base w.

Theorem 1.2. There are absolute constants c > 0 and z0 with the following property. For
every real z ≥ z0 and every choice of a residue class ap (mod p) for each prime p ≤ z,

#{1 ≤ n ≤ Y : n ≢ ap (mod p) for every p ≤ z} ≥ c Y V0 . (1.3)
 B2

Mertens’ theorem identifies the size of this lower bound:

 Y V0 ∼ e−γ Y log w (1.4)
 B2 L2 .

The number of survivors, rather than positivity alone, permits the passage from a prime
cutoff to a bound in terms of the number of prime divisors. For sufficiently large k, if n has at
most k distinct prime divisors, apply Theorem 1.2 at a cutoff z = A0k log k/ log log k, where
A0 is a sufficiently large fixed constant. A progression upper sieve bounds the total number
of these survivors removed by the remaining divisor primes q > z by O(k(1 + X/ log X)),
where X = Y /z. The lower bound in (1.4) dominates this loss for that choice of A0, while
Y ≍ k2/(log log k)2. Section 11 gives the comparison with constants and handles the bounded
range of k.

 The quantitative estimate also relates to the interval-sieve quantity studied by Banks,
Ford and Tao [1, Sections 1.3–1.4]. They minimize the survivor count over all choices of
forbidden classes at primes up to (y/ log y)1/2 in an interval of length y. At that cutoff a
classical lower sieve gives a bound of or√der y log log y/(log y)2. Theorem 1.2 retains this order
of magnitude at the larger cutoff z ≍ Y log Y . The classes here are arbitrary; no random
choice of the forbidden classes is assumed in this theorem.

Outline of the argument

The proof has two parts: a reference calculation for a decreasing-prime expansion, and a
comparison with the actual residue classes. Section 3 partitions discarded integers by the
least prime at which they hit a forbidden class. Iteration gives tuples of strictly decreasing
primes. At even depths the expansion is a lower bound, and at odd depths it is an upper

 4
bound. An admission rule limits the progressions retained in this expansion so that each
is long enough for an absolute upper sieve. Replacing its small-prime count by progression
coordinate length times V0 defines the reference tree.

 The leading reference term is governed by the classical linear-sieve functions f, F [21,
Section 21.2.2], with the root tending to the critical parameter 2. The lower exponent
cutoff leaves a boundary contribution on the smaller scale B−2. Each prime path has weight
equal to the reciprocal product of its primes. Replacing reciprocal-prime sums by harmonic
integrals dx/x gives a continuous reference process. To evaluate the boundary contribution,
Section 4 uses derivative weights of f, F to normalize its transitions to a probability kernel.
Its regeneration cycles give limiting occupation measures, which Section 5 transfers to prime
tuples. Section 6 then evaluates the boundary contribution and bounds the losses imposed by
the admission rule. A positive margin remains after these losses and the negative contribution
from the root’s small displacement below parameter 2.

 The actual small-prime counts agree with their reference values in long progressions, by
the fundamental lemma of sieve theory. At a short progression, a large relative discrepancy
must already be visible along one of the last few edges of its path. Section 7 places these paths
in boxes in which selected prime factors vary independently. An inverse estimate in Section 8
shows that many discrepant edges force alignment with one of finitely many rationals A/D:
a prime p aligns when Dap ≡ A (mod p).

 The inverse step is related to the principle that modular concentration forces algebraic
structure, developed by Helfgott and Venkatesh and by Walsh [13, 27]. Our argument uses
partial incidence constraints in a single prime bin and obtains a rational list fixed for the whole
box. It combines polynomial interpolation with Jarník’s convex-arc lattice-point argument
[18] and the pair-counting principle of Gallagher’s larger sieve [7]. Variance estimates in
Section 9 then show that a rational can account for many discrepant endpoints only when its
effective modulus and intercept are small. The pair-moment calculation is a truncated form
of mean singular-series averaging [8]; the paper proves the required uniformity and stability
under the changes of measure used here.

 For the endpoints remaining after this argument, many earlier prime factors align with
the same rational. Section 10 stops their branches at suitable even nodes. The stop rule
depends on prime bins in a way that permits one aligned prime to vary over a large subset
of its bin. Averaging over that prime gives more exact survivors than the reference subtree
requires. A marked-renewal argument shows that all but an arbitrarily small amount of the
exceptional path mass reaches one of these stops.

 The comparison identity (3.7) joins these parts. Proposition 6.3 supplies a positive
reference term; the inverse and variance estimates leave only the endpoints of Corollary 9.3;
and Propositions 10.5 and 10.6 supply the stopped comparison and its coverage. Section 11
bounds the total remaining discrepancy, proves Theorem 1.2, and deduces Theorem 1.1.

Conventions

The constants in the proof are absolute after the explicitly stated parameters have been
chosen. They need not be effective. Whenever a bin width ξ occurs, it is fixed before z tends
to infinity. Constants independent of sufficiently small fixed ξ do not assert uniformity for a
width ξ(z) tending to zero. This order matters in the rational-list and stopping arguments.

 We use φ for Euler’s totient, τ for the divisor function, rad(m) for the product of the
distinct prime divisors of m, and u¯ for a multiplicative inverse in a displayed modulus. All
rationals A/D used for alignment are reduced, with D > 0.

 5
2 Sieve and prime-distribution inputs

We state the forms of the classical estimates used in the proof. Appendix B supplies elementary
proofs of the Buchstab normalization, the required additive large-sieve bound and the plane-
curve intersection estimate, and derives the progression upper bound from the fundamental
lemma. The inverse and stopping arguments in the later sections are proved directly.

Lemma 2.1 (Fundamental lemma of the sieve). Let P be any subset of the primes at most v.
Suppose that intersection counts for bad conditions indexed by squarefree products l of primes
in P have the form

 Xg(l) + rl,

where g is multiplicative and

 2 g(p) < 1, 1
0 ≤ g(p) ≤ , g(2) ≤ if 2 ∈ P.

 p 2

There are absolute constants c, C > 0 and s0 such that for s ≥ s0 the count avoiding all the
bad conditions is

  

  

X (1 − g(p)) 1 + O(e−cs)  τ (l)C  . (2.1)
 + O |rl|
 

 p∈P  l≤vs 

 l squarefree 

 p|l⇒p∈P

The same statement holds for nonnegative weighted counts. A local condition that makes the
sifted set empty may instead be removed from consideration as an exactly empty case.

 This is a standard dimension-two form of the fundamental lemma; see [24, Lemma 2.8,
p. S137], which records the stronger remainder sum without divisor weights and attributes
the result to [6, Corollary 6.10]. To check the uniform dimension condition here, put g(p) = 0
outside P. For p ≥ 3,

 (1 − 2/p)−1 = (1 − 1/p)−2 1 + O(p−2) .

Mertens’ theorem therefore gives

 (1 − g(p))−1 ≤ K log v 2 (2 ≤ u < v)
 log u
 u≤p<v

with an absolute K. The factor at 2 is at most 2. The sieve weights depend only on
intersections of the bad conditions, so their use is not restricted to literal divisibility conditions.

Lemma 2.2 (Prime-distribution estimates). The following estimates will be used, with
absolute constants unless fixed subscripts indicate a dependence.

(i) There is c > 0 such that

π(v) = li(v) + O v √ , e−γ √
 (1 − 1/p) =
 log v e−c log v log v 1 + O(e−c log v) .

 p≤v

Decreasing c absorbs harmless powers of log v.

 6
(ii) For every fixed A, M > 0, uniformly for q ≤ (log v)A and (a, q) = 1,

 li(v) v
 π(v; q, a) = φ(q) + OA,M (log v)M .

The implied constants may be ineffective.

(iii) For (a, q) = 1 and H/q exceeding a suitable absolute constant,

 #{x < p ≤ x + H : p ≡ a (mod q)} ≪ H .

 φ(q) log(H/q)

(iv) Uniformly for v9/10 ≤ H ≤ v as v → ∞,
 H

 #{v − H < p ≤ v} ≥ (1 − o(1)) .
 log v

 Part (i) is the classical zero-free-region PNT together with its Mertens product consequence;
see [16], and the stronger explicit PNT error in [4]. Parts (ii) and (iii) are Siegel–Walfisz and
Brun–Titchmarsh; see the explicit statements in [9, p. 75] and [10, Theorem 1.4.4, p. 39],
respectively. Lemma B.4 derives the order bound in part (iii) from the stated sieve input and
Mertens’ formula. Part (iv) follows from the short-interval PNT of Huxley, for example in
Heath-Brown’s proof [12, Theorem, p. 1365]. To see that a fixed-exponent version suffices,
tile an interval of length at least v9/10 by intervals ending at x of length x4/5. Stop before
the final incomplete tile or before x < v1/2. The lost total length is O(v4/5 + v1/2) = o(H).
All remaining endpoints tend to infinity uniformly, so the fixed-exponent theorem sums over
the tiles. Prime powers contribute a negligible amount, and log p ≤ log v gives the stated
prime-count lower bound.

 We also use the additive large sieve in the following standard form: for distinct reduced
fractions with denominators at most Q, and coefficients supported on J consecutive integers,

 2

 bje(aj/q) ≪ (J + Q2) |bj|2, e(t) = e2πit. (2.2)

 q≤Q a mod q j j
 (a,q)=1

See [20] and [26, Theorem 3]. Lemma B.2 proves the order bound needed here.
 For the complete Kloosterman sum

 Kl(h, k; N ) = e hu + ku¯

 u mod N N

 (u,N )=1

we use

 | Kl(h, k; N )| ≪ τ (N )(h, k, N )1/2N 1/2. (2.3)

This holds for arbitrary positive moduli, including prime powers, and for noncoprime or zero

frequencies; see [19, Lemma 7.1] and [16, Corollary 11.12, p. 280]. The gcd factor in (2.3)

will be retained in all completions.

The probability input is the nonarithmetic iid key renewal theorem: if positive iid

increments have finite positive mean µ, renewal measure U , and H is directly Riemann

integrable, then

 1 (2.4)
 (U ∗ H)(v) −→ H(u) du.

 µR

We apply the usual half-line theorem after translating tests that vanish on a left half-line;

see [23, Section 2.7, Theorem 35]. The regeneration, finite-mean, nonarithmetic and direct-

integrability hypotheses needed here are proved in Section 4. There we also use the classical
Buchstab limit ωBu(s) → e−γ, with its independent local proof in Lemma B.1; see also [22,
Section 28.9, p. 236].

 7
2.1 Small-prime counts in a progression

Lemma 2.3. Let one forbidden class be given at every prime p ≤ u, where u → ∞. Count
the points in a progression segment whose coordinate interval has real length J, and whose
step is coprime to every prime p ≤ u. Put Vsm(u) = p≤u(1 − 1/p). For each fixed η > 0,
uniformly when J ≥ uη, its sifted count N satisfies

 N ≪η J Vsm(u). (2.5)

There are absolute c1, C1 > 0 and a sufficiently large fixed v0 such that, writing v = logu J,

uniformly for v ≥ v0, N
 −1
 ≤ C1e−c1v. (2.6)
 J Vsm(u)

All estimates are independent of the progression’s initial point, step and forbidden classes.

Proof. For any squarefree l supported on the small primes, the simultaneous bad conditions
specify one class of the progression coordinate modulo l. Their count is J/l + O(1), with an
absolute error independent of the step and the classes. Apply Lemma 2.1 at level J1/2. Its
sieve parameter is v/2, and the remainder sum is

 ≪ J 1/2(1 + log J )C2

for an absolute fixed C2. After division by JVsm(u), this is

 ≪ J −1/2(1 + log J )C2 log u.

For all sufficiently large u this is at most e−c1v uniformly for v ≥ v0, on decreasing c1 and
increasing v0 if necessary. The relative fundamental-lemma error has the same form. This
proves (2.6).

 For (2.5), sieve only by primes at most uθ, where 0 < θ < 1 is fixed sufficiently small in
terms of η. At level J1/2 the sieve parameter is at least η/(2θ) and can therefore be made
larger than s0. The upper fundamental lemma gives

 N ≪ J Vsm(uθ) + J 1/2(1 + log J )C2 ≪η J Vsm(u),

using Mertens and J ≥ uη. The same calculation covers either endpoint convention and
nonintegral J, since each intersection still has an O(1) endpoint error.

 We will repeatedly apply (2.5) to short difference pieces created by freezing an interval
length. If ξ > 0 is fixed and the coordinate length of such a piece is comparable to ξJ, with
ξJ ≥ uη, its cost is Oη(ξJVsm(u)). The constant does not depend on ξ; the threshold from
which the length inequality holds may depend on that fixed width. The same observation
applies to a specified residue subsequence of the piece.

[... linhas omitidas 520-732 do texto integral ...]
since fe′xt(2) = eγ. Thus a positive reference margin must come from the finite boundary,
after its discrepancy has been propagated through all larger exponents. To evaluate that
contribution, we will use the positive derivative weights of f, F to normalize the harmonic
transitions. The first step is to establish positivity and decay in a form that justifies this
change of measure.

 Let ρ be the Dickman function, determined by

ρ(u) = 1 (0 ≤ u ≤ 1), uρ′(u) = −ρ(u − 1) (u > 1).

For the unextended functions put c0(s) = Aρ(s − 1) (s ≥ 1).
 a(s) = 1 − f (s) (s ≥ 0), c(s) = F (s) − 1 (s ≥ 1),
 s
[... linhas omitidas 746-1840 do texto integral ...]

 t=jh≥0.97 u≥max(t,KB)

Increasing C′ makes this o(N −1). The first-step majorant gives the same bound, because W0
is bounded on its extended range. The empty prefix contributes O(B2e−c′′B).

 On K < r ≤ KB, the Dickman lower bounds in Lemma 4.2 bound (5.12) by
exp(O(KB log(KB + 2))). Even after multiplication by N , the coupling failure contribution
is negligible, since

 log N + O(KB log(KB + 2)) = o( log w).

On a successful coupling, the reward is bounded by
[... linhas omitidas 1854-1894 do texto integral ...]
prime product and controlling the resulting quadrature error. After this error is removed,
only the cutoff-2 discrepancy remains to be evaluated.

 For an available cutoff b, let V (b) be the product of 1 − 1/p over the available primes
greater than w. The root cutoff includes its upper endpoint, whereas a cutoff at a previously
chosen prime excludes that prime. Write Vx for the latter product when the new prime has
exponent x. The auxiliary cutoff 2 includes the boundary primes w < p ≤ w2. Mertens’
theorem and Lemma 5.1 give

 V (b) = Cw 1 + O(E(b)) , e−γ (6.1)
 b Cw = log w V0 −→ 1 (b ≥ 2).

The formula is uniform in these endpoint conventions: excluding an endpoint prime changes
[... linhas omitidas 1908-1987 do texto integral ...]
 ϕi(s)

This is smaller than every negative power of log √B. √
If b > (log B)4, split the exponent interval at b. Above this point E( b) is smaller than
 √
ev√ery B−A: indeed b log w ≫ (log B)3/2. B√elow it every relevant next ratio is at least
s b − 1, and the boundary ratio is at least s b. The Dickman bounds from Lemma 4.2,

together with the backward-ratio bounds there, show that these deviations divided by ϕi(s)
are smaller than every B−A, uniformly for s ≤ S. One can see the uniformity by comparing

the arguments to s: their separation is at least a constant times (log B)2, while the derivative

[... linhas omitidas 2001-2016 do texto integral ...]

 |Ri(w)(r, b)| = OA(B−A) (r ≥ S/2) (6.6)

withou√t a ratio restriction. In the preceding error estimates split instead at Q =
(log B) log log B. For x ≥ Q, the PNT saving has exponent at least a constant times
(log B)(log log B)1/4, and hence beats every B−A. Fo√r x ≤ Q, each relevant argument
r/x or r/x − 1 is at least a constant times log B/ log log B. The Dickman bound
ρ(v) ≤ exp(−v log v + O(v)) makes its deviation smaller than every B−A. The endpoint

errors fall into the same alternatives. This proves (6.6).

 30
 The total prefix weight is O(B), so (6.6) deals with the high-history prefixes whose
[... linhas omitidas 2030-2155 do texto integral ...]

 2eγ ∞ y2ρ(y) 1 ∞ 8

 0 y+1 dy − − a(t) dt = . (6.13)
 32 3

Here are the identities giving the last equality. The Dickman integral equation holds in the form

yρ(y) = y ρ(t) dt also below 1. Integration and Fubini give ∞ yρ(y) dy = ∞ ρ(y) dy.
 max(0,y−1) 0 0
 ∞ ∞
The differential equation gives 0 ρ(y)/(y+1) dy = − 1 ρ′ (t) dt = 1. Thus the decomposition

[... linhas omitidas 2169-3746 do texto integral ...]
t>2 1 − (t − 1)2 1+ = 1.
 t(t − 2)
 t>2

The convergence is uniform for J ≥ wδ: first truncate the convergent divisor series at fixed l,
and then use J → ∞ uniformly in this range. The diagonal contribution to ES2/(JV0)2 is
1/(JV0) = o(1), by Mertens’ theorem. This proves the independent-model assertion.

 For the stable version, sum the assumed pair upper bounds and the single-point bounds

to obtain
 S2 dµ ≤ (1 + O(ζ) + o(1))(JV0)2.

[... linhas omitidas 3760-4443 do texto integral ...]
 65
In a nonzero case, uniformly over subsets of restricted primes,

 1
 WE(d0) ≫ log P .

Indeed the product over all 3 ≤ t < P is of this order, by Mertens’ theorem and the convergent
positive product in the identity

 1 1 1
 1− = 1− 1 − (t − 1)2 .
 t−1 t

[... linhas omitidas 4457-4479 do texto integral ...]
one subbin, NI J ◦
 + .02) log
 Tp ≥ (1 − γ1 − o(1)) (s◦ P e−γ (.94 − o(1)).

 p∈I

Mertens’ theorem gives Vall(P ) ∼ e−γ/ log P . We have s◦ + .02 ≤ 2.22 eventually, and

 .94
 > .423.

 2.22

[... linhas omitidas 4493-4496 do texto integral ...]
number of subbins and the number of pairs (d0, m) do not accumulate additional errors.
 For the upper bound, the hit conditions give one ordinary progression of step pq′ and

coordinate length Jp + O(1). Every sieve prime below P is coprime to this step. Apply the
upper form of Theorem 2.1 using primes up to P θ, for a sufficiently small fixed absolute
θ > 0, and a level such as P 1/2. The relative sieve parameter is a sufficiently large absolute
constant; the summed O(1) intersection remainders are P 1/2+o(1), whereas Jp ≥ P 2. Mertens’
theorem gives

 (1 − 1/t) ≪θ Vall(P ).

 t<P θ

[... linhas omitidas 4510-4898 do texto integral ...]
11.2 Removing the remaining divisor primes

The factor log w in the survivor estimate allows a cutoff smaller than k log k. We choose it so
that the loss from the at most k remaining divisor primes is a fixed fraction of the surviving
count.

Proof of Theorem 1.1. By Theorem 1.2 and Mertens’ formula, there is an absolute c0 > 0
such that, for every sufficiently large real z, every assignment of one forbidden class at each

prime p ≤ z leaves at least

 Y log w (11.6)
 c0 L2
[... linhas omitidas 4912-4936 do texto integral ...]

 Fix a prime divisor q > z of n. Its divisibility class has at most 1 + Y /q ≤ 1 + X
representatives in the coordinate interval. Enclose them in a progression segment whose
coordinate length is ⌈X⌉ + 2. Fix a sufficiently small absolute θ > 0 and sieve this segment
by primes at most Xθ. This cutoff is below z for large k, the step q is invertible modulo
every sieve prime, and the integers already counted in (11.6) avoid its prescribed class there.
Lemma 2.3 and Mertens’ formula therefore give

 #{these survivors divisible by q} ≤ C1 X
 1+ (11.9)
 log X

for an absolute C1, uniform in q, A0, the classes, and the translation once the displayed
[... linhas omitidas 4950-5230 do texto integral ...]

B Elementary forms of four auxiliary estimates

We give the versions of four classical estimates needed in the proof. The Buchstab normaliza-
tion follows directly from its delay equation; the large-sieve and plane-curve bounds need
only elementary integration and elimination. The progression upper bound is a consequence
of Lemma 2.1 and Mertens’ product formula. In particular, the last argument retains the
fundamental lemma as an input.

B.1 The continuous Buchstab normalization

The normalization used in Lemma 4.1 is the classical one; see [22, Section 28.9, p. 236].
The following proof uses only the continuous delay equation, independently of the positivity
[... linhas omitidas 5244-5474 do texto integral ...]
that proof.

B.4 An order bound for primes in a progression

Brun–Titchmarsh gives a sharper constant than we need; see [10, Theorem 1.4.4]. We derive
the order bound in Lemma 2.2(iii) from the fundamental lemma, in the form recorded in [24,
Lemma 2.8], and Mertens’ formula. Working in progression coordinates keeps the remainder
independent of the modulus.

 80
Lemma B.4. There are absolute constants C, J0 > 0 such that, for every integer q ≥ 1,
every integer a with (a, q) = 1, and every real x and H > 0 with J = H/q ≥ J0,

[... linhas omitidas 5488-5520 do texto integral ...]

 1 ≤ D(1 + log D)k−1.
 τk(l) ≤ D  d 
 l≤D d≤D

In particular, the remainder in (B.5) has no dependence on q.
 Mertens’ formula gives, for large J,

 (1 − 1/p) = (1 − 1/p) (1 − 1/p)−1 ≪ 1 q ≪ 1 q
 .
 log v φ(q) log J φ(q)
 p≤v p≤v p|q

[... linhas omitidas 5534-5544 do texto integral ...]
References

 [1] William Banks, Kevin Ford, and Terence Tao. Large prime gaps and probabilis-
 tic models. Inventiones Mathematicae, 233(3):1471–1518, 2023. Corrected version:
 arXiv:1908.08613v3 (2025). https://arxiv.org/abs/1908.08613v3.

 [2] Fintan Costello and Paul Watts. An upper bound on Jacobsthal’s function. Math-
 ematics of Computation, 84(293):1389–1399, 2015. https://doi.org/10.1090/
 S0025-5718-2014-02896-2.

 81
 [3] P. Erdős. On the integers relatively prime to n and on a number-theoretic function
 considered by Jacobsthal. Mathematica Scandinavica, 10:163–170, 1962. https://doi.
 org/10.7146/math.scand.a-10523.

 [4] Andrew Fiori, Habiba Kadiri, and Joshua Swidinsky. Sharper bounds for the error
 term in the prime number theorem. Research in Number Theory, 9(3), 2023. Article
 63. https://doi.org/10.1007/s40993-023-00454-w. Author version https://arxiv.
 org/abs/2206.12557v2.

 [5] Kevin Ford, Ben Green, Sergei Konyagin, James Maynard, and Terence Tao. Long gaps
 between primes. Journal of the American Mathematical Society, 31(1):65–105, 2018.
 https://doi.org/10.1090/jams/876.

 [6] John Friedlander and Henryk Iwaniec. Opera de Cribro, volume 57 of American Mathe-
 matical Society Colloquium Publications. American Mathematical Society, Providence,
 RI, 2010. https://doi.org/10.1090/coll/057.

 [7] P. X. Gallagher. A larger sieve. Acta Arithmetica, 18:77–81, 1971. https://doi.org/
 10.4064/aa-18-1-77-81.

 [8] P. X. Gallagher. On the distribution of primes in short intervals. Mathematika, 23(1):4–9,
 1976. https://doi.org/10.1112/S0025579300016442.

 [9] Andrew Granville and K. Soundararajan. The distribution of prime numbers. Undated
 draft. https://dms.umontreal.ca/~andrew/PDF/PretendBook050111.pdf. Accessed
 September 25, 2026.

[10] Andrew Granville and K. Soundararajan. Multiplicative number theory: The pretentious
 approach. Draft, 2014. https://dms.umontreal.ca/~andrew/PDF/Book.To2.5.pdf.

[11] L. Hajdu and N. Saradha. Disproof of a conjecture of Jacobsthal. Math-
 ematics of Computation, 81(280):2461–2471, 2012. https://doi.org/10.1090/
 S0025-5718-2012-02581-6.

[12] D. R. Heath-Brown. Prime numbers in short intervals and a generalized Vaughan identity.
 Canadian Journal of Mathematics, 34(6):1365–1377, 1982. https://doi.org/10.4153/
 CJM-1982-095-9.

[13] H. A. Helfgott and A. Venkatesh. How small must ill-distributed sets be? In Analytic
 Number Theory: Essays in Honour of Klaus Roth, pages 224–234. Cambridge University
 Press, Cambridge, 2009. https://webusers.imj-prg.fr/~harald.helfgott/texts/
 howsmall.pdf.

[14] Henryk Iwaniec. On the error term in the linear sieve. Acta Arithmetica, 19(1):1–30,
 1971. https://doi.org/10.4064/aa-19-1-1-30.

[15] Henryk Iwaniec. On the problem of Jacobsthal. Demonstratio Mathematica, 11(1):225–
 231, 1978. https://doi.org/10.1515/dema-1978-0121.

[16] Henryk Iwaniec and Emmanuel Kowalski. Analytic Number Theory, volume 53 of
 American Mathematical Society Colloquium Publications. American Mathematical Society,
 Providence, RI, 2004. https://doi.org/10.1090/coll/053.

[17] Ernst Jacobsthal. Über Sequenzen ganzer Zahlen, von denen keine zu n teilerfremd ist.
 I–III. Norske Vidensk. Selsk. Forh. Trondheim, 33:117–139, 1960.

 82
[18] Vojtěch Jarník. Über die Gitterpunkte auf konvexen Kurven. Mathematische Zeitschrift,
 24:500–518, 1926. https://dml.cz/handle/10338.dmlcz/500690.

[19] Jared Duker Lichtman. Primes in arithmetic progressions to large moduli, and shifted
 primes without large prime factors. Preprint, arXiv:2211.09641v1, 2022. https://arxiv.
 org/abs/2211.09641v1.

[20] H. L. Montgomery and R. C. Vaughan. The large sieve. Mathematika, 20(2):119–134,
 1973. https://doi.org/10.1112/S0025579300004708.

[21] Hugh L. Montgomery and Robert C. Vaughan. Multiplicative number theory II: Primes
 and sieves. Undated author draft. https://personal.science.psu.edu/rcv4/571s25/
 montgomery-vaughanII.pdf. Accessed September 25, 2026.

[22] Hugh L. Montgomery and Robert C. Vaughan. Multiplicative number theory III. Un-
 dated draft. https://personal.science.psu.edu/rcv4/571s25/Vol3.pdf. Accessed
 September 25, 2026.

[23] Richard Serfozo. Basics of Applied Stochastic Processes. Probability and Its Applications.
 Springer, Berlin, Heidelberg, 2009. https://doi.org/10.1007/978-3-540-89332-5.

[24] Efthymios Sofos. Gaps between prime divisors and analogues in Diophantine geometry.
 Glasgow Mathematical Journal, 65(S1):S129–S147, 2023. https://doi.org/10.1017/
 S0017089522000398.

[25] R. C. Vaughan. On the order of magnitude of Jacobsthal’s function. Proceedings of
 the Edinburgh Mathematical Society, 20(4):329–331, 1977. https://doi.org/10.1017/
 S0013091500026560.

[26] Robert C. Vaughan. Math 571, chapter 5: The large sieve. Lecture notes, February
 2025. Dated February 20, 2025. https://personal.science.psu.edu/rcv4/571s25/
 Class571-05.pdf.

[27] Miguel N. Walsh. The inverse sieve problem in high dimensions. Duke Mathemati-
 cal Journal, 161(10):2001–2022, 2012. https://doi.org/10.1215/00127094-1645788;
 author version https://arxiv.org/abs/1105.1551v2.

[28] Miguel N. Walsh. The algebraicity of ill-distributed sets. Geometric and Functional
 Analysis, 24(3):959–967, 2014. https://arxiv.org/abs/1307.0259.

[29] Mario Ziller. New computational results on a conjecture of Jacobsthal. Preprint,
 arXiv:1903.11973v2, 2019. https://arxiv.org/abs/1903.11973v2.

 83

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

\subsection{Quadratic Scaling}
The ratio $K_{crit}/n^2$ is bounded and decreasing from 0.583 to 0.411 over the range $n = 6$ to $n = 25$ (Figure~\ref{fig:quadratic}), confirming the quadratic upper bound $K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem \cite{Iwaniec78}. The ratio has not stabilized to a constant; it continues to decay slowly, consistent with a refined asymptotic $j(P_n\#) \sim c \cdot n^2 / g(n)$ where $g(n)$ grows slowly (conjecturally logarithmically). Determining the precise form of $g(n)$ remains an open problem.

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

## research/governanca/protocolos/migracao-entidade.md

---
id: research.protocolo.migracao-entidade.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-30
---

# Migração de uma entidade

1. Registrar a entidade em [[research/migracao/propriedade.md]].
2. Criar o equivalente como `preparada`, sem mudar a origem autorizada. A preparação
   **transcreve**; nunca **atribui** — ver §"Transcrever não é atribuir".
3. Comparar: corpo, digest, IDs históricos, relações e a fidelidade da transcrição.
4. Bloquear qualquer divergência até revisão.
5. Marcar `validada` somente após auditoria registrada. `validada` certifica que **a cópia
   é fiel** — não que a entidade esteja classificada.
6. Mudar em uma única alteração para `migrada`; a partir daí `research/` é autoritativo.
   **Exige classificação canônica atribuída por revisor** — ver §"O que cada fase exige".
7. Gerar o legado somente como projeção, então encerrar consumidores antigos.

Nunca existe sincronização bidirecional ou edição simultânea nos dois lados.

## Transcrever não é atribuir

A regra de que conversão lexical não altera estado epistemológico e a exigência de comparar
estado e rigor parecem colidir: se a preparação não pode criar esses campos, não há o que
comparar. A colisão é aparente e some com a distinção entre dois verbos.

| verbo | o que é | quem faz | quando |
|---|---|---|---|
| **transcrever** | copiar, como citação literal, o que o artefato legado declara sobre si | quem prepara | passo 2 |
| **atribuir** | decidir o valor canônico de `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade` e `modo_sustentacao` | revisor | antes do passo 6 |

Transcrever é relato verificável: confere-se contra o original. Atribuir é julgamento, e
julgamento durante conversão é exatamente o que a norma proíbe — foi assim que `PASSOU`
virou "confirmado" no registro antigo.

A transcrição mora em bloco delimitado no documento preparado, com a origem e o digest.
Um documento preparado **não** carrega campo epistemológico no front matter.

### Lastro não-Markdown

O inventário classifica entidades Markdown, mas não pode deixar invisível o programa, dado ou
saída não-Markdown que um documento `migrar=sim` usa. A linha do inventário declara cada item
em `lastro_nao_markdown`, com `caminho_historico`, `estado` (`preservado` ou
`nao_preservado`) e `funcao`. A preparação transcreve essa lista no cabeçalho do documento.

Isso não migra o artefato por associação e não transforma caminho histórico em arquivo vivo.
`nao_preservado` é um bloqueio legível à regeneração; `preservado` ainda exige caminho
durável e digest antes de promoção. Lista ausente significa **lastro não aferido**, nunca
“nenhum lastro existe”.

## O que cada fase exige

| fase | exige | ainda NÃO exige |
|---|---|---|
| `preparada` | equivalente criado, origem e digest registrados, transcrição feita | nada mais |
| `validada` | auditoria registrada provando **fidelidade**: corpo idêntico ao original por digest, transcrição conferida, IDs históricos preservados, relações resolvidas | classificação canônica |
| `migrada` | **classificação canônica atribuída por revisor**, com a evidência de cada atribuição | — |

O corte é entre **fidelidade** e **autoridade**. `validada` responde *"esta cópia é fiel ao
original?"* — pergunta mecânica, decidível por digest. `migrada` responde *"esta cópia pode
ser a fonte autoritativa?"* — e uma fonte autoritativa que contém enunciado precisa
satisfazer o schema da sua classe, o que só a atribuição entrega.

Consequência prática: uma entidade pode ficar em `validada` indefinidamente sem prejuízo. O
legado continua autoritativo, a cópia está provada fiel, e a classificação acontece quando
houver revisor — sem travar o inventário nem forçar julgamento apressado.

Para claims do `REGISTRY`, `npm run research:migrate -- prepare-claim` exige que o
revisor forneça explicitamente `tipo_enunciado`, `rigor`, `originalidade` e modos de
sustentação; o sistema não inventa essas classificações. `compare-claim` compara hashes
do enunciado, evidência, status e arquivo legado antes de permitir validação.
