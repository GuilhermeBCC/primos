---
id: research.labs.clique-maximo-espacos.pecas-operacoes-2026-11-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-03
atualizado_em: 2026-11-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Qual peça e qual operação dão ω? (força bruta)

**Autor intelectual:** Guilherme Farias Lima. A dúvida dele: qual **peça** usar (clique, caminho,
cliques ligados a uma aresta, arestas opostas…) e qual **referência matemática** (primos, mod,
divisão, mmc, mdc, congruência…). O pedido: listar todas as peças e todas as operações, por força
bruta, e ver qual combinação dá um resultado consistente. O agente (arquiteto, em chat) escreveu
o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

**Precedência interna.** [[research/labs/clique-maximo-espacos/primos-vs-bits-2026-10-29.md]] já
deduziu que, com primo por vértice, divisibilidade, mdc e mmc são operações de conjunto
(pertence, interseção, união). Este estudo não reabre isso. Ele mede o resto da grade: outras
peças, primo por aresta, soma, xor, mod, Ω.

## Como reproduzir

Em `experimentos/`, com Node `v26.7.0`:

```
node pecas-operacoes-forca-bruta.js 3000
```

Levou 673 s na medição.

## Montagem

Uma combinação é **peça × codificação × agregação × leitura**:

- **peças (11):** aresta, aresta ausente, caminho de 3 e de 4 vértices, ciclo de 4, arestas
  opostas (duas arestas presentes sem vértice comum), K3, K4, "ligada a uma aresta" (a aresta uv
  mais os vizinhos comuns de u e v), vizinhança fechada N[v], cliques maximais;
- **codificações (4):** produto dos primos dos vértices (V), produto dos primos das arestas (E),
  máscara de bits (B), soma dos primos dos vértices (S);
- **agregações (8):** contagem, produto, mmc, mdc, soma, máximo, xor, maior Ω de uma ocorrência;
- **leituras:** valor, número de bits, mod m (m = 2..40, que cobre congruência), Ω, número de
  primos distintos, maior expoente.

**Consistente** (definição do script): a leitura determina ω(G). Nenhum valor da leitura aparece
em dois grafos com ω diferente. A tabela valor → ω tem no máximo 64 valores; acima disso a regra
estaria decorando o grafo. O treino usa **todos** os 2^15 = 32768 grafos rotulados de 6 vértices
(eles contêm os de 4 e 5, com vértices isolados). Depois a mesma tabela é conferida em grafos
sorteados de 7 e 8 vértices, metade de cada; o total é o `6000` da saída [relato: o argumento do
comando acima dá a quantidade por tamanho].

**Controle positivo:** (maximais, V, maior Ω, valor) é ω por definição. Ele tem de sair
consistente, e saiu.

## Resultado

Saída:

```
TREINO | n=6 | grafos=32768 | combinacoes=14036 | tabela<=64: 13850 | consistentes: 65 | 673.0 s
```

- **As 65 combinações consistentes são todas o controle**, lido de outro jeito. Exemplos: o mod m
  de um número ≤ 6, ou a codificação E no lugar de V. Nas 6000 amostras de 7 e 8 vértices,
  `0/6000` contradições. As 224 "sem resposta" são grafos com ω = 7 ou 8, valor que o treino de
  6 vértices nunca viu.
- **Nenhuma peça além dos cliques maximais deu ω sem erro.** O menor erro de cada peça, no treino:

```
aresta        23.03%  (aresta | - | contagem | valor)
ausente       23.03%  (ausente | - | contagem | valor)
caminho3      17.02%  (caminho3 | - | contagem | valor)
caminho4      14.30%  (caminho4 | V | produto | maiorExp)
ciclo4        25.50%  (ciclo4 | V | produto | maiorExp)
opostas       22.70%  (opostas | E | produto | maiorExp)
K3            5.41%  (K3 | - | contagem | valor)
K4            17.67%  (K4 | - | contagem | valor)
ligadaAresta  0.03%  (ligadaAresta | E | produto | Omega)
vizinhanca    23.03%  (vizinhanca | V | produto | Omega)
maximais      0.00%  (maximais | V | maiorOmega | valor)
```

Erro = fração dos grafos cujo ω não é o ω da maioria do seu valor de leitura.

## Leitura

1. **A peça decide, e a operação quase não importa.** Em cada peça, o melhor resultado vem de
   uma leitura simples: contagem, Ω ou maior expoente. Mod, mmc e mdc não fizeram nenhuma peça
   cruzar a linha do erro zero. Isso combina com a precedência: sobre primos, essas operações só
   reescrevem conjuntos.
2. **A única peça que dá ω sozinha é o clique maximal, e ela é o próprio problema.** Listar os
   cliques maximais custa até 3^(n/3) no pior caso. Ler ω dela é circular.
3. **A melhor peça barata é "ligada a uma aresta"** (aresta uv mais os vizinhos comuns; listar
   custa n³). Com E, produto e Ω, o erro foi 0.03% em 32768 grafos, mas a tabela usou 53 dos 64
   valores. Então parte do acerto pode ser decoreba de n = 6. Com uma leitura mais curta
   (maior Ω, 14 valores) o erro sobe para 0.48%. É a única pista não circular desta grade.
4. **Isto é n ≤ 8.** O negativo vale para esta grade e estes tamanhos. Não é prova de que
   nenhuma operação funciona.

## Próximo passo possível [hipotese]

Medir só "ligada a uma aresta" em n = 7 inteiro, com a leitura Ω e sem limite de tabela, para
separar regra de decoreba. Se o erro não for a zero, vale ver quais grafos erram: pode ser o
mesmo buraco ímpar de [[research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md]].
