---
id: research.labs.clique-maximo-espacos.triagem-gerador-op1063-2026-12-07
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Triagem da OP-1063: o gerador congruencial dos scripts do lab, e o que ele mudou nos relatórios

Pedido do Guilherme (2026-12-07): *"segue com OP-1063"*. A oportunidade
[[research/oportunidades/OP-1063-gerador-congruencial-em-ponto-flutuante-tem-periodo-10466-em.md]] veio da revisão de
[[research/labs/clique-maximo-espacos/teto-degeneracao-2026-12-07.md]]: o passo `(s*1103515245+12345) % 2147483648`,
calculado em Number, perde bits no produto e cai num ciclo curto. A pergunta da OP é se isso mudou algum número citado
nos relatórios além da variação entre sementes.

Isto é **instrumento** (§2.13): conserta a base de medição do lab e não move fronteira publicada.

Todas as ferramentas estão em `experimentos/op1063/` (Node v26.7.0). Nenhuma escreve no repositório, e as que rodam
scripts antigos bloqueiam escrita em disco por pré-carga.

## 1. O defeito

**Um ciclo só.** `node experimentos/op1063/ciclo-unico.js` (saída em `experimentos/op1063/ciclo-unico.saida.txt`)
segue 816 sementes, as da forma s·7919 + n dos scripts (s = 1..200, n = 40, 100, 200, 300) mais as 16 sementes
nomeadas nos scripts:

- 801 das 816 caem no **mesmo** ciclo, de período 10466;
- as outras 15 caem em ciclos de período 220, 247 ou 378, e nenhuma delas é semente nomeada num script;
- o maior pré-período é 9317. Para a semente 1 ele é 689, para a 4242 é 7192 e para a 12345 é 5938.

**Consequências para G(n, p).**

- Um grafo de n vértices usa n(n−1)/2 sorteios. A partir de n = 146 (146·145/2 = 10585 pares; n = 145 dá 10440 < 10466), o grafo sorteado por um gerador
  novo, já dentro do ciclo, **repete o próprio padrão de arestas**. Por exemplo, a aresta k e a k + 10466 saem iguais.
- Grafos de sementes diferentes passam a ser trechos do mesmo ciclo, deslocados.
- A densidade tende à fração do ciclo abaixo de p: 0,3059, 0,5122, 0,7050 e 0,8990 para p = 0,3, 0,5, 0,7 e 0,9
  (mesma saída).

**Viés de densidade.** `node experimentos/op1063/densidade.js 200` (saída em `experimentos/op1063/densidade.saida.txt`)
sorteia 200 grafos por (n, p), um gerador por grafo, e compara a média de arestas com n(n−1)/2·p. A coluna z mede o
afastamento em desvios-padrão da média binomial.

| n | p | antigo: z | antigo: densidade média | mulberry32: z | mulberry32: densidade média |
|---|---|---|---|---|---|
| 40 | 0,5 | 1,2 | 0,5015 | −0,7 | 0,4991 |
| 100 | 0,9 | −10,3 | 0,8969 | −0,1 | 0,9000 |
| 200 | 0,5 | 33,3 | 0,5083 | 1,2 | 0,5003 |
| 300 | 0,5 | 59,3 | 0,5099 | 0,2 | 0,5000 |
| 300 | 0,9 | −15,7 | 0,8984 | 1,3 | 0,9001 |

Até n = 40 o gerador antigo não se distingue do mulberry32: nas quatro linhas de n = 40 da saída, |z| ≤ 1,4. De
n = 200 em diante, |z| ≥ 14,4 em todas as linhas. O desvio absoluto é pequeno (o maior |densidade média − p| da saída é 0,0099,
em G(300, 0,5): 0,5099), mas é sistemático: a mesma direção em toda semente.

Isso já tinha aparecido uma vez no lab:
[[research/labs/clique-maximo-espacos/contador-aglomerados-escala-2026-12-01.md]] §3a viu menos não-arestas que o
nominal em n ≥ 640 e trocou o gerador naquele script. A troca não se propagou aos outros, e é isso que a OP-1063
cobre.

