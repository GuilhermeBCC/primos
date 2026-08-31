---
id: CCL-teorema-assinatura-parcial-v1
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_assinatura_parcial_v1.md`
> - **digest da origem:** `4cc2f54cf4a9cdde…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_teorema_assinatura_parcial.py

---
# Teorema da Assinatura Parcial v1

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Validacao computacional: `../codigos/validar_teorema_assinatura_parcial.py`

---

## 1. Objetivo

Formalizar a assinatura:

```text
(spoke, dead_Q)
```

como estatistica finita da cascata primorial.

O papel deste teorema e separar o que ja esta provado em nivel finito do que ainda e hipotese global.

Resultado formal:

```text
dead_Q(t) e o tamanho da uniao parcial dos hiperplanos de divisibilidade
que atingem o giro t.
```

Resultado empirico associado:

```text
(spoke, dead_Q) particiona candidatos em regimes locais de gap
com ganho preditivo validado temporalmente.
```

---

## 2. Definicoes

Seja:

$$
W=P_k\#,
\qquad
U_W=\{r:0\le r<W,\ \gcd(r,W)=1\}.
$$

Todo candidato coprimo a `W` e escrito como:

$$
N=r+Wt,
\qquad r\in U_W,\quad t\ge 0.
$$

Para cada primo `q` que nao divide `W`, defina:

$$
h(q,r)=-rW^{-1}\pmod q.
$$

O hiperplano rotativo de `q` sobre o spoke `r` e:

$$
H_{q,r}=\{t\ge 0: t\equiv h(q,r)\pmod q,\ r+Wt\ge q^2\}.
$$

A condicao `r+Wt >= q^2` remove o caso em que o proprio primo `q` seria contado como composto.

Para um corte `Q`, defina o conjunto de spokes mortos no giro `t`:

$$
M_Q(t)=
\{r\in U_W:\exists q\le Q,\ q\nmid W,\ t\in H_{q,r}\}.
$$

Defina:

$$
dead_Q(t)=|M_Q(t)|.
$$

A assinatura parcial de um candidato `N=r+Wt` e:

$$
A_Q(N)=(r,dead_Q(t)).
$$

---

## 3. Teorema 7 -- Assinatura Parcial

### Enunciado

Fixe uma roda primorial `W=P_k#` e um corte `Q`. Para todo giro `t`, `dead_Q(t)` satisfaz:

1. **Exatidao parcial**

$$
r\in M_Q(t)
$$

se e somente se existe primo `q<=Q`, com `q` nao dividindo `W`, tal que:

$$
q\mid r+Wt
\qquad\text{e}\qquad
q^2\le r+Wt.
$$

2. **Limite finito**

$$
0\le dead_Q(t)\le \varphi(W).
$$

3. **Monotonicidade em Q**

Se `Q_1<=Q_2`, entao:

$$
dead_{Q_1}(t)\le dead_{Q_2}(t).
$$

4. **Particionamento finito**

A aplicacao:

$$
A_Q:r+Wt\mapsto(r,dead_Q(t))
$$

particiona os candidatos coprimos a `W` em no maximo:

$$
\varphi(W)(\varphi(W)+1)
$$

classes.

---

## 4. Prova

Pelo Teorema da Rotacao, para `q` primo que nao divide `W`,

$$
q\mid r+Wt
$$

se e somente se:

$$
t\equiv -rW^{-1}\pmod q.
$$

A definicao de `h(q,r)` torna essa congruencia:

$$
t\equiv h(q,r)\pmod q.
$$

Assim, para um par `(q,r)`, o conjunto de giros em que `q` divide `r+Wt` e uma progressao modular em `t`. Ao impor `r+Wt>=q^2`, a progressao passa a marcar apenas multiplos compostos de `q`.

Logo:

$$
t\in H_{q,r}
$$

se e somente se:

$$
q\mid r+Wt
\quad\text{e}\quad
q^2\le r+Wt.
$$

Como `M_Q(t)` foi definido como a uniao desses eventos para todos os primos `q<=Q` que nao dividem `W`, obtemos a exatidao parcial.

O conjunto `M_Q(t)` e subconjunto de `U_W`. Portanto:

