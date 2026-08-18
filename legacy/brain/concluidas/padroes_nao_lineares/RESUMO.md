# Padrões Não-Lineares — Resumo Final

> **Status:** CONCLUÍDO (diagnóstico) | Motivação + 3 resultados iniciais + 7 frentes mapeadas

---

## Principais Descobertas

| # | Descoberta | Valor | Status |
|---|------------|-------|:------:|
| 1 | **I.M. entre gaps lag-1 é 228× > correlação²** | 0.334 bits vs Pearson² ≈ 0.0015 | Promissor |
| 2 | **Entropia/primo decresce exponencialmente** por nível | 2.78 → 0.004 bits (nível 2→6) | Promissor |
| 3 | **SPF médio correlaciona com gap** | r = 0.28 (fraco sozinho) | Inconclusivo |

## Insight Central

> Todas as pesquisas anteriores usaram **ferramentas lineares e aditivas** (Pearson, variância, Fourier). Mas os primos são átomos da **multiplicação**. A I.M. revelou **dependência não-linear massiva** entre gaps que estava **completamente invisível** às métricas usadas.

## Inovações

1. **Diagnóstico de cegueira**: métricas lineares (Pearson, variância) capturam < 0.5% da dependência real entre gaps consecutivos
2. **I.M. como ferramenta**: Informação Mútua como detector de estrutura não-linear em distribuição de primos
3. **Conexão multiplicativa**: explica por que P17-P18 (relação quadrado-primo) eram invisíveis a R_sq — R_sq é aditivo, o padrão é multiplicativo

## 7 Frentes Mapeadas (Não Executadas)

| ID | Frente | Prioridade |
|----|--------|:----------:|
| F1 | Histograma 2D de gaps — mapear dependência | 🥇 |
| F2 | I.M. condicional por spoke mod 30 | 🥇 |
| F3 | I.M. em escala maior (10⁹, 10¹¹) | 🥇 |
| F4 | Coordenadas multiplicativas (ratios p_{n+1}/p_n) | 🥈 |
| F5 | Tomografia inversa — fases CRT da fita real | 🥈 |
| F6 | Sequência de SPFs dentro dos gaps | 🥉 |
| F7 | Distribuição completa na mesoscala | 🥉 |

## Desafios / Limitações

- **Nenhuma das 7 frentes foi executada** — pesquisa ficou no estágio de diagnóstico
- **I.M. = 228×** precisa de validação em escalas maiores (10⁹, 10¹¹) para confirmar robustez
- **SPF sozinho é fraco** (r=0.28) — pode precisar de features combinadas

## Conexões com Outras Pesquisas

| Pesquisa | Conexão |
|----------|---------|
| Ponte Mat↔CS | Autocorrelação -0.038 era a ponta do iceberg; I.M. revela 228× mais |
| Coordenadas Primoriais | Caminho C2 (entropia) agora com dados reais |
| Relação Quadrado-Primo | P17-P18 (invisibilidade a R_sq) se explica: métrica aditiva, padrão multiplicativo |
| Bacias CRT | Tomografia inversa usa maquinaria das bacias de forma inversa |
| Teoria RH | Se I.M. tem lei de decaimento, pode conectar com zeros da zeta |

## Arquivos-chave
- `README.md` — motivação e hipótese central
- `LOG_PESQUISA.md` — registro das tentativas (29KB)
- `diagnostico.md` — análise detalhada (12KB)
- `codigos/` — scripts exploratórios
