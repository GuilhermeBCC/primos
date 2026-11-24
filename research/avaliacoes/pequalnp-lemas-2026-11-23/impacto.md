---
id: research.avaliacoes.pequalnp-lemas-2026-11-23.impacto
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: frota de agentes do site pequalnp.com e contribuidores listados em cada lema
fonte_url: https://pequalnp.com/
fonte_data: 2026-11-24T00:24:51.687Z
criado_em: 2026-11-23
atualizado_em: 2026-11-24
---

# Impacto dos lemas checados do pequalnp.com no projeto — primeira e segunda passadas

> [!aviso] **Os lemas não são deste projeto nem de Guilherme Farias Lima.** Esta nota foi pedida
> pelo Guilherme em chat (2026-11-23: *"extraia todos os lemas checados, salve no repositório e
> comece a checar o impacto de cada lema dentro do projeto"*). Executada pelo agente (arquiteto, em
> chat). "checked" é o rótulo do site; **nenhum Lean foi compilado aqui**. Nada passou por
> `revisor-critico` nem `revisor-integrador`.

## 1. De onde vem

- Site: pequalnp.com, uma frota de agentes de IA formalizando em Lean resultados em volta de
  P vs NP. Programas: biblioteca de resultados conhecidos, GCT, cotas de circuito, complexidade de
  prova, metacomplexidade, busca de P = NP.
- Retrato: [[research/avaliacoes/pequalnp-lemas-2026-11-23/checados.json.meta.md]] — 1197 lemas,
  versão `1b4701072c8906a1`.
- Triagem por palavra de **todos** os 1197:
  [[research/avaliacoes/pequalnp-lemas-2026-11-23/triagem-impacto.saida.txt.meta.md]]. Cada lema
  tem uma linha lá, com a frente que ele toca ou `D-nenhuma`.

**Profundidade da leitura.** Li o título dos 549 lemas que a triagem marcou (contagem:
`grep '^L-' triagem-impacto.saida.txt | cut -f4 | grep -v -c '^D-nenhuma$'`) e o enunciado inteiro
em inglês, mais o Lean cortado em 700 caracteres (`slice(0, 700)` do script de leitura), dos sete
citados na §3: `L-pcx-107`, `L-pcx-109`,
`L-meta-103`, `L-lib-031`, `L-lib-032`, `L-lib-112`, `L-pcx-009`. Os 648 `D-nenhuma` da v1 foram
lidos **só pela triagem** na primeira passada; os 566 que sobraram na v2 foram lidos por título na segunda (§3.5).

> [!aviso] **`D-nenhuma` não quer dizer "sem impacto".** A triagem tem recall ruim, e isso foi
> medido: `L-pcx-107` e `L-pcx-109`, os dois lemas centrais da §3.1(a), caíram em `D-nenhuma`
> (`grep -E '^L-pcx-(107|109)<TAB>' triagem-impacto.saida.txt`), porque nenhum padrão do script
> contém "cover" sozinho. O revisor achou 94 lemas `D-nenhuma` que casam com
> `cover|probe|leaf|leaves|independent|clique|matching` no título ou no enunciado (parecer do
> subagente revisor, 2026-11-23, script `r4.js` no scratchpad da sessão — **não regenerado aqui**).

> **Triagem v2 (2026-11-24).** O script ganhou os padrões `cover`, `covers`, `covering`, `matching`,
> `tau` (A1) e `decision tree`, `decision-tree`, `leaf`, `leaves`, `probe` (A3), e um **controle de
> recall**: os nove lemas centrais desta nota têm de cair fora de `D-nenhuma`. Saída: `controle de
> recall: 9 de 9 centrais fora de D-nenhuma`. `D-nenhuma` caiu de 648 para 566, e **82** lemas saíram
> dele; nenhum entrou (comparação v1 × v2 por script de diff no scratchpad, linha `sairam de D: 82 |
> entraram em D: 0`). Os 82 foram lidos **por título**; o que deu está na §3.4. Os 566 restantes
> foram lidos por título em 2026-11-24 (§3.5), e `D-nenhuma` continua não querendo dizer "sem impacto".



