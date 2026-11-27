---
id: PROVA-T-306
tipo_documento: formal.prova
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# Prova — `ln A_n = sqrt(N) C(N)` para `N = 2n`, `theta = (1/2, 1/2)`

Autoria intelectual: Guilherme Farias Lima. Fontes (todas no bundle congelado): definicao de `A_n` no script
`06_central_binomial_factorization.py` (copia em `research/tarefas/T-144/outbox/codigo/`, funcao
`compute_central_binomial_factors`, `sha256 9d157ebe...`); definicao de `C(N)` em
`research/evidencias/brain/C-113/evidencia.md` linha 45; definicao em prosa de `A_n`, `B_n` em
`P-012/PROPOSTA.md`; linha 20 do lab `p007-lei-parabolica-r3/lab.md`.

## 1. Definicoes (lidas, nao escolhidas)

- **`A_n`** (script 06): `ln A_n := sum_{p primo, p <= sqrt(2n)} v_p(binom(2n,n)) ln p`, com `v_p` por
  `sum_{j>=1} (floor(2n/p^j) - 2 floor(n/p^j))` (comentario do proprio script).
- **`B_n`** (script 06): `ln B_n := sum_{sqrt(2n) < p <= 2n} v_p ln p`; logo `A_n B_n = binom(2n,n)` e `A_n`, `B_n`
  sao inteiros `A_n = prod_{p <= sqrt(2n)} p^{v_p}`, `B_n = prod_{p > sqrt(2n)} p^{v_p}`.
- **`C(N)`** (C-113): `C(N) := N^(-1/2) sum_{p <= sqrt(N), p primo} v_p(N!/(x_1! x_2!)) ln p` com `x_j = theta_j N`.
  Para `theta = (1/2, 1/2)`, `M = 2`, `N = 2n`, `x_1 = x_2 = n`.

## 2. Teorema (identidade definicional)

Para todo `n >= 1`, com `N = 2n`: `ln A_n = sqrt(N) C(N)`, exatamente (diferenca `0`, nao `o(1)`).

**Prova.** (i) `N!/(n! n!) = binom(2n, n)` (algebra). (ii) Para primo `p` e inteiro `m >= 0`, Legendre:
`v_p(m!) = sum_{j>=1} floor(m/p^j)`; logo `v_p(N!/(n!)^2) = sum_j (floor(2n/p^j) - 2 floor(n/p^j)) = v_p(binom(2n,n))`.
(iii) Os conjuntos de primos coincidem: `p <= sqrt(2n)` (script, `math.sqrt`) e `p <= sqrt(N)` (C-113) sao a mesma
condicao com `N = 2n`; a comparacao em ponto flutuante do script (`p <= math.sqrt(limit)`) so poderia diferir de
`p <= floor(sqrt N)` se `sqrt N` fosse inteiro mal arredondado; para `p` primo, `p^2 = 2n` exige `p = 2`, `n = 2`,
`sqrt 4 = 2` exato; fora disso `p <= sqrt N <=> p <= isqrt(N)` pois `p` e inteiro. (iv) Multiplicando (ii) por `ln p` e
somando sobre o mesmo conjunto: `ln A_n = sum_{p<=sqrt N} v_p(N!/(n!)^2) ln p = sqrt(N) C(N)`. QED.

## 3. Verificacao de ancoragem (nao e a prova)

`t306-medicao.js` confere em 11 escalas (`n = 1e3 ... 4e15`) que as rotas L (Legendre direto), F (fatoriais) e K
(Kummer, vai-uns) dao o mesmo `v_p` em **todo** `p <= isqrt(2n)` (0 divergencias), e em `n = 1..400` contra
`binom` exato em BigInt (linha `GT binom exato BigInt` de `tabelas/t306-medicao.saida.txt`: pares conferidos e falhas = 0). O que o ancoramento exercita: a equivalencia das tres
formulas de `v_p` e a coincidencia dos conjuntos; **nao** exercita nada alem do que o teorema afirma, e nao
valida o limite `C(N) -> C_inf`.

## 4. O que a prova nao diz

- Nao prova `C(N) -> 1,1048986`; essa e a afirmacao condicional de C-113 (Sander, Crelle 430, Teorema 3; `eta(1/2)` de
  Sarkozy 1985). A identidade acima so transfere a condicionalidade de C-113 a `ln A_n/sqrt(2n)`.
- A leitura literal de `B_n` como `prod_{sqrt(2n) < p <= 2n} p` (prosa de P-012) e **incompativel** com
  `A_n B_n = binom(2n,n)` e com `ln A_n ~ C sqrt(2n)` (`ln A'` negativo: -6128518.9400 em `n = 1e7`; ver `resultado.md` 5); a
  definicao do script e a unica coerente com o resto do dossie.
