# Lab: Crivagem de Kummer em Altas Dimensões

> **Objetivo**: Generalizar o Teorema da Densidade Nula (squarefree binomial, Artigo 2) para coeficientes multinomiais em dimensões superiores, via topologia p-ádica de carries no simplexo discreto.
> **Status**: 🟡 Em andamento
> **Última atividade**: não identificável nos arquivos (sem data explícita)

## Resumo

Estende a análise de valoração p-ádica (número de carries) de coeficientes binomiais para trinomiais/multinomiais $\binom{x+y+z}{x,y,z}$. Conjectura central: a densidade de coeficientes multinomiais "K-free" (valoração p-ádica < K para todo primo p) decai exponencialmente com o número de somandos D, mais rápido que o caso binomial (D=2).

## Arquivos principais

| Arquivo/Pasta | Descrição |
|---|---|
| `01_topologia_p_adica_kummer.md` | Formulação teórica e resultados empíricos da simulação D=3 |
| `codigo/script_multidimensional_kummer.py` | Script de simulação matricial da densidade squarefree/cubefree no simplexo |

## Estado atual

Simulação D=3 (trinomiais, simplexo x+y+z≤N) confirma empiricamente o decaimento: densidade squarefree cai de 41,61% (N=10) para 3,10% (N=80); cubefree de 75,52% para 14,80%. O "Teorema da Densidade Nula Multidimensional" é considerado comprovado empiricamente para D=3, mas não há evidência nos arquivos de rigor R3 (red-team) nem de extensão a D>3.
