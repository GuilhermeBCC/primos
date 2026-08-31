---
id: CCL-c40-horizonte-memoria-temporal-200m-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md`
> - **digest da origem:** `b7eefb8f45c59495…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c40_horizonte_memoria_temporal_200m.py

---
# C40 -- Horizonte de Memoria Temporal em 200M

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor forte.

## Nivel de Rigor

R2 forte.

## Objetivo

Estimar o horizonte de memoria temporal para calibracao condicional das assinaturas, comparando
janelas locais de treino imediatamente anteriores ao teste:

```txt
1, 3, 5, 10, 15 janelas
```

## Hipotese

Se a calibracao condicional tem memoria local finita, entao existe um tamanho de janela que melhora
log-loss sem diluir o sinal com passado distante. Janelas muito curtas devem ter maior variancia;
janelas muito longas podem piorar por incluir condicionais menos locais.

## Predicao

Espera-se observar um tradeoff:

- janelas curtas com melhor custo-beneficio;
- janelas intermediarias com melhor log-loss;
- janelas longas com slope mais suave, mas possivel perda de adaptacao local.

## Criterio de Sucesso

A hipotese sera apoiada se:

- `pi(200M)` bater com o ground truth;
- a ordem estrita persistir em todos os tamanhos e janelas;
- houver diferenca mensuravel entre os horizontes de treino;
- o melhor horizonte por log-loss nao for necessariamente o melhor por custo.

## Criterio de Fracasso

A hipotese sera enfraquecida se todos os horizontes forem indistinguiveis, se a ordem quebrar em
algum tamanho, ou se o resultado for explicado apenas por custo sem mudanca de log-loss.

## Configuracao

