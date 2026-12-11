---
id: lean.inventario
tipo_documento: sintese.nota_tecnica
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-08
atualizado_em: 2026-12-11
---

# Inventário de claims para formalização em Lean

> **Arquivo gerado**, não editar à mão: `node lean/scripts/lean.js inventario` (ou `npm run lean:inventario`). Lê o cabeçalho de `research/evidencias/brain/C-*/evidencia.md` e o `lean/registro.json`.

Dossiês lidos: **78** (os diretórios `C-NNN` de `research/evidencias/brain/` com `evidencia.md`). Com teorema Lean registrado em `lean/registro.json`: **1**.

**A coluna "classe" é triagem por `tipo_enunciado`, juízo e não fato.** Ela diz *por onde começar a ler*, não que o claim seja formalizável. Quem for formalizar lê o `## Enunciado-alvo` do dossiê, decide a classe de verdade e escreve o enunciado Lean antes de qualquer prova (a lição de `OP-691`: o tipo do teorema tem de nomear o objeto, ou a identidade fecha vazia).

| classe | o que significa | quantos |
|---|---|--:|
| A. enunciado matematico | enunciar em Lean e provar; e o alvo principal | 35 |
| B. calculo finito | enunciar o fato finito exato (`decide`, `norm_num`, `simp`), nao a medicao; tempo e benchmark nao formalizam | 28 |
| C. negativo ou limite do metodo | enunciar a refutacao ou o contraexemplo, se for matematico; senao fica fora | 5 |
| D. fora do alcance | nao se formaliza (metodo, tese, intuicao, hipotese experimental) | 7 |
| X. retratado | nao formalizar: o claim foi retratado | 3 |

## Claims