$$
0\le |M_Q(t)|\le |U_W|=\varphi(W).
$$

Pela definicao:

$$
M_Q(t)=\bigcup_{\substack{q\le Q\\q\nmid W}}\{r\in U_W:t\in H_{q,r}\}.
$$

Se `Q_1<=Q_2`, todo primo usado em `M_{Q_1}(t)` tambem aparece na construcao de `M_{Q_2}(t)`. Assim:

$$
M_{Q_1}(t)\subseteq M_{Q_2}(t),
$$

e portanto:

$$
dead_{Q_1}(t)=|M_{Q_1}(t)|
\le
|M_{Q_2}(t)|=dead_{Q_2}(t).
$$

Por fim, `r` pode assumir `phi(W)` valores. O valor `dead_Q(t)` pode assumir apenas inteiros entre `0` e `phi(W)`, totalizando `phi(W)+1` possibilidades. Logo a assinatura:

$$
(r,dead_Q(t))
$$

possui no maximo:

$$
\varphi(W)(\varphi(W)+1)
$$

classes. `□`

---

## 5. Corolario -- Cascata Completa Como Caso-Limite

Fixe um limite `N_max`. Se, para todo candidato considerado `N=r+Wt<=N_max`, o corte `Q` satisfaz:

$$
Q\ge \sqrt{N},
$$

entao `M_Q(t)` contem exatamente os spokes compostos do giro `t`, fora dos casos-base da roda.

Isso ocorre porque todo composto `N` possui algum fator primo `q<=sqrt(N)`. Como `N` e coprimo a `W`, esse fator nao divide `W`. Assim, ele aparece na uniao de hiperplanos quando `Q>=sqrt(N)`.

Quando `Q<sqrt(N)`, a assinatura e parcial: ela registra apenas os compostos detectados pelos hiperplanos ate `Q`.

---

## 6. Evidencia Computacional

Comando:

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_teorema_assinatura_parcial.py
```

Status:

```text
VALIDACAO_TEOREMA_ASSINATURA_PARCIAL_OK
```

Validacoes formais:

| W | limite | Q | hiperplanos = divisibilidade direta | limites | monotonia |
|---:|---:|---:|---|---|---|
| 30 | 2.000.000 | 223 | sim | sim | sim |
| 30 | 2.000.000 | 887 | sim | sim | sim |
| 210 | 2.000.000 | 223 | sim | sim | sim |
| 210 | 2.000.000 | 887 | sim | sim | sim |

Teste empirico de gaps:

| W | Q | `dead_Q` hist | `(spoke, dead_Q)` hist | cobertura |
|---:|---:|---:|---:|---:|
| 30 | 223 | 6.45% | 9.68% | 100.00% |
| 30 | 887 | 11.84% | 17.34% | 99.99% |
| 210 | 223 | 1.16% | 3.10% | 99.22% |
| 210 | 887 | 1.54% | 3.64% | 99.39% |

Leitura:

```text
A parte formal vale em W=30 e W=210.
A parte preditiva e mais forte em W=30 neste desenho experimental.
```

---

## 7. Limite de Honestidade

Este teorema nao prova uma lei geral dos gaps primos.

Ele prova uma estrutura finita:

```text
dead_Q(t) = tamanho da uniao parcial dos hiperplanos que atingem t.
```

E registra uma evidencia empirica:

```text
(spoke, dead_Q) reduz erro de predicao de gaps em testes temporais.
```

A passagem para uma afirmacao assintotica ainda nao esta provada. Para isso, sera necessario controlar como a distribuicao de `dead_Q(t)` evolui quando:

```text
N cresce,
W cresce,
Q cresce em funcao de N.
```

---

## 8. Proximo Passo

O caminho mais promissor para contribuicao geral e transformar T7 em uma teoria de informacao parcial da cascata:

```text
I_Q = informacao carregada pela uniao parcial dos hiperplanos ate Q.
```

Proxima etapa recomendada:

```text
T8 -- Entropia da Assinatura Parcial
```

Objetivo:

```text
medir e formalizar quanta incerteza sobre primalidade/gaps e removida por dead_Q.
```
