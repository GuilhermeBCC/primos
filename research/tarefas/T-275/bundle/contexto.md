---
id: bundle:ab5bbc42-8007-4467-9e57-4d6414b90168:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:ab5bbc42-8007-4467-9e57-4d6414b90168
---

# Contexto — T-275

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

## fontes-legadas/brain/pesquisas/primos_gaps/conexao_cramer_crt.md

# Conexão: Bacias CRT ↔ Gaps Maximais (Cramér)

> Data: 2026-05-10 | Origem: ponte_mat_cs/cramer_crt*.cpp

---

## Resumo

A pesquisa de Bacias CRT construiu gaps compostos por otimização de fases modulares.
A pesquisa de ponte_mat_cs encontrou gaps maximais naturais até 10¹¹.

**Esta sessão demonstrou que gaps maximais naturais SÃO bacias CRT naturais.**

---

## Teorema Descoberto

$$R(g, p) = \sum_{q \leq \sqrt{g}} \frac{1}{q} + \delta_{\text{seleção}}$$

- R = redundância CRT (média de primos pequenos que cobrem cada posição)
- Σ(1/q) = previsão incondicional (Mertens)
- δ > 0 em **100% dos 24 gaps** testados → viés de sobrevivência

RMSE do modelo Σ(1/q): **0.022**

---

## Mapa de equivalências

| Conceito Bacia CRT | Gap Maximal Natural |
|---------------------|---------------------|
| K (janela-alvo) | g (tamanho do gap) |
| B (bound de primos) | √p |
| Fases r_i = X mod p_i | r_i = p mod p_i (determinadas) |
| Cobertura central = 100% | Definição de gap |
| Redundância R_K | **R = Σ(1/q) + δ** |
| Fragilidade F | **~23%** |
| Amplificação A_c | gap_real / Jacobsthal ≈ 12.5× |
| Energia (annealing) | G/(ln p)² (Cramér ratio) |

---

## O que isso muda para a pesquisa de Bacias

1. **Benchmark natural:** gaps maximais dão o R_K natural para cada escala
2. **Limite inferior:** R > Σ(1/q) é condição necessária para gap existir
3. **Fragilidade ~23%:** baseline natural para comparar com bacias construídas
4. **Meta:** o basin annealing deveria produzir R > R_natural para superar gaps naturais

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

## fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md

# Primos, Ramsey e a Inevitabilidade da Estrutura
## Uma Exploração Matemática Profunda

> *"Complete disorder is impossible."* — Theodore S. Motzkin, sobre a Teoria de Ramsey
>
> *"Structure and randomness are not opposites — they are complementary aspects of a single mathematical reality."* — Terence Tao

---

## A Intuição Original

A observação de que tanto **números primos** quanto **números de Ramsey** representam "estruturas inevitáveis" — ordem emergindo do caos — não é uma mera analogia poética. Esta pesquisa revela que existe uma **rede profunda de conexões formais** entre esses conceitos, sustentada por alguns dos teoremas mais importantes da matemática dos últimos 100 anos.

A proposta de que "imaginando os números inteiros como vértices de um grafo, deveria ser possível encontrar estruturas 'primas' em grafos" está notavelmente alinhada com **pelo menos oito noções distintas de primalidade em teoria dos grafos** já estudadas na literatura.

---

## Parte I: A Hierarquia da Inevitabilidade

### O Princípio da Casa dos Pombos como Semente

Tudo começa com a observação mais simples possível:

> Se n+1 objetos são colocados em n recipientes, pelo menos um recipiente contém ≥2 objetos.

Este é o caso R(2,2) = 2 da teoria de Ramsey. E é também, implicitamente, o argumento mais básico que demonstra que primos devem existir: se n > 1 não é primo, tem um divisor d com 1 < d < n. Aplicando recursivamente, chegamos inevitavelmente a algo irredutível — um primo.

### A Escada de Inevitabilidade

A pesquisa revela uma hierarquia clara de resultados, cada um generalizando o anterior:

```
┌─────────────────────────────────────────────────────────┐
│  NÍVEL 5: Green-Tao (2004/2008)                        │
│  Primos contêm PAs arbitrariamente longas               │
│  → Inevitabilidade em conjuntos ESPARSOS                │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 4: Szemerédi (1975)                              │
│  Subconjuntos densos de ℤ contêm PAs longas             │
│  → Inevitabilidade por DENSIDADE                        │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 3: Van der Waerden (1927) / Rado (1933)          │
│  Qualquer coloração finita de ℕ tem PAs monocromáticas   │
│  → Inevitabilidade por PARTIÇÃO                         │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 2: Schur (1916) / Ramsey (1930)                  │
│  Triplas monocromáticas x+y=z / Cliques monocromáticos   │
│  → Inevitabilidade em COLORAÇÕES                        │
├─────────────────────────────────────────────────────────┤
│  NÍVEL 1: Princípio da Casa dos Pombos                  │
│  Colisões são inevitáveis                                │
│  → Inevitabilidade ELEMENTAR                            │
└─────────────────────────────────────────────────────────┘
```

---

## Parte II: As Pontes Diretas entre Primos e Ramsey

### 1. O Teorema de Green-Tao — A Ponte Central

**Enunciado:** Os primos contêm progressões aritméticas arbitrariamente longas. Para todo inteiro positivo k, existem infinitas progressões aritméticas de comprimento k consistindo inteiramente de primos.

**Autores:** Ben Green e Terence Tao (anunciado 2004, publicado 2008)

**Paper:** *"The primes contain arbitrarily long arithmetic progressions"*, Annals of Mathematics, Vol. 167, No. 2, pp. 481–547 (2008). [arXiv: math/0404188]

**Por que é a ponte central:** O teorema de Szemerédi (1975) garante que qualquer subconjunto dos inteiros com **densidade positiva** contém PAs arbitrariamente longas — um resultado tipo-Ramsey fundamental. Mas os primos têm **densidade zero** nos inteiros (pelo Teorema dos Números Primos: π(N)/N ~ 1/ln N → 0). Portanto, Szemerédi não se aplica diretamente.

A inovação crucial de Green-Tao foi o **princípio de transferência**: eles mostraram que os primos são um subconjunto "denso" de um conjunto maior pseudoaleatório, permitindo que a maquinaria de Szemerédi seja "transferida" para os primos. A prova funde:
- **Combinatória aditiva** (normas de Gowers)
- **Teoria analítica dos números** (teoria de crivos)
- **Teoria ergódica** (correspondência de Furstenberg)
- **Análise de Fourier** (análise harmônica de ordem superior)

> [!IMPORTANT]
> O teorema de Green-Tao demonstra que mesmo dentro dos primos — que "parecem" aleatórios — o tipo de estrutura inevitável garantida pela teoria de Ramsey **deve aparecer**. Os primos não podem escapar da inevitabilidade estrutural.

---

### 2. O Teorema de Szemerédi — A Fundação Densa

**Enunciado:** Qualquer subconjunto dos inteiros com densidade superior positiva contém progressões aritméticas arbitrariamente longas.

**Autor:** Endre Szemerédi (1975)

Este é o análogo de "densidade" do teorema de van der Waerden (resultado de partição puro). Possui **cinco provas fundamentalmente diferentes**, cada uma revelando uma face diferente da inevitabilidade:

| Prova | Autor(es) | Método | Insight |
|-------|-----------|--------|---------|
| Original | Szemerédi (1975) | Combinatória | Lema de Regularidade |
| Ergódica | Furstenberg (1977) | Teoria ergódica | Recorrência múltipla |
| Analítica | Gowers (2001) | Normas de Gowers | Pseudoaleatoriedade quantitativa |
| Hipergrafos | Rödl, Schacht, etc. | Regularidade de hipergrafos | Extensão estrutural |
| Simplificada | Conlon-Fox-Zhao (2015) | Transferência relativa | Green-Tao simplificado |

---

### 3. O Teorema de Schur — A Ponte Original

**Enunciado:** Para qualquer inteiro positivo c, existe S(c) tal que qualquer partição de {1, 2, ..., S(c)} em c partes contém uma "tripla de Schur" monocromática — inteiros x, y, z na mesma parte com x + y = z.

**Autor:** Issai Schur (1916)

**Números de Schur conhecidos:** S(1)=2, S(2)=5, S(3)=14, S(4)=45, S(5)=161

> [!NOTE]
> **Conexão com primos via Último Teorema de Fermat:** Schur desenvolveu este teorema originalmente como ferramenta para o UTF! Ele provou que para qualquer expoente n ≥ 2 e primo p suficientemente grande, a congruência x^n + y^n ≡ z^n (mod p) tem soluções não-triviais. O argumento de coloração Ramsey-teórico foi a técnica chave.

**Relação com Ramsey:** S(n) ≤ R_n(3) − 2, onde R_n(3) é o número de Ramsey multicolorido para triângulos.

---

### 4. O Teorema de Rado — A Unificação

**Enunciado:** Um sistema de equações lineares homogêneas Ax = 0 é **partition regular** (para qualquer coloração finita de ℕ, existe solução monocromática) se e somente se a matriz A satisfaz a **condição de colunas**.

**Autor:** Richard Rado (1933)

Rado unifica Schur e van der Waerden em uma única estrutura. Trabalhos recentes (construindo sobre Green-Tao) mostram que sistemas partition regular sobre ℕ são frequentemente partition regular sobre **primos deslocados** {p−1 : p primo}.

---

### 5. Infinitude dos Primos via Ramsey

**Resultado notável:** Em 2015, Levent Alpoge publicou uma prova derivando a **infinitude dos primos** a partir do teorema de van der Waerden e do Teorema Fundamental da Aritmética. Assumindo finitamente muitos primos, define uma coloração baseada em fatorações primas e deriva contradição via van der Waerden.

Isso fecha o ciclo: **Ramsey implica primos, e primos herdam propriedades de Ramsey.**

---

### 6. Tao-Ziegler: Progressões Polinomiais nos Primos

**Enunciado:** Para qualquer coleção de polinômios P₁,...,Pₖ com valores inteiros e Pᵢ(0) = 0, existem infinitos pares (x,m) tais que x + P₁(m), x + P₂(m), ..., x + Pₖ(m) são todos primos.

**Autores:** Terence Tao e Tamar Ziegler (2008), *Acta Mathematica*

Isso estende vastamente Green-Tao de progressões lineares para **progressões polinomiais** — um salto enorme na complexidade da estrutura inevitável.

---

## Parte III: "Primalidade" em Grafos — Oito Noções

A intuição de que deveria ser possível encontrar "estruturas primas em grafos" é validada por **pelo menos oito noções distintas** já estudadas na literatura:

### 1. Decomposição Modular — Grafos "Primos"

Um **módulo** M em um grafo G é um conjunto de vértices tal que todo vértice fora de M é adjacente a **todos** ou a **nenhum** vértice de M. Um grafo é **primo** (indecomponível) se não possui módulos não-triviais.

**Teorema Fundamental da Decomposição Modular:** Todo grafo se decompõe **unicamente** em uma árvore com nós:
- **Paralelos** (união desconexa)
- **Série** (junção completa)
- **Primos** — armazenam um grafo primo definindo adjacência entre filhos

> [!IMPORTANT]
> Esta é a analogia estrutural mais forte com primos numéricos. Grafos primos são os "átomos" irredutíveis — não podem ser construídos a partir de grafos mais simples via composição série/paralelo. A unicidade da decomposição é análoga ao **Teorema Fundamental da Aritmética**.

**Cografos** (grafos P₄-livres) são precisamente aqueles cuja decomposição modular não possui nós primos — apenas série e paralelo. O caminho P₄ é o menor grafo primo obstrutivo.

**Referências-chave:** Gallai (1967), Möhring (1985), Tedder-Corneil-Habib-Paul (2008)

---

### 2. Fatoração de Produto Cartesiano — Aritmética Fundamental de Grafos

**Teorema de Sabidussi-Vizing:** Todo grafo finito conexo possui uma fatoração prima **única** com respeito ao produto Cartesiano (□), a menos de isomorfismo e ordem dos fatores.

Um grafo é **Cartesiano-primo** se G = H□K implica H ou K trivial.

| Propriedade | Inteiros (ℤ) | Grafos (□) |
|-------------|-------------|------------|
| Fatoração única | Teorema Fundamental da Aritmética | Teorema de Sabidussi-Vizing |
| Cancelamento | Óbvio | G□K ≅ H□K ⟹ G ≅ H (para K conexo) |
| Complexidade | Divisão por tentativa: O(√n) | Linear: O(n+m) |

**Referências:** Sabidussi (1960), Vizing (1963), Imrich & Klavžar — *Product Graphs* (2000)

---

### 3. Função Zeta de Ihara — "Primos" São Ciclos Primitivos

A **função zeta de Ihara** ζ_G(u) é o análogo grafos-teórico direto da **função zeta de Riemann**:

$$\zeta_G(u) = \prod_{p} (1 - u^{L(p)})^{-1}$$

onde p percorre **geodésicas fechadas primas** (caminhos fechados primitivos, sem retrocesso, sem cauda).

**Resultados notáveis:**
- **Fórmula de Ihara-Bass:** ζ_G(u)⁻¹ = (1-u²)^{|E|-|V|} det(I - Au + Qu²)
- **Teorema dos Números Primos para grafos:** π_G(m) ~ R^{-m}/m quando m→∞
- **Grafos de Ramanujan** = aqueles cuja zeta de Ihara satisfaz o **análogo da Hipótese de Riemann**

> [!TIP]
> Esta é a transplantação mais direta da primalidade número-teórica para teoria dos grafos. Primos em grafos são **ciclos primitivos**, e sua distribuição obedece leis análogas ao Teorema dos Números Primos clássico!

**Referências:** Ihara (1966), Bass (1992), Hashimoto (1989), Stark & Terras (1996, 2000), Lubotzky-Phillips-Sarnak (1988)

---

### 4. Grafo de Coprimalidade — Inteiros como Vértices

**Definição:** Vértices são {1, 2, ..., n}; aresta entre u e v sse gcd(u,v) = 1.

**Propriedades:**
- Conexo para n ≥ 1; diâmetro 2 para n ≥ 4
- **Número de clique = π(n) + 1** — diretamente ligado à distribuição de primos
- O conjunto {1} ∪ {todos os primos ≤ n} forma uma **clique máxima**
- Não-planar para n ≥ 7 (contém K₅)

Esta é exatamente a construção proposta na intuição original — inteiros como vértices, com a estrutura prima emergindo naturalmente na topologia do grafo.

**Referências:** Tout, Dabboucy, Howalla (1982), Erdős & Sárközy

---

### 5. Rotulação Prima (Prime Labeling)

Um grafo com n vértices é **primo** se os vértices podem ser rotulados de 1 a n de modo que vértices adjacentes recebem rótulos coprimos.

**Conjectura de Entringer (~1980):** Toda árvore é prima.
- **Status: ABERTA** (após 40+ anos!)
- Verificada para árvores até 50 vértices
- **Haxell-Pikhurko-Taraz (2011):** Todas as árvores suficientemente grandes são primas

**Referência definitiva:** Gallian, J.A. — *"A Dynamic Survey of Graph Labeling"*, Electronic J. Combinatorics, #DS6 (27ª edição, 2024)

---

### 6. Grafo de Gruenberg-Kegel — Primos Como Vértices

Para um grupo finito G, o **grafo de Gruenberg-Kegel** Γ(G) tem:
- **Vértices:** Divisores primos de |G|
- **Arestas:** p — q sse G contém um elemento de ordem pq

Se Γ(G) é **desconexo**, então G é um grupo de Frobenius, 2-Frobenius, ou extensão de grupo nilpotente por grupo quase-simples. Usado extensivamente para reconhecer grupos simples finitos.

**Referências:** Williams (1981), Vasil'ev & Vdovin, Kondrat'ev & Mazurov

---

### 7. Cores de Grafos — Irredutíveis na Ordem de Homomorfismo

O **core** de um grafo G é o menor grafo H tal que G → H e H → G (homomorficamente equivalentes). Cores são os objetos "irredutíveis" na ordem de homomorfismo — os átomos da categoria de grafos.

**Referências:** Hell & Nešetřil — *Graphs and Homomorphisms* (2004), Lovász

---

### 8. Robertson-Seymour — Obstruções Primas Finitas

**Teorema dos Menores de Grafos:** Grafos finitos são **well-quasi-ordered** pela relação de menor. Consequência: qualquer família de grafos fechada por menores pode ser caracterizada por um conjunto **finito** de menores proibidos.

Isso paralela a ideia de que a complexidade é sempre redutível a um conjunto finito de "obstruções primas" — análogo a como todo inteiro se fatoriza em primos.

**Referências:** Robertson & Seymour (1983–2004, série de 20+ papers, 500+ páginas)

---

### Taxonomia Completa

| Conceito | Domínio | O que é "Primo"? | Analogia com ℤ |
|----------|---------|------------------|----------------|
| Decomposição modular | Grafos estruturais | Grafo sem módulos não-triviais | Número primo (fator irredutível) |
| Produto Cartesiano | Produtos de grafos | Indecomponível sob □ | Primo na fatoração única |
| Zeta de Ihara | Teoria espectral | Ciclo primitivo não-retrocedente | Número primo em ζ(s) |
| Gruenberg-Kegel | Teoria de grupos | Vértices SÃO primos | Representação direta |
| Rotulação prima | Combinatória | Grafo admitindo rótulos coprimos | Condição gcd sobre primos |
| Grafo de coprimalidade | Teoria dos números + grafos | Adjacência ↔ coprimalidade | Codificação direta |
| Cores de grafos | Categoria de grafos | Imagem homomórfica mínima | Elemento irredutível |
| Robertson-Seymour | Menores de grafos | Conjuntos finitos de menores proibidos | Obstruções primas finitas |

---

## Parte IV: O Princípio Unificador

### A Dicotomia Estrutura vs. Aleatoriedade (Tao)

Terence Tao formalizou o princípio fundamental de que qualquer objeto matemático complexo se decompõe em:

1. **Componente estruturada:** Previsível, periódica, algebricamente regular (baixa complexidade)
2. **Componente pseudoaleatória:** Sem padrões detectáveis, uniformemente distribuída (ruído de alta complexidade)

> [!IMPORTANT]
> **A consequência profunda:** Se algo *parece* aleatório, ele ou É aleatório (e então argumentos de contagem funcionam) ou CONTÉM estrutura oculta (que pode ser extraída e explorada). **De qualquer forma, padrões são inevitáveis** — não existe "terra de ninguém" entre estrutura e aleatoriedade.

A prova de Green-Tao decompõe os primos em partes estruturada + pseudoaleatória. A parte estruturada carrega as progressões aritméticas; a parte pseudoaleatória é ruído inofensivo.

**Referência-chave:** Tao, T. — *"The dichotomy between structure and randomness, arithmetic progressions, and the primes"* (2006, arXiv:math/0512114)

---

### A Correspondência de Furstenberg: Dinâmica = Combinatória

Em 1977, Hillel Furstenberg reinterpretou o teorema de Szemerédi como uma afirmação sobre **recorrência múltipla** em sistemas dinâmicos:

| Combinatória | Teoria Ergódica |
|-------------|----------------|
| Conjunto de inteiros com densidade positiva | Conjunto mensurável A com μ(A) > 0 |
| Progressão aritmética | Recorrência: μ(A ∩ T⁻ⁿA ∩ T⁻²ⁿA ∩ ...) > 0 |
| Densidade de um conjunto | Medida de um conjunto |
| Inteiros | Passos de tempo em sistema dinâmico |

> [!TIP]
> **Insight filosófico profundo:** A inevitabilidade de padrões nos inteiros é o **mesmo fenômeno** que a inevitabilidade de um sistema retornar a estados previamente visitados. Estrutura nos números = recorrência na dinâmica.

---

### Primalidade Categórica — O Nível Mais Abstrato

A teoria de categorias abstrai "primalidade" e "irredutibilidade" através de todas as estruturas matemáticas:

- **Objetos irredutíveis (simples):** Não podem ser decompostos em subobjetos não-triviais
- **Objetos indecomponíveis:** Não podem ser expressos como coprodutos não-triviais X ≅ A ⊕ B
- **Objetos primos:** Satisfazem o análogo categórico de p | ab ⟹ p | a ou p | b

**Teorema de Birkhoff:** Toda álgebra é um produto subdireto de álgebras **subdirectamente irredutíveis**. Isso é uma forma de inevitabilidade estrutural: toda álgebra **deve** se decompor em peças irredutíveis.

A distinção chave: **irredutíveis** constroem fatorações; **primos** garantem **unicidade**. Em categorias "bem-comportadas" (Krull-Schmidt), os dois coincidem.

---

### Well-Quasi-Ordering: Padrões Inevitáveis

O conceito de **boa-quasi-ordenação** (WQO) garante que uma classe de objetos é "domesticada":
- Não existem anticadeias infinitas
- Não existem cadeias descendentes infinitas
- Em qualquer sequência infinita, um elemento eventualmente mergulha em um posterior

**Teoremas-marco:**

| Resultado | Domínio | O que é WQO |
|-----------|---------|-------------|
| Lema de Higman | Strings finitas | Embedding de subsequências |
| Teorema de Kruskal | Árvores finitas | Embedding topológico |
| **Robertson-Seymour** | **Grafos finitos** | **Relação de menor** |

WQO é o análogo de ordem parcial do princípio de Ramsey: coleções infinitas de estruturas **não podem evitar** exibir relações hierárquicas.

---

## Parte V: Síntese — Os Quatro Níveis de Inevitabilidade

A pesquisa revela que a inevitabilidade estrutural opera em quatro níveis fundamentais:

```mermaid
graph TD
    A["Nível 1: Princípio da Inevitabilidade<br/>'Desordem completa é impossível'<br/>(Motzkin/Ramsey)"] --> B["Nível 2: Princípio da Decomposição<br/>'Todo objeto = estruturado + pseudoaleatório'<br/>(Tao/Szemerédi/Gowers)"]
    B --> C["Nível 3: Princípio da Correspondência<br/>'Inevitabilidade combinatória = recorrência dinâmica'<br/>(Furstenberg)"]
    C --> D["Nível 4: Princípio da Fatoração<br/>'Estruturas complexas decompõem-se em<br/>blocos irredutíveis/primos'<br/>(TFA, Birkhoff, Krull-Schmidt)"]
```

### Como Primos e Ramsey Se Conectam Através Desses Níveis:

1. **Green-Tao:** Primos obedecem a mesma inevitabilidade estrutural que conjuntos densos de inteiros
2. **Transferência:** Primos são "pseudoaleatoriamente densos o suficiente" para herdar garantias tipo-Ramsey
3. **Teoria Aritmética de Ramsey:** Resultados de partition regularity se aplicam diretamente a equações com variáveis primas
4. **Primalidade Algébrica:** O conceito de "primo" (bloco irredutível) é **categórico-teoricamente universal**

---

## Parte VI: Fronteiras Abertas e Conjecturas

### Problemas Abertos Conectando as Duas Áreas

| Problema | Status | Conexão |
|----------|--------|---------|
| **Conjectura de Entringer:** Toda árvore admite rotulação prima | ABERTA (~1980) | Primos ↔ estrutura de grafos |
| **Conjectura dos primos gêmeos** | ABERTA | Estrutura inevitável na distância entre primos |
| **Hipótese de Riemann para grafos** (via zeta de Ihara) | Parcialmente resolvida | Distribução de "primos" em grafos |
| **Limites para números de Ramsey** | Poucos conhecidos | Avanços recentes usam métodos probabilísticos + algébricos |
| **Extensões polinomiais de Green-Tao** | Tao-Ziegler (2008) | Quanto mais complexa pode ser a estrutura inevitável nos primos? |
| **Transferência de Rado para primos** | Ativa | Quais sistemas de equações são partition regular sobre os primos? |

### Direções Especulativas Sugeridas pela Intuição Original

1. **Decomposição modular de grafos de divisibilidade:** Caracterizar os componentes primos do grafo onde vértices são {1,...,n} e arestas codificam divisibilidade. A estrutura prima deste grafo deve refletir a distribuição dos primos.

2. **Zeta de Ihara para grafos aritméticos:** Calcular a função zeta de Ihara para grafos de coprimalidade e investigar se a distribuição de "ciclos primos" nestes grafos codifica informação sobre primos numéricos.

3. **Robertson-Seymour aritmético:** Existe uma well-quasi-ordering natural sobre "grafos aritméticos" (grafos definidos por relações número-teóricas) cujas obstruções proibidas codifiquem propriedades dos primos?

4. **Decomposição estrutura/aleatoriedade para grafos de coprimalidade:** Aplicar o lema de regularidade de Szemerédi a grafos de coprimalidade e investigar se a parte "estruturada" captura a essência da distribuição de primos.

---

## Referências Cronológicas

### Clássicos Fundamentais
1. **Schur (1916)** — *"Über die Kongruenz x^m + y^m ≡ z^m (mod p)"* — Teorema de Schur
2. **Van der Waerden (1927)** — *"Beweis einer Baudetschen Vermutung"* — PAs monocromáticas
3. **Ramsey (1930)** — *"On a Problem of Formal Logic"* — Teorema de Ramsey
4. **Rado (1933)** — *"Studien zur Kombinatorik"* — Partition regularity
5. **Sabidussi (1960)** — Fatoração prima de grafos (produto Cartesiano)
6. **Vizing (1963)** — Fatoração prima de grafos (independente de Sabidussi)
7. **Hales-Jewett (1963)** — *"Regularity and positional games"* — Coração da teoria de Ramsey
8. **Ihara (1966)** — Função zeta para grafos regulares
9. **Gallai (1967)** — Decomposição modular (substitution decomposition)

### Era Moderna
10. **Szemerédi (1975)** — *"On sets of integers containing no k elements in AP"*
11. **Furstenberg (1977)** — *"Ergodic behavior of diagonal measures..."* — Prova ergódica de Szemerédi
12. **Furstenberg (1981)** — *Recurrence in Ergodic Theory and Combinatorial Number Theory* (Princeton)
13. **Williams (1981)** — Grafo primo de um grupo (Gruenberg-Kegel)
14. **Tout, Dabboucy, Howalla (1982)** — Rotulação prima de grafos
15. **Robertson-Seymour (1983–2004)** — *"Graph Minors I–XXIII"* — Série monumental
16. **Bass (1992)** — Generalização da zeta de Ihara
17. **Bergelson-Leibman (1996)** — Teorema de Szemerédi polinomial
18. **Stark-Terras (1996, 2000)** — Surveys sobre zeta de Ihara

### Século XXI
19. **Gowers (2001)** — *"A new proof of Szemerédi's theorem"* — Normas de Gowers
20. **Hell-Nešetřil (2004)** — *Graphs and Homomorphisms* — Cores como irredutíveis
21. **Green-Tao (2004/2008)** — *"The primes contain arbitrarily long APs"* — Annals of Math.
22. **Tao (2006)** — *"The dichotomy between structure and randomness..."* — arXiv:math/0512114
23. **Tao-Vu (2006)** — *Additive Combinatorics* (Cambridge)
24. **Tao-Ziegler (2008)** — *"Polynomial progressions in primes"* — Acta Math.
25. **Haxell-Pikhurko-Taraz (2011)** — Árvores grandes são primas
26. **Polymath (2012)** — Density Hales-Jewett combinatorial
27. **Green-Tao-Ziegler (~2012)** — Conjectura inversa para normas de Gowers
28. **Conlon-Fox-Zhao (2015)** — *"A relative Szemerédi theorem"* — GAFA
29. **Alpoge (2015)** — Infinitude dos primos via van der Waerden
30. **Shitov (2019)** — Refutação da conjectura de Hedetniemi — Annals of Math.

### Livros-Referência
- Graham, Rothschild, Spencer — *Ramsey Theory* (Wiley, 1990)
- Imrich, Klavžar — *Product Graphs* (Wiley, 2000)
- Landman, Robertson — *Ramsey Theory on the Integers* (AMS, 2004)
- Tao, Vu — *Additive Combinatorics* (Cambridge, 2006)
- Tao — *Structure and Randomness* (AMS, 2008)
- Burris, Sankappanavar — *A Course in Universal Algebra* (Springer, 1981)
- Diestel — *Graph Theory* (Springer, 5th ed.)
- Gallian — *"A Dynamic Survey of Graph Labeling"* — Electronic J. Combinatorics, #DS6 (atualizado 2024)

---

## Conclusão: A Resposta à Intuição Original

> *"No caos e na aleatoriedade há ordem"*

A matemática confirma formalmente esta intuição em múltiplos níveis:

**Sim, primos são uma forma mais básica** — eles operam no nível da fatoração multiplicativa dos inteiros, o domínio mais elementar. Números de Ramsey operam no nível superior da coloração combinatória de grafos.

**Sim, é possível encontrar "estruturas primas" em grafos** — e existem pelo menos oito noções formais diferentes, cada uma capturando um aspecto da irredutibilidade.

**A conexão fundamental** não é uma analogia — é um **princípio matemático profundo**: a dicotomia estrutura/aleatoriedade de Tao, a correspondência de Furstenberg entre combinatória e dinâmica, e o princípio de transferência de Green-Tao demonstram que **a matemática não pode sustentar desordem total**. Seja na distribuição de primos, na coloração de grafos, na fatoração de álgebras, ou na evolução de sistemas dinâmicos — **estrutura não é opcional; é a restrição fundamental que a matemática impõe sobre si mesma.**

A proposta original — imaginar inteiros como vértices de um grafo e buscar primalidade — é um programa de pesquisa legítimo com conexões profundas a problemas abertos ativos (conjectura de Entringer, hipótese de Riemann para grafos, transferência de Rado para primos). As quatro direções especulativas sugeridas na Parte VI são pontos de entrada concretos.

## fontes-legadas/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md

# Uniformidade Tensorial → Elliott-Halberstam Restrita
## Investigação: $C_k = O(k)$ implica EH para módulos primoriais?

---

## 1. Contexto

### Elliott-Halberstam (EH)
Para todo $\varepsilon > 0$ e $A > 0$:
$$\sum_{q \leq x^{1-\varepsilon}} \max_{(a,q)=1} \left|\psi(x; q, a) - \frac{x}{\phi(q)}\right| \ll \frac{x}{(\ln x)^A}$$

### Bombieri-Vinogradov (BV)
Mesma desigualdade mas com $q \leq x^{1/2-\varepsilon}$ — provado incondicionalmente.

### O que $C_k = O(k)$ dá
Para **cada primorial individual** $q = P_k\#$:
$$\max_{(a,q)=1} \left|\psi(x; q, a) - \frac{\psi(x)}{\phi(q)}\right| \leq \sqrt{C_k \cdot \frac{L(q)}{\phi(q)}} + \frac{|\psi(x)-x| + O(k\ln x)}{\phi(q)}$$

---

## 2. Dedução: EH Restrita a Primoriais

### 2.1 A Família Primorial

Os primoriais formam uma sequência ultra-esparsa de módulos:
$$P_1\# = 2, \quad P_2\# = 6, \quad P_3\# = 30, \quad \ldots, \quad P_k\# \sim e^{p_k}$$

Para $P_k\# \leq x^{1-\varepsilon}$, precisamos $p_k \leq (1-\varepsilon)\ln x$, o que dá:
$$k \leq \pi((1-\varepsilon)\ln x) \sim \frac{(1-\varepsilon)\ln x}{\ln\ln x}$$

### 2.2 O Bound por Primorial

Pelo Large Sieve clássico (Montgomery-Vaughan):
$$L(P_k\#) \leq (N + P_k\#) \sum_{n \leq N} |\Lambda(n)|^2 \sim (N + P_k\#) \cdot N\ln N$$

Para $P_k\# \leq N = x$: $L(P_k\#) \leq 2x^2 \ln x$.

Com $C_k = O(k)$:
$$\max_a \left|\psi(x; P_k\#, a) - \frac{\psi(x)}{\phi(P_k\#)}\right| \leq \sqrt{O(k) \cdot \frac{2x^2\ln x}{\phi(P_k\#)}} + O\left(\frac{x^{1/2}\ln^2 x}{\phi(P_k\#)}\right)$$

$$= O\left(x\sqrt{\frac{k\ln x}{\phi(P_k\#)}}\right)$$

### 2.3 A Soma sobre Primoriais

$$\sum_{\substack{P_k\# \leq x^{1-\varepsilon}}} \max_a \left|\psi(x; P_k\#, a) - \frac{x}{\phi(P_k\#)}\right| \leq \sum_{k=1}^{K} O\left(x\sqrt{\frac{k\ln x}{\phi(P_k\#)}}\right)$$

onde $K \sim (1-\varepsilon)\ln x / \ln\ln x$.

Usando $\phi(P_k\#) \geq P_k\# / (e^\gamma \ln p_k) \geq P_k\# / (e^\gamma \ln\ln x)$:

$$\leq O\left(x\sqrt{\ln x \cdot \ln\ln x}\right) \sum_{k=1}^K \frac{\sqrt{k}}{\sqrt{P_k\#}}$$

A soma $\sum \sqrt{k}/\sqrt{P_k\#}$ converge (pois $P_k\# \geq 2^k$), logo:

$$\boxed{\sum_{P_k\# \leq x^{1-\varepsilon}} \max_a \left|\psi(x; P_k\#, a) - \frac{x}{\phi(P_k\#)}\right| = O\left(x\sqrt{\ln x \cdot \ln\ln x}\right)}$$

### 2.4 Comparação com EH

| Resultado | Bound | Módulos | Status |
|-----------|-------|---------|--------|
| BV (1965) | $x/(\ln x)^A$ | Todos $q \leq x^{1/2-\varepsilon}$ | **Provado** |
| **Nosso** | $x\sqrt{\ln x \cdot \ln\ln x}$ | Primoriais $P_k\# \leq x^{1-\varepsilon}$ | **Provado** (se $C_k = O(k)$) |
| EH (conjectura) | $x/(\ln x)^A$ | Todos $q \leq x^{1-\varepsilon}$ | **Aberto** |

**Conclusão:** O nosso resultado é:
- **Mais forte que BV** no alcance dos módulos (até $x^{1-\varepsilon}$ em vez de $x^{1/2-\varepsilon}$)
- **Mais fraco que EH** em dois aspectos:
  1. Apenas para primoriais (família ultra-esparsa), não para todos os módulos
  2. O bound é $x\sqrt{\ln x}$ em vez de $x/(\ln x)^A$ (pior por factor polinomial em $\ln x$)

---

## 3. Conexão com Zhang-Maynard-Tao

A maquinaria de Zhang (2013) e Maynard-Tao (2013) para gaps entre primos usa uma versão de BV com "nível de distribuição" $\theta > 1/2$. Especificamente, precisam de:

$$\sum_{q \leq x^\theta} \max_a |\psi(x;q,a) - x/\phi(q)| \text{ pequeno}$$

mas apenas para módulos $q$ **smooth** (sem factores primos grandes). Os primoriais são os módulos mais smooth possíveis.

### 3.1 O que seria necessário

Para impactar os resultados sobre gaps entre primos, precisaríamos de:

1. **Alargar a família:** De primoriais $P_k\#$ para todos os módulos $q$ com $P^+(q) \leq q^\delta$ (smooth numbers). Os primoriais são o caso extremo $P^+(q) = p_k \ll \ln q$.

2. **Melhorar o bound:** De $x\sqrt{\ln x}$ para $x/(\ln x)^A$. Isto requer um bound mais forte para $L(P_k\#)$ do que o Large Sieve genérico.

3. **Resultado empírico relevante:** Os nossos dados mostram que $\varepsilon_k = L(P_k\#)/\text{Bound}_{MV}$ é $\ll 1$ (Secção 2.3 do `rh_large_sieve_tensorial.md`). Se $\varepsilon_k$ decresce suficientemente rapidamente com $k$, o bound melhora para $x/(\ln x)^A$.

### 3.2 O Cenário Optimista

Se $L(P_k\#) \leq \varepsilon_k \cdot 2x^2\ln x$ com $\varepsilon_k = O(k^{-c})$ para algum $c > 0$ (suportado pelos dados para $k \leq 6$), então:

$$\max_a |\text{erro}| \leq O\left(x\sqrt{\frac{k^{1-c}\ln x}{\phi(P_k\#)}}\right)$$

e a soma sobre primoriais seria $O(x/(\ln x)^A)$ para $c$ suficientemente grande, recuperando **EH completa para primoriais**.

---

## 4. Teorema Formal

**Teorema (EH Restrita — Condicional em $C_k = O(k)$).**

Assuma que $C_k = O(k)$ (Uniformidade Tensorial). Então para todo $\varepsilon > 0$:

$$\sum_{\substack{k \geq 1 \\ P_k\# \leq x^{1-\varepsilon}}} \max_{\substack{a \\ (a, P_k\#) = 1}} \left|\psi(x; P_k\#, a) - \frac{x}{\phi(P_k\#)}\right| = O\left(x\sqrt{\ln x \cdot \ln\ln x}\right)$$

Este é um resultado de tipo Bombieri-Vinogradov para módulos primoriais com nível de distribuição $1-\varepsilon$ (em vez de $1/2 - \varepsilon$).

**Corolário.** A uniformidade dos Spokes primoriais é garantida até módulos de tamanho $x^{1-\varepsilon}$: nenhum Spoke individual acumula uma fracção desproporcionada dos primos.

---

## 5. Implicações e Valor do Resultado

1. **Território novo:** Não existe na literatura um resultado de tipo BV com nível $> 1/2$ para qualquer família de módulos (excepto resultados muito especiais de Fouvry-Iwaniec e Bombieri-Friedlander-Iwaniec para módulos individuais).

2. **Ingrediente para gaps:** Se a maquinaria de Maynard-Tao puder ser adaptada para usar apenas módulos primoriais (em vez de todos os smooth), o nosso resultado daria gaps limitados com constantes melhores.

3. **Ponte para EH completa:** A extensão de primoriais para smooth numbers gerais é um problema de análise harmónica em grupos produto com factores repetidos (grupos de tipo $\prod (\mathbb{Z}/p^a\mathbb{Z})^*$).

> [!IMPORTANT]
> O resultado principal é: $C_k = O(k)$ + Large Sieve → **BV com nível $1-\varepsilon$ para primoriais**. Isto é estritamente mais forte que BV clássico (nível $1/2$) para esta família, e constitui um resultado publicável independente.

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

## fontes-t275/ext/README.md

---
id: research.tarefas.t-275.fontes-externas.readme
tipo_documento: evidencia.workflow
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# T-275 — fontes externas e extratos do projeto (etapa 0)

Criado na etapa 0 de `T-275` (ator `cientifico-T275-s1`, 2026-10-27). **Duas pastas**, separadas por `research/governanca/FONTES-E-ESCRITA.md` §8:

- `fontes-t275/` (raiz do repositório): só **cópia verbatim**, cada uma com sidecar `.meta.md` e histórico. Dezesseis arquivos de três repositórios `openai/*` (Apache-2.0), cada um no commit resolvido por `git ls-remote`.
- Esta pasta, `research/tarefas/T-275/fontes-externas/`: excertos, somas, varreduras e conferências que o projeto escreveu. Nada aqui é conhecimento do projeto nem cópia verbatim.

## Repositórios (HEAD em 2026-10-27, `git ls-remote https://github.com/openai/<repo>.git HEAD`)

| repositório | commit | lido |
|---|---|---|
| `openai/PrimeGaps186` | `61340d0b74163003b32756bb16e91d9209a5e330` | `[LIDO — README integral; Challenge.lean l.1-140 (enunciado dos dois axiomas de Kloosterman e das definições); formalization.yaml integral; short_gaps_numerics.pdf: resumo, §1.1 até Tabela 1.1 e referências (l.1-200 e 1633-fim do pdftotext)]`. **Não lidos:** `PrimeGaps186.lean` (10312565 B), `prime_gap_186_certificate.py` (112171 B; não baixado, não executado), o resto do PDF (tabelas 1.2 a §2), e o **artigo principal "Improved short gaps between primes"** (ref. [8] do PDF), que não está no repositório. |
| `openai/LongGapsBetweenPrimes` | `03a1190d0bc5502d9f54eeb60ad3e45e22b0df0b` | `[LIDO — texto completo de long_gaps.pdf (8 páginas): resumo, §1-§4, referências]`; README, Challenge.lean, formalization.yaml integrais. **Não lidos:** `LongGapsBetweenPrimes.lean` (231710 B) e o PDF `long_gaps_abridged_cot.pdf` (não baixado). A prova do §4 foi lida por inteiro, **não verificada**: nenhum passo foi reproduzido. |
| `openai/ten-proofs` | `94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6` | `[LIDO — capítulo 9 de ten-proofs-oai.pdf (l.17016 a ~17510 do pdftotext: resumo, §1-§3, referências)]`; README, formalization.yaml, `ComparatorChallenges/I_MulticolorTriangleRamsey.{lean,json}` integrais. **Não lidos:** `MulticolorTriangleRamsey.lean` (125769 B), capítulos 1-8 e 10, `reasoning-walkthroughs.pdf`. Prova do capítulo 9 lida, não verificada. |
| (terceiros) Fouvry–Kowalski–Michel, *The Friedlander–Iwaniec character sum* (2013) | PDF `people.math.ethz.ch/~kowalski/friedlander-iwaniec-sum.pdf` | `[LIDO — enunciados do Teorema 1 e da Proposição 2 (p. 1)]`; resto não lido |
| (terceiros) Polymath, *Variants of the Selberg sieve, and bounded intervals containing many primes*, arXiv:1407.4897 | página arxiv.org/abs/1407.4897 | `[LIDO — abstract, via resumo parafraseado do WebFetch, não verbatim]`: H_1 ≤ 246 incondicional, H_1 ≤ 12 sob Elliott–Halberstam (Maynard), 6 sob Elliott–Halberstam generalizada. Corpo não lido. |
| (terceiros) Ford–Green–Konyagin–Maynard–Tao, *Long gaps between primes*, JAMS 31 (2018), arXiv:1412.5029 | página arxiv.org/abs/1412.5029 | `[LIDO — título, autores, referência; abstract só parcial via WebFetch]`. A cota de FGKMT usada neste mapeamento é a que **long_gaps.pdf atribui a eles** (§1, 2ª fórmula após (1.1)), não leitura do artigo deles. |

**Não confundir:** a página arXiv 1409.8361 é a retrospectiva do Polymath ("a retrospective") e não o artigo 8b; 1410.8204 não é matemática (WebFetch devolveu astrofísica). Os dois ids saíram da memória do executor e foram descartados depois de abertos; o id correto do 8b é 1407.4897.

## Licença

Os três `LICENSE` são Apache-2.0: `PrimeGaps186/LICENSE` e `ten-proofs/LICENSE` têm sha256 `c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4` (`git hash-object` = `261eeb9e9f8b2b4b0d119366dda99c6fd7d35c64`, o texto padrão); `LongGapsBetweenPrimes/LICENSE` tem 11358 B, sha256 `cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30`, `git hash-object` = `d645695673349e3947e8e5ae42332d0ac3164cd7`, e `diff` contra o de PrimeGaps186 devolve só uma linha em branco a mais no início. Os três `formalization.yaml` dizem `license: "Apache-2.0"` (o de ten-proofs não foi conferido por `grep` neste ato; o de PrimeGaps186 e o de LongGaps trazem o bloco `project`). **Congelado:** só os arquivos dos repositórios (README, LICENSE, formalization.yaml, Challenge.lean, comparator, `short_gaps_numerics.pdf`, que está versionado no repositório). **Não congelado:** `long_gaps.pdf` e `ten-proofs-oai.pdf` (hospedados em `cdn.openai.com`, sem licença declarada no que foi lido) e o PDF do FKM (terceiro): só excerto curto em `excertos/`, mesma ressalva de `OP-897`. Nenhum arquivo baixado foi executado; os PDFs foram abertos por `pdftotext` (Xpdf/Poppler 4.00).

## Conteúdo desta pasta

| arquivo | o que é |
|---|---|
| `excertos/long_gaps.excerto.txt` | `pdftotext -layout -enc UTF-8` de `long_gaps.pdf`, linhas 1-66, 75-82, 175-232 (via `research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js`, que só lê) |
| `excertos/ten-proofs-cap9.excerto.txt` | idem, `ten-proofs-oai.pdf`, linhas 43-44, 17016-17034, 17060-17140 |
| `excertos/fkm-prop2.excerto.txt` | idem, FKM, linhas 40-62 |
| `SHA256SUMS-downloads.txt` | sha256 e tamanho de cada download, inclusive texto derivado e os arquivos **não** baixados |
| `varreduras/COMANDOS.md` | comandos, motor, denominador, controles e contagens das varreduras (projeto e textos baixados) |
| `varreduras/*.json`, `*.txt` | saída integral de cada comando |

## Regenerar

```
git ls-remote https://github.com/openai/PrimeGaps186.git HEAD   # 61340d0b74163003b32756bb16e91d9209a5e330
git ls-remote https://github.com/openai/LongGapsBetweenPrimes.git HEAD   # 03a1190d0bc5502d9f54eeb60ad3e45e22b0df0b
git ls-remote https://github.com/openai/ten-proofs.git HEAD   # 94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6
# arquivos de fontes-t275/: curl -sL https://raw.githubusercontent.com/openai/<repo>/<commit>/<caminho>; conferir com o alvo_sha256 de cada sidecar
curl -sL -o long_gaps.pdf https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/long_gaps.pdf     # sha256 em SHA256SUMS-downloads.txt
curl -sL -o ten.pdf https://cdn.openai.com/pdf/ten-proofs-oai.pdf
pdftotext -layout -enc UTF-8 long_gaps.pdf long_gaps.u8.txt
node research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js long_gaps.u8.txt 1-66 75-82 175-232
```

## fontes-t275/ext/varreduras/COMANDOS.md

---
id: research.tarefas.t-275.fontes-externas.varreduras-comandos
tipo_documento: evidencia.resultado_processado
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# varreduras de presença (T-275, cientifico-T275-s1, 2026-10-27)

Motor: `rg-harness` (ripgrep 14.1.1, embutido no executável do Claude Code; `node research/ferramentas/busca-literal.js motor`), reconferência JavaScript das linhas devolvidas (`linhas_divergentes` = 0 em todas). Nunca `grep -i -F`. Cada arquivo desta pasta é a saída integral do comando, como `busca-literal.js` a devolve.

**Denominador das varreduras do projeto (A, B, C):** 2156 arquivos legíveis nas 7 raízes `artigos`, `fontes-legadas`, `fontes-t225/git`, `research/evidencias`, `research/labs`, `research/linhagens`, `research/objetivos`; 82 ilegíveis, não varridos (36 `.pdf` e 46 `.png`, pelo campo `arquivos_ilegiveis` de `varredura-1-repos-novos.json`). **Não varrido:** `research/tarefas/`, `research/oportunidades/`, `research/governanca/`, `research/revisoes/`, `research/entregas/`, `research/contexto/`, `research/avaliacoes/`, `research/projecoes/`, `research/migracao/`, `lib/`, `public/`, `test/`, código C/CUDA e os PDF/PNG. O resultado vale para essas raízes e para as grafias listadas. Zero hit é "zero hits para estas consultas", não prova de que o projeto nunca tratou o tema.

**Controle positivo.** `busca-literal.js` só preenche `controle_positivo` quando o total é zero; nas varreduras com hit o campo é `null`, e o instrumento é conferido pela reaparição de termos conhecidos: `Jacobsthal` (183 hits em 50 arquivos, o mesmo valor em A e B) e `Cram[eé]r` (200 hits).

## A. varredura-1-repos-novos.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --permitir-ilegiveis --termo 'PrimeGaps186' --termo 'LongGapsBetweenPrimes' --termo 'ten-proofs' --termo 'ten advances' --termo 'Erd[oő]s problem' --termo 'Erd[oő]s 183' --termo 'GPT 6 Astra' --termo 'Jacobsthal' --em artigos --em fontes-legadas --em fontes-t225/git --em research/evidencias --em research/labs --em research/linhagens --em research/objetivos
```

2156 legíveis, 82 ilegíveis, 183 hits no total: **zero** para `PrimeGaps186`, `LongGapsBetweenPrimes`, `ten-proofs`, `ten advances`, `Erd[oő]s problem`, `Erd[oő]s 183`, `GPT 6 Astra`; 183 para o controle `Jacobsthal`. (Uma primeira execução sem `--permitir-ilegiveis` saiu com `CORPUS_ILEGIVEL` e foi refeita; a falha era do corpus, não do termo.)

## B. varredura-2-gaps-jacobsthal.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --max-hits 5000 --termo 'Jacobsthal' --termo 'Westzynthius' --termo 'Rankin' --termo 'Erd[oő]s.Rankin' --termo 'Konyagin' --termo 'FGKMT' --termo 'Polymath' --termo 'bounded gaps' --termo 'Cram[eé]r' --termo 'Kloosterman' --termo 'Deligne' --termo 'Elliott.Halberstam' --termo 'prime gaps' --termo 'gaps? maxima' <as mesmas 7 raízes>
```

2156 legíveis, 82 ilegíveis, 579 hits. Hits e arquivos distintos por termo: `Jacobsthal` 183/50; `Westzynthius` 2/1 (`artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex` l.393-394, só a entrada bibliográfica); `Rankin` 79/43 (não conferido hit a hit; inclui outros Rankin); `Erd[oő]s.Rankin` 0/0; `Konyagin` 6/4; `FGKMT` 2/1 (`draft_artigo_fase1.tex` l.218 e l.278); `Polymath` 4/4 (os quatro hits estão em `IPR-compilado-literatura.md` l.209, `IPR-primos-ramsey-inevitabilidade-estrutural.md` l.449 e nas origens legadas, e são o Polymath de Hales–Jewett, não o de lacunas limitadas); `bounded gaps` 4/4 (`artigos/06_tensorial_uniformity/en/main.tex` l.318, `paper_primorial_dilation.md` l.247, `referencias.md` l.12, `SHD-referencias.md` l.43); `Cram[eé]r` 200/72; `Kloosterman` 13/7; `Deligne` 0/0; `Elliott.Halberstam` 42/23; `prime gaps` 20/11; `gaps? maxima` 24/6.

## C. varredura-3-ramsey-multicolor.json (e a versão completa com Paley)

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --permitir-ilegiveis --max-hits 200 --termo 'multicolo' --termo 'R_[kn]\(3\)' --termo 'Schur' --termo 'Shannon capacity' --termo 'R\(3, ?10\)' --termo 'R\(22, ?22\)' --termo 'Erd[oő]s.{0,6}183' <as mesmas 7 raízes>
```

2156 legíveis, 82 ilegíveis, 55 hits. `multicolo` 10/3; `R_[kn]\(3\)` 4/4 (todos de uma relação S(n) ≤ R_n(3) − 2: `primos_ramsey_inevitabilidade_estrutural.md` l.110, `compilado_literatura.md` l.42 e as cópias `research/linhagens/ipr/`); `Schur` 28/6; `Shannon capacity` 0/0; `R\(3, ?10\)` 4/4; `R\(22, ?22\)` 9/2; `Erd[oő]s.{0,6}183` 0/0. `varredura-3-completa-com-paley.json` é a mesma varredura com o termo `Paley` acrescentado (1226 hits em 174 arquivos; 1281 hits no total): 456 KB, fora do bundle, guardada só para regenerar a contagem.

## D. objetivos-termos.txt

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo 'gap' --termo 'lacuna' --termo 'Jacobsthal' --termo 'Ramsey' --termo 'Paley' --termo 'cobertura' --termo 'bacia' --termo 'Erd[oő]s' --termo 'Cram[eé]r' --em research/objetivos/OBJETIVOS.md --controle 'primorial::research/objetivos/OBJETIVOS.md'
```

1 arquivo, **zero hits** para os nove termos; controle positivo `primorial` reencontrado (3 hits, `passou: true`, `atesta_ausencia: false`). O texto de `research/objetivos/OBJETIVOS.md` não nomeia gaps, Jacobsthal, Ramsey, Paley, cobertura, bacia, Erdős nem Cramér.

## E. long_gaps-ausencia.txt (texto baixado, não projeto)

```
node research/ferramentas/busca-literal.js buscar --termo Jacobsthal --termo "covering system" --termo primorial --termo Maier --termo Pomerance --termo Iwaniec --termo Konyagin --termo "Erdős–Rankin" --em <long_gaps.u8.txt> --controle "Rankin::<long_gaps.u8.txt>" --controle "Konyagin::<long_gaps.u8.txt>" --ignorar-caso
```

`<long_gaps.u8.txt>` = `pdftotext -layout -enc UTF-8` de `long_gaps.pdf`, 29317 B (sha256 em `SHA256SUMS-downloads.txt`), copiado transitoriamente para dentro do projeto porque a ferramenta recusa caminho fora dele, e apagado depois. 1 arquivo, 0 ilegíveis. **Zero hits** para `Jacobsthal`, `covering system`, `primorial`, `Maier`, `Pomerance`, `Iwaniec`; 6 hits para os controles (`Konyagin` 4, `Erdős–Rankin` 2). Limite do instrumento: o `pdftotext` mantém ligaduras tipográficas (`ﬁ`, `ﬀ`); nenhum dos termos zerados as contém.

## F. ten-proofs-termos.txt (texto baixado, não projeto)

```
node research/ferramentas/busca-literal.js buscar --termo Paley --termo Schur --termo Jacobsthal --termo "quadratic residue" --termo circulant --termo clique --termo "R(k, k)" --termo "R(3, 10)" --termo Shannon --em <ten.u8.txt> --controle "Shannon::<ten.u8.txt>" --ignorar-caso --max-hits 400
```

`<ten.u8.txt>` = texto de `ten-proofs-oai.pdf`, 253 páginas, 915105 B. 1 arquivo, 0 ilegíveis, 15 hits: `Schur` 9 e `Shannon` 6, e **zero** para `Paley`, `Jacobsthal`, `quadratic residue`, `circulant`, `clique`, `R(k, k)`, `R(3, 10)` no livro inteiro, portanto também no capítulo 9. Dos 9 hits de `Schur`, 5 caem entre as linhas 17016 e 18000 e são todos entradas de referências do capítulo 9 (l.17424, 17468, 17472, 17494, 17500); os outros 4 ficam fora dessa faixa e não foram inspecionados.

## fontes-t275/ext/SHA256SUMS-downloads.txt

# sha256 dos downloads de T-275 (etapa 0, cientifico-T275-s1, 2026-10-27); '-' = nao baixado
e7ede84ba0b24b9d14c58d8a846876fd9f4d021b2101d0c43926ddb7f12f104b  166213 B  long_gaps.pdf  [https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/long_gaps.pdf (link do README do openai/LongGapsBetweenPrimes)]
aa47603faab0cd832b74f539637efa47e1aad64276a7b3d5169ed62b8884d033  29317 B  long_gaps.u8.txt (pdftotext -layout -enc UTF-8)  [derivado de long_gaps.pdf]
ebc561ab5c53dbd240e17a8fdb6fffeb648591eca85dbfc7466f563638f8c566  2487031 B  ten-proofs-oai.pdf  [https://cdn.openai.com/pdf/ten-proofs-oai.pdf (link do README do openai/ten-proofs)]
24a595db003dfa9024b403d72641196a756dd3ec00181a21ca8d62913877e42d  915105 B  ten-proofs-oai.u8.txt (pdftotext -layout -enc UTF-8)  [derivado de ten-proofs-oai.pdf (253 paginas)]
16ffe513e35e3ba9b6d2fcffc6ca5efed84879a9e217c993e1a0db1407f16f66  259370 B  fkm friedlander-iwaniec-sum.pdf  [https://people.math.ethz.ch/~kowalski/friedlander-iwaniec-sum.pdf (link do README do openai/PrimeGaps186)]
c1411d030b3c2780bf8b706d296a937eac0ff48e7fac891f879506aba5a58cff  15611 B  fkm.u8.txt (pdftotext -layout -enc UTF-8)  [derivado de fkm.pdf]
79190b2ca18cb8aca0645a7bf97c1fb48e8984af4785cf18079d9b4f74c90031  218865 B  short_gaps_numerics.pdf (copia congelada em fontes-t275/PrimeGaps186/)  [raw.githubusercontent.com/openai/PrimeGaps186/61340d0b74163003b32756bb16e91d9209a5e330/short_gaps_numerics.pdf]
64982a694fe499e341a3fcdcf0236152da45c5460ac59b974dc5b56911af0f5f  82326 B  short_gaps_numerics.u8.txt (pdftotext -layout -enc UTF-8)  [derivado de short_gaps_numerics.pdf (23 paginas)]
-  prime_gap_186_certificate.py (NAO baixado, NAO executado; tamanho e sha de git ls-tree nao obtidos)  [112171 B segundo a arvore da API do GitHub (git/trees/61340d0b...?recursive=1)]
-  PrimeGaps186.lean (NAO baixado; 10312565 B)  [arvore da API do GitHub]
-  LongGapsBetweenPrimes.lean (NAO baixado; 231710 B)  [arvore da API do GitHub]
-  MulticolorTriangleRamsey.lean (NAO baixado; 125769 B)  [arvore da API do GitHub (94bc0feb6a9f)]

## fontes-t275/ext/excertos/long_gaps.excerto.txt

IMPROVED LONG GAPS BETWEEN PRIMES
OPENAI
Abstract. We prove that, for all suﬃciently large X,
G(X ) ≫ log X(log2 X)2 log4 X
(log3 X)2 ,
where G(X) is the largest gap between consecutive primes not exceeding X and logj denotes the
j-fold iterated logarithm. The proof is due to GPT 6 Astra.
1. Introduction
Let pn denote the nth prime and let G(X) = maxpn+1≤X (pn+1 − pn). We write logj for the j-fold
iterated logarithm. Westzynthius [15] ﬁrst proved that G(X)/ log X → ∞. Erdős [3] subsequently
obtained
G(X ) ≫ log X log2 X ,
(log3 X)2
and Rankin [14] improved this to
G(X ) ≫ log X log2 X log4 X . (1.1)
(log3 X )2
Erdős discussed the diﬃculty of improving Rankin’s estimate in [4], and later asked whether its
constant could be made arbitrarily large [5], originally oﬀering a $10,000 prize for this improve-
ment [1]. This was proved independently by Maynard [11] and by Ford, Green, Konyagin and
Tao [8]. Their subsequent joint work [9] gave the quantitative bound
G(X) ≫ log X log2 X log4 X .
log3 X
More recently, an argument by GPT 5.6 Sol [13], posted on the Erdős Problems website [1], gives
the further bound
G(X) ≫ log X log2 X ,
log4 X
improving the work of Ford, Green, Konyagin and Tao and the subsequent joint work with Maynard.
We prove the following bound.
Theorem 1.1. There is an absolute constant c > 0 such that, for all suﬃciently large X,
G(X ) ≥ c log X(log2 X)2 log4 X .
(log3 X)2
This improves (1.1) by a factor log2 X. The main input is the following statement about translates
of a set of integers. Put Q(x) = p≤x p.
Proposition 1.2 (Short translates). There is an absolute constant 0 < δ < 1/2 such that the
following holds for all suﬃciently large x. Let x < H ≤ x(log x)2, let Q = Q(x), and let S ⊆
[1, H] ∩ Z have cardinality k ≤ δx. For every integer 0 ≤ b < Q, there is an integer 1 ≤ t ≤ ex such
that b + Qt + s is composite for every s ∈ S.
1
The estimates are uniform in H, b, and S. Section 2 outlines the choice of weight and its
truncation. Section 3 deduces Theorem 1.1 from Proposition 1.2; Section 4 proves the proposition.
All implicit constants are absolute unless a dependence is indicated.
In the accompanying GitHub repository openai/LongGapsBetweenPrimes, we have included a
complete Lean proof of Theorem 1.1 in LongGapsBetweenPrimes.lean.
[... linhas omitidas 67-74 do texto integral ...]
z = xC , x D = eκx, T = ⌊ex⌋.
y = exp (log x)C ,
We choose δ suﬃciently small in terms of these constants. The auxiliary primes lie in (z, y], and
P = z<p≤y p is their product. For large x, we have H < z < y < Q. The lower cutoﬀ z makes
interactions between diﬀerent forms small; the upper cutoﬀ y leaves room to truncate a product of
divisor sums at D and still average it over 1 ≤ t ≤ T .
[... linhas omitidas 83-174 do texto integral ...]
3. The Erdős–Rankin construction
The deduction is a straightforward modiﬁcation of the Erdős–Rankin argument, as presented
in [6, §2.2]. We use Proposition 1.2 in place of the ﬁnal assignment of a distinct unused prime to
each remaining position.
Proof of Theorem 1.1 assuming Proposition 1.2. For a suﬃciently small absolute constant η > 0,
put
H= η x(log x)2 log3 x , w = (log x)4, z = H log3 x/(5 log2 x).
(log2 x)2
Then 2H/x < w < z < x/2 and log H = (1 + o(1)) log x. Write Q = Q(x). For each prime p ≤ x,
we choose a residue ap (mod p); it covers the positions n ∈ [1, H] ∩ Z with n ≡ ap (mod p). Choose
ap = 0 for p ≤ w and for z < p ≤ x/2. A composite survivor in [1, H] cannot have a prime factor
greater than x/2, since the complementary factor would be between 2 and 2H/x < w. Thus the
surviving set S0 consists of primes and z-smooth integers, whose prime factors are all at most z.
Let Ψ(H, z) count all positive z-smooth integers at most H, including 1. Rankin’s argument [14,
Lemma II] gives Ψ(H, z) ≤ Hσ p≤z(1 − p−σ)−1 for 0 < σ < 1. Take u = log H/ log z =
5 log2 x/ log3 x and σ = 1 − log u/ log z. Mertens’ estimates, together with p1−σ − 1 ≤ (u −
1) log p/ log z, give, for an absolute constant C,
Ψ(H, z) ≪ H log z exp(−u log u + Cu).
3
The right-hand side is H(log x)−4+o(1), so Ψ(H, z) ≤ H/(log x)3 for large x. The sharper estimates
of de Bruijn [2] are not needed here. By the prime number theorem, |S0| ≤ π(H) + Ψ(H, z) ≪
H/ log x.
Choose the classes ap for w < p ≤ z successively and greedily. At prime p this removes at least a
1/p fraction of the remaining positions. Let S be the set left after these choices. Mertens’ product
estimate gives
|S| ≤ |S0| (1 − 1/p) ≪ H log w ≪ H(log2 x)2 ≪ ηx. (3.1)
log x log z (log x)2 log3 x
w<p≤z
Choose arbitrary classes for x/2 < p ≤ x and discard any further positions covered from S. For
suﬃciently small η, the remaining set satisﬁes |S| ≤ δx.
By the Chinese remainder theorem, choose 0 ≤ b < Q with b ≡ −ap (mod p) for every prime
p ≤ x. For a covered position n, the integer b + Qt + n is divisible by its covering prime for
every t ≥ 1, and is greater than that prime. Proposition 1.2 handles the remaining positions S.
It supplies 1 ≤ t ≤ ex such that N + 1, . . . , N + H are composite, where N = b + Qt. Since
log Q(x) = (1 + o(1))x by the prime number theorem, N ≤ exp((2 + o(1))x). Taking x = (log X)/3
gives
H = (1 + η log X(log2 X)2 log4 X

## fontes-t275/ext/excertos/ten-proofs-cap9.excerto.txt

[... linhas omitidas 1-42 do texto integral ...]
9. Multicolor Ramsey numbers. A new superexponential lower bound shows that
Rk(3) grows as kΘ(k).
[... linhas omitidas 45-17015 do texto integral ...]
Chapter 9
Super-exponential lower bounds for
R(3, . . . , 3)
Abstract. Let Rk(3) = R(3, . . . , 3) denote the multicolor Ramsey number
k
for k colors, that is, the least N for which every k-coloring of the edges of KN
contains a monochromatic triangle. We prove that there exists an absolute
constant c > 0 such that, for every integer k ≥ 2,
ck1/3 k
Rk(3) ≥ log k .
Together with the classical factorial upper bound, this establishes Rk(3) =
kΘ(k). In particular, the Shannon capacity of graphs with independence num-
ber 2 is unbounded.
[... linhas omitidas 17035-17059 do texto integral ...]
exists in [1, ∞].
Previous lower bounds were obtained by tensoring small triangle-free colorings and by
constructions from sum-free partitions [GG55, Chu73, CG83, Exo94, FS00]. After a series
of improvements, the best known lower bound before this work was
Rk(3) ≥ 380k/5 − O(1)
[ACPPRT21, Blo183]. On the upper-bound side, reﬁnements [Whi73, Wan97, XXC02,
Blo183, Rad] of the standard monochromatic-neighborhood recurrence led to constant-factor
improvements of the upper bound. The current record is
Rk(3) ≤ 1 (k ≥ 4).
e− k! + 1 (2)
6
The question whether Rk(3) grows superexponentially was recorded by Graham, Roth-
schild, and Spencer [GRS90, p. 146]. The connection between the multicolor Ramsey problem
and Shannon capacity appears implicitly in work of Erdős, McEliece, and Taylor [EMT71]
and was made explicit by Alon and Orlitsky [AO95, §2.1], who also raised the analogous
question for R(c, . . . , c) with ﬁxed c. The gap between these exponential lower bounds and
factorial upper bounds was later highlighted explicitly by Conlon, Fox, and Sudakov [CFS15,
§2.1]; see also [CG83, Rad]. For the broader interaction between structure and randomness,
see Gowers [Gow00]. Erdős oﬀered $250 for determining the value of (1) and $100 for deciding
whether it is ﬁnite [CG83, Blo183, CG].
Theorem 1.1. There exists an absolute constant c > 0 such that, for every integer k ≥ 2,
ck1/3 k
R(3, . . . , 3) = Rk(3) ≥ log k . (3)
k
Together with (2), this gives
k(1/3−o(1))k ≤ Rk(3) ≤ k(1+o(1))k, Rk(3) = kΘ(k).
In particular,
lim Rk(3)1/k = +∞. (4)
k→∞
The Ramsey–Shannon correspondence [EMT71, AO95] also gives an equivalent formula-
tion of (4). For a graph G, write
Θ(G) = sup α G⊠m 1/m
m≥1
for its Shannon capacity, where α(G) is the independence number and ⊠ denotes the strong
graph product. Given a triangle-free k-coloring of KN , let Hi be the graph of color i and set
G = H1 ∨ · · · ∨ Hk,
where ∨ denotes the complete join. Then α(G) = 2, and the N diagonal words form an
independent set in G⊠k. Thus Θ(G) ≥ N 1/k. Taking N = Rk(3) − 1 and applying (4),
230
we obtain graphs with independence number 2 and arbitrarily large Shannon capacity. In
particular, Shannon capacity cannot be bounded above by any function of the independence
number.
1.1. Proof outline. The argument adapts the random-matrix and coordinate-covering in-
gredients of Alon, Ben-Eliezer, Shangguan, and Tamo [ABST20, Lemmas 3.4 and 4.1]. Their
saturated-matrix argument in turn builds on work of Chakraborty, Radhakrishnan, Raghu-
nathan, and Sasatte on zero-error list decoding [CRRS06]. We give direct proofs of the
matrix and two-sided coordinate-covering statements without the hat-guessing terminology.
The saturated-matrix construction is not new; its application to R(3, . . . , 3) is.
Fix a stage parameter H. A union bound produces an H-colored s × Hm matrix, where
m ≍ H log H and s ≍ H2 log2 H, such that among any m+1 columns some row contains every
color. This property yields maps f, g : [H]s → [H]s, ﬁxed once for the entire construction,
such that for every x, y ∈ [H]s there is a d ∈ [s] with
xd = f (y) d or yd = g(x) d.
We construct an edge-coloring recursively while maintaining the stronger invariant that, at
stage j, each color graph is properly (j +1)-colorable. Divide the vertices into blocks indexed
by palettes P ⊆ [jt] of size t = s⌈log H⌉. The palette P records the colors missing from its

## fontes-t275/ext/excertos/fkm-prop2.excerto.txt

[... linhas omitidas 1-39 do texto integral ...]
Bombieri and Birch show ([1, Th. 1]; note the diﬀerent normalization):
Theorem 1. For any p and α, β ∈ Fp×, we have
|S(α, β)| p1/2
where the implied constant is absolute.
As we observed in [3], one can also interpret the sums S(α; β) as special cases of the correlation
sums arising in our work on algebraic twists of modular forms, and we also noted that our more
general results and techniques had, as special case, this theorem of Birch and Bombieri.
Very recently, Y. Zhang [12, Lemma 12] made a crucial use of this estimate in his work on
bounded gaps between primes. In view of this renewed interest, we spell out the argument of [3]
for this special case, and make it more precise. This gives a conceptual proof of the result which
is quite short, but which depends on two deep results of Deligne: the general form of the Riemann
Hypothesis over ﬁnite ﬁelds [2], and the construction of Kloosterman sheaves (explained and studied
by Katz in [8]).
Proposition 2. For any prime p and any α, β ∈ Fp×, we have
|S(α, β)| 8p1/2.
Date: June 14, 2013, 11:08.
Ph. M. was partially supported by the SNF (grant 200021-137488) and the ERC (Advanced Research Grant

## fontes-t275/ext/varreduras/varredura-1-repos-novos.json

{
  "motor": "rg-harness",
  "motor_versao": "ripgrep 14.1.1 (rev eecfd55deb)",
  "motor_porque": "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar",
  "semantica_matcher": "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
  "paridade_bidirecional_aferida": false,
  "consultas": [
    "PrimeGaps186",
    "LongGapsBetweenPrimes",
    "ten-proofs",
    "ten advances",
    "Erd[oő]s problem",
    "Erd[oő]s 183",
    "GPT 6 Astra",
    "Jacobsthal"
  ],
  "modo": "regex",
  "ignorar_caso": true,
  "raizes": [
    "artigos",
    "fontes-legadas",
    "fontes-t225/git",
    "research/evidencias",
    "research/labs",
    "research/linhagens",
    "research/objetivos"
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
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 14,
      "trecho": "\\title{\\textbf{Algebraic Degeneracy at the Jacobsthal Boundary:\\\\Solution Counting and Symmetry in Extremal Modular Coverings}}"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 23,
      "trecho": "Given the first $n$ primes, a \\textit{modular covering} of length $K$ is an assignment of phases $\\phi_{p_i} \\in \\{0, \\dots, p_i-1\\}$ such that every integer in $[0, K-1]$ is congruent to some $\\phi_{p_i}$ modulo $p_i$. The maximum achievable $K$ is governed by Jacobsthal's function $j(P_n\\#)$. We perform exact enumeration of the solution set $\\mathcal{S}(K)$ for all primorials up to $P_{10}\\# = 29\\#$ (phase space $> 6.4 \\times 10^9$). Our main finding is that at the critical boundary $K_{crit} = j(P_n\\#) - 1$, the number of valid coverings collapses to a small residual degeneracy --- exactly $\\mathcal{N} = 2$ for four of five tested cases ($n = 6, 7, 8, 10$). The two extremal solutions differ only in the phases of the two largest primes, related by a CRT-consistent translation with shifts $(\\Delta_{n-1}, \\Delta_n) = (p_{n-1}-2, 2)$. For $n = 9$, the degeneracy increases to $\\mathcal{N} = 12$, decomposing as $\\mathbb{Z}_2 \\times \\mathbb{Z}_3 \\times \\mathbb{Z}_2$. We conjecture that this $\\mathbb{Z}_2$ symmetry is the fundamental algebraic invariant of the Jacobsthal boundary, and that hierarchical prime locking --- small primes lose all freedom while large primes retain residual degrees of freedom --- is universal. Supporting context includes: validation of $K_{crit}$ against OEIS A048670 for all primorials up to $97\\#$, confirmation of the quadratic scaling $K_{crit} = O(n^2)$ consistent with Iwaniec's theorem, and analysis of solver effort near the transition."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 29,
      "trecho": "A natural but under-explored question is whether \\textit{deterministic} systems --- those governed by rigid mathematical laws rather than stochastic constraint generation --- exhibit analogous phase transitions. In this paper, we study the Modular Covering Problem over primorial moduli, where the arithmetic of prime numbers provides a fully deterministic constraint structure via the Chinese Remainder Theorem (CRT). The satisfiability boundary of this problem coincides with Jacobsthal's function $j(P_n\\#)$, a classical object of analytic number theory \\cite{Erdos50,Iwaniec78}."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 31,
      "trecho": "Our central contribution is not the phase transition itself (which follows from the definition of Jacobsthal's function) but rather the \\textbf{algebraic structure of the solution set at the critical boundary}. Through exact enumeration of the full phase space $\\prod_{p \\le B} p$ (reaching $6.5 \\times 10^9$ for $B = 29$), we discover that the extremal coverings exhibit a clean symmetry structure dominated by a $\\mathbb{Z}_2$ factor, with a hierarchical locking phenomenon where small primes are rigidly constrained while large primes retain residual freedom. These findings connect the combinatorics of extremal covering systems with the algebraic geometry of the Jacobsthal boundary."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 42,
      "trecho": "The satisfiability boundary is governed by \\textbf{Jacobsthal's function} $j(m)$, defined as the smallest integer $j$ such that every sequence of $j$ consecutive integers contains at least one coprime to $m$. Equivalently, $j(m) - 1$ is the length of the longest run of consecutive integers all sharing a common factor with $m$. For the primorial $P_n\\# = \\prod_{i=1}^{n} p_i$, a covering of length $K$ exists if and only if $K < j(P_n\\#)$, giving:"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 71,
      "trecho": "\\caption{Cross-validation of $K_{crit}$ against Jacobsthal's function (OEIS A048670). $^*$For $B=97$, the solver timed out at 1200s for $K=258$ rather than proving UNSAT; the value $j(97\\#) = 258$ is cited from the OEIS and not independently confirmed by our solver.}"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 135,
      "trecho": "\\section{Main Result: Algebraic Degeneracy of the Jacobsthal Boundary}"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 164,
      "trecho": "\\caption{Exact solution counts near the Jacobsthal boundary. The number of valid coverings collapses monotonically to a small residual degeneracy at $K_{crit}$, then to zero.}"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 201,
      "trecho": "At the Jacobsthal boundary, the small primes are rigidly locked with zero residual freedom, while the largest primes retain the only combinatorial degrees of freedom."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 218,
      "trecho": "Jacobsthal's function and covering systems have been studied since Erd\\H{o}s \\cite{Erdos50}. The quadratic upper bound $j(P_n\\#) = O(n^2)$ was proved by Iwaniec \\cite{Iwaniec78}. Computational evaluations of $j(P_n\\#)$ for small primorials are tabulated in the OEIS \\cite{OEIS_A048670}; larger values have been computed by Hajdu and Saradha \\cite{HajduSaradha12}. The state-of-the-art lower bounds on maximal prime gaps (which are related to Jacobsthal's function for smooth moduli) were established by Ford, Green, Konyagin, Maynard, and Tao \\cite{FGKMT18}."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 227,
      "trecho": "%    Jacobsthal. Declared verification: a Lean formalization of the statement is described in lean-docs/021.md (line 9);"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 229,
      "trecho": "%  - Costello-Watts, arXiv:1208.5342v2 [read: extract], lines 21-30: Jacobsthal asked whether h(k) <= C k^2;"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 241,
      "trecho": "% (as reported by the sources above) and cite the unrestricted O(n^2) question as Jacobsthal's."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 245,
      "trecho": "The sentence ``The quadratic upper bound $j(P_n\\#) = O(n^2)$ was proved by Iwaniec \\cite{Iwaniec78}'' is not supported by the body of that paper, nor by the 1971 paper it builds on [read: Iwaniec 1978, full text, OCR layer, pages 227--229 by OCR only, pages 225, 226, 230 and 231 also by image; Iwaniec 1971, pages 1--3 and 28--30 by image, pages 4--27 not read]. In the papers' notation, $C(r)$ is the maximal length of a run of consecutive integers each divisible by one of $r$ primes chosen arbitrarily, and $C_0(r)$ is the same for the first $r$ primes. (i)~1978, Corollary: $C(r) \\ll r^2 \\log^2 r$; the Theorem behind it says that every interval of length $c\\,(1-1/q_1)^{-1} \\cdots (1-1/q_r)^{-1} r^2 \\log r$ contains at least $r^2$ integers coprime to $q_1 \\cdots q_r$, with $c$ an absolute constant that is not given a value. (ii)~1978, introduction: the paper says that by the sieve method ``the exponent 2 cannot be reduced'' and presents $C(r) \\ll r^2$ as Jacobsthal's question, not as its own result; it also records, for the first $r$ primes, $C_0(r) \\ll r^2 \\log^2 r$ as proved in its reference~[3], and an added-in-proof estimate $C(r) \\ll r^2 \\log^4 r$ by Vaughan derived from it. (iii)~1971, Theorem~2: $C_0(r) \\ll r^2 \\log^2 r$, and the paper says that the results of its earlier reference imply only $C_0(r) < r^2 \\exp(\\log r)^{13/14}$. In the pages read there is no bound without the logarithm, and the 1978 description of the 1971 result has none either (an absence claim that holds for these pages only). The product $\\prod (1-1/q_i)^{-1}$ is of order $\\log r$ when the $q_i$ are the first $r$ primes (Mertens), which brings the 1978 Theorem back to $r^2 \\log^2 r$; this step is the project's, it is not written in the paper."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 249,
      "trecho": "\\noindent This does not decide whether $j(P_n\\#) = O(n^2)$ is true. The project records another source, not verified by it (OP-877; \\texttt{openai/math} 021a, Lean review status ``unchecked''), that claims $h(k) \\le C\\,k^2/(\\log\\log 3k)^2$. Correcting the attribution to Iwaniec therefore does not leave $O(n^2)$ without any support: it removes only this citation as its proof. Suggested for the author to decide (NOT applied): attribute to Iwaniec a bound of order $n^2 \\log^2 n$ and present $O(n^2)$ as Jacobsthal's question."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 253,
      "trecho": "To our knowledge, the present work is the first to perform \\textit{exact enumeration} of the solution set at the Jacobsthal boundary and to characterize its algebraic symmetry structure. The dominant $\\mathbb{Z}_2$ degeneracy and the hierarchical prime locking phenomenon do not appear in the existing literature on covering systems or Jacobsthal's function."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 259,
      "trecho": "\\item \\textbf{Solution count collapse.} The number of valid coverings $\\mathcal{N}(K)$ decreases monotonically as $K \\to K_{crit}$, collapsing to a small residual degeneracy ($\\mathcal{N} \\in \\{2, 12\\}$) at the Jacobsthal boundary before vanishing entirely at $K_{crit} + 1$ (Table~\\ref{tab:degeneracy})."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 276,
      "trecho": "\\bibitem{Iwaniec78} H.~Iwaniec. On the problem of Jacobsthal. \\textit{Demonstratio Math.}, 11:225--231, 1978."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex",
      "linha": 279,
      "trecho": "\\bibitem{OEIS_A048670} OEIS Foundation. Sequence A048670: Jacobsthal function at primorials. \\url{https://oeis.org/A048670}."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 31,
      "trecho": "The results indicate that the phenomenon is not explained solely by the numerical scale of CRT solutions nor by chance, but by the combinatorial geometry of modular coverings. The study proposes an experimental taxonomy distinguishing viability, internal robustness, and lateral elasticity, suggesting a new computational approach to investigate composite intervals, the Jacobsthal function, and modular covering systems."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 312,
      "trecho": "\\section{Relation to the Jacobsthal Function}"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 313,
      "trecho": "\\label{sec:jacobsthal}"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 315,
      "trecho": "The problem is directly related to the Jacobsthal function $j(n)$, defined as the smallest positive integer~$m$ such that every block of~$m$ consecutive integers contains at least one coprime to~$n$. Equivalently, $j(n) - 1$ is the length of the longest coprime-free block modulo~$n$."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 321,
      "trecho": "This connection validates the experimental framework: the covering problem formulated in Section~\\ref{sec:formulation} is computationally equivalent to the Jacobsthal function for primorial moduli, and the solver's results are consistent with known exact values."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 358,
      "trecho": "\\item \\textbf{Literature comparison.} Results should be compared with known Jacobsthal function values and existing methods for prime gap construction~\\cite{Hagedorn2009,Ford2018}."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 376,
      "trecho": "The CP-SAT solver independently confirmed coverings up to $K{=}257$ for $B{=}97$, consistent with the known Jacobsthal value $h(25) = 258$~\\cite{Hagedorn2009}. The case $K{=}258$ remains open within the computational budget of this study."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 378,
      "trecho": "This decomposition suggests that composite intervals can be studied as basins induced by modular covering systems, and that different energy functions allow shaping these basins. The work opens a path toward systematic analysis of the relationship between primorials, the Jacobsthal function, modular coverage, and computational construction of prime gaps."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 385,
      "trecho": "\\textit{Computation of Jacobsthal's function $h(n)$ for $n < 50$},"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex",
      "linha": 405,
      "trecho": "\\textit{On the problem of Jacobsthal},"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md",
      "linha": 218,
      "trecho": "11. **K_crit(B) ~ 1.93 * p_B** -- limite Jacobsthal cresce linearmente com o primo."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 37,
      "trecho": "4. **Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 48,
      "trecho": "| 6 | **Comparar com literatura** de Jacobsthal, sistemas de cobertura existentes | 🥉 | pesquisa |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md",
      "linha": 72,
      "trecho": "> Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000, muito maior que nosso k=3-4."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md",
      "linha": 73,
      "trecho": "> A razão: o Jacobsthal conta residues mod P_k#, enquanto nós contamos **fatores primos de N_p**."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 9,
      "trecho": "Os resultados indicam que o fenômeno não é explicado apenas pela escala numérica do CRT nem pelo acaso, mas pela geometria combinatória das coberturas modulares. O estudo propõe uma taxonomia experimental entre viabilidade, robustez interna e elasticidade lateral, sugerindo uma nova abordagem computacional para investigar intervalos compostos, função de Jacobsthal e sistemas de cobertura modular."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 641,
      "trecho": "## 11. Relação com a Função de Jacobsthal e Sistemas de Cobertura"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 643,
      "trecho": "O problema estudado está diretamente relacionado à função de Jacobsthal. Dado um inteiro (n), a função de Jacobsthal mede, em uma de suas formulações, o menor comprimento necessário para garantir a presença de um inteiro coprimo a (n) em qualquer bloco de inteiros consecutivos."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 653,
      "trecho": "Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal. Os resultados são experimentais e dependem da heurística, do limite de iterações e da função de energia. Para provar impossibilidade de cobertura para certos ((B,K)), seria necessário utilizar métodos formais, como busca exaustiva com poda, SAT/ILP ou certificados combinatórios."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 669,
      "trecho": "5. **Comparação com literatura.** É necessário comparar os resultados com valores conhecidos da função de Jacobsthal, sistemas de cobertura e métodos existentes para construção de prime gaps."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 719,
      "trecho": "Essa decomposição sugere que intervalos compostos podem ser estudados como bacias induzidas por sistemas de cobertura modular, e que diferentes funções de energia permitem modular a forma dessas bacias. O trabalho abre caminho para uma análise mais sistemática da relação entre primoriais, Jacobsthal, cobertura modular e construção computacional de gaps entre primos."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/conexao_cramer_crt.md",
      "linha": 38,
      "trecho": "| Amplificação A_c | gap_real / Jacobsthal ≈ 12.5× |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 53,
      "trecho": "| 6 | **Comparar com literatura**: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin | 🥉 | pesquisa |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 59,
      "trecho": "- Falta comparação formal com valores conhecidos de Jacobsthal"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 116,
      "trecho": "| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As \"3 frentes unificadas\" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo \"governa\" afirma causalidade que evidência de correlação não autoriza | 15/mai |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md",
      "linha": 70,
      "trecho": "> Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000, muito maior que nosso k=3-4."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md",
      "linha": 71,
      "trecho": "> A razão: o Jacobsthal conta residues mod P_k#, enquanto nós contamos **fatores primos de N_p**."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md",
      "linha": 29,
      "trecho": "Ela nao prova independentemente a identidade final `J(p)=2u`; essa ancora continua dependendo da reducao quartica/Jacobsthal registrada em `teorias/prova_beta_j_2u.md` e das validacoes associadas."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md",
      "linha": 206,
      "trecho": "Nao, desde que a conclusao seja limitada ao trecho `sum_A V(A) -> Q(p) -> J(p)`. Promover `J=2u` a teorema final ainda exige a prova quartica/Jacobsthal limpa."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md",
      "linha": 144,
      "trecho": "referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md",
      "linha": 147,
      "trecho": "Risco: cobre `u_p`/Jacobsthal de ordem `4`, mas nao deve ser confundido com"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 21,
      "trecho": "forl= 3by E. Jacobsthal in his doctoral thesis. For a review of subsequent"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 87,
      "trecho": "In [4], E. Jacobsthal solved the problem forl= 3. Namely, forp= 4k+ 3"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 133,
      "trecho": "why Jacobsthal’s answer is much more complicated."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 150,
      "trecho": "in particular,a 0(p)is the quantityaof Jacobsthal for(RRR), anda 4 is its"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt",
      "linha": 1822,
      "trecho": "4. E. Jacobsthal,Anwendungen einer formel aus der theorie der quadratis-"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md",
      "linha": 39,
      "trecho": "- aparecem Jacobi sums e Jacobsthal sums de ordem 4, mas nao triangulos em `Gamma`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 298,
      "trecho": "1This technique of relating Np(ε1,...,ε r) to p/2r goes back at least to Jacobsthal in 1906 when r = 2 [6,"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 443,
      "trecho": "its opposite, e.g., (+, +,−) and (−,−, +) together, not separately). In 1906, Jacobsthal"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/conrad_2014_quadratic_residue_patterns_modulo_prime.txt",
      "linha": 694,
      "trecho": "[6] E. Jacobsthal, Anwendungen einer Formel aus der Theorie der quadratischen Reste , Dissertation, Univ."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 2407,
      "trecho": "numbers of order 4 and the corresponding Jacobsthal sum , Math. Scand. 60 (1987), no. 1, 52–62."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_publications_ucsd_2026-07-23.html",
      "linha": 212,
      "trecho": "sign ambiguities in Jacobi and Jacobsthal sums,<br>"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_publications_ucsd_2026-07-23.html",
      "linha": 220,
      "trecho": "Jacobi and  Jacobsthal, <br>"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_publications_ucsd_2026-07-23.html",
      "linha": 228,
      "trecho": "Eisenstein, Jacobi, Jacobsthal and Brewer,<br>"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_publications_ucsd_2026-07-23.html",
      "linha": 236,
      "trecho": "of bidecic Jacobi and Jacobsthal sums,<br>"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_publications_ucsd_2026-07-23.html",
      "linha": 398,
      "trecho": "(47)&nbsp;&nbsp; R. J. Evans,&nbsp; Determinations of Jacobsthal sums,<br>"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_publications_ucsd_2026-07-23.html",
      "linha": 400,
      "trecho": "&nbsp; <a href=\"Jacobsthal.pdf\"> pdf  </a>"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt",
      "linha": 173,
      "trecho": "Jacobsthal sum 2, d(u) d(u’ - t) equals 2((t) Kk) +X(C) K(X). Since"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt",
      "linha": 182,
      "trecho": "paper of the Lehmers [9]. The well-known relation between Jacobsthal and"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt",
      "linha": 217,
      "trecho": "I. B. C. BERNDT AND R. J. EVANS. Sums of Gauss, Jacobi and Jacobsthal. J. Number"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md",
      "linha": 41,
      "trecho": "- As referencias historicas incluem Aladov, Jacobsthal, Conrad e KTVZ 2025."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/INDEX.md",
      "linha": 27,
      "trecho": "| `katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf` | S. A. Katre, A. R. Rajwade, \"Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum\", Mathematica Scandinavica 60 (1987), 52-62 | Referencia primaria para numeros ciclotomicos de ordem 4 e soma de Jacobsthal; resolve ambiguidade de sinal em termos de `q=s^2+t^2`. Relevante para normalizacoes de baixa ordem e comparacao com o termo gaussiano `u`. PDF escaneado; paginas renderizadas em `referencias/katre_rajwade_1987_scan_pages/`. |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 206,
      "trecho": "which generalizes the above Jacobsthal’s formula, see [ GL, p.223] for historical de-"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1444,
      "trecho": "[BE] B.C. Berndt, R.J. Evans , Sums of Gauss, Jacobi, and Jacobsthal , Journal of Number"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/kiritchenko_tsfasman_vladuts_zakharevich_2025_quadratic_residue_patterns_k3_arxiv2403.16326.txt",
      "linha": 1451,
      "trecho": "[J] E. Jacobsthal , Anwendungen einer Formel aus der Theorie der quadratischen Reste, Dis-"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 62,
      "trecho": "- Cita historia classica: Aladov, von Sterneck, Jacobsthal, Davenport e Weil."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 63,
      "trecho": "- Conrad registra que Aladov (1896) contou padroes de comprimento 2 e alguns de comprimento 3; von Sterneck (1898) contou padroes de comprimento 3 e 4 com restricoes; Jacobsthal (1906) obteve formulas exatas para comprimentos 2 e 3; Davenport tratou comprimentos maiores nos anos 1930; Weil fornece o controle definitivo via somas de caracteres."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 363,
      "trecho": "2. Katre-Rajwade 1987, \"Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum\", Mathematica Scandinavica 60 (1987), 52-62. DOI: `https://doi.org/10.7146/math.scand.a-12171`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 366,
      "trecho": "Conclusao: a trilha cyclotomic numbers tem referencias primarias acessiveis e deve ser auditada antes de qualquer claim de originalidade sobre a formula `c_3(Gamma)/T_5`. A prioridade imediata e baixar/fichar Katre-Rajwade 1985 ou a resolucao de ordem 4/Jacobsthal de 1987."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 424,
      "trecho": "### Katre-Rajwade 1987 - Order 4 and Jacobsthal"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 426,
      "trecho": "Referencia: S. A. Katre, A. R. Rajwade, \"Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum\", Mathematica Scandinavica 60 (1987), 52-62."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 428,
      "trecho": "Arquivo local: `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 438,
      "trecho": "- Conecta a resolucao ao correspondente Jacobsthal sum."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md",
      "linha": 455,
      "trecho": "| Ordem 4/Jacobsthal e ambiguidade de sinal | Conhecido | Katre-Rajwade 1987; relevante para termos Gaussianos/quarticos, nao para `T_5` direto. |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 1,
      "trecho": "# Transcricao Seletiva - Katre-Rajwade 1987, Jacobsthal de Ordem 4"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 13,
      "trecho": "S. A. Katre, A. R. Rajwade, \"Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum\", Mathematica Scandinavica 60 (1987), 52-62."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 18,
      "trecho": "referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 24,
      "trecho": "referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 25,
      "trecho": "referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 26,
      "trecho": "referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 136,
      "trecho": "## Soma de Jacobsthal"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 138,
      "trecho": "Na pagina 2, os autores definem a soma de Jacobsthal correspondente como:"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 146,
      "trecho": "Eles citam o resultado classico de Jacobsthal para `q=p`, `p == 1 mod 4`, no qual o valor de `Phi_2(a;p)` depende de a ser quarta potencia, quadrado nao quarta potencia, ou nao quadrado, em termos de `s0` e `t0`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 148,
      "trecho": "## Teorema 2 - Resolucao da soma de Jacobsthal"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 182,
      "trecho": "1. somas de Jacobsthal de ordem 4 sao classicas;"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 188,
      "trecho": "`J=2u` deve ser tratado como identidade auxiliar beta com precedente estrutural forte em Jacobsthal/cyclotomic numbers de ordem 4."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 190,
      "trecho": "Ainda falta uma derivacao formal que transforme `J` numa soma de Jacobsthal ou Jacobi normalizada e explique o fator `2`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
      "linha": 245,
      "trecho": "a partir de uma soma de Jacobi/Jacobsthal, ou transcrever a formula exata em literatura classica que corresponda a este caso."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md",
      "linha": 167,
      "trecho": "| S1-20 | T1/T3 | P1 | DONE | Transcrever seletivamente Katre-Rajwade 1987 para ancorar `u` em Jacobsthal de ordem 4 | `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md",
      "linha": 296,
      "trecho": "| S1-149 | T1/T3 | P1 | DONE | Transcrever e validar Katre-Rajwade 1987 para normalizacao quartica de ordem 4 | `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` + `validacoes/validacao_katre_rajwade_ordem4.py` + `resultados/validacao_katre_rajwade_ordem4.txt`; Teoremas 1 e 2 fichados seletivamente, tabelas de ordem 4 validadas em 12 primos no caso `q=p` |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md",
      "linha": 518,
      "trecho": "| Katre-Rajwade 1985/1987 sem OCR pesquisavel | Precedentes primarios fortes para problema ciclotomico, ordem 4/Jacobsthal e ordem 5, mas leitura visual minima nao basta para equivalencia com `c_3(Gamma)` | Paginas PNG legiveis extraidas; proximo: OCR/transcricao seletiva |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md",
      "linha": 228,
      "trecho": "referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/consolidacao_fechamento_512_masks_v1.md",
      "linha": 76,
      "trecho": "| `u` | `-228u` | soma de componentes Jacobsthal/Jacobi e bordas | Alto para precedencia |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/consolidacao_fechamento_512_masks_v1.md",
      "linha": 91,
      "trecho": "Jacobi/Jacobsthal e Paley precisa ser auditada com OCR/transcricao."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md",
      "linha": 134,
      "trecho": "Interpretacao R1: a expansao numerica fornece um mapa para agrupamento, mas ainda nao substitui uma derivacao simbolica. O proximo passo e comparar grupos de monomios com a parte polinomial, Gaussianos/Jacobsthal, Jacobi sums classicos e o termo `T_5`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md",
      "linha": 387,
      "trecho": "Interpretacao R1: a parte corretiva parece completamente ciclotomica/Gaussiana, sem `T5`, e se reduz a 5 representantes de orbitas. A prova simbolica da correcao pode ser atacada por identidades quadraticas/Jacobsthal, independentemente da prova do suporte `15T5`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md",
      "linha": 447,
      "trecho": "Interpretacao R1: esta e a primeira reducao estrutural de uma orbita corretiva. Ela mostra que o termo constante `-12` vem de bordas excluidas por `chi^2`, nao do nucleo Jacobsthal `J=2u`. A prova formal restante deve justificar `J=2u` por Jacobi/Jacobsthal e tratar os termos de borda."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md",
      "linha": 642,
      "trecho": "2. Provar formalmente as identidades auxiliares `J=2u`, `sum_v peso(v)a_v=-2-2u` e as somas cubicas em `v,t` por linguagem ciclotomica/Jacobsthal."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md",
      "linha": 643,
      "trecho": "3. Provar que o complemento reduz a termos polinomiais e Gaussianos/Jacobsthal."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md",
      "linha": 652,
      "trecho": "- `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md",
      "linha": 117,
      "trecho": "parece criar bordas com conteudo Jacobsthal/quartico de ordem 4, capturado por"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md",
      "linha": 132,
      "trecho": "`p-4` vem de uma fibra livre sobre o Jacobsthal `J=2u`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/evidencias/brain/C-020/evidencia.md",
      "linha": 40,
      "trecho": "`brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As \"3 frentes unificadas\" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo \"governa\" afirma causalidade que evidência de correlação não autoriza"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/evidencias/brain/C-020/evidencia.md",
      "linha": 89,
      "trecho": "Jacobsthal (`≈ 0.43·π(B)²`, a Frente C) \"são medidas de complexidade diferentes\". E `OP-305`"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/evidencias/brain/C-020/evidencia.md",
      "linha": 148,
      "trecho": "célula do legado cita, *\"Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)\"*"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/ccl/CCL-sintese-experimental.md",
      "linha": 249,
      "trecho": "11. **K_crit(B) ~ 1.93 * p_B** -- limite Jacobsthal cresce linearmente com o primo."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md",
      "linha": 101,
      "trecho": "> Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000, muito maior que nosso k=3-4."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md",
      "linha": 102,
      "trecho": "> A razão: o Jacobsthal conta residues mod P_k#, enquanto nós contamos **fatores primos de N_p**."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 45,
      "trecho": "> - **O que perde precedência.** Tratar como aberta a questão do valor: a l.613 (*\"A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258\"*) trata como hipótese o valor que a tabela publica; a l.669 (*\"Comparação com literatura. É necessário comparar os resultados com valores conhecidos da função de Jacobsthal\"*) tem, para K_crit(97), a resposta em Ziller Tab. 2 e Ziller–Morack Tab. 1; a l.687 (*\"Implementar um solver SAT/ILP para verificar satisfatibilidade de casos como (B=97, K=260)\"*) pede o que a tabela já dá, pois com K_crit(97) = 257 não existe cobertura de comprimento 258 nem 260 (uma cobertura de K posições restringe-se a uma de 257). A l.653 (*\"Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal.\"*) continua exata e não é tocada."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 76,
      "trecho": "Os resultados indicam que o fenômeno não é explicado apenas pela escala numérica do CRT nem pelo acaso, mas pela geometria combinatória das coberturas modulares. O estudo propõe uma taxonomia experimental entre viabilidade, robustez interna e elasticidade lateral, sugerindo uma nova abordagem computacional para investigar intervalos compostos, função de Jacobsthal e sistemas de cobertura modular."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 708,
      "trecho": "## 11. Relação com a Função de Jacobsthal e Sistemas de Cobertura"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 710,
      "trecho": "O problema estudado está diretamente relacionado à função de Jacobsthal. Dado um inteiro (n), a função de Jacobsthal mede, em uma de suas formulações, o menor comprimento necessário para garantir a presença de um inteiro coprimo a (n) em qualquer bloco de inteiros consecutivos."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 720,
      "trecho": "Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal. Os resultados são experimentais e dependem da heurística, do limite de iterações e da função de energia. Para provar impossibilidade de cobertura para certos ((B,K)), seria necessário utilizar métodos formais, como busca exaustiva com poda, SAT/ILP ou certificados combinatórios."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 736,
      "trecho": "5. **Comparação com literatura.** É necessário comparar os resultados com valores conhecidos da função de Jacobsthal, sistemas de cobertura e métodos existentes para construção de prime gaps."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 786,
      "trecho": "Essa decomposição sugere que intervalos compostos podem ser estudados como bacias induzidas por sistemas de cobertura modular, e que diferentes funções de energia permitem modular a forma dessas bacias. O trabalho abre caminho para uma análise mais sistemática da relação entre primoriais, Jacobsthal, cobertura modular e construção computacional de gaps entre primos."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 36,
      "trecho": ">   linha 37: `**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)`. Não há"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 51,
      "trecho": ">   [LIDO — excerto: §1–§2 + referências + janelas]: Iwaniec 1978 (*On the problem of Jacobsthal*,"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 62,
      "trecho": ">   affirmative answer\"* à pergunta de Jacobsthal `h(k) ≪ k²` (l.61)."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 67,
      "trecho": ">   by\"* Jacobsthal (l.87). Esta nota **não** afirma que não existia cota quadrática publicada antes de"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 90,
      "trecho": "> - **O que perde precedência.** Tratar como aberta a questão do valor: os itens *\"Prova formal de UNSAT para K=258\"* (l.45) e *\"Comparar com literatura de Jacobsthal, sistemas de cobertura existentes\"* (l.48), e o bloqueador *\"K=258 TIMEOUT não prova UNSAT — precisa de solver mais potente ou certificado\"* (l.53), no que dizem respeito ao valor de K_crit(97): o solver mais potente ou o certificado não são necessários para conhecer o valor, que é o da tabela. A l.23 (*\"K_crit(97) ≥ 257 — confirmado por CP-SAT\"*) e a l.24 (*\"K=257 SAT (713s) → K=258 TIMEOUT (4h)\"*) continuam verdadeiras como relato do lab. Sobre a l.22 e a l.37, ver a nota de T-227, acima."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 113,
      "trecho": "> - **O que o corpo prova.** Iwaniec 1978, *On the problem of Jacobsthal*, Demonstratio Math. 11 (1978) 225-231 `[LIDO — texto completo, camada OCR; pp. 227-229 só por OCR; pp. 225, 226, 230, 231 conferidas também como imagem]`: Corolário, `C(r) ≪ r² log² r` para `r` primos escolhidos de qualquer modo; o Teorema que o sustenta dá o comprimento `c·∏(1−1/qᵢ)⁻¹·r² log r`, com `c` constante absoluta sem valor numérico. O artigo diz que pelo método do crivo o expoente 2 *\"cannot be reduced\"* e apresenta `C(r) ≪ r²` como pergunta de Jacobsthal, não como resultado seu. Iwaniec 1971, *On the error term in the linear sieve*, Acta Arith. 19 (1971) 1-30 `[LIDO — imagens, revista pp. 1-3 e 28-30; pp. 4-27 não lidas]`: Teorema 2, `C₀(r) ≪ r² log² r` para os `r` primeiros primos. Com `h(k) = j(p₁⋯p_k)` (tradução de `T-240`, que não está nos artigos) é `h(k) ≪ k² log² k` nos dois casos. Nas páginas lidas não há cota `r²` sem log; essa afirmação de ausência vale só para elas."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 114,
      "trecho": "> - **O que isso faz com as linhas 22 e 37.** A linha 37 diz *\"**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)\"*: uma cota superior com `log²` não é alinhada nem desalinhada com dados finitos (B ≤ 97), a relação só pode ser \"compatível\", e o artigo não contém `K_crit`. A linha 22 (*\"Validado analiticamente ✅\"*) não nomeia Iwaniec; a nota de `T-227` a ligou à l.37, e o corpo não sustenta validação analítica do `0,43`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 158,
      "trecho": "4. **Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 169,
      "trecho": "| 6 | **Comparar com literatura** de Jacobsthal, sistemas de cobertura existentes | 🥉 | pesquisa |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-conexao-cramer-crt.md",
      "linha": 69,
      "trecho": "| Amplificação A_c | gap_real / Jacobsthal ≈ 12.5× |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.log.md",
      "linha": 22,
      "trecho": "| 4 | 2026-10-12 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232); aplicado por integrador-T232-s2 | extensao | l.17, 52, 53, 59, 60 do original tratam K_crit(97)=257 como ja medido pelo solver com UNSAT de K=258 e comparacao com Jacobsthal exatos pendentes; Ziller 2019 Tab. 2 e Ziller-Morack 2017 Tab. 1 (pre-prints arXiv, extratos) publicam j(P_25)=258, logo K_crit(97)=257 (ponte de Bacias §2; CP-SAT nao auditado); nota datada registra a perda de precedencia dos itens e do bloqueador da l.59 para esse ponto, sem retratar nada; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | 49e1aeb40c56 |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 37,
      "trecho": ">   e a linha 59 registra que *\"Falta comparação formal com valores conhecidos de Jacobsthal\"*."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 67,
      "trecho": "> - **O que perde precedência.** Tratar como aberta a questão do valor: os itens de próximos passos *\"Prova UNSAT para K=258\"* (l.52) e *\"Comparar com literatura: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin\"* (l.53), e o bloqueador *\"Falta comparação formal com valores conhecidos de Jacobsthal\"* (l.59), no que dizem respeito a K_crit(97): o valor é o da tabela, de modo que o bloqueador da l.59 está resolvido para esse ponto (e só para esse). A l.17 (*\"K_crit(97) ≥ 257\"*, *\"Solver ✅\"*) e a l.60 (*\"K=258 TIMEOUT não prova UNSAT\"*) continuam verdadeiras. Sobre a l.22 e a l.66, ver a nota de T-227, acima."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 90,
      "trecho": "> - **O que o corpo prova.** Iwaniec 1978, *On the problem of Jacobsthal*, Demonstratio Math. 11 (1978) 225-231 `[LIDO — texto completo, camada OCR; pp. 227-229 só por OCR; pp. 225, 226, 230, 231 conferidas também como imagem]`: Corolário, `C(r) ≪ r² log² r` para `r` primos escolhidos de qualquer modo; o Teorema que o sustenta dá o comprimento `c·∏(1−1/qᵢ)⁻¹·r² log r`, com `c` constante absoluta sem valor numérico. O artigo diz que pelo método do crivo o expoente 2 *\"cannot be reduced\"* e apresenta `C(r) ≪ r²` como pergunta de Jacobsthal, não como resultado seu. Iwaniec 1971, *On the error term in the linear sieve*, Acta Arith. 19 (1971) 1-30 `[LIDO — imagens, revista pp. 1-3 e 28-30; pp. 4-27 não lidas]`: Teorema 2, `C₀(r) ≪ r² log² r` para os `r` primeiros primos. Com `h(k) = j(p₁⋯p_k)` (tradução de `T-240`, que não está nos artigos) é `h(k) ≪ k² log² k` nos dois casos. Nas páginas lidas não há cota `r²` sem log; essa afirmação de ausência vale só para elas."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 151,
      "trecho": "| 6 | **Comparar com literatura**: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin | 🥉 | pesquisa |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 157,
      "trecho": "- Falta comparação formal com valores conhecidos de Jacobsthal"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-resultados-np-cm-transition-2026-05-15.md",
      "linha": 103,
      "trecho": "> Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000, muito maior que nosso k=3-4."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/psq/PSQ-resultados-np-cm-transition-2026-05-15.md",
      "linha": 104,
      "trecho": "> A razão: o Jacobsthal conta residues mod P_k#, enquanto nós contamos **fatores primos de N_p**."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 169,
      "trecho": "| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As \"3 frentes unificadas\" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo \"governa\" afirma causalidade que evidência de correlação não autoriza | 15/mai |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-auditoria-precedencia-final-k5-c3-t5-plano.md",
      "linha": 175,
      "trecho": "referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-auditoria-precedencia-final-k5-c3-t5-plano.md",
      "linha": 178,
      "trecho": "Risco: cobre `u_p`/Jacobsthal de ordem `4`, mas nao deve ser confundido com"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-busca-citacoes-eps-ciclotomicas-2026-07-23.md",
      "linha": 70,
      "trecho": "- aparecem Jacobi sums e Jacobsthal sums de ordem 4, mas nao triangulos em `Gamma`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-fichamento-buchaev-tsfasman-2026-qr-length-4-5.md",
      "linha": 72,
      "trecho": "- As referencias historicas incluem Aladov, Jacobsthal, Conrad e KTVZ 2025."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 93,
      "trecho": "- Cita historia classica: Aladov, von Sterneck, Jacobsthal, Davenport e Weil."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 94,
      "trecho": "- Conrad registra que Aladov (1896) contou padroes de comprimento 2 e alguns de comprimento 3; von Sterneck (1898) contou padroes de comprimento 3 e 4 com restricoes; Jacobsthal (1906) obteve formulas exatas para comprimentos 2 e 3; Davenport tratou comprimentos maiores nos anos 1930; Weil fornece o controle definitivo via somas de caracteres."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 394,
      "trecho": "2. Katre-Rajwade 1987, \"Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum\", Mathematica Scandinavica 60 (1987), 52-62. DOI: `https://doi.org/10.7146/math.scand.a-12171`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 397,
      "trecho": "Conclusao: a trilha cyclotomic numbers tem referencias primarias acessiveis e deve ser auditada antes de qualquer claim de originalidade sobre a formula `c_3(Gamma)/T_5`. A prioridade imediata e baixar/fichar Katre-Rajwade 1985 ou a resolucao de ordem 4/Jacobsthal de 1987."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 455,
      "trecho": "### Katre-Rajwade 1987 - Order 4 and Jacobsthal"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 457,
      "trecho": "Referencia: S. A. Katre, A. R. Rajwade, \"Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum\", Mathematica Scandinavica 60 (1987), 52-62."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 459,
      "trecho": "Arquivo local: `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 469,
      "trecho": "- Conecta a resolucao ao correspondente Jacobsthal sum."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-precedencia-c5-t5.md",
      "linha": 486,
      "trecho": "| Ordem 4/Jacobsthal e ambiguidade de sinal | Conhecido | Katre-Rajwade 1987; relevante para termos Gaussianos/quarticos, nao para `T_5` direto. |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-red-team-cadeia-sumv-qp-j.md",
      "linha": 60,
      "trecho": "Ela nao prova independentemente a identidade final `J(p)=2u`; essa ancora continua dependendo da reducao quartica/Jacobsthal registrada em `teorias/prova_beta_j_2u.md` e das validacoes associadas."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-red-team-cadeia-sumv-qp-j.md",
      "linha": 237,
      "trecho": "Nao, desde que a conclusao seja limitada ao trecho `sum_A V(A) -> Q(p) -> J(p)`. Promover `J=2u` a teorema final ainda exige a prova quartica/Jacobsthal limpa."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-refino-assinatura-51-v1-beta.md",
      "linha": 148,
      "trecho": "parece criar bordas com conteudo Jacobsthal/quartico de ordem 4, capturado por"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-refino-orbitas-risco-complemento-v1-beta.md",
      "linha": 163,
      "trecho": "`p-4` vem de uma fibra livre sobre o Jacobsthal `J=2u`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-scheduler-pesquisa.md",
      "linha": 198,
      "trecho": "| S1-20 | T1/T3 | P1 | DONE | Transcrever seletivamente Katre-Rajwade 1987 para ancorar `u` em Jacobsthal de ordem 4 | `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-scheduler-pesquisa.md",
      "linha": 327,
      "trecho": "| S1-149 | T1/T3 | P1 | DONE | Transcrever e validar Katre-Rajwade 1987 para normalizacao quartica de ordem 4 | `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` + `validacoes/validacao_katre_rajwade_ordem4.py` + `resultados/validacao_katre_rajwade_ordem4.txt`; Teoremas 1 e 2 fichados seletivamente, tabelas de ordem 4 validadas em 12 primos no caso `q=p` |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-scheduler-pesquisa.md",
      "linha": 549,
      "trecho": "| Katre-Rajwade 1985/1987 sem OCR pesquisavel | Precedentes primarios fortes para problema ciclotomico, ordem 4/Jacobsthal e ordem 5, mas leitura visual minima nao basta para equivalencia com `c_3(Gamma)` | Paginas PNG legiveis extraidas; proximo: OCR/transcricao seletiva |"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-status-global-pos-512.md",
      "linha": 259,
      "trecho": "referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.log.md",
      "linha": 2,
      "trecho": "id: research.historico.stv-transcricao-katre-rajwade-1987-jacobsthal-ordem4"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.log.md",
      "linha": 6,
      "trecho": "alvo: research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.log.md",
      "linha": 11,
      "trecho": "# Histórico — STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 2,
      "trecho": "id: STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 15,
      "trecho": "> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 32,
      "trecho": "# Transcricao Seletiva - Katre-Rajwade 1987, Jacobsthal de Ordem 4"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 44,
      "trecho": "S. A. Katre, A. R. Rajwade, \"Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum\", Mathematica Scandinavica 60 (1987), 52-62."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 49,
      "trecho": "referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 55,
      "trecho": "referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 56,
      "trecho": "referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 57,
      "trecho": "referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 167,
      "trecho": "## Soma de Jacobsthal"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 169,
      "trecho": "Na pagina 2, os autores definem a soma de Jacobsthal correspondente como:"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 177,
      "trecho": "Eles citam o resultado classico de Jacobsthal para `q=p`, `p == 1 mod 4`, no qual o valor de `Phi_2(a;p)` depende de a ser quarta potencia, quadrado nao quarta potencia, ou nao quadrado, em termos de `s0` e `t0`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 179,
      "trecho": "## Teorema 2 - Resolucao da soma de Jacobsthal"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 213,
      "trecho": "1. somas de Jacobsthal de ordem 4 sao classicas;"
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 219,
      "trecho": "`J=2u` deve ser tratado como identidade auxiliar beta com precedente estrutural forte em Jacobsthal/cyclotomic numbers de ordem 4."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 221,
      "trecho": "Ainda falta uma derivacao formal que transforme `J` numa soma de Jacobsthal ou Jacobi normalizada e explique o fator `2`."
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "research/linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md",
      "linha": 276,
      "trecho": "a partir de uma soma de Jacobi/Jacobsthal, ou transcrever a formula exata em literatura classica que corresponda a este caso."
    }
  ],
  "total_hits": 183,
  "controle_positivo": null,
  "conclusao": "183 ocorrencia(s) para as consultas declaradas em 2156 arquivo(s)"
}

## fontes-t275/ext/varreduras/varredura-3-ramsey-multicolor.json

{
  "motor": "rg-harness",
  "motor_versao": "ripgrep 14.1.1 (rev eecfd55deb)",
  "motor_porque": "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar",
  "semantica_matcher": "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
  "paridade_bidirecional_aferida": false,
  "consultas": [
    "multicolo",
    "R_[kn]\\(3\\)",
    "Schur",
    "Shannon capacity",
    "R\\(3, ?10\\)",
    "R\\(22, ?22\\)",
    "Erd[oő]s.{0,6}183"
  ],
  "modo": "regex",
  "ignorar_caso": true,
  "raizes": [
    "artigos",
    "fontes-legadas",
    "fontes-t225/git",
    "research/evidencias",
    "research/labs",
    "research/linhagens",
    "research/objetivos"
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
      "termo": "R\\(22, ?22\\)",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 17,
      "trecho": "3. **Ramsey bounds**: As applications, we obtain $R(18,18) > 5981$, $R(20,20) > 5981$, and $R(22,22) > 5273$ via certified cliques in Paley graphs. In particular, $R(18,18) > 5981$ improves previous constructive bounds by a factor of $14.3\\times$ over the Erdős probabilistic lower bound."
    },
    {
      "termo": "R\\(22, ?22\\)",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 53,
      "trecho": "3. New **Ramsey bounds**: $R(18,18) > 5981$ and $R(22,22) > 5273$ (Theorem 5.1)."
    },
    {
      "termo": "R\\(22, ?22\\)",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 174,
      "trecho": "**Theorem 5.1.** $R(18,18) > 5981$ *and* $R(22,22) > 5273$."
    },
    {
      "termo": "R\\(22, ?22\\)",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 178,
      "trecho": "For $R(22,22)$: we found $\\omega(P_{5273}) = 21$, certified by exhibiting a 21-clique and verifying all $\\binom{21}{2} = 210$ edges. Hence $P_{5273}$ is a $(21,21)$-Ramsey graph on 5273 vertices, giving $R(22,22) > 5273$."
    },
    {
      "termo": "R\\(22, ?22\\)",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 180,
      "trecho": "**Comparison with Erdős bound**: The probabilistic lower bound gives $R(k,k) > (1+o(1)) k \\sqrt{2} / (2e) \\cdot 2^{k/2}$. For $k=18$: $R(18,18) > 418$ (Erdős) vs $R(18,18) > 5981$ (our result, $14.3\\times$ improvement). For $k=22$: $R(22,22) > 1456$ (Erdős) vs $R(22,22) > 5273$ (our result, $3.6\\times$ improvement). $\\square$"
    },
    {
      "termo": "R\\(22, ?22\\)",
      "arquivo": "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md",
      "linha": 418,
      "trecho": "| 5273 | 21 | $R(22,22) > 5273$ | $\\{0, 4, 8, 67, 85, \\ldots\\}$ |"
    },
    {
      "termo": "R\\(22, ?22\\)",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "linha": 91,
      "trecho": "$R(22,22) > 5273$."
    },
    {
      "termo": "R\\(22, ?22\\)",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "linha": 191,
      "trecho": "$R(22,22) > 5273$ (Section~\\ref{sec:ramsey})."
    },
    {
      "termo": "R\\(22, ?22\\)",
      "arquivo": "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex",
      "linha": 829,
      "trecho": "$R(22,22) > 5273$ & $\\omega(P_{5273}) = 21$ \\\\"
    },
    {
      "termo": "R\\(3, ?10\\)",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "linha": 135,
      "trecho": "| C-086 | SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL | ✅ | `src/r3_10_sat_fwl.py` | 30/mai |"
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md",
      "linha": 36,
      "trecho": "### 1.3 Teorema de Schur (1916) — A Ponte Original"
    },
    {
      "termo": "R_[kn]\\(3\\)",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md",
      "linha": 42,
      "trecho": "**Conexão com primos:** Schur desenvolveu isto para provar que x^n + y^n ≡ z^n (mod p) tem soluções não-triviais para p grande. Relação: S(n) ≤ R_n(3) − 2."
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md",
      "linha": 42,
      "trecho": "**Conexão com primos:** Schur desenvolveu isto para provar que x^n + y^n ≡ z^n (mod p) tem soluções não-triviais para p grande. Relação: S(n) ≤ R_n(3) − 2."
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md",
      "linha": 48,
      "trecho": "Generaliza Schur e van der Waerden. Extensões recentes mostram transferência para primos deslocados."
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md",
      "linha": 136,
      "trecho": "Nível 2: Schur (1916) / Ramsey (1930) — Inevitabilidade em COLORAÇÕES"
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md",
      "linha": 145,
      "trecho": "1. Schur, I. (1916). \"Über die Kongruenz x^m + y^m ≡ z^m (mod p).\""
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 46,
      "trecho": "│  NÍVEL 2: Schur (1916) / Ramsey (1930)                  │"
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 99,
      "trecho": "### 3. O Teorema de Schur — A Ponte Original"
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 101,
      "trecho": "**Enunciado:** Para qualquer inteiro positivo c, existe S(c) tal que qualquer partição de {1, 2, ..., S(c)} em c partes contém uma \"tripla de Schur\" monocromática — inteiros x, y, z na mesma parte com x + y = z."
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 103,
      "trecho": "**Autor:** Issai Schur (1916)"
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 105,
      "trecho": "**Números de Schur conhecidos:** S(1)=2, S(2)=5, S(3)=14, S(4)=45, S(5)=161"
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 108,
      "trecho": "> **Conexão com primos via Último Teorema de Fermat:** Schur desenvolveu este teorema originalmente como ferramenta para o UTF! Ele provou que para qualquer expoente n ≥ 2 e primo p suficientemente grande, a congruência x^n + y^n ≡ z^n (mod p) tem soluções não-triviais. O argumento de coloração Ramsey-teórico foi a técnica chave."
    },
    {
      "termo": "multicolo",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 110,
      "trecho": "**Relação com Ramsey:** S(n) ≤ R_n(3) − 2, onde R_n(3) é o número de Ramsey multicolorido para triângulos."
    },
    {
      "termo": "R_[kn]\\(3\\)",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 110,
      "trecho": "**Relação com Ramsey:** S(n) ≤ R_n(3) − 2, onde R_n(3) é o número de Ramsey multicolorido para triângulos."
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 120,
      "trecho": "Rado unifica Schur e van der Waerden em uma única estrutura. Trabalhos recentes (construindo sobre Green-Tao) mostram que sistemas partition regular sobre ℕ são frequentemente partition regular sobre **primos deslocados** {p−1 : p primo}."
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md",
      "linha": 389,
      "trecho": "1. **Schur (1916)** — *\"Über die Kongruenz x^m + y^m ≡ z^m (mod p)\"* — Teorema de Schur"
    },
    {
      "termo": "multicolo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 14,
      "trecho": "of K4(Gk(q)) (resp. K3(Gk(q))) yield lower bounds for the multicolor diagonal Ramsey"
    },
    {
      "termo": "multicolo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 57,
      "trecho": "for K4(Gk(q)) yield lower bounds for the multicolor diagonal Ramsey num bers Rk(4) ="
    },
    {
      "termo": "multicolo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 59,
      "trecho": "the multicolor diagonal Ramsey numbers Rk(3) = R(3, 3, · · ·, 3). In both cases, we state"
    },
    {
      "termo": "multicolo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 295,
      "trecho": "which leads to the following corresponding lower bounds for multicolor Ramsey numbers."
    },
    {
      "termo": "multicolo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 300,
      "trecho": "Paley graphs and multicolor Ramsey numbers in Section 7. Als o, when q is prime, c and"
    },
    {
      "termo": "multicolo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 2161,
      "trecho": "7. Lower bounds for the multicolor Ramsey numbers"
    },
    {
      "termo": "multicolo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 2163,
      "trecho": "of order l. The multicolor Ramsey number R(n1,n 2, · · ·,n k) is the smallest integer l"
    },
    {
      "termo": "multicolo",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt",
      "linha": 2166,
      "trecho": "use the abbreviated Rk(n1) to denote the multicolor Ramsey number."
    },
    {
      "termo": "Schur",
      "arquivo": "fontes-legadas/labs/sato_tate_vertical_cliques/referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.txt",
      "linha": 1418,
      "trecho": "[10] Sergei Evdokimov and Ilia Ponomarenko, Separability number and Schurity number of coherent conﬁgu rations,"
    },
    {
      "termo": "R\\(3, ?10\\)",
      "arquivo": "research/evidencias/brain/C-086/evidencia.md",
      "linha": 28,
      "trecho": "> SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL"
    },
    {
      "termo": "Schur",
      "arquivo": "research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md",
      "linha": 32,
      "trecho": "- Não é a exposição narrativa \"primos e Ramsey como estruturas inevitáveis\" (Green-Tao, Szemerédi, Schur): é motivação R0 do `README`, e não admite critério de morte."
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-compilado-literatura.md",
      "linha": 67,
      "trecho": "### 1.3 Teorema de Schur (1916) — A Ponte Original"
    },
    {
      "termo": "R_[kn]\\(3\\)",
      "arquivo": "research/linhagens/ipr/IPR-compilado-literatura.md",
      "linha": 73,
      "trecho": "**Conexão com primos:** Schur desenvolveu isto para provar que x^n + y^n ≡ z^n (mod p) tem soluções não-triviais para p grande. Relação: S(n) ≤ R_n(3) − 2."
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-compilado-literatura.md",
      "linha": 73,
      "trecho": "**Conexão com primos:** Schur desenvolveu isto para provar que x^n + y^n ≡ z^n (mod p) tem soluções não-triviais para p grande. Relação: S(n) ≤ R_n(3) − 2."
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-compilado-literatura.md",
      "linha": 79,
      "trecho": "Generaliza Schur e van der Waerden. Extensões recentes mostram transferência para primos deslocados."
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-compilado-literatura.md",
      "linha": 167,
      "trecho": "Nível 2: Schur (1916) / Ramsey (1930) — Inevitabilidade em COLORAÇÕES"
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-compilado-literatura.md",
      "linha": 176,
      "trecho": "1. Schur, I. (1916). \"Über die Kongruenz x^m + y^m ≡ z^m (mod p).\""
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 77,
      "trecho": "│  NÍVEL 2: Schur (1916) / Ramsey (1930)                  │"
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 130,
      "trecho": "### 3. O Teorema de Schur — A Ponte Original"
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 132,
      "trecho": "**Enunciado:** Para qualquer inteiro positivo c, existe S(c) tal que qualquer partição de {1, 2, ..., S(c)} em c partes contém uma \"tripla de Schur\" monocromática — inteiros x, y, z na mesma parte com x + y = z."
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 134,
      "trecho": "**Autor:** Issai Schur (1916)"
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 136,
      "trecho": "**Números de Schur conhecidos:** S(1)=2, S(2)=5, S(3)=14, S(4)=45, S(5)=161"
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 139,
      "trecho": "> **Conexão com primos via Último Teorema de Fermat:** Schur desenvolveu este teorema originalmente como ferramenta para o UTF! Ele provou que para qualquer expoente n ≥ 2 e primo p suficientemente grande, a congruência x^n + y^n ≡ z^n (mod p) tem soluções não-triviais. O argumento de coloração Ramsey-teórico foi a técnica chave."
    },
    {
      "termo": "multicolo",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 141,
      "trecho": "**Relação com Ramsey:** S(n) ≤ R_n(3) − 2, onde R_n(3) é o número de Ramsey multicolorido para triângulos."
    },
    {
      "termo": "R_[kn]\\(3\\)",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 141,
      "trecho": "**Relação com Ramsey:** S(n) ≤ R_n(3) − 2, onde R_n(3) é o número de Ramsey multicolorido para triângulos."
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 151,
      "trecho": "Rado unifica Schur e van der Waerden em uma única estrutura. Trabalhos recentes (construindo sobre Green-Tao) mostram que sistemas partition regular sobre ℕ são frequentemente partition regular sobre **primos deslocados** {p−1 : p primo}."
    },
    {
      "termo": "Schur",
      "arquivo": "research/linhagens/ipr/IPR-primos-ramsey-inevitabilidade-estrutural.md",
      "linha": 420,
      "trecho": "1. **Schur (1916)** — *\"Über die Kongruenz x^m + y^m ≡ z^m (mod p)\"* — Teorema de Schur"
    },
    {
      "termo": "R\\(3, ?10\\)",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md",
      "linha": 161,
      "trecho": "| C-086 | SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL | ✅ | `src/r3_10_sat_fwl.py` | 30/mai |"
    },
    {
      "termo": "R\\(3, ?10\\)",
      "arquivo": "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
      "linha": 188,
      "trecho": "| C-086 | SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL | ✅ | `src/r3_10_sat_fwl.py` | 30/mai |"
    }
  ],
  "total_hits": 55,
  "controle_positivo": null,
  "conclusao": "55 ocorrencia(s) para as consultas declaradas em 2156 arquivo(s)"
}

## fontes-t275/ext/varreduras/objetivos-termos.txt

{
  "motor": "rg-harness",
  "motor_versao": "ripgrep 14.1.1 (rev eecfd55deb)",
  "motor_porque": "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar",
  "semantica_matcher": "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
  "paridade_bidirecional_aferida": false,
  "consultas": [
    "gap",
    "lacuna",
    "Jacobsthal",
    "Ramsey",
    "Paley",
    "cobertura",
    "bacia",
    "Erd[oő]s",
    "Cram[eé]r"
  ],
  "modo": "regex",
  "ignorar_caso": true,
  "raizes": [
    "research/objetivos/OBJETIVOS.md"
  ],
  "arquivos_declarados": [],
  "arquivos_varridos": 1,
  "arquivos_ilegiveis": [],
  "linhas_divergentes": 0,
  "lotes_do_motor": 1,
  "hits": [],
  "total_hits": 0,
  "controle_positivo": {
    "termo": "primorial",
    "arquivo": "research/objetivos/OBJETIVOS.md",
    "derivado": false,
    "hits": 3,
    "passou": true,
    "atesta_ausencia": false,
    "escopo": "funcionamento do instrumento no controle; nao mede equivalencia entre matchers"
  },
  "conclusao": "zero ocorrencias devolvidas pelo motor rg-harness para estas consultas em 1 arquivo(s). Controle positivo 'primorial' reencontrado em research/objetivos/OBJETIVOS.md: instrumento operacional, NAO atestado de ausencia. Paridade bidirecional entre matchers nao aferida; trocar de motor pode mudar o resultado, inclusive para consultas ASCII sobre corpus Unicode. O contador de divergencias nao mede linhas omitidas pelo motor."
}

## fontes-t275/ext/varreduras/long_gaps-ausencia.txt

{
  "motor": "rg-harness",
  "motor_versao": "ripgrep 14.1.1 (rev eecfd55deb)",
  "motor_porque": "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar",
  "semantica_matcher": "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
  "paridade_bidirecional_aferida": false,
  "consultas": [
    "Jacobsthal",
    "covering system",
    "primorial",
    "Maier",
    "Pomerance",
    "Iwaniec",
    "Konyagin",
    "Erdős–Rankin"
  ],
  "modo": "literal",
  "ignorar_caso": true,
  "raizes": [
    "research/tarefas/T-275/fontes-externas/tmp-texto/long_gaps.u8.txt"
  ],
  "arquivos_declarados": [],
  "arquivos_varridos": 1,
  "arquivos_ilegiveis": [],
  "linhas_divergentes": 0,
  "lotes_do_motor": 1,
  "hits": [
    {
      "termo": "Konyagin",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/long_gaps.u8.txt",
      "linha": 30,
      "trecho": "ment [1]. This was proved independently by Maynard [11] and by Ford, Green, Konyagin and"
    },
    {
      "termo": "Konyagin",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/long_gaps.u8.txt",
      "linha": 42,
      "trecho": "improving the work of Ford, Green, Konyagin and Tao and the subsequent joint work with Maynard."
    },
    {
      "termo": "Erdős–Rankin",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/long_gaps.u8.txt",
      "linha": 175,
      "trecho": "3. The Erdős–Rankin construction"
    },
    {
      "termo": "Erdős–Rankin",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/long_gaps.u8.txt",
      "linha": 177,
      "trecho": "The deduction is a straightforward modiﬁcation of the Erdős–Rankin argument, as presented"
    },
    {
      "termo": "Konyagin",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/long_gaps.u8.txt",
      "linha": 572,
      "trecho": "[8] K. Ford, B. Green, S. Konyagin and T. Tao, Large gaps between consecutive prime numbers, Ann. of Math. (2)"
    },
    {
      "termo": "Konyagin",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/long_gaps.u8.txt",
      "linha": 575,
      "trecho": "[9] K. Ford, B. Green, S. Konyagin, J. Maynard and T. Tao, Long gaps between primes, J. Amer. Math. Soc. 31,"
    }
  ],
  "total_hits": 6,
  "controle_positivo": null,
  "conclusao": "6 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
}

## fontes-t275/ext/varreduras/ten-proofs-termos.txt

{
  "motor": "rg-harness",
  "motor_versao": "ripgrep 14.1.1 (rev eecfd55deb)",
  "motor_porque": "nao ha binario `rg` no PATH; o ripgrep que responde aqui e o embutido no executavel do Claude Code, despachado por ARGV0=rg. Rota FRAGIL: o caminho e versionado e some quando o harness atualizar",
  "semantica_matcher": "ripgrep com reconferencia JavaScript apenas das linhas devolvidas; divergencia inversa nao aferida",
  "paridade_bidirecional_aferida": false,
  "consultas": [
    "Paley",
    "Schur",
    "Jacobsthal",
    "quadratic residue",
    "circulant",
    "clique",
    "R(k, k)",
    "R(3, 10)",
    "Shannon"
  ],
  "modo": "literal",
  "ignorar_caso": true,
  "raizes": [
    "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt"
  ],
  "arquivos_declarados": [],
  "arquivos_varridos": 1,
  "arquivos_ilegiveis": [],
  "linhas_divergentes": 0,
  "lotes_do_motor": 1,
  "hits": [
    {
      "termo": "Schur",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 11137,
      "trecho": "a well-defined matrix of rational functions. The Schur complement identity then gives"
    },
    {
      "termo": "Schur",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 11162,
      "trecho": "determinant’s Schur complement compresses a potentially exponential family of coeﬀicients into"
    },
    {
      "termo": "Schur",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 11174,
      "trecho": "generically invertible. The Schur complement expresses every Y -coeﬀicient in the field generated"
    },
    {
      "termo": "Schur",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 11672,
      "trecho": "The Schur-complement calculation in §11 shows that a matching Y of k entries has tdY (det X) ≤"
    },
    {
      "termo": "Shannon",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17032,
      "trecho": "kΘ(k). In particular, the Shannon capacity of graphs with independence num-"
    },
    {
      "termo": "Shannon",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17080,
      "trecho": "and Shannon capacity appears implicitly in work of Erdős, McEliece, and Taylor [EMT71]"
    },
    {
      "termo": "Shannon",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17104,
      "trecho": "The Ramsey–Shannon correspondence [EMT71, AO95] also gives an equivalent formula-"
    },
    {
      "termo": "Shannon",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17111,
      "trecho": "for its Shannon capacity, where α(G) is the independence number and ⊠ denotes the strong"
    },
    {
      "termo": "Shannon",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17120,
      "trecho": "we obtain graphs with independence number 2 and arbitrarily large Shannon capacity. In"
    },
    {
      "termo": "Shannon",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17121,
      "trecho": "particular, Shannon capacity cannot be bounded above by any function of the independence"
    },
    {
      "termo": "Schur",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17424,
      "trecho": "for Schur and weak Schur numbers, 2021, arXiv:2112.03175."
    },
    {
      "termo": "Schur",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17468,
      "trecho": "[Exo94]   G. Exoo, A lower bound for Schur numbers and multicolor Ramsey numbers, Electron. J. Com-"
    },
    {
      "termo": "Schur",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17472,
      "trecho": "[FS00]    H. Fredricksen and M. M. Sweet, Symmetric sum-free partitions and lower bounds for Schur"
    },
    {
      "termo": "Schur",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17494,
      "trecho": "[Wan97]   H. Wan, Upper bounds for Ramsey numbers R(3, 3, . . . , 3) and Schur numbers, J. Graph Theory"
    },
    {
      "termo": "Schur",
      "arquivo": "research/tarefas/T-275/fontes-externas/tmp-texto/ten.u8.txt",
      "linha": 17500,
      "trecho": "[XXC02]   X.-D. Xu, Z. Xie, and Z. Chen, Upper bounds for Ramsey numbers Rn(3) and Schur numbers,"
    }
  ],
  "total_hits": 15,
  "controle_positivo": null,
  "conclusao": "15 ocorrencia(s) para as consultas declaradas em 1 arquivo(s)"
}

## fontes-t275/PrimeGaps186/README.md

# Prime Gaps at Most 186

This repository contains a Lean 4 formalization of a prime-gap bound and a
Python numerical certificate. The Lean results remain **conditional on three explicit input axioms**;
the cited mathematical estimates and numerical computations have not been
turned into Lean proofs of those inputs.

## The result

For the sequence of primes $p_n$, the target bound is

```math
\liminf_{n\to\infty}(p_{n+1}-p_n)\le 186.
```

The development derives $\mathrm{DHL}[40,2]$ from the inputs below: every
admissible set of forty integer shifts has infinitely many translates containing
at least two primes. Admissibility means omitting a residue class modulo every
prime. Applying this to the included tuple of diameter 186 gives the gap bound.

The main declarations in [PrimeGaps186.lean](PrimeGaps186.lean), in namespace
`PrimeGap186`, are:

| Declaration | Result |
| --- | --- |
| `dhl_40_2` | $\mathrm{DHL}[40,2]$ for every admissible integer tuple. |
| `infinite_two_prime_translates_admissibleTuple` | Infinitely many two-prime translates of the explicit tuple. |
| `primeGapLiminf_le_186` | The consecutive-prime gap bound. |

## Assumed Deligne-type estimates

For a prime $p$, write $e_p(x)=\exp(2\pi i\widetilde{x}/p)$, where
$\widetilde{x}$ is any integer representative of $x\in\mathbb{F}_p$. Define

```math
\mathrm{Kl}_3(c;p)
=\frac1p\sum_{\substack{x_1,x_2,x_3\in\mathbb{F}_p\\x_1x_2x_3=c}}
e_p(x_1+x_2+x_3),
```

```math
K_2(c;p)=\sum_{u\in\mathbb{F}_p^\times}e_p(u+c/u).
```

The axiom `PrimeGap186.kloosterman3_bound` assumes the following bound for
**every prime** $p$ and all $c\in\mathbb{F}_p^\times$:

```math
\left|\mathrm{Kl}_3(c;p)\right|\le 3.
```

This follows from Deligne's theorem as stated in Nicholas M. Katz,
[*Gauss Sums, Kloosterman Sums, and Monodromy Groups*, Annals of Mathematics
Studies 116, Princeton University Press (1988), Theorem 4.1.1(1)–(2), p. 49](https://web.math.princeton.edu/~nmk/Katz-GKM.pdf#page=29).
With $n=3$, trivial multiplicative characters, and $b_1=b_2=b_3=1$, rank three
and weight two give the raw bound $3p$; our normalization divides by $p$.

The axiom `PrimeGap186.kloosterman2_correlation_bound` assumes the following
bound for **every prime** $p$ and all $A,B\in\mathbb{F}_p^\times$:

```math
\left|\sum_{t\in\mathbb{F}_p\setminus\{0,-1\}}
K_2(A/t;p)\,K_2(B/(t+1);p)\right|\le 8p\sqrt p.
```

This is Étienne Fouvry, Emmanuel Kowalski, and Philippe Michel,
[*The Friedlander–Iwaniec character sum*, 14 June 2013, Proposition 2, p. 1](https://people.math.ethz.ch/~kowalski/friedlander-iwaniec-sum.pdf#page=1).
Their normalized $\mathrm{Kl}_2(c)$ equals $K_2(c;p)/\sqrt p$ after
inverting the summation variable, so their $8\sqrt p$ bound becomes
$8p\sqrt p$ here. No condition $A\ne B$ is imposed; the two poles are excluded
even when $A=B$.

These estimates are established in the cited literature, but remain unproved
inputs in this Lean development.

## Numerical input and certificate

`PrimeGap186.physical_integral_bounds` assumes 104 outer and 45 inner
physical-integral upper bounds, plus three cap bounds.

The [Python certificate](prime_gap_186_certificate.py) recomputes the trial
from scratch. The tested environment used Python 3.12.13, NumPy 2.2.6,
python-flint 0.9.0, and a custom FLINT 3.6.0 build with corrected signed
polynomial convolution (not bundled).

```sh
python3 -B prime_gap_186_certificate.py --workers 4 --output prime_gap_186_fresh.json
```

Use a new output path. Keep `PYTHONOPTIMIZE` unset and do not use `-O` or `-OO`.
Mandatory floating-point and signed-convolution checks must pass. A successful
run produces a receipt with `passed: true`; it does not discharge any Lean
axiom.

## Building and verification

The project pins Lean 4.34.0-rc2 and its Mathlib dependencies. With
[elan](https://github.com/leanprover/elan) installed, run:

```sh
lake exe cache get
lake build PrimeGaps186
```

The registered Lean build passed without errors or warnings. Comparator matched
all three results to `Challenge.lean`, and Nanoda and Lean’s kernel accepted their
proofs in a local Colima Linux VM. The [configuration](comparator/main.json) permits
the three documented project axioms plus `propext`, `Quot.sound`, and
`Classical.choice` (six total); this verifies conditional proofs, not the inputs
themselves. The numerical certificate is unchanged from its earlier passing run.

[Challenge.lean](Challenge.lean) specifies the statements and input assumptions,
with three intentional theorem placeholders. See the
[Comparator instructions](comparator/README.md) and
[formalization metadata](formalization.yaml) for the checking setup and status.

Project contributions use [Apache 2.0](LICENSE); existing third-party notices
remain applicable.

## fontes-t275/PrimeGaps186/LICENSE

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

## fontes-t275/PrimeGaps186/formalization.yaml

# yaml-language-server: $schema=https://raw.githubusercontent.com/mathlib-initiative/formalization.yaml/main/schema/formalization.schema.json

# formalization.yaml (v0.4): repo-root metadata for formalization projects.
version: "v0.4"

project:
  name: "PrimeGaps186"
  description: >-
    A conditional Lean 4 formalization of the bound 186 for the liminf of
    consecutive prime gaps, with a Python numerical certificate.
  authors:
    - "OpenAI"
  license: "Apache-2.0"

sources:
  - title: "Improved Gaps Between Primes"
    authors:
      - "OpenAI"
    type: "article"
    location: "Theorem 1.1 and its proof of DHL[40,2]"
    relationship: "formalizes"
  - title: "Numerical certificate for prime gaps at most 186"
    authors:
      - "OpenAI"
    type: "article"
    relationship: "adapts"
    note: "The numerical integral and cap bounds remain unproved Lean inputs."

classification:
  arxiv:
    - "math.NT"
  msc2020:
    - "11N05"

status:
  scope: >-
    Conditional formalization of the main results, assuming the rank-three
    hyper-Kloosterman bound, the rank-two Kloosterman correlation bound,
    and the physical integral and cap bounds.
  main_results:
    - declaration: "PrimeGap186.dhl_40_2"
      file: "PrimeGaps186.lean"
      sorry_count: 0
      axioms:
        - "propext"
        - "Classical.choice"
        - "Quot.sound"
        - "PrimeGap186.kloosterman3_bound"
        - "PrimeGap186.kloosterman2_correlation_bound"
        - "PrimeGap186.physical_integral_bounds"
      comparator_config: "comparator/main.json"
    - declaration: "PrimeGap186.primeGapLiminf_le_186"
      file: "PrimeGaps186.lean"
      sorry_count: 0
      axioms:
        - "propext"
        - "Classical.choice"
        - "Quot.sound"
        - "PrimeGap186.kloosterman3_bound"
        - "PrimeGap186.kloosterman2_correlation_bound"
        - "PrimeGap186.physical_integral_bounds"
      comparator_config: "comparator/main.json"
    - declaration: "PrimeGap186.infinite_two_prime_translates_admissibleTuple"
      file: "PrimeGaps186.lean"
      sorry_count: 0
      axioms:
        - "propext"
        - "Classical.choice"
        - "Quot.sound"
        - "PrimeGap186.kloosterman3_bound"
        - "PrimeGap186.kloosterman2_correlation_bound"
        - "PrimeGap186.physical_integral_bounds"
      comparator_config: "comparator/main.json"

automation:
  methods:
    - method: "agent"
      models:
        - "GPT 6 Astra"
      framework: "Codex"
      tool_setup: >-
        Lean 4 and mathlib, with Comparator, lean4export, Nanoda and Lean
        kernel checks; Python, NumPy, python-flint and FLINT for the
        numerical certificate.
      prompting_notes: >-
        Formalize the source statements faithfully, simplify the proofs,
        and retain unproved finite-field and numerical inputs as explicit axioms.
  notes: "Refined through human-guided edits and automated proof checks."

review:
  status: "self-assessed"
  notes: >-
    All three conditional proofs passed Comparator, Nanoda and Lean kernel checks.
    No independent human semantic review. Whole-file sorry counts and a complete
    auxiliary-declaration audit are not established; separate declaration lint
    has not been run.

alignment:
  namespace: "PrimeGap186"
  statements:
    - source: "Theorem 1.1 (DHL[40,2])"
      lean: "PrimeGap186.dhl_40_2"
      module: "PrimeGaps186"
      status: "proved-conditionally"
    - source: "Theorem 1.1 (consecutive-prime gap liminf)"
      lean: "PrimeGap186.primeGapLiminf_le_186"
      module: "PrimeGaps186"
      status: "proved-conditionally"
    - source: "Proof of Theorem 1.1 (admissible 40-tuple of diameter 186)"
      lean: "PrimeGap186.infinite_two_prime_translates_admissibleTuple"
      module: "PrimeGaps186"
      status: "proved-conditionally"

acknowledgements: >-
  Thank you to the contributors to FormalPantheon, PrimeNumberTheoremAnd
  (PNT+), and Axiom Math's PrimeGapsLib for the declarations and proof
  fragments adapted in this development.
  We also thank the authors of Lean 4, mathlib, Lake, Comparator, lean4export,
  nanoda, Python, NumPy, python-flint and FLINT.

## fontes-t275/PrimeGaps186/Challenge.lean

import Mathlib

/-!
# Conditional prime-gap comparison statements

This reference was written after the solution; it is not an independent pre-solution
challenge. Its three theorem `sorry` bodies are intentional specification placeholders.
The proof module must never import `Challenge`.

The three project axioms below are unproved inputs. Their types and the fixed bodies of every
supporting definition are copied from `PrimeGaps186.lean`; there are no definition holes.
Comparator checks these inputs against the solution as well as the three target statements.
A successful run verifies the solution conditionally on these inputs, not the inputs themselves.
See `comparator/main.json` for the exact permitted axiom names.
-/

section

open scoped BigOperators ENNReal NNReal Topology BoundedContinuousFunction
open scoped MeasureTheory.BoundedContinuousFunction Pointwise

open MeasureTheory AddChar Filter Metric

namespace PrimeGap186

open Classical in
/--
The rank-three Kloosterman sum over `ZMod p`, normalized by `1 / p`. It sums the standard
additive character of `u + v + w` over triples with product `c`.
-/
noncomputable def normalizedKloosterman3 (p : ℕ) [Fact p.Prime]
    (c : ZMod p) : ℂ :=
  (p : ℂ)⁻¹ *
    ∑ u : ZMod p, ∑ v : ZMod p, ∑ w : ZMod p,
      if u * v * w = c then ZMod.stdAddChar (u + v + w) else 0

/--
The unnormalized classical Kloosterman sum `∑ u ≠ 0, ψ(u + c / u)` over the prime field, indexed
by its units.
-/
noncomputable def unnormalizedKloosterman2 (p : ℕ) [Fact p.Prime]
    (c : ZMod p) : ℂ :=
  ∑ u : (ZMod p)ˣ,
    ZMod.stdAddChar ((u : ZMod p) + c / (u : ZMod p))

end PrimeGap186

axiom PrimeGap186.kloosterman3_bound :
  ∀ (p : ℕ) [Fact p.Prime] (c : ZMod p),
    c ≠ 0 → ‖PrimeGap186.normalizedKloosterman3 p c‖ ≤ (3 : ℝ)

axiom PrimeGap186.kloosterman2_correlation_bound :
  ∀ (p : ℕ) [Fact p.Prime] (A B : ZMod p),
    A ≠ 0 → B ≠ 0 →
      ‖∑ t : ZMod p, if t ≠ 0 ∧ t ≠ -1 then
        PrimeGap186.unnormalizedKloosterman2 p (A / t) *
          PrimeGap186.unnormalizedKloosterman2 p (B / (t + 1)) else 0‖ ≤
        8 * (p : ℝ) * Real.sqrt (p : ℝ)

namespace PrimeGap186

/--
The finite atomic measure assigning weight `max (x i) 0` to each sample `x i`. Repeated sample
locations contribute additively, and negative samples have zero weight.
-/
noncomputable def weightedEmpirical (n : ℕ) (x : Fin n → ℝ) : FiniteMeasure ℝ :=
  ∑ i : Fin n,
    let atom : FiniteMeasure ℝ := ⟨Measure.dirac (x i), inferInstance⟩
    (x i).toNNReal • atom

/--
The pushforward obtained by drawing a Poisson count of mean `μ.mass`, drawing locations from
`μ.normalize`, and forming their weighted empirical measure. The atoms are weighted by their
nonnegative locations, not by unit mass.
-/
noncomputable def finitePoissonLaw (μ : FiniteMeasure ℝ) : Measure (FiniteMeasure ℝ) :=
  Measure.map
    (fun p : ℕ × (ℕ → ℝ) =>
      weightedEmpirical p.1 (fun i : Fin p.1 => p.2 i.val))
    ((ProbabilityTheory.poissonMeasure μ.mass).prod
      (Measure.infinitePi (fun _ : ℕ => (μ.normalize : Measure ℝ))))

/--
The finite measure with density `1 / u` on `(0, ζ] ∩ (2^k, 2^(k+1)]`. The dyadic lower bound
keeps the density integrable on each band.
-/
noncomputable def cappedDyadicIntensity (ζ : ℝ) (k : ℤ) : FiniteMeasure ℝ :=
  ⟨((volume.restrict (Set.Ioc (0 : ℝ) ζ)).withDensity
      (fun u : ℝ => ENNReal.ofReal (1 / u))).restrict
      (Set.Ioc ((2 : ℝ) ^ k) ((2 : ℝ) ^ (k + 1))), by
    rw [restrict_withDensity measurableSet_Ioc]
    apply isFiniteMeasure_withDensity
    apply ne_of_lt
    calc
      (∫⁻ u, ENNReal.ofReal (1 / u)
          ∂((volume.restrict (Set.Ioc (0 : ℝ) ζ)).restrict
            (Set.Ioc ((2 : ℝ) ^ k) ((2 : ℝ) ^ (k + 1)))))
        ≤ ∫⁻ _u, ENNReal.ofReal (1 / (2 : ℝ) ^ k)
            ∂((volume.restrict (Set.Ioc (0 : ℝ) ζ)).restrict
              (Set.Ioc ((2 : ℝ) ^ k) ((2 : ℝ) ^ (k + 1)))) := by
          apply lintegral_mono_ae
          filter_upwards [ae_restrict_mem measurableSet_Ioc] with u hu
          exact ENNReal.ofReal_le_ofReal
            (one_div_le_one_div_of_le (zpow_pos (by norm_num) k) hu.1.le)
      _ < ∞ := by
        rw [lintegral_const]
        exact ENNReal.mul_lt_top ENNReal.ofReal_lt_top (measure_lt_top _ _)⟩

/--
Sum a doubly infinite family of fragment measures when the resulting measure has finite mass;
return the zero measure otherwise. The fallback makes this a total function into finite
measures.
-/
noncomputable def finiteFragments (ω : ℤ → FiniteMeasure ℝ) : FiniteMeasure ℝ := by
  classical
  exact if h : IsFiniteMeasure (Measure.sum (fun k : ℤ => (ω k : Measure ℝ))) then
      ⟨Measure.sum (fun k : ℤ => (ω k : Measure ℝ)), h⟩
    else 0

/-- For positive `ζ`, the probability law of the finite weighted fragment measure.
Finite total mass does not mean finitely many fragments. The paper's measure `ν_ζ`
is `exp(γ) * ζ` times this law. -/
noncomputable def fragmentLaw (ζ : ℝ) : Measure (FiniteMeasure ℝ) :=
  Measure.map finiteFragments
    (Measure.infinitePi (fun k : ℤ => finitePoissonLaw (cappedDyadicIntensity ζ k)))

/--
An outer-table row `(scale, rootBound, faceBound, budget)`. The scale is encoded in units of
`10⁻⁶`, the two component bounds in units of `10⁻¹⁸`, and the upward-rounded combined budget in
units of `10⁻¹²`; the component bounds apply after division by the reference value `23685317816
/ 10^24`.
-/
abbrev OuterBoundRow := ℕ × ℕ × ℕ × ℕ

/--
An inner-table row `(massBound, budget)`. The component bound, after division by the reference
value `23685317816 / 10^24`, is encoded in units of `10⁻¹⁸`; the upward-rounded weighted budget
is encoded in units of `10⁻¹²`.
-/
abbrev InnerBoundRow := ℕ × ℕ

/--
The 17 exact integer rows for the order-two outer-component bounds and their rounded budgets.
-/
def outerOrderTwoBounds : List OuterBoundRow :=
  [(961904, 11, 10, 1),
   (502424, 2285, 577, 1),
   (483341, 11432060, 2670744, 12),
   (547373, 3056104728, 915663654, 3346),
   (563915, 37877639997, 12045112668, 42720),
   (583181, 300901046806, 102336788484, 350961),
   (604629, 2682803914309, 980771899210, 3244207),
   (620671, 3338737765461, 1286194297547, 4144522),
   (629321, 7260461043003, 2875471614189, 9138326),
   (635211, 1211995036896, 489032601185, 1539747),
   (616326, 8286469691008, 3147682021553, 10214338),
   (593862, 4616001082128, 1627937050440, 5482540),
   (573977, 2353287968619, 775291485464, 2701470),
   (553178, 1146587714775, 350863740368, 1268537),
   (531463, 529511465762, 149562603056, 562833),
   (508862, 229315416929, 59379253693, 233381),
   (459016, 631278927, 133008010, 580)]

/--
The 35 exact integer rows for the order-`5 / 2` outer-component bounds and their rounded
budgets.
-/
def outerOrderFiveHalvesBounds : List OuterBoundRow :=
  [(7266522, 27, 1426, 1),
   (1241454497, 1, 821, 1),
   (1208324400, 1, 1392, 1),
   (1152630107, 1, 1765, 1),
   (1126190783, 1, 3334, 1),
   (1096246679, 1, 5753, 1),
   (1058983690, 1, 10303, 1),
   (967816560, 1, 18815, 1),
   (867471653, 1, 2089, 1),
   (603785822, 1, 11427, 1),
   (32188902, 16, 16011, 1),
   (1308239, 14362, 24579, 1),
   (386321, 7065761, 1054524, 6),
   (373849, 17914115, 2503735, 14),
   (377891, 260216687, 37159538, 197),
   (385136, 3305952377, 490372043, 2547),
   (395013, 38054077523, 5937779759, 30064),
   (405835, 352112119115, 57993623042, 285799),
   (419505, 3006707964277, 529135146833, 2522662),
   (432001, 19352692647427, 3611707956032, 16720799),
   (445139, 14498518468563, 2872865686933, 12907719),
   (457321, 28197429960534, 5897287451435, 25790569),
   (525975, 57148020076132, 15810035599715, 60116961),
   (518733, 69886316496332, 18805329967080, 72504766),
   (515168, 69366993102523, 18409874222209, 71471327),
   (512357, 62684551010344, 16455348517458, 64233828),
   (509770, 53862830801099, 13997130877252, 54915393),
   (507320, 44981355032435, 11577030541299, 45639918),
   (504951, 36911787941323, 9411611503675, 37277308),
   (502604, 29975466544992, 7572139370727, 30131606),
   (503256, 50573740961589, 12808689167903, 50903176),
   (498048, 32438336646873, 8046407139897, 32311736),
   (492222, 20308616081603, 4920425453752, 19992702),
   (485810, 12358345921158, 2916712121993, 12007621),
   (433769, 15056954296612, 2833062492447, 13062511)]

/--
The seven exact rows for order-two inner components of the base region, recording integral
bounds and rounded weighted budgets.
-/
def innerBaseOrderTwoBounds : List InnerBoundRow :=
  [(25777, 1), (1511410893, 14), (18120016651, 161),
   (903601038105, 8027), (425243194887, 3778),
   (4871216699917, 43272), (23946432, 1)]

/--
The ten exact rows for order-`5 / 2` inner components of the base region, recording integral
bounds and rounded weighted budgets.
-/
def innerBaseOrderFiveHalvesBounds : List InnerBoundRow :=
  [(1, 1), (3229104, 1), (29825526, 1), (77797373079, 692),
   (131978724894, 1173), (292684783730, 2600), (5548294545493, 49286),
   (30283518217418, 269010), (12009121688668, 106678), (686922192553, 6102)]

/--
The eleven exact rows for order-two inner components of the enlarged region, recording integral
bounds and rounded weighted budgets.
-/
def innerEnlargedOrderTwoBounds : List InnerBoundRow :=
  [(467789, 1), (381747797, 383), (386210860, 387),
   (99885644276, 99970), (247732013063, 247941), (381057139991, 381379),
   (266162792752, 266388), (337097314828, 337382), (34427294106, 34457),
   (36820947233, 36852), (18106118, 19)]

/--
The seventeen exact rows for order-`5 / 2` inner components of the enlarged region, recording
integral bounds and rounded weighted budgets.
-/
def innerEnlargedOrderFiveHalvesBounds : List InnerBoundRow :=
  [(2, 1), (107126908277, 107218), (1, 1), (61, 1), (137, 1),
   (177471603, 178), (327802576, 329), (50667881720, 50711),
   (143104919759, 143226), (1323952422879, 1325069), (697854132745, 698443),
   (4234127556194, 4237698), (11632061739670, 11641870),
   (3641610451935, 3644681), (6136054632765, 6141229),
   (3690866567521, 3693979), (737132501820, 737755)]

section
open Set
/--
The eleven multisets of exponents specifying the angular power-sum monomials in the trial
function. The empty multiset gives the constant monomial.
-/
def trialAngularSignature : Fin 11 → Multiset ℕ :=
  ![0, {2}, {3}, {4}, {5}, {6}, {2, 2}, {2, 3}, {2, 4}, {3, 3}, {2, 2, 2}]

/--
The integer coefficient table for the eleven degree-at-most-six radial polynomials. Actual
coefficients are obtained by dividing every entry by `10^10`.
-/
def trialCoefficientInteger : Fin 11 → Fin 7 → ℤ :=
  ![![10000000000, -264598476112, 834262268474, -3540575351215,
      5377491111325, 116705356572254, 121730820431102],
    ![71070047507, 7222861788586, -48747932657986, 290976672545723,
      -1136422724027134, -2058910631434711, 1375878942948547],
    ![6457252424873, -61201446212885, 28811649792090, -2058803084231281,
      9970156747759406, 38278849934023144, 34806920812932737],
    ![-16779263512274, 128033707910825, 169290603857215, 7359669931312727,
      -35090795379920588, -120997133235510923, -141527585901304670],
    ![28114161526671, -276375633435566, -690482702304933, -15120456749385986,
      47650276584638031, 372137534144492224, 2191913505882230103],
    ![-21150553032771, 379875924448266, -929062247569514, -13967219843969236,
      168416050564605519, -248058724714138769, -4161797957833172083],
    ![-19004216224617, 136674974139652, -183344485344333, 1114879023072977,
      1119583327002910, -47568062965320963, 2537631525616777],
    ![31171802814567, -97428388152051, 526635309233054, 1222047580792220,
      15846796161434448, -165623953461271580, -2358019996221938729],
    ![-53602626608739, 329397902441121, 1613505134333316, 13893066541430270,
      -126262434123562668, 239934302929501943, -1506861482386002243],
    ![27653330903418, -290549334488305, -1847330641348475, 28351866831729468,
      -61505472221886320, -424266003419714347, 2585236507449911535],
    ![12374547113901, -244168600145684, 1603694896120437, -21603130476787649,
      -30285492734943698, 381987976419637874, 3605516061450295448]]

/--
The radial polynomial attached to angular signature `s`, with seven coefficients taken from the
exact integer table and scaled by `10⁻¹⁰`.
-/
noncomputable def trialRadialPolynomial (s : Fin 11) : Polynomial ℚ :=
  Polynomial.ofFn 7 (fun d : Fin 7 => (trialCoefficientInteger s d : ℚ) / 10000000000)

/--
The product of power sums `∏ e ∈ σ, ∑ i, t i ^ e`, retaining multiplicities in `σ`. The empty
signature evaluates to `1`.
-/
def angularMonomial {R : Type*} [CommSemiring R] {d : ℕ}
    (σ : Multiset ℕ) (t : Fin d → R) : R :=
  (σ.map (fun e => ∑ i : Fin d, t i ^ e)).prod

end

/-- The rational mesh width `(2742997 / 2624989) / 98304` used to discretize fragment masses. -/
def trialMesh : ℚ := (2742997 / 2624989) / 98304

/-- The largest allowed fragment location, equal to `68225` mesh widths. -/
def trialLargestCap : ℚ := 68225 * trialMesh

/--
The physical fragment measure at the largest cap, obtained by scaling the fragment probability
law by `exp(γ)` times that cap.
-/
noncomputable def trialPhysicalMeasure : Measure (FiniteMeasure ℝ) :=
  ENNReal.ofReal (Real.exp Real.eulerMascheroniConstant * (trialLargestCap : ℝ)) •
    fragmentLaw (trialLargestCap : ℝ)

/--
The natural-number floor of a fragment measure's total mass divided by the mesh width. It
indexes the left-closed mesh cell containing the mass.
-/
noncomputable def trialCellIndex (X : FiniteMeasure ℝ) : ℕ :=
  ⌊(X.mass : ℝ) / (trialMesh : ℝ)⌋₊

/-- The rational midpoint `(j + 1 / 2) * trialMesh` of mesh cell `j`. -/
def trialCellMidpoint (j : ℕ) : ℚ := ((j : ℚ) + 1 / 2) * trialMesh

/--
The two-pole rational profile with weights `21 / 200` and `179 / 200`, used multiplicatively in
the trial function. Division follows the ambient field's totalized convention.
-/
def trialProfile {R : Type*} [Field R] (t : R) : R :=
  (21 / 200) / (1 + t / 100) + (179 / 200) / (1 + (907 / 5) * t)

/-- The exact rational trial-profile value at the midpoint of mesh cell `j`. -/
def trialProfileValue (j : ℕ) : ℚ :=
  trialProfile (trialCellMidpoint j)

def trialProfileNormalizer : ℚ :=
  ∑ j ∈ Finset.range 98264, trialProfileValue j ^ 2

/--
The indicator of the admissible 40-coordinate outer region: the summed cell index is at most
`98263`, and every fragment measure obeys the radial band's location cap.
-/
noncomputable def trialOuterMask (X : Fin 40 → FiniteMeasure ℝ) : ℝ := by
  classical
  exact
    let r : ℕ := ∑ i : Fin 40, trialCellIndex (X i)
    let cap : ℕ := if r ≤ 89196 then 68225 else if r ≤ 95598 then 49152 else 46580
    if r ≤ 98263 ∧
        ∀ i : Fin 40,
          (X i : Measure ℝ) (Set.Ioi ((cap : ℝ) * (trialMesh : ℝ))) = 0
    then 1 else 0

/--
The indicator of the base 39-coordinate region, with summed cell index at most `89524` and the
corresponding piecewise fragment-location cap.
-/
noncomputable def trialBaseMask (Y : Fin 39 → FiniteMeasure ℝ) : ℝ := by
  classical
  exact
    let r : ℕ := ∑ i : Fin 39, trialCellIndex (Y i)
    let cap : ℕ := if r ≤ 84930 then 68225 else if r ≤ 87194 then 44781 else 35265
    if r ≤ 89524 ∧
        ∀ i : Fin 39,
          (Y i : Measure ℝ) (Set.Ioi ((cap : ℝ) * (trialMesh : ℝ))) = 0
    then 1 else 0

/--
The indicator of the enlarged 39-coordinate region, with summed cell index at most `89914` and
its piecewise fragment-location cap.
-/
noncomputable def trialEnlargedMask (Y : Fin 39 → FiniteMeasure ℝ) : ℝ := by
  classical
  exact
    let r : ℕ := ∑ i : Fin 39, trialCellIndex (Y i)
    let cap : ℕ := if r ≤ 85161 then 68225 else if r ≤ 87249 then 44976 else 35419
    if r ≤ 89914 ∧
        ∀ i : Fin 39,
          (Y i : Measure ℝ) (Set.Ioi ((cap : ℝ) * (trialMesh : ℝ))) = 0
    then 1 else 0

/--
The indicator of the full 39-coordinate region: summed cell index at most `98263` and no
fragment mass above the largest cap.
-/
noncomputable def trialFullMask (Y : Fin 39 → FiniteMeasure ℝ) : ℝ := by
  classical
  exact
    if (∑ i : Fin 39, trialCellIndex (Y i)) ≤ 98263 ∧
        ∀ i : Fin 39,
          (Y i : Measure ℝ) (Set.Ioi (trialLargestCap : ℝ)) = 0
    then 1 else 0

/--
The masked trial expression: a product of one-variable profiles times eleven
radial-polynomial/angular-monomial terms. The radial polynomials are evaluated at `(∑ i, t i) -
9 / 10`, while the mask depends on the original fragment measures `X`.
-/
noncomputable def trialCore
    (X : Fin 40 → FiniteMeasure ℝ) (t : Fin 40 → ℝ) : ℝ :=
  trialOuterMask X * (∏ i : Fin 40, trialProfile (t i)) *
    ∑ s : Fin 11,
      (trialRadialPolynomial s).eval₂ (Rat.castHom ℝ) ((∑ i, t i) - 9 / 10) *
        angularMonomial (trialAngularSignature s) t

noncomputable def trialStepFunction (X : Fin 40 → FiniteMeasure ℝ) : ℝ :=
  trialCore X (fun i => (trialCellMidpoint (trialCellIndex (X i)) : ℝ))

noncomputable def trialMarginal
    (i : Fin 40) (Y : Fin 39 → FiniteMeasure ℝ) : ℝ :=
  ∫ X : FiniteMeasure ℝ, trialStepFunction (i.insertNth X Y) ∂trialPhysicalMeasure

/--
The fortieth power of the mesh-weighted one-dimensional squared-profile sum, used to normalize
all trial integrals.
-/
noncomputable def trialPhysicalNormalizer : ℝ :=
  ((trialMesh : ℝ) * (trialProfileNormalizer : ℝ)) ^ 40

/--
The normalized squared `L²` integral of the 40-coordinate step trial function under the product
physical measure.
-/
noncomputable def trialIH : ℝ :=
  (∫ X : Fin 40 → FiniteMeasure ℝ, trialStepFunction X ^ 2
    ∂Measure.pi (fun _ : Fin 40 => trialPhysicalMeasure)) / trialPhysicalNormalizer

/--
The normalized sum of squared coordinate marginals integrated over the base 39-coordinate
region.
-/
noncomputable def trialJ0 : ℝ :=
  (∑ i : Fin 40,
    ∫ Y : Fin 39 → FiniteMeasure ℝ,
      trialBaseMask Y * trialMarginal i Y ^ 2
      ∂Measure.pi (fun _ : Fin 39 => trialPhysicalMeasure)) / trialPhysicalNormalizer

/--
The normalized sum of squared coordinate marginals on the enlarged region outside the base
region.
-/
noncomputable def trialJPlus : ℝ :=
  (∑ i : Fin 40,
    ∫ Y : Fin 39 → FiniteMeasure ℝ,
      trialEnlargedMask Y * (1 - trialBaseMask Y) * trialMarginal i Y ^ 2
      ∂Measure.pi (fun _ : Fin 39 => trialPhysicalMeasure)) / trialPhysicalNormalizer

/--
The normalized sum of squared coordinate marginals on the full region outside the enlarged
region.
-/
noncomputable def trialJTail : ℝ :=
  (∑ i : Fin 40,
    ∫ Y : Fin 39 → FiniteMeasure ℝ,
      trialFullMask Y * (1 - trialEnlargedMask Y) * trialMarginal i Y ^ 2
      ∂Measure.pi (fun _ : Fin 39 => trialPhysicalMeasure)) / trialPhysicalNormalizer

/--
The signed trial marginal functional combining the base, enlargement, and tail contributions
with the specified exact rational coefficients.
-/
noncomputable def trialJLambdaH : ℝ :=
  trialJ0 +
    ((2479900401 / 2500000000 : ℝ) + (-843183 / 1000000000 : ℝ)) * trialJPlus +
      (-843183 / 1000000000 : ℝ) * trialJTail

/--
Exact rational geometry for one source row: its order, radial band, activation level, outer and
inner core radii, and their thresholds.
-/
structure PhysicalSourceRowData where
  /--
  Dense-divisibility order required by this source row; the canonical rows use orders `1`, `2`,
  and `3`.
  -/
  order : ℕ
  /--
  Exclusive lower endpoint of the row's modulus-size band in logarithmic exponent coordinates.
  -/
  lowerBand : ℚ
  /--
  Inclusive upper endpoint of the row's modulus-size band in logarithmic exponent coordinates.
  -/
  upperBand : ℚ
  /--
  Prime-factor exponent cutoff `ξ`, also determining the dense-divisibility scale `R^ξ`;
  activation requires an exponent strictly greater than `ξ`.
  -/
  activation : ℚ
  /--
  Outer total-mass cutoff at or below which no ownership constraint is needed; canonically the
  lower band endpoint minus the inner support radius.
  -/
  outerCore : ℚ
  /--
  Inner total-mass cutoff at or below which no ownership constraint is needed; canonically the
  lower band endpoint minus the outer support radius.
  -/
  innerCore : ℚ
  /--
  Upper budget for outer-owned mass; canonical rows add their order-dependent increment to
  `outerCore`.
  -/
  outerThreshold : ℚ
  /--
  Upper budget for inner-owned mass; canonical rows add their order-dependent increment to
  `innerCore`.
  -/
  innerThreshold : ℚ

/-- The fixed rational density parameter `262499 / 1000000` used in source-row geometry. -/
def physicalSourceRho : ℚ := 262499 / 1000000

/-- The outer radial cutoff, equal to `98304` mesh widths. -/
def physicalSourceOuterRadius : ℚ := 98304 * trialMesh

/-- The inner radial cutoff for the base (`ν = 0`) or enlarged (`ν = 1`) source family. -/
def physicalSourceInnerRadius (ν : Fin 2) : ℚ :=
  if ν = 0 then 2 - 3 / 1000 - physicalSourceOuterRadius else 2510000 / 2624989

/--
The positive radial advance `10⁻⁷ / physicalSourceRho` separating source thresholds from the
cutoff radii.
-/
def physicalSourceAdvance : ℚ := (1 / 10000000) / physicalSourceRho

/--
Assign source rows to orders one, two, and three using the index bands below `12`, from `12` to
`23`, and from `24` onward.
-/
def physicalSourceOrder (t : ℕ) : ℕ :=
  if t < 12 then 1 else if t < 24 then 2 else 3

/--
The rational intercept and slope governing the source-row activation inequality, selected by
source family and row order.
-/
def physicalSourceAffine (ν : Fin 2) (t : ℕ) : ℚ × ℚ :=
  let σ : ℚ :=
    if ν = 0 then 100001 / 1000000 else 1 / 2 - 40481 / 100000 + 1 / 10000000000
  if physicalSourceOrder t = 1 then ((1 - 5 * σ) / 15, 18 / 5)
  else if physicalSourceOrder t = 2 then ((1 - 4 * σ) / 16, 7 / 2)
  else if ν = 0 then (3 / 80, 3) else ((1 - 2 * σ) / 20, 16 / 5)

/--
The recursively advanced rational source parameter, starting at zero and capped at the
family-specific terminal value. Each step uses the row's affine bound with explicit safety
margins.
-/
def physicalSourceOmegaPrefix (ν : Fin 2) : ℕ → ℚ :=
  Nat.rec 0 (fun t previous =>
    let Ω : ℚ := if ν = 0 then 12499 / 1000000 else 253 / 20000
    let ε : ℚ := if ν = 0 then 1 / 1000000 else 1 / 10000000
    let E : ℚ := physicalSourceRho *
      (physicalSourceOuterRadius + physicalSourceInnerRadius ν) - 1 / 2
    let cs := physicalSourceAffine ν t
    if previous = Ω then Ω else
      min Ω ((cs.1 - ε - E + 2 * previous - 1 / 10000000) / cs.2))

/--
Construct the exact row geometry from two successive source parameters. Orders one and two use
the activation directly as the threshold increment; order three uses the half-adjusted
increment.
-/
def physicalSourceRow (ν : Fin 2) (t : ℕ) : PhysicalSourceRowData :=
  let cs := physicalSourceAffine ν t
  let ε : ℚ := if ν = 0 then 1 / 1000000 else 1 / 10000000
  let B : ℚ := (1 / 2 + 2 * physicalSourceOmegaPrefix ν t) / physicalSourceRho
  let Bplus : ℚ :=
    (1 / 2 + 2 * physicalSourceOmegaPrefix ν (t + 1)) / physicalSourceRho
  let ξ : ℚ :=
    (cs.1 - cs.2 * physicalSourceOmegaPrefix ν (t + 1) - ε) / physicalSourceRho
  let a : ℚ := B - physicalSourceInnerRadius ν
  let b : ℚ := B - physicalSourceOuterRadius
  let η : ℚ := if physicalSourceOrder t ≤ 2 then ξ else
    (ξ + physicalSourceOuterRadius + physicalSourceInnerRadius ν - B) / 2
  { order := physicalSourceOrder t
    lowerBand := B
    upperBand := Bplus
    activation := ξ
    outerCore := a
    innerCore := b
    outerThreshold := a + η
    innerThreshold := b + η }

/-- In both TeX documents, `cap` is the group cap `z_G` and `split` is `p_G`. -/
structure PhysicalSourceGroupData where
  /--
  Number of fragment-measure coordinates; canonical outer and inner groups use `40` and `39`.
  -/
  dimension : ℕ
  /--
  Effective covering order `μ_G`; canonical groups use `2` or `5 / 2`, distinct from a row's
  dense-divisibility order.
  -/
  order : ℚ
  /--
  Lower fragment-size endpoint of the low-fragment partition; canonical groups choose it no
  larger than their assigned rows' activation levels.
  -/
  activation : ℚ
  /--
  Budget `T_G` exceeded in the covering test `tailMass + (order - 1) * p > T_G`, where the tail
  includes fragments of size at least `p`.
  -/
  threshold : ℚ
  /--
  Exclusive lower endpoint of the group's total-fragment-mass range, before component-specific
  clipping and mesh-cell enlargement.
  -/
  lowerRadius : ℚ
  /--
  Inclusive upper endpoint of the group's total-fragment-mass range, used to bound its radial
  cell indices.
  -/
  upperRadius : ℚ
  /-- The group cap `z_G` on individual fragment sizes, not on their total mass. -/
  cap : ℚ
  /--
  The splitting point `p_G` ending the low-fragment partition; the triple-count component counts
  fragments strictly above it.
  -/
  split : ℚ

/--
The six covering groups: two outer groups, two base inner groups, and two enlarged inner groups,
each pair having orders `2` and `5 / 2`.
-/
def physicalSourceGroup (g : Fin 6) : PhysicalSourceGroupData :=
  let S := physicalSourceOuterRadius
  let T0 := physicalSourceInnerRadius 0
  let T1 := physicalSourceInnerRadius 1
  let e := physicalSourceAdvance
  ![{ dimension := 40, order := 2,
      activation := (physicalSourceRow 0 23).activation, threshold := S + e,
      lowerRadius := (physicalSourceRow 1 0).outerCore,
      upperRadius := (physicalSourceRow 1 24).outerCore,
      cap := 49152 * trialMesh, split := 24576 * trialMesh },
    { dimension := 40, order := 5 / 2,
      activation := (physicalSourceRow 1 38).activation, threshold := S + e / 2,
      lowerRadius := (physicalSourceRow 1 24).outerCore,
      upperRadius := 98303 * trialMesh,
      cap := 46580 * trialMesh, split := 19660 * trialMesh },
    { dimension := 39, order := 2,
      activation := (physicalSourceRow 0 23).activation, threshold := T0 + e,
      lowerRadius := (physicalSourceRow 0 12).innerCore,
      upperRadius := (physicalSourceRow 0 24).innerCore,
      cap := 44781 * trialMesh, split := 22390 * trialMesh },
    { dimension := 39, order := 5 / 2,
      activation := (physicalSourceRow 0 27).activation, threshold := T0 + e / 2,
      lowerRadius := (physicalSourceRow 0 24).innerCore,
      upperRadius := 89563 * trialMesh,
      cap := 35265 * trialMesh, split := 17912 * trialMesh },
    { dimension := 39, order := 2,
      activation := (physicalSourceRow 1 23).activation, threshold := T1 + e,
      lowerRadius := (physicalSourceRow 1 12).innerCore,
      upperRadius := (physicalSourceRow 1 24).innerCore,
      cap := 44976 * trialMesh, split := 22488 * trialMesh },
    { dimension := 39, order := 5 / 2,
      activation := (physicalSourceRow 1 38).activation, threshold := T1 + e / 2,
      lowerRadius := (physicalSourceRow 1 24).innerCore,
      upperRadius := 89953 * trialMesh,
      cap := 35419 * trialMesh, split := 17990 * trialMesh }] g

/-- The finite set of source-family and row-index pairs assigned to covering group `g`. -/
def physicalSourceRows (g : Fin 6) : Finset (Fin 2 × ℕ) :=
  ![(Finset.range 24).biUnion (fun t => {(0, t), (1, t)}),
    (Finset.Icc 24 27).image (fun t => (0, t)) ∪
      (Finset.Icc 24 38).image (fun t => (1, t)),
    (Finset.Icc 12 23).image (fun t => (0, t)),
    (Finset.Icc 24 27).image (fun t => (0, t)),
    (Finset.Icc 12 23).image (fun t => (1, t)),
    (Finset.Icc 24 38).image (fun t => (1, t))] g

/--
The exact rational endpoints partitioning the low-fragment part of group `g`, from its
activation level to its splitting point.
-/
def physicalSourceLowBoundaries (g : Fin 6) : List ℚ :=
  let ξ := (physicalSourceGroup g).activation
  let p := (physicalSourceGroup g).split
  let a : ℕ → ℚ := fun j => (1 / 20) * (6 / 5) ^ j
  ![[ξ, (3 / 2) * ξ, a 0, a 4, a 5, a 6, a 7, a 8, (a 8 + a 9) / 2, a 9, p],
    [ξ, 2 * ξ, 4 * ξ, 8 * ξ, 16 * ξ, 32 * ξ, 64 * ξ, 128 * ξ,
      256 * ξ, 1 / 100, 3 / 200, 9 / 400, 27 / 800, a 0, a 1, a 2,
      a 3, a 4, a 5, a 6, a 7, (a 7 + p) / 2, p],
    [ξ, a 0, a 4, a 6, a 8, p],
    [ξ, 2 * ξ, 1 / 100, 27 / 800, a 3, a 5, a 6, p],
    [ξ, a 1, a 4, a 5, a 7, a 8, p],
    [ξ, 2 * ξ, 16 * ξ, 64 * ξ, 256 * ξ, 9 / 400,
      a 1, a 3, a 5, a 6, a 7, p]] g

/--
The rational subdivision fractions used to partition the rank component interval between its
lower endpoint and the group cap.
-/
def physicalSourceRankFractions (g : Fin 6) : List ℚ :=
  ![[0, 1 / 6, 1 / 3, 1 / 2, 2 / 3, 5 / 6, 1],
    [0, 1 / 16, 1 / 8, 3 / 16, 1 / 4, 5 / 16, 3 / 8,
      7 / 16, 1 / 2, 5 / 8, 3 / 4, 7 / 8, 1],
    [0, 1],
    [0, 1 / 2, 1],
    [0, 1 / 6, 1 / 2, 2 / 3, 1],
    [0, 1 / 8, 3 / 8, 1 / 2, 3 / 4, 1]] g

/-- The number of consecutive low-fragment intervals, one less than the boundary-list length. -/
def physicalSourceLowCount (g : Fin 6) : ℕ := (physicalSourceLowBoundaries g).length - 1

/--
The number of consecutive rank intervals, one less than the subdivision-fraction list length.
-/
def physicalSourceRankCount (g : Fin 6) : ℕ := (physicalSourceRankFractions g).length - 1

/--
The total number of covering components: all low intervals, all rank intervals, and one
triple-count component.
-/
def physicalSourceRowCount (g : Fin 6) : ℕ :=
  physicalSourceLowCount g + physicalSourceRankCount g + 1

/--
Encode a component as `0` for low-fragment, `1` for rank, or `2` for triple-count. Indices
beyond the declared row count also receive `2` and are rejected by the radial mask.
-/
def physicalSourceComponentKind (g : Fin 6) (j : ℕ) : ℕ :=
  if j < physicalSourceLowCount g then 0
  else if j < physicalSourceLowCount g + physicalSourceRankCount g then 1 else 2

/--
The rational endpoints of the chosen component: consecutive low boundaries, affinely rescaled
rank fractions, or the split-to-cap interval for the triple-count component.
-/
def physicalSourceComponentEndpoints (g : Fin 6) (j : ℕ) : ℚ × ℚ :=
  let G := physicalSourceGroup g
  if physicalSourceComponentKind g j = 0 then
    ((physicalSourceLowBoundaries g).getD j 0,
      (physicalSourceLowBoundaries g).getD (j + 1) 0)
  else if physicalSourceComponentKind g j = 1 then
    let k := j - physicalSourceLowCount g
    let q0 := G.threshold / (G.order + 1)
    (q0 + (physicalSourceRankFractions g).getD k 0 * (G.cap - q0),
      q0 + (physicalSourceRankFractions g).getD (k + 1) 0 * (G.cap - q0))
  else (G.split, G.cap)

/--
The exponential tilt for a low-fragment component, rounded upward from `7 / upperEndpoint` or `9
/ upperEndpoint`, with the specified exceptional value `120`. Non-low components have zero tilt.
-/
def physicalSourceTheta (g : Fin 6) (j : ℕ) : ℚ :=
  if physicalSourceComponentKind g j = 0 then
    if g = 0 ∧ j = 2 then 120 else
      let numerator : ℚ := if g = 5 then 9 else 7
      ((⌈numerator / (physicalSourceComponentEndpoints g j).2⌉ : ℤ) : ℚ)
  else 0

/--
The lower radial clipping level obtained from eligible source rows activated below `u`,
including rows absorbed from the preceding group where prescribed. It is absent when no row is
eligible; otherwise it is the smallest row bound, truncated below by the group's lower radius.
-/
def physicalSourceLowClipping (g : Fin 6) (u : ℚ) : Option ℚ :=
  let G := physicalSourceGroup g
  let absorbed : Finset (Fin 2 × ℕ) :=
    if g = 1 then physicalSourceRows 0
    else if g = 3 then physicalSourceRows 2
    else if g = 5 then physicalSourceRows 4 else ∅
  let eligible := (physicalSourceRows g ∪ absorbed).filter
    (fun row => (physicalSourceRow row.1 row.2).activation < u)
  let values : Finset ℚ := eligible.image (fun row =>
    let R := physicalSourceRow row.1 row.2
    let core := if g.val < 2 then R.outerCore else R.innerCore
    let threshold := if g.val < 2 then R.outerThreshold else R.innerThreshold
    let μ : ℚ := if R.order ≤ 2 then 2 else 5 / 2
    max core (threshold - (μ - 1) * u))
  if hvalues : values.Nonempty then some (max G.lowerRadius (values.min' hvalues)) else none

/--
The fragment-cap index aligned with radial cell sum `r`, using the outer, base-inner, or
enlarged-inner piecewise schedule according to the group.
-/
def physicalSourceAlignedCapIndex (g : Fin 6) (r : ℕ) : ℕ :=
  if g.val < 2 then
    if r ≤ 89196 then 68225 else if r ≤ 95598 then 49152 else 46580
  else if g.val < 4 then
    if r ≤ 84930 then 68225 else if r ≤ 87194 then 44781 else 35265
  else
    if r ≤ 85161 then 68225 else if r ≤ 87249 then 44976 else 35419

/--
The indicator that a component exists and its radial cell sum satisfies the global cutoff and
clipped group bounds. The lower bound includes the dimension-dependent mesh-cell correction.
-/
def physicalSourceRadialMask (g : Fin 6) (j d r : ℕ) : ℝ :=
  let G := physicalSourceGroup g
  let top : ℕ := if g.val < 2 then 98263 else if g.val < 4 then 89524 else 89914
  let lower : Option ℚ := if physicalSourceComponentKind g j = 0 then
    physicalSourceLowClipping g (physicalSourceComponentEndpoints g j).2
    else some G.lowerRadius
  match lower with
  | none => 0
  | some c =>
    if j < physicalSourceRowCount g ∧ r ≤ top ∧
        (⌊c / trialMesh⌋ : ℤ) - (d : ℤ) + 1 ≤ (r : ℤ) ∧
        (r : ℤ) ≤ (⌊G.upperRadius / trialMesh⌋ : ℤ)
    then 1 else 0

/--
Sum the coordinate fragment measures on positive locations and divide their density by the
location. For weighted fragment atoms `u • δ_u`, this recovers the corresponding counting
measure.
-/
noncomputable def physicalSourceCountMeasure {d : ℕ}
    (X : Fin d → FiniteMeasure ℝ) : Measure ℝ :=
  ((∑ i : Fin d, (X i : Measure ℝ)).restrict (Set.Ioi (0 : ℝ))).withDensity
    (fun t : ℝ => ENNReal.ofReal t⁻¹)

/--
The nonnegative covering weight for one physical component, subject to radial and fragment-cap
masks. Low components use an exponentially tilted count, rank components integrate a rank
condition, and the final component counts triples above the splitting point.
-/
noncomputable def physicalSourceCover (g : Fin 6) (j : ℕ) {d : ℕ}
    (X : Fin d → FiniteMeasure ℝ) : ℝ := by
  classical
  exact
    let P := physicalSourceGroup g
    let e := physicalSourceComponentEndpoints g j
    let r : ℕ := ∑ i : Fin d, trialCellIndex (X i)
    let N := physicalSourceCountMeasure X
    let χ := physicalSourceRadialMask g j d r
    let cap : ℝ := (physicalSourceAlignedCapIndex g r : ℝ) * (trialMesh : ℝ)
    if ∀ i : Fin d, (X i : Measure ℝ) (Set.Ioi cap) = 0 then
      χ *
        (if physicalSourceComponentKind g j = 0 then
          N.real (Set.Ioc (e.1 : ℝ) (e.2 : ℝ)) *
            Real.exp ((physicalSourceTheta g j : ℝ) *
              ((∑ i : Fin d, ((X i).mass : ℝ)) +
                ((P.order : ℝ) - 1) * (e.2 : ℝ) - (P.threshold : ℝ) -
                ∑ i : Fin d, (X i : Measure ℝ).real (Set.Ioc (0 : ℝ) (e.1 : ℝ))))
        else if physicalSourceComponentKind g j = 1 then
          ∫ q : ℝ in Set.Ioc (e.1 : ℝ) (e.2 : ℝ),
            (if N (Set.Ioi q) = 0 ∧
                (2 : ℝ) ≤ N.real (Set.Ioc (((P.threshold : ℝ) - q) / (P.order : ℝ)) q)
              then (1 : ℝ) else 0) ∂N
        else
          (Nat.choose ⌊N.real (Set.Ioi (P.split : ℝ))⌋₊ 3 : ℝ))
    else 0

/--
The absolute-coefficient envelope on a 39-coordinate face: `1` on the base region, the larger
enlargement/tail coefficient magnitude on the enlarged region, and the tail coefficient
magnitude elsewhere.
-/
noncomputable def physicalSourceFaceWeight
    (Y : Fin 39 → FiniteMeasure ℝ) : ℝ := by
  classical
  exact
    if trialBaseMask Y = 1 then 1
    else if trialEnlargedMask Y = 1 then
      max |(2479900401 / 2500000000 : ℝ) + (-843183 / 1000000000 : ℝ)|
        |(-843183 / 1000000000 : ℝ)|
    else |(-843183 / 1000000000 : ℝ)|

/--
The normalized outer-component integral of the squared trial function, summed over all 40 faces
and weighted by the covering function and face-coefficient envelope.
-/
noncomputable def physicalSourceOuterRoot (g : Fin 6) (j : ℕ) : ℝ :=
  (∑ i : Fin 40,
    ∫ X : Fin 40 → FiniteMeasure ℝ,
      physicalSourceCover g j X * physicalSourceFaceWeight (i.removeNth X) *
        trialStepFunction X ^ 2
      ∂Measure.pi (fun _ : Fin 40 => trialPhysicalMeasure)) / trialPhysicalNormalizer

/--
The normalized outer-component integral of the squared face marginal, summed over all 40 faces
with the covering function and face-coefficient envelope.
-/
noncomputable def physicalSourceOuterFace (g : Fin 6) (j : ℕ) : ℝ :=
  (∑ i : Fin 40,
    ∫ X : Fin 40 → FiniteMeasure ℝ,
      physicalSourceCover g j X * physicalSourceFaceWeight (i.removeNth X) *
        trialMarginal i (i.removeNth X) ^ 2
      ∂Measure.pi (fun _ : Fin 40 => trialPhysicalMeasure)) / trialPhysicalNormalizer

/--
The normalized covering-weighted squared-marginal integral for an inner component, summed over
coordinates. Groups below `4` use the base mask; the remaining groups use the enlarged mask.
-/
noncomputable def physicalSourceInnerMass (g : Fin 6) (j : ℕ) : ℝ :=
  (∑ i : Fin 40,
    ∫ Y : Fin 39 → FiniteMeasure ℝ,
      (if g.val < 4 then trialBaseMask Y else trialEnlargedMask Y) *
        physicalSourceCover g j Y * trialMarginal i Y ^ 2
      ∂Measure.pi (fun _ : Fin 39 => trialPhysicalMeasure)) / trialPhysicalNormalizer

end PrimeGap186

axiom PrimeGap186.physical_integral_bounds :
  (∀ j : Fin PrimeGap186.outerOrderTwoBounds.length,
    PrimeGap186.physicalSourceOuterRoot 0 j.val /
        ((23685317816 : ℝ) / (10 : ℝ) ^ 24) ≤
      ((PrimeGap186.outerOrderTwoBounds.get j).2.1 : ℝ) / (10 : ℝ) ^ 18 ∧
    PrimeGap186.physicalSourceOuterFace 0 j.val /
        ((23685317816 : ℝ) / (10 : ℝ) ^ 24) ≤
      ((PrimeGap186.outerOrderTwoBounds.get j).2.2.1 : ℝ) / (10 : ℝ) ^ 18) ∧
  (∀ j : Fin PrimeGap186.outerOrderFiveHalvesBounds.length,
    PrimeGap186.physicalSourceOuterRoot 1 j.val /
        ((23685317816 : ℝ) / (10 : ℝ) ^ 24) ≤
      ((PrimeGap186.outerOrderFiveHalvesBounds.get j).2.1 : ℝ) / (10 : ℝ) ^ 18 ∧
    PrimeGap186.physicalSourceOuterFace 1 j.val /
        ((23685317816 : ℝ) / (10 : ℝ) ^ 24) ≤
      ((PrimeGap186.outerOrderFiveHalvesBounds.get j).2.2.1 : ℝ) / (10 : ℝ) ^ 18) ∧
  (∀ j : Fin PrimeGap186.innerBaseOrderTwoBounds.length,
    PrimeGap186.physicalSourceInnerMass 2 j.val /
        ((23685317816 : ℝ) / (10 : ℝ) ^ 24) ≤
      ((PrimeGap186.innerBaseOrderTwoBounds.get j).1 : ℝ) / (10 : ℝ) ^ 18) ∧
  (∀ j : Fin PrimeGap186.innerBaseOrderFiveHalvesBounds.length,
    PrimeGap186.physicalSourceInnerMass 3 j.val /
        ((23685317816 : ℝ) / (10 : ℝ) ^ 24) ≤
      ((PrimeGap186.innerBaseOrderFiveHalvesBounds.get j).1 : ℝ) / (10 : ℝ) ^ 18) ∧
  (∀ j : Fin PrimeGap186.innerEnlargedOrderTwoBounds.length,
    PrimeGap186.physicalSourceInnerMass 4 j.val /
        ((23685317816 : ℝ) / (10 : ℝ) ^ 24) ≤
      ((PrimeGap186.innerEnlargedOrderTwoBounds.get j).1 : ℝ) / (10 : ℝ) ^ 18) ∧
  (∀ j : Fin PrimeGap186.innerEnlargedOrderFiveHalvesBounds.length,
    PrimeGap186.physicalSourceInnerMass 5 j.val /
        ((23685317816 : ℝ) / (10 : ℝ) ^ 24) ≤
      ((PrimeGap186.innerEnlargedOrderFiveHalvesBounds.get j).1 : ℝ) / (10 : ℝ) ^ 18) ∧
  (23685317816 : ℝ) / (10 : ℝ) ^ 24 ≤ PrimeGap186.trialIH ∧
  PrimeGap186.trialIH ≤ (23685317890 : ℝ) / (10 : ℝ) ^ 24 ∧
  (90248755123 : ℝ) / (10 : ℝ) ^ 24 ≤ PrimeGap186.trialJLambdaH

end

namespace PrimeGap186

/-- The forty shifts of diameter 186 in Equation (1.3) of the main paper, used in the proof of
Corollary 1.2. -/
def admissibleTuple : Finset ℕ :=
  {0, 2, 6, 12, 20, 26, 30, 32, 36, 42, 48, 50, 56, 60, 68, 72, 78, 86, 90, 92,
    98, 102, 110, 116, 120, 126, 132, 138, 140, 146, 152, 156, 158, 162,
    168, 170, 176, 180, 182, 186}

/-- The extended-real liminf of consecutive prime gaps; `Nat.nth Nat.Prime 0 = 2`. -/
noncomputable def primeGapLiminf : EReal :=
  Filter.liminf
    (fun n : ℕ =>
      (Nat.nth Nat.Prime (n + 1) : EReal) - (Nat.nth Nat.Prime n : EReal))
    Filter.atTop

/-- Theorem 1.1 of the main paper: every admissible integer 40-tuple has two-prime translates. -/
theorem dhl_40_2
    (H : Finset ℤ) (hcard : H.card = 40)
    (hadm : ∀ p : ℕ, p.Prime → ∃ a : ZMod p, ∀ h ∈ H, (h : ZMod p) ≠ a) :
    Set.Infinite {n : ℤ | 2 ≤ (H.filter (fun h => (n + h).toNat.Prime)).card} := by
  sorry

/-- Supporting conclusion in the proof of Corollary 1.2 for the explicit admissible tuple. -/
theorem infinite_two_prime_translates_admissibleTuple :
    Set.Infinite {n : ℕ |
      2 ≤ (admissibleTuple.filter (fun h => (n + h).Prime)).card} := by
  sorry

/-- Corollary 1.2 of the main paper: the lower limit of consecutive prime gaps is at most 186. -/
theorem primeGapLiminf_le_186 : primeGapLiminf ≤ (186 : EReal) := by
  sorry

end PrimeGap186

## fontes-t275/PrimeGaps186/comparator/main.json

{
  "challenge_module": "Challenge",
  "solution_module": "PrimeGaps186",
  "theorem_names": [
    "PrimeGap186.dhl_40_2",
    "PrimeGap186.infinite_two_prime_translates_admissibleTuple",
    "PrimeGap186.primeGapLiminf_le_186"
  ],
  "permitted_axioms": [
    "propext",
    "Quot.sound",
    "Classical.choice",
    "PrimeGap186.kloosterman3_bound",
    "PrimeGap186.kloosterman2_correlation_bound",
    "PrimeGap186.physical_integral_bounds"
  ],
  "enable_nanoda": true
}

## fontes-t275/LongGapsBetweenPrimes/README.md

# Improved Long Gaps Between Primes

This repository contains a Lean 4 formalization of the results presented in
[Improved Long Gaps Between Primes](https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/long_gaps.pdf) by OpenAI.

- [Read the paper](https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/long_gaps.pdf)
- [Read the abridged chain of thought](https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/long_gaps_abridged_cot.pdf)

## Main result

We prove that, for all sufficiently large $X$,

```math
G(X) \gg \frac{\log\,X\,(\log \; \log\,X)^2\,\log \; \log \; \log \; \log\,X}
             {(\log \; \log \; \log\,X)^2},
```

where $G(X)$ is the largest gap between consecutive primes not exceeding $X$.
Here, $\log$ denotes the natural logarithm and $\gg$ denotes a lower bound
up to a positive multiplicative constant independent of $X$.

## Building the formalization

The project uses Lean 4.33.0, mathlib, and Lake. With
[elan](https://github.com/leanprover/elan) installed, fetch the mathlib cache
and build the formalization with:

```sh
lake exe cache get
lake build
```

## Independent proof checking

Install `landrun`, `lean4export`, and `nanoda_bin`, and make them available on
`PATH`. Then, from the repository root:

```sh
lake exe cache get
lake exe comparator comparator.json
```

## fontes-t275/LongGapsBetweenPrimes/LICENSE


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

## fontes-t275/LongGapsBetweenPrimes/formalization.yaml

# yaml-language-server: $schema=https://raw.githubusercontent.com/mathlib-initiative/formalization.yaml/main/schema/formalization.schema.json

# formalization.yaml (v0.4): repo-root metadata for formalization projects.
version: "v0.4"

project:
  name: "LongGapsBetweenPrimes"
  description: >-
    A Lean 4 formalization of the long-gap lower bound for consecutive primes
    from Improved Long Gaps Between Primes. For all sufficiently large X, the
    largest prime gap below X is bounded below by a positive constant times
    log X (log log X)^2 log log log log X / (log log log X)^2.
  authors:
    - "OpenAI"
  license: "Apache-2.0"

sources:
  - title: "Improved Long Gaps Between Primes"
    authors:
      - "OpenAI"
    id: "https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/long_gaps.pdf"
    type: "article"
    location: "Theorem 1.1 and Proposition 1.2"
    relationship: "formalizes"
    author_endorsement: "participated"

classification:
  arxiv:
    - "math.NT"
  msc2020:
    - "11N05"

status:
  scope: "Full formalization of main results."
  sorry_count: 0
  sorry_in_definitions: 0
  axioms:
    - "propext"
    - "Classical.choice"
    - "Quot.sound"
  main_results:
    - declaration: "LongGapsBetweenPrimes.long_prime_gaps"
      file: "LongGapsBetweenPrimes.lean"
      sorry_count: 0
      axioms:
        - "propext"
        - "Classical.choice"
        - "Quot.sound"
      comparator_config: "comparator.json"
    - declaration: "LongGapsBetweenPrimes.long_gap_theorem"
      file: "LongGapsBetweenPrimes.lean"
      sorry_count: 0
      axioms:
        - "propext"
        - "Classical.choice"
        - "Quot.sound"
    - declaration: "LongGapsBetweenPrimes.short_translates"
      file: "LongGapsBetweenPrimes.lean"
      sorry_count: 0
      axioms:
        - "propext"
        - "Classical.choice"
        - "Quot.sound"

automation:
  methods:
    - method: "agent"
      models:
        - "GPT 6 Astra"
      framework: "Codex"
      cost:
        wall_time: "2 hours"
      prompting_notes: "Used /goal mode. No set_option allowed."
  notes: >-
    Following the initial autonomous pass, the formalization was refined
    through human-in-the-loop quality improvements.

review:
  status: "self-assessed"

alignment:
  namespace: "LongGapsBetweenPrimes"
  statements:
    - source: "Proposition 1.2"
      lean: "LongGapsBetweenPrimes.short_translates"
      module: "LongGapsBetweenPrimes"
      status: "proved"
    - source: "Theorem 1.1"
      lean: "LongGapsBetweenPrimes.long_gap_theorem"
      module: "LongGapsBetweenPrimes"
      status: "proved"
    - source: "Theorem 1.1 (indexed-prime Comparator form)"
      lean: "LongGapsBetweenPrimes.long_prime_gaps"
      module: "LongGapsBetweenPrimes"
      status: "proved"

acknowledgements: >-
  Thank you very much to the authors of Lean 4 and mathlib, as well as Lake,
  Comparator, lean4export, nanoda, and related tools.

## fontes-t275/LongGapsBetweenPrimes/Challenge.lean

import Mathlib

namespace LongGapsBetweenPrimes

/-- The reference statement for Comparator; the proof placeholder is intentional. -/
theorem long_prime_gaps :
    ∃ c X₀ : ℝ, 0 < c ∧ ∀ X : ℝ, X₀ ≤ X → ∃ n : ℕ,
      (Nat.nth Nat.Prime (n + 1) : ℝ) < X ∧
        c * (Real.log X * Real.log (Real.log X) ^ 2 *
          Real.log (Real.log (Real.log (Real.log X))) /
            Real.log (Real.log (Real.log X)) ^ 2) <
          (Nat.nth Nat.Prime (n + 1) : ℝ) - Nat.nth Nat.Prime n := by
  sorry

end LongGapsBetweenPrimes

## fontes-t275/LongGapsBetweenPrimes/comparator.json

{
  "challenge_module": "Challenge",
  "solution_module": "LongGapsBetweenPrimes",
  "theorem_names": [
    "LongGapsBetweenPrimes.long_prime_gaps"
  ],
  "permitted_axioms": [
    "propext",
    "Quot.sound",
    "Classical.choice"
  ],
  "enable_nanoda": true
}

## fontes-t275/ten-proofs/README.md

# Ten Advances in Mathematics and Theoretical Computer Science

This repository contains Lean 4 formalizations of the results presented in
[Ten advances in mathematics and theoretical computer science](https://openai.com/index/ten-advances-in-mathematics/) by OpenAI.

- [Read the paper](https://cdn.openai.com/pdf/ten-proofs-oai.pdf)
- [Read the reasoning walkthroughs](https://cdn.openai.com/pdf/reasoning-walkthroughs.pdf)

## The results

1. **High-dimensional sphere packing:** Improved asymptotic upper bounds on
   sphere-packing density, reaching the Cohn–Elkies threshold.
   ([`SpherePacking.lean`](SpherePacking.lean))
2. **Binary and spherical codes:** Exponentially stronger upper bounds for
   binary codes at every minimum distance, together with corresponding bounds
   for spherical codes. ([`MetricCodes.lean`](MetricCodes.lean))
3. **Non-sofic groups:** A construction of a non-sofic group, resolving whether
   every group admits finite permutation approximations.
   ([`NonSoficGroup.lean`](NonSoficGroup.lean))
4. **Connes’s rigidity conjecture:** A counterexample to the conjecture that
   certain groups are determined by their group von Neumann algebras.
   ([`ConnesRigidity.lean`](ConnesRigidity.lean))
5. **Arithmetic circuit complexity:** New lower bounds for computing the
   permanent with arithmetic circuits and formulas, including an
   $n^4 / \log n$ formula lower bound.
   ([`Permanent.lean`](Permanent.lean))
6. **Quantum parallel repetition:** Exponential parallel repetition for
   arbitrary finite, two-player quantum games.
   ([`QuantumParallelRepetition.lean`](QuantumParallelRepetition.lean))
7. **Closest vector problem:** Polynomial-factor hardness of approximation for
   the closest vector problem, with related consequences for decoding and
   lattice problems. ([`GapCVP.lean`](GapCVP.lean))
8. **Ehrhart’s volume conjecture:** The sharp maximum volume in every dimension
   for a convex body whose centroid is its only interior lattice point.
   ([`EhrhartVolumeInequality.lean`](EhrhartVolumeInequality.lean))
9. **Multicolor Ramsey numbers:** A superexponential lower bound for multicolor
   triangle Ramsey numbers, resolving Erdős problem 183.
   ([`MulticolorTriangleRamsey.lean`](MulticolorTriangleRamsey.lean))
10. **Extremal number conjectures:** Counterexamples to the compactness and
    degeneracy conjectures in extremal graph theory, resolving Erdős problems
    146 and 180.
    ([`CompactnessAndDegeneracy.lean`](CompactnessAndDegeneracy.lean))

## Building the formalizations

The project uses Lean 4.32.0, mathlib, and Lake. With
[elan](https://github.com/leanprover/elan) installed, fetch the mathlib cache
and build all ten formalizations with:

```sh
lake exe cache get
lake build All
```

To build an individual formalization, pass its module name to Lake:

```sh
lake build SpherePacking
```

## Independent proof checking

For instructions on checking the formalizations with Comparator, see the
[ComparatorChallenges README](ComparatorChallenges/README.md).

## fontes-t275/ten-proofs/LICENSE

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

## fontes-t275/ten-proofs/formalization.yaml

version: "v0.3"

project:
  name: "ten-proofs"
  authors:
    - "OpenAI"
  license: "Apache-2.0"

sources:
  - title: "Ten Advances in Mathematics and Theoretical Computer Science"
    authors:
      - "OpenAI"
    id: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf"
    publication_date: "2026-08-01"
    type: "paper"
    author_contacted: "yes"
    prior_work: |-
      https://github.com/thefundamentaltheor3m/Sphere-Packing-Lean
      https://github.com/math-inc/Sphere-Packing-Lean

status:
  scope: >-
    Lean formalizations spanning sphere packing, binary and spherical
    codes, permanent lower bounds, non-sofic groups, Connes rigidity, Ehrhart's
    volume inequality, quantum parallel repetition, closest-vector hardness,
    multicolor triangle Ramsey numbers, compactness, and degenerate graphs.
  sorry_count: 0
  sorry_in_definitions: 0
  axioms:
    - "propext"
    - "Classical.choice"
    - "Quot.sound"
  main_results:
    - name: "Sharp Cohn–Elkies sphere-packing asymptotics"
      declaration: "PackingBounds.sharpFullCohnElkiesManuscriptConclusions"
      file: "SpherePacking.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/A_SpherePacking.json"
    - name: "Strict improvement over the MRRW binary-code bound"
      declaration: "MetricCodes.Johnson.binaryRate_lt_mrrw"
      file: "MetricCodes.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/B_BinaryCodes.json"
    - name: "Strict hierarchy of improved spherical-code bounds"
      declaration: "MetricCodes.Spherical.HigherHierarchy.strict_hierarchy"
      file: "MetricCodes.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/B_SphericalCodes.json"
    - name: "Permanent lower bounds for formulas with division"
      declaration: "PermanentFormulaLowerBound.permanent_rational_formula_logarithmic_lower_bound"
      file: "Permanent.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/C_PermanentFormulaLowerBound.json"
    - name: "Existence of a finitely presented non-sofic group"
      declaration: "SoficGroups.SourceTopLevelCompressionFinal.exists_finitelyPresented_nonsofic_group"
      file: "NonSoficGroup.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/D_NonSoficGroup.json"
    - name: "Infinitely many nonisomorphic property-(T) groups with isomorphic factors"
      declaration: "ConnesRigidity.exists_infinite_pairwise_nonisomorphic_propertyT_icc_groups_with_isomorphic_factors"
      file: "ConnesRigidity.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/E_ConnesRigidity.json"
    - name: "Sharp Ehrhart volume inequality"
      declaration: "Ehrhart.Volume.ehrhart_volume_inequality_for_sets"
      file: "EhrhartVolumeInequality.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/F_EhrhartVolumeInequality.json"
    - name: "Uniform exponential quantum parallel repetition"
      declaration: "QuantumParallelRepetition.distributionUniformExponential"
      file: "QuantumParallelRepetition.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/G_QuantumParallelRepetition.json"
    - name: "Polynomial-factor NP-hardness of the closest vector problem"
      declaration: "GapCVP.Comparator.gapCVP400IsNPHard"
      file: "GapCVP.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/H_GapCVP.json"
    - name: "Explicit superexponential lower bound for multicolor triangle Ramsey numbers"
      declaration: "ErdosProblems.MulticolourTriangleRamsey.erdos_problem_183_explicit"
      file: "MulticolorTriangleRamsey.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/I_MulticolorTriangleRamsey.json"
    - name: "Quantitative counterexample to the Erdős–Simonovits compactness conjecture"
      declaration: "CompactnessConjecture.quantitativeCompactnessCounterexample"
      file: "CompactnessAndDegeneracy.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/J_CompactnessConjecture.json"
    - name: "Quantitative counterexample for two-degenerate bipartite graphs"
      declaration: "TwoDegenerateGraphs.twoDegenerateExtremalCounterexample"
      file: "CompactnessAndDegeneracy.lean"
      sorry_count: 0
      axioms: ["propext", "Classical.choice", "Quot.sound"]
      comparator_config: "ComparatorChallenges/J_TwoDegenerateGraphs.json"

automation:
  methods:
    - method: "agent"
      models:
        - "Astra (OpenAI)"
      framework: "Codex"
      cost:
        wall_time: "1 week"
  notes: "https://openai.com/index/ten-advances-in-mathematics/"

review:
  status: "agent-reviewed"

acknowledgements: "We thank the authors of the Sphere-Packing-Lean project."

## fontes-t275/ten-proofs/ComparatorChallenges/I_MulticolorTriangleRamsey.lean

import Mathlib

namespace ErdosProblems.MulticolourTriangleRamsey

open Filter Finset SimpleGraph
open scoped Topology

def TriangleFree {n k : ℕ}
    (C : SimpleGraph.TopEdgeLabeling (Fin n) (Fin k)) : Prop :=
  ∀ colour : Fin k, (C.labelGraph colour).CliqueFree 3

def ForcesMonochromaticTriangle (n k : ℕ) : Prop :=
  ∀ C : SimpleGraph.TopEdgeLabeling (Fin n) (Fin k), ¬ TriangleFree C

noncomputable def triangleRamseyNumber (k : ℕ) : ℕ :=
  sInf {n : ℕ | ForcesMonochromaticTriangle n k}

theorem erdos_183 :
    Filter.Tendsto
      (fun k : ℕ =>
        (triangleRamseyNumber k : ℝ) ^ ((1 : ℝ) / (k : ℝ)))
      atTop atTop := by
  sorry

theorem erdos_problem_183_explicit :
    (∀ k : ℕ, 2 ≤ k →
      (((1 : ℝ) / (6 * Real.exp 38)) *
        (k : ℝ) ^ ((1 : ℝ) / 3) / Real.log (k : ℝ)) ^ k ≤
          (triangleRamseyNumber k : ℝ)) ∧
      Filter.Tendsto
        (fun k : ℕ =>
          (triangleRamseyNumber k : ℝ) ^ ((1 : ℝ) / (k : ℝ)))
        atTop atTop := by
  sorry

theorem triangleRamseyNumber_log_sharp_coefficients :
    ∀ ε : ℝ, 0 < ε →
      ∀ᶠ k : ℕ in atTop,
        ((1 / 3 : ℝ) - ε) * (k : ℝ) * Real.log (k : ℝ) ≤
            Real.log (triangleRamseyNumber k : ℝ) ∧
          Real.log (triangleRamseyNumber k : ℝ) ≤
            (1 + ε) * (k : ℝ) * Real.log (k : ℝ) := by
  sorry

theorem triangleRamseyNumber_log_isTheta :
    (fun k : ℕ => Real.log (triangleRamseyNumber k : ℝ))
      =Θ[atTop] (fun k : ℕ => (k : ℝ) * Real.log (k : ℝ)) := by
  sorry

end ErdosProblems.MulticolourTriangleRamsey

## fontes-t275/ten-proofs/ComparatorChallenges/I_MulticolorTriangleRamsey.json

{
  "challenge_module": "ComparatorChallenges.I_MulticolorTriangleRamsey",
  "solution_module": "MulticolorTriangleRamsey",
  "theorem_names": [
    "ErdosProblems.MulticolourTriangleRamsey.erdos_183",
    "ErdosProblems.MulticolourTriangleRamsey.erdos_problem_183_explicit",
    "ErdosProblems.MulticolourTriangleRamsey.triangleRamseyNumber_log_sharp_coefficients",
    "ErdosProblems.MulticolourTriangleRamsey.triangleRamseyNumber_log_isTheta"
  ],
  "permitted_axioms": [
    "propext",
    "Quot.sound",
    "Classical.choice"
  ],
  "enable_nanoda": true
}

## fontes-t275/ten-proofs/ComparatorChallenges/README.md

# [Comparator](https://github.com/leanprover/comparator) challenges

Install `landrun`, `lean4export`, and `nanoda_bin`, and make them available on
`PATH`. Then, from the repository root:

```sh
lake exe cache get
lake exe comparator ComparatorChallenges/A_SpherePacking.json
```

Replace `A_SpherePacking.json` with any other challenge configuration in this
directory.

## fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md

# Resultados Experimentais — Relacao Quadrado-Primo

> Consolidacao de 16 provas (P3, P5-P18)
> Ultima atualizacao: 2026-05-10

---

## Inventario de Provas

| ID | Prova | Script | Status |
|---|---|---|---|
| P3 | Convergencia do produto parcial | `prova_p3_p7_convergencia_e_camadas.py` | Concluida |
| P5 | Separacao Q2310 em 3 populacoes | `prova_p5_p6_q2310_e_tabela4.py` | Concluida |
| P6 | Tabela 4 — coordenadas primoriais | `prova_p5_p6_q2310_e_tabela4.py` | Concluida |
| P7 | Distribuicao de omega nos squarefree | `investigacao_razao_compostos_primos.py` | Concluida |
| P8 | Busca de 33 dominios separadores | `busca_dominios_separadores.py` | Concluida |
| P9 | Gaps normalizados pelo fundo sqfree | `prova_p9_p12_gaps_selberg.py` | Concluida |
| P9d | P9-deep: modelo teorico gap<->sqfree | `p9_deep_gap_sqfree.py` | Concluida |
| P12 | Crivo de Selberg e universo sqfree | `prova_p9_p12_gaps_selberg.py` | Concluida |
| P13 | Inversao P9: bordas de runs nao-sqfree | `p13_inversao_p9.py` | Concluida |
| P14 | Ponte CRT <-> Quadrado-Primo (3 testes) | `p14_ponte_crt_quadrado.py` | Concluida |
| P15 | Decomposicao C2 = (16/pi^2) * prod R(p) | `p15_p16_c2_e_t3_escala.py` | Concluida |
| P16 | T3 em escala (B=23,31,37) | `p15_p16_c2_e_t3_escala.py` | Concluida |
| P11 | Goldbach Quadratico: R_sq(n) | `p11_goldbach_quadratico.py` | Concluida |
| P10 | Espectro de Fourier de mu(n)^2 | `p10_p17_p18_espectro_resolucao.py` | Concluida |
| P17 | R_sq fino: primo vs pq vs pqr | `p10_p17_p18_espectro_resolucao.py` | Concluida |
| P18 | R_sq no vazio primorial | `p10_p17_p18_espectro_resolucao.py` | Concluida |

---

## 1. P3 — Convergencia de prod(1 - 1/p^2) para 6/pi^2

**200 primos testados.** O produto parcial converge, mas devagar.

| k primos | p_k | Erro absoluto |
|---:|---:|---:|
| 7 | 17 | < 0.01 |
| 27 | 103 | < 0.001 |
| 139 | 797 | < 0.0001 |
| 200 | 1223 | 6.12e-05 |

O erro nao e dominado por um unico primo — e a **soma da cauda** de todos os primos restantes. Cada primo contribui coletivamente.

**Achado:** A convergencia segue erro ~ sum_{p > P_k} 1/p^2, que e lenta porque 1/p^2 decresce suavemente.

---

## 2. P7 — Distribuicao de omega nos Squarefree (N = 10^7)

**Bug corrigido:** o script original contava primos > sqrt(N) com omega=0.

Resultados corretos:

| omega | Tipo | Contagem | % dos squarefree |
|---:|---|---:|---:|
| 1 | Primos | 664,579 | 10.93% |
| 2 | Semiprimos pq | 1,903,878 | 31.32% |
| 3 | Triplos pqr | 2,086,746 | **34.33%** (dominante) |
| 4 | Quadruplos | 1,103,888 | 18.16% |
| 5+ | Superiores | 320,199 | 5.27% |

### Achados:

1. **Camada dominante: omega=3** (nao os primos). Triplos pqr sao 34% dos squarefree.

2. **Primos = 10.93% dos squarefree** em N=10^7. Essa fracao diminui como pi^2/(6*ln(N)):

| N | % primos nos squarefree |
|---:|---:|
| 10^4 | 20.20% |
| 10^5 | 15.78% |
| 10^6 | 12.91% |
| 10^7 | 10.93% |
| 10^10 | ~7.1% (estimado) |
| 10^20 | ~3.6% (estimado) |

3. **Media de omega = 2.76** (Erdos-Kac prediz ln(ln(N)) = 2.78). Confirmado.

4. **Razao compostos/primos cresce como (6/pi^2)*ln(N) - 1.**

---

## 3. P5 — Q2310: Primos vs Squarefree Compostos

TV(primos, squarefree compostos) = **0.002289** (praticamente zero).

**Conclusao: Q2310 captura o fundo squarefree, nao uma assinatura de primalidade.**

Primos e compostos squarefree tem distribuicao identica em Q2310.

---

## 4. P6 — Tabela 4: Coordenadas Primoriais

Base mista [2, 3, 5, 7, 11, 13]. 148,933 primos verificados.

- Primeiro digito (mod 2) = 1 para 100% dos primos > 2 (trivial: sao impares).
- Primos com exatamente 1 digito nao-zero: apenas 30 (os primos < 13).
- Camada dominante: 5-6 digitos nao-zero (76% dos primos).

**Conclusao: primos nao sao "simples" na base primorial. Sua representacao e complexa, usando quase todas as coordenadas.**

---

## 5. P8 — Busca Sistematica: 33 Dominios

Testados: mod_p, mod_p^2, Q_m, U_m, cross-modular, dist_sq, digsum_b.

### Ranking resumido:

**Separam fortemente (TV > 0.1):**
- `digsum_13`, `mod_1001`, `digsum_7`, `dist_sq`, `cross_7x11`, `mod_77`, etc.
- **TODOS explicados pelo crivo** (capturam divisibilidade por primos alem da base).

**Nao separam (TV < 0.003):**
- `Q30`, `Q210`, `Q2310`, `U30`, `dist_sq_bin`.
- **Capturam apenas o fundo squarefree.**

### Achado critico: mod_p^2 = mod_p

| Dominio | TV |
|---|---:|
| `mod_7` (n mod 7) | 0.142321 |
| `mod_p2_7` (n mod 49) | 0.142321 |

**Identicos!** A camada p^2 nao adiciona informacao alem de p.

### Achado sobre digsum

`digsum_b mod b` captura n mod (b-1), nao n mod b. Para base 13: b-1 = 12 = 2^2 * 3. Separa porque detecta divisibilidade por 2 e 3 (primos da base). E o **crivo disfarçado**, nao assinatura intrinseca.

---

## 6. P9 + P9-deep — Gaps e Fundo Squarefree

Densidade squarefree dentro de gaps entre primos consecutivos:

| Gap | Dens. medida | Dens. teorica | Ratio |
|---:|---:|---:|---:|
| 2 (twins) | 0.2921 | 0.2922 | 0.9997 |
| 8 | 0.5514 | 0.5522 | 0.9985 |
| 14 | 0.5759 | 0.5761 | 0.9996 |
| 30 | 0.5941 | 0.5970 | 0.9952 |

**Gaps menores tem MENOS squarefree** (0.29 vs 0.61 para twins).
Modelo teorico (restricoes modulares) prediz com erro < 1%.

Cadeia causal:
```
Primos proximos -> restricoes mod q nos intermediarios
  -> maior prob de q^2 dividir -> menos squarefree
```

---

## 7. P12 — Crivo de Selberg

- Pesos de Selberg: suporte em d squarefree = **60.80%** (= 6/pi^2)
- O crivo de Selberg opera EXCLUSIVAMENTE no universo squarefree
- Otimizacao QUADRATICA: minimiza (sum lambda_d)^2

---

## 8. P13 — Inversao de P9: Bordas de Runs Nao-Sqfree

Baseline: P(primo | squarefree) = 11.47%

| Run | P(primo na borda) | Ratio vs baseline |
|---:|---:|---:|
| 1 | 17.00% | **1.48** |
| 5 | 19.75% | **1.72** |

Primos se concentram nas bordas de zonas de contaminacao quadratica.

Tipo de vizinho nao-sqfree dos primos:
- 100% tem vizinho contaminado por 4 = 2^2 (trivial: todo impar e vizinho de par)
- 16.7% tem vizinho contaminado por 9 = 3^2
- 4.2% por 25 = 5^2

---

## 9. Sintese: O Que Aprendemos

### O quadro experimental completo:

```
UNIVERSO DOS INTEIROS
    |
    | filtro p^2 (remove multiplos de quadrados de primos)
    v
SQUAREFREE (60.79% = 6/pi^2)
    |                                    ^^
    | distribuido em camadas omega        ||
    | camada dominante: omega ~ ln(ln(N)) ||
    |                                     ||
    | filtro de primalidade (crivo)  ======||
    v                               feedback
PRIMOS (omega=1, ~11% dos squarefree, diminuindo)
    ||
    || P9-deep: primos proximos FORCAM
    || contaminacao quadratica nos vizinhos
    vv
  GAPS PEQUENOS -> ZONAS DE CONTAMINACAO p^2
```

### 18 fatos experimentais:

1. **6/pi^2 e o fundo.** Densidade squarefree confirmada com erro < 10^-5.
2. **Primos sao minoritarios no squarefree.** omega=1 = 10.93%, diminuindo como 1/ln(N).
3. **Nenhum dominio modular separa primos de sqfree compostos sem usar o crivo.** (33 testados)
4. **p^2 nao adiciona informacao alem de p.** mod 49 = mod 7.
5. **Gaps menores tem menos squarefree** -- previsivel por restricoes modulares (erro < 1%).
6. **O crivo de Selberg opera no universo squarefree** -- 6/pi^2 e sua base.
7. **Primos se concentram nas bordas de zonas nao-sqfree** (ratio 1.48x).
8. **C2 contem 6/pi^2 como fator** -- preview: C2 = (16/pi^2) * prod R(p) (formalizado em P15, fato 13).
9. **Todo primo > 2 e vizinho de um multiplo de 4** -- distancia trivial.
10. **A correlacao gap<->sqfree e CAUSAL, nao apenas estatistica.**
11. **K_crit(B) ~ 1.93 * p_B** -- limite Jacobsthal cresce linearmente com o primo.
12. **Fragilidade CRT (C=1) prediz squarefree** -- 72% vs 45% (ratio 1.53x, validado 3 escalas).
13. **C2 = (16/pi^2) * prod R(p)** onde R(p) ~ 1 - 2/p^3 (correcao cubica exata).
14. **R_sq(n)/n converge para prod(1-2/p^2) = 0.3231** (NAO para (6/pi^2)^2 = 0.3696).
15. **R_sq(n) nao distingue primos de sqfree compostos** (0.3230 vs 0.3228), mas separa nao-sqfree (0.4426).
16. **O espectro de mu^2 tem picos em 1/p^2** -- freq 1/4 e rank 1 (P10).
17. **Dentro do sqfree, primos = semiprimos = triplos em R_sq** (diff < 0.0001) (P17).
18. **R_sq e UNIFORME nos spokes primoriais** (spread 0.0004 entre 8 spokes de mod 30) (P18).

---

## P10 -- Espectro de Fourier de mu(n)^2

| p | p^2 | Rank no espectro |
|---:|---:|---:|
| 2 | 4 | **1** (dominante!) |
| 3 | 9 | 3 |
| 5 | 25 | 9 |

A camada quadratica e ESPECTRAL: mu^2 oscila com
periodo p^2 para cada primo p, e p=2 domina.

---

## P17 -- R_sq fino por omega

| Tipo | Media R_sq/n |
|---|---:|
| Primo (w=1) | 0.322825 |
| Semiprimo pq (w=2) | 0.322740 |
| Triplo pqr (w=3) | 0.322688 |
| Sqfree w>=4 | 0.322657 |
| **4|n** | **0.492903** |
| **9|n** | **0.369679** |

Diff primo vs semiprimo: 0.000086. INDISTINGUIVEIS.
A separacao e 100% determinada por quais p^2 dividem n.

---

## P18 -- R_sq no Vazio Primorial

| Spoke mod 30 | R_sq/n |
|---:|---:|
| 1 | 0.322682 |
| 7 | 0.322921 |
| 11 | 0.322944 |
| 13 | 0.322971 |
| 17 | 0.322983 |
| 19 | 0.322877 |
| 23 | 0.322999 |
| 29 | 0.323037 |

Spread total: 0.000356 -- UNIFORME.
A convolucao sqfree nao ve a estrutura do vazio.

---

## 11. Tese Final (v6)

Tese v1-v5: evolucao gradual de "quadrados como fundo" ate
"4 mecanismos independentes".

**Tese v6 (FINAL):**
> A camada quadratica (p^2) e a UNICA estrutura visivel
> na aritmetica aditiva dos inteiros. Verificado por:
>
>   1. FUNDO: prod(1-1/p^2) = 6/pi^2
>   2. MOLDAGEM LOCAL: gaps -> contaminacao p^2 (P9-deep)
>   3. REDUNDANCIA CRT: cobertura minima = max sqfree (P14/P16)
>   4. ANTI-CORRELACAO: R_sq/n = prod(1-2/p^2) (P11)
>   5. ESPECTRO: mu^2 oscila com freq 1/p^2 (P10)
>   6. INVISIBILIDADE: R_sq nao ve omega, primalidade,
>      nem posicao no vazio primorial (P17/P18)
>
> As constantes fundamentais sao:
>   - prod(1-k/p^2) para k = 1,2 (1-ponto e 2-pontos)
>   - C2 = (16/pi^2) * prod R(p) (twin primes)
>
> A primalidade e um fenomeno LINEAR (crivo por p)
> que opera sobre um fundo QUADRATICO (p^2).
> A convolucao squarefree confirma: a camada p^2
> e a resolucao maxima da aritmetica aditiva.

---

## 12. Pesquisa Concluida

18 fatos experimentais. 16 provas. 10 scripts de provas.

| Aspecto | Status |
|---|---|
| Fundo quadratico 6/pi^2 | Confirmado (P3, P7) |
| Separacao primo vs sqfree composto | Impossivel sem crivo (P5, P8, P17) |
| Correlacao gap <-> sqfree | Causal, modelo < 1% erro (P9-deep) |
| Crivo de Selberg | Opera no universo sqfree (P12) |
| Bordas de zonas nao-sqfree | Primos concentrados 1.48x (P13) |
| Ponte CRT | Fragilidade prediz sqfree 1.53x (P14, P16) |
| C2 decomposicao | C2 = (16/pi^2) * prod R(p) (P15) |
| Goldbach quadratico | R_sq/n = prod(1-2/p^2) (P11) |
| Espectro | Dominado por freq 1/p^2 (P10) |
| Invariancia primorial | R_sq uniforme no vazio (P18) |

## fontes-legadas/brain/concluidas/relacao_quadrado_primo/revisao_final.md

# Revisão Completa — Pesquisa Relação Quadrado-Primo

## 1. Auditoria do Inventário

### Scripts (14 arquivos .py no diretório `codigos/`)

| #   | Script                                  | Provas        | Status |
| --- | --------------------------------------- | ------------- | ------ |
| 1   | `prova_p3_p7_convergencia_e_camadas.py` | P3, P7        | ✅     |
| 2   | `prova_p5_p6_q2310_e_tabela4.py`        | P5, P6        | ✅     |
| 3   | `busca_dominios_separadores.py`         | P8            | ✅     |
| 4   | `prova_p9_p12_gaps_selberg.py`          | P9, P12       | ✅     |
| 5   | `p9_deep_gap_sqfree.py`                 | P9-deep       | ✅     |
| 6   | `p13_inversao_p9.py`                    | P13           | ✅     |
| 7   | `p14_ponte_crt_quadrado.py`             | P14           | ✅     |
| 8   | `p15_p16_c2_e_t3_escala.py`             | P15, P16      | ✅     |
| 9   | `p11_goldbach_quadratico.py`            | P11           | ✅     |
| 10  | `p10_p17_p18_espectro_resolucao.py`     | P10, P17, P18 | ✅     |

> [!NOTE]
> Existem mais 4 scripts auxiliares (`testar_q2310_primos_squarefree.py`, `testar_residual_projecoes_qprimorial.py`, `investigacao_razao_compostos_primos.py`, `validar_contribuicao_codex_quadrado_primo.py`) que foram exploratórios/precursores dos scripts finais.

### Correção de contagem

| Métrica | Síntese diz                           | Contagem real                            | Ação               |
| ------- | ------------------------------------- | ---------------------------------------- | ------------------ |
| Provas  | "16 provas"                           | 16 IDs (P3,P5-P18 excluindo P4)          | ✅ Correto         |
| Fatos   | "15 fatos" no header, mas 18 listados | 18 fatos (1-18)                          | ⚠️ Corrigir header |
| Scripts | "13 scripts"                          | 10 scripts de provas + 4 auxiliares = 14 | ⚠️ Corrigir        |

---

## 2. Verificação de Precisão Numérica

### Constantes verificadas

| Constante    | Valor na síntese | Valor real    | ✅/❌ |
| ------------ | ---------------- | ------------- | ----- |
| 6/π²         | 0.6079           | 0.60792710... | ✅    |
| (6/π²)²      | 0.3696           | 0.36957...    | ✅    |
| prod(1-2/p²) | 0.3231           | 0.32311...    | ✅    |
| C₂           | 1.3203           | 1.32032...    | ✅    |
| 16/π²        | 1.6211           | 1.62114...    | ✅    |

### Dados experimentais spot-checked

| Fato                        | Valor                  | Verificação                         |
| --------------------------- | ---------------------- | ----------------------------------- |
| P(primo \| sqfree) = 11.47% | 0.114650 em N=5M       | ✅ (π(5M)/Q(5M) ≈ 348513/3039635)   |
| Run=1 borda: 0.1700         | Relatório P13 confirma | ✅                                  |
| R_sq(1000) = 506            | P11 output             | ✅                                  |
| R_sq(50000)/50000 = 0.5053  | ~25264/50000           | ✅ (0.3231 × 50000 × corr = ~25287) |
| Fragilidade 71.9% vs 45.1%  | P14 output             | ✅                                  |
| Fourier rank 1 = freq 1/4   | P10 output             | ✅                                  |
| Spoke spread 0.000356       | P18 output             | ✅                                  |

---

## 3. Verificação Lógica

### Cadeia causal coerente?

```
P3: 6/π² existe e converge
  ↓
P7: Primos = camada ω=1 do sqfree (10.93%)
  ↓
P5,P8: Primos indistinguíveis de sqfree compostos em resíduos mod
  ↓
P9-deep: Gaps entre primos forçam deficiência sqfree (CAUSAL)
  ↓
P12: Selberg opera no universo sqfree
  ↓
P13: Inversão: primos nas bordas de runs não-sqfree (1.48×)
  ↓
P14: Ponte CRT — fragilidade prediz sqfree (1.53×)
  ↓
P15: C₂ = (16/π²) × prod R(p) — 6/π² dentro de C₂
  ↓
P11: R_sq/n = prod(1-2/p²) ≠ (6/π²)² — ANTI-CORRELAÇÃO
  ↓
P10: Espectro de μ² dominado por freq 1/p²
  ↓
P17: Dentro do sqfree, ω é invisível a R_sq
  ↓
P18: Vazio primorial é invisível a R_sq
```

**Cadeia coerente?** ✅ Sim. Cada prova constrói sobre as anteriores sem contradição.

### Afirmações que precisam de cautela

| Afirmação                                        | Status | Cautela                                                                                                   |
| ------------------------------------------------ | ------ | --------------------------------------------------------------------------------------------------------- |
| "A camada p² é a ÚNICA estrutura visível"        | ⚠️     | Forte. Testamos R_sq (additive 2-point). Não testamos funções multiplicativas 2-point ou k-point com k>2. |
| "Primos são indistinguíveis de sqfree compostos" | ✅     | Dentro dos domínios testados (resíduos, R_sq, spokes). Mas o crivo EXISTE e os distingue.                 |
| K_crit ~ 1.93 × p_B                              | ⚠️     | Ajuste linear simples. Para k grandes, o ratio K/p_k cresce (2.65 para k=25). Pode ser sublinear em log.  |
| C₂ = (16/π²) × prod R(p)                         | ✅     | Verificado numericamente. A decomposição é algebricamente exata.                                          |

---

## 4. Erros encontrados e correções necessárias

### Erro 1: "15 fatos" no header, 18 na lista

A lista tem 18 fatos (1-18), mas o header diz "15 fatos experimentais".

**Correção:** Mudar header para "18 fatos experimentais".

### Erro 2: "13 scripts" na seção final

São 10 scripts de provas (não 13).

**Correção:** Mudar para "10 scripts de provas".

### Erro 3: Fato 8 impreciso

Diz "C2 é uma deformação de 6/π² por correção cúbica ~2/p³".
P15 mostrou que a fórmula exata é C₂ = (16/π²) × prod R(p), e o fato 13 já cobre isso.
Fato 8 é redundante com fato 13.

**Correção:** Fundir 8 e 13, ou manter 8 como preview e 13 como resultado exato.

### Erro 4: Seção P14 removida mas citada nos fatos

A seção "P14 — Ponte Bacias CRT" foi substituída por seções P10/P17/P18, mas os fatos 11-12 ainda referem P14/P16.

**Status:** OK — fatos referem corretamente. A seção detalhada está no relatório individual.

---

## 5. Recomendação

> [!IMPORTANT]
> A síntese está **substancialmente correta** com 3 erros menores de contagem/redundância.
> Depois de corrigir os 3 erros acima, o documento está pronto para finalização.

## fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md

# P14: Ponte Bacias CRT <-> Relacao Quadrado-Primo

> Data: `2026-05-10 13:19`

---

## T1: Densidade squarefree dentro de gaps CRT

Primos base: [2, 3, 5, 7, 11, 13, 17, 19, 23] | K = 10 | 20 gaps construidos

| Trial | X | Sqfree/K | Dens. | 6/pi^2 |
|---:|---:|---:|---:|---:|
| 1 | 99,604,437 | 8/10 | 0.800 | 0.608 |
| 2 | 190,620,897 | 8/10 | 0.800 | 0.608 |
| 3 | 7,742,463 | 6/10 | 0.600 | 0.608 |
| 4 | 207,479,784 | 5/10 | 0.500 | 0.608 |
| 5 | 150,818,599 | 6/10 | 0.600 | 0.608 |
| 6 | 133,124,161 | 6/10 | 0.600 | 0.608 |
| 7 | 117,168,646 | 5/10 | 0.500 | 0.608 |
| 8 | 215,025,416 | 5/10 | 0.500 | 0.608 |
| 9 | 34,555,070 | 6/10 | 0.600 | 0.608 |
| 10 | 173,998,977 | 8/10 | 0.800 | 0.608 |
| 11 | 193,749,768 | 4/10 | 0.400 | 0.608 |
| 12 | 1,968,626 | 7/10 | 0.700 | 0.608 |
| 13 | 1,291,534 | 6/10 | 0.600 | 0.608 |
| 14 | 113,194,287 | 5/10 | 0.500 | 0.608 |
| 15 | 122,840,675 | 5/10 | 0.500 | 0.608 |
| 16 | 24,956,727 | 4/10 | 0.400 | 0.608 |
| 17 | 75,594,303 | 5/10 | 0.500 | 0.608 |
| 18 | 2,239,010 | 7/10 | 0.700 | 0.608 |
| 19 | 57,846,692 | 6/10 | 0.600 | 0.608 |
| 20 | 62,274,565 | 7/10 | 0.700 | 0.608 |

**Media: 0.5950 vs 6/pi^2 = 0.6079 (ratio = 0.9787)**

Densidade compativel com 6/pi^2 (amostra pequena).

---

## T2: K_crit(B) vs Produto de Euler parcial

| k | p_k | j(P#) | K_crit | prod(1-1/p^2) | sum(1/p) | K/p_k | K/sum(1/p) |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 2 | 1 | 0.750000 | 0.5000 | 0.5000 | 2.00 |
| 2 | 3 | 4 | 3 | 0.666667 | 0.8333 | 1.0000 | 3.60 |
| 3 | 5 | 6 | 5 | 0.640000 | 1.0333 | 1.0000 | 4.84 |
| 4 | 7 | 10 | 9 | 0.626939 | 1.1762 | 1.2857 | 7.65 |
| 5 | 11 | 14 | 13 | 0.621757 | 1.2671 | 1.1818 | 10.26 |
| 6 | 13 | 22 | 21 | 0.618078 | 1.3440 | 1.6154 | 15.62 |
| 7 | 17 | 26 | 25 | 0.615940 | 1.4028 | 1.4706 | 17.82 |
| 8 | 19 | 34 | 33 | 0.614234 | 1.4555 | 1.7368 | 22.67 |
| 9 | 23 | 40 | 39 | 0.613072 | 1.4990 | 1.6957 | 26.02 |
| 10 | 29 | 46 | 45 | 0.612343 | 1.5334 | 1.5517 | 29.35 |
| 11 | 31 | 58 | 57 | 0.611706 | 1.5657 | 1.8387 | 36.41 |
| 12 | 37 | 66 | 65 | 0.611259 | 1.5927 | 1.7568 | 40.81 |
| 13 | 41 | 74 | 73 | 0.610896 | 1.6171 | 1.7805 | 45.14 |
| 14 | 43 | 90 | 89 | 0.610565 | 1.6404 | 2.0698 | 54.26 |
| 15 | 47 | 100 | 99 | 0.610289 | 1.6616 | 2.1064 | 59.58 |
| 16 | 53 | 106 | 105 | 0.610072 | 1.6805 | 1.9811 | 62.48 |
| 17 | 59 | 114 | 113 | 0.609896 | 1.6975 | 1.9153 | 66.57 |
| 18 | 61 | 120 | 119 | 0.609733 | 1.7139 | 1.9508 | 69.43 |
| 19 | 67 | 132 | 131 | 0.609597 | 1.7288 | 1.9552 | 75.78 |
| 20 | 71 | 148 | 147 | 0.609476 | 1.7429 | 2.0704 | 84.34 |
| 21 | 73 | 154 | 153 | 0.609361 | 1.7566 | 2.0959 | 87.10 |
| 22 | 79 | 180 | 179 | 0.609264 | 1.7692 | 2.2658 | 101.17 |
| 23 | 83 | 194 | 193 | 0.609175 | 1.7813 | 2.3253 | 108.35 |
| 24 | 89 | 220 | 219 | 0.609098 | 1.7925 | 2.4607 | 122.18 |
| 25 | 97 | 258 | 257 | 0.609034 | 1.8028 | 2.6495 | 142.55 |

### Analise de escala

- K_crit / p_k para k >= 5: media = 1.9273
- K_crit cresce aproximadamente como 1.93 * p_k
- K_crit / sum(1/p) para k >= 5: 10.3 .. 142.6
  (crescente: K_crit cresce mais rapido que sum 1/p)

---

## T3: Fragilidade vs Squarefree

- Posicoes frageis (C=1): 178, sqfree = 128 (0.7191)
- Posicoes robustas (C>1): 122, sqfree = 55 (0.4508)

Ratio fragil/robusto: **1.5951**
Posicoes frageis sao MAIS squarefree (menos contaminacao).

---

## Sintese: CRT <-> Quadrado-Primo

```
T1: Gaps CRT e contaminacao quadratica
  -> Dentro de gaps construidos, a densidade squarefree
     deve ser menor que 6/pi^2 (confirmando P9-deep).

T2: K_crit e o primorial
  -> K_crit(B) ~ C * p_B (cresce linearmente com o maior primo).
  -> O produto de Euler prod(1-1/p^2) converge para 6/pi^2
     enquanto K_crit diverge. Sao escalas diferentes:
     6/pi^2 mede DENSIDADE; K_crit mede COMPRIMENTO MAXIMO.

T3: Fragilidade e squarefree
  -> Posicoes com cobertura unica (C=1) podem ter
     propriedades squarefree diferentes das multicobertas.
```

## fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md

# Compilado de Literatura — Inevitabilidade Estrutural: Primos e Ramsey

> Autor: Guilherme Farias Lima
> Data: 07 Jun 2026
> Nível: Referência bibliográfica (pesquisa realizada por 3 agentes em paralelo)

---

## 1. Pontes Diretas entre Primos e Teoria de Ramsey

### 1.1 Teorema de Green-Tao (2008) — A Ponte Central

**Enunciado:** Os primos contêm progressões aritméticas arbitrariamente longas.

**Significância:** O teorema de Szemerédi garante PAs em conjuntos com densidade positiva, mas os primos têm densidade zero (π(N)/N ~ 1/ln N → 0). Green-Tao inventaram o **princípio de transferência**: primos são "densos" dentro de um superset pseudoaleatório, permitindo transferir garantias tipo-Szemerédi.

**Técnicas:** Combina combinatória aditiva (normas de Gowers), teoria analítica dos números (crivos), teoria ergódica (Furstenberg) e análise de Fourier de ordem superior.

**Ref:** Green, B. & Tao, T. "The primes contain arbitrarily long arithmetic progressions." *Annals of Mathematics*, 167(2), 481–547 (2008). arXiv: math/0404188.

### 1.2 Teorema de Szemerédi (1975) — Fundação Densa

**Enunciado:** Qualquer subconjunto dos inteiros com densidade superior positiva contém PAs arbitrariamente longas.

**5 provas diferentes:**
| Prova | Autor | Método |
|-------|-------|--------|
| Original | Szemerédi (1975) | Combinatória (Lema de Regularidade) |
| Ergódica | Furstenberg (1977) | Recorrência múltipla |
| Analítica | Gowers (2001) | Normas de Gowers |
| Hipergrafos | Rödl et al. | Regularidade de hipergrafos |
| Simplificada | Conlon-Fox-Zhao (2015) | Transferência relativa |

**Ref:** Szemerédi, E. *Acta Arithmetica*, 27, 199–245 (1975).

### 1.3 Teorema de Schur (1916) — A Ponte Original

**Enunciado:** Para qualquer c, existe S(c) tal que qualquer partição de {1,...,S(c)} em c partes contém x,y,z na mesma parte com x+y=z.

**Números conhecidos:** S(1)=2, S(2)=5, S(3)=14, S(4)=45, S(5)=161.

**Conexão com primos:** Schur desenvolveu isto para provar que x^n + y^n ≡ z^n (mod p) tem soluções não-triviais para p grande. Relação: S(n) ≤ R_n(3) − 2.

### 1.4 Teorema de Rado (1933) — Unificação

**Enunciado:** Sistema Ax = 0 é partition regular sse A satisfaz a condição de colunas.

Generaliza Schur e van der Waerden. Extensões recentes mostram transferência para primos deslocados.

### 1.5 Van der Waerden (1927) e Primos

**Resultado notável (Alpoge, 2015):** Infinitude dos primos derivada do teorema de van der Waerden + TFA. Fecha o ciclo: Ramsey implica primos, e primos herdam Ramsey.

### 1.6 Tao-Ziegler (2008) — Progressões Polinomiais

**Enunciado:** Para polinômios P₁,...,Pₖ com Pᵢ(0)=0, existem infinitos (x,m) com x+P₁(m),...,x+Pₖ(m) todos primos.

**Ref:** Tao, T. & Ziegler, T. *Acta Mathematica*, 201(2), 213–305 (2008).

---

## 2. Oito Noções de "Primalidade" em Grafos

### 2.1 Decomposição Modular (Gallai, 1967)

Módulo M: todo vértice fora de M é adjacente a todos ou nenhum em M. Grafo primo = sem módulos não-triviais. Decomposição única (paralelo/série/primo). Análogo ao TFA. Cografos (P₄-free) = sem nós primos.

**Refs:** Gallai (1967), Tedder-Corneil-Habib-Paul (2008).

### 2.2 Fatoração Cartesiana (Sabidussi-Vizing, 1960/1963)

Teorema de Sabidussi-Vizing: fatoração prima única sob produto Cartesiano □. Cancelamento: G□K ≅ H□K ⟹ G ≅ H. Computável em tempo linear.

### 2.3 Função Zeta de Ihara (1966)

ζ_G(u) = ∏_p (1 - u^{L(p)})^{-1}, onde p = geodésicas fechadas primas. PNT para grafos: π_G(m) ~ R^{-m}/m. Grafos de Ramanujan = análogo da Hipótese de Riemann.

**Refs:** Ihara (1966), Bass (1992), Stark-Terras (1996, 2000).

### 2.4 Grafo de Coprimalidade

Vértices {1,...,n}, aresta sse gcd=1. Clique máxima = {1} ∪ {primos ≤ n}. Número de clique = π(n)+1.

### 2.5 Rotulação Prima

Conjectura de Entringer (~1980): toda árvore é prima. ABERTA. Haxell-Pikhurko-Taraz (2011): árvores grandes são primas.

### 2.6 Gruenberg-Kegel

Vértices = divisores primos de |G|. Aresta p—q sse G tem elemento de ordem pq. Usado para reconhecer grupos simples.

### 2.7 Cores de Grafos

Core = menor grafo homomorficamente equivalente. Objetos irredutíveis na categoria de grafos.

### 2.8 Robertson-Seymour (1983–2004)

Grafos são WQO por menores. Famílias fechadas por menores = finitas obstruções proibidas. Generaliza Kuratowski.

---

## 3. Princípios Unificadores

### 3.1 Dicotomia Estrutura/Aleatoriedade (Tao, 2006)

Todo objeto matemático complexo se decompõe em componente estruturada + pseudoaleatória. Não existe terra de ninguém. Aplicação: prova de Green-Tao decompõe primos em partes.

**Ref:** Tao, T. arXiv:math/0512114 (2006).

### 3.2 Correspondência de Furstenberg (1977)

Traduziu Szemerédi para teoria ergódica: conjuntos densos ↔ conjuntos mensuráveis, PAs ↔ recorrência múltipla. Inevitabilidade combinatória = recorrência dinâmica.

**Ref:** Furstenberg, H. *Recurrence in Ergodic Theory and Combinatorial Number Theory* (Princeton, 1981).

### 3.3 Well-Quasi-Ordering

Higman (strings), Kruskal (árvores), Robertson-Seymour (grafos). Coleções infinitas não podem evitar relações hierárquicas. Análogo de ordem parcial ao princípio de Ramsey.

### 3.4 Primalidade Categórica

Objetos irredutíveis e primos em categorias. Birkhoff: toda álgebra é produto subdireto de subdirectamente irredutíveis. Krull-Schmidt: unicidade em categorias "boas".

### 3.5 Hales-Jewett (1963)

Coração da teoria de Ramsey: em hipercubos de dimensão alta, linhas combinatoriais monocromáticas são inevitáveis. Opera sem aritmética — inevitabilidade pura.

---

## 4. Hierarquia de Inevitabilidade

```
Nível 5: Green-Tao (2004/2008) — Inevitabilidade em conjuntos ESPARSOS
Nível 4: Szemerédi (1975) — Inevitabilidade por DENSIDADE
Nível 3: Van der Waerden (1927) / Rado (1933) — Inevitabilidade por PARTIÇÃO
Nível 2: Schur (1916) / Ramsey (1930) — Inevitabilidade em COLORAÇÕES
Nível 1: Princípio da Casa dos Pombos — Inevitabilidade ELEMENTAR
```

---

## 5. Referências Completas (Cronológicas)

### Clássicos (1916–1967)
1. Schur, I. (1916). "Über die Kongruenz x^m + y^m ≡ z^m (mod p)."
2. Van der Waerden, B.L. (1927). "Beweis einer Baudetschen Vermutung."
3. Ramsey, F.P. (1930). "On a Problem of Formal Logic."
4. Rado, R. (1933). "Studien zur Kombinatorik." *Math. Zeitschrift*.
5. Birkhoff, G. (1944). "Subdirect unions in universal algebra." *Bull. AMS*.
6. Higman, G. (1952). "Ordering by divisibility in abstract algebras."
7. Sabidussi, G. (1960). Fatoração prima de grafos.
8. Kruskal, J.B. (1960). "Well-quasi-ordering, the Tree Theorem."
9. Hales, A.W. & Jewett, R.I. (1963). "Regularity and positional games." *Trans. AMS*.
10. Vizing, V.G. (1963). Fatoração prima (independente de Sabidussi).
11. Ihara, Y. (1966). Função zeta para grafos regulares.
12. Gallai, T. (1967). Decomposição modular de grafos.

### Era Moderna (1975–2000)
13. Szemerédi, E. (1975). *Acta Arithmetica*, 27, 199–245.
14. Furstenberg, H. (1977). *J. d'Analyse Math.*, 31, 204–256.
15. Williams, J.S. (1981). Grafo primo de um grupo.
16. Tout, A., Dabboucy, A., Howalla, K. (1982). Rotulação prima.
17. Robertson, N. & Seymour, P.D. (1983–2004). Graph Minors I–XXIII.
18. Bass, H. (1992). Zeta de Ihara generalizada.
19. Furstenberg, H. & Katznelson, Y. (1991). Density Hales-Jewett.
20. Bergelson, V. & Leibman, A. (1996). Szemerédi polinomial.
21. Stark, H. & Terras, A. (1996, 2000). Surveys zeta de Ihara.

### Século XXI
22. Gowers, W.T. (2001). "A new proof of Szemerédi's theorem." *GAFA*.
23. Hell, P. & Nešetřil, J. (2004). *Graphs and Homomorphisms*.
24. Green, B. & Tao, T. (2008). *Annals of Mathematics*, 167(2), 481–547.
25. Tao, T. (2006). arXiv:math/0512114.
26. Tao, T. & Vu, V. (2006). *Additive Combinatorics* (Cambridge).
27. Tao, T. & Ziegler, T. (2008). *Acta Math.*, 201(2), 213–305.
28. Tedder, M. et al. (2008). O(n+m) modular decomposition.
29. Haxell, P., Pikhurko, O. & Taraz, A. (2011). Árvores grandes são primas.
30. Polymath (2012). Density Hales-Jewett (combinatorial).
31. Green, B., Tao, T. & Ziegler, T. (~2012). Conjectura inversa Gowers.
32. Conlon, D., Fox, J. & Zhao, Y. (2015). *GAFA*, 25(3), 733–762.
33. Alpoge, L. (2015). Infinitude dos primos via van der Waerden.
34. Shitov, Y. (2019). Refutação de Hedetniemi. *Annals of Math.*
35. Gallian, J.A. (2024). "Dynamic Survey of Graph Labeling." #DS6.

### Livros de Referência
- Graham, R., Rothschild, B. & Spencer, J. *Ramsey Theory* (Wiley, 1990).
- Imrich, W. & Klavžar, S. *Product Graphs* (Wiley, 2000).
- Landman, B. & Robertson, A. *Ramsey Theory on the Integers* (AMS, 2004).
- Tao, T. *Structure and Randomness* (AMS, 2008).
- Diestel, R. *Graph Theory* (Springer, 5th ed.).
- Mac Lane, S. *Categories for the Working Mathematician* (Springer, 1971).
- Burris, S. & Sankappanavar, H.P. *A Course in Universal Algebra* (Springer, 1981).
- Lubotzky, A., Phillips, R. & Sarnak, P. (1988). Ramanujan graphs.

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

% --- nota datada T-233 / OP-894 (2026-10-11); acrescimo, nada acima foi alterado ---
\noindent\emph{Internal dated note (2026-10-11; T-233, from OP-894); the preprint is on hold, so remove or rewrite this note before any submission.} The last sentence above, that the
spectral gap ``forces the clique number to be close to $2\log_2 p$,'' implies
$\omega(P_p) = O(\log p)$. The project's registry records that bound as false by citation. The
chain is $\omega(P_p) \ge n(p)$, where $n(p)$ is the least positive quadratic nonresidue (the
registry reports no violation on 116 primes), together with the Graham--Ringrose lower bound
$n(p) = \Omega(\log p\,\log\log\log p)$ for infinitely many $p$. Two caveats, both from the
same registry: the Graham--Ringrose step is cited and was never read in the source by this
project, so that leg is recorded as contested and not as an executed retraction; and the
best proved upper bound for $\omega(P_p)$ that the project's notes cite is
$\sqrt{p/2}\,(1+o(1))$ (Hanson--Petridis~\cite{HP2021}; cited, not read). This note does not
alter or retract the sentence above.
\par
% --- fim da nota datada T-233 ---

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

% --- nota datada T-233 / OP-894 (2026-10-11); acrescimo, nada acima foi alterado ---
\noindent\emph{Internal dated note (2026-10-11; T-233, from OP-894); the preprint is on hold, so remove or rewrite this note before any submission.} Item~(ii) assumes
$\omega(P_p) = O(\log p)$. The project's registry records this hypothesis as false by citation,
by the same chain as in the dated note in the introduction ($\omega(P_p) \ge n(p)$ together with
the Graham--Ringrose bound, the latter cited and never read in the source by this project, so
that leg is recorded as contested and not as an executed retraction). This note does not
retract the implication in item~(ii), which is stated as conditional. It records that, if the
registry is right, the premise does not hold, so no bound follows from this premise: an implication with a false premise is vacuous, and
this note does not claim that the algorithm fails to run in that time. Item~(i), which is unconditional, is not affected. The weaker hypothesis
$\omega(P_p) = O((\log p)^c)$ for some constant $c$ is recorded by the project as open.
\par
% --- fim da nota datada T-233 ---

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

## artigos/06_tensorial_uniformity/en/main.tex

\documentclass[12pt]{amsart}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{mathtools}
\usepackage{hyperref}
\usepackage{booktabs}
\usepackage{geometry}
\geometry{margin=2.5cm}

\newtheorem{theorem}{Theorem}[section]
\newtheorem{lemma}[theorem]{Lemma}
\newtheorem{proposition}[theorem]{Proposition}
\newtheorem{corollary}[theorem]{Corollary}
\newtheorem{conjecture}[theorem]{Conjecture}
\newtheorem{definition}[theorem]{Definition}
\newtheorem{remark}[theorem]{Remark}

\title{Tensorial Uniformity of Character Sums over Primorial Moduli}
\author{Guilherme Farias Lima}
\date{May 2026}

\begin{document}
\maketitle

\begin{abstract}
We study the distribution of Dirichlet character sums $S(\chi, \Lambda) = \sum_{n \le N} \Lambda(n)\chi(n)$ when $\chi$ ranges over the characters of the group $G_k = (\mathbb{Z}/P_k\#\mathbb{Z})^*$, where $P_k\# = \prod_{i=1}^k p_i$ is the $k$-th primorial. The Chinese Remainder Theorem decomposes $G_k \cong \prod_{i=1}^k (\mathbb{Z}/p_i\mathbb{Z})^*$, endowing the character group with a tensor product structure $\chi = \bigotimes \chi_i$. We define the \emph{tensorial weight} $w(\chi) = \#\{i : \chi_i \neq \chi_0^{(i)}\}$ and present strong computational evidence that the ratio $C_k = \max_{\chi \neq \chi_0} |S(\chi)|^2 / \mathrm{avg}_{\chi \neq \chi_0} |S(\chi)|^2$ grows as $O(k)$ for primorial moduli ($C_k/k \in [0.50, 1.50]$ for $k = 2, \ldots, 9$, encompassing up to 36{,}495{,}360 characters for $P_9\#$), in contrast with $O(\phi(q))$ for generic prime moduli where no structural explanation exists for the boundedness of~$C_q$. We show that this uniformity is \emph{not} a property of the product group structure alone --- counterexamples exist for non-arithmetic functions --- but rather depends on the quasi-uniformity of $\Lambda$ across residue classes (Bombieri--Vinogradov). We provide proof sketches via CRT decorrelation and Bonami--Beckner hypercontractivity, discuss implications for equidistribution in arithmetic progressions modulo primorials, and derive a conditional Bombieri--Vinogradov-type result at level $1 - \varepsilon$ for primorial moduli.
\end{abstract}

\section{Introduction}

Let $P_k\# = p_1 p_2 \cdots p_k$ denote the $k$-th primorial and $G_k = (\mathbb{Z}/P_k\#\mathbb{Z})^*$ the multiplicative group modulo $P_k\#$. By the Chinese Remainder Theorem (CRT):
\begin{equation}\label{eq:crt}
G_k \cong \prod_{i=1}^k (\mathbb{Z}/p_i\mathbb{Z})^*
\end{equation}
This is an isomorphism of finite abelian groups, with $|G_k| = \phi(P_k\#) = \prod_{i=1}^k(p_i - 1)$.

The dual group $\hat{G}_k$ inherits the tensor product structure: every character $\chi \in \hat{G}_k$ decomposes uniquely as $\chi = \chi_1 \otimes \chi_2 \otimes \cdots \otimes \chi_k$, where $\chi_i \in \widehat{(\mathbb{Z}/p_i\mathbb{Z})^*}$.

For a prime modulus $q$, the group $(\mathbb{Z}/q\mathbb{Z})^*$ is cyclic of order $q-1$, and character sums can concentrate energy on a single character (the one resonant with the generator). For a primorial modulus, we show computationally that the product structure forces a much more uniform distribution. This builds on the Primorial Coordinate Segmentation framework introduced in \cite{henrique2026primality} and the SpokeBit architecture of \cite{henrique2026spokebit}, where the CRT decomposition was first exploited for deterministic primality testing and prime generation.

\section{The Tensor Weight}

\begin{definition}
The \emph{tensorial weight} of $\chi = \bigotimes_{i=1}^k \chi_i$ is
$$w(\chi) = \#\{i : \chi_i \neq \chi_0^{(i)}\}$$
where $\chi_0^{(i)}$ is the principal character modulo $p_i$.
\end{definition}

Characters of weight 0 (only $\chi_0$) detect the total mass. Characters of weight 1 are ``lifted'' from a single factor $p_i$. Characters of weight $k$ are fully entangled across all factors.

The number of characters of weight exactly $w$ is:
$$N_w = \sum_{\substack{S \subseteq \{1,\ldots,k\} \\ |S|=w}} \prod_{i \in S}(p_i - 2)$$

\section{Character Sums and the Large Sieve}

For $f(n) = \Lambda(n)$ (von Mangoldt function) supported on $[1, N]$, define:
$$S(\chi) = S(\chi, \Lambda) = \sum_{n=1}^{N} \Lambda(n) \chi(n)$$

The classical Montgomery--Vaughan Large Sieve inequality \cite{MV73} gives:
$$\sum_{\chi \bmod q} |S(\chi)|^2 \le (N - 1 + q) \sum_{n=1}^N |\Lambda(n)|^2$$

We define $L(q) = \sum_{\chi \neq \chi_0} |S(\chi)|^2$ and the \emph{utilization ratio}:
$$\varepsilon_k = \frac{L(P_k\#)}{(N + P_k\#)\sum |\Lambda(n)|^2}$$

\section{The Uniformity Phenomenon}

\begin{conjecture}[Tensorial Uniformity]\label{conj:main}
Let $C_k$ denote the ratio $\max_{\chi \neq \chi_0} |S(\chi)|^2 / \mathrm{avg}_{\chi \neq \chi_0} |S(\chi)|^2$. Then for $q = P_k\#$:
$$C_k = O(k)$$
In contrast, for a generic prime $q$, the analogous ratio is $O(\phi(q)) = O(q-1)$.
\end{conjecture}

\noindent\textbf{Note:} A proof sketch via Bonami--Beckner hypercontractivity is given in Section~6, and the arithmetic nature of this uniformity is analyzed in Section~8. We present the computational evidence first as motivation.

\subsection{Computational Evidence}

We computed $S(\chi, \Lambda)$ for \emph{all} $\chi \bmod P_k\#$ with $k = 3, \ldots, 8$ using a multi-dimensional DFT exploiting the CRT product structure (complexity $O(\phi(P_k\#) \cdot \sum(p_i-1))$ vs.\ $O(\phi(P_k\#) \cdot \pi(N))$ for naive enumeration):

\begin{table}[h]
\centering
\begin{tabular}{ccccc}
\toprule
$k$ & $P_k\#$ & $\phi(P_k\#)$ & $C_k$ & $C_k/k$ \\
\midrule
2 & 6 & 2 & 1.00 & 0.50 \\
3 & 30 & 8 & 2.76 & 0.92 \\
4 & 210 & 48 & 5.50 & 1.38 \\
5 & 2{,}310 & 480 & 5.74 & 1.15 \\
6 & 30{,}030 & 5{,}760 & 7.44 & 1.24 \\
7 & 510{,}510 & 92{,}160 & 7.57 & 1.08 \\
8 & 9{,}699{,}690 & 1{,}658{,}880 & 7.83 & 0.98 \\
9 & 223{,}092{,}870 & 36{,}495{,}360 & 9.84 & 1.09 \\
\bottomrule
\end{tabular}
\caption{Concentration ratio $C_k$ for primorial moduli with $f = \Lambda$, $N = 10^5$, computed via multi-dimensional DFT over the CRT product structure. The ratio $C_k/k$ remains bounded in $[0.50, 1.38]$ for $k = 2, \ldots, 9$.}
\label{tab:Ck}
\end{table}

The data confirm $C_k = O(k)$ with $C_k/k \in [0.50, 1.38]$ for $k = 2, \ldots, 9$, encompassing up to 36.5 million characters for $P_9\#$. Stability across $N \in \{2\times10^4, 5\times10^4, 10^5, 2\times10^5\}$ was verified for $k=7$. For $k \ge 7$, character sums were computed using stratified sampling across CRT classes (3 seeds, $\sigma/\mu < 2\%$).

\subsection{Comparison with Prime Moduli}

For generic prime moduli, the concentration ratio $C_q$ is also moderate, but with a structurally different scaling:

\begin{table}[h]
\centering
\begin{tabular}{ccccc}
\toprule
Modulus $q$ & Type & $\phi(q)$ & $C_q$ & $C_q/\phi(q)$ \\
\midrule
29 & Prime & 28 & 3.0 & 0.106 \\
47 & Prime & 46 & 3.8 & 0.084 \\
97 & Prime & 96 & 3.2 & 0.034 \\
211 & Prime & 210 & 4.6 & 0.022 \\
2311 & Prime & 2310 & 5.1 & 0.002 \\
\midrule
30 & Primorial ($k=3$) & 8 & 2.76 & 0.345 \\
210 & Primorial ($k=4$) & 48 & 5.50 & 0.115 \\
2{,}310 & Primorial ($k=5$) & 480 & 5.74 & 0.012 \\
\bottomrule
\end{tabular}
\caption{Concentration ratio for prime and primorial moduli. Both families exhibit bounded $C_q$, but for primorials the growth is predictably $\mathcal{O}(k)$ via the tensorial decomposition, while for primes $C_q/\phi(q) \to 0$ without a structural explanation.}
\label{tab:comparison}
\end{table}

\subsection{Uniformity within Weight Classes}

For $P_7\# = 510510$ ($k=7$, 92159 non-trivial characters), the Max/Avg ratio within each weight class $w = 1, \ldots, 6$ remains bounded by $8.01$. The uniformity is consistent across all weights, with no single weight class dominating.

\section{Consequence: Per-Spoke Error Bound}

\begin{theorem}[Unconditional]\label{thm:spoke}
Let $q = P_k\#$ and $L(q) = \sum_{\chi \neq \chi_0}|S(\chi, \Lambda)|^2$. Then:
$$\max_{\substack{a \\ (a,q)=1}} \left|\psi(X; q, a) - \frac{\psi(X)}{\phi(q)}\right| \le \sqrt{\frac{L(q)}{\phi(q)}} + \frac{|\psi(X) - X| + O(k\ln X)}{\phi(q)}$$
\end{theorem}

\begin{proof}
By character orthogonality:
$$\psi(X; q, a) = \frac{1}{\phi(q)}\sum_{\chi \bmod q} \bar{\chi}(a) S(\chi, \Lambda)$$

Separating the principal character $\chi_0$:
$$\psi(X; q, a) - \frac{X}{\phi(q)} = \frac{S(\chi_0) - X}{\phi(q)} + \frac{1}{\phi(q)}\sum_{\chi \neq \chi_0}\bar{\chi}(a) S(\chi)$$

where $S(\chi_0) = \sum_{n \le X, (n,q)=1}\Lambda(n) = \psi(X) - O(k\ln X)$.

For the non-principal sum, Cauchy--Schwarz gives:
$$\left|\sum_{\chi \neq \chi_0}\bar{\chi}(a) S(\chi)\right|^2 \le (\phi(q)-1)\sum_{\chi \neq \chi_0}|S(\chi)|^2 = (\phi-1)L(q)$$

Combining these bounds yields the result.
\end{proof}

\begin{corollary}
If Conjecture~\ref{conj:main} holds, the bound strengthens to:
$$\max_a\left|\psi(X; q, a) - \frac{\psi(X)}{\phi(q)}\right| \le \sqrt{C_k \cdot \frac{L(q)}{\phi(q)}} + O\left(\frac{X^{1/2}\ln^2 X}{\phi(q)}\right)$$
\end{corollary}

\begin{remark}
This bound controls \emph{equidistribution among residue classes} (``Spokes''). It does NOT yield a bound for $|\psi(X) - X|$, which depends on the zeros of $\zeta(s)$ and cannot be deduced from Spoke statistics. The errors per Spoke are correlated through the same zero spectrum.
\end{remark}

\subsection{Numerical Verification of the Bound}

\begin{table}[h]
\centering
\begin{tabular}{cccccc}
\toprule
$P_k\#$ & $X$ & $\sqrt{L/\phi}$ (bound) & Max Err (actual) & Ratio & $\sqrt{X}$ \\
\midrule
210 & $10^4$ & 92.2 & 28.3 & 3.28 & 100 \\
210 & $10^5$ & 355.1 & 115.5 & 3.08 & 316 \\
210 & $10^6$ & 1178.1 & 467.1 & 2.54 & 1000 \\
\bottomrule
\end{tabular}
\caption{The Cauchy--Schwarz bound is tight (ratio $\approx 3\times$, stable).}
\end{table}

\section{Towards a Proof: Hypercontractivity on Product Groups}

We sketch an approach to Conjecture~\ref{conj:main} using the Bonami--Beckner hypercontractive inequality adapted to finite product groups. As shown in Section~\ref{sec:counter}, the full proof requires arithmetic input beyond pure group theory.

\subsection{CRT Decorrelation}

\begin{lemma}[Factor Independence]\label{lem:decorr}
For $i \neq j$ and $n$ uniform on $G_k$, the projections $n \bmod p_i$ and $n \bmod p_j$ are statistically independent. Consequently, for non-trivial $\chi_i \in \hat{G}_i$, $\chi_j \in \hat{G}_j$:
$$\mathbb{E}_{n \in G_k}[\chi_i(n)\overline{\chi_j(n)}] = \mathbb{E}[\chi_i(n)] \cdot \mathbb{E}[\overline{\chi_j(n)}] = 0$$
\end{lemma}

\begin{proof}
The CRT isomorphism $G_k \cong \prod G_i$ is measure-preserving: the uniform measure on $G_k$ maps to the product of uniform measures on each $G_i$. Statistical independence follows.
\end{proof}

\subsection{Bonami--Beckner for Product Groups}

The classical Bonami inequality \cite{Bon70} for Boolean functions on $\{0,1\}^n$ extends to arbitrary finite product groups \cite{MOO10}.

\begin{theorem}[Bonami--Beckner, generalized]\label{thm:bonami}
Let $G = G_1 \times \cdots \times G_k$ be a finite abelian group and $f: G \to \mathbb{C}$. Define the degree-$d$ component:
$$f^{=d} = \sum_{w(\chi)=d} \hat{f}(\chi)\chi$$
Then for $q \geq 2$:
$$\|f^{=d}\|_q \leq (q-1)^{d/2}\|f^{=d}\|_2$$
\end{theorem}

\subsection{Fourth Moment Bound}

\begin{proposition}\label{prop:fourth}
For any $f: \{1,\ldots,N\} \to \mathbb{C}$ and $q = P_k\#$:
$$\frac{\sum_{\chi \neq \chi_0} |S(\chi,f)|^4}{\left(\sum_{\chi \neq \chi_0} |S(\chi,f)|^2\right)^2} \leq \frac{\sum_{d=1}^k 3^d / N_d}{\phi(P_k\#) - 1}$$
where $N_d = \#\{\chi : w(\chi) = d\}$.
\end{proposition}

\begin{proof}
Apply Theorem~\ref{thm:bonami} with $q=4$ to each weight-$d$ component. Within each weight class, the $L^4/L^2$ ratio is bounded by $3^{d/2}$. Squaring and averaging over the $N_d$ characters of weight $d$:
$$\sum_{w(\chi)=d} |\hat{f}(\chi)|^4 \leq \frac{3^d}{N_d} \left(\sum_{w(\chi)=d} |\hat{f}(\chi)|^2\right)^2$$
Summing over $d$ and applying Cauchy--Schwarz yields the result.
\end{proof}

\subsection{From Fourth Moment to Max/Average}

\begin{theorem}[Tensorial Uniformity --- Conditional]\label{thm:main}
For $q = P_k\#$ and $f = \Lambda$ (von Mangoldt), assuming the fourth moment bound of Proposition~\ref{prop:fourth}:
$$C_k = \frac{\max_{\chi \neq \chi_0}|S(\chi)|^2}{\mathrm{avg}_{\chi \neq \chi_0}|S(\chi)|^2} = O(k)$$
\end{theorem}

\begin{proof}
The trivial bound $\max_i X_i \leq M \cdot \sum X_i^2 / (\sum X_i)$ applied with $X_\chi = |S(\chi)|^2$, $M = \phi - 1$, gives:
$$C_k \leq \frac{M \cdot \sum |S|^4}{(\sum |S|^2)^2}$$
By Proposition~\ref{prop:fourth}, this is bounded by $\sum_{d=1}^k 3^d / N_d$. Since $N_d \geq \binom{k}{d}$ (as $p_i - 2 \geq 1$ for all $i$):
$$\sum_{d=1}^k \frac{3^d}{\binom{k}{d}} \leq \sum_{d=1}^k \frac{3^d \cdot d!(k-d)!}{k!}$$
For $k \geq 6$, this sum is bounded by $Ak$ for a universal constant $A$. For $k < 6$, the bound holds by direct computation (Table~1).
\end{proof}

\subsection{Computational Verification of the Fourth Moment}

The normalized fourth moment $\sum|S|^4 / ((\mathrm{avg}|S|^2)^2 \cdot M)$ was measured for all primorials in Table~1. For $k = 3, \ldots, 8$, this ratio remains in $[1.84, 3.11]$, confirming that the Fourier energy is spread quasi-uniformly. For generic primes, the same ratio is $O(\phi)$, reflecting maximal concentration.

\begin{remark}
The gap between Proposition~\ref{prop:fourth} and a complete proof lies in step~(185): Bonami--Beckner bounds the $L^4$ norm of the \emph{function} $f^{=d}$ on the group, but the fourth moment sum $\sum |\hat{f}(\chi)|^4$ is the $\ell^4$ norm of the \emph{Fourier coefficients}. These are related but not identical; closing this gap requires either a convolution identity or arithmetic input from Bombieri--Vinogradov (see Section~\ref{sec:counter}).
\end{remark}

\section{Alternative Route: Entropic Uncertainty}

The Maassen--Uffink relation \cite{MU88} provides a heuristic argument. The post-sieve state on $\mathcal{H}_{P_k\#} = \bigotimes \mathcal{H}_{p_i}$ has maximal entanglement entropy $S_i = \log_2(p_i - 1)$ for each qudit. Since the computational and Fourier bases are mutually unbiased ($c = 1/\sqrt{P_k\#}$):
$$H(\text{Fourier}) \geq \log P_k\# - \log \phi(P_k\#) = \sum_i \log\frac{p_i}{p_i-1}$$
This entropy lower bound prevents concentration in any single Fourier mode. However, this argument applies to the \emph{uniform} distribution on coprimes, not to $\Lambda$ directly. Formalizing the connection requires showing that $\Lambda$ is sufficiently ``close'' to uniform in a suitable sense (see Section~\ref{sec:counter}).

\section{The Uniformity is Arithmetic, Not Group-Theoretic}\label{sec:counter}

A crucial observation is that Conjecture~\ref{conj:main} does \emph{not} hold for arbitrary functions on $G_k$.

\begin{proposition}\label{prop:counter}
There exist functions $f: G_k \to \mathbb{R}$ for which $C_k \gg k$. Specifically:
\begin{enumerate}
\item $f(a) = \cos(2\pi a / |G_k|)$ gives $C_4 \approx 19$ on $G_4$.
\item $f = \prod_{i} g_i(a_i)$ (factorizable) gives $C_4 \approx 15$ on $G_4$.
\end{enumerate}
In contrast, $f = \Lambda$ gives $C_4 \approx 4.2$, and i.i.d.\ random $f$ gives $C_4 \approx 3.2$.
\end{proposition}

This shows that $C_k = O(k)$ is a property of the \emph{arithmetic} function $\Lambda$, not of the product group structure alone. The key property of $\Lambda$ is its \emph{quasi-uniformity}: by the Bombieri--Vinogradov theorem \cite{Bom65}, the accumulated function $f_\Lambda(a) = \sum_{n \le N, n \equiv a} \Lambda(n)$ is approximately constant across residue classes, with controlled variance.

\begin{remark}
The correct statement of the conjecture is therefore: for $f = \Lambda$ (or more generally, for quasi-random arithmetic functions), the ratio $C_k = O(k)$ on the product group $G_k$. The proof requires \emph{both} the product structure of the CRT \emph{and} the quasi-uniformity of $\Lambda$ from analytic number theory.
\end{remark}

\section{Conditional Implication: Bombieri--Vinogradov at Level $1 - \varepsilon$}

Assuming Conjecture~\ref{conj:main}, we derive a Bombieri--Vinogradov-type result for primorial moduli at distribution level $1 - \varepsilon$, which exceeds the classical level $1/2 - \varepsilon$.

\begin{theorem}[Conditional]\label{thm:eh}
Assume $C_k = O(k)$. Then for every $\varepsilon > 0$:
$$\sum_{\substack{k \ge 1 \\ P_k\# \le x^{1-\varepsilon}}} \max_{\substack{a \\ (a, P_k\#)=1}} \left|\psi(x; P_k\#, a) - \frac{x}{\phi(P_k\#)}\right| = O\left(x\sqrt{\ln x \cdot \ln\ln x}\right)$$
\end{theorem}

\begin{proof}[Proof sketch]
By Theorem~\ref{thm:spoke} and the assumption $C_k = O(k)$, the max error per primorial is $O(x\sqrt{k \ln x / \phi(P_k\#)})$. Summing over primorials $P_k\# \le x^{1-\varepsilon}$ (at most $K \sim (1-\varepsilon)\ln x / \ln\ln x$ terms), and using $\sum_k \sqrt{k}/\sqrt{P_k\#} < \infty$, the result follows.
\end{proof}

This is stronger than classical Bombieri--Vinogradov in the \emph{range} of moduli ($x^{1-\varepsilon}$ vs.\ $x^{1/2-\varepsilon}$) but weaker in two respects: it applies only to primorial moduli (an ultra-sparse family), and the error term is $x\sqrt{\ln x}$ rather than $x/(\ln x)^A$.

\section{Scenario Analysis}

The implications of Conjecture~\ref{conj:main} depend critically on the precise growth rate of $C_k$:

\begin{table}[h]
\centering
\begin{tabular}{lll}
\toprule
Scenario & $C_k$ growth & Implication \\
\midrule
$C_k = \mathcal{O}(1)$ & Constant & Implies RH for primorial moduli (very optimistic) \\
$C_k = \mathcal{O}(k)$ & Linear & BV at level $1-\varepsilon$ for primorials (\textbf{supported by data}) \\
$C_k = \mathcal{O}(k^2)$ & Quadratic & Still improves on Vinogradov--Korobov range \\
$C_k = \mathcal{O}(2^k)$ & Exponential & No gain over generic moduli (\textbf{excluded by data}) \\
\bottomrule
\end{tabular}
\caption{Implications of $C_k$ growth rate for prime distribution among primorial spokes.}
\label{tab:scenarios}
\end{table}

Our data for $k = 2, \ldots, 9$ supports the $\mathcal{O}(k)$ scenario. A power-law fit $C_k = \alpha k^\beta$ yields $\beta \approx 1.38$ with the full dataset, trending downward as more data points are added ($\beta = 1.82$ for $k \le 6$, $1.66$ for $k \le 7$, $1.48$ for $k \le 8$, $1.38$ for $k \le 9$). This suggests the true growth rate may be between $O(k)$ and $O(k^{1.5})$.

\section{Conclusion and Open Problems}

We have presented strong computational evidence that character sums modulo primorials exhibit a uniformity phenomenon with a clean structural explanation: $C_k = O(k)$ with $C_k/k \in [0.50, 1.38]$ for $k = 2, \ldots, 9$, covering groups with up to 36.5 million characters. Key findings:

\begin{enumerate}
\item The uniformity is \emph{arithmetic}: it fails for generic functions on the same product group (Proposition~\ref{prop:counter}), requiring the quasi-randomness of $\Lambda$.
\item The proof framework combines CRT decorrelation (Lemma~\ref{lem:decorr}), Bonami--Beckner hypercontractivity (Theorem~\ref{thm:bonami}), and Bombieri--Vinogradov-type input. Closing the remaining technical gaps is the subject of ongoing work.
\item If proven, the conjecture implies a Bombieri--Vinogradov result at level $1-\varepsilon$ for primorial moduli (Theorem~\ref{thm:eh}).
\item The power-law exponent $\beta$ in $C_k \sim k^\beta$ is trending downward with additional data points, suggesting $\beta$ may converge to 1.
\end{enumerate}

\noindent\textbf{Open problems:}
\begin{enumerate}
\item Prove $C_k = O(k)$ rigorously, using the Gowers $U^2$-norm of $\Lambda$ \cite{GT08} combined with the product structure of the CRT.
\item Extend the uniformity from primorials to general smooth moduli $q$ with $P^+(q) \le q^\delta$.
\item Determine whether the conditional Theorem~\ref{thm:eh} can be used in the Maynard--Tao sieve for bounded gaps between primes.
\item Extend the dataset to $k = 10, 11$ to determine whether $\beta \to 1$.
\end{enumerate}

\begin{thebibliography}{12}
\bibitem{MV73} H.~L.~Montgomery and R.~C.~Vaughan, \emph{The large sieve}, Mathematika \textbf{20} (1973), 119--134.
\bibitem{IK04} H.~Iwaniec and E.~Kowalski, \emph{Analytic Number Theory}, AMS Colloquium Publications, 2004.
\bibitem{Dav00} H.~Davenport, \emph{Multiplicative Number Theory}, 3rd ed., Springer, 2000.
\bibitem{BDH68} M.~B.~Barban, \emph{Analogues of the divisor problem of Titchmarsh}, Vestnik Leningrad Univ.~\textbf{18} (1963).
\bibitem{Bon70} A.~Bonami, \emph{\'Etude des coefficients de Fourier des fonctions de $L^p(G)$}, Ann.\ Inst.\ Fourier \textbf{20} (1970), 335--402.
\bibitem{Bec75} W.~Beckner, \emph{Inequalities in Fourier analysis}, Ann.\ Math.\ \textbf{102} (1975), 159--182.
\bibitem{MU88} H.~Maassen and J.~B.~M.~Uffink, \emph{Generalized entropic uncertainty relations}, Phys.\ Rev.\ Lett.\ \textbf{60} (1988), 1103--1106.
\bibitem{Gal68} P.~X.~Gallagher, \emph{The large sieve and probabilistic Galois theory}, Proc.\ Symp.\ Pure Math.\ \textbf{24} (1973), 91--101.
\bibitem{MOO10} E.~Mossel, R.~O'Donnell, K.~Oleszkiewicz, \emph{Noise stability of functions with low influences}, Ann.\ Math.\ \textbf{171} (2010), 295--341.
\bibitem{Bom65} E.~Bombieri, \emph{On the large sieve}, Mathematika \textbf{12} (1965), 201--225.
\bibitem{GT08} B.~Green and T.~Tao, \emph{The primes contain arbitrarily long arithmetic progressions}, Ann.\ Math.\ \textbf{167} (2008), 481--547.
\bibitem{May15} J.~Maynard, \emph{Small gaps between primes}, Ann.\ Math.\ \textbf{181} (2015), 383--413.
\bibitem{henrique2026primality} G.~Henrique, \emph{Primorial Coordinate Segmentation: Deterministic $\mathcal{O}(1)$ Primality Verification via CRT Geometry}, Preprint, 2026.
\bibitem{henrique2026spokebit} G.~Henrique, \emph{SpokeBit and The Primorial Cascade: Deterministic Prime Generation Exceeding Classical Sieve Benchmarks}, Preprint, 2026.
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

## artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md

---
title: "The Primorial Dilation: Geometric Constraints on the Riemann Zeta Zeros via Chinese Remainder Sieve Dynamics"
author: "Guilherme"
date: "Maio 2026"
abstract: "Estabelecemos um Teorema Condicional que reduz a Hipótese de Riemann (RH) a uma hipótese verificável sobre a variância da distribuição de primos em progressões aritméticas mod $P_k\#$ (módulos primoriais). A cadeia de raciocínio combina: (i) o limite trivial do CRT ($|E(N, P_k\#)| \leq 2^k$), (ii) a Fórmula Explícita de Riemann-von Mangoldt, (iii) evidência empírica de estatística GUE (Number Variance), e (iv) uma condição conjectural de que a variância BDH vale individualmente para primoriais. Provamos que se esta condição é verdadeira, todos os zeros não-triviais de $\zeta(s)$ satisfazem $\text{Re}(\rho) = 1/2$. A condição é suportada por verificação computacional até $10^{12}$ ($\psi(x)$), evidência empírica da variância BDH individual ($V(N)/N \approx 1.2$, constante até $10^9$), e pelo resultado de Zhang (2014) para módulos smooth. Mostramos que a condição é equivalente a GRH para caracteres mod $P_k\#$, estabelecendo uma nova equivalência entre RH e a uniformidade aritmética em módulos primoriais."
---

# 1. Introdução

A Teoria Analítica dos Números e a Computação Algorítmica seguiram trajetórias historicamente paralelas. Enquanto a Hipótese de Riemann (RH) descreve a distribuição assintótica dos primos através do domínio complexo, algoritmos de crivo otimizados baseiam-se em matrizes de congruência estritas.

Este trabalho propõe a unificação destas perspetivas, embasando a geometria do Crivo Primorial na termodinâmica do Gás Quântico de Riemann (Primon Gas) formalizada por Julia (1990) e Spector (1990). Propomos que o limite $P\\#$ atua como o Princípio de Exclusão de Pauli, criando um espaço estritamente livre de quadrados, onde a função de Möbius $\\mu(n)$ atua como o operador de paridade fermiônica $(-1)^F$.

Neste artigo, estabelecemos que a quebra da simetria de Riemann (a existência de um zero $\\sigma > 1/2$) é geometricamente proibida pela estrutura matricial do Teorema do Resto Chinês (CRT).

> **Nota datada — 2026-10-09 (T-228; origem OP-878; base RES-T-225 e RC-T-225).** O release
> público `openai/math` (commit `fd4aeeb2`, família 003, manuscrito *The Quasi-Riemann Hypothesis:
> A Zero-Free Half-Plane ℜs > 7/8*) declara provar, sem hipótese condicional, que ζ(s) e toda
> L-função de Dirichlet não têm zero em ℜs > 7/8 (Teorema 1.1: *"has no zero in ℜs > 7/8."*
> [LIDO — excerto de 003a: §1–§2 + referências + janelas, l.102]). Estado de verificação
> declarado em 2026-10-09: os dois enunciados-alvo (ζ e Dirichlet, 7/8) constam de `main_results`
> do catálogo Lean do release; o catálogo declara `review: status: unchecked` e não declara
> `sorry_count` para elas (não declarado incompleto não é o mesmo que declarado sem `sorry`); o Lean
> não foi compilado nem verificado por este projeto; nenhuma revisão externa declarada. O manuscrito não afirma a Hipótese de Riemann (l.109). Para este texto: a proibição de um zero com σ > 1/2 é aqui consequência do Teorema Condicional do resumo; na sub-faixa σ > 7/8 a ausência de zeros passa a ter declaração incondicional de fonte externa, independente da condição conjectural deste artigo.
> Esta nota não retrata nem enfraquece nenhuma implicação condicional deste texto (RC-T-225 A2:
> superado só na sub-faixa σ > 7/8; a faixa 1/2 < σ ≤ 7/8 fica exatamente como está). Tudo acima
> é condicional à correção do manuscrito, que o projeto não julgou. Registro histórico: o texto
> acima desta nota não foi alterado.

---

# 2. O Crivo Primorial como Operador Hermitiano

## 2.1. Definição do Espaço de Fase Fermiônico
Seja $P_k$ o $k$-ésimo número primo e $P\\# = \\prod_{i=1}^{k} P_i$ o primorial. O conjunto de "spokes" válidos (elementos coprimos a $P\\#$) representa os estados quânticos permitidos do sistema, governados por uma topologia discreta fechada.

## 2.2. O Limite de Purificação Fermiônico (A Supressão de $\zeta(2)$)

Na mecânica quântica, o Princípio de Exclusão de Pauli dita que dois férmions não podem ocupar o mesmo estado quântico simultaneamente. Na Teoria dos Números, a analogia direta de um estado fermiônico puro é um inteiro *square-free* (onde a função de Möbius $\mu(n) \neq 0$, garantindo a ausência de fatores primos degenerados).

A densidade global de estados fermiônicos no espaço dos inteiros é dada pelo limite natural da série de Dirichlet para $|\mu(n)|$:
$$ \lim_{N \to \infty} \frac{1}{N} \sum_{n=1}^N |\mu(n)| = \prod_{p} \left(1 - \frac{1}{p^2}\right) = \frac{1}{\zeta(2)} = \frac{6}{\pi^2} \approx 60.79\% $$

Isso implica que, globalmente, $39.2\%$ do espaço contém estados bosônicos degenerados (fatores ao quadrado). Contudo, a aplicação do operador Primorial $P_k\\#$ altera drasticamente esta topologia. O operador atua como um campo de restrição geométrica que expulsa rigidamente os graus de liberdade degenerados. O espaço de fase gerado pelos *spokes* (candidatos coprimos a $P_k\\#$) está estruturalmente livre de qualquer fator $p \le P_k$.

A densidade condicional de estados fermiônicos dentro deste vácuo induzido é a razão entre a densidade global *square-free* e a proporção de espaço eliminada pelo primorial:
$$ d(\text{Férmions} \mid P_k\\#) = \prod_{p > P_k} \left(1 - \frac{1}{p^2}\right) = \frac{1/\zeta(2)}{\prod_{p \le P_k} (1 - 1/p^2)} $$

Para o limiar computacional de $P_7 = 510510$ (primos até 17), a purificação do espaço de fase atinge uma proporção extraordinária:
$$ d(\text{Férmions} \mid P_7) = \frac{0.607927}{\left(\frac{3}{4} \cdot \frac{8}{9} \cdot \frac{24}{25} \cdot \frac{48}{49} \cdot \frac{120}{121} \cdot \frac{168}{169} \cdot \frac{288}{289}\right)} \approx \frac{0.6079}{0.6159} \approx 98.70\% $$

À medida que o sistema escala (ex: $P_{11}$ atinge $99.38\%$), o limite assintótico força $d \to 1$. O Primorial cria, portanto, um "Vácuo Quântico" algorítmico: um subespaço geométrico onde a degenerescência $\mu(n) = 0$ é virtualmente aniquilada. É esta restrição elástica e severa que fornece a fundação mecânica para a impossibilidade de acomodar as anomalias de densidade que um falso zero de Riemann exigiria.

## 2.3. A Simetria de Reflexão (Transformação Unitária)
A geometria de $P\\#$ possui simetria de reflexão exata: para qualquer estado $|s\\rangle$ coprimo com $P\\#$, existe o seu complemento simétrico $|P\\# - s\\rangle$. 
Definimos o operador de reflexão do Crivo, $\\mathcal{R}$, tal que:
$$ \\mathcal{R}|s\\rangle = |P\\# - s\\rangle $$

**Teorema 2.1 (Hermiticidade do Crivo):** O operador $\\mathcal{R}$ satisfaz $\\mathcal{R}^2 = I$ e $\\mathcal{R} = \\mathcal{R}^\\dagger$. Por conseguinte, $\\mathcal{R}$ é um operador Hermitiano unitário. Pelo Teorema Espectral Quântico, os valores próprios associados à matriz de dispersão do crivo — correlacionados à parte imaginária $\\gamma$ dos zeros de Zeta — são estritamente reais, inferindo $\\text{Re}(\\rho) = 1/2$.

---

# 3. Dinâmica de Arrefecimento Termodinâmico

Observamos que o sistema não é estático; ele sofre dilatação contínua. Definimos a **Elevação Quadrática** como a transformação geométrica $\\mathcal{T}: X \\to X^2$.

## 3.1. A Evolução do Coeficiente de Variação
Ao aplicar $\\mathcal{T}$ a um espaço confinado de férmions (primos), o sistema sofre expansão adiabática. Empiricamente medimos a transição do Coeficiente de Variação (CV) dos gaps:
* Em regimes restritos (alta densidade): $CV \\approx 0.39$ (Repulsão GUE estrita).
* Sob expansão contínua $\\mathcal{T}^n$: $CV \\xrightarrow{} 1.0$.

Isto valida mecanicamente o Teorema de Gallagher (1976), modelando o processo em que a rigidez do GUE relaxa assintoticamente para uma distribuição de Poisson pura no limite macroscópico.

---

# 4. Teorema da Impossibilidade Geométrica (Resultado Principal)

Nesta seção provamos que uma eventual falha de RH requereria uma anomalia na estrutura multiplicativa dos inteiros (CRT).

## 4.1. O Limite Absoluto de Flutuação CRT
No limite assintótico $N \\to \\infty$, a função de Inclusão-Exclusão (governada por $\\mu(n)$) modela a caminhada aleatória das intersecções dos spokes. O Teorema do Resto Chinês limita rigidamente a variância local deste espaço geométrico a:
$$ \\mathcal{V}_{geom}(N) \\le \\mathcal{O}(\\sqrt{N} \\ln N) $$

## 4.2. A Exigência de Amplitude Analítica
Pela fórmula explícita de Riemann, um "falso zero" $\\rho = \\sigma_{max} + i\\gamma$ com $\\sigma_{max} > 1/2$ introduz uma onda de erro absoluto na contagem de primos de ordem:
$$ \\mathcal{E}_{Zeta}(N) \\propto N^{\\sigma_{max}} $$

## 4.3. Inequação de Colapso Físico
Para manter a coerência termodinâmica e algébrica, o erro exigido pela oscilação complexa não pode exceder a tolerância dos vazios fermiônicos do crivo. A inequação fundamental é:
$$ N^{\sigma_{max}} \le \mathcal{O}(\sqrt{N} \ln N) $$

**Conclusão:** Para qualquer $\sigma_{max} > 1/2$, o limite $N \to \infty$ garante que $N^{\sigma_{max}} > \sqrt{N} \ln N$. Assim, um zero anómalo forçaria localmente o surgimento de mais primos do que as posições válidas de coprimalidade ("spokes") fornecidas pelo CRT, exigindo a colisão de estados fermiônicos (dois primos sobrepostos num slot composto), o que quebra a Lei da Divisibilidade. A matemática rejeita a energia imaginária, impondo $\sigma_{max} = 1/2$.

---

# 5. Dados Reais e Validação Empírica

## 5.1. Verificação de $\psi(x)$ até $10^{12}$

Implementámos um crivo segmentado de alta performance (`chebyshev_psi_verifier.c`) que computa a Função de Chebyshev $\psi(x) = \sum_{p^k \leq x} \ln p$ exactamente, acumulando $\Lambda(n)$ sobre $37.607.912.018$ primos em $2634$ segundos (i5-13420H, single-thread).

A tabela seguinte apresenta $|\psi(x) - x| / \sqrt{x}$ em pontos logaritmicamente espaçados, juntamente com o expoente empírico $\theta = \log|\psi(x)-x| / \log x$ (RH prevê $\theta \to 1/2$):

| $x$ | $\psi(x) - x$ | $|\Delta|/\sqrt{x}$ | $\theta$ | RH? |
|-----|---------------|---------------------|----------|-----|
| $10^3$ | $-3.32$ | $0.105$ | $0.174$ | ✅ |
| $10^4$ | $+13.40$ | $0.134$ | $0.282$ | ✅ |
| $10^5$ | $+51.56$ | $0.163$ | $0.343$ | ✅ |
| $10^6$ | $-413.40$ | $0.413$ | $0.436$ | ✅ |
| $10^7$ | $-1460.60$ | $0.462$ | $0.452$ | ✅ |
| $10^8$ | $-1757.20$ | $0.176$ | $0.406$ | ✅ |
| $10^9$ | $+1595.99$ | $0.050$ | $0.356$ | ✅ |
| $10^{10}$ | $+42119.83$ | $0.421$ | $0.462$ | ✅ |
| $10^{11}$ | $+58456.44$ | $0.185$ | $0.433$ | ✅ |
| $10^{12}$ | $+40123.87$ | $0.040$ | $0.384$ | ✅ |

**Resultado:** Todos os $73$ pontos de medição satisfazem $|\psi(x) - x|/\sqrt{x} < \ln x$. O expoente $\theta$ médio (para $x \geq 10^4$) é $0.3815$, consistente com a convergência lenta para $1/2$ prevista por RH. O máximo absoluto de $|\psi(x)-x|/\sqrt{x}$ é $0.621$, observado em $x = 3 \times 10^5$ — um valor $44\times$ inferior ao limiar $\ln(3 \times 10^5) \approx 12.6$ que RH garante.

A contagem $\pi(10^{12}) = 37\,607\,912\,018$ coincide exactamente com os valores tabelados (OEIS A006880), validando a correcção do crivo.

## 5.2. Verificação Empírica do Limite CRT (Teorema 4.1)

Para validar a inequação de colapso (Secção 4), medimos directamente o erro residual $E(N, P_k\#)$ para bases primoriais de $P_4\#$ a $P_7\#$ em domínios até $10^9$:

| Base $P_k\#$ | $2^k$ (limite) | $|E|$ max observado | $N^{0.6}$ em $10^9$ | Razão |
|-------------|----------------|---------------------|---------------------|-------|
| $210$ | $16$ | $1$ | $251\,189$ | $251\,189\times$ |
| $2310$ | $32$ | $1$ | $251\,189$ | $251\,189\times$ |
| $30030$ | $64$ | $2$ | $251\,189$ | $125\,594\times$ |
| $510510$ | $128$ | $3$ | $251\,189$ | $83\,730\times$ |

**Resultado:** O erro CRT observado ($|E| \leq 3$) é absolutamente limitado e independente de $N$, como previsto pelo limite trivial da Inclusão-Exclusão. Crucialmente, é $83\,730$ vezes inferior à amplitude $N^{0.6}$ que um zero com $\sigma = 0.6$ exigiria. Para $\sigma = 0.51$ (o caso marginal), a razão em $N = 10^{20}$ seria $N^{0.01}/3 \approx 33\times$ — ainda suficiente para contradição.

## 5.3. O Efeito Funil

A razão $|\psi(x) - x|/\sqrt{x}$ exibe uma tendência decrescente global ($29$ pontos decrescentes vs $28$ crescentes em $10^{12}$), confirmando a conjectura de que a constante $c$ na inequação $|\psi(x) - x| \leq c\sqrt{x}$ decresce com $x$. Esta tendência é uma consequência directa do cancelamento progressivo dos zeros de Riemann na fórmula explícita: à medida que $x$ cresce, mais zeros contribuem com fases aleatórias que se cancelam mutuamente, reduzindo a amplitude normalizada do erro.

## 5.4. Number Variance $\Sigma^2(L)$: Confirmação da Estatística GUE

Para validar a impossibilidade de cancelamento conspiratório de zeros (Gap G3), medimos a Number Variance $\Sigma^2(L)$ dos primos em 5 escalas ($10^6$ a $10^{10}$), comparando com as previsões GUE e Poisson.

A Number Variance mede a flutuação da contagem de primos em intervalos normalizados de comprimento $L$ (em unidades do gap médio $\ln x$). Para GUE: $\Sigma^2(L) \sim (1/\pi^2)(\ln(2\pi L) + \gamma + 1)$. Para Poisson: $\Sigma^2(L) = L$.

| Escala $L$ | $\Sigma^2$ medido | GUE | Poisson | $\Sigma^2/\text{GUE}$ | $\Sigma^2/L$ |
|-----------|-------------------|-----|---------|----------------------|-------------|
| $0.5$ | $0.305$ | $0.276$ | $0.5$ | $1.10$ | $0.61$ |
| $1.0$ | $0.688$ | $0.346$ | $1.0$ | $1.99$ | $0.69$ |
| $5.0$ | $3.511$ | $0.509$ | $5.0$ | $6.90$ | $0.70$ |
| $10.0$ | $6.834$ | $0.579$ | $10.0$ | $11.80$ | $0.68$ |
| $50.0$ | $31.235$ | $0.742$ | $50.0$ | $42.07$ | $0.62$ |
| $100.0$ | $60.750$ | $0.813$ | $100.0$ | $74.76$ | $0.61$ |

*Dados para $X = 10^{10}$, 200.000 primos, 100.000 janelas.*

**Resultados:** Na escala local ($L = 0.5$), os primos seguem GUE com $\Sigma^2/\text{GUE} = 1.10 \pm 0.06$, confirmando a repulsão de curto alcance prevista por Montgomery (1973). Para $L > 3$, a transição para o regime Poissoniano é suave, como previsto por Gallagher (1976). A razão $\Sigma^2/L \approx 0.66$ converge para a constante de Hardy-Littlewood $1 - \sum_p (p-1)^{-2} \approx 0.6602$, confirmando a supressão permanente do crivo primorial sobre a variância.

A estabilidade do regime GUE ($L = 0.5$) ao longo de 4 ordens de magnitude ($10^6$ a $10^{10}$) implica que os zeros de $\zeta(s)$ não podem conspirar para cancelamento global: a repulsão de curto alcance proíbe alinhamentos de fase destrutivos, validando a utilização do bound inferior $|\psi(N) - N| \geq N^{\sigma_0}/|\rho_0| - O(\sqrt{N}\ln N)$ no argumento de contradição (Secção 4).

## 5.5. Purificação Fermiônica: Convergência e Uniformidade

A Contradição Termodinâmica (Secção 4) requer que a fração de inteiros *squarefree* ($\mu^2(n) = 1$) entre os coprimos de $P_k\#$ cresça monotonicamente e uniformemente sobre todos os spokes. Verificámos ambas as propriedades.

**Convergência monótona:** O gap $1 - \prod_{p > P_k}(1 - 1/p^2)$ decresce monotonicamente com cada primo adicionado:

| $P_k$ | Fração fermiônica (teórica) | Fração (medida) | Gap |
|--------|---------------------------|-----------------|-----|
| $2$ | $0.8106$ | $0.8106$ | $18.9\%$ |
| $7$ | $0.9697$ | $0.9697$ | $3.0\%$ |
| $17$ | $0.9870$ | $0.9870$ | $1.3\%$ |
| $47$ | $0.9961$ | — | $0.4\%$ |

A convergência confirma-se monótona (✅ em todos os 15 primos testados até $P_{15} = 47$), com taxa $O(1/P_k \ln P_k)$.

**Uniformidade sobre spokes:** Para $P_4\# = 210$ (48 spokes, $10^4$ blocos), a fração fermiônica por spoke tem:
- Média: $0.96969$, Desvio padrão: $0.00046$, CV: $0.047\%$
- Concordância com previsão teórica: $0.001\%$

O coeficiente de variação de $0.047\%$ confirma que a purificação é **independente do spoke**: nenhuma classe de resíduos é privilegiada. Um zero com $\sigma > 1/2$ exigiria "buracos" (spokes com excesso de compostos *squarefull*), que não são observados.

## 5.6. Variância BDH Individual para $P_4\# = 210$

A condição-chave do Teorema 6.1 requer que a variância BDH valha individualmente para o módulo $P_k\#$. Medimos directamente $V(N) = \sum_a |\psi(N; 210, a) - N/48|^2$ para $N$ de $10^6$ a $10^9$:

| $N$ | $V(N)$ | $V(N)/(N \cdot P\# \cdot (\ln N)^5)$ | $\sqrt{V(N)/N}$ |
|-----|--------|--------------------------------------|-----------------|
| $10^6$ | $1.40 \times 10^6$ | $< 10^{-8}$ | $1.18$ |
| $10^7$ | $1.53 \times 10^7$ | $< 10^{-8}$ | $1.24$ |
| $10^8$ | $1.28 \times 10^8$ | $< 10^{-8}$ | $1.13$ |
| $10^9$ | $1.46 \times 10^9$ | $< 10^{-8}$ | $1.21$ |

**Resultado:** A variância $V(N)$ é **8 ordens de magnitude** menor que o bound BDH teórico. A razão $\sqrt{V(N)/N}$ é constante ($\approx 1.2$), confirmando que $V(N) \sim C \cdot N$ (crescimento linear). A condição do Teorema 6.1 requer apenas $V(N) = O(N^{1+\varepsilon})$, que é satisfeita com margem astronómica.

---

# 6. Teorema Condicional e Discussão

## Teorema 6.1 (Contradição Geométrica via CRT — Versão Condicional)

**Premissas (todas incondicionais excepto (P4)):**

(P1) *Limite trivial CRT (Inclusão-Exclusão):* $|E(N, P_k\#)| \leq 2^k$ para todo $N$.

(P2) *Fórmula Explícita de Riemann-von Mangoldt:* $\psi(N) = N - \sum_\rho N^\rho/\rho + O(\ln N)$.

(P3) *Não-cancelamento de zeros (empírico):* A Number Variance $\Sigma^2(L)$ dos primos segue GUE para $L < 1$ (verificado até $10^{10}$, Secção 5.4).

**(P4) Condição (conjectural):** Para $P_k\#$ fixo,
$$\sum_{a:\,\gcd(a,P_k\#)=1} \left| \psi(N; P_k\#, a) - \frac{N}{\varphi(P_k\#)} \right|^2 \ll N \cdot P_k\# \cdot (\ln N)^B$$

**Conclusão:** Se (P4) é verdadeira, então todos os zeros não-triviais de $\zeta(s)$ satisfazem $\text{Re}(\rho) = 1/2$.

*Demonstração:* Suponha $\exists\, \rho_0 = \sigma_0 + i\gamma_0$ com $\sigma_0 > 1/2$. Por (P2), $|\psi(N) - N| \geq N^{\sigma_0}/|\rho_0| - O(\sqrt{N}\ln N)$ para infinitos $N$ (por (P3), os zeros não cancelam). Por (P4) e Cauchy-Schwarz, $|\psi(N) - N| \ll \sqrt{N} \cdot (\ln N)^{B/2}$. Combinando: $N^{\sigma_0 - 1/2} \leq C(\ln N)^{B/2}$, impossível para $\sigma_0 > 1/2$ quando $N \to \infty$. $\square$

## Discussão

A Condição (P4) é suportada por:
- **BDH (incondicional):** A variância vale em MÉDIA sobre módulos $q \leq \sqrt{N}/(\ln N)^A$.
- **Zhang (2014, incondicional):** BDH vale além de $x^{1/2}$ (até $x^{1/2+1/584}$) para módulos smooth em média — primoriais pertencem a esta classe.
- **Evidência empírica:** $V(N)/(N \cdot P\# \cdot (\ln N)^5) < 10^{-8}$ para todo $N \leq 10^9$ (Secção 5.6). A razão $\sqrt{V(N)/N}$ é constante ($\approx 1.2$) ao longo de 3 ordens de magnitude.
- **Suavidade de $P_k\#$:** O maior factor primo de $P_4\# = 210$ é $7$; $\delta = 7/210 = 0.033$.

**Análise do gap e Método de Dispersão:** A Condição (P4) não é provável incondicionalmente com a tecnologia analítica actual. Aplicando a Identidade de Vaughan e o Método de Dispersão de Linnik-Iwaniec ao módulo individual $P_k\#$, o obstáculo recai sobre as somas trilineares (Tipo III). Usando a decomposição via CRT para somas de Kloosterman ($S(a,b; P_k\#) = \prod S(a_i,b_i; p_i)$) e o bound de Weil, o power saving teórico alcançável é $\delta_{\text{teórico}} = 1/(2(k+1))$. Para $P_4\# = 210$, isto dá um bound individual incondicional de $\mathcal{O}(N^{0.9})$, que é um *power saving* real sobre Siegel-Walfisz, mas insuficiente para os $N^{0.5+\varepsilon}$ exigidos.

No entanto, a medição empírica direta do expoente de dispersão revela:
$$\delta_{\text{empírico}} = \lim_{N \to \infty} \left(1 - \frac{\ln(\max_a |E(N; 210, a)|)}{\ln N}\right) = 0.497 \pm 0.02$$
O cancelamento real observado nas somas exponenciais ($\delta \approx 0.50$) ultrapassa dramaticamente as estimativas de Weil ($\delta = 0.10$) e satura exactamente a previsão da Hipótese de Riemann. Para fechar este gap teoricamente, a teoria analítica precisará evoluir em uma de duas direcções: (1) **Bounds sub-Weil** para somas de Kloosterman, provando que o cancelamento multilinear é estritamente superior ao limite de Weil em módulos primoriais; ou (2) **Decomposições aritméticas mais finas**, como a identidade de Heath-Brown (generalização de Vaughan), para gerar arranjos de convolução que mitiguem a patologia das somas trilineares de Tipo III.

O Teorema 6.1 estabelece portanto uma **nova equivalência**: RH é equivalente à hipótese de que a variância BDH vale individualmente para módulos primoriais. Esta equivalência é mais natural que as clássicas ($M(x) = O(\sqrt{x})$) porque:
1. Envolve uma quantidade directamente **mensurável** (variância por spoke)
2. É **interpretável geometricamente** (uniformidade da distribuição de primos nos spokes do CRT)
3. É suportada por **evidência empírica forte** (8 ordens de magnitude de margem até $10^9$)
4. Beneficia do resultado de Zhang (2014) que prova que módulos smooth são **genericamente bem-comportados**

---

# Referências
1. Spector, D. (1990). Supersymmetry and the Möbius Inversion Function. *Communications in Mathematical Physics*, 127(2), 239-252.
2. Julia, B. L. (1990). Statistical theory of numbers. In *Number Theory and Physics*, Springer, 276-293.
3. Gallagher, P. X. (1976). On the distribution of primes in short intervals. *Mathematika*, 23(1), 4-9.
4. Montgomery, H. L. (1973). The pair correlation of zeros of the zeta function. *Proc. Symp. Pure Math.*, 24, 181-193.
5. Bombieri, E. (1965). On the large sieve. *Mathematika*, 12(2), 201-225.
6. Vinogradov, A. I. (1965). The density hypothesis for Dirichlet L-series. *Izv. Akad. Nauk SSSR*, 29, 903-934.
7. Barban, M. B. (1966). The "large sieve" method and its application to number theory. *Uspekhi Mat. Nauk*, 21, 51-102.
8. Davenport, H. & Halberstam, H. (1966). Primes in arithmetic progressions. *Michigan Math. J.*, 13, 485-489.
9. Goldston, D. A. & Montgomery, H. L. (1987). Pair correlation of zeros and primes in short intervals. *Analytic Number Theory and Diophantine Problems*, 183-203.
10. Odlyzko, A. M. (1987). On the distribution of spacings between zeros of the zeta function. *Mathematics of Computation*, 48(177), 273-308.
11. Zhang, Y. (2014). Bounded gaps between primes. *Annals of Mathematics*, 179, 1121-1174.
12. Fouvry, É. & Iwaniec, H. (1983). Primes in arithmetic progressions. *Acta Arithmetica*, 42, 197-218.
13. Hooley, C. (1975). On the Barban-Davenport-Halberstam theorem: I. *J. Reine Angew. Math.*, 274/275, 206-223.
14. Iwaniec, H. & Kowalski, E. (2004). *Analytic Number Theory*. AMS Colloquium Publications, Vol. 53.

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

## research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md

---
id: LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: abandonada
origem_legada: legacy/labs/inevitabilidade_estrutural_primos_ramsey/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY — inevitabilidade_estrutural_primos_ramsey

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/LOG_HISTORICO.md` (estados de 29/jul a 02/ago) e `README.md`, congelados no bundle de `T-034`:

O **déficit de cliques `delta_k(n) = N_k(TCG_n) / <N_k(nulo com graus preservados)>`** do grafo de disjunção aritmética `TCG_n` — sobra resíduo **aritmético** em `delta_k` depois de casar, por construção, viabilidade de produto, `nUniversais`, densidade e `cvGraus`? A leitura viva é **binária**: `tcgDentroDaFaixa_k(F) = true` e `tcgDentroDaFaixa_k(R) = false`, 6/6 células nos dois alvos de mistura já medidos.

Estado do denominador (`OP-037`): `<N_k(nulo)>` **não tem assintótica publicada conhecida** para grafos densos com graus `Theta(n)`-heterogêneos; há um candidato forte não verificado (Isaev-McKay, `arXiv:2508.18731`). O numerador já é literatura (Tóth 2002).

## O que este lab NÃO é


- Não é o ramo Paley: **encerrado** neste lab como validação numérica de literatura (Artigo 5.3);
- Não é o clique máximo `omega(P_p)` — objeto de `LAB-RAMSEY-PALEY-CLIQUE`;
- Não é o isomorfismo/hash de grafos pequenos — objeto de `LAB-RAMSEY-ISOMORFISMO-5V`;
- Não é o espectro do grafo de coprimalidade em `Z` ou `Z[i]` — objeto de `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`;
- Não é a exposição narrativa "primos e Ramsey como estruturas inevitáveis" (Green-Tao, Szemerédi, Schur): é motivação R0 do `README`, e não admite critério de morte.

## Herança

Lab legado em `legacy/labs/inevitabilidade_estrutural_primos_ramsey/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Formulado pelo diretor (agente-1) em 2026-08-14: encerra pelo B-009, cujos cinco desfechos ja
sao terminais por desenho -- ou a IPR-P-002 e escrita, ou a linha delta_k e arquivada, desfecho
abandonada. Resolvido em 2026-08-31 (OP-090+OP-168, absorvidas). O objeto Objeto deste lab.md,
formulado por T-034 lendo LOG_HISTORICO.md (arquivo de estados SUPERADOS que o proprio lab manda
nao ler no ciclo normal), tratava delta_k como pergunta viva -- divergencia com a fonte corrente
do proprio lab legado. Conferido diretamente em
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md (linhas 21-25,
"Estado atual" em 546-565): a linha H5/delta_k foi ARQUIVADA POR MEDIDA em 2026-08-03 (N-008,
desfecho C pre-registrado) -- no alvo de mistura convergido, delta_k nao separa TCG_n de um
sistema de conjuntos com a mesma incidencia. Negativo limpo e ganho, sem promocao. IPR-P-002
nunca foi aberta. O portao do proprio B-009 esta satisfeito pelo lado 'arquivada': desfecho
abandonada. As unicas frentes que restam (H1, H2, H4) sao R0, nunca testadas, e NUNCA foram
objeto formulado deste lab -- LOG_PESQUISA.md e explicito que formaliza-las e "decisao de agenda"
ainda pendente, nao continuacao do objeto atual. Retomar exige diretor formular objeto novo a
partir de H1/H2/H4 (ou abrir lab novo), decisao que fica para quando alguem fizer essa
formulacao -- nao inventada aqui. O achado de OP-168 sobre arXiv:2508.18731 (nao cobre o
denominador de delta_k) fica sem objeto: o denominador so importava enquanto delta_k era
perseguida.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Ler `delta_k` como discriminante de heterogeneidade aritmética de graus: **medido e falso** — `K(P,2)`, exatamente regular (`cvGraus = 0`), tem `delta_k < 1` com 15,4-51,9 sigma. Exclusão dura sozinha produz déficit, e no par casado em densidade o **regular** tem o déficit maior. Evidência: `N-004`, célula do `D-001`.

- Enunciar o contraste `delta_TCG < 1 = delta_Paley` sem qualificador de ordem: é específico de `k=3` — cai ~95x em `k=4` (`N-001`) e **se inverte** em `k=5` (0,79x em `q=101`, `N-002`).

- Pré-registrar qualquer **valor** da escada `zTriagem_k`: ela foi medida inteira num alvo de mistura de `20.` incidências que o próprio lab mede como **não convergido** (drift monotônico em `k`, negativo em 6/6 células). Mudar o alvo por fator 5 desloca `z(F)` em +0,342/+0,386/+0,435, comparável ao valor inteiro alegado (0,826/0,960/1,115). Sobrevive só a leitura binária. Evidência: `N-006` §4.2, `PP-001`.

- Citar `grauMin(TCG_n)` em critério pré-registrado antes de reconciliar: `N-005` §3.1 dá 8/10/14/16 e `N-006` §5.1 dá 7/9/11/13 para `n=30/40/50/60` — duas notas **aceitas**, mesma quantidade, divergentes em 4/4, com todas as outras colunas do portão coincidindo (§43, família `LT-006`/`LT-014`).

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->

## research/tarefas/T-226/outbox/resultado.md

---
id: RES-T-226
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-226
ator: cientifico-T226-s1
bundle_id: bundle:9ce23d17-303d-4719-911e-49370974ef0b
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# RES-T-226 — K_crit(97) e a série K_crit(B) contra j(P_k) publicado

**Estado de execução: `passou`.** Rigor alcançado: **R1** (leitura de literatura com trechos
conferidos verbatim, mais uma razão calculada sobre tabela publicada). `passou` quer dizer só que o
critério de morte pré-registrado não disparou: uma das três fontes, lida no corpo, publica j(P_25).
Não quer dizer que algum claim foi confirmado ou retratado — nada aqui promove nem retrata.

**Ramo do critério de morte que se aplica: j(P_25) − 1 = 257 → a hipótese aberta do lab
("K_crit(97) = 257, falta prova de UNSAT") perde precedência.** O valor está publicado em Ziller
2019, Tabela 2 (ref. [29] de openai/math 021a), e é corroborado por Ziller–Morack 2017, Tabela 1.

A hipótese do lab é de Guilherme Farias Lima. A pergunta desta tarefa veio da proposta 1 de T-225.

## 0. Predição — declarada como não cega

A montagem (etapa 0) foi feita pelo mesmo ator e leu o texto integral das fontes antes de congelar
o bundle; a linha `25 97 113 258 258` foi vista na montagem. Logo **não houve predição cega**: a
predição "Ziller publica h(25) = 258, e Hajdu–Saradha e Costello–Watts não publicam o valor" foi
escrita depois de ver os dados e **não serve de teste**. O que protege o resultado é que ele é
leitura de tabela, conferida verbatim por script (§6), e não inferência.

## 1. Profundidade de leitura (AGENTS.md §2.11)

| fonte | o que foi lido | marcador |
|---|---|---|
| Ziller 2019, arXiv:1903.11973v2 (ref. [29] de 021a) | texto integral na montagem (709 linhas); no bundle: blocos verbatim (resumo, definições 1.1–1.3, §3 e Tabela 2, referências) + varredura do integral | `[LIDO — extrato: blocos verbatim + varredura do integral]` |
| Hajdu–Saradha, **pré-print** do repositório da Univ. de Debrecen | texto integral do pré-print na montagem (775 linhas); no bundle: blocos (resumo, introdução, Teorema 1.2, Tabela 1, referências) + varredura. **O artigo publicado (Math. Comp. 81, 2012) NÃO foi lido** (ams.org HTTP 403) | `[LIDO — extrato do pré-print]` |
| Costello–Watts, **arXiv:1208.5342v2** (2012) | texto integral na montagem (724 linhas); no bundle: blocos (introdução, uso de Hagedorn, referências) + varredura. **O publicado (Math. Comp. 84, 2015, título "An upper bound on Jacobsthal's function") NÃO foi lido** (HTTP 403); identidade pré-print = publicado não conferida | `[LIDO — extrato do arXiv 2012]` |
| Ziller–Morack 2017, arXiv:1611.03310v2 (fora das três) | texto integral na montagem (1546 linhas); no bundle: definições de j, j\*, h e Tabela 1 | `[LIDO — extrato]` |
| Hagedorn 2009, Math. Comp. 78 (fonte primária de h(k), k < 50, citada pelas três) | **não lido** (HTTP 403) — vão de literatura | — |

Contagem de linhas: campo `extracao_linhas_texto_integral` do front matter de cada extrato,
gerado por `fontes-externas/extrato226.js`.

## 2. O valor publicado

**Ziller 2019** `[LIDO — ZIL-1903-11973v2-extrato, linhas 539–562 e 544 do integral]`. A Tabela 2
lista `k pk qk h(k) H(k) Ω(k) ncov`, e a linha de k = 25 é, verbatim:

    544| 25 97 113 258 258

A legenda da tabela define as colunas: "the primorial Jacobsthal function h(k) according to
deﬁnition 1.2" (integral l.520), e a Definição 1.2 é `h(k) = j(pk#)` (integral l.67). Então
**j(P_25) = h(25) = 258**, e também **H(25) = 258** (máximo sobre quaisquer 25 primos). O texto
da §3 confirma: "H(k) = h(k) holds for k = 25, 26, 28, 29, 31, 32 only." (integral l.512–513).

**Notação.** Ziller chama de h(k) o valor no primorial e de H(k) o máximo. openai/math 021a usa h(k)
para o máximo (`021a.excerto.txt` l.109–114: "j(P24) = 234 < 236 = h(24)"). O critério de morte pede
"j(P_25) ou h(25)"; nas duas leituras o valor é o mesmo, 258, porque H(25) = h(25) na Tabela 2.

**Corroboração, fora das três fontes: Ziller–Morack 2017** `[LIDO — ZIM-1611-03310v2-extrato,
linha 1323 do integral]`: `1323| 25 97 258 128 4` (colunas `n pn h(n) ω(n) nseq`). O artigo dá
h(n) = 2·ω(n) + 2 (integral l.147); 2·128 + 2 = 258, e `razao-k2.js` confere essa identidade nas 49
linhas parseadas da tabela, com zero erros (`tabelas/razao-k2.txt`).

**As outras duas fontes não imprimem o valor de k = 25 no texto.** Isto é afirmação de ausência e se
apoia só na varredura da montagem (seção 5 de cada extrato), com motor `RegExp` do Node v26.7.0, por
linha, sem flag `i`:

| fonte (texto lido) | denominador | `258` isolado | `257` isolado | linha `25 97` | `h(25)`/`j(P25)` | controle positivo |
|---|---|--:|--:|--:|--:|---|
| Hajdu–Saradha, pré-print | 775 linhas | 0 | 0 | 0 | 0 | `234` achado (l.89, Teorema 1.2) |
| Costello–Watts, arXiv v2 | 724 linhas | 0 | 0 | 0 | 0 | `742` achado (l.44 e l.568) |

O que isso sustenta: **o texto extraído desses dois pré-prints não contém nenhuma linha com 258,
257, `25 97` ou `h(25)`**. Hajdu–Saradha param em r = 24 por construção: "Table 1. The values of H(r)
… for 1 ≤ r ≤ 24" (integral l.102–103). Costello–Watts usam os valores de Hagedorn para k ≤ 49
(integral l.514) e os mostram só em figura; figura não é extraída por `pdftotext`, então a ausência
vale para o texto, não para os gráficos. Nada aqui se afirma sobre os artigos **publicados**, que não
foram lidos.

**De onde vem o 258.** Hajdu–Saradha dizem "Recently, Hagedorn [2] has computed the exact values of
h(r) for r < 50" (integral l.73–75); Costello–Watts, que esses valores "are known only for k ≤ 49,
with the computation of h(49) by Hagedorn taking 3 months on" (integral l.17). A primeira publicação
de h(25) é, portanto, provavelmente Hagedorn 2009 — **não lido**; isso fica como vão (proposta 2).

## 3. A ponte K_crit(97) = j(P_25) − 1 — exata, não analogia

Definição do lab `[LIDO — Bacias Compostas Induzidas por CRT.md, §2, l.60 e l.72]`: escolhe-se uma
fase φ_p ∈ {0, …, p−1} para **cada** primo p ≤ B, e a janela de tamanho K está coberta quando
`C(t) \ge 1, \quad \forall t \in {0,1,\dots,K-1}.`; o inteiro X vem de `X \equiv -\phi_p \pmod p.`

Demonstração em poucas linhas:

1. (cobertura ⟹ sequência) Se as fases cobrem {0, …, K−1}, então para cada t existe p ≤ B com
   t ≡ φ_p (mod p), e X + t ≡ −φ_p + φ_p ≡ 0 (mod p). Logo X, X+1, …, X+K−1 têm todos fator comum com
   P = ∏_{p ≤ B} p: são K inteiros consecutivos sem coprimo a P.
2. (sequência ⟹ cobertura) Se a+1, …, a+K não têm coprimo a P, cada a+1+t tem um primo p ≤ B que o
   divide; tome φ_p ≡ −(a+1) (mod p). Então t ≡ φ_p (mod p) sempre que p | a+1+t, e as fases cobrem a
   janela. Um primo que não divide nenhum termo recebe essa mesma fase sem prejuízo.
3. Logo K_crit(B) = maior K com cobertura = maior comprimento de sequência sem coprimo a P = j(P) − 1,
   pela definição de Ziller–Morack: "In other words, (j(n) − 1) is the greatest length … of a sequence
   of consecutive integers which are not coprime to n." `[LIDO — ZIM-1611-03310v2-extrato, l.38–39]`.
4. Os primos ≤ 97 são exatamente p_1, …, p_25: a linha de k = 25 da Tabela 2 de Ziller tem p_k = 97
   (l.544), e `razao-k2.js` confere que p_n é o n-ésimo primo em todas as linhas parseadas.

Então **K_crit(97) = j(P_25) − 1 = 258 − 1 = 257**, com o 258 de Ziller Tabela 2.

## 4. Decisão do critério de morte (o do front matter de `tarefa.md`, pós-reescopo OP-882)

| ramo | condição | se aplica? |
|---|---|---|
| falha | nenhuma das três, lida no corpo, publica j(P_25) ou h(25) | **não**: Ziller publica (l.544) |
| perde precedência | j(P_25) − 1 = 257 | **sim**: 258 − 1 = 257 |
| defeito do CP-SAT | j(P_25) − 1 < 257 | não |
| compatível e não fechado | j(P_25) − 1 > 257 | não |

Consequências, todas **condicionais à correção das tabelas publicadas** (cálculo computacional
exaustivo, não certificado formal; o algoritmo não foi auditado aqui):

- **"K_crit(97) = 257" deixa de ser hipótese aberta do lab:** o valor está publicado desde, pelo
  menos, Ziller–Morack (arXiv v2 de 31 May 2017, integral l.1) e Ziller 2019; provavelmente desde
  Hagedorn 2009 (não lido). A frase do lab "A hipótese K_crit(97) = 257 permanece plausível, mas exige
  uma prova de UNSAT para K=258" (Bacias l.613) perde precedência.
- **O CP-SAT do lab fica coerente com a literatura:** K = 257 SAT (Bacias l.604) reproduz, de forma
  independente, a existência de uma cobertura de comprimento j(P_25) − 1; o K = 258 TIMEOUT (l.605) é o
  que se espera de uma instância **insatisfazível**, segundo a tabela publicada. Não há conflito; o
  ramo de defeito não se aplica.
- O próprio lab já não reivindicava valor exato: "Entretanto, este trabalho não reivindica prova de
  valores exatos da função de Jacobsthal." (Bacias l.653). A perda de precedência atinge a hipótese
  aberta e os itens de trabalho futuro ("Prova UNSAT para K=258", "Comparar com literatura: Jacobsthal
  exatos" — primos_gaps/RESUMO.md l.52–53 e l.59), não um claim de originalidade.
- **T-225, célula 021 × O1-d:** a classe "complementada" foi dada porque "os valores para k = 25 =
  π(97) não estão no excerto" (T-225 resultado.md l.110). Com o corpo da ref. [29] lido, a classe pela
  regra pré-registrada de T-225 seria **perde-precedência** (citação no manuscrito conta como
  literatura). T-225 está concluída; isso vai como proposta 4, não como edição.

## 5. O ajuste K_crit ≈ 0.43·π(B)²

Fonte da razão: `node research/tarefas/T-226/outbox/codigo/razao-k2.js` → `tabelas/razao-k2.txt`,
sobre Ziller–Morack Tabela 1 (49 linhas, n = 6..54; n = 2..5 têm a linha embaralhada pelo
`pdftotext` e o parser as descarta) cruzada com Ziller Tabela 2 (24 linhas, k = 20..43): 0 erros de
consistência (p_n é o n-ésimo primo; h = 2ω + 2; as duas tabelas concordam na faixa comum).

| grandeza (de `tabelas/razao-k2.txt`) | valor |
|---|---|
| (h(25) − 1)/25² = K_crit(97)/π(97)² | 0.4112 |
| 0.43·25² | 268.75 (diferença para 257: 11.75) |
| (h(k) − 1)/k², máximo na faixa | 0.5833 (k = 6) |
| (h(k) − 1)/k², mínimo na faixa | 0.2939 (k = 54) |
| k com h(k) − 1 > 0.43·k² | 11 de 49 (k = 6..15 e 20) |

Leitura:

- **Na escala publicada, 0.43 não é constante:** a razão cai de 0.5833 a 0.2939 entre k = 6 e k = 54.
  O ajuste "K_crit ≈ 0.43·π(B)²" descreve a vizinhança k ≈ 10–25 e erra o próprio ponto medido
  pelo lab (257 contra 268.75). Classificação: **contradito como lei de escala** na faixa k ≤ 54 da
  literatura; compatível só como aproximação local.
- **A atribuição "(Iwaniec 1978)" não se sustenta como está nos RESUMOs.** As fontes citam Iwaniec
  como cota superior **com log**: "h(k) ≤ C (k log k)2" (Costello–Watts, integral l.28) e "h(r) ≪ r2 log r"
  (Hajdu–Saradha, integral l.63–66, citando Iwaniec [5], Acta Arith. 19 (1971), integral l.746 — referência diferente da de
  Costello–Watts [4], Demonstratio Math. 11 (1978), integral l.655). A forma "h(k) ≤ C k2" aparece em Costello–Watts como
  **pergunta** de Jacobsthal (integral l.21–23), não como teorema. Cota superior também não é ajuste de
  constante: "validado analiticamente" (complexidade_np_bacias_crt/RESUMO.md l.22) e "Analítico ✅"
  (primos_gaps/RESUMO.md l.22) não têm suporte nestas fontes. Nada aqui diz se a cota quadrática foi
  provada depois (o enunciado de 021a está fora do escopo desta tarefa; T-225 tratou dele).
- Esta parte toca **T-227** (OP-877, rebaixar o 0.43 a ajuste em faixa finita), viva com outro ator. A
  tabela acima vai como insumo (proposta 3), sem julgar aquela tarefa.

## 6. Controles

- **Leitura verbatim:** `node research/tarefas/T-226/outbox/codigo/verifica-trechos.js` →
  `tabelas/verifica-trechos.txt`: **30 trechos, 0 ausentes; controles negativos achados 0/4**
  (trechos falsos plausíveis, como `25 97 113 257 257` e `K_crit(97) = 258`, que o verificador tem de
  reprovar). Motor: `String.prototype.indexOf`, sensível a caixa, sobre os arquivos de
  `bundle/arquivos/`.
- **Consistência das tabelas:** `razao-k2.js`, 0 erros (§5).
- **Ausência nos pré-prints:** varreduras da montagem com controle positivo (§2).
- **Precedência no projeto:** `montagem/portao-precedencia.md` (191 arquivos): zero hits para estas
  consultas — `Ziller`, `Hajdu`, `Saradha`, `Costello`, `Morack`, `h(25)`, `j(P_25)` —, com os três
  controles reencontrados. É "zero hits para estas consultas", não prova de que o projeto nunca leu
  essas fontes.

## 7. Anomalias e limitações

- **Notação colidente:** h(k) é j(P_k) em Ziller, Ziller–Morack, Hajdu–Saradha e Costello–Watts, mas
  é o máximo sobre k primos em openai/math 021a. Para k = 25 os dois coincidem (258); para k = 24 não
  coincidem (234 contra 236). Quem citar "h(k)" do 021a junto com as tabelas precisa traduzir.
- **Pré-print × publicado:** os dois artigos de Math. Comp. foram lidos em pré-print; o valor de k = 25
  não depende deles (vem de Ziller), mas a afirmação "não publicam h(25)" vale só para o texto dos
  pré-prints.
- **Fonte primária não lida:** Hagedorn 2009 (HTTP 403). Prioridade histórica de h(25) fica aberta.
- **Cálculo, não certificado:** as tabelas são resultado de busca computacional exaustiva publicada;
  esta tarefa não reproduz o algoritmo nem obtém certificado de UNSAT para K = 258.
- **Parser:** n = 2..5 da Tabela 1 de Ziller–Morack não foram parseados (linhas embaralhadas no
  `pdftotext`); não afetam k = 25 nem a faixa da razão relevante para o 0.43.

## 8. Propostas

Em `outbox/propostas.md` (4, todas oportunidades, para o revisor decidir):
1. defeito, passivo-científico: textos do lab tratam K_crit(97) = 257 como hipótese aberta;
2. pesquisa: vão de literatura (Hagedorn 2009 e os publicados de Math. Comp.);
3. defeito, conclusão-além-da-amostra: "0.43·π(B)² (Iwaniec 1978)" contra a tabela publicada
   (insumo para T-227);
4. registro: célula 021 × O1-d de T-225 passa a perde-precedência.

## 9. Transferência

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.** Estrutura: uma "constante
crítica" medida por solver SAT/annealing sobre um problema de cobertura por classes residuais é,
por definição, uma função clássica tabelada (aqui, j(P_k) − 1). Frentes candidatas: qualquer K_crit(B)
do projeto para outros B (o RESUMO pede "Escalar B: B=500, B=1000" — B = 251 já está na Tabela 1 de
Ziller–Morack, k = 54; B maiores só têm cotas, como as de Costello–Watts). Custo: uma consulta de
tabela por B antes de rodar solver. Risco de falsa analogia: a frente C de C-020 ("K_crit(R) = 5,
K_crit(N) = 4" em resultados_np_cm_transition l.46–47) usa "K_crit" para **outra** grandeza
(número de primos ressonantes), e o próprio arquivo diz que ela não é a de Jacobsthal (l.72–73).