## 2. Quais scripts gastam o ciclo

`node experimentos/op1063/classifica.js <pasta temporária>` roda, na execução padrão e por até 75 s, cada script de
`experimentos/` que tem o passo em código, com a pré-carga de contagem `op1063/mede.js`, e os separa em três classes:

- **A:** o gerador repete estado dentro do mesmo fluxo, ou seja, dá a volta no ciclo sem re-semear;
- **B:** sorteia sem repetir estado dentro de um fluxo;
- **0:** não sorteia na execução padrão.

Saída em `experimentos/op1063/classifica.saida.txt`, rodada em 2026-12-08 com a máquina livre: 70 scripts com o passo em
código, dos quais 23 na classe A, 37 na B e 10 na 0.

A OP-1063 contava 71 arquivos com a constante. A diferença é `teto-degeneracao.js`, que só a cita em comentário. Na
classe A, a maior parte dos scripts roda num fluxo só e repete estado em quase todo sorteio: em `pior-caso.js`, por
exemplo, são 205278 repetições em 222936 chamadas. Os de "parcial" e "parado" foram cortados no tempo; a
classificação deles vale até o corte.

A regeneração abaixo cobre os 22 scripts da classe A que têm relatório. O 23º, `posicoes-3d.js`, não é citado por
nenhum `.md` do lab. Os scripts da classe B não foram regenerados: neles cada grafo sai de um fluxo que não dá a volta
no ciclo, e o §3.2 mede que, abaixo de 100 vértices, o gerador antigo se comporta como uma semente qualquer. Isso é
uma **extrapolação** para a classe B, não uma medida dela.

## 3. Regeneração

`node experimentos/op1063/regenera.js <pasta temporária> 8` roda cada um dos 22 scripts cinco vezes, na execução
padrão:

- `orig` e `orig2`: o script como está, duas vezes. O que muda entre as duas é relógio ou estouro de tempo;
- `novo0`, `novo1` e `novo2`: com `op1063/troca.js`, que troca o passo pelo mulberry32 ao compilar, sem tocar no
  arquivo. A semente é a do script, e `LCG_SALT` = 0, 1, 2 dá três sementes efetivas.

A troca cobriu todas as ocorrências. `node experimentos/op1063/confere-troca.js` (saída em
`experimentos/op1063/confere-troca.saida.txt`) aplica as mesmas expressões (`op1063/regex-troca.js`) ao fonte dos 22 e
dá `resto total nos 22: 0`.

A forma `(s*1103515245+12345) >>> 0` fica **fora** da troca. Ela aparece em 5 scripts (mesma saída), que estão na
classe 0 (aresta-fatora, i8-controle, literatura-consultas, polinomio-isomorfismo) ou na B (i8-grafos-duros, 54
chamadas), segundo `classifica.saida.txt`. Em seguida,
`node experimentos/op1063/postos.js <pasta>` compara as rodadas. A saída do `postos.js` está em
`experimentos/op1063/postos.saida.txt`.

As rodadas correram em paralelo, com a máquina carregada. Tempos em ms e contagens cortadas por teto de tempo **não
entram** em nenhuma comparação abaixo.

### 3.1. Conferências contra força bruta

A parte 3 de `postos.saida.txt` lista as conferências de cada rodada. Nenhuma rodada `novo` tem FALHOU, exceto as
três do `teto-limiar.js` (`novo0`, `novo1` e `novo2`). A causa é o script, não o algoritmo: os casos sorteados de
`teto-limiar.js` trazem fixo no código o ω calculado para os grafos do gerador antigo, e os grafos novos têm outro ω.

Para conferir, rodei de novo com `LCG_SEMOMEGA=1` (rodadas `calc0`, `calc1` e `calc2`), em que o script calcula ω
nos grafos novos. As três deram PASSOU: os quatro tetos dizem "sim" em ω e "não" em ω+1 em todos os casos. As
partes exatas (enumeração de todos os grafos até n = 7, Moon–Moser) saem idênticas nas cinco rodadas.

