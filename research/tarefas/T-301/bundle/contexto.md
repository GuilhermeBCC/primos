---
id: bundle:3c500d6f-b14f-4af0-96eb-9b0da4ccae68:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:3c500d6f-b14f-4af0-96eb-9b0da4ccae68
---

# Contexto — T-301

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

## research/tarefas/T-288/outbox/resultado.md

---
id: RES-T-288
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-288
ator: cientista-t288
bundle_id: bundle:195d0434-3c87-4637-80c9-c90e8987a3c3
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# RES-T-288 — Forma fechada do ruído de Kummer, C_inf = (k−1)/2 − ζ(1/2)(Σ√θ_j − 1) (OP-981)

**Estado de execução: `passou`** (o critério de morte pré-registrado não disparou, §2). **Rigor: R2** — conferência numérica independente de quase 8 decadas de N, mais prova **completa** do passo 2 e prova **da média sobre n** do passo 1. O passo 1 **pontual** continua hipótese (H1), e o resultado é **condicional a H1**. `passou` não é "hipótese provada": é o estado de execução.

**Esta entrega não aplica nada.** Não toquei em dossiê de claim, lab, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`. As notas saem prontas em `propostas.md`, com o lugar exato; quem aplica é o `revisor-integrador`.

Autoria: a hipótese, a forma candidata e a linha de pesquisa são de **Guilherme Farias Lima**. O teorema dos números primos, a fórmula de Mellin para ζ(s) e o Apêndice A de Du–Lagarias (que cita Granville–Ramaré e Ma–Wu) são de terceiros e vêm com crédito (§5). Nada aqui reivindica originalidade: a precedência **não** foi estabelecida (§5).

## 1. Veredito em cinco linhas

1. **Passo 2 (i = 2): PROVADO**, com constantes explícitas (§3, Teorema A). Usa só o teorema dos números primos e a fórmula de Mellin da função zeta. O mesmo argumento dá, para todo `i ≥ 2` fixo, `S_i(N) = c_i N^(1/i) + o(N^(1/i))` com `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`, e as parcelas `i ≥ 3` são `O(N^(1/3) log N)` no total.
2. **Passo 1 (i = 1): CONDICIONAL.** Das três opções do pedido (prova, citação, hipótese explícita), a que vale é a **terceira**, com um resultado parcial **provado**: a **média sobre n** do passo 1 é exata (§4, Proposição B). O limite **pontual** para cada N exige `Σ_{p≤√N} ln p · ψ(x/p) = o(√N)` com `x ≍ N` (H1*), uma soma exponencial sobre primos que **não** vi coberta pela literatura que li no corpo (§4.3, §5).
3. **Precedência: a constante não foi achada publicada.** Isso **não** é negativo: o corpo lido foi o de Du–Lagarias (arXiv 2006.15439, Apêndice A) e uma varredura por palavra-chave de Du–Lagarias–Yangjit (arXiv 2112.14422); o resto é só trecho de buscador (§5). O resultado **não** vira citação.
4. **Numérico, código próprio** (`ruido-kummer-componentes.js`, 18 casos, 7 escalas, N de 1e8 a 7,9e15): com a previsão corrigida (limite + parcelas `i ≥ 3`), `|C/pred − 1| ≤ 0,29 %` em todo `N ≥ 1e13`, e `≤ 0,05 %` em `N ≈ 7,9e15`; resíduo médio `−0,02 %` nessa escala. O limite sozinho erra `0,10 %` em média em `N ≈ 7,9e15` e `0,34 %` em `1e13`. Sem deriva monotônica.
5. **Achado lateral, defeito num lab vizinho** (§7): a soma telescópica escrita no critério de encerramento de `generalizacao-ruido-central` erra `C_k` por `−4,4 %` (k = 3) a `−11,9 %` (k = 7) contra a forma e contra a medida (`telescopagem.js`).

## 2. Hipótese, pré-registro e critério de morte (escritos antes das medições)

Pré-registro gravado no cabeçalho de `codigo/ruido-kummer-componentes.js` antes de qualquer execução. Resumo:

- **Hipótese.** Para pesos inteiros `w_j` (k partes), `θ_j = w_j/Σw`, `N = n·Σw`, `x_j = w_j n`, `C(N) = N^(−1/2) Σ_{p≤√N} v_p(N!/∏ x_j!) ln p` satisfaz `C(N) = (k−1)/2 + c_2 + Σ_{i≥3} c_i N^(1/i − 1/2) + o(N^(−1/6))`, com `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`.
- **Sucesso.** Para `N ≥ 1e13`: `|C/pred − 1| ≤ 0,3 %` em todos os casos, `|média dos resíduos| ≤ 0,1 %` por escala, sem deriva monotônica.
- **Morte.** (a) `|C/pred − 1| > 0,5 %` em `N ≥ 1e14` em algum caso; (b) resíduo médio `≥ 0,2 %` com o mesmo sinal em todos os casos nas três maiores escalas; (c) passo 1 falso: `|S_1/√N − (k−1)/2|` não decresce de 1e12 a 8e15; (d) constante já publicada (vira citação).
- **Aplicação (comando: `node codigo/ruido-kummer-componentes.js`, tabela C da saída).** (a) não disparou: máximo `|rel|` em `N ≥ 1e14` é 0,12 %. (b) não disparou: médias 0,00–0,08 % em módulo, e em `N ≈ 1e14` o sinal é o mesmo em 18 de 18 casos mas a magnitude máxima é 0,12 %, abaixo do limiar de 0,2 % (registrado como anomalia em §6). (c) não disparou: rms de r1 cai de 3,05e−2 (1e8) para 6,37e−4 (7,9e15) (§6.3). (d) não disparou (§5), com a ressalva de que a busca foi rasa na maior parte das fontes.

## 3. Passo 2 — Teorema A, com constantes

**Notação.** `θ_j = r_j/m` (soma 1, `θ_j ≤ 1`), `k` partes, `g(u) = ⌊u⌋ − Σ_j ⌊θ_j u⌋ = Σ_j {θ_j u} − {u}`. Fatos: (i) `g(u+m) = g(u)` (porque `Σ r_j = m`); (ii) `g` é inteira com `0 ≤ g ≤ k−1` (`Σ⌊θ_j u⌋ ≤ ⌊Σθ_j u⌋` dá `g ≥ 0`; `Σ{θ_j u} < k` dá `g ≤ k−1`); (iii) `g(u) = 0` para `u < 1`; (iv) `g` é constante por partes e contínua à direita, com saltos só em `u ∈ ℤ ∪ ⋃_j θ_j^(−1) ℤ`, em número `≤ 2U + k` em `[1, U]`. Para `x_j = θ_j N`, `⌊x_j/q⌋ = ⌊θ_j N/q⌋`, logo `v_p = Σ_{i≥1} g(N/p^i)` (Legendre) e `S_i(N) := Σ_{p ≤ N^(1/i)} ln p · g(N/p^i)`. Também `ϑ(t) = Σ_{p≤t} ln p`, `E(T) = max_{t≤T} |ϑ(t) − t|`; o teorema dos números primos diz `E(T) = o(T)`.

**Lema M (Mellin).** Para `0 < s < 1` e `0 < θ ≤ 1`: `∫_1^∞ {θu} u^(−s−1) du = θ^s [ (1 − θ^(1−s))/(1−s) + J_s ]`, com `J_s = ∫_1^∞ {v} v^(−s−1) dv = 1/(s−1) − ζ(s)/s`.
*Prova.* Troca `v = θu`; `{v} = v` em `[θ, 1)`, e `∫_θ^1 v^(−s) dv = (1 − θ^(1−s))/(1−s)`. A fórmula de `J_s` é a identidade clássica `ζ(s) = s/(s−1) − s ∫_1^∞ {v} v^(−s−1) dv`, válida para `Re s > 0`. ∎

**Lema G.** Para `0 < s < 1`: `I_s := ∫_1^∞ g(u) u^(−s−1) du = −(ζ(s)/s)(Σ_j θ_j^s − 1)`.
*Prova.* `I_s = Σ_j ∫{θ_j u}u^(−s−1) − J_s`. Pelo Lema M, `= Σ_j θ_j^s (1 − θ_j^(1−s))/(1−s) + J_s(Σ_j θ_j^s − 1) = (Σ_j θ_j^s − Σ_j θ_j)/(1−s) + J_s(Σθ^s − 1)`. Como `Σθ_j = 1`, fica `(Σθ^s − 1)[1/(1−s) + 1/(s−1) − ζ(s)/s] = −(ζ(s)/s)(Σθ^s − 1)`. ∎ (Em `s = 1/2`: `I_{1/2} = −2ζ(1/2)(Σ√θ_j − 1)`, o número que a nota de entrada anuncia.)

**Teorema A.** Para todo inteiro `i ≥ 2` fixo, com `s = 1/i`,
`S_i(N) = c_i N^(1/i) + R_i(N)`, `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`,
e, para todo `U ≥ 1`, tomando `T = N^(1/i)` e `t_0 = T U^(−s)`,
`|R_i(N)| ≤ (k−1)(2 t_0 + E(T)) + 2(2U + k + 1)(k−1) E(T)`.
Em particular `R_i(N) = o(N^(1/i))`; e **sob RH** (`E(T) = O(√T ln² T)`) escolher `U ≍ N^(1/(6))` (para `i = 2`) dá `R_2(N) = O(N^(1/2 − 1/12))` — **derivação minha, não conferida por comando**: é o balanço `U^(−1/2) ≍ U N^(−1/4) ln² N`; o que se verifica numericamente é outra coisa (§6.3).

*Prova.* Seja `Φ(t) = g(N/t^i)` para `t ≥ 1`, e `t_0 = (N/U)^(1/i) = T U^(−s)`. (1) *Cauda `t < t_0`.* `0 ≤ Φ ≤ k−1` dá `Σ_{p<t_0} ln p Φ(p) ≤ (k−1) ϑ(t_0)` e `∫_0^{t_0} Φ ≤ (k−1) t_0`. (2) *Parte `t_0 ≤ t ≤ T`.* `t ↦ N/t^i` é decrescente de `U` a `1`; por (iv), `Φ` é constante em no máximo `2U + k + 1` intervalos `(a, b]` (contínua à esquerda em `t`, o mesmo tipo de intervalo semiaberto de `ϑ(b) − ϑ(a)`). Em cada um, `|Σ_{a<p≤b} ln p − (b − a)| = |ϑ(b) − b − ϑ(a) + a| ≤ 2E(T)` e `|Φ| ≤ k−1`; somando, `|Σ_{t_0<p≤T} ln p Φ(p) − ∫_{t_0}^T Φ dt| ≤ 2(2U + k + 1)(k−1)E(T)`. (3) *A integral.* `u = N/t^i`, `dt = −(T/i) u^(−1−s) du`: `∫_{t_0}^T Φ dt = (T/i) ∫_1^U g u^(−1−s) du = T s (I_s − ∫_U^∞ g u^(−1−s) du)`, e `|∫_U^∞ g u^(−1−s)du| ≤ (k−1) U^(−s)/s`. Como `T s I_s = −ζ(s) T(Σθ^s − 1) = c_i T`, vem `|∫_{t_0}^T Φ − c_i T| ≤ (k−1) t_0`. (4) Decomponha `S_i − c_i T = [Σ_{p<t_0} ln p Φ(p)] + [Σ_{t_0≤p≤T} ln p Φ(p) − ∫_{t_0}^T Φ] + [∫_{t_0}^T Φ − c_i T]`. Pelas partes (1), (2), (3) os três colchetes são, em módulo, `≤ (k−1)ϑ(t_0)`, `≤ 2(2U+k+1)(k−1)E(T)` e `≤ (k−1)t_0`. Como `ϑ(t_0) ≤ t_0 + E(T)`, sai a cota enunciada. Dado `δ > 0`, escolha `U` com `2(k−1)U^(−s) < δ/2` e depois `N` grande com `[(k−1) + 2(2U+k+1)(k−1)] E(T)/T < δ/2` (PNT). ∎

**Corolário A1 (parcelas altas).** `Σ_{i ≥ 3} S_i(N) = O(k N^(1/3) ln N)`: para `p ≤ N^(1/3)` e `i ≥ 3`, `0 ≤ g ≤ k−1` e `Σ_{i≥3} ϑ(N^(1/i)) ≤ (log_2 N) · ϑ(N^(1/3)) ≪ N^(1/3) ln N`. Logo é `o(√N)`.

**Corolário A2 (redução).** `N^(−1/2)·Σ_{p≤√N} v_p ln p = N^(−1/2) S_1(N) + c_2 + o(1)`, com `c_2 = −ζ(1/2)(Σ_j √θ_j − 1)`. Portanto, **a forma fechada é equivalente a** `N^(−1/2) S_1(N) → (k−1)/2` (passo 1), e o resto do enunciado de OP-981 está provado.

**Conferência numérica do Teorema A (comando:** `node codigo/ruido-kummer-componentes.js`, tabela B, coluna r2 = `S_2/√N − c_2`). rms de r2 por escala: 1,30e−2 (N≈1e8), 3,83e−3 (1e10), 1,53e−3 (1e12), 1,12e−3 (1e13), 6,85e−4 (1e14), 2,84e−4 (1e15), 1,42e−4 (7,9e15). Expoente da regressão log-log: `N^(−0,233)` (`node codigo/tendencia-e-nulo.js`), bem mais rápido que o `N^(−1/12)` que a prova garante sob RH.

**Estrutura da dependência.** As constantes `c_i` com `i ≥ 3` valem como **teorema** para cada `i` fixo (mesmo argumento). O que é **heurística** é somá-las como previsão de N finito: o erro `o(N^(1/i))` de cada uma não é controlado uniformemente em `i`. O Corolário A1 só garante que a soma é `o(√N)`, e não que o formato `Σ c_i N^(1/i − 1/2)` seja a correção de `N` finito. O teste dessa previsão é numérico (§6).

## 4. Passo 1 — decisão: hipótese explícita H1, com a média provada

### 4.1 Reformulação

Com `ψ(t) = {t} − 1/2`: `g(N/p) = Σ_j {x_j/p} − {N/p}`, e `Σ_j x_j = N` faz as partes lineares se cancelarem (`Σ_p ln p (N − Σx_j)/p = 0`). Então
`S_1(N) = ((k−1)/2) ϑ(√N) + Σ_j Σ_{p≤√N} ln p ψ(x_j/p) − Σ_{p≤√N} ln p ψ(N/p)`. 
Logo H1 (passo 1) vale **se** valer **H1\***: `Σ_{p≤√N} ln p · ψ(a N/p) = o(√N)` para cada `a ∈ {θ_1, …, θ_k, 1}`. Isso é condição suficiente, não equivalência. Com `p ≈ √N`, `x/p ≍ √N` e `f(p) = hx/p` tem `f' ≍ h` (ordem 1): ao expandir `ψ` em série de Fourier, cai-se em somas exponenciais `Σ_{p≤y} ln p · e(h x/p)` com `x ≍ y²`, `y = √N`.

### 4.2 Proposição B (média sobre n) — PROVADA

Seja `G(t) = g(mt)` em `[0,1)`, `μ = ∫_0^1 G = (k−1)/2`, `V` = variação total de `G` (finita; `G` é constante por partes com `≤ 2m` saltos de módulo `≤ k`). Como `g(mn/p) = G({n/p})`, `S_1(mn) = Σ_{p ≤ √(mn)} ln p · G({n/p})`.

**Proposição B.** `Σ_{X ≤ n < 2X} [S_1(mn) − μ ϑ(√(mn))] = O(V X ln X + k X ln X)`. Logo `(1/X) Σ_{X≤n<2X} [S_1(mn)/√(mn) − μ] → 0` (taxa `O(ln X/√X)` mais o erro do TNP em `ϑ`).
*Prova.* Para cada `p ≤ √(2mX)`, o conjunto de `n ∈ [X, 2X)` com `p ≤ √(mn)` é um intervalo `I_p`. Em `p` inteiros consecutivos, `{n/p}` percorre `{r/p}` uma vez cada: `Σ_{r<p} G(r/p) = p μ + E`, `|E| ≤ V` (Koksma, soma de Riemann à esquerda de função de variação limitada). Assim `|Σ_{n∈I_p} G({n/p}) − μ|I_p|| ≤ V(|I_p|/p + 1) + (k−1)p` (blocos completos mais resto de `< p` termos). Multiplicando por `ln p` e somando em `p ≤ √(2mX)`: `≤ V X Σ ln p/p + V ϑ + (k−1) Σ p ln p ≪ (V + k) X ln X` (Mertens e Chebyshev; `Σ_{p≤y} p ln p ≤ y ϑ(y)`, `y² = 2mX`). E `Σ_p ln p · μ|I_p| = μ Σ_n ϑ(√(mn))`. ∎ (Raciocínio: não usa TNP além da identificação final `ϑ(√N) ~ √N`.)

**O que a Proposição B diz e não diz.** Diz que não há **viés** em média sobre `n`: o `(k−1)/2` é a média certa. Não diz nada sobre cada `N`, nem sobre variância. Um segundo momento (`Var_n S_1`) pediria equidistribuição conjunta de `(n mod p, n mod q)` em janela `X < pq`, que não é exata, e eu **não** o tentei — é a lacuna entre B e "H1 para quase todo n".

### 4.3 O que falta para H1 pontual, e onde fica na literatura

H1* é uma soma `Σ_{p≤y} ln p e(hx/p)`, `x ≍ y²`. O Apêndice A de Du–Lagarias (§5) trata `Σ_{n^(1/2) < m ≤ x} Λ(m) B_1({n/m})` com `Λ` de von Mangoldt, por Vaughan/Type I-II via Teorema 9' de Granville–Ramaré, **na faixa `m > n^(2/3)`** (e a Observação A.4 atribui a faixa `n^(1/2) < m ≤ n^(2/3)` a Ma–Wu, Proposição 3.1, que **não li**). Aqui o `n` de Du–Lagarias faz o papel do nosso `x` (da ordem de `N`) e a faixa é a nossa `p ≤ √N`: **complementar** (do outro lado de `√N`), onde `f' = hN/p² ≥ h` deixa de ser pequeno. Não achei, no que li, resultado que cubra `p ≤ √N`. Uma estimativa por Weyl–van der Corput nas somas bilineares (`M N' = y`, diferenciando uma variável) que fiz à mão não dá economia exatamente em `M ≈ N' ≈ √y` (caso crítico), mas isso é raciocínio meu, não conferido por comando, e **não é prova de impossibilidade**. Status: **vão de literatura** (AGENTS §2.9), registrado como proposta.

### 4.4 Evidência numérica a favor de H1 (não é prova)

Comando: `node codigo/ruido-kummer-componentes.js` (tabelas B e E) e `node codigo/tendencia-e-nulo.js`.
- r1 = `S_1/√N − (k−1)/2`: rms 3,05e−2 (N≈1e8) → 1,30e−2 → 2,92e−3 → 1,30e−3 → 1,18e−3 → 4,23e−4 → 6,37e−4 (7,9e15); expoente log-log `N^(−0,238)` (7 escalas, 18 casos por escala), compatível com `N^(−1/4)` do sorteio independente. Isso é **leitura de gráfico**, não teorema.
- Distribuição de `g(N/p)` (peso `ln p`, `p` em `(√N/L, √N]`, L = 4 e 16) contra a distribuição exata por período: distância de variação total `TV` de `1,1e−2` (1e10) a `3,5e−4–1,3e−3` (1e14). **Controle nulo** (30 sementes, mesmos primos e pesos, `u` sorteado uniforme): em `N ≈ 1e14`, `TV(primos)` fica a `z` entre `−0,89` e `+0,60` do nulo em 9 de 10 linhas; a exceção é `1:2:3:4` com `z = 1,79` e `1,80` (as duas linhas L = 4 e 16 compartilham os mesmos primos, não são independentes). Os primos são **indistinguíveis** de sorteio independente nessa estatística e nessa escala; isso **não exclui** estrutura fina que `TV` não vê.

## 5. Precedência — o que foi buscado, com profundidade

**Consultas efetivamente executadas** (WebSearch, 2026-11-23; consultas literais): (1) `distribution of fractional parts N/p primes p up to sqrt(N) equidistribution exponential sum sum_p e(hN/p)`; (2) `sum over primes p<=x of {x/p} fractional part asymptotic Vinogradov Bateman Kolesnik`; (3) `Du Lagarias "Partial factorizations of products of binomial coefficients" arXiv 2006.15439`; (4) `central binomial coefficient product of primes p ≤ sqrt(2n) p^{v_p} asymptotic constant zeta(1/2) eta(1/2) log`; (5) `Σ_{p≤y} log p ψ(x/p) sawtooth prime sum x/p equidistribution Type II sums van der Corput x ≍ y^2`; (6) `Ma Wu exponential sum over primes Λ(m) e(n/m) Proposition 3.1 n^{1/2} range Granville Ramaré Theorem 9'`; (7) `Granville Ramaré "Explicit bounds on exponential sums and the scarcity of squarefree binomial coefficients" Mathematika 1996 Theorem 9`; (8) `"zeta(1/2)" prime powers dividing binomial coefficient primes up to sqrt n sum v_p log p asymptotic "sqrt n" Chebyshev multinomial carries Kummer constant`. Nenhuma devolveu a constante `(k−1)/2 − ζ(1/2)(Σ√θ_j − 1)`, nem `ζ(1/2)` ligado a valuações binomiais.

**Fontes e profundidade (AGENTS §2.11).**

| fonte | profundidade | o que sustenta |
|---|---|---|
| Du e Lagarias, *Partial factorizations of products of binomial coefficients*, arXiv 2006.15439 | **[LIDO — Apêndice A integral (Teoremas A.1–A.2, Corolário A.3, Observação A.4) e trechos da introdução (Teorema 1.1 e propriedades de f_G)]**; o resto do corpo só **varrido por palavra-chave** em texto extraído com `pdftotext` (zeta, equidistrib, exponential sum, Vinogradov, Weyl, van der Corput, fractional part, sqrt, Erd). A extração perde fórmulas; é leitura imperfeita | (a) o regime `p > n^(1/2)` (produto da linha inteira, corte proporcional a n) e o uso de Granville–Ramaré Teorema 9'; (b) a **ausência** de `ζ(1/2)` no corpo varrido **não** foi estabelecida (varredura por palavra-chave ≠ leitura) |
| Du, Lagarias e Yangjit, *Products of extended binomial coefficients and their partial factorizations*, arXiv 2112.14422 | **[VARRIDO por palavra-chave, não lido]**: 2 acertos (`fractional part` na linha 260 e `zeta` na linha 435 do texto extraído) | nada além de "existe e trata `G(n,x)`, a versão estendida" |
| Granville e Ramaré, Mathematika 43 (1996), Teorema 9' | **[LIDO — só o enunciado conforme citado em Du–Lagarias, Apêndice A: `|Σ_{M<m≤y} Λ(m) e(n/m)| ≤ 5M(M/n)^(1/4)(ln 16M)^(5/2)` para `2n^(2/3) ≤ M ≤ n`; prova não lida, artigo original não aberto]** | faixa `p > n^(2/3)`: não cobre `p ≤ √N` |
| Ma e Wu, Proposição 3.1 | **[LIDO — só a menção da Observação A.4 de Du–Lagarias]**; artigo não aberto | possível extensão à faixa `n^(1/2) < m ≤ n^(2/3)`; **não** li se vai até `m ≤ n^(1/2)`, que é a que importa |
| Sárközy–Stewart (soma exponencial sobre primos, `e(kpα)`), Shubin (`{p^α}`), de la Vallée Poussin (`Σ_{p≤x}{x/p} ~ (1−γ)π`, citado em arXiv 1809.02821) | **[LIDO — só snippet de buscador]** | só como vizinhança; não sustenta nada |
| TNP, fórmula de Mellin de ζ(s) para `0 < s < 1`, Koksma, Mertens | conhecimento padrão, **não lidos nesta tarefa**; nenhum foi conferido por comando | usados na prova (Lema M, Teorema A, Prop. B) |

**Denominador.** Oito consultas de buscador **não** são varredura exaustiva. O Portão de Precedência local (`node research/ferramentas/portao-precedencia.js buscar`) **não foi rodado** por mim na etapa 0 — falha da minha montagem, declarada: não o executei antes de congelar o bundle, e na etapa 1 não posso. Fica como pedido ao `revisor-integrador` (ou a uma tarefa de precedência). Resultado, portanto: **zero hits para estas oito consultas; precedência NÃO estabelecida e originalidade NÃO afirmada.** O critério de morte (d) ("constante já publicada") não disparou **nesta profundidade**.

**Fonte analítica de C-091.** Não achada por mim. O dossiê de C-091 afirma "constante exata (analítica)" sem fonte, e o que esta tarefa dá a C-091 é só: a forma, em `θ = 1/2`, reproduz **simbolicamente** `1/2 + η(1/2)` (`η(1/2) = (1 − √2) ζ(1/2)`), com o passo 1 ainda sendo H1 também para `θ = 1/2`.

## 6. Reconferência numérica independente

**Programa.** `outbox/codigo/ruido-kummer-componentes.js` (código meu: não importa `forma-fechada-ruido*.js`; `ζ` por Euler–Maclaurin em vez da série `η` acelerada; `⌊N/q⌋` com correção de inteiro exata para `N < 2^53`, que a nota de entrada não tinha). Saída: `outbox/tabelas/ruido-kummer-componentes.saida.txt`. Digests (sha256, convenção LF): código `8d0a75aeda7b059416e466c3a99c0298f2514e6b527745fee96fe3ad0a04c990`, saída `881f463c88b52033ac389646c92bd71753cd049450b7972a1a6813a8cb9b61bb`. Runtime Node v26.7.0, 59,2 s de parede (uma execução, `time`), crivo até 1e8 (5.761.455 primos).

**Ground truth, no output (papel §3).** `π(1e6) = 78498`, `π(1e7) = 664579`, `π(1e8) = 5761455` conferem; `ψ(1e6)/1e6 = 0,9996`, `ψ(1e8)/1e8 = 0,99998`; `v_p` por Legendre-via-`g` coincide com `v_p` por fatorial **BigInt** exato em 6 multinomiais (130 pares) e com **soma de dígitos (Kummer)** em 3 multinomiais de N = 1e9 (12.609 pares); `ζ(1/2) = −1,460354508810` (controle tabelado), `ζ(2) = π²/6`, `ζ(0⁺) = −0,5`. **O que o ancoramento exercita:** valida o contador de `v_p`, o crivo e `ζ`; **não** valida a previsão `lim + cauda`, que é a coisa testada. Uma perturbação que mova a previsão e deixe as tabelas de `π`, `ψ` e `ζ` fixas existe (trocar `c_i` por outro número), e é por isso que a comparação é com a **medida**, não com essas tabelas.

**Casos.** 18 (todos com `p ≤ √N`): binomial `θ = 1/2, 2/5, 3/7, 1/3, 1/10` (os 5 da nota) e **novos** `1/7, 5/11, 3/10, 7/13, 1/20`; centrais `k = 3, 4, 6` e **novo** `k = 7`; multinomiais `1:2:4` e **novos** `1:1:2, 1:2:3:4, 2:3:5`. Escalas `N ≈ 1e8, 1e10, 1e12, 1e13, 1e14, 1e15, 7,9e15`.

**Quantidade medida:** `C(N) = N^(−1/2) Σ_{p ≤ √N} v_p ln p` (valor absoluto, razão). `rel = C/pred − 1` (**relativo**, razão); `pred = lim + Σ_{i≥3} c_i N^(1/i−1/2)`; `relLim = C/lim − 1`.

### 6.1 Critério por escala (tabela C da saída; 18 casos por linha)

| N | média rel | mín | máx | máx abs | casos com rel > 0 | média abs(relLim) |
|---|---|---|---|---|---|---|
| ≈ 1e8 | −1,53 % | −3,10 % | 2,11 % | 3,10 % | 1/18 | 1,96 % |
| ≈ 1e10 | −0,14 % | −0,89 % | 0,88 % | 0,89 % | 7/18 | 1,24 % |
| ≈ 1e12 | −0,01 % | −0,35 % | 0,41 % | 0,41 % | 7/18 | 0,56 % |
| ≈ 1e13 | −0,04 % | −0,29 % | 0,11 % | **0,29 %** | 6/18 | 0,34 % |
| ≈ 1e14 | −0,08 % | −0,12 % | −0,01 % | 0,12 % | 0/18 | 0,18 % |
| ≈ 1e15 | −0,01 % | −0,08 % | 0,06 % | 0,08 % | 7/18 | 0,16 % |
| ≈ 7,9e15 | −0,02 % | −0,05 % | 0,02 % | 0,05 % | 1/18 | 0,10 % |

(`média abs(relLim)` vem de uma leitura da tabela A da saída por um `node -e` ad hoc, **não** registrada em arquivo da outbox; é regenerável da coluna `relLim`.) Critério de sucesso: `N ≥ 1e13` com `maxabs ≤ 0,3 %` ✔ (0,29 %, **justo**), médias ≤ 0,1 % ✔. **O 0,29 % em 1e13 é margem fina e o critério foi cumprido por 0,01 ponto percentual**; a leitura honesta é "cumprido", não "folgado".

**Casos novos em N ≈ 1e14 e 7,9e15 (comando: linhas `[novo]` da tabela A):** `binom 1/7`: rel `0,01 %` (1e15) e `−0,04 %` (7,9e15); `5/11`: `−0,04 %`, `−0,00 %`; `3/10`: `−0,06 %` (1e14), `0,06 %`, `−0,01 %`; `7/13`: `0,03 %`, `0,02 %`; `1/20`: `−0,09 %`, `−0,08 %`, `−0,03 %`; central `k = 7`: `−0,03 %`, `−0,05 %`; `1:1:2`: `−0,08 %`, `0,00 %`, `−0,01 %`; `1:2:3:4`: `−0,07 %`, `−0,02 %`, `−0,03 %`; `2:3:5`: `−0,07 %`, `0,01 %`, `−0,03 %`. Âncora `θ = 1/2`: `C = 1,10585` em `N = 7943282347242822` contra `lim = 1,10490` (`C-091`) e `pred = 1,10625`.

### 6.2 Flutuação em N fixo (tabela D; 8 valores de n em `[1e14, 2e14]`)

`binom 1/2`: média `−0,04 %`, dp `0,06 %`; `2/5`: `−0,02 %`, `0,07 %`; central `k = 3`: `−0,04 %`, `0,07 %`; `1:2:4`: `−0,07 %`, `0,05 %`. Os 8 valores de `N` não são ≥ 20 sementes: o dp é de **8 realizações por caso**, indicativo.

### 6.3 Componentes (tabelas B e `tendencia-e-nulo.saida.txt`)

rms dos resíduos por escala: ver tabela abaixo (regenerável: `node codigo/tendencia-e-nulo.js tabelas/ruido-kummer-componentes.saida.txt`).

| N | r1 (passo 1) | r2 (passo 2, Teorema A) | r3 (cauda i ≥ 3) |
|---|---|---|---|
| 1e8 | 3,05e−2 | 1,30e−2 | 1,13e−2 |
| 1e10 | 1,30e−2 | 3,83e−3 | 2,18e−3 |
| 1e12 | 2,92e−3 | 1,53e−3 | 3,85e−4 |
| 1e13 | 1,30e−3 | 1,12e−3 | 1,64e−4 |
| 1e14 | 1,18e−3 | 6,85e−4 | 6,41e−5 |
| 1e15 | 4,23e−4 | 2,84e−4 | 1,69e−5 |
| 7,9e15 | 6,37e−4 | 1,42e−4 | 1,23e−5 |

Expoentes `rms ~ N^a` (OLS, 7 escalas): `r1: −0,238`, `r2: −0,233`, `r3: −0,384`. O r3 (cauda `i ≥ 3`, previsão **heurística**) cai mais rápido que `N^(−1/4)`, como deve se a heurística for a correção certa; não prova que seja.

### 6.4 Controles pedidos pelo papel

- **Constante numérica (papel §4).** Variei **escala** (7 pontos, quase 8 decadas), **posição** (8 valores de `n` perto de 1e14 e 18 casos de `θ`) e **resolução** (L = 4 e 16, tabela E); **tamanho de faixa** só indiretamente. Em escalas ≥ 1e13 o `rel` por caso fica abaixo de 0,3 %, mas isso é a **medição confirmando uma constante derivada** (Teorema A), não uma constante escolhida por proximidade a uma tabela.
- **Modelo nulo.** Tabela E / `tendencia-e-nulo.js`: `u` iid no lugar de `N/p mod m` (30 sementes), acima. Para a forma final, o contraste útil é "o que a forma sem o termo `c_2` daria": `(k−1)/2` sozinho omite `c_2`, que é `0,60490` de `1,10490` em `θ = 1/2` e `2,40338` de `5,40338` em `k = 7` (coluna `S2/sqrtN (alvo c2)` e `lim` da tabela A), então o termo `ζ(1/2)(Σ√θ − 1)` é necessário. Não testei formas alternativas concorrentes (a parábola da nota do lab já está descartada em `lab.md`).

## 7. Achados laterais e anomalias (reportados antes de interpretar)

1. **Anomalia — sinal do resíduo em `N ≈ 1e14`.** Esperado: resíduos de sinal misto. Observado: `0/18` positivos em `N ≈ 1e14` (média `−0,08 %`, máx. abs. `0,12 %`), mas `7/18` em 1e15. Por que é estranho: 18 de 18 do mesmo sinal tem probabilidade `2^(−17)` se independentes [juízo: cálculo mental]; mas os casos **não** são independentes (compartilham os mesmos primos e as mesmas parcelas `S_2`). Teste que distingue: repetir com `N` deslocado (tabela D faz isso para 4 casos: `rel` varia entre `−0,13 %` e `+0,10 %` com 8 `n`). Resultado: efeito pequeno e comum a todos, compatível com o viés de `S_2` (item 2), não com falha da forma. **Não conferido além disso.**
2. **Anomalia — viés negativo de r2.** r2 médio por escala é negativo nas 7 escalas (`−9,0e−3 … −9,3e−5`). Hipótese (não testada por comando): `ϑ(t) < t` para quase todo `t` na faixa (viés de Chebyshev), que desloca `S_2` para baixo em `E(√N)·`(número de saltos). É **hipótese**.
3. **Defeito no lab vizinho — a soma telescópica de `generalizacao-ruido-central` está errada.** O critério de encerramento do lab afirma (lendo `lab.md`) `C_k = Σ_{j=2..k} C(1/j) √(j/k)`. Comando: `node codigo/telescopagem.js tabelas/ruido-kummer-componentes.saida.txt` (saída em `tabelas/telescopagem.saida.txt`). Em `N ≈ 7,9e15`: `k = 3`: forma `2,06905`, telescópica `1,97730` (`−4,43 %`), medido `2,07148` (`+0,12 %` contra a forma, `+4,76 %` contra a telescópica); `k = 4`: `−7,21 %`, medido `+0,12 %` / `+7,90 %`; `k = 6`: `−10,68 %`, `+0,10 %` / `+12,07 %`; `k = 7`: `−11,88 %`, `+0,07 %` / `+13,56 %`. Causa provável (**leitura**, não medida por comando separado): `binom(jn, n)` soma o ruído só até `√(jn)`, o multinomial usa `p ≤ √(kn)`, e os primos em `(√(jn), √(kn)]` ficam de fora da telescópica. A identidade `M_k(n) = ∏ binom((i+1)n, n)` é exata; o defeito é tratar `C(1/j)` como contribuição completa de cada fator na janela do multinomial. Consequência: a nota de entrada (`forma-fechada-ruido-2026-11-23.md`, "O que muda") fala em `C_k` "direto" da forma, e isso está **de acordo com a medida**; o que precisa de correção é o texto do lab vizinho. Proposta registrada (§ propostas.md).

4. **Defeito leve em C-091 (leitura + conta).** O enunciado do dossiê encadeia `C = ½+η(½) = (1−√2)ζ(½) = 1.1048986`; a segunda igualdade perde o `½` (`(1−√2)ζ(½) = 0,60490`, o `c_2` de `binom 1/2` na tabela A). O valor `1,1048986` está certo. Proposto como oportunidade, sem tocar o dossiê.

## 8. Limitações e o que ficou de fora

- **H1 pontual não provada.** O resultado vale **condicionalmente a H1** (ou H1\*). A Proposição B é só a média sobre `n`; falta variância e falta cobertura de `p ≤ √N` por soma exponencial.
- **Previsão corrigida é heurística.** Somar `c_i N^(1/i − 1/2)` para `i ≥ 3` tem apoio numérico (r3 cai como `N^(−0,38)`; `|rel|` cai a 0,05 % em 7,9e15), não teorema.
- **Precedência rasa** (§5): 8 consultas de buscador, uma fonte com corpo (parcial), uma varrida, três só por trecho; Portão local não rodado.
- **Nada em `N > 2^53`** (aritmética exata em `Number`), então o maior `N` é `7,9e15`. 8 `n` por caso na tabela D não são ≥ 20 sementes.
- **Não estudado:** papel de RH nos erros; função de erro explícita de `S_1`; caso de `θ_j` irracional (o enunciado de OP-981 é racional).
- **Fora de escopo:** aplicação nos dossiês e labs (§ propostas.md), e a criação das tarefas e oportunidades propostas.

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: `Σ_{p ≤ N^(1/i)} ln p · F(N/p^i)` com `F` periódica (ou de variação limitada) vira `N^(1/i) × (transformada de Mellin de F em s = 1/i)` pelo TNP, e o valor de `ζ` em `s = 1/i` aparece como constante. Frentes candidatas: (a) `C-073`/`C-094` e `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES` (ruído de Kummer em dimensão maior, `D ≥ 3`, onde o multinomial tem mais de `k` partes: o `g` é o mesmo tipo de função); (b) qualquer soma `Σ_p ln p ψ(N/p^i)` com `ψ` sawtooth, como a de `ASK0` do estudo da prova da RH (a nota de entrada já apontou a forma; **nada da prova anunciada é usado aqui**). Custo real de testar: (a) baixo, a mesma ferramenta com `g` trocada (horas); (b) alto, pede reler o `ASK0`. Risco de falsa analogia: alto em (b) — a nota de entrada só afirma **mesma forma**, e a prova de `i = 2` aqui não usa nada além do TNP. Transferência gera hipótese, não prova.

## 10. Reprodução

```
node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js > research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt   # ~60 s
node research/tarefas/T-288/outbox/codigo/tendencia-e-nulo.js research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt > research/tarefas/T-288/outbox/tabelas/tendencia-e-nulo.saida.txt
node research/tarefas/T-288/outbox/codigo/telescopagem.js research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt > research/tarefas/T-288/outbox/tabelas/telescopagem.saida.txt
```
Digests (sha256, convenção LF): `ruido-kummer-componentes.js` `8d0a75aeda7b059416e466c3a99c0298f2514e6b527745fee96fe3ad0a04c990`; `ruido-kummer-componentes.saida.txt` `881f463c88b52033ac389646c92bd71753cd049450b7972a1a6813a8cb9b61bb`; `tendencia-e-nulo.js` `0b471c7188ab924e04ad4694729eddf12437e0c0453870036a4ad0afb6072c35`; `telescopagem.js` `4541cf01e72446436b4a694487ee51a0e23a052373866905e72ad6e165eae42e`; `tendencia-e-nulo.saida.txt` `e5370158d5e7737c14dcd0f3bdc069e72cdb2a990046cf7348479d027c2929c0`; `telescopagem.saida.txt` `bfcb3f4335d9432803b67c80bf239d3941121b74909902cd8247302af814179c`. A saída principal só reproduz **bit a bit** nos valores de `C(N)` (determinísticos); o tempo de parede varia com a carga da máquina (59,2 s medido numa execução; `%CPU` e razão CPU/parede da máquina não foram registrados).

## research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js

// research-meta
// id: research.tarefas.T-288.outbox.codigo.ruido-kummer-componentes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
//
// T-288 / OP-981. Codigo proprio, independente de forma-fechada-ruido*.js (nao importa nada deles).
//
// OBJETO. Para pesos inteiros w_j (k partes), N = n*sum(w), x_j = w_j*n, v_p = v_p(N!/prod x_j!):
//   C(N) = (1/sqrt N) * sum_{p<=sqrt N} v_p * ln p,   v_p = sum_{i>=1} g(N/p^i),
//   g(u) = floor(u) - sum_j floor(theta_j u),  theta_j = w_j / sum(w).
// Decomposicao por i: S_i(N) = sum_{p<=N^(1/i)} ln p * g(N/p^i)  (p^i <= N; g=0 abaixo disso).
//
// PRE-REGISTRO (escrito antes de qualquer medicao desta execucao).
//  H: C(N) = (k-1)/2 + c_2 + sum_{i>=3} c_i N^(1/i-1/2) + o(N^(-1/6)) com c_i = -zeta(1/i)(sum theta^(1/i) - 1)
//     [c_1-termo (k-1)/2 = media de g, passo 1 = hipotese H1; i=2 e teorema (ver resultado.md)].
//  Sucesso (apoiada): para N >= 1e13, |C/pred - 1| <= 0,3 % em todos os casos e |media dos residuos| <= 0,1 %,
//     sem deriva monotona com N na faixa 1e12..8e15.
//  Morte: (a) |C/pred - 1| > 0,5 % em N >= 1e14 em algum caso, ou (b) residuo medio >= 0,2 % com mesmo sinal em
//     todos os casos nas tres maiores escalas, ou (c) passo 1 falso: |S_1/sqrt N - (k-1)/2| nao decresce de 1e12 a 8e15.
//  Rigor pretendido: R2 (numerico + prova do passo 2; passo 1 condicional).
//
// Uso: node ruido-kummer-componentes.js [curto]   (completo: crivo ate 1e8, N ate ~8e15; alguns minutos)
'use strict';
const CURTO = process.argv[2] === 'curto';
const NMAX = CURTO ? 1e12 : 8e15;
const LIM = Math.floor(Math.sqrt(NMAX)) + 2;
const SIEVE = Math.max(LIM, CURTO ? 1e7 : 1e8);

// ---------- crivo ----------
const comp = new Uint8Array(SIEVE + 1);
for (let i = 2; i * i <= SIEVE; i++) if (!comp[i]) for (let j = i * i; j <= SIEVE; j += i) comp[j] = 1;
const P = [];
for (let i = 2; i <= SIEVE; i++) if (!comp[i]) P.push(i);

// ---------- floor exato ----------
function fl(a, q) { let f = Math.floor(a / q); const r = a - f * q; if (r < 0) f--; else if (r >= q) f++; return f; }
function g(N, xs, q) { let v = fl(N, q); for (const x of xs) v -= fl(x, q); return v; }
// ground truth 2: v_p por BigInt (multinomial exato) contra Legendre-por-g, N pequeno
function vpBig(N, xs, p) { // v_p(N!/prod xs!) por fatoriais BigInt
  const fat = n => { let f = 1n; for (let i = 2n; i <= BigInt(n); i++) f *= i; return f; };
  let M = fat(N); for (const x of xs) M /= fat(x);
  let v = 0; const bp = BigInt(p); while (M % bp === 0n) { M /= bp; v++; } return v;
}
function vpLeg(N, xs, p) { let v = 0; for (let q = p; q <= N; q *= p) v += g(N, xs, q); return v; }
function sp(a, p) { let s = 0; while (a > 0) { s += a % p; a = (a - (a % p)) / p; } return s; }
// ---------- zeta(s), s real != 1, por Euler-Maclaurin (independente da serie eta) ----------
const B2k = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66, -691 / 2730, 7 / 6, -3617 / 510];
function zeta(s) {
  const M = 30; let t = 0; for (let n = 1; n < M; n++) t += n ** -s;
  t += M ** (1 - s) / (s - 1) + 0.5 * M ** -s;
  let fat = 1, rising = s; // termo k: B2k/(2k)! * s(s+1)...(s+2k-2) * M^(-s-2k+1)
  for (let k = 1; k <= B2k.length; k++) {
    fat *= (2 * k - 1) * (2 * k); // (2k)!
    if (k > 1) rising *= (s + 2 * k - 3) * (s + 2 * k - 2);
    t += B2k[k - 1] / fat * rising * M ** (-s - 2 * k + 1);
  }
  return t;
}

// ---------- ground truth (AGENTS/papel secao 3) ----------
function verificarGroundTruth() {
function piDe(x) { let c = 0; for (const p of P) { if (p > x) break; c++; } return c; }
function psiDe(x) { let s = 0; for (const p of P) { if (p > x) break; let q = p; while (q <= x) { s += Math.log(p); q *= p; } } return s; }
const gt = [];
const TAB = [[1e6, 78498], [1e7, 664579], [1e8, 5761455]];
let ok = true;
for (const [x, v] of TAB) { if (x > SIEVE) continue; const got = piDe(x); gt.push(`pi(${x.toExponential(0)})=${got} esperado ${v} ${got === v ? 'OK' : 'FALHOU'}`); if (got !== v) ok = false; }
gt.push(`psi(1e6)/1e6=${(psiDe(1e6) / 1e6).toFixed(4)} (esperado ~0,9996)`);
if (SIEVE >= 1e8) gt.push(`psi(1e8)/1e8=${(psiDe(1e8) / 1e8).toFixed(5)} (esperado ~1,0000)`);


let multOK = true, multN = 0;
for (const xs of [[3, 4], [10, 10], [20, 30, 50], [7, 14, 28], [100, 1], [60, 60, 60, 60]]) {
  const N = xs.reduce((a, b) => a + b, 0);
  for (const p of P) { if (p > N) break; if (vpBig(N, xs, p) !== vpLeg(N, xs, p)) multOK = false; multN++; }
}
gt.push(`v_p Legendre-por-g == BigInt (6 multinomiais, ${multN} pares (multinomial,p)): ${multOK ? 'OK' : 'FALHOU'}`);
// ground truth 3: digitos de Kummer (soma de digitos) contra Legendre-por-g, N ~ 1e9
let kumOK = true, kumN = 0;
for (const xs of [[3e8, 7e8], [4e8, 6e8], [1e8, 2e8, 4e8]]) {
  const N = xs.reduce((a, b) => a + b, 0);
  for (const p of P) { if (p > 40000) break; const v1 = vpLeg(N, xs, p); let s = -sp(N, p); for (const x of xs) s += sp(x, p); const v2 = s / (p - 1); if (v1 !== v2) kumOK = false; kumN++; }
}
gt.push(`v_p Legendre-por-g == digitos (Kummer/soma de digitos), N=1e9, ${kumN} pares: ${kumOK ? 'OK' : 'FALHOU'}`);

gt.push(`controle zeta(1/2)=${ZH.toFixed(12)} (tabelado -1,460354508810); zeta(2)=${zeta(2).toFixed(10)} (pi^2/6=${(Math.PI ** 2 / 6).toFixed(10)}); zeta(0)=${zeta(1e-12).toFixed(6)} (esperado -0,5)`);
const zetaOK = Math.abs(ZH + 1.4603545088095868) < 1e-10 && Math.abs(zeta(2) - Math.PI ** 2 / 6) < 1e-10;
if (!ok || !multOK || !kumOK || !zetaOK) { console.log(gt.join('\n')); console.log('GROUND TRUTH FALHOU: nenhum resultado vale'); process.exit(1); }
return gt;
}
const ZH = zeta(0.5);

// ---------- previsoes ----------
const somaRaiz = (th, s) => th.reduce((a, t) => a + t ** s, 0) - 1;
const ci = (th, i) => -zeta(1 / i) * somaRaiz(th, 1 / i);               // coeficiente de N^(1/i-1/2)
const c2 = th => ci(th, 2);                                              // = -zeta(1/2)(sum sqrt theta - 1)
const lim = th => (th.length - 1) / 2 + c2(th);
const cauda = (th, N) => { let s = 0; for (let i = 3; N ** (1 / i) >= 2; i++) s += ci(th, i) * N ** (1 / i - 0.5); return s; };
const pred = (th, N) => lim(th) + cauda(th, N);

// ---------- medida por componente ----------
function medir(w, n) {
  const m = w.reduce((a, b) => a + b, 0), N = m * n, xs = w.map(x => x * n), r = Math.sqrt(N);
  const S = [0, 0, 0, 0]; // S[1], S[2], S[3] = soma i>=3
  for (const p of P) {
    if (p > r) break;
    const lp = Math.log(p); let i = 1;
    for (let q = p; q <= N; q *= p, i++) S[Math.min(i, 3)] += lp * g(N, xs, q);
  }
  return { N, C: (S[1] + S[2] + S[3]) / r, s1: S[1] / r, s2: S[2] / r, s3: S[3] / r };
}

// distribuicao esperada de g sobre um periodo (exata) e empirica de g(N/p) com peso ln p, p em (sqrt N/L, sqrt N]
function distEsperada(w) {
  const m = w.reduce((a, b) => a + b, 0), pts = new Set();
  for (let a = 0; a < m; a++) pts.add(a);
  for (const wj of w) for (let a = 0; a < wj; a++) pts.add(a * m / wj);
  const bs = [...pts].sort((a, b) => a - b); bs.push(m);
  const d = {};
  for (let i = 0; i + 1 < bs.length; i++) { const u = (bs[i] + bs[i + 1]) / 2; let v = Math.floor(u) - w.reduce((s, wj) => s + Math.floor(wj * u / m + 1e-12), 0); d[v] = (d[v] || 0) + (bs[i + 1] - bs[i]) / m; }
  return d;
}
function distEmpirica(w, n, L) {
  const m = w.reduce((a, b) => a + b, 0), N = m * n, xs = w.map(x => x * n), r = Math.sqrt(N), d = {}; let tot = 0;
  for (const p of P) { if (p > r) break; if (p <= r / L) continue; const v = g(N, xs, p), lp = Math.log(p); d[v] = (d[v] || 0) + lp; tot += lp; }
  for (const v in d) d[v] /= tot; return d;
}
const tv = (a, b) => { const ks = new Set([...Object.keys(a), ...Object.keys(b)]); let s = 0; for (const k of ks) s += Math.abs((a[k] || 0) - (b[k] || 0)); return s / 2; };

function principal() {
const gt = verificarGroundTruth();
// ---------- casos ----------
const CASOS = [
  ['binom 1/2 (ancora C-091)', [1, 1]], ['binom 2/5', [2, 3]], ['binom 3/7', [3, 4]], ['binom 1/3', [1, 2]], ['binom 1/10', [1, 9]],
  ['binom 1/7 [novo]', [1, 6]], ['binom 5/11 [novo]', [5, 6]], ['binom 3/10 [novo]', [3, 7]], ['binom 7/13 [novo]', [7, 6]], ['binom 1/20 [novo]', [1, 19]],
  ['central k=3', [1, 1, 1]], ['central k=4', [1, 1, 1, 1]], ['central k=6', [1, 1, 1, 1, 1, 1]], ['central k=7 [novo]', [1, 1, 1, 1, 1, 1, 1]],
  ['multi 1:2:4', [1, 2, 4]], ['multi 1:1:2 [novo]', [1, 1, 2]], ['multi 1:2:3:4 [novo]', [1, 2, 3, 4]], ['multi 2:3:5 [novo]', [2, 3, 5]],
];
const EXPS = CURTO ? [8, 10, 12] : [8, 10, 12, 13, 14, 15, 15.9];
const pc = x => (100 * x).toFixed(2) + '%';
const out = [];
out.push('# ruido-kummer-componentes.js - saida (T-288)'); out.push(`modo=${CURTO ? 'curto' : 'completo'} crivo<=${SIEVE} nprimos=${P.length}`);
out.push('## ground truth'); out.push(...gt);
out.push('');
out.push('## tabela A: C(N), previsao corrigida e componentes. rel = C/pred-1; relLim = C/lim-1');
out.push('caso | k | lim | N | C(N) | pred(N)=lim+cauda(i>=3) | rel | relLim | S1/sqrtN (alvo (k-1)/2) | S2/sqrtN (alvo c2) | S3+/sqrtN (alvo cauda)');
const resid = {}; // para a tabela de criterio
for (const [nome, w] of CASOS) {
  const m = w.reduce((a, b) => a + b, 0), th = w.map(x => x / m), L = lim(th);
  for (const e of EXPS) {
    const n = Math.floor(10 ** e / m); if (m * n > NMAX) continue;
    const R = medir(w, n), pr = pred(th, R.N), ca = cauda(th, R.N);
    (resid[nome] = resid[nome] || []).push({ e, N: R.N, rel: R.C / pr - 1, relLim: R.C / L - 1, r1: R.s1 - (th.length - 1) / 2, r2: R.s2 - c2(th), r3: R.s3 - ca });
    out.push(`${nome} | ${th.length} | ${L.toFixed(5)} | ${R.N} | ${R.C.toFixed(5)} | ${pr.toFixed(5)} | ${pc(R.C / pr - 1)} | ${pc(R.C / L - 1)} | ${R.s1.toFixed(5)} (${((th.length - 1) / 2).toFixed(4)}) | ${R.s2.toFixed(5)} (${c2(th).toFixed(5)}) | ${R.s3.toFixed(5)} (${ca.toFixed(5)})`);
  }
}
out.push('');
out.push('## tabela B: erro absoluto por componente (medido - alvo), em unidades de sqrt N: r1 = S1/sqrtN-(k-1)/2 [passo 1], r2 = S2/sqrtN-c2 [passo 2, teorema], r3 = S3+/sqrtN-cauda [heuristica i>=3]');
out.push('caso | N | r1 | r2 | r3 | r1*N^(1/4) | r2*N^(1/4)');
for (const nome in resid) for (const x of resid[nome]) out.push(`${nome} | ${x.N} | ${x.r1.toExponential(3)} | ${x.r2.toExponential(3)} | ${x.r3.toExponential(3)} | ${(x.r1 * x.N ** 0.25).toFixed(3)} | ${(x.r2 * x.N ** 0.25).toFixed(3)}`);
out.push('');
out.push('## tabela C: criterio pre-registrado, por escala. rel = C/pred-1 (media sobre os casos, min, max, nr de casos com rel>0)');
for (const e of EXPS) {
  const v = []; for (const nome in resid) { const x = resid[nome].find(z => z.e === e); if (x) v.push(x.rel); }
  if (!v.length) continue;
  const mean = v.reduce((a, b) => a + b, 0) / v.length;
  out.push(`N~1e${e}: casos=${v.length} media=${pc(mean)} min=${pc(Math.min(...v))} max=${pc(Math.max(...v))} maxabs=${pc(Math.max(...v.map(Math.abs)))} positivos=${v.filter(z => z > 0).length}/${v.length}`);
}
out.push('');
out.push('## tabela D: variacao de N perto de 1e14 (flutuacao; 8 valores de n, N entre 1e14 e 2e14)');
const FLU = CURTO ? [] : [['binom 1/2', [1, 1]], ['binom 2/5', [2, 3]], ['central k=3', [1, 1, 1]], ['multi 1:2:4', [1, 2, 4]]];
for (const [nome, w] of FLU) {
  const m = w.reduce((a, b) => a + b, 0), th = w.map(x => x / m), rs = [];
  for (let j = 0; j < 8; j++) { const n = Math.floor(1e14 * (1 + j / 7) / m); const R = medir(w, n); rs.push(R.C / pred(th, R.N) - 1); }
  const mu = rs.reduce((a, b) => a + b, 0) / 8, sd = Math.sqrt(rs.reduce((a, b) => a + (b - mu) ** 2, 0) / 7);
  out.push(`${nome}: rel por N = [${rs.map(pc).join(', ')}] media=${pc(mu)} dp=${pc(sd)}`);
}
out.push('');
out.push('## tabela E: passo 1, distribuicao de g(N/p) (peso ln p, p em (sqrt N/L, sqrt N]) contra a esperada por periodo; TV = distancia de variacao total');
const DST = CURTO ? [['binom 1/2', [1, 1]]] : [['binom 1/2', [1, 1]], ['binom 2/5', [2, 3]], ['central k=3', [1, 1, 1]], ['multi 1:2:4', [1, 2, 4]], ['multi 1:2:3:4', [1, 2, 3, 4]]];
for (const [nome, w] of DST) {
  const m = w.reduce((a, b) => a + b, 0), ex = distEsperada(w);
  for (const e of CURTO ? [12] : [10, 12, 14, 15.9]) for (const L of [4, 16]) {
    const n = Math.floor(10 ** e / m); if (m * n > NMAX) continue;
    out.push(`${nome} N~1e${e} L=${L}: TV=${tv(ex, distEmpirica(w, n, L)).toExponential(2)} esperada=${JSON.stringify(Object.fromEntries(Object.entries(ex).map(([a, b]) => [a, +b.toFixed(5)])))}`);
  }
}
console.log(out.join('\n'));
}
if (require.main === module) principal();

// interface reutilizavel (o modulo executa a medicao ao ser carregado; use apenas como referencia de nomes)
module.exports = { zeta, ci, c2, lim, cauda, pred, medir, g, fl };

## research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt

# ruido-kummer-componentes.js - saida (T-288)
modo=completo crivo<=100000000 nprimos=5761455
## ground truth
pi(1e+6)=78498 esperado 78498 OK
pi(1e+7)=664579 esperado 664579 OK
pi(1e+8)=5761455 esperado 5761455 OK
psi(1e6)/1e6=0.9996 (esperado ~0,9996)
psi(1e8)/1e8=0.99998 (esperado ~1,0000)
v_p Legendre-por-g == BigInt (6 multinomiais, 130 pares (multinomial,p)): OK
v_p Legendre-por-g == digitos (Kummer/soma de digitos), N=1e9, 12609 pares: OK
controle zeta(1/2)=-1.460354508810 (tabelado -1,460354508810); zeta(2)=1.6449340668 (pi^2/6=1.6449340668); zeta(0)=-0.500000 (esperado -0,5)

## tabela A: C(N), previsao corrigida e componentes. rel = C/pred-1; relLim = C/lim-1
caso | k | lim | N | C(N) | pred(N)=lim+cauda(i>=3) | rel | relLim | S1/sqrtN (alvo (k-1)/2) | S2/sqrtN (alvo c2) | S3+/sqrtN (alvo cauda)
binom 1/2 (ancora C-091) | 2 | 1.10490 | 100000000 | 1.13760 | 1.14480 | -0.63% | 2.96% | 0.50329 (0.5000) | 0.59723 (0.60490) | 0.03708 (0.03990)
binom 1/2 (ancora C-091) | 2 | 1.10490 | 10000000000 | 1.12798 | 1.12053 | 0.66% | 2.09% | 0.50831 (0.5000) | 0.60497 (0.60490) | 0.01469 (0.01563)
binom 1/2 (ancora C-091) | 2 | 1.10490 | 1000000000000 | 1.10968 | 1.11149 | -0.16% | 0.43% | 0.49906 (0.5000) | 0.60409 (0.60490) | 0.00652 (0.00659)
binom 1/2 (ancora C-091) | 2 | 1.10490 | 10000000000000 | 1.10601 | 1.10925 | -0.29% | 0.10% | 0.49714 (0.5000) | 0.60458 (0.60490) | 0.00430 (0.00435)
binom 1/2 (ancora C-091) | 2 | 1.10490 | 100000000000000 | 1.10652 | 1.10779 | -0.11% | 0.15% | 0.49918 (0.5000) | 0.60449 (0.60490) | 0.00285 (0.00290)
binom 1/2 (ancora C-091) | 2 | 1.10490 | 1000000000000000 | 1.10707 | 1.10684 | 0.02% | 0.20% | 0.50020 (0.5000) | 0.60493 (0.60490) | 0.00195 (0.00194)
binom 1/2 (ancora C-091) | 2 | 1.10490 | 7943282347242822 | 1.10585 | 1.10625 | -0.04% | 0.09% | 0.49960 (0.5000) | 0.60490 (0.60490) | 0.00135 (0.00135)
binom 2/5 | 2 | 1.09444 | 100000000 | 1.09874 | 1.13393 | -3.10% | 0.39% | 0.47579 (0.5000) | 0.58551 (0.59444) | 0.03744 (0.03949)
binom 2/5 | 2 | 1.09444 | 10000000000 | 1.10962 | 1.10990 | -0.02% | 1.39% | 0.50005 (0.5000) | 0.59482 (0.59444) | 0.01474 (0.01546)
binom 2/5 | 2 | 1.09444 | 1000000000000 | 1.10197 | 1.10095 | 0.09% | 0.69% | 0.50227 (0.5000) | 0.59340 (0.59444) | 0.00629 (0.00651)
binom 2/5 | 2 | 1.09444 | 10000000000000 | 1.09921 | 1.09874 | 0.04% | 0.44% | 0.50037 (0.5000) | 0.59467 (0.59444) | 0.00418 (0.00430)
binom 2/5 | 2 | 1.09444 | 100000000000000 | 1.09701 | 1.09730 | -0.03% | 0.23% | 0.50011 (0.5000) | 0.59408 (0.59444) | 0.00283 (0.00286)
binom 2/5 | 2 | 1.09444 | 1000000000000000 | 1.09619 | 1.09635 | -0.02% | 0.16% | 0.50000 (0.5000) | 0.59429 (0.59444) | 0.00190 (0.00191)
binom 2/5 | 2 | 1.09444 | 7943282347242820 | 1.09567 | 1.09578 | -0.01% | 0.11% | 0.50008 (0.5000) | 0.59424 (0.59444) | 0.00134 (0.00134)
binom 3/7 | 2 | 1.09960 | 99999998 | 1.11660 | 1.13929 | -1.99% | 1.55% | 0.48721 (0.5000) | 0.59249 (0.59960) | 0.03690 (0.03969)
binom 3/7 | 2 | 1.09960 | 9999999996 | 1.11774 | 1.11514 | 0.23% | 1.65% | 0.50624 (0.5000) | 0.59742 (0.59960) | 0.01408 (0.01554)
binom 3/7 | 2 | 1.09960 | 999999999999 | 1.10831 | 1.10614 | 0.20% | 0.79% | 0.50202 (0.5000) | 0.59979 (0.59960) | 0.00650 (0.00655)
binom 3/7 | 2 | 1.09960 | 9999999999997 | 1.10508 | 1.10392 | 0.11% | 0.50% | 0.50185 (0.5000) | 0.59902 (0.59960) | 0.00421 (0.00432)
binom 3/7 | 2 | 1.09960 | 99999999999998 | 1.10144 | 1.10247 | -0.09% | 0.17% | 0.49952 (0.5000) | 0.59906 (0.59960) | 0.00285 (0.00288)
binom 3/7 | 2 | 1.09960 | 999999999999994 | 1.10157 | 1.10152 | 0.00% | 0.18% | 0.50010 (0.5000) | 0.59954 (0.59960) | 0.00192 (0.00193)
binom 3/7 | 2 | 1.09960 | 7943282347242816 | 1.10063 | 1.10094 | -0.03% | 0.09% | 0.49980 (0.5000) | 0.59949 (0.59960) | 0.00134 (0.00135)
binom 1/3 | 2 | 1.07516 | 99999999 | 1.09815 | 1.11387 | -1.41% | 2.14% | 0.48758 (0.5000) | 0.57697 (0.57516) | 0.03360 (0.03871)
binom 1/3 | 2 | 1.07516 | 9999999999 | 1.08317 | 1.09029 | -0.65% | 0.75% | 0.49646 (0.5000) | 0.57298 (0.57516) | 0.01373 (0.01513)
binom 1/3 | 2 | 1.07516 | 999999999999 | 1.08156 | 1.08152 | 0.00% | 0.60% | 0.50072 (0.5000) | 0.57462 (0.57516) | 0.00622 (0.00637)
binom 1/3 | 2 | 1.07516 | 9999999999999 | 1.08024 | 1.07936 | 0.08% | 0.47% | 0.50061 (0.5000) | 0.57555 (0.57516) | 0.00408 (0.00420)
binom 1/3 | 2 | 1.07516 | 99999999999999 | 1.07664 | 1.07795 | -0.12% | 0.14% | 0.49905 (0.5000) | 0.57481 (0.57516) | 0.00278 (0.00280)
binom 1/3 | 2 | 1.07516 | 999999999999999 | 1.07693 | 1.07703 | -0.01% | 0.17% | 0.50010 (0.5000) | 0.57497 (0.57516) | 0.00186 (0.00187)
binom 1/3 | 2 | 1.07516 | 7943282347242822 | 1.07624 | 1.07646 | -0.02% | 0.10% | 0.49994 (0.5000) | 0.57500 (0.57516) | 0.00131 (0.00131)
binom 1/10 | 2 | 0.88686 | 100000000 | 0.90821 | 0.91751 | -1.01% | 2.41% | 0.49616 (0.5000) | 0.38556 (0.38686) | 0.02649 (0.03065)
binom 1/10 | 2 | 0.88686 | 10000000000 | 0.90007 | 0.89861 | 0.16% | 1.49% | 0.50091 (0.5000) | 0.38820 (0.38686) | 0.01096 (0.01175)
binom 1/10 | 2 | 0.88686 | 1000000000000 | 0.89545 | 0.89175 | 0.41% | 0.97% | 0.50500 (0.5000) | 0.38572 (0.38686) | 0.00474 (0.00489)
binom 1/10 | 2 | 0.88686 | 10000000000000 | 0.88891 | 0.89008 | -0.13% | 0.23% | 0.49912 (0.5000) | 0.38667 (0.38686) | 0.00312 (0.00322)
binom 1/10 | 2 | 0.88686 | 100000000000000 | 0.88825 | 0.88900 | -0.08% | 0.16% | 0.49954 (0.5000) | 0.38661 (0.38686) | 0.00210 (0.00214)
binom 1/10 | 2 | 0.88686 | 1000000000000000 | 0.88830 | 0.88829 | 0.00% | 0.16% | 0.50004 (0.5000) | 0.38687 (0.38686) | 0.00140 (0.00143)
binom 1/10 | 2 | 0.88686 | 7943282347242820 | 0.88774 | 0.88786 | -0.01% | 0.10% | 0.49996 (0.5000) | 0.38679 (0.38686) | 0.00099 (0.00100)
binom 1/7 [novo] | 2 | 0.94363 | 99999998 | 0.94900 | 0.97683 | -2.85% | 0.57% | 0.47621 (0.5000) | 0.44246 (0.44363) | 0.03033 (0.03319)
binom 1/7 [novo] | 2 | 0.94363 | 9999999996 | 0.96485 | 0.95645 | 0.88% | 2.25% | 0.50947 (0.5000) | 0.44354 (0.44363) | 0.01184 (0.01281)
binom 1/7 [novo] | 2 | 0.94363 | 999999999999 | 0.95216 | 0.94899 | 0.33% | 0.90% | 0.50341 (0.5000) | 0.44347 (0.44363) | 0.00528 (0.00535)
binom 1/7 [novo] | 2 | 0.94363 | 9999999999997 | 0.94683 | 0.94716 | -0.04% | 0.34% | 0.50075 (0.5000) | 0.44267 (0.44363) | 0.00341 (0.00353)
binom 1/7 [novo] | 2 | 0.94363 | 99999999999998 | 0.94530 | 0.94598 | -0.07% | 0.18% | 0.49981 (0.5000) | 0.44318 (0.44363) | 0.00231 (0.00234)
binom 1/7 [novo] | 2 | 0.94363 | 999999999999994 | 0.94532 | 0.94520 | 0.01% | 0.18% | 0.50014 (0.5000) | 0.44363 (0.44363) | 0.00155 (0.00157)
binom 1/7 [novo] | 2 | 0.94363 | 7943282347242816 | 0.94430 | 0.94473 | -0.04% | 0.07% | 0.49971 (0.5000) | 0.44350 (0.44363) | 0.00109 (0.00109)
binom 5/11 [novo] | 2 | 1.10276 | 99999999 | 1.12914 | 1.14258 | -1.18% | 2.39% | 0.48632 (0.5000) | 0.60582 (0.60276) | 0.03699 (0.03982)
binom 5/11 [novo] | 2 | 1.10276 | 9999999999 | 1.12035 | 1.11836 | 0.18% | 1.60% | 0.50393 (0.5000) | 0.60140 (0.60276) | 0.01503 (0.01560)
binom 5/11 [novo] | 2 | 1.10276 | 999999999999 | 1.10921 | 1.10933 | -0.01% | 0.58% | 0.50076 (0.5000) | 0.60195 (0.60276) | 0.00650 (0.00657)
binom 5/11 [novo] | 2 | 1.10276 | 9999999999990 | 1.10687 | 1.10710 | -0.02% | 0.37% | 0.50065 (0.5000) | 0.60201 (0.60276) | 0.00422 (0.00434)
binom 5/11 [novo] | 2 | 1.10276 | 99999999999999 | 1.10475 | 1.10565 | -0.08% | 0.18% | 0.49948 (0.5000) | 0.60241 (0.60276) | 0.00287 (0.00289)
binom 5/11 [novo] | 2 | 1.10276 | 999999999999990 | 1.10429 | 1.10469 | -0.04% | 0.14% | 0.49979 (0.5000) | 0.60257 (0.60276) | 0.00192 (0.00193)
binom 5/11 [novo] | 2 | 1.10276 | 7943282347242814 | 1.10411 | 1.10411 | -0.00% | 0.12% | 0.50008 (0.5000) | 0.60268 (0.60276) | 0.00135 (0.00135)
binom 3/10 [novo] | 2 | 1.06133 | 100000000 | 1.07845 | 1.09949 | -1.91% | 1.61% | 0.49493 (0.5000) | 0.55234 (0.56133) | 0.03117 (0.03815)
binom 3/10 [novo] | 2 | 1.06133 | 10000000000 | 1.07235 | 1.07623 | -0.36% | 1.04% | 0.49897 (0.5000) | 0.55949 (0.56133) | 0.01389 (0.01490)
binom 3/10 [novo] | 2 | 1.06133 | 1000000000000 | 1.06986 | 1.06760 | 0.21% | 0.80% | 0.50385 (0.5000) | 0.55983 (0.56133) | 0.00618 (0.00626)
binom 3/10 [novo] | 2 | 1.06133 | 10000000000000 | 1.06547 | 1.06547 | 0.00% | 0.39% | 0.50021 (0.5000) | 0.56115 (0.56133) | 0.00411 (0.00414)
binom 3/10 [novo] | 2 | 1.06133 | 100000000000000 | 1.06345 | 1.06409 | -0.06% | 0.20% | 0.49963 (0.5000) | 0.56109 (0.56133) | 0.00274 (0.00275)
binom 3/10 [novo] | 2 | 1.06133 | 1000000000000000 | 1.06385 | 1.06317 | 0.06% | 0.24% | 0.50079 (0.5000) | 0.56123 (0.56133) | 0.00184 (0.00184)
binom 3/10 [novo] | 2 | 1.06133 | 7943282347242820 | 1.06252 | 1.06262 | -0.01% | 0.11% | 0.49993 (0.5000) | 0.56130 (0.56133) | 0.00129 (0.00129)
binom 7/13 [novo] | 2 | 1.10337 | 99999991 | 1.11884 | 1.14321 | -2.13% | 1.40% | 0.48293 (0.5000) | 0.59833 (0.60337) | 0.03758 (0.03984)
binom 7/13 [novo] | 2 | 1.10337 | 9999999997 | 1.11258 | 1.11897 | -0.57% | 0.84% | 0.49551 (0.5000) | 0.60255 (0.60337) | 0.01452 (0.01561)
binom 7/13 [novo] | 2 | 1.10337 | 999999999999 | 1.10911 | 1.10994 | -0.07% | 0.52% | 0.50115 (0.5000) | 0.60146 (0.60337) | 0.00651 (0.00658)
binom 7/13 [novo] | 2 | 1.10337 | 9999999999990 | 1.10730 | 1.10771 | -0.04% | 0.36% | 0.49997 (0.5000) | 0.60307 (0.60337) | 0.00426 (0.00434)
binom 7/13 [novo] | 2 | 1.10337 | 99999999999991 | 1.10620 | 1.10626 | -0.01% | 0.26% | 0.50051 (0.5000) | 0.60281 (0.60337) | 0.00288 (0.00289)
binom 7/13 [novo] | 2 | 1.10337 | 999999999999988 | 1.10565 | 1.10530 | 0.03% | 0.21% | 0.50043 (0.5000) | 0.60329 (0.60337) | 0.00193 (0.00193)
binom 7/13 [novo] | 2 | 1.10337 | 7943282347242814 | 1.10498 | 1.10472 | 0.02% | 0.15% | 0.50021 (0.5000) | 0.60341 (0.60337) | 0.00135 (0.00135)
binom 1/20 [novo] | 2 | 0.78957 | 100000000 | 0.83274 | 0.81554 | 2.11% | 5.47% | 0.51510 (0.5000) | 0.29432 (0.28957) | 0.02332 (0.02597)
binom 1/20 [novo] | 2 | 0.78957 | 10000000000 | 0.79420 | 0.79937 | -0.65% | 0.59% | 0.49669 (0.5000) | 0.28817 (0.28957) | 0.00934 (0.00980)
binom 1/20 [novo] | 2 | 0.78957 | 1000000000000 | 0.79259 | 0.79361 | -0.13% | 0.38% | 0.50039 (0.5000) | 0.28810 (0.28957) | 0.00410 (0.00404)
binom 1/20 [novo] | 2 | 0.78957 | 10000000000000 | 0.79196 | 0.79222 | -0.03% | 0.30% | 0.49982 (0.5000) | 0.28953 (0.28957) | 0.00261 (0.00265)
binom 1/20 [novo] | 2 | 0.78957 | 100000000000000 | 0.79058 | 0.79133 | -0.09% | 0.13% | 0.49958 (0.5000) | 0.28923 (0.28957) | 0.00176 (0.00176)
binom 1/20 [novo] | 2 | 0.78957 | 1000000000000000 | 0.79010 | 0.79074 | -0.08% | 0.07% | 0.49956 (0.5000) | 0.28939 (0.28957) | 0.00115 (0.00117)
binom 1/20 [novo] | 2 | 0.78957 | 7943282347242820 | 0.79015 | 0.79039 | -0.03% | 0.07% | 0.49979 (0.5000) | 0.28954 (0.28957) | 0.00082 (0.00082)
central k=3 | 3 | 2.06905 | 99999999 | 2.13553 | 2.14337 | -0.37% | 3.21% | 1.00377 (1.0000) | 1.06513 (1.06905) | 0.06662 (0.07432)
central k=3 | 3 | 2.06905 | 9999999999 | 2.07925 | 2.09800 | -0.89% | 0.49% | 0.99021 (1.0000) | 1.06219 (1.06905) | 0.02685 (0.02895)
central k=3 | 3 | 2.06905 | 999999999999 | 2.07782 | 2.08121 | -0.16% | 0.42% | 0.99776 (1.0000) | 1.06832 (1.06905) | 0.01175 (0.01216)
central k=3 | 3 | 2.06905 | 9999999999999 | 2.07808 | 2.07708 | 0.05% | 0.44% | 1.00062 (1.0000) | 1.06961 (1.06905) | 0.00785 (0.00802)
central k=3 | 3 | 2.06905 | 99999999999999 | 2.07295 | 2.07439 | -0.07% | 0.19% | 0.99906 (1.0000) | 1.06858 (1.06905) | 0.00530 (0.00534)
central k=3 | 3 | 2.06905 | 999999999999999 | 2.07206 | 2.07262 | -0.03% | 0.15% | 0.99975 (1.0000) | 1.06876 (1.06905) | 0.00355 (0.00357)
central k=3 | 3 | 2.06905 | 7943282347242822 | 2.07148 | 2.07155 | -0.00% | 0.12% | 1.00009 (1.0000) | 1.06890 (1.06905) | 0.00248 (0.00249)
central k=4 | 4 | 2.96035 | 100000000 | 3.01349 | 3.06599 | -1.71% | 1.79% | 1.49249 (1.5000) | 1.43668 (1.46035) | 0.08432 (0.10563)
central k=4 | 4 | 2.96035 | 10000000000 | 2.98382 | 3.00132 | -0.58% | 0.79% | 1.48703 (1.5000) | 1.45799 (1.46035) | 0.03880 (0.04097)
central k=4 | 4 | 2.96035 | 1000000000000 | 2.96723 | 2.97752 | -0.35% | 0.23% | 1.49405 (1.5000) | 1.45643 (1.46035) | 0.01675 (0.01716)
central k=4 | 4 | 2.96035 | 10000000000000 | 2.97009 | 2.97167 | -0.05% | 0.33% | 1.49955 (1.5000) | 1.45923 (1.46035) | 0.01131 (0.01132)
central k=4 | 4 | 2.96035 | 100000000000000 | 2.96592 | 2.96788 | -0.07% | 0.19% | 1.49892 (1.5000) | 1.45959 (1.46035) | 0.00741 (0.00752)
central k=4 | 4 | 2.96035 | 1000000000000000 | 2.96507 | 2.96538 | -0.01% | 0.16% | 1.50009 (1.5000) | 1.45999 (1.46035) | 0.00500 (0.00503)
central k=4 | 4 | 2.96035 | 7943282347242820 | 2.96383 | 2.96387 | -0.00% | 0.12% | 1.49986 (1.5000) | 1.46047 (1.46035) | 0.00350 (0.00351)
central k=6 | 6 | 4.61677 | 99999996 | 4.68750 | 4.77925 | -1.92% | 1.53% | 2.45084 (2.5000) | 2.09490 (2.11677) | 0.14175 (0.16248)
central k=6 | 6 | 4.61677 | 9999999996 | 4.65407 | 4.67936 | -0.54% | 0.81% | 2.48417 (2.5000) | 2.11174 (2.11677) | 0.05816 (0.06259)
central k=6 | 6 | 4.61677 | 999999999996 | 4.63667 | 4.64288 | -0.13% | 0.43% | 2.49685 (2.5000) | 2.11450 (2.11677) | 0.02532 (0.02612)
central k=6 | 6 | 4.61677 | 9999999999996 | 4.63329 | 4.63397 | -0.01% | 0.36% | 2.49925 (2.5000) | 2.11714 (2.11677) | 0.01689 (0.01720)
central k=6 | 6 | 4.61677 | 99999999999996 | 4.62414 | 4.62819 | -0.09% | 0.16% | 2.49700 (2.5000) | 2.11590 (2.11677) | 0.01124 (0.01142)
central k=6 | 6 | 4.61677 | 999999999999996 | 4.62286 | 4.62440 | -0.03% | 0.13% | 2.49887 (2.5000) | 2.11639 (2.11677) | 0.00760 (0.00763)
central k=6 | 6 | 4.61677 | 7943282347242822 | 4.62132 | 4.62210 | -0.02% | 0.10% | 2.49959 (2.5000) | 2.11642 (2.11677) | 0.00531 (0.00533)
central k=7 [novo] | 7 | 5.40338 | 99999998 | 5.43022 | 5.59228 | -2.90% | 0.50% | 2.89582 (3.0000) | 2.37198 (2.40338) | 0.16242 (0.18890)
central k=7 [novo] | 7 | 5.40338 | 9999999996 | 5.50543 | 5.47594 | 0.54% | 1.89% | 3.04643 (3.0000) | 2.39231 (2.40338) | 0.06670 (0.07256)
central k=7 [novo] | 7 | 5.40338 | 999999999999 | 5.42753 | 5.43361 | -0.11% | 0.45% | 2.99506 (3.0000) | 2.40316 (2.40338) | 0.02930 (0.03023)
central k=7 [novo] | 7 | 5.40338 | 9999999999997 | 5.42019 | 5.42328 | -0.06% | 0.31% | 3.00150 (3.0000) | 2.39922 (2.40338) | 0.01948 (0.01990)
central k=7 [novo] | 7 | 5.40338 | 99999999999998 | 5.41229 | 5.41659 | -0.08% | 0.16% | 2.99758 (3.0000) | 2.40158 (2.40338) | 0.01313 (0.01321)
central k=7 [novo] | 7 | 5.40338 | 999999999999994 | 5.41081 | 5.41220 | -0.03% | 0.14% | 2.99945 (3.0000) | 2.40254 (2.40338) | 0.00881 (0.00882)
central k=7 [novo] | 7 | 5.40338 | 7943282347242816 | 5.40697 | 5.40954 | -0.05% | 0.07% | 2.99761 (3.0000) | 2.40324 (2.40338) | 0.00611 (0.00616)
multi 1:2:4 | 3 | 1.97612 | 99999998 | 2.01054 | 2.04639 | -1.75% | 1.74% | 0.98237 (1.0000) | 0.96520 (0.97612) | 0.06297 (0.07026)
multi 1:2:4 | 3 | 1.97612 | 9999999996 | 2.00338 | 2.00338 | 0.00% | 1.38% | 1.00646 (1.0000) | 0.97136 (0.97612) | 0.02557 (0.02725)
multi 1:2:4 | 3 | 1.97612 | 999999999999 | 1.98843 | 1.98754 | 0.04% | 0.62% | 1.00123 (1.0000) | 0.97604 (0.97612) | 0.01116 (0.01142)
multi 1:2:4 | 3 | 1.97612 | 9999999999997 | 1.98447 | 1.98365 | 0.04% | 0.42% | 1.00180 (1.0000) | 0.97532 (0.97612) | 0.00735 (0.00753)
multi 1:2:4 | 3 | 1.97612 | 99999999999998 | 1.97871 | 1.98113 | -0.12% | 0.13% | 0.99845 (1.0000) | 0.97527 (0.97612) | 0.00499 (0.00500)
multi 1:2:4 | 3 | 1.97612 | 999999999999994 | 1.97876 | 1.97947 | -0.04% | 0.13% | 0.99952 (1.0000) | 0.97589 (0.97612) | 0.00335 (0.00335)
multi 1:2:4 | 3 | 1.97612 | 7943282347242816 | 1.97772 | 1.97846 | -0.04% | 0.08% | 0.99936 (1.0000) | 0.97603 (0.97612) | 0.00233 (0.00234)
multi 1:1:2 [novo] | 3 | 2.03263 | 100000000 | 2.07555 | 2.10539 | -1.42% | 2.11% | 0.99789 (1.0000) | 1.01695 (1.03263) | 0.06070 (0.07277)
multi 1:1:2 [novo] | 3 | 2.03263 | 10000000000 | 2.05590 | 2.06093 | -0.24% | 1.14% | 0.99767 (1.0000) | 1.03148 (1.03263) | 0.02675 (0.02830)
multi 1:1:2 [novo] | 3 | 2.03263 | 1000000000000 | 2.03845 | 2.04450 | -0.30% | 0.29% | 0.99655 (1.0000) | 1.03026 (1.03263) | 0.01164 (0.01187)
multi 1:1:2 [novo] | 3 | 2.03263 | 10000000000000 | 2.03805 | 2.04046 | -0.12% | 0.27% | 0.99834 (1.0000) | 1.03190 (1.03263) | 0.00781 (0.00783)
multi 1:1:2 [novo] | 3 | 2.03263 | 100000000000000 | 2.03622 | 2.03783 | -0.08% | 0.18% | 0.99905 (1.0000) | 1.03204 (1.03263) | 0.00513 (0.00521)
multi 1:1:2 [novo] | 3 | 2.03263 | 1000000000000000 | 2.03607 | 2.03611 | -0.00% | 0.17% | 1.00014 (1.0000) | 1.03246 (1.03263) | 0.00347 (0.00348)
multi 1:1:2 [novo] | 3 | 2.03263 | 7943282347242820 | 2.03484 | 2.03506 | -0.01% | 0.11% | 0.99973 (1.0000) | 1.03268 (1.03263) | 0.00243 (0.00243)
multi 1:2:3:4 [novo] | 4 | 2.87802 | 100000000 | 2.92554 | 2.97981 | -1.82% | 1.65% | 1.47310 (1.5000) | 1.36481 (1.37802) | 0.08763 (0.10179)
multi 1:2:3:4 [novo] | 4 | 2.87802 | 10000000000 | 2.90389 | 2.91738 | -0.46% | 0.90% | 1.49328 (1.5000) | 1.37357 (1.37802) | 0.03704 (0.03936)
multi 1:2:3:4 [novo] | 4 | 2.87802 | 1000000000000 | 2.89333 | 2.89448 | -0.04% | 0.53% | 1.50093 (1.5000) | 1.37662 (1.37802) | 0.01578 (0.01646)
multi 1:2:3:4 [novo] | 4 | 2.87802 | 10000000000000 | 2.88655 | 2.88887 | -0.08% | 0.30% | 1.49809 (1.5000) | 1.37782 (1.37802) | 0.01063 (0.01085)
multi 1:2:3:4 [novo] | 4 | 2.87802 | 100000000000000 | 2.88330 | 2.88523 | -0.07% | 0.18% | 1.49887 (1.5000) | 1.37729 (1.37802) | 0.00713 (0.00721)
multi 1:2:3:4 [novo] | 4 | 2.87802 | 1000000000000000 | 2.88218 | 2.88284 | -0.02% | 0.14% | 1.49972 (1.5000) | 1.37768 (1.37802) | 0.00478 (0.00482)
multi 1:2:3:4 [novo] | 4 | 2.87802 | 7943282347242820 | 2.88060 | 2.88138 | -0.03% | 0.09% | 1.49947 (1.5000) | 1.37777 (1.37802) | 0.00336 (0.00337)
multi 2:3:5 [novo] | 3 | 2.02523 | 100000000 | 2.06434 | 2.09766 | -1.59% | 1.93% | 0.98746 (1.0000) | 1.01446 (1.02523) | 0.06242 (0.07243)
multi 2:3:5 [novo] | 3 | 2.02523 | 10000000000 | 2.05106 | 2.05339 | -0.11% | 1.28% | 0.99996 (1.0000) | 1.02430 (1.02523) | 0.02680 (0.02816)
multi 2:3:5 [novo] | 3 | 2.02523 | 1000000000000 | 2.03616 | 2.03704 | -0.04% | 0.54% | 1.00060 (1.0000) | 1.02410 (1.02523) | 0.01145 (0.01181)
multi 2:3:5 [novo] | 3 | 2.02523 | 10000000000000 | 2.03062 | 2.03302 | -0.12% | 0.27% | 0.99812 (1.0000) | 1.02481 (1.02523) | 0.00769 (0.00779)
multi 2:3:5 [novo] | 3 | 2.02523 | 100000000000000 | 2.02894 | 2.03041 | -0.07% | 0.18% | 0.99925 (1.0000) | 1.02457 (1.02523) | 0.00511 (0.00518)
multi 2:3:5 [novo] | 3 | 2.02523 | 1000000000000000 | 2.02882 | 2.02870 | 0.01% | 0.18% | 1.00033 (1.0000) | 1.02503 (1.02523) | 0.00345 (0.00346)
multi 2:3:5 [novo] | 3 | 2.02523 | 7943282347242820 | 2.02708 | 2.02765 | -0.03% | 0.09% | 0.99951 (1.0000) | 1.02515 (1.02523) | 0.00242 (0.00242)

## tabela B: erro absoluto por componente (medido - alvo), em unidades de sqrt N: r1 = S1/sqrtN-(k-1)/2 [passo 1], r2 = S2/sqrtN-c2 [passo 2, teorema], r3 = S3+/sqrtN-cauda [heuristica i>=3]
caso | N | r1 | r2 | r3 | r1*N^(1/4) | r2*N^(1/4)
binom 1/2 (ancora C-091) | 100000000 | 3.291e-3 | -7.671e-3 | -2.821e-3 | 0.329 | -0.767
binom 1/2 (ancora C-091) | 10000000000 | 8.313e-3 | 7.516e-5 | -9.423e-4 | 2.629 | 0.024
binom 1/2 (ancora C-091) | 1000000000000 | -9.423e-4 | -8.038e-4 | -6.252e-5 | -0.942 | -0.804
binom 1/2 (ancora C-091) | 10000000000000 | -2.863e-3 | -3.236e-4 | -4.928e-5 | -5.092 | -0.575
binom 1/2 (ancora C-091) | 100000000000000 | -8.187e-4 | -4.116e-4 | -4.231e-5 | -2.589 | -1.302
binom 1/2 (ancora C-091) | 1000000000000000 | 1.990e-4 | 3.179e-5 | 7.876e-6 | 1.119 | 0.179
binom 1/2 (ancora C-091) | 7943282347242822 | -4.002e-4 | -1.891e-6 | -2.201e-6 | -3.778 | -0.018
binom 2/5 | 100000000 | -2.421e-2 | -8.926e-3 | -2.046e-3 | -2.421 | -0.893
binom 2/5 | 10000000000 | 5.168e-5 | 3.840e-4 | -7.130e-4 | 0.016 | 0.121
binom 2/5 | 1000000000000 | 2.273e-3 | -1.036e-3 | -2.209e-4 | 2.273 | -1.036
binom 2/5 | 10000000000000 | 3.706e-4 | 2.283e-4 | -1.242e-4 | 0.659 | 0.406
binom 2/5 | 100000000000000 | 1.060e-4 | -3.641e-4 | -3.282e-5 | 0.335 | -1.152
binom 2/5 | 1000000000000000 | 3.833e-6 | -1.519e-4 | -1.805e-5 | 0.022 | -0.854
binom 2/5 | 7943282347242820 | 8.351e-5 | -1.970e-4 | 4.646e-6 | 0.788 | -1.860
binom 3/7 | 99999998 | -1.279e-2 | -7.107e-3 | -2.790e-3 | -1.279 | -0.711
binom 3/7 | 9999999996 | 6.235e-3 | -2.173e-3 | -1.459e-3 | 1.972 | -0.687
binom 3/7 | 999999999999 | 2.022e-3 | 1.911e-4 | -4.586e-5 | 2.022 | 0.191
binom 3/7 | 9999999999997 | 1.849e-3 | -5.718e-4 | -1.147e-4 | 3.289 | -1.017
binom 3/7 | 99999999999998 | -4.779e-4 | -5.330e-4 | -2.314e-5 | -1.511 | -1.686
binom 3/7 | 999999999999994 | 1.049e-4 | -5.426e-5 | -6.571e-6 | 0.590 | -0.305
binom 3/7 | 7943282347242816 | -2.017e-4 | -1.090e-4 | -3.840e-6 | -1.904 | -1.029
binom 1/3 | 99999999 | -1.242e-2 | 1.813e-3 | -5.110e-3 | -1.242 | 0.181
binom 1/3 | 9999999999 | -3.542e-3 | -2.177e-3 | -1.397e-3 | -1.120 | -0.688
binom 1/3 | 999999999999 | 7.185e-4 | -5.320e-4 | -1.460e-4 | 0.719 | -0.532
binom 1/3 | 9999999999999 | 6.068e-4 | 3.960e-4 | -1.237e-4 | 1.079 | 0.704
binom 1/3 | 99999999999999 | -9.530e-4 | -3.425e-4 | -1.274e-5 | -3.014 | -1.083
binom 1/3 | 999999999999999 | 9.856e-5 | -1.847e-4 | -6.532e-6 | 0.554 | -1.039
binom 1/3 | 7943282347242822 | -6.197e-5 | -1.574e-4 | -1.892e-6 | -0.585 | -1.486
binom 1/10 | 100000000 | -3.840e-3 | -1.308e-3 | -4.159e-3 | -0.384 | -0.131
binom 1/10 | 10000000000 | 9.090e-4 | 1.336e-3 | -7.869e-4 | 0.287 | 0.422
binom 1/10 | 1000000000000 | 4.997e-3 | -1.147e-3 | -1.493e-4 | 4.997 | -1.147
binom 1/10 | 10000000000000 | -8.824e-4 | -1.892e-4 | -1.011e-4 | -1.569 | -0.336
binom 1/10 | 100000000000000 | -4.601e-4 | -2.570e-4 | -3.152e-5 | -1.455 | -0.813
binom 1/10 | 1000000000000000 | 3.759e-5 | 1.017e-6 | -2.465e-5 | 0.211 | 0.006
binom 1/10 | 7943282347242820 | -3.584e-5 | -7.604e-5 | -3.051e-6 | -0.338 | -0.718
binom 1/7 [novo] | 99999998 | -2.379e-2 | -1.174e-3 | -2.864e-3 | -2.379 | -0.117
binom 1/7 [novo] | 9999999996 | 9.474e-3 | -9.694e-5 | -9.764e-4 | 2.996 | -0.031
binom 1/7 [novo] | 999999999999 | 3.411e-3 | -1.675e-4 | -7.397e-5 | 3.411 | -0.167
binom 1/7 [novo] | 9999999999997 | 7.505e-4 | -9.649e-4 | -1.174e-4 | 1.335 | -1.716
binom 1/7 [novo] | 99999999999998 | -1.898e-4 | -4.557e-4 | -2.897e-5 | -0.600 | -1.441
binom 1/7 [novo] | 999999999999994 | 1.374e-4 | -1.505e-6 | -1.170e-5 | 0.773 | -0.008
binom 1/7 [novo] | 7943282347242816 | -2.859e-4 | -1.356e-4 | -1.099e-6 | -2.699 | -1.280
binom 5/11 [novo] | 99999999 | -1.368e-2 | 3.065e-3 | -2.823e-3 | -1.368 | 0.307
binom 5/11 [novo] | 9999999999 | 3.927e-3 | -1.364e-3 | -5.660e-4 | 1.242 | -0.431
binom 5/11 [novo] | 999999999999 | 7.609e-4 | -8.138e-4 | -7.038e-5 | 0.761 | -0.814
binom 5/11 [novo] | 9999999999990 | 6.465e-4 | -7.540e-4 | -1.251e-4 | 1.150 | -1.341
binom 5/11 [novo] | 99999999999999 | -5.237e-4 | -3.534e-4 | -1.871e-5 | -1.656 | -1.118
binom 5/11 [novo] | 999999999999990 | -2.065e-4 | -1.873e-4 | -9.898e-6 | -1.161 | -1.053
binom 5/11 [novo] | 7943282347242814 | 8.099e-5 | -7.876e-5 | -5.475e-6 | 0.765 | -0.744
binom 3/10 [novo] | 100000000 | -5.070e-3 | -8.992e-3 | -6.978e-3 | -0.507 | -0.899
binom 3/10 [novo] | 10000000000 | -1.034e-3 | -1.840e-3 | -1.010e-3 | -0.327 | -0.582
binom 3/10 [novo] | 1000000000000 | 3.853e-3 | -1.506e-3 | -8.117e-5 | 3.853 | -1.506
binom 3/10 [novo] | 10000000000000 | 2.102e-4 | -1.805e-4 | -2.692e-5 | 0.374 | -0.321
binom 3/10 [novo] | 100000000000000 | -3.739e-4 | -2.488e-4 | -7.931e-6 | -1.182 | -0.787
binom 3/10 [novo] | 1000000000000000 | 7.863e-4 | -1.050e-4 | -3.462e-6 | 4.422 | -0.590
binom 3/10 [novo] | 7943282347242820 | -6.971e-5 | -3.399e-5 | 5.556e-6 | -0.658 | -0.321
binom 7/13 [novo] | 99999991 | -1.707e-2 | -5.038e-3 | -2.261e-3 | -1.707 | -0.504
binom 7/13 [novo] | 9999999997 | -4.490e-3 | -8.167e-4 | -1.085e-3 | -1.420 | -0.258
binom 7/13 [novo] | 999999999999 | 1.145e-3 | -1.907e-3 | -6.830e-5 | 1.145 | -1.907
binom 7/13 [novo] | 9999999999990 | -3.123e-5 | -2.981e-4 | -8.211e-5 | -0.056 | -0.530
binom 7/13 [novo] | 99999999999991 | 5.130e-4 | -5.589e-4 | -1.353e-5 | 1.622 | -1.767
binom 7/13 [novo] | 999999999999988 | 4.309e-4 | -7.877e-5 | -6.526e-6 | 2.423 | -0.443
binom 7/13 [novo] | 7943282347242814 | 2.127e-4 | 4.445e-5 | 2.310e-6 | 2.008 | 0.420
binom 1/20 [novo] | 100000000 | 1.510e-2 | 4.757e-3 | -2.651e-3 | 1.510 | 0.476
binom 1/20 [novo] | 10000000000 | -3.312e-3 | -1.398e-3 | -4.629e-4 | -1.047 | -0.442
binom 1/20 [novo] | 1000000000000 | 3.867e-4 | -1.464e-3 | 5.319e-5 | 0.387 | -1.464
binom 1/20 [novo] | 10000000000000 | -1.781e-4 | -4.033e-5 | -4.711e-5 | -0.317 | -0.072
binom 1/20 [novo] | 100000000000000 | -4.164e-4 | -3.339e-4 | 4.306e-6 | -1.317 | -1.056
binom 1/20 [novo] | 1000000000000000 | -4.408e-4 | -1.752e-4 | -2.297e-5 | -2.479 | -0.985
binom 1/20 [novo] | 7943282347242820 | -2.076e-4 | -3.185e-5 | 7.452e-7 | -1.960 | -0.301
central k=3 | 99999999 | 3.775e-3 | -3.921e-3 | -7.694e-3 | 0.377 | -0.392
central k=3 | 9999999999 | -9.792e-3 | -6.862e-3 | -2.104e-3 | -3.097 | -2.170
central k=3 | 999999999999 | -2.242e-3 | -7.385e-4 | -4.090e-4 | -2.242 | -0.739
central k=3 | 9999999999999 | 6.155e-4 | 5.543e-4 | -1.704e-4 | 1.095 | 0.986
central k=3 | 99999999999999 | -9.380e-4 | -4.696e-4 | -3.324e-5 | -2.966 | -1.485
central k=3 | 999999999999999 | -2.530e-4 | -2.967e-4 | -1.473e-5 | -1.423 | -1.668
central k=3 | 7943282347242822 | 9.342e-5 | -1.491e-4 | -1.177e-5 | 0.882 | -1.408
central k=4 | 100000000 | -7.510e-3 | -2.367e-2 | -2.131e-2 | -0.751 | -2.367
central k=4 | 10000000000 | -1.297e-2 | -2.364e-3 | -2.164e-3 | -4.102 | -0.747
central k=4 | 1000000000000 | -5.951e-3 | -3.920e-3 | -4.123e-4 | -5.951 | -3.920
central k=4 | 10000000000000 | -4.512e-4 | -1.127e-3 | -1.224e-6 | -0.802 | -2.004
central k=4 | 100000000000000 | -1.081e-3 | -7.617e-4 | -1.094e-4 | -3.418 | -2.409
central k=4 | 1000000000000000 | 8.961e-5 | -3.682e-4 | -2.881e-5 | 0.504 | -2.071
central k=4 | 7943282347242820 | -1.429e-4 | 1.133e-4 | -9.889e-6 | -1.349 | 1.070
central k=6 | 99999996 | -4.916e-2 | -2.187e-2 | -2.073e-2 | -4.916 | -2.187
central k=6 | 9999999996 | -1.583e-2 | -5.026e-3 | -4.433e-3 | -5.007 | -1.589
central k=6 | 999999999996 | -3.147e-3 | -2.270e-3 | -7.994e-4 | -3.147 | -2.270
central k=6 | 9999999999996 | -7.452e-4 | 3.671e-4 | -3.049e-4 | -1.325 | 0.653
central k=6 | 99999999999996 | -3.000e-3 | -8.728e-4 | -1.801e-4 | -9.488 | -2.760
central k=6 | 999999999999996 | -1.133e-3 | -3.768e-4 | -2.729e-5 | -6.373 | -2.119
central k=6 | 7943282347242822 | -4.149e-4 | -3.459e-4 | -1.348e-5 | -3.917 | -3.265
central k=7 [novo] | 99999998 | -1.042e-1 | -3.140e-2 | -2.648e-2 | -10.418 | -3.140
central k=7 [novo] | 9999999996 | 4.643e-2 | -1.107e-2 | -5.867e-3 | 14.681 | -3.502
central k=7 [novo] | 999999999999 | -4.943e-3 | -2.154e-4 | -9.236e-4 | -4.943 | -0.215
central k=7 [novo] | 9999999999997 | 1.495e-3 | -4.165e-3 | -4.225e-4 | 2.659 | -7.407
central k=7 [novo] | 99999999999998 | -2.416e-3 | -1.803e-3 | -7.596e-5 | -7.641 | -5.702
central k=7 [novo] | 999999999999994 | -5.473e-4 | -8.421e-4 | -7.889e-6 | -3.078 | -4.735
central k=7 [novo] | 7943282347242816 | -2.388e-3 | -1.370e-4 | -4.526e-5 | -22.542 | -1.293
multi 1:2:4 | 99999998 | -1.763e-2 | -1.092e-2 | -7.299e-3 | -1.763 | -1.092
multi 1:2:4 | 9999999996 | 6.457e-3 | -4.764e-3 | -1.686e-3 | 2.042 | -1.506
multi 1:2:4 | 999999999999 | 1.231e-3 | -8.097e-5 | -2.572e-4 | 1.231 | -0.081
multi 1:2:4 | 9999999999997 | 1.799e-3 | -8.067e-4 | -1.742e-4 | 3.200 | -1.435
multi 1:2:4 | 99999999999998 | -1.551e-3 | -8.549e-4 | -1.218e-5 | -4.905 | -2.704
multi 1:2:4 | 999999999999994 | -4.763e-4 | -2.346e-4 | 8.285e-7 | -2.678 | -1.319
multi 1:2:4 | 7943282347242816 | -6.403e-4 | -9.413e-5 | -1.021e-5 | -6.045 | -0.889
multi 1:1:2 [novo] | 100000000 | -2.109e-3 | -1.567e-2 | -1.207e-2 | -0.211 | -1.567
multi 1:1:2 [novo] | 10000000000 | -2.329e-3 | -1.144e-3 | -1.553e-3 | -0.737 | -0.362
multi 1:1:2 [novo] | 1000000000000 | -3.447e-3 | -2.362e-3 | -2.374e-4 | -3.447 | -2.362
multi 1:1:2 [novo] | 10000000000000 | -1.657e-3 | -7.251e-4 | -2.525e-5 | -2.947 | -1.289
multi 1:1:2 [novo] | 100000000000000 | -9.498e-4 | -5.866e-4 | -7.584e-5 | -3.004 | -1.855
multi 1:1:2 [novo] | 1000000000000000 | 1.443e-4 | -1.682e-4 | -1.047e-5 | 0.811 | -0.946
multi 1:1:2 [novo] | 7943282347242820 | -2.716e-4 | 5.571e-5 | -6.045e-6 | -2.564 | 0.526
multi 1:2:3:4 [novo] | 100000000 | -2.690e-2 | -1.321e-2 | -1.416e-2 | -2.690 | -1.321
multi 1:2:3:4 [novo] | 10000000000 | -6.719e-3 | -4.450e-3 | -2.324e-3 | -2.125 | -1.407
multi 1:2:3:4 [novo] | 1000000000000 | 9.266e-4 | -1.400e-3 | -6.800e-4 | 0.927 | -1.400
multi 1:2:3:4 [novo] | 10000000000000 | -1.909e-3 | -1.965e-4 | -2.163e-4 | -3.394 | -0.349
multi 1:2:3:4 [novo] | 100000000000000 | -1.126e-3 | -7.259e-4 | -7.889e-5 | -3.561 | -2.296
multi 1:2:3:4 [novo] | 1000000000000000 | -2.818e-4 | -3.382e-4 | -3.390e-5 | -1.585 | -1.902
multi 1:2:3:4 [novo] | 7943282347242820 | -5.347e-4 | -2.502e-4 | -2.980e-6 | -5.047 | -2.362
multi 2:3:5 [novo] | 100000000 | -1.254e-2 | -1.077e-2 | -1.001e-2 | -1.254 | -1.077
multi 2:3:5 [novo] | 10000000000 | -4.062e-5 | -9.319e-4 | -1.361e-3 | -0.013 | -0.295
multi 2:3:5 [novo] | 1000000000000 | 6.042e-4 | -1.129e-3 | -3.635e-4 | 0.604 | -1.129
multi 2:3:5 [novo] | 10000000000000 | -1.877e-3 | -4.236e-4 | -1.009e-4 | -3.337 | -0.753
multi 2:3:5 [novo] | 100000000000000 | -7.474e-4 | -6.594e-4 | -6.659e-5 | -2.364 | -2.085
multi 2:3:5 [novo] | 1000000000000000 | 3.326e-4 | -2.005e-4 | -1.004e-5 | 1.870 | -1.128
multi 2:3:5 [novo] | 7943282347242820 | -4.931e-4 | -8.075e-5 | -2.657e-6 | -4.655 | -0.762

## tabela C: criterio pre-registrado, por escala. rel = C/pred-1 (media sobre os casos, min, max, nr de casos com rel>0)
N~1e8: casos=18 media=-1.53% min=-3.10% max=2.11% maxabs=3.10% positivos=1/18
N~1e10: casos=18 media=-0.14% min=-0.89% max=0.88% maxabs=0.89% positivos=7/18
N~1e12: casos=18 media=-0.01% min=-0.35% max=0.41% maxabs=0.41% positivos=7/18
N~1e13: casos=18 media=-0.04% min=-0.29% max=0.11% maxabs=0.29% positivos=6/18
N~1e14: casos=18 media=-0.08% min=-0.12% max=-0.01% maxabs=0.12% positivos=0/18
N~1e15: casos=18 media=-0.01% min=-0.08% max=0.06% maxabs=0.08% positivos=7/18
N~1e15.9: casos=18 media=-0.02% min=-0.05% max=0.02% maxabs=0.05% positivos=1/18

## tabela D: variacao de N perto de 1e14 (flutuacao; 8 valores de n, N entre 1e14 e 2e14)
binom 1/2: rel por N = [-0.11%, -0.11%, 0.02%, -0.02%, -0.08%, -0.03%, 0.04%, -0.03%] media=-0.04% dp=0.06%
binom 2/5: rel por N = [-0.03%, 0.08%, -0.06%, -0.10%, -0.04%, 0.08%, -0.07%, -0.05%] media=-0.02% dp=0.07%
central k=3: rel por N = [-0.07%, -0.07%, -0.04%, -0.10%, 0.10%, -0.13%, 0.01%, -0.04%] media=-0.04% dp=0.07%
multi 1:2:4: rel por N = [-0.12%, -0.04%, -0.09%, -0.13%, -0.00%, -0.02%, -0.06%, -0.10%] media=-0.07% dp=0.05%

## tabela E: passo 1, distribuicao de g(N/p) (peso ln p, p em (sqrt N/L, sqrt N]) contra a esperada por periodo; TV = distancia de variacao total
binom 1/2 N~1e10 L=4: TV=1.14e-2 esperada={"0":0.5,"1":0.5}
binom 1/2 N~1e10 L=16: TV=9.02e-3 esperada={"0":0.5,"1":0.5}
binom 1/2 N~1e12 L=4: TV=1.63e-3 esperada={"0":0.5,"1":0.5}
binom 1/2 N~1e12 L=16: TV=1.96e-4 esperada={"0":0.5,"1":0.5}
binom 1/2 N~1e14 L=4: TV=7.79e-4 esperada={"0":0.5,"1":0.5}
binom 1/2 N~1e14 L=16: TV=6.81e-4 esperada={"0":0.5,"1":0.5}
binom 1/2 N~1e15.9 L=4: TV=3.85e-4 esperada={"0":0.5,"1":0.5}
binom 1/2 N~1e15.9 L=16: TV=3.53e-4 esperada={"0":0.5,"1":0.5}
binom 2/5 N~1e10 L=4: TV=2.14e-3 esperada={"0":0.5,"1":0.5}
binom 2/5 N~1e10 L=16: TV=1.74e-3 esperada={"0":0.5,"1":0.5}
binom 2/5 N~1e12 L=4: TV=3.77e-3 esperada={"0":0.5,"1":0.5}
binom 2/5 N~1e12 L=16: TV=3.11e-3 esperada={"0":0.5,"1":0.5}
binom 2/5 N~1e14 L=4: TV=5.45e-4 esperada={"0":0.5,"1":0.5}
binom 2/5 N~1e14 L=16: TV=4.37e-4 esperada={"0":0.5,"1":0.5}
binom 2/5 N~1e15.9 L=4: TV=1.06e-4 esperada={"0":0.5,"1":0.5}
binom 2/5 N~1e15.9 L=16: TV=1.67e-4 esperada={"0":0.5,"1":0.5}
central k=3 N~1e10 L=4: TV=9.79e-3 esperada={"0":0.33333,"1":0.33333,"2":0.33333}
central k=3 N~1e10 L=16: TV=6.35e-3 esperada={"0":0.33333,"1":0.33333,"2":0.33333}
central k=3 N~1e12 L=4: TV=1.54e-3 esperada={"0":0.33333,"1":0.33333,"2":0.33333}
central k=3 N~1e12 L=16: TV=8.83e-4 esperada={"0":0.33333,"1":0.33333,"2":0.33333}
central k=3 N~1e14 L=4: TV=4.45e-4 esperada={"0":0.33333,"1":0.33333,"2":0.33333}
central k=3 N~1e14 L=16: TV=3.46e-4 esperada={"0":0.33333,"1":0.33333,"2":0.33333}
central k=3 N~1e15.9 L=4: TV=4.80e-4 esperada={"0":0.33333,"1":0.33333,"2":0.33333}
central k=3 N~1e15.9 L=16: TV=1.65e-4 esperada={"0":0.33333,"1":0.33333,"2":0.33333}
multi 1:2:4 N~1e10 L=4: TV=1.09e-3 esperada={"0":0.25,"1":0.5,"2":0.25}
multi 1:2:4 N~1e10 L=16: TV=6.51e-3 esperada={"0":0.25,"1":0.5,"2":0.25}
multi 1:2:4 N~1e12 L=4: TV=2.21e-3 esperada={"0":0.25,"1":0.5,"2":0.25}
multi 1:2:4 N~1e12 L=16: TV=1.89e-3 esperada={"0":0.25,"1":0.5,"2":0.25}
multi 1:2:4 N~1e14 L=4: TV=6.80e-4 esperada={"0":0.25,"1":0.5,"2":0.25}
multi 1:2:4 N~1e14 L=16: TV=7.12e-4 esperada={"0":0.25,"1":0.5,"2":0.25}
multi 1:2:4 N~1e15.9 L=4: TV=3.67e-4 esperada={"0":0.25,"1":0.5,"2":0.25}
multi 1:2:4 N~1e15.9 L=16: TV=4.50e-4 esperada={"0":0.25,"1":0.5,"2":0.25}
multi 1:2:3:4 N~1e10 L=4: TV=6.95e-3 esperada={"0":0.1,"1":0.4,"2":0.4,"3":0.1}
multi 1:2:3:4 N~1e10 L=16: TV=5.50e-3 esperada={"0":0.1,"1":0.4,"2":0.4,"3":0.1}
multi 1:2:3:4 N~1e12 L=4: TV=1.92e-3 esperada={"0":0.1,"1":0.4,"2":0.4,"3":0.1}
multi 1:2:3:4 N~1e12 L=16: TV=2.54e-3 esperada={"0":0.1,"1":0.4,"2":0.4,"3":0.1}
multi 1:2:3:4 N~1e14 L=4: TV=1.32e-3 esperada={"0":0.1,"1":0.4,"2":0.4,"3":0.1}
multi 1:2:3:4 N~1e14 L=16: TV=1.32e-3 esperada={"0":0.1,"1":0.4,"2":0.4,"3":0.1}
multi 1:2:3:4 N~1e15.9 L=4: TV=3.15e-4 esperada={"0":0.1,"1":0.4,"2":0.4,"3":0.1}
multi 1:2:3:4 N~1e15.9 L=16: TV=3.99e-4 esperada={"0":0.1,"1":0.4,"2":0.4,"3":0.1}

## research/tarefas/T-298/outbox/resultado.md

---
id: RES-T-298
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-298
ator: cientista-t298
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# RES-T-298 — Sander 1992 (Crelle 430, Teorema 3): H1* sai dele? (OP-993)

**Estado de execução: `passou` (o critério de morte não disparou, §2). Rigor: R2** — a leitura do corpo é completa nas páginas que sustentam a dedução; a dedução de H1\* é **minha, escrita aqui, e não foi revista por ninguém**; o número só confere sanidade. `passou` significa apenas que o critério pré-registrado foi aplicado à letra; **não** é H1 provada, claim confirmado nem promoção. Esta entrega não aplica nada: as notas saem prontas em `propostas.md`.

## 1. Veredito

1. **O que `A(P,x)` é.** `A(X,Y) = (log X / log Y)²`, definida na **§2, p. 2** (não na §3). Logo `A(P,x) = (log P / log x)²`, e `c` é uma constante positiva **não explícita** que "pode mudar de valor" (§2, p. 2); as constantes implícitas dependem de `J` (§2) e de `ε` (enunciado).
2. **O erro é `o(π(P))`: sim**, com folga de potência. Com `J = 1`, `P = ⌊√N⌋`, `x = ⌊θN⌋`, `θ` fixo em `(0.1]`: `A(P,x) → 1/4`, e o erro é `≪ N^(1/2 − c/8 + o(1)) + N^(1/4 + ε/2) (log N)^4`, contra `π(P) ≍ √N / ln N`.
3. **H1\* sai do Teorema 3: sim, por dedução minha (§5), em duas linhas de partição**: identidade de camadas em `σ` (sem funções-degrau) e soma parcial de Abel para o peso `ln p`. Resultado: `Σ_{p≤⌊√N⌋} ln p · ψ(x/p) = O(N^(1/2 − δ))` com `δ > 0` **não efetivo** (vem do `c` de Sander). Isso é `o(√N)`, o que H1\* pede; **não** reproduz o expoente `6/13` de LWY.
4. **Profundidade da leitura (AGENTS §2.11).** `[LIDO — texto completo de Crelle 430, pp. 1–16, fórmulas pela imagem das páginas; pp. 17–20 (prova do Teorema 1 e referências) só pelo texto extraído]`; `[LIDO — Mathematika 39, pp. 1–4 pela imagem (§1, Teoremas 1–2, Lema 1, Corolário, início da §3); pp. 5–12 não lidas linha a linha]`. Citados e **não lidos**: Karatsuba [8] (Lema 1 de Crelle 430), Titchmarsh Lemas 4.2 e 4.8, Vaughan [16, 17], Davenport.
5. **A uma hipótese de leitura repousa a dedução:** que o `O(·)` do Teorema 3 é **uniforme em `σ`**. O enunciado não diz; eu a li das eqs. (33)–(38) (§4.2). É o ponto que o crítico deve atacar primeiro.

## 2. Critério de morte, aplicado à letra

> Abandona se o enunciado do Teorema 3 exigir `x` em uma classe que exclui `x = ⌊θN⌋` para algum `θ` racional fixo em `(0.1]`, ou se, lida a definição de `A(P,x)`, o termo de erro com `P = ⌊√N⌋` e `J = 1` não for `o(π(P))`; vira citação se a soma parcial fechar.

- **Cláusula 1 (classe de `x`): não disparou.** O enunciado (p. 14) não impõe nenhuma classe sobre `x`: só `2 ≤ P ≤ x^(1/J)`. Nenhuma condição de genericidade, medida total ou conjunto excepcional aparece no enunciado nem na prova. `x` entra na prova como parâmetro real (`f(x)` é função real, Lema 1; `T = T'h` real, Lema 2). A reafirmação do próprio autor em Mathematika 39 (Lema 1, p. 26) escreve o mesmo resultado com `n` **inteiro** e `P ≤ n^(1/J)`; portanto `x` inteiro está coberto literalmente.
- **Cláusula 2 (erro `o(π(P))`): não disparou** (§4).
- **Cláusula 3 (citação se a soma parcial fechar): fechou** (§5), sujeita à ressalva da uniformidade em `σ`.

## 3. Transcrição do Teorema 3 e do que o cerca

Crelle 430, p. 14, **Teorema 3**, conforme a imagem da página (a extração de texto perde as fórmulas):

> Seja `2 ≤ P ≤ x^(1/J)`, `σ = (σ_1, …, σ_J)` com `0 < σ_j ≤ 1` para `1 ≤ j ≤ J` e `D(σ) = D(σ; P, x) = card{ p ≤ P : {x/p^j} < σ_j (1 ≤ j ≤ J) }`. Então, para `ε > 0` arbitrário,
> `D(σ) = σ_1 ⋯ σ_J π(P) + O( P^(1 − cA(P,x)) + P^((J+2)/2 + ε) x^(−1/2) ) (log x)^(4J)`

A posição do fecha-parêntese de `O(` no impresso é ambígua; a reafirmação em Mathematika 39, Lema 1, p. 26, escreve `O((P^(1 − c₁(log P / log n)²) + P^((J+2)/2 + ε) n^(−1/2)) (log n)^(4J))`, com o fator `(log n)^(4J)` multiplicando **os dois termos**. Uso essa leitura (a mais fraca).

- **`x`:** não declarado como inteiro nem real; nenhuma classe. Mathematika 39 usa `n` inteiro.
- **`c`:** existe e é positivo; **não é explícito**. O `γ` da escolha `Δ = P^(−γA(P,x))` (p. 16) é "suficiente, `γ = γ(J) > 0`", também não explícito.
- **Uniformidade em `σ`:** não afirmada no enunciado. Lida na prova: `σ` só entra no termo principal `∏(B_j − A_j + Δ)`; o termo `R` das eqs. (36)–(38) (p. 15–17) vem do Teorema 2 aplicado a `Σ_{p≤P} e(x(m_1/p^{j_1} + …))` e **não depende de `A`, `B`**; `A, B` voltam só por (37)–(38), onde `|R|` aparece como a mesma quantidade. Leio, portanto, a cota como uniforme em `σ ∈ (0.1]^J`. É leitura, não comando (§2.10).
- **Uniformidade em `x`:** as constantes "dependem só de `J`" (§2, p. 2) e de `ε`; nenhuma dependência de `x` além dos fatores explícitos.
- **Dois casos triviais** da prova (p. 16): se `(log P)³ ≪ (log x)²` o termo `P^(1−cA)(log x)^(4J) ≫ P` e o teorema é óbvio; a prova só trabalha no caso `(log P)³ ≫ (log x)²`. Em `P = √N`, `x ≍ N`, estamos no segundo caso.
- **Estrutura da prova (lida):** Lemas 1–4 (Karatsuba–van der Corput) → Lema 5 (soma sobre inteiros `m ≤ M`) → Lema 6 (bilinear, `T`) → Lema 7 (Vaughan) → Lema 8 / Teorema 2 (`Σ_{n≤N} Λ(n) e(…)`, `N ≤ x^(1/J)`, e depois `Σ_{p≤N} e(…)` por soma parcial, p. 13) → Teorema 3 (Fourier de Vinogradov, funções `ψ_j` periódicas de classe de majorante/minorante, `Δ`, eqs. (33)–(38)).
- **Item de leitura que a prova não explicita:** o termo `P^(5/6) Δ^(−4) = P^(5/6 + 4γA)` das eqs. (36) vira `P^(5/6+ε)` e some. Para `A ≤ 1/J² ≤ 1` isso é absorvido por `P^(1 − cA)` se `γ` e `c` forem pequenos (`4γ + c ≤ 1/6`). Sander escolhe `γ` "suficientemente pequeno" mas não escreve essa condição. Registrado como lacuna de redação, não de mérito.

## 4. O erro é `o(π(P))`, a conta

Dados: `J = 1`, `P = ⌊√N⌋`, `x = ⌊θN⌋`, `θ ∈ (0.1]` fixo. Condição de `P`: `2 ≤ P ≤ x^(1/1) = x`, verdadeira para `N` grande (`√N ≤ θN`).

- `A(P,x) = (ln P / ln x)² → ((1/2) ln N / ln N)² = 1/4`. Logo `P^(1 − cA(P,x)) = P^(1 − c/4 + o(1)) = N^(1/2 − c/8 + o(1))`.
- `P^(3/2 + ε) x^(−1/2) (ln x)^4 ≍ N^(3/4 + ε/2) (θN)^(−1/2) (ln N)^4 ≍ N^(1/4 + ε/2) (ln N)^4`.
- `π(P) ≍ √N / ln N`. Razão do primeiro termo: `N^(−c/8 + o(1))`; do segundo: `N^(−1/4 + ε/2 + o(1))`. Ambas → 0. **O erro é `o(π(P))`.**

**O que a conta não diz.** O erro **só é menor que `π(P)` para `N` astronômico** por causa do fator `(log x)^4` e do `c` desconhecido. O termo **explícito** `x^(1/4) (ln x)^4` (com `ε = 0`, constante `1`, `P = √x`, `π(P) ≈ P / ln P`) só fica abaixo de `π(P)` quando `(ln x)^5 / 2 < x^(1/4)`, isto é, `ln x > 86.41` (`x > e^86.41 ≈ 3.4·10^37, conta `node -e Math.exp(86.41)` = 3.368e+37`; saída `tabelas/sander-discrepancia.tsv`, última linha, cruzamento duplo `1.23` e `86.41`, em que `1.23` é a região de `x` minúsculo). O Teorema 3 é, portanto, **qualitativo** para as escalas do projeto (`N ≤ 8·10^15`): ele prova `o(√N)`; não prediz nada numérico ali (§7).

## 5. Dedução de H1\* a partir do Teorema 3 (escrita por mim; não revista)

Notação: `ψ(t) = {t} − 1/2` (RES-T-288 §4.1). H1\* é `Σ_{p≤√N} ln p · ψ(aN/p) = o(√N)`, e para a forma fechada interessam `x ∈ {⌊θ_1 N⌋, …, ⌊θ_k N⌋, N}`. Fixo `θ_0 > 0` e tomo `x` inteiro com `θ_0 N ≤ x ≤ N`. Para `2 ≤ t ≤ P`, escrevo `D(σ; t) = D(σ; t, x)` (`J = 1`), `E(σ; t) = D(σ; t) − σ π(t)` e `E₀(t) = sup_{σ∈(0.1]} |E(σ; t)|`. O Teorema 3 (com a uniformidade em `σ` do §3) dá, para todo `t ∈ [2, P]` (vale `t ≤ P ≤ x`):

`E₀(t) ≤ C_ε (ln x)^4 ( t^(1 − cA(t,x)) + t^(3/2 + ε) x^(−1/2) )`.   (★)

**Passo 1 — de contagem em `σ` para a soma de `ψ` (identidade de camadas, sem somas parciais em `σ`).** Para cada primo, `{x/p} = ∫_0^1 1[{x/p} > σ] dσ`. Somando em `p ≤ t`: `Σ_{p≤t} {x/p} = π(t) − ∫_0^1 #{p ≤ t : {x/p} ≤ σ} dσ`. O integrando difere de `D(σ; t)` (que conta `{x/p} < σ`) só nos `σ` de um conjunto finito `{{x/p}}`, de medida nula. Com `∫_0^1 σ π(t) dσ = π(t)/2`:

`S(t) := Σ_{p≤t} ψ(x/p) = Σ_{p≤t} {x/p} − π(t)/2 = − ∫_0^1 E(σ; t) dσ`, logo `|S(t)| ≤ E₀(t)`.

(Isto é o "soma parcial sobre `σ`" que o pedido antecipava; a identidade de camadas o dispensa, e **não** perde o `o(P)`.)

**Passo 2 — peso `ln p`.** `S(t) = 0` para `t < 2`; soma de Abel: `Σ_{p≤P} ln p · ψ(x/p) = S(P) ln P − ∫_2^P S(t) / t dt`, donde

`|H1\*| ≤ E₀(P) ln P + ∫_2^P E₀(t) / t dt`.

- Termo `P^(1 − cA(P,x))`: `A(P,x) → 1/4`, dá `≪ P^(1 − c/4 + o(1))`.
- Integral do termo `t^(1 − cA(t,x))`: `∫_2^P t^(−cA(t,x)) dt ≤ P^(1/2) + P · P^(−c A(P^(1/2), x))`, porque `A(·, x)` cresce e, para `t ≥ P^(1/2)`, `A(t,x) ≥ A(P^(1/2), x) → 1/16`. Portanto `≪ P^(1 − c/16 + o(1))`.
- Termos `t^(3/2 + ε) x^(−1/2)`: `E₀`-parte `≪ P^(3/2 + ε) x^(−1/2) ≍ N^(1/4 + ε/2)`; a integral em `dt/t` custa um fator `1/(3/2 + ε)`.
- Fator comum `(ln x)^4`, mais `ln P` no primeiro termo.

Total: `|H1\*| ≪ N^(1/2 − c/32 + o(1)) + N^(1/4 + ε/2) (ln N)^5 = O(N^(1/2 − δ))` com algum `δ > 0` (não efetivo). **Logo `H1\* = o(√N)`.**

**Passo 3 — `P = ⌊√N⌋` contra `P ≤ x^(1/J)`.** Com `J = 1` a condição é `P ≤ x`, que vale com folga (`√N ≤ θ_0 N`). A restrição que de fato manda não é `P ≤ x^(1/J)`, é o termo `P^(3/2 + ε) x^(−1/2)`, que precisa de `P < x^(1 − ε')` para ser `o(P)`; em `P = √N`, `x ≍ N`, sobram `N^(1/4)` de folga. Não preciso, portanto, de nenhuma versão de "`P ≤ x^(1/2)`" mais fina. Observação: em `p ≤ √x` o derivado `f'(p) = x h / p² ≥ h` **não é pequeno**; a estimativa de Sander não usa `f'` pequena (a via de Vinogradov–Karatsuba, Lemas 1–2, trabalha com derivadas de ordem alta de `x/p`), e é a razão de ela cobrir a faixa em que as fontes lidas em `T-288` §4.3 não chegavam.

**Cota que o argumento NÃO dá.** O `δ` é não efetivo. Para a forma fechada, `o(√N)` basta (RES-T-288, passo 1 só pede isso). Um expoente explícito exigiria seguir os `c` de Karatsuba [8] (não lido).

## 6. O que isso muda

- **`OP-981` (passo 1):** o passo 1 pontual de `RES-T-288` deixa de depender da Proposição 4.1 de LWY (preprint v1, não verificada): H1\* sai de **teorema publicado e arbitrado** (J. reine angew. Math. 430, 1992) mais a dedução do §5. **O que continua faltando é a barra:** a dedução é minha, nenhum parecer a conferiu, e o estado do lab permanece **hipótese** até o `revisor-critico`. Nada foi promovido.
- **`T-289` (média quadrática):** só se justificava se H1\* pontual fosse inalcançável; sob o §5, o pontual está dado. A recomendação é **não executar `T-289`**, mas isso é decisão de quem prioriza, não minha; fica em `propostas.md`.
- **Cadeia LWY / Ma–Wu / T-290, T-292–T-296:** deixa de ser **caminho único** para H1\*. Continua sendo rota **independente** com expoente explícito (`6/13` por LWY Prop. 4.1; `11/24` e `3/7` das cotas de `T-292` a `T-296`), valendo como conferência cruzada e para o caso em que se queira um erro efetivo. `OP-985` (ler Ma–Wu e LWY publicado) perde urgência para este fim.
- **Forma fechada `C_inf(θ)` (Teorema A de RES-T-288):** continua hipótese do Guilherme Farias Lima; a hipótese condicional H1 pode ser lida como satisfeita **se** a dedução do §5 sobreviver ao crítico. Os outros passos de `RES-T-288` não foram relidos aqui.

## 7. Sanidade numérica (não é prova)

Comandos: `node outbox/codigo/sander-discrepancia.js > outbox/tabelas/sander-discrepancia.tsv` e `node outbox/codigo/sander-conversao.js > outbox/tabelas/sander-conversao.saida.txt` (Node, ambiente desta sessão; tempos de segundos). Ground truth impresso na saída: `π(10^6) = 78498`, `π(10^7) = 664579`, `ψ(10^6)/10^6 = 0.9996`; todos **OK**.

Grandezas medidas (nome exato, cada uma recomputável do `.tsv`):

- `D*` = `π(P) · sup_σ | D(σ; P, x)/π(P) − σ |` (contagem absoluta, discrepância extrema de `{x/p}`, `p ≤ ⌊√N⌋`);
- `√π · KS` = `√π(P) · sup_σ | D(σ)/π(P) − σ |` (razão adimensional; um conjunto de fases uniformes e independentes dá `≈ 0.87` em média);
- `S1 = Σ_{p≤P} ln p ψ(x/p)` e `S1/√N`.

| `N` | `θ` | `π(P)` | `D*` | `√π · KS` | `S1/√N` |
|---|---|---:|---:|---:|---:|
| `10^8` | `1` | 1229 | 33.74 | 0.9624 | `+8.796e−3` |
| `10^8` | `1/2` | 1229 | 32.94 | 0.9397 | `+8.644e−3` |
| `10^8` | `1/3` | 1229 | 36.35 | 1.0370 | `+7.471e−3` |
| `10^10` | `1` | 9592 | 94.25 | 0.9624 | `−3.005e−3` |
| `10^10` | `1/2` | 9592 | 99.46 | 1.0155 | `+3.440e−3` |
| `10^10` | `1/3` | 9592 | 74.15 | 0.7571 | `−3.243e−3` |
| `10^12` | `1` | 78498 | 380.92 | 1.3596 | `−2.170e−3` |
| `10^12` | `1/2` | 78498 | 328.79 | 1.1735 | `−1.177e−3` |
| `10^12` | `1/3` | 78498 | 219.51 | 0.7835 | `−9.688e−4` |
| `10^14` | `1` | 664579 | 547.20 | 0.6712 | `−5.097e−5` |
| `10^14` | `1/2` | 664579 | 602.11 | 0.7386 | `−3.143e−4` |
| `10^14` | `1/3` | 664579 | 667.33 | 0.8186 | `−1.694e−4` |

Leitura: `√π · KS` fica entre `0.67` e `1.36`, a escala de fases aleatórias (não de estrutura), e `|S1|/√N` cai de `≈ 8.8·10^(−3)` (`N = 10^8`, `θ = 1`) para `≈ 5·10^(−5)` a `3·10^(−4)` (`N = 10^14`). É **compatível** com `H1\* = o(√N)`. **Não confere a cota de Sander**: o termo explícito `x^(1/4)(ln x)^4` é `3.4·10^3` a `9.4·10^3` vezes `π(P)` em todas as linhas (coluna `termo2/pi(P)` do `.tsv`) e a constante `c` não é explícita; a cota é trivial nessas escalas. A tabela mede um modelo **de tamanho finito**, não o teorema. Um único `x` por célula: não é estatística sobre realizações (AGENTS §4), é verificação de ordem de grandeza.

**O que a ancoragem exercita (OP-447).** A ground truth confere o crivo e `π`/`ψ`; **não** confere a fração `{x/p}`, a discrepância nem `S1`. Essas três não têm tabela publicada aqui; saem do mesmo crivo e de `x % p` exato em `Number` (`x ≤ 10^14 < 2^53`).

## 8. Mathematika 39, Teorema 1: a parcela `η(1/2)` de C-091

`[LIDO — Mathematika 39 (1992) 25–36, p. 25–26, pela imagem]`.

- **Enunciado (Teorema 1, p. 25–26):** para `a ≥ 2`, `0 < ε ≤ 1` e `|d| ≪ n^(1/a)/(log n)^(1+ε)`, `n` suficientemente grande, `log s_a(n,d) = C_a n^(1/a) + O(n^(1/a)/(log n)^ε)`, onde `C(2n+d, n) = s_a(n,d)^a q_a(n,d)` com `q_a` **não divisível por potência `a`-ésima de primo**, e `C_a = 2^(1/a) (1/2)^(a−1) Σ_{k≥1} ((2k−1)^(−1/a) − (2k)^(−1/a)) = (2^(1/a) − 2)(1/2)^(a−1) ζ(1/a)`. Para `a = 2`, `d = 0` o autor diz que o resultado é o de Sárközy (1985), com `C = ((√2/2) − 1) ζ(1/2)` (§1, p. 25).
- **Conversão `n → N` e maior quadrado.** `N = 2n`; o maior quadrado que divide `C(N, N/2)` é `s²`, logo `ln(maior quadrado) = 2 log s = 2 C_2 √(N/2) = √2 C_2 √N`, e `√2 · C_2 = (1 − √2) ζ(1/2) = η(1/2)`. Conferido por `sander-conversao.js`: `√2·C_2 = 0.6048986434`, `η(1/2) = 0.6048986434`, diferença `−1.1e−16` (aritmética de ponto flutuante sobre `ζ(1/2) = −1.4603545088095868` tabelado). A série truncada em `K = 2·10^7` dá `C_2 = 0.4276720310` contra `0.4277279327` da forma fechada; a diferença `5.6e−5` é o tamanho da cauda `~ (√2/2)·0.3536/√K` da soma truncada. **A parcela `η(1/2)` de C-091 confere com Sander.**
- **A parte livre de quadrados (o `1/2`): não.** Teorema 1 e Teorema 2 tratam só de `s_a(n,d)^a`, a maior potência `a`-ésima; `q_a` aparece só na definição (a única ocorrência de `q_a` no texto extraído é a definição da p. 25). Nenhum enunciado sobre a soma `Σ_{p≤√N} ln p` sobre a parte livre de quadrados nem sobre a parte `√N`-lisa. O `1/2` de `C_inf(1/2) = 1/2 + η(1/2)` **não** sai de Sander (`[LIDO — pp. 1–4; pp. 5–12 não lidas linha a linha, mas o texto extraído não traz outra ocorrência de "free" ou "q_a"; comando: grep -n -E "square-free|squarefree|free|q_a|qa\(" no m39.txt, uma linha de hit]`). Para o corpo das pp. 5–12 a ausência vale como "não achada pela busca de texto no extraído", e a leitura linha a linha não foi feita.
- **Sárközy no original: não lido.** Sander é a fonte; Sárközy (J. Number Theory 20, 1985, 70–80) segue sem leitura (`T-291` §7).
- **Subproduto (§2.11):** o Lema 1 de Mathematika 39 e o Corolário (p. 27) usam a **mesma** soma parcial com peso `log p` que o §5 faz (partial summation com `θ(x)` e erro `O(P^(1 − c₂)(log n)^(4a) log P)`). Isto é independente dos passos do §5, mas é a mesma técnica na mão do próprio autor: apoia que o passo 2 do §5 é rotineiro; **não** o substitui.

## 9. Anomalias e coisas estranhas (AGENTS §7)

1. O pedido situou `A(P,x)` na §3; a definição está na §2, p. 2. A §3 é a identidade de Vaughan.
2. A parte da prova de `D(σ)` (Fourier de Vinogradov) usa `Δ = P^(−γA(P,x))` e depois substitui `A(P, xΔ^(−2))` por `A(P,x)`; isso é legítimo porque `ln(xΔ^(−2)) ≤ (1 + 2γ) ln x`, mas **não está escrito**.
3. A condição "sem perda de generalidade `J > 8`" do Lema 2 é sobre a **majorante** `J` do Lema 2, não sobre o `J` do Teorema 3; o enunciado do Teorema 3 não é restrito a `J > 8`.
4. O saldo numérico é **o oposto de um teste da cota**: a cota é vazia nas escalas medidas (§7). Não há anomalia numérica a reportar; há uma limitação.

## 10. Ressalvas (para o crítico)

1. **Uniformidade em `σ` é leitura**, não comando e não afirmação do enunciado. É o ponto de que a dedução depende; sem ela, o §5 passo 1 precisaria de uma grade em `σ` e da uniformidade nos pontos da grade (a mesma questão).
2. **Dedução do §5 é minha**, não revista, não testada por comando além do §7 (que não a testa). A identidade de camadas e a soma de Abel são aritmética de poucas linhas, mas a afirmação "`E₀(t)` bounded by (★) para todo `t ∈ [2,P]` com a **mesma** constante" é consequência da leitura acima.
3. **Efetividade:** `δ` e `c` não explícitos.
4. **Fontes não lidas:** Karatsuba [8], Titchmarsh 4.2/4.8, Vaughan, Davenport, Sárközy 1985. A prova de Sander depende de Karatsuba como caixa-preta (Lema 1).
5. **Prova do Teorema 1 de Crelle (pp. 17–20)** não foi lida pela imagem: irrelevante para o Teorema 3.
6. **Entrada por `core.ac.uk`** foi bloqueada por desafio Cloudflare (HTTP 403) e **não foi contornada**; os PDFs vieram do repositório de Hannover, handles `123456789/3179` (Crelle 430, DOI `10.15488/3149`) e `123456789/2684` (Mathematika 39), `sha256` conferidos contra os pinos da tarefa (`d50c8b71…`, `c76ca473…`). Etapa 0: li as páginas 1–17 de Crelle 430 e 1–4 de Mathematika 39 **antes** de congelar o bundle e de medir; isso está declarado em `Exclusões` do manifesto de montagem.
7. **Autoria.** Toda a hipótese (a forma fechada, H1/H1\*) é do Guilherme Farias Lima. Crédito externo: **J. W. Sander** (Teorema 3, Crelle 430; Teorema 1 e Lema 1, Mathematika 39) e **A. Sárközy** (1985, teorema original, citado por Sander).

## 11. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: equidistribuição de `{x/p}`, `p ≤ P ≤ x^(1−η)`, com economia de potência (via Vinogradov–Karatsuba) mais soma de Abel com peso `ln p`. Frentes candidatas: (i) **Du–Lagarias, Apêndice A** (soma `Σ_{√n < m ≤ x} Λ(m) B_1({n/m})`), cuja faixa `n^(1/2) < m ≤ n^(2/3)` foi atribuída a Ma–Wu por T-288 §4.3; o Lema 8 de Sander (`Λ`-peso, `J = 1`, `N ≤ x`) pode cobrir essa faixa; (ii) o expoente `β = D − 1` de Kummer livre de `K`-ésimas potências (`OP-978`, que cita o mesmo paper de Sander). Custo real de testar (i): ler o Apêndice A de Du–Lagarias de novo com o enunciado de Sander na mão (horas). Risco de falsa analogia: Du–Lagarias precisam de uma cota **efetiva** e de `B_1` (descontínua) com trilha de Fourier; Sander dá economia **não efetiva** e `Λ` com restrição de `p`, não de `m`. Gera hipótese, não prova.

## 12. Origem dos números (AGENTS §2.4, §2.10)

- Tabela do §7, `termo2/pi(P)` e o cruzamento `86.41`: `node research/tarefas/T-298/outbox/codigo/sander-discrepancia.js` → `outbox/tabelas/sander-discrepancia.tsv` (ponto decimal aqui, como nas saídas).
- `0.6048986434`, `0.4277279327`, `0.4276720310`, `−1.1e−16`: `outbox/codigo/sander-conversao.js` → `outbox/tabelas/sander-conversao.saida.txt`. A estimativa `5.6e−5` da cauda (`node -e`: 5.59e-5) é conta sobre `(√2/2) · 0.3536 / √K`, não saída de script.
- `A(P,x) → 1/4` e os expoentes do §4: aritmética (`ln P / ln x → 1/2`) sobre as fórmulas transcritas; não há script.
- Todas as afirmações sobre o conteúdo de Crelle 430 e Mathematika 39 vêm de **leitura da imagem das páginas** (renderizadas por `pdftoppm -r 130`), não de comando; as páginas, como em §1, item 4.
- Afirmação de ausência (§8, o `1/2` e `q_a`): motor `grep` do Git Bash, `-n -E` (sem `-i`, sem `-F`), sobre `math39/m39.txt` (565 linhas, 12 páginas, `pdftotext -layout`); controle positivo: o padrão `q_a` reencontra a definição da p. 25 (linha 31 do extraído); denominador: um arquivo, nenhum ignorado.
- Fontes: Crelle 430 `sha256` `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`; Mathematika 39 `sha256` `c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8` (bytes brutos; PDFs, `-text`).

## 13. Arquivos

`outbox/resultado.md`, `outbox/propostas.md`, `outbox/codigo/sander-discrepancia.js`, `outbox/codigo/sander-conversao.js`, `outbox/tabelas/sander-discrepancia.tsv`, `outbox/tabelas/sander-conversao.saida.txt`.

## research/tarefas/T-290/outbox/resultado.md

---
id: RES-T-290
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-290
ator: cientista-t290
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# RES-T-290 — H1* pontual: a soma `Σ_{p≤√N} ln p · ψ(aN/p)` é `O(N^(11/24+ε))` por citação de Liu–Wu–Yang (OP-981, passo 1)

**Estado de execução: `passou`.** O critério de morte da tarefa **não disparou** (§2). **Rigor: R2** — citação de um resultado de fonte externa lida no corpo (enunciado e prova) + reconferência por mim da álgebra dos expoentes e do expoente do termo tipo I + conferência numérica independente. `passou` é estado de execução, não "hipótese provada": a conclusão depende de um preprint (arXiv v1) que **eu não refereei por inteiro** (§5).

**Esta entrega não aplica nada.** Não toquei em dossiê, lab, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`. As notas saem prontas em `propostas.md`, com o lugar exato. Autoria: a hipótese, a forma candidata e a linha são de **Guilherme Farias Lima**; a Proposição 4.1 de Liu–Wu–Yang, a identidade de Vaughan, as somas bilineares de Heath-Brown e Fouvry–Iwaniec e o teorema dos números primos são de terceiros, com crédito (§3 e §5).

## 1. Veredito

1. **H1* está coberta por citação, e com economia de potência.** O resultado que cobre `p ≤ √x` é a **Proposição 4.1, eq. (4.3)**, de K. Liu, J. Wu e Z. Yang, *A variant of the prime number theorem* (arXiv 2105.10844 v1): para `δ ∉ −ℕ` fixo, `Σ_{d∼D} Λ(d) ψ(x/(d+δ)) ≪_ε (x²D⁷)^(1/12) x^ε`, uniformemente em `x ≥ 3` real e `x^(6/13) ≤ D ≤ x^(2/3)`. Com `δ = 0`, mais o limite trivial para `d ≤ 2x^(6/13)`, sai `Σ_{d≤c√x} Λ(d) ψ(x/d) ≪_{ε,c} x^(6/13+ε)` (Teorema C, §3). Os blocos não triviais (`D ≥ x^(6/13)`) somam `O(x^(11/24+ε))`, e o corte trivial é `O(x^(6/13))`; `6/13 = 0,4615` é o maior dos dois e fica como expoente final. Como `6/13 < 1/2`, é `o(√x)`.
2. **Consequência para a forma fechada.** H1 deixa de ser hipótese: `S_1(N) = ((k−1)/2) √N + o(√N)` e, junto do Teorema A de `RES-T-288`, **`C(N) → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)`** (Teorema D, §4), com erro do passo 1 `O(N^(−1/26+ε))`. A condição de `RES-T-288` fica reduzida a **uma citação externa**.
3. **O que a prova não é.** Não é prova minha: a citação é de preprint v1 (§5). Eu li o enunciado e a prova de 4.1 e da Proposição 3.1, refiz à mão o expoente dominante do termo tipo I e conferi por comando a álgebra de expoentes (`expoentes-prop41.js`), mas o termo tipo I vem da eq. (5.16) de Ma–Wu, **que não li** (§5). O revisor-critico deve atacar esse ponto.
4. **Numérico** (código próprio, `x` até `8e15`, 8 escalas): `rms R(x)` é igual ao do modelo de somas independentes (razão `0,93`–`1,09`), expoente `−0,230` (previsto pelo teorema só `≤ −1/24`); nenhuma família "má" de `x` (quadrados, `m²±1`, `m²±m`, primoriais, mmc, fatoriais, potências, semiprimos) tem `|R|` que não decaia. Uma célula do teste adversarial disparou o limiar pré-registrado e foi investigada, e é flutuação (§6.3).

## 2. Hipótese, pré-registro e critério de morte

**Critério de morte da tarefa (`tarefa.md`, literal):** abandona se os dois artigos (Granville–Ramaré Teorema 9' e Ma–Wu Proposição 3.1), lidos no corpo, só cobrem `p > √N` **e** a estimativa bilinear por Weyl–van der Corput não tiver economia de potência no caso crítico `M ≈ N' ≈ √y`, depois de uma tentativa com expoentes de pares.

**Aplicação.** (i) Granville–Ramaré e Ma–Wu **não foram lidos no corpo**: o primeiro só pelo enunciado citado em Du–Lagarias (faixa `M ≥ 2n^(2/3)`), o segundo só pela menção (§5). A cláusula "só cobrem `p > √N`" não pôde ser verificada para esses dois. (ii) Mas a segunda cláusula, a estimativa bilinear no caso crítico, **tem** economia de potência: no caso crítico `M = N' = D^(1/2) = x^(1/4)` o termo tipo II de LWY é `(x^κ M² N'^(1+λ))^(1/(2+2κ))`, que com `(κ,λ) = (1/2,1/2)` vale `x^(0,4583)`, abaixo de `x^(1/2)`. A conjunção que define a morte é falsa. **Critério não disparou.** (Esta aplicação é conferida por `node codigo/expoentes-prop41.js` para o expoente `11/24` e por leitura do enunciado de 4.1.)

**Pré-registros numéricos** estão no cabeçalho de cada `codigo/*.js`, gravados antes da primeira execução do arquivo: `h1star-pontual.js` (sucesso e morte), `h1star-adversarial.js`, `h1star-adversarial-diagnostico.js`, `h1star-fracao-a.js`.
**Ressalva honesta sobre a ordem:** a leitura da literatura (que mostrou a citação) ocorreu na etapa 0, **antes** do congelamento e antes de qualquer medição; os pré-registros numéricos vieram depois do congelamento e antes de rodar cada script (comando: `ls -l --time-style=full-iso` não foi usado para provar isso; o limiar `0,3 %` do `RES-T-288` teve o mesmo tipo de lacuna de verificabilidade — `RC-T-288` achado maior; aqui também o pré-registro é verificável só pelo cabeçalho do arquivo, não por mtime).

## 3. Teorema C (H1* pontual) — com a citação exata

**Notação.** `ψ(u) = {u} − 1/2`; `Λ` é von Mangoldt; `d ∼ D` significa `D < d ≤ 2D`; `ϑ(t) = Σ_{p≤t} ln p`.

**Citação [LIDO — §3 (Prop. 3.1 e prova), §4 (Prop. 4.1 e prova), §5 (uso com δ = 0 e N = x^(9/19)); texto via HTML ar5iv, equações conferidas contra o `pdftotext` do PDF para (4.2) e (4.3)].**
> **Proposição 4.1** (Liu–Wu–Yang, arXiv 2105.10844 v1). Seja `δ ∉ −ℕ` constante fixa e `𝔖_δ(x,D) := Σ_{d∼D} Λ(d) ψ(x/(d+δ))`. Então, uniformemente em `x ≥ 3` e `1 ≤ D ≤ x^(2/3)`, vale (4.2): `𝔖_δ ≪ ((x^(2κ) D^(3+λ))^(1/(4κ+4)) + D^(5/6) + (x^(3κ') D^(−2κ'+2λ'+1))^(1/(3κ'+3)) + (x^(3κ') D^(−5κ'+2λ'+1))^(1/3)) x^ε`, com `(κ,λ)`, `(κ',λ')` pares de expoentes. Em particular, para `x^(6/13) ≤ D ≤ x^(2/3)`, (4.3): `𝔖_δ(x,D) ≪_ε (x² D⁷)^(1/12) x^ε`.

Os autores usam a Proposição 4.1 **com `δ = 0` e `δ = 1`**, em `N < d ≤ x/N`, `N ≥ x^(6/13)`, `N ≤ x^(1/2)` (arXiv 2105.10844, eq. (5.3)): o intervalo `d ≈ √x`, que é o nosso, está dentro do uso que o artigo faz. A leitura que fiz é conferida por: `node codigo/expoentes-prop41.js > tabelas/expoentes-prop41.saida.txt` (T1 = `(x²D⁷)^(1/12)` domina T2, T3, T4 em `D = x^d`, `d ∈ [6/13, 2/3]`, e em `d = 1/2` vale `0,45833 = 11/24`).

**Teorema C.** Seja `c > 0` fixo. Para `x ≥ x_0(c)` real e `y = c√x`: `Σ_{p≤y} ln p · ψ(x/p) = O_{ε,c}(x^(6/13+ε))` (blocos não triviais: `O(x^(11/24+ε))`; ver passo 4 da prova).

*Prova (a partir de 4.1, eq. (4.3), δ = 0).* (1) Troque `ln p·1_p` por `Λ`: a diferença é `Σ_{p^j≤y, j≥2} ln p · |ψ| ≤ (1/2) Σ_{j≥2} ϑ(y^(1/j)) = O(√y ln y) = O(x^(1/4) ln x)`, porque `|ψ| ≤ 1/2`. (2) Divida `(0, y]` em blocos `(D_j, 2D_j]` com `D_j = y/2^(j+1)`, `j = 0,…,J`, `J` o maior `j` com `D_j ≥ x^(6/13)`; `J ≪ ln x`. O topo é alinhado em `y` exatamente (`2D_0 = y`), então não há bloco parcial de cima. (3) Cada bloco tem `D_j ≤ y/2 ≤ x^(2/3)` e `D_j ≥ x^(6/13)`; por (4.3), `|𝔖_0(x,D_j)| ≪ (x²D_j⁷)^(1/12) x^ε`, e a soma geométrica fica dominada pelo topo: `≪ (x² (c√x/2)⁷)^(1/12) x^ε = O(c^(7/12) x^(11/24+ε))`. (4) O resto `d ≤ 2D_J < 2x^(6/13)` se limita trivialmente: `|Σ Λ(d) ψ| ≤ (1/2) ψ_Chebyshev(2x^(6/13)) = O(x^(6/13))`, onde `ψ_Chebyshev` é a função de Chebyshev `Σ_{n≤t} Λ(n)`. Como `6/13 = 0,46154 > 11/24 = 0,45833`, o expoente final é `max(11/24, 6/13) = 6/13`, e por isso o enunciado diz `x^(6/13+ε)`, **não** `x^(11/24+ε)`. Ambos são `< 1/2`. ∎

(Os autores de LWY escolhem `N = x^(9/19) > x^(6/13)` para balancear com a fórmula de `S(x)` deles, e por isso o expoente `9/19` deles é de outro problema. Aqui a escolha livre é o corte do tipo I/trivial em `x^(6/13)`, onde (4.3) deixa de valer sem hipótese adicional; abaixo dele usa-se só a cota trivial.)

**Teorema C′ (forma que RES-T-288 pede, H1\*).** Para `a ∈ {θ_1,…,θ_k, 1}` fixos (`θ_j ∈ (0,1]`), `x = aN`, `c = a^(−1/2)`: `Σ_{p≤√N} ln p · ψ(aN/p) = O_{ε,a}(N^(6/13+ε)) = o(√N)`. *Prova:* `√N = a^(−1/2) √x = c√x`; aplique o Teorema C com `x = aN` (real; `ψ` e (4.3) valem para `x` real).

**O que foi conferido por comando e o que é leitura.**
- Álgebra dos expoentes: comando `node codigo/expoentes-prop41.js` (saída em `tabelas/expoentes-prop41.saida.txt`; sha256 abaixo).
- Condição de aplicação da Proposição 3.1 de LWY dentro de 4.1: `H ≤ M^(β−1)N^γ` vira `H ≤ N'` com `α=β=γ=1`, que o próprio artigo impõe em (4.7) como "provided `H' ≤ H ≤ N`". **Leitura do texto**, sem comando.
- Termo tipo II no caso crítico, `M = N' = x^(1/4)`: `(x^(1/2) · x^(1/2) · x^(3/8))^(1/3) = x^(11/24)`. **Conta minha**, coincide com a cota (4.3) em `D = x^(1/2)`.
- **Reconferência independente do termo tipo I** (**raciocínio meu, não conferido por comando**). Para `Σ_{m≤D^(1/3)} α(m) Σ_{n∼D/m} ψ(x/(mn))`, Vaaler com truncamento `H` dá erro `D/H`; o termo principal, pelo par `(1/2,1/2)` aplicado a `f(n) = hx/(mn)` (derivada `∼ hxm/D²`, comprimento `D/m`), soma `≪ (Hx/D)^(1/2) D^(1/3)`. Balanceando `D/H = (Hx/D)^(1/2) D^(1/3)` dá `H = D^(7/9) x^(−1/3)` (precisa `H ≥ 1`, isto é `D ≥ x^(3/7)`, que vale em `D ≥ x^(6/13)`) e o total `(x³D²)^(1/9)`: exatamente o terceiro termo de (4.2). Isso **não substitui** ler a eq. (5.16) de Ma–Wu, que o artigo cita para esse termo.

## 4. Consequência: forma fechada sem H1 (Teorema D)

**Teorema D** (dependências: Teorema A e Corolário A1/A2 de `RES-T-288` — provados e revistos em `RC-T-288` —, e o Teorema C′ acima, que depende de LWY Prop. 4.1). Para pesos inteiros fixos `w_j`, `θ_j = w_j/Σw`, `N = n·Σw`, `C(N) = N^(−1/2) Σ_{p≤√N} v_p(N!/∏(θ_jN)!) ln p`:
`C(N) → (k−1)/2 − ζ(1/2) (Σ_j √θ_j − 1)` quando `n → ∞`.

*Prova.* Pelo Corolário A2 de `RES-T-288` (§3 lá), `C(N) = N^(−1/2) S_1(N) + c_2 + o(1)` com `c_2 = −ζ(1/2)(Σ√θ_j − 1)`. Pela reformulação de `RES-T-288` §4.1, `S_1(N) = ((k−1)/2) ϑ(√N) + Σ_j Σ_{p≤√N} ln p ψ(θ_jN/p) − Σ_{p≤√N} ln p ψ(N/p)`. Cada uma das `k+1` somas em `ψ` é `O(N^(6/13+ε))` pelo Teorema C′ (com `a = θ_j` e `a = 1`), e `ϑ(√N) = √N (1+o(1))` pelo TNP. Logo `N^(−1/2) S_1(N) → (k−1)/2`, com erro `O(N^(−1/26+ε)) + o(1)` (`1/2 − 6/13 = 1/26`). ∎

**Taxa.** O expoente `1/26` vem do corte trivial do tipo I em `x^(6/13)`. A taxa de PNT em `ϑ(√N)/√N − 1` e a de Teorema A (`o(1)`, e `O(N^(−1/12))` sob RH) ficam como em `RES-T-288`. **O limite é teorema condicionado à citação**, e não é afirmação de originalidade: a precedência da constante segue com `T-291`.

## 5. Profundidade das leituras (AGENTS §2.11)

| fonte | profundidade | o que sustenta |
|---|---|---|
| Liu, Wu e Yang, *A variant of the prime number theorem*, arXiv 2105.10844 **v1** (23/mai/2021) | **[LIDO — §3 inteiro (Prop. 3.1 e prova), §4 inteiro (Prop. 4.1, provas de (4.7)–(4.10)), §5 inteiro (uso com δ=0 e δ=1); Lema 2.1 e Lema 2.3 pelos enunciados; Lema 2.2 (Vaughan) pelo enunciado; (4.10) delega a [11, (5.16)] = Ma–Wu, não lido]**. PDF `sha256 8da5a58a…93d24`, HTML ar5iv `db2e2876…95`; equações lidas no HTML, (4.2)–(4.3) conferidas no texto do PDF | a Proposição 4.1 usada no Teorema C |
| Du e Lagarias, arXiv 2006.15439 | **[LIDO — Apêndice A integral (§A.4 e Obs. A.4)]** (herdado de `RES-T-288`, relido no corpo nesta etapa 0) | Teorema 9' de Granville–Ramaré só como citado: `|Σ_{M<m≤y} Λ(m) e(n/m)| ≤ 5M(M/n)^(1/4)(ln 16M)^(5/2)`, `2n^(2/3) ≤ M ≤ n`; a faixa de Du–Lagarias é `m > √n` **de outro somatório** (`Σ Λ(m) B_1({n/m})`, `m > n^(1/2)`), complementar à nossa |
| Granville e Ramaré, Mathematika 43 (1996), Teorema 9' | **[LIDO — só o enunciado, via Du–Lagarias Apêndice A]**; artigo original **não obtido** | faixa `M ≥ 2n^(2/3)`: não cobre `p ≤ √N` |
| Ma e Wu, *On a sum involving the Mangoldt function*, Period. Math. Hung. 83 (2021) 39–48 | **[NÃO LIDO]**: só resumo de buscador (expoente `35/71` para `Σ_{n≤x} Λ([x/n])`) e citações em LWY e em Du–Lagarias; não obtive o texto (editor pago, sem arXiv na busca) | **a eq. (5.16) de Ma–Wu fornece o termo tipo I de LWY (4.10)**; não li a prova; e a "Proposição 3.1" de Ma–Wu citada por Du–Lagarias (Obs. A.4) **não foi lida** — **não sei** se é a mesma "Proposição 3.1" de LWY, que é de outro artigo |
| arXiv 2205.08773, 2109.02924, 2303.12347 | **[VARRIDO por palavra-chave (`Ma and Wu`, `Mangoldt function`); não lido]** | só que citam Ma–Wu |
| Bordellès–Dai–Heyman–Pan–Shparlinski 2019; Wu 2020; Zhai 2020; Bordellès (arXiv 2009.05751) | **[SÓ CITADOS EM LWY e em resultado de buscador]**, não lidos | vizinhança; o expoente `97/203` de Bordellès só consta como citado em LWY |
| Vinogradov sobre `{x/p}` | **não buscado** além do que aparece em `RES-T-288` §5 | — |

**Afirmação de ausência.** Esta entrega **não afirma ausência de literatura**. Ela afirma **presença** (LWY 4.1). O que ela diz sobre o que **não** foi coberto — "Granville–Ramaré e Ma–Wu não cobrem `p ≤ √N`" — é afirmação sobre o que os lidos dizem: GR só pelo enunciado, MW não lido; portanto **não** está estabelecida. Sem corpo lido, a forma válida é: "o enunciado de GR citado em Du–Lagarias cobre só `M ≥ 2n^(2/3)`; o corpo de GR não foi lido; MW não foi lido".

**Busca que achou o artigo (motor e controle).** Motor: `WebSearch` do ambiente (consulta 1 abaixo). Controle positivo: a consulta 2 reencontrou Ma–Wu e LWY pelo mesmo motor; o denominador é de buscador (resultados listados), não varredura exaustiva. Consultas literais (2026-11-23): (1) `Ma Wu exponential sum von Mangoldt Λ(m) e(n/m) fractional part Λ([x/n]) arXiv`; (2) `"Ma" "Wu" "On a sum involving the Mangoldt function" pdf hal OR researchgate OR semanticscholar sum Λ([x/n]) 35/71`; (3) `Jing Ma, Jie Wu "On a sum involving the Mangoldt function" arXiv Periodica Mathematica Hungarica Proposition 3.1 exponential sum Vaughan`. Local: `curl` + `pdftotext` (poppler, `/mingw64/bin/pdftotext`) para os PDFs; HTML ar5iv convertido por script próprio no scratchpad (`h2t.js`, substitui `<math alttext>`).

**Fragilidades que o crítico deve atacar.** (a) a Proposição 4.1 está em preprint **v1**; não sei se há versão publicada ou corrigida; (b) o termo tipo I depende de Ma–Wu (5.16), não lido; (c) o uso de `(4.3)` com `x` real e `δ = 0` é o que o artigo faz em (5.3), mas eu o transcrevi, não o provei de novo; (d) a prova de 3.1 usa o Lema 2.1 de Fouvry–Iwaniec, que li só pelo enunciado.

## 6. Numérico (apoio, não prova)

**Ground truth, no output de cada script (papel §3):** `π(10⁶) = 78498`, `π(10⁷) = 664579`, `π(10⁸) = 5761455` conferem em `h1star-pontual.js`, `h1star-adversarial.js`, `h1star-fracao-a.js` (e `π(10⁷)` em `…-diagnostico.js`); `ϑ(√(8e15))/√(8e15) = 0,999886`. **O que o ancoramento exercita:** o crivo e o somador de `ln p`; **não** exercita `ψ(x/p)` em si, que usa `x % p` exato em `double` (válido para `x < 2^53`, onde `Number.isSafeInteger` é checado nas famílias). Uma perturbação que mova `R(x)` e deixe `π`, `ϑ` fixos existe (trocar `(x%p)/p` por outro valor), e é por isso que a comparação é com o **modelo nulo** abaixo.

**Quantidade medida:** `R(x) = x^(−1/2) Σ_{p≤√x} ln p · ψ(x/p)` (razão, sinal preservado), `x` inteiro. Seed `20261123` (mulberry32), crivo até `1e8` (5.761.455 primos). Execução única de `h1star-pontual.js`: **43,9 s de parede** na 1a execução e **47,7 s** na reexecução depois de embrulhar o código em `principal()` por exigência do portão de entrega (`CODIGO_SEM_INTERFACE`; saídas idênticas, exceto a linha de tempo, conferido por `diff`) (`time`; `%CPU` e razão CPU/parede da máquina **não** registrados, ver §8).

### 6.1 `R(x)` em `x` aleatório (comando: `node codigo/h1star-pontual.js`, tabela A)

| X (janela `[X, 1,1X)`) | n | média | rms | max abs | rms nulo iid | rms / nulo |
|---|---|---|---|---|---|---|
| 1e8 | 4000 | −3,01e−4 | 8,108e−3 | 3,014e−2 | 8,146e−3 | 0,995 |
| 1e10 | 3000 | −7,52e−5 | 2,916e−3 | 1,071e−2 | 2,924e−3 | 0,997 |
| 1e12 | 2000 | 1,36e−5 | 1,037e−3 | 4,481e−3 | 1,021e−3 | 1,015 |
| 1e13 | 1000 | −4,39e−6 | 6,066e−4 | 2,138e−3 | 5,998e−4 | 1,011 |
| 1e14 | 600 | −1,13e−6 | 3,450e−4 | 1,119e−3 | 3,508e−4 | 0,983 |
| 1e15 | 300 | 4,19e−7 | 1,901e−4 | 5,671e−4 | 2,047e−4 | 0,929 |
| 4e15 | 150 | −1,36e−5 | 1,604e−4 | 4,936e−4 | 1,478e−4 | 1,086 |
| 8e15 | 120 | 4,08e−6 | 1,225e−4 | 3,399e−4 | 1,255e−4 | 0,976 |

`rms nulo iid = sqrt(Σ ln²p / 12) / √x`, `Σ` sobre `p ≤ √(1,05X)`: razão, fórmula fechada de somas independentes com `u_p` uniforme em `[0,1)`. **Expoente OLS (8 escalas) de `rms(R)` em `x`: `−0,2298`; de `max |R|`: `−0,2462`** (mesmo comando). O teorema só garante `≤ −1/26 = −0,038` (§4); o modelo iid dá `−1/4` mais correção logarítmica. **Nulo simulado** (`u_p` iid, 20 sementes × 40 realizações, `X = 1e14`): rms `3,543e−4`, dp `4,49e−5`, min `2,447e−4`, max `4,614e−4`; a medida `3,450e−4` (tabela A) fica a `−2,62 %` da média do nulo, `−0,21` dp (`node codigo/derivados.js`, `tabelas/derivados.saida.txt`). O `max|R|/rms` em cada linha da tabela A fica entre `2,8` e `4,3` (consistente com cauda gaussiana para `n` dessa ordem; **leitura de tabela**, sem teste formal).

### 6.2 Famílias de `x` "maus" (mesmo comando, tabela B; `n` por escala entre 1 e 40; `max |R|` por escala `1e10 | 1e12 | 1e14 | 1e15 | 8e15`)

Todas decaem com a escala exceto onde `n` degenera. Exemplos: quadrados `m²`: `8,10e−3 | 3,27e−3 | 1,09e−3 | 5,60e−4 | 3,01e−4`; `m²+m`: `9,83e−3 | 2,26e−3 | 1,15e−3 | 5,38e−4 | 2,93e−4`; `primorial·c` (c = 1..40): `4,23e−3 | 3,42e−3 | 9,44e−4 | 3,39e−4 | 3,39e−4`; múltiplos de `720720`: `1,32e−2 | 7,42e−3 | 3,45e−3 | 1,04e−3 | 7,37e−4`; semiprimos `p·q` com `p,q ≈ √X`: `7,52e−3 | 2,76e−3 | 9,74e−4 | 5,82e−4 | 2,03e−4`; `2^k, 2^k±1, 10^k`: `5,17e−3 | 2,18e−3 | 5,73e−4 | 3,35e−4 | 3,35e−4`. **Quadrados `m²`, `m²±1` dão `R` quase idênticos** (a diferença está no 3º algarismo de `max`), esperado porque `x/p` muda por `1/p`.

**Limitações dessa tabela, em voz alta.** (i) Em `1e15` e `8e15` a família `primorial·c` é a mesma (`n = 29`, duplicada: o primorial de 13 primos `3,04e14` vezes `c ≤ 40` passa de `9e15` e é filtrado) e `lcm(1..K)·c` tem `n = 1` em `8e15` (`max = 6,87e−6`, não representativo). (ii) Famílias de 40 valores consecutivos de `c` ou `m` são **amostras correlacionadas**, não 40 independentes. (iii) Nenhuma família é um adversário otimizado: o teste só procura estrutura aritmética óbvia.

### 6.3 Tentativa adversarial por CRT e a anomalia que disparou o limiar (reportada antes de interpretar)

**O que se esperava (pré-registro de `h1star-adversarial.js`):** `x = cL − 1` e `x = cL`, `L = lcm(1..K)`, não podem viesar `R` além de `(1/2)ϑ(K)/√x ≪ rms`; critério de morte: `max|R| > 3 × rms(iid)` em algum `(K, X)`. **O que se observou** (comando: `node codigo/h1star-adversarial.js`, `tabelas/h1star-adversarial.saida.txt`): em 12 células, a razão `max/rms(iid)` fica entre `0,84` e `2,73`, **exceto** `K = 10, X = 1e10`, onde é **`4,11`** (`max|R| = 1,21e−2` contra `rms iid = 2,96e−3`), com `n = 60` valores consecutivos de `c`. **Isso satisfaz literalmente o critério de morte pré-registrado nesse script.** Por que é estranho: o viés máximo possível por CRT nessa escala é `4e−5`, duas ordens abaixo de `1,2e−2`, então não pode ser viés. **Teste que distingue flutuação de viés** (pré-registrado em `h1star-adversarial-diagnostico.js`, morte: `rms(cL)/rms(aleat)` fora de `[0,85; 1,15]` em duas escalas): `node codigo/h1star-adversarial-diagnostico.js` com `n = 1500` valores de `c` espalhados (`c ∈ [c0, 1,1c0)`): `rms R(cL)/rms R(x aleatório) = 0,957 (K=6), 0,942 (K=10), 0,951 (K=14), 0,905 (K=18)` em `X = 1e10`, e `1,003, 1,002, 0,973, 0,965` em `X = 1e12`; média de `R(cL)` entre `−1,95e−4` e `+1,8e−5`. **Hipótese de flutuação não morre** (razões em `[0,905; 1,003]`, `node codigo/derivados.js`; o viés CRT máximo `(1/2) ln lcm(1..10)/√x = 3,92e−5`, mesmo comando). **Resíduo não explicado:** não identifiquei por que a janela de 60 `c` consecutivos em `K = 10`, `X = 1e10` tem um pico de `4,1σ` (probabilidade gaussiana por amostra independente `≈ 4e−5`; por `~12` células e até `60` amostras correlacionadas, ordem de `10⁻²`); deixo registrado como **anomalia pequena não explicada**, não como falha de H1*.

### 6.4 `H1*` literal com `a < 1` (comando: `node codigo/h1star-fracao-a.js`, `tabelas/h1star-fracao-a.saida.txt`)

O corte em `p ≤ √N` com `x = aN` passa de `√x` por fator constante `a^(−1/2)`; é a forma que `RES-T-288` usa. 24 células (`a ∈ {1, 1/2, 2/5, 1/3, 1/10, 1/20}` × `N ∈ {1e10, 1e12, 1e14, 6,7e15}`): `rms(Q_a)/rms nulo` entre **`0,864` e `1,080`**, dentro do critério pré-registrado `[0,8; 1,25]`; `max|Q_a|` cai com a escala em todo `a`. Extremos: `0,864` (`a=1/10`, `1e14`, `n=150`) e `1,080` (`a=1/3`, `6,7e15`, `n=150`).

## 7. Anomalias e achados laterais

1. **Anomalia pequena não explicada:** `4,11σ` em `h1star-adversarial.js` (§6.3).
2. **Erro de aritmética próprio, corrigido no corpo:** a primeira redação do Teorema C dizia `x^(11/24+ε)`, mas o corte trivial em `x^(6/13)` é **maior** que `x^(11/24)`: `6/13 = 0,46154 > 11/24 = 0,45833`. O expoente correto do teorema é `6/13`. A conferência `expoentes-prop41.js` dá a cota dos blocos não triviais (`11/24` em `D = x^(1/2)`), não o expoente final. A leitura inicial era `11/24`; o erro apareceu ao escrever a prova passo a passo, antes da entrega.
3. **Possível melhoria de expoente (hipótese, não testada):** o expoente `6/13` do corte trivial pode cair para o do tipo I/II sem o limite inferior `x^(6/13)` se (4.2) for usado com outros pares `(κ,λ)` na faixa `D < x^(6/13)`; `(4.2)` vale em `1 ≤ D ≤ x^(2/3)` e traz pares livres. Não calculei o ótimo. **Não é necessário** para `o(√x)`.
4. **Ponte com `T-289`:** o Teorema D torna a média quadrática de `T-289` desnecessária para a forma fechada (a forma já vale por citação); ela continua tendo interesse próprio como resultado independente da citação, ou como plano B se a citação cair no parecer. Decisão é do revisor/diretor, não minha.

## 8. Limitações e o que ficou de fora

- Conclusão **depende de preprint v1** de terceiros, com tipo I vindo de Ma–Wu (5.16) não lido (§5).
- Não obtive Granville–Ramaré nem Ma–Wu no corpo; a segunda cláusula do critério de morte foi aplicada pelo termo tipo II de LWY, não pelas "duas estimativas por pares" que a tarefa menciona.
- **Nada de `x > 2^53`.** Maior `x` medido: `8,8e15`.
- `%CPU` e razão CPU/parede não foram registrados (papel §5, OP-440): o tempo de `43,9 s` é "parede de uma sessão".
- O modelo nulo é de `u` iid; a única medida de estrutura fina que ele compara é `rms` e `max`.
- Não fiz teste de `ψ` com `p` entre `√x` e `x`.

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: soma `Σ_d Λ(d) ψ(x/d)` com `d ≈ √x` é coberta por Vaughan + somas bilineares com par `(1/2,1/2)` (cota `(x²D⁷)^(1/12)` em `x^(6/13) ≤ D ≤ x^(2/3)`), de modo que `{x/p}` para `p ≤ √x` se comporta como `u` iid em `rms` (confirmado numericamente, razão `0,93`–`1,09`). Frentes candidatas: (a) `C-073`/`C-094` e `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES` (mesmo `g`, mais partes), (b) `Σ_{n≤x} Λ([x/n])`-família, (c) qualquer problema que coloque `v_p(binom)` com `p ≤ √N` e peso `ln p`. Custo de testar: (a) baixo (horas, mesma ferramenta com `g` trocada); (b), (c) baixo para ler a fonte, médio para provar. Risco de falsa analogia: médio, porque a Proposição 4.1 é para `ψ(x/(d+δ))` com `δ` fixo e `d` inteiro; funções `g` de variação limitada exigem Vaaler/Erdős–Turán, que T-288 e esta nota só usam pelo caso `ψ`. Transferência gera hipótese, não prova.

## 10. Reprodução

```
node research/tarefas/T-290/outbox/codigo/expoentes-prop41.js > research/tarefas/T-290/outbox/tabelas/expoentes-prop41.saida.txt        # < 1 s
node research/tarefas/T-290/outbox/codigo/h1star-pontual.js > research/tarefas/T-290/outbox/tabelas/h1star-pontual.saida.txt          # ~45 s
node research/tarefas/T-290/outbox/codigo/h1star-adversarial.js > research/tarefas/T-290/outbox/tabelas/h1star-adversarial.saida.txt  # ~1 min
node research/tarefas/T-290/outbox/codigo/h1star-adversarial-diagnostico.js > research/tarefas/T-290/outbox/tabelas/h1star-adversarial-diagnostico.saida.txt
node research/tarefas/T-290/outbox/codigo/h1star-fracao-a.js > research/tarefas/T-290/outbox/tabelas/h1star-fracao-a.saida.txt
```
Digests (sha256, convenção LF; nenhum dos arquivos tem CR, conferido por `grep -lc $'\r'`): `expoentes-prop41.js` `38b77100c843b962268ccea956d3826aa6d546c3a9ea8ec41a4a0ed3d087a091`; `h1star-pontual.js` `a31e65d066fe9ed8f67f032b4e978d49f12528657f20f835388caaa11a293a73`; `h1star-adversarial.js` `fb007ce25cf19b0f3253d34a2388315b30044178bc0fd83610fd1d14069afca1`; `h1star-adversarial-diagnostico.js` `0fe1efc18c09595cc104e9764e12fd2c2884d6d3d67fabdd4b04e19d2078bde0`; `h1star-fracao-a.js` `3641f6daf7d8b09bfae9cfec52860975a656e8cdee9870dd57ddafb494f85edb`; saídas: `expoentes-prop41` `0f6b9c3f…0058`, `h1star-pontual` `ae4dc8461dbe03afc6c56dc0524ebbc52b72b273ea445d78c1f73670f6bc4453`, `h1star-adversarial` `d6ebe9f525749459dc94e8d812877fcec8bfd6031ee2bd2f5612f63ce656c50e`, `…-diagnostico` `a7b31769a5cc1052c0f31ccca8cc7d23ea42443c08334ec14f859afb9b958f71`, `h1star-fracao-a` `e85b99df682679b21a10003533c9a7bfd78b6636715f1f05dd87bdae1da92299`. Os valores de `R(x)` são determinísticos (seed fixa); só o tempo de parede varia.

Acréscimo (derivados): `node research/tarefas/T-290/outbox/codigo/derivados.js > research/tarefas/T-290/outbox/tabelas/derivados.saida.txt` (depende das saídas acima; < 1 s). Digests (sha256, LF): `derivados.js` `149c0f06e65250ec2e720c72b1256fa469f0afe41dfc9a6cd30240a6b36d5faf`; `derivados.saida.txt` `e82c09415f2236603929f38eaa96598fa4694a73d66f448e82c3f3d0ad6e9380`.

Nota de forma: os seis `codigo/*.js` foram embrulhados em `function principal()` com `if (require.main === module) principal(); module.exports = { principal };` para passar o portão `CODIGO_SEM_INTERFACE` de `tarefas.js`; as saídas foram regeneradas e conferidas por `sha256sum`: iguais bit a bit, exceto a linha `Tempo` de `h1star-pontual.saida.txt` (digest acima é o da reexecução). Os digests de código listados na seção acima são os pós-embrulho.

## research/tarefas/T-299/outbox/resultado.md

---
id: RES-T-299
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-299
ator: cientista-t299
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# RES-T-299 — Prova única da forma fechada de `C_inf` (P-007) e rascunho de claim (OP-981)

**Estado de execução: `passou`** (o critério de morte pré-registrado não disparou). **Rigor: R2.** `passou` significa só que o critério foi aplicado à letra; não é teorema confirmado, claim nem promoção. Esta entrega não escreve em `research/evidencias/`, dossiê, `fontes-externas/`, `fontes-legadas/`, README nem OBJETIVOS.

A forma, a hipótese e a linha são de **Guilherme Farias Lima**. Crédito externo: Sander (H1\*), Sárközy 1985 (parcela `η(1/2)`, via Sander).

## 1. Veredito

1. **A cadeia fecha.** `prova.md` §3 junta, em sete passos, o Teorema A (passo `i = 2`), os Cor. A1/A2, a redução do passo `i = 1` a `H(x)` e H1\* por Sander Teorema 3, e conclui `C(N) → (k−1)/2 − ζ(1/2)(Σ√θ_j − 1)` para `θ_j` racionais em `(0,1)` de soma 1, `k ≥ 2`, `N` múltiplo de `M` (menor inteiro com `Mθ_j ∈ ℤ`). Cada passo tem fonte e a coluna "revisto" nomeia quem o conferiu (`RC-T-288`, `RC-T-298`).
2. **Critério de morte, à letra.** Cláusula 1 (passo sem fonte além das caixas-pretas): **não disparou**; cláusula 2 (enunciado das peças difere do da forma): **não disparou**, e as diferenças existentes estão declaradas em `prova.md` §6: `θ = 1` não entra com `k ≥ 2`; `N` só em `Mℤ`; a identidade de quantidades com `C-091` não está provada; `δ` não efetivo.
3. **`δ` não é efetivo** (vem do `c(ε)` de Sander). A prova dá limite, sem taxa. O Teorema 3 é sem constante explícita e não testável nas escalas do projeto.
4. **Leitura própria de Sander** `[LIDO — Crelle 430, pp. 2, 14, 15, 16, pela imagem; sha256 d50c8b71… conferido]`: o enunciado do Teorema 3 e a definição de `A(X,Y)` conferem com `RES-T-298`; a uniformidade em `σ` (erro de (36) independente de `A, B`) confere com a leitura de `RC-T-298`, mas segue sendo **leitura**, não enunciado do autor.

## 2. Caixas-pretas e LACUNAS (lista exata, detalhe em `prova.md` §4)

- Lemas 1–8 e Teorema 2 de Sander (via Karatsuba [8], Titchmarsh 4.2/4.8, Vaughan [16, 17], Davenport): não lidos.
- Mathematika 39, Lema 1 (`c = c(ε)`): não relido nesta tarefa.
- Livro-texto, não lidos nem conferidos: TNP, Chebyshev, fórmula de `ζ(s)` em `0<s<1`, Legendre, Abel.
- Dependência de leitura: uniformidade em `σ`.
- LACUNA L1: errata/revisão do Teorema 3 não consultadas. LACUNA L2: Sárközy 1985 não lido (só crédito). LACUNA L3: a composição como um todo sem revisor independente.

## 3. Numérico (sanidade, não prova)

`node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js`: ground truth `π(10^5) = 9592`, `π(10^6) = 78498`, `ζ(1/2)` OK; identidades de `v_p` (Legendre contra `g`), de `g(N/p)` em `ψ` e de Abel: `0` falhas em `12` casos. Não exercita Sander nem o Teorema A (OP-447). Saída: `outbox/tabelas/verificar-cadeia.saida.txt`. Digests no `prova.md` §8.

## 4. Classificação proposta

`tipo_enunciado: afirmacao_condicional`; `estado_epistemico: apoiado`; `rigor: R2`; `modo_sustentacao: argumento_teorico, referencia_primaria, evidencia_computacional`; `originalidade: nao_avaliada` (justificativa em `evidencia.md`).

## 5. Rito de claim nativo

Não existe rito documentado; **não inventei** (`propostas.md`, achado 1). O `alvo` do rascunho está em branco.

## 6. A estrutura abstrata se aplica a outra frente?

**Sim**: ver `propostas.md`, seção "Transferencia" (Kummer em dimensão maior; `OP-978`); risco de falsa analogia médio; gera hipótese.

## 7. Arquivos

`outbox/resultado.md`, `outbox/prova.md`, `outbox/evidencia.md`, `outbox/propostas.md`, `outbox/codigo/verificar-cadeia.js`, `outbox/tabelas/verificar-cadeia.saida.txt`.

## research/tarefas/T-299/outbox/prova.md

---
id: PROVA-T-299
tipo_documento: formal.rascunho_demonstracao
estado_documental: rascunho
autoria: Guilherme Farias Lima
estado_prova: rascunho
tipo_enunciado: teorema
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# PROVA-T-299 — Forma fechada de `C_inf(θ_1..θ_k)` (P-007): cadeia dedutiva única

**Autoria.** A forma, a hipótese e a linha de pesquisa são de **Guilherme Farias Lima**. O agente reuniu e conferiu a cadeia; nada aqui é descoberta do agente. Crédito externo, por passo: J. W. Sander (Crelle 430, Teorema 3; Mathematika 39, Lema 1), A. Sárközy (1985, via Sander, só para a parcela `η(1/2)` de `θ = 1/2`), e os resultados de livro-texto nomeados na §4.

**Classificação do documento.** `formal.rascunho_demonstracao` (não `formal.prova`): a cadeia fecha **dependendo de teorema publicado tomado como caixa-preta** (§4) e **não foi revista como um todo** por ator distinto do executor. Quem promove a `formal.prova` com `estado_prova: completa` é o rito da barra (AGENTS §2.5), não esta entrega. Os passos individuais já têm parecer de mérito em tarefas anteriores (coluna "revisto" da §3).

## 1. Enunciado exato

**Dados e domínios (fixados).**

- `k ≥ 2` inteiro; `θ_1, …, θ_k ∈ ℚ`, `0 < θ_j < 1`, `Σ_j θ_j = 1`. (Com `k ≥ 2` e todos positivos, `θ_j = 1` é impossível; `θ_j ∈ (0,1]` da tarefa equivale a `θ_j ∈ (0,1)` aqui. `k = 1` fica fora: o multinomial é trivial.) Os `θ_j` podem repetir.
- `M` := o menor inteiro positivo com `M θ_j ∈ ℤ` para todo `j` (mínimo múltiplo comum dos denominadores em termos mínimos). `N` percorre `ℕ ∩ Mℤ`, de modo que `x_j := θ_j N ∈ ℤ_{>0}` e `Σ x_j = N`. **Esta é a faixa de `N`.** (O lab escreve `N = m·n` com `θ_j = r_j/m`, `Σ r_j = m`; é o caso em que `m` é o denominador comum escolhido, e a faixa é a mesma quando `m = M`, e um subconjunto dela quando `m` é múltiplo de `M`.)

**Quantidade (absoluta, não relativa).**

`C(N) := N^(−1/2) · Σ_{p ≤ √N, p primo} v_p( N! / (x_1! ⋯ x_k!) ) · ln p`,

o log do "bloco ruidoso" do lab, dividido por `√N` (a mesma que `lab.md`, linha 20, e `OP-981` definem; comando de conferência: `git grep -n -E "bloco ruidoso" -- research/labs/p007-lei-parabolica-r3/lab.md`, lido por mim em 2026-11-24). `v_p` é a valuação `p`-ádica.

**Teorema (candidato).** Com os domínios acima,

`lim_{N → ∞, N ∈ Mℤ} C(N) = C_inf := (k−1)/2 − ζ(1/2)·( Σ_j √θ_j − 1 )`.

É um **limite**: nenhuma taxa explícita é afirmada, e a taxa que a prova dá é **não efetiva** (§5). Fora do enunciado: `θ_j` irracional; `N ∉ Mℤ`; a relação de `C(N)` com a quantidade `ln A_n / √(2n)` do dossiê `C-091` (ver §6, item 3).

## 2. Notação

`g(u) := ⌊u⌋ − Σ_j ⌊θ_j u⌋` para `u ≥ 0`; `ψ(t) := {t} − 1/2` (então `ψ(0) = −1/2`); `ϑ(t) := Σ_{p≤t} ln p`; `c_2 := −ζ(1/2)(Σ_j √θ_j − 1)`; `S_i(N) := Σ_{p ≤ N^(1/i)} ln p · g(N/p^i)`; `H(x) := Σ_{p ≤ √N} ln p · ψ(x/p)`. Fatos elementares de `g` (RES-T-288 §3): `g(u) = Σ_j {θ_j u} − {u}` (usa `Σθ_j = 1`), `0 ≤ g ≤ k−1`, `g(u) = 0` para `u < 1`, `g` constante por partes com `≤ 2U + k` saltos em `[1, U]`.

## 3. A cadeia, passo a passo (cada passo com fonte)

Legenda da coluna de fonte: `RES-T-288` = `research/tarefas/T-288/outbox/resultado.md`; `RES-T-298` = `research/tarefas/T-298/outbox/resultado.md`; `RC-T-288`, `RC-T-298` = pareceres de mérito em `research/revisoes/`. "Revisto" nomeia quem refez o passo e por qual meio (leitura ou comando), conforme o próprio parecer.

| # | passo | fonte | revisto | marca |
|---|---|---|---|---|
| 0 | **Legendre.** `v_p(N!/∏x_j!) = Σ_{i≥1} g(N/p^i)`, e a soma tem só `i` com `p^i ≤ N` (`g = 0` abaixo de 1). Aqui `⌊x_j/q⌋ = ⌊θ_j N/q⌋` porque `x_j = θ_j N` exato. | Legendre (livro-texto); `RES-T-288` §3 (Notação) | `RC-T-288` (leitura); contagem `v_p` por `g` = Legendre direto: **0 falhas** em 12 casos de `(θ, N)` (`outbox/codigo/verificar-cadeia.js`, coluna "P1 falhas") | caixa-preta de livro-texto (§4) |
| 1 | **Decomposição.** `√N·C(N) = S_1(N) + S_2(N) + R_3(N)`, `R_3 := Σ_{i≥3} S_i`. Para `i ≥ 2` o corte `p ≤ √N` é automático (`p ≤ N^(1/i) ≤ √N`). | `RES-T-288` §3 (Cor. A2) | `RC-T-288` ("Cor. A1 vale… A2 também", leitura) | ok |
| 2 | **Passo `i = 2` (Teorema A).** `S_2(N) = c_2 √N + o(√N)`. Usa só o TNP (`E(T) := max_{t≤T} |ϑ(t)−t| = o(T)`) e a fórmula de Mellin `ζ(s) = s/(s−1) − s∫_1^∞ {v} v^(−s−1) dv`, `0<s<1`. Cota explícita em `U`: `|R_2| ≤ (k−1)(2t_0 + E(T)) + 2(2U+k+1)(k−1)E(T)`, `T = √N`, `t_0 = T U^(−1/2)`. | `RES-T-288` §3, Lemas M e G, Teorema A | `RC-T-288`: "Teorema A, Lemas M e G … corretos como escritos" (leitura linha a linha, sem comando); numérico `r2` rms de `1,30e−2` a `1,42e−4` (`RES-T-288` §6.3) é compatível, não prova | ok |
| 3 | **Parcelas altas.** `R_3(N) = O(k N^(1/3) ln N)`, logo `o(√N)`: `0 ≤ g ≤ k−1`, `p ≤ N^(1/3)`, e `Σ_{i≥3} ϑ(N^(1/i)) ≤ (log_2 N) ϑ(N^(1/3)) ≪ N^(1/3) ln N` (Chebyshev). | `RES-T-288` §3 (Cor. A1) | `RC-T-288`: "Cor. A1 vale (cota fraca, mas válida)" | ok; usa Chebyshev (livro-texto, §4) |
| 4 | **Redução do passo `i = 1` a `H`.** `g(N/p) = Σ_j{x_j/p} − {N/p}` (porque `Σ x_j = N`), e com `{t} = ψ(t) + 1/2`: `S_1(N) = ((k−1)/2) ϑ(√N) + Σ_j H(x_j) − H(N)`. | `RES-T-288` §4.1 | `RC-T-288`: "`g(N/p) = (k−1)/2 + Σψ(x_j/p) − ψ(N/p)` confere"; **comando próprio**: a identidade escalada `2p·g(p) = p(k−1) + Σ_j(2(x_j mod p) − p) − (2(N mod p) − p)` tem **0 falhas** em 12 casos (`verificar-cadeia.js`, "P2 falhas"). O parecer também disse que a frase "as partes lineares se cancelam" é supérflua (achado 4); não é usada aqui. | ok |
| 5 | **H1\*.** Para todo inteiro `x` com `θ_0 N ≤ x ≤ N` (`θ_0 := min_j θ_j`), `H(x) = O(N^(1/2 − δ))` com `δ > 0` **não efetivo**, dependente do `ε` fixado e do `c` de Sander. Aplica-se a `x ∈ {x_1,…,x_k, N}`. Ver 5a–5d. | 5a–5d | `RC-T-298` | ver abaixo |
| 6 | **Conclusão.** `C(N) = N^(−1/2)[((k−1)/2) ϑ(√N) + O(N^(1/2−δ)) + c_2 √N + o(√N) + O(N^(1/3) ln N)] → (k−1)/2 + c_2`, pois `ϑ(√N) ~ √N` (TNP). `(k−1)/2 + c_2 = C_inf`. ∎ | passos 1–5; TNP | `RC-T-288` ("H1\* ⇒ H1 … corretos") | ok |

**Passo 5, em quatro partes.**

**5a — Teorema publicado (caixa-preta).** Sander, J. reine angew. Math. 430 (1992) 1–20, Teorema 3, p. 14: para `2 ≤ P ≤ x^(1/J)`, `σ = (σ_1..σ_J)`, `0 < σ_j ≤ 1`, `D(σ) = #{p ≤ P : {x/p^j} < σ_j, 1≤j≤J}`, então, para `ε > 0` arbitrário, `D(σ) = σ_1⋯σ_J π(P) + O(( P^(1−cA(P,x)) + P^((J+2)/2+ε) x^(−1/2) )(log x)^(4J))`, com `A(X,Y) = (log X / log Y)²` definida na **§2, p. 2** (não na §3), constantes que "só podem depender de `J`" e `c > 0` que "pode mudar de valor" (§2, p. 2). **O enunciado não impõe classe sobre `x`** (nem inteiro, nem genérico). `[LIDO — Teorema 3, p. 14, e §2, p. 2, pela imagem da página, por mim em 2026-11-24; PDF `c430.pdf`, sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6` conferido por `sha256sum` antes da leitura]`. Posição do parêntese de `O(`: no impresso o fator `(log x)^(4J)` está fora e parece multiplicar os dois termos; uso a leitura mais fraca (multiplica ambos), como `RES-T-298` §3.

**5b — Dependência de `ε` e de `γ` (correção de `RC-T-298` achado 2).** `c = c(ε)`: a constante do enunciado depende do `ε` escolhido (Mathematika 39, Lema 1, p. 26, "para `ε > 0` arbitrário existe `c_1 > 0`"; `[LIDO — Lema 1, p. 26, só pelo `RES-T-298` §3 e `RC-T-298` (dois atores); a página 26 do PDF de Mathematika 39 tem 12 páginas, e a numeração da revista (25–36) não é a do PDF — **não reli o Lema 1 nesta tarefa**]`). Na prova de Crelle, eq. (36), p. 15, o erro vem multiplicado por `Δ^(−J)` em **três** termos (`P^(1−cA(P,xΔ^(−2)))`, `P^((J+2)/2) x^(−1/2)` e `P^(5/6) Δ^(−4)`); com `Δ = P^(−γA(P,x))` (p. 16), a condição suficiente para absorver o terceiro termo em `P^(1−cA)` é `(4+J)γ + c ≤ 1/6`, com `γ < c_2/(1+2γ)²` (`c_2` do Teorema 2), e não `4γ + c ≤ 1/6`. Para `J = 1`, `x ≍ N`, `P = ⌊√N⌋` sobra folga de potência, e basta fixar um `ε < 1/2` (por exemplo `ε = 1/4`). `[LIDO — eq. (36), p. 15 e escolha de Δ, p. 16, por mim; a álgebra da absorção é do `RC-T-298` achado 2, refeita pelo crítico por leitura]`.

**5c — Uniformidade em `σ`, `x` e `t`, e a borda.** O enunciado **não afirma** uniformidade do `O(·)` em `σ`; **lê-se da prova**: nas eqs. (33)–(36) (pp. 15–16), `σ` só entra pelos `A_j, B_j` no termo principal `∏(B_j − A_j + Δ)`; o erro `R` de (36) vem de somas `Σ_p e(x(m_1/p^(j_1)+…))` com `|a_{m,j}| ≪ 1/(m²Δ)` por (32), **independentes de `A, B`**. `[LIDO — eqs. (31)–(38), pp. 14–16, pela imagem, por mim em 2026-11-24, que confirmo a leitura do `RC-T-298` (que fez o mesmo)]`. Isto é **leitura de prova publicada, não enunciado do autor**; é o ponto de maior risco desta cadeia e vai nomeado como tal na §4. A borda `σ > 1 − 4Δ`, que a hipótese `B_j − A_j ≤ 1 − 2Δ` de (31) exclui quando aplicada a `(A−Δ, B+Δ)`, fecha por monotonia de `σ ↦ D(σ)` com `J = 1`: `|E(σ)| ≤ |E(1−4Δ)| + 4Δ π(P)` e `Δ π(P) ≤ P^(1−γA)`, já dentro do erro (`RC-T-298` achado 3). Uniformidade em `x`: constantes "só dependem de `J`" e de `ε`; `A(P,x) → 1/4` **uniformemente** para `x ∈ [θ_0 N, N]`, `P = ⌊√N⌋` (`ln x / ln N → 1`).

**5d — Dedução (`RES-T-298` §5, revista por `RC-T-298`).** Seja `x` inteiro, `θ_0 N ≤ x ≤ N`, `J = 1`, `E(σ;t) := D(σ;t) − σπ(t)`, `E_0(t) := sup_{σ∈(0,1]} |E(σ;t)|`. Por 5a–5c, para todo `t ∈ [2, P]`, `E_0(t) ≤ C_ε (ln x)^4 ( t^(1−cA(t,x)) + t^(3/2+ε) x^(−1/2) )`. (i) **Camadas:** `{x/p} = ∫_0^1 1[{x/p} > σ] dσ` dá `Σ_{p≤t} ψ(x/p) = −∫_0^1 E(σ;t) dσ` (o integrando difere de `D(σ;t)` só num conjunto finito de `σ`; `p | x` entra com `{x/p} = 0`, `ψ(0) = −1/2`, convenção coerente), logo `|S(t)| ≤ E_0(t)`, `S(t) := Σ_{p≤t} ψ(x/p)`. (ii) **Abel com peso `ln p`:** `H(x) = S(P) ln P − ∫_2^P S(t)/t dt`, logo `|H(x)| ≤ E_0(P) ln P + ∫_2^P E_0(t)/t dt` (identidade de Abel conferida exatamente nos 12 casos de `verificar-cadeia.js`, "P3 max|dif|" ≤ `3,31e−11`, erro de ponto flutuante, nos dois `x` testados por caso, `x = N` e `x = x_1`; **não** é prova). (iii) **Expoentes:** `A(P,x) → 1/4`, o primeiro termo dá `P^(1−c/4+o(1))`; a integral de `t^(1−cA(t,x))` dá `≪ P^(1−c/16+o(1))` (usa `A(·,x)` crescente e `A(√P,x) → 1/16`); o segundo termo dá `≪ N^(1/4+ε/2)`; fator `(ln N)^5`. Total: `|H(x)| ≪ N^(1/2 − c/32 + o(1)) + N^(1/4+ε/2)(ln N)^5 = O(N^(1/2−δ))`, `δ > 0`. ∎ (5)

**Verificação do critério de morte da tarefa.** Cláusula 2 ("enunciado das peças difere do enunciado da forma"): a §6 compara peça a peça, e as diferenças são todas **declaradas e não alteram o limite**. Cláusula 1 ("passo sem fonte além das caixas-pretas"): nenhum passo ficou sem fonte; as caixas-pretas e a leitura de uniformidade estão na §4. **O critério de morte não disparou.**

## 4. Caixas-pretas e dependências externas (lista exata)

**Teoremas publicados tomados como dados, não relidos por esta tarefa:**

1. **Lemas 1–8 e Teorema 2 de Sander (Crelle 430, pp. 2–13)**, e através deles **Karatsuba [8]** (Lema 1 de Sander: estimativa de somas exponenciais, método de Vinogradov–Karatsuba), Titchmarsh (Lemas 4.2 e 4.8, citados), Vaughan [16, 17] (identidade, Lema 7), Davenport. Todos **não lidos**. `RC-T-298` também os tomou como publicados. A profundidade da minha leitura de Crelle 430: `[LIDO — pp. 2, 14, 15, 16 pela imagem]`; o resto veio de `RES-T-298` (pp. 1–16 pela imagem) e `RC-T-298` (pp. 2, 13–16).
2. **Sander, Mathematika 39, Lema 1** (a dependência `c = c(ε)` e a reafirmação do Teorema 3 com `n` inteiro). Não reli nesta tarefa; fonte: `RES-T-298` §3, §8 e `RC-T-298`.
3. **Resultados de livro-texto, não lidos nesta tarefa e não conferidos por comando:** teorema dos números primos (`ϑ(t) ~ t`, `E(T) = o(T)`); cota de Chebyshev `ϑ(y) ≪ y`; fórmula `ζ(s) = s/(s−1) − s∫_1^∞ {v}v^(−s−1)dv` para `0<s<1` (usada no Lema M de `RES-T-288`); fórmula de Legendre; soma parcial de Abel. `RES-T-288` §5 já os rotulou assim.

**Dependência de leitura (não é teorema do autor):** a **uniformidade em `σ`** do `O(·)` do Teorema 3 (5c). Sander não a enuncia; foi lida das eqs. (33)–(38) por três atores independentes em três tempos (`RES-T-298`, `RC-T-298` e esta tarefa, as duas últimas com a imagem da página). Se um especialista em Karatsuba/Vinogradov a recusar, o passo 5 cai e a cadeia volta a H1\* hipótese (rotas independentes de expoente explícito: LWY Prop. 4.1, `T-290`, `T-292`–`T-296`, **não usadas aqui**).

**LACUNAS (passo sem fonte, marcado):**

- **LACUNA L1 — errata e revisão do Teorema 3.** Não consultei errata, zbMATH ou MathSciNet para Crelle 430 (1992) nem citações posteriores que apontem erro no Teorema 3 ou no Lema 1; sem rede nesta etapa e fora do bundle. O que se sabe é só que o artigo foi publicado e arbitrado. Não sustenta nada além disso.
- **LACUNA L2 — Sárközy 1985 no original** (só relevante para o crédito de `η(1/2)`, não para a cadeia). Não lido; fonte: Sander §1 (`RC-T-291`).
- **LACUNA L3 — a composição como um todo** (passos 0–6 lidos em sequência) não passou por revisor distinto do executor; cada passo passou isoladamente (coluna "revisto"). Isso é o que a barra pede depois desta entrega.

**Fora da cadeia, e por isso não é caixa-preta nem lacuna:** Proposição B (média sobre `n`, `RES-T-288` §4.2) — **não usada**; é superada por H1\* pontual. Mathematika 39, Teorema 1 — só confere `η(1/2)` de `θ = 1/2` (§6, item 4), não é passo.

## 5. Efetividade

**`δ` não é efetivo.** Vem do `c = c(ε)` de Sander, que o autor declara existir e ser positivo, sem valor (§2, p. 2). A cota `|H(x)| ≪ N^(1/2 − c/32 + o(1)) + …` não dá, portanto, **nenhuma** taxa de convergência numérica para `C(N) → C_inf`. O Teorema 3 é, nas escalas do projeto (`N ≤ 8·10^15`), **sem constante explícita e não testável**: o termo `x^(1/4)(ln x)^4` do segundo parcela, com constante `1`, `ε = 0` e `π(P) ≈ P/ln P`, só cai abaixo de `π(P)` para `ln x > 86,41` (`RES-T-298` §4; comando: `node research/tarefas/T-298/outbox/codigo/sander-discrepancia.js`; é propriedade de um modelo com constante `1`, `RC-T-298` achado 4). O Teorema A (passo 2) é `o(·)` via TNP: pode-se torná-lo efetivo com um TNP quantitativo, **não feito aqui**. Taxa empírica (não teorema): `RES-T-288` §6.3 mede resíduos `~ N^(−0,24)` para `r1` e `r2`.

## 6. Conferência peça a peça do enunciado (a cláusula 2 do critério de morte)

| item | forma fechada (nota/OP-981/lab) | peça | diferença |
|---|---|---|---|
| 1. quantidade | `C(N) = N^(−1/2) Σ_{p≤√N} v_p ln p` (lab `l.20`: "`ln(bloco ruidoso) = Σ_{p≤√(mn)} v_p ln p ~ C√(mn)`") | `RES-T-288` §2 (mesma), §3 (`S_i`) | nenhuma |
| 2. normalização | divisão por `√N`, com `N = m n` | Teorema A: `S_2 = c_2 N^(1/2) + o`; Sander: `H(x)` com `p ≤ ⌊√N⌋` | nenhuma; `p ≤ √N` e `p ≤ ⌊√N⌋` coincidem para primos |
| 3. faixa de `θ` | racionais fixos, soma 1, `k ≥ 2`; a tarefa diz `(0,1]` | Teorema A: `0 < θ ≤ 1` (Lema M), `Σ=1`; Sander: `x` inteiro `≥ θ_0 N`, `θ_0 = min θ_j > 0` | **`θ = 1` não entra** na prática: com `k ≥ 2` e todos `> 0`, `θ_j < 1`. `θ_j = 0` fica excluído (o enunciado de OP-981 não o admite); se algum `θ_j` fosse 0, o `x_j = 0` contribuiria `0` e o caso se reduziria a `k−1` partes |
| 4. `θ_j N` inteiro | exigido (OP-981: "`N!/∏(θ_j N)!`") | `x_j = θ_j N` inteiro em todas as peças; Teorema A usa `x_j` só por `⌊x_j/q⌋ = ⌊θ_j N/q⌋` | nenhuma; `N` percorre `Mℤ`, não todo `ℕ` |
| 5. só multinomial | a forma é para multinomiais (inclui binomial `k = 2` e central `k` partes iguais) | todas as peças tratam multinomial geral | **`C-091` não é só multinomial**: a quantidade de `C-091` é `ln A_n/√(2n)` com `A_n` fator da "fatoração bipartida" de `C(2n,n)`; o dossiê declara "reconciliado com P-007 (mesma quantidade)" (legado), mas **esta prova não demonstra essa identidade de quantidades**; só dá o valor `1,1048986` para `θ = (1/2,1/2)`. Fora do escopo. |
| 6. tipo de limite | `C(N) → C_inf` quando `N → ∞` | Teorema A: `o(N^(1/i))`; Sander: `O(N^(1/2−δ))` | o `δ` é não efetivo (§5); `N → ∞` em `Mℤ`, não uniforme em `θ` |
| 7. valor numérico da âncora | `θ = 1/2`: `1/2 + η(1/2) = 1,1048986` | `c_2(1/2) = −ζ(1/2)(√2−1) = η(1/2) = 0,6048986434` | `RES-T-288` §6.1 e `tabelas/verificar-cadeia.saida.txt` (`lim = 1,10490`) |

**Item 4 (`η(1/2)` e Sander/Sárközy).** O passo 2 da cadeia dá `c_2(1/2) = η(1/2)` por Teorema A, que independe de Sander. Mathematika 39, Teorema 1 (`a = 2`, `d = 0`) dá `ln(maior quadrado de C(N,N/2)) ≈ η(1/2)√N` (`N = 2n`; conferido por `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`: `0.6048986434`, diferença `−1.1e−16`). É **coincidência de valor com a mesma constante**, não etapa da prova: o "maior quadrado" e o `S_2` são quantidades diferentes. Crédito: Sárközy 1985 (via Sander) é a fonte publicada da parcela `η(1/2)` de `θ = 1/2`. **O `1/2` do termo `(k−1)/2` não consta nos Teoremas 1 e 2 de Sander** (`[LIDO — pp. 1–4]`, `RC-T-298` §1). Aqui ele sai do passo 4 e do passo 5.

## 7. Precedência

Registrada em `RES-T-291`, `RC-T-291` e `RES-T-298`: o critério de morte "constante já publicada" foi cumprido **só** para a parcela `η(1/2)` de `θ = 1/2` (Sárközy 1985, via Sander). Para o `1/2`, a soma e a forma geral com `Σ√θ_j`, **não foi achada** fonte nas buscas feitas, com profundidade parcial e Sárközy 1985, Granville–Ramaré 1996, Broughan 2002, Ma–Wu, Sander J. Number Theory 46 (multinomiais, condicional a Artin, só snippet) **não lidos**. Isso **não** é "inédito" e `originalidade` fica `nao_avaliada`: só decisão humana a altera.

## 8. Origem dos números e comandos

- Verificação algébrica (não é prova): `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js > research/tarefas/T-299/outbox/tabelas/verificar-cadeia.saida.txt`. Motor: Node do ambiente, sem dependências. Ground truth na saída: `π(10^5) = 9592`, `π(10^6) = 78498` (OK), `ζ(1/2) = −1,4603545088096` contra `−1,4603545088095868` tabelado (OK). Exercita: crivo, `ζ`, `v_p` por `g` contra Legendre, a identidade `g(N/p)` em `ψ` e a soma de Abel. **Não exercita** nada de Sander, nem o Teorema A, nem a cota de `H`. `estado_execucao: passou`, `0` falhas de identidade em `12` casos (`4` `θ` × `N ≈ 10^8, 10^10, 10^12`). Digests (sha256, convenção LF nas fontes): código `ced98bc43cc74919a5a045b2f78d08a7544621215e545a155d6cdc9127a6637a` (conferido por `sha256sum` dos arquivos do disco, que não contêm CR; a saída gerada às 2026-11-24).
- Os valores de `r1 = S_1/√N − (k−1)/2` e `r2 = S_2/√N − c_2` e `C/lim − 1` na saída são informativos, **sem critério**; reproduzem os erros da nota de entrada (`2,96 %` em `θ = 1/2`, `N = 10^8`; `1,74 %` para `1:2:4`).
- Leituras de Sander: imagem das páginas (`pdftoppm -r 110`), por mim, em 2026-11-24: Crelle 430 pp. 2, 14, 15, 16. Isto é **leitura**, não comando (AGENTS §2.10).

## research/tarefas/T-299/outbox/evidencia.md

---
id: EVD-RASCUNHO-T-299
tipo_documento: evidencia.dossie
estado_documental: rascunho
autoria: Guilherme Farias Lima
alvo: "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: apoiado
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - referencia_primaria
  - evidencia_computacional
relacoes:
  apoia:
    - "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Rascunho de dossiê — forma fechada do ruído de Kummer de P-007

> **Rascunho de proposta, não é dossiê criado.** Nenhum claim existe para esta forma: o campo `alvo` não tem ID, porque não existe rito documentado para criar claim nativo (ver `propostas.md`, achado 1), e este agente não inventa o rito nem escolhe ID. Nada foi escrito em `research/evidencias/`. Se a barra de `AGENTS.md` §2.5 for cumprida, quem cria o claim é o `revisor-integrador`.

## Enunciado-alvo

Sejam `k ≥ 2` e `θ_1, …, θ_k` racionais em `(0,1)` com `Σ θ_j = 1`; seja `M` o menor inteiro positivo com `Mθ_j ∈ ℤ` para todo `j`; para `N ∈ Mℤ_{>0}` seja `x_j = θ_j N` e

`C(N) := N^(−1/2) · Σ_{p ≤ √N, p primo} v_p( N! / (x_1! ⋯ x_k!) ) · ln p`.

Então, quando `N → ∞` em `Mℤ`,

`C(N) → (k−1)/2 − ζ(1/2) · ( Σ_j √θ_j − 1 )`.

Condicional a: (a) Sander, J. reine angew. Math. 430 (1992), Teorema 3, **tomado como publicado** e com a uniformidade em `σ` **lida da prova** (não enunciada); (b) o teorema dos números primos e os resultados de livro-texto nomeados em `prova.md` §4. O `δ` do erro do passo 1 é **não efetivo**: o enunciado é um limite, sem taxa.

## Escopo

`θ_j` racionais fixos; `N` múltiplo de `M`; limite, sem taxa efetiva. Não cobre `θ_j` irracional, nem a identidade de quantidades com a de `C-091` (`ln A_n/√(2n)`), nem qualquer afirmação de originalidade. Casos particulares: `k = 2`, `θ = (1/2,1/2)` dá `1/2 + η(1/2) = 1,1048986`; central com `k` partes iguais dá `(k−1)/2 − ζ(1/2)(√k − 1)`.

## Evidências

1. **Demonstração (rascunho, com caixas-pretas):** `research/tarefas/T-299/outbox/prova.md`, cadeia de 7 passos, cada um com fonte. Peças: Teorema A, redução e Cor. A1/A2 (`RES-T-288` §3–4, parecer `RC-T-288`); H1\* (Sander Teorema 3, `RES-T-298` §5, parecer `RC-T-298`, com as três correções: `c = c(ε)`, `(4+J)γ + c ≤ 1/6`, borda `σ > 1 − 4Δ` por monotonia).
2. **Fonte primária lida:** Sander, Crelle 430, pp. 2, 14, 15, 16 `[LIDO — pela imagem; sha256 d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6]`; leitura de `RES-T-298` (pp. 1–16) e de `RC-T-298` (pp. 2, 13–16).
3. **Conferência algébrica exata** dos passos 0, 4 e do Abel do passo 5: `outbox/codigo/verificar-cadeia.js` (0 falhas em 12 casos). Não exercita Sander nem o Teorema A.
4. **Conferência numérica da forma** (herdada, não refeita): `RES-T-288` §6, 18 casos, 7 escalas, `N` de `10^8` a `7,9·10^15`; com a previsão corrigida (limite mais parcelas `i ≥ 3`), `|C/pred − 1| ≤ 0,29 %` em `N ≥ 10^13` e `≤ 0,05 %` em `N ≈ 7,9·10^15`; o limite sozinho erra `0,10 %` em `N ≈ 7,9·10^15`. O parecer `RC-T-288` reproduziu com contador independente (soma de dígitos de Kummer, `ζ` por Borwein) 6 casos novos dentro do critério.

## Controles e ground truth

`verificar-cadeia.js`: `π(10^5) = 9592`, `π(10^6) = 78498`, `ζ(1/2)` conferidos na saída (OK). O ancoramento exercita crivo, `ζ` e `v_p`; **não** valida a cota de Sander nem o Teorema A (OP-447). Controle nulo da distribuição de `{N/p}`: `RES-T-288` §4.4 (TV dos primos a `|z| ≤ 1,8` do sorteio, compatível, não prova nada).

## Resultado esperado e obtido

Esperado: cadeia sem passo sem fonte e enunciados das peças iguais ao da forma. Obtido: a cadeia fecha; as diferenças de enunciado (`θ = 1` inexistente com `k ≥ 2`; `N` só em `Mℤ`; `C-091` não demonstrada como mesma quantidade; `δ` não efetivo) estão listadas em `prova.md` §6. `estado_execucao` da verificação algébrica: `passou`; critério de morte da tarefa: **não disparou**.

## Classificação proposta (justificada contra `research/taxonomia/`)

| eixo | proposta | justificativa |
|---|---|---|
| `tipo_enunciado` | `afirmacao_condicional` | "conclusão dependente de hipóteses nomeadas" (`enunciados.md`): depende de um teorema publicado tomado como caixa-preta, com uniformidade lida. `teorema` exige rastreabilidade a `formal.prova` completa, que não há (`prova.md` é `formal.rascunho_demonstracao`). Se a barra promover a prova, a reclassificação é do revisor |
| `estado_epistemico` | `apoiado` | há dedução e conferência numérica, mas sem o parecer da composição; `confirmado_no_escopo` exige escopo explícito e rigor compatível, e a barra não foi cumprida |
| `rigor` | `R2` | "sinal substancial, ainda sem validação completa" (`estados.md`): a cadeia está completa mas a composição não foi revista, `δ` não é efetivo e há dependência de leitura. R3/R4 exigem validação completa/independente |
| `modo_sustentacao` | `argumento_teorico`, `referencia_primaria`, `evidencia_computacional` | `demonstracao_formal` e a relação `demonstra` ficam proibidas até existir `formal.prova` completa (`relacoes.md`); Sander é fonte primária; a conferência algébrica e numérica é computacional |
| `originalidade` | `nao_avaliada` | só decisão humana após busca; o `1/2` e a forma geral não foram achados, mas isso é "zero hits", não ausência (`RES-T-291`) |

## Limitações

- Caixas-pretas: Lemas 1–8 e Teorema 2 de Sander via Karatsuba [8] (e Titchmarsh, Vaughan, Davenport); Mathematika 39, Lema 1; PNT, Chebyshev, fórmula de `ζ`, Legendre, Abel (`prova.md` §4).
- Dependência de leitura: uniformidade em `σ` do `O(·)` do Teorema 3.
- LACUNAS: L1 errata/revisão do Teorema 3 não consultadas; L2 Sárközy 1985 não lido; L3 composição sem revisão independente.
- `δ` e `c` não explícitos; nenhuma taxa. O Teorema 3 é sem constante explícita e não testável em `N ≤ 8·10^15`.
- `θ_j` irracional e identidade com `C-091` fora de escopo.
- Autoria: forma e hipótese de Guilherme Farias Lima; crédito externo a Sander (H1\*) e a Sárközy (parcela `η(1/2)`, via Sander).

## Proveniência e reprodução

- `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js > research/tarefas/T-299/outbox/tabelas/verificar-cadeia.saida.txt`. Node do ambiente, `estado_execucao: passou`. sha256 (LF) do código `ced98bc43cc74919a5a045b2f78d08a7544621215e545a155d6cdc9127a6637a`; da saída `f0f5896a37b7a3241dd6ce768360300119f5c4237817a0613ee515e80a4c7c33`.
- Comandos herdados: `node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js` (sha256 do código `8d0a75ae…`, `RES-T-288` §10) e `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`.
- PDFs de Sander (fonte aberta, Hannover): `c430.pdf` sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`; `m39.pdf` sha256 `c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8`; conferidos por `sha256sum`. Nenhum paywall contornado.
- `tarefa_id: T-299`; autor de execução `cientista-t299`.

## research/tarefas/T-299/outbox/codigo/verificar-cadeia.js

// research-meta
// id: research.tarefas.T-299.verificar-cadeia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
"use strict";
function principal() {
// Verificacao ALGEBRICA da cadeia da prova (nao e prova; so confere a transcricao dos passos):
//  (P1) v_p = soma_i g(N/p^i), g(u)=floor(u)-soma floor(theta_j u), contra Legendre direto (BigInt-free, N<2^53).
//  (P2) p*g(N/p) = p(k-1)/2 + soma_j p*psi(x_j/p) - p*psi(N/p)  (identidade exata, inteiros escalados por 2p).
//  (P3) Abel: soma_p ln p psi(x/p) = S(P) ln P - int_2^P S(t)/t dt  (exata, S constante por partes entre primos).
//  (P4) decomposicao C(N)=S1/sqrtN+S2/sqrtN+S3/sqrtN e residuos r1=S1/sqrtN-(k-1)/2, r2=S2/sqrtN-c2.
// Ground truth: pi(1e6)=78498, pi(1e5)=9592, zeta(1/2)=-1.4603545088095868 (tabelado; Borwein recomputado).
const GT = { pi1e5: 9592, pi1e6: 78498, zeta12: -1.4603545088095868 };
const LIM = 1000100;
const sv = new Uint8Array(LIM + 1); const primes = [];
for (let i = 2; i <= LIM; i++) { if (!sv[i]) { primes.push(i); for (let j = i * i; j <= LIM; j += i) sv[j] = 1; } }
const piAt = (x) => { let c = 0; for (const p of primes) { if (p > x) break; c++; } return c; };
function zetaHalf() { // eta por Borwein n=30, zeta = eta/(1-2^(1-s))
  const n = 30, s = 0.5;
  const fact = (m) => { let r = 1; for (let a = 2; a <= m; a++) r *= a; return r; };
  const dk = []; for (let k = 0; k <= n; k++) { let sum = 0; for (let i = 0; i <= k; i++) sum += fact(n + i - 1) * Math.pow(4, i) / (fact(n - i) * fact(2 * i)); dk.push(n * sum); }
  let sm = 0; for (let k = 0; k < n; k++) sm += ((k % 2 ? 1 : -1) * (dk[k] - dk[n])) / Math.pow(k + 1, s);
  const eta = sm / dk[n]; return eta / (1 - Math.pow(2, 1 - s));
}
const Z = zetaHalf();
console.log(`GT pi(1e5)=${piAt(1e5)} (esperado ${GT.pi1e5}) ${piAt(1e5) === GT.pi1e5 ? "OK" : "FALHA"}`);
console.log(`GT pi(1e6)=${piAt(1e6)} (esperado ${GT.pi1e6}) ${piAt(1e6) === GT.pi1e6 ? "OK" : "FALHA"}`);
console.log(`GT zeta(1/2)=${Z.toFixed(13)} (tabelado ${GT.zeta12}) ${Math.abs(Z - GT.zeta12) < 1e-9 ? "OK" : "FALHA"}`);
if (piAt(1e6) !== GT.pi1e6 || Math.abs(Z - GT.zeta12) > 1e-9) { console.log("GROUND TRUTH FALHOU: nenhum resultado vale"); process.exit(1); }
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const cases = [["binom 1:1", [1, 1]], ["binom 2:3", [2, 3]], ["central k=3", [1, 1, 1]], ["multinomial 1:2:4", [1, 2, 4]]];
const Ns = [1e8, 1e10, 1e12];
let falhas = 0;
console.log("caso | N | k | P1 falhas | P2 falhas | P3 max|dif| | r1=S1/sqrtN-(k-1)/2 | r2=S2/sqrtN-c2 | C(N) | lim | C/lim-1");
for (const [name, w] of cases) {
  const W = w.reduce((a, b) => a + b, 0), k = w.length;
  const c2 = -Z * (w.reduce((a, b) => a + Math.sqrt(b / W), 0) - 1), lim = (k - 1) / 2 + c2;
  for (const N0 of Ns) {
    const m = W; const N = Math.floor(N0 / m) * m; const x = w.map((a) => a / W * N); // inteiros exatos
    if (!x.every(Number.isInteger) || x.reduce((a, b) => a + b, 0) !== N) throw new Error("x_j nao inteiro");
    const sq = Math.sqrt(N); let f1 = 0, f2 = 0, S1 = 0, S2 = 0, S3 = 0, tot = 0;
    const g = (q) => Math.floor(N / q) - x.reduce((a, xj) => a + Math.floor(xj / q), 0);
    // P3: acumula S(t) com psi(x/p) para x = N e x = x_1
    const xs = [N, x[0]]; const S = xs.map(() => 0), absum = xs.map(() => 0), intgr = xs.map(() => 0); let prev = 2;
    let SlnP = [0, 0], direct = [0, 0];
    for (const p of primes) {
      if (p * p > N) break;
      // P1
      let vL = 0; for (let q = p; q <= N; q *= p) vL += Math.floor(N / q) - x.reduce((a, xj) => a + Math.floor(xj / q), 0);
      let vG = 0, q = p; for (let i = 1; q <= N; i++, q *= p) { const gv = g(q); vG += gv; if (i === 1) S1 += Math.log(p) * gv; else if (i === 2) S2 += Math.log(p) * gv; else S3 += Math.log(p) * gv; }
      if (vL !== vG) f1++;
      tot += vG * Math.log(p);
      // P2: 2p*g = p(k-1) + sum_j (2 (x_j mod p) - p) - (2 (N mod p) - p)
      const lhs = 2 * p * g(p), rhs = p * (k - 1) + x.reduce((a, xj) => a + (2 * (xj % p) - p), 0) - (2 * (N % p) - p);
      if (lhs !== rhs) f2++;
      // P3
      xs.forEach((xx, ii) => { const psi = (xx % p) / p - 0.5; intgr[ii] += S[ii] * Math.log(p / prev); S[ii] += psi; direct[ii] += Math.log(p) * psi; });
      prev = p;
    }
    const P = Math.floor(sq); let maxd = 0;
    xs.forEach((xx, ii) => { const integral = intgr[ii] + S[ii] * Math.log(P / prev); const abel = S[ii] * Math.log(P) - integral; maxd = Math.max(maxd, Math.abs(abel - direct[ii])); });
    falhas += f1 + f2 + (maxd > 1e-6 ? 1 : 0);
    const C = tot / sq;
    console.log(`${name} | ${N} | ${k} | ${f1} | ${f2} | ${maxd.toExponential(2)} | ${(S1 / sq - (k - 1) / 2).toExponential(3)} | ${(S2 / sq - c2).toExponential(3)} | ${C.toFixed(5)} | ${lim.toFixed(5)} | ${(C / lim - 1).toExponential(2)}`);
  }
}
console.log(`estado_execucao: ${falhas === 0 ? "passou" : "falhou"} (falhas de identidade: ${falhas}; r1,r2,C/lim sao informativos, nao criterio)`);
}
module.exports = { principal };
if (require.main === module) principal();

## research/tarefas/T-299/outbox/tabelas/verificar-cadeia.saida.txt

GT pi(1e5)=9592 (esperado 9592) OK
GT pi(1e6)=78498 (esperado 78498) OK
GT zeta(1/2)=-1.4603545088096 (tabelado -1.4603545088095868) OK
caso | N | k | P1 falhas | P2 falhas | P3 max|dif| | r1=S1/sqrtN-(k-1)/2 | r2=S2/sqrtN-c2 | C(N) | lim | C/lim-1
binom 1:1 | 100000000 | 2 | 0 | 0 | 1.28e-13 | 3.291e-3 | -7.671e-3 | 1.13760 | 1.10490 | 2.96e-2
binom 1:1 | 10000000000 | 2 | 0 | 0 | 2.27e-13 | 8.313e-3 | 7.516e-5 | 1.12798 | 1.10490 | 2.09e-2
binom 1:1 | 1000000000000 | 2 | 0 | 0 | 2.41e-11 | -9.423e-4 | -8.038e-4 | 1.10968 | 1.10490 | 4.32e-3
binom 2:3 | 100000000 | 2 | 0 | 0 | 1.28e-13 | -2.421e-2 | -8.926e-3 | 1.09874 | 1.09444 | 3.93e-3
binom 2:3 | 10000000000 | 2 | 0 | 0 | 5.86e-13 | 5.168e-5 | 3.840e-4 | 1.10962 | 1.09444 | 1.39e-2
binom 2:3 | 1000000000000 | 2 | 0 | 0 | 2.41e-11 | 2.273e-3 | -1.036e-3 | 1.10197 | 1.09444 | 6.88e-3
central k=3 | 99999999 | 3 | 0 | 0 | 4.26e-14 | 3.775e-3 | -3.921e-3 | 2.13553 | 2.06905 | 3.21e-2
central k=3 | 9999999999 | 3 | 0 | 0 | 3.30e-12 | -9.792e-3 | -6.862e-3 | 2.07925 | 2.06905 | 4.93e-3
central k=3 | 999999999999 | 3 | 0 | 0 | 2.00e-11 | -2.242e-3 | -7.385e-4 | 2.07782 | 2.06905 | 4.24e-3
multinomial 1:2:4 | 99999998 | 3 | 0 | 0 | 8.53e-14 | -1.763e-2 | -1.092e-2 | 2.01054 | 1.97612 | 1.74e-2
multinomial 1:2:4 | 9999999996 | 3 | 0 | 0 | 2.39e-12 | 6.457e-3 | -4.764e-3 | 2.00338 | 1.97612 | 1.38e-2
multinomial 1:2:4 | 999999999999 | 3 | 0 | 0 | 3.31e-11 | 1.231e-3 | -8.097e-5 | 1.98843 | 1.97612 | 6.23e-3
estado_execucao: passou (falhas de identidade: 0; r1,r2,C/lim sao informativos, nao criterio)

## research/revisoes/RC-T-299-a-cadeia-compoe-e-a-forma-fechada-sai-de-sander-teorema-3-ma.md

---
id: RC-T-299
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-299
ator: critico-t299
severidade: menor
estado: aberta
origem: T-299
criado_em: 2026-11-24T15:40:47-03:00
atualizado_em: 2026-11-24T16:20:00-03:00
---

# RC-T-299 — A cadeia compoe e a forma fechada sai de Sander Teorema 3 mais Teorema A; seis menores, nenhum bloqueante

## Contrato e execução

Prometido (`tarefa.md`, `RES-T-299`): (i) enunciado exato copiado de `RES-T-288` e da nota; (ii) `prova.md` com cada passo ligado a fonte; (iii) `evidencia.md` rascunho com classificação justificada contra a taxonomia, `originalidade: nao_avaliada`; (iv) lista exata de caixas-pretas; (v) créditos. Critério de morte: passo sem fonte além das caixas-pretas, ou enunciado das peças diferente do da forma. Estado declarado: `passou`, R2, `afirmacao_condicional` / `apoiado`.

**Profundidade da minha leitura (AGENTS §2.11).** `[LIDO — Crelle 430, pp. 2, 13, 14, 15, 16, pela imagem (PNG já extraídos no scratchpad, PDF conferido)]`: definição de `A(X,Y)` e convenção de constantes (p. 2), Teorema 2 com a prova de soma parcial (p. 13), (31)–(32) e Teorema 3 (p. 14), (33)–(36) (p. 15), escolha de `Δ` e (37)–(38) (p. 16). Lemas 1–8 (pp. 3–12), Karatsuba [8], Mathematika 39 **não lidos por mim**: ficam caixa-preta, como na entrega. `sha256sum` do PDF: `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`, igual ao da tarefa.

**Comandos que rodei** (Node v26.7.0; GNU grep 3.0; git 2.47.1.windows.2; nenhum `grep` com `-i` e `-F` juntos):

- `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js > /tmp/vc.txt`; `diff` após `tr -d '\r'` contra `tabelas/verificar-cadeia.saida.txt`: **idêntico**. `sha256sum`: código `ced98bc4…a6637a`, saída `f0f5896a…c7c33`, iguais aos declarados em `prova.md` §8 e `evidencia.md`. Ground truth na saída: `π(1e5)=9592`, `π(1e6)=78498`, `ζ(1/2)` OK; 12 casos, falhas de identidade `0`.
- Varredura dos pareceres bloqueantes abertos (condição 2 da barra): `ls research/revisoes/*.md | grep -v '\.log\.md'` = **376** pareceres; `grep -l -E "^estado: aberta"` = **239**; destes, `grep -l -E "^severidade: bloqueante"` = **25**; `grep -l -E "alvo_entidade: (T-299|T-288|T-298|T-291|OP-981|C-091)"` sobre os 376 acha só `RC-T-288`, `RC-T-291`, `RC-T-298`, os três `maior`. **Nenhum bloqueante aberto contra a cadeia.** Motor GNU grep 3.0; denominador 376; controle positivo: o mesmo `grep -l "Sander"` sobre os 376 reencontra `RC-T-291` e `RC-T-298` (e dois antigos sem relação).
- Pergunta 10: li `bundle/prova-contexto.md` (Exclusões). Exclui `T-289`, `T-290`, `T-292` a `T-297` (rotas independentes de `H1*` com expoente explícito: LWY, média quadratica), demais pareceres, `avaliacoes/`. Varredura `grep -l -E "Sander" tarefas/T-29[0-7]/outbox/*.md tarefas/T-289/outbox/*.md`: **zero** acertos (nenhuma tentativa prévia de cobrir `H1*` com Sander dentro das exclusões); `grep -l -E "Sander" revisoes/*.md` acha só `RC-T-291`, `RC-T-298`, `RC-T-092`, `RC-T-213`; os dois últimos sem relação. A exclusão não muda a conclusão; os pareceres `RC-T-292`/`-293`/`-295`/`-296` abertos são `maior`/`menor`, nenhum bloqueante.
- Ausência "não existe rito de claim nativo": `git ls-files research/governanca research/migracao/propriedade.md research/MANIFESTO.md research/ferramentas research/schemas research/taxonomia | wc -l` = **150**; `git grep -n -E "nativ[oa]s?\b" -- research/governanca research/migracao/propriedade.md research/MANIFESTO.md` = 14 acertos, **todos** `alternativ*` e `inativa` (uniq -c: 6+3+3+1+1), zero "nativo"; segunda varredura com outros termos (`claim novo|criar claim|novo claim|entidade nova|…`) acha só `revisor-integrador.md:301` ("não claim novo", seção de transferência) e `relacoes.md:34` (`substitui`), irrelevantes; nenhuma das ferramentas em `research/ferramentas` cria claim (`evidencia.js` é aferição de OP; `migrar.js`/`preparar-linhagem.js` promovem entidade legada). `ls research/evidencias/brain | grep -c '^C-'` = 76, `'^R-'` = 13, última `C-112`: confere com a entrega. A ausência **se sustenta**; ver achado 5 sobre a forma em que ela foi escrita.

**Conferência da álgebra da cadeia, passo a passo (leitura minha, sem comando salvo onde dito).**

- Passo 0/1. `⌊θ_j N/p^i⌋ = ⌊x_j/p^i⌋` exato porque `x_j = θ_j N` inteiro; `p ≤ √N` ⇒ `p² ≤ N`, logo `i = 2` entra para todo `p` do corte, e `i ≥ 3` tem `p ≤ N^(1/3)`. Decomposição `S_1 + S_2 + R_3` correta, sem dupla contagem.
- Passo 4 (`x = θ_j N` contra `x/p`). `g(N/p) = ⌊N/p⌋ − Σ⌊x_j/p⌋ = Σ{x_j/p} − {N/p}` usando `Σ x_j = N`; com `{t} = ψ(t) + 1/2`, o termo constante é `k/2 − 1/2 = (k−1)/2`, os `ψ(x_j/p)` entram com `+` e `ψ(N/p)` com `−`. Pesos `ln p` e soma `p ≤ √N` iguais em `S_1` e em `H`. Sinais certos: `S_1 = ((k−1)/2)ϑ(√N) + Σ_j H(x_j) − H(N)`. A conferência exata inteira de `2p·g(p)` (coluna "P2") é independente da álgebra e fecha.
- Passo 5 (faixa de Sander contra `H`). `J = 1`, `P = ⌊√N⌋ ≤ x` para `x ≥ θ_0 N`; `A(P,x) → 1/4` uniforme em `x ∈ [θ_0 N, N]`; `P^(3/2+ε)x^(−1/2) ≍ N^(1/4+ε/2)`; a faixa de `p` (`≤ √N`) é exatamente a de `D(σ;P,x)`. As quantidades coincidem. Com `J = 1` só ocorre `r = 1`, então `m_1` de sinal qualquer reduz-se a `h_1 ≥ 1` por conjugação (a condição `h = h_1 ≥ 1` de (2), p. 2, não obstrui).
- Passo 6. `Σ_j H(x_j) − H(N)` soma `k+1` termos `O(N^(1/2−δ))` com `k` fixo; `ϑ(√N)/√N → 1`; `S_2/√N → c_2`; `R_3/√N → 0`. A troca de limite com soma é só soma finita de termos `o(√N)`, sem permuta de limites. Eu refiz `c_2` à mão: com `u = 1/s²`, `∫_1^∞{θu}u^(−3/2)du = −2θ − 2ζ(1/2)√θ` (usa `ζ(s) = s/(s−1) − s∫{v}v^(−s−1)`); somando os `k` termos e subtraindo o de `θ = 1`, `½·[−2ζ(1/2)(Σ√θ_j − 1)] = −ζ(1/2)(Σ√θ_j − 1)`, o `c_2` declarado.

## Achados

**Nenhum bloqueante.** Seis menores; a conclusão qualitativa (limite, `δ > 0` não efetivo, condicional a Sander Teorema 3 lido como uniforme em `σ`) sobrevive.

1. **menor — o expoente `c/32` em `5d(iii)` não sai da justificativa dada.** A integral em questão é `∫_2^P t^(−cA(t,x)) dt`. Em `[√P, P]`, `A(t,x) ≥ A(√P,x) → 1/16`, logo `t^(−cA) ≤ t^(−c/16) ≤ (√P)^(−c/16) = P^(−c/32)`, e a integral vale `≪ P^(1−c/32+o(1)) = N^(1/2−c/64+o(1))`, não `P^(1−c/16)` nem `N^(1/2−c/32)` como `prova.md` §3 passo 5d(iii) escreve ("usa `A(·,x)` crescente e `A(√P,x) → 1/16`"). A confusão é entre a base `t` (que na faixa baixa é `√P`) e a base `P`; vem de `RES-T-298` §5 e passou por `RC-T-298` ("`≤ √P + P·P^(−cA(√P,x))`", em "O que não caiu", item Dedução, (iii)), onde o mesmo deslize está escrito; por isso a coluna "revisto" da `prova.md` não pode invocar `RC-T-298` como confirmação deste detalhe. Cota mais fina (cortar em `P^(1−η)`) daria `P^(1−c/4+o(1))`, que **implica** o `c/32` escrito, mas esse corte não está escrito. **Não toca a conclusão**: `δ > 0` não efetivo vale com qualquer das três constantes. **Menor conserto:** em 5d(iii) e na linha final, escrever só "`δ > 0` não efetivo" (ou `δ = c/64`, com a conta acima), e não repetir `c/32` em nota alguma.
2. **menor — a "Dependência de leitura" tem a base mais estreita do que escreve.** `prova.md` §4 diz que a uniformidade em `σ` "foi lida … por três atores independentes em três tempos (`RES-T-298`, `RC-T-298` e esta tarefa)". (a) `RES-T-298` e `RC-T-298` são execução e crítica da **mesma** tarefa e o segundo é a releitura do primeiro; `T-299` é o terceiro, mas o executor de `T-299` declara ler só as pp. 2, 14, 15, 16. (b) A uniformidade em `|m| ≤ Δ^(−2)` do **Teorema 2** (que limita `Σ_p e(x m/p)` com constantes só de `J`) está na **p. 13**, fora da lista `LIDO` do executor, e é ela que torna `R` de (36) independente de `A, B`. Eu li a p. 13 agora: Teorema 2 vale para todo `|h_i| ≤ H` com constantes só de `J` (convenção da p. 2), e o `H^2` da cota é o `Δ^(−4)` de (36). Confere, então o passo sustenta-se; mas a frase "três atores independentes" deve ser lida como "dois atores (execução, crítica) mais a releitura do executor de `T-299`", com a p. 13 só por `RC-T-298` até este parecer. **Menor conserto:** trocar "três atores independentes" por "`RC-T-298` (p. 13–16), o executor de `T-299` (pp. 14–16) e `RC-T-299` (pp. 2, 13–16)", e listar a p. 13 em 5c.
3. **menor — a coluna P1 do script não verifica o que a tabela diz.** `prova.md` §3 passo 0 diz "contagem `v_p` por `g` = Legendre direto: **0 falhas** em 12 casos". Em `verificar-cadeia.js`, `vL` soma `⌊N/q⌋ − Σ⌊x_j/q⌋` sobre `q = p^i`, e `vG` soma `g(q) = ⌊N/q⌋ − Σ⌊x_j/q⌋` sobre os mesmos `q`: **a mesma expressão, termo a termo**. A comparação é uma identidade de reescrita e não pode falhar; "0 falhas" não é medição de nada. O passo 0 é Legendre de livro-texto (já declarado assim) e `RC-T-288` conferiu `v_p` por contador independente (dígitos de Kummer) em 6 casos; **P2 e P3 do script são verificações genuínas** (representações diferentes: `g(p)` contra restos `x mod p`; soma direta contra Abel), e eu os reproduzi. **Menor conserto:** em §3 passo 0, §8 e `evidencia.md` item 3, dizer que P1 reescreve a mesma soma (verificação de transcrição, não de Legendre) e citar `RC-T-288` para o contador independente.
4. **menor — a pendência da varredura de bloqueantes foi prometida e não declarada.** `bundle/prova-contexto.md` (Exclusões, linha de `research/revisoes/`) diz "Parecer bloqueante aberto contra a entidade não foi varrido por comando: **pendência a declarar em `resultado.md`**". `grep -n "bloqueante" outbox/{resultado,prova,evidencia,propostas}.md` devolve **zero** linhas, então a condição 2 da barra (§2.5) fica sem declaração na entrega. Eu fiz a varredura (acima): nenhum bloqueante aberto contra `T-288`, `T-291`, `T-298`, `T-299`, `OP-981`, `C-091`. **Menor conserto:** `evidencia.md` (Limitações ou Proveniência) registrar a varredura com motor, denominador e controle, ou citar este parecer.
5. **menor — rótulos e a afirmação de ausência sem denominador.** (a) A classificação proposta **confere** com `taxonomia/enunciados.md` (`afirmacao_condicional` existe; `teorema` exige `formal.prova`, que não há), `estados.md` (`apoiado`, `R2` por "sinal substancial, sem validação completa", `originalidade: nao_avaliada`) e `relacoes.md` (`demonstracao_formal`/`demonstra` proibidos sem `formal.prova` completa; `argumento_teorico`, `referencia_primaria`, `evidencia_computacional` existem). `limite` ("assintótica ou de convergência") também seria válido e descreve melhor o enunciado; `afirmacao_condicional` descreve melhor a dependência de Sander. Escolha de gosto, não achado. (b) **Incoerência interna:** `prova.md` traz `tipo_enunciado: teorema` no front matter, e `evidencia.md` rejeita `teorema` pelo motivo acima. `teorema` num `formal.rascunho_demonstracao` contradiz `enunciados.md` ("`teorema` … exigem rastreabilidade para `formal.prova`"). (c) O dossiê não traz a versão do Node ("Node do ambiente"), que `evidencia.schema.md` exige em "ambiente"; eu rodei em v26.7.0. (d) A ausência "não existe rito nativo" em `propostas.md` dá o comando e a versão do `git` e um controle positivo (`alternativ*`), mas **não** o denominador (arquivos varridos) e o controle é de outra classe de token (`nativ` casa em "alternativo", que não prova que um rito *chamado diferente* seria visto). Eu repeti com denominador 150 e segunda família de termos (acima): **a ausência se sustenta**. **Menor conserto:** (b) trocar `tipo_enunciado: teorema` por `afirmacao_condicional` em `prova.md`; (c) acrescentar `Node v26.7.0`; (d) acrescentar o denominador na proposta 1.
6. **menor — o que a barra §2.5 ainda exige, para o registro.** Condição 1 (artefato regenerável): cumprida (script + comando + saída reproduzidos acima; prova formal sob caixa-preta declarada). Condição 2: cumprida pela minha varredura (achado 4). Condição 3 (parecer de mérito): **este parecer**, que não derrubou a cadeia. Condição 4 (conformidade): é do `revisor-integrador`, ator distinto do executor `cientista-t299` e deste crítico. O que **não** passa a barra por esta entrega e não é reivindicado: originalidade (`nao_avaliada`), efetividade de `δ`, `θ` irracional, identidade de quantidades com `C-091` (`prova.md` §6 item 5, que a entrega declara não demonstrada). A entrega **não** afirma nada disso, e cada limite aparece na §6 e em `evidencia.md` "Limitações". Não há excesso de conclusão.

## Explicação rival

A mais barata para "`C(N) → (k−1)/2 − ζ(1/2)(Σ√θ_j − 1)` está provada": **a cadeia fecha só porque Sander Teorema 3 é lido como uniforme em `σ`, e a leitura mora na prova e não no enunciado.** Excluída em duas camadas. (a) Reli (31)–(38) e o Teorema 2 (pp. 13–16): `σ` só entra em `A_j, B_j` no termo principal `Π(B_j − A_j + Δ)`; os coeficientes `a_{m,j}` de (31)–(32) obedecem `≪ 1/(m²Δ)` sem `A, B`; o termo `R` vem de `Σ_p e(x·m/p)` limitado pelo Teorema 2 com constantes só de `J`; a borda `B − A ≤ 1 − 4Δ` de (31) aplicada a `(A−Δ, B+Δ)` cai por monotonia em `J = 1`. (b) **A forma não depende só de Sander**: o valor `1,1048986` de `θ = 1/2` coincide com `C-091`, e `RES-T-288` §6 mede 18 casos até `N ≈ 7,9e15` com `|C/pred − 1| ≤ 0,29 %` em `N ≥ 1e13`; `RC-T-288` reproduziu 6 casos novos com contador independente. Uma hipótese diferente (por exemplo, `S_1/√N → (k−1)/2` falsa) daria resíduo sistemático em `r1`, e `r1` oscila em torno de zero na saída de `verificar-cadeia.js` (`±1e-2` a `±1e-3`, com sinais mistos em `θ = 1:1`, `2:3`, `1:2:4`). Isso é consistência, não prova de `H1*`. Outra rival: "o `1/2` vem só de convenção de `ψ(0)`": excluída, o `(k−1)/2` sai da identidade `Σ_j{x_j/p} − {N/p}` e a convenção só mexe em `½ ln x`.

## O que não caiu

- **Composição dos enunciados.** Quantidade (`C(N) = N^(−1/2) Σ_{p≤√N} v_p ln p`), faixa de `p`, pesos `ln p`, sinais dos `k+1` termos de `H`, `(k−1)/2` vindo de `{t} = ψ + 1/2`, parcelas `i ≥ 3` (`O(N^(1/3) ln N)`), e a soma finita de `o(√N)`: refeitos acima e coerentes. `c_2` refeito à mão com Mellin: confere. O critério de morte da tarefa **não disparou**, à letra.
- **Escopo contra `C-091`.** A entrega separa corretamente: o enunciado é de multinomial com `θ_j N` inteiro; `k = 2`, `θ = (1/2,1/2)` dá o valor numérico de `C-091`; a identidade de quantidades `ln A_n/√(2n)` contra `C(N)` fica **fora de escopo e declarada** (`prova.md` §6 item 5; `evidencia.md` Escopo). Isso é o que `OP-981` pede (hipótese multinomial) e o que `lab.md` linha 20 define (`binom(mn, rn)`, `θ = r/m`, `p ≤ √(mn)`).
- **Enunciado de Sander (p. 14) e `A(X,Y)` (p. 2):** conferem com a entrega, `[LIDO — pp. 2, 14 pela imagem]`: `D(σ)` com `<`, `2 ≤ P ≤ x^(1/J)`, sem classe sobre `x`, erro `O((P^(1−cA(P,x)) + P^((J+2)/2+ε)x^(−1/2))(log x)^(4J))`, `A(X,Y) = (log X/log Y)²`.
- **Correções de `RC-T-298` incorporadas em 5b e 5c:** `c = c(ε)`, `(4+J)γ + c ≤ 1/6`, borda `σ > 1 − 4Δ`. Conferi (36) na p. 15: os três termos de fato trazem `Δ^(−J)` e `P^(5/6)Δ^(−4)` é o terceiro. Observação lateral (não é achado): "`Δπ(P) ≤ P^(1−γA)` já dentro do erro" exige trocar `c` por `min(c, γ)`, o que só enfraquece e não muda `δ > 0`.
- **Numérico.** `verificar-cadeia.js` reproduz bit a bit; P2 e P3 são verificações reais; os números de `r1, r2, C/lim − 1` vêm do script e coincidem com a nota de entrada (`2,96 %` em `θ = 1/2`, `N = 1e8`).
- **Honestidade dos limites.** `δ` não efetivo, caixas-pretas, L1–L3, `originalidade` não avaliada, ausência de rito nativo (confirmada) e a declaração de que `PASSOU` não é teorema: tudo declarado.
- **Gate de tautologia (§3 do papel).** A forma depende de `θ` por `Σ√θ_j`, que não é polinômio na variável de escala `N`; `p` não é variável livre da fórmula, e a medição é a limites distintos (`N = 1e8` a `7,9e15` em `RES-T-288`). Não se aplica de modo que mude a avaliação.

## Oportunidades

- Propostas do executor, decididas por mim em `propor.js confirmar --aceitar 1,4`: **1** (rito de claim nativo ausente) **aceita como registro**: nasce do resultado, é medida (acima) e é o que impede a promoção desta cadeia; criada como `OP-1001` (`papel_alvo: planejador`; a decisão de desenho é do dono/arquiteto). **4** (relação `C-091` ↔ `C(N)` não demonstrada) **aceita como pesquisa**: nasce de `prova.md` §6 item 5; criada como `OP-1000`; `OP-982` trata do defeito do `½` em `C-091`, não da identidade de quantidades. **2** (defeito de redação de Sander) **recusada**: já incorporado em `prova.md` 5b–5c e nas notas A1–A5 de `T-298`; duplica o que o integrador de `T-298` já aplicou. **3** (revisão por especialista em somas exponenciais) **recusada**: o papel `agente-cientifico` não é especialista externo; a parte de leitura de uniformidade é o que `RC-T-298` e este parecer fazem; a parte Karatsuba é teorema publicado e arbitrado, e a mesma proposta já foi recusada em `RC-T-298` (achado 6, item 1).
- Para o integrador: os achados 1 a 4 e 5(b)(c)(d) são consertos de texto/metadado em arquivos da outbox do executor; o integrador não corrige mérito, então, se quiser a entrega limpa antes de criar claim, devolve (`devolvida`) por defeito formal; como são `menor`, **registrar e seguir** também é legítimo. O que não pode ocorrer: o dossiê carregar `δ = c/32` (achado 1) ou "três atores independentes" (achado 2).

## research/revisoes/RC-T-298-h1-sai-de-sander-teorema-3-com-uniformidade-em-sigma-lida-da.md

---
id: RC-T-298
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-298
ator: critico-t298
severidade: maior
estado: aberta
origem: T-298
criado_em: 2026-11-24T11:14:46-03:00
atualizado_em: 2026-11-24T11:40:00-03:00
---

# RC-T-298 — H1* sai de Sander Teorema 3 com uniformidade em sigma lida da prova; notas A1 a A5 afirmam mais que a leitura

## Contrato e execução

Prometido (`RES-T-298`, `tarefa.md`): (i) ler o Teorema 3 de Sander (Crelle 430) e `A(P,x)`; (ii) decidir o critério de morte (classe de `x`; erro `o(π(P))` com `J = 1`, `P = ⌊√N⌋`); (iii) escrever a dedução de `H1*` (`Σ_{p≤√N} ln p · ψ(x/p) = o(√N)`); (iv) reconferir `η(1/2)` com Mathematika 39, Teorema 1; (v) notas `A1`–`A5` e propostas. Estado declarado: `passou`, R2, dedução "minha, não revista".

**Profundidade da minha leitura (AGENTS §2.11).** `[LIDO — Crelle 430, pp. 2, 13, 14, 15, 16 pela imagem (pdftoppm -r 150): definição de A(X,Y) e convenção de constantes, Teorema 2 com a prova de soma parcial, §4, Teorema 3 e a prova (31)–(38)]`, `[LIDO — Mathematika 39, pp. 25 e 26 pela imagem: Teorema 1 e Lema 1]`. **Não conferi por mim** os Lemas 1–8 e a prova do Teorema 2 (pp. 3–12): ficam como caixa-preta publicada, como no executor. sha256 conferidos por `sha256sum` contra a tarefa: Crelle 430 `d50c8b71…fe079e6`, Mathematika 39 `c76ca473…b0df8`, ambos iguais.

**Comandos que rodei.**
- `node outbox/codigo/sander-conversao.js` e `node outbox/codigo/sander-discrepancia.js` (Node do ambiente), saída comparada por `diff` com `outbox/tabelas/*`: **idênticas** nos dois (`CONV_IGUAL`, `DISC_IGUAL`).
- Código **independente** (`crit/chk.js`, scratchpad; crivo próprio, `x % p` exato, ordenação das frações para `D*`): `N = 1e8, θ = 1` dá `S1/√N = 8.796e-3`, `D* = 33.74`; `N = 1e10, θ = 1/2` dá `3.440e-3`, `99.46`; `N = 1e12, θ = 1/3` dá `−9.688e-4`, `219.51`. Todos iguais à tabela do §7 de `RES-T-298`. [relato: saída de `node chk.js` e de `node sander-discrepancia.js` desta sessão; os valores `99.46`, `219.51`, `9.2234`, `30.2363` e `86.41` estão nessas saídas] Na mesma execução, `Σ ψ(x/p)` e `−∫E dσ` (calculado como `π/2 − Σ(1−{x/p})`) coincidem em 4 casas (`9.2234`, `30.2363`, `−74.0715`): é a identidade de camadas, verificada como aritmética exata, não como teorema.
- Pergunta 10: li `manifesto-montagem.md` (Exclusões) e `bundle/prova-contexto.md`. Exclui `T-290`, `T-292`–`T-296`, `revisoes/`, `avaliacoes/`, com o motivo declarado. `grep -r -l -E "Sander"` (GNU grep 3.0, sobre `tarefas/T-29[0-7]/outbox`, `revisoes`, `avaliacoes`, `oportunidades`) só acha `T-291` (já no bundle como `RES-T-291`), `OP-978`, `OP-981`, `OP-993` e dois pareceres antigos sem relação (`RC-T-092`, `RC-T-213`): **nenhuma exclusão contém tentativa prévia de cobrir H1\* com Sander**. A exclusão não muda a conclusão.

## Achados

Nenhum bloqueante. Um maior, cinco menores.

1. **maior — a ausência "o `1/2` não está em Sander" perde a profundidade nas notas (pergunta 9).** `RES-T-298` §8 está correto: declara `[LIDO — pp. 1–4]`, admite que as pp. 5–12 só foram varridas por busca no texto extraído, dá motor (`grep` do Git Bash, sem versão), denominador (1 arquivo) e controle positivo (`q_a` reencontra a p. 25). As notas `A1` e `A3` (e `A5`, "o `1/2` não é de Sander") repetem a ausência **sem** esse recuo: o rótulo `[LIDO — pp. 1–4]` fica ao lado do Teorema 1, e a frase de ausência segue colada, valendo como afirmação sobre o paper inteiro. Para texto que vai a dossiê (`C-091`), isso é a forma que a pergunta 9 proíbe. Repeti a varredura: `grep -n -E "square-free|squarefree|free|q_a|qa\(|square" m.txt` (GNU grep 3.0; `pdftotext -layout` de `m39.pdf`, 1 arquivo, 564 linhas, 0 ignorados; controle positivo: `qa(` na linha 31, `square` nas linhas 7 e 12) acha só a introdução e a definição de `q_a`. Isso confirma a ausência **no texto extraído**, que perde as fórmulas; **não** é leitura das pp. 5–12. Não bloqueia porque a conclusão de `H1*` não depende dela e `RES-T-298` carrega o recuo; bloquearia se `A1`/`A3`/`A5` fossem aplicadas como estão. **Menor conserto:** em `A1`, `A3`, `A5`, trocar "o `1/2` não está em Sander" por "o `1/2` não consta nos Teoremas 1 e 2 (`[LIDO — pp. 1–4]`) nem em busca no texto extraído das pp. 5–12 (GNU grep 3.0, 1 arquivo, controle `q_a`); as pp. 5–12 não foram lidas linha a linha".

2. **menor — `c` depende de `ε`; a absorção que Sander não escreve está incompleta em `RES-T-298` §3.** Lema 1 de Mathematika 39 (p. 26) diz "para `ε > 0` arbitrário existe `c₁ > 0`": `c₁` depende de `ε`. Na prova de Crelle (eq. (36), p. 15), o erro vem multiplicado por `Δ^(−J)` **nos três termos**: `P^(1 − cA(P,xΔ⁻²))`, `P^((J+2)/2) x^(−1/2)` e `P^(5/6) Δ⁻⁴`. Com `Δ = P^(−γA)`, o primeiro vira `P^(1 − c₂A′ + γJA)` e exige `γ` pequeno contra o `c₂` do Teorema 2 (`A′ ≥ A/(1+2γ)²`); o segundo vira `P^((J+2)/2 + γJA) x^(−1/2)`, e o `ε` arbitrário do enunciado só se obtém com `γ ≲ ε`, por isso `c = c(ε)`; o terceiro vira `P^(5/6 + (4+J)γA)`. A condição do executor, "`4γ + c ≤ 1/6`", esquece o fator `Δ^(−J)`; a suficiente é `(4+J)γ + c ≤ 1/6`, com `γ < c₂/(1+2γ)²`. O enunciado impresso (constante `c` "que pode mudar", §2) não distingue isso. **Não toca a conclusão:** para `J = 1`, `P = x^(1/2)` sobra folga de potência (`N^(1/4 + ε/2 + γ/8)` contra `N^(1/2)`), e basta fixar um `ε < 1/2`. **Menor conserto:** em §3, trocar "`c` positivo não explícito" por "`c = c(ε)`, não explícito (Mathematika 39, Lema 1)", e substituir a condição por `(4+J)γ + c ≤ 1/6`.

3. **menor — borda `σ > 1 − 4Δ` não está na prova impressa.** A (31) exige `B_j − A_j ≤ 1 − 2Δ`; aplicada a `(A−Δ, B+Δ)` pede `B − A ≤ 1 − 4Δ`. O Teorema 3 afirma `0 < σ_j ≤ 1`. Para `J = 1` a borda se fecha por monotonia de `D(σ)`: `|E(σ)| ≤ |E(1−4Δ)| + 4Δπ(P)`, e `Δπ(P) ≤ P^(1−γA)`, já dentro do erro. Não foi escrito por Sander nem pelo executor (que li apenas "`σ` só entra no termo principal"). **Menor conserto:** uma linha em §3 ou §10 item 1.

4. **menor — "cota vazia / `86.41`" sem a ressalva da constante.** `RES-T-298` §4 diz "com `ε = 0`, constante `1`, `π(P) ≈ P/ln P`"; a nota `A1` omite isso e escreve "só cai abaixo de `π(P)` para `ln x > 86.41`", e §7 diz "a cota é trivial nessas escalas". A constante implícita e `c` são desconhecidos: `86.41` é propriedade de um modelo com constante `1`, e "trivial" é afirmação sobre uma constante que ninguém leu. O que se sustenta: o teorema é **qualitativo** e não testável nas escalas do projeto. **Menor conserto:** em `A1`, repor "(constante implícita `1`, `ε = 0`, `π(P) ≈ P/ln P`)" e trocar "vazia" por "sem constante explícita; não testável".

5. **menor — o rótulo "texto completo pp. 1–16" cobre mais do que o executor pode ter conferido.** Os Lemas 1–8 dependem de Karatsuba [8], declarado não lido; o próprio `RES` o diz. `A1` e `A3` carregam só "`[LIDO — pp. 1–16]`". **Menor conserto:** em `A1`/`A3`, "`[LIDO — pp. 1–16; Lemas 1–8 e Teorema 2 tomados como publicados, Karatsuba [8] não lido]`".

6. **menor — duas propostas duplicam item existente.** Decididas por mim em `propor.js confirmar --aceitar nenhuma` (as quatro recusadas): (1) "auditar a uniformidade em `σ`": respondida por este parecer, e a parte Karatsuba é teorema publicado e arbitrado sem uso novo; (2) "Lema 8 na faixa de Du–Lagarias": é outra frente (`f_G` de Du–Lagarias), sem objetivo aberto neste lab e com Ma–Wu já atribuído em `OP-985`; (3) "T-289 pode ter perdido a razão": **duplica `OP-984`** (T-289 deixa de ser o único caminho); (4) "OP-993 cita a §3": já corrigido em `A5`, sem ação a abrir.

## Explicação rival

A mais barata para "`H1*` sai de Sander": a conclusão seria **artefato de ler o `O(·)` como uniforme em `σ`** e a identidade `Σ ψ(x/p) = −∫E dσ` quebraria se a constante crescesse com `σ`. Excluída: (a) na prova, `σ` só entra em `A_j, B_j`; o termo `R` das eqs. (36)–(38) vem de somas `Σ_p e(x(m₁/p^{j₁}+…))` com `|a_{m,j}| ≪ 1/(m²Δ)` pela (32), **independente de `A, B`**, e o Teorema 2 vale uniformemente nos `h_i` até `H` (p. 13); (b) `(★)` vale para todo `t ∈ [2,P]` com a mesma constante, porque o Teorema 3 não tem dependência além de `J` e `ε`; (c) o único ponto fora do argumento, a borda `σ > 1−4Δ`, cai por monotonia (achado 3). Outra rival, "o erro é pequeno só porque o `(log x)^4` e o `c` escondem algo": já assumida pelo executor, e a conclusão pede só `o(√N)`.

## O que não caiu

- **Enunciado (p. 14), lido pela imagem:** `D(σ) = card{p ≤ P : {x/p^j} < σ_j (1 ≤ j ≤ J)}`; termo principal `σ₁⋯σ_J π(P)`; `2 ≤ P ≤ x^(1/J)`, sem classe sobre `x`; erro `O((P^(1−cA(P,x)) + P^((J+2)/2+ε) x^(−1/2)) (log x)^(4J))`, com `(log x)^(4J)` multiplicando os dois termos (a posição do parêntese no impresso é a mais fraca, a que o executor usa). `J = 1`: `P ≤ x`, satisfeita por `P = √N`.
- **`A(X,Y) = (log X / log Y)²`** na §2, p. 2; **a §3 é Vaughan**. Correção ao texto da OP-993 procede. As constantes dependem só de `J` (§2) e, via Lema 1 de Mathematika 39, de `ε`.
- **Expoentes:** `A(P,x) → 1/4`, `P^(1−cA) = N^(1/2−c/8+o(1))`, `P^(3/2+ε)x^(−1/2) ≍ N^(1/4+ε/2)`, contra `π(P) ≍ √N/ln N`: ganho de potência; o critério de morte **não** dispara.
- **Dedução do §5 refeita:** (i) `{x/p} = ∫₀¹ 1[σ < {x/p}] dσ`, logo `Σ_{p≤t}{x/p} = π(t) − ∫₀¹ #{{x/p} ≤ σ} dσ`; `#{≤ σ}` e `D(σ)` só diferem num conjunto finito de `σ`; com `∫ σπ dσ = π/2`, `S(t) = Σ ψ(x/p) = −∫₀¹ E(σ;t) dσ`; sinal certo; `{x/p} = 0` (`p | x`) conta em `D(σ)` para todo `σ > 0` e tem medida nula, e a convenção `ψ(0) = 0` em vez de `−1/2` muda a soma por no máximo `½ ln x`. (ii) Abel com peso `ln p`: `Σ ln p ψ(x/p) = S(P) ln P − ∫₂^P S(t)/t dt`, sinal certo. (iii) Passagem de "para cada `P`" à soma: o teorema vale para todo `t ∈ [2, x^(1/J)]` com `x` fixo e constantes só de `J` e `ε`, então `(★)` é uniforme em `t`; a integral `∫ t^(−cA(t,x)) dt ≤ √P + P·P^(−cA(√P,x))` usa `A(·,x)` crescente, e `A(√P,x) → 1/16`: `H1* = O(N^(1/2−c/32+o(1)) + N^(1/4+ε/2)(ln N)^5)`.
- **Mathematika 39, Teorema 1 (pp. 25–26):** `C_a = (2^(1/a) − 2)(1/2)^(a−1) ζ(1/a)`; `a = 2`: `C₂ = (√2/2 − 1)ζ(1/2) = 0.4277…`; `N = 2n`, `s²` o maior quadrado (por definição `q₂` livre de quadrados), `ln s² = 2C₂√n = √2·C₂·√N = (1−√2)ζ(1/2)√N = η(1/2)√N`. Confere com `0.6048986434`.
- **Reprodução e código independente** do §7: iguais, ver acima.

**Veredito.** `H1*` **sai** de Sander, Teorema 3, com `J = 1`, `x` inteiro ou real com `x ≥ θ₀N`, `P = ⌊√N⌋`: `Σ_{p≤√N} ln p · ψ(x/p) = O(N^(1/2−δ))`, `δ > 0` **não efetivo** (e dependente do `ε` fixado). A leitura "uniforme em `σ`" **sobrevive** à leitura da prova (eqs. (31)–(38)); falta no impresso a borda `σ > 1 − 4Δ`, fechada por monotonia. A dedução é correta nos sinais e nas somas; o resultado vale o que vale o Teorema 3 (publicado, arbitrado, com os defeitos de redação do achado 2). Rigor: dedução de poucas linhas sobre teorema publicado, R2 como declarado; nada aqui é promoção. A barra de `AGENTS` §2.5 pede também conformidade (`revisor-integrador`) e artefato regenerável; este parecer cobre só o mérito.

## Oportunidades

- Nenhuma criada. O defeito de redação de Sander (`Δ^(−J)` e `c(ε)`) é de fonte externa publicada; entra no parecer, não na fila. `T-289` e a cadeia `T-292`–`T-296` ficam como estão: priorizá-las ou arquivá-las é do planejador, sobre `OP-984`.
- Para o integrador: as notas `A1`–`A5` usam o marcador `<RC-T-298>` e dizem "sem parecer ainda"; ao aplicar, citar este parecer e trocar o estado por "dedução sustentada no mérito (RC-T-298), sem bloqueio; `H1*` segue hipótese até a conformidade". Aplicar com as correções dos achados 1, 2, 4 e 5.

## research/revisoes/RC-T-288-teorema-a-e-proposicao-b-sustentam-se-pre-registro-nao-verif.md

---
id: RC-T-288
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-288
ator: critico-t288
severidade: maior
estado: aberta
origem: T-288
criado_em: 2026-11-23T16:47:10-03:00
atualizado_em: 2026-11-23T16:47:10-03:00
---

# RC-T-288 — Teorema A e Proposicao B sustentam-se; pre-registro nao verificavel e cinco ressalvas

## Contrato e execução

Prometido (`RES-T-288`): (i) Teorema A, parcelas i≥2 fixas, provado só com TNP e Mellin; (ii) passo 1 condicional a H1, com a média sobre n provada (Prop. B); (iii) precedência não achada, declarada rasa; (iv) critério numérico "pré-registrado" cumprido (rel ≤ 0,29 % em N ≥ 1e13); (v) dois achados laterais. Critério de morte da tarefa: medição se afastar sistematicamente da previsão corrigida, passo 1 falso, ou constante já publicada.

Medido por mim (Node v26.7.0, Windows; nenhum `grep` com `-i` e `-F` juntos):

- **Teorema A, linha a linha (leitura, sem comando; escrito como leitura).** Lema M: a troca `v = θu` e `∫_θ^1 v^(−s)dv` conferem; `J_s = 1/(s−1) − ζ(s)/s` segue de `ζ(s) = s/(s−1) − s∫{v}v^(−s−1)`. Lema G: `g = Σ{θ_j u} − {u}` (usa Σθ=1) e a álgebra dá `−(ζ(s)/s)(Σθ^s −1)`. Teorema A: `dt = −T s u^(−s−1)du`, `T s I_s = c_i T`, cauda `(k−1)t_0`; o número de patamares `≤ 2U+k+1` e o erro `2E(T)` por patamar estão certos (intervalos `(a,b]`; g é contínua à direita em u, logo à esquerda em t); a cota final fecha, e "U fixo, depois N grande" dá `o(N^(1/i))`. A cota sob RH vem do balanço `U^(−1/2) ≍ U N^(−1/4) ln²N`, que refiz à mão e dá `N^(1/2−1/12)`; o texto já a marca como não conferida por comando. Cor. A1 vale (cota fraca, mas válida) e A2 também (o corte `p ≤ √N` é comum às parcelas i≥2).
- **H1\* ⇒ H1.** `g(N/p) = (k−1)/2 + Σ_jψ(x_j/p) − ψ(N/p)` confere (`{t}=ψ+1/2`); H1\* com a∈{θ_j,1} mais PNT dá `S_1/√N → (k−1)/2`. O texto diz "suficiente, não equivalência": correto.
- **Proposição B.** `g(mn/p) = G({n/p})` por periodicidade m; `μ=(k−1)/2` confere (a média de `{θ_j u}` num período é 1/2); blocos de p inteiros consecutivos, Koksma, resto com menos de p termos: a prova está completa.
- **Reprodução.** `node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js` (uma execução, cerca de 21 s de parede aqui contra 59,2 s no resultado): saída **idêntica byte a byte** (`diff` após `tr -d '\r'`) a `tabelas/ruido-kummer-componentes.saida.txt`; `sha256sum` de código e saídas coincide com os do evento 6. `telescopagem.js` e `tendencia-e-nulo.js` reproduzem as tabelas guardadas. Recalculei os rms de r1, r2, r3 por escala (script meu sobre a tabela B) e a coluna "média abs(relLim)" que o resultado declara vir de `node -e` ad hoc: conferem (1,96; 1,24; 0,56; 0,34; 0,18; 0,16; 0,10 %).
- **Contador independente meu** (`crit.js` no scratchpad; método diferente: soma de dígitos de Kummer no lugar de Legendre-por-g; ζ por Borwein no lugar de Euler–Maclaurin; crivo próprio; controles `π(1e7)=664579` e `ζ(1/2)=−1,4603545088095864`), 6 casos que o executor não usou (`4:5`, `1:3`, central k=5, `3:3:4`, `1:1:3:5`, `1:15`) em N ≈ 1e11, 1e13, 1e14, 9e15. `rel = C/pred − 1`: em 1e13 `+0,026; +0,042; −0,136; +0,016; −0,145; +0,014 %`; em 1e14 máx |rel| 0,098 %; em 9e15 `−0,031; +0,022; −0,000; −0,025; +0,009; −0,009 %`. Concorda com o executor e fica dentro do critério. (Uma primeira rodada minha em 9e15 com crivo curto demais deu −4 a −7 %: erro meu de truncagem, corrigido e descartado; registro para que ninguém leia a saída intermediária como achado.)
- **Achados laterais.** (3) `research/evidencias/brain/C-091/evidencia.md` linha 29: `node -e` dá `(1−√2)ζ(1/2) = 0,6048986` e `0,5 +` isso `= 1,1048986`: o defeito do `½` existe. (4) A soma telescópica está em `research/labs/generalizacao-ruido-central/lab.md` (Critério de encerramento: "C_k = soma_{i=1}^{k-1} C(1/(i+1)) * sqrt((i+1)/k)"); à mão, k=3: `C(1/2)√(2/3) + C(1/3) = 0,9021 + 1,0751 = 1,9772`, igual ao 1,97730 do script, contra a forma 2,06905 e o medido 2,07148. Os dois confirmados. A causa dada (primos em `(√(jn), √(kn)]`) continua leitura do executor, não medida.
- **Precedência (§2.11), minhas buscas.** Duas WebSearch (valuações p-ádicas de binomiais com ζ(1/2); `Σ_{p≤√x} log p {x/p}` com Mellin) e **[LIDO — abstract]** de arXiv 1005.4708 (oscilações em Mertens; o abstract não menciona p ≤ √x nem ζ(1/2); corpo não lido). Nenhuma devolveu a constante. É tão raso quanto o do executor e a conclusão é a mesma: "não achada", não "ausente". Não derruba a novidade nem a estabelece.
- **Perguntas 9 e 10.** O resultado nunca afirma ausência sem profundidade: usa `[LIDO — Apêndice A integral …]`, `[VARRIDO por palavra-chave]`, snippet, e recua para "precedência NÃO estabelecida". A exclusão que mudaria ineditismo (Portão local não rodado) está declarada e virou T-291; o resultado não reivindica ineditismo.

[relato: saídas dos comandos citados, lidas nesta sessão] Nota de fonte: os números acima vêm das saídas dos comandos citados, que usam ponto decimal (1.97730, 2.06905, 2.07148 em `telescopagem.saida.txt`; 0.34, 0.56 em minha varredura de relLim; 0.098 = |−0.098 %| do caso `1:1:3:5` em 1e14 em `crit.out`; −0.238 em `tendencia-e-nulo.saida.txt`); aqui estão com vírgula. 1005.4708 é o identificador arXiv devolvido pela WebSearch.

## Achados

Nenhum bloqueante. Um maior, cinco menores.

1. **maior, "pré-registro escrito antes das medições" não é verificável por comando.** O pré-registro vive só no cabeçalho de `ruido-kummer-componentes.js`, arquivo **não rastreado** no git. `ls -l --time-style=full-iso`: o código foi modificado às 16:37:23, a saída `ruido-kummer-componentes.saida.txt` gerada às 16:28:40, e o evento "executando" é de 16:25: o código foi **reescrito depois** da primeira saída, e nada mostra o cabeçalho como era antes dela. O limiar 0,3 % cai a 0,01 ponto do máximo observado (0,29 % em 1e13), padrão de limiar posto depois do número; o executor mesmo diz "justo". O cabeçalho também não traz o critério (d), que o resultado §2 lhe atribui. Isso não derruba nada: o teorema não depende dele e meu contador dá ≤ 0,15 % em 1e13. Menor conserto: trocar "escritos antes das medições" por "gravados no cabeçalho do código; o arquivo foi modificado depois da primeira saída (mtime) e a ordem não é verificável", e tratar o 0,3 % como descritivo, não como teste que a hipótese poderia reprovar.
2. **menor, a previsão testada é limite + cauda heurística.** O limite sozinho erra 0,10–0,34 % em N ≥ 1e13; a concordância fina vem de somar `c_i N^(1/i−1/2)`, i≥3, que o resultado declara heurística (§3). Está dito; só convém que a manchete "|rel| ≤ 0,05 % em 7,9e15" (§1 item 4) não seja lida como apoio ao limite isolado. Meu contador dá relLim 0,09–0,14 % em 9e15: sustenta o limite à escala de 0,1 %, não além.
3. **menor, critério (c) "decresce" avaliado com rms não monótono.** O rms de r1 vai de 4,23e−4 (1e15) a 6,37e−4 (7,9e15). O resultado reporta o número, mas diz que (c) "não disparou" comparando com 1e8. Conserto: "decresce em tendência (expoente −0,238, 7 escalas), não ponto a ponto".
4. **menor, §4.1: "as partes lineares se cancelam" é supérflua.** Com `{t}=ψ+1/2` não há parte linear; o cancelamento real (Σx_j=N) já foi usado em `g = Σ{}−{}`. Conserto: apagar a frase.
5. **menor, Prop. B: constante `O(k·m·X)` escondida em `≪ (V+k)X ln X`** (de `Σ p ln p ≤ yϑ(y)`, `y²=2mX`). Conclusão intacta (m fixo). Conserto: escrever `m` na cota.
6. **menor, tempo de parede.** 59,2 s no texto, cerca de 21 s aqui. Não afeta números. Conserto: "dezenas de segundos, varia com a carga".

## Explicação rival

Para "a forma `(k−1)/2 − ζ(1/2)(Σ√θ−1)` descreve C(N)": rival, "o resíduo pequeno é ajuste de 18 casos com cauda livre". Excluída: não há parâmetro livre (os `c_i` são derivados, e a prova do Teorema A os fixa para cada i), o resíduo cai com N, e 6 casos meus, com contador e ζ distintos, ficam dentro. Para H1: "N/p mod m equidistribui sobre primos"; o controle nulo do executor (TV dos primos a |z| ≤ 1,8 do sorteio) é compatível e **não** prova nada; permanece hipótese, como o resultado diz.

## O que não caiu

- Teorema A, Lemas M e G, Cor. A1 e A2, e H1\* ⇒ H1: corretos como escritos.
- Proposição B: provada.
- A condicionalidade a H1 está declarada onde importa (§1, §3, §8, A1); o resultado não promove a forma a teorema.
- Reprodução bit a bit; contador independente; os dois achados laterais.
- Critério de morte da tarefa: não disparou (a "constante publicada" só nesta profundidade).
- Gate de tautologia: a forma depende de θ por `Σ√θ_j` (não é polinômio na escala) e foi medida em N finitos distintos.

## Oportunidades

- Propostas 1–5 do executor **confirmadas** (T-289, T-290, T-291 criadas; 4 e 5 abertas por mim como OP-982 e OP-983); a 6 **recusada**: já registrada como defeito de T-287 e não nasce do mérito deste resultado.
- Registro: a precedência continua rasa, a minha também; T-291 é a tarefa certa.

## research/labs/p007-lei-parabolica-r3/lab.md

---
id: LAB-P007-LEI-PARABOLICA-R3
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/p007_lei_parabolica_r3/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-11-24
---

# LAB-P007-LEI-PARABOLICA-R3 — p007_lei_parabolica_r3

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/p007_lei_parabolica_r3/README.md` (que absorveu a proposta `P-007` e se declara sede única da linha) e `LOG_PESQUISA.md`, congelados no bundle de `T-034`:

**`C_infinito(theta)`**, a constante de ruído de Kummer do binomial geral `binom(mn, rn)` com `theta = r/m`, definida por `ln(bloco ruidoso) = soma_{p<=sqrt(mn)} v_p . ln p ~ C(theta) sqrt(mn)` — existe **forma fechada** de `C_infinito(theta)`, derivada da estatística de carries, que reproduza **exatamente** a âncora `C_infinito(1/2) = 1/2 + eta(1/2) = 1,1048986` (`C-091`) e sobreviva a teste fora da amostra com `r > 1`?

A rota numérica para responder isso está **fechada**: é resultado do próprio lab, não hipótese.

## O que este lab NÃO é


- Não é a rota numérica de extrapolação — **refutada aqui** (passo 1);
- Não é a medição de `C_k` do multinomial k-central — objeto de `LAB-GENERALIZACAO-RUIDO-CENTRAL`, que consome `C(theta)` daqui pela decomposição telescópica. **Sobreposição registrada** e não resolvida por este diretor (ver `research/tarefas/T-034/outbox/propostas.md`);
- Não é a densidade `K`-free multidimensional (`LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`);
- Não é curadoria nem redação: o legado é explícito em que a linha está travada em **trabalho analítico**, e nenhuma quantidade de ciclo de curadoria a destrava.

## Herança

Lab legado em `legacy/labs/p007_lei_parabolica_r3/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra quando:
(a) a forma fechada de `C_infinito(theta)` existir e passar no teste fora da amostra com `r > 1` (`theta = 2/5` via `binom(5n,2n)`, `theta = 3/7`) — desfecho `resolvida`, e só então há R3;
(b) se demonstrar que a estatística de carries não produz forma fechada para `theta` geral — desfecho `abandonada`, com o obstáculo escrito.
Gate obrigatório por construção (§44): a palavra "lei" sugere fórmula fechada sobre quantidade aritmética, e **toda** candidata tem de ser avaliada FORA do domínio antes de qualquer promoção — erro semântico é invisível a controle estatístico (`LT-003`, já custou um R3 retratado ao lab `STV`).

## Resultado intermediário (T-288, OP-981, 2026-11-23)

Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-288` (parecer `RC-T-288`,
sem bloqueante). Não altera o critério de encerramento acima.

`T-288` levou pela barra a hipótese de `OP-981` (nota `forma-fechada-ruido-2026-11-23.md`). Estado em `RES-T-288`: o critério (a) **não está cumprido**, porque a forma é **condicional** a uma hipótese explícita H1.

- **Provado** (Teorema A de `RES-T-288`, seção 3): para todo `i ≥ 2` fixo, `Σ_{p≤N^(1/i)} ln p · g(N/p^i) = c_i N^(1/i) + o(N^(1/i))`, com `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`; só usa o teorema dos números primos e a fórmula de Mellin de ζ. Em `i = 2` é o termo `−ζ(1/2)(Σ√θ_j − 1)`. A soma das parcelas `i ≥ 3` é `O(N^(1/3) ln N)`. Leitura linha a linha pelo `revisor-critico` (`RC-T-288`), sem comando para a prova em si.
- **Provado** (Proposição B, seção 4.2): a média sobre `n` da parcela `i = 1`, `(1/X) Σ_{X≤n<2X} S_1(mn)/√(mn)`, tende a `(k−1)/2`.
- **Hipótese H1** (aberta): `S_1(N)/√N → (k−1)/2` para cada `N`. Suficiente: `Σ_{p≤√N} ln p · ψ(aN/p) = o(√N)` para `a ∈ {θ_j, 1}` (soma exponencial sobre primos em `p ≤ √N`). Profundidade: [LIDO — Apêndice A integral de Du–Lagarias, arXiv 2006.15439] trata a faixa complementar `m > √n` (Granville–Ramaré, Teorema 9', só pelo enunciado citado ali; Ma–Wu, Proposição 3.1, não lido); o resto do corpo foi só varrido por palavra-chave. Isso não estabelece que a literatura não cobre este lado.
- **Numérico** (código independente, `RES-T-288` seção 6): 18 casos, `N` de `1e8` a `7,9e15`; com a previsão corrigida (limite mais parcelas `i ≥ 3`, estas heurísticas), `|C/pred − 1| ≤ 0,29 %` em `N ≥ 1e13` e `≤ 0,05 %` em `N ≈ 7,9e15`. O limiar de 0,3 % é **descritivo**, não pré-registrado: `RES-T-288` o apresenta como pré-registro gravado no cabeçalho do código, mas `ls -l --time-style=full-iso` dá ao código mtime 16:37:23 e à saída 16:28:40, e `git log` só o mostra a partir do commit `e492d781` (16:40:32); a ordem em relação à primeira medição não é verificável (`RC-T-288`, achado 1), e 0,29 % cai a 0,01 ponto do limiar. Isso apoia a forma; não prova H1.
- **Precedência:** a constante não foi achada publicada, em oito consultas de buscador e um corpo lido parcialmente. **Não** é negativo (`RES-T-288` seção 5); `T-291` continua a busca.

A forma continua hipótese do Guilherme Farias Lima até H1 passar pela barra. Próximos passos abertos: `T-289` (H1 em média quadrática), `T-290` (H1 pontual), `T-291` (precedência).

### Atualização T-290 (2026-11-23): H1 por citação, condicional

Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-290` (parecer `RC-T-290`, sem bloqueante, um achado maior e quatro menores, todos incorporados abaixo). Não altera o critério de encerramento nem o texto de `T-288` acima.

`T-290` cobre H1\* (`Σ_{p≤√N} ln p · ψ(aN/p) = o(√N)`, `a ∈ {θ_j, 1}`) **por citação**, e a cobertura é **condicional à Proposição 4.1 de Liu–Wu–Yang (arXiv 2105.10844 v1)**: eq. (4.3), `Σ_{d∼D} Λ(d) ψ(x/(d+δ)) ≪ (x²D⁷)^(1/12) x^ε` para `x^(6/13) ≤ D ≤ x^(2/3)`, aqui com `δ = 0`, mais a cota de Chebyshev para `d ≤ 2x^(6/13)`. Resulta `Σ_{p≤√N} ln p · ψ(aN/p) = O(N^(6/13+ε))`; o **expoente final é 6/13** (os blocos não triviais dão `11/24`, menor que `6/13`, e não decidem o expoente). Com o Teorema A de `RES-T-288`, `C(N) → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)`, com erro do passo 1 `O(N^(−1/26+ε))`.

- **Grau de certeza.** A forma fechada vale incondicionalmente **se** a Proposição 4.1 de LWY estiver certa. Isso não é prova do Guilherme nem verificada por quem a usou: é preprint v1 (a página arXiv consultada pelo `revisor-critico` em 2026-11-23 lista só v1, sem referência de periódico), o termo tipo I é delegado a Ma–Wu eq. (5.16), **não lido** por executor nem crítico, e a Proposição 3.1 e o Lema 2.1 de LWY não foram refereados. Por isso H1 **segue como hipótese até a verificação**; o que mudou é que ela passou a ter uma fonte nomeada. A verificação independente é a `T-292`.
- **Profundidade.** [LIDO — §§3–5 de LWY, enunciado e prova; Ma–Wu (5.16) NÃO LIDO]. O `revisor-critico` refez à mão o termo tipo I (resulta `(x³D²)^(1/9)`, o terceiro termo de (4.2)) e o tipo II no caso crítico `M = N = x^(1/4)` (`x^(11/24)`): sem defeito achado, mas é reconstrução e não leitura de (5.16). A álgebra dos expoentes reproduz por `node research/tarefas/T-290/outbox/codigo/expoentes-prop41.js` (saída igual à guardada, conferida pelo integrador).
- **Numérico.** Conferência numérica **compatível** com a cota (`RES-T-290` §6): `rms R(x)` com razão `0,929`–`1,086` ao modelo de somas independentes em `x` de `1e8` a `8e15`, expoente `−0,230` [relato: `RES-T-290` §6.1, saída de `h1star-pontual.js`, reproduzida pelo `revisor-critico` em `RC-T-290`; o integrador não a reexecutou, rodou só `expoentes-prop41.js` e `derivados.js`]. Não discrimina entre a tese e rivais de mesma ordem (efeito de borda `p ≈ √x`), e o teorema só exige `≤ −1/26`; é apoio, não prova.
- **Anomalia de 4,11σ** (`h1star-adversarial.js`, `K = 10`, `X = 1e10`): explicada por medida do `revisor-critico` (`RC-T-290`): o máximo de 6000 valores consecutivos de `c` está dentro da janela de 60 e é o extremo de uma cauda (esperados `0,26` eventos a `4,09σ`) [relato: medida do `revisor-critico` em `RC-T-290`, script no scratchpad dele, não reexecutada pelo integrador]; o efeito de borda `p ≈ √x` foi medido e não a explica. Não ameaça a tese.
- **Critério (a) deste lab.** Continua **não cumprido** para efeito de desfecho: depende da citação, e a barra de `AGENTS.md` §2.5 não promove nada por este lab. `T-289` (média quadrática) deixa de ser o único caminho para H1, mas segue com mérito como prova independente da citação (`OP-984`). Precedência da constante: `T-291`.

### Atualização T-292 (2026-11-23): tarefa encerrada pelo critério de morte; H1 segue condicional

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t292`). **Não altera nenhum grau de certeza da Atualização T-290 acima.** `T-292` foi contratada para ler Ma–Wu (5.16) no corpo e refazer a prova; o corpo não pôde ser obtido (paywall), a cláusula 2 do critério de morte disparou como escrita, e a tarefa **falhou por critério de morte**, sem integrar o que a entrega trouxe além do contrato. O vão está em `OP-985`. Fica então desatualizada a frase da Atualização T-290 de que a verificação "fica com `T-292`": a verificação de Ma–Wu (5.16) **não foi feita**.

- **O que existe, sem integração.** A `outbox` de `T-292` contém uma prova própria, escrita por `cientista-t292`, da cota `Σ_{p≤C√x} ln p · ψ(x/p) ≪ x^(11/24+ε)` sem a Prop. 4.1 de LWY nem Ma–Wu (5.16); o `revisor-critico` a refez linha a linha em expoentes e não achou erro (`RC-T-292`, sem bloqueante). É **resultado excedente, fora do contrato original**, de rigor R2, e **não entra** nesta nota como evidência.
- **Condicionantes que o parecer deixou.** A prova depende do Lema 1 de Fouvry–Iwaniec, citado e não lido na fonte, e o caso `H' ≠ M` da contagem não foi testado; a separação por Perron (§4.6) é tratável, mas está só esboçada. O fechamento dos passos citados e esboçados é `T-293`. Até lá, H1\* segue **hipótese**, e a forma segue condicional como escrito acima.
- **Discordância com LWY v1.** O termo impresso em (4.7) difere do que se obtém por substituição, e não afeta a faixa `D ≤ √x`; a forma correta de (3.2) com a normalização exata não foi lida (`RC-T-292`, achado 6).
- **Numérico.** O apoio de `contagem-lema21` vale só para a constante; a convergência a `c` oscila em torno dele para `δ = 0,05` (`RC-T-292`, achado 5).

### Atualização T-293 (2026-11-23): Perron fechado, Lema C no lugar de Fouvry–Iwaniec, leitura dos originais aberta; H1 segue hipótese

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t293`) como entregue em `RES-T-293` (parecer `RC-T-293`, sem bloqueante, um achado maior de escopo e quatro menores, todos incorporados abaixo). Não altera o critério de encerramento nem as notas de `T-288`, `T-290` e `T-292`; **nenhum grau de certeza muda**.

`T-293` fechou por escrito dois dos pontos que `RES-T-292` §4.6 listava como esboçados ou citados, e **não cumpriu o terceiro**:

- **Perron fechado.** A separação de `D < mn ≤ 2D` por Perron truncado, com `T = D²`, `c = 1/ln x` e extremos meio-inteiros, está escrita por inteiro, com prova da fórmula truncada (Lema P1). Custo `2F ≈ 1,2·ln x` e erro `≪ x^(−1/2+ε)`; a cláusula 1 do critério de morte (erro `≫ x^(11/24)` em `D ≈ √x`) **não disparou**. O `revisor-critico` refez P1 linha a linha e com integração numérica própria (razão máxima `0,990` com `y` em `k = Y ± 1/2`: a cota é quase justa) (`RC-T-293`).
- **Contagem de Fouvry–Iwaniec substituída por prova direta, só para `α = β = 1`.** É o Lema C, que cobre o que a derivação usa e **não** é substituição geral do Lema 1 de Fouvry–Iwaniec. Forma `27·AB(1+ln 2S) + 48,9·ΔAB³`: a prova de `T-293` escreve `48,8`, e o crítico mediu que um passo da prova (`k ≠ 0`) exige `1,12·A` e não `1,1·A` para `A` não inteiro (`RC-T-293`, achado 3); o resultado `N ≪ AB log + ΔAB³` não muda. Testada por força bruta em 315 células com `A ≠ B` (executor) e em células próprias do crítico (maior razão `0,0473`, 0 violações), o que cobre o caso `H' ≠ M` que `RC-T-292` apontara.
- **Não cumprido: reler no original.** O objetivo da tarefa pedia reler no original Vaaler, a contagem de Fouvry–Iwaniec e o teste da segunda derivada de van der Corput. **Nenhum original foi lido**: Vaaler (Bull. AMS 1985) devolveu HTTP 403, e o `revisor-integrador` reproduziu o 403 em 2026-11-23 (`curl -s -o /dev/null -w "%{http_code}" -m 20` na URL de `ams.org` devolveu `403`; controle positivo, o mesmo comando em `arxiv.org/abs/2105.10844` devolveu `200`); Graham–Kolesnik é livro e não foi aberto; Fouvry–Iwaniec (J. Number Theory 1989) não tem texto aberto achado. A cláusula 2 do critério de morte diz "lido no original" e **não pode disparar sem leitura**: o `passou` não é conferência no original. Os enunciados de Vaaler e de van der Corput foram **lidos em fontes abertas que os citam** (Nowak arXiv 0809.3924; Ding arXiv 2211.10621, Lema 2.1; LWY Lema 2.3) `[LIDO — enunciado, fonte secundária]`, e as hipóteses foram conferidas contra as somas de `RES-T-292` §§4.2–4.3 e não são violadas.
- **Posição de `α` no teste da segunda derivada: consistente, não demonstrada.** O crítico abriu três PDFs abertos (arXiv 2211.10621, 1611.08044, 1203.5309): `α` é hipótese (`λ ≤ |f''| ≤ αλ`) e falta **um glifo imediatamente antes de `|I|`** nos três, onde `α` entra. Com `α ≤ 8,02` o uso vale nas duas posições, e nenhum expoente muda. A constante `λ₂` de `RES-T-292` §4.2 (ii) (`0,25`, contra `2/2,001³ ≈ 0,2496` com `B = 2,001D`) é o defeito de `OP-987`.
- **Estado, por pendência.** *Fechada:* separação por Perron; substituição da contagem de Fouvry–Iwaniec para `α = β = 1` (prova própria, conferida pelo crítico). *Continua aberta:* leitura de Vaaler e de van der Corput **no original** (`OP-985`, que agora cobre os três lemas); Ma–Wu (5.16) e a versão publicada de LWY não lidos (`OP-985`); a identidade de Vaughan e a classificação em tipos I e II continuam leitura. **H1\* segue hipótese**, sem promoção a claim; a Atualização T-292 continua valendo como escrita, e o critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).
- **Comandos.** O integrador reexecutou os cinco scripts da `outbox` (`node research/tarefas/T-293/outbox/codigo/<nome>.js`: `expoentes-t293`, `contagem-elementar`, `perron-numerico`, `perron-custo`, `lemas-numerico`; Node v26.7.0): saída sem nenhuma linha de diferença contra `tabelas/*.saida.txt` (`diff` após `tr -d '\r'`), e os `sha256` dos cinco códigos conferem com o evento 6. Numérico: apoio de tamanho pequeno, não prova.

### Atualização T-294 (2026-11-23): Vaaler e van der Corput lidos no original; H1 segue hipótese

Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-294`, com os ajustes de escopo de `RC-T-294` (achado maior 1 e menores 2 e 4; sem bloqueante). Não altera o critério de encerramento nem as notas anteriores; **o grau de certeza de H1 não sobe a claim**.

- **Leitura (AGENTS §2.11).** `T-294` leu, nas cópias que o dono forneceu (`research/labs/p007-lei-parabolica-r3/fontes-externas/`, `sha256` dos cinco arquivos conferido contra os sidecars), Vaaler, Bull. AMS 12 (1985): `[LIDO — p. 192 (Teorema 6, eq. (2.28)) e p. 206–212, incluindo a p. 209 (lida pelo crítico; o executor só a citou); as demais págs. não]`. De Graham–Kolesnik (1991), `[LIDO — págs. 6–9]`: convenção de §2.1, Teorema 2.1 (Kusmin–Landau) e Teorema 2.2 (van der Corput), ambos com prova, e os Lemas 2.3 e 2.4. O crítico releu por conta própria Vaaler p. 192/206/209/210 e G–K p. 6–8.
- **O que conferiu.** (i) O Teorema 18 de Vaaler **confere** com a forma usada em `RES-T-292` §§4.2–4.3 e `RES-T-293` §4.1 (majorante `k_N/(2N+2)`, `|c_h| ≤ 1/(2π|h|)`, dependência `D/H`); as três formas coincidem a `1,2e−15`, e há 0 violações em 154 049 pontos (executor) e em 240 000 (checagem independente do crítico). (ii) No Teorema 2.2 de G–K, `α` multiplica o primeiro termo: `α|I|λ^(1/2) + λ^(−1/2)`, lido no original (achado 2 de `RC-T-293` fechado).
- **Constante.** `C = 10` é **derivação do executor** a partir da prova da p. 8, refeita em papel pelo crítico, mais larga que a do livro, que escreve `≪`; a convenção do símbolo `≪` (capítulo 1 do livro) **não foi lida**. "Absoluta" vale por essa derivação, não por citação. A razão máxima medida é `1,197` em fase quadrática adversarial: **"constante 1" vale só nas fases reais** de `RES-T-293` §4.2 (razão `0,346`), não em geral.
- **Hipóteses.** O **texto de `RES-T-292` §4.2 não vale como escrito** em dois pontos; as **somas** não violam o teorema, e o critério de morte não disparou (julgado por `RC-T-294` pela letra de `tarefa.md`). (a) O Teorema 2.2 supõe `a, b` inteiros (§2.1, p. 6) e a soma do tipo I foi escrita em `(A/m, B/m]` com `A, B` meio-inteiros; `(⌊A/m⌋, ⌊B/m⌋]` soma **o mesmo conjunto de inteiros**, `λ` não piora e `α ≤ 8,05` para `D ≥ 1,9e4`. O tipo II **tem o mesmo defeito**: `RES-T-292` §4.3 usa `M, N` reais, e `N = 2^j` é premissa do executor, não do texto; vale o mesmo conserto `⌊·⌋` (`α ≈ 8,02` em `N = 1000`, `RES-T-294` §5.4). (b) `λ₂ = 0,25` de `RES-T-292` §4.2 (ii) não é cota inferior de `f''` com `B = 2,001D` (mínimo exato `0,249625`; `OP-987`); o teorema pede que **exista** `λ`, e `λ = 0,2496…` serve. Os expoentes `11/24` e `3/7` **não mudam** (`expoentes-t293.js` reexecutado: 107 `OK`, 0 `FALHA`). O defeito dos extremos tem `OP-991`.
- **O que continua faltando.** O Teorema A.6 de Graham–Kolesnik (apêndice) **não foi fornecido nem lido**: que a forma citada por outros artigos seja a de Vaaler é inferência. Fouvry–Iwaniec segue **substituído** pelo Lema C (`T-293`); Ma–Wu e o LWY publicado, **não lidos** (`OP-985`). A identidade de Vaughan e a classificação em tipos I e II são **leitura**; a conferência por enumeração é `T-295`. O pré-registro de `RES-T-294` só é verificável pelo cabeçalho dos scripts.
- **Comandos.** `node research/tarefas/T-294/outbox/codigo/vaaler-original.js` e `…/vdc-hipoteses.js`; `node research/tarefas/T-293/outbox/codigo/expoentes-t293.js`. Numérico: tamanho finito, apoio, não prova.
- **Estado.** H1\* continua **hipótese**. Pendência de leitura de Vaaler (Teorema 18) e de van der Corput (Teorema 2.2) **fechada**; o resto da lista acima segue aberto. O critério (a) deste lab continua sem desfecho `resolvida`, e a barra de `AGENTS.md` §2.5 não é substituída por esta nota.

### Atualização T-295 (2026-11-23): tarefa encerrada pelo critério de morte; identidade de Vaughan reproduzida; H1 segue hipótese

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t295`). **Não altera nenhum grau de certeza das notas acima.** `T-295` falhou por critério de morte (leitura literal), **sem cadeia quebrada**, e o que a entrega trouxe fica na `outbox` como resultado de rigor R2, **não integrado**.

- **O que mediu.** `node research/tarefas/T-295/outbox/codigo/vaughan-faixas.js completo` (Node v26.7.0; o integrador reexecutou: `exit 3`, saída sem diferença contra `tabelas/` após `tr -d '\r'`) reproduz a identidade de Vaughan `A₁ + A₂ + A₃ = Λ` com `U = V = D^(1/3)` **exatamente** (vetores inteiros, `0` falhas) e em ponto flutuante com erro `3,553e−14 ≤ 1e−12`, em `1315` valores de `D` (grade, até `238329`) e `8561421` valores de `n ∈ (D, ⌊2,001D⌋]`. Esse é o conteúdo genuíno, e o parecer o confirma. Com `expoentes-cadeia.js` (frações exatas, saída idêntica), `11/24` e `3/7` seguem **dadas** as cotas de `RES-T-292`.
- **Por que falhou.** `tarefa.md` escreve o tipo II em `[D^(1/3)/2, 2D^(2/3)]`; essa é a faixa de rótulos de blocos de `RES-T-292` §4.3, e §4.1 delimita os elementos em `2,001·D^(2/3)`. Com a faixa da tarefa há `83` pares ativos fora (`n ∈ (2D, 2,001D]`); com a de §4.1, `0`. A causa é dupla: a constante `2` contra `2,001` **e** o domínio de `n`, que a tarefa não fixa (com `n ≤ 2D` o critério não dispara; `RC-T-295`, achado 3). O executor declarou o domínio no manifesto antes de medir. Julgado pela letra: critério não se muda depois do resultado, como em `T-292`.
- **O que segue sem comando (`RC-T-295`).** Que a classificação de §4.1 seja "confirmada" **não** está medido: o "`0` fora de §4.1" decorre das definições (`m³ > D` e `mk ≤ 2,001D` dão `k < 2,001·D^(2/3)`), e a enumeração não conta `|c(r)| ≤ log r`, o coeficiente `1` em `k` no tipo II de `A₂` nem `|β(e)| ≤ log e`. "Todos em `D = c³−1`" descreve a grade: com `D` contíguo há `5635` valores de `D` ativos fora de `c³−1` em `[2000, 300000]` [relato: `RC-T-295`, `act.js` do crítico no scratchpad dele; o integrador não reexecutou]. "O deslocamento é necessário" vale só dado `U = V = D^(1/3)`; a divisão `U = V = D^(1/6)` fica em `OP-992`. A comparação com a forma clássica por comando, o A.6, Ma–Wu e o LWY publicado seguem abertos (`OP-985`).
- **Estado.** H1\* continua **hipótese**; o passo "classificação em tipos I e II" de `RES-T-292` §4.6 **continua leitura** no que carrega peso para as cotas. O critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).

### Atualização T-296 (2026-11-23): cotas de coeficiente e rearranjo da decomposição de Vaughan conferidos por enumeração; critério de morte não disparou; H1 segue hipótese

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t296`) como entregue em `RES-T-296`, com o parecer `RC-T-296` (`critico-t296`, severidade menor, sem bloqueante) já incorporado. Não altera o critério de encerramento nem as notas anteriores. **Estado de `T-296`: `passou`, no sentido de execução: o critério de morte pré-registrado não disparou.** **O grau de certeza de H1 não sobe a claim.**

- **O que mediu.** `node research/tarefas/T-296/outbox/codigo/vaughan-cotas.js pequeno` e `… grandes` (Node v26.7.0), com `U = V = D^(1/3)` (`b ≤ U` testado como `b³ ≤ D`), `n ∈ (D, ⌊2001D/1000⌋]`, em `D` = **todo inteiro** de `27` a `3000` e mais `10^4`, `10^5`, `123456`, `999999`, `10^6` (`6739839` valores de `n`, duas execuções). Definições copiadas de `RES-T-292` §4.1 no manifesto antes de medir; `c(r)` e `β(e)` calculados **pela definição**, sem reaproveitar o código de `T-295`. O integrador reexecutou `controles`, `pequeno` e `grandes`: `sha256` do código igual ao do evento 6, saídas sem diferença contra `tabelas/` após `tr -d '\r'`, salvo o campo `tempo=` de duas linhas de `grandes`.
- **(a)** `|c(r)| ≤ log r` para **todo** `r ≤ ⌊D^(2/3)⌋`: `0` violações; maior excesso `1,776e−15`; a cota é **justa**, com igualdade em `44330 + 980` pares `(D, r)`. A igualdade vale para `r` primo `≤ V` (e `p^j ≤ V`), **não** para primo com `V < r ≤ D^(2/3)`: nesses `c(r) = 0` (o crítico mediu `D = 1000`: `0` de `21` primos em `(10, 100]` com `c(r) ≠ 0`); a frase de `RES-T-296` §5 (i), "igualdade em `r` primo `≤ D^(2/3)`", está **errada** neste ponto e fica corrigida aqui (`RC-T-296` achado 1). **(b)** `|β(e)| ≤ log e` para todo `e ≤ ⌊2001D/1000⌋`: `0` violações. **(c)** `A₁ + A₂ + A₃ = Λ(n)` coeficiente a coeficiente em vetores inteiros de `log p`: `0` falhas em `6739839` valores de `n`. **(d)** pares ativos (coeficiente não nulo) de `A₃` com `b ∈ (U, B/V]` e `e ∈ (V, B/U]` e de `A₂` com `r ≤ D^(2/3)`: `0` fora; nenhum divisor `r > D^(2/3)` de `n` tem parcela `(b,c)`.
- **Controle positivo, e o que ele não cobre.** Sinal de `A₂` trocado, índice de `A₂` com `r < D^(2/3)/2`, limite de (a) por `0,5·log r`, limite de (b) por `0,5·log e` e faixa de `A₃` reduzida a `(U, B/(2V)]` **falham os cinco** em `D ∈ [27, 700]`; a faixa de `A₃` é atingida (`28` valores de `D` têm `b` na cota). Esses controles pegam erro de **valor** (sinal, índice, limite, faixa), **não** erro de **domínio**: o crítico mostrou que `B + 1` e `n` desde `D + 2` passam sem disparar, porque identidade e cotas valem para qualquer `U, V, B`; a fidelidade ao domínio repousa nas guardas `BigInt` de `limites()` e no confronto com `tarefa.md`, não nos controles (`RC-T-296` achado 2). O "float independente" de `RES-T-296` §1 e §3.2 usa o **mesmo crivo** do verificador: é uma **segunda camada**, não conferência independente (achado 3); a independência vem da reprodução do crítico, abaixo.
- **O que isso vale, e o que não vale.** (a), (b), (d) e o rearranjo (c) têm **prova de uma a cinco linhas** (desigualdade triangular contra `Σ_{c|r} Λ(c) = log r`; partição de `Σ_{bc|n} μ(b)Λ(c)` por `b ≤ U` e `c ≤ V`, com `Σ_{b|m} μ(b) = [m=1]`), do executor e **refeitas linha a linha pelo `revisor-critico` em `RC-T-296`, sem achado de mérito**; segundo o parecer, a enumeração foi reproduzida em outra implementação (crivo linear próprio, convolução aditiva) em `17` valores de `D`, incluindo `D = c³` e `D = c³ ± 1`, com `0` violações e erro máximo `5,7e−14`; **o integrador não reexecutou esse código do crítico**. A enumeração confere a **transcrição das definições para código** e a ausência de erro de corte; não acrescenta evidência analítica além das provas, como `RC-T-295` achados 1 e 2 já indicavam. Isso fecha o que `RC-T-295` achado 2 listava como não contado: `|c(r)| ≤ log r`, `|β(e)| ≤ log e` e o coeficiente `1` em `k` no tipo II de `A₂` (que é consequência de `c(r)` não depender de `k`).
- **O que continua sem comando ou sem leitura no original.** (i) A derivação do rearranjo **não foi comparada** com o texto de Vaughan (1980, fórmula (3)), **não lido**; só com a identidade de Möbius (o crítico recusou a oportunidade de abrir isso à parte; a atribuição fica como linha de andamento em `OP-985`, ato do planejador). (ii) As cotas de soma de `RES-T-292` §§4.2–4.3 (Vaaler, van der Corput, separação) e os expoentes `11/24` e `3/7` seguem **dadas as cotas**: `expoentes-cadeia.js` de `T-295` transcreve as fórmulas, não as refaz. (iii) Teorema A.6 de Graham–Kolesnik, Ma–Wu e o LWY publicado, não lidos (`OP-985`). (iv) A divisão `U = V = D^(1/6)` (`OP-992`). (v) A derivação inteira segue reconstrução de um agente. (vi) A enumeração é em `2974` valores contíguos de `D` mais cinco: para "todo `D`" valem só as provas.
- **Estado.** H1\* continua **hipótese**. O passo "cotas de coeficiente e rearranjo da decomposição" de `RES-T-292` §4.1 passa de "leitura minha, sem comando" a **comando mais prova curta revisada pelo crítico**; o resto da cadeia fica como acima. O critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).

### Atualização T-291 (2026-11-24): precedência local e externa da forma; a parcela η(1/2) é teorema publicado de Sárközy (1985)

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t291`) como entregue em `RES-T-291`, com o parecer `RC-T-291` (`critico-t291`, severidade maior, sem bloqueante, dois maiores e três menores) já incorporado aqui; o corpo acima não é reescrito. Onde `RES-T-291` (§1 itens 2, 3 e 5, §5 último parágrafo, §6.3 e §7) e o parecer divergem, vale o parecer. **Nenhum grau de certeza sobe a claim.**

- **Zero registrado, com denominador.** Portão de Precedência (`portao-precedencia.js`, função `buscar`, Node v26.7.0, via driver do executor), duas rodadas (47 e 32 termos), `26 949` arquivos UTF-8 de `research/` e `fontes-legadas/`; `93` não-UTF-8 não lidos (nenhum PDF foi buscado por dentro); vinte controles positivos da mesma grafia reencontrados (`tabelas/portao-denominador.txt`, `tabelas/portao-controles.tsv`). O crítico reproduziu os zeros por outro motor (`git grep -I -l -E`, git 2.47.1.windows.2, `27 093` arquivos rastreados): `square part`, `Broughan`, `Jutila`, `smooth part` = 0, controle `Sárközy` = 492 arquivos. Eu não reexecutei o Portão. Zeros por casamento de token inteiro (`1.10489`, `1.4603545`, `partial factorization`) **não** contam como ausência (`RES-T-291` §3; defeito do instrumento em `OP-994`).
- **Conhecido, com crédito: a parcela η(1/2) de θ = 1/2.** É teorema de **Sárközy (J. Number Theory 20, 1985, 70–80)**, enunciado por **Sander, Mathematika 39 (1992) 25–36**, §1 e Teorema 1, pp. 25–26 `[LIDO pelo crítico — §1 e Teorema 1 e Lema 1; fórmulas lidas na imagem das páginas; sha256 do PDF c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8]`: o maior quadrado que divide `C(2n,n)` é `s(n)²` com `ln s(n) ∼ C√n`, `C = (√2/2 − 1)ζ(1/2)`; logo `ln(maior quadrado) = 2C√n = η(1/2)·√N` com `N = 2n` (identidade algébrica, conferida pelo crítico em `crit-sq.js`: `0,8554558653879566` contra `0,8554558653879564`). **Sárközy no original não foi lido.** O `ln s(n)` do MathWorld é o `ln(s²)` desta notação, isto é, o log do **maior quadrado**; a identificação vem de Sander, não da conferência numérica.
- **Não achado (não é "inédito").** O `1/2` (a parte livre de quadrados dos primos `≤ √N`, `S_sf/√N`), a soma `C_inf(1/2) = 1/2 + η(1/2)` inteira, a forma geral `C_inf(θ)` e os multinomiais: nenhuma fonte aberta ou local trouxe. O `1/2` não sai de Sárközy, porque o maior quadrado não vê primos com `v_p = 1` (parecer, achado 2c; verificação por leitura, sem comando). Du–Lagarias (arXiv 2006.15439) e Du–Lagarias–Yangjit (arXiv 2112.14422) foram lidos no corpo, com a profundidade de `RES-T-291` §4 (provas de §§2.2–4 e §§4–9 só por palavra-chave), e tratam `G_n` na escala `n`: não trazem a constante. **Não lidos:** Sárközy 1985, Granville–Ramaré 1996, Erdős–Graham–Ruzsa–Straus 1975, Broughan 2002 (A10), Ma–Wu (Period. Math. Hungar.). Isso **não** estabelece ausência.
- **Conferência numérica.** `node research/tarefas/T-291/outbox/codigo/sarkozy-conferencia.js` (Node v26.7.0; reexecutei: saída sem diferença contra `tabelas/` após `tr -d '\r'`; sha256 dos três `.js` iguais aos do evento 6): `S_sq/√n` contra `(√2−2)ζ(1/2)` com erro relativo `11,0 % → 0,39 %` em `N` de `1,5e6` a `1,6e14`; o limiar pré-registrado de `1,0 %` **não foi cumprido** em `N ≈ 1,4e12` (`1,08 %`; a saída do script diz "falhou") e foi cumprido em `1,6e14`. O "passou" de `RES-T-291` é o rótulo do critério de morte da **tarefa**, não do script. `S_sf/√N = 0,49992` em `N ≈ 1,6e14`. Rigor R1.
- **Decomposição.** `η(1/2)√N` é o limite de `S_smooth − S_sf`; `S_g1/√N` e `S_sf/√N` medem `0,49981` e `0,49992`. A equivalência com a parcela `i ≥ 2` de `T-288` é exata só se `S_g1 − S_sf = o(√N)`; as duas decomposições (`S_g1 + S_{i≥2}` e `S_sq + S_sf`) coincidem só no limite.
- **Pistas abertas.** `OP-993`: Sander, J. reine angew. Math. 430 (1992) 1–20, **Teorema 3** (p. 14; `[LIDO pelo crítico — só enunciado e introdução; prova não lida; sha256 d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6]`), equidistribuição de `{x/p^j}` sobre primos `p ≤ P ≤ x^{1/J}` com erro de potência, **possível** fonte de H1 (leitura do crítico, **não afirmada**; falta a definição de `A(P,x)`, a prova e se `x` é qualquer inteiro). Sander, J. Number Theory 46 (1994) 372–384, sobre multinomiais: **não lido**, condicional a Artin segundo snippet. Seguem abertas `OP-985` (Ma–Wu, LWY publicado) e `OP-994`; `T-297` mede a decomposição em `C(n,k)` e multinomiais (comando, não prova).
- **Estado.** `C_inf(1/2)` inteira e a forma geral seguem **hipótese do Guilherme Farias Lima**, sem enunciado publicado achado; só a parcela `η(1/2)` fica marcada como teorema de outro autor. H1\* continua **hipótese**. O critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).

### Atualização T-298 (2026-11-24): Sander (Crelle 430, Teorema 3) dá a H1\* uma dedução curta, sustentada no mérito (RC-T-298); H1\* segue hipótese

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t298`) como entregue em `RES-T-298`, com o parecer `RC-T-298` (`critico-t298`, severidade maior, sem bloqueante, um maior e cinco menores) já incorporado aqui; o corpo acima não é reescrito. **Nenhum grau de certeza sobe a claim.**

- **Fonte.** Sander, J. reine angew. Math. 430 (1992) 1–20, Teorema 3 (p. 14). Para `2 ≤ P ≤ x^(1/J)`: `D(σ; P, x) = σ_1⋯σ_J π(P) + O((P^(1 − cA(P,x)) + P^((J+2)/2 + ε) x^(−1/2)) (log x)^(4J))`, com `A(X,Y) = (log X / log Y)²` (definida na §2, p. 2, e não na §3 como diz o texto de `OP-993`) e `c > 0` **não explícito**, `c = c(ε)` (Mathematika 39, Lema 1). Sem hipótese de classe sobre `x`. Profundidade: `[LIDO — Crelle 430, pp. 1–16 pela imagem pelo executor; pp. 2, 13, 14, 15 e 16 conferidas pela imagem pelo crítico (enunciado, Teorema 2 com a soma parcial, prova (31)–(38)); Lemas 1–8 e Teorema 2 tomados como publicados, Karatsuba [8] não lido; pp. 17–20 só pelo texto extraído; sha256 d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6 conferido]`.
- **Dedução (`RES-T-298` §5), revista por outro ator.** Com `J = 1`, `P = ⌊√N⌋` e `x ≥ θ₀N` (`x = ⌊θN⌋`, `θ` fixo): `A(P,x) → 1/4`, o erro é `O(N^(1/2 − c/8 + o(1)) + N^(1/4 + ε/2) (ln N)^5)` contra `π(P) ≍ √N/ln N`. A identidade de camadas `Σ_{p≤t} ψ(x/p) = −∫_0^1 E(σ; t) dσ` (`E = D − σπ`) e a soma de Abel com peso `ln p` dão `Σ_{p≤⌊√N⌋} ln p · ψ(x/p) = O(N^(1/2 − δ))`, `δ > 0` **não efetivo**, isto é, **H1\***. A uniformidade do `O(·)` em `σ`, que o enunciado não afirma, o crítico a leu da prova (eqs. (31)–(38): `σ` só entra em `A_j, B_j`; o termo `R` é independente deles) e ela sobreviveu. Duas correções do parecer: (i) `c = c(ε)`, e a condição suficiente sobre `γ` (com `Δ = P^(−γA)`) é `(4+J)γ + c ≤ 1/6`, não `4γ + c ≤ 1/6`, porque o erro vem multiplicado por `Δ^(−J)` nos três termos; a conclusão não muda, há folga de potência; (ii) a borda `σ > 1 − 4Δ` não está na prova impressa e **fecha por monotonia de `D(σ)`** (`|E(σ)| ≤ |E(1−4Δ)| + 4Δπ(P)`, com `Δπ(P) ≤ P^(1−γA)`, dentro do erro); isso não está escrito em Sander nem em `RES-T-298`, é do crítico.
- **O que muda e o que não muda.** O passo 1 de `OP-981` deixa de depender só da Proposição 4.1 de LWY (preprint v1): LWY e a cadeia `T-290`, `T-292` a `T-296` passam a rota independente com expoente explícito, e `T-289` deixa de ser o único caminho (`OP-984`). A cota de Sander é **qualitativa, sem constante explícita, e não testável** nas escalas do projeto: o valor `ln x > 86.41` onde `x^(1/4)(ln x)^4` cai abaixo de `π(P)` vale só com constante implícita `1`, `ε = 0` e `π(P) ≈ P/ln P` (`tabelas/sander-discrepancia.tsv`; `√π·KS` de 0.6712 a 1.3596 e `S1/√N` de 8.796e-3 a −5.097e-5 em módulo, tabela de sanidade que não testa a cota).
- **`η(1/2)`.** Mathematika 39, Teorema 1 `[LIDO — pp. 1–4 pela imagem; pp. 25–26 do periódico conferidas pelo crítico]`, `a = 2`, `d = 0`: `log s_2 = C_2 √n + o(√n)`, `C_2 = (√2/2 − 1) ζ(1/2)`; com `N = 2n`, `ln(maior quadrado) = √2·C_2·√N = η(1/2)√N` (`node research/tarefas/T-298/outbox/codigo/sander-conversao.js`: 0.6048986434, diferença −1.11e-16; reexecutado pelo integrador, saída igual a `tabelas/`). Confere com C-091. **Ausência do `1/2`:** o `1/2` (parte livre de quadrados) não consta nos Teoremas 1 e 2 (`[LIDO — pp. 1–4]`) nem em busca no texto extraído das pp. 5–12 (GNU grep 3.0, 1 arquivo, controle positivo `q_a`); as pp. 5–12 de Mathematika 39 não foram lidas linha a linha, e o texto extraído perde as fórmulas. Sárközy 1985 segue não lido.
- **Estado.** H1\* continua **hipótese**: a dedução está sustentada no mérito (`RC-T-298`, sem bloqueio), o que não substitui a barra de `AGENTS.md` §2.5; promoção a claim é outro ato. A forma geral e `C_inf(1/2)` inteira seguem hipótese do Guilherme Farias Lima. Crédito externo: J. W. Sander (Teorema 3 e Lema 1) e A. Sárközy (1985, via Sander).

### Atualização T-299 (2026-11-24): a cadeia compõe numa prova única, condicional; rascunho de claim pronto, claim NÃO criado; H1\* e a forma seguem hipótese

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t299`) como entregue em `RES-T-299` (`cientista-t299`), com o parecer `RC-T-299` (`critico-t299`, severidade menor, sem bloqueante, seis menores) já incorporado aqui; o corpo acima não é reescrito. **Nenhum grau de certeza sobe a claim.**

- **A cadeia compõe.** `prova.md` junta em sete passos o Teorema A (passo `i ≥ 2`, `RES-T-288`), a redução do passo `i = 1` a `H(x)` e H1\* por Sander (Crelle 430, Teorema 3, via `RES-T-298` revista por `RC-T-298`). O crítico refez a álgebra de composição (decomposição `S_1 + S_2 + R_3`, sinais dos `k+1` termos de `H`, o `(k−1)/2` de `{t} = ψ + 1/2`, `c_2` por Mellin) e o critério de morte da tarefa **não disparou**. Reexecutado pelo integrador: `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js` (Node v26.7.0) dá saída idêntica a `tabelas/verificar-cadeia.saida.txt` (`diff` após `tr -d '\r'` vazio; sha256 do código `ced98bc4…a6637a`, da saída `f0f5896a…c7c33`, iguais aos de `prova.md` §8); ground truth `π(1e5) = 9592`, `π(1e6) = 78498`, `ζ(1/2)` OK; falhas de identidade `0` em 12 casos.
- **Enunciado exato.** `θ_1..θ_k` racionais em `(0,1)` de soma 1, `k ≥ 2`, `M` o menor inteiro com `Mθ_j ∈ ℤ`, `N ∈ Mℤ`, `C(N) := N^(−1/2) Σ_{p ≤ √N} v_p(N!/(x_1!⋯x_k!)) ln p`, `x_j = θ_j N`; então `C(N) → (k−1)/2 − ζ(1/2)(Σ√θ_j − 1)`. **Limite, sem taxa:** o `δ > 0` de `H(x) = O(N^(1/2−δ))` é **não efetivo** (`c = c(ε)` de Sander). `θ` irracional, e a identidade de quantidades entre `C(N)` e `ln A_n/√(2n)` de `C-091`, ficam **fora do que foi provado** (`prova.md` §6 item 5; `OP-1000`).
- **Correções do parecer que valem sobre `prova.md` (A1 a A4; a outbox é congelada e não foi reescrita).** (A1) O expoente `c/32` de `prova.md` §3 passo 5d(iii) e da §5 **não sai da justificativa dada**: em `[√P, P]`, `t^(−cA) ≤ P^(−c/32)`, e a integral dá `N^(1/2 − c/64 + o(1))`; nenhuma nota deve repetir `c/32`, e a conclusão fica **"`δ > 0` não efetivo"**, que vale com qualquer das constantes. (A2) A frase "uniformidade em `σ` lida por três atores independentes" **não vale**: são `RC-T-298` (pp. 13–16), o executor de `T-299` (pp. 14–16) e `RC-T-299` (pp. 2, 13–16); `RES-T-298` e `RC-T-298` são execução e crítica da mesma tarefa. A uniformidade segue **leitura da prova, não enunciado de Sander**. (A3) A coluna "P1 falhas" de `verificar-cadeia.js` é **tautológica** (`vL` e `vG` somam a mesma expressão termo a termo); só **P2** (`g(p)` contra restos `x mod p`) e **P3** (soma direta contra Abel) medem algo, e o contador independente de `v_p` é o de `RC-T-288` (dígitos de Kummer, 6 casos). "0 falhas em 12 casos" no passo 0 não é medição de Legendre. (A4) A varredura de bloqueantes abertos (condição 2) foi feita pelo crítico: GNU grep 3.0, `376` pareceres, nenhum bloqueante aberto contra `T-288`, `T-291`, `T-298`, `T-299`, `OP-981` ou `C-091`.
- **Rótulo proposto, não aplicado a nada.** `tipo_enunciado: afirmacao_condicional` (conclusão dependente de Sander tomado como publicado, uniformidade lida da prova); `estado_epistemico: apoiado`; `rigor: R2`; `modo_sustentacao: argumento_teorico, referencia_primaria, evidencia_computacional`; `originalidade: nao_avaliada`. O crítico conferiu contra `taxonomia/` (`teorema` e `demonstracao_formal` exigem `formal.prova` completa, que não há). `limite` também seria válido; escolha do futuro criador do dossiê. O `tipo_enunciado: teorema` no front matter de `prova.md` contradiz isso e é **lapso de rascunho**, não rótulo de registro; vale `afirmacao_condicional`.
- **Estado da barra (`AGENTS.md` §2.5).** Condição 1 (artefato regenerável): cumprida. Condição 2 (nenhum bloqueante aberto): cumprida (A4). Condição 3 (parecer de mérito, ator distinto do executor): `RC-T-299`, que não derrubou a cadeia. Condição 4 (conformidade): este ato, conferida na entrega (digests, script reexecutado, parecer de outro ator). **O claim não foi criado.** Conferi por comando que não existe rito nem ferramenta para criar claim **nativo** (não migrado do legado): `git ls-files` sobre `research/governanca`, `research/migracao`, `research/ferramentas`, `research/schemas`, `research/taxonomia` e `MANIFESTO.md` = 217 arquivos (git 2.47.1.windows.2, GNU grep 3.0); `git grep -n -E "nativ[oa]s?\b"` nelas acha só `alternativ*`/`inativ*`, um inventário legado e um comentário de schema sobre comentário "nativo" de linguagem, nada sobre claim; `claim novo|criar claim|ID novo|próximo ID` sem acerto relevante; as únicas ferramentas que escrevem em `research/evidencias/brain/` são `migrar.js` e `preparar-linhagem.js`, que operam entidade legada com linha em `propriedade.md` e no `REGISTRY` legado; controle positivo: `git grep -c "alternativ"` reencontra `DEC-006` e `DEC-011`. Inventar o rito é proibido ao integrador (papel §11, "integrar claim … sem a autorização exigida"). Por isso a entrega é aceita como **rascunho de claim pronto, à espera de `OP-1001`** (decisão do planejador sobre raiz e ID).
- **O que falta para virar claim.** (1) `OP-1001`: existir rito para criar claim nativo; (2) corrigir A1 a A3 no rascunho **no ato de criar o dossiê** (a letra do dossiê não pode carregar `c/32` nem "três atores"); (3) acrescentar `Node v26.7.0` em "ambiente" (o schema exige) e a varredura de bloqueantes (A4) em Proveniência; (4) a decisão sobre `originalidade` é humana, após busca, e segue `nao_avaliada`; (5) a identidade com `C-091` (`OP-1000`) é pergunta separada. Caixas-pretas que continuam: Lemas 1–8 e Teorema 2 de Sander via Karatsuba [8] (não lido), Mathematika 39 Lema 1, e os resultados de livro-texto de `prova.md` §4.
- **Transferência (papel §10).** Estrutura abstrata: `Σ_{p ≤ N^(1/i)} ln p · F(N/p^i)` com `F` periódica de variação limitada, `i ≥ 2` por Mellin e TNP, `i = 1` por equidistribuição de `{x/p}`. Frentes candidatas: ruído de Kummer em dimensão maior (`C-073`, `C-094`, `OP-978`). Custo baixo (horas) com `g` trocada, mas é preciso conferir que `x` fica em `[θ_0 N, N]`. Risco de falsa analogia **médio** (a cota de Sander é não efetiva e a forma de `F` muda). Gera hipótese nova, não claim; nada foi aberto aqui porque `OP-978` já cobre.
- **Estado.** A forma e H1\* continuam **hipótese do Guilherme Farias Lima**, com fonte publicada e dedução sustentada no mérito (`RC-T-298`, `RC-T-299`); o que esta tarefa acrescenta é a composição única e conferida, não promoção. Crédito externo: J. W. Sander (Teorema 3 e Lema 1) e A. Sárközy (1985, via Sander).

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Extrapolação assintótica ancorada `C(theta,n) = C_infinito(theta) + a/ln(mn)`: **refutada numericamente** neste lab. A medição robusta de `C(1/2,N)` estabiliza em ~1,14 e **não** converge para 1,1049 entre `N=10^4` e `3.10^6` (erro 2,7-4,4%); a extrapolação é instável (1,115 com 6 escalas, 1,075 com as 3 maiores). Critério pré-registrado `< 0,5%`: **FALHOU**. Escalar para `10^8-10^9` não resolve — a convergência é logarítmica-lenta e o erro ficaria em ~2%.

- A parábola `C(theta) ~ 0,76 + 1,65.theta(1-theta)` como lei: dá `C(1/2) = 1,1725` contra o valor **exato** `1,1049` (`C-091`) — 6,1% de erro na única âncora exata, e os coeficientes `(A,B)` derivam com `n` (fits pré-assintóticos, verificado até `n = 1,2.10^6`). Serve como forma a testar, nunca como resultado.

- Lei linear homogênea `(k-1)C` para o multinomial: **REFUTADA** (desvios de até 11,3% em `k=5,6`) e retratada em `R-04`.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->

## research/governanca/protocolos/claim-nativo.md

---
id: research.protocolo.claim-nativo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Claim nativo — criar claim que não nasceu do legado

Este protocolo é o único rito para um claim que **não tem linha no `REGISTRY` legado**. O único
rito de entrada que existia, [[research/governanca/protocolos/migracao-entidade.md]], trata
entidade que já está no legado, e continua sendo o único para ela. Os dois não se misturam: um
dossiê que tem `legado_id` é migração; um que não tem é nativo.

Ele só **acrescenta** passos. Nenhuma das quatro condições de `AGENTS.md` §2.5 é dispensada ou
reescrita aqui, e a conferência de propriedade de [[research/migracao/propriedade.md]] não muda.
Este arquivo é norma de governança (nível 2, [[research/governanca/PAPEIS.md]] §7, que fixa nível
3 para `AGENTS.md`, `escalada-ao-dono.md` §1 e `DEC-009` e nível 2 para o resto de
`research/governanca/`): mudá-lo exige tarefa com critério de morte, parecer de mérito e
conformidade, como qualquer protocolo. **Este protocolo, a guarda do §11 e o conserto de
`projetar.js` entram no mesmo ato de instalação**: sem a guarda, o §10 seria promessa sem código.

## 1. O que é um claim nativo, e como se lista

Claim nativo é o dossiê `research/evidencias/brain/C-NNN/evidencia.md` **sem** o campo
`legado_id`. Para listar:

```bash
grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md
```

Medido em 2026-11-24 (GNU grep 3.0): 76 dossiês `C-*`, 76 com `legado_id`, **0** nativos. O
controle positivo da mesma varredura (`grep -l -E '^legado_id:' …`) reencontra os 76. A saída
vazia do primeiro comando é o estado de hoje, não uma ausência a ser tomada como garantia: conte
o denominador sempre. Esta listagem **é** o registro dos nativos; não existe segundo ledger.
`legado_id` não é salvo-conduto: a guarda do §11 (K1) reprova dossiê cujo `legado_id` difere da
pasta ou cujo ID não está no `REGISTRY` legado nem em `propriedade.md`.

## 2. Raiz e ID

- **Raiz:** `research/evidencias/brain/`. Quatro ferramentas trazem o caminho escrito no código
  (`git grep -n -E 'evidencias/brain' -- research/ferramentas` acha `migrar.js`, `projetar.js`,
  `projetar-espinha.js` e `sobrepor-nota.js`, esta na allowlist de dossiê), e a rota
  `/api/brain/claims/(C-\d+)/doc` de `brain.js` só atende ID no formato `C-NNN`; outra raiz ou
  outro prefixo seria mudança de ferramenta, que o rito não precisa.
- **Namespace:** o mesmo `C-NNN`, continuando a numeração. A origem do claim se reconhece pela
  **ausência** de `legado_id`, não pelo prefixo. A única colisão possível é com um claim do
  `REGISTRY` legado, e ela é conferida no passo 6 e excluída: o `REGISTRY` tem 80 claims, o maior
  é `C-112`, e `git log -1 -- fontes-legadas/brain/REGISTRY.md` devolve o commit `e11181c3` de
  2026-08-26: nenhum commit posterior altera o arquivo, e a pasta que o escrevia (`legacy/`) saiu
  do repositório nesse dia (`AGENTS.md` §4).
- **Quem atribui, sem colisão:** o integrador que cria, e só ele, **reservando a pasta**. O ID é
  `max(C-NNN em research/evidencias/brain/, C-NNN no REGISTRY) + 1`, e a reserva é um `mkdir`
  **sem `-p`**: se a pasta já existe, o `mkdir` falha e outro ator tomou o número — recalcule. No
  Windows PowerShell 5.1, `New-Item -ItemType Directory` e `mkdir` **também falham** quando a
  pasta existe (medido por `RC-T-300`); só `-Force` os torna idempotentes, e por isso `-Force`
  e `mkdir -p` são **proibidos** na reserva.
  **Escopo da reserva:** vale para **uma árvore de trabalho**. Duas worktrees ou clones
  distintos não se enxergam, e o `mkdir` de cada um tem sucesso com o mesmo número; a colisão só
  aparece no merge. O rito não resolve isso — hoje há uma árvore. Pasta **vazia órfã** (reservada
  e não preenchida) é removida ou reutilizada **no mesmo ato**, nunca deixada para o ator seguinte.
- **Hoje o próximo é `C-113`**, e só vale se os comandos do passo 6 disserem o mesmo no instante
  da criação.

## 3. Propriedade — não há linha em `propriedade.md`

O dossiê nativo **não** ganha linha em `research/migracao/propriedade.md`. Três razões medidas
(`research/tarefas/T-300/outbox/resultado.md`, §1):

1. `validateOwnership` exige `origem_legada` e `hash_legado` em **toda** fase; uma linha para claim
   nativo teria de declarar uma origem que não existe, e o conferidor aceita qualquer arquivo
   existente com hash certo — uma linha apontando o `REGISTRY` para um ID que ele não contém, ou o
   próprio dossiê para si mesmo, passa. Aceitar o que o conferidor aceita seria **declarar origem
   legada falsa**: justamente o dual-write que a propriedade existe para impedir.
2. Na fase `migrada`, com o dossiê como a própria origem, cada acréscimo legítimo ao dossiê
   mudaria o hash e reprovaria o portão (`origem legada mudou depois do hash registrado`).
3. **`C-020` não é precedente de nativo.** Ele tem `legado_id: C-020` e linha no `REGISTRY`
   (`grep -c -E '^\| C-020 ' fontes-legadas/brain/REGISTRY.md` → 1), e não tem linha em
   `propriedade.md` (→ 0): é uma **anomalia conhecida** (`OP-007`, `T-175`), isto é, claim
   legado cuja linha de propriedade nunca foi criada. Não use `C-020` como modelo; a guarda do §11
   trata a ausência de linha com `legado_id` ausente do `REGISTRY` como achado (K1).

O que declara a autoridade é o próprio dossiê (`origem_claim: nativa` no cabeçalho) e a
**exclusão ativa** do passo 6: o ID não está no `REGISTRY` e não está em `propriedade.md`. Quem
quiser dar linha de propriedade a nativo no futuro precisa mudar `propriedade.js`, que é decisão
de norma e não deste rito.

Efeitos medidos, que o rito aceita e declara:

- O nativo **não aparece** em `fronteiras.md` e `objetivos.md` de `projetar-espinha.js`, as
  projeções que alimentam o planejador e o diretor (`RC-T-300` achado 5): `projetar-espinha.js` só lê dossiê com linha em
  `propriedade.md` e seção `Estado legado`. O claim existe e não é visto por quem decide a fila;
  ver o nativo exige ler `graph.json`/`index.md` ou listar com o comando do §1.
- Ele **entra** em `graph.json` e `index.md` de `projetar.js` como `so_research` (e, sem o conserto
  de uma linha de `projetar.diff.txt`, derruba `renderHtml`).
- `validateCriticalReviews` (`validar.js`) só confere entidade com linha em `propriedade.md`, então
  **não alcança** o nativo: parecer `bloqueante` aberto contra ele só é conferido por
  `revisao-critica.js bloqueios`, a cada promoção.
- Os campos `origem_claim`, `tarefa_origem`, `parecer_merito`, `conformidade_evento`,
  `ator_executor`, `ator_critico`, `ator_criacao` e `rascunho_sha256` não estão em
  `research/schemas/`: a lacuna de schema fica registrada como oportunidade, e a guarda do §11 é
  hoje a única que os lê.

## 4. Quem cria, e quando

**O `revisor-integrador`**, em ato posterior à aceitação da entrega e distinto dela. O ator que
cria (`ator_criacao`) é diferente do executor **e** do crítico — as mesmas exclusões da
condição 4. Dois momentos, e o primeiro **não cria claim**:

1. **Candidato.** A tarefa que produz o resultado entrega, na `outbox/`, `evidencia.md` no molde
   do §9, com `<N>` no lugar do ID (o executor não escolhe ID e não escreve em
   `research/evidencias/`). O parecer de mérito cobre o enunciado **e a classificação** e declara
   a entrega *candidato a claim nativo*. O integrador aceita (`accept_delivery`) e nomeia, no
   `--reason`, as quatro condições (§5). Isto certifica a barra naquele dia; não cria nada.
2. **Criação.** Passos do §6, que **reconferem** as condições no instante da criação.

## 5. As quatro condições, nomeadas por evento ou parecer

Cada uma aparece no dossiê (campo do cabeçalho) e na entrada 1 do histórico, com o comando:

| condição de `AGENTS.md` §2.5 | prova exigida | onde fica registrada |
|---|---|---|
| 1. artefato regenerável | script + comando + saída reexecutados pelo criador; `sha256` (LF) do código e da saída iguais aos declarados | seção `Proveniência e reprodução` e histórico |
| 2. nenhum parecer bloqueante aberto | `node research/ferramentas/revisao-critica.js bloqueios`, **no instante da criação**, com denominador (a linha final `N entidade(s) bloqueada(s)`), controle positivo (um alvo bloqueado conhecido aparece na saída) e a conferência de que nenhuma chave é a tarefa de origem nem as de que ela depende | histórico |
| 3. parecer de mérito de ator distinto | `parecer_merito: RC-T-X`, com `alvo_entidade: T-X`, ator ≠ executor ≠ criador, e cobrindo a classificação | `parecer_merito`, `ator_critico` |
| 4. conformidade | o evento de `accept_delivery` do integrador, ator ≠ crítico e ≠ executor | `conformidade_evento`, `ator_criacao` |

## 6. Passos da criação

Todos os comandos na raiz do repositório. Ausência é sempre afirmada com motor, denominador e
controle (`AGENTS.md` §2.10): `grep` é GNU grep 3.0 e **nunca** com `-i` e `-F` juntos.

1. Reconfira a condição 1: reexecute o script do artefato e compare `sha256` (LF) do código e da
   saída com os declarados.
2. Reconfira a condição 2 (tabela do §5). Parecer `bloqueante` aberto contra a tarefa de origem
   ou contra uma tarefa de que ela depende: **pare**.
3. Reconfira as condições 3 e 4: o parecer e o evento existem, os três atores são distintos, e
   nenhum achado `maior` ou `bloqueante` do parecer está aberto. Confira o evento de aceite por
   `node research/ferramentas/tarefas.js verify --root research/tarefas --id <T-X>`: a saída tem
   de ser `status concluida` com o denominador `events N`; cadeia adulterada sai como
   `EVENT_CHAIN_CORRUPT` (`RC-T-300-r2` achado 4). Isto é condição da criação, não do preflight.
4. Confira o rigor (§8): `R0`, `R1` e `R2` **não entram**; só `R3` e `R4`. Candidato abaixo de
   `R3` **para aqui**: fica na `outbox/` (ou em estudo) e não ganha ID nem pasta.
5. Calcule o ID e **reserve a pasta**:
   ```bash
   ls research/evidencias/brain | grep -E '^C-[0-9]+$' | sed 's/^C-//' | sort -n | tail -1
   grep -o -E '^\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md | sed -E 's/^\| C-([0-9]+) $/\1/' | sort -n | tail -1
   grep -c -E '^\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md
   mkdir research/evidencias/brain/C-<N>
   ```
   O terceiro comando é o denominador do segundo (80 hoje). Se o `mkdir` falhar, recalcule.
6. Exclua o dual-write — as duas saídas têm de ser **zero**, e o controle positivo é o mesmo
   comando com `C-112`, que tem de dar 1 em cada arquivo:
   ```bash
   grep -c -E '^\| C-<N> ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md
   grep -c -E '^\| C-112 ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md
   ```
7. Grave `research/evidencias/brain/C-<N>/evidencia.md` a partir de `outbox/evidencia.md`
   (bytes da `outbox/`), aplicando **somente** as edições do §7. Preencha `rascunho_sha256` com
   o `sha256` (LF) do `outbox/evidencia.md` antes de editar.
8. Crie o histórico no mesmo ato:
   ```bash
   node research/ferramentas/historico.js criar research/evidencias/brain/C-<N>/evidencia.md \
     --papel revisor-integrador --origem "T-X (RC-T-X); ator_criacao <ator>" \
     --motivo "<causa: claim nativo criado porque as condicoes 1 a 4 conferem, com os comandos do passo 1 a 3; ID reservado pelo passo 5; edicoes do passo 7 listadas com achado>"
   ```
   O `motivo` cita o comando e a saída de cada condição e lista cada edição do §7(2) com o
   achado que a ditou. `"atualiza documento"` não é motivo.
9. `npm run research:preflight` tem de passar. Se falhar por algo que **este ato** produziu,
   conserte; se não houver conserto, remova **somente** a pasta criada por este ato e registre
   por oportunidade (`oportunidades.md`). Falha que já existia antes do ato não é do ato.
10. Fechamento: a oportunidade de origem se move como o papel do integrador manda (item 10).

## 7. O que se pode e o que não se pode mudar na criação

Permitido, e só isto:

1. **Mecânico:** `id`, `alvo` e `relacoes.apoia` (âncora do próprio dossiê), título, bloco
   `[!afirmacao]` com o block ID, `estado_documental`, e os campos de proveniência do molde.
2. **Conserto ditado pelo parecer:** achado `menor` cujo **Menor conserto** está escrito no
   parecer. Cada edição cita o achado (`RC-T-X achado N`) na entrada de histórico. Achado
   `maior` ou `bloqueante`: não se edita, **devolve-se** (nova entrega, novo parecer).
3. **Seção de criação** acrescentada ao fim de `Proveniência e reprodução`.

Proibido: qualquer mudança em enunciado, escopo, números, `tipo_enunciado`, `estado_epistemico`,
`rigor`, `originalidade` ou `modo_sustentacao` (isso é julgamento do crítico, e o integrador não
refaz o mérito: `revisor-integrador.md` §11). O `rascunho_sha256` e o `digest_depois` da entrada 1
deixam o diff antes/depois reproduzível por qualquer um.

## 8. Rigor e estado documental

`revisor-integrador.md` §5 (linha "É proibido integrar R0/R1/R2 na superfície canônica, mesmo com
red team completo"): **R0, R1 e R2 não entram em `research/evidencias/brain/`**, em nenhum
`estado_documental` — `rascunho` não tira o dossiê da superfície (medido: dossiê em `rascunho` passa
`validar.js` e aparece como `so_research` em `graph.json`). Só **R3 e R4** nascem, com
`estado_documental: ativo`. Candidato R2 permanece na `outbox/` ou em estudo. Se R2 pode ter
dossiê-rascunho em `brain/` é **pergunta aberta** (`OP-1002`), não regra deste rito; este
protocolo não abre esse canal. Passar de `em_revisao` a `ativo` é **promoção** e paga a barra
inteira de novo. `originalidade` nasce `nao_avaliada` e só decisão humana, após busca de
precedência, a muda. A regra vale para claim **nativo**; dossiê legado já em `brain/` (muitos R2,
fase `preparada`) segue sob `migracao-entidade.md`.

## 9. Molde do cabeçalho

```yaml
---
id: EVD-A-BRAIN-C-<N>
tipo_documento: evidencia.dossie
estado_documental: ativo          # so R3/R4 entram (§8)
autoria: Guilherme Farias Lima
criado_em: AAAA-MM-DD
atualizado_em: AAAA-MM-DD
alvo: "[[research/evidencias/brain/C-<N>/evidencia.md#^A-BRAIN-C-<N>]]"
tipo_enunciado: <valor canonico>
estado_epistemico: <valor canonico>
rigor: <R3|R4>
originalidade: nao_avaliada
modo_sustentacao: [<valores canonicos>]
origem_claim: nativa
tarefa_origem: T-X
parecer_merito: RC-T-X
conformidade_evento: research/tarefas/T-X/eventos/NNNNNN-tarefa-transicao.md
ator_executor: <ator>
ator_critico: <ator>
ator_criacao: <ator>
rascunho_sha256: <sha256 (LF) de outbox/evidencia.md antes das edicoes>
relacoes:
  apoia:
    - "[[research/evidencias/brain/C-<N>/evidencia.md#^A-BRAIN-C-<N>]]"
---
```

O corpo segue [[research/schemas/evidencia.schema.md]] (sete seções obrigatórias) e abre com o
bloco de afirmação, que é o callout `[!afirmacao]` do Obsidian (citação com `>` na frente),
com o título `A-BRAIN-C-<N> — <tipo_enunciado>` e terminado em `^A-BRAIN-C-<N>`. A linha não é
escrita aqui na forma literal porque o `validar.js` a tomaria por afirmação real e reprovaria
este protocolo por falta de dossiê; o modelo é o de qualquer dossiê de `research/evidencias/brain/`.
O dossiê **não** carrega `legado_id` nem seção `Estado legado`: não há legado a transcrever.

## 10. O que o rito não faz

- Não cria a linha de `propriedade.md`, não migra, não promove, não declara originalidade.
- Não dispensa nem substitui nenhuma das quatro condições; um dossiê nativo criado fora deste
  rito não passa a barra por existir em `brain/`, e o preflight o reprova se lhe faltar a
  proveniência do §9 (§11). O que a guarda não alcança é falsificação coerente (§11, último
  parágrafo).
- Não abre canal para R2 em `brain/` (`OP-1002`).
- Não resolve retratação de claim nativo: retratação continua sendo mudança na superfície e paga
  a barra do §2.5.
- Número já visto por preflight verde não se reusa: conserto de claim criado é nova entrada no
  histórico, e desistência é retratação, não remoção.

## 11. Guarda de código (obrigatória, instalada com este protocolo)

`research/ferramentas/guardas-superficie.js` carrega a guarda `(d) claims nativos`, e **o
preflight confere** (`npm run research:preflight` roda `guardas-superficie.js` depois de
`validar.js`). Ela reprova:

- dossiê sem `legado_id` a que falte qualquer campo do §9, com `origem_claim` diferente de
  `nativa`, `id`/`alvo`/block ID fora do padrão, ID no `REGISTRY` ou em `propriedade.md`, ou
  `rigor` diferente de `R3`/`R4` em **qualquer** `estado_documental`;
- **K1:** dossiê com `legado_id` diferente da pasta, ou cujo ID não está no `REGISTRY` nem em
  `propriedade.md` (nativo disfarçado de legado);
- **K2:** `conformidade_evento` que não exista, que não esteja em `research/tarefas/<tarefa_origem>/eventos/`,
  cujo `estado_destino` não seja `concluida` ou cujo `tarefa_id` não seja `tarefa_origem` (o evento de
  criação da tarefa não serve);
- parecer inexistente ou com `alvo_entidade` diferente da tarefa, e três atores não distintos.

Cada regra tem teste (`research/testes/claims-nativos.test.js`, saído de
`outbox/codigo/teste-claims-nativos.js`), inclusive o controle **K3**: o fixture conforme passa
limpo com 1 nativo contado, o que prova que K1 e K2 reprovam pela regra e não por fixture quebrado.

A guarda confere **presença e coerência** do que o §9 manda escrever, **não a verdade** dele: um
agente que forje um evento `concluida` de outra tarefa com `tarefa_id` certo, ou invente um
parecer com o `alvo_entidade` certo, passa; o mérito continua do parecer e a conformidade do
integrador. Ela fecha a edição silenciosa e a omissão, não a falsificação.

## research/evidencias/_templates/prova.md

---
id: research.template.prova.v1
tipo_documento: governanca.template
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Template de prova

Use `formal.rascunho_demonstracao` enquanto houver lacunas. Somente demonstração
dedutiva completa recebe `formal.prova`, `estado_prova: completa` e relação `demonstra`.
Testes computacionais podem validar casos, mas não preenchem lacunas dedutivas.

## research/evidencias/_templates/evidencia.md

---
id: research.template.evidencia.v1
tipo_documento: governanca.template
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Template de dossiê de evidência

Ao instanciar, usar `tipo_documento: evidencia.dossie` e preencher o schema em
[[research/schemas/evidencia.schema.md]]. O dossiê agrega `prova.md`, `reproducao.md`,
fontes, scripts, resultados, limitações e correções sem multiplicar a autoridade.
