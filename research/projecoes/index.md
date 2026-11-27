---
id: PROJ-INDEX-PESQUISA
tipo_documento: operacao.estado
estado_documental: final
autoria: Guilherme Farias Lima
---

# Projecao do estado de pesquisa

> GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.

- Claims: 81
- Confirmados: 72
- Parciais: 4
- Retratados: 4
- Retratacoes registradas: 13
- **Contestados** (parecer critico bloqueante aberto): 0
- **Contradicao no REGISTRY** (prosa diz retratado, tabela diz outra coisa): 1
- **Com vizinhanca externa registrada**: 3

## Reconciliacao das duas camadas

> A lista acima e a UNIAO de `research/evidencias/brain/` com a tabela do `REGISTRY`, e nao
> uma nem outra. Ate 2026-08-31 ela saia so do legado; enumerar so de `research/` teria
> publicado menos claims sem dizer quais faltavam, que e pior — projecao que encolhe sem se
> declarar parece completa.

> **Isto nao e autoridade.** Enquanto a fase for `preparada`, o CONTEUDO do claim continua
> vindo do legado (`AGENTS.md`:278, sob "## 4. Onde esta a norma"; a tabela por entidade e
> `research/migracao/propriedade.md`). O que esta secao mede e quem esta na lista, nao de onde
> vem o texto de quem esta nela.

- nas duas camadas: **76**
- so no legado, ainda sem dossie em `research/`: **4** — C-012, C-013, C-083, C-044
- so em `research/`, sem linha no `REGISTRY`: **1** — C-113

> **Quando a leitura do legado pode cair:** quando as duas listas acima ficarem vazias
> E todas as entidades estiverem em fase `migrada`. As duas condicoes, nao uma. Hoje
> falta dossie em `research/` para 4 claim(s) e 1 claim(s) existem so em `research/`, sem linha no `REGISTRY`, e nenhuma das 635 entidades do manifesto alcancou a fase `migrada`
> — a promocao tem comando proprio desde 2026-08-31 (`migrar.js promote`) e e ato do
> revisor-integrador, nao desta projecao.

> `VIZINHANCA EXTERNA` aponta trabalho publicado FORA deste projeto que incide sobre o
> mesmo terreno do claim. **Nao e apoio e nao e contestacao**: nao altera enunciado,
> estado epistemico nem rigor, e nao conta para condicao alguma da barra de `AGENTS.md`
> §2.5. O selo diz apenas *isto existe, leia antes de trabalhar aqui*. A avaliacao de
> impacto, quando houver, e documento proprio — para `EXT-ZETA23` e `AUD-ZETA23`, que
> concluiu **sem impacto medido** sobre os 79 claims.

## F-01 — Uniformidade Tensorial Vaughan

