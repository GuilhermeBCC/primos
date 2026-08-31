---
id: CCL-residual-projecoes-qprimorial-v1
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/residual_projecoes_qprimorial_v1.md`
> - **digest da origem:** `5c6d8aa98e25bb4b…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_residual_projecoes_qprimorial.py

---
# Residual Primo menos Squarefree Composto nas Projecoes Q Primoriais

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Contribuicao tecnica do assistente Codex: formulacao do teste de estabilidade, validacao computacional e sintese dos resultados.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
codigos/testar_residual_projecoes_qprimorial.py
```

Relatorio gerado:

```text
resultados/residual_projecoes_qprimorial_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/relacao_quadrado_primo/codigos/testar_residual_projecoes_qprimorial.py
```

---

## Pergunta

A etapa anterior mostrou que `Q2310` separa melhor o fundo `squarefree` dos `nao-squarefree` do que separa diretamente primos de `squarefree compostos`.

A pergunta desta rodada foi:

```text
O residual primos - squarefree compostos permanece estavel em janelas maiores
e se projeta coerentemente em Q30 <- Q210 <- Q2310 <- Q30030?
```

O residual medido foi:

```text
R_M = distribuicao_QM(primos) - distribuicao_QM(squarefree compostos)
```

---

## Protocolo

```text
limite = 20.000.000
corte de estabilidade = 24.000
janela = 2.000.000
dominios = Q30, Q210, Q2310, Q30030
```

Foram usados dois testes:

```text
1. Teste intrinseco:
   cada Q_M usa seu proprio universo U_M, isto e, gcd(n,M)=1.

2. Teste de projecao:
   todos os Q_M usam o mesmo universo U30030.
