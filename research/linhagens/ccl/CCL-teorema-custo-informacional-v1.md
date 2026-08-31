---
id: CCL-teorema-custo-informacional-v1
tipo_documento: formal.prova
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_custo_informacional_v1.md`
> - **digest da origem:** `1a7ea6c7fb08e27f…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: c23_bits_por_hiperplano.py

---
# Teorema do Custo Informacional v1

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Validacao computacional: `../codigos/c23_bits_por_hiperplano.py`

---

## 1. Objetivo

Conectar a entropia da assinatura parcial de T8 com a fronteira custo-beneficio de C21.

A pergunta medida aqui e:

```text
quantos bits sao removidos por hiperplano usado?
```

O custo usado e:

```text
#hiperplanos = #primos q <= Q que nao dividem W.
```

---

## 2. Definicoes

Seja `Y` uma variavel alvo:

```text
Y_prime = indicador de primalidade
Y_gap   = gap ate o proximo primo
```

Seja `X_Q` uma assinatura parcial:

```text
X_Q = dead_Q
X_Q = (spoke, dead_Q)
```

Por T8, a informacao removida e:

$$
I_Q(Y;X_Q)=H(Y)-H(Y|X_Q).
$$

Defina o custo:

$$
C(Q)=|\{q\le Q:q\ \text{primo},\ q\nmid W\}|.
$$

Defina a eficiencia informacional total:

$$
E_Q(Y;X_Q)=\frac{I_Q(Y;X_Q)}{C(Q)}.
$$

Para dois cortes `Q_1<Q_2`, defina a eficiencia marginal:

$$
\Delta E_{Q_1,Q_2}(Y;X)
=
\frac{I_{Q_2}(Y;X)-I_{Q_1}(Y;X)}
{C(Q_2)-C(Q_1)}.
$$

---

## 3. Teorema 9 -- Custo Informacional

### Enunciado

Em qualquer amostra finita:

1. `E_Q(Y;X_Q)` mede bits removidos por hiperplano usado.
2. `Delta E_{Q_1,Q_2}` mede bits adicionais por hiperplano extra.
3. Se `I_Q` cresce com `Q`, mas `E_Q` cai, entao ha fronteira custo-beneficio: cortes maiores removem mais bits totais, porem com menor eficiencia media.

---

## 4. Prova

Por T8:

$$
I_Q(Y;X_Q)=H(Y)-H(Y|X_Q)
$$

mede em bits a reducao de incerteza sobre `Y` apos conhecer a assinatura `X_Q`.

O custo `C(Q)` conta quantos hiperplanos de divisibilidade entram na assinatura ate o corte `Q`. Dividir informacao por custo produz:

$$
E_Q=\frac{\text{bits removidos}}{\text{hiperplanos usados}}.
$$

Logo `E_Q` mede a eficiencia media por hiperplano.

Para dois cortes, o numerador:

$$
I_{Q_2}-I_{Q_1}
$$

mede os bits adicionais removidos ao passar de `Q_1` para `Q_2`; o denominador:

$$
C(Q_2)-C(Q_1)
$$

mede quantos hiperplanos foram adicionados. Portanto `Delta E` mede a eficiencia marginal.

Se `I_Q` aumenta com `Q`, mas `E_Q` diminui, os cortes maiores sao melhores em ganho bruto e piores em eficiencia media. Isso define uma fronteira custo-beneficio, nao um unico corte vencedor. `□`

---

## 5. Validacao Computacional

