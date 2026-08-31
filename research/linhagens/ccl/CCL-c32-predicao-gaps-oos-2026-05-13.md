---
id: CCL-c32-predicao-gaps-oos-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md`
> - **digest da origem:** `d1d53f2f51310fdd…`
> - **o original declara:** *"Nivel de rigor: R2 forte."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c32_predicao_gaps_oos.py

---
# C32 -- Predicao de Gaps Fora da Amostra

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-13  
> Script: `../codigos/c32_predicao_gaps_oos.py`  
> Resultado bruto: `c32_predicao_gaps_oos_2026-05-13.json`

---

## 1. Status

Resultado operacional fora da amostra.

Nivel de rigor: R2 forte.

O teste usa modelos categoricos suavizados para estimar:

```text
P(gap_class | feature)
```

com treino temporal expansivo e teste na janela seguinte de `10M`.

Modelos comparados:

```text
marginal
spoke_only
spoke + dead_count
spoke + pair_mask4
spoke + mask8
```

Classes de gap:

```text
gaps pares exatos ate 512
classe OTHER para fora do suporte
```

---

## 2. Hipotese

Se as assinaturas `dead_count`, `pair_mask4` e `mask8` carregam informacao operacional sobre gaps, entao modelos condicionais treinados no passado devem reduzir log-loss na janela futura contra `spoke_only`.

## Predicao

Esperava-se observar:

```text
logloss(mask8) < logloss(pair_mask4) < logloss(dead_count) < logloss(spoke_only) < logloss(marginal)
```

em media fora da amostra.

## Criterio de Sucesso

A hipotese sera apoiada se `pair_mask4` e `mask8` vencerem `spoke_only` em todos os folds temporais.

---

## 3. Configuracao

```text
N = 100M
janelas = 10 janelas de 10M
test_windows = 5, 6, 7, 8, 9
treino = todas as janelas anteriores ao teste
alpha = 0.07, 0.28, 0.50
suavizacao de feature = 20.0
suavizacao de prior = 1.0
```

Comando:

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c32_predicao_gaps_oos.py
```

Status:

```text
C32_PREDICAO_GAPS_OOS_OK
```

Checks:

| Check | Resultado |
|---|---|
| `pi(100M) = 5761455` | passou |
| log-loss finito em todos os modelos | passou |
| `mask8` vence `spoke_only` em todos os folds | passou |
| `pair_mask4` vence `spoke_only` em todos os folds | passou |

---

## 4. Resultado Agregado

### alpha = 0.07

| Modelo | log-loss medio | sigma | reducao vs marginal | ganho vs spoke |
|---|---:|---:|---:|---:|
| marginal | 4.46056 | 0.01606 | 0.00000 | -0.90629 |
| spoke_only | 3.55427 | 0.01690 | 0.90629 | 0.00000 |
| dead_count | 3.39919 | 0.01839 | 1.06137 | 0.15508 |
| pair_mask4 | 3.24485 | 0.02000 | 1.21571 | 0.30942 |
| mask8 | 2.53437 | 0.02434 | 1.92619 | 1.01990 |

### alpha = 0.28

| Modelo | log-loss medio | sigma | reducao vs marginal | ganho vs spoke |
|---|---:|---:|---:|---:|
| marginal | 4.46056 | 0.01606 | 0.00000 | -0.90629 |
| spoke_only | 3.55427 | 0.01690 | 0.90629 | 0.00000 |
| dead_count | 3.30954 | 0.02188 | 1.15102 | 0.24473 |
| pair_mask4 | 3.19489 | 0.02206 | 1.26567 | 0.35938 |
| mask8 | 2.26890 | 0.03504 | 2.19166 | 1.28537 |

### alpha = 0.50

| Modelo | log-loss medio | sigma | reducao vs marginal | ganho vs spoke |
|---|---:|---:|---:|---:|
| marginal | 4.46056 | 0.01606 | 0.00000 | -0.90629 |
| spoke_only | 3.55427 | 0.01690 | 0.90629 | 0.00000 |
| dead_count | 3.24900 | 0.02580 | 1.21155 | 0.30526 |
| pair_mask4 | 3.16632 | 0.02463 | 1.29423 | 0.38794 |
| mask8 | 2.11396 | 0.04593 | 2.34660 | 1.44031 |

---

## 5. Interpretacao

Ordem observada:

```text
mask8 melhor que pair_mask4
pair_mask4 melhor que dead_count
dead_count melhor que spoke_only
spoke_only melhor que marginal
```

Isso se manteve em todos os alphas e folds testados.

Resultado central:

```text
As assinaturas refinadas reduzem log-loss fora da amostra.
```

`mask8` e o melhor modelo informacional. `pair_mask4` continua sendo a melhor alternativa compacta.

---

## 6. Red Team

**Possivel contraexemplo:** outro valor de suavizacao pode alterar a diferenca entre modelos, principalmente para `mask8`, que tem mais estados.

**Risco de artefato:** medio. O teste e temporal, mas usa a mesma faixa `0..100M`; escalas maiores ainda precisam ser testadas.

**Risco de benchmark injusto:** parcial. `mask8` tem mais estados e pode se beneficiar de maior capacidade. A comparacao com `pair_mask4` ajuda a separar ganho total de custo.

**Metrica mede avanco real?** Sim, parcialmente. Log-loss fora da amostra mede predicao probabilistica operacional, mas ainda nao mede uma aplicacao algoritimica completa.

**Conclusao:** manter como R2 forte. O proximo teste deve variar suavizacao e/ou testar em escala maior para tentar aproximar R3 experimental.

---

## 7. Conclusao C32

```text
C32_PREDICAO_GAPS_OOS_OK
```

Resultado experimental:

```text
dead_count, pair_mask4 e mask8 reduzem log-loss fora da amostra contra spoke_only.
mask8 e o melhor preditor.
pair_mask4 e a melhor opcao compacta.
```

Proximo passo recomendado:

```text
C33 -- sensibilidade de suavizacao e validacao cruzada temporal:
testar lambda = 1, 5, 20, 100
e verificar se a ordem mask8 > pair_mask4 > dead_count persiste.
```
