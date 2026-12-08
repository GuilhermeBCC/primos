---
id: research.labs.clique-maximo-espacos.regras-de-exclusao
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-01
atualizado_em: 2026-11-04
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Regras de exclusão para uma abordagem nova de clique máximo

**Autor intelectual:** Guilherme Farias Lima. A visão e o pedido são do Guilherme. Para bater todos os algoritmos
que existem é preciso uma abordagem nova, e essa abordagem tem regras de exclusão: o que não fazer. O agente
(arquiteto, em chat) levantou as regras a partir do que este lab mediu ou provou.

**Documento vivo.** Ele é atualizado à medida que a pesquisa avança. A primeira versão saiu da §20 de
[[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]], que fica como registro datado e não é reescrita.

**Estado:** exploratório. Nada aqui passou por `revisor-critico` nem por `revisor-integrador` (`AGENTS.md` §2.5).
Uma regra de exclusão é uma lição medida neste lab, não um teorema. Ela pode cair se uma medição nova a contrariar.

## Critério de sucesso

Definido pelo Guilherme em 2026-11-02 e 2026-11-04:

- **Elegante e geral.** A mesma regra para todo grafo. Nada de gambiarra para uma família, nem de escolher o
  método conforme a densidade.
- **Menos passos no pior caso.** O placar é o número de passos (nós, perguntas, objetos construídos) no PIOR grafo
  de cada tamanho n, e não a média nem uma família escolhida.
- **Toda aresta conta, presente ou ausente** (Guilherme, 2026-11-04). O algoritmo passa por **todos** os pares
  de vértices e registra a informação de cada um: a aresta está lá ou falta. Ele não pode olhar só para as arestas
  presentes, nem só para as ausentes. As duas metades são a mesma informação, e o método usa as duas.
- **Tempo de relógio é só pista.** A máquina tem preferências (algumas operações rodam mais rápido); tempo entra
  como nota, nunca como prova.

## Como atualizar

1. **Regra nova:** recebe o próximo número livre (X17, X18, …). Precisa da evidência e do comando, ou da prova
   curta, ou da fonte com a profundidade de leitura (`AGENTS.md` §2.4, §2.10, §2.11).
2. **Regra que cai:** não se apaga. O estado muda para `revogada em AAAA-MM-DD`, com o motivo e a medição que a
   derrubou. O número não é reaproveitado.
3. **Regra que muda de alcance:** o estado muda para `ajustada em AAAA-MM-DD`, e o texto antigo fica citado.
4. **Direção aberta testada:** sai da lista do fim e vira resultado, regra nova ou técnica descartada em `lab.md`.
5. Toda mudança tem entrada em `regras-de-exclusao.log.md` (`node research/ferramentas/historico.js registrar`).

## Painel

