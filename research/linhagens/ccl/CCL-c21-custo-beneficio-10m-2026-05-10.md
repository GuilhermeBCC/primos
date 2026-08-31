---
id: CCL-c21-custo-beneficio-10m-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md`
> - **digest da origem:** `2bf88f9ab4e84ea5…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c21_custo_beneficio_10m.py

---
# C21 -- Custo-Beneficio Parcial em N=10M

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c21_custo_beneficio_10m.py`

---

## 1. Objetivo

Comparar custo-beneficio do modelo:

```text
hist(spoke+dead_Q)
```

em `N=10.000.000`, usando cortes:

```text
Q = 223, 331, 467, 661, 887, 1223, 1601
```

A metrica principal de custo-beneficio e:

```text
ganho percentual / numero de hiperplanos usados
```

O objetivo nao e escolher automaticamente o maior `Q`, mas separar:

```text
maior ganho bruto
melhor eficiencia por hiperplano
corte operacional intermediario
```

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c21_custo_beneficio_10m.py
```

Status:

```text
C21_CUSTO_BENEFICIO_10M_OK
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

| Q | #q usados | Q/sqrt(N) | `dead_Q` hist | `spoke+dead_Q` hist | MAE `spoke+dead_Q` | ganho/#q |
|---:|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 7.05% | 5.63% | 8.61% | 8.92479 | 0.19134 |
| 331 | 64 | 10.47% | 6.71% | 10.02% | 8.78753 | 0.15650 |
| 467 | 88 | 14.77% | 7.95% | 11.51% | 8.64208 | 0.13074 |
| 661 | 118 | 20.90% | 9.00% | 12.80% | 8.51535 | 0.10850 |
| 887 | 151 | 28.05% | 9.89% | 14.07% | 8.39168 | 0.09317 |
| 1223 | 197 | 38.68% | 11.08% | 15.83% | 8.21968 | 0.08036 |
| 1601 | 249 | 50.63% | 12.31% | 17.46% | 8.06067 | 0.07012 |

Leitura:

```text
maior ganho bruto: Q=1601
melhor eficiencia por hiperplano usado: Q=223
```

---

## 5. Ganho Marginal

| Salto | hiperplanos extras | ganho adicional | ganho por hiperplano extra |
|---|---:|---:|---:|
| 223 -> 331 | 19 | +1.41 p.p. | 0.07397 |
| 331 -> 467 | 24 | +1.49 p.p. | 0.06206 |
| 467 -> 661 | 30 | +1.30 p.p. | 0.04326 |
| 661 -> 887 | 33 | +1.27 p.p. | 0.03838 |
| 887 -> 1223 | 46 | +1.76 p.p. | 0.03829 |
| 1223 -> 1601 | 52 | +1.63 p.p. | 0.03131 |

O ganho marginal por hiperplano extra cai de `0.07397` para `0.03131`. O salto `887 -> 1223` ainda adiciona ganho bruto relevante, mas sua eficiencia por hiperplano fica no mesmo patamar do salto anterior.

---

## 6. Interpretacao

C21 separa tres usos possiveis do corte `Q`:

| Uso | Corte | Razao |
|---|---:|---|
| Conservador/eficiente | 223 | maior ganho por hiperplano usado |
| Intermediario | 887 | ganho de 14.07% usando 151 hiperplanos |
| Maximo parcial testado | 1601 | maior ganho bruto, 17.46%, usando 249 hiperplanos |

Como `Q=1601` ainda representa `50.63%` de `sqrt(10M)`, o experimento continua parcial, mas ja consome uma fração maior do caminho ate o corte completo. O ganho bruto cresce, enquanto a eficiencia por hiperplano cai.

Conclusao tecnica:

```text
nao existe um unico Q vencedor; ha uma fronteira custo-beneficio.
```

Para estudos teoricos de assinatura minima, `Q=223` e bom ponto conservador. Para predicao com ganho maior sem chegar ao corte completo, `Q=887` e um ponto operacional equilibrado. Para medir teto parcial ainda abaixo de `sqrt(N)`, `Q=1601` e o melhor corte testado.

---

## 7. Conclusao C21

```text
VALIDACAO_C21_CUSTO_BENEFICIO_10M_OK
```

Resultado validado:

```text
Q=223 maximiza ganho por hiperplano.
Q=1601 maximiza ganho bruto parcial.
Q=887 e o ponto intermediario recomendado para proximos testes.
```

Limite de honestidade:

```text
Q=1601 usa 249 hiperplanos e equivale a 50.63% de sqrt(10M), ainda sem usar o corte completo.
```

---

## 8. Proximo Passo

Criar C22 para testar transferencia temporal:

```text
treinar bins em N=10M ate 70%
testar em faixas finais separadas: 70-80%, 80-90%, 90-100%
Q = 223, 887, 1601
modelo = hist(spoke+dead_Q)
```

Objetivo: verificar se o ganho do histograma e estavel ao longo do tempo ou se degrada perto do fim da janela.
