---
id: research.labs.crivagem-kummer-altas-dimensoes.expoente-squarefree-2026-11-22
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# Lema da janela contra este lab, e expoente squarefree

Origem: `OP-974`, por pedido do Guilherme em chat em 2026-11-22. Nota exploratória: **não promove,
não retrata e não encerra o lab**. Não passou pela barra de `AGENTS.md` §2.5.

## Resposta curta

- O lema da janela, usado sozinho, **não serve a este lab**.
- **Se** os Teoremas 2, 6 e 7 de Granville–Ramaré 1996 valem como transcritos, para K = 2 a
  densidade é da ordem exata de N^-(D-1). Os teoremas são deles; a dedução curta foi feita neste
  registro, a pedido do Guilherme (`OP-974`).
- Sob a mesma condição:
  - `C-073` (D = 3): o enunciado O(N^-1.44) (`fontes-legadas/brain/REGISTRY.md`, linha 205) segue
    verdadeiro como cota. Cai a leitura de `P-008` de que o expoente "converge" a 1,44, que o Red
    Team dela já chamava de conjectura numérica: o expoente é 2.
  - `C-094` (D = 2): o REGISTRY (linha 210) já o trata como fit R2. O expoente assintótico é 1, e
    isso sai do Corolário 1 do artigo sem dedução nossa. O status dele não muda por esta nota.
- Para K ≥ 3 só a metade fácil está provada aqui.

## Definições

A(D,K,N) conta x em inteiros ≥ 0, com D partes e soma ≤ N, tais que (soma x)!/produto x_i! não é
divisível por p^K para nenhum primo. A densidade divide por C(N+D,D). D ≥ 2 e K são fixos.

## Fonte

A. Granville, O. Ramaré, *Explicit bounds on exponential sums and the scarcity of squarefree
binomial coefficients*, Mathematika 43 (1996) 73–107, cópia do autor em
http://www.dms.umontreal.ca/~andrew/PDF/ramare.pdf
[LIDO — páginas 1–5 (enunciados) e 43–45 (referências); provas não lidas pelo autor da nota].
SHA-256 do PDF lido: 2fc57e71c90e5246a661464b82a3bd7e33514660e3cf1bb0d6bdadb2ff3fad63.
O revisor adversarial declarou ter lido também as páginas 15–21 e 23–25, sem achar erro [relato dele].

- **Teorema 2** [LIDO — enunciado, p. 2]: para n grande, C(n,k) squarefree obriga min(k,n-k) < L(n), com
  L(n) = exp(t1 (log n)^(2/3) (log log n)^(1/3)).
- **Teorema 6** [LIDO — enunciado, pp. 3–4]: para k ≥ 1 fixo, os n com C(n,k) squarefree têm densidade
  c_k = exp(-(a+o(1)) sqrt(k)/log k) > 0; se N > exp(500 a sqrt(k)), são c_k N (1+O(1/(k log N)))
  até N, uniformemente.
- **Teorema 7** [LIDO — enunciado, p. 4]: para t5 > 0 existe t6 > 0 tal que, para N grande, há no máximo O(N^(1-t6/log log N)) pares (n,k),
  N/2 ≤ n ≤ N, t5 log²N < k ≤ n - t5 log²N, com C(n,k) squarefree.
- **Corolário 1** [LIDO — enunciado, p. 4]: há ~ t7 N binomiais squarefree até N, com
  t7 = 2 soma c_k ≈ 10,66. É o caso D = 2, contando k = n. O artigo imprime k < n, o que não casa
  com o fator 2 em k = 0 e parece deslize de impressão; não altera a ordem de grandeza.

## Corolário para multinomiais squarefree

**Enunciado.** Para D fixo, A(D,2,N) = Theta(N). Logo a densidade é Theta(N^-(D-1)).

**Baixo.** Um vetor com uma só parte não nula tem coeficiente 1, logo A(D,K,N) ≥ DN+1, para
qualquer K.

**Cima.** Escreva r = D-1 e n = soma x.

Redução: tire uma parte máxima e seja k a maior das outras. Então k ≤ n/2. Como C(n,k) divide o
multinomial, é squarefree. Fixados n e k, há no máximo D·r·(k+1)^(r-1) vetores. Logo

    A(D,2,N) ≤ D r · soma (k+1)^(r-1), sobre n ≤ N, k ≤ n/2, C(n,k) squarefree.

Parta n em blocos M/2 < n ≤ M, com M dobrando até menos de 2N. Fixe 0 < t5 < 1/(500 a)^2.

- k ≤ t5 log²M: então M > exp(500 a sqrt(k)), e o Teorema 6 dá O(c_k M) valores de n (k = 0 dá
  O(M)). A série soma c_k (k+1)^(r-1) converge, logo o bloco dá O(M).
- k > t5 log²M: o Teorema 7 dá O(M^(1-t6/log log M)) pares, e o Teorema 2 dá k < L(M).
  Como log L(M) · log log M / log M tende a zero, L(M)^(r-1) não cancela o ganho: o bloco dá o(M).

A soma dos blocos é O(N). Fim.

## Conferência exata

Comando: `node experimentos/contagem-k-free.js > experimentos/contagem-k-free.saida.txt`.
O contador bate com força bruta em 12/12 casos e reproduz os quatro valores legados de D = 3.