```

O segundo teste separa a pergunta algebraica de projecao da mudanca de populacao causada por trocar `U_M`.

---

## Resultado 1: a projecao e coerente

No universo comum `U30030`, a projecao fechou com erro numerico zero dentro da precisao impressa:

| projecao | TV projetado | TV direto | erro de projecao | retencao de sinal |
|---|---:|---:|---:|---:|
| Q30030 -> Q2310 | 0.000792 | 0.000792 | 0.000000000000 | 0.249684 |
| Q2310 -> Q210 | 0.000205 | 0.000205 | 0.000000000000 | 0.259376 |
| Q210 -> Q30 | 0.000116 | 0.000116 | 0.000000000000 | 0.564788 |
| Q30030 -> Q210 | 0.000205 | 0.000205 | 0.000000000000 | 0.064762 |
| Q30030 -> Q30 | 0.000116 | 0.000116 | 0.000000000000 | 0.036577 |

Leitura:

- a hierarquia `Q30 <- Q210 <- Q2310 <- Q30030` esta correta como projecao modular;
- `Q30030` contem mais detalhe fino;
- ao projetar `Q30030` para dominios menores, grande parte do residual fino se cancela;
- somente `24,97%` do sinal total de `Q30030` permanece em `Q2310`;
- somente `3,66%` permanece em `Q30`.

Isto mostra que a coerencia algebraica existe, mas o residual fino nao desce inteiro para os dominios menores.

---

## Resultado 2: estabilidade ainda nao foi confirmada

No teste intrinseco, as janelas de `2.000.000` produziram:

| dominio | celulas | TV total | TV media janela | distancia media ao total | cos media | cos min |
|---|---:|---:|---:|---:|---:|---:|
| Q30 | 2 | 0.000128 | 0.000290 | 0.000238 | 0.400000 | -1.000000 |
| Q210 | 6 | 0.000193 | 0.001153 | 0.001130 | 0.232346 | -0.588760 |
| Q2310 | 30 | 0.000777 | 0.004663 | 0.004655 | 0.159100 | -0.086157 |
| Q30030 | 180 | 0.003171 | 0.013952 | 0.013524 | 0.224779 | 0.051339 |

Leitura:

- a `TV media janela` e maior que a `TV total` em todos os dominios;
- a `distancia media ao total` fica perto da propria amplitude de cada janela;
- isso indica cancelamento entre janelas;
- o cosseno medio baixo indica que o vetor residual de cada janela ainda nao aponta de forma consistente para o vetor acumulado;
- `Q30030` evita inversao forte de sinal no cosseno minimo, mas ainda tem distancia grande ao total.

Portanto, com limite `20M` e janelas de `2M`, o residual nao deve ser tratado como assinatura estavel de alta resolucao.

---

## Resultado 3: Q30030 amplia o residual, mas tambem amplia o ruido

No universo comum `U30030`, a amplitude total cresce com a resolucao:

| dominio | celulas | TV total |
|---|---:|---:|
| Q30 | 2 | 0.000116 |
| Q210 | 6 | 0.000205 |
| Q2310 | 30 | 0.000792 |
| Q30030 | 180 | 0.003171 |

`Q30030` mostra mais residual porque tem mais celulas e mais graus de liberdade. Mas a estabilidade por janela ainda nao acompanha esse ganho.

Em termos operacionais:

```text
Q30030 aumenta a resolucao.
Q30030 tambem aumenta a variancia do residual.
```

Por isso, nesta escala, `Q30030` funciona melhor como lupa local do que como dominio principal.

---

## Resultado 4: classes extremas de Q30030

Maiores residuos em `Q30030` usando `U30030`:

| classe Q30030 | residual | share primos | share sq comps |
|---:|---:|---:|---:|
| 29899 | 0.000116 | 0.005632 | 0.005516 |
| 26569 | 0.000116 | 0.005631 | 0.005515 |
| 1681 | 0.000107 | 0.005626 | 0.005519 |
| 8941 | 0.000100 | 0.005624 | 0.005524 |
| 10189 | 0.000092 | 0.005619 | 0.005526 |
| 2479 | 0.000088 | 0.005613 | 0.005525 |

Menores residuos em `Q30030` usando `U30030`:

| classe Q30030 | residual | share primos | share sq comps |
|---:|---:|---:|---:|
| 28939 | -0.000095 | 0.005496 | 0.005590 |
| 10789 | -0.000085 | 0.005502 | 0.005587 |
| 23461 | -0.000083 | 0.005498 | 0.005581 |
| 25411 | -0.000080 | 0.005504 | 0.005584 |
| 23059 | -0.000079 | 0.005502 | 0.005581 |
| 21319 | -0.000078 | 0.005505 | 0.005583 |

Esses residuos sao pequenos em massa absoluta. Eles devem ser usados como candidatos para teste posterior, nao como conclusao isolada.

---

## Conclusao da linha

A linha de pensamento fica assim:

```text
Q2310 captura bem o fundo quadratico squarefree.
Q30030 revela mais detalhe residual.
O residual projeta corretamente entre Q primoriais.
Mas o residual ainda nao mostrou estabilidade forte por janelas maiores.
```

Conclusao operacional:

```text
Q2310 continua sendo o melhor dominio-base desta frente.
Q30030 deve ser usado como lupa local para procurar micro-assinaturas.
Q30 e Q210 sao bons controles de projecao, mas perdem quase todo o residual fino.
```

O que esta claro:

- a estrutura `Q30 <- Q210 <- Q2310 <- Q30030` e coerente;
- a maior parte do sinal de alta resolucao se cancela quando projetada para baixo;
- o residual primo contra `squarefree composto` existe como diferenca medida no intervalo;
- ainda nao ha evidencia suficiente para tratar esse residual como assinatura estavel principal dos primos.

Para a frente dos dominios primoriais amplos, a contribuicao desta linha e:

```text
usar squarefree/nao-squarefree como separador de fundo;
usar o residual primo-squarefree composto apenas como camada secundaria;
priorizar Q2310 como dominio de equilibrio entre suporte e resolucao.
```

