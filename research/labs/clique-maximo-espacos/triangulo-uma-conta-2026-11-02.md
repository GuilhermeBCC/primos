---
id: research.labs.clique-maximo-espacos.triangulo-uma-conta-2026-11-02
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-02
atualizado_em: 2026-11-02
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Triângulo em uma conta: atacando cada "por que não dá"

**Autor intelectual:** Guilherme Farias Lima. Ele insistiu em achar uma operação matemática que
diga se há triângulo e pediu para trabalhar em cima de cada "por que não dá". O agente
(arquiteto, em chat) escreveu o script, rodou e registrou. Continua
[[research/labs/clique-maximo-espacos/aresta-primo-triangulo-2026-11-02.md]].

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5). A técnica (substituição de Kronecker) é conhecida `[relato, não lido]`.

## Precedência interna (conferida em 2026-11-02, depois da pergunta do Guilherme)

O ataque 1 **já estava** em [[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]] §12
(2026-11-01, `triangulo-uma-multiplicacao.js`), lido com `sed -n 330,360p relatorio-2026-10-29.md`: lá
é uma multiplicação de dois números (U·V) e um E com máscara; aqui são três fatores. A ideia é a
mesma (substituição de Kronecker), e o preço também (números de ~n³ bits). O ataque 2 (por aresta)
é a regra R1 da §6 e o gêmeo em bits já dito na §11. O que este documento acrescenta é só o
encadeamento dos "por que não dá" e o argumento de leitura das arestas (ataque 3).

## Como reproduzir

```
node triangulo-uma-conta.js
```

(em `experimentos/`, Node `v26.7.0`)

## A cadeia

**Por que não dá 1:** o mod testa **E** (todos estes primos dividem N?), e "existe triângulo" é
um **OU** sobre todos os trios. Um único teste de divisibilidade não faz OU.

→ **Ataque 1: trocar OU por contagem.** "Existe" ⟺ "a contagem é > 0". A contagem é uma soma
de produtos A_ij·A_jk·A_ki, ou seja, um polinômio. Uma única multiplicação de números grandes
calcula esse polinômio, se o grafo for escrito em dígitos (base B > n³):

- F1 = Σ A_ij · x^i · y^(n−1−j), F2 = Σ A_jk · y^j · z^(n−1−k), F3 = Σ A_ki · z^k · x^(n−1−i);
- x = B, y = B^D, z = B^(D²), D = 2n−1.

O dígito de F1·F2·F3 na posição x^(n−1)·y^(n−1)·z^(n−1) soma só os trios em que os índices
fecham, e por isso vale 6 × (nº de triângulos). Isso é dedução, conferida por execução:
`uma_multiplicacao_certa=60/60` (grafos com n = 4..17).

**Por que não dá 2:** então por que isso não é instantâneo? Porque os trios estão escondidos
no **tamanho** dos números. Saída: F2 tem 3941153 bits em n=40. A conta levou 24.9 ms, contra
0.05 ms do teste por bits.

→ **Ataque 2: quebrar por aresta.** Cada vértice vira dois números: X_u = Σ A_uw·B^w e
R_v = Σ A_vw·B^(n−1−w). O dígito n−1 de X_u·R_v é o número de vizinhos comuns de u e v.
Conferência: `uma_por_aresta_certa=60/60`. É **uma multiplicação pequena por aresta**: 243
multiplicações em n=40, em 0.04 ms. Isso empata com os bits, e é a mesma coisa: com dígitos 0/1,
o produto no dígito do meio é o AND das máscaras contado.

**Por que não dá 3:** dá para ficar abaixo de "ler as arestas"? Não: no pior caso, quem não lê
uma aresta pode errar justamente nela (argumento do adversário, por relato). "Instantâneo", no
sentido de não depender do tamanho do grafo, é impossível para qualquer método.

**Por que não dá 4:** juntar todas as arestas numa conta só não fica mais barato? Juntar é
exatamente o ataque 1, e o tamanho volta a ser ~n³. Uma multiplicação de inteiros não
"comprime" uma multiplicação de matrizes. O que comprime de verdade é álgebra de matrizes
(Strassen e sucessores), que conta triângulos abaixo de n³ [relato: Itai–Rodeh 1978, não lido].
Saber quanto abaixo de n³ dá para chegar é o problema aberto do expoente da multiplicação de
matrizes [relato].

## O que sobra de útil para o algoritmo de clique (juízo)

- A conta por aresta (ataque 2) é o "número da aresta" que este lab usa desde o início: quantos
  vizinhos comuns ela tem. Agora ele tem uma forma aritmética, a de um dígito de um produto.
- A versão com bits (AND + contar) é a forma mais barata dessa mesma conta. Primo por aresta e
  mod não melhoram isso, porque o N carrega o grafo inteiro.
- A fronteira real, abaixo de n³ para triângulos, é álgebra de matrizes, não um mod.

## Limites

- Em cada n da tabela de custo há um grafo só, com uma execução. Os tempos são do BigInt do
  Node.
- A conferência vai até n = 17 (60 grafos).
