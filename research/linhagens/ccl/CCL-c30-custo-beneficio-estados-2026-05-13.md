---
id: CCL-c30-custo-beneficio-estados-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c30_custo_beneficio_estados_2026-05-13.md`
> - **digest da origem:** `4a514a3dbf39a915…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c30_custo_beneficio_estados.py

---
# C30 -- Custo-Beneficio por Estados Distintos

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-13  
> Script: `../codigos/c30_custo_beneficio_estados.py`  
> Resultado bruto: `c30_custo_beneficio_estados_2026-05-13.json`

---

## 1. Status

Resultado experimental.

Nivel de rigor: R2.

O teste mede a fronteira entre informacao de gaps e custo de representacao, usando estados distintos observados no conjunto completo.

Representacoes:

```text
dead_count = spoke + popcount(mask8)
half_mask2 = spoke + ocupacao em duas metades da roda
pair_mask4 = spoke + ocupacao em quatro pares adjacentes
mask8      = spoke + mascara completa de 8 bits
```

Escalas:

```text
N = 10M, 50M, 100M
alpha = 0.03, 0.07, 0.14, 0.28, 0.50, 0.70
```

---

## 2. Hipotese

Se `mask8` ganha informacao por ter mais estados, entao uma assinatura intermediaria pode oferecer melhor custo-beneficio, mesmo com menor MI total.

## Predicao

Esperava-se observar:

```text
mask8 maior MI absoluta;
representacoes compactas maior bits/estado;
alguma representacao intermediaria em fronteira Pareto.
```

## Criterio de Sucesso

O teste apoia a hipotese se houver separacao clara entre:

```text
maximo de informacao total;
maximo de eficiencia por estado;
representacoes intermediarias nao dominadas.
```

---

## 3. Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c30_custo_beneficio_estados.py
```

Status:

```text
C30_CUSTO_BENEFICIO_ESTADOS_OK
```

Checks:

| Check | Resultado |
|---|---|
| `pi(10M) = 664579` | passou |
| `pi(50M) = 3001134` | passou |
| `pi(100M) = 5761455` | passou |
| MI de gaps nao negativa | passou |
| Shuffle control com 20 seeds | passou |
| Jitter control com 20 seeds | passou |

---

## 4. Resultado Agregado

Media sobre 18 cortes (`3` escalas x `6` alphas):

| Representacao | MI media | estados medios | bits/estado | retencao vs mask8 | ganho/estado extra vs dead_count |
|---|---:|---:|---:|---:|---:|
| `dead_count` | 1.14731 | 56 | 0.02049 | 51.77% | n/a |
| `half_mask2` | 0.93477 | 24 | 0.03895 | 42.62% | 0.006642 |
| `pair_mask4` | 1.30348 | 118 | 0.01105 | 59.05% | 0.002519 |
| `mask8` | 2.23036 | 1002 | 0.00223 | 100.00% | 0.001145 |

Leitura:

```text
mask8 maximiza informacao total.
half_mask2 maximiza bits por estado, mas perde MI absoluta.
pair_mask4 e intermediaria: ganha sobre dead_count em MI, com custo muito menor que mask8.
```

---

## 5. Fronteira Pareto

As quatro representacoes apareceram na fronteira Pareto nos 18 cortes:

```text
dead_count: 18/18
half_mask2: 18/18
pair_mask4: 18/18
mask8: 18/18
```

Isso ocorre porque nenhuma delas domina todas as outras simultaneamente em:

```text
maior MI;
menor numero de estados.
```

---

## 6. Interpretacao

Para contribuicao teorica:

```text
mask8 e a assinatura mais informativa.
```

Para custo operacional:

```text
half_mask2 e a mais eficiente por estado.
```

Para compromisso:

```text
pair_mask4 parece ser a melhor candidata intermediaria:
mais MI que dead_count,
muito menos estados que mask8.
```

### Decisao

Nao substituir `mask8` como objeto teorico principal. Mas, para algoritmos ou modelos compactos, `pair_mask4` deve entrar como alternativa.

---

## 7. Red Team

**Possivel contraexemplo:** bits/estado favorece assinaturas muito pequenas, mesmo que elas percam informacao demais para uso real.

**Risco de artefato:** medio. O numero de estados distintos depende da janela, do alpha e da escala.

**Risco de benchmark injusto:** presente. MI total favorece `mask8`; bits/estado favorece assinaturas compactas. Por isso a decisao deve usar fronteira Pareto.

**Metrica mede avanco real?** Parcial. Mede custo informacional, nao custo computacional direto nem predicao operacional.

**Conclusao:** manter como R2. Proximo teste deve verificar estabilidade por janelas locais.

---

## 8. Conclusao C30

```text
C30_CUSTO_BENEFICIO_ESTADOS_OK
```

Resultado experimental:

```text
mask8 vence em MI total.
half_mask2 vence em bits por estado.
pair_mask4 e a melhor assinatura intermediaria para custo-beneficio.
```

Proximo passo:

```text
C31 -- estabilidade por janelas locais:
medir se mask8 e pair_mask4 vencem dead_count na maioria das janelas.
```
