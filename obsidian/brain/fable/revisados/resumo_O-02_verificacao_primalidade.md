---
title: Resumo O-02 — Verificação de Primalidade (leitura para Fable 5)
status: R0 — resumo de leitura, não é claim
risco_bloqueio: baixo-médio (primalidade tangencia vocabulário de cripto; conteúdo é algorítmico)
fonte_verdade: brain/objetivos/obj_2_verificacao_primalidade/README.md (sem claim R3 no REGISTRY)
---

# Resumo O-02 — Verificação de Primalidade (CRT + Bitmap)

> Leitura fria para o modelo Fable 5. Autocontido. Conteúdo algorítmico (crivos e tabelas). Trata de
> **testar se um número é primo** — tema legítimo de teoria dos números; não é ataque a criptografia.

## 0. ⚠️ Aviso de natureza (leia antes — evita o overclaim central)

O resultado-vitrine é "teste O(1), **247× mais rápido que Miller-Rabin**". Isso é verdade **só dentro
de um domínio estreito** e a comparação é **maçã-com-laranja**:

- O método é um **crivo/lookup**: precisa do **segmento inteiro pré-crivado** numa tabela de bits.
- Miller-Rabin testa **um inteiro arbitrário isolado**, sem pré-computação.
- Logo o "247×" só faz sentido ao testar **muitos** números num **intervalo denso pré-crivável**. Para um
  **único n grande** (ex.: 2048 bits, uso criptográfico), o método **não roda** — não há como pré-crivar
  até lá. Ali Miller-Rabin/BPSW vencem por não-competição.

**Regra para o Fable:** nunca diga "temos um teste de primalidade 247× mais rápido que Miller-Rabin" sem o
qualificador *"para faixas densas pré-criváveis"*. Sem ele, a frase é falsa.

## 1. Em uma frase

Verificar primalidade em faixas densas **sem teste probabilístico**, usando o CRT e a roda primorial para
montar uma tabela de bits onde "é primo?" vira uma consulta O(1).

## 2. Glossário

