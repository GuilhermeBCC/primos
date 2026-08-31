---
id: CCL-residual-p2-features-por-classe-beta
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_p2_features_por_classe_beta.md`
> - **digest da origem:** `0276571fec298ec7…`
> - **o original declara:** *"Status: teste beta com avanco validado"* · *"Status:"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_residual_p2_features_por_classe.py

---
# Residual p2 por Classe Q2310 com Features Locais Beta

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.  
> Status: teste beta com avanco validado  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/testar_residual_p2_features_por_classe.py
```

Relatorio gerado:

```text
../../resultados/residual_p2_features_por_classe_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_p2_features_por_classe.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Objetivo

Refazer o teste anterior sem misturar todas as classes de `Q2310` em uma unica media de sub-bloco.

O alvo agora foi:

```text
residual_corrigido_p2(subbloco, classe Q2310)
```

Cada linha do teste representa:

```text
(subbloco, classe quadratica Q2310)
```

Isso cria `100 x 30 = 3000` linhas avaliadas.

---

## Protocolo

| item | valor |
|---|---:|
| dominio | `Q2310` |
| limite | `30.000.000` |
| corte | `24.000` |
| sub-bloco | `300.000` |
| sub-blocos | `100` |
| classes quadraticas | `30` |
| linhas avaliadas | `3000` |
| hiperplanos parciais | `11 < q <= 223` |
| baseline | media historica da propria classe no treino |
| validacao | holdout temporal 70/30 e k-fold por 5 blocos |

O baseline por classe foi usado para testar somente o desvio local:

```text
desvio = residual_corrigido_p2(subbloco, classe)
       - media_treino(residual_corrigido_p2 | classe)
```

---

## Features testadas

| familia | features |
|---|---|
| densidade bloco | `prime_density_block` |
| densidade classe | `prime_density_cell` |
| gaps classe | `gap_anterior_cell`, `gap_posterior_cell`, `gap_medio_cell` |
| hiperplanos classe | `load_Q_cell`, `dead_Q_cell`, `collision_Q_cell` |
| carries classe | `carry_entrada_Q2310`, `carry_saida_Q2310`, `transicao_mesma_classe` |
| completo | densidade classe + gaps + hiperplanos + carries |

---

## Resultado central

### Holdout temporal 70/30

| modelo | baseline MAE | modelo MAE | ganho MAE | corr |
|---|---:|---:|---:|---:|
| `densidade_bloco` | 0.00108820 | 0.00108820 | -0.00% | -0.057981 |
| `densidade_classe` | 0.00108820 | 0.00104528 | 3.94% | 0.789852 |
| `gaps_classe` | 0.00108820 | 0.00108973 | -0.14% | -0.053147 |
| `hiperplanos_classe` | 0.00108820 | 0.00101403 | 6.82% | 0.375128 |
| `carry_classe` | 0.00108820 | 0.00109036 | -0.20% | -0.063550 |
| `gaps_hiperplanos_classe` | 0.00108820 | 0.00101717 | 6.53% | 0.377639 |
| `features_completas_classe` | 0.00108820 | 0.00090872 | 16.49% | 0.617149 |

### K-fold por blocos

| modelo | baseline MAE | modelo MAE | ganho MAE medio | corr media |
|---|---:|---:|---:|---:|
| `densidade_bloco` | 0.00100437 | 0.00100436 | 0.00% | -0.058819 |
| `densidade_classe` | 0.00100437 | 0.00140594 | -45.02% | 0.683310 |
| `gaps_classe` | 0.00100437 | 0.00100553 | -0.11% | -0.060184 |
| `hiperplanos_classe` | 0.00100437 | 0.00094425 | 5.90% | 0.356133 |
| `carry_classe` | 0.00100437 | 0.00100304 | 0.14% | -0.023054 |
| `gaps_hiperplanos_classe` | 0.00100437 | 0.00094913 | 5.38% | 0.349569 |
| `features_completas_classe` | 0.00100437 | 0.00115597 | -19.01% | 0.594585 |

---

## Leitura

O teste anterior por media de sub-bloco tinha falhado. Este teste por classe mudou o resultado:

```text
hiperplanos_classe:
  baseline MAE = 0.00100437
  modelo MAE   = 0.00094425
  ganho        = 5.90%
```

Isso indica que a informacao estava sendo apagada quando `load_Q`, `dead_Q` e `collision_Q` eram agregados em media global do sub-bloco.

O sinal vencedor foi:

```text
load_Q_cell;
dead_Q_cell;
collision_Q_cell.
```

Logo, a explicacao mais forte neste ponto e:

```text
o residual corrigido p2 responde a assinatura parcial de hiperplanos
quando essa assinatura e atribuida a classe Q2310 correta.
```

---

## Pontos de cautela

`features_completas_classe` venceu no holdout temporal, mas perdeu no k-fold:

```text
holdout: +16.49%
k-fold:  -19.01%
```

Isso sugere instabilidade por combinacao excessiva de features. A conclusao nao deve promover o conjunto completo.

`densidade_classe` teve correlacao alta, mas piorou muito o MAE no k-fold:

```text
corr media = 0.683310
ganho MAE  = -45.02%
```

Essa diferenca indica que a densidade por classe acompanha parte da direcao do sinal, mas nao calibra bem a amplitude fora do bloco de treino.

---

## Decisao

Promover como linha ativa:

```text
hiperplanos_classe = load_Q_cell + dead_Q_cell + collision_Q_cell
```

Nao promover ainda:

```text
features_completas_classe
densidade_classe isolada
gaps_classe isolado
carry_classe isolado
```

---

## Implicacao para a pesquisa

O residual restante deixou de parecer um ruido global de bloco.

Ele se comporta melhor como:

```text
desvio local de classe Q2310
controlado pela assinatura parcial dos hiperplanos que atingem essa classe.
```

Essa leitura conecta diretamente a pesquisa de dominios primoriais com a frente de contadores primoriais:

```text
classe Q2310 = endereco quadratico;
load/dead/collision = estado parcial do crivo nesse endereco;
residual p2 = resposta fina depois de remover o fundo quadratico.
```

---

## Proxima validacao recomendada

Descer mais uma escala:

```text
(giro Q2310, classe quadratica, estado parcial de hiperplanos)
```

Objetivo:

```text
verificar se o ganho de 5.90% aumenta quando a assinatura parcial deixa de ser media por sub-bloco
e passa a ser estado local do giro.
```

Tambem testar estabilidade por cortes:

```text
Q=53;
Q=101;
Q=223;
Q=467.
```

Se o ganho crescer de forma ordenada com `Q`, teremos evidencia de que o residual restante e uma sombra parcial da cascata de hiperplanos, nao um efeito da densidade local.
