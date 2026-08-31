---
id: CCL-c15-predicao-parcial-gaps-2026-05-10
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c15_predicao_parcial_gaps_2026-05-10.md`
> - **digest da origem:** `91404a6e3230d83c…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c15_predicao_parcial_gaps.py

---
# C15 -- Predicao Parcial de Gaps com Q Explicito

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c15_predicao_parcial_gaps.py`

---

## 1. Objetivo

Revisitar C6 usando a assinatura parcial validada:

$$
load_Q(t),\quad dead_Q(t),\quad collision_Q(t).
$$

Regra central:

```text
sempre reportar Q
```

Sem o corte `Q`, o experimento mistura predicao parcial com crivo quase completo.

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c15_predicao_parcial_gaps.py
```

Status:

```text
C15_PREDICAO_PARCIAL_GAPS_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 500.000 |
| Roda | 30 |
| Amostras | 41.527 |
| Treino temporal | 29.068 |
| Teste temporal | 12.459 |
| MAE baseline | 7.47799 |

---

## 4. Resultado por Corte Q

Melhorias no teste temporal:

| Q | #q usados | `load_Q` | `dead_Q` | `load+dead+collision` | `+ gap_anterior` | histograma |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0.00% | 0.00% | 0.00% | 0.17% | 0.22% |
| 53 | 13 | 1.21% | 2.57% | 2.58% | 3.01% | 3.91% |
| 101 | 23 | 1.88% | 4.15% | 4.19% | 5.01% | 6.57% |
| 223 | 45 | 2.55% | 6.62% | 6.71% | 7.92% | 9.78% |
| 707 | 123 | 2.38% | 9.60% | 9.74% | 12.89% | 17.36% |

MAE absoluto:

| Q | baseline | `dead_Q` | `+ gap_anterior` | histograma |
|---:|---:|---:|---:|---:|
| 0 | 7.47799 | 7.47799 | 7.46547 | 7.46121 |
| 53 | 7.47799 | 7.28586 | 7.25299 | 7.18564 |
| 101 | 7.47799 | 7.16760 | 7.10358 | 6.98700 |
| 223 | 7.47799 | 6.98320 | 6.88588 | 6.74657 |
| 707 | 7.47799 | 6.75979 | 6.51415 | 6.17999 |

---

## 5. Interpretacao

O resultado confirma que a assinatura parcial `dead_Q` e feature mais forte que `load_Q` para gaps.

Leituras principais:

1. `load_Q` mede pressao bruta de hiperplanos e melhora pouco.
2. `dead_Q` mede uniao parcial dos hiperplanos e melhora de modo monotono com `Q`.
3. `collision_Q` ajuda quando combinada com `load_Q` e `dead_Q`, mas sozinha e fraca.
4. `gap_anterior` adiciona informacao pequena, mas consistente quando combinado com a assinatura parcial.
5. O histograma melhora mais, mas usa bins mais especificos; deve ser tratado com cautela e sempre validado temporalmente.

O corte `Q=223` continua sendo a zona intermediaria mais interessante:

- usa 45 hiperplanos, contra 123 da cascata completa;
- melhora `dead_Q` em 6.62%;
- melhora `dead/load/collision + gap_anterior` em 7.92%;
- melhora o histograma em 9.78%.

---

## 6. Limite de Honestidade

O corte `Q=707` e o limite superior do experimento em `N=500.000`, pois equivale aos primos ate `sqrt(N)`. Ele tem a melhor melhoria, mas fica proximo do crivo completo.

Portanto:

```text
Q=223 = melhor ponto parcial para estudar predicao;
Q=707 = limite explicativo, nao atalho barato.
```

---

## 7. Proximo Passo

Criar C16 com validacao multi-escala:

```text
N = 500.000, 1.000.000, 2.000.000
```

e cortes proporcionais:

```text
Q = 53, 101, 223, floor(sqrt(N))
```

Objetivo: verificar se o ganho de `dead_Q` e do histograma parcial persiste quando `N` cresce.
