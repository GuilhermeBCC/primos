---
id: CCL-c37-degradacao-janelas-posteriores-200m-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md`
> - **digest da origem:** `e8e724878736a0cc…`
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
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c37_degradacao_janelas_posteriores_200m.py

---
# C37 -- Degradacao Temporal por Janelas Posteriores em 200M

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor forte.

## Nivel de Rigor

R2 forte.

## Objetivo

Treinar em `0..100M` e testar separadamente cada janela posterior:

```txt
100M..110M, 110M..120M, ..., 190M..200M
```

O objetivo e medir se a ordem operacional persiste e se o ganho degrada com a distancia temporal.

## Hipotese

Se a assinatura parcial de hiperplanos generaliza localmente para janelas posteriores, entao a ordem
de log-loss deve persistir em cada janela. Se houver deriva temporal, o ganho contra `spoke_only`
pode diminuir conforme a janela se afasta do bloco de treino.

## Predicao

Para cada janela posterior, espera-se observar:

```txt
mask8 < pair_mask4 < dead_count < spoke_only < marginal
```

em log-loss, onde menor e melhor.

## Criterio de Sucesso

A hipotese sera apoiada se a ordem estrita persistir nas 10 janelas posteriores e se `mask8`,
`pair_mask4` e `dead_count` vencerem `spoke_only` em todas elas.

## Criterio de Fracasso

A hipotese sera enfraquecida se qualquer janela posterior quebrar a ordem, especialmente se o ganho
de `mask8` colapsar ou se `pair_mask4`/`dead_count` deixarem de vencer `spoke_only`.

## Configuracao

- Arquivo de validacao: `codigos/c37_degradacao_janelas_posteriores_200m.py`
- Resultado bruto: `resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.json`
- Limite: `N = 200_000_000`
- Treino: janelas `0..9` (`0..100M`)
- Teste: janelas `10..19`, uma por vez
- Tamanho da janela: `10_000_000`
- Alpha: `0.50`
- Q: `7071`
- Primos q ativos: `905`
- Lambda: `20`
- Modelos: `marginal`, `spoke_only`, `dead_count`, `pair_mask4`, `mask8`
- Classes de gap: gaps pares ate `512`, com classe `OTHER`
- Ground truth usado no output: `pi(200M) = 11078937`

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c37_degradacao_janelas_posteriores_200m.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: ordem operacional persiste por janela posterior, com possivel degradacao temporal
arquivo_teorico: resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md
arquivo_teste: codigos/c37_degradacao_janelas_posteriores_200m.py
entrada: treino 0..100M; testes 100M..110M ate 190M..200M; alpha=0.50; Q=7071; lambda=20
resultado_esperado: mask8 < pair_mask4 < dead_count < spoke_only < marginal em todas as janelas
resultado_obtido: ordem estrita preservada em 10/10 janelas; ganho decresce com distancia
status: PASSOU
nivel_rigor: R2 forte
observacoes: teste temporal por janela; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_200m_reference_ok` | `true` |
| `strict_order_all_posterior_windows` | `true` |
| `mask8_beats_spoke_all_posterior_windows` | `true` |
| `pair_mask4_beats_spoke_all_posterior_windows` | `true` |
| `dead_count_beats_spoke_all_posterior_windows` | `true` |

## Resultado Agregado

Valores em bits de log-loss medio.

| Modelo | log-loss medio | desvio | ganho medio vs spoke | desvio ganho | vitorias vs spoke |
|---|---:|---:|---:|---:|---:|
| `marginal` | 4.519889 | 0.018093 | -0.902662 | 0.001179 | 0/10 |
| `spoke_only` | 3.617227 | 0.018838 | 0.000000 | 0.000000 | 0/10 |
| `dead_count` | 3.310058 | 0.033779 | 0.307170 | 0.014962 | 10/10 |
| `pair_mask4` | 3.246920 | 0.034127 | 0.370307 | 0.015318 | 10/10 |
| `mask8` | 2.208791 | 0.072120 | 1.408436 | 0.053311 | 10/10 |

## Resultado por Janela Posterior

