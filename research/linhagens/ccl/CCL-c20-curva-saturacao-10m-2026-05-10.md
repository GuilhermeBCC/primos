---
id: CCL-c20-curva-saturacao-10m-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md`
> - **digest da origem:** `58d66fd29ca94fd9…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c20_curva_saturacao_10m.py

---
# C20 -- Curva de Saturacao em N=10M

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c20_curva_saturacao_10m.py`

---

## 1. Objetivo

Medir a curva de ganho do modelo validado em C19:

```text
hist(spoke+dead_Q)
```

com `N` fixo:

```text
N = 10.000.000
```

e cortes progressivos:

```text
Q = 223, 331, 467, 661, 887
```

O objetivo e verificar se o ganho marginal comeca a cair antes de chegar perto do corte completo:

```text
sqrt(10.000.000) = 3.162
```

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c20_curva_saturacao_10m.py
```

Status:

```text
C20_CURVA_SATURACAO_10M_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 10.000.000 |
| Roda | 30 |
| Primos ate N | 664.579 |
| Valor de referencia `pi(10M)` | 664.579 |
| `sqrt(N)` | 3.162 |
| Amostras | 664.568 |
| Treino temporal | 465.197 |
| Teste temporal | 199.371 |
| MAE baseline | 9.76564 |
| Min contagem por bin | 24 |

O contador de primos bate com a referencia local `pi(10M)=664.579`.

---

## 4. Resultado por Q

| Q | #q usados | Q/sqrt(N) | `dead_Q` hist | `spoke+dead_Q` hist | MAE `spoke+dead_Q` | cobertura |
|---:|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 7.05% | 5.63% | 8.61% | 8.92479 | 100.00% |
| 331 | 64 | 10.47% | 6.71% | 10.02% | 8.78753 | 100.00% |
| 467 | 88 | 14.77% | 7.95% | 11.51% | 8.64208 | 100.00% |
| 661 | 118 | 20.90% | 9.00% | 12.80% | 8.51535 | 100.00% |
| 887 | 151 | 28.05% | 9.89% | 14.07% | 8.39168 | 100.00% |

O histograma `spoke+dead_Q` usou 56 bins em todos os cortes:

```text
8 spokes x 7 valores observados de dead_Q = 56 bins
```

---

## 5. Ganho Marginal

Ganho marginal do modelo `spoke+dead_Q`:

| Salto | hiperplanos extras | ganho adicional | ganho por hiperplano extra |
|---|---:|---:|---:|
| 223 -> 331 | 19 | +1.41 p.p. | 0.07397 |
| 331 -> 467 | 24 | +1.49 p.p. | 0.06206 |
| 467 -> 661 | 30 | +1.30 p.p. | 0.04326 |
| 661 -> 887 | 33 | +1.27 p.p. | 0.03838 |

O ganho absoluto continua subindo ate `Q=887`, mas o ganho por hiperplano extra cai quase pela metade entre o primeiro e o ultimo salto medido.

---

## 6. Interpretacao

C20 mostra dois fatos simultaneos:

1. A curva ainda nao saturou em ganho absoluto ate `Q=887`.
2. A eficiencia marginal por hiperplano ja esta caindo.

Como `Q=887` ainda representa apenas `28.05%` de `sqrt(10M)`, o experimento continua no regime parcial. O resultado nao usa a cascata completa.

A leitura tecnica e:

```text
adicionar hiperplanos aumenta a informacao de dead_Q,
mas cada bloco adicional de hiperplanos contribui menos por hiperplano.
```

Essa queda marginal e compativel com a ideia de que os primeiros hiperplanos removem estruturas mais fortes do odometro, enquanto cortes maiores refinam regimes ja parcialmente separados.

---

## 7. Conclusao C20

```text
VALIDACAO_C20_CURVA_SATURACAO_10M_OK
```

Conclusao operacional:

```text
Q=887 e o melhor corte parcial testado ate agora para hist(spoke+dead_Q).
```

Conclusao tecnica:

```text
O ganho total cresce, mas o ganho por hiperplano extra cai de 0.07397 para 0.03838 p.p.
```

Limite de honestidade:

```text
Q=887 usa 151 hiperplanos, contra corte completo sqrt(10M)=3162.
```

---

## 8. Proximo Passo

Criar C21 para comparar custo-beneficio parcial:

```text
N = 10.000.000
Q = 223, 331, 467, 661, 887, 1223, 1601
modelo = hist(spoke+dead_Q)
metrica = ganho / #hiperplanos usados
```

Objetivo: escolher um corte operacional com bom ganho e custo controlado, sem perseguir apenas o maior `Q`.
