---
id: CCL-residual-projecoes-qprimorial-2026-05-09
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/residual_projecoes_qprimorial_2026-05-09.md`
> - **digest da origem:** `df7fa2e3b56999a8…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_residual_projecoes_qprimorial.py

---
# Residual Primo menos Squarefree Composto em Q Primorial

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/testar_residual_projecoes_qprimorial.py`

---

## Protocolo

- Limite: `20000000`.
- Corte de estabilidade: `24000`.
- Janela: `2000000`.
- Residual medido: `distribuicao(primos) - distribuicao(squarefree compostos)`.
- Dominios: `Q30`, `Q210`, `Q2310`, `Q30030`.
- Teste intrinseco: cada `Q_M` usa `gcd(n,M)=1`.
- Teste de projecao: todos os dominios usam o mesmo universo `U30030`.

## Estabilidade intrinseca por dominio

| dominio | celulas | primos | sq comps | TV total | TV media janela | distancia media ao total | cos media | cos min |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Q30 | 2 | 1267939 | 3792031 | 0.000128 | 0.000290 | 0.000238 | 0.400000 | -1.000000 |
| Q210 | 6 | 1267939 | 3159541 | 0.000193 | 0.001153 | 0.001130 | 0.232346 | -0.588760 |
| Q2310 | 30 | 1267939 | 2790590 | 0.000777 | 0.004663 | 0.004655 | 0.159100 | -0.086157 |
| Q30030 | 180 | 1267939 | 2500691 | 0.003171 | 0.013952 | 0.013524 | 0.224779 | 0.051339 |

## Estabilidade no universo comum U30030

| dominio | celulas | primos | sq comps | TV total | TV media janela | distancia media ao total | cos media | cos min |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Q30 | 2 | 1267939 | 2500691 | 0.000116 | 0.000315 | 0.000269 | 0.400000 | -1.000000 |
| Q210 | 6 | 1267939 | 2500691 | 0.000205 | 0.001255 | 0.001229 | 0.235432 | -0.560122 |
| Q2310 | 30 | 1267939 | 2500691 | 0.000792 | 0.004819 | 0.004814 | 0.157777 | -0.094826 |
| Q30030 | 180 | 1267939 | 2500691 | 0.003171 | 0.013952 | 0.013524 | 0.224779 | 0.051339 |

## Coerencia de projecao em U30030

| projecao | TV projetado | TV direto | erro de projecao | retencao de sinal |
|---|---:|---:|---:|---:|
| Q30030 -> Q2310 | 0.000792 | 0.000792 | 0.000000000000 | 0.249684 |
| Q2310 -> Q210 | 0.000205 | 0.000205 | 0.000000000000 | 0.259376 |
| Q210 -> Q30 | 0.000116 | 0.000116 | 0.000000000000 | 0.564788 |
| Q30030 -> Q210 | 0.000205 | 0.000205 | 0.000000000000 | 0.064762 |
| Q30030 -> Q30 | 0.000116 | 0.000116 | 0.000000000000 | 0.036577 |

## Maiores residuos em Q30030 usando U30030

| classe Q30030 | residual | share primos | share sq comps | primos | sq comps |
|---:|---:|---:|---:|---:|---:|
| 29899 | 0.000116 | 0.005632 | 0.005516 | 7141 | 13793 |
| 26569 | 0.000116 | 0.005631 | 0.005515 | 7140 | 13792 |
| 1681 | 0.000107 | 0.005626 | 0.005519 | 7134 | 13802 |
| 8941 | 0.000100 | 0.005624 | 0.005524 | 7131 | 13814 |
| 10189 | 0.000092 | 0.005619 | 0.005526 | 7124 | 13819 |
| 2479 | 0.000088 | 0.005613 | 0.005525 | 7117 | 13817 |

## Menores residuos em Q30030 usando U30030

| classe Q30030 | residual | share primos | share sq comps | primos | sq comps |
|---:|---:|---:|---:|---:|---:|
| 28939 | -0.000095 | 0.005496 | 0.005590 | 6968 | 13980 |
| 10789 | -0.000085 | 0.005502 | 0.005587 | 6976 | 13972 |
| 23461 | -0.000083 | 0.005498 | 0.005581 | 6971 | 13957 |
| 25411 | -0.000080 | 0.005504 | 0.005584 | 6979 | 13964 |
| 23059 | -0.000079 | 0.005502 | 0.005581 | 6976 | 13956 |
| 21319 | -0.000078 | 0.005505 | 0.005583 | 6980 | 13962 |

## Conclusao computacional

- O residual foi medido em todos os dominios testados, mas sua amplitude total cresce com a resolucao do modulo.
- A projecao algebraica no universo comum `U30030` fecha com erro numerico zero dentro da precisao impressa.
- A maior parte do residual fino de `Q30030` se cancela ao projetar para dominios menores.
- A diferenca observada e mensuravel no intervalo testado, mas ainda e fraca para ser tratada como estrutura estavel de alta resolucao.
- Para os dominios primoriais, este resultado favorece usar `Q2310` como dominio de fundo e tratar `Q30030` como lupa local, nao como base primaria.
