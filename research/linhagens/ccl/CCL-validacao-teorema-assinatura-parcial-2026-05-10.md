---
id: CCL-validacao-teorema-assinatura-parcial-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/validacao_teorema_assinatura_parcial_2026-05-10.md`
> - **digest da origem:** `83ebdb0f00a0f00e…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_teorema_assinatura_parcial.py

---
# Validacao Computacional -- Teorema da Assinatura Parcial

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/validar_teorema_assinatura_parcial.py`

---

## Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_teorema_assinatura_parcial.py
```

Status:

```text
VALIDACAO_TEOREMA_ASSINATURA_PARCIAL_OK
```

---

## Propriedades Validadas

1. `dead_Q` construido por hiperplanos coincide com divisibilidade direta.
2. `0 <= dead_Q(t) <= phi(W)`.
3. `dead_Q(t)` e monotono em `Q`.
4. `(spoke, dead_Q)` define particionamento finito.
5. O histograma `(spoke, dead_Q)` reduz MAE de gaps em teste temporal.

---

## Resultado Formal

| W | limite | Q | match hiperplano/direto | bounds | dead min | dead max |
|---:|---:|---:|---|---|---:|---:|
| 30 | 2.000.000 | 223 | sim | sim | 0 | 8 |
| 30 | 2.000.000 | 887 | sim | sim | 0 | 8 |
| 210 | 2.000.000 | 223 | sim | sim | 5 | 37 |
| 210 | 2.000.000 | 887 | sim | sim | 5 | 43 |

Monotonicidade em `Q`:

| W | monotonia |
|---:|---|
| 30 | sim |
| 210 | sim |

---

## Particionamento

| W | phi(W) | max bins teorico | Q | bins observados |
|---:|---:|---:|---:|---:|
| 30 | 8 | 72 | 223 | 56 |
| 30 | 8 | 72 | 887 | 56 |
| 210 | 48 | 2.352 | 223 | 1.048 |
| 210 | 48 | 2.352 | 887 | 1.242 |

---

## Teste Empirico de Gaps

| W | Q | baseline MAE | `dead_Q` MAE | `dead_Q` ganho | `(spoke, dead_Q)` MAE | `(spoke, dead_Q)` ganho | cobertura |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 223 | 8.58906 | 8.03473 | 6.45% | 7.75765 | 9.68% | 100.00% |
| 30 | 887 | 8.58906 | 7.57255 | 11.84% | 7.09948 | 17.34% | 99.99% |
| 210 | 223 | 8.58964 | 8.49019 | 1.16% | 8.32300 | 3.10% | 99.22% |
| 210 | 887 | 8.58964 | 8.45696 | 1.54% | 8.27681 | 3.64% | 99.39% |

---

## Interpretacao

A parte formal da teoria passou em `W=30` e `W=210`: os hiperplanos computam exatamente a mesma mortalidade parcial obtida por divisibilidade direta.

A parte preditiva nao tem a mesma forca nas duas rodas. Em `W=30`, `(spoke, dead_Q)` tem ganho forte. Em `W=210`, o ganho existe mas e menor neste desenho experimental.

Isso indica que a assinatura parcial e formalmente geral, mas sua utilidade preditiva depende da escolha de roda, escala, corte `Q` e tamanho dos bins.

---

## Conclusao

```text
VALIDACAO_TEOREMA_ASSINATURA_PARCIAL_OK
```

O resultado sustenta a criacao de:

```text
teorema_assinatura_parcial_v1.md
```
