---
id: CCL-c26-alpha-fixo-10m-50m-2026-05-12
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c26_alpha_fixo_10m_50m_2026-05-12.md`
> - **digest da origem:** `1fe6eea0eb0311dc…`
> - **o original declara:** *"Nivel de rigor: R2."* · *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c26_alpha_fixo_10m_50m.py

---
# C26 -- Alpha Fixo em N=10M e N=50M

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-12  
> Script: `../codigos/c26_alpha_fixo_10m_50m.py`  
> Resultado bruto: `c26_alpha_fixo_10m_50m_2026-05-12.json`

---

## 1. Status

Resultado experimental.

Nivel de rigor: R2.

O teste compara `alpha = Q/sqrt(N)` fixo em duas escalas:

```text
N = 10.000.000
N = 50.000.000
alpha = 0.07, 0.28, 0.50
W = 30
```

---

## 2. Hipotese

Se `Q` for escolhido como uma fracao fixa de `sqrt(N)`, entao a informacao total removida por `dead_Q` deve variar menos entre escalas do que no regime de `Q` fixo, porque o corte acompanha uma fracao comparavel da cascata de hiperplanos ate `sqrt(N)`.

## Predicao

Ao comparar `N=10M` e `N=50M` nos mesmos valores de `alpha`, esperamos que:

```text
I(prime; dead_Q) em 50M fique proximo de I(prime; dead_Q) em 10M.
I(gap; spoke, dead_Q) em 50M fique proximo de I(gap; spoke, dead_Q) em 10M.
```

## Criterio de Sucesso

A hipotese sera apoiada se os deltas absolutos entre `10M` e `50M` forem pequenos em relacao aos valores totais de informacao.

## Criterio de Fracasso

A hipotese sera enfraquecida se, mantendo `alpha` fixo, a informacao total mudar de forma grande ou erratica entre `10M` e `50M`.

---

## 3. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c26_alpha_fixo_10m_50m.py
```

Status:

```text
C26_ALPHA_FIXO_10M_50M_OK
```

Checks:

| Check | Resultado |
|---|---:|
| `pi(10M) = 664579` | passou |
| `pi(50M) = 3001134` | passou |
| `I(prime) >= 0` em todos os cortes | passou |
| `I(gap) >= 0` em todos os cortes | passou |
| Shuffle control com 20 seeds | passou |

---

## 4. Parametros

| N | sqrt(N) | pi(N) | amostras primalidade | amostras gaps |
|---:|---:|---:|---:|---:|
| 10.000.000 | 3.162,2777 | 664.579 | 2.666.658 | 664.568 |
| 50.000.000 | 7.071,0678 | 3.001.134 | 13.333.326 | 3.001.123 |

---

## 5. Resultados por Escala

### N = 10M

| alpha | Q | #q | alpha real | I(prime) | prime bits/#q | I(gap) | gap bits/#q |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.07 | 221 | 44 | 6.9886% | 0.04005 | 0.0009102 | 1.05017 | 0.023868 |
| 0.28 | 885 | 150 | 27.9862% | 0.06802 | 0.0004535 | 1.15803 | 0.007720 |
| 0.50 | 1.581 | 246 | 49.9956% | 0.08279 | 0.0003366 | 1.22394 | 0.004975 |

### N = 50M

| alpha | Q | #q | alpha real | I(prime) | prime bits/#q | I(gap) | gap bits/#q |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.07 | 495 | 91 | 7.0004% | 0.04673 | 0.0005135 | 1.06902 | 0.011747 |
| 0.28 | 1.980 | 296 | 28.0014% | 0.07231 | 0.0002443 | 1.17565 | 0.003972 |
| 0.50 | 3.536 | 491 | 50.0066% | 0.08576 | 0.0001747 | 1.23987 | 0.002525 |

---

## 6. Comparacao 10M vs 50M

| alpha | Q 10M | Q 50M | delta I(prime) | delta I(gap) | prime bits/#q 10M | prime bits/#q 50M | gap bits/#q 10M | gap bits/#q 50M |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.07 | 221 | 495 | +0.00668 | +0.01885 | 0.0009102 | 0.0005135 | 0.023868 | 0.011747 |
| 0.28 | 885 | 1.980 | +0.00429 | +0.01762 | 0.0004535 | 0.0002443 | 0.007720 | 0.003972 |
| 0.50 | 1.581 | 3.536 | +0.00297 | +0.01592 | 0.0003366 | 0.0001747 | 0.004975 | 0.002525 |

Resultado central:

```text
Com alpha fixo, a informacao total aumenta pouco de 10M para 50M.
A eficiencia por hiperplano ainda cai quando N cresce, pois #q aumenta.
```

Isso apoia a separacao proposta em C25:

```text
alpha fixo: melhor para comparar fracao relativa da cascata.
Q fixo: melhor para custo operacional local.
```

---

## 7. Controles Estatisticos

