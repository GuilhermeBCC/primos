---
title: Resumo O-01 — Geração de Primos (leitura para Fable 5)
status: R0 — resumo de leitura, não é claim
risco_bloqueio: mínimo (algoritmia pura)
fonte_verdade: brain/REGISTRY.md, brain/objetivos/obj_1_geracao_primos/README.md
---

# Resumo O-01 — Geração Determinística de Primos

> Leitura fria para o modelo Fable 5. Autocontido: não precisa de outros arquivos.
> Conteúdo 100% algorítmico (crivos e benchmarks). Sem criptografia, sem ataque, sem chaves.

## 1. Em uma frase

Gerar **todos os primos até X** de forma eficiente usando a estrutura da **roda primorial**
(um crivo baseado em resíduos coprimos), competindo com o estado da arte (`primesieve`) **sem
copiar as técnicas dele**.

## 2. Glossário (vocabulário do projeto)

| Termo | O que significa |
|-------|-----------------|
| **Roda primorial** (*wheel*) | Padrão de repetição módulo $P\# = 2·3·5·7…$ (o "primorial"). Ex.: roda 30030 = 2·3·5·7·11·13. Só posições coprimas ao primorial podem ser primos. |
| **Spoke** | Uma classe de resíduo coprima dentro da roda (um "raio" da roda). |
| **Fita binária** (*bit tape*) | Vetor de bits onde bit 1 = primo, bit 0 = composto. É o objeto central do projeto. `popcount(fita) = π(x)` (contagem de primos). |
| **SpokeBit / WaveBit** | Famílias de crivos autorais que processam a fita por spoke. |
| **Cayley fusion** | Técnica de fundir passos do crivo usando a tabela de multiplicação do grupo $(\mathbb Z/P\#)^\times$ ("avalanche Cayley"). |
| **Tile AND / Scatter** | Duas fases do crivo: `Tile AND` (máscaras fixas para primos pequenos, $p\le 50$) e `Scatter` (marcação esparsa para primos grandes). |

## 3. Estado atual: 🟡 resultado de bancada forte (sem claim formal de performance)

O motor autoral **vence o `primesieve` em escalas de 2 a 5 trilhões** na bancada local, e perde
acima de 10T (onde o gargalo passa a ser o barramento de memória RAM/L3 — território do primesieve).

> ⚠️ **Nuance de status (REGISTRY vence):** o `REGISTRY.md` registra O-01 como
> "🟡 ATIVA — claims formais de representação, **sem claim de performance**". A vitória de
> benchmark abaixo é resultado R0/R1 de bancada, ainda sem protocolo reprodutível registrado
> (máquina, versão e comando exato do primesieve, checksum π(5×10¹²)). Não tratar como claim.

### Benchmark 5T (5×10¹²), best-of-5, 12 threads, `-O3 -march=native -mavx2 -fopenmp`

| Algoritmo | Melhor tempo | vs Primesieve |
|-----------|:------------:|:-------------:|
| 🥇 WaveBitCayleyFusion | **191.5 s** | **0.72×** (mais rápido) |
| SpokeBitElevationFrac (monolítico) | 198.0 s | 0.74× |
| SpokeBitElevationFracV3 (janela) | 252.8 s | 0.95× |
| Primesieve (referência) | 267.1 s | 1.00× |

*(Razões recalculadas: 191.480/267.124 = 0.717; 198.009/267.124 = 0.741; 252.833/267.124 = 0.947.
Os valores anteriores — 0.71/0.76/0.94 — estavam inconsistentes entre si; "0.76×" era erro aritmético.)*

### Em 10T, o primesieve retoma a liderança
Acima de ~10T a movimentação de matrizes colossais em memória penaliza os motores autorais;
o primesieve escala melhor. **Crossover:** a roda gigante 510510 supera a roda 30030 acima de ~12T.
Motor híbrido recomendado: roda 30030 para ≤12T, roda 510510 para ≥15T
(**faixa 12–15T sem recomendação definida — decidir empiricamente**).

> ⚠️ **Caveat do mecanismo:** a densidade de candidatos cai pouco de 30030 para 510510
> (φ/W: 19.18% → 18.05%, ~6% menos candidatos) enquanto as tabelas crescem ~17×. Se o gargalo
> >10T é largura de banda DRAM, esse ganho marginal não explica sozinho o crossover — confirmar
> com contadores de hardware (LLC misses, banda DRAM) antes de investir na roda gigante.

## 4. O que funcionou vs. o que não funcionou

**Funcionou (manter):** roda P₄(210) em vez de P₆(30030) para o caso base (curva em U, 2×+);
unroll 8× do laço quente (+21.7%); OpenMP `schedule(dynamic,1)` (6.14× em 12 threads);
Tile AND para $p\le50$; Scatter 8-hits para $p>50$ (domina 77% do tempo); avalanche Cayley (V11).

**Não funcionou (não repetir):** chamada indireta no scatter (+70% mais lento); prefetch (neutro
ou pior); **trocar para módulo 30 → isso é literalmente clonar o primesieve** (proibido pelo projeto).

## 5. Resultados formais R3 (Atkin/CRT) — citação de rastreio

Claims **C-068 a C-071** (formais, validados) sobre a projeção `qpair64`
(paridade de $x^2 \bmod 64$ e $y^2 \bmod 64$) e o `lane_mask` das formas quadráticas de Atkin:

- **C-068:** `qpair64` dobra linearmente (exatamente) para o `lane_mask` (mismatches = 0).
- **C-069 — resultado NEGATIVO (obstrução):** em $x = x_0 + kL$, as formas 2/3 **não comprimem**
  por família de $k$ em bandas $B < 3L^2$ (provado + validado em $L = 960, 6720$). Qualquer
  proposta de máscara periódica precisa contornar esta obstrução — não ignorá-la.
- **C-070:** a transformação `qpair64 → lane_mask` restrita a resíduos quadráticos tem
  **posto 65** (formas 2+3) e **79** (formas 1+2+3) sobre $\mathbb{F}_2$.
- **C-071:** com as regras base-12 reais do Atkin, as formas 2+3 observadas caem num subespaço
  de **posto 32** ($n\equiv 3 \bmod 4$), verificado em $10^5$–$10^7$.
  *(Nota: "32" é o posto da transformação observada, não contagem de resíduos — há apenas
  16 resíduos $\equiv 3 \pmod 4$ em mod 64; ver o script de validação para a definição de "lane".)*

## 6. O que está em aberto (onde o Fable pode pensar)

- **OP-017:** transformar `qpair64` numa **máscara periódica em cache** para gerar as formas de
  Atkin batendo o crossover de 12T. Métrica atual: `storage_ratio = 0.391` em $10^7$
  (compactação das 32 lanes), mas o custo por candidato ainda é ~1 operação por candidato
  enumerado — sem ganho de trabalho ainda.
  - ⚠️ **Correção de métrica:** a formulação anterior pedia `checks/hits < 1.0`, o que é
    **impossível por definição** (todo hit é contado entre os checks, logo checks/hits ≥ 1;
    o valor 1.0 significa filtro já perfeito — zero checks desperdiçados). O problema real
    não é a taxa de acerto, é o **volume total de trabalho e o armazenamento**: nos testes de
    chunk do LOG, `agenda_input_ratio_over_events ≈ 0.98` (quase nenhum ganho) e
    `storage_ratio_over_events ≈ 2.4` (armazenamento pior que o baseline).
  - **Pergunta bem-posta para o Fable:** existe uma geração do `lane_mask` por **operações de
    palavra** (XOR/AND de máscaras periódicas pré-computadas, período candidato
    $L \in \{960, 6720\}$, já usados em C-069) com custo sub-linear nos candidatos — i.e.
    `word_ops_ratio_over_events < 1` **e** `storage_ratio_over_events < 1` — que contorne a
    obstrução C-069 (sem compressão por família de $k$ em bandas $B < 3L^2$) e mantenha
    $\pi(10^8) = 5\,761\,455$?

## 7. Conexões (contexto, não obrigatório)

- A **fita binária** também codifica o Teorema dos Números Primos, Mertens e a constante $\gamma$
  (ligação com o Objetivo 5, física dos primos).
- O bitmap CRT alimenta o teste de primalidade O(1) do Objetivo 2.

## 8. Verificação de corretude (ground truth — sempre checar primeiro)

Qualquer programa de crivo deve reproduzir estes valores tabelados antes de reportar tempo:

```
π(10⁶)  = 78498
π(10⁷)  = 664579
π(10⁸)  = 5761455
π(10⁹)  = 50847534
π(10¹⁰) = 455052511
π(10¹¹) = 4118054813
π(10¹²) = 37607912018
```

Se qualquer um falhar, o resultado do programa é inválido. **Corretude vem antes de performance.**

> Para benchmarks em escala de trilhões (2T–10T), registrar também o **checksum π(X) da própria
> corrida** e cruzá-lo entre os motores (autoral vs primesieve) — dois motores independentes
> concordando no count é o ground truth prático acima de 10¹². Registrar ainda: máquina (CPU,
> RAM, canais de memória), versão do primesieve e **comando exato** (contagem pura vs
> materialização da fita — comparar modos diferentes invalida o benchmark).