Comando:

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c23_bits_por_hiperplano.py
```

Status:

```text
C23_T9_BITS_POR_HIPERPLANO_OK
```

Parametros:

| Parametro | Valor |
|---|---:|
| Limite | 10.000.000 |
| Roda | 30 |
| Primos ate N | 664.579 |
| `sqrt(N)` | 3.162 |
| Cortes Q | 223, 331, 467, 661, 887, 1223, 1601 |

---

## 6. Resultado Total

### Primalidade usando `dead_Q`

| Q | #q usados | I(prime; dead_Q) | bits/#q | reducao |
|---:|---:|---:|---:|---:|
| 223 | 45 | 0.04044 | 0.0008988 | 4.99% |
| 331 | 64 | 0.04710 | 0.0007359 | 5.81% |
| 467 | 88 | 0.05400 | 0.0006136 | 6.67% |
| 661 | 118 | 0.06136 | 0.0005200 | 7.58% |
| 887 | 151 | 0.06821 | 0.0004517 | 8.42% |
| 1223 | 197 | 0.07614 | 0.0003865 | 9.40% |
| 1601 | 249 | 0.08314 | 0.0003339 | 10.26% |

### Gaps usando `(spoke, dead_Q)`

| Q | #q usados | I(gap; spoke,dead_Q) | bits/#q | reducao |
|---:|---:|---:|---:|---:|
| 223 | 45 | 1.05156 | 0.023368 | 25.21% |
| 331 | 64 | 1.07539 | 0.016803 | 25.78% |
| 467 | 88 | 1.10202 | 0.012523 | 26.42% |
| 661 | 118 | 1.13068 | 0.009582 | 27.11% |
| 887 | 151 | 1.15893 | 0.007675 | 27.79% |
| 1223 | 197 | 1.19300 | 0.006056 | 28.60% |
| 1601 | 249 | 1.22560 | 0.004922 | 29.38% |

---

## 7. Resultado Marginal

### Primalidade

| Salto | hiperplanos extras | bits adicionais | bits extras/#hiperplano |
|---|---:|---:|---:|
| 223 -> 331 | 19 | 0.00666 | 0.0003503 |
| 331 -> 467 | 24 | 0.00689 | 0.0002873 |
| 467 -> 661 | 30 | 0.00737 | 0.0002455 |
| 661 -> 887 | 33 | 0.00685 | 0.0002076 |
| 887 -> 1223 | 46 | 0.00793 | 0.0001723 |
| 1223 -> 1601 | 52 | 0.00700 | 0.0001346 |

### Gaps

| Salto | hiperplanos extras | bits adicionais | bits extras/#hiperplano |
|---|---:|---:|---:|
| 223 -> 331 | 19 | 0.02384 | 0.0012545 |
| 331 -> 467 | 24 | 0.02662 | 0.0011092 |
| 467 -> 661 | 30 | 0.02866 | 0.0009555 |
| 661 -> 887 | 33 | 0.02825 | 0.0008560 |
| 887 -> 1223 | 46 | 0.03407 | 0.0007408 |
| 1223 -> 1601 | 52 | 0.03260 | 0.0006269 |

---

## 8. Interpretacao

O resultado confirma a fronteira custo-beneficio:

```text
Q=223 maximiza bits por hiperplano.
Q=1601 maximiza bits totais removidos.
```

Para primalidade:

```text
I(prime; dead_Q) cresce de 0.04044 para 0.08314 bits,
mas bits/#q cai de 0.0008988 para 0.0003339.
```

Para gaps:

```text
I(gap; spoke,dead_Q) cresce de 1.05156 para 1.22560 bits,
mas bits/#q cai de 0.023368 para 0.004922.
```

Assim, cortes maiores carregam mais informacao total, mas cada hiperplano adicional contribui menos informacao media.

---

## 9. Limite de Honestidade

Este resultado e finito e depende de:

```text
N=10M,
W=30,
alvos escolhidos,
cortes Q testados.
```

Ele nao prova uma lei assintotica de decaimento informacional. O que foi validado e uma curva finita de custo informacional.

---

## 10. Proximo Passo

Existem dois caminhos naturais:

1. **Escala:** repetir C23/T9 em `N=50M` para testar estabilidade dos bits por hiperplano.
2. **Teoria:** formular uma hipotese de decaimento marginal:

```text
Delta I por hiperplano diminui conforme Q cresce.
```

Essa hipotese ainda precisa de mais escalas antes de virar enunciado forte.
