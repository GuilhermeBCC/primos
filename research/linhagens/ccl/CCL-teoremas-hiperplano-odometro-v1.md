---
id: CCL-teoremas-hiperplano-odometro-v1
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/teoremas_hiperplano_odometro_v1.md`
> - **digest da origem:** `d67b840c7ee219b4…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_teoremas_2_3.py

---
# Teoremas dos Hiperplanos e da Fatoracao Endereco/Odometro v1

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Validacao computacional: `../codigos/validar_teoremas_2_3.py`

---

## 1. Contexto

Este documento formaliza dois pontos centrais da pesquisa de contadores primoriais:

1. divisibilidade por um primo `q` como equacao linear modular nos coeficientes primoriais;
2. separacao entre a parte cristalizada da roda, chamada aqui de endereco/spoke, e a parte que conta voltas, chamada odometro.

Mixed-radix arithmetic e uma tecnica conhecida em sistemas de numeracao. A contribuicao desta frente e usar radixes primos consecutivos para escrever os filtros do crivo como geometria modular.

---

## 2. Notacao

Sejam `p_1 = 2, p_2 = 3, p_3 = 5, ...` os primos em ordem crescente e

$$
P_k\# = \prod_{i=1}^{k} p_i,\qquad P_0\#=1.
$$

No nivel `m`, todo inteiro `0 <= N < P_{m+1}#` possui representacao unica

$$
N = \sum_{i=0}^{m} c_i P_i\#,
$$

com

$$
0 \leq c_i < p_{i+1}.
$$

Nesta notacao, `c_0` e a semente de paridade; na notacao historica da pesquisa, `c_0=s`, `c_1` multiplica `2`, `c_2` multiplica `6`, `c_3` multiplica `30`, e assim por diante.

---

## 3. Teorema 2 -- Hiperplano de Divisibilidade

### Enunciado

Fixe um primo `q`. No nivel `m`, a condicao

$$
N \equiv 0 \pmod q
$$

equivale a

$$
\sum_{i=0}^{m} c_i P_i\# \equiv 0 \pmod q.
$$

Portanto, o conjunto dos pontos de coordenadas primoriais que representam inteiros divisiveis por `q` e a intersecao do dominio de digitos

$$
D_m=\prod_{i=0}^{m}\{0,\ldots,p_{i+1}-1\}
$$

com o conjunto de solucoes de uma equacao linear modular.

Se `q > p_m`, entao `q` nao divide nenhum `P_i#` com `0 <= i <= m`; logo todos os coeficientes `P_i# mod q` sao nao nulos. No espaco ambiente `F_q^{m+1}`, a equacao

$$
a_0c_0+a_1c_1+\cdots+a_mc_m=0,\qquad a_i=P_i\# \bmod q
$$

define um hiperplano modular de codimensao 1.

### Prova

Pela definicao das coordenadas,

$$
N = \sum_{i=0}^{m} c_iP_i\#.
$$

Reduzindo ambos os lados modulo `q`, obtemos