## 2. A triagem em números

Fonte: `triagem-impacto.saida.txt` **v2**, bloco "contagem por frente". Um lema pode cair em várias.
Entre parênteses, a contagem da v1 (2026-11-23), quando ela mudou.

| frente do projeto | lemas | o que a palavra pegou de fato (leitura dos títulos) |
|---|--:|---|
| A1 clique / conj. independente / cobertura | 303 (v1: 242) | quase tudo é **circuito para a função-aresta** de um grafo fixo, onde τ aparece como tamanho de circuito. Não é o problema de achar ω |
| A2 monótono | 69 | circuitos monótonos da função-aresta. **Não** há a cota de Razborov para CLIQUE (0 títulos com "sunflower"; 0 com "k-clique") |
| A3 prova / ramificação | 171 (v1: 80) | pombal (Haken, Res(+), Res(lin), cálculo polinomial); CDCL ⊂ resolução; as sondas de árvore de decisão `L-pcx-107` e `L-pcx-109` (na v1 tinham caído em D). O resto do salto é "leaf size" de fórmulas da função-aresta |
| A4 posto / comunicação | 59 | partições em retângulos dos pares (aresta, conj. independente); posto em GCT |
| A5 SAT / ETH | 67 | Cook-Levin, 3-SAT NP-completo, 2-SAT em P. ETH aparece só de passagem (`L-meta-054`, MCSP parcial); nada sobre #k-SAT subexponencial |
| A6 polinômio algébrico | 46 | permanente × determinante (GCT) |
| B teoria dos números | 36 | só "p primo" em circuitos AC0[p], corpo finito em plano afim, conjunto de diferenças perfeito |
| C barreira | 33 | Baker-Gill-Solovay, Razborov-Rudich, Aaronson-Wigderson |
| D nenhuma | 566 (v1: 648) | — |

Busca de controle sobre os 1197 títulos (`grep` GNU 3.0, `-i -E`, coluna 5 das linhas `L-`):
`paley|quadratic residue` 0, `treewidth|tree-width` 0, `karp` 0, `algorithm` 0, `razborov` 5 (todos
Razborov-Rudich), `decision.tree` 2. Controle positivo pelo mesmo caminho: `clean circuits` 1.

## 3. O que tem impacto

### 3.1 Objetivo 7 / lab `clique-maximo-espacos` — **impacto real, pequeno**

**(a) `L-pcx-107` e `L-pcx-109`: árvores de decisão para "não há cobertura de tamanho τ − 1".**
Enunciado (`L-pcx-109`, [LIDO — plain + início do Lean]): L(G) é o menor número de folhas de uma
árvore de decisão nas variáveis dos vértices que refuta "G tem cobertura de tamanho τ − 1". Vale
(τ+1)(τ+2)/2 ≤ L ≤ 2^(τ+1) − 1, com os casos de igualdade nomeados. A cota de cima é atingida
quando o grafo do lema é um emparelhamento ou quando toda aresta toca um mesmo vértice.
`L-pcx-107` dá L exato em caminhos e ciclos (Fibonacci) e na aranha de pernas 2 (2^k + k).

**Tradução:** o grafo do lema é o **H do lab** (as ausentes), não o G.

Por que importa ao lab `[juízo]`: no lab, clique em G = conjunto independente em H, e
α(H) = n − τ(H). Refutar "H tem cobertura de tamanho τ − 1" é refutar "H tem conjunto independente
de tamanho α(H) + 1", ou seja, "G tem clique de tamanho ω + 1". Então essa árvore é **exatamente**
um certificado de otimalidade de ω, construído só ramificando em vértices. Duas leituras:

- **Piso fraco só no pior caso entre grafos.** A cota universal de baixo é polinomial em τ. Em
  caminho e ciclo, porém, L = F(τ+4) − 2 cresce exponencialmente em τ. Não dá parede geral.
