---
id: research.labs.clique-maximo-espacos.cholesky-ieee-sem-higham-2026-12-07
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
tipo_enunciado: tese_argumentativa
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Tirar H1 de C-114: prova própria de que a Cholesky do lab certifica, só com o modelo IEEE

Pedido do Guilherme em chat (2026-12-07): *"Sim, fechar H1"*. **Estado:** rascunho de prova, sem parecer
(`AGENTS.md` §2.5). Ainda não altera C-114. Fronteira: é o vão de [[research/oportunidades/OP-1066-vao-de-literatura-fonte-primaria-do-teorema-de-erro-retroati.md]] e não move
número novo; tira uma condição do teto 114 de C1000.9 ([[research/labs/clique-maximo-espacos/fronteira.md]] §4).

## 0. O que a prova usa, e de onde

- **Código.** `choleskyOk(M, m, t)` em `experimentos/theta-escala.js` l. 135–142, lido nesta sessão (`sed -n 134,142p`).
  - Monta `A[i] = −M[i]` e depois `A[jj] += t`; lê **só o triângulo inferior** (índices `oj+k`, `oi+j`, `oi+k` com
    linha ≥ coluna).
  - Coluna j: `d = a_jj; d -= l_jk·l_jk` (k < j, em ordem); falha se `!(d > 0)`; `l_jj = Math.sqrt(d)`;
    para i > j: `s = a_ij; s -= l_ik·l_jk`; `l_ij = s / l_jj`.
- **M.** `tetoTheta` (l. 172–186) cria M cheia de 1 e só mexe nas posições `livres` (pares a < b **não**-arestas),
  sempre nas duas posições com o mesmo valor. Logo M_ii = 1 e M_ij = 1 em toda aresta (leitura de código; `sed -n
  172,202p`). `arvore-c1000.js` l. 47 chama com `limiar: a + 1` e sem `M0`; o t usado é `limiar − 1e-6·limiar`
  (l. 199, 202).
- **Aritmética.** ECMA-262 (versão de trabalho em tc39.es, lida por subagente em 2026-12-07):
  - §6.1.6.1 `[LIDO — seção completa]`: o arredondamento "corresponds exactly to the behaviour of the IEEE 754-2019
    roundTiesToEven mode"; §6.1.6.1.4/.5/.7/.8 `[LIDO — completas]`: multiply, divide, add, subtract devolvem
    𝔽(valor real exato).
  - §21.3.2.33 Math.sqrt `[LIDO — completa]`: "Return 𝔽(the square root of ℝ(n))"; sqrt **não** está na lista de
    funções *implementation-approximated* da nota de §21.3.2 `[LIDO — completa]`.
  - §25.1.3.14/.17 `[LIDO — completas]`: Float64Array guarda e devolve o binary64 sem alteração (fora NaN).
  - FMA/contração: **não** lido o texto dos operadores aditivo e multiplicativo; o que foi lido define cada operação
    separada. Fica como hipótese **(E)** abaixo, junto com "o motor (Node) cumpre a norma".

## 1. Modelo

u = 2^-53, μ = 2^-1075 (meio espaçamento subnormal). Para op ∈ {+, −, ×, /} com operandos e resultado finitos:
fl(x op y) = (x op y)(1 + δ) + η, |δ| ≤ u, |η| ≤ μ, δη = 0, e η = 0 para + e − (soma subnormal é exata).
fl(√x) = √x·(1 + σ), |σ| ≤ s, com s = u pela §21.3.2.33; a prova carrega s como parâmetro.
**(E)** o Node executa cada operação do código como uma operação binary64 separada.

## 2. Proposição

Seja Ã a matriz simétrica dada pelo triângulo inferior de A (o que a rotina lê), de ordem n. Se `choleskyOk`
devolve `true`, então, com X = (1−u)^{-n}(1−s)^{-2} e ε = X − 1,

  λ_min(Ã) ≥ −B, B = ε·X·(tr Ã + n²μX) + n·X·μ·(n + max_j l̂_jj).

**Corolário (o certificado).** Com d̂ = fl(t − 1) (todas as diagonais de Ã, pois M_ii = 1) e M̃ = (d̂+1)I − Ã
(simétrica, diagonal 1, 1 nas arestas), vale ω(G[S]) ≤ λ_max(M̃) ≤ d̂ + 1 + B. Se d̂ + 1 + B < a + 1, o nó
certifica ω(G[S]) ≤ a, sem hipótese de definida positiva e sem Higham.

## 3. Prova

