---
id: CCL-validacao-entropia-assinatura-parcial-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/validacao_entropia_assinatura_parcial_2026-05-10.md`
> - **digest da origem:** `49070d01cc03c442…`
> - **o original declara:** *"Status:"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_entropia_assinatura_parcial.py

---
# Validacao Computacional -- Entropia da Assinatura Parcial

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/validar_entropia_assinatura_parcial.py`

---

## Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_entropia_assinatura_parcial.py
```

Status:

```text
VALIDACAO_T8_ENTROPIA_ASSINATURA_PARCIAL_OK
```

---

## Propriedades Validadas

Para os alvos `prime?` e `gap`, o script verificou:

1. `I(Y; dead_Q) >= 0`.
2. `I(Y; spoke,dead_Q) >= 0`.
3. `I(Y; spoke,dead_Q) >= I(Y; dead_Q)`.
4. A reducao de entropia e mensuravel em bits.

---

## Primalidade

| W | N | Q | amostras | H(prime) | I(prime; dead_Q) | reducao | I(prime; spoke,dead_Q) | reducao |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 10.000.000 | 223 | 2.666.658 | 0.81003 | 0.04044 | 4.99% | 0.04087 | 5.05% |
| 30 | 10.000.000 | 887 | 2.666.658 | 0.81003 | 0.06821 | 8.42% | 0.06852 | 8.46% |
| 30 | 10.000.000 | 1601 | 2.666.658 | 0.81003 | 0.08314 | 10.26% | 0.08341 | 10.30% |
| 210 | 2.000.000 | 223 | 457.095 | 0.91050 | 0.00478 | 0.52% | 0.00681 | 0.75% |
| 210 | 2.000.000 | 887 | 457.095 | 0.91050 | 0.01247 | 1.37% | 0.01483 | 1.63% |

---

## Gaps

| W | N | Q | amostras | H(gap) | I(gap; dead_Q) | reducao | I(gap; spoke,dead_Q) | reducao |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 10.000.000 | 223 | 664.568 | 4.17085 | 0.08628 | 2.07% | 1.05156 | 25.21% |
| 30 | 10.000.000 | 887 | 664.568 | 4.17085 | 0.16154 | 3.87% | 1.15893 | 27.79% |
| 30 | 10.000.000 | 1601 | 664.568 | 4.17085 | 0.20563 | 4.93% | 1.22560 | 29.38% |
| 210 | 2.000.000 | 223 | 148.886 | 3.99402 | 0.01681 | 0.42% | 1.27649 | 31.96% |
| 210 | 2.000.000 | 887 | 148.886 | 3.99402 | 0.04000 | 1.00% | 1.30309 | 32.63% |

---

## Interpretacao

`dead_Q` remove entropia de primalidade de modo crescente com `Q`. Em `W=30`, a reducao vai de `4.99%` para `10.26%` entre `Q=223` e `Q=1601`.

Para gaps, `(spoke, dead_Q)` remove muito mais entropia que `dead_Q` sozinho. Essa reducao alta mede informacao sobre classes aritmeticas de gap, pois o spoke restringe os residuos possiveis do proximo primo. Ela nao deve ser lida como previsao numerica exata.

---

## Conclusao

```text
VALIDACAO_T8_ENTROPIA_ASSINATURA_PARCIAL_OK
```

O resultado sustenta a criacao de:

```text
teorema_entropia_assinatura_parcial_v1.md
```