Valores em bits. `dist` e a distancia em janelas apos o fim do treino.

| Janela | dist | dead_count ganho | pair_mask4 ganho | mask8 ganho | mask8 log-loss |
|---:|---:|---:|---:|---:|---:|
| 100M..110M | 1 | 0.333512 | 0.398597 | 1.503364 | 2.080744 |
| 110M..120M | 2 | 0.325790 | 0.388953 | 1.472225 | 2.123120 |
| 120M..130M | 3 | 0.319946 | 0.381063 | 1.451587 | 2.149639 |
| 130M..140M | 4 | 0.312714 | 0.377501 | 1.432494 | 2.176735 |
| 140M..150M | 5 | 0.307146 | 0.370465 | 1.412815 | 2.202445 |
| 150M..160M | 6 | 0.304389 | 0.366003 | 1.395238 | 2.227332 |
| 160M..170M | 7 | 0.297931 | 0.360764 | 1.374955 | 2.252623 |
| 170M..180M | 8 | 0.294460 | 0.357666 | 1.360164 | 2.271702 |
| 180M..190M | 9 | 0.289769 | 0.354074 | 1.347657 | 2.291970 |
| 190M..200M | 10 | 0.286040 | 0.347988 | 1.333866 | 2.311599 |

## Tendencia com Distancia

Inclinação em bits por janela posterior.

| Modelo | slope log-loss | r log-loss | delta log-loss | slope ganho | r ganho | delta ganho |
|---|---:|---:|---:|---:|---:|---:|
| `spoke_only` | 0.006532 | 0.995919 | 0.061357 | 0.000000 | n/a | 0.000000 |
| `dead_count` | 0.011707 | 0.995468 | 0.108830 | -0.005175 | -0.993549 | -0.047472 |
| `pair_mask4` | 0.011812 | 0.994185 | 0.111967 | -0.005281 | -0.990138 | -0.050609 |
| `mask8` | 0.024985 | 0.995055 | 0.230855 | -0.018453 | -0.994218 | -0.169498 |

## Interpretacao

O teste apoia a estabilidade local da ordem operacional: a hierarquia completa persistiu em todas
as 10 janelas posteriores.

Ao mesmo tempo, o C37 mostra uma degradacao temporal quase monotona no ganho contra `spoke_only`.
Para `mask8`, o ganho caiu de `1.503364` bits na primeira janela posterior para `1.333866` bits na
decima, com slope `-0.018453` bits por janela. A queda nao elimina o sinal, mas mostra que a
distancia temporal afeta a calibracao preditiva.

## Red Team

**Possivel contraexemplo:** a ordem pode quebrar em janelas mais distantes, por exemplo treinando em
`0..100M` e testando alem de `200M`.

**Risco de artefato:** moderado. O teste usa janelas posteriores disjuntas, mas ainda no mesmo limite
global `N=200M` e com `Q` fixado por esse limite.

**Risco de benchmark injusto:** parcial. Todos os modelos usam o mesmo treino e as mesmas janelas de
teste, mas `mask8` tem mais estados e maior custo operacional.

**Metrica mede o avanco real?** Parcialmente. Log-loss por janela mede estabilidade preditiva, nao
prova uma propriedade geral dos primos.

**Explicacao alternativa:** parte da degradacao pode vir de mudanca na distribuicao marginal dos gaps
e nao apenas de falha da assinatura. Um controle futuro deve recalibrar o marginal por janela ou
comparar contra treino deslizante.

**Conclusao:** manter como R2 forte. A ordem persiste, mas a degradacao temporal vira nova frente de
controle.

## Limitacoes

- Teste restrito ao intervalo `100M..200M` como futuro.
- `Q` e definido por `N=200M`, nao por janela.
- Nao ha treino deslizante nem recalibracao local do prior.
- A queda de ganho ainda nao foi testada alem de `200M`.

## Proximo Passo

C38 deve separar degradacao da assinatura e deriva marginal: comparar treino fixo `0..100M` contra
treino deslizante de 10 janelas anteriores para cada janela posterior, mantendo `alpha = 0.50` e
`lambda = 20`.
