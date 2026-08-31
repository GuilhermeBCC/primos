---
id: CCL-holdout-q2-cofactor-com-controles-2026-05-10
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/holdout_q2_cofactor_com_controles_2026-05-10.md`
> - **digest da origem:** `8e91cf7c45c5295a…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: holdout_q2_cofactor_com_controles.py

---
# Holdout M2310 q2 Cofactor com Controles Naturais

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.
> Validacao: `../codigos/holdout_q2_cofactor_com_controles.py`

---

## Protocolo

- Limite: `10000000`.
- Corte: `24000`.
- Janela: `1000000`.
- Treino: `24000_1024000`.
- Testes externos: `9` janelas seguintes.
- Rotulo: `primo` contra `squarefree composto`.
- Avaliacao: topo 10% contra fundo 10% pelo score aprendido no treino.

## Resumo

| dominio | celulas treino | baseline treino | cobertura media | baseline teste | top 10% | bottom 10% | spread medio | min spread | max spread | inversoes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Q210 natural | 6 | 0.350101 | 1.000000 | 0.293671 | 0.293742 | 0.293425 | 0.000317 | -0.001551 | 0.003129 | 4 |
| Q2310 natural | 30 | 0.381926 | 1.000000 | 0.320368 | 0.319527 | 0.321157 | -0.001630 | -0.006444 | 0.001971 | 6 |
| M2310 q2 cofactor | 30 | 0.381926 | 1.000000 | 0.320368 | 0.933316 | 0.000000 | 0.933316 | 0.928759 | 0.941889 | 0 |
| M30030 q2 cofactor | 180 | 0.411313 | 1.000000 | 0.345012 | 0.988905 | 0.000000 | 0.988905 | 0.988235 | 0.990186 | 0 |

## Classe 1 em q2 cofactor nos testes

| dominio | primos na classe 1 | sq comps na classe 1 | primos fora da classe 1 | sq comps fora da classe 1 | share primos classe 1 | share sq classe 1 |
|---|---:|---:|---:|---:|---:|---:|
| M2310 q2 cofactor | 584314 | 41645 | 0 | 1197705 | 1.000000 | 0.033595 |
| M30030 q2 cofactor | 584314 | 6544 | 0 | 1102542 | 1.000000 | 0.005902 |

## Detalhe por janela

### Teste 1: 1024000_2024000

| dominio | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| Q210 natural | 1.000000 | 0.317373 | 0.318472 | 0.317850 | 0.000623 |
| Q2310 natural | 1.000000 | 0.346229 | 0.341601 | 0.348045 | -0.006444 |
| M2310 q2 cofactor | 1.000000 | 0.346229 | 0.941889 | 0.000000 | 0.941889 |
| M30030 q2 cofactor | 1.000000 | 0.372855 | 0.989437 | 0.000000 | 0.989437 |

### Teste 2: 2024000_3024000

| dominio | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| Q210 natural | 1.000000 | 0.305931 | 0.305350 | 0.306672 | -0.001322 |
| Q2310 natural | 1.000000 | 0.333739 | 0.334792 | 0.336319 | -0.001527 |
| M2310 q2 cofactor | 1.000000 | 0.333739 | 0.938566 | 0.000000 | 0.938566 |
| M30030 q2 cofactor | 1.000000 | 0.359406 | 0.990186 | 0.000000 | 0.990186 |

### Teste 3: 3024000_4024000

| dominio | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| Q210 natural | 1.000000 | 0.299232 | 0.298197 | 0.298771 | -0.000574 |
| Q2310 natural | 1.000000 | 0.326441 | 0.325724 | 0.324697 | 0.001027 |
| M2310 q2 cofactor | 1.000000 | 0.326441 | 0.934708 | 0.000000 | 0.934708 |
| M30030 q2 cofactor | 1.000000 | 0.351558 | 0.989158 | 0.000000 | 0.989158 |

### Teste 4: 4024000_5024000

