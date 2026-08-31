---
id: CCL-c23-bits-por-hiperplano-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c23_bits_por_hiperplano_2026-05-10.md`
> - **digest da origem:** `9439be576ff2d1e9…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c23_bits_por_hiperplano.py

---
# C23 -- Bits Removidos por Hiperplano

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c23_bits_por_hiperplano.py`

---

## Objetivo

Medir:

```text
bits removidos / #hiperplanos usados
```

e conectar:

```text
T8: informacao em bits
C21: custo-beneficio por #hiperplanos
```

---

## Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c23_bits_por_hiperplano.py
```

Status:

```text
C23_T9_BITS_POR_HIPERPLANO_OK
```

---

## Resultado Total

| Q | #q | I(prime; dead_Q) | prime bits/#q | I(gap; spoke,dead_Q) | gap bits/#q |
|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 0.04044 | 0.0008988 | 1.05156 | 0.023368 |
| 331 | 64 | 0.04710 | 0.0007359 | 1.07539 | 0.016803 |
| 467 | 88 | 0.05400 | 0.0006136 | 1.10202 | 0.012523 |
| 661 | 118 | 0.06136 | 0.0005200 | 1.13068 | 0.009582 |
| 887 | 151 | 0.06821 | 0.0004517 | 1.15893 | 0.007675 |
| 1223 | 197 | 0.07614 | 0.0003865 | 1.19300 | 0.006056 |
| 1601 | 249 | 0.08314 | 0.0003339 | 1.22560 | 0.004922 |

---

## Resultado Marginal

| Salto | extra q | prime bits extras/#q | gap bits extras/#q |
|---|---:|---:|---:|
| 223 -> 331 | 19 | 0.0003503 | 0.0012545 |
| 331 -> 467 | 24 | 0.0002873 | 0.0011092 |
| 467 -> 661 | 30 | 0.0002455 | 0.0009555 |
| 661 -> 887 | 33 | 0.0002076 | 0.0008560 |
| 887 -> 1223 | 46 | 0.0001723 | 0.0007408 |
| 1223 -> 1601 | 52 | 0.0001346 | 0.0006269 |

---

## Conclusao

```text
Q=223 maximiza eficiencia informacional por hiperplano.
Q=1601 maximiza informacao total removida.
```

A curva de bits por hiperplano cai tanto para primalidade quanto para gaps. Isso confirma, em linguagem informacional, a fronteira custo-beneficio observada em C21.
