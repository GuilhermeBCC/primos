---
id: CCL-c43-mapa-transicao-alpha-300m-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md`
> - **digest da origem:** `95fc92361660b38e…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c43_mapa_transicao_alpha_300m.py

---
# C43: Mapa da transicao em alpha para horizonte 5 vs 10 em N=300M

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental

## Nivel de Rigor

R2

## Hipotese

Se a mudanca observada em C42 for uma transicao real dependente de `alpha`, entao, ao testar
`alpha = 0.40, 0.50, 0.60` em `N=300M`, a vantagem de log-loss do horizonte local `10` sobre
o horizonte `5` deve diminuir conforme `alpha` aumenta.

## Predicao

O teste deve observar:

- ordem operacional `mask8 > pair_mask4 > dead_count > spoke_only > marginal` fora da amostra;
- `10` ainda melhor que `5` em log-loss para alphas intermediarios, mas com margem decrescente;
- `5` ainda melhor que `10` em eficiencia por registro de treino.

## Criterio de Sucesso

A hipotese sera apoiada se:

- `pi(300M)` passar no ground truth;
- todas as janelas tiverem ordem estrita dos modelos;
- a diferenca `loss(mask8, size5) - loss(mask8, size10)` diminuir ao mover `alpha` de `0.40` para
  `0.60`;
- a eficiencia de `5` permanecer maior que a de `10`.

## Criterio de Fracasso

A hipotese sera enfraquecida se o sinal for instavel entre janelas, se a ordem operacional falhar,
ou se a margem entre `5` e `10` nao mostrar tendencia coerente com `alpha`.

## Configuracao

- `N = 300000000`
- `pi(300M)` esperado: `16252325`
- `pi(300M)` obtido: `16252325`
- `lambda = 20`
- janela base: `10M`
- janelas de teste: `20..29`
- horizontes locais comparados: `5` e `10`
- alphas: `0.40`, `0.50`, `0.60`
- modelos: `marginal`, `spoke_only`, `dead_count`, `pair_mask4`, `mask8`

## Validacao Computacional

- Arquivo: `codigos/c43_mapa_transicao_alpha_300m.py`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c43_mapa_transicao_alpha_300m.py > /tmp/c43_mapa_transicao_alpha_300m.json
```

- Resultado bruto salvo em:
  `resultados/c43_mapa_transicao_alpha_300m_2026-05-13.json`
- Status do programa: `C43_MAPA_TRANSICAO_ALPHA_300M_OK`

Checks:

| Check | Status |
|---|---|
| `pi(300M) = 16252325` | passou |
| ordem estrita em todos os alphas/tamanhos/janelas | passou |
| janelas completas em todos os alphas | passou |
| `5` vence eficiencia em todos os alphas | passou |

## Resultado Agregado

| alpha | Q | q_count | treino | mask8 loss | ganho vs spoke | slope loss | slope ganho | eficiencia |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.40 | 6928 | 887 | 5 | 2.272146 | 1.382507 | 0.008828 | -0.005441 | 0.530825 |
| 0.40 | 6928 | 887 | 10 | 2.267244 | 1.387419 | 0.008617 | -0.005248 | 0.264497 |
| 0.50 | 8660 | 1074 | 5 | 2.210387 | 1.444266 | 0.009550 | -0.006164 | 0.554538 |
| 0.50 | 8660 | 1074 | 10 | 2.206345 | 1.448317 | 0.009227 | -0.005858 | 0.276107 |
| 0.60 | 10392 | 1270 | 5 | 2.148455 | 1.506198 | 0.010717 | -0.007330 | 0.578317 |
| 0.60 | 10392 | 1270 | 10 | 2.146102 | 1.508560 | 0.010054 | -0.006685 | 0.287592 |

## Comparacao 5 vs 10

| alpha | delta loss 5-10 | 5 vence loss | delta ganho 5-10 | 5 vence ganho | eff 5 | eff 10 |
|---:|---:|---:|---:|---:|---:|---:|
| 0.40 | 0.004902 | 0/10 | -0.004912 | 0/10 | 0.530825 | 0.264497 |
| 0.50 | 0.004041 | 0/10 | -0.004051 | 0/10 | 0.554538 | 0.276107 |
| 0.60 | 0.002353 | 2/10 | -0.002363 | 2/10 | 0.578317 | 0.287592 |

## Interpretacao

O intervalo `alpha = 0.40..0.60` ainda nao cruza a transicao: o horizonte `10` continua vencendo
`5` em log-loss medio de `mask8` nos tres pontos.

No entanto, a margem cai de `0.004902` em `alpha=0.40` para `0.002353` em `alpha=0.60`, e o numero
de janelas onde `5` vence sobe de `0/10` para `2/10`. Isso apoia a leitura de C42: a transicao para
empate pratico ou vantagem de `5` deve ocorrer acima de `alpha=0.60`, coerente com o quase empate
observado em `alpha=0.70`.

Em custo-beneficio, `5` permanece superior em todos os pontos porque usa aproximadamente metade dos
registros de treino e entrega eficiencia por milhao de registros cerca de duas vezes maior.

## Red Team

**Possivel contraexemplo:** a transicao pode nao ser monotona entre `0.60` e `0.70`; o C43 nao
testa pontos intermediarios como `0.65`.

**Risco de artefato:** baixo para erro de crivo, pois o output inclui `pi(300M)` e passou. Ainda ha
risco de que a metrica favoreca `10` por maior amostra de treino e nao por memoria temporal real.

**Risco de benchmark injusto:** parcial. O objetivo e comparar log-loss absoluto e eficiencia; como
`10` usa mais dados, a comparacao de log-loss favorece `10`, enquanto a eficiencia corrige parte
desse custo.

**Metrica mede o avanco real?** Parcial. Log-loss fora da amostra mede predicao operacional de gaps,
mas nao prova mecanismo geral sobre primos.

**Explicacao alternativa:** com `alpha` maior, a assinatura `mask8` fica mais informativa e reduz a
necessidade de memoria temporal longa; o empate em `0.70` pode ser saturacao da assinatura, nao uma
mudanca estrutural profunda.

**Conclusao:** manter como R2 e mapear `alpha=0.65` ou repetir desenho deslocado antes de promover
qualquer regra operacional.

## Limitacoes

- Resultado restrito a `N=300M`, `lambda=20`, janelas de `10M` e folds `20..29`.
- Nao inclui shuffle/jitter/bin sensitivity porque a metrica principal e log-loss supervisionado
  fora da amostra, nao informacao mutua/correlacao; ainda assim, controles de desenho temporal
  alternativo continuam recomendados.
- Nao prova lei geral; apenas apoia uma decisao operacional de experimento.

## Proximo Teste

C44 deve testar a fronteira fina entre `0.60` e `0.70`, priorizando `alpha = 0.65` em `N=300M`.
Se o custo permitir, testar `0.625`, `0.65`, `0.675` para estimar o ponto onde
`loss(size5) - loss(size10)` cruza zero.
