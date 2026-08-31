---
id: CCL-c38-treino-fixo-vs-deslizante-200m-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md`
> - **digest da origem:** `ead2188ebb304b1a…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c38_treino_fixo_vs_deslizante_200m.py

---
# C38 -- Treino Fixo vs Treino Deslizante em 200M

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor forte.

## Nivel de Rigor

R2 forte.

## Objetivo

Comparar dois regimes de treino para cada janela posterior:

- `fixo`: treina sempre em `0..100M`;
- `deslizante`: treina nas 10 janelas anteriores ao teste.

O objetivo e separar a degradacao observada em C37 entre deriva marginal/local e perda de estabilidade
da assinatura parcial.

## Hipotese

Se parte da degradacao temporal de C37 vier de deriva marginal/local, entao o treino deslizante deve
melhorar o log-loss e reduzir a inclinacao de degradacao. Se a degradacao vier inteiramente da
assinatura, o treino deslizante nao deve recuperar ganho relevante.

## Predicao

Para cada janela posterior, espera-se que o treino deslizante preserve a ordem:

```txt
mask8 < pair_mask4 < dead_count < spoke_only < marginal
```

e reduza parte da degradacao de log-loss/gain observada no treino fixo.

## Criterio de Sucesso

A hipotese sera apoiada se:

- treino fixo e deslizante preservarem a ordem estrita em todas as janelas;
- o treino deslizante melhorar o log-loss medio de `dead_count`, `pair_mask4` e `mask8`;
- o treino deslizante reduzir a inclinacao de degradacao de `mask8`.

## Criterio de Fracasso

A hipotese sera enfraquecida se o treino deslizante quebrar a ordem, nao melhorar o log-loss medio
das assinaturas, ou nao reduzir a degradacao de `mask8`.

## Configuracao