### 3.2. Teste de posto: o gerador antigo é uma semente como outra?

**Como se mede.** Em cada número que varia entre `orig`, `novo0`, `novo1` e `novo2`, o posto do original entre os
quatro vai de 1 a 4. Se o gerador antigo fosse uma semente qualquer, o posto seria uniforme, com média 2,5.

Números da mesma linha vêm do mesmo grafo e não são independentes. Por isso cada grupo sai em três unidades:

- **por número:** z = (média − 2,5)/√(1,25/k). Trata os k números como independentes e superestima a significância;
- **por linha:** t sobre as médias de cada linha;
- **por script:** t sobre as médias de cada script, e quantos scripts ficam acima de 2,5.

O `teto-limiar.js` fica fora dos agregados. Nas rodadas `novo` dele, o ω fixo é o do grafo antigo (§3.1).

**O que se descarta:**

- tempos;
- toda posição de número que muda entre `orig` e `orig2`;
- linhas com número de campos diferente entre as rodadas.

Os números se agrupam pela linha em que aparecem, pelo primeiro "G(n" dela.

Saída (`experimentos/op1063/postos.saida.txt`, parte 2, sem teto-limiar):

| grupo | números | média | z por número | linhas | t por linha | scripts | t por script | scripts acima de 2,5 |
|---|---|---|---|---|---|---|---|---|
| sem G(n, p) na linha | 403 | 2,414 | −1,5 | 61 | −0,1 | 11 | 0,3 | 5 |
| G(n, p), n < 100 | 268 | 2,427 | −1,1 | 45 | −0,9 | 10 | −2,0 | 2 |
| G(n, p), 100 ≤ n < 146 | 120 | 2,913 | 4,0 | 26 | 2,6 | 8 | 1,3 | 7 |
| G(n, p), n ≥ 146 | 130 | 3,150 | 6,6 | 30 | 5,5 | 10 | 4,0 | 9 |

Para n ≥ 100, por p (parte 2b):

| p | números | média | linhas | t por linha | scripts acima de 2,5 |
|---|---|---|---|---|---|
| 0,1 | 19 | 3,316 | 4 | 6,5 | 2 de 2 |
| 0,3 | 15 | 3,300 | 4 | 12,5 | 2 de 2 |
| 0,5 | 87 | 3,333 | 17 | 6,3 | 7 de 7 |
| 0,7 | 68 | 2,926 | 14 | 1,7 | 6 de 8 |
| 0,9 | 37 | 2,486 | 10 | 0,3 | 3 de 7 |

Com o teto-limiar incluído (parte 2c), n ≥ 146 dá t por linha 5,5 e por script 4,5.

**Leitura.**

- Abaixo de 100 vértices, e nas linhas sem G(n, p) (pior caso exato, Moon–Moser, contagens), o gerador antigo se
  comporta como uma semente qualquer.
- Em n ≥ 146 os números dele saem **maiores** que os do mulberry32, em qualquer unidade: 9 dos 10 scripts ficam
  acima de 2,5.
- Na faixa 100 ≤ n < 146 a tendência é a mesma, mas fraca por script (t = 1,3).
- Por p, o efeito está em p ≤ 0,5, é fraco em 0,7 e some em 0,9.

Isso acompanha o viés de densidade da §1: em p ≤ 0,7 o grafo antigo tem mais arestas que o nominal, o que dá mais
trabalho, e em p = 0,9 tem um pouco menos. Então o viés de densidade basta para explicar o efeito. A repetição do
padrão de arestas não foi separada dele.

### 3.3. As conclusões citadas, uma a uma

Cada linha diz se a conclusão do relatório **se mantém nas três sementes do mulberry32**. Os números citados eram
uma semente só, e continuam reproduzíveis com o script como está.