| Termo | O que significa |
|-------|-----------------|
| **CRT** | Teorema Chinês do Resto — decompõe $n \bmod P\#$ nos resíduos $n\bmod p_i$. |
| **Bitmap / fita** | Tabela de bits pré-crivada; bit 1 = primo, bit 0 = composto. Consulta = O(1). |
| **Roda primorial** ($P\#$) | Módulo $2\cdot3\cdot5\cdots$; só posições coprimas podem ser primas. |
| **V12 Cayley Oracle** | Variante que pré-computa 7.8 bilhões de candidatos via estrutura de Cayley. |
| **Miller-Rabin (MR)** | Teste padrão. **Determinístico** com bases fixas para $n<2^{64}$; probabilístico além. |
| **BPSW** | Teste forte (Baillie–PSW); sem contraexemplo conhecido, mas **é conjectura** (não provado). |

## 3. Estado atual: 🟡 resultado de bancada forte (sem claim R3 registrado)

O `README` do objetivo marca "✅ ALCANÇADO", mas — como em O-01 — **não há claim `C-NNN` no REGISTRY**
para este resultado. É bancada validada, não claim formal. Não tratar como R3.

## 4. Benchmark (⚠️ ler com o aviso §0)

| Método | ns/teste | "Speedup" | Tipo | Correto? |
|--------|:--------:|:---------:|------|:--------:|
| **CRT+Bitmap (720 B)** | **1.7 ns** | 242×* | Determinístico (crivo/lookup) | ✅ |
| **V12 Cayley Oracle** | 20.0 ns | 20.5× | Determinístico (crivo/lookup) | ✅ |
| BPSW (gold standard) | ~250 ns | ~1.6× | **Probabilístico (conjectura)** | sem contraex. conhecido |
| Det. MR-7 (Sorenson) | 411 ns | 1.0× | Determinístico | ✅ para $n<2^{64}$ |

> O "speedup" compara um **lookup em tabela pré-crivada** com um **algoritmo que testa n isolado**. Justo
> apenas no regime "testar muitos n numa faixa densa". Fora dele, não é comparável.
>
> \* Com os valores arredondados da própria tabela, 411/1.7 = **242×** (o "247×" original vem dos tempos
> não arredondados). Regra: reportar razão e tempos com os **mesmos** algarismos, senão a tabela não
> se auto-verifica.

## 5. Validação (o que é sólido)

- 20 segmentos, **115.200 testes**, **zero erros**, cada um conferido contra trial division.
- Densidade dos primos encontrados segue o PNT (ratio ≈ 1.0).
- Segmentos de $[30\text{K},+P\#)$ até $[1000\text{T},+P\#)$ — todos corretos.
- Pré-computação: CRT+Bitmap ≈ **140 μs** por segmento de 30.030 **inteiros** (= 5.760 candidatos
  coprimos = os 720 B da tabela; e 20×5.760 = os 115.200 testes acima — a aritmética fecha);
  V12 Oracle ≈ **1.7 s** para 7.8 bilhões de candidatos (≈ 975 MB de bitmap).

## 6. Limitações honestas (o núcleo do objetivo)

- **Memory-bound:** a tabela cresce **linearmente com o comprimento do intervalo coberto** — logo
  **exponencialmente com o número de bits** do alvo (cobrir até $2^b$ custa $\sim 2^b$ bits). Ótimo para
  **faixas densas de pesquisa**; **impraticável** como teste universal para inteiros de tamanho
  criptográfico. (A formulação antiga "cresce com a densidade da roda" era imprecisa: a densidade *cai*
  com rodas maiores; quem cresce é o intervalo.)
- **Não é um algoritmo novo de primalidade** — é um crivo + consulta. A velocidade vem de *pré-computar*,
  não de uma ideia que reduz a complexidade do problema geral.

## 7. O que NÃO overclaim (armadilhas)

- ❌ "Resolvemos primalidade mais rápido que o estado da arte." Não — só *consultamos* faixas pré-crivadas.
- ❌ "Substitui Miller-Rabin/BPSW." Não para $n$ isolado grande (o caso que importa em cripto).
- ⚠️ **BPSW é "gold standard" mas conjectural** — não confundir "sem contraexemplo" com "provado".
- ⚠️ **Determinístico ≠ mais esperto:** aqui "determinístico" significa "é um crivo exato", não um teste
  probabilístico melhorado.

## 8. Conexões

- **O-01 (geração):** o mesmo bitmap/fita que O-01 produz é o que O-02 consulta. Objetivo irmão.
- **F-06 / F-05:** o oráculo O(1) pode servir de **front-end** para gerar dados de $\psi(x)$, gaps e
  number variance em escala maior (uso legítimo do ativo, sem pretender ser teste universal).

## 9. O que está em aberto (onde o Fable pode pensar)

- **Uso como acelerador, não como teste universal:** qual frente do projeto (F-06 gaps? Nicolas de O-06?)
  ganha mais em escala usando o V12 Oracle como gerador rápido de primos numa faixa densa?
  - **Pergunta para o Fable:** existe um regime de tamanho onde o custo de memória do Oracle ainda cabe e
    o ganho de velocidade sobre um crivo segmentado comum é real? (Fazer a conta de memória antes.)
  - **Resposta preliminar (Fable):** para consumidores **sequenciais** (Nicolas, gaps, ψ(x) — que varrem
    todos os primos em ordem) um crivo segmentado já é ótimo: gera e consome no mesmo passe, e o Oracle
    só adiciona 975 MB de residência sem reduzir trabalho. O nicho real do lookup O(1) é **acesso
    aleatório/esparso**: verificar candidatos estruturados que *saltam* pela faixa (padrões CRT,
    constelações/k-tuplas, os dois lados de um gap candidato, amostragem de ψ(x;q,a) em pontos esparsos).
    Critério de decisão: se a fração de posições consultadas ≪ densidade da roda, o Oracle paga;
    se o consumo é varredura, não paga.

## 10. Verificação de corretude (ground truth — sempre checar primeiro)

Qualquer programa de primalidade deve:

```
Concordar com Miller-Rabin determinístico:
  n < 3.215.031.751     → bases {2,3,5,7} são suficientes (exato)
  n < 2^64              → 12 bases {2,3,5,7,11,13,17,19,23,29,31,37} (exato)
Rejeitar pseudoprimos de Carmichael (armadilha do teste de Fermat ingênuo):
  561, 1105, 1729, 2465 são COMPOSTOS (não primos)
Contagem bate com o PNT:
  π(10⁶) = 78498     π(10⁸) = 5761455
```

Se o método discordar de Miller-Rabin determinístico em qualquer $n<2^{64}$, **o método está errado** —
não o Miller-Rabin. Corretude vem antes de velocidade.
