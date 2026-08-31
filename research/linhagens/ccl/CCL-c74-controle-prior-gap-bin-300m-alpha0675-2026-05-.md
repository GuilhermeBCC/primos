---
id: CCL-c74-controle-prior-gap-bin-300m-alpha0675-2026-05-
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md`
> - **digest da origem:** `e71980ba7892af2f…`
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
# C74 — Controle Alternativo por Gap Anterior

## Autor

Guilherme Farias Lima

## Status

C74_CONTROLE_PRIOR_GAP_BIN_300M_ALPHA0675_OK

## Nivel de Rigor

R2 forte para uma celula full-data (`N=300M`, `alpha=0.675`).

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
| N | `300M` |
| ground truth | `pi(300M)=16252325` |
| alpha | `0.675` |
| q_count | `1400` |
| gaps full-data | `16252314` |
| controle | `(janela, spoke, gap_prior_bin)` |
| seeds | `20` |
| horizontes | `5`, `10` |

Bins de gap anterior:

| bin | total |
|---|---:|
| `start` | 0 |
| `gap_2_6` | 4390639 |
| `gap_8_12` | 3541334 |
| `gap_14_20` | 3071435 |
| `gap_22_36` | 3404968 |
| `gap_38_plus` | 1843938 |

## Resultado

| horizonte | `B_excesso_mean` | std | min | max | `B_excesso/q` mean | real vence max seed |
|---:|---:|---:|---:|---:|---:|---|
| 5 | 1.561656 | 0.000102 | 1.561471 | 1.561845 | 0.001115469 | sim |
| 10 | 1.555499 | 0.000071 | 1.555302 | 1.555621 | 0.001111071 | sim |

## Checks

| check | status |
|---|---|
| `pi_reference_ok` | passou |
| `alpha_expected_ok` | passou |
| `full_data_used` | passou |
| `seed_count_20` | passou |
| `prior_gap_bins_used` | passou |
| `random_B_excesso_positive_all_horizons` | passou |
| `real_beats_control_max_all_horizons` | passou |
| `B_excesso_per_q_positive_all_horizons` | passou |

## Interpretacao

O controle C74 e mais forte que o controle agregado de C71 para a explicacao alternativa ligada a
memoria local simples, porque preserva tambem uma discretizacao do gap anterior dentro de cada
janela e spoke.

Se o status for `OK`, a leitura correta e restrita:

```txt
em N=300M, alpha=0.675, mask8 mantem informacao operacional positiva mesmo contra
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
| crivo | 12.91 |
| marcar mascaras | 13.64 |
| construir contagens | 24.40 |
| avaliar controle | 238.59 |
| total | 289.55 |

## Proximo Passo

Como C73 e C74 passaram em duas celulas full-data (`N=200M` e `N=300M`, `alpha=0.675`), o proximo passo natural e C75: auditar formalmente o escopo reforcado por controle `(janela, spoke, gap_prior_bin)`. Depois disso, escolher entre repetir em `alpha=0.70` ou testar assinatura deslocada temporalmente.