- C-001: R_k → 2 no regime subcrítico (N < √P_k#) (confirmed)
- C-002: OFF_k = 0 para todo k=2..9 testado (confirmed)
- C-003: Cadeia CRT→Gaussiano→Exp→C_k~k·log(k) (confirmed)
- C-004: ~~C_k = O(k) (bound linear forte)~~ (retracted)

## F-02 — Curvas Elípticas & CM (Primos × Curvas)

- C-010: Lei do Ressonador: (-D/q)=+1 → excesso 1.80 (confirmed)
- C-011: K_crit(R)=4, K_crit(N)=3, Δ=1 universal (confirmed)
- C-012: ~~Σa_p/√p é soma correta para M₂ EC~~ (retracted)
- C-013: θ_EC(Σa_p/√p, detrend linear) = 0.894 (partial) **[REGISTRY SE CONTRADIZ: prosa diz retratado, tabela diz partial]**
- C-014: Schoof puro O(log⁵p) sem fallback (CM + genéricas) (confirmed)
- C-015: Sato-Tate: genéricas → semicírculo perfeito (confirmed)
- C-016: Motor CM O(log³p): Cornacchia + Legendre mod 3 (confirmed)
- C-017: 33/33 zeros L(E,s) secp256k1 vs LMFDB (GRH γ≈19.7) (confirmed)
- C-018: Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), NÃO uniforme (confirmed)
- C-019: Schoof 256-bit secp256k1: 26/26 resíduos CRT vs ordem publicada (confirmed)
- C-106: Assinatura CM de Hecke/Eisenstein para y²=x³+7 (secp256k1, d=−3, Z[ω]): p≡2 mod 3 ⟹ a_p=0; p≡1 mod 3 (split) ⟹ 4p−a_p²=3b², com a_p=−2Re(π̄·χ₆(4D)) e primário π≡2 mod 3. Má redução: {2,3,7} (confirmed)
- C-107: Engine algébrica do resíduo sêxtuplo: computa a_p via Z[ω] sem contagem de pontos (confirmed)
- C-108: **Muro R-09 (obstrução, resultado negativo):** o estimador $S(X)=\sum_{p\le X}a_p/\sqrt p$ para M₂ de $L(E,s)$ mede a **variância trivial diagonal** $\sum a_p^2/p\sim X/\ln X$ (Sato-Tate), que é **invariante à ordem**; logo $\|S(X)\|\sim\sqrt{X/\ln X}$ força $\theta\to0.5^-$ (medido ≈0.44) **com ou sem GRH**. O termômetro M₂ **não transfere** de ζ para $L(E,s)$ sem subtrair o termo diagonal (confirmed) **[VIZINHANCA EXTERNA: EXT-ZETA23]**

## F-03 — Complexidade NP × Bacias CRT

- C-020: Transição NP×CM: Lei Ressonador governa SAT→UNSAT (confirmed)
- C-021: Isomorfismo Crivo-Primos ↔ Crivo-Cliques: mesmo problema, curvatura k(k-1)/((k-2)(k-3)) (confirmed)

## F-09 — Álgebra Aritmética de Cliques em Grafos de Paley (Ramsey)

- C-074: Fórmula fechada c₄(P_p) via Somas de Jacobi: polinomial em (p, u) onde p=a²+b² (confirmed)
- C-075: Fórmula fechada c₅(P_p) via Frobenius de curvas de Legendre: c₅=p(p-1)/40·c₃(Γ), T₅=Σχ(x)·aₓ² (confirmed)
- C-076: Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉ (confirmed)
- C-077: Poda de Decaimento Cinético: 80% redução vs BBMC clássico (21 vs 112 steps em P₁₇) (confirmed)
- C-078: 7 padrões universais na transição Paley→K_m: P1(1 swap quebra ω)..P7(ω₀∝ln(p)) (confirmed)
- C-079: Lei dimensional: amplificação R_k = 2^{k(k-2)/2} (expoente quadrático em k) (confirmed)
- C-080: Fórmula de atualização incremental: C(G±e) = C(G) ± t²·C(G[N(u)∩N(v)]), O(p³)/swap (confirmed)
- C-081: Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) (confirmed)
- C-082: Identidade da Variância de Extensão Multiescala: excess_k = M_k/(M_k-1)·(1+C_V(M_{k+1})²) - |Cand_k|/(M_k-1)(ω-k-2) (confirmed)
- C-083: Conjectura de Repulsão de Cliques: C_V(M_1)² ≤ C·ω(P_p), limitando o excesso (confirmed)
- C-084: Cancelamento de Fase Aleatória (RPC) em somas de Legendre para termos cruzados (U₁≠U₂) (confirmed)
- C-085: Varredura empírica de excesso corrigida até p=2381 (excess_0 ≈ 1.15, fit excess_0 ≈ 0.53 + 0.09ω) (confirmed)
- C-086: SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL (confirmed)
- C-087: Geração Construtiva de Grafos Não-Isomorfínicos via Havel-Hakimi (N=5, 34 órbitas em 34 passos) (confirmed)
- C-088: Invariante Local e Hash Perfeito por Primos (M ≤ 8, colisão zero para 12.346 classes) (confirmed)
- C-089: Weisfeiler-Lehman Fractal (FWL) com Egonet M=8 resolve isomorfismo para M=9 em T=3 passos (confirmed)
- C-095: Completude de 𝒫₂ para n≤8: verificação exaustiva de 12.346 grafos, 76.208.835 pares, colisões=0 (OEIS A000088 ✓) (confirmed)
- C-096: FWL supera barreira 1-WL: distingue Rook L₂(4) de Shrikhande SRG(16,6,2,2) com egonet-5 e egonet-8 (confirmed)
- C-097: Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ) (confirmed)
- C-112: **Barreira espectral (no_go):** grafos fortemente regulares cospectrais com os mesmos parâmetros (n, r, λ, μ) não são distinguidos por nenhum nível 𝒫_k da hierarquia algébrica (confirmed)
- C-098: 𝒫₃ completo para n≤10: 12.005.168 grafos (OEIS A000088 ✓), colisões=0, 2.56h (confirmed)
- C-099: Limiar n*₃=11: 𝒫₃ falha em 16 pares cospectrais (todos resolvidos por 𝒫₄); 1.018.997.864 grafos verificados em 84min (confirmed)

