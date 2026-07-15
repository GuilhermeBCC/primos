# STATUS DA PESQUISA — Ponto de entrada

> Atualizado em: 2026-04-11

---

## Contexto do Projeto

Primos UI é um laboratório visual interativo para explorar a estrutura dos números primos.
O projeto combina um frontend de visualização (Tabelas 1-4, gráficos) com scripts de
pesquisa computacional em Node.js para testar hipóteses experimentalmente.

---

## Duas linhas de pesquisa

O projeto tem DUAS linhas independentes de pesquisa. Cada uma com estado próprio:

### Linha 1: Curva total_inf(p) e Mertens
Estudo da fração dos naturais divisíveis por ao menos um primo ≤ p.
Objetivo: entender convergência, oscilações, e relação com zeros de zeta.

### Linha 2: Roda Primorial / Wheel Factorization (Tabela 4)
Estudo da decomposição em base primorial mista e geração de primos via roda.
Objetivo: otimizar geração de primos, entender estrutura dos compostos infiltrados.

---

## Linha 1: Curva total_inf — Estado atual

### Achados confirmados (ver `avancos.md`)

| ID | Achado | Tipo |
|---|---|---|
| A-001 | Recorrência multiplicativa `R(p_k) = R(p_{k-1}) * (1 - 1/p_k)` | Trivial/Exato |
| A-021 | Fórmula exata do MDC `GCD(φ(p#), p#)` | Trivial/Exato |
| A-012–A-015 | Microestrutura curta gap/residual em janelas 100-200 | Potencialmente novo |
| H1 | `R(p) * ln(p) → e^-γ` (escala de Mertens) | Confirmada |
| H3 | Correção local `c/ln(p)²` melhora ajuste em todas as escalas | Confirmada |
| LOS | Viés anti-repetição mod 6 (~58%) | Redescoberta (Lemke-Oliver 2016) |

### Frentes bloqueadas

| Frente | Status | Restrições acumuladas |
|---|---|---|
| PA-003 (textura log de c2) | **Sem hipótese ativa** | 9 formulações refutadas (H024-H029) |
| PA-001 (zeros de zeta) | **Aguardando reformulação** | Formulação por cauda inteira descartada |

### Hipóteses ativas

| ID | Enunciado | Status |
|---|---|---|
| H-TAB-005 | f(q) é injetiva (sem colisão até p=224737) | Ativa, sem contraexemplo |
| H3b (fraca) | c2 pode convergir assintoticamente para p > 10^7 | Precisa dados em 100M |
| H5 | Componente oscilatória em c2 entre 1M-10M | Conjectura, sem teste |

---

## Linha 2: Roda Primorial — Estado atual

### O que foi implementado e validado

| Algoritmo | Tempo (100M) | Posição | Status |
|---|---|---|---|
| Eratóstenes Naive (100MB RAM) | 1.008s | 5º | Baseline |
| Odômetro Original (roda 30030, sem cache) | 0.707s | 4º | Validado ✓ |
| Segmentado + Roda 30030 aditivo | 0.288s | 3º | Validado ✓ |
| **Odômetro Segmentado (roda + cache + mult)** | **0.236s** | **2º** | **Validado ✓** |
| Segmentado odds-only (wheel-2, cache L1) | 0.207s | 1º | Validado ✓ |

Todos produzem exatamente **5.761.455 primos** até 100M. Validação cruzada 100%.

### Achados confirmados

| Achado | Tipo |
|---|---|
| Roda 30030 elimina 80.82% dos candidatos | Conhecido (Euler totient) |
| Todo composto infiltrado tem menor fator > p_raiz | Conhecido |
| Primeiro composto = p_{k+1}² | Conhecido |
| Distribuição de compostos inversamente proporcional ao fator | Empírico próprio |
| Gaps de colisão são aperiódicos | Conhecido (distribuição dos primos) |
| P = W - (W × W) equivale ao Crivo de Eratóstenes | Confirmado formalmente |
| Marcação multiplicativa 1.22x mais rápida que aditiva (mesma roda) | Observação empírica |
| K_max = p_{n+1} - 1 nos coeficientes da Tabela 4 | Conhecido (radix mista) |

### O que NÃO foi descoberto (confundido com novidade em conversas anteriores)

| Claim | Realidade |
|---|---|
| "Algoritmo sem divisão" como inovação | Eratóstenes já é sem divisão |
| K_max como "descoberta bizarra" | Propriedade padrão de radix mista |
| 6k±1 como revelação da Tabela 4 | Teoria elementar de números |
| "Quebraria RSA" | Sem fundamento (wheel sieve não fatora N=pq) |
| "Provamos por que o problema do milênio é difícil" | Overstatement |

### O que É genuinamente original

1. **Primos UI / Tabela 4** como ferramenta de exploração visual interativa
2. **Metodologia empírica**: visual → padrão → algoritmo → validação
3. **Análise empírica** dos compostos infiltrados (tabela de frequências, Leis 1-4)
4. **Formulação P = W - (W × W)** com metáfora da "sombra da roda" (pedagogia)
5. **Observação**: marcação multiplicativa mais rápida que aditiva na mesma roda

---

## Arquivos de pesquisa — Mapa

### Scripts de benchmark
| Arquivo | Propósito |
|---|---|
| `benchmark_odometro_segmentado.js` | Benchmark definitivo: 5 algoritmos comparados |
| `benchmark_definitivo.js` | Benchmark anterior (substituído pelo acima) |
| `benchmark_sem_divisao.js` / `v2.js` | Benchmarks originais da Tabela 4 |
| `compara_bruteforce_odometro.js` | Comparação brute force vs odômetro |

### Scripts de análise
| Arquivo | Propósito |
|---|---|
| `gerador_roda_primorial.js` | Motor do Odômetro com roda 30030 |
| `gerar_lixo_pela_roda.js` | Prova experimental de P = W - (W × W) |
| `mapear_lixo_primorial.js` | Análise forense dos compostos infiltrados |
| `testar_matrioska_coeficientes.js` | Teste dos limites K_max |
| `validacao_cientifica_paper.js` | Validação massiva das claims do artigo |

### Documentação
| Arquivo | Propósito |
|---|---|
| `odometro-segmentado.md` | Explicação completa do Odômetro Segmentado v2 |
| `algoritmo-sem-divisao.md` | Documentação do crivo multiplicativo original |
| `arvore-genealogica-11.md` | Árvore genealógica primorial |
| `avancos.md` | Achados confirmados da Linha 1 |
| `hipoteses.md` | Hipóteses de trabalho da Linha 1 |
| `backlog.md` | Fila de tarefas abertas |
| `diario.md` | Log cronológico completo |

---

## Fronteiras abertas — Onde procurar algo novo

### Na Linha 1 (Curva total_inf)
- PA-003: textura logarítmica de c2 (9 hipóteses refutadas, precisa abordagem nova)
- PA-001: relação com zeros de zeta (aguardando dados tabelados)
- H-TAB-005: f(q) injetiva (sem contraexemplo até 224737, precisa ampliar)

### Na Linha 2 (Roda Primorial)
- **Análise espectral (FFT)** dos gaps de colisão por offset — nunca testada
- **Correlações de longo alcance** entre offsets (cross-correlation dos padrões de lixo)
- **Taxa de lixo assintótica** para rodas aninhadas recursivas (convergência?)
- **Padrões nos coeficientes K** de compostos vs primos (análise estatística fina)
- **Segmentação do Odômetro**: pode o loop interno ser otimizado para bater odds-only?
- **Wheel-210 segmentado**: roda intermediária pode ter melhor trade-off?