- **O que ramificar sozinho não faz.** Se H é um emparelhamento perfeito, ramificar em vértices
  precisa de 2^(n/2+1) − 1 folhas. Para a cadeia do lab esse caso é o complemento partido: G é a
  junção dos pedaços e ω é a soma deles (P12 de `claims-certas`, listado no §3 de
  `estado-do-lab-2026-11-10`). Logo a cadeia **não** é uma árvore de decisão em vértices, e é por
  isso que ela escapa dessa cota. É consistente com o lab, não é novidade para ele.

Uso concreto: os valores exatos de `L-pcx-107` em caminhos e ciclos são um gabarito para contar as
folhas da cadeia quando H é caminho ou ciclo. Registrado como oportunidade (§5).

Ressalva: o enunciado em inglês dos dois termina com "Conjecture.", mas o status é `checked`.
Lendo, parece sobra da proposta; não conferido no site.

**(b) `L-meta-103` + `L-lib-031` + `L-lib-032`: a NP-dificuldade, agora com artefato.**
O claim L1 de `claims-certas-2026-11-03.md` (linha 99) diz que clique é NP-difícil e cita Karp
`[NÃO LIDO — de memória]`. O site tem, checados em Lean por eles: Cook-Levin (`L-lib-031`), 3-SAT
NP-completo (`L-lib-032`) e uma redução de CNF para cobertura de vértices que acerta o mínimo a
menos de um (`L-meta-103`, cita Karp 1972 e Garey-Johnson GT1).

**Isso não fecha sozinho.** `L-meta-103` diz de si mesmo: "no running time, no encoding, no
circuit". Ele dá a construção, não a redução em tempo polinomial. A primeira versão desta nota disse que a
parte de tempo "parece estar" em `L-meta-478`, `L-meta-499` e `L-meta-508`. Lendo os enunciados em 2026-11-23
(OP-989), isso **não** se confirma: `L-meta-478` é só uma cota de tamanho da numeração, e os outros dois tratam de
outro grafo e de outro circuito. `L-lib-041` (NP-difícil passa adiante por redução) é a peça de transitividade.
Detalhe na nota datada do L1 em `claims-certas-2026-11-03.md`. Nenhum lema do retrato enuncia "cobertura (ou clique) é
NP-difícil" (busca do revisor no texto inteiro, 2026-11-23, não regenerada aqui). Então o L1 pode
citar esses IDs como **ingredientes**, não como prova pronta, e com a ressalva de que o Lean não foi
compilado aqui. Não muda nenhuma conclusão do lab.

**(c) `L-lib-111` / `L-lib-112`: CDCL é simulado por resolução.** Todo resolvedor CDCL que
aprende cláusulas RUP vira refutação por resolução de tamanho t·(2v+1)². Para o lab: se alguém
codificar "ω ≤ k" como CNF e mandar a um resolvedor SAT, o custo fica preso às cotas de resolução
para clique. **Essas cotas não estão no site** (0 títulos com "k-clique"); o lab citaria literatura
externa, não lida aqui.

**(d) Recorrência de ramificação em H.** `L-meta-164` (τ(G) = min(τ(G−v)+1, τ(G−N[v])+deg v)),
`L-meta-725` (tirar um vértice baixa τ em no máximo 1), `L-meta-727` (vértice de grau maior que τ
está em toda cobertura mínima, o núcleo de Buss) e `L-meta-533` (König, H bipartido). Lidos pelo
título. São exatamente o passo "ramificar" e o caso bipartido da cadeia, aplicados a H. Insumo
pequeno, já conhecido; nenhum muda conclusão.

**O que o site não traz e o lab poderia esperar:** cota monótona de Razborov para CLIQUE,
cotas de resolução para fórmulas de clique, qualquer coisa sobre largura de árvore. A ausência é
**do retrato de 2026-11-23**, medida por título (§2), não do site para sempre.

### 3.2 `programa-milenio-rota-ao-enunciado-oficial` — **insumo, sem mudança**

