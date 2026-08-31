---
id: CCL-c35-reproducao-200m-blocos-paridade-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md`
> - **digest da origem:** `28fa44ff35c5dea4…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c35_reproducao_200m_blocos_paridade.py

---
# C35 -- Reproducao em 200M com Folds de Bloco/Paridade

## Autor

Guilherme Farias Lima

## Status

Resultado experimental validado no escopo operacional restrito.

## Nivel de Rigor

R3 restrito para a afirmacao operacional: em `N=100M` e `N=200M`, com `alpha = 0.50`,
`lambda = 20` e folds de bloco/paridade, a ordem de log-loss permanece estavel.

Nao e R3 para uma teoria geral sobre primos.

## Objetivo

Reproduzir em escala maior o resultado de C34, usando `N = 200M`, `alpha = 0.50` e `lambda = 20`,
comecando por folds de bloco/paridade.

## Hipotese

Se a ordem operacional observada em C34 nao for efeito local de `N=100M`, entao ela deve persistir
em `N=200M` sob folds de bloco/paridade.

## Predicao

Em cada fold, espera-se observar:

```txt
mask8 < pair_mask4 < dead_count < spoke_only < marginal
```

em log-loss, onde menor e melhor.

## Criterio de Sucesso

A hipotese sera apoiada se a ordem estrita persistir nos quatro folds:

- prefixo -> sufixo;
- sufixo -> prefixo;
- janelas pares -> impares;
- janelas impares -> pares.

## Criterio de Fracasso

A hipotese sera enfraquecida se qualquer fold quebrar a ordem, especialmente se `mask8` perder de
`pair_mask4`, ou se `pair_mask4`/`dead_count` deixarem de vencer `spoke_only`.

## Configuracao

- Arquivo de validacao: `codigos/c35_reproducao_200m_blocos_paridade.py`
- Resultado bruto: `resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.json`
- Limite: `N = 200_000_000`
- Janelas: `10_000_000`
- Quantidade de janelas: `20`
- Alpha: `0.50`
- Q: `7071`
- Primos q ativos: `905`
- Lambda: `20`
- Modelos: `marginal`, `spoke_only`, `dead_count`, `pair_mask4`, `mask8`
- Classes de gap: gaps pares ate `512`, com classe `OTHER`
- Ground truth usado no output: `pi(200M) = 11078937`

## Folds Testados

