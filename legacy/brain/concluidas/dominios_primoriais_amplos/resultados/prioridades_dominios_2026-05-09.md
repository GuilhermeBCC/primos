# Prioridades Atuais dos Dominios

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/definir_prioridades_dominios.py`

---

## Regra de decisao

- `P1`: frente principal, deve guiar os proximos testes.
- `P2`: frente de apoio, usada para controle, compactacao ou diagnostico.
- `P3`: manter em observacao, sem gastar ciclos ate surgir pergunta especifica.
- `P4`: congelar como controle negativo ou limite diagnostico.

## P1 - Prioridade principal

| dominio | classe | metrica | valor | cobertura | suporte | motivo | fonte |
|---|---|---|---:|---:|---:|---|---|
| `M2310 quadratico_spf` | composicao operacional | score robusto externo | 0.985637 | 0.990664 | 21.00 | melhor controle operacional de zeta(3), alta separacao e alta cobertura | `fronteira_m30030_cofactor_2026-05-09.md` |
| `M2310 q2 cofactor` | fronteira estrutural | Omega=2 fora classe 1 | 0.965747 | 1.000000 | 8473.00 | explica a fronteira 1 contra 29 e sustenta a leitura do quadratico_spf | `mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md` |

## P2 - Apoio ativo

| dominio | classe | metrica | valor | cobertura | suporte | motivo | fonte |
|---|---|---|---:|---:|---:|---|---|
| `M30030 q2 cofactor` | lente diagnostica | Omega=2 fora classe 1 | 0.993312 | 1.000000 | 511.00 | melhora pureza conceitual, mas perde suporte frente a M2310 | `fronteira_m30030_cofactor_2026-05-09.md` |
| `M210 cubico_spf` | controle compacto cubico | score robusto suporte adaptativo | 0.953947 | 0.998468 | 760.30 | controle compacto alinhado a camada cubica, com score proximo ao melhor | `ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md` |
| `M210 quadratico_spf` | controle misto estavel | score robusto suporte adaptativo | 0.878775 | 1.000000 | 288.00 | controle regular para comparacao e estabilidade, abaixo dos lideres | `ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md` |

## P3 - Observacao

| dominio | classe | metrica | valor | cobertura | suporte | motivo | fonte |
|---|---|---|---:|---:|---:|---|---|
| `M30030 quadratico_spf` | controle fragmentado | score robusto externo | 0.938311 | 0.939433 | 4.00 | spread alto, mas cobertura e mediana de suporte caem por fragmentacao | `fronteira_m30030_cofactor_2026-05-09.md` |
| `M2310 cubico_spf` | controle fragmentado | cobertura kfold interno | 0.636381 | 0.636381 |  | fragmenta em M2310 e perde cobertura na camada zeta(3) | `kfold_interno_bolha200_cubica_W8_2026-05-08.md` |
| `quadratico_classe puro` | intrinseco modular | spread classe pura M2310 | 0.003083 | 1.000000 |  | geometria util, mas separacao fraca sem SPF/cofactor | `comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md` |
| `cubico_classe puro` | intrinseco modular | spread classe pura M2310 | 0.012907 | 1.000000 |  | geometria auxiliar, mas fraca como seletor e instavel em kfold | `comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md` |

## P4 - Congelados

| dominio | classe | metrica | valor | cobertura | suporte | motivo | fonte |
|---|---|---|---:|---:|---:|---|---|
| `2adico32` | primalidade intrinseca | spread | 0.000764 | 1.000000 |  | sinal intrinseco pequeno; manter como controle negativo | `comparativo_natureza_primos_beta_train5000000_test10000000_2026-05-08.md` |
| `Giro x Casa` | primalidade intrinseca | spread | -0.010683 | 1.000000 |  | nao mostrou separacao positiva nesta escala | `comparativo_natureza_primos_beta_train5000000_test10000000_2026-05-08.md` |
| `produto/cofactor` | limite diagnostico | spread comparativo | 0.346865 | 0.660055 |  | forte como diagnostico, mas usa cofactor de forma direta demais para controle final | `comparativo_dominios_com_cubica_beta_train5000000_test10000000_2026-05-08.md` |

## Fila recomendada

1. Testar hierarquia `M2310 -> M30030` para refinar a impureza da classe `1`.
2. Usar `M2310 quadratico_spf` como controle operacional padrao de `zeta(3)`.
3. Manter `M210 cubico_spf` como controle compacto cubico.
4. Usar `M30030 q2 cofactor` apenas como lente diagnostica ate novo teste de suporte.
5. Congelar classes puras, `2adico32`, `Giro x Casa`, `produto/cofactor` e `M2310 cubico_spf` como frentes principais.

## Conclusao

A pesquisa deve seguir centrada na fronteira quadratica do cofactor em `zeta(3)`, com `M2310 quadratico_spf` como controle operacional e `M30030` como lente de refinamento da classe `1`.
