---
id: CCL-residual-p2-features-por-classe-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/residual_p2_features_por_classe_2026-05-10.md`
> - **digest da origem:** `ae156366818f9271…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_residual_p2_features_por_classe.py

---
# Residual p2 por Classe Q2310 com Features Locais

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.
> Validacao: `../codigos/testar_residual_p2_features_por_classe.py`

---

## Protocolo

- Dominio: `Q2310`.
- Limite: `30000000`.
- Corte: `24000`.
- Sub-bloco: `300000`.
- Sub-blocos: `100`.
- Classes quadraticas: `30`.
- Linhas avaliadas: `3000`.
- Hiperplanos parciais: primos `q` com `11 < q <= 223`.
- Alvo: `residual_corrigido_p2(subbloco, classe Q2310)`.
- Baseline: media historica da propria classe no treino.
- Validacao: holdout temporal 70/30 e k-fold por 5 blocos contiguos.

## Features por classe

| feature | min | media | max |
|---|---:|---:|---:|
| `prime_density_block` | 0.279052 | 0.297828 | 0.405072 |
| `prime_density_cell` | 0.252890 | 0.297828 | 0.418392 |
| `gap_anterior_cell` | 10.950820 | 16.225522 | 19.150912 |
| `gap_posterior_cell` | 10.779097 | 16.225171 | 19.390000 |
| `gap_medio_cell` | 10.779097 | 16.224625 | 19.390000 |
| `load_Q_cell` | 10.877863 | 11.058296 | 11.230769 |
| `dead_Q_cell` | 7.702290 | 8.048558 | 8.549618 |
| `collision_Q_cell` | 2.480916 | 3.009738 | 3.335878 |
| `carry_entrada_Q2310` | 0.000000 | 0.007021 | 0.077703 |
| `carry_saida_Q2310` | 0.000000 | 0.007024 | 0.077181 |
| `transicao_mesma_classe` | 0.000000 | 0.015223 | 0.060956 |

## Holdout temporal 70/30

| modelo | features | baseline MAE | modelo MAE | ganho MAE | corr | alvo abs medio | alpha |
|---|---|---:|---:|---:|---:|---:|---:|
| `densidade_bloco` | `prime_density_block` | 0.00108820 | 0.00108820 | -0.00% | -0.057981 | 0.00108448 | -0.154945 |
| `densidade_classe` | `prime_density_cell` | 0.00108820 | 0.00104528 | 3.94% | 0.789852 | 0.00108448 | -0.154945 |
| `gaps_classe` | `gap_anterior_cell, gap_posterior_cell, gap_medio_cell` | 0.00108820 | 0.00108973 | -0.14% | -0.053147 | 0.00108448 | -0.154945 |
| `hiperplanos_classe` | `load_Q_cell, dead_Q_cell, collision_Q_cell` | 0.00108820 | 0.00101403 | 6.82% | 0.375128 | 0.00108448 | -0.154945 |
| `carry_classe` | `carry_entrada_Q2310, carry_saida_Q2310, transicao_mesma_classe` | 0.00108820 | 0.00109036 | -0.20% | -0.063550 | 0.00108448 | -0.154945 |
| `gaps_hiperplanos_classe` | `gap_anterior_cell, gap_posterior_cell, gap_medio_cell, load_Q_cell, dead_Q_cell, collision_Q_cell` | 0.00108820 | 0.00101717 | 6.53% | 0.377639 | 0.00108448 | -0.154945 |
| `features_completas_classe` | `prime_density_cell, gap_anterior_cell, gap_posterior_cell, gap_medio_cell, load_Q_cell, dead_Q_cell, collision_Q_cell, carry_entrada_Q2310, carry_saida_Q2310, transicao_mesma_classe` | 0.00108820 | 0.00090872 | 16.49% | 0.617149 | 0.00108448 | -0.154945 |

## K-fold por blocos

| modelo | baseline MAE | modelo MAE | ganho MAE medio | corr media | alvo abs medio | alpha medio |
|---|---:|---:|---:|---:|---:|---:|
| `densidade_bloco` | 0.00100437 | 0.00100436 | 0.00% | -0.058819 | 0.00099994 | -0.087135 |
| `densidade_classe` | 0.00100437 | 0.00140594 | -45.02% | 0.683310 | 0.00099994 | -0.087135 |
| `gaps_classe` | 0.00100437 | 0.00100553 | -0.11% | -0.060184 | 0.00099994 | -0.087135 |
| `hiperplanos_classe` | 0.00100437 | 0.00094425 | 5.90% | 0.356133 | 0.00099994 | -0.087135 |
| `carry_classe` | 0.00100437 | 0.00100304 | 0.14% | -0.023054 | 0.00099994 | -0.087135 |
| `gaps_hiperplanos_classe` | 0.00100437 | 0.00094913 | 5.38% | 0.349569 | 0.00099994 | -0.087135 |
| `features_completas_classe` | 0.00100437 | 0.00115597 | -19.01% | 0.594585 | 0.00099994 | -0.087135 |

## Leitura computacional

- Melhor modelo por k-fold: `hiperplanos_classe` com MAE `0.00094425` e ganho `5.90%`.
- Densidade por classe teve ganho `-45.02%`.
- Features completas por classe tiveram ganho `-19.01%`.
- A granularidade por classe preservou sinal preditivo que a media por sub-bloco apagava.
- O conjunto completo ficou acima da densidade por classe, mas ainda perdeu contra o baseline.

## Conclusao operacional

O residual restante ganhou explicacao quando a assinatura parcial foi atribuida por classe. A proxima etapa deve descer para giro/classe para separar ainda mais o estado local.