| Grupo | Fold | Treino | Teste |
|---|---|---|---|
| block | `prefix_0_9_to_suffix_10_19` | 0..9 | 10..19 |
| block_reverse | `suffix_10_19_to_prefix_0_9` | 10..19 | 0..9 |
| parity | `even_to_odd` | janelas pares | janelas impares |
| parity | `odd_to_even` | janelas impares | janelas pares |

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c35_reproducao_200m_blocos_paridade.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: ordem operacional de C34 persiste em N=200M com folds de bloco/paridade
arquivo_teorico: resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md
arquivo_teste: codigos/c35_reproducao_200m_blocos_paridade.py
entrada: N=200M, alpha=0.50, Q=7071, lambda=20, 4 folds bloco/paridade
resultado_esperado: mask8 < pair_mask4 < dead_count < spoke_only < marginal em todos os folds
resultado_obtido: ordem estrita preservada em 4/4 folds
status: PASSOU
nivel_rigor: R3 restrito
observacoes: reproducao experimental em segunda escala; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_200m_reference_ok` | `true` |
| `strict_order_all_block_parity_folds` | `true` |
| `mask8_beats_spoke_all_block_parity_folds` | `true` |
| `pair_mask4_beats_spoke_all_block_parity_folds` | `true` |
| `dead_count_beats_spoke_all_block_parity_folds` | `true` |

## Resultado Agregado em Todos os Folds

Valores em bits de log-loss medio.

| Modelo | log-loss medio | desvio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|---:|
| `marginal` | 4.455067 | 0.044363 | -0.906664 | 0/4 |
| `spoke_only` | 3.548404 | 0.047154 | 0.000000 | 0/4 |
| `dead_count` | 3.207619 | 0.067309 | 0.340785 | 4/4 |
| `pair_mask4` | 3.136117 | 0.072856 | 0.412286 | 4/4 |
| `mask8` | 1.998767 | 0.133714 | 1.549636 | 4/4 |

## Resultado por Grupo

| Grupo | folds | ordem estrita | ganho dead_count | ganho pair_mask4 | ganho mask8 |
|---|---:|---:|---:|---:|---:|
| block | 1 | 1/1 | 0.307328 | 0.370470 | 1.409002 |
| block_reverse | 1 | 1/1 | 0.363462 | 0.440967 | 1.647137 |
| parity | 2 | 2/2 | 0.346175 | 0.418854 | 1.571203 |

## Resultado por Fold

| Fold | marginal | spoke_only | dead_count | pair_mask4 | mask8 |
|---|---:|---:|---:|---:|---:|
| `prefix_0_9_to_suffix_10_19` | 4.519697 | 3.617027 | 3.309699 | 3.246558 | 2.208025 |
| `suffix_10_19_to_prefix_0_9` | 4.397309 | 3.486911 | 3.123449 | 3.045944 | 1.839774 |
| `even_to_odd` | 4.464585 | 3.558588 | 3.213776 | 3.144669 | 1.997993 |
| `odd_to_even` | 4.438678 | 3.531087 | 3.183550 | 3.107299 | 1.949277 |

## Interpretacao

O teste reproduz em `N=200M` a ordem operacional observada em C34. Como C34 havia validado a mesma
ordem em `N=100M`, o conjunto C34-C35 satisfaz o criterio de reproducao em duas escalas para a
afirmacao experimental restrita.

O ganho de `mask8` contra `spoke_only` permaneceu alto: `1.549636` bits em media nos quatro folds.
`pair_mask4` tambem permaneceu acima de `dead_count`, sustentando a leitura de que a estrutura
binaria compacta preserva informacao que a contagem pura perde.

## Red Team

**Possivel contraexemplo:** a ordem pode falhar em `N` maior, com janelas menores, com teste em
intervalo completamente posterior ao treino, ou com outra definicao de classes de gap.

**Risco de artefato:** menor que antes, pois agora ha reproducao em duas escalas. Ainda existe risco
de compartilhamento estrutural entre treino e teste dentro do mesmo intervalo global.

**Risco de benchmark injusto:** parcial. Todos os modelos usam os mesmos folds e alvo, mas `mask8`
tem mais estados e maior custo operacional. A leitura precisa permanecer conectada ao custo-beneficio
de C30.

**Metrica mede o avanco real?** Parcialmente. Log-loss fora da amostra mede predicao probabilistica
de classes de gap, nao prova uma lei geral.

**Explicacao alternativa:** `mask8` pode estar quantificando refinamento residual de rodas e
hiperplanos ja implicado pela divisibilidade modular. A contribuicao potencial esta na mensuracao
operacional, compressao e comparacao custo-beneficio dessa assinatura parcial.

**Conclusao:** promover apenas a afirmacao operacional restrita para R3. Manter qualquer extrapolacao
para o problema geral como hipotese.

## Limitacoes

- Apenas quatro folds em `N=200M`.
- Sem leave-one-out em `200M` nesta etapa.
- Sem teste em intervalo posterior independente, como treinar ate `100M` e testar em `100M..200M`
com features calibradas separadamente.
- `mask8` segue mais caro e mais granular que `dead_count` e `pair_mask4`.

## Proximo Passo

C36 deve testar generalizacao temporal mais forte: treinar em `0..100M` e testar em `100M..200M`,
comparando contra o reverso `100M..200M -> 0..100M` e mantendo `alpha = 0.50`, `lambda = 20`.
Esse desenho separa melhor reproducao por escala de generalizacao por direcao temporal.
