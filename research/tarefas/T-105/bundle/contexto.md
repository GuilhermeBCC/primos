---
id: bundle:a426ef21-6c0f-4e56-bd53-9e23ef7b8fde:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a426ef21-6c0f-4e56-bd53-9e23ef7b8fde
---

# Contexto — T-105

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

## research/ferramentas/retrospectiva.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.retrospectiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-10-02
"use strict";

// Mede o proprio fluxo. E a peca que separa um sistema que RODA de um que MELHORA: sem ela,
// um planejador que formula mal ou um diretor que abre lab sem rota erram indefinidamente, e
// o erro so aparece como fila que nao anda.
//
// A medida central e uma distincao que o resto da arquitetura ja tornou registravel:
//
//   morreu PELO CRITERIO      a tarefa mediu o que prometeu e o efeito nao estava la.
//                             Isso e RESULTADO, e uma taxa saudavel dele e sinal de que os
//                             criterios de morte tem dente.
//   morreu SEM criterio       a tarefa nao chegou a testar o que prometia. Defeito de
//                             formulacao — de quem escreveu a tarefa, nao de quem executou.
//
// `DEC-004` ja avisava: se a taxa de morte pelo criterio for zero, o criterio e decorativo.
// Esta ferramenta e o que torna essa frase verificavel em vez de retorica.
//
// Ela NAO conserta nada. Mede, e registra oportunidade quando o padrao passa do limiar —
// consertar e de quem tem o papel.
//
// Desde 2026-08-14 ela tambem emite o PULSO DA PESQUISA (protocolo pulso-da-pesquisa.md):
// o fluxo e meio, e um sistema pode passar em toda medida de fluxo enquanto zera a ciencia.
// O pulso mede o fim — hipoteses testadas, movimento epistemologico, labs vivos — e a regra
// do vazio do protocolo dispara por ele.

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { listTasks, readTask } = require("./tarefas");
const { alvoCobre, bloqueios } = require("./revisao-critica");
const { ler: lerLabs } = require("./labs");
const { createOpportunity, listOpportunities } = require("./oportunidades");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);

// Limiares. Sao julgamento declarado, nao lei — mas ficam no codigo para que mudar a regua
// seja um ato visivel em vez de uma leitura generosa do relatorio.
const LIMIARES = {
  // Nenhuma morte pelo criterio depois de N falhas: os criterios nao estao mordendo.
  falhasSemNenhumaPorCriterio: 3,
  // Maioria das falhas sem chegar a testar: quem formula esta errando.
  fracaoMaFormulacao: 0.5,
  // Parecer bloqueante parado: o trabalho a jusante se acumula sobre algo contestado.
  bloqueiosAbertos: 3,
  // Lab aberto sem objeto: o diretor foi chamado e nao formulou, ou nunca foi chamado.
  labsSemObjeto: 5,
  // FRENTES distintas que subiram desde a retrospectiva anterior — nao medidas soltas. Duas,
  // porque uma frente subindo e ruido de rodada.
  //
  // Z-044: contar MEDIDAS dava falso positivo garantido, porque `op_abertas` e as `def_<classe>`
  // sao colineares: criar UMA oportunidade de defeito sobe as duas, e o menor evento possivel do
  // sistema ja satisfazia o limiar. Pior, a propria emissao da retrospectiva cria oportunidade de
  // defeito, entao a ferramenta armava o proprio gatilho na rodada seguinte.
  //
  // Medido nos tres pares reais de projecao com marcador legivel, depois do conserto do parser:
  //   08-31 -> 08-31-2 : 2 medidas cruas, 1 frente (op_abertas + def_nao-classificada = a mesma OP)
  //   08-31-2 -> 08-31-3: 3 medidas cruas, 1 frente (op_abertas + duas classes de defeito)
  //   08-31-3 -> 09-01  : 3 medidas cruas, 3 frentes (bloqueios 29->37, bloqueadas 13->15, labs 0->2)
  // Contando medidas, 3 de 3 pares disparariam. Contando frentes, so o terceiro — que e o unico
  // em que o passivo cresceu mesmo.
  frentesQuePioraram: 2,
  // Horas paradas no mesmo estado sem transicao. Nao e "tarefa demorada": e tarefa que nao
  // ANDA, que e diferente e e o unico dos dois que a fila consegue ver.
  horasParadaViva: 72,
  // Quantas precisam estar paradas para o padrao deixar de ser azar e virar gargalo.
  tarefasParadas: 3,
  // Janela da espera RECENTE, em dias. `media_horas` e cumulativa vitalicia (OP-225) e nao
  // serve de gatilho: o denominador so cresce, entao ela amortece por construcao. A janela
  // conta so as passagens que FECHARAM nela, e por isso o denominador nao herda a historia.
  // 2d e escolha POS-HOC, e nao calibracao validada. Ela saiu de varrer 0,5/1/2/3/5/7/10d
  // contra os oito pontos de RES-T-047 secao 4 DEPOIS de ver a varredura, sobre os mesmos oito
  // pontos que a validam: W>=5d cobre 40 a 61 das 71 passagens e a serie recai na faixa da
  // cumulativa (amplitude 2,4x contra 3,7x); W=1d cai a n=1 num dos pontos, pequeno demais
  // para media; W=2d mantem n entre 14 e 22 e amplitude 4,4x. A propria entrega que a produziu
  // declara isso como sua limitacao principal (RES-T-072 secao 12 item 1).
  // T-106 tentou refazer a escolha FORA da amostra e o criterio de morte pre-registrado
  // disparou: nos cinco instantes de 12:00Z de 20 a 24/ago, W=0,5d tem mediana de n = 0 e
  // W=1d mediana 6, ambos abaixo do piso de 10 fechamentos por janela exigido.
  // CORRIGIDO 2026-09-01 (OP-375, RC-T-106 achado 1, bloqueante): a causa NAO e "falta de
  // dado" — isso e negado por tres medicoes da propria entrega (RES-T-106 §3 e §7.1,
  // reproduzidas por `agente-1` em RC-T-106). A causa medida e que duas das sete janelas da
  // grade (0,5d e 1d) sao mais curtas que a granularidade em LOTE do fluxo: a grade secundaria
  // com 21 instantes confirma que amostrar mais denso NAO levanta essas duas janelas (mesmos
  // dois `W`, medianas 3 e 6), e a serie de fechamentos de `n(0,5d)` tem dez instantes
  // consecutivos em zero seguidos de um salto para 15 — assinatura de lote, nao de amostra
  // curta. Esperar mais dados nao teria calibrado nada; o valor 2 permanece por ausencia de
  // razao medida para troca-lo, e nao por ter passado em validacao fora da amostra.
  // Medido em T-072 (dentro da amostra) e em T-106 (tentativa fora da amostra, RES-T-106).
  //
  // NAO RECALIBRAR W enquanto OP-371 nao estiver encerrada (ela transporta para fora da pasta
  // de T-072 o achado 1 de RC-T-072; OP-408 e o achado concorrente do mesmo bundle): `W` e a
  // FORMA da grandeza recente (media x mediana) sao uma decisao so, e nao duas. Medido em
  // RES-T-106 §8.2 e reproduzido por `agente-1` em RC-T-106 (`outbox/codigo/replay.js`, grade
  // de 20 a 24/ago): as duas formas ORDENAM os sete `W` candidatos de jeito OPOSTO — a media
  // (forma publicada) tem maximo interior em `W=3d` (`9,1x`); a mediana (forma que o achado 1
  // propoe) e monotona crescente ate `W=7d` (`102x`). Calibrar `W` enquanto a forma da
  // grandeza esta contestada mede a escolha de forma, nao o fluxo (`OP-373`).
  // Z-048, 2026-09-03: esta precondicao era gatilhada pelo ESTADO DO PARECER — dizia "sem
  // antes resolver RC-T-072", o mesmo verbo do comando `revisao-critica.js resolver`. Fechar
  // a faixa 7 por roteamento (remedio (b) de OP-582: `resolver` com motivo que declara o
  // achado vivo) poria `RC-T-072` em `resolvida` e a linha leria como CUMPRIDA sem nada ter
  // sido consertado; o motivo do fechamento fica no historico do parecer, e quem chega aqui
  // checa o `estado:` e segue. O estado da OPORTUNIDADE que carrega o achado sobrevive a
  // qualquer fechamento da faixa 7, entao e ele o gatilho.
  janelaRecenteDias: 2,
  // Gatilho por RAZAO, e nao por hora absoluta: quantas vezes a espera recente supera a
  // cumulativa do mesmo estado. Razao e livre de escala, entao nao precisa ser reajustada
  // quando o repositorio envelhece — que e exatamente o defeito de um corte em horas.
  razaoEsperaRecente: 1.5,
  // Piso de amostra: media sobre menos de 5 fechamentos nao e taxa, e ruido de uma tarefa so.
  passagensRecentesMin: 5,
};

function eventosDe(root, id) {
  try { return readTask(root, id).events; } catch { return []; }
}

const HORA = 3_600_000;
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;
const JANELA_RECENTE_MS = LIMIARES.janelaRecenteDias * 24 * HORA;

// Vazao. Ate aqui a retrospectiva media se o fluxo estava CORRETO — falha por criterio contra
// ma formulacao, lab orfao, parecer parado — e nada sobre se ele estava ANDANDO. Sem isto,
// "o fluxo esta otimizado?" so se respondia lendo codigo, e nao com dado deste repositorio.
//
// A cadeia de eventos ja tinha tudo: cada transicao carrega `at`, entao o tempo em cada
// estado e a diferenca entre transicoes consecutivas. Nao foi preciso instrumentar nada —
// so parar de jogar fora o que a cadeia ja registrava.
//
// Duas medidas distintas, e confundi-las e o erro classico:
//   ESPERA POR ESTADO   quanto tempo o trabalho passou parado em cada estado. Mede gargalo.
//   PARADA AGORA        ha quanto tempo a tarefa viva nao transiciona. Mede o que esta preso.
function contar(itens, chave) {
  const saida = {};
  for (const item of itens) { const k = chave(item); saida[k] = (saida[k] || 0) + 1; }
  return saida;
}

function medirVazao(root, tarefas, agora) {
  const porEstado = new Map();
  const paradas = [];
  const terminais = [];

  for (const t of tarefas) {
    const ev = eventosDe(root, t.id);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].payload?.estado_destino;
      const dt = Date.parse(ev[i + 1].at) - Date.parse(ev[i].at);
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const acc = porEstado.get(estado) || { estado, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += dt; acc.passagens += 1;
      // Janela por instante de FECHAMENTO: a passagem entra na taxa recente quando terminou
      // de esperar, nao quando comecou. Intervalo aberto de tarefa viva fica de fora de
      // proposito — ele nunca fechou, e incluir acrescimo de intervalo ainda aberto e o
      // defeito que OP-225 mede na serie dhoras/dpassagens. Quem ve tarefa viva presa e o
      // achado 'fila-parada', sobre a populacao disjunta de `paradas` (OP-223).
      const fim = Date.parse(ev[i + 1].at);
      if (fim > agora - JANELA_RECENTE_MS && fim <= agora) { acc.recente_ms += dt; acc.recentes += 1; }
      porEstado.set(estado, acc);
    }
    const ultimo = Date.parse(ev.at(-1).at);
    if (TERMINAIS.has(t.status)) {
      const total = ultimo - Date.parse(ev[0].at);
      // Z-040: a lista guarda DESFECHO e CLASSE porque a mediana de um balde so mentia nas duas
      // pontas — 27 canceladas e 8 falhadas entravam em "concluidas", e `plataforma` (mediana 9,2h)
      // era agregada com `pesquisa` (85,0h), que difere por ordem de grandeza.
      if (Number.isFinite(total) && total >= 0) terminais.push({ id: t.id, horas: horas(total), eventos: ev.length, desfecho: t.status, classe: t.classe || "(sem classe)" });
    } else if (Number.isFinite(ultimo)) {
      // Estado atual conta o tempo aberto: uma tarefa parada ha 5 dias nao aparece na soma
      // por estado se a gente so contar transicoes fechadas, e ela e justamente a que importa.
      const aberto = Math.max(0, agora - ultimo);
      const acc = porEstado.get(t.status) || { estado: t.status, total_ms: 0, passagens: 0, recente_ms: 0, recentes: 0 };
      acc.total_ms += aberto; acc.passagens += 1;
      porEstado.set(t.status, acc);
      paradas.push({ id: t.id, estado: t.status, horas: horas(aberto), eventos: ev.length });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()]
    .map((x) => ({
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      // Espera media das passagens fechadas na janela. `null` quando nada fechou nela: e
      // ausencia de medida, e nao zero — zero diria "esperou 0h", que e outra afirmacao.
      media_recente_horas: x.recentes ? horas(x.recente_ms / x.recentes) : null,
      passagens_recentes: x.recentes,
    }))
    .sort((a, b) => b.horas - a.horas);

  return {
    espera_por_estado: espera,
    gargalo: espera[0] || null,
    paradas,
    parada_mais_antiga: paradas[0] || null,
    terminais: {
      total: terminais.length,
      por_desfecho: contar(terminais, (x) => x.desfecho),
      mediana_horas: mediana(terminais.map((c) => c.horas)),
      mediana_eventos: mediana(terminais.map((c) => c.eventos)),
      concluidas: {
        total: terminais.filter((x) => x.desfecho === "concluida").length,
        mediana_horas: mediana(terminais.filter((x) => x.desfecho === "concluida").map((c) => c.horas)),
      },
      // A pergunta util e "esta tarefa demorou muito?", e ela so tem resposta dentro da classe.
      por_classe: Object.fromEntries([...new Set(terminais.map((x) => x.classe))].sort().map((classe) => {
        const desta = terminais.filter((x) => x.classe === classe);
        const feitas = desta.filter((x) => x.desfecho === "concluida");
        return [classe, { total: desta.length, mediana_horas: mediana(desta.map((c) => c.horas)), concluidas: feitas.length, mediana_horas_concluidas: mediana(feitas.map((c) => c.horas)) }];
      })),
    },
  };
}

// Gargalo AS-OF um instante `t` do passado. Nao reusa `medirVazao` porque ela so limita a
// `agora` o intervalo ABERTO da tarefa viva (linha 136-141) — as passagens FECHADAS somam a
// cadeia inteira ate hoje, nao ate `t`. Chamar `medirVazao(root, tarefas, t)` com `t` no
// passado devolveria o gargalo de HOJE misturado com um intervalo aberto encolhido, nao o
// gargalo verdadeiro de `t`. Este helper filtra os eventos de cada tarefa a `at <= t` antes de
// somar, e so trata como intervalo aberto o que realmente estava aberto em `t` — inclusive
// quando a tarefa so viria a fechar DEPOIS de `t`.
function gargaloComoDe(root, tarefas, t) {
  const porEstado = new Map();
  for (const task of tarefas) {
    const evTudo = eventosDe(root, task.id);
    const ev = evTudo.filter((e) => Date.parse(e.at) <= t);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].payload?.estado_destino;
      const dt = Date.parse(ev[i + 1].at) - Date.parse(ev[i].at);
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const acc = porEstado.get(estado) || { estado, total_ms: 0 };
      acc.total_ms += dt;
      porEstado.set(estado, acc);
    }
    const estadoFinal = ev.length === 1 ? "criada" : ev.at(-1).payload?.estado_destino;
    if (!estadoFinal) continue;
    // So conta como FECHADA (sem intervalo aberto) se `t` ja inclui todo o historico real da
    // tarefa E o estado final observado bate com o status terminal dela — senao, em `t` ela
    // ainda estava aberta nesse estado, mesmo que hoje ja tenha terminado.
    const fechouDeFatoAteT = ev.length === evTudo.length && TERMINAIS.has(task.status) && estadoFinal === task.status;
    if (!fechouDeFatoAteT) {
      const ultimoAt = Date.parse(ev.at(-1).at);
      const aberto = Math.max(0, t - ultimoAt);
      const acc = porEstado.get(estadoFinal) || { estado: estadoFinal, total_ms: 0 };
      acc.total_ms += aberto;
      porEstado.set(estadoFinal, acc);
    }
  }
  const ranking = [...porEstado.values()].sort((a, b) => b.total_ms - a.total_ms);
  return ranking[0]?.estado ?? null;
}

// Detector de troca, por REPLAY: chama `gargaloComoDe` em cada passo entre `desde` e `ate` e
// registra toda vez que o TOP-1 muda de identidade. Existe para validar o marcador de
// execucao-a-execucao (`gargaloAnterior`, acima) contra a serie inteira — e o mesmo metodo que
// `RES-T-072` secao 9.1 e o parecer de `agente-3` usaram para medir a troca de 22/ago (OP-366):
// replay as-of em passo horario. E CARO (uma passagem por todas as tarefas a cada passo) de
// proposito — nao roda em toda chamada da ferramenta, so em diagnostico manual e validacao.
function linhaDoTempoGargalo(root, tarefas, desde, ate, passoMs = HORA) {
  const linha = [];
  let anterior;
  let temAnterior = false;
  for (let t = desde; t <= ate; t += passoMs) {
    const estado = gargaloComoDe(root, tarefas, t);
    if (!temAnterior || estado !== anterior) {
      linha.push({ at: new Date(t).toISOString(), de: temAnterior ? anterior : null, para: estado });
      anterior = estado;
      temAnterior = true;
    }
  }
  return linha;
}

function mediana(valores) {
  if (!valores.length) return null;
  const v = [...valores].sort((a, b) => a - b), m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : Math.round(((v[m - 1] + v[m]) / 2) * 10) / 10;
}

const DIA = 24 * HORA;

// Pulso da pesquisa (pulso-da-pesquisa.md). O periodo e "desde o pulso anterior", e o pulso
// anterior vive na propria projecao: a marca legivel por maquina no rodape da secao. Sem
// marca no anterior — primeiro pulso, ou retrospectiva pre-pulso — a regra do vazio nao tem
// como contar dois consecutivos, e nao dispara. Isso e deliberado: a regra exige DOIS zeros
// MEDIDOS, e zero nao-medido nao e zero.
function pulsoAnterior(hoje) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  if (!datas.length) return null;
  let hipoteses = null;
  try {
    const marca = fs.readFileSync(path.join(dir, `retrospectiva-${datas.at(-1)}.md`), "utf8")
      .match(/<!-- pulso hipoteses_testadas=(\d+)/);
    if (marca) hipoteses = Number(marca[1]);
  } catch { /* projecao ilegivel: validar.js reporta */ }
  return { data: datas.at(-1), hipoteses };
}

// Estado do gargalo entre execucoes. `vazao.gargalo` e o TOP-1 por soma vitalicia entre
// estados, e nao um alvo fixo: ele pode trocar de identidade quando a serie se move, e nada
// avisava quando isso acontecia (OP-366, medido em `T-072` secao 9.1 e reproduzido de forma
// independente por `agente-3`: trocou de `criada` para `contexto_pendente` em
// `2026-08-22T16:00Z`, e todo achado calibrado contra a serie antiga — `gargalo-por-estado`,
// `gargalo-espera-recente` — passou a rodar sobre a serie do estado novo em silencio). Mesmo
// padrao de `pulsoAnterior`: le o marcador da projecao anterior em vez de recomputar a serie
// inteira a cada chamada.
function gargaloAnterior(hoje) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  if (!datas.length) return null;
  try {
    const marca = fs.readFileSync(path.join(dir, `retrospectiva-${datas.at(-1)}.md`), "utf8")
      .match(/<!-- vazao gargalo_estado=([^\s>]+)/);
    if (marca) return { data: datas.at(-1), estado: marca[1] === "—" ? null : marca[1] };
  } catch { /* projecao ilegivel: validar.js reporta */ }
  return null;
}

// A regra do vazio (`pulso-da-pesquisa.md` §3) tem consequencia AUTOMATICA na ordem de
// escolha do planejador, entao precisa ser legivel de FORA deste modulo. Mora aqui, e nao em
// `planejar.js`, porque quem sabe ler um pulso e quem os escreve: um segundo leitor do
// marcador divergiria deste na primeira mudanca de formato. Foi exatamente o que aconteceu
// em 2026-08-15 entre `historico.js` e a copia do parser dentro de `validar.js`.
function ultimosPulsos(limite = 2) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).sort()
    .map((data) => {
      let hipoteses = null;
      try {
        const marca = fs.readFileSync(path.join(dir, `retrospectiva-${data}.md`), "utf8")
          .match(/<!-- pulso hipoteses_testadas=(\d+)/);
        if (marca) hipoteses = Number(marca[1]);
      } catch { /* projecao ilegivel: validar.js reporta */ }
      return { data, hipoteses };
    })
    .filter((p) => p.hipoteses !== null)
    .slice(-limite);
}

// Em vigor exige DOIS pulsos medidos e consecutivos com zero. Um pulso so nao basta, e
// ausencia de pulso tampouco: a regra inverte a ordem de escolha do planejador, e inverter
// por falta de dado seria a mesma falha que ela existe para acusar.
function regraDoVazio() {
  const pulsos = ultimosPulsos(2);
  const emVigor = pulsos.length === 2 && pulsos.every((p) => p.hipoteses === 0);
  return { emVigor, pulsos };
}

function medirPulso(root, tarefas, oportunidades, agora, hoje, bloqueados = new Set()) {
  const anterior = pulsoAnterior(hoje);
  // A data civil do projeto e -03:00 (metadata.js, FUSO_MINUTOS). Date.parse("YYYY-MM-DD")
  // sozinho daria meia-noite UTC e roubaria 3h da fronteira do periodo.
  const inicio = anterior ? Date.parse(`${anterior.data}T00:00:00-03:00`) : null;

  const noPeriodo = (t) => {
    if (inicio === null) return true; // primeiro pulso: o periodo e toda a historia, e a projecao declara
    const ev = eventosDe(root, t.id);
    const ultimo = ev.length ? Date.parse(ev.at(-1).at) : NaN;
    return Number.isFinite(ultimo) && ultimo >= inicio;
  };

  const terminais = tarefas.filter((t) => TERMINAIS.has(t.status) && noPeriodo(t));
  const porClasse = {};
  for (const t of terminais) {
    const k = t.classe || "sem_classe";
    porClasse[k] = (porClasse[k] || 0) + 1;
  }

  // Hipotese testada: tarefa de classe `pesquisa` terminal que respondeu a propria pergunta —
  // concluida, ou falhou PELO criterio de morte. Resultado negativo e resultado; `cancelada`
  // e ma formulacao nao respondem nada. E terminal com parecer bloqueante aberto NAO conta:
  // resposta em disputa nao e resposta — vira `contestada`, visivel mas fora do numero que a
  // regra do vazio le. A primeira medicao real ja mordeu isto: T-033 contou como testada no
  // mesmo relatorio que a listava entre os quatro bloqueios abertos.
  // OP-114: `classe` e cota operacional (schema de tarefa), nao tipo epistemologico. O
  // planejador antigo carimbou `pesquisa` inclusive nas tarefas vindas de OPs de defeito.
  // Sem reescrever projecoes e bundles historicos, a proveniencia explicita nas instrucoes
  // permite excluir esses consertos. Tarefa de pesquisa criada diretamente, sem OP, conserva
  // o comportamento historico; so uma origem conhecida e nao-cientifica a exclui.
  const tipoPorOp = new Map(oportunidades.map((o) => [o.id, o.tipo]));
  const origemDaTarefa = (t) => {
    try {
      // Z-037: mesma ancora de `listTasks` (PROJECT_ROOT), e nao o cwd.
      const arquivo = path.join(path.resolve(PROJECT_ROOT, root), t.id, "tarefa.md");
      const texto = fs.readFileSync(arquivo, "utf8");
      return texto.match(/Oportunidade de origem:[^\n]*\((OP-\d+)\)/)?.[1] || null;
    } catch { return null; }
  };
  const respondidas = terminais.filter((t) => {
    if (t.classe !== "pesquisa") return false;
    const origem = origemDaTarefa(t);
    if (origem && tipoPorOp.has(origem) && tipoPorOp.get(origem) !== "pesquisa") return false;
    if (t.status === "concluida") return true;
    if (t.status !== "falhou") return false;
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    return ev?.payload?.por_criterio_de_morte === "sim";
  });
  // Cobertura por alvoCobre, nao por igualdade: parecer em lote (T-008..T-015) e formato
  // real deste repositorio, e Set.has nao enxerga faixa.
  const bloqueada = (t) => [...bloqueados].some((alvo) => alvoCobre(alvo, t.id));
  const hipoteses = respondidas.filter((t) => !bloqueada(t));
  const contestadas = respondidas.filter(bloqueada);

  // Movimento epistemologico: cada linha de propriedade.log.md e um lote registrado de
  // mudanca de fase ou estado. Conta-se o registro; intencao sem registro nao conta.
  const movimentos = [];
  let movimentosSemData = 0;
  try {
    const txt = fs.readFileSync(path.join(PROJECT_ROOT, "research", "migracao", "propriedade.log.md"), "utf8");
    for (const linha of txt.split("\n")) {
      const c = linha.split("|").map((x) => x.trim());
      if (c.length < 9 || !/^\d+$/.test(c[1])) continue; // linha completa: 2 bordas + 7 celulas
      // Data ilegivel ("undefined", defeito do escritor) nao se descarta em silencio: sem
      // data nao ha periodo, entao conta a parte, sempre — numero suspeito nunca vira
      // omissao (AGENTS.md 2.4). A primeira medicao publicou 3 onde o log tinha 9.
      if (!/^\d{4}-\d{2}-\d{2}$/.test(c[2])) { movimentosSemData += 1; continue; }
      if (anterior && c[2] < anterior.data) continue; // datas civis comparam como texto
      movimentos.push({ data: c[2], tipo: c[5] });
    }
  } catch { /* sem manifesto de propriedade: nada a contar */ }

  // Atividade de lab: OP-343 mediu que ler a ultima entrada de lab.log.md mede ESCRITA NO
  // ARQUIVO, nao pesquisa — uma correcao de caminho (OP-317) tocou os 18 lab.log.md no mesmo
  // dia e a metrica saltou de 0 para 18 sem nenhum lab avancar um passo. A fonte melhor ja
  // existe: `tarefa.md` carrega `lab` e `classe`, e os eventos de cada tarefa carregam `at`.
  // Lab conta como ativo se tem tarefa em estado NAO-TERMINAL (trabalho em andamento, sem
  // depender de periodo) OU tarefa terminal DENTRO do periodo (reusa `noPeriodo`, que ja
  // ignora qualquer arquivo que a correcao de caminho de OP-317 tocou). Reporta-se as DUAS
  // contagens — pesquisa e qualquer classe — porque lab que so recebeu tarefa de `migracao`
  // nao e lab andando, e essa distincao e exatamente o que a metrica antiga nao sabia fazer.
  const labs = lerLabs();
  const tarefaAtiva = (t) => !TERMINAIS.has(t.status) || noPeriodo(t);
  const labsComTarefa = (filtroClasse) => labs.filter((l) =>
    tarefas.some((t) => t.lab === l.id && (!filtroClasse || t.classe === filtroClasse) && tarefaAtiva(t)));
  const ativos = labsComTarefa("pesquisa");
  const ativosQualquerClasse = labsComTarefa(null);

  const pesquisaOPs = oportunidades.filter((o) => o.tipo === "pesquisa");
  const abertas = pesquisaOPs.filter((o) => o.estado === "aberta");
  const idades = abertas
    .map((o) => (o.criado_em ? Math.round((agora - Date.parse(o.criado_em)) / DIA) : null))
    .filter((x) => Number.isFinite(x));

  return {
    periodo: { inicio: anterior ? anterior.data : null, fim: hoje },
    hipoteses_testadas: hipoteses.map((t) => ({ id: t.id, status: t.status })),
    contestadas: contestadas.map((t) => ({ id: t.id, status: t.status })),
    terminais_por_classe: Object.entries(porClasse).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n })),
    movimentos_epistemologicos: movimentos.length,
    movimentos_sem_data: movimentosSemData,
    labs_ativos: {
      n: ativos.length, total: labs.length, ids: ativos.map((l) => l.id),
      n_qualquer_classe: ativosQualquerClasse.length, ids_qualquer_classe: ativosQualquerClasse.map((l) => l.id),
    },
    oportunidades_pesquisa: {
      abertas: abertas.length,
      aceitas: pesquisaOPs.filter((o) => o.estado === "aceita" || o.estado === "em_tarefa").length,
      // T-170: balde proprio, e nao somado a `aceitas`. `aceitas` significa "o planejador
      // aceitou E alguem esta trabalhando"; para uma OP `sem_desfecho` a segunda metade e falsa
      // por definicao do rotulo. Sem este campo ela nao apareceria em balde nenhum — invisivel
      // no pulso, que e a forma exata do defeito que `DEC-006` veio acabar.
      sem_desfecho: pesquisaOPs.filter((o) => o.estado === "sem_desfecho").length,
      idade_mediana_dias: mediana(idades),
    },
    hipoteses_pulso_anterior: anterior ? anterior.hipoteses : null,
  };
}

function medir(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const agora = options.agora ? Date.parse(options.agora) : Date.now();
  const tarefas = listTasks(root);
  const porEstado = {};
  for (const t of tarefas) porEstado[t.status] = (porEstado[t.status] || 0) + 1;

  const falhas = [];
  for (const t of tarefas.filter((x) => x.status === "falhou")) {
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    falhas.push({
      id: t.id,
      lab: t.lab || null,
      porCriterio: ev?.payload?.por_criterio_de_morte === "sim",
      oportunidade: ev?.payload?.oportunidade || null,
      motivo: ev?.payload?.motivo || "",
    });
  }
  const porCriterio = falhas.filter((f) => f.porCriterio);
  const maFormulacao = falhas.filter((f) => !f.porCriterio);

  const labs = lerLabs();
  const semObjeto = labs.filter((l) => {
    try { return /Objeto nao declarado/.test(fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo), "utf8")); }
    catch { return false; }
  });

  // Falha absorvida: o lab registrou a tecnica descartada nomeando a tarefa. Falha que nao
  // foi absorvida e conhecimento que o sistema pagou para obter e nao guardou.
  const naoAbsorvidas = falhas.filter((f) => {
    if (!f.lab) return false;
    const lab = labs.find((l) => l.id === f.lab);
    if (!lab) return true;
    try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(f.id); }
    catch { return true; }
  });

  const oportunidades = [];
  const dirOP = path.join(PROJECT_ROOT, "research", "oportunidades");
  if (fs.existsSync(dirOP)) {
    for (const a of listMarkdownFiles(dirOP)) {
      if (a.endsWith(".log.md")) continue;
      try {
        const m = parseMarkdownFile(a).metadata || {};
        if (m.tipo_documento === "investigacao.oportunidade") oportunidades.push({ id: String(m.id), estado: String(m.estado), tipo: String(m.tipo || ""), classe: m.classe_defeito ? String(m.classe_defeito) : null, destino: m.destino ? String(m.destino) : "tarefa", criado_em: m.criado_em ? String(m.criado_em) : null, origem: m.origem ? String(m.origem) : "" });
      } catch { /* ignorado: validar.js ja reporta arquivo ilegivel */ }
    }
  }

  const hoje = dataLocal();
  const bloqueiosLista = [...bloqueios(PROJECT_ROOT)].map(([alvo, lista]) => ({ alvo, pareceres: lista.length }));
  const medidas = {
    data: hoje,
    pulso: medirPulso(root, tarefas, oportunidades, agora, hoje, new Set(bloqueiosLista.map((b) => b.alvo))),
    tarefas: { total: tarefas.length, porEstado },
    falhas: {
      total: falhas.length,
      por_criterio: porCriterio.length,
      ma_formulacao: maFormulacao.length,
      nao_absorvidas_pelo_lab: naoAbsorvidas.map((f) => ({ id: f.id, lab: f.lab })),
    },
    // Transicao que era valida quando aconteceu e nao existe mais no `NEXT`. Nao e defeito
    // da tarefa: e a regua tendo mudado depois. Vale medir porque acumular muitas significa
    // que a maquina de estados esta girando mais rapido que o trabalho.
    // `anterior` guarda a identidade do TOP-1 na ultima execucao registrada (OP-366): sem
    // isto, `gargalo-por-estado` e `gargalo-espera-recente` comparam series de estados
    // diferentes como se fossem a mesma sem avisar ninguem.
    vazao: (() => { const v = medirVazao(root, tarefas, agora); v.anterior = gargaloAnterior(hoje); return v; })(),
    nao_aplicado: medirNaoAplicado(oportunidades, root, tarefas, agora),
    transicoes_historicas: tarefas.reduce((n, t) => n + (t.transicoes_historicas || []).length, 0),
    bloqueios: bloqueiosLista,
    labs: { total: labs.length, abertos: labs.filter((l) => l.estado_lab === "aberta" || l.estado_lab === "em_curso").length, sem_objeto: semObjeto.length },
    oportunidades: {
      total: oportunidades.length,
      abertas: oportunidades.filter((o) => o.estado === "aberta").length,
      para_lab: oportunidades.filter((o) => o.destino === "lab" && o.estado !== "encerrada").length,
      // Agregacao por CLASSE, e `nao_classificada` aparece explicito em vez de sumir. Fingir
      // cobertura total sobre defeito encerrado antes do campo existir seria atribuir causa que
      // ninguem observou.
      por_classe: (() => {
        const vivos = oportunidades.filter((o) => o.tipo === "defeito" && !["encerrada", "recusada"].includes(o.estado));
        const m = {};
        // O balde de fallback chamava-se `nao_classificada`, com underscore, e o vocabulario
        // de `oportunidades.js` tem `nao-classificada`, com hifen. As duas coisas apareciam
        // como DUAS LINHAS quase identicas na mesma tabela — e o marcador de medidas, ao
        // nascer em 2026-08-31, exibiu `def_nao-classificada=10` ao lado de
        // `def_nao_classificada=1`, que foi como a colisao ficou visivel.
        //
        // Nao foram fundidas de proposito: significam coisas diferentes. `nao-classificada`
        // e alguem que OLHOU e declarou que nao da para atribuir causa; ausencia de campo e
        // ninguem ter olhado. Fundir apagaria essa distincao, que e a razao de o balde
        // existir. O que muda e so o rotulo, para os dois nao se confundirem na leitura.
        for (const o of vivos) { const k = o.classe || "sem-classe-declarada"; m[k] = (m[k] || 0) + 1; }
        return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n }));
      })(),
    },
  };
  // `encerrados` depende dos contadores acima, entao e calculado DEPOIS e anexado. Calcular
  // dentro do literal leria campos ainda nao atribuidos e devolveria NaN em silencio.
  medidas.encerrados = medirEncerrados(medidas, hoje);
  return medidas;
}

// Achado e o que vira acao. Cada um nomeia o limiar que cruzou e QUEM conserta — retrospectiva
// que aponta problema sem dono produz relatorio, nao melhoria.
function achados(m) {
  const saida = [];
  const f = m.falhas;
  if (f.total >= LIMIARES.falhasSemNenhumaPorCriterio && f.por_criterio === 0) {
    saida.push({
      chave: "criterio-decorativo", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "planejador e diretor",
      texto: `${f.total} tarefas falharam e NENHUMA morreu pelo proprio criterio. O criterio de morte esta decorativo: se ele nunca dispara, nao esta medindo nada. Quem formula tarefa precisa escrever criterio que possa de fato ser atingido.`,
    });
  }
  if (f.total && f.ma_formulacao / f.total >= LIMIARES.fracaoMaFormulacao) {
    saida.push({
      chave: "ma-formulacao", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "quem formula a tarefa",
      texto: `${f.ma_formulacao} de ${f.total} falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.`,
    });
  }
  if (f.nao_absorvidas_pelo_lab.length) {
    saida.push({
      chave: "falha-nao-absorvida", tipo: "defeito", severidade: "media", papel_alvo: "diretor", dono: "diretor do lab",
      texto: `${f.nao_absorvidas_pelo_lab.length} falha(s) nao foram absorvidas pelo lab: ${f.nao_absorvidas_pelo_lab.map((x) => `${x.id}->${x.lab}`).join(", ")}. Enquanto a tecnica nao entrar em 'Tecnicas descartadas', o proximo diretor pode repetir a tentativa — o sistema pagou pela informacao e nao guardou.`,
    });
  }
  if (m.bloqueios.length >= LIMIARES.bloqueiosAbertos) {
    saida.push({
      // Z-044: era `revisor-critico`, e estava errado. `revisor-critico.md` nao menciona
      // `resolver` nem `retirar` — o papel sabe ESCREVER parecer, nao FECHAR parecer alheio, e
      // `OP-566` mediu exatamente isso 24h antes ("um ato que ninguem e mandado fazer"). Enquanto
      // `OP-566` estiver aberta, o dono e o `diretor`, que e quem decompoe bloqueio.
      chave: "bloqueios-abertos", tipo: "defeito", severidade: "alta", papel_alvo: "diretor", dono: "diretor, enquanto OP-566 estiver aberta: fechar parecer e ato de revisor-critico, mas nenhum degrau da escada o serve e o arquivo do papel nao ensina o comando",
      texto: `${m.bloqueios.length} entidade(s) com parecer bloqueante aberto: ${m.bloqueios.map((b) => b.alvo).join(", ")}. Trabalho a jusante segue se apoiando no que esta contestado.`,
    });
  }
  // Z-043: o unico achado que le `m.encerrados`, isto e, que compara a rodada de hoje com a
  // anterior em vez de olhar so o estoque de agora. Os outros 12 medem NIVEL; este mede
  // DERIVADA, e era o lado que faltava — `bloqueios-abertos` disparou em 23 de 23
  // retrospectivas com o contador indo de 3 a 37, e nenhuma rodada disse "esta subindo".
  //
  // LIMITE DECLARADO, e ele importa: isto NAO fecha o laco de melhoria. `emitir()` deduplica
  // por chave contra oportunidades nao encerradas, e `OP-018` (de `bloqueios-abertos`, aberta
  // desde 2026-08-12) prova que uma chave travada nunca mais emite. Este achado tem a mesma
  // trava. O que ele faz e nomear, na projecao de toda rodada, a medida que esta crescendo —
  // que hoje e informacao que a ferramenta calcula e joga fora.
  // Guarda: `achados` e chamada por testes e por chamadores que montam medidas parciais, e um
  // achado novo nao pode derrubar os outros 12 por um campo ausente. Sem `encerrados` nao ha
  // rodada anterior para comparar, e a derivada simplesmente nao existe.
  // FRENTE, nao medida: `op_abertas` e a soma que ja inclui as classes de defeito, entao sai do
  // gatilho (continua na tabela); e todas as `def_*` juntas contam como uma frente so.
  const frentesPioraram = (m.encerrados?.pioraram || []).filter((p) => p.chave !== "op_abertas");
  const classesDeDefeito = frentesPioraram.filter((p) => p.chave.startsWith("def_"));
  const frentes = frentesPioraram.filter((p) => !p.chave.startsWith("def_")).length + (classesDeDefeito.length ? 1 : 0);
  if (frentes >= LIMIARES.frentesQuePioraram) {
    const lista = frentesPioraram.map((p) => `${p.rotulo} ${p.antes}->${p.agora}`).join("; ");
    saida.push({
      chave: "passivo-crescendo", tipo: "defeito", severidade: "media", papel_alvo: "planejador", dono: "planejador: e quem converte fila em tarefa, e passivo que cresce e fila que nao vira trabalho",
      texto: `${frentes} frente(s) de passivo subiram desde a retrospectiva de ${m.encerrados.anterior}: ${lista}. Nivel alto e estado; nivel que sobe entre rodadas e passivo, e nenhum outro achado desta ferramenta mede a derivada. Frente, e nao medida: 'oportunidades abertas' fica fora do gatilho por ser a soma que inclui as classes de defeito, e as classes contam como uma so.`,
    });
  }
  if (m.labs.sem_objeto >= LIMIARES.labsSemObjeto) {
    saida.push({
      chave: "labs-sem-objeto", tipo: "registro", severidade: "media", papel_alvo: "diretor", dono: "diretor",
      texto: `${m.labs.sem_objeto} de ${m.labs.total} labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.`,
    });
  }
  // Gargalo nao e "tarefa demorada": e trabalho parado no MESMO estado, que a fila enxerga e
  // ninguem move. A distincao importa porque tarefa longa pode ser tarefa difícil, e tarefa
  // parada e sempre defeito de fluxo — de formulacao, de autoridade ou de falta de ator.
  //
  // Ate T-073 estas eram UMA condicao so: `vazao.gargalo` era lido dentro do `if` de
  // `presas`, e o unico texto que o citava era o de 'fila-parada'. As duas grandezas, porem,
  // olham populacoes DISJUNTAS (OP-223): `paradas` ve so tarefa viva, no estado ATUAL, com o
  // tempo aberto desde o ultimo evento; `espera_por_estado` ve TODA tarefa, em intervalos
  // fechados. Encadea-las fazia a segunda depender do portao da primeira, e o portao
  // `horasParadaViva` (72h) nunca foi cruzado de 12 a 19/ago (OP-224): o gargalo ficava
  // INERTE, nao apenas silencioso. Agora sao dois achados com gatilhos proprios.
  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
  if (presas.length >= LIMIARES.tarefasParadas) {
    saida.push({
      chave: "fila-parada", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `${presas.length} tarefa(s) viva(s) paradas ha mais de ${LIMIARES.horasParadaViva}h no mesmo estado: ${presas.slice(0, 6).map((p) => `${p.id} em '${p.estado}' ha ${p.horas}h`).join(", ")}. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.`,
    });
  }
  // Gargalo por estado, com gatilho proprio. O gatilho e a EXISTENCIA da medida, e nao um
  // limiar numerico: qual grandeza pesar (soma vitalicia x espera media) e onde cortar e o
  // objeto declarado de T-072, e escolher aqui seria decidir por ela. Por isso severidade
  // `baixa`, que fica FORA de EMITEM ({alta, media}): este achado NOMEIA o estado na
  // projecao e nao abre oportunidade. Os dois numeros vao juntos e rotulados porque medem
  // coisas diferentes — `horas` e soma vitalicia absoluta sobre todas as passagens, e
  // `media_horas` e essa soma dividida pelas passagens, cumulativa e amortecida por
  // construcao, e nao taxa recente (OP-225).
  const g = m.vazao?.gargalo;
  if (g && g.passagens > 0) {
    saida.push({
      chave: "gargalo-por-estado", tipo: "registro", severidade: "baixa", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `O estado que mais acumula espera e '${g.estado}': ${g.horas}h somadas em ${g.passagens} passagens, media cumulativa de ${g.media_horas}h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se '${g.estado}' e defeito ainda nao existe.`,
    });
  }
  // Gargalo com LIMIAR proprio — o que T-073 deixou explicitamente em aberto. O registro
  // acima nomeia o estado; este decide se ele e defeito, e a decisao nao pode ser tomada
  // sobre `horas` nem sobre `media_horas`:
  //   `horas`        e soma vitalicia monotona (`:95` e `:107` nunca decrementam). Qualquer
  //                  corte nela dispara em toda rodada a partir do dia em que for cruzado.
  //   `media_horas`  e essa soma dividida pelas passagens, cumulativa e amortecida (OP-225).
  //                  Medida nos oito pontos de RES-T-047 secao 4, ela vale 5,7 / 16 / 19,1 /
  //                  19,7 / 18,7 / 20,9 / 19,9 / 19,1: de 14/ago em diante a faixa e
  //                  18,7-20,9, amplitude 1,12x, enquanto a espera por passagem nova variava
  //                  de 2,0 a 34,4 no mesmo periodo. Um corte em ~18h ali dispara em 6 dos 8
  //                  e detecta apenas o degrau unico de 12/ago — passa no criterio e nao mede
  //                  nada. OP-225 previu esse desfecho por escrito, e T-072 o reproduziu.
  // A grandeza deste gatilho e `media_recente_horas`: media das passagens que FECHARAM na
  // janela, contra a cumulativa do mesmo estado. Medida nos mesmos oito pontos, com W=2d ela
  // vale 9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8 — amplitude 4,4x, e a razao
  // dispara em 3 dos 8 (12, 14 e 15/ago). Controle shuffle com 30 seeds, embaralhando qual
  // dt pertence a cada instante de fechamento: <k> = 1,13 +/- 0,34, max 2. O 3 real fica
  // acima das 30 realizacoes embaralhadas, entao o padrao e dependencia temporal e nao
  // estrutura da marginal.
  // Severidade `baixa`, FORA de EMITEM ({alta, media}), pelo reescopo de T-072 (OP-371, saida
  // 2 do menor conserto de RC-T-072): o unico disparo fora da amostra de RES-T-072 (seis
  // instantes, ate 2026-08-24) era um lote de destravamento e nao uma taxa, e o gatilho nao
  // mede a forma da janela. Ate a condicao de forma existir, este achado e registro impresso,
  // como `gargalo-por-estado`, e nao abre oportunidade. Janela, limiar, condicao e texto nao
  // mudaram.
  const gr = m.vazao?.gargalo;
  if (gr && gr.passagens_recentes >= LIMIARES.passagensRecentesMin
        && gr.media_recente_horas != null && gr.media_horas > 0
        && gr.media_recente_horas / gr.media_horas >= LIMIARES.razaoEsperaRecente) {
    const r = Math.round((gr.media_recente_horas / gr.media_horas) * 100) / 100;
    saida.push({
      chave: "gargalo-espera-recente", tipo: "defeito", severidade: "baixa", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `A espera recente em '${gr.estado}' esta ${r}x acima da propria media historica: ${gr.media_recente_horas}h por passagem fechada nos ultimos ${LIMIARES.janelaRecenteDias} dia(s) (${gr.passagens_recentes} fechamentos) contra ${gr.media_horas}h de media cumulativa em ${gr.passagens} passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por '${gr.estado}' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma \`horas\` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.`,
    });
  }
  // Troca de identidade do TOP-1. `vazao.gargalo` e "o estado que mais acumula", nao um alvo
  // fixo: pode trocar quando a serie se move, e os dois achados acima ficam calibrados contra
  // a identidade ANTIGA ate esta comparacao perceber a troca (OP-366, medido em `T-072` secao
  // 9.1 e reproduzido de forma independente por `agente-3`: trocou de `criada` para
  // `contexto_pendente` em `2026-08-22T16:00Z`). Severidade `media`, e nao `baixa`, porque o
  // silencio sobre a troca e o proprio defeito que `T-072`/`RC-T-096`-like leituras sofreriam.
  const ga = m.vazao?.anterior;
  if (ga && ga.estado && g && g.estado && ga.estado !== g.estado) {
    saida.push({
      chave: "vazao-gargalo-trocou", tipo: "registro", severidade: "media", papel_alvo: "planejador", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `O estado com maior espera acumulada trocou de '${ga.estado}' (retrospectiva de ${ga.data}) para '${g.estado}' (agora). Todo achado chaveado no estado anterior - 'gargalo-por-estado' e 'gargalo-espera-recente' - foi calibrado contra a serie de '${ga.estado}' e passa a rodar sobre a serie de '${g.estado}' sem aviso, a nao ser por este achado.`,
    });
  }
  if (m.oportunidades.para_lab) {
    saida.push({
      chave: "op-para-lab", tipo: "registro", severidade: "baixa", papel_alvo: "curador", dono: "curador",
      texto: `${m.oportunidades.para_lab} oportunidade(s) marcada(s) para virar lab e ainda sem lab.`,
    });
  }
  // Regra do vazio (pulso-da-pesquisa.md §3): dois pulsos consecutivos MEDIDOS com zero
  // hipotese testada tem consequencia automatica na ordem do planejador, e o achado e o que
  // a declara em vigor. Um zero so, ou zero contra anterior nao-medido, nao dispara.
  const p = m.pulso;
  if (p && p.hipoteses_testadas.length === 0 && p.hipoteses_pulso_anterior === 0) {
    saida.push({
      chave: "regra-do-vazio", tipo: "defeito", severidade: "alta", papel_alvo: "planejador", dono: "planejador",
      texto: `Dois pulsos consecutivos com ZERO hipotese testada (ate ${p.periodo.fim}). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.`,
    });
  }
  if (p && p.hipoteses_testadas.length === 0 && p.oportunidades_pesquisa.abertas === 0) {
    saida.push({
      // Z-044: era `curador`, e o dono em prosa dizia "curador e diretor" — o commit escolheu a
      // metade errada. `curador.md` tem um ato so (`labs.js criar`) e postura de excecao; o que
      // falta aqui e PRODUZIR oportunidade de pesquisa, e `diretor.md` §1 e explicito: "Voce nao
      // filtra: voce produz".
      chave: "funil-de-pesquisa-seco", tipo: "defeito", severidade: "alta", papel_alvo: "diretor", dono: "diretor: quem produz oportunidade de pesquisa quando a fila seca",
      texto: `Zero hipoteses testadas no periodo E zero oportunidades de pesquisa abertas na fila. Nao ha o que o planejador aceite para reverter o quadro: o funil de ideias secou, que o protocolo pulso-da-pesquisa.md secao 3 registra como o achado pior que o vazio simples.`,
    });
  }
  return saida;
}

// A retrospectiva media e escrevia prosa numa projecao — e projecao nao e fila. O achado
// ficava correto e parado: ninguem o consumia, porque o unico caminho que vira trabalho e a
// fila de oportunidades. Em 12/ago a fila estava com ZERO abertas enquanto a retrospectiva
// apontava tres pareceres bloqueantes e 17 labs sem objeto.
//
// `--emitir` fecha esse laco. A execucao deixa de ser a unica fonte de oportunidade, que era
// a fragilidade estrutural: com a execucao parada, o sistema nao gerava mais trabalho.
//
// Dedup por CHAVE, nao por titulo: o titulo carrega numeros que mudam a cada rodada, e
// deduplicar por ele criaria uma OP nova toda vez que o contador mexesse.
// Z-043: cada achado declara `papel_alvo`, e ele e o ENDERECO — `despertar.js` roteia a
// oportunidade ao ator que acorda naquele papel. O `dono` em prosa continua ao lado porque
// explica a escolha, mas prosa nao endereca ninguem: dos 12 achados, 8 tinham dono que era
// frase ("quem consegue produzir o artefato", "quem cria a tarefa: planejador ou diretor"), e a
// oportunidade nascia sem rota.
//
// Onde a prosa nomeia dois papeis, o campo escolhe quem executa o ATO, nao quem tem opiniao:
// fechar parecer e do `revisor-critico` (`revisao-critica.js resolver`/`retirar`), criar tarefa
// a partir da fila e do `planejador`, lab e do `diretor`, abrir lab e do `curador`.
//
// O valor e conferido na origem: `createOpportunity` recusa caminho, papel aposentado e papel
// sem documento em `research/governanca/papeis/`. Achado novo sem `papel_alvo` valido quebra o
// teste "todo achado declara papel_alvo roteavel".
const MARCA = "retrospectiva:";
const EMITEM = new Set(["alta", "media"]);

// Z-043: `criar` e `listar` entram por parametro, com o padrao de producao. Nao e enfeite de
// arquitetura — e a unica forma de exercitar esta funcao sem escrever na fila REAL:
// `createOpportunity` resolve o destino por `path.resolve(__dirname, "..", "..")` e ignora
// qualquer raiz que se passe, entao um teste honesto criaria oportunidade de verdade e queimaria
// um ID (aconteceu uma vez ao escrever este teste, e a fixture teve de ser removida a mao).
//
// E foi a ausencia desse teste que deixou a emissao morta por 20 dias: nada exercitava os
// argumentos, entao ninguem viu que `classe` nunca era passada. O defeito de raiz por constante
// e o mesmo que `zeladoria.js` teve (F11); consertar em `oportunidades.js` mexe na alocacao de
// ID, que e estado compartilhado, e por isso esta registrado em `OP-568` em vez de aqui.
function emitir(achadosLista, data, deps = {}) {
  const criar = deps.criar || createOpportunity;
  const listar = deps.listar || listOpportunities;
  const vivas = listar().filter(({ metadata }) => metadata.estado !== "encerrada" && metadata.estado !== "recusada");
  const jaAberta = new Set(vivas.map(({ metadata }) => {
    const m = String(metadata.origem || "").match(/retrospectiva:([a-z-]+)/);
    return m ? m[1] : null;
  }).filter(Boolean));

  const criadas = [], ignoradas = [];
  for (const achado of achadosLista) {
    try {
    if (!EMITEM.has(achado.severidade)) { ignoradas.push({ chave: achado.chave, motivo: `severidade ${achado.severidade}` }); continue; }
    if (jaAberta.has(achado.chave)) { ignoradas.push({ chave: achado.chave, motivo: "ja ha oportunidade viva com esta chave" }); continue; }
    const titulo = achado.texto.split(".")[0].trim().slice(0, 110);
    const tipo = achado.tipo || "defeito";
    const r = criar({
      titulo, tipo, data,
      papelAlvo: achado.papel_alvo,
      // Z-043: SEM ISTO A EMISSAO ESTAVA MORTA HA 20 DIAS. `createOpportunity` exige `classe`
      // quando o tipo e `defeito` desde 2026-08-13, e `emitir` nunca passou o campo: a chamada
      // lancava, e como o laco nao tem try/catch o PRIMEIRO achado de defeito derrubava a
      // emissao inteira — inclusive os de tipo `registro`, que passariam sozinhos. As duas unicas
      // oportunidades ja nascidas de retrospectiva (`OP-018`, `OP-019`) sao de 2026-08-12, o dia
      // ANTERIOR ao campo virar obrigatorio, e nenhuma nasceu depois.
      //
      // Por que `nao-classificada` e nao uma classe especifica: as seis classes foram derivadas
      // dos INSTRUMENTOS de descoberta de defeito CIENTIFICO (divergencia entre representacoes,
      // conclusao alem da amostra, regressao...). Achado operacional — fila parada, gargalo,
      // passivo crescendo — nao cai em nenhuma, e escolher a menos errada seria atribuir causa
      // que ninguem observou, que e o erro que o proprio comentario de `CLASSES_DEFEITO` diz que
      // o campo existe para impedir. A retrospectiva mede; quem triar classifica — a mesma
      // postura que ela ja declara para `custo`. A lacuna da taxonomia esta em `OP-568`.
      ...(tipo === "defeito" ? { classe: "nao-classificada" } : {}),
      origem: `${MARCA}${achado.chave} (${data})`,
      secoes: {
        oportunidade: achado.texto,
        porque: `Limiar cruzado na retrospectiva de ${data}. Dono nomeado pela medicao: ${achado.dono}. Roteada para \`${achado.papel_alvo}\`, que e quem executa o ato.${tipo === "defeito" ? " Nasce com `classe_defeito: nao-classificada`: a retrospectiva mede e nao diagnostica causa, e as seis classes cobrem defeito cientifico, nao operacional (`OP-568`). Quem triar classifica." : ""}`,
        custo: "Nao estimado pela retrospectiva: ela mede, nao dimensiona. Quem triar estima.",
        duplicata: `Deduplicado por chave \`${achado.chave}\` contra oportunidades nao encerradas. Nenhuma viva com esta chave no momento da emissao.`,
        // Z-044: sem `morte`, a secao fica so com o placeholder e `planejar.triar` RECUSA a
        // oportunidade na entrada — em TODO tipo, nao so em pesquisa. Medido em sandbox com o
        // `createOpportunity` real: as duas OPs emitidas nasciam e as duas eram recusadas por
        // "sem criterio de morte declarado". A emissao criava documento e nao criava trabalho.
        //
        // O criterio e derivavel do proprio achado, e e o mesmo para todos: o limiar que disparou
        // deixou de ser cruzado. Quem triar refina; o que nao pode e nascer sem nenhum.
        morte: `A medida que disparou este achado volta a ficar abaixo do limiar, e a retrospectiva seguinte nao emite \`${achado.chave}\` de novo. Se a tarefa derivada encerrar sem que a medida se mova, ela falhou: o conserto nao atacou o que a medicao apontou. Numero corrente na emissao: ver a secao 'Oportunidade'.`,
      },
      motivoHistorico: `limiar '${achado.chave}' cruzado na retrospectiva de ${data}: o achado precisava virar fila, e projecao nao e fila`,
    });
    criadas.push({ chave: achado.chave, id: r.id });
    } catch (erro) {
      // Z-044: sem isto, UM achado defeituoso derruba a emissao inteira — inclusive os que
      // passariam sozinhos. Foi o formato exato da pane de `classe`: o campo obrigatorio novo
      // apareceu em `createOpportunity`, `emitir` nao o passava, e a chamada lancava. O proximo
      // campo obrigatorio reproduz a pane; com o `catch`, ele custa uma linha em `ignoradas`.
      ignoradas.push({ chave: achado.chave, motivo: `falhou ao criar: ${erro.message}` });
    }
  }
  return { criadas, ignoradas };
}

// `## Nao aplicado`, exigido por `melhoria-continua.md` §4 e ausente desde que esta
// ferramenta existe.
//
// O protocolo nomeia este item, textualmente, como "o sintoma mais grave: o loop de melhoria
// nao fecha" — e era o unico dos cinco que a retrospectiva nao sabia medir. Ou seja: a falha
// principal dela era invisivel para ela mesma. Medido em 2026-08-25 sobre 404 oportunidades:
// duas nasceram de retrospectiva (`OP-018`, `OP-019`), as duas seguem `em_tarefa` treze dias
// depois, e a tarefa de `OP-018` (`T-032`) FALHOU — a fila aponta para o passado e ninguem e
// dono. Nenhuma projecao dizia isso.
//
// O que ela NAO mede, e e limite declarado: so alcanca item que virou oportunidade com a
// marca `retrospectiva:`. Achado que a retrospectiva emitiu antes de a marca existir, ou que
// alguem transcreveu a mao para outra fila, nao aparece aqui. Ausencia nesta secao significa
// "nada marcado esta parado", nunca "tudo foi aplicado".
// `## Encerrados`, o quinto e ultimo item que `melhoria-continua.md` §4 exige: "o que
// melhorou desde a ultima, com a medida que comprova".
//
// Sem ele, o sistema so sabia contar problema. Toda leitura da retrospectiva saia enviesada
// para o pessimismo — nao porque as medidas mentissem, mas porque nenhuma delas podia cair
// visivelmente. Um loop de melhoria que nao consegue exibir melhoria nao fecha nem quando
// funciona.
//
// COMO COMPARA, e por que assim: cada retrospectiva grava um marcador `<!-- medidas ... -->`
// no rodape, no mesmo espirito do `<!-- pulso ... -->` que ja existia. A comparacao le o
// marcador da retrospectiva ANTERIOR e diffa contador a contador. Reparsear o markdown da
// anterior seria acoplar o formato de leitura ao de escrita; marcador e contrato estreito.
//
// O QUE ELE NAO PROVA, e a secao declara isso ao leitor: contador que caiu nao e conserto
// demonstrado. Parecer pode ter sido retirado, tarefa bloqueada pode ter sido cancelada,
// defeito pode ter sido reclassificado. A secao mostra a QUEDA e nomeia a medida; atribuir
// causa e leitura de quem le, e as outras secoes e que carregam o detalhe.
const COMPARAVEIS = [
  ["bloqueios", "pareceres bloqueantes abertos"],
  ["tarefas_bloqueadas", "tarefas em `bloqueada`"],
  ["op_abertas", "oportunidades abertas"],
  ["labs_sem_objeto", "labs sem objeto declarado"],
  ["nao_aplicado", "achados de retrospectiva sem fechar"],
];

function contadores(m) {
  const c = {
    bloqueios: m.bloqueios.length,
    tarefas_bloqueadas: m.tarefas.porEstado.bloqueada || 0,
    op_abertas: m.oportunidades.abertas,
    labs_sem_objeto: m.labs.sem_objeto,
    nao_aplicado: m.nao_aplicado.itens.length,
  };
  for (const d of m.oportunidades.por_classe || []) c[`def_${d.classe}`] = d.n;
  return c;
}

// O marcador da retrospectiva anterior a `hoje`. Anterior de verdade: reescrever a de hoje
// e comparar consigo mesma daria zero em tudo e chamaria isso de estabilidade.
// `dir` entra por parametro (com o default de producao) para o teste poder montar um
// diretorio de projecoes proprio. Sem isso a unica forma de exercitar a comparacao seria
// escrever na projecao real, que e regeneravel mas nao e area de teste.
function medidasAnteriores(hoje, dir = path.join(PROJECT_ROOT, "research", "projecoes")) {
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  for (const data of datas.reverse()) {
    try {
      // Z-044: era `.match(...)` nao-global, que pega a PRIMEIRA ocorrencia — e a primeira, em
      // tres das quatro projecoes com marcador, e a PROSA que esta propria ferramenta imprime
      // quando nao ha base ("Esta rodada grava o dela; a comparacao comeca na proxima"). O
      // resultado era `valores` vazio e NAO-nulo: nao caia para uma projecao mais antiga, e toda
      // medida era pulada por `!Number.isFinite(antes)`. Consequencia medida: `melhoraram` e
      // `pioraram` NUNCA foram nao-vazios em producao, e a secao "Encerrados" dizia "nenhuma
      // medida comparavel caiu" enquanto `bloqueios` ia de 29 a 37. A ultima ocorrencia e a que
      // a ferramenta grava (`renderizar` a escreve no fim do documento).
      const marcas = [...fs.readFileSync(path.join(dir, `retrospectiva-${data}.md`), "utf8").matchAll(/<!-- medidas ([^>]*)-->/g)];
      const marca = marcas.at(-1);
      if (!marca) continue;
      const valores = {};
      for (const par of marca[1].trim().split(/\s+/)) {
        const i = par.lastIndexOf("=");
        if (i > 0) valores[par.slice(0, i)] = Number(par.slice(i + 1));
      }
      // Marcador presente mas sem par legivel nao e base: seguir para uma projecao mais antiga
      // em vez de declarar "comparei e nada mudou", que foi o efeito do defeito anterior.
      if (!Object.keys(valores).length) continue;
      return { data, valores };
    } catch { /* projecao ilegivel: validar.js reporta */ }
  }
  return null;
}

function medirEncerrados(m, hoje, dir) {
  const agoraC = contadores(m);
  const anterior = medidasAnteriores(hoje, dir);
  if (!anterior) return { anterior: null, contadores: agoraC, melhoraram: [], pioraram: [] };
  const rotulo = (k) => (COMPARAVEIS.find(([c]) => c === k) || [])[1]
    || (k.startsWith("def_") ? `defeitos vivos da classe \`${k.slice(4)}\`` : k);
  const melhoraram = [];
  // Z-043: `pioraram` era um CONTADOR, e a projecao imprimia "N medida(s) subiram" sem dizer
  // quais. A comparacao ja sabia o nome e o numero das duas pontas e jogava fora justamente o
  // lado que importa: `bloqueios-abertos` foi de 3 a 37 em 23 retrospectivas seguidas e nenhuma
  // rodada acusou o crescimento. Agora e lista, com a mesma forma de `melhoraram`.
  const pioraram = [];
  for (const [k, v] of Object.entries(agoraC)) {
    const antes = anterior.valores[k];
    if (!Number.isFinite(antes)) continue;
    if (v < antes) melhoraram.push({ chave: k, rotulo: rotulo(k), antes, agora: v, queda: antes - v });
    else if (v > antes) pioraram.push({ chave: k, rotulo: rotulo(k), antes, agora: v, alta: v - antes });
  }
  melhoraram.sort((a, b) => b.queda - a.queda);
  pioraram.sort((a, b) => b.alta - a.alta);
  return { anterior: anterior.data, contadores: agoraC, melhoraram, pioraram };
}

function medirNaoAplicado(oportunidades, root, tarefas, agora) {
  // T-170 / `DEC-006`: `sem_desfecho` fica FORA de TERMINAIS_OP, e a omissao e declarada. Esta
  // secao mede "achado marcado que ainda nao foi aplicado"; uma OP `sem_desfecho` e literalmente
  // um achado que nao foi aplicado — a tarefa dela terminou e nada a resolveu —, entao ela tem
  // de continuar aparecendo. Trata-la como terminal apagaria da retrospectiva exatamente a
  // faixa que `DEC-006` criou para tornar visivel. O mesmo raciocinio vale para os dois outros
  // pares `["encerrada", "recusada"]` deste arquivo (defeitos vivos por classe, e a deduplicacao
  // de `emitir`): nos tres o par significa "decisao ja tomada", e sobre `sem_desfecho` nao ha
  // decisao tomada. Nenhum dos tres muda.
  const TERMINAIS_OP = new Set(["encerrada", "recusada"]);
  const TERMINAIS_T = new Set(["concluida", "cancelada", "falhou"]);
  const nascidas = oportunidades.filter((o) => String(o.origem || "").startsWith(MARCA));
  const paradas = nascidas.filter((o) => !TERMINAIS_OP.has(o.estado));
  if (!paradas.length) return { total_marcadas: nascidas.length, itens: [] };

  // O vinculo oportunidade -> tarefa nao existe em campo: a tarefa cita a OP no corpo. Le uma
  // vez so, e so quando ha item `em_tarefa` para resolver — varrer 100+ tarefas para nada
  // seria custo que a secao nao paga.
  const porOP = new Map();
  // T-170: `sem_desfecho` entra na condicao pelo mesmo motivo que `em_tarefa` — e a faixa em que
  // NOMEAR a tarefa muda o que o leitor faz a seguir. Sem isto a situacao sairia sem o T-NNN.
  if (paradas.some((o) => o.estado === "em_tarefa" || o.estado === "sem_desfecho")) {
    for (const t of tarefas) {
      let corpo = "";
      // `resolve` e nao `join`: em teste o root e um diretorio temporario ABSOLUTO, e
      // `join(PROJECT_ROOT, "/tmp/x")` concatena em vez de respeitar. `resolve` devolve o
      // absoluto quando ele ja e absoluto, e resolve contra a raiz quando e relativo.
      try { corpo = fs.readFileSync(path.resolve(PROJECT_ROOT, root, t.id, "tarefa.md"), "utf8"); } catch { continue; }
      for (const o of paradas) if (corpo.includes(o.id)) porOP.set(o.id, { tarefa: t.id, status: t.status });
    }
  }

  const itens = paradas.map((o) => {
    const marcado = String(o.origem).slice(MARCA.length);
    const corte = marcado.lastIndexOf(" (");
    const chave = corte > 0 ? marcado.slice(0, corte) : marcado;
    const nascida = corte > 0 ? marcado.slice(corte + 2).replace(")", "") : (o.criado_em || "");
    const t = porOP.get(o.id) || null;
    let situacao = "aguarda triagem do planejador";
    if (o.estado === "em_tarefa" && t && TERMINAIS_T.has(t.status)) {
      situacao = `**${t.tarefa} ja e \`${t.status}\` e a oportunidade nao fechou** — a fila aponta para o passado`;
    } else if (o.estado === "em_tarefa" && t) {
      situacao = `${t.tarefa} viva em \`${t.status}\``;
    } else if (o.estado === "em_tarefa") {
      situacao = "declara `em_tarefa` e nenhuma tarefa a cita";
    } else if (o.estado === "sem_desfecho") {
      // T-170: sem este ramo a OP cairia no padrao "aguarda triagem do planejador", que e falso
      // duas vezes — ela ja passou pelo planejador e a triagem nao a aceita de volta
      // (`planejar.js:224` so serve `aberta` e `aceita`). O ato que falta e sobre a propria OP.
      situacao = t
        ? `\`sem_desfecho\`: ${t.tarefa} terminou em \`${t.status}\` e nada a resolveu — refazer, encerrar apontando o que resolveu, ou recusar com motivo`
        : "`sem_desfecho`: a tarefa derivada terminou e nada a resolveu — refazer, encerrar apontando o que resolveu, ou recusar com motivo";
    }
    return { id: o.id, chave, nascida, idade_dias: nascida ? Math.round((agora - Date.parse(nascida)) / DIA) : null, estado: o.estado, situacao };
  });
  itens.sort((x, y) => (y.idade_dias ?? -1) - (x.idade_dias ?? -1));
  return { total_marcadas: nascidas.length, itens };
}

function renderizar(m, a, g = null) {
  const l = [
    "---",
    `id: RETRO-${m.data}`,
    "tipo_documento: avaliacao.retrospectiva",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${m.data}`,
    `atualizado_em: ${m.data}`,
    "---",
    "",
    `# Retrospectiva do fluxo — ${m.data}`,
    "",
    // Z-005: a projecao passa a declarar QUAL item do gatilho a produziu e com que numero.
    // Sem isso, seis projecoes congeladas ficaram sem nomear item nenhum, e nao foi possivel
    // excluir que as emissoes de 08-16 e 08-18 tivessem cruzado outro item que nao os
    // terminais.
    ...(g ? [
      "## Gatilho",
      "",
      "> Item da secao 1 de `melhoria-continua.md` que produziu esta emissao. Periodo medido:",
      `> desde **${g.desde || "o início da história"}**.`,
      "",
      ...(g.disparou
        ? g.cruzados.map((c) => `- **${c.chave}** = ${c.numero} (limiar ${c.limiar}) — ${c.texto}${c.declarado ? " — **declarado** por quem emitiu, não inferido dos eventos" : ""}`)
        : ["- **nenhum** — emitida com `--forcar`, fora do gatilho. Não conta como retrospectiva por acúmulo."]),
      "",
      `<!-- gatilho ${g.disparou ? g.cruzados.map((c) => `${c.chave}=${c.numero}`).join(" ") : "nenhum forcada=1"} -->`,
      "",
    ] : []),
    "> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção",
    "> `## Pulso da pesquisa`, o fim que o fluxo serve.",
    "",
    "## Pulso da pesquisa",
    "",
    "> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a",
    "> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui",
    "> é hipótese **não testada**, nunca hipótese que caiu.",
    "",
    `- período: ${m.pulso.periodo.inicio ? `de **${m.pulso.periodo.inicio}** (pulso anterior)` : "**toda a história** (primeiro pulso)"} até **${m.pulso.periodo.fim}**`,
    `- **hipóteses testadas: ${m.pulso.hipoteses_testadas.length}**${m.pulso.hipoteses_testadas.length ? ` — ${m.pulso.hipoteses_testadas.map((h) => `${h.id} (\`${h.status}\`)`).join(", ")}` : ""} — fonte: eventos das tarefas de classe \`pesquisa\` terminais que responderam à própria pergunta (\`falhou\` só conta pelo critério de morte; parecer bloqueante aberto não conta)`,
    ...(m.pulso.contestadas.length
      ? [`- contestadas, fora da conta: ${m.pulso.contestadas.map((h) => `${h.id} (\`${h.status}\`, bloqueante aberto)`).join(", ")} — resposta em disputa não é resposta`]
      : []),
    `- tarefas terminais no período, por classe: ${m.pulso.terminais_por_classe.map((c) => `\`${c.classe}\` ${c.n}`).join(", ") || "_nenhuma_"} — fonte: campo \`classe\` de \`tarefa.md\``,
    `- movimentos de fase/estado epistemológico: **${m.pulso.movimentos_epistemologicos}** lote(s) no período${m.pulso.movimentos_sem_data ? ` + **${m.pulso.movimentos_sem_data}** com data ilegível no log, contados à parte por não terem período` : ""} — fonte: \`research/migracao/propriedade.log.md\``,
    `- labs com atividade de pesquisa: **${m.pulso.labs_ativos.n}** de ${m.pulso.labs_ativos.total}${m.pulso.labs_ativos.n ? ` — ${m.pulso.labs_ativos.ids.join(", ")}` : ""} (labs com tarefa de qualquer classe: **${m.pulso.labs_ativos.n_qualquer_classe}**${m.pulso.labs_ativos.n_qualquer_classe ? ` — ${m.pulso.labs_ativos.ids_qualquer_classe.join(", ")}` : ""}) — fonte: campo \`lab\`/\`classe\` de \`tarefa.md\`, tarefa não-terminal ou terminal no período (\`OP-343\`: \`lab.log.md\` media escrita no arquivo, não pesquisa)`,
    `- oportunidades de pesquisa: abertas **${m.pulso.oportunidades_pesquisa.abertas}**${m.pulso.oportunidades_pesquisa.idade_mediana_dias != null ? ` (idade mediana ${m.pulso.oportunidades_pesquisa.idade_mediana_dias} dia(s))` : ""}, aceitas/em tarefa ${m.pulso.oportunidades_pesquisa.aceitas}${m.pulso.oportunidades_pesquisa.sem_desfecho ? `, **sem desfecho ${m.pulso.oportunidades_pesquisa.sem_desfecho}** (a tarefa terminou e nada as resolveu)` : ""} — fonte: front matter em \`research/oportunidades/\``,
    "",
    `<!-- pulso hipoteses_testadas=${m.pulso.hipoteses_testadas.length} periodo=${m.pulso.periodo.inicio || "inicio"}..${m.pulso.periodo.fim} -->`,
    "",
    "## Tarefas",
    "",
    `- total: **${m.tarefas.total}**`,
    ...Object.entries(m.tarefas.porEstado).sort().map(([k, v]) => `- \`${k}\`: ${v}`),
    "",
    "## Falhas — e a distinção que importa",
    "",
    `| | |`, `|---|--:|`,
    `| falhas totais | ${m.falhas.total} |`,
    `| **morreram pelo próprio critério** (resultado) | **${m.falhas.por_criterio}** |`,
    `| morreram sem chegar a testar (formulação) | ${m.falhas.ma_formulacao} |`,
    `| não absorvidas pelo lab | ${m.falhas.nao_absorvidas_pelo_lab.length} |`,
    "",
    "## Labs e fila",
    "",
    `- labs: ${m.labs.total}, abertos ${m.labs.abertos}, sem objeto **${m.labs.sem_objeto}**`,
    `- oportunidades: ${m.oportunidades.total}, abertas ${m.oportunidades.abertas}, marcadas para lab ${m.oportunidades.para_lab}`,
    `- pareceres bloqueantes: **${m.bloqueios.length}**`,
    `- transições históricas (válidas quando ocorreram, fora do \`NEXT\` atual): ${m.transicoes_historicas}`,
    "",
    ...(m.oportunidades.por_classe && m.oportunidades.por_classe.length
      ? ["## Defeitos vivos, por classe",
         "",
         "> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados",
         "> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.",
         "> Defeito encerrado antes de o campo existir aparece como `sem-classe-declarada`, e não como",
         "> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.",
         "",
         "| classe | vivos |",
         "|---|--:|",
         ...m.oportunidades.por_classe.map((c) => `| \`${c.classe}\` | ${c.n} |`),
         ""]
      : []),
    "## Vazão — o fluxo está andando?",
    "",
    "> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada",
    "> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;",
    "> parada agora mede **o que está preso**. São perguntas diferentes.",
    "",
    `- terminais: **${m.vazao.terminais.total}** (${Object.entries(m.vazao.terminais.por_desfecho).map(([k, v]) => `${k} ${v}`).join(", ")}), mediana de **${m.vazao.terminais.mediana_horas ?? "—"}h** e **${m.vazao.terminais.mediana_eventos ?? "—"}** transições da criação ao fim`,
    `- só \`concluida\`: **${m.vazao.terminais.concluidas.total}**, mediana de **${m.vazao.terminais.concluidas.mediana_horas ?? "—"}h**`,
    // Z-040: sem a quebra por classe a mediana geral nao descreve nenhuma populacao real.
    `- mediana por classe (só \`concluida\`): ${Object.entries(m.vazao.terminais.por_classe).map(([c, v]) => `\`${c}\` **${v.mediana_horas_concluidas ?? "—"}h** em ${v.concluidas}`).join(" · ") || "—"}`,
    `- gargalo: **\`${m.vazao.gargalo?.estado ?? "—"}\`** com ${m.vazao.gargalo?.horas ?? 0}h somadas em ${m.vazao.gargalo?.passagens ?? 0} passagens${m.vazao.anterior?.estado && m.vazao.anterior.estado !== (m.vazao.gargalo?.estado ?? null) ? ` — **trocou** desde a retrospectiva de ${m.vazao.anterior.data} (era \`${m.vazao.anterior.estado}\`)` : ""}`,
    `- viva parada há mais tempo: ${m.vazao.parada_mais_antiga ? `**${m.vazao.parada_mais_antiga.id}** em \`${m.vazao.parada_mais_antiga.estado}\` há ${m.vazao.parada_mais_antiga.horas}h` : "_nenhuma_"}`,
    "",
    `<!-- vazao gargalo_estado=${m.vazao.gargalo?.estado ?? "—"} -->`,
    "",
    "> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por",
    "> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de",
    `> ${LIMIARES.janelaRecenteDias} dia(s), e é a única das duas que pode cair. \`—\` é nada fechou na janela, não zero.`,
    "",
    `| estado | espera acumulada | passagens | média | recente (${LIMIARES.janelaRecenteDias}d) | fechamentos |`,
    "|---|--:|--:|--:|--:|--:|",
    ...m.vazao.espera_por_estado.map((e) => `| \`${e.estado}\` | ${e.horas}h | ${e.passagens} | ${e.media_horas}h | ${e.media_recente_horas == null ? "—" : `${e.media_recente_horas}h`} | ${e.passagens_recentes} |`),
    "",
    "## Não aplicado",
    "",
    "> Exigido por `melhoria-continua.md` §4, que chama este item de **\"o sintoma mais grave:",
    "> o loop de melhoria não fecha\"**. Era o único dos cinco que esta ferramenta não media —",
    "> a falha principal dela era invisível para ela mesma.",
    "",
    "> Mede: oportunidade nascida de retrospectiva anterior (`origem: retrospectiva:<chave>`)",
    "> que ainda não chegou a `encerrada` nem `recusada`. **Limite declarado:** só alcança o que",
    "> carrega essa marca. Seção vazia significa *nada marcado está parado*, nunca *tudo foi",
    "> aplicado*.",
    "",
    ...(m.nao_aplicado.itens.length
      ? [`- **${m.nao_aplicado.itens.length}** de ${m.nao_aplicado.total_marcadas} oportunidade(s) nascida(s) de retrospectiva seguem sem fechar`,
         "",
         "| OP | chave do achado | nascida em | idade | estado | situação |",
         "|---|---|---|--:|---|---|",
         ...m.nao_aplicado.itens.map((i) => `| ${i.id} | \`${i.chave}\` | ${i.nascida || "—"} | ${i.idade_dias == null ? "—" : `${i.idade_dias}d`} | \`${i.estado}\` | ${i.situacao} |`),
         ""]
      : [`Nenhuma das ${m.nao_aplicado.total_marcadas} oportunidade(s) marcada(s) como nascida de retrospectiva está parada.`,
         ""]),
    "## Encerrados",
    "",
    "> Exigido por `melhoria-continua.md` §4: *\"o que melhorou desde a última, com a medida",
    "> que comprova\"*. Sem esta seção nenhuma medida podia **cair** visivelmente, e a leitura",
    "> da retrospectiva saía enviesada para o pessimismo mesmo quando o fluxo melhorava.",
    "",
    "> **O que uma queda NÃO prova.** Contador menor não é conserto demonstrado: parecer pode",
    "> ter sido retirado, tarefa bloqueada pode ter sido cancelada, defeito pode ter sido",
    "> reclassificado. A seção exibe a queda e nomeia a medida; a causa está nas outras seções.",
    "",
    ...(m.encerrados.anterior === null
      ? ["_Sem base de comparação:_ nenhuma retrospectiva anterior carrega o marcador",
         "`<!-- medidas ... -->`. Esta rodada grava o dela; a comparação começa na próxima.",
         ""]
      : [`- comparado com a retrospectiva de **${m.encerrados.anterior}**`,
         ...(m.encerrados.melhoraram.length
           ? ["",
              "| medida | antes | agora | queda |",
              "|---|--:|--:|--:|",
              ...m.encerrados.melhoraram.map((e) => `| ${e.rotulo} | ${e.antes} | ${e.agora} | **-${e.queda}** |`)]
           : ["- **nenhuma medida comparável caiu.** Isso não é atestado de parada: as medidas",
              "  cobrem o que se sabia contar, e melhoria fora delas não aparece aqui"]),
         "",
         ...(m.encerrados.pioraram.length
           ? [`> ${m.encerrados.pioraram.length} medida(s) comparável(is) **subiram** desde ${m.encerrados.anterior}. Esta seção mostra o que melhorou; o que piorou vai nomeado abaixo, porque contar sem nomear foi como \`bloqueios-abertos\` passou de 3 a 37 em 23 retrospectivas sem nenhuma acusar o crescimento.`, "",
              "| medida | antes | agora | alta |", "|---|--:|--:|--:|",
              ...m.encerrados.pioraram.map((e) => `| ${e.rotulo} | ${e.antes} | ${e.agora} | **+${e.alta}** |`), ""]
           : []),
        ]),
    "## Achados",
    "",
  ];
  if (!a.length) l.push("Nenhum limiar cruzado nesta rodada. Isso não é atestado de saúde: os limiares cobrem o que se sabia medir.", "");
  for (const x of a) l.push(`### ${x.severidade} — dono: ${x.dono}`, "", x.texto, "");
  // Marcador de contadores, no mesmo espirito do `<!-- pulso ... -->`: e o que a proxima
  // rodada le para montar `## Encerrados`. Contrato estreito de proposito — reparsear a
  // tabela em markdown acoplaria o formato de leitura ao de escrita.
  l.push("", `<!-- medidas ${Object.entries(m.encerrados.contadores).map(([k, v]) => `${k}=${v}`).join(" ")} -->`, "");
  return l.join("\n");
}

// Z-005 (migrado de OP-188). `main()` escrevia a projecao incondicionalmente: o gatilho da
// secao 1 de `melhoria-continua.md` nunca era consultado, entao emissao por gatilho e emissao
// por chamada avulsa eram indistinguiveis depois do fato — e a projecao nunca dizia QUAL dos
// quatro itens disparou.
//
// Dois dos quatro itens sao mecanicos e a ferramenta os mede sozinha. Os outros dois
// (bloqueante reincidente, defeito de norma/ferramenta que travou o fluxo) dependem de
// julgamento e NAO sao inferiveis dos eventos; quem os observou nomeia com `--gatilho`.
//
// A escolha de recusar em vez de emitir mesmo assim e deliberada: retrospectiva emitida sem
// gatilho e exatamente a "retrospectiva vazia em semana parada" que a secao 1 existe para
// evitar. `--forcar` continua disponivel e fica gravado na projecao.
const ITENS_GATILHO = {
  terminais: { limiar: 10, texto: "tarefas terminais desde a ultima retrospectiva" },
  devolucoes: { limiar: 3, texto: "devolucoes ou rejeicoes desde a ultima retrospectiva" },
  bloqueante_reincidente: { limiar: 1, texto: "achado bloqueante que ja tinha aparecido antes", manual: true },
  defeito_de_fluxo: { limiar: 1, texto: "defeito de norma ou ferramenta que travou o fluxo", manual: true },
};

function contarDevolucoes(root, inicio) {
  let n = 0;
  for (const tarefa of listTasks(root)) {
    for (const evento of eventosDe(root, tarefa.id)) {
      if (evento.payload?.estado_destino !== "devolvida") continue;
      if (inicio === null) { n += 1; continue; }
      const quando = Date.parse(evento.at);
      if (Number.isFinite(quando) && quando >= inicio) n += 1;
    }
  }
  return n;
}

function gatilho(m, options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const desde = m.pulso.periodo.inicio;
  const inicio = desde ? Date.parse(desde + "T00:00:00-03:00") : null;
  const terminais = m.pulso.terminais_por_classe.reduce((s, c) => s + c.n, 0);
  const devolucoes = contarDevolucoes(root, inicio);
  const medido = { terminais, devolucoes };
  const cruzados = [];
  for (const [chave, item] of Object.entries(ITENS_GATILHO)) {
    if (item.manual) continue;
    if (medido[chave] >= item.limiar) cruzados.push({ chave, numero: medido[chave], limiar: item.limiar, texto: item.texto, declarado: false });
  }
  const declarado = String(options.gatilho || "").trim();
  if (declarado && ITENS_GATILHO[declarado]) {
    const item = ITENS_GATILHO[declarado];
    if (!cruzados.some((c) => c.chave === declarado)) {
      cruzados.push({ chave: declarado, numero: medido[declarado] ?? item.limiar, limiar: item.limiar, texto: item.texto, declarado: true });
    }
  }
  return { desde, medido, cruzados, disparou: cruzados.length > 0 };
}

function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const m = medir({ root: o.root });
  const a = achados(m);
  const g = gatilho(m, { root: o.root, gatilho: o.gatilho !== "true" ? o.gatilho : null });
  if (o.json === "true") { process.stdout.write(`${JSON.stringify({ ...m, achados: a, gatilho: g }, null, 2)}
`); return 0; }
  const forcado = o.forcar === "true";
  if (!g.disparou && !forcado) {
    console.log(`[RETROSPECTIVA] nenhum item do gatilho cruzou desde ${g.desde || "o inicio"}: ${g.medido.terminais}/10 terminais, ${g.medido.devolucoes}/3 devolucoes.`);
    console.log("Os outros dois itens dependem de julgamento e nao sao inferiveis dos eventos.");
    console.log("Se um deles ocorreu, nomeie: --gatilho bloqueante_reincidente | --gatilho defeito_de_fluxo.");
    console.log("Para emitir sem gatilho (fica gravado na projecao): --forcar true.");
    return 0;
  }
  // O nome colidia por dia: duas emissoes na mesma data sobrescreviam a primeira em silencio.
  let destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}.md`);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  for (let n = 2; fs.existsSync(destino); n += 1) {
    destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}-${n}.md`);
  }
  fs.writeFileSync(destino, renderizar(m, a, g), "utf8");
  console.log(`gerado: ${path.relative(PROJECT_ROOT, destino).split(path.sep).join("/")}`);
  if (g.disparou) g.cruzados.forEach((c) => console.log(`gatilho: ${c.chave} = ${c.numero} (limiar ${c.limiar})${c.declarado ? " [declarado]" : ""}`));
  else console.log("gatilho: NENHUM — emitida com --forcar");
  a.forEach((x) => console.log(`[${x.severidade}] ${x.dono}: ${x.texto.split(".")[0]}.`));
  console.log(`${a.length} achado(s)`);
  if (o.emitir === "true") {
    const r = emitir(a, m.data);
    r.criadas.forEach((c) => console.log(`emitida ${c.id} para '${c.chave}'`));
    r.ignoradas.forEach((c) => console.log(`nao emitida '${c.chave}': ${c.motivo}`));
    console.log(`${r.criadas.length} oportunidade(s) emitida(s). Rode 'oportunidades.js fila' para regenerar a projecao.`);
  }
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[RETROSPECTIVA] ${e.message}`); process.exitCode = 1; }
}

module.exports = { ITENS_GATILHO, LIMIARES, achados, gatilho, emitir, gargaloAnterior, gargaloComoDe, linhaDoTempoGargalo, medir, medirEncerrados, medirNaoAplicado, medirPulso, medirVazao, regraDoVazio, renderizar, ultimosPulsos };

## research/tarefas/T-047/outbox/resultado.md

---
id: RES-T-047
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-047
papel_executor: agente-cientifico
ator: agente-1
criado_em: 2026-08-19
atualizado_em: 2026-08-19
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-047 — o alarme `fila-parada` nao enxerga o gargalo `criada`

## 0. Aceite do bundle

Conferi por `sha256sum` as 10 fontes de que este resultado depende, contra
`bundle/prova-contexto.md`: `retrospectiva.js`, `tarefas.js`, as sete projecoes
`retrospectiva-2026-08-12..19.md` e `OP-055`. **As 10 batem.** Comando, rodado dentro de
`bundle/arquivos/`:

    sha256sum research/ferramentas/retrospectiva.js research/ferramentas/tarefas.js \
      research/projecoes/retrospectiva-2026-08-1*.md research/oportunidades/OP-055-*.md

**Defeito formal registrado no aceite, nao bloqueante.** O campo `## Objetivo` de
`research/tarefas/T-047/tarefa.md` termina em "nada compara a tend" — cortado no meio da
palavra. Nao devolvi a tarefa porque `bundle/instrucoes.md` traz o escopo inteiro e nao
depende do trecho perdido. O corte e a assinatura de **OP-138**, ja aberta, e por isso nao
registro achado novo.

## 1. Hipotese (pre-registrada em OP-055, criterio de morte)

- **Hipotese:** se o achado `fila-parada` so dispara sobre o relogio da tarefa VIVA parada
  no estado atual, entao a espera acumulada no estado `criada` pode crescer sem limite sem
  jamais aparecer em achado nenhum, porque as duas grandezas sao calculadas sobre
  populacoes diferentes de tarefas.
- **Predicao:** ao rodar `retrospectiva.js --json true` com o historico atual,
  `vazao.gargalo.estado` sera `criada` com o maior valor ja medido, e `achados[].chave`
  **nao** contera `fila-parada`.
- **Criterio de sucesso:** apoiada se `vazao.gargalo.estado == "criada"` e nenhum achado
  emitido nomear `criada`.
- **Criterio de morte:** abandonada se algum achado nomear o gargalo `criada` com a serie
  crescente.
- **Rigor pretendido:** R2 (medicao unica sobre estado vivo, nao replicavel por seeds).

## 2. O que o codigo faz — leitura, com arquivo e linha

Todas as afirmacoes desta secao vem de **ler** os arquivos congelados em
`bundle/arquivos/`, com os numeros de linha conferidos por `awk` e `grep -n`.

### 2.1 O gatilho de `fila-parada`

`research/ferramentas/retrospectiva.js:407` filtra **`m.vazao.paradas`** pelo campo
**`p.horas`**, com o limiar **`LIMIARES.horasParadaViva`**, declarado em
`retrospectiva.js:59` com o valor **72**:

    407:  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
    408:  if (presas.length >= LIMIARES.tarefasParadas) {

`LIMIARES.tarefasParadas` vale **3** (`retrospectiva.js:61`). Sao portanto **dois** portoes
em serie, e ambos sobre `paradas` — nenhum sobre a espera acumulada.

### 2.2 O gargalo nunca e gatilho: e so narrativa dentro do achado alheio

`retrospectiva.js:409` le `m.vazao.gargalo` **depois** do `if` da linha 408, e o unico uso
dele em texto de achado esta em `retrospectiva.js:412`. Varri o arquivo inteiro:

    grep -n 'gargalo\|espera_por_estado' retrospectiva.js

As unicas ocorrencias sao `:60` e `:80` (comentarios), `:119` e `:120` (construcao do
retorno), `:409` e `:412` (dentro do `if`) e `:551`, `:555`, `:560` (renderizacao da
projecao). **Nenhuma linha de `achados()` testa `gargalo` ou `espera_por_estado` contra
limiar nenhum.** O gargalo so chega ao leitor como oracao subordinada de um achado que
dispara por outra medida.

### 2.3 Por que as duas medidas sao de populacoes disjuntas

Em `medirVazao` (`retrospectiva.js:82`):

- `retrospectiva.js:90-97` — para **toda** tarefa, incluindo as terminais, soma os
  intervalos FECHADOS em `porEstado`. `retrospectiva.js:91` rotula o primeiro intervalo de
  toda tarefa como `"criada"`, sempre;
- `retrospectiva.js:105-109` — so para tarefa **nao terminal**, calcula
  `aberto = agora - ultimo` a partir do ULTIMO evento, soma em `porEstado` **e** empurra a
  entrada em `paradas` com o estado ATUAL da tarefa.

Logo: uma tarefa so entra em `paradas` no estado `criada` se estiver **sentada em `criada`
agora**. Toda a espera de tarefas que ja sairam de `criada` vive exclusivamente em
`espera_por_estado`, e `paradas` nunca a ve. Nao e um relogio que "zera": sao dois
contadores que nunca olharam para o mesmo conjunto.

### 2.4 O que a recriacao faz ao relogio

`research/ferramentas/tarefas.js:573` monta o evento de criacao com
`at = new Date().toISOString()` (`tarefas.js:567`), `seq: 1` e **`prevHash: null`** — cadeia
de eventos nova, sem ligacao com a tarefa cancelada que a originou.
`retrospectiva.js:98` toma `ev.at(-1).at`, entao para a tarefa recriada o `aberto` da linha
105 comeca em zero. **Isto e leitura de codigo, nao reproducao:** nao recriei tarefa nenhuma
nesta rodada, e o log de eventos de T-036..T-041 nao esta no bundle (secao 8).

### 2.5 Nada compara retrospectivas consecutivas — a varredura

Rodei tres varreduras. A primeira, sobre `retrospectiva.js`:

    grep -n 'projecoes' retrospectiva.js
    grep -n 'readFileSync\|readdirSync\|match(' retrospectiva.js

O diretorio `research/projecoes` e tocado em exatamente tres pontos: `:145`
(`pulsoAnterior`), `:166` (`ultimosPulsos`) e `:579` (destino da escrita). Os dois leitores
aplicam **um unico regex**, identico nos dois — `<!-- pulso hipoteses_testadas=(\d+)` —
em `:154` e `:175`.

A segunda, sobre todo o bundle:

    grep -rn 'retrospectiva-' --include=*.js --include=*.md .
    grep -rn 'gargalo\|espera_por_estado' --include=*.js --include=*.md .

Fora das proprias projecoes, nenhum arquivo do bundle le uma projecao de retrospectiva alem
de `retrospectiva.js`, e nenhum consumidor de `gargalo` ou `espera_por_estado` existe fora
dele. As unicas mencoes sao em `OP-055` e `OP-188`, que sao achados, nao consumidores.

A terceira, por termo, sobre `retrospectiva.js`, cobrindo 14 termos:

    grep -nEi 'tend[eê]ncia|anterior|delta|crescimento|cresce|s[eé]rie|comparar|compara|varia[cç][aã]o|hist[oó]ric|previous|trend|diff' retrospectiva.js

Toda ocorrencia de `anterior` (`:139`, `:140`, `:141`, `:144`, `:194`, `:197`, `:245`,
`:257`, `:268`, `:280`, `:423`) esta no circuito do **pulso**; `transicoes_historicas`
(`:349`, `:533`) e contagem de um instante, nao comparacao entre instantes. **Nenhum termo
caiu em `vazao`.**

Conclusao da varredura: o unico valor que atravessa de uma retrospectiva para a seguinte e
`hipoteses_testadas`. Nenhum numero de vazao e lido de volta.

## 3. Medicao do estado vivo

**Comando** (a forma autorizada, e so ela), do diretorio do projeto:

    node research/ferramentas/retrospectiva.js --json true

**Prova de que nao escreveu.** O `sha256` de `research/projecoes/retrospectiva-2026-08-19.md`
antes e depois deu `06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f` nos
dois, e a contagem de arquivos `retrospectiva-*` em `research/projecoes/` permaneceu **7**.
Bate com a leitura de `retrospectiva.js:578`, onde o ramo `if (o.json === "true")` da
`return 0` antes do `fs.writeFileSync` de `:581`.

### 3.1 `vazao.gargalo`

    {"estado":"criada","horas":1359.2,"passagens":71,"media_horas":19.1}

### 3.2 `vazao.espera_por_estado` (lista completa, 10 entradas, na ordem do JSON)

| estado | horas somadas | passagens | media_horas |
|---|---|---|---|
| `criada` | 1359.2h | 71 | 19.1h |
| `contexto_pendente` | 503.2h | 84 | 6h |
| `bloqueada` | 410.1h | 35 | 11.7h |
| `contexto_pronto` | 136.2h | 43 | 3.2h |
| `resultado_entregue` | 71.4h | 49 | 1.5h |
| `em_revisao` | 63.4h | 48 | 1.3h |
| `em_conformidade` | 48.7h | 29 | 1.7h |
| `montando_contexto` | 33.4h | 70 | 0.5h |
| `reivindicada` | 13h | 43 | 0.3h |
| `executando` | 2h | 42 | 0h |

`criada` e o maior, e e **2,7 vezes** o segundo colocado (1359,2 / 503,2 = 2,70).

### 3.3 `vazao.paradas` contra o limiar

- entradas em `paradas`: **19**;
- entradas com `horas >= 72`: **0**. Nao "menos de 3": **zero**;
- maior parada viva: **49,2h**, `T-053` em `contexto_pendente`, que e tambem
  `parada_mais_antiga`;
- distribuicao por estado das 19: `contexto_pendente` 14, `bloqueada` 2,
  `montando_contexto` 2, `reivindicada` 1. **`criada`: 0.**

O portao de `retrospectiva.js:407` corta tudo, e `:408` nunca e avaliado com lista nao
vazia.

### 3.4 `achados[].chave`

    ["ma-formulacao", "bloqueios-abertos", "op-para-lab"]

**`fila-parada` nao esta entre eles.**

### 3.5 Contexto do denominador

`tarefas.total` = **71**; `vazao.concluidas.total` = **52**. As 71 passagens de `criada`
igualam exatamente o total de tarefas — coerente com `retrospectiva.js:91`, que da a toda
tarefa exatamente uma passagem por `criada`.

## 4. A serie do gargalo `criada`

Um valor por projecao, com a fonte de cada um. As sete primeiras linhas vem dos arquivos
congelados em `bundle/arquivos/research/projecoes/`, lidos por `grep -n 'gargalo:'` e pela
linha da tabela de espera por estado; a oitava vem do comando da secao 3, campo
`vazao.gargalo`.

| data | horas somadas | passagens | media_horas | fonte |
|---|---|---|---|---|
| 2026-08-12 | 193.5h | 34 | 5.7h | `retrospectiva-2026-08-12.md:44` e `:49` |
| 2026-08-13 | 543.9h | 34 | 16h | `retrospectiva-2026-08-13.md:59` e `:64` |
| 2026-08-14 | 785h | 41 | 19.1h | `retrospectiva-2026-08-14.md:75` e `:80` |
| 2026-08-15 | 808h | 41 | 19.7h | `retrospectiva-2026-08-15.md:78` e `:83` |
| 2026-08-16 | 975h | 52 | 18.7h | `retrospectiva-2026-08-16.md:80` e `:85` |
| 2026-08-18 | 1339.6h | 64 | 20.9h | `retrospectiva-2026-08-18.md:79` e `:84` |
| 2026-08-19 | 1353.2h | 68 | 19.9h | `retrospectiva-2026-08-19.md:79` e `:84` |
| 2026-08-19 (vivo) | 1359.2h | 71 | 19.1h | comando da secao 3, `vazao.gargalo` |

**A serie cresce, e cresce em todos os oito pontos, sem uma unica queda.** As tres primeiras
linhas sao exatamente as que `OP-055` cita (193,5h, 543,9h, 785h) e conferem com a fonte
congelada.

Nao ha projecao de 17/ago no bundle nem em `research/projecoes/` (contagem: 7 arquivos), e
`OP-188` ja registra que a saida e nomeada por data local — nao registro isso de novo.

**Recomputacao (papel, secao 6).** `media_horas` e recomputavel de `horas / passagens`
dentro do arredondamento de ambos: 1359,2/71 = 19,14 contra 19,1 publicado; 785/41 = 19,15
contra 19,1; 193,5/34 = 5,69 contra 5,7; 1339,6/64 = 20,93 contra 20,9. As duas grandezas
sao arredondadas de forma independente a partir de milissegundos (`retrospectiva.js:69` e
`:115`), entao a concordancia esperada e no ultimo algarismo, e e o que se observa.

## 5. Anomalia — reportada antes de interpretar

**O que era esperado:** que a serie crescente de `criada` fosse evidencia de um gargalo
piorando, e que comparar dois valores consecutivos fosse o conserto natural.

**O que foi observado:** duas coisas que nao encaixam nisso.

1. `espera_por_estado` **so pode crescer**. A soma de `retrospectiva.js:95` e `:107` nunca
   decrementa, e tarefas terminais permanecem no laco de `:87` — `vazao.concluidas.total` =
   52 confirma que 52 tarefas terminais continuam contribuindo. E soma vitalicia sobre um
   conjunto que so aumenta, nao taxa. Crescer nao e sinal: e a unica coisa que ela sabe
   fazer.
2. A **media** por passagem esta parada. De 14/ago em diante: 19,1 / 19,7 / 18,7 / 20,9 /
   19,9 / 19,1. Enquanto o total foi de 785h a 1359,2h, a espera media por passagem nao
   saiu da faixa de 18,7h a 20,9h. O crescimento do total de 14/ago em diante e explicado
   pelas passagens (41 para 71), isto e, por terem sido criadas mais tarefas — nao por cada
   tarefa esperar mais.

**Por que e estranho:** o mesmo instante em que a soma de `criada` esta no seu maximo
historico (1359,2h) e o instante em que ha **zero** tarefas vivas em `criada` (secao 3.3).
As duas afirmacoes sao verdadeiras juntas, e essa e a demonstracao mais forte de que
`espera_por_estado` e `paradas` nao medem o mesmo objeto.

**Teste que distingue bug de fenomeno:** se for fenomeno (backlog de `criada` drenado, e a
soma so guardando historia), entao a media por passagem fica estavel enquanto as passagens
crescem — foi o observado. Se fosse gargalo piorando, a media subiria. O teste discriminante
que **nao** pude rodar: a serie de `paradas` filtrada por `estado == "criada"` em cada uma
das sete datas, que exigiria o log de eventos historico e nao esta no bundle.

**Interpretacao, so agora e limitada ao que foi medido:** o defeito que `OP-055` enuncia
esta confirmado — o alarme nao ve `criada`. Mas a leitura de que "o gargalo esta crescendo"
nao se sustenta nesta serie sozinha, porque a serie e monotona por construcao. Quem
consertar o alarme comparando totais consecutivos vai construir um alarme que dispara
sempre, o que e tao inutil quanto um que nunca dispara. Isso vai como proposta, nao como
conserto: nao edito ferramenta do fluxo.

## 6. Resposta ao criterio de morte, na forma pre-registrada

**Pergunta:** com o historico atual, ALGUM achado nomeia o gargalo `criada` com a serie
crescente?

**Resposta: nenhum.** Duas medicoes independentes:

- na rodada viva, `achados[].chave` = `["ma-formulacao","bloqueios-abertos","op-para-lab"]`
  (secao 3.4);
- nas sete projecoes congeladas, a contagem de ocorrencias da palavra `criada` na secao
  `## Achados` e **0 em todas as sete**. Comando:
  `awk '/^## Achados/,0' <arquivo> | grep -c "criada"`. E a assinatura textual de
  `fila-parada` (`retrospectiva.js:412`, o trecho "paradas ha mais de") nao aparece em
  nenhuma das sete: `grep -n 'paradas ha mais de' retrospectiva-2026-08-1*.md` devolve
  vazio. **`fila-parada` nunca disparou na janela inteira de 12 a 19/ago.**

**A distincao que nao resolvo por conta propria.** O criterio como escrito em `OP-055` diz
que, se nenhum achado nomear o gargalo `criada`, a **tarefa derivada** falhou. A tarefa
derivada e a do conserto, e ela **nao existe**. Aplicado a T-047, "nenhum achado nomeia" e o
**resultado esperado sob a hipotese**, nao a morte dela: T-047 mede o defeito, nao o
conserta. Declaro a distincao e deixo a decisao para o `revisor-critico`; nao reescrevi o
criterio.

## 7. Classificacao

- **estado de execucao:** `passou`. A execucao satisfez o criterio pre-registrado da secao
  1: `vazao.gargalo.estado == "criada"` com o maior valor da serie, e nenhum achado nomeando
  `criada`. `passou` aqui significa **apenas** isso — nao e hipotese provada nem claim
  confirmado;
- **rigor alcancado:** **R2**. Medicao unica sobre estado vivo, com fontes conferidas por
  hash e comando declarado, mas nao replicavel: rodar de novo amanha da outros numeros, e
  nao ha seeds nem repeticao. As sete projecoes congeladas dao a serie, nao replicas;
- **nao promovo claim, nao classifico entidade, e nao escrevi em `obsidian/` nem em
  `legacy/`.** Escrevi apenas `outbox/resultado.md` e `outbox/propostas.md`.

## 8. O que NAO foi medido — declarado

1. **`research/tarefas/T-036..T-041/eventos/` nao esta congelado no bundle.** A afirmacao de
   `OP-055` de que essas tarefas "estao em `criada` com um unico evento cada" **nao foi
   verificada** e nao sustenta nada aqui. O comando autorizado devolve agregados de
   `medirVazao`, nao o log por tarefa. Observo apenas, dos agregados, que hoje ha zero
   tarefas vivas em `criada` (secao 3.3) — o que e consistente com aquelas tarefas ja terem
   saido de `criada`, e nao prova nada sobre o que elas eram em 14/ago;
2. **`AGENTS.md` nao entra em bundle nenhum** (sem cabecalho, na raiz; nenhuma das tres
   rotas de `resolveSources` o alcanca — `OP-176`, aberta). Nao li o texto dele. A instrucao
   herdada dele e cumprida nao promovendo claim, e nada em T-047 depende de le-lo;
3. **`package.json` nao foi congelado** (fora de `research/` e de `legacy/`). O script
   `npm run research:retrospectiva` **nao foi conferido pelo bundle** e nao o usei — a
   medicao da secao 3 invocou `node research/ferramentas/retrospectiva.js` diretamente;
4. **Nao reproduzi a recriacao de tarefa.** A secao 2.4 e leitura de `tarefas.js`, nao
   execucao;
5. **Nao medi a serie de `paradas` por estado ao longo das sete datas**, que e o teste
   discriminante da secao 5 — exigiria o log historico, ausente do bundle;
6. **`fila-oportunidades.md` foi excluido do bundle por escopo**; nada aqui afirma coisa
   alguma sobre a fila de oportunidades alem das chaves de achado devolvidas pelo comando.

## 9. Limite do que este resultado afirma

Afirma que, no repositorio em 2026-08-19, o achado `fila-parada` de `retrospectiva.js` esta
condicionado a `paradas` e ao limiar de 72h (`:407` e `:59`), que zero das 19 paradas vivas
cruza esse limiar, que o gargalo medido e `criada` com 1359,2h, que nenhum achado o nomeia,
e que nada no bundle compara valores de vazao entre retrospectivas consecutivas.

**Nao afirma** que o fluxo esta com um gargalo piorando em `criada` — a secao 5 mostra que a
serie e monotona por construcao e que a media esta estavel. **Nao afirma** o que fazer:
`retrospectiva.js` nao foi tocado, e o conserto esta em `propostas.md` como proposta.

## research/revisoes/RC-T-047-a-medicao-de-res-t-047-reproduz-integralmente-e-a-leitura-de.md

---
id: RC-T-047
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-047
severidade: maior
estado: aberta
origem: T-047, papel revisor-critico, ator agente-2
ator: agente-2
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RC-T-047 — a medicao de RES-T-047 reproduz integralmente, e a leitura de estabilidade da secao 5 se apoia em media cumulativa lida como taxa recente

## Contrato e execução

**O que foi prometido.** `bundle/instrucoes.md` ESCOPO: medir se o alarme `fila-parada` de
`retrospectiva.js` enxerga o gargalo que `OP-055` nomeia (espera acumulada em `criada`), e
se alguma coisa compara a TENDENCIA entre retrospectivas consecutivas. Nao consertar. Quatro
criterios de aceitacao: declarar o que mediu / nao mediu / o limite do que afirma; toda
afirmacao sobre codigo com arquivo e linha e toda afirmacao sobre a fila com o comando; a
serie de `criada` com um valor por projecao e a fonte de cada um; as tres nao-medicoes
explicitas.

**O que de fato foi medido, conferido por mim.** Refiz as medicoes de forma independente,
contra o mesmo bundle congelado e contra o repositorio vivo.

Leitura de codigo — todas as linhas citadas por `RES-T-047` conferem, byte a byte, em
`bundle/arquivos/research/ferramentas/retrospectiva.js`:

| afirmacao de RES-T-047 | conferido |
|---|---|
| `:59` `horasParadaViva: 72` | confere |
| `:61` `tarefasParadas: 3` | confere |
| `:407` filtra `m.vazao.paradas` por `p.horas >= LIMIARES.horasParadaViva` | confere |
| `:408` segundo portao, `presas.length >= LIMIARES.tarefasParadas` | confere |
| `:409` le `m.vazao.gargalo` **dentro** do `if` de `:408` | confere |
| `:412` unico texto de achado que cita o gargalo | confere |
| `:90-97` intervalos fechados, TODA tarefa; `:91` rotula o primeiro como `criada` | confere |
| `:105-109` so tarefa nao terminal; `paradas` recebe o estado ATUAL | confere |
| a varredura de `gargalo` e `espera_por_estado` da so `:60 :80 :119 :120 :409 :412 :551 :555 :560` | confere, exatamente essas nove |
| `:578` o ramo `--json true` da `return 0` antes do `writeFileSync` de `:581` | confere |

Medicao viva — rodei eu mesmo `node research/ferramentas/retrospectiva.js --json true`, a
mesma forma autorizada, com o `sha256` de `research/projecoes/retrospectiva-2026-08-19.md`
tomado antes e depois: `06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f`
nos dois, e a contagem de `retrospectiva-*` permaneceu 7. **A prova de read-only da secao 3
reproduz.**

| grandeza | RES-T-047 | minha rodada |
|---|---|---|
| `vazao.gargalo` | `criada` 1359.2h / 71 / 19.1 | **identico** |
| `achados[].chave` | `ma-formulacao, bloqueios-abertos, op-para-lab` | **identico** |
| entradas em `paradas` | 19 | 19 |
| entradas com `horas >= 72` | 0 | 0 |
| tarefas vivas em `criada` | 0 | 0 |
| `tarefas.total` / `concluidas.total` | 71 / 52 | 71 / 52 |
| maior parada viva | 49,2h, `T-053` em `contexto_pendente` | 49,6h, `T-053` em `contexto_pendente` |

A unica divergencia e a esperada pela passagem do tempo, e o proprio `RES-T-047` a antecipa
ao declarar rigor R2 ("rodar de novo amanha da outros numeros").

Serie da secao 4 — conferi as sete linhas contra os arquivos congelados, com os numeros de
linha citados. A busca por `gargalo:` e a linha da tabela de espera por estado devolvem
193.5/34, 543.9/34, 785/41, 808/41, 975/52, 1339.6/64, 1353.2/68 — **as sete conferem, e as
referencias de linha citadas (`:44 :49`, `:59 :64`, `:75 :80`, `:78 :83`, `:80 :85`,
`:79 :84`, `:79 :84`) estao corretas**.

Criterio de morte — conferi as duas medicoes da secao 6: a contagem de `criada` dentro da
secao `## Achados` da **0 nas sete projecoes**; a busca pela assinatura textual de
`retrospectiva.js:412` ("paradas ha mais de") sobre as sete devolve **vazio**. `fila-parada`
nunca disparou na janela.

**A lacuna.** Nenhuma no que foi medido. A lacuna esta em **uma** inferencia da secao 5, e e
o achado 1.

## Achados

### Achado 1 — `maior`: `media_horas` e media cumulativa vitalicia, e a secao 5 a le como taxa recente

`retrospectiva.js:115` calcula `media_horas` como `total_ms / passagens`, e `total_ms` e a
soma **vitalicia** de `:95` e `:107` sobre toda a historia — incluindo as 52 tarefas
terminais, que `RES-T-047` secao 5 item 1 corretamente identifica como ainda contribuindo.
Uma media cumulativa e **amortecida por construcao**: cada rodada nova entra dividida por um
denominador que so cresce.

`RES-T-047` secao 5 item 2 conclui, da estabilidade dessa media em 18,7–20,9h, que "o
crescimento do total de 14/ago em diante e explicado pelas passagens ... nao por cada tarefa
esperar mais", e a secao 9 repete a conclusao no `Nao afirma`. A grandeza escolhida nao
consegue distinguir esses dois casos: ela ficaria estavel nos dois.

Medido por mim, da **propria tabela da secao 4** de `RES-T-047`, a media incremental entre
projecoes consecutivas (`Δhoras / Δpassagens`):

| janela | Δhoras | Δpassagens | h por passagem nova | media cumulativa publicada |
|---|---:|---:|---:|---:|
| 12→13/ago | 350,4 | 0 | n/d | 16,0 |
| 13→14/ago | 241,1 | 7 | **34,4** | 19,1 |
| 14→15/ago | 23,0 | 0 | n/d | 19,7 |
| 15→16/ago | 167,0 | 11 | **15,2** | 18,7 |
| 16→18/ago | 364,6 | 12 | **30,4** | 20,9 |
| 18→19/ago | 13,6 | 4 | **3,4** | 19,9 |
| 19/ago→vivo | 6,0 | 3 | **2,0** | 19,1 |

Espalhamento de 17x (2,0 a 34,4) sob uma media cumulativa que varia 12% (18,7 a 20,9). A
estabilidade publicada e propriedade da estatistica, nao do fenomeno.

**O que isto NAO derruba, e digo antes de dizer o que derruba.** A conclusao negativa de
`RES-T-047` — a serie crescente **nao** e evidencia de gargalo piorando — tem duas pernas, e
a primeira sobrevive sozinha: `espera_por_estado` nunca decrementa (`:95` e `:107`, conferi),
logo crescer e a unica coisa que ela sabe fazer. A secao 9 esta certa. O que nao se sustenta
e a perna 2, a afirmacao **positiva** de que o crescimento e explicado pelas passagens e nao
pela espera por tarefa. Escopo menor que o declarado — por isso `maior`, e nao `bloqueante`.

**Nem afirmo o contrario.** `Δhoras/Δpassagens` tambem nao e taxa limpa: o numerador inclui
acrescimo em intervalos ja abertos de tarefas vivas em `criada`. Nao proponho a grandeza
certa — isso seria deixar de ser critico. O que esta medido e que **nenhuma** das duas
grandezas hoje disponiveis isola a taxa recente.

**Menor conserto:** reescrever a secao 5 item 2 como *"a media CUMULATIVA esta estavel, o
que nao mede a taxa recente"*, e retirar a segunda oracao do `Nao afirma` da secao 9,
deixando-o apoiado so na monotonicidade. Nao exige medicao nova.

**Consequencia na fila, registrada:** `T-072`, criada nesta mesma rodada pela confirmacao de
propostas, tem por objetivo declarado usar `media_horas` como grandeza do alarme novo, na
forca desta inferencia. Registrado como `OP-225` para que alcance quem a executar.

### Achado 2 — `menor`: a secao 1 atribui a `OP-055` um criterio de morte que `OP-055` registra com o sinal invertido

`RES-T-047` secao 1 se intitula "Hipotese (pre-registrada em `OP-055`, criterio de morte)" e
declara: *"abandonada se ALGUM achado nomear o gargalo `criada` com a serie crescente"*.
`OP-055` (congelada em `bundle/arquivos/`, secao `## Critério de morte`) registra o inverso:
*"se NENHUM achado nomear o gargalo `criada` ..., a tarefa derivada falhou"*.

A inversao nao foi inventada pelo executor: ela esta escrita em `bundle/instrucoes.md`,
ordem de medicao item 4 — *"Se nenhum nomear, a tarefa NAO falhou ... O criterio como escrito
em OP-055 mede a tarefa DERIVADA (a do conserto), que ainda nao existe"*. O executor seguiu a
instrucao e, na secao 6, **declarou a distincao em vez de a resolver**, que e exatamente a
conduta pedida. Nada foi escondido.

O defeito e de atribuicao: pre-registro e a garantia contra ajustar o criterio depois de ver
o resultado, e citar como fonte um documento que registra o sinal oposto enfraquece
justamente essa garantia. Nao muda nenhum numero.

**Menor conserto:** na secao 1, trocar "pre-registrada em `OP-055`, criterio de morte" por
"hipotese de `OP-055`; criterio de sucesso e de morte pre-registrados em
`bundle/instrucoes.md`, ordem de medicao item 4", e manter a secao 6 como esta.

### Ruling sobre a distincao que a secao 6 deixou para mim

A secao 6 pede que o `revisor-critico` decida se "nenhum achado nomeia `criada`" mata T-047
ou a confirma. **Decido pela leitura da entrega, e o texto a sustenta:** `OP-055` diz "a
tarefa DERIVADA falhou", e a mesma `OP-055`, em `## Custo estimado`, descreve o conserto
("um achado dispara quando o mesmo estado cresce em N retrospectivas consecutivas, ou quando
a soma cruza um limiar") — ou seja, a tarefa que aquele criterio mede e a do conserto.
`T-047` foi escopada para medicao, e um criterio de conserto aplicado a uma tarefa de
medicao a mataria precisamente quando ela demonstrasse o defeito. `estado_execucao: passou`
se sustenta, **no sentido estreito que a propria secao 7 declara** — e nao como hipotese
provada nem claim.

Registro, sem transformar em achado contra a entrega porque o executor so escreve na outbox
e nao pode consertar: o campo `criterio_de_morte` no front matter de
`research/tarefas/T-047/tarefa.md` continua com a redacao sob a qual T-047 teria falhado, e a
reconciliacao vive so na prosa do bundle — que nem `retrospectiva.js` nem o integrador leem.

## Explicação rival

**A rival mais barata**, construida ativamente: *nenhum achado nomeia `criada` porque nao ha
defeito nenhum. `fila-parada` exige tres tarefas vivas paradas ha mais de 72h; nao ha
nenhuma; o alarme esta calado porque a fila esta saudavel. E as 1359,2h de `criada` sao
historia acumulada de 71 passagens ja fechadas, uma estatistica descritiva que nunca teve
vocacao de alarme.*

**Ela NAO explica a medicao central e por isso nao derruba a entrega.** `RES-T-047` secao
2.2 nao e estatistica: e estrutural. `m.vazao.gargalo` e lido em **uma** linha do arquivo
inteiro (`:409`), dentro do `if` de `:408`, e nenhuma linha de `achados()` testa `gargalo` ou
`espera_por_estado` contra limiar nenhum — conferi com a mesma varredura e com leitura das
nove ocorrencias. O gargalo nao tem gatilho proprio **por construcao**, e isso vale com a
fila saudavel ou nao. A rival explicaria o silencio de `fila-parada`; nao explica a ausencia
de gatilho.

**Onde a rival sobrevive:** ela sobrevive contra a premissa herdada de que a espera
acumulada **deveria** alarmar. Essa premissa vem de `OP-055` e `T-047` nao a testou — nem
tinha escopo para tanto. `RES-T-047` secao 5 chega perto de conceder isto ("crescer nao e
sinal") e a secao 9 nao afirma o contrario, entao a entrega nao esta exposta. Mas `T-072` e
`T-073` herdam a premissa sem que ninguem a tenha medido. Registrado em `OP-224`.

## O que não caiu

1. **Toda a medicao.** Dez afirmacoes de codigo com linha, sete linhas da serie, sete
   agregados da rodada viva e as duas contagens do criterio de morte foram refeitas de forma
   independente. **Nenhuma falhou.** Este e o nucleo da entrega e ele esta intacto;
2. **a prova de read-only.** Reproduzi o `sha256` identico antes e depois e a contagem de 7
   projecoes. A excecao de comando concedida pelo bundle foi respeitada;
3. **a afirmacao de ausencia da secao 2.5**, e ela sobrevive **alem** do escopo em que foi
   feita. `RES-T-047` a limitou honestamente ao bundle ("nenhum arquivo do bundle le uma
   projecao alem de `retrospectiva.js`"). Testei contra o repositorio inteiro, que o bundle
   nao continha: a varredura de `gargalo` e `espera_por_estado` em `research/ferramentas/`
   fora de `retrospectiva.js` devolve **zero**, e nenhuma das outras 20 ferramentas le
   `research/projecoes/` para comparar vazao. A conclusao vale mais largo do que foi
   declarada, o que e o sentido certo do erro;
4. **a honestidade do escopo.** As seis nao-medicoes da secao 8 sao reais e verificaveis: os
   eventos de `T-036..T-041` de fato nao estao em `bundle/arquivos/`, `AGENTS.md` de fato nao
   esta, `package.json` de fato nao esta. Os quatro criterios de aceitacao de
   `bundle/instrucoes.md` estao cumpridos;
5. **a recusa em consertar.** `retrospectiva.js` nao foi tocado; o conserto foi para
   `propostas.md`, que e o canal certo. Nenhum claim promovido, nada escrito em `obsidian/`
   nem em `legacy/`;
6. **a auto-denuncia da secao 5.** O executor reportou como anomalia um resultado que
   enfraquece a narrativa da propria oportunidade de origem, antes de interpretar. O achado 1
   corrige a grandeza que ele usou; nao corrige o instinto, que estava certo;
7. **o defeito formal declarado no aceite.** O `## Objetivo` de `tarefa.md` truncado em "nada
   compara a tend" e real, e a atribuicao a `OP-138` (ja aberta) confere — nao registrei de
   novo.

**Gate de tautologia (secao 3 do papel): nao se aplica.** Nao ha formula fechada descrevendo
quantidade aritmetica nesta entrega; ela e medicao de fluxo, nao de teoria de numeros.

**Pergunta 9 (afirmacao de ausencia sobre fonte externa): nao se aplica.** Nenhuma afirmacao
sobre bibliografia externa. As afirmacoes de ausencia sao sobre codigo e projecoes do proprio
repositorio, todas feitas por varredura nomeada e todas reproduzidas por mim.

## Oportunidades

Registradas nesta rodada, com os IDs alocados:

- **`OP-223`** — encaminhamento da proposta 3 do executor: `OP-055` atribui o efeito ao
  relogio zerado pela recriacao, e o mecanismo medido e populacao disjunta (1359,2h em
  `criada` com ZERO tarefas vivas em `criada`);
- **`OP-224`** — encaminhamento da proposta 4 do executor: `LIMIARES.horasParadaViva` (72h)
  nunca foi cruzado de 12 a 19/ago; zero das 19 paradas vivas, maior 49,6h, e a assinatura de
  `fila-parada` ausente das sete projecoes. Carrega tambem a premissa nao testada que a
  explicacao rival deixou de pe;
- **`OP-225`** — achado 1 deste parecer, roteado para alcancar quem executar `T-072`.

**Nao registrada de novo, por ja existir:** `OP-138` (truncamento de campo de proposta, que
produziu o `## Objetivo` cortado), `OP-188` e `OP-191` (mesmo `main()`, outros objetos),
`OP-108` e `OP-139` (`revisao-critica.js` nao grava `ator`; escrevi o campo a mao neste
parecer).

**Decisao sobre as propostas do executor (secao 12 do papel), ja aplicada.** Quatro
propostas, todas com decisao gravada em `outbox/propostas.md` por `agente-2`:

- proposta 1 → **`T-072`**. Passa as tres perguntas: tem criterio de morte, e desta pesquisa,
  e nasce da secao 5 do resultado. Aceita **apesar** do achado 1, que ataca a premissa e nao
  os tres portoes — recusa-la seria eu substituir a tese de quem propos, o que a secao 10 do
  papel proibe. A objecao vai por `OP-225`;
- proposta 2 → **`T-073`**. Passa as tres perguntas; nasce da secao 2.2, que mediu que
  `gargalo` nao tem gatilho proprio;
- propostas 3 e 4 → encaminhadas ao canal de oportunidades pela propria ferramenta, e criadas
  como `OP-223` e `OP-224`.

**Sequenciamento, para quem planejar:** `T-072` e `T-073` editam ambas `achados()` de
`retrospectiva.js` — `T-072` a grandeza, `T-073` a estrutura do gatilho. Executa-las em
paralelo poe duas escritas na mesma funcao.

## Menor conserto

O parecer e `maior`, nao `bloqueante`: nao impede integracao. Para o achado 1 deixar de
constar como escopo excedido bastam duas edicoes de texto em `outbox/resultado.md`, sem
medicao nova:

1. secao 5 item 2 — trocar "a espera media por passagem nao saiu da faixa" e a conclusao que
   dela decorre por "a media CUMULATIVA (`retrospectiva.js:115`, `total_ms/passagens` sobre
   toda a historia) esta estavel, o que e propriedade da estatistica e nao mede a taxa
   recente";
2. secao 9 — no `Nao afirma`, manter "a serie e monotona por construcao" e retirar "e que a
   media esta estavel".

Para o achado 2, uma edicao no titulo da secao 1, como escrito ali.

## research/tarefas/T-072/outbox/resultado.md

---
id: RES-T-072
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-072
papel_executor: agente-cientifico
ator: agente-1
criado_em: 2026-08-24
atualizado_em: 2026-10-02
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-072 — o gargalo ganha limiar proprio, e a grandeza nao e `media_horas`

> **Nota de reescopo, 2026-10-02.** Esta entrega foi reescopada pela saida 2 do menor conserto
> de `RC-T-072` (transportada por `OP-371`): a alegacao de complementaridade com `fila-parada`
> foi retirada da secao 4, a secao 8 passou a descrever o unico disparo fora da amostra como
> lote de destravamento e nao como taxa, e `gargalo-espera-recente` desce a severidade `baixa`,
> fora de `EMITEM` — **por enquanto so na copia** `outbox/codigo/retrospectiva.js`; o fonte
> vivo continua com `media`. O titulo acima e o de 2026-08-24 e fica como registro: depois do
> reescopo o limiar existe, mas o achado e registro impresso e nao gatilho acionavel. O
> antes/depois, os comandos e o que nao foi feito estao na secao 14. **Nenhuma medicao foi
> refeita nesta volta.**

## 0. Aceite do bundle

Conferi por `sha256sum` as **15** fontes de `bundle/prova-contexto.md`. **As 15 batem.**
Comando, rodado dentro de `bundle/arquivos/`:

    sha256sum research/ferramentas/retrospectiva.js research/governanca/papeis/agente-cientifico.md \
      research/oportunidades/OP-22*.md research/projecoes/retrospectiva-2026-08-1*.md \
      research/tarefas/T-047/outbox/resultado.md research/tarefas/T-073/outbox/resultado.md

O fonte vivo de `research/ferramentas/retrospectiva.js` conferia com o congelado antes de eu
tocar nele — `9df35661cbb02b1001946cb4fd514970c287e55f66ed6454330d3ea99b0e93a5`, 34.711 B,
por `sha256sum` no fonte vivo. Editei em cima desse estado.

**Conferencia de ausencia de efeito colateral (instrucoes, item 3).** `sha256sum
research/projecoes/retrospectiva-2026-08-19.md` devolveu
`06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f` antes e depois de rodar
`node research/ferramentas/retrospectiva.js --json true`, e `ls research/projecoes/` devolveu
as mesmas 9 retrospectivas antes e depois. Nenhuma projecao nova foi gravada. Rodei o script
**somente** com `--json true`, em todas as invocacoes desta rodada.

## 1. Hipotese, pre-registrada antes de medir

- **Hipotese:** se a espera do estado gargalo for medida como **media das passagens que
  FECHARAM numa janela** em vez de media cumulativa vitalicia, entao um limiar sobre ela
  disparara em alguns e nao em todos os oito pontos, porque o denominador da janela nao
  herda a historia do repositorio e por isso nao amortece.
- **Predicao:** com janela `W = 7d` e gatilho `r = media_recente / media_cumulativa >= 1,5`,
  com piso de amostra `n >= 5`, o alarme dispara em ao menos 1 e no maximo 7 dos oito.
- **Criterio de sucesso:** dispara em 2 a 6 dos oito **e** acompanha a serie de contraste
  (dispara onde a espera por passagem nova e alta), em vez da faixa achatada da cumulativa.
- **Criterio de morte (o pre-registrado em `tarefa.md`):** dispara nos oito, ou em nenhum.
- **Rigor pretendido:** R2.

`W = 7d` e `r = 1,5` foram fixados **antes** de eu calcular qualquer valor de janela. O que
aconteceu com eles esta na secao 5, e nao e o que eu previa.

## 2. Instrumento, e o ground truth que o autoriza (papel, secao 3)

Os oito pontos publicam so `horas`, `passagens` e `media_horas`. Nenhuma grandeza de janela e
computavel a partir deles — **as sete projecoes congeladas nao carregam o instante de
fechamento de passagem nenhuma**. Para responder ao criterio de morte sobre os oito pontos
foi preciso um instrumento que reconstruisse o estado do fluxo **no instante de cada
projecao**, e nao apenas o numero ja publicado.

O instrumento e um replay *as-of*: para um instante `T`, ele le a mesma cadeia de eventos que
`retrospectiva.js` le, descarta todo evento com `ocorrido_em > T`, deriva o status de cada
tarefa do ultimo evento sobrevivente, e reproduz linha a linha o laco de
`retrospectiva.js:82-116`. Ele nao le documento nenhum: le `ocorrido_em` e `estado_destino` do
front matter dos eventos, que e a mesma entrada de `medirVazao`.

**Decisao de escopo, declarada para ser julgada.** O replay le a arvore viva de eventos — a
mesma que a execucao autorizada de `--json true` percorre. Tomei isso como *instrumento de
medicao*, e nao como reconstrucao de contexto (instrucoes, item 1): nenhum documento externo
ao bundle foi lido como fonte, e o replay foi escrito **fora** do repositorio, em diretorio de
trabalho temporario, sem gravar nada em `research/`. Se o revisor entender que a linha e
outra, o efeito e sobre a secao 4 (a serie de janela nos sete pontos historicos); as secoes 6,
7 e 8 sobrevivem sem ela.

**Ground truth.** O replay so vale se reproduzir a tabela conhecida. Ajustei `T` por minuto
contra o par `(horas, passagens)` publicado em RES-T-047 secao 4, e o resultado e:

| ponto | publicado | replay | `T` ajustado | erro em `horas` |
|---|---|---|---|--:|
| 2026-08-12 | 193,5h / 34p / 5,7h | 193,4h / 34p / 5,7h | `2026-08-12T22:31Z` | 0,1h |
| 2026-08-13 | 543,9h / 34p / 16h | 543,9h / 34p / 16h | `2026-08-14T01:21Z` | 0,0h |
| 2026-08-14 | 785h / 41p / 19,1h | 785h / 41p / 19,1h | `2026-08-14T23:46Z` | 0,0h |
| 2026-08-15 | 808h / 41p / 19,7h | 808h / 41p / 19,7h | `2026-08-15T04:15Z` | 0,0h |
| 2026-08-16 | 975h / 52p / 18,7h | 975h / 52p / 18,7h | `2026-08-16T13:56Z` | 0,0h |
| 2026-08-18 | 1339,6h / 64p / 20,9h | 1339,6h / 64p / 20,9h | `2026-08-18T15:16Z` | 0,0h |
| 2026-08-19 | 1353,2h / 68p / 19,9h | 1353,2h / 68p / 19,9h | `2026-08-19T03:45Z` | 0,0h |
| 2026-08-19 (vivo) | 1359,2h / 71p / 19,1h | 1359,2h / 71p / 19,1h | `2026-08-19T23:21Z` | 0,0h |

**`passagens` bate exatamente nos oito; `media_horas` reproduz exatamente a serie
5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1** — que e a mesma serie que `OP-225` cita.
Sete dos oito `horas` batem a 0,0h e um a 0,1h. O instrumento esta conferido contra tabela
conhecida antes de produzir qualquer numero novo.

Segunda conferencia, independente: o replay em `T` de hoje devolve `criada` = 1672,5h / 103p /
16,2h, e `node research/ferramentas/retrospectiva.js --json true` devolve 1672,5h / 103p /
16,2h. Identico.

**Anomalia do ajuste, ja conhecida e nao registrada de novo.** O ponto rotulado `2026-08-13`
so bate com `T = 2026-08-14T01:21Z`, isto e, depois da meia-noite UTC. E a assinatura de
`OP-188` (projecao nomeada por data local), ja aberta; as instrucoes item 4 mandam nao
registrar isso de novo, e nao registro.

## 3. A grandeza do objetivo, medida antes de ser trocada

O objetivo de `tarefa.md` manda usar `media_horas`. Medi essa opcao, com numero, antes de
trocar de grandeza — e o resultado confirma o que `OP-225` previu **por escrito**:

- `media_horas` nos oito pontos: **5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1**;
- um corte em torno de 18h dispara em **6 dos 8** — formalmente "nem todos, nem nenhum", logo
  **passa** no criterio de morte pre-registrado;
- de 14/ago em diante a faixa e **18,7 a 20,9h**, amplitude **1,12x**. Os unicos dois pontos
  que nao disparam sao 12 e 13/ago, o aquecimento do repositorio. **O alarme detecta um degrau
  unico e depois fica cego.**

Confirmo, portanto, a afirmacao de `OP-225` de que **o criterio de morte de T-072 nao protege
contra esta armadilha**: a grandeza nomeada no objetivo satisfaz o criterio e nao mede nada.
Nao adotei `media_horas` como gatilho, e a razao esta medida acima, nao arbitrada.

## 4. A grandeza adotada, e o contraste obrigatorio

**`media_recente_horas`**: media do `dt` das passagens pelo estado que **fecharam** na janela
`(T - W, T]`. Uma propriedade, por construcao:

1. o denominador conta so fechamentos da janela, entao **nao cresce com a historia** — que e
   exatamente o defeito de `media_horas` (`total_ms / passagens`, `retrospectiva.js:115`).

> **Propriedade 2 retirada em 2026-10-02** (reescopo de T-072; saida 2 do menor conserto de
> `RC-T-072`, transportada por `OP-371`). A redacao de 2026-08-24 listava aqui uma segunda
> propriedade: a exclusao do intervalo aberto de tarefa viva tornaria esta medida
> *complementar*, e nao sobreposta, ao achado `fila-parada`. **Essa alegacao esta retirada.**
> O achado 1 de `RC-T-072`, de `agente-3`, mostra por que ela nao vale: o intervalo aberto de
> uma tarefa represada vira intervalo fechado no instante em que ela e destravada, e entra
> inteiro na janela recente ali. `fila-parada` ve a tarefa enquanto ela esta presa;
> `gargalo-espera-recente` a ve quando ela e solta — nas palavras do parecer, a segunda e eco
> atrasado e concentrado da primeira. O que permanece e so a descricao do calculo (o numerador
> conta passagens fechadas), sem leitura de complementaridade e com a assimetria que a secao
> 12 item 7 declara. O texto retirado esta em `outbox/tabelas/resultado-diff.txt` e na copia
> congelada `bundle/arquivos/research/tarefas/T-072/outbox/resultado.md`, linhas 126 a 130
> (`sed -n '126,130p'`).

**Contraste obrigatorio (instrucoes; papel, secao 4).** Computei a serie de contraste de
`OP-225` a partir do meu proprio replay, sem copiar os numeros dela:

| janela | Δhoras | Δpassagens | h por passagem nova |
|---|--:|--:|--:|
| 12→13/ago | 350,5 | 0 | n/d |
| 13→14/ago | 241,1 | 7 | **34,4** |
| 14→15/ago | 23,0 | 0 | n/d |
| 15→16/ago | 167,0 | 11 | **15,2** |
| 16→18/ago | 364,6 | 12 | **30,4** |
| 18→19/ago | 13,6 | 4 | **3,4** |
| 19/ago→vivo | 6,0 | 3 | **2,0** |

**Reproduz `OP-225` valor a valor** (34,4 / 15,2 / 30,4 / 3,4 / 2,0; e 350,5 contra 350,4,
diferenca de arredondamento na primeira casa). Instrumento diferente, mesma serie. E ela e
inutilizavel como gatilho por conta propria: **2 das 7 janelas sao `n/d`**, porque
`Δpassagens = 0`, entao ela nao e avaliavel nos oito pontos exigidos pelo criterio de morte.

## 5. Sensibilidade a janela — e o que aconteceu com o meu pre-registro

Varredura de `W` (o analogo direto do controle de sensibilidade a binning do papel, secao 4):

| serie | valores nos 8 pontos | amplitude max/min |
|---|---|--:|
| `media_horas` (cumulativa) | 5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1 | 3,7x |
| recente `W=0,5d` | 16,5 / 26 / 46,4 / 31,3 / 15,6 / 19,2 / 11,7 / 2,8 | 16,6x |
| recente `W=1d` | 9,6 / 26 / 44,9 / 32,3 / 11 / 25,9 / 14,8 / 1,5 | 29,9x |
| **recente `W=2d`** | **9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8** | **4,4x** |
| recente `W=3d` | 9,6 / 10,1 / 22,9 / 25 / 27,4 / 24,1 / 22,7 / 20 | 2,9x |
| recente `W=5d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 27,4 / 25,1 / 17 | 2,9x |
| recente `W=7d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 22,9 / 23,3 | 2,4x |
| recente `W=10d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 20,2 / 19,4 | 2,4x |
| contraste `Δh/Δp` (OP-225) | — / 34,4 / — / 15,2 / 30,4 / 3,4 / 2,0 | 17,2x |

Numero de fechamentos dentro da janela, contra o total de passagens do estado:

| `W` | `n` nos 8 pontos | total de passagens |
|---|---|---|
| 2d | 20 / 22 / 14 / 19 / 22 / 16 / 18 / 18 | 34 / 34 / 41 / 41 / 52 / 64 / 68 / 71 |
| 7d | 20 / 22 / 34 / 40 / 45 / **61** / **59** / **50** | 34 / 34 / 41 / 41 / 52 / 64 / 68 / 71 |

**O meu pre-registro estava errado, e a medicao diz por que.** Com `W = 7d` num repositorio de
treze dias, a janela cobre 50 a 61 das 71 passagens: `media_recente_horas(7d)` **e a media
cumulativa com outro nome**, e a amplitude de 2,4x contra 3,7x mede isso. De 14/ago em diante
ela vale 18,9 a 23,3h — a mesma faixa achatada. E o resultado do alarme pre-registrado e
coerente com isso:

| ponto | cumulativa | recente 7d | `n` | `r` | dispara |
|---|--:|--:|--:|--:|---|
| 12/ago | 5,7h | 9,6h | 20 | 1,68 | **SIM** |
| 13/ago | 16h | 10,1h | 22 | 0,63 | nao |
| 14/ago | 19,1h | 22,9h | 34 | 1,20 | nao |
| 15/ago | 19,7h | 20,1h | 40 | 1,02 | nao |
| 16/ago | 18,7h | 18,9h | 45 | 1,01 | nao |
| 18/ago | 20,9h | 21,2h | 61 | 1,01 | nao |
| 19/ago | 19,9h | 22,9h | 59 | 1,15 | nao |
| 19/ago (vivo) | 19,1h | 23,3h | 50 | 1,22 | nao |

**Dispara em 1 dos 8.** Nao e 8 e nao e 0, entao o criterio de morte pre-registrado **nao
dispara**. Mas o unico ponto em que ele acende e **12/ago** — exatamente o degrau unico que
`OP-225` nomeou como a armadilha. **Nao trato esse 1/8 como apoio a hipotese.** Ele passa na
letra do criterio e falha no que o criterio queria proteger, e registro isso em vez de
apresentar o numero limpo.

`W = 1d` tem amplitude maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento
nao e taxa. `W = 2d` mantem `n` entre 14 e 22 nos oito pontos e amplitude 4,4x. **Foi por isso
que a ferramenta foi ao ar com `W = 2d`, e essa escolha e POS-HOC** — feita depois de ver a
varredura, sobre os mesmos oito pontos contra os quais e validada. Nao e fora-da-amostra, e a
secao 12 registra isso como a limitacao principal desta entrega.

## 6. O alarme que foi ao ar, nos oito pontos

Gatilho: `media_recente_horas / media_horas >= 1,5`, com `passagens_recentes >= 5`, `W = 2d`.

| ponto | cumulativa | recente 2d | `n` | `r` | dispara |
|---|--:|--:|--:|--:|---|
| 12/ago | 5,7h | 9,6h | 20 | 1,68 | **SIM** |
| 13/ago | 16h | 10,1h | 22 | 0,63 | nao |
| 14/ago | 19,1h | 41,8h | 14 | 2,19 | **SIM** |
| 15/ago | 19,7h | 32h | 19 | 1,62 | **SIM** |
| 16/ago | 18,7h | 26,9h | 22 | 1,44 | nao |
| 18/ago | 20,9h | 27,4h | 16 | 1,31 | nao |
| 19/ago | 19,9h | 20,7h | 18 | 1,04 | nao |
| 19/ago (vivo) | 19,1h | 14,8h | 18 | 0,77 | nao |

**Dispara em 3 dos 8** — 12, 14 e 15/ago. Nao sao os oito, nao e nenhum, e nao e so o degrau
de 12/ago. O 14/ago que acende e a mesma janela em que a serie de contraste marca 34,4h por
passagem nova, o maximo dela: o alarme acende onde o contraste diz que a espera piorou.

**A grandeza pode cair, e cai:** 0,77 no ponto vivo de 19/ago, e 0,04 em `bloqueada` hoje
(0,8h recente contra 17,8h cumulativa). `horas` nao consegue cair — e o defeito estrutural que
RES-T-047 secao 5 item 1 mediu.

## 7. Controle shuffle — 30 seeds

Embaralhei **qual `dt` pertence a cada instante de fechamento**, preservando a marginal dos
`dt` e o conjunto de instantes, e recontei os disparos:

- **real:** `k = 3` de 8;
- **shuffle, 30 seeds:** `⟨k⟩ = 1,13 ± 0,34`, min **1**, max **2**; distribuicao `k=1` em 26
  seeds, `k=2` em 4.

O `k = 3` real fica **acima das 30 realizacoes embaralhadas**. O padrao de disparo e
dependencia entre *quando* a passagem fechou e *quanto* ela esperou, e nao estrutura da
marginal dos tempos.

⚠️ **Limite do piso de amostra (papel, secao 4).** Com `M = 30` realizacoes o percentil extremo
resolvivel e `1 - 1/30 ≈ p96,7`. Isto **nao** sustenta afirmacao a p99. O que esta medido e que
nenhuma das 30 alcancou `k = 3`.

## 8. Fora da amostra — um disparo, cuja janela e um lote de destravamento e nao uma taxa

> **Secao reescrita em 2026-10-02** pelo reescopo de T-072 (saida 2 do menor conserto de
> `RC-T-072`, transportada por `OP-371`). A tabela e a saida citada abaixo sao as de
> 2026-08-24 e **nao foram recomputadas**; o que mudou e a leitura do disparo. Todo numero
> acrescentado nesta secao vem de `RC-T-072` achado 1, medido por `agente-3` em 2026-08-24 com
> replay proprio, e esta atribuido a ele: esta volta nao mediu nada. A redacao anterior esta
> em `outbox/tabelas/resultado-diff.txt`.

O alarme ja calibrado foi avaliado, em 2026-08-24, em cinco instantes que **nao** sao pontos
pre-registrados, as 12:00Z de 20 a 24/ago, sempre sobre o estado que era o gargalo naquele
instante:

| instante | gargalo | cumulativa | recente 2d | `n` | `r` | dispara |
|---|---|--:|--:|--:|--:|---|
| 20/ago 12:00Z | `criada` | 17h | 4,6h | 18 | 0,27 | nao |
| 21/ago 12:00Z | `criada` | 15h | 1,2h | 23 | 0,08 | nao |
| 22/ago 12:00Z | `criada` | 14,4h | 1,7h | 20 | 0,12 | nao |
| 23/ago 12:00Z | `contexto_pendente` | 15,7h | 9,8h | 6 | 0,62 | nao |
| 24/ago 12:00Z | `contexto_pendente` | 19,4h | — | 0 | — | nao |

**Cinco amostras diarias seguidas em silencio.** E a medicao viva de 2026-08-24, por
`node research/ferramentas/retrospectiva.js --json true`, **disparou**:

    A espera recente em 'contexto_pendente' esta 2.72x acima da propria media historica:
    53h por passagem fechada nos ultimos 2 dia(s) (14 fechamentos) contra 19.5h de media
    cumulativa em 125 passagens.

Este e um **ponto NOVO** (instrucoes da rodada 1, item 4): nao substitui nenhum dos oito, e o
criterio de morte foi respondido na secao 6 sobre os oito. E o **unico disparo fora da
amostra** que esta entrega tem.

**Esse disparo e um lote de destravamento, e nao uma taxa.** `RC-T-072` achado 1 (`agente-3`)
listou as 14 passagens que compoem os 53h, com o mesmo criterio de janela do codigo, e mediu a
forma da distribuicao, que a rodada 1 desta entrega nao tinha medido:

- **media 53,0h, mediana 0,05h**;
- oito das 14 passagens esperaram `<= 0,1h` e seis esperaram `>= 115,7h`; nenhuma ficou entre
  0,1h e 115,7h;
- quatro das seis longas entraram no estado no mesmo segundo, `2026-08-19T12:10:00`
  (milissegundos `.155`, `.299`, `.335`, `.379`) — carimbo de lote, nas palavras do parecer;
- as seis longas saem em 3h24 de 24/ago, entre 18:24 e 21:48;
- a razao sobre a mediana e `r_mediana = 0,003` (0,05h contra 19,6h), contra o limiar de 1,5;
- a passagem #14 da lista e a propria `T-072` (115,7h). O parecer registra que sem ela a media
  cai a 48,2h e `r = 2,46`, isto e, o disparo sobrevive, e nao usa a autoinclusao como
  fundamento do achado.

A leitura que o parecer sustenta, e que esta entrega passa a adotar: a media de 53h nao mede
que quem passou por `contexto_pendente` naquela janela esperou mais do que a historia — a
mediana diz que quem passou esperou 0,05h. Ela mede o **tamanho do represamento que acabou de
ser liberado**: seis tarefas presas desde 19 e 20/ago foram soltas numa tarde, e o alarme
acendeu **depois** que o represamento foi resolvido, nao enquanto ele existia. A mesma
explicacao da conta, segundo o parecer, do silencio nos instantes diarios anteriores: nao houve
destravamento em lote neles.

Duas frases da redacao de 2026-08-24 ficam retiradas como apoio. *"A grandeza cumulativa nao
teria acendido"*: o fato registrado na saida acima (media cumulativa de 19.5h) permanece, mas
ele nao mostra que o alarme mede espera recente, porque o que acendeu foi um lote. E a
apresentacao do ponto vivo como evidencia fora da amostra a favor do gatilho: dos seis
instantes desta secao, cinco sao silencio e um e lote. **Esta entrega nao tem nenhum disparo
fora da amostra que seja taxa.**

O que **nao** esta afirmado aqui: que as janelas dos oito pontos de calibracao sejam lote. O
mesmo parecer mediu a mediana de cada uma das oito e ela acompanha a media
[relato: `RC-T-072`, secao "Contrato e execucao", linhas 53 e 54 da copia congelada, por
`grep -n '48,4'`]: medianas 8,5 / 8,5 / 48,4 / 43,3 / 30,9 / 28,9 / 16,5 / 6,9 [relato: RC-T-072]
contra as medias 9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8 da secao 6 [relato: RC-T-072].
Entao ali a serie e taxa e a contagem de 3 em 8 da secao 6 nao e alcancada. O defeito e que o
gatilho, como esta, nao distingue os dois regimes — e por isso o reescopo o tira de `EMITEM`
ate que a condicao de forma exista (secao 14).

## 9. Anomalias, reportadas antes de interpretar (papel, secao 7)

**9.1 — O gargalo trocou de estado, e os oito pontos sao todos do estado antigo.** Rodando o
replay hora a hora de 19 a 24/ago, `vazao.gargalo` e `criada` ate **`2026-08-22T16:00Z`** e
`contexto_pendente` a partir dali. Nos oito pontos pre-registrados o gargalo e `criada` **nos
oito** — conferido no replay. O achado, porem, e chaveado em `vazao.gargalo`, que e o **top-1
por soma vitalicia**: a serie contra a qual o limiar foi calibrado e de um estado, e a serie
sobre a qual ele roda amanha e de outro. *Esperado:* gargalo estavel na janela de validacao.
*Observado:* troca no dia 22. *Por que e estranho:* a identidade do alvo nao e parte do
gatilho, e ninguem e avisado quando ela muda. *Teste que distingue bug de fenomeno:* rodar o
replay em passo horario e ver se a troca coincide com um lote de transicoes — coincide com
22/ago, dia em que `contexto_pendente` salta de 67 para 117 passagens. Nao interpreto alem
disto.

**9.2 — O top-1 por soma vitalicia nao e o estado que mais piorou.** Hoje, se o alarme
varresse todos os estados em vez de so o gargalo:

| estado | cumulativa | recente 2d | `n` | `r` |
|---|--:|--:|--:|--:|
| `contexto_pendente` (gargalo) | 19,5h | 53h | 14 | **2,72** |
| `criada` | 16,2h | 46,1h | 6 | **2,85** |
| `resultado_entregue` | 1,5h | 3,1h | 21 | **2,07** |
| `em_conformidade` | 19,2h | 38,3h | 23 | **1,99** |
| `reivindicada` | 2,3h | 3,4h | 21 | 1,48 |

**Quatro estados cruzariam o limiar e so um e visto**, e o de maior razao (`criada`, 2,85x) nao
e o gargalo. Nao ampliei o escopo: o objetivo de `tarefa.md` diz "dispare sobre `vazao.gargalo`
por si so", e trocar isso seria alterar escopo depois de aceitar (papel, secao 10). Vai como
proposta.

**9.3 — `media_horas` de `criada` CAIU 19,1h → 16,2h entre 19 e 24/ago**, enquanto `horas`
subia 1359,2 → 1672,5. A queda de 15% e maior que toda a faixa 18,7-20,9 sobre a qual `OP-225`
construiu o argumento de amortecimento. Isso **nao** derruba `OP-225` — a media cumulativa
continua sem isolar taxa recente, e a secao 5 mede isso —, mas mostra que aquela faixa estreita
era propriedade do periodo medido, e nao uma constante da grandeza. Reporto e nao interpreto.

**9.4 — Existem projecoes de 20 e 21/ago no repositorio, e o bundle (montado em
2026-08-24T21:55Z) congelou apenas 12 a 19/ago.** Observado por `ls research/projecoes/`, que
rodei para conferir que nao havia sobrescrito nada. Nao abri esses dois arquivos, e nao os usei
como fonte. Sao dois pontos medidos que a montagem deixou de fora. Vai como proposta.

**9.5 — Reproduzi `OP-179` executando a tarefa, e o erro quase passou silencioso.** Escrevi
`resultado.md` em `research/tarefas/T-072/bundle/outbox/` — que e onde vive o unico
`MANIFESTO.md` do bundle, e o que `bundle/instrucoes.md` item 6 chama de "`outbox/`". So
descobri o caminho certo porque
`node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-072` respondeu
`criado: ...\T-072\outbox\propostas.md`, o **outro** caminho. Conferido em
`research/ferramentas/tarefas.js` por `grep -n "outbox"`: `:127` le a allowlist em
`bundle/outbox/MANIFESTO.md`, `:139` resolve a entrega em `outbox/` e `:156` digere `outbox/`
inteiro. **O caminho valido e `research/tarefas/T-072/outbox/`**, e movi os arquivos para la;
`bundle/outbox/` voltou a conter apenas `MANIFESTO.md`. *Por que e estranho:* duas
ferramentas do mesmo fluxo ensinam caminhos diferentes ao mesmo executor na mesma rodada, e
`OP-179` ja media exatamente que quem erra o caminho e indistinguivel de outbox vazia. Nao
abro duplicata — a reproducao vai como anexo a `OP-179` em `propostas.md`.

## 10. O que mudou em `research/ferramentas/retrospectiva.js`

Unico arquivo do repositorio escrito nesta rodada (instrucoes, item 2). `git diff --stat`:
**70 insercoes, 6 delecoes**. sha256 depois:
`b16cfaea1f9d03c5aec25cf2fa3d51c539f1d875557129ecf143f5ff19a18bfa`, 40.150 B.

1. **`LIMIARES`** ganha `janelaRecenteDias: 2`, `razaoEsperaRecente: 1.5`,
   `passagensRecentesMin: 5`, cada um com o comentario que diz de qual medicao o valor saiu.
2. **`medirVazao`** acumula `recente_ms` e `recentes` por estado, pelo instante de
   **fechamento** do intervalo. Intervalo aberto de tarefa viva nao entra.
3. **`espera_por_estado`** expoe `media_recente_horas` (`null`, e nao `0`, quando nada fechou na
   janela) e `passagens_recentes`.
4. **Achado novo `gargalo-espera-recente`**, `tipo: defeito`, **`severidade: media`**, com
   gatilho proprio. O registro `gargalo-por-estado` de T-073 fica intacto, com sua
   `severidade: baixa`: sao dois achados sobre o mesmo estado, um que nomeia e outro que acusa.
5. **`renderizar`** ganha as colunas `recente (2d)` e `fechamentos` na tabela de espera, mais a
   nota que separa cumulativa de recente.

**Consequencia declarada da severidade.** `media` esta dentro de `EMITEM`
(`retrospectiva.js`, `EMITEM = new Set(["alta", "media"])`), entao a proxima execucao com
`--emitir true` **abrira uma oportunidade** para este achado. E o que as instrucoes pedem — "o
limiar e a severidade que fariam esse registro virar achado acionavel" — e e uma escolha minha,
nao uma consequencia tecnica inevitavel: `baixa` deixaria o alarme mudo como o anterior. **Nao
rodei `--emitir`**, entao nenhuma oportunidade foi criada por esta rodada.

> **Ressalva de 2026-10-02 (reescopo de T-072).** O item 4 e o paragrafo acima registram a
> escolha de 2026-08-24 e ficam como historico. O reescopo desfaz essa escolha: o achado desce
> a `severidade: baixa`, fora de `EMITEM`, e fica como registro impresso, como
> `gargalo-por-estado` — deixa de ser "o que acusa". **Isso esta feito so na copia**
> `outbox/codigo/retrospectiva.js`. O fonte vivo continua com `severidade: "media"` (comando
> na secao 14.4), entao, ate a copia ser aplicada por quem o fluxo autoriza, a consequencia
> descrita acima **continua valendo no vivo**: uma execucao com `--emitir true` em que o achado
> dispare abre oportunidade. O sha256, o tamanho e a contagem de insercoes citados no inicio
> desta secao sao do fonte de 2026-08-24; o fonte de hoje e outro (secao 14.3).

**Nao houve regressao nas grandezas antigas.** Comparando o JSON de antes e o de depois da
edicao: `passagens` identico nos 11 estados; `criada` = 1672,5h / 16,2h em ambos; a lista de
achados ganha `gargalo-espera-recente` e nao perde nenhum dos quatro anteriores.

## 11. Resposta ao criterio de morte, na forma pre-registrada

> *rodar o alarme proposto contra os oito pontos medidos em RES-T-047 secao 4; se ele disparar
> nos oito, ou em nenhum, a tarefa falhou.*

Rodado nos oito, com o replay conferido contra os oito valores publicados (secao 2):

- alarme que foi ao ar (`W = 2d`, `r >= 1,5`, `n >= 5`): **3 disparos de 8** — 12, 14, 15/ago;
- alarme como pre-registrado (`W = 7d`): **1 disparo de 8**;
- alarme sobre a grandeza nomeada no objetivo (`media_horas`, corte ~18h): **6 de 8**.

Nenhuma das tres leituras dispara nos oito nem em nenhum. **O criterio de morte nao disparou.**
Registro, porem, que a terceira delas passa no criterio medindo apenas o degrau de 12/ago, e
que por isso o criterio, sozinho, nao teria separado o alarme util do inutil — exatamente como
`OP-225` afirmou por antecipacao.

`estado_execucao: passou` significa **apenas** que a execucao satisfez o criterio
pre-registrado. Nao e hipotese provada e nao e claim. Quem julga o merito e o `revisor-critico`.

## 12. Limitacoes e o que ficou fora

1. **`W = 2d` e pos-hoc.** Escolhido depois da varredura, sobre os mesmos oito pontos que o
   validam. A unica evidencia fora da amostra sao os seis instantes da secao 8, de um so
   instrumento e de um so periodo. Um `W` calibrado fora da amostra exigiria historico que nao
   existe: o repositorio tem treze dias.
2. **A razao e auto-referente.** `media_recente / media_cumulativa` compara o estado consigo
   mesmo. Ganha independencia de escala e perde a capacidade de acusar um estado que sempre foi
   ruim: se a espera for alta e **constante**, `r ≈ 1` e o alarme fica mudo. Isso e deliberado —
   quem acusa nivel absoluto e `fila-parada` —, mas e um vao real entre os dois.
3. **Intervalo aberto nunca entra.** Uma tarefa parada indefinidamente no gargalo jamais fecha
   passagem e jamais entra na grandeza. A cobertura depende de `fila-parada`, cujo portao de
   72h `OP-224` mediu como nunca cruzado de 12 a 19/ago.
4. **O alarme ve so o top-1 por soma vitalicia** (secao 9.2). Quatro estados cruzariam o limiar
   hoje; um e reportado.
5. **A serie de `paradas` filtrada por estado ao longo do tempo** continua nao rodada — e a
   referencia nao resolvida que o proprio `prova-contexto.md` declara. Meu replay poderia
   produzi-la, mas isso e outra pergunta e nao esta nesta tarefa.
6. **Os `T` dos sete pontos historicos sao ajustados, nao registrados.** O instante em que cada
   projecao foi gerada nao esta em lugar nenhum; eu o recuperei por ajuste contra
   `(horas, passagens)`. O ajuste e exato ao minuto em sete dos oito, mas continua sendo ajuste.

**Ressalvas e limitacoes acrescentadas em 2026-10-02 (reescopo de T-072).** Os itens 1 a 6
acima sao o registro de 2026-08-24 e nao foram reescritos. Nenhum numero abaixo foi medido
nesta volta: todos vem de `RC-T-072`, de `agente-3`.

- **Sobre o item 1.** "A unica evidencia fora da amostra sao os seis instantes da secao 8":
  desses seis, cinco sao silencio e o unico disparo e um lote de destravamento (secao 8). A
  entrega nao tem evidencia fora da amostra de que o gatilho acende sobre taxa.
- **Sobre o item 2.** "Quem acusa nivel absoluto e `fila-parada`" nao deve ser lido como
  complementaridade entre os dois achados: essa alegacao foi retirada da secao 4.
- **Sobre o item 3.** "Uma tarefa parada indefinidamente [...] jamais entra na grandeza" vale
  so enquanto ela esta parada. No instante em que e destravada, a passagem fecha e entra
  inteira na janela recente — e o mecanismo do lote da secao 8. "A cobertura depende de
  `fila-parada`" descreve um vao, nao uma divisao de trabalho que funcione.

7. **O numerador exclui intervalo aberto e o denominador o inclui** (`RC-T-072` achado 2,
   `maior`). `media_recente_horas` conta so passagens fechadas; `media_horas` e
   `total_ms / passagens`, e o bloco de `medirVazao` que trata tarefa viva soma o intervalo
   aberto ao numerador e ao denominador da cumulativa. A razao `r` compara, portanto, duas
   populacoes diferentes, e a secao 4 so declarava a exclusao do lado do numerador. O parecer
   mediu, em 2026-08-24, que no gargalo `contexto_pendente` 47,1% da soma cumulativa era [relato: RC-T-072 achado 2, linha 134 da copia congelada]
   intervalo aberto e que a razao publicada (2,71) era menor que a simetrica (4,63) [relato: RC-T-072 achado 2, linha 134]; que
   `reivindicada` ficava muda com a publicada (1,42) e dispararia com a simetrica (2,73) [relato: RC-T-072 achado 2, linha 138]; e
   que nos oito pontos de calibracao o gargalo e `criada`, com 0,0% de intervalo aberto, de
   modo que as duas razoes coincidem ali e o 3 em 8 nao muda. O vies torna o alarme menos
   sensivel quanto mais tarefa viva presa houver no estado. **Tratado so como limitacao
   declarada**: o conserto de uma linha no denominador que o parecer oferece muda a medicao, e
   o reescopo proibe mudar medicao.
8. **O texto que o achado emite afirma sobre "quem passou pelo estado" o que a media nao
   sustenta** (`RC-T-072` achado 4, `menor`). Na janela de 24/ago, oito dos 14 que passaram
   esperaram `<= 0,1h`. O texto **nao foi alterado** — o reescopo proibe tocar o texto do
   achado — e continua sendo impresso, agora sob severidade `baixa` na copia. Nao tratado no
   codigo; fica como limitacao.
9. **O replay que produziu as secoes 4 a 9 nao esta no repositorio nem na entrega**
   (`RC-T-072` achado 3, `menor`). **Nao tratado.** O conserto que o parecer oferece e colar o
   fonte num apendice; o programa foi escrito em diretorio temporario em 2026-08-24 e nao esta
   no bundle desta volta, e reescreve-lo seria codigo novo de medicao, que o reescopo proibe.
   O parecer registra que reimplementou o metodo em cerca de 40 linhas a partir da prosa da
   secao 4 e reproduziu os 16 valores da secao 6.

## 13. Preflight

`npm run research:preflight` → `[RESEARCH] PASSOU: 3509 documentos, 3509 IDs`. Nao falhou por
nada que eu escrevi, e nao falhou por outra coisa.

Registro de 2026-08-24. O preflight da volta de 2026-10-02 esta na secao 14.9.

## 14. Reescopo de 2026-10-02 — antes/depois, comandos, e o que NAO foi feito

Volta de execucao de `agente-1` sobre `bundle:5540a563-bf6f-4305-b958-6969fa5c720f`. Objetivo
de `tarefa.md`: aplicar a saida 2 do menor conserto de `RC-T-072`. Os caminhos abaixo sao
relativos a `research/tarefas/T-072/`, salvo quando comecam por `research/`.

**Nenhuma medicao foi refeita.** `retrospectiva.js` nao foi executado, nenhum replay foi
rodado, e janela, limiar, estatistica, valores e codigo de medicao nao foram alterados. Todo
numero de fluxo acrescentado nesta volta as secoes 4, 8 e 12 e transcricao de `RC-T-072`,
medido por `agente-3`. Os unicos comandos rodados sao de conferencia de arquivo: `sha256sum`,
`wc`, `grep`, `diff`, `node --check`, `git apply --check` e `patch` em arvore descartavel.

### 14.1 Aceite e criterio de morte, conferidos antes de editar

Aceite: `sha256sum` sobre os 9 arquivos de `bundle/arquivos/` devolveu os mesmos valores da
coluna `frozen_sha256` de `bundle/prova-contexto.md`; `bundle/contexto.md` e `bundle/tarefa.md`
devolveram os digests do cabecalho da prova.

O criterio de morte de `tarefa.md` manda nao alterar nada se as tres condicoes ja estiverem
satisfeitas. As tres foram medidas no bundle e **nenhuma estava satisfeita**:

| condicao | comando | saida |
|---|---|---|
| propriedade 2 ja retirada | `grep -n 'complementar' bundle/arquivos/research/tarefas/T-072/outbox/resultado.md` | linha 130, ainda afirmando que as duas medidas ficam complementares |
| secao 8 ja classifica o disparo como lote de destravamento | `grep -n 'destravamento\|represa\|mediana'` no mesmo arquivo | zero linhas; `grep -n 'lote'` devolve so a linha 278, da secao 9.1, sobre outra coisa |
| achado ja em `baixa`, fora de `EMITEM` | `grep -n 'chave: "gargalo-espera-recente"\|const EMITEM' bundle/arquivos/research/ferramentas/retrospectiva.js` | linha 718 com `severidade: "media"`; linha 788 com `new Set(["alta", "media"])` |

Tentativa de refutar a propria leitura: `grep -c 'chave: "gargalo-espera-recente"'` no fonte
congelado devolve 1, entao nao ha segunda definicao do achado em outro ponto; e os `grep` da
tabela cobrem o arquivo inteiro da entrega, nao so as secoes 4 e 8, entao nao havia ressalva
da propriedade 2 em secao posterior. Denominador: zero para estes literais, e nao "nenhuma
frase equivalente em outra redacao". **O criterio de morte nao disparou**; o conserto era
devido.

### 14.2 Alvo 1 — `outbox/resultado.md`

Antes: `sha256sum outbox/resultado.md` devolveu
`3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f`, igual ao da copia
congelada e ao valor do item A das instrucoes. Editado no lugar. O antes/depois completo,
por `diff -u` contra a copia congelada, esta em `outbox/tabelas/resultado-diff.txt`. O que
mudou:

- front matter: `atualizado_em`;
- nota de reescopo abaixo do titulo;
- **secao 4**: a propriedade 2 saiu da lista, e no lugar ha a nota datada dizendo o que foi
  retirado e por que;
- **secao 8**: titulo e leitura reescritos; a tabela dos cinco instantes e a saida citada do
  disparo nao mudaram;
- **secao 10**: ressalva datada sob "Consequencia declarada da severidade";
- **secao 12**: ressalvas datadas aos itens 1, 2 e 3, e os itens novos 7, 8 e 9;
- **secao 13**: uma linha de remissao; **secao 14**: nova.

A secao 1 e os valores medidos das secoes 2 a 7 e 11 nao foram tocados. O sha256 final deste
arquivo e o de `resultado-diff.txt` nao podem estar escritos aqui dentro (um depende do outro
e os dois dependem deste texto); vao no motivo da transicao de entrega.

### 14.3 Alvo 2 — `outbox/codigo/retrospectiva.js`, copia corrigida, e o diff

Base: `bundle/arquivos/research/ferramentas/retrospectiva.js`, sha256
`aa59305547cf940f7ec0a87effcb3713178c477e19802cdbd6682323a759e45e`, 1300 linhas e 83241 bytes
(`sha256sum`, `wc -lc`). A copia foi gerada por programa a partir desses bytes, com cada troca
exigindo exatamente uma ocorrencia do trecho de origem.

Depois: sha256 `193cf91a163b7f206cd374e2af4761ca90ade24edc702f8e4c1af94f058acfba`, 1305 linhas
e 83671 bytes (`sha256sum`, `wc -lc`).

Diff: `outbox/tabelas/retrospectiva-diff.txt`, gerado por `diff -u --label
a/research/ferramentas/retrospectiva.js --label b/research/ferramentas/retrospectiva.js
<base> <copia>`. Contagens sobre ele: `grep -c '^@@'` devolve 2 hunks, `grep -c '^-[^-]'`
devolve 2 linhas removidas, `grep -c '^+[^+]'` devolve 7 acrescentadas; `diff <base> <copia> |
grep -c '^[<>]'` devolve 9. Sao tres alteracoes, e nenhuma fora do que o item C das
instrucoes autoriza:

1. **a troca pedida** — na linha da definicao do achado (718 na base, 723 na copia),
   `severidade: "media"` virou `severidade: "baixa"`. Nada mais muda nessa linha: `chave`,
   `tipo`, `papel_alvo` e `dono` sao os mesmos;
2. **comentario vizinho** — cinco linhas de comentario acrescentadas imediatamente antes de
   `const gr = m.vazao?.gargalo;`, dizendo que a severidade e `baixa`, fora de `EMITEM`, pelo
   reescopo (`OP-371`, saida 2 de `RC-T-072`), e que janela, limiar, condicao e texto nao
   mudaram;
3. **`atualizado_em`** do bloco `research-meta`, de `2026-09-07` para `2026-10-02` — declarado
   aqui e visivel no primeiro hunk do diff.

`EMITEM` nao foi editado: `grep -n 'const EMITEM'` devolve a linha 788 na base e a 793 na
copia, ambas `const EMITEM = new Set(["alta", "media"]);`, e o uso (`EMITEM.has(achado.severidade)`,
812 na base e 817 na copia) tambem nao aparece no diff. E a troca da severidade que tira o
achado de `EMITEM`, porque `EMITEM` e conjunto de severidades.

Conferencias:

- `node --check outbox/codigo/retrospectiva.js` saiu com 0;
- o diff aplica: numa arvore descartavel contendo so a base, `git apply --check -p1` saiu com
  0 e `patch -p1` saiu com 0, e o `sha256sum` do arquivo resultante devolveu `193cf91a...`, o
  mesmo da copia;
- regenerar o diff pelo comando acima e passar por `sha256sum` devolve
  `95776ac226fa3980844f2e7f5b4ca8e4ac2530839cb214195c0d833c5c9415a5`, igual ao do arquivo
  gravado;
- interface: `grep -c 'module\.exports ='` e `grep -c 'require\.main === module'` devolvem 1
  cada na copia. Sao as mesmas linhas do original; **nenhum ajuste de interface foi
  necessario** e nenhum foi feito.

### 14.4 O fonte vivo continua como estava, e a aplicacao esta pendente

**`research/ferramentas/retrospectiva.js` NAO foi escrito nesta execucao.** Em
`2026-10-02T17:33Z`, `sha256sum research/ferramentas/retrospectiva.js` devolveu
`aa59305547cf940f7ec0a87effcb3713178c477e19802cdbd6682323a759e45e` — igual a base — e
`grep -n 'chave: "gargalo-espera-recente"\|const EMITEM'` nele devolveu a linha 718 com
`severidade: "media"` e a 788 com `new Set(["alta", "media"])`.

Portanto, sem atenuar: **o alarme no ar e o mesmo de antes desta volta.** O achado continua em
`media`, dentro de `EMITEM`, e a consequencia que `OP-371` mede — um destravamento em lote que
acenda o achado abre oportunidade numa execucao com `--emitir true` — continua valendo ate a
copia ser aplicada.

Aplicar e ato de quem o fluxo autoriza a escrever ferramenta, e **nao foi feito**: `tarefa.md`
pede a edicao "em `research/ferramentas/retrospectiva.js`", o papel `agente-cientifico`
(secao 10) proibe escrever fora da `outbox/`, e o item B das instrucoes resolve o conflito
pela leitura conservadora. Esta entrega cumpre a parte do objetivo que o papel alcanca (o
conserto escrito, verificavel e aplicavel) e deixa declarada a parte que nao alcanca. A
pendencia vai como proposta em `outbox/propostas.md`, para nao morrer dentro desta pasta.

Para quem aplicar: (1) conferir o sha256 do vivo contra `aa593055...a759e45e`; (2) se bater,
aplicar o diff com `patch -p1` a partir da raiz, ou copiar o arquivo — os dois dao o mesmo
resultado, medido em 14.3; (3) **se o vivo tiver divergido de novo, aplicar o diff e nao a
copia inteira**, para nao sobrescrever edicao alheia — a familia que `OP-408` mede; (4) rodar
a suite `research/testes/operacao.test.js`.

### 14.5 Limitacoes desta volta

1. **Nenhum teste de comportamento foi possivel.** A copia nao e executavel a partir da
   outbox: `grep -c 'require("\./'` devolve 5 nela, e esses caminhos resolvem para a pasta de
   ferramentas. A suite `research/testes/operacao.test.js` nao esta no bundle e so pode ser
   rodada por quem aplicar a copia ao vivo. A montagem mediu zero linhas para os literais
   `gargalo-espera-recente` e `EMITEM` nesse arquivo de testes (instrucoes, item A); isso nao
   e "nenhum teste depende da severidade", e esta volta nao tem como dizer se algum depende.
2. **"Registro impresso" e leitura, nao teste.** Lendo as linhas 1198 e 1289 da copia (1193 e
   1284 da base), a projecao e o console imprimem todo achado da lista com
   `${x.severidade}`, sem filtro por severidade na propria linha; lendo a 817, o filtro por
   `EMITEM` esta so em `emitir`. Parece, por leitura, que o achado em `baixa` continua
   impresso e deixa de abrir oportunidade. Nao foi executado.
3. **Ambiguidade nao decidida: o campo `tipo`.** `tarefa.md` diz "manter
   `gargalo-espera-recente` apenas como registro de severidade baixa". O campo `tipo` do
   achado continua `"defeito"`; o vizinho `gargalo-por-estado` usa `tipo: "registro"`. Se
   "registro" pede tambem `tipo: "registro"`, isso **nao foi feito**: `tarefa.md` nomeia a
   severidade e `EMITEM`, nao o `tipo`, e as instrucoes mandam declarar em vez de editar.
4. **Comentario e texto que ficaram como estavam.** O comentario anterior a definicao ainda
   diz que este achado "decide se ele e defeito", e o texto emitido ainda afirma sobre "quem
   passou" (secao 12 item 8). O primeiro nao afirma severidade `media` e nao foi tocado; o
   segundo e proibido pelo reescopo.
5. **Achados nao bloqueantes de `RC-T-072`**: o 2 recebeu limitacao textual (secao 12 item 7);
   o 4 recebeu limitacao textual e nao foi tratado no codigo (item 8); o 3 **nao foi tratado**
   (item 9).
6. **O reescopo desiste do alarme como gatilho.** A saida 1 do parecer (condicao de forma no
   gatilho) continua nao feita; `OP-371` a descreve.

### 14.6 `OP-408`

O fato que toca o criterio de morte de `OP-408` — o congelado novo difere do antigo em uma
linha da definicao do achado, o campo `papel_alvo`, e nao em `EMITEM` — foi levado a
`outbox/propostas.md` como oportunidade. Esta entrega nao conclui se o criterio disparou e nao
edita `OP-408`; quem decide e o curador.

### 14.7 Estado de execucao

`estado_execucao: passou` no front matter passa a significar, para esta volta, **apenas** que
a execucao do reescopo satisfez o que o papel autoriza e que o criterio de morte de `tarefa.md`
nao disparou. Nao significa que o conserto esta no ar (14.4), nao e hipotese provada e nao e
claim. `rigor_alcancado: R2` e o da rodada de 2026-08-24 e nao foi reavaliado: esta volta nao
mediu nada, e a secao 8 reescrita retira o apoio fora da amostra que a rodada 1 apresentava —
se isso muda o rigor e julgamento do `revisor-critico`, nao desta entrega.

### 14.8 A estrutura abstrata deste resultado se aplica a outra frente?

**Sim**, como hipotese. *Estrutura:* uma media de janela sobre intervalos **fechados** recebe
de uma so vez, no instante do fechamento, todo intervalo que estava aberto; uma liberacao em
lote aparece como pico de media depois que a causa acabou, e a media sozinha nao separa taxa
de lote — a forma (mediana, maximo) separa. *Frentes candidatas:* as duas tarefas que nasceram
desta entrega, `T-105` (varrer todos os estados) e `T-106` (calibrar a janela fora da amostra),
que usam a mesma grandeza; e, por leitura do fonte congelado, qualquer outra media por janela
ou por passagem em `retrospectiva.js`. *Custo real de testar:* baixo segundo o parecer — os
`dt` ja passam pelo laco que acumula a soma, e a mediana sai de guardar o vetor. *Risco de
falsa analogia:* nos oito pontos de calibracao o parecer mediu mediana acompanhando a media,
entao o regime de lote pode ser raro e especifico do destravamento de 24/ago; e as duas
tarefas nao estao neste bundle, de modo que nao se sabe aqui se ja tratam a forma.
Transferencia gera hipotese, nao prova.

### 14.9 Digests dos artefatos e preflight

Convencao LF (papel, secao 6): `grep -c $'\r'` devolve 0 nos quatro arquivos textuais da
outbox, entao os bytes em disco ja sao LF e os digests abaixo sao sobre eles.

| artefato | sha256 | fonte |
|---|---|---|
| `outbox/codigo/retrospectiva.js` | `193cf91a163b7f206cd374e2af4761ca90ade24edc702f8e4c1af94f058acfba` | `sha256sum` |
| `outbox/tabelas/retrospectiva-diff.txt` | `95776ac226fa3980844f2e7f5b4ca8e4ac2530839cb214195c0d833c5c9415a5` | `sha256sum` |
| `outbox/resultado.md`, `outbox/tabelas/resultado-diff.txt`, `outbox/propostas.md` | no motivo da transicao para `resultado_entregue` | `sha256sum`, rodado depois de fechar este texto |

Preflight desta volta: resultado no motivo da transicao de entrega, pela mesma razao — ele
roda sobre este arquivo ja fechado.

## research/tarefas/T-072/outbox/propostas.md

---
id: PROP-T-072
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-10-02
decidido_por: agente-2
decididas: 7
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **Nota ao revisor que for confirmar.** `OP-212` mede que `propor.js confirmar` carimba
> `role: agente-cientifico`, `classe: pesquisa` e `prioridade: 3` em toda tarefa criada.
> Tres das quatro propostas abaixo tem por objeto `retrospectiva.js` ou o montador, que e
> classe **plataforma**. A classe pretendida vai declarada em cada bloco para que a
> correcao seja de quem mediu, e nao do carimbo.

### tarefa: varrer todos os estados, e nao so o top-1 por soma vitalicia
- decidido_por: agente-3

- objetivo: o achado `gargalo-espera-recente` acusa apenas `vazao.gargalo`, que e o estado de
  maior soma **vitalicia**; medir se o estado de maior degradacao **recente** e outro, e se
  acusar so o top-1 deixa passar defeito de fluxo.
- morte: rodar a varredura de todos os estados contra os oito pontos de RES-T-047 secao 4. Se
  o conjunto de estados que cruza o limiar for **identico ao top-1 nos oito pontos**, a
  varredura nao acrescenta informacao e a tarefa falhou.
- classe pretendida: plataforma
- porque: medido em RES-T-072 secao 9.2, na medicao viva de 2026-08-24 por
  `node research/ferramentas/retrospectiva.js --json true`: **quatro** estados cruzariam o
  limiar (`contexto_pendente` 2,72x, `criada` 2,85x, `resultado_entregue` 2,07x,
  `em_conformidade` 1,99x) e **so um e reportado** — e o de maior razao, `criada`, nao e o
  gargalo. O que se perde ao nao fazer: o alarme novo herda a cegueira de escopo que o
  antigo tinha de grandeza.

### tarefa: calibrar a janela `janelaRecenteDias` fora da amostra
- decidido_por: agente-3

- objetivo: `LIMIARES.janelaRecenteDias = 2` foi escolhido **depois** de ver a varredura,
  sobre os mesmos oito pontos que o validam; refazer a escolha contra pontos que nao
  participaram da calibracao.
- morte: usar 20/ago em diante como amostra de validacao independente e escolher `W` por
  criterio declarado antes de olhar. Se em qualquer `W` testado a mediana de fechamentos por
  janela ficar **abaixo de 10**, a amostra e pequena demais para calibrar e a tarefa falha
  por falta de dado — e nao por `W = 2d` estar certo ou errado.
- classe pretendida: plataforma
- porque: RES-T-072 secao 12 item 1 declara isto como a limitacao principal da entrega. A
  varredura medida (secao 5) mostra que `W` e o parametro que decide tudo: `W >= 5d` cobre 40
  a 61 das 71 passagens e a grandeza recai na faixa da cumulativa (amplitude 2,4x contra
  3,7x), enquanto `W = 1d` cai a `n = 1` num dos oito pontos. O valor em producao esta entre
  dois modos de falha conhecidos e a distancia ate cada um nao foi medida fora da amostra.

### oportunidade: o estado gargalo trocou em 22/ago e nenhum achado avisa a troca
- decidido_por: agente-3

- tipo: defeito
- classe: conclusao-alem-da-amostra
- papel-alvo: agente-cientifico
- porque: medido em RES-T-072 secao 9.1, por replay as-of em passo horario sobre a cadeia de
  eventos: `vazao.gargalo` e `criada` ate **`2026-08-22T16:00Z`** e `contexto_pendente` a
  partir dali, no dia em que `contexto_pendente` salta de 67 para 117 passagens. Nos oito
  pontos pre-registrados de RES-T-047 secao 4 o gargalo e `criada` **nos oito**. Todo limiar
  chaveado em `vazao.gargalo` — o registro `gargalo-por-estado` de T-073 e o
  `gargalo-espera-recente` de T-072 — foi calibrado contra a serie de um estado e roda sobre
  a serie de outro, sem que nada registre a troca. O que se perde ao nao registrar: a proxima
  leitura de qualquer serie de gargalo vai comparar dois estados diferentes como se fossem
  um, que e a mesma anatomia de `OP-334` (migracao de escopo dentro da mesma celula).

### oportunidade: o bundle de T-072 congelou ate 19/ago com projecoes de 20 e 21/ago no disco
- decidido_por: agente-3

- tipo: registro
- papel-alvo: montador-contexto
- porque: observado por `ls research/projecoes/`, rodado para conferir que
  `--json true` nao havia gravado nada. O bundle foi montado em **2026-08-24T21:55:06Z** e
  `prova-contexto.md` congela sete projecoes, de 12 a 19/ago, declarando em "Referencias nao
  resolvidas" apenas a ausencia da de 17/ago. `retrospectiva-2026-08-20.md` e
  `retrospectiva-2026-08-21.md` existiam no disco no momento da montagem e nao aparecem nem
  entre as fontes nem entre as exclusoes — nao ha linha dizendo por que ficaram de fora. Nao
  os abri e nao os usei como fonte. O que se perde: dois pontos medidos ficam invisiveis ao
  executor, e a serie que ele valida termina cinco dias antes do dia em que trabalha. Isto e
  parente de `OP-213` e `OP-251`, que medem o que o bundle deixa de congelar, mas nenhuma das
  duas mede omissao **silenciosa** de fonte existente.

### oportunidade: `OP-179` reproduzida ao vivo, e as duas ferramentas do fluxo discordam do caminho
- decidido_por: agente-3

- tipo: defeito
- classe: rastreabilidade
- papel-alvo: agente-cientifico
- porque: `OP-179` esta aberta e mede que `tarefas.js` le a allowlist em
  `bundle/outbox/MANIFESTO.md` e resolve a entrega em `outbox/`. Reproduzi o defeito
  executando a tarefa: escrevi `resultado.md` em `bundle/outbox/` — que e onde o **unico**
  `MANIFESTO.md` do bundle vive — e so descobri o erro porque
  `node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-072` gravou
  `propostas.md` em `research/tarefas/T-072/outbox/`, o **outro** caminho. Conferido em
  `research/ferramentas/tarefas.js` por `grep -n outbox`: `:127` le o manifesto em
  `bundle/outbox/`, `:139` resolve a entrega em `outbox/` e `:156` digere `outbox/`. Movi o
  arquivo. O que esta acrescentado a `OP-179`: nao e so que o executor **pode** errar o
  caminho — e que `propor.js` acerta e o manifesto que ele deveria obedecer mora no caminho
  errado, entao as duas ferramentas do fluxo ensinam caminhos diferentes ao mesmo executor na
  mesma rodada. Anexar esta reproducao a `OP-179` em vez de abrir duplicata.

## Decisão de agente-3 em 2026-08-24

- **criada** `T-105` — varrer todos os estados, e nao so o top-1 por soma vitalicia
- **criada** `T-106` — calibrar a janela `janelaRecenteDias` fora da amostra
- **recusada** 3 (o estado gargalo trocou em 22/ago e nenhum achado avisa a troca): nao selecionada pelo revisor
- **recusada** 4 (o bundle de T-072 congelou ate 19/ago com projecoes de 20 e 21/ago no disco): nao selecionada pelo revisor
- **recusada** 5 (`OP-179` reproduzida ao vivo, e as duas ferramentas do fluxo discordam do caminho): nao selecionada pelo revisor

## Propostas da volta de 2026-10-02 (reescopo de T-072), ainda nao decididas

> Acrescentadas pelo executor (`agente-1`) depois da decisao acima. As cinco propostas de
> 2026-08-24 e a decisao de `agente-3` nao foram alteradas: `diff` contra a copia congelada em
> `bundle/arquivos/research/tarefas/T-072/outbox/propostas.md` so mostra `atualizado_em` e
> linhas acrescentadas a partir daqui.

### oportunidade: fato para o criterio de morte de `OP-408` — o congelado novo de T-072 difere do antigo em uma linha da definicao de `gargalo-espera-recente` (campo `papel_alvo`), e nao em `EMITEM`, severidade, condicao nem texto
- decidido_por: agente-2

- tipo: registro
- papel-alvo: curador
- porque: `OP-408` declara que e abandonada se, remontado o bundle de `T-072` sobre o
  `retrospectiva.js` vivo, o `diff` entre o congelado novo e o antigo tocar a definicao do
  achado `gargalo-espera-recente` ou `EMITEM`. O bundle foi remontado em 2026-10-02
  (`bundle:5540a563-bf6f-4305-b958-6969fa5c720f`, congelado novo `aa593055...a759e45e` por
  `sha256sum bundle/arquivos/research/ferramentas/retrospectiva.js`). A medicao da montagem,
  transcrita em `bundle/instrucoes.md` item A com o comando
  `diff <(sed -n '496,510p' congelado-antigo) <(sed -n '712,726p' vivo)`, acusa UMA linha: a
  da definicao do achado, que no novo tem `papel_alvo: "planejador",` entre
  `severidade: "media",` e `dono:` e no antigo nao tinha; o mesmo item atribui a insercao ao
  commit `1c3e62a8` de 2026-09-02 (zeladoria `Z-043`) por `git log -S`, e registra que a
  condicao do gatilho, o texto do achado, a linha de `EMITEM` e a do uso de `EMITEM` sairam
  vazias no `diff`. A execucao reconferiu so o lado que esta no bundle:
  `grep -n 'chave: "gargalo-espera-recente"' bundle/arquivos/research/ferramentas/retrospectiva.js`
  devolve a linha 718 com `papel_alvo: "planejador"` e `severidade: "media"`, e
  `grep -n 'const EMITEM'` devolve a 788 com `new Set(["alta", "media"])`. O congelado antigo
  (`f565a7a6`) nao esta neste bundle, entao o lado antigo do `diff` e medicao da montagem e nao
  foi refeito na execucao. O fato cabe em duas leituras do criterio, e nenhuma e decidida aqui:
  na letra, o `diff` TOCA a definicao do achado; na intencao que o proprio criterio escreve
  ("isto e, se a divergencia nao for alheia ao objeto da tarefa"), o toque e posterior a
  medicao de `OP-408` (em 25/ago as duas regioes eram byte-identicas, pelo `diff` que ela
  cita), veio de outra tarefa e nao alcanca os campos que `T-072` edita. O que se perde ao nao
  registrar: `OP-408` segue `aceita` com um criterio de morte cuja condicao ja foi medida e
  ninguem leu o resultado contra ele. Quem decide o estado de `OP-408` e o curador; esta
  proposta nao edita `OP-408`.

### oportunidade: o conserto de `OP-371` no fonte foi entregue como copia e diff na outbox de T-072 e nao esta aplicado — `research/ferramentas/retrospectiva.js` vivo continua com `severidade: "media"` em `gargalo-espera-recente`
- decidido_por: agente-2

- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: zelador
- porque: `tarefa.md` de `T-072` pede "em `research/ferramentas/retrospectiva.js`, baixar
  `gargalo-espera-recente` para severidade `baixa`", e o papel `agente-cientifico` secao 10
  proibe escrever fora da `outbox/`. A montagem resolveu o conflito pela leitura conservadora
  (`bundle/instrucoes.md` item B): a execucao entrega `outbox/codigo/retrospectiva.js` (copia
  integral corrigida) e `outbox/tabelas/retrospectiva-diff.txt` (diff unificado, 2 hunks), e
  nao escreve no vivo. Medido ao fim da execucao: `sha256sum research/ferramentas/retrospectiva.js`
  devolve `aa59305547cf940f7ec0a87effcb3713178c477e19802cdbd6682323a759e45e`, igual a base do
  diff, e `grep -n 'chave: "gargalo-espera-recente"' research/ferramentas/retrospectiva.js`
  devolve a linha 718 ainda com `severidade: "media"`. Enquanto ninguem aplicar, a consequencia
  que `OP-371` mede continua valendo no vivo: `media` esta em `EMITEM`, e um destravamento em
  lote que acenda o achado abre oportunidade na execucao com `--emitir true`. A sugestao de
  `papel-alvo` e so sugestao: lendo `bundle/instrucoes.md` item A, a ultima edicao da linha do
  achado veio de zeladoria (`Z-043`), mas quem decide a rota e quem confirma. Para quem
  aplicar: conferir o sha256 do vivo contra a base acima; se bater, aplicar o diff com
  `patch -p1` a partir da raiz (testado em arvore descartavel, `RES-T-072` secao 14.3); se
  tiver divergido, aplicar o diff e nao a copia inteira, para nao sobrescrever edicao alheia;
  depois rodar `research/testes/operacao.test.js`, que a execucao de `T-072` nao pode rodar. O
  que se perde ao nao fazer: `T-072` pode fechar com o conserto escrito e o alarme no ar
  igual ao de 24/ago.

## Decisão de agente-2 em 2026-10-02

- **encaminhada** 6 (fato para o criterio de morte de `OP-408` — o congelado novo de T-072 difere do antigo em uma linha da definicao de `gargalo-espera-recente` (campo `papel_alvo`), e nao em `EMITEM`, severidade, condicao nem texto): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 7 (o conserto de `OP-371` no fonte foi entregue como copia e diff na outbox de T-072 e nao esta aplicado — `research/ferramentas/retrospectiva.js` vivo continua com `severidade: "media"` em `gargalo-espera-recente`): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'

## research/tarefas/T-106/outbox/codigo/replay.js

#!/usr/bin/env node
"use strict";
// Replay as-of da vazao — T-106.
//
// Por que existe: RC-T-072 achado 3 mediu que o replay que produziu RES-T-072 secoes 4 a 9
// "nao esta no repositorio nem na entrega", e que reimplementa-lo custou ~40 linhas. Este
// arquivo e a resposta: a allowlist da outbox de T-106 foi ampliada para receber
// `codigo/replay.js` para que o proximo a medir nao reimplemente o instrumento de novo.
//
// O que faz: para um instante T, descarta todo evento com `ocorrido_em > T`, deriva o status
// de cada tarefa do ultimo evento sobrevivente, e reproduz o laco de `medirVazao`
// (research/ferramentas/retrospectiva.js:97-160) com `agora = T`. Le a cadeia de eventos pela
// funcao `readEvents` da propria `research/ferramentas/tarefas.js`, que e a mesma entrada de
// `medirVazao`. Nao le documento nenhum, nao escreve nada, nao usa rede.
//
// Diferencas deliberadas em relacao a `medirVazao`, todas ADITIVAS (nenhuma altera as
// grandezas publicadas):
//   - varre varios `W` na mesma passada, em vez do unico `JANELA_RECENTE_MS`;
//   - guarda o VETOR dos `dt` da janela, e nao so a soma, para poder devolver mediana e
//     maximo (a forma que RC-T-072 achado 1 propoe como menor conserto);
//   - separa `aberto_ms` / `abertas` dentro da soma cumulativa, para poder devolver tambem a
//     razao simetrica que RC-T-072 achado 2 propoe (denominador so de passagens fechadas).
//
// Uso:
//   node replay.js --root research/tarefas --em 2026-08-20T12:00:00Z [--json]
//   node replay.js --root research/tarefas --grade primaria|secundaria [--json]

const path = require("path");

const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
// Mesmo arredondamento de retrospectiva.js:82, para que a comparacao case a case seja possivel.
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// Grade de W pre-registrada em RES-T-106 secao 1.3.1 (identica a de RES-T-072 secao 5).
const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function grade(nome) {
  if (nome === "primaria") {
    // RES-T-106 secao 1.3.2 — 12:00Z de 20 a 24/ago, passo 1d. Mesma grade de RES-T-072 sec. 8.
    return ["2026-08-20", "2026-08-21", "2026-08-22", "2026-08-23", "2026-08-24"]
      .map((d) => `${d}T12:00:00Z`);
  }
  if (nome === "secundaria") {
    // RES-T-106 secao 1.3.3 — de 6 em 6h, 20/ago 00:00Z a 25/ago 00:00Z. So sensibilidade.
    const saida = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) {
      saida.push(new Date(t).toISOString().replace(".000Z", "Z"));
    }
    return saida;
  }
  throw new Error(`grade desconhecida: ${nome}`);
}

// Carrega a cadeia de eventos uma unica vez. `readEvents` e exportada por tarefas.js.
function carregarCadeias(root, ferramentas) {
  const { listTasks, readEvents } = require(path.resolve(ferramentas, "tarefas.js"));
  const cadeias = [];
  for (const t of listTasks(root)) {
    let ev = [];
    try { ev = readEvents(path.join(path.resolve(root), t.id)); } catch { ev = []; }
    if (!ev.length) continue;
    cadeias.push({
      id: t.id,
      eventos: ev.map((e) => ({ at: Date.parse(e.at), destino: e.payload?.estado_destino || null })),
    });
  }
  return cadeias;
}

// O laco de medirVazao, com `agora = T` e todo evento posterior a T descartado.
function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      // retrospectiva.js:104 — o intervalo que sai do evento de criacao e atribuido a "criada".
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      // retrospectiva.js:117 — janela pelo instante de FECHAMENTO.
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    // Status as-of: o destino do ultimo evento sobrevivente; so o evento de criacao => "criada".
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      // retrospectiva.js:127-133 — o intervalo AINDA ABERTO entra na soma cumulativa.
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      // RC-T-072 achado 2: denominador simetrico, so passagens fechadas.
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        // RC-T-072 achado 1, menor conserto: a forma da janela junto com a media.
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}

function main(argv) {
  const arg = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
  const root = arg("--root", path.join("research", "tarefas"));
  const ferramentas = arg("--ferramentas", path.join("research", "ferramentas"));
  const cadeias = carregarCadeias(root, ferramentas);
  const instantes = argv.includes("--em")
    ? [arg("--em")]
    : grade(arg("--grade", "primaria"));
  const saida = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  process.stdout.write(`${JSON.stringify({ tarefas: cadeias.length, instantes: saida }, null, 2)}\n`);
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { GRADE_W, carregarCadeias, grade, horas, mediana, vazaoAsOf };

## research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv

T-001,2026-08-11T20:57:50.063Z,
T-001,2026-08-12T05:01:16.971Z,contexto_pendente
T-001,2026-08-12T05:10:34.102Z,montando_contexto
T-001,2026-08-12T13:50:36.652Z,bloqueada
T-001,2026-08-12T13:55:36.778Z,cancelada
T-002,2026-08-11T20:57:50.148Z,
T-002,2026-08-12T15:05:44.415Z,contexto_pendente
T-002,2026-08-12T15:15:03.125Z,montando_contexto
T-002,2026-08-12T15:15:46.502Z,bloqueada
T-002,2026-08-12T22:28:07.632Z,cancelada
T-003,2026-08-11T20:57:50.232Z,
T-003,2026-08-12T15:25:22.924Z,contexto_pendente
T-003,2026-08-12T15:29:30.514Z,montando_contexto
T-003,2026-08-12T15:29:38.438Z,bloqueada
T-003,2026-08-12T22:28:07.671Z,cancelada
T-004,2026-08-11T20:57:50.322Z,
T-004,2026-08-12T22:28:07.727Z,contexto_pendente
T-004,2026-08-12T22:28:07.754Z,montando_contexto
T-004,2026-08-12T22:28:07.782Z,bloqueada
T-004,2026-08-12T22:28:07.809Z,cancelada
T-005,2026-08-11T20:57:50.406Z,
T-005,2026-08-12T22:28:07.862Z,contexto_pendente
T-005,2026-08-12T22:28:07.874Z,montando_contexto
T-005,2026-08-12T22:28:07.900Z,bloqueada
T-005,2026-08-12T22:28:07.918Z,cancelada
T-006,2026-08-11T20:57:50.492Z,
T-006,2026-08-12T22:28:07.972Z,contexto_pendente
T-006,2026-08-12T22:28:07.998Z,montando_contexto
T-006,2026-08-12T22:28:08.021Z,bloqueada
T-006,2026-08-12T22:28:08.050Z,cancelada
T-007,2026-08-11T20:57:50.569Z,
T-007,2026-08-12T22:28:08.095Z,contexto_pendente
T-007,2026-08-12T22:28:08.122Z,montando_contexto
T-007,2026-08-12T22:28:08.147Z,bloqueada
T-007,2026-08-12T22:28:08.178Z,cancelada
T-008,2026-08-12T03:18:31.581Z,
T-008,2026-08-12T03:44:14.772Z,contexto_pendente
T-008,2026-08-12T03:44:38.360Z,montando_contexto
T-008,2026-08-12T03:46:12.887Z,contexto_pronto
T-008,2026-08-12T03:46:12.906Z,reivindicada
T-008,2026-08-12T03:46:12.925Z,executando
T-008,2026-08-12T03:46:24.420Z,resultado_entregue
T-008,2026-08-12T03:55:59.527Z,em_revisao
T-008,2026-08-12T03:55:59.575Z,concluida
T-009,2026-08-12T03:18:31.609Z,
T-009,2026-08-12T03:44:38.415Z,contexto_pendente
T-009,2026-08-12T03:44:38.448Z,montando_contexto
T-009,2026-08-12T03:46:24.797Z,contexto_pronto
T-009,2026-08-12T03:46:24.813Z,reivindicada
T-009,2026-08-12T03:46:24.831Z,executando
T-009,2026-08-12T03:46:24.845Z,resultado_entregue
T-009,2026-08-12T03:55:59.614Z,em_revisao
T-009,2026-08-12T03:55:59.642Z,concluida
T-010,2026-08-12T03:18:31.638Z,
T-010,2026-08-12T03:44:38.503Z,contexto_pendente
T-010,2026-08-12T03:44:38.532Z,montando_contexto
T-010,2026-08-12T03:45:16.735Z,contexto_pronto
T-010,2026-08-12T03:45:16.755Z,reivindicada
T-010,2026-08-12T03:46:24.859Z,executando
T-010,2026-08-12T03:46:24.873Z,resultado_entregue
T-010,2026-08-12T03:55:59.673Z,em_revisao
T-010,2026-08-12T03:55:59.711Z,concluida
T-011,2026-08-12T03:18:31.709Z,
T-011,2026-08-12T03:44:38.593Z,contexto_pendente
T-011,2026-08-12T03:44:38.617Z,montando_contexto
T-011,2026-08-12T03:45:17.055Z,contexto_pronto
T-011,2026-08-12T03:45:17.069Z,reivindicada
T-011,2026-08-12T03:46:24.891Z,executando
T-011,2026-08-12T03:46:24.905Z,resultado_entregue
T-011,2026-08-12T03:55:59.737Z,em_revisao
T-011,2026-08-12T03:55:59.769Z,concluida
T-012,2026-08-12T03:18:31.728Z,
T-012,2026-08-12T03:44:38.672Z,contexto_pendente
T-012,2026-08-12T03:44:38.709Z,montando_contexto
T-012,2026-08-12T03:45:17.430Z,contexto_pronto
T-012,2026-08-12T03:45:17.449Z,reivindicada
T-012,2026-08-12T03:46:24.932Z,executando
T-012,2026-08-12T03:46:24.944Z,resultado_entregue
T-012,2026-08-12T03:55:59.804Z,em_revisao
T-012,2026-08-12T03:55:59.830Z,concluida
T-013,2026-08-12T03:18:31.757Z,
T-013,2026-08-12T03:44:38.757Z,contexto_pendente
T-013,2026-08-12T03:44:38.784Z,montando_contexto
T-013,2026-08-12T03:45:17.780Z,contexto_pronto
T-013,2026-08-12T03:45:17.793Z,reivindicada
T-013,2026-08-12T03:46:24.959Z,executando
T-013,2026-08-12T03:46:24.971Z,resultado_entregue
T-013,2026-08-12T03:55:59.855Z,em_revisao
T-013,2026-08-12T03:55:59.896Z,concluida
T-014,2026-08-12T03:18:31.790Z,
T-014,2026-08-12T03:44:38.838Z,contexto_pendente
T-014,2026-08-12T03:44:38.863Z,montando_contexto
T-014,2026-08-12T03:45:18.105Z,contexto_pronto
T-014,2026-08-12T03:45:18.118Z,reivindicada
T-014,2026-08-12T03:46:24.989Z,executando
T-014,2026-08-12T03:46:25.002Z,resultado_entregue
T-014,2026-08-12T03:55:59.932Z,em_revisao
T-014,2026-08-12T03:55:59.957Z,concluida
T-015,2026-08-12T03:18:31.818Z,
T-015,2026-08-12T03:44:38.917Z,contexto_pendente
T-015,2026-08-12T03:44:38.948Z,montando_contexto
T-015,2026-08-12T03:45:18.402Z,contexto_pronto
T-015,2026-08-12T03:45:18.414Z,reivindicada
T-015,2026-08-12T03:46:25.016Z,executando
T-015,2026-08-12T03:46:25.028Z,resultado_entregue
T-015,2026-08-12T03:55:59.990Z,em_revisao
T-015,2026-08-12T03:56:00.018Z,concluida
T-016,2026-08-12T13:54:51.127Z,
T-016,2026-08-12T22:28:08.227Z,contexto_pendente
T-016,2026-08-12T22:28:08.250Z,montando_contexto
T-016,2026-08-12T22:28:08.279Z,bloqueada
T-016,2026-08-12T22:28:08.301Z,cancelada
T-017,2026-08-12T13:55:08.845Z,
T-017,2026-08-12T22:28:08.355Z,contexto_pendente
T-017,2026-08-12T22:28:08.388Z,montando_contexto
T-017,2026-08-12T22:28:08.411Z,bloqueada
T-017,2026-08-12T22:28:08.440Z,cancelada
T-018,2026-08-12T13:55:08.964Z,
T-018,2026-08-12T22:28:08.494Z,contexto_pendente
T-018,2026-08-12T22:28:08.528Z,montando_contexto
T-018,2026-08-12T22:28:08.550Z,bloqueada
T-018,2026-08-12T22:28:08.583Z,cancelada
T-019,2026-08-12T13:55:28.441Z,
T-019,2026-08-12T22:28:08.634Z,contexto_pendente
T-019,2026-08-12T22:28:08.659Z,montando_contexto
T-019,2026-08-12T22:28:08.684Z,bloqueada
T-019,2026-08-12T22:28:08.709Z,cancelada
T-020,2026-08-12T13:55:28.561Z,
T-020,2026-08-12T22:28:08.757Z,contexto_pendente
T-020,2026-08-12T22:28:08.774Z,montando_contexto
T-020,2026-08-12T22:28:08.799Z,bloqueada
T-020,2026-08-12T22:28:08.824Z,cancelada
T-021,2026-08-12T22:28:07.649Z,
T-021,2026-08-14T13:05:31.977Z,contexto_pendente
T-021,2026-08-14T13:08:40.024Z,montando_contexto
T-021,2026-08-14T13:13:06.388Z,contexto_pronto
T-021,2026-08-14T13:25:22.458Z,reivindicada
T-021,2026-08-14T13:30:08.090Z,executando
T-021,2026-08-14T13:30:15.499Z,resultado_entregue
T-021,2026-08-14T13:48:52.969Z,em_revisao
T-021,2026-08-14T13:58:58.993Z,em_conformidade
T-021,2026-08-14T15:05:33.251Z,concluida
T-022,2026-08-12T22:28:07.706Z,
T-022,2026-08-14T15:25:24.535Z,contexto_pendente
T-022,2026-08-14T15:30:06.951Z,montando_contexto
T-022,2026-08-14T15:34:46.333Z,contexto_pronto
T-022,2026-08-14T15:48:50.864Z,reivindicada
T-022,2026-08-14T15:52:05.989Z,executando
T-022,2026-08-14T15:56:25.929Z,resultado_entregue
T-022,2026-08-14T17:05:40.898Z,em_revisao
T-022,2026-08-14T17:20:22.813Z,em_conformidade
T-022,2026-08-14T17:25:25.490Z,concluida
T-023,2026-08-12T22:28:07.839Z,
T-023,2026-08-14T17:48:53.559Z,contexto_pendente
T-023,2026-08-14T17:53:36.593Z,montando_contexto
T-023,2026-08-14T17:58:31.095Z,contexto_pronto
T-023,2026-08-14T19:05:35.251Z,reivindicada
T-023,2026-08-14T19:06:51.915Z,executando
T-023,2026-08-14T19:11:58.625Z,resultado_entregue
T-023,2026-08-14T19:25:25.060Z,em_revisao
T-023,2026-08-14T19:34:11.351Z,em_conformidade
T-023,2026-08-14T19:48:53.796Z,concluida
T-024,2026-08-12T22:28:07.946Z,
T-024,2026-08-14T21:05:34.351Z,contexto_pendente
T-024,2026-08-14T21:10:29.735Z,montando_contexto
T-024,2026-08-14T21:16:56.264Z,contexto_pronto
T-024,2026-08-14T21:25:27.522Z,reivindicada
T-024,2026-08-14T21:30:15.175Z,executando
T-024,2026-08-14T21:30:25.091Z,resultado_entregue
T-024,2026-08-14T21:48:54.967Z,em_revisao
T-024,2026-08-14T21:57:48.205Z,em_conformidade
T-024,2026-08-14T23:05:36.282Z,concluida
T-025,2026-08-12T22:28:08.073Z,
T-025,2026-08-14T22:51:58.272Z,contexto_pendente
T-025,2026-08-14T22:51:58.290Z,montando_contexto
T-025,2026-08-14T22:51:58.312Z,bloqueada
T-025,2026-08-14T22:51:58.338Z,cancelada
T-026,2026-08-12T22:28:08.201Z,
T-026,2026-08-14T22:51:58.390Z,contexto_pendente
T-026,2026-08-14T22:51:58.412Z,montando_contexto
T-026,2026-08-14T22:51:58.431Z,bloqueada
T-026,2026-08-14T22:51:58.449Z,cancelada
T-027,2026-08-12T22:28:08.331Z,
T-027,2026-08-14T22:51:58.490Z,contexto_pendente
T-027,2026-08-14T22:51:58.508Z,montando_contexto
T-027,2026-08-14T22:51:58.536Z,bloqueada
T-027,2026-08-14T22:51:58.553Z,cancelada
T-028,2026-08-12T22:28:08.472Z,
T-028,2026-08-14T22:51:58.585Z,contexto_pendente
T-028,2026-08-14T22:51:58.604Z,montando_contexto
T-028,2026-08-14T22:51:58.622Z,bloqueada
T-028,2026-08-14T22:51:58.641Z,cancelada
T-029,2026-08-12T22:28:08.611Z,
T-029,2026-08-14T22:51:58.684Z,contexto_pendente
T-029,2026-08-14T22:51:58.720Z,montando_contexto
T-029,2026-08-14T22:51:58.745Z,bloqueada
T-029,2026-08-14T22:51:58.763Z,cancelada
T-030,2026-08-12T22:28:08.735Z,
T-030,2026-08-14T22:51:58.797Z,contexto_pendente
T-030,2026-08-14T22:51:58.820Z,montando_contexto
T-030,2026-08-14T22:51:58.842Z,bloqueada
T-030,2026-08-14T22:51:58.868Z,cancelada
T-031,2026-08-12T22:28:08.850Z,
T-031,2026-08-14T22:51:58.916Z,contexto_pendente
T-031,2026-08-14T22:51:58.933Z,montando_contexto
T-031,2026-08-14T22:51:58.959Z,bloqueada
T-031,2026-08-14T22:51:58.978Z,cancelada
T-032,2026-08-12T22:30:43.820Z,
T-032,2026-08-13T01:02:19.840Z,contexto_pendente
T-032,2026-08-13T01:03:14.537Z,montando_contexto
T-032,2026-08-13T01:04:45.894Z,bloqueada
T-032,2026-08-13T01:16:49.687Z,contexto_pendente
T-032,2026-08-13T01:16:49.796Z,montando_contexto
T-032,2026-08-13T01:16:50.308Z,contexto_pronto
T-032,2026-08-13T01:21:01.905Z,reivindicada
T-032,2026-08-13T01:25:10.321Z,executando
T-032,2026-08-13T01:29:31.176Z,resultado_entregue
T-032,2026-08-13T22:38:18.868Z,em_revisao
T-032,2026-08-13T22:49:46.809Z,falhou
T-033,2026-08-12T22:30:43.860Z,
T-033,2026-08-14T00:30:54.840Z,contexto_pendente
T-033,2026-08-14T00:36:53.848Z,montando_contexto
T-033,2026-08-14T00:41:05.950Z,contexto_pronto
T-033,2026-08-14T01:29:56.215Z,reivindicada
T-033,2026-08-14T03:23:42.596Z,executando
T-033,2026-08-14T03:34:14.476Z,resultado_entregue
T-033,2026-08-14T12:37:53.357Z,em_revisao
T-033,2026-08-14T12:37:55.903Z,em_conformidade
T-033,2026-08-14T12:37:56.274Z,concluida
T-034,2026-08-12T22:30:43.907Z,
T-034,2026-08-14T23:25:26.789Z,contexto_pendente
T-034,2026-08-14T23:39:53.940Z,montando_contexto
T-034,2026-08-14T23:40:45.940Z,contexto_pronto
T-034,2026-08-14T23:48:43.536Z,reivindicada
T-034,2026-08-14T23:49:42.288Z,executando
T-034,2026-08-15T00:07:00.282Z,resultado_entregue
T-034,2026-08-15T03:53:05.751Z,em_revisao
T-034,2026-08-16T13:31:23.087Z,em_conformidade
T-034,2026-08-17T00:51:01.194Z,concluida
T-035,2026-08-14T22:51:58.368Z,
T-035,2026-08-14T23:48:57.027Z,contexto_pendente
T-035,2026-08-14T23:58:03.686Z,montando_contexto
T-035,2026-08-14T23:58:34.685Z,contexto_pronto
T-035,2026-08-15T05:05:38.587Z,reivindicada
T-035,2026-08-15T05:12:02.159Z,executando
T-035,2026-08-15T05:12:12.533Z,resultado_entregue
T-035,2026-08-15T05:25:29.893Z,em_revisao
T-035,2026-08-15T05:32:59.072Z,em_conformidade
T-035,2026-08-15T05:52:46.128Z,concluida
T-036,2026-08-14T22:51:58.472Z,
T-036,2026-08-15T00:53:09.315Z,contexto_pendente
T-036,2026-08-15T00:53:09.424Z,montando_contexto
T-036,2026-08-15T03:55:21.975Z,contexto_pronto
T-036,2026-08-15T07:05:39.026Z,reivindicada
T-036,2026-08-15T07:06:50.407Z,executando
T-036,2026-08-15T07:09:58.732Z,resultado_entregue
T-036,2026-08-15T07:25:30.770Z,em_revisao
T-036,2026-08-15T07:34:18.767Z,em_conformidade
T-036,2026-08-15T07:54:30.416Z,concluida
T-037,2026-08-14T22:51:58.571Z,
T-037,2026-08-15T03:59:15.999Z,contexto_pendente
T-037,2026-08-15T03:59:16.109Z,montando_contexto
T-037,2026-08-15T04:01:29.646Z,contexto_pronto
T-037,2026-08-15T09:05:40.669Z,reivindicada
T-037,2026-08-15T09:07:35.268Z,executando
T-037,2026-08-15T09:12:21.566Z,resultado_entregue
T-037,2026-08-15T09:25:33.801Z,em_revisao
T-037,2026-08-15T09:38:05.879Z,em_conformidade
T-037,2026-08-15T11:53:11.007Z,concluida
T-038,2026-08-14T22:51:58.672Z,
T-038,2026-08-15T04:05:27.003Z,contexto_pendente
T-038,2026-08-15T04:05:27.109Z,montando_contexto
T-038,2026-08-15T04:07:12.177Z,contexto_pronto
T-038,2026-08-15T11:05:59.282Z,reivindicada
T-038,2026-08-15T11:08:53.480Z,executando
T-038,2026-08-15T11:17:57.188Z,resultado_entregue
T-038,2026-08-15T11:25:33.594Z,em_revisao
T-038,2026-08-15T21:54:27.191Z,cancelada
T-039,2026-08-14T22:51:58.785Z,
T-039,2026-08-15T04:08:49.330Z,contexto_pendente
T-039,2026-08-15T04:08:49.451Z,montando_contexto
T-039,2026-08-15T04:10:33.933Z,contexto_pronto
T-039,2026-08-15T13:05:44.782Z,reivindicada
T-039,2026-08-15T13:07:34.647Z,executando
T-039,2026-08-15T13:17:02.069Z,resultado_entregue
T-039,2026-08-15T13:25:34.993Z,em_revisao
T-039,2026-08-15T13:33:50.134Z,em_conformidade
T-039,2026-08-15T13:52:37.648Z,concluida
T-040,2026-08-14T22:51:58.899Z,
T-040,2026-08-15T04:11:20.497Z,contexto_pendente
T-040,2026-08-15T04:11:20.620Z,montando_contexto
T-040,2026-08-15T04:13:23.616Z,contexto_pronto
T-040,2026-08-15T15:05:46.377Z,reivindicada
T-040,2026-08-15T15:11:22.892Z,executando
T-040,2026-08-15T15:14:53.700Z,resultado_entregue
T-040,2026-08-15T15:25:34.881Z,em_revisao
T-040,2026-08-16T01:41:52.225Z,em_conformidade
T-040,2026-08-16T01:50:17.367Z,resultado_entregue
T-040,2026-08-16T13:27:24.652Z,em_revisao
T-040,2026-08-16T13:32:13.355Z,bloqueada
T-040,2026-08-19T12:10:00.155Z,contexto_pendente
T-040,2026-08-24T18:24:06.844Z,montando_contexto
T-040,2026-08-24T18:25:55.811Z,bloqueada
T-040,2026-08-25T04:00:31.389Z,contexto_pendente
T-040,2026-08-25T04:00:44.463Z,montando_contexto
T-040,2026-08-25T04:02:40.775Z,contexto_pronto
T-040,2026-08-25T21:42:44.586Z,reivindicada
T-040,2026-08-25T21:47:51.240Z,executando
T-040,2026-08-25T21:48:17.319Z,resultado_entregue
T-040,2026-08-26T04:33:06.651Z,em_revisao
T-040,2026-08-26T04:39:42.197Z,em_conformidade
T-041,2026-08-14T22:51:59.003Z,
T-041,2026-08-15T04:15:17.253Z,contexto_pendente
T-041,2026-08-15T04:15:17.363Z,montando_contexto
T-041,2026-08-15T04:17:28.858Z,contexto_pronto
T-041,2026-08-15T17:05:46.869Z,reivindicada
T-041,2026-08-15T17:07:33.637Z,executando
T-041,2026-08-15T17:17:46.394Z,resultado_entregue
T-041,2026-08-15T17:25:36.675Z,em_revisao
T-041,2026-08-15T17:38:53.910Z,em_conformidade
T-041,2026-08-15T17:55:31.333Z,concluida
T-042,2026-08-15T16:38:07.459Z,
T-042,2026-08-16T01:05:33.084Z,contexto_pendente
T-042,2026-08-16T01:13:18.617Z,montando_contexto
T-042,2026-08-16T01:13:55.281Z,contexto_pronto
T-042,2026-08-16T19:19:35.029Z,reivindicada
T-042,2026-08-16T19:27:09.422Z,executando
T-042,2026-08-16T19:27:16.793Z,resultado_entregue
T-042,2026-08-16T21:08:25.524Z,em_revisao
T-042,2026-08-16T21:18:23.365Z,em_conformidade
T-042,2026-08-17T00:42:12.535Z,concluida
T-043,2026-08-15T16:38:07.495Z,
T-043,2026-08-16T03:05:12.306Z,contexto_pendente
T-043,2026-08-16T03:09:07.824Z,montando_contexto
T-043,2026-08-16T03:19:19.560Z,contexto_pronto
T-043,2026-08-16T19:48:08.613Z,reivindicada
T-043,2026-08-16T20:07:59.483Z,executando
T-043,2026-08-16T20:08:08.428Z,resultado_entregue
T-043,2026-08-16T21:25:41.733Z,em_revisao
T-043,2026-08-16T21:40:55.604Z,em_conformidade
T-043,2026-08-17T00:47:21.194Z,concluida
T-044,2026-08-15T16:38:07.540Z,
T-044,2026-08-16T13:27:21.667Z,contexto_pendente
T-044,2026-08-16T13:38:39.832Z,montando_contexto
T-044,2026-08-16T13:47:34.435Z,contexto_pronto
T-044,2026-08-16T21:48:10.242Z,reivindicada
T-044,2026-08-16T22:00:29.970Z,executando
T-044,2026-08-16T22:00:37.433Z,resultado_entregue
T-044,2026-08-16T23:29:26.433Z,em_revisao
T-044,2026-08-16T23:43:05.975Z,em_conformidade
T-044,2026-08-17T00:48:43.522Z,concluida
T-045,2026-08-15T16:38:07.582Z,
T-045,2026-08-16T19:01:42.379Z,contexto_pendente
T-045,2026-08-16T19:07:26.994Z,montando_contexto
T-045,2026-08-16T19:11:38.509Z,contexto_pronto
T-045,2026-08-16T23:48:15.830Z,reivindicada
T-045,2026-08-16T23:59:18.092Z,executando
T-045,2026-08-16T23:59:29.702Z,resultado_entregue
T-045,2026-08-17T00:32:38.173Z,em_revisao
T-045,2026-08-17T01:06:35.143Z,em_conformidade
T-045,2026-08-17T01:28:13.955Z,resultado_entregue
T-045,2026-08-17T03:04:58.365Z,em_revisao
T-045,2026-08-17T03:07:11.098Z,bloqueada
T-045,2026-08-19T12:10:00.195Z,contexto_pendente
T-045,2026-08-20T03:48:52.596Z,montando_contexto
T-045,2026-08-20T04:15:13.285Z,contexto_pronto
T-045,2026-08-20T04:25:24.103Z,reivindicada
T-045,2026-08-20T04:33:39.769Z,executando
T-045,2026-08-20T04:33:49.290Z,resultado_entregue
T-045,2026-08-20T04:52:44.440Z,em_revisao
T-045,2026-08-20T04:54:27.337Z,em_conformidade
T-045,2026-08-25T03:54:05.021Z,concluida
T-046,2026-08-15T16:38:07.613Z,
T-046,2026-08-17T01:48:36.059Z,contexto_pendente
T-046,2026-08-19T01:25:12.478Z,montando_contexto
T-046,2026-08-19T01:32:50.980Z,contexto_pronto
T-046,2026-08-19T01:48:38.858Z,reivindicada
T-046,2026-08-19T01:56:01.431Z,executando
T-046,2026-08-19T01:56:09.621Z,resultado_entregue
T-046,2026-08-19T03:06:49.194Z,em_revisao
T-046,2026-08-19T03:15:03.491Z,em_conformidade
T-046,2026-08-19T13:28:02.747Z,resultado_entregue
T-046,2026-08-19T15:25:18.197Z,em_revisao
T-046,2026-08-19T15:31:18.771Z,bloqueada
T-046,2026-08-19T23:21:55.120Z,contexto_pendente
T-046,2026-08-20T05:25:27.320Z,montando_contexto
T-046,2026-08-20T05:33:35.528Z,contexto_pronto
T-046,2026-08-20T06:05:35.028Z,reivindicada
T-046,2026-08-20T06:09:35.129Z,executando
T-046,2026-08-20T06:09:48.086Z,resultado_entregue
T-046,2026-08-20T06:25:25.762Z,em_revisao
T-046,2026-08-20T06:58:30.795Z,em_conformidade
T-046,2026-08-24T16:42:11.146Z,concluida
T-047,2026-08-15T16:38:07.648Z,
T-047,2026-08-17T01:49:02.901Z,contexto_pendente
T-047,2026-08-17T01:51:18.365Z,montando_contexto
T-047,2026-08-17T01:55:26.790Z,bloqueada
T-047,2026-08-18T15:29:31.533Z,contexto_pendente
T-047,2026-08-19T23:48:51.025Z,montando_contexto
T-047,2026-08-19T23:54:16.515Z,contexto_pronto
T-047,2026-08-20T01:01:15.458Z,reivindicada
T-047,2026-08-20T01:10:13.169Z,executando
T-047,2026-08-20T01:10:22.820Z,resultado_entregue
T-047,2026-08-20T01:32:15.993Z,em_revisao
T-047,2026-08-20T01:39:44.756Z,em_conformidade
T-047,2026-08-20T01:52:50.166Z,concluida
T-048,2026-08-15T16:38:07.678Z,
T-048,2026-08-17T03:24:45.433Z,contexto_pendente
T-048,2026-08-17T03:27:06.576Z,montando_contexto
T-048,2026-08-17T21:53:47.599Z,bloqueada
T-048,2026-08-18T15:29:31.650Z,contexto_pendente
T-048,2026-08-20T01:01:55.815Z,montando_contexto
T-048,2026-08-25T03:59:53.035Z,contexto_pronto
T-048,2026-08-25T10:05:13.011Z,reivindicada
T-048,2026-08-25T10:15:47.381Z,executando
T-048,2026-08-25T10:15:57.682Z,resultado_entregue
T-048,2026-08-25T10:30:57.310Z,em_revisao
T-048,2026-08-25T11:25:50.178Z,em_conformidade
T-048,2026-08-25T17:51:47.738Z,devolvida
T-048,2026-08-25T18:05:19.067Z,reivindicada
T-048,2026-08-25T18:09:36.484Z,executando
T-048,2026-08-25T18:09:51.994Z,resultado_entregue
T-048,2026-08-25T18:25:08.058Z,em_revisao
T-048,2026-08-25T18:31:06.002Z,em_conformidade
T-048,2026-08-25T18:50:41.660Z,concluida
T-049,2026-08-15T16:38:07.710Z,
T-049,2026-08-17T21:50:47.403Z,contexto_pendente
T-049,2026-08-19T03:49:23.459Z,montando_contexto
T-049,2026-08-19T04:03:19.005Z,contexto_pronto
T-049,2026-08-19T11:39:09.517Z,reivindicada
T-049,2026-08-19T11:49:00.781Z,executando
T-049,2026-08-19T11:49:08.658Z,resultado_entregue
T-049,2026-08-19T12:05:15.286Z,em_revisao
T-049,2026-08-19T12:13:22.382Z,bloqueada
T-049,2026-08-21T03:13:16.941Z,contexto_pendente
T-049,2026-08-25T03:28:27.909Z,montando_contexto
T-049,2026-08-25T03:29:28.697Z,contexto_pronto
T-049,2026-08-25T09:25:02.199Z,reivindicada
T-049,2026-08-25T09:29:34.638Z,bloqueada
T-050,2026-08-15T16:40:11.655Z,
T-050,2026-08-15T21:05:11.837Z,contexto_pendente
T-050,2026-08-15T21:22:28.934Z,montando_contexto
T-050,2026-08-15T21:22:59.627Z,contexto_pronto
T-050,2026-08-16T13:49:07.217Z,reivindicada
T-050,2026-08-16T14:02:49.078Z,executando
T-050,2026-08-16T14:03:00.556Z,resultado_entregue
T-050,2026-08-16T15:08:26.111Z,em_revisao
T-050,2026-08-16T15:21:25.843Z,em_conformidade
T-050,2026-08-16T19:17:01.955Z,resultado_entregue
T-050,2026-08-16T19:24:42.206Z,em_revisao
T-050,2026-08-16T19:27:08.111Z,bloqueada
T-050,2026-08-19T12:10:00.231Z,contexto_pendente
T-050,2026-08-20T01:02:27.589Z,montando_contexto
T-050,2026-08-20T01:08:13.661Z,bloqueada
T-050,2026-08-21T18:18:50.540Z,contexto_pendente
T-050,2026-08-25T03:37:39.456Z,montando_contexto
T-050,2026-08-25T03:40:08.552Z,contexto_pronto
T-050,2026-08-25T05:24:59.838Z,reivindicada
T-050,2026-08-25T05:33:46.059Z,executando
T-050,2026-08-25T05:33:53.445Z,resultado_entregue
T-050,2026-08-25T05:48:28.334Z,em_revisao
T-050,2026-08-25T06:17:02.581Z,em_conformidade
T-051,2026-08-15T21:54:11.831Z,
T-051,2026-08-18T07:25:01.749Z,contexto_pendente
T-051,2026-08-18T07:37:45.278Z,montando_contexto
T-051,2026-08-18T07:40:15.987Z,contexto_pronto
T-051,2026-08-18T07:48:29.074Z,reivindicada
T-051,2026-08-18T07:50:15.902Z,executando
T-051,2026-08-18T07:57:34.385Z,resultado_entregue
T-051,2026-08-18T09:05:11.150Z,em_revisao
T-051,2026-08-18T09:16:20.252Z,em_conformidade
T-051,2026-08-18T09:29:46.657Z,concluida
T-052,2026-08-16T13:35:58.566Z,
T-052,2026-08-17T22:39:27.595Z,contexto_pendente
T-052,2026-08-19T11:48:45.195Z,montando_contexto
T-052,2026-08-19T11:54:33.255Z,bloqueada
T-052,2026-08-19T12:09:11.644Z,contexto_pendente
T-052,2026-08-19T13:05:26.108Z,montando_contexto
T-052,2026-08-19T13:18:15.574Z,contexto_pronto
T-052,2026-08-19T13:48:46.596Z,reivindicada
T-052,2026-08-19T13:59:13.859Z,executando
T-052,2026-08-19T13:59:26.314Z,resultado_entregue
T-052,2026-08-19T15:06:25.313Z,em_revisao
T-052,2026-08-19T15:20:21.913Z,bloqueada
T-052,2026-08-21T03:13:43.701Z,contexto_pendente
T-052,2026-08-21T10:58:26.309Z,montando_contexto
T-052,2026-08-21T11:26:09.497Z,contexto_pronto
T-052,2026-08-21T12:25:29.848Z,reivindicada
T-052,2026-08-21T12:36:54.243Z,executando
T-052,2026-08-21T12:37:13.204Z,resultado_entregue
T-052,2026-08-21T12:57:14.826Z,em_revisao
T-052,2026-08-21T13:02:12.981Z,bloqueada
T-052,2026-08-25T04:03:30.148Z,contexto_pendente
T-052,2026-08-25T04:03:45.830Z,montando_contexto
T-052,2026-08-25T04:04:34.990Z,contexto_pronto
T-052,2026-08-25T07:05:10.957Z,reivindicada
T-052,2026-08-25T07:07:39.707Z,executando
T-052,2026-08-25T07:07:47.608Z,resultado_entregue
T-052,2026-08-25T07:25:02.583Z,em_revisao
T-052,2026-08-25T07:34:35.472Z,em_conformidade
T-052,2026-08-25T13:55:32.976Z,devolvida
T-052,2026-08-25T14:05:13.901Z,reivindicada
T-052,2026-08-25T14:11:26.982Z,executando
T-052,2026-08-25T14:11:51.825Z,resultado_entregue
T-052,2026-08-25T14:30:11.221Z,em_revisao
T-052,2026-08-25T14:31:01.498Z,em_conformidade
T-052,2026-08-25T16:52:30.522Z,concluida
T-053,2026-08-16T15:06:36.122Z,
T-053,2026-08-17T23:49:03.967Z,contexto_pendente
T-053,2026-08-20T03:15:03.762Z,montando_contexto
T-053,2026-08-20T03:33:34.655Z,contexto_pronto
T-053,2026-08-20T03:34:15.480Z,reivindicada
T-053,2026-08-20T04:18:35.817Z,executando
T-053,2026-08-20T04:18:52.014Z,resultado_entregue
T-053,2026-08-20T04:29:35.949Z,em_revisao
T-053,2026-08-20T05:07:23.123Z,em_conformidade
T-053,2026-08-25T03:54:43.345Z,devolvida
T-053,2026-08-25T04:24:59.811Z,reivindicada
T-053,2026-08-25T04:30:09.931Z,executando
T-053,2026-08-25T04:30:24.241Z,resultado_entregue
T-053,2026-08-25T04:50:27.417Z,em_revisao
T-053,2026-08-25T04:50:52.931Z,em_conformidade
T-054,2026-08-16T19:32:14.013Z,
T-054,2026-08-17T22:39:51.457Z,contexto_pendente
T-054,2026-08-17T22:48:14.420Z,montando_contexto
T-054,2026-08-17T22:54:50.573Z,contexto_pronto
T-054,2026-08-17T23:05:54.416Z,reivindicada
T-054,2026-08-18T01:07:09.704Z,executando
T-054,2026-08-18T01:33:20.958Z,resultado_entregue
T-054,2026-08-18T01:58:50.907Z,em_revisao
T-054,2026-08-18T03:27:18.437Z,em_conformidade
T-054,2026-08-18T05:29:34.147Z,concluida
T-055,2026-08-16T19:32:14.045Z,
T-055,2026-08-18T21:25:35.885Z,contexto_pendente
T-055,2026-08-18T21:26:58.468Z,montando_contexto
T-055,2026-08-18T21:33:47.771Z,contexto_pronto
T-055,2026-08-18T21:49:04.109Z,reivindicada
T-055,2026-08-18T21:59:51.071Z,executando
T-055,2026-08-18T21:59:59.106Z,resultado_entregue
T-055,2026-08-18T22:20:59.870Z,em_revisao
T-055,2026-08-18T23:08:55.284Z,bloqueada
T-055,2026-08-19T12:10:00.265Z,contexto_pendente
T-055,2026-08-25T03:41:13.193Z,montando_contexto
T-055,2026-08-25T03:42:14.326Z,contexto_pronto
T-055,2026-08-25T22:25:09.134Z,reivindicada
T-055,2026-08-25T22:40:56.284Z,executando
T-055,2026-08-25T22:41:19.070Z,resultado_entregue
T-055,2026-08-26T04:05:27.130Z,em_revisao
T-055,2026-08-26T05:13:11.506Z,em_conformidade
T-056,2026-08-16T21:25:36.162Z,
T-056,2026-08-17T23:49:36.093Z,contexto_pendente
T-056,2026-08-17T23:55:25.772Z,montando_contexto
T-056,2026-08-18T00:04:09.919Z,contexto_pronto
T-056,2026-08-18T01:25:37.330Z,reivindicada
T-056,2026-08-18T01:33:45.518Z,executando
T-056,2026-08-18T01:33:53.193Z,resultado_entregue
T-056,2026-08-18T03:07:46.677Z,em_revisao
T-056,2026-08-18T03:17:56.701Z,em_conformidade
T-056,2026-08-18T03:52:57.121Z,resultado_entregue
T-056,2026-08-18T05:05:10.063Z,em_revisao
T-056,2026-08-18T05:06:28.706Z,em_conformidade
T-056,2026-08-18T05:55:19.836Z,resultado_entregue
T-056,2026-08-18T05:55:36.515Z,bloqueada
T-056,2026-08-19T12:10:00.299Z,contexto_pendente
T-056,2026-08-24T19:40:48.765Z,montando_contexto
T-056,2026-08-24T19:54:23.675Z,contexto_pronto
T-056,2026-08-24T19:55:09.745Z,reivindicada
T-056,2026-08-24T19:56:00.949Z,executando
T-056,2026-08-24T19:57:56.371Z,resultado_entregue
T-056,2026-08-24T19:58:29.331Z,em_revisao
T-056,2026-08-24T19:59:54.241Z,em_conformidade
T-056,2026-08-24T20:01:43.233Z,concluida
T-057,2026-08-17T00:19:34.417Z,
T-057,2026-08-17T23:25:39.397Z,contexto_pendente
T-057,2026-08-17T23:28:36.657Z,montando_contexto
T-057,2026-08-17T23:31:33.323Z,bloqueada
T-057,2026-08-18T15:29:31.377Z,contexto_pendente
T-057,2026-08-19T15:48:45.371Z,montando_contexto
T-057,2026-08-19T15:52:26.963Z,contexto_pronto
T-057,2026-08-19T17:05:50.422Z,reivindicada
T-057,2026-08-19T17:15:05.213Z,executando
T-057,2026-08-19T17:15:30.719Z,resultado_entregue
T-057,2026-08-19T17:30:38.284Z,em_revisao
T-057,2026-08-19T17:37:33.859Z,em_conformidade
T-057,2026-08-19T17:54:26.609Z,concluida
T-058,2026-08-17T00:26:15.375Z,
T-058,2026-08-18T07:05:10.135Z,contexto_pendente
T-058,2026-08-18T07:10:50.247Z,montando_contexto
T-058,2026-08-18T07:12:01.918Z,bloqueada
T-058,2026-08-19T12:10:29.650Z,cancelada
T-059,2026-08-18T01:58:30.162Z,
T-059,2026-08-18T09:48:33.687Z,contexto_pendente
T-059,2026-08-20T08:49:29.211Z,montando_contexto
T-059,2026-08-20T09:06:31.339Z,contexto_pronto
T-059,2026-08-20T11:25:28.444Z,reivindicada
T-059,2026-08-20T11:37:50.911Z,executando
T-059,2026-08-20T11:38:10.592Z,resultado_entregue
T-059,2026-08-20T12:00:44.781Z,em_revisao
T-059,2026-08-20T12:06:39.113Z,em_conformidade
T-059,2026-08-24T16:49:19.811Z,devolvida
T-059,2026-08-24T16:49:58.231Z,reivindicada
T-059,2026-08-24T16:52:13.711Z,executando
T-059,2026-08-24T16:54:11.138Z,resultado_entregue
T-059,2026-08-24T16:54:48.074Z,em_revisao
T-059,2026-08-24T16:55:34.361Z,em_conformidade
T-059,2026-08-25T03:55:39.954Z,devolvida
T-059,2026-08-25T04:48:26.966Z,reivindicada
T-059,2026-08-25T06:28:19.007Z,executando
T-059,2026-08-25T06:28:32.485Z,resultado_entregue
T-059,2026-08-25T06:48:28.563Z,em_revisao
T-059,2026-08-25T06:51:46.194Z,em_conformidade
T-060,2026-08-18T01:58:30.189Z,
T-060,2026-08-18T09:48:58.461Z,contexto_pendente
T-060,2026-08-18T09:58:54.202Z,montando_contexto
T-060,2026-08-18T10:00:04.617Z,contexto_pronto
T-060,2026-08-18T11:05:10.167Z,reivindicada
T-060,2026-08-18T11:14:57.018Z,executando
T-060,2026-08-18T11:15:07.420Z,resultado_entregue
T-060,2026-08-18T11:29:47.405Z,em_revisao
T-060,2026-08-18T11:39:09.717Z,em_conformidade
T-060,2026-08-18T11:51:54.654Z,concluida
T-061,2026-08-18T03:06:38.106Z,
T-061,2026-08-18T13:05:15.168Z,contexto_pendente
T-061,2026-08-20T14:48:58.828Z,montando_contexto
T-061,2026-08-20T14:57:17.102Z,contexto_pronto
T-061,2026-08-20T16:05:40.274Z,reivindicada
T-061,2026-08-20T18:23:02.907Z,executando
T-061,2026-08-20T18:23:15.808Z,resultado_entregue
T-061,2026-08-20T18:36:19.106Z,em_revisao
T-061,2026-08-20T18:52:12.924Z,em_conformidade
T-061,2026-08-24T17:03:43.176Z,falhou
T-062,2026-08-18T11:29:35.344Z,
T-062,2026-08-18T13:05:52.431Z,contexto_pendente
T-062,2026-08-18T13:09:25.622Z,montando_contexto
T-062,2026-08-18T13:13:38.410Z,contexto_pronto
T-062,2026-08-18T13:25:06.553Z,reivindicada
T-062,2026-08-18T13:33:45.753Z,executando
T-062,2026-08-18T13:33:53.806Z,resultado_entregue
T-062,2026-08-18T13:50:37.159Z,em_revisao
T-062,2026-08-18T14:01:24.482Z,em_conformidade
T-062,2026-08-18T15:08:53.785Z,resultado_entregue
T-062,2026-08-18T15:15:08.293Z,em_revisao
T-062,2026-08-18T15:21:23.886Z,bloqueada
T-062,2026-08-19T12:10:00.335Z,contexto_pendente
T-062,2026-08-24T20:02:43.693Z,montando_contexto
T-062,2026-08-24T20:06:35.746Z,contexto_pronto
T-062,2026-08-24T20:07:08.548Z,reivindicada
T-062,2026-08-24T20:08:05.271Z,executando
T-062,2026-08-24T20:10:00.889Z,resultado_entregue
T-062,2026-08-24T20:10:32.750Z,em_revisao
T-062,2026-08-24T20:11:34.755Z,em_conformidade
T-062,2026-08-24T20:14:03.539Z,concluida
T-063,2026-08-18T11:29:35.365Z,
T-063,2026-08-18T15:25:06.434Z,contexto_pendente
T-063,2026-08-18T15:32:45.424Z,montando_contexto
T-063,2026-08-18T15:38:41.976Z,contexto_pronto
T-063,2026-08-18T15:48:39.987Z,reivindicada
T-063,2026-08-18T18:24:11.519Z,executando
T-063,2026-08-18T18:24:19.644Z,resultado_entregue
T-063,2026-08-18T19:10:31.354Z,em_revisao
T-063,2026-08-18T19:17:48.255Z,em_conformidade
T-063,2026-08-18T19:32:21.063Z,concluida
T-064,2026-08-18T13:50:32.339Z,
T-064,2026-08-18T19:49:05.659Z,contexto_pendente
T-064,2026-08-20T16:49:21.592Z,montando_contexto
T-064,2026-08-20T17:04:09.138Z,contexto_pronto
T-064,2026-08-20T17:05:39.227Z,reivindicada
T-064,2026-08-20T17:18:04.978Z,executando
T-064,2026-08-20T17:18:14.637Z,resultado_entregue
T-064,2026-08-20T17:37:46.548Z,em_revisao
T-064,2026-08-20T17:50:10.362Z,em_conformidade
T-064,2026-08-24T16:58:09.537Z,devolvida
T-064,2026-08-24T16:58:51.319Z,reivindicada
T-064,2026-08-24T16:59:14.882Z,executando
T-064,2026-08-24T17:00:02.858Z,resultado_entregue
T-064,2026-08-24T17:00:42.297Z,em_revisao
T-064,2026-08-24T17:01:41.984Z,em_conformidade
T-064,2026-08-24T17:40:54.254Z,concluida
T-065,2026-08-18T19:07:01.455Z,
T-065,2026-08-18T19:49:35.655Z,contexto_pendente
T-065,2026-08-18T19:56:59.231Z,montando_contexto
T-065,2026-08-18T20:09:52.427Z,contexto_pronto
T-065,2026-08-18T21:05:45.051Z,reivindicada
T-065,2026-08-18T21:52:30.368Z,executando
T-065,2026-08-18T21:52:37.960Z,resultado_entregue
T-065,2026-08-18T22:53:01.748Z,em_revisao
T-065,2026-08-18T23:00:49.328Z,em_conformidade
T-065,2026-08-19T00:02:34.291Z,concluida
T-066,2026-08-18T22:20:29.352Z,
T-066,2026-08-18T23:25:40.584Z,contexto_pendente
T-066,2026-08-20T22:06:19.606Z,montando_contexto
T-066,2026-08-20T22:24:52.547Z,contexto_pronto
T-066,2026-08-20T22:38:05.731Z,reivindicada
T-066,2026-08-20T22:46:55.450Z,executando
T-066,2026-08-20T22:53:26.772Z,resultado_entregue
T-066,2026-08-20T23:14:40.053Z,em_revisao
T-066,2026-08-21T00:52:11.028Z,bloqueada
T-066,2026-08-21T03:13:43.869Z,contexto_pendente
T-066,2026-08-25T03:35:14.379Z,montando_contexto
T-066,2026-08-25T03:36:14.306Z,contexto_pronto
T-066,2026-08-25T15:05:14.733Z,reivindicada
T-066,2026-08-25T15:16:42.149Z,executando
T-066,2026-08-25T15:16:51.077Z,resultado_entregue
T-066,2026-08-25T15:25:06.559Z,em_revisao
T-066,2026-08-25T15:32:24.670Z,bloqueada
T-067,2026-08-18T22:50:18.243Z,
T-067,2026-08-18T23:26:04.436Z,contexto_pendente
T-067,2026-08-18T23:29:46.318Z,montando_contexto
T-067,2026-08-18T23:39:33.873Z,contexto_pronto
T-067,2026-08-19T01:05:36.978Z,reivindicada
T-067,2026-08-19T03:08:14.832Z,executando
T-067,2026-08-19T03:08:24.054Z,resultado_entregue
T-067,2026-08-19T03:28:44.400Z,em_revisao
T-067,2026-08-19T03:41:56.624Z,bloqueada
T-067,2026-08-19T12:10:00.379Z,contexto_pendente
T-067,2026-08-24T20:14:52.277Z,montando_contexto
T-067,2026-08-24T20:16:35.142Z,contexto_pronto
T-067,2026-08-24T20:17:08.333Z,reivindicada
T-067,2026-08-24T20:19:12.183Z,executando
T-067,2026-08-24T20:20:25.269Z,resultado_entregue
T-067,2026-08-24T20:20:58.395Z,em_revisao
T-067,2026-08-24T20:24:49.036Z,bloqueada
T-067,2026-08-24T20:55:20.236Z,contexto_pendente
T-067,2026-08-24T20:56:22.768Z,montando_contexto
T-067,2026-08-24T20:57:52.938Z,contexto_pronto
T-067,2026-08-24T20:59:19.983Z,reivindicada
T-067,2026-08-24T20:59:27.119Z,executando
T-067,2026-08-24T21:00:35.262Z,resultado_entregue
T-067,2026-08-24T21:03:12.454Z,em_revisao
T-067,2026-08-24T21:04:20.891Z,em_conformidade
T-067,2026-08-24T21:08:54.273Z,concluida
T-068,2026-08-19T03:26:38.600Z,
T-068,2026-08-19T03:48:40.337Z,contexto_pendente
T-068,2026-08-21T14:25:58.868Z,montando_contexto
T-068,2026-08-21T14:51:23.789Z,contexto_pronto
T-068,2026-08-21T18:05:43.103Z,reivindicada
T-068,2026-08-21T22:08:12.601Z,executando
T-068,2026-08-21T22:08:23.125Z,resultado_entregue
T-068,2026-08-21T22:35:42.340Z,em_revisao
T-068,2026-08-21T22:49:56.118Z,em_conformidade
T-068,2026-08-24T17:25:54.569Z,devolvida
T-068,2026-08-24T17:26:37.161Z,reivindicada
T-068,2026-08-24T17:27:13.002Z,executando
T-068,2026-08-24T17:27:13.891Z,resultado_entregue
T-068,2026-08-24T17:27:50.236Z,em_revisao
T-068,2026-08-24T17:28:16.953Z,em_conformidade
T-068,2026-08-24T17:35:10.754Z,devolvida
T-068,2026-08-24T17:36:00.416Z,reivindicada
T-068,2026-08-24T17:36:48.169Z,executando
T-068,2026-08-24T17:36:48.969Z,resultado_entregue
T-068,2026-08-24T17:37:22.496Z,em_revisao
T-068,2026-08-24T17:38:06.869Z,em_conformidade
T-068,2026-08-25T03:56:00.444Z,concluida
T-069,2026-08-19T17:29:57.774Z,
T-069,2026-08-19T19:05:28.227Z,contexto_pendente
T-069,2026-08-19T19:07:36.000Z,montando_contexto
T-069,2026-08-19T19:15:51.790Z,contexto_pronto
T-069,2026-08-19T19:25:23.026Z,reivindicada
T-069,2026-08-19T19:38:29.046Z,executando
T-069,2026-08-19T19:38:39.145Z,resultado_entregue
T-069,2026-08-19T19:57:20.504Z,em_revisao
T-069,2026-08-19T21:07:36.674Z,em_conformidade
T-069,2026-08-19T23:16:24.653Z,concluida
T-070,2026-08-19T17:29:57.787Z,
T-070,2026-08-19T21:25:19.330Z,contexto_pendente
T-070,2026-08-19T21:31:14.453Z,montando_contexto
T-070,2026-08-19T21:31:46.816Z,contexto_pronto
T-070,2026-08-19T21:48:48.286Z,reivindicada
T-070,2026-08-19T22:03:04.134Z,executando
T-070,2026-08-19T22:03:10.454Z,resultado_entregue
T-070,2026-08-19T22:56:13.275Z,em_revisao
T-070,2026-08-19T23:09:04.852Z,em_conformidade
T-070,2026-08-19T23:32:03.206Z,concluida
T-071,2026-08-19T22:55:14.036Z,
T-071,2026-08-19T23:21:11.625Z,contexto_pendente
T-071,2026-08-24T20:24:59.630Z,montando_contexto
T-071,2026-08-24T20:36:13.514Z,contexto_pronto
T-071,2026-08-24T20:48:25.805Z,reivindicada
T-071,2026-08-24T20:51:29.047Z,executando
T-071,2026-08-24T20:55:32.913Z,resultado_entregue
T-071,2026-08-24T21:27:13.787Z,em_revisao
T-071,2026-08-24T21:35:09.035Z,falhou
T-072,2026-08-20T01:32:09.409Z,
T-072,2026-08-20T02:05:35.280Z,contexto_pendente
T-072,2026-08-24T21:48:27.242Z,montando_contexto
T-072,2026-08-24T21:55:31.847Z,contexto_pronto
T-072,2026-08-24T22:05:07.877Z,reivindicada
T-072,2026-08-24T22:22:13.320Z,executando
T-072,2026-08-24T22:22:23.421Z,resultado_entregue
T-072,2026-08-24T22:53:33.989Z,em_revisao
T-072,2026-08-25T00:27:41.965Z,bloqueada
T-072,2026-08-25T04:06:01.346Z,contexto_pendente
T-072,2026-08-25T04:06:22.141Z,montando_contexto
T-072,2026-08-25T04:08:27.367Z,contexto_pronto
T-072,2026-08-25T17:07:03.305Z,reivindicada
T-072,2026-08-25T17:11:57.231Z,bloqueada
T-073,2026-08-20T01:32:09.458Z,
T-073,2026-08-20T02:06:12.217Z,contexto_pendente
T-073,2026-08-20T02:08:04.950Z,montando_contexto
T-073,2026-08-20T02:20:27.227Z,contexto_pronto
T-073,2026-08-20T02:25:26.252Z,reivindicada
T-073,2026-08-20T02:38:00.305Z,executando
T-073,2026-08-20T02:38:10.295Z,resultado_entregue
T-073,2026-08-20T02:55:46.649Z,em_revisao
T-073,2026-08-20T03:07:59.273Z,em_conformidade
T-073,2026-08-24T16:33:28.637Z,concluida
T-074,2026-08-20T04:25:47.996Z,
T-074,2026-08-20T04:43:10.282Z,contexto_pendente
T-074,2026-08-25T01:05:07.144Z,montando_contexto
T-074,2026-08-25T01:10:58.254Z,bloqueada
T-074,2026-08-25T04:09:01.402Z,contexto_pendente
T-074,2026-08-25T04:09:01.504Z,montando_contexto
T-074,2026-08-25T04:09:01.600Z,bloqueada
T-074,2026-08-25T16:34:17.676Z,contexto_pendente
T-074,2026-08-25T22:05:18.350Z,montando_contexto
T-074,2026-08-25T22:10:03.883Z,bloqueada
T-074,2026-08-25T22:33:00.322Z,contexto_pendente
T-074,2026-08-26T13:05:47.556Z,montando_contexto
T-074,2026-08-26T13:14:12.908Z,contexto_pronto
T-074,2026-08-26T13:14:22.173Z,reivindicada
T-074,2026-08-26T13:26:52.503Z,executando
T-074,2026-08-26T13:27:06.310Z,resultado_entregue
T-074,2026-08-26T13:53:38.640Z,em_revisao
T-075,2026-08-20T04:25:48.019Z,
T-075,2026-08-20T04:43:34.718Z,contexto_pendente
T-075,2026-08-20T04:52:45.237Z,montando_contexto
T-075,2026-08-20T05:02:12.985Z,contexto_pronto
T-075,2026-08-20T07:05:33.359Z,reivindicada
T-075,2026-08-20T07:15:55.297Z,executando
T-075,2026-08-20T07:16:08.603Z,resultado_entregue
T-075,2026-08-20T07:33:18.071Z,em_revisao
T-075,2026-08-20T07:40:25.036Z,em_conformidade
T-075,2026-08-20T07:55:30.640Z,concluida
T-076,2026-08-20T07:31:29.631Z,
T-076,2026-08-20T08:05:35.712Z,contexto_pendente
T-076,2026-08-20T08:11:44.603Z,montando_contexto
T-076,2026-08-20T08:19:33.420Z,contexto_pronto
T-076,2026-08-20T08:25:26.600Z,reivindicada
T-076,2026-08-20T09:32:04.721Z,executando
T-076,2026-08-20T09:36:14.318Z,resultado_entregue
T-076,2026-08-20T09:55:58.731Z,em_revisao
T-076,2026-08-20T10:08:10.409Z,bloqueada
T-076,2026-08-21T03:12:58.494Z,contexto_pendente
T-076,2026-08-25T03:27:54.580Z,montando_contexto
T-076,2026-08-25T03:27:54.685Z,bloqueada
T-076,2026-08-25T16:34:17.859Z,contexto_pendente
T-076,2026-08-26T02:25:45.796Z,montando_contexto
T-076,2026-08-26T02:35:41.021Z,bloqueada
T-077,2026-08-20T07:31:29.653Z,
T-077,2026-08-20T08:25:55.577Z,contexto_pendente
T-077,2026-08-20T08:32:01.221Z,montando_contexto
T-077,2026-08-20T08:42:35.531Z,contexto_pronto
T-077,2026-08-20T08:48:55.094Z,reivindicada
T-077,2026-08-20T10:42:37.646Z,executando
T-077,2026-08-20T10:42:46.904Z,resultado_entregue
T-077,2026-08-20T11:01:16.713Z,em_revisao
T-077,2026-08-20T11:07:27.303Z,em_conformidade
T-077,2026-08-25T03:55:05.158Z,devolvida
T-077,2026-08-25T05:05:09.200Z,reivindicada
T-077,2026-08-25T05:11:31.069Z,bloqueada
T-078,2026-08-20T10:56:22.866Z,
T-078,2026-08-20T12:25:30.184Z,contexto_pendente
T-078,2026-08-25T03:05:32.252Z,montando_contexto
T-078,2026-08-25T03:20:28.610Z,contexto_pronto
T-078,2026-08-25T03:27:31.566Z,bloqueada
T-078,2026-08-25T16:34:18.009Z,contexto_pendente
T-078,2026-08-25T22:48:40.727Z,montando_contexto
T-079,2026-08-20T11:57:28.050Z,
T-079,2026-08-20T12:25:50.618Z,contexto_pendente
T-079,2026-08-20T12:29:47.279Z,montando_contexto
T-079,2026-08-20T12:40:07.178Z,contexto_pronto
T-079,2026-08-20T12:48:55.859Z,reivindicada
T-079,2026-08-20T14:02:31.525Z,executando
T-079,2026-08-20T14:02:43.177Z,resultado_entregue
T-079,2026-08-20T14:09:39.093Z,em_revisao
T-079,2026-08-20T14:20:22.641Z,em_conformidade
T-079,2026-08-20T14:31:12.731Z,concluida
T-080,2026-08-20T11:57:28.081Z,
T-080,2026-08-20T12:49:30.107Z,contexto_pendente
T-080,2026-08-20T12:59:57.791Z,montando_contexto
T-080,2026-08-20T13:06:46.274Z,contexto_pronto
T-080,2026-08-20T15:05:40.062Z,reivindicada
T-080,2026-08-20T15:21:44.216Z,executando
T-080,2026-08-20T15:21:57.242Z,resultado_entregue
T-080,2026-08-20T15:28:25.079Z,em_revisao
T-080,2026-08-20T15:51:13.392Z,bloqueada
T-080,2026-08-21T03:13:17.080Z,contexto_pendente
T-080,2026-08-25T03:31:26.816Z,montando_contexto
T-080,2026-08-25T03:33:13.064Z,contexto_pronto
T-080,2026-08-25T12:25:03.820Z,reivindicada
T-080,2026-08-25T12:28:45.605Z,executando
T-080,2026-08-25T12:28:56.870Z,resultado_entregue
T-080,2026-08-25T12:48:33.330Z,em_revisao
T-080,2026-08-25T12:58:40.528Z,bloqueada
T-081,2026-08-20T15:27:01.654Z,
T-081,2026-08-20T16:06:29.275Z,contexto_pendente
T-081,2026-08-20T16:09:05.313Z,montando_contexto
T-081,2026-08-20T16:19:50.786Z,contexto_pronto
T-081,2026-08-20T16:25:30.793Z,reivindicada
T-081,2026-08-25T03:57:25.177Z,bloqueada
T-081,2026-08-25T16:34:18.202Z,contexto_pendente
T-081,2026-08-26T02:48:45.445Z,montando_contexto
T-081,2026-08-26T02:57:05.342Z,contexto_pronto
T-081,2026-08-26T02:57:45.950Z,reivindicada
T-081,2026-08-26T03:06:26.379Z,executando
T-081,2026-08-26T03:06:56.966Z,resultado_entregue
T-081,2026-08-26T03:26:37.374Z,em_revisao
T-081,2026-08-26T03:42:02.726Z,em_conformidade
T-081,2026-08-26T04:10:11.804Z,concluida
T-082,2026-08-20T15:27:01.683Z,
T-082,2026-08-20T16:26:01.099Z,contexto_pendente
T-082,2026-08-20T16:33:42.053Z,montando_contexto
T-082,2026-08-20T16:35:45.422Z,bloqueada
T-082,2026-08-25T04:10:47.365Z,contexto_pendente
T-082,2026-08-25T04:10:47.500Z,montando_contexto
T-082,2026-08-25T04:10:47.590Z,bloqueada
T-082,2026-08-25T16:34:18.400Z,contexto_pendente
T-082,2026-08-26T03:05:25.455Z,montando_contexto
T-082,2026-08-26T03:13:05.466Z,bloqueada
T-083,2026-08-20T17:37:25.834Z,
T-083,2026-08-20T19:25:55.699Z,contexto_pendente
T-083,2026-08-20T19:36:03.653Z,montando_contexto
T-083,2026-08-20T19:46:54.030Z,contexto_pronto
T-083,2026-08-20T19:49:02.062Z,reivindicada
T-083,2026-08-20T21:39:27.712Z,executando
T-083,2026-08-20T22:36:23.007Z,resultado_entregue
T-083,2026-08-20T22:56:14.761Z,em_revisao
T-083,2026-08-20T22:59:33.547Z,em_conformidade
T-083,2026-08-21T00:08:03.219Z,devolvida
T-083,2026-08-21T03:32:33.030Z,bloqueada
T-083,2026-08-25T04:13:07.209Z,contexto_pendente
T-083,2026-08-25T04:13:07.363Z,montando_contexto
T-083,2026-08-25T04:13:52.388Z,contexto_pronto
T-083,2026-08-25T04:14:11.020Z,bloqueada
T-083,2026-08-25T04:14:11.138Z,contexto_pendente
T-083,2026-08-25T04:14:11.280Z,montando_contexto
T-083,2026-08-25T04:14:37.631Z,contexto_pronto
T-083,2026-08-25T19:25:10.462Z,reivindicada
T-083,2026-08-25T20:26:56.196Z,executando
T-083,2026-08-25T20:31:30.022Z,resultado_entregue
T-083,2026-08-25T20:48:36.683Z,em_revisao
T-083,2026-08-25T20:51:34.356Z,em_conformidade
T-083,2026-08-25T21:08:53.073Z,concluida
T-084,2026-08-20T18:30:28.733Z,
T-084,2026-08-20T19:49:28.780Z,contexto_pendente
T-084,2026-08-20T19:57:55.832Z,montando_contexto
T-084,2026-08-20T20:23:02.265Z,contexto_pronto
T-084,2026-08-20T20:25:32.060Z,reivindicada
T-084,2026-08-20T20:42:02.409Z,executando
T-084,2026-08-20T20:42:13.219Z,resultado_entregue
T-084,2026-08-20T20:55:45.414Z,em_revisao
T-084,2026-08-20T21:07:16.103Z,em_conformidade
T-084,2026-08-24T17:05:25.377Z,devolvida
T-084,2026-08-24T17:05:56.482Z,reivindicada
T-084,2026-08-24T17:06:16.496Z,executando
T-084,2026-08-24T17:06:40.218Z,resultado_entregue
T-084,2026-08-24T17:07:08.045Z,em_revisao
T-084,2026-08-24T17:08:13.442Z,em_conformidade
T-084,2026-08-24T17:42:08.370Z,devolvida
T-084,2026-08-24T17:43:13.532Z,reivindicada
T-084,2026-08-24T17:43:53.622Z,executando
T-084,2026-08-24T17:45:02.442Z,resultado_entregue
T-084,2026-08-24T17:45:37.808Z,em_revisao
T-084,2026-08-24T17:46:24.319Z,em_conformidade
T-084,2026-08-24T17:55:57.290Z,devolvida
T-084,2026-08-24T17:56:38.840Z,reivindicada
T-084,2026-08-24T17:57:45.179Z,executando
T-084,2026-08-24T17:57:52.552Z,resultado_entregue
T-084,2026-08-24T17:58:30.294Z,em_revisao
T-084,2026-08-24T17:59:08.294Z,em_conformidade
T-084,2026-08-25T03:57:02.736Z,concluida
T-085,2026-08-20T20:55:34.020Z,
T-085,2026-08-20T21:49:14.969Z,contexto_pendente
T-085,2026-08-20T21:50:42.437Z,montando_contexto
T-085,2026-08-20T22:01:06.822Z,contexto_pronto
T-085,2026-08-20T22:05:42.623Z,reivindicada
T-085,2026-08-20T23:28:58.133Z,executando
T-085,2026-08-20T23:37:16.870Z,resultado_entregue
T-085,2026-08-20T23:54:30.827Z,em_revisao
T-085,2026-08-21T01:08:09.609Z,bloqueada
T-085,2026-08-21T03:13:17.299Z,contexto_pendente
T-085,2026-08-25T03:33:38.036Z,montando_contexto
T-085,2026-08-25T03:34:47.045Z,contexto_pronto
T-085,2026-08-25T13:05:14.397Z,reivindicada
T-085,2026-08-25T13:16:16.194Z,executando
T-085,2026-08-25T13:16:30.498Z,resultado_entregue
T-085,2026-08-25T13:52:14.268Z,em_revisao
T-085,2026-08-25T13:59:07.716Z,em_conformidade
T-086,2026-08-20T22:54:23.669Z,
T-086,2026-08-21T01:35:55.066Z,contexto_pendente
T-086,2026-08-25T03:13:21.995Z,montando_contexto
T-086,2026-08-25T03:16:46.030Z,contexto_pronto
T-086,2026-08-25T03:25:00.571Z,reivindicada
T-086,2026-08-25T03:41:38.565Z,executando
T-086,2026-08-25T03:41:48.797Z,resultado_entregue
T-086,2026-08-25T03:45:00.103Z,em_revisao
T-086,2026-08-25T03:52:29.623Z,em_conformidade
T-086,2026-08-25T05:51:14.946Z,devolvida
T-086,2026-08-25T06:25:01.357Z,reivindicada
T-086,2026-08-25T08:26:40.307Z,executando
T-086,2026-08-25T08:36:48.393Z,resultado_entregue
T-086,2026-08-25T09:08:34.143Z,em_revisao
T-086,2026-08-25T09:12:29.729Z,em_conformidade
T-086,2026-08-26T03:53:45.303Z,concluida
T-087,2026-08-20T23:10:13.178Z,
T-087,2026-08-21T01:36:22.086Z,contexto_pendente
T-087,2026-08-21T01:39:11.696Z,montando_contexto
T-087,2026-08-21T01:47:31.696Z,contexto_pronto
T-087,2026-08-21T01:49:03.480Z,reivindicada
T-087,2026-08-21T02:45:02.781Z,executando
T-087,2026-08-21T02:45:13.446Z,resultado_entregue
T-087,2026-08-21T03:15:56.281Z,em_revisao
T-087,2026-08-21T04:11:34.922Z,em_conformidade
T-087,2026-08-21T04:30:37.435Z,concluida
T-088,2026-08-20T23:52:48.609Z,
T-088,2026-08-21T02:05:43.898Z,contexto_pendente
T-088,2026-08-21T02:07:31.179Z,montando_contexto
T-088,2026-08-21T02:16:12.442Z,contexto_pronto
T-088,2026-08-21T02:46:08.456Z,reivindicada
T-088,2026-08-21T02:58:43.320Z,executando
T-088,2026-08-21T02:59:00.250Z,resultado_entregue
T-088,2026-08-21T04:09:45.264Z,em_revisao
T-088,2026-08-21T05:14:53.138Z,em_conformidade
T-088,2026-08-21T05:29:50.045Z,concluida
T-089,2026-08-21T03:11:30.826Z,
T-089,2026-08-21T03:49:11.113Z,contexto_pendente
T-089,2026-08-25T03:36:38.138Z,montando_contexto
T-089,2026-08-25T03:36:38.246Z,bloqueada
T-089,2026-08-25T16:34:18.622Z,contexto_pendente
T-089,2026-08-26T04:48:45.354Z,montando_contexto
T-089,2026-08-26T04:57:19.582Z,bloqueada
T-090,2026-08-21T03:11:30.855Z,
T-090,2026-08-21T03:49:38.841Z,contexto_pendente
T-090,2026-08-21T04:03:11.867Z,montando_contexto
T-090,2026-08-21T04:04:13.610Z,contexto_pronto
T-090,2026-08-21T10:58:26.311Z,reivindicada
T-090,2026-08-21T11:56:55.917Z,executando
T-090,2026-08-21T11:57:03.830Z,resultado_entregue
T-090,2026-08-21T12:14:32.150Z,em_revisao
T-090,2026-08-21T13:06:47.627Z,em_conformidade
T-090,2026-08-21T13:52:20.856Z,devolvida
T-090,2026-08-21T14:25:31.697Z,reivindicada
T-090,2026-08-21T16:19:25.681Z,executando
T-090,2026-08-21T16:19:47.597Z,resultado_entregue
T-090,2026-08-21T17:05:43.395Z,em_revisao
T-090,2026-08-21T17:08:47.114Z,em_conformidade
T-090,2026-08-21T17:52:51.206Z,concluida
T-091,2026-08-21T04:07:16.676Z,
T-091,2026-08-21T04:49:03.952Z,contexto_pendente
T-091,2026-08-21T04:51:11.665Z,montando_contexto
T-091,2026-08-21T04:58:37.060Z,contexto_pronto
T-091,2026-08-21T10:59:01.144Z,reivindicada
T-091,2026-08-21T11:15:06.866Z,executando
T-091,2026-08-21T11:15:17.296Z,resultado_entregue
T-091,2026-08-21T11:27:07.924Z,em_revisao
T-091,2026-08-21T11:50:10.990Z,em_conformidade
T-091,2026-08-24T17:09:27.685Z,concluida
T-092,2026-08-21T11:27:01.755Z,
T-092,2026-08-21T13:25:30.001Z,contexto_pendente
T-092,2026-08-25T03:37:01.685Z,montando_contexto
T-092,2026-08-25T03:37:01.833Z,bloqueada
T-092,2026-08-25T16:34:18.822Z,contexto_pendente
T-092,2026-08-26T05:25:16.946Z,montando_contexto
T-092,2026-08-26T05:37:21.940Z,contexto_pronto
T-092,2026-08-26T05:48:48.623Z,reivindicada
T-092,2026-08-26T07:30:55.121Z,executando
T-092,2026-08-26T07:31:12.292Z,resultado_entregue
T-092,2026-08-26T08:00:13.923Z,em_revisao
T-092,2026-08-26T08:17:06.543Z,em_conformidade
T-092,2026-08-26T08:53:46.203Z,bloqueada
T-093,2026-08-21T12:12:33.539Z,
T-093,2026-08-21T13:25:59.708Z,contexto_pendente
T-093,2026-08-21T13:28:21.025Z,montando_contexto
T-093,2026-08-21T13:39:56.973Z,contexto_pronto
T-093,2026-08-21T14:05:42.241Z,reivindicada
T-093,2026-08-21T16:20:15.959Z,executando
T-093,2026-08-21T16:20:24.914Z,resultado_entregue
T-093,2026-08-21T16:37:32.048Z,em_revisao
T-093,2026-08-21T16:50:19.242Z,em_conformidade
T-093,2026-08-24T17:10:47.865Z,devolvida
T-093,2026-08-24T17:11:22.648Z,reivindicada
T-093,2026-08-24T17:11:46.526Z,executando
T-093,2026-08-24T17:15:38.152Z,resultado_entregue
T-093,2026-08-24T17:16:13.487Z,em_revisao
T-093,2026-08-24T17:16:53.248Z,em_conformidade
T-093,2026-08-24T17:48:16.616Z,devolvida
T-093,2026-08-24T17:48:49.807Z,reivindicada
T-093,2026-08-24T17:50:48.338Z,executando
T-093,2026-08-24T17:50:55.845Z,resultado_entregue
T-093,2026-08-24T17:51:32.867Z,em_revisao
T-093,2026-08-24T17:52:01.111Z,em_conformidade
T-093,2026-08-25T03:56:27.457Z,concluida
T-094,2026-08-21T16:35:33.790Z,
T-094,2026-08-21T17:25:34.720Z,contexto_pendente
T-094,2026-08-21T17:28:22.516Z,montando_contexto
T-094,2026-08-21T17:42:33.481Z,contexto_pronto
T-094,2026-08-21T18:06:32.271Z,reivindicada
T-094,2026-08-21T18:13:39.592Z,executando
T-094,2026-08-21T18:25:02.194Z,resultado_entregue
T-094,2026-08-21T18:33:54.385Z,em_revisao
T-094,2026-08-21T21:29:18.463Z,bloqueada
T-094,2026-08-25T04:15:22.641Z,contexto_pendente
T-094,2026-08-25T04:15:22.728Z,montando_contexto
T-094,2026-08-25T04:15:58.036Z,contexto_pronto
T-094,2026-08-25T19:26:05.250Z,reivindicada
T-094,2026-08-25T21:28:07.234Z,executando
T-094,2026-08-25T21:32:30.007Z,resultado_entregue
T-094,2026-08-25T21:48:38.125Z,em_revisao
T-094,2026-08-25T21:51:01.976Z,em_conformidade
T-095,2026-08-21T18:18:19.837Z,
T-095,2026-08-21T21:49:23.759Z,contexto_pendente
T-095,2026-08-21T21:52:03.560Z,montando_contexto
T-095,2026-08-21T22:04:40.212Z,contexto_pronto
T-095,2026-08-21T22:05:44.242Z,reivindicada
T-095,2026-08-21T23:26:22.741Z,executando
T-095,2026-08-21T23:26:31.691Z,resultado_entregue
T-095,2026-08-22T00:02:47.414Z,em_revisao
T-095,2026-08-22T00:26:33.907Z,em_conformidade
T-095,2026-08-24T17:18:13.172Z,devolvida
T-095,2026-08-24T17:18:53.757Z,reivindicada
T-095,2026-08-24T17:20:31.595Z,executando
T-095,2026-08-24T17:20:32.385Z,resultado_entregue
T-095,2026-08-24T17:21:14.521Z,em_revisao
T-095,2026-08-24T17:21:49.494Z,em_conformidade
T-095,2026-08-24T17:24:41.527Z,concluida
T-096,2026-08-21T18:33:18.472Z,
T-096,2026-08-21T22:06:23.953Z,contexto_pendente
T-096,2026-08-21T22:13:27.419Z,montando_contexto
T-096,2026-08-21T22:30:53.379Z,contexto_pronto
T-096,2026-08-21T23:25:42.330Z,reivindicada
T-096,2026-08-24T21:51:58.970Z,executando
T-096,2026-08-24T21:52:08.157Z,resultado_entregue
T-096,2026-08-24T22:27:07.541Z,em_revisao
T-096,2026-08-24T23:25:59.087Z,em_conformidade
T-096,2026-08-24T23:55:09.863Z,concluida
T-097,2026-08-21T18:33:18.493Z,
T-097,2026-08-21T23:26:25.372Z,contexto_pendente
T-097,2026-08-21T23:33:49.342Z,montando_contexto
T-097,2026-08-21T23:46:01.246Z,contexto_pronto
T-097,2026-08-22T00:05:44.472Z,reivindicada
T-097,2026-08-22T00:27:39.666Z,executando
T-097,2026-08-22T00:27:46.386Z,resultado_entregue
T-097,2026-08-24T16:30:10.873Z,em_revisao
T-097,2026-08-24T16:33:49.623Z,em_conformidade
T-097,2026-08-24T17:30:48.378Z,devolvida
T-097,2026-08-24T17:31:24.483Z,reivindicada
T-097,2026-08-24T17:32:16.496Z,executando
T-097,2026-08-24T17:32:23.357Z,resultado_entregue
T-097,2026-08-24T17:33:00.607Z,em_revisao
T-097,2026-08-24T17:33:38.079Z,em_conformidade
T-097,2026-08-24T17:54:17.988Z,concluida
T-098,2026-08-21T18:37:46.168Z,
T-098,2026-08-24T17:59:40.847Z,contexto_pendente
T-098,2026-08-24T18:00:08.386Z,montando_contexto
T-098,2026-08-24T18:01:54.189Z,bloqueada
T-098,2026-08-25T04:16:12.353Z,cancelada
T-099,2026-08-21T18:37:46.192Z,
T-099,2026-08-24T18:02:34.762Z,contexto_pendente
T-099,2026-08-24T18:03:46.713Z,montando_contexto
T-099,2026-08-24T18:03:46.824Z,bloqueada
T-099,2026-08-25T04:16:24.130Z,cancelada
T-100,2026-08-21T22:33:39.785Z,
T-100,2026-08-24T18:04:18.404Z,contexto_pendente
T-100,2026-08-24T18:05:12.845Z,montando_contexto
T-100,2026-08-24T18:07:13.441Z,bloqueada
T-100,2026-08-25T04:16:41.164Z,contexto_pendente
T-100,2026-08-25T04:16:41.292Z,montando_contexto
T-100,2026-08-25T04:16:41.404Z,bloqueada
T-100,2026-08-25T16:34:18.945Z,contexto_pendente
T-100,2026-08-26T05:49:26.070Z,montando_contexto
T-100,2026-08-26T05:54:35.870Z,contexto_pronto
T-100,2026-08-26T06:05:28.513Z,reivindicada
T-100,2026-08-26T07:57:00.005Z,executando
T-100,2026-08-26T07:57:11.861Z,resultado_entregue
T-100,2026-08-26T08:34:18.602Z,em_revisao
T-100,2026-08-26T09:28:34.770Z,bloqueada
T-101,2026-08-22T00:01:23.801Z,
T-101,2026-08-24T18:07:49.980Z,contexto_pendente
T-101,2026-08-24T18:09:01.049Z,montando_contexto
T-101,2026-08-24T18:11:57.832Z,contexto_pronto
T-101,2026-08-24T18:12:37.453Z,reivindicada
T-101,2026-08-24T18:14:27.393Z,executando
T-101,2026-08-24T18:18:14.215Z,resultado_entregue
T-101,2026-08-24T18:18:58.375Z,em_revisao
T-101,2026-08-24T18:23:28.278Z,bloqueada
T-101,2026-08-25T04:17:33.888Z,contexto_pendente
T-101,2026-08-25T04:17:34.019Z,montando_contexto
T-101,2026-08-25T04:18:24.969Z,contexto_pronto
T-101,2026-08-25T19:26:13.249Z,reivindicada
T-101,2026-08-25T19:33:31.054Z,executando
T-101,2026-08-25T19:33:42.152Z,resultado_entregue
T-101,2026-08-25T19:48:35.805Z,em_revisao
T-101,2026-08-25T19:56:54.518Z,em_conformidade
T-101,2026-08-25T20:07:25.995Z,concluida
T-102,2026-08-24T19:18:40.407Z,
T-102,2026-08-24T19:19:09.277Z,contexto_pendente
T-102,2026-08-24T19:20:05.931Z,montando_contexto
T-102,2026-08-24T19:21:56.394Z,contexto_pronto
T-102,2026-08-24T19:22:37.302Z,reivindicada
T-102,2026-08-24T19:23:10.019Z,executando
T-102,2026-08-24T19:24:02.723Z,resultado_entregue
T-102,2026-08-24T19:24:39.841Z,em_revisao
T-102,2026-08-24T19:27:04.780Z,em_conformidade
T-102,2026-08-24T19:30:25.467Z,concluida
T-103,2026-08-24T19:35:42.194Z,
T-103,2026-08-24T19:35:59.879Z,contexto_pendente
T-103,2026-08-24T19:36:40.559Z,montando_contexto
T-103,2026-08-24T19:38:13.214Z,contexto_pronto
T-103,2026-08-24T19:39:00.634Z,reivindicada
T-103,2026-08-24T19:43:12.853Z,executando
T-103,2026-08-24T19:46:17.225Z,resultado_entregue
T-103,2026-08-24T19:46:54.491Z,em_revisao
T-103,2026-08-24T19:50:47.103Z,bloqueada
T-103,2026-08-24T20:54:46.660Z,contexto_pendente
T-103,2026-08-24T20:58:43.632Z,montando_contexto
T-103,2026-08-24T21:01:58.439Z,contexto_pronto
T-103,2026-08-24T21:04:47.446Z,reivindicada
T-103,2026-08-24T21:04:54.265Z,executando
T-103,2026-08-24T21:07:20.693Z,resultado_entregue
T-103,2026-08-24T21:10:21.000Z,em_revisao
T-103,2026-08-24T21:11:03.924Z,em_conformidade
T-103,2026-08-24T21:14:27.502Z,concluida
T-104,2026-08-24T22:26:10.509Z,
T-104,2026-08-24T23:05:06.661Z,contexto_pendente
T-104,2026-08-24T23:06:53.872Z,montando_contexto
T-104,2026-08-24T23:21:22.520Z,contexto_pronto
T-104,2026-08-25T00:48:25.610Z,reivindicada
T-104,2026-08-25T03:06:56.164Z,bloqueada
T-104,2026-08-25T04:18:58.017Z,contexto_pendente
T-104,2026-08-25T04:18:58.116Z,montando_contexto
T-104,2026-08-25T04:18:58.219Z,bloqueada
T-104,2026-08-25T16:34:19.115Z,contexto_pendente
T-104,2026-08-26T06:25:19.634Z,montando_contexto
T-104,2026-08-26T06:32:00.626Z,bloqueada
T-105,2026-08-24T22:53:08.604Z,
T-105,2026-08-25T00:05:06.958Z,contexto_pendente
T-105,2026-08-25T03:52:50.816Z,montando_contexto
T-105,2026-08-25T03:52:59.816Z,bloqueada
T-105,2026-08-25T16:34:19.270Z,contexto_pendente
T-105,2026-08-26T09:05:29.596Z,montando_contexto
T-105,2026-08-26T09:14:00.697Z,bloqueada
T-106,2026-08-24T22:53:08.629Z,
T-106,2026-08-25T00:05:34.811Z,contexto_pendente
T-106,2026-08-25T00:10:11.278Z,montando_contexto
T-106,2026-08-25T00:18:21.370Z,contexto_pronto
T-106,2026-08-25T01:24:58.264Z,reivindicada
T-106,2026-08-25T01:40:00.994Z,executando
T-106,2026-08-25T01:40:09.105Z,resultado_entregue
T-106,2026-08-25T02:11:30.725Z,em_revisao
T-106,2026-08-25T02:26:31.303Z,bloqueada
T-107,2026-08-25T02:11:12.134Z,
T-107,2026-08-25T03:05:10.866Z,contexto_pendente
T-107,2026-08-25T03:53:16.329Z,montando_contexto
T-107,2026-08-25T03:53:17.827Z,bloqueada
T-107,2026-08-25T16:34:19.439Z,contexto_pendente
T-107,2026-08-26T09:48:47.766Z,montando_contexto
T-107,2026-08-26T10:02:32.759Z,contexto_pronto
T-107,2026-08-26T10:03:24.981Z,reivindicada
T-107,2026-08-26T10:03:42.168Z,executando
T-107,2026-08-26T10:16:27.326Z,resultado_entregue
T-107,2026-08-26T10:27:43.659Z,em_revisao
T-107,2026-08-26T11:07:13.270Z,em_conformidade
T-108,2026-08-25T03:44:38.501Z,
T-108,2026-08-25T03:44:54.492Z,contexto_pendente
T-108,2026-08-25T03:44:54.567Z,montando_contexto
T-108,2026-08-25T03:44:54.652Z,bloqueada
T-108,2026-08-25T16:34:19.626Z,contexto_pendente
T-108,2026-08-26T10:05:31.959Z,montando_contexto
T-108,2026-08-26T10:07:49.133Z,bloqueada
T-109,2026-08-25T03:44:38.527Z,
T-109,2026-08-25T03:44:54.742Z,contexto_pendente
T-109,2026-08-25T03:44:54.826Z,montando_contexto
T-109,2026-08-25T03:44:54.898Z,bloqueada
T-109,2026-08-25T16:34:19.845Z,contexto_pendente
T-109,2026-08-26T12:25:54.744Z,montando_contexto
T-109,2026-08-26T12:30:03.738Z,bloqueada
T-110,2026-08-25T10:30:47.413Z,
T-110,2026-08-25T16:25:09.780Z,cancelada
T-111,2026-08-25T10:30:47.440Z,
T-111,2026-08-25T16:25:08.776Z,cancelada
T-112,2026-08-26T10:26:25.174Z,
T-112,2026-08-26T10:48:49.536Z,contexto_pendente
T-112,2026-08-26T10:49:55.245Z,montando_contexto
T-112,2026-08-26T10:54:46.571Z,bloqueada
T-113,2026-08-26T10:26:25.214Z,
T-113,2026-08-26T11:25:22.602Z,contexto_pendente
T-113,2026-08-26T11:28:00.952Z,montando_contexto
T-113,2026-08-26T11:40:41.518Z,contexto_pronto
T-113,2026-08-26T11:41:41.092Z,reivindicada
T-113,2026-08-26T11:41:47.701Z,executando
T-113,2026-08-26T11:53:05.339Z,resultado_entregue
T-113,2026-08-26T12:15:51.092Z,em_revisao
T-113,2026-08-26T12:51:07.663Z,em_conformidade
T-114,2026-08-26T12:13:46.746Z,
T-114,2026-08-26T12:25:23.427Z,contexto_pendente
T-114,2026-08-26T14:05:36.457Z,montando_contexto

## research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md

---
id: RC-T-072
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-072
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: T-072 / RES-T-072, revisao de merito
criado_em: 2026-08-24
atualizado_em: 2026-09-03T23:28:38-03:00
---

# RC-T-072 — os 14 fechamentos que acendem o alarme ao vivo tem mediana 0,05h contra media 53h: 6 sao tarefas represadas 115-128h soltas em lote, e a complementaridade com fila-parada declarada na secao 4 nao vale

Parecer de **merito** sobre `RES-T-072`. Conformidade e do `revisor-integrador` e nao esta
julgada aqui.

## Contrato e execução

**O que a entrega promete.** Que `media_recente_horas` (media dos `dt` das passagens que
FECHARAM numa janela de 2 dias pelo estado `vazao.gargalo`), comparada por razao contra
`media_horas` do mesmo estado, e um gatilho que mede a espera recente e nao a soma vitalicia;
que ela dispara em 3 dos 8 pontos pre-registrados, logo o criterio de morte nao disparou; e
que ela e complementar — nao sobreposta — ao achado `fila-parada` porque **exclui intervalo
aberto de tarefa viva** (secao 4, propriedade 2).

**O que o artefato de fato mede.** Reimplementei o replay as-of por conta propria, em
~40 linhas sobre `listTasks`/`readTask` de `research/ferramentas/tarefas.js`, e rodei nos oito
`T` que a secao 2 publica:

| ponto | `media_rec` reproduzida | `media_rec` de RES-T-072 §6 | `n` reproduzido | `n` de §6 |
|---|--:|--:|--:|--:|
| 12/ago | 9,6 | 9,6 | 20 | 20 |
| 13/ago | 10,1 | 10,1 | 22 | 22 |
| 14/ago | 41,8 | 41,8 | 14 | 14 |
| 15/ago | 32,0 | 32 | 19 | 19 |
| 16/ago | 26,9 | 26,9 | 22 | 22 |
| 18/ago | 27,4 | 27,4 | 16 | 16 |
| 19/ago | 20,7 | 20,7 | 18 | 18 |
| 19/ago (vivo) | 14,8 | 14,8 | 18 | 18 |

**Os 16 valores batem, casa a casa.** A secao 9.1 tambem reproduz: rodei o replay as-of em
passo horario de 12/ago a 24/ago 22:00Z sobre a soma vitalicia por estado (intervalo fechado
mais intervalo aberto, como `medirVazao`) e ha exatamente **duas** trocas de `vazao.gargalo`
em toda a serie — `criada` na inicializacao e `contexto_pendente` em **`2026-08-22T16:00Z`**,
o mesmo instante ao minuto. O instrumento do executor esta certo, e o digo antes de qualquer
achado.

**A lacuna.** A entrega mede a **media** da janela e nunca mede a **forma** da distribuicao
dentro dela. Nos oito pontos de calibracao isso nao custa nada — reproduzi a mediana de cada
janela e ela acompanha a media (8,5 / 8,5 / 48,4 / 43,3 / 30,9 / 28,9 / 16,5 / 6,9 contra
9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8), e a maior passagem de cada janela vale
entre 8,1% e 21,6% da soma dela. Na **unica** medicao fora da amostra em que o alarme acende
— a viva da secao 8, que a secao 12 item 1 nomeia como a unica evidencia fora da amostra — a
forma e outra, e a entrega nao a mediu.

## Achados

### 1. `bloqueante` — a media de 53h que acende o alarme ao vivo e um lote de represamento, e a propriedade de complementaridade declarada na secao 4 nao vale

A secao 8 apresenta o disparo vivo (`contexto_pendente`, 53h em 14 fechamentos, `r = 2,72`)
como a evidencia de que o alarme mede o fenomeno e de que *"a grandeza cumulativa nao teria
acendido"*. Listei as 14 passagens que compoem esses 53h, com o mesmo criterio de janela do
codigo (`fim > agora - 2d && fim <= agora`), e elas nao sao uma taxa:

| # | tarefa | entrou | saiu | horas |
|--:|---|---|---|--:|
| 1 | T-098 | 24/ago 17:59:40 | 24/ago 18:00:08 | 0,0 |
| 2 | T-099 | 24/ago 18:02:34 | 24/ago 18:03:46 | 0,0 |
| 3 | T-100 | 24/ago 18:04:18 | 24/ago 18:05:12 | 0,0 |
| 4 | T-101 | 24/ago 18:07:49 | 24/ago 18:09:01 | 0,0 |
| 5 | **T-040** | **19/ago 12:10:00** | 24/ago 18:24:06 | **126,2** |
| 6 | T-102 | 24/ago 19:19:09 | 24/ago 19:20:05 | 0,0 |
| 7 | T-103 | 24/ago 19:35:59 | 24/ago 19:36:40 | 0,0 |
| 8 | **T-056** | **19/ago 12:10:00** | 24/ago 19:40:48 | **127,5** |
| 9 | **T-062** | **19/ago 12:10:00** | 24/ago 20:02:43 | **127,9** |
| 10 | **T-067** | **19/ago 12:10:00** | 24/ago 20:14:52 | **128,1** |
| 11 | **T-071** | 19/ago 23:21:11 | 24/ago 20:24:59 | **117,1** |
| 12 | T-067 | 24/ago 20:55:20 | 24/ago 20:56:22 | 0,0 |
| 13 | T-103 | 24/ago 20:54:46 | 24/ago 20:58:43 | 0,1 |
| 14 | **T-072** | 20/ago 02:05:35 | 24/ago 21:48:27 | **115,7** |

- **media 53,0h, mediana 0,05h.** Oito das 14 esperaram `<= 0,1h`; seis esperaram
  `>= 115,7h`. Nao ha nenhuma passagem entre 0,1h e 115,7h;
- **quatro das seis longas entraram no estado no mesmo segundo** — `2026-08-19T12:10:00`,
  com milissegundos `.155`, `.299`, `.335`, `.379`. E carimbo de lote, nao de fluxo;
- as seis saem em **3h24 do dia 24/ago**, entre 18:24 e 21:48.

**Explicacao mais barata, e nao excluida:** um lote de seis tarefas represadas desde 19/ago
foi solto em uma tarde. O alarme nao mediu que *"quem passou por `contexto_pendente` nesta
janela esperou mais do que quem passou por ele na historia inteira"* — que e o texto que ele
proprio emite (`retrospectiva.js:494`). A mediana diz que **quem passou nesta janela esperou
0,05h**; a media diz 53h porque seis represadas foram liberadas juntas.

Isso derruba, por medicao, a propriedade 2 da secao 4 — a que justifica a escolha de grandeza:

> *"exclui intervalo **aberto** de tarefa viva. Essa exclusao e deliberada [...] as duas
> medidas ficam complementares em vez de sobrepostas."*

Nao ficam. O intervalo aberto de uma tarefa represada **vira** intervalo fechado no instante
em que ela e destravada, e entra inteiro na janela recente naquele momento. `fila-parada` ve a
tarefa **enquanto** ela esta presa; `gargalo-espera-recente` a ve **quando** ela e solta. As
duas medidas nao sao complementares: a segunda e um eco atrasado e concentrado da primeira. E
como `gargalo-espera-recente` esta em `EMITEM` (`severidade: media`), esse eco **abre
oportunidade** na proxima execucao com `--emitir`.

Agrava, e registro sem interpretar alem do medido: **a passagem #14 e a propria T-072**, cujas
115,7h entram nos 53h que a entrega usa como sua unica evidencia fora da amostra. Sem ela a
media cai a 48,2h e `r = 2,46`, entao o disparo sobrevive — a autoinclusao nao e o que
sustenta este achado, e nao a uso como tal.

**Menor conserto:** medir a forma da janela junto com a media e nao emitir quando ela e
degenerada. O mais barato que fecha isto: exigir, alem de `passagens_recentes >= 5`, que a
**mediana** da janela tambem cruze o limiar (hoje: 0,05h contra 19,6h → `r_mediana = 0,003`,
mudo), e levar `n`, mediana e maximo ao texto do achado. Nao pede experimento novo: os `dt`
ja estao no laco de `medirVazao` que acumula `recente_ms`, e a mediana sai de guardar o vetor
em vez da soma.

### 2. `maior` — o numerador exclui intervalo aberto e o denominador o inclui: no gargalo, 47,1% da soma cumulativa e intervalo aberto, e a razao publicada (2,71) e 1,7x menor que a simetrica (4,63)

`media_recente_horas` conta **so passagens fechadas** (`retrospectiva.js:113-116`).
`media_horas` e `total_ms / passagens`, e o bloco de `medirVazao` que trata tarefa viva
(`acc.total_ms += aberto; acc.passagens += 1`) **soma o intervalo aberto ao numerador e ao
denominador da cumulativa**. A razao `r` compara, portanto, duas populacoes diferentes, e a
entrega nao declara isso em lugar nenhum — a secao 4 declara a exclusao so do lado do
numerador.

Medido hoje, com a mesma cadeia de eventos, separando as duas parcelas:

| estado | soma | passagens | abertas | % da soma que e intervalo aberto | `r` publicada | `r` simetrica (so fechadas no denominador) |
|---|--:|--:|--:|--:|--:|--:|
| `contexto_pendente` (gargalo) | 2446,0h | 125 | 12 | **47,1%** | 2,71 | **4,63** |
| `criada` | 1672,9h | 104 | 1 | 0,0% | 2,86 | 2,84 |
| `em_conformidade` | 1290,8h | 67 | 7 | 27,6% | 1,99 | 2,46 |
| `bloqueada` | 910,0h | 51 | 9 | 40,9% | 0,04 | 0,06 |
| `reivindicada` | 211,4h | 93 | 1 | 48,4% | **1,42** | **2,73** |
| `montando_contexto` | 158,5h | 113 | 1 | 74,3% | 0,05 | 0,18 |

O vies tem sinal fixo e direcao ruim: quanto mais tarefa viva presa no estado, mais inflado o
denominador e **menos sensivel** o alarme — exatamente onde ele deveria ser mais sensivel. O
efeito nao e teorico: `reivindicada` fica **mudo** com a razao publicada (1,42 < 1,50) e
**dispararia** com a simetrica (2,73). Isso alcanca a secao 9.2 e o criterio de morte da
tarefa `T-105` que confirmei nesta rodada, cujo enunciado depende de qual conjunto de estados
cruza o limiar: com a razao simetrica o conjunto de hoje tem **cinco** estados, e nao quatro.

Nao invalida a resposta ao criterio de morte: nos oito pontos o gargalo e `criada`, cuja soma
tem 0,0% de intervalo aberto, entao as duas razoes coincidem ali e o 3/8 nao muda.

**Menor conserto:** uma linha — usar no denominador a media das passagens **fechadas**
(`(total_ms - aberto_ms) / (passagens - abertas)`), ou declarar a assimetria na secao 4 e nas
limitacoes. Qualquer das duas resolve o achado; a primeira tambem conserta o vies.

### 3. `menor` — o replay que produz as secoes 4 a 9 nao esta no repositorio nem na entrega, e a `outbox` podia te-lo recebido

A secao 2 declara que o replay foi *"escrito **fora** do repositorio, em diretorio de trabalho
temporario"*. Conferido: `ls research/tarefas/T-072/outbox/` devolve `propostas.md` e
`resultado.md`, e `grep -rln "as-of|as_of|replay" research/ferramentas/` nao devolve nada.
Todo numero novo da entrega — as sete series de `W`, o shuffle de 30 seeds, a varredura de
estados, o replay horario — vem de um programa que nao existe mais.

Registro como `menor` e nao mais, por dois motivos medidos: **(a)** reimplementei o metodo a
partir da prosa da secao 4 em ~40 linhas e reproduzi os 16 valores da tabela acima casa a
casa, entao a barreira e real mas baixa; **(b)** `instrucoes.md` item 6 proibiu o executor de
escrever qualquer arquivo do repositorio alem do `.js`, e ele obedeceu. O defeito e da
montagem, nao da execucao — e `OP-251` mede que o montador **pode** ampliar a allowlist da
outbox pelo front matter do manifesto, com precedente em `T-077`, que passou em
`validate-outbox` com `codigo/analise.js` e `tabelas/saida_analise.txt`.

**Menor conserto:** colar o fonte do replay num apendice de `outbox/resultado.md`, que a
`MANIFESTO.md` do bundle ja autoriza (`- resultado.md`). Nao exige experimento novo nem
alteracao de allowlist.

### 4. `menor` — o texto que o achado emite afirma sobre "quem passou pelo estado" o que a media nao sustenta

`retrospectiva.js:494` emite *"o que ela mede e que quem passou por '<estado>' nesta janela
esperou mais do que quem passou por ele na historia inteira"*. Com a janela de hoje, oito dos
14 que passaram esperaram `<= 0,1h`. A frase generaliza para a populacao uma media que a
populacao nao tem, e e a frase que o planejador ou o diretor vao ler ao decidir. Mesma familia
do achado 1, e por isso `menor` e nao bloqueante: o conserto do 1 conserta este.

**Menor conserto:** trocar a frase por uma que nomeie a estatistica — *"a media dos N
fechamentos desta janela e X h (mediana Y h, maior Z h)"*.

## Explicação rival

**Construida e nao excluida — e por isso o achado 1 e bloqueante.** A alternativa mais barata
que produz o disparo vivo de `r = 2,72` sem que a espera do fluxo tenha piorado: **seis
tarefas represadas desde 19/ago foram destravadas em lote na tarde de 24/ago**, quatro delas
tendo entrado no estado no mesmo segundo (`2026-08-19T12:10:00.155/.299/.335/.379`). Sob essa
explicacao a media de 53h nao mede espera recente: mede o **tamanho do represamento que
acabou de ser liberado**, e o alarme acende depois que o problema foi resolvido, nao enquanto
ele existe.

Ela e mais barata que a explicacao da entrega porque nao precisa de nenhuma degradacao de
fluxo — so de um evento de destravamento, que e observavel na propria cadeia — e porque
explica tambem por que os cinco instantes diarios de 20 a 23/ago ficaram **em silencio**: nao
houve destravamento em lote neles.

O que a distinguiria da explicacao da entrega: a distribuicao dentro da janela. Unimodal com
mediana proxima da media ⟹ espera piorou para quem passou. Bimodal com mediana em zero e uma
cauda de represadas ⟹ lote liberado. **Medida: mediana 0,05h contra media 53,0h, sem nenhum
valor entre 0,1h e 115,7h.** A explicacao rival vence nesta janela, e a entrega nao a mediu.

Nao afirmo que ela vence nos oito pontos de calibracao: la medi a mediana e ela acompanha a
media, entao ali a serie e taxa. O defeito e que o gatilho nao distingue os dois regimes.

## O que não caiu

1. **O instrumento.** Os 16 valores de `media_rec`/`n` da secao 6 e o instante de troca do
   gargalo da secao 9.1 (`2026-08-22T16:00Z`) reproduzem exatamente numa reimplementacao
   independente. O ground truth da secao 2 estava certo sobre o objeto certo.
2. **A recusa de `media_horas`.** A secao 3 mede, com numero, que a grandeza nomeada no
   objetivo dispara 6/8 detectando so o degrau de 12/ago, e recusa adota-la mesmo passando no
   criterio de morte. E o oposto de escolher a grandeza que faz a tarefa passar.
3. **A resposta ao criterio de morte.** 3 de 8 no alarme que foi ao ar, e o gargalo dos oito
   pontos e `criada`, cujo denominador tem 0,0% de intervalo aberto — o achado 2 nao a
   alcanca. Nem oito nem nenhum: **o criterio de morte nao disparou**, e o achado 1 nao muda
   isso, porque ataca a secao 8 e a propriedade da secao 4, nao a contagem dos oito.
4. **O pre-registro derrubado em publico.** A secao 5 declara que `W = 7d` estava errado, diz
   por que (cobre 50 a 61 das 71 passagens, e a cumulativa com outro nome), e declara `W = 2d`
   como **pos-hoc** em vez de apresenta-lo como previsto. A secao 11 recusa tratar o 1/8 do
   alarme pre-registrado como apoio a hipotese.
5. **O limite do controle.** A secao 7 declara sozinha que 30 realizacoes resolvem no maximo
   `p96,7` e que isso nao sustenta afirmacao a `p99`. Nao inflei nem desconto isso.
6. **As afirmacoes sobre o codigo.** Conferidas uma a uma: `sha256sum
   research/ferramentas/retrospectiva.js` → `b16cfaea1f...18bfa`, 40.150 B, identico ao
   declarado na secao 10; `git show --stat 44a50d7` → **70 insercoes, 6 delecoes**;
   `LIMIARES` tem `janelaRecenteDias: 2` (l. 69), `razaoEsperaRecente: 1.5` (l. 73),
   `passagensRecentesMin: 5` (l. 75); o achado novo esta em `severidade: "media"` (l. 493) e
   `EMITEM = new Set(["alta", "media"])` (l. 533), entao a consequencia que a secao 10 declara
   — a proxima `--emitir` abre oportunidade — e real e esta declarada.
7. **Pergunta 9 (afirmacao de ausencia sobre fonte externa).** Nao se aplica: a entrega nao
   faz afirmacao de ausencia sobre nenhum artigo ou fonte externa.
8. **Gate de tautologia (papel §3).** Nao se aplica: `media_recente_horas` nao e formula
   fechada sobre quantidade aritmetica, e nao ha variavel de escala em que testar polinomio.

## Menor conserto

Para o parecer deixar de ser `bloqueante`, **um** dos dois, e nenhum exige experimento novo:

1. **fechar o vao no gatilho** — acrescentar a condicao de forma ao `if` de
   `gargalo-espera-recente` (mediana da janela tambem acima do limiar, ou exclusao das
   passagens cuja entrada precede a janela em mais de `k·W`), e levar `n`, mediana e maximo ao
   texto emitido. Os `dt` ja passam pelo laco que acumula `recente_ms`; e guardar o vetor em
   vez da soma; **ou**
2. **rebaixar o escopo declarado** — retirar da secao 4 a propriedade 2 (complementaridade com
   `fila-parada`), reescrever a secao 8 como *"um disparo fora da amostra, cuja janela e um
   lote de destravamento e nao uma taxa"*, e baixar a severidade do achado para `baixa`, fora
   de `EMITEM`, ate que a condicao de forma exista. Isso mantem `gargalo-espera-recente` como
   registro impresso, como `gargalo-por-estado` de T-073, sem que ele abra oportunidade sobre
   um eco.

Os achados 2, 3 e 4 nao bloqueiam e seguem como estao: o 2 pede uma linha ou uma frase de
limitacao, o 3 pede um apendice, o 4 e absorvido pelo conserto do 1.

## Oportunidades

Abertas nesta rodada, a partir das secoes 9.1 e 9.4 da entrega, reconferidas por mim:

- **`OP-366`** (defeito, `conclusao-alem-da-amostra`, `papel_alvo: agente-cientifico`) —
  `vazao.gargalo` trocou de `criada` para `contexto_pendente` em `2026-08-22T16:00Z` e todo
  limiar chaveado nele foi calibrado sobre a serie do estado antigo, sem que nada registre a
  troca. Reproduzido por replay horario proprio;
- **`OP-367`** (registro, `papel_alvo: montador-contexto`) — o bundle, montado em 24/ago
  18:55 -0300, congela as projecoes de 12 a 19/ago e omite `retrospectiva-2026-08-20.md` e
  `-21.md`, que existiam no disco, sem nenhuma linha em Exclusoes nem em Referencias nao
  resolvidas.

Nao abertas, e por que:

- **`OP-368`** foi aberta por mim e **recusada por mim no mesmo turno**, por duplicata
  semantica de **`OP-215`**, que ja mede — com a mesma causa na mesma linha de `propor.js` —
  que `--aceitar` corta antes do despacho por canal e grava `nao selecionada pelo revisor` no
  que o critico aceitou e encaminhou. Erro meu: criei antes de buscar. A reproducao de hoje
  fica registrada no corpo de `OP-368` como terceiro caso medido, e o achado vivo e `OP-215`;
- a proposta 5 de `PROP-T-072` (reproducao de `OP-179`) **nao virou oportunidade nova**, por
  pedido explicito da propria proposta: ela e anexo a `OP-179`, que esta aberta.

## Decisão sobre as propostas do executor (papel §12)

`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-072 --ator agente-3 --aceitar 1,2`:

| # | canal | decisao | motivo |
|--:|---|---|---|
| 1 | tarefa | **aceita** → `T-105` | tem morte falseavel; nasce da secao 9.2, que mede quatro estados cruzando o limiar e um reportado |
| 2 | tarefa | **aceita** → `T-106` | tem morte falseavel, inclusive a saida "amostra pequena demais"; nasce da secao 12 item 1, que a propria entrega nomeia como sua limitacao principal |
| 3 | oportunidade | **aceita**, encaminhada → `OP-366` | achado de processo, fora da fila de tarefas |
| 4 | oportunidade | **aceita**, encaminhada → `OP-367` | achado de montagem, fora da fila de tarefas |
| 5 | oportunidade | **aceita**, encaminhada → anexo a `OP-179` | a propria proposta pede anexo em vez de duplicata |

**O rodape de `propostas.md` contradiz esta tabela** e diz `nao selecionada pelo revisor` nas
tres ultimas. Nao foi recusa de merito: e o defeito que `OP-215` mede, reproduzido aqui pela
terceira vez. Esta tabela e o registro correto da decisao.

Registro tambem, sem abrir duplicata, que `OP-212` ja mede o carimbo de
`classe: pesquisa` / `prioridade: 3` em toda tarefa criada por `confirmar`: `T-105` e `T-106`
declaram **classe pretendida `plataforma`** no corpo da proposta e nasceram com `pesquisa`.
Quem reordenar a fila tem a classe pretendida escrita em
`research/tarefas/T-072/outbox/propostas.md`.

## research/oportunidades/OP-223-op-055-atribui-o-defeito-a-recriacao-zerar-o-relogio-e-o-mec.md

---
id: OP-223
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-047 / RES-T-047 secao 2.3
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-223 — OP-055 atribui o defeito a recriacao zerar o relogio, e o mecanismo medido e populacao disjunta: 1359,2h somadas em criada com ZERO tarefas vivas em criada

## Oportunidade

O diagnostico de `OP-055` e que cancelar e recriar tarefa zera o relogio de `fila-parada`, e
que por isso o gargalo `criada` cresce sem disparar. `RES-T-047` secao 2.3 mediu outro
mecanismo: `vazao.paradas` (`retrospectiva.js:105-109`, so tarefa NAO terminal, estado
ATUAL, tempo aberto desde o ultimo evento) e `vazao.espera_por_estado`
(`retrospectiva.js:90-97`, TODA tarefa, intervalos fechados) nunca olharam o mesmo conjunto.
Uma tarefa so entra em `paradas` sob `criada` se estiver sentada em `criada` agora. Nao e um
relogio que zera: sao dois contadores de populacoes disjuntas.

A medicao que separa as duas hipoteses foi feita e esta reproduzida por `agente-2` no
parecer `RC-T-047`, com `node research/ferramentas/retrospectiva.js --json true`
(read-only): **1359,2h somadas em `criada` em 71 passagens** e **ZERO tarefas vivas em
`criada`** no mesmo instante. A hipotese do relogio zerado nao explica as duas afirmacoes
juntas; a de populacoes disjuntas explica.

Proposta pelo executor de `T-047` (`outbox/propostas.md`, bloco 3), encaminhada por
`agente-2` no papel de `revisor-critico`.

## Por que vale

`OP-055` esta `em_tarefa` e e a origem declarada de `T-047`, `T-072` e `T-073`. Enquanto o
enunciado dela nomear a recriacao como causa, o conserto barato e mirado no evento de
criacao — preservar cadeia de eventos entre tarefa cancelada e tarefa recriada —, e esse
conserto nao move nenhuma das duas grandezas medidas. Perde-se, ao nao corrigir, trabalho
gasto num mecanismo que a medicao ja excluiu.

Nao afirma que a recriacao seja irrelevante: `RES-T-047` secao 8.1 declara que os eventos de
`T-036..T-041` nao foram congelados no bundle e que a afirmacao de `OP-055` sobre eles NAO
foi verificada. O que esta medido e que a recriacao nao e necessaria para produzir o efeito
observado.

## Custo estimado

Pequeno. E reescrita do enunciado de `OP-055` — secoes `## Oportunidade` e `## Por que vale`
— citando a medicao de `RES-T-047` secao 2.3, mais uma linha no historico do arquivo. Nao
toca codigo. O que a encarece: `OP-055` ja foi triada e aceita, e mexer no enunciado de
oportunidade aceita exige decidir se e correcao na mesma linha (protocolo de oportunidades
§7, como a evidencia nova de 16/ago que ja esta la) ou oportunidade separada.

## Critério de morte

Reler `OP-055` depois da correcao: se a secao `## Oportunidade` ainda atribuir o efeito ao
relogio zerado pela recriacao sem citar a disjuncao de populacoes medida em `RES-T-047`
secao 2.3, a tarefa derivada falhou.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rlin 'disjunt|espera_por_estado'` devolveu
`OP-072` (atores disjuntos por tarefa) e `OP-175` (exclusoes disjuntas por caminho) — outros
objetos. `grep -rln 'horasParadaViva|72h'` devolveu so `OP-055`. Nenhuma oportunidade viva
sobre o mecanismo atribuido em `OP-055`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` separou as populações de tarefa viva parada e espera histórica por estado; `retrospectiva.js` registra explicitamente que são disjuntas. Evento terminal `T-073/000010`.**

## research/oportunidades/OP-224-limiares-horasparadaviva-72h-nunca-foi-cruzado-de-12-a-19-ag.md

---
id: OP-224
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-047 / RES-T-047 secao 3.3 e 6
papel_alvo: agente-cientifico
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-224 — LIMIARES.horasParadaViva (72h) nunca foi cruzado de 12 a 19/ago: zero das 19 paradas vivas, maior 49,6h, e fila-parada nao aparece em nenhuma das 7 projecoes

## Oportunidade

`LIMIARES.horasParadaViva` vale 72 (`retrospectiva.js:59`) e e o primeiro dos dois portoes em
serie do achado `fila-parada` (`retrospectiva.js:407-408`). O limiar nunca foi cruzado na
janela medida, entao ele nunca foi calibrado contra a distribuicao real de paradas — foi
declarado.

Tres medicoes, todas reproduzidas por `agente-2` no parecer `RC-T-047`:

- na rodada viva (`node research/ferramentas/retrospectiva.js --json true`, read-only,
  sha256 da projecao de 19/ago identico antes e depois): **19 entradas em `vazao.paradas`,
  ZERO com `horas >= 72`**; maior parada **49,6h** (`T-053` em `contexto_pendente`);
- nas sete projecoes congeladas em `research/projecoes/retrospectiva-2026-08-12..19.md`:
  `grep -l 'paradas ha mais de'` — a assinatura textual de `retrospectiva.js:412` — devolve
  **vazio nas sete**;
- `awk '/^## Achados/,0' | grep -c criada` devolve **0 nas sete**.

`fila-parada` nao esta apenas cego para `criada` (que e o que `T-073` ataca): ele esta
**inerte** ha oito dias. Um limiar que nunca morde nao e regua calibrada, e uma regua nao
medida.

Proposta pelo executor de `T-047` (`outbox/propostas.md`, bloco 4), encaminhada por
`agente-2` no papel de `revisor-critico`.

## Por que vale

Ganha-se um limiar derivado da distribuicao observada em vez de escolhido. Com a maior
parada viva em 49,6h e o limiar em 72h, o alarme so acordaria depois de a fila estar
**50% mais parada** do que o pior caso ja registrado — e o segundo portao
(`LIMIARES.tarefasParadas = 3`, `retrospectiva.js:61`) exige que isso valha para tres
tarefas ao mesmo tempo. Perde-se, ao nao registrar, a chance de calibrar contra dado; e
perde-se tambem a leitura oposta, que so a medicao decide: 72h pode estar certo e o fluxo
simplesmente nao ter tido fila parada nesta janela.

Esta oportunidade **nao afirma** que 72h esteja errado. Afirma que o numero nunca foi
confrontado com a distribuicao, e que oito dias sem disparo nao distinguem "limiar alto
demais" de "fluxo saudavel".

## Custo estimado

Pequeno. A distribuicao de `p.horas` por rodada ja sai do comando read-only autorizado; o
que falta e a serie historica dela, que exigiria varrer `research/tarefas/*/eventos/` — o
que `medirVazao` ja faz e o JSON nao expoe por tarefa ao longo do tempo. O que a encarece: o
teste discriminante honesto precisa de mais de uma janela de oito dias, e o repositorio so
tem essa.

## Critério de morte

Levantar a distribuicao de `vazao.paradas[].horas` e propor um limiar derivado dela. Se o
limiar proposto disparar em TODAS as sete projecoes congeladas, ou em NENHUMA, a tarefa
derivada falhou — alarme que sempre dispara e alarme que nunca dispara sao o mesmo defeito
com sinais trocados.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rln 'horasParadaViva|72h'` devolveu apenas
`OP-055`, que trata do gargalo `criada` ser invisivel ao alarme e nao do valor do limiar.
`OP-188` trata do mesmo `main()` (emissao de projecao sem checar gatilho, nome por data
local) — outro objeto. Nenhuma oportunidade viva sobre a calibracao de `LIMIARES`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` desacoplou o achado de gargalo do limiar de 72 h de tarefa viva; o gargalo agora tem gatilho próprio. Artefato resolvente em `retrospectiva.js` linhas 408–434; tarefa concluída.**

## research/oportunidades/OP-225-media-horas-de-retrospectiva-js-115-e-media-cumulativa-vital.md

---
id: OP-225
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-047 / parecer RC-T-047 de agente-2
papel_alvo: agente-cientifico
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-225 — media_horas de retrospectiva.js:115 e media cumulativa vitalicia e esta sendo lida como taxa recente: amortecida por construcao, ela esconde variacao de 2,0 a 34,4 h por passagem nova

## Oportunidade

`retrospectiva.js:115` calcula `media_horas` como `total_ms / passagens`, e `total_ms` e a
soma **vitalicia** de `retrospectiva.js:95` e `:107` sobre toda a historia do repositorio,
incluindo as 52 tarefas terminais. Logo `media_horas` e uma media cumulativa, nao uma taxa
por periodo, e e amortecida por construcao: cada rodada nova entra dividida por um
denominador que so cresce.

`RES-T-047` secao 5 usa a estabilidade dessa media (18,7h a 20,9h de 14/ago em diante) como
evidencia de que "cada tarefa esperar mais" nao explica o crescimento do total. A grandeza
nao sustenta essa leitura. Medido por `agente-2` a partir da propria tabela de `RES-T-047`
secao 4, a media incremental entre projecoes consecutivas — `Δhoras / Δpassagens` — e:

| janela | Δhoras | Δpassagens | h por passagem nova |
|---|---:|---:|---:|
| 12→13/ago | 350,4 | 0 | n/d |
| 13→14/ago | 241,1 | 7 | **34,4** |
| 14→15/ago | 23,0 | 0 | n/d |
| 15→16/ago | 167,0 | 11 | **15,2** |
| 16→18/ago | 364,6 | 12 | **30,4** |
| 18→19/ago | 13,6 | 4 | **3,4** |
| 19/ago→vivo | 6,0 | 3 | **2,0** |

Faixa de 2,0 a 34,4 — espalhamento de 17x — no mesmo periodo em que a media cumulativa nao
saiu de 18,7–20,9. A media cumulativa esta estavel porque e cumulativa, nao porque a espera
recente esteja estavel.

**O que esta oportunidade NAO afirma.** `Δhoras/Δpassagens` tambem nao e uma taxa limpa: o
numerador inclui acrescimo em intervalos ja abertos de tarefas vivas em `criada`, nao so
espera de passagens novas. Ela nao e proposta como a grandeza certa. O que esta medido e
que **nenhuma das duas grandezas hoje disponiveis isola a taxa recente**, e que a conclusao
de `RES-T-047` secao 5 item 2 se apoia na que menos a isola.

## Por que vale

`T-072` foi criada por esta mesma revisao e seu objetivo declarado e "emitir um achado que
dispare sobre `vazao.gargalo` por si so, usando `media_horas` como grandeza e nao `horas`".
Se `media_horas` for adotada sem esta correcao, o alarme novo herda o defeito que pretende
consertar: `horas` e monotona e dispararia sempre; `media_horas` e amortecida e ficaria
quase parada. Perde-se, ao nao registrar, um segundo alarme nao calibrado — e o criterio de
morte de `T-072` **nao protege contra isso**: nos oito pontos medidos, `media_horas` vale
5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1, e um limiar em torno de 18 dispara em
seis dos oito, satisfazendo "nem todos, nem nenhum" enquanto detecta apenas o degrau unico
de 12/ago.

A conclusao geral de `RES-T-047` **nao cai** por isto: a perna independente do argumento —
`espera_por_estado` nunca decrementa (`:95` e `:107`), logo crescer nao e sinal — foi
conferida e sobrevive sozinha.

## Custo estimado

Pequeno-medio. Duas partes separaveis: (a) corrigir a leitura em `RES-T-047` secao 5 item 2
e em secao 9, que e texto; (b) decidir a grandeza de taxa que `retrospectiva.js` deveria
expor — janela movel, ou espera por passagem fechada no periodo —, que e projeto e nao
conserto. A parte (b) e o que a encarece: exige definir a janela antes de definir o limiar,
e a serie disponivel tem oito pontos em oito dias.

## Critério de morte

Rodar a grandeza escolhida contra os oito pontos de `RES-T-047` secao 4 **e** contra a
tabela incremental acima. Se ela reproduzir a mesma faixa estreita da media cumulativa
(18,7–20,9h) em vez de acompanhar a variacao medida de 2,0 a 34,4, a tarefa derivada falhou:
seria a media cumulativa com outro nome.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rln 'media_horas|media cumulativa|soma
vitalicia'` devolveu **zero** arquivos. `OP-055`, `OP-188`, `OP-191`, `OP-223` e `OP-224`
tocam `retrospectiva.js` por outros objetos — gargalo invisivel, emissao da projecao, pulso,
mecanismo atribuido e valor do limiar. Nenhuma oportunidade viva sobre a semantica de
`media_horas`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` passou a rotular `media_horas` como média cumulativa amortecida, não taxa recente, no texto do achado `gargalo-por-estado`; evento terminal `000010`.**

## research/oportunidades/OP-366-vazao-gargalo-trocou-de-criada-para-contexto-pendente-em-22-.md

---
id: OP-366
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-072 / RES-T-072 secao 9.1, conferido em parecer de agente-3
papel_alvo: agente-cientifico
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/retrospectiva.js@f565a7a6c8c7
  - research/oportunidades/agrupamentos/OP-121-240-causas-raiz.md@2170e7a51cc8
atualizado_em: 2026-09-01
---


# OP-366 — vazao.gargalo trocou de criada para contexto_pendente em 22/ago e todo limiar chaveado nele foi calibrado sobre a serie do estado antigo, sem que nada registre a troca

## Oportunidade

`vazao.gargalo` e o top-1 por soma vitalicia e nao um estado fixo: ele foi `criada` de
12/ago ate `2026-08-22T16:00Z` e e `contexto_pendente` desde entao. Todo achado chaveado
nele — `gargalo-por-estado` (T-073, severidade `baixa`) e `gargalo-espera-recente` (T-072,
severidade `media`, dentro de `EMITEM`) — foi calibrado contra a serie de um estado e roda
sobre a serie de outro, e nenhum dos dois avisa que o alvo mudou.

## Por que vale

Medido de duas maneiras independentes e as duas dao o mesmo instante:

- RES-T-072 secao 9.1, por replay as-of em passo horario do executor `agente-1`;
- reproduzido por `agente-3` ao emitir o parecer, com implementacao propria (replay as-of
  horario sobre a cadeia de eventos, somando intervalo fechado mais intervalo aberto de
  tarefa viva, exatamente como `medirVazao` de `research/ferramentas/retrospectiva.js`):
  duas trocas em toda a serie de 12/ago a 24/ago 22:00Z — `criada` em `2026-08-12T00:00Z`
  (21,3h) e `contexto_pendente` em **`2026-08-22T16:00Z`** (1475,1h).

Nos oito pontos pre-registrados de RES-T-047 secao 4 o gargalo e `criada` **nos oito**. O
que se perde ao nao registrar: a proxima leitura de qualquer serie de gargalo compara dois
estados diferentes como se fossem um, e o achado `gargalo-espera-recente` — que esta em
`EMITEM` e portanto ABRE oportunidade — vai acusar um estado que ninguem calibrou.

## Custo estimado

Baixo. O dado ja esta na cadeia de eventos e `medirVazao` ja o computa; falta so guardar a
identidade do estado entre execucoes e emitir quando ela muda.

## Critério de morte

Rodar o detector de troca contra a serie de 12 a 24/ago. Se ele acusar troca em **nenhum**
instante, ou em **mais de tres**, a tarefa derivada falhou — a serie medida tem exatamente
uma troca (22/ago 16:00Z) alem da inicializacao, e um detector que nao a ve, ou que ve ruido,
nao serve de aviso.

## Busca de duplicata

`grep -rl "gargalo" research/oportunidades/` devolveu 11 documentos alem desta e do seu
proprio `.log.md`: `OP-055` (+ log), `OP-121-240-causas-raiz.md`, `OP-169`, `OP-223`,
`OP-224`, `OP-225`, `OP-226`, `OP-229` (+ log), `OP-230`. Abertas as que citam o gargalo no
titulo: `OP-225` mede a GRANDEZA (`media_horas` cumulativa amortece) e nao a identidade do
alvo; `OP-229` mede a diferenca entre estar impresso no corpo da projecao e ser item da
secao Achados; `OP-223` e `OP-224` medem a populacao de `paradas` e o portao de 72h;
`OP-055` mede que recriacao de tarefa zera o relogio de parada. Nenhuma delas mede que o
ESTADO apontado por `vazao.gargalo` muda. Sem duplicata.

## Decisão

**Consertado.** Editado `research/ferramentas/retrospectiva.js`:

- `gargaloComoDe(root, tarefas, t)` — gargalo *as-of* um instante `t`, filtrando os eventos de
  cada tarefa a `at <= t` antes de somar (não reusa `medirVazao` porque ela só limita a `agora`
  o intervalo aberto, não as passagens fechadas);
- `linhaDoTempoGargalo(root, tarefas, desde, ate, passoMs)` — replay hora a hora, usado para
  validar o detector contra a série real: rodado contra 12/ago 00:00Z–24/ago 22:00Z, encontrou
  **exatamente 1 troca** (`criada` → `contexto_pendente` em `2026-08-22T16:00:00.000Z`), dentro
  do critério de morte (nem 0, nem mais de 3) e batendo ao minuto com `RES-T-072` §9.1 e a
  reprodução de `agente-3`;
- `gargaloAnterior(hoje)` — lê o marcador `<!-- vazao gargalo_estado=X -->` da retrospectiva
  anterior (mesmo padrão de `pulsoAnterior`);
- novo achado `vazao-gargalo-trocou` (severidade `media`, emite oportunidade) quando o estado
  muda entre execuções, avisando que `gargalo-por-estado` e `gargalo-espera-recente` estavam
  calibrados contra a série antiga;
- `renderizar()` agora grava o marcador `<!-- vazao gargalo_estado=... -->` em toda projeção e
  sinaliza a troca na linha de gargalo quando ela ocorre.

Testado com `node -c` e chamadas diretas de `medir()`/`achados()`/`renderizar()` contra os dados
reais do repositório: sem erro, marcador presente, achado dispara quando há divergência e fica
`null`/silencioso quando não há marcador anterior (retrocompatível com as projeções antigas).

**Fechada por cima de `RC-T-072`** (bloqueante, `--mesmo-com-parecer`): aquele parecer é sobre
outro defeito — `gargalo-espera-recente` confundir média com mediana e capturar um lote de
tarefas represadas soltas de uma vez, não a identidade do estado — e continua aberto,
independente deste conserto.

## research/oportunidades/OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md

---
id: OP-371
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-072 / RC-T-072 achado 1 (bloqueante)
papel_alvo: agente-cientifico
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/retrospectiva.js@f565a7a6c8c7
  - research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js@9df35661cbb0
atualizado_em: 2026-10-02
---

# OP-371 — o disparo vivo de gargalo-espera-recente e um lote de destravamento e nao uma taxa: as 14 passagens da janela tem mediana 0,05h contra media 53,0h, seis represadas 115,7-128,1h saem em 3h24, e a complementaridade com fila-parada declarada na secao 4 de RES-T-072 nao vale

**Procedencia.** Esta oportunidade nao mede nada de novo: ela transporta para fora da pasta de
`T-072` o achado 1 (`bloqueante`) de
[[research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md]],
escrito por `agente-3` em 2026-08-24 e que segue `aberta`. A medicao e dele; o transporte e o
que a porta `BLOQUEIO_SEM_ACHADO` exige para que `T-072` saia da fila de execucao sem que o
achado morra dentro dela (`DESPERTAR.md` secao 5.5). Nao refiz a revisao — a ordem desta
rodada mandava nao refazer.

## Oportunidade

`gargalo-espera-recente` (`research/ferramentas/retrospectiva.js`, `severidade: media`, dentro
de `EMITEM`) dispara sobre a **media** dos `dt` fechados na janela de 2 dias e nunca mede a
**forma** da distribuicao dentro dela. Isso o torna incapaz de distinguir dois regimes que
pedem decisoes opostas: espera que piorou para quem passou (unimodal, mediana perto da media)
e lote represado que acabou de ser liberado (bimodal, mediana em zero mais cauda de longas).
No unico disparo fora da amostra que a entrega apresenta — secao 8 de `RES-T-072`,
`contexto_pendente`, `r = 2,72` — RC-T-072 mediu o segundo regime: **mediana 0,05h contra
media 53,0h, com nenhuma passagem entre 0,1h e 115,7h**, oito das 14 em `<= 0,1h`, seis em
`>= 115,7h`, quatro delas entradas no mesmo segundo (`2026-08-19T12:10:00.155/.299/.335/.379`)
e todas as seis saindo entre 18:24 e 21:48 de 24/ago.

Duas consequencias medidas, e nao uma:

1. **o texto emitido afirma o que a media nao sustenta.** `retrospectiva.js:494` emite *"quem
   passou por '<estado>' nesta janela esperou mais do que quem passou por ele na historia
   inteira"*; oito dos 14 que passaram esperaram `<= 0,1h`;
2. **a propriedade 2 da secao 4 de `RES-T-072` — complementaridade com `fila-parada` por
   exclusao do intervalo aberto — nao vale.** O intervalo aberto de uma tarefa represada
   **vira** fechado no instante do destravamento e entra inteiro na janela recente ali.
   `fila-parada` ve a tarefa *enquanto* esta presa; `gargalo-espera-recente` a ve *quando* e
   solta. Nao sao complementares: a segunda e eco atrasado e concentrado da primeira — e, por
   estar em `EMITEM`, esse eco **abre oportunidade** na proxima execucao com `--emitir`.

## Por que vale

O alarme esta no ar e e o unico gatilho proprio do `vazao.gargalo`. Como esta, ele acende
**depois** que o represamento foi resolvido, e nao enquanto ele existe — o sinal chega no
momento em que a acao ja nao e possivel, e abre oportunidade automatica sobre um eco. Quem
ler o achado (planejador ou diretor) decide sobre uma populacao que a estatistica emitida nao
descreve.

O que se perde ao nao fazer: cada destravamento em lote futuro gera um achado `media` falso, e
a fila de oportunidades passa a conter ruido com a mesma aparencia de sinal. O custo composto
e pior que o de um alarme mudo, porque um alarme que erra com confianca gasta a rodada de quem
o atende.

## Custo estimado

**Baixo — uma linha de codigo e uma frase, nenhum experimento novo.** RC-T-072 registra as
duas saidas suficientes, e basta **uma**:

1. **fechar o vao no gatilho** — exigir, alem de `passagens_recentes >= 5`, que a **mediana**
   da janela tambem cruze o limiar (hoje `0,05h` contra `19,6h`, `r_mediana = 0,003`, mudo),
   ou excluir as passagens cuja entrada precede a janela em mais de `k*W`; e levar `n`,
   mediana e maximo ao texto do achado. Os `dt` ja passam pelo laco de `medirVazao` que
   acumula `recente_ms` — e guardar o vetor em vez da soma;
2. **rebaixar o escopo declarado** — retirar a propriedade 2 da secao 4, reescrever a secao 8
   como *"um disparo fora da amostra, cuja janela e um lote de destravamento e nao uma taxa"*,
   e baixar a severidade para `baixa` (fora de `EMITEM`) ate a condicao de forma existir,
   deixando o achado como registro impresso, como `gargalo-por-estado` de `T-073`.

O caro nao e o conserto: e decidir qual dos dois, porque a saida 2 desiste do alarme como
gatilho e a 1 o mantem.

## Critério de morte

Reproduzir o replay as-of de `RES-T-072` sobre a janela viva de 24/ago e medir a **mediana**
das passagens fechadas de `contexto_pendente` junto com a media. **Se a mediana acompanhar a
media** — isto e, se `r_mediana` tambem cruzar `razaoEsperaRecente` (1,5) naquela janela —
entao a janela e taxa e nao lote, a explicacao rival de RC-T-072 cai, e esta oportunidade
falhou: nao ha vao de forma a fechar. Numero que a derruba: `r_mediana >= 1,5` no ponto vivo
de 24/ago (RC-T-072 mediu `0,003`).

Segundo ponto, para a consequencia 2: se, apos o conserto, uma janela contendo destravamento
em lote **continuar** emitindo `gargalo-espera-recente`, o conserto nao fechou o vao.

## Busca de duplicata

Buscado em `research/oportunidades/` por nome de arquivo (`gargalo`, `espera`, `represa`,
`lote`, `t-072`) e por conteudo (`grep -rln "gargalo-espera-recente"`). Encontradas e
descartadas como duplicata:

- **`OP-366`** — mede que `vazao.gargalo` trocou de `criada` para `contexto_pendente` em
  `2026-08-22T16:00Z` sem que nada registre a troca. Mesma tarefa de origem, objeto diferente:
  ela mede **qual estado** o alarme vigia, esta mede **o que a estatistica do alarme sustenta**
  sobre o estado vigiado. Uma nao conserta a outra;
- **`OP-229`** — `gargalo-por-estado` impresso no corpo das projecoes; e sobre o achado
  anterior, sem janela recente e sem media;
- **`OP-055`** / **`OP-223`** — recriacao de tarefa zera o relogio de parada; toca `fila-parada`,
  nao o gatilho de espera recente.

Nao ha oportunidade aberta que meca a forma da distribuicao dentro da janela.

## Decisão

**Nota do planejador, 2026-10-02 (`planejador-g1`): resolvida pela saída 2; estado inalterado, encerramento formal pendente.** Conferido por comando em 2026-10-02:

- `grep -n gargalo-espera-recente research/ferramentas/retrospectiva.js` -> linhas 322, 558, 724 e 738; a 724 é a definição do achado e traz `severidade: "baixa"`;
- `grep -n 'const EMITEM' research/ferramentas/retrospectiva.js` -> linha 794, `new Set(["alta", "media"])`: `baixa` fica fora, então o achado é impresso e não abre oportunidade (linha 818 devolve em `ignoradas` com motivo `severidade baixa`);
- `sha256sum research/ferramentas/retrospectiva.js` -> `58f89ff4...`, diferente do `aa593055...` em que `Z-090` encontrou `severidade: "media"` na linha 718;
- `grep -n '^estado:' research/zeladoria/Z-090-*.md` -> `resolvida`; `grep -h '^estado_operacional:' research/tarefas/T-072/tarefa.md` -> `concluida`.

**Artefatos que a resolvem:** `research/tarefas/T-072/outbox/` (cópia e diff do conserto, entrega `concluida`), o item `research/zeladoria/Z-090-o-conserto-de-op-371-foi-entregue-como-copia-e-diff-na-outbo.md` (aplicação ao vivo) e `research/ferramentas/retrospectiva.js` linha 724. O planejador **não** rodou `emitir()` nem a suíte contra o vivo: o segundo ponto do critério de morte (janela com lote *continuar emitindo*) está coberto por leitura de `EMITEM`, não por execução. Também não reli as seções 4 e 8 de `RES-T-072`; que o reescopo está na entrega é o que o título de `RC-T-072-r2` afirma.

**O que fica de fora desta resolução:** a saída 1 (condição de forma no gatilho) não foi feita e ninguém a decidiu. Quem a propuser lê antes `OP-811` (recusada hoje, com três janelas de `bloqueada` em que a mediana acompanha a média). O comentário do vivo diz *não recalibrar W enquanto `OP-371` não estiver encerrada* (`sed -n 84,100p`): o encerramento destrava essa trava, e por isso deve ser ato de quem encerra — `revisor-integrador` ou `curador`, com `oportunidades.js encerrar --id OP-371 --artefato <um dos acima>` —, não do planejador: o protocolo só lhe dá `aceita` e `recusada`.

**aceita, bloqueada.** Conferido em 2026-09-01: a tarefa que carrega este conserto (`T-072`) já
está reescopada exatamente pela saída 2 do `Custo estimado` (evento 000010, 2026-08-25: "remover
a alegação de complementaridade, descrever disparo ao vivo como lote de liberação e rebaixar
`gargalo-espera-recente`"), mas segue `estado_operacional: bloqueada` (evento 000014): a guarda
de proveniência do bundle disparou porque `research/ferramentas/retrospectiva.js` divergiu do
que o bundle congelou (a divergência é alheia ao objeto — inserção de outra tarefa, a seção
`## Não aplicado` — mas o executor corretamente recusou decidir por conta própria que a guarda
não o alcança). O próprio evento nomeia a saída barata: remontar o bundle de `T-072` sobre o
`retrospectiva.js` atual — e essa saída **é o objeto de `OP-408`**, também nesta rodada.

Não conserto aqui por atalho (editar `T-072/outbox/resultado.md` e a severidade direto,
por fora do ciclo de montagem/lease/execução da tarefa): isso bypassaria a própria máquina de
estados que este projeto usa para impedir edição de outbox fora do fluxo de execução, e T-072
já está com um executor (`agente-1`) investido nela. **Depende de trabalho não terminado**
(remontagem de `T-072`, tratada em `OP-408`, e a execução em si). Nada foi alterado em
`retrospectiva.js` por conta desta oportunidade — as mudanças que este mesmo lote de conserto
fez em `retrospectiva.js` foram para `OP-366` (identidade do estado do gargalo), objeto
diferente do que `OP-371` mede (o que a estatística do alarme sustenta).

## research/oportunidades/OP-373-a-escolha-de-janelarecentedias-inverte-sob-a-forma-mediana-d.md

---
id: OP-373
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-106
papel_alvo: revisor-critico
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/oportunidades.js@35f60ed1c457
  - research/tarefas/T-106/outbox/codigo/replay.js@dd7b0433fbea
atualizado_em: 2026-09-01
---

# OP-373 — a escolha de janelaRecenteDias inverte sob a forma mediana de RC-T-072 achado 1: A(W) tem maximo interior em 3d com a media e e monotona ate 7d com a mediana, medido em RES-T-106 secao 8.2 e reproduzido no parecer

## Oportunidade

`janelaRecenteDias` e a FORMA da grandeza recente (media contra mediana da janela) sao uma decisao so, e nao duas: as duas formas ordenam os sete `W` da grade de modo oposto, entao calibrar a janela enquanto `RC-T-072` achado 1 estiver aberto calibra parametro de uma grandeza cuja forma esta contestada.

## Por que vale

Medido em `RES-T-106` secao 8.2 e **reproduzido de forma independente** por `agente-1` no parecer `RC-T-106`, rodando `research/tarefas/T-106/outbox/codigo/replay.js` sobre a grade primaria (12:00Z de 20 a 24/ago) e o top-1 movel, trocando so `s = media_recente_horas` por `s = mediana_recente_horas`:

| `W` (d) | 0,5 | 1 | 2 | 3 | 5 | 7 | 10 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `A(W)` com **media** (forma publicada) | (guarda) | 2,7x | 8,2x | **9,1x** | 1,8x | 2,0x | 2,5x |
| `A(W)` com **mediana** (forma do parecer) | (guarda) | 4,5x | 13x | 39x | 78x | **102x** | 85x |

A forma publicada tem **maximo interior em 3d**; a forma do parecer e **monotona crescente ate 7d**. Sob `C2` (cobertura <= 0,50, que reprova 7d e 10d) a mediana selecionaria 5d; sem `C2`, 7d. A causa esta medida em `RES-T-106` secao 7.1: a mediana da janela fica em ~0,1h sempre que a janela contem o lote de represamento, entao ela ganha amplitude exatamente onde a media achata.

**Ganho concreto:** quem responder a `RC-T-072` sabe, com numero, que aceitar o menor conserto do achado 1 obriga a **recalibrar `W`**, e nao apenas a acrescentar uma guarda.

**O que se perde ao nao fazer:** a proxima calibracao de `W` roda contra a forma que estiver no codigo naquele dia, e o resultado sera atribuido ao fluxo em vez de a escolha de forma.

## Custo estimado

Baixo para medir (o instrumento existe e esta conferido: `replay.js`, ~165 linhas, tres ground truths). O custo real e de **ordenacao**: exige resolver `RC-T-072` achado 1 antes de qualquer recalibracao de `W`, o que serializa duas tarefas que hoje correm como independentes.

## Critério de morte

Rodar `A(W)` nas duas formas sobre uma grade de instantes disjunta da de `RES-T-106`. Se as duas formas produzirem a **mesma ordenacao** dos sete `W`, o acoplamento nao existe fora desta grade e a tarefa derivada falhou — e nesse caso o que esta medido e que a inversao e artefato dos cinco instantes de 20 a 24/ago, e nao propriedade das duas formas.

## Busca de duplicata

Buscado: `RC-T-072` achado 1 (congelado no bundle de T-106) e a fila de oportunidades por `janelaRecenteDias`, `mediana_recente` e `forma da janela`.

**Nao e duplicata de `RC-T-072` achado 1**, que mede a forma da janela **num instante** (os 14 fechamentos com mediana 0,1h). Esta oportunidade mede o **acoplamento entre a forma e o parametro `W`** ao longo de cinco instantes — objeto distinto, e o achado 1 pode ser resolvido sem que esta questao seja tocada.

Proposta pelo executor de T-106 em `outbox/propostas.md` (bloco 3) e encaminhada por `agente-1` no ato de confirmar. O `comando pronto` que a proposta trazia **nao executa**: usa `--classe plataforma`, e `oportunidades.js` so aceita `divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada`. Registrada aqui como `divergencia-nao-comparada`, e o defeito do comando esta no achado 4 de `RC-T-106`.

## Decisão

**Consertado.** Não é um artefato separado que precisasse de conserto — é registro para impedir
recalibração precoce, e o lugar certo é junto da própria constante. Adicionado ao comentário de
`LIMIARES.janelaRecenteDias` em `research/ferramentas/retrospectiva.js`: a tabela de inversão
(`A(W)` com média tem máximo interior em `W=3d`; com mediana é monótona até `W=7d`) e o aviso
explícito de não recalibrar `W` sem antes resolver `RC-T-072` achado 1 (`OP-371`/`OP-408`).

**Fechada por cima de `RC-T-106`** (bloqueante, `--mesmo-com-parecer`): aquele parecer é sobre o
veredito "falha por FALTA DE DADO" de `T-106` (achado 1, distinto) — e a própria `RC-T-106`,
seção "O que não caiu", confirma que a seção 8.2 (a inversão de ordenação que esta oportunidade
mede) "reproduz valor a valor" e é "o resultado mais útil da tarefa". Não há conflito entre os
dois.

## research/projecoes/retrospectiva-2026-08-12.md

---
id: RETRO-2026-08-12
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Retrospectiva do fluxo — 2026-08-12

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo, não a pesquisa.

## Tarefas

- total: **34**
- `cancelada`: 12
- `concluida`: 8
- `criada`: 14

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 0 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 0 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **16**
- oportunidades: 21, abertas 1, marcadas para lab 0
- pareceres bloqueantes: **3**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **20**, mediana de **8.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 193.5h somadas em 34 passagens
- viva parada há mais tempo: **T-021** em `criada` há 0.1h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 193.5h | 34 | 5.7h |
| `bloqueada` | 14.3h | 12 | 1.2h |
| `montando_contexto` | 8.8h | 20 | 0.4h |
| `resultado_entregue` | 1.3h | 8 | 0.2h |
| `contexto_pendente` | 0.4h | 20 | 0h |
| `reivindicada` | 0.1h | 8 | 0h |
| `contexto_pronto` | 0h | 8 | 0h |
| `executando` | 0h | 8 | 0h |
| `em_revisao` | 0h | 8 | 0h |

## Achados

### alta — dono: quem consegue produzir o artefato

3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: diretor

16 de 18 labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.

## research/projecoes/retrospectiva-2026-08-13.md

---
id: RETRO-2026-08-13
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-13
atualizado_em: 2026-08-13
---

# Retrospectiva do fluxo — 2026-08-13

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo, não a pesquisa.

## Tarefas

- total: **34**
- `cancelada`: 12
- `concluida`: 8
- `contexto_pronto`: 1
- `criada`: 12
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **16**
- oportunidades: 28, abertas 5, marcadas para lab 0
- pareceres bloqueantes: **3**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 7 |
| `conclusao-alem-da-amostra` | 1 |
| `passivo-cientifico` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **21**, mediana de **8.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 543.9h somadas em 34 passagens
- viva parada há mais tempo: **T-021** em `criada` há 26.9h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 543.9h | 34 | 16h |
| `resultado_entregue` | 22.4h | 9 | 2.5h |
| `bloqueada` | 14.5h | 13 | 1.1h |
| `montando_contexto` | 8.9h | 23 | 0.4h |
| `contexto_pronto` | 0.7h | 10 | 0.1h |
| `contexto_pendente` | 0.5h | 23 | 0h |
| `reivindicada` | 0.2h | 9 | 0h |
| `em_revisao` | 0.2h | 9 | 0h |
| `executando` | 0.1h | 9 | 0h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: diretor

16 de 18 labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.

## research/projecoes/retrospectiva-2026-08-14.md

---
id: RETRO-2026-08-14
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Retrospectiva do fluxo — 2026-08-14

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-13** (pulso anterior) até **2026-08-14**
- **hipóteses testadas: 1** — T-033 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte)
- tarefas terminais no período, por classe: `migracao` 11, `pesquisa` 2 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **3** lote(s) registrado(s) — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **1** (idade mediana 3 dia(s)), aceitas/em tarefa 0 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=1 periodo=2026-08-13..2026-08-14 -->

## Tarefas

- total: **41**
- `cancelada`: 19
- `concluida`: 13
- `contexto_pronto`: 1
- `criada`: 7
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **16**
- oportunidades: 52, abertas 14, marcadas para lab 0
- pareceres bloqueantes: **4**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 14 |
| `conclusao-alem-da-amostra` | 2 |
| `passivo-cientifico` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **33**, mediana de **25.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 785h somadas em 41 passagens
- viva parada há mais tempo: **T-035** em `criada` há 0.9h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 785h | 41 | 19.1h |
| `resultado_entregue` | 33.5h | 14 | 2.4h |
| `bloqueada` | 14.5h | 20 | 0.7h |
| `montando_contexto` | 9.3h | 35 | 0.3h |
| `contexto_pronto` | 2.7h | 15 | 0.2h |
| `em_conformidade` | 2.6h | 5 | 0.5h |
| `reivindicada` | 2.3h | 14 | 0.2h |
| `contexto_pendente` | 1h | 35 | 0h |
| `em_revisao` | 0.9h | 14 | 0.1h |
| `executando` | 0.4h | 14 | 0h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

4 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: diretor

16 de 18 labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.

## research/projecoes/retrospectiva-2026-08-15.md

---
id: RETRO-2026-08-15
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Retrospectiva do fluxo — 2026-08-15

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-14** (pulso anterior) até **2026-08-15**
- **hipóteses testadas: 0** — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- contestadas, fora da conta: T-033 (`concluida`, bloqueante aberto) — resposta em disputa não é resposta
- tarefas terminais no período, por classe: `migracao` 15, `pesquisa` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **3** lote(s) no período + **7** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **3** (idade mediana 1 dia(s)), aceitas/em tarefa 0 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=0 periodo=2026-08-14..2026-08-15 -->

## Tarefas

- total: **41**
- `cancelada`: 19
- `concluida`: 17
- `contexto_pronto`: 1
- `em_revisao`: 3
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 84, abertas 36, marcadas para lab 0
- pareceres bloqueantes: **5**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 20 |
| `conclusao-alem-da-amostra` | 4 |
| `residuo-de-conserto` | 4 |
| `passivo-cientifico` | 2 |
| `regressao` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **37**, mediana de **24.3h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 808h somadas em 41 passagens
- viva parada há mais tempo: **T-034** em `em_revisao` há 12.4h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 808h | 41 | 19.7h |
| `contexto_pronto` | 54.8h | 22 | 2.5h |
| `resultado_entregue` | 38.4h | 21 | 1.8h |
| `em_revisao` | 19.6h | 21 | 0.9h |
| `bloqueada` | 14.5h | 20 | 0.7h |
| `montando_contexto` | 12.5h | 42 | 0.3h |
| `em_conformidade` | 5.8h | 9 | 0.6h |
| `reivindicada` | 2.7h | 21 | 0.1h |
| `contexto_pendente` | 1.2h | 42 | 0h |
| `executando` | 1.2h | 21 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

5 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038. Trabalho a jusante segue se apoiando no que esta contestado.

## research/projecoes/retrospectiva-2026-08-16.md

---
id: RETRO-2026-08-16
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Retrospectiva do fluxo — 2026-08-16

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-15** (pulso anterior) até **2026-08-16**
- **hipóteses testadas: 0** — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `migracao` 6 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **8** (idade mediana 2 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=0 periodo=2026-08-15..2026-08-16 -->

## Tarefas

- total: **52**
- `bloqueada`: 1
- `cancelada`: 20
- `concluida`: 18
- `contexto_pronto`: 3
- `criada`: 7
- `em_conformidade`: 1
- `falhou`: 1
- `reivindicada`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 113, abertas 35, marcadas para lab 2
- pareceres bloqueantes: **5**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 20 |
| `conclusao-alem-da-amostra` | 5 |
| `residuo-de-conserto` | 5 |
| `passivo-cientifico` | 2 |
| `regressao` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **39**, mediana de **23h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 975h somadas em 52 passagens
- viva parada há mais tempo: **T-045** em `criada` há 21.3h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 975h | 52 | 18.7h |
| `contexto_pronto` | 95.5h | 26 | 3.7h |
| `em_revisao` | 56.2h | 23 | 2.4h |
| `resultado_entregue` | 50.1h | 23 | 2.2h |
| `bloqueada` | 14.9h | 21 | 0.7h |
| `montando_contexto` | 12.8h | 46 | 0.3h |
| `em_conformidade` | 6.6h | 12 | 0.6h |
| `reivindicada` | 2.8h | 23 | 0.1h |
| `contexto_pendente` | 1.9h | 46 | 0h |
| `executando` | 1.4h | 22 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

5 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: curador

2 oportunidade(s) marcada(s) para virar lab e ainda sem lab.

### alta — dono: planejador

Dois pulsos consecutivos com ZERO hipotese testada (ate 2026-08-16). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.

## research/projecoes/retrospectiva-2026-08-18.md

---
id: RETRO-2026-08-18
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Retrospectiva do fluxo — 2026-08-18

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-16** (pulso anterior) até **2026-08-18**
- **hipóteses testadas: 6** — T-034 (`concluida`), T-042 (`concluida`), T-043 (`concluida`), T-044 (`concluida`), T-054 (`concluida`), T-060 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 6, `migracao` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **11** (idade mediana 4 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=6 periodo=2026-08-16..2026-08-18 -->

## Tarefas

- total: **64**
- `bloqueada`: 8
- `cancelada`: 20
- `concluida`: 25
- `contexto_pendente`: 6
- `criada`: 3
- `em_revisao`: 1
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 168, abertas 86, marcadas para lab 3
- pareceres bloqueantes: **5**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 44 |
| `residuo-de-conserto` | 13 |
| `passivo-cientifico` | 11 |
| `conclusao-alem-da-amostra` | 10 |
| `regressao` | 2 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **46**, mediana de **25.5h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 1339.6h somadas em 64 passagens
- viva parada há mais tempo: **T-040** em `bloqueada` há 49.7h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 1339.6h | 64 | 20.9h |
| `bloqueada` | 232h | 28 | 8.3h |
| `contexto_pronto` | 122.2h | 32 | 3.8h |
| `contexto_pendente` | 97.4h | 62 | 1.6h |
| `resultado_entregue` | 62.9h | 38 | 1.7h |
| `em_revisao` | 59.9h | 37 | 1.6h |
| `em_conformidade` | 34.4h | 23 | 1.5h |
| `montando_contexto` | 31.8h | 56 | 0.6h |
| `reivindicada` | 6.3h | 32 | 0.2h |
| `executando` | 2h | 32 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

5 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.

## research/projecoes/retrospectiva-2026-08-19.md

---
id: RETRO-2026-08-19
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# Retrospectiva do fluxo — 2026-08-19

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-18** (pulso anterior) até **2026-08-19**
- **hipóteses testadas: 4** — T-054 (`concluida`), T-060 (`concluida`), T-063 (`concluida`), T-065 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 4, `migracao` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **12** (idade mediana 4 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=4 periodo=2026-08-18..2026-08-19 -->

## Tarefas

- total: **68**
- `bloqueada`: 8
- `cancelada`: 20
- `concluida`: 27
- `contexto_pendente`: 10
- `contexto_pronto`: 1
- `em_conformidade`: 1
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 195, abertas 112, marcadas para lab 3
- pareceres bloqueantes: **7**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 59 |
| `residuo-de-conserto` | 17 |
| `conclusao-alem-da-amostra` | 12 |
| `passivo-cientifico` | 12 |
| `regressao` | 2 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **48**, mediana de **24.9h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 1353.2h somadas em 68 passagens
- viva parada há mais tempo: **T-040** em `bloqueada` há 62.5h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 1353.2h | 68 | 19.9h |
| `bloqueada` | 314.6h | 31 | 10.1h |
| `contexto_pendente` | 222.4h | 72 | 3.1h |
| `contexto_pronto` | 125.3h | 38 | 3.3h |
| `resultado_entregue` | 66.6h | 43 | 1.5h |
| `em_revisao` | 61.4h | 42 | 1.5h |
| `em_conformidade` | 36.5h | 26 | 1.4h |
| `montando_contexto` | 32.8h | 62 | 0.5h |
| `reivindicada` | 12h | 37 | 0.3h |
| `executando` | 2h | 37 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

7 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038, T-055, T-067. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.

## research/oportunidades/OP-055-recriacao-de-tarefa-zera-o-relogio-de-parada-e-o-gargalo-cri.md

---
id: OP-055
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: revisao do sistema de papeis, 2026-08-14
criado_em: 2026-08-14
atualizado_em: 2026-09-01
---

# OP-055 — recriacao de tarefa zera o relogio de parada e o gargalo criada cresce sem disparar fila-parada

## Oportunidade

O achado `fila-parada` de `retrospectiva.js` mede horas paradas da tarefa **viva** (limiar
72h); cancelar e recriar — T-025..T-031 viraram T-036..T-041 por OP-041 — zera esse
relógio, e o gargalo real, espera acumulada em `criada`, cresceu três retrospectivas
seguidas sem disparar nada: 193.5h (`retrospectiva-2026-08-12.md`), 543.9h (13), 785h
(14). Duas medidas do mesmo fato e nada compara a tendência entre elas.

## Por que vale

O gargalo nº 1 do fluxo é invisível ao próprio alarme que existe para vê-lo: T-036..T-041
estão em `criada` com um único evento cada e nenhum achado as nomeia, porque o relógio
delas nasceu de novo na recriação. Enquanto isso a espera acumulada quadruplicou em dois
dias. Sem o conserto, a resposta padrão a tarefa mal formulada — cancelar e recriar — é
também o jeito de esconder fila parada do alarme.

## Custo estimado

Pequeno-médio: `retrospectiva.js` já grava marca legível por máquina na projeção (a do
pulso); a mesma técnica guarda a espera acumulada por estado e um achado dispara quando o
mesmo estado cresce em N retrospectivas consecutivas, ou quando a soma cruza um limiar
declarado em `LIMIARES`.

## Critério de morte

Regenerar a retrospectiva com o histórico atual: se nenhum achado nomear o gargalo
`criada` com a série crescente das três medições, a tarefa derivada falhou.

## Busca de duplicata

Buscado "criada", "gargalo", "parada", "relogio" em `research/oportunidades/`: OP-041
corrigiu as tarefas geradas com critério contraditório, não o alarme; OP-016/OP-021 tratam
de bundle e de rota de escrita. Nenhuma OP viva sobre o relógio de parada ou a tendência
entre retrospectivas.

## Evidência nova — 2026-08-16, arquiteto (protocolo de oportunidades §7)

Acrescentada nesta linha, e não como segunda oportunidade: o objeto é o mesmo.

**O que foi medido**, lendo `research/tarefas/*/eventos/` (último evento de cada tarefa) e
`despertar.js` sem `--reservar` (nenhum estado tocado):

| estado | tarefas | espera do mais antigo |
|---|:--:|:--:|
| `criada` | 7 | **21,0 h** (T-045..T-049) |
| `contexto_pronto` | 3 | **16,3 h** (T-050) |
| `contexto_pendente` | 1 | 0,2 h |

**A seleção não é a causa.** `despertar.js` serve ordem executável aos quatro atores:
`agente-1` → T-044 (`montador-contexto`), `agente-3` → **T-050 (`agente-cientifico`)**,
`agente-2` e `agente-4` → T-034 (`revisor-integrador`). A fila está servida; o que não
acontece é a invocação dos atores.

**O que isto acrescenta ao enunciado desta oportunidade:** o critério de morte aqui declarado
nomeia só o gargalo `criada`. `contexto_pronto` acumula junto — 3 tarefas, 10,3 h a 16,3 h,
incluindo a T-050 de **prioridade 0 por ordem do dono**, parada há 16,3 h com bundle
congelado. Instrumentar apenas `criada` deixaria essa espera invisível pelo mesmo motivo que
a de `criada` é invisível hoje. Sugestão para `T-047`: a marca por estado deve cobrir **todo
estado pré-execução**, não o primeiro.

**Registrado sem afirmar defeito:** na leitura sem `--reservar`, T-034 foi servida a dois
atores no mesmo papel (`agente-2` e `agente-4`). Não foi verificado se `--reservar` os
separa — verificar exigiria criar lease real, e nenhuma agenda está rodando. Fica como
observação, não como achado.

**Origem:** medida ao registrar `OP-105`/`T-052`, quando a T-052 entrou numa fila em que a
tarefa p0 anterior já esperava 16 h.

## Decisão

**Aceita pelo planejador em 2026-08-15.** Encaminhada para `T-047`.

## research/oportunidades/OP-367-bundle-de-t-072-montado-em-24-ago-congela-projecoes-de-12-a-.md

---
id: OP-367
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-072 / RES-T-072 secao 9.4, conferido em parecer de agente-3
papel_alvo: montador-contexto
criado_em: 2026-08-24
medido_em:
  - research/tarefas/T-072/bundle/prova-contexto.md@71a7f704bf3c
atualizado_em: 2026-09-01
---


# OP-367 — bundle de T-072 montado em 24/ago congela projecoes de 12 a 19/ago e omite as de 20 e 21/ago sem nenhuma linha de exclusao: fonte existente sai silenciosa

## Oportunidade

`prova-contexto.md` do bundle de T-072 tem tres tabelas — Fontes incorporadas, Exclusoes e
Referencias nao resolvidas — e `research/projecoes/retrospectiva-2026-08-20.md` e
`retrospectiva-2026-08-21.md` nao aparecem em nenhuma das tres, embora existissem no disco
no instante da montagem.

## Por que vale

Medido, com os comandos:

- `ls -l --time-style=full-iso research/projecoes/retrospectiva-2026-08-2*.md` →
  `retrospectiva-2026-08-20.md` (4872 B, mtime 2026-08-20 08:06:29 -0300) e
  `retrospectiva-2026-08-21.md` (5460 B, mtime 2026-08-21 15:19:30 -0300);
- `ls -l --time-style=full-iso research/tarefas/T-072/bundle/prova-contexto.md` →
  mtime **2026-08-24 18:55:06 -0300**, isto e, tres e quatro dias depois de as duas
  projecoes existirem;
- `sed -n '1,60p' research/tarefas/T-072/bundle/prova-contexto.md` → Fontes incorporadas
  lista `RETRO-2026-08-12` a `RETRO-2026-08-19` (sete arquivos, sem 17/ago); Exclusoes tem
  sete linhas e nenhuma sobre projecao; Referencias nao resolvidas tem duas linhas, e a
  unica sobre projecao e a de 17/ago, que **nao existe** no disco.

A omissao e diferente das que `OP-213` e `OP-251` medem — a proposta 4 de `PROP-T-072` as
nomeia como parentes, e nenhuma das duas cobre este caso: `OP-213` mede bundle que **nao
congela** ferramenta que o papel exige, e `OP-251` mede que a allowlist da outbox pode ser
ampliada e as instrucoes dizem que nao pode. Aqui nao ha registro nenhum, e as tres tabelas
juntas afirmam,
por construcao, que a serie de projecoes disponivel termina em 19/ago. O executor de T-072
validou o alarme contra uma serie que termina cinco dias antes do dia em que trabalhou, e
RES-T-072 secao 9.4 registra que ele so notou os dois arquivos por `ls` incidental.

O que se perde ao nao consertar: dois pontos medidos ficam invisiveis a toda tarefa montada
depois deles, e a diferenca entre "fonte nao existe", "fonte excluida por motivo" e "fonte
esquecida" fica ilegivel no unico documento que existe para torna-la legivel.

## Custo estimado

Baixo a medio. O montador ja enumera o diretorio para escolher fontes; falta a regra de que
arquivo do mesmo padrao de nome nao incorporado cai obrigatoriamente em Exclusoes com motivo.

## Critério de morte

Remontar o bundle de T-072 com a regra e conferir as tres tabelas. Se
`retrospectiva-2026-08-20.md` e `-21.md` continuarem ausentes das tres, a tarefa derivada
falhou. Se aparecerem em Exclusoes **sem motivo escrito**, tambem falhou — carimbo em branco
nao e registro.

## Busca de duplicata

`grep -rl "prova-contexto" research/oportunidades/` devolveu 10+ documentos; abertas
`OP-213` e `OP-251`, as duas que a proposta 4 de `PROP-T-072` nomeia como parentes, e lidos
os enunciados de `OP-095`, `OP-101` e `OP-104`, os outros tres que citam bundle no titulo.
Nenhum mede omissao **silenciosa** de fonte que existe no disco. Sem duplicata.

## Decisão

**Consertado.** O papel `montador-contexto` está aposentado desde 2026-08-25 (montagem virou
etapa 0 de `agente-cientifico`), então a norma entrou em
`research/governanca/papeis/agente-cientifico.md`, seção 0.3 "O que entra no bundle": fonte que
existe no disco no instante da montagem e não entra no bundle cai obrigatoriamente em
`Exclusões` com motivo escrito — inclusive em bloco, para uma série inteira, mas nunca em
silêncio. Citado o caso medido (bundle de `T-072` de 24/ago: `Fontes incorporadas` listava
`RETRO-2026-08-12`..`19` e nenhuma das três tabelas mencionava `retrospectiva-2026-08-20.md`
nem `-21.md`, já existentes havia 3-4 dias).

Não remontei o bundle de 24/ago (histórico, `AGENTS.md` §2.4 não reescreve). Achado colateral,
conferido: o próprio `T-072` já foi remontado depois (`manifesto-montagem.md` de 25/ago, para o
reescopo de `RC-T-072`/`OP-371`) e essa montagem nova **já** declara a exclusão corretamente —
`## Exclusões` tem a linha "séries e projeções do experimento original | o reescopo proíbe nova
medição e escolhe a saída textual e de severidade do parecer". Não foi efeito desta norma (é
anterior a ela), mas confirma que a prática de declarar em bloco, com motivo, já era viável e
passa a ser exigida por escrito.

**Fechada por cima de `RC-T-072`** (bloqueante, `--mesmo-com-parecer`): aquele parecer é sobre
outro defeito (`gargalo-espera-recente` confundir média com mediana), não relacionado à omissão
de fonte no bundle que esta oportunidade mede.

## research/revisoes/RC-T-073-a-mudanca-reproduz-integralmente-na-raiz-viva-e-nos-seis-con.md

---
id: RC-T-073
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-073
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RC-T-073 — a mudanca reproduz integralmente na raiz viva e nos seis controles, mas os artefatos que a sustentam nao estao no repositorio e o teste pre-registrado nao podia falhar

## Contrato e execução

**Promete** (`tarefa.md`): separar em dois achados as duas grandezas que
`retrospectiva.js:407-413` fundia, para que o gargalo por estado seja nomeavel sem depender
do portao de `paradas`. Criterio de morte no front matter: rodada com
`vazao.gargalo.estado == "criada"` e zero paradas acima de 72h que ainda nao produza achado
contendo a palavra `criada`.

**Mede** (`RES-T-073`): na raiz viva, gargalo `criada` / 1360,3 h / 73 passagens / 18,6 h,
20 paradas vivas, maior 50,6 h, zero acima de 72 h, e achados contendo `criada` indo de 0
para 1. Mais seis controles de decisao sobre `achados()` e uma reproducao ponta a ponta em
raiz sintetica (200,1 h / 12 passagens / 16,7 h).

**Reproduzi por conta propria**, e o nucleo bate. `node research/ferramentas/retrospectiva.js --json true`
na raiz viva devolve, hoje:

| grandeza | RES-T-073 | minha medicao |
|---|---|---|
| `vazao.gargalo` | `criada` / 1360,3 / 73 / 18,6 | identico |
| paradas vivas | 20 | 20 |
| maior parada | 50,6 h | 51,0 h (relogio andou) |
| paradas >= 72 h | 0 | 0 |
| chaves de `achados` | `ma-formulacao`, `bloqueios-abertos`, **`gargalo-por-estado`**, `op-para-lab` | identico |
| achados contendo `criada` | 1 | 1 |
| tarefas vivas em `criada` | 0 | 0 |

O "antes = 0" nao precisa de rodada: no fonte congelado em
`bundle/arquivos/research/ferramentas/retrospectiva.js`, `const g = m.vazao?.gargalo` estava
DENTRO de `if (presas.length >= LIMIARES.tarefasParadas)`, com `tarefasParadas: 3` e
`presas = []`. Nenhum outro texto de achado interpola nome de estado. O zero e estrutural,
nao amostral.

**A lacuna** e de sustentacao, nao de conteudo: as secoes de evidencia mais fortes (6.1, 6.2,
e as tabelas de 2 e 4) citam artefatos — `scratchpad/controles.js`, `base-real.json`,
`pos-real.json`, a raiz sintetica — que nao existem no repositorio. E o teste pre-registrado,
tomado sozinho, nao podia falhar. Detalhado abaixo.

## Achados

### 1 — `menor` — a evidencia de 6.1 e 6.2 nao e regeneravel: o programa que a produziu nao esta no repositorio

`RES-T-073` secao 6.1 diz *"Rodei seis casos construidos, por `node scratchpad/controles.js`"*,
e 6.2 descreve uma raiz sintetica de 12 tarefas montada pela CLI. Medido:

    ls scratchpad/                      -> No such file or directory
    ls research/tarefas/T-073/outbox/   -> propostas.md, resultado.md
    git status --porcelain              -> vazio

Nenhum dos quatro artefatos citados sobreviveu. Para conferir 6.1 tive de **reimplementar o
metodo a partir da prosa** — que e exatamente a assinatura de `OP-109`, aberta e roteada a
este papel. Reimplementei chamando `achados()` diretamente, e **as seis linhas reproduzem**:

| caso | `gargalo-por-estado` | `fila-parada` | `fila-parada` cita "acumula espera" | estado nomeado |
|---|---|---|---|---|
| C1 gargalo `criada`, paradas 50,6/12,0 | baixa/registro | nao | n/a | `criada` |
| C2 gargalo `criada`, paradas 99,9/80,1/73,0 | baixa/registro | alta | **false** | `criada` |
| C3 `gargalo: null` | nao | nao | n/a | n/a |
| C4 `passagens: 0` | nao | nao | n/a | n/a |
| C5 `vazao` ausente | nao | nao | n/a | n/a |
| C6 gargalo `bloqueada`, zero paradas | baixa/registro | nao | n/a | `bloqueada` |

Igual a tabela de 6.1, incluindo o ponto de C2 — os dois achados saem juntos e o texto de
`fila-parada` perdeu a frase do gargalo. **Por isso o achado e `menor` e nao `maior`:** a
prosa foi suficiente para reconstruir, e a conclusao nao cai. O que nao consegui reconstruir
a custo comparavel foi 6.2, entao a segunda escala que sustenta o R2 fica sob palavra.

*Menor conserto:* copiar `controles.js` e o script da raiz sintetica para `outbox/`, ou colar
os dois integrais no corpo do resultado. Nada de novo precisa ser medido.

### 2 — `menor` — o teste pre-registrado da secao 4 nao podia falhar dada qualquer implementacao correta

O texto do achado novo interpola `g.estado` (`retrospectiva.js:433`). Logo, "existe achado
contendo a palavra `criada`" e consequencia **sintatica** de "o gatilho abriu numa raiz cujo
gargalo e `criada`" — nao ha implementacao que abra o gatilho e nao contenha a palavra. O que
a secao 4 demonstra e que o gatilho abre; ela nao e medicao independente disso.

Isto **nao e defeito do executor**: o criterio vem do front matter de `tarefa.md`, e nao
reescreve-lo foi a conduta certa (`revisor-critico.md` secao 10). Tambem nao invalida nada,
porque C6 existe: trocar o gargalo para `bloqueada` muda a palavra emitida, o que separa
"nomeia o estado medido" de "imprime a constante `criada`". C6 e a medicao que da conteudo a
afirmacao, e ela esta na entrega.

*Menor conserto:* uma frase na secao 4 dizendo que a passagem do criterio verifica o gatilho,
e apontando C6 como o controle que a torna nao-tautologica.

### 3 — `menor` — a secao 7 declara uma propriedade decisiva que o achado novo, por escolha, nao ganhou

A secao 7 argumenta que achado difere de corpo de projecao porque *"carrega `severidade` e
`dono`, entra na lista que `main()` ecoa, e e o unico material que `emitir()` consegue
transformar em oportunidade"*, e fecha com *"Corpo de projecao nao vira fila"*. Sao tres
propriedades. O achado novo nasce `severidade: "baixa"`, e `EMITEM = new Set(["alta", "media"])`
(linha 473) faz `emitir()` descarta-lo na linha 484. Ele ganhou duas das tres, e **nao** a
terceira — a que o proprio paragrafo elege como decisiva. Pelo criterio escrito em 7, o
gargalo continua nao virando fila.

A conclusao nao cai, porque a secao 3 declara a escolha, justifica (o limiar e objeto
declarado de T-072) e o titulo do resultado promete "gatilho proprio", nao "achado acionavel".
O defeito e que o argumento de 7, como escrito, prova mais do que a entrega entrega.

*Menor conserto:* em 7, dizer quais das tres propriedades o achado novo ganhou e qual fica
pendente de T-072.

## Explicação rival

A mais barata que produz o mesmo resultado: **o achado passou a sair sempre**. O gatilho
`g && g.passagens > 0` e verdadeiro em qualquer raiz com ao menos uma transicao, entao o
1-contra-0 da secao 4 seria observado mesmo que "populacoes disjuntas" (`OP-223`) fosse
explicacao errada — bastaria ter tirado o `if`. Os controles nao a excluem: C3, C4 e C5 sao
os casos degenerados (`gargalo: null`, `passagens: 0`, `vazao` ausente), que num repositorio
vivo nao ocorrem.

**Ela nao e bloqueante porque a entrega ja recuou a ela.** A secao 3 diz, literalmente, que
*"o gatilho novo e a existencia da medida, e nao um limiar numerico"*, e chama isso de limite
de escopo. A rival, portanto, nao e alternativa a tese — e a tese, dita sem enfeite. O que ela
mostra e o preco: um achado que dispara sempre carrega zero informacao por si, e vira custo
fixo de toda projecao ate T-072 fixar o corte. Registro isso como o passivo que T-072 herda,
e nao como defeito desta entrega.

Rival descartada, esta: *"o gargalo nao aparecia porque estava cego"*. A propria entrega a
derrubou na secao 7 e eu reproduzi a medicao — a linha do gargalo esta nas SETE projecoes de
12 a 19/ago (193,5 h/34 ate 1353,2 h/68) e `sed -n '/^## Achados/,$p' | grep -c criada`
devolve **0 nas sete**. O defeito era mais estreito do que a leitura corrente de `OP-224`, e a
entrega reportou isso contra o proprio interesse.

## O que não caiu

- **o gatilho proprio existe e e independente**: `retrospectiva.js:424-433`, fora do `if` de
  `presas`, sem ler `vazao.paradas` em ponto nenhum. Conferido no fonte vivo;
- **os numeros da raiz viva**, todos reproduzidos hoje: 1360,3 / 73 / 18,6, 20 paradas, zero
  acima de 72 h, 1 achado contendo `criada`, zero tarefas vivas em `criada`;
- **a aritmetica**: 1360,3 / 73 = 18,63 -> 18,6; 200,1 / 12 = 16,68 -> 16,7; 72 - 50,6 = 21,4;
- **a separacao das duas grandezas**: em C2, com os dois gatilhos abertos, os dois achados
  saem e `fila-parada` **nao** contem mais "acumula espera". Nao ficaram duplicadas;
- **a anomalia da secao 7**, reproduzida pelos dois comandos que ela declara;
- **execucao sem efeito colateral**: `--json true` retorna na linha 599, antes da gravacao das
  601-603; `research/projecoes/` continua com sete projecoes e nenhuma de 20/ago;
- **`EMITEM` inalterada** na linha 473, como a entrega declarou que deixaria;
- **honestidade da entrega**: reportou a anomalia da secao 7 antes de interpreta-la, declarou
  a limitacao de metodo da secao 10, e nao promoveu claim nem releitura de `OP-224`;
- **pergunta 9 (ausencia sobre fonte externa)**: nao se aplica. As afirmacoes de ausencia da
  entrega sao internas e vem acompanhadas do comando que as mede;
- **gate de tautologia (papel, secao 3)**: nao se aplica. Nao ha formula fechada sobre
  quantidade aritmetica aqui — o objeto e uma condicao de fluxo de controle.

Nenhum achado bloqueante. A conclusao, no escopo em que foi escrita — *o gargalo por estado
passou a ter gatilho proprio, separado do portao de `paradas`* — **se sustenta**.

## Oportunidades

Confirmei as duas propostas do executor (`propostas.md`, decididas por `agente-3`) e abri uma
terceira, que medi ao revisar:

- **OP-228** (`defeito` / `residuo-de-conserto`, papel-alvo `montador-contexto`) — o bundle de
  `agente-cientifico` congela o alvo da edicao mas nao o contrato da cadeia de eventos, e com
  isso raiz sintetica com eventos posicionados no tempo fica inconstruivel;
- **OP-229** (`registro`, papel-alvo `revisor-critico`) — o gargalo era impresso no corpo das
  sete projecoes e nunca foi achado em nenhuma, e a distincao nao esta escrita em protocolo;
- **OP-230** (`defeito` / `divergencia-nao-comparada`, papel-alvo `revisor-critico`) —
  `melhoria-continua.md:66,71` define `## Achados` como "um item por defeito de processo" e diz
  que "cada achado vira oportunidade tipada, tipo `defeito`", e `achados()` ja emite 3
  `registro` em 10 e 2 severidades fora de `EMITEM`. **Anterior a T-073** (`op-para-lab` e
  `labs-sem-objeto` ja eram assim), e por isso oportunidade e nao achado contra esta entrega.

Nao abri oportunidade para o `ator` ausente do front matter deste proprio parecer: `OP-108`
mede exatamente isso e continua aberta.

## Menor conserto

O parecer nao e bloqueante, entao nao ha bloqueio a levantar. Os tres consertos, em ordem de
custo: copiar `controles.js` e o script da raiz sintetica para `outbox/` (achado 1); uma frase
na secao 4 apontando C6 (achado 2); uma frase na secao 7 separando as tres propriedades do
achado (achado 3). Nenhum exige medicao nova.

## research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md

---
id: RC-T-114
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-114
ator: agente-2
severidade: maior
estado: aberta
origem: T-114 revisao critica de merito
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-114 — as 25 grades reproduzem byte a byte sob implementacao independente e a rival do arredondamento cai em 1000 de 1000 seeds, mas o unico episodio positivo e a recuperacao de uma parada de 64,04 h da propria agenda (3x a segunda maior lacuna, com chegadas no minimo de 5 por dia) e nao a inundacao de fila que a secao 7.5 declara

## Contrato e execução

**O que a entrega promete afirmar.** Que existe ao menos uma grade de instantes fora do
conjunto definidor em que o argmax de `Q` sobre os sete `W` é um `W` que `C2` reprova — isto
é, que `C2` chega a mudar a seleção — e, por consequência, que a metade *empírica* da
explicação rival de `RC-T-113` achado 2 ("argmax em `W` pequeno") é regularidade e não
necessidade.

**O que o artefato de fato mede.** Replay determinista de `vazaoAsOf` sobre uma cadeia
congelada de 1.296 eventos, em 25 grades pré-registradas no bundle, com dois controles (N0
estrutural, N1 de permutação com 200 seeds por grade). O critério de morte não dispara: em
`S19` e `S20` o argmax é `W = 10d`, cobertura mediana `0,688`, reprovado por `C2`, com corte
em `5d`.

**Reproduzi a medição inteira por implementação independente**, escrita a partir das
definições de `RES-T-114` §1.3 e dos "Dados transcritos 1/2" das Instruções, sem copiar
`medir-c2-selecao.js`. Ela reproduz o ground truth 68/68 e os valores de `S16` a `S20` célula
a célula. **A execução está correta.** A lacuna não é de medição.

**A lacuna é de caracterização do regime.** A entrega nomeia o episódio positivo como *"uma
inundação da fila"* (§7.5) e *"um surto de fila"* (§10 limitação 1), e é dessa nomeação que
saem a limitação 1, o teste de replicação que a §7.5 propõe (*"o mesmo surto deveria produzir
o mesmo efeito em outro período de inundação da fila"*) e o argumento de transferência da
§11. Medido na própria cadeia congelada, o episódio não é uma inundação: é a **recuperação de
uma parada de 64,04 h da agenda**, e as chegadas naquele período estavam no mínimo da série.

## Achados

### Achado 1 — `maior`. O episódio positivo é a recuperação de uma parada de 64,04 h da própria agenda, não uma inundação de fila; a §7.5 nomeia o regime errado e o teste de replicação que ela propõe mira o objeto errado

**Medido sobre `outbox/tabelas/cadeia_congelada.csv`, a única entrada do replay.**

1. **A maior lacuna da cadeia inteira tem `64,04 h`** — de `2026-08-22T00:27:46.386Z` a
   `2026-08-24T16:30:10.873Z`. A segunda maior tem `21,15 h`. A parada é **3,03x** a segunda
   e é um outlier isolado, não a cauda de uma distribuição;
2. **`2026-08-23` tem ZERO eventos** e `2026-08-22` tem 6, contra 157 em 20/ago e 110 em
   21/ago. Depois: 178 em 24/ago e 211 em 25/ago;
3. **Não houve inundação de chegadas.** Tarefas com primeiro evento: **5** em 24/ago e **5**
   em 25/ago, contra 27 em 12/ago, 17 em 20/ago e 12 em 21/ago. Os 374 eventos da janela do
   episódio são backlog **drenando**, não trabalho **chegando**.

**O mecanismo, e é o que liga a parada ao argmax.** Os instantes de `S19` são
`2026-08-24T15:00Z` a `2026-08-25T15:00Z`. O primeiro deles cai **antes** da retomada
(`16:30:10Z`), e é por isso que `W = 0,5/1/2` têm `n = 0` ali. Depois da retomada, as janelas
estreitas enchem-se só de fechamentos cuja duração é a própria parada — `s = 42 a 50,5 h`,
quase constante, logo `Q ~ 1,07`. `W = 10d` é a janela cujo `media_recente_horas` ainda está
**em trânsito**: vai de `7,4 h` (fechamentos pré-parada) a `25 h`, dispersão `P75/P25 = 1,82`,
a maior das sete. **O argmax em `10d` é a assinatura do transiente de recuperação, e a largura
da janela decide qual `W` ainda não saturou.**

**Por que isto reduz o escopo, e o que sobrevive.** A afirmação determinista — *"em `S19` e
`S20`, `C2` mudaria a seleção de `10d` para `5d`"* — **sobrevive**: eu a reproduzi. A
afirmação de *regime* não sobrevive como escrita, e com ela caem três derivações:

- o teste de distinção da §7.5 (*"outro período de inundação da fila"*) mira um objeto que a
  série não contém e que não é o objeto certo: o certo é **outra parada de duração
  comparável**, e a cadeia congelada não tem nenhuma — a segunda maior é `21,15 h`, um terço;
- a limitação 1 da §10 (*"não há réplica, e o dado congelado não contém outro surto
  comparável"*) está certa na conclusão e errada na razão, e a razão certa é mais forte:
  não é que falte um segundo surto, é que o evento é **único por construção** na série;
- a §11 transfere a "estrutura abstrata" invocando o regime; com o regime renomeado, a
  transferência precisa dizer que a quebra da monotonia empírica foi observada **em um
  transiente de retomada**, não em operação.

**Menor conserto** (não altera nenhuma medição, nem a tabela da §3): reescrever a §7.5 para
declarar a parada de `64,04 h` com as três medições acima; trocar o teste de distinção por
*"outra parada de duração comparável, que a cadeia congelada não contém"*; e acrescentar à
§10 limitação 1 a frase que o dado sustenta — o efeito vive no transiente de recuperação de
uma parada que é 3x a segunda maior lacuna da série.

### Achado 2 — `menor`. O critério de sucesso da §1.5 é satisfeito com probabilidade próxima de 1 sob o próprio modelo nulo da entrega, e a §9 carimba `passou` sem publicar esse número

O critério de sucesso é *"existe **pelo menos uma** das 25 grades ... em que o argmax de `Q`
seja um `W` que `C2` reprova"*. A entrega mede `theta` — a fração de seeds de N1 em que o
argmax cai acima do corte — e publica `theta` grade a grade na tabela da §3.

**A grade que a §3.2 nomeia como o caso de sucesso é `S19`, e a mesma tabela lhe atribui
`theta = 0,270`.** Isto é: sob permutação de rótulo, `S19` sozinha produz um argmax
inadmissível em **27% das realizações**. Esta leitura não depende de independência entre
grades — é uma grade, o seu próprio `theta`.

Tomando as 25 `theta` como independentes (o que **não** são, e a entrega diz isso corretamente
na §5), `P(nenhuma grade inadmissível | nulo) = 0,000693`, logo o critério de sucesso é
satisfeito por acaso em **99,93%** das realizações. Registro o número com a ressalva de
independência que a própria entrega impõe, e por isso o achado é `menor` e repousa no `theta`
de `S19`, que não precisa dela.

**A entrega chega perto e para.** A §5 mede que `2/25 = 0,080` observado é **menor** que
`0,247` esperado sob o nulo e declara que *"a leitura que esse poder autoriza é a oposta da
que parece"*; a §9 diz que `passou` significa *"apenas que a execução satisfez o critério
pré-registrado"*. O que falta é ligar as duas: o critério pré-registrado que `passou`
certifica é um critério que o acaso satisfaz. Por isso é `menor` e não `maior` — a conclusão
já está hedgeada nas §8 e §13, e nenhuma afirmação da entrega depende de o critério
discriminar.

**Menor conserto:** acrescentar uma linha à §9, ao lado de `passou`: *"o critério de sucesso
da §1.5 é satisfeito por `S19` sozinha em 27% das seeds de N1, e portanto satisfazê-lo não é
evidência; o resultado que vale é a afirmação determinista da §3.2, não o carimbo `passou`."*

### Achado 3 — `menor`. A premissa da §7.2 está errada: a proximidade dos `Q` não é imprecisão dos `Q`, e a rival do arredondamento cai em 1000 de 1000 seeds

A §7.2 declara *"o teste que falta"* — perturbar `s` na ordem do arredondamento de `horas()`
(`0,05 h`) — e não o faz, corretamente, por não estar pré-registrado. Mas a razão que ela dá
para o teste importar não se sustenta: ela vai de *"os sete `Q` cabem entre `1,00` e `1,82`"*
(proximidade) para *"a distância entre 'o argmax é inadmissível' e 'o argmax é `5d`' é da
ordem de `0,3` em `Q`"* (fragilidade). São coisas diferentes. Cada `Q` é uma razão de
quantis de valores de `s` entre `7,4` e `50,5 h`; uma incerteza de `0,05 h` propaga para
`Q` na ordem de `0,5%`, isto é, cerca de `0,009` em `Q(10d) = 1,82` — cerca de **30x menor**
que a margem de `0,30` para o segundo colocado.

**Rodei o teste como crítico** (papel §2 pergunta 2 e §6): `s(W,t) + U(-0,05; +0,05)` por
célula, 1.000 seeds, `mulberry32`, sobre os valores de `s` que a minha reimplementação
produziu. **`S19`: argmax permanece `10d` e inadmissível em 1000/1000. `S20`: 1000/1000.** A
explicação rival do arredondamento **não sobrevive** — o resultado positivo não é artefato do
quantum do instrumento.

Isto **não substitui `T-115`**, criada nesta rodada a partir da proposta 1 do executor: aquela
é pré-registrada, tem o seu próprio critério de morte (`< 50%` de seeds implica falha) e é o
registro canônico. Declaro o limite do meu teste: ele é *post hoc*, usa perturbação
independente por célula (que é o modelo da proposta, mas não o único), e a minha implementação
não é a que `T-115` vai congelar.

**Menor conserto:** trocar, na §7.2, a justificativa *"a distância ... é da ordem de `0,3` em
`Q` num intervalo total de `0,8`"* por *"os sete `Q` são próximos entre si, mas cada `Q` é
determinado a cerca de `0,5%` pelo arredondamento de `s`; o teste de perturbação é barato e
vale como confirmação, não como dúvida sobre a §3.2"*.

**Correção datada de 2026-09-01 (`OP-479`) — o `0,5%` acima está alto por um fator exato
`√3`.** Não apago o número original (`AGENTS.md` §2.4: clarifica com nota, não se reescreve).
A conta usou a semi-amplitude `0,05` de `U(-0,05;+0,05)` como se fosse o desvio-padrão dessa
uniforme; o desvio-padrão correto é `0,05/√3 = 0,028868`. Propagando em quadratura sobre
`P25 = 13,7` e `P75 = 25` (que com `m = 5` caem exatamente sobre ordens estatísticas, sem
interpolação):

- com a semi-amplitude (errado): `0,05 · √(1/13,7² + 1/25²) = 0,4162%` — arredonda para o
  `0,5%` publicado acima;
- com o desvio-padrão correto: `0,028868 · √(1/13,7² + 1/25²) = 0,2403%`, razão exata
  `0,4162/0,2403 = 1,7321 = √3`.

Em `Q(10d) = 1,82`: `0,2403% × 1,82 = 0,00438`, contra `0,00420` medido em `RES-T-115` §7.1
(4.000 seeds, `S19`) — diferença `4,3%`, dentro dos `10%` que validariam a causa apontada.
`agente-3`, revisor de `T-115`, reconferiu de forma independente e chegou aos mesmos dois
números (`0,2403%`/`0,4162%`, razão `√3`).

**O número corrigido torna o achado mais forte, não mais fraco:** a margem de seleção entre
`S19`/`S20` e a segunda colocada passa de `~33` desvios-padrão analíticos (com o `0,5%`
errado) para `~71` (com o `0,2403%` correto).

## Explicação rival

Construí duas, e as duas foram **testadas**, não argumentadas:

1. **"O argmax em `10d` é ruído do arredondamento de `horas()`."** É a mais barata, e é a que
   a própria §7.2 levanta. **REFUTADA** — 1000/1000 seeds mantêm `10d` inadmissível em `S19` e
   em `S20` (achado 3). Registro como refutada e não como não-excluída;
2. **"O argmax em `10d` não mede dinâmica de fila nenhuma: mede que `W = 10d` é a única janela
   que ainda não saturou depois de uma parada de 64 h da agenda."** **PROCEDE, e não foi
   excluída pela entrega** — é o achado 1. Ela não contradiz a afirmação determinista da §3.2,
   que eu reproduzi; ela *explica* a quebra da monotonia empírica e, ao explicá-la, renomeia o
   regime em que a entrega diz que o resultado vive. É por isso que o achado é `maior`
   (escopo) e não `bloqueante` (conclusão).

Uma terceira, considerada e **descartada por medição**: *"a projeção congelada de 1.296 eventos
perdeu os eventos de 22–23/ago e a parada é artefato do bundle"*. Contei os eventos vivos em
`research/tarefas/*/eventos/*.md` dia a dia: `2026-08-22 = 6`, `2026-08-23 = 0`, idênticos à
projeção em **todos** os dias até 26/ago, onde a viva tem 79 contra 71 congelados — os 8 de
diferença são posteriores ao congelamento (`14:05:36.457Z`), inclusive os meus. **A projeção é
fiel e a parada é real.**

## O que não caiu

Ataquei a entrega por reprodução independente e por dois modelos rivais. Sobreviveu:

- **os 12 digests do bundle.** `find bundle/arquivos -type f -exec sha256sum {} +` casa
  **12 de 12** com a tabela "Fontes incorporadas" de `prova-contexto.md`; `contexto.md` e
  `tarefa.md` casam com `contexto_sha256` e `tarefa_sha256`;
- **os digests da outbox**, byte a byte: `medir-c2-selecao.js` `1a4f5859...` (21.352 B),
  `medicao.txt` `22d5a540...` (36.708 B), `cadeia_congelada.csv` `af09e376...` (57.505 B);
- **o congelamento do pré-registro.** A receita da §1.8 reproduz
  `19ef4fd26e533f008bfe3adb123f5857af679318ca76239e432f8d4ddce1aa63` em 12.712 B, exatamente o
  publicado na §1.9. O defeito de `RC-T-107` achado 3 — hash impresso dentro da região que
  autentica — **não** se repete aqui: a sentinela está acima do valor, e a receita funciona;
- **o ground truth, sob terceira implementação.** Escrevi `Q`, `C2`, o quantil tipo 7 e
  `vazaoAsOf` a partir das definições, sem copiar o programa do executor, e obtive as 68
  células da grade primária idênticas: `n` por instante, coberturas medianas
  (`0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`) e
  `Q` (`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`);
- **o resultado positivo, célula a célula.** `S19`: argmax `10d`, `Q = 1,82`, cobertura
  `0,688`, reprovado; segundo `7d`, `Q = 1,52`, cobertura `0,504`, reprovado; corte `5d`. `S20`:
  argmax `10d`, `Q = 1,40`, cobertura `0,688`; segundo `7d`, `Q = 1,32`, cobertura `0,542`. Os
  sete `Q` de `S19` (`1,82/1,52/1,50/1,16/1,12/1,07/1,07`) e de `S20`
  (`1,40/1,32/1,31/1,12/1,06/1,06/1,00`) saem idênticos aos da §7.2, **inclusive o empate
  exato de `S20` em `1,06` entre `W = 1` e `W = 2`** que só o desempate separa;
- **`S17`, `S18` e `S16`.** `S17`/`S18` com argmax `3d` admissível e segundo `10d` inadmissível,
  corte `7d`; `S16` com argmax `2d` e `m = 2`, admissível por `C2` puro e reprovado pela guarda
  — exatamente a divergência (a)/(b) que a tabela da §3 marca;
- **N0.** O conjunto admissível é prefixo em todas as grades que reconstruí, e a cobertura é
  não-decrescente em `W`. A propriedade 2 de `RES-T-113` §1.2 se sustenta no dado novo;
- **a honestidade do relato.** A entrega falseia duas das próprias predições (`P1` e `P4`),
  registra que `P2` errou o quantificador em vez de reescrevê-la, declara na §1.7 que `P1` e
  `P2` são **informadas** e não cegas, declara a dependência de quatro fontes sob parecer
  aberto, declara a expiração da lease (`OP-446`) e recusa nas §8 e §13 exatamente as
  conclusões que o resultado convidaria a tirar. Nada disso é endosso — é o que a tentativa de
  refutação não conseguiu derrubar;
- **pergunta 9 do papel — não se aplica, e digo em vez de omitir.** A entrega não faz nenhuma
  afirmação de ausência sobre corpo de artigo externo: todas as suas fontes são artefatos
  internos congelados e hasheados, e as afirmações de ausência que ela faz (`P25 = 0` nunca
  ocorreu; `Q` nunca foi infinito) são sobre a própria medição, verificáveis no `medicao.txt`
  que ela publica;
- **pergunta 10 do papel — as exclusões foram lidas, e nenhuma muda a conclusão.** A que mais
  pesava era `reconciliacao.js` de `T-113`, excluída **por escolha** para forçar
  reimplementação a partir da definição; a minha terceira implementação independente é a
  verificação dessa escolha, e ela passou. A substituição dos 1.297 arquivos de evento pela
  projeção `(tarefa, instante, estado_destino)` é suficiente porque `vazaoAsOf` lê apenas `at`
  e `destino` — conferido no código transcrito — e a fidelidade da projeção foi medida acima;
- **o gate de tautologia (§3 do papel) não se aplica:** não há fórmula fechada sobre quantidade
  aritmética aqui. `Q` é uma razão de quantis empíricos, não uma identidade candidata.

## Oportunidades

- **`OP-461`** (aberta por mim nesta rodada, `papel_alvo: diretor`): a parada de `64,04 h` de
  22–24/ago é 3x a segunda maior lacuna da cadeia e é **endógena** — é a agenda do próprio
  fluxo que parou. Toda a evidência positiva de `T-114` vive no transiente de recuperação dela.
  Vale medir, e é do `diretor` decidir, porque o objeto é o fluxo e não a pesquisa;
- **`OP-450`**, já na fila: a §7.1 a reproduz e a **agrava** — `C2` admite `W` com `n = 0` nos
  **cinco** instantes de `S15`, contra 3 de 5 no caso original. Confirmo a agravação e não abro
  duplicata;
- **`OP-446`**, já na fila: a §12 declara a expiração da claim lease durante a execução, com os
  instantes medidos. Confirmo o relato e não abro duplicata;
- **`T-115`** (criada nesta rodada da proposta 1): quem a executar deve saber que o achado 3
  acima antecipa sobrevivência próxima de 100% do argmax, isto é, que `T-115` é corrida de
  **confirmação** e não pergunta aberta. Isso não a dispensa — ela é o registro pré-registrado
  —, mas evita que o resultado seja lido como surpresa;
- **não abri oportunidade sobre o achado 1** além de `OP-461`: o menor conserto é reescrita de
  três parágrafos da própria entrega e é do executor, pela devolução, não da fila.

## research/tarefas/T-105/outbox/resultado.md

---
id: RES-T-105
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-07
tarefa_id: T-105
papel: agente-cientifico
ator: agente-2
bundle_id: bundle:db851713-99f8-4dd8-9179-5e87a44d7b03
estado_execucao: passou
rigor: R2
---

# RES-T-105 — varrer todos os estados, e nao so o top-1 por soma vitalicia

> **Nao promovo claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o
> `revisor-integrador`. Nada abaixo e veredito de merito.

## 0. Aceite do bundle (papel, secao 1)

- **digest do bundle**: `bundle:db851713-99f8-4dd8-9179-5e87a44d7b03`, montado em
  `2026-09-07T01:53:26.095Z`. `totalBytes` comparado ao teto: **831.798 de 1.000.000**
  (83,2%), decomposto em tarefa 1.206 + papel congelado 28.999 + manifesto de montagem 32.567
  + instrucoes 7.107 + fontes congeladas 761.919 — a soma dos cinco componentes que
  `prova-contexto.md` publica, e nao o tamanho do diretorio;
- **62 fontes congeladas**, todas com `sha256` em `prova-contexto.md`;
- **nao-truncamento**: `grep -c SENTINELA-T-105-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1;
- **objetivo unico**: um; **criterio de morte**: presente no front matter e no corpo de
  `bundle/tarefa.md`; **outbox declarada**: `resultado.md` mais `codigo/*.js`,
  `tabelas/*.txt|csv|json|tsv`, `propostas.md` como opcionais;
- **entradas acessiveis**: as duas entradas criticas foram conferidas por `sha256` **pelo
  proprio programa**, que aborta se divergirem — cadeia congelada
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, instrumento
  `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`. Nao abortou;
- **conflito bloqueante aberto contra T-105**: nenhum. Os pareceres bloqueantes que o bundle
  carrega (`RC-T-072`) sao contra **ancestrais**, e o custo disso esta declarado na secao 8.2,
  antes das limitacoes e nao enterrado nelas.

**Aceito.** Nenhum motivo de recusa do papel secao 1 se aplica.

## 1. Hipotese, pre-registrada (papel, secao 2)

- **Hipotese:** se `gargalo-espera-recente` e chaveado em `m.vazao.gargalo` —
  `espera_por_estado[0]`, o TOP-1 por **soma vitalicia** —, entao existem instantes em que o
  estado de maior **degradacao recente** nao e o top-1, **porque** as duas grandezas tem
  denominadores diferentes: a soma vitalicia so cresce e ordena por historia acumulada
  (`OP-225`), enquanto a razao `media_recente_horas / media_horas` mede a janela de 2 dias
  contra a propria historia daquele estado e **pode cair**.
- **Predicao:** ao rodar a varredura de todos os estados nos oito pontos de `RES-T-047`
  secao 4, o conjunto que cruza o limiar **nao** sera `{top-1}` em todos os oito.
- **Criterio de sucesso:** apoiada se, em ao menos um ponto, o conjunto que cruza diferir de
  `{top-1}`.
- **Criterio de morte (pre-registrado no contrato da tarefa, nao reescrito aqui):**
  *"rodar a varredura de todos os estados contra os oito pontos de RES-T-047 secao 4. Se o
  conjunto de estados que cruza o limiar for **identico ao top-1 nos oito pontos**, a
  varredura nao acrescenta informacao e a tarefa falhou."*
- **Rigor pretendido:** R2 — medicao sobre cadeia congelada, com ground truth contra tabela
  publicada e controle de embaralhamento. **Nao** R3: o controle nao separou (secao 6), e
  digo isso aqui, no pre-registro, e nao so no fim.

**O que NAO foi decidido por mim:** os oito pontos (`RES-T-047` §4), os oito instantes `T`
calibrados por minuto (`RES-T-072` §2), e os tres numeros do limiar
(`LIMIARES.janelaRecenteDias = 2`, `razaoEsperaRecente = 1.5`, `passagensRecentesMin = 5`,
lidos de `research/ferramentas/retrospectiva.js` congelado). Nenhum deles foi escolhido depois
de ver resultado.

## 2. Instrumento, entrada e a copia verbatim

**Programa:** `outbox/codigo/varredura-estados.js`, `sha256`
`88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`, 28.515 B.
**Saida bruta integral:** `outbox/tabelas/medicao.txt`, `sha256`
`621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827`, 17.338 B. Os dois digests
sao de bytes **em LF** (nenhum `\r` nos arquivos, conferido: o digest bruto e o digest
LF-normalizado coincidem), conforme a politica `* text=auto eol=lf` de `.gitattributes`.

Comando unico, rodado da pasta da tarefa:

```
node outbox/codigo/varredura-estados.js > outbox/tabelas/medicao.txt
```

**Entrada.** `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
57.505 B, **1.296 linhas**, **114 tarefas**, primeiro evento `2026-08-11T20:57:50.063Z`,
ultimo `2026-08-26T14:05:36.457Z`. Artefato de outbox de tarefa **concluida**, logo imutavel.
**Esta e a unica entrada de cadeia**: `research/tarefas/*/eventos/` (a arvore viva) esta em
`Exclusoes` e nao foi lida. Essa e a diferenca deliberada em relacao a `RES-T-072` §2, que leu
a arvore viva e teve de declarar isso como decisao de escopo a ser julgada.

**Instrumento.** `vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao **copia verbatim** de
`bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js`. A igualdade foi conferida
pelo extrator canonico `research/ferramentas/extrair-declaracao-js.js` (congelado no bundle),
e nao por inspecao nem por contador local de chaves:

| declaracao | bytes na origem | bytes na copia | veredito |
|---|--:|--:|---|
| `vazaoAsOf` | 2.980 | 2.980 | IDENTICOS |
| `mediana` | 187 | 187 | IDENTICOS |
| `const horas =` | 56 | 56 | IDENTICOS |
| `const GRADE_W =` | 41 | 41 | IDENTICOS |

`carregarCadeias`, `grade` e `main` de `replay.js` **nao** foram copiados: eles varrem a
arvore viva, que e leitura fora do bundle. O programa exporta a interface reutilizavel
(`vazaoAsOf`, `mediana`, `horas`, `GRADE_W` mais `cadeiasDoCsv`, `passagensAsOf`,
`kEmbaralhado`, `razao`, `cruza`, `PONTOS` e o proprio `relatorio`), pela mesma razao que fez
`replay.js` existir: `RC-T-072` achado 3 mediu que o replay de `RES-T-072` nao estava no
repositorio e teve de ser reimplementado. A saida bruta e byte a byte identica antes e depois
de acrescentar os `exports` (`sha256` de `medicao.txt` inalterado), entao a interface e inerte
a medicao. `research/ferramentas/retrospectiva.js` **nao foi
executado** — entrou so como leitura, e e dele que vem o significado de `media_recente_horas`,
`media_horas`, `passagens` e `vazao.gargalo`, e o texto do achado.

**Ambiente** (papel, secao 5, informativo e nao base de custo): Node `v26.7.0`, Windows,
12 nucleos, 11.118 MB livres de 24.280 MB no instante da medicao, `loadavg` do processo `0,0,0`.
Tempo de parede de uma corrida completa: **146 ms**. O programa e single-thread e
deterministico; nao publico este numero como base de custo para outra tarefa, porque tempo de
parede desta maquina divide nucleos com outras agendas (`OP-440`).

## 3. Ground truth — antes de qualquer numero novo (papel, secao 3)

### 3.1 Contra `RES-T-047` secao 4: 23 de 24 celulas identicas

| ponto | `T` | pub `horas` | obt | pub `pass` | obt | pub `media_h` | obt |
|---|---|--:|--:|--:|--:|--:|--:|
| 2026-08-12 | `2026-08-12T22:31Z` | 193,5 | **193,4** | 34 | 34 | 5,7 | 5,7 |
| 2026-08-13 | `2026-08-14T01:21Z` | 543,9 | 543,9 | 34 | 34 | 16 | 16 |
| 2026-08-14 | `2026-08-14T23:46Z` | 785 | 785 | 41 | 41 | 19,1 | 19,1 |
| 2026-08-15 | `2026-08-15T04:15Z` | 808 | 808 | 41 | 41 | 19,7 | 19,7 |
| 2026-08-16 | `2026-08-16T13:56Z` | 975 | 975 | 52 | 52 | 18,7 | 18,7 |
| 2026-08-18 | `2026-08-18T15:16Z` | 1339,6 | 1339,6 | 64 | 64 | 20,9 | 20,9 |
| 2026-08-19 | `2026-08-19T03:45Z` | 1353,2 | 1353,2 | 68 | 68 | 19,9 | 19,9 |
| 2026-08-19 (vivo) | `2026-08-19T23:21Z` | 1359,2 | 1359,2 | 71 | 71 | 19,1 | 19,1 |

**Celulas conferidas: 24. Iguais: 23. Divergentes: 1.** A unica divergencia e `193,4` contra
`193,5` no primeiro ponto — **0,1h**, e e exatamente a mesma divergencia que `RES-T-072` §2
publicou na coluna "erro em `horas`" para esse mesmo ponto. Isto e, a minha reconstrucao
reproduz a reconstrucao anterior **inclusive no residuo**; o `T` de 22:31Z e um ajuste por
minuto contra um valor publicado com uma casa decimal, e nenhum minuto do dia fecha os
193,5 exatos.

### 3.2 Contra `RES-T-072` secao 6: 24 de 24 celulas identicas

| ponto | pub `rec2d` | obt | pub `n` | obt | pub `r` | obt |
|---|--:|--:|--:|--:|--:|--:|
| 2026-08-12 | 9,6 | 9,6 | 20 | 20 | 1,68 | 1,68 |
| 2026-08-13 | 10,1 | 10,1 | 22 | 22 | 0,63 | 0,63 |
| 2026-08-14 | 41,8 | 41,8 | 14 | 14 | 2,19 | 2,19 |
| 2026-08-15 | 32 | 32 | 19 | 19 | 1,62 | 1,62 |
| 2026-08-16 | 26,9 | 26,9 | 22 | 22 | 1,44 | 1,44 |
| 2026-08-18 | 27,4 | 27,4 | 16 | 16 | 1,31 | 1,31 |
| 2026-08-19 | 20,7 | 20,7 | 18 | 18 | 1,04 | 1,04 |
| 2026-08-19 (vivo) | 14,8 | 14,8 | 18 | 18 | 0,77 | 0,77 |

**Celulas conferidas: 24. Iguais: 24. Divergentes: 0.** E `criada` e o top-1 por soma
vitalicia em **8 dos 8** pontos — conferido, e nao suposto.

### 3.3 O que este ancoramento exercita, e o que ele NAO exercita (`OP-447`)

As 48 celulas acima sao todas do estado `criada`, **um** dos dez estados que a varredura le.
Existe perturbacao da cadeia que move a varredura e deixa o ancoramento fixo? **Existe, e e
trivial**: mover qualquer `dt` de `reivindicada`, de `montando_contexto` ou de
`resultado_entregue` altera a varredura e nao toca nenhuma das 48 celulas, porque nenhuma
delas le esses estados. O ancoramento valida **o laco** (a atribuicao de intervalo a estado, a
janela por instante de fechamento, o arredondamento de `horas()`) e valida **os numeros de
`criada`**; ele **nao** valida os numeros dos outros nove estados, que nunca foram publicados
por ninguem. Digo "48 de 48 conferem no que cobrem", e nao "a varredura esta conferida".

## 4. A varredura — todos os estados, nos oito pontos

Limiar de producao, nao escolhido aqui: `W = 2d`, `r >= 1,5`, `n >= 5`, com
`r = media_recente_horas / media_horas` do **mesmo** estado. A tabela completa dos oito pontos
x dez estados esta em `outbox/tabelas/medicao.txt` §2. Aqui vao os quatro pontos em que o
top-1 **nao** cruza — que sao o objeto da tarefa — e os dois em que ele cruza acompanhado.

**2026-08-16** (`T = 2026-08-16T13:56Z`) — top-1 `criada` com `r = 1,44`, **nao cruza**:

| estado | `horas` | `pass` | `media_h` | `n(2d)` | `rec2d` | `r` | cruza |
|---|--:|--:|--:|--:|--:|--:|---|
| `criada` (TOP-1) | 975 | 52 | 18,7 | 22 | 26,9 | 1,44 | nao |
| `contexto_pronto` | 95,5 | 26 | 3,7 | 12 | 5,9 | **1,59** | **SIM** |
| `em_revisao` | 56,2 | 23 | 2,4 | 13 | 4,3 | **1,79** | **SIM** |

**2026-08-18** (`T = 2026-08-18T15:16Z`) — top-1 `criada` com `r = 1,31`, **nao cruza**:

| estado | `horas` | `pass` | `media_h` | `n(2d)` | `rec2d` | `r` | cruza |
|---|--:|--:|--:|--:|--:|--:|---|
| `criada` (TOP-1) | 1339,6 | 64 | 20,9 | 16 | 27,4 | 1,31 | nao |
| `em_conformidade` | 34,4 | 23 | 1,5 | 12 | 2,4 | **1,60** | **SIM** |
| `montando_contexto` | 31,8 | 56 | 0,6 | 10 | 1,9 | **3,17** | **SIM** |
| `reivindicada` | 6,3 | 32 | 0,2 | 9 | 0,4 | **2,00** | **SIM** |

**2026-08-19** (`T = 2026-08-19T03:45Z`) — top-1 `criada` com `r = 1,04`, **nao cruza**:

| estado | `horas` | `pass` | `media_h` | `n(2d)` | `rec2d` | `r` | cruza |
|---|--:|--:|--:|--:|--:|--:|---|
| `criada` (TOP-1) | 1353,2 | 68 | 19,9 | 18 | 20,7 | 1,04 | nao |
| `montando_contexto` | 32,6 | 61 | 0,5 | 13 | 1,5 | **3,00** | **SIM** |
| `reivindicada` | 12 | 37 | 0,3 | 10 | 0,8 | **2,67** | **SIM** |

**2026-08-19 (vivo)** (`T = 2026-08-19T23:21Z`) — top-1 `criada` com `r = 0,77`, **nao cruza**:

| estado | `horas` | `pass` | `media_h` | `n(2d)` | `rec2d` | `r` | cruza |
|---|--:|--:|--:|--:|--:|--:|---|
| `criada` (TOP-1) | 1359,2 | 71 | 19,1 | 18 | 14,8 | 0,77 | nao |
| `bloqueada` | 406,7 | 35 | 11,6 | 12 | 30,4 | **2,62** | **SIM** |
| `reivindicada` | 12,9 | 42 | 0,3 | 15 | 0,6 | **2,00** | **SIM** |

Nos dois pontos em que `criada` cruza, ela cruza **acompanhada**: em 14/ago o conjunto e
`{criada 2,19; resultado_entregue 2,25; contexto_pronto 2,00; reivindicada 2,00}` — e o maior
`r` do ponto **nao e o do top-1**; em 15/ago e
`{criada 1,62; resultado_entregue 2,04; reivindicada 2,00}`, mesmo padrao.

## 5. Resposta ao criterio de morte, na forma pre-registrada

**Pergunta:** o conjunto de estados que cruza o limiar e **identico ao top-1 nos oito pontos**?

| ponto | conjunto que cruza | tamanho | top-1 | `conjunto == {top-1}`? |
|---|---|--:|---|---|
| 2026-08-12 | `{criada}` | 1 | `criada` | **SIM** |
| 2026-08-13 | `{}` (vazio) | 0 | `criada` | NAO |
| 2026-08-14 | `{criada, resultado_entregue, contexto_pronto, reivindicada}` | 4 | `criada` | NAO |
| 2026-08-15 | `{criada, resultado_entregue, reivindicada}` | 3 | `criada` | NAO |
| 2026-08-16 | `{contexto_pronto, em_revisao}` | 2 | `criada` | NAO |
| 2026-08-18 | `{em_conformidade, montando_contexto, reivindicada}` | 3 | `criada` | NAO |
| 2026-08-19 | `{montando_contexto, reivindicada}` | 2 | `criada` | NAO |
| 2026-08-19 (vivo) | `{bloqueada, reivindicada}` | 2 | `criada` | NAO |

**Resposta: NAO — identico em 1 de 8, diferente em 7 de 8.** O criterio de morte **nao
disparou**, e a tarefa nao falhou por ele.

Leitura quantificada, sem interpretacao ainda:

- pontos com conjunto **vazio**: **1** (13/ago) — o alarme fica calado e a varredura tambem;
- pontos em que o **top-1 nao cruza e outro estado cruza**: **4** (16, 18, 19 e 19-vivo/ago);
- pontos em que **so o top-1 cruza**: **1** (12/ago);
- estados **nao-top-1** que cruzam, por ponto: `0 / 0 / 3 / 2 / 2 / 3 / 2 / 2`, **soma 14**;
- estados distintos que o alarme atual nunca olha e que cruzaram ao menos uma vez: **sete** —
  `resultado_entregue`, `contexto_pronto`, `reivindicada`, `em_revisao`, `em_conformidade`,
  `montando_contexto`, `bloqueada`.

`criada` e o top-1 nos **oito** pontos e nao troca de identidade dentro deles (0 trocas). A
troca que `OP-366` mede acontece em `2026-08-22T16:00Z`, **depois** dos oito — conferido aqui,
e nao herdado.

## 6. Controle — e ele NAO separou (papel, secao 4)

Embaralhei **qual `dt` pertence a cada instante de fechamento**, dentro de cada estado,
preservando a marginal dos `dt` e o conjunto de instantes: e o mesmo controle de `RES-T-072`
§7, agora sobre a lista inteira em vez de so o top-1. `k` = quantos estados cruzam naquele
ponto. **30 seeds.**

| ponto | `k` real | `⟨k⟩` shuffle | `σ` | min | max | real acima das 30? |
|---|--:|--:|--:|--:|--:|---|
| 2026-08-12 | 1 | 1,00 | 0,00 | 1 | 1 | nao |
| 2026-08-13 | 0 | 0,00 | 0,00 | 0 | 0 | nao |
| 2026-08-14 | 4 | 1,77 | 1,12 | 0 | 4 | nao |
| 2026-08-15 | 3 | 1,30 | 1,04 | 0 | 4 | nao |
| 2026-08-16 | 2 | 1,20 | 0,95 | 0 | 4 | nao |
| 2026-08-18 | 3 | 1,23 | 0,80 | 0 | 4 | nao |
| 2026-08-19 | 2 | 1,50 | 1,20 | 0 | 4 | nao |
| 2026-08-19 (vivo) | 2 | 1,33 | 0,94 | 0 | 3 | nao |

**Em nenhum dos oito pontos o `k` real fica acima das 30 realizacoes embaralhadas.** O `k`
real esta acima da media em 6 dos 8, mas o maximo embaralhado alcanca ou supera o real em
todos. Distribuicao bruta em `medicao.txt` §4.1 (por exemplo, 14/ago: `k=0` em 4 seeds, `k=1`
em 9, `k=2` em 9, `k=3` em 6, `k=4` em 2).

**Consequencia, e nao a escondo:** pelo criterio do papel secao 4 — *"colapsou em qualquer um:
registre artefato e nao promova"* —, **a MULTIPLICIDADE nao esta sustentada como dependencia
temporal**. O numero de estados que cruzam num ponto e reproduzivel por embaralhamento que
preserva a marginal dos tempos. Registro isso como **artefato** e nao promovo.

⚠️ Com `M = 30` o percentil extremo resolvivel e `1 − 1/30 ≈ p96,7`. Nada aqui sustenta
afirmacao a p99, em nenhuma direcao.

**O que o colapso NAO derruba.** O criterio de morte da tarefa nao e sobre `k` ser maior que
o acaso; e sobre a **identidade** do conjunto contra a identidade do top-1. Que `criada` seja
o top-1 nos oito e que ela **nao cruze** em quatro deles nao e questao de contagem: sao valores
lidos da mesma cadeia congelada que reproduz o ground truth celula a celula, e a comparacao
`r(criada) < 1,5` nos quatro pontos e uma afirmacao sobre uma unica serie, nao sobre uma
multiplicidade. O que o embaralhamento derruba e a leitura *"varios estados estao piorando ao
mesmo tempo"*; o que ele nao toca e *"nesses quatro pontos, o estado que o alarme olha nao
cruza"*.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — Metade das travessias vem de estados cujo `media_horas` esta no piso de resolucao.**
*Esperado:* que os estados que cruzam tivessem esperas comparaveis. *Observado:* 8 das 14
travessias nao-top-1 tem `media_horas <= 1h`, e varias tem `r` inteiro por construcao —
`reivindicada` com `media_h = 0,2` e `rec2d = 0,4` da `r = 2,00` exatamente, em quatro pontos
diferentes; `contexto_pronto` com `0,2 → 0,4` da o mesmo. *Por que e estranho:* `horas()`
arredonda a **uma casa** (`Math.round(ms/HORA*10)/10`), entao o piso e `0,1h` e uma razao entre
dois valores de uma casa proxima do piso pode ser inteiramente ruido de quantizacao — a mesma
familia de defeito que `OP-339` mede com o sinal invertido. *Teste que distingue bug de
fenomeno:* recomputar a varredura com `horas()` a 3 casas e ver quais das 14 sobrevivem — que
e literalmente o que `T-120` fez para outra grandeza. **Nao rodei esse teste**: mudar a
resolucao do instrumento e alterar o instrumento depois de aceitar (papel, secao 10). Vai como
proposta.

**7.2 — Sob a forma MEDIANA, 14 das 17 travessias desaparecem — e uma NOVA aparece.**
`RC-T-072` achado 1 propoe a mediana como forma da grandeza recente. Recomputando `r` com
`mediana_recente_horas` no numerador, **das 17 travessias medidas sob a media, so 3 continuam
acima de 1,5**: `criada` em 14/ago (`2,53`), `criada` em 15/ago (`2,20`) e `bloqueada` em
19/ago-vivo (`2,15`). Das **14 travessias nao-top-1, sobrevive UMA** — `bloqueada`.

E a troca nao e so subtrativa. Medindo `criada` sob as duas formas nos oito pontos
(`medicao.txt` §5.5, tabela completa), os conjuntos de pontos em que o top-1 cruza sao
**diferentes**, nao encaixados:

| forma | pontos em que `criada` cruza |
|---|---|
| media (producao) | 12/ago (1,68), 14/ago (2,19), 15/ago (1,62) |
| mediana | 14/ago (2,53), 15/ago (2,20), **16/ago (1,65)** |

Em 12/ago `criada` cruza sob media (1,68) e **nao** cruza sob mediana (1,49); em 16/ago
acontece o inverso — **nao** cruza sob media (1,44) e **cruza** sob mediana (1,65). Sao tres
pontos em cada forma, com dois em comum: trocar a forma **troca quais instantes acendem**, e
nao apenas quantos.

*Por que e estranho:* a escolha media/mediana nao deveria decidir quais instantes o alarme
acusa, e decide. *Teste que distingue bug de fenomeno:* e o mesmo de `OP-373`, que ja mede que
media e mediana ordenam os sete `W` candidatos de jeito oposto — o padrao aqui e o mesmo com
outro eixo. **Nao toquei na forma nem em `W`** — `OP-371` esta aberta e as Instrucoes do
bundle proibem.

**Limite desta secao, declarado:** a linha "3 das 17" cobre apenas as travessias que existem
**sob a media**. Nao rodei uma varredura completa sob a forma mediana, entao **nao afirmo qual
e o conjunto que cruza por ponto sob a mediana** — `criada` em 16/ago e prova de que existe ao
menos um caso que a media perde e a mediana ve, e a contagem completa exigiria a varredura
inteira, que seria trocar a forma da grandeza depois de aceitar.

**7.3 — Em 14/ago o maior `r` do ponto nao e o do top-1, e em 15/ago tambem nao.** Em 14/ago
`resultado_entregue` tem `r = 2,25` contra `2,19` de `criada`; em 15/ago `resultado_entregue`
tem `2,04` contra `1,62`. *Por que e estranho:* nos dois pontos em que o alarme de producao
**acende**, o texto que ele emite nomeia `criada`, e ha outro estado piorando mais rapido no
mesmo instante. *Teste:* ja esta na secao 4; a distincao entre "maior soma" e "maior razao"
e a propria hipotese, e ela se separa nesses dois pontos.

**7.4 — `bloqueada` em 18/ago tem `n = 0`, e por isso nao e avaliavel.** Com `n(2d) = 0`,
`media_recente_horas` e `null` e `r` e `—`. Nao e "esperou 0h": e **ausencia de medida**, e o
codigo de `retrospectiva.js:196-198` distingue os dois de proposito. Registro porque um leitor
apressado contaria `bloqueada` como "nao cruzou" nos oito pontos, quando em 18/ago ela nao foi
sequer testada.

**7.5 — Em 12 e 13/ago a janela de 2 dias cobre a cadeia INTEIRA.** Nesses dois pontos varios
estados tem `n(2d) == passagens` (por exemplo `montando_contexto` 20 de 20 em 12/ago), porque
o repositorio tinha menos de dois dias de historia. Ali `media_recente_horas == media_horas`
por construcao e `r == 1` exatamente — o que explica a coluna de `1` daqueles dois pontos e o
conjunto vazio de 13/ago. *Por que e estranho:* dois dos oito pontos do criterio de morte sao
regime de aquecimento em que a grandeza recente e, por identidade, a grandeza cumulativa.
*Teste:* ja feito — a coluna `n(2d)` contra `pass` em `medicao.txt` §2 mostra a coincidencia.

## 8. Classificacao, e o que ela nao significa

**Estado de execucao: `passou`. Rigor alcancado: R2.**

`passou` significa **apenas** que a execucao satisfez o criterio pre-registrado: o conjunto que
cruza **nao** foi identico ao top-1 nos oito pontos (foi em 1 de 8). Nao e hipotese provada,
nao e claim confirmado, e nao autoriza mexer em `retrospectiva.js`.

R2 e nao R3 porque o controle obrigatorio **nao separou** (secao 6): a multiplicidade e
reproduzivel por embaralhamento. As tres afirmacoes desta entrega tem forcas diferentes e
declaro cada uma:

| afirmacao | sustentada por | forca |
|---|---|---|
| `criada` e o top-1 nos oito pontos e o alarme so olha para ela | ground truth 48/48 no que cobre + leitura do codigo congelado | **forte** |
| em 4 dos 8 pontos o top-1 nao cruza e ao menos um outro estado cruza | a mesma cadeia congelada, mesma reproducao | **media** — depende do limiar de producao e do piso de `horas()` (7.1) |
| "quatro estados estao piorando ao mesmo tempo" | contagem de travessias | **artefato** — o shuffle nao separou (secao 6) e a mediana mata 14 de 17 (7.2) |

### 8.1 Limite temporal, declarado

A cadeia congelada termina em `2026-08-26T14:05:36.457Z` e cobre 114 tarefas. **Nada nesta
entrega alcanca o fluxo depois dessa data**, e o repositorio hoje tem 161 pastas de tarefa.
Em particular, a troca de top-1 de `OP-366` e tudo que veio depois de 26/ago estao fora.

### 8.2 Custo do parecer bloqueante contra ancestral

`RC-T-072` esta aberto e bloqueante contra `T-072`, e os achados 1 e 2 dele alcancam a
grandeza que esta varredura reusa. **O efeito pratico esta medido, nao suposto**: o achado 1
(forma media x mediana) derruba 14 das 17 travessias e **cria uma que a media nao via**
(`criada` em 16/ago), como a secao 7.2 mostra com numero.

O que isso faz com a secao 5, dito sem extrapolar:

- **o que sobrevive.** `criada` continua sendo o top-1 nos oito pontos sob qualquer forma —
  a ordenacao do top-1 e por `horas` (soma vitalicia), que a forma da janela nao toca. E
  continua havendo ponto em que o top-1 nao cruza: sob mediana, `criada` fica abaixo de 1,5 em
  **5 dos 8** (12, 13, 18, 19 e 19-vivo), contra 5 dos 8 sob media (13, 16, 18, 19, 19-vivo);
- **o que muda.** *Quais* pontos sao esses muda: 12/ago sai do conjunto que acende e 16/ago
  entra;
- **o que eu NAO sei.** Se o conjunto de estados que cruza por ponto, sob mediana, continua
  diferindo de `{top-1}` em 7 de 8. Isso exigiria a varredura completa sob a outra forma, que
  nao rodei (7.2). **Nao afirmo que o criterio de morte teria o mesmo veredito sob mediana** —
  afirmo apenas que ele nao foi avaliado sob ela.

Digo isso agora e nao nas limitacoes.

## 9. O que NAO foi medido

- **nao recalibrei `W`** nem a forma da grandeza. `OP-371` esta aberta e as Instrucoes do
  bundle proibem; `OP-373` mede por que as duas sao uma decisao so;
- **nao rodei a varredura com `horas()` em 3 casas**, que e o teste discriminante de 7.1.
  Mudar a resolucao do instrumento depois de aceitar seria alterar escopo;
- **nao rodei a varredura completa sob a forma MEDIANA.** O que medi sob mediana e (a) as 17
  travessias que existem sob a media e (b) `criada` nos oito pontos. Isso e suficiente para
  dizer que a forma troca quais instantes acendem, e **insuficiente** para dizer qual e o
  conjunto que cruza por ponto sob mediana (7.2, limite declarado);
- **nao medi fora dos oito pontos.** Nenhuma grade complementar, nenhum instante de 20/ago em
  diante. Os oito sao o criterio, e sair deles seria escolher amostra depois de ver resultado;
- **nao propus nem escrevi conserto** em `retrospectiva.js`. A tarefa mede; quem decide o
  conserto e outro papel;
- **nao li a arvore viva de eventos**, nem `research/projecoes/` alem dos sete arquivos
  congelados, nem qualquer coisa fora do bundle;
- **nao afirmo nada sobre o interior** das 34 ferramentas `.js` excluidas nem das cinco
  dependencias estaticas de `retrospectiva.js` declaradas em `Exclusoes`.

## 10. Transferencia — a estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura abstrata e: *um detector chaveado no argmax de uma grandeza A dispara
sobre a serie de uma grandeza B, quando A e B nao coincidem.* Aqui `A = soma vitalicia` e
`B = razao recente`, e elas divergem em 7 dos 8 pontos.

- **frentes candidatas:** (a) `fila-parada`, que ordena `paradas` por horas abertas e reporta
  as 6 primeiras — mesmo padrao de "olhar so o topo de um ranking"; (b) qualquer achado de
  `retrospectiva.js` cujo texto nomeie um item selecionado por `sort(...)[0]`;
- **custo real de testar:** baixo para (a) — o instrumento ja existe e a cadeia congelada ja
  esta neste bundle; a varredura seria a mesma com outra grandeza no lugar de `r`;
- **risco de falsa analogia:** alto. `paradas` e `espera_por_estado` correm sobre populacoes
  **disjuntas** (`OP-223`), e `fila-parada` nao tem razao nenhuma — o gatilho dele e contagem
  absoluta com corte em horas. O argumento "argmax errado" nao transporta automaticamente para
  um gatilho que nao usa argmax.

Transferencia gera hipotese, nao prova. Vai como proposta.

## 11. Preflight

`npm run research:preflight` rodado ao final desta rodada. **FALHOU, e nao por nada que esta
rodada escreveu:**

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a
        ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Conferido por `git status --porcelain`: os unicos caminhos que esta rodada tocou sao
`research/tarefas/T-105/` (bundle, eventos, manifesto de montagem e outbox). Nem
`research/evidencias/` nem `research/migracao/propriedade.md` foram escritos por mim.

**Nao abro oportunidade nova**, porque o erro ja esta registrado: `OP-007` (*"C-020 confirmado
no registro sem evidencia que sustente"*), `OP-018` (*"3 entidades com parecer bloqueante
aberto: C-020, C-043, C-097"*) e `OP-627` (*"preparar C-020 colide com RC-C-020 achado 2"*)
cobrem exatamente esta entidade. Abrir uma quarta seria duplicata. Registro aqui, na saida,
como `DESPERTAR.md` §6 manda, e **nao conserto o que nao e meu nesta rodada**.

O aviso sobre `propriedade.md` e igualmente anterior a esta rodada: o arquivo entrou no bundle
por leitura, congelado por `sha256`, e nao foi escrito.

## research/tarefas/T-105/outbox/codigo/varredura-estados.js

#!/usr/bin/env node
"use strict";
// Varredura de TODOS os estados contra os oito pontos de RES-T-047 secao 4 — T-105.
//
// Pergunta unica (bundle/tarefa.md): o achado `gargalo-espera-recente` de
// research/ferramentas/retrospectiva.js e chaveado em `m.vazao.gargalo`, que e
// `espera_por_estado[0]` — o TOP-1 por soma vitalicia. Quais estados cruzariam o limiar de
// producao se a varredura corresse sobre a lista INTEIRA, nos oito pontos pre-registrados?
//
// ENTRADA UNICA: a cadeia congelada de T-114, copia congelada dentro deste bundle. O programa
// ABORTA se o sha256 divergir. Nada aqui le research/tarefas/*/eventos/ (arvore viva), nem
// executa research/ferramentas/retrospectiva.js — as duas coisas estao proibidas nas
// Instrucoes do bundle.
//
// INSTRUMENTO: `vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao COPIA VERBATIM do bloco
// correspondente de bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js (sha256
// dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a). `carregarCadeias`,
// `grade` e `main` daquele arquivo NAO foram copiados: eles varrem a arvore viva.
// A igualdade byte a byte e conferida pelo extrator canonico
// research/ferramentas/extrair-declaracao-js.js (congelado no bundle) na secao 0.2 da saida.
//
// Uso: node outbox/codigo/varredura-estados.js > outbox/tabelas/medicao.txt

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const RAIZ = path.resolve(__dirname, "..", "..");
const BUNDLE = path.join(RAIZ, "bundle", "arquivos");
const CADEIA = path.join(BUNDLE, "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv");
const REPLAY = path.join(BUNDLE, "research", "tarefas", "T-106", "outbox", "codigo", "replay.js");
const EXTRATOR = path.join(BUNDLE, "research", "ferramentas", "extrair-declaracao-js.js");
const CADEIA_SHA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const REPLAY_SHA = "dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a";

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

// ---------------------------------------------------------------------------------------
// Portao de entrada. Sem isto, todo numero abaixo perde o lastro do congelamento.
// ---------------------------------------------------------------------------------------
const cadeiaBytes = fs.readFileSync(CADEIA);
const cadeiaSha = sha(cadeiaBytes);
if (cadeiaSha !== CADEIA_SHA) {
  throw new Error(`ENTRADA_DIVERGENTE: cadeia congelada tem sha256 ${cadeiaSha}, esperado ${CADEIA_SHA}`);
}
const replayBytes = fs.readFileSync(REPLAY);
const replaySha = sha(replayBytes);
if (replaySha !== REPLAY_SHA) {
  throw new Error(`INSTRUMENTO_DIVERGENTE: replay.js tem sha256 ${replaySha}, esperado ${REPLAY_SHA}`);
}

// ---------------------------------------------------------------------------------------
// Instrumento — copia verbatim de replay.js (T-106). Ver nota de cabecalho.
// ---------------------------------------------------------------------------------------
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
// Mesmo arredondamento de retrospectiva.js:82, para que a comparacao case a case seja possivel.
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// Grade de W pre-registrada em RES-T-106 secao 1.3.1 (identica a de RES-T-072 secao 5).
const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

// O laco de medirVazao, com `agora = T` e todo evento posterior a T descartado.
function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      // retrospectiva.js:104 — o intervalo que sai do evento de criacao e atribuido a "criada".
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      // retrospectiva.js:117 — janela pelo instante de FECHAMENTO.
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    // Status as-of: o destino do ultimo evento sobrevivente; so o evento de criacao => "criada".
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      // retrospectiva.js:127-133 — o intervalo AINDA ABERTO entra na soma cumulativa.
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      // RC-T-072 achado 2: denominador simetrico, so passagens fechadas.
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        // RC-T-072 achado 1, menor conserto: a forma da janela junto com a media.
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}

// ---------------------------------------------------------------------------------------
// Entrada: a cadeia congelada, em vez de `carregarCadeias` (que varre a arvore viva).
// Formato: `tarefa,ocorrido_em,estado_destino`; terceiro campo vazio no evento de criacao.
// ---------------------------------------------------------------------------------------
function cadeiasDoCsv(texto) {
  const porTarefa = new Map();
  let linhas = 0;
  for (const bruta of texto.split(/\r?\n/)) {
    const linha = bruta.trim();
    if (!linha) continue;
    linhas += 1;
    const partes = linha.split(",");
    const id = partes[0];
    const at = partes[1];
    const destino = partes[2] || "";
    if (!porTarefa.has(id)) porTarefa.set(id, { id, eventos: [] });
    porTarefa.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  // A ordem dentro de cada tarefa e a do arquivo, que e a ordem de sequencia dos eventos.
  return { cadeias: [...porTarefa.values()], linhas };
}

// ---------------------------------------------------------------------------------------
// Os oito pontos e os oito `T`, ambos PRE-REGISTRADOS fora desta tarefa.
//   rotulo e (horas, passagens, media_horas): RES-T-047 secao 4, congelada no bundle.
//   `T` calibrado por minuto: RES-T-072 secao 2, congelada no bundle.
//   (rec2d, n, r): RES-T-072 secao 6, congelada no bundle. So para `criada`.
// ---------------------------------------------------------------------------------------
const PONTOS = [
  { rotulo: "2026-08-12", T: "2026-08-12T22:31:00Z", horas: 193.5, passagens: 34, media: 5.7, rec2d: 9.6, n: 20, r: 1.68 },
  { rotulo: "2026-08-13", T: "2026-08-14T01:21:00Z", horas: 543.9, passagens: 34, media: 16, rec2d: 10.1, n: 22, r: 0.63 },
  { rotulo: "2026-08-14", T: "2026-08-14T23:46:00Z", horas: 785, passagens: 41, media: 19.1, rec2d: 41.8, n: 14, r: 2.19 },
  { rotulo: "2026-08-15", T: "2026-08-15T04:15:00Z", horas: 808, passagens: 41, media: 19.7, rec2d: 32, n: 19, r: 1.62 },
  { rotulo: "2026-08-16", T: "2026-08-16T13:56:00Z", horas: 975, passagens: 52, media: 18.7, rec2d: 26.9, n: 22, r: 1.44 },
  { rotulo: "2026-08-18", T: "2026-08-18T15:16:00Z", horas: 1339.6, passagens: 64, media: 20.9, rec2d: 27.4, n: 16, r: 1.31 },
  { rotulo: "2026-08-19", T: "2026-08-19T03:45:00Z", horas: 1353.2, passagens: 68, media: 19.9, rec2d: 20.7, n: 18, r: 1.04 },
  { rotulo: "2026-08-19 (vivo)", T: "2026-08-19T23:21:00Z", horas: 1359.2, passagens: 71, media: 19.1, rec2d: 14.8, n: 18, r: 0.77 },
];

// Limiar de PRODUCAO, lido de research/ferramentas/retrospectiva.js (bundle) e nao escolhido
// aqui: LIMIARES.janelaRecenteDias = 2, razaoEsperaRecente = 1.5, passagensRecentesMin = 5.
const W = 2;
const RAZAO_MIN = 1.5;
const N_MIN = 5;

const razao = (linha) => {
  const j = linha.janela[W];
  if (j.media_recente_horas == null || !(linha.media_horas > 0)) return null;
  return Math.round((j.media_recente_horas / linha.media_horas) * 100) / 100;
};
const cruza = (linha) => {
  const j = linha.janela[W];
  const r = razao(linha);
  return j.n >= N_MIN && r != null && r >= RAZAO_MIN;
};

const out = [];
const p = (s) => out.push(s === undefined ? "" : s);

// ---------------------------------------------------------------------------------------
// Secao 0 — proveniencia e copia verbatim
// ---------------------------------------------------------------------------------------
const parsed = cadeiasDoCsv(cadeiaBytes.toString("utf8"));
const cadeias = parsed.cadeias;
p("# T-105 — varredura de todos os estados nos oito pontos de RES-T-047 secao 4");
p();
p("## 0.1 Proveniencia da entrada e do instrumento");
p("cadeia congelada .......... " + path.relative(RAIZ, CADEIA).replace(/\\/g, "/"));
p("  sha256 conferido ........ " + cadeiaSha);
p("  bytes ................... " + cadeiaBytes.length);
p("  linhas .................. " + parsed.linhas);
p("  tarefas ................. " + cadeias.length);
const todosAt = cadeias.flatMap((c) => c.eventos.map((e) => e.at)).filter(Number.isFinite);
p("  primeiro evento ......... " + new Date(Math.min.apply(null, todosAt)).toISOString());
p("  ultimo evento ........... " + new Date(Math.max.apply(null, todosAt)).toISOString());
p("replay.js (instrumento) ... " + path.relative(RAIZ, REPLAY).replace(/\\/g, "/"));
p("  sha256 conferido ........ " + replaySha);
p();
p("## 0.2 Copia verbatim do instrumento, pelo extrator canonico");
p("(research/ferramentas/extrair-declaracao-js.js, congelado no bundle)");
{
  const extrator = require(EXTRATOR);
  const extrai = extrator.extrairDeclaracaoJs;
  const origem = replayBytes.toString("utf8");
  const meu = fs.readFileSync(__filename, "utf8");
  const textoDe = (r) => {
    if (typeof r === "string") return r;
    if (!r) return null;
    return r.texto || r.declaracao || r.trecho || r.codigo || r.source || null;
  };
  if (typeof extrai !== "function") {
    p("  NAO AUDITADO: o extrator canonico nao expoe funcao reconhecida (exports: " + Object.keys(extrator).join(", ") + ")");
  } else {
    for (const nome of ["vazaoAsOf", "mediana"]) {
      let ta = null;
      let tb = null;
      try { ta = textoDe(extrai(origem, nome)); } catch (e) { ta = null; }
      try { tb = textoDe(extrai(meu, nome)); } catch (e) { tb = null; }
      if (typeof ta !== "string" || typeof tb !== "string") {
        p("  " + nome + ": NAO AUDITADO — o extrator nao devolveu texto para uma das duas formas");
        continue;
      }
      p("  " + nome + ": bytes " + Buffer.byteLength(ta) + " x " + Buffer.byteLength(tb) + " — " + (ta === tb ? "IDENTICOS" : "DIVERGENTES"));
    }
  }
  // `horas` e `GRADE_W` sao const de uma linha; comparo o texto exato da linha.
  const linhaDe = (txt, marca) => (txt.split("\n").map((l) => l.replace(/\r$/, "")).find((l) => l.indexOf(marca) === 0) || "").trim();
  for (const marca of ["const horas =", "const GRADE_W ="]) {
    const a = linhaDe(origem, marca);
    const b = linhaDe(meu, marca);
    p("  " + marca.slice(6).trim() + " bytes " + Buffer.byteLength(a) + " x " + Buffer.byteLength(b) + " — " + (a === b && a ? "IDENTICOS" : "DIVERGENTES"));
  }
}
p();

// ---------------------------------------------------------------------------------------
// Secao 1 — GROUND TRUTH, antes de qualquer numero novo (papel, secao 3)
// ---------------------------------------------------------------------------------------
const asof = PONTOS.map((pt) => ({ pt, v: vazaoAsOf(cadeias, Date.parse(pt.T)) }));

p("## 1. Ground truth — o estado `criada` nos oito pontos");
p();
p("### 1.1 Contra RES-T-047 secao 4 (horas / passagens / media_horas)");
p();
p("| ponto | T | pub horas | obt horas | pub pass | obt pass | pub media | obt media | confere |");
p("|---|---|--:|--:|--:|--:|--:|--:|---|");
let celulas1 = 0;
let iguais1 = 0;
for (const item of asof) {
  const c = item.v.espera_por_estado.find((x) => x.estado === "criada");
  const ok = [c.horas === item.pt.horas, c.passagens === item.pt.passagens, c.media_horas === item.pt.media];
  celulas1 += 3;
  iguais1 += ok.filter(Boolean).length;
  p("| " + item.pt.rotulo + " | " + item.pt.T + " | " + item.pt.horas + " | " + c.horas + " | " + item.pt.passagens + " | " + c.passagens + " | " + item.pt.media + " | " + c.media_horas + " | " + (ok.every(Boolean) ? "sim" : ok.map((x) => (x ? "." : "X")).join("")) + " |");
}
p();
p("celulas conferidas: " + celulas1 + " — iguais: " + iguais1 + " — divergentes: " + (celulas1 - iguais1));
p();

p("### 1.2 Contra RES-T-072 secao 6 (media_recente_horas em W=2d, n, r) — so `criada`");
p();
p("| ponto | pub rec2d | obt rec2d | pub n | obt n | pub r | obt r | criada e top-1? | confere |");
p("|---|--:|--:|--:|--:|--:|--:|---|---|");
let celulas2 = 0;
let iguais2 = 0;
let topCriada = 0;
for (const item of asof) {
  const c = item.v.espera_por_estado.find((x) => x.estado === "criada");
  const j = c.janela[W];
  const r = razao(c);
  const ok = [j.media_recente_horas === item.pt.rec2d, j.n === item.pt.n, r === item.pt.r];
  celulas2 += 3;
  iguais2 += ok.filter(Boolean).length;
  const eTop = item.v.gargalo.estado === "criada";
  if (eTop) topCriada += 1;
  p("| " + item.pt.rotulo + " | " + item.pt.rec2d + " | " + j.media_recente_horas + " | " + item.pt.n + " | " + j.n + " | " + item.pt.r + " | " + r + " | " + (eTop ? "sim" : "nao (" + item.v.gargalo.estado + ")") + " | " + (ok.every(Boolean) ? "sim" : ok.map((x) => (x ? "." : "X")).join("")) + " |");
}
p();
p("celulas conferidas: " + celulas2 + " — iguais: " + iguais2 + " — divergentes: " + (celulas2 - iguais2));
p("`criada` e o top-1 por soma vitalicia em " + topCriada + " dos 8 pontos");
p();

// ---------------------------------------------------------------------------------------
// Secao 2 — A VARREDURA. Todos os estados, todos os pontos.
// ---------------------------------------------------------------------------------------
p("## 2. Varredura — todos os estados, nos oito pontos, limiar de producao");
p("(W = " + W + "d, r >= " + RAZAO_MIN + ", n >= " + N_MIN + "; r = media_recente_horas / media_horas do MESMO estado)");
p();
const conjuntos = [];
for (const item of asof) {
  p("### " + item.pt.rotulo + "  —  T = " + item.pt.T);
  p();
  p("| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |");
  p("|---|--:|--:|--:|--:|--:|--:|---|---|");
  for (const linha of item.v.espera_por_estado) {
    const j = linha.janela[W];
    const r = razao(linha);
    p("| " + linha.estado + " | " + linha.horas + " | " + linha.passagens + " | " + linha.media_horas + " | " + j.n + " | " + (j.media_recente_horas === null ? "—" : j.media_recente_horas) + " | " + (r === null ? "—" : r) + " | " + (cruza(linha) ? "**SIM**" : "nao") + " | " + (linha === item.v.espera_por_estado[0] ? "TOP-1" : "") + " |");
  }
  const cruzam = item.v.espera_por_estado.filter(cruza).map((x) => x.estado);
  const top = item.v.gargalo.estado;
  conjuntos.push({ rotulo: item.pt.rotulo, cruzam: cruzam, top: top, topCruza: cruza(item.v.gargalo) });
  p();
  p("conjunto que cruza: {" + (cruzam.join(", ") || "vazio") + "}  —  top-1: " + top + "  —  o top-1 cruza? " + (cruza(item.v.gargalo) ? "sim" : "nao"));
  p();
}

// ---------------------------------------------------------------------------------------
// Secao 3 — resposta ao criterio de morte, na forma pre-registrada
// ---------------------------------------------------------------------------------------
p("## 3. Criterio de morte");
p();
p("Pre-registrado em tarefa.md: \"Se o conjunto de estados que cruza o limiar for identico ao");
p("top-1 nos oito pontos, a varredura nao acrescenta informacao e a tarefa falhou.\"");
p();
p("| ponto | conjunto que cruza | tamanho | top-1 | conjunto == {top-1}? |");
p("|---|---|--:|---|---|");
let identicos = 0;
for (const c of conjuntos) {
  const ident = c.cruzam.length === 1 && c.cruzam[0] === c.top;
  if (ident) identicos += 1;
  p("| " + c.rotulo + " | {" + (c.cruzam.join(", ") || "vazio") + "} | " + c.cruzam.length + " | " + c.top + " | " + (ident ? "SIM" : "NAO") + " |");
}
p();
p("pontos em que o conjunto e identico ao top-1: " + identicos + " de 8");
p("veredito do criterio de morte: " + (identicos === 8 ? "FALHOU (a varredura nao acrescenta informacao)" : "NAO FALHOU (a varredura acrescenta informacao em pelo menos um ponto)"));
p();
p("Contagem auxiliar, que o criterio nao pede mas a leitura exige:");
{
  const semTop = conjuntos.filter((c) => !c.topCruza && c.cruzam.length > 0);
  const soTop = conjuntos.filter((c) => c.cruzam.length === 1 && c.cruzam[0] === c.top);
  const vazios = conjuntos.filter((c) => c.cruzam.length === 0);
  const perdidos = conjuntos.map((c) => c.cruzam.filter((e) => e !== c.top).length);
  p("  pontos com conjunto VAZIO ......................... " + vazios.length + " (" + (vazios.map((c) => c.rotulo).join(", ") || "—") + ")");
  p("  pontos em que o TOP-1 nao cruza mas outro cruza ... " + semTop.length + " (" + (semTop.map((c) => c.rotulo).join(", ") || "—") + ")");
  p("  pontos em que so o top-1 cruza .................... " + soTop.length + " (" + (soTop.map((c) => c.rotulo).join(", ") || "—") + ")");
  p("  estados NAO-top-1 que cruzam, por ponto ........... " + perdidos.join(" / ") + "  (soma " + perdidos.reduce((a, b) => a + b, 0) + ")");
  const so = new Set(conjuntos.reduce((acc, c) => acc.concat(c.cruzam.filter((e) => e !== c.top)), []));
  p("  estados distintos invisiveis ao alarme atual ...... {" + (Array.from(so).join(", ") || "vazio") + "}");
}
p();

// ---------------------------------------------------------------------------------------
// Secao 4 — controle shuffle (papel, secao 4). 30 seeds.
// Embaralha QUAL `dt` pertence a cada instante de fechamento, DENTRO de cada estado,
// preservando a marginal dos `dt` e o conjunto de instantes — mesmo controle de RES-T-072
// secao 7, agora sobre a varredura inteira em vez de so o top-1.
// ---------------------------------------------------------------------------------------
function xorshift(seed) {
  let x = seed >>> 0 || 1;
  return function () {
    x ^= x << 13; x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5; x >>>= 0;
    return x / 4294967296;
  };
}

// Reconstroi as passagens FECHADAS por estado ate T (as mesmas que alimentam a janela) e o
// acrescimo ABERTO por estado, para poder permutar a associacao (instante de fechamento) <->
// (dt) dentro de cada estado sem mexer em mais nada.
function passagensAsOf(cadeias, T) {
  const porEstado = new Map();
  const abertoDe = new Map();
  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      if (!porEstado.has(estado)) porEstado.set(estado, []);
      porEstado.get(estado).push({ fim: ev[i + 1].at, dt: dt });
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    if (!status || TERMINAIS.has(status)) continue;
    const aberto = Math.max(0, T - ev.at(-1).at);
    if (!abertoDe.has(status)) abertoDe.set(status, { ms: 0, n: 0 });
    abertoDe.get(status).ms += aberto;
    abertoDe.get(status).n += 1;
  }
  return { porEstado: porEstado, abertoDe: abertoDe };
}

function kEmbaralhado(estruturas, rnd, T) {
  let k = 0;
  const janelaMs = W * DIA;
  for (const entrada of estruturas.porEstado) {
    const estado = entrada[0];
    const passagens = entrada[1];
    const dts = passagens.map((x) => x.dt);
    // Fisher-Yates dos `dt`; os instantes `fim` ficam onde estao.
    for (let i = dts.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = dts[i]; dts[i] = dts[j]; dts[j] = tmp;
    }
    const ab = estruturas.abertoDe.get(estado) || { ms: 0, n: 0 };
    const totalMs = dts.reduce((s, d) => s + d, 0) + ab.ms;
    const pass = dts.length + ab.n;
    if (!pass) continue;
    const mediaH = horas(totalMs / pass);
    const naJanela = [];
    for (let i = 0; i < passagens.length; i += 1) {
      if (passagens[i].fim > T - janelaMs && passagens[i].fim <= T) naJanela.push(dts[i]);
    }
    if (naJanela.length < N_MIN || !(mediaH > 0)) continue;
    const recH = horas(naJanela.reduce((s, d) => s + d, 0) / naJanela.length);
    const r = Math.round((recH / mediaH) * 100) / 100;
    if (r >= RAZAO_MIN) k += 1;
  }
  return k;
}

const M = 30;
p("## 4. Controle shuffle — " + M + " seeds, sobre a varredura inteira");
p();
p("Embaralha QUAL `dt` pertence a cada instante de fechamento, DENTRO de cada estado,");
p("preservando a marginal dos `dt` e o conjunto de instantes. Mede `k` = quantos estados");
p("cruzam o limiar naquele ponto. Mesmo controle de RES-T-072 secao 7, agora sobre a lista");
p("inteira de estados em vez de so o top-1.");
p();
p("| ponto | k real | media k shuffle | sigma | min | max | k real acima das " + M + "? |");
p("|---|--:|--:|--:|--:|--:|---|");
const distribuicoes = [];
for (let idx = 0; idx < asof.length; idx += 1) {
  const T = Date.parse(asof[idx].pt.T);
  const estruturas = passagensAsOf(cadeias, T);
  const kReal = conjuntos[idx].cruzam.length;
  const ks = [];
  for (let s = 1; s <= M; s += 1) ks.push(kEmbaralhado(estruturas, xorshift(s * 2654435761), T));
  const media = ks.reduce((a, b) => a + b, 0) / M;
  const sigma = Math.sqrt(ks.reduce((a, b) => a + Math.pow(b - media, 2), 0) / M);
  const mn = Math.min.apply(null, ks);
  const mx = Math.max.apply(null, ks);
  distribuicoes.push({ rotulo: asof[idx].pt.rotulo, ks: ks });
  p("| " + asof[idx].pt.rotulo + " | " + kReal + " | " + media.toFixed(2) + " | " + sigma.toFixed(2) + " | " + mn + " | " + mx + " | " + (kReal > mx ? "SIM" : "nao") + " |");
}
p();
p("M = " + M + " realizacoes; percentil extremo resolvivel = 1 - 1/" + M + " = p" + ((1 - 1 / M) * 100).toFixed(1) + ".");
p("Nada aqui sustenta afirmacao a p99.");
p();
p("### 4.1 Distribuicao bruta de k por ponto (as " + M + " realizacoes)");
for (const d of distribuicoes) {
  const cont = {};
  for (const k of d.ks) cont[k] = (cont[k] || 0) + 1;
  p("  " + d.rotulo + " ".repeat(Math.max(1, 20 - d.rotulo.length)) + Object.keys(cont).sort((a, b) => a - b).map((k) => "k=" + k + ":" + cont[k]).join("  "));
}
p();

// ---------------------------------------------------------------------------------------
// Secao 5 — anomalias que o programa detecta sozinho (papel, secao 7)
// ---------------------------------------------------------------------------------------
p("## 5. Deteccao automatica de anomalia");
p();
p("### 5.1 Razao explosiva por denominador pequeno");
p("(estados que cruzam com media_horas <= 1h: a razao pode ser artefato do piso de 0,1h de horas())");
let achouPiso = false;
for (const item of asof) {
  for (const linha of item.v.espera_por_estado) {
    if (cruza(linha) && linha.media_horas <= 1) {
      achouPiso = true;
      p("  " + item.pt.rotulo + ": " + linha.estado + " media_horas=" + linha.media_horas + " rec2d=" + linha.janela[W].media_recente_horas + " r=" + razao(linha) + " n=" + linha.janela[W].n);
    }
  }
}
if (!achouPiso) p("  nenhum estado que cruza tem media_horas <= 1h");
p();
p("### 5.2 Identidade do top-1 ao longo dos oito pontos");
p("  sequencia: " + asof.map((a) => a.v.gargalo.estado).join(" / "));
let trocas = 0;
for (let i = 1; i < asof.length; i += 1) if (asof[i].v.gargalo.estado !== asof[i - 1].v.gargalo.estado) trocas += 1;
p("  trocas dentro dos oito pontos: " + trocas);
p();
p("### 5.3 Estados presentes por ponto");
for (const item of asof) {
  p("  " + item.pt.rotulo + " ".repeat(Math.max(1, 20 - item.pt.rotulo.length)) + item.v.espera_por_estado.length + " estados: " + item.v.espera_por_estado.map((x) => x.estado).join(", "));
}
p();
p("### 5.4 Forma da grandeza (RC-T-072 achado 1): media contra mediana, so nos estados que cruzam");
p("| ponto | estado | rec2d media | rec2d mediana | r(media) | r(mediana) | cruza sob mediana? |");
p("|---|---|--:|--:|--:|--:|---|");
for (const item of asof) {
  for (const linha of item.v.espera_por_estado) {
    if (!cruza(linha)) continue;
    const j = linha.janela[W];
    const rMed = j.mediana_recente_horas != null && linha.media_horas > 0 ? Math.round((j.mediana_recente_horas / linha.media_horas) * 100) / 100 : null;
    p("| " + item.pt.rotulo + " | " + linha.estado + " | " + j.media_recente_horas + " | " + j.mediana_recente_horas + " | " + razao(linha) + " | " + (rMed === null ? "—" : rMed) + " | " + (rMed !== null && rMed >= RAZAO_MIN ? "sim" : "nao") + " |");
  }
}
p();
p("### 5.5 `criada` (o top-1) sob as duas formas, nos oito pontos");
p("Existe para que a leitura de 8.2 do resultado nao dependa de extrapolacao: se RC-T-072");
p("achado 1 for resolvido a favor da mediana, e este `r` que decide se o top-1 passa a cruzar");
p("nos pontos em que hoje nao cruza.");
p("| ponto | media_h | rec2d media | r(media) | rec2d mediana | r(mediana) | cruza(media) | cruza(mediana) |");
p("|---|--:|--:|--:|--:|--:|---|---|");
for (const item of asof) {
  const c = item.v.espera_por_estado.find((x) => x.estado === "criada");
  const j = c.janela[W];
  const rMed = j.mediana_recente_horas != null && c.media_horas > 0 ? Math.round((j.mediana_recente_horas / c.media_horas) * 100) / 100 : null;
  p("| " + item.pt.rotulo + " | " + c.media_horas + " | " + j.media_recente_horas + " | " + razao(c) + " | " + j.mediana_recente_horas + " | " + (rMed === null ? "—" : rMed) + " | " + (cruza(c) ? "SIM" : "nao") + " | " + (rMed !== null && j.n >= N_MIN && rMed >= RAZAO_MIN ? "SIM" : "nao") + " |");
}
p();

if (require.main === module) process.stdout.write(out.join("\n") + "\n");

// Interface reutilizavel. `vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao a copia verbatim de
// replay.js (T-106) e ficam expostos para que o proximo a medir nao reimplemente o instrumento
// — que e a razao pela qual replay.js existe (RC-T-072 achado 3). `cadeiasDoCsv`,
// `passagensAsOf` e `kEmbaralhado` sao desta tarefa: leitura de cadeia congelada em CSV,
// reconstrucao das passagens fechadas por estado, e o controle shuffle sobre a varredura.
// `PONTOS`, `W`, `RAZAO_MIN` e `N_MIN` sao os valores pre-registrados fora desta tarefa.
// `relatorio` e a saida bruta ja renderizada, para quem quiser conferir sem re-executar.
module.exports = {
  GRADE_W: GRADE_W,
  PONTOS: PONTOS,
  W: W,
  RAZAO_MIN: RAZAO_MIN,
  N_MIN: N_MIN,
  horas: horas,
  mediana: mediana,
  vazaoAsOf: vazaoAsOf,
  cadeiasDoCsv: cadeiasDoCsv,
  passagensAsOf: passagensAsOf,
  kEmbaralhado: kEmbaralhado,
  xorshift: xorshift,
  razao: razao,
  cruza: cruza,
  cadeias: cadeias,
  conjuntos: conjuntos,
  relatorio: out.join("\n") + "\n",
};

## research/tarefas/T-105/outbox/tabelas/medicao.txt

# T-105 — varredura de todos os estados nos oito pontos de RES-T-047 secao 4

## 0.1 Proveniencia da entrada e do instrumento
cadeia congelada .......... bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv
  sha256 conferido ........ af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919
  bytes ................... 57505
  linhas .................. 1296
  tarefas ................. 114
  primeiro evento ......... 2026-08-11T20:57:50.063Z
  ultimo evento ........... 2026-08-26T14:05:36.457Z
replay.js (instrumento) ... bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js
  sha256 conferido ........ dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a

## 0.2 Copia verbatim do instrumento, pelo extrator canonico
(research/ferramentas/extrair-declaracao-js.js, congelado no bundle)
  vazaoAsOf: bytes 2980 x 2980 — IDENTICOS
  mediana: bytes 187 x 187 — IDENTICOS
  horas = bytes 56 x 56 — IDENTICOS
  GRADE_W = bytes 41 x 41 — IDENTICOS

## 1. Ground truth — o estado `criada` nos oito pontos

### 1.1 Contra RES-T-047 secao 4 (horas / passagens / media_horas)

| ponto | T | pub horas | obt horas | pub pass | obt pass | pub media | obt media | confere |
|---|---|--:|--:|--:|--:|--:|--:|---|
| 2026-08-12 | 2026-08-12T22:31:00Z | 193.5 | 193.4 | 34 | 34 | 5.7 | 5.7 | X.. |
| 2026-08-13 | 2026-08-14T01:21:00Z | 543.9 | 543.9 | 34 | 34 | 16 | 16 | sim |
| 2026-08-14 | 2026-08-14T23:46:00Z | 785 | 785 | 41 | 41 | 19.1 | 19.1 | sim |
| 2026-08-15 | 2026-08-15T04:15:00Z | 808 | 808 | 41 | 41 | 19.7 | 19.7 | sim |
| 2026-08-16 | 2026-08-16T13:56:00Z | 975 | 975 | 52 | 52 | 18.7 | 18.7 | sim |
| 2026-08-18 | 2026-08-18T15:16:00Z | 1339.6 | 1339.6 | 64 | 64 | 20.9 | 20.9 | sim |
| 2026-08-19 | 2026-08-19T03:45:00Z | 1353.2 | 1353.2 | 68 | 68 | 19.9 | 19.9 | sim |
| 2026-08-19 (vivo) | 2026-08-19T23:21:00Z | 1359.2 | 1359.2 | 71 | 71 | 19.1 | 19.1 | sim |

celulas conferidas: 24 — iguais: 23 — divergentes: 1

### 1.2 Contra RES-T-072 secao 6 (media_recente_horas em W=2d, n, r) — so `criada`

| ponto | pub rec2d | obt rec2d | pub n | obt n | pub r | obt r | criada e top-1? | confere |
|---|--:|--:|--:|--:|--:|--:|---|---|
| 2026-08-12 | 9.6 | 9.6 | 20 | 20 | 1.68 | 1.68 | sim | sim |
| 2026-08-13 | 10.1 | 10.1 | 22 | 22 | 0.63 | 0.63 | sim | sim |
| 2026-08-14 | 41.8 | 41.8 | 14 | 14 | 2.19 | 2.19 | sim | sim |
| 2026-08-15 | 32 | 32 | 19 | 19 | 1.62 | 1.62 | sim | sim |
| 2026-08-16 | 26.9 | 26.9 | 22 | 22 | 1.44 | 1.44 | sim | sim |
| 2026-08-18 | 27.4 | 27.4 | 16 | 16 | 1.31 | 1.31 | sim | sim |
| 2026-08-19 | 20.7 | 20.7 | 18 | 18 | 1.04 | 1.04 | sim | sim |
| 2026-08-19 (vivo) | 14.8 | 14.8 | 18 | 18 | 0.77 | 0.77 | sim | sim |

celulas conferidas: 24 — iguais: 24 — divergentes: 0
`criada` e o top-1 por soma vitalicia em 8 dos 8 pontos

## 2. Varredura — todos os estados, nos oito pontos, limiar de producao
(W = 2d, r >= 1.5, n >= 5; r = media_recente_horas / media_horas do MESMO estado)

### 2026-08-12  —  T = 2026-08-12T22:31:00Z

| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |
|---|--:|--:|--:|--:|--:|--:|---|---|
| criada | 193.4 | 34 | 5.7 | 20 | 9.6 | 1.68 | **SIM** | TOP-1 |
| bloqueada | 14.3 | 12 | 1.2 | 12 | 1.2 | 1 | nao |  |
| montando_contexto | 8.8 | 20 | 0.4 | 20 | 0.4 | 1 | nao |  |
| resultado_entregue | 1.3 | 8 | 0.2 | 8 | 0.2 | 1 | nao |  |
| contexto_pendente | 0.4 | 20 | 0 | 20 | 0 | — | nao |  |
| reivindicada | 0.1 | 8 | 0 | 8 | 0 | — | nao |  |
| contexto_pronto | 0 | 8 | 0 | 8 | 0 | — | nao |  |
| executando | 0 | 8 | 0 | 8 | 0 | — | nao |  |
| em_revisao | 0 | 8 | 0 | 8 | 0 | — | nao |  |

conjunto que cruza: {criada}  —  top-1: criada  —  o top-1 cruza? sim

### 2026-08-13  —  T = 2026-08-14T01:21:00Z

| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |
|---|--:|--:|--:|--:|--:|--:|---|---|
| criada | 543.9 | 34 | 16 | 22 | 10.1 | 0.63 | nao | TOP-1 |
| resultado_entregue | 22.4 | 9 | 2.5 | 9 | 2.5 | 1 | nao |  |
| bloqueada | 14.5 | 13 | 1.1 | 13 | 1.1 | 1 | nao |  |
| montando_contexto | 8.9 | 23 | 0.4 | 23 | 0.4 | 1 | nao |  |
| contexto_pronto | 0.7 | 10 | 0.1 | 9 | 0 | 0 | nao |  |
| contexto_pendente | 0.5 | 23 | 0 | 23 | 0 | — | nao |  |
| reivindicada | 0.2 | 9 | 0 | 9 | 0 | — | nao |  |
| em_revisao | 0.2 | 9 | 0 | 9 | 0 | — | nao |  |
| executando | 0.1 | 9 | 0 | 9 | 0 | — | nao |  |

conjunto que cruza: {vazio}  —  top-1: criada  —  o top-1 cruza? nao

### 2026-08-14  —  T = 2026-08-14T23:46:00Z

| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |
|---|--:|--:|--:|--:|--:|--:|---|---|
| criada | 785 | 41 | 19.1 | 14 | 41.8 | 2.19 | **SIM** | TOP-1 |
| resultado_entregue | 33.5 | 14 | 2.4 | 6 | 5.4 | 2.25 | **SIM** |  |
| bloqueada | 14.5 | 20 | 0.7 | 8 | 0 | 0 | nao |  |
| montando_contexto | 9.3 | 35 | 0.3 | 15 | 0 | 0 | nao |  |
| contexto_pronto | 2.7 | 15 | 0.2 | 6 | 0.4 | 2 | **SIM** |  |
| em_conformidade | 2.6 | 5 | 0.5 | 5 | 0.5 | 1 | nao |  |
| reivindicada | 2.3 | 14 | 0.2 | 6 | 0.4 | 2 | **SIM** |  |
| contexto_pendente | 1 | 35 | 0 | 15 | 0 | — | nao |  |
| em_revisao | 0.9 | 14 | 0.1 | 6 | 0.1 | 1 | nao |  |
| executando | 0.4 | 14 | 0 | 6 | 0.1 | — | nao |  |

conjunto que cruza: {criada, resultado_entregue, contexto_pronto, reivindicada}  —  top-1: criada  —  o top-1 cruza? sim

### 2026-08-15  —  T = 2026-08-15T04:15:00Z

| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |
|---|--:|--:|--:|--:|--:|--:|---|---|
| criada | 808 | 41 | 19.7 | 19 | 32 | 1.62 | **SIM** | TOP-1 |
| resultado_entregue | 37.2 | 15 | 2.5 | 7 | 5.1 | 2.04 | **SIM** |  |
| bloqueada | 14.5 | 20 | 0.7 | 7 | 0 | 0 | nao |  |
| montando_contexto | 12.4 | 41 | 0.3 | 19 | 0.2 | 0.67 | nao |  |
| contexto_pronto | 7.8 | 21 | 0.4 | 6 | 0.4 | 1 | nao |  |
| em_conformidade | 2.6 | 5 | 0.5 | 5 | 0.5 | 1 | nao |  |
| reivindicada | 2.3 | 15 | 0.2 | 6 | 0.4 | 2 | **SIM** |  |
| em_revisao | 1.3 | 15 | 0.1 | 6 | 0.1 | 1 | nao |  |
| contexto_pendente | 1.2 | 41 | 0 | 19 | 0 | — | nao |  |
| executando | 0.7 | 15 | 0 | 6 | 0.1 | — | nao |  |

conjunto que cruza: {criada, resultado_entregue, reivindicada}  —  top-1: criada  —  o top-1 cruza? sim

### 2026-08-16  —  T = 2026-08-16T13:56:00Z

| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |
|---|--:|--:|--:|--:|--:|--:|---|---|
| criada | 975 | 52 | 18.7 | 22 | 26.9 | 1.44 | nao | TOP-1 |
| contexto_pronto | 95.5 | 26 | 3.7 | 12 | 5.9 | 1.59 | **SIM** |  |
| em_revisao | 56.2 | 23 | 2.4 | 13 | 4.3 | 1.79 | **SIM** |  |
| resultado_entregue | 50.1 | 23 | 2.2 | 12 | 1.5 | 0.68 | nao |  |
| bloqueada | 14.9 | 21 | 0.7 | 7 | 0 | 0 | nao |  |
| montando_contexto | 12.8 | 46 | 0.3 | 22 | 0.2 | 0.67 | nao |  |
| em_conformidade | 6.6 | 12 | 0.6 | 10 | 0.6 | 1 | nao |  |
| reivindicada | 2.8 | 23 | 0.1 | 11 | 0 | 0 | nao |  |
| contexto_pendente | 1.9 | 46 | 0 | 22 | 0.1 | — | nao |  |
| executando | 1.4 | 22 | 0.1 | 11 | 0.1 | 1 | nao |  |

conjunto que cruza: {contexto_pronto, em_revisao}  —  top-1: criada  —  o top-1 cruza? nao

### 2026-08-18  —  T = 2026-08-18T15:16:00Z

| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |
|---|--:|--:|--:|--:|--:|--:|---|---|
| criada | 1339.6 | 64 | 20.9 | 16 | 27.4 | 1.31 | nao | TOP-1 |
| bloqueada | 232 | 28 | 8.3 | 0 | — | — | nao |  |
| contexto_pronto | 122.2 | 32 | 3.8 | 9 | 5.6 | 1.47 | nao |  |
| contexto_pendente | 97.4 | 62 | 1.6 | 10 | 0.1 | 0.06 | nao |  |
| resultado_entregue | 62.9 | 38 | 1.7 | 14 | 0.8 | 0.47 | nao |  |
| em_revisao | 59.9 | 37 | 1.6 | 13 | 0.3 | 0.19 | nao |  |
| em_conformidade | 34.4 | 23 | 1.5 | 12 | 2.4 | 1.6 | **SIM** |  |
| montando_contexto | 31.8 | 56 | 0.6 | 10 | 1.9 | 3.17 | **SIM** |  |
| reivindicada | 6.3 | 32 | 0.2 | 9 | 0.4 | 2 | **SIM** |  |
| executando | 2 | 32 | 0.1 | 9 | 0.1 | 1 | nao |  |

conjunto que cruza: {em_conformidade, montando_contexto, reivindicada}  —  top-1: criada  —  o top-1 cruza? nao

### 2026-08-19  —  T = 2026-08-19T03:45:00Z

| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |
|---|--:|--:|--:|--:|--:|--:|---|---|
| criada | 1353.2 | 68 | 19.9 | 18 | 20.7 | 1.04 | nao | TOP-1 |
| bloqueada | 312.2 | 31 | 10.1 | 3 | 23.7 | 2.35 | nao |  |
| contexto_pendente | 219.3 | 71 | 3.1 | 12 | 4.1 | 1.32 | nao |  |
| contexto_pronto | 125.3 | 37 | 3.4 | 10 | 0.6 | 0.18 | nao |  |
| resultado_entregue | 66.6 | 43 | 1.5 | 13 | 0.7 | 0.47 | nao |  |
| em_revisao | 61.4 | 42 | 1.5 | 12 | 0.3 | 0.2 | nao |  |
| em_conformidade | 36.2 | 26 | 1.4 | 8 | 0.8 | 0.57 | nao |  |
| montando_contexto | 32.6 | 61 | 0.5 | 13 | 1.5 | 3 | **SIM** |  |
| reivindicada | 12 | 37 | 0.3 | 10 | 0.8 | 2.67 | **SIM** |  |
| executando | 2 | 37 | 0.1 | 10 | 0.1 | 1 | nao |  |

conjunto que cruza: {montando_contexto, reivindicada}  —  top-1: criada  —  o top-1 cruza? nao

### 2026-08-19 (vivo)  —  T = 2026-08-19T23:21:00Z

| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |
|---|--:|--:|--:|--:|--:|--:|---|---|
| criada | 1359.2 | 71 | 19.1 | 18 | 14.8 | 0.77 | nao | TOP-1 |
| contexto_pendente | 475.6 | 82 | 5.8 | 17 | 8.3 | 1.43 | nao |  |
| bloqueada | 406.7 | 35 | 11.6 | 12 | 30.4 | 2.62 | **SIM** |  |
| contexto_pronto | 135.1 | 42 | 3.2 | 14 | 1.1 | 0.34 | nao |  |
| resultado_entregue | 71.4 | 49 | 1.5 | 19 | 0.7 | 0.47 | nao |  |
| em_revisao | 63.4 | 48 | 1.3 | 18 | 0.3 | 0.23 | nao |  |
| em_conformidade | 48.5 | 29 | 1.7 | 11 | 1.7 | 1 | nao |  |
| montando_contexto | 33.3 | 67 | 0.5 | 17 | 0.1 | 0.2 | nao |  |
| reivindicada | 12.9 | 42 | 0.3 | 15 | 0.6 | 2 | **SIM** |  |
| executando | 2 | 42 | 0 | 15 | 0 | — | nao |  |

conjunto que cruza: {bloqueada, reivindicada}  —  top-1: criada  —  o top-1 cruza? nao

## 3. Criterio de morte

Pre-registrado em tarefa.md: "Se o conjunto de estados que cruza o limiar for identico ao
top-1 nos oito pontos, a varredura nao acrescenta informacao e a tarefa falhou."

| ponto | conjunto que cruza | tamanho | top-1 | conjunto == {top-1}? |
|---|---|--:|---|---|
| 2026-08-12 | {criada} | 1 | criada | SIM |
| 2026-08-13 | {vazio} | 0 | criada | NAO |
| 2026-08-14 | {criada, resultado_entregue, contexto_pronto, reivindicada} | 4 | criada | NAO |
| 2026-08-15 | {criada, resultado_entregue, reivindicada} | 3 | criada | NAO |
| 2026-08-16 | {contexto_pronto, em_revisao} | 2 | criada | NAO |
| 2026-08-18 | {em_conformidade, montando_contexto, reivindicada} | 3 | criada | NAO |
| 2026-08-19 | {montando_contexto, reivindicada} | 2 | criada | NAO |
| 2026-08-19 (vivo) | {bloqueada, reivindicada} | 2 | criada | NAO |

pontos em que o conjunto e identico ao top-1: 1 de 8
veredito do criterio de morte: NAO FALHOU (a varredura acrescenta informacao em pelo menos um ponto)

Contagem auxiliar, que o criterio nao pede mas a leitura exige:
  pontos com conjunto VAZIO ......................... 1 (2026-08-13)
  pontos em que o TOP-1 nao cruza mas outro cruza ... 4 (2026-08-16, 2026-08-18, 2026-08-19, 2026-08-19 (vivo))
  pontos em que so o top-1 cruza .................... 1 (2026-08-12)
  estados NAO-top-1 que cruzam, por ponto ........... 0 / 0 / 3 / 2 / 2 / 3 / 2 / 2  (soma 14)
  estados distintos invisiveis ao alarme atual ...... {resultado_entregue, contexto_pronto, reivindicada, em_revisao, em_conformidade, montando_contexto, bloqueada}

## 4. Controle shuffle — 30 seeds, sobre a varredura inteira

Embaralha QUAL `dt` pertence a cada instante de fechamento, DENTRO de cada estado,
preservando a marginal dos `dt` e o conjunto de instantes. Mede `k` = quantos estados
cruzam o limiar naquele ponto. Mesmo controle de RES-T-072 secao 7, agora sobre a lista
inteira de estados em vez de so o top-1.

| ponto | k real | media k shuffle | sigma | min | max | k real acima das 30? |
|---|--:|--:|--:|--:|--:|---|
| 2026-08-12 | 1 | 1.00 | 0.00 | 1 | 1 | nao |
| 2026-08-13 | 0 | 0.00 | 0.00 | 0 | 0 | nao |
| 2026-08-14 | 4 | 1.77 | 1.12 | 0 | 4 | nao |
| 2026-08-15 | 3 | 1.30 | 1.04 | 0 | 4 | nao |
| 2026-08-16 | 2 | 1.20 | 0.95 | 0 | 4 | nao |
| 2026-08-18 | 3 | 1.23 | 0.80 | 0 | 4 | nao |
| 2026-08-19 | 2 | 1.50 | 1.20 | 0 | 4 | nao |
| 2026-08-19 (vivo) | 2 | 1.33 | 0.94 | 0 | 3 | nao |

M = 30 realizacoes; percentil extremo resolvivel = 1 - 1/30 = p96.7.
Nada aqui sustenta afirmacao a p99.

### 4.1 Distribuicao bruta de k por ponto (as 30 realizacoes)
  2026-08-12          k=1:30
  2026-08-13          k=0:30
  2026-08-14          k=0:4  k=1:9  k=2:9  k=3:6  k=4:2
  2026-08-15          k=0:7  k=1:12  k=2:7  k=3:3  k=4:1
  2026-08-16          k=0:7  k=1:13  k=2:8  k=3:1  k=4:1
  2026-08-18          k=0:4  k=1:17  k=2:8  k=4:1
  2026-08-19          k=0:8  k=1:7  k=2:9  k=3:4  k=4:2
  2026-08-19 (vivo)   k=0:6  k=1:12  k=2:8  k=3:4

## 5. Deteccao automatica de anomalia

### 5.1 Razao explosiva por denominador pequeno
(estados que cruzam com media_horas <= 1h: a razao pode ser artefato do piso de 0,1h de horas())
  2026-08-14: contexto_pronto media_horas=0.2 rec2d=0.4 r=2 n=6
  2026-08-14: reivindicada media_horas=0.2 rec2d=0.4 r=2 n=6
  2026-08-15: reivindicada media_horas=0.2 rec2d=0.4 r=2 n=6
  2026-08-18: montando_contexto media_horas=0.6 rec2d=1.9 r=3.17 n=10
  2026-08-18: reivindicada media_horas=0.2 rec2d=0.4 r=2 n=9
  2026-08-19: montando_contexto media_horas=0.5 rec2d=1.5 r=3 n=13
  2026-08-19: reivindicada media_horas=0.3 rec2d=0.8 r=2.67 n=10
  2026-08-19 (vivo): reivindicada media_horas=0.3 rec2d=0.6 r=2 n=15

### 5.2 Identidade do top-1 ao longo dos oito pontos
  sequencia: criada / criada / criada / criada / criada / criada / criada / criada
  trocas dentro dos oito pontos: 0

### 5.3 Estados presentes por ponto
  2026-08-12          9 estados: criada, bloqueada, montando_contexto, resultado_entregue, contexto_pendente, reivindicada, contexto_pronto, executando, em_revisao
  2026-08-13          9 estados: criada, resultado_entregue, bloqueada, montando_contexto, contexto_pronto, contexto_pendente, reivindicada, em_revisao, executando
  2026-08-14          10 estados: criada, resultado_entregue, bloqueada, montando_contexto, contexto_pronto, em_conformidade, reivindicada, contexto_pendente, em_revisao, executando
  2026-08-15          10 estados: criada, resultado_entregue, bloqueada, montando_contexto, contexto_pronto, em_conformidade, reivindicada, em_revisao, contexto_pendente, executando
  2026-08-16          10 estados: criada, contexto_pronto, em_revisao, resultado_entregue, bloqueada, montando_contexto, em_conformidade, reivindicada, contexto_pendente, executando
  2026-08-18          10 estados: criada, bloqueada, contexto_pronto, contexto_pendente, resultado_entregue, em_revisao, em_conformidade, montando_contexto, reivindicada, executando
  2026-08-19          10 estados: criada, bloqueada, contexto_pendente, contexto_pronto, resultado_entregue, em_revisao, em_conformidade, montando_contexto, reivindicada, executando
  2026-08-19 (vivo)   10 estados: criada, contexto_pendente, bloqueada, contexto_pronto, resultado_entregue, em_revisao, em_conformidade, montando_contexto, reivindicada, executando

### 5.4 Forma da grandeza (RC-T-072 achado 1): media contra mediana, so nos estados que cruzam
| ponto | estado | rec2d media | rec2d mediana | r(media) | r(mediana) | cruza sob mediana? |
|---|---|--:|--:|--:|--:|---|
| 2026-08-12 | criada | 9.6 | 8.5 | 1.68 | 1.49 | nao |
| 2026-08-14 | criada | 41.8 | 48.4 | 2.19 | 2.53 | sim |
| 2026-08-14 | resultado_entregue | 5.4 | 0.7 | 2.25 | 0.29 | nao |
| 2026-08-14 | contexto_pronto | 0.4 | 0.2 | 2 | 1 | nao |
| 2026-08-14 | reivindicada | 0.4 | 0.1 | 2 | 0.5 | nao |
| 2026-08-15 | criada | 32 | 43.3 | 1.62 | 2.2 | sim |
| 2026-08-15 | resultado_entregue | 5.1 | 1.2 | 2.04 | 0.48 | nao |
| 2026-08-15 | reivindicada | 0.4 | 0.1 | 2 | 0.5 | nao |
| 2026-08-16 | contexto_pronto | 5.9 | 5.1 | 1.59 | 1.38 | nao |
| 2026-08-16 | em_revisao | 4.3 | 0.2 | 1.79 | 0.08 | nao |
| 2026-08-18 | em_conformidade | 2.4 | 1.1 | 1.6 | 0.73 | nao |
| 2026-08-18 | montando_contexto | 1.9 | 0.1 | 3.17 | 0.17 | nao |
| 2026-08-18 | reivindicada | 0.4 | 0.2 | 2 | 1 | nao |
| 2026-08-19 | montando_contexto | 1.5 | 0.1 | 3 | 0.2 | nao |
| 2026-08-19 | reivindicada | 0.8 | 0.2 | 2.67 | 0.67 | nao |
| 2026-08-19 (vivo) | bloqueada | 30.4 | 24.9 | 2.62 | 2.15 | sim |
| 2026-08-19 (vivo) | reivindicada | 0.6 | 0.2 | 2 | 0.67 | nao |

### 5.5 `criada` (o top-1) sob as duas formas, nos oito pontos
Existe para que a leitura de 8.2 do resultado nao dependa de extrapolacao: se RC-T-072
achado 1 for resolvido a favor da mediana, e este `r` que decide se o top-1 passa a cruzar
nos pontos em que hoje nao cruza.
| ponto | media_h | rec2d media | r(media) | rec2d mediana | r(mediana) | cruza(media) | cruza(mediana) |
|---|--:|--:|--:|--:|--:|---|---|
| 2026-08-12 | 5.7 | 9.6 | 1.68 | 8.5 | 1.49 | SIM | nao |
| 2026-08-13 | 16 | 10.1 | 0.63 | 8.5 | 0.53 | nao | nao |
| 2026-08-14 | 19.1 | 41.8 | 2.19 | 48.4 | 2.53 | SIM | SIM |
| 2026-08-15 | 19.7 | 32 | 1.62 | 43.3 | 2.2 | SIM | SIM |
| 2026-08-16 | 18.7 | 26.9 | 1.44 | 30.9 | 1.65 | nao | SIM |
| 2026-08-18 | 20.9 | 27.4 | 1.31 | 28.9 | 1.38 | nao | nao |
| 2026-08-19 | 19.9 | 20.7 | 1.04 | 16.5 | 0.83 | nao | nao |
| 2026-08-19 (vivo) | 19.1 | 14.8 | 0.77 | 6.9 | 0.36 | nao | nao |

## research/revisoes/RC-T-105-a-3-3-afirma-que-os-numeros-dos-outros-nove-estados-nunca-fo.md

---
id: RC-T-105
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-105
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-09-06T23:57:24-03:00
atualizado_em: 2026-09-07T05:52:34-03:00
---

# RC-T-105 — a §3.3 afirma que os numeros dos outros nove estados nunca foram publicados por ninguem, e as sete projecoes congeladas NO PROPRIO BUNDLE os publicam: conferindo-as, o T de 15/ago erra por 12h e 21 de 27 celulas dos nove estados divergem

## Contrato e execução

**Prometido.** Rodar a varredura de todos os estados contra os oito pontos de `RES-T-047` §4 e
responder se o conjunto que cruza o limiar e identico ao top-1 nos oito. **Medido.** A varredura
existe, roda, e responde: identico em 1 de 8. **Lacuna.** A entrega ancora 48 celulas, e todas as
48 sao do estado `criada` — um dos dez que ela le. A §3.3 declara essa limitacao com honestidade
rara e depois a justifica com uma afirmacao de ausencia que e **falsa**, e e a falsidade dessa
justificativa, e nao a limitacao, que produz o achado 1.

Reproduzi a entrega antes de critica-la. `node outbox/codigo/varredura-estados.js` devolve
`medicao.txt` com `sha256 621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827`,
**identico** ao publicado na §2; o programa fecha em `88994fcb...`, tambem identico. Os digests da
entrega estao certos e a medicao e deterministica.

## Achados

### 1. `bloqueante` — pergunta 9: a §3.3 afirma ausencia sobre fonte congelada no proprio bundle sem conferir o corpo dela, e conferindo-a o `T` de 15/ago erra por 12h

A §3.3 escreve, sobre os outros nove estados: *"ele **nao** valida os numeros dos outros nove
estados, que nunca foram publicados por ninguem"*. A segunda metade e afirmacao de ausencia sobre
o corpus, e sustenta a decisao de nao ancorar nove decimos da varredura.

Ela e falsa, e a fonte que a refuta esta **dentro do bundle**, incorporada pelo proprio executor
como *"a fonte primaria dos sete primeiros dos oito pontos"*: as sete
`bundle/arquivos/research/projecoes/retrospectiva-2026-08-{12,13,14,15,16,18,19}.md` publicam,
na secao *"Vazao"*, uma tabela de `horas | passagens | media` para **todos os dez estados**.
Exemplo verbatim de `retrospectiva-2026-08-16.md`:

```
| `contexto_pronto` | 95.5h | 26 | 3.7h |
| `em_revisao`      | 56.2h | 23 | 2.4h |
```

que sao, celula por celula, as duas linhas que a §4 da entrega publica como resultado novo para
16/ago. Pela norma do papel secao 2: *"Se a fonte congelada ja registra o fato, a alegacao de
ausencia ou ineditismo e falsa mesmo quando a medicao nova esta correta."*

**O dano nao e retorico, e por isso e `bloqueante` e nao `menor`.** Fiz a comparacao que a
afirmacao de ausencia dispensou — 204 celulas (nove ou dez estados x tres colunas x sete pontos):

| ponto | celulas divergentes |
|---|--:|
| 12/ago | 1 (o residuo de 0,1h ja declarado na §3.1) |
| 13/ago | 0 |
| 14/ago | 0 |
| **15/ago** | **21** |
| 16/ago | 0 |
| 18/ago | 0 |
| 19/ago | 8 |

**TOTAL: 204 celulas, 174 iguais, 30 divergentes.**

O bloco de 15/ago nao e ruido de arredondamento: `contexto_pronto` da `54,8h | 22 | 2,5h` na
projecao congelada contra `7,8 | 21 | 0,4` na varredura; `em_revisao` da `19,6h | 21 | 0,9h`
contra `1,3 | 15 | 0,1`. Sao fatores de 7x e 15x.

**Causa, medida e nao suposta.** Varri minuto a minuto o dia 15/ago pontuando quantas das 30
celulas a varredura reproduz:

| ponto | `T` declarado | celulas | melhor `T` do dia | celulas |
|---|---|--:|---|--:|
| 15/ago | `2026-08-15T04:15Z` | **9/30** | `2026-08-15T16:16Z` | **30/30** |
| 19/ago | `2026-08-19T03:45Z` | 22/30 | `2026-08-19T04:03Z` | 28/30 |
| 16/ago | `2026-08-16T13:56Z` | **30/30** | `2026-08-16T13:56Z` | 30/30 |

O `T` de 15/ago esta **12 horas e 1 minuto adiantado**. Ele passou na ancoragem porque a
ancoragem so olha `criada`, cujos tres valores (`808 | 41 | 19,7`) sao estaveis nessa janela e
batem nos **dois** instantes; nenhum outro estado bate no declarado. Que 16/ago feche 30/30 no
instante declarado prova que o metodo funciona e que o erro e do ponto, nao da varredura.

A entrega declara em §1 que os oito `T` *"nao foram decididos por mim"* — vieram de `RES-T-072`
§2. **O achado nao acusa o executor de te-los inventado**; acusa a entrega de ter afirmado que a
unica conferencia capaz de audita-los era impossivel, quando ela estava no bundle e custa um
`grep`.

**O que isso move na entrega.** A §7.3 publica *"em 15/ago `resultado_entregue` tem `2,04` contra
`1,62` de `criada`"*. No instante correto e `1,61` contra `1,55`: a diferenca cai de `0,42` para
`0,06`, e o exemplo deixa de ser ilustrativo. A §7.1 conta *"8 das 14 travessias nao-top-1 com
`media_horas <= 1h`"*; em 15/ago corrigido `contexto_pronto` sai do piso (`0,4 -> 2,5`) e
`em_revisao` tambem (`0,1 -> 0,9`), entao a contagem muda.

**Menor conserto:** duas linhas, e nenhuma exige experimento novo. (a) trocar *"que nunca foram
publicados por ninguem"* por *"que as sete projecoes congeladas publicam, e que confiro abaixo"*,
e colar a tabela de 204 celulas — o dado ja existe no bundle; (b) recomputar a coluna de 15/ago
com `T = 2026-08-15T16:16Z`, ou declarar o ponto como nao-auditavel. **Nao exijo medicao nova**:
a varredura ja roda nesse instante sem tocar no programa.

### 2. `maior` — a §8.2 afirma que o efeito pratico do parecer bloqueante ancestral esta "medido, nao suposto", e mede so o achado 1 dos dois que ela mesma nomeia

A §8.2 abre com *"os achados 1 e 2 dele alcancam a grandeza que esta varredura reusa"* e continua
*"**O efeito pratico esta medido, nao suposto**"*. O que segue mede exclusivamente o achado 1
(media x mediana). O achado 2 de `RC-T-072` — *"o numerador exclui intervalo aberto e o
denominador o inclui"* — nao reaparece em lugar nenhum da entrega, e a §9 (*"O que NAO foi
medido"*) tambem nao o lista. Ele cai no vao entre as duas secoes: nem medido, nem declarado.

Isso importa mais aqui do que noutra entrega porque `RC-T-072` achado 2 **nomeia esta tarefa pelo
id**: *"Isso alcanca [...] o criterio de morte da tarefa `T-105` [...] com a razao simetrica o
conjunto de hoje tem cinco estados, e nao quatro."*

E o executor teve o numero na mao. `outbox/codigo/varredura-estados.js:124` calcula

```js
media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
```

com o comentario `// RC-T-072 achado 2: denominador simetrico, so passagens fechadas.`
`grep -c media_horas_fechadas` no programa devolve **1**: o campo e computado uma vez e **nunca
lido** — nao entra em `medicao.txt`, nao entra em `resultado.md`.

Rodei a varredura com esse denominador, usando a interface que o proprio programa exporta:

| ponto | conjunto PUBLICADO | conjunto SIMETRICO | muda? |
|---|---|---|---|
| 12/ago | `{criada}` | `{}` | **SIM** |
| 13/ago | `{}` | `{}` | nao |
| 14/ago | `{criada, resultado_entregue, contexto_pronto, reivindicada}` | idem | nao |
| 15/ago | `{criada, resultado_entregue, reivindicada}` | `+ contexto_pronto` | **SIM** |
| 16/ago | `{contexto_pronto, em_revisao}` | idem | nao |
| 18/ago | `{em_conformidade, montando_contexto, reivindicada}` | idem | nao |
| 19/ago | `{montando_contexto, reivindicada}` | `+ contexto_pendente` | **SIM** |
| 19/ago (vivo) | `{bloqueada, reivindicada}` | `+ contexto_pendente` | **SIM** |

**O conjunto muda em 4 dos 8 pontos.** Duas consequencias concretas:

1. a §5 lista *"estados distintos que o alarme nunca olha e que cruzaram ao menos uma vez:
   **sete**"*. Sob o denominador simetrico sao **oito** — falta `contexto_pendente`, que da
   `r = 5,12` em 19/ago (contra `1,32` publicado) e `3,95` em 19/ago-vivo (contra `1,43`). E o
   estado com maior distorcao do corpus, e e invisivel na entrega;
2. `RC-T-072` achado 2 tranquiliza dizendo que `criada` tem *"0,0% de intervalo aberto, entao as
   duas razoes coincidem ali"*. Sobre esta cadeia congelada isso **nao vale em 12/ago**: `criada`
   cai de `r = 1,68` para `r = 1,00`, e o unico ponto em que o conjunto publicado e igual ao
   top-1 fica **vazio**. A tranquilizacao herdada tambem esta errada, e a entrega nao tinha como
   saber sem medir — mas mediu-se em uma linha.

**Menor conserto:** publicar a coluna `media_horas_fechadas` que o programa ja calcula, em
`medicao.txt` §2, com a tabela de conjuntos acima; ou, se o executor preferir nao alterar a
saida, acrescentar o achado 2 a §9 como limite declarado. Qualquer das duas fecha o vao.

### 3. `menor` — a §7.5 explica dois pontos por uma razao que o proprio caso mais visivel contradiz

A §7.5 diz que em 12 e 13/ago *"a janela de 2 dias cobre a cadeia INTEIRA"*, e conclui que ali
`media_recente_horas == media_horas` *"por construcao"* e `r == 1` exatamente. A cadeia comeca em
`2026-08-11T20:57:50Z` e `T` de 12/ago e `22:31Z` — 25,6h depois, de fato menos de dois dias.

Mas no mesmo ponto `criada` tem `pass = 34` e `n(2d) = 20`, e `r = 1,68`, nao `1`. A explicacao
publicada nao cobre o proprio estado que a §5 usa como o unico *"SIM"* dos oito pontos. A razao
verdadeira e outra e esta no codigo: `passagens` soma um intervalo **aberto** por tarefa viva
(`varredura-estados.js:108`, espelhando `retrospectiva.js:180-183`), e intervalo aberto nunca
fecha, logo nunca entra na janela recente. As 14 passagens de diferenca sao tarefas vivas em
`criada`, nao historia fora da janela. A §7.5 escreve *"varios estados"*, o que a salva de ser
falsa, mas o mecanismo que ela nomeia nao e o mecanismo que opera.

**Menor conserto:** uma frase — trocar *"porque o repositorio tinha menos de dois dias de
historia"* por *"nos estados sem tarefa viva; onde ha tarefa viva, `passagens` inclui o intervalo
aberto, que nunca entra na janela"*. E o mesmo mecanismo do achado 2, visto de outro angulo.

## Explicação rival

**A explicacao mais barata que produz as mesmas 14 travessias nao-top-1 sem que o fluxo tenha
nada de especial: `r` nao e comparavel entre estados, por dois vieses de estimador que andam
juntos.** (a) `horas()` arredonda a uma casa, piso `0,1h`, e 8 das 14 travessias vem de estados
com `media_horas <= 1h` — dai `r = 2,00` **exato** em quatro pontos distintos, que e assinatura de
quantizacao e nao de fluxo; (b) o denominador mistura passagens fechadas e intervalos abertos com
fracao que varia por estado (achado 2 acima), deprimindo `r` justamente onde ha tarefa viva presa.

**Ela foi excluida?** Parcialmente, e a entrega merece credito pela parte que fez: a §7.1 constroi
(a) sozinha, com numero, e declara nao ter rodado o teste discriminante; a §6 ja mostra que o `k`
real nao se separa de 30 embaralhamentos; e a §8 classifica a leitura de multiplicidade como
**artefato**, sem promover. Isso e o oposto de esconder. Mas (b) nao e enfrentado em lugar nenhum.

**Por que ela nao derruba a conclusao central, e digo isso a favor da entrega.** Basta um ponto
sobrevivente para o criterio de morte nao disparar, e **16/ago e esse ponto**: ali o conjunto e
`{contexto_pronto 1,59; em_revisao 1,79}` com `media_horas` de `3,7h` e `2,4h` — ambos **longe do
piso**, portanto imunes a (a) —, o conjunto e **identico** sob o denominador simetrico, portanto
imune a (b), e as 30 celulas do ponto reproduzem a projecao congelada **exatamente**. O mesmo vale
para 18/ago (30/30, conjunto identico sob os dois denominadores). A explicacao rival corroi as
contagens e as tabelas por ponto; nao alcanca o veredito.

## O que não caiu

1. **A resposta ao criterio de morte.** Ela sobrevive a tudo que consegui jogar contra ela, e
   inclusive **fortalece**: sob o denominador simetrico o conjunto e identico ao top-1 em
   **0 de 8** em vez de 1 de 8. Nem sob a forma mediana, nem sob o denominador simetrico, nem
   corrigindo o `T` de 15/ago o criterio dispara. **A tarefa nao falhou.**
2. **A reproducibilidade.** `medicao.txt` e byte a byte identico ao republicado, e os dois
   `sha256` da §2 conferem. A entrega e re-executavel por terceiro, que e exatamente o que
   `RC-T-072` achado 3 cobrou de `T-072` e nao teve.
3. **A ancoragem que ela declara.** As 48 celulas de `criada` conferem 47/48, e a unica
   divergencia (`193,4` x `193,5`) e a mesma ja publicada por `RES-T-072`. Reproduz o antecessor
   inclusive no residuo.
4. **A honestidade sobre o controle.** A §6 declara sozinha que o shuffle **nao separou**, recusa
   R3 por isso, e anuncia o limite `p96,7` de `M = 30` antes de qualquer leitura. Conferido: e o
   que os numeros dizem. Isso e o oposto de escolher o controle que aprova.
5. **A §3.3 como postura.** Apesar do achado 1, o paragrafo faz a coisa certa ao recusar dizer
   *"a varredura esta conferida"* e dizer *"48 de 48 conferem no que cobrem"*. O defeito e a
   justificativa falsa, nao a cautela.
6. **A disciplina de escopo.** `W` e a forma da grandeza nao foram tocados com `OP-371` aberta,
   e a §9 lista sete coisas nao medidas. Conferido contra `Exclusoes` do bundle: a selecao de
   fontes nao esconde fonte que mediria a mesma coisa por outro caminho — `RC-T-072` e
   `RC-T-114` estao **dentro**, e sao justamente os que mais atacam a entrega.
7. **Pergunta 10 (selecao de fontes).** Nao derrubou. Li `prova-contexto.md` linha a linha: as
   exclusoes tem motivo individual, varias declaram explicitamente o limite que criam, e a raiz
   nao varrida (`research/tarefas/`) esta nomeada como tal. O bundle nao exclui precedente que
   tornaria o resultado nao-inedito.

## Oportunidades

- **Z-057** (criada nesta rodada, proposta 3 do executor): o controle shuffle nao separa a
  multiplicidade. `oportunidades.js` roteou-a para a **zeladoria** porque o titulo nomeia
  `retrospectiva.js`. Registro que julgo o achado **cientifico** (`papel_alvo:
  agente-cientifico`, classe `conclusao-alem-da-amostra`) e nao de zeladoria; nao forcei
  `--forcar-op` para nao criar registro duplicado, e a promocao cabe ao `zelador` por
  `zeladoria.js promover --op`;
- **OP-642** (criada nesta rodada, proposta 4 do executor): `fila-parada` reporta so o topo de um
  ranking, com o risco de falsa analogia declarado pelo proprio proponente;
- **T-162** e **T-163** (criadas nesta rodada, propostas 1 e 2): resolucao de `horas()` a 3 casas,
  e varredura completa sob a forma mediana. **Aviso registrado na confirmacao e repetido aqui:**
  as duas recontam travessias a partir das tabelas por ponto, e a de 15/ago esta no instante
  errado (achado 1). Corrigir `T` antes de contar, ou as duas herdam o erro;
- **nao abro oportunidade nova para o achado 1.** Ele e conserto de duas linhas dentro desta
  entrega, e a porta certa e a devolucao, nao a fila;
- **`npm run research:preflight` continua falhando por `C-020`**, exatamente como a §11 da entrega
  declara, e por nada que esta rodada escreveu. Conferido: `OP-007`, `OP-018` e `OP-627` ja cobrem
  a entidade. Nao abro uma quarta.

## research/oportunidades/OP-648-res-t-105-secao-3-3-declara-que-os-numeros-dos-outros-nove-e.md

---
id: OP-648
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-105 / RC-T-105 achado 1 (bloqueante, agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-648 — RES-T-105 secao 3.3 declara que os numeros dos outros nove estados nunca foram publicados por ninguem, e as sete projecoes congeladas do proprio bundle os publicam: conferidas, 30 de 204 celulas divergem e o T de 15/ago esta 12h01 adiantado (9/30 celulas no instante declarado contra 30/30 em 2026-08-15T16:16Z)

## Oportunidade

A secao 3.3 de `RES-T-105` justifica ancorar so o estado `criada` com uma afirmacao de
ausencia — *"os numeros dos outros nove estados [...] nunca foram publicados por ninguem"* —
e a fonte que a refuta esta congelada dentro do proprio bundle da tarefa: as sete
`bundle/arquivos/research/projecoes/retrospectiva-2026-08-{12,13,14,15,16,18,19}.md`
publicam, na secao *"Vazao"*, uma tabela `horas | passagens | media` para os **dez** estados.
Conferindo-as (204 celulas: 9-10 estados x 3 colunas x 7 pontos), 174 batem e **30 divergem**,
concentradas em 15/ago (21) e 19/ago (8). A causa medida e o ponto, nao a varredura: o `T`
declarado para 15/ago (`2026-08-15T04:15Z`) reproduz 9 das 30 celulas, e
`2026-08-15T16:16Z` reproduz **30 de 30** — 12 horas e 1 minuto de adiantamento. Que 16/ago
feche 30/30 no instante declarado mostra que o metodo funciona.

## Por que vale

O conserto e de duas linhas e nao exige medicao nova, mas o que ele move e publicado:
a secao 7.3 cai de `2,04 x 1,62` para `1,61 x 1,55` (a diferenca vai de `0,42` para `0,06`,
e o exemplo deixa de ilustrar o que dizia ilustrar), e a contagem da secao 7.1
(*"8 das 14 travessias nao-top-1 com `media_horas <= 1h`"*) muda porque em 15/ago corrigido
`contexto_pronto` sai do piso (`0,4 -> 2,5`) e `em_revisao` tambem (`0,1 -> 0,9`).

Nao fazer custa mais do que a propria entrega: `T-162` e `T-163` foram confirmadas nesta
mesma rodada e **as duas recontam travessias a partir das tabelas por ponto de `RES-T-105`**.
Enquanto 15/ago estiver no instante errado, elas herdam o erro — o aviso ja esta escrito na
secao *Oportunidades* de `RC-T-105`, mas nada no fluxo o impoe.

O `T` de 15/ago nao nasceu aqui: veio de `RES-T-072` secao 2, e a secao 1 de `RES-T-105`
declara que os oito `T` *"nao foram decididos por mim"*. O defeito nao e te-lo usado; e ter
afirmado que a unica conferencia capaz de audita-lo era impossivel quando ela custava um
`grep` dentro do bundle. O ponto passou na ancoragem porque a ancoragem so olha `criada`,
cujos tres valores (`808 | 41 | 19,7`) sao estaveis na janela e batem nos **dois** instantes.

## Custo estimado

Baixo, e ja delimitado por quem mediu: (a) trocar a clausula de ausencia por
*"que as sete projecoes congeladas publicam, e que confiro abaixo"* e colar a tabela de 204
celulas — o dado ja existe no bundle; (b) recomputar a coluna de 15/ago com
`T = 2026-08-15T16:16Z`, ou declarar o ponto como nao-auditavel. A varredura ja roda nesse
instante sem alterar `outbox/codigo/varredura-estados.js`. O que encarece e a jusante: se
`T-162`/`T-163` ja tiverem contado, a recontagem tambem entra.

Fica **fora** desta oportunidade o achado 2 de `RC-T-105` (`maior`): `media_horas_fechadas`
e computado em `varredura-estados.js:124` e nunca lido, e sob o denominador simetrico o
conjunto muda em 4 dos 8 pontos, com `contexto_pendente` (o estado de maior distorcao do
corpus, `r = 5,12` em 19/ago) invisivel na entrega. Ele esta registrado no parecer com
menor conserto proprio e viaja com a tarefa; nao abro fila separada para ele.

## Critério de morte

Rodar `node outbox/codigo/varredura-estados.js` com `T = 2026-08-15T16:16Z` e comparar,
celula a celula, contra a secao *"Vazao"* de
`bundle/arquivos/research/projecoes/retrospectiva-2026-08-15.md`. **Se as 30 celulas do ponto
nao fecharem 30/30 nesse instante**, a causa nomeada aqui (offset de 12h01 no `T`) esta
errada, o conserto de duas linhas nao e suficiente, e esta oportunidade falhou como escrita —
o defeito seria da varredura ou da projecao, nao do ponto.

## Busca de duplicata

`grep -ril "T-105" research/oportunidades/` devolve 8 oportunidades distintas, conferidas uma a uma:
`OP-368`, `OP-431`, `OP-434`, `OP-443`, `OP-452` (todos sobre `propor.js`, classe e
front matter), `OP-642` (`fila-parada` reporta so o topo de um ranking), `OP-643` (o controle
shuffle nao separa a multiplicidade) e `OP-645` (o corpo `## Instrucoes` de `tarefa.md`
truncado pelo reescopo de `OP-452`). **Nenhuma toca a afirmacao de ausencia da secao 3.3 nem
o instante de 15/ago.** `RC-T-105` declara explicitamente *"nao abro oportunidade nova para o
achado 1 [...] a porta certa e a devolucao, nao a fila"*; ela existe porque a saida que o
codigo oferece a um parecer bloqueante em `em_revisao` e `bloqueada --oportunidade`
(`tarefas.js`, comentario de `BLOQUEAVEIS`), e sem este registro a medicao morreria na pasta.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-105` está `bloqueada` por esta OP (último evento de bloqueio, campo `oportunidade`), e o conserto é a reentrega de `T-105` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter), ou a decisão dele de cancelar ou decompor. Uma tarefa separada duplicaria `T-105`. `aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). **Não criar tarefa derivada enquanto `T-105` estiver viva.** Quem concluir a reentrega encerra esta OP.

Seis perguntas: (1) vivo pela leitura da OP: 30 de 204 células medidas pelo autor, não reexecutei; (2) morte observável (`varredura-estados.js` com o `T` corrigido); (3) o dado está no bundle de `T-105`; (4) sem duplicata: `OP-643` e `OP-650` são outros achados sobre `RES-T-105`; (5) conserto de duas linhas nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/oportunidades/OP-650-res-t-105-secao-8-2-afirma-que-o-efeito-do-parecer-ancestral.md

---
id: OP-650
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-105 / RC-T-105 achado 2 (maior, agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-650 — RES-T-105 secao 8.2 afirma que o efeito do parecer ancestral esta medido e mede so 1 dos 2 achados que nomeia: media_horas_fechadas e computado em varredura-estados.js:124 e nunca lido, e sob o denominador simetrico o conjunto que cruza muda em 4 dos 8 pontos

## Oportunidade

A secao 8.2 de `RES-T-105` abre com *"os achados 1 e 2 dele alcancam a grandeza que esta
varredura reusa"* e afirma *"o efeito pratico esta medido, nao suposto"*. O que segue mede
exclusivamente o achado 1 de `RC-T-072` (media x mediana). O achado 2 — *"o numerador exclui
intervalo aberto e o denominador o inclui"* — nao reaparece em lugar nenhum da entrega, e a
secao 9 (*"O que NAO foi medido"*) tambem nao o lista: cai no vao entre as duas secoes, nem
medido nem declarado.

O numero estava na mao do executor. `outbox/codigo/varredura-estados.js:124` calcula

```js
media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
```

com o comentario `// RC-T-072 achado 2: denominador simetrico, so passagens fechadas.`
`grep -c media_horas_fechadas` no programa devolve **1**: o campo e computado uma vez e
**nunca lido** — nao entra em `medicao.txt` nem em `resultado.md`.

Medido em `RC-T-105` pela interface que o proprio programa exporta, o conjunto que cruza o
limiar **muda em 4 dos 8 pontos** sob o denominador simetrico:

| ponto | conjunto PUBLICADO | conjunto SIMETRICO | muda? |
|---|---|---|---|
| 12/ago | `{criada}` | `{}` | **SIM** |
| 13/ago | `{}` | `{}` | nao |
| 14/ago | `{criada, resultado_entregue, contexto_pronto, reivindicada}` | idem | nao |
| 15/ago | `{criada, resultado_entregue, reivindicada}` | `+ contexto_pronto` | **SIM** |
| 16/ago | `{contexto_pronto, em_revisao}` | idem | nao |
| 18/ago | `{em_conformidade, montando_contexto, reivindicada}` | idem | nao |
| 19/ago | `{montando_contexto, reivindicada}` | `+ contexto_pendente` | **SIM** |
| 19/ago (vivo) | `{bloqueada, reivindicada}` | `+ contexto_pendente` | **SIM** |

## Por que vale

Duas afirmacoes publicadas mudam, e nenhuma delas e retorica:

1. a secao 5 lista *"estados distintos que o alarme nunca olha e que cruzaram ao menos uma
   vez: **sete**"*. Sob o denominador simetrico sao **oito** — falta `contexto_pendente`, que
   da `r = 5,12` em 19/ago (contra `1,32` publicado) e `3,95` em 19/ago-vivo (contra `1,43`).
   E o estado de **maior distorcao do corpus**, e e invisivel na entrega;
2. `RC-T-072` achado 2 tranquiliza dizendo que `criada` tem *"0,0% de intervalo aberto, entao
   as duas razoes coincidem ali"*. Sobre esta cadeia congelada isso **nao vale em 12/ago**:
   `criada` cai de `r = 1,68` para `r = 1,00`, e o unico ponto em que o conjunto publicado e
   igual ao top-1 fica **vazio**. A tranquilizacao herdada tambem esta errada, e a entrega nao
   tinha como saber sem medir — mas mediu-se em uma linha.

O que se perde ao nao fazer: `RC-T-105` registrou o achado 2 como `maior` e declarou que ele
*"viaja no parecer"*; `OP-648` o deixou **explicitamente fora** do seu escopo. Fechado o
parecer (rodada de 2026-09-07, `agente-3`), ele nao tem carregador nenhum na fila — e a secao
5 continuaria publicando **sete** onde a propria varredura da tarefa consegue medir **oito**.
Este registro existe para que fechar o parecer nao apague a medicao.

Importa mais aqui do que noutra entrega porque `RC-T-072` achado 2 **nomeia esta tarefa pelo
id**: *"Isso alcanca [...] o criterio de morte da tarefa `T-105` [...] com a razao simetrica o
conjunto de hoje tem cinco estados, e nao quatro."*

**O que isto NAO move.** A resposta ao criterio de morte de `T-105` sobrevive e **fortalece**:
sob o denominador simetrico o conjunto e identico ao top-1 em **0 de 8** em vez de 1 de 8. O
achado e `maior`, nao `bloqueante` — corroi contagens e tabelas por ponto, nao o veredito.

## Custo estimado

Baixo, e ja delimitado por quem mediu. Duas saidas, qualquer uma fecha o vao:
(a) publicar a coluna `media_horas_fechadas` que `varredura-estados.js:124` **ja calcula** em
`medicao.txt` secao 2, com a tabela de conjuntos acima, e corrigir a contagem da secao 5 de
sete para oito; ou (b) se o executor preferir nao alterar a saida do programa, acrescentar o
achado 2 a secao 9 (*"O que NAO foi medido"*) como limite declarado. Nenhuma exige medicao
nova: o campo existe e a varredura ja o computa.

O que encarece: se `T-162` e `T-163` (confirmadas na mesma rodada, e que recontam travessias a
partir das tabelas por ponto de `RES-T-105`) ja tiverem contado sob o denominador publicado, a
recontagem entra junto. Mesma dependencia a jusante que `OP-648` declara.

## Critério de morte

Rodar `node outbox/codigo/varredura-estados.js` lendo `media_horas_fechadas` no lugar de
`media_horas` e recomputar o conjunto que cruza o limiar nos oito pontos de `RES-T-047`
secao 4. **Se o conjunto for identico ao publicado nos oito pontos** — em particular se
`contexto_pendente` NAO entrar em 19/ago e 19/ago-vivo, e se `criada` NAO sair em 12/ago —,
a divergencia de 4 em 8 medida por `RC-T-105` esta errada, o denominador assimetrico nao move
nada nesta cadeia, e esta oportunidade falhou como escrita: a secao 8.2 estaria substantivamente
certa e o vao seria apenas documental.

## Busca de duplicata

`grep -ril "media_horas_fechadas" research/oportunidades/` devolve **so** `OP-648`, e ali o
termo aparece na secao *Custo estimado* justamente para declarar o achado 2 **fora** do escopo
dela (*"nao abro fila separada para ele"*). Mesmo resultado para
`grep -ril "denominador simetrico" research/oportunidades/`.

`grep -ril "intervalo aberto" research/oportunidades/` devolve `OP-366` e `OP-371`, conferidas
uma a uma: `OP-366` (`encerrada`) mede a troca de `vazao.gargalo` de `criada` para
`contexto_pendente` em 22/ago e os limiares calibrados sobre a serie antiga; `OP-371`
(`aceita`) transporta `RC-T-072` **achado 1** — o disparo vivo de `gargalo-espera-recente` como
lote de destravamento. **Nenhuma das duas mede o efeito do denominador assimetrico sobre a
cadeia congelada de `T-105`, nem a contagem de sete-contra-oito estados da secao 5.**

`grep -ril "RC-T-072" research/oportunidades/` devolve ainda `OP-367` (bundle de `T-072`
congela projecoes de 12 a 19/ago), `OP-373` (a escolha de `janelaRecenteDias` inverte sob a
forma mediana) e `OP-445` (artefato de outbox de tarefa bloqueada e incongelavel): nenhuma toca
`media_horas_fechadas`.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: o conserto cai dentro da entrega de `T-105`, que está `bloqueada` e viva (`grep estado_operacional`). Vai na reentrega depois do reescopo pelo `diretor`. Uma tarefa separada duplicaria `T-105`. **Não criar tarefa derivada enquanto `T-105` estiver viva.** Quem concluir a reentrega encerra esta OP.

Seis perguntas: (1) vivo pela leitura: `varredura-estados.js:124` computa `media_horas_fechadas` e não a lê; (2) morte observável; (3) código existe; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/tarefas/T-162/outbox/resultado.md

---
id: bundle:561d8768-2ffa-48e8-9f63-1cd5bde11575:resultado
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-2
tarefa_id: T-162
---

# RES-T-162 — replay de RES-T-105 com `horas()` a 3 casas

## 0. Proveniência e o que está fixo

Réplica de `RES-T-105` (bundle) sobre a cadeia congelada de T-114
(`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B, 114
tarefas — conferido pelo próprio programa, portão de entrada). Instrumento: `vazaoAsOf` de
`replay.js` (T-106), `sha256` `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`
— também conferido pelo portão de entrada do programa, e a cópia verbatim confirmada pelo
extrator canônico (`vazaoAsOf`: 2980×2980 bytes IDÊNTICOS; `mediana`: 187×187 IDÊNTICOS; a linha
`const horas =` original: 56×56 IDÊNTICOS; `const GRADE_W =`: 41×41 IDÊNTICOS — saída de P1,
seção 0.2).

`outbox/codigo/varredura-estados.js` é a cópia byte-a-byte de
`bundle/arquivos/research/tarefas/T-105/outbox/codigo/varredura-estados.js` (`sha256`
`88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`, conferido antes de rodar) —
essa é P1, sem nenhuma alteração. `varredura-estados-p2.js` (`sha256`
`fe6c5cdbf7d62d181214ed9c0df3ff3864c21896da5fe7adab5ce829632ad581`) muda **uma linha**: `const
horas = (ms) => Math.round((ms / HORA) * 10) / 10;` vira `Math.round((ms / HORA) * 1000) /
1000;`. `varredura-estados-p3.js` (`sha256`
`6be9993bdd5d5ccb86d3f8b6a7275e7880b4140a7c61f05c19212dd132959f4b`) muda essa mesma linha **e**
o `T` do ponto de 15/ago em `PONTOS`, de `2026-08-15T04:15:00Z` para `2026-08-15T16:16:00Z`
(§3.2 das instruções — fato já medido por `RC-T-105` achado 1, aplicado aqui, não recalculado).
Nenhuma outra constante, ponto, `W`, `RAZAO_MIN` ou `N_MIN` foi tocada nas três passagens.
Cabeçalho de proveniência declarado no topo de cada `.js` copiado.

**Duas fontes `maior` seguem abertas e alcançam este objeto sem bloquear a montagem**
(instruções §9): `RC-T-047` contra `RES-T-047` (define os oito `PONTOS`) e `RC-T-114` contra a
cadeia congelada. Se qualquer uma derrubar sua fonte, os oito `PONTOS` ou a cadeia mudam de
definição e este resultado cai junto.

`RC-T-105` (bloqueante, hoje `resolvida` por transporte à fila — o texto de `RES-T-105`
continua byte-idêntico) traz dois achados que alcançam este bundle: achado 1 (`T` de 15/ago
adiantado 12h01, tratado em §3.2/§5 abaixo) e achado 2 (`OP-650`, denominador simétrico
`media_horas_fechadas` nunca lido — **não medido aqui**, por ser ortogonal à resolução; ver §7).

## 1. Ground truth de P1 — reprodução byte a byte antes de qualquer número novo

P1 é a passagem original (1 casa), sem nenhuma modificação. Executada com
`node outbox/codigo/varredura-estados.js > outbox/tabelas/medicao-p1.txt`.

| | valor obtido | valor citado por `RC-T-105` (bundle) | confere |
|---|---|---|---|
| `sha256` da saída | `621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827` | `621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827` | **SIM** |
| tamanho da saída | 17.338 B | 17.338 B | **SIM** |

**P1 reproduz `RES-T-105` byte a byte, por digest.** A conferência sustenta que a cópia e a
montagem estão corretas; os números abaixo, de P2 e P3, valem.

## 2. Pré-registro (papel §2, instruções §5)

- **Hipótese:** se as 14 travessias não-top-1 de `RES-T-105` são, ao menos em parte, artefato do
  piso de 0,1h de `horas()`, então recomputar com `horas()` a 3 casas faz pelo menos uma delas
  deixar de cruzar o limiar, porque uma razão `r = 2,00` exata construída por dois valores no
  piso é sensível ao arredondamento de um jeito que uma razão entre valores distantes do piso
  não é.
- **Predição:** das 8 travessias com `media_horas <= 1h`, pelo menos uma deixa de cruzar sob P2;
  das 6 restantes (`media_horas > 1h`), nenhuma deveria mudar de lado.
- **Contaminação do pré-registro, declarada:** os nomes e valores das 14 travessias já estavam
  publicados em `RES-T-105` secções 5 e 7.1 (fonte deste bundle) antes desta tarefa — a predição
  não é cega quanto a quais travessias são candidatas, só quanto ao resultado de cada uma.
- **Critério de sucesso:** apoiada se ao menos uma das 14 deixar de cruzar sob P2.
- **Critério de morte (tarefa.md, integral):** se as 14 sobreviverem TODAS, a hipótese de
  artefato cai; se ZERO sobreviverem, `RES-T-105` mediu piso do instrumento e não fluxo. A
  tarefa em si só falha se P1 ou P2 não rodarem sob a mesma cadeia congelada.
- **Rigor pretendido:** R2.

## 3. Resultado de P2 (governante) — quantas das 14 sobrevivem

P2 = `horas()` a 3 casas, os oito `PONTOS` **exatamente como `RES-T-105` os usou**, incluindo o
`T` de 15/ago original (`2026-08-15T04:15:00Z` — instruções §3.2: trocar `T` seria medir outra
varredura). Executada com `node outbox/codigo/varredura-estados-p2.js >
outbox/tabelas/medicao-p2.txt`, `sha256` da saída
`e402f409cb9a0b2c3152baba008838ce9e101b65cdb147b732e15edb9969a1cc` (18.914 B).

Conferência célula a célula das 14 travessias nomeadas em `RES-T-105` secção 5, por leitura
direta de `espera_por_estado` e `razao()`/`cruza()` exportados pelos dois módulos (interface
reutilizável, ver rodapé de cada `.js`):

| ponto | estado | no piso? | P1 `media_h` | P1 `r` | P2 `media_h` | P2 `r` | sobrevive sob P2? |
|---|---|---|--:|--:|--:|--:|---|
| 14/ago | resultado_entregue | não | 2,4 | 2,25 | 2,392 | 2,24 | **sim** |
| 14/ago | contexto_pronto | **sim** | 0,2 | 2,00 | 0,178 | 2,42 | **sim** |
| 14/ago | reivindicada | **sim** | 0,2 | 2,00 | 0,165 | 2,22 | **sim** |
| 15/ago | resultado_entregue | não | 2,5 | 2,04 | 2,483 | 2,07 | **sim** |
| 15/ago | reivindicada | **sim** | 0,2 | 2,00 | 0,155 | 2,31 | **sim** |
| 16/ago | contexto_pronto | não | 3,7 | 1,59 | 3,675 | 1,61 | **sim** |
| 16/ago | em_revisao | não | 2,4 | 1,79 | 2,444 | 1,76 | **sim** |
| 18/ago | em_conformidade | não | 1,5 | 1,60 | 1,497 | 1,57 | **sim** |
| 18/ago | montando_contexto | **sim** | 0,6 | 3,17 | 0,569 | 3,35 | **sim** |
| 18/ago | reivindicada | **sim** | 0,2 | 2,00 | 0,196 | 1,89 | **sim** |
| 19/ago | montando_contexto | **sim** | 0,5 | 3,00 | 0,534 | 2,83 | **sim** |
| 19/ago | reivindicada | **sim** | 0,3 | 2,67 | 0,324 | 2,53 | **sim** |
| 19/ago (vivo) | bloqueada | não | 11,6 | 2,62 | 11,62 | 2,62 | **sim** |
| 19/ago (vivo) | reivindicada | **sim** | 0,3 | 2,00 | 0,308 | 1,98 | **sim** |

**14 de 14 sobrevivem, incluindo as 8 no piso de 0,1h.** Nenhuma delas cai abaixo de
`RAZAO_MIN = 1,5` sob resolução fina — a mais próxima do limiar é `reivindicada` em 18/ago,
`r = 1,89`, ainda 0,39 acima do corte.

**Critério de sucesso: NÃO satisfeito** (zero das 14 deixaram de cruzar). **Critério de morte:
DISPAROU no extremo "TODAS sobrevivem"** — pelo pré-registro de `tarefa.md`, isso significa que
**a resolução não era a causa das 14 travessias não-top-1**, e a hipótese de artefato de
quantização cai. Registro a medição e paro aqui (instruções, "SE O CRITÉRIO DE MORTE
DISPARAR"): a transição terminal com `--por-criterio-de-morte` é do `revisor-critico`.

## 3.1 Controle de identidade do TOP-1 (instruções §3.4, obrigatório)

`espera_por_estado` é ordenado por `horas` (soma vitalícia) e `gargalo = espera[0]` é o TOP-1
que a secção 3 (critério de morte) compara contra o conjunto que cruza — chave de ordenação
candidata ao mesmo confundimento que T-120 mediu noutro instrumento (`.sort` estável + empate a
1 casa escondendo troca de identidade a 3 casas).

| ponto | TOP-1 sob P1 | TOP-1 sob P2 | idêntico? |
|---|---|---|---|
| 12/ago | criada | criada | sim |
| 13/ago | criada | criada | sim |
| 14/ago | criada | criada | sim |
| 15/ago | criada | criada | sim |
| 16/ago | criada | criada | sim |
| 18/ago | criada | criada | sim |
| 19/ago | criada | criada | sim |
| 19/ago (vivo) | criada | criada | sim |

**Idêntico nos 8 pontos.** Esperado, dada a folga: as somas vitalícias observadas têm folgas de
dezenas a centenas de horas entre o primeiro e o segundo colocado (ex.: 785h de `criada` contra
33,5h do segundo em 14/ago, `medicao.txt` T-105 secção 2), muito acima do piso de 0,1h que a
resolução move. Sem confundimento de TOP-1 aqui.

`paradas.sort((a, b) => b.horas - a.horas)` também usa `horas()`, mas — conferido lendo `main`
— `paradas` não alimenta `cruza`, `razao` nem `gargalo` em lugar nenhum do programa. Nenhuma
medição sobre `paradas` foi necessária.

## 4. P3 — o efeito do `T` de 15/ago, separado do efeito da resolução (instruções §3.2)

P3 = mesma troca de resolução de P2, mais o `T` de 15/ago corrigido para
`2026-08-15T16:16:00Z` (o único ponto e a única mudança adicional — os outros sete `PONTOS`
ficam como estão). Executada com `node outbox/codigo/varredura-estados-p3.js >
outbox/tabelas/medicao-p3.txt`, `sha256` da saída
`1e1724cb5be374b23a7c8645b7ae12116392d44def9b107d2c8b729667d97e5d` (18.762 B). Diff linha a
linha contra P2 confirma que **só o ponto de 15/ago muda** — os outros sete blocos da secção 2
são byte-idênticos entre P2 e P3 (a única outra diferença é a soma agregada da secção 3, que
muda porque a contagem de 15/ago muda: `19` sob P2, `18` sob P3).

Ground truth de `criada` sob P3, no `T` corrigido: `horas=807,964` (arredonda a 808,0 na
primeira casa), `passagens=41`, `media_horas=19,706` (arredonda a 19,7) — bate com
`RES-T-047 secção 4` (`horas=808, passagens=41, media=19,7`), consistente com `RC-T-105`
achado 1 (30 de 30 células batem no `T` corrigido, contra 9 de 30 no `T` original).

Conjunto que cruza em 15/ago, P2 (`T` original) × P3 (`T` corrigido):

| passagem | `T` | conjunto que cruza |
|---|---|---|
| P2 | `2026-08-15T04:15:00Z` (errado, 12h01 adiantado) | {criada, resultado_entregue, reivindicada, em_revisao, executando} |
| P3 | `2026-08-15T16:16:00Z` (calibrado) | {criada, resultado_entregue, reivindicada, executando} |

**Efeito isolado da correção de `T` (P2 → P3, resolução fixa em 3 casas): `em_revisao` deixa de
cruzar; nenhum estado passa a cruzar.** As duas travessias NOMEADAS de 15/ago no pré-registro
(`resultado_entregue`, `reivindicada`) sobrevivem sob P2 e sob P3 — a correção de `T` não muda a
resposta ao critério de morte desta tarefa. `em_revisao` em 15/ago não é uma das 14 do
pré-registro (não aparece em `RES-T-105` secção 5, só passou a cruzar em 15/ago sob P2 — ver
§5); sua queda ao corrigir `T` é reportada aqui por completude, não porque decida a contagem de
"8 das 14" de `RES-T-105` secção 7.1. Essa decisão é mérito e cabe ao `revisor-critico`.

## 5. Anomalia: 5 travessias NOVAS aparecem só sob resolução fina, fora das 14 nomeadas

O conjunto que cruza cresce em três pontos sob P2 além das 14 rastreadas — não é o que o
critério de morte mede, mas é o tipo de padrão que o papel §7 pede para não silenciar:

| ponto | estado | P1 `media_h` | P1 `r` | P1 cruza? | P2 `media_h` | P2 `r` | P2 cruza? |
|---|---|--:|--:|---|--:|--:|---|
| 14/ago | em_revisao | 0,1 | 1,00 | não | 0,064 | 2,34 | **sim** |
| 14/ago | executando | 0,0 | — (indefinido) | não | 0,030 | 2,27 | **sim** |
| 15/ago | em_revisao | 0,1 | 1,00 | não | 0,084 | 1,79 | **sim** |
| 15/ago | executando | 0,0 | — (indefinido) | não | 0,047 | 2,21 | **sim** |
| 16/ago | executando | 0,1 | 1,00 | não | 0,062 | 1,65 | **sim** |

Mecanismo: sob 1 casa, `media_horas` desses estados arredonda para `0,1` (fazendo `r` arredondar
exatamente a `1,00`, abaixo de `RAZAO_MIN`) ou para `0,0` (`r` indefinido, `linha.media_horas >
0` falha e `razao()` retorna `null`) — nos dois casos a travessia fica invisível ao instrumento
de 1 casa. Sob 3 casas o valor real (0,030–0,084h) aparece e `r` fica bem acima de 1,5. **Isto é
o mesmo mecanismo da hipótese desta tarefa, na direção oposta**: em vez de uma razão espúria de
`2,00` sumir com resolução fina, cinco razões reais ficavam escondidas atrás do piso de
arredondamento. Não estavam entre as 14 travessias que `RES-T-105` nomeou porque `RES-T-105`,
rodando só a 1 casa, nunca as viu cruzar. Não decide nada sobre a contagem "8 das 14" — é
achado novo, e registro-o aqui em vez de abrir oportunidade separada porque nasce direto da
medição desta tarefa e o `revisor-critico` já vai ler este documento.

## 6. Controles do papel secção 4 — não se aplicam (instruções §7)

Não há medição de dependência aqui (nem correlação, nem informação mútua, nem R², nem
qui-quadrado): a pergunta é se uma razão pré-definida cruza um limiar fixo sob duas resoluções
do mesmo instrumento, sobre a mesma entrada determinística. Shuffle, jitter e sensibilidade a
binning não têm objeto. O controle aplicável é o de identidade do TOP-1 (§3.1 acima), dedutivo
e sem seed — não é um dos três do papel §4.

## 7. O que esta tarefa não mede

`OP-650` (`RC-T-105` achado 2): `varredura-estados.js:124` já calcula `media_horas_fechadas`
(denominador simétrico, só passagens fechadas) e nunca lê esse campo. Isso é ortogonal à
resolução de `horas()` e não foi recomputado aqui — trocar o denominador seria outra variável.
Cito a existência dele como contexto sobre a robustez da baseline de "14 travessias": mesmo
com a resolução isolada como causa única e rejeitada nesta tarefa, o denominador simétrico
continua como uma segunda fonte de variação não testada sobre o mesmo conjunto.

## 8. Classificação

**Execução: passou.** Os oito pontos rodaram sob as duas resoluções (P1, P2) e sob a correção
de `T` (P3), todos sobre a mesma cadeia congelada, com ground truth de P1 conferido por digest
antes de qualquer número novo. "Passou" significa que a execução satisfez o critério
pré-registrado — não que a hipótese foi confirmada.

**Hipótese: REJEITADA pelo critério de morte pré-registrado.** As 14 travessias não-top-1 de
`RES-T-105` sobrevivem integralmente sob `horas()` a 3 casas, incluindo as 8 que estavam no piso
de 0,1h. A resolução de `horas()` não era a causa dessas 14 travessias; `RES-T-105` mediu fluxo,
não piso do instrumento, nesse recorte. Isto é resposta, não falha da tarefa — o critério de
morte previa exatamente esta leitura para o extremo "todas sobrevivem".

**Limitações:** (a) `RC-T-047` e `RC-T-114`, `maior` e abertas, alcançam os oito `PONTOS` e a
cadeia sem bloquear esta montagem — se resolvidas contra a fonte, este resultado herda a
mudança; (b) `OP-650` (denominador simétrico) não testado, §7; (c) a correção de `T` em 15/ago
(§4) muda o conjunto que cruza naquele ponto só para `em_revisao`, um estado fora das 14
nomeadas — não decide a contagem "8 das 14" de `RES-T-105` secção 7.1, isso é mérito do
`revisor-critico`; (d) as 5 travessias novas da §5 são achado, não pré-registro — não têm
critério de sucesso/morte próprio, e não alteram o veredito do critério de morte desta tarefa,
que é definido só sobre as 14 nomeadas.

## 9. Transferência

A estrutura abstrata deste resultado se aplica a outra frente? **Sim.** Estrutura abstrata: uma
razão calculada sobre dois valores próximos do piso de arredondamento de um instrumento pode (a)
produzir um cruzamento espúrio que desaparece com resolução fina (a hipótese original desta
tarefa — refutada aqui) ou (b) esconder um cruzamento real que só aparece com resolução fina
(§5 — confirmado aqui). Frentes candidatas: qualquer instrumento de `research/ferramentas/` que
arredonde antes de comparar contra um limiar fixo — `retrospectiva.js` já é o alvo direto (T-120
já testou a mesma constante `horas()` sobre outro objeto, `C1`/`A`/`Q`). Custo real de testar:
baixo — é a mesma receita de duas passagens sobre entrada congelada já demonstrada aqui e em
T-120, sem dado novo. Risco de falsa analogia: instrumentos cujo denominador não pode chegar
perto de zero (por exemplo contagens inteiras, não somas de milissegundos) não têm o mesmo modo
de falha — a estrutura só se aplica onde o valor bruto pode ficar na ordem de grandeza do piso
de arredondamento.

## Arquivos

- `outbox/codigo/varredura-estados.js` — P1, cópia byte-a-byte, `sha256`
  `88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`
- `outbox/codigo/varredura-estados-p2.js` — P2, `sha256`
  `fe6c5cdbf7d62d181214ed9c0df3ff3864c21896da5fe7adab5ce829632ad581`
- `outbox/codigo/varredura-estados-p3.js` — P3, `sha256`
  `6be9993bdd5d5ccb86d3f8b6a7275e7880b4140a7c61f05c19212dd132959f4b`
- `outbox/tabelas/medicao-p1.txt` — saída de P1, `sha256`
  `621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827`
- `outbox/tabelas/medicao-p2.txt` — saída de P2, `sha256`
  `e402f409cb9a0b2c3152baba008838ce9e101b65cdb147b732e15edb9969a1cc`
- `outbox/tabelas/medicao-p3.txt` — saída de P3, `sha256`
  `1e1724cb5be374b23a7c8645b7ae12116392d44def9b107d2c8b729667d97e5d`

## research/tarefas/T-163/outbox/resultado.md

---
id: RES-T-163
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
criado_em: 2026-09-17
atualizado_em: 2026-09-17
tarefa_id: T-163
papel: agente-cientifico
ator: agente-1
bundle_id: bundle:768c853e-8163-4c30-9f99-0506b8dc80f9
estado_execucao: passou
rigor: R2
---

# RES-T-163 — varredura completa dos oito pontos sob MEDIANA, com o `T` de 15/ago corrigido

> **Nao promovo claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o
> `revisor-integrador`. Nada abaixo e veredito de merito.

## 0. Aceite do bundle (papel, secao 1)

- **digest do bundle**: `bundle:768c853e-8163-4c30-9f99-0506b8dc80f9`, montado em
  `2026-09-16T11:50:44.620Z`. `totalBytes` comparado ao teto (`prova-contexto.md`):
  **884.838 de 1.000.000** (88,5%), decomposto em tarefa 2.513 + papel congelado 29.491 +
  manifesto de montagem 24.382 + instrucoes 8.125 + fontes congeladas 820.327;
- **nao-truncamento**: `grep -c SENTINELA-T-163-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1;
- **objetivo unico**: um (varrer os oito pontos sob mediana); **criterio de morte**: presente
  no front matter e no corpo de `bundle/tarefa.md`; **outbox declarada**: `resultado.md`
  obrigatoria mais `codigo/*.js`, `tabelas/*.txt|csv|json|tsv`, `propostas.md` opcionais;
- **entradas acessiveis**: as duas entradas criticas foram conferidas por `sha256` pelo
  proprio programa, que aborta se divergirem — cadeia congelada de T-114
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919` e instrumento
  `replay.js` (T-106) `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`. Nao
  abortou (`outbox/tabelas/medicao.txt` §0.1);
- **conflito bloqueante aberto contra T-163**: nenhum conhecido dentro do bundle.

## 1. Hipotese (papel, secao 2)

- **Hipotese**: trocar o numerador de `r` de `media_recente_horas` para
  `mediana_recente_horas`, no mesmo estado e no mesmo limiar de producao, muda **quais**
  estados cruzam por ponto, e nao apenas quantos — como ja aconteceu na comparacao pontual de
  `RES-T-105` §7.2 (so para `criada`, so nas 17 travessias sob media).
- **Predicao**: ao rodar os oito pontos sob mediana, o conjunto que cruza por ponto sera
  diferente do conjunto publicado por `RES-T-105` §5 (sob media) em pelo menos um ponto.
- **Criterio de sucesso**: apoiada se o conjunto sob mediana divergir do conjunto sob media em
  >=1 dos oito pontos.
- **Criterio de morte** (pre-registrado em `tarefa.md`, textual): *"se sob mediana o conjunto
  que cruza for identico a `{top-1}` nos oito pontos, entao o resultado de T-105 e propriedade
  da FORMA e nao do fluxo, e a tarefa reporta isso como veredito. A tarefa falha se nao
  conseguir rodar os oito pontos sob mediana com a mesma cadeia congelada e o mesmo ground
  truth de `criada`."*
- **Rigor pretendido**: R2 (varredura determinista sobre dado real congelado, com controle
  shuffle; sem estimativa sobre amostra sintetica).

## 2. Instrumento e o unico ponto que mudou de codigo (papel, secao 0.6/2)

`outbox/codigo/varredura-estados.js` (35.945 bytes,
sha256 `898bc7b8a0ae39ca1be3acfb210f46bc8e65a7b668c572f7e26da1102dbaed46`) e a copia de
`bundle/arquivos/research/tarefas/T-105/outbox/codigo/varredura-estados.js`
(sha256 `88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`). `vazaoAsOf`,
`mediana`, `horas`, `GRADE_W` e `cadeiasDoCsv` permanecem byte a byte identicos — conferido
pelo extrator canonico dentro do proprio programa (`medicao.txt` §0.2: `vazaoAsOf` e `mediana`
IDENTICOS por bytes; `horas` e `GRADE_W` IDENTICOS por linha). `PONTOS`, `W`, `RAZAO_MIN` e
`N_MIN` nao foram recalibrados (`OP-371` continua aberta e proibe).

**A mudanca autorizada pelas Instrucoes** esta isolada na funcao `razao`: o numerador trocou
de `j.media_recente_horas` para `j.mediana_recente_horas`. `cruza` nao mudou de codigo — ela
so chama `razao` e confere `j.n`, que e a contagem de passagens na janela e nao depende de
qual estatistica resume essa janela.

**Correcao do `T` de 15/ago** (`RC-T-105` achado 1, bloqueante, resolvida): o unico campo
alterado em `PONTOS` foi `T` do ponto de 15/ago, de `2026-08-15T04:15:00Z` para
`2026-08-15T16:16:00Z`. Os outros sete pontos permanecem os de `RES-T-105` §1/§2, sem
alteracao.

**Duas adicoes de codigo, nao modificacoes**, exigidas pelas Instrucoes e declaradas aqui
porque a instrucao literal ("a unica mudanca de codigo autorizada e nas funcoes razao/cruza")
fala de mudanca nas funcoes existentes, e estas duas sao codigo novo que nao altera nenhum dos
itens protegidos:

1. **Secao 1.3 da saida** — ground truth dos nove estados (todos menos `criada`) em 15/ago,
   no `T` corrigido, contra a tabela "Vazao" de `retrospectiva-2026-08-15.md`. E relatorio
   novo que chama `vazaoAsOf` sem modifica-la;
2. **`kEmbaralhadoMediana`** — o controle shuffle (papel, secao 4) tem de rodar **sob a forma
   que esta tarefa mede**. `kEmbaralhado`, reusado de T-105, so sabe calcular a media da
   janela embaralhada; foi mantida intacta e uma funcao nova, `kEmbaralhadoMediana`, roda ao
   lado dela reusando `mediana()` (verbatim de `replay.js`) em vez de reimplementar a
   mediana. As duas aparecem lado a lado em `medicao.txt` §4.

Se o `revisor-critico` entender que estas duas adicoes excedem o escopo autorizado, isso e
achado contra esta entrega, nao contra as Instrucoes: eu preferi produzir os dois ground
truths e o controle que o papel exige a omiti-los citando a letra da frase sobre razao/cruza.

## 3. Ground truth, antes de qualquer numero novo (papel, secao 3; instrucoes do bundle)

Toda a secao 1 de `outbox/tabelas/medicao.txt` roda **antes** da varredura (secao 2) e o
programa **aborta com excecao** se a secao 1.3 encontrar celula divergente — o portao que as
Instrucoes pedem ("se alguma celula divergir, pare e devolva") esta em codigo, nao em prosa.
A execucao nao abortou.

### 3.1 Os nove estados em 15/ago, `T` corrigido, contra `retrospectiva-2026-08-15.md`

27 celulas (9 estados x horas/passagens/media), **27 iguais, 0 divergentes**
(`medicao.txt` §1.3). O `T` corrigido de `2026-08-15T16:16:00Z` reproduz exatamente a tabela
"Vazao" congelada para os nove estados que `RES-T-105` §3.3 tinha declarado (falsamente,
achado 1 de `RC-T-105`) como nunca publicados. Isso fecha o pre-requisito que as Instrucoes
impoem antes de contar qualquer coisa sob mediana.

### 3.2 `criada` nos oito pontos, `T` corrigido, contra `RES-T-047` §4 e `RES-T-072` §6

`medicao.txt` §1.1: 24 celulas, 23 iguais, **1 divergente** — 12/ago, `193.5` publicado contra
`193.4` obtido. E o mesmo residuo de arredondamento de `0,1h` que `RES-T-105` §3.1 ja tinha
declarado; nao e novo e nao se origina da correcao do `T`.

`medicao.txt` §1.2: 24 celulas, 21 iguais, **3 divergentes**, todas em 15/ago — `rec2d`
(32 pub x 30,6 obt), `n` (19 pub x 20 obt) e `r` sob media (1,62 pub x 1,55 obt). Isso e
**esperado e nao interpretado como erro**: os valores publicados de `rec2d/n/r` para 15/ago
sao os de `RES-T-105` (herdados de `RES-T-072`), calculados no `T` **nao corrigido**;
recalcular no `T` corrigido necessariamente muda a janela de 2 dias e os `dt` que caem nela.
Registro a divergencia, como as Instrucoes pedem, e nao a promovo como defeito: e o efeito
direto e esperado de corrigir o `T`.

## 4. A varredura sob mediana (`medicao.txt` §2)

Para os oito pontos (sete originais + 15/ago corrigido), `W=2d`, `RAZAO_MIN=1,5`, `N_MIN=5`,
`r = mediana_recente_horas / media_horas` do mesmo estado:

| ponto | conjunto que cruza (mediana) | top-1 cruza? | conjunto sob media (`RES-T-105` §5, T nao corrigido) |
|---|---|---|---|
| 12/ago | `{}` | nao | `{criada}` |
| 13/ago | `{}` | nao | `{}` |
| 14/ago | `{criada, em_revisao}` | sim | `{criada, resultado_entregue, contexto_pronto, reivindicada}` |
| 15/ago | `{criada}` | sim | `{criada, resultado_entregue, reivindicada}` |
| 16/ago | `{criada}` | sim | `{contexto_pronto, em_revisao}` |
| 18/ago | `{}` | nao | `{em_conformidade, montando_contexto, reivindicada}` |
| 19/ago | `{}` | nao | `{montando_contexto, reivindicada}` |
| 19/ago (vivo) | `{bloqueada}` | **nao** | `{bloqueada, reivindicada}` |

A tabela completa (todos os estados por ponto, com `n`, `mediana2d` e `r`) esta em
`outbox/tabelas/medicao.txt` §2.

**O ponto mais visivel: 19/ago (vivo).** Sob mediana, `criada` — o top-1 por soma vitalicia em
8 de 8 pontos — **nao cruza em nenhum dos oito pontos exceto tres** (14, 15, 16/ago); no ponto
vivo, o unico estado que cruza e `bloqueada`, que **nao e o top-1**. Isso e o oposto do padrao
sob media, em que `criada` cruzava em 4 dos 8 pontos e o alarme atual (`gargalo`, chaveado no
top-1) coincidia com o estado que de fato cruzava na maioria dos pontos onde algo cruzava.

## 5. Criterio de morte, na forma pre-registrada (`medicao.txt` §3)

**O conjunto que cruza sob mediana e identico a `{top-1}` em 2 dos 8 pontos** (15/ago e
16/ago). Nos outros seis, ou o conjunto e vazio (12, 13, 18, 19/ago), ou tem mais de um
elemento com o top-1 dentro (14/ago), ou tem um elemento que **nao** e o top-1 (19/ago vivo).

**Veredito do criterio de morte: NAO FALHOU.** A varredura sob mediana acrescenta informacao
em pelo menos um ponto — na verdade em seis dos oito. O resultado de `RES-T-105` (que existe
multiplicidade alem do top-1) **nao e propriedade exclusiva da forma MEDIA**: a forma MEDIANA
produz multiplicidade tambem, so que uma multiplicidade **diferente**, com um caso (19/ago
vivo) em que o top-1 deixa de cruzar e um estado nao-top-1 passa a ser o unico que cruza.

Contagem que o criterio nao exige mas que a leitura pede: o conjunto sob mediana e **identico**
ao conjunto sob media publicado por `RES-T-105` §5 em **apenas 1 dos 8 pontos** (13/ago, onde
os dois sao vazios). Nos outros 7, a **identidade** dos estados que acendem muda — nao so a
contagem. `RES-T-105` §7.2 tinha medido essa troca de identidade so para `criada`, so nas 17
travessias que existem sob media (12/ago sai, 16/ago entra); a varredura completa mostra que a
troca de identidade e a regra, nao a excecao, quando se compara a forma inteira.

## 6. Controle obrigatorio — shuffle, sob mediana (papel, secao 4; `medicao.txt` §4)

Embaralha qual `dt` pertence a cada instante de fechamento, dentro de cada estado,
preservando a marginal e o conjunto de instantes; 30 seeds (as mesmas de `RES-T-105` §6,
`seed = s*2654435761`), medindo `k` = quantos estados cruzam sob mediana.

| ponto | k real (mediana) | media shuffle | sigma | max | acima das 30 realizacoes? |
|---|--:|--:|--:|--:|---|
| 12/ago | 0 | 0,00 | 0,00 | 0 | nao |
| 13/ago | 0 | 0,00 | 0,00 | 0 | nao |
| 14/ago | 2 | 0,23 | 0,42 | 1 | **SIM** |
| 15/ago | 1 | 0,00 | 0,00 | 0 | **SIM** |
| 16/ago | 1 | 0,00 | 0,00 | 0 | **SIM** |
| 18/ago | 0 | 0,10 | 0,30 | 1 | nao |
| 19/ago | 0 | 0,00 | 0,00 | 0 | nao |
| 19/ago (vivo) | 1 | 0,07 | 0,25 | 1 | nao |

`M = 30`, percentil extremo resolvivel `p96,7` — nada aqui sustenta afirmacao a `p99`.

**Leitura, sem promover:** nos tres pontos em que algo cruza de forma nao-trivial sob mediana
(14, 15, 16/ago), `k` real fica **acima** de todas as 30 realizacoes embaralhadas — mesmo
padrao qualitativo de `RES-T-105` §6 nesses pontos (onde o shuffle tambem nao separou o `k`
real da media de 30 embaralhamentos e `RES-T-105` classificou como **artefato**, sem promover
multiplicidade). Aqui a leitura e a mesma: `k=1` ou `k=2` acima de uma nuvem cujo maximo em 30
realizacoes e 0 ou 1 nao separa estrutura de ruido com confianca melhor que `p96,7`. **Nao
promovo o `k>max` como evidencia de dependencia real; registro como o mesmo limite que
`RES-T-105` §6 ja declarou, agora tambem presente sob mediana.**

Nos pontos em que o conjunto e vazio (12, 13, 18, 19/ago) e no ponto em que so `bloqueada`
cruza (19/ago vivo), `k` real fica dentro ou empatado com a nuvem embaralhada — nao ha sinal
de estrutura ali.

## 7. Anomalia (papel, secao 7; `medicao.txt` §5)

1. **`em_revisao` em 14/ago cruza sob mediana com `media_horas = 0,1h`** (`medicao.txt` §5.1)
   — mesma assinatura de piso de arredondamento que `RES-T-105` §7.1 documentou sob media (`r`
   inteiro por construcao quando o denominador esta no piso de `0,1h` de `horas()`). Repete-se
   sob a outra forma, no mesmo estado da mesma anomalia de instrumento;
2. **O top-1 nunca troca de identidade** ao longo dos oito pontos (sempre `criada`,
   `medicao.txt` §5.2) — isso e por construcao, ja que o top-1 e definido pela soma vitalicia
   (`horas`), que nao depende de media ou mediana; nao e achado novo, e registrado para que o
   leitor nao confunda com o achado da secao 5;
3. **A anomalia mais forte e a de 19/ago (vivo)**, ja destacada na secao 4: e o **unico** dos
   oito pontos em que o conjunto que cruza tem exatamente um elemento e esse elemento **nao e
   o top-1**. Sob media esse mesmo ponto tinha `{bloqueada, reivindicada}` — `bloqueada`
   tambem cruzava ali sob media (`medicao.txt` §5.5: `r(media)=2,62`). O que muda sob mediana
   e que `criada` deixa de cruzar (`r` cai de `0,77` para `0,36`) e `reivindicada` tambem
   (`r` de `2,00` para `0,67`), sobrando so `bloqueada`. Nao investiguei a causa mecanica
   dessa queda alem do que a tabela de §5.4/5.5 ja publica — fica registrado como pergunta em
   aberto, nao como conclusao.

## 8. O que NAO foi medido (papel, secao 8; instrucoes do bundle)

- **Isto nao recalibra `W`, `RAZAO_MIN` ou `N_MIN`.** Os tres permanecem os de producao;
  `OP-371` continua aberta e a decisao sobre qual forma (media ou mediana) e a correta para o
  alarme **nao e feita aqui**;
- **Isto nao decide `OP-371`.** Mede o insumo que faltava — o que a forma alternativa faz com
  a varredura completa — e devolve a decisao a quem for julgar `OP-371`;
- **Nao recontei o denominador simetrico** de `RC-T-105` achado 2 (`media_horas_fechadas`)
  sob mediana. O campo continua calculado e nao lido no instrumento (mesma situacao de
  T-105), e cruzar as duas correcoes (forma + denominador) ao mesmo tempo nao foi pedido pelas
  Instrucoes desta tarefa;
- **Nao investiguei a causa mecanica** da queda de `r(criada)` e `r(reivindicada)` em 19/ago
  (vivo) sob mediana (secao 7.3 acima) alem dos numeros publicados;
- **Nao toquei em `research/ferramentas/retrospectiva.js`** (fora do bundle, proibido de ler
  ou executar) nem em `legacy/`/`fontes-legadas/`.

## 9. Classificacao da saida (papel, secao 8)

**Estado de execucao: `passou`.** Isso significa apenas que a execucao satisfez o criterio
pre-registrado (os oito pontos rodaram sob mediana com a mesma cadeia congelada e o mesmo
ground truth de `criada`, sem abortar) — **nao** que a hipotese esta provada nem que qualquer
claim esta confirmado. **Rigor: R2** (dado real congelado, determinista, com controle shuffle
de 30 seeds; sem estimativa multi-seed sobre dado sintetico, que exigiria R3).

**Hipotese**: apoiada. O conjunto que cruza sob mediana diverge do conjunto sob media em 7 dos
8 pontos, e o criterio de morte pre-registrado nao disparou.

## 10. Transferencia (papel, secao 8, final)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

- **Estrutura abstrata**: uma metrica de "quais unidades cruzam um limiar fixo" pode ser
  sensivel, na **identidade** das unidades que cruzam (nao so na contagem), a qual estatistica
  de tendencia central resume a mesma janela de dados — media e mediana concordam no valor
  tipico mas discordam nas caudas, e um limiar fixo (`RAZAO_MIN=1,5`) e comparado contra essa
  cauda, nao contra o centro;
- **Frentes candidatas**: qualquer alarme ou classificador do fluxo que aplique um limiar fixo
  sobre uma estatistica de janela recente calculada por estado/categoria — por exemplo
  `research/ferramentas/retrospectiva.js` §`gargalo-espera-recente` (a propria origem desta
  cadeia de tarefas) teria o mesmo risco se algum dia trocasse `LIMIARES.razaoEsperaRecente`
  de base ou a janela `janelaRecenteDias`;
- **Custo real de testar**: baixo quando ja existe uma cadeia congelada e um instrumento
  reusavel como aqui (uma tarde de execucao); alto se exigir recongelar uma cadeia nova ou
  instrumentar um alarme em producao sem o equivalente de "cadeia congelada + `sha256`";
- **Risco de falsa analogia**: esta tarefa mediu UM limiar fixo (`RAZAO_MIN=1,5`) sobre UMA
  cadeia de 114 tarefas. Generalizar "toda metrica de limiar fixo e sensivel a forma" a partir
  de um unico limiar e uma unica cadeia e sobre-generalizar; o que se sustenta e mais estreito:
  **este** limiar, sobre **esta** cadeia, muda de identidade sob a outra forma. Transferencia
  gera hipotese para a proxima frente, nao prova.

## 11. Proposta

Nenhuma proposta nesta rodada — `outbox/propostas.md` nao foi criado. As duas anomalias
abertas (secao 7.3, e a pergunta se `research/ferramentas/retrospectiva.js` §`gargalo` teria
o mesmo comportamento) sao candidatas a oportunidade, mas prefiro deixar essa decisao ao
`revisor-critico` desta entrega, que ja vai ler a tarefa com o contexto completo de `OP-371` e
decidir se vale abrir achado novo ou anexar como nota a `OP-371`.

## research/revisoes/RC-T-162-as-14-travessias-de-res-t-105-reproduzem-integralmente-sob-e.md

---
id: RC-T-162
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-162
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-16T08:55:57-03:00
atualizado_em: 2026-09-16T08:55:57-03:00
---

# RC-T-162 — as 14 travessias de RES-T-105 reproduzem integralmente sob execucao independente a 3 casas; hipotese de artefato de quantizacao cai; nenhum defeito encontrado

**Postura declarada: refutar.** Reexecutei P1, P2 e P3 por fora, do zero, sem confiar em nenhum
número do `resultado.md`; conferi cada célula das duas tabelas centrais (§3, 14 linhas; §5, 5
linhas) contra a minha própria saída; diffei os três `.js` linha a linha; e recontei a severidade
e o estado de cada fonte `maior`/`bloqueante` citada. **Não consegui derrubar nada.** Não há
achado nesta rodada — nem `menor`. Isto é resultado declarado como tal, não endosso
(`revisor-critico.md` §1).

## Contrato e execução

| o que a entrega promete | o que ela de fato mede | lacuna |
|---|---|---|
| recomputar `RES-T-105` sobre a mesma cadeia congelada com `horas()` a 3 casas e reportar quantas das 14 travessias não-top-1 sobrevivem | as 14, célula a célula, com P1 (1 casa) reproduzindo `RES-T-105` por digest antes de qualquer número novo | nenhuma |
| aplicar o critério de morte pré-registrado (`tarefa.md`) | 14 de 14 sobrevivem → hipótese de artefato de quantização cai; classificado como resposta, não falha | nenhuma |
| isolar o efeito da correção de `T` em 15/ago (P3) do efeito da resolução (P2) | diff linha a linha mostra que só o bloco de 15/ago muda entre P2 e P3; `em_revisao` deixa de cruzar, nenhum outro entra | nenhuma |
| controle de identidade do TOP-1 (§3.1) | `criada` é TOP-1 idêntico nos 8 pontos sob P1 e P2 | nenhuma |
| declarar o que não foi medido (§7, §8 Limitações) | nomeia `OP-650` (denominador simétrico, não testado), as duas fontes `maior` abertas que alcançam o objeto, e devolve a decisão sobre a contagem "8 das 14" de `RES-T-105` §7.1 ao `revisor-critico` | nenhuma — a devolução é a saída correta: mudar essa contagem editaria uma entrega terminal (`RES-T-105`), e essa tarefa não pediu isso |
| não promover claim, não escrever em `legacy/`/`obsidian/` | cumprido | nenhuma |

**Reprodução independente, por mim, sem usar nenhum arquivo do bundle além do código-fonte:**

```
node outbox/codigo/varredura-estados.js     → sha256 621c8570...44c3827  (17.338 B) — bate com RC-T-105 e com RES-T-105 §1
node outbox/codigo/varredura-estados-p2.js  → sha256 e402f409...969a1cc (18.914 B) — bate com RES-T-162 §3
node outbox/codigo/varredura-estados-p3.js  → sha256 1e1724cb...9667d97e5d (18.762 B) — bate com RES-T-162 §4
```

Os três hashes batem exatamente com o que `resultado.md` cita. `diff` dos `.js`: P1→P2 muda
**uma linha de código** (`horas = ... *10/10` → `*1000/1000`, mais um cabeçalho de comentário);
P2→P3 muda a mesma linha **mais** o `T` de 15/ago em `PONTOS`, byte a byte como declarado — nada
mais.

**As 14 células de §3, uma a uma, contra a minha própria saída de P1 e P2:** todas batem —
`media_h`, `n(2d)`, `rec2d`, `r` e o veredito `sobrevive?` idênticos em cada uma das 14 linhas,
incluindo o valor mais próximo do limiar (`reivindicada`, 18/ago, `r = 1,89` sob P2, contra
`RAZAO_MIN = 1,5`). **As 5 células de §5**, também uma a uma: `em_revisao`/`executando` em
14, 15 e 16/ago batem exatamente — `r` sob P1 arredonda a `1,00` (piso `0,1`) ou fica indefinido
(piso `0,0`), e sob P2 os cinco valores ficam entre `1,65` e `2,34`, todos acima de `RAZAO_MIN`.

**As citações a fontes externas à tarefa também conferem:** `RC-T-105` está `resolvida`
(confirmado no arquivo, bate com "hoje resolvida por transporte à fila"); `RC-T-047` e
`RC-T-114` estão `maior`/`aberta` (confirmado, bate com "duas fontes maior seguem abertas");
o achado 1 de `RC-T-105` é sobre o `T` de 15/ago errado por 12h01 (`04:15` → `16:16`, a
diferença exata é 12h01m) e o achado 2 é sobre `media_horas_fechadas` nunca lido (`OP-650`) —
ambos batem palavra por palavra com o que `resultado.md` §0 e §7 citam.

## Achados

Nenhum. Tentei quebrar por três vias — reprodução byte a byte do código e das saídas,
conferência célula a célula das duas tabelas centrais, e checagem cruzada de cada citação
externa (estado, severidade, conteúdo) — e as três sobreviveram. Não há afirmação de ausência
ou ineditismo sem profundidade declarada (pergunta 9), e a lista de exclusões do bundle
(`prova-contexto.md`) não tira nada que mudaria a conclusão (pergunta 10): a exclusão de
`retrospectiva.js` é justificada — não é o objeto sob teste, é o alvo de transferência futura,
e nenhum número desta tarefa vem dele.

## Explicação rival

Para "14 de 14 sobrevivem": a rival mais barata seria um bug em P2/P3 que infla `r`
artificialmente (por exemplo, um `n(2d)` diferente do de P1, ou uma constante extra tocada).
**Excluída:** o diff de código mostra que só a linha de `horas()` (e o `T` de 15/ago em P3)
mudou, e o `n(2d)` de cada linha das 14 é idêntico entre P1 e P2 nas células que conferi — a
mudança de `r` vem só da resolução do denominador, como o instrumento prevê.

Para "as 5 travessias novas de §5 são reais, não ruído de arredondamento na outra ponta": a
rival seria que 3 casas decimais também produzam artefato, só que na direção oposta.
**Não totalmente excluível por esta tarefa** — `resultado.md` já declara isso em §9 ("risco de
falsa analogia") — mas não é achado contra esta entrega: o objeto medido (`r` real entre 1,65 e
2,34, bem acima de `RAZAO_MIN = 1,5`) não depende de arredondar a mais uma casa, porque a folga
entre o valor medido e o limiar já é grande a 3 casas.

## O que não caiu

Tudo:

- os três scripts (`P1`, `P2`, `P3`) regeneram, por mim, os seis hashes que a entrega declara;
- as 14 travessias nomeadas de `RES-T-105` sobrevivem integralmente sob 3 casas — conferido
  célula a célula, não só por digest;
- o controle de identidade do TOP-1 (`criada`, 8/8 pontos, P1 = P2);
- o isolamento do efeito de `T` (P2→P3): só `em_revisao` em 15/ago muda, nada mais entra;
- as 5 travessias novas de §5, mecanismo oposto ao de §3 (piso escondendo cruzamento real em
  vez de fabricar um espúrio) — batem célula a célula com minha reprodução;
- a classificação do veredito ("hipótese REJEITADA pelo critério de morte pré-registrado", não
  "tarefa falhou") — corresponde exatamente ao `criterio_de_morte` de `tarefa.md`;
- a linguagem: nenhuma palavra que esconda ausência de prova (`trivial`, `óbvio`, `claramente`,
  `consequência direta`, `basta ver`) aparece no texto;
- a devolução da contagem "8 das 14" de `RES-T-105` §7.1 para o `revisor-critico`, em vez de o
  executor decidir por conta própria — postura correta, e é exatamente o papel deste parecer.

## Oportunidades

A proposta do executor (`outbox/propostas.md`) — o mesmo achado de §5, na direção oposta à
hipótese original: `horas()` a 1 casa esconde travessias reais em `em_revisao`/`executando` em
14, 15 e 16/ago, invisíveis a `retrospectiva.js` em produção — já foi confirmada e encaminhada
por mim antes desta rodada de mérito: **`OP-746`**
(`node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico`,
corpo completo, busca de duplicata contra `OP-502` e `OP-491` — relacionadas, não duplicatas).
Nenhuma outra oportunidade nasce desta revisão.

## research/revisoes/RC-T-163-a-secao-4-afirma-que-criada-cruzava-em-4-dos-8-pontos-sob-me.md

---
id: RC-T-163
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-163
ator: agente-2
severidade: menor
estado: aberta
origem: T-163, revisao de merito por agente-2 (revisor-critico)
criado_em: 2026-09-17T14:30:28-03:00
atualizado_em: 2026-09-17T14:30:28-03:00
---

# RC-T-163 — a secao 4 afirma que criada cruzava em 4 dos 8 pontos sob media e na maioria dos pontos onde algo cruzava; a propria tabela da entrega (secao 3) e RES-T-105 secao 5 dao 3 de 8 e 3 de 7

## Contrato e execução

**Prometido** (`tarefa.md`, `bundle/instrucoes.md`): rodar a varredura completa (dez estados x
oito pontos) sob `r = mediana_recente_horas / media_horas`, com o `T` de 15/ago corrigido
(`RC-T-105` achado 1), e responder se o conjunto que cruza e identico a `{top-1}` nos oito
pontos.

**Medido, conferido por mim.** Reexecutei `outbox/codigo/varredura-estados.js` a partir da
pasta da tarefa: `node outbox/codigo/varredura-estados.js` devolve saida **byte a byte
identica** a `outbox/tabelas/medicao.txt` (`diff` vazio). Os dois `sha256` de entrada
(`cadeia_congelada.csv` de T-114, `replay.js` de T-106) conferem contra `prova-contexto.md`. O
`diff` entre `bundle/arquivos/.../T-105/outbox/codigo/varredura-estados.js` e o instrumento
desta entrega confirma a alegacao da secao 2: a unica mudanca em codigo reusado e o numerador
de `razao` (`media_recente_horas` → `mediana_recente_horas`), e as duas adicoes
(`## 1.3` ground truth dos nove estados, `kEmbaralhadoMediana`) sao exigidas literalmente por
`bundle/instrucoes.md` ("Ground truth... reproduza para os NOVE estados" e "Controle
obrigatorio... sobre a varredura sob mediana") — nao sao extrapolacao de escopo, ao contrario
do que a propria secao 2 da entrega admite como possibilidade.

Conferi tambem, celula a celula contra as fontes congeladas no bundle:
- `retrospectiva-2026-08-15.md` secao "Vazao": as 27 celulas dos nove estados no `T` corrigido
  (`medicao.txt` §1.3) transcrevem a tabela verbatim — conferido linha a linha contra o arquivo
  no bundle, sem divergencia;
- `RES-T-105` §7.2 (bundle): a frase da entrega *"RES-T-105 §7.2 tinha medido essa troca de
  identidade so para `criada`, so nas 17 travessias que existem sob media"* corresponde ao texto
  real de `RES-T-105` §7.2, que se autolimita explicitamente (*"nao afirmo qual e o conjunto que
  cruza por ponto sob mediana"*). Nao e afirmacao de ausencia fabricada — pergunta 9 do papel nao
  pega aqui.

**Lacuna.** Nenhuma no que foi medido e publicado nas tabelas. A lacuna esta numa frase de
interpretacao da secao 4, que contradiz os proprios dados da entrega — achado unico abaixo.

## Achados

### 1. `menor` — secao 4 afirma "4 dos 8" e "maioria" para o padrao sob media; a propria tabela da entrega (secao 3) e a fonte (RES-T-105 §5/§7.2) dao 3 de 8 e 3 de 7

A secao 4 escreve: *"Isso e o oposto do padrao sob media, em que `criada` cruzava em 4 dos 8
pontos e o alarme atual (`gargalo`, chaveado no top-1) coincidia com o estado que de fato
cruzava na maioria dos pontos onde algo cruzava."*

Contagem direta da coluna "conjunto sob MEDIA" que a **propria** secao 3 da entrega publica
(`medicao.txt` §3, tambem reproduzida em `resultado.md` §5 e no array `CONJUNTOS_MEDIA_RES_T_105`
do instrumento desta tarefa):

| ponto | `criada` esta no conjunto sob media? |
|---|---|
| 12/ago | sim |
| 13/ago | nao (vazio) |
| 14/ago | sim |
| 15/ago | sim |
| 16/ago | nao |
| 18/ago | nao |
| 19/ago | nao |
| 19/ago (vivo) | nao |

`criada` cruza em **3** dos 8 pontos (12, 14, 15/ago), nao 4. Confere exatamente com
`RES-T-105` §7.2, que a propria entrega cita duas linhas acima na mesma secao: *"media (producao)
| 12/ago (1,68), 14/ago (2,19), 15/ago (1,62)"* — tres valores, tres pontos.

A segunda metade da frase agrava o erro: dos 8 pontos, 1 tem conjunto vazio (13/ago), logo **7**
tem "algo que cruza". `criada` esta presente em 3 desses 7 — **43%, minoria, nao maioria**. A
entrega descreve como coincidencia majoritaria um padrao que, pelos seus proprios numeros, e
minoritario.

**Por que e achado e nao so erro de digitacao:** a frase e a moldura interpretativa do paragrafo
mais visivel da secao 4 (*"O ponto mais visivel: 19/ago (vivo)"*), e o contraste que ela desenha
— alarme atual "coincidindo na maioria" sob media contra "nenhuma coincidencia" no ponto vivo sob
mediana — fica mais dramatico do que os dados sustentam. Isso e pergunta 8 do papel (*"a
conclusao esta mais forte do que a evidencia permite?"*): nao muda o veredito do criterio de
morte (que depende so da tabela da secao 5/§3, correta), mas infla, num paragrafo de leitura, o
tamanho do contraste que a entrega esta vendendo como achado central.

**Nao e um segundo achado independente sobre o instrumento.** O `diff` de codigo mostra que
`CONJUNTOS_MEDIA_RES_T_105` (a fonte correta, 3 pontos) e o texto da secao 4 (4 pontos) estao no
mesmo arquivo `resultado.md`, escritos pela mesma pessoa na mesma entrega — e um deslize de prosa
sobre dado que a propria entrega calculou certo tres paragrafos antes, nao erro de medicao.

**Menor conserto:** trocar, na secao 4, *"`criada` cruzava em 4 dos 8 pontos"* por *"3 dos 8
pontos (12, 14, 15/ago)"*, e *"coincidia com o estado que de fato cruzava na maioria dos pontos
onde algo cruzava"* por *"coincidia com o estado que de fato cruzava em 3 dos 7 pontos onde algo
cruzava — minoria, nao maioria"*. Duas edicoes de texto, nenhuma medicao nova.

## Explicação rival

A explicacao mais barata para a divergencia entre secao 3 (3 pontos, correto) e secao 4 (4
pontos, errado) e contagem manual apressada ao escrever a prosa da secao 4, depois de a tabela
da secao 3 ja estar gerada pelo programa. Nao ha sinal de que o proprio calculo esteja
comprometido: reexecutei o instrumento e a tabela de `medicao.txt` §3 (gerada por codigo, nao por
prosa) da 3/8 e 1/8-identico-a-media, consistente com `RES-T-105`. A explicacao rival "o erro e
so de prosa, o numero certo esta na tabela ao lado" explica tudo o que a entrega publica e nao
foi excluida — porque e a explicacao que o proprio achado adota. Nao ha achado adicional que essa
rival deixaria de cobrir.

## O que não caiu

1. **A reproducibilidade.** `medicao.txt` e byte a byte identico entre a entrega e a minha
   reexecucao independente do instrumento, a partir da mesma cadeia congelada e do mesmo
   `replay.js`;
2. **O isolamento da mudanca de codigo.** O `diff` contra o instrumento de `T-105` confirma:
   `razao`/`cruza` sao a unica funcao reusada tocada (so o numerador), e as duas adicoes de
   codigo sao exigidas pelas Instrucoes do bundle, nao extrapolacao;
3. **O ground truth.** As 27 celulas dos nove estados em 15/ago (T corrigido) conferem 27/27
   contra `retrospectiva-2026-08-15.md`; a correcao do `T` (`RC-T-105` achado 1) foi aplicada
   exatamente como prescrito, e nada alem do `T` de 15/ago mudou em `PONTOS`;
4. **A resposta ao criterio de morte.** Conferida na tabela da secao 3/§3 (nao na prosa da secao
   4): o conjunto sob mediana e identico a `{top-1}` em 2 de 8 pontos, nao 8 de 8 — o criterio
   pre-registrado nao disparou, e essa tabela nao carrega o erro do achado acima;
5. **A honestidade de escopo.** A entrega declara, sem que eu precise exigir medicao nova, que
   nao recontou o denominador simetrico de `RC-T-105` achado 2 sob mediana e que nao decide
   `OP-371` — os dois limites sao reais e a entrega os nomeia antes que eu perguntasse;
6. **Pergunta 9 (ausencia/ineditismo contra fonte congelada).** As afirmacoes de ausencia da
   entrega (o que `RES-T-105` §7.2 nao mediu) conferem contra o texto real de `RES-T-105`,
   presente no bundle. Nenhuma alegacao de ineditismo falsa encontrada;
7. **Pergunta 10 (selecao de fontes).** `prova-contexto.md` lista dez exclusoes, cada uma com
   motivo individual; nenhuma delas e fonte que mediria a mesma coisa por outro caminho ou
   precedente que tornaria o resultado nao-inedito. `RC-T-105` e `RC-T-072` — os pareceres mais
   hostis a linhagem que esta entrega reusa — estao dentro do bundle;
8. **O gate de tautologia (papel, secao 3).** Nao se aplica: nao ha formula fechada de
   quantidade aritmetica nesta entrega.

## Oportunidades

Nenhuma nova. As duas anomalias que a secao 11 da entrega deixou para o revisor decidir (a causa
mecanica da queda de `r` em `bloqueada`/`19-ago-vivo`, e se `retrospectiva.js` §`gargalo`
teria o mesmo risco de sensibilidade a forma) nao viram achado nem oportunidade nesta rodada:
sao extensao de escopo, nao defeito, e a entrega ja as declara como pergunta em aberto na propria
secao 8/§7.3. Registrar oportunidade para elas agora duplicaria o que `OP-371` (aberta) ja e o
canal de decidir.
