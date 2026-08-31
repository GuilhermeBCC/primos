---
id: CCL-extrapolacao-controles-zeta3-200-250-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/extrapolacao_controles_zeta3_200_250_2026-05-08.md`
> - **digest da origem:** `29c472ea05989d23…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: extrapolar_controles_zeta3.py

---
# Extrapolacao Externa dos Controles zeta(3)

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/extrapolar_controles_zeta3.py`

---

## Treino

- Bolha: `X=200`, topo `8000000`.
- Registros: `835471`.
- `Omega=2`: `295740` (`0.353980`).

## Modelos treinados

| controle | min_total | celulas | baseline treino |
|---|---:|---:|---:|
| M2310 quadratico_spf | 3 | 9712 | 0.353980 |
| M210 cubico_spf | 10 | 768 | 0.353980 |

## Cascas externas

| casca | registros | Omega=2 | share proper |
|---|---:|---:|---:|
| `200^3..220^3` | 275206 | 110221 | 0.400504 |
| `220^3..240^3` | 323183 | 128551 | 0.397765 |
| `240^3..250^3` | 182390 | 73309 | 0.401935 |

## Resultado externo

| casca | controle | baseline teste | cobertura | top 10% | bottom 10% | spread |
|---|---|---:|---:|---:|---:|---:|
| `200^3..220^3` | M2310 quadratico_spf | 0.400504 | 0.991752 | 1.000000 | 0.001118 | 0.998882 |
| `200^3..220^3` | M210 cubico_spf | 0.400504 | 1.000000 | 1.000000 | 0.025504 | 0.974496 |
| `220^3..240^3` | M2310 quadratico_spf | 0.397765 | 0.985371 | 1.000000 | 0.002592 | 0.997408 |
| `220^3..240^3` | M210 cubico_spf | 0.397765 | 1.000000 | 1.000000 | 0.027738 | 0.972262 |
| `240^3..250^3` | M2310 quadratico_spf | 0.401935 | 0.980174 | 1.000000 | 0.002883 | 0.997117 |
| `240^3..250^3` | M210 cubico_spf | 0.401935 | 1.000000 | 1.000000 | 0.029380 | 0.970620 |

## Agregado

| controle | media spread | min spread | max spread | cobertura media |
|---|---:|---:|---:|---:|
| M2310 quadratico_spf | 0.997802 | 0.997117 | 0.998882 | 0.985766 |
| M210 cubico_spf | 0.972459 | 0.970620 | 0.974496 | 1.000000 |

## Leitura

- Este teste usa cascas numericas acima de `200^3`, portanto avalia extrapolacao fora da bolha de treino.
- O controle vencedor deve manter spread alto e cobertura alta nas tres cascas.
