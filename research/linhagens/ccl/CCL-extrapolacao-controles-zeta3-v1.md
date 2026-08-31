---
id: CCL-extrapolacao-controles-zeta3-v1
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/extrapolacao_controles_zeta3_v1.md`
> - **digest da origem:** `adf14c9fc9bd3e25…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: extrapolar_controles_zeta3.py

---
# Extrapolacao dos Controles zeta(3) V1

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao computacional: `codigos/extrapolar_controles_zeta3.py`
> Relatorio: `resultados/extrapolacao_controles_zeta3_200_250_2026-05-08.md`

---

## 1. Pergunta

Depois do ajuste de suporte adaptativo, restaram dois controles:

| Papel | Controle |
|---|---|
| Ótimo estatístico | `M2310 quadratico_spf`, `min_total=3` |
| Ótimo compacto | `M210 cubico_spf`, `min_total=10` |

A pergunta desta validação foi:

> Qual dos dois extrapola melhor fora da bolha de treino `X=200`?

---

## 2. Protocolo

Treino:

```text
Bolha X=200
intervalo: (200, 200^3]
topo: 8.000.000
```

Teste externo:

```text
(200^3, 220^3]
(220^3, 240^3]
(240^3, 250^3]
```

Cada casca externa usa o crivo correspondente `p <= X` do topo da casca.

---

## 3. Modelos treinados

| controle | min_total | células | baseline treino |
|---|---:|---:|---:|
| `M2310 quadratico_spf` | 3 | 9712 | 0.353980 |
| `M210 cubico_spf` | 10 | 768 | 0.353980 |

---

## 4. Resultado externo

| casca | controle | baseline teste | cobertura | top 10% | bottom 10% | spread |
|---|---|---:|---:|---:|---:|---:|
| `200^3..220^3` | `M2310 quadratico_spf` | 0.400504 | 0.991752 | 1.000000 | 0.001118 | 0.998882 |
| `200^3..220^3` | `M210 cubico_spf` | 0.400504 | 1.000000 | 1.000000 | 0.025504 | 0.974496 |
| `220^3..240^3` | `M2310 quadratico_spf` | 0.397765 | 0.985371 | 1.000000 | 0.002592 | 0.997408 |
| `220^3..240^3` | `M210 cubico_spf` | 0.397765 | 1.000000 | 1.000000 | 0.027738 | 0.972262 |
| `240^3..250^3` | `M2310 quadratico_spf` | 0.401935 | 0.980174 | 1.000000 | 0.002883 | 0.997117 |
| `240^3..250^3` | `M210 cubico_spf` | 0.401935 | 1.000000 | 1.000000 | 0.029380 | 0.970620 |

Agregado:

| controle | média spread | min spread | max spread | cobertura média |
|---|---:|---:|---:|---:|
| `M2310 quadratico_spf` | 0.997802 | 0.997117 | 0.998882 | 0.985766 |
| `M210 cubico_spf` | 0.972459 | 0.970620 | 0.974496 | 1.000000 |

---

## 5. Conclusão

A extrapolação externa confirma:

> O controle que melhor extrapola fora de `X=200` é `M2310 quadratico_spf`, `min_total=3`.

`M210 cubico_spf` continua excelente como controle compacto:

```text
spread medio = 0.972459
cobertura = 1.000000
```

Mas `M2310 quadratico_spf` venceu em separação:

```text
spread medio = 0.997802
cobertura = 0.985766
```

---

## 6. Formulação atual

Para a camada própria de `zeta(3)`:

| Uso | Controle |
|---|---|
| Controle ótimo de separação | `M2310 quadratico_spf`, `min_total=3` |
| Controle compacto e interpretável | `M210 cubico_spf`, `min_total=10` |

Próxima frente:

> Investigar por que o controle ótimo de `zeta(3)` é quadrático em `M2310`, mesmo a camada sendo cúbica. Isso pode indicar que a Cúbica define a bolha, mas a Quadrática organiza melhor a fronteira dos fatores mínimos.
