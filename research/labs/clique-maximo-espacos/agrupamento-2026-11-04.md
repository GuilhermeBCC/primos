---
id: research.labs.clique-maximo-espacos.agrupamento-2026-11-04
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-04
atualizado_em: 2026-11-04
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Agrupamento: crescer um clique e trocá-lo por um vértice

**Autor intelectual:** Guilherme Farias Lima. A ideia dele (2026-11-04): "o primeiro clique que encontra, ele tenta
crescer o clique o máximo possível; se não der, troca o clique por um vértice com o tamanho do clique dentro do
vértice". O agente (arquiteto, em chat) transformou a ideia em algoritmo, escreveu o script, rodou e registrou.

Script: `experimentos/agrupamento.js`. Modos: `todos N`, `amostra N Q`, `denso N Q` e `exemplo N AUSENTES`.

## O algoritmo (escolhas do agente, declaradas)

1. **Agrupar.** Pega o menor vértice solto. Junta, um por vez, o vértice solto ligado a todos do grupo (no empate,
   o que tem mais vizinhos entre os candidatos). Para quando ninguém mais entra. O grupo vira um supervértice de
   peso = tamanho do grupo. Repete até não sobrar vértice solto.
2. **Grafo dos grupos.** Dois grupos se ligam se existe pelo menos uma aresta entre eles. Montar isso lê todos os
   pares de vértices, presentes e ausentes (regra "toda aresta conta", `regras-de-exclusao.md`).
3. **Três números:**
   - PISO = maior grupo. É um clique de verdade, então PISO ≤ ω.
   - TETO1 = clique de maior peso no grafo dos grupos. Dedução: os grupos que um clique máximo K toca se ligam dois
     a dois, e a soma dos pesos é pelo menos |K|. Então TETO1 ≥ ω.
   - TETO2 = igual ao TETO1, mas cada grupo só conta os membros que têm vizinho em todos os outros grupos
     escolhidos. Os membros de K passam nesse filtro, então TETO2 ≥ ω.
4. Se PISO = TETO2, ω está certificado sem busca no grafo original.

O script confere PISO ≤ ω ≤ TETO2 ≤ TETO1 em todo grafo e para com erro se falhar. Não falhou em nenhum.

## Resultados

| grupo | piso = ω | teto1 = ω | teto2 = ω | certificado | passos MÁX agrupamento | passos MÁX BK |
|---|--:|--:|--:|--:|--:|--:|
| n=4 todos (64) | 95.31% | 23.44% | 95.31% | 90.63% | 49 | 21 |
| n=5 todos (1024) | 91.11% | 5.08% | 80.86% | 72.36% | 70 | 28 |
| n=6 todos (32768) | 87.86% | 0.80% | 60.85% | 51.66% | 104 | 51 |
| n=7 todos (2097152) | 86.20% | 0.08% | 41.43% | 33.35% | 140 | 66 |
| n=12 amostra (1000) | 83.70% | 1.40% | 23.80% | 21.00% | 326 | 294 |
| n=16 amostra (1000) | 75.10% | 0.20% | 14.60% | 11.60% | 593 | 687 |
| n=20 amostra (1000) | 74.20% | 0.00% | 11.00% | 9.20% | 929 | 1726 |
| n=20 denso (300) | 74.67% | 0.00% | 0.00% | 0.00% | 498 | 1602 |

(BK = o BK com pivô e corte simples, contando passos do mesmo jeito. O agrupamento não é exato, então o placar de
passos não compara coisas iguais.)

## Onde quebra: dois grafos de 4 vértices

**O primeiro clique rouba um vértice** (`exemplo 4 1-3,1-4`). As arestas são 1-2, 2-3, 2-4 e 3-4, e o clique máximo é
{2,3,4}. O agrupamento começa no 1, só pode juntar o 2, e fecha o grupo {1,2}. Sobra {3,4}. O PISO dá 2, mas ω = 3.
O 2 ficou preso num grupo pequeno e não pôde entrar no grupo grande.

**O supervértice esquece quem liga com quem** (`exemplo 4 1-2,3-4`). É o quadrado 1-3-2-4. Os grupos são {1,3} e
{2,4}, e cada membro tem um vizinho no outro grupo. TETO2 dá 4, mas ω = 2. O supervértice guarda "tenho 2 vértices"
e "existe ligação". Ele não guarda **qual** membro liga com **qual**, e as arestas ausentes 1-2 e 3-4 somem dessa
conta.

## Leitura

1. **O PISO é um bom chute e não é exato.** Ele acerta de 74.20% a 95.31% dos grafos, mas erra já em 4 vértices.
   Ele não sabe que errou.
2. **O TETO fica pior quando o grafo cresce.** No denso de 20 vértices, TETO2 nunca acertou, e o excesso chegou a 13.
3. **A causa é uma só: o supervértice perde informação.** Para não perder nada, ele teria de guardar, para cada
   vértice de fora, quais membros se ligam a ele (as presentes e as ausentes). E aí escolher o melhor pedaço de
   cada grupo é o mesmo problema de clique, só que dentro dos grupos. [juizo]
4. **Com a regra nova** ("toda aresta conta"): o agrupamento lê todos os pares, mas, ao fechar o grupo, joga fora
   as ausentes entre membros e vértices de fora. O exemplo do quadrado mostra exatamente essa perda.
5. [hipotese] Para a ideia virar exata, o grupo tem de poder ser **desfeito** quando um vértice dele serve melhor
   em outro clique (o exemplo do roubo). Desfazer grupo é voltar atrás, e voltar atrás é a busca (BK).