| id | regra (o que não fazer) | grupo | estado |
|---|---|---|---|
| X1 | trocar só a codificação | representação | ativa desde 2026-11-01 |
| X2 | chamar de "uma operação" uma conta cujo número cresce com o grafo | representação | ativa desde 2026-11-01 |
| X3 | pré-calcular a resposta e chamar isso de consulta | representação | ativa desde 2026-11-01 |
| X4 | responder um "OU" com um teste "E" | lógica | ativa desde 2026-11-01 |
| X5 | somar remoções por aresta sem tratar sobreposição | lógica | ativa desde 2026-11-01 |
| X6 | confiar em regra de escolha sem prova | lógica | ativa desde 2026-11-01 |
| X7 | visitar todos os 2^n subconjuntos, mesmo em lote | trabalho | ativa desde 2026-11-01 |
| X8 | fazer o mesmo trabalho duas vezes | trabalho | ativa desde 2026-11-01 |
| X9 | listar todos os cliques para achar o maior | trabalho | ativa desde 2026-11-01 |
| X10 | crescer de baixo para cima sem limite | trabalho | ativa desde 2026-11-01 |
| X11 | gastar mais conferindo do que a busca economiza | trabalho | ativa desde 2026-11-01 |
| X12 | julgar pelo relógio sem contar operações | medição | ativa desde 2026-11-01 |
| X13 | declarar vitória em grafos fáceis | medição | ativa desde 2026-11-01 |
| X14 | comparar só com o algoritmo que nós escrevemos | medição | ativa desde 2026-11-01 |
| X15 | esperar algoritmo subexponencial no pior caso | teoria (não medida) | ativa desde 2026-11-01 |
| X16 | reinventar a visão pelas arestas ausentes sem comparar | teoria (não medida) | ativa desde 2026-11-01 |
| X17 | parar a busca com um limite que nunca fica abaixo do recorde | trabalho | ativa desde 2026-11-02 |
| X18 | ramificar numa aresta ausente quando dá para ramificar no vértice | trabalho | ativa desde 2026-11-02 |
| X19 | procurar o difícil no centro de Pascal: o difícil é a camada ω + 1 | trabalho | ativa desde 2026-11-02 |
| X20 | dividir em G − u e G − v só para mudar a paridade | trabalho | ativa desde 2026-11-02 |
| X21 | contar com o núcleo por grau para provar "não existe K_{ω+1}" em grafo aleatório | trabalho | ativa desde 2026-11-02 |
| X22 | escolher o método conforme a família ou a densidade do grafo | critério | ativa desde 2026-11-02 |
| X23 | comparar métodos pelo número de nós | medição | ativa desde 2026-11-02 |
| X24 | herdar as cores do pai para sempre | medição | ativa desde 2026-11-02 |
| X25 | montar matriz de todas as cliques pequenas para achar a máxima | medição | ativa desde 2026-11-02 |

## A. Representação

### X1. Não trocar só a codificação
- **Exclui:** acelerar a busca trocando bits por primos, por mdc ou por outra codificação dos mesmos conjuntos.
- **Por quê:** primo por aresta, bits e mdc guardam a mesma informação. Trocar a codificação não muda quantos
  candidatos são conferidos, só o preço de cada conferência.
- **Evidência:** primos-mod conferiu o mesmo número de subconjuntos que a força bruta, a 1292.9–6526.1 ns por
  conferência, contra 14.0–52.6 ns da força bruta (`node experimentos/benchmark-quatro-metodos.js`, relatório §14).
  O lab legado já tinha medido o mesmo: `N-008` e `primos-vs-bits-2026-10-29.md`.

### X2. Não chamar de "uma operação" uma conta cujo número cresce com o grafo
- **Exclui:** contar como passo único uma multiplicação, um mod ou um mdc sobre um inteiro de tamanho polinomial em n.
- **Evidência:** o triângulo numa multiplicação funciona, mas o produto tem 2998780 bits para n = 60
  (`node experimentos/triangulo-uma-multiplicacao.js`, relatório §12).

### X3. Não pré-calcular a resposta e chamar isso de consulta
- **Exclui:** um número ou tabela por camada que responda numa conta só, quando montá-lo já resolve o problema.
- **Evidência:** o número da camada L_m e a tabela do mod (relatório §11). O custo só muda de lugar.

## B. Lógica

### X4. Não responder um "OU" com um teste "E"
- **Exclui:** decidir "existe clique de tamanho k" com um único teste que confere um candidato.
- **Por quê:** um mod confere se UM candidato está inteiro (todas as suas arestas: um E). "Existe" é um OU sobre
  todos os candidatos.
- **Prova curta** (relatório §11): um único N mod K = 0 que servisse para todo grafo exigiria que K dividisse o
  conjunto de arestas de cada candidato. A interseção desses conjuntos é vazia, então K = 1, e o grafo vazio diria
  "existe". Contradição.
- **Consequência:** a abordagem nova precisa de um mecanismo para o OU que não passe candidato por candidato.

### X5. Não somar remoções por aresta sem tratar a sobreposição
- **Evidência:** tirar uma aresta do K5 remove 1 3 3 1 cliques (os que contêm as duas pontas). Tirar duas remove
  2 5 4 1, não 2 6 6 2, porque os cliques com as duas arestas cairiam duas vezes (`removidos.js 45,15`, script de
  scratchpad da sessão de 2026-11-01, não guardado no lab).
