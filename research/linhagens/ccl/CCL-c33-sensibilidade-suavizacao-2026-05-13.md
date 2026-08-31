---
id: CCL-c33-sensibilidade-suavizacao-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md`
> - **digest da origem:** `29d6c1faf329728e…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c33_sensibilidade_suavizacao.py

---
# C33 -- Sensibilidade de Suavizacao na Predicao OOS de Gaps

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2.

## Objetivo

Testar se a ordem operacional observada em C32 persiste quando a suavizacao condicional varia em
`lambda = 1, 5, 20, 100`, mantendo as mesmas janelas fora da amostra.

## Hipotese

Se a vantagem das assinaturas de hiperplanos sobre `spoke_only` nao for artefato de uma suavizacao
especifica, entao a ordem de log-loss fora da amostra deve persistir quando `lambda` varia.

## Predicao

Nas mesmas janelas de C32, espera-se observar:

```txt
mask8 < pair_mask4 < dead_count < spoke_only < marginal
```

em log-loss medio por fold, onde menor log-loss indica melhor predicao.

## Criterio de Sucesso

A hipotese sera apoiada se a ordem estrita acima persistir para todos os `alpha`, todos os
`lambda` e todos os folds fora da amostra.

## Criterio de Fracasso

A hipotese sera enfraquecida se a ordem depender de um lambda especifico, se `mask8` perder de
`pair_mask4` ou se `pair_mask4`/`mask8` deixarem de vencer `spoke_only` em algum fold.

## Configuracao

- Arquivo de validacao: `codigos/c33_sensibilidade_suavizacao.py`
- Resultado bruto: `resultados/c33_sensibilidade_suavizacao_2026-05-13.json`
- Limite: `N = 100_000_000`
- Janelas: `10_000_000`
- Folds de teste: janelas `5, 6, 7, 8, 9`
- Treino: janelas anteriores ao fold de teste
- Alphas: `0.07, 0.28, 0.50`
- Lambdas: `1, 5, 20, 100`
- Modelos: `marginal`, `spoke_only`, `dead_count`, `pair_mask4`, `mask8`
- Classes de gap: gaps pares ate `512`, com classe `OTHER`
- Ground truth: `pi(10^8) = 5761455`

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c33_sensibilidade_suavizacao.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: ordem operacional de C32 persiste sob variacao de lambda
arquivo_teorico: resultados/c33_sensibilidade_suavizacao_2026-05-13.md
arquivo_teste: codigos/c33_sensibilidade_suavizacao.py
entrada: N=100M, alphas=(0.07,0.28,0.50), lambdas=(1,5,20,100), folds=(5..9)
resultado_esperado: mask8 < pair_mask4 < dead_count < spoke_only < marginal
resultado_obtido: ordem estrita preservada em todos os alpha/lambda/folds
status: PASSOU
nivel_rigor: R2
observacoes: resultado operacional fora da amostra; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_100m_reference_ok` | `true` |
| `strict_order_all_folds_all_lambdas` | `true` |
| `mask8_beats_spoke_all_folds_all_lambdas` | `true` |
| `pair_mask4_beats_spoke_all_folds_all_lambdas` | `true` |

## Resultados Agregados

Valores em bits de log-loss medio. Menor e melhor.

### alpha = 0.07, Q = 700

| lambda | marginal | spoke_only | dead_count | pair_mask4 | mask8 | ganho mask8 vs spoke |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 4.460558 | 3.554299 | 3.399378 | 3.245227 | 2.536738 | 1.017561 |
| 5 | 4.460558 | 3.554273 | 3.399218 | 3.244907 | 2.534226 | 1.020048 |
| 20 | 4.460558 | 3.554266 | 3.399187 | 3.244848 | 2.534370 | 1.019896 |
| 100 | 4.460558 | 3.554337 | 3.399729 | 3.245940 | 2.546656 | 1.007681 |

### alpha = 0.28, Q = 2800

| lambda | marginal | spoke_only | dead_count | pair_mask4 | mask8 | ganho mask8 vs spoke |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 4.460558 | 3.554299 | 3.309768 | 3.195400 | 2.271892 | 1.282406 |
| 5 | 4.460558 | 3.554273 | 3.309590 | 3.195019 | 2.269075 | 1.285198 |
| 20 | 4.460558 | 3.554266 | 3.309536 | 3.194889 | 2.268898 | 1.285369 |
| 100 | 4.460558 | 3.554337 | 3.310010 | 3.195785 | 2.280216 | 1.274121 |

### alpha = 0.50, Q = 5000

| lambda | marginal | spoke_only | dead_count | pair_mask4 | mask8 | ganho mask8 vs spoke |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 4.460558 | 3.554299 | 3.249339 | 3.167023 | 2.118598 | 1.435700 |
| 5 | 4.460558 | 3.554273 | 3.249112 | 3.166571 | 2.115097 | 1.439176 |
| 20 | 4.460558 | 3.554266 | 3.249005 | 3.166325 | 2.113958 | 1.440308 |
| 100 | 4.460558 | 3.554337 | 3.249360 | 3.166881 | 2.122787 | 1.431549 |

## Interpretacao

O teste apoia a leitura de que a ordem observada em C32 nao depende de uma escolha pontual de
suavizacao. O ganho de `mask8` sobre `spoke_only` permanece grande em todos os regimes testados,
e `pair_mask4` permanece como representacao intermediaria superior a `dead_count`.

O melhor resultado numerico apareceu em `alpha = 0.50`, `lambda = 20`, com log-loss medio
`2.113958` para `mask8` e ganho medio de `1.440308` bits contra `spoke_only`.

## Red Team

**Possivel contraexemplo:** uma escala maior ou uma particao temporal diferente pode alterar a ordem.

**Risco de artefato:** baixo para a escolha de lambda testada, pois a ordem persiste entre `1` e
`100`; ainda existe risco ligado ao desenho das janelas e ao limite `N=100M`.

**Risco de benchmark injusto:** parcial. Todos os modelos usam as mesmas janelas e mesmo alvo, mas
`mask8` tem mais estados e maior custo operacional. C30 mede parte desse custo-beneficio.

**Metrica mede o avanco real?** Parcialmente. Log-loss fora da amostra mede predicao probabilistica
de classes de gap, mas nao mede diretamente descoberta teorica sobre primos.

**Explicacao alternativa:** `mask8` pode estar capturando refinamento conhecido de classes
residuais/rodas em vez de um novo fenomeno independente. A contribuicao potencial esta na
quantificacao operacional da assinatura parcial de hiperplanos.

**Conclusao:** manter como R2 promissor; nao promover para R3 sem reproducao em escala maior,
particoes alternativas ou metodo independente.

## Limitacoes

- Teste restrito a `N=100M`.
- A avaliacao usa janelas sequenciais de tamanho fixo.
- O resultado e experimental, nao uma prova geral.
- `mask8` tem mais estados e custo maior que `dead_count` e `pair_mask4`.

## Proximo Passo

C34 deve testar estabilidade fora da amostra sob desenho alternativo de folds: por exemplo, treino
em janelas pares e teste em janelas impares, ou treino em prefixo e teste em blocos deslocados,
mantendo `alpha = 0.50` e `lambda = 20` como configuracao operacional candidata.
