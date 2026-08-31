---
id: CCL-kfold-temporal-dominios-n10000000-b2000000-2026-05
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md`
> - **digest da origem:** `a5f96da80c495b83…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: kfold_temporal_dominios.py

---
# K-Fold Temporal — Domínios Primoriais

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `../codigos/kfold_temporal_dominios.py`

---

## Escopo

- Limite: `10000000`
- Tamanho do bloco: `2000000`
- Cada fold treina em um bloco e testa no bloco temporal seguinte.
- Primalidade não usa `SPF`; composição/misto usa `SPF` para medir semiprimos vs compostos 3+.

## Folds

| fold | treino | teste |
|---:|---|---|
| 1 | `2..2000001` | `2000002..4000001` |
| 2 | `2000002..4000001` | `4000002..6000001` |
| 3 | `4000002..6000001` | `6000002..8000001` |
| 4 | `6000002..8000001` | `8000002..10000000` |

## Resumo — Domínios de Primalidade

| domínio | média spread | desvio | min | max | média top | média bottom | cobertura média | vitórias | inversões |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| M210 quadratico | -0.000749 | 0.000972 | -0.001455 | 0.000908 | 0.309900 | 0.310649 | 1.000000 | 1 | 3 |
| M210 cubico | -0.000946 | 0.000865 | -0.002321 | 0.000073 | 0.309881 | 0.310826 | 1.000000 | 1 | 3 |
| 2adico32 | -0.001200 | 0.001079 | -0.002442 | 0.000525 | 0.309580 | 0.310780 | 1.000000 | 2 | 3 |
| M2310 giro_casa_16 | -0.015542 | 0.001260 | -0.017416 | -0.013947 | 0.302274 | 0.317817 | 1.000000 | 0 | 4 |

## Resumo — Domínios de Composição/Mistos

| domínio | média spread | desvio | min | max | média top | média bottom | cobertura média | vitórias | inversões |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| M210 quadratico_spf | 0.572458 | 0.009510 | 0.556547 | 0.581079 | 0.991610 | 0.419152 | 1.000000 | 4 | 0 |
| M210 cubico_spf | 0.408233 | 0.012284 | 0.388736 | 0.420750 | 0.826430 | 0.418197 | 0.756407 | 0 | 0 |
| M210 produto | 0.311045 | 0.003688 | 0.305221 | 0.315381 | 0.730547 | 0.419501 | 0.628007 | 0 | 0 |
| M2310 quadratico_spf | 0.270465 | 0.010331 | 0.260198 | 0.287589 | 0.644935 | 0.374470 | 0.560361 | 0 | 0 |

## Detalhe por Fold — Primalidade

### Fold 1

| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|---:|
| 2adico32 | 16 | 1.000000 | 0.322950 | 0.322488 | 0.323818 | -0.001330 |
| M210 quadratico | 6 | 1.000000 | 0.322950 | 0.321889 | 0.323314 | -0.001425 |
| M210 cubico | 16 | 1.000000 | 0.322950 | 0.321819 | 0.324140 | -0.002321 |
| M2310 giro_casa_16 | 7680 | 1.000000 | 0.322950 | 0.316013 | 0.333429 | -0.017416 |

### Fold 2

| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|---:|
| 2adico32 | 16 | 1.000000 | 0.312099 | 0.312255 | 0.311730 | 0.000525 |
| M210 cubico | 16 | 1.000000 | 0.312099 | 0.311461 | 0.312271 | -0.000810 |
| M210 quadratico | 6 | 1.000000 | 0.312099 | 0.310849 | 0.312303 | -0.001455 |
| M2310 giro_casa_16 | 7680 | 1.000000 | 0.312099 | 0.304314 | 0.318260 | -0.013947 |

### Fold 3

| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|---:|
| M210 cubico | 16 | 1.000000 | 0.305420 | 0.306218 | 0.306145 | 0.000073 |
| M210 quadratico | 6 | 1.000000 | 0.305420 | 0.305209 | 0.306235 | -0.001026 |
| 2adico32 | 16 | 1.000000 | 0.305420 | 0.303446 | 0.305888 | -0.002442 |
| M2310 giro_casa_16 | 7680 | 1.000000 | 0.305420 | 0.297117 | 0.312166 | -0.015049 |

### Fold 4

| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|---:|
| M210 quadratico | 6 | 1.000000 | 0.300306 | 0.301652 | 0.300744 | 0.000908 |
| M210 cubico | 16 | 1.000000 | 0.300306 | 0.300025 | 0.300750 | -0.000724 |
| 2adico32 | 16 | 1.000000 | 0.300306 | 0.300132 | 0.301686 | -0.001555 |
| M2310 giro_casa_16 | 7680 | 1.000000 | 0.300306 | 0.291653 | 0.307410 | -0.015757 |

## Detalhe por Fold — Composição/Mistos

### Fold 1

| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|---:|
| M210 quadratico_spf | 259 | 1.000000 | 0.697497 | 0.992118 | 0.435571 | 0.556547 |
| M210 cubico_spf | 285 | 0.735482 | 0.603555 | 0.824283 | 0.435547 | 0.388736 |
| M210 produto | 558 | 0.617462 | 0.564654 | 0.741428 | 0.436206 | 0.305221 |
| M2310 quadratico_spf | 417 | 0.568182 | 0.507739 | 0.678742 | 0.391154 | 0.287589 |

### Fold 2

| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|---:|
| M210 quadratico_spf | 264 | 1.000000 | 0.683119 | 0.995589 | 0.421449 | 0.574140 |
| M210 cubico_spf | 316 | 0.754091 | 0.596961 | 0.827362 | 0.420242 | 0.407120 |
| M210 produto | 618 | 0.634512 | 0.557124 | 0.734621 | 0.422293 | 0.312328 |
| M2310 quadratico_spf | 428 | 0.562120 | 0.487926 | 0.647321 | 0.378729 | 0.268592 |

### Fold 3

| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|---:|
| M210 quadratico_spf | 272 | 1.000000 | 0.675620 | 0.992358 | 0.414292 | 0.578066 |
| M210 cubico_spf | 344 | 0.770308 | 0.595359 | 0.832377 | 0.411627 | 0.420750 |
| M210 produto | 633 | 0.631904 | 0.549216 | 0.724300 | 0.413049 | 0.311252 |
| M2310 quadratico_spf | 434 | 0.557959 | 0.478372 | 0.627630 | 0.367432 | 0.260198 |

### Fold 4

| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |
|---|---:|---:|---:|---:|---:|---:|
| M210 quadratico_spf | 281 | 1.000000 | 0.671598 | 0.986374 | 0.405295 | 0.581079 |
| M210 cubico_spf | 349 | 0.765748 | 0.589970 | 0.821699 | 0.405374 | 0.416325 |
| M210 produto | 643 | 0.628152 | 0.544063 | 0.721838 | 0.406457 | 0.315381 |
| M2310 quadratico_spf | 443 | 0.553183 | 0.470810 | 0.626048 | 0.360564 | 0.265483 |

## Leitura

- Um domínio de primalidade estável deve ter spread positivo em múltiplos folds e poucas inversões.
- Um domínio de composição/misto estável deve manter spread alto em múltiplos folds e vencer a maioria das janelas.
- Se a diferença entre as classes permanecer acima de 100x, a taxonomia primalidade/composição continua sustentada.
