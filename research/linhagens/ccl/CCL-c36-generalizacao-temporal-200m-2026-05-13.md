---
id: CCL-c36-generalizacao-temporal-200m-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md`
> - **digest da origem:** `17583521db2f8a2a…`
> - **o original declara:** *"status: PASSOU"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c36_generalizacao_temporal_200m.py

---
# C36 -- Generalizacao Temporal Forte em 200M

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor forte.

## Nivel de Rigor

R2 forte para generalizacao temporal em `N=200M`.

Observacao: a ordem operacional ja tinha R3 restrito no escopo C34-C35. C36 isola a pergunta
temporal, mas usa dois folds em uma escala, portanto nao amplia sozinho a classificacao geral.

## Objetivo

Testar generalizacao temporal mais forte treinando em uma metade do intervalo e testando na outra:

- treino `0..100M` -> teste `100M..200M`;
- treino `100M..200M` -> teste `0..100M`.

## Hipotese

Se a assinatura parcial de hiperplanos generaliza temporalmente dentro de `N=200M`, entao a ordem de
log-loss deve persistir quando treino e teste ficam em metades disjuntas do intervalo.

## Predicao

Em ambos os sentidos temporais, espera-se observar:

```txt
mask8 < pair_mask4 < dead_count < spoke_only < marginal
```

em log-loss, onde menor e melhor.

## Criterio de Sucesso

A hipotese sera apoiada se a ordem estrita persistir nos dois sentidos temporais e se `mask8`,
`pair_mask4` e `dead_count` vencerem `spoke_only` em ambos.

## Criterio de Fracasso

A hipotese sera enfraquecida se a ordem quebrar em qualquer direcao, especialmente no sentido
forward `0..100M -> 100M..200M`.

## Configuracao

- Arquivo de validacao: `codigos/c36_generalizacao_temporal_200m.py`
- Resultado bruto: `resultados/c36_generalizacao_temporal_200m_2026-05-13.json`
- Limite: `N = 200_000_000`
- Janelas: `10_000_000`
- Alpha: `0.50`
- Q: `7071`
- Primos q ativos: `905`
- Lambda: `20`
- Modelos: `marginal`, `spoke_only`, `dead_count`, `pair_mask4`, `mask8`
- Classes de gap: gaps pares ate `512`, com classe `OTHER`
- Ground truth usado no output: `pi(200M) = 11078937`

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c36_generalizacao_temporal_200m.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: ordem operacional generaliza entre metades temporais de N=200M
arquivo_teorico: resultados/c36_generalizacao_temporal_200m_2026-05-13.md
arquivo_teste: codigos/c36_generalizacao_temporal_200m.py
entrada: N=200M, alpha=0.50, Q=7071, lambda=20, folds forward/reverse
resultado_esperado: mask8 < pair_mask4 < dead_count < spoke_only < marginal nos dois sentidos
resultado_obtido: ordem estrita preservada em 2/2 sentidos temporais
status: PASSOU
nivel_rigor: R2 forte
observacoes: teste temporal focal; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_200m_reference_ok` | `true` |
| `strict_order_both_temporal_directions` | `true` |
| `mask8_beats_spoke_both_temporal_directions` | `true` |
| `pair_mask4_beats_spoke_both_temporal_directions` | `true` |
| `dead_count_beats_spoke_both_temporal_directions` | `true` |

## Resultado Agregado

Valores em bits de log-loss medio.

| Modelo | log-loss medio | desvio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|---:|
| `marginal` | 4.458503 | 0.061194 | -0.906534 | 0/2 |
| `spoke_only` | 3.551969 | 0.065058 | 0.000000 | 0/2 |
| `dead_count` | 3.216574 | 0.093125 | 0.335395 | 2/2 |
| `pair_mask4` | 3.146251 | 0.100307 | 0.405719 | 2/2 |
| `mask8` | 2.023900 | 0.184126 | 1.528070 | 2/2 |

## Resultado por Sentido Temporal

| Sentido | marginal | spoke_only | dead_count | pair_mask4 | mask8 |
|---|---:|---:|---:|---:|---:|
| `0..100M -> 100M..200M` | 4.519697 | 3.617027 | 3.309699 | 3.246558 | 2.208025 |
| `100M..200M -> 0..100M` | 4.397309 | 3.486911 | 3.123449 | 3.045944 | 1.839774 |

## Ganho contra Spoke

| Sentido | dead_count | pair_mask4 | mask8 |
|---|---:|---:|---:|
| `0..100M -> 100M..200M` | 0.307328 | 0.370470 | 1.409002 |
| `100M..200M -> 0..100M` | 0.363462 | 0.440967 | 1.647137 |

## Assimetria Temporal

O sentido forward foi mais dificil que o reverso para todos os modelos. A diferenca de log-loss
forward menos reverse foi:

| Modelo | diferenca de log-loss |
|---|---:|
| `marginal` | 0.122388 |
| `spoke_only` | 0.130116 |
| `dead_count` | 0.186249 |
| `pair_mask4` | 0.200614 |
| `mask8` | 0.368252 |

Apesar dessa assimetria, a ordem relativa dos modelos permaneceu a mesma nos dois sentidos.

## Interpretacao

O teste apoia a generalizacao temporal da ordem operacional dentro de `N=200M`. A parte mais
importante e que o sentido `0..100M -> 100M..200M`, que representa extrapolacao para intervalo
posterior, preservou a hierarquia completa.

Tambem ha um sinal de assimetria temporal: o reverso foi mais facil. Isso nao invalida a ordem, mas
mostra que a dificuldade absoluta muda entre metades do intervalo. Esse ponto precisa ser controlado
antes de qualquer extrapolacao forte.

## Red Team

**Possivel contraexemplo:** em intervalos mais altos, o sentido forward pode degradar mais que o
reverso ou quebrar a ordem.

**Risco de artefato:** moderado. Treino e teste sao metades disjuntas, mas ainda pertencem ao mesmo
intervalo global e usam o mesmo `Q` definido por `N=200M`.

**Risco de benchmark injusto:** parcial. Todos os modelos usam os mesmos folds, mas `mask8` tem mais
estados e maior custo operacional.

**Metrica mede o avanco real?** Parcialmente. Log-loss mede predicao de classes de gap, nao uma
propriedade geral demonstrada dos primos.

**Explicacao alternativa:** a assinatura `mask8` pode estar codificando refinamento modular esperado
pelas rodas/hiperplanos, e a contribuicao experimental esta em medir a transferencia temporal dessa
informacao.

**Conclusao:** manter C36 como R2 forte. O resultado reforca C35, mas a assimetria temporal sugere
novo teste em intervalos deslocados ou maior escala antes de ampliar o status.

## Limitacoes

- Apenas dois sentidos temporais em uma escala.
- O `Q` e definido por `N=200M`; nao foi recalibrado por metade de treino.
- Nao testa `200M..300M` ou outro intervalo posterior independente.
- A assimetria temporal aparece no log-loss absoluto e deve ser investigada.

## Proximo Passo

C37 deve testar estabilidade por janela posterior: treinar em `0..100M` e avaliar separadamente cada
janela `100M..110M`, `110M..120M`, ..., `190M..200M`, medindo se a ordem persiste e se o ganho
degrada com a distancia temporal.