Foram usados dois controles:

1. Shuffle control amostral, preservando a marginal do alvo, com 20 seeds.
2. Sensibilidade por agrupamento de `dead_Q`, usando larguras `1, 2, 4, 8`.

As metricas principais foram calculadas no conjunto completo. Os controles foram calculados em amostras deterministicas:

```text
primalidade: 200.000 registros por escala
gaps: 120.000 registros por escala
```

### Shuffle Control

| N | alpha | alvo | observado | shuffle medio +- sigma | range shuffle | status |
|---:|---:|---|---:|---:|---:|---|
| 10M | 0.07 | prime | 0.04028 | 0.0000249 +- 0.0000115 | [0.0000076, 0.0000545] | passou |
| 10M | 0.07 | gap | 1.05538 | 0.0158258 +- 0.0002863 | [0.0153249, 0.0164373] | passou |
| 10M | 0.28 | prime | 0.06694 | 0.0000243 +- 0.0000089 | [0.0000068, 0.0000424] | passou |
| 10M | 0.28 | gap | 1.16445 | 0.0152695 +- 0.0004036 | [0.0145615, 0.0160297] | passou |
| 10M | 0.50 | prime | 0.08203 | 0.0000278 +- 0.0000120 | [0.0000066, 0.0000574] | passou |
| 10M | 0.50 | gap | 1.22907 | 0.0148463 +- 0.0003647 | [0.0142361, 0.0154812] | passou |
| 50M | 0.07 | prime | 0.04695 | 0.0000226 +- 0.0000118 | [0.0000060, 0.0000617] | passou |
| 50M | 0.07 | gap | 1.07943 | 0.0171071 +- 0.0003999 | [0.0165262, 0.0179748] | passou |
| 50M | 0.28 | prime | 0.07193 | 0.0000209 +- 0.0000122 | [0.0000023, 0.0000409] | passou |
| 50M | 0.28 | gap | 1.18423 | 0.0162963 +- 0.0004088 | [0.0155229, 0.0174597] | passou |
| 50M | 0.50 | prime | 0.08543 | 0.0000202 +- 0.0000090 | [0.0000079, 0.0000418] | passou |
| 50M | 0.50 | gap | 1.24966 | 0.0159057 +- 0.0003226 | [0.0152699, 0.0165939] | passou |

### Sensibilidade por Agrupamento de `dead_Q`

Resumo: razao `MI(width=8) / MI(width=1)`.

| N | alpha | prime | gap |
|---:|---:|---:|---:|
| 10M | 0.07 | 0.112 | 0.876 |
| 10M | 0.28 | 0.296 | 0.794 |
| 10M | 0.50 | 0.368 | 0.752 |
| 50M | 0.07 | 0.206 | 0.849 |
| 50M | 0.28 | 0.377 | 0.774 |
| 50M | 0.50 | 0.443 | 0.733 |

Leitura do controle:

```text
O sinal de gaps e mais robusto a coarsening de dead_Q.
O sinal de primalidade depende mais da granularidade fina de dead_Q.
```

---

## 8. Red Team

**Possivel contraexemplo:** em escalas maiores, `I(alpha)` pode crescer ou cair de modo diferente, pois `N=10M` e `N=50M` ainda sao escalas pequenas para comportamento assintotico.

**Risco de artefato:** a medicao usa `dead_Q = numero de hiperplanos ativos por odometro`, nao a assinatura binaria completa dos hiperplanos. Isso comprime a assinatura e pode esconder diferencas entre conjuntos de divisores.

**Risco de benchmark injusto:** baixo para a comparacao interna, pois os mesmos codigos, roda, alphas e metricas foram usados nas duas escalas.

**Metrica mede o avanco real?** Parcial. Mede estabilidade informacional de `dead_Q`, mas nao prova ganho para primalidade nem para gaps fora da janela testada.

**Explicacao alternativa:** a estabilidade pode ser efeito da densidade media de compostos capturados pela cascata ate uma fracao de `sqrt(N)`, sem indicar estrutura nova alem da roda e do crivo parcial.

**Conclusao:** manter como R2. Nao promover para R3 sem pelo menos mais uma escala ou uma formulacao teorica da dependencia em `alpha`.

---

## 9. Conclusao C26

```text
C26_ALPHA_FIXO_10M_50M_OK
```

Resultado experimental:

```text
Manter alpha = Q/sqrt(N) fixo torna a informacao total mais comparavel
entre N=10M e N=50M.
```

Limite:

```text
O efeito foi testado apenas em duas escalas e tres alphas.
A eficiencia por hiperplano continua diminuindo quando N cresce.
```

Proximo passo recomendado:

```text
C27 -- estimar curva I(alpha) em mais pontos,
comparando alpha em {0.03, 0.07, 0.14, 0.28, 0.50, 0.70}
e testar ajuste simples para I_prime(alpha) e I_gap(alpha).
```
