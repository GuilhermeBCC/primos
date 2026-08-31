---
id: CCL-c34-folds-alternativos-oos-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md`
> - **digest da origem:** `b3ea64f1f151089e…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c34_folds_alternativos_oos.py

---
# C34 -- Estabilidade OOS por Folds Alternativos

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2.

## Objetivo

Testar se a ordem operacional observada em C32/C33 persiste quando o desenho fora da amostra troca
o rolling-prefix por particoes alternativas de janelas.

## Hipotese

Se a vantagem de `mask8`, `pair_mask4` e `dead_count` nao depender do desenho temporal especifico
de C32/C33, entao a mesma ordem de log-loss deve aparecer em folds disjuntos alternativos.

## Predicao

Com `alpha = 0.50` e `lambda = 20`, espera-se observar em cada fold:

```txt
mask8 < pair_mask4 < dead_count < spoke_only < marginal
```

em log-loss, onde menor e melhor.

## Criterio de Sucesso

A hipotese sera apoiada se a ordem estrita persistir em todos os folds alternativos testados.

## Criterio de Fracasso

A hipotese sera enfraquecida se algum fold quebrar a ordem, especialmente se `mask8` perder de
`pair_mask4`, ou se `pair_mask4`/`dead_count` deixarem de vencer `spoke_only`.

## Configuracao

- Arquivo de validacao: `codigos/c34_folds_alternativos_oos.py`
- Resultado bruto: `resultados/c34_folds_alternativos_oos_2026-05-13.json`
- Limite: `N = 100_000_000`
- Janelas: `10_000_000`
- Quantidade de janelas: `10`
- Alpha: `0.50`
- Q: `5000`
- Primos q ativos: `666`
- Lambda: `20`
- Modelos: `marginal`, `spoke_only`, `dead_count`, `pair_mask4`, `mask8`
- Classes de gap: gaps pares ate `512`, com classe `OTHER`
- Ground truth: `pi(10^8) = 5761455`

## Folds Testados

| Grupo | Fold | Treino | Teste |
|---|---|---|---|
| block | `prefix_0_4_to_suffix_5_9` | 0,1,2,3,4 | 5,6,7,8,9 |
| block_reverse | `suffix_5_9_to_prefix_0_4` | 5,6,7,8,9 | 0,1,2,3,4 |
| parity | `even_to_odd` | 0,2,4,6,8 | 1,3,5,7,9 |
| parity | `odd_to_even` | 1,3,5,7,9 | 0,2,4,6,8 |
| leave_one_out | `leave_one_out_test_k` | todas exceto k | k, para k=0..9 |

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c34_folds_alternativos_oos.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: ordem operacional persiste sob particoes alternativas de janelas
arquivo_teorico: resultados/c34_folds_alternativos_oos_2026-05-13.md
arquivo_teste: codigos/c34_folds_alternativos_oos.py
entrada: N=100M, alpha=0.50, Q=5000, lambda=20, 14 folds alternativos
resultado_esperado: mask8 < pair_mask4 < dead_count < spoke_only < marginal em todos os folds
resultado_obtido: ordem estrita preservada em 14/14 folds
status: PASSOU
nivel_rigor: R2
observacoes: teste operacional fora da amostra; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_100m_reference_ok` | `true` |
| `strict_order_all_alternative_folds` | `true` |
| `mask8_beats_spoke_all_alternative_folds` | `true` |
| `pair_mask4_beats_spoke_all_alternative_folds` | `true` |
| `dead_count_beats_spoke_all_alternative_folds` | `true` |

## Resultado Agregado em Todos os Folds

Valores em bits de log-loss medio.

| Modelo | log-loss medio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|
| `marginal` | 4.396613 | -0.910076 | 0/14 |
| `spoke_only` | 3.486537 | 0.000000 | 0/14 |
| `dead_count` | 3.153313 | 0.333224 | 14/14 |
| `pair_mask4` | 3.062339 | 0.424198 | 14/14 |
| `mask8` | 1.926313 | 1.560223 | 14/14 |

## Resultado por Grupo de Fold

| Grupo | folds | ordem estrita | ganho dead_count | ganho pair_mask4 | ganho mask8 |
|---|---:|---:|---:|---:|---:|
| block | 1 | 1/1 | 0.296342 | 0.376250 | 1.401869 |
| block_reverse | 1 | 1/1 | 0.352969 | 0.451506 | 1.647913 |
| parity | 2 | 2/2 | 0.335843 | 0.427801 | 1.569066 |
| leave_one_out | 10 | 10/10 | 0.334414 | 0.425541 | 1.565521 |

## Interpretacao

O teste apoia a estabilidade da ordem operacional fora da amostra quando o particionamento das
janelas e alterado. O resultado mais relevante e que `mask8`, `pair_mask4` e `dead_count` venceram
`spoke_only` em todos os 14 folds, e a ordem estrita completa foi preservada em todos eles.

Este resultado reduz o risco de que C32/C33 tenham medido apenas um artefato do desenho
rolling-prefix. Ainda assim, a conclusao permanece experimental e limitada a `N=100M`.

## Red Team

**Possivel contraexemplo:** a ordem pode falhar em escala maior, com janelas menores, com classes de
gap diferentes ou quando testada em um intervalo alem de `100M`.

**Risco de artefato:** menor que em C32, pois ha folds por blocos, reversao temporal, paridade de
janelas e leave-one-out. Ainda existe risco de dependencia comum ao mesmo intervalo global.

**Risco de benchmark injusto:** parcial. Todos os modelos usam o mesmo treino/teste e alvo, mas
`mask8` tem mais estados e custo maior. A leitura deve ser combinada com C30.

**Metrica mede o avanco real?** Parcialmente. Log-loss fora da amostra mede predicao de classes de
gap; nao prova uma lei geral sobre primos.

**Explicacao alternativa:** a assinatura `mask8` pode estar quantificando refinamento residual de
rodas/hiperplanos, sem implicar uma estrutura nova independente. A contribuicao potencial segue na
medicao operacional da informacao removida por assinatura parcial.

**Conclusao:** manter como R2 forte. Para R3, exigir reproducao em escala maior, mais pontos de
escala ou metodo alternativo.

## Limitacoes

- Todos os folds pertencem ao mesmo intervalo `N <= 100M`.
- O teste usa `alpha = 0.50` e `lambda = 20`, escolhidos a partir de C33.
- A avaliacao usa classes discretas de gap ate `512` + `OTHER`.
- `mask8` continua tendo maior custo e maior numero de estados.

## Proximo Passo

C35 deve testar reproducao em escala maior ou em mais pontos de escala. Uma rota natural e repetir a
configuracao candidata `alpha = 0.50`, `lambda = 20` em `N = 200M` com folds por bloco/paridade,
ou, se o custo for alto, executar primeiro `N = 150M` como teste intermediario.
