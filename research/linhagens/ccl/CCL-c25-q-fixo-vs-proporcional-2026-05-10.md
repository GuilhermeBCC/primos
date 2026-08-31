---
id: CCL-c25-q-fixo-vs-proporcional-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c25_q_fixo_vs_proporcional_2026-05-10.md`
> - **digest da origem:** `71d448608b0654dd…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c25_q_fixo_vs_proporcional.py

---
# C25 -- Q Fixo vs Q Proporcional a sqrt(N)

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c25_q_fixo_vs_proporcional.py`

---

## 1. Objetivo

Comparar dois regimes de escala para o corte `Q`:

```text
Q fixo
Q proporcional a sqrt(N)
```

Os cortes fixos sao os canônicos de C21-C24:

```text
Q = 223, 887, 1601
```

Os cortes proporcionais preservam, em `N=50M`, as frações `Q/sqrt(N)` desses cortes em `N=10M`:

| Nivel | Q em 10M | fracao de sqrt(10M) | Q proporcional em 50M |
|---|---:|---:|---:|
| conservador | 223 | 7.05% | 499 |
| intermediario | 887 | 28.06% | 1.984 |
| teto | 1.601 | 50.63% | 3.580 |

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c25_q_fixo_vs_proporcional.py
```

Status:

```text
C25_Q_FIXO_VS_PROPORCIONAL_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 50.000.000 |
| Limite de referencia | 10.000.000 |
| Roda | 30 |
| Primos ate N | 3.001.134 |
| Referencia `pi(50M)` | 3.001.134 |
| `sqrt(50M)` | 7.071 |
| `sqrt(10M)` | 3.162 |
| Amostras primalidade | 13.333.326 |
| Amostras gaps | 3.001.123 |

---

## 4. Resultado -- Q Fixo

| Nivel | Q | #q | Q/sqrt(N) | I(prime) | prime bits/#q | I(gap) | gap bits/#q |
|---|---:|---:|---:|---:|---:|---:|---:|
| conservador | 223 | 45 | 3.15% | 0.03571 | 0.0007935 | 1.02810 | 0.022847 |
| intermediario | 887 | 151 | 12.54% | 0.05640 | 0.0003735 | 1.10725 | 0.007333 |
| teto | 1.601 | 249 | 22.64% | 0.06787 | 0.0002726 | 1.15581 | 0.004642 |

---

## 5. Resultado -- Q Proporcional a sqrt(N)

| Nivel | Q | #q | Q/sqrt(N) | I(prime) | prime bits/#q | I(gap) | gap bits/#q |
|---|---:|---:|---:|---:|---:|---:|---:|
| conservador | 499 | 92 | 7.06% | 0.04692 | 0.0005100 | 1.06976 | 0.011628 |
| intermediario | 1.984 | 296 | 28.06% | 0.07231 | 0.0002443 | 1.17565 | 0.003972 |
| teto | 3.580 | 497 | 50.63% | 0.08608 | 0.0001732 | 1.24151 | 0.002498 |

---

## 6. Comparacao Direta

| Nivel | Q fixo | Q prop. | ganho I(prime) | ganho I(gap) | delta prime bits/#q | delta gap bits/#q |
|---|---:|---:|---:|---:|---:|---:|
| conservador | 223 | 499 | +0.01121 | +0.04166 | -0.0002835 | -0.011219 |
| intermediario | 887 | 1.984 | +0.01591 | +0.06840 | -0.0001292 | -0.003361 |
| teto | 1.601 | 3.580 | +0.01821 | +0.08569 | -0.0000994 | -0.002144 |

---

## 7. Interpretacao

O corte proporcional a `sqrt(N)` recupera mais informacao total:

```text
I(prime) aumenta em todos os niveis.
I(gap) aumenta em todos os niveis.
```

Mas a eficiencia por hiperplano cai em todos os niveis:

```text
prime bits/#q cai.
gap bits/#q cai.
```

Isso separa dois objetivos:

| Objetivo | Regime melhor |
|---|---|
| Estabilidade operacional e custo baixo | Q fixo |
| Comparacao relativa com a cascata completa | Q proporcional a sqrt(N) |
| Maximo de informacao total | Q proporcional |
| Maximo de eficiencia por hiperplano | Q fixo |

---

## 8. Conclusao C25

```text
C25_Q_FIXO_VS_PROPORCIONAL_OK
```

Resultado validado:

```text
Q proporcional a sqrt(N) aumenta a informacao total, mas reduz a eficiencia por hiperplano.
```

Limite de honestidade:

```text
Este teste compara apenas N=50M contra a referencia de fracoes de N=10M.
Ainda nao estabelece uma lei assintotica para Q/sqrt(N).
```

---

## 9. Proximo Passo

Para contribuir ao problema geral, o proximo passo nao deve ser apenas aumentar `N`. A frente agora tem uma escolha teorica:

```text
formalizar dois regimes de escala:
1. Q fixo: assinatura operacional local.
2. Q = alpha sqrt(N): assinatura relativa a cascata completa.
```

Teste recomendado:

```text
C26 -- comparar alphas fixos em N=10M e N=50M:
alpha = 0.07, 0.28, 0.50
```

Objetivo: medir se `I(alpha)` fica mais estavel quando `Q/sqrt(N)` e mantido constante.
