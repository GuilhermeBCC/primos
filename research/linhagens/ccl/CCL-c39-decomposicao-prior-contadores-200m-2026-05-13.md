---
id: CCL-c39-decomposicao-prior-contadores-200m-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md`
> - **digest da origem:** `42f43baee951aaca…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c39_decomposicao_prior_contadores_200m.py

---
# C39 -- Decomposicao Prior vs Contadores Condicionais em 200M

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor forte.

## Nivel de Rigor

R2 forte.

## Objetivo

Decompor a melhora do treino deslizante observada em C38 entre:

- prior/marginal local com contadores fixos;
- prior fixo com contadores condicionais locais;
- prior local com contadores condicionais locais.

## Hipotese

Se a melhora do treino deslizante vier principalmente de deriva marginal, entao trocar apenas o
prior deve recuperar parte relevante do log-loss. Se vier principalmente de deriva condicional por
assinatura, entao trocar os contadores condicionais deve explicar a maior parte da melhora.

## Predicao

Para `dead_count`, `pair_mask4` e `mask8`, espera-se que a melhoria total possa ser decomposta como:

```txt
melhora_total = melhora_prior + melhora_contadores + interacao
```

com identidade numerica fechando no output.

## Criterio de Sucesso

A hipotese sera apoiada se:

- o ground truth de `pi(200M)` passar;
- a ordem estrita persistir em todos os modos e janelas;
- a decomposicao fechar com erro numerico nulo ou desprezivel;
- a melhora total de `mask8` for positiva.

## Criterio de Fracasso

A hipotese sera enfraquecida se a decomposicao nao fechar, se algum modo quebrar a ordem, ou se a
melhora total de `mask8` desaparecer.

## Configuracao

- Arquivo de validacao: `codigos/c39_decomposicao_prior_contadores_200m.py`
- Resultado bruto: `resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.json`
- Limite: `N = 200_000_000`
- Teste: janelas `10..19`, uma por vez
- Treino fixo: janelas `0..9`
- Treino local/deslizante: 10 janelas anteriores ao teste
- Alpha: `0.50`
- Q: `7071`
- Primos q ativos: `905`
- Lambda: `20`
- Modelos: `marginal`, `spoke_only`, `dead_count`, `pair_mask4`, `mask8`
- Ground truth usado no output: `pi(200M) = 11078937`

## Modos

