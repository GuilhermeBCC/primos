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

# Impacto dos lemas checados do pequalnp.com no projeto — primeira passada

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
`L-meta-103`, `L-lib-031`, `L-lib-032`, `L-lib-112`, `L-pcx-009`. Os 648 `D-nenhuma` foram
lidos **só pela triagem**, não pelo título.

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
> continuam lidos só pela triagem, e `D-nenhuma` continua não querendo dizer "sem impacto".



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

## 4. O que **não** foi feito

- Não li o enunciado inteiro de cada lema marcado; li o título. Um título enganoso pode
  esconder impacto. Os 648 `D-nenhuma` não foram lidos.
- Não compilei Lean. "checked" é a palavra do site.
- Não conferi se o site tem lemas `refuted` que contradizem algo do projeto (o retrato só baixou
  `checked`; o site contava 10 refutados no `head.json`).

## 5. Oportunidades registradas (§2.9)

| OP | tipo | o quê |
|---|---|---|
| OP-988 | pesquisa | gabarito de `L-pcx-107` para as folhas da cadeia em H caminho/ciclo (§3.1a) |
| OP-989 | registro | L1 de `claims-certas` pode citar `L-lib-031`, `L-lib-032`, `L-meta-103` (§3.1b) |
| OP-990 | registro | barreiras checadas como insumo de OP-692 (§3.2) |
