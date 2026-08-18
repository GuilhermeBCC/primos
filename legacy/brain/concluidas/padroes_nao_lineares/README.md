# Padrões Não-Lineares na Distribuição de Primos

## Pesquisa de Guilherme Farias Lima

---

## Motivação

Todas as pesquisas anteriores mediram propriedades dos primos com **ferramentas lineares e aditivas**: correlação de Pearson, variância, gaps, Fourier aditivo. Mas os primos são átomos da **multiplicação**, não da adição.

Um teste exploratório (2026-05-11) revelou que a **Informação Mútua** entre gaps consecutivos é **228× maior** que o quadrado da correlação linear. Existe dependência não-linear massiva entre gaps que estava completamente invisível às métricas usadas até agora.

---

## Hipótese Central

A distribuição fina dos primos contém estrutura **não-linear** que é invisível a correlações lineares (Pearson), variância e decomposições aditivas (Fourier). Essa estrutura pode ser revelada por:

1. Informação Mútua (dependência não-linear entre gaps)
2. Entropia condicional (quanto um gap revela sobre o seguinte)
3. Coordenadas multiplicativas (ratios, log-space)
4. Tomografia inversa (reconstrução das fases CRT a partir da fita real)

---

## Resultados Iniciais (R1)

| Descoberta | Valor | Status |
|------------|-------|--------|
| I.M. entre gaps lag-1 | 0.334 bits (228× > correlação²) | 🔁 Promissor |
| H/primo decresce exponencialmente | 2.78 → 0.004 bits (nível 2→6) | 🔁 Promissor |
| SPF médio correlaciona com gap | r = 0.28 (fraco sozinho) | ⚠️ Inconclusivo |

---

## Frentes de Investigação

| ID | Frente | Status | Prioridade |
|----|--------|--------|------------|
| F1 | Histograma 2D de gaps — mapear dependência não-linear | Pendente | 🥇 |
| F2 | I.M. condicional por spoke mod 30 | Pendente | 🥇 |
| F3 | I.M. em escala maior (10⁹, 10¹¹) | Pendente | 🥇 |
| F4 | Coordenadas multiplicativas (ratios p_{n+1}/p_n) | Pendente | 🥈 |
| F5 | Tomografia inversa — fases CRT da fita real | Pendente | 🥈 |
| F6 | Sequência de SPFs dentro dos gaps | Pendente | 🥉 |
| F7 | Distribuição completa na mesoscala | Pendente | 🥉 |

---

## Estrutura

```
padroes_nao_lineares/
  README.md              — este arquivo
  LOG_PESQUISA.md        — registro de todas as tentativas
  hipoteses/             — hipóteses formalizadas
  codigos/               — scripts de validação
  resultados/            — dados e relatórios
  documentos/            — análises e teorias
```

---

## Conexão com Pesquisas Anteriores

| Pesquisa | Conexão |
|----------|---------|
| Ponte Mat↔CS | Autocorrelação -0.038 era a ponta do iceberg; I.M. revela 228× mais |
| Contadores Primoriais | Entropia por nível — caminho C2 agora com dados |
| Relação Quadrado-Primo | P17-P18 (invisibilidade a R_sq) explica-se: R_sq é aditivo, padrão é multiplicativo |
| Bacias CRT | Tomografia inversa usa maquinaria das bacias de forma inversa |
| Teoria RH | Se I.M. tem lei de decaimento, pode conectar com zeros da zeta |
