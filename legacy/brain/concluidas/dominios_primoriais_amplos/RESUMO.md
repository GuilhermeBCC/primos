# Domínios Primoriais Amplos — Resumo Final

> **Status:** CONCLUÍDO | 30+ documentos em 5 blocos | LOG: 92KB

---

## Principais Descobertas

| # | Descoberta | Verificação |
|---|------------|:-----------:|
| 1 | **Hierarquia Q210→Q2310→Q30030**: R_crivo em Q2310 absorve 84% da regularidade | Scripts Python ✅ |
| 2 | **Fundo squarefree 6/π²** aparece como constante natural na compatibilidade dos primos | Múltiplas escalas ✅ |
| 3 | **Topo cúbico ζ(3)**: camada própria Ω=2 formalizada com bolhas de composição | Comparativo ✅ |
| 4 | **Cofactor quadrático** é o controle ótimo em M2310 | k-fold + holdout ✅ |
| 5 | **29 classes próprias** separadas da classe 1 na fronteira quadrática | Mapa de classes ✅ |
| 6 | **Ganho natural ≠ ganho composicional** — hierarquia mistos separada | Scripts ✅ |
| 7 | **Lupa Q30030** refina classes candidatas de Q2310 localmente | Comparativo ✅ |
| 8 | **Relaxamento squarefree** dinâmico por faixa de escala em Q2310 | Scripts ✅ |
| 9 | **Resposta quadrática dos primos** validada por restrições modulares em Q210/Q2310/Q30030 | Scripts ✅ |
| 10 | **Residual p² corrigido** por features locais e por classe Q2310 | Beta experiments ✅ |

## Inovações

1. **Taxonomia tripartida**: domínios de primalidade vs composição vs mistos
2. **Separação de ganho natural (sqfree) vs composicional (SPF/cofactor)** — evita confusão entre sinal intrínseco e sinal de composição
3. **Reinterpretação das Elevações** por bolhas ζ(2) e ζ(3) em vez de potências diretas
4. **Pipeline de validação**: k-fold interno → extrapolação externa → holdout com controles

## Estrutura de 5 Blocos

| Bloco | Pasta | Documentos |
|:-----:|-------|:----------:|
| 0 | `00_taxonomia/` | 2 (primalidade/composição, fatorial β) |
| 1 | `10_elevacoes_zeta/` | 3 (topo cúbico, reanalise, reavaliação) |
| 2 | `20_comparativos_validacoes/` | 5 (comparativos, k-fold, ajustes) |
| 3 | `30_fronteira_cofactor/` | 4 (quadrático M2310, classes, M30030, reavaliação) |
| 4 | `40_estrutura_natural/` | 14 (compatibilidade, hierarquia, residuais) |

## Desafios / Limitações

- **Impureza da classe 1**: precisa ser refinada via hierarquia M2310→M30030 (próxima frente)
- **Residual p² corrigido por features**: status beta — resultado instável com features locais
- **Domínio fatorial β**: registrado mas não explorado — separado de UFact_M
- **Volume documental**: 30+ documentos tornam difícil navegar sem o índice

## Arquivos-chave
- `INDICE_PESQUISA.md` — mapa de navegação completo
- `PESQUISA.md` — síntese cronológica (43KB)
- `LOG_PESQUISA.md` — registro completo (92KB)
- `documentos/40_estrutura_natural/` — 14 documentos (bloco mais rico)
- `codigos/` — scripts reprodutíveis