- **Consequência:** contar pelas arestas exige inclusão–exclusão, com um termo por grupo de arestas ausentes.

### X6. Não confiar em regra de escolha sem prova
- **Evidência:** em 30000 grafos, "maior grau está num clique máximo" falhou 736 vezes, "mais triângulos" falhou
  173 e "menor grau fica fora" falhou 7342. Só sobreviveram as regras com prova curta, P1–P4
  (`node experimentos/busca-padroes-conferencia.js`, relatório §10).

## C. Trabalho

### X7. Não visitar todos os 2^n subconjuntos, mesmo em lote
- **Evidência:** a peneira de bits custa perto de 1 ns por palavra, o mais barato de todos os métodos medidos, e
  mesmo assim perdeu. Em G(27, 0.5) ela leu 251658240 palavras, e a ramificação visitou 18 nós
  (`node experimentos/benchmark-quatro-metodos.js`, relatório §13–§14).

### X8. Não fazer o mesmo trabalho duas vezes
- **Evidência:** a peneira antiga apagava cada bit entre 9.27 e 73.75 vezes nos grafos aleatórios de 30 vértices.
  Construir em vez de apagar zerou a repetição (`node experimentos/peneira-sem-repeticao.js`, relatório §15).

### X9. Não listar todos os cliques para achar o maior
- **Evidência:** a subida por candidatos e a dobra custam um passo por clique que existe, e o grafo completo de 24
  vértices tem 16777215 cliques (`node experimentos/peneira-bits-cliques.js`, relatório §13).
- **Consequência:** clique pequeno que não pode bater o recorde não deve ser construído.

### X10. Não crescer de baixo para cima sem limite
- **Evidência:** a direção crescente fez mais nós que a decrescente em todos os grafos medidos, por exemplo
  11662385 contra 9664433 em G(300, 0.7) (`node experimentos/dobra-cores.js 30000`, relatório §19).
- **Consequência:** achar cedo um clique grande é o que deixa o corte trabalhar.

### X11. Não gastar mais conferindo do que a busca economiza
- **Evidência:** a redução P1 + P3 piorou nos grafos ralos, de 761 para 6981 conferências em G(30, 0.3), e ajudou
  no Moon–Moser, de 332235 para 1176 (`node experimentos/busca-padroes-conferencia.js`, relatório §10).

### X18. Não ramificar numa aresta ausente quando dá para ramificar no vértice
- **Exclui:** na descida pelas ausentes, dividir em "tira u" / "tira v" para uma aresta só.
- **Por quê:** ramificar no vértice u ("tira u" ou "fica u") faz o ramo "fica u" tirar todos os vizinhos ausentes de
  u de uma vez.
- **Evidência:** em 600 grafos de 12 a 20 vértices, a média de nós até provar caiu de 2425.0 (aresta, R1) para 22.1
  (vértice, R2), com a mesma escolha de u (`node experimentos/descida-dois-lados.js`, relatório §25).

### X19. Não procurar o difícil no centro de Pascal
- **Exclui:** tratar a camada k = n/2 (a mais larga da linha de Pascal) como o ponto onde a busca deve começar ou
  onde está o trabalho.
- **Por quê:** num grafo, quase nenhum subconjunto do centro é clique, e as cores respondem "não" ali de graça. O
  trabalho fica no limiar: provar que não existe clique de ω + 1 vértices.
- **Evidência:** a pergunta no centro custou 1 nó em G(51, 0.5), G(51, 0.9) e G(100, 0.7); a pergunta em ω + 1
  custou 28, 109 e 2678 nós, a mais cara de cada grafo (`node experimentos/centro-para-fora.js 20000`, relatório §27).

### X20. Não dividir em G − u e G − v só para mudar a paridade
- **Exclui:** partir um grafo de n ímpar em dois de n − 1 vértices por uma aresta ausente, quando o motivo é só ter
  um centro de Pascal único.
- **Evidência:** dobrou o trabalho nos ímpares; em G(101, 0.9), 101724 nós contra 58887 sem dividir (relatório §27).
  Os dois pedaços repetem quase toda a busca. (Dividir por aresta ausente DENTRO da busca, com corte, é outra coisa:
  regra X18.)

