---
id: CCL-c22-transferencia-temporal-10m-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c22_transferencia_temporal_10m_2026-05-10.md`
> - **digest da origem:** `a7deb9eb2945f976…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c22_transferencia_temporal_10m.py

---
# C22 -- Transferencia Temporal em N=10M

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c22_transferencia_temporal_10m.py`

---

## 1. Objetivo

Testar se o modelo:

```text
hist(spoke+dead_Q)
```

treinado nos primeiros `70%` das amostras transfere para faixas temporais finais separadas:

```text
70-80%
80-90%
90-100%
```

Cortes canônicos de C21:

```text
Q=223   conservador
Q=887   operacional intermediario
Q=1601  teto parcial testado
```

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c22_transferencia_temporal_10m.py
```

Status:

```text
C22_TRANSFERENCIA_TEMPORAL_10M_OK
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
| Treino | primeiros 70% |
| Tamanho do treino | 465.197 |
| Janelas de teste | 70-80%, 80-90%, 90-100% |
| Tamanho por janela | 66.457 |
| Min contagem por bin | 24 |

O contador de primos bate com a referencia local `pi(10M)=664.579`.

---

## 4. Resultado Agregado

| Q | #q usados | Q/sqrt(N) | bins | melhoria agregada | MAE hist | cobertura |
|---:|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 7.05% | 56 | 8.61% | 8.92479 | 100.00% |
| 887 | 151 | 28.05% | 56 | 14.07% | 8.39168 | 100.00% |
| 1601 | 249 | 50.63% | 56 | 17.46% | 8.06067 | 100.00% |

Os valores agregados reproduzem C21 porque as tres janelas cobrem todo o bloco final de 30%.

---

## 5. Transferencia por Janela

### Q=223

| Janela | baseline MAE | hist MAE | melhoria | cobertura |
|---|---:|---:|---:|---:|
| 70-80% | 9.68586 | 8.86162 | 8.51% | 100.00% |
| 80-90% | 9.75732 | 8.89762 | 8.81% | 100.00% |
| 90-100% | 9.85372 | 9.01511 | 8.51% | 100.00% |

### Q=887

| Janela | baseline MAE | hist MAE | melhoria | cobertura |
|---|---:|---:|---:|---:|
| 70-80% | 9.68586 | 8.32717 | 14.03% | 100.00% |
| 80-90% | 9.75732 | 8.36575 | 14.26% | 100.00% |
| 90-100% | 9.85372 | 8.48211 | 13.92% | 100.00% |

### Q=1601

| Janela | baseline MAE | hist MAE | melhoria | cobertura |
|---|---:|---:|---:|---:|
| 70-80% | 9.68586 | 7.98783 | 17.53% | 100.00% |
| 80-90% | 9.75732 | 8.02927 | 17.71% | 100.00% |
| 90-100% | 9.85372 | 8.16493 | 17.14% | 100.00% |

---

## 6. Estabilidade Temporal

| Q | melhoria minima | melhoria maxima | spread |
|---:|---:|---:|---:|
| 223 | 8.51% | 8.81% | 0.30 p.p. |
| 887 | 13.92% | 14.26% | 0.34 p.p. |
| 1601 | 17.14% | 17.71% | 0.57 p.p. |

O ganho nao degrada de forma forte perto do fim da janela. A ultima faixa `90-100%` tem ganho ligeiramente menor para `Q=887` e `Q=1601`, mas a diferenca permanece pequena.

---

## 7. Interpretacao

C22 valida que o histograma treinado ate 70% transfere para as tres faixas finais com estabilidade:

```text
Q=223:  ganho conservador e muito estavel
Q=887:  ganho intermediario e estavel
Q=1601: maior ganho, com spread um pouco maior
```

Isso reduz a chance de que o ganho de C21 seja apenas ajuste local ao bloco final completo. A validacao por janelas mostra que a assinatura `spoke+dead_Q` permanece informativa ao longo do tempo.

---

## 8. Conclusao C22

```text
VALIDACAO_C22_TRANSFERENCIA_TEMPORAL_10M_OK
```

Resultado validado:

```text
hist(spoke+dead_Q) transfere temporalmente do treino 0-70% para 70-100%.
```

Limite de honestidade:

```text
O teste ainda usa N=10M. A proxima revisao deve decidir entre escalar N,
formalizar a teoria empirica, ou procurar uma aplicacao para outra frente.
```

---

## 9. Proximo Passo

Revisar a frente e avaliar os caminhos disponiveis:

1. Escala: repetir os cortes canonicos em `N=50M`.
2. Teoria: formalizar a assinatura parcial minima `(spoke, dead_Q)`.
3. Aplicacao cruzada: testar `dead_Q` como feature auxiliar em outra frente bloqueada.
