---
id: CCL-teorema-cascata-exata-v1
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_cascata_exata_v1.md`
> - **digest da origem:** `9290e90d3a2c1a68…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_complemento_cascata.py

---
# Teorema da Cascata Exata v1

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Validacao computacional: `../codigos/validar_complemento_cascata.py`

---

## 1. Objetivo

Transformar a formula operacional dos contadores em teorema:

$$
\operatorname{primo}(N)=\prod_q(1-\delta_{t\bmod q,\ h(q,r)}).
$$

Essa formula nao e aproximacao estatistica; e uma reescrita finita do teste de divisibilidade por primos ate `sqrt(N)`.

---

## 2. Definicoes

Seja

$$
W=P_k\#,\qquad N=r+Wt,\qquad \gcd(r,W)=1.
$$

Para cada primo `q>p_k`, defina

$$
h(q,r)= -rW^{-1}\pmod q.
$$

Defina tambem o indicador

$$
\delta_{a,b}=
\begin{cases}
1,& a=b,\\
0,& a\ne b.
\end{cases}
$$

---

## 3. Teorema 6 -- Cascata Exata

### Enunciado

Para `N>1`, fora dos casos-base dos primos que dividem `W`, vale:

$$
\operatorname{Prime}_W(N)
=
\prod_{\substack{q\ \text{primo}\\p_k<q\leq\sqrt N}}
\left(1-\delta_{t\bmod q,\ h(q,r)}\right).
$$

O produto vale `1` se `N` e primo, e `0` se `N` e composto dentro do dominio coprimo a `W`.

### Prova

Pelo Teorema da Rotacao,

$$
t\bmod q = h(q,r)
$$

se e somente se

$$
q\mid N.
$$

Logo, para cada primo `q` no intervalo `p_k<q<=sqrt(N)`, o fator

$$
1-\delta_{t\bmod q,\ h(q,r)}
$$

vale `0` exatamente quando `q` divide `N`, e vale `1` quando `q` nao divide `N`.

O produto inteiro vale `1` se e somente se nenhum desses primos divide `N`.

Como `gcd(N,W)=1`, os primos `p<=p_k` ja nao dividem `N`. Assim, se nenhum primo `q` com `p_k<q<=sqrt(N)` divide `N`, nenhum primo ate `sqrt(N)` divide `N`.

Um inteiro composto `N` possui ao menos um fator primo menor ou igual a `sqrt(N)`: se `N=ab` com `1<a<=b<N`, entao `a<=sqrt(N)` e algum primo divide `a`. Portanto sobreviver ao produto equivale a ser primo. `□`

---

## 4. Casos Fora do Produto

A formula acima e aplicada no dominio coprimo a `W`. Na implementacao conceitual completa:

1. se `N<2`, nao e primo;
2. se `N` e um primo da base de `W`, e primo;
3. se `gcd(N,W)>1`, nao e primo;
4. caso contrario, aplica-se o produto finito da cascata.

---

## 5. Exemplo: Roda 30

Para `W=30`, os primos da base sao `2,3,5`. Para um candidato coprimo a 30:

$$
N=r+30t,\qquad r\in\{1,7,11,13,17,19,23,29\}.
$$

A cascata e

$$
\operatorname{Prime}_{30}(N)
=
\prod_{\substack{q\ \text{primo}\\7\leq q\leq\sqrt N}}
\left(1-\delta_{t\bmod q,\ -r\cdot 30^{-1}\bmod q}\right).
$$

Cada primo `q` remove uma progressao aritmetica no odometro de cada spoke.

---

## 6. Validacao Computacional

Comando:

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_complemento_cascata.py
```

O script compara a cascata exata contra primalidade por divisao usando primos ate a raiz quadrada. Foram testadas rodas `2,6,30,210,2310` ate os limites descritos no relatorio de validacao.

Resultado:

```text
VALIDACAO_COMPLEMENTO_CASCATA_OK
```

---

## 7. Limite de Originalidade

A formula e matematicamente equivalente ao crivo de Eratostenes com roda. A contribuicao desta pesquisa nao e substituir ferramentas como primesieve; e explicitar a geometria:

```text
crivo = produto de deltas sobre hiperplanos rotativos no odometro.
```

Essa frase conecta divisibilidade, spoke, odometro e produto finito em uma unica linguagem.
