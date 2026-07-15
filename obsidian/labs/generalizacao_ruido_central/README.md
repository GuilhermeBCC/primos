# Lab: Generalização do Ruído Central (Multinomial)

> **Objetivo**: Estender a constante de ruído de Kummer $C \approx 1.1049$ do coeficiente binomial central $\binom{2n}{n}$ para o coeficiente multinomial k-central $M_k(n) = (kn)!/(n!)^k$.
> **Status**: 🟡 Em andamento
> **Última atividade**: não identificável nos arquivos (sem data explícita)

## Resumo

Parte do resultado (Artigo 2) de que $\ln A_n \sim C\sqrt{2n}$ para o ruído de carries do binomial central. Generaliza a valoração p-ádica de $M_k(n)$ como soma de excessos de carry, e explora empiricamente (N=10.000) a constante de ruído $C_k$ para k=2..6, observando uma escala aproximadamente linear-aditiva explicada pela decomposição telescópica $M_k(n) = \prod_{i=1}^{k-1}\binom{(i+1)n}{n}$.

## Arquivos principais

| Arquivo/Pasta | Descrição |
|---|---|
| `01_modelo_ruido_k_central.md` | Formulação teórica, decomposição telescópica e resultados empíricos (k=2..6) |
| `script_ruido_k_central.py` | Script de crivagem/cômputo de ln A_n^(k) em função de √(kn) |

## Estado atual

Resultados empíricos preliminares (N=10.000) sugerem C_k crescendo aproximadamente como múltiplo de C≈1,1 (C_2≈1,21, C_3≈2,19, C_4≈3,26, C_5≈3,96, C_6≈4,92), consistente com a hipótese de aditividade linear via decomposição telescópica. Não há evidência nos arquivos de validação R3/red-team nem de escala maior que N=10.000.