| Modo | Prior | Contadores condicionais |
|---|---|---|
| `fixed_full` | fixo `0..100M` | fixos `0..100M` |
| `local_prior_fixed_counts` | local/deslizante | fixos `0..100M` |
| `fixed_prior_local_counts` | fixo `0..100M` | locais/deslizantes |
| `local_full` | local/deslizante | locais/deslizantes |

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c39_decomposicao_prior_contadores_200m.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: melhora do treino deslizante vem de prior local ou contadores condicionais locais
arquivo_teorico: resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md
arquivo_teste: codigos/c39_decomposicao_prior_contadores_200m.py
entrada: N=200M; alpha=0.50; Q=7071; lambda=20; janelas 10..19
resultado_esperado: decomposicao fecha e identifica componente dominante
resultado_obtido: contadores condicionais locais explicam quase toda a melhora das assinaturas
status: PASSOU
nivel_rigor: R2 forte
observacoes: resultado experimental; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_200m_reference_ok` | `true` |
| `strict_order_all_modes_all_windows` | `true` |
| `local_full_mask8_loss_better_mean` | `true` |
| `counts_only_mask8_loss_better_mean` | `true` |
| `decomposition_identity_ok` | `true` |

Erro maximo da identidade de decomposicao: `0.0`.

## Agregado por Modo

| Modo | spoke loss | dead_count loss | pair_mask4 loss | mask8 loss | mask8 ganho |
|---|---:|---:|---:|---:|---:|
| `fixed_full` | 3.617227 | 3.310058 | 3.246920 | 2.208791 | 1.408436 |
| `local_prior_fixed_counts` | 3.617215 | 3.309995 | 3.246847 | 2.208239 | 1.408976 |
| `fixed_prior_local_counts` | 3.611591 | 3.292155 | 3.225429 | 2.151390 | 1.460201 |
| `local_full` | 3.611587 | 3.292129 | 3.225393 | 2.151116 | 1.460472 |

## Decomposicao Media da Melhora

Valores em bits de log-loss. Positivo indica melhora contra `fixed_full`.

| Modelo | prior-only loss | counts-only loss | full loss | interaction | prior share | counts share |
|---|---:|---:|---:|---:|---:|---:|
| `dead_count` | 0.000062 | 0.017903 | 0.017929 | -0.000036 | 0.0035 | 0.9985 |
| `pair_mask4` | 0.000073 | 0.021491 | 0.021527 | -0.000037 | 0.0034 | 0.9983 |
| `mask8` | 0.000552 | 0.057401 | 0.057675 | -0.000278 | 0.0096 | 0.9952 |

## Decomposicao por Janela para mask8

| Janela | prior-only | counts-only | full | interaction |
|---:|---:|---:|---:|---:|
| 100M..110M | 0.000000 | 0.000000 | 0.000000 | 0.000000 |
| 110M..120M | 0.000166 | 0.016234 | 0.016372 | -0.000028 |
| 120M..130M | 0.000306 | 0.030946 | 0.031157 | -0.000095 |
| 130M..140M | 0.000422 | 0.044022 | 0.044290 | -0.000154 |
| 140M..150M | 0.000491 | 0.055796 | 0.056069 | -0.000219 |
| 150M..160M | 0.000611 | 0.067033 | 0.067352 | -0.000292 |
| 160M..170M | 0.000744 | 0.078216 | 0.078570 | -0.000391 |
| 170M..180M | 0.000844 | 0.086765 | 0.087158 | -0.000451 |
| 180M..190M | 0.000904 | 0.094297 | 0.094665 | -0.000536 |
| 190M..200M | 0.001030 | 0.100702 | 0.101121 | -0.000611 |

## Interpretacao

O resultado indica que a melhora do treino deslizante em C38 vem quase toda dos contadores
condicionais locais, nao do prior marginal local. Para `mask8`, a melhora media total foi
`0.057675` bits; trocar apenas o prior recuperou `0.000552` bits, enquanto trocar os contadores
recuperou `0.057401` bits.

Isso muda a leitura de C38: a degradacao temporal nao parece ser principalmente uma deriva marginal
simples da distribuicao de gaps. Ela esta concentrada nas frequencias condicionais associadas as
assinaturas (`dead_count`, `pair_mask4`, `mask8`). Em outras palavras, a calibracao local da relacao
entre assinatura e classe de gap muda ao longo do intervalo.

## Red Team

**Possivel contraexemplo:** em outro intervalo ou escala, o prior local pode ter peso maior.

**Risco de artefato:** moderado. A decomposicao usa o mesmo `Q` e o mesmo intervalo global `N=200M`;
ela separa componentes do modelo, mas nao prova mecanismo matematico.

**Risco de benchmark injusto:** baixo para a decomposicao interna, pois todos os modos usam as mesmas
janelas de teste. O modo local usa dados mais proximos, entao a conclusao vale para calibracao local,
nao para extrapolacao longa.

**Metrica mede o avanco real?** Parcialmente. Log-loss mede comportamento preditivo de classes de
gap, nao uma lei geral sobre primos.

**Explicacao alternativa:** os contadores locais podem estar capturando mudancas suaves na
distribuicao condicional dos gaps por tamanho de numero, nao um novo fenomeno independente.

**Conclusao:** manter como R2 forte. A evidencia apoia que a perda temporal residual esta nos
condicionais por assinatura, nao no prior marginal.

## Limitacoes

- Teste restrito a `N=200M`.
- Nao separa quais estados de `mask8` ou quais spokes causam a deriva condicional.
- Nao testa outros tamanhos de janela local.
- Nao prova que a deriva condicional persiste em escalas maiores.

## Estado do Progresso Planejado

- C37 detectou degradacao temporal.
- C38 mostrou que treino deslizante reduz a degradacao.
- C39 mostra que essa recuperacao vem quase toda dos contadores condicionais locais.

## Proximo Passo

C40 deve estimar o horizonte de memoria temporal: comparar janelas de treino locais com tamanhos
`1, 3, 5, 10, 15` anteriores ao teste, medindo log-loss, slope e custo, para descobrir se existe um
tamanho de janela otimo para a calibracao condicional.