- Arquivo de validacao: `codigos/c38_treino_fixo_vs_deslizante_200m.py`
- Resultado bruto: `resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.json`
- Limite: `N = 200_000_000`
- Teste: janelas `10..19`, uma por vez
- Tamanho da janela: `10_000_000`
- Treino fixo: janelas `0..9`
- Treino deslizante: 10 janelas anteriores ao teste
- Alpha: `0.50`
- Q: `7071`
- Primos q ativos: `905`
- Lambda: `20`
- Modelos: `marginal`, `spoke_only`, `dead_count`, `pair_mask4`, `mask8`
- Classes de gap: gaps pares ate `512`, com classe `OTHER`
- Ground truth usado no output: `pi(200M) = 11078937`

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c38_treino_fixo_vs_deslizante_200m.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: treino deslizante separa deriva local de degradacao da assinatura
arquivo_teorico: resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md
arquivo_teste: codigos/c38_treino_fixo_vs_deslizante_200m.py
entrada: N=200M; alpha=0.50; Q=7071; lambda=20; teste janelas 10..19
resultado_esperado: ordem preservada e menor degradacao com treino deslizante
resultado_obtido: ordem preservada; deslizante melhora log-loss medio e reduz slope de degradacao
status: PASSOU
nivel_rigor: R2 forte
observacoes: resultado experimental; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_200m_reference_ok` | `true` |
| `fixed_strict_order_all_windows` | `true` |
| `rolling_strict_order_all_windows` | `true` |
| `rolling_dead_count_loss_better_mean` | `true` |
| `rolling_pair_mask4_loss_better_mean` | `true` |
| `rolling_mask8_loss_better_mean` | `true` |
| `rolling_mask8_reduces_loss_slope` | `true` |

## Agregado: Treino Fixo

| Modelo | log-loss medio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|
| `marginal` | 4.519889 | -0.902662 | 0/10 |
| `spoke_only` | 3.617227 | 0.000000 | 0/10 |
| `dead_count` | 3.310058 | 0.307170 | 10/10 |
| `pair_mask4` | 3.246920 | 0.370307 | 10/10 |
| `mask8` | 2.208791 | 1.408436 | 10/10 |

## Agregado: Treino Deslizante

| Modelo | log-loss medio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|
| `marginal` | 4.514414 | -0.902827 | 0/10 |
| `spoke_only` | 3.611587 | 0.000000 | 0/10 |
| `dead_count` | 3.292129 | 0.319459 | 10/10 |
| `pair_mask4` | 3.225393 | 0.386195 | 10/10 |
| `mask8` | 2.151116 | 1.460472 | 10/10 |

## Melhora Media do Treino Deslizante

Valores positivos indicam vantagem do treino deslizante.

| Modelo | melhora media log-loss | janelas melhores | delta medio ganho vs spoke | janelas com ganho melhor |
|---|---:|---:|---:|---:|
| `marginal` | 0.005475 | 9/10 | -0.000165 | 0/10 |
| `spoke_only` | 0.005640 | 9/10 | 0.000000 | 0/10 |
| `dead_count` | 0.017929 | 9/10 | 0.012289 | 9/10 |
| `pair_mask4` | 0.021527 | 9/10 | 0.015887 | 9/10 |
| `mask8` | 0.057675 | 9/10 | 0.052035 | 9/10 |

## Degradacao Temporal

Inclinação em bits por janela posterior. Menor slope de log-loss e ganho menos negativo indicam
menor degradacao.

| Modelo | slope loss fixo | slope loss desl. | reducao slope loss | slope ganho fixo | slope ganho desl. | melhora slope ganho |
|---|---:|---:|---:|---:|---:|---:|
| `dead_count` | 0.011707 | 0.008071 | 0.003636 | -0.005175 | -0.002471 | 0.002704 |
| `pair_mask4` | 0.011812 | 0.007750 | 0.004063 | -0.005281 | -0.002149 | 0.003131 |
| `mask8` | 0.024985 | 0.013759 | 0.011226 | -0.018453 | -0.008159 | 0.010295 |

## Comparacao Pareada para mask8

| Janela | fixo mask8 loss | desl. mask8 loss | melhora loss | fixo ganho | desl. ganho | delta ganho |
|---:|---:|---:|---:|---:|---:|---:|
| 100M..110M | 2.080744 | 2.080744 | 0.000000 | 1.503364 | 1.503364 | 0.000000 |
| 110M..120M | 2.123120 | 2.106749 | 0.016372 | 1.472225 | 1.486046 | 0.013821 |
| 120M..130M | 2.149639 | 2.118482 | 0.031157 | 1.451587 | 1.478899 | 0.027312 |
| 130M..140M | 2.176735 | 2.132446 | 0.044290 | 1.432494 | 1.471899 | 0.039406 |
| 140M..150M | 2.202445 | 2.146377 | 0.056069 | 1.412815 | 1.463224 | 0.050409 |
| 150M..160M | 2.227332 | 2.159981 | 0.067352 | 1.395238 | 1.456038 | 0.060800 |
| 160M..170M | 2.252623 | 2.174053 | 0.078570 | 1.374955 | 1.446291 | 0.071336 |
| 170M..180M | 2.271702 | 2.184545 | 0.087158 | 1.360164 | 1.439627 | 0.079463 |
| 180M..190M | 2.291970 | 2.197305 | 0.094665 | 1.347657 | 1.433571 | 0.085914 |
| 190M..200M | 2.311599 | 2.210478 | 0.101121 | 1.333866 | 1.425757 | 0.091891 |

## Interpretacao

O treino deslizante recupera uma parte relevante da degradacao observada em C37. Para `mask8`, a
melhora media de log-loss foi `0.057675` bits, e a queda de ganho entre a primeira e a ultima janela
foi reduzida de `-0.169498` para `-0.077607` bits.

Isso indica que a degradacao de C37 nao e apenas falha intrinseca da assinatura: uma parte vem de
deriva local/marginal que o treino deslizante corrige. Ao mesmo tempo, a degradacao nao desaparece:
o slope de ganho de `mask8` continua negativo (`-0.008159` bits por janela), entao ainda existe perda
temporal residual.

## Red Team

**Possivel contraexemplo:** em intervalo mais alto, o treino deslizante pode nao recuperar a
degradacao, ou a ordem pode quebrar.

**Risco de artefato:** moderado. O treino deslizante usa dados imediatamente anteriores ao teste, o
que melhora calibracao local, mas tambem reduz a severidade do teste fora da amostra.

**Risco de benchmark injusto:** parcial. O treino deslizante usa informacao temporal mais proxima,
mas nao usa a propria janela de teste. A comparacao e justa para medir deriva local, nao para medir
extrapolacao longa.

**Metrica mede o avanco real?** Parcialmente. Log-loss mede predicao de classes de gap; nao prova
uma propriedade geral dos primos.

**Explicacao alternativa:** a melhora pode vir principalmente de recalibracao da distribuicao de
gaps, nao da assinatura. O fato de `spoke_only` tambem melhorar um pouco sustenta essa cautela.

**Conclusao:** manter como R2 forte. C38 separa parte da degradacao como deriva local, mas deixa
uma degradacao residual da assinatura a investigar.

## Limitacoes

- Teste restrito a `N=200M`.
- O treino deslizante usa janelas imediatamente anteriores, portanto mede adaptacao local, nao
extrapolacao longa.
- O `Q` permanece fixado por `N=200M`.
- A origem exata da degradacao residual ainda nao foi isolada.

## Estado do Progresso Planejado

- C32-C34 estabeleceram robustez operacional fora da amostra em `100M`.
- C35 reproduziu a ordem em `200M`, dando R3 restrito para a afirmacao operacional em duas escalas.
- C36 confirmou generalizacao temporal entre metades, com assimetria.
- C37 localizou degradacao por distancia temporal.
- C38 mostrou que treino deslizante reduz, mas nao elimina, a degradacao.

## Proximo Passo

C39 deve decompor a melhora do treino deslizante entre prior/marginal e condicional por assinatura:
usar prior local com contadores fixos, contadores locais com prior fixo, e treino totalmente local.
