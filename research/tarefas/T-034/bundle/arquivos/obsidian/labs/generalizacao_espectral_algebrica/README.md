# Lab: Generalização Espectral Algébrica

> **Objetivo**: Testar se o Teorema de Estruturação Espectral (autovalor do laplaciano do grafo de coprimalidade em ℤ) se generaliza para o anel de inteiros de Gauss ℤ[i].
> **Status**: ⚪ Rascunho/Exploratório (hipótese formulada, validação empírica ainda não executada)
> **Última atividade**: não identificável nos arquivos (sem data explícita)

## Resumo

No "Artigo 1" (fora deste lab), foi provado que o gap espectral do grafo de coprimalidade em ℤ converge para um produto de Euler $C_{spec} = \prod_p(1 - (1-w_p)/p)$. Este lab propõe a hipótese de deformação: em ℤ[i], onde primos racionais se comportam como ramificados (p=2), decompostos (p≡1 mod 4) ou inertes (p≡3 mod 4), o gap espectral análogo seria dado por um produto de Euler sobre os primos de Gauss, com $w_{N(\pi)}$ substituindo $w_p$ pela norma do primo.

## Arquivos principais

| Arquivo/Pasta | Descrição |
|---|---|
| `01_hipotese_espectral_aneis.md` | Formulação completa da hipótese de deformação de Euler para ℤ[i] |
| `codigo/` | Scripts de suporte (não inspecionados em detalhe) |

## Estado atual

Apenas a formulação teórica está registrada. O documento lista como próximo passo gerar o grafo de coprimalidade dos inteiros de Gauss até norma M, extrair o espectro da matriz Laplaciana/adjacência e comparar empiricamente com a fórmula prevista — não há evidência nos arquivos de que essa validação empírica tenha sido executada ainda.