### X21. Não contar com o núcleo por grau para provar "não existe K_{ω+1}" em grafo aleatório
- **Exclui:** esperar que tirar vértices de grau baixo (alvo conhecido) encurte a prova do "não" em grafos com graus
  parecidos.
- **Evidência:** em G(150, 0.9), a pergunta K37 caiu de 3540871 para 3540870 nós; em G(100, 0.9), K32 de 56257 para
  56211 (`node experimentos/teto-limiar.js 60000`, relatório §29). O que cortou foi a coloração mais justa (DSATUR:
  423 e 101797 nós).

## D. Medição

### X12. Não julgar pelo relógio sem contar operações
- **Evidência:** a dobra ficou de 5 a 14 vezes mais rápida só por implementação (relatório §18). "Decrescente,
  L=0" fez o mesmo número de nós da ramificação e foi mais rápida no relógio (relatório §19).

### X13. Não declarar vitória em grafos fáceis
- **Evidência:** grafos ralos são resolvidos em microssegundos por qualquer método decente. G(200, 0.9) estourou o
  teto de 30 s em todos os métodos das §17–§19.
- **Consequência:** medir sempre os densos e os de muitos cliques máximos (Moon–Moser).

### X14. Não comparar só com o algoritmo que nós escrevemos
- **Por quê:** a ramificação deste lab é a MCQ (Tomita, 2003). "Bater todos" exige comparar com os resolvedores de
  ponta (família MCS, BBMC, MoMC, LMC) nos grafos de teste públicos (DIMACS, BHOSLIB)
  `[NÃO LIDO — nomes de memória; nenhum foi rodado]`.

### X17. Não parar a busca com um limite que nunca fica abaixo do recorde
- **Exclui:** ordenar candidatos por um número e "cortar os de mesmo tamanho e menores" quando esse número, usado como
  limite, fica sempre acima do clique máximo.
- **Evidência:** ideia do Guilherme de 2026-11-02 (relatório §24). Ordenar as arestas por vizinhos comuns e parar
  quando 2 + vizinhos comuns ≤ recorde: a parada nunca disparou. O limite 2 + vizinhos comuns ficou acima de ω em
  todas as arestas medidas (0 de 31560 em G(300, 0.7), onde o menor limite é 115 e ω = 20;
  `node experimentos/limite-vizinhos-comuns.js`). A busca olhou todas as arestas e perdeu para a ramificação
  (`node experimentos/arestas-ordenadas.js 30000`).
- **Consequência:** a ordem só ajuda se o limite que a acompanha cai até perto de ω. Cores caem; vizinhos comuns não.

### X22. Não escolher o método conforme a família ou a densidade do grafo
- **Exclui:** híbridos do tipo "descida em grafo denso, ramificação no médio, R4 se houver clique escondido", como a
  hipótese do fim da §26 do relatório.
- **Por quê:** fere o critério de sucesso (geral, sem gambiarra). Ganhar em cada família com uma peça diferente não
  diz nada sobre o pior caso.
- **Origem:** critério do Guilherme, 2026-11-02 (não é medição).

### X23. Não comparar métodos pelo número de nós
- **Exclui:** placar em que um "passo" é um nó da busca, quando o trabalho dentro do nó muda de método para método.
- **Evidência:** por nós, a MCQ-DSATUR tinha o menor pior caso em n = 7 (8 nós; relatório §30). Com passo elementar
  igual para todos (consulta "x está em A?", operação sobre conjunto X custa |X|), ela foi para 791 passos e a MCQ
  simples ficou com o menor, 175 (`node experimentos/pior-caso-passos.js`, relatório §31). O pior grafo da DSATUR
  passou a ser o completo, o mais fácil.
- **Consequência:** todo placar de pior caso conta o trabalho dentro do nó (coloração, reduções, perguntas).