| dominio | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| Q210 natural | 1.000000 | 0.294648 | 0.295576 | 0.293158 | 0.002418 |
| Q2310 natural | 1.000000 | 0.321427 | 0.320795 | 0.322508 | -0.001713 |
| M2310 q2 cofactor | 1.000000 | 0.321427 | 0.933502 | 0.000000 | 0.933502 |
| M30030 q2 cofactor | 1.000000 | 0.346143 | 0.989125 | 0.000000 | 0.989125 |

### Teste 5: 5024000_6024000

| dominio | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| Q210 natural | 1.000000 | 0.290445 | 0.289635 | 0.289606 | 0.000030 |
| Q2310 natural | 1.000000 | 0.316846 | 0.318131 | 0.316160 | 0.001971 |
| M2310 q2 cofactor | 1.000000 | 0.316846 | 0.931765 | 0.000000 | 0.931765 |
| M30030 q2 cofactor | 1.000000 | 0.341237 | 0.988483 | 0.000000 | 0.988483 |

### Teste 6: 6024000_7024000

| dominio | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| Q210 natural | 1.000000 | 0.287609 | 0.288151 | 0.288208 | -0.000057 |
| Q2310 natural | 1.000000 | 0.313765 | 0.314758 | 0.313307 | 0.001451 |
| M2310 q2 cofactor | 1.000000 | 0.313765 | 0.931271 | 0.000000 | 0.931271 |
| M30030 q2 cofactor | 1.000000 | 0.337895 | 0.988342 | 0.000000 | 0.988342 |

### Teste 7: 7024000_8024000

| dominio | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| Q210 natural | 1.000000 | 0.284789 | 0.283885 | 0.285436 | -0.001551 |
| Q2310 natural | 1.000000 | 0.310682 | 0.309217 | 0.311780 | -0.002563 |
| M2310 q2 cofactor | 1.000000 | 0.310682 | 0.930337 | 0.000000 | 0.930337 |
| M30030 q2 cofactor | 1.000000 | 0.334583 | 0.988659 | 0.000000 | 0.988659 |

### Teste 8: 8024000_9024000

| dominio | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| Q210 natural | 1.000000 | 0.282731 | 0.283305 | 0.283147 | 0.000158 |
| Q2310 natural | 1.000000 | 0.308436 | 0.309180 | 0.309858 | -0.000677 |
| M2310 q2 cofactor | 1.000000 | 0.308436 | 0.929045 | 0.000000 | 0.929045 |
| M30030 q2 cofactor | 1.000000 | 0.332155 | 0.988235 | 0.000000 | 0.988235 |

### Teste 9: 9024000_10000000

| dominio | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|
| Q210 natural | 1.000000 | 0.280277 | 0.281109 | 0.277980 | 0.003129 |
| Q2310 natural | 1.000000 | 0.305744 | 0.301548 | 0.307740 | -0.006192 |
| M2310 q2 cofactor | 1.000000 | 0.305744 | 0.928759 | 0.000000 | 0.928759 |
| M30030 q2 cofactor | 1.000000 | 0.329273 | 0.988523 | 0.000000 | 0.988523 |

## Leitura computacional

- Melhor spread medio: `M30030 q2 cofactor`.
- `q2 cofactor` deve ser lido como classificador composicional porque a classe `1` captura os primos via `SPF(n)=n`.
- Nos testes externos, a massa de primos fora da classe `1` em `q2 cofactor` deve ser zero; se for, o ganho nao e uma micro-assinatura distribuida.
- `Q210` e `Q2310` continuam como controles naturais porque nao usam `SPF`.

## Conclusao

O holdout testa se o sinal aprendido em uma janela transfere para janelas externas. Se `q2 cofactor` permanece alto, isso confirma estabilidade operacional do detector composicional; se a classe `1` concentra todos os primos, a interpretacao correta continua sendo fatoracao/composicao, nao dominio natural puro.