| D | K | maior N | beta local no último dobro | D-1 |
|---|---|---|---|---|
| 2 | 2 | 16000 | 1.025 | 1 |
| 3 | 2 | 8000 | 2.014 | 2 |
| 4 | 2 | 4000 | 2.956 | 3 |
| 5 | 2 | 1000 | 4.069 | 4 |
| 2 | 3 | 8000 | 0.769 | 1 |
| 2 | 4 | 4000 | 0.589 | 1 |
| 3 | 3 | 2000 | 1.791 | 2 |
| 4 | 3 | 1000 | 2.806 | 3 |

beta local é log2 da razão de densidades entre N/2 e N. Os casos K ≥ 3 **não estabilizaram** e, sozinhos, não sustentam beta = D-1: é o critério (b) do
lab aparecendo nessas escalas.

`node experimentos/lema-e-constante.js` refaz a constante da fonte pelo produto local:
10.6647 com soma até k = 1500, contra 10,66 no artigo.

## O lema da janela sozinho

Versão escalar do `windowFullAP` da prova anunciada da RH [LIDO — enunciados e `WindowMeanAP.lean`;
não compilado]. Para P(t) = C(t,m), p primo, E > 0, janela de W inteiros e p^h ≥ max(W,m):

E é real; P(t) = 0 conta como valuação infinita.

    #{t na janela: v_p P(t) ≥ E} ≤ m + [W s_p(m)/(p-1) + m h]/E     (s_p = soma de dígitos)

Prova: com lambda = -v_p(m!), por raiz z de P some min(h, v_p(t-z)). Entre m inteiros
seguidos há ≥ piso(m/p^j) múltiplos de p^j, e p^h ≥ m; por Legendre a soma das valuações
truncadas é ≥ v_p(m!), logo lambda + essa soma ≥ 0. Se nenhuma chega a h, essa
conta é v_p P(t); por raiz há no máximo um t na janela que chega a h. Some em t e use
soma min(h,v_p(t-z)) ≤ W/(p-1)+h e lambda + m/(p-1) = s_p(m)/(p-1).

`lema-e-constante.js`: testes=12600 falhas=0 mutante_sem_raizes=116.

Por que não serve:

- ele limita valuação **por cima**; provar decaimento pede primo que divide, cota **por baixo**;
- para o outro lado (muitos K-free), os eixos já dão o expoente ótimo sem lema;
- a perda é linear em 1/p e, somada nos primos, diverge. Já com m = 1 e W = 100000000 a soma dos
  tetos passa de um em p = 11 (total 1.628): não certifica nem fração positiva de n squarefree,
  que medida dá 0.6079. Para p > m e todo K a contagem clássica m(W/p^K+1) domina o termo principal do lema, pois
  p^K ≥ K(p-1); para p ≤ m a densidade local se calcula exata.

É o critério de morte (a) de `OP-974` para este par candidato–lab. Os outros seguem abertos.

## De onde vem o 1,44 de `C-073`

O script de origem existe: `research/tarefas/T-144/outbox/codigo/25_densidade_nula_3d.py` (o log de
`C-073`, entrada de 2026-08-15, cita "alpha ~ 1.4359"). Lendo o código, o alpha **não** é ajuste sobre
as doze escalas: é a inclinação log–log entre **dois** pontos, d(40) e d(120). O objeto é o mesmo desta
nota (x+y+z ≤ N, teste de Legendre). Por isso a entrega de `T-286` mediu outra coisa (ajuste em
N = 10..120) e não achou 1,44.

`node research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js 1800` refaz o mesmo estimador, d(N) contra d(3N):

| par | alpha |
|---|---|
| (40, 120), o do script | 1.4359 |
| (10, 30) | 1.0933 |
| (100, 300) | 1.8017 |
| (200, 600) | 1.8151 |
| (300, 900) | 2.0391 |
| (400, 1200) | 2.0005 |
| (600, 1800) | 2.0568 |

Leitura: o 1,44 está **certo** como conta e reproduz até a quarta casa. Ele é o valor, em N = 40..120,
de um estimador que sobe com N e encosta em 2 a partir de N ≈ 300, como o Teorema prevê para D = 3. O
número não é descartado: ele é explicado. O que cai é só a leitura de `P-008` de que ele seria o
expoente-limite. As oscilações (por exemplo de 1.7839 para 1.7007) vêm de a contagem depender dos dígitos
de N em base p [hipótese]. Isso responde ao achado maior 1 de `RC-T-286`: a frase "pode ser
pré-assintótica" pode virar "é pré-assintótica, medido". Essa troca continua dependendo de tarefa própria.

## Buracos

- As provas de Granville–Ramaré não foram lidas por inteiro; o corolário depende dos teoremas 2, 6
  e 7. A do Teorema 2 é a menos conferida.
- K ≥ 3: hipótese beta = D-1, por analogia com K = 2. Falta análogo do Teorema 2. Pistas não lidas: Sander, *Prime power
  divisors of binomial coefficients* (1992); Wirsing, *Multiple prime divisors of binomial
  coefficients*. É vão de literatura, não ausência de resultado.
- Precedência do enunciado multinomial: não foi pesquisada a fundo além do artigo. É vão de
  literatura. Nenhuma originalidade é afirmada.

## Revisão

Subagente adversarial, 2026-11-22: PASSA COM CORREÇÕES, sem contraexemplo, com contador próprio
batendo. As correções já estão neste texto. **Não** é parecer de `revisor-critico` do fluxo.