## F-04 — Ponte Matemática ↔ Ciência da Computação

- C-030: Simpson Paradox: faixa [0,10M] infla dispersão (confirmed)
- C-031: Sub-Poisson a X fixo (>10M) para todo H até 500K (confirmed)
- C-032: Dispersão decresce monotonicamente com H (confirmed)
- C-033: Pair correlation S₂(d): cancelamento par/ímpar 99.8% (confirmed)
- C-034: ~~disp_min = 1-6/π² = 0.3921~~ (retracted)
- C-109: **Teorema — No-Go de Parseval (R4; ⚠️ resultado CONHECIDO — ver evidência).** Para $q$ fixo e $V_q(x)=\sum^*_a\|\psi(x;q,a)-x/\varphi(q)\|^2$ vale a identidade **exata** $V_q=\frac{(\Delta-\delta_q)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\ne\chi_0}\|\psi(x,\chi)\|^2$. Logo $V_q\ll x\log^Bx \iff$ **RH ∧ GRH(mod q)** — estritamente mais forte que RH. Como a base resíduos↔caracteres é **unitária**, nenhuma reorganização primorial/CRT reduz $V_q$: $\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$ é **forçado**, não coincidência (confirmed) **[VIZINHANCA EXTERNA: EXT-ZETA23]**
- C-110: **CUN Forte é FALSA** (resultado negativo): a hipótese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$ — necessária para o expoente $1/2$ exato via CUN — é refutada numericamente, com o gap **crescendo** em $k$ (confirmed)
- C-111: **Redução condicional BTT (R3, condicional).** Sob CUN ($\hat V\le k\ln k$) e C-003 ($C_k\le k\ln k$), para $q=P_k\#$ e $x\ge q^2$: $\max_{\chi\ne\chi_0}\|\psi(x,\chi)\|\le k\ln k\sqrt{\varphi(q)\,x}$; em particular $q\le x^{1/3}\Rightarrow \max\|\psi\|\le k\ln k\cdot x^{2/3}$ (confirmed)

## F-05 — Teoria RH (Framework Condicional)

