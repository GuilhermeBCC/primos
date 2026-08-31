---
id: CCL-teorema-entropia-assinatura-parcial-v1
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_entropia_assinatura_parcial_v1.md`
> - **digest da origem:** `feac1cacddbc0be9…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_entropia_assinatura_parcial.py

---
# Teorema da Entropia da Assinatura Parcial v1

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Validacao computacional: `../codigos/validar_entropia_assinatura_parcial.py`

---

## 1. Objetivo

Medir quanta incerteza e removida pela assinatura parcial:

```text
dead_Q
(spoke, dead_Q)
```

sobre duas variaveis:

```text
Y_prime = indicador de primalidade
Y_gap   = gap ate o proximo primo
```

O T7 mostrou que `dead_Q` e uma estatistica finita da uniao parcial dos hiperplanos. O T8 mede a informacao carregada por essa estatistica.

---

## 2. Definicoes

Seja:

$$
W=P_k\#,\qquad N=r+Wt,\qquad r\in U_W.
$$

Para um corte `Q`, use a assinatura parcial de T7:

$$
A_Q(N)=(r,dead_Q(t)).
$$

Defina tambem a assinatura reduzida:

$$
D_Q(N)=dead_Q(t).
$$

Para uma variavel alvo `Y`, a entropia de Shannon e:

$$
H(Y)=-\sum_y p(y)\log_2 p(y).
$$

A entropia condicional dada uma assinatura `X` e:

$$
H(Y|X)=\sum_x p(x)H(Y|X=x).
$$

A informacao removida por `X` e a informacao mutua:

$$
I(Y;X)=H(Y)-H(Y|X).
$$

Neste documento:

```text
X = D_Q      ou      X = A_Q
```

---

## 3. Teorema 8 -- Entropia da Assinatura Parcial

### Enunciado

Para qualquer amostra finita de candidatos coprimos a `W`, e para qualquer alvo discreto `Y`, valem:

1. **Informacao nao-negativa**

$$
I(Y;D_Q)\ge 0,
\qquad
I(Y;A_Q)\ge 0.
$$

2. **Refinamento por spoke**

Como `A_Q=(r,D_Q)` refina `D_Q`,

$$
I(Y;A_Q)\ge I(Y;D_Q).
$$

3. **Reducao de incerteza**

As quantidades:

$$
H(Y)-H(Y|D_Q),
\qquad
H(Y)-H(Y|A_Q)
$$

medem em bits quanta incerteza sobre `Y` e removida pela uniao parcial dos hiperplanos ate `Q`.

---

## 4. Prova

A informacao mutua pode ser escrita como divergencia de Kullback-Leibler entre a distribuicao conjunta e o produto das marginais:

$$
I(Y;X)=
\sum_{x,y}p(x,y)\log_2\frac{p(x,y)}{p(x)p(y)}.
$$

Essa divergencia e sempre nao-negativa para distribuicoes discretas. Portanto:

$$
I(Y;D_Q)\ge 0,
\qquad
I(Y;A_Q)\ge 0.
$$

Agora observe que:

$$
A_Q=(r,D_Q).
$$

Conhecer `A_Q` inclui conhecer `D_Q`. Assim, as classes determinadas por `A_Q` refinam as classes determinadas por `D_Q`.

Para cada valor fixo de `D_Q=d`, particionar esse grupo por `r` nao aumenta a entropia condicional media. Em termos de informacao:

$$
H(Y|A_Q)\le H(Y|D_Q).
$$

Subtraindo ambos os lados de `H(Y)`, obtemos:

$$
H(Y)-H(Y|A_Q)\ge H(Y)-H(Y|D_Q),
$$

logo:

$$
I(Y;A_Q)\ge I(Y;D_Q).
$$

Como `dead_Q` foi definido em T7 como o tamanho da uniao parcial dos hiperplanos, `I(Y;D_Q)` mede a informacao carregada por essa uniao parcial. Como `A_Q` adiciona o spoke, `I(Y;A_Q)` mede a informacao da uniao parcial vista dentro do endereco residual da roda. `□`

