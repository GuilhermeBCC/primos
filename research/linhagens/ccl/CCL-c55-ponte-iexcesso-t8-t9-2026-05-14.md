---
id: CCL-c55-ponte-iexcesso-t8-t9-2026-05-14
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md`
> - **digest da origem:** `b6a179828d4a6210…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c55_ponte_iexcesso_t8_t9.py

---
# C55: Ponte entre I_excesso(C51) e T8/T9

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental / Ponte Teorica Operacional

## Nivel de Rigor

R2. A ponte e formal nas definicoes, mas os valores numericos herdam a limitacao amostrada de C50.

## Objetivo

Conectar a decomposicao de C51 com a linguagem de T8/T9:

- T8: bits removidos pela assinatura parcial;
- T9: bits removidos por hiperplano usado;
- C51: `I_excesso`, isto e, ganho real da assinatura descontando controles negativos.

## Hipotese

Se `I_excesso` de C51 mede a parte do ganho que sobrevive aos controles negativos, entao ele pode ser
interpretado como o analogo operacional de "bits removidos pela assinatura" em T8. Dividindo por
`q_count`, obtemos o analogo operacional de T9: bits removidos por primo `q` ativo.

## Definicoes Operacionais

Para um horizonte `k`, seja:

```txt
L_spoke(k) = log-loss do modelo spoke_only
L_real(k)  = log-loss da mask8 real
L_ctrl(k)  = log-loss da mask8 embaralhada pareada por spoke
```

Definimos:

```txt
B_raw(k)     = L_spoke(k) - L_real(k)
B_ctrl(k)    = L_spoke(k) - E[L_ctrl(k)]
B_excesso(k) = B_raw(k) - B_ctrl(k)
```

Assim:

```txt
B_excesso(k)
```

e o analogo operacional de:

```txt
H(Y | spoke) - H(Y | spoke, mask8)
```

descontado pelo controle negativo.

Para T9:

```txt
B_excesso_por_q(k) = B_excesso(k) / q_count
```

onde `q_count` e o numero de primos `q` ativos usados na assinatura.

## Validacao Computacional

- Script: `codigos/c55_ponte_iexcesso_t8_t9.py`
- Entradas:
  - `resultados/c50_controle_negativo_mask8_300m_2026-05-14.json`
  - `resultados/c51_decomposicao_mask8_horizonte_2026-05-14.json`
  - `resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c55_ponte_iexcesso_t8_t9.py > /tmp/c55_ponte_iexcesso_t8_t9.json
```

- Resultado salvo:
  `resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.json`
- Status: `C55_PONTE_IEXCESSO_T8_T9_OK`

Checks:

| Check | Status |
|---|---|
| C50 OK | passou |
| C51 OK | passou |
| C52 OK | passou |
| mesmo alpha em C50/C51 | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| `B_excesso/q_count > 0` nos dois horizontes | passou |
| massa explica mais de 90% do ganho de horizonte | passou |
| baseline do controle nao e positivo nos dois horizontes | passou |

## Configuracao

| parametro | valor |
|---|---:|
| `N` | 300000000 |
| `alpha` | 0.675 |
| `Q` | 11691 |
| `q_count` | 1400 |
| registros amostrados em C50 | 900000 |
| seeds em C50 | 20 |

## Bits Removidos Pela Assinatura

Controle: shuffle pareado por `spoke`.

| horizonte | `B_raw` | `B_ctrl` | `B_excesso` | `B_excesso/q_count` |
|---:|---:|---:|---:|---:|
| 5 | 1.443462 | -0.119942 | 1.563403 | 0.001116717 |
| 10 | 1.487089 | -0.078390 | 1.565478 | 0.001118199 |

Interpretacao:

- `B_raw` e o ganho observado de `mask8` real contra `spoke_only`;
- `B_ctrl` e o ganho esperado de uma assinatura com mesma marginal pareada por `spoke`, mas sem
  associacao real com o alvo;
- `B_excesso` e a parte que sobrevive ao controle negativo;
- `B_excesso/q_count` e o analogo operacional de T9.

O valor por `q` e pequeno, como esperado para uma assinatura composta por muitos hiperplanos. O ganho
total e grande porque a assinatura agrega muitos hiperplanos fracos.

## Bits Ganhos Por Massa Estatistica

Separacao de horizonte, herdada de C51:

| componente | valor | por `q` |
|---|---:|---:|
| `H_real = L_real(5)-L_real(10)` | 0.045089 | 0.000032206 |
| `H_massa = E[L_ctrl(5)-L_ctrl(10)]` | 0.043014 | 0.000030724 |
| `H_residuo` | 0.002075 | 0.000001482 |

Proporcoes:

| componente | parcela |
|---|---:|
| massa estatistica | 95.40% |
| residuo estrutural | 4.60% |

Interpretacao: a maior parte do ganho de passar de horizonte `5` para `10` nao deve ser contada como
bits removidos pela assinatura. Ela e melhor tratada como ganho por massa estatistica de treino.

## Conexao Com T8

T8 define:

```txt
I(Y; X) = H(Y) - H(Y | X)
```

No desenho operacional OOS, a quantidade analoga e:

```txt
L_base - L_modelo
```

Como o baseline estrutural e `spoke_only`, a assinatura informativa relevante e:

```txt
L_spoke - L_mask8
```

Mas C50 mostrou que parte de qualquer ganho pode vir de marginais/cardinalidade. Portanto C55 recomenda
usar:

```txt
B_excesso = (L_spoke - L_mask8_real) - (L_spoke - E[L_mask8_ctrl])
```

como estimador operacional controlado dos bits removidos pela assinatura.

## Conexao Com T9

T9 pergunta por eficiencia:

```txt
bits removidos / hiperplanos usados
```

No C55:

```txt
B_excesso_por_q = B_excesso / q_count
```

Para `alpha=0.675`:

```txt
B_excesso_por_q ~= 0.00112 bits por q ativo
```

Isso sugere uma assinatura de muitos hiperplanos com contribuicoes individuais pequenas, mas com
efeito agregado grande e robusto contra controle.

## Conclusao

C55 converte a conclusao experimental de C51 em linguagem T8/T9:

> `mask8` remove aproximadamente `1.56` bits operacionais de incerteza sobre classes locais de gaps,
> apos descontar o controle negativo pareado por `spoke`. Isso equivale a cerca de `0.00112` bits por
> primo `q` ativo em `alpha=0.675`, no desenho amostrado de C50.

A vantagem do horizonte `10` nao deve ser misturada com esse valor: cerca de `95.4%` dela e explicada
por massa estatistica de treino.

## Red Team

**Possivel contraexemplo:** uma avaliacao full-data pode alterar a magnitude de `B_excesso` e
`B_excesso/q_count`.

**Risco de artefato:** medio para a magnitude, baixo para o sinal positivo contra controle no desenho
C50.

**Risco de benchmark injusto:** mitigado parcialmente pela separacao entre `B_excesso` e `H_massa`.

**Metrica mede o avanco real?** Parcial. E uma ponte operacional baseada em log-loss OOS, nao uma
estimativa exata de informacao mutua full-data.

**Conclusao:** manter R2. A ponte e conceitualmente forte, mas a promocao para R3 requer repetir em
`alpha=0.70`, outra escala ou full-data.

## Proximo Passo

C56 deve transformar esta ponte em uma proposicao formal:

```txt
Definicao: informacao operacional controlada da assinatura.
Proposicao: se B_excesso > 0 contra controle pareado, a assinatura remove incerteza operacional alem
das marginais preservadas.
```

Depois, C53 ou C54 devem reproduzir a magnitude em `alpha=0.70` ou full-data.