| onde | o que diz | com mulberry32 (novo0, novo1, novo2) | conclusão |
|---|---|---|---|
| regras-de-exclusao X6 (relatório §10) | em 30000 grafos, as regras sem prova falham 736, 173 e 7342 vezes | 682 / 700 / 680, 168 / 187 / 169, 7270 / 7436 / 7602 | mantém |
| X11 (§10) | P1 + P3 piora em G(30, 0,3), de 761 para 6981 conferências | 749 → 7108, 722 → 8496, 805 → 7089 | mantém |
| X11 (§10) | no Moon–Moser, de 332235 para 1176 | idêntico (não sorteia) | mantém |
| X10 (§19) | a crescente fez mais nós que a decrescente em todos os grafos medidos | vale nas 6 linhas que terminaram, nas quatro rodadas; em G(300, 0,7) novo1, a decrescente terminou com 6603893 nós e a crescente estourou o teto com 7794688 | mantém |
| X10 (§19) | 11662385 contra 9664433 em G(300, 0,7) | nesta rodada, sob carga, `orig` estourou o teto de 30 s; o par citado não foi refeito | não conferido |
| X17 (§24) | 0 de 31560 arestas com 2 + comuns ≤ ω em G(300, 0,7) | 0 de 31377, 0 de 31387, 0 de 31523 | mantém |
| X21 (§29) | o núcleo quase não corta; DSATUR corta muito (K32 em G(100, 0,9): 56257 → 56211, DSATUR 423) | T0 = T1 nos três (27716, 22799, 12337); DSATUR 991, 489, 510 (rodada com ω calculado, §3.1) | mantém |
| X24 (§33) | herda/MCQ 3,34 em G(80, 0,9) | 2,73, 4,29, 4,62 | mantém |
| X24 (§33) | herda estourou nos 5 grafos de G(100, 0,9) | estourou em 4, 5 e 4 de 5 | mantém (herda estoura em quase todos) |
| X24 (§33) | adversarial n = 40: herda 1299976 contra MCQ 267890 | novo0: 387772 contra 163814; novo1: **284964 contra 933624**; novo2: **257270 contra 966049** | **não se mantém em 2 de 3**: no adversarial curto de n = 40, herda fica pior ou melhor conforme a semente |
| relatório §17 | a dobra local perdeu no relógio em todo grafo de 50 vértices ou mais | perdeu em todas as linhas que terminaram, nas três sementes | mantém |
| relatório §26, item 1 | R3 perde no relógio em G(100, 0,9) | nesta rodada, R3 ganhou em G(100, 0,9) nas quatro rodadas, `orig` inclusive | relógio, não gerador |
| relatório §26, item 2 | R4 ganha nos plantados | ganhou em G(100, 0,5) + K20 nas três; em G(200, 0,5) + K30 só em novo0 | parcial (diferenças abaixo de 2 ms) |
| motzkin-straus-ordem, 3000 trocas | em n = 22 e 26, "nucleo" é a melhor ordem barata | n = 26: nucleo 7406, vizinhos 13263, grau 17283. n = 22: **vizinhos 3838 contra nucleo 4325** | vale em n = 26; **não em n = 22** |
| matriz-arvore | det em G(320, 1/2) é barato perto da contagem direta | idem; m = 26129 no antigo contra 25404..25540 no novo (esperado 320·319/2·½ = 25520) | mantém; o grafo antigo tinha 26129/25520 − 1 = 2,4% de arestas a mais |
| contador-aglomerados | contagens por grafo; o método confere | conferências (vivos = a_K, listagem = aglomerados) 10 de 10 em cada uma das três | mantém |
| aglomerados-log | conexos de G(160, 0.95), k = 2, 3, 4: 660, 5180, 51908 | 598 a 708, 4221 a 5969, 37975 a 63937 | mantém (dentro das faixas) |
| vertice-livre-de-quadrado | T4a 985/3157, T4b 2321/3157 | 866/3050, 917/3008, 966/3062; 2232/3050, 2121/3008, 2213/3062 | mantém (n = 5..8) |
| pior-caso, pior-caso-passos, cores-herdadas, matrizes-passos | pior caso exato até n = 7 (enumera todos os grafos) | idêntico | não sorteia |
| formula-arestas-indep | falhas 0 | saída idêntica | mantém |

