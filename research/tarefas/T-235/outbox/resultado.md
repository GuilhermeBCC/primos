---
id: RES-T-235
tipo_documento: evidencia.resultado_experimento
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-235
criado_em: 2026-10-11
atualizado_em: 2026-10-11
---

# RES-T-235 — sucessor corrigido de `cornacchia` (m2_ec_fast.cpp)

## 1. Pre-registro (escrito antes de compilar qualquer coisa)

Bundle `bundle:4e0bfb74-a350-4cb0-a359-98ab3932a8f8`. Objeto: `cornacchia` (l.16-66) da copia
congelada de `m2_ec_fast.cpp` (sha256 `4a367ad3ab25...`). Hipotese de partida de Guilherme Farias
Lima via `OP-893` / `RC-T-229` A1.

Tres bracos no MESMO binario, MESMA faixa (`p = 1 mod 3`, `7 <= p <= 10^6`):

- `ORIG` — `cornacchia` verbatim (contagem "antes");
- `A` — leitura LITERAL dos dois consertos de `OP-893`: l.22 passa a buscar nao-residuo CUBICO, e o
  laco de candidatos passa a testar tambem `u = 2*bb`; todo o resto identico a `ORIG`;
- `S` — o sucessor entregue: Cornacchia padrao para `p = x^2 + 3y^2` (raiz `sqrt(-3) = 2w+1` com
  `w` raiz cubica primitiva da unidade, reducao euclidiana ate `b^2 < p`, teste `(p-b^2)/3 = y^2`),
  com conversao explicita `(x,y) -> (s,t)` e saida normalizada `s <= t`.

Ground truth `eisenstein_bf` (verbatim, l.68-78), que devolve o par com `s` minimo e `t >= s`.

**Hipotese H-S:** se a raiz `sqrt(-3)` vier de um nao-residuo cubico e a reducao parar no primeiro
resto `b < sqrt(p)`, entao `p - b^2 = 3y^2` em todo primo `p = 1 mod 3`, porque `Z[sqrt(-3)]` tem
numero de classes 1 para a forma `x^2+3y^2` e o teorema de Cornacchia garante que o primeiro resto
abaixo de `sqrt(p)` e o `x` da representacao.
- Predicao: `S` devolve `false` em 0 primos e diverge (par ordenado) de `eisenstein_bf` em 0.
- Sucesso: `false(S) <= 1%` dos primos da faixa (39231 segundo OP-893 [relato: OP-893]) e divergencias = 0 (criterio da tarefa).
- Morte (da tarefa, pre-registrado no front matter): `false(S) > 1%` ou divergencia >= 1.

**Hipotese H-A (diagnostica, de OP-893):** os dois consertos literais bastam (`false(A) = 0`).
Predicao contraria derivada AGORA, antes de medir: com `u = 2b, v = 2y`, os candidatos do laco
devolvem `s = (u-v)/2 = b-y` (exige `b >= y`), `s = (u+v)/2` (nao satisfaz a forma em geral) e
`s = |u-v|/2 = |b-y|, t = 2y` (so vale se `b >= y`). Quando `b < y` a representacao correta e
`(y-b, b+y)`, cujo `u = 2s+t = 3y-b` nenhum candidato gera. Predicao: `A` ainda falha nos primos
em que o `b` da reducao satisfaz `b < y`; contar esses casos. `A` nao e o entregavel; e teste de
OP-893.

Rigor pretendido: R2 (verificacao computacional exaustiva numa faixa finita, com ground truth
independente). Nao e prova para todo `p`.

Controles: ground truth no output (`pi(10^6) = 78498`, 39231 primos na faixa [relato: OP-893], contagem `ORIG`
reproduzindo `33553 / 13042 / 20511` de OP-893); toda saida `true` de qualquer braco e conferida
por `s^2+st+t^2 = p`; tentativa de refutacao de `S` fora da faixa (ate `10^7`).