$$
N \bmod q = \left(\sum_{i=0}^{m} c_iP_i\#\right)\bmod q.
$$

Assim,

$$
N \equiv 0 \pmod q
$$

se e somente se

$$
\sum_{i=0}^{m} c_iP_i\# \equiv 0 \pmod q.
$$

Essa expressao e linear nos coeficientes `c_i`.

Agora suponha `q > p_m`. Para cada `i <= m`, o numero `P_i#` e produto apenas de primos menores ou iguais a `p_i`, e `p_i <= p_m < q`. Portanto `q` nao aparece na fatoracao de `P_i#`, e

$$
\gcd(P_i\#,q)=1.
$$

Como `q` e primo, isso implica `P_i# mod q != 0`. O vetor de coeficientes

$$
(P_0\#,\ldots,P_m\#)\bmod q
$$

e nao nulo em `F_q^{m+1}`. O nucleo de uma forma linear nao nula sobre um corpo finito tem codimensao 1; por isso o conjunto ambiente de solucoes tem `q^m` pontos e forma um hiperplano modular. A caixa de digitos `D_m` seleciona os pontos desse hiperplano que correspondem a coordenadas primoriais validas. `□`

### Comentario sobre `q <= p_m`

Quando `q <= p_m`, alguns pesos `P_i#` passam a ser `0 mod q`. A equacao continua linear, mas deixa de depender dos niveis mais altos. Isso corresponde ao fato de que a divisibilidade por um primo ja cristalizado na roda e decidida pelo endereco, nao pelo odometro posterior.

Exemplo: modulo `3`,

$$
N = c_0 + 2c_1 + 6c_2 + 30c_3+\cdots \equiv c_0+2c_1 \pmod 3.
$$

Para primos maiores que 3, `c_0=1` e `c_1=1` dao `N \equiv 0 \pmod 3`, logo esse endereco e morto.

---

## 4. Definicao -- Spoke Primorial

Dado

$$
W=P_k\#,
$$

o spoke de `N` modulo `W` e sua classe residual

$$
r = N \bmod W,\qquad 0 \leq r < W.
$$

O spoke e vivo quando

$$
\gcd(r,W)=1.
$$

O conjunto dos spokes vivos modulo `W` e

$$
U_W=\{r\in\{0,\ldots,W-1\}:\gcd(r,W)=1\},
$$

e possui `phi(W)` elementos.

---

## 5. Teorema 3 -- Fatoracao Endereco/Odometro

### Enunciado

Seja `W=P_k#`. Todo inteiro `N >= 0` pode ser escrito de modo unico como

$$
N=r+Wt,
$$

com

$$
0 \leq r < W,\qquad t=\left\lfloor N/W\right\rfloor.
$$

Se `gcd(N,W)=1`, entao `r` e um spoke vivo, isto e, `gcd(r,W)=1`.

Em coordenadas primoriais ate nivel `m >= k`, essa decomposicao e

$$
r = \sum_{i=0}^{k-1} c_iP_i\#,
$$

e

$$
t = \sum_{i=k}^{m} c_i\frac{P_i\#}{W}.
$$

Assim, os coeficientes `c_0,...,c_{k-1}` formam o endereco da roda, enquanto os coeficientes `c_k,c_{k+1},...` formam o odometro.

### Prova

Pelo algoritmo de divisao euclidiana aplicado a `N` por `W`, existem unicos inteiros `t` e `r` tais que

$$
N=Wt+r,\qquad 0\leq r<W.
$$

Esses inteiros sao exatamente

$$
t=\lfloor N/W\rfloor,\qquad r=N\bmod W.
$$

Se `gcd(N,W)=1`, entao nenhum primo que divide `W` divide `N`. Como `N=r+Wt`, temos

$$
N \equiv r \pmod W.
$$

Se algum primo `p` dividisse simultaneamente `r` e `W`, entao `p` tambem dividiria `N`, pois `N=r+Wt`. Isso contradiz `gcd(N,W)=1`. Logo `gcd(r,W)=1`, e `r` e spoke vivo.

Agora escreva `N` em coordenadas primoriais:

$$
N=\sum_{i=0}^{m}c_iP_i\#.
$$

Para `i >= k`, `P_i#` e multiplo de `P_k#=W`, entao

$$
P_i\# \equiv 0 \pmod W.
$$

Consequentemente,

$$
N \bmod W = \sum_{i=0}^{k-1} c_iP_i\#.
$$

Essa soma e o endereco `r`.

Subtraindo esse endereco de `N`,

$$
N-r=\sum_{i=k}^{m}c_iP_i\#
=W\sum_{i=k}^{m}c_i\frac{P_i\#}{W}.
$$

Dividindo por `W`, obtemos

$$
t=\sum_{i=k}^{m}c_i\frac{P_i\#}{W}.
$$

Portanto a parte anterior a `k` determina a roda cristalizada, e a parte a partir de `k` determina a volta no odometro. `□`

---

## 6. Exemplo: Roda 30

Para `W=30=P_3#`,

$$
N = c_0 + 2c_1 + 6c_2 + 30(c_3 + 7c_4 + 77c_5+\cdots).
$$

Logo

$$
r = c_0 + 2c_1 + 6c_2 \pmod {30}
$$

e

$$
t = c_3 + 7c_4 + 77c_5+\cdots.
$$

Quando `N` e coprimo a 30, `r` pertence ao conjunto

$$
U_{30}=\{1,7,11,13,17,19,23,29\}.
$$

Na notacao operacional da pesquisa, estes sao os 8 spokes da roda 30, e `t` e a volta do odometro.

---

## 7. Validacao Computacional

Arquivo:

```bash
obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_teoremas_2_3.py
```

Comando:

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_teoremas_2_3.py
```

O validador verifica:

1. Para varios pares `(m,q)`, a equacao linear modular tem exatamente os mesmos acertos que `N % q == 0` no dominio de digitos.
2. Para casos com `q > p_m`, todos os coeficientes sao nao nulos modulo `q` e o hiperplano ambiente tem `q^m` pontos.
3. Para `W=2,6,30,210,2310`, a decomposicao `N=r+Wt` reconstrui `N`, preserva coprimalidade e coincide com as formulas de endereco e odometro nas coordenadas.

Resultado da sessao:

```text
VALIDACAO_TEOREMAS_2_3_OK
```

---

## 8. Conclusao

Os dois objetivos imediatos ficam formalizados:

- a condicao `q | N` e uma equacao linear modular nos coeficientes primoriais; para `q > p_m`, essa equacao e um hiperplano no espaco ambiente `F_q^{m+1}`;
- a decomposicao `N=r+Wt` separa a roda cristalizada (`r`, spoke/endereco) do odometro (`t`), conectando diretamente os contadores primoriais com a teoria classica de rodas.

Essa formalizacao consolida a frase operacional da pesquisa:

> compostos sao pontos atingidos por hiperplanos modulares; primos sao pontos do dominio que escapam de todos os hiperplanos relevantes ate a raiz quadrada.