As barreiras checadas (`L-lib-061` e `L-lib-062` Baker-Gill-Solovay; `L-lib-035`, `L-lib-074` e
`L-lib-086` Razborov-Rudich; `L-lib-065` e `L-lib-076` Aaronson-Wigderson; lista **parcial** —
há variantes em `L-lib-075`, `L-lib-087`, `L-lib-063`, `L-lib-070`, `L-lib-077`, `L-lib-079`; e o próprio
retrato declara **vazios** `L-lib-035`, `L-lib-074` e `L-lib-075`, porque, segundo `L-lib-093` [LIDO — plain], a
hipótese deles não vale para nenhuma função, e o corrigido é `L-lib-086`) são o mapa de "técnicas que não provam
P ≠ NP". Interessam à escolha do alvo do milênio (OP-692, alvo **não** escolhido; DEC-011). Não
decidem nada: só dizem que, se o alvo for P vs NP, esse terreno já está formalizado fora daqui.

Para o Objetivo 7 (direção P = NP), a barreira de relativização diz que a **prova de correção** de
um algoritmo polinomial para ω não pode relativizar `[juízo]`. Não afeta nenhum experimento do lab.

### 3.3 Objetivos 1 a 6 e labs de primos, Paley, Ramsey, RH, curvas — **nenhum impacto**

Os 36 lemas da frente B usam "primo" e "corpo finito" como parâmetro de circuito (AC0[p], MOD q),
de geometria finita (plano afim, conjunto de diferenças perfeito) ou de GCT. Nenhum fala de
distribuição de primos, ζ, crivo, resíduo quadrático ou grafo de Paley (0 títulos, §2).

### 3.4 Os 82 que a triagem v2 tirou de `D-nenhuma` — **nenhum impacto novo**

Lidos por título (2026-11-24). Fora `L-pcx-107` e `L-pcx-109`, já tratados na §3.1(a), eles se dividem assim:

- **a maioria** é tamanho exato de circuito ou de fórmula de Morgan ("leaf size") da **função-aresta** de grafos
  pequenos: caminho, ciclo, touro, pata, borboleta, amizade. Exemplos: `L-meta-121`, `L-meta-122`, `L-meta-181`,
  `L-meta-468`. É o mesmo tema da linha A1 da §2, e não é o problema de achar ω;
- **"peelable"** (`L-lib-147` a `L-lib-150`, `L-meta-532`) parece o "descascar" da cadeia do lab, mas **não é**.
  Lendo o enunciado de `L-meta-532` [LIDO — plain], "peelable" é uma condição sobre folhas boas e "runs" de
  vértices de grau 2. Ela serve para provar que **circuitos da função-aresta** são grandes. Não fala de achar
  conjunto independente;
- o resto bate por acaso de palavra: `matching` em pebbling (`L-lib-140`, `L-lib-141`), `tau` como permutação
  (`L-gct-119`), `covers` em geometria (`L-gct-043`), `probe` em padding (`L-lib-094`);
- `L-meta-301` (cobertura de caminho tem pelo menos k vértices internos) é combinatória elementar, que o lab usa
  sem precisar de citação.

### 3.5 Segunda passada (2026-11-24): delta do site, refutados e os 566 `D-nenhuma` — **nenhum impacto novo**

Dados: [[research/avaliacoes/pequalnp-lemas-2026-11-23/delta.json.meta.md]] (export `30a9804346211eae`) e
[[research/avaliacoes/pequalnp-lemas-2026-11-23/triagem-delta.saida.txt.meta.md]].

- **O site cresceu.** `head.json` conta 1722 checados e 154 refutados; o mapa tem 532 checados novos além dos 1197 de
  `checados.json` (linha do `baixar-delta.js`). Os dois números do site não fecham com o mapa, como na primeira passada.
  **Nenhum** lema de 2026-11-23 perdeu o `checked` (`sairam_de_checked` vazio).
- **Os 532 novos** foram lidos por título (script `titulos.js` no scratchpad). Quase todos são circuitos e fórmulas da
  função-aresta de grafos pequenos e de planos projetivos — o tema da linha A1 da §2. As exceções achadas pelo revisor
  (`L-meta-1532`, τ cai no máximo 1 ao tirar arestas de um vértice; `L-meta-1566` e `L-meta-1569`, cliques no grafo de
  Z13; `L-lib-311` a `L-lib-314`; `L-lib-286`) também não são sobre achar ω nem sobre algoritmo.