---

## 5. Validacao Computacional

Comando:

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_entropia_assinatura_parcial.py
```

Status:

```text
VALIDACAO_T8_ENTROPIA_ASSINATURA_PARCIAL_OK
```

### 5.1. Primalidade

Informacao sobre `Y_prime`:

| W | N | Q | H(prime) | I(prime; dead_Q) | reducao | I(prime; spoke,dead_Q) | reducao |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 10.000.000 | 223 | 0.81003 | 0.04044 | 4.99% | 0.04087 | 5.05% |
| 30 | 10.000.000 | 887 | 0.81003 | 0.06821 | 8.42% | 0.06852 | 8.46% |
| 30 | 10.000.000 | 1601 | 0.81003 | 0.08314 | 10.26% | 0.08341 | 10.30% |
| 210 | 2.000.000 | 223 | 0.91050 | 0.00478 | 0.52% | 0.00681 | 0.75% |
| 210 | 2.000.000 | 887 | 0.91050 | 0.01247 | 1.37% | 0.01483 | 1.63% |

Leitura:

```text
dead_Q remove incerteza sobre primalidade.
O ganho cresce com Q.
Em W=30 o efeito e maior neste desenho experimental.
```

### 5.2. Gaps

Informacao sobre o gap exato ate o proximo primo:

| W | N | Q | H(gap) | I(gap; dead_Q) | reducao | I(gap; spoke,dead_Q) | reducao |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 10.000.000 | 223 | 4.17085 | 0.08628 | 2.07% | 1.05156 | 25.21% |
| 30 | 10.000.000 | 887 | 4.17085 | 0.16154 | 3.87% | 1.15893 | 27.79% |
| 30 | 10.000.000 | 1601 | 4.17085 | 0.20563 | 4.93% | 1.22560 | 29.38% |
| 210 | 2.000.000 | 223 | 3.99402 | 0.01681 | 0.42% | 1.27649 | 31.96% |
| 210 | 2.000.000 | 887 | 3.99402 | 0.04000 | 1.00% | 1.30309 | 32.63% |

Leitura:

```text
dead_Q sozinho remove pouca entropia de gap.
(spoke, dead_Q) remove muita entropia de gap exato.
```

Esse efeito deve ser interpretado com cuidado. O spoke restringe a aritmetica residual dos possiveis proximos gaps. Portanto, uma reducao alta de entropia do gap exato nao significa previsao numerica precisa do proximo primo. Ela mostra que a assinatura separa classes aritmeticas de gap.

---

## 6. Conclusao T8

O T8 transforma a assinatura parcial em uma medida informacional:

```text
I_prime(Q) = I(Y_prime; dead_Q)
I_gap(Q)   = I(Y_gap; spoke, dead_Q)
```

Resultados principais:

1. `dead_Q` carrega informacao real sobre primalidade.
2. A informacao de primalidade cresce com `Q`.
3. `(spoke, dead_Q)` carrega informacao forte sobre classes de gap.
4. A informacao de gap nao deve ser confundida com predicao exata de gaps.

---

## 7. Limite de Honestidade

Este teorema usa fatos gerais de entropia discreta e validacao empirica finita.

Ele nao prova que:

```text
I_prime(Q) permanece positivo quando N -> infinito,
I_gap(Q) tem limite assintotico,
ou a assinatura prediz gaps exatos.
```

O que foi estabelecido:

```text
em amostras finitas, dead_Q e (spoke, dead_Q) removem entropia mensuravel
porque condensam a uniao parcial dos hiperplanos de divisibilidade.
```

---

## 8. Proximo Passo

Criar C23/T9 para ligar entropia a custo:

```text
bits removidos por hiperplano usado
```

Isso conecta T8 com a fronteira custo-beneficio de C21:

```text
ganho preditivo / #hiperplanos
informacao / #hiperplanos
```