Fontes da tabela: as saídas de `regenera.js`, comparadas linha a linha. A linha do motzkin-straus-ordem vem de três
rodadas extras com os argumentos do relatório (`node experimentos/motzkin-straus-ordem.js 2
grau,vizinhos,nucleo,MS-sem-custo <s> 14,18,22,26 3000`, s = 4242, 7, 99), com e sem `troca.js`, e o pior das três.
Com o script como está, as três reproduzem a tabela do relatório número a número.

**Achado lateral.** A primeira tabela adversarial de motzkin-straus-ordem-2026-11-03 (1500 trocas) não se reproduz
com o script atual, com nenhum gerador. A piscina cruzada entrou no script depois dela, e o próprio relatório diz isso
na seção seguinte. Esse registro datado já foi corrigido no texto, e nada aqui o muda.

## 4. Decisão sobre a OP-1063

**O critério de morte não se cumpre.** O gerador antigo muda números além da variação entre sementes, e de forma
sistemática, em G(n, p) com n ≥ 146 e p ≤ 0,7, e de forma mais fraca entre 100 e 145 vértices (§3.2).

**Nenhuma conclusão citada se inverte por causa do gerador.** Das conclusões conferidas (§3.3), duas não se
reproduzem com mulberry32:

- "nucleo é a melhor ordem barata em n = 22" (motzkin-straus-ordem);
- "herda faz mais passos que a MCQ no adversarial de n = 40" (X24), que se inverte em 2 de 3 sementes.

As duas são buscas adversariais curtas em grafos de 22 e 40 vértices, faixa em que o teste de posto não vê efeito do
gerador. Então o que elas mostram é a variação entre sementes de um limite de baixo, e não um defeito do gerador. Uma
semente só não sustentava nenhuma das duas. Duas
leituras da §26 dependem de relógio em diferenças abaixo de 2 ms e não se sustentam nesta máquina, com nenhum gerador.

**Providências (decididas aqui, critério no histórico):**

1. **Os 70 scripts com o passo em código ficam como estão** (71 arquivos citam a constante; §2). Os números registrados continuam reproduzíveis com eles, como na §3a de
   contador-aglomerados-escala. Script novo usa mulberry32, como os mais recentes do lab já fazem.
2. **Nota datada** nos relatórios cujas conclusões citadas usam G(n, p) com n ≥ 100 ou mudaram na §3.3:
   - relatorio-2026-10-29;
   - regras-de-exclusao;
   - motzkin-straus-ordem-2026-11-03;
   - matriz-arvore-2026-11-30;
   - aglomerados-log-2026-11-30;
   - contador-aglomerados-2026-12-01.

   A nota diz o que mudou e aponta para cá; o texto antigo não se reescreve.
3. **Quem medir G(n, p) com n ≥ 100 de novo** usa mulberry32 e mais de uma semente. Número de uma semente com o gerador
   antigo nesse tamanho é amostra de um grafo com densidade fora do nominal e padrão repetido, não de G(n, p).

## 5. Limites

- Só a execução padrão de cada script, com teto de 20 min por rodada. Argumentos diferentes dos relatórios só foram
  refeitos para o motzkin-straus-ordem.
- Três sementes do mulberry32. Elas bastam para o teste de posto agregado, mas não para dizer, número a número, que
  um valor isolado está fora da faixa.
- A classe B foi extrapolada, não regenerada (§2).
- O viés de densidade explica o efeito; o papel da repetição do padrão de arestas não foi separado (§3.2).
- O filtro de ruído é por igualdade entre `orig` e `orig2`, não por significado: tempo sem rótulo "ms" que coincidiu nas duas rodadas entra no teste. O efeito disso não foi medido.
- Rodadas em paralelo, com a máquina carregada: tempo e estouro de teto ficaram fora de toda comparação.
