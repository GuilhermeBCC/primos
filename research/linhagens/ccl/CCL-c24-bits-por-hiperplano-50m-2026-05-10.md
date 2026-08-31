---
id: CCL-c24-bits-por-hiperplano-50m-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c24_bits_por_hiperplano_50m_2026-05-10.md`
> - **digest da origem:** `1113a0066045a1e3…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c24_bits_por_hiperplano_50m.py

---
# C24 -- Bits por Hiperplano em N=50M

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c24_bits_por_hiperplano_50m.py`

---

## 1. Objetivo

Repetir C23/T9 em escala maior:

```text
N = 50.000.000
W = 30
Q = 223, 887, 1601
```

Metrica:

```text
bits removidos / #hiperplanos usados
```

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c24_bits_por_hiperplano_50m.py
```

Status:

```text
C24_BITS_POR_HIPERPLANO_50M_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 50.000.000 |
| Roda | 30 |
| Primos ate N | 3.001.134 |
| Referencia `pi(50M)` | 3.001.134 |
| `sqrt(N)` | 7.071 |
| Amostras primalidade | 13.333.326 |
| Amostras gaps | 3.001.123 |

O contador de primos bate com a referencia interna `pi(50M)=3.001.134`.

---

## 4. Resultado Total

### Primalidade usando `dead_Q`

| Q | #q | Q/sqrt(N) | I(prime; dead_Q) | bits/#q | reducao |
|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 3.15% | 0.03571 | 0.0007935 | 4.64% |
| 887 | 151 | 12.54% | 0.05640 | 0.0003735 | 7.33% |
| 1601 | 249 | 22.64% | 0.06787 | 0.0002726 | 8.82% |

### Gaps usando `(spoke, dead_Q)`

| Q | #q | Q/sqrt(N) | I(gap; spoke,dead_Q) | bits/#q | reducao |
|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 3.15% | 1.02810 | 0.022847 | 23.76% |
| 887 | 151 | 12.54% | 1.10725 | 0.007333 | 25.58% |
| 1601 | 249 | 22.64% | 1.15581 | 0.004642 | 26.71% |

---

## 5. Resultado Marginal

| Salto | extra q | prime bits extras/#q | gap bits extras/#q |
|---|---:|---:|---:|
| 223 -> 887 | 106 | 0.0001952 | 0.0007467 |
| 887 -> 1601 | 98 | 0.0001171 | 0.0004956 |

---

## 6. Comparacao com N=10M

### Primalidade -- bits por hiperplano

| Q | N=10M | N=50M |
|---:|---:|---:|
| 223 | 0.0008988 | 0.0007935 |
| 887 | 0.0004517 | 0.0003735 |
| 1601 | 0.0003339 | 0.0002726 |

### Gaps -- bits por hiperplano

| Q | N=10M | N=50M |
|---:|---:|---:|
| 223 | 0.023368 | 0.022847 |
| 887 | 0.007675 | 0.007333 |
| 1601 | 0.004922 | 0.004642 |

### Informacao total

| Q | I(prime) 10M | I(prime) 50M | I(gap) 10M | I(gap) 50M |
|---:|---:|---:|---:|---:|
| 223 | 0.04044 | 0.03571 | 1.05156 | 1.02810 |
| 887 | 0.06821 | 0.05640 | 1.15893 | 1.10725 |
| 1601 | 0.08314 | 0.06787 | 1.22560 | 1.15581 |

---

## 7. Interpretacao

A fronteira custo-beneficio se manteve em `N=50M`:

```text
Q=223 maximiza eficiencia informacional por hiperplano.
Q=1601 maximiza informacao total removida.
```

Comparado com `N=10M`, os bits por hiperplano caem levemente em todos os cortes. Isso sugere que, mantendo `Q` fixo enquanto `N` cresce, a assinatura parcial cobre uma fração menor da cascata completa:

```text
Q=1601 equivale a 50.63% de sqrt(10M)
Q=1601 equivale a 22.64% de sqrt(50M)
```

Mesmo assim, o sinal permanece mensuravel:

```text
dead_Q remove 8.82% da entropia de primalidade em Q=1601.
(spoke, dead_Q) remove 26.71% da entropia de gap em Q=1601.
```

---

## 8. Conclusao C24

```text
C24_BITS_POR_HIPERPLANO_50M_OK
```

Resultado validado:

```text
a fronteira informacional de C23/T9 persiste em N=50M.
```

Limite de honestidade:

```text
Q fixo perde cobertura relativa quando N cresce.
Para comparacao assintotica justa, sera necessario testar Q como fracao de sqrt(N)
ou como funcao de log(N).
```

---

## 9. Proximo Passo

Revisar os dois modelos de escala:

1. `Q` fixo: mede estabilidade operacional de cortes canonicos.
2. `Q/sqrt(N)` fixo: mede comportamento relativo a cascata completa.

Proximo teste recomendado:

```text
C25 -- comparar Q fixo contra Q proporcional a sqrt(N)
```