| claim | tipo_enunciado | estado | rigor | classe | teorema Lean | título |
|---|---|---|---|:-:|---|---|
| [C-001](../research/evidencias/brain/C-001/evidencia.md) | limite | confirmado_no_escopo | R2 | A | — | R_k → 2 no regime subcrítico (N < √P_k#) |
| [C-002](../research/evidencias/brain/C-002/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | OFF_k = 0 para todo k=2..9 testado |
| [C-003](../research/evidencias/brain/C-003/evidencia.md) | limite | confirmado_no_escopo | R2 | A | — | Cadeia CRT→Gaussiano→Exp→C_k~k·log(k) |
| [C-004](../research/evidencias/brain/C-004/evidencia.md) | limite | retratado | R0 | X | — | ~~C_k = O(k) (bound linear forte)~~ |
| [C-010](../research/evidencias/brain/C-010/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Lei do Ressonador: (-D/q)=+1 → excesso 1.80 |
| [C-011](../research/evidencias/brain/C-011/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | K_crit(R)=4, K_crit(N)=3, Δ=1 universal |
| [C-014](../research/evidencias/brain/C-014/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Schoof puro O(log⁵p) sem fallback (CM + genéricas) |
| [C-015](../research/evidencias/brain/C-015/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Sato-Tate: genéricas → semicírculo perfeito |
| [C-016](../research/evidencias/brain/C-016/evidencia.md) | metodo | confirmado_no_escopo | R2 | D | — | Motor CM O(log³p): Cornacchia + Legendre mod 3 |
| [C-017](../research/evidencias/brain/C-017/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | 33/33 zeros L(E,s) secp256k1 vs LMFDB (GRH γ≈19.7) |
| [C-018](../research/evidencias/brain/C-018/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), NÃO uniforme |
| [C-019](../research/evidencias/brain/C-019/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Schoof 256-bit secp256k1: 26/26 resíduos CRT vs ordem publicada |
| [C-020](../research/evidencias/brain/C-020/evidencia.md) | hipotese_experimental | apoiado_parcialmente | R2 | D | — | Transição NP×CM: Lei Ressonador governa SAT→UNSAT |
| [C-021](../research/evidencias/brain/C-021/evidencia.md) | tese_argumentativa | confirmado_no_escopo | R2 | D | — | Isomorfismo Crivo-Primos ↔ Crivo-Cliques: mesmo problema, curvatura k(k-1)/((k-2)(k-3)) |
| [C-030](../research/evidencias/brain/C-030/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Simpson Paradox: faixa [0,10M] infla dispersão |
| [C-031](../research/evidencias/brain/C-031/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Sub-Poisson a X fixo (>10M) para todo H até 500K |
| [C-032](../research/evidencias/brain/C-032/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dispersão decresce monotonicamente com H |
| [C-033](../research/evidencias/brain/C-033/evidencia.md) | medicao | confirmado_no_escopo | R2 | B | — | Pair correlation S₂(d): cancelamento par/ímpar 99.8% |
| [C-034](../research/evidencias/brain/C-034/evidencia.md) | estimativa | retratado | R0 | X | — | ~~disp_min = 1-6/π² = 0.3921~~ |
| [C-040](../research/evidencias/brain/C-040/evidencia.md) | estimativa | confirmado_no_escopo | R3 | A | — | θ_Riemann(ψ-x) ≈ 0.503 (M₂, 5 décadas) |
| [C-041](../research/evidencias/brain/C-041/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Nicolas: 0 violações em 50.8M primos |
| [C-042](../research/evidencias/brain/C-042/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | 100K zeros Odlyzko reconstrução espectral |
| [C-043](../research/evidencias/brain/C-043/evidencia.md) | estimativa | confirmado_no_escopo | R2 | A | — | R_crivo(x) < 0 em todo x medido em [10⁹, 10¹⁸], crescendo monotonicamente em direção a zero; a extrapolação `L + a/ln(x)` sobre os |
| [C-045](../research/evidencias/brain/C-045/evidencia.md) | resultado_computacional | confirmado_no_escopo | R1 | B | — | 6 equivalências RH validadas sem violações |
| [C-046](../research/evidencias/brain/C-046/evidencia.md) | afirmacao_condicional | retratado | R0 | X | — | ~~CLT → /π-li/ bounded → RH~~ |
| [C-050](../research/evidencias/brain/C-050/evidencia.md) | resultado_computacional | confirmado_no_escopo | R1 | B | — | Bacias compostas seguem Poisson × S₂ |
| [C-051](../research/evidencias/brain/C-051/evidencia.md) | resultado_negativo | confirmado_no_escopo | R1 | C | — | Σ²(L) linear (não log) → não-GUE |
| [C-060](../research/evidencias/brain/C-060/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Equação de Abel discreta: λ_{k+1} = -λ_k + c_k (reformulação original ECDLP no espaço de slopes) |
| [C-061](../research/evidencias/brain/C-061/evidencia.md) | proposicao_demonstrada | confirmado_no_escopo | R3 | A | — | Mapa ECDLP é simplético: det(J) = 1 (demonstração algébrica) |
| [C-062](../research/evidencias/brain/C-062/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Motor SEA CM-Elkies: 3000× speedup para j=0, secp256k1 em 7.18s Python |
| [C-063](../research/evidencias/brain/C-063/evidencia.md) | resultado_negativo | confirmado_no_escopo | R3 | C | — | 10 barreiras definitivas contra atalho ECDLP em secp256k1 (25 exp) |
| [C-064](../research/evidencias/brain/C-064/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Segurança secp256k1 verificada: n primo, t≠0,1, emb.deg≈n, Lyap>0 |
| [C-065](../research/evidencias/brain/C-065/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Bitcoin Puzzle 66 resolvido: k=0x2832ED74F2B5E35EE, 96min, 89M j/s |
| [C-066](../research/evidencias/brain/C-066/evidencia.md) | metodo | confirmado_no_escopo | R2 | D | — | Arquitetura V58: Kangaroo+GLV+BatchInv K=8+DP+NegMap (6 técnicas integradas) |
| [C-067](../research/evidencias/brain/C-067/evidencia.md) | estimativa | confirmado_no_escopo | R2 | A | — | Viabilidade Puzzle 135: O(√n) ótimal, ~56 anos/GPU, ~600 GPUs×1mês |
| [C-068](../research/evidencias/brain/C-068/evidencia.md) | identidade | confirmado_no_escopo | R2 | A | — | `qpair64 = paridade(x² mod 64, y² mod 64)` dobra linearmente para o `lane_mask` das formas de Atkin |
| [C-069](../research/evidencias/brain/C-069/evidencia.md) | proposicao_demonstrada | confirmado_no_escopo | R3 | A | — | Em `x=x0+kL`, formas 2/3 não comprimem por família de `k` em bandas `B < 3L²` |
| [C-070](../research/evidencias/brain/C-070/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | `qpair64 -> lane_mask` restrito a resíduos quadráticos tem posto 65 para formas 2+3 e 79 para formas 1+2+3 |
| [C-071](../research/evidencias/brain/C-071/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Com as regras base-12 reais do Atkin, formas 2+3 observadas ocupam só 32 lanes (`n≡3 mod 4`) |
| [C-072](../research/evidencias/brain/C-072/evidencia.md) | limite | confirmado_no_escopo | R3 | A | — | Produto de Euler espectral generaliza para Z[i]: C_spec^{Z[i]} ≈ 0.726241 via ramificação/inércia/decomposição |
| [C-073](../research/evidencias/brain/C-073/evidencia.md) | limite | confirmado_no_escopo | R3 | A | — | Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.44})$: $41.6\% \to 1.53\%$ em 12 |
| [C-074](../research/evidencias/brain/C-074/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Fórmula fechada c₄(P_p) via Somas de Jacobi: polinomial em (p, u) onde p=a²+b² |
| [C-075](../research/evidencias/brain/C-075/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Fórmula fechada c₅(P_p) via Frobenius de curvas de Legendre: c₅=p(p-1)/40·c₃(Γ), T₅=Σχ(x)·aₓ² |
| [C-076](../research/evidencias/brain/C-076/evidencia.md) | afirmacao_condicional | confirmado_no_escopo | R2 | A | — | Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉ |
| [C-077](../research/evidencias/brain/C-077/evidencia.md) | resultado_benchmark | confirmado_no_escopo | R2 | B | — | Poda de Decaimento Cinético: 80% redução vs BBMC clássico (21 vs 112 steps em P₁₇) |
| [C-078](../research/evidencias/brain/C-078/evidencia.md) | resultado_computacional | confirmado_no_escopo | R1 | B | — | 7 padrões universais na transição Paley→K_m: P1(1 swap quebra ω)..P7(ω₀∝ln(p)) |
| [C-079](../research/evidencias/brain/C-079/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Lei dimensional: amplificação R_k = 2^{k(k-2)/2} (expoente quadrático em k) |
| [C-080](../research/evidencias/brain/C-080/evidencia.md) | identidade | confirmado_no_escopo | R2 | A | — | Fórmula de atualização incremental: C(G±e) = C(G) ± t²·C(G[N(u)∩N(v)]), O(p³)/swap |
| [C-081](../research/evidencias/brain/C-081/evidencia.md) | estimativa | confirmado_no_escopo | R2 | A | — | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) |
| [C-082](../research/evidencias/brain/C-082/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Identidade da Variância de Extensão Multiescala: excess_k = M_k/(M_k-1)·(1+C_V(M_{k+1})²) - /Cand_k//(M_k-1)(ω-k-2) |
| [C-084](../research/evidencias/brain/C-084/evidencia.md) | tese_argumentativa | confirmado_no_escopo | R1 | D | — | Cancelamento de Fase Aleatória (RPC) em somas de Legendre para termos cruzados (U₁≠U₂) |
| [C-085](../research/evidencias/brain/C-085/evidencia.md) | estimativa | confirmado_no_escopo | R2 | A | — | Varredura empírica de excesso corrigida até p=2381 (excess_0 ≈ 1.15, fit excess_0 ≈ 0.53 + 0.09ω) |
| [C-086](../research/evidencias/brain/C-086/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL |
| [C-087](../research/evidencias/brain/C-087/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Geração Construtiva de Grafos Não-Isomorfínicos via Havel-Hakimi (N=5, 34 órbitas em 34 passos) |
| [C-088](../research/evidencias/brain/C-088/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Invariante Local e Hash Perfeito por Primos (M ≤ 8, colisão zero para 12.346 classes) |
| [C-089](../research/evidencias/brain/C-089/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Weisfeiler-Lehman Fractal (FWL) com Egonet M=8 resolve isomorfismo para M=9 em T=3 passos |
| [C-090](../research/evidencias/brain/C-090/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado $x^{-1/4}$ |
| [C-091](../research/evidencias/brain/C-091/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Fatoração Bipartida do Coeficiente Binomial Central $\binom{2n}{n} = A_n B_n$; ruído exato $C = \tfrac12+\eta(\tfrac12) = (1-\sqrt |
| [C-092](../research/evidencias/brain/C-092/evidencia.md) | intuicao | apoiado_parcialmente | R1 | D | — | Limites Super-Chebyshev baseados no bloco suave squarefree $B_n$ com menor variância |
| [C-093](../research/evidencias/brain/C-093/evidencia.md) | identidade | apoiado_parcialmente | R2 | A | — | Sete Teoremas Analíticos de Carries e Valorações de Kummer mod $p^2$ no Pascal |
| [C-094](../research/evidencias/brain/C-094/evidencia.md) | estimativa | apoiado_parcialmente | R2 | A | — | Teorema da Densidade Nula de Binomiais Squarefree decaindo como $O(N^{-0.415})$ |
| [C-095](../research/evidencias/brain/C-095/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Completude de 𝒫₂ para n≤8: verificação exaustiva de 12.346 grafos, 76.208.835 pares, colisões=0 (OEIS A000088 ✓) |
| [C-096](../research/evidencias/brain/C-096/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | FWL supera barreira 1-WL: distingue Rook L₂(4) de Shrikhande SRG(16,6,2,2) com egonet-5 e egonet-8 |
| [C-097](../research/evidencias/brain/C-097/evidencia.md) | equivalencia | confirmado_no_escopo | R2 | A | — | Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ) |
| [C-098](../research/evidencias/brain/C-098/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | 𝒫₃ completo para n≤10: 12.005.168 grafos (OEIS A000088 ✓), colisões=0, 2.56h |
| [C-099](../research/evidencias/brain/C-099/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Limiar n*₃=11: 𝒫₃ falha em 16 pares cospectrais (todos resolvidos por 𝒫₄); 1.018.997.864 grafos verificados em 84min |
| [C-100](../research/evidencias/brain/C-100/evidencia.md) | limite | confirmado_no_escopo | R3 | A | — | Limite espectral da coprimalidade: λ₁(A_N)/N → C_spec ≈ 0.67846226 (produto de Euler); autovetor principal multiplicativo sobre ra |
| [C-101](../research/evidencias/brain/C-101/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Estruturação Espectral: λ_S/N → P_S = ∏_p(1−(1−u_p)/p), sinal (−1)^\/S\/. Identidades por-primo f_p+g_p=1−1/p, f_p·g_p=−(p−1)/p² ⟹ |
| [C-105](../research/evidencias/brain/C-105/evidencia.md) | limite | confirmado_no_escopo | R3 | A | — | Limite analítico do gap espectral: Δ_N/N → C_spec − P_{2,3} = 0.60902335 (≠ 6/π²=0.6079271), resolvendo a "conjectura de tamanho f |
| [C-106](../research/evidencias/brain/C-106/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Assinatura CM de Hecke/Eisenstein para y²=x³+7 (secp256k1, d=−3, Z[ω]): p≡2 mod 3 ⟹ a_p=0; p≡1 mod 3 (split) ⟹ 4p−a_p²=3b², com a_ |
| [C-107](../research/evidencias/brain/C-107/evidencia.md) | metodo | confirmado_no_escopo | R2 | D | — | Engine algébrica do resíduo sêxtuplo: computa a_p via Z[ω] sem contagem de pontos |
| [C-108](../research/evidencias/brain/C-108/evidencia.md) | resultado_negativo | confirmado_no_escopo | R3 | C | — | Muro R-09 (obstrução, resultado negativo): o estimador $S(X)=\sum_{p\le X}a_p/\sqrt p$ para M₂ de $L(E,s)$ mede a variância trivia |
| [C-109](../research/evidencias/brain/C-109/evidencia.md) | teorema | confirmado_no_escopo | R4 | A | `Primos.Claims.C109.parseval_variancia_dossie`, `Primos.Claims.C109.parseval_variancia`, `Primos.Claims.C109.deltaMod_le_card_mul_log` | Teorema — No-Go de Parseval (R4; ⚠️ resultado CONHECIDO — ver evidência). Para $q$ fixo e $V_q(x)=\sum^*_a\/\psi(x;q,a)-x/\varphi( |
| [C-110](../research/evidencias/brain/C-110/evidencia.md) | resultado_negativo | confirmado_no_escopo | R3 | C | — | CUN Forte é FALSA (resultado negativo): a hipótese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$ — necessária para o expoente $1/2$ exato  |
| [C-111](../research/evidencias/brain/C-111/evidencia.md) | afirmacao_condicional | confirmado_no_escopo | R3 | A | — | Redução condicional BTT (R3, condicional). Sob CUN ($\hat V\le k\ln k$) e C-003 ($C_k\le k\ln k$), para $q=P_k\#$ e $x\ge q^2$: $\ |
| [C-112](../research/evidencias/brain/C-112/evidencia.md) | no_go | confirmado_no_escopo | R2 | C | — | Barreira espectral (no_go): grafos fortemente regulares cospectrais com os mesmos parâmetros (n, r, λ, μ) não são distinguidos por |
| [C-113](../research/evidencias/brain/C-113/evidencia.md) | afirmacao_condicional | apoiado | R3 | A | — | Forma fechada do ruído de Kummer (condicional a Sander, Crelle 430, Teorema 3): para `θ_1, …, θ_k` racionais em `(0,1)` de soma 1, |
| [C-114](../research/evidencias/brain/C-114/evidencia.md) | afirmacao_condicional | apoiado | R3 | A | — | Teto certificado, condicional a H1–H3 abaixo (H1 emendada): o grafo `C1000.9` do arquivo `dados/C1000.9.clq` (1000 vértices, 45007 |