- Arquivo de validacao: `codigos/c40_horizonte_memoria_temporal_200m.py`
- Resultado bruto: `resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.json`
- Limite: `N = 200_000_000`
- Testes posteriores: janelas `10..19`
- Janelas comuns para comparacao justa entre todos os tamanhos: `15..19`
- Tamanho da janela: `10_000_000`
- Tamanhos de treino: `1, 3, 5, 10, 15`
- Alpha: `0.50`
- Q: `7071`
- Primos q ativos: `905`
- Lambda: `20`
- Ground truth usado no output: `pi(200M) = 11078937`

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c40_horizonte_memoria_temporal_200m.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: existe horizonte local de memoria para calibracao condicional
arquivo_teorico: resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md
arquivo_teste: codigos/c40_horizonte_memoria_temporal_200m.py
entrada: N=200M; alpha=0.50; Q=7071; lambda=20; treino local 1,3,5,10,15 janelas
resultado_esperado: ordem preservada e tradeoff log-loss/custo entre horizontes
resultado_obtido: ordem preservada; melhor log-loss em 5 janelas no conjunto completo e 10 nas janelas comuns
status: PASSOU
nivel_rigor: R2 forte
observacoes: resultado experimental; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_200m_reference_ok` | `true` |
| `strict_order_all_sizes_all_windows` | `true` |
| `all_sizes_have_common_windows` | `true` |

## Todos os Testes Disponiveis

Para `1,3,5,10`, sao 10 folds; para `15`, sao 5 folds, pois so ha 15 janelas anteriores a partir
do teste `150M..160M`.

| Treino | folds | dead loss | pair loss | mask8 loss | mask8 gain | slope loss | slope ganho | treino M | eff |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 10 | 3.291562 | 3.225855 | 2.177760 | 1.433657 | 0.017604 | -0.011687 | 0.534 | 2.685497 |
| 3 | 10 | 3.288739 | 3.222045 | 2.149650 | 1.461085 | 0.017246 | -0.011349 | 1.608 | 0.908379 |
| 5 | 10 | 3.288738 | 3.221751 | 2.144781 | 1.465909 | 0.016625 | -0.010754 | 2.694 | 0.544135 |
| 10 | 10 | 3.292129 | 3.225393 | 2.151116 | 1.460472 | 0.013759 | -0.008159 | 5.491 | 0.265974 |
| 15 | 5 | 3.316941 | 3.249674 | 2.198002 | 1.428997 | 0.009685 | -0.005104 | 8.256 | 0.173081 |

Leitura do conjunto completo:

- melhor `mask8` log-loss: treino de `5` janelas (`2.144781`);
- maior ganho `mask8` vs spoke: treino de `5` janelas (`1.465909`);
- melhor eficiencia por milhao de registros: treino de `1` janela (`2.685497`).

## Comparacao Justa em Janelas Comuns

Comparacao restrita a `150M..200M`, onde todos os tamanhos `1,3,5,10,15` sao avaliaveis.

| Treino | folds | dead loss | pair loss | mask8 loss | mask8 gain | slope loss | slope ganho | treino M | eff |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 5 | 3.314129 | 3.248111 | 2.221706 | 1.404393 | 0.013888 | -0.008735 | 0.529 | 2.656540 |
| 3 | 5 | 3.311040 | 3.244155 | 2.192623 | 1.432743 | 0.013947 | -0.008838 | 1.591 | 0.900314 |
| 5 | 5 | 3.310573 | 3.243368 | 2.186264 | 1.438972 | 0.013824 | -0.008673 | 2.662 | 0.540520 |
| 10 | 5 | 3.311917 | 3.244452 | 2.185272 | 1.440257 | 0.012425 | -0.007328 | 5.388 | 0.267307 |
| 15 | 5 | 3.316941 | 3.249674 | 2.198002 | 1.428997 | 0.009685 | -0.005104 | 8.256 | 0.173081 |

Leitura nas janelas comuns:

- melhor `mask8` log-loss: treino de `10` janelas (`2.185272`);
- treino de `5` janelas fica quase empatado (`2.186264`) com metade do custo;
- treino de `15` janelas reduz o slope, mas piora log-loss medio;
- treino de `1` janela tem melhor eficiencia bruta, mas pior log-loss.

## Interpretacao

O C40 indica que a memoria temporal util nao e monotonicamente melhor com mais passado. O horizonte
de `5` janelas vence no conjunto completo, enquanto `10` vence por margem pequena nas janelas comuns.
O horizonte de `15` suaviza a degradacao, mas parece diluir a calibracao local e piora o log-loss.

Em termos operacionais, `5` janelas aparece como ponto custo-beneficio mais promissor: fica quase no
melhor log-loss comum, usa cerca de metade dos registros de `10` janelas e supera claramente `1` e
`3` em qualidade.

## Red Team

**Possivel contraexemplo:** em escala maior, o horizonte otimo pode mudar.

**Risco de artefato:** moderado. O horizonte `15` tem apenas 5 folds disponiveis, por isso a leitura
principal deve usar a tabela de janelas comuns.

**Risco de benchmark injusto:** parcial. Tamanhos maiores usam mais dados e maior custo; por isso a
tabela inclui eficiencia por milhao de registros.

**Metrica mede o avanco real?** Parcialmente. Log-loss mede calibracao operacional de classes de gap,
nao prova uma lei geral.

**Explicacao alternativa:** o melhor horizonte pode refletir equilibrio estatistico entre variancia
e deriva local, nao uma propriedade aritmetica profunda.

**Conclusao:** manter como R2 forte. O horizonte de `5` janelas e candidato operacional; `10` e
candidato conservador quando o objetivo e minimizar log-loss nas janelas comuns.

## Limitacoes

- Teste restrito a `N=200M`.
- `15` janelas tem apenas 5 folds no intervalo disponivel.
- O custo mede registros/estados, nao tempo de CPU/memoria real por modo.
- Nao testa horizontes intermediarios como `7` ou `8`.

## Estado do Progresso Planejado

- C39 mostrou que a recuperacao vem dos contadores condicionais locais.
- C40 estima o tamanho de memoria desses contadores.
- O resultado sugere uma rota operacional: usar `5` janelas para custo-beneficio e `10` para minimo
log-loss conservador.

## Proximo Passo

C41 deve testar os candidatos `5` e `10` em uma escala maior ou em um desenho deslocado. Se `N=300M`
for viavel, usar treino local de `5` e `10` janelas em testes `200M..300M`; se nao, rodar um teste
mais leve em `N=250M` com as mesmas metricas.
