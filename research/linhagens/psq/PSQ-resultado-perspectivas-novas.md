---
id: PSQ-resultado-perspectivas-novas
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md`
> - **digest da origem:** `42ecf404faaba074…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: perspectiva1_entropia_por_nivel.cpp

---
# Resultado: 3 Perspectivas Novas — Quebrando o Ciclo
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11

> **Código:** `codigo/perspectiva1_entropia_por_nivel.cpp`
> **Escala:** 10⁷ | **Nível de rigor:** R1 (exploratório)

---

## PERSPECTIVA 1: Entropia por Nível da Cascata

### Dados medidos

| Nível | Primo | Primorial | Spokes | Primos/volta | var/mean² | H (bits) | H_max | Eficiência |
|-------|-------|-----------|--------|-------------|-----------|----------|-------|------------|
| 2 | 3 | 6 | 2 | 0.40 | 1.950 | 1.11 | 1.58 | 70.2% |
| 3 | 5 | 30 | 8 | 1.99 | 0.341 | 2.24 | 3.00 | 74.7% |
| 4 | 7 | 210 | 48 | 13.96 | 0.046 | 3.61 | 5.32 | 67.9% |
| 5 | 11 | 2310 | 480 | 153.52 | 0.009 | 5.65 | 7.76 | 72.8% |
| 6 | 13 | 30030 | 5760 | 1995.71 | 0.006 | 7.51 | 10.48 | 71.6% |

### Observações

1. **A entropia CRESCE** a cada nível — não decresce como hipótese inicial sugeria
2. **Mas var/mean² DECRESCE** dramaticamente: 1.95 → 0.006
3. **A eficiência entrópica é estável** em ~70-75% — o sistema usa ~72% da sua capacidade informacional em TODOS os níveis

### Interpretação

> [!IMPORTANT]
> A entropia absoluta cresce porque cada volta tem mais primos (mais estados possíveis).
> Mas a **entropia POR PRIMO** (H/média) decresce:

| Nível | H/média (bits por primo) |
|-------|-------------------------|
| 2 | 2.78 |
| 3 | 1.13 |
| 4 | 0.259 |
| 5 | 0.0368 |
| 6 | 0.00376 |

**A entropia por primo decresce exponencialmente!** De 2.78 bits/primo no nível 2 para 0.004 bits/primo no nível 6.

Isso significa: **conforme a roda cresce, cada primo individual se torna mais previsível**. A imprevisibilidade está concentrada nos níveis BAIXOS da cascata (primos pequenos), não nos altos.

---

## PERSPECTIVA 2: Informação Mútua entre Gaps ⭐⭐⭐

### Resultado principal

| Métrica | Valor |
|---------|-------|
| Correlação linear lag-1 | **-0.038** |
| Correlação² | **0.00146** |
| Informação Mútua I(g_n; g_{n+1}) | **0.334 bits** |
| I.M. / Correlação² | **228.6×** |

### 🔴 DESCOBERTA: Dependência NÃO-LINEAR massiva

> [!CAUTION]
> A informação mútua entre gaps consecutivos é **228.6× maior** que o quadrado da correlação linear.
> 
> Isso significa que existe uma dependência **NÃO-LINEAR** entre gaps consecutivos
> que a correlação de Pearson é completamente **cega**.

A correlação -0.038 sempre pareceu fraca e insignificante. Mas a informação mútua de 0.334 bits é SUBSTANCIAL — corresponde a ~8% de toda a entropia de um gap (H ≈ 4.17 bits).

**O que isso significa:** Saber o gap atual dá 0.334 bits de informação sobre o gap seguinte. Não é muito em termos absolutos, mas é 228× mais do que a correlação linear consegue capturar. O padrão está lá — estava INVISÍVEL porque usávamos a métrica errada.

### Informação de Ordem Superior

I(g_n; g_{n+1}, g_{n+2}) ≈ I(g_n; g_{n+1}) — não há sinal forte de ordem 3. A dependência é essencialmente entre PARES, mas é NÃO-LINEAR.

### Próximo teste crítico
Construir o histograma 2D completo de (g_n, g_{n+1}) e visualizar ONDE está a dependência não-linear. Quais combinações de gaps são super-representadas ou sub-representadas?

---

## PERSPECTIVA 5 (parcial): SPF dentro dos gaps

### Dados medidos

| Gap | Ocorrências | SPF médio | SPF std | SPF/gap |
|-----|------------|-----------|---------|---------|
| 2 | 58980 | 2.00 | 0.00 | 1.000 |
| 4 | 58621 | 2.33 | 0.00 | 0.583 |
| 6 | 99987 | 20.61 | 59.59 | 3.435 |
| 12 | 65513 | 35.03 | 51.81 | 2.919 |
| 30 | 21741 | 48.42 | 37.74 | 1.614 |
| 60 | 1834 | 57.38 | 29.23 | 0.956 |
| 100 | 36 | 55.58 | 23.93 | 0.556 |

### Observações

1. **SPF médio cresce com o tamanho do gap** (correlação = 0.28)
2. **Mas a variância é enorme** — SPF sozinho não prediz gap
3. **O ratio SPF/gap decresce** — gaps maiores têm SPFs relativamente menores
4. **Gap=2 → SPF=2.00 exato** (twin primes: o composto no meio é sempre par)
5. **Gap=4 → SPF=2.33** (o composto intermediário tende a ser par)

### Interpretação
O SPF médio não é preditor forte, mas a SEQUÊNCIA de SPFs dentro do gap pode ter mais estrutura que a média. Teste futuro: em vez do SPF médio, analisar o PADRÃO de SPFs (ex: sequência [2,3,2,5,2] dentro de um gap=12).

---

## Síntese: O que aprendemos

### A pesquisa NÃO está em círculos — estava usando a lente errada

| Métrica antiga | O que via | Métrica nova | O que vê |
|---------------|-----------|-------------|----------|
| Correlação lag-1 = -0.038 | "quase nada" | I.M. = 0.334 bits | **228× mais informação** |
| Entropia = 3.7 bits/volta | "imprevisível" | H/primo = 0.004 no nível 6 | **altamente previsível** |
| var/mean² = 0.97 | "sub-Poisson" | Eficiência = 72% constante | **regime estável** |

### O próximo passo mais urgente

**Mapear a dependência não-linear dos gaps.** A I.M. de 0.334 bits é um SINAL REAL. O histograma 2D de (g_n, g_{n+1}) vai mostrar QUAIS combinações são anômalas — e isso pode revelar o padrão fino que estava escondido.

---

## Status

| Item | Valor |
|------|-------|
| **Status** | 🔁 Promissor |
| **Maior descoberta** | I.M. = 228× correlação² (dependência não-linear) |
| **Segunda descoberta** | H/primo decresce exponencialmente com nível |
| **Deve repetir?** | Sim — escalar para 10⁹ e construir histograma 2D |
| **Transferência** | A I.M. pode ser aplicada a TODAS as frentes que usam correlação |
| **Nível de rigor** | R1 → promover para R2 após escala maior |
