---
id: CCL-c31-estabilidade-janelas-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md`
> - **digest da origem:** `38312b871da6c1cf…`
> - **o original declara:** *"Nivel de rigor: R2 forte."* · *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c31_estabilidade_janelas.py

---
# C31 -- Estabilidade por Janelas Locais

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-13  
> Script: `../codigos/c31_estabilidade_janelas.py`  
> Resultado bruto: `c31_estabilidade_janelas_2026-05-13.json`

---

## 1. Status

Resultado experimental forte.

Nivel de rigor: R2 forte.

O teste divide `N=100M` em 10 janelas de `10M` e compara, para gaps:

```text
spoke + dead_count
spoke + pair_mask4
spoke + mask8
```

Alphas testados:

```text
alpha = 0.07, 0.28, 0.50
```

---

## 2. Hipotese

Se o ganho de `mask8` e `pair_mask4` for estrutural e nao apenas efeito do agregado global, entao essas representacoes devem vencer `dead_count` na maioria das janelas locais.

## Predicao

Esperava-se observar:

```text
mask8 vence dead_count na maioria das janelas;
pair_mask4 vence dead_count na maioria das janelas;
shuffle e jitter passam localmente.
```

## Criterio de Sucesso

A hipotese sera apoiada se cada representacao vencer em pelo menos `8/10` janelas por alpha, com controles passando.

---

## 3. Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c31_estabilidade_janelas.py
```

Status:

```text
C31_ESTABILIDADE_JANELAS_OK
```

Checks:

| Check | Resultado |
|---|---|
| `pi(100M) = 5761455` | passou |
| Shuffle control local | passou |
| Jitter control local | passou |
| `mask8` vence em todas as janelas | passou |
| `pair_mask4` vence em todas as janelas | passou |

---

## 4. Resultado Agregado

### alpha = 0.07

| Representacao | vitorias | delta medio | sigma | min | max | razao media |
|---|---:|---:|---:|---:|---:|---:|
| `pair_mask4` | 10/10 | 0.16475 | 0.01216 | 0.15412 | 0.19675 | 1.1524x |
| `mask8` | 10/10 | 0.94747 | 0.06208 | 0.89682 | 1.11402 | 1.8768x |

### alpha = 0.28

| Representacao | vitorias | delta medio | sigma | min | max | razao media |
|---|---:|---:|---:|---:|---:|---:|
| `pair_mask4` | 10/10 | 0.12044 | 0.01247 | 0.11466 | 0.15768 | 1.1011x |
| `mask8` | 10/10 | 1.15816 | 0.10782 | 1.06321 | 1.42846 | 1.9715x |

### alpha = 0.50

| Representacao | vitorias | delta medio | sigma | min | max | razao media |
|---|---:|---:|---:|---:|---:|---:|
| `pair_mask4` | 10/10 | 0.09419 | 0.02179 | 0.08247 | 0.15767 | 1.0751x |
| `mask8` | 10/10 | 1.26694 | 0.09661 | 1.15530 | 1.43733 | 2.0116x |

Resultado central:

```text
pair_mask4 venceu dead_count em 30/30 janelas.
mask8 venceu dead_count em 30/30 janelas.
```

---

## 5. Interpretacao

O ganho de `mask8` nao e apenas efeito do agregado global. Ele aparece em todas as janelas locais testadas.

`pair_mask4` tambem vence em todas as janelas, mas com ganho menor. Isso confirma sua funcao como assinatura intermediaria de custo-beneficio:

```text
pair_mask4: ganho menor, custo muito menor.
mask8: ganho maior, custo maior.
```

---

## 6. Red Team

**Possivel contraexemplo:** janelas menores podem ter maior variancia e reduzir a taxa de vitoria.

**Risco de artefato:** medio. As janelas sao contiguas e nao independentes no sentido probabilistico forte.

**Risco de benchmark injusto:** presente. `mask8` tem mais estados que `dead_count`; por isso C30 deve acompanhar C31 na interpretacao.

**Metrica mede avanco real?** Parcial. Mede estabilidade informacional local, nao predicao operacional.

**Explicacao alternativa:** `mask8` e `pair_mask4` recuperam informacao descartada por `popcount`. O resultado local mostra robustez, mas nao prova uma lei de gaps.

**Conclusao:** manter como R2 forte. O conjunto C29-C31 sustenta que a rota de gaps com assinaturas refinadas merece formalizacao e teste operacional.

---

## 7. Conclusao C31

```text
C31_ESTABILIDADE_JANELAS_OK
```

Resultado experimental:

```text
mask8 e pair_mask4 vencem dead_count em todas as janelas locais testadas.
```

Proximo passo recomendado:

```text
C32 -- teste operacional:
usar dead_count, pair_mask4 e mask8 como features para predizer classes de gap
em treino/teste temporal, medindo log-loss, acuracia por top-k ou reducao de entropia fora da amostra.
```
