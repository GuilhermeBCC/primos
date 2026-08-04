# SpokeBitElevationFracV3 — otimização do laço de inicialização

**Algoritmo e pesquisa:** Guilherme Farias Lima.
**Agente:** implementou as variantes de sistema e o arnês de medição.
**Data:** 2026-08-03

---

## Protocolo de medição (`AGENTS.md` §20)

| item | valor |
|---|---|
| compilador | gcc 15.2.0 (MinGW-W64 x86_64-ucrt-posix-seh) |
| flags | `-O3 -march=native -fopenmp` — **idênticas** em todas as variantes |
| threads | 12 (`omp_get_max_threads`) |
| fonte | `spokebit_bench.c` — todas as variantes no **mesmo arquivo**, atrás de `#ifdef` |
| método | rodadas **A/B interleaved**, mínimo por variante ao longo das rodadas |
| ground truth | `π(10⁹)`, `π(10¹⁰)`, `π(10¹¹)`, `π(10¹²)` tabelados, verificados em **toda** execução |

> **Por que mínimo-de-interleaved e não média de blocos.** A primeira medição usou
> blocos (5 reps de A, depois 5 de B) e produziu resultados **incoerentes**: o mesmo
> binário `base` deu 8,84 s numa rodada e 11,06 s na seguinte em `N=10¹¹`, e uma
> variante apareceu mais lenta que o baseline em uma escala e mais rápida em outra.
> A máquina tem carga variável; o ruído era maior que o efeito. Interleaving + mínimo
> é robusto porque interferência externa **só adiciona** tempo.

---

## Resultado

| `N` | base | `-DOPT_DIV` | `-DOPT_DIV2` (packed) |
|---:|---:|---:|---:|
| 10⁹ | 1,000× | 1,619× | **1,714×** |
| 10¹⁰ | 1,000× | 1,276× | **1,295×** |
| 10¹¹ | 1,000× | 1,127× | **1,152×** |
| 10¹² | 1,000× | 0,933× | **1,039×** |

Todas as variantes batem `π(x)` tabelado em todas as escalas.

---

## O que funcionou

**Barrett no laço de init.** O laço roda `φ(BASE) × π(√N)` vezes com duas divisões
de 64 bits por par `(spoke, primo)`. Substituídas por multiplicação+shift com
`M = ⌊2⁶⁴/P⌋` precomputado. Mais o atalho `S % P = S` quando `P > BASE` (sempre
verdadeiro pois `S < BASE`), que dispensa uma das divisões para 46–75% dos primos
conforme a escala.

**Layout empacotado (`OPT_DIV2`).** `{M, d, inv}` num único stream de 16 B/primo,
substituindo três arrays separados (`intrusos` + `inv_map` + `fd` = 32 B em 3
streams). Essa é a diferença entre `0,933×` e `1,039×` em 10¹².

---

## O que NÃO funcionou — quatro mudanças propostas que não pagaram nada

`-DOPT_SYS` mede **0,987×** em 10⁹ e **1,010×** em 10¹⁰ — dentro do ruído, sem
ganho. As quatro juntas são inócuas:

| item | por quê não pagou |
|---|---|
| `memset` no lugar do laço de zerar | gcc `-O3` já vetoriza o laço manual |
| `WINDOW_SIZE` 128 → 16 | testado isoladamente (`-DWINDOW_SIZE=128`): diferença nula |
| `schedule(dynamic,32)` | 92.160 spokes de custo homogêneo; o scheduler não era gargalo |
| verificação de limite do pool | correta e gratuita, mas não é otimização |

**Manter apenas a verificação do pool** — o código original escreve em heap com
`pool_ptr++` sem checagem. Custo imensurável, e transforma corrupção silenciosa em
falha visível. As outras três podem ser descartadas.

---

## A previsão do modelo estava certa na forma, errada na magnitude

O modelo previa que o custo de init (que escala com `√N`) domina em `N` pequeno e
some em `N` grande — daí o ganho decrescer monotonicamente. **Isso se confirmou
exatamente:** 1,71× → 1,30× → 1,15× → 1,04×.

Mas o modelo previa **17% de ganho em 5×10¹²**, e a tendência medida aponta para
**~2–4%**. A divisão de 64 bits em CPU moderna custa menos que os ~25 ciclos
assumidos, e o laço tem paralelismo de instrução suficiente para escondê-la em
parte. A estrutura da previsão valeu; o número não.

---

## Consequência para a alegação do `O-01`

O README do objetivo diz que o algoritmo *"supera a referência ouro em escalas
massivas (2T e 5T)"*. A medição explica **por quê**: não é vantagem em escala
grande — é **desvantagem em escala pequena** que amortiza. Em `N = 10⁹` o
algoritmo pagava 40% do tempo em inicialização.

Com o Barrett, essa desvantagem cai bastante — mas **o ganho é justamente onde a
alegação não está**. Em 2T/5T a otimização rende pouco. Quem quiser melhorar o
regime das escalas massivas precisa atacar a marcação e os cache misses do bucket
sieve, não o init.

---

## Próximos alvos (não implementados)

1. **Pré-crivo de `{19,23,29,31}`** — 10,1% de todas as marcações, substituíveis por
   cópia rotacionada de um padrão de 49 KB. É a "Descoberta 5" do
   `spoke_bit_original.md`, adaptada à `BASE=510510`.
2. **`BASE` como parâmetro.** Init escala **linearmente** com `BASE`; a densidade de
   candidatos quase não melhora (18,05% com 510510 vs 19,18% com 30030). Em
   `N ≤ 10¹²`, `BASE=30030` pode vencer. `BASE=9699690` quase certamente perde
   (19× o init por 5% menos candidatos).
3. **Cache miss no bucket sieve** — é o que sobra em escala massiva, e é onde a
   alegação do `O-01` de fato vive.

---

## Procedência (§43)

⚠️ O arquivo `brain/codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/SpokeBitElevationFracV3.c`
tem no cabeçalho *"SpokeBit V8 — Harmonic Bucket Sieve (Sliding Window BETA 2)"* e a
função é `run_v8_bucket_sliding`. **Nome do artefato e conteúdo discordam.** Além
disso, a figura de `0,71×` do primesieve é atribuída no README a
`v11_fusion_cayley.c`, que é **outro arquivo** — a "prova de código" citada para o
V3 não é a que produziu o número. E o `main` original faz uma única execução
cronometrada, não o "best-of-5" declarado.

Nada disso invalida o algoritmo. São correções de rotulagem, e o §43 pede que sejam
registradas em vez de silenciadas.

---

## Reprodução

```bash
cd obsidian/engenharia/spokebit
gcc -O3 -march=native -fopenmp            -o base.exe    spokebit_bench.c -lm
gcc -O3 -march=native -fopenmp -DOPT_DIV  -o sodiv.exe   spokebit_bench.c -lm
gcc -O3 -march=native -fopenmp -DOPT_DIV2 -o divpack.exe spokebit_bench.c -lm
./iso.sh 10000000000 10 base sodiv divpack
```
