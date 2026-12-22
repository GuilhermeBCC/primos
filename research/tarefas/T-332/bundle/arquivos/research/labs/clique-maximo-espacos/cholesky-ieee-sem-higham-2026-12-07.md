---
id: research.labs.clique-maximo-espacos.cholesky-ieee-sem-higham-2026-12-07
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-09
tipo_enunciado: tese_argumentativa
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Tirar H1 de C-114: prova própria de que a Cholesky do lab certifica, só com o modelo IEEE

Pedido do Guilherme em chat (2026-12-07): *"Sim, fechar H1"*. **Estado:** rascunho de prova. Conferida por T-324 (RC-T-324, nenhuma desigualdade falsa) e usada por T-325
(RC-T-325-r2) na emenda de C-114 aplicada em 2026-12-09: H1 de C-114 passou a ser esta Proposição mais (E). Fronteira: é o vão de [[research/oportunidades/OP-1066-vao-de-literatura-fonte-primaria-do-teorema-de-erro-retroati.md]] e não move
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
  - FMA/contração (lido por subagente em 2026-12-08, página `ecmascript-language-expressions.html`):
    §13.7.1, §13.8.2.1, §13.15.2, §13.15.3 e §13.15.4 `[LIDO — completas]`. `s -= a * b` avalia o lado direito
    até um valor ("Let rightValue be ? GetValue(rightRef)", §13.15.4) e só depois aplica Number::subtract
    ("Return operation(leftNumber, rightNumber)", §13.15.3). Nenhum texto lido permite fundir, contrair ou usar
    precisão estendida; a busca por essas palavras não cobriu a página inteira (o subagente não leu §13.1 a §13.2.6).
  - Então a norma pede exatamente o modelo da §1. O que sobra é **(E)**: o motor (Node v26.7.0) cumpre a norma.
    Isso é hipótese de ambiente, como em toda prova computacional; os controles da §4 a conferem por amostra.

## 1. Modelo

u = 2^-53, μ = 2^-1075 (meio espaçamento subnormal). Para op ∈ {+, −, ×, /} com operandos e resultado finitos:
fl(x op y) = (x op y)(1 + δ) + η, |δ| ≤ u, |η| ≤ μ, δη = 0, e η = 0 para + e − (soma subnormal é exata).
fl(√x) = √x·(1 + σ), |σ| ≤ s, com s = u pela §21.3.2.33; a prova carrega s como parâmetro.
**(E)** o Node executa cada operação do código como uma operação binary64 separada.

## 2. Proposição

Seja Ã a matriz simétrica dada pelo triângulo inferior de A (o que a rotina lê), de ordem n, **com diagonal
finita**. Se `choleskyOk` devolve `true`, então, com X = (1−u)^{-n}(1−s)^{-2} e ε = X − 1,

  λ_min(Ã) ≥ −B, B = ε·X·(tr Ã + n²μX) + n·X·μ·(n + max_j l̂_jj).

**Corolário (o certificado).** Com d̂ = fl(t − 1) (todas as diagonais de Ã, pois M_ii = 1) e M̃ = (d̂+1)I − Ã
(simétrica, diagonal 1, 1 nas arestas; a diagonal de Ã é d̂, finita), vale ω(G[S]) ≤ λ_max(M̃) ≤ d̂ + 1 + B. Se d̂ + 1 + B < a + 1, o nó
certifica ω(G[S]) ≤ a, sem hipótese de definida positiva e sem Higham.

## 3. Prova

**(a) Completar ⇒ tudo finito.** Os pivôs d são ≤ a_jj (só se subtraem quadrados ≥ 0) e > 0, logo, com a_jj
finito, finitos e positivos (sem a diagonal finita a Proposição é falsa: `choleskyOk([+∞])` devolve `true`, achado
da T-324 em `hipotese-finito.js`; fora da diagonal ±∞ e NaN caem no argumento abaixo); as divisões são por l̂_jj finito > 0. Um ±∞ ou NaN em qualquer l̂_ik (k < i) entra em d_i como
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

## 4. A conta nos nós reais (2026-12-08)

**Fonte de todo número desta seção:** `node experimentos/cholesky-ieee-cota.js` (Node v26.7.0), saída em
`experimentos/arvore-c1000/cholesky-ieee-cota.saida.txt`, conferida em racional exato (BigInt).

- **Níveis.** Os nós theta de `rodada-alvo115.tsv` estão em dois níveis: a = 113, com 619 nós e maior |S| = 809;
  a = 112, com 47819 nós e maior |S| = 771. A cota B cresce com n, então o maior |S| do nível cobre todo o nível.
- **Folga contra cota**, com s = u:

| nível | L = a + 1 | d̂ = fl(−1 + t̂) | folga L − (d̂ + 1) | B | folga / B |
|---|---|---|---|---|---|
| a = 112 | 113 | 111.999887 | 1.130000e-4 | 7.410742e-9 | 1.5248e+4 |
| a = 113 | 114 | 112.999886 | 1.140000e-4 | 8.231095e-9 | 1.3850e+4 |

- **Folga para a raiz.** A conta continua valendo se `Math.sqrt` errar até s = 2^-31 relativo (k = 31 nos dois
  níveis), muito acima do 2^-53 que a norma exige.
- **Controles de (E).**
  - `Math.sqrt` arredondou certo em 200008 valores (expoente de −70 a 19, mais 8 bordas, semente 20261208): 0 fora.
  - `a·b − c` com a·b = 1 − 2^-54 deu 0 (separado) nas 5e6 chamadas, depois de o laço esquentar no compilador
    otimizador: 0 contrações.
- **Conferência cruzada.** A razão 1.3850e+4 do nível 113 fica perto do "≥ 1.387e+4" da T-320 (cota a priori
  do Higham). A diferença vem dos fatores a mais da prova própria (raiz e subnormal).

**Leitura.** Se a prova da §3 sobreviver à crítica, H1 sai de C-114. No lugar fica (E), a conformidade do Node à
ECMA-262, conferida por amostra. H2 e H3 seguem como estão.

## 5. O que falta

1. **Barra:** tarefa a partir de OP-1066. `agente-cientifico` confere a prova e o script, `revisor-critico` tenta
   refutar, `revisor-integrador` confere e emenda C-114 (de H1–H3 para (E), H2, H3) pelo rito da `FLUXO.md` §12.
