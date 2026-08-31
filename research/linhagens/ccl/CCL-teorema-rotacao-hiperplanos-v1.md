---
id: CCL-teorema-rotacao-hiperplanos-v1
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_rotacao_hiperplanos_v1.md`
> - **digest da origem:** `c98f00ff87e8142d…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_rotacao_hiperplanos.py

---
# Teorema da Rotacao dos Hiperplanos v1

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Validacao computacional: `../codigos/validar_rotacao_hiperplanos.py`

---

## 1. Objetivo

Formalizar a frase operacional da pesquisa:

> cada primo `q` maior que a base da roda funciona como um ponteiro que gira no odometro.

Essa formulacao e a versao endereco/odometro do Teorema dos Hiperplanos.

---

## 2. Notacao

Seja

$$
W=P_k\#.
$$

Todo inteiro pode ser escrito como

$$
N=r+Wt,
$$

onde `r=N mod W` e o endereco/spoke, e `t=floor(N/W)` e o odometro.

Assuma que `q` e primo e `q > p_k`. Entao `gcd(W,q)=1`, portanto existe o inverso multiplicativo

$$
W^{-1}\pmod q.
$$

---

## 3. Teorema 4 -- Rotacao dos Hiperplanos

### Enunciado

Fixados `W=P_k#` e um primo `q>p_k`, a condicao

$$
q\mid N
$$

para `N=r+Wt` equivale a

$$
t \equiv -rW^{-1}\pmod q.
$$

Para cada spoke `r`, existe exatamente uma classe morta de odometro modulo `q`:

$$
h(q,r)= -rW^{-1}\pmod q.
$$

Quando `r` muda, a classe morta muda linearmente:

$$
h(q,r_2)-h(q,r_1)\equiv -(r_2-r_1)W^{-1}\pmod q.
$$

Assim, o hiperplano de divisibilidade por `q` aparece no odometro como um ponteiro com periodo `q`.

### Prova

Comece com a decomposicao endereco/odometro:

$$
N=r+Wt.
$$

A condicao `q|N` e

$$
r+Wt\equiv 0\pmod q.
$$

Como `q>p_k`, nenhum fator de `W=P_k#` e igual a `q`. Logo

$$
\gcd(W,q)=1,
$$

e existe `W^{-1} mod q`. Multiplicando a congruencia por esse inverso,

$$
t \equiv -rW^{-1}\pmod q.
$$

Isso mostra que, para um `r` fixo, os odometros mortos sao exatamente

$$
t=h(q,r)+\ell q,\qquad \ell\in\mathbb{Z}_{\geq 0}.
$$

Para a linearidade em `r`, subtraia as duas classes:

$$
h(q,r_2)-h(q,r_1)
\equiv -r_2W^{-1}+r_1W^{-1}
\equiv -(r_2-r_1)W^{-1}\pmod q.
$$

Portanto a classe morta gira com periodo `q` e deslocamento linear controlado por `W^{-1}`. `□`

---

## 4. Exemplo: Roda 30 e q=7

Na roda

$$
W=30,
$$

temos

$$
30\equiv 2\pmod 7,\qquad 30^{-1}\equiv 4\pmod 7.
$$

Logo

$$
h(7,r)\equiv -4r\pmod 7.
$$

Para os spokes vivos de 30:

| r | h(7,r) |
|---:|---:|
| 1 | 3 |
| 7 | 0 |
| 11 | 5 |
| 13 | 4 |
| 17 | 2 |
| 19 | 1 |
| 23 | 6 |
| 29 | 3 |

O valor repetido em `h=3` ocorre porque os 8 spokes da roda 30 sao projetados em 7 classes modulo 7.

---

## 5. Validacao Computacional

Comando:

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_rotacao_hiperplanos.py
```

O script valida:

1. `q | (r+Wt)` se e somente se `t mod q = -rW^{-1} mod q`;
2. a diferenca entre classes mortas obedece a formula linear;
3. o periodo em `t` e exatamente `q`.

Casos testados:

| k | W | q |
|---:|---:|---:|
| 3 | 30 | 7 |
| 3 | 30 | 11 |
| 3 | 30 | 13 |
| 4 | 210 | 11 |
| 4 | 210 | 13 |
| 5 | 2310 | 13 |

Resultado:

```text
VALIDACAO_ROTACAO_HIPERPLANOS_OK
```

---

## 6. Leitura para a Pesquisa

O Teorema 2 diz que divisibilidade por `q` e um hiperplano nos coeficientes. O Teorema 3 separa esses coeficientes em endereco e odometro. O Teorema 4 mostra a forma desse hiperplano depois da separacao:

$$
t \equiv h(q,r)\pmod q.
$$

Portanto a visualizacao dos ponteiros no odometro nao e metafora livre; ela e uma representacao da mesma equacao linear em coordenadas `r,t`.