### X24. Não herdar as cores do pai para sempre
- **Exclui:** colorir só na raiz e passar ao filho as classes cortadas por N(v), sem nunca recolorir.
- **Evidência:** até 31 vértices cortou cerca de metade dos passos no pior caso exato (84 contra 175 em n = 7;
  `node experimentos/cores-herdadas.js`, relatório §32). Acima disso perde: 3.34 vezes os passos da MCQ em G(80, 0.9),
  estourou 3000000 nós nos 5 grafos de G(100, 0.9), e no adversarial de n = 40 fez 1299976 passos contra 267890
  (`node experimentos/cores-herdadas-grande.js`, relatório §33).
- **Nota (2026-12-08, OP-1063).** O gerador desses scripts tem ciclo de período 10466
  ([[research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md]]). Com mulberry32 em três sementes:
  - herda/MCQ em G(80, 0.9) deu 2.73, 4.29 e 4.62;
  - a herda estourou em 4, 5 e 4 dos 5 grafos de G(100, 0.9);
  - no adversarial de n = 40, a herda fez **menos** passos que a MCQ em 2 das 3 sementes (284964 contra 933624 e
    257270 contra 966049).

  A regra vale pelos dois primeiros itens. O número do adversarial é de uma semente e não a sustenta. Nas demais
  regras desta seção que citam scripts com esse gerador (X6, X10, X11, X17, X21), a conclusão se manteve nas três
  sementes (triagem, §3.3).
- **Consequência:** em grafo denso o teto herdado fica preso perto do teto da raiz, porque classe pequena quase nunca
  esvazia. Economizar a coloração precisa de um teto que ainda caia nos nós fundos.

### X25. Não montar matriz de todas as cliques pequenas para achar a máxima
- **Exclui:** validar conjunto a conjunto por xᵀ(A+I)x (força bruta em matriz) e procurar K_k como triângulo na
  matriz das cliques de tamanho k/3 (estilo Nešetřil–Poljak `[NÃO LIDO — de memória]`).
- **Evidência:** pior caso exato em n = 7: MCQ 175, forma 2348, triângulo 11317 passos; crescimento por vértice 1.40,
  2.58 e 3.22 (`node experimentos/matrizes-passos.js`, relatório §35).
- **Consequência:** produto de matrizes responde todas as perguntas de uma vez e paga por todas. Linha por linha
  (P ∩ N(v)), a matriz já está dentro da MCQ.

## E. Teoria (não medida neste lab)

### X15. Não esperar algoritmo subexponencial no pior caso
- **Por quê:** sob a Hipótese do Tempo Exponencial (ETH), clique máximo não tem algoritmo 2^{o(n)}
  `[NÃO LIDO — resultado conhecido, citado de memória]`.
- **Consequência:** "bater todos" quer dizer uma de duas coisas: uma base exponencial menor no pior caso, ou ganhar
  de verdade numa família grande e bem definida de grafos. Prometer as duas sem prova cai no `AGENTS.md` §2.2.

### X16. Não reinventar a visão pelas arestas ausentes sem comparar
- **Por quê:** "cada aresta ausente proíbe pegar as duas pontas" é exatamente cobertura de vértices no grafo
  complemento. O clique máximo é o complemento da menor cobertura das arestas ausentes. Essa visão tem algoritmos
  parametrizados conhecidos `[NÃO LIDO]`.
- **Consequência:** uma abordagem nova pelos índices das arestas precisa se medir contra eles.

## Direções que as regras deixam abertas

Lista de direções `[juizo]`, não de hipóteses testadas:

1. Um mecanismo para o OU que não passe candidato por candidato (X4).
   - **Explorada em 2026-11-02** (relatório §23, `node experimentos/pular-o-meio.js`): a tabela do meio-a-meio,
     f[S] = ω(G[S]) para todo S ⊆ B, responde o OU sobre os candidatos de B numa consulta. O preço é a tabela, de 2^|B|
     entradas, e nas medições até 30 vértices a ramificação ainda visitou menos objetos. A direção continua aberta.
2. Um limite superior mais forte que as cores e barato de calcular (X10, X11).
3. Estrutura aritmética do próprio grafo, como nos grafos de Paley, onde a contagem por camada tem fórmula fechada
   (lab `sato-tate-vertical-cliques`).