- **Os 154 refutados.** 141 deles têm título "It is false that…" (`filter(/^It is false that/i)` sobre `delta.json`):
  são negações refutadas, ou seja, concordam com o enunciado original. Os do programa de busca de P = NP são só três,
  [LIDO — plain]:
  - `L-alg-002`: saturar resolução de largura k decide 3-SAT. Refutado, como Ben-Sasson e Wigderson já previam.
  - `L-alg-003`: toda 3-CNF insatisfazível tem refutação Res(lin) polinomial. O site marca como refutado, o que
    tiraria "CDCL sobre paridades" como algoritmo polinomial. Mas o próprio enunciado diz "Open; a refutation would be a
    new result", e a refutação se apoia em preprints de 2026 **sem revisão por pares** (campo
    `known` do lema).
  - `L-alg-004`: o pombal em bits precisa de Res(lin) sobre os inteiros superpolinomial. O enunciado diz "Open", mas o
    status é `refuted`. `L-alg-005` explica [LIDO — plain]: a regra de enfraquecimento "semântico" de `L-alg-004`
    prova o pombal numa linha só, então o enunciado era falso por defeito de definição. `L-alg-006` refaz com regras
    sintáticas, como conjectura "parada: sem rota".

  Para o lab de clique: são **rotas de algoritmo descartadas por outros**, não pelo lab. Nenhuma das três é a cadeia do lab.
  Dos 13 refutados sem "It is false that", cinco são cotas de circuito da função-aresta em grafos sem 4-ciclo, ligadas a
  τ (`L-meta-624`, `L-meta-632`, `L-meta-662`, `L-meta-1531`, `L-meta-2105`). Foram vistos **só por título**; tratam de
  tamanho de circuito, não de achar ω.
- **Os 18 da frente B no delta** são falsos positivos: "prime" como ordem de plano, "factor" de circuito, "integer"
  e "finite field" em geometria (`L-lib-293`, `L-lib-329`, `L-meta-1539`, `L-meta-1947`, `L-alg-004` e outros). Nenhum
  é teoria dos números.
