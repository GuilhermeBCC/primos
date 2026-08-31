---
id: CCL-c73-controle-prior-gap-bin-200m-alpha0675-2026-05-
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md`
> - **digest da origem:** `eab61016fded3fc7…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# C73 — Controle Alternativo por Gap Anterior

## Autor

Guilherme Farias Lima

## Status

C73_CONTROLE_PRIOR_GAP_BIN_200M_ALPHA0675_OK

## Nivel de Rigor

R2 forte para uma celula full-data (`N=200M`, `alpha=0.675`).

Nao promove R3 geral.

## Hipotese

Se a informacao operacional de `mask8` nao for apenas efeito de marginais locais simples, entao o
sinal deve sobreviver a um controle que preserve `(janela, spoke, gap_prior_bin)` e embaralhe a
associacao entre `mask8` e classe do gap atual dentro desses buckets.

## Predicao

Esperava-se observar `B_excesso > 0` e `B_excesso/q > 0` nos horizontes 5 e 10, com a assinatura real
vencendo o maximo das 20 seeds do controle.

## Desenho

| parametro | valor |
|---|---:|
| N | `200M` |
| ground truth | `pi(200M)=11078937` |
| alpha | `0.675` |
| q_count | `1178` |
| gaps full-data | `11078926` |
| controle | `(janela, spoke, gap_prior_bin)` |
| seeds | `20` |
| horizontes | `5`, `10` |

Bins de gap anterior:

| bin | total |
|---|---:|
| `start` | 0 |
| `gap_2_6` | 3056615 |
| `gap_8_12` | 2447067 |
| `gap_14_20` | 2100259 |
| `gap_22_36` | 2289390 |
| `gap_38_plus` | 1185595 |

## Resultado

| horizonte | `B_excesso_mean` | std | min | max | `B_excesso/q` mean | real vence max seed |
|---:|---:|---:|---:|---:|---:|---|
| 5 | 1.591138 | 0.000091 | 1.591006 | 1.591295 | 0.001350711 | sim |
| 10 | 1.579236 | 0.000073 | 1.579062 | 1.579428 | 0.001340608 | sim |

## Checks

| check | status |
|---|---|
| `pi_200m_reference_ok` | passou |
| `alpha_is_0675` | passou |
| `full_data_used` | passou |
| `seed_count_20` | passou |
| `prior_gap_bins_used` | passou |
| `random_B_excesso_positive_all_horizons` | passou |
| `real_beats_control_max_all_horizons` | passou |
| `B_excesso_per_q_positive_all_horizons` | passou |

## Interpretacao

O controle C73 e mais forte que o controle agregado de C71 para a explicacao alternativa ligada a
memoria local simples, porque preserva tambem uma discretizacao do gap anterior dentro de cada
janela e spoke.

Se o status for `OK`, a leitura correta e restrita:

```txt
em N=200M, alpha=0.675, mask8 mantem informacao operacional positiva mesmo contra
controle full-data por (janela, spoke, gap_prior_bin).
```

Isso fortalece a interpretacao informacional, mas ainda nao prova lei geral dos gaps.

## Red Team

**Possivel contraexemplo:** o sinal pode colapsar em `N=300M`, `alpha=0.70`, com bins mais finos ou
com assinatura deslocada temporalmente.

**Risco de artefato:** medio/baixo para esta celula, pois ha 20 seeds e full-data. Ainda e uma unica
celula.

**Metrica mede o avanco real?** Parcial. Mede log-loss operacional fora da amostra, nao prova
mecanismo matematico geral.

## Custo

| etapa | segundos |
|---|---:|
| crivo | 8.90 |
| marcar mascaras | 8.94 |
| construir contagens | 16.87 |
| avaliar controle | 187.43 |
| total | 222.14 |

## Proximo Passo

Se C73 passar, repetir o controle em uma segunda celula auditada por C71, preferencialmente
`N=300M`, `alpha=0.675`, antes de considerar atualizacao de status global.
