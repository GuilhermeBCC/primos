---
id: RES-T-295
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-295
ator: cientista-t295
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# RES-T-295 — enumeração da classificação em tipos I e II da decomposição de Vaughan de RES-T-292 §4.1

**Estado de execução: `falhou`.** Rigor: **R2** (identidade conferida em aritmética exata; classificação por enumeração; cota por álgebra de expoentes em frações exatas). `falhou` é estado de **execução**: o critério de morte pré-registrado, lido literalmente, **disparou**. Não é refutação de H1\*, não é claim e não promove nada. O que o disparo significa, e o que ele não significa, está em §4.

**Esta entrega não aplica nada.** Não toquei em dossiê, `fontes-externas/`, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`; sem `git commit`. As notas saem prontas em `propostas.md`. Autoria: a hipótese, a forma candidata e a linha de pesquisa são de **Guilherme Farias Lima**. A identidade usada é de **R. C. Vaughan** (1977/1980); a Proposição 4.1 e a Lema 2.2 de Liu–Wu–Yang levam o crédito dos autores. Ordem direta do dono em chat (2026-11-23): "Sim, rodar T-295"; ela manda executar e não dispensa o critério.

## 1. Veredito

1. **O que `RES-T-292` §4.1 diz** `[LIDO — §4.1 inteira, no bundle congelado, sha256 80e6a433…]`: **não** afirma que todo termo de tipo I tem `m ≤ D^(1/3)`. Faz a divisão que o enunciado de cuidado descreve: `A₁` (`b ≤ D^(1/3)`, `k ∼ D/b ≥ D^(2/3)`) é tipo I; `A₂ = −Σ_{r≤D^(2/3)} c(r) Σ ψ(x/(rk))` com `r = bc` fica **tipo I para `r ≤ D^(1/3)`** e **tipo II para `D^(1/3) < r ≤ D^(2/3)`** (`k ∼ N = D/M ∈ [D^(1/3), D^(2/3))`); `A₃` é tipo II com `b` e `e` em `(D^(1/3), 2,001·D^(2/3)]`. Ou seja, `ab = r` vai até `D^(2/3)` e o pedaço `r > D^(1/3)` é deslocado para o tipo II. O texto fecha com "A classificação é **leitura minha, sem comando**".
2. **Discrepância tarefa × `RES-T-292`.** A tarefa diz tipo II com `m, n ∈ [D^(1/3)/2, 2D^(2/3)]`. Essa faixa é a de `RES-T-292` §4.3 (`D^(1/3)/2 ≤ M ≤ N ≤ 2D^(2/3)`), que descreve **rótulos de blocos diádicos**, enquanto §4.1 escreve a faixa dos **elementos** com `2,001`: `(D^(1/3), 2,001·D^(2/3)]`. Os dois extremos diferem na constante: `1/2` contra `1` embaixo (a faixa da tarefa é mais larga) e `2` contra `2,001` em cima (a faixa da tarefa é mais estreita nos elementos).
3. **Enumeração.** Em `8561421` valores de `n`, para `1315` valores de `D` (até `D = 238329`), a identidade de Vaughan é reproduzida **exatamente** (`0` falhas em vetores inteiros de coeficientes de `log p`) e em ponto flutuante com erro máximo `3,553e−14 ≤ 1e−12`; o `vaughan-identidade.js` de `T-292` é reproduzido nos cinco `U = V` com diferença `≤ 2,79e−18` contra o que ele imprimiu. **Pares ativos fora das duas faixas da tarefa: `83`** (`55` em `A₂`, `28` em `A₃`); contando pares sem exigir coeficiente não nulo, `106` no total. **Fora da faixa textual de §4.1 (a de `2,001`): `0`.**
4. **Critério de morte: disparou** (cláusula 1, lida literalmente, declarada no manifesto **antes** de rodar). **Causa única e medida:** os `106` pares estão todos em `D = c³ − 1` (`c = 13…32` e `c` par até `62`), com elemento menor `= c` e elemento maior em `(2D^(2/3), 2,001·D^(2/3)]`, e `n ∈ (2D, 2,001D]`; com `n ≤ 2D` há **zero**. Ou seja, o desvio é de **redação da tarefa** (constante `2` contra `2,001`), não um termo que `RES-T-292` classifique errado.
5. **A cadeia fecha**, no sentido que a tarefa importa: as cotas de `RES-T-292` §§4.2–4.3 dependem das faixas só pelos expoentes `1/3` e `2/3`; a constante `2` ou `2,001` não entra em expoente. Em frações exatas, `max_{d∈[3/7,1/2]}` de todos os termos `= 11/24` e o cruzamento do tipo I com o trivial fica em `d = 3/7` (`expoentes-cadeia.js`: todas as conferências `OK`). **E a divisão de §4.1 é necessária:** tratar `A₂` com `r` até `D^(2/3)` como tipo I deixa o topo (`d = 1/2`) em `1/2 > 11/24`, e a cadeia não fecha.

## 2. Pré-registro e leitura do critério (gravados antes da primeira execução)

Gravados em `research/tarefas/T-295/manifesto-montagem.md` (congelado; sha256 do contrato em `bundle/`) e no cabeçalho de `codigo/vaughan-faixas.js`.

- **Critério de morte (`tarefa.md`, literal):** *abandona se algum termo da enumeração cair fora das duas faixas (então a classificação por leitura está errada e a cadeia perde um passo), ou se a enumeração não reproduzir a identidade de `vaughan-identidade.js` com erro máximo `≤ 1e-12`.*
- **Leitura declarada antes de rodar.** "As duas faixas" são **(I)** `m ≤ D^(1/3)` e **(II)** `m` e `n` em `[D^(1/3)/2, 2D^(2/3)]`, literalmente como `tarefa.md`. "Termo" é um **par ativo** `(m, k)`: `A₁`: `(b, n/b)`, `b ≤ D^(1/3)`, `μ(b) ≠ 0`; `A₂`: `(r, n/r)`, `r = bc`, `b ≤ D^(1/3)`, `c ≤ D^(1/3)` potência de primo, `μ(b) ≠ 0`; `A₃`: `(b, n/b)`, `b > D^(1/3)`, `n/b > D^(1/3)`, `μ(b) ≠ 0` e `β(n/b) ≠ 0`. `m` é a primeira coordenada (`b` em `A₁`, `r` em `A₂`); o tipo II é simétrico. Um par ativo que não caia em nenhuma das duas faixas dispara o critério, **ainda que `RES-T-292` o trate com cota própria**; nesse caso descrevem-se as duas coisas (§4).
- **Intervalo de `n`:** `(D, ⌊2,001·D⌋]`, o de §4.1 (`A ≥ D`, `B ≤ 2,001D`). A tarefa não o fixa; adotei o do objeto conferido, **antes** de rodar. A variante `n ≤ 2D` entra como **medida informativa**, não como segunda leitura do critério.
- **Aritmética exata.** Todas as comparações de faixa são em inteiros/`BigInt`: `x ≤ D^(1/3) ⇔ x³ ≤ D`; `x ≥ D^(1/3)/2 ⇔ 8x³ ≥ D`; `x ≤ 2D^(2/3) ⇔ x³ ≤ 8D²`; `x ≤ 2,001D^(2/3) ⇔ 10⁹x³ ≤ 2001³D²`. `U = V = D^(1/3)` real, não arredondado.

## 3. Medição

**Comandos** (de `research/tarefas/T-295/outbox/`; Node `v26.7.0`; ambos devolvem saída em `tabelas/`):

```
node codigo/vaughan-faixas.js completo > tabelas/vaughan-faixas.saida.txt   # exit 3 = critério disparou; ~42 s de parede
node codigo/expoentes-cadeia.js        > tabelas/expoentes-cadeia.saida.txt  # exit 0
```

`vaughan-faixas.js` chama o `vaughan-identidade.js` de `T-292` (cópia do bundle, `sha256 fa462ee7…`) e compara. Tempo de parede é informativo, de uma sessão só, sem estado de máquina medido: **não** é base de custo (`agente-cientifico.md` §5).

### 3.1 Ground truth (no output)

`π(10⁴) = 1229` e `π(10⁵) = 9592`, ambos conferem no output (`OK`). **O que isso exercita:** o crivo (`spf`) que gera `μ`, `Λ` e as fatorações; **não** exercita a classificação em faixas, que é aritmética de cortes (conferida abaixo por controle de fronteira), nem a identidade (conferida em §3.2).

### 3.2 Identidade de Vaughan (parte A do script)

`U = V ∈ {3, 5, 10, 20, 30}`, `n ∈ (V, 40000]`: `0` falhas em vetores exatos; erro máximo em ponto flutuante `1,599e−14` (`U = 3`), `1,066e−14`, `1,332e−14`, `1,421e−14`, `1,332e−14`; o original imprimiu os mesmos valores, `|dif| ≤ 2,79e−18`. Na parte B (`D` real): `8561421` valores de `n`, `0` falhas exatas; erro de ponto flutuante `3,553e−14` em `171228` valores amostrados (um em cada 50) com avaliação independente da definição. **Limiar `1e−12`: atendido** (margem de duas ordens).

**Controle de sensibilidade (exercita o que a ancoragem não exercita).** A conferência exata não depende de `Λ` ser lido de tabela: `Λ(n)`, `A₁`, `A₂`, `A₃` são vetores de inteiros em `log p`, e a igualdade `A₁ + A₂ + A₃ = Λ` é por componente. Uma perturbação que troque `+A₃` por `−A₃` quebra a igualdade em `n` com `β(e) ≠ 0` (é o que `T-292` mediu para `s = −1`); não repeti esse contraste, só o sinal `+`.

### 3.3 Enumeração (parte B)

**Denominador.** `1315` valores de `D`: todos de `27` a `1200`; `D = t³+δ` e `D = 8t³+δ`, `δ ∈ {−1, 0, 1}`, `t = 3…31` (`D` até `238329`); `30` valores aleatórios `≤ 100000` (semente `20261123`, gerador congruencial no código). `n ∈ (D, ⌊2,001D⌋]`. Não é varredura de todo `D`: é grade com fronteira de cubos e semente fixa.

| família | pares (ativos) | tipo I | tipo II (faixa da tarefa) | fora (ativos) | fora da faixa de §4.1 (`2,001`) |
|---|---:|---:|---:|---:|---:|
| `A₁` | 28089528 | 28089528 | 0 | 0 | 0 |
| `A₂` | 40433316 | 27744109 | 12689152 | 55 | 0 |
| `A₃` | 12118725 (de 21169147 pares sem exigir `β ≠ 0`) | 0 | 21169096 | 28 | 0 |

(Fonte: `tabelas/vaughan-faixas.saida.txt`, linhas `A1:`, `A2:`, `A3:`; contagens de pares, não densidades. `A₂`: `I + II + fora = 27744109 + 12689152 + 55 = 40433316` ✓. `A₃`: `II + fora = 21169096 + 51 = 21169147`; `51` fora sem exigir coeficiente, `28` com.) Os pares de `A₃` com `β = 0` não aparecem no critério (não são termos da soma), mas a conta sem esse filtro é a mesma classificação.

**Subdivisão de `A₂`.** `r ≤ D^(1/3)`: `27744109` (tipo I); `r > D^(1/3)`: `12689207`, dos quais `12689152` em tipo II e `55` fora; **`r > D^(2/3)`: zero** (`r ≤ ⌊D^(1/3)⌋²` por construção). O quociente máximo `r/D^(2/3)` observado é `1.0000000000000004` (arredondamento de ponto flutuante, `r = ⌊D^(1/3)⌋² ≤ D^(2/3)`); `k_min/D^(1/3) = 1,0164866…`; `k_max/D^(2/3) = 62,03` (é o lado do tipo I: `r` pequeno, `k` grande, irrelevante para a faixa II).

**Extremos de `A₃`:** `min(b, e)/D^(1/3) ≥ 1,0000014`; `max(b, e)/D^(2/3) ≤ 2,0009589`.

**Os pares fora** (`tabelas/vaughan-faixas-fora.csv`, 106 linhas; `55 + 28` ativos e `23` com `β = 0`):

- **Todos** têm `D = c³ − 1`, com `c = 13, 14, …, 32, 34, 36, …, 62` (35 valores; verificado por um laço de `node -e` sobre o CSV: `106` de `106` com `D+1` cubo perfeito, elemento menor `= c`, elemento maior `> 2D^(2/3)`, `n ≤ ⌊2,001D⌋` e `n > 2D`); **todo** `D = c³−1` testado com `c ≥ 13` aparece, e **nenhum outro** `D` aparece. (`c ≥ 13` porque `2D + 2 ≤ 2,001D` exige `D ≥ 2000`.)
- Exemplo mínimo: `D = 2196 = 13³ − 1`, `n = 4394 = 2·13³`, `A₃`, `(b, e) = (13, 338)`: `13 > D^(1/3) = 12,99…` e `338 > 2D^(2/3) = 337,8…`, mas `338 ≤ 2,001D^(2/3) = 338,2…`.
- Quociente máximo `max(m,k)/(2D^(2/3)) = 1,000482` (a faixa de §4.1 admite `1,0005`). Lado baixo: `0` pares fora (`min < D^(1/3)/2` nunca ocorre).
- **Com `n ≤ 2D`, fora = 0** (campos `n_le_2D_ativos` e `n_le_2D_todos` no output).

**Argumento (leitura, não medição) que explica o padrão.** Um par com `m > D^(1/3)` e `k > 2D^(2/3)` tem `n = mk > 2D`; logo todo par fora da faixa da tarefa por **cima** exige `n > 2D`, e com `n ≤ 2,001D` o elemento menor fica em `(D^(1/3), 1,0005·D^(1/3))`. A enumeração confirma o que o argumento prevê, sem exceção em `106` casos; o argumento **não** foi demonstrado como equivalência (o "se e somente se" é da amostra).

## 4. O que o disparo significa e o que não significa

**O que o critério literal diz.** `83` pares ativos caem fora de `[D^(1/3)/2, 2D^(2/3)]` e de `m ≤ D^(1/3)`. Pela letra da tarefa, o critério **dispara** e o estado é `falhou`. Não reinterpretei a faixa depois de ver o resultado.

**O que a classificação de `RES-T-292` §4.1 faz de fato.** Ela usa a faixa de `2,001` e essa **não** é violada: `0` pares ativos fora (nem `A₁`, nem `A₂`, nem `A₃`), `0` com `r > D^(2/3)`, `0` com elemento `≤ D^(1/3)` no tipo II. A enumeração **confirma por comando a classificação que §4.1 afirma**. O que falhou é a **transcrição da tarefa**, que juntou a faixa de blocos diádicos de §4.3 (`2D^(2/3)`) com os elementos de §4.1 (`2,001D^(2/3)`). Por isso o disparo é **de redação da tarefa**, não de cadeia quebrada. As duas coisas estão registradas; nenhuma esconde a outra.

**Cadeia.** (`expoentes-cadeia.js`, frações exatas.) (a) Com a faixa de `2,001`, expoentes inalterados: tipo I `(3+2d)/9`, tipo II `(2+7d)/12`, secundários `5d/6` e `3d/4` (`≤` principal para `d ≤ 2/3`), resto `3/7`; máximo em `d ∈ [3/7, 1/2]` (grade de `105` pontos, com `3/7`, `6/13`, `47/100`, `1/2`): `11/24`; tipo II em `d = 1/2`: `11/24`; cruzamento do tipo I com o trivial: `3/7` (`3/7 = (3+6/7)/9`). **`11/24` e `3/7` continuam valendo.** (b) **Controle:** tratar `A₂` com `r ∈ (D^(1/3), D^(2/3)]` como tipo I com `m ≤ D^(2/3)` (a leitura "clássica" sem o deslocamento de §4.1) dá, em `d = 1/2`, o mínimo entre o trivial (`1/2`) e `D^(1/6)x^(1/2)` (`7/12`): **`1/2 > 11/24`**, sem `o(√x)`. Logo o deslocamento para o tipo II é **necessário**, e é exatamente o que a enumeração mostra ocupar a faixa II. (c) A divisão alternativa `U = V = D^(1/6)`: só a álgebra dos termos secundários foi feita (`11d/12 ≤ (2+7d)/12` e `≤ 11/24`, igualdade em `d = 1/2`); **não** foram refeitos `K*` e `Λ₀` de §4.3 (b)–(f) com `M` pequeno, então **não** afirmo que essa divisão fecha. O que fecha é a divisão de §4.1.

## 5. Anomalias (§7 do papel)

- **Esperado:** zero pares fora (a tarefa pressupunha). **Observado:** `83` ativos, todos em `n ∈ (2D, 2,001D]`, `D = c³−1`. **Por que é estranho:** `c³−1` aparece também em `D` aleatório? Não: nos `30` aleatórios `≤ 10⁵` nenhum `D = c³−1` foi sorteado (a grade de fronteira é o que os encontra). **Teste que distingue bug de fenômeno:** com `n ≤ 2D` o mesmo código devolve zero (campo `n_le_2D_*`), e a faixa de `2,001` devolve zero; um bug de corte de faixa não se comportaria assim. Fenômeno, não bug.
- **Conferência de borda dos cortes:** `D` com `t³ ± 1` e `8t³ ± 1` entram para exercitar `x³ ≤ D`, `8x³ ≥ D` nos dois lados; nenhum par fora em `8t³ ± 1`, e todos em `c³ − 1`, `c ≥ 13` (condição `D ≥ 2000`).

## 6. Limites e o que não foi feito

- **Não** é prova da classificação para todo `D`: é enumeração em `1315` valores de `D` e em `n ≤ 2,001D`. O argumento de §3.3 cobre a faixa superior; a inferior (`m > D^(1/3)` ⇒ `m ≥ D^(1/3)/2`) é trivial no sentido de que é uma desigualdade, e a enumeração a confirma (`0` fora por baixo).
- A identidade conferida é a de `vaughan-identidade.js` com `U = V` e sinal `+` em `A₃`. A comparação com a forma clássica `Λ·1_{≤U} + μ_{≤V}*log − μ_{≤V}*Λ_{≤U}*1 + μ_{>V}*Λ_{>U}*1` **não** foi feita por comando; reporto só que a decomposição de `A₂` por `r = bc ≤ UV = D^(2/3)` bate com o termo `μ_{≤V}*Λ_{≤U}*1` (`r_gt_Uc2 = 0`, `r ≤ ⌊D^(1/3)⌋²`).
- **Não** conferi se as somas de `RES-T-292` §4.2–§4.3 valem com **cada** faixa; isso é `T-293` e `T-294` (já fechados). Aqui só a classificação.
- `H1*` continua **hipótese**; o que sobra (`A.6` de Graham–Kolesnik, Ma–Wu, LWY publicado, terceiro leitor) segue em `OP-985`.
- Faixa de `β(e) ≠ 0` em `A₃`: contei `β` como existência de potência de primo `> V` dividindo `e`; os `23` fora com `β = 0` são só informativos.

## 7. Transferência (§8 do papel)

**Sim.** Estrutura abstrata: *classificar por enumeração exata em inteiros os pares de uma decomposição bilinear (identidade de Vaughan, Heath-Brown, Linnik) nas faixas em que se aplica a cota de tipo I e de tipo II, e dar nome ao que cai na fronteira.* Frentes candidatas: qualquer lab que cite uma decomposição em tipos I/II com faixas fixadas por leitura. Custo real: baixo (`~42 s` aqui). Risco de falsa analogia: faixa de **blocos diádicos** contra faixa de **elementos** muda a constante (`2` contra `2,001`); a enumeração só decide a faixa que foi escrita.

## 8. Arquivos

- `outbox/codigo/vaughan-faixas.js` (`sha256` LF `f59294d7…`), `outbox/codigo/expoentes-cadeia.js` (`30a9f014…`)
- `outbox/tabelas/vaughan-faixas.saida.txt`, `vaughan-faixas.stderr.txt` (`exit=3` = critério disparou), `vaughan-faixas-por-D.csv` (1315 linhas), `vaughan-faixas-fora.csv` (106 linhas), `expoentes-cadeia.saida.txt`
- `outbox/propostas.md`