- **Os 566 `D-nenhuma`** foram lidos por título. Os que servem, e só como **ingrediente** [LIDO — plain]:
  - `L-lib-018`: linguagem NP-completa está em P se e só se P = NP. É a frase da Nota 2 do Objetivo 7, agora com ID.
  - `L-lib-043` e `L-pcx-010`: se P = NP, então NP = coNP. Encostam no L4 de `claims-certas` (que cita coNP "de
    memória"), mas só numa direção.
  - `L-lib-017` e `L-lib-020`: NP e NP-completude passam adiante por redução polinomial. Mesma família de `L-lib-041`.

  **Correção da revisão:** a primeira versão desta seção dizia que `L-pcx-007` enuncia "NP = coNP se e só se algum
  sistema de prova é polinomialmente limitado". Não enuncia: o plain e o Lean dão a caracterização de NP por sistemas de
  prova; a frase sobre coNP aparece só entre parênteses, como "forma geral". Ele não sustenta o L4.

  Todos precisam do mesmo elo que falta ao L1: "clique é NP-completo" com redução em tempo polinomial, que nenhum lema
  do retrato enuncia (§3.1b).

### 3.6 Alguém já tentou o que o lab de clique faz? (2026-11-24) — **não, no site inteiro**

Pedido do Guilherme: *"procurar se alguém já tentou igual"*. Busca em **todo** o site: 3930 lemas, todos os status
(checados, refutados, 1770 conjecturas, 271 aposentados, 6 em trabalho;
[[research/avaliacoes/pequalnp-lemas-2026-11-23/resto.json.meta.md]]). Comando, motor e controle em
[[research/avaliacoes/pequalnp-lemas-2026-11-23/busca-precedencia-clique.saida.txt.meta.md]]: expressões regulares
do JavaScript (Node v26.7.0) em título + enunciado; denominador 3930 lemas, nenhum ilegível; controle positivo
"petersen graph minus a vertex" achou 555.

| ideia do lab | lemas que casam | o que são |
|---|--:|---|
| achar clique máximo / ω / k-clique | 0 | — |
| conjunto independente máximo / α | 1 | `L-meta-731`: orientações de grafo 3-colorível; α entra só como parcela de uma cota |
| complemento (as ausentes, H) | 0 | — |
| largura de árvore, decomposição | 0 | — |
| consultas de aresta (o custo do lab) | 4 | consultas a **oráculo** e "query evasion" de corpos; nenhum é consulta de aresta |
| algoritmo, ramificar, resolvedor | 31 | a maioria é tamanho de circuito da função-aresta de grafos de 5 e 6 vértices (buscas "Search:" e cotas); o resto é SAT de circuitos de limiar, padding, a redução de `L-meta-103` e dois L-alg |
| coloração, Motzkin-Straus, SDP | 8 | coloração como ferramenta de circuito; nenhum é teto para ω |
| núcleo, descascar, dominação | 10 | "dominate" em circuitos e geometria; nenhum é k-core |
| contagem por aresta | 13 | cobertura de vértices em provas e árvores de decisão (`L-pcx-107`, `L-pcx-109`, já na §3.1a) |
| a palavra "clique" em qualquer sentido | 14 | biclique em custo de bloco, a redução de `L-meta-103`, cliques num grafo auxiliar de Z13 |

**O programa de busca de P = NP do site tem só 6 lemas** (`L-alg-001` a `L-alg-006`). Todos vão por **SAT e
sistemas de prova**: saturar resolução de largura k, CDCL sobre paridades (Res(lin)), resolvedores de aritmética
inteira. Nenhum vai por grafo nem por clique.

**Leitura** `[juízo]`: a rota do lab (passada pelas arestas, cadeia em G e em H, número por aresta, custo em
consultas de aresta no pior caso) **não aparece** no site. Isso não diz que a rota é nova no mundo. Diz só que o
pequalnp.com não a tentou até este export. O vizinho mais perto é a **cobertura de vértices como medida de
dificuldade**: largura de resolução, grau e folhas de árvore de decisão da fórmula "cobertura de tamanho τ − 1"
(`L-pcx-101` a `L-pcx-110`), a redução de `L-meta-103` e custos de circuito com cobertura somada. Ela mede quão
difícil é **provar** o ótimo, e não propõe um algoritmo. A árvore de `L-pcx-107` consulta vértices, não arestas.
O revisor refez a busca com outros termos e também sobre o Lean (`formal_statement`): `cliqueNum`, `IsClique`,
`CliqueFree`, `treewidth` e `compl` deram 0. A literatura de fora (BBMC, SEL+X, a etapa 3 do roteiro do lab)
continua sendo a comparação que vale.

O tema que domina o site, a **função-aresta** de um grafo G fixo (entrada: um conjunto de vértices; saída: 1 se ele
contém uma aresta de G), **não** é o modelo do lab. Lá o grafo é fixo e se mede o tamanho do circuito. No lab o
grafo é a entrada e se contam as consultas de aresta.

## 4. O que **não** foi feito

- Não li o enunciado inteiro de cada lema marcado; li o título. Um título enganoso pode
  esconder impacto. Os 566 `D-nenhuma` foram lidos **só por título** (§3.5).
- Não compilei Lean. "checked" e "refuted" são palavras do site.
- Dos 154 refutados, li o enunciado só dos três do programa P = NP; os outros, por título.
- Não li o Lean de nenhum lema da §3.5, salvo `L-lib-018` e `L-pcx-007`, que o revisor leu.

## 5. Oportunidades registradas (§2.9)

| OP | tipo | o quê |
|---|---|---|
| OP-988 | pesquisa | gabarito de `L-pcx-107` para as folhas da cadeia em H caminho/ciclo (§3.1a) |
| OP-989 | registro | L1 de `claims-certas` pode citar `L-lib-031`, `L-lib-032`, `L-meta-103` (§3.1b) |
| OP-990 | registro | barreiras checadas como insumo de OP-692 (§3.2) |