**(a) Completar ⇒ tudo finito.** Os pivôs d são ≤ a_jj (só se subtraem quadrados ≥ 0) e > 0, logo finitos e
positivos; as divisões são por l̂_jj finito > 0. Um ±∞ ou NaN em qualquer l̂_ik (k < i) entra em d_i como
quadrado (∞ ou NaN) e deixa d_i = −∞ ou NaN, e então `!(d > 0)` devolve `false`. Overflow intermediário num produto
ou numa diferença gera ±∞, que chega a algum l̂_ik e cai no caso anterior; ∞ só voltaria a finito por x/∞, e nenhuma
divisão é por ∞. Então, se a rotina devolve `true`, nenhum resultado saiu do intervalo finito e o modelo da §1 vale
em toda operação.

**(b) Fator.** Cada (1+δ) e cada (1+δ)^{-1} com |δ| ≤ u está em [1−u, (1−u)^{-1}]; (1+σ)^{-2} está em
[(1−s)², (1−s)^{-2}]. Produto de até n fatores do primeiro tipo e um do segundo fica em [X^{-1}, X], e
|c − 1| ≤ X − 1 = ε (porque 1 − 1/X ≤ X − 1).

**(c) Diagonal.** d_0 = ã_jj, p_k = fl(l̂_jk²) = l̂_jk²(1+α_k) + η_k, d_k = (d_{k−1} − p_k)(1+β_k). Desenrolando,
ã_jj = d̂·∏(1+β_k)^{-1} + Σ_k p_k ∏_{i<k}(1+β_i)^{-1}, e d̂ = l̂_jj²(1+σ_j)^{-2}. Logo
ã_jj = Σ_{k≤j} l̂_jk² c_jk + Σ_k η_k c'_k, com cada c em [X^{-1}, X].

**(d) Fora da diagonal (i > j).** Igual, com q_k = fl(l̂_ik l̂_jk), e no fim ŝ = l̂_ij l̂_jj (1+ζ)^{-1} − η' l̂_jj
(um de ζ, η' é zero). Logo ã_ij = Σ_{k≤j} l̂_ik l̂_jk c_ijk + τ_ij com |τ_ij| ≤ X·μ·(n + l̂_jj).

**(e) Resíduo.** E = L̂L̂ᵀ − Ã. Por (c), (d) e (b): |E_ij| ≤ ε(|L̂||L̂|ᵀ)_ij + X·μ·(n + max l̂_jj).
Para F ≥ 0 com |E| ≤ F entrada a entrada, ‖E‖₂ = max yᵀEx ≤ |y|ᵀF|x| ≤ ‖F‖₂. E
‖|L̂||L̂|ᵀ‖₂ = ‖|L̂|‖₂² ≤ ‖L̂‖_F². Por (c), Σ_{k≤j} l̂_jk² ≤ X(ã_jj + nμX), então ‖L̂‖_F² ≤ X(tr Ã + n²μX).
A parte de μ tem norma ≤ n·X·μ·(n + max l̂_jj). Somando, ‖E‖₂ ≤ B.

**(f) Fim.** Ã = L̂L̂ᵀ − E e L̂L̂ᵀ ⪰ 0, então λ_min(Ã) ≥ −‖E‖₂ ≥ −B. Para o corolário: M̃ = (d̂+1)I − Ã dá
λ_max(M̃) = d̂ + 1 − λ_min(Ã). E para um clique K de G[S] com k vértices, x = 1_K/√k dá
xᵀM̃x = (1/k)·k² = k, porque todo par de K é aresta ou diagonal; logo ω ≤ λ_max(M̃). ∎

## 4. O que falta (não feito; o limite de uso da sessão chegou aqui)

1. **Script** `experimentos/cholesky-ieee-cota.js`: para cada limiar a + 1 que aparece em `rodada-alvo115.tsv` nos
   nós `theta`, calcular t̂ e d̂ como o código calcula, o maior m do nível, B com s = u, e a folga a + 1 − (d̂ + 1 + B)
   em racional exato (BigInt). Também: o maior s para o qual a folga continua positiva, e um teste de que `Math.sqrt`
   deste Node arredonda certo numa amostra, conferido em BigInt. `[hipótese]` a folga é da ordem de 1e-4 e B da ordem
   de 1e-8, pela conta de T-320; não recalculado aqui.
2. **Ler** os operadores aditivo e multiplicativo da ECMA-262 para fechar (E) quanto à contração.
3. **Barra:** tarefa a partir de OP-1066, `agente-cientifico` confere a prova e o script, `revisor-critico` tenta
   refutar, `revisor-integrador` confere e emenda C-114 (de H1–H3 para H2, H3 e (E)) pelo rito da `FLUXO.md` §12.