- C-040: θ_Riemann(ψ-x) ≈ 0.503 (M₂, 5 décadas) (confirmed)
- C-041: Nicolas: 0 violações em 50.8M primos (confirmed)
- C-042: 100K zeros Odlyzko reconstrução espectral (confirmed) **[VIZINHANCA EXTERNA: EXT-ZETA23]**
- C-043: R_crivo(x) < 0 em todo x medido em [10⁹, 10¹⁸], crescendo monotonicamente em direção a zero; a extrapolação `L + a/ln(x)` sobre os 9 pontos com x ≥ 10¹⁰ dá **L = -0,0289** (RMSE 6,5e-4), **condicionada** à exclusão declarada de x = 10⁹ (assinatura GUE) (confirmed)
- C-044: 4 Leis Termodinâmicas Primorial (confirmed)
- C-045: 6 equivalências RH validadas sem violações (confirmed)
- C-046: ~~CLT → |π-li| bounded → RH~~ (retracted)

## F-06 — Primos Gaps / Bacias Compostas

- C-050: Bacias compostas seguem Poisson × S₂ (confirmed)
- C-051: Σ²(L) linear (não log) → não-GUE (confirmed)

## F-07 — ECDLP / Bitcoin Puzzle / Motor V58

- C-060: Equação de Abel discreta: λ_{k+1} = -λ_k + c_k (reformulação original ECDLP no espaço de slopes) (confirmed)
- C-061: Mapa ECDLP é simplético: det(J) = 1 (demonstração algébrica) (confirmed)
- C-062: Motor SEA CM-Elkies: 3000× speedup para j=0, secp256k1 em 7.18s Python (confirmed)
- C-063: 10 barreiras definitivas contra atalho ECDLP em secp256k1 (25 exp) (confirmed)
- C-064: Segurança secp256k1 verificada: n primo, t≠0,1, emb.deg≈n, Lyap>0 (confirmed)
- C-065: Bitcoin Puzzle 66 resolvido: k=0x2832ED74F2B5E35EE, 96min, 89M j/s (confirmed)
- C-066: Arquitetura V58: Kangaroo+GLV+BatchInv K=8+DP+NegMap (6 técnicas integradas) (confirmed)
- C-067: Viabilidade Puzzle 135: O(√n) ótimal, ~56 anos/GPU, ~600 GPUs×1mês (confirmed)

## F-08 — Extensão Estrutural Kummer-Espectral (Generalização Artigos 1+2)

- C-072: Produto de Euler espectral generaliza para Z[i]: C_spec^{Z[i]} ≈ 0.726241 via ramificação/inércia/decomposição (confirmed)
- C-073: Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.44})$: $41.6\% \to 1.53\%$ em 12 escalas monotônicas (confirmed)
- C-090: Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado $x^{-1/4}$ (confirmed)
- C-091: Fatoração Bipartida do Coeficiente Binomial Central $\binom{2n}{n} = A_n B_n$; ruído exato $C = \tfrac12+\eta(\tfrac12) = (1-\sqrt2)\zeta(\tfrac12) = 1.1048986$ (confirmed)
- C-092: Limites Super-Chebyshev baseados no bloco suave squarefree $B_n$ com menor variância (partial)
- C-093: Sete Teoremas Analíticos de Carries e Valorações de Kummer mod $p^2$ no Pascal (partial)
- C-094: Teorema da Densidade Nula de Binomiais Squarefree decaindo como $O(N^{-0.415})$ (partial)
- C-100: Limite espectral da coprimalidade: λ₁(A_N)/N → C_spec ≈ **0.67846226** (produto de Euler); autovetor principal **multiplicativo** sobre radicais, pesos w_p = raiz⁺ de w²+(p−1)w−(p−1)=0 (confirmed)
- C-101: Estruturação Espectral: λ_S/N → P_S = ∏_p(1−(1−u_p)/p), sinal (−1)^\|S\|. Identidades por-primo f_p+g_p=1−1/p, f_p·g_p=−(p−1)/p² ⟹ traço→0 e energia→∏(1−1/p²)=**6/π²** (exatas) (confirmed)
- C-105: Limite analítico do gap espectral: Δ_N/N → C_spec − P_{2,3} = **0.60902335** (≠ 6/π²=0.6079271), resolvendo a "conjectura de tamanho finito" (confirmed)

